// STUDI KASUS — urutan di sini = urutan tampil (nomor 01 = paling atas = terbaru).
// PENTING: project klien bersifat RAHASIA. Jangan tulis nama klien, kode aplikasi,
// nama cube/process asli, atau detail yang bisa mengarah ke klien tertentu.
// confidential: true  -> tampil badge "Client anonymised (NDA)"
// link: { label, url }  -> opsional, tombol link (hapus jika tidak perlu)

export const caseStudiesData = {
  label: { en: "Selected Work", id: "Karya Pilihan" },
  title: { en: "Case Studies", id: "Studi Kasus" },
  intro: {
    en: "Client projects are anonymised under NDA — no client names, screens or business figures. What's shown is the problem, the approach and the scope of what I built.",
    id: "Project klien dianonimkan sesuai NDA — tanpa nama klien, tampilan layar, atau angka bisnis. Yang ditampilkan adalah masalah, pendekatan, dan cakupan yang saya bangun."
  },
  labels: {
    context: { en: "Context", id: "Konteks" },
    approach: { en: "What I built", id: "Yang saya bangun" },
    flow: { en: "Data flow", id: "Alur data" },
    scope: { en: "Scope", id: "Cakupan" },
    role: { en: "My role", id: "Peran saya" },
    stack: { en: "Stack", id: "Teknologi" },
    nda: { en: "Client anonymised (NDA)", id: "Klien dianonimkan (NDA)" },
    personal: { en: "Personal product", id: "Produk pribadi" },
    close: { en: "Close", id: "Tutup" },
    pick: { en: "Select a case study to see the details.", id: "Pilih salah satu studi kasus untuk melihat detailnya." }
  },

  list: [
    // ---------- 01: myfinaa (terbaru) ----------
    {
      id: "myfinaa",
      confidential: false,
      tag: { en: "Personal Product · Finance App", id: "Produk Pribadi · Aplikasi Keuangan" },
      title: {
        en: "myfinaa — a shared finance app for couples",
        id: "myfinaa — aplikasi keuangan bersama untuk pasangan"
      },
      context: {
        en: "Our household finances lived in Excel. I wrote the BRD myself and built an app for two users with shared pay-cycle periods, budgets and goals — so month-end reconciliation stops being a spreadsheet chore.",
        id: "Keuangan rumah tangga kami awalnya di Excel. Saya menulis BRD sendiri lalu membangun aplikasi untuk dua user dengan periode gajian bersama, budget, dan tujuan tabungan — supaya rekonsiliasi akhir bulan tidak lagi jadi pekerjaan spreadsheet."
      },
      approach: [
        { en: "Custom shared periods (e.g. 24th–23rd) with closing, reconciliation and a limited correction window.", id: "Periode bersama yang bisa diatur (mis. tanggal 24–23) dengan closing, rekonsiliasi, dan batas koreksi." },
        { en: "Budget vs actual with suggestions, plus a what-if advisor for spending decisions.", id: "Budget vs actual dengan saran, plus advisor what-if untuk keputusan pengeluaran." },
        { en: "Savings goals as labels on wallets, split bills in two modes, installments and recurring transactions.", id: "Tujuan tabungan sebagai label di dompet, split bill dua mode, cicilan, dan transaksi berulang." },
        { en: "Excel export, storage monitoring with email alerts, and scheduled daily jobs (new period, auto-close, recurring).", id: "Ekspor Excel, monitoring storage dengan peringatan email, dan job harian terjadwal (periode baru, auto-close, transaksi berulang)." },
        { en: "Installable PWA front end; serverless API deployed close to users in Southeast Asia.", id: "Frontend PWA yang bisa di-install; API serverless di region Asia Tenggara." }
      ],
      flow: [
        { en: "React PWA", id: "React PWA" },
        { en: "FastAPI (JWT)", id: "FastAPI (JWT)" },
        { en: "Service layer", id: "Service layer" },
        { en: "MongoDB Atlas", id: "MongoDB Atlas" },
        { en: "Daily jobs & alerts", id: "Job harian & notifikasi" }
      ],
      scope: [
        { value: "106", en: "API endpoints", id: "endpoint API" },
        { value: "16", en: "service domains", id: "domain service" },
        { value: "13", en: "feature modules", id: "modul fitur" },
        { value: "23k", en: "lines of code", id: "baris kode" }
      ],
      role: {
        en: "Everything: BRD, data model, backend, frontend, deployment and daily use.",
        id: "Semuanya: BRD, model data, backend, frontend, deployment, dan dipakai setiap hari."
      },
      stack: ["React 19", "Tailwind", "FastAPI", "MongoDB", "Vercel", "PWA"]
    },

    // ---------- 02: Sales target & distribution + middleware API (project TM1 kedua) ----------
    {
      id: "sales",
      confidential: true,
      tag: { en: "Sales & Distribution Planning · Automotive", id: "Perencanaan Penjualan & Distribusi · Otomotif" },
      title: {
        en: "Sales target & distribution planning for a multi-tier dealer network, with a REST integration layer",
        id: "Perencanaan target penjualan & distribusi untuk jaringan dealer bertingkat, dengan lapisan integrasi REST"
      },
      context: {
        en: "Sales targets and distribution plans for a multi-tier dealer network were prepared in spreadsheets, while stock, indent and in-transit data lived in different systems. Upstream systems also needed to push master data into the model automatically instead of through manual file drops.",
        id: "Target penjualan dan rencana distribusi untuk jaringan dealer bertingkat disusun di spreadsheet, sementara data stok, indent, dan in-transit tersebar di sistem berbeda. Sistem hulu juga perlu mengirim master data ke model secara otomatis, bukan lewat upload file manual."
      },
      approach: [
        { en: "Top-down target cascade across six levels — main dealer → district → series → type → colour → dealer — with short-term and full-period scenarios.", id: "Penurunan target top-down di enam level — main dealer → kabupaten → seri → tipe → warna → dealer — dengan skenario jangka pendek dan periode penuh." },
        { en: "Monthly and daily distribution plans derived from targets, stock positions and working days.", id: "Rencana distribusi bulanan dan harian berdasarkan target, posisi stok, dan hari kerja." },
        { en: "Stock, indent and in-transit visibility across manufacturer, main-dealer and dealer tiers, with a plan confirmation workflow and recap reports.", id: "Visibilitas stok, indent, dan in-transit di level pabrikan, main dealer, dan dealer, dengan alur konfirmasi rencana dan laporan rekap." },
        { en: "Row-level security per main dealer and dealer, version control, and data/transaction/validation logging.", id: "Keamanan per main dealer dan dealer, kontrol versi, serta logging data, transaksi, dan validasi." },
        { en: "REST middleware (Flask + TM1py) with token authentication — issuing a new token invalidates the previous one.", id: "Middleware REST (Flask + TM1py) dengan autentikasi token — token baru otomatis membatalkan token sebelumnya." },
        { en: "Four sync endpoints for master data and calendar, validated per schema with line/column error locations, then written to CSV, loaded via TI and archived.", id: "Empat endpoint sinkronisasi untuk master data dan kalender, divalidasi per skema lengkap dengan lokasi error (baris/kolom), lalu ditulis ke CSV, dimuat lewat TI, dan diarsipkan." },
        { en: "Runtime config read from a control cube, rotating logs, and a cross-platform start/restart script.", id: "Konfigurasi runtime dibaca dari control cube, log berotasi, dan skrip start/restart lintas platform." }
      ],
      flow: [
        { en: "Upstream systems & ERP", id: "Sistem hulu & ERP" },
        { en: "REST API / CSV load", id: "REST API / muat CSV" },
        { en: "6-level target cascade", id: "Penurunan target 6 level" },
        { en: "Monthly & daily plans", id: "Rencana bulanan & harian" },
        { en: "Confirmation & reports", id: "Konfirmasi & laporan" }
      ],
      scope: [
        { value: "49", en: "cubes", id: "cube" },
        { value: "176", en: "TI processes", id: "proses TI" },
        { value: "40", en: "rule sets", id: "rule set" },
        { value: "4", en: "API sync endpoints", id: "endpoint sinkronisasi API" }
      ],
      role: {
        en: "Built from the initial implementation: requirements and blueprint, cube & dimension design, Turbo Integrator, rules, the Python integration service, test scenarios, user training, go-live and post-go-live support.",
        id: "Dibangun dari implementasi awal: kebutuhan dan blueprint, desain cube & dimensi, Turbo Integrator, rules, layanan integrasi Python, skenario uji, training user, go-live, dan dukungan pasca go-live."
      },
      stack: ["IBM Planning Analytics", "Turbo Integrator", "TM1 Rules", "Python", "Flask", "TM1py"]
    },

    // ---------- 03: FP&A (project TM1 pertama) ----------
    {
      id: "fpna",
      confidential: true,
      tag: { en: "Financial Planning · Infrastructure services", id: "Perencanaan Keuangan · Jasa infrastruktur" },
      title: {
        en: "Integrated FP&A model — from sales pipeline to three financial statements",
        id: "Model FP&A terintegrasi — dari sales pipeline hingga tiga laporan keuangan"
      },
      context: {
        en: "A subscription-based infrastructure company planned revenue, financing and capital spending in separate spreadsheets. Rolling everything up into P&L, balance sheet and cash flow each cycle was manual and hard to keep consistent across versions.",
        id: "Perusahaan jasa infrastruktur berbasis langganan merencanakan pendapatan, pendanaan, dan belanja modal di spreadsheet terpisah. Menggabungkan semuanya ke laba rugi, neraca, dan arus kas setiap siklus dilakukan manual dan sulit konsisten antar versi."
      },
      approach: [
        { en: "Revenue engine turning subscription contracts (recurring & one-time charges, ramp-ups), CRM pipeline and new-customer scenarios into revenue schedules.", id: "Mesin pendapatan yang mengubah kontrak langganan (biaya bulanan & satu kali, ramp-up), CRM pipeline, dan skenario pelanggan baru menjadi jadwal pendapatan." },
        { en: "Usage-based variable charges driven by capacity and efficiency assumptions.", id: "Biaya variabel berbasis pemakaian yang digerakkan oleh asumsi kapasitas dan efisiensi." },
        { en: "Treasury schedules for loans and bonds — repayment, interest updates and tenor extensions.", id: "Jadwal treasury untuk pinjaman dan obligasi — pembayaran, pembaruan bunga, dan perpanjangan tenor." },
        { en: "Capex, useful-life and depreciation schedules by asset class.", id: "Jadwal capex, umur manfaat, dan depresiasi per kelas aset." },
        { en: "Three-statement roll-up with Actual, Budget and Forecast versions, plus budget-to-forecast copy.", id: "Penggabungan ke tiga laporan keuangan dengan versi Actual, Budget, dan Forecast, termasuk salin budget ke forecast." },
        { en: "Capital-budgeting view showing return (IRR) per unit of contracted capacity.", id: "Analisis capital budgeting yang menampilkan return (IRR) per unit kapasitas terkontrak." },
        { en: "Admin toolkit: file uploads with archiving, version creation, backups and user management.", id: "Tools admin: upload file dengan pengarsipan, pembuatan versi, backup, dan manajemen user." }
      ],
      flow: [
        { en: "Contracts & CRM", id: "Kontrak & CRM" },
        { en: "Upload & validate (TI)", id: "Upload & validasi (TI)" },
        { en: "Revenue · Treasury · Capex", id: "Pendapatan · Treasury · Capex" },
        { en: "P&L · BS · CF", id: "LR · Neraca · AK" },
        { en: "PAW reports", id: "Laporan PAW" }
      ],
      scope: [
        { value: "49", en: "cubes", id: "cube" },
        { value: "89", en: "TI processes", id: "proses TI" },
        { value: "65", en: "dimensions", id: "dimensi" },
        { value: "34", en: "rule sets", id: "rule set" }
      ],
      role: {
        en: "Built from the initial implementation: requirements and blueprint, cube & dimension design, Turbo Integrator, rules, test scenarios, user training, go-live and post-go-live support.",
        id: "Dibangun dari implementasi awal: kebutuhan dan blueprint, desain cube & dimensi, Turbo Integrator, rules, skenario uji, training user, go-live, dan dukungan pasca go-live."
      },
      stack: ["IBM Planning Analytics", "Turbo Integrator", "TM1 Rules"]
      //  "PAW" "TM1py"]
    },

    // ---------- 04: Procurement (System Analyst) ----------
    {
      id: "procurement",
      confidential: true,
      tag: { en: "Procurement & Supply Chain · Manufacturing", id: "Procurement & Supply Chain · Manufaktur" },
      title: {
        en: "Delivery-scheduling and procurement modules on an enterprise portal",
        id: "Modul penjadwalan pengiriman dan procurement di portal enterprise"
      },
      context: {
        en: "Delivery schedules for suppliers were created by hand and sent by email, and purchase-order changes were made directly in the ERP. The goal was to move these flows into new portal modules with proper roles and tracking.",
        id: "Jadwal pengiriman ke supplier dibuat manual dan dikirim lewat email, sementara perubahan purchase order dilakukan langsung di ERP. Tujuannya memindahkan alur ini ke modul portal baru dengan role dan pelacakan yang jelas."
      },
      approach: [
        { en: "Specification Program (SP) and system design documents for each module: user goals, pain points, user flow, prototypes, table & field specs and role matrices.", id: "Dokumen Specification Program (SP) dan desain sistem tiap modul: tujuan user, kendala, alur, prototipe, spesifikasi tabel & field, serta matriks role." },
        { en: "Master data for delivery-schedule and vendor-managed-inventory parts, with effective dates and upload validation.", id: "Master data part untuk jadwal pengiriman dan vendor-managed inventory, dengan tanggal efektif dan validasi upload." },
        { en: "Upload trigger that matches demand to open POs (FIFO), generates delivery schedules and publishes them to suppliers via the portal instead of email.", id: "Upload trigger yang mencocokkan kebutuhan dengan PO terbuka (FIFO), membuat jadwal pengiriman, lalu mengirimkannya ke supplier lewat portal, bukan email." },
        { en: "Schedule monitoring with role-based actions: hold/unhold, change order, edit plan date, reminders, reports and export.", id: "Monitoring jadwal dengan aksi berbasis role: hold/unhold, change order, ubah tanggal rencana, pengingat, laporan, dan ekspor." },
        { en: "PO monitoring that replaced direct ERP edits, with data scope and price visibility by role.", id: "Monitoring PO yang menggantikan edit langsung di ERP, dengan cakupan data dan visibilitas harga sesuai role." },
        { en: "Goods receipt for non-component purchases with a quality checksheet and label printing.", id: "Penerimaan barang untuk pembelian non-komponen dengan checksheet kualitas dan cetak label." }
      ],
      flow: [
        { en: "ERP purchase orders", id: "PO dari ERP" },
        { en: "Trigger upload (FIFO)", id: "Upload trigger (FIFO)" },
        { en: "Delivery schedule", id: "Jadwal pengiriman" },
        { en: "Supplier portal", id: "Portal supplier" },
        { en: "Goods receipt & QC", id: "Penerimaan & QC" }
      ],
      scope: [
        { value: "6+", en: "modules specified", id: "modul dispesifikasikan" },
        { value: "21", en: "tables specified", id: "tabel dispesifikasikan" },
        { value: "4", en: "test stages (UT–QAT)", id: "tahap uji (UT–QAT)" },
        { value: "10", en: "spec documents", id: "dokumen spesifikasi" }
      ],
      role: {
        en: "System Analyst on new modules built from the initial stage: requirements, SP and system design documents, coordinating developers, test scenarios, UT/SIT/UAT/QAT, training for internal users and external suppliers, go-live and maintenance. Development was done by the programming team.",
        id: "System Analyst untuk modul baru sejak tahap awal: kebutuhan, dokumen SP dan desain sistem, koordinasi developer, skenario uji, UT/SIT/UAT/QAT, training untuk user internal dan supplier eksternal, go-live, dan maintenance. Development dikerjakan oleh tim programmer."
      },
      stack: ["Spec Program (SP)", "UML / ERD", "SQL", "UT · SIT · UAT · QAT"]
    }
  ]
};
