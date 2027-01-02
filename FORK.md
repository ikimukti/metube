# About this fork

`ikimukti/metube` is a fork of [alexta69/metube](https://github.com/alexta69/metube),
kept for self-hosting and local auditing. It is not the upstream project.

- **Upstream** is where MeTube is developed: releases, Docker images
  (`ghcr.io/alexta69/metube`, `alexta69/metube` on Docker Hub), the wiki, and
  Discussions all live there. The README's quick start pulls the upstream
  image, not an image built from this fork.
- **This fork** tracks upstream `master`. Local changes are limited to fork
  housekeeping (this file, issue/PR templates, `.gitignore` additions) unless
  a commit here says otherwise.
- **Issues here** are for this fork's own housekeeping and audit findings.
  Bugs in MeTube itself belong in the
  [upstream issue tracker](https://github.com/alexta69/metube/issues), and
  download/site-support problems belong in
  [yt-dlp](https://github.com/yt-dlp/yt-dlp/issues).
- **Security reports** about MeTube go through upstream's private reporting
  (see [SECURITY.md](SECURITY.md)); do not open a public issue for them here.
- **License:** AGPL-3.0, same as upstream (see [LICENSE](LICENSE)).

## Upstream sync

Sync deliberately, not automatically:

1. `git remote add upstream https://github.com/alexta69/metube.git` (once),
   then `git fetch upstream` and merge `upstream/master` into `master`.
   Merge (not rebase) keeps the fork's housekeeping commits visible.
2. Preserve these fork-local files through the merge — they are the fork's
   whole divergence: `FORK.md`, `.woodpecker.yaml`, `.github/dependabot.yml`
   (no `github-actions` ecosystem; Actions is disabled here),
   `.github/CODEOWNERS`, `.github/ISSUE_TEMPLATE/audit.yml`, the fork CI
   note in `AGENTS.md` (Woodpecker, not Actions),
   `.github/PULL_REQUEST_TEMPLATE.md`, the fork banner at the top of
   `README.md`, the secret/runtime entries in `.gitignore`/`.dockerignore`,
   and the pnpm pin + `--frozen-lockfile` in the `Dockerfile` builder stage.
3. After merging, verify before pushing: `git diff upstream/master --stat`
   shows only the files above, the README banner is still present, and the
   Woodpecker pipeline for the merge commit goes green on ci.dijoki.in.
4. Upstream's release/update workflows (`.github/workflows/`) stay in the
   tree for syncing but must not run here: GitHub Actions stays disabled on
   this fork, and no Docker Hub/GHCR publishing secrets are configured.

- `metube.ai` / `screenshot.gif` are upstream branding assets kept
  for sync fidelity; the fork does not regenerate them.
