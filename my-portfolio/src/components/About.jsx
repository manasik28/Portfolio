const focusCards = [
  { title: "AUTOMATION", items: ["PowerShell", "YAML", "REST APIs"] },
  { title: "CLOUD", items: ["Azure", "VMs", "Key Vault"] },
  { title: "DELIVERY", items: ["Azure DevOps", "GitHub", "CI/CD"] },
];

export default function About() {
  return (
    <section id="about" className="section-band band-violet reveal">
      <div className="section-inner">
        <div className="gradient-bar" />
        <h2 className="text-3xl font-bold mb-6">About</h2>

        <div className="card p-6 mb-6 max-w-2xl">
          <p className="font-mono text-xs text-[var(--color-muted)] mb-3">$ cat about_me.txt</p>
          <p className="font-mono text-sm leading-7 text-[var(--color-ink)]">
            I'm a DevOps Engineer with ~3 years of experience working across
            automation, CI/CD, Azure and production support.
            <br /><br />
            I build deployment workflows, automate operational tasks,
            troubleshoot production issues and work with cloud infrastructure.
            <br /><br />
            <span className="text-[var(--color-accent-2)]">Currently focused on:</span>
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {focusCards.map((c) => (
            <div key={c.title} className="card p-4">
              <p className="font-mono text-xs text-[var(--color-accent)] tracking-widest mb-3">{c.title}</p>
              <ul className="space-y-1.5">
                {c.items.map((i) => (
                  <li key={i} className="font-mono text-xs text-[var(--color-muted)]">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
