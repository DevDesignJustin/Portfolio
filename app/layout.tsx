import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Onest } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const BASE_URL = "https://kjustin.me";
const TITLE = "Justin Kim — Full-stack web developer in New Jersey";
const DESCRIPTION =
  "I build websites, web apps, online stores and CMS sites for real people: KPSAUSA, ChessMate, Bin Clean and the LHS Chess Club.";

export const viewport: Viewport = {
  themeColor: "#0e0f10",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: TITLE, template: "%s | Justin Kim" },
  description: DESCRIPTION,
  keywords: ["Justin Kim", "Full Stack Developer", "Web Developer", "New Jersey", "Next.js", "React", "TypeScript", "Portfolio"],
  authors: [{ name: "Justin Kim", url: BASE_URL }],
  creator: "Justin Kim",
  openGraph: { type: "website", locale: "en_US", url: BASE_URL, siteName: "Justin Kim", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, creator: "@DevDesignJustin" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  icons: { icon: "/kjustin.svg", shortcut: "/kjustin.svg" },
  alternates: { canonical: BASE_URL },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${onest.variable} ${mono.variable} antialiased`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
