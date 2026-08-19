import { useEffect, useState } from "react";
import { ArrowRight, Download, Send, Cloud, Box, Activity, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const lines = [
  { text: "$ whoami", isOutput: false },
  { text: "your_name", isOutput: true },
  { text: "$ cat role.txt", isOutput: false },
  { text: "Junior DevOps Engineer", isOutput: true },
];

export default function Hero() {
  const [rendered, setRendered] = useState([]);

  useEffect(() => {
    let li = 0;
    let ci = 0;
    let cancelled = false;

    function tick() {
      if (cancelled || li >= lines.length) return;
      const currentLine = lines[li];
      const text = currentLine.text;
      setRendered((prev) => {
        const next = [...prev];
        next[li] = text.slice(0, ci + 1);
        return next;
      });
      ci++;
      if (ci < text.length) {
        setTimeout(tick, currentLine.isOutput ? 20 : 45);
      } else {
        li++;
        ci = 0;
        if (li < lines.length) {
          setTimeout(tick, lines[li].isOutput ? 20 : 45);
        }
      }
    }
    tick();
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center relative">
        {/* LEFT SIDE */}
        <div>
          <div className="pill-badge mb-6">
            <span className="pill-dot" />
            Currently Working in DevOps
          </div>

          <p className="text-2xl text-[var(--color-muted)] mb-1">Hi, I'm</p>
          <h1 className="text-6xl font-bold mb-4 leading-[1.05]">
            <span>Your</span> <span className="hero-gradient">Name</span>
          </h1>

          <p className="text-lg mb-6">
            <span className="text-[var(--color-accent-2)] font-medium">DevOps Trainee</span>
            <span className="text-[var(--color-muted)]"> &nbsp;|&nbsp; Aspiring DevOps Engineer</span>
          </p>

          <p className="text-[var(--color-muted)] text-base leading-7 mb-8 max-w-md">
            Learning and building with DevOps tools & technologies to automate, deploy and
            monitor scalable applications. Passionate about cloud infrastructure, containers,
            CI/CD and reliable deployments.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a href="#projects" className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold">
              View My Work <ArrowRight size={16} />
            </a>
            <a href="/resume.pdf" className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold">
              <Download size={16} /> Download Resume
            </a>
            <a href="#contact" className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold">
              <Send size={16} /> Contact Me
            </a>
          </div>

          <p className="text-xs text-[var(--color-muted)] mb-3">Find me on</p>
          <div className="flex gap-3 mb-8">
	<a href="https://github.com/manasik28" target="_blank" rel="noreferrer" className="icon-btn"><FaGithub size={18} /></a>
	<a href="https://www.linkedin.com/in/manasi-khairnar-a50731212/" target="_blank" rel="noreferrer" className="icon-btn"><FaLinkedin size={18} /></a>
            <a href="mailto:you@example.com" className="icon-btn"><Mail size={18} /></a>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="tech-chip"><Box size={14} /> Linux</span>
            <span className="tech-chip"><Cloud size={14} /> Azure</span>
            <span className="tech-chip"><Box size={14} /> Docker</span>
            <span className="tech-chip"><Activity size={14} /> CI/CD</span>
          </div>
        </div>

        {/* RIGHT SIDE — devops panel */}
        <div className="devops-panel">
          <div className="devops-panel-bar">
            <span className="panel-dot" style={{ background: "#EF4444" }} />
            <span className="panel-dot" style={{ background: "#F59E0B" }} />
            <span className="panel-dot" style={{ background: "#22C55E" }} />
            <span className="font-mono text-xs text-[var(--color-muted)] ml-2">devops@portfolio:~</span>
            <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-emerald)]">
              <span className="live-dot" /> LIVE
            </span>
          </div>

          <div className="orbit-stage">
            <div className="orbit-glow" />
            <div className="orbit-ring r1" />
            <div className="orbit-ring r2" />
            <div className="orbit-ring r3" />

            <div className="orbit-chip" style={{ top: 20, left: 10 }}>
              <Box size={16} className="text-[var(--color-accent-2)]" />
              <div>
                <p className="text-xs font-semibold">CODE</p>
                <p className="text-[10px] text-[var(--color-muted)]">Build &amp; Commit</p>
              </div>
            </div>

            <div className="orbit-chip" style={{ bottom: 10, right: 10, animationDelay: "1.5s" }}>
              <Activity size={16} className="text-[var(--color-accent)]" />
              <div>
                <p className="text-xs font-semibold">MONITOR</p>
                <p className="text-[10px] text-[var(--color-muted)]">Observe &amp; Improve</p>
              </div>
            </div>
          </div>

          <div className="px-5 py-4 border-t border-[var(--color-border)] font-mono text-xs text-[var(--color-muted)]">
            <span className="text-[var(--color-accent-2)] font-semibold">DEVOPS</span>&nbsp; Automate • Deploy • Monitor
          </div>
        </div>
      </div>

      {/* terminal typing card, kept from earlier build, tucked below the fold of this section */}
      <div className="max-w-6xl mx-auto mt-14">
        <div className="card p-6 font-mono text-sm max-w-md">
          {rendered.map((line, i) => (
            <div key={i} className={lines[i]?.isOutput ? "text-[var(--color-accent-2)]" : "text-[var(--color-ink)]"}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
