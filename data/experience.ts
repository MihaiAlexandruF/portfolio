export type Experience = {
  company: string
  role: string
  start: string
  end?: string
  location?: string
  bullets: string[]
  tech?: string[]
  logo?: string
}

export const experience: Experience[] = [
  {
    company: "Breakingpoint",
    role: "Full-Stack Developer",
    start: "10/2025",
    location: "Bucharest",
    bullets: [
      "Engineered and maintain full-stack fintech brokerage platforms (TMA & PCA) serving 70,000+ live users, owning backend REST APIs, web portals, admin CRMs, and deployment end-to-end.",
      "Built the full client validation pipeline: ID/buletin validation, KYC verification, GDPR-compliant consent, and OTP-based digital contract signing with real-time document synchronization.",
      "Designed the agent enrollment flow with automated pre-filled contract generation and a new phone-verification registration/login flow with email-based session restore.",
      "Delivered a PDF viewer, Excel export for the referral program, Google Drive backup integration, postal code geocoding, and automated 15-day expiration rules for external agents.",
      "Independently built native agent mobile apps with Flutter, including lead management; integrated social login (Facebook, Google, Apple) and SendGrid notifications.",
      "Resolved security and GDPR compliance audit findings and shipped versioned production releases."
    ],
    tech: ["Vue.js", "Flutter", "Tailwind CSS", "PHP", "CodeIgniter 4", "MySQL", "Docker", "Traefik", "SendGrid", "REST APIs", "Git"],
  },
  {
    company: "Lucian Soft",
    role: "Web Development Intern",
    start: "01/2024",
    end: "05/2024",
  location: "Bucharest",
    bullets: [
      "Built and shipped web features with C#, Java, ASP.NET, Spring and JavaScript — owned tasks end-to-end.",
      "Collaborated via pair programming and code reviews to ensure production-ready releases.",
      "Integrated and tested RESTful APIs with Postman and documented integration steps.",
      "Improved frontend performance and maintainability through refactors and reduced render-blocking assets.",
      "Tuned SQL Server queries and recommended indexing that reduced latency and improved reliability."
    ],
    tech: ["C#", "ASP.NET","Java", "JavaScript", "HTML", "CSS", "SQL Server", "Git", "Postman", "Responsive Design"],
  }
]

export default experience
