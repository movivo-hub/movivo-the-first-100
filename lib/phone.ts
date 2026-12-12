function phoneDigits(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 13 && digits.startsWith("55")
    ? digits.slice(2)
    : digits;
}
const areaCodes = new Set(
  "11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99".split(
    " ",
  ),
);
export function normalizePhone(value: string): string | null {
  const digits = phoneDigits(value);
  return /^\d{2}9\d{8}$/.test(digits) &&
    areaCodes.has(digits.slice(0, 2)) &&
    !/^(\d)\1{8}$/.test(digits.slice(2))
    ? `+55${digits}`
    : null;
}
export function formatPhone(value: string) {
  const d = phoneDigits(value).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
