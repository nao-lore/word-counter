import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://word-counter-tools.vercel.app";

export const metadata: Metadata = {
  title: "Word Counter - Count Words, Characters & Reading Time | word-counter",
  description:
    "Free online word counter tool. Count words, characters, sentences, paragraphs, and estimate reading time. Check social media character limits for Twitter, Instagram, and LinkedIn.",
  keywords: [
    "word counter",
    "character counter",
    "word count online",
    "character count",
    "reading time calculator",
    "sentence counter",
    "paragraph counter",
    "keyword density",
    "social media character limit",
  ],
  authors: [{ name: "word-counter" }],
  openGraph: {
    title: "Word Counter - Count Words, Characters & Reading Time",
    description:
      "Free online word counter. Count words, characters, sentences, paragraphs. Estimate reading and speaking time. Check social media limits.",
    url: siteUrl,
    siteName: "Word Counter",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Word Counter - Count Words, Characters & Reading Time",
    description:
      "Free online word counter. Count words, characters, sentences, paragraphs. Estimate reading and speaking time.",
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Word Counter",
              url: siteUrl,
              description:
                "Free online word counter tool to count words, characters, sentences, paragraphs and estimate reading time.",
              applicationCategory: "UtilityApplication",
              operatingSystem: "Any",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
