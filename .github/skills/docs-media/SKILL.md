---
name: docs-media
description: 'Create or refresh documentation screenshot and video candidates with reviewed storyboards and the attended capture runner. Requires human visual approval of the exact asset before documentation use.'
user-invocable: false
argument-hint: 'An article, existing media asset, or storyboard path.'
---

# Capture documentation media

Use the tested scripts under `build/media/` to produce private media candidates. This skill describes the procedure; it does not implement a separate driver or orchestration system. For assertion-only checks without media, use [docs-replay](../docs-replay/SKILL.md).

## Read-only media assessment (stop here when reviewing)

When asked to assess existing media (or invoked by `doc-writer` / `docs-review`), stop after assessment without launching the product, capturing candidates, or requiring approval records:

* Read the nearby article steps and inspect the actual referenced images for task fit, legibility, framing, annotations, privacy, and alt text.
* Inspect video playback with an available viewer for visible actions, sequence, pacing, legibility, and title (metadata or isolated frames are not full review).
* Distinguish observed issues from product-UI uncertainty; mark missing assets or unplayable videos as not reviewed.
* Return grouped keep/update/replace recommendations with article locations and reasons, then return to the coordinating skill.

## Guardrails and approval gates

* **Attended only:** Keep the capture window visible with a human present. Never schedule captures, test lock/sleep states, or change desktop power settings.
* **Real, trusted inputs:** Use real product UI with synthetic data or an approved sample workspace and a trusted checkout of the runner. Never fabricate outcomes, bypass warnings/permissions/auth, or execute unreviewed storyboards.
* **Private until approved:** Store raw captures, profiles, recipes, and prepared candidates outside the repository. Automated scans or motion checks never substitute for human visual review.
* **Bounded execution:** Do not install packages/binaries, retry failed runs automatically, or commit/push/publish without explicit authorization.

Four separate human approvals are required in sequence:

| Gate | What the human approves | Never conflate with |
|---|---|---|
| 1. Capture proposal | Purpose, placement, action sequence, product channel/workspace, and (for live AI) model/charges, tools, and `allowedChanges`. Ask again only when the scenario or scope changes, not for internal selector/timing fixes on an approved scenario. | Readiness or visual approval |
| 2. Attended readiness | Signing in, Workspace Trust, native dialogs, browser sharing, or prepared-session setup. Once confirmed for a dedicated `--capture-profile`, reuse readiness (`--reuse-readiness`) on subsequent runs for that same trusted workspace/channel/environment and handle all UI prep in the storyboard. | Asset approval |
| 3. Exact-asset visual review | Full image or full video playback bound to exact bytes (`media.js review` + `verify` returning `"approval": "approved"`). | Repo writes |
| 4. Repository write | Copying exact approved bytes under a new `yyyymmddseq` filename, updating Markdown references, and updating `build/media/recipes/` (if single-capture registered). | Commit / push / PR |

## Choose the capture mode and references

Load the sibling reference files only when needed:

