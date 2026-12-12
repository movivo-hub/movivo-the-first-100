import { z } from "zod";
import { normalizePhone } from "./phone";
const attribution = z.string().max(300).optional().default("");
function parseBirthDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day ||
    date.getTime() > Date.now()
  ) {
    return null;
  }
  return { year, month, day };
}
function ageFromBirthDate(value: string, today = new Date()) {
  const birth = parseBirthDate(value);
  if (!birth) return null;
  let age = today.getFullYear() - birth.year;
  const hadBirthday =
    today.getMonth() + 1 > birth.month ||
    (today.getMonth() + 1 === birth.month && today.getDate() >= birth.day);
  if (!hadBirthday) age -= 1;
  return age;
}
export const applicationSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(4, "Informe seu nome completo.")
    .max(120, "Use até 120 caracteres.")
    .refine(
      (v) =>
        /^[\p{L}\p{M}][\p{L}\p{M}'’.-]*(?:\s+[\p{L}\p{M}][\p{L}\p{M}'’.-]*)+$/u.test(
          v,
        ),
      "Informe seu nome e sobrenome.",
    ),
  birth_date: z
    .string()
    .trim()
    .refine(
      (v) => parseBirthDate(v) !== null,
      "Informe uma data de nascimento válida.",
    )
    .refine(
      (v) => {
        const age = ageFromBirthDate(v);
        return age === null || age <= 120;
      },
      "Confira a data de nascimento informada.",
    )
    .refine(
      (v) => {
        const age = ageFromBirthDate(v);
        return age === null || age >= 18 || age > 120;
      },
      "A primeira fase da MOVIVO é exclusiva para maiores de 18 anos.",
    ),
  phone: z
    .string()
    .max(30)
    .refine(
      (v) => !!normalizePhone(v),
      "Informe um WhatsApp válido com DDD: (11) 99999-9999.",
    ),
  consent: z.union([z.literal(true), z.literal("on"), z.literal("true")], {
    error: "Confirme seu consentimento para continuar.",
  }),
  company: z.string().max(200).optional().default(""),
  utm_source: attribution,
  utm_medium: attribution,
  utm_campaign: attribution,
  utm_content: attribution,
  referrer: z.string().max(500).optional().default(""),
}).transform((data) => ({
  ...data,
  age: ageFromBirthDate(data.birth_date) as number,
}));
