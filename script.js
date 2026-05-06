document.addEventListener('DOMContentLoaded', () => {
    const hamBtn = document.getElementById('hamburger-btn');
    const settings = document.getElementById('settings-menu');
    const langSelect = document.getElementById('lang-switcher');
    const themeBtn = document.getElementById('theme-btn');
    const dynamicTxtEl = document.getElementById('dynamic-text');

    // 1. استعادة الإعدادات (اللغة، الثيم، والزووم)
    let currentLang = localStorage.getItem('lang') || 'ar';
    let currentTheme = localStorage.getItem('theme') || 'light';
    let zoomLevel = parseFloat(localStorage.getItem('site-zoom')) || 1;

    // تطبيق الثيم واللغة فوراً
    if (currentTheme === 'dark') document.body.classList.add('dark-theme');
    langSelect.value = currentLang;
    document.documentElement.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';

    // وظيفة تطبيق الزووم مع حفظ القيمة
    function applyZoom() {
        document.body.style.zoom = zoomLevel; // للمتصفحات الحديثة
        document.body.style.transform = `scale(${zoomLevel})`; // كبديل للمتصفحات الأخرى
        document.body.style.transformOrigin = "top center";
        localStorage.setItem('site-zoom', zoomLevel);
    }
    applyZoom();

    // 2. القاموس الشامل لجميع صفحات الموقع
    const dict = {
        ar: {
            nav_home: "الرئيسية", nav_about: "عن الشركة", nav_projects: "المشاريع", nav_certs: "الشهادات",
            company_name: "القيصر العربي للمقاولات",
            dark_mode: "الوضع الداكن", lang_label: "اللغة", zoom_label: "الزووم", theme_btn: "تبديل",
            slogan: "رؤيتنا هي التميز في عالم البناء",
            intro_heading: "تعريف عن الشركة",
            intro_body: "نحن نعمل بمهنية واحترافية لضمان تقديم أعلى المعايير الهندسية والمقاولاتية. القيصر العربي للمقاولات، نضع الجودة والسلامة في صميم عملنا لنبني مستقبلاً واعداً.",
            about_title: "عن الشركة",
            who_we_are_text: "نحن في القيصر العربي للمقاولات، نبني للمستقبل بأيادٍ خبيرة ورؤية هندسية متطورة.",
            vision_title: "رؤيتنا",
            vision_text: "أن نكون الشركة الرائدة في قطاع المقاولات والإنشاءات على مستوى المملكة، من خلال تقديم حلول مبتكرة وجودة لا تضاهى.",
            mission_title: "رسالتنا",
            mission_text: "الالتزام بأعلى معايير السلامة والجودة العالمية، وتحقيق رضا عملائنا عبر تنفيذ المشاريع بدقة واحترافية عالية.",
            goals_title: "أهدافنا",
            goals_text: "تطوير البنية التحتية، تبني التقنيات الحديثة في البناء، وبناء علاقات ثقة طويلة الأمد مع شركائنا وعملائنا.",
            projects_title: "مشاريعنا الإنشائية",
            p1_title: "قطاع النفط والغاز", p1_desc: "تجهيز محطات الوقود ومضخات غيلباركو وأنظمة إدارة المخزون.",
            p2_title: "جامعة الملك عبد الله (KAUST)", p2_desc: "تنفيذ أعمال البنية التحتية والإنشاءات التعليمية المتطورة.",
            p3_title: "العيوني للاستثمار والمقاولات", p3_desc: "مشاريع اللوجستيات، الحاويات المجهزة، وأعمال العزل الحراري.",
            p4_title: "المجمعات الفندقية - مكة", p4_desc: "بناء وتجهيز الأبراج الفندقية في المنطقة المركزية بجوار الحرم.",
            p5_title: "منتزه الدرناسينا - الرياض", p5_desc: "إنشاء الملاعب الرياضية، المسطحات الخضراء ومناطق الترفيه.",
            p6_title: "الأبراج السكنية - جدة", p6_desc: "تنفيذ المجمعات السكنية الحديثة بأعلى معايير الجودة المعمارية.",
            p7_title: "أعمال الحفر والتمهيد", p7_desc: "تسوية الأراضي وتجهيز المواقع الإنشائية الكبرى للمشاريع الحيوية.",
            p8_title: "مدينة الملك عبد الله الرياضية", p8_desc: "المشاركة في تنفيذ أعمال المقاولات لمدينة 'الجوهرة المشعة'.",
            certs_title: "الشهادات والوثائق الرسمية",
            cert_1: "عقد اتفاقية - شركة عبر المملكة",
            cert_2: "شهادة الآيزو ISO 9001:2015",
            cert_3: "أمر شراء وعقود تنفيذية",
            cert_4: "شركاء النجاح والقطاع الحكومي",
            cert_5: "قائمة كبار العملاء والمشاريع",
            cert_6: "مقدمة ورؤية المؤسسة",
            cert_7: "الهيكل التنظيمي للشركة",
            cert_8: "معلومات عامة وبيانات التواصل",
            cert_9: "بيانات المشاريع المنفذة وقيمتها",
            copy_text: "جميع الحقوق محفوظة لشركة القيصر العربي للمقاولات © 2026"
        },
        en: {
            nav_home: "Home", nav_about: "About Us", nav_projects: "Projects", nav_certs: "Certificates",
            company_name: "Arabian Caesar Contracting",
            dark_mode: "Dark Mode", lang_label: "Language", zoom_label: "Zoom", theme_btn: "Switch",
            slogan: "Our vision is excellence in the world of construction",
            intro_heading: "About the Company",
            intro_body: "We work professionally to ensure the highest engineering and contracting standards. Arabian Caesar Contracting puts quality and safety at the core of our work to build a promising future.",
            about_title: "About Us",
            who_we_are_text: "At Arabian Caesar Contracting, we build for the future with expert hands and advanced engineering vision.",
            vision_title: "Our Vision",
            vision_text: "To be the leading company in the contracting and construction sector in the Kingdom, by providing innovative solutions and unmatched quality.",
            mission_title: "Our Mission",
            mission_text: "Commitment to the highest international safety and quality standards, achieving customer satisfaction through high precision and professionalism.",
            goals_title: "Our Goals",
            goals_text: "Infrastructure development, adopting modern construction technologies, and building long-term trust with our partners and clients.",
            projects_title: "Our Construction Projects",
            p1_title: "Oil & Gas Sector", p1_desc: "Fuel station equipment, Gilbarco pumps, and inventory management systems.",
            p2_title: "KAUST University", p2_desc: "Infrastructure and advanced educational facility construction.",
            p3_title: "Al-Ayuni Investment", p3_desc: "Logistics, equipped containers, and thermal insulation works.",
            p4_title: "Hotel Complexes - Makkah", p4_desc: "Building and equipping hotel towers in the central Harram area.",
            p5_title: "Al-Darnassina Park - Riyadh", p5_desc: "Construction of sports fields, green spaces, and recreational areas.",
            p6_title: "Residential Towers - Jeddah", p6_desc: "Execution of modern residential complexes with high architectural standards.",
            p7_title: "Excavation & Leveling", p7_desc: "Land leveling and site preparation for major vital projects.",
            p8_title: "King Abdullah Sport City", p8_desc: "Sub-contracting works for the 'Shining Jewel' stadium city.",
            certs_title: "Certificates & Official Documents",
            cert_1: "Agreement - Pan Kingdom Co.",
            cert_2: "ISO 9001:2015 Certificate",
            cert_3: "Purchase Orders & Executive Contracts",
            cert_4: "Success Partners & Government Sector",
            cert_5: "Major Clients & Projects List",
            cert_6: "Company Introduction & Vision",
            cert_7: "Organizational Structure",
            cert_8: "General Info & Contact Details",
            cert_9: "Executed Projects Data & Value",
            copy_text: "All Rights Reserved for Arabian Caesar Contracting © 2026"
        }
    };

    const texts = { ar: "القيصر العربي للمقاولات", en: "Arabian Caesar Contracting" };
    let charIdx = 0;
    let typeTimeout;

    function typeEffect() {
        if (!dynamicTxtEl) return;
        const fullText = texts[currentLang];
        dynamicTxtEl.innerText = fullText.slice(0, charIdx);
        if (charIdx < fullText.length) {
            charIdx++;
            typeTimeout = setTimeout(typeEffect, 100);
        }
    }

    function updateTexts() {
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.getAttribute('data-key');
            if (dict[currentLang] && dict[currentLang][key]) {
                el.innerText = dict[currentLang][key];
            }
        });
    }

    // تبديل اللغة
    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem('lang', currentLang);
        document.documentElement.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';
        updateTexts();
        clearTimeout(typeTimeout);
        charIdx = 0;
        typeEffect();
    });

    // تبديل الثيم
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
    });

    // أزرار الزووم المحدثة
    const zIn = document.getElementById('z-in');
    const zOut = document.getElementById('z-out');
    
    if(zIn) {
        zIn.addEventListener('click', () => {
            if (zoomLevel < 1.2) { 
                zoomLevel += 0.05;
                applyZoom();
            }
        });
    }
    if(zOut) {
        zOut.addEventListener('click', () => {
            if (zoomLevel > 0.5) { 
                zoomLevel -= 0.05;
                applyZoom();
            }
        });
    }

    // الهامبرغر
    if(hamBtn) {
        hamBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            settings.classList.toggle('active');
        });
    }

    if(settings) {
        settings.addEventListener('click', (e) => e.stopPropagation());
    }

    document.addEventListener('click', () => {
        if(settings) settings.classList.remove('active');
    });

    // التشغيل الأولي (مهم جداً للترجمة عند دخول الصفحة)
    updateTexts();
    typeEffect();
});

// وظائف الصور
function viewImage(imgElement) {
    const viewer = document.getElementById("imgViewer");
    const fullImg = document.getElementById("fullImg");
    if(viewer && fullImg) {
        viewer.style.display = "flex";
        fullImg.src = imgElement.src;
    }
}

function closeViewer() {
    const viewer = document.getElementById("imgViewer");
    if(viewer) viewer.style.display = "none";
}