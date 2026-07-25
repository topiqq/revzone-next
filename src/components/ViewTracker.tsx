"use client";

import { useEffect } from "react";

export default function ViewTracker({ artikelId }: { artikelId: number }) {
  useEffect(() => {
    fetch(`/api/artikel/${artikelId}/view`, { method: "POST" }).catch(() => {});
  }, [artikelId]);

  return null;
}
