import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "../contexts/LanguageContext";
import { ThemeProvider } from "../contexts/ThemeContext";
import Analytics from "../components/Analytics";
import CookieConsent from "../components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://devfazer.com'),
  title: {
    default: "Dev Fazer - Soluções Tecnológicas Sob Medida",
    template: "%s | Dev Fazer"
  },
  description: "Transformamos processos empresariais com soluções tecnológicas inovadoras. Digitalização, IA e desenvolvimento sob medida para sua empresa. Especialistas em automação e consultoria tecnológica.",
  keywords: [
    "desenvolvimento de software",
    "tecnologia",
    "digitalização",
    "inteligência artificial",
    "consultoria tecnológica",
    "automação",
    "software sob medida",
    "transformação digital",
    "sistemas empresariais",
    "desenvolvimento web",
    "aplicativos móveis",
    "cloud computing",
    "Dev Fazer",
    "soluções tecnológicas"
  ],
  authors: [{ name: "Dev Fazer", url: "https://devfazer.com" }],
  creator: "Dev Fazer",
  publisher: "Dev Fazer",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
  alternates: {
    canonical: "https://devfazer.com",
    languages: {
      'pt-BR': "https://devfazer.com",
      'en': "https://devfazer.com/en",
      'es': "https://devfazer.com/es",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://devfazer.com",
    siteName: "Dev Fazer",
    title: "Dev Fazer - Soluções Tecnológicas Sob Medida",
    description: "Transformamos processos empresariais com soluções tecnológicas inovadoras. Digitalização, IA e desenvolvimento sob medida para sua empresa.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dev Fazer - Soluções Tecnológicas",
        type: "image/jpeg",
      },
      {
        url: "/og-image-2.jpg",
        width: 800,
        height: 600,
        alt: "Dev Fazer - Tecnologia e Inovação",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@devfazer",
    creator: "@devfazer",
    title: "Dev Fazer - Soluções Tecnológicas Sob Medida",
    description: "Transformamos processos empresariais com soluções tecnológicas inovadoras.",
    images: ["/twitter-image.jpg"],
  },
  category: "technology",
  classification: "business",
  other: {
            "theme-color": "#6b21a8",
        "msapplication-TileColor": "#6b21a8",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Dev Fazer",
    "application-name": "Dev Fazer",
    "msapplication-config": "/browserconfig.xml",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning data-theme="light">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#6b21a8" />
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Dev Fazer",
              "url": "https://devfazer.com",
              "logo": "https://devfazer.com/logo.png",
              "description": "Transformamos processos empresariais com soluções tecnológicas inovadoras",
              "foundingDate": "2024",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "BR"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "availableLanguage": ["Portuguese", "English", "Spanish"]
              },
              "sameAs": [
                "https://linkedin.com/company/devfazer",
                "https://github.com/devfazer"
              ],
              "serviceArea": {
                "@type": "Country",
                "name": "Brazil"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Serviços Tecnológicos",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Desenvolvimento de Software",
                      "description": "Soluções sob medida para sua empresa"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Consultoria Tecnológica",
                      "description": "Orientação estratégica em tecnologia"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Digitalização de Processos",
                      "description": "Automação e otimização de workflows"
                    }
                  }
                ]
              }
            })
          }}
        />
        
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <LanguageProvider>
            {children}
            <Analytics />
            <CookieConsent />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
