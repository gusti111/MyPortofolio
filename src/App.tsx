import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Award, BriefcaseBusiness, Check,
  Command, FileText, Github, GraduationCap, Home, Languages, Mail,
  Menu, Moon, Search, Sun, X, Code2, Database, MapPin, Linkedin, Sparkles, Filter, Layers3
} from "lucide-react";
import { experience, profile, projects, skillGroups, type Project } from "./data/portfolio";

type Lang = "id" | "en";
type Theme = "light" | "dark" | "system";

const ProjectPage = lazy(() => import("./pages/SecondaryPages").then((module) => ({ default: module.ProjectPage })));
const ExperiencePage = lazy(() => import("./pages/SecondaryPages").then((module) => ({ default: module.ExperiencePage })));
const EducationPage = lazy(() => import("./pages/SecondaryPages").then((module) => ({ default: module.EducationPage })));
const CertificationsPage = lazy(() => import("./pages/SecondaryPages").then((module) => ({ default: module.CertificationsPage })));
const ResumePage = lazy(() => import("./pages/SecondaryPages").then((module) => ({ default: module.ResumePage })));
const ContactPage = lazy(() => import("./pages/SecondaryPages").then((module) => ({ default: module.ContactPage })));

const copy = {
  id: {
    nav: ["Beranda", "Tentang", "Keahlian", "Proyek", "Pengalaman", "Pendidikan", "Sertifikasi", "Kontak"],
    eyebrow: "PORTOFOLIO PERSONAL",
    heroTitle: "Membangun produk digital yang bermanfaat melalui rekayasa perangkat lunak yang terarah.",
    heroText: "Saya Gusty Faqikh, mahasiswa Teknik Informatika di Politeknik Negeri Pontianak yang mengembangkan aplikasi web dan perangkat lunak melalui proyek akademik maupun mandiri.",
    explore: "Jelajahi Proyek", resume: "Lihat CV", contact: "Hubungi Saya", selected: "PROYEK PILIHAN",
    selectedTitle: "Karya yang menunjukkan proses berpikir dan kemampuan teknis.",
    selectedText: "Pilihan proyek dari pengembangan aplikasi desktop, sistem web, hingga platform digital.",
    viewAll: "Lihat semua proyek", about: "TENTANG SAYA", aboutTitle: "Teknologi adalah ruang untuk belajar, menguji ide, dan menyelesaikan masalah.",
    aboutText: "Saya mempelajari pengembangan perangkat lunak melalui proyek akademik dan eksplorasi mandiri. Ketertarikan utama saya berada pada web development, software engineering, dan pembangunan aplikasi yang mudah digunakan.",
    skills: "KEAHLIAN", skillsTitle: "Teknologi yang saya gunakan dan pelajari.", experience: "PENGALAMAN",
    experienceTitle: "Perjalanan belajar dan kontribusi.", education: "PENDIDIKAN", certifications: "SERTIFIKASI",
    certificationText: "Lihat kredensial dan sertifikasi profesional melalui profil LinkedIn.",
    contactTitle: "Punya ide atau peluang kolaborasi?", contactText: "Terbuka untuk percakapan profesional, kesempatan internship, dan kolaborasi pengembangan produk.",
    sendEmail: "Kirim Email", location: "Pontianak, Kalimantan Barat", footer: "Dibuat dengan perhatian pada detail."
  },
  en: {
    nav: ["Home", "About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"],
    eyebrow: "PERSONAL PORTFOLIO",
    heroTitle: "Building useful digital products through thoughtful engineering.",
    heroText: "I'm Gusty Faqikh, an Informatics Engineering student at Politeknik Negeri Pontianak, developing web and software applications through academic and independent projects.",
    explore: "Explore Projects", resume: "View Resume", contact: "Get in Touch", selected: "SELECTED WORK",
    selectedTitle: "Projects that demonstrate problem-solving and technical practice.",
    selectedText: "Selected work across desktop applications, web systems, and digital platforms.",
    viewAll: "View all projects", about: "ABOUT ME", aboutTitle: "Technology is a space to learn, test ideas, and solve problems.",
    aboutText: "I learn software development through academic projects and independent exploration. My main interests include web development, software engineering, and building usable applications.",
    skills: "SKILLS", skillsTitle: "Technologies I use and continue to learn.", experience: "EXPERIENCE",
    experienceTitle: "A journey of learning and contribution.", education: "EDUCATION", certifications: "CERTIFICATIONS",
    certificationText: "Explore professional credentials and certificates through my LinkedIn profile.",
    contactTitle: "Have an idea or an opportunity to collaborate?", contactText: "Open to professional conversations, internship opportunities, and product development collaborations.",
    sendEmail: "Send Email", location: "Pontianak, West Kalimantan", footer: "Built with attention to detail."
  }
};

