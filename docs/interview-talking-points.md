# Interview Talking Points

## Short Project Summary

This is a small CI migration lab. It compares a simple Azure DevOps pipeline with an equivalent GitHub Actions workflow for a tiny Node.js app.

## What I Would Say

I built this to practice reading one CI system and recreating the same behavior in another. The app is intentionally small, so the focus is on the pipeline migration rather than application complexity.

## Key Concepts I Can Explain

- How Azure DevOps `trigger` maps to GitHub Actions `on`.
- How Azure DevOps hosted agents map to GitHub Actions runners.
- How Azure DevOps tasks such as checkout and Node setup map to reusable GitHub Actions.
- Why script steps usually migrate cleanly as `run` steps.
- Why `npm ci` is better than `npm install` in CI when a lockfile is committed.
- Why secrets should be moved to GitHub repository or environment secrets.

## Good Questions To Ask A Team

- Are deployments included in the migration, or only CI validation?
- Which branch policies and required checks need to be preserved?
- Which pipeline variables are safe configuration values, and which ones are secrets?
- Are there self-hosted agents or special tools installed on current Azure DevOps agents?
- Do any workflows need approval gates or protected environments?

## Honest Junior-Level Positioning

I would explain that this is a learning lab, not a claim of leading a production migration. It shows that I can understand the basic CI/CD concepts, write a clean workflow, run local checks, and document the decisions clearly.
