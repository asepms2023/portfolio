export const techstackData = {
  label: {
    en: "My Skills",
    id: "Keahlian Saya"
  },

  title: {
    en: "Skills & Tools",
    id: "Keahlian & Teknologi"
  },

  categories: [
    {
      title: {
        en: "System & Business Analysis",
        id: "Analisis Sistem & Bisnis"
      },
      items: [
        {
          name: { en: "System Analysis", id: "Analisis Sistem" },
          img: "/assets/img/skills-tools/Analyst.png"
        },
        {
          name: { en: "SDLC", id: "SDLC" },
          img: "/assets/img/skills-tools/SDLC.png"
        },
        {
          name: { en: "ERP Integration", id: "Integrasi ERP" },
          img: "/assets/img/skills-tools/erp-crm-supplaichain integrations.png"
        },
        {
          name: { en: "UML", id: "UML" },
          img: "/assets/img/skills-tools/uml.png"
        },
        {
          name: { en: "Requirements Gathering", id: "Pengumpulan Kebutuhan" },
          img: "/assets/img/skills-tools/req_gath.png"
        },
        // "icon" = ikon bawaan (lihat SKILL_ICONS di components/Skills.jsx), dipakai jika tidak ada "img"
        { name: { en: "Technical Documentation", id: "Dokumentasi Teknis" }, icon: "doc" },
        { name: { en: "EPM", id: "EPM" }, icon: "epm" },
        { name: { en: "User Training", id: "Training User" }, icon: "training" }
      ]
    },

    {
      title: {
        en: "Programming & Development",
        id: "Pemrograman & Pengembangan"
      },
      items: [
        { name: { en: "Python", id: "Python" }, img: "/assets/img/skills-tools/python.png" },
        { name: { en: "Java", id: "Java" }, img: "/assets/img/skills-tools/java.png" },
        { name: { en: "PHP", id: "PHP" }, img: "/assets/img/skills-tools/php.png" },
        { name: { en: "Node.js", id: "Node.js" }, img: "/assets/img/skills-tools/node-js.png" },
        { name: { en: "React", id: "React" }, img: "/assets/img/skills-tools/react.png" },
        { name: { en: "TM1py", id: "TM1py" }, icon: "tm1py" }
      ]
    },

    {
      title: {
        en: "Data & Analytics",
        id: "Data & Analisis"
      },
      items: [
        { name: { en: "SQL", id: "SQL" }, img: "/assets/img/skills-tools/database.png" },
        { name: { en: "Tableau", id: "Tableau" }, img: "/assets/img/skills-tools/table-au.png" },
        { name: { en: "IBM Planning Analytics", id: "IBM Planning Analytics" }, img: "/assets/img/skills-tools/IBMTM1-removebg.png" },
        { name: { en: "Looker Studio", id: "Looker Studio" }, img: "/assets/img/skills-tools/glookerstudio.png" },
        { name: { en: "Pandas", id: "Pandas" }, img: "/assets/img/skills-tools/pandas-removebg.png" },
        { name: { en: "NoSQL", id: "NoSQL" }, img: "/assets/img/skills-tools/nosql.png" },
        { name: { en: "PL/SQL", id: "PL/SQL" }, icon: "plsql" }
      ]
    },

    {
      title: {
        en: "Tools & Collaboration",
        id: "Alat & Kolaborasi"
      },
      items: [
        { name: { en: "Git", id: "Git" }, img: "/assets/img/skills-tools/git.png" },
        { name: { en: "Figma", id: "Figma" }, img: "/assets/img/skills-tools/figma.png" },
        { name: { en: "Draw.io", id: "Draw.io" }, img: "/assets/img/skills-tools/drawio.png" },
        { name: { en: "Microsoft Office", id: "Microsoft Office" }, img: "/assets/img/skills-tools/microsoft.png" },
        { name: { en: "Postman", id: "Postman" }, img: "/assets/img/skills-tools/postman.png" },
        { name: { en: "Visio", id: "Visio" }, icon: "visio" },
        { name: { en: "VS Code", id: "VS Code" }, icon: "vscode" }
      ]
    }
  ]
};