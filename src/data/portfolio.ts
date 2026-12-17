import type { Portfolio } from "./types";

export const portfolio: Portfolio = {
  meta: {
    logoText: "</>",
    logoImage: "/visual studio logo.png",
    solutionName: "Syedusman.Portfolio",
    projectName: "Syedusman.Api",
    promptPath: "D:\\syedusman\\Syedusman.Portfolio",
  },

  profile: {
    name: "Syed Usman A",
    initials: "SYD",
    title: "Backend Engineer | .NET",
    tagline: "I build the part of the app you never see, and only notice when it breaks. So I make sure it doesn't",
    location: "Chennai",
    avatar: "/Syed_image.jpg", 
    openToWork: true,
    yearsOfExperience: 3,
    summary: [
      "I'm a backend developer in Chennai, working mostly in C# and ASP.NET Core. Right now I'm building JailsCorp, a platform that banks and NBFCs use to manage legal cases and recover debt.",
      "Before that I spent two years on full-stack work with React and .NET, so I know what it's like to be on the other side of an API. I try to build ones that are easy to use.",
      "The parts I like most are authentication, data flow and getting a slow query to behave. Lately I've also been exploring how AI features can fit into real applications.",
    ],
  },

  contact: {
    email: "syedusmannaim@gmail.com",
    github: "https://github.com/syedusman5",
    linkedin: "https://www.linkedin.com/in/syedusman5",
    website: "",
    resumeUrl: "/Syed_Usman_DotNet_Developer_Resume.pdf", 
  },

  stats: [
    { value: "3+", label: "years with .NET" },
    { value: "380+", label: "API endpoints on JailsCorp, team of 4" },
    { value: "140+", label: "domain entities in one codebase" },
    { value: "Enterprise", label: "scalable solutions" }
  ],

  skills: [
    { group: "Languages", items: ["C#", "TypeScript", "JavaScript", "SQL"] },
    { group: "Backend", items: ["ASP.NET Core", "Web API", "Entity Framework Core", "LINQ", "JWT authentication"] },
    { group: "Databases", items: ["SQL Server", "Azure SQL", "PostgreSQL"] },
    { group: "Architecture", items: ["Multi-tenant SaaS", "REST APIs", "Clean Architecture", "Design patterns", "Third-party API integration"] },
    { group: "Frontend", items: ["React", "Angular", "Tailwind CSS"] },
    { group: "Cloud & DevOps", items: ["Azure App Service", "Azure Functions", "Key Vault", "Blob Storage", "GitHub Actions", "Docker"] },
    { group: "Tools", items: ["Git", "Visual Studio", "Postman"] },
    { group: "AI-Assisted Development", items: ["Claude Code", "GitHub Copilot"] },
  ],

  experience: [
    {
      company: "Gharuda Infotech Private Limited",
      role: "Software Engineer",
      start: "Mar 2026",
      end: "Present",
      location: "Chennai",
      highlights: [
        "One of four developers building JailsCorp, a legal case and debt recovery platform for banks and NBFCs. I work across the APIs, security, reporting and business workflows.",
        "Built the sign-in and access layer: RSA-signed JWTs, refresh token rotation, BCrypt password hashing and role-based permissions.",
        "Closed security gaps such as user enumeration, leaked error details and open CORS, then added IP whitelisting and webhook signature checks.",
        "Moved secrets into Azure Key Vault and documents into Blob Storage, and worked on the eCourts and India Post integrations.",
        "Built the PDF and Excel reports, and set up GitHub Actions so deployments to IIS run automatically.",
      ],
      tech: ["C#", ".NET 10", "ASP.NET Core", "SQL Server", "Azure", "Angular"],
    },
    {
      company: "Jump Start Ninja LLP",
      role: "Software Engineer",
      start: "Mar 2024",
      end: "Feb 2026",
      location: "Chennai",
      highlights: [
        "Built and maintained business applications end to end, with React on the front and ASP.NET Core behind it.",
        "Tuned SQL queries and added indexes to speed up the slow ones.",
        "Wrote reusable React components and connected them to the APIs behind each workflow.",
        "Helped with releases and what came after them: deployment, monitoring, production issues and documentation.",
      ],
      tech: ["C#", "ASP.NET Core", "SQL Server", "React"],
    },
  ],

  projects: [
    {
      slug: "JailsCorp",
      name: "JailsCorp",
      summary:
        "Recovering a bad loan in India can mean SARFAESI, arbitration, DRT and more, each with its own steps and paperwork. JailsCorp gives banks, NBFCs and legal professionals one place to run those cases.",
      status: "live",
      role: "Backend Developer",
      year: "2026",
      stack: ["C#", ".NET 10", "ASP.NET Core", "EF Core", "SQL Server", "Azure", "Angular"],
      highlights: [
        "Supports SARFAESI, arbitration, DRT and related proceedings in one system.",
        "Connects to Indian eCourts and India Post.",
        "Uses RSA-signed JWTs, rotating refresh tokens and role-based access to control who gets in and what they can do.",
        "Generates PDF and Excel reports with iText7 and QuestPDF.",
      ],
      architecture: [
        "Clean Architecture, which keeps the legal workflow rules separate from the database.",
        "Case documents are stored in Azure Blob Storage and secrets in Azure Key Vault.",
        "GitHub Actions builds the app and deploys it to IIS.",
      ],
      metrics: [
        { value: "380+", label: "REST endpoints" },
        { value: "140+", label: "domain entities" },
      ],
      links: [{ label: "Project", url: "https://legal.jailscorp.com/#/login" }],
    },
    {
      slug: "InspectionOne",
      name: "Inspection One",
      summary:
        "An inspection management application I worked on as a full-stack developer, from the React screens to the .NET 8 APIs and the SQL Server database.",
      status: "live",
      role: "Full-Stack Developer",
      year: "2024",
      stack: ["React", ".NET 8", "SQL Server", "Azure"],
      highlights: [
        "Worked on both sides of each feature: the React interface and the API behind it.",
        "Implemented a real-time inspection tracking system that updated statuses across all connected devices.",
        "Optimized SQL queries and added indexes to improve performance.",
      ],
      architecture: [
        "React front end, .NET 8 Web API and SQL Server, hosted on Azure.",
      ],
      links: [{ label: "Project", url: "https://inspectiononestagingwebhost.azurewebsites.net/" }],
    },
    {
      slug: "Jarvis",
      name: "JARVIS – Personal AI Assistant",
      summary:
        "I always wanted to build something like JARVIS from Iron Man. The idea started with a simple problem: I often forgot where I had saved important work documents. So, I started building my own AI assistant using .NET. It can help find files, answer questions using an LLM, and perform tasks through a skill-based system. I also added a local AI fallback using Ollama, so it can still respond without depending on an internet connection.",
      status: "live",
      role: "Personal Project / .NET Developer",
      year: "2026",
      stack: [
        "C#",
        ".NET",
        "ASP.NET Core",
        "LLM",
        "Ollama",
        "REST APIs"
      ],
      highlights: [
        "Finds files and documents across folders when I can't remember where I saved them.",
        "Uses a skill-based approach to handle different tasks instead of putting everything into one large AI workflow.",
        "Includes a skill router that identifies the user's request and directs it to the appropriate skill.",
        "Integrates a public Weather API to fetch real-time weather information.",
        "Uses an LLM for natural language interactions and Ollama as a local fallback when cloud-based AI is unavailable."
      ],
      architecture: [
        "Built with C# and .NET, keeping the assistant's core logic separate from individual skills.",
        "Uses a skill router to decide which skill should handle each request.",
        "Supports both cloud-based AI and a locally running Ollama model for fallback responses."
      ],
      metrics: [
        { value: "4+", label: "Core capabilities" },
        { value: "2", label: "AI execution options" }
      ],
      links: [
        { label: "GitHub", url: "https://github.com/syedusman5/J.A.R.V.I.S.-Net" }
      ],
    }

  ],
};