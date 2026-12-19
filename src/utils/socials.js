import { profileData } from "../data/profileData";

// Ubah username menjadi link. Value kosong = tidak ditampilkan.
// types: urutan & jenis yang ingin ditampilkan.
export function getSocials(types = ["email", "github", "linkedin", "whatsapp"]) {
  const s = profileData.socials;
  const all = {};
  if (s.email) all.email = { type: "email", label: "Email", text: s.email, href: `mailto:${s.email}` };
  if (s.linkedin) all.linkedin = { type: "linkedin", label: "LinkedIn", text: profileData.name, href: `https://www.linkedin.com/in/${s.linkedin}` };
  if (s.github) all.github = { type: "github", label: "GitHub", text: `@${s.github}`, href: `https://github.com/${s.github}` };
  if (s.whatsapp) {
    const num = s.whatsapp.replace(/\D/g, "").replace(/^0/, "62");
    all.whatsapp = { type: "whatsapp", label: "WhatsApp", text: `+${num}`, href: `https://wa.me/${num}` };
  }
  return types.map((t) => all[t]).filter(Boolean);
}
