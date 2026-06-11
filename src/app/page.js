import CustomerLandingClient from "../components/CustomerLandingClient";
import partnersData from "../data/partners.json";
import articlesData from "../data/articles.json";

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
    "سوبرماركت العاصمة الإدارية",
    "توصيل طعام"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Z-SPEED | أسرع خدمة توصيل في العاصمة الإدارية الجديدة",
    description: "منصة Z-SPEED الرائدة للتوصيل والخدمات اللوجستية في العاصمة الإدارية الجديدة. اطلب من أفضل المطاعم والسوبرماركت.",
    url: "https://www.zspeedapp.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Z-SPEED Customer Application",
      },
    ],
  },
};

export default function Home() {
  return <CustomerLandingClient partners={partnersData} articles={articlesData} />;
}
