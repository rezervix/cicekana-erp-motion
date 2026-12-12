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
  OfficialHotelLogo,
} from "../HotelUi";
import {
  BRAND_HOTEL,
  FONT_HOTEL_DISPLAY,
  FONT_HOTEL_UI,
  HOTEL_SCREENS,
} from "../theme";

/**
 * SAHNE 2 — DAĞINIK SÜREÇLERDEN TEK PLATFORM'A (488 frames | 16.47s - 32.33s)
 * VO:
 * - local 6..198:   "Farklı programlara ve tablolara dağıldıklarındaysa takip zorlaşır, önemli ayrıntılar gözden kaçabilir."
 * - local 212..469: "Çiçekana ERP, otelinizin ön büro ve günlük operasyonlarını, finans, müşteri ve ekip yönetimiyle aynı platformda buluşturur."
 */
export const Scene02UnifiedPlatform: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..205): Scattered process cards converge into Çiçekana ERP platform hub
  const convergeP = spring({
    frame: frame - 140,
    fps,
    config: { damping: 24, stiffness: 120, mass: 1.0 },
  });

  // Phase 2 (198..488): Real hotel main panel (250.png) settles onto the main stage
  const panelP = spring({
    frame: frame - 196,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });

  const phase1Opacity = interpolate(frame, [188, 218], [1, 0], CLAMP);

  const cards = [
    { title: "Ön Büro & Odalar", sub: "Rezervasyon, Giriş-Çıkış, Kat Planı", x: -470, y: -170 },
    { title: "Housekeeping & Saha", sub: "Temizlik Görevleri, Teknik Arıza", x: 470, y: -170 },
    { title: "Misafir Hesabı (Folio)", sub: "Split Folio, Minibar, Faturalama", x: -510, y: 15 },
    { title: "Acenta & Tarifeler", sub: "Sezon Fiyatları, Kontenjan, Release", x: 510, y: 15 },
    { title: "Kurumsal Finans & CRM", sub: "Gelir-Gider, Nakit Akışı, Şirket/Acenta", x: -450, y: 195 },
    { title: "Ekip & Yetkilendirme", sub: "Personel Talepleri, Şube & Rol Yetkisi", x: 450, y: 195 },
  ];

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={2}
        moduleTag="BİRLEŞİK OTEL VE KURUMSAL ERP MİMARİSİ"
      />

      <HotelTopHeader
        kicker="ÖN BÜRO · SAHA · FİNANS · EKİP"
        headline="Tek Kurumsal Platform"
        subtitle="Dağınık programlar ve tablolar yerine tüm otel süreçleri aynı merkezde"
        pills={[
          { label: "Ön Büro · Saha · Finans · Ekip", activeFrom: 0, activeTo: 488 },
          { label: "Tek Kurumsal Platform", activeFrom: 195, activeTo: 488 },
        ]}
      />

      {/* Phase 1: Scattered operation cards converging into Çiçekana ERP roof */}
      {phase1Opacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 184,
            width: 1792,
            height: 846,
            borderRadius: 18,
            backgroundColor: BRAND_HOTEL.bgSoft,
            border: `1.5px solid ${BRAND_HOTEL.borderLight}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: phase1Opacity,
            overflow: "hidden",
          }}
        >
          {/* Connecting SVG lines to center */}
          <svg
            width="1792"
            height="846"
            viewBox="-896 -423 1792 846"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {cards.map((c, idx) => {
              const cx = c.x * (1 - convergeP * 0.62);
              const cy = c.y * (1 - convergeP * 0.62);
              return (
                <line
                  key={idx}
                  x1={cx}
                  y1={cy}
                  x2={0}
                  y2={0}
                  stroke={BRAND_HOTEL.cyan}
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  opacity={0.35 + 0.55 * convergeP}
                />
              );
            })}
          </svg>

          {/* Central Çiçekana ERP Platform Hub */}
          <div
            style={{
              position: "relative",
              width: 390,
              height: 210,
              borderRadius: 24,
              backgroundColor: BRAND_HOTEL.white,
              border: `2px solid ${BRAND_HOTEL.cyan}`,
              boxShadow: "0 8px 20px rgba(6, 182, 212, 0.14)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              zIndex: 10,
              transform: `scale(${0.92 + 0.1 * convergeP})`,
            }}
          >
            <OfficialHotelLogo width={220} />
            <div
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                backgroundColor: BRAND_HOTEL.petrolDeep,
                fontFamily: FONT_HOTEL_UI,
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_HOTEL.white,
                letterSpacing: 1.1,
              }}
            >
              TEK KURUMSAL PLATFORM
            </div>
          </div>

          {/* 6 Process Cards */}
          {cards.map((c, idx) => {
            const enter = spring({
              frame: frame - (8 + idx * 9),
              fps,
              config: { damping: 20, stiffness: 170 },
            });
            const x = c.x * (1 - convergeP * 0.55);
            const y = c.y * (1 - convergeP * 0.55);

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  width: 320,
                  padding: "18px 22px",
                  borderRadius: 16,
                  backgroundColor: BRAND_HOTEL.white,
                  border: `1.5px solid ${
                    convergeP > 0.3 ? BRAND_HOTEL.cyan : BRAND_HOTEL.borderLight
                  }`,
                  boxShadow: BRAND_HOTEL.shadowSoft,
                  transform: `translate3d(${x}px, ${y}px, 0) scale(${
                    interpolate(enter, [0, 1], [0.88, 1], CLAMP) *
                    (1 - convergeP * 0.08)
                  })`,
                  opacity: interpolate(enter, [0, 0.35], [0, 1], CLAMP),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor: BRAND_HOTEL.cyan,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONT_HOTEL_DISPLAY,
                      fontSize: 18,
                      fontWeight: 800,
                      color: BRAND_HOTEL.textPrimary,
                    }}
                  >
                    {c.title}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONT_HOTEL_UI,
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: BRAND_HOTEL.textSecondary,
                    paddingLeft: 19,
                  }}
                >
                  {c.sub}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Phase 2: Real Hotel Main Panel (Ekran Görüntüsü (250).png) */}
      {frame >= 190 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(panelP, [0, 0.4], [0, 1], CLAMP),
            transform: `scale(${interpolate(panelP, [0, 1], [0.96, 1], CLAMP)})`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsOverview}
            cameraKeyframes={[
              { at: 196, cx: 683, cy: 375, scale: 1.0 },
              { at: 340, cx: 650, cy: 345, scale: 1.07 },
              { at: 488, cx: 683, cy: 365, scale: 1.04 },
            ]}
            highlights={[
              {
                x: 68,
                y: 8,
                w: 880,
                h: 52,
                label: "Turizm & Otel PMS Modülleri",
                labelPosition: "bottom",
                from: 225,
                to: 480,
              },
              {
                x: 6,
                y: 190,
                w: 44,
                h: 460,
                label: "Kurumsal ERP Omurgası (Finans · CRM · İK · Görev)",
                labelPosition: "right",
                from: 270,
                to: 480,
              },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
