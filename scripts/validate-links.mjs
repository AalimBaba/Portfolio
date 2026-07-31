import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const scanFiles = [
  "src/lib/profile.ts",
  "src/lib/links.ts",
  "src/components/portfolio-console.tsx",
  "README.md",
];

const urlPattern = /https?:\/\/[^\s"')]+|mailto:[^\s"')]+/g;

const knownBad = new Set(["#", "", "/"]);

const checkGithubRepo = async (url) => {
  const match = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/);
  if (!match) return { ok: true };
  const [, owner, repo] = match;
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: { "User-Agent": "portfolio-link-audit" },
  });
  if (response.status === 403) {
    const page = await fetch(url, { method: "HEAD" });
    return { ok: page.ok, reason: page.ok ? "" : `${response.status}` };
  }
  return { ok: response.ok, reason: response.ok ? "" : `${response.status}` };
};

const run = async () => {
  const errors = [];

  for (const relativeFile of scanFiles) {
    const fullPath = path.join(root, relativeFile);
    const text = await fs.readFile(fullPath, "utf8");
    const urls = text.match(urlPattern) ?? [];

    for (const url of urls) {
      if (knownBad.has(url.trim())) {
        errors.push(`${relativeFile}: placeholder link ${url}`);
        continue;
      }

      if (url.startsWith("https://")) {
        const result = await checkGithubRepo(url);
        if (!result.ok) {
          errors.push(`${relativeFile}: broken repository URL ${url} (${result.reason})`);
        }
      }
    }
  }

  if (errors.length) {
    console.error("Link audit failed:\n" + errors.join("\n"));
    process.exit(1);
  }

  console.log("Link audit passed.");
};

run();
