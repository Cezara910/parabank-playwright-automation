## 9 December
- test.describe, test.step, test.info, POM (import, export),
- Partial<T> = {} plus ?? gives you defaults that the caller can override.

## 25–27 December
- Data factory: moved data generation into `createUser(overrides)` in `test-data/UserFactory.ts`; `registerNewUser` now only fills the form. Anything not `export`ed is private to its file.
- Imports use relative file paths (`../test-data/UserFactory`), not package names like Java. `import { createUser, type User }` for type-only imports.
- Alternatives for defaults: spread `{ ...defaults, ...overrides }` (careful: explicit `undefined` overwrites) and parameter destructuring with defaults.
- `?` vs `??`: `a ?? b` = default value; `cond ? a : b` = ternary, always needs `:`.
- Intersection types: `Partial<User> & { repeatedPassword?: string }` = User fields AND an extra form-only field (like `interface B extends A` in Java). Kept `repeatedPassword` out of `User` because it's a form concern, not user data.
- Parametrized tests: typed array `NegativeCase[]` + `for...of` loop with `test()` inside; each case needs a unique title. Typing the table catches typos like `fristName`.
- Store only the override in the table and create data inside the test, so each run/retry gets fresh data.
- Debugging: `test-results/*/error-context.md` has a page snapshot of the failure. `console.log` in tests runs in Node, shows in the HTML report's stdout or with `--reporter=list`, not in browser DevTools.
- Found a ParaBank bug: usernames over 20 characters fail with "This username already exists." instead of a length error.
- Ran ParaBank locally with Docker (`docker run -d -p 8080:8080 --name parabank parasoft/parabank`) so tests don't depend on the shared public demo.
- Git: `.gitignore` only affects untracked files (use `git rm --cached`); `git reset --soft` + `git commit --amend` to clean history before pushing.