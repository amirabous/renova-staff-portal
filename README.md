# Renova · Staff Portal (my modules)

Web app for staff at a juvenile reform center: education, incidents, social follow-up, reports, staff administration and an audit trail.

Built for **Renova**, a 5-person team project (4th-year engineering, Dec 2026), run as a startup with Scrum sprints. I was the **project manager** and a developer on the team.

> This repository holds **only the modules I wrote**, plus the shared app shell needed to run them.
> My teammates' modules (Dashboard, Residents, Workshops, Points, Medical) are not included here.

**Stack:** React 18 · Vite · React Router · role-based access control (RBAC)

## What I built

| Module | What it does |
|--------|--------------|
| **Login** | Sign-in with two-step verification (MFA) for sensitive roles |
| **Staff & departments** (`Admin/`) | Manage staff accounts, roles and departments |
| **Audit log** | Read-only trail of sensitive actions (logins, medical access, points changes), with filters |
| **Education** | Classes, attendance and results per resident |
| **Incidents** | Report incidents and follow them up |
| **Social follow-up** | Each social worker's assigned cases |
| **Reports** | Build follow-up reports by section (medical data is never included) |
| **Resident form** | Create and edit a resident record |
| `components/Modal.jsx` | Shared dialog component |

I also extended the shared shell: `App.jsx`, `AuthContext`, `Sidebar`, `PageHeader`, `navigation.js` and `global.css`.

## Security by design

- **7 roles** (admin, supervisor, medical, educator, trainer, social worker, supervision staff). The sidebar and routes come from one config file (`src/config/navigation.js`), so each role only sees its own screens.
- **MFA** for privileged accounts.
- **Audit trail** for every sensitive action.
- **Least privilege:** reports never contain medical data.
- Hiding a screen is not security, so the Node.js API has to check the same roles on every request.
- **Synthetic data only.** No real minors' information is used anywhere.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

### Demo accounts (synthetic, front end only)

The password for every account is `Demo2026!`. Accounts with MFA use the two-step code `123456`.

| Role | Email | MFA |
|------|-------|-----|
| System administrator | admin@renova.demo | yes |
| Supervisor | supervisor@renova.demo | yes |
| Educator | educator@renova.demo | no |
| Social worker | social@renova.demo | no |
| Supervision staff | supervision@renova.demo | no |

## Project structure

```
src/
├── App.jsx                 routes (built from config/navigation.js)
├── api/client.js           fetch wrapper: JWT kept in memory, automatic refresh
├── auth/AuthContext.jsx    current user and role
├── config/navigation.js    roles, and which role sees which screen
├── components/             Layout, Sidebar, PageHeader, RequireRole, Modal, StatusPill, Icons
├── styles/global.css
└── pages/
    ├── Login/  Admin/  AuditLog/  Education/  Incidents/
    ├── SocialFollowUp/  Reports/  ResidentForm/
    └── Residents/mockData.js   (synthetic residents used by the forms)
```

## Team

Renova team: Zayneb (team leader), **Amira Boussaada** (project manager), Oumayma (Scrum master), Rim (technical leader) and Firas. The app shell (layout, API client, role guard) was started by the team; the modules listed above are mine.
