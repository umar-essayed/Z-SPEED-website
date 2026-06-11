import VendorLandingClient from "../../components/VendorLandingClient";
import articlesData from "../../data/articles.json";

export const metadata = {
  title: "شركاء Z-SPEED | ضاعف مبيعات متجرك في العاصمة الإدارية",
  description: "انضم كشريك تجاري في منصة Z-SPEED للتوصيل في العاصمة الإدارية الجديدة. وسّع نطاق عملك وضاعف أرباحك مع لوحة تحكم ذكية ودعم متكامل.",
  keywords: [
    "Z-SPEED Vendors",
    "شركاء Z-SPEED",
    "تسجيل التجار العاصمة الإدارية",
    "لوحة تحكم التاجر Z-SPEED",
    "توصيل المطاعم العاصمة الإدارية",
    "زيادة مبيعات المطاعم مصر"
  ],
  alternates: {
    canonical: "/vendors",
  },
  openGraph: {
    title: "شركاء Z-SPEED | ضاعف مبيعات متجرك في العاصمة الإدارية",
    description: "انضم كشريك تجاري في منصة Z-SPEED للتوصيل في العاصمة الإدارية الجديدة. وسّع نطاق عملك وضاعف أرباحك مع لوحة تحكم ذكية ودعم متكامل.",
    url: "https://www.zspeedapp.com/vendors",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Z-SPEED Vendor Application",
      },
    ],
  },
};

export default function VendorsPage() {
  return <VendorLandingClient articles={articlesData} />;
}
