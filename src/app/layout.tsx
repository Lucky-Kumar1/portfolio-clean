import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./globals.css";
import { personal } from "@/data/personal";
import { siteUrl } from "@/data/site";
import CustomCursor from "@/components/animations/CustomCursor";
import ScrollProgress from "@/components/layout/ScrollProgress";

const title = `${personal.name} — ${personal.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${personal.name}` },
  description: personal.siteDescription,
  applicationName: `${personal.name} — Portfolio`,
  authors: [{ name: personal.name }],
  keywords: ["portfolio", "computer science", "artificial intelligence", "machine learning", "software developer", "Next.js"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: personal.siteDescription,
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: { card: "summary_large_image", title, description: personal.siteDescription },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090a0f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#about" className="skip-link">Skip to content</a>
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
