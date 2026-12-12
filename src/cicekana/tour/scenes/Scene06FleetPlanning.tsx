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
  TourBottomStrip,
  TourScreenViewport,
  TourTopHeader,
  TourWhiteBackdrop,
} from "../TourUi";
import {
  BRAND_TOUR,
  FONT_TOUR_UI,
  SCREEN_NATIVE,
  TOUR_SCREENS,
} from "../theme";

/**
 * SAHNE 06 — FİLO PLANLAMA: GANTT MÜSAİTLİK TAKVİMİ, REZERVASYON VE SÖZLEŞMELER (588 frames | 213.29s - 232.51s | Global start: frame 6393)
 * Kullanılan Gerçek Ekranlar:
 * - Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi.png (Filo Yönetim Panosu)
 * - Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi Araç Müsaitlik Takvimi.png (Gantt)
 * - Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi Rezervasyon ve Sözleşme.png
 * - Ekran Görüntüsü (246).png (Araç Sınıfları & Tarifeler — destekleyici kart)
 *
 * Seslendirme Akışı (Local frame = Global frame - 6393):
 * - local  11..176 (213.46s..218.98s): "Kendi filosunu işleten tur firmaları içinse araç kiralama ve filo yönetimi modülü bulunur."
 * - local 186..436 (219.31s..227.62s): "Araç müsaitlik takvimi üzerinden filonuzdaki araçların hangi tarihlerde kirada, rezerve veya bakımda olduğunu görebilirsiniz."
 * - local 445..579 (227.92s..232.39s): "Rezervasyon ve sözleşme ekranlarıyla araç tahsislerinizi takip edebilir,"
 */
