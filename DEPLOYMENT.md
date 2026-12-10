# Deployment safety and rollback

## Current hosting model
The public site is hosted by GitHub Pages from the repository's production branch. GitHub Pages publishes changes from that source branch automatically. The CI workflow adds a temporary, isolated staging web server inside GitHub Actions for every pull request; it serves the proposed files and runs Chromium checks before merge. It is not a permanent public staging hostname.

## Required merge gate
In GitHub, open Settings → Branches → Add branch protection rule for `main`:
- Require a pull request before merging.
- Require status checks to pass before merging.
- Select `staging-quality-gate` (the Actions job check).
- Require the branch to be up to date before merging.
- Do not allow bypassing the above settings for routine changes.

Until this rule is enabled, a maintainer can still merge or push code without waiting for CI. The workflow alone cannot enforce branch protection.

## Rollback
Every production change is a Git commit. To roll back a bad deployment, use GitHub's Revert action on the offending commit (preferred; it creates a new, auditable commit), then merge the revert through the same checks. Avoid force-pushing `main`. Record the last known-good production commit SHA in the release notes or deployment log before each release.

## Caching
The workflow caches npm packages between runs. The public site also uses versioned CSS/JS URLs; increment the query-string version when changing an asset so browsers do not keep stale files. GitHub Pages provides static asset delivery; no custom CDN cache policy is configured here.

## Monitoring
The scheduled workflow checks the live homepage and critical asset HTTP status every six hours, records response time in the Actions summary, and fails if the homepage takes longer than five seconds. This is an availability/response-time smoke check, not a real-user monitoring (RUM) service or a high-volume load test. It does not measure Core Web Vitals from visitors or Supabase latency.

## Production deployment
The current GitHub Pages branch-source configuration publishes from `main`. The required branch-protection rule above is therefore the control that prevents an untested pull request from being merged to production. To make deployment itself an Actions-controlled step, change Pages' Build and deployment source to GitHub Actions and add a post-test Pages deployment job; do this only after verifying the repository's Pages settings and permissions.
