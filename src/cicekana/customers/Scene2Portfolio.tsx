import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CustomerStage } from "./CustomerStage";
import {
  BottomDetailBar,
  CustomersBackdrop,
  CustomersSceneHeader,
} from "./MotionTypography";
import {
  BRAND_CUSTOMERS,
  COPY_CUSTOMERS,
  CUSTOMER_RECTS,
  FONT_UI,
  VIDEO_CUSTOMERS,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Scene 2 (289 frames / 9.63s | global 381..670): B2B Portföy ve Hızlı Liste Yönetimi
 * Synced to müşteriler.mp3:
 * - local 11..85:  "Mevcut verilerinizi kolayca içe aktarın;" (İçe Aktar & Adaylara Aktar)
 * - local 96..278: "aktif portföyünüzü, kurumsal firmaları ve öncelikli sıcak müşterilerinizi tek ekranda yönetin."
 *   (Diagonal glide to left B2B portfolio -> Search Ara... -> Sıcak tags -> pan to right detail card)
 */
export const Scene2Portfolio: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = frame < 44 ? 0 : frame < 120 ? 1 : 2;

  return (
    <AbsoluteFill>
      <CustomersBackdrop accent={BRAND_CUSTOMERS.cyan} />

      <CustomersSceneHeader
        badge={COPY_CUSTOMERS.scene2.badge}
        headline={COPY_CUSTOMERS.scene2.headline}
        highlightWords={COPY_CUSTOMERS.scene2.highlightWords}
        accent={BRAND_CUSTOMERS.cyan}
      />

      {/* Full-Bleed Architectural Real Müşteriler Stage (PII Privacy-Masked) */}
      <div style={{ position: "absolute", top: 422, left: 0 }}>
        <CustomerStage
          screen="genel"
          clip={CUSTOMER_RECTS.workspaceFull}
          width={VIDEO_CUSTOMERS.width}
          height={600}
          enterDelay={1}
          fullBleed
          accentColor={BRAND_CUSTOMERS.cyan}
          keys={[
            // Step 1: Macro push onto İçe Aktar & Adaylara Aktar buttons
            { f: 0, r: { x: 730, y: 104, w: 460, h: 255 } },
            { f: 74, r: { x: 730, y: 104, w: 460, h: 255 } },
            // Step 2 & 3: Diagonal glide across workspace down to Left Portfolio + Search field
            { f: 118, r: { x: 92, y: 294, w: 480, h: 266 } },
            { f: 158, r: { x: 92, y: 294, w: 480, h: 266 } },
            // Step 4: Glide down B2B portfolio highlighting Sıcak priority tags
            { f: 186, r: { x: 92, y: 368, w: 460, h: 255 } },
            { f: 224, r: { x: 92, y: 368, w: 460, h: 255 } },
            // Step 5: Smooth pan right into Right Customer Detail Card
            { f: 256, r: { x: 452, y: 296, w: 886, h: 458 } },
            { f: 289, r: { x: 452, y: 296, w: 886, h: 458 } },
          ]}
          highlights={[
            {
              r: CUSTOMER_RECTS.btnIceAktar,
              from: 12,
              to: 44,
              color: BRAND_CUSTOMERS.cyanBright,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.btnAdaylaraAktar,
              from: 44,
              to: 82,
              color: BRAND_CUSTOMERS.cyanVivid,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.portfolioSearch,
              from: 118,
              to: 162,
              color: BRAND_CUSTOMERS.cyanBright,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.sicakBadgeRow1,
              from: 164,
              to: 196,
              color: BRAND_CUSTOMERS.cyanVivid,
            },
            {
              r: CUSTOMER_RECTS.sicakBadgeRow2,
              from: 180,
              to: 210,
              color: BRAND_CUSTOMERS.cyanVivid,
            },
            {
              r: CUSTOMER_RECTS.sicakBadgeRow3,
              from: 194,
              to: 226,
              color: BRAND_CUSTOMERS.cyanVivid,
            },
            {
              r: CUSTOMER_RECTS.sicakBadgeRow4,
              from: 206,
              to: 234,
              color: BRAND_CUSTOMERS.cyanVivid,
            },
            {
              r: CUSTOMER_RECTS.rightDetailPanel,
              from: 248,
              color: BRAND_CUSTOMERS.cyan,
            },
          ]}
        />
      </div>

      {/* Synchronized Supporting Feature Pillars */}
      <BottomDetailBar
        startFrame={10}
        accent={BRAND_CUSTOMERS.cyan}
        top={1075}
      >
        <div
          style={{
            fontFamily: FONT_UI,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 0.9,
                color: BRAND_CUSTOMERS.cyanBright,
              }}
            >
              TEK MERKEZLİ B2B PORTFÖY AKIŞI
            </span>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                background: BRAND_CUSTOMERS.tint,
                border: `1px solid ${BRAND_CUSTOMERS.cardBorder}`,
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_CUSTOMERS.textSoft,
              }}
            >
              Kişisel Veriler Maskelendi
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 12,
            }}
          >
            {COPY_CUSTOMERS.scene2.pillars.map((p, idx) => {
              const isFocus = idx === activeIdx;
              const op = interpolate(
                frame,
                [12 + idx * 8, 26 + idx * 8],
                [0, 1],
                CLAMP
              );
              return (
                <div
                  key={p.key}
                  style={{
                    padding: "16px 16px",
                    borderRadius: 14,
                    background: isFocus
                      ? "rgba(6, 182, 212, 0.16)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${
                      isFocus
                        ? BRAND_CUSTOMERS.cyan
                        : "rgba(255, 255, 255, 0.08)"
                    }`,
                    boxShadow: isFocus
                      ? `0 0 22px ${BRAND_CUSTOMERS.glow}`
                      : undefined,
                    opacity: op,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: isFocus
                        ? BRAND_CUSTOMERS.cyanBright
                        : BRAND_CUSTOMERS.textSecondary,
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 800,
                      color: BRAND_CUSTOMERS.textPrimary,
                      lineHeight: 1.25,
                    }}
                  >
                    {p.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </BottomDetailBar>
    </AbsoluteFill>
  );
};

