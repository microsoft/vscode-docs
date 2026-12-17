---
ContentId: c4a81e63-9d27-4b5f-8e10-2a7f6c9d3b04
DateApproved: 12/15/2026
MetaDescription: Understand sessions and chats in {% data variables.product.prodname_vscode_shortname %}, and choose when to start a chat, fork, or create a session.
Keywords:
- copilot
- ai
- agents
- sessions
- chats
- handoff
- fork
- context window
- {% data variables.copilot.agents_window %}
---

# Understand sessions and chats

A session is the unit of work with an agent in {% data variables.product.prodname_vscode %}. It brings together the workspace, code changes, and execution state for a task. A chat is a conversation within that session, and a session can contain multiple chats when the harness supports them.

This article explains how conversations relate to the workspace and helps you choose between continuing a chat, forking a conversation, and starting a new session. It also distinguishes continuing live work from accessing saved history.

To create and organize sessions, see [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md).

## What is a session?

A session contains one or more chats. Each chat records your prompts, the agent's responses, the tool calls it makes, and the [context](/docs/agents/concepts/context.md) it accumulates along the way. Its conversation history contributes to the language model's [context window](/docs/agents/concepts/language-models.md#context-window) and isn't automatically shared with other chats or sessions.

Use a session to organize related conversations, follow their progress, and review their combined results.

The session's [execution environment](/docs/agents/concepts/agent-harnesses.md#relate-execution-environments-and-code-isolation) determines where it works on code. Depending on the harness, a session can use a workspace on your machine or a connected host. It can also work inside a Dev Container in either location. A container changes the development environment, not how the session organizes the conversation and task.

## Chats within a session

The session starts with a **main chat**. Where supported, additional conversations appear beneath that session:

| Conversation | Who directs it | Relationship to the other chats |
|--------------|----------------|---------------------------------|
| **Main chat** | You send requests to the agent. | The starting conversation for the session. |
| **Nested session** (additional chat) | You prompt another conversation independently. | An additional chat grouped under the parent session, starting without the other chats' conversation history. |
| **Subagent chat** | An agent delegates a focused task. | The subagent works in its own context and reports a result to the delegating agent. |

Grouping conversations together doesn't automatically share what the agents know. Each chat has its own history. Nested sessions use the parent session's folder or worktree by default, so they can work on the same saved files without sharing the discussion.

Supported nested sessions can use a different folder or worktree, and some harnesses support different agent configurations for each chat. For compatibility and setup, see [run multiple chats in a session](/docs/agents/run/sessions/manage-sessions.md#run-multiple-chats-in-a-session). To delegate work rather than direct another conversation yourself, see [subagents](/docs/agents/run/subagents.md).

For example, you're adding a sign-in form. Use one chat to build the form and another chat in the same session to write tests. The test-writing chat can read the implementation files once they're saved, but it doesn't inherit the first chat's conversation. Include requirements such as rejecting an empty email address in the second chat's prompt, rather than relying on your earlier discussion.

Both chats can edit the same files if they use the same folder or worktree. When you need separate working directories, choose **New Worktree** for a nested session, where supported, or use separate top-level sessions with [worktree isolation](/docs/agents/run/worktrees.md#choose-folder-or-worktree-isolation).

## Choose a new chat, a fork, or a new session

Continue in the same chat when you're working on the same task and its conversation history is still relevant. When you need a separate conversation, choose based on whether you want to retain that history and share the same workspace.

| Choose | When to use it | Conversation history | Workspace and code changes |
|--------|----------------|----------------------|----------------------------|
| [Nested session](/docs/agents/run/sessions/manage-sessions.md#run-multiple-chats-in-a-session) | Work on a related task with a fresh conversation, such as writing tests for the feature another chat is implementing. | Starts without the other chats' history. | Uses the parent session's folder or worktree by default. Supported nested sessions can use another folder or a separate worktree. |
| [Fork a conversation](/docs/agents/run/sessions/manage-sessions.md#fork-a-chat-session) | Explore an alternative approach while retaining the requirements and discussion so far. | Inherits the source conversation up to the fork point. The original conversation remains available. | Can share the original session and worktree. Forking doesn't guarantee separate code changes. |
| [New session](/docs/agents/run/sessions/manage-sessions.md#start-an-agent-session) | Start an unrelated task, work in another project, or choose a separate execution environment or worktree. | Starts without the previous chat's history. | Uses the folder or worktree selected for the new session. |

A fork can open as another chat in the same session or as a new session, depending on the harness. Forking a conversation isn't the same as creating a Git branch or a separate worktree. For example, a fork of a Copilot worktree session continues to use the original worktree.

> [!IMPORTANT]
> Separate conversations don't guarantee separate files. If two chats or sessions use the same folder or worktree, their edits affect the same files. Choose separate worktrees for nested or top-level sessions, where supported, when changes must stay separate. Learn how to [choose where an agent makes changes](/docs/agents/run/worktrees.md#choose-folder-or-worktree-isolation).

Sessions can run in parallel and keep running when you switch between them.

## Change review and recovery

Agents save file edits directly to the session folder or worktree so that builds, tests, and running apps use the updated files immediately. Where supported, working-set **Keep** and **Undo** controls manage pending review of supported file-edit tool changes. They aren't Git staging, and they don't track files modified by terminal commands, scripts, or external tools.

Different recovery controls affect conversation history, workspace files, and external side effects differently:

| Control | Conversation history | Workspace files | Terminal or external actions |
|---------|----------------------|-----------------|------------------------------|
| [**Steer**, **Queue**, or **Stop and Send**](/docs/chat/chat-overview.md#send-messages-while-a-request-is-running) | Redirects, queues, or cancels the active turn. | Keeps edits that already completed. | Doesn't reverse completed commands or external requests. |
| [**Undo** (working set)](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) | Unchanged. | Reverts tracked pending edits. | Doesn't reverse terminal or external actions. |
| [**Restore Checkpoint**](/docs/agents/run/review-code-edits.md#restore-a-checkpoint) | Rewinds to the selected earlier turn. | Restores affected workspace files to that point. | Doesn't reverse terminal commands or changes to external services. |
| [**Fork**](/docs/agents/run/sessions/manage-sessions.md#fork-a-chat-session) | Copies conversation history up to the fork point into a new branch of discussion. | Leaves files unchanged and can share the original folder or worktree. | Doesn't affect completed actions. |

Learn more in [Review and revert agent changes](/docs/agents/run/review-code-edits.md) and [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md).

## Sessions across surfaces

You can access and continue the same live **Copilot**, **Claude**, or [Agent Host **Codex**](/docs/agents/run/agent-harnesses.md#codex) session in the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) and the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md). Switching between these interfaces doesn't create a session, fork the conversation, or change its harness, workspace, or worktree.

Availability depends on the [harness requirements and organization policies](/docs/agents/run/agent-harnesses.md#requirements-and-setup). Navigation and management controls differ between interfaces.

> [!NOTE]
> **For Local harness sessions:** `feature(local-harness)` Use the {% data variables.copilot.chat_view %} in an editor window. These sessions aren't available in the {% data variables.copilot.agents_window %}. Sessions from the OpenAI Codex extension are also editor-only.

Some sessions created in other applications can also be discovered and continued in {% data variables.product.prodname_vscode_shortname %}. See [view sessions from other applications](/docs/agents/run/sessions/manage-sessions.md#view-sessions-from-other-applications) for supported integrations.

## Hand off a session

Handoff continues ongoing work with a different agent configuration and carries the full conversation history and context with it. A handoff can change the [harness](/docs/agents/concepts/agent-harnesses.md), execution environment, or agent role. Use handoff when another configuration is a better fit for the next part of the task.

For example, use the [Plan agent](/docs/agents/run/planning.md) to produce a reviewed plan, then hand off to an implementation agent. To work in a [cloud session](/docs/agents/run/cloud-sandbox-sessions.md), start a separate session because cloud sessions don't receive local-session handoffs.

Learn how to [hand off an ongoing session](/docs/agents/run/agent-harnesses.md#continue-with-a-different-harness), including transitioning from Local harness sessions `feature(local-harness)`.

## Remote and synced sessions

A session doesn't have to run on your local machine, and it doesn't have to stay on one device. Choose an option based on where code should execute and whether you need live continuation or read-only history:

| Option | Where code and tools run | Live continuation | Host requirement |
|--------|--------------------------|-------------------|------------------|
| **Local on your machine** | Your computer (folder, worktree, or local Dev Container). | Yes, in {% data variables.product.prodname_vscode_shortname %} on that machine. | Your computer and owning app must stay running. |
| [**{% data variables.copilot.github_environments_caps %}**](/docs/agents/run/remote-agent-sessions.md#github-environments) | Your registered host machine. | Yes, across supported {% data variables.product.prodname_copilot_short %} clients (desktop, web, CLI, mobile). | The registered host and Agent Host must stay online. |
| [**SSH or dev tunnels**](/docs/agents/run/remote-agent-sessions.md#choose-how-to-connect) | The remote SSH or tunnel host (or its Dev Container). | Yes, from {% data variables.product.prodname_vscode_shortname %} (dev tunnels also support the browser-based {% data variables.copilot.agents_window %}). | The remote host must stay online and reachable. |
| [**Cloud sessions**](/docs/agents/run/cloud-sandbox-sessions.md) `feature(cloud-sessions)` | Managed cloud infrastructure. | Yes, by reopening the existing cloud session. Doesn't migrate an existing local chat. | Managed by the service. Your local machine can be offline. |
| [**Session sync**](/docs/agents/run/sessions/session-history.md) `feature(session-sync)` | Runs locally and uploads history to {% data variables.product.prodname_github %}. | Read-only history and search across devices. Combine with {% data variables.copilot.github_environments %} on the same machine for live continuation without duplicates. | None for viewing past history. |

Saved history and live execution are different. Access to a conversation doesn't mean its agent is still running or its workspace is available. For work on your own machine, the host must remain running. For cloud sessions, the service manages the environment's lifetime. See [session lifetime and client dependencies](/docs/agents/concepts/agent-host.md#session-lifetime-and-client-dependencies) for the architecture details.

## Close a chat or finish work

Closing a tab only hides the chat from view, archiving or marking a session done moves completed work out of the active list while keeping its history, and deleting permanently removes the conversation. These actions organize conversation history and are not substitutes for reviewing code or stopping active work.

For exact steps and worktree or container cleanup behavior, see [Finish and restore sessions](/docs/agents/run/sessions/manage-sessions.md#finish-and-restore-sessions).

## Related resources

* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md)
* [Agent harnesses](/docs/agents/concepts/agent-harnesses.md)
* [Agents](/docs/agents/concepts/agents.md)
