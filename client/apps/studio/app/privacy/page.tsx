import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Diverxen collects when you contact us, why we collect it and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    heading: "What we collect",
    body: "When you send our contact form, we collect your name, email address, company name, the type of enquiry and your message. Company name and message are optional.",
  },
  {
    heading: "Why we collect it",
    body: "We use these details only to reply to you and to discuss the work you asked about. We do not sell them or use them for advertising.",
  },
  {
    heading: "Who handles it",
    body: "The form is delivered to our mailbox, hosted by Hostinger. This website is hosted by Vercel and loads fonts from Google Fonts. These companies may record technical details such as your IP address and browser.",
  },
  {
    heading: "How long we keep it",
    body: "We keep enquiries for as long as we need them to reply and to manage any work that follows. You can ask us to delete them at any time.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="w-full min-h-screen bg-[#FFFFFF] text-[#000000] relative">
      <Navbar />
      <article className="max-w-[760px] mx-auto px-6 pt-[190px] pb-[120px] font-['Outfit']">
        <h1 className="font-bold text-[38px] sm:text-[54px] leading-[1.05] tracking-[-0.04em]">
          Privacy Policy<span className="text-[#EE0000]">.</span>
        </h1>
        {SECTIONS.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-semibold text-[22px] tracking-[-0.02em]">{section.heading}</h2>
            <p className="mt-3 text-[16px] leading-[1.7] text-[#3E3E3E]">{section.body}</p>
          </section>
        ))}
        <section className="mt-10">
          <h2 className="font-semibold text-[22px] tracking-[-0.02em]">Your choices</h2>
          <p className="mt-3 text-[16px] leading-[1.7] text-[#3E3E3E]">
            To see, correct or delete your details, or to ask a question, email{" "}
            <a href={`mailto:${SITE.email}`} className="underline text-[#EE0000]">
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
