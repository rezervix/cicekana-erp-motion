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
} from "../HotelUi";
import { HOTEL_SCREENS } from "../theme";

/**
 * SAHNE 3 — OTEL YÖNETİM PANELİ VE KAT PLANI (543 frames | 32.33s - 50.03s)
 * VO:
 * - local 7..277:   "Otel yönetim panelinde doluluk, oda durumları, satışa hazır odalar ve geciken çıkışlar gibi önemli bilgileri tek ekranda takip edersiniz."
 * - local 290..526: "Kat planında odaları durumlarına göre görüntüler, rezervasyon ve oda hesabı işlemlerine ilgili oda üzerinden ulaşırsınız."
 */
export const Scene03DashboardAndFloorPlan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Switch from 250.png (Overview KPIs & Alerts) to 251.png (Color-coded Floor Plan) at frame 282
  const floorPlanP = spring({
    frame: frame - 280,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });

  const isFloorPlan = frame >= 284;

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={3}
        moduleTag="OTEL YÖNETİM PANELİ (MİNİ PMS) · ÖN BÜRO & KAT PLANI"
      />

      <HotelTopHeader
        kicker="ÖN BÜRO VE ODA YÖNETİMİ"
        headline={
          isFloorPlan
            ? "Renk Kodlu Kat Planı ile Oda Bazlı İşlem"
            : "Oda Durumlarını Tek Ekranda Takip Edin"
        }
        pills={[
          { label: "Anlık Tesis Görünümü", activeFrom: 0, activeTo: 283 },
          { label: "Renk Kodlu Kat Planı", activeFrom: 280, activeTo: 543 },
          {
            label: "Oda Durumlarını Tek Ekranda Takip Edin",
            activeFrom: 0,
            activeTo: 543,
          },
        ]}
      />

      {/* Phase 1 (0..294): Ekran Görüntüsü (250).png — KPI Cards, Ready Rooms & Late Check-Out Alerts */}
      {frame < 298 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [280, 296], [1, 0], CLAMP),
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsOverview}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 380, scale: 1.0 },
              { at: 85, cx: 560, cy: 430, scale: 1.18 },
              { at: 195, cx: 650, cy: 485, scale: 1.2 },
              { at: 280, cx: 683, cy: 490, scale: 1.14 },
            ]}
            highlights={[
              {
                x: 118,
                y: 298,
                w: 222,
                h: 118,
                label: "Anlık Oda Doluluğu",
                labelPosition: "top",
                from: 18,
                to: 278,
              },
              {
                x: 356,
                y: 298,
                w: 222,
                h: 118,
                label: "Satışa Hazır / Temizlikte Odalar",
                labelPosition: "top",
                from: 75,
                to: 278,
              },
              {
                x: 118,
                y: 432,
                w: 1186,
                h: 86,
                label: "Bugün & Geciken Check-Out Uyarıları",
                labelPosition: "bottom",
                from: 145,
                to: 278,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 2 (280..543): Ekran Görüntüsü (251).png — Color-Coded Floor Plan & Room Cards 101, 103, 105 */}
      {frame >= 278 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(floorPlanP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(floorPlanP, [0, 1], [36, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsFloorPlan}
            cameraKeyframes={[
              { at: 280, cx: 683, cy: 420, scale: 1.02 },
              { at: 350, cx: 480, cy: 485, scale: 1.2 },
              { at: 445, cx: 740, cy: 485, scale: 1.2 },
              { at: 535, cx: 683, cy: 470, scale: 1.1 },
            ]}
            highlights={[
              {
                x: 126,
                y: 372,
                w: 224,
                h: 248,
                label: "Oda 101 · Dolu · Tek Tıkla Folio",
                labelPosition: "top",
                from: 300,
                to: 535,
              },
              {
                x: 590,
                y: 372,
                w: 224,
                h: 248,
                label: "Oda 103 · Boş & Temiz · + Rezerve Et",
                labelPosition: "top",
                from: 365,
                to: 535,
              },
              {
                x: 1054,
                y: 372,
                w: 224,
                h: 248,
                label: "Oda 105 · Kirli / Temizlik Bekliyor",
                labelPosition: "top",
                from: 430,
                to: 535,
              },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