export const Scene06FleetPlanning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ganttIn = spring({
    frame: frame - 176,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const contractIn = spring({
    frame: frame - 436,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const classesCardIn = spring({
    frame: frame - 75,
    fps,
    config: { damping: 22, stiffness: 170 },
  });

  const isGantt = frame >= 180 && frame < 440;
  const isContracts = frame >= 440;

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={6}
        moduleTag="ARAÇ KİRALAMA VE FİLO YÖNETİMİ · MÜSAİTLİK GANTT VE SÖZLEŞMELER"
      />

      <TourTopHeader
        kicker="ARAÇ KİRALAMA VE FİLO YÖNETİMİ"
        headline={
          isContracts
            ? "Rezervasyon, Sözleşme ve Şoförlü Araç Tahsis Takibi"
            : isGantt
              ? "Araç Müsaitlik Takvimi (Gantt): Kirada · Rezerve · Bakımda"
              : "Filo Yönetim Panosu ve Araç Sınıfları (Minibüs 16+1 · VIP 8+1)"
        }
        pills={[
          { label: "Filo Yönetim Panosu (18 Araç)", activeFrom: 0, activeTo: 179 },
          { label: "Gantt Müsaitlik Takvimi", activeFrom: 180, activeTo: 439 },
          { label: "Rezervasyon & Sözleşmeler (19)", activeFrom: 440, activeTo: 588 },
        ]}
      />

      {/* Phase 1 (0..188): Filo Yönetim Panosu + Ekran 246 (Araç Sınıfları ve Tarifeler) preview */}
      {frame < 190 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [174, 188], [1, 0], CLAMP),
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.filoMerkez}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 365, scale: 1.0 },
              { at: 175, cx: 560, cy: 355, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 118,
                y: 112,
                w: 730,
                h: 132,
                step: 1,
                label: "Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi",
                labelPosition: "top",
                from: 10,
                to: 175,
              },
              {
                x: 118,
                y: 386,
                w: 230,
                h: 132,
                step: 2,
                label: "Kiralama Filosu: 18 Araç (6 Kirada · 8 Müsait · 2 Bakımda)",
                labelPosition: "bottom",
                from: 45,
                to: 175,
              },
            ]}
          />

          {/* Supporting View: Ekran 246 (Araç Sınıfları ve Tarifeler: Minibüs 8+1/16+1, VIP Executive) */}
          {frame >= 70 && (
            <div
              style={{
                position: "absolute",
                right: 92,
                top: 222,
                width: 680,
                height: 392,
                borderRadius: 16,
                backgroundColor: BRAND_TOUR.white,
                border: `2px solid ${BRAND_TOUR.cyan}`,
                boxShadow: "0 12px 28px rgba(15, 23, 42, 0.14)",
                overflow: "hidden",
                opacity: interpolate(classesCardIn, [0, 0.35], [0, 1], CLAMP),
                transform: `translateX(${interpolate(classesCardIn, [0, 1], [40, 0], CLAMP)}px)`,
                zIndex: 25,
              }}
            >
              <div
                style={{
                  height: 32,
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
                    fontSize: 12,
                    fontWeight: 700,
                    color: BRAND_TOUR.white,
                    letterSpacing: 0.5,
                  }}
                >
                  ARAÇ SINIFLARI VE TARİFELER (MİNİBÜS 8+1 / 16+1 · VIP EXECUTIVE · SUV)
                </span>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: BRAND_TOUR.cyan,
                  }}
                />
              </div>
              <div
                style={{
                  position: "relative",
                  width: 680,
                  height: 360,
                  overflow: "hidden",
                }}
              >
                <Img
                  src={staticFile(TOUR_SCREENS.filoSinifTarife)}
                  style={{
                    position: "absolute",
                    left: -105 * 0.56,
                    top: -200 * 0.56,
                    width: SCREEN_NATIVE.width * 0.56,
                    height: SCREEN_NATIVE.height * 0.56,
                    display: "block",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Phase 2 (176..450): Araç Müsaitlik Takvimi (Gantt) */}
      {frame >= 174 && frame < 452 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(ganttIn, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [436, 450], [1, 0], CLAMP),
            transform: `translateX(${interpolate(ganttIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.filoGantt}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 176, cx: 683, cy: 385, scale: 1.02 },
              { at: 260, cx: 650, cy: 465, scale: 1.18 },
              { at: 365, cx: 710, cy: 520, scale: 1.18 },
              { at: 435, cx: 683, cy: 450, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 800,
                y: 196,
                w: 496,
                h: 42,
                step: 1,
                label: "Durum Göstergeleri: Kirada · Rezerve · Bakımda (Kiralanamaz) · Boş / Müsait Gün",
                labelPosition: "top",
                from: 186,
                to: 434,
              },
              {
                x: 126,
                y: 398,
                w: 1170,
                h: 68,
                step: 2,
                label: "34 SNR 118 · Volkswagen Crafter Minibüs (8+1 / 16+1) — Tarih Bazlı KİRADA / BOŞ Takibi",
                labelPosition: "top",
                from: 225,
                to: 434,
              },
              {
                x: 126,
                y: 590,
                w: 1170,
                h: 68,
                step: 3,
                label: "34 SNR 990 · Honda Civic — BAKIM Durumu Takibi",
                labelPosition: "top",
                from: 315,
                to: 434,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 3 (436..588): Rezervasyon ve Sözleşme Ekranı */}
      {frame >= 434 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(contractIn, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(contractIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.filoSozlesme}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 436, cx: 683, cy: 420, scale: 1.04 },
              { at: 500, cx: 650, cy: 565, scale: 1.18 },
              { at: 582, cx: 683, cy: 480, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 126,
                y: 576,
                w: 1170,
                h: 82,
                step: 1,
                label:
                  "RNT-2026-1112 / SZL-2026-1112 · 34 SNR 118 Crafter Minibüs · Şoförlü Tahsis · Kirada",
                labelPosition: "top",
                from: 448,
                to: 582,
              },
              {
                x: 126,
                y: 666,
                w: 1170,
                h: 82,
                step: 2,
                label:
                  "RNT-2026-1110 / SZL-2026-1110 · 34 RNT 707 Mercedes-Benz Vito Tourer VIP (8+1)",
                labelPosition: "bottom",
                from: 485,
                to: 582,
              },
            ]}
          />
        </div>
      )}

      <TourBottomStrip
        items={[
          { step: "1", label: "Filo Yönetim Panosu & Araç Sınıfları", at: 11, activeUntil: 185 },
          { step: "2", label: "Gantt Müsaitlik (Kirada · Rezerve · Bakımda)", at: 186, activeUntil: 444 },
          { step: "3", label: "Rezervasyon · Sözleşme & Araç Tahsisi", at: 445 },
        ]}
      />
    </AbsoluteFill>
  );
};
