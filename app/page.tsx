import PhoneCard from "./components/PhoneCard";
import ScreenshotGallery from "./components/ScreenshotGallery";
import SiteNav from "./components/SiteNav";

const screenshots = [
  { src: "/projects/login.png", caption: "Login & Register" },
  { src: "/projects/who-are-you.png", caption: "Role Selection" },
  { src: "/projects/avatar-select.png", caption: "Avatar Picker" },
  { src: "/projects/HomePage.png", caption: "Home" },
  { src: "/projects/mbti-types.png", caption: "MBTI Type Reference" },
];

const skillGroups: { label: string; items: string[] }[] = [
  { label: "Programming Languages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "Dart"] },
  { label: "Frameworks & Platforms", items: ["Flutter", "Django", "Next.js", "Angular", "Bootstrap"] },
  { label: "Databases", items: ["MongoDB", "MySQL"] },
  { label: "Dev & QA Tools", items: ["VS Code", "GitHub", "Postman", "Docker"] },
  { label: "Design & Media", items: ["Figma", "Canva", "CapCut"] },
  { label: "Productivity", items: ["Excel", "Word", "Teams"] },
];

const project = {
  title: "Team Matching Application",
  description:
    "A web application that helps educators form balanced student teams based on MBTI personality analysis, featuring quiz templates, automated team matching, and real-time room management.",
  roles: [
    {
      role: "Software Tester",
      subtitle: "QA / Software Testing",
      description:
        "Independent QA pass on a live Next.js/MongoDB team-matching application — test planning, test case design, defect discovery, and automated regression testing.",
      highlights: [
        "Wrote a full test plan and 41 black-box test cases across 7 modules: auth, room creation, join flow, matching engine, leader selection, chat, and evaluation",
        "Performed static code review across the entire API layer and business logic, tracing authorization checks, validation rules, and race conditions",
        "Identified and documented 7 defects (2 High, 2 Medium, 3 Low) with exact repro steps, expected-vs-actual behavior, and file-level evidence",
        "Found a High-severity integrity bug where a client-computed \"team leader\" suggestion could be spoofed via a direct API call, bypassing the intended server-side scoring",
        "Built 56 new automated unit tests (Vitest) and a regression test that reproduces a real bug end-to-end against the live API route",
      ],
      tech: ["Vitest", "TypeScript", "Manual / Black-box Testing", "API Testing", "Code Review"],
    },
    {
      role: "Developer",
      subtitle: "Full-Stack Development",
      description:
        "Built and designed the product end to end — from the matching engine to every screen a user touches.",
      highlights: [
        "Developed and built a full-stack web application using Next.js, TypeScript, and MongoDB",
        "Designed and developed UI for all major pages, including home, templates, question flow, team view, and result screens",
        "Built the server-side team-matching engine — a greedy construction + local-search algorithm that balances MBTI diversity with peer-evaluation history",
        "Implemented authentication, session handling, and real-time room/ready-status updates",
        "Crafted interactive components such as buttons, cards, modals, and navigation with a focus on usability and visual consistency",
        "Ensured responsive design across desktop and mobile devices",
      ],
      tech: ["TypeScript", "Next.js", "MongoDB", "JavaScript", "CSS"],
    },
  ],
};

const projectLink = "https://persona-link-one.vercel.app/";

const contactLinks: {
  label: string;
  value: string;
  href: string;
  icon: "mail" | "phone" | "github" | "line";
  external: boolean;
}[] = [
  {
    label: "Email",
    value: "oattowimolchai@gmail.com",
    href: "mailto:oattowimolchai@gmail.com",
    icon: "mail",
    external: false,
  },
  {
    label: "Phone",
    value: "092-550-3327",
    href: "tel:+66925503327",
    icon: "phone",
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/Oatto319",
    href: "https://github.com/Oatto319",
    icon: "github",
    external: true,
  },
  {
    label: "LINE",
    value: "Add me on LINE",
    href: "https://line.me/ti/p/ugIoxi-xhM",
    icon: "line",
    external: true,
  },
];

function ContactIcon({ name }: { name: "mail" | "phone" | "github" | "line" }) {
  if (name === "mail") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.2c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 font-mono text-xs tracking-[0.3em] text-accent uppercase">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteNav />

      {/* hero — full viewport */}
      <section
        id="about"
        className="relative flex min-h-[100dvh] scroll-mt-24 flex-col justify-center overflow-hidden px-6 sm:px-12 lg:px-20"
      >
        <div
          aria-hidden
          className="animate-drift pointer-events-none absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--glow-1), transparent 70%)" }}
        />
        <div
          aria-hidden
          className="animate-drift-slow pointer-events-none absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--glow-2), transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h1
              className="reveal font-display text-balance text-5xl leading-[1.02] font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0ms" }}
            >
              Wimolchai
              <br />
              Danpasitphon
            </h1>

            <p
              className="reveal mt-6 text-xl font-medium text-accent-strong"
              style={{ animationDelay: "160ms" }}
            >
              Software Tester &amp; Developer
            </p>

            <p
              className="reveal mt-5 max-w-xl text-[15px] leading-relaxed text-muted"
              style={{ animationDelay: "220ms" }}
            >
              <strong className="font-semibold text-foreground">Software Tester</strong> และ{" "}
              <strong className="font-semibold text-foreground">Developer</strong> ที่สนใจงานทั้งสองด้านควบคู่กัน
              ถนัดเขียนโปรแกรมฝั่ง Web และ Mobile ด้วย JavaScript, TypeScript, Python และ Dart
              พร้อมทั้งตรวจสอบคุณภาพซอฟต์แวร์ด้วยเครื่องมืออย่าง Postman มีความละเอียดรอบคอบ
              ชอบเรียนรู้เทคโนโลยีใหม่อยู่เสมอ และพร้อมนำทักษะที่มีไปใช้งานจริงในสายงานฝึกงาน
            </p>

            <div
              className="reveal mt-9 flex flex-wrap gap-4"
              style={{ animationDelay: "280ms" }}
            >
              <a
                href="#contact"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#08080d] transition-transform hover:scale-[1.03] hover:bg-accent-strong"
              >
                ติดต่อฉัน
              </a>
              <a
                href="#skills"
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent-strong"
              >
                ดูทักษะทั้งหมด
              </a>
            </div>
          </div>

          <div
            className="reveal relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
            style={{ animationDelay: "200ms" }}
          >
            <div
              aria-hidden
              className="animate-spin-slow absolute inset-0 rounded-full opacity-70"
              style={{
                background:
                  "conic-gradient(from 0deg, var(--accent), transparent 30%, transparent 70%, var(--accent))",
                maskImage: "radial-gradient(circle, transparent 62%, black 64%)",
                WebkitMaskImage: "radial-gradient(circle, transparent 62%, black 64%)",
              }}
            />
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#20224a] via-[#2c2f6b] to-accent shadow-[0_0_80px_-10px_rgba(139,147,224,0.55)]" />
            <span className="font-display relative text-6xl font-extrabold text-foreground sm:text-7xl">
              WD
            </span>
          </div>
        </div>

        <a
          href="#skills"
          aria-label="เลื่อนลงไปดูทักษะ"
          className="animate-bob absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-accent-strong"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" aria-hidden>
            <path d="M1 1L7 19L13 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 sm:px-12 lg:px-20">
        {/* skills */}
        <section id="skills" className="scroll-mt-24 border-t border-border py-24 lg:py-32">
          <Eyebrow>What I work with</Eyebrow>
          <h2 className="font-display mb-12 text-4xl font-bold text-foreground sm:text-5xl">
            Skills
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="group rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface-2"
              >
                <p className="mb-4 font-mono text-xs tracking-widest text-muted uppercase transition-colors group-hover:text-accent-strong">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-foreground/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* projects */}
        <section id="projects" className="scroll-mt-24 border-t border-border py-24 lg:py-32">
          <Eyebrow>Selected work</Eyebrow>
          <h2 className="mb-12 font-display text-4xl font-bold text-foreground sm:text-5xl">
            Projects
          </h2>

          <div className="group relative rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent/50 sm:p-10">
            <a
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`เปิดเว็บ ${project.title} (${projectLink})`}
              className="absolute inset-0 rounded-2xl"
            />

            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                {project.title}
              </h3>
              <svg
                width="18"
                height="18"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden
                className="mt-2 shrink-0 text-muted transition-colors group-hover:text-accent-strong"
              >
                <path
                  d="M3 11L11 3M11 3H4.5M11 3V9.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-10 flex flex-col divide-y divide-border">
              {project.roles.map((role) => (
                <div key={role.role} className="py-10 first:pt-0 last:pb-0">
                  <span className="mb-4 inline-flex w-fit items-center rounded-full border border-accent/40 px-3 py-1 font-mono text-[11px] tracking-widest text-accent-strong uppercase">
                    {role.role} version
                  </span>

                  <p className="mb-4 text-sm font-medium text-muted">{role.subtitle}</p>

                  <p className="mb-5 max-w-2xl text-[15px] leading-relaxed text-muted">
                    {role.description}
                  </p>

                  <ul className="mb-6 flex flex-col gap-2.5">
                    {role.highlights.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {role.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-border pt-10">
              <ScreenshotGallery shots={screenshots} />
            </div>
          </div>
        </section>

        {/* education */}
        <section id="education" className="scroll-mt-24 border-t border-border py-24 lg:py-32">
          <Eyebrow>Background</Eyebrow>
          <h2 className="font-display mb-12 text-4xl font-bold text-foreground sm:text-5xl">
            Education
          </h2>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  B.Sc. Computer Science
                </h3>
                <p className="mt-1.5 text-base font-medium text-accent-strong">
                  Sisaket Rajabhat University
                </p>
              </div>
              <span className="rounded-full border border-accent/40 px-3 py-1 font-mono text-[11px] tracking-widest text-accent-strong uppercase">
                2023 — Present
              </span>
            </div>
            <p className="mt-6 border-t border-border pt-6 text-sm text-muted">
              Faculty of Liberal Arts and Science · Sisaket, Thailand
            </p>
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="scroll-mt-24 border-t border-border py-24 lg:py-32">
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="font-display mb-12 text-4xl font-bold text-foreground sm:text-5xl">
            Contact
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {contactLinks.map((link) =>
              link.icon === "phone" ? (
                <PhoneCard key={link.label} number={link.value} tel={link.href} />
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent-strong">
                    <ContactIcon name={link.icon} />
                  </span>
                  <div>
                    <p className="mb-1.5 font-mono text-xs tracking-widest text-muted uppercase">
                      {link.label}
                    </p>
                    <p className="text-sm font-medium text-foreground transition-colors group-hover:text-accent-strong">
                      {link.value}
                    </p>
                  </div>
                </a>
              )
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center font-mono text-xs tracking-wide text-muted">
        © 2026 Wimolchai Danpasitphon
      </footer>
    </div>
  );
}
