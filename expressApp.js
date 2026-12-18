import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const events = [
  {
    id: 1,
    name: "Web Dev Bootcamp",
    club: "Coding Club",
    category: "Technical",
    fee: 200,
    seatsLeft: 30,
  },
  {
    id: 2,
    name: "Photography Walk",
    club: "Photo Club",
    category: "Cultural",
    fee: 100,
    seatsLeft: 15,
  },
  {
    id: 3,
    name: "24-Hour Hackathon",
    club: "Coding Club",
    category: "Technical",
    fee: 300,
    seatsLeft: 12,
  },
];

/**
 * Parses a route parameter into a positive integer event ID, or null if invalid.
 */
function parseEventId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isNonNegativeInteger(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

/**
 * Validates the request payload for creating a new event.
 */
function validateNewEvent(body) {
  if (!isPlainObject(body)) {
    return "Request body must be a JSON object";
  }

  const { id, name, club, category, fee, seatsLeft } = body;

  if (
    id === undefined ||
    id === null ||
    !isNonEmptyString(name) ||
    !isNonEmptyString(club) ||
    !isNonEmptyString(category) ||
    fee === undefined ||
    fee === null ||
    seatsLeft === undefined ||
    seatsLeft === null
  ) {
    return "All fields (id, name, club, category, fee, seatsLeft) are required";
  }

  if (!Number.isInteger(id) || id <= 0) {
    return "Field 'id' must be a positive integer";
  }

  if (!isPositiveNumber(fee)) {
    return "Field 'fee' must be a positive number";
  }

  if (!isNonNegativeInteger(seatsLeft)) {
    return "Field 'seatsLeft' must be a non-negative integer";
  }

  return null;
}

/**
 * Validates the request payload for updating an existing event.
 */
function validateEventUpdate(body) {
  if (!isPlainObject(body)) {
    return "Request body must be a JSON object";
  }

  const stringFields = ["name", "club", "category"];
  for (const field of stringFields) {
    if (body[field] !== undefined && !isNonEmptyString(body[field])) {
      return `Field '${field}' must be a non-empty string`;
    }
  }

  if (body.fee !== undefined && !isPositiveNumber(body.fee)) {
    return "Field 'fee' must be a positive number";
  }

  if (body.seatsLeft !== undefined && !isNonNegativeInteger(body.seatsLeft)) {
    return "Field 'seatsLeft' must be a non-negative integer";
  }

  const hasUpdatableField =
    stringFields.some((field) => body[field] !== undefined) ||
    body.fee !== undefined ||
    body.seatsLeft !== undefined;

  if (!hasUpdatableField) {
    return "Provide at least one field (name, club, category, fee, seatsLeft) to update";
  }

  return null;
}

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>College Cultural Fest - Event Registration</title>
</head>
<body>
  <h1>Welcome to the College Cultural Fest!</h1>
  <p>Explore exciting technical, cultural, and club events and book your seats today.</p>
</body>
</html>`);
});

app.get("/rules", (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Event Rules</title>
</head>
<body>
  <h1>Event Rules</h1>
  <ul>
    <li>Carry a valid college ID card for entry and registration verification.</li>
    <li>Seat bookings are confirmed on a first-come, first-served basis while seats last.</li>
    <li>Participants must report at the event venue at least 15 minutes before the scheduled start time.</li>
  </ul>
</body>
</html>`);
});

// Q2. JSON responses
app.get("/events", (req, res) => {
  res.status(200).json(events);
});

app.get("/events/:id", (req, res) => {
  const eventId = parseEventId(req.params.id);
  if (eventId === null) {
    return res.status(400).json({ message: "Invalid event ID" });
  }

  const event = events.find((item) => item.id === eventId);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  return res.status(200).json(event);
});

// Q3. Add, update, delete events and register a student
app.post("/events", (req, res) => {
  const validationError = validateNewEvent(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { id, name, club, category, fee, seatsLeft } = req.body;
  const duplicate = events.some((item) => item.id === id);
  if (duplicate) {
    return res.status(409).json({ message: `Event with id ${id} already exists` });
  }

  const newEvent = {
    id,
    name: name.trim(),
    club: club.trim(),
    category: category.trim(),
    fee,
    seatsLeft,
  };

  events.push(newEvent);

  return res.status(201).json({
    message: "Event added successfully",
    event: newEvent,
  });
});

app.put("/events/:id", (req, res) => {
  const eventId = parseEventId(req.params.id);
  if (eventId === null) {
    return res.status(400).json({ message: "Invalid event ID" });
  }

  const event = events.find((item) => item.id === eventId);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const validationError = validateEventUpdate(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { name, club, category, fee, seatsLeft } = req.body;
  if (name !== undefined) event.name = name.trim();
  if (club !== undefined) event.club = club.trim();
  if (category !== undefined) event.category = category.trim();
  if (fee !== undefined) event.fee = fee;
  if (seatsLeft !== undefined) event.seatsLeft = seatsLeft;

  return res.status(200).json({
    message: "Event updated successfully",
    event,
  });
});

app.delete("/events/:id", (req, res) => {
  const eventId = parseEventId(req.params.id);
  if (eventId === null) {
    return res.status(400).json({ message: "Invalid event ID" });
  }

  const eventIndex = events.findIndex((item) => item.id === eventId);
  if (eventIndex === -1) {
    return res.status(404).json({ message: "Event not found" });
  }

  const [deletedEvent] = events.splice(eventIndex, 1);

  return res.status(200).json({
    message: "Event deleted successfully",
    event: deletedEvent,
  });
});

app.post("/events/:id/register", (req, res) => {
  const eventId = parseEventId(req.params.id);
  if (eventId === null) {
    return res.status(400).json({ message: "Invalid event ID" });
  }

  const event = events.find((item) => item.id === eventId);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (event.seatsLeft <= 0) {
    return res.status(400).json({ message: "No seats left for this event" });
  }

  event.seatsLeft -= 1;

  return res.status(200).json({
    message: "Student registered successfully",
    event,
  });
});

// Q4. Error handling: unknown routes
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Q4. Error handling: invalid JSON and unexpected server errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
