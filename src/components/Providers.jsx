"use client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import A11yProvider from "./A11yProvider";
import LangProvider from "./LangProvider";

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LangProvider>
        <A11yProvider>
          {children}
          <Toaster richColors closeButton position="bottom-center" />
        </A11yProvider>
      </LangProvider>
    </ThemeProvider>
  );
}