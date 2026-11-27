const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  convertInchesToTwip, LevelFormat, BorderStyle,
} = require("docx");

const FONT = "Calibri";

const heading = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [new TextRun({ text, bold: true, font: FONT, size: 24 })],
});

const contact = (text) => new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 15 },
  children: [new TextRun({ text, font: FONT, size: 20 })],
});

const jobTitle = (text) => new Paragraph({
  spacing: { before: 120, after: 15 },
  children: [new TextRun({ text, bold: true, font: FONT, size: 21 })],
});

const jobMeta = (text) => new Paragraph({
  spacing: { after: 30 },
  children: [new TextRun({ text, italics: true, font: FONT, size: 21 })],
});

const bodyPara = (text) => new Paragraph({
  spacing: { after: 80 },
  children: [new TextRun({ text, font: FONT, size: 21 })],
});

const bullet = (text) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  spacing: { after: 20 },
  children: [new TextRun({ text, font: FONT, size: 21 })],
});

const skillLine = (label, text) => new Paragraph({
  spacing: { after: 80 },
  children: [
    new TextRun({ text: label + " ", bold: true, font: FONT, size: 21 }),
    new TextRun({ text, font: FONT, size: 21 }),
  ],
});

const mixedPara = (parts) => new Paragraph({
  spacing: { after: 80 },
  children: parts.map(([text, bold]) => new TextRun({ text, bold, font: FONT, size: 21 })),
});

