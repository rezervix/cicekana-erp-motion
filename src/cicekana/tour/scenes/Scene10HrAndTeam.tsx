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
 * SAHNE 10 — EKİP VE İNSAN KAYNAKLARI YÖNETİMİ (1095 frames | 287.30s - 323.41s | Global start: frame 8613)
 * Kullanılan Gerçek Ekranlar:
 * - Ekran Görüntüsü (268).png (İnsan Kaynakları & Yetenek Havuzu)
 * - Ekran Görüntüsü (269).png (Personel Talep Merkezi)
 * - Ekran Görüntüsü (267).png (Ekip Yük Durumu ve Denetim)
 * - Ekran Görüntüsü (270).png (Kullanıcı Yönetimi ve Rol Yetkilendirme)
 *
 * Seslendirme Akışı (Local frame = Global frame - 8613):
 * - local  11..283 (287.45s..296.52s): "İnsan kaynakları modülüyle yeni rehber, şoför ve operasyon personeli adaylarını başvurudan işe alım aşamasına kadar takip edebilirsiniz."
 * - local 293..550 (296.86s..305.43s): "Personel talep merkezi üzerinden çalışanlarınızın izin, avans ve harcama taleplerini görüntüleyebilir, onay süreçlerini yönetebilirsiniz."
 * - local 560..762 (305.76s..312.50s): "Ekip yönetimi ekranında çalışanlarınızın görev yoğunluklarını ve operasyonel iş yüklerini takip edebilirsiniz."
 * - local 772..1086(312.82s..323.30s): "Kullanıcı ve yetki yönetimi sayesinde de farklı görevlerdeki personelin sistem erişimlerini ve rollerini düzenleyebilirsiniz."
 */
