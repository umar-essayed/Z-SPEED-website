"use client";

import { useState } from "react";
import Link from "next/link";

export default function ArticleDetailClient({ article }) {
  const [isAr, setIsAr] = useState(true);

  const t = {
    appName: "Z-SPEED",
    homeLink: isAr ? "الرئيسية" : "Home",
    allArticlesLink: isAr ? "كل المقالات" : "All Articles",
    readTime: isAr ? "دقائق قراءة" : "min read",
    langToggleBtn: isAr ? "English" : "العربية",
    downloadBtn: isAr ? "تحميل التطبيق" : "Download App",
    
    catCustomers: isAr ? "العملاء" : "Customers",
    catDrivers: isAr ? "الكباتن" : "Captains",
    catVendors: isAr ? "التجار والشركاء" : "Vendors",
    
    backBtn: isAr ? "العودة للمقالات" : "Back to Articles",

    footerDesc: isAr
      ? "تطبيق التوصيل اللوجستي الأسرع والأكثر كفاءة في العاصمة الإدارية الجديدة. نلتزم ببناء بيئة توصيل ذكية تربط العملاء بالتجار والمناديب بأعلى معايير الجودة والسرعة."
      : "The fastest and most efficient logistics delivery application in the New Capital. We commit to building a smart delivery ecosystem connecting customers, vendors, and captains with quality.",
    footerRights: isAr 
      ? `© ${new Date().getFullYear()} زد سبيد (Z-SPEED). جميع الحقوق محفوظة.`
      : `© ${new Date().getFullYear()} Z-SPEED. All rights reserved.`,
    footerLocation: isAr ? "العاصمة الإدارية الجديدة، جمهورية مصر العربية" : "New Administrative Capital, Egypt"
  };

  // Helper parser for markdown-like text
  const renderContent = (text) => {
    const lines = text.split("\n");
    let inList = false;
    let listItems = [];
    const elements = [];

    lines.forEach((line, idx) => {
      const cleanLine = line.trim();

      if (cleanLine.startsWith("### ")) {
        // Close list if open
        if (inList) {
          elements.push(<ul key={`list-${idx}`} style={{ marginBottom: "1.5rem", paddingLeft: isAr ? "0" : "1.5rem", paddingRight: isAr ? "1.5rem" : "0" }}>{listItems}</ul>);
          listItems = [];
          inList = false;
        }
        elements.push(<h3 key={idx}>{cleanLine.replace("### ", "")}</h3>);
      } else if (cleanLine.startsWith("#### ")) {
        if (inList) {
          elements.push(<ul key={`list-${idx}`} style={{ marginBottom: "1.5rem", paddingLeft: isAr ? "0" : "1.5rem", paddingRight: isAr ? "1.5rem" : "0" }}>{listItems}</ul>);
          listItems = [];
          inList = false;
        }
        elements.push(<h4 key={idx}>{cleanLine.replace("#### ", "")}</h4>);
      } else if (cleanLine.startsWith("* ") || cleanLine.startsWith("- ")) {
        inList = true;
        listItems.push(<li key={idx} style={{ marginBottom: "0.5rem" }}>{cleanLine.substring(2)}</li>);
      } else if (/^\d+\.\s/.test(cleanLine)) {
        inList = true;
        listItems.push(<li key={idx} style={{ marginBottom: "0.5rem" }}>{cleanLine.replace(/^\d+\.\s/, "")}</li>);
      } else if (cleanLine === "") {
        if (inList) {
          elements.push(<ul key={`list-${idx}`} style={{ marginBottom: "1.5rem", paddingLeft: isAr ? "0" : "1.5rem", paddingRight: isAr ? "1.5rem" : "0" }}>{listItems}</ul>);
          listItems = [];
          inList = false;
        }
      } else {
        if (inList) {
          elements.push(<ul key={`list-${idx}`} style={{ marginBottom: "1.5rem", paddingLeft: isAr ? "0" : "1.5rem", paddingRight: isAr ? "1.5rem" : "0" }}>{listItems}</ul>);
          listItems = [];
          inList = false;
        }
        // Bold formatting
        let formattedText = cleanLine;
        const boldRegex = /\*\*(.*?)\*\*/g;
        let match;
        const parts = [];
        let lastIndex = 0;

        while ((match = boldRegex.exec(cleanLine)) !== null) {
          parts.push(cleanLine.substring(lastIndex, match.index));
          parts.push(<strong key={match.index} style={{ color: "var(--primary)" }}>{match[1]}</strong>);
          lastIndex = boldRegex.lastIndex;
        }
        parts.push(cleanLine.substring(lastIndex));

        elements.push(<p key={idx} style={{ marginBottom: "1.2rem" }}>{parts.length > 1 ? parts : cleanLine}</p>);
      }
    });

    if (inList) {
      elements.push(<ul key={`list-end`} style={{ marginBottom: "1.5rem", paddingLeft: isAr ? "0" : "1.5rem", paddingRight: isAr ? "1.5rem" : "0" }}>{listItems}</ul>);
    }

    return elements;
  };

  const bodyContent = isAr ? article.contentAr : article.contentEn;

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
            <Link href="/articles" className="nav-tab-btn active" style={{ textDecoration: "none" }}>
              {t.allArticlesLink}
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

      {/* Article Container */}
      <main className="article-container animate-fade-in" style={{ direction: isAr ? "rtl" : "ltr" }}>
        
        {/* Back link */}
        <Link href="/articles" className="back-btn" style={{ flexDirection: isAr ? "row" : "row-reverse" }}>
          <span>{isAr ? "➡️" : "⬅️"}</span>
          <span>{t.backBtn}</span>
        </Link>

        {/* Article Header */}
        <header className="article-header">
          <span className="article-category">
            {article.category === "customers" && t.catCustomers}
            {article.category === "drivers" && t.catDrivers}
            {article.category === "vendors" && t.catVendors}
          </span>
          <h1 className="article-title">{isAr ? article.titleAr : article.titleEn}</h1>
          <div className="article-meta">
            <span>📅 {article.date}</span>
            <span>⏱️ {article.readTime} {t.readTime}</span>
          </div>
        </header>

        {/* Article Content */}
        <article className="article-body">
          {renderContent(bodyContent)}
        </article>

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
