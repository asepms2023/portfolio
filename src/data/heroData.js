export const heroData = {
  greeting: { en: "👋 Hi, It's Me", id: "👋 Halo, salam" },

  // Nama di hero: baris pertama diawali "I'm", bagian highlight berwarna gradasi
  name: {
    prefix: "I'm",
    highlight: "Mohamad Asep",
    rest: "Shayfullah"
  },

  subtitle: {
    first: {
      en: "IT Business System Analyst · Technical Consultant - IBM Planning Analytics TM1",
      id: "IT Business System Analyst · Technical Consultant - IBM Planning Analytics TM1"
    },
    second: {
      en: "Bridging business needs with enterprise technology solutions.",
      id: "Sebagai jembatan kebutuhan bisnis dengan solusi teknologi enterprise."
    }
  },

  buttons: {
    contact: { en: "Contact Me", id: "Hubungi Saya" },
    work: { en: "See Case Studies", id: "Lihat Studi Kasus" },
    cv: { en: "Download CV", id: "Unduh CV" }
  },

  exp: { en: "Years Exp.", id: "Tahun Pengalaman" },

  // Alur data di bawah hero (animasi)
  pipeline: ["ERP / CSV", "Validate", "Turbo Integrator", "TM1 Cube", "Reports"],

  // Kartu dekoratif: ilustrasi tampilan cube TM1 (baris = akun, kolom = periode).
  // Angkanya acak & berganti otomatis — BUKAN data klien.
  modelCard: {
    title: { en: "Planning model", id: "Model perencanaan" },
    rows: ["Revenue", "Opex", "Capex", "Cash Flow"],
    status: { en: "Rules OK", id: "Rules OK" }
  }
};
