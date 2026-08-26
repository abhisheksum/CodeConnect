const STORAGE_KEY = "codeconnect-cs-progress";

export type ProgressMap = Record<string, boolean>;

export function getProgressMap(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function setTopicComplete(topicKey: string, complete: boolean): ProgressMap {
  const next = { ...getProgressMap(), [topicKey]: complete };
  if (!complete) {
    delete next[topicKey];
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("codeconnect-progress"));
  return next;
}

export function topicKey(subjectId: string, topicId: string): string {
  return `${subjectId}:${topicId}`;
}

export function subjectProgress(
  subjectId: string,
  topicIds: string[],
  map: ProgressMap
): { completed: number; total: number; percent: number } {
  const completed = topicIds.filter((id) => map[topicKey(subjectId, id)]).length;
  const total = topicIds.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}
