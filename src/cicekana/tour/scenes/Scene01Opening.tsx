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
  TourBottomStrip,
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
 * SAHNE 01 — GİRİŞ: TUR FİRMASININ GÜNLÜK OPERASYONLARI VE BÜTÜNLEŞİK ERP (1161 frames | 0.00s - 38.48s)
 * Seslendirme Akışı:
 * -   0..121 (0.00s..4.04s):  "Bir tur şirketini yönetmek, yalnızca tur satmaktan ibaret değildir."
 * - 132..555 (4.40s..18.52s): "Her gün yeni tur organizasyonları hazırlamak, yolcu kontenjanlarını takip etmek, araçları ve personeli planlamak, rehberlerle iletişim kurmak, transferleri düzenlemek ve bütün bu operasyonların finansal takibini yapmak gerekir."
 * - 566..791 (18.88s..26.37s):"Üstelik tüm bunlar aynı anda devam ederken, şirketin müşterilerini, iş ortaklarını ve çalışanlarını da yönetmeniz gerekir."
 * - 804..970 (26.80s..32.33s):"Çiçekana ERP, bütün bu süreçleri tek bir yönetim altyapısı içerisinde bir araya getirir."
 * - 987..1147(32.90s..38.22s):"Peki, bir tur firması Çiçekana ERP ile günlük operasyonlarını nasıl yönetebilir?"
 */
