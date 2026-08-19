/**
 * Professional Accountant Portfolio Website - Vanilla JavaScript Architecture
 */

// Centralized Portfolio Data (Maintainable and Easy to Customize)
const portfolioData = {
    personal: {
        name: "محمود مرسي محمد",
        nameEn: "Mahmoud Morsy Mohammed",
        title: "محاسب متخصص | محاسبة وإدارة نظام أودو (ERP)",
        titleEn: "Accountant | Accounting & ERP Specialist",
        location: "الرياض، المملكة العربية السعودية",
        locationEn: "Riyadh, Saudi Arabia",
        phone: "+966596014579",
        email: "mahmuodmorsy18@gmail.com",
        whatsapp: "+201128019971",
        linkedin:
            "https://www.linkedin.com/in/mahmuod-morsy?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    },

    experience: [
        {
            position: "محاسب",
            positionEn: "Accountant",
            company: "شركة كاربيتشر للأثاث",
            companyEn: "Carpiture Furniture Company",
            location: "الرياض، المملكة العربية السعودية",
            locationEn: "Riyadh, Saudi Arabia",
            startDate: "09-2024",
            endDate: "حتى الآن",
            endDateEn: "Present",
            responsibilities: [
                "العمليات المحاسبية",
                "نظام أودو ERP",
                "إعداد التقارير المالية",
                "إدارة المخزون",
                "المبيعات والمشتريات",
                "الخزينة",
                "البنوك",
                "حسابات العملاء",
                "حسابات الموردين",
                "الإقرارات الضريبية والزكوية",
                "التسويات المالية",
            ],
            responsibilitiesEn: [
                "Accounting Operations",
                "Odoo ERP System",
                "Financial Reporting",
                "Inventory Management",
                "Sales & Purchasing",
                "Treasury",
                "Banking",
                "Accounts Receivable",
                "Accounts Payable",
                "Tax & Zakat Declarations",
                "Financial Reconciliations",
            ],
        },
    ],

    skills: [
        {
            categoryEn: "Accounting Skills",
            categoryAr: "المهارات المحاسبية",
            icon: "fa-calculator",
            items: [
                "التقارير المالية",
                "دفتر الأستاذ العام",
                "حسابات العملاء",
                "حسابات الموردين",
                "ميزان المراجعة",
                "قائمة الدخل",
                "التسويات البنكية",
                "مراكز التكلفة",
                "دليل الحسابات",
            ],
            itemsEn: [
                "Financial Reporting",
                "General Ledger",
                "Accounts Receivable",
                "Accounts Payable",
                "Trial Balance",
                "Income Statement",
                "Bank Reconciliations",
                "Cost Centers",
                "Chart of Accounts",
            ],
        },
        {
            categoryEn: "ERP & Technology",
            categoryAr: "الأنظمة والتقنية",
            icon: "fa-laptop-code",
            items: [
                "نظام أودو ERP",
                "مايكروسوفت إكسل",
                "مايكروسوفت أوفيس",
                "أنظمة المحاسبة الرقمية",
            ],
            itemsEn: [
                "Odoo ERP",
                "Microsoft Excel",
                "Microsoft Office",
                "Digital Accounting Systems",
            ],
        },
        {
            categoryEn: "Operations",
            categoryAr: "العمليات",
            icon: "fa-boxes-stacked",
            items: [
                "إدارة المخزون",
                "المبيعات",
                "المشتريات",
                "الخزينة",
                "حسابات العملاء",
                "حسابات الموردين",
            ],
            itemsEn: [
                "Inventory Management",
                "Sales",
                "Purchasing",
                "Treasury",
                "Accounts Receivable",
                "Accounts Payable",
            ],
        },
    ],

    platforms: [
        {
            nameEn: "Muqeem",
            nameAr: "مقيم",
            icon: "fa-id-card",
            descEn: "Iqama & Resident Management",
            descAr: "إدارة الإقامات والخدمات",
        },
        {
            nameEn: "Mudad",
            nameAr: "مدد",
            icon: "fa-file-invoice-dollar",
            descEn: "Wages Protection System",
            descAr: "نظام حماية الأجور",
        },
        {
            nameEn: "Qiwa",
            nameAr: "قوى",
            icon: "fa-handshake",
            descEn: "Labor & Contract Platform",
            descAr: "منصة قوى لقطاع العمل",
        },
        {
            nameEn: "Chamber of Commerce",
            nameAr: "الغرفة التجارية",
            icon: "fa-building-columns",
            descEn: "Commercial Membership & Attestations",
            descAr: "العضويات والتصديقات التجارية",
        },
        {
            nameEn: "GOSI",
            nameAr: "التأمينات الاجتماعية",
            icon: "fa-shield-halved",
            descEn: "Social Insurance Management",
            descAr: "إدارة التأمينات الاجتماعية",
        },
        {
            nameEn: "ZATCA",
            nameAr: "هيئة الزكاة والضريبة والجمارك",
            icon: "fa-landmark",
            descEn: "Tax, VAT & Zakat Compliance",
            descAr: "الزكاة والضريبة والجمارك",
        },
    ],

    services: [
        {
            titleEn: "Accounting Operations",
            titleAr: "العمليات المحاسبية",
            descEn:
                "Professional accounting transaction management and financial record maintenance.",
            descAr: "إدارة المعاملات المحاسبية الاحترافية وصيانة السجلات المالية.",
            icon: "fa-book",
        },
        {
            titleEn: "Financial Reporting",
            titleAr: "التقارير المالية",
            descEn:
                "Preparation and organization of financial and accounting reports.",
            descAr: "إعداد وتنظيم التقارير المالية والمحاسبية بدقة عالية.",
            icon: "fa-chart-pie",
        },
        {
            titleEn: "Odoo ERP",
            titleAr: "نظام أودو (Odoo ERP)",
            descEn: "Accounting and operational management using Odoo ERP.",
            descAr: "إدارة العمليات المحاسبية والتشغيلية باستخدام نظام أودو.",
            icon: "fa-server",
        },
        {
            titleEn: "Excel Reporting",
            titleAr: "تقارير إكسل المتقدمة",
            descEn:
                "Professional financial data organization and reporting using Microsoft Excel.",
            descAr:
                "تنظيم وإعداد التقارير والبيانات المالية المتقدمة عبر برمجية إكسل.",
            icon: "fa-file-excel",
        },
        {
            titleEn: "Inventory & Cost Management",
            titleAr: "إدارة المخزون والتكاليف",
            descEn: "Inventory monitoring and cost-related accounting operations.",
            descAr:
                "مراقبة المخزون وإجراء العمليات المحاسبية المرتبطة بمراكز التكلفة.",
            icon: "fa-warehouse",
        },
        {
            titleEn: "Sales & Purchasing",
            titleAr: "المبيعات والمشتريات",
            descEn: "Accounting follow-up for sales and purchasing transactions.",
            descAr: "المتابعة المحاسبية لحركة المبيعات وأوامر الشراء.",
            icon: "fa-cart-shopping",
        },
        {
            titleEn: "Accounts Receivable & Payable",
            titleAr: "حسابات العملاء والموردين",
            descEn: "Customer and supplier account monitoring and reconciliation.",
            descAr: "متابعة وتسوية حسابات العملاء والموردين بانتظام.",
            icon: "fa-users",
        },
        {
            titleEn: "Tax & Zakat Support",
            titleAr: "دعم الزكاة والضرائب",
            descEn: "Support with tax and Zakat declarations and related procedures.",
            descAr:
                "المساعدة في إعداد الإقرارات الضريبية والزكوية والإجراءات ذات الصلة.",
            icon: "fa-percent",
        },
    ],

    education: {
        degreeEn: "Bachelor of Commerce",
        degreeAr: "بكالوريوس التجارة",
        majorEn: "Accounting Department",
        majorAr: "قسم المحاسبة",
        universityEn: "Beni-Suef University",
        universityAr: "جامعة بنى سويف",
        gradeEn: "Very Good",
        gradeAr: "جيد جدًا",
        year: "2022",
    },

    languages: [
        {
            nameEn: "Arabic",
            nameAr: "اللغة العربية",
            levelEn: "Native",
            levelAr: "اللغة الأم",
        },
        {
            nameEn: "English",
            nameAr: "اللغة الإنجليزية",
            levelEn: "Upper-Intermediate (B2)",
            levelAr: "متوسط-عالي (B2)",
        },
    ],
};

// Centralized Translation Dictionary
const translations = {
    en: {
        navLogo: portfolioData.personal.nameEn,
        navHome: "Home",
        navAbout: "About",
        navExperience: "Experience",
        navSkills: "Skills",
        navPlatforms: "Platforms",
        navServices: "Services",
        navContact: "Contact",
        heroSubtitle: "Hello, I'm",
        heroTitle: portfolioData.personal.nameEn,
        heroRole: portfolioData.personal.titleEn,
        heroDesc:
            "Accounting professional with experience in financial reporting, Odoo ERP, Microsoft Excel, inventory, sales, purchasing, treasury, banking, and Saudi government platforms.",
        btnContact: "Contact Me",
        btnDownloadEn: "Download CV (EN)",
        btnDownloadAr: "Download CV (AR)",
        aboutTitle: "About Me",
        aboutText:
            "Accounting professional with extensive expertise in full-cycle general accounting, precision financial statement compilation, and modern ERP infrastructure (Odoo). Dedicated to maintaining accurate fiscal records, ensuring total statutory alignment with Saudi regulations, and delivering optimized operational workflows.",
        cardExpTitle: "Experience",
        cardSpecTitle: "Specialization",
        cardSpecDesc: "Accounting",
        cardErpTitle: "ERP System",
        cardLocTitle: "Location",
        expTitle: "Professional Experience",
        skillsTitle: "Skills & Competencies",
        platformsTitle: "Saudi Government & Business Platforms",
        platformsSubtitleDesc:
            "Experience working with Saudi government and business platforms and supporting related administrative, accounting, tax, and operational procedures.",
        servicesTitle: "Professional Services",
        eduTitle: "Education",
        certTitle: "Certifications",
        langTitle: "Languages",
        contactTitle: "Get In Touch",
        contactInfoHeading: "Contact Information",
        contactInfoDesc:
            "Feel free to reach out through any of the channels below or fill out the form.",
        formNameLabel: "Name",
        formEmailLabel: "Email",
        formSubjectLabel: "Subject",
        formMessageLabel: "Message",
        formNamePlaceholder: "Enter your name",
        formEmailPlaceholder: "Enter your email",
        formSubjectPlaceholder: "Enter subject",
        formMessagePlaceholder: "Enter your message",
        formSubmitBtn: "Send Message",
        formSendingBtn: "Sending...",
        formSuccessText: "Message sent successfully!",
        nameRequired: "Name is required.",
        emailRequired: "Email is required.",
        emailInvalid: "Please enter a valid email address.",
        subjectRequired: "Subject is required.",
        messageRequired: "Message is required.",
        generalError: "Something went wrong! Please try again.",
        networkError: "An error occurred. Please check your internet connection.",
        footerSubtitle: portfolioData.personal.titleEn,
        footerRights: "All Rights Reserved.",
    },
    ar: {
        navLogo: portfolioData.personal.name,
        navHome: "الرئيسية",
        navAbout: "نبذة عني",
        navExperience: "الخبرة",
        navSkills: "المهارات",
        navPlatforms: "المنصات",
        navServices: "الخدمات",
        navContact: "تواصل معي",
        heroSubtitle: "مرحباً، أنا",
        heroTitle: portfolioData.personal.name,
        heroRole: portfolioData.personal.title,
        heroDesc:
            "محاسب محترف لدي خبرة في التقارير المالية، ونظام أودو (Odoo ERP)، وبرمجية إكسل، والمخزون، والمبيعات، والمشتريات، والخزينة، والبنوك، والمنصات الحكومية السعودية.",
        btnContact: "تواصل معي",
        btnDownloadEn: "تحميل السيرة (EN)",
        btnDownloadAr: "تحميل السيرة (AR)",
        aboutTitle: "نبذة عني",
        aboutText:
            "محاسب محترف أمتلك خبرة واسعة في إدارة الدورات المحاسبية المتكاملة، وإعداد القوائم المالية بدقة عالية، وتوظيف الأنظمة السحابية المتقدمة (Odoo ERP). ألتزم بالحفاظ على دقة السجلات المالية والامتثال التام للأنظمة واللوائح المعمول بها.",
        cardExpTitle: "الخبرة",
        cardSpecTitle: "التخصص",
        cardSpecDesc: "محاسبة",
        cardErpTitle: "نظام ERP",
        cardLocTitle: "الموقع",
        expTitle: "الخبرات المهنية",
        skillsTitle: "المهارات والقدرات",
        platformsTitle: "المنصات الحكومية والتجارية السعودية",
        platformsSubtitleDesc:
            "خبرة في التعامل مع المنصات الحكومية والتجارية في المملكة العربية السعودية ودعم الإجراءات الإدارية والمحاسبية والضريبية والتشغيلية ذات الصلة.",
        servicesTitle: "الخدمات المهنية",
        eduTitle: "التعليم",
        certTitle: "الشهادات المهنية",
        langTitle: "اللغات",
        contactTitle: "تواصل معي",
        contactInfoHeading: "معلومات التواصل",
        contactInfoDesc:
            "يسعدني تواصلكم معي عبر قنوات الاتصال الموضحة أدناه أو عبر تعبئة النموذج.",
        formNameLabel: "الاسم",
        formEmailLabel: "البريد الإلكتروني",
        formSubjectLabel: "الموضوع",
        formMessageLabel: "الرسالة",
        formNamePlaceholder: "أدخل اسمك الكامل",
        formEmailPlaceholder: "أدخل بريدك الإلكتروني",
        formSubjectPlaceholder: "أدخل موضوع الرسالة",
        formMessagePlaceholder: "اكتب رسالتك هنا...",
        formSubmitBtn: "إرسال الرسالة",
        formSendingBtn: "جاري الإرسال...",
        formSuccessText: "تم إرسال الرسالة بنجاح!",
        nameRequired: "الاسم مطلوب.",
        emailRequired: "البريد الإلكتروني مطلوب.",
        emailInvalid: "الرجاء إدخال بريد إلكتروني صحيح.",
        subjectRequired: "الموضوع مطلوب.",
        messageRequired: "الرسالة مطلوبة.",
        generalError: "حدث خطأ ما! يرجى المحاولة مرة أخرى.",
        networkError: "حدث خطأ في الاتصال. يرجى التحقق من اتصالك بالإنترنت.",
        footerSubtitle: portfolioData.personal.title,
        footerRights: "جميع الحقوق محفوظة.",
    },
};

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    initMobileNav();
    renderExperience();
    renderSkills();
    renderPlatforms();
    renderServices();
    renderEducationAndCertifications();
    renderLanguages();
    initContactForm();
    initScrollAnimations();
    initBackToTop();
});

