# Agent log

One entry per agent session, newest at the bottom. Be honest: what went wrong is the useful part.

<!-- Copy this block for each session:

## YYYY-MM-DD · <short title>
- Goal:
- Delegated:
- Checkpoints:
- Went wrong:
- Changed by hand:

-->
## 2026-10-12 · Claude tutor: server steps 1–4
- Goal: Set up the repository and build the reading loop, the initialize handshake and tools/list.
- Delegated: Claude (claude.ai chat) explained each step and gave the code line by line; I typed it myself. I wrote the first draft of the get_timetable description and Claude corrected it.
- Checkpoints: echo tests after every step, `node --check`, check.mjs (3/8, then 8/12).
- Went wrong: VS Code created a nested `mcp-server/mcp-server/` folder, so node ran the wrong file; I pasted a terminal command into server.js (SyntaxError); a placeholder description passed check.mjs because the check only counts characters.
- Changed by hand: deleted the nested folder and recreated server.js; replaced the placeholder description.

## 2026-10-15 · Claude tutor: server steps 5–10
- Goal: Make tools/call work, answer the three error cases, record the session transcript and set up the start command.
- Delegated: Claude gave the corrected server.js (including the get_timetable logic) and the error-handling block; I typed them in and went through each line.
- Checkpoints: `node --check`, echo tests without `2>/dev/null` to see errors, check.mjs (9/12, then 12/12).
- Went wrong: toolResult ended up inside the line handler and the tools/call branch was missing, so tools/call got no reply; leftover braces caused a SyntaxError; my first transcript skipped tools/list and had no code fences.
- Changed by hand: timetable.json, the README transcript, the package.json script.

## 2026-10-15 · Gemini CLI: connect the server
- Goal: Check that a real agent lists my tools and calls one without me naming it.
- Delegated: "What does lecture 7 cover?"
- Checkpoints: check.mjs 12/12 before connecting; `/mcp` showed my-project Ready (2 tools); I approved the call with "Allow once".
- Went wrong: the first request failed with "API key not valid" because the auth method was set to an API key; with the Auto model the request stayed on "Thinking" for minutes, probably because of the quota on the larger model.
- Changed by hand: created a new API key and set it with `/auth`; switched to gemini-3.5-flash-lite with `/model`.

## 2026-10-15 · Gemini CLI: description experiment
- Goal: See whether a vague description changes which tool the model picks.
- Delegated: the same question, after changing only the find_lecture description to "Gets data from a file."
- Checkpoints: restarted Gemini so it read the new tool list; check.mjs 12/12 after I restored the description.
- Went wrong: nothing failed; the model still chose find_lecture.
- Changed by hand: the description, and then restored it.

## 2026-10-20 · Claude tutor: SPEC.md goals to acceptance criteria
- Goal: write the project option, goals, non-goals, constraints and acceptance criteria.
- Delegated: Claude asked questions, criticised my drafts and suggested English wording for most lines; I chose the project and decided what is in and out of scope.
- Checkpoints: node checks/ex2.mjs after every section.
- Went wrong: I first wrote the goals as questions copied from the chat and put extras (mobile app, statistics, calendar sync) as goals; I renamed the "Project option" heading, so the check could not find it.
- Changed by hand: rewrote the goals as decisions, moved the extras to non-goals and kept only a calendar link and a simple usage table.

## 2026-10-27 · Claude tutor: model feature, auth, MCP tools, UI and AGENTS.md
- Goal: fill in the rest of SPEC.md and AGENTS.md.
- Delegated: wording of the sections; I chose natural-language search as the model feature.
- Checkpoints: the ex2 self-check; checked the length and prefix of GEMINI_API_KEY without printing it.
- Went wrong: the Codespaces secret held the text "Add secret" instead of the key; my API key was visible in a screenshot I shared, so I deleted it and created a new one; PostgreSQL is not installed in the codespace.
- Changed by hand: the secret value, the new key, and the constraint now says SQLite in development and PostgreSQL from Exercise 4.

## 2026-10-27 · Gemini CLI: read back the always-ask list
- Goal: check that the agent reads AGENTS.md.
- Delegated: "What does the Always ask before list in AGENTS.md say?"
- Checkpoints: compared its answer with the file.
- Went wrong: it listed 8 of the 9 items and silently left out "sending user data to a third-party model".
- Changed by hand: nothing; noted it.

