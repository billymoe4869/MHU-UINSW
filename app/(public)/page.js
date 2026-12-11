import HeroSection from "@/components/public/HeroSection";
import NewsHero from "@/components/public/NewsHero";
import ProfileHero from "@/components/public/ProfileHero";
import EventHero from "@/components/public/EventHero";
import AnnouncementHero from "@/components/public/AnnouncementHero";
import ProductHero from "@/components/public/ProductHero";
import PengurusHero from "@/components/public/PengurusHero";

export default function Home() {
  return (
    <div className="home-page">
      <HeroSection />
      <ProfileHero />
      <NewsHero />
      <div className="home-updates">
        <EventHero />
        <AnnouncementHero />
      </div>
      <ProductHero />
      <PengurusHero />
    </div>
  );
}
