# 🧭 Git Guidelines

A unified Git workflow for consistent commit history, changelog generation, release automation, and team collaboration.

---

## ✅ Commit Message Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/) for clarity and automation.

### Format

```

<type>[optional scope]: <short summary>

[optional body]

[optional footer(s)]

````

### Commit Types

| Type       | Purpose                                                                  |
|------------|--------------------------------------------------------------------------|
| `feat`     | ✨ New feature                                                            |
| `fix`      | 🐛 Bug fix                                                                |
| `docs`     | 📝 Documentation changes                                                  |
| `style`    | 💄 Code style (formatting, spaces, semicolons — no logic change)         |
| `refactor` | 🔨 Code refactoring (no bug or feature)                                  |
| `perf`     | 🚀 Performance improvements                                              |
| `test`     | ✅ Tests added or updated                                                 |
| `chore`    | 🔧 Maintenance tasks (deps, config, tooling)                              |
| `build`    | 📦 Changes to build system or dependencies (e.g., Webpack, Docker)        |
| `ci`       | 🤖 Continuous Integration/Deployment changes                             |
| `security` | 🔒 Security patches or changes                                           |
| `revert`   | ⏪ Reverting a previous commit                                            |
| `release`  | 📣 Version tagging or release metadata                                   |

### Examples

```bash
feat(api): add /users endpoint with pagination
fix(login): ensure OTP expires after timeout
docs(readme): add steps for local development
style(ui): align button margins consistently
refactor(queue): extract matcher logic to util module
chore(deps): bump lodash from 4.17.15 to 4.17.21
````

### Footer Examples

```bash
BREAKING CHANGE: agent config format has changed

Closes #456
```

---

## 🌿 Branching Strategy

### Default Branches

* `main` (or `master`): **Production-ready**, stable codebase
* `dev`: Ongoing development, merged from features

### Branch Types

| Branch Type | Naming Convention         | Description                             |
| ----------- | ------------------------- | --------------------------------------- |
| Feature     | `feature/<ticket>-<desc>` | New feature under development           |
| Bugfix      | `bugfix/<ticket>-<desc>`  | Hotfixes or bug patches                 |
| Hotfix      | `hotfix/<ticket>-<desc>`  | Urgent production fixes                 |
| Release     | `release/<version>`       | Prepares a release from `dev` to `main` |
| Chore       | `chore/<desc>`            | Tooling, dependency updates, etc.       |

### Examples

```bash
feature/PROJ-101-user-authentication
bugfix/PROJ-212-login-button-crash
release/v2.5.0
hotfix/PROJ-999-payment-crash
chore/bump-node-version
```

---

## 🔁 Merge Flow

### Feature Workflow

```
feature/* → dev → release/* → main
```

1. Create a feature branch from `dev`
2. Open PR to `dev` (with tests and review)
3. On milestone completion, merge `dev` to `release/*`
4. Run final QA on release branch
5. Merge `release/*` into `main` and tag version
6. Merge `main` back to `dev` to sync

### Hotfix Workflow

```
main → hotfix/* → main → dev
```

* Urgent fix created from `main`
* After patch, merge to both `main` and `dev`

---

## 🧪 Pre-commit Hooks (Optional but Recommended)

Use [`husky`](https://typicode.github.io/husky/) and [`commitlint`](https://github.com/conventional-changelog/commitlint) to enforce commit messages:

```bash
npx husky-init && npm install
npx commitlint --init
```

---

## 🧠 Tips

* Keep commits atomic and focused
* Rebase before merging to keep history clean
* Automate changelogs via `semantic-release` or `standard-version`
* Add ticket IDs for traceability (e.g., `PROJ-123`)

---