// ==========================================================================
// Theme Management (Dark / Light)
// ==========================================================================
function initTheme() {
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("portfolio_theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const currentTheme = savedTheme ? savedTheme : (systemPrefersDark ? "dark" : "light");
    setTheme(currentTheme);

    themeToggle.addEventListener("click", () => {
        const activeTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = activeTheme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        localStorage.setItem("portfolio_theme", newTheme);
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const themeIcon = document.getElementById("themeIcon");
    if (themeIcon) {
        themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
}

// ==========================================================================
// Language Management & RTL/LTR
// ==========================================================================
function initLanguage() {
    const langToggle = document.getElementById("langToggle");
    const savedLang = localStorage.getItem("portfolio_lang") || "en";

    setLanguage(savedLang);

    langToggle.addEventListener("click", () => {
        const currentLang = document.documentElement.getAttribute("lang") || "en";
        const newLang = currentLang === "en" ? "ar" : "en";
        setLanguage(newLang);
        localStorage.setItem("portfolio_lang", newLang);

        // Re-render dynamic lists to reflect language switch
        renderExperience();
        renderSkills();
        renderPlatforms();
        renderServices();
        renderEducationAndCertifications();
        renderLanguages();
    });
}

function setLanguage(lang) {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    const langText = document.getElementById("langText");
    if (langText) {
        langText.textContent = lang === "en" ? "AR" : "EN";
    }

    // Update static translated elements (includes About Section via data-translate)
    const translationDict = translations[lang];
    document.querySelectorAll("[data-translate]").forEach((el) => {
        const key = el.getAttribute("data-translate");
        if (translationDict[key]) {
            el.textContent = translationDict[key];
        }
    });

    // Update Form Placeholders dynamically using translation dictionary
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    if (nameInput) nameInput.placeholder = translationDict.formNamePlaceholder;
    if (emailInput) emailInput.placeholder = translationDict.formEmailPlaceholder;
    if (subjectInput) subjectInput.placeholder = translationDict.formSubjectPlaceholder;
    if (messageInput) messageInput.placeholder = translationDict.formMessagePlaceholder;

    // Update submit button text if present
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    if (submitBtn && !submitBtn.disabled) {
        submitBtn.textContent = translationDict.formSubmitBtn;
    }
}

// ==========================================================================
// Mobile Navigation
// ==========================================================================
function initMobileNav() {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const icon = hamburger.querySelector("i");
        icon.className = navMenu.classList.contains("active")
            ? "fa-solid fa-xmark"
            : "fa-solid fa-bars";
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            hamburger.querySelector("i").className = "fa-solid fa-bars";
        });
    });

    document.addEventListener("click", (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove("active");
            hamburger.querySelector("i").className = "fa-solid fa-bars";
        }
    });
}

