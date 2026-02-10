# Copilot Instructions for portfolio-at

## Architecture

Vue 3 + TypeScript SPA simulating an API client (Bruno/Postman-style) to present a CV interactively. French-language UI and content.

**Layout**: `HomePage.vue` composes three feature panels — Sidebar (endpoint list), RequestPanel (top half), ResponsePanel (bottom half). Selection state flows via `$emit` from Sidebar → HomePage → panels. No global store (Pinia/Vuex); state is local refs + props/emits.

**Data flow**: `src/app/data/collections.ts` defines endpoint collections (Profil, Expérience, Projets, etc.) consumed by Sidebar. `src/app/data/response.ts` maps paths to mock JSON responses. `src/app/config/mockData.ts` provides `mockApiRequest()` which simulates latency + 5% random errors.

## Project Structure

```
src/app/
├── features/           # Feature modules — each has main .vue + index.ts barrel
│   ├── Sidebar/        # CollectionGroup.vue, CollectionItem.vue
│   ├── RequestPanel/   # RequestHeader, RequestTabs, ParamsEditor, BodyEditor, HeadersEditor
│   └── ResponsePanel/
├── data/               # Mock data (collections.ts, response.ts)
├── config/             # mockApiRequest function (mockData.ts)
├── shared/             # Shared types (types.ts, skill-levels.types.ts)
├── views/              # Route pages (HomePage.vue)
├── router/             # Vue Router (single "/" route)
└── styles/             # main.css — Tailwind v4 @theme tokens
```

## Path Aliases (vite.config.ts + tsconfig)

- `@/*` → `src/app/*` — e.g. `import { collections } from '@/data/collections'`
- `@features/*` → `src/app/features/*`
- `@shared/*` → `src/app/shared/*`
- `@components/*` → `src/app/components/*`

## Commands

| Task | Command |
|------|---------|
| Dev server (port 3000) | `npm run dev` |
| Build | `npm run build` |
| Lint (Oxlint) | `npm run lint` / `npm run lint:fix` |
| Format (Prettier) | `npm run format` / `npm run format:check` |
| Tests (Vitest) | `npm run test:unit` |
| Full check | `npm run check` |

## Conventions

- **Components**: `PascalCase.vue`. Each feature has a barrel `index.ts` re-exporting the main component.
- **All Vue components use `<script setup lang="ts">`** with Composition API. No Options API.
- **Typed emits/props**: use `defineProps<{}>()` and `defineEmits<{}>()` with TypeScript generics.
- **Styling**: Tailwind v4 utility classes + CSS custom properties from `@theme` block in `main.css`. Dark-only theme. Colors use `var(--color-*)` tokens; HTTP method colors follow: GET=green, POST=yellow, PUT=blue, PATCH=purple, DELETE=red.
- **Inline SVG icons** — no icon library; icons are inline `<svg>` elements.
- **Commits**: Conventional Commits (`feat:`, `fix:`, `refactor:`).

## Adding Features

1. Create `src/app/features/NewFeature/` with `NewFeature.vue` and `index.ts` (barrel export).
2. Sub-components go in `components/` subdirectory within the feature folder.
3. Shared types go in `src/app/shared/types.ts`. Feature-specific types stay in the feature.

## Adding Endpoints

1. Add the `Endpoint` entry to the relevant collection in `src/app/data/collections.ts`.
2. Add the corresponding mock response data keyed by path in `src/app/data/response.ts`.
3. Types: `HttpMethod`, `Endpoint`, `Collection` are defined in `src/app/shared/types.ts`. Skill levels use the `SkillLevels` enum in `src/app/shared/skill-levels.types.ts`.
