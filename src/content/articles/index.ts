import type { ComponentType } from "react";

import { WhyIWrotePocketWinners } from "./WhyIWrotePocketWinners";
import { RyanairAppProfitEngine } from "./RyanairAppProfitEngine";
import { BoostingConversionByRemovingOneWord } from "./BoostingConversionByRemovingOneWord";
import { WhySpotifyNeverLetsTheMusicStop } from "./WhySpotifyNeverLetsTheMusicStop";
import { TasteWhatYouCook } from "./TasteWhatYouCook";
import { BottleOfWineValidateFirstApp } from "./BottleOfWineValidateFirstApp";
import { ExtendedPirateFunnel } from "./ExtendedPirateFunnel";
import { MobileRevenueBeyondPaywall } from "./MobileRevenueBeyondPaywall";
import { HowStarbucksWinsBackTheCafe } from "./HowStarbucksWinsBackTheCafe";
import { FourStrategiesAiEra } from "./FourStrategiesAiEra";

export const articleBodyBySlug: Record<string, ComponentType> = {
  "four-strategies-to-compete-in-the-ai-era": FourStrategiesAiEra,
  "how-starbucks-wins-back-the-cafe": HowStarbucksWinsBackTheCafe,
  "mobile-revenue-beyond-the-paywall": MobileRevenueBeyondPaywall,
  "why-i-wrote-pocket-winners": WhyIWrotePocketWinners,
  "ryanair-app-profit-engine": RyanairAppProfitEngine,
  "boosting-conversion-by-removing-one-word": BoostingConversionByRemovingOneWord,
  "why-spotify-never-lets-the-music-stop": WhySpotifyNeverLetsTheMusicStop,
  "taste-what-you-cook": TasteWhatYouCook,
  "how-a-bottle-of-wine-helped-us-validate-our-first-app":
    BottleOfWineValidateFirstApp,
  "extended-pirate-funnel": ExtendedPirateFunnel,
};
