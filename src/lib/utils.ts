export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.substring(0, length) + "...";
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const STORAGE_URL = "https://auymsqbphnrqzcartodx.supabase.co/storage/v1/object/public/uploads";

export function getImageUrl(filename: string | null): string | null {
  if (!filename) return null;
  return `${STORAGE_URL}/${filename}`;
}

export function readingTime(html: string | null): number {
  const words = stripHtml(html || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
