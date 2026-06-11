"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CustomerLandingClient({ partners, articles }) {
  const [isAr, setIsAr] = useState(true);

  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang === "en") {
      setIsAr(false);
    } else if (savedLang === "ar") {
      setIsAr(true);
    }
  }, []);

  const toggleLang = () => {
    const nextAr = !isAr;
    setIsAr(nextAr);
    localStorage.setItem("lang", nextAr ? "ar" : "en");
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -40px 0px"
    });

    const targets = document.querySelectorAll(
      ".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale"
    );
    targets.forEach((t) => observer.observe(t));

    return () => {
      targets.forEach((t) => {
        try { observer.unobserve(t); } catch(e) {}
      });
    };
  }, []);

  const t = {
    appName: "Z-SPEED",
    brandDot: ".",
    capitalLocation: isAr ? "العاصمة الإدارية الجديدة" : "New Administrative Capital",
    operatingCapital: isAr ? "نعمل أساسياً في العاصمة الإدارية الجديدة" : "Operating in the New Administrative Capital",
    langToggleBtn: isAr ? "English" : "العربية",
    downloadBtn: isAr ? "تحميل التطبيق" : "Download App",
    blogLink: isAr ? "المدونة والمقالات" : "Blog & Articles",
    
    tabCustomers: isAr ? "العملاء" : "Customers",
    tabVendors: isAr ? "التجار والشركاء" : "Vendors & Partners",
    tabDrivers: isAr ? "الكباتن والمناديب" : "Captains & Drivers",

    customersHeroTitle: isAr 
      ? <>أسرع توصيل في <span>العاصمة الإدارية الجديدة</span></>
      : <>Fastest Delivery in the <span>New Capital</span></>,
    customersHeroDesc: isAr
      ? "تطبيق Z-SPEED يربطك بأفضل المطاعم، السوبرماركت، والمتاجر في العاصمة الإدارية الجديدة. توصيل ذكي، تتبع مباشر للطلب، وسرعة فائقة تلبي احتياجاتك اليومية بكبسة زر."
      : "Z-SPEED connects you with the finest restaurants, supermarkets, and stores in the New Administrative Capital. Smart delivery, live order tracking, and ultra-fast speed at your fingertips.",
    
    mockupStatus: isAr ? "جاري التوصيل" : "On the Way",
    partnersTitle: isAr ? "أبرز شركائنا" : "Our Top Partners",
    partnersSubtitle: isAr ? "شركاء النجاح" : "Partners of Success",
    partnersDesc: isAr
      ? "نحن فخورون بشراكتنا مع أقوى وأكبر العلامات التجارية والمطاعم والمتاجر الأكثر مبيعاً في العاصمة الإدارية الجديدة لتلبية رغباتكم."
      : "We are proud to partner with the strongest, most active, and top-selling brands and stores in the New Administrative Capital.",

    featuresTitle: isAr ? "مميزات خدماتنا" : "Our Delivery Features",
    featuresSubtitle: isAr ? "لماذا Z-SPEED؟" : "Why Z-SPEED?",
    featuresDesc: isAr
      ? "نهتم بأدق تفاصيل تجربتك لضمان تقديم خدمة لوجستية استثنائية تناسب إيقاع الحياة الذكي في العاصمة الجديدة."
      : "We pay attention to every detail of your delivery experience to provide an exceptional logistics service matching the New Capital's lifestyle.",

    feature1Title: isAr ? "سرعة فائقة" : "Ultra-Fast Delivery",
    feature1Desc: isAr ? "خوارزميات ذكية لتحديد أقرب مندوب وتوصيل طلبك في وقت قياسي." : "Smart dispatching algorithms to find the nearest captain and deliver in record time.",
    feature2Title: isAr ? "تتبع مباشر ولحظي" : "Live Real-Time Tracking",
    feature2Desc: isAr ? "راقب طلبك خطوة بخطوة على الخريطة من لحظة التحضير وحتى باب منزلك." : "Track your order step-by-step on the map from preparation until it reaches your doorstep.",
    feature3Title: isAr ? "دعم عملاء 24/7" : "24/7 Dedicated Support",
    feature3Desc: isAr ? "فريق متكامل مستعد لمساعدتك والإجابة على استفساراتك في أي وقت." : "A dedicated support team ready to assist you and answer questions anytime.",

    latestBlogTitle: isAr ? "آخر المقالات والأخبار اللوجستية" : "Latest Articles & Logistics News",
    latestBlogSubtitle: isAr ? "نصائح وإرشادات" : "Tips & Guidelines",
    latestBlogDesc: isAr
      ? "اقرأ أحدث المقالات والنصائح لتحسين أرباحك وتجربتك معنا في العاصمة الإدارية."
      : "Read our latest articles and tips to optimize your profit and experience in the New Capital.",
    viewAllBlog: isAr ? "عرض جميع المقالات" : "View All Articles",
    readTimeText: isAr ? "دقائق قراءة" : "min read",

    footerDesc: isAr
      ? "تطبيق التوصيل اللوجستي الأسرع والأكثر كفاءة في العاصمة الإدارية الجديدة. نلتزم ببناء بيئة توصيل ذكية تربط العملاء بالتجار والمناديب بأعلى معايير الجودة والسرعة."
      : "The fastest and most efficient logistics delivery application in the New Capital. We commit to building a smart delivery ecosystem connecting customers, vendors, and captains with quality.",
    footerColLinks: isAr ? "روابط سريعة" : "Quick Links",
    footerColApps: isAr ? "تطبيقاتنا" : "Our Applications",
    footerLinkHome: isAr ? "الرئيسية" : "Home",
    footerLinkPartners: isAr ? "شركاء النجاح" : "Success Partners",
    footerLinkPrivacy: isAr ? "سياسة الخصوصية" : "Privacy Policy",
    footerLinkTerms: isAr ? "الشروط والأحكام" : "Terms & Conditions",
    footerAppCustomer: isAr ? "تطبيق العميل" : "Customer App",
    footerAppDriver: isAr ? "تطبيق الكابتن" : "Driver App",
    footerAppDashboard: isAr ? "لوحة تحكم التاجر" : "Vendor Dashboard",
    footerRights: isAr 
      ? `© ${new Date().getFullYear()} Z-SPEED. جميع الحقوق محفوظة.`
      : `© ${new Date().getFullYear()} Z-SPEED. All rights reserved.`,
    footerLocation: isAr ? "العاصمة الإدارية الجديدة، جمهورية مصر العربية" : "New Administrative Capital, Egypt"
  };

  const currentLangClass = isAr ? "" : "en-lang";
  const latestArticles = articles.slice(0, 3);

  return (
    <div className={currentLangClass}>
      {/* Header / Navigation Bar */}
      <header className="header-glass">
        <div className="header-container" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <Link href="/" className="brand-logo">
            <img src="/logo.png" alt="Z-SPEED Logo" style={{ height: "40px", width: "auto" }} />
            {t.appName}
            <span className="brand-dot"></span>
          </Link>

          {/* Core App Segment Router */}
          <nav className="nav-tabs">
            <Link href="/" className="nav-tab-btn active">
              {t.tabCustomers}
            </Link>
            <Link href="/vendors" className="nav-tab-btn">
              {t.tabVendors}
            </Link>
            <Link href="/drivers" className="nav-tab-btn">
              {t.tabDrivers}
            </Link>
          </nav>

          {/* Quick Actions */}
          <div className="header-actions">
            <Link href="/articles" className="nav-tab-btn" style={{ fontSize: "0.85rem", textDecoration: "none", border: "none" }}>
              {t.blogLink}
            </Link>
            <button className="lang-btn" onClick={toggleLang}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              {t.langToggleBtn}
            </button>
            <a href="#download-section" className="btn-primary" style={{ padding: "0.5rem 1.2rem", fontSize: "0.85rem" }}>
              {t.downloadBtn}
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION CONTAINER */}
      <section className="section-wrapper animate-fade-in" style={{ padding: "3rem 2rem 5rem" }}>
        <div className={`hero-wrapper ${isAr ? "rtl-dir" : "ltr-dir"}`}>
          {/* Left Textual Info */}
          <div className="hero-text-content">
            <div className="location-tag">
              <span className="tag-dot-pulse"></span>
              {t.operatingCapital}
            </div>

            <h1 className="hero-title">{t.customersHeroTitle}</h1>
            <p className="hero-desc">{t.customersHeroDesc}</p>
            
            <div className="hero-ctas">
              <a href="#download-section" className="btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {isAr ? "حمل التطبيق الآن" : "Download the App"}
              </a>
              <a href="#partners-section" className="btn-secondary">
                {isAr ? "تصفح شركائنا" : "Browse Partners"}
              </a>
            </div>
            
            {/* Store download badges */}
            <div className="download-badge-group">
              <a href="https://apps.apple.com/us/app/zspeed/id6761904689?l=ar" target="_blank" rel="noopener noreferrer" className="download-badge-btn">
                <svg viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C3.79 16.32 3.12 9.07 7.02 8.78c1.39.1 2.3.8 3.11.78.8-.02 2.1-.9 3.86-.73 1.34.06 2.37.58 2.99 1.48-2.83 1.7-2.38 5.48.51 6.64-.78 1.96-1.57 3.96-3.44 5.33M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.2 2.5-1.99 4.38-3.74 4.25" />
                </svg>
                <div className="download-badge-text">
                  <span>Download on the</span>
                  <span>App Store</span>
                </div>
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.zspeed.app&hl=ar" target="_blank" rel="noopener noreferrer" className="download-badge-btn">
                <svg viewBox="0 0 24 24">
                  <path d="M3 5.27v13.46c0 .82.68 1.39 1.42 1.12l14.14-6.73c.64-.3.64-1.22 0-1.52L4.42 4.15C3.68 3.88 3 4.45 3 5.27zm13.1 6.73L5 16.27V7.73l11.1 4.27z" />
                </svg>
                <div className="download-badge-text">
                  <span>Get it on</span>
                  <span>Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Floating Phone Mockup (Hides on Mobile via CSS) */}
          <div className="hero-graphics-content animate-float">
            <div className="circle-glow-bg"></div>
            <div className="phone-mockup-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen-content">
                <div className="mockup-header">
                  <span className="mockup-logo">{t.appName}</span>
                  <span className="mockup-status-dot"></span>
                </div>

                <div className="mockup-map">
                  <div className="mockup-map-line"></div>
                  <div className="mockup-route-line"></div>
                  <div className="mockup-pin-restaurant"></div>
                  <div className="mockup-pin-customer"></div>
                  <div className="mockup-driver-icon">🛵</div>
                </div>

                <div className="mockup-card">
                  <div className="mockup-item-row">
                    <div className="mockup-circle">📍</div>
                    <div className="mockup-line-group">
                      <div className="mockup-line-bold" style={{ width: "80%" }}></div>
                      <div className="mockup-line-light" style={{ width: "50%" }}></div>
                    </div>
                    <span className="mockup-status-pill">{t.mockupStatus}</span>
                  </div>
                </div>

                <div className="mockup-footer">
                  <span>{t.capitalLocation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section id="partners-section" className="section-wrapper" style={{ borderTop: "1px solid var(--glass-border)" }}>
        <div className="section-header-center scroll-reveal">
          <span className="section-subtitle">{t.partnersSubtitle}</span>
          <h2 className="section-title">{t.partnersTitle}</h2>
          <p className="section-desc">{t.partnersDesc}</p>
        </div>

        <div className="partners-grid" style={{ direction: isAr ? "rtl" : "ltr" }}>
          {partners.map((partner, index) => (
            <article className={`partner-card scroll-reveal-scale delay-${(index % 4) * 100}`} key={partner.id}>
              <div className="partner-cover">
                {partner.coverImageUrl ? (
                  <img src={partner.coverImageUrl} alt={isAr ? partner.nameAr : partner.name} className="partner-cover-img" loading="lazy" />
                ) : (
                  <div className="partner-cover-img" style={{ background: "linear-gradient(135deg, #2e303b 0%, #151821 100%)" }} />
                )}
                <div className={`partner-logo-container ${isAr ? "rtl-pos" : ""}`}>
                  <img src={partner.logoUrl || "/favicon.ico"} alt={`${partner.name} logo`} className="partner-logo-img" loading="lazy" />
                </div>
              </div>

              <div className="partner-info-box">
                <span className="partner-type-tag">
                  {partner.vendorType === "restaurant" && (isAr ? "مطعم" : "Restaurant")}
                  {partner.vendorType === "supermarket" && (isAr ? "سوبرماركت" : "Supermarket")}
                  {partner.vendorType === "homeFurnishing" && (isAr ? "أثاث منزلي" : "Home Furnishing")}
                  {partner.vendorType !== "restaurant" && partner.vendorType !== "supermarket" && partner.vendorType !== "homeFurnishing" && (isAr ? "متجر شريك" : "Partner Store")}
                </span>
                <h3 className="partner-name">{isAr ? partner.nameAr : partner.name}</h3>
                <p className="section-desc" style={{ display: "none" }}>{partner.description}</p>
                <div className="partner-details-row">
                  <div className="partner-rating">⭐ <span>{partner.rating.toFixed(1)}</span> <span className="partner-rating-count">({partner.ratingCount})</span></div>
                </div>
                <div className="partner-address">
                  <svg viewBox="0 0 24 24" strokeWidth="2" style={{ width: "14px", height: "14px", fill: "none", stroke: "var(--primary)" }}><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>{isAr ? (partner.addressAr || partner.address) : (partner.address || partner.addressAr)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CORE FEATURES SECTION */}
      <section id="features-section" className="section-wrapper" style={{ borderTop: "1px solid var(--glass-border)" }}>
        <div className="section-header-center scroll-reveal">
          <span className="section-subtitle">{t.featuresSubtitle}</span>
          <h2 className="section-title">{t.featuresTitle}</h2>
          <p className="section-desc">{t.featuresDesc}</p>
        </div>

        <div className="features-grid" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <div className="feature-card scroll-reveal delay-100">
            <div className="feature-icon-wrapper">🚀</div>
            <h3 className="feature-title">{t.feature1Title}</h3>
            <p className="feature-desc">{t.feature1Desc}</p>
          </div>
          <div className="feature-card scroll-reveal delay-200">
            <div className="feature-icon-wrapper">🗺️</div>
            <h3 className="feature-title">{t.feature2Title}</h3>
            <p className="feature-desc">{t.feature2Desc}</p>
          </div>
          <div className="feature-card scroll-reveal delay-300">
            <div className="feature-icon-wrapper">📞</div>
            <h3 className="feature-title">{t.feature3Title}</h3>
            <p className="feature-desc">{t.feature3Desc}</p>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES & BLOG SECTION PREVIEW */}
      <section className="section-wrapper" style={{ borderTop: "1px solid var(--glass-border)" }}>
        <div className="section-header-center scroll-reveal">
          <span className="section-subtitle">{t.latestBlogSubtitle}</span>
          <h2 className="section-title">{t.latestBlogTitle}</h2>
          <p className="section-desc">{t.latestBlogDesc}</p>
        </div>

        <div className="blog-grid" style={{ direction: isAr ? "rtl" : "ltr" }}>
          {latestArticles.map((article, index) => (
            <Link href={`/articles/${article.id}`} className={`blog-card scroll-reveal-scale delay-${(index % 3) * 100}`} key={article.id}>
              <span className="blog-card-category">
                {article.category === "customers" && t.tabCustomers}
                {article.category === "drivers" && (isAr ? "كباتن" : "Captains")}
                {article.category === "vendors" && (isAr ? "تجار" : "Vendors")}
              </span>
              <h3 className="blog-card-title" style={{ fontSize: "1.15rem" }}>
                {isAr ? article.titleAr : article.titleEn}
              </h3>
              <p className="blog-card-summary" style={{ fontSize: "0.85rem", height: "4.8rem", overflow: "hidden" }}>
                {isAr ? article.summaryAr : article.summaryEn}
              </p>
              <div className="blog-card-meta" style={{ fontSize: "0.75rem" }}>
                <span>📅 {article.date}</span>
                <span>⏱️ {article.readTime} {t.readTimeText}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="scroll-reveal" style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href="/articles" className="btn-secondary">
            {t.viewAllBlog}
          </Link>
        </div>
      </section>

      {/* DOWNLOAD / PROMOTIONAL SECTION */}
      <section id="download-section" className="section-wrapper" style={{ borderTop: "1px solid var(--glass-border)", paddingBottom: "2rem" }}>
        <div className="cta-form-split scroll-reveal-scale" style={{ background: "linear-gradient(135deg, rgba(255, 106, 0, 0.1) 0%, rgba(255, 133, 51, 0.02) 100%), var(--dark-surface)" }}>
          <div className="form-info-side">
            <h2 className="form-info-title">{isAr ? "ابدأ تجربة دليفري استثنائية اليوم" : "Experience Exceptional Delivery Today"}</h2>
            <p className="form-info-desc" style={{ marginBottom: "1.5rem" }}>
              {isAr
                ? "حمل تطبيق Z-SPEED للعملاء، واختر ما ترغب به من طعام أو مستلزمات وسنقوم بتوصيله إليك بأمان تام وسرعة لا تقارن في العاصمة الإدارية الجديدة."
                : "Download Z-SPEED app, choose your food or grocery items, and we'll deliver it to you with unmatched safety and speed in the New Administrative Capital."}
            </p>
            <div className="download-badge-group" style={{ justifyContent: "flex-start", marginTop: "0" }}>
              <a href="https://apps.apple.com/us/app/zspeed/id6761904689?l=ar" target="_blank" rel="noopener noreferrer" className="download-badge-btn">
                <svg viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C3.79 16.32 3.12 9.07 7.02 8.78c1.39.1 2.3.8 3.11.78.8-.02 2.1-.9 3.86-.73 1.34.06 2.37.58 2.99 1.48-2.83 1.7-2.38 5.48.51 6.64-.78 1.96-1.57 3.96-3.44 5.33M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.2 2.5-1.99 4.38-3.74 4.25" />
                </svg>
                <div className="download-badge-text">
                  <span>Download on the</span>
                  <span>App Store</span>
                </div>
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.zspeed.app&hl=ar" target="_blank" rel="noopener noreferrer" className="download-badge-btn">
                <svg viewBox="0 0 24 24">
                  <path d="M3 5.27v13.46c0 .82.68 1.39 1.42 1.12l14.14-6.73c.64-.3.64-1.22 0-1.52L4.42 4.15C3.68 3.88 3 4.45 3 5.27zm13.1 6.73L5 16.27V7.73l11.1 4.27z" />
                </svg>
                <div className="download-badge-text">
                  <span>Get it on</span>
                  <span>Google Play</span>
                </div>
              </a>
            </div>
          </div>
          <div className="form-card-side" style={{ background: "transparent", border: "none", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ fontSize: "6rem", animation: "float 4s ease-in-out infinite" }}>📦🚀</div>
          </div>
        </div>
      </section>

      {/* FOOTER AREA */}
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
            <h4 className="footer-links-title">{t.footerColLinks}</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item"><Link href="/">{t.footerLinkHome}</Link></li>
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); document.getElementById("partners-section")?.scrollIntoView(); }}>{t.footerLinkPartners}</a></li>
              <li className="footer-link-item"><Link href="/articles">{t.blogLink}</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-links-title">{t.footerColApps}</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item"><a href="#download-section">{t.footerAppCustomer}</a></li>
              <li className="footer-link-item"><a href="https://play.google.com/store/apps/details?id=com.zspeed.app&hl=ar" target="_blank" rel="noopener noreferrer">{t.footerAppDriver}</a></li>
              <li className="footer-link-item"><Link href="/vendors">{t.footerAppDashboard}</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <div className="footer-copyright">{t.footerRights}</div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>📍 <span>{t.footerLocation}</span></div>
        </div>
      </footer>
    </div>
  );
}
