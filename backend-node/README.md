# Job Tracker Node backend

This is the new Express/MongoDB service, kept separate from the existing FastAPI backend. Authentication and application routes will be added in later migration work.

## Local setup

1. Use Node.js 20.19.0 or newer and have MongoDB running locally.
2. Copy `.env.example` to `.env` and adjust the local MongoDB URI if needed.
3. From the repository root, run `npm --prefix backend-node install`.
4. Start the service with `npm --prefix backend-node run dev`.
5. Check `http://localhost:3000/health`.

`MONGODB_URI` is required. `PORT` defaults to `3000`, and `CLIENT_ORIGIN` defaults to the local Vite origin (`http://localhost:5173`). Configure the deployed frontend origin in the service environment; do not commit secrets or production configuration.

The `models/` and `validators/` directories are reserved for later work. No authentication or application CRUD is implemented yet.
