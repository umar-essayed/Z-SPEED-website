"use client";

import { useState } from "react";
import Link from "next/link";

export default function ArticlesListingClient({ articles }) {
  const [isAr, setIsAr] = useState(true);
  const [filter, setFilter] = useState("all"); // all, customers, drivers, vendors
  const [searchQuery, setSearchQuery] = useState("");

  // Filtered Articles list
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = filter === "all" || article.category === filter;
    
    const title = isAr ? article.titleAr : article.titleEn;
    const summary = isAr ? article.summaryAr : article.summaryEn;
    const matchesSearch = 
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const t = {
    appName: "Z-SPEED",
    homeLink: isAr ? "الرئيسية" : "Home",
    articlesTitle: isAr ? "مدونة Z-SPEED المعرفية" : "Z-SPEED Knowledge Blog",
    articlesSubtitle: isAr 
      ? "دليلك الشامل ومقالاتنا لتحسين التوصيل والخدمات اللوجستية الذكية في العاصمة الإدارية الجديدة"
      : "Your guide and articles to optimize smart delivery and logistics in the New Capital",
    
    searchPlaceholder: isAr ? "ابحث عن مقال..." : "Search articles...",
    langToggleBtn: isAr ? "English" : "العربية",
    downloadBtn: isAr ? "تحميل التطبيق" : "Download App",
    
    catAll: isAr ? "الكل" : "All",
    catCustomers: isAr ? "العملاء" : "Customers",
    catDrivers: isAr ? "الكباتن" : "Captains",
    catVendors: isAr ? "التجار والشركاء" : "Vendors",
    
    readTime: isAr ? "دقائق قراءة" : "min read",
    noResults: isAr ? "لا توجد مقالات تطابق بحثك حالياً." : "No articles match your search query.",
    backToHome: isAr ? "العودة للرئيسية" : "Back to Home",

    footerDesc: isAr
      ? "تطبيق التوصيل اللوجستي الأسرع والأكثر كفاءة في العاصمة الإدارية الجديدة. نلتزم ببناء بيئة توصيل ذكية تربط العملاء بالتجار والمناديب بأعلى معايير الجودة والسرعة."
      : "The fastest and most efficient logistics delivery application in the New Capital. We commit to building a smart delivery ecosystem connecting customers, vendors, and captains with quality.",
    footerRights: isAr 
      ? `© ${new Date().getFullYear()} زد سبيد (Z-SPEED). جميع الحقوق محفوظة.`
      : `© ${new Date().getFullYear()} Z-SPEED. All rights reserved.`,
    footerLocation: isAr ? "العاصمة الإدارية الجديدة، جمهورية مصر العربية" : "New Administrative Capital, Egypt"
  };

  return (
    <div className={isAr ? "" : "en-lang"}>
      {/* Background Glows */}
      <div className="bg-glow-container">
        <div className="bg-glow-orange"></div>
        <div className="bg-glow-purple"></div>
      </div>
      <div className="grid-overlay"></div>

      {/* Header */}
      <header className="header-glass">
        <div className="header-container" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <Link href="/" className="brand-logo">
            <img 
              src="/logo.png" 
              alt="Z-SPEED Logo" 
              style={{ height: "40px", width: "auto", marginRight: isAr ? "0" : "8px", marginLeft: isAr ? "8px" : "0" }}
            />
            {t.appName}
            <span className="brand-dot"></span>
          </Link>

          <nav style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/" className="nav-tab-btn" style={{ textDecoration: "none" }}>
              {t.homeLink}
            </Link>
          </nav>

          <div className="header-actions">
            <button className="lang-btn" onClick={() => setIsAr(!isAr)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              {t.langToggleBtn}
            </button>
            <Link href="/#download-section" className="btn-primary" style={{ padding: "0.5rem 1.2rem", fontSize: "0.85rem" }}>
              {t.downloadBtn}
            </Link>
          </div>
        </div>
      </header>

      {/* Blog Listing Section */}
      <main className="section-wrapper animate-fade-in" style={{ paddingBottom: "6rem" }}>
        <div className="section-header-center">
          <span className="section-subtitle">Z-SPEED Blog</span>
          <h1 className="section-title" style={{ fontSize: "3rem" }}>{t.articlesTitle}</h1>
          <p className="section-desc">{t.articlesSubtitle}</p>
        </div>

        {/* Filters and Search Bar */}
        <div style={{
          display: "flex", 
          flexDirection: isAr ? "row-reverse" : "row",
          justifyContent: "space-between", 
          alignItems: "center", 
          flexWrap: "wrap",
          gap: "1.5rem",
          margin: "2rem auto 3rem",
          maxWidth: "1000px"
        }}>
          {/* Category tabs */}
          <div className="nav-tabs">
            <button className={`nav-tab-btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
              {t.catAll}
            </button>
            <button className={`nav-tab-btn ${filter === "customers" ? "active" : ""}`} onClick={() => setFilter("customers")}>
              {t.catCustomers}
            </button>
            <button className={`nav-tab-btn ${filter === "drivers" ? "active" : ""}`} onClick={() => setFilter("drivers")}>
              {t.catDrivers}
            </button>
            <button className={`nav-tab-btn ${filter === "vendors" ? "active" : ""}`} onClick={() => setFilter("vendors")}>
              {t.catVendors}
            </button>
          </div>

          {/* Search Input */}
          <div style={{ position: "relative", minWidth: "280px", flex: 1, maxWidth: "400px" }}>
            <input 
              type="text"
              className="form-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              style={{ paddingLeft: isAr ? "1.2rem" : "2.5rem", paddingRight: isAr ? "2.5rem" : "1.2rem", textAlign: isAr ? "right" : "left" }}
            />
            <span style={{ 
              position: "absolute", 
              top: "50%", 
              transform: "translateY(-50%)", 
              left: isAr ? "auto" : "15px", 
              right: isAr ? "15px" : "auto",
              opacity: 0.4
            }}>🔍</span>
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="blog-grid" style={{ direction: isAr ? "rtl" : "ltr" }}>
            {filteredArticles.map((article) => (
              <Link href={`/articles/${article.id}`} className="blog-card" key={article.id}>
                <span className="blog-card-category">
                  {article.category === "customers" && t.catCustomers}
                  {article.category === "drivers" && t.catDrivers}
                  {article.category === "vendors" && t.catVendors}
                </span>
                
                <h2 className="blog-card-title">{isAr ? article.titleAr : article.titleEn}</h2>
                <p className="blog-card-summary">{isAr ? article.summaryAr : article.summaryEn}</p>
                
                <div className="blog-card-meta">
                  <span>📅 {article.date}</span>
                  <span>⏱️ {article.readTime} {t.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--text-muted)" }}>
            <p style={{ fontSize: "1.2rem" }}>{t.noResults}</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer-dark">
        <div className="footer-grid" style={{ direction: isAr ? "rtl" : "ltr" }}>
          
          <div className="footer-logo-desc">
            <Link href="/" className="brand-logo" style={{ fontSize: "2rem" }}>
              <img src="/logo.png" alt="Z-SPEED Logo" style={{ height: "45px" }} />
              {t.appName}
              <span className="brand-dot"></span>
            </Link>
            <p className="footer-desc">{t.footerDesc}</p>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-links-title">{isAr ? "روابط سريعة" : "Quick Links"}</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item">
                <Link href="/">{t.homeLink}</Link>
              </li>
              <li className="footer-link-item">
                <Link href="/articles">{isAr ? "المدونة والمقالات" : "Blog & Articles"}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-links-title">{isAr ? "تطبيقاتنا" : "Our Applications"}</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item">
                <Link href="/#download-section">{isAr ? "تطبيق العميل" : "Customer App"}</Link>
              </li>
              <li className="footer-link-item">
                <a href="https://play.google.com/store/apps/details?id=com.zspeed.app&hl=ar" target="_blank" rel="noopener noreferrer">{isAr ? "تطبيق الكابتن" : "Driver App"}</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <div className="footer-copyright">
            {t.footerRights}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            📍 <span>{t.footerLocation}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