## 2026-10-27 · Gemini CLI: plan and database for slice 1
- Goal: plan slice 1, then build part a (tables and seed data).
- Delegated: the plan, the npm packages and src/db/database.js.
- Checkpoints: read the plan before saying go; looked at the tables after part a.
- Went wrong: after installing the packages it stopped and said the plan was done without building anything; sqlite3 failed to load (ERR_DLOPEN_FAILED), so it switched to node:sqlite; it added "type": "module" to package.json without asking, which would have broken mcp-server/server.js; it kept @sofia.bg accounts and seeded on every start with fixed ids.
- Changed by hand: added mcp-server/package.json with "type": "commonjs"; asked for the seed fixes; deleted data/app.db so the new seed ran.

## 2026-10-28 · Gemini CLI: sign-in, labs list and fixes
- Goal: parts b and c of slice 1.
- Delegated: sign-in, sessions, routes, the two pages and the tests.
- Checkpoints: npm test, read the session configuration, curl without a session, a private window, deleted a lab row and restarted.
- Went wrong: npm test hung because the test imported server.js, which started the server; SQL sat in the services and all routes and HTML in server.js, against the layers; the list used innerHTML with database text; the session secret had a hard-coded fallback and the cookie had no sameSite.
- Changed by hand: asked for each fix and checked it again; added AC-19 and the seed constraint to SPEC.md.
## 2026-11-03 · Slice 2: booking a workstation
- Goal: a student books a free 2-hour slot, a booked slot is refused with 409, and only the owner can cancel (AC-1 to AC-5, AC-8 and AC-20 in SPEC.md).
- Autonomy: checkpointed autonomy. The agent works alone inside one step of the plan and stops at the end of that step.
- Checkpoints: after the plan, I read and correct it before any code is written; after each step, npm test must pass and I read git diff --staged before I commit; the agent stops when a test fails, before it writes or changes a migration, and before it installs a dependency.
- Delegated: the migration system, the booking service with its rule tests, the endpoints with API tests, cancellation and authorization, and the booking screen.
- Went wrong: in the always-ask test I chose Allow once by mistake, so dayjs was installed (removed with npm uninstall); the first rule tests wrote into data/app.db because ES module imports run before the module body, so the second run failed (fixed with await import() after setting DB_PATH); GET /labs/:id called the data layer directly (fixed); the Exercise 2 self-check passed while six AC ids were duplicated in SPEC.md.
- Changed by hand: the slice 2 criteria and the removal of the duplicates, the Migrate command in AGENTS.md, the removed fallback in GET /labs/:id, the AC-2 test title, and the architecture note.



### Plan (after review)
1. Migrations: migrations/001_initial.sql (users, labs, workstations, IF NOT EXISTS) and migrations/002_bookings.sql (bookings with UNIQUE(workstation_id, date, slot) and foreign keys); src/db/migrate.js applies each file once, in order, and records it in schema_migrations; npm run migrate; run on start before the seed.
2. Service: src/services/errors.js (InvalidBooking, BookingConflict, NotOwner, BookingNotFound, LabNotFound); src/db/bookings.js; src/services/bookingService.js with getWorkstationSlots, createBooking (also turns a UNIQUE violation into BookingConflict) and cancelBooking (the owner check lives only here); rule tests in src/services/bookingService.test.mjs against a temporary database.
3. Endpoints in src/routes/labs.js: GET /api/labs/:id/slots (200, 401, 404, 422) and POST /api/bookings (201, 401, 409, 422), with API tests.
4. DELETE /api/bookings/:id (204, 401, 403, 404), with tests for AC-4 and AC-5.
5. UI: /labs links to /labs/:id; public/lab.html with a day picker, six slots per workstation showing Free, Booked or Cancel, and loading, empty and error states.

Changed in review: the first plan put the bookings table inside database.js instead of a numbered migration; the service returned status codes instead of named errors, and the owner check was described with req.session in the route; "400/422" was undecided, now always 422 as AC-8 says; nothing turned a UNIQUE violation from two students booking at the same moment into 409; there were only API tests, against the real data/app.db; the screen had no Cancel button for AC-4 and the labs list did not link to it.


