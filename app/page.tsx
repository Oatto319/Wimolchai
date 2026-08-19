import SiteNav from "./components/SiteNav";

const skillGroups: { label: string; items: string[] }[] = [
  { label: "Programming Languages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "Dart"] },
  { label: "Frameworks & Platforms", items: ["Flutter", "Django", "Next.js", "Angular", "Bootstrap"] },
  { label: "Databases", items: ["MongoDB", "MySQL"] },
  { label: "Dev & QA Tools", items: ["VS Code", "GitHub", "Postman", "Docker"] },
  { label: "Design & Media", items: ["Figma", "Canva", "CapCut"] },
  { label: "Productivity", items: ["Excel", "Word", "Teams"] },
];

const contactRows = [
  { label: "Email", value: "finalprojectmbti@gmail.com", href: "mailto:finalprojectmbti@gmail.com" },
  { label: "GitHub", value: "ระบุลิงก์ GitHub", href: null },
  { label: "Phone", value: "ระบุเบอร์โทรศัพท์", href: null },
  { label: "Portfolio", value: "ระบุลิงก์เว็บผลงาน (ถ้ามี)", href: null },
];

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
          <h2 className="font-display mb-12 text-4xl font-bold text-foreground sm:text-5xl">
            Projects
          </h2>
          <div className="rounded-2xl border border-dashed border-border bg-surface/40 p-12 text-center">
            <p className="text-sm text-muted">
              ยังไม่มีโปรเจกต์ที่เพิ่มไว้ — ใส่ผลงานหรือโปรเจกต์ที่เคยทำที่นี่
            </p>
          </div>
        </section>

        {/* education */}
        <section id="education" className="scroll-mt-24 border-t border-border py-24 lg:py-32">
          <Eyebrow>Background</Eyebrow>
          <h2 className="font-display mb-12 text-4xl font-bold text-foreground sm:text-5xl">
            Education
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-4 rounded-2xl border border-dashed border-border bg-surface/40 p-8 text-sm text-muted">
            <p>สถาบัน / คณะ / สาขา — ระบุมหาวิทยาลัย คณะ และสาขา</p>
            <p>ชั้นปีที่ — ระบุชั้นปี</p>
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="scroll-mt-24 border-t border-border py-24 lg:py-32">
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="font-display mb-12 text-4xl font-bold text-foreground sm:text-5xl">
            Contact
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {contactRows.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <p className="mb-2 font-mono text-xs tracking-widest text-muted uppercase">
                  {row.label}
                </p>
                {row.href ? (
                  <a href={row.href} className="text-lg font-medium text-accent-strong hover:text-accent">
                    {row.value}
                  </a>
                ) : (
                  <p className="text-lg font-medium text-muted italic">{row.value}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center font-mono text-xs tracking-wide text-muted">
        © 2026 Wimolchai Danpasitphon
      </footer>
    </div>
  );
}
