import fs from "node:fs/promises";
import path from "node:path";
import { requireEnv, ensureDir } from "./common.mjs";

const DRIVE = "https://www.googleapis.com/drive/v3";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3";

let tokenCache = null;

async function getAccessToken() {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60000) return tokenCache.accessToken;
  const clientId = requireEnv("GOOGLE_DRIVE_CLIENT_ID");
  const clientSecret = requireEnv("GOOGLE_DRIVE_CLIENT_SECRET");
  const refreshToken = requireEnv("GOOGLE_DRIVE_REFRESH_TOKEN");
  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: "refresh_token",
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    throw new Error("Google OAuth refresh failed (" + response.status + "): " + JSON.stringify(data).slice(0, 1400));
  }
  tokenCache = {
    accessToken: data.access_token,
    expiresAt: Date.now() + Number(data.expires_in || 3600) * 1000,
  };
  return tokenCache.accessToken;
}

async function driveRequest(url, options = {}) {
  const token = await getAccessToken();
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: "Bearer " + token,
      ...(options.headers || {}),
    },
  });
  if (!response.ok && response.status !== 308) {
    const detail = await response.text();
    throw new Error("Google Drive API " + response.status + ": " + detail.slice(0, 1800));
  }
  return response;
}

function escapeQuery(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

export async function findFolder(name, parentId) {
  const q = "mimeType='application/vnd.google-apps.folder' and name='" +
    escapeQuery(name) + "' and '" + escapeQuery(parentId) + "' in parents and trashed=false";
  const params = new URLSearchParams({
    q,
    fields: "files(id,name,mimeType,webViewLink)",
    pageSize: "100",
    spaces: "drive",
  });
  const response = await driveRequest(DRIVE + "/files?" + params.toString());
  const data = await response.json();
  return (data.files || [])[0] || null;
}

export async function createFolder(name, parentId) {
  const response = await driveRequest(DRIVE + "/files?fields=id,name,mimeType,webViewLink", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      mimeType: "application/vnd.google-apps.folder",
      parents: [parentId],
    }),
  });
  return response.json();
}

export async function ensureFolder(name, parentId) {
  const existing = await findFolder(name, parentId);
  return existing || createFolder(name, parentId);
}

export async function getDeliveryRoot() {
  const explicit = process.env.GOOGLE_DRIVE_ROOT_FOLDER_ID;
  if (explicit && explicit.trim()) return { id: explicit.trim(), name: "Configured delivery folder" };
  const rootName = process.env.GOOGLE_DRIVE_ROOT_FOLDER_NAME || "Sunum ERP İçerik Stüdyosu";
  const root = await ensureFolder(rootName, "root");
  return root;
}

function parseRange(rangeHeader) {
  if (!rangeHeader) return null;
  const match = String(rangeHeader).match(/bytes=0-(\d+)/i);
  return match ? Number(match[1]) + 1 : null;
}

async function queryUploadOffset(sessionUrl, totalBytes) {
  const response = await driveRequest(sessionUrl, {
    method: "PUT",
    headers: {
      "Content-Length": "0",
      "Content-Range": "bytes */" + totalBytes,
    },
  });
  if (response.status >= 200 && response.status < 300) {
    return { complete: true, data: await response.json() };
  }
  return { complete: false, nextOffset: parseRange(response.headers.get("Range")) || 0 };
}

export async function uploadResumable(filePath, folderId, mimeType) {
  const stat = await fs.stat(filePath);
  if (!stat.isFile() || stat.size === 0) throw new Error("Cannot upload an empty or missing file: " + filePath);
  const name = path.basename(filePath);
  const start = await driveRequest(
    UPLOAD + "/files?uploadType=resumable&fields=id,name,mimeType,size,webViewLink",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": mimeType,
        "X-Upload-Content-Length": String(stat.size),
      },
      body: JSON.stringify({ name, parents: [folderId] }),
    }
  );
  const sessionUrl = start.headers.get("Location");
  if (!sessionUrl) throw new Error("Google Drive did not return a resumable upload session URL.");

  const handle = await fs.open(filePath, "r");
  const chunkSize = 8 * 1024 * 1024;
  let offset = 0;
  let finalData = null;
  let retries = 0;

  try {
    while (offset < stat.size) {
      const length = Math.min(chunkSize, stat.size - offset);
      const buffer = Buffer.alloc(length);
      const readResult = await handle.read(buffer, 0, length, offset);
      if (readResult.bytesRead !== length) throw new Error("Could not read expected chunk bytes from " + name);
      const end = offset + length - 1;
      let response;
      try {
        response = await driveRequest(sessionUrl, {
          method: "PUT",
          headers: {
            "Content-Length": String(length),
            "Content-Type": mimeType,
            "Content-Range": "bytes " + offset + "-" + end + "/" + stat.size,
          },
          body: buffer,
        });
      } catch (error) {
        if (retries >= 4) throw error;
        retries++;
        const state = await queryUploadOffset(sessionUrl, stat.size);
        if (state.complete) {
          finalData = state.data;
          break;
        }
        offset = state.nextOffset;
        await new Promise((resolve) => setTimeout(resolve, 1200 * retries));
        continue;
      }

      if (response.status >= 200 && response.status < 300) {
        finalData = await response.json();
        offset = stat.size;
        break;
      }

      if (response.status === 308) {
        const accepted = parseRange(response.headers.get("Range"));
        if (accepted === null) {
          if (retries >= 4) throw new Error("Drive kept returning HTTP 308 without an acknowledged byte range.");
          retries++;
          await new Promise((resolve) => setTimeout(resolve, 1000 * retries));
        } else {
          if (accepted <= offset) throw new Error("Drive resumable upload did not advance; stopping to prevent an infinite loop.");
          offset = accepted;
          retries = 0;
        }
      }
    }
  } finally {
    await handle.close();
  }

  if (!finalData || !finalData.id) throw new Error("Drive upload ended without a completed file response: " + name);
  return {
    id: finalData.id,
    name: finalData.name || name,
    mimeType: finalData.mimeType || mimeType,
    sizeBytes: Number(finalData.size || stat.size),
    webViewLink: finalData.webViewLink || "",
  };
}

export async function createDeliveryFolders(dateString, format) {
  const root = await getDeliveryRoot();
  const reelsRoot = await ensureFolder("03-Reels", root.id);
  const dateFolder = await ensureFolder(dateString, reelsRoot.id);
  const formatFolderName = format === "organic" ? "Organik" : format === "paid" ? "Meta-Reklam" : format;
  const formatFolder = await ensureFolder(formatFolderName, dateFolder.id);
  return { root, dateFolder, formatFolder };
}

export async function deliverFiles(dateString, format, files) {
  const folders = await createDeliveryFolders(dateString, format);
  const uploaded = [];
  for (const file of files) {
    const item = await uploadResumable(file.path, folders.formatFolder.id, file.mimeType);
    uploaded.push(item);
  }
  return { folders, uploaded };
}

export async function uploadTrainingVideo(dateString, filePath) {
  const root = await getDeliveryRoot();
  const folder = await ensureFolder("01-Uzun-Egitim", root.id);
  const dateFolder = await ensureFolder(dateString, folder.id);
  const item = await uploadResumable(filePath, dateFolder.id, "video/mp4");
  return { folder: dateFolder, uploaded: item };
}
