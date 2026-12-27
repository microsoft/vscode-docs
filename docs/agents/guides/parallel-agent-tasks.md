---
ContentId: d2159d8c-be90-421f-91a3-3af033e9ddbf
DateApproved: 12/15/2026
MetaDescription: Run parallel agent tasks in {% data variables.product.prodname_vscode_shortname %} on the same project or across repositories using worktrees and sessions.
Keywords:
- ai
- agents
- parallel tasks
- worktrees
- agents window
- chat view
- multi-project
---
# Work on tasks in parallel with agents

Developers work in parallel in different ways. Sometimes you want an agent to fix a bug in the same repository while you build a feature, and sometimes you are juggling tasks across a backend API and a frontend app. Each situation calls for a different interface and file-isolation strategy.

In this guide, you choose the right parallel workflow for your situation, then walk through two common patterns: running independent tasks in the same project and coordinating sessions across different projects. You can apply these steps to your own repositories.

## Prerequisites

**Project:** One or more local Git repositories with tests. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.agents_window %} or {% data variables.copilot.chat_view %}.

* {% data variables.product.prodname_vscode %} with [AI features set up](/docs/setup/copilot.md).
* Local Git repositories with at least one commit and working test commands.
* Experience completing a single agent task. If you are new to agents, start with the [agents quickstart](/docs/agents/quickstart.md).
* For worktrees in the editor window, {% data variables.product.prodname_vscode_shortname %} Insiders with [editor worktree support](/docs/agents/run/chat-view.md#work-in-separate-worktrees) `feature(editor-worktrees)` enabled.

## Choose your parallel workflow

Before starting parallel tasks, decide whether the work happens in one repository or across multiple repositories, and whether you plan to edit code hands-on while agents run.

| Situation | Best interface | File isolation | Typical outcome |
|---|---|---|---|
| Coding hands-on while an agent handles a side task in the same repo | Editor and [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) | **New Worktree** `feature(editor-worktrees)` if both edit files; same folder if the agent is read-only | Review in Source Control, then commit or open a pull request |
| Delegating multiple independent tasks in the same repo (for example, a bug fix and a feature) | [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md), or [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) using its **Sessions** list | **New Worktree** per session | Open separate pull requests, or merge into a shared branch |
| Juggling independent tasks across different repositories | [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) | Separate repositories (optionally **New Worktree** to keep each main checkout clean) | Review and ship per repository |
| Coordinating a change that spans two repositories (for example, API and web client) | [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) | [Multi-folder session or saved workspace](/docs/agents/run/agents-window.md#work-across-multiple-folders-and-workspaces) `feature(agents-window-workspaces)` | Review diffs per repository and coordinate pull requests |

Separate chats do not automatically isolate files. Two conversations using the same folder can overwrite each other's edits. For related questions or exploratory side-tasks on the same change, stay in one folder or use nested sessions. For concurrent code changes in the same repository, use a separate Git worktree for each task.

For isolation details, ignored-file copying, and worktree requirements, see [Work with agents in worktrees](/docs/agents/run/worktrees.md).

## Work in parallel on the same project

This pattern fits when you have two independent changes in one repository that touch different files and can be tested on their own.

Consider a Node.js task-tracker API (`team-tasks-api`) with two sprint items:

* **Bug fix:** Filtering by `dueBefore` excludes tasks due on that exact date (`<` instead of `<=`), isolated to `src/filters.js` and `test/filters.test.js`.
* **Feature:** Add a `GET /tasks/export?format=csv` endpoint, isolated to a new export helper, its route in `src/server.js`, and new export tests.

Before starting, make sure both tasks are genuinely independent. If two tasks both require a new shared schema or API response shape, complete that shared change first and commit it so both worktrees start from the same baseline.

### Option A: Delegate both tasks in the {% data variables.copilot.agents_window %}

Use the {% data variables.copilot.agents_window %} when you want to delegate multiple tasks, monitor them side by side, and review diffs without switching your main editor workspace.

1. Commit any baseline changes in your repository so each new worktree starts from a clean, tested commit.

1. Open the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md#open-the-agents-window) and select **New Session**.

1. Select **This Computer** and your repository folder, then choose **New Worktree** and select the base branch (for example, `main`).

1. Enter a clear, scoped prompt for the bug fix and press `kbstyle(Alt+Enter)` to start the session in the background while keeping focus in the composer:

    ```prompt
    Fix the dueBefore date filter in src/filters.js so tasks due on the exact
    dueBefore date are included (inclusive comparison). Add a regression test
    in test/filters.test.js and run npm test. Keep changes scoped to filtering
    and do not modify server routes.
    ```

1. In the same composer, confirm **New Worktree** and the same base branch are selected, then submit the second task:

    ```prompt
    Add a GET /tasks/export?format=csv endpoint that exports filtered tasks as
    CSV with columns id,title,assignee,status,priority,dueDate. Put CSV
    formatting in a separate helper module, add unit and HTTP tests, and run
    npm test. Do not change existing filtering logic in src/filters.js.
    ```

1. Monitor both sessions in the sessions list, or drag one session beside the other to compare progress side by side.

![Screenshot of the Agents window showing two parallel worktree sessions for team-tasks-api open side by side in split view.](../images/parallel-agent-tasks/same-project-worktrees-2026121401.png)

### Option B: Work in the editor and {% data variables.copilot.chat_view %}

Use the main editor window and [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) when you prefer to stay in your editor alongside your debugger, terminals, and extensions. You can edit one task hands-on while an agent runs another in the background, or delegate multiple independent tasks for the same repository and switch between them from the **Sessions** list.

1. Open your repository in {% data variables.product.prodname_vscode_shortname %}.

1. In the {% data variables.copilot.chat_view %}, select **New Chat** (`+`), choose **New Worktree** `feature(editor-worktrees)` before sending your first prompt, and submit your first delegated task (for example, the `dueBefore` bug fix prompt above).

1. To run a second delegated task in parallel, return to your original folder with **Folder Location**, select **New Chat** (`+`), choose **New Worktree** again, and submit the second task (for example, the CSV export prompt). Or keep your primary folder open to code hands-on while the first session runs.

1. Use the **Sessions** list at the top or side of the {% data variables.copilot.chat_view %} to monitor progress and switch back and forth between tasks. Selecting a session switches the editor's **Folder Location** to that session's worktree so you can inspect its files, run tests, and review its Source Control diffs directly.

> [!NOTE]
> Switching sessions in the editor changes the active folder location, but existing integrated terminals keep their original working directories. Open a new terminal or check the working directory before running commands. For more details, see [switch between your folder and worktrees](/docs/agents/run/chat-view.md#switch-between-your-folder-and-worktrees) and [customize the sessions list layout](/docs/agents/run/chat-view.md#sessions-list-layout).

### Review and ship the changes

A completed response is a handoff for review, not proof that the change is ready. Review each worktree independently before integrating:

1. Inspect the full diff for each task. In the {% data variables.copilot.agents_window %}, open **Changes** and select the **Branch** changeset. In the editor, switch to the task's worktree and inspect Source Control.
1. Check that each task stayed within its intended files and that tests assert the expected behavior.
1. Run the project's tests in each worktree's terminal (**Terminal** in the {% data variables.copilot.agents_window %} activity bar, or a new integrated terminal in the editor).
1. Commit the reviewed changes on each worktree branch.

Choose how to finish based on how the two tasks relate:

* **Ship separate pull requests (most common for independent tasks):** Publish or open a pull request from each worktree branch. Independent bug fixes and features are easier to review, test in CI, and revert when they ship separately.
* **Combine onto one branch (when both tasks belong to one change):** Check out your target branch in the primary workspace and merge one worktree branch at a time using **Merge Changes** in the {% data variables.copilot.agents_window %} or `git merge --no-ff <session-branch>` in the editor terminal. After both merges complete, rerun the full test suite on the combined branch. Passing tests in isolated worktrees do not guarantee the combined branch works.

If a merge reports conflicts, resolve them in the primary workspace without discarding either task's requirements, complete the merge, and retest before merging the second branch. See [resolve merge conflicts](/docs/sourcecontrol/merge-conflicts.md) for details.

## Work in parallel across different projects

Many parallel workflows span separate repositories rather than one codebase. For example, while an agent fixes the `dueBefore` bug in `team-tasks-api`, you might delegate a UI improvement in a separate frontend repository (`team-tasks-web`):

* **API repository (`team-tasks-api`):** Fix the inclusive `dueBefore` date filter and add regression tests.
* **Web repository (`team-tasks-web`):** Add a `/` keyboard shortcut to focus the task search input (ignoring keypresses while typing in an input) and add an `aria-live="polite"` status update for the empty state.

Use the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) for cross-project work. The {% data variables.copilot.chat_view %} only shows sessions for the current editor workspace, so juggling multiple repositories there requires switching between separate editor windows.

### Start and organize cross-project sessions

1. Open the {% data variables.copilot.agents_window %} and start a session in `team-tasks-api` with the date-filter prompt. Use **Branch** if the repository's working tree is dedicated to this task, or **New Worktree** to keep your main checkout untouched.

1. Select **New Session**, switch the workspace picker to `team-tasks-web`, and submit the frontend task:

    ```prompt
    Add a "/" keyboard shortcut in src/app.js that focuses the #task-search
    input when focus is not already inside an input or textarea. Add
    aria-live="polite" to the empty-state message in index.html, extract the
    shortcut guard into src/search.js with unit tests in test/search.test.js,
    and run npm test.
    ```

1. Organize the sessions list so you can track both projects without losing context:

    * **Group by workspace:** Select **Filter Sessions** > **Grouping** > **Workspace** to see sessions under each repository.
    * **Group by initiative:** Right-click a session and select **Create Group** to keep related cross-repo sessions together (for example, `Sprint 12`).
    * **Triage with Inbox mode:** Turn on [Inbox mode](/docs/agents/run/sessions/organize-sessions.md#triage-sessions-with-inbox-mode) `feature(sessions-list-inbox)` to surface only sessions waiting for a permission approval, an answer, or your review while other sessions stay in **Working**.

![Screenshot of the Agents window showing parallel sessions across team-tasks-api and team-tasks-web in the Sessions list, with the team-tasks-web worktree session open.](../images/parallel-agent-tasks/cross-project-sessions-2026121401.png)

1. Select each session as it finishes to review its **Changes** diff and run checks in that session's **Terminal**. Confirm which session is highlighted as active before sending follow-up instructions or running commands.

1. Commit and open a pull request per repository, then archive or mark each session done once its branch is preserved.

### When cross-repository changes depend on each other

If a frontend change depends on a new field or endpoint from the backend repository, do not run both edits blind in isolated sessions. Either land the API contract change first, or use a single [multi-folder session or saved workspace](/docs/agents/run/agents-window.md#work-across-multiple-folders-and-workspaces) `feature(agents-window-workspaces)` in the {% data variables.copilot.agents_window %} so the agent can inspect both repositories together.

## Keep parallel sessions on track

* **Keep scope clear in the prompt:** State which files or modules a task should change and which areas to leave alone. If an agent starts editing outside that scope, stop it and send a focused correction rather than letting two sessions collide. For recovery patterns, see [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md).
* **Watch shared runtime resources:** Separate worktrees and separate repositories still share local ports, databases, and external services. Run integration tests that bind the same port one at a time, or configure separate ports.
* **Set appropriate permissions:** Worktrees isolate working files, not the agent's access to your machine or external services. Review [permission levels and approvals](/docs/agents/run/approvals.md) and [agent sandboxing](/docs/agents/run/agent-sandboxing.md) before running concurrent sessions.
* **Clean up finished worktrees:** Archive completed sessions and periodically run **Chat: Open Worktree Cleanup** to reclaim disk space while keeping branches intact. See [clean up session worktrees](/docs/agents/run/worktrees.md#clean-up-session-worktrees).

## Related resources

* [Work with agents in worktrees](/docs/agents/run/worktrees.md)
* [Organize and triage agent sessions](/docs/agents/run/sessions/organize-sessions.md)
* [Review AI-generated code edits](/docs/agents/run/review-code-edits.md)
