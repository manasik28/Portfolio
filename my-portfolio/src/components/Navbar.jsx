export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B1220]/85 backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="max-w-4xl mx-auto px-6 py-4 flex gap-6 font-mono text-xs text-[var(--color-muted)]">
        <a href="#about" className="hover:text-[var(--color-accent-2)] transition">about</a>
        <a href="#skills" className="hover:text-[var(--color-accent-2)] transition">skills</a>
        <a href="#projects" className="hover:text-[var(--color-accent-2)] transition">projects</a>
        <a href="#changelog" className="hover:text-[var(--color-accent-2)] transition">changelog</a>
        <a href="#contact" className="hover:text-[var(--color-accent-2)] transition">contact</a>
      </div>
    </nav>
  );
}
