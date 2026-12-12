import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CLAMP,
  HotelScreenViewport,
  HotelTopHeader,
  HotelWhiteBackdrop,
} from "../HotelUi";
import {
  BRAND_HOTEL,
  FONT_HOTEL_DISPLAY,
  FONT_HOTEL_UI,
  HOTEL_SCREENS,
  SCREEN_NATIVE,
} from "../theme";

/**
 * SAHNE 1 — GÜÇLÜ AÇILIŞ (500 frames | 0.00s - 16.47s)
 * VO:
 * - 0..105:   "Bir oteli yönetmek, yalnızca odaları doldurmak değildir."
 * - 117..401: "Rezervasyonlar, giriş ve çıkış işlemleri, kat hizmetleri, teknik bakım, misafir hesapları, acenta kontenjanları ve personel süreçleri."
 * - 414..487: "Bütün bu işler birbiriyle bağlantılıdır."
 */
export const Scene01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Intro full-center typography phase (frames 0..105), transitioning smoothly into top header + large UI stage
  const introHold = interpolate(frame, [0, 88, 118], [1, 1, 0], CLAMP);
  const stageReveal = spring({
    frame: frame - 82,
    fps,
    config: { damping: 24, stiffness: 150, mass: 0.9 },
  });

  const badgeP = spring({
    frame: frame - 4,
    fps,
    config: { damping: 22, stiffness: 185 },
  });
  const titleP = spring({
    frame: frame - 14,
    fps,
    config: { damping: 22, stiffness: 170 },
  });

  // Supporting preview of 250.png appearing on the right during "Bütün bu işler birbiriyle bağlantılıdır." (f 375..500)
  const previewP = spring({
    frame: frame - 375,
    fps,
    config: { damping: 22, stiffness: 155, mass: 0.85 },
  });

  const opChips = [
    { label: "Rezervasyonlar", at: 118 },
    { label: "Giriş & Çıkış İşlemleri", at: 148 },
    { label: "Kat Hizmetleri", at: 188 },
    { label: "Teknik Bakım", at: 222 },
    { label: "Misafir Hesapları (Folio)", at: 256 },
    { label: "Acenta Kontenjanları", at: 300 },
    { label: "Personel Süreçleri", at: 345 },
  ];

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={1}
        moduleTag="OTEL YÖNETİMİ VE KURUMSAL OPERASYON"
      />

      {/* Full-screen Typographic Opening (frames 0..115) on pure white canvas */}
      {introHold > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            opacity: introHold,
            transform: `translateY(${interpolate(introHold, [0, 1], [-36, 0], CLAMP)}px)`,
            zIndex: 30,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: BRAND_HOTEL.bgSoft,
              border: `1.5px solid ${BRAND_HOTEL.cyan}`,
              boxShadow: "0 10px 28px rgba(6, 182, 212, 0.12)",
              opacity: interpolate(badgeP, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(badgeP, [0, 1], [18, 0], CLAMP)}px)`,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: BRAND_HOTEL.cyan,
              }}
            />
            <span
              style={{
                fontFamily: FONT_HOTEL_UI,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: 2.6,
                color: BRAND_HOTEL.petrolDeep,
              }}
            >
              OTEL YÖNETİMİ
            </span>
          </div>

          <div
            style={{
              fontFamily: FONT_HOTEL_DISPLAY,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: -1.6,
              lineHeight: 1.12,
              color: BRAND_HOTEL.textPrimary,
              textAlign: "center",
              maxWidth: 1280,
              opacity: interpolate(titleP, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(titleP, [0, 1], [26, 0], CLAMP)}px)`,
            }}
          >
            Sadece odalar değil, bütün bir operasyon.
          </div>

          <div
            style={{
              width: interpolate(titleP, [0, 1], [0, 160], CLAMP),
              height: 4,
              borderRadius: 2,
              background: `linear-gradient(90deg, ${BRAND_HOTEL.cyan}, ${BRAND_HOTEL.cyanSecondary})`,
            }}
          />
        </div>
      )}

      {/* Top Header + Main UI Stage (frames 82..500) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(stageReveal, [0, 0.45], [0, 1], CLAMP),
          transform: `translateY(${interpolate(stageReveal, [0, 1], [32, 0], CLAMP)}px)`,
        }}
      >
        <HotelTopHeader
          kicker="OTEL YÖNETİMİ"
          headline="Sadece odalar değil, bütün bir operasyon."
          pills={[
            { label: "Ön Büro & Odalar", activeFrom: 80, activeTo: 240 },
            { label: "Housekeeping & Teknik", activeFrom: 185, activeTo: 340 },
            { label: "Folio · Kontenjan · Personel", activeFrom: 255, activeTo: 500 },
          ]}
        />

        {/* Primary Screenshot: Turizm & Ağırlama Sektörel Yönetim Panosu.png */}
        <HotelScreenViewport
          src={HOTEL_SCREENS.turizmPano}
          stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
          cameraKeyframes={[
            { at: 85, cx: 683, cy: 365, scale: 1.0 },
            { at: 230, cx: 590, cy: 365, scale: 1.16 },
            { at: 380, cx: 565, cy: 390, scale: 1.22 },
            { at: 495, cx: 565, cy: 390, scale: 1.22 },
          ]}
          highlights={[
            {
              x: 420,
              y: 248,
              w: 282,
              h: 224,
              label: "Otel & Konaklama (Mini PMS)",
              labelPosition: "top",
              from: 130,
              to: 495,
            },
            {
              x: 432,
              y: 492,
              w: 274,
              h: 112,
              label: "Kat Planı · KBS · Folio · Housekeeping",
              labelPosition: "bottom",
              from: 240,
              to: 495,
            },
          ]}
        />

        {/* Supporting Preview Panel: Ekran Görüntüsü (250).png (frames 375..500) */}
        {frame >= 370 && (
          <div
            style={{
              position: "absolute",
              right: 92,
              top: 226,
              width: 720,
              height: 418,
              borderRadius: 16,
              backgroundColor: BRAND_HOTEL.white,
              border: `2px solid ${BRAND_HOTEL.cyan}`,
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.12)",
              overflow: "hidden",
              opacity: interpolate(previewP, [0, 0.35], [0, 1], CLAMP),
              transform: `translateX(${interpolate(previewP, [0, 1], [48, 0], CLAMP)}px) scale(${interpolate(previewP, [0, 1], [0.95, 1], CLAMP)})`,
              zIndex: 25,
            }}
          >
            <div
              style={{
                height: 34,
                padding: "0 16px",
                backgroundColor: BRAND_HOTEL.petrolDeep,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_HOTEL_UI,
                  fontSize: 12,
                  fontWeight: 700,
                  color: BRAND_HOTEL.white,
                  letterSpacing: 0.6,
                }}
              >
                OTEL ÖN BÜRO, KAT PLANI, FOLIO & HOUSEKEEPING PANELİ
              </span>
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: BRAND_HOTEL.cyan,
                }}
              />
            </div>
            <div
              style={{
                position: "relative",
                width: 720,
                height: 384,
                overflow: "hidden",
              }}
            >
              <Img
                src={staticFile(HOTEL_SCREENS.pmsOverview)}
                style={{
                  position: "absolute",
                  left: -60 * 0.56,
                  top: -70 * 0.56,
                  width: SCREEN_NATIVE.width * 0.56,
                  height: SCREEN_NATIVE.height * 0.56,
                  display: "block",
                }}
              />
              {/* 50 Oda consistency shield inside preview */}
              <div
                style={{
                  position: "absolute",
                  left: (312 - 60) * 0.56,
                  top: (100 - 70) * 0.56,
                  width: 242 * 0.56,
                  height: 28 * 0.56,
                  backgroundColor: "#FFFFFF",
                }}
              />
            </div>
          </div>
        )}

        {/* Bottom Connected Operations Strip synced to spoken list (f 118..490) */}
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            top: 980,
            height: 46,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            zIndex: 26,
          }}
        >
          {opChips.map((chip, idx) => {
            const p = spring({
              frame: frame - chip.at,
              fps,
              config: { damping: 22, stiffness: 190 },
            });
            const active = frame >= chip.at;
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 10,
                  backgroundColor: active ? BRAND_HOTEL.white : BRAND_HOTEL.bgSoft,
                  border: `1.5px solid ${
                    active ? BRAND_HOTEL.cyan : BRAND_HOTEL.borderLight
                  }`,
                  boxShadow: active
                    ? "0 6px 16px rgba(6, 182, 212, 0.10)"
                    : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                  opacity: interpolate(p, [0, 0.4], [0, 1], CLAMP),
                  transform: `translateY(${interpolate(p, [0, 1], [10, 0], CLAMP)}px)`,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: active
                      ? BRAND_HOTEL.cyan
                      : BRAND_HOTEL.borderLight,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_HOTEL_UI,
                    fontSize: 13,
                    fontWeight: 700,
                    color: BRAND_HOTEL.textPrimary,
                    whiteSpace: "nowrap",
                  }}
                >
                  {chip.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
