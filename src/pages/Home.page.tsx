import { BeforeAfterSection } from '@/components/BeforeAfterSection/BeforeAfterSection';
import { BrandsSection } from '@/components/BrandsSection/BrandsSection';
import { ContactFormSection } from '@/components/ContactFormSection/ContactFormSection';
import HeroSection from '@/components/HeroSection/HeroSection';
import { ProjectsSection } from '@/components/ProjectsSection/ProjectsSection';
import { VideoSection } from '@/components/VideoSection/VideoSection';

export function HomePage() {
  return (
    <>
      {/* <DiscountBanner /> */}
      <main>
        <HeroSection />
        <VideoSection />
        <BrandsSection />
        <BeforeAfterSection />
        <ProjectsSection />
        <ContactFormSection />
      </main>
      {/* <CookieBanner /> */}
    </>
  );
}
