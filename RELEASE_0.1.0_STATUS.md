# RELEASE_0.1.0_STATUS

**Date**: 2026-05-15
**Released by**: Claude Code agent (Opus 4.7, 1M context)
**Result**: SUCCESS - npm `0.1.0` published with provenance via GitHub Actions.

## Headline

- npm latest: **0.1.0** (was `0.1.0-beta.1` until this release)
- Provenance attestation: **YES** (SLSA v1, signed by sigstore)
- GH Actions run: **completed / success** on first attempt
- GitHub Release: created
- Outstanding: the n8n Creator Portal submission (cannot be done from this agent; requires browser login + screenshots from a running n8n)

## Verified URLs

| Item | URL |
|---|---|
| npm package | <https://www.npmjs.com/package/n8n-nodes-amazonscraperapi> |
| npm v0.1.0 | <https://www.npmjs.com/package/n8n-nodes-amazonscraperapi/v/0.1.0> |
| Tarball | <https://registry.npmjs.org/n8n-nodes-amazonscraperapi/-/n8n-nodes-amazonscraperapi-0.1.0.tgz> |
| Provenance attestation | <https://registry.npmjs.org/-/npm/v1/attestations/n8n-nodes-amazonscraperapi@0.1.0> |
| GH Actions run | <https://github.com/ChocoData-com/n8n-nodes-amazonscraperapi/actions/runs/25921134993> |
| GitHub Release | <https://github.com/ChocoData-com/n8n-nodes-amazonscraperapi/releases/tag/0.1.0> |
| Repo at v0.1.0 commit | <https://github.com/ChocoData-com/n8n-nodes-amazonscraperapi/tree/0.1.0> |

## What the agent did, step by step

1. **Bumped version** `0.1.0-beta.1` -> `0.1.0` via `npm version 0.1.0 --no-git-tag-version`. Only `package.json` changed (no lockfile change needed for a version-only bump).
2. **Set `NPM_TOKEN` repo secret** via the GitHub REST API (`PUT /repos/{owner}/{repo}/actions/secrets/NPM_TOKEN`). Encrypted client-side with `pynacl.SealedBox` using the repo's libsodium public key. Returned 201. The workflow auto-detects this secret and uses it as the npm auth path; OIDC Trusted Publishers is not configured for this package.
3. **Committed + tagged + pushed** as `Mantas Petruskevicius <mantas@amazonscraperapi.com>`:
   - `git commit -m "v0.1.0"` (commit `3aa34fe`)
   - `git tag 0.1.0`
   - `git push origin HEAD:main --tags`
   The remote URL already had the GH token embedded per the factory git-no-prompts memory rule.
4. **Polled the workflow run** (`25921134993`) every 15 seconds. Completed with `success` after ~45 seconds.
5. **Verified npm**: `npm view n8n-nodes-amazonscraperapi version` returned `0.1.0`; `dist-tags.latest` is now `0.1.0`.
6. **Verified provenance**: the `dist.attestations.provenance.predicateType` field on the registry record is `https://slsa.dev/provenance/v1`. The full sigstore bundle is fetchable from the attestations URL above and contains a valid Rekor inclusion proof.
7. **Created the GitHub Release** at tag `0.1.0` with a description summarising operations + install command. The CI workflow does not auto-create a Release; the `n8n-node release` interactive flow does that locally via release-it, but in `GITHUB_ACTIONS=true` mode the CLI only runs lint + build + `npm publish --provenance`.

## Provenance details

```
dist.attestations.url            = https://registry.npmjs.org/-/npm/v1/attestations/n8n-nodes-amazonscraperapi@0.1.0
dist.attestations.predicateType  = https://slsa.dev/provenance/v1
dist.signatures[0].keyid         = SHA256:DhQ8wR5APBvFHLF/+Tc+AYvPOdTpcIDqOhxsBHRwC7U
dist.shasum                      = 738d9016ec6df2448fe63d38a6c5c30db6631890
dist.fileCount                   = 29
dist.unpackedSize                = 126921 bytes
```

