import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CuratedSelection from "@/components/CuratedSelection";
import CustomCakeSection from "@/components/CustomCakeSection";
import AtelierRitual from "@/components/AtelierRitual";
import ConciergeLogs from "@/components/ConciergeLogs";
import JournalGrid from "@/components/JournalGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-[84px] sm:pt-[92px]">
        <Hero />
        <CuratedSelection />
        <CustomCakeSection />
        <AtelierRitual />
        <ConciergeLogs />
        <JournalGrid />
      </main>
      <Footer />
    </>
  );
}
