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
 * SAHNE 4 — REZERVASYON VE CHECK-IN / CHECK-OUT (519 frames | 50.03s - 66.93s)
 * VO:
 * - local 6..225:   "Rezervasyon takviminde oda ve tarih bazlı planlamanızı görür, rezervasyon kayıtlarını tek listede takip edersiniz."
 * - local 238..501: "Kayıtların kanal bilgilerini görüntüler, check-in ve check-out işlemlerinde ilgili misafir bilgilerine ve işlem adımlarına kolayca erişirsiniz."
 */
export const Scene04ReservationsAndCheckIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Transition from 252.png (Gantt Calendar) to 253.png (Reservation & Check-In/Out List) at local frame 230
  const listP = spring({
    frame: frame - 228,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });

  const isList = frame >= 232;

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={4}
        moduleTag="OTEL PMS · REZERVASYON TAKVİMİ VE GİRİŞ-ÇIKIŞ YÖNETİMİ"
      />

      <HotelTopHeader
        kicker="REZERVASYON VE MİSAFİR SÜREÇLERİ"
        headline={
          isList
            ? "Merkezi Rezervasyon Yönetimi ve Check-In / Check-Out"
            : "Oda × Gün Rezervasyon Takvimi"
        }
        pills={[
          { label: "Oda × Gün Rezervasyon Takvimi", activeFrom: 0, activeTo: 231 },
          { label: "Merkezi Rezervasyon Yönetimi", activeFrom: 228, activeTo: 519 },
          { label: "Check-In / Check-Out Takibi", activeFrom: 310, activeTo: 519 },
        ]}
      />

      {/* Phase 1 (0..244): Ekran Görüntüsü (252).png — Oda × Gün Gantt Calendar */}
      {frame < 246 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [228, 244], [1, 0], CLAMP),
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsGantt}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 384, scale: 1.0 },
              { at: 80, cx: 560, cy: 380, scale: 1.18 },
              { at: 185, cx: 760, cy: 380, scale: 1.18 },
              { at: 230, cx: 683, cy: 380, scale: 1.1 },
            ]}
            highlights={[
              {
                x: 84,
                y: 264,
                w: 1218,
                h: 282,
                label: "Oda × Gün Rezervasyon Çizelgesi (101–104)",
                labelPosition: "top",
                from: 18,
                to: 226,
              },
              {
                x: 422,
                y: 310,
                w: 446,
                h: 224,
                label: "Tarih Bazlı Dolu ve Rezerve Bloklar",
                labelPosition: "bottom",
                from: 85,
                to: 226,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 2 (228..519): Ekran Görüntüsü (253).png — Reservation List, Channels & Check-In/Out Actions */}
      {frame >= 226 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(listP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateX(${interpolate(listP, [0, 1], [36, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsReservations}
            cameraKeyframes={[
              { at: 228, cx: 683, cy: 400, scale: 1.02 },
              { at: 315, cx: 480, cy: 450, scale: 1.18 },
              { at: 410, cx: 880, cy: 465, scale: 1.22 },
              { at: 510, cx: 683, cy: 430, scale: 1.06 },
            ]}
            highlights={[
              {
                x: 90,
                y: 266,
                w: 280,
                h: 486,
                label: "Rezervasyon No & Kanal Bilgisi",
                labelPosition: "top",
                from: 245,
                to: 512,
              },
              {
                x: 562,
                y: 266,
                w: 170,
                h: 486,
                label: "Misafir Bilgileri (KVKK Maskeli)",
                labelPosition: "top",
                from: 315,
                to: 512,
              },
              {
                x: 1122,
                y: 266,
                w: 182,
                h: 486,
                label: "Check-In · Check-Out · Folio İşlemleri",
                labelPosition: "top",
                from: 375,
                to: 512,
              },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
