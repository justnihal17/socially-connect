export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  commitment: string;
  experienceRequired: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "lead-systems-react-developer",
    title: "Lead Systems React Engineer",
    department: "Tech & Dev",
    location: "Navi Mumbai, HQ (Hybrid)",
    commitment: "Full-Time",
    experienceRequired: "3+ Years in Modern Frontend stacks",
    summary: "Coordinate the frontend architecture of our clients' custom e-commerce and high-converting single page app portals, utilizing React 19, NextJS, and custom animations.",
    responsibilities: [
      "Author clean, highly responsive React component libraries featuring smooth, performant animation curves.",
      "Review page metrics, compression rules, and code loading sequences to exceed 95% Google page speed benchmarks.",
      "Integrate secure database connectors and configure server proxy routes without exposing API keys."
    ],
    requirements: [
      "Extensive experience with React, TypeScript, and modern styling utilities (Tailwind CSS, clean animations).",
      "In-depth understanding of standard SEO schemas, core browser rendering steps, and CDN routing.",
      "Robust organizational skills, active development communication, and comfortable with fast-paced software sprints."
    ]
  },
  {
    id: "performance-ads-director",
    title: "Performance Ads Channel Director",
    department: "Growth & Performance",
    location: "Navi Mumbai / Remote (India)",
    commitment: "Full-Time",
    experienceRequired: "2+ Years managing active ad spend budgets (>₹15L/mo)",
    summary: "Establish, launch, and optimize selective customer acquisition pipelines across search and paid socials for high-growth DTC and investment property developments.",
    responsibilities: [
      "Create high-converting campaign structures, bidding rules, and lookalike models.",
      "Conduct in-depth keyword analysis, define negative keyword sets, and establish performance tracking systems.",
      "Collaborate directly with design teams to storyboard and create premium visual ad graphics."
    ],
    requirements: [
      "Proven track record of managing scaling ad assets with a focus on acquisition costs, CPA, and ROAS.",
      "Deep understanding of pixel tracking setups, attribution models, and funnel diagnostics.",
      "Comfortable managing client performance metrics directly and explaining analytics clearly."
    ]
  },
  {
    id: "editorial-video-editor",
    title: "Senior Editorial Short-Video Editor",
    department: "Creative & Design",
    location: "Navi Mumbai, HQ (In-Office)",
    commitment: "Full-Time",
    experienceRequired: "2+ Years editing high-engagement vertical web formats",
    summary: "Edit highly visual vertical videos, dynamic product carousels, and engaging micro-content designed to build active communities on modern social networks.",
    responsibilities: [
      "Edit raw creator tapes into high-performing vertical videos with fast-paced cutting ratios and custom typography.",
      "Analyze platform audio trends, creator formats, and pacing strategies to maximize video view times.",
      "Ensure all social media visual assets precisely match our core brand identity manuals."
    ],
    requirements: [
      "Excellent portfolio showcasing creative storytelling, pacing control, graphic design, and clean subtitles.",
      "Mastery of video editing software and associated design tools (Photoshop, Illustrator).",
      "Passionate about checking vertical content trends daily."
    ]
  }
];
