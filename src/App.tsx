import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Award, BriefcaseBusiness, Check,
  Command, Copy, Download, FileText, Github, GraduationCap, Home, Languages, Mail,
  Menu, Moon, Search, Sun, X, Code2, Database, MapPin, Linkedin, Sparkles, Filter, Layers3
} from "lucide-react";
import { certificates, education, experience, profile, projects, skillGroups, type Project } from "./data/portfolio";

type Lang = "id" | "en";
type Theme = "light" | "dark" | "system";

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
      <Routes>
        <Route path="/" element={<HomePage {...prefs} />} />
        <Route path="/about" element={<AboutPage {...prefs} />} />
        <Route path="/skills" element={<SkillsPage {...prefs} />} />
        <Route path="/projects" element={<ProjectsPage {...prefs} />} />
        <Route path="/projects/:slug" element={<ProjectPage {...prefs} />} />
        <Route path="/experience" element={<ExperiencePage {...prefs} />} />
        <Route path="/education" element={<EducationPage {...prefs} />} />
        <Route path="/certifications" element={<CertificationsPage {...prefs} />} />
        <Route path="/resume" element={<ResumePage {...prefs} />} />
        <Route path="/contact" element={<ContactPage {...prefs} />} />
        <Route path="*" element={<NotFound {...prefs} />} />
      </Routes>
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
      <Link to="/" className="brand" aria-label="Gusty Faqikh home"><span className="brand-mark">GF</span><span className="brand-name">gusty<span>.</span></span></Link>
      <nav id="mobile-navigation" className={`desktop-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {t.nav.map((label: string, i: number) => <NavLink key={links[i]} to={links[i]} end={i === 0} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" aria-label="Toggle theme" title={`Theme: ${theme}`} onClick={() => setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark")}>{theme === "dark" ? <Moon size={17}/> : <Sun size={17}/>}</button>
        <button className="icon-btn lang-btn" aria-label="Switch language" onClick={() => setLang(lang === "id" ? "en" : "id")}><Languages size={17}/><span>{lang.toUpperCase()}</span></button>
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
      <span className="project-image-index">{String(index + 1).padStart(2, "0")} <span>/ PROJECT</span></span>
      <span className="project-image-kind">{project.featured ? (lang === "id" ? "Pilihan" : "Selected") : project.category}</span>
      <span className="image-arrow"><ArrowUpRight size={18}/></span>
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
    <section className="section container"><div className="project-tools"><label className="search-field"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={lang==="id"?"Cari proyek atau teknologi...":"Search projects or technologies..."} aria-label="Search projects"/></label><div className="filter-row"><Filter size={16}/>{categories.map(c=><button key={c} type="button" aria-pressed={category===c} className={`filter-chip ${category===c?"selected":""}`} onClick={()=>setCategory(c)}>{c==="All"?(lang==="id"?"Semua":"All"):c}</button>)}</div></div>
    <div className="project-results" aria-live="polite">{lang==="id"?`Menampilkan ${filtered.length} dari ${projects.length} proyek`:`Showing ${filtered.length} of ${projects.length} projects`}</div>
    <div className="project-grid">{filtered.map(p=><ProjectCard key={p.slug} project={p} lang={lang} index={projects.indexOf(p)}/>)}</div>
    {filtered.length===0&&<div className="empty-state"><Search size={28}/><h3>{lang==="id"?"Tidak ada proyek ditemukan":"No projects found"}</h3><p>{lang==="id"?"Coba kata kunci atau kategori lain.":"Try another search term or category."}</p><button className="button button-secondary" onClick={()=>{setQuery("");setCategory("All")}}>{lang==="id"?"Reset filter":"Reset filters"}</button></div>}</section></>;
}

function ProjectPage({ lang }: any) {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];
  if (!project) return <NotFound lang={lang}/>;

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : undefined;

  return <>
    <section className="project-case-hero">
      <div className="container">
        <Link to="/projects" className="back-link"><ArrowLeft size={16}/>{lang === "id" ? "Kembali ke proyek" : "Back to projects"}</Link>
        <div className="project-case-heading">
          <div>
            <span className="eyebrow">{project.category} / {lang === "id" ? "STUDI KASUS" : "CASE STUDY"}</span>
            <h1>{project.name}</h1>
            <p>{project.summary}</p>
          </div>
          <span className="project-case-status">{project.status}</span>
        </div>
        <div className="project-case-cover">
          <img src={project.cover} alt={`${project.name} project overview`} loading="eager" decoding="async" fetchPriority="high"/>
          <div className="project-case-cover-caption">
            <span>{lang === "id" ? "SOROTAN PROYEK" : "PROJECT OVERVIEW"}</span>
            <strong>{project.name}</strong>
          </div>
        </div>
        <div className="project-facts-strip">
          <div><span>{lang === "id" ? "KATEGORI" : "CATEGORY"}</span><strong>{project.category}</strong></div>
          <div><span>{lang === "id" ? "PERAN" : "ROLE"}</span><strong>{project.role}</strong></div>
          <div><span>{lang === "id" ? "STATUS" : "STATUS"}</span><strong>{project.status}</strong></div>
        </div>
      </div>
    </section>
    <section className="section container project-case-layout">
      <div className="project-case-main">
        <section className="project-case-block">
          <span className="eyebrow">{lang === "id" ? "01 / RINGKASAN" : "01 / OVERVIEW"}</span>
          <h2>{lang === "id" ? "Tentang proyek" : "About the project"}</h2>
          <p>{project.description}</p>
        </section>
        <section className="project-case-block">
          <span className="eyebrow">{lang === "id" ? "02 / RUANG LINGKUP" : "02 / SCOPE"}</span>
          <h2>{lang === "id" ? "Sorotan pengembangan" : "Development highlights"}</h2>
          <div className="project-highlight-grid">
            {project.highlights.map((item, index) => <article className="project-highlight-card" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </article>)}
          </div>
        </section>
        <section className="project-case-block">
          <span className="eyebrow">{lang === "id" ? "03 / TEKNOLOGI" : "03 / TECHNOLOGY"}</span>
          <h2>{lang === "id" ? "Teknologi yang tercatat" : "Recorded technology stack"}</h2>
          <p>{lang === "id" ? "Daftar berikut mengikuti informasi proyek yang saat ini tercatat di portfolio." : "The technologies below reflect the information currently recorded for this project."}</p>
          <div className="project-case-stack">{project.stack.map((item) => <span className="project-case-stack-item" key={item}><span/>{item}</span>)}</div>
        </section>
        <section className="project-case-note">
          <span className="eyebrow">{lang === "id" ? "CATATAN TRANSPARANSI" : "TRANSPARENCY NOTE"}</span>
          <p>{lang === "id" ? "Deskripsi dan sorotan ini merupakan ringkasan informasi yang tersedia. Periksa repository untuk memvalidasi implementasi, kontribusi, dan status setiap fitur sebelum menggunakannya sebagai bukti dalam proses rekrutmen." : "This page summarizes the information currently available. Review the repository to validate implementation, contribution, and feature status before using it as evidence during recruitment."}</p>
        </section>
      </div>
      <aside className="project-case-sidebar">
        <div className="project-case-sidebar-card">
          <span className="eyebrow">{lang === "id" ? "TAUTAN PROYEK" : "PROJECT LINKS"}</span>
          <h3>{lang === "id" ? "Jelajahi sumber proyek" : "Explore the project source"}</h3>
          <p>{lang === "id" ? "Repository berisi kode dan dokumentasi yang dapat ditinjau." : "The repository contains code and documentation for further review."}</p>
          {project.repo
            ? <a href={project.repo} target="_blank" rel="noreferrer" className="button button-primary full-button"><Github size={16}/>{lang === "id" ? "Buka Repository" : "View Repository"}<ArrowUpRight size={15}/></a>
            : <div className="notice">{lang === "id" ? "Tautan repository belum tersedia pada data proyek." : "A repository link has not been provided for this project."}</div>}
        </div>
        <div className="project-case-sidebar-card project-case-stack-summary">
          <span className="eyebrow">{lang === "id" ? "RINGKASAN" : "AT A GLANCE"}</span>
          <strong>{String(project.highlights.length).padStart(2, "0")}</strong>
          <span>{lang === "id" ? "sorotan pengembangan tercatat" : "recorded project highlights"}</span>
          <div className="case-divider"/>
          <strong>{String(project.stack.length).padStart(2, "0")}</strong>
          <span>{lang === "id" ? "teknologi tercatat" : "recorded technologies"}</span>
        </div>
      </aside>
    </section>
    <nav className="container project-pagination" aria-label={lang === "id" ? "Navigasi proyek" : "Project navigation"}>
      {previousProject
        ? <Link to={`/projects/${previousProject.slug}`} className="project-pagination-link"><span>{lang === "id" ? "PROYEK SEBELUMNYA" : "PREVIOUS PROJECT"}</span><strong><ArrowLeft size={16}/>{previousProject.name}</strong></Link>
        : <span/>}
      {nextProject
        ? <Link to={`/projects/${nextProject.slug}`} className="project-pagination-link next"><span>{lang === "id" ? "PROYEK SELANJUTNYA" : "NEXT PROJECT"}</span><strong>{nextProject.name}<ArrowRight size={16}/></strong></Link>
        : <span/>}
    </nav>
  </>;
}

function ExperiencePage({ lang }: any) {
  return <>
    <PageIntro
      eyebrow={lang === "id" ? "PENGALAMAN" : "EXPERIENCE"}
      title={lang === "id" ? "Pengalaman, kontribusi, dan proses belajar." : "Experience, contribution, and continuous learning."}
      text={lang === "id" ? "Perjalanan ini memisahkan pengalaman magang dan kegiatan organisasi agar konteks kontribusinya tetap jelas." : "This timeline separates internship experience from organizational activities to keep each contribution in context."}
    />
    <section className="section container experience-page-section">
      <div className="experience-timeline">
        {experience.map((item, index) => {
          const needsDateReview = /confirm/i.test(item.period);
          const periodLabel = needsDateReview
            ? (lang === "id" ? "Periode perlu dikonfirmasi" : "Dates to be confirmed")
            : item.period;
          return <article className="experience-entry" key={item.title}>
            <div className="experience-entry-rail">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {index < experience.length - 1 && <i/>}
            </div>
            <div className="experience-entry-card">
              <div className="experience-entry-meta">
                <span className="experience-type">{item.type}</span>
                <span className="experience-period">{periodLabel}</span>
              </div>
              <h2>{item.title}</h2>
              <h3>{item.organization}</h3>
              <ul className="experience-detail-list">{item.details.map((detail) => <li key={detail}><span/>{detail}</li>)}</ul>
              {needsDateReview && <p className="experience-verification-note">{lang === "id" ? "Lengkapi periode yang tepat sebelum informasi ini digunakan sebagai riwayat profesional publik." : "Confirm the exact dates before presenting this entry as a public professional record."}</p>}
            </div>
          </article>;
        })}
      </div>
    </section>
  </>;
}

function EducationPage({ lang }: any) {
  return <><PageIntro eyebrow={lang==="id"?"PENDIDIKAN":"EDUCATION"} title={lang==="id"?"Fondasi akademik dan pembelajaran.":"Academic foundation and learning."}/>
    <section className="section container content-narrow">{education.map(e=><article className="education-card" key={e.title}><div className="education-icon"><GraduationCap size={25}/></div><div><span className="card-meta">{e.period}</span><h2>{e.title}</h2><h3>{e.organization}</h3><p>{e.details}</p></div><span className="gpa-mark">{profile.gpa}<small>GPA</small></span></article>)}<div className="notice"><strong>Verification:</strong> Confirm the latest GPA, study period, and academic status against the latest official academic record before public launch.</div></section></>;
}

function CertificationsPage({ lang }: any) {
  return <>
    <PageIntro
      eyebrow={lang === "id" ? "SERTIFIKASI" : "CERTIFICATIONS"}
      title={lang === "id" ? "Pembelajaran terstruktur dan kredensial." : "Structured learning and credentials."}
      text={lang === "id" ? "Kredensial berikut ditampilkan sesuai data yang tersedia. Tautan LinkedIn menjadi sumber untuk memeriksa detail dan verifikasi sertifikat." : "Credentials are presented from the information currently available. LinkedIn is the source for checking certificate details and verification."}
    />
    <section className="section container credentials-page-section">
      <div className="credentials-grid">
        {certificates.map((certificate, index) => <article className="credential-card" key={certificate.title}>
          <div className="credential-card-art">
            <span className="credential-card-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="credential-card-seal"><Award size={27}/></span>
            <span className="credential-card-type">{lang === "id" ? "KREDENSIAL PEMBELAJARAN" : "LEARNING CREDENTIAL"}</span>
          </div>
          <div className="credential-card-body">
            <span className="eyebrow">{certificate.issuer}</span>
            <h2>{certificate.title}</h2>
            <p>{certificate.note}</p>
            <div className="credential-card-footer">
              <span>{certificate.year || (lang === "id" ? "Tahun tidak dicantumkan" : "Year not listed")}</span>
              <a href={certificate.href || profile.linkedin} target="_blank" rel="noreferrer" className="text-link">{lang === "id" ? "Periksa kredensial" : "View credential"}<ArrowUpRight size={15}/></a>
            </div>
          </div>
        </article>)}
      </div>
      <div className="credentials-source-note">
        <Linkedin size={19}/>
        <div><strong>{lang === "id" ? "Sumber kredensial" : "Credential source"}</strong><p>{lang === "id" ? "Buka profil LinkedIn untuk meninjau informasi sertifikat dan tautan verifikasinya." : "Open the LinkedIn profile to review certificate information and verification links."}</p></div>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Open LinkedIn profile"><ArrowUpRight size={18}/></a>
      </div>
    </section>
  </>;
}

function ResumePage({ lang }: any) {
  return <><PageIntro eyebrow="RESUME / CV" title={lang==="id"?"Ringkasan profesional Gusty Faqikh.":"Gusty Faqikh — professional profile."} text={lang==="id"?"Halaman ini merupakan CV web yang dapat dicetak atau disimpan sebagai PDF melalui browser. Verifikasi detail sebelum digunakan untuk melamar.":"This is a print-ready web CV. Use your browser's print dialog to save it as a PDF. Verify details before applying."}/>
    <section className="section container resume-section"><div className="resume-actions no-print"><button className="button button-primary" onClick={()=>window.print()}><Download size={16}/>{lang==="id"?"Cetak / Simpan sebagai PDF":"Print / Save as PDF"}</button><a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={15}/></a></div>
    <article className="resume-paper"><div className="resume-header"><div><h1>{profile.name}</h1><p>{profile.title}</p></div><div className="resume-contact"><span>{profile.location}</span><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a></div></div>
    <div className="resume-block"><h2>{lang==="id"?"PROFIL":"PROFILE"}</h2><p>{lang==="id"?"Mahasiswa D3 Teknik Informatika yang mengembangkan kemampuan software development melalui proyek akademik dan eksplorasi mandiri. Memiliki minat pada web development, front-end engineering, dan pengembangan aplikasi.":"Diploma III Informatics Engineering student developing software skills through academic projects and independent exploration, with interests in web development, front-end engineering, and application development."}</p></div>
    <div className="resume-block"><h2>{lang==="id"?"PENDIDIKAN":"EDUCATION"}</h2><strong>{profile.education}</strong><p>2024 – Present · GPA {profile.gpa}</p></div>
    <div className="resume-block"><h2>{lang==="id"?"PENGALAMAN":"EXPERIENCE"}</h2>{experience.slice(0,1).map(e=><div className="resume-item" key={e.title}><strong>{e.title} — {e.organization}</strong><span>{e.period}</span><ul>{e.details.map(d=><li key={d}>{d}</li>)}</ul></div>)}</div>
    <div className="resume-block"><h2>{lang==="id"?"PROYEK TERPILIH":"SELECTED PROJECTS"}</h2>{projects.slice(0,4).map(p=><div className="resume-item" key={p.slug}><strong>{p.name}</strong><p>{p.summary}</p><span>{p.stack.join(" · ")}</span></div>)}</div>
    <div className="resume-block"><h2>{lang==="id"?"KETERAMPILAN TEKNIS":"TECHNICAL SKILLS"}</h2><p>{skillGroups.map(g=>`${g.title}: ${g.items.join(", ")}`).join(" | ")}</p></div>
    <p className="resume-footnote">Draft generated from owner-provided information. Verify dates, project contributions, skills, and current academic details before external use.</p></article></section></>;
}

function ContactPage({ lang }: any) {
  const [copied,setCopied]=useState(false);
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true);window.setTimeout(()=>setCopied(false),1800);}catch{window.location.href=`mailto:${profile.email}`;}};
  const socials=[{label:"GitHub",value:"github.com/gusti111",href:profile.github,icon:<Github/>},{label:"LinkedIn",value:"linkedin.com/in/gusty-faqikh",href:profile.linkedin,icon:<Linkedin/>},{label:"JobStreet",value:"Professional profile",href:profile.jobstreet,icon:<BriefcaseBusiness/>},{label:"Email",value:profile.email,href:`mailto:${profile.email}`,icon:<Mail/>}];
  return <><PageIntro eyebrow="CONTACT" title={lang === "id" ? "Mari terhubung." : "Let's connect."}
text={lang === "id"
  ? "Hubungi saya untuk peluang internship, diskusi proyek, atau kolaborasi."
  : "Contact me for internship opportunities, project discussions, or collaboration."}/><section className="section container contact-layout"><div className="contact-main"><span className="eyebrow">{lang==="id"?"SALURAN PROFESIONAL":"PROFESSIONAL CHANNELS"}</span><h2>{lang==="id"?"Mari mulai percakapan.":"Let's start a conversation."}</h2><p>{lang==="id"?"Untuk peluang internship, diskusi proyek, atau kolaborasi, silakan hubungi melalui kanal berikut.":"For internship opportunities, project discussions, or collaboration, reach out through these channels."}</p><button className="email-copy" onClick={copyEmail}><span><Mail size={18}/>{profile.email}</span>{copied?<Check size={17}/>:<Copy size={17}/>}</button><span className="copy-status" aria-live="polite">{copied?(lang==="id"?"Email berhasil disalin":"Email copied"):" "}</span></div><div className="social-list">{socials.map(s=><a href={s.href} key={s.label} target={s.label==="Email"?"_self":"_blank"} rel="noreferrer" className="social-card"><span className="social-icon">{s.icon}</span><span><strong>{s.label}</strong><small>{s.value}</small></span><ArrowUpRight size={18}/></a>)}</div></section></>;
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