"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SessionUser } from "@/lib/auth";

export default function Navbar({ session }: { session: SessionUser | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-background)] border-b border-[var(--color-border)]">
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between h-16">
        <Link href="/" className="font-display font-bold text-2xl tracking-tight italic no-underline text-[var(--color-text-primary)]">
          REV<span className="text-[var(--color-primary)]">ZONE</span>
        </Link>

        <nav>
          <ul className="flex items-center gap-1 list-none">
            <NavItem href="/" active={pathname === "/"}>Home</NavItem>
            <NavItem href={session ? "/artikel/tulis" : "/login"} active={pathname === "/artikel/tulis"}>Mulai Menulis</NavItem>
            <NavItem href="/kalkulator-kredit" active={pathname === "/kalkulator-kredit"}>Kalkulator</NavItem>
            <NavItem href="/specs" active={pathname.startsWith("/specs")}>Specs</NavItem>
            <NavItem href="/tentang-kami" active={pathname === "/tentang-kami"}>Tentang Kami</NavItem>
            {session && <NavItem href="/dashboard" active={pathname.startsWith("/dashboard")}>Dashboard</NavItem>}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          {session ? (
            <>
              <Link href="/api/auth/logout" className="font-display font-semibold text-xs tracking-widest uppercase no-underline text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors">Logout</Link>
              <span className="bg-[var(--color-hero-bg)] text-[var(--color-primary)] px-4 py-2 rounded-[10px] font-display font-bold text-xs tracking-wider flex items-center gap-2 shadow-sm">
                <i className="bi bi-person-circle"></i>
                {session.email}
              </span>
            </>
          ) : (
            <Link href="/login" className="btn-primary text-xs px-4 py-2">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}

function NavItem({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className={`font-display font-semibold text-xs tracking-widest uppercase no-underline pb-1.5 border-b-2 transition-all duration-200 ${
          active
            ? "text-[var(--color-primary)] border-[var(--color-primary)]"
            : "text-[var(--color-text-secondary)] border-transparent hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]"
        }`}
      >
        {children}
      </Link>
    </li>
  );
}
