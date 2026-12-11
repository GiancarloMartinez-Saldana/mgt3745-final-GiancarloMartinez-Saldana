# User isolation options — December 11 (DDR-004/005)

Proposal only; owner retains architectural approval. Current Worker uses unauthenticated shared D1 (including HW5 history); CORS is not authorization. No private data permitted.

| Option | Benefit | Tradeoff |
|---|---|---|
| Dedicated fictional-only sandbox, sequential observed sessions | Fastest safe study path if owner approves; no private data or existing records | Not per-user security; never use for real billing data |
| Browser-only localStorage | No server collection | Breaks S-HW4-3/S-HW5-4 server persistence and loses data on cleared storage |
| Anonymous high-entropy bearer credential + scoped D1 rows | No email/password collection; smallest meaningful server isolation change | Token storage/loss, auth on every route, CORS and schema changes; not full account recovery |
| Managed identity provider | Account recovery and cross-device identity | New dependency, trust boundary, setup and deadline risk |

Recommendation: use a dedicated fictional-only sandbox for observed tasks **only after owner approves a prospective demo exception to STOP and required verification**. For actual server isolation choose the bearer-credential option only with owner-approved ADR and DDR before building. A new empty D1 database avoids touching historical records. Use 256-bit cryptographically random tokens over HTTPS, store hashes server-side, never put tokens in URLs/logs, scope every GET/POST/DELETE to server-derived ownership, reject missing/invalid credentials and cross-owner access, and do not expose existing shared rows. Browser credential storage has XSS and shared-profile risk; clearing it loses access without recovery, so revise the cleared-storage EARS explicitly. A rollback must not reopen unauthorized access.

Verify two synthetic identities, missing/invalid token, cross-owner GET/DELETE/write attempts, persistence and totals, and disposable recovery. Independent review and owner approval required. No implementation, deployment, database access or successful isolation claimed.
