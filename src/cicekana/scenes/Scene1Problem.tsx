import React from "react";
import { BRAND, DURATIONS, SCREENS, TEXTS } from "../content";
import { ScreenCamera } from "../ScreenCamera";
import { BrowserCard, Caption, CARD, Headline, SceneShell } from "../ui";

// 0–3 sn · Akıllı Satın Alma: TÜKENDİ (0 STOK) vurgusu
export const Scene1Problem: React.FC = () => {
  const t = TEXTS.scene1;
  return (
    <SceneShell duration={DURATIONS.scene1}>
      <Headline kicker={t.kicker} text={t.headline} accent={BRAND.alert} />
      <BrowserCard title="Akıllı Satın Alma">
        <ScreenCamera
          src={SCREENS.satinAlma}
          width={CARD.w}
          height={CARD.h}
          clip={{ x: 90, y: 100, w: 1260, h: 605 }}
          keys={[
            { f: 0, r: { x: 95, y: 150, w: 900, h: 560 } },
            { f: 12, r: { x: 95, y: 150, w: 900, h: 560 } },
            { f: 42, r: { x: 110, y: 610, w: 760, h: 140 } },
            { f: 90, r: { x: 150, y: 615, w: 700, h: 130 } },
          ]}
          highlights={[
            { r: { x: 104, y: 200, w: 190, h: 72 }, from: 6, to: 34, color: BRAND.alert },
            { r: { x: 369, y: 655, w: 124, h: 35 }, from: 44, color: BRAND.alert, fill: "rgba(229,72,77,0.10)" },
            { r: { x: 722, y: 660, w: 56, h: 26 }, from: 54, color: BRAND.alert },
          ]}
        />
      </BrowserCard>
      <Caption text={t.caption} delay={46} />
    </SceneShell>
  );
};

