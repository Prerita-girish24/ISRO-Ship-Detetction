export interface ActivityItem {
  title: string;
  type: string;
  timestamp: string;
}

const STORAGE_KEY = "harboriq_recent_activity";

export function addRecentActivity(
  activity: ActivityItem
) {
  if (typeof window === "undefined") return;

  const existing = localStorage.getItem(
    STORAGE_KEY
  );

  const parsed: ActivityItem[] = existing
    ? JSON.parse(existing)
    : [];

  const updated = [
    activity,
    ...parsed,
  ].slice(0, 10);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
}

export function getRecentActivity(): ActivityItem[] {
  if (typeof window === "undefined") return [];

  const existing = localStorage.getItem(
    STORAGE_KEY
  );

  return existing ? JSON.parse(existing) : [];
}