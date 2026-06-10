# Azure DevOps to GitHub Actions Migration Lab

This is a small portfolio repository that demonstrates how a simple Azure DevOps CI pipeline can be migrated to GitHub Actions.

The project uses a tiny Node.js app so the focus stays on CI/CD concepts, workflow structure, scripting, documentation, and basic troubleshooting.

## Why This Exists

I created this lab to practice and explain a common DevOps migration task: taking a straightforward Azure DevOps pipeline and recreating the same behavior in GitHub Actions.

This is not meant to claim production Azure DevOps migration experience. It is a learning project designed to show that I understand the basic moving parts and can document the migration clearly.

## What The App Does

The app exports a small summary of the migration lab:

- the project name
- the CI steps used by both pipelines
- the Azure DevOps pipeline file
- the GitHub Actions workflow file

It also has one automated test and three npm scripts:

- `npm test`
- `npm run lint`
- `npm run build`

## Migration Mapping

| Azure DevOps | GitHub Actions | Notes |
| --- | --- | --- |
| `trigger` | `on` | Defines which branch or pull request events start the pipeline. |
| `pool` / `vmImage` | `runs-on` | Selects the hosted runner image, such as `ubuntu-latest`. |
| task `checkout` | `actions/checkout` | Checks out the repository source code. |
| `NodeTool` / setup-node task | `actions/setup-node` | Installs or selects the Node.js version. |
| `script` steps | `run` steps | Runs shell commands such as `npm ci`, `npm test`, and `npm run build`. |
| variables / secrets | GitHub repository secrets | Stores sensitive values outside the workflow file. |

## How To Run Locally

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Run lint:

```bash
npm run lint
```

Run the build:

```bash
npm run build
```

Run the app directly:

```bash
node src/index.js
```

## Files That Matter

| File | Purpose |
| --- | --- |
| `src/index.js` | Tiny Node.js app used by the test and build script. |
| `test/migration-lab.test.js` | Node built-in test runner test. |
| `scripts/build.js` | Simple build script that writes a JSON file to `dist/`. |
| `azure-pipelines.yml` | Example Azure DevOps CI pipeline. |
| `.github/workflows/ci.yml` | Migrated GitHub Actions workflow. |
| `docs/migration-notes.md` | Notes about the migration approach. |
| `docs/troubleshooting.md` | Common CI troubleshooting checks. |
| `docs/interview-talking-points.md` | Short talking points for a junior DevOps interview. |

## What I Learned

This lab helped me understand that a CI migration is not only copying commands from one YAML file to another. The important part is identifying what each pipeline step is responsible for, then finding the matching concept in the target platform.

I also learned that small details matter in CI. For example, `npm ci` depends on a committed `package-lock.json`, runner images need to be selected clearly, and secrets should not be placed directly in workflow files.

As a junior engineer, I would expect to work with more experienced team members on real migrations, especially for permissions, deployment environments, and production secrets. This lab is a small proof that I can break the process down, test locally, and explain the migration in a clear way.
