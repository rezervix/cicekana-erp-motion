import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CLAMP,
  HotelScreenViewport,
  HotelTopHeader,
  HotelWhiteBackdrop,
} from "../HotelUi";
import { HOTEL_SCREENS } from "../theme";

/**
 * SAHNE 10 — YÖNETİM RAPORLARI VE KURUMSAL ERP (801 frames | 155.50s - 181.80s)
 * Exact synchronization with the 5 spoken clauses of otellericin.mp3:
 * - 10A (local   0..284 | 155.50s..164.95s): "Yönetim tarafında doluluk, ADR, RevPAR ve kanal bazlı gelir raporlarını inceleyip Excel veya PDF olarak dışa aktarabilirsiniz." -> 259.png
 * - 10B (local 284..384 | 164.95s..168.30s): "Kurumsal finans ile gelir, gider ve nakit akışını," -> 266.png
 * - 10C (local 384..491 | 168.30s..171.88s): "müşteriler modülüyle şirket ve acenta ilişkilerinizi," -> 265.png
 * - 10D (local 491..652 | 171.88s..177.25s): "personel talep merkeziyle izin, avans ve departman taleplerini takip edersiniz." -> 269.png
 * - 10E (local 652..801 | 177.25s..181.80s): "Şube ve rol bazlı yetkilendirmeyle kullanıcı erişimlerini yönetirsiniz." -> 270.png
 *
 * Quality Rules:
 * - Each screen is shown full-size and readable one after another (never 5 tiny cards at once).
 * - 259.png: %2.3 demo occupancy card is softly de-emphasized and never zoomed in; focus is on ADR, RevPAR, Excel/PDF, and Channel Revenue.
 * - 266.png: SaaS/office categories are shielded and excluded from close-ups; focus is on the top Financial KPI strip & Cashflow header.
 * - 265.png: Personal phone/email/address fields have a KVKK privacy mask applied.
 */
