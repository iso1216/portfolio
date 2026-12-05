'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { DarkModeContext } from '@/components/DarkModeContext';

export default function Providers({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
        },
        typography: {
          fontFamily: ['M PLUS 1 Code'].join(','),
        },
      }),
    [darkMode],
  );

  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <DarkModeContext.Provider value={{ darkMode }}>
          <Box>
            <Header darkMode={darkMode} setDarkMode={setDarkMode} />
            <main>{children}</main>
            <Footer />
          </Box>
        </DarkModeContext.Provider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
