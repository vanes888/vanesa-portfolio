/*
  ISI PORTOFOLIO — edit file ini saja, tidak perlu menyentuh HTML/CSS.

  - Hanya tulis yang benar-benar pernah kamu kerjakan.
  - Item dengan `draft: true` TIDAK tampil. Untuk melihatnya saat mengedit,
    buka halaman dengan  ?draft=1
  - Field kosong ("") otomatis disembunyikan.
*/
window.PORTFOLIO = {
  name: "Vanesa Dwi Lestari",
  short: "Vanesa",
  target: "Open to Developer roles",
  headline: "I build web apps in Laravel, and I look after the database underneath them.",
  intro:
    "Informatics Engineering graduate from Universitas Multimedia Nusantara. During my internship at the Secretariat General of DPR RI I built and maintained web applications, worked on database migration, and used Docker, alongside a team of developers.",
  photo: "photo.jpg",
  links: {
    email: "vanesadwi898@gmail.com",
    whatsapp: "6282256155971", // format wa.me, tanpa + atau 0 di depan
    whatsappLabel: "082256155971",
    linkedin: "https://www.linkedin.com/in/vanesa-dwi-lestari-27a257331/",
    github: "", // TODO: isi link GitHub, tombolnya otomatis muncul
    cv: ""      // TODO: taruh cv-vanesa.pdf di folder ini lalu isi "cv-vanesa.pdf"
  },

  /* Tabel skill + bukti. Urutan: yang paling kuat di atas. */
  fit: [
    {
      ask: "Web applications, backend and frontend",
      did: "Developed and maintained web applications for the Secretariat General of DPR RI, working with the team on new features and on applications already in use.",
      where: "DPR RI internship, Aug – Dec 2025",
      project: "dpr",
      draft: false
    },
    {
      ask: "PHP and Laravel",
      did: "Used Laravel and Zend Framework every day during the internship.",
      where: "DPR RI internship",
      project: "dpr",
      // TODO: tambahkan hanya yang benar-benar dipakai: Eloquent, migrations, queue/jobs, middleware.
      draft: false
    },
    {
      ask: "Relational databases (MySQL), migrations",
      did: "Migrated and managed the database of an internal system in MySQL.",
      where: "DPR RI internship",
      project: "dpr",
      // TODO: tambahkan transaksi / index / ORM jika kamu pernah memakainya.
      draft: false
    },
    {
      ask: "Docker",
      did: "Used Docker while working on the DPR RI project.",
      where: "DPR RI internship",
      project: "dpr",
      // TODO: tambahkan "Docker Compose" hanya jika memang dipakai.
      draft: false
    },
    {
      ask: "React.js",
      did: "Built frontends with React.js, JavaScript and Bootstrap, including my previous portfolio site.",
      where: "Personal work",
      project: "",
      draft: false
    },
    {
      ask: "Python",
      did: "Completed Python Introduction and Intermediate courses on Sololearn. Also comfortable with Kotlin and C.",
      where: "Certifications",
      project: "",
      draft: false
    },
    {
      ask: "Node.js and REST APIs",
      did: "TODO: proyek Node/Express + link repo.",
      where: "",
      project: "",
      draft: true
    },
    {
      ask: "React ecosystem (TanStack Query, React Hook Form, Zod)",
      did: "TODO: proyek yang memakai library ini.",
      where: "",
      project: "",
      draft: true
    },
    {
      ask: "PostgreSQL",
      did: "TODO: pernah memakai? Jika belum, jangan ditulis.",
      where: "",
      project: "",
      draft: true
    },
    {
      ask: "Git, code review, automated tests",
      did: "TODO: repo dengan folder tests / riwayat commit / PR review.",
      where: "",
      project: "",
      draft: true
    }
  ],

  /* Tumpukan teknologi per lapisan. Semua dari yang sudah kamu tulis di portofolio lama. */
  stack: [
    { key: "front", name: "Frontend", items: ["JavaScript", "React.js", "Bootstrap"] },
    { key: "back", name: "Backend", items: ["PHP", "Laravel", "Zend Framework"] },
    { key: "data", name: "Database and tools", items: ["MySQL", "Docker"] },
    { key: "other", name: "Other languages", items: ["Python", "Kotlin", "C"] }
  ],

  projects: [
    {
      id: "dpr",
      title: "Internal web applications, Secretariat General of DPR RI",
      kind: "Internship · Web Developer",
      period: "Aug – Dec 2025",
      summary:
        "Developed and maintained web applications for the Secretariat General of the Indonesian House of Representatives.",
      points: [
        "Built features and maintained applications with Laravel and Zend Framework.",
        "Migrated and managed the database of an internal system (MySQL).",
        "Used Docker in the project's environment.",
        "Worked with the developer team on new features and on applications already running."
        // TODO: tambahkan 1–2 hal konkret: modul/fitur apa, berapa tabel, masalah apa yang kamu perbaiki.
      ],
      stack: ["PHP", "Laravel", "Zend Framework", "MySQL", "Docker"],
      link: "",
      repo: "",
      draft: false
    },
    {
      id: "project-2",
      title: "TODO: proyek 2 (idealnya Node/Express + React + PostgreSQL)",
      kind: "Personal project",
      period: "",
      summary: "TODO: satu kalimat — masalah apa, untuk siapa.",
      points: ["TODO: fitur utama", "TODO: bagian teknis yang kamu banggakan"],
      stack: [],
      link: "",
      repo: "",
      draft: true
    },
    {
      id: "project-3",
      title: "TODO: proyek 3 (idealnya ada fitur real-time: Socket.IO / WebSocket)",
      kind: "Personal project",
      period: "",
      summary: "TODO",
      points: ["TODO"],
      stack: [],
      link: "",
      repo: "",
      draft: true
    }
  ],

  education: {
    school: "Universitas Multimedia Nusantara (UMN)",
    degree: "S1 Informatics Engineering (Teknik Informatika)",
    period: "Aug 2022 – Aug 2026"
  },

  certifications: ["HCIA-AI V3.5 Course", "Sololearn Python Introduction", "Sololearn Python Intermediate"],

  orgs: [
    {
      when: "Jun – Nov 2023",
      title: "Media Partner, Alive 9.0",
      text: "Worked with 6 media partners to support event publication and kept every partnership running smoothly."
    },
    {
      when: "Feb – Aug 2024",
      title: "Public Relation, Perkenalan Prodi Informatika 2024",
      text: "Managed communication to new Informatics students at UMN and created promotional content introducing the study program."
    },
    {
      when: "Aug – Nov 2024",
      title: "Public Relation, Infinite 2024",
      text: "Supported communication and promotion for a bonding event for Informatics students with consistent, effective publicity material."
    }
  ]
};
