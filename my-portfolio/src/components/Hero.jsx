import { useEffect, useState } from "react";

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
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="font-mono text-xs text-[var(--color-accent)] mb-3">STATUS: OPEN_TO_WORK</p>
          <h1 className="text-5xl font-bold mb-4"><span className="gradient-text">Your Name</span></h1>
          <p className="text-[var(--color-muted)] text-lg mb-6">Junior DevOps Engineer focused on CI/CD, containers, and cloud infrastructure.</p>
          <a href="#projects" className="inline-block px-5 py-2.5 rounded-lg text-white text-sm font-semibold gradient-btn">View Projects</a>
        </div>
        <div className="card p-6 font-mono text-sm">
          {rendered.map((line, i) => (
            <div key={i} className={lines[i]?.isOutput ? "text-[var(--color-accent)]" : "text-[var(--color-ink)]"}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