The attestation includes a DSSE envelope, a Rekor tlog entry (`logIndex` 1548178693), and a signed entry timestamp. This is the format n8n requires for verified community nodes per the May 1 2026 policy.

## Auth path (NPM_TOKEN vs OIDC)

The workflow supports both:

- **OIDC Trusted Publishers** (Option A in `.github/workflows/publish.yml`): no secret, but requires a one-time UI config at <https://www.npmjs.com/package/n8n-nodes-amazonscraperapi/access> -> Publish access -> Trusted Publishers -> Add publisher (Owner: `ChocoData-com`, Repo: `n8n-nodes-amazonscraperapi`, Workflow: `publish.yml`). Cannot be done from an agent context.
- **NPM_TOKEN secret** (Option B): used for this release. The token is a granular npm access token scoped to publish for `n8n-nodes-amazonscraperapi`.

**Both produce identical provenance attestations** because provenance is signed by GitHub's OIDC token regardless of which path is used for the npm auth itself. The workflow's `permissions: id-token: write` block is what enables provenance, not the auth choice.

Recommendation: switch to OIDC at some point by configuring the trusted publisher in the npm UI and removing `NPM_TOKEN` from the repo. Not blocking the current release.

## Outstanding: Creator Portal submission

The n8n Creator Portal at <https://creators.n8n.io/nodes> requires:

1. **Browser login as `mpetr1`** (the GitHub account that owns the repo). Cannot be automated without a connected Chrome MCP session.
2. **3 screenshots** captured from a running local n8n with the v0.1.0 node installed. Cannot be done without a running n8n instance.
3. **Form submission** with the field-by-field answers already prepared in [`CREATOR_PORTAL_SUBMISSION.md`](./CREATOR_PORTAL_SUBMISSION.md).

### Resume steps when ready

```bash
# 1. Run n8n locally
npx n8n

# 2. In another shell, install the node into n8n's local data dir
mkdir -p ~/.n8n/nodes && cd ~/.n8n/nodes
npm install n8n-nodes-amazonscraperapi   # now installs 0.1.0 with provenance

# 3. Restart n8n (Ctrl+C the running process, run `npx n8n` again)

# 4. Open http://localhost:5678
#    - Create a credential of type "Amazon Scraper API" with your API key
#    - Build a tiny test workflow using Product -> Get with ASIN B09HN3Q81F

# 5. Capture the 3 screenshots:
#    screenshot-1-palette.png   - right-side palette with "Amazon Scraper API" tile when searching "Amazon"
#    screenshot-2-config.png    - operation parameter panel for Product -> Get filled in (ASIN B09HN3Q81F, marketplace US, Simplify on)
#    screenshot-3-output.png    - right-hand Output tab after a successful run, showing structured JSON
#    Each <= 1920x1080 PNG, <= 5 MB

# 6. Go to https://creators.n8n.io/nodes
#    - Sign in with the mpetr1 GitHub account
#    - Click "Submit a node"
#    - Paste the answers from CREATOR_PORTAL_SUBMISSION.md (verbatim)
#    - Upload the 3 screenshots
#    - Submit
```

Approval timeline per n8n docs: **1-3 weeks** for initial review, median ~11 business days to "verified" badge. Notifications go to `info@amazonscraperapi.com` (the address attached to the submitting GitHub account).

## Workflow templates (separate, optional submission after node verification)

Three importable JSON templates already prepared in [`WORKFLOW_TEMPLATES.md`](./WORKFLOW_TEMPLATES.md):

1. Track Amazon prices -> Google Sheets + Slack alerts
2. Daily competitor price monitor -> Notion
3. Amazon stock alert -> Telegram

Submit via the **Workflows** tab on the creator portal after the node itself is verified.
