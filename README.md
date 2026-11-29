# noteSync2

Combined monorepo of all repositories from the `dimension3-notessync` organization.
Each service keeps its own directory, `package.json`, and `Dockerfile`, exactly as in
its original repository, so all relative imports and per-service Docker builds keep
working unchanged. Excluded: `.git` directories, the accidentally committed
`node_modules/` (in `b_lectures`), the regenerable `f_SPA/dist/` build output
(the `f_SPA` Dockerfile rebuilds it via `npm run build`), and the two binary
favicon files (not transferable as text; the SPA builds fine without them).

## Layout

| Directory | Kind | Description |
|---|---|---|
| `b_access` | backend API | Aggregated healthchecks of all services |
| `b_auth` | backend API | Login/logout, sets the auth cookie |
| `b_lectures` | backend API | Lecture add/edit/next routes |
| `b_notes_JS` | backend API | Note/file upload service (multer) |
| `b_notifications` | backend API | Notification dispatch |
| `b_subscriptions_JS` | backend API | Subscription management |
| `b_token` | backend API | Central JWT issue/verify/refresh service |
| `b_users` | backend API | User CRUD, permission changes, password change |
| `f_MPA` | frontend | Static multi-page app (plain HTML/CSS/JS) |
| `f_SPA` | frontend | React SPA (Vite), served by nginx at `/spa/` |
| `p_db_files` | DB service | Private MongoDB service for files |
| `p_db_lectures` | DB service | Private MongoDB service for lectures |
| `p_db_subscriptions` | DB service | Private MongoDB service for subscriptions |
| `p_db_users` | DB service | Private MongoDB service for users (bcrypt) |
| `u_container-updater` | utility | Container update helper |
| `u_db_setup` | utility | MongoDB collection setup/seed (run once after DB is up) |
| `u_github-webhook` | utility | GitHub webhook receiver |

Naming convention: `b_*` = public backend API services, `p_db_*` = private
database services, `f_*` = frontends, `u_*` = utilities.

## Running a service

Every Node service is configured purely through environment variables and fails
fast (`process.exit(1)`) if a required one is missing. Typical variables:
`PORT`, plus service URLs such as `TOKEN_PORT`, `USERS_DB`, `LECTURES_DB`,
`SUBSCRIPTIONS`, `NO…` (notifications), `FILES_DB`, and for DB services
`CONNECTION_STRING`; `b_token` additionally needs `JWT_SECRET`.

Locally:

```bash
cd b_token
npm ci
PORT=4000 JWT_SECRET=dev-secret node app.js
```

With Docker (build context = the service directory, unchanged from the original repos):

```bash
cd b_token
docker build -t b_token .
docker run -p 4000:4000 -e PORT=4000 -e JWT_SECRET=dev-secret b_token
```

`f_SPA` builds with `npm ci && npm run build` (or its multi-stage Dockerfile) and is
served by nginx under the `/spa/` base path. `f_MPA` is static and can be served
directly. `u_db_setup` is a one-shot job that drops/creates the MongoDB collections
and seeds data after the DB containers are healthy.

## Notes

- Services call each other over HTTP using the env-configured hostnames/ports; no
  code changes were needed for the move into this monorepo.
- No test suites exist in any service (`npm test` is the npm default placeholder).
- Original repositories remain in the `dimension3-notessync` org with their git
  history; this repo combines their `main` branch snapshots.
