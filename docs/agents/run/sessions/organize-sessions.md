---
ContentId: 7379b898-2d55-4a46-8694-f2dd894389cc
DateApproved: 12/15/2026
MetaDescription: Organize agent sessions and triage work that needs attention in the {% data variables.copilot.agents_window %} without archiving it.
MetaSocialImage: ../../images/agents-window/agents-window-ui-annotated.png
---
# Organize and triage agent sessions

Keep related agent tasks together and focus on work that needs attention. In the {% data variables.product.prodname_vscode %} {% data variables.copilot.agents_window %}, use groups to organize sessions by project or topic, and Inbox mode to decide what to address next without archiving unfinished work.

This article covers pinning, custom groups, Inbox triage, follow-up actions, and moving conversations between sessions. To locate an earlier conversation, see [Find and resume a session](/docs/agents/run/sessions/manage-sessions.md#find-and-resume-a-session).

## Pin and group sessions

Hover over a session to pin it at the top of the list. Right-click it for additional actions, which depend on its harness and state. Pinning is also available in the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md).

In the {% data variables.copilot.agents_window %}, use **Filter Sessions** > **Grouping** to group sessions by workspace or timeframe. Collapse group headers to focus on the projects you're working on. Use [Inbox mode](#triage-sessions-with-inbox-mode) instead when you want to prioritize attention across projects.

### Group by workspace

`feature(agents-window-workspaces)`

