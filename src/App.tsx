// import '@mantine/core/styles.css';

// import { MantineProvider } from '@mantine/core';
// import { Router } from './Router';
// import { theme } from './theme';

// export default function App() {
//   return (
//     <MantineProvider theme={theme}>
//       <Router />
//     </MantineProvider>
//   );
// }


import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import './index.css'
import '@gfazioli/mantine-scene/styles.css'
import { theme } from './theme';
import { FeaturesSection } from './components/FeaturesSection/FeaturesSection';
import { PortfolioSection } from './components/PortfolioSection/PortfolioSection';
import { Footer } from './components/Footer/Footer';
import { ReviewsSection } from './components/ReviewsSection/ReviewsSection';
import { CalculatorSection } from './components/CalculatorSection/CalculatorSection';
import { CookieBanner } from './components/CookieBanner/CookieBanner';
import { DiscountBanner } from './components/DiscountBanner/DiscountBanner';
import { VideoSection } from './components/VideoSection/VideoSection';
import HeroSection from './components/HeroSection/HeroSection';
import Header from './components/Header/Header';
import { BrandsSection } from './components/BrandsSection/BrandsSection';

export default function App() {
  return (
    <MantineProvider theme={theme}>
      {/* <DiscountBanner /> */}
      <Header />
      <main>
        <HeroSection />
        <VideoSection/>
        <BrandsSection/>
        {/* <FeaturesSection />
        <PortfolioSection />
        <CalculatorSection/>
        <ReviewsSection /> */}
      </main>
      <Footer />
       {/* <CookieBanner /> */}
    </MantineProvider>
  );
}
