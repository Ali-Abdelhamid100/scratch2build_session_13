# Scratch2Build — Session 13 Diagnostic Mini-Task

**Week 7 · Session 13 (Online "Discover" Sync) — Express.js JSON Endpoint & Middleware Diagnostic**

| Item | Detail |
| --- | --- |
| Session window | 00:35 – 00:50 (15 minutes, live drill) |
| Runtime & stack | Node.js (v18+) · Express.js (v4.x) |
| Verification tool | Thunder Client / Postman / Browser / curl |

🎯 **Mission Objective (15 Minutes):** Diagnose and repair a broken Express.js backend server so it actively listens on port 5000 and serves structured JSON payloads over HTTP GET routes.

## Step 1 — Clone & Install Dependencies (2 Mins)

```bash
git clone https://github.com/FCAI-E-Club-Tech-Committee/scratch2build_session_13.git
cd scratch2build_session_13
npm install
npm start
```

## Step 2 — Diagnose & Fix the 3 Bugs in `server.js` (10 Mins)

1. **Fix Server Startup (`app.listen`):** When you run `npm start`, the process exits immediately because `app.listen(PORT, ...)` is missing. Bind the Express app to `PORT` (`5000`) and log the running URL.
2. **Fix `GET /api/events` Route & JSON Response:** Currently, `/api/events` is registered with `app.post()` and sends plain text. Change it to `app.get("/api/events", ...)` and return status `200` with a JSON object: `{ status: "success", count: upcomingEvents.length, events: upcomingEvents }`.
3. **Implement `GET /api/status`:** Add a second GET route at `/api/status` that responds with HTTP status `200` and JSON containing `server: "online"`, `cohort: "Scratch2Build"`, and `timestamp: new Date().toISOString()`.

## Step 3 — Verify in Browser or Thunder Client / Postman (3 Mins)

- Send a GET request to `http://localhost:5000/api/events` and confirm the response header shows `Content-Type: application/json`, status `200 OK`, and the 2 event objects.
- Send a GET request to `http://localhost:5000/api/status` and confirm valid JSON output.

**Completion Signal:** Drop `DONE` in the Session 13 live chat along with the JSON output from `/api/status`!