const children = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 30 },
    children: [new TextRun({ text: "ASIF AHSAN", bold: true, font: FONT, size: 42 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [new TextRun({ text: "Senior Software Engineer (Full Stack)", bold: true, font: FONT, size: 24 })],
  }),
  contact("📍 Dhaka, Bangladesh · Open to relocation (visa sponsorship required)"),
  contact("📧 asifahsan727@gmail.com · 🌐 asifahsan.com · 📞 +8801795870994"),
  contact("GitHub: github.com/AsifAhsan4980 · LinkedIn: linkedin.com/in/asif-ahsan-27832012b"),

  heading("Profile"),
  bodyPara("Full-stack engineer with 6+ years of experience architecting and delivering scalable systems across social media, fintech, civic tech, AI, e-commerce, and real-time gaming/live-streaming platforms. Shipped 15+ production-grade projects across 5+ countries, impacting 100K+ users, with deep expertise in microservice architecture, AWS serverless, real-time communication (WebRTC/Socket.IO), GraphQL, and modern frontend engineering."),

  heading("Experience"),

  jobTitle("Senior Software Engineer — Right Tracks IT"),
  jobMeta("Dhaka, Bangladesh · 2025 – Present"),
  bullet("Built the ZodoLive admin dashboard from scratch: glass UI system, dynamic themes, analytics dashboard, and enterprise-grade RBAC on AWS Cognito."),
  bullet("Shipped multiple real-money casino/betting games — Teen Patti, Greedy, and Fruitloop — on the LivePlay real-time multiplayer platform (Socket.IO, Cocos Creator 3.x), with resilient reconnect/heartbeat networking, live leaderboards, and game-state synchronization."),
  bullet("Built backend services for diamond transactions, PK battle mechanics, cron jobs, and DynamoDB ↔ PostgreSQL synchronization pipelines."),
  bullet("Built and deployed the marketing website end-to-end, including SEO optimization and deployment pipelines."),
  bullet("Developed an AI platform powering Paint (image generation) and Vida (video generation), integrating Gemini Nano Banana pipelines."),
  bullet("Worked extensively with AWS Lambda, AppSync, DynamoDB, PostgreSQL, Cognito, S3, GraphQL, Socket.IO, and CloudFront."),

  jobTitle("Software Engineer → Senior Software Engineer — Doodle Technologies Ltd."),
  jobMeta("Dhaka, Bangladesh · 2022 – 2025"),
  bullet("Built large-scale backend systems for Tribel, a US-based social media platform: stories, posts, collaborations, feeds, trending systems, and user engagement pipelines; recognized internally as a star contributor for production stability."),
  bullet("Optimized FFmpeg-based media processing pipelines and integrated AWS Rekognition for automated content moderation, reducing manual review overhead."),
  bullet("Led the Wozaif recruitment platform from Figma design to production, designing system architecture for employer, employee, authentication, and role management, with full multilingual/RTL support."),
  bullet("Architected and delivered Ticket Tomorrow end-to-end, including frontend, backend APIs, and admin dashboard systems."),
  bullet("Integrated bKash and SSLCommerz payment gateways with refund workflows, automated emails, invoice generation, and PDF systems."),
  bullet("Mentored junior developers and contributed to architecture decisions; built SEO-optimized multilingual company websites achieving Lighthouse scores above 95+, improving inbound leads and organic traffic."),

  jobTitle("Software Engineer — Tech Hack Canada"),
  jobMeta("Dhaka, Bangladesh · 2021 – 2022"),
  bullet("Built a MERN-based remote job platform connecting Bangladeshi professionals with Canadian remote opportunities."),
  bullet("Designed employer/job-seeker workflows and scalable backend APIs, with a monorepo architecture sharing type systems between frontend and backend."),
  bullet("Worked on authentication systems, dashboard flows, and application management pipelines."),

  jobTitle("Junior Full Stack Developer — Bengal Software"),
  jobMeta("Dhaka, Bangladesh · 2021"),
  bullet("Developed Pipo Bazar, an in-game top-up marketplace supporting PUBG, Call of Duty, and Clash of Clans, including product listing, cart, checkout, and order fulfillment workflows."),
  bullet("Built backend services for the Azan prayer-time application with REST APIs, an admin dashboard, and push notification infrastructure achieving 98% delivery."),

  jobTitle("Connect Global — Freelance, Client: Maroon Ltd"),
  jobMeta("Remote · June 2026 – Present"),
  bullet("Engaged as a freelance full-stack engineer by Maroon Ltd, a brand promotion agency (sister concern of Ticket Tomorrow), to architect and build an influencer and celebrity management platform end-to-end, across three independent apps: public marketing site, admin/manager/influencer dashboard, and REST API backend."),
  bullet("Designed a multi-tenant RBAC system (Super Admin, Content Admin, Finance Admin, Manager, Influencer) with a profile edit-approval workflow."),
  bullet("Built talent onboarding, brand CRM, campaign management, task workflows, contracts/e-signatures, and payment/finance modules, with real-time notifications (Socket.IO) and background job processing (Redis/BullMQ). Live at connectglobal.live."),

  heading("Notable Personal Projects"),

  jobTitle("Gunti (Personal Finance & Expense Manager — Android, iOS, Web) · 2026 – Present"),
  bullet("Architected a cross-platform expense management platform powered by 11 independent Node.js microservices with isolated PostgreSQL databases and SMS auto-parsing for 6+ Bangladeshi banks and mobile wallets."),
  bullet("Built AI-powered financial analytics using OpenAI APIs and a local-first architecture (Room DB, CoreData, Serwist PWA sync)."),

  jobTitle("SocialHive (Social Media Platform — Full Stack Microservices) · 2025"),
  bullet("Engineered a social media platform powered by 16 microservices behind an API gateway, with a 68-model PostgreSQL schema and 8 feed algorithms."),
  bullet("Implemented OAuth authentication, JWT security, RBAC, real-time messaging, infinite scrolling, and notification systems."),

  jobTitle("Nagorik (Civic Issue Reporting Platform — Bangladesh) · 2025"),
  bullet("Built a bilingual civic issue reporting platform powered by 5 microservices, with dynamic RBAC across 9 roles and 33+ permissions."),
  bullet("Developed issue lifecycle management and location-based discovery across the Bangladesh administrative hierarchy."),

  mixedPara([
    ["Also built ", false], ["Nexus RTC SDK", true], [" — a custom real-time communication SDK achieving sub-50ms end-to-end latency — and ", false],
    ["Uppsala Central Gross", true], [", a complete grocery e-commerce ecosystem (Sweden) spanning REST APIs, customer SPA, admin dashboard, and an Android app.", false],
  ]),

  heading("Technical Skills"),
  skillLine("Frontend:", "React, Next.js, Angular, Redux Toolkit, Zustand, React Query, Tailwind CSS, Shadcn UI, TypeScript"),
  skillLine("Backend:", "Node.js, Express, GraphQL, REST APIs, Microservices, Prisma, Zod"),
  skillLine("Cloud & DevOps:", "AWS Lambda, AppSync, S3, Cognito, DynamoDB, EC2, Docker, Kubernetes, Terraform, CI/CD, Cloudflare Pages/Workers"),
  skillLine("Real-Time Technologies:", "WebRTC, LiveKit, Agora SDK, Socket.IO, WebSockets"),
  skillLine("Databases:", "PostgreSQL, MongoDB, Redis, DynamoDB, SQLite"),
  skillLine("Mobile Development:", "Kotlin, Jetpack Compose, Swift, SwiftUI, Android MVVM"),
  skillLine("AI & Automation:", "Gemini Nano Banana AI, OpenAI API, Claude API, AI pipelines"),

  heading("Education & Languages"),
  bodyPara("BSc in Computer Science — BRAC University · 2016 – 2020"),
  bodyPara("Bangla — Native · English — Professional"),
];

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [
          {
            level: 0,
            format: LevelFormat.BULLET,
            text: "•",
            alignment: AlignmentType.LEFT,
            style: {
              paragraph: { indent: { left: convertInchesToTwip(0.25), hanging: convertInchesToTwip(0.18) } },
            },
          },
        ],
      },
    ],
  },
  styles: {
    default: {
      document: { run: { font: FONT, size: 21 } },
      heading1: {
        run: { font: FONT, size: 24, bold: true, color: "000000" },
        paragraph: {
          spacing: { before: 160, after: 60 },
          keepNext: true,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 2 } },
        },
      },
    },
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840 },
          margin: {
            top: convertInchesToTwip(0.55),
            bottom: convertInchesToTwip(0.55),
            left: convertInchesToTwip(0.75),
            right: convertInchesToTwip(0.75),
          },
        },
      },
      children,
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(__dirname + "/Resume_of_Asif_Ahsan_EU.docx", buf);
  console.log("written");
});
