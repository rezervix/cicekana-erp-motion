import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TourBottomStrip,
  TourScreenViewport,
  TourTopHeader,
  TourWhiteBackdrop,
} from "../TourUi";
import { TOUR_SCREENS } from "../theme";

/**
 * SAHNE 09 — MÜŞTERİ YÖNETİMİ VE KURUMSAL CRM (539 frames | 269.72s - 287.30s | Global start: frame 8086)
 * Kullanılan Gerçek Ekran: Ekran Görüntüsü (265).png (Müşteriler / Kurumsal CRM)
 * Seslendirme Akışı (Local frame = Global frame - 8086):
 * - local  12..159 (269.92s..274.84s): "Elbette bir tur şirketinin yönetimi yalnızca turlar ve araçlardan oluşmaz."
 * - local 169..331 (275.18s..280.56s): "Kurumsal CRM modülüyle bireysel ve kurumsal müşterilerinizi kayıt altında tutabilir,"
 * - local 337..528 (280.78s..287.14s): "müşteri ilişkilerinizi, görüşme notlarınızı, belgelerinizi ve takip görevlerinizi yönetebilirsiniz."
 */
export const Scene09CorporateCrm: React.FC = () => {
  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={9}
        moduleTag="KURUMSAL CRM · MÜŞTERİ, B2B VE FİRMA İLİŞKİLERİ YÖNETİMİ"
      />

      <TourTopHeader
        kicker="MÜŞTERİ İLİŞKİLERİ YÖNETİMİ (CRM)"
        headline="Bireysel ve Kurumsal Müşteri Portföyü, Notlar, Belgeler ve Görevler"
        subtitle="Müşteri kartları, iletişim kayıtları, müşteri skoru ve aktivite geçmişi tek ekranda"
        pills={[
          { label: "14 Aktif Müşteri · 10 Sıcak/VIP", activeFrom: 0, activeTo: 168 },
          { label: "Bireysel & Kurumsal Portföy", activeFrom: 169, activeTo: 336 },
          { label: "Notlar · Belgeler · Görevler", activeFrom: 337, activeTo: 539 },
        ]}
      />

      <TourScreenViewport
        src={TOUR_SCREENS.crmMusteriler}
        stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
        cameraKeyframes={[
          { at: 0, cx: 683, cy: 365, scale: 1.0 },
          { at: 170, cx: 360, cy: 450, scale: 1.18 },
          { at: 335, cx: 820, cy: 465, scale: 1.22 },
          { at: 530, cx: 683, cy: 410, scale: 1.06 },
        ]}
        highlights={[
          {
            x: 84,
            y: 196,
            w: 1180,
            h: 82,
            step: 1,
            label: "CRM Özeti: Aktif Müşteri (14) · Sıcak / VIP (10) · Toplam Kayıt (14)",
            labelPosition: "top",
            from: 12,
            to: 168,
          },
          {
            x: 92,
            y: 282,
            w: 348,
            h: 468,
            step: 2,
            label: "Bireysel ve Kurumsal Müşteri Portföyü",
            labelPosition: "top",
            from: 169,
            to: 528,
          },
          {
            x: 458,
            y: 282,
            w: 856,
            h: 194,
            step: 3,
            label: "Müşteri Kartı · Genel Bilgiler · Notlar & Aktivite · Sohbet · Satış & Siparişler · Belgeler · Görevler",
            labelPosition: "top",
            from: 337,
            to: 528,
          },
          {
            x: 1034,
            y: 492,
            w: 256,
            h: 204,
            step: 4,
            label: "Müşteri Skoru (%98 Alım İhtimali · Kurumsal Segment)",
            labelPosition: "bottom",
            from: 390,
            to: 528,
          },
        ]}
      />

      <TourBottomStrip
        items={[
          { step: "1", label: "Bireysel & Kurumsal Müşteri Kayıtları", at: 12, activeUntil: 336 },
          { step: "2", label: "Görüşme Notları & Aktivite Takibi", at: 337, activeUntil: 410 },
          { step: "3", label: "Müşteri Belgeleri & Takip Görevleri", at: 411 },
        ]}
      />
    </AbsoluteFill>
  );
};
