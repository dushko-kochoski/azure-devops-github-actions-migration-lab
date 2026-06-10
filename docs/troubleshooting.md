# Troubleshooting

## `npm ci` fails in CI

Check that `package-lock.json` is committed. `npm ci` is designed for repeatable installs and expects a lockfile.

## Tests pass locally but fail in CI

Check the Node.js version first. This lab uses Node.js 20 in both Azure DevOps and GitHub Actions examples.

Also check for operating system assumptions. CI runs on `ubuntu-latest`, while local development might happen on Windows or macOS.

## Workflow does not start

Check the trigger configuration:

- Azure DevOps uses `trigger`.
- GitHub Actions uses `on`.

Also confirm the branch name is correct. This lab uses `main`.

## Secrets are missing

Do not hardcode secrets in YAML files. In GitHub Actions, add them under repository settings and reference them through the `secrets` context.

This lab does not require secrets, but real deployment pipelines usually do.

## Lint fails

This project keeps linting intentionally simple. The `lint` script runs `node --check` against the app, test, and build files to catch JavaScript syntax errors.

If this were a larger project, I would add ESLint and document the rules.

## Build fails

Run the checks in the same order as CI:

```bash
npm ci
npm run lint
npm test
npm run build
```

This helps identify whether the issue is dependency installation, syntax, tests, or the build script.
