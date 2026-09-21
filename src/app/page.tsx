import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CuratedSelection from "@/components/CuratedSelection";
import AtelierRitual from "@/components/AtelierRitual";
import ConciergeLogs from "@/components/ConciergeLogs";
import JournalGrid from "@/components/JournalGrid";
import Footer from "@/components/Footer";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-[64px]">
        <Hero />
        <CuratedSelection />
        <AtelierRitual />
        <ConciergeLogs />
        <JournalGrid />
      </main>
      <Footer />
    </>
  );
}
