# WhatNext: Ripple

WhatNext: Ripple is a decision-simulation website. Users choose a scenario, make decisions in a sequence of situations, and see how those decisions affect the outcome. Administrators can manage scenarios and situations through the admin area.

## Technologies

| Technology | What it does in this project |
| --- | --- |
| HTML | Defines page content, forms, buttons, and links. |
| CSS | Styles the pages and layouts. |
| Browser JavaScript | Responds to user actions and updates the pages. |
| Node.js | Runs the JavaScript backend. |
| Express | Serves the website and defines the HTTP API. |
| MongoDB Atlas | Stores admins, scenarios, situations, and simulation sessions. |
| Mongoose | Defines data models and lets backend code query MongoDB. |
| `fetch()` and JSON | Send background requests between browser pages and the API. |
| JWT (`jsonwebtoken`) | Provides a signed token for admin-only requests. |
| `bcryptjs` | Hashes admin passwords before storing them. |
| `dotenv` | Loads local configuration from `backend/.env`. |
| Nodemon | Restarts the backend automatically during development. |

The frontend uses plain HTML, CSS, and JavaScript; it does not use a framework such as React or Vue.

## How a request works

For example, when an admin creates a scenario:

```text
Admin form
  -> page JavaScript calls api.createScenario(...)
  -> frontend/js/api.js sends POST /api/scenarios with JSON
  -> backend/server.js has mounted the scenario routes
  -> backend/routes/scenarioRoutes.js checks the admin token
  -> backend/controllers/scenarioController.js validates and creates the scenario
  -> backend/models/Scenario.js describes the stored scenario data
  -> Mongoose saves it in MongoDB
  -> the backend returns JSON to the page
```

The browser does not connect directly to MongoDB. It talks to the Express API; the backend connects to MongoDB Atlas.

## Project structure

```text
WhatNext-Ripple/
├── README.md
├── SETUP.md
├── frontend/
│   ├── index.html
│   ├── admin/
│   ├── user/
│   ├── css/
│   └── js/
└── backend/
    ├── server.js
    ├── package.json
    ├── .env                 # local secrets; do not publish
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── seed.js
    └── seedAdmin.js
```

### Frontend files

- `frontend/index.html` — Public home page and entry point to the user experience.
- `frontend/user/scenarios.html` — Loads and displays available scenarios; starts a simulation when a user chooses one.
- `frontend/user/simulation.html` — Displays the current situation, timer, and choices; submits decisions.
- `frontend/user/result.html` — Displays the saved journey and final outcome.
- `frontend/admin/login.html` — Submits admin credentials and stores the returned login token in browser storage.
- `frontend/admin/dashboard.html` — Displays scenario and content counts and links to admin actions.
- `frontend/admin/scenarios.html` — Lists scenarios and provides create, edit, and delete forms/actions.
- `frontend/admin/change-password.html` — Sends a password-change request.
- `frontend/admin/situations.html` — Loads situations for the selected scenario and provides forms to add, edit, delete, and link situations and choices.
- `frontend/js/api.js` — Shared functions for calling the backend API, such as `api.getScenarios()` and `api.startSession()`.
- `frontend/js/auth.js` — Checks whether an admin token exists and implements logout.
- `frontend/css/style.css` — Shared base styles.
- `frontend/css/admin-theme.css` — Admin color theme.

### Backend files

- `backend/server.js` — Loads configuration, connects route modules, serves the frontend, and starts the Express server.
- `backend/config/db.js` — Connects Mongoose to MongoDB using `MONGO_URI`.
- `backend/routes/` — Maps API paths and HTTP methods to controller functions.
- `backend/controllers/` — Implements API actions and database operations.
- `backend/middleware/auth.js` — Verifies JWTs for protected admin endpoints.
- `backend/models/` — Defines MongoDB data structures:
  - `Admin.js` — Admin account and password hashing/comparison.
  - `Scenario.js` — Scenario title, description, category, difficulty, and starting situation.
  - `Situation.js` — A decision point, its choices, and links to later situations.
  - `Session.js` — A user's play-through, decisions, scores, and final result.
