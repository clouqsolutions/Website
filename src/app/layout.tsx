import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Loader, loaderScript } from "@/components/layout/Loader";
import { FloatingPill } from "@/components/layout/FloatingPill";
import { MenuProvider } from "@/components/layout/MenuContext";
import { site } from "@/lib/site";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["500", "600", "700"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — We Build It Right, We Build It Fast`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software development company",
    "web application development",
    "mobile app development",
    "SaaS development",
    "AI application development",
    "MVP development",
    "Coimbatore",
    "Chennai",
    "Bangalore",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — We Build It Right, We Build It Fast`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — We Build It Right, We Build It Fast`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#F2F1EA",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${manrope.variable} ${geist.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Loader />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-olive px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll>
            <MenuProvider>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingPill />
            </MenuProvider>
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
