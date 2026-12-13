export const RECENTLY_VIEWED_KEY = "electro_recently_viewed_v1";

export function trackRecentlyViewed(productId: number): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
    const existing = raw ? (JSON.parse(raw) as number[]) : [];
    const next = [productId, ...existing.filter((id) => id !== productId)].slice(
      0,
      10
    );
    window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent("electro:viewed"));
  } catch {
    // Ignore storage failures
  }
}

export function getRecentlyViewedIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => typeof n === "number")
      : [];
  } catch {
    return [];
  }
}
