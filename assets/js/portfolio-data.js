/**
 * Farzana Easmin Sneha — Central Portfolio Data Engine
 * Single Source of Truth for both index.html and admin.html
 * ZERO DUMMY PROJECTS — Only verified, real data.
 */

const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: "Farzana Easmin Sneha",
    role: "Computer Science Undergraduate & Aspiring AI Engineer",
    statusBadge: "Open for AI Engineer Internships & Tech Roles",
    institution: "Daffodil International University",
    gradYear: "2027",
    email: "farzanasneha161@gmail.com",
    github: "https://github.com/ssssnehaaaa",
    githubUsername: "ssssnehaaaa",
    linkedin: "https://www.linkedin.com/in/farzana-easmin-sneha",
    location: "Mirpur-14, Dhaka-1206, Bangladesh",
    bioHeadline: "Computer Science undergraduate at Daffodil International University. Focused on Artificial Intelligence, machine learning workflows, and robust software engineering in C & C++.",
    bioDescription: "Passionate about algorithmic problem solving, intelligent agentic workflows, and bridging technical engineering with digital brand communication. Based in Mirpur-14, Dhaka, graduating in 2027."
  },
  academics: {
    diu: {
      degree: "BSc in Computer Science and Engineering",
      school: "Daffodil International University (DIU)",
      period: "July 2023 — Expected April 2027",
      cgpa: "3.35",
      scale: "4.00",
      courses: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (C++)",
        "Structured Programming (C)",
        "Discrete Mathematics",
        "Database Systems"
      ]
    },
    dcc: {
      degree: "Higher Secondary Certificate (HSC), Science",
      school: "Dhaka Commerce College (DCC)",
      period: "Passing Year: 2022",
      gpa: "5.00",
      scale: "5.00 (A+)",
      courses: [
        "Higher Mathematics",
        "Physics",
        "Information & Communication Tech (ICT)"
      ]
    }
  },
  // ZERO fake projects. Managed strictly by Farzana via admin.html
  projects: [],
  certificates: [
    {
      id: "cert-1",
      title: "AI Innovation Hackathon 2026: From Learning to Impact",
      issuer: "Department of CSE, Daffodil International University (DIU AICOS) & World AI Alliance",
      date: "2026",
      tag: "AI Hackathon 2026",
      img: "assets/images/cert-ai-hackathon-2026.jpg",
      desc: "Awarded in recognition of active participation in Phase-1 of the AI Innovation Hackathon 2026: From Learning to Impact. Seed funded by World AI Alliance, lead by CSE AI Centre, and supported by Daffodil AI Club, Cyber Security Club, and AR/VR & Game Dev Lab."
    },
    {
      id: "cert-2",
      title: "UIU CSE FEST 2025 Robo Soccer",
      issuer: "Department of CSE & Robotics Club, United International University (UIU)",
      date: "2025",
      tag: "Robo Soccer 2025",
      img: "assets/images/cert-robo-soccer-2025.jpg",
      desc: "In recognition of active participation in the prestigious ‘UIU CSE FEST 2025 Robo Soccer’ robotics competition representing Daffodil International University with Team TEAM_QUEMIRABOBO."
    },
    {
      id: "cert-3",
      title: "Research Fundamentals Bootcamp: Turning Ideas into Research",
      issuer: "Research Wing, CSE DIU & Health Informatics Research Lab (HIRL)",
      date: "July 12-14, 2026",
      tag: "Research Wing DIU",
      img: "assets/images/cert-research-bootcamp-2026.jpg",
      desc: "Successfully participated in the Research Fundamentals Bootcamp: Turning Ideas into Research held from 12-14 July 2026. Commended for active participation and dedication to academic computing research."
    },
    {
      id: "cert-4",
      title: "Project Showcasing at BITFEST 2025",
      issuer: "Department of CSE, Khulna University of Engineering & Technology (KUET)",
      date: "January 3-4, 2025",
      tag: "KUET BITFEST 2025",
      img: "assets/images/cert-bitfest-kuet-2025.jpg",
      desc: "Proudly presented for participating in the technical Project Showcasing event at BITFEST 2025, organized by the Department of Computer Science and Engineering, KUET on 3-4 January, 2025."
    }
  ],
  skills: {
    core: [
      { name: "C", detail: "Pointers, Memory, Structs", primary: true },
      { name: "C++", detail: "OOP, STL, Classes", primary: true },
      { name: "Data Structures", detail: "Arrays, Lists, Stacks, Trees", primary: false },
      { name: "Problem Solving", detail: "Algorithmic Logic", primary: false }
    ],
    ai: [
      { name: "AI Utilisation", detail: "Prompt Engineering & LLMs", primary: true },
      { name: "Git & GitHub", detail: "Version Control (@ssssnehaaaa)", primary: false },
      { name: "VS Code", detail: "Modern Dev Workflow", primary: false },
      { name: "MS Office Suite", detail: "Word, PowerPoint, Excel", primary: false }
    ],
    web: [
      { name: "HTML5", detail: "Semantic & SEO-ready", primary: false },
      { name: "CSS3 / Modern UI", detail: "Flexbox, Grid, Animations", primary: false },
      { name: "JavaScript (ES6+)", detail: "DOM & Interactivity", primary: false },
      { name: "Responsive Design", detail: "Mobile First Architecture", primary: false }
    ],
    languages: [
      { name: "Bangla", level: "Native / Fluent", percent: 100 },
      { name: "English", level: "Conversational / Professional", percent: 84 }
    ],
    softSkills: [
      "Team Collaboration",
      "Analytical Thinking",
      "Brand Strategy",
      "Attention to Detail"
    ]
  },
  experience: {
    role: "Marketing Executive & Social Media Manager",
    company: "Khobora Khobor",
    url: "https://www.kkhobor.com/",
    badge: "Active Contribution",
    type: "Digital Media Platform",
    desc: "Driving organic growth, digital branding strategy, and content delivery across social channels. Combining analytical insights with engaging communication to scale platform reach and audience trust.",
    highlights: [
      { title: "Brand Strategy & Growth", text: "Spearheaded social campaigns and digital storytelling to maximize follower retention and community engagement." },
      { title: "Data & Analytics Tracking", text: "Analyzed engagement metrics and feedback trends to optimize post scheduling, media copy, and reach." },
      { title: "Cross-Functional Collaboration", text: "Partnered closely with editorial teams to streamline news delivery pipelines and brand coherence." }
    ],
    tags: ["Digital Marketing", "Social Media Strategy", "Content Planning", "Audience Analytics", "Brand Management"]
  }
};

/**
 * Accessor Functions
 */
function getPortfolioData() {
  try {
    const stored = localStorage.getItem('sneha_portfolio_data');
    if (stored) {
      const parsed = JSON.parse(stored);
      // Ensure essential fields exist
      if (parsed && parsed.profile) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Could not read from localStorage, using default data', e);
  }
  return DEFAULT_PORTFOLIO_DATA;
}

function savePortfolioData(data) {
  try {
    localStorage.setItem('sneha_portfolio_data', JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Failed to save portfolio data to localStorage', e);
    return false;
  }
}

function resetPortfolioData() {
  localStorage.removeItem('sneha_portfolio_data');
  return DEFAULT_PORTFOLIO_DATA;
}
