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
  HotelWhiteBackdrop,
  OfficialHotelLogo,
} from "../HotelUi";
import {
  BRAND_HOTEL,
  FONT_HOTEL_DISPLAY,
  FONT_HOTEL_UI,
} from "../theme";

/**
 * SAHNE 11 — MARKA KAPANIŞI VE CTA (508 frames | 181.80s - 198.53s)
 * VO:
 * - local   5..148: "Çiçekana ERP, otel operasyonlarını yalnızca ön bürodan ibaret görmez."
 * - local 156..289: "Günlük işleyişi ve işletme yönetimini ortak bir altyapıda bir araya getirir."
 * - local 300..494: "Otelinize özel canlı demo talep etmek ve Çiçekana ERP'yi yakından incelemek için bizimle iletişime geçin."
 * - local 494..508: Clean closing hold matching the exact end of otellericin.mp3.
 */
export const Scene11Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle closing convergence of the module pillars from the video (frames 0..170)
  const convergeP = spring({
    frame: frame - 10,
    fps,
    config: { damping: 24, stiffness: 130, mass: 0.95 },
  });

  // Official Logo reveal
  const logoP = spring({
    frame: frame - 18,
    fps,
    config: { damping: 22, stiffness: 150, mass: 0.9 },
  });

  // Brand Name "ÇİÇEKANA ERP"
  const brandNameP = spring({
    frame: frame - 52,
    fps,
    config: { damping: 22, stiffness: 165 },
  });

  // Tagline "Otel İşletmeleri İçin Tek Merkezden Yönetim"
  const taglineP = spring({
    frame: frame - 148,
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  // CTA "Otelinize Özel Canlı Demo Talep Edin" (timed to "Otelinize özel canlı demo talep etmek..." at local frame ~285)
  const ctaP = spring({
    frame: frame - 275,
    fps,
    config: { damping: 20, stiffness: 165, mass: 0.85 },
  });

  const moduleBadges = [
    "Ön Büro & Kat Planı",
    "Rezervasyon & Check-In/Out",
    "Tarife & Acenta Kontenjanı",
    "KBS Bildirim Hazırlığı",
    "Split Folio & Minibar",
    "Housekeeping & Teknik Servis",
    "B2B Partner Ağı",
    "KPI · Finans · CRM · İK · Yetkilendirme",
  ];

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={11}
        moduleTag="ÇİÇEKANA ERP · OTEL İŞLETMELERİ İÇİN TEK MERKEZDEN YÖNETİM"
      />

      <div
        style={{
          position: "absolute",
          top: 84,
          left: 64,
          right: 64,
          bottom: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Top Module Pillars Strip from Video Journey */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
            maxWidth: 1360,
            marginBottom: 42,
            opacity: interpolate(convergeP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(convergeP, [0, 1], [-18, 0], CLAMP)}px)`,
          }}
        >
          {moduleBadges.map((item, idx) => {
            const p = spring({
              frame: frame - (6 + idx * 5),
              fps,
              config: { damping: 22, stiffness: 185 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: BRAND_HOTEL.bgSoft,
                  border: `1px solid ${BRAND_HOTEL.borderLight}`,
                  opacity: interpolate(p, [0, 0.4], [0, 1], CLAMP),
                  transform: `scale(${interpolate(p, [0, 1], [0.92, 1], CLAMP)})`,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: BRAND_HOTEL.cyan,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_HOTEL_UI,
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: BRAND_HOTEL.textPrimary,
                  }}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>

        {/* Central Official Çiçekana ERP Logo Card on White Canvas */}
        <div
          style={{
            padding: "34px 64px",
            borderRadius: 28,
            backgroundColor: BRAND_HOTEL.white,
            border: `1.5px solid ${BRAND_HOTEL.borderLight}`,
            boxShadow: "0 10px 24px rgba(15, 23, 42, 0.07)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(logoP, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(logoP, [0, 1], [24, 0], CLAMP)}px) scale(${interpolate(logoP, [0, 1], [0.94, 1], CLAMP)})`,
          }}
        >
          <OfficialHotelLogo width={410} />
        </div>

        {/* 1. ÇİÇEKANA ERP */}
        <div
          style={{
            marginTop: 34,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 20px",
            borderRadius: 999,
            backgroundColor: BRAND_HOTEL.bgSoft,
            border: `1px solid ${BRAND_HOTEL.cyanBorder}`,
            opacity: interpolate(brandNameP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(brandNameP, [0, 1], [14, 0], CLAMP)}px)`,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: BRAND_HOTEL.cyan,
            }}
          />
          <span
            style={{
              fontFamily: FONT_HOTEL_UI,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 3.2,
              color: BRAND_HOTEL.petrolDeep,
            }}
          >
            ÇİÇEKANA ERP
          </span>
        </div>

        {/* 2. Otel İşletmeleri İçin Tek Merkezden Yönetim */}
        <div
          style={{
            marginTop: 18,
            fontFamily: FONT_HOTEL_DISPLAY,
            fontSize: 52,
            fontWeight: 800,
            letterSpacing: -1.3,
            lineHeight: 1.15,
            color: BRAND_HOTEL.textPrimary,
            textAlign: "center",
            opacity: interpolate(taglineP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(taglineP, [0, 1], [20, 0], CLAMP)}px)`,
          }}
        >
          Otel İşletmeleri İçin Tek Merkezden Yönetim
        </div>

        {/* 3. Otelinize Özel Canlı Demo Talep Edin */}
        <div
          style={{
            marginTop: 36,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "22px 46px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${BRAND_HOTEL.petrolDeep} 0%, ${BRAND_HOTEL.navyDark} 100%)`,
            border: `2px solid ${BRAND_HOTEL.cyan}`,
            boxShadow: "0 8px 20px rgba(10, 29, 46, 0.18)",
            opacity: interpolate(ctaP, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(ctaP, [0, 1], [18, 0], CLAMP)}px) scale(${interpolate(ctaP, [0, 1], [0.94, 1], CLAMP)})`,
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: BRAND_HOTEL.cyan,
              boxShadow: `0 0 12px ${BRAND_HOTEL.cyan}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT_HOTEL_DISPLAY,
              fontSize: 28,
              fontWeight: 800,
              color: BRAND_HOTEL.white,
              letterSpacing: -0.3,
            }}
          >
            Otelinize Özel Canlı Demo Talep Edin
          </span>
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke={BRAND_HOTEL.cyan}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
