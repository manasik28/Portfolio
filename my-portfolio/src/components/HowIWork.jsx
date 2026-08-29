import { Zap, UploadCloud, Eye, Wrench, TrendingUp, BarChart3, Share2, FileText } from "lucide-react";

const steps = [
  { n: "01", icon: Zap, title: "Automate", desc: "Eliminate repetitive manual tasks." },
  { n: "02", icon: UploadCloud, title: "Deploy", desc: "Build predictable and repeatable delivery pipelines." },
  { n: "03", icon: Eye, title: "Observe", desc: "Monitor applications and infrastructure." },
  { n: "04", icon: Wrench, title: "Troubleshoot", desc: "Investigate failures using logs, metrics and incidents." },
  { n: "05", icon: TrendingUp, title: "Improve", desc: "Learn from failures and continuously improve reliability." },
];

function Hex({ step }) {
  return (
    <div className="hex-outer">
      <div className="hex-inner">
        <p className="hex-num">{step.n}</p>
        <p className="hex-title">{step.title}</p>
        <p className="hex-desc">{step.desc}</p>
      </div>
    </div>
  );
}

export default function HowIWork() {
  return (
    <section id="how-i-work" className="section-band hex-section reveal">
      {/* decorative network background */}
      <svg className="hex-network" viewBox="0 0 1000 500" preserveAspectRatio="none">
        <g stroke="#1E5A6B" strokeWidth="1" opacity="0.6">
          <line x1="40" y1="60" x2="180" y2="140" />
          <line x1="180" y1="140" x2="120" y2="260" />
          <line x1="120" y1="260" x2="260" y2="320" />
          <line x1="800" y1="80" x2="900" y2="180" />
          <line x1="900" y1="180" x2="840" y2="300" />
          <line x1="700" y1="60" x2="800" y2="80" />
          <line x1="60" y1="400" x2="180" y2="440" />
        </g>
        <g fill="#22D3EE" opacity="0.7">
          <circle cx="40" cy="60" r="2.5" />
          <circle cx="180" cy="140" r="2.5" />
          <circle cx="120" cy="260" r="2.5" />
          <circle cx="260" cy="320" r="2.5" />
          <circle cx="800" cy="80" r="2.5" />
          <circle cx="900" cy="180" r="2.5" />
          <circle cx="840" cy="300" r="2.5" />
          <circle cx="700" cy="60" r="2.5" />
          <circle cx="60" cy="400" r="2.5" />
          <circle cx="180" cy="440" r="2.5" />
        </g>
      </svg>

      <div className="section-inner relative">
        <div className="gradient-bar" />
        <p className="font-mono text-xs text-[var(--color-accent-2)] tracking-widest mb-2">HOW I APPROACH DELIVERY</p>
        <h2 className="text-3xl font-bold mb-12">How I Work</h2>

        <div className="hex-grid">
          <div className="hex-col">
            <Hex step={steps[0]} />
            <Hex step={steps[1]} />
          </div>
          <div className="hex-col-center">
            <Hex step={steps[2]} />
          </div>
          <div className="hex-col">
            <Hex step={steps[3]} />
            <Hex step={steps[4]} />
          </div>
        </div>

        {/* decorative floating tech icons, like the reference */}
        <div className="hex-deco-icon hidden lg:flex" style={{ top: "10%", right: "2%" }}>
          <BarChart3 size={22} />
        </div>
        <div className="hex-deco-icon hidden lg:flex" style={{ top: "38%", right: "-2%", animationDelay: "1s" }}>
          <Share2 size={22} />
        </div>
        <div className="hex-deco-icon hidden lg:flex" style={{ top: "62%", right: "6%", animationDelay: "2s" }}>
          <FileText size={22} />
        </div>
      </div>
    </section>
  );
}
