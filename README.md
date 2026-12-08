# Small Business POS

Record a sale, update stock, print a receipt, and see today's revenue. Next.js and SQLite. The database starts empty.

## Setup

Node.js 24. Dependencies: Next.js, React, and `better-sqlite3`.

```bash
npm install
cp .env.example .env.local
```

Set the variables in `.env.local` in the project root. The file name starts with a dot.

| Variable | Required | Requirement |
| --- | --- | --- |
| `POS_PIN` | Yes | 8 to 128 characters. Entered on the login screen. |
| `SESSION_SECRET` | Yes | 32 or more characters. Signs the session cookie and salts the PIN check. |
| `STORE_NAME` | No | Shown on the login screen and receipts. Up to 40 characters. Default `Shop`. |
| `DATABASE_PATH` | No | SQLite file path. Default `data/pos.sqlite`. |

Generate `SESSION_SECRET` with:

```bash
openssl rand -hex 32
```

If `POS_PIN` or `SESSION_SECRET` does not meet its requirement, every login attempt shows "Set POS_PIN (8+ characters) and SESSION_SECRET (32+ characters)." regardless of the PIN entered.

Do not use `$` or `#` in unquoted values. Next.js reads `$NAME` as a reference to another variable, and `#` starts a comment. Wrap the value in double quotes to keep `#`, or write `\$` for a literal `$`.

Restart the server after changing `.env.local`.

```bash
npm run dev
```

Open http://localhost:3000. The database file is `data/pos.sqlite`. "Today" uses the server clock.

```bash
npm test
npm run build
npm start
```

## Deploy

Use a Node host with a disk that keeps `data/pos.sqlite`. Serverless hosts that wipe the filesystem will drop sales.

Set `POS_PIN`, `SESSION_SECRET`, and optionally `STORE_NAME` and `DATABASE_PATH`, with the requirements listed under Setup. Then `npm ci`, `npm run build`, and `npm start`.

The session cookie is `Secure` in production, so serve the app over HTTPS. Change the PIN before anyone else can reach the server.

`Dockerfile` runs the same server. Mount a volume at `/app/data`. `.env*` files are not copied into the image, so pass the variables when starting the container:

```bash
docker build -t small-business-pos .
docker run --env-file .env.local -p 3000:3000 -v pos-data:/app/data small-business-pos
```
