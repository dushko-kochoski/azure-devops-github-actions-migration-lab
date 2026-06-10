# Migration Notes

## Scope

This lab migrates a simple CI-only pipeline. It does not include deployment, approvals, environments, release gates, artifacts, or cloud credentials.

The goal is to show the basic conversion from Azure DevOps pipeline syntax to GitHub Actions workflow syntax.

## Source Pipeline

The Azure DevOps example is in `azure-pipelines.yml`.

It does the following:

1. Starts on pushes to `main`.
2. Uses an Ubuntu hosted agent.
3. Checks out the repository.
4. Installs Node.js 20.
5. Runs `npm ci`.
6. Runs `npm run lint`.
7. Runs `npm test`.
8. Runs `npm run build`.

## Migrated Workflow

The GitHub Actions workflow is in `.github/workflows/ci.yml`.

It keeps the same validation order:

1. Check out source code with `actions/checkout`.
2. Configure Node.js with `actions/setup-node`.
3. Install dependencies with `npm ci`.
4. Run lint, tests, and build.

## Practical Migration Steps

1. List every Azure DevOps trigger, task, script, variable, and secret.
2. Identify which steps are platform-specific and which are just shell commands.
3. Move shell commands over first because they usually map directly to `run` steps.
4. Replace platform tasks with maintained GitHub Actions.
5. Store secrets in GitHub repository or environment secrets.
6. Run the workflow on a pull request before relying on it for `main`.

## Notes For A Larger Migration

For a real project, I would also check:

- branch protection rules
- required status checks
- secret names and access scope
- environment approvals
- artifact upload and retention
- deployment permissions
- runner operating system differences
- dependency caching behavior
