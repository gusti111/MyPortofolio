export type Project = {
  slug: string; name: string; category: string; summary: string; description: string;
  stack: string[]; highlights: string[]; role: string; status: string; repo?: string;
  cover: string; featured?: boolean;
};

export const profile = {
  name: "Gusty Faqikh",
  title: "Informatics Engineering Student · Software Developer",
  location: "Pontianak, West Kalimantan, Indonesia",
  email: "gfaqikh@gmail.com",
  github: "https://github.com/gusti111",
  linkedin: "https://www.linkedin.com/in/gusty-faqikh/",
  jobstreet: "https://id.jobstreet.com/id/profiles/gusty-faqikh-xtrbyw9x3r",
  education: "D3 Teknik Informatika — Politeknik Negeri Pontianak",
  gpa: "3.84/4.00"
};

export const projects: Project[] = [
  {
    slug: "gurupro", name: "GuruPro", category: "Desktop",
    summary: "A teacher attendance and class management system with desktop and browser-based experiences.",
    description: "GuruPro is a school-management project with a Python and PyQt6 desktop client, a browser-based PWA, and a Firebase backend. The repository describes a trusted Cloud Functions API for authentication, authorization, class and student operations, attendance validation, and Firestore access. The README identifies the source repository as a project with desktop, browser, backend, security, and test components; production deployment and data migration are not claimed.",
    stack: ["Python", "PyQt6", "Firebase Cloud Functions", "Firebase Authentication", "Cloud Firestore", "HTML / CSS / JavaScript PWA"],
    highlights: ["Teacher sign-in and profile-oriented access", "Class, student, schedule, and attendance workflows", "Desktop client and browser-based PWA", "Trusted backend API with identity and attendance validation", "Python, Node.js, and Firestore Rules test suites"],
    role: "Project development", status: "Source repository with desktop, PWA, backend, and tests",
    repo: "https://github.com/gusti111/GuruPro", cover: "/assets/project-gurupro.svg", featured: true
  },
  {
    slug: "nexora", name: "NEXORA", category: "Web / Mobile",
    summary: "An internship logbook management system connecting students and academic supervisors.",
    description: "NEXORA is an academic team project focused on internship logbook workflows. Its recorded scope includes student, lecturer, field coordinator, and administrator roles, supported by a Laravel backend and a mobile client. The portfolio currently records a backend development contribution; a public repository link and implementation evidence have not yet been added here.",
    stack: ["Laravel", "PHP", "REST API", "Mobile Application", "Database Transactions"],
    highlights: ["Role-based workflow for academic stakeholders", "Logbook submission and validation", "Resubmission handling", "Backend development contribution recorded for the team project"],
    role: "Backend development contribution", status: "Academic team project",
    cover: "/assets/project-nexora.svg", featured: true
  },
  {
    slug: "kudapkita", name: "KudapKita", category: "Web",
    summary: "A snack storefront and owner workspace built around customer order requests.",
    description: "KudapKita combines a customer-facing snack storefront with a private owner workspace. The current main-branch README describes product discovery, search and category filtering, a browser-persisted cart, guest checkout, order-request creation, and an owner inbox for manual order and payment review. The project is an MVP under active development: product and inventory CRUD, payment gateway processing, automatic delivery pricing, and several operational modules are not complete production workflows.",
    stack: ["React 19", "TypeScript", "Vite 7", "Tailwind CSS 4", "Firebase Authentication", "Cloud Firestore"],
    highlights: ["Published product catalog with search and category filtering", "Cart with quantity adjustment and browser-local persistence", "Guest checkout that creates an order request", "Owner inbox for confirming totals and manually reviewing payment", "Order status and payment status are managed separately"],
    role: "Project development", status: "MVP under active development",
    repo: "https://github.com/gusti111/KudapKita", cover: "/assets/project-kudapkita.svg", featured: true
  },
  {
    slug: "ruang-barasuara", name: "Ruang Barasuara", category: "Web",
    summary: "A fan-made static website for music, stories, and live-show discovery.",
    description: "Ruang Barasuara is an independent fan-made, multi-page front-end project. The README describes home, about, music, tour-style listings, and contact pages, with embedded YouTube media and responsive navigation. It is not an official artist website, is not endorsed by the band or its management, and does not provide official ticketing or a live event database.",
    stack: ["HTML5", "CSS3", "JavaScript", "YouTube Embed", "Static Web Hosting"],
    highlights: ["Editorial-style home and about pages", "Album and music-content presentation with embedded media", "Tour-style event listings that require source verification", "Responsive navigation and reveal-on-scroll interactions"],
    role: "Project development", status: "Independent fan-made static front-end",
    repo: "https://github.com/gusti111/Ruang-Barasuara", cover: "/assets/project-ruang.svg"
  },
  {
    slug: "edutrack", name: "EduTrack", category: "Mobile",
    summary: "A Flutter student planner for academic tasks, schedules, and study routines.",
    description: "EduTrack is a Flutter application for organizing academic tasks, calendar views, study routines, dashboard summaries, profile settings, and notification experiences. Its repository describes Provider-based state management, Firebase Authentication, a Firestore REST client, Firebase Storage, and Firebase Cloud Messaging. Firebase-backed workflows must be validated against a configured project and its security rules before production use.",
    stack: ["Flutter", "Dart", "Provider", "Firebase Authentication", "Cloud Firestore REST API", "Firebase Cloud Messaging"],
    highlights: ["Email registration and sign-in with supported Google sign-in integration", "Academic task management, categories, priorities, and statuses", "Calendar views and dashboard summaries", "Profile, theme, language, and notification settings", "Repository includes Flutter tests for authentication and task repositories"],
    role: "Project development", status: "Academic Flutter application; Firebase setup required",
    repo: "https://github.com/gusti111/EduTrack", cover: "/assets/project-edutrack.svg"
  },
  {
    slug: "smap-project", name: "SMAP", category: "Desktop",
    summary: "A desktop workspace for image and video processing.",
    description: "SMAP (Smart Media Adaptive Processor) is a Python desktop application built with PySide6. Its repository describes FFmpeg-based video workflows, image-processing components, background task dispatching, output-directory selection, and SSIM-based image-quality validation. Available codecs and output options depend on the FFmpeg build installed on the host system.",
    stack: ["Python", "PySide6", "FFmpeg / ffprobe", "OpenCV", "scikit-image"],
    highlights: ["Video compression with configurable output parameters", "Image-processing operations through a dedicated module", "File selection and drag-and-drop-oriented workflows", "Background task dispatching to keep the interface responsive", "SSIM-based image-quality validation utilities"],
    role: "Project development", status: "Desktop application under development",
    repo: "https://github.com/gusti111/SMAP-Project", cover: "/assets/project-smap.svg"
  },
  {
    slug: "gsmartclass", name: "GSmartClass", category: "Desktop",
    summary: "A learning-support application concept.",
    description: "GSmartClass is retained as an additional project entry, but its current repository, implementation scope, and technical contribution have not yet been reviewed for this portfolio. Detailed feature and technology claims are intentionally withheld until that audit is complete.",
    stack: ["Implementation details to verify"],
    highlights: ["Learning-oriented project entry", "Repository and implementation review required before expanding this case study"],
    role: "Project contribution to be verified", status: "Details require verification",
    cover: "/assets/project-gsmartclass.svg"
  }
];