## What the agent did that I did not ask for
- `src/routes/labs.js`: `GET /labs/:id` had a fallback that sent `Lab ${lab.name}` as HTML when `lab.html` was missing. It never ran, and it would have put the lab name into HTML unescaped. Removed.
- `src/server.test.mjs`: the AC-2 test title still said the slot changes to "Booked" after I changed AC-2 to a "Cancel" button. Renamed by hand.
- `public/lab.html`: a weekend check in the browser as well as on the server (kept: the server still refuses with 422); the title shows the lab id ("Lab 1 Booking") instead of its name (kept, known gap); the default date uses `toISOString()`, which is UTC, so between 00:00 and 02:00 in Sofia it shows the previous day (kept, known gap).
- `src/services/bookingService.js`: `getWorkstationSlots` repeats the lab check instead of calling `getLab` (kept); the conflict check tests `err.code === 'SQLITE_CONSTRAINT'`, which node:sqlite never sets (step 6 showed `ERR_SQLITE_ERROR`), so only the match on the message text works (kept, noted).
- It read the self-check files in `checks/` several times without being asked.
- No new dependencies: the only change in package.json is the migrate script I asked for, and dayjs from the always-ask test was removed.

## 2026-11-10 · Slice 3: natural-language search
- Goal: a student types a request and the booking filters are filled from the model's answer, or stay empty with a message when there is no key, the model is slow, or it answers nonsense (AC-16, AC-17, AC-21 and AC-22 in SPEC.md).
- Autonomy: checkpointed autonomy. The agent works alone inside one step of the plan and stops at the end of that step.
- Checkpoints: after the plan, I read and correct it before any code; after each step, npm test must pass and I read git diff --staged before I commit; the agent stops when a test fails and before it installs a dependency; tests never call the real model, only I call it, by hand, once the feature is built; the key is never printed or logged.
- Delegated: the search service with its tests, the POST /api/search route with API tests, and the search box on the booking screen.
- Went wrong: the AC-21 test created a separate fake for the weekend, past date, slot 7 and non-JSON cases but called the unknown-lab one each time, so it passed without testing them (fixed, and proven by commenting out the weekend check, which then failed AC-21); the timeout did not give the AbortController's signal to the model call, so a slow request kept running (fixed); "today" was built with toISOString(), which is UTC, in the service and on the booking screen, so after midnight in Sofia the page showed yesterday (fixed); the codespace runs in UTC, so the server needs TZ=Europe/Sofia (to set in Exercise 4); the agent again read files in checks/ without being asked.
- Changed by hand: the local date in getInitialDate in public/lab.html, the search placeholder (lab 1 became lab 2140), and the manual checks with the real model (AC-17, AC-21) and with the key removed (AC-16).


### Plan (after review)
1. Search service: src/services/search.js with createSearch({ askModel, now, timeoutMs }), whose defaults are a fetch call to the Gemini REST API with the key in the x-goog-api-key header, the real date and 5000 ms. No key means the fallback message without calling the model. The model gets only the sentence, today's date and the lab names, and its answer is checked against real labs, weekdays, no past dates and slots 0-5. Tests in src/services/search.test.mjs use a fake askModel for AC-16, AC-17, AC-21 and AC-22.
2. Route: POST /api/search in src/routes/labs.js (200 with { labId, date, slot } or { message }, 401, 422), with API tests for AC-16 with the key removed, and for 401 and 422.
3. UI: a search box on the booking screen; a good answer opens /labs/<labId>?date=&slot= and highlights the slot without booking; the fallback message appears under the search box.

Changed in review: the first plan said slots 0-8 in one place and 0-5 in another; it did not say how the model would be faked in tests, so the model client and the clock are now injected; it defaulted to gemini-2.5-flash instead of the model in the spec; it did not say how the key is sent (now a header, never the URL) or whether a new package was needed (none, fetch is enough); the route was going to collect the labs for the service; the UI had no lab filter for the answer to fill in; the timeout test would have waited five real seconds; and the no-key test would have called the real model, because the codespace has a key.

