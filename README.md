# CloudNotes

CloudNotes is a full-stack notes application for creating, searching, editing, and deleting notes.

The frontend is built with React and Vite, while the backend uses Express and MongoDB through Mongoose.

## Features

- Create notes with a title and description
- View all saved notes
- Search notes by title or description
- Edit existing notes
- Delete notes

## Tech Stack

### Frontend

- React 19
- Vite 8
- React Router
- Axios
- Tailwind CSS 4

### Backend

- Node.js
- Express 5
- Mongoose
- MongoDB
- CORS
- dotenv

## Project Structure

```text
CloudNotes/
├── Backend/
│   ├── src/
│   │   ├── db/
│   │   │   └── db.js
│   │   ├── models/
│   │   │   └── note.model.js
│   │   └── app.js
│   ├── server.js
│   └── package.json
└── Frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── App.jsx
    └── package.json
```

## Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB database (local or MongoDB Atlas)

## Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd Backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in `Backend/`:

   ```env
   MONGODB_URI=your_mongodb_connection_string
   ```

   The MongoDB URI is required by [db.js](Backend/src/db/db.js).

4. Start the backend:

   ```bash
   npm start
   ```

   For development with automatic restarts:

   ```bash
   npm run dev
   ```

The API currently runs at `http://localhost:3000`.

## Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

   ```bash
   cd Frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Vite development server:

   ```bash
   npm run dev
   ```

The frontend normally runs at `http://localhost:5173`.

The API base URL is configured in [api.js](Frontend/src/services/api.js) and points to `http://localhost:3000/`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/notes` | Create a note |
| `GET` | `/notes` | Fetch all notes |
| `PATCH` | `/notes/:id` | Update a note by MongoDB `_id` |
| `DELETE` | `/notes/:id` | Delete a note by MongoDB `_id` |

### Create or update a note

```json
{
  "title": "My note",
  "description": "Note details"
}
```

## Available Scripts

### Backend

| Command | Description |
| --- | --- |
| `npm start` | Start the backend server |
| `npm run dev` | Start the server with Nodemon |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Running the Application

Start MongoDB and run the backend first:

```bash
cd Backend
npm start
```

Then start the frontend in another terminal:

```bash
cd Frontend
npm run dev
```

simply lovely.