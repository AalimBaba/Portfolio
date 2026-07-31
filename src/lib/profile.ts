import { z } from "zod";

export const evidenceSchema = z.object({
  source: z.enum(["resume", "github", "portfolio"]),
  reference: z.string(),
  note: z.string(),
});

export type Evidence = z.infer<typeof evidenceSchema>;

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  period: z.string(),
  problem: z.string(),
  approach: z.string(),
  architecture: z.string(),
  challenge: z.string(),
  result: z.string(),
  technologies: z.array(z.string()),
  repository: z.string().url(),
  liveDemo: z.string().url().optional(),
  category: z.enum(["featured-ai", "applied-ai", "experiment"]),
  evidence: z.array(evidenceSchema).min(1),
});

export const certificationSchema = z.object({
  name: z.string(),
  provider: z.string(),
  date: z.string(),
  credentialUrl: z.string().url().optional(),
  status: z.enum(["verified", "unavailable"]),
});

export const profileSchema = z.object({
  name: z.string(),
  role: z.string(),
  statement: z.string(),
  location: z.string(),
  email: z.string().email(),
  education: z.array(
    z.object({
      institution: z.string(),
      program: z.string(),
      period: z.string(),
      grade: z.string(),
      evidence: z.array(evidenceSchema).min(1),
    }),
  ),
  skills: z.array(
    z.object({
      category: z.string(),
      items: z.array(z.string()),
      evidence: z.array(evidenceSchema).min(1),
    }),
  ),
  certifications: z.array(certificationSchema),
  capabilities: z.array(
    z.object({
      area: z.string(),
      level: z.enum(["Demonstrated", "Familiar", "Learning"]),
      evidence: z.array(evidenceSchema).min(1),
    }),
  ),
});

