import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import WorkPageFeed from "@/components/sections/WorkPageFeed";

export const metadata: Metadata = {
  title: "Branding",
  description:
    "Brand identity design by Diverxen that turns what makes your business different into something people can see and remember.",
  alternates: { canonical: "/work/branding" },
};

export default function BrandingWorkPage() {
  return (
    <main className="w-full min-h-screen bg-[#FFFFFF] text-[#000000] relative">
      <Navbar />
      <WorkPageFeed initialCategory="branding" />
    </main>
  );
}
