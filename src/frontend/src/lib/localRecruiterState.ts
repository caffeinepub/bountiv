const SHORTLIST_KEY_PREFIX = 'bountiv_shortlist_';

export function getShortlist(recruiterId: string): string[] {
  try {
    const data = localStorage.getItem(`${SHORTLIST_KEY_PREFIX}${recruiterId}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addToShortlist(recruiterId: string, studentId: string): void {
  const shortlist = getShortlist(recruiterId);
  if (!shortlist.includes(studentId)) {
    shortlist.push(studentId);
    localStorage.setItem(`${SHORTLIST_KEY_PREFIX}${recruiterId}`, JSON.stringify(shortlist));
  }
}

export function removeFromShortlist(recruiterId: string, studentId: string): void {
  const shortlist = getShortlist(recruiterId);
  const filtered = shortlist.filter(id => id !== studentId);
  localStorage.setItem(`${SHORTLIST_KEY_PREFIX}${recruiterId}`, JSON.stringify(filtered));
}

export function isInShortlist(recruiterId: string, studentId: string): boolean {
  const shortlist = getShortlist(recruiterId);
  return shortlist.includes(studentId);
}