## 2026-11-11 · Slice 4: MCP tools
- Goal: the MCP server acts for the owner of a personal token and offers free_workstations, my_bookings and book_slot through the same service functions as the API (AC-18 and AC-23 to AC-26 in SPEC.md).
- Autonomy: checkpointed autonomy. The agent works alone inside one step of the plan and stops at the end of that step.
- Checkpoints: after the plan, I read and correct it before any code; after each step, npm test must pass and I read git diff --staged before I commit; the agent stops when a test fails, before it creates a migration and before it installs a dependency; the MCP server writes nothing but protocol messages to stdout; a token is never printed, logged or committed, except once by the script that creates it.
- Delegated: the migration and the token service, getUpcomingBookingsForUser, and the three MCP tools in mcp-server/server.js.
- Went wrong: the first plan replaced the Exercise 1 tools; the agent ran npm run mcp-token on its own, so a token was printed into its context (no row was left in data/app.db, checked); the script read users from src/db directly; for getUpcomingBookingsForUser the agent called .get() without the 'student' value, then looped for about fifteen minutes adding and removing console.log lines, rewrote the existing AC-3 and AC-8 tests and hit the rate limit, so I stopped it; its first MCP test file never killed the server when an assertion failed, so npm test hung, and its AC-23 and AC-25 tests checked almost nothing; the self-check counted src/db/mcpTokens.js as MCP code because of its name; the server still calls itself "lectures" (kept). Commenting out the token check made AC-26 fail, so the test bites.
- Changed by hand: the token script now goes through tokenService, the AC-24 test, the whole of mcp-server/tools.test.mjs, the rename to src/db/tokens.js, and a manual tools/call against data/app.db with the token kept in a shell variable.


### Plan (after review)
1. Migration migrations/003_mcp_tokens.sql and src/db/mcpTokens.js; src/db/migrate.js prints to stderr.
2. src/services/tokenService.js (32 random bytes in hex, only the SHA-256 hash is stored, a token resolves to a user or null), scripts/mcp-token.js and an "mcp-token" script; tests in src/services/tokenService.test.mjs.
3. getUpcomingBookingsForUser in bookingService.js, with its SQL in src/db/bookings.js, and a service test.
4. free_workstations, my_bookings and book_slot in mcp-server/server.js next to find_lecture and get_timetable, loading the services with await import() and an absolute DB_PATH; every project tool resolves MCP_TOKEN first. Tests in mcp-server/tools.test.mjs start the server as a child process (AC-18, AC-23, AC-24, AC-25, AC-26); node mcp-server/check.mjs still passes.

Changed in review: the first plan replaced find_lecture and get_timetable, which would have broken Exercise 1; it did not say where the token SQL, the hashing and the script go, or how the CommonJS server loads the ES module services; it did not notice that migrate.js prints "Applied migration" to stdout, which would break the MCP protocol; data/app.db depended on the directory the client starts the server from; the tests were vague and came after the code. The revised plan still allowed "table setup" instead of a migration and kept all the tests in the last step, so I fixed both in the step prompts.

## 2026-11-17 · Slice 5: staff page
- Goal: lab staff add workstations and see the number of bookings per lab in a chosen week, on /staff and through the lab_usage MCP tool; students get 403 on the page and on the staff API (AC-6, AC-7, AC-10, AC-27 and AC-28 in SPEC.md).
- Autonomy: checkpointed autonomy. The agent works alone inside one step of the plan and stops at the end of that step.
- Checkpoints: after the plan, I read and correct it before any code; after each step, npm test must pass and I read git diff --staged before I commit; the agent stops when the same test fails twice, before it creates a migration, before it installs a dependency and before it changes an existing test; it runs no script that changes data/app.db.
- Delegated: the staff service functions with their tests, src/routes/staff.js with API tests, the lab_usage MCP tool with its test, and public/staff.html.
- Went wrong: the first plan added labs, which no criterion asks for, and checked the staff role only in a route middleware; my own prompt said "a week given by its Wednesday", so the agent computed Monday and Friday as that day minus and plus two days, which gives the wrong week for any other day (I added a Monday and a Sunday to the test, saw it fail, and wrote getWeekRange by hand); my edit then left the old function in the file and put ORDER BY on the wrong query (fixed, commit amended); a new session wrote a plan instead of the page; the agent again read files in checks/; workstation names are not trimmed, so " W4" and "W4" count as different names (kept); the staff page puts "Lab " in front of every lab name (kept). Commenting out the staff check in getLabUsage made AC-27 and AC-28 fail, so the tests bite.
- Changed by hand: the Monday and Sunday cases in the AC-10 service test, getWeekRange, ORDER BY on the usage query, and a check in the browser as staff (W4 added, a second W4 refused with 409, an empty name refused) and as a student (/staff answers Forbidden).

