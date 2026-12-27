import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import WorkPageFeed from "@/components/sections/WorkPageFeed";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Website, app, UI/UX and branding work by Diverxen, a web design and development studio.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main className="w-full min-h-screen bg-[#FFFFFF] text-[#000000] relative">
      <Navbar />
      <WorkPageFeed />
    </main>
  );
}
