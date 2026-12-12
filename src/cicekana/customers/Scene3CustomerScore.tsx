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
const SCORE_PHASE_FRAME = 166;

/**
 * Scene 3 (376 frames / 12.53s | global 658..1034): İletişim Bilgileri ve Müşteri Skoru
 * Synced to müşteriler.mp3:
 * - local 10..162:  "Her müşterinizin telefon, e-posta ve adres bilgilerine anında ulaşın."
 * - local 173..366: "Sıcaklık skalası, alım ihtimali ve kurumsal segment bilgileriyle satış önceliklerinizi netleştirin."
 */
export const Scene3CustomerScore: React.FC = () => {
  const frame = useCurrentFrame();
  const isScorePhase = frame >= SCORE_PHASE_FRAME;
  const phaseMix = interpolate(
    frame,
    [SCORE_PHASE_FRAME - 6, SCORE_PHASE_FRAME + 8],
    [0, 1],
    CLAMP
  );

  return (
    <AbsoluteFill>
      <CustomersBackdrop
        accent={
          isScorePhase ? BRAND_CUSTOMERS.cyanVivid : BRAND_CUSTOMERS.cyan
        }
      />

      <CustomersSceneHeader
        badge={COPY_CUSTOMERS.scene3.badge}
        headline={COPY_CUSTOMERS.scene3.headline}
        highlightWords={COPY_CUSTOMERS.scene3.highlightWords}
        accent={BRAND_CUSTOMERS.cyan}
      />

      {/* Full-Bleed Architectural Real Müşteriler Stage (PII Masked) */}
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
            // Phase 3A: İletişim Bilgileri card (Telefon, E-posta, Adres)
            { f: 0, r: { x: 472, y: 440, w: 578, h: 316 } },
            { f: 158, r: { x: 472, y: 440, w: 578, h: 316 } },
            // Phase 3B: Macro horizontal pan across to Müşteri Skoru card (excludes AI pill below y=714)
            { f: 192, r: { x: 982, y: 500, w: 380, h: 212 } },
            { f: 224, r: { x: 982, y: 500, w: 380, h: 212 } },
            // Controlled push-in onto Alım İhtimali: %98 & Segment: Kurumsal
            { f: 256, r: { x: 1028, y: 540, w: 306, h: 170 } },
            { f: 294, r: { x: 1028, y: 540, w: 306, h: 170 } },
            // Pull back slightly to lock %98 + Segment: Kurumsal together cleanly inside frame
            { f: 326, r: { x: 982, y: 500, w: 380, h: 212 } },
            { f: 376, r: { x: 982, y: 500, w: 380, h: 212 } },
          ]}
          highlights={[
            {
              r: CUSTOMER_RECTS.iletisimTelefonField,
              from: 34,
              to: 72,
              color: BRAND_CUSTOMERS.cyanBright,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.iletisimEpostaField,
              from: 70,
              to: 108,
              color: BRAND_CUSTOMERS.cyanVivid,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.iletisimAdresField,
              from: 106,
              to: 156,
              color: BRAND_CUSTOMERS.cyanBright,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.skorSicaklikRow,
              from: 178,
              to: 224,
              color: BRAND_CUSTOMERS.cyanBright,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.skorAlimIhtimali,
              from: 226,
              to: 296,
              color: BRAND_CUSTOMERS.cyanVivid,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.skorSegment,
              from: 294,
              to: 342,
              color: BRAND_CUSTOMERS.cyanBright,
              dimOutside: true,
            },
            {
              r: CUSTOMER_RECTS.skorCard,
              from: 340,
              color: BRAND_CUSTOMERS.cyan,
            },
          ]}
        />
      </div>

      {/* Contextual Structured Data Strip */}
      <BottomDetailBar
        startFrame={10}
        accent={BRAND_CUSTOMERS.cyan}
        top={1075}
      >
        {!isScorePhase ? (
          <div
            style={{
              fontFamily: FONT_UI,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: 1 - phaseMix,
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
                İLETİŞİM BİLGİLERİ KARTI • TEK EKRANDA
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
                Kişisel Veriler Korunuyor
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
              }}
            >
              {[
                {
                  key: "TELEFON",
                  desc: "Doğrudan Numara Alanı",
                  active: frame >= 34 && frame < 72,
                },
                {
                  key: "E-POSTA",
                  desc: "Kurumsal Mail Alanı",
                  active: frame >= 70 && frame < 108,
                },
                {
                  key: "ADRES",
                  desc: "Açık Adres Kaydı",
                  active: frame >= 106,
                },
              ].map((item) => (
                <div
                  key={item.key}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 14,
                    background: item.active
                      ? "rgba(6, 182, 212, 0.16)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${
                      item.active
                        ? BRAND_CUSTOMERS.cyan
                        : "rgba(255, 255, 255, 0.08)"
                    }`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: 0.8,
                      color: item.active
                        ? BRAND_CUSTOMERS.cyanBright
                        : BRAND_CUSTOMERS.textSecondary,
                    }}
                  >
                    {item.key}
                  </div>
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      color: BRAND_CUSTOMERS.textPrimary,
                      marginTop: 6,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            style={{
              fontFamily: FONT_UI,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: phaseMix,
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
                MÜŞTERİ SKORU • ÖRNEK ARAYÜZ GÖSTERGESİ
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: BRAND_CUSTOMERS.textSecondary,
                }}
              >
                Satış Önceliklendirme Alanları
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {[
                {
                  label: "Sıcaklık Skalası",
                  value: "Sıcak",
                  active: frame >= 178 && frame < 226,
                },
                {
                  label: "Alım İhtimali",
                  value: "%98",
                  active: frame >= 226 && frame < 296,
                },
                {
                  label: "Segment",
                  value: "Kurumsal",
                  active: frame >= 294,
                },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 14,
                    background: m.active
                      ? "rgba(6, 182, 212, 0.16)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${
                      m.active
                        ? BRAND_CUSTOMERS.cyanVivid
                        : "rgba(255, 255, 255, 0.08)"
                    }`,
                    boxShadow: m.active
                      ? `0 0 22px ${BRAND_CUSTOMERS.glow}`
                      : undefined,
                  }}
                >
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: BRAND_CUSTOMERS.textSecondary,
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: m.active
                        ? BRAND_CUSTOMERS.cyanBright
                        : BRAND_CUSTOMERS.textPrimary,
                      marginTop: 4,
                    }}
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </BottomDetailBar>
    </AbsoluteFill>
  );
};

