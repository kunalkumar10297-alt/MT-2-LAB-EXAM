# MT2-LABEXAM — College Event Registration Application

Full Stack Development (Web Designing Workshop-3, Semester 3) — **MT2 Lab Examination (Set G)**

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- events.mongodb.js
|-- screenshots/
```

## Prerequisites

- Node.js (with ES module support)
- npm
- MongoDB (`mongosh` or MongoDB Compass) for Part B

## Part A: Express.js REST API

### Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node expressApp.js
   ```
   Expected console output:
   ```text
   Express Server running at http://localhost:3000
   ```

### API Endpoints

| Method | Endpoint | Description | Responses |
| --- | --- | --- | --- |
| `GET` | `/` | Welcome HTML page for the college cultural fest | `200` HTML |
| `GET` | `/rules` | HTML page listing three event rules (`<ul>`) | `200` HTML |
| `GET` | `/events` | Get all events | `200` JSON array |
| `GET` | `/events/:id` | Get a single event by `id` | `200` JSON, `400` invalid ID, `404` not found |
| `POST` | `/events` | Add a new event | `201` created, `400` missing/invalid field, `409` duplicate `id` |
| `PUT` | `/events/:id` | Update event details (keeps `id` unchanged) | `200` updated, `400` invalid input, `404` not found |
| `DELETE` | `/events/:id` | Delete an event by `id` | `200` deleted, `400` invalid ID, `404` not found |
| `POST` | `/events/:id/register` | Register one student (decrements `seatsLeft` by 1) | `200` updated, `400` invalid ID or `seatsLeft` is `0`, `404` not found |
| `*` | Unknown routes | Fallback handler for undefined routes | `404` JSON |
| Error | Middleware | Handles malformed JSON (`400`) and unexpected errors (`500`) | `400` / `500` JSON |

### Sample `POST /events` Request Body

```json
{
  "id": 4,
  "name": "Poster Making",
  "club": "Art Club",
  "category": "Cultural",
  "fee": 80,
  "seatsLeft": 25
}
```

## Part B: MongoDB Queries

The queries for Q5 through Q9 are saved in `events.mongodb.js`.

1. Start MongoDB locally.
2. Open `mongosh` or MongoDB Compass (or run `mongosh events.mongodb.js`).
3. Run the setup `insertMany` block once in `eventsDB`, then execute Q5 through Q9 in order.

## Screenshots

Store required verification screenshots in the `screenshots/` directory:
- Running Express server terminal output
- Browser views of `/` and `/rules`
- Postman `GET`, `POST`, `PUT`, and `DELETE` requests
- One error response (`400` / `404` / `409`)
- Output of each MongoDB query (Q5–Q9)
