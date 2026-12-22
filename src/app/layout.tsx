import type { Metadata } from "next";
import { Montserrat, Inter, Roboto_Slab, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { COMPANY } from "@/lib/company";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
  weight: ["700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: "SHREE STEELS | Steel Traders, Import & Export in Coimbatore",
    template: "%s | SHREE STEELS",
  },
  description:
    "Shree Steels is an ISO 9001:2015 certified steel trading, sourcing, import and export company in Neelambur, Coimbatore with 11 years of experience supplying Steel Plates, Steel Coils, and Steel Round Bars.",
  keywords: [
    "Steel Traders in Coimbatore",
    "Steel Suppliers in Coimbatore",
    "Steel Plates Supplier",
    "Steel Coil Supplier",
    "Steel Round Bars Supplier",
    "Steel Import and Export",
    "Industrial Steel Trading",
    "Steel Material Sourcing",
    "Shree Steels Coimbatore",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY.name,
    title: "SHREE STEELS | Your Trusted Partner in Steel Trading",
    description:
      "ISO 9001:2015 certified steel trading, sourcing, import and export company in Neelambur, Coimbatore, Tamil Nadu.",
    images: [
      {
        url: "/images/hero-steel-warehouse.jpg",
        width: 1200,
        height: 675,
        alt: "Shree Steels industrial steel warehouse",
      },
    ],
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    description:
      "Steel trading, import, export, and industrial steel material sourcing company in Neelambur, Coimbatore.",
    url: COMPANY.siteUrl,
    telephone: COMPANY.phones.map((p) => p.display),
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "1/466-C, NKG Complex, GRD School East NH, Near Royal Care Hospital, Neelambur",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641062",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      name: COMPANY.contactPerson,
      telephone: COMPANY.phones[0].display,
      email: COMPANY.email,
    },
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} ${robotoSlab.variable} ${notoTamil.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#172638]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
