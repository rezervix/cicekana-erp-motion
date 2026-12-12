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
  TourBottomStrip,
  TourScreenViewport,
  TourTopHeader,
  TourWhiteBackdrop,
} from "../TourUi";
import { TOUR_SCREENS } from "../theme";

/**
 * SAHNE 05 — B2B İŞ ORTAĞI AĞI VE ORTAK KAYNAK HAVUZU (1566 frames | 161.50s - 213.29s | Global start: frame 4839)
 * Kullanılan Gerçek Ekranlar: Ekran Görüntüsü (263).png ve Ekran Görüntüsü (264).png
 * Seslendirme Akışı (Local frame = Global frame - 4839):
 * - local    9..128 (161.60s..165.56s): "Bir başka önemli konu da iş ortakları ve dış kaynak yönetimidir."
 * - local  139..325 (165.95s..172.13s): "Her tur firması kendi bünyesinde yeterli sayıda araca, rehbere veya şoföre sahip olmayabilir."
 * - local  337..548 (172.52s..179.55s): "Özellikle yoğun sezonlarda ya da farklı şehirlerde düzenlenen organizasyonlarda dış kaynak ihtiyacı ortaya çıkar."
 * - local  562..738 (180.02s..185.91s): "Çiçekana ERP'nin B2B partner ağı, bu ihtiyaca yönelik ortak kaynak havuzu sunar."
 * - local  751..845 (186.35s..189.46s): "Onaylı iş ortaklarının sunduğu VIP araçları,"
 * - local  852..910 (189.68s..191.64s): "kokartlı yabancı dil rehberlerini,"
 * - local  917..1056(191.87s..196.49s): "profesyonel şoförleri ve havalimanı transfer hizmetlerini görüntüleyebilirsiniz."
 * - local 1066..1234(196.82s..202.44s): "İhtiyacınıza uygun kaynakları ve bunlara ait fiyat ve komisyon bilgilerini inceleyebilirsiniz."
 * - local 1245..1408(202.81s..208.24s): "Çapraz rezervasyon yapısı sayesinde iş ortaklarınızla hizmet alışverişinizi yönetebilir,"
 * - local 1415..1555(208.47s..213.12s): "karşılıklı cari bakiyeleri ve komisyon mutabakatlarını takip edebilirsiniz."
 */
