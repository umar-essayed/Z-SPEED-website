import "./globals.css";

export const viewport = {
  themeColor: "#ff6a00",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Z-SPEED | أسرع خدمة توصيل في العاصمة الإدارية الجديدة",
  description: "منصة Z-SPEED الرائدة للتوصيل والخدمات اللوجستية في العاصمة الإدارية الجديدة. اطلب من أفضل المطاعم والسوبرماركت، أو انضم كشريك تجاري أو كابتن توصيل.",
  keywords: [
    "Z-SPEED",
    "توصيل العاصمة الإدارية",
    "دليفري العاصمة الإدارية",
    "تطبيق توصيل طلبات",
    "مطاعم العاصمة الإدارية الجديدة",
    "توصيل سريع",
    "كابتن توصيل",
    "شركاء Z-SPEED",
    "سوبرماركت العاصمة الإدارية",
    "توصيل طعام",
    "شحن ولوجستيات مصر"
  ],
  authors: [{ name: "Z-SPEED Team" }],
  robots: "index, follow",
  metadataBase: new URL("https://www.zspeedapp.com"),
  alternates: {
    canonical: "/",
    languages: {
      "ar-EG": "/ar",
      "en-US": "/en",
    },
  },
  openGraph: {
    title: "Z-SPEED | أسرع خدمة توصيل في العاصمة الإدارية الجديدة",
    description: "منصة Z-SPEED الرائدة للتوصيل والخدمات اللوجستية في العاصمة الإدارية الجديدة. اطلب من أفضل المطاعم والسوبرماركت.",
    url: "https://www.zspeedapp.com",
    siteName: "Z-SPEED",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Z-SPEED Delivery Application",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Z-SPEED | أسرع خدمة توصيل في العاصمة الإدارية الجديدة",
    description: "منصة Z-SPEED الرائدة للتوصيل والخدمات اللوجستية في العاصمة الإدارية الجديدة. اطلب من أفضل المطاعم والسوبرماركت.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  // Structured Data Schema markup
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Z-SPEED",
    "url": "https://www.zspeedapp.com",
    "logo": "https://www.zspeedapp.com/logo.png",
    "image": "https://www.zspeedapp.com/og-image.png",
    "description": "Z-SPEED is a premium logistics and delivery application operating in the New Administrative Capital.",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+201110051237",
      "contactType": "customer service",
      "areaServed": "EG",
      "availableLanguage": ["Arabic", "English"]
    }
  };

  return (
    <html lang="ar">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
