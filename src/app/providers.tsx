'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { Toaster } from 'sonner';

// Custom wrapper to ensure client rendering compatibility
export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Using a custom ThemeProvider wrapper with specific configurations
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      {children}
      <Toaster 
        position="top-center" 
        dir="rtl" 
        richColors 
        closeButton
        theme={mounted ? undefined : 'light'} 
      />
    </NextThemesProvider>
  );
}
