# GitHub Pages release preparation — DDR-004/005

Prepared, not deployed or approved. [PR #1](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/1) remains unmerged.

Proposed publishing source: **Deploy from a branch → main → /(root)** after review and merge. Root index.html, app.js, styles.css and .nojekyll are ready. The root JS targets the final Worker, as confirmed by the owner-run Pages routing test. Pages is static hosting; Worker/D1 stay on Cloudflare. Root publishing can expose other already-public assets; never commit secrets.

Expected Pages URL (not verified): https://giancarlomartinez-saldana.github.io/mgt3745-final-GiancarloMartinez-Saldana/

Existing Worker URL (historical November verification): https://mgt3745-final-subscriptions.mgt3745-hw4-giancarlo.workers.dev/

1. Commit upgraded package and lockfile, rerun isolated local D1 integration and review PR.
2. After explicit owner approval and merge, deploy the Worker using the correct Cloudflare account. No new schema migration is needed for this branch. Never run remote schema commands blindly.
3. Open [Settings → Pages](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/settings/pages), choose Deploy from a branch, main, /(root), Save. Verify the published URL and deployment status.
4. Verify HTML, CSS, JS, final API hostname in Network tools, and fictional save/reload/total/delete on both origins. Record date, commit, URL and actual outcomes. If unexpected records appear, stop; do not inspect, copy or delete them. Only use an approved fictional-only sandbox.
5. Add the confirmed Pages URL prominently to README, update DEPLOY and EVALS with actual results. Until then no claim of Pages availability.

No Pages setting, production release or remote D1 change was made by the assistant.

## December 14 update

PRs #1 and #2 have merged, and corrected local D1 integration passed 29/29. The old public Worker binds the same D1 as earlier HW5, with unverified historical data. Do not enable Pages against it or deploy the latest build on that binding for a new public demo. A proposed dedicated empty fictional-only D1 binding, prospective owner approval and release DDR/ADR are required before any new classroom deployment. No real financial data; CORS is not isolation. Pages and the latest Worker remain unverified.

## December 14 deployment handoff

The owner authorized the isolated fictional-data classroom exception (DDR-009/ADR-003) and successfully deployed https://mgt3745-classroom-demo.mgt3745-hw4-giancarlo.workers.dev/ against the new classroom D1. Root and public JS now target the new hostname; 29/29 tests passed. Merge the final release PR before enabling Pages on main. Verify actual live URLs and synthetic CRUD, never use historical endpoint. [Evidence](DEPLOY.md#december-14-classroom-deployment-evidence). Pages not yet verified.
