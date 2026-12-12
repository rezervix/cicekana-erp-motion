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
 * SAHNE 08 — FİLO MALİYETLERİ: DEPOZİTO, HGS/CEZA, KABİS HAZIRLIK VE ARAÇ KÂRLILIĞI (889 frames | 240.49s - 269.72s | Global start: frame 7209)
 * Kullanılan Gerçek Ekranlar:
 * - Ekran Görüntüsü (245).png (Depozito, Ek Ücret & HGS/Ceza Defteri)
 * - Ekran Görüntüsü (248).png (KABİS Bildirim Hazırlık ve Dışa Aktarma Merkezi)
 * - Ekran Görüntüsü (247).png (Müşteri & Sürücü Kayıtları KVKK — destekleyici önizleme)
 * - Ekran Görüntüsü (249).png (Araç Başı Doluluk & Net Kârlılık Raporu)
 *
 * Seslendirme Akışı (Local frame = Global frame - 7209):
 * - local  10..298 (240.64s..250.24s): "Ayrıca HGS geçişleri, trafik cezaları, depozito ve ek ücret kayıtları gibi filo operasyonlarına ait finansal detayları yönetebilirsiniz."
 * - local 308..541 (250.57s..258.34s): "KABİS bildirim merkezi üzerinden emniyet bildirimlerine yönelik veri hazırlama ve dışa aktarma işlemlerini gerçekleştirebilirsiniz."
 * - local 551..877 (258.67s..269.53s): "Araç başı kârlılık raporlarıysa kira gelirlerini, ek ücretleri ve toplam sahip olma maliyetlerini değerlendirerek filonuzun finansal performansını görmenize yardımcı olur."
 */
