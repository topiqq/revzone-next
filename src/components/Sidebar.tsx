"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

function getTheme(): string {
  if (typeof window !== "undefined") {
    return localStorage.getItem("revzone-theme") || "light";
  }
  return "light";
}

export default function Sidebar({ email, role, children }: { email: string; role: string; children?: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(getTheme());
    const handler = () => setTheme(getTheme());
    const customHandler = () => setTheme(getTheme());
    window.addEventListener("storage", handler);
    window.addEventListener("revzone-theme-change", customHandler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("revzone-theme-change", customHandler);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isAdmin = role === "admin";

  const allNavItems = isAdmin
    ? [
        { href: "/dashboard", icon: "bi-speedometer2", label: "Dashboard" },
        { href: "/dashboard/artikel", icon: "bi-file-earmark-text", label: "Artikel" },
        { href: "/dashboard/kategori", icon: "bi-tags", label: "Kategori" },
        { href: "/dashboard/reviews", icon: "bi-star", label: "Reviews" },
        { href: "/dashboard/specs", icon: "bi-car-front", label: "Specs Mobil" },
        { href: "/dashboard/penulis", icon: "bi-person-circle", label: "Penulis" },
        { href: "/dashboard/users", icon: "bi-people", label: "Users" },
        { href: "/dashboard/settings", icon: "bi-gear", label: "Pengaturan" },
      ]
    : [
        { href: "/dashboard", icon: "bi-speedometer2", label: "Dashboard" },
        { href: "/dashboard/artikel", icon: "bi-file-earmark-text", label: "Artikel" },
        { href: "/dashboard/settings", icon: "bi-gear", label: "Pengaturan" },
      ];

  const filteredNavItems = searchQuery
    ? allNavItems.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allNavItems;

  const sidebarLogoSrc = "/RevZoneMobilDark.svg";
  const topbarLogoSrc = theme === "dark" ? "/RevZoneDark.svg" : "/RevZoneLight.svg";

  return (
    <>
      <aside
        className={`fixed left-0 top-0 h-screen bg-[var(--color-surface)] border-r border-[var(--color-border)] z-40 transition-all duration-300 shadow-lg ${
          collapsed ? "w-16" : "w-72"
        } flex flex-col`}
      >
        <div className={`border-b border-[var(--color-border)] bg-[#2F3430] text-[#F6F5ED] relative overflow-hidden flex items-center ${
          collapsed ? "justify-center px-0" : "justify-between px-6"
        } py-4 min-h-16`}>
          {collapsed ? (
            <button
              onClick={() => setCollapsed(false)}
              className="text-[#F6F5ED] hover:text-[var(--color-primary)] p-1 rounded-lg border-none bg-none cursor-pointer transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="m20,4H4c-1.1,0-2,.9-2,2v12c0,1.1.9,2,2,2h16c1.1,0,2-.9,2-2V6c0-1.1-.9-2-2-2ZM4,6h6v12h-6V6Zm8,12V6h8v12s-8,0-8,0Z"/>
                <path d="M6 8H8V10H6z"/><path d="M6 12H8V14H6z"/>
              </svg>
            </button>
          ) : (
            <>
              <img src={sidebarLogoSrc} alt="RevZone" className="h-8 w-auto relative z-10" />
              <button
                onClick={() => setCollapsed(true)}
                className="text-[#F6F5ED] hover:text-[var(--color-primary)] p-1 rounded-lg border-none bg-none cursor-pointer transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="m20,4H4c-1.1,0-2,.9-2,2v12c0,1.1.9,2,2,2h16c1.1,0,2-.9,2-2V6c0-1.1-.9-2-2-2ZM4,6h6v12h-6V6Zm8,12V6h8v12s-8,0-8,0Z"/>
                  <path d="M6 8H8V10H6z"/><path d="M6 12H8V14H6z"/>
                </svg>
              </button>
            </>
          )}
        </div>

        {!collapsed && (
          <div className="px-4 py-3">
            <div className="relative">
              <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] text-sm"></i>
              <input
                type="text"
                placeholder="Cari menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 border border-[var(--color-border)] rounded-lg bg-[var(--color-surface-soft)] text-xs font-display text-[var(--color-text-primary)] transition-all focus:outline-none focus:border-[#B8FF2C] focus:shadow-[0_0_0_3px_rgba(184,255,44,0.15)] placeholder:text-[var(--color-text-muted)]"
              />
            </div>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto py-2">
          {!collapsed && filteredNavItems.length === 0 && searchQuery && (
            <div className="mx-4 my-6 text-center">
              <p className="text-xs font-display text-[var(--color-text-muted)]">Menu tidak ditemukan</p>
            </div>
          )}
          {filteredNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <div key={item.href} className={collapsed ? "mx-2 my-1" : "mx-2 my-0.5"}>
                <Link
                  href={item.href}
                  className={`flex items-center no-underline font-display font-semibold relative overflow-hidden transition-all duration-200 ${
                    collapsed
                      ? "justify-center p-2.5 rounded-lg text-sm"
                      : "px-3 py-2.5 rounded-lg text-xs tracking-wide uppercase"
                  } ${
                    isActive
                      ? "bg-[#B8FF2C] text-[#2F3430]"
                      : "text-[var(--color-text-secondary)] hover:text-[#2F3430] hover:bg-[#B8FF2C]/10"
                  }`}
                >
                  <i className={`bi ${item.icon} text-base relative z-10 ${isActive ? "text-[#2F3430]" : ""} ${collapsed ? "" : "mr-3"}`}></i>
                  {!collapsed && <span className="relative z-10">{item.label}</span>}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="border-t border-[var(--color-border)] bg-[var(--color-surface-soft)]" ref={menuRef}>
          {collapsed ? (
            <div className="flex justify-center py-3">
              <div className="w-8 h-8 rounded-full bg-[#2F3430] flex items-center justify-center text-[#B8FF2C] font-display font-bold text-xs uppercase cursor-pointer"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {email.charAt(0).toUpperCase()}
              </div>
              {menuOpen && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 bg-[var(--color-surface)] rounded-xl shadow-xl border border-[var(--color-border)] py-2 overflow-hidden">
                  <Link
                    href="/dashboard/settings"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-display font-semibold tracking-wide text-[var(--color-text-primary)] no-underline hover:bg-[#B8FF2C]/10 transition-colors"
                  >
                    <i className="bi bi-gear text-[var(--color-text-muted)]"></i>
                    Pengaturan
                  </Link>
                  <hr className="border-t border-[var(--color-divider)] my-1" />
                  <Link
                    href="/api/auth/logout"
                    className="flex items-center gap-3 px-4 py-3 text-sm font-display font-semibold tracking-wide text-red-600 no-underline hover:bg-red-50 transition-colors"
                  >
                    <i className="bi bi-box-arrow-right"></i>
                    Logout
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 min-w-[32px] shrink-0 rounded-full bg-[#2F3430] flex items-center justify-center text-[#B8FF2C] font-display font-bold text-xs uppercase">
                  {email.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h6 className="text-xs font-display font-semibold text-[var(--color-text-primary)] truncate uppercase tracking-wide">{isAdmin ? "Admin" : "User"}</h6>
                  <p className="text-[10px] text-[var(--color-text-muted)] truncate">{email}</p>
                </div>
              </div>
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] text-base p-1 rounded-lg border-none bg-none cursor-pointer transition-all"
                >
                  <i className="bi bi-three-dots-vertical"></i>
                </button>
                {menuOpen && (
                  <div className="absolute bottom-full right-0 mb-2 w-44 bg-[var(--color-surface)] rounded-xl shadow-xl border border-[var(--color-border)] py-2 overflow-hidden">
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-display font-semibold tracking-wide text-[var(--color-text-primary)] no-underline hover:bg-[#B8FF2C]/10 transition-colors"
                    >
                      <i className="bi bi-gear text-[var(--color-text-muted)]"></i>
                      Pengaturan
                    </Link>
                    <hr className="border-t border-[var(--color-divider)] my-1" />
                    <Link
                      href="/api/auth/logout"
                      className="flex items-center gap-3 px-4 py-3 text-sm font-display font-semibold tracking-wide text-red-600 no-underline hover:bg-red-50 transition-colors"
                    >
                      <i className="bi bi-box-arrow-right"></i>
                      Logout
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </aside>

      <div className={`flex flex-col min-h-screen transition-all duration-300 ${collapsed ? "ml-16" : "ml-72"}`}>
        <header className="bg-[var(--color-surface)] border-b border-[var(--color-border)] px-8 py-4 sticky top-0 z-30 backdrop-blur-md shrink-0">
          <div className="flex items-center justify-between">
            <a href="/"><img src={topbarLogoSrc} alt="RevZone" className="h-5 w-auto" /></a>
            <div className="flex items-center gap-4">
              <div className="relative">
                <button className="btn btn-link no-underline text-[var(--color-text-muted)]">
                  <i className="bi bi-person-circle text-2xl"></i>
                </button>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-8 pt-6 animate-fade-in">
          {children}
        </main>
      </div>
    </>
  );
}
