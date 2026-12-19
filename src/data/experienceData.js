export const experienceData = {
  label: { en: "Career Path", id: "Perjalanan Karier" },
  title: { en: "Work Experience", id: "Pengalaman Kerja" },

  // Promosi di perusahaan yang sama: tambah entri baru dengan nama company
  // PERSIS sama, lalu isi end_date jabatan lama. Hanya 1 entri boleh end_date "".
  // domain & points: cukup diisi di jabatan TERBARU per perusahaan (tampil untuk 1 perusahaan).
  // JANGAN cantumkan nama klien (project bersifat rahasia).
  jobs: [
    {
      id: 1,
      role: "Technical Consultant",
      company: "PT Technova Optima Prima",
      location: "Jakarta · Hybrid",
      start_date: "2026-06",
      end_date: "",
      domain: { en: "Enterprise Performance Management (EPM) with ERP integration", id: "Enterprise Performance Management (EPM) dengan integrasi ERP" },
      points: [
        { en: "Collaborate with stakeholders to gather and analyse business requirements.", id: "Berkolaborasi dengan stakeholder untuk mengumpulkan dan menganalisis kebutuhan bisnis." },
        { en: "Translate business requirements into blueprint documentation.", id: "Menerjemahkan kebutuhan bisnis ke dokumen blueprint." },
        { en: "Develop budgeting and forecasting models for financial planning on IBM Planning Analytics (TM1).", id: "Mengembangkan model budgeting dan forecasting untuk perencanaan keuangan di IBM Planning Analytics (TM1)." },
        { en: "Integrate and process actual financial data from the ERP using SQL and Python (Pandas), with CSV and XLSX files for data preparation.", id: "Mengintegrasikan dan mengolah data aktual keuangan dari ERP menggunakan SQL dan Python (Pandas), dengan file CSV dan XLSX untuk persiapan data." },
        { en: "Design system solutions including application flow, database design and system architecture.", id: "Merancang solusi sistem termasuk alur aplikasi, desain database, dan arsitektur sistem." },
        { en: "Prepare test scenarios, system documentation and user guides.", id: "Menyiapkan skenario uji, dokumentasi sistem, dan user guide." },
        { en: "Deliver user training, system go-live and post-implementation support.", id: "Memberikan training user, go-live sistem, dan dukungan pasca-implementasi." }
      ]
    },
    {
      id: 5,
      role: "Associate Technical Consultant",
      company: "PT Technova Optima Prima",
      location: "Jakarta · Hybrid",
      start_date: "2025-06",
      end_date: "2026-05",
      points: []
    },
    {
      id: 2,
      role: "System Analyst",
      company: "PT Istidata Indopacific Solution Centre",
      location: "Jakarta · Client placement",
      start_date: "2024-06",
      end_date: "2025-03",
      domain: { en: "Supply Chain Management / Logistics System", id: "Supply Chain Management / Sistem Logistik" },
      points: [
        { en: "Collaborated with stakeholders to gather and analyse business requirements.", id: "Berkolaborasi dengan stakeholder untuk mengumpulkan dan menganalisis kebutuhan bisnis." },
        { en: "Translated business processes into Specification Program (SP) and system design documents.", id: "Menerjemahkan proses bisnis ke dokumen Specification Program (SP) dan desain sistem." },
        { en: "Coordinated development tasks with programmers and monitored project progress.", id: "Mengoordinasikan tugas development dengan programmer dan memantau progres project." },
        { en: "Prepared test scenarios and system documentation, including user guides.", id: "Menyiapkan skenario uji dan dokumentasi sistem, termasuk user guide." },
        { en: "Supported UT, SIT, UAT and QAT, user training for internal teams and external suppliers, implementation and maintenance.", id: "Mendukung UT, SIT, UAT, dan QAT, training user untuk tim internal dan supplier eksternal, implementasi, serta maintenance." }
      ]
    },
    {
      id: 3,
      role: "IT Business Analyst",
      company: "PT Digital Mind System",
      location: "Jakarta · Hybrid",
      start_date: "2024-01",
      end_date: "2024-05",
      domain: { en: "Banking System / Loan Management", id: "Sistem Perbankan / Manajemen Pinjaman" },
      points: [
        { en: "Analysed business requirements and translated them into Functional (FSD) and Technical Specification Documents (TSD).", id: "Menganalisis kebutuhan bisnis dan menerjemahkannya ke Functional Specification Document (FSD) dan Technical Specification Document (TSD)." },
        { en: "Prepared test scenarios and test scripts for system validation.", id: "Menyiapkan skenario dan skrip uji untuk validasi sistem." },
        { en: "Supported UT, SIT and UAT.", id: "Mendukung proses UT, SIT, dan UAT." },
        { en: "Handled system issue maintenance and troubleshooting for loan origination and mortgage platforms.", id: "Menangani maintenance dan troubleshooting issue sistem untuk platform loan origination dan KPR." }
      ]
    }
    // ,
    // {
    //   id: 4,
    //   role: "Operational Staff",
    //   company: "PT NRP Abadi Perkasa",
    //   location: "Jakarta · On-site",
    //   start_date: "2018-11",
    //   end_date: "2022-08",
    //   points: []
    // }
  ]
};
