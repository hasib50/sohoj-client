"use client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import A11yProvider from "./A11yProvider";

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <A11yProvider>
        {children}
        <Toaster richColors closeButton position="top-center" />
      </A11yProvider>
    </ThemeProvider>
  );
}
