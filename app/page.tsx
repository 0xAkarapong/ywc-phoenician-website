import { AlphabetExplorer } from "./components/landing/AlphabetExplorer";
import { Civilization } from "./components/landing/Civilization";
import { Hero3D } from "./components/landing/hero3d/Hero3D";
import { FunFacts } from "./components/landing/FunFacts";
import { Legacy } from "./components/landing/Legacy";
import { MembersSection } from "./components/landing/MembersSection";
import { NameStone } from "./components/landing/NameStone";
import { MusicPlayer } from "./components/landing/MusicPlayer";
import { SiteHeader } from "./components/landing/SiteHeader";
import { SiteFooter, Sources } from "./components/landing/SourcesAndFooter";
import { ThaiLineage } from "./components/landing/ThaiLineage";
import { Voyage } from "./components/landing/Voyage";

export default function Home() {
  return (
    <>
      <a href="#civilization" className="skip">
        ข้ามไปเนื้อหา
      </a>
      <SiteHeader />
      <main>
        <Hero3D />
        <Civilization />
        <Voyage />
        <AlphabetExplorer />
        <Legacy />
        <ThaiLineage />
        <FunFacts />
        <NameStone />
        <MembersSection />
        <Sources />
      </main>
      <SiteFooter />
      <MusicPlayer />
    </>
  );
}
