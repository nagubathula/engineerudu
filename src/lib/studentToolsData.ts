export type ToolCategory =
  | "Coding & Dev"
  | "Design & Diagrams"
  | "CAD & Hardware"
  | "Cloud & Hosting"
  | "Productivity";

export type BranchTag = "All Branches" | "CSE / IT" | "ECE / EEE" | "Mech / Civil";

export interface StudentTool {
  id: string;
  name: string;
  vendor: string;
  category: ToolCategory;
  branches: BranchTag[];
  benefit: string;
  requirement: string;
  duration: string;
  claimUrl: string;
  honestNote: string;
  featured?: boolean;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  "Coding & Dev",
  "Design & Diagrams",
  "CAD & Hardware",
  "Cloud & Hosting",
  "Productivity",
];

export const BRANCH_FILTERS: BranchTag[] = [
  "All Branches",
  "CSE / IT",
  "ECE / EEE",
  "Mech / Civil",
];

export const studentTools: StudentTool[] = [
  {
    id: "figma-education",
    name: "Figma Education",
    vendor: "Figma",
    category: "Design & Diagrams",
    branches: ["All Branches"],
    benefit: "Free Figma Professional plan (unlimited files, dev mode, FigJam & team prototypes).",
    requirement: "College email + SheerID student verification",
    duration: "Renewable while enrolled",
    claimUrl: "https://www.figma.com/education",
    honestNote: "Educational teams are for learning & college projects, not commercial client work.",
    featured: true,
  },
  {
    id: "jetbrains-student",
    name: "JetBrains Student Pack",
    vendor: "JetBrains",
    category: "Coding & Dev",
    branches: ["CSE / IT", "ECE / EEE"],
    benefit: "Free access to IntelliJ IDEA Ultimate, PyCharm Pro, WebStorm, CLion, DataGrip & more.",
    requirement: "College email or verified GitHub Student Pack",
    duration: "1 year, renewable annually while enrolled",
    claimUrl: "https://www.jetbrains.com/student",
    honestNote: "Strictly for non-commercial student learning; switches to paid/community after graduation.",
    featured: true,
  },
  {
    id: "autodesk-education",
    name: "Autodesk Education (AutoCAD, Fusion, Revit)",
    vendor: "Autodesk",
    category: "CAD & Hardware",
    branches: ["Mech / Civil", "ECE / EEE"],
    benefit: "Free educational access to AutoCAD, Fusion, Revit, Inventor & Maya.",
    requirement: "College email + student ID / enrollment letter",
    duration: "1 year, renewable while enrolled",
    claimUrl: "https://www.autodesk.com/education/edu-software/overview",
    honestNote: "Exports include educational watermark/flags; for academic and portfolio practice only.",
    featured: true,
  },
  {
    id: "github-student-pack",
    name: "GitHub Student Developer Pack",
    vendor: "GitHub",
    category: "Coding & Dev",
    branches: ["All Branches"],
    benefit: "Master student bundle: GitHub Pro, Copilot Pro, cloud credits, domains & 50+ partner perks.",
    requirement: "College email + dated Student ID or fee receipt",
    duration: "Renews every 2 years while enrolled",
    claimUrl: "https://education.github.com/pack",
    honestNote: "Best starting point — verifying this once unlocks many partner tools below automatically.",
    featured: true,
  },
  {
    id: "github-copilot-pro",
    name: "GitHub Copilot Pro",
    vendor: "GitHub",
    category: "Coding & Dev",
    branches: ["CSE / IT", "ECE / EEE"],
    benefit: "Free AI code completion & chat inside VS Code and JetBrains IDEs.",
    requirement: "Included after GitHub Student Pack approval",
    duration: "Free while student status is active",
    claimUrl: "https://education.github.com/pack",
    honestNote: "Great for learning faster, but write & understand your own logic for coding tests and interviews.",
  },
  {
    id: "azure-for-students",
    name: "Microsoft Azure for Students",
    vendor: "Microsoft",
    category: "Cloud & Hosting",
    branches: ["CSE / IT", "ECE / EEE"],
    benefit: "Free student cloud credit & sandbox services to practice hosting APIs, VMs & databases.",
    requirement: "College email verification (no credit card needed)",
    duration: "12 months, renewable while eligible",
    claimUrl: "https://azure.microsoft.com/free/students",
    honestNote: "Watch resource quotas and shut down unused VMs so your free credits last the whole year.",
  },
  {
    id: "notion-education",
    name: "Notion Plus for Education",
    vendor: "Notion",
    category: "Productivity",
    branches: ["All Branches"],
    benefit: "Free Notion Plus upgrade with unlimited blocks, file uploads & 30-day page history.",
    requirement: "Sign up or switch email to your college email",
    duration: "Active while enrolled as a student",
    claimUrl: "https://www.notion.so/product/notion-for-education",
    honestNote: "Individual Plus tier is free; multi-member team workspaces still follow standard pricing.",
  },
  {
    id: "miro-education",
    name: "Miro Education",
    vendor: "Miro",
    category: "Design & Diagrams",
    branches: ["All Branches"],
    benefit: "Free Education plan with unlimited boards for system design, flowcharts & project planning.",
    requirement: "College email + student ID verification",
    duration: "2 years, renewable while enrolled",
    claimUrl: "https://miro.com/education",
    honestNote: "Ideal for group capstone planning and architecture diagrams without board limits.",
  },
  {
    id: "ansys-student",
    name: "Ansys Student",
    vendor: "Ansys",
    category: "CAD & Hardware",
    branches: ["Mech / Civil", "ECE / EEE"],
    benefit: "Free Ansys Workbench bundle for structural FEA, CFD & electronics simulation practice.",
    requirement: "Free educational download (Windows 64-bit)",
    duration: "Annual renewable student release",
    claimUrl: "https://www.ansys.com/academic/students",
    honestNote: "Includes node/element limits suited for learning and academic projects, not full industry meshes.",
  },
  {
    id: "altium-student",
    name: "Altium Designer Student",
    vendor: "Altium",
    category: "CAD & Hardware",
    branches: ["ECE / EEE"],
    benefit: "Free student license for multi-layer PCB schematic capture and 3D board layout.",
    requirement: "Verified college email address",
    duration: "6–12 months, renewable while enrolled",
    claimUrl: "https://www.altium.com/education",
    honestNote: "Great resume skill for ECE/IoT hardware roles; verify annual renewal with your college ID.",
  },
  {
    id: "unity-student",
    name: "Unity Student Plan",
    vendor: "Unity",
    category: "CAD & Hardware",
    branches: ["CSE / IT", "All Branches"],
    benefit: "Free Unity Student license for 3D, AR/VR, simulations & game development projects.",
    requirement: "GitHub Student Pack or SheerID verification",
    duration: "1 year, renewable while enrolled",
    claimUrl: "https://www.unity.com/products/unity-student",
    honestNote: "For non-commercial student learning & portfolio builds.",
  },
  {
    id: "postman-student",
    name: "Postman Student Program",
    vendor: "Postman",
    category: "Coding & Dev",
    branches: ["CSE / IT", "ECE / EEE"],
    benefit: "Free API testing training, Student Expert badge & collaborative API workspaces.",
    requirement: "College email sign-up on Student Portal",
    duration: "Ongoing while enrolled",
    claimUrl: "https://www.postman.com/student-program",
    honestNote: "Good way to learn REST API debugging and add practical backend testing proof to GitHub.",
  },
  {
    id: "lucidchart-education",
    name: "Lucidchart Education",
    vendor: "Lucid",
    category: "Design & Diagrams",
    branches: ["All Branches"],
    benefit: "Free educational upgrade for UML diagrams, ER schemas & system architecture charts.",
    requirement: "College email verification",
    duration: "Active while enrolled",
    claimUrl: "https://www.lucidchart.com/pages/usecase/education",
    honestNote: "Clean tool for database ER diagrams and project documentation in final-year reports.",
  },
  {
    id: "mongodb-student",
    name: "MongoDB Atlas Student Pack",
    vendor: "MongoDB",
    category: "Cloud & Hosting",
    branches: ["CSE / IT", "ECE / EEE"],
    benefit: "Free Atlas credits + free MongoDB certification exam voucher via GitHub Student Pack.",
    requirement: "Approved GitHub Student Developer Pack",
    duration: "One-time pack benefit",
    claimUrl: "https://www.mongodb.com/students",
    honestNote: "Claim the certification voucher only when you are ready to take the exam within its validity window.",
  },
  {
    id: "digitalocean-student",
    name: "DigitalOcean Student Credit",
    vendor: "DigitalOcean",
    category: "Cloud & Hosting",
    branches: ["CSE / IT"],
    benefit: "Free hosting credits to deploy full-stack apps, Docker containers & Linux droplets.",
    requirement: "Approved GitHub Student Developer Pack",
    duration: "12 months from activation",
    claimUrl: "https://education.github.com/pack",
    honestNote: "New DigitalOcean accounts only; check card/PayPal verification rules and set billing alerts.",
  },
  {
    id: "namecheap-student-domain",
    name: "Namecheap Free .me Domain",
    vendor: "Namecheap",
    category: "Cloud & Hosting",
    branches: ["All Branches"],
    benefit: "1-year free .me domain registration + SSL to host your personal portfolio site.",
    requirement: "Approved GitHub Student Developer Pack",
    duration: "1 year free",
    claimUrl: "https://nc.me",
    honestNote: "Turn off auto-renew if you don't want to pay standard renewal fees in year 2.",
  },
];
