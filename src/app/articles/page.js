import ArticlesListingClient from "../../components/ArticlesListingClient";
import articlesData from "../../data/articles.json";

export const metadata = {
  title: "مدونة Z-SPEED المعرفية | مقالات التوصيل اللوجستي الذكي",
  description: "تصفح أحدث المقالات والنصائح من مدونة Z-SPEED حول التوصيل اللوجستي والتسوق الذكي وتطبيق الكباتن في العاصمة الإدارية الجديدة.",
  keywords: [
    "مدونة Z-SPEED",
    "مقالات توصيل العاصمة الإدارية",
    "نصائح كابتن توصيل",
    "دليل شحن لوجستي مصر",
    "سوبر ماركت العاصمة الإدارية R7",
    "مطاعم العاصمة الإدارية الجديدة"
  ],
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "مدونة Z-SPEED المعرفية | مقالات التوصيل اللوجستي الذكي",
    description: "تصفح أحدث المقالات والنصائح من مدونة Z-SPEED حول التوصيل اللوجستي والتسوق الذكي وتطبيق الكباتن في العاصمة الإدارية الجديدة.",
    url: "https://www.zspeedapp.com/articles",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Z-SPEED Knowledge Blog",
      },
    ],
  },
};

export default function ArticlesPage() {
  return <ArticlesListingClient articles={articlesData} />;
}
