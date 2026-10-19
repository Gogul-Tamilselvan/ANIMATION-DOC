import "@/styles/site.css";
import { motionVars } from "@/lib/motion";
import Hero from "@/components/Hero";
import WalkSection from "@/components/WalkSection";
import CubeHero from "@/components/site/CubeHero";
import EyeBand from "@/components/site/EyeBand";
import StoryRow from "@/components/site/StoryRow";
import Tiles from "@/components/site/Tiles";
import CtaBand from "@/components/site/CtaBand";
import Finale from "@/components/site/Finale";
import Footer from "@/components/site/Footer";

/**
 * One continuous page:
 *   the autoplaying opening film → Chapters II & III (the winged man, the storm,
 *   the three kings) → the LED billboard → eye band → story → tiles →
 *   "Paradise belongs to the brave" → the finale (name, thunder, fire, title)
 *   → footer.
 */
export default function Page() {
  return (
    <main>
      <Hero />
      <WalkSection />
      <div className="site-page" style={motionVars()}>
        <CubeHero />
        <EyeBand />
        <StoryRow />
        <Tiles />
        <CtaBand />
        <Finale />
        <Footer />
      </div>
    </main>
  );
}
