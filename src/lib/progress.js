const KEY = "naturovae_progress_v1";

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { unlockedLevel: 1, badges: [], best: {} };
    return JSON.parse(raw);
  } catch {
    return { unlockedLevel: 1, badges: [], best: {} };
  }
}

export function saveProgress(p) {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function addBadge(p, badgeId) {
  if (!p.badges.includes(badgeId)) p.badges.push(badgeId);
  return p;
}
