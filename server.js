const express = require("express");
const app = express();
const PORT = 5000;

const upcomingEvents = [
  { id: 1, title: "Backend Architecture Sync", track: "Web", seats: 45 },
  { id: 2, title: "REST API Build Workshop", track: "Web", seats: 30 }
];

// BUG 1: Wrong HTTP method used for retrieving data (should be GET, not POST)
// BUG 2: Returns plain text instead of HTTP 200 JSON payload { status, count, events }
app.post("/api/events", (req, res) => {
  res.send("Events endpoint reached");
});

// TODO: Add a GET /api/status route returning HTTP 200 JSON:
// { server: "online", cohort: "Scratch2Build", timestamp: new Date().toISOString() }

// BUG 3: Server is initialized, but app.listen() is missing so requests hang/refuse!

console.log("Server file loaded...");
