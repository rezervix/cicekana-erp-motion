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
const TAB_SWITCH_FRAME = 204;

/**
 * Scene 4 (384 frames / 12.80s | global 1022..1406): 360° Müşteri Hafızası ve İlişkili Kişiler
 * Synced to müşteriler.mp3:
 * - local 11..201:  "Notlar, sohbetler, satış ve sipariş geçmişi, belgeler ve görevler tek kartta birleşsin."
 *   -> Horizontal tracking across the 7-tab bar on müşterilergenel.png
 * - local 210..373: "Kurumsal firmalardaki tüm ilişkili kişileri doğrudan iletişim numaralarıyla bir arada tutun."
 *   -> Authentic tab click into real müşterileriliskilikisiler.png contact grid
 */
export const Scene4RelatedPeople: React.FC = () => {
  const frame = useCurrentFrame();

  const activeTabIndex =
    frame < 20
      ? 0
      : frame < 48
      ? 1
      : frame < 74
      ? 2
      : frame < 122
      ? 3
      : frame < 158
      ? 4
      : frame < TAB_SWITCH_FRAME
      ? 5
      : 6;

  const isRelatedScreen = frame >= TAB_SWITCH_FRAME;
  const switchFade = interpolate(
    frame,
    [TAB_SWITCH_FRAME - 4, TAB_SWITCH_FRAME + 8],
    [0, 1],
    CLAMP
  );

  return (
    <AbsoluteFill>
      <CustomersBackdrop accent={BRAND_CUSTOMERS.cyan} />

      <CustomersSceneHeader
        badge={COPY_CUSTOMERS.scene4.badge}
        headline={COPY_CUSTOMERS.scene4.headline}
        highlightWords={COPY_CUSTOMERS.scene4.highlightWords}
        sub={COPY_CUSTOMERS.scene4.sub}
        accent={BRAND_CUSTOMERS.cyan}
      />

      {/* Part 4A: 7-Tab Bar Horizontal Tracking on Real Genel Bilgiler Screenshot */}
      {frame < TAB_SWITCH_FRAME + 10 && (
        <div
          style={{
            position: "absolute",
            top: 446,
            left: 0,
            opacity: 1 - switchFade,
          }}
        >
          <CustomerStage
            screen="genel"
            clip={CUSTOMER_RECTS.workspaceCleanBottom}
            width={VIDEO_CUSTOMERS.width}
            height={586}
            enterDelay={1}
            fullBleed
            accentColor={BRAND_CUSTOMERS.cyan}
            keys={[
              { f: 0, r: { x: 468, y: 312, w: 560, h: 304 } },
              { f: 46, r: { x: 580, y: 312, w: 560, h: 304 } },
              { f: 112, r: { x: 754, y: 312, w: 580, h: 315 } },
              { f: TAB_SWITCH_FRAME + 10, r: { x: 754, y: 312, w: 580, h: 315 } },
            ]}
            highlights={[
              {
                r: CUSTOMER_RECTS.tab1Genel,
                from: 2,
                to: 22,
                color: BRAND_CUSTOMERS.cyan,
              },
              {
                r: CUSTOMER_RECTS.tab2Notlar,
                from: 20,
                to: 48,
                color: BRAND_CUSTOMERS.cyanBright,
              },
              {
                r: CUSTOMER_RECTS.tab3Sohbet,
                from: 46,
                to: 74,
                color: BRAND_CUSTOMERS.cyanVivid,
              },
              {
                r: CUSTOMER_RECTS.tab4Satis,
                from: 72,
                to: 122,
                color: BRAND_CUSTOMERS.cyanBright,
              },
              {
                r: CUSTOMER_RECTS.tab5Belgeler,
                from: 120,
                to: 158,
                color: BRAND_CUSTOMERS.cyanVivid,
              },
              {
                r: CUSTOMER_RECTS.tab6Gorevler,
                from: 156,
                to: 204,
                color: BRAND_CUSTOMERS.cyanBright,
              },
            ]}
          />
        </div>
      )}

      {/* Part 4B: Authentic Tab Activation into Real İlişkili Kişiler Screenshot (PII Masked) */}
      {isRelatedScreen && (
        <div
          style={{
            position: "absolute",
            top: 446,
            left: 0,
            opacity: switchFade,
          }}
        >
          <CustomerStage
            screen="iliskili"
            clip={CUSTOMER_RECTS.workspaceCleanBottom}
            width={VIDEO_CUSTOMERS.width}
            height={586}
            enterDelay={TAB_SWITCH_FRAME}
            fullBleed
            accentColor={BRAND_CUSTOMERS.cyanVivid}
            tabCursor={{
              x: 1296,
              y: 465,
              from: TAB_SWITCH_FRAME,
              clickAt: TAB_SWITCH_FRAME + 10,
              to: TAB_SWITCH_FRAME + 36,
            }}
            keys={[
              // Start zoomed near active İlişkili Kişiler tab + top contact cards
              { f: TAB_SWITCH_FRAME, r: { x: 740, y: 368, w: 600, h: 326 } },
              { f: TAB_SWITCH_FRAME + 46, r: { x: 740, y: 368, w: 600, h: 326 } },
              // Controlled pull-back revealing the full 2-column Related Contact Grid
              { f: TAB_SWITCH_FRAME + 102, r: { x: 468, y: 316, w: 874, h: 388 } },
              { f: 384, r: { x: 468, y: 316, w: 874, h: 388 } },
            ]}
            highlights={[
              {
                r: CUSTOMER_RECTS.tab7Iliskili,
                from: TAB_SWITCH_FRAME + 6,
                to: TAB_SWITCH_FRAME + 56,
                color: BRAND_CUSTOMERS.cyanBright,
              },
              {
                r: CUSTOMER_RECTS.relatedCard1,
                from: TAB_SWITCH_FRAME + 56,
                to: TAB_SWITCH_FRAME + 96,
                color: BRAND_CUSTOMERS.cyanVivid,
              },
              {
                r: CUSTOMER_RECTS.relatedCard2,
                from: TAB_SWITCH_FRAME + 72,
                to: TAB_SWITCH_FRAME + 112,
                color: BRAND_CUSTOMERS.cyanBright,
              },
              {
                r: CUSTOMER_RECTS.relatedGrid,
                from: TAB_SWITCH_FRAME + 108,
                color: BRAND_CUSTOMERS.cyan,
                dimOutside: true,
              },
            ]}
          />
        </div>
      )}

      {/* 7-Tab Interactive Indicator Bar */}
      <BottomDetailBar
        startFrame={8}
        accent={BRAND_CUSTOMERS.cyan}
        top={1075}
      >
        <div
          style={{
            fontFamily: FONT_UI,
            display: "flex",
            flexDirection: "column",
            gap: 12,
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
              {isRelatedScreen
                ? "İLİŞKİLİ KİŞİLER • ÇOKLU İLETİŞİM YAPISI"
                : "7 SEKMELİ MÜŞTERİ YÖNETİM ÇUBUĞU"}
            </span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_CUSTOMERS.textSecondary,
              }}
            >
              Sekme {activeTabIndex + 1} / 7
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            {COPY_CUSTOMERS.scene4.tabs.map((tabLabel, idx) => {
              const isActive = idx === activeTabIndex;
              const isVisited = idx < activeTabIndex;

              return (
                <div
                  key={tabLabel}
                  style={{
                    padding: "10px 16px",
                    borderRadius: 12,
                    background: isActive
                      ? `linear-gradient(135deg, ${BRAND_CUSTOMERS.turquoiseStart}44, ${BRAND_CUSTOMERS.turquoiseEnd}33)`
                      : isVisited
                      ? "rgba(6, 182, 212, 0.08)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${
                      isActive
                        ? BRAND_CUSTOMERS.cyanBright
                        : isVisited
                        ? "rgba(6, 182, 212, 0.32)"
                        : "rgba(255, 255, 255, 0.08)"
                    }`,
                    boxShadow: isActive
                      ? `0 0 18px ${BRAND_CUSTOMERS.glow}`
                      : undefined,
                    fontSize: 17,
                    fontWeight: isActive ? 800 : 600,
                    color: isActive
                      ? BRAND_CUSTOMERS.textPrimary
                      : isVisited
                      ? BRAND_CUSTOMERS.cyanBright
                      : BRAND_CUSTOMERS.textSecondary,
                  }}
                >
                  {idx + 1}. {tabLabel}
                </div>
              );
            })}
          </div>
        </div>
      </BottomDetailBar>
    </AbsoluteFill>
  );
};

