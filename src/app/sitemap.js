import articlesData from "../data/articles.json";

export default async function sitemap() {
  const baseUrl = "https://www.zspeedapp.com";

  // Core static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/vendors`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/drivers`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  // Dynamic articles pages
  const articlePages = articlesData.map((article) => {
    // Ensure fallback date if not valid
    let articleDate = new Date();
    if (article.date) {
      const parsed = Date.parse(article.date);
      if (!isNaN(parsed)) {
        articleDate = new Date(parsed);
      }
    }
    return {
      url: `${baseUrl}/articles/${article.id}`,
      lastModified: articleDate.toISOString(),
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });

  return [...staticPages, ...articlePages];
}