export const skillGroups = [
  { title: "Frontend Development", items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite", "Tailwind CSS"] },
  { title: "Backend & API", items: ["PHP", "Laravel", "REST API", "Firebase Cloud Functions"] },
  { title: "Mobile Application", items: ["Flutter", "Dart", "Provider"] },
  { title: "Desktop & Application", items: ["Python", "PyQt6", "PySide6"] },
  { title: "Database & Cloud", items: ["Firebase Authentication", "Cloud Firestore", "SQL"] },
  { title: "Tools & Practices", items: ["Git", "GitHub", "Responsive UI", "Database Design", "Testing", "FFmpeg"] }
];

export const experience = [
  { title: "IT Intern", organization: "Smart Computer", period: "January 2023 – July 2023", type: "Internship", details: ["Computer assembly and troubleshooting", "Windows operating system and software installation", "Customer assistance and technical support"] },
  { title: "Student Organization — IT Division", organization: "Politeknik Negeri Pontianak", period: "2023 – 2024 [confirm]", type: "Organization", details: ["Technical support for campus activities", "Support for equipment and network needs"] },
  { title: "Vice Chair — Interest & Talent Division", organization: "IKMADIKSI", period: "Period to confirm", type: "Organization", details: ["Organizational coordination and activity support"] }
];

export const education = [
  { title: "Diploma III in Informatics Engineering", organization: "Politeknik Negeri Pontianak", period: "2024 – Present", details: "Current GPA: 3.84/4.00 (owner-provided; verify against latest academic record)." }
];

export const certificates = [
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    year: "2026",
    note: "Foundational Python learning credential. Open LinkedIn to review the listed credential details.",
    href: profile.linkedin
  },
  {
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    year: "2026",
    note: "Further Python learning credential. Open LinkedIn to review the listed credential details.",
    href: profile.linkedin
  }
];