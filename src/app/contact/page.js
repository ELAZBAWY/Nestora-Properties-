"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InquiryModal from "@/components/InquiryModal";
import PrivateAdvisoryBanner from "@/components/PrivateAdvisoryBanner";
import { getWhatsAppUrl } from "@/lib/contact";
import { useApp } from "@/context/AppContext";

const faqs = [
  ["contact_faq_1_q", "contact_faq_1_a"],
  ["contact_faq_2_q", "contact_faq_2_a"],
  ["contact_faq_3_q", "contact_faq_3_a"],
  ["contact_faq_4_q", "contact_faq_4_a"],
  ["contact_faq_5_q", "contact_faq_5_a"],
];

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

export default function ContactPage() {
  const { t, isRTL } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#141513] text-[#1A1C1A] dark:text-[#FAF9F6] transition-colors">
      <Navbar onOpenInquiry={() => setModalOpen(true)} />

      <main>
        <section className="relative overflow-hidden min-h-[360px] md:min-h-[430px] flex items-end bg-[#DAD8D0] dark:bg-[#17232F]">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(243,240,232,.92),rgba(243,240,232,.58)),url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=85')] bg-cover bg-center dark:opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F3F0E8] via-transparent to-transparent dark:from-[#141513]" />
          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-14 md:pb-20">
            <div className="max-w-3xl">
              <span className="label-caps text-[0.62rem] text-[#705B3F] tracking-[0.2em]">
                {t("contact_hero_eyebrow")}
              </span>
              <h1 className="font-editorial-serif text-[#202A35] dark:text-[#F3F0E8] text-5xl md:text-7xl font-normal tracking-[-0.03em] mt-4">
                {t("contact_hero_title")}
              </h1>
              <p className="font-editorial-sans text-[#4B5356] dark:text-[#C5C9C3] text-sm max-w-xl leading-relaxed mt-5">
                {t("contact_hero_desc")}
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div>
              <span className="label-caps text-[0.6rem] text-[#705B3F] tracking-[0.2em]">
                {t("contact_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-3xl md:text-4xl mt-3">
                {t("contact_title")}
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5356] dark:text-[#C5C9C3] max-w-md mt-4">
                {t("contact_desc")}
              </p>

              <div className="mt-8 border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-6 bg-[#F4EFE6] dark:bg-[#1E2D3A] space-y-6">
                <div>
                  <span className="label-caps text-[0.56rem] text-[#705B3F] dark:text-[#C5A880]">
                    {t("contact_line")}
                  </span>
                  <a
                    href="tel:+20227904400"
                    dir="ltr"
                    className="block font-editorial-serif text-xl mt-2"
                  >
                    +20 (0) 2 2790 4400
                  </a>
                  <a
                    href="tel:+201002489912"
                    dir="ltr"
                    className="block text-xs text-[#4B5356] dark:text-[#C5C9C3] mt-1"
                  >
                    {t("contact_mobile")}
                  </a>
                </div>
                <div className="border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] pt-5">
                  <span className="label-caps text-[0.56rem] text-[#705B3F] dark:text-[#C5A880]">
                    {t("contact_email")}
                  </span>
                  <a
                    href="mailto:inquiries@nestoraproperties.com"
                    className="block text-xs mt-2"
                  >
                    inquiries@nestoraproperties.com
                  </a>
                  <span className="block text-xs text-[#4B5356] dark:text-[#C5C9C3] mt-1">
                    concierge@nestoraproperties.com
                  </span>
                </div>
                <div className="border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] pt-5 grid sm:grid-cols-2 gap-5 text-xs">
                  <div>
                    <span className="label-caps text-[0.56rem] text-[#705B3F] dark:text-[#C5A880]">
                      {t("contact_cairo")}
                    </span>
                    <p className="mt-2 text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed">
                      {t("contact_cairo_address")
                        .split(" | ")
                        .map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                    </p>
                  </div>
                  <div>
                    <span className="label-caps text-[0.56rem] text-[#705B3F] dark:text-[#C5A880]">
                      {t("contact_dubai")}
                    </span>
                    <p className="mt-2 text-[#4B5356] dark:text-[#C5C9C3] leading-relaxed">
                      {t("contact_dubai_address")
                        .split(" | ")
                        .map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-4 border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-4 flex gap-3 items-start text-xs text-[#4B5356] dark:text-[#C5C9C3]">
                <Lock className="w-4 h-4 text-[#705B3F] shrink-0" />
                <span>{t("contact_privacy_note")}</span>
              </div>
            </div>

            <div className="border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-6 md:p-8 bg-[#F8F7F4] dark:bg-[#1E2D3A]">
              {submitted ? (
                <div className="min-h-[430px] flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border border-[#705B3F] flex items-center justify-center">
                    <Check className="w-5 h-5 text-[#705B3F]" />
                  </div>
                  <span className="label-caps text-[0.58rem] text-[#705B3F] mt-5">
                    {t("contact_confirmed")}
                  </span>
                  <h3 className="font-editorial-serif text-3xl mt-3">
                    {t("contact_confirmed_title")}
                  </h3>
                  <p className="text-sm text-[#4B5356] dark:text-[#C5C9C3] max-w-sm mt-3">
                    {t("contact_confirmed_desc")}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-7 label-caps text-[0.58rem] border border-[#202A35] dark:border-[#F3F0E8] px-5 py-3"
                  >
                    {t("contact_another")}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-[#705B3F]" />
                    <span className="label-caps text-[0.58rem] text-[#705B3F] tracking-[0.16em]">
                      {t("contact_form_eyebrow")}
                    </span>
                  </div>
                  <h2 className="font-editorial-serif text-3xl">
                    {t("contact_form_title")}
                  </h2>
                  <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3]">
                    {t("contact_form_desc")}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label={t("contact_full_name")}>
                      <input
                        required
                        className={inputClass}
                        placeholder={t("contact_full_name_placeholder")}
                      />
                    </Field>
                    <Field label={t("contact_email_label")}>
                      <input
                        required
                        type="email"
                        className={inputClass}
                        placeholder={t("contact_email_placeholder")}
                      />
                    </Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label={t("contact_phone")}>
                      <input
                        required
                        type="tel"
                        className={inputClass}
                        placeholder={t("contact_phone_placeholder")}
                      />
                    </Field>
                    <Field label={t("contact_region")}>
                      <select
                        className={inputClass}
                        defaultValue={t("contact_region_cairo")}
                      >
                        <option>{t("contact_region_cairo")}</option>
                        <option>{t("contact_region_red_sea")}</option>
                        <option>{t("contact_region_sahel")}</option>
                        <option>{t("contact_region_dubai")}</option>
                      </select>
                    </Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label={t("contact_inquiry_type")}>
                      <select
                        className={inputClass}
                        defaultValue={t("contact_inquiry_viewing")}
                      >
                        <option>{t("contact_inquiry_viewing")}</option>
                        <option>{t("contact_inquiry_offmarket")}</option>
                        <option>{t("contact_inquiry_sell")}</option>
                        <option>{t("contact_inquiry_bespoke")}</option>
                      </select>
                    </Field>
                    <Field label={t("contact_budget")}>
                      <select
                        className={inputClass}
                        defaultValue={t("contact_budget_1")}
                      >
                        <option>{t("contact_budget_1")}</option>
                        <option>{t("contact_budget_2")}</option>
                        <option>{t("contact_budget_3")}</option>
                        <option>{t("contact_budget_4")}</option>
                      </select>
                    </Field>
                  </div>
                  <Field label={t("contact_message")}>
                    <textarea
                      required
                      className={`${inputClass} h-24 py-3 resize-none`}
                      placeholder={t("contact_message_placeholder")}
                    />
                  </Field>
                  <label className="flex gap-3 items-start text-[0.68rem] text-[#4B5356] dark:text-[#C5C9C3]">
                    <input
                      type="checkbox"
                      required
                      className="mt-0.5 accent-[#263442]"
                    />
                    {t("contact_consent")}
                  </label>
                  <button
                    type="submit"
                    className="w-full bg-[#263442] hover:bg-[#705B3F] text-[#F3F0E8] py-3.5 label-caps text-[0.6rem] tracking-[0.16em] transition-colors"
                  >
                    {t("contact_submit")}{" "}
                    <ArrowRight className="inline w-3.5 h-3.5 ml-2 rtl:rotate-180" />
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      isRTL
                        ? "مرحباً، أرغب في التواصل مع نستورا بخصوص استفسار عقاري خاص."
                        : "Hello, I would like to contact NESTORA regarding a private property inquiry.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full border border-[#1E4D3B] text-[#1E4D3B] dark:text-[#B7D7C5] dark:border-[#B7D7C5] py-3.5 label-caps text-[0.6rem] tracking-[0.14em] inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />{" "}
                    {t("contact_whatsapp")}
                  </a>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="bg-[#263442] text-[#F3F0E8] py-12 md:py-16">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 flex flex-col md:flex-row justify-between gap-8 items-start md:items-center">
            <div>
              <span className="label-caps text-[0.58rem] text-[#C4AD8E]">
                {t("contact_direct_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-3xl mt-2">
                {t("contact_direct_title")}
              </h2>
              <p className="text-xs text-[#C5C9C3] max-w-xl mt-2">
                {t("contact_direct_desc")}
              </p>
            </div>
            <a
              href="tel:+20227904400"
              className="border border-[#C4AD8E] px-5 py-3 label-caps text-[0.58rem] text-[#F3F0E8] flex items-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" /> +20 (0) 2 2790 4400
            </a>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <span className="label-caps text-[0.58rem] text-[#705B3F] tracking-[0.18em]">
            {t("contact_places_eyebrow")}
          </span>
          <h2 className="font-editorial-serif text-4xl mt-3">
            {t("contact_places_title")}
          </h2>
          <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] max-w-xl mt-3">
            {t("contact_places_desc")}
          </p>
          <div className="grid md:grid-cols-3 gap-5 mt-9">
            <div className="md:col-span-2 min-h-[330px] border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] bg-[linear-gradient(135deg,rgba(38,52,66,.2),rgba(196,173,142,.4)),url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85')] bg-cover bg-center p-6 flex items-end">
              <div className="bg-[#F3F0E8]/95 text-[#202A35] p-5 min-w-[250px]">
                <span className="label-caps text-[0.55rem] text-[#705B3F]">
                  {t("contact_gallery_label")}
                </span>
                <h3 className="font-editorial-serif text-2xl mt-1">
                  {t("contact_gallery_title")}
                </h3>
                <p className="text-xs mt-2">{t("contact_gallery_desc")}</p>
              </div>
            </div>
            <div className="border border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] p-6 flex flex-col justify-between">
              <div>
                <span className="label-caps text-[0.55rem] text-[#705B3F]">
                  {t("contact_difc_label")}
                </span>
                <h3 className="font-editorial-serif text-2xl mt-2">
                  {t("contact_difc_title")}
                </h3>
                <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] mt-3 leading-relaxed">
                  {t("contact_difc_desc")}
                </p>
              </div>
              <div className="border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)] pt-4 mt-8 text-xs flex justify-between">
                <span>Gate Precinct 4</span>
                <span className="text-[#705B3F]">UAE</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F4EFE6] dark:bg-[#1E2D3A] py-16 md:py-24">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 grid lg:grid-cols-[.8fr_1.6fr] gap-10">
            <div>
              <span className="label-caps text-[0.58rem] text-[#705B3F]">
                {t("contact_faq_eyebrow")}
              </span>
              <h2 className="font-editorial-serif text-4xl mt-3">
                {t("contact_faq_title")}
              </h2>
              <p className="text-xs text-[#4B5356] dark:text-[#C5C9C3] mt-4 max-w-xs">
                {t("contact_faq_desc")}
              </p>
            </div>
            <div>
              {faqs.map(([questionKey, answerKey], index) => (
                <div
                  key={questionKey}
                  className="border-t border-[#D9D2C4] dark:border-[rgba(243,240,232,0.16)]"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full py-5 flex justify-between text-left rtl:text-right font-editorial-serif text-lg"
                  >
                    <span>{t(questionKey)}</span>
                    <ChevronDown
                      className={`w-4 h-4 mt-1 transition-transform rtl:mr-2 ${openFaq === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <p className="pb-5 pr-8 rtl:pr-0 rtl:pl-8 text-xs leading-relaxed text-[#4B5356] dark:text-[#C5C9C3]">
                      {t(answerKey)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <PrivateAdvisoryBanner onScheduleAdvisory={() => setModalOpen(true)} />
      </main>
      <Footer onOpenInquiry={() => setModalOpen(true)} />
      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultTopic={t("contact_advisory_topic")}
      />
    </div>
  );
}
