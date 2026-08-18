export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-[var(--color-border)]">
      <div className="max-w-4xl mx-auto px-6 py-4 flex gap-6 font-mono text-xs text-[var(--color-muted)]">
        <a href="#about" className="hover:text-[var(--color-ink)] transition">about</a>
        <a href="#skills" className="hover:text-[var(--color-ink)] transition">skills</a>
        <a href="#projects" className="hover:text-[var(--color-ink)] transition">projects</a>
        <a href="#changelog" className="hover:text-[var(--color-ink)] transition">changelog</a>
        <a href="#contact" className="hover:text-[var(--color-ink)] transition">contact</a>
      </div>
    </nav>
  );
}
