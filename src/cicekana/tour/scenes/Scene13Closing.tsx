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
  OfficialTourLogo,
  TourScreenViewport,
  TourTopHeader,
  TourWhiteBackdrop,
} from "../TourUi";
import {
  BRAND_TOUR,
  FONT_TOUR_DISPLAY,
  FONT_TOUR_UI,
  SCREEN_NATIVE,
  TOUR_SCREENS,
} from "../theme";

/**
 * SAHNE 13 — KAPANIŞ: BÜTÜNLEŞİK TURİZM VE SEYAHAT OPERASYON ERP'Sİ (802 frames | 359.13s - 385.65s | Global start: frame 10768)
 * Seslendirme Akışı (Local frame = Global frame - 10768):
 * - local   3..443 (359.23s..373.70s): "Gördüğünüz gibi Çiçekana ERP, bir tur organizasyonunun yalnızca başlangıç ve bitiş aşamasını değil, planlama, personel görevlendirme, saha kontrolü, dış kaynak temini, filo yönetimi, müşteri ilişkileri ve finansal takip gibi birbirini tamamlayan süreçlerini bir araya getirir."
 * - local 450..548 (373.92s..377.20s): "Böylece işletmenizin farklı operasyonlarını birbirinden kopuk tablolarla değil, ortak bir yönetim altyapısı üzerinden takip edebilirsiniz."
 * - local 560..596 (377.59s..378.78s): "Çiçekana ERP."
 * - local 607..795 (379.16s..385.44s): "Tur firmaları, seyahat acenteleri ve tur operatörleri için kapsamlı bir işletme yönetim sistemi."
 * - local 795..802 (385.44s..385.65s): Kapanış.
 */
