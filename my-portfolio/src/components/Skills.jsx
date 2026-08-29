const skillGroups = [
  { title: "Cloud", items: ["Azure", "Azure VMs", "Key Vault", "Blob Storage"] },
  { title: "CI/CD", items: ["Azure DevOps", "GitHub Actions", "YAML Pipelines"] },
  { title: "Containers", items: ["Docker", "Kubernetes", "Terraform"] },
  { title: "Automation", items: ["PowerShell", "REST APIs", "Git"] },
  { title: "Operations", items: ["Production Support", "Incident Management", "Monitoring", "Troubleshooting"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-band band-cyan reveal">
      <div className="section-inner">
        <div className="gradient-bar" />
        <p className="font-mono text-xs text-[var(--color-accent-2)] tracking-widest mb-2">TECH STACK</p>
        <h2 className="text-3xl font-bold mb-2 text-center">The Skills Data Stream</h2>
        <p className="text-center text-sm text-[var(--color-muted)] mb-12">What I actually work with, day to day</p>

        <div className="timeline-wrap">
          <div className="timeline-line" />
          {skillGroups.map((g, i) => {
            const side = i % 2 === 0 ? "side-left" : "side-right";
            return (
              <div key={g.title} className={"timeline-row " + side}>
                <div className="timeline-dot-col"><div className="timeline-dot" /></div>
                <div className="timeline-content">
                  <p className="timeline-title">{g.title}</p>
                  <div className="timeline-badges">
                    {g.items.map((item) => (
                      <span key={item} className="badge badge-cyan">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
