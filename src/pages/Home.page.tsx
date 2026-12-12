import { BeforeAfterSection } from '@/components/BeforeAfterSection/BeforeAfterSection';
import { BrandsSection } from '@/components/BrandsSection/BrandsSection';
import { ContactFormSection } from '@/components/ContactFormSection/ContactFormSection';
import { Footer } from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
import HeroSection from '@/components/HeroSection/HeroSection';
import { ProjectsSection } from '@/components/ProjectsSection/ProjectsSection';
import { VideoSection } from '@/components/VideoSection/VideoSection';

export function HomePage() {
  return (
    <>
      {/* <DiscountBanner /> */}
      {/* <Header /> */}
      <main>
        <HeroSection />
        <VideoSection />
        <BrandsSection />
        <BeforeAfterSection />
        <ProjectsSection />
        <ContactFormSection />
      </main>
      {/* <Footer /> */}
      {/* <CookieBanner /> */}
    </>
  );
}
