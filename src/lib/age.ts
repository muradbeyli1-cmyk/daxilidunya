import type { AgeGroup } from "./types";

export function calcAge(birthDate: string, now = new Date()): number {
  const [y, m, d] = birthDate.split("-").map(Number);
  let age = now.getFullYear() - y;
  const hadBirthday = now.getMonth() + 1 > m || (now.getMonth() + 1 === m && now.getDate() >= d);
  if (!hadBirthday) age -= 1;
  return age;
}

export function ageGroupOf(age: number): AgeGroup {
  if (age <= 9) return "7-9";
  if (age <= 12) return "10-12";
  if (age <= 17) return "13-17";
  return "18+";
}

export const AGE_LABEL: Record<AgeGroup, string> = {
  "7-9": "7–9 yaş (kiçik məktəbli)",
  "10-12": "10–12 yaş (ibtidai/orta mərhələ)",
  "13-17": "13–17 yaş (yeniyetmə)",
  "18+": "18+ (yetkin)",
};

export const clamp = (n: number, a = 0, b = 100) => Math.max(a, Math.min(b, n));

export function isValidDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d && dt.getTime() < Date.now();
}
