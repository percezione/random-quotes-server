# Random Quotes Server

A simple Node.js server that returns random quotes from a JSON file.

## Requirements
- Node.js 18+ (recommended)

## Install
No dependencies are required.

## Run
- Development (auto-restart on change with Node's watch flag):
  ```bash
  npm run dev
  ```
- Production:
  ```bash
  npm start
  ```

The server listens on port `3000` by default. You can set `PORT` to override.

## Endpoints
- `GET /quote` → returns a single random quote object `{ text, author }`
- `GET /quotes` → returns the full list of quotes
- `GET /health` → returns `{ status: "ok" }`

## Project Structure
```
.
├── data
│   └── quotes.json
├── src
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```
