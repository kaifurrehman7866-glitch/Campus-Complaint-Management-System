# Risk Register

| Risk ID | Risk Description | Probability | Impact | Risk Score (estimate) | Risk Owner | Mitigation Strategy | Contingency Plan |
|---|---|---|---|---|---|---|---|
| R1 | Node.js runtime does not support node:sqlite | 2 | 5 | 10 | Developer | Verify Node.js before implementation | Upgrade to supported Node.js LTS |
| R2 | SQLite file becomes locked/corrupted | 2 | 4 | 8 | Developer | Use WAL mode and local single-process operation | Restore database backup and reinitialize |
| R3 | Authentication session or secret misconfiguration | 3 | 5 | 15 | Developer | Environment variable validation and HTTP-only cookies | Rotate JWT secret and invalidate sessions |
| R4 | Scope expansion delays final verification | 3 | 4 | 12 | Project Manager | Enforce three-module scope and change control | Defer nonessential enhancements |
| R5 | Cross-browser responsive layout defects | 3 | 3 | 9 | UI Developer | Test desktop and mobile widths | Apply focused CSS fixes |
| R6 | Unauthorized status changes | 2 | 5 | 10 | Backend Developer | Role middleware and server-side status validation | Block request and review audit history |

Probability and impact use a 1–5 scale. Scores are illustrative estimates, not measured project values.

The probability-impact matrix is: Low (1–4), Medium (5–9), High (10–15), Critical (16–25). Responses use mitigation and contingency planning, with scope and security risks receiving priority.
