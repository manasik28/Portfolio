import { Award, Calendar, Hash, ExternalLink } from "lucide-react";

const certs = [
  {
    title: "Getting Started with Docker",
    subtitle: "Docker",
    description: "Certificate demonstrating foundational knowledge and understanding of Docker and containerization.",
    issued: "13 July 2026",
    code: "10464322",
    image: "/certs/docker-cert.png",
    verifyUrl: "https://your-cert-link-here.com",
  },
  {
    title: "Azure Fundamentals",
    subtitle: "Microsoft Azure",
    description: "Certificate covering fundamental cloud concepts and Microsoft Azure fundamentals.",
    issued: "20 July 2026",
    code: "10490230",
    image: "/certs/azure-cert.png",
    verifyUrl: "https://your-cert-link-here.com",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section band-amber reveal">
      <div className="gradient-bar" />
      <p className="font-mono text-xs text-[var(--color-accent-2)] tracking-widest mb-2 text-center">CERTIFICATIONS</p>
      <h2 className="text-3xl font-bold mb-10 text-center">My <span className="gradient-text">Certifications</span></h2>

      <div className="grid md:grid-cols-2 gap-6">
        {certs.map((c) => (
          <div key={c.code} className="card overflow-hidden">
            <div className="p-4">
              <span className="badge badge-cyan mb-3 inline-block">CERTIFICATE</span>
              <div className="rounded-lg overflow-hidden border border-[var(--color-border)]">
                <img src={c.image} alt={c.title} className="w-full h-48 object-cover" />
              </div>
            </div>

            <div className="px-5 pb-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="icon-btn shrink-0"><Award size={18} /></div>
                <div>
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-xs text-[var(--color-muted)]">{c.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-[var(--color-muted)] mb-4">{c.description}</p>

              <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4 mb-4">
                <div>
                  <p className="font-mono text-[10px] text-[var(--color-muted)] tracking-widest mb-1 flex items-center gap-1"><Calendar size={11} /> ISSUED</p>
                  <p className="text-xs">{c.issued}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] text-[var(--color-muted)] tracking-widest mb-1 flex items-center gap-1 justify-end"><Hash size={11} /> CERTIFICATE CODE</p>
                  <p className="font-mono text-xs">{c.code}</p>
                </div>
              </div>

              <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="btn-outline w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold">
                <ExternalLink size={14} /> View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