export const Scene05B2BPartnerNetwork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..680): 263.png — B2B Partner Network Overview & Company Perspective
  // Phase 2 (680..1240): 264.png — Approved Partner Resource Pool (VIP Vito 8+1, Guide, Chauffeur, Airport Transfer, Room Allotment, Tour Seat Block)
  // Phase 3 (1240..1566): 263.png — Cross-Reservation, Mutual Cari & Commission Reconciliation
  const poolIn = spring({
    frame: frame - 676,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const ledgerIn = spring({
    frame: frame - 1236,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });

  const isPhase2 = frame >= 680 && frame < 1240;
  const isPhase3 = frame >= 1240;

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={5}
        moduleTag="B2B PARTNER AĞI · ORTAK KAYNAK HAVUZU VE CARİ MUTABAKAT"
      />

      <TourTopHeader
        kicker="B2B İŞ ORTAĞI VE DIŞ KAYNAK AĞI"
        headline={
          isPhase3
            ? "Çapraz Rezervasyon, Komisyon ve Karşılıklı Cari Takibi"
            : isPhase2
              ? "Ortak Kaynak Havuzu: VIP Araç · Rehber · Şoför · Transfer"
              : "B2B Partner Ağı ile Dış Kaynak ve İş Ortağı Yönetimi"
        }
        pills={[
          { label: "B2B Partner Ağı (7 Kaynak)", activeFrom: 0, activeTo: 679 },
          { label: "VIP Vito · Rehber · Şoför · Transfer", activeFrom: 680, activeTo: 1065 },
          { label: "Partner Fiyatı & Komisyon", activeFrom: 1066, activeTo: 1239 },
          { label: "Çapraz Rezervasyon & Cari", activeFrom: 1240, activeTo: 1566 },
        ]}
      />

      {/* Phase 1 (0..692): Ekran Görüntüsü (263).png — B2B Partner Network Overview */}
      {frame < 694 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [676, 692], [1, 0], CLAMP),
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.b2bOverview}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 365, scale: 1.0 },
              { at: 180, cx: 620, cy: 255, scale: 1.15 },
              { at: 420, cx: 683, cy: 365, scale: 1.12 },
              { at: 675, cx: 683, cy: 480, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 118,
                y: 180,
                w: 1188,
                h: 122,
                step: 1,
                label:
                  "Onaylı İş Ortakları: Araç Kiralama · Tur Operatörü · Butik Otel · VIP Transfer & Ortak Filo",
                labelPosition: "top",
                from: 135,
                to: 550,
              },
              {
                x: 118,
                y: 318,
                w: 468,
                h: 86,
                step: 2,
                label: "4 Onaylı Partner · 7 Erişilebilir Ortak Partner Kaynağı",
                labelPosition: "top",
                from: 555,
                to: 675,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 2 (676..1252): Ekran Görüntüsü (264).png — Approved Partner Resource Pool */}
      {frame >= 674 && frame < 1254 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(poolIn, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [1236, 1252], [1, 0], CLAMP),
            transform: `translateY(${interpolate(poolIn, [0, 1], [24, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.b2bPool}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 676, cx: 683, cy: 410, scale: 1.02 },
              // VIP Mercedes Vito Tourer 8+1
              { at: 745, cx: 380, cy: 310, scale: 1.24 },
              // Kokartlı Rehber (İngilizce / Almanca)
              { at: 850, cx: 960, cy: 520, scale: 1.24 },
              // Profesyonel Şoför & İstanbul Havalimanı VIP Transfer
              { at: 925, cx: 683, cy: 430, scale: 1.08 },
              // Partner Fiyatı, Komisyon & Oda/Tur Koltuk Kontenjanı
              { at: 1070, cx: 683, cy: 455, scale: 1.05 },
              { at: 1235, cx: 683, cy: 430, scale: 1.04 },
            ]}
            highlights={[
              // 1. VIP Vito 8+1 (top row -> labelPosition: "top")
              {
                x: 118,
                y: 176,
                w: 384,
                h: 252,
                step: 1,
                label: "VIP Mercedes Vito Tourer 8+1 · ₺4.200/Gün · Komisyon %12",
                labelPosition: "top",
                from: 745,
                to: 1230,
              },
              // 2. Licensed English/German Tour Guide (bottom row -> labelPosition: "bottom")
              {
                x: 918,
                y: 444,
                w: 384,
                h: 242,
                step: 2,
                label: "Kokartlı Rehber (İngilizce / Almanca) · ₺3.200/Gün · Komisyon %15",
                labelPosition: "bottom",
                from: 848,
                to: 1230,
              },
              // 3. Professional Driver (bottom row -> labelPosition: "bottom")
              {
                x: 118,
                y: 444,
                w: 384,
                h: 242,
                step: 3,
                label: "Profesyonel Şoför (SRC + Psikoteknik) · ₺2.200/Gün · Komisyon %10",
                labelPosition: "bottom",
                from: 915,
                to: 1230,
              },
              // 4. Airport VIP Transfer (top row -> labelPosition: "top")
              {
                x: 918,
                y: 176,
                w: 384,
                h: 252,
                step: 4,
                label: "İstanbul Havalimanı ↔ Şehir VIP Transfer · ₺2.800/Sefer · Komisyon %10",
                labelPosition: "top",
                from: 965,
                to: 1230,
              },
              // 5. Deluxe Room Allotment & Kapadokya Tour Seat Block + Pricing/Commission
              {
                x: 518,
                y: 444,
                w: 384,
                h: 242,
                step: 5,
                label: "Otel Oda Kontenjanı (₺3.900/Gece · %10) & Tur Koltuk Bloğu",
                labelPosition: "bottom",
                from: 1066,
                to: 1230,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 3 (1236..1566): Ekran Görüntüsü (263).png — Cross-Reservation, Cari & Commission Reconciliation */}
      {frame >= 1234 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(ledgerIn, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(ledgerIn, [0, 1], [-24, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.b2bOverview}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 1236, cx: 740, cy: 380, scale: 1.2 },
              { at: 1410, cx: 780, cy: 390, scale: 1.24 },
              { at: 1555, cx: 683, cy: 380, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 598,
                y: 318,
                w: 464,
                h: 86,
                step: 1,
                label: "Çapraz Rezervasyon: 5 · Açık Alacak / Borç: ₺0 / ₺5.440",
                labelPosition: "top",
                from: 1248,
                to: 1555,
              },
              {
                x: 256,
                y: 430,
                w: 790,
                h: 40,
                step: 2,
                label:
                  "Çapraz Rezervasyonlar · Partner Firmalar & Onay · Komisyon & Mutabakat · Karşılıklı Cari",
                labelPosition: "bottom",
                from: 1390,
                to: 1555,
              },
            ]}
          />
        </div>
      )}

      <TourBottomStrip
        items={[
          { step: "1", label: "B2B Ortak Kaynak Havuzu", at: 9, activeUntil: 750 },
          { step: "2", label: "VIP Vito · Rehber · Şoför · Transfer", at: 751, activeUntil: 1065 },
          { step: "3", label: "Partner Fiyatları & Komisyon Oranları", at: 1066, activeUntil: 1244 },
          { step: "4", label: "Çapraz Rezervasyon & Karşılıklı Cari", at: 1245 },
        ]}
      />
    </AbsoluteFill>
  );
};
