# Notes App (Backend + Frontend)

A simple notes application with separate `Backend` and `Frontend` folders.

## Repository structure

- `Backend`: Node/Express API using Mongoose for MongoDB. See [Backend/package.json](Backend/package.json#L1).
- `Frontend`: React + Vite single-page app. See [Frontend/package.json](Frontend/package.json#L1).

## Prerequisites

- Node.js (v16+ recommended)
- npm
- MongoDB (local or Atlas)

## Backend — setup & run

1. Install dependencies

```bash
cd Backend
npm install
```

2. Configure environment

Create a `.env` file in `Backend/` and add at least:

```
MONGODB_URI=<your-mongo-connection-string>
PORT=3000
```

The backend uses `dotenv` and `mongoose` (see [Backend/package.json](Backend/package.json#L1)).

3. Start the server

```bash
node server.js
# or for auto-reload during development:
npx nodemon server.js
```

If you prefer, add a `start` script to `Backend/package.json`.

Key backend files:

- [Backend/server.js](Backend/server.js#L1)
- [Backend/src/app.js](Backend/src/app.js#L1)
- [Backend/src/models/note.model.js](Backend/src/models/note.model.js#L1)

## Frontend — setup & run

1. Install dependencies

```bash
cd Frontend
npm install
```

2. Development server

```bash
npm run dev
```

Build for production

```bash
npm run build
npm run preview
```

The frontend uses Vite and React. Update the API base URL in [Frontend/src/services/api.js](Frontend/src/services/api.js#L1) if needed.

Linting

```bash
npm run lint
```

## Notes & next steps

- Add a `start` script to `Backend/package.json` for convenience.
- Add tests and CI configuration for both projects.
- Add a short CONTRIBUTING.md and LICENSE if you plan to open-source the repo.

---

If you want, I can:

- add a `start` script to the backend `package.json` and update docs,
- create a sample `.env.example`, or
- create a simple Dockerfile for the backend — tell me which.