export const Scene01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..125): Bold editorial opening typography
  const introOut = interpolate(frame, [0, 102, 128], [1, 1, 0], CLAMP);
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

  // Phase 2 (108..800): Live Tour Operations screen (261.png) + spoken daily tasks & stakeholders
  const stageIn = spring({
    frame: frame - 105,
    fps,
    config: { damping: 24, stiffness: 150, mass: 0.9 },
  });

  // Supporting stakeholder preview cards (566..795): Müşteriler (265), İş Ortakları (263), Çalışanlar (268)
  const stakeholderIn = spring({
    frame: frame - 564,
    fps,
    config: { damping: 22, stiffness: 155, mass: 0.85 },
  });
  const stakeholderOut = interpolate(frame, [784, 804], [1, 0], CLAMP);

  // Phase 3 (795..1161): Unified ERP architecture convergence -> Turizm & Ağırlama Sektörel Yönetim Panosu
  const unifiedIn = spring({
    frame: frame - 796,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });

  const isPhase3 = frame >= 798;

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={1}
        moduleTag="TUR FİRMALARI, SEYAHAT ACENTELERİ VE TUR OPERATÖRLERİ İÇİN ERP"
      />

      {/* Phase 1: Full-screen Typographic Opening (frames 0..128) */}
      {introOut > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            opacity: introOut,
            transform: `translateY(${interpolate(introOut, [0, 1], [-32, 0], CLAMP)}px)`,
            zIndex: 30,
            pointerEvents: "none",
          }}
        >
          <OfficialTourLogo width={230} />

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: BRAND_TOUR.bgSoft,
              border: `1.5px solid ${BRAND_TOUR.cyan}`,
              boxShadow: "0 10px 28px rgba(6, 182, 212, 0.12)",
              opacity: interpolate(badgeP, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(badgeP, [0, 1], [16, 0], CLAMP)}px)`,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: BRAND_TOUR.cyan,
              }}
            />
            <span
              style={{
                fontFamily: FONT_TOUR_UI,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: 2.4,
                color: BRAND_TOUR.petrolDeep,
              }}
            >
              TUR OPERATÖRLERİ VE SEYAHAT ORGANİZASYONU
            </span>
          </div>

          <div
            style={{
              fontFamily: FONT_TOUR_DISPLAY,
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: -1.5,
              lineHeight: 1.13,
              color: BRAND_TOUR.textPrimary,
              textAlign: "center",
              maxWidth: 1340,
              opacity: interpolate(titleP, [0, 0.4], [0, 1], CLAMP),
              transform: `translateY(${interpolate(titleP, [0, 1], [24, 0], CLAMP)}px)`,
            }}
          >
            Yalnızca tur satmak değil, bütün bir operasyonu yönetmek.
          </div>

          <div
            style={{
              width: interpolate(titleP, [0, 1], [0, 180], CLAMP),
              height: 4,
              borderRadius: 2,
              background: `linear-gradient(90deg, ${BRAND_TOUR.cyan}, ${BRAND_TOUR.cyanSecondary})`,
            }}
          />
        </div>
      )}

      {/* Phase 2 & Phase 3 Main Stage (frames 105..1161) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(stageIn, [0, 0.45], [0, 1], CLAMP),
          transform: `translateY(${interpolate(stageIn, [0, 1], [28, 0], CLAMP)}px)`,
        }}
      >
        <TourTopHeader
          kicker={
            isPhase3
              ? "BÜTÜNLEŞİK YÖNETİM ALTYAPISI"
              : "GÜNLÜK TUR OPERASYONLARI"
          }
          headline={
            isPhase3
              ? "Tüm Tur, Filo, Saha ve Yönetim Süreçleri Tek ERP Çatısı Altında"
              : "Tur Planlama · Kontenjan · Araç & Rehber · Transfer · Finans"
          }
          pills={[
            { label: "Tur & Kontenjan", activeFrom: 110, activeTo: 280 },
            { label: "Araç · Rehber · Transfer", activeFrom: 280, activeTo: 450 },
            { label: "Müşteri · Partner · Ekip", activeFrom: 560, activeTo: 797 },
            { label: "Tek Yönetim Altyapısı", activeFrom: 798, activeTo: 1161 },
          ]}
        />

        {/* Phase 2 (105..810): Ekran Görüntüsü (261).png showing live tour planning & resource coordination */}
        {frame < 812 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: interpolate(frame, [796, 810], [1, 0], CLAMP),
            }}
          >
            <TourScreenViewport
              src={TOUR_SCREENS.turlar}
              stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
              cameraKeyframes={[
                { at: 110, cx: 683, cy: 380, scale: 1.0 },
                { at: 215, cx: 430, cy: 455, scale: 1.18 },
                { at: 320, cx: 410, cy: 525, scale: 1.24 },
                { at: 440, cx: 683, cy: 390, scale: 1.04 },
                { at: 790, cx: 520, cy: 420, scale: 1.08 },
              ]}
              highlights={[
                {
                  x: 118,
                  y: 300,
                  w: 584,
                  h: 132,
                  step: 1,
                  label: "Tur Organizasyonu ve Yolcu Kontenjan Takibi (38/45 · %84)",
                  labelPosition: "top",
                  from: 132,
                  to: 282,
                },
                {
                  x: 126,
                  y: 440,
                  w: 440,
                  h: 48,
                  step: 2,
                  label: "Araç Plakası (34 TUR 451) · Görevli Şoför · Kokartlı Rehber",
                  labelPosition: "top",
                  from: 284,
                  to: 448,
                },
                {
                  x: 116,
                  y: 82,
                  w: 1190,
                  h: 96,
                  step: 3,
                  label: "Turlar · Koltuk & Biniş · Manifesto · Maliyet-Kâr Analizi",
                  labelPosition: "bottom",
                  from: 451,
                  to: 790,
                },
              ]}
            />

            {/* Supporting Stakeholder Overlay Cards (566..795): Müşteriler, İş Ortakları, Çalışanlar */}
            {frame >= 560 && (
              <div
                style={{
                  position: "absolute",
                  right: 92,
                  top: 212,
                  width: 610,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity:
                    interpolate(stakeholderIn, [0, 0.35], [0, 1], CLAMP) *
                    stakeholderOut,
                  transform: `translateX(${interpolate(stakeholderIn, [0, 1], [42, 0], CLAMP)}px)`,
                  zIndex: 25,
                }}
              >
                {[
                  {
                    tag: "MÜŞTERİ YÖNETİMİ (CRM)",
                    title: "Bireysel ve Kurumsal Müşteri Portföyü",
                    src: TOUR_SCREENS.crmMusteriler,
                    at: 566,
                  },
                  {
                    tag: "İŞ ORTAKLARI (B2B PARTNER AĞI)",
                    title: "Ortak Kaynak Havuzu ve Çapraz Rezervasyon",
                    src: TOUR_SCREENS.b2bOverview,
                    at: 625,
                  },
                  {
                    tag: "ÇALIŞAN VE EKİP YÖNETİMİ (İK)",
                    title: "Rehber, Şoför ve Operasyon Ekibi Süreçleri",
                    src: TOUR_SCREENS.ikYetenekHavuzu,
                    at: 685,
                  },
                ].map((card, idx) => {
                  const cardP = spring({
                    frame: frame - card.at,
                    fps,
                    config: { damping: 22, stiffness: 175 },
                  });
                  return (
                    <div
                      key={idx}
                      style={{
                        borderRadius: 14,
                        backgroundColor: BRAND_TOUR.white,
                        border: `2px solid ${BRAND_TOUR.cyan}`,
                        boxShadow: "0 10px 26px rgba(15, 23, 42, 0.14)",
                        overflow: "hidden",
                        opacity: interpolate(cardP, [0, 0.4], [0, 1], CLAMP),
                        transform: `translateY(${interpolate(cardP, [0, 1], [16, 0], CLAMP)}px)`,
                      }}
                    >
                      <div
                        style={{
                          height: 30,
                          padding: "0 14px",
                          backgroundColor: BRAND_TOUR.petrolDeep,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: FONT_TOUR_UI,
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: BRAND_TOUR.white,
                            letterSpacing: 0.6,
                          }}
                        >
                          {card.tag} — {card.title}
                        </span>
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            backgroundColor: BRAND_TOUR.cyan,
                          }}
                        />
                      </div>
                      <div
                        style={{
                          position: "relative",
                          width: 610,
                          height: 196,
                          overflow: "hidden",
                        }}
                      >
                        <Img
                          src={staticFile(card.src)}
                          style={{
                            position: "absolute",
                            left: -58 * 0.48,
                            top: -85 * 0.48,
                            width: SCREEN_NATIVE.width * 0.48,
                            height: SCREEN_NATIVE.height * 0.48,
                            display: "block",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Phase 3 (796..1161): Turizm & Ağırlama Sektörel Yönetim Panosu — Unified ERP Architecture */}
        {frame >= 794 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: interpolate(unifiedIn, [0, 0.4], [0, 1], CLAMP),
              transform: `scale(${interpolate(unifiedIn, [0, 1], [0.97, 1], CLAMP)})`,
            }}
          >
            <TourScreenViewport
              src={TOUR_SCREENS.turizmPano}
              stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
              cameraKeyframes={[
                { at: 796, cx: 683, cy: 365, scale: 1.0 },
                { at: 975, cx: 710, cy: 360, scale: 1.08 },
                { at: 1155, cx: 683, cy: 365, scale: 1.03 },
              ]}
              highlights={[
                {
                  x: 84,
                  y: 6,
                  w: 880,
                  h: 56,
                  label:
                    "Turizm Özeti · Rent-a-Car · Teslim & İade · Otel PMS · Turlar · Rehber Sahası · Partner Ağı",
                  labelPosition: "bottom",
                  from: 810,
                  to: 1150,
                },
                {
                  x: 118,
                  y: 248,
                  w: 1188,
                  h: 224,
                  label:
                    "Çiçekana ERP: Tüm Turizm, Filo, Saha ve Kurumsal Süreçler Tek Merkezde",
                  labelPosition: "top",
                  from: 865,
                  to: 1150,
                },
              ]}
            />
          </div>
        )}

        {/* Synchronized Bottom Strip tracking the spoken operational pillars */}
        <TourBottomStrip
          items={[
            { step: "1", label: "Tur & Kontenjan Planlama", at: 132, activeUntil: 283 },
            { step: "2", label: "Araç · Personel · Rehber", at: 284, activeUntil: 404 },
            { step: "3", label: "Transfer & Finansal Takip", at: 405, activeUntil: 565 },
            { step: "4", label: "Müşteri · İş Ortağı · Ekip", at: 566, activeUntil: 803 },
            { step: "5", label: "Tek ERP Yönetim Altyapısı", at: 804 },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};
