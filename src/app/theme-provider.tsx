import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";
import { STORAGE_KEYS } from "@/lib/constants";

/**
 * Thin wrapper around next-themes so the rest of the app imports a
 * local, project-owned module rather than the third-party package
 * directly — keeps a future theming-library swap to one file.
 */
export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey={STORAGE_KEYS.theme}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
