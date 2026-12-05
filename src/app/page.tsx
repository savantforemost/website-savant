import { GetAppModalProvider } from "@/components/providers/GetAppModalProvider";
import { ClosingFooterSection } from "@/components/sections/ClosingFooterSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FindWorkersSection } from "@/components/sections/FindWorkersSection";
import { ForProfessionalsSection } from "@/components/sections/ForProfessionalsSection";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { MoreFeaturesSection } from "@/components/sections/MoreFeaturesSection";
import { PaymentProtectionSection } from "@/components/sections/PaymentProtectionSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StoriesSection } from "@/components/sections/StoriesSection";
import { TrustBannerSection } from "@/components/sections/TrustBannerSection";

export default function Home() {
  return (
    <GetAppModalProvider>
      <div className="min-h-screen bg-white text-ink">
        <Header />
        <main>
          <HeroSection />
          <TrustBannerSection />
          <HowItWorksSection />
          <FindWorkersSection />
          <PaymentProtectionSection />
          <ServicesSection />
          <ForProfessionalsSection />
          <MoreFeaturesSection />
          <StoriesSection />
          <FaqSection />
        </main>
        <ClosingFooterSection />
      </div>
    </GetAppModalProvider>
  );
}
