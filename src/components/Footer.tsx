import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-hero-bg)] border-t border-white/10 py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <Link href="/" className="font-display font-bold text-xl tracking-tight italic no-underline text-white">
              REV<span className="text-[var(--color-primary)]">ZONE</span>
            </Link>
            <p className="text-sm text-[var(--color-text-muted)] mt-3.5 leading-relaxed max-w-[280px]">
              In-depth automotive stories, expert reviews and the culture that drives us forward.
            </p>
          </div>
          {[
            { title: "Sections", items: ["News", "Reviews", "Features", "Guides"] },
            { title: "Shop", items: ["Merchandise", "Print Editions", "Gift Cards"] },
            { title: "Company", items: ["About", "Careers", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h5 className="font-display font-bold text-[11px] tracking-widest uppercase text-[var(--color-text-muted)] mb-4">{col.title}</h5>
              <ul className="list-none space-y-3">
                {col.items.map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-sm text-[var(--color-hero-text)] no-underline transition-colors hover:text-[var(--color-primary)]">{item}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center pt-7 text-xs text-[var(--color-text-muted)] flex-wrap gap-3">
          <span>&copy; {new Date().getFullYear()} RevZone. All rights reserved.</span>
          <div className="flex gap-3.5">
            {[
              { label: "Instagram", path: "M12 2.5c-5.2 0-9.5 4.3-9.5 9.5s4.3 9.5 9.5 9.5 9.5-4.3 9.5-9.5-4.3-9.5-9.5-9.5zm0 17.1c-4.2 0-7.6-3.4-7.6-7.6s3.4-7.6 7.6-7.6 7.6 3.4 7.6 7.6-3.4 7.6-7.6 7.6zm0-12.4c-2.6 0-4.8 2.1-4.8 4.8s2.1 4.8 4.8 4.8 4.8-2.1 4.8-4.8-2.1-4.8-4.8-4.8zm0 7.6c-1.5 0-2.8-1.2-2.8-2.8s1.2-2.8 2.8-2.8 2.8 1.2 2.8 2.8-1.2 2.8-2.8 2.8zM17.5 6.8c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1z" },
              { label: "YouTube", path: "M19.6 7.2c-.2-.8-.9-1.4-1.7-1.6C16.2 5.3 12 5.3 12 5.3s-4.2 0-5.9.3c-.8.2-1.5.8-1.7 1.6C4 8.9 4 12 4 12s0 3.1.4 4.8c.2.8.9 1.4 1.7 1.6 1.7.3 5.9.3 5.9.3s4.2 0 5.9-.3c.8-.2 1.5-.8 1.7-1.6.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15V9l5.3 3-5.3 3z" },
              { label: "X / Twitter", path: "M18.2 4H21l-6.1 7 7.2 9.5h-5.6l-4.4-5.8-5.1 5.8H2.7l6.6-7.5L2.7 4h5.7l4 5.3L18.2 4zm-1 14.6h1.7L6.9 5.3H5.1l12.1 13.3z" },
            ].map((s) => (
              <Link key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center transition-all hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] text-[var(--color-text-muted)]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d={s.path}/></svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
