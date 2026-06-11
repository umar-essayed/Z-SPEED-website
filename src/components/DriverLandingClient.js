"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function DriverLandingClient({ articles }) {
  const [isAr, setIsAr] = useState(true);

  // Contact Form States
  const [contactForm, setContactForm] = useState({ name: "", contactInfo: "", subject: "driver", message: "" });
  const [contactSuccess, setContactSuccess] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.contactInfo || !contactForm.message) return;
    
    // Simulate backend communication / API call
    setContactSuccess(true);
    setTimeout(() => {
      setContactForm({ name: "", contactInfo: "", subject: "driver", message: "" });
      setContactSuccess(false);
    }, 5000);
  };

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

    driversHeroTitle: isAr
      ? <>كن كابتن مع <span>Z-SPEED</span> وحقق دخل ممتاز</>
      : <>Become a <span>Z-SPEED Captain</span> & Earn Daily</>,
    driversHeroDesc: isAr
      ? "انضم إلى فريق كباتن Z-SPEED في العاصمة الإدارية الجديدة. تمتع بمرونة كاملة في ساعات العمل، دعم فني متواصل، وحوافز يومية وأسبوعية تضمن لك أعلى دخل."
      : "Join the Z-SPEED captains team in the New Capital. Enjoy complete flexibility in working hours, round-the-clock support, and daily/weekly incentives for top earnings.",

    mockupStatus: isAr ? "جاري التوصيل" : "On the Way",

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

    // Roadmap Section
    roadmapTitle: isAr ? "خطوات التقديم والانضمام" : "Application & Onboarding Steps",
    roadmapDesc: isAr 
      ? "كل ما يتعلق بعملية التسجيل والانضمام متاح بالكامل وبشكل ميسر من داخل تطبيق Z-SPEED للشركاء والكباتن:"
      : "All registration and application procedures are managed directly from inside the official Z-SPEED applications:",
    
    step1Title: isAr ? "1. تنزيل التطبيق" : "1. Download the App",
    step1Desc: isAr 
      ? "حمل تطبيق Z-SPEED للشركاء (Vendors) أو المناديب (Drivers) من متجر التطبيقات مجاناً."
      : "Download Z-SPEED for Partners or Drivers app from the App Store / Play Store for free.",
    
    step2Title: isAr ? "2. التقديم ورفع الملفات" : "2. Register & Upload",
    step2Desc: isAr 
      ? "افتح التطبيق، املأ بياناتك الأساسية وارفع المستندات المطلوبة (مثل الرخص للهوية أو المنيو للمتاجر)."
      : "Open the app, enter your basic profile details, and upload the required business or driving documents.",
    
    step3Title: isAr ? "3. المراجعة والقبول" : "3. Review & Verification",
    step3Desc: isAr 
      ? "يقوم فريق المراجعة في إدارة Z-SPEED بدراسة طلبك وتدقيق المستندات وتفعيل حسابك خلال 24 ساعة."
      : "Z-SPEED admin team reviews your application, checks documents, and activates your account within 24 hours.",
    
    step4Title: isAr ? "4. الانطلاق والربح" : "4. Go Live & Earn",
    step4Desc: isAr 
      ? "افتح حسابك، ابدأ في استقبال الطلبات اللوجستية وزيادة أرباحك ومبيعاتك في العاصمة الإدارية."
      : "Log in, start accepting live logistics orders, and immediately scale your earnings in the New Capital.",

    // Contact Form Texts
    contactTitle: isAr ? "تواصل مع فريق الدعم" : "Contact Support Team",
    contactDesc: isAr 
      ? "إذا واجهت أي صعوبة في التقديم أو كان لديك استفسار تجاري، املأ النموذج وسيتصل بك أحد ممثلينا فوراً."
      : "If you encounter any difficulty during onboarding or have a business query, fill in the form to contact us.",
    
    fieldName: isAr ? "الاسم الكامل" : "Full Name",
    fieldContact: isAr ? "رقم الهاتف أو البريد الإلكتروني" : "Phone or Email Address",
    fieldSubject: isAr ? "سبب التواصل" : "Contact Subject",
    fieldMessage: isAr ? "نص الرسالة" : "Your Message",
    btnSubmit: isAr ? "إرسال الرسالة" : "Send Message",
    formSuccess: isAr ? "تم إرسال رسالتك بنجاح! سيقوم فريق الدعم الفني بالتواصل معك قريباً." : "Message sent successfully! Our support team will contact you shortly.",

    // Dropdown Subjects
    subGeneral: isAr ? "استفسار عام" : "General Inquiry",
    subVendor: isAr ? "بوابة الشركاء والتجار" : "Partners & Merchants Portal",
    subDriver: isAr ? "بوابة الكباتن والمناديب" : "Captains & Drivers Portal",
    subSupport: isAr ? "مشكلة تقنية في التطبيق" : "Technical Support Issue",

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
            <Link href="/" className="nav-tab-btn">
              {t.tabCustomers}
            </Link>
            <Link href="/vendors" className="nav-tab-btn">
              {t.tabVendors}
            </Link>
            <Link href="/drivers" className="nav-tab-btn active">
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
            <Link href="/drivers#register-section" className="btn-primary" style={{ padding: "0.5rem 1.2rem", fontSize: "0.85rem" }}>
              {isAr ? "سجل الآن" : "Register Now"}
            </Link>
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

            <h1 className="hero-title">{t.driversHeroTitle}</h1>
            <p className="hero-desc">{t.driversHeroDesc}</p>
            
            <div className="hero-ctas">
              <a href="#register-section" className="btn-primary">
                {isAr ? "خطوات تقديم الكباتن" : "Captain Onboarding"}
              </a>
              <a href="#features-section" className="btn-secondary">
                {isAr ? "الشروط والمزايا" : "Requirements & Perks"}
              </a>
            </div>

            {/* Store download badges for Driver App */}
            <div className="download-badge-group">
              <a href="https://play.google.com/store/apps/details?id=com.zspeed.app&hl=ar" target="_blank" rel="noopener noreferrer" className="download-badge-btn">
                <svg viewBox="0 0 24 24">
                  <path d="M3 5.27v13.46c0 .82.68 1.39 1.42 1.12l14.14-6.73c.64-.3.64-1.22 0-1.52L4.42 4.15C3.68 3.88 3 4.45 3 5.27zm13.1 6.73L5 16.27V7.73l11.1 4.27z" />
                </svg>
                <div className="download-badge-text">
                  <span>Download Driver App</span>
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
                    <div className="mockup-circle">👤</div>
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

      {/* STEPS ROADMAP & SUPPORT CONTACT SECTION FOR DRIVERS */}
      <section id="register-section" className="section-wrapper" style={{ borderTop: "1px solid var(--glass-border)" }}>
        <div className={`cta-form-split ${isAr ? "rtl-dir" : "ltr-dir"} scroll-reveal-scale`}>
          
          {/* Left Steps RoadMap */}
          <div className="form-info-side">
            <h2 className="form-info-title scroll-reveal">{t.roadmapTitle}</h2>
            <p className="form-info-desc scroll-reveal">{t.roadmapDesc}</p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.8rem", marginTop: "1rem" }}>
              <div className="scroll-reveal-left delay-100" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ 
                  background: "rgba(255, 106, 0, 0.12)", 
                  border: "1px solid var(--primary)", 
                  color: "var(--white)",
                  fontWeight: "900", 
                  width: "36px", 
                  height: "36px", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  flexShrink: 0
                }}>1</div>
                <div>
                  <h4 style={{ color: "var(--white)", fontWeight: "800", fontSize: "1.05rem", marginBottom: "0.25rem" }}>{t.step1Title}</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: "1.5" }}>{t.step1Desc}</p>
                </div>
              </div>

              <div className="scroll-reveal-left delay-200" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ 
                  background: "rgba(255, 106, 0, 0.12)", 
                  border: "1px solid var(--primary)", 
                  color: "var(--white)",
                  fontWeight: "900", 
                  width: "36px", 
                  height: "36px", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  flexShrink: 0
                }}>2</div>
                <div>
                  <h4 style={{ color: "var(--white)", fontWeight: "800", fontSize: "1.05rem", marginBottom: "0.25rem" }}>{t.step2Title}</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: "1.5" }}>{t.step2Desc}</p>
                </div>
              </div>

              <div className="scroll-reveal-left delay-300" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ 
                  background: "rgba(255, 106, 0, 0.12)", 
                  border: "1px solid var(--primary)", 
                  color: "var(--white)",
                  fontWeight: "900", 
                  width: "36px", 
                  height: "36px", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  flexShrink: 0
                }}>3</div>
                <div>
                  <h4 style={{ color: "var(--white)", fontWeight: "800", fontSize: "1.05rem", marginBottom: "0.25rem" }}>{t.step3Title}</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: "1.5" }}>{t.step3Desc}</p>
                </div>
              </div>

              <div className="scroll-reveal-left delay-400" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div style={{ 
                  background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)", 
                  color: "var(--white)",
                  fontWeight: "900", 
                  width: "36px", 
                  height: "36px", 
                  borderRadius: "50%", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  boxShadow: "0 0 10px rgba(255, 106, 0, 0.4)",
                  flexShrink: 0
                }}>4</div>
                <div>
                  <h4 style={{ color: "var(--white)", fontWeight: "800", fontSize: "1.05rem", marginBottom: "0.25rem" }}>{t.step4Title}</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: "1.5" }}>{t.step4Desc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Support Form */}
          <div className="form-card-side scroll-reveal-right delay-200">
            <h3 style={{ color: "var(--white)", fontWeight: "900", fontSize: "1.3rem", marginBottom: "0.5rem" }}>{t.contactTitle}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.5rem", lineHeight: "1.5" }}>{t.contactDesc}</p>
            
            {contactSuccess ? (
              <div className="form-success-alert">
                🎉 {t.formSuccess}
              </div>
            ) : (
              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label">{t.fieldName}</label>
                  <input 
                    type="text" 
                    required
                    className="form-input" 
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder={isAr ? "الاسم الكريم" : "Your Name"}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">{t.fieldContact}</label>
                  <input 
                    type="text" 
                    required
                    className="form-input" 
                    value={contactForm.contactInfo}
                    onChange={(e) => setContactForm({ ...contactForm, contactInfo: e.target.value })}
                    placeholder={isAr ? "مثال: 01xxxxxxxxx أو email@domain.com" : "e.g. Phone or email"}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t.fieldSubject}</label>
                  <select 
                    className="form-input"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    style={{ appearance: "none", cursor: "pointer" }}
                  >
                    <option value="driver">{t.subDriver}</option>
                    <option value="general">{t.subGeneral}</option>
                    <option value="support">{t.subSupport}</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t.fieldMessage}</label>
                  <textarea 
                    required
                    className="form-input" 
                    rows="4"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder={isAr ? "اكتب استفسارك أو تفاصيل رغبتك بالانضمام كابتن هنا..." : "Type your inquiry or details for joining as a driver..."}
                    style={{ resize: "none" }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
                  {t.btnSubmit}
                </button>
              </form>
            )}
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
              <li className="footer-link-item"><Link href="/#partners-section">{t.footerLinkPartners}</Link></li>
              <li className="footer-link-item"><Link href="/articles">{t.blogLink}</Link></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-links-title">{t.footerColApps}</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item"><Link href="/#download-section">{t.footerAppCustomer}</Link></li>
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
