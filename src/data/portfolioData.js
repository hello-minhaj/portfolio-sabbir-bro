import cvAsset from "@/assets/Md_Sabbir_Ahmed_CV.pdf.asset.json";

export const profile = {
  name: "Md Sabbir Ahmed",
  roles: ["Electrical & Electronics Engineer", "Lecturer", "Researcher"],
  focus: "Power Electronics • Renewable Energy • Electronics • Engineering Research",
  location: "Dhaka, Bangladesh",
  email: "sabbir1971ahmed@gmail.com",
  linkedin: "https://www.linkedin.com/in/md-sabbir-ahmed-1473961b1/",
  scholar: "https://scholar.google.com/citations?user=3in7M0gAAAAJ&hl=en",
  tagline: "Electrical & Electronics Engineer • Lecturer • Researcher",
};

export const CV_URL = cvAsset.url;
export const CV_FILENAME = "Md_Sabbir_Ahmed_CV.pdf";

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];


// Social links — structured so more can be added later.
export const socialLinks = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: profile.linkedin,
  },
  {
    id: "scholar",
    label: "Google Scholar",
    href: profile.scholar,
  },
];

export const about = {
  paragraphs: [
    "I am an Electrical & Electronics Engineer with an academic and professional background spanning power systems, power electronics, renewable energy, electronics and engineering simulation. My undergraduate studies focused on power, and my thesis work centred on multilevel inverter topologies and harmonic distortion reduction.",
    "Alongside engineering practice, I have worked as a lecturer and research assistant — delivering courses in electrical circuits and applied electronics, running MATLAB/Simulink laboratory sessions, and supporting research on power electronics, renewable energy systems and sustainable technologies.",
    "My goal is to apply engineering knowledge to practical, well-documented solutions: modelling systems carefully, validating them experimentally, and communicating results clearly to technical and non-technical audiences alike.",
  ],
};

export const skillAreas = [
  {
    title: "Power Electronics & Circuit Design",
    items: ["Inverter", "MATLAB/Simulink", "PSpice"],
  },
  {
    title: "Semiconductor & IC Design",
    items: ["Cadence Virtuoso", "Mask Design"],
  },
  {
    title: "Programming & Automation",
    items: ["Python", "C", "MATLAB"],
  },
  {
    title: "Renewable Energy & EV System Analysis",
    items: ["HOMER Pro", "RETScreen"],
  },
  {
    title: "Engineering Simulation & Technical Work",
    items: [
      "Engineering simulation",
      "Testing",
      "Technical documentation",
      "Data collection",
    ],
  },
  {
    title: "Professional Skills",
    items: ["Teamwork", "Public speaking", "Leadership", "Professional communication"],
  },
];

export const experience = [
  {
    role: "Lecturer — Electrical and Electronics Engineering",
    org: "Saic Institute of Management and Technology",
    place: "Dhaka, Bangladesh",
    period: "Jan 2025 – Jul 2025",
    points: [
      "Delivered courses on electrical circuits, power fundamentals, and applied electronics relevant to industrial systems.",
      "Conducted laboratory sessions using MATLAB/Simulink and circuit simulation tools for system modeling and performance analysis.",
      "Prepared technical documentation, assessments, and structured course materials aligned with engineering standards.",
      "Strengthened technical communication, reporting, and cross-functional coordination.",
    ],
  },
  {
    role: "Research Assistant",
    org: "FabLab, Daffodil International University",
    place: "Dhaka, Bangladesh",
    period: "May 2022 – Dec 2024",
    points: [
      "Performed engineering literature reviews on power electronics, renewable energy systems, and sustainable technologies.",
      "Conducted data collection, sample preparation, and experimental analysis for electronics and energy-related projects.",
      "Supported performance evaluation of system components and validation of experimental results.",
      "Developed technical diagrams, models, and structured research reports for project documentation and publications.",
      "Collaborated with multidisciplinary engineering teams to support R&D activities.",
    ],
  },
  {
    role: "Assistant Teacher — ICT, Guest",
    org: "Goalanda Nazir Uddin Pilot Govt. High School",
    place: "Rajbari, Bangladesh",
    period: "Dec 2023 – Apr 2024",
    points: [
      "Taught ICT fundamentals, computer applications, and basic programming concepts.",
      "Assisted in computer lab management, troubleshooting, and digital documentation tasks.",
    ],
  },
  {
    role: "Assistant Teacher — Physics & Course Coordinator, Guest",
    org: "Jannat Academy High School",
    place: "Dhaka, Bangladesh",
    period: "Jul 2020 – Nov 2023",
    points: [
      "Delivered instruction on electricity, electronics basics, and energy-related physics concepts.",
      "Managed academic schedules, examinations, and curriculum coordination activities.",
      "Awarded Best Assistant Teacher & Course Coordinator (2023) for leadership and performance.",
    ],
  },
];

export const education = [
  {
    degree: "MSc in Applied Physics & Electronics",
    institution: "Jahangirnagar University",
    place: "Savar, Dhaka, Bangladesh",
    period: "Jun 2025 – Present",
    details: [],
  },
  {
    degree: "BSc in Electrical and Electronic Engineering",
    institution: "Daffodil International University",
    place: "Daffodil Smart City, Birulia, Savar, Dhaka",
    period: "Jan 2020 – Jan 2024",
    details: [
      { label: "CGPA", value: "3.87 / 4.00" },
      { label: "Major", value: "Power" },
      {
        label: "Thesis",
        value:
          "Design of Nth Level Inverter using Asymmetric H-Bridge MLI Topology: with Techniques to minimize THD",
      },
    ],
  },
];

export const courses = [
  { title: "MATLAB & Simulink", org: "MathWorks – MathRamp Program" },
  { title: "Mastering C++ Programming Essentials", org: "Udemy" },
  { title: "JavaScript, PHP & Python Programming – Complete Course", org: "Udemy" },
  {
    title: "Training on IC Mask Design",
    org: "UlkaSemi Private Bangladesh Ltd.",
    date: "December 2024",
  },
  {
    title: "Internship – Power Distribution & Electrical Systems",
    org: "Dhaka Electric Supply Company Limited (DESCO)",
    date: "January 2024 – February 2024",
  },
  {
    title: "Industrial Internship – Electronics & Engineering Operations",
    org: "Innova Engineering Ltd.",
    date: "February 2019 – April 2019",
  },
  {
    title: "National Skills Certificate – Computer Operation (Level 3)",
    org: "National Skills Development Authority (NSDA), Bangladesh",
  },
  {
    title: "Computer Office Application – 360 Hours",
    org: "Bangladesh Technical Education Board (BTEB)",
  },
];
