# Repository Guidelines

## Project Structure

- `client/src/` contains the Vue 3 and TypeScript frontend. Put pages in `views/`, reusable UI in `components/`, shared Vue logic in `composables/`, and API calls in `api/`. Use `assets/` for imported media and `client/public/` for files served by URL.
- `server/app.js` mounts the production Express routes. Domain handlers live in `server/routes/` and share the MySQL pool in `server/config/db.js`.
- `api/` holds endpoint specifications written against a temporary NestJS implementation that has since been deleted. Treat them as design references and check production behavior against the Express handler and its client caller. Consult `database/MySQL.md` for table definitions.

## Local Development and Build

Use Node.js 24 for local development and CI. The client declares `^20.19.0 || >=22.12.0` in `engines`. Run `npm ci` separately in `client/` and `server/`. Configure development MySQL credentials and `JWT_SECRET` in `server/.env`. Keep credentials out of Git.

| Directory | Command | Purpose |
| --- | --- | --- |
| `server/` | `npm start` | Start Express on port 3000 by default. |
| `client/` | `npm run dev` | Start Vite in a second terminal. Set `VITE_BASE_URL` if the API runs elsewhere. |
| `client/` | `npm run build` | Generate the production bundle in `dist/`. |
| `client/` | `npm run preview` | Serve the last production build locally. |

## Coding Style and Naming

Keep each code file you create or edit at **60 lines or fewer**, including comments and blank lines. Use two-space indentation in Vue and TypeScript and four spaces in Express handlers. Follow names such as `WorshipDetailView.vue`, `useAuth.ts`, and `worship-photos.js`. Match import paths to filename casing.

## Required Checks After Every Change

Run `npm test` from the repository root after every change. Install client dependencies first with `npm --prefix client ci`. The command runs the Vite build, checks changed source files against the 60-line limit, and type-checks TypeScript and Vue templates. All three checks run even if one fails. Any failure sets a nonzero exit code.

The line check includes working-tree changes against `HEAD` and new, unignored source files. For a committed PR, use its merge base, for example `CHECK_BASE="$(git merge-base HEAD origin/dev)" npm test`.

Report each result and any outstanding failures. Run `npm --prefix server test` for the Node.js backend tests. Exercise changed flows against local Express, including each affected user role.

### Server Tests with MySQL

Set `OBED_TEST_DB_PORT` to run the MySQL integration tests. Local runs skip them when the variable is unset, and CI requires it. With the port set to `3306`, a stopped MySQL service causes `ECONNREFUSED 127.0.0.1:3306`.

Start MySQL 8.0 with the test database and credentials using Docker.

```sh
docker run --rm -d --name obed-test-mysql -p 127.0.0.1:3307:3306 \
  -e MYSQL_ROOT_PASSWORD=local-test-root -e MYSQL_DATABASE=obed_worship \
  -e MYSQL_USER=obed_test -e MYSQL_PASSWORD=local-test-db mysql:8.0
```

Once MySQL is accepting connections, apply the schema from the repository root using the same extraction as CI, then run the tests.

```sh
awk '/^CREATE TABLE / { emit=1 } /^\x60\x60\x60/ { emit=0 } emit' database/MySQL.md |
  docker exec -i -e MYSQL_PWD=local-test-db obed-test-mysql \
    mysql --default-character-set=utf8mb4 -h127.0.0.1 -uobed_test obed_worship
OBED_TEST_DB_PORT=3307 npm --prefix server test
```

Stop the test database with `docker stop obed-test-mysql` when finished.

## Commits and Pull Requests

Recent commits use `feat:`, `fix:`, and `docs:` with concise Korean summaries. In each pull request, describe the user-visible change, link any related issue, and list verification steps. Include screenshots for visual changes and a sample request and response when an endpoint contract changes.
