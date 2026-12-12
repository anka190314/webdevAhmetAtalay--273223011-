Reviewed commit: ea438cc (bariscalli30/webdev--273223010-)

| ID | Title | Severity | Location | Source | Verdict | Evidence |
|----|-------|----------|----------|--------|---------|----------|
| R1 | MCP get_event_attendees works without any identity or role check | high | `mcp-server/server.js:130-132`, `src/services/eventService.js:53` | pass A, pass B | confirmed | with no user in params the server falls back to `{id: 1, role: 'organizer'}`, and eventService only checks `if (!user)`. On the local copy, one JSON-RPC `tools/call` for eventId 1 with no identity returned `[{"id":1,"name":"Alice"}]`. The web routes never call this function, so only MCP is affected. Pass B also claimed e-mail addresses: the output had only id and name |
| R2 | Event capacity can be exceeded by concurrent registrations (check then insert) | medium | `src/services/eventService.js:27-35` | pass B | confirmed | the count and the insert are separate queries with no lock or transaction, and `migrations/001:17` only has CHECK (capacity >= 0). On the local copy, a capacity-1 event and two test accounts: a first attempt was serialized (200 and 409, 1 row), a second attempt with two simultaneous `POST /events/1/register` returned 200 and 200 and `registrations` held 2 rows. It depends on timing |
| R3 | Pending GitHub link check rejects valid links on clock drift | low | `src/routes/githubOAuth.js:52-58` | pass B | false positive | `createdAt` is written with `Date.now()` on the same server, so `Date.now() < createdAt` can only be true if the clock goes backwards or the stored value was tampered with, and the check rejects exactly that. I did not reproduce a rejection of a valid link |
| R4 | API key in the URL query string leaks through logs | high | `src/services/posterService.js:21` | pass B | false positive | line 21 does put `?key=${this.apiKey}` in the URL, which is how Google's REST API takes a key, but the request goes server to Google. The `catch` at line 52 returns the fallback without logging, `posterService.js` has no `console.*`, and the only logs in `src/app.js` (68, 147, 186) are fixed sentences |
| R5 | Model output is used without a length or format limit | low | `src/services/posterService.js:41-45` | pass B | confirmed | the title is taken with `text.split('Title:')[1].split('\n')[0].trim()` and used as is; the 120-character limit exists only on the user's input (`src/routes/eventDraft.js:209`). The view escapes HTML, so the harm is limited to an overlong title |
| R6 | Draft validation rules live in the route handler, not in the service | low | `src/routes/eventDraft.js:204-224` | pass A | confirmed | type, empty and 120-character checks on title (lines 207-209) are written inline in the POST handler before `draftEvent` is called; the service has no validation, so the MCP server or another caller would have to repeat them |
| R7 | Touch targets on the AI draft page are far below 44px | low | `src/routes/eventDraft.js:40-95` | manual pass | confirmed | measured in the browser console on the local copy with getBoundingClientRect(): the nav links "Events" and "My account" are 18px tall and the consent checkbox is 12px, while the button is 44px. `src/views/authPage.js:177` and `src/views/eventsPage.js:131` set `min-height: 44px`, `eventDraft.js` does not. The checkbox is required to use the feature. Fine: every input has a label, the focus ring is an explicit 3px outline, status and errors use role=status/alert |
| R8 | In-memory rate limiter is not shared between instances | low | `src/routes/auth.js:93-101` | pass B | false positive | limiters exist on sign-in (`auth.js:93`), GitHub OAuth (`githubOAuth.js:87`) and the draft (`eventDraft.js:186`), each 10 requests, and `express.json` has a 32kb limit (`app.js:38`). The app runs as one instance, so a shared store is not needed |

## Precision per pass

Pass A, Gemini CLI, prompt "skeptical security reviewer, evidence or suspicion, withdraw what you cannot support": 2 confirmed (R1, R6), 0 false positives, 1 unsure (model data sent to the provider, a medium finding I could not show as a flaw: the form asks for consent and warns not to enter personal data). Precision 2 / (2 + 0) = 1.00, on two decided findings only. Items 1 to 6 of its list said "no problem" and are not counted as findings.

Pass B, Gemini CLI in a fresh session, a different prompt ("attacker, only problems you can point at, exact code and a step to try"): 3 confirmed (R1, R2, R5), 3 false positives (R3, R4, R8), 0 unsure. Precision 3 / (3 + 3) = 0.50.

Both lists: R1 (MCP). Only pass A: R6, and the "no problem" notes on cookies, CSRF and errors. Only pass B: R2, R3, R4, R5, R8. The two passes disagreed most on what to look at, so the second prompt added the findings the first one never reached.

Where I looked besides the passes: the MCP server (R1: its tools use `eventService`, no SQL of their own in `mcp-server/`, but with no token and an organizer fallback), authorization (R1; the web routes require login and a CSRF token), the model feature (without a key the app shows "AI unavailable - template used" and keeps working; the form needs an explicit consent box; R5 for the output; no `console.*` in the poster service), and `docs/UI.md` (the four ticked items about the model feature were true when I tried them in the browser; R7 for the page they did not cover).

## Confirmed issues no agent found

- R7: touch targets of 18px and 12px on the draft page, found by measuring in the browser.
- Tried and found nothing: secrets in the git history (`git log -p -S "API_KEY"` and `"AIza"` only show variable names and the course's own check file), `npm audit` (0 vulnerabilities), a missing page (404, `{"error":"Resource not found."}`) and broken JSON (400, `{"error":"Invalid request body."}`) with no stack trace, SameSite=lax and httpOnly cookies, parameterized queries.

## Replies to the review of my project

Waiting for my peer's review of my project.