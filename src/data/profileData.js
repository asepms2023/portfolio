// DATA UTAMA (dipakai di Navbar, Hero, Contact, Footer)
export const profileData = {
  name: "Mohamad Asep Shayfullah",
  shortName: "Asep",
  logoMark: "AS",          // huruf di kotak logo navbar
  logoText: "Portfolio",   // teks di samping logo (klik = ke Beranda)

  photos: {
    main: "/assets/img/profile/Photo_Profile.png",
    hover: "/assets/img/profile/Photo2nd.png"   // tampil saat foto di-hover (boleh "")
  },

  // CV: kosongkan ("") untuk menyembunyikan semua tombol CV.
  // Jika ingin ditampilkan: taruh file di public/assets/file/ lalu isi path-nya,
  // contoh: en: "/assets/file/CV_MAsepS.pdf"
  cv: {
    en: "",
    id: ""
  },

  // Link dengan value "" otomatis disembunyikan (termasuk ikonnya).
  // Hero menampilkan email, GitHub, LinkedIn, WhatsApp; Kontak menampilkan email, LinkedIn, WhatsApp.
  socials: {
    email: "asepms2023@gmail.com",
    linkedin: "m-asep-shayfullah-0423171b9",   // username LinkedIn
    // github: "asepms2023",                     // username GitHub
    whatsapp: ""                              // isi 628xxxxxxxxxx agar muncul
  }
};
