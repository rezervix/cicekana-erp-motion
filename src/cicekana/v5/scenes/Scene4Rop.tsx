import React from "react";
import { AbsoluteFill } from "remotion";
import { ErpViewport } from "../ErpViewport";
import { BottomCalloutStrip, DarkStudioBackdropV5, SceneHeaderV5 } from "../MotionUI";
import { BRAND_V5, COPY_V5, FONT_UI, SCREEN_CLIPS_V5, SCREENS_V5, VIDEO_V5 } from "../theme";

/**
 * Scene 4B (181 frames / 6.03s): Akıllı Satın Alma & Tedarik Yönetimi
 * Synced to:
 * - 0..56: "Kritik stokları ise dert etmeyin." (ROP KPI & Formula overview)
 * - 56..115: "Akıllı satın alma motoru..." (Row 1: TÜKENDİ 0 Adet, SS: 12 Adet, ROP: 42 Adet)
 * - 115..181: "...ihtiyacınızı önceden hesaplasın." (80 Adet, ₺5.440, Sipariş Aç button)
 */
export const Scene4Rop: React.FC = () => {
  return (
    <AbsoluteFill>
      <DarkStudioBackdropV5 accent={BRAND_V5.emerald} />

      <SceneHeaderV5
        badge={COPY_V5.scene4b.badge}
        headline={COPY_V5.scene4b.headline}
        sub={COPY_V5.scene4b.sub}
        accent={BRAND_V5.emerald}
      />

      <div style={{ position: "absolute", top: 445, left: VIDEO_V5.safeSide }}>
        <ErpViewport
          src={SCREENS_V5.satinAlma}
          moduleTitle="Akıllı Satın Alma & Tedarik Yönetimi"
          statusTag="Canlı ROP Motoru"
          statusColor={BRAND_V5.emeraldBright}
          accentColor={BRAND_V5.emerald}
          clip={SCREEN_CLIPS_V5.satinAlma}
          width={VIDEO_V5.viewportW}
          height={770}
          enterDelay={2}
          keys={[
            { f: 0, r: { x: 78, y: 102, w: 1265, h: 602 } },
            { f: 42, r: { x: 84, y: 170, w: 860, h: 525 } },
            { f: 78, r: { x: 84, y: 472, w: 895, h: 234 } },
            { f: 118, r: { x: 560, y: 545, w: 778, h: 162 } },
            { f: 181, r: { x: 585, y: 552, w: 750, h: 155 } },
          ]}
          highlights={[
            {
              r: { x: 104, y: 492, w: 740, h: 56 },
              from: 46,
              to: 84,
              color: BRAND_V5.cyan,
            },
            {
              r: { x: 96, y: 636, w: 865, h: 64 },
              from: 80,
              to: 118,
              color: BRAND_V5.amber,
              dimOutside: true,
            },
            {
              r: { x: 1008, y: 646, w: 314, h: 52 },
              from: 120,
              color: BRAND_V5.emeraldBright,
              dimOutside: true,
            },
          ]}
        />
      </div>

      {/* Verified ROP Row Summary (100% matching screenshot Row 1) */}
      <BottomCalloutStrip startFrame={16} accent={BRAND_V5.emerald} top={1245}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            fontFamily: FONT_UI,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: BRAND_V5.emeraldBright }}>
              DİNAMİK ROP ÖNERİSİ • ONAYINIZA HAZIR
            </div>
            <div style={{ fontSize: 23, fontWeight: 700, color: BRAND_V5.textPrimary, marginTop: 4 }}>
              Güvenlik (SS): 12 Adet • Sipariş Eşiği (ROP): 42 Adet
            </div>
          </div>
          <div
            style={{
              padding: "12px 22px",
              borderRadius: 14,
              background: "rgba(16, 185, 129, 0.18)",
              border: `1.5px solid ${BRAND_V5.emeraldBright}`,
              color: BRAND_V5.emeraldBright,
              fontSize: 22,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            80 Adet • ₺5.440
          </div>
        </div>
      </BottomCalloutStrip>
    </AbsoluteFill>
  );
};

