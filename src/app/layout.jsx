import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind", display: "swap" });
const serif = Noto_Serif_Bengali({ subsets: ["bengali", "latin"], weight: ["500", "600", "700"], variable: "--font-serif", display: "swap" });

export const metadata = {
  title: { default: "Sohoj - Read it. Understand it. Do it.", template: "%s | Sohoj" },
  description: "Sohoj turns confusing text, forms and images into simple Bangla you can read and listen to.",
};

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F8FAFC" }, { media: "(prefers-color-scheme: dark)", color: "#070C1A" }] };

export default function RootLayout({ children }) {
  return (
    <html lang="bn" suppressHydrationWarning className={`${hind.variable} ${serif.variable}`}>
      <body>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
