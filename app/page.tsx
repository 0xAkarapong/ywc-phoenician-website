import { AlphabetExplorer } from "./components/landing/AlphabetExplorer";
import { Civilization } from "./components/landing/Civilization";
import { Hero } from "./components/landing/Hero";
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
        <Hero />
        <Civilization />
        <Voyage />
        <AlphabetExplorer />
        <Legacy />
        <ThaiLineage />
        <NameStone />
        <MembersSection />
        <Sources />
      </main>
      <SiteFooter />
      <MusicPlayer />
    </>
  );
}