| Mode | Required flags / storyboard settings | Reference |
|---|---|---|
| Ordinary screenshot / video (`ai: none`) | `--storyboard <file>` (add `--video --ffmpeg <pw-ffmpeg>` for video; `fixture.openFolder: true` or `--workspace` + `--capture-profile`) | [Storyboard guide](../../../DOCS-AGENT-WORKFLOW.md#create-an-attended-storyboard) |
| Prepared agent session screenshot | `workspace.environment: "sample"`, `capture.mode: "prepared-session"`, `capture.surface: "editor"\|"agents"`, observation-only `steps`, `--prepared-session --wait-for-ready` | [Prepared sessions](../../../DOCS-AGENT-WORKFLOW.md#capture-prepared-agent-sessions) |
| Live-AI video (`ai: live-approved`) | `capture.mode: "live-ai"`, `workspace.environment: "sample"`, `allowedChanges`, `blockedTargets`, `maxDurationSeconds` (<= 120), `--live-ai <sha256> --video --ffmpeg <pw-ffmpeg> --wait-for-ready` (add `--validation-ffmpeg <full-ffmpeg>` if > 30s) | [live-ai-and-selectors.md](live-ai-and-selectors.md) |
| Integrated Browser video | Live-approved storyboard + `video.browserUrl`, `surface: "browser"` targets, optional `video.browserCamera: "window"` | [live-ai-and-selectors.md](live-ai-and-selectors.md) |
| First-commit Git walkthrough | `capture.mode: "git-demo"`, `gitDemo`, `ai: "none"`, `--git-demo <sha256> --rehearse --wait-for-ready` first, then `--video --ffmpeg` (+ `--validation-ffmpeg` if > 30s) | [Git demo mode](../../../DOCS-AGENT-WORKFLOW.md#record-a-first-commit-git-walkthrough) |
| Polished montage (<60s MP4) | `build/media/media.js compose` with `annotationStyle: "blue"`, `emphasis`, style-frame proof, independent review | [polished-composition.md](polished-composition.md) |

## Procedure

1. **Scope the asset and verify scenario realism.** Read the target article and existing media. Before drafting a video storyboard, check whether the article's workflow reflects realistic developer usage (default modes, clicking inline Chat links, real rendered output). If the guide itself is artificial or outdated, coordinate a `doc-writer` update first so you do not record twice. For existing assets, run `node .\build\media\media-recipes.js find --asset '<repo-relative-asset>'` and record the original hash (an unmapped result is explicit, not permission to guess). Present one concise capture proposal covering purpose, placement, sequence/duration, prerequisites, and any planned `build/media/recipes/<id>.json` writes. Keep existing assets when a replacement would lose value.

2. **Pin channel, build, and workspace.** Match the article's public channel (Stable for Stable docs; Insiders only when appropriate). Confirm the installed VS Code executable and full commit from `product.json` / **Help > About**. Use a dedicated capture profile (`--capture-profile`), never a personal profile. For live-AI samples, verify sample inventory limits and `.ignore` rules per [live-ai-and-selectors.md](live-ai-and-selectors.md).

3. **Draft a source-verified version 2 storyboard.** Follow [storyboard.schema.json](../../../build/schemas/storyboard.schema.json):
   * Baseline: Windows, Dark Modern, 1920 by 1080, 100% display scale, default fonts, `zoomLevel: 2` (`zoomLevel: 1.5` only with `wideContent: true`).
   * Prefer semantic `role` + `name` targets; use CSS only when no semantic target exists.
   * **Cross-check every target, accessible name, tooltip, keybinding, and `blockedTargets` guard against the pinned VS Code bundle** (`workbench.desktop.main.js`, `workbench.desktop.main.css`, `nls.messages.json`) before asking for approval. Do not discover UI dynamically during recording. Load [live-ai-and-selectors.md](live-ai-and-selectors.md) for Chat, Plan, Working Set, and Browser gotchas.
   * Add observable outcome assertions (`assert` or `expectTextCycle`). Keep typing and navigation visible and pauses short. For screenshot highlights, use named targets in `capture.highlights` (red, 2px default, 3px max).

4. **Validate passively and verify tools.**

   ```powershell
   node .\build\media\storyboard.js '<storyboard.json>'
   ```

   Fix all validation errors before asking for launch approval. For video, confirm the matching Playwright FFmpeg revision from `node_modules/playwright-core/browsers.json` (and full `ffmpeg`/`ffprobe` paths when takes exceed 30s or converting/composing MP4). If a tool is missing, ask for an approved installation route.

5. **Run attended capture after approval.** Use `build/media/capture.js` (never an inline replacement script) with an existing private `--output` directory:

   ```powershell
   node .\build\media\capture.js --storyboard '<storyboard.json>' --executable '<Code.exe>' --revision '<full-commit>' --output '<private-dir>' --wait-for-ready
   ```

   Add the mode-specific flags from the table above. When a dedicated `--capture-profile` has already had Workspace Trust (and any needed sign-in) confirmed for the same workspace, channel, and environment, pass `--reuse-readiness` (paired with `--wait-for-ready` as fallback if unconfirmed) so the human is not prompted again for repeated prep work, and perform all non-security UI prep inside the storyboard. Only pause for human readiness confirmation (`readiness-request.json` -> `--confirm-ready` / `--cancel-ready`) when Workspace Trust, sign-in, native dialogs, or prepared-session setup is actually needed. Keep the process attached and bounded.

6. **Inspect raw results.** Read `capture.json`, check status, file hashes, privacy scan, workspace diff scope, and cleanup (`lockRetained: false`), and inspect actual pixels/frames (including `-highlighted.png` when configured). Keep failed partial recordings private and report the failure explicitly without auto-retrying.

7. **Prepare or compose the private candidate.**
   * **Single asset:** Use `build/media/media.js prepare` (or `build/media/media-recipes.js prepare` for registered outputs) with exact source and capture manifest hashes into a new private `media-<id>` directory. For timed MP4 rectangles (2px red, source pixels, 25 fps `startFrame` inclusive / `endFrame` exclusive), follow [timed callouts](../../../DOCS-AGENT-WORKFLOW.md#add-timed-video-callouts). Never run in-place `optimize-*.sh` scripts on candidates.
   * **Polished multi-take montage (<60s):** Follow [polished-composition.md](polished-composition.md) using `build/media/media.js compose`.

8. **Obtain and verify exact-asset approval.** Present the final private asset path, SHA-256, `media.json` hash, and any style-frame proofs so the human can review the full image or entire video. Relay only their explicit decision via `build/media/media.js review`, then run `build/media/media.js verify` and confirm `"approval": "approved"`. Every new preparation or re-render needs fresh approval.

9. **Apply only authorized repository writes.** Never overwrite published media in place; use a new `yyyymmddseq` filename, preserve raw/prepared candidates outside the repo, and follow Git LFS conventions.
   * **Registered refresh:** Run `build/media/media-recipes.js plan` with the original `--asset-sha256` from the approved proposal, show the plan hash and affected files, and run `apply --plan ... --plan-sha256 ... --confirm-apply` only after explicit write approval.
   * **New asset:** Copy exact verified bytes, insert the approved Markdown reference, and (for single-capture recipes) register the path in the output's `assets` list in one bounded update.
   * Validate with `node .\build\media\media-recipes.js check`, `npm run check-lfs`, and scoped link/claim checks (`check-claims.js --links`). Return links to all provenance artifacts and changed files. Do not commit, push, or open a PR unless separately authorized.