export const Scene13Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..552): Live ERP overview + 7 synchronized process pillar cards as each is spoken
  const phase1Out = interpolate(frame, [538, 558], [1, 0], CLAMP);

  // Phase 2 (545..802): Clean Corporate Brand Closing synced to "Çiçekana ERP. Tur firmaları, seyahat acenteleri ve tur operatörleri için kapsamlı bir işletme yönetim sistemi."
  const logoIn = spring({
    frame: frame - 548,
    fps,
    config: { damping: 22, stiffness: 155, mass: 0.9 },
  });
  const badgeIn = spring({
    frame: frame - 560,
    fps,
    config: { damping: 22, stiffness: 170 },
  });
  const titleIn = spring({
    frame: frame - 605,
    fps,
    config: { damping: 22, stiffness: 155 },
  });
  const summaryIn = spring({
    frame: frame - 650,
    fps,
    config: { damping: 22, stiffness: 165 },
  });

  const processCards = [
    {
      step: "01",
      title: "Tur Planlama & Kontenjan",
      sub: "Günübirlik ve konaklamalı turlar, doluluk (%84) ve hareket garantisi",
      src: TOUR_SCREENS.turlar,
      at: 65,
    },
    {
      step: "02",
      title: "Personel Görevlendirme",
      sub: "Araç plakası, şoför, kokartlı rehber ve gün gün durak programı",
      src: TOUR_SCREENS.turlar,
      at: 105,
    },
    {
      step: "03",
      title: "Saha Kontrolü & Yoklama",
      sub: "Rehber & şoför mobil ekranı, Bindi / Gelmedi ve Manifesto PDF",
      src: TOUR_SCREENS.rehberSahasi,
      at: 145,
    },
    {
      step: "04",
      title: "Dış Kaynak & B2B Partner",
      sub: "Ortak kaynak havuzu (VIP araç, rehber, transfer) ve cari mutabakat",
      src: TOUR_SCREENS.b2bPool,
      at: 190,
    },
    {
      step: "05",
      title: "Filo & Ekspertiz Yönetimi",
      sub: "Gantt müsaitlik, sözleşme, teslim-iade, HGS/ceza, KABİS ve TCO",
      src: TOUR_SCREENS.filoGantt,
      at: 235,
    },
    {
      step: "06",
      title: "CRM, İK & Ekip Yönetimi",
      sub: "Kurumsal müşteri portföyü, işe alım, personel talepleri ve roller",
      src: TOUR_SCREENS.crmMusteriler,
      at: 280,
    },
    {
      step: "07",
      title: "Finans & Oda Allotmanı",
      sub: "Gelir-gider, nakit akışı, takvim ve otel acente kontenjan takibi",
      src: TOUR_SCREENS.kurumsalFinans,
      at: 330,
    },
  ];

  const closingPillars = [
    "Tur Planlama & Takvim",
    "Araç · Şoför · Rehber Ataması",
    "Mobil Saha & Manifesto PDF",
    "B2B Partner & Kaynak Havuzu",
    "Filo Gantt · Ekspertiz · KABİS · TCO",
    "Kurumsal CRM · İK · Talepler · Yetki",
    "Kurumsal Finans & Acente Oda Allotmanı",
  ];

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={13}
        moduleTag="ÇİÇEKANA ERP · TUR FİRMALARI, SEYAHAT ACENTELERİ VE TUR OPERATÖRLERİ"
      />

      {/* Phase 1 (0..558): Connected ERP Processes Summary with Real Screen Previews */}
      {phase1Out > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: phase1Out,
          }}
        >
          <TourTopHeader
            kicker="BİRBİRİNİ TAMAMLAYAN OPERASYON SÜREÇLERİ"
            headline="Kopuk Tablolar Yerine Ortak Bir ERP Yönetim Altyapısı"
            subtitle="Planlamadan sahaya, dış kaynaktan filoya, müşteri ilişkilerinden finansa tek merkez"
            pills={[
              { label: "Planlama · Saha · Partner", activeFrom: 0, activeTo: 234 },
              { label: "Filo · CRM · Finans", activeFrom: 235, activeTo: 449 },
              { label: "Ortak Yönetim Altyapısı", activeFrom: 450, activeTo: 558 },
            ]}
          />

          {/* Left: Real Consolidated Sector Dashboard */}
          <TourScreenViewport
            src={TOUR_SCREENS.turizmPano}
            stageRect={{ left: 64, top: 184, width: 1080, height: 846 }}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 365, scale: 1.0 },
              { at: 260, cx: 700, cy: 365, scale: 1.06 },
              { at: 540, cx: 683, cy: 365, scale: 1.02 },
            ]}
            highlights={[
              {
                x: 118,
                y: 248,
                w: 1188,
                h: 224,
                label: "Turlar · Filo · B2B Partner · Konaklama Kontenjanı Tek Çatıda",
                labelPosition: "top",
                from: 20,
                to: 545,
              },
              {
                x: 118,
                y: 492,
                w: 1188,
                h: 148,
                label: "Ortak Veri ve Yönetim Altyapısı",
                labelPosition: "bottom",
                from: 445,
                to: 545,
              },
            ]}
          />

          {/* Right: 7 Synchronized Process Pillar Cards */}
          <div
            style={{
              position: "absolute",
              left: 1168,
              top: 184,
              width: 688,
              height: 846,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            {processCards.map((item, idx) => {
              const cardP = spring({
                frame: frame - item.at,
                fps,
                config: { damping: 22, stiffness: 180 },
              });
              const isReached = frame >= item.at;
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    borderRadius: 14,
                    backgroundColor: BRAND_TOUR.white,
                    border: `1.5px solid ${
                      isReached ? BRAND_TOUR.cyan : BRAND_TOUR.borderLight
                    }`,
                    boxShadow: isReached
                      ? "0 6px 18px rgba(6, 182, 212, 0.12)"
                      : BRAND_TOUR.shadowSoft,
                    padding: "10px 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 14,
                    opacity: interpolate(cardP, [0, 0.4], [0.25, 1], CLAMP),
                    transform: `translateX(${interpolate(cardP, [0, 1], [24, 0], CLAMP)}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        backgroundColor: isReached
                          ? BRAND_TOUR.petrolDeep
                          : BRAND_TOUR.bgSoft,
                        border: `1px solid ${
                          isReached ? BRAND_TOUR.cyan : BRAND_TOUR.borderLight
                        }`,
                        color: isReached
                          ? BRAND_TOUR.cyan
                          : BRAND_TOUR.textSecondary,
                        fontFamily: FONT_TOUR_UI,
                        fontSize: 13,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {item.step}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <span
                        style={{
                          fontFamily: FONT_TOUR_DISPLAY,
                          fontSize: 16.5,
                          fontWeight: 800,
                          color: BRAND_TOUR.textPrimary,
                        }}
                      >
                        {item.title}
                      </span>
                      <span
                        style={{
                          fontFamily: FONT_TOUR_UI,
                          fontSize: 12.5,
                          fontWeight: 500,
                          color: BRAND_TOUR.textSecondary,
                        }}
                      >
                        {item.sub}
                      </span>
                    </div>
                  </div>

                  {/* Mini authentic screen thumbnail */}
                  <div
                    style={{
                      position: "relative",
                      width: 128,
                      height: 72,
                      borderRadius: 8,
                      overflow: "hidden",
                      border: `1px solid ${BRAND_TOUR.borderLight}`,
                      flexShrink: 0,
                    }}
                  >
                    <Img
                      src={staticFile(item.src)}
                      style={{
                        width: SCREEN_NATIVE.width * 0.094,
                        height: SCREEN_NATIVE.height * 0.094,
                        display: "block",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Phase 2 (548..802): Final Corporate Identity & Product Definition Card */}
      {frame >= 545 && (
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
          {/* Module Badges Strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
              maxWidth: 1420,
              marginBottom: 38,
              opacity: interpolate(logoIn, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(logoIn, [0, 1], [-16, 0], CLAMP)}px)`,
            }}
          >
            {closingPillars.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: BRAND_TOUR.bgSoft,
                  border: `1px solid ${BRAND_TOUR.borderLight}`,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: BRAND_TOUR.cyan,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_TOUR_UI,
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: BRAND_TOUR.textPrimary,
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Central Official Çiçekana ERP Logo Card */}
          <div
            style={{
              padding: "32px 62px",
              borderRadius: 28,
              backgroundColor: BRAND_TOUR.white,
              border: `1.5px solid ${BRAND_TOUR.borderLight}`,
              boxShadow: "0 10px 26px rgba(15, 23, 42, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: interpolate(logoIn, [0, 0.35], [0, 1], CLAMP),
              transform: `translateY(${interpolate(logoIn, [0, 1], [22, 0], CLAMP)}px) scale(${interpolate(logoIn, [0, 1], [0.94, 1], CLAMP)})`,
            }}
          >
            <OfficialTourLogo width={400} />
          </div>

          {/* Spoken: "Çiçekana ERP." */}
          <div
            style={{
              marginTop: 30,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 22px",
              borderRadius: 999,
              backgroundColor: BRAND_TOUR.bgSoft,
              border: `1px solid ${BRAND_TOUR.cyanBorder}`,
              opacity: interpolate(badgeIn, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(badgeIn, [0, 1], [14, 0], CLAMP)}px)`,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: BRAND_TOUR.cyan,
              }}
            />
            <span
              style={{
                fontFamily: FONT_TOUR_UI,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 3.2,
                color: BRAND_TOUR.petrolDeep,
              }}
            >
              ÇİÇEKANA ERP
            </span>
          </div>

          {/* Spoken: "Tur firmaları, seyahat acenteleri ve tur operatörleri için kapsamlı bir işletme yönetim sistemi." */}
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_TOUR_DISPLAY,
              fontSize: 46,
              fontWeight: 800,
              letterSpacing: -1.1,
              lineHeight: 1.18,
              color: BRAND_TOUR.textPrimary,
              textAlign: "center",
              maxWidth: 1320,
              opacity: interpolate(titleIn, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(titleIn, [0, 1], [18, 0], CLAMP)}px)`,
            }}
          >
            Tur Firmaları, Seyahat Acenteleri ve Tur Operatörleri İçin
            <br />
            Kapsamlı İşletme Yönetim Sistemi
          </div>

          {/* Clean Corporate Architecture Pill */}
          <div
            style={{
              marginTop: 32,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "18px 40px",
              borderRadius: 999,
              background: `linear-gradient(135deg, ${BRAND_TOUR.petrolDeep} 0%, ${BRAND_TOUR.navyDark} 100%)`,
              border: `2px solid ${BRAND_TOUR.cyan}`,
              boxShadow: "0 8px 20px rgba(10, 29, 46, 0.16)",
              opacity: interpolate(summaryIn, [0, 0.35], [0, 1], CLAMP),
              transform: `translateY(${interpolate(summaryIn, [0, 1], [16, 0], CLAMP)}px)`,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: BRAND_TOUR.cyan,
                boxShadow: `0 0 10px ${BRAND_TOUR.cyan}`,
              }}
            />
            <span
              style={{
                fontFamily: FONT_TOUR_DISPLAY,
                fontSize: 22,
                fontWeight: 700,
                color: BRAND_TOUR.white,
                letterSpacing: -0.2,
              }}
            >
              Tur Planlama · Mobil Saha · B2B Partner · Filo · CRM · İK · Finans
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
