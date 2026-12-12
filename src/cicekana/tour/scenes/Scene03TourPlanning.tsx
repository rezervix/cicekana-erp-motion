import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  TourBottomStrip,
  TourScreenViewport,
  TourTopHeader,
  TourWhiteBackdrop,
} from "../TourUi";
import { TOUR_SCREENS } from "../theme";

/**
 * SAHNE 03 — TUR PLANLAMA, KONTENJAN VE OPERASYON ATAMASI (1787 frames | 62.90s - 122.08s | Global start: frame 1881)
 * Kullanılan Gerçek Ekran: Ekran Görüntüsü (261).png
 * Seslendirme Akışı (Local frame = Global frame - 1881):
 * - local   13..65   (63.14s..64.85s):  "Şimdi turlar modülüne geçelim."
 * - local   76..370  (65.24s..75.03s):  "Günübirlik veya konaklamalı bir tur organizasyonu oluşturduğunuzda, turun tarihini, kalkış saatini, güzergahını ve yolcu kapasitesini belirleyebilirsiniz."
 * - local  380..559  (75.35s..81.33s):  "Her tur için kayıtlı yolcu sayısını, toplam kontenjanı ve doluluk oranını takip edebilirsiniz."
 * - local  569..837  (81.67s..90.60s):  "Örneğin, 45 kişilik bir Safranbolu turunda 38 yolcu kaydı bulunduğunu ve doluluğun yüzde 84 seviyesine ulaştığını görebilirsiniz."
 * - local  845..1023 (90.86s..96.79s):  "Ayrıca turun hareket garantisi durumunu ve kontenjanının dolup dolmadığını kontrol edebilirsiniz."
 * - local 1035..1132 (97.19s..100.43s): "Bir sonraki önemli aşamaysa operasyon planlamasıdır."
 * - local 1143..1300 (100.79s..106.03s):"Her tur için kullanılacak aracı, görevli şoförü ve tur rehberini belirleyebilirsiniz."
 * - local 1308..1530 (106.30s..113.70s):"Turunuzun birden fazla güne yayıldığı durumlarda, gün gün durak programlarını ve ziyaret noktalarını da takip edebilirsiniz."
 * - local 1537..1775 (113.95s..121.88s):"Böylece hangi aracın, hangi şoförün ve hangi rehberin hangi organizasyonda görev alacağı kayıtlı bir plan üzerinden yönetilir."
 */
