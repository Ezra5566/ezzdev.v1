import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { I18nProvider } from "./components/I18nProvider";
import { SITE_URL } from "../lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const defaultTitle = "Ezra Odyn | Developer, Writer & Tech Services";
const defaultDescription =
  "Technical publication on AI, software architecture, and cybersecurity — plus professional web development, marketing, design, and technology services.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: defaultTitle,
  description: defaultDescription,
  openGraph: {
    type: "website",
    siteName: "Ezra Odyn",
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    images: [
      {
        url: "/work/og/ezzdev.jpg",
        width: 1200,
        height: 630,
        alt: "Ezra Odyn — selected work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/work/og/ezzdev.jpg"],
  },
};

/**
 * Applies the stored theme and language before first paint so the page never
 * flashes the wrong palette.
 */
const themeBootstrap = `(function(){try{var s=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=s==='dark'||((s===null||s==='system')&&m);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';var l=localStorage.getItem('locale');if(l==='zh'||l==='fr'||l==='en'){r.lang=l==='zh'?'zh-CN':l;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${spaceMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <I18nProvider>{children}</I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
