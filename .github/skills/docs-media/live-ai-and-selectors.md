# Live-AI, Chat, and Integrated Browser Capture Reference

Load this file when planning or validating live-AI videos (`ai: "live-approved"`), Chat/Plan/Working Set storyboards, or Integrated Browser takes (`video.browserUrl`). Always verify selectors against the pinned VS Code installation (`workbench.desktop.main.js`, `workbench.desktop.main.css`, and `nls.messages.json`) before requesting approval or launching the product.

## Sample workspace prerequisites

* Verify inventory limits before planning (`snapshotSampleFiles`): at most 1,000 audited entries, 50 MiB total audited content, 16 nested directory levels, and no symlinks (including at excluded-directory roots). Large `.git` histories or build directories (such as `src-tauri/target`) can exceed these limits.
* For disposable non-Git samples, add a `.ignore` file listing `node_modules/` and build output so workspace search does not stall scanning dependencies.
* Declare `workspace.allowedChanges` explicitly (up to 10 relative source files; empty array `[]` for read-only takes) and optional `workspace.excludedDirectories` (`node_modules`, `.svelte-kit`, `dist`, `build`). Exclusions skip auditing; they never sandbox or authorize commands.
* Keep `privacy.denyText` specific (token prefixes, private key headers, email domains) so valid code syntax (such as JSDoc `@param`) does not cause false privacy failures. The runner already blocks the OS username and home path automatically.

## Layout and take-splitting patterns (zoom 2)

