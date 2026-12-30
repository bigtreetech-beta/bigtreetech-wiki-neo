# BIGTREETECH Wiki NEO

## Setup

Install Git, Node.js 24–26 and Corepack. If Corepack is missing, install it with `npm install --global corepack`. From the repository root, run the following commands to use the project's pinned pnpm version and install dependencies.

```bash
corepack enable
pnpm install --frozen-lockfile
```

## Development

```bash
pnpm start
```

## Build and preview

```bash
pnpm run build
pnpm run serve --no-open
```

After a successful build, open [Chinese](http://localhost:3000/zh/) or [English](http://localhost:3000/en/) to preview the site.

See the [translation guide](.github/CONTRIBUTING.md) to update a translation or request a new language.