export const profile = profileSchema.parse({
  name: "Muhammad Aalim Baba",
  role: "AI Agent Developer | LLM Workflows, Automation and Applied AI Systems",
  statement:
    "I build tool-using assistants, workflow automations, real-time AI systems and the full-stack products that deliver them.",
  location: "Anantnag, Kashmir, India",
  email: "aalimbaba07@gmail.com",
  education: [
    {
      institution: "Lovely Professional University",
      program: "B.Tech in Computer Science and Engineering",
      period: "Aug 2023 – Present",
      grade: "CGPA: 7.09",
      evidence: [
        {
          source: "resume",
          reference: "cv.pdf",
          note: "Education section lists B.Tech CSE with CGPA 7.09",
        },
      ],
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "C++", "Java", "JavaScript", "SQL", "C"],
      evidence: [
        {
          source: "resume",
          reference: "cv.pdf",
          note: "Skills section lists these languages",
        },
      ],
    },
    {
      category: "AI/ML",
      items: ["TensorFlow", "Scikit-learn", "PyTorch", "Computer Vision"],
      evidence: [
        {
          source: "resume",
          reference: "cv.pdf",
          note: "Skills and project sections mention these technologies",
        },
      ],
    },
    {
      category: "Full Stack",
      items: ["React", "Node.js", "Express", "Flask", "MongoDB", "MySQL"],
      evidence: [
        {
          source: "resume",
          reference: "cv.pdf",
          note: "Skills and training sections list stack",
        },
      ],
    },
  ],
  certifications: [
    {
      name: "Computational Theory Language Principle & Finite Automata Theory",
      provider: "Infosys",
      date: "Aug 2025",
      status: "unavailable",
    },
    {
      name: "ChatGPT-4 Prompt Engineering, Generative AI & LLM",
      provider: "Infosys",
      date: "Aug 2025",
      status: "unavailable",
    },
    {
      name: "Build Generative AI Apps and Solutions with No-Code Tools",
      provider: "Infosys",
      date: "Aug 2025",
      status: "unavailable",
    },
    {
      name: "The Bits and Bytes of Computer Networking",
      provider: "Coursera",
      date: "Sep 2025",
      status: "unavailable",
    },
    {
      name: "Introduction to Hardware and Operating Systems",
      provider: "Coursera",
      date: "Sep 2025",
      status: "unavailable",
    },
  ],
  capabilities: [
    {
      area: "LLM application development",
      level: "Demonstrated",
      evidence: [
        {
          source: "github",
          reference: "https://github.com/AalimBaba/Language-Exchange-AI",
          note: "Repository description and resume list AI language chat app with LLM API",
        },
      ],
    },
    {
      area: "Prompt and context engineering",
      level: "Familiar",
      evidence: [
        {
          source: "resume",
          reference: "cv.pdf",
          note: "Prompt engineering certification listed",
        },
      ],
    },
    {
      area: "Tool calling",
      level: "Demonstrated",
      evidence: [
        {
          source: "portfolio",
          reference: "Portfolio Intelligence Agent",
          note: "This portfolio includes typed tool layer and routed execution",
        },
      ],
    },
    {
      area: "RAG and knowledge workflows",
      level: "Demonstrated",
      evidence: [
        {
          source: "portfolio",
          reference: "Portfolio Intelligence Agent",
          note: "Local evidence index and retrieval fallback implemented",
        },
      ],
    },
    {
      area: "API integration",
      level: "Demonstrated",
      evidence: [
        {
          source: "resume",
          reference: "S cv.pdf",
          note: "Language exchange project integrates LLM APIs",
        },
      ],
    },
    {
      area: "Workflow automation",
      level: "Familiar",
      evidence: [
        {
          source: "portfolio",
          reference: "Agent workflow visualizer",
          note: "Workflow stages modeled and exposed in interface",
        },
      ],
    },
    {
      area: "Real-time communication",
      level: "Familiar",
      evidence: [
        {
          source: "resume",
          reference: "S cv.pdf",
          note: "Chat-based language exchange app notes real-time conversational feedback",
        },
      ],
    },
    {
      area: "Structured data and validation",
      level: "Demonstrated",
      evidence: [
        {
          source: "portfolio",
          reference: "zod schemas in src/lib",
          note: "Tool inputs and portfolio data are typed and schema-validated",
        },
      ],
    },
    {
      area: "SQL/NoSQL databases",
      level: "Familiar",
      evidence: [
        {
          source: "resume",
          reference: "cv.pdf",
          note: "Skills section lists MySQL and MongoDB",
        },
      ],
    },
    {
      area: "Cloud deployment",
      level: "Learning",
      evidence: [
        {
          source: "portfolio",
          reference: "No verified cloud production metrics available",
          note: "Marked learning due to limited repository evidence",
        },
      ],
    },
    {
      area: "Testing and observability",
      level: "Familiar",
      evidence: [
        {
          source: "portfolio",
          reference: "Vitest suite in this repository",
          note: "Validation coverage added for links, tools, retrieval, and fallbacks",
        },
      ],
    },
  ],
});

