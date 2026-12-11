import '@mantine/core/styles.css';
import '@gfazioli/mantine-scene/styles.css';

import { MantineProvider } from '@mantine/core';
import { Router } from './Router';
import { theme } from './theme';
import './index.css';

export default function App() {
  return (
    <MantineProvider theme={theme} forceColorScheme="light">
      <Router />
    </MantineProvider>
  );
}
