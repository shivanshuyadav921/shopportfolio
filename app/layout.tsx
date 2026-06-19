import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://www.premaengineering.com";
const SITE_NAME = "Prema Engineering Works";
const SITE_DESCRIPTION =
  "Precision CNC machining, CNC turning, fabrication, sheet metal job work, reverse engineering, and custom machine components from Baddi, Himachal Pradesh.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Prema Engineering Works - Precision CNC Machining & Custom Manufacturing | Baddi",
    template: "%s | Prema Engineering Works",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "CNC machining Baddi",
    "precision machining Himachal Pradesh",
    "custom machine parts",
    "packaging machine components",
    "pharma machinery parts",
    "beverage line components",
    "reverse engineering services",
    "industrial fabrication",
    "OEM manufacturing India",
    "CNC turning job work",
    "sheet metal fabrication",
    "gear manufacturing",
    "shaft repair",
    "bottle change parts",
    "feed screw manufacturing",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Prema Engineering Works - Precision CNC Machining & Custom Manufacturing",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/images/hero-floor.png`,
        width: 1200,
        height: 630,
        alt: "Prema Engineering Works precision manufacturing floor in Baddi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prema Engineering Works - Precision CNC Machining & Custom Manufacturing",
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/images/hero-floor.png`],
  },
  icons: {
    icon: "/favicon.ico",
  },
  category: "Manufacturing",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    image: `${SITE_URL}/images/hero-floor.png`,
    telephone: "+91-9318988252",
    email: "shivanshuy921@gmail.com",
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pinjore-Swarghat Road, Maluk Majara",
      addressLocality: "Baddi",
      addressRegion: "Himachal Pradesh",
      postalCode: "174101",
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "21:00",
    },
    priceRange: "$$",
    areaServed: [
      { "@type": "State", name: "Himachal Pradesh" },
      { "@type": "State", name: "Punjab" },
      { "@type": "State", name: "Haryana" },
      { "@type": "Country", name: "India" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Manufacturing Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "CNC Turning" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "CNC Machining" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fabrication" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sheet Metal Job Work" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Reverse Engineering" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gear and Shaft Repair" } },
      ],
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/hero-floor.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9318988252",
      contactType: "sales",
      availableLanguage: ["English", "Hindi"],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can Prema Engineering Works manufacture parts from a drawing or sample?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. PREMA can manufacture custom machine components from drawings, CAD files, photos, or physical samples.",
        },
      },
      {
        "@type": "Question",
        name: "Which services does Prema Engineering Works offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PREMA offers CNC turning, CNC machining, fabrication, sheet metal job work, reverse engineering, bottle change parts, and repair or rebuild work.",
        },
      },
      {
        "@type": "Question",
        name: "How can I request a quote?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Call +91 93189 88252, send drawings on WhatsApp, or submit the request quote form on the website.",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${interTight.variable} ${jetbrainsMono.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="overflow-x-hidden bg-[#f4f6f8] text-[#111317]">
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content" role="main" className="relative flex min-h-screen flex-col">
          {children}
        </main>
        <WhatsAppFloat />
        <Footer />
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}
