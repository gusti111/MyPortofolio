import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check,
  Copy, Download, Github, GraduationCap, Linkedin, Mail
} from "lucide-react";
import {
  certificates, education, experience, profile, projects, skillGroups
} from "../data/portfolio";

type Lang = "id" | "en";

function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <section className="page-intro container">
    <span className="eyebrow">{eyebrow}</span>
    <h1>{title}</h1>
    {text && <p>{text}</p>}
  </section>;
}

export function ProjectPage({ lang }: { lang: Lang }) {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];
  if (!project) {
    return <section className="not-found container">
      <span className="eyebrow">404 / NOT FOUND</span>
      <h1>{lang === "id" ? "Proyek tidak ditemukan." : "Project not found."}</h1>
      <p>{lang === "id" ? "Proyek ini tidak tersedia dalam portfolio." : "This project is not available in the portfolio."}</p>
      <Link className="button button-primary" to="/projects">{lang === "id" ? "Kembali ke proyek" : "Back to projects"}</Link>
    </section>;
  }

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
          <div><span>STATUS</span><strong>{project.status}</strong></div>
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

export function ExperiencePage({ lang }: { lang: Lang }) {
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

export function EducationPage({ lang }: { lang: Lang }) {
  return <><PageIntro eyebrow={lang === "id" ? "PENDIDIKAN" : "EDUCATION"} title={lang === "id" ? "Fondasi akademik dan pembelajaran." : "Academic foundation and learning."}/>
    <section className="section container content-narrow">{education.map((item) => <article className="education-card" key={item.title}>
      <div className="education-icon"><GraduationCap size={25}/></div>
      <div><span className="card-meta">{item.period}</span><h2>{item.title}</h2><h3>{item.organization}</h3><p>{item.details}</p></div>
      <span className="gpa-mark">{profile.gpa}<small>GPA</small></span>
    </article>)}<div className="notice"><strong>Verification:</strong> Confirm the latest GPA, study period, and academic status against the latest official academic record before public launch.</div></section>
  </>;
}

export function CertificationsPage({ lang }: { lang: Lang }) {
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

export function ResumePage({ lang }: { lang: Lang }) {
  return <><PageIntro eyebrow="RESUME / CV" title={lang === "id" ? "Ringkasan profesional Gusty Faqikh." : "Gusty Faqikh — professional profile."} text={lang === "id" ? "Halaman ini merupakan CV web yang dapat dicetak atau disimpan sebagai PDF melalui browser. Verifikasi detail sebelum digunakan untuk melamar." : "This is a print-ready web CV. Use your browser's print dialog to save it as a PDF. Verify details before applying."}/>
    <section className="section container resume-section">
      <div className="resume-actions no-print">
        <button className="button button-primary" type="button" onClick={() => window.print()}><Download size={16}/>{lang === "id" ? "Cetak / Simpan sebagai PDF" : "Print / Save as PDF"}</button>
        <a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={15}/></a>
      </div>
      <article className="resume-paper">
        <div className="resume-header">
          <div><h1>{profile.name}</h1><p>{profile.title}</p></div>
          <div className="resume-contact"><span>{profile.location}</span><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a></div>
        </div>
        <div className="resume-block"><h2>{lang === "id" ? "PROFIL" : "PROFILE"}</h2><p>{lang === "id" ? "Mahasiswa D3 Teknik Informatika yang mengembangkan kemampuan software development melalui proyek akademik dan eksplorasi mandiri. Memiliki minat pada web development, front-end engineering, dan pengembangan aplikasi." : "Diploma III Informatics Engineering student developing software skills through academic projects and independent exploration, with interests in web development, front-end engineering, and application development."}</p></div>
        <div className="resume-block"><h2>{lang === "id" ? "PENDIDIKAN" : "EDUCATION"}</h2><strong>{profile.education}</strong><p>2024 – Present · GPA {profile.gpa}</p></div>
        <div className="resume-block"><h2>{lang === "id" ? "PENGALAMAN" : "EXPERIENCE"}</h2>{experience.slice(0, 1).map((item) => <div className="resume-item" key={item.title}><strong>{item.title} — {item.organization}</strong><span>{item.period}</span><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>)}</div>
        <div className="resume-block"><h2>{lang === "id" ? "PROYEK TERPILIH" : "SELECTED PROJECTS"}</h2>{projects.slice(0, 4).map((project) => <div className="resume-item" key={project.slug}><strong>{project.name}</strong><p>{project.summary}</p><span>{project.stack.join(" · ")}</span></div>)}</div>
        <div className="resume-block"><h2>{lang === "id" ? "KETERAMPILAN TEKNIS" : "TECHNICAL SKILLS"}</h2><p>{skillGroups.map((group) => `${group.title}: ${group.items.join(", ")}`).join(" | ")}</p></div>
        <p className="resume-footnote">Draft generated from owner-provided information. Verify dates, project contributions, skills, and current academic details before external use.</p>
      </article>
    </section>
  </>;
}

export function ContactPage({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  const socials = [
    { label: "GitHub", value: "github.com/gusti111", href: profile.github, icon: <Github/> },
    { label: "LinkedIn", value: "linkedin.com/in/gusty-faqikh", href: profile.linkedin, icon: <Linkedin/> },
    { label: "JobStreet", value: "Professional profile", href: profile.jobstreet, icon: <BriefcaseBusiness/> },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail/> }
  ];
  return <>
    <PageIntro eyebrow="CONTACT" title={lang === "id" ? "Mari terhubung." : "Let's connect."} text={lang === "id" ? "Hubungi saya untuk peluang internship, diskusi proyek, atau kolaborasi." : "Contact me for internship opportunities, project discussions, or collaboration."}/>
    <section className="section container contact-layout">
      <div className="contact-main">
        <span className="eyebrow">{lang === "id" ? "SALURAN PROFESIONAL" : "PROFESSIONAL CHANNELS"}</span>
        <h2>{lang === "id" ? "Mari mulai percakapan." : "Let's start a conversation."}</h2>
        <p>{lang === "id" ? "Untuk peluang internship, diskusi proyek, atau kolaborasi, silakan hubungi melalui kanal berikut." : "For internship opportunities, project discussions, or collaboration, reach out through these channels."}</p>
        <button className="email-copy" type="button" onClick={copyEmail}><span><Mail size={18}/>{profile.email}</span>{copied ? <Check size={17}/> : <Copy size={17}/>}</button>
        <span className="copy-status" aria-live="polite">{copied ? (lang === "id" ? "Email berhasil disalin" : "Email copied") : " "}</span>
      </div>
      <div className="social-list">{socials.map((social) => <a href={social.href} key={social.label} target={social.label === "Email" ? "_self" : "_blank"} rel="noreferrer" className="social-card">
        <span className="social-icon">{social.icon}</span><span><strong>{social.label}</strong><small>{social.value}</small></span><ArrowUpRight size={18}/>
      </a>)}</div>
    </section>
  </>;
}
