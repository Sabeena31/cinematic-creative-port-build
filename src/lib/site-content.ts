export const profile = {
  name: "Sabeena Kachary",
  role: "Building Digital Experiences & Connecting Technology",
  location: "India",
  bio: "I'm a technology student interested in how digital systems are built, secured, designed, and brought together to solve real-world problems.",
  github: "https://github.com/Sabeena31",
  linkedin: "https://www.linkedin.com/in/sabeena-kachary-041366259/",
};

export type Project = {
  title: string;
  description: string;
  live?: string;
  liveLabel?: string;
  github?: string;
  note?: string;
  tags: string[];
};

export const techProjects: Project[] = [
  {
    title: "IncidentIQ",
    description:
      "A SOC-style incident response platform that simulates credential-stuffing attacks, helping analysts detect suspicious activity, investigate incidents, evaluate response actions, and track the incident through verification and audit reporting.",
    live: "https://incidentiq-sabeena.vercel.app",
    liveLabel: "Live app",
    github: "https://github.com/Sabeena31/incidentiq",
    tags: ["SOC", "Incident response", "Cybersecurity"],
  },
  {
    title: "RiskSphere | GRC Platform",
    description:
      "A Governance, Risk & Compliance platform that brings together risk management, security controls, compliance frameworks, evidence, audits, findings, and remediation in one connected workflow.",
    live: "https://risk-sphere-sabeena.vercel.app",
    liveLabel: "Live app",
    github: "https://github.com/Sabeena31/RiskSphere",
    tags: ["GRC", "Risk management", "Compliance"],
  },
  {
    title: "StudyCircle",
    description:
      "A full-stack study-partner platform that helps students find compatible study partners and collaborate through shared study rooms with tasks, progress tracking, a study timer, and chat.",
    live: "https://studycircle-sabeena.vercel.app",
    liveLabel: "Live app",
    github: "https://github.com/Sabeena31/studycircle",
    tags: ["MERN", "Full stack", "Web app"],
  },
  {
    title: "Security Event Monitoring & Threat Detection Platform",
    description:
      "A Python and Streamlit-based security monitoring platform that analyzes security events and uses explainable rule-based detection to identify suspicious activity.",
    live: "https://security-monitor.streamlit.app",
    liveLabel: "Live app",
    github: "https://github.com/Sabeena31/security-event-monitoring-platform",
    tags: ["Python", "Streamlit", "Threat detection"],
  },
  {
    title: "Vehicle Service Management System",
    description:
      "A group academic web application for vehicle servicing. My contribution focused on frontend development and UI implementation.",
    live: "https://vehicle-service-management-system-rho.vercel.app/",
    liveLabel: "Live site",
    github: "https://github.com/Sabeena31/vehicle-service-management-system",
    tags: ["Frontend", "Web app", "Group project"],
  },
  {
    title: "TrustShare — Secure File Sharing Platform",
    description:
      "A cybersecurity-focused full-stack secure file-sharing platform built with SQLite, JWT authentication, and Argon2 password hashing.",
    live: "https://trust-share-puce.vercel.app/",
    liveLabel: "Live Demo",
    tags: ["Cybersecurity", "React / Vite", "FastAPI / Python"],
  },
];

export const designProjects: Project[] = [
  {
    title: "Medit — Meditation & Wellness App",
    description:
      "A UI/UX design project focused on creating a calm and accessible digital experience for meditation and wellness.",
    live: "https://www.figma.com/design/pXqwo677YiMYNlkt16tARp/Medit?node-id=0-1&p=f&t=FtwurZ91D207sZXx-0",
    liveLabel: "View Figma design",
    tags: ["UI/UX Product Design", "Figma", "Mobile"],
  },
  {
    title: "Safar, Not Suffer — Solo Travel App",
    description:
      "A UI/UX and product design project focused on helping solo travelers plan and navigate their journeys more confidently.",
    live: "https://www.figma.com/design/1Xb9nHSIEmTtBih6Xu4E5u/SOLO-TRAVEL-APP-DESIGN?node-id=0-1&t=eXfTumgVC5XBvq4S-1",
    liveLabel: "View Figma design",
    tags: ["UI/UX Product Design", "Figma", "Mobile"],
  },
];

