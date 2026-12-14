---
ContentId: 526fd4d2-eec4-4ac9-8d3b-9ca8ee0ce032
DateApproved: 12/15/2026
MetaDescription: Isolate agent tasks in {% data variables.product.prodname_vscode_shortname %} worktrees, integrate reviewed changes, and reclaim disk space safely.
MetaSocialImage: ../images/agent-harnesses/agents-window-new-worktree-2.png
Keywords:
- agents
- worktrees
- code isolation
- parallel tasks
---
# Work with agents in worktrees

Choose where an agent changes files before you start a coding task. Use your current folder to work with existing edits, or a separate [Git worktree](/docs/sourcecontrol/branches-worktrees.md#understanding-worktrees) to keep an independent task's changes apart. This article helps you choose isolation, prepare the worktree, bring reviewed changes back into your project, and clean up worktrees you no longer need.

Separate conversations don't automatically mean separate files. Chats in the same folder or worktree can change the same files, even when they have different conversation histories.

## Choose folder or worktree isolation

The available choices depend on the session's harness and execution environment.

| Aspect | Current folder | New worktree |
|---|---|---|
| Best for | Working with existing files and unfinished edits. | Independent tasks or alternative implementations. |
| Where edits go | Directly into the selected folder. | Into a separate working directory and branch. |
| Starting point | The folder's current files, including uncommitted changes. | Committed files from the session's base branch. |
| Uncommitted and untracked files | Available in the folder. | Not copied from the original folder. |
| Integration | Edits are already in the selected folder. | Review and integrate the worktree branch afterward. |

For parallel implementation tasks, use a separate worktree for each task. For related conversations that should share edits, use the same folder or worktree. Forking a chat doesn't by itself create another worktree.

> [!IMPORTANT]
> A worktree separates working files, not the agent's access to your machine or external services. Choose from the [permission levels](/docs/agents/run/approvals.md#permission-levels) your harness offers, and use [agent sandboxing](/docs/agents/run/agent-sandboxing.md) for operating system-level restrictions.

## Prepare a worktree

1. Use a Git repository with at least one commit and a harness that supports worktree isolation. Dev Container sessions work directly in the container workspace and don't offer **New Worktree**.

1. Commit the code the task needs. A new worktree doesn't include uncommitted or untracked files from the original folder.

1. Choose the session's base branch before starting work. Don't assume it is the branch currently checked out in your editor. For tasks you want to compare or integrate together, start each from the same known-good commit.

1. Prepare dependencies and local configuration in the new worktree before running the project.

Git-ignored files, such as installed dependencies and local configuration, are absent from new worktrees by default. Run your project's setup or [configure which ignored files to copy](/docs/sourcecontrol/branches-worktrees.md#include-files-when-creating-a-worktree). Only include configuration that is safe for the agent to access.

For large ignored folders, [symlinking instead of copying](/docs/sourcecontrol/branches-worktrees.md#symlink-ignored-folders-when-creating-a-worktree) is Experimental. Changes through a symlink affect the original folder, so don't use it for files that must stay isolated.

Worktrees can still share ports, databases, and other external resources. Use separate test resources or run conflicting checks one at a time.

## Start a worktree session

Choose the interface that fits how you want to work:

| Interface | Workflow |
|---|---|
| [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md#choose-where-an-agent-makes-changes) | Choose **New Worktree** and a base branch in the session input, or **New Worktree for All Folders** `feature(agents-window-workspaces)` for a multi-folder workspace. Coordinate sessions across projects or view several side by side. |
| [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md#work-in-separate-worktrees) `feature(editor-worktrees)` | In {% data variables.product.prodname_vscode_shortname %} Insiders, enable editor worktree support for a single local Git folder. Choose **New Worktree** before the first prompt. The editor's folder location follows the chat you open. |

Each interface has its own controls and defaults. Follow the linked setup instructions, and confirm the session's working directory and branch before editing, running commands, or committing.

In multi-folder {% data variables.copilot.agents_window %} sessions, **New Worktree** isolates the default folder and prompts **Move to a New Worktree?** before the agent edits another Git repository. **New Worktree for All Folders** (requires `setting(sessions.workspaces.enabled)`) creates worktrees for every Git repository up front, while non-Git folders are edited in place and only the default folder's base branch can be chosen.

## Review and integrate changes

Switching chats or opening another worktree doesn't merge changes into your original folder. Review each task's complete changes, including untracked files, and run the relevant checks in its worktree. Follow [Review AI-generated code edits](/docs/agents/run/review-code-edits.md) for the controls available in each interface.

Commit the changes you want to keep, then [merge the worktree branch](/docs/sourcecontrol/branches-worktrees.md#merge-and-publish-branches) into your intended destination branch or use your team's pull request workflow. The {% data variables.copilot.agents_window %} also provides [integration actions](/docs/agents/run/agents-window.md#integrate-the-result) for supported sessions.

After combining changes, rerun the relevant checks on the destination branch. Keep the sessions and worktrees available until you have preserved the changes and validated the combined result.

## Clean up session worktrees

Reclaim disk space from inactive or leftover agent-managed worktrees while retaining their branches. In {% data variables.product.prodname_vscode_shortname %} Insiders, the same cleanup editor is available in the regular editor window and the {% data variables.copilot.agents_window %}, including for supported connected remote hosts.

Cleanup marks listed sessions done, commits nonignored changes, including untracked files, to their branches, and schedules the worktree folders for removal. Branches and session history are retained, so [restoring a session](/docs/agents/run/sessions/manage-sessions.md#archive-sessions) re-creates its worktree. Worktrees used by other sessions or chats are protected.

> [!CAUTION]
> Ignored files in removed worktrees are deleted. Copy out any local configuration or other ignored files you need before confirming cleanup.

1. Run **Chat: Open Worktree Cleanup** from the Command Palette (`kb(workbench.action.showCommands)`) in either window.

1. Choose an inactivity filter and, if needed, a workspace.

1. Review the selected worktrees, including their hosts, branches, paths, and estimated sizes. Clear any selected worktrees you want to keep. Cleanup can include sessions outside the editor's current workspace.

1. Save open file edits in the selected worktrees, then select the cleanup button.

1. Review the confirmation, including any remote hosts, then select **Clean Up**.

<!-- TODO: Capture the current Insiders Worktree Cleanup editor with local and remote host-labelled worktrees, filters, and the selection count. Use a reviewed sample workspace and obtain exact-asset approval before adding the screenshot. -->

Cleanup also includes eligible leftovers from done sessions and agent-managed worktrees without a listed session. The latter retain their branches but have no conversation to restore. For worktrees you manage yourself, see [Remove a worktree](/docs/sourcecontrol/branches-worktrees.md#remove-a-worktree).

### Clean up remote worktrees and handle failures

Remote cleanup requires a connected host that supports it and removes files on that host, not your client machine. Check the host as well as the path, especially when hosts use identical folder paths.

If the host is unavailable or unsupported, connect or update it, then refresh. If the connection drops during cleanup, reconnect and refresh to verify the result.

For failures, follow the worktree's status and error: a retry might already be scheduled, or you can select an eligible worktree to retry. Resolve any use by another session or chat first. Unknown size estimates and pending or failed cleanup don't confirm removal.

### Configure cleanup suggestions

In **Automatic Cleanup**, use `setting(chat.agentSessions.sessionStorageCleanupSuggestion.enabled)` (Experimental) to control suggestions in the {% data variables.copilot.agents_window %}. Suggestions aren't shown in the regular editor window and don't monitor remote free disk space. See the [AI settings reference](/docs/agents/reference/ai-settings.md#session-experience) for defaults and thresholds.

You can also configure [automatic completion and deletion retention](/docs/agents/run/sessions/manage-sessions.md#automatically-clean-up-merged-sessions). These aren't required for manual cleanup.

## Related resources

* [Delegate two tasks without mixing their changes](/docs/agents/guides/delegate-two-tasks.md)
* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md)
