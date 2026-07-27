import Hero from "@/components/Hero";
import HomeAboutPreview from "@/components/HomeAboutPreview";
import HomeCapabilities from "@/components/HomeCapabilities";
import HomeExpansion from "@/components/HomeExpansion";
import HomeWhyChooseUs from "@/components/HomeWhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="space-y-0">
        <HomeAboutPreview />
        <HomeCapabilities />
        <HomeExpansion />
        <HomeWhyChooseUs />
      </div>
    </main>
  );
}
