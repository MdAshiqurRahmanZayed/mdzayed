export const portfolioData = {
  profile: {
    name: "Md. Ashiqur Rahman Zayed",
    role: "Software Engineer",
    company: "Scandinavian Fullstack BD Limited",
    avatar: "/md-zayed-profile.png",
    email: "mdarzayed01@gmail.com",
    phone: "+88 01558920843",
    location: "Dhaka, Bangladesh",
    locationLink: "https://maps.app.goo.gl/7wLcJhHiEoJr9Yik7",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233013.5361534093!2d90.34772926521753!3d23.87107764999819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c42a59476447%3A0x924a6ea3d6644b69!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1750000000000!5m2!1sen!2sbd",
    socials: [
      { href: "https://www.linkedin.com/in/md-ashiqur-rahman-zayed", label: "LinkedIn" },
      { href: "https://github.com/MdAshiqurRahmanZayed/", label: "GitHub" }
    ],
  },
  about: {
    headline: "I build scalable backend systems and LLM-powered workflows.",
    bio: "Django and Odoo work across ERP, SaaS and investment platforms, from APIs and authentication to background jobs and real-time features.",
    stats: [
      { label: "Years of experience", value: "2+", href: "/career" },
      { label: "Projects completed", value: "10+", href: "/creative-showcase" },
      { label: "Industry projects", value: "4", href: "/career" },
      { label: "Certifications", value: "7+", href: "/achievement" },
    ],
  },
  experience: [
    {
      company: "Scandinavian Fullstack BD Limited",
      role: "Associate Software Engineer - L1",
      period: "December 2025 - Present",
      description: [
        "Set up the backend of a new Django ERP portal (JWT and Google OAuth, Docker, LocalStack S3, Sentry, Swagger) and developed APIs for revenue and KPI dashboards, billing, and the customer portal.",
        "Integrated Swedish BankID QR-code login into a client's Django SaaS product, and delivered Odoo manufacturing features (work orders, delivery-note PDFs, test suites) for another client.",
        "Implemented a recruitment and onboarding workflow in Strativ's Odoo ERP: token-based onboarding forms, a three-step salary approval chain, generated offer letters, and automatic employee creation at hire.",
      ],
    },
    {
      company: "Strativ BD Limited",
      role: "Software Engineer (Backend) - J1",
      period: "September 2024 - November 2025",
      description: [
        "Built a meeting management module with Google Calendar OAuth sync, recurring events, and automated agenda and protocol emails, plus a real-time Chrome extension for live notes on Django Channels WebSockets.",
        "Designed an automated report system that delivers scheduled reports through background job queues, with magic-link access and templated emails, eliminating the client's manual weekly reporting.",
      ],
    },
    {
      company: "Strativ BD Limited",
      role: "Intern",
      period: "June 2024 - August 2024",
      description: [
        "Developed REST APIs for the Actions & Prioritization module of a Django investment platform, including a task model redesign, Kanban views, and role-based visibility rules with a data-migration script.",
      ],
    },
  ],
  education: [
    {
      institution: "Noakhali Science and Technology University",
      degree: "BSc. in Computer Science and Telecommunication Engineering",
      description: "Studied Computer Science with focus on telecommunications engineering.",
    },
  ],
  skills: [
    { name: "Languages", items: ["Python", "JavaScript", "C++"] },
    { name: "Backend", items: ["Django", "Django REST Framework"] },
    { name: "Frontend", items: ["React", "HTMX", "HTML", "CSS"] },
    { name: "AI/ML", items: ["LLMs", "LangChain", "Machine Learning"] },
    { name: "DevOps", items: ["Docker", "CI/CD", "Grafana", "Loki", "Prometheus", "Kubernetes"] },
    { name: "Tools", items: ["PostgreSQL", "Git"] },
  ],
  industrialProjects: [
    {
      title: "ERP Portal Backend",
      description: "Set up the backend of a new Django ERP portal with JWT and Google OAuth, Docker, LocalStack S3, Sentry and Swagger, and built APIs for revenue and KPI dashboards, billing, and the customer portal.",
      tech: ["Django", "JWT", "Docker", "Sentry"],
    },
    {
      title: "Recruitment & Onboarding Workflow",
      description: "Implemented token-based onboarding forms, a three-step salary approval chain, generated offer letters, and automatic employee creation at hire in an Odoo ERP.",
      tech: ["Odoo", "Python", "PostgreSQL"],
    },
    {
      title: "Meeting Management Module",
      description: "Built Google Calendar OAuth sync, recurring events, automated agenda and protocol emails, and a real-time Chrome extension for live notes over Django Channels WebSockets.",
      tech: ["Django Channels", "WebSockets", "Google OAuth"],
    },
    {
      title: "Automated Report System",
      description: "Designed scheduled report delivery through background job queues with magic-link access and templated emails, eliminating the client's manual weekly reporting.",
      tech: ["Django", "Celery", "Redis"],
    },
  ],
  projects: [
    {
      title: "Django Observability",
      description: "Built a fully managed Django observability template integrating Prometheus metrics, Loki log aggregation, Grafana dashboards, Alertmanager with Slack notifications, and Sentry error tracking — all orchestrated with Docker Compose.",
      image: "https://raw.githubusercontent.com/MdAshiqurRahmanZayed/django-observability/refs/heads/main/screenshots/docs/main-page.png",
      link: "https://mdashiqurrahmanzayed.github.io/django-observability/",
      category: "Web Development",
    },
    {
      title: "AI Document Intelligence",
      description: "AI-powered platform for invoices and receipts. Ingests PDFs, scans, images and spreadsheets with OCR, extracts structured data using Gemini, validates it and flags issues for human review, then offers hybrid keyword and semantic search plus cited Q&A. Built with FastAPI, Celery, Redis, PostgreSQL with pgvector, and Next.js.",
      image: "https://raw.githubusercontent.com/MdAshiqurRahmanZayed/ai-document-intelligence/main/docs/images/document-detail.jpg",
      link: "https://github.com/MdAshiqurRahmanZayed/ai-document-intelligence",
      category: "Web Development, AI",
    },
    {
      title: "Job-Portal",
      description: "Developed an online job portal to streamline the job search and hiring process, facilitating connections between job seekers and employers. Key features include job search filters, user profiles, job application tracking, and job posting management.",
      image: "https://raw.githubusercontent.com/MdAshiqurRahmanZayed/Job-Portal/refs/heads/main/screenshot/main.png",
      link: "https://github.com/MdAshiqurRahmanZayed/Job-Portal",
      category: "Web Development",
    },
    {
      title: "QuantumGoods",
      description: "QuantumGoods is a robust e-commerce platform developed with Django, featuring a sleek Bootstrap interface for a modern shopping experience. Integrated with SSLCOMMERZ for secure payment transactions and coupon functionality for discounts.",
      image: "https://raw.githubusercontent.com/MdAshiqurRahmanZayed/QuantumGoods/refs/heads/main/screenshots/a.png",
      link: "https://github.com/MdAshiqurRahmanZayed/QuantumGoods",
      category: "Web Development",
    },
    {
      title: "KnowledgeKernel",
      description: "Knowledge-Kernel is an e-learning website through which the students will get the opportunity to acquire their skills in various subjects. Have Assesment sections and payment methods.",
      image: "https://raw.githubusercontent.com/MdAshiqurRahmanZayed/KnowledgeKernel/refs/heads/main/screenshot/main-page.png",
      link: "https://github.com/MdAshiqurRahmanZayed/KnowledgeKernel",
      category: "Web Development",
    },
    {
      title: "IrisPrediction",
      description: "This project implements a machine learning pipeline for classifying iris flowers into their respective species based on sepal and petal measurements. It demonstrates the complete workflow, from data preprocessing and exploratory analysis to model training and evaluation using Scikit-learn.",
      image: "https://raw.githubusercontent.com/MdAshiqurRahmanZayed/IrisPrediction/refs/heads/main/screenshot/a.png",
      link: "https://github.com/MdAshiqurRahmanZayed/IrisPrediction",
      category: "Web Development, Machine Learning",
    }
  ],
  certifications: [
    { title: "Mastering DevOps: From Fundamentals to Advanced Practices", link: "https://ostad.app/share/certificate/c43390-md.-ashiqur-rahman-zayed" },
    { title: "Python for Everybody", link: "https://coursera.org/share/cc306ea79742189ddfcdf273b138bb2c" },
    { title: "Full Stack Web Development With Python & JavaScript", link: "https://res.cloudinary.com/bohubrihi/image/upload/v1716313364/production/664cdd1025b619c01af50d75.pdf" },
    { title: "Using Python to Interact with the Operating System", link: "https://coursera.org/share/f1c90c4e9eb5d653106f31bb78c62560" },
    { title: "Linux for Developers", link: "https://coursera.org/share/f9665d160509b1eb1451810102a6806f" },
    { title: "Supervised Machine Learning: Regression and Classification", link: "https://coursera.org/share/a8697a766d075764b548a325615e6444" },
    { title: "Object-Oriented Data Structures in C++", link: "https://coursera.org/share/5f2e06da59bdde3eeda5f4c45e7fa702" },
  ],
  achievements: [
    {
      title: "Runner-up, Strativ AB Summer Hackathon 2024",
      description: "Contributed to building an LLM-based ERP solution where users upload files like SOPs, leave, requisition policies, etc., allowing employees to query them via a chat system.",
    },
  ],
};