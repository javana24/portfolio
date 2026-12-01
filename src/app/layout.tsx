import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { ChatWidget } from "@/components/ChatWidget";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const title = `${site.name} · ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  authors: [{ name: site.fullName, url: site.links.linkedin }],
  keywords: [
    "Javier Ballesteros",
    "desarrollador full stack",
    "técnico de sistemas",
    "Málaga",
    "Angular",
    "Node.js",
    "PostgreSQL",
    "n8n",
    "WhatsApp API",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.url,
    siteName: `${site.name} · Portfolio`,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3efe6",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: site.role,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "ES" },
  sameAs: [site.links.linkedin, site.links.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${sans.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div className="noise" aria-hidden />
        <Header />
        <main>{children}</main>
        <Contact />
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
