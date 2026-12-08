# Polished Video Composition Reference

Load this file when assembling reviewed real recordings into a silent 1920 by 1080, 25 fps H.264 MP4 under 60 seconds with `build/media/media.js compose`. Full schema details live in [video composition](../../../DOCS-AGENT-WORKFLOW.md#compose-a-polished-ui-video).

## Composition workflow

1. **Measure real frames and pixels, never guess.**
   * Extract probe frames from every raw `.webm` to pick exact trim points (skip the initial ~1.1s Playwright chapter overlay, trim into settled responses, and ensure rich content such as Mermaid diagrams or multi-file diffs is fully rendered).
   * Overlay a coordinate grid (for example `drawgrid=w=160:h=90` on a 2x2 contact sheet) or scan primary UI button pixels directly in the extracted source frames to get exact `1920x1080` coordinates before writing the recipe.
   * Bind every emphasis `endFrame` strictly before the next layout-changing action frame (compute `Math.floor(elapsedMs / 40)` from `capture.json` `video.actions` for clicks like Maximize, Restore, Keep, or Clear filters, and subtract the segment's `startElapsedMs` from `elapsedMs` after a window switch) so highlights never linger after their target controls move or disappear. When the pre-action window is short, trim the label to 4 or 5 words so `textDuration` fits before the click.
   * Account for the 16-pixel outer glow around `emphasis` regions and the bottom status bar so labels never overlap highlighted regions or clip text.
2. **Apply `annotationStyle: "blue"` and `emphasis` constraints.**
   * Supply absolute paths and exact SHA-256 hashes for `font`, `boldFont`, every clip `input`, and every `capture.json` manifest. Failed captures cannot be inputs.
   * Use `transitionFrames` of `0`, `4` (160 ms dissolve), or `8` (320 ms dissolve), and match camera scale/position across joins in the same UI.
   * To mark a switch between windows, add a per-clip blur `transition` with a centered `title` to the first clip of the new window. Its `frames` plus `holdFrames` must cover the title's reading time.
   * Do not combine `emphasis` with `caption`, `callouts`, or `focus` in the same clip.
   * Respect the reading-time minimum after dissolve clamping (`Math.max(25, Math.ceil(words * 7.5 + 10))` frames; blue style suppresses annotations during the first/last `transitionFrames` of joined clips).
   * Disclose every shortened wait (initial model generation, plan-revision waits, and implementation gaps between takes).
   * Avoid numbering emphasis labels in ways that clash with the target article's H2 step numbers.
3. **Render a style-frame proof, then audit every beat.**
   * Show a style-frame proof from real footage before the full render.
   * Run the composition command into a private directory outside the repository:

     ```powershell
     node .\build\media\media.js compose --recipe '<private-composition.json>' --output '<existing-private-parent>' --ffmpeg '<full-ffmpeg.exe>' --ffprobe '<full-ffprobe.exe>'
     ```

   * Extract stills at the midpoint of every annotated beat, plus boundary stills just before and after layout-changing clicks or dismiss actions, and run a fresh independent review (for example via a `rubber-duck` subagent) checking:
     * Alignment, legibility, zero overlap/clipping, readable margins on every emphasis region and label, and no annotation lingering after its highlighted control moves or disappears.
     * No failed tool calls, unexpected dialogs, or privacy leaks.
     * Public-availability check on any auto-routed model text (for example, Copilot Fusion routing lines naming an internal or unreleased model codename).
     * Alignment with the target article's workflow and headings, and total duration strictly under 60 seconds (`< 1500` frames).
4. **Record exact-asset approval before any repo write.**
   * Present the private `prepared.mp4` path, output SHA-256, `media.json` manifest path and SHA-256, and style-frame proofs so the human can review full playback.
   * Relay only the human's explicit decision:

     ```powershell
     node .\build\media\media.js review --manifest '<media.json>' --manifest-sha256 '<manifest-sha256>' --sha256 '<asset-sha256>' --decision approved|rejected --reviewer '<human>' --evidence '<explicit-decision>' --confirm-reviewed --ffmpeg '<full-ffmpeg.exe>' --ffprobe '<full-ffprobe.exe>'
     node .\build\media\media.js verify --manifest '<media.json>' --ffmpeg '<full-ffmpeg.exe>' --ffprobe '<full-ffprobe.exe>'
     ```

   * Verify `"approval": "approved"` in the output, not just exit code 0.
   * Keep composition recipes, raw captures, profiles, and manifests private outside the repository. Do not map a multi-take montage to a single-capture entry in `build/media/recipes/`.
