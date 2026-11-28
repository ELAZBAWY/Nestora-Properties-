"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Home,
  MessageCircle,
  Megaphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InquiryModal from "@/components/InquiryModal";
import { getWhatsAppUrl } from "@/lib/contact";
import { useApp } from "@/context/AppContext";

const imageOne =
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85";
const imageTwo =
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85";
const imageThree =
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85";

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="label-caps block text-[0.58rem] text-[#705B3F] dark:text-[#C5A880] mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full h-11 border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.18)] bg-[#FAF9F6] dark:bg-[#17232F] px-3 text-xs text-[#202A35] dark:text-[#F3F0E8] outline-none focus:border-[#705B3F]";

export default function ServicesPage() {
  const { t, isRTL } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [openReason, setOpenReason] = useState(null);

  const services = [
    {
      key: "rent",
      title: t("services_rent_title"),
      desc: t("services_rent_desc"),
      index: "03",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
      Icon: Home,
    },
    {
      key: "marketing",
      title: t("services_marketing_title"),
      desc: t("services_marketing_desc"),
      index: "04",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
      Icon: Megaphone,
    },
    {
      key: "invest",
      title: t("services_invest_title"),
      desc: t("services_invest_desc"),
      index: "05",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
      Icon: BarChart3,
    },
    {
      key: "listing",
      title: t("services_listing_title"),
      desc: t("services_listing_desc"),
      index: "06",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
      Icon: Home,
    },
  ];

  const steps = [1, 2, 3, 4];
  const stakeholders = [
    "services_buyer",
    "services_owner",
    "services_tenant",
    "services_investor",
    "services_developer",
  ];
  const reasons = [1, 2, 3, 4, 5];

  const whatsappUrl = getWhatsAppUrl(
    isRTL
      ? "مرحباً، أرغب في مناقشة خدمات نستورا العقارية."
      : "Hello, I would like to discuss NESTORA's real estate services.",
  );

  return (
    <div className="services-page min-h-screen bg-[#FAF9F6] dark:bg-[#141513] text-[#1A1C1A] dark:text-[#FAF9F6] transition-colors">
      <Navbar onOpenInquiry={() => setModalOpen(true)} />

      <main>
        <section
          data-scroll-reveal
          className="nestora-enter relative overflow-hidden py-16 md:py-24 bg-[#FAF9F6] dark:bg-[#141513]"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid lg:grid-cols-[1fr_0.92fr] gap-12 items-center">
            <div className="max-w-2xl">
              <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880] tracking-[0.2em]">
                {t("services_eyebrow")}
              </span>
              <h1 className="font-editorial-serif text-5xl md:text-7xl font-normal tracking-[-0.035em] leading-[0.98] mt-5">
                {t("services_title")}
              </h1>
              <p className="text-sm md:text-base text-[#4B5356] dark:text-[#C5C9C3] max-w-xl leading-relaxed mt-6">
                {t("services_desc")}
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/properties"
                  className="bg-[#263442] hover:bg-[#705B3F] text-[#F3F0E8] px-5 py-3 label-caps text-[0.58rem] tracking-[0.15em] transition-colors"
                >
                  {t("services_explore")}{" "}
                  <ArrowRight className="inline w-3.5 h-3.5 ml-2" />
                </Link>
                <Link
                  href="/contact"
                  className="border border-[#263442] dark:border-[#F3F0E8] px-5 py-3 label-caps text-[0.58rem] tracking-[0.15em]"
                >
                  {t("services_contact")}
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-5 mt-14 pt-5 border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] max-w-xl">
                <div>
                  <span className="font-editorial-serif text-2xl">2011</span>
                  <span className="block text-[0.57rem] text-[#5E686B] mt-1">
                    {isRTL ? "تأسيس الممارسة" : "PRACTICE ESTABLISHED"}
                  </span>
                </div>
                <div>
                  <span className="font-editorial-serif text-2xl">Cairo</span>
                  <span className="block text-[0.57rem] text-[#5E686B] mt-1">
                    {isRTL ? "المكتب الرئيسي" : "PRIMARY OFFICE"}
                  </span>
                </div>
                <div>
                  <span className="font-editorial-serif text-2xl">Direct</span>
                  <span className="block text-[0.57rem] text-[#5E686B] mt-1">
                    {isRTL ? "استشارة مباشرة" : "CLIENT DIALOGUE"}
                  </span>
                </div>
              </div>
            </div>
            <div className="relative min-h-[420px] md:min-h-[540px] bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85')] border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]">
              <div className="absolute bottom-5 left-5 right-5 bg-[#F3F0E8]/95 text-[#202A35] border border-[#D9D2C4] p-4 flex items-center justify-between">
                <div>
                  <span className="label-caps text-[0.55rem] text-[#705B3F]">
                    NESTORA
                  </span>
                  <p className="font-editorial-serif text-xl mt-1">
                    {isRTL
                      ? "إرشاد عقاري واضح"
                      : "Clear guidance, considered well."}
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </section>

        <section
          data-scroll-reveal
          className="nestora-enter py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16"
        >
          <div className="grid lg:grid-cols-[0.82fr_1.18fr] gap-12 items-start">
            <div>
              <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
                {t("services_stewardship_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-4xl md:text-5xl mt-4 leading-tight">
                {t("services_stewardship_title")}
              </h2>
            </div>
            <div className="grid md:grid-cols-[1fr_0.8fr] gap-8">
              <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed max-w-lg">
                {t("services_stewardship_desc")}
              </p>
              <div className="h-48 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85')]" />
            </div>
          </div>
        </section>

        <section
          data-scroll-reveal
          className="nestora-enter py-4 pb-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16"
        >
          <div
            data-scroll-reveal
            className="nestora-stagger grid lg:grid-cols-2 gap-5"
          >
            {[
              {
                key: "buy",
                image: imageOne,
                title: t("services_buy_title"),
                desc: t("services_buy_desc"),
                link: t("services_buy_link"),
              },
              {
                key: "sell",
                image: imageTwo,
                title: t("services_sell_title"),
                desc: t("services_sell_desc"),
                link: t("services_sell_link"),
              },
            ].map((service, index) => (
              <article
                key={service.key}
                className={`border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] bg-[#F4EFE6] dark:bg-[#1E2D3A] p-4 md:p-6 flex flex-col ${index === 1 ? "lg:mt-10" : ""}`}
              >
                <div
                  className="h-56 md:h-72 bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <div className="pt-6">
                  <span className="label-caps text-[0.55rem] text-[#705B3F] dark:text-[#C5A880]">
                    0{index + 1} / {t("services_eyebrow")}
                  </span>
                  <h3 className="font-editorial-serif text-3xl mt-2">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed max-w-md mt-3">
                    {service.desc}
                  </p>
                  <button
                    onClick={() => setModalOpen(true)}
                    className="label-caps text-[0.56rem] mt-5 text-[#705B3F] dark:text-[#C5A880]"
                  >
                    {service.link}{" "}
                    <ArrowRight className="inline w-3.5 h-3.5 ml-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div
            data-scroll-reveal
            className="nestora-stagger grid md:grid-cols-2 gap-5 mt-5"
          >
            {services.map((service) => {
              const Icon = service.Icon;
              return (
                <article
                  key={service.key}
                  className="border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-6 min-h-56  dark:bg-[#17232F] nestora-interactive"
                >
                  <div className="flex justify-between">
                    <span className="label-caps text-[0.55rem] text-[#705B3F] dark:text-[#C5A880]">
                      {service.index} / {t("services_eyebrow")}
                    </span>
                    <Icon className="w-4 h-4 text-[#705B3F] dark:text-[#C4AD8E]" />
                  </div>
                  <div
                    className="mt-5 h-24 bg-cover bg-center nestora-interactive-image"
                    style={{ backgroundImage: `url(${service.image})` }}
                  />
                  <h3 className="font-editorial-serif text-2xl mt-5">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed mt-3 max-w-sm">
                    {service.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          data-scroll-reveal
          className="nestora-enter py-16 md:py-24 bg-[#F4EFE6] dark:bg-[#1E2D3A]"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
            <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
              {t("services_path_eyebrow")}
            </span>
            <div
              data-scroll-reveal
              className="nestora-stagger grid md:grid-cols-4 mt-10 border-y border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]"
            >
              {steps.map((step) => (
                <div
                  key={step}
                  className="p-6 border-b md:border-b-0 md:border-r last:border-r-0 border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]"
                >
                  <span className="font-editorial-serif text-3xl text-[#705B3F] dark:text-[#C4AD8E]">
                    0{step}
                  </span>
                  <h3 className="font-editorial-serif text-xl mt-6">
                    {t(`services_step_${step}`)}
                  </h3>
                  <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed mt-3">
                    {t(`services_step_${step}_desc`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          data-scroll-reveal
          className="nestora-enter py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16"
        >
          <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
            {t("services_stakeholders_eyebrow")}
          </span>
          <h2 className="font-editorial-serif text-4xl md:text-5xl max-w-xl mt-4">
            {t("services_stakeholders_title")}
          </h2>
          <div
            data-scroll-reveal
            className="nestora-stagger grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-10"
          >
            {stakeholders.map((key, index) => (
              <div
                key={key}
                className="border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-5 min-h-36 flex flex-col justify-between"
              >
                <span className="text-xs text-[#705B3F] dark:text-[#C4AD8E]">
                  0{index + 1}
                </span>
                <span className="font-editorial-serif text-xl">{t(key)}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-scroll-reveal
          className="nestora-enter py-16 md:py-24 bg-[#F4EFE6] dark:bg-[#1E2D3A]"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
            <div>
              <span className="label-caps text-[0.6rem] text-[#705B3F] dark:text-[#C5A880]">
                {t("services_why_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-4xl mt-4">
                {t("services_why_title")}
              </h2>
            </div>
            <div
              data-scroll-reveal
              className="nestora-stagger border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]"
            >
              {reasons.map((reason, index) => (
                <div
                  key={reason}
                  className="border-b border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]"
                >
                  <button
                    onClick={() =>
                      setOpenReason(openReason === index ? null : index)
                    }
                    className="w-full py-5 flex items-center justify-between text-left rtl:text-right font-editorial-serif text-xl"
                  >
                    <span>
                      <span className="text-sm text-[#705B3F] dark:text-[#C4AD8E] mr-4">
                        0{reason}
                      </span>
                      {t(`services_reason_${reason}`)}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${openReason === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openReason === index && (
                    <p className="pb-5 text-xs text-[#4B5356] dark:text-[#C5C9C3] max-w-xl">
                      {isRTL
                        ? "إرشاد عملي وشفاف مصمم ليوضح الخطوة التالية ويمنحك ثقة أكبر في القرار."
                        : "Practical, transparent guidance designed to clarify the next step and give you confidence in the decision."}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#263442] text-[#F3F0E8]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
            <div>
              <span className="label-caps text-[0.58rem] text-[#C4AD8E]">
                {t("services_private_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-3xl mt-2">
                {t("services_private_title")}
              </h2>
              <p className="text-xs text-[#C5C9C3] mt-2 max-w-xl">
                {t("services_private_desc")}
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1E4D3B] hover:bg-[#2A7356] px-5 py-3 label-caps text-[0.58rem] flex items-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {t("services_whatsapp")}
            </a>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-3xl mx-auto px-6">
          <div className="border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-6 md:p-10 bg-[#F8F7F4] dark:bg-[#1E2D3A]">
            <span className="label-caps text-[0.58rem] text-[#705B3F] dark:text-[#C5A880]">
              {t("services_form_eyebrow")}
            </span>
            <h2 className="font-editorial-serif text-4xl mt-3">
              {t("services_form_title")}
            </h2>
            <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] mt-3">
              {t("services_form_desc")}
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setNotice(t("services_form_future"));
              }}
              className="grid sm:grid-cols-2 gap-4 mt-8"
            >
              <Field label={t("services_full_name")}>
                <input required className={inputClass} />
              </Field>
              <Field label={t("services_email")}>
                <input required type="email" className={inputClass} />
              </Field>
              <Field label={t("services_phone")}>
                <input required type="tel" className={inputClass} />
              </Field>
              <Field label={t("services_inquiry_type")}>
                <select className={inputClass} defaultValue="">
                  <option value="" disabled>
                    {t("services_form_other")}
                  </option>
                  <option>{t("services_form_buy")}</option>
                  <option>{t("services_form_sell")}</option>
                  <option>{t("services_form_rent")}</option>
                  <option>{t("services_form_invest")}</option>
                  <option>{t("services_form_other")}</option>
                </select>
              </Field>
              <Field label={t("services_property_interest")}>
                <input required className={inputClass} />
              </Field>
              <Field label={t("services_contact_method")}>
                <select
                  className={inputClass}
                  defaultValue={t("services_form_whatsapp_method")}
                >
                  <option>{t("services_form_email_method")}</option>
                  <option>{t("services_form_phone_method")}</option>
                  <option>{t("services_form_whatsapp_method")}</option>
                </select>
              </Field>
              <Field label={t("services_message")} className="sm:col-span-2">
                <textarea
                  required
                  className={`${inputClass} h-28 py-3 resize-none`}
                />
              </Field>
              <label className="sm:col-span-2 flex gap-3 items-start text-[0.68rem] text-[#4B5356] dark:text-[#C5C9C3]">
                <input
                  required
                  type="checkbox"
                  className="mt-0.5 accent-[#263442]"
                />
                {t("services_privacy")}
              </label>
              <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="bg-[#263442] hover:bg-[#705B3F] text-[#F3F0E8] px-6 py-3 label-caps text-[0.58rem]"
                >
                  {t("services_submit")}{" "}
                  <ArrowRight className="inline w-3.5 h-3.5 ml-2" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#1E4D3B] text-[#1E4D3B] dark:text-[#B7D7C5] dark:border-[#B7D7C5] px-6 py-3 label-caps text-[0.58rem] text-center"
                >
                  <MessageCircle className="inline w-3.5 h-3.5 mr-2" />
                  {t("services_whatsapp")}
                </a>
              </div>
              {notice && (
                <p className="sm:col-span-2 text-xs leading-relaxed text-[#705B3F]">
                  {notice}
                </p>
              )}
            </form>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-[#F4EFE6] dark:bg-[#1E2D3A] text-center">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-editorial-serif text-4xl md:text-5xl">
              {t("services_final_title")}
            </h2>
            <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] mt-4">
              {t("services_final_desc")}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <Link
                href="/properties"
                className="bg-[#263442] text-[#F3F0E8] px-5 py-3 label-caps text-[0.58rem]"
              >
                {t("services_explore")}
              </Link>
              <Link
                href="/contact"
                className="border border-[#263442] dark:border-[#F3F0E8] px-5 py-3 label-caps text-[0.58rem]"
              >
                {t("services_contact")}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer onOpenInquiry={() => setModalOpen(true)} />
      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultTopic={t("services_private_title")}
      />
    </div>
  );
}