export const projects = [
  {
    id: "portfolio-intelligence-agent",
    name: "Portfolio Intelligence Agent",
    period: "2026",
    problem: "Recruiters need fast, verifiable answers about engineering fit.",
    approach:
      "Built a portfolio-native assistant with evidence retrieval, typed tools, and transparent fallback behavior.",
    architecture:
      "Next.js UI + API route + local evidence index + deterministic lexical retrieval + optional OpenAI provider.",
    challenge:
      "Provide trustworthy answers without fabricating unavailable details.",
    result:
      "Agent responds with citations and clearly reports when information is unavailable.",
    technologies: ["Next.js", "TypeScript", "Vercel AI SDK", "Zod"],
    repository: "https://github.com/AalimBaba/Portfolio",
    category: "featured-ai",
    evidence: [
      {
        source: "portfolio",
        reference: "src/app/api/agent/route.ts",
        note: "Implements tool orchestration, fallback, citations, and rate limiting",
      },
    ],
  },
  {
    id: "glasswall-ai",
    name: "GlassWall AI",
    period: "2026",
    problem: "Prevent shoulder-surfing and camera-based endpoint data leaks.",
    approach: "Uses computer vision detection with immediate privacy response.",
    architecture:
      "Next.js frontend, FastAPI backend, edge inference pipeline (as described in repository).",
    challenge: "Maintaining low latency while enforcing zero-trust screen protection.",
    result:
      "Demonstrates applied AI system design for endpoint security workflows.",
    technologies: ["Next.js", "FastAPI", "Python", "Computer Vision"],
    repository: "https://github.com/AalimBaba/GlassWall-AI",
    category: "featured-ai",
    evidence: [
      {
        source: "github",
        reference: "https://github.com/AalimBaba/GlassWall-AI",
        note: "Repository description outlines zero-trust endpoint security approach",
      },
    ],
  },
  {
    id: "household-wealth-estimation",
    name: "Image-Based Household Wealth Estimation",
    period: "2026",
    problem: "Estimate wealth indicators where direct survey data is limited.",
    approach: "Applies computer vision and deep learning on imagery.",
    architecture: "Python ML pipeline with web application interface.",
    challenge:
      "Modeling socioeconomic signal from visual patterns while avoiding overclaims.",
    result: "Demonstrates end-to-end applied AI workflow and deployment framing.",
    technologies: ["Python", "Deep Learning", "Computer Vision"],
    repository:
      "https://github.com/AalimBaba/Image-Based-Household-Wealth-Estimation",
    category: "featured-ai",
    evidence: [
      {
        source: "github",
        reference:
          "https://github.com/AalimBaba/Image-Based-Household-Wealth-Estimation",
        note: "Verified repository exists under AalimBaba account",
      },
    ],
  },
  {
    id: "land-usage-monitoring",
    name: "Land Usage Monitoring Tool",
    period: "2025",
    problem:
      "Track land-use patterns from satellite data for planning and monitoring.",
    approach: "Built U-Net based segmentation with web-based inference interface.",
    architecture: "TensorFlow model + Flask app + satellite imagery preprocessing.",
    challenge: "Classifying multi-class land regions with constrained dataset quality.",
    result:
      "Demonstrated working segmentation workflow with repository-documented output.",
    technologies: ["Python", "TensorFlow", "Flask", "Satellite Imagery"],
    repository: "https://github.com/AalimBaba/Land-Usage-Monitoring-Tool",
    category: "featured-ai",
    evidence: [
      {
        source: "resume",
        reference: "cv.pdf",
        note: "Project section documents U-Net + Sentinel-2 workflow",
      },
    ],
  },
  {
    id: "tower-of-hanoi",
    name: "Tower of Hanoi Visualizer",
    period: "2026",
    problem:
      "Make recursive algorithm behavior understandable through interaction.",
    approach: "Built animated stateful visualization with controllable pace.",
    architecture: "JavaScript, HTML, CSS single-page app.",
    challenge: "Synchronizing recursive state transitions with UI updates.",
    result: "Demonstrates algorithmic thinking and frontend engineering.",
    technologies: ["JavaScript", "HTML", "CSS"],
    repository: "https://github.com/AalimBaba/Tower-Of-Hanoi",
    category: "experiment",
    evidence: [
      {
        source: "resume",
        reference: "cv.pdf",
        note: "Project listed in resume with dynamic visualization details",
      },
    ],
  },
  {
    id: "guess-the-flag",
    name: "Guess the Flag Name",
    period: "2025",
    problem: "Create an engaging country-flag learning game.",
    approach: "Interactive quiz with score tracking and responsive layout.",
    architecture: "React + JavaScript web app.",
    challenge: "Delivering smooth game flow with simple UX.",
    result: "Demonstrates frontend product delivery.",
    technologies: ["React", "JavaScript", "CSS"],
    repository: "https://github.com/AalimBaba/guess-the-flag-name",
    category: "experiment",
    evidence: [
      {
        source: "github",
        reference: "https://github.com/AalimBaba/guess-the-flag-name",
        note: "Repository exists with matching project intent",
      },
    ],
  },
] satisfies z.infer<typeof projectSchema>[];

export const certifications = profile.certifications;
