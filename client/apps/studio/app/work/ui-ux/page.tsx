import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import WorkPageFeed from "@/components/sections/WorkPageFeed";

export const metadata: Metadata = {
  title: "UI/UX Design",
  description:
    "UI/UX design by Diverxen: websites and applications that feel effortless to use and are ready to grow with your business.",
  alternates: { canonical: "/work/ui-ux" },
};

export default function UIUXWorkPage() {
  return (
    <main className="w-full min-h-screen bg-[#FFFFFF] text-[#000000] relative">
      <Navbar />
      <WorkPageFeed initialCategory="ui-ux" />
    </main>
  );
}
