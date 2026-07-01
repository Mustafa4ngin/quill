# Quill

A small desk for clients, projects and invoices. Runs in the browser. Nothing leaves the machine.

## Run

Node 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

## Scripts

| | |
| --- | --- |
| `pnpm dev` | Vite |
| `pnpm build` | typecheck + production build |
| `pnpm test` | Vitest |
| `pnpm e2e` | Playwright |
| `pnpm lint` | ESLint |

Chromium for Playwright: `pnpm exec playwright install chromium`

## Notes

State is stored as `quill-desk` in localStorage. Reset lives under Settings. Print an invoice from the browser if you need a copy.