export const Scene08FleetCostsAndKabis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kabisIn = spring({
    frame: frame - 300,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const kvkkCardIn = spring({
    frame: frame - 410,
    fps,
    config: { damping: 22, stiffness: 170 },
  });
  const tcoIn = spring({
    frame: frame - 544,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });

  const isKabis = frame >= 304 && frame < 548;
  const isTco = frame >= 548;

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={8}
        moduleTag="FİLO MALİYETLERİ · DEPOZİTO, HGS/CEZA, KABİS HAZIRLIK VE TCO KÂRLILIK"
      />

      <TourTopHeader
        kicker="FİLO FİNANSI VE MEVZUAT YÖNETİMİ"
        headline={
          isTco
            ? "Araç Başı Kira Geliri, Filo TCO Gideri ve Net Kârlılık Raporu"
            : isKabis
              ? "KABİS Bildirim Hazırlama ve CSV / JSON Dışa Aktarma Merkezi"
              : "Depozito, Ek Ücret, HGS Geçişleri ve Trafik Cezası Defteri"
        }
        pills={[
          { label: "Depozito · HGS · Trafik Cezası", activeFrom: 0, activeTo: 303 },
          { label: "KABİS Hazırlık & CSV/JSON Aktarım", activeFrom: 304, activeTo: 547 },
          { label: "Araç Başı TCO & Net Kârlılık", activeFrom: 548, activeTo: 889 },
        ]}
      />

      {/* Phase 1 (0..312): Ekran Görüntüsü (245).png — Depozito, Ek Ücret & HGS/Ceza Defteri */}
      {frame < 314 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [298, 312], [1, 0], CLAMP),
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.filoHgsCeza}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 400, scale: 1.02 },
              { at: 95, cx: 620, cy: 525, scale: 1.18 },
              { at: 215, cx: 620, cy: 430, scale: 1.16 },
              { at: 298, cx: 683, cy: 430, scale: 1.06 },
            ]}
            highlights={[
              {
                x: 126,
                y: 474,
                w: 1170,
                h: 138,
                step: 1,
                label:
                  "Trafik Cezası Müşteri Yansıtması (₺2.107,2) & Kuzey Marmara / Osmangazi HGS Geçişi (₺888)",
                labelPosition: "bottom",
                from: 14,
                to: 296,
              },
              {
                x: 126,
                y: 280,
                w: 1170,
                h: 186,
                step: 2,
                label:
                  "Depozito Tahsilatı / İadesi (₺6.500) ve Hasar Onarım Bedeli Yansıtması (₺5.040)",
                labelPosition: "top",
                from: 130,
                to: 296,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 2 (300..558): Ekran Görüntüsü (248).png — KABİS Bildirim Hazırlık ve Dışa Aktarma + Ekran 247 Sürücü KVKK */}
      {frame >= 298 && frame < 560 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(kabisIn, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [542, 556], [1, 0], CLAMP),
            transform: `translateX(${interpolate(kabisIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.filoKabis}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 300, cx: 683, cy: 385, scale: 1.02 },
              { at: 375, cx: 480, cy: 310, scale: 1.24 },
              { at: 540, cx: 560, cy: 385, scale: 1.1 },
            ]}
            highlights={[
              {
                x: 118,
                y: 176,
                w: 1188,
                h: 116,
                step: 1,
                label:
                  "KABİS Bildirim Hazırlık ve Dışa Aktarma Merkezi — Veri Doğrulama ve Paket Hazırlama",
                labelPosition: "top",
                from: 310,
                to: 540,
              },
              {
                x: 132,
                y: 232,
                w: 348,
                h: 44,
                step: 2,
                label: "CSV Paketi Dışa Aktar · JSON Paketi İndir",
                labelPosition: "right",
                from: 355,
                to: 540,
              },
              {
                x: 126,
                y: 368,
                w: 690,
                h: 260,
                step: 3,
                label: "Plaka & Şasi No (VIN) · Maskeli Kimlik/Ehliyet · Alış-İade Zamanı",
                labelPosition: "top",
                from: 395,
                to: 540,
              },
            ]}
          />

          {/* Supporting View: Ekran 247 (Müşteri & Sürücü Kayıtları KVKK Maskeleme) */}
          {frame >= 406 && (
            <div
              style={{
                position: "absolute",
                right: 92,
                top: 470,
                width: 620,
                height: 336,
                borderRadius: 16,
                backgroundColor: BRAND_TOUR.white,
                border: `2px solid ${BRAND_TOUR.cyan}`,
                boxShadow: "0 12px 28px rgba(15, 23, 42, 0.14)",
                overflow: "hidden",
                opacity: interpolate(kvkkCardIn, [0, 0.35], [0, 1], CLAMP),
                transform: `translateY(${interpolate(kvkkCardIn, [0, 1], [24, 0], CLAMP)}px)`,
                zIndex: 25,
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
                    letterSpacing: 0.5,
                  }}
                >
                  MÜŞTERİ & SÜRÜCÜ KAYITLARI (KVKK MASKELEME & EHLİYET DOĞRULAMA — 48)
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
                  width: 620,
                  height: 306,
                  overflow: "hidden",
                }}
              >
                <Img
                  src={staticFile(TOUR_SCREENS.filoSurucuKvkk)}
                  style={{
                    position: "absolute",
                    left: -105 * 0.51,
                    top: -205 * 0.51,
                    width: SCREEN_NATIVE.width * 0.51,
                    height: SCREEN_NATIVE.height * 0.51,
                    display: "block",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Phase 3 (544..889): Ekran Görüntüsü (249).png — Araç Başı Doluluk & Net Kârlılık Tablosu */}
      {frame >= 542 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(tcoIn, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(tcoIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.filoKarliRapor}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 544, cx: 683, cy: 385, scale: 1.02 },
              { at: 640, cx: 740, cy: 445, scale: 1.18 },
              { at: 780, cx: 780, cy: 485, scale: 1.2 },
              { at: 880, cx: 683, cy: 430, scale: 1.06 },
            ]}
            highlights={[
              {
                x: 118,
                y: 164,
                w: 1188,
                h: 82,
                step: 1,
                label:
                  "Araç Doluluk, Gelir/Gider ve Filo TCO Entegre Kârlılık Raporları (Excel & PDF İndir)",
                labelPosition: "top",
                from: 554,
                to: 880,
              },
              {
                x: 126,
                y: 316,
                w: 1170,
                h: 246,
                step: 2,
                label:
                  "Plaka & Araç · Kira Geliri · Ek Ücret Geliri · Toplam Gelir · Filo TCO Gideri · Araç Net Kârlılık",
                labelPosition: "top",
                from: 620,
                to: 880,
              },
            ]}
          />
        </div>
      )}

      <TourBottomStrip
        items={[
          { step: "1", label: "HGS · Trafik Cezası · Depozito & Ek Ücret", at: 10, activeUntil: 307 },
          { step: "2", label: "KABİS Veri Hazırlama & CSV/JSON Aktarım", at: 308, activeUntil: 550 },
          { step: "3", label: "Kira Geliri · Filo TCO · Araç Başı Kârlılık", at: 551 },
        ]}
      />
    </AbsoluteFill>
  );
};