* **Maximize Chat for long responses, restore for editor work:** Use **Maximize Secondary Side Bar** while running prompts or showing diagrams/plans, then **Restore Secondary Side Bar** before opening code or diffs side by side.
* **Collapse side panels:** Hide Explorer (`Ctrl+B`) and the Chat Sessions sidebar and close stray tabs so code and multi-file diffs remain unclipped.
* **Check `wasLastMaximized` before readiness:** `workbench.auxiliaryBar.wasLastMaximized` persists in the capture profile across runs (even after an aborted take), and the `[ ]` icon looks identical in both states. Verify the visible editor split or button tooltip before confirming readiness.
* **Check for stale `capture.lock` after interrupted runs:** If an earlier capture turn was interrupted before shutdown, inspect `capture.lock` in the capture profile and verify its owner PID is no longer running before clearing the stale lock and relaunching.
* **Split heavy generation from deterministic UI review:** Single live-AI takes have a 120-second hard limit and a 15-second typing-plus-pauses budget (5 seconds max pauses). Split multi-turn flows into single-turn takes reusing the same persistent capture profile, and separate long AI-generation takes from fast UI-review takes (Working Set diffs, inline links, **Keep**) so a late selector mismatch never wastes a 90-second model turn. Multi-file (4+ file) refactors can exceed 120 seconds when the agent re-reads the workspace first; when the final montage only needs `/plan`, Working Set diffs, and browser verification, either keep the live edit tighter (2 to 3 files) or complete the approved implementation cleanly outside a 120-second recording before capturing the fast review and browser takes.
* **Watch out for Assisted permissions with `plan.md` attached:** `plan.md` lives inside the capture profile rather than the sample workspace. With `plan.md` open and attached as active editor context, the **Assisted permissions** reviewer can flag in-workspace file reads or edits as targeting another workspace and open `toolConfirmationCarousel`. Use **Assisted permissions** on read-only `/plan` takes, and switch to **Manual permissions** (or close and detach `plan.md`) on file-editing takes.
* **Avoid blocked prompts under Manual permissions:** In recorded AI turns, state defaults, target files, and explicit constraints ("no clarifying questions", "skip terminal commands") upfront so `video.blockedTargets` does not abort the take. Run tests outside the take or verify live behavior in a separate browser take.
* **Follow a window switch within one take:** To continue a scene in another window of the same run, such as after **Reopen in Container** or **Open in Agents**, add a reviewed `switch-window` step after the action that opens the window, as described in [follow a window switch](../../../DOCS-AGENT-WORKFLOW.md#follow-a-window-switch). Each switch saves a separately validated segment. Compose the segments, and disclose the removed wait.

## Verified VS Code Stable DOM and selector gotchas

Cross-check each item against your pinned build before using it:

| Area | Pitfall in VS Code DOM | Reliable pattern |
|---|---|---|
| Chat input box | `.native-edit-context[role='textbox']` uses `z-index: -10`, so pointer `click` hits an ancestor. | `click` `.interactive-input-part .chat-editor-container .view-lines`; `type` and `key` on `.native-edit-context[role='textbox']`. |
| Session target picker | `.chat-session-target-picker-item` hides once a session has started. | Assert it only on a fresh New Chat in setup `steps`. |
| Model picker tier badge | At zoom 2 in unmaximized Chat width, `.model-picker-config-summary` (for example `High` or `Max`) hides via `display: none`. | Assert the visible model name on `.interactive-input-part .model-picker-split` rather than the hidden tier badge. |
| Mode and permissions | Copilot harness uses a split trigger (`.agent-host-mode-permissions-trigger`). | Assert `.agent-host-mode-button` (`Interactive` / `Plan`) and `.agent-host-permissions-button` (`Manual permissions` / `Assisted permissions`). |
| Resuming a prior chat session | After VS Code restarts between takes, the Chat view can open on a blank **New Chat** instead of the previous session. | In continuation storyboards, assert the visible session title or a prior turn element in setup `steps` (not just role, mode, permissions, and model) before sending a follow-up prompt. |
| Review Plan card vs `blockedTargets` | `.chat-plan-review-container` also carries `.chat-confirmation-widget-container`, and empty wrapper slots (such as `.chat-question-carousel-widget-container`) exist even when inactive. | Exclude `.chat-plan-review-container` and target active inner widgets: `.chat-tool-confirmation-carousel-container:not(.hidden) .chat-tool-confirmation-carousel`, `.chat-question-carousel-container`, `.chat-confirmation-widget-container:not(.chat-plan-review-container) .chat-buttons-container`, `.chat-confirmation-widget-container:not(.chat-plan-review-container) .chat-confirmation-widget-buttons`, `.monaco-dialog-box`. |
| Plan-mode completion | While a **Review Plan** card awaits input, the stop button (`a.action-label.codicon-stop-circle`) stays visible. | Wait for `.chat-plan-review-container:not(.chat-plan-review-used)` (`hidden` then `visible` after submitting feedback) and `.chat-plan-review-review-button`. |
| Plan-mode shutdown | Closing VS Code while a plan review is pending triggers an Exit prompt and dismisses the active card on reopen (while `plan.md` and the session persist). | Warn the human to click **Exit** on shutdown after plan takes; in a later implementation take, switch `.agent-host-mode-button` to **Interactive** and reference `plan.md`. |
| Accessible name != visible text | **Open Full Plan** uses `aria-label="Review <file>"`; Working Set **Keep** uses `aria-label="Keep All Edits"`; split buttons omit their current primary action from the dropdown. | Target `.chat-plan-review-review-button` for **Open Full Plan**, `role: "button", name: "Keep All Edits"` / `"View All Edits"` (`exact: false`) for Working Set actions, and check whether **Implement Plan** is already the primary `.monaco-button` before opening `.monaco-dropdown-button`. |
| Multi-turn inline Chat links | `.interactive-response .chat-inline-anchor-widget:first` can match a scrolled-off link from an earlier turn and time out `click()`. | Use `.interactive-list a:visible:has-text('<file>')` (`first: true`) and assert on the opened editor tab or visible content. |

## Integrated Browser takes

* Set `video.browserUrl` to a canonical loopback HTTP URL (no query, fragment, or credentials), `capture.surface: "editor"` (or `"agents"`), and `"surface": "browser"` on page targets. Add `video.browserCamera: "window"` to keep the VS Code workbench visible around the browser pane.
* Before confirming readiness, the human must explicitly share only the approved page (**Share with Agent**), close any duplicate unshared preview tab, and leave one shared preview visible at least 1280 by 720 native pixels with even dimensions.
* Drive native HTML `<select>` controls with keyboard navigation (`Tab` from an adjacent input plus `ArrowDown`) instead of clicking, so OS-native dropdown popups do not block Playwright.
* Run a real no-AI browser preflight on the pinned build before relying on integrated-browser footage for paid model scenes.
