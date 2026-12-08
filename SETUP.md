# WhatNext: Ripple — Setup Guide

This package contains a fully working version of your project:

- **Backend**: Node.js + Express + MongoDB (Mongoose), with JWT-protected admin routes
- **Frontend**: Plain HTML/CSS/JS — user simulation + admin panel, served directly by the backend (no separate frontend server needed)

## How to install into your existing project

You already have `WhatNext-Ripple/backend` and `WhatNext-Ripple/frontend` set up with
`.env`, `node_modules`, and your MongoDB connection working. To install this build:

1. **Copy these files into your existing `backend/` folder**, overwriting where needed:
   - `server.js`
   - `seed.js`, `seedAdmin.js`
   - `config/db.js` (you already have this — same content)
   - `models/` (Scenario.js, Situation.js, Session.js, Admin.js — new)
   - `controllers/` (all 4 files — new)
   - `routes/` (all 4 files — new)
   - `middleware/auth.js` (new)

2. **Copy the entire `frontend/` folder** into your project root, replacing your existing (mostly empty) `frontend/` folder.

3. **Add two new lines to your existing `.env`** (keep your existing `MONGO_URI` and `PORT` lines):
   ```
   JWT_SECRET=replace_this_with_a_long_random_string
   ADMIN_SEED_USERNAME=admin
   ADMIN_SEED_PASSWORD=choose_a_password
   ```

4. **Install the two new backend packages** (bcryptjs and jsonwebtoken — everything else you already have):
   ```
   cd backend
   npm install bcryptjs jsonwebtoken
   ```

5. **Create your admin login** (run once):
   ```
   npm run seed:admin
   ```
   This creates an admin account using the username/password from your `.env`.

6. **(Optional) Load sample scenario data** so you have something to test with:
   ```
   npm run seed
   ```
   This replaces any existing scenarios/situations with one sample "Event Management" scenario with a full decision tree.

7. **Start the server**:
   ```
   npm run dev
   ```

## Using the app

Once running, everything is served from `http://localhost:5000`:

- **User simulation**: `http://localhost:5000/`
- **Admin login**: `http://localhost:5000/admin/login.html`
  - Log in with the username/password you set in `ADMIN_SEED_USERNAME` / `ADMIN_SEED_PASSWORD`
- **Admin dashboard** → Manage Scenarios → click "Situations" on a scenario to build out its decision tree (add situations, choices, and link them together)

## How the decision tree works

- A **Scenario** is the overall game (e.g. "Event Management")
- Each scenario has multiple **Situations** (decision points)
- Each situation has **Choices**, and each choice can point to a **next situation** (or be left as "None / End")
- A situation marked **Final** ends the journey and shows the outcome text you write
- The **first situation you create** for a scenario automatically becomes its starting point
- Each choice can also modify Score, Budget, Risk, and Resources — these are tracked live during the simulation and shown on the result page

## API reference (for testing with Postman/Thunder Client)

```
POST   /api/auth/login                        { username, password } -> { token }

GET    /api/scenarios                         (public)
GET    /api/scenarios/:id                     (public)
GET    /api/scenarios/:id/situations          (public)
POST   /api/scenarios                         (admin, Bearer token required)
PUT    /api/scenarios/:id                     (admin)
DELETE /api/scenarios/:id                     (admin)

GET    /api/situations/:id                    (public)
POST   /api/situations                        (admin)
PUT    /api/situations/:id                    (admin)
DELETE /api/situations/:id                    (admin)

POST   /api/sessions/start                    { scenarioId } -> { session, situation }
GET    /api/sessions/:id                      -> { session, situation }
POST   /api/sessions/:id/decision             { choiceIndex } or { timedOut: true }
GET    /api/sessions/:id/journey              -> full decision history + final outcome
```

For admin routes, add header: `Authorization: Bearer <token from login>`

## What's next (not yet built)

Per your original plan, these are natural next additions once the above is working:
- Responsive/mobile CSS polish
- A results/analytics view in the admin dashboard (total sessions, average score, etc.)
- Password reset flow for admin
- Deployment (e.g. Render/Railway for backend, or serve everything from one host since the frontend is already bundled in)
