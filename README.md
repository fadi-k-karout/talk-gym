# 🏋️‍♂️ TalkGym

An interactive, voice AI simulation sandbox designed to train customer support teams in handling highly volatility, escalated and dynamic customer scenarios. Built on **LiveKit**, **SvelteKit 2**, and **Svelte 5 (Runes)**, TalkGym allows support engineers to build communication muscle memory by sparring with adversarial AI personas.

---

## ⚡ Tech Stack

- **Frontend Framework:** SvelteKit 2 + Svelte 5 (Runes mode for fine-grained reactivity)
- **Language:** TypeScript
- **Real-Time Voice Infrastructure:** LiveKit WebRTC Core Server & LiveKit Agents framework
- **Styling & UI:** Tailwind CSS v4, `shadcn-svelte`, `tailwind-variants`, `tw-animate-css`, `clsx` / `tailwind-merge`
- **Database & ORM:** PostgreSQL (via `postgres` driver), Drizzle ORM + Drizzle Kit
- **Authentication:** Better Auth (`better-auth`)
- **Icons & Fonts:** Lucide Svelte & Inter Variable (via Fontsource)
- **Tooling & Dev Environments:** Vite, Docker Compose (local DB provision), TypeScript 6, Prettier, ESLint (Flat Config)
- **Testing:** Vitest (Unit) + Playwright (E2E browser testing)
- **Deployment:** Platform-agnostic via `adapter-auto`

---

## 🚀 Getting Started

### 1. Prerequisites

Ensure you have the following installed locally:

- Node.js (v20+ recommended)
- PNPM (v10+ recommended)
- Docker & Docker Compose
- A running LiveKit Server (or LiveKit Cloud API access keys)

### 2. Environment Setup

Clone the repository and setup the environment:

```bash
cp .env.example .env
```

Populate the configuration file with your database strings, Better Auth secrets, and your Google OAuth client id and secret.

### 3. Local Databases & Orchestration

Spin up the PostgreSQL database instance via Docker Compose:

```bash
pnpm db:start
```

### 4. Install Dependencies & Database Migrations

Install the packages and migrate the database using Drizzle:

```bash
pnpm install
pnpm db:migrate
```

### 5. Fire Up the Development Workspace

Start the Vite server to preview the client application locally:

```bash
pnpm dev
```

Your can access the app at `http://localhost:5173`.

---

## 🛠️ Project Scripts

Run the following scripts using `pnpm <script>`:

| Script        | Command                                   | Purpose                                                 |
| :------------ | :---------------------------------------- | :------------------------------------------------------ |
| `dev`         | `vite dev`                                | Start development server                                |
| `build`       | `vite build`                              | Production build compilation                            |
| `preview`     | `vite preview`                            | Preview production build locally                        |
| `prepare`     | `svelte-kit sync`                         | Post-install sync (SvelteKit types generation)          |
| `check`       | `svelte-kit sync && svelte-check`         | Complete type-check project                             |
| `check:watch` | `svelte-kit sync && svelte-check --watch` | Type-check in watch mode                                |
| `lint`        | `prettier --check . && eslint .`          | Lint code files and formatting structures               |
| `format`      | `prettier --write .`                      | Format all source code files                            |
| `test:unit`   | `vitest`                                  | Run unit tests (watch mode)                             |
| `test`        | `vitest --run`                            | Run unit tests once to completion                       |
| `db:start`    | `docker compose up`                       | Start local database environment via Docker             |
| `db:push`     | `drizzle-kit push`                        | Push Drizzle schema directly to the database            |
| `db:generate` | `drizzle-kit generate`                    | Generate Drizzle migrations artifact files              |
| `db:migrate`  | `drizzle-kit migrate`                     | Run compiled Drizzle migrations onto the DB             |
| `db:studio`   | `drizzle-kit studio`                      | Open local Drizzle Studio web GUI browser               |
| `auth:schema` | `better-auth generate`                    | Generate required schema configurations for Better Auth |

---
