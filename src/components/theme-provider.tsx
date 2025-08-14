"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { type ThemeProviderProps } from "next-themes/dist/types"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  React.useEffect(() => {
    // On initial load, apply the saved theme class to the html element
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && savedTheme !== 'default' && savedTheme !== 'system') {
        const html = document.documentElement;
        // Clean up other theme classes before applying
        html.classList.forEach(className => {
            if (className.startsWith('theme-')) {
                html.classList.remove(className);
            }
        });
        html.classList.add(savedTheme);
    }
  }, []);

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
