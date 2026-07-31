# Muhammad Aalim Baba — AI Agent Developer Portfolio

Production-focused, AI-native portfolio with evidence-grounded assistant responses, workflow visualization, and verified project/contact data.

## Positioning

**AI Agent Developer | LLM Workflows, Automation and Applied AI Systems**

> I build tool-using assistants, workflow automations, real-time AI systems and the full-stack products that deliver them.

## Features

- Sticky recruiter-focused navigation across all required sections
- Live portfolio agent with:
  - Typed tool orchestration
  - Local retrieval from verified portfolio evidence
  - Citation output for material claims
  - Honest unsupported-query fallback
  - Optional LLM wording layer when `OPENAI_API_KEY` is configured
  - Streaming API responses and abort-safe flow
  - Basic in-memory rate limiting
- Animated agent workflow visualizer with safe execution trace events
- Verified project cards with corrected repository links
- Capability matrix with evidence-based proficiency levels
- Certification cards with disabled fallback copy when credential links are unavailable
- GitHub evidence panel using public API with graceful degradation
- Contact form validation with explicit no-backend fallback
- Security headers (CSP, no-sniff, frame deny, referrer policy)

## Tech Stack

- Next.js (App Router)
- TypeScript (strict)
- Framer Motion
- Zod
- Vercel AI SDK (optional LLM mode)
- Vitest + Testing Library

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment Variables

Create `.env.local` from `.env.example`.

- `OPENAI_API_KEY` (optional): enables LLM response mode in `/api/agent`
- `GITHUB_TOKEN` (optional): increases rate limits for GitHub evidence API
- `CONTACT_EMAIL_FROM` and `CONTACT_EMAIL_TO` (optional): enables actual contact delivery pipeline

## No-Key Mode Behavior

When no `OPENAI_API_KEY` is present:

- Portfolio navigation and all verified sections still work
- Agent uses deterministic retrieval + tool orchestration
- Agent never fabricates missing information
- Agent explicitly states when generative mode is unavailable

## Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run link-audit
```

## Link Audit

`npm run link-audit` validates:

- no placeholder links (`#`, empty, `/`)
- GitHub repository URLs resolve
- key source files remain link-safe

## Local MCP-Compatible Service

Read-only endpoint: `POST /api/mcp`

Supported tools:

- `listProjects`
- `listSkills`
- `getContactInformation`

Example:

```json
{
  "tool": "listProjects"
}
```

This is isolated for demonstration and does not require a separate local process.

## Architecture

```mermaid
flowchart TD
  U[User] --> UI[Next.js Portfolio UI]
  UI --> AGENT[/api/agent]
  AGENT --> ROUTER[Intent Router]
  ROUTER --> TOOLS[Typed Tool Layer]
  TOOLS --> RETRIEVAL[Lexical Evidence Retrieval]
  TOOLS --> PROFILE[Structured Portfolio Data]
  RETRIEVAL --> VERIFY[Evidence Verification]
  VERIFY --> RESP[Streaming Response]
  RESP --> UI
  UI --> GH[/api/github]
  UI --> CONTACT[/api/contact]
  UI --> MCP[/api/mcp]
```

## Deployment (Vercel Free Tier)

1. Push repository to GitHub.
2. Import project in Vercel.
3. Configure environment variables from `.env.example`.
4. Deploy.
5. Verify:
   - `/api/agent` fallback behavior without key
   - `/api/github` graceful degradation on API failure
   - `/api/contact` returns explicit configuration message when mail env vars are absent

## Troubleshooting

- **Agent says data unavailable**: Ask about verified topics (projects, skills, education, certifications, contact).
- **LLM mode not active**: Set `OPENAI_API_KEY`; otherwise deterministic mode is expected.
- **GitHub evidence empty**: GitHub API may be rate limited; add `GITHUB_TOKEN`.
- **Contact form not sending**: configure `CONTACT_EMAIL_FROM` and `CONTACT_EMAIL_TO`.

## Accessibility and Responsiveness

- Keyboard focus-visible styles on interactive controls
- 44px minimum touch target for interactive elements
- Reduced-motion support via Framer Motion + utility durations
- Responsive layouts for mobile and desktop breakpoints
