# Kept-human Must-be candidate — not implemented by AI

Owner must choose, record a kept-human DDR, and personally implement in Codespaces.

Recommended small existing requirement: F-01, E-HW4-2: deleting a subscription on the server removes its cost from the total. Current renderNotes() in app.js/public/app.js leaves the total blank when the last subscription is removed; the full dashboard total should remain explicit at zero after a successful load. This is a real gap in the empty-list case, not a new unrelated feature. Do not display zero for a failed or unconfirmed read. Preserve current error behavior. Implement both mirrored JS files personally. Verify on isolated local D1: empty initial list, add one entry, delete it, total becomes $0.00, reload remains $0.00; failed initial load must not imply verified zero. Add your own test if possible. Record exact source lines, personal commit, tests and rationale. No AI-written solution code supplied.

This is a narrow enhancement to an already substantially implemented EARS row. Confirm with instructor if they require an entire new Must-be row rather than a meaningful remaining case; an actual previously hand-built row may also qualify if supported by original commit evidence and DDR, not retroactive invention. Alternative is a personally implemented, prospectively specified F-01 edit flow (Behavior step 8, currently explicitly deferred), requiring scope approval and more work.

Do not describe AI-generated changes as hand-built. A kept-human DDR must be committed before the new work, not after.
