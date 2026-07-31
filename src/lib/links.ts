export type ExternalLinkKey =
  | "github"
  | "linkedin"
  | "leetcode"
  | "email"
  | "resume"
  | "specializedResume";

export type ExternalLink = {
  key: ExternalLinkKey;
  label: string;
  href: string;
  external: boolean;
  target?: "_blank";
  rel?: "noopener noreferrer";
};

export const EXTERNAL_LINK_PROPS = {
  target: "_blank" as const,
  rel: "noopener noreferrer" as const,
};

export const linkRegistry: Record<ExternalLinkKey, ExternalLink> = {
  github: {
    key: "github",
    label: "GitHub",
    href: "https://github.com/AalimBaba",
    external: true,
    ...EXTERNAL_LINK_PROPS,
  },
  linkedin: {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aalimbaba-/",
    external: true,
    ...EXTERNAL_LINK_PROPS,
  },
  leetcode: {
    key: "leetcode",
    label: "LeetCode",
    href: "https://leetcode.com/u/AalimBaba/",
    external: true,
    ...EXTERNAL_LINK_PROPS,
  },
  email: {
    key: "email",
    label: "Email",
    href: "mailto:aalimbaba07@gmail.com",
    external: false,
  },
  resume: {
    key: "resume",
    label: "Resume",
    href: "/assets/cv.pdf",
    external: false,
  },
  specializedResume: {
    key: "specializedResume",
    label: "Specialized Resume",
    href: "/assets/specialized-cv.pdf",
    external: false,
  },
};

export const isPlaceholderLink = (href: string) => {
  const trimmed = href.trim();
  return !trimmed || trimmed === "#" || trimmed === "/";
};
