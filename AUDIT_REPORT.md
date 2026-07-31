# Audit Report

## Broken links found (legacy implementation)

- `https://github.com/AalimBaba/Image-Based-Wealth-Estimation` (repository renamed; verified replacement: `Image-Based-Household-Wealth-Estimation`)
- Multiple social/contact links pointed to an old email address (`muhammad.12321978@lpu.in`) instead of the verified email.
- Legacy UI exposed generated/fake contribution heatmap and hardcoded contest/problem metrics without evidence.
- Legacy structure had no typed central link source and duplicated contact URLs in multiple sections.

## Unsupported claims found (legacy implementation)

- Hardcoded DSA metrics and contest rating displayed without repository or API evidence.
- Randomized GitHub contribution heatmap implied activity data that was not sourced.
- Generic claims about broad tool usage were not tied to evidence/citations.

## Corrections made

- Rebuilt the app into a typed Next.js portfolio architecture.
- Added `src/lib/links.ts` as the central typed link registry.
- Replaced unverified contact links with verified links:
  - GitHub: https://github.com/AalimBaba
  - LinkedIn: https://www.linkedin.com/in/aalimbaba-/
  - LeetCode: https://leetcode.com/u/AalimBaba/
  - Email: mailto:aalimbaba07@gmail.com
- Replaced outdated household wealth repository URL with:
  - https://github.com/AalimBaba/Image-Based-Household-Wealth-Estimation
- Added explicit certificate fallback text `Credential link unavailable` when direct URLs are unavailable.
- Added development link-audit command (`npm run link-audit`).
- Added evidence-grounded agent behavior with citations and unsupported-question refusal.

## Remaining manual confirmation needed

- Direct credential URLs for the listed Infosys and Coursera certificates.
- Any recruiter-preferred live demo URLs for projects (none are auto-displayed without verified URLs).
- Production email provider integration details for `/api/contact`.
