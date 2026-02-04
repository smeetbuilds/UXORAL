import { Header } from "@/components/sections/Header";
import { Marquee } from "@/components/sections/Marquee";
import { SocialSidebar } from "@/components/sections/SocialSidebar";
import { ScrollIndicator } from "@/components/sections/ScrollIndicator";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { CreativeServices } from "@/components/sections/CreativeServices";
import { WorkProcess } from "@/components/sections/WorkProcess";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Marquee />
      <Header />
      <SocialSidebar />
      <ScrollIndicator />
      
      <main>
        <Hero />
        <Stats />
        <FeaturedWork />
        <CreativeServices />
        <WorkProcess />
        <Testimonials />
      </main>
      
      <Footer />
    </div>
  );
}
