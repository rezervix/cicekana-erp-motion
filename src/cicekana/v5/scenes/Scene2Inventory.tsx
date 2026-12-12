import React from "react";
import { AbsoluteFill } from "remotion";
import { ErpViewport } from "../ErpViewport";
import { BottomCalloutStrip, DarkStudioBackdropV5, SceneHeaderV5 } from "../MotionUI";
import { BRAND_V5, COPY_V5, FONT_UI, SCREEN_CLIPS_V5, SCREENS_V5, VIDEO_V5 } from "../theme";

/**
 * Scene 2 (302 frames / 10.07s): Stok Kartları & Envanter Yönetimi
 * Synced directly to:
 * - 0..42: "Tahmin devri bitti." (Full overview)
 * - 42..126: "Çiçekana ERP ile tüm depolarınızdaki stokları," (4 Depo & ₺95.396 Canlı)
 * - 126..196: "maliyet katmanlarını" (FIFO Değerleme & ₺250,00 Katman Bazlı)
 * - 196..302: "ve yaklaşan son kullanma tarihlerini anlık görün." (SKT 5 Lot / 15 Gün)
 */
export const Scene2Inventory: React.FC = () => {
  return (
    <AbsoluteFill>
      <DarkStudioBackdropV5 accent={BRAND_V5.emerald} />

      <SceneHeaderV5
        badge={COPY_V5.scene2.badge}
        headline={COPY_V5.scene2.headline}
        sub={COPY_V5.scene2.sub}
        accent={BRAND_V5.emerald}
      />

      <div style={{ position: "absolute", top: 445, left: VIDEO_V5.safeSide }}>
        <ErpViewport
          src={SCREENS_V5.stok}
          moduleTitle="Stok Kartları & Envanter Yönetimi"
          statusTag="4 Depo • Canlı Bakiye"
          statusColor={BRAND_V5.emeraldBright}
          accentColor={BRAND_V5.emerald}
          clip={SCREEN_CLIPS_V5.stok}
          width={VIDEO_V5.viewportW}
          height={770}
          enterDelay={2}
          keys={[
            { f: 0, r: { x: 70, y: 102, w: 1260, h: 648 } },
            { f: 38, r: { x: 70, y: 102, w: 1260, h: 648 } },
            { f: 66, r: { x: 640, y: 145, w: 680, h: 460 } },
            { f: 94, r: { x: 640, y: 145, w: 680, h: 460 } },
            { f: 118, r: { x: 76, y: 145, w: 660, h: 470 } },
            { f: 152, r: { x: 96, y: 405, w: 990, h: 348 } },
            { f: 196, r: { x: 96, y: 412, w: 985, h: 340 } },
            { f: 228, r: { x: 650, y: 150, w: 660, h: 465 } },
            { f: 302, r: { x: 650, y: 150, w: 660, h: 465 } },
          ]}
          highlights={[
            {
              r: { x: 990, y: 184, w: 300, h: 116 },
              from: 58,
              to: 104,
              color: BRAND_V5.emeraldBright,
              dimOutside: true,
            },
            {
              r: { x: 86, y: 184, w: 274, h: 116 },
              from: 104,
              to: 142,
              color: BRAND_V5.emeraldBright,
              dimOutside: true,
            },
            {
              r: { x: 104, y: 472, w: 992, h: 68 },
              from: 148,
              to: 212,
              color: BRAND_V5.emeraldBright,
              dimOutside: true,
            },
            {
              r: { x: 690, y: 184, w: 276, h: 116 },
              from: 218,
              color: BRAND_V5.amber,
              dimOutside: true,
            },
          ]}
        />
      </div>

      {/* Verified Metrics Strip (100% present in Stok Kartları screenshot) */}
      <BottomCalloutStrip startFrame={14} accent={BRAND_V5.emerald} top={1245}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
            fontFamily: FONT_UI,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_V5.textMuted }}>TOPLAM STOK DEĞERİ</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: BRAND_V5.emeraldBright, marginTop: 4 }}>
              ₺95.396 <span style={{ fontSize: 16, fontWeight: 700 }}>Canlı</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_V5.textMuted }}>SKT YAKLAŞANLAR</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: BRAND_V5.amber, marginTop: 4 }}>
              5 Lot <span style={{ fontSize: 16, fontWeight: 700 }}>15 Gün</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_V5.textMuted }}>AKTİF ENVANTER</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: BRAND_V5.textPrimary, marginTop: 4 }}>
              10 Kalem <span style={{ fontSize: 16, fontWeight: 700, color: BRAND_V5.cyan }}>4 Depo</span>
            </div>
          </div>
        </div>
      </BottomCalloutStrip>
    </AbsoluteFill>
  );
};

