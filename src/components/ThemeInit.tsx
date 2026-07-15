"use client";

import { useEffect } from "react";

export default function ThemeInit({ theme }: { theme: string }) {
  useEffect(() => {
    const saved = localStorage.getItem("revzone-theme");
    if (saved) {
      document.documentElement.setAttribute("data-theme", saved === "dark" ? "dark" : "light");
    } else {
      document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    }
  }, [theme]);

  return null;
}
