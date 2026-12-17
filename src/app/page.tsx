import { BestSellers } from "@/components/landing/BestSellers";
import { CharityBanner } from "@/components/landing/CharityBanner";
import { ExploreMenu } from "@/components/landing/ExploreMenu";
import { Footer } from "@/components/landing/Footer";
import { GetTheApp } from "@/components/landing/GetTheApp";
import { PromoCarousel } from "@/components/landing/PromoCarousel";
import { TopDeals } from "@/components/landing/TopDeals";
import { WatchOurStory } from "@/components/landing/WatchOurStory";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <main className="flex-1">
        <PromoCarousel />
        <ExploreMenu />
        <BestSellers />
        <TopDeals />
        <CharityBanner />
        <WatchOurStory />
        <GetTheApp />
      </main>
      <Footer />
    </div>
  );
}