export const Scene10ReportsAndErpSuite: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pFinance = spring({
    frame: frame - 282,
    fps,
    config: { damping: 22, stiffness: 165 },
  });
  const pCrm = spring({
    frame: frame - 382,
    fps,
    config: { damping: 22, stiffness: 165 },
  });
  const pRequests = spring({
    frame: frame - 489,
    fps,
    config: { damping: 22, stiffness: 165 },
  });
  const pUsers = spring({
    frame: frame - 650,
    fps,
    config: { damping: 22, stiffness: 165 },
  });

  let headline = "Otel KPI ve Gelir Raporları";
  if (frame >= 652) {
    headline = "Şube ve Rol Bazlı Yetkilendirme";
  } else if (frame >= 491) {
    headline = "Personel Talepleri: İzin ve Avans";
  } else if (frame >= 384) {
    headline = "Müşteri ve Acenta İlişkileri (CRM)";
  } else if (frame >= 284) {
    headline = "Kurumsal Finans: Gelir · Gider · Nakit Akışı";
  }

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={10}
        moduleTag="YÖNETİM RAPORLARI VE ENTEGRE KURUMSAL ERP MODÜLLERİ"
      />

      <HotelTopHeader
        kicker="KURUMSAL ERP YÖNETİMİ"
        headline={headline}
        pills={[
          { label: "Otel KPI ve Gelir Raporları", activeFrom: 0, activeTo: 283 },
          { label: "Kurumsal Finans", activeFrom: 284, activeTo: 383 },
          { label: "Müşteri ve Acenta İlişkileri", activeFrom: 384, activeTo: 490 },
          { label: "Personel Talepleri", activeFrom: 491, activeTo: 651 },
          { label: "Şube ve Rol Bazlı Yetkilendirme", activeFrom: 652, activeTo: 801 },
        ]}
      />

      {/* 10A (0..294): 259.png — Otel KPI & Revenue Reports (ADR, RevPAR, Channel Revenue, Excel/PDF) */}
      {frame < 296 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [282, 294], [1, 0], CLAMP),
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsReports}
            cameraKeyframes={[
              { at: 0, cx: 760, cy: 390, scale: 1.06 },
              { at: 95, cx: 820, cy: 335, scale: 1.24 },
              { at: 205, cx: 683, cy: 525, scale: 1.18 },
              { at: 282, cx: 740, cy: 450, scale: 1.1 },
            ]}
            highlights={[
              {
                x: 524,
                y: 262,
                w: 392,
                h: 168,
                label: "ADR (Ortalama Günlük Oda Fiyatı)",
                labelPosition: "top",
                from: 14,
                to: 280,
              },
              {
                x: 930,
                y: 262,
                w: 392,
                h: 168,
                label: "RevPAR (Mevcut Oda Başı Gelir)",
                labelPosition: "top",
                from: 48,
                to: 280,
              },
              {
                x: 998,
                y: 192,
                w: 312,
                h: 46,
                label: "Excel (.xlsx) & PDF (.pdf) Dışa Aktarma",
                labelPosition: "top",
                from: 145,
                to: 280,
              },
              {
                x: 118,
                y: 444,
                w: 596,
                h: 274,
                label: "Kanal / Acenta Bazlı Gelir Dağılımı",
                labelPosition: "top",
                from: 95,
                to: 280,
              },
            ]}
          />
        </div>
      )}

      {/* 10B (282..394): 266.png — Kurumsal Finans (Focused on top KPI strip & Cashflow header) */}
      {frame >= 280 && frame < 396 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(pFinance, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [382, 394], [1, 0], CLAMP),
            transform: `translateX(${interpolate(pFinance, [0, 1], [32, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.erpFinance}
            maxSafeY={650}
            cameraKeyframes={[
              { at: 282, cx: 640, cy: 265, scale: 1.18 },
              { at: 382, cx: 620, cy: 285, scale: 1.22 },
            ]}
            highlights={[
              {
                x: 68,
                y: 180,
                w: 1218,
                h: 98,
                label: "Toplam Gelir · Toplam Gider · Net Kasa Durumu · Tahsilat",
                labelPosition: "top",
                from: 292,
                to: 382,
              },
              {
                x: 68,
                y: 294,
                w: 616,
                h: 320,
                label: "Nakit Akışı & Aylık Gelir-Gider Trendleri",
                labelPosition: "top",
                from: 315,
                to: 382,
              },
            ]}
          />
        </div>
      )}

      {/* 10C (382..502): 265.png — Müşteriler (CRM) Corporate & Agency Portfolio */}
      {frame >= 380 && frame < 504 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(pCrm, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [489, 502], [1, 0], CLAMP),
            transform: `translateX(${interpolate(pCrm, [0, 1], [32, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.erpCustomers}
            cameraKeyframes={[
              { at: 382, cx: 683, cy: 365, scale: 1.04 },
              { at: 488, cx: 683, cy: 385, scale: 1.1 },
            ]}
            highlights={[
              {
                x: 84,
                y: 286,
                w: 348,
                h: 466,
                label: "Kurumsal Şirket ve B2B Portföyü",
                labelPosition: "top",
                from: 392,
                to: 488,
              },
              {
                x: 456,
                y: 286,
                w: 866,
                h: 466,
                label: "Müşteri Kartı · Notlar · Belgeler · Görevler (KVKK Korumalı)",
                labelPosition: "top",
                from: 415,
                to: 488,
              },
            ]}
          />
        </div>
      )}

      {/* 10D (489..664): 269.png — Personel Talep Merkezi (İzin, Avans, Satın Alma) */}
      {frame >= 487 && frame < 666 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(pRequests, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [650, 664], [1, 0], CLAMP),
            transform: `translateX(${interpolate(pRequests, [0, 1], [32, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.erpRequests}
            cameraKeyframes={[
              { at: 489, cx: 683, cy: 370, scale: 1.04 },
              { at: 648, cx: 683, cy: 415, scale: 1.1 },
            ]}
            highlights={[
              {
                x: 98,
                y: 168,
                w: 1206,
                h: 124,
                label: "Onay Bekleyen Talepler · Avans & Masraf Bütçesi",
                labelPosition: "top",
                from: 498,
                to: 558,
              },
              {
                x: 98,
                y: 316,
                w: 1206,
                h: 360,
                label: "İzin · Avans · Donanım · Satın Alma Talepleri ve Yönetici Onayı",
                labelPosition: "top",
                from: 545,
                to: 648,
              },
            ]}
          />
        </div>
      )}

      {/* 10E (650..801): 270.png — Kullanıcı Yönetimi (Şube & Rol Bazlı Yetkilendirme) */}
      {frame >= 648 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(pUsers, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(pUsers, [0, 1], [32, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.erpUsers}
            cameraKeyframes={[
              { at: 650, cx: 683, cy: 380, scale: 1.04 },
              { at: 720, cx: 683, cy: 435, scale: 1.14 },
              { at: 800, cx: 683, cy: 410, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 1055,
                y: 100,
                w: 122,
                h: 44,
                label: "Rol Yönetimi",
                labelPosition: "bottom",
                from: 662,
                to: 795,
              },
              {
                x: 84,
                y: 416,
                w: 1218,
                h: 82,
                label: "Kat Hizmetleri (Housekeeping) · Şube & Rol Bazlı Erişim Yetkisi",
                labelPosition: "top",
                from: 685,
                to: 795,
              },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
