# React Router & Authentication

An events management app built with **React 19** and **React Router v7**, backed by a small **Node.js/Express** REST API with **JWT authentication**. Users can browse events, sign up or log in, and, once authenticated, create, edit and delete events.

## Features

- **Data routers**: `createBrowserRouter` with nested routes, layout routes and index routes
- **Loaders and actions** for fetching and mutating data (events, auth, newsletter, logout)
- **Deferred data** with `Suspense` and `<Await>` on the event detail page
- **Authentication**: signup and login (`/auth?mode=login|signup`) using JWTs stored in `localStorage`
- **Route protection**: `checkAuthLoader` redirects unauthenticated users away from the new and edit pages
- **Automatic logout** when the token expires (1 hour)
- **Error handling** through a shared `errorElement` page
- **Backend validation** with field-level error messages returned to the forms

## Tech Stack

| Layer    | Tools                                                 |
| -------- | ----------------------------------------------------- |
| Frontend | React 19, React Router 7, Create React App, CSS Modules |
| Backend  | Node.js, Express, jsonwebtoken, bcryptjs, uuid        |
| Storage  | JSON file (`backend/events.json`)                     |

## Project Structure

```
.
├── backend/
│   ├── app.js            # Express server (port 8080)
│   ├── events.json       # File-based "database" for events and users
│   ├── data/             # Data access helpers for events and users
│   ├── routes/           # /events and /signup, /login routes
│   └── util/             # JWT auth, validation and error helpers
└── frontend/
    └── src/
        ├── App.js        # Router configuration
        ├── components/   # UI components (forms, lists, navigation)
        ├── pages/        # Route components with their loaders and actions
        └── util/auth.js  # Token helpers and route-protection loader
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### 1. Start the backend

```bash
cd backend
npm install
npm start
```

The API runs at `http://localhost:8080`.

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint       | Auth required | Description          |
| ------ | -------------- | :-----------: | -------------------- |
| POST   | `/signup`      | No            | Create a new user    |
| POST   | `/login`       | No            | Log in, returns JWT  |
| GET    | `/events`      | No            | List all events      |
| GET    | `/events/:id`  | No            | Get a single event   |
| POST   | `/events`      | Yes           | Create an event      |
| PATCH  | `/events/:id`  | Yes           | Update an event      |
| DELETE | `/events/:id`  | Yes           | Delete an event      |

Protected endpoints expect an `Authorization: Bearer <token>` header.

## Notes

This is a learning project. The JWT secret is hard-coded and data is kept in a JSON file, so it is not meant for production use.
