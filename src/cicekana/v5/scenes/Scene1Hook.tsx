import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ErpViewport } from "../ErpViewport";
import { BottomCalloutStrip, DarkStudioBackdropV5, SceneHeaderV5 } from "../MotionUI";
import { BRAND_V5, COPY_V5, FONT_UI, SCREEN_CLIPS_V5, SCREENS_V5, VIDEO_V5 } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const MATCH_CUT_FRAME = 115;

/**
 * Abstract dark operational chaos stage (frames 0..115) before match-cutting
 * cleanly into the real Çiçekana ERP TÜKENDİ (0 STOK) screen.
 */
const ChaosOpeningStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1P = spring({ frame: frame - 2, fps, config: { damping: 20, stiffness: 160 } });
  const card2P = spring({ frame: frame - 12, fps, config: { damping: 20, stiffness: 160 } });
  const shelfP = spring({ frame: frame - 22, fps, config: { damping: 18, stiffness: 150 } });

  // Rapid controlled push-in toward the empty shelf / critical alert before match-cut
  const zoomIn = interpolate(frame, [78, MATCH_CUT_FRAME], [1, 1.14], {
    ...CLAMP,
    easing: Easing.in(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [MATCH_CUT_FRAME - 8, MATCH_CUT_FRAME + 2], [1, 0], CLAMP);

  const pulse = 0.72 + 0.28 * Math.sin(frame / 4);

  return (
    <div
      style={{
        position: "absolute",
        top: 445,
        left: VIDEO_V5.safeSide,
        width: VIDEO_V5.viewportW,
        height: 770,
        borderRadius: 22,
        overflow: "hidden",
        background: "linear-gradient(160deg, #0D1214 0%, #07090B 100%)",
        border: "1.5px solid rgba(239, 68, 68, 0.26)",
        boxShadow: "0 32px 80px rgba(0, 0, 0, 0.7)",
        padding: 34,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: fadeOut,
        transform: `scale(${zoomIn})`,
      }}
    >
      {/* Top Row: Fragmented Lists vs Incoming Orders (purely conceptual visuals) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        {/* Conceptual Card 1: Disconnected Stock Lists */}
        <div
          style={{
            borderRadius: 18,
            padding: 26,
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(245, 158, 11, 0.28)",
            transform: `translateY(${(1 - card1P) * 24}px) rotate(-1.2deg)`,
            opacity: card1P,
            fontFamily: FONT_UI,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <span style={{ fontSize: 21, fontWeight: 700, color: BRAND_V5.amber }}>
              Dağınık Stok Listeleri
            </span>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 700,
                background: BRAND_V5.amberSoft,
                color: BRAND_V5.amber,
              }}
            >
              Tutarsız
            </span>
          </div>
          {[0.84, 0.56, 0.72, 0.48].map((w, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 16px",
                borderRadius: 10,
                background: "rgba(0,0,0,0.34)",
                marginTop: idx > 0 ? 12 : 0,
              }}
            >
              <div
                style={{
                  width: `${w * 64}%`,
                  height: 12,
                  borderRadius: 6,
                  background: "rgba(255,255,255,0.16)",
                }}
              />
              <span style={{ fontSize: 18, fontWeight: 700, color: BRAND_V5.amber }}>?</span>
            </div>
          ))}
        </div>

        {/* Conceptual Card 2: Incoming Order Queue */}
        <div
          style={{
            borderRadius: 18,
            padding: 26,
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(23, 125, 249, 0.3)",
            transform: `translateY(${(1 - card2P) * 24}px) rotate(1.1deg)`,
            opacity: card2P,
            fontFamily: FONT_UI,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <span style={{ fontSize: 21, fontWeight: 700, color: BRAND_V5.cyan }}>
              Bekleyen Siparişler
            </span>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 700,
                background: "rgba(56, 189, 248, 0.16)",
                color: BRAND_V5.cyan,
              }}
            >
              Akışta
            </span>
          </div>
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 16px",
                borderRadius: 10,
                background: "rgba(0,0,0,0.34)",
                marginTop: idx > 0 ? 12 : 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: idx === 0 ? BRAND_V5.alertRed : BRAND_V5.cyan,
                  }}
                />
                <div
                  style={{
                    width: 155 - idx * 20,
                    height: 12,
                    borderRadius: 6,
                    background: "rgba(255,255,255,0.18)",
                  }}
                />
              </div>
              <span style={{ fontSize: 16, fontWeight: 600, color: BRAND_V5.textMuted }}>
                Stok?
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Middle Tension Connector */}
      <div
        style={{
          alignSelf: "center",
          padding: "8px 22px",
          borderRadius: 999,
          background: "rgba(239, 68, 68, 0.1)",
          border: "1px solid rgba(239, 68, 68, 0.35)",
          fontFamily: FONT_UI,
          fontSize: 17,
          fontWeight: 700,
          color: "#FCA5A5",
          opacity: shelfP,
        }}
      >
        Gerçek Depo Bakiyesiyle Bağlantı Yok
      </div>

      {/* Bottom Focus Visual: Empty Warehouse Shelf & Depletion Warning */}
      <div
        style={{
          borderRadius: 20,
          padding: "30px 30px",
          background: "linear-gradient(180deg, rgba(239,68,68,0.09) 0%, rgba(12,16,18,0.92) 100%)",
          border: `1.5px solid rgba(239, 68, 68, ${0.42 * pulse})`,
          boxShadow: `0 0 42px rgba(239, 68, 68, ${0.18 * pulse})`,
          opacity: shelfP,
          transform: `translateY(${(1 - shelfP) * 28}px)`,
          fontFamily: FONT_UI,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 1.4, color: "#FCA5A5" }}>
              DEPO GÖRÜNÜRLÜĞÜ EKSİK
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: BRAND_V5.textPrimary, marginTop: 4 }}>
              Boş Raf, Sipariş Anında Fark Edilir
            </div>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              background: BRAND_V5.alertRedSoft,
              border: "1px solid rgba(239, 68, 68, 0.55)",
              color: "#FCA5A5",
              fontSize: 20,
              fontWeight: 800,
              opacity: pulse,
            }}
          >
            0 STOK RİSKİ
          </div>
        </div>

        {/* Minimalist Warehouse Rack Slot Graphic */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {["RAF A1", "RAF A2", "RAF B1", "RAF B2"].map((slot, idx) => {
            const empty = idx === 1 || idx === 2;
            return (
              <div
                key={slot}
                style={{
                  height: 126,
                  borderRadius: 14,
                  border: empty
                    ? "2px dashed rgba(239, 68, 68, 0.65)"
                    : "1px solid rgba(255, 255, 255, 0.14)",
                  background: empty ? "rgba(239, 68, 68, 0.08)" : "rgba(255, 255, 255, 0.04)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 700, color: empty ? "#FCA5A5" : BRAND_V5.textMuted }}>
                  {slot}
                </span>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: empty ? BRAND_V5.alertRed : "rgba(255,255,255,0.45)",
                  }}
                >
                  {empty ? "BOŞ" : "BELİRSİZ"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const showRealScreen = frame >= MATCH_CUT_FRAME - 4;
  const realOp = interpolate(frame, [MATCH_CUT_FRAME - 4, MATCH_CUT_FRAME + 6], [0, 1], CLAMP);

  return (
    <AbsoluteFill>
      <DarkStudioBackdropV5 accent={BRAND_V5.alertRed} />

      <SceneHeaderV5
        badge={COPY_V5.scene1.badge}
        headline={COPY_V5.scene1.headline}
        sub={COPY_V5.scene1.sub}
        accent={BRAND_V5.alertRed}
      />

      {/* Beat 1A: Operational Blind Spot (0..115) */}
      {frame < MATCH_CUT_FRAME + 6 && <ChaosOpeningStage />}

      {/* Beat 1B: Match Cut into REAL Çiçekana ERP TÜKENDİ (0 STOK) Screen */}
      {showRealScreen && (
        <div
          style={{
            position: "absolute",
            top: 445,
            left: VIDEO_V5.safeSide,
            opacity: realOp,
          }}
        >
          <ErpViewport
            src={SCREENS_V5.satinAlma}
            moduleTitle="Akıllı Satın Alma & Tedarik"
            statusTag="1 Tükendi • 3 Kritik"
            statusColor={BRAND_V5.alertRed}
            accentColor={BRAND_V5.alertRed}
            clip={SCREEN_CLIPS_V5.satinAlma}
            width={VIDEO_V5.viewportW}
            height={770}
            enterDelay={MATCH_CUT_FRAME - 4}
            subtlePerspective={false}
            keys={[
              { f: MATCH_CUT_FRAME, r: { x: 80, y: 120, w: 1020, h: 580 } },
              { f: MATCH_CUT_FRAME + 24, r: { x: 84, y: 470, w: 860, h: 235 } },
              { f: MATCH_CUT_FRAME + 64, r: { x: 86, y: 562, w: 725, h: 142 } },
              { f: 248, r: { x: 86, y: 565, w: 715, h: 138 } },
            ]}
            highlights={[
              {
                r: { x: 88, y: 196, w: 224, h: 106 },
                from: MATCH_CUT_FRAME + 6,
                to: MATCH_CUT_FRAME + 32,
                color: BRAND_V5.alertRed,
              },
              {
                r: { x: 365, y: 648, w: 132, h: 42 },
                from: MATCH_CUT_FRAME + 36,
                color: BRAND_V5.alertRed,
                dimOutside: true,
              },
              {
                r: { x: 714, y: 652, w: 72, h: 32 },
                from: MATCH_CUT_FRAME + 56,
                color: BRAND_V5.alertRed,
              },
            ]}
          />
        </div>
      )}

      {/* Grounded Real-Data Takeaway Bar */}
      <BottomCalloutStrip
        startFrame={MATCH_CUT_FRAME + 8}
        accent={BRAND_V5.alertRed}
        top={1245}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            fontFamily: FONT_UI,
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#FCA5A5", letterSpacing: 0.8 }}>
              GERÇEK ERP KRİTİK STOK UYARISI
            </div>
            <div style={{ fontSize: 25, fontWeight: 800, color: BRAND_V5.textPrimary, marginTop: 4 }}>
              Gold Varaklı Silindir Şapka Kutusu (Büyük Boy)
            </div>
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              background: BRAND_V5.alertRedSoft,
              border: "1px solid rgba(239, 68, 68, 0.55)",
              color: "#FCA5A5",
              fontSize: 20,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            TÜKENDİ (0 STOK)
          </div>
        </div>
      </BottomCalloutStrip>
    </AbsoluteFill>
  );
};