- `backend/seedAdmin.js` — Creates the initial admin account if it does not already exist.
- `backend/seed.js` — Loads sample scenario data. It deletes existing scenarios and situations first, so do not run it against valuable data without understanding that effect.
- `backend/package.json` — Lists backend dependencies and npm commands.
- `backend/package-lock.json` — Records installed dependency versions.
- `backend/.env` — Local configuration and secrets; never commit or share it.

## Main API endpoints

| Method | Endpoint | Purpose | Authentication |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Log in as admin and receive a token | No |
| `PUT` | `/api/auth/change-password` | Change the admin password | Admin token |
| `GET` | `/api/scenarios` | List scenarios | No |
| `GET` | `/api/scenarios/:id` | Get one scenario | No |
| `GET` | `/api/scenarios/:id/situations` | List situations for a scenario | No |
| `POST` | `/api/scenarios` | Create a scenario | Admin token |
| `PUT` | `/api/scenarios/:id` | Update a scenario | Admin token |
| `DELETE` | `/api/scenarios/:id` | Delete a scenario and related data | Admin token |
| `GET` | `/api/situations/:id` | Get one situation | No |
| `POST` | `/api/situations` | Create a situation | Admin token |
| `PUT` | `/api/situations/:id` | Update a situation | Admin token |
| `DELETE` | `/api/situations/:id` | Delete a situation | Admin token |
| `POST` | `/api/sessions/start` | Start a session for a scenario | No |
| `GET` | `/api/sessions/:id` | Get session state and current situation | No |
| `POST` | `/api/sessions/:id/decision` | Submit a choice or timeout | No |
| `GET` | `/api/sessions/:id/journey` | Get decisions and final outcome | No |

`:id` is a placeholder for the relevant MongoDB document ID.

## Data concepts

- A **scenario** is the overall simulation, such as a project or event.
- A **situation** is one decision point inside a scenario.
- A **choice** belongs to a situation and can point to the next situation.
- A **session** is one user's run through a scenario. It records decisions and changing values such as score, budget, risk, and resources.
- A situation marked final ends the simulation and supplies the final outcome.

## Run locally

Requirements: Node.js, npm, and a MongoDB Atlas database (or another MongoDB server).

1. In `backend/.env`, configure the database URI and private settings:

   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   JWT_SECRET=your_long_random_secret
   ADMIN_SEED_USERNAME=admin
   ADMIN_SEED_PASSWORD=choose_a_private_password
   ```

   Use your real values locally; do not put credentials in this README or commit them.

2. Open a terminal in the backend directory and install dependencies if needed:

   ```powershell
   cd backend
   npm install
   ```

3. Create the initial admin account once:

   ```powershell
   npm run seed:admin
   ```

4. Start the development server:

   ```powershell
   npm run dev
   ```

5. Open the app through Express—not by opening an HTML file with a `file://` URL:

   - User home: `http://localhost:5000/`
   - Admin login: `http://localhost:5000/admin/login.html`

The server reads the hosting provider's `PORT` variable when deployed, or uses port `5000` locally.

### Optional sample data

`npm run seed` loads sample scenario data, but first deletes all existing scenarios and situations in the connected database. Only run it against a disposable development database or after backing up data.

## Admin authentication overview

1. The login page sends the username and password to `POST /api/auth/login`.
2. The backend compares the submitted password with the hashed password stored for the admin.
3. On success, the backend signs a JWT using `JWT_SECRET`.
4. The browser stores the token in `localStorage`.
5. Admin-only API calls send the token in the `Authorization` header.
6. `backend/middleware/auth.js` verifies the token before the protected controller runs.

The token expires after seven days. If the server's `JWT_SECRET` changes, log in again to get a token signed with the current secret.

## Deployment notes

The Express server serves both the frontend and API, so they can be deployed as one Node.js service. Set the service's root directory to `backend`, install dependencies with `npm install`, and use `npm start` as the start command. Configure `MONGO_URI` and `JWT_SECRET` as private environment variables in the hosting provider. Configure MongoDB Atlas network access so the deployed backend can reach the database.

Do not expose database credentials or JWT secrets in frontend JavaScript, public files, or a public repository.