export const Scene10HrAndTeam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reqIn = spring({
    frame: frame - 285,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const teamIn = spring({
    frame: frame - 552,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const usersIn = spring({
    frame: frame - 764,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });

  let headline = "İnsan Kaynakları & Yetenek Havuzu: Kanban İşe Alım Takibi";
  if (frame >= 768) {
    headline = "Kullanıcı ve Rol Yönetimi: Şube ve Görev Bazlı Erişim";
  } else if (frame >= 556) {
    headline = "Ekip Yük Durumu, Görev Yoğunluğu ve Gün Sonu Denetimi";
  } else if (frame >= 288) {
    headline = "Personel Talep Merkezi: İzin, Avans ve Harcama Onayları";
  }

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={10}
        moduleTag="İNSAN KAYNAKLARI, PERSONEL TALEPLERİ, EKİP YÜKÜ VE YETKİLENDİRME"
      />

      <TourTopHeader
        kicker="EKİP VE İNSAN KAYNAKLARI YÖNETİMİ"
        headline={headline}
        pills={[
          { label: "İK & İşe Alım Panosu", activeFrom: 0, activeTo: 287 },
          { label: "İzin & Avans Talepleri", activeFrom: 288, activeTo: 555 },
          { label: "Ekip İş Yükü & Denetim", activeFrom: 556, activeTo: 767 },
          { label: "Kullanıcı & Rol Yetkileri", activeFrom: 768, activeTo: 1095 },
        ]}
      />

      {/* 10A (0..298): Ekran Görüntüsü (268).png — İnsan Kaynakları & Yetenek Havuzu */}
      {frame < 300 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [285, 298], [1, 0], CLAMP),
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.ikYetenekHavuzu}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 365, scale: 1.0 },
              { at: 95, cx: 560, cy: 450, scale: 1.16 },
              { at: 215, cx: 820, cy: 465, scale: 1.16 },
              { at: 284, cx: 683, cy: 410, scale: 1.06 },
            ]}
            highlights={[
              {
                x: 68,
                y: 180,
                w: 1180,
                h: 92,
                step: 1,
                label:
                  "İnsan Kaynakları & Yetenek Havuzu: Toplam Başvuru (7) · Mülakat (2) · İşe Alınanlar (3)",
                labelPosition: "top",
                from: 12,
                to: 282,
              },
              {
                x: 68,
                y: 340,
                w: 1246,
                h: 390,
                step: 2,
                label:
                  "Kanban İşe Alım Panosu: Başvurdu → Mülakat → Teklif Aşaması → İşe Alındı",
                labelPosition: "top",
                from: 80,
                to: 282,
              },
            ]}
          />
        </div>
      )}

      {/* 10B (285..566): Ekran Görüntüsü (269).png — Personel Talep Merkezi */}
      {frame >= 283 && frame < 568 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(reqIn, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [552, 566], [1, 0], CLAMP),
            transform: `translateX(${interpolate(reqIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.personelTalepleri}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 285, cx: 683, cy: 365, scale: 1.02 },
              { at: 375, cx: 620, cy: 485, scale: 1.18 },
              { at: 550, cx: 683, cy: 430, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 68,
                y: 168,
                w: 1246,
                h: 132,
                step: 1,
                label:
                  "Onay Bekleyen Talepler (2 Adet) · Bu Ayki Harcamalar (₺23.500) · Açık Talepler (5 Adet)",
                labelPosition: "top",
                from: 295,
                to: 548,
              },
              {
                x: 68,
                y: 356,
                w: 1246,
                h: 360,
                step: 2,
                label:
                  "Finans / Avans · Yıllık İzin (İK) · Saha Ulaşım & Yakıt Avansı · Yönetici Onay Süreci",
                labelPosition: "top",
                from: 355,
                to: 548,
              },
            ]}
          />
        </div>
      )}

      {/* 10C (552..778): Ekran Görüntüsü (267).png — Ekip Yük Durumu ve Denetim */}
      {frame >= 550 && frame < 780 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(teamIn, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [764, 778], [1, 0], CLAMP),
            transform: `translateX(${interpolate(teamIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.ekipYukDenetim}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 552, cx: 683, cy: 340, scale: 1.04 },
              { at: 645, cx: 640, cy: 290, scale: 1.18 },
              { at: 762, cx: 683, cy: 340, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 84,
                y: 112,
                w: 1188,
                h: 86,
                step: 1,
                label:
                  "Ekip Yük Durumu ve Denetim · Gün Sonu Raporu · Müşteri Talepleri",
                labelPosition: "top",
                from: 562,
                to: 760,
              },
              {
                x: 92,
                y: 224,
                w: 416,
                h: 52,
                step: 2,
                label:
                  "Aktif Görevim · Canlı Ekip Panosu · Yönetim Paneli · İK / Performans",
                labelPosition: "bottom",
                from: 610,
                to: 760,
              },
            ]}
          />
        </div>
      )}

      {/* 10D (764..1095): Ekran Görüntüsü (270).png — Kullanıcı Yönetimi ve Rol Yetkilendirme */}
      {frame >= 762 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(usersIn, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(usersIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.kullaniciYetki}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 764, cx: 683, cy: 375, scale: 1.02 },
              { at: 865, cx: 683, cy: 430, scale: 1.14 },
              { at: 1085, cx: 683, cy: 400, scale: 1.06 },
            ]}
            highlights={[
              {
                x: 68,
                y: 96,
                w: 1190,
                h: 68,
                step: 1,
                label: "Kullanıcı Yönetimi (23 Aktif Hesap) · Rol Yönetimi",
                labelPosition: "top",
                from: 774,
                to: 1085,
              },
              {
                x: 78,
                y: 204,
                w: 1236,
                h: 468,
                step: 2,
                label:
                  "Şube & Rol Bazlı Yetkilendirme: Super Admin · Dış Tedarikçi Portalı · Saha Satış · Operasyon",
                labelPosition: "top",
                from: 830,
                to: 1085,
              },
            ]}
          />
        </div>
      )}

      <TourBottomStrip
        items={[
          { step: "1", label: "İK & İşe Alım Kanban Panosu", at: 11, activeUntil: 292 },
          { step: "2", label: "Personel İzin & Avans Talepleri", at: 293, activeUntil: 559 },
          { step: "3", label: "Ekip İş Yükü & Görev Takibi", at: 560, activeUntil: 771 },
          { step: "4", label: "Kullanıcı & Rol Yetkilendirme", at: 772 },
        ]}
      />
    </AbsoluteFill>
  );
};
