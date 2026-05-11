/* ============================================================
   script.js — Dark mode, Language switcher, Hamburger, AOS
   ============================================================ */

/* ---- Kamus terjemahan ID / EN ---- */
const translations = {
    id: {
        /* Navigasi */
        nav_home:         "Home",
        nav_skills:       "Skills",
        nav_projects:     "Projects",
        nav_certs:        "Certifications",

        /* Home — hero */
        hero_sub:         "Data Science Student @ Universitas Brawijaya",
        hero_cta:         "Jelajahi Karya",

        /* Home — about */
        about_title:      "Tentang Saya",
        about_body:       "Saya adalah mahasiswa Sains Data semester 3 yang sedang menekuni pembelajaran di universitas dalam bidang analisis data dan machine learning. Memiliki pengalaman dalam Python, data visualization, dan statistical analysis. Suka belajar teknologi baru seperti AI serta menyelesaikan masalah kompleks dengan pendekatan data-driven.",
        edu_title:        "Pendidikan",
        hobby_title:      "Hobi",
        hobby_sport:      "Olahraga",

        /* Home — stats */
        stat_cases:       "Study Cases Selesai",
        stat_years:       "Tahun Belajar Data Science",
        stat_cert:        "Sertifikasi Internasional",
        stat_skills:      "Core Skills Dikuasai",

        /* Home — CTA section */
        cta_title:        "Siap Berkolaborasi",
        cta_body:         "Mari berkolaborasi dalam proyek data science",
        cta_btn:          "Hubungi Saya",

        /* Skills */
        skills_title:     "Skills",
        skills_sub:       "Teknologi dan alat yang saya kuasai",
        cat_lang:         "Bahasa Pemrograman",
        cat_ds:           "Data Science & Analytics",
        cat_db:           "Databases",

        /* Projects */
        projects_title:   "Proyek",
        projects_sub:     "Karya dan eksperimen data saya",
        proj_demo:        "Demo",
        proj_github:      "GitHub",
        proj_status:      "Status",

        /* Certifications */
        certs_title:      "Sertifikasi",
        certs_sub:        "Pencapaian dan pengakuan profesional",
        cert_issued:      "Diterbitkan oleh",
        cert_date:        "Tanggal",
        cert_id:          "Credential ID",
        cert_verify:      "Verifikasi",
    },
    en: {
        /* Navigasi */
        nav_home:         "Home",
        nav_skills:       "Skills",
        nav_projects:     "Projects",
        nav_certs:        "Certifications",

        /* Home — hero */
        hero_sub:         "Data Science Student @ Universitas Brawijaya",
        hero_cta:         "Explore My Work",

        /* Home — about */
        about_title:      "About Me",
        about_body:       "I am a 3rd semester Data Science student currently studying data analysis and machine learning at university. I have experience in Python, data visualization, and statistical analysis. I enjoy learning new technologies like AI and solving complex problems with a data-driven approach.",
        edu_title:        "Education",
        hobby_title:      "Hobbies",
        hobby_sport:      "Sports",

        /* Home — stats */
        stat_cases:       "Study Cases Completed",
        stat_years:       "Years Learning Data Science",
        stat_cert:        "International Certification",
        stat_skills:      "Core Skills Mastered",

        /* Home — CTA section */
        cta_title:        "Ready for Work",
        cta_body:         "Let's collaborate on a data science project",
        cta_btn:          "Get In Touch",

        /* Skills */
        skills_title:     "Skills",
        skills_sub:       "Technologies and tools I work with",
        cat_lang:         "Programming Languages",
        cat_ds:           "Data Science & Analytics",
        cat_db:           "Databases",

        /* Projects */
        projects_title:   "Projects",
        projects_sub:     "My data works and experiments",
        proj_demo:        "Demo",
        proj_github:      "GitHub",
        proj_status:      "Status",

        /* Certifications */
        certs_title:      "Certifications",
        certs_sub:        "My professional achievements and recognition",
        cert_issued:      "Issued by",
        cert_date:        "Date",
        cert_id:          "Credential ID",
        cert_verify:      "Verify",
    }
};

/* ---- Terapkan terjemahan ke semua elemen [data-i18n] ---- */
function applyLanguage(lang) {
    const dict = translations[lang] || translations.id;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
            el.textContent = dict[key];
        }
    });
    /* Perbarui label tombol bahasa */
    const label = document.getElementById("langLabel");
    if (label) label.textContent = lang.toUpperCase();
}

/* ---- Language Switcher ---- */
let currentLang = localStorage.getItem("lang") || "id";

function initLangSwitcher() {
    applyLanguage(currentLang);

    const btn = document.getElementById("langToggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
        currentLang = currentLang === "id" ? "en" : "id";
        localStorage.setItem("lang", currentLang);
        applyLanguage(currentLang);
    });
}

/* ---- Dark Mode Toggle ---- */
function initDarkMode() {
    const html       = document.documentElement;
    const btn        = document.getElementById("darkModeToggle");
    const icon       = document.getElementById("darkModeIcon");
    const savedTheme = localStorage.getItem("theme") || "dark";

    html.setAttribute("data-theme", savedTheme);
    updateDarkIcon(savedTheme, icon);

    if (!btn) return;
    btn.addEventListener("click", () => {
        const current = html.getAttribute("data-theme");
        const next    = current === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        updateDarkIcon(next, icon);
    });
}

function updateDarkIcon(theme, icon) {
    if (!icon) return;
    if (theme === "dark") {
        icon.className = "fas fa-moon";
    } else {
        icon.className = "fas fa-sun";
    }
}

/* ---- Hamburger Sidebar (mobile) ---- */
function initHamburger() {
    const hamburger = document.getElementById("hamburger");
    const sidebar   = document.getElementById("navSidebar");
    const overlay   = document.getElementById("navOverlay");
    if (!hamburger) return;

    function openMenu() {
        hamburger.classList.add("open");
        sidebar.classList.add("open");
        overlay.classList.add("visible");
        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        hamburger.classList.remove("open");
        sidebar.classList.remove("open");
        overlay.classList.remove("visible");
        document.body.style.overflow = "";
    }

    hamburger.addEventListener("click", () => {
        hamburger.classList.contains("open") ? closeMenu() : openMenu();
    });

    /* Klik overlay menutup sidebar */
    overlay.addEventListener("click", closeMenu);

    /* Klik link nav juga menutup sidebar di mobile */
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", closeMenu);
    });
}

/* ---- Loading Overlay ---- */
function initLoadingOverlay() {
    const overlay = document.getElementById("loadingOverlay");
    if (!overlay) return;
    /* Sembunyikan setelah semua resource selesai dimuat */
    window.addEventListener("load", () => {
        setTimeout(() => overlay.classList.add("hidden"), 200);
    });
}

/* ---- AOS (Animate On Scroll) ---- */
function initAOS() {
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 700,
            easing: "ease-out-cubic",
            once: true,
            offset: 60
        });
    }
}

/* ---- Jalankan semua inisialisasi saat DOM siap ---- */
document.addEventListener("DOMContentLoaded", () => {
    initLoadingOverlay();
    initDarkMode();
    initLangSwitcher();
    initHamburger();
    initAOS();
});