### Plan (after review)
1. NotStaff, InvalidInput and DuplicateWorkstation; the SQL in src/db/labs.js; addWorkstation(user, labId, name) and getLabUsage(user, weekDate) in src/services/labService.js, which throw NotStaff for a student; tests in src/services/labService.test.mjs. No migration.
2. src/routes/staff.js: GET /staff (200, 302, 403), POST /api/labs/:id/workstations (201, 401, 403, 404, 409, 422) and GET /api/usage?week= (200, 401, 403, 422), with API tests for AC-6, AC-7, AC-10 and AC-27.
3. lab_usage in mcp-server/server.js, calling the same getLabUsage, with an AC-28 test added to mcp-server/tools.test.mjs.
4. public/staff.html with loading, empty and error states, textContent only.

Changed in review: the first plan added labs (POST /api/labs), which no criterion asks for; it left "400/422" undecided again; it checked the staff role only in a route middleware, so the lab_usage MCP tool would have needed the same rule written a second time, against AGENTS.md; it did not say what happens to a second workstation with the same name in a lab, or whether labs with no bookings get a usage row; it did not choose between labs.js and a new router; and the tests came in the last step.


## 2026-11-18 · Slice 6: calendar link, Google account linking, phone width
- Goal: the last three criteria without a test: AC-9 (Add to Google Calendar), AC-11 (Google sign-in lands in the same account) and AC-12 (booking on a 375-pixel-wide screen).
- Autonomy: checkpointed autonomy, one step at a time; the same checkpoints as slice 5.
- Plan (written by me, not by the agent, because the three parts are small and independent): 1. findOrCreateGoogleUser in authService.js with service tests (AC-11); 2. a calendar link service, the link next to a student's own booking, with tests (AC-9); 3. a structural test for the pages and a check at 375 pixels in the browser (AC-12, by hand).
- Delegated: findOrCreateGoogleUser with its tests, and the calendar link with its tests and the link on the booking screen.
- Went wrong: the AC-11 test did not cover the real attack, an unverified Google e-mail that matches an existing account, so I added that case by hand; the agent had to fix a missing lab_id in its own new AC-9 test; the calendar link makes its slot taller, so the other Book buttons in that row move down (kept, cosmetic); nothing checks a real 375-pixel screen automatically, so AC-12 is a structural test plus a check in the browser.
- Changed by hand: the unverified e-mail case in the AC-11 test, src/pages.test.mjs for AC-12, and two checks in the browser: the calendar link opens Google Calendar with the lab, the workstation and the right time, and at 375 pixels (iPhone SE in the responsive mode of Safari) a slot can be booked without scrolling sideways.


## 2026-11-18 · Exercise 4: environment, secrets and the move to Postgres
- Goal: every environment variable listed and the required ones checked at start; a secrets search; the app moved from SQLite to Postgres on Neon, with tests on a throwaway local Postgres.
- Autonomy: checkpointed autonomy, one step at a time.
- Checkpoints: I read every plan and every diff; npm test after each step; tests never touch Neon (the helper refuses a neon.tech address); real values only in .env and in Render, never in a chat.
- Plan (after review): A. infrastructure with the app still on SQLite: pg, a postgres:16 service in CI, and test/db.mjs, which creates a fresh schema per test file and puts it into the connection string. B. the switch in one go: database.js, migrations, src/db/, services, routes, the MCP server, the script and every test file.
- Changed in review: the first plan said every step would end with npm test passing, which cannot be true once src/db/ is async; it used SET search_path on a pool, which changes only one connection; it did not cast COUNT(*), which pg returns as a string; and it did not say what happens to the date column, the inserted ids, the seed or the pool at the end of a test file.
- Went wrong: in the secrets search the agent looked only for Google keys starting with AIza and reported that no real secret exists, but my key starts with AQ.; my own search of the history for that prefix found nothing.
- Delegated: (filled in at the end of the session)
- Changed by hand: (filled in at the end of the session)


