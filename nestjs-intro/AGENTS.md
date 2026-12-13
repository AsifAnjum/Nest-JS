# AGENTS.md

## Layout and commands

Work from this folder (`nestjs-intro`); the git repo root is one level up (`D:\udemy\nestjs`). This is an ESM app (`"type": "module"`): relative imports must end in `.js` even in TypeScript, and `__dirname`/`require` do not exist (use `import.meta.dirname`).

```bash
npm run start:dev        # watch mode
npm run build            # nest build, rootDir src -> dist/
npm run start:prod       # node dist/main
npm run lint             # oxlint --type-aware, NOT eslint (warnings are pre-existing)
npm run format           # prettier, only src/ and test/
npm test                 # vitest run, include **/*.spec.ts
npx vitest run src/users/users.controller.spec.ts   # one unit file
npm run test:e2e         # vitest with vitest.config.e2e.ts, include **/*.e2e-spec.ts
npm run test:cov
```

Vitest `globals: true`: do not import `describe`/`it`/`expect`. Tests run on Vitest, so mock with `vi.fn()`, not `jest.fn()`.

## Environment and database

- `ConfigModule` loads `.env.${NODE_ENV}` when `NODE_ENV` is set, otherwise `.env`. No npm script sets `NODE_ENV`, so scripts load `.env`; set it first (pwsh: `$env:NODE_ENV='development'`) to use `.env.development`.
- Boot-time Joi validation requires `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_NAME`, and `PROFILE_API_KEY`. Missing values abort startup. `JWT_*` vars are read by auth config but are not validated, so keep them in whichever env file you load.
- Postgres via TypeORM. Each feature registers its entities with `TypeOrmModule.forFeature`; `DATABASE_SYNC`/`DATABASE_AUTOLOAD` are string booleans. Never leave `synchronize` on outside dev.
- `.env*` is gitignored; never commit credentials.

## Architecture conventions

- Feature modules live in `src/<feature>/` with `*.module.ts`, `*.controller.ts`, `*.entity.ts`, `dtos/`, `providers/`; cross-cutting code in `src/common/` (see pagination).
- Business logic goes in provider classes (`src/users/providers/*.provider.ts`); services delegate to them. Follow this split when adding logic.
- `UsersModule` and `AuthModule` are circular and use `forwardRef` plus `type WrapperType<T> = T` on injected constructor params. That alias is an ESM metadata workaround; keep it when editing those injections.
- The global `ValidationPipe` (whitelist, forbidNonWhitelisted, transform, implicit conversion) is configured only in `src/main.ts`. Unit tests that need validation construct their own pipe, as `*.spec.ts` does.
- Swagger is mounted at `/api`; the documented server is `http://localhost:3000`.
- Do not hand-edit generated output: `dist/`, `docs/` (typedoc via `npm run doc:typedoc`), `documentation/` (compodoc via `npm run doc`).

## Testing gotchas

- Baseline is red: `npm test` currently fails 14/15. `src/users/users.controller.spec.ts` does not mock `UsersService`'s dependencies, and `src/posts/dtos/create-post.dto.spec.ts` still passes string `tags`/old `metaOptions` against DTOs that now expect numeric tag IDs. Treat these as pre-existing; fix only when the task asks.
- `test/app.e2e-spec.ts` still expects a `GET /` route that no longer exists, and it boots the full `AppModule`, so it needs a reachable Postgres plus valid env values.

## NestJS references

- Installed versions (Nest 12, TypeORM 1.x) are newer than typical training data; verify behavior against https://docs.nestjs.com/llms.txt rather than guessing.
- Project skills are in `.claude/skills/nestjs*-/SKILL.md` (`nestjs`, `nestjs-feature`, `nestjs-data`, `nestjs-auth`, `nestjs-testing`, `nestjs-production`). Load the matching one before changing that area; refresh with `npx @nestjs/skills add --agent claude`.
- Prefer first-party packages already in `package.json` (`@nestjs/config`, `@nestjs/typeorm`, `@nestjs/swagger`) over adding alternatives.
- NestJS Observe is not installed (no `ObserveModule`), so do not assume production telemetry exists. `npx @nestjs/observe link` wires it in if needed.

## Git

- Commit messages must not include a `Co-authored-by` trailer.
