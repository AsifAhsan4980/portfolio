const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  convertInchesToTwip, LevelFormat, BorderStyle, UnderlineType,
} = require("docx");

const FONT = "Calibri";

const heading = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [new TextRun({ text, bold: true, font: FONT, size: 25 })],
});

const contact = (text) => new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { after: 20 },
  children: [new TextRun({ text, font: FONT, size: 20 })],
});

const jobTitle = (text) => new Paragraph({
  spacing: { before: 160, after: 20 },
  children: [new TextRun({ text, bold: true, font: FONT, size: 21 })],
});

const jobMeta = (text) => new Paragraph({
  spacing: { after: 60 },
  children: [new TextRun({ text, italics: true, font: FONT, size: 21 })],
});

const bodyPara = (text) => new Paragraph({
  spacing: { after: 100 },
  children: [new TextRun({ text, font: FONT, size: 21 })],
});

const bullet = (text) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  spacing: { after: 40 },
  children: [new TextRun({ text, font: FONT, size: 21 })],
});

const skillLine = (label, text) => new Paragraph({
  spacing: { after: 100 },
  children: [
    new TextRun({ text: label + " ", bold: true, font: FONT, size: 21 }),
    new TextRun({ text, font: FONT, size: 21 }),
  ],
});

const children = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [new TextRun({ text: "ASIF AHSAN", bold: true, font: FONT, size: 44 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 60 },
    children: [new TextRun({ text: "Senior Software Engineer (Full Stack)", bold: true, font: FONT, size: 25 })],
  }),
  contact("Mirpur 2, Dhaka, Bangladesh · Open to relocation (visa sponsorship required)"),
  contact("asifahsan727@gmail.com · asifahsan.com"),
  contact("+8801795870994 (Primary) · +8801685436578 (WhatsApp)"),
  contact("GitHub: github.com/AsifAhsan4980"),
  contact("LinkedIn: linkedin.com/in/asif-ahsan-27832012b"),

  heading("Professional Summary"),
  bodyPara("Full-stack engineer with 6+ years of experience who has independently architected and delivered scalable systems across social media, fintech, civic tech, AI platforms, e-commerce, recruitment, multiplayer gaming, and live streaming industries. Experienced in building complete products from scratch, including frontend applications, backend microservices, cloud infrastructure, real-time systems, admin dashboards, mobile applications, CI/CD pipelines, and AI-powered platforms."),
  bodyPara("Shipped 15+ production-grade projects across 5+ countries, impacting more than 100K+ users. Strong expertise in microservice architecture, AWS serverless ecosystem, scalable backend design, WebRTC, real-time communication, GraphQL, payment integrations, and modern frontend engineering. Passionate about system architecture, performance optimization, and product-focused engineering."),
  bodyPara("Portfolio & Website: asifahsan.com"),

  heading("Experience"),

  jobTitle("Full-Stack Engineer → Technical Project Manager (Promoted) — Maroon Ltd"),
  jobMeta("Parent company of Ticket Tomorrow & Connect Global · June 2026 – Present"),
  bullet("Engaged by Maroon Ltd, the parent company behind Ticket Tomorrow and Connect Global, as a freelance full-stack engineer to architect and build Connect Global — an influencer and celebrity management platform — end-to-end, across three independent apps: public marketing site, admin/manager/influencer dashboard, and REST API backend."),
  bullet("Promoted to Technical Project Manager (December 2026), now overseeing technical delivery and architecture across both Maroon Ltd products — Connect Global and Ticket Tomorrow — coordinating engineering priorities, release planning, and cross-team technical decisions."),
  bullet("Designed a multi-tenant RBAC system (Super Admin, Content Admin, Finance Admin, Manager, Influencer) with a profile edit-approval workflow that keeps public talent pages accurate without giving talent direct publish access."),
  bullet("Built talent onboarding, brand CRM, campaign management, task workflows, contracts/e-signatures, and payment/finance modules."),
  bullet("Implemented real-time notifications with Socket.IO, background job processing with Redis and BullMQ, and OpenSearch-powered search across the platform's backend domain modules."),
  bullet("Deployed the three-app architecture (Next.js public site, Next.js dashboard, Node.js/Express API) to Cloudflare Pages/Workers and a Dockerized backend on Hetzner, secured behind Cloudflare WAF/Tunnel. Live at connectglobal.live and tickettomorrow.com.bd."),

  jobTitle("Senior Software Engineer — Right Tracks IT"),
  jobMeta("Mohakhali DOHS, Dhaka · 2025 – Present"),
  bullet("Built the entire admin dashboard for ZodoLive from scratch with a modern glass UI system, dynamic themes, analytics dashboard, and enterprise-grade RBAC using AWS Cognito."),
  bullet("Integrated Agora SDK and Tencent RTC for live stream monitoring, moderation systems, stream supervision, and real-time user management."),
  bullet("Developed backend services alongside the tech lead, including diamond transaction systems, PK battle mechanics, cron jobs, data migration services, and DynamoDB ↔ PostgreSQL synchronization pipelines."),
  bullet("Built and deployed the marketing website end-to-end, including SEO optimization and deployment pipelines."),
  bullet("Developed an AI platform powering Paint (AI image generation) and Vida (AI video generation) applications."),
  bullet("Implemented unified backend infrastructure and admin dashboard systems for AI content management, categories, sliders, and moderation workflows."),
  bullet("Integrated Gemini Nano Banana AI pipelines for image/video generation systems."),
  bullet("Engineered real-time multiplayer gaming infrastructure for LivePlay using Socket.IO and Cocos Creator 3.x."),
  bullet("Built and shipped multiple real-money betting/casino games on the LivePlay platform, including Teen Patti, Greedy, and Fruitloop, covering game logic, betting mechanics, and live multiplayer synchronization."),
  bullet("Implemented resilient networking systems, including reconnect logic, heartbeat watchdog, intelligent bet batching, live multiplier synchronization, leaderboards, and game-state synchronization."),
  bullet("Worked extensively with AWS Lambda, AppSync, DynamoDB, PostgreSQL, Cognito, S3, GraphQL, Socket.IO, and CloudFront."),

  jobTitle("Software Engineer → Senior Software Engineer (Promoted) — Doodle Technologies Ltd."),
  jobMeta("Mirpur DOHS, Dhaka · 2022 – 2025"),
  bullet("Developed large-scale backend systems for Tribel, a US-based social media platform."),
  bullet("Built core features including stories, posts, collaborations, feeds, trending systems, and user engagement pipelines."),
  bullet("Recognized internally as a star contributor for resolving critical production issues and improving overall platform stability."),
  bullet("Optimized FFmpeg-based media processing pipelines significantly reduce video processing time and server load."),
  bullet("Integrated AWS Rekognition for automated content moderation, reducing manual review overhead."),
  bullet("Implemented user retention and engagement systems to improve platform activity and reduce churn."),
  bullet("Led the Wozaif recruitment platform development and transformed Figma designs into a scalable, production-ready system."),
  bullet("Designed system architecture for employer, employee, authentication, role management, and multilingual workflows."),
  bullet("Implemented multilingual support with RTL compatibility."),
  bullet("Architected and delivered Ticket Tomorrow end-to-end, including frontend, backend APIs, and admin dashboard systems."),
  bullet("Integrated bKash and SSLCommerz payment gateways with refund workflows, automated emails, invoice generation, and PDF systems."),
  bullet("Mentored junior developers and contributed to architecture decisions across multiple teams."),
  bullet("Built SEO-optimized multilingual company websites, achieving Lighthouse scores above 95+."),
  bullet("Improved inbound leads and organic traffic through frontend optimization and SEO improvements."),

  jobTitle("Software Engineer — Tech Hack Canada"),
  jobMeta("Banani, Dhaka · 2021 – 2022"),
  bullet("Built a MERN-based remote job platform connecting Bangladeshi professionals with Canadian remote opportunities."),
  bullet("Designed employer/job seeker workflows and scalable backend APIs."),
  bullet("Implemented monorepo architecture with shared type systems between frontend and backend."),
  bullet("Worked on authentication systems, dashboard flows, and application management pipelines."),

  jobTitle("Junior Full Stack Developer — Bengal Software"),
  jobMeta("Bashundhara RA, Dhaka · 2021"),
  bullet("Developed Pipo Bazar, an in-game top-up marketplace supporting PUBG, Call of Duty, and Clash of Clans."),
  bullet("Implemented product listing systems, cart flows, checkout systems, and order fulfillment workflows."),
  bullet("Built backend services for the Azan prayer-time application with REST APIs and an admin dashboard."),
  bullet("Implemented push notification infrastructure, achieving 98% delivery rate."),

  heading("Personal & Flagship Projects"),

  jobTitle("Gunti (Personal Finance & Expense Manager — Android, iOS, Web) · 2026 – Present"),
  bullet("Architected a cross-platform expense management platform powered by 11 independent Node.js microservices with isolated PostgreSQL databases."),
  bullet("Integrated SMS auto-parsing for 6+ Bangladeshi banks and mobile wallets."),
  bullet("Integrated payment systems, including bKash, Nagad, SSLCommerz, Google Play Billing, and Apple In-App Purchase."),
  bullet("Built AI-powered financial analytics and spending insights using OpenAI APIs."),
  bullet("Implemented local-first architecture using Room DB, CoreData, and Serwist PWA background synchronization."),

  jobTitle("Nexus RTC SDK · 2025 – Present"),
  bullet("Developed a custom real-time communication SDK with a proprietary signaling layer and media engine."),
  bullet("Achieved sub-50ms end-to-end latency in controlled test environments."),
  bullet("Worked with WebRTC internals, Kubernetes orchestration, Redis, ClickHouse, and AWS infrastructure."),

  jobTitle("Uppsala Central Gross (Sweden — Grocery E-Commerce) · 2026 – Present"),
  bullet("Built a complete grocery e-commerce ecosystem, including REST APIs, customer SPA, admin dashboard, and Android application."),
  bullet("Designed Prisma schema architecture with JWT authentication, RBAC, SSE-based real-time notifications, and bilingual support."),

  jobTitle("SocialHive (Social Media Platform — Full Stack Microservices) · 2025"),
  bullet("Engineered a social media platform powered by 16 microservices behind an API gateway."),
  bullet("Designed a 68-model PostgreSQL schema and implemented 8 feed algorithms."),
  bullet("Implemented OAuth authentication, JWT security, RBAC, real-time messaging, infinite scrolling, and notification systems."),

  jobTitle("Nagorik (Civic Issue Reporting Platform — Bangladesh) · 2025"),
  bullet("Built a bilingual civic issue reporting platform powered by 5 microservices."),
  bullet("Implemented dynamic RBAC with 9 roles and 33+ permissions."),
  bullet("Developed issue lifecycle management and location-based issue discovery systems across the Bangladesh administrative hierarchy."),

  heading("Technical Skills"),
  skillLine("Frontend:", "React, Next.js, Angular, Redux Toolkit, Zustand, React Query, Tailwind CSS, Shadcn UI, TypeScript"),
  skillLine("Backend:", "Node.js, Express, GraphQL, REST APIs, Microservices, Prisma, Zod"),
  skillLine("Cloud & DevOps:", "AWS Lambda, AppSync, S3, Cognito, DynamoDB, EC2, Docker, Kubernetes, Terraform, CI/CD, DigitalOcean, Cloudflare Pages/Workers"),
  skillLine("Real-Time Technologies:", "WebRTC, LiveKit, Agora SDK, Socket.IO, WebSockets"),
  skillLine("Databases:", "PostgreSQL, MongoDB, Redis, DynamoDB, SQLite"),
  skillLine("Mobile Development:", "Kotlin, Jetpack Compose, Swift, SwiftUI, Android MVVM"),
  skillLine("AI & Automation:", "Gemini Nano Banana AI, OpenAI API, Claude API, AI pipelines"),
  skillLine("Languages:", "TypeScript, JavaScript, Kotlin, Java, SQL"),
  skillLine("Tools & Infrastructure:", "Git, GitHub, FFmpeg, Firebase, CloudFront, Linux"),

  heading("Education"),
  bodyPara("BSc in Computer Science"),
  bodyPara("BRAC University · 2016 – 2020"),

  heading("Languages"),
  bodyPara("Bangla — Native"),
  bodyPara("English — Professional"),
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
        run: { font: FONT, size: 25, bold: true, color: "000000" },
        paragraph: {
          spacing: { before: 280, after: 100 },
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
  fs.writeFileSync(__dirname + "/Resume_of_Asif_Ahsan.docx", buf);
  console.log("written");
});