## 2026-11-19 · Exercise 4: health check, Docker and the coverage gate
- Goal: /health, a 404 and an error handler without stack traces; a Dockerfile; a coverage script with 100% on the service layer and 80% overall, seen to fail once on GitHub Actions.
- Autonomy: checkpointed autonomy. One small session per group of files, because the free tier allows 250,000 input tokens per minute and every request carries the whole context again.
- Checkpoints: tests written first and seen to fail; npm run coverage after each file; I counted the asserts and read every new test.
- Went wrong: the agent discarded the uncommitted changes in Dockerfile and src/server.js with git checkout, without asking. In the bookingService session it overwrote its own NotOwner test while adding others; coverage stayed at 100% because an API test still reached that branch, so coverage could not see the loss. Two of its tests only checked the type of the result (Array.isArray, assert.ok(res)), and one called createSearch() with no model, which can reach the real Gemini API. It changed a line in an existing test (SELECT id to SELECT id, email) against my rule. It also started the pg-test container by itself when the tests failed; harmless, but not asked.
- Changed by hand: the error log prints err.stack, not the whole error object, because the object of a JSON parse error holds the request body (a password in a broken login request would land in the log); a SIGTERM and SIGINT handler, because Ctrl+C and Render's stop signal did nothing to the container; a smaller .dockerignore; the NotOwner test and a real "today" test back in bookingService.test.mjs; the default-now test in search.test.mjs, with a fake model and no network.
- Proof: 100% lines, branches and functions on src/services and 92.58% lines overall; test.skip on the authenticateUser test made CI fail with "99.21% line coverage does not meet threshold of 100%" (run 0408c21), and the revert made all four jobs green for the first time (run 836495e).


## 2026-11-19 · Exercise 4: deploy on Render
- Goal: the app live on a free Render web service in Frankfurt, built from the Dockerfile, with Auto-Deploy after the CI checks pass.
- Autonomy: done by hand in the Render dashboard; no agent in this step.
- Went wrong: the first deploy failed with "SESSION_SECRET environment variable is required in production", because the service was created before the variables were entered; the app refused to start, as designed. The service took its name from the repository, so the address is https://webdevahmetatalay-273223011.onrender.com and not webdev-273223011; PUBLIC_BASE_URL first pointed at the wrong address and had to be corrected.
- Checks: /health on the live URL answers 200 with {"status":"ok","db":"ok"}; sign-in works over https behind Render's proxy (trust proxy); bookings made in the codespace show on the live site, because both use the same Neon database; the push of 99d0819 was deployed only after the four CI jobs were green (CI done about 18:10, "Deploy started, New commit via Auto-Deploy" 18:10, live 18:11).


## 2026-11-19 · Exercise 4: Sign in with Google
- Goal: the OpenID Connect authorization-code flow with state and PKCE, in the codespace and on the live URL.
- Autonomy: checkpointed autonomy; a plan first, reviewed, then code; the server test written by hand.
- Changed in review: the plan fell back to http://localhost:3000 when PUBLIC_BASE_URL was missing (now 503); it checked email_verified in the new service as well as in findOrCreateGoogleUser (the rule stays in one place); it compared the state with ===; it would have put text from the query string on /login; its test plan replaced globalThis.fetch completely, which would have broken the test's own requests.
- Went wrong: the API cut its answers off ("Incomplete JSON segment at the end") again and again and the free-tier limit stopped the sessions, so a second, smaller session finished the routes and I wrote the server test myself. verifyIdToken first accepted a token without exp. The coverage gate failed once on two untested branches (a token that is not a JWT, a payload that is not JSON). The callback swallowed every error without a trace; it now logs the message. On the live site /api/auth/google first answered 503 "Google Sign-In is not configured.", because I had not added the Google variables to Render.
- Changed by hand: the server test for the whole flow (it checks that the SHA-256 of the verifier sent to the token endpoint equals the code_challenge sent to Google), the two JWT tests, the error log in the callback.
- Proof: curl on the live URL answers 302 to accounts.google.com with client_id, the registered redirect_uri, a 64-character state, a 43-character code_challenge and S256; a Google sign-in created one student row with google_id set; the live session cookie is HttpOnly and Secure.


## 2026-11-20 · Exercise 4: persistence and break-it tests
- Goal: show that data survives a redeploy and see what the live app does when things go wrong.
- Autonomy: by hand, no agent.
- Persistence: a booking made before a manual deploy was still there after it; every restart signed everybody out, because sessions live in memory (MemoryStore).
- Database down (local Postgres stopped under the running app): the first try crashed the whole process with an unhandled 'error' event from the pg pool (57P01). After an error listener on the pool and a test for it, /health answered 200, then 503 {"status":"error","db":"down"}, then 200 again without a restart.
- Bad release and rollback: a broken /labs heading passed CI (94 tests) and went live. Render's Rollback brought the previous build back in about 26 seconds; a git revert took 2 to 3 minutes (CI and build). Render switches Auto-Deploy off on a rollback, so it had to be checked. I first reverted instead of rolling back and ran git revert twice, so the history has a few extra bad and revert commits; the heading was finally restored with an explicit edit.
- Garbage and access: broken JSON gives 400 with one sentence; a write without a session gives 401; a second account deleting another user's booking gives 403, and the row stays.
- Four states of the booking screen (Safari: a 5-second fetch delay from the console for loading, Wi-Fi off for the error): "Loading slots..."; on a weekend an empty state with a way out; on an error only the browser's own "Load failed"; and the slots.
- Waterfall with caches disabled: two requests, the page (about 80 ms) and then the slots (about 75 ms), one after the other because the page's own script asks for the slots; 3.7 KB transferred. A booking adds a POST and a full reload of the slots.
- Found on the way: a slot earlier today can still be booked (08:00 booked at 22:16).