export const Scene03TourPlanning: React.FC = () => {
  const frame = useCurrentFrame();
  const isPhaseB = frame >= 1030;

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={3}
        moduleTag="TURLAR MODÜLÜ · TUR PLANLAMA, KONTENJAN VE KAYNAK GÖREVLENDİRME"
      />

      <TourTopHeader
        kicker={
          isPhaseB
            ? "OPERASYON VE KAYNAK PLANLAMASI"
            : "TURLAR VE TAKVİM YÖNETİMİ"
        }
        headline={
          isPhaseB
            ? "Araç Plakası, Şoför, Rehber ve Gün Gün Durak Programı"
            : "Günübirlik ve Konaklamalı Turlarda Kapasite ve Doluluk"
        }
        pills={[
          { label: "Tarih · Saat · Güzergâh", activeFrom: 0, activeTo: 379 },
          { label: "38/45 Yolcu (%84 Doluluk)", activeFrom: 380, activeTo: 844 },
          { label: "Garantili Hareket & Durumlar", activeFrom: 845, activeTo: 1034 },
          { label: "Araç · Şoför · Rehber · Duraklar", activeFrom: 1035, activeTo: 1787 },
        ]}
      />

      <TourScreenViewport
        src={TOUR_SCREENS.turlar}
        stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
        cameraKeyframes={[
          // 1. General overview of Turlar module & "+ Yeni Tur Planla"
          { at: 0, cx: 683, cy: 380, scale: 1.0 },
          // 2. Tour creation, type (Konaklamalı 2 Gün / Günübirlik 1 Gün), date, departure time & route
          { at: 95, cx: 520, cy: 360, scale: 1.14 },
          { at: 260, cx: 683, cy: 380, scale: 1.08 },
          // 3. Capacity, passenger count & occupancy bars
          { at: 410, cx: 560, cy: 410, scale: 1.18 },
          // 4. Specific zoom onto Safranbolu 38 / 45 yolcu (%84) · Min: 20
          { at: 585, cx: 410, cy: 415, scale: 1.32 },
          { at: 825, cx: 410, cy: 415, scale: 1.32 },
          // 5. Movement guarantee & status filters (Garantili Hareket, Dolu/Kontenjan Kapalı, İptal Edildi)
          { at: 880, cx: 683, cy: 450, scale: 1.05 },
          { at: 1020, cx: 683, cy: 450, scale: 1.05 },
          // 6. Phase B: Vehicle (34 TUR 451), Driver (Murat Yıldız), Guide (Kerem Aksoy)
          { at: 1120, cx: 420, cy: 465, scale: 1.32 },
          { at: 1295, cx: 420, cy: 465, scale: 1.32 },
          // 7. Multi-day daily stops & itinerary (Gün 1 12:00 Safranbolu Eski Çarşı, Gün 2 10:00 Amasra Kalesi)
          { at: 1350, cx: 420, cy: 505, scale: 1.32 },
          { at: 1525, cx: 420, cy: 505, scale: 1.32 },
          // 8. Registered plan across both tours (34 TUR 451 & 34 TUR 272)
          { at: 1610, cx: 683, cy: 440, scale: 1.06 },
          { at: 1780, cx: 683, cy: 420, scale: 1.02 },
        ]}
        highlights={[
          // 1. Module header & "+ Yeni Tur Planla"
          {
            x: 116,
            y: 82,
            w: 1190,
            h: 96,
            step: 1,
            label: "Turlar & Takvim · Koltuk Planı & Biniş Haritası · Rezervasyon & Manifesto",
            labelPosition: "bottom",
            from: 10,
            to: 135,
          },
          {
            x: 356,
            y: 236,
            w: 138,
            h: 40,
            label: "+ Yeni Tur Planla",
            labelPosition: "top",
            from: 75,
            to: 205,
          },
          // 2. Tour type, date, departure time & route
          {
            x: 128,
            y: 310,
            w: 562,
            h: 74,
            step: 2,
            label: "Konaklamalı Tur (2 Gün) · İstanbul → Karabük / Bartın · 2026-11-14 06:30",
            labelPosition: "top",
            from: 140,
            to: 375,
          },
          {
            x: 730,
            y: 310,
            w: 562,
            h: 74,
            label: "Günübirlik Tur (1 Gün) · İstanbul → Şile / Ağva · 2026-11-18 08:00",
            labelPosition: "top",
            from: 210,
            to: 375,
          },
          // 3. Passenger capacity & occupancy tracking across tours
          {
            x: 128,
            y: 388,
            w: 562,
            h: 44,
            step: 3,
            label: "Kayıtlı Yolcu · Toplam Kontenjan · Doluluk Oranı",
            labelPosition: "top",
            from: 380,
            to: 565,
          },
          {
            x: 730,
            y: 388,
            w: 562,
            h: 44,
            label: "Doluluk: 24 / 27 yolcu (%89) · Min: 12",
            labelPosition: "top",
            from: 420,
            to: 565,
          },
          // 4. Exact spoken data: Safranbolu 38 / 45 yolcu (%84)
          {
            x: 128,
            y: 386,
            w: 564,
            h: 46,
            step: 4,
            label: "Safranbolu Turu: Doluluk 38 / 45 Yolcu (%84) · Min Katılımcı: 20",
            labelPosition: "top",
            from: 569,
            to: 840,
          },
          // 5. Status filters & movement guarantee badges
          {
            x: 126,
            y: 192,
            w: 678,
            h: 38,
            step: 5,
            label: "Durum Filtreleri: Satışta · Garantili Hareket · Dolu (Kontenjan Kapalı) · İptal Edildi",
            labelPosition: "top",
            from: 845,
            to: 1028,
          },
          {
            x: 720,
            y: 600,
            w: 584,
            h: 140,
            label: "Bursa Uludağ Turu · Doluluk: 39 / 45 (%87) · Garantili Hareket",
            labelPosition: "top",
            from: 885,
            to: 1028,
          },
          // 6. Vehicle plate, driver, and licensed guide assignment
          {
            x: 128,
            y: 440,
            w: 430,
            h: 46,
            step: 6,
            label: "Araç: 34 TUR 451 · Şoför: Murat Yıldız · Rehber: Kerem Aksoy",
            labelPosition: "top",
            from: 1040,
            to: 1305,
          },
          // 7. Day-by-day stop program & itinerary
          {
            x: 128,
            y: 490,
            w: 560,
            h: 48,
            step: 7,
            label: "Gün 1 12:00 Safranbolu Eski Çarşı · Gün 2 10:00 Amasra Kalesi & Liman",
            labelPosition: "top",
            from: 1308,
            to: 1535,
          },
          {
            x: 128,
            y: 542,
            w: 380,
            h: 36,
            label: "Koltuk & Duraklar · Manifesto & Rezervasyon · Kâr Analizi",
            labelPosition: "bottom",
            from: 1380,
            to: 1535,
          },
          // 8. Complete registered operational plan across tours
          {
            x: 118,
            y: 300,
            w: 584,
            h: 284,
            label: "TUR-2026-08 · Kayıtlı Operasyon ve Kaynak Planı (34 TUR 451)",
            labelPosition: "top",
            from: 1540,
            to: 1778,
          },
          {
            x: 720,
            y: 300,
            w: 584,
            h: 284,
            label: "TUR-2026-09 · Araç: 34 TUR 272 · Şoför: Hasan Demir · Rehber: Elif Karaca",
            labelPosition: "top",
            from: 1575,
            to: 1778,
          },
        ]}
      />

      <TourBottomStrip
        items={[
          { step: "1", label: "Tarih · Kalkış · Güzergâh", at: 76, activeUntil: 379 },
          { step: "2", label: "38/45 Yolcu · %84 Doluluk", at: 380, activeUntil: 844 },
          { step: "3", label: "Garantili Hareket & Kontenjan", at: 845, activeUntil: 1034 },
          { step: "4", label: "Araç · Şoför · Rehber Ataması", at: 1035, activeUntil: 1307 },
          { step: "5", label: "Gün Gün Durak & Rota Programı", at: 1308 },
        ]}
      />
    </AbsoluteFill>
  );
};