When you group by **Workspace** (**Filter Sessions** > **Grouping** > **Workspace**) with `setting(sessions.workspaces.enabled)` enabled, configured [workspaces](/docs/agents/run/agents-window.md#create-and-manage-workspaces) appear even before they have sessions. Open the Sessions header **...** menu and select **Separate Groups and Workspaces** to show custom groups and workspaces in separate sections. With this option turned off, workspaces with the same name share one row.

### Create a custom group

Group related top-level sessions and [quick chats](/docs/agents/run/agents-window.md#start-a-quick-chat), including work across projects:

1. Right-click a session, quick chat, or empty area of the list and select **Create Group**.
1. Enter a name and press `kbstyle(Enter)`.
1. Right-click another session and select **Add to Group** > your group, or **Move to Group** if it already belongs to one.

You can also drag multiple selected sessions into a group. Create subgroups with **Create Subgroup**, or drag a group into another group. Drag sessions and group or workspace headers to reorder them, or drop a session on **Pinned** to pin it.

Hover over a group header to start a session in that group or mark its sessions as done. Custom groups organize top-level sessions, not individual nested sessions.

To distinguish groups visually, [set a custom group icon and color](/docs/agents/run/agents-window-configuration.md#set-a-group-icon-and-color).

## Triage sessions with Inbox mode

`feature(sessions-list-inbox)`

Group sessions by workspace or topic when you want to find a conversation. Use Inbox mode in the {% data variables.copilot.agents_window %} when you want to decide what needs your attention next, such as a question to answer, a result to review, or a pull request to follow up on. It changes how the sessions list is organized without changing your custom groups or archiving sessions.

### Turn on Inbox mode

1. Enable `setting(sessions.list.inboxEnabled)` in Settings (`kb(workbench.action.openSettings)`).

1. Turn on the Inbox toggle in the sessions list.

**Pinned** and **Inbox** appear above the other categories. Pinned sessions stay in **Pinned** when acknowledged, held, or snoozed, but still follow the workspace and environment filters.

| Category | What to look for |
|---|---|
| **Inbox** | Work needing attention, such as questions, approval requests, errors, failing pull request checks, completed responses to review, or pull requests ready to merge. |
| **Working** | Sessions whose agents are still working. |
| **On hold** | Sessions you've put on hold or snoozed. |
| **Acknowledged** | Work whose current activity you've handled without archiving it. Expand this category to find acknowledged sessions. |
| **Done** or **Archived** | Archived sessions. The label follows the session archive action's wording. |

For eligible sessions whose provider supports merging, right-click the session and select **Merge Pull Request**. Review the changes before merging.

### Focus on a workspace or environment

Use the workspace and environment pickers above the list to show matching sessions across every category, including **Pinned** and **On hold**. Select **All Workspaces** and **All Environments** to clear both filters. Selections persist after reloading the window.

These filters don't change the **New Session** destination or filter the **Automations** catalog. An open conversation stays open even if its row is filtered out.

### Acknowledge, defer, or finish work

Right-click a session to choose a triage action. You can select multiple sessions to apply the same action together. **Acknowledge** is also available in the session's toolbar.

| Action | Effect |
|---|---|
| **Acknowledge** | Clear the current activity. Unpinned sessions move to **Acknowledged**. New activity or a new notification clears the acknowledgement. |
| **Put on Hold** | Keep the session in **On hold** until you explicitly resume it. New activity and reloads don't release it. |
| **Snooze** | Move the session to **On hold** until the chosen time, without returning early on new activity. Choose **Until New Activity** instead to return on new activity or a new notification. |
| **Return to Inbox** | Clear the triage choice. The session returns to the category appropriate to its current activity, not necessarily **Inbox**. |
| Archive or mark as done | [Archive the session](/docs/agents/run/sessions/manage-sessions.md#archive-sessions), which can also clean up its worktree or container. |

> [!IMPORTANT]
> Acknowledging, holding, or snoozing a session doesn't stop its agent, mark it as read, or archive it. Opening or reading a conversation doesn't acknowledge its activity.

When an acknowledgement or snooze ends, unpinned sessions return to the category matching their current activity. Triage choices persist after reloading the window.

You can also drag one or more sessions onto **Pinned**, **On hold**, or the archive section to apply the corresponding action. To release a hold or snooze, select **Return to Inbox** or drag the session into the category matching its current activity.

Turn off the Inbox toggle to restore your previous grouping. Your custom organization and saved triage choices are preserved.

### Work through the Inbox

Use `setting(sessions.list.inboxAutoAdvance)` to choose where focus moves after you send a reply or explicitly approve a tool request in an Inbox conversation.

| Value | Behavior |
|---|---|
| `auto` (default) | Open another visible Inbox conversation, unless a screen reader is attached. |
| `on` | Open another visible Inbox conversation, even with a screen reader attached. |
| `off` | Stay in the current conversation. |
| `newSession` | Open **New Session** with its input focused, even with a screen reader attached. |

Advancing to another Inbox conversation respects your workspace and environment filters. If none remain visible, focus moves to the **Inbox** heading.

Starting a new session, replying outside **Inbox**, and background actions don't trigger auto-advance. Neither do denied or automatic approvals.

### Mark sessions as high priority (Experimental)

Flag important sessions in Inbox mode to keep them at the top of their current section without pinning them or changing their triage status. High-priority flagging is on by default in Inbox mode.

* **Mark or unmark sessions:** Right-click one or more selected sessions in any Inbox section and select **Mark as High Priority** or **Remove High Priority**. Marked rows show a flag icon on the right edge, and screen readers announce the high-priority state.

* **Clear a single flag:** Select the flag icon on a row, or focus it and press `kbstyle(Enter)` or `kbstyle(Space)`. This clears high priority for that session without opening it or affecting other selected sessions, and returns it to its normal position.

High-priority sessions sort ahead of automatic Inbox priorities, notifications, and input requests within their current section, while keeping the usual Inbox sort order within each tier. The flag stays with a session as it moves between categories, such as from **Inbox** to **Working** or **Acknowledged**. Model comparison groups stay together and rise to the top of their section when a participant session is marked.

Turn off `setting(sessions.list.inboxHighPriority.enabled)` or leave Inbox mode to restore ordinary ordering and hide flags without clearing saved flags. Re-enabling the setting or returning to Inbox mode restores them.

### Automatically prioritize sessions (Experimental)

Let {% data variables.product.prodname_vscode_shortname %} automatically surface the sessions that need your attention first. You can flag finished sessions that are waiting for your reply, or define your own priority topics so matching sessions stay at the top of each Inbox section.

#### Flag sessions waiting for your reply

Agents sometimes finish a turn with a question or review request in their message instead of an interactive prompt. Enable `setting(sessions.list.needsYou.enabled)` (off by default) to flag those sessions with the waiting-for-input icon in any sessions-list grouping, even outside Inbox mode.

In Inbox mode, flagged sessions sort above other finished sessions and below sessions with notifications. Hover over a flagged session to see why it needs your response.

#### Define your own Inbox priorities

Define your current focus areas in `~/.copilot/inbox.md` (or `inbox.md` in `COPILOT_HOME`) to keep matching sessions at the top of their current Inbox section, ahead of notifications and input requests, and below [sessions marked high priority](#mark-sessions-as-high-priority-experimental).

1. Turn on Inbox mode and enable `setting(sessions.list.inboxPriorities.enabled)` (off by default).
1. Open the Inbox **...** menu and select **Edit Inbox Priorities**, or run **Sessions: Edit Inbox Priorities** from the Command Palette (`kb(workbench.action.showCommands)`).
1. Add each priority as a Markdown heading, optionally followed by a description, and save the file.

Inbox evaluates up to 10 priorities and ignores HTML comments and a single top-level `#` title above deeper headings. Hover over a matched session to see the priority name.

> [!NOTE]
> Automatic prioritization requires a signed-in {% data variables.product.prodname_copilot_short %} account and applies across the application. It sends each eligible session's title and last agent message, plus your `inbox.md` priorities when enabled, to a {% data variables.product.prodname_copilot_short %} decision model. Each check evaluates the 30 most recently updated visible, unarchived sessions without changing their Inbox categories. Administrators can disable both capabilities with the `ChatSessionsDecisionModels` device policy.

## Fix checks and address comments from the sessions list

`feature(sessions-list-inline-actions)`

Ask an agent to resolve failing checks or existing review feedback without leaving your current conversation. These actions work across grouping modes and don't require Inbox mode.

1. Enable `setting(sessions.list.inlineActions)` in Settings (`kb(workbench.action.openSettings)`). It is off by default.

1. Select **Fix Checks**, **Address Comments**, or **Fix Checks & Address Comments** beneath the relevant session or nested chat. The combined action addresses checks and comments for the same pull request.

The request runs in that row's chat without opening it or changing your active draft. A top-level session row targets its main chat. Selecting multiple rows doesn't apply the action to all of them.

Actions appear for chats that have finished responding and can accept requests, with failed required checks or supported review feedback already available. Remote sessions must be connected.

Turning on this setting doesn't start work automatically, enable [{% data variables.copilot.agent_merge %}](/docs/agents/run/agents-window.md#finish-a-pull-request-with-agent-merge), or change permissions. A corresponding pull request action is hidden when {% data variables.copilot.agent_merge %} is handling that blocker.

## Move chats between sessions (Experimental)

Enable `setting(chat.agentHost.moveChats.enabled)` in the {% data variables.copilot.agents_window %} to reorganize conversations. It is on by default in Insiders.

> [!NOTE]
> These moves change how conversations are grouped, not where they work. History and working folders are preserved, including worktrees and temporary folders. Conversations sharing a worktree still share file changes after a move or promotion.

**Reorder nested sessions:** Select **Filter Sessions** > **Ordering** > **Created** to retain a manual order. Drag a nested session above or below a sibling, or use **Move Up** and **Move Down** in its context menu. With the row focused, use `kb(sessionsViewPane.moveChatUp)` or `kb(sessionsViewPane.moveChatDown)`. Available commands depend on the row's position, and the order persists after reopening the window.

**Move a conversation:**

* Select **Move to Session** from a nested session's context menu to choose a destination session.
* Drop a nested session on another session to append it, or on the top or bottom half of a nested row to insert it there. Hover over a collapsed destination to expand it.
* Select **Move to New Session** from a nested session's context menu, or drag it to empty space below the list or a section header. Send at least one prompt before moving it to a new session.
* Drag a top-level session containing only one chat onto the center of another session, or above or below one of its nested rows, to nest it.

Source and destination must use the same host, the destination must support multiple chats, and neither session can be archived. By default, they must also use the same harness. Enable [mixed-harness chats](/docs/agents/run/sessions/manage-sessions.md#use-different-harnesses-in-a-session) to move chats between sessions that use different harnesses. The moved chat keeps its harness, model, and permission settings rather than adopting the destination session's settings.

In **Pinned** and custom groups, dropping near a top-level row's top edge can reorder it instead of nesting it. An insertion line indicates reordering, and a highlighted destination indicates nesting.

A chat moved to a new session inherits the parent's custom group, but not its pinned state. A workspace-less conversation moved to a top-level session appears in **Chats**.

Moves don't ask for confirmation. A notice shows progress and the result. Select **Undo** within 10 seconds to restore the previous parent and position. A streaming response continues after a move. Linked subagent conversations, pull requests, and [{% data variables.copilot.agent_merge %} monitoring](/docs/agents/run/agents-window.md#finish-a-pull-request-with-agent-merge) stay with the conversation, including after undo.

To change working files rather than grouping, [move the chat to another folder or worktree](/docs/agents/run/sessions/manage-sessions.md#move-a-chat-to-another-folder-or-worktree).

## Related resources

* [Finish and restore sessions](/docs/agents/run/sessions/manage-sessions.md#finish-and-restore-sessions)
* [Review and revert agent changes](/docs/agents/run/review-code-edits.md)