export const focusAreas = [
  {
    index: "01",
    title: "Cybersecurity",
    body: "Security event analysis, rule-based threat detection, and building tools that make suspicious activity explainable rather than opaque.",
  },
  {
    index: "02",
    title: "Governance, Risk & Compliance",
    body: "Studying how policy, risk and control frameworks translate into decisions teams can actually act on.",
  },
  {
    index: "03",
    title: "UI/UX & Product Design",
    body: "Interface, product and visual design — calm layouts, clear hierarchy, and flows designed around real user context.",
  },
  {
    index: "04",
    title: "Business Technology & Integration",
    body: "Connecting business requirements with technology solutions through API integrations, implementation workflows, system coordination and process optimisation.",
  },
];

export const experience = [
  {
    index: "01",
    role: "Developer Intern",
    org: "Infosys Springboard",
    meta: "Remote · November–December",
    body: "Developed TrustShare, a secure file-sharing platform with separate accounts for users, organizations and administrators. Worked with role-specific permissions and validated recipient view and download access against sender settings.",
  },
  {
    index: "02",
    role: "Web UI/UX Engineer",
    org: "Redalis",
    meta: "Part-time, Remote · February–August",
    body: "Gathered stakeholder requirements and translated business needs into interface designs and interactive prototypes using Figma. Collaborated with frontend and backend developers and refined designs based on feedback to support implementation.",
  },
  {
    index: "03",
    role: "Cyber Security Intern",
    org: "ApexPlanet Software Pvt. Ltd.",
    meta: "Remote · June–July",
    body: "Performed vulnerability assessments, network scanning and traffic analysis in a virtual cybersecurity lab. Documented security findings, evaluated risk levels and recommended mitigation measures.",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA) — Information Security & Management Services",
    school: "JAIN (Deemed-to-be) University, Bengaluru",
    period: "2025 — 2027",
    result: "Average SGPA (Semesters 1–3): 8.74",
  },
  {
    degree: "Bachelor of Computer Applications (BCA) — General",
    school: "Kristu Jayanti (Deemed-to-be) University, Bengaluru",
    period: "2022 — 2025",
    result: "CGPA 8.36",
  },
];

export const skillGroups = [
  {
    index: "01",
    title: "Cybersecurity & Information Security",
    items: [
      "Vulnerability Assessment",
      "Network Scanning",
      "Traffic Analysis",
      "Risk Identification",
      "Security Reporting",
      "Authentication and Authorization",
      "JWT",
      "Access Control",
      "Wireshark",
      "Nmap",
      "Risk Assessment",
      "Risk Register",
      "Security Controls & Policies",
      "Compliance & Governance",
      "Audit Documentation",
      "Risk Remediation",
      "Security Monitoring",
      "Log Analysis",
      "Networking & Security",
    ],
  },
  {
    index: "02",
    title: "Software & Application Development",
    items: [
      "Python",
      "Java",
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "SQL",
      "HTML",
      "CSS",
      "REST APIs",
      "JSON",
      "CRUD Operations",
      "Debugging",
      "Input Validation",
    ],
  },
  {
    index: "03",
    title: "Product Design & UI/UX",
    items: [
      "Figma",
      "UI/UX Design",
      "Prototyping",
      "Interface Design",
      "Requirements Gathering",
      "Design Systems",
      "Stakeholder Collaboration",
      "Framer",
      "Wireframing",
      "Responsive UI Design",
    ],
  },
  {
    index: "04",
    title: "Business Technology & Integration",
    items: [
      "API Integration",
      "REST API Integration",
      "Business Requirements Analysis",
      "Technical Implementation",
      "Workflow Documentation",
      "System Integration",
      "Stakeholder Communication",
      "Process Understanding",
    ],
  },
];

export const certifications: { name: string; issuer: string; url?: string }[] = [
  {
    name: "Junior Cybersecurity Analyst",
    issuer: "Cisco",
    url: "https://www.credly.com/badges/7c0cbea3-6c73-4e5b-a61e-5f72589196eb/public_url",
  },
  {
    name: "Certified Ethical Hacker (CEH)",
    issuer: "LinkedIn Learning",
    url: "https://www.linkedin.com/learning/certificates/a508d5cf49767fe9ae063ed9424619009aafa43257b1ddc5e63a9f55d7b95c3a?trk=share_certificate",
  },
  {
    name: "UI/UX Training Course",
    issuer: "Internshala",
    url: "https://trainings.internshala.com/s/v/3059002/c632e37e",
  },
  {
    name: "Foundations of User Experience Design",
    issuer: "Coursera / Google",
    url: "https://www.coursera.org/account/accomplishments/records/6RRWHRRZR92L",
  },
];

export const inProgressCertifications = [{ name: "CompTIA Security+" }];
