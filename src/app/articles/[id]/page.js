import Link from "next/link";
import articlesData from "../../../data/articles.json";
import ArticleDetailClient from "./ArticleDetailClient";

// Pre-render static pages for all 30 articles
export async function generateStaticParams() {
  return articlesData.map((article) => ({
    id: article.id,
  }));
}

// Generate dynamic SEO metadata per article page
export async function generateMetadata({ params }) {
  // Resolve params promise in Next.js 15+
  const resolvedParams = await params;
  const article = articlesData.find((a) => a.id === resolvedParams.id);

  if (!article) {
    return {
      title: "المقال غير موجود - Z-SPEED",
      description: "المقال الذي تبحث عنه غير موجود في مدونة زد سبيد.",
    };
  }

  return {
    title: `${article.titleAr} | مدونة Z-SPEED`,
    description: article.summaryAr,
    keywords: [
      ...article.keywords,
      "زد سبيد",
      "Z-SPEED",
      "العاصمة الإدارية الجديدة",
      "لوجستيات",
      "خدمات التوصيل",
    ],
    alternates: {
      canonical: `/articles/${resolvedParams.id}`,
    },
    openGraph: {
      title: article.titleAr,
      description: article.summaryAr,
      type: "article",
      publishedTime: article.date,
      authors: ["Z-SPEED Team"],
      url: `https://www.zspeedapp.com/articles/${resolvedParams.id}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: article.titleAr,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.titleAr,
      description: article.summaryAr,
      images: ["/og-image.png"],
    },
  };
}

export default async function ArticlePage({ params }) {
  // Resolve params promise
  const resolvedParams = await params;
  const article = articlesData.find((a) => a.id === resolvedParams.id);

  if (!article) {
    return (
      <div style={{ textAlign: "center", padding: "10rem 2rem", color: "var(--text-muted)" }}>
        <h1>404</h1>
        <p>المقال غير موجود أو تم إزالته.</p>
        <Link href="/articles" className="btn-primary" style={{ marginTop: "2rem", display: "inline-block" }}>
          العودة للمقالات
        </Link>
      </div>
    );
  }

  return <ArticleDetailClient article={article} />;
}
