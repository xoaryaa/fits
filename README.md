# Outfit Oracle (Next.js + Tailwind)

A minimal, working demo you can run locally. No backend, no API keys.

## Quickstart

```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev
# visit http://localhost:3000
```

## What you get

- Next.js 14 (App Router)
- Tailwind CSS
- Simple Outfit suggestion logic based on occasion, style, and temperature

If the port 3000 is busy, change it in the scripts or run `NEXT_PUBLIC_PORT=3010 npm run dev`.


## Troubleshooting

- **Error: next.config.ts not supported** → Fixed here by using `next.config.mjs`.
- If you are on very new Node versions (like v24), Next 14 may not fully support it. If you hit odd errors:
  ```bash
  # If you use nvm, switch to an LTS:
  nvm install 20
  nvm use 20
  rm -rf node_modules package-lock.json .next
  npm install
  npm run dev
  ```
- **npm audit**: run `npm audit` (no `run`). Use `npm audit fix` first; `--force` may upgrade majors and break things.
