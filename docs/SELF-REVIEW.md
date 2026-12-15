# Self-Review — November 14, 2026

This is a **post-snapshot self-critique** against the final-project records, not a claim that the November 12 milestone snapshot contained these improvements. Original research and stake history were preserved.

| Criterion | Specific evidence | What remains weak / what to improve |
|---|---|---|
| **Specification** | [FEATURES.md](../context/FEATURES.md) includes six Kano hypotheses and EARS statements; F-01/F-05 are implemented and seven local API tests passed | Historic Behavior still describes unbuilt title recommendations; the added scope boundary marks them deferred. Add an independent UI test for renewal-date persistence on the final deployment |
| **Architecture** | [Historical weighted Gate](../context/ARCHITECTURE.md#the-gate-hw4-rerun): Build 97, Buy 73, Delegate 62; [final ADRs](ADR-001.md), [Worker/D1 binding](../wrangler.toml) | Unauthenticated, shared D1 cannot store real subscription/account records; needs verified identities and private per-user storage before expansion |
| **Implementation** | [worker.js](../worker.js), [public/app.js](../public/app.js), [schema.sql](../schema.sql); [deployed URL](https://mgt3745-final-subscriptions.mgt3745-hw4-giancarlo.workers.dev/) | No edit flow or recommendation engine; these are deferred. Root HTML/JS/CSS mirrors the shipped `public/` assets and needs a single-source build plan in a future iteration |
| **Delegation** | [DDR log](DDR-LOG.md) and [original first DDR](https://github.com/GiancarloMartinez-Saldana/mgt3745-hw5/blob/main/docs/DDR-001.md); [CLAUDE.md](../context/CLAUDE.md) | HW5 builder runs showed misleading completion claims; final ChatGPT-led changes were committed directly, not all via PR. Hours on current port not measured |
| **Verification** | [7 integration tests](../evals/worker.test.js), user-reported 7/7 local passes, 0 npm audit vulnerabilities, [DEPLOY.md](DEPLOY.md) browser smoke test, 641-byte **local** D1 export | Missing independent UI automation, authorized-user negative tests, remote D1 restore, actual live rollback rehearsal, and real user study |
| **Communication** | [README](../README.md) links the eight milestone artifacts and live URL; [AUDIT.md](AUDIT.md) gives dated verdicts for all context files | Original historical screenshots referenced from HW5 are not copied into final repo; README should not imply a new recording exists |
| **Craft** | Pinned Wrangler 4.161.0, investigated four high-severity dependency findings, replaced separate frontend/Worker ports with a single origin, retired obsolete Mermaid editor extension | Security design is a prototype, not a production service; no CI pipeline verifies tests on every push |

## Homogenization and accountability check

What the AI could **not** supply from general language alone was the actual two-interview evidence (INT-01 and INT-02), the Git commit ordering, the precise Codespaces terminal results, the user's experience of broken forwarded-port authentication, or the authenticated Cloudflare deployment plus manual browser save/reload/delete. These are the strongest project-specific evidence points, though the assistant did help create and edit documentation and code. The user is accountable for confirming that the described work and feedback reflect what actually happened.

## Next reversible improvements

The [forward-looking decision record](DECISION-001.md) sets a numeric rule: no real-user/private-data deployment without verified access controls, 0 unauthorized cross-user operations, passing tests, zero unresolved high/critical npm findings, and tested sandbox recovery. The [deployment guide](DEPLOY.md) contains a rollback **plan**, but no live rollback has been conducted or claimed. Collect dated independent user task results only with fictional records and explicit consent, and log actual rather than estimated hours.

## December 11 evidence index for owner reflection (AI-prepared)

[Actual verification](VERIFICATION-2026-12-11.md), [PR #1](https://github.com/GiancarloMartinez-Saldana/mgt3745-final-GiancarloMartinez-Saldana/pull/1), [audit](AUDIT.md), [kept-human candidate](HUMAN-BUILD-GUIDE.md), [independent judgment preparation](INDEPENDENT-JUDGMENT.md), [study guide](USER-STUDY-GUIDE.md). Owner must write personal reflection, distinguish their own code/observations from AI output, and resolve verdicts. No new personal attestation supplied by AI.

## December 13 owner reflection on user testing

The following is the owner's own feedback, organized by ChatGPT under DDR-005. It is not an independent AI judgment or a substitute for the remaining personal Homogenization Check.

- **What surprised me:** The mistakes users made and their desire for better language and clearer instructions.
- **Biggest weakness:** The language needs improvement. The simplicity is a strength, but the application is almost too simple to provide much additional value.
- **What I would prioritize with another week:** Add an edit button, make the wording more user-friendly, and consider expanding from subscription tracking to total monthly expense tracking. I think that could address a broader task without drastically changing the code.

The proposed expansion is the owner's hypothesis, not a verified estimate of engineering effort or a commitment to build it. The [observed feedback](FEEDBACK.md) supports improving clarity and considering broader recurring-expense use. The existing privacy STOP guardrail remains in force; broader expense tracking would require renewed specification, scope and access-control review before any real-data use.

## December 13 owner Homogenization Check

Owner's answers, lightly edited by ChatGPT under DDR-005:

- **Personal contribution:** My most important personal contribution was conducting the interviews and observing how real users interacted with my website. Their feedback revealed weaknesses and opportunities that AI alone could not establish.
- **AI contribution:** AI assisted with almost all of the coding and made the planning process significantly easier by helping me organize the project, identify necessary steps, and develop an implementation plan.
- **Learning:** AI is an incredibly adaptable tool capable of accomplishing a wide range of tasks. However, a technically functional product does not necessarily mean the underlying idea is good. Human intervention, critical thinking, and genuine customer feedback are necessary to identify meaningful improvements and create a product that provides real value.

Specific evidence: [three observed sessions](FEEDBACK.md) identified renewal wording friction and an edit-button request; only one participant completed the full cycle unaided. The [guided human edit](DDR-006.md) and actual user-executed checks are distinct from AI-authored implementation. The owner estimates 40 hours without AI versus 17.5 with AI to date; this is retrospective, not measured savings.

## December 14 current evidence across seven criteria (AI-organized, not new owner testimony)

| Criterion | Current evidence | Remaining limit |
|---|---|---|
| Specification | [FEATURES](../context/FEATURES.md), F-01/F-05, price range and optional next payment; 29 tests | historical recommendation scope excluded; no edit feature |
| Architecture | [ADR-003](ADR-003.md), dedicated classroom D1 and Worker, [trust boundary](../context/ARCHITECTURE.md) | no per-user auth |
| Implementation | [guided human edit](DDR-006.md), [deployment](DEPLOY.md), 29/29 local tests | live browser/Pages pending; hand-built qualification not guaranteed |
| Delegation | [DDR ledger](DDR-LOG.md), owner reviews, separate Claude grader | prior timing gaps and unknown task-level savings |
| Verification | [local integration](VERIFICATION-2026-12-13.md), [three observations](FEEDBACK.md), [independent judgment](INDEPENDENT-JUDGMENT.md) | guardrail STOP, no restore/rollback or final live smoke |
| Communication | [README](../README.md), [two audits](AUDIT.md), two merged PRs | first audit late; final release merge pending |
| Craft | bounded price checks, error-state tests, matching asset mirrors, zero reported dependency vulnerabilities | shared data remains public, adoption unproven |

The owner's December 13 Homogenization Check above remains the personal reflection. Specific subsequent response to user wording feedback: changed Renewal date to Next payment date, added example inputs and optional-date explanation (DDR-008); no new user retest claimed. The owner did not supply new personal reflections for this addendum.