// ==========================================================================
// Experience Rendering
// ==========================================================================
function renderExperience() {
    const container = document.getElementById("timelineContainer");
    if (!container) return;

    const lang = document.documentElement.getAttribute("lang") || "en";
    container.innerHTML = "";

    portfolioData.experience.forEach((job) => {
        const position = lang === "ar" ? job.position : job.positionEn;
        const company = lang === "ar" ? job.company : job.companyEn;
        const location = lang === "ar" ? job.location : job.locationEn;
        const endDate = lang === "ar" ? job.endDate : job.endDateEn;
        const responsibilities =
            lang === "ar" ? job.responsibilities : job.responsibilitiesEn || job.responsibilities;

        let respHTML = responsibilities
            .map((resp) => `<li>${resp}</li>`)
            .join("");

        const item = document.createElement("div");
        item.className = "timeline-item";
        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <div>
                        <h3 class="timeline-title">${position}</h3>
                        <span class="timeline-company">${company}</span>
                    </div>
                    <span class="timeline-date">${job.startDate} – ${endDate}</span>
                </div>
                <div class="timeline-location">
                    <i class="fa-solid fa-location-dot"></i> ${location}
                </div>
                <ul class="responsibilities-list">
                    ${respHTML}
                </ul>
            </div>
        `;
        container.appendChild(item);
    });
}

// ==========================================================================
// Skills Rendering
// ==========================================================================
function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    const lang = document.documentElement.getAttribute("lang") || "en";
    grid.innerHTML = "";

    portfolioData.skills.forEach((group) => {
        const categoryName = lang === "ar" ? group.categoryAr : group.categoryEn;
        const items = lang === "ar" ? group.items : group.itemsEn || group.items;

        let badgesHTML = items
            .map((item) => `<span class="skill-badge">${item}</span>`)
            .join("");

        const card = document.createElement("div");
        card.className = "skill-category-card";
        card.innerHTML = `
            <h3 class="skill-category-title"><i class="fa-solid ${group.icon}"></i> ${categoryName}</h3>
            <div class="skill-badges">
                ${badgesHTML}
            </div>
        `;
        grid.appendChild(card);
    });
}

// ==========================================================================
// Saudi Platforms Rendering
// ==========================================================================
function renderPlatforms() {
    const grid = document.getElementById("platformsGrid");
    if (!grid) return;

    const lang = document.documentElement.getAttribute("lang") || "en";
    grid.innerHTML = "";

    portfolioData.platforms.forEach((platform) => {
        const name = lang === "ar" ? platform.nameAr : platform.nameEn;
        const desc = lang === "ar" ? platform.descAr : platform.descEn;

        const card = document.createElement("div");
        card.className = "platform-card";
        card.innerHTML = `
            <div class="platform-icon"><i class="fa-solid ${platform.icon}"></i></div>
            <div class="platform-info">
                <h3>${name}</h3>
                <span>${desc}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ==========================================================================
// Services Rendering
// ==========================================================================
function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid) return;

    const lang = document.documentElement.getAttribute("lang") || "en";
    grid.innerHTML = "";

    portfolioData.services.forEach((service) => {
        const title = lang === "ar" ? service.titleAr : service.titleEn;
        const desc = lang === "ar" ? service.descAr : service.descEn;

        const card = document.createElement("div");
        card.className = "service-card";
        card.innerHTML = `
            <div class="service-icon"><i class="fa-solid ${service.icon}"></i></div>
            <h3 class="service-title">${title}</h3>
            <p class="service-desc">${desc}</p>
        `;
        grid.appendChild(card);
    });
}

// ==========================================================================
// Education & Certifications Rendering
// ==========================================================================
function renderEducationAndCertifications() {
    const eduCard = document.getElementById("eduCard");
    const lang = document.documentElement.getAttribute("lang") || "en";

    if (eduCard) {
        const edu = portfolioData.education;
        eduCard.innerHTML = `
            <h3 class="edu-degree">${lang === "ar" ? edu.degreeAr : edu.degreeEn}</h3>
            <div class="edu-major">${lang === "ar" ? edu.majorAr : edu.majorEn}</div>
            <div class="edu-university"><i class="fa-solid fa-graduation-cap"></i> ${lang === "ar" ? edu.universityAr : edu.universityEn}</div>
            <div class="edu-meta">
                <div class="edu-meta-item">
                    <span>${lang === "ar" ? "التقدير" : "Grade"}</span>
                    <strong>${lang === "ar" ? edu.gradeAr : edu.gradeEn}</strong>
                </div>
                <div class="edu-meta-item">
                    <span>${lang === "ar" ? "سنة التخرج" : "Graduation Year"}</span>
                    <strong>${edu.year}</strong>
                </div>
            </div>
        `;
    }
}

// ==========================================================================
// Languages Rendering
// ==========================================================================
function renderLanguages() {
    const grid = document.getElementById("languagesGrid");
    if (!grid) return;

    const lang = document.documentElement.getAttribute("lang") || "en";
    grid.innerHTML = "";

    portfolioData.languages.forEach((item) => {
        const name = lang === "ar" ? item.nameAr : item.nameEn;
        const level = lang === "ar" ? item.levelAr : item.levelEn;

        const card = document.createElement("div");
        card.className = "language-card";
        card.innerHTML = `
            <span class="language-name"><i class="fa-solid fa-globe"></i> ${name}</span>
            <span class="language-level">${level}</span>
        `;
        grid.appendChild(card);
    });
}

// ==========================================================================
// Contact Form Validation
// ==========================================================================
function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const lang = document.documentElement.getAttribute("lang") || "en";
        const t = translations[lang];

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        let isValid = true;
        document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

        if (!name.value.trim()) {
            document.getElementById("nameError").textContent = t.nameRequired;
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            document.getElementById("emailError").textContent = t.emailRequired;
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            document.getElementById("emailError").textContent = t.emailInvalid;
            isValid = false;
        }

        if (!subject.value.trim()) {
            document.getElementById("subjectError").textContent = t.subjectRequired;
            isValid = false;
        }

        if (!message.value.trim()) {
            document.getElementById("messageError").textContent = t.messageRequired;
            isValid = false;
        }

        if (isValid) {
            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            const successMsg = document.getElementById("formSuccessMsg");
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.textContent = t.formSendingBtn;
            submitBtn.disabled = true;

            fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: json,
            })
                .then(async (response) => {
                    let jsonResponse = await response.json();
                    if (response.status == 200) {
                        successMsg.textContent = t.formSuccessText;
                        successMsg.style.display = "block";
                        form.reset();
                    } else {
                        console.log(jsonResponse);
                        alert(t.generalError);
                    }
                })
                .catch((error) => {
                    console.log(error);
                    alert(t.networkError);
                })
                .finally(() => {
                    submitBtn.textContent = t.formSubmitBtn;
                    submitBtn.disabled = false;
                    setTimeout(() => {
                        successMsg.style.display = "none";
                    }, 5000);
                });
        }
    });
}

// ==========================================================================
// Scroll Animations & Back To Top
// ==========================================================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll(".section").forEach((section) => {
        section.style.opacity = "0";
        section.style.transform = "translateY(20px)";
        section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(section);
    });

    const styleSheet = document.createElement("style");
    styleSheet.innerHTML = `
        .section.fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleSheet);
}

function initBackToTop() {
    const backToTopBtn = document.getElementById("backToTop");
    if (!backToTopBtn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });
}
