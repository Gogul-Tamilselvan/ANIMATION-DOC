import Hero from "@/components/hero/Hero";
import Duel from "@/components/duel/Duel";
import Prophecy from "@/components/prophecy/Prophecy";
import Finale from "@/components/finale/Finale";

export default function Home() {
  return (
    <main>
      <Hero />
      {/* Phase 2 — continues seamlessly from the hero's black ending. */}
      <Duel />
      {/* Phase 3 — the battle fades to black; the prophecy begins. */}
      <Prophecy />
      {/* Phase 4 — the climax: the storm, the last battle, and the end. */}
      <Finale />
    </main>
  );
}
