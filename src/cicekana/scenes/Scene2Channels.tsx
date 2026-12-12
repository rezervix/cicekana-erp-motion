import React from "react";
import { DURATIONS, SCREENS, TEXTS } from "../content";
import { ScreenCamera } from "../ScreenCamera";
import { BrowserCard, Caption, CARD, Chip, Headline, SceneShell } from "../ui";

// 3–6 sn · Omnichannel: kanal KPI'ları → Trendyol sipariş kartı
export const Scene2Channels: React.FC = () => {
  const t = TEXTS.scene2;
  return (
    <SceneShell duration={DURATIONS.scene2}>
      <Headline kicker={t.kicker} text={t.headline} />
      <BrowserCard title="Omnichannel Sipariş">
        <ScreenCamera
          src={SCREENS.omnichannel}
          width={CARD.w}
          height={CARD.h}
          clip={{ x: 100, y: 100, w: 1210, h: 605 }}
          keys={[
            { f: 0, r: { x: 125, y: 185, w: 900, h: 110 } },
            { f: 30, r: { x: 125, y: 185, w: 900, h: 110 } },
            { f: 55, r: { x: 150, y: 575, w: 640, h: 130 } },
            { f: 90, r: { x: 660, y: 575, w: 640, h: 130 } },
          ]}
          highlights={[
            { r: { x: 134, y: 198, w: 225, h: 90 }, from: 6, to: 34 },
            { r: { x: 330, y: 594, w: 78, h: 22 }, from: 56 },
            { r: { x: 1044, y: 600, w: 122, h: 30 }, from: 76 },
          ]}
        />
      </BrowserCard>
      <Chip text="Trendyol · Hepsiburada · Shopify · B2B" from={14} to={44} top={CARD.y + CARD.h - 40} />
      <Caption text={t.caption} delay={50} />
    </SceneShell>
  );
};

