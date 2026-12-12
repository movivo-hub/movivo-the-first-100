const safeExternalUrl = (value: string, fallback: string, hosts: string[]) => {
  try {
    const url = new URL(value || fallback);
    return url.protocol === "https:" && hosts.includes(url.hostname)
      ? url.href
      : fallback;
  } catch {
    return fallback;
  }
};
const safeRegistrationEndpoint = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      url.hostname === "script.google.com" &&
      url.pathname.startsWith("/macros/s/") &&
      url.pathname.endsWith("/exec")
      ? url.href
      : "";
  } catch {
    return "";
  }
};
const defaultRegistrationEndpoint =
  "https://script.google.com/macros/s/AKfycbwIGk-8QwVYRpVkj0Iu7Zn6qJZZXn6Mgtq5hp6N_H5M-a2fg3MvdEb_HGFDP-xWT5IU/exec";
export const config = {
  totalSpots: 100,
  campaignName: "THE FIRST 100",
  memberClass: "2026",
  whatsappGroupUrl: safeExternalUrl(
    process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL || "",
    "https://chat.whatsapp.com/EoLYyb0Cwde47HQWeaXdsU?mode=gi_t",
    ["chat.whatsapp.com"],
  ),
  instagramUrl: safeExternalUrl(
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    "https://www.instagram.com/movivo.club/",
    ["www.instagram.com", "instagram.com"],
  ),
  instagramHandle: "@movivo.club",
  registrationEndpoint: safeRegistrationEndpoint(
    process.env.NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL || defaultRegistrationEndpoint,
  ),
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://movivo.com.br",
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  consentVersion: "first100-contact-v1",
};
