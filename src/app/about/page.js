"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PROPERTIES } from "@/data/properties";
import { useApp } from "@/context/AppContext";

const storyImage =
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85";
const detailImage =
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85";
const poolImage =
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85";

export default function AboutPage() {
  const { t, isRTL } = useApp();
  const featured = PROPERTIES.slice(0, 4);

  const pillars = [1, 2, 3, 4];
  const standardBlocks = [1, 2, 3, 4];

  return (
    <div className="about-page min-h-screen bg-[#FAF9F6] dark:bg-[#141513] text-[#1A1C1A] dark:text-[#FAF9F6] transition-colors">
      <Navbar />
      <main>
        <section
          data-scroll-reveal
          className="nestora-enter py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16"
        >
          <div className="grid lg:grid-cols-[1fr_0.9fr] gap-12 items-end">
            <div>
              <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880] tracking-[0.2em]">
                {t("about_eyebrow")}
              </span>
              <h1 className="font-editorial-serif text-5xl md:text-7xl leading-[0.98] tracking-[-0.04em] mt-5 max-w-3xl">
                {t("about_title")}
              </h1>
            </div>
            <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed max-w-md pb-2">
              {t("about_desc")}
            </p>
          </div>
          <div
            className="relative mt-12 h-[360px] md:h-[560px] bg-cover bg-center border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] nestora-interactive-image"
            style={{ backgroundImage: `url(${storyImage})` }}
          >
            <div className="absolute bottom-5 left-5 right-5 md:right-auto bg-[#F3F0E8]/95 text-[#202A35] border border-[#D9D2C4] p-4 md:w-80">
              <span className="label-caps text-[0.55rem] text-[#705B3F]">
                {t("about_image_label")}
              </span>
              <p className="font-editorial-serif text-xl mt-2">
                {isRTL
                  ? "المكان المناسب يبدأ بفهم جيد."
                  : "The right place begins with a better understanding."}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 border-b border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] mt-8">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="py-5 pr-5 border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]"
              >
                <span className="label-caps text-[0.54rem] text-[#705B3F] dark:text-[#C5A880]">
                  {t(`about_stat_${item}_label`)}
                </span>
                <p className="font-editorial-serif text-lg mt-2">
                  {t(`about_stat_${item}_value`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 md:py-24 bg-[#F4EFE6] dark:bg-[#1E2D3A]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid lg:grid-cols-[0.75fr_1.25fr] gap-12">
            <div>
              <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
                {t("about_story_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-4xl md:text-5xl leading-tight mt-4">
                {t("about_story_title")}
              </h2>
              <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed mt-6 max-w-md">
                {t("about_story_desc")}
              </p>
              <div className="border-l-2 border-[#A88F70] pl-5 mt-10 max-w-sm">
                <p className="font-editorial-serif text-xl leading-snug">
                  {t("about_story_caption")}
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-[1fr_0.72fr] gap-5 items-start">
              <div>
                <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed">
                  {t("about_story_body")}
                </p>
                <div
                  className="mt-6 h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${detailImage})` }}
                />
              </div>
              <div
                className="h-80 md:h-[420px] bg-cover bg-center md:mt-20"
                style={{ backgroundImage: `url(${poolImage})` }}
              />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="text-center">
            <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
              {t("about_mandate_eyebrow")}
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            <article className="border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-7 md:p-9">
              <div className="flex justify-between">
                <span className="label-caps text-[0.55rem] text-[#705B3F]">
                  01 / {t("about_mandate_eyebrow")}
                </span>
                <Check className="w-4 h-4 text-[#705B3F]" />
              </div>
              <h2 className="font-editorial-serif text-3xl mt-12">
                {t("about_mission_title")}
              </h2>
              <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed mt-4">
                {t("about_mission_desc")}
              </p>
            </article>
            <article className="border border-[#263442] bg-[#263442] text-[#F3F0E8] p-7 md:p-9">
              <div className="flex justify-between">
                <span className="label-caps text-[0.55rem] text-[#C4AD8E]">
                  02 / {t("about_mandate_eyebrow")}
                </span>
                <Check className="w-4 h-4 text-[#C4AD8E]" />
              </div>
              <h2 className="font-editorial-serif text-3xl mt-12">
                {t("about_vision_title")}
              </h2>
              <p className="text-sm text-[#C5C9C3] leading-relaxed mt-4">
                {t("about_vision_desc")}
              </p>
            </article>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-[#F4EFE6] dark:bg-[#1E2D3A]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
            <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
              {t("about_pillars_eyebrow")}
            </span>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 mt-10 border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]">
              {pillars.map((pillar) => (
                <article
                  key={pillar}
                  className="p-6 border-b lg:border-b-0 lg:border-r last:border-r-0 border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]"
                >
                  <span className="font-editorial-serif text-3xl text-[#705B3F]">
                    0{pillar}
                  </span>
                  <h3 className="font-editorial-serif text-xl mt-8">
                    {t(`about_pillar_${pillar}`)}
                  </h3>
                  <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed mt-3">
                    {t(`about_pillar_${pillar}_desc`)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
            <div>
              <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
                {t("about_standard_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-4xl md:text-5xl mt-4">
                {t("about_standard_title")}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {standardBlocks.map((block) => (
                <article
                  key={block}
                  className="border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-6"
                >
                  <div className="flex justify-between">
                    <span className="label-caps text-[0.54rem] text-[#705B3F]">
                      0{block}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#705B3F]" />
                  </div>
                  <h3 className="font-editorial-serif text-xl mt-8">
                    {t(`about_block_${block}`)}
                  </h3>
                  <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed mt-3">
                    {t(`about_block_${block}_desc`)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-[#F4EFE6] dark:bg-[#1E2D3A]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
            <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
              {t("about_terrains_eyebrow")}
            </span>
            <h2 className="font-editorial-serif text-4xl mt-4">
              {t("about_terrains_title")}
            </h2>
            <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] max-w-xl mt-3">
              {t("about_terrains_desc")}
            </p>
            <div className="grid sm:grid-cols-2  lg:grid-cols-4 gap-4 mt-10">
              {featured.map((property) => (
                <Link
                  key={property.id}
                  href={property.href}
                  className="block overflow-hidden rounded-3xl border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] dark:bg-[#17232F] group"
                >
                  <div
                    className="h-44 bg-cover bg-center rounded-3xl"
                    style={{ backgroundImage: `url(${property.image})` }}
                  />
                  <div className="p-5">
                    <span className="label-caps text-[0.52rem] text-[#705B3F]">
                      {property.location}
                    </span>
                    <h3 className="font-editorial-serif text-xl mt-3 group-hover:text-[#705B3F] transition-colors">
                      {isRTL
                        ? property.titleAr || property.title
                        : property.title}
                    </h3>
                    <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] mt-2">
                      {property.price}
                    </p>
                    <span className="label-caps text-[0.52rem] text-[#705B3F] mt-5 inline-block">
                      {isRTL ? "عرض العقار" : "VIEW RESIDENCE"}{" "}
                      <ArrowRight className="inline w-3 h-3 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-[1100px] mx-auto px-6 md:px-12">
            <div className="bg-[#202220] text-[#F3F0E8] p-8 md:p-16 border border-[#202220]">
              <span className="label-caps text-[0.58rem] text-[#C4AD8E]">
                {t("about_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-4xl md:text-5xl max-w-xl mt-4">
                {t("about_cta_title")}
              </h2>
              <p className="text-sm text-[#C5C9C3] max-w-xl leading-relaxed mt-4">
                {t("about_cta_desc")}
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/properties"
                  className="bg-[#F3F0E8] text-[#202A35] px-5 py-3 label-caps text-[0.58rem]"
                >
                  {t("about_cta_explore")}{" "}
                  <ArrowRight className="inline w-3.5 h-3.5 ml-2" />
                </Link>
                <Link
                  href="/contact"
                  className="border border-[#F3F0E8] px-5 py-3 label-caps text-[0.58rem]"
                >
                  {t("about_cta_consult")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
