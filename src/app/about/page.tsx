"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { useStore } from "@/context/StoreContext";
import { translations } from "@/data/translations";

export default function AboutPage() {
  const { language } = useLanguage();
  const { content, whatsappNumber } = useStore();
  const t = translations.aboutPage;

  const aboutData = content.about;
  const hampersWaMessage = t.hampersWaMessage(language);
  const ingredientsImage =
    aboutData.ingredientsImage || "/images/about_ingredients.jpg";
  const hampersImage = aboutData.hampersImage || "/images/about_hampers.jpg";

  return (
    <>
      <Navbar />

      <main className="pt-[80px] sm:pt-[96px] bg-[#F9F8F5] text-on-surface">
        {/* Header / Hero Manifesto */}
        <section className="px-margin-mobile md:px-margin-desktop py-8 sm:py-12 max-w-container-max mx-auto">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <Link
              href="/#collection"
              className="inline-flex items-center gap-1.5 text-primary font-label-caps text-[11px] tracking-[0.2em] mb-6 hover:opacity-80 transition-opacity"
            >
              {t.backToMenu[language]}
            </Link>

            <span className="font-label-caps text-[10px] sm:text-[11px] tracking-[0.22em] text-on-surface-variant block mb-3 uppercase">
              {aboutData.tag?.[language] || t.tag[language]}
            </span>

            <h1
              className="font-headline-lg text-[32px] sm:text-[44px] md:text-[54px] leading-[1.18] text-on-surface mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {aboutData.title?.[language] || t.title[language]}
            </h1>

            <p className="font-body-lg text-[15px] sm:text-[17px] text-on-surface-variant leading-relaxed">
              {aboutData.lead?.[language] || t.lead[language]}
            </p>
          </div>

          {/* Hero Atmosphere Image */}
          <div className="relative w-full h-[340px] sm:h-[480px] md:h-[560px] rounded-2xl overflow-hidden border border-[#E5E2DC] shadow-sm bg-white">
            <Image
              src={aboutData.heroImage || "/images/about_hero.jpg"}
              alt={
                aboutData.heroImageAlt ||
                "Ate Cake Delights handcrafted halal Basque cheesecakes and artisanal dessert boxes on a bright kitchen table."
              }
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
              unoptimized={aboutData.heroImage?.startsWith("http")}
            />
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-[#E5E2DC] shadow-sm">
              <span className="font-label-caps text-[9px] sm:text-[10px] tracking-[0.18em] text-primary font-semibold">
                ATE ATELIER · EST. 2026
              </span>
            </div>
          </div>
        </section>

        {/* Section 2: Origin & Philosophy */}
        <section className="py-14 sm:py-20 px-margin-mobile md:px-margin-desktop bg-white border-t border-b border-[#E5E2DC]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center max-w-container-max mx-auto">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <blockquote
                className="font-display-lg text-[24px] sm:text-[32px] leading-[1.3] text-primary italic border-l-2 border-primary pl-6 py-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {aboutData.quote?.[language] || t.quote[language]}
              </blockquote>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5 text-on-surface-variant font-body-md text-[15px] sm:text-[16px] leading-relaxed">
              <h2
                className="font-headline-md text-2xl sm:text-3xl text-on-surface font-normal"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {aboutData.originTitle?.[language] || t.originTitle[language]}
              </h2>
              <p>{aboutData.originText1?.[language] || t.originText1[language]}</p>
              <p>{aboutData.originText2?.[language] || t.originText2[language]}</p>
            </div>
          </div>
        </section>

        {/* Section 3: The Three Guiding Pillars */}
        <section className="py-16 sm:py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2
              className="font-headline-lg text-[28px] sm:text-[36px] text-on-surface tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t.pillarsTitle[language]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="bg-white border border-[#E5E2DC] p-7 sm:p-8 rounded-2xl flex flex-col shadow-2xs hover:shadow-md transition-shadow">
              <span className="font-label-caps text-[11px] tracking-[0.2em] text-primary mb-3 block font-semibold">
                {language === "id" ? "01 · 100% HALAL" : "01 · 100% HALAL"}
              </span>
              <h3
                className="font-headline-md text-xl sm:text-2xl text-on-surface mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.pillar1Title[language]}
              </h3>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed">
                {t.pillar1Desc[language]}
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white border border-[#E5E2DC] p-7 sm:p-8 rounded-2xl flex flex-col shadow-2xs hover:shadow-md transition-shadow">
              <span className="font-label-caps text-[11px] tracking-[0.2em] text-primary mb-3 block font-semibold">
                {language === "id"
                  ? "02 · KUALITAS SMALL BATCH"
                  : "02 · SMALL-BATCH CRAFT"}
              </span>
              <h3
                className="font-headline-md text-xl sm:text-2xl text-on-surface mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.pillar2Title[language]}
              </h3>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed">
                {t.pillar2Desc[language]}
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white border border-[#E5E2DC] p-7 sm:p-8 rounded-2xl flex flex-col shadow-2xs hover:shadow-md transition-shadow">
              <span className="font-label-caps text-[11px] tracking-[0.2em] text-primary mb-3 block font-semibold">
                {language === "id"
                  ? "03 · PENGIRIMAN SEGAR"
                  : "03 · FRESH DELIVERY"}
              </span>
              <h3
                className="font-headline-md text-xl sm:text-2xl text-on-surface mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.pillar3Title[language]}
              </h3>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed">
                {t.pillar3Desc[language]}
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Artisanal Sourcing & Ingredients */}
        <section className="py-16 sm:py-20 px-margin-mobile md:px-margin-desktop bg-[#FAF9F6] border-t border-[#E5E2DC]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-container-max mx-auto">
            {/* Ingredients Photo */}
            <div className="lg:col-span-6 relative h-[360px] sm:h-[440px] rounded-2xl overflow-hidden border border-[#E5E2DC] bg-white shadow-sm">
              <Image
                src={ingredientsImage}
                alt="Artisanal halal pastry ingredients: premium cream cheese, cultured butter, farm eggs, and pure chocolate."
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized={ingredientsImage.startsWith("http")}
              />
            </div>

            {/* Ingredients Details */}
            <div className="lg:col-span-6 flex flex-col">
              <span className="font-label-caps text-[10px] sm:text-[11px] tracking-[0.2em] text-primary font-semibold mb-2 block uppercase">
                {language === "id" ? "BAHAN BAKU PILIHAN" : "SELECTED INGREDIENTS"}
              </span>
              <h2
                className="font-headline-lg text-[28px] sm:text-[36px] text-on-surface mb-3 tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {t.ingredientsHeading[language]}
              </h2>
              <p className="font-body-md text-[14px] sm:text-[15px] text-on-surface-variant mb-7 leading-relaxed">
                {t.ingredientsSub[language]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-[#E5E2DC] p-4 rounded-xl bg-white">
                  <h4 className="font-semibold text-[14px] text-on-surface mb-1">
                    ✦ {t.ing1Name}
                  </h4>
                  <p className="text-[12px] text-on-surface-variant leading-relaxed">
                    {t.ing1Desc[language]}
                  </p>
                </div>

                <div className="border border-[#E5E2DC] p-4 rounded-xl bg-white">
                  <h4 className="font-semibold text-[14px] text-on-surface mb-1">
                    ✦ {t.ing2Name}
                  </h4>
                  <p className="text-[12px] text-on-surface-variant leading-relaxed">
                    {t.ing2Desc[language]}
                  </p>
                </div>

                <div className="border border-[#E5E2DC] p-4 rounded-xl bg-white">
                  <h4 className="font-semibold text-[14px] text-on-surface mb-1">
                    ✦ {t.ing3Name}
                  </h4>
                  <p className="text-[12px] text-on-surface-variant leading-relaxed">
                    {t.ing3Desc[language]}
                  </p>
                </div>

                <div className="border border-[#E5E2DC] p-4 rounded-xl bg-white">
                  <h4 className="font-semibold text-[14px] text-on-surface mb-1">
                    ✦ {t.ing4Name}
                  </h4>
                  <p className="text-[12px] text-on-surface-variant leading-relaxed">
                    {t.ing4Desc[language]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Bespoke Gifting, Custom Cake & Hampers Section */}
        <section className="py-16 sm:py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="bg-white border border-[#E5E2DC] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 relative h-[300px] sm:h-[360px] rounded-2xl overflow-hidden border border-[#E5E2DC] bg-[#FAF9F6]">
              <Image
                src={hampersImage}
                alt="Bespoke celebration cake and gift box tied with cobalt ribbon by Ate Cake Delights."
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                unoptimized={hampersImage.startsWith("http")}
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="font-label-caps text-[10px] sm:text-[11px] tracking-[0.2em] text-primary font-semibold mb-2 block uppercase">
                {t.hampersTag[language]}
              </span>
              <h2
                className="font-headline-lg text-[26px] sm:text-[34px] text-on-surface mb-4 tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {aboutData.hampersTitle?.[language] || t.hampersTitle[language]}
              </h2>
              <p className="font-body-md text-[14px] sm:text-[16px] text-on-surface-variant mb-8 leading-relaxed">
                {aboutData.hampersDesc?.[language] || t.hampersDesc[language]}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${hampersWaMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white font-label-caps text-[11px] tracking-[0.2em] px-7 py-3.5 rounded-full hover:opacity-90 transition-opacity text-center shadow-sm"
                >
                  {t.hampersBtn[language]}
                </a>

                <Link
                  href="/#custom-cake"
                  className="border border-[#E5E2DC] text-on-surface font-label-caps text-[11px] tracking-[0.2em] px-7 py-3.5 rounded-full hover:bg-[#F9F8F5] transition-colors text-center"
                >
                  {language === "id" ? "Lihat Custom Cake" : "Explore Custom Cakes"}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
