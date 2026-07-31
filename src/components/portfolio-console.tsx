"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { linkRegistry, EXTERNAL_LINK_PROPS } from "@/lib/links";
import { certifications, profile, projects } from "@/lib/profile";
import { getMotionDurations } from "@/lib/motion";

type WorkflowEvent = {
  stage:
    | "user-intent"
    | "planner-router"
    | "evidence-retrieval"
    | "tool-selection"
    | "tool-execution"
    | "evidence-verification"
    | "response-generation";
  message: string;
};

type AgentResult = {
  text: string;
  citations: string[];
  mode: "deterministic" | "llm";
  events: WorkflowEvent[];
};

type GitHubRepo = {
  name: string;
  url: string;
  description: string;
  language: string;
  updatedAt: string;
};

const sections = [
  { id: "hero", label: "Hero" },
  { id: "agent", label: "Portfolio Agent" },
  { id: "projects", label: "Projects" },
  { id: "capabilities", label: "Capabilities" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const fullSectionOrder = [
  "Hero",
  "Live Portfolio Agent",
  "Agent Workflow Visualizer",
  "Featured AI Projects",
  "Agent Engineering Capabilities",
  "Computer Vision and Applied AI",
  "Engineering Experience",
  "Verified Certifications",
  "GitHub and Problem-Solving Evidence",
  "About",
  "Contact",
  "Footer",
];

const workflowStages: Array<WorkflowEvent["stage"]> = [
  "user-intent",
  "planner-router",
  "evidence-retrieval",
  "tool-selection",
  "tool-execution",
  "evidence-verification",
  "response-generation",
];

const examples = [
  "Evaluate fit for this job",
  "Compare strongest AI projects",
  "Find FastAPI evidence",
  "Generate technical interview questions",
];

export function PortfolioConsole() {
  const prefersReducedMotion = useReducedMotion();
  const durations = getMotionDurations(Boolean(prefersReducedMotion));
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [agentResult, setAgentResult] = useState<AgentResult | null>(null);
  const [contactStatus, setContactStatus] = useState<string>("");
  const [copyState, setCopyState] = useState<"idle" | "done">("idle");
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null);

  const activeStage = useMemo(
    () => agentResult?.events.at(-1)?.stage ?? "user-intent",
    [agentResult],
  );

  useEffect(() => {
    let active = true;
    void fetch("/api/github")
      .then((res) => res.json())
      .then((payload: { repositories?: GitHubRepo[] }) => {
        if (active) setRepos(payload.repositories ?? []);
      })
      .catch(() => {
        if (active) setRepos([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const askAgent = async (text: string) => {
    setLoading(true);
    setAgentResult({ text: "", citations: [], mode: "deterministic", events: [] });

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Agent request failed");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        lines.forEach((line) => {
          if (!line.trim()) return;
          const packet = JSON.parse(line) as {
            type: "events" | "chunk" | "done";
            data: unknown;
          };

          setAgentResult((prev) => {
            const current = prev ?? {
              text: "",
              citations: [],
              mode: "deterministic" as const,
              events: [],
            };

            if (packet.type === "events") {
              return { ...current, events: packet.data as WorkflowEvent[] };
            }
            if (packet.type === "chunk") {
              return { ...current, text: `${current.text}${String(packet.data)}` };
            }

            return {
              ...current,
              citations: (packet.data as { citations: string[] }).citations,
              mode: (packet.data as { mode: AgentResult["mode"] }).mode,
            };
          });
        });
      }
    } catch {
      setAgentResult({
        text: "Agent is unavailable right now. Please contact Aalim directly at aalimbaba07@gmail.com.",
        citations: ["PORTFOLIO: Fallback unavailable state"],
        mode: "deterministic",
        events: [
          { stage: "user-intent", message: "Question received" },
          { stage: "response-generation", message: "Graceful fallback served" },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleContact = async (event: FormEvent) => {
    event.preventDefault();
    setContactStatus("Sending...");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    });

    const body = (await response.json()) as { message: string };
    setContactStatus(body.message);
  };

  return (
    <div className="app-shell">
      <header className="top-nav" aria-label="Primary">
        <nav>
          <ul>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="hero" className="hero section-card">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: durations.medium }}
            className="eyebrow"
          >
            AI Agent Developer Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: durations.slow }}
          >
            {profile.name}
          </motion.h1>
          <p className="lead">{profile.role}</p>
          <p>{profile.statement}</p>
          <div className="hero-actions">
            <a className="btn primary" href={linkRegistry.resume.href} download>
              Download Resume
            </a>
            <a
              className="btn secondary"
              href={linkRegistry.specializedResume.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
            <a className="btn secondary" href={linkRegistry.github.href} {...EXTERNAL_LINK_PROPS}>
              View GitHub
            </a>
            <button
              className="btn secondary"
              onClick={async () => {
                await navigator.clipboard.writeText(profile.email);
                setCopyState("done");
                setTimeout(() => setCopyState("idle"), 1200);
              }}
            >
              {copyState === "done" ? "Email Copied" : "Copy Email"}
            </button>
          </div>
        </section>

        <section id="agent" className="section-card">
          <h2>Live Portfolio Agent</h2>
          <p className="muted">
            Answers are restricted to verified evidence. If data is unavailable, the agent says so and suggests direct contact.
          </p>
          <div className="prompt-buttons">
            {examples.map((example) => (
              <button
                key={example}
                className="btn ghost"
                onClick={() => {
                  setPrompt(example);
                  void askAgent(example);
                }}
              >
                {example}
              </button>
            ))}
          </div>
          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (!prompt.trim()) return;
              void askAgent(prompt);
            }}
          >
            <label htmlFor="agent-input" className="sr-only">
              Ask the portfolio agent
            </label>
            <input
              id="agent-input"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Ask about projects, skills, role fit, or certifications"
            />
            <button className="btn primary" disabled={loading}>
              {loading ? "Thinking..." : "Ask"}
            </button>
          </form>

          <AnimatePresence>
            {agentResult && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="agent-output"
              >
                <p className="mono">Mode: {agentResult.mode === "llm" ? "LLM" : "Deterministic fallback"}</p>
                <p>{agentResult.text || (loading ? "Streaming response..." : "")}</p>
                <ul>
                  {agentResult.citations.map((citation) => (
                    <li key={citation}>{citation}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <section className="section-card">
          <h2>Agent Workflow Visualizer</h2>
          <div className="workflow-grid">
            {workflowStages.map((stage) => (
              <motion.div
                key={stage}
                className={`workflow-node ${activeStage === stage ? "active" : ""}`}
                animate={{ scale: activeStage === stage ? 1.02 : 1 }}
                transition={{ duration: durations.fast }}
              >
                <p className="mono">{stage}</p>
                <p>{agentResult?.events.find((event) => event.stage === stage)?.message ?? "Waiting"}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="section-card">
          <h2>Featured AI Projects</h2>
          <div className="cards">
            {projects
              .filter((project) => project.category !== "experiment")
              .map((project) => (
                <motion.article
                  key={project.id}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  className="card"
                >
                  <h3>{project.name}</h3>
                  <p>{project.problem}</p>
                  <p className="muted">{project.architecture}</p>
                  <p className="mono">{project.technologies.join(" · ")}</p>
                  <div className="row">
                    <a href={project.repository} {...EXTERNAL_LINK_PROPS} aria-label={`Open ${project.name} repository`}>
                      GitHub
                    </a>
                    <button className="btn ghost" onClick={() => void askAgent(`Tell me about ${project.name}`)}>
                      Ask the agent
                    </button>
                  </div>
                </motion.article>
              ))}
          </div>
        </section>

        <section className="section-card">
          <h2>Engineering Experiments</h2>
          <div className="cards">
            {projects
              .filter((project) => project.category === "experiment")
              .map((project) => (
                <article className="card" key={project.id}>
                  <h3>{project.name}</h3>
                  <p>{project.problem}</p>
                  <a href={project.repository} {...EXTERNAL_LINK_PROPS} aria-label={`Open ${project.name} repository`}>
                    GitHub
                  </a>
                </article>
              ))}
          </div>
        </section>

        <section id="capabilities" className="section-card">
          <h2>Agent Engineering Capabilities</h2>
          <div className="matrix">
            {profile.capabilities.map((item) => (
              <div key={item.area} className="matrix-row">
                <p>{item.area}</p>
                <span className={`pill ${item.level.toLowerCase()}`}>{item.level}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-card">
          <h2>Computer Vision and Applied AI</h2>
          <ul className="list">
            {projects
              .filter((project) =>
                project.technologies.some((tech) =>
                  ["Computer Vision", "TensorFlow", "Deep Learning"].includes(tech),
                ),
              )
              .map((project) => (
                <li key={project.id}>{project.name}</li>
              ))}
          </ul>
        </section>

        <section id="experience" className="section-card">
          <h2>Engineering Experience</h2>
          <p>
            Full Stack Development in React & Node (Centre for Professional Enhancement, LPU, Jul 2025) with O Grade (90%+).
          </p>
        </section>

        <section className="section-card">
          <h2>Verified Certifications</h2>
          <div className="cards">
            {certifications.map((certification) => (
              <article className="card" key={certification.name}>
                <h3>{certification.name}</h3>
                <p>{certification.provider}</p>
                <p className="muted">{certification.date}</p>
                {certification.credentialUrl ? (
                  <a href={certification.credentialUrl} {...EXTERNAL_LINK_PROPS}>
                    View credential
                  </a>
                ) : (
                  <p className="muted">Credential link unavailable</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section-card">
          <h2>GitHub and Problem-Solving Evidence</h2>
          <div className="row">
            <a href={linkRegistry.github.href} {...EXTERNAL_LINK_PROPS} aria-label="Open GitHub profile">
              GitHub Profile
            </a>
            <a href={linkRegistry.leetcode.href} {...EXTERNAL_LINK_PROPS} aria-label="Open LeetCode profile">
              LeetCode Profile
            </a>
          </div>
          <p className="muted">No decorative or fabricated contribution stats are shown.</p>
          <div className="cards">
            {repos === null
              ? Array.from({ length: 3 }).map((_, index) => (
                  <article className="card" key={`repo-skeleton-${index}`} aria-label="Loading repository card">
                    <p className="muted">Loading repository evidence...</p>
                  </article>
                ))
              : repos.map((repo) => (
                  <article key={repo.name} className="card">
                    <h3>{repo.name}</h3>
                    <p>{repo.description}</p>
                    <p className="mono">
                      {repo.language} · Updated {new Date(repo.updatedAt).toLocaleDateString()}
                    </p>
                    <a href={repo.url} {...EXTERNAL_LINK_PROPS} aria-label={`Open ${repo.name} repository`}>
                      Repository
                    </a>
                  </article>
                ))}
          </div>
        </section>

        <section className="section-card">
          <h2>About</h2>
          <p>
            Computer Science and Engineering student focused on AI systems, automation, computer vision, and full-stack product development.
          </p>
          <p className="muted">Location: {profile.location}</p>
          <p className="muted">Planned section structure: {fullSectionOrder.join(" · ")}</p>
        </section>

        <section id="contact" className="section-card">
          <h2>Contact</h2>
          <div className="row">
            <a href={linkRegistry.email.href} aria-label="Send email to Aalim Baba">
              {profile.email}
            </a>
            <a href={linkRegistry.linkedin.href} {...EXTERNAL_LINK_PROPS} aria-label="Open LinkedIn profile">
              LinkedIn
            </a>
          </div>

          <form className="contact-form" onSubmit={handleContact}>
            <input
              placeholder="Name"
              value={contact.name}
              onChange={(event) => setContact((prev) => ({ ...prev, name: event.target.value }))}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={contact.email}
              onChange={(event) => setContact((prev) => ({ ...prev, email: event.target.value }))}
              required
            />
            <textarea
              placeholder="Message"
              value={contact.message}
              onChange={(event) => setContact((prev) => ({ ...prev, message: event.target.value }))}
              required
            />
            <button className="btn primary" type="submit">
              Send message
            </button>
          </form>
          {contactStatus ? <p className="muted">{contactStatus}</p> : null}
        </section>
      </main>

      <footer className="footer">
        <p>{profile.name} · AI Agent Developer Portfolio · 2026</p>
      </footer>
    </div>
  );
}