function usePortfolioPrefs() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("gf-lang") as Lang) || "id");
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("gf-theme") as Theme) || "system");
  useEffect(() => { localStorage.setItem("gf-lang", lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    localStorage.setItem("gf-theme", theme);
    const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [theme]);
  return { lang, setLang, theme, setTheme, t: copy[lang] };
}

function App() {
  const prefs = usePortfolioPrefs();
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [location.pathname]);
  useEffect(() => {
    const path = location.pathname;
    const project = path.startsWith("/projects/")
      ? projects.find((item) => item.slug === path.split("/").filter(Boolean).pop())
      : undefined;
    const labels: Record<string, { en: string; id: string; descriptionEn: string; descriptionId: string }> = {
      "/": { en: "Home", id: "Beranda", descriptionEn: "Portfolio of Gusty Faqikh, an Informatics Engineering student and software developer.", descriptionId: "Portofolio Gusty Faqikh, mahasiswa Teknik Informatika dan software developer." },
      "/about": { en: "About", id: "Tentang", descriptionEn: "Background, interests, and professional direction of Gusty Faqikh.", descriptionId: "Latar belakang, minat, dan arah profesional Gusty Faqikh." },
      "/skills": { en: "Skills", id: "Keahlian", descriptionEn: "Development technologies and practices used or studied by Gusty Faqikh.", descriptionId: "Teknologi dan praktik pengembangan yang pernah digunakan atau dipelajari Gusty Faqikh." },
      "/projects": { en: "Projects", id: "Proyek", descriptionEn: "Selected software, web, and application development projects by Gusty Faqikh.", descriptionId: "Pilihan proyek software, web, dan pengembangan aplikasi oleh Gusty Faqikh." },
      "/experience": { en: "Experience", id: "Pengalaman", descriptionEn: "Work experience, organizational activities, and contributions.", descriptionId: "Pengalaman kerja, kegiatan organisasi, dan kontribusi." },
      "/education": { en: "Education", id: "Pendidikan", descriptionEn: "Academic background and education details.", descriptionId: "Latar belakang dan informasi pendidikan." },
      "/certifications": { en: "Certifications", id: "Sertifikasi", descriptionEn: "Professional learning and credential sources.", descriptionId: "Pembelajaran profesional dan sumber kredensial." },
      "/resume": { en: "Resume", id: "CV", descriptionEn: "Professional resume and selected development experience.", descriptionId: "CV profesional dan pengalaman pengembangan pilihan." },
      "/contact": { en: "Contact", id: "Kontak", descriptionEn: "Professional contact channels for internship and project discussions.", descriptionId: "Kontak profesional untuk peluang internship dan diskusi proyek." }
    };
    const page = labels[path];
    const title = project
      ? `${project.name} Case Study`
      : page
        ? (prefs.lang === "id" ? page.id : page.en)
        : "Page Not Found";
    const description = project
      ? project.summary
      : page
        ? (prefs.lang === "id" ? page.descriptionId : page.descriptionEn)
        : "The requested page could not be found.";
    document.title = `${title} | Gusty Faqikh`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${title} | Gusty Faqikh`);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:type"]')?.setAttribute("content", project ? "article" : "profile");
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", `${title} | Gusty Faqikh`);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    const canonicalUrl = new URL(location.pathname, window.location.origin).toString();
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
  }, [location.pathname, prefs.lang]);
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) return;

    const selector = [
      "main .hero-copy",
      "main .hero-visual",
      "main .section-heading",
      "main .project-card",
      "main .intro-grid",
      "main .skill-preview",
      "main .split-section",
      "main .credential-strip",
      "main .page-intro",
      "main .prose-block",
      "main .facts-grid",
      "main .skill-group",
      "main .timeline-entry",
      "main .education-card",
      "main .certificate-card",
      "main .contact-layout",
      "main .resume-paper",
      "main .not-found"
    ].join(", ");

    const candidates = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const pending = candidates.filter((element) => {
      const top = element.getBoundingClientRect().top;
      return top > window.innerHeight * 0.88;
    });

    pending.forEach((element, index) => {
      element.classList.add("motion-pending");
      element.style.setProperty("--motion-delay", `${(index % 4) * 65}ms`);
    });

    if (!pending.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("motion-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

    pending.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCommandOpen(v => !v); }
      if (e.key === "Escape") { setCommandOpen(false); setMenuOpen(false); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">{prefs.lang === "id" ? "Lewati ke konten utama" : "Skip to main content"}</a>
    <Header {...prefs} menuOpen={menuOpen} setMenuOpen={setMenuOpen} setCommandOpen={setCommandOpen} />
    <main id="main-content" className="page-transition" tabIndex={-1} key={location.pathname}>
      <Suspense fallback={<div className="route-loading container" role="status">{prefs.lang === "id" ? "Memuat halaman..." : "Loading page..."}</div>}>
        <Routes>
          <Route path="/" element={<HomePage {...prefs} />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage {...prefs} />} />
          <Route path="/skills" element={<SkillsPage {...prefs} />} />
          <Route path="/projects" element={<ProjectsPage {...prefs} />} />
          <Route path="/projects/:slug" element={<ProjectPage lang={prefs.lang} />} />
          <Route path="/experience" element={<ExperiencePage lang={prefs.lang} />} />
          <Route path="/education" element={<EducationPage lang={prefs.lang} />} />
          <Route path="/certifications" element={<CertificationsPage lang={prefs.lang} />} />
          <Route path="/resume" element={<ResumePage lang={prefs.lang} />} />
          <Route path="/contact" element={<ContactPage lang={prefs.lang} />} />
          <Route path="*" element={<NotFound {...prefs} />} />
        </Routes>
      </Suspense>
    </main>
    <Footer t={prefs.t} />
    <ScrollEffects lang={prefs.lang} />
    {commandOpen && <CommandPalette close={() => setCommandOpen(false)} lang={prefs.lang} setTheme={prefs.setTheme} setLang={prefs.setLang} />}
  </div>;
}

function ScrollEffects({ lang }: { lang: Lang }) {
  const progressRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
        setShowTop(window.scrollY > 520);
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return <>
    <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
    {showTop && (
      <button
        type="button"
        className="back-to-top"
        onClick={scrollToTop}
        aria-label={lang === "id" ? "Kembali ke atas" : "Back to top"}
        title={lang === "id" ? "Kembali ke atas" : "Back to top"}
      >
        <ArrowUp size={18} />
      </button>
    )}
  </>;
}

function Header({ lang, setLang, theme, setTheme, t, menuOpen, setMenuOpen, setCommandOpen }: any) {
  const links = ["/", "/about", "/skills", "/projects", "/experience", "/education", "/certifications", "/contact"];
  return <header className="site-header">
    <div className="nav-wrap">
      <Link to="/" className="brand"><span className="brand-mark" aria-hidden="true">GF</span><span className="brand-name">gusty<span>.</span></span></Link>
      <nav id="mobile-navigation" className={`desktop-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {t.nav.map((label: string, i: number) => <NavLink key={links[i]} to={links[i]} end={i === 0} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Toggle theme" title={`Theme: ${theme}`} onClick={() => setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark")}>{theme === "dark" ? <Moon size={17}/> : <Sun size={17}/>}</button>
        <button className="icon-btn lang-btn" aria-label={lang === "id" ? "ID — ganti bahasa" : "EN — switch language"} onClick={() => setLang(lang === "id" ? "en" : "id")}><Languages size={17}/><span>{lang.toUpperCase()}</span></button>
        <button className="icon-btn command-trigger" aria-label="Open command menu" onClick={() => setCommandOpen(true)}><Command size={17}/></button>
        <Link to="/resume" className="button button-small nav-resume"><FileText size={15}/> CV <ArrowUpRight size={14}/></Link>
        <button className="icon-btn mobile-menu-btn" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>;
}

function SectionHeading({ eyebrow, title, text, action }: any) {
  return <div className="section-heading">
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
    {action}
  </div>;
}

function ProjectCard({ project, lang, index = 0 }: { project: Project; lang: Lang; index?: number }) {
  return <article className="project-card" data-project-category={project.category}>
    <Link to={`/projects/${project.slug}`} className="project-image-link" aria-label={`View ${project.name} case study`}>
      <img src={project.cover} alt={`${project.name} project cover`} loading="lazy" decoding="async"/>
      <span className="project-image-index" aria-hidden="true">{String(index + 1).padStart(2, "0")} <span>/ PROJECT</span></span>
      <span className="project-image-kind" aria-hidden="true">{project.featured ? (lang === "id" ? "Pilihan" : "Selected") : project.category}</span>
      <span className="image-arrow" aria-hidden="true"><ArrowUpRight size={18}/></span>
    </Link>
    <div className="project-card-body">
      <div className="card-meta"><span>{project.category}</span><span className="dot-separator">•</span><span>{project.status}</span></div>
      <h3><Link to={`/projects/${project.slug}`}>{project.name}</Link></h3>
      <p>{project.summary}</p>
      <div className="tag-row">{project.stack.slice(0, 4).map(s => <span className="tag" key={s}>{s}</span>)}</div>
      <div className="card-bottom"><Link to={`/projects/${project.slug}`} className="text-link">{lang === "id" ? "Lihat studi kasus" : "View case study"} <ArrowRight size={15}/></Link>{project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="icon-btn subtle" aria-label={`${project.name} GitHub repository`}><Github size={17}/></a>}</div>
    </div>
  </article>;
}

function HomePage({ t, lang }: any) {
  const featured = projects.filter(p => p.featured);
  return <>
    <section className="hero container">
      <div className="hero-copy">
        <div className="availability"><span className="status-dot"/> {lang === "id" ? "TERBUKA UNTUK PELUANG INTERNSHIP" : "OPEN TO INTERNSHIP OPPORTUNITIES"}</div>
        <span className="eyebrow">{t.eyebrow} <span className="eyebrow-line"/></span>
        <h1>{t.heroTitle}</h1>
        <p className="hero-description">{t.heroText}</p>
        <div className="hero-actions"><Link className="button button-primary" to="/projects">{t.explore}<ArrowUpRight size={17}/></Link><Link className="button button-secondary" to="/resume"><FileText size={16}/>{t.resume}</Link></div>
        <div className="hero-socials">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a>
          <a href={`mailto:${profile.email}`}><Mail size={16}/> Email <ArrowUpRight size={13}/></a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="monogram-card"><span className="monogram-label">PERSONAL MARK / 01</span><div className="monogram">G<span>F</span></div><div className="hero-code-panel" aria-label="Developer profile snippet"><div><span>01</span><code><b>const</b> developer = "Gusty";</code></div><div><span>02</span><code><b>focus</b>: "Web &amp; Software"</code></div><div><span>03</span><code><b>status</b>: <i>open to internship</i><em/></code></div></div><div className="monogram-caption"><span>GUSTY FAQIKH</span><span>SOFTWARE DEVELOPER</span></div></div>
        <div className="floating-chip chip-top"><Code2 size={15}/> Software Development</div>
        <div className="floating-chip chip-bottom"><MapPin size={14}/> Pontianak, Indonesia</div>
        <div className="hero-index">01 <span/> 04</div>
      </div>
      <a href="#selected-work" className="scroll-cue"><span>{lang === "id" ? "GULIR UNTUK MENJELAJAH" : "SCROLL TO EXPLORE"}</span><ArrowDown size={15}/></a>
    </section>
    <section id="selected-work" className="section container">
      <SectionHeading eyebrow={t.selected} title={t.selectedTitle} text={t.selectedText} action={<Link to="/projects" className="text-link desktop-only">{t.viewAll}<ArrowUpRight size={16}/></Link>}/>
      <div className="project-grid">{featured.map((p, index) => <ProjectCard key={p.slug} project={p} lang={lang} index={index}/>)}</div>
      <Link to="/projects" className="button button-secondary mobile-only full-button">{t.viewAll}<ArrowRight size={16}/></Link>
    </section>
    <DevelopmentFocusSection lang={lang}/>
    <section className="section section-muted">
      <div className="container intro-grid">
        <div><span className="eyebrow">{t.about}</span><div className="intro-mark">GF<span>.</span></div></div>
        <div><h2>{t.aboutTitle}</h2><p className="large-copy">{t.aboutText}</p><Link to="/about" className="text-link">{lang === "id" ? "Kenali saya lebih jauh" : "More about me"}<ArrowRight size={16}/></Link></div>
      </div>
    </section>
    <TechStackSection lang={lang} t={t}/>
    <section className="section section-muted">
      <div className="container split-section">
        <div><span className="eyebrow">{t.experience}</span><h2>{t.experienceTitle}</h2><Link to="/experience" className="text-link">{lang === "id" ? "Lihat perjalanan" : "View experience"}<ArrowRight size={16}/></Link></div>
        <div className="mini-timeline">{experience.slice(0, 2).map((e, i) => <div className="mini-timeline-item" key={e.title}><span className="timeline-marker">{i + 1}</span><div><span className="card-meta">{e.period}</span><h3>{e.title}</h3><p>{e.organization}</p></div></div>)}</div>
      </div>
    </section>
    <section className="section container credential-strip">
      <div><span className="eyebrow">{t.certifications}</span><h2>{lang === "id" ? "Kredensial dan pembelajaran profesional." : "Credentials and professional learning."}</h2><p>{t.certificationText}</p></div>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button button-secondary">LinkedIn <ArrowUpRight size={16}/></a>
    </section>
    <ContactCTA t={t} lang={lang}/>
  </>;
}

function TechStackSection({ lang, t }: { lang: Lang; t: any }) {
  const [activeGroup, setActiveGroup] = useState(skillGroups[0]?.title ?? "Frontend Development");
  const selectedGroup = skillGroups.find((group) => group.title === activeGroup) ?? skillGroups[0];
  return <section className="section container tech-stack-section">
    <div className="tech-stack-heading">
      <div><span className="eyebrow">{t.skills}</span>
        <h2>{lang === "id" ? "Toolkit untuk membangun dan mengembangkan produk digital." : "A practical toolkit for building digital products."}</h2>
        <p>{lang === "id" ? "Teknologi yang pernah digunakan atau dipelajari. Daftar ini tidak menggunakan persentase keahlian yang belum terukur." : "Technologies used or studied, presented without unverified proficiency scores."}</p>
      </div>
      <Link to="/skills" className="text-link">{lang === "id" ? "Lihat semua" : "View all"}<ArrowUpRight size={16}/></Link>
    </div>
    <div className="tech-stack-panel">
      <div className="tech-stack-tabs" role="group" aria-label={lang === "id" ? "Kategori teknologi" : "Technology categories"}>
        {skillGroups.map((group, index) => <button key={group.title} type="button" className={`tech-stack-tab ${activeGroup === group.title ? "active" : ""}`} aria-pressed={activeGroup === group.title} onClick={() => setActiveGroup(group.title)}>
          <span className="tech-tab-index">0{index + 1}</span><span>{group.title}</span><span className="tech-tab-count">{group.items.length}</span>
        </button>)}
      </div>
      <div className="tech-stack-content" aria-live="polite">
        <div className="tech-stack-content-head">
          <span className="tech-stack-content-index">{String(skillGroups.findIndex((group) => group.title === selectedGroup.title) + 1).padStart(2, "0")}</span>
          <div><span className="eyebrow">{lang === "id" ? "AREA PENGEMBANGAN" : "DEVELOPMENT AREA"}</span><h3>{selectedGroup.title}</h3>
            <p>{lang === "id" ? "Pilih kategori lain untuk menjelajahi toolkit." : "Select another category to explore the toolkit."}</p>
          </div>
        </div>
        <div className="tech-stack-items">{selectedGroup.items.map((item, index) => <span className="tech-stack-item" key={item} style={{ "--item-index": index } as import("react").CSSProperties}><span className="tech-stack-item-dot"/>{item}</span>)}</div>
        <div className="tech-stack-note"><Layers3 size={16}/><span>{lang === "id" ? "Ditampilkan sebagai teknologi yang digunakan atau dipelajari, bukan peringkat kemampuan." : "Shown as technologies used or studied, not as proficiency rankings."}</span></div>
      </div>
    </div>
  </section>;
}

function DevelopmentFocusSection({ lang }: { lang: Lang }) {
  const focusAreas = [
    {
      icon: <Code2 size={20}/>,
      number: "01",
      title: lang === "id" ? "Frontend & User Interface" : "Frontend & User Interfaces",
      text: lang === "id" ? "Membangun antarmuka web yang responsif, terstruktur, dan mudah digunakan." : "Building responsive, structured, and user-friendly web interfaces.",
      stack: ["React", "TypeScript", "CSS", "Tailwind CSS"]
    },
    {
      icon: <Layers3 size={20}/>,
      number: "02",
      title: lang === "id" ? "Aplikasi & Workflow" : "Applications & Workflows",
      text: lang === "id" ? "Mengembangkan alur aplikasi untuk kebutuhan akademik, operasional, dan administrasi." : "Developing application workflows for academic, operational, and administrative needs.",
      stack: ["Python", "PyQt6", "PySide6", "Laravel"]
    },
    {
      icon: <Database size={20}/>,
      number: "03",
      title: lang === "id" ? "API & Pengelolaan Data" : "APIs & Data",
      text: lang === "id" ? "Mempelajari integrasi API, basis data, dan layanan cloud sebagai bagian dari sistem aplikasi." : "Working with API integration, databases, and cloud services as part of application systems.",
      stack: ["REST API", "Firebase", "Firestore", "SQL"]
    }
  ];
  return <section className="section development-focus-section">
    <div className="container">
      <div className="development-focus-heading">
        <div>
          <span className="eyebrow">{lang === "id" ? "AREA PENGEMBANGAN" : "DEVELOPMENT FOCUS"}</span>
          <h2>{lang === "id" ? "Area teknologi yang sedang saya bangun dan kembangkan." : "Areas of technology I am building and exploring."}</h2>
          <p>{lang === "id" ? "Fokus ini menggambarkan ruang belajar dan praktik melalui proyek, bukan daftar layanan komersial." : "These are learning and practice areas demonstrated through projects, not a list of commercial service claims."}</p>
        </div>
      </div>
      <div className="development-focus-grid">
        {focusAreas.map((area) => <article className="development-focus-card" key={area.number}>
          <div className="development-focus-card-top"><span className="development-focus-icon">{area.icon}</span><span className="development-focus-number">{area.number}</span></div>
          <h3>{area.title}</h3>
          <p>{area.text}</p>
          <div className="tag-row">{area.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        </article>)}
      </div>
    </div>
  </section>;
}

function PageIntro({ eyebrow, title, text }: any) {
  return <section className="page-intro container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</section>;
}

function AboutPage({ t, lang }: any) {
  return <><PageIntro eyebrow={lang === "id" ? "TENTANG SAYA" : "ABOUT ME"} title={lang === "id" ? "Mengenal latar belakang dan arah profesional saya." : "Background, interests, and professional direction."} text={t.aboutText}/>
    <section className="section container content-narrow"><div className="prose-block"><h2>{lang === "id" ? "Profil singkat" : "Professional summary"}</h2><p>{lang === "id" ? "Saya merupakan mahasiswa D3 Teknik Informatika di Politeknik Negeri Pontianak. Saya mengembangkan kemampuan melalui proyek akademik, eksplorasi teknologi, dan praktik membangun aplikasi. Fokus yang sedang saya kembangkan adalah Front-End Development dan Software Development." : "I am a Diploma III Informatics Engineering student at Politeknik Negeri Pontianak. I develop my skills through academic projects, technology exploration, and hands-on application building. My current focus is Front-End Development and Software Development."}</p></div>
    <div className="facts-grid"><Fact label="Education" value="D3 Informatics Engineering"/><Fact label="Institution" value="Politeknik Negeri Pontianak"/><Fact label="Current GPA" value={profile.gpa}/><Fact label="Location" value={profile.location}/></div>
    <div className="prose-block"><h2>{lang === "id" ? "Minat pengembangan" : "Development interests"}</h2><div className="tag-row">{["Front-End Development","Web Development","Software Engineering","Desktop Applications","API Integration","Database Systems"].map(x=><span className="tag" key={x}>{x}</span>)}</div></div>
    <div className="prose-block"><h2>{lang === "id" ? "Prinsip kerja" : "Working principles"}</h2><ul className="check-list"><li><Check size={17}/>Build with clear requirements and maintainable structure.</li><li><Check size={17}/>Prioritize usability, accessibility, and performance.</li><li><Check size={17}/>Validate implementation instead of relying on assumptions.</li><li><Check size={17}/>Keep learning through practical projects and feedback.</li></ul></div></section></>;
}
function Fact({label,value}:any){return <div className="fact"><span>{label}</span><strong>{value}</strong></div>}

function SkillsPage({ lang }: any) {
  return <><PageIntro eyebrow={lang === "id" ? "KEAHLIAN" : "SKILLS"} title={lang === "id" ? "Kumpulan teknologi dan praktik pengembangan." : "Technologies and development practices."} text={lang === "id" ? "Daftar berikut menggambarkan teknologi yang pernah digunakan atau dipelajari. Tingkat penguasaan tidak dinyatakan dengan skor yang belum terukur." : "These are technologies used or studied. No unverified proficiency scores are displayed."}/>
    <section className="section container"><div className="skills-list">{skillGroups.map((g,i)=><article className="skill-group" key={g.title}><div className="skill-group-index">0{i+1}</div><div><h2>{g.title}</h2><p>{lang==="id"?"Teknologi dan area yang pernah digunakan atau dipelajari.":"Tools and areas previously used or studied."}</p><div className="tag-row">{g.items.map(s=><span className="tag tag-large" key={s}>{s}</span>)}</div></div></article>)}</div></section></>;
}

function ProjectsPage({ lang }: any) {
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("All");
  const categories=["All",...Array.from(new Set(projects.map(p=>p.category)))];
  const filtered=useMemo(()=>projects.filter(p=>(category==="All"||p.category===category)&&`${p.name} ${p.summary} ${p.stack.join(" ")}`.toLowerCase().includes(query.toLowerCase())),[category,query]);
  return <><PageIntro eyebrow="PORTFOLIO / PROJECTS" title={lang==="id"?"Proyek dan eksplorasi pengembangan.":"Projects and development explorations."} text={lang==="id"?"Setiap proyek memiliki konteks, tujuan, dan tingkat kelengkapan yang berbeda. Detail yang belum terverifikasi ditandai secara terbuka.":"Projects vary in scope and completion. Details that still need verification are clearly identified."}/>
    <section className="section container"><h2 className="sr-only">{lang === "id" ? "Daftar proyek" : "Project listing"}</h2><div className="project-tools"><label className="search-field"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={lang==="id"?"Cari proyek atau teknologi...":"Search projects or technologies..."} aria-label="Search projects"/></label><div className="filter-row"><Filter size={16}/>{categories.map(c=><button key={c} type="button" aria-pressed={category===c} className={`filter-chip ${category===c?"selected":""}`} onClick={()=>setCategory(c)}>{c==="All"?(lang==="id"?"Semua":"All"):c}</button>)}</div></div>
    <div className="project-results" aria-live="polite">{lang==="id"?`Menampilkan ${filtered.length} dari ${projects.length} proyek`:`Showing ${filtered.length} of ${projects.length} projects`}</div>
    <div className="project-grid">{filtered.map(p=><ProjectCard key={p.slug} project={p} lang={lang} index={projects.indexOf(p)}/>)}</div>
    {filtered.length===0&&<div className="empty-state"><Search size={28}/><h3>{lang==="id"?"Tidak ada proyek ditemukan":"No projects found"}</h3><p>{lang==="id"?"Coba kata kunci atau kategori lain.":"Try another search term or category."}</p><button className="button button-secondary" onClick={()=>{setQuery("");setCategory("All")}}>{lang==="id"?"Reset filter":"Reset filters"}</button></div>}</section></>;
}

function ContactCTA({t,lang}:any){return <section className="contact-cta"><div className="container cta-inner"><div><span className="eyebrow">{lang==="id"?"KONTAK":"GET IN TOUCH"}</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><Link to="/contact" className="button button-light">{t.sendEmail}<ArrowUpRight size={16}/></Link></div></section>}
function Footer({t}:any){return <footer className="site-footer"><div className="container footer-inner"><Link to="/" className="brand"><span className="brand-mark">GF</span><span className="brand-name">gusty<span>.</span></span></Link><p>© {new Date().getFullYear()} Gusty Faqikh. {t.footer}</p><div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a></div></div></footer>}
function NotFound({lang}:any){return <section className="not-found container"><span className="eyebrow">404 / NOT FOUND</span><h1>{lang==="id"?"Halaman tidak ditemukan.":"Page not found."}</h1><p>{lang==="id"?"Tautan yang kamu buka mungkin sudah berubah atau tidak tersedia.":"The page may have moved or is unavailable."}</p><Link className="button button-primary" to="/"><Home size={16}/>{lang==="id"?"Kembali ke beranda":"Back home"}</Link></section>}

function CommandPalette({close,lang,setTheme,setLang}:any){
  const [q,setQ]=useState(""); const navigate=useNavigate();
  const items=[{label:"Home",path:"/",icon:<Home/>},{label:"About",path:"/about",icon:<Sparkles/>},{label:"Skills",path:"/skills",icon:<Code2/>},{label:"Projects",path:"/projects",icon:<Layers3/>},{label:"Experience",path:"/experience",icon:<BriefcaseBusiness/>},{label:"Education",path:"/education",icon:<GraduationCap/>},{label:"Certifications",path:"/certifications",icon:<Award/>},{label:"Resume / CV",path:"/resume",icon:<FileText/>},{label:"Contact",path:"/contact",icon:<Mail/>}];
  const filtered=items.filter(i=>i.label.toLowerCase().includes(q.toLowerCase()));
  return <div className="command-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}><div className="command-modal" role="dialog" aria-modal="true" aria-label="Command menu"><div className="command-search"><Search size={19}/><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder={lang==="id"?"Cari halaman...":"Search pages..."}/><kbd>ESC</kbd></div><div className="command-results">{filtered.map(i=><button key={i.path} onClick={()=>{navigate(i.path);close();}}>{i.icon}<span>{i.label}</span><ArrowUpRight size={15}/></button>)}{filtered.length===0&&<p className="empty-command">No matching pages.</p>}</div><div className="command-footer"><button onClick={()=>setTheme((document.documentElement.dataset.theme==="dark")?"light":"dark")}><Sun size={15}/> Toggle theme</button><button onClick={()=>setLang(lang==="id"?"en":"id")}><Languages size={15}/> Switch language</button><span><kbd>Ctrl K</kbd> to open</span></div></div></div>;
}

export default App;