"use client";

import { SessionUser } from "@/lib/auth";
import Sidebar from "./Sidebar";
import ThemeInit from "./ThemeInit";

export default function DashboardLayout({
  children,
  session,
  theme,
}: {
  children: React.ReactNode;
  session: SessionUser;
  theme: string;
}) {
  return (
    <>
      <ThemeInit theme={theme} />
      <div className="min-h-screen" style={{ backgroundColor: "var(--color-background)" }}>
        <Sidebar email={session.email} role={session.role}>
          {children}
        </Sidebar>
      </div>
    </>
  );
}
