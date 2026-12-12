import '@mantine/core/styles.css';
import '@gfazioli/mantine-scene/styles.css';

import { MantineProvider } from '@mantine/core';
import { FloatingButtons } from './components/FloatingButtons/FloatingButtons';
import { Footer } from './components/Footer/Footer';
import Header from './components/Header/Header';
import { Router } from './Router';
import { theme } from './theme';
import './index.css';

export default function App() {
  return (
    <MantineProvider theme={theme} forceColorScheme="light">
      <Header />
      <Router />
      <FloatingButtons />
      <Footer />
    </MantineProvider>
  );
}