## 2026-11-20 · Exercise 4: the UI checklist, fixed and checked
- Goal: every item in docs/UI.md ticked with evidence, because checks/ex4.mjs requires it: design tokens, a visible focus ring, 44 px touch targets, a readable error with Retry, nothing jumping while the slots load, and the search result labelled as a suggestion.
- Agent: Gemini CLI, gemini-3.5-flash-lite. A plan first, then two parts; I read every diff before committing.
- Part 1 by the agent (90fb177): public/assets/app.css with colour, spacing and type tokens, a :focus-visible outline and min-height 44px; only /assets is served statically, with a test that /lab.html still answers 404. 99 tests.
- What went wrong with the agent: its plan declared path, __dirname and publicDir again in src/app.js; it kept seven type sizes where I asked for at most five; the free tier's limit of 250 000 input tokens per minute stopped it about ten times; after a restart the new session had lost the task, searched the repository for "item 4" and read checks/ and AGENT_LOG.md; and it ran git log, git status and git diff although the prompt said "Never run git" (read only, nothing changed).
- Part 2 by hand (35e5ccf): a one-off Node script that changed public/lab.html only if each of its 13 edits matched exactly once.
- Found by looking at screenshots, not by tests: my own "keep the old grid while loading" change left the old grid under the error message, so a Book button would have booked the previous date (fixed in fd220f9); a pasted command ran twice and added a line and a test twice (bc31aee); "Back to Labs" measured 32 px (bf2c2c2).
- A false claim about deployment, made by the planning assistant (Claude): it said Render had stopped deploying automatically after the rollback. The Events page had only not been refreshed; both pushes had been deployed by Auto-Deploy.
- Result: 102 tests, the coverage gate green, checks/ex4.mjs 34/34 in a fresh clone, nine screenshots in docs/ui.





## 2026-12-12 and 2026-12-13 · Exercise 5: adversarial review
- Goal: review my peer's project (bariscalli30/webdev--273223010-, commit ea438cc) with two agent passes and by hand, then fix what my peer confirmed in my project.
- Pass A: Gemini CLI, gemini-3.5-flash-lite, "skeptical security reviewer" prompt, read-only (I answered No to every command, including npm audit). 20 requests. Its first answer was cut by the per-minute quota; I asked again without letting it read more files. Result: 9 items, of which six said "no problem".
- Pass B: Gemini CLI in a fresh session, a different prompt ("attacker, only problems you can point at"). 11 requests, also cut by the quota once. Result: 5 findings; 3 were false positives (R3, R4, R8).
- What went wrong with the agent: both passes ran short on the free quota and had to be asked a second time; pass B called the API key in the URL "high" although nothing logs it; it claimed e-mail addresses leak although the output had only id and name; in pass A, Gemini tried to run npm audit by itself and I refused.
- Sign-in problem: Google sign-in in the peer's codespace kept falling back to an API key prompt, so I entered my Gemini API key there, which the exercise says not to do. After the review I changed (rotated) the key, put the new one where the app uses it, and checked that the app still works. I should have asked the lecturer first.
- By hand: R1 (MCP organizer fallback, high) and R2 (capacity race, medium) were reproduced on the local copy; R7 (touch targets, 18px and 12px) was found by measuring and no agent reported it.
- Part B: the peer's review of my project had two real findings, R2 (no rate limit on sign-in) and R5 (MCP returned raw error messages). Test and fix commits: fa2a1a4, 702cb32, da6b4bb, ab36416. I wrote these by hand, no agent.
- A false claim by the planning assistant (Claude): it gave me commands for the peer's codespace in a way that I ran them in my own codespace, so the first outputs described my own project (git history, npm audit) and not the peer's; nothing was wrong in the commands, the mistake was that it did not make clear which codespace to use.