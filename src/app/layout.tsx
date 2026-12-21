import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { EclipseThemeSwitch } from "@/components/layout/EclipseThemeSwitch";
import { PROFILE } from "@/data/profile";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Thanusha M — Software Engineer, Full-Stack & AI Developer",
    template: "%s | Thanusha M",
  },
  description:
    "Interactive 3D developer portfolio of Thanusha M — Software Engineer, Full-Stack Developer, and AI & GenAI builder based in Bengaluru.",
  keywords: [
    "Thanusha M",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Developer",
    "Generative AI",
    "RAG",
    "Next.js",
    "Three.js",
    "Bengaluru",
  ],
  authors: [{ name: PROFILE.fullName }],
  openGraph: {
    title: "Thanusha M — Software Engineer, Full-Stack & AI Developer",
    description:
      "Explore Thanusha M's interactive 3D architectural corridor, AI & full-stack case studies, holographic ability card, and career story.",
    url: siteUrl,
    siteName: "Thanusha M Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thanusha M — Software Engineer & AI Developer",
    description:
      "Interactive 3D developer portfolio featuring architectural doors, RAG & ML case studies, and interactive technology lab.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    jobTitle: "Software Engineer",
    description: PROFILE.heroDescription,
    email: PROFILE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/in/thanusha2233",
      "https://github.com/thanushaa22",
      "https://thanusha-portfolio.vercel.app/",
    ],
  };

  return (
    <html
      lang="en"
      data-mode="dark"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#C8A45D] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#141210]"
        >
          Skip to content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <ThemeProvider>
          <SmoothScrollProvider>
            <div className="grain-overlay" aria-hidden="true" />
            <CustomCursor />
            <EclipseThemeSwitch />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
