import React from "react";
import { Composition } from "remotion";
import { DURATION, Main } from "./Main";

export const Root: React.FC = () => (
  <>
    {/* 16:9 — LinkedIn, X, Reddit, YouTube (for Medium embeds) */}
    <Composition id="Landscape" component={Main} durationInFrames={DURATION} fps={30} width={1920} height={1080} />
    {/* 4:5 — fills more of the mobile feed on LinkedIn and X */}
    <Composition id="Portrait" component={Main} durationInFrames={DURATION} fps={30} width={1080} height={1350} />
  </>
);
