import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Diverxen about your website, app, UI/UX or branding project. Send the form and we will reach out.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-[#10100E] text-white pt-24 md:pt-28">
      <Navbar hideOnInitial={false} />
      <ContactSection />
      <Footer />
    </main>
  );
}
