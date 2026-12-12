import React from "react";
import { BRAND, DURATIONS, SCREENS, TEXTS } from "../content";
import { ScreenCamera } from "../ScreenCamera";
import { BrowserCard, Caption, CARD, Chip, Headline, SceneShell } from "../ui";

// 6–11 sn · Stok Kartları: Ekvator Kırmızı Gül satırı + LED seviye
// NOT: Gerçek öncesi/sonrası kanıtı olmadığı için hiçbir sayı değiştirilmez/sayılmaz.
const SyncIcon = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={BRAND.green} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
    <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M3 21v-5h5" />
  </svg>
);

export const Scene3Stock: React.FC = () => {
  const t = TEXTS.scene3;
  return (
    <SceneShell duration={DURATIONS.scene3}>
      <Headline kicker={t.kicker} text={t.headline} />
      <BrowserCard title="Stok Kartları & Envanter">
        <ScreenCamera
          src={SCREENS.stok}
          width={CARD.w}
          height={CARD.h}
          clip={{ x: 95, y: 100, w: 1271, h: 652 }}
          keys={[
            { f: 0, r: { x: 100, y: 190, w: 920, h: 110 } },
            { f: 25, r: { x: 100, y: 190, w: 920, h: 110 } },
            { f: 55, r: { x: 110, y: 425, w: 900, h: 330 } },
            { f: 80, r: { x: 110, y: 465, w: 760, h: 80 } },
            { f: 115, r: { x: 450, y: 460, w: 460, h: 90 } },
            { f: 150, r: { x: 470, y: 465, w: 430, h: 80 } },
          ]}
          highlights={[
            { r: { x: 110, y: 472, w: 1225, h: 66 }, from: 80, to: 108 },
            { r: { x: 664, y: 480, w: 150, h: 50 }, from: 112 },
          ]}
        />
      </BrowserCard>
      <Chip text={t.autoNote} from={95} top={CARD.y + CARD.h - 60} icon={<SyncIcon />} />
      <Caption text={t.caption} delay={30} />
    </SceneShell>
  );
};

