# Defence notes

## What it does

Students of the Technical University of Sofia sign in with a password or with Google. They choose a lab and a weekday, and book a two-hour slot at a free workstation. They can cancel only their own bookings. Lab staff can add workstations and see how many bookings each lab has in a week.

## The three files I will open

1. `src/services/bookingService.js`, because it enforces the booking rules: no weekends, slots 0 to 5, no double booking, and only the owner can cancel.
2. `src/routes/labs.js`, because it shows the boundary between layers: the route only reads the session and calls the service, and turns errors into status codes.
3. `src/services/search.js`, because it shows how I use the model: its answer is checked against real labs, weekdays and slots before the screen uses it.

## Decisions I can defend

- Stack: Node.js with Express, Postgres on Neon, and plain HTML pages. I chose it because it is small and I can explain every part. I rejected a front-end framework, because the pages are simple. I would change my mind if the screens needed many live updates.
- Where the rules live: in the service layer (`src/services`). The routes and the MCP tools call the same functions, so a rule is written once. I rejected rules in route handlers, because the MCP server would need a copy. The service layer has 100% test coverage.
- Authentication and authorization: a session cookie for sign-in, with a password or Google (state and PKCE). Not signed in gives 401. Signed in but not allowed gives 403, decided in the service. I rejected hiding buttons as security. I would change my mind if I needed many instances: sessions are in memory now.
- The model, and why that one: Gemini 3.5 Flash-Lite, because it is the course model, it is fast, and it has a free tier. The model only suggests a date and a slot. The app checks the answer, and without a key or on a timeout the user sees a fallback message. I rejected letting the model book anything. I would change my mind if the cost or the quality became a problem.
- What the MCP server exposes, and what it deliberately does not: it exposes free workstations, my bookings, book a slot and lab usage. The caller is known by a personal token, and only its hash is stored. It has no direct SQL and no way to act as another user. Errors that are not known are hidden (R5).
- The database shape: tables for users, labs, workstations, bookings and tokens. A UNIQUE rule on (workstation, date, slot) stops double booking even if two requests come together. I rejected checking only in the code, because that has a race, like the one I found in my peer's project (R2).

## How I know it works

Tests prove the acceptance criteria: AC-1 to AC-28 each have a test that names them. There are 104 tests, and `node checks/ex5.mjs` passes 16 of 16. Coverage is 100% on the service layer and 93% overall. This does not prove the pages look right or that the live site is fast. I checked those by hand: four screen states, a 5-second slow network, the waterfall, a second account trying to cancel (403), and the live rate limit headers.

## What is wrong with it

From READINESS.md, ranked by risk:
1. Sessions are in memory. Every deploy or wake-up signs everyone out.
2. A slot earlier today can still be booked.
3. The "My bookings" page from the spec was never built.
4. The free plan sleeps, so the first request can take about 50 seconds.
5. Only sign-in has a rate limit (R2). Booking has none.
6. Smaller UI gaps, no dark mode.

## The thing in this repository I did not write and cannot explain

I did not write the timeout code in `src/services/search.js`, and I cannot explain all of it. The agent wrote it.

What I think it does: the app waits 5 seconds for the model. If the model is too slow, the request is stopped and the user sees the fallback message.

What I am not sure about: why there are two timers that race each other (one stops the request, one rejects a promise). I know the tests cover both, but I cannot say why both are needed. I would read it again with the tests open before the defence.
