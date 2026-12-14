---
ContentId: 7a2e5f8d-4c9b-41e6-b3a8-9d7f2e4c1b8a
DateApproved: 12/15/2026
MetaDescription: Find, continue, organize, and finish agent sessions in {% data variables.product.prodname_vscode_shortname %} without losing track of ongoing work.
---
# Manage agent sessions in {% data variables.product.prodname_vscode_shortname %}

Use the sessions list to return to an agent task, monitor ongoing work, and put completed work away. This article shows how to manage sessions in the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) and the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md).

A [session](/docs/agents/concepts/sessions.md) groups the workspace, code changes, and conversations for a task. Each conversation has its own history and context. If you're starting your first task, follow the [agents quickstart](/docs/agents/quickstart.md).

## Find and resume a session

Open an existing session to continue its conversation rather than start the task again.

For an unsent **New Session** request in the {% data variables.copilot.agents_window %}, [resume a saved draft](/docs/agents/run/agents-window.md#save-and-resume-drafts) instead.

1. Open the sessions list in the interface you use:

    | Interface | Location and scope |
    |---|---|
    | {% data variables.copilot.chat_view %} | The list is at the top of the view and shows sessions for the current workspace, grouped by time. With no workspace open, it shows sessions across workspaces. |
    | {% data variables.copilot.agents_window %} | The list is in the left sidebar and shows sessions across workspaces. Sessions are grouped by workspace by default. |

1. Select the session to open its conversation.

1. If your session is completed, it may not appear in the active sessions list. Change the list filter from active sessions to **Archived** ({% data variables.copilot.chat_view %}) or **Done** ({% data variables.copilot.agents_window %}).

1. Review the previous messages and changes before sending a follow-up. For an archived session, [restore it first](#archive-sessions).

If the list isn't visible in the {% data variables.copilot.chat_view %}, right-click in an empty chat and select **Show Sessions**. For display options, see [sessions list layout](/docs/agents/run/chat-view.md#sessions-list-layout).

With [editor worktree support](/docs/agents/run/chat-view.md#work-in-separate-worktrees) `feature(editor-worktrees)` enabled, opening a chat can also switch the editor's folder location to that chat's worktree. Check **Folder Location** in the Status Bar before editing or running commands.

> [!TIP]
> When returning to a session after a day or more, check the current Git branch and pending changes before sending a follow-up. [Pin ongoing multi-day sessions](/docs/agents/run/sessions/organize-sessions.md#pin-and-group-sessions) so they stay at the top of your list, and run `/compact` if earlier history is stale or noisy.

### Find a missing session

Check these items before creating a replacement session:

* **Workspace and host**: Open the original workspace or connect to the host where the session runs. The {% data variables.copilot.agents_window %} lets you browse across workspaces.
* **State filters**: Include **Archived** or **Done** sessions, not only active sessions.
* **Other applications**: Check the [External filter and discovery limits](#view-sessions-from-other-applications).
* **Supported interface**: Local harness sessions `feature(local-harness)` and sessions from the {% data variables.product.prodname_openai_codex %} extension are editor-only. Check [which sessions support both interfaces](/docs/agents/concepts/sessions.md#sessions-across-surfaces).

To find earlier work by topic, file, or pull request instead of browsing the list, [query session history](/docs/agents/run/sessions/session-history.md#query-session-history-with-chronicle). Synced history doesn't by itself provide access to a running agent.

### Resume active sessions after a restart

When {% data variables.product.prodname_vscode_shortname %} restarts (for example, to install an update), active local [{% data variables.product.prodname_copilot_short %} harness](/docs/agents/run/agent-harnesses.md#copilot) sessions continue automatically once {% data variables.product.prodname_vscode_shortname %} starts again. Sessions waiting for your input, such as a tool confirmation or a question, don't continue on their own, so {% data variables.product.prodname_vscode_shortname %} still warns you about them before restarting.

Configure this behavior with `setting(chat.agentHost.resumeSessionsAfterRestart)`:

* `afterRestart` (default): Continue active sessions after {% data variables.product.prodname_vscode_shortname %} restarts itself, but not after you quit.
* `afterShutdown`: Continue active sessions after any graceful shutdown, including quitting {% data variables.product.prodname_vscode_shortname %}.
* `off`: Don't continue active sessions automatically.

## Continue a session in another interface or app

### Continue between the Chat view and Agents window

Supported {% data variables.product.prodname_copilot_short %} and {% data variables.product.prodname_anthropic_claude_short %} sessions are available in both interfaces. {% data variables.product.prodname_openai_codex_short %} requires the [experimental Agent Host integration](/docs/agents/run/agent-harnesses.md#codex). Switching interfaces doesn't change the session's harness, workspace, or worktree.

For a supported {% data variables.product.prodname_copilot_short %} session with a project:

* **From the {% data variables.copilot.agents_window %}**: Select **Open in Editor** in the title bar. The editor opens the project with the session available in the {% data variables.copilot.chat_view %}.
* **From the {% data variables.copilot.chat_view %}**: Select **Open in Agents Window** from the view's **...** menu.

For local [multi-root workspaces](/docs/agents/run/agents-window.md#work-across-multiple-folders-and-workspaces):

* **Open in Agents**: Selects the named workspace when `setting(sessions.workspaces.enabled)` is enabled `feature(agents-window-workspaces)` for a saved `.code-workspace` window, or hands off all folders to the new-session composer for unsaved multi-root windows and when workspaces are disabled.
* **Open in Editor**: Focuses or reopens the `.code-workspace` editor window when the session's folders still match the workspace file. If folders were added or changed, **Open in Editor** opens a new editor window with all of the session's folders.
* **Untrusted workspaces**: Running **Open in Agents** from a Restricted Mode workspace without an active draft opens a Quick Chat instead of preselecting the untrusted workspace.
* **Known limits**: Remote multi-root windows (SSH, WSL, or tunnels) hand off only the first folder, and **Open in Editor** opens the folder rather than the `.code-workspace` file. Handing off an active chat draft keeps only the draft's single folder.

From an SSH, WSL, or tunnel editor window, opening the {% data variables.copilot.agents_window %} selects the same remote and folder.

Supported tunnel connections can also reopen the same session in either window. From a Dev Container editor window, **Open in Agents Window** opens a supported chat from the running container when it uses the folder's default configuration. See [continue chats from Dev Container editor windows](/docs/agents/run/dev-containers.md#continue-chats-from-dev-container-editor-windows) for fallback cases and automatic discovery. For SSH and WSL windows, and when you select **Open in Editor** from a project Dev Container, switching windows opens the folder without continuing the session.

For [standalone Dev Containers](/docs/agents/run/dev-containers.md#create-a-container-without-a-project-experimental), **Open in Editor** can open the workspace and continue a supported session. This requires the Dev Containers extension pre-release, version 0.478.0 or later. For a container on WSL, the action is available only when this computer's Docker engine can access the environment's volume, as with a shared Docker Desktop engine. A separate Docker engine running only inside WSL isn't supported by this action.

For a session on a computer shared as a [{% data variables.copilot.github_environment %}](/docs/agents/run/remote-agent-sessions.md#open-a-github-environment-folder-in-an-editor), **Open in Editor** offers to also share the host through a dev tunnel and opens the remote folder in a desktop editor window without continuing the session. Editor actions such as **Add to Chat** work on the remote files in that editor window's {% data variables.copilot.chat_view %}, separate from the original session in the {% data variables.copilot.agents_window %}.

To change the harness instead, see [Continue with a different harness](/docs/agents/run/agent-harnesses.md#continue-with-a-different-harness).

> [!NOTE]
> {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} harnesses are disabled when [{% data variables.product.prodname_copilot_short %} enterprise-managed settings apply](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability), unless your administrator explicitly permits them. Existing sessions aren't deleted. Contact the IT team that deployed the settings to discuss access.

### View sessions from other applications

You can open supported local sessions from {% data variables.copilot.copilot_cli_short %}, the {% data variables.copilot.github_copilot_app %}, Claude Code, and {% data variables.product.prodname_openai_codex_short %} in either interface.

Open the sessions list filter and select **External** to choose which discovered sessions appear:

| Filter | Sessions shown |
|---|---|
| **None** | No external sessions. |
| **Recent** | Up to two most recently updated external sessions from the last seven days. At startup, sessions older than the second-most-recently updated local session are hidden. |
| **Last 24 Hours** | Sessions updated within the last 24 hours. |
| **Last 7 Days** (default) | Sessions updated within the last seven days. |
| **Last 30 Days** | Sessions updated within the last 30 days. |

The filter applies to both interfaces and is also configurable with `setting(chat.agentSessions.showExternal)` (Experimental). Discovery has separate limits: {% data variables.product.prodname_copilot_short %} only considers supported local sessions updated within the last seven days, even if you select **Last 30 Days**.

When you open an external session in the {% data variables.copilot.agents_window %}, a one-time banner identifies its origin and lets you choose which external sessions to show. If that choice hides the open session, you're asked to confirm it. After you send a message from {% data variables.product.prodname_vscode_shortname %}, the session is no longer external and the **External** filter no longer controls its visibility.

For an external {% data variables.product.prodname_openai_codex_short %} session, only one application can write to the chat at a time. If **This chat is open in another app** appears, fully quit the other application and select **Retry**. The transcript, draft, and attachments remain available while sending, queueing, and resending are blocked. Retry doesn't send the draft. Send it yourself after the banner disappears.

### Use {% data variables.copilot.copilot_cli_short %} from the terminal

If the session's context menu includes **Resume in Terminal**, select it to continue in {% data variables.copilot.copilot_cli %}. Not every harness or session type provides this action. Otherwise, continue in a supported {% data variables.product.prodname_vscode_shortname %} interface.

#### Start a {% data variables.copilot.copilot_cli_short %} session

To begin a separate {% data variables.copilot.copilot_cli %} conversation from the editor without resuming an existing session, use one of these options:

* Open the **{% data variables.copilot.copilot_cli %}** terminal profile.
* Run **Chat: New {% data variables.copilot.copilot_cli_short %} Session** from the Command Palette (`kb(workbench.action.showCommands)`).
* Enter `copilot` in an integrated terminal.

If the CLI isn't installed, `copilot` offers to install it. You can also add the command to PATH during [macOS configuration](/docs/setup/mac.md#configure-path-with-vs-code) or [Windows setup](/docs/setup/windows.md#set-up-the-copilot-command).

The new session appears in the sessions list. Starting a new CLI session doesn't resume an existing conversation.

### Continue a CLI session in {% data variables.product.prodname_vscode_shortname %} (Experimental)

Move an existing {% data variables.copilot.copilot_cli %} conversation from a terminal outside {% data variables.product.prodname_vscode_shortname %} into the {% data variables.copilot.chat_view %} to continue beside your code without starting over. This workflow requires {% data variables.copilot.copilot_cli_short %} 1.0.107 or later and [Copilot harness access](/docs/agents/run/agent-harnesses.md#copilot) in {% data variables.product.prodname_vscode_shortname %}.

1. In your Copilot CLI session, run `/settings experimental on` to turn on experimental CLI features.

1. Run `/code`, or `/code-insiders` for {% data variables.product.prodname_vscode_shortname %} Insiders.

The CLI exits, and {% data variables.product.prodname_vscode_shortname %} opens the session in the {% data variables.copilot.chat_view %} of the window for the session's folder, starting the application if needed. The session keeps its conversation history, model, reasoning effort, mode, and permissions, except for permissions that apply only to the CLI process.

> [!NOTE]
> CLI-process-only permissions, such as `--allow-tool` options or approvals granted for the CLI session, don't carry over. The CLI lists these permissions before handing off.

If another CLI process still has the session open, {% data variables.product.prodname_vscode_shortname %} asks before opening it. Exit that process first to avoid both applications writing to the same session.

To return to the CLI, run the `copilot --resume` command that the CLI displays when it hands off.

### Continue on another device or in the cloud

| Where the session runs | How to continue |
|---|---|
| A remote host | Use [{% data variables.copilot.github_environments %}](/docs/agents/run/remote-agent-sessions.md#github-environments) or [SSH or dev tunnels](/docs/agents/run/remote-agent-sessions.md#choose-how-to-connect), then open the existing session. The host must remain running and reachable. |
| A managed cloud environment `feature(cloud-sessions)` | [Reconnect to the existing cloud session](/docs/agents/run/cloud-sandbox-sessions.md#continue-an-existing-cloud-session). Execution stays in the managed environment. |

To move from local work to cloud execution, [start a separate cloud session](/docs/agents/run/cloud-sandbox-sessions.md#start-a-cloud-session).

For a hands-on walkthrough, [start a task in a cloud session and continue it from a regular terminal with {% data variables.copilot.copilot_cli_short %}](/docs/agents/cloud-continuity-tutorial.md) `feature(cloud-sessions)`.

### Continue a session on the web or mobile

`feature(continue-on-web-and-mobile)`

Hand off an eligible agent session directly to the browser-based {% data variables.copilot.agents_window %} or GitHub Mobile so you can keep working away from your desktop without manually searching for the host or conversation.

To turn on the handoff controls, open Settings (`kb(workbench.action.openSettings)`) and enable `setting(chat.agentHost.openOnWebAndMobile.enabled)` (off by default).

* **Local sessions on this computer:** Require the installed {% data variables.product.prodname_vscode_shortname %} (not connected to a remote window), `setting(chat.agentHost.githubEnvironments.enabled)`, `setting(chat.remoteAgentHostsEnabled)`, and [{% data variables.copilot.github_environments %}](/docs/agents/run/remote-agent-sessions.md#github-environments) availability.

* **Cloud sessions:** Require [cloud sessions](/docs/agents/run/cloud-sandbox-sessions.md#prerequisites) (`setting(chat.agentHost.cloudSandbox.enabled)` and `setting(chat.remoteAgentHostsEnabled)`).

* **Mobile handoff:** Requires GitHub Mobile on iOS or Android, signed in with the same {% data variables.product.prodname_github %} account you use in {% data variables.product.prodname_vscode_shortname %}. The **Continue on Mobile** dialog includes download links if the app isn't installed yet.

You can trigger the handoff from any of these locations:

* **Last completed response toolbar:** Select **Continue on Web** (globe icon) or **Continue on Mobile** (phone icon) after the response's other actions. While a follow-up request runs, these buttons stay visible on the previous completed response and move once the new response finishes.

* **Sessions list and headers:** Select **Continue on** > **Web** or **Continue on** > **Mobile** from the session's context menu in the {% data variables.copilot.agents_window %} or the editor's {% data variables.copilot.chat_view %}, or from the **More Actions** (`...`) menu of the session header or chat editor. For dev tunnel sessions, menus show **Continue on Web** directly.

**Web** is hidden when you're already in the browser-based {% data variables.copilot.agents_window %}, and **Mobile** is hidden in mobile layouts.

Behavior depends on where the session runs:

| Session type | Continue on Web | Continue on Mobile |
|---|---|---|
| **Cloud session** `feature(cloud-sessions)` | Opens the cloud task in the browser-based {% data variables.copilot.agents_window %} (`vscode.dev/agents/cloud/<task-id>`, or `insiders.vscode.dev/agents/cloud/<task-id>` in Insiders). | Shows a QR code that opens the task in GitHub Mobile. |
| **Local session (This Computer)** | Uses this computer's {% data variables.copilot.github_environment %}, or its active dev tunnel if dev tunnel sharing is on instead. If this computer isn't shared yet, {% data variables.product.prodname_vscode_shortname %} prompts to share it as a {% data variables.copilot.github_environment %}. | Prompts to share this computer as a {% data variables.copilot.github_environment %} if it isn't already shared as one, then shows a QR code for GitHub Mobile. |
| **Remote session via {% data variables.copilot.github_environment %}** | Opens the host and session in the browser-based {% data variables.copilot.agents_window %}. | Shows a QR code that opens the session in GitHub Mobile. |
| **Remote session via dev tunnel** | Opens the tunnel host and session in the browser-based {% data variables.copilot.agents_window %}. | Not supported. GitHub Mobile connects through {% data variables.copilot.github_environments %}, not dev tunnels. |

For local or remote-machine sessions, keep the host computer awake, online, and running {% data variables.product.prodname_vscode_shortname %} or its Agent Host while you continue on the web or mobile. If you recently shared your computer and **Continue on Mobile** reports that the session isn't on {% data variables.product.prodname_github %} yet, send another message in the session and try again.

## Start a new or related conversation

Choose a conversation based on whether you need the discussion so far:

| Your goal | Action |
|---|---|
| Continue the same task | [Resume the existing conversation](#find-and-resume-a-session). |
| Stay on the same task with less history | [Compact conversation context](#compact-conversation-context) with `/compact`. |
| Start related work with fresh context | [Create a nested session](#run-multiple-chats-in-a-session), where supported. |
| Explore another approach using the discussion so far | [Fork the conversation](#fork-a-chat-session). |
| Ask a question without adding it to the main conversation | [Start a side chat](#ask-side-questions), where supported. |
| Begin unrelated work | [Start a new session](#start-an-agent-session), or run `/clear` in the {% data variables.copilot.chat_view %} to archive the current chat and start a new one. |

> [!IMPORTANT]
> Separate conversations don't isolate file changes. Conversations using the same folder or worktree can edit the same files. Choose **New Worktree** for a nested or top-level session, where supported, when changes must stay separate.

### Start an agent session

For an independent task, follow the steps to start a session in the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md#start-a-session) beside your editor, or in the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md#start-an-agent-session) across workspaces. Choose the workspace, harness, and [folder or worktree isolation](/docs/agents/run/worktrees.md#choose-folder-or-worktree-isolation) before sending the first prompt.

On Windows, you can also open the {% data variables.copilot.agents_window %} by right-clicking the {% data variables.product.prodname_vscode_shortname %} taskbar icon and selecting **Agents Window**.

### Run multiple chats in a session

A nested session is a separate, interactive conversation grouped under an existing session. It starts blank, without the other chats' history. By default, it uses the parent's harness and host. The harness must support multiple chats, and the parent session must not be archived.

With a harness that provides [session-management tools](/docs/agents/run/tools.md#coordinate-work-across-sessions), ask the agent to start a separate chat within the ongoing session. This works in both the {% data variables.copilot.chat_view %} and the {% data variables.copilot.agents_window %}. For example:

```prompt
Start a separate chat within this session to review the authentication flow. Reuse the current workspace and do not modify files.
```

Alternatively, use the controls in the {% data variables.copilot.agents_window %}:

1. Hover over the parent session and select **+** (**New Nested Session**), use its context menu, or press `kb(sessions.chatCompositeBar.addChat)` while the session has focus.

    <!-- TODO: Replace the outdated agents-window-new-subsession.png screenshot with one showing New Nested Session and the composer's harness picker, folder, and isolation controls. -->

1. If [mixed-harness chats](#use-different-harnesses-in-a-session) are enabled, select a harness from the picker above the input. Choose the harness before the working folder, because the available workspace options depend on the harness.

1. Choose the working folder above the input:

    * Keep the preselected folder to share the parent's folder or worktree.
    * Select a recent folder or **Open Folder** to use another folder.
    * Select **No Workspace** for a separate temporary folder. This is preselected for quick chats. Temporary files aren't shared between workspace-less chats.

    Harnesses supporting only one folder limit the choice to the parent's folder, or **No Workspace** for a quick chat.

1. For a Git folder, select **Branch** to work directly in the folder, or **New Worktree** and a base branch to isolate changes. Plain folders and **No Workspace** don't offer these controls.

1. Enter a prompt and press `kbstyle(Enter)`. The nested session appears beneath its parent in the list.

Each chat has its own title, history, and agent or model selection. For a hands-on workflow with isolated changes, follow [Delegate two tasks without mixing their changes](/docs/agents/guides/delegate-two-tasks.md).

#### Use different harnesses in a session

`feature(mixed-harness-chats)`

Enable `setting(chat.agentHost.multipleChatProviders.enabled)` (off by default) to keep related chats together while using different harnesses in the {% data variables.copilot.agents_window %}. For example, implement a change in a {% data variables.product.prodname_copilot_short %} chat and review it in a {% data variables.product.prodname_anthropic_claude_short %} chat within the same session.

Choose the harness in the new nested session's picker before sending the first prompt. Available harnesses depend on their [setup requirements and organization policies](/docs/agents/run/agent-harnesses.md#requirements-and-setup).

Each chat uses its own harness's model options and permission controls. Changing one chat's model or permissions doesn't change the other chats. Each chat retains its harness, model, and permission settings after restarting {% data variables.product.prodname_vscode_shortname %}.

### Fork a chat session

A fork retains the source conversation's history so you can explore an alternative without losing the original discussion. Type `/fork` to copy the full conversation, or hover over an earlier request and select **Fork Conversation** to include only the requests through that checkpoint.

![Screenshot showing the Fork Conversation button in the checkpoint toolbar in the {% data variables.copilot.chat_view %}.](../../images/chat-checkpoints/chat-fork-conversation.png)

In multi-chat {% data variables.product.prodname_copilot_short %} sessions in the {% data variables.copilot.agents_window %}, the fork opens as a nested session. In single-chat sessions and harnesses without multiple-chat support, it opens as a separate session. A {% data variables.product.prodname_copilot_short %} worktree session's fork uses the original worktree, so forking doesn't isolate code changes.

In a [mixed-harness session](#use-different-harnesses-in-a-session), a fork keeps the source chat's harness, model, and permission settings, even if the parent session uses another harness.

Supported Agent Host sessions, such as {% data variables.product.prodname_copilot_short %}, also accept these forms in either interface:

| Command | Result |
|---|---|
| `/fork <title>` | Name the fork without sending a prompt. |
| `/fork prompt <prompt>` | Fork and immediately send the prompt and attached context. |

For example:

```prompt
/fork prompt Compare this design with an event-driven approach. Do not change any files.
```

A prompted fork uses the source conversation's agent and model, not new input-picker selections. An explicit title is retained. Otherwise, the fork can receive an automatically generated title based on the original title and new prompt.

### Ask side questions

When asking about a specific part of a response, choose whether to keep the follow-up in the current conversation or start a side chat. Side chats are available in supported {% data variables.product.prodname_copilot_short %} and {% data variables.product.prodname_anthropic_claude_short %} sessions in both interfaces.

{% tabs id="chat-surface" %}
{% tab label="{% data variables.copilot.agents_window %}" %}

Select text in an agent response to open the selection menu (Experimental), then choose:

* **Quote**: Append the selected text as a Markdown block quote to the current chat input, preserving any existing draft. Add your question and send it to continue in the same conversation. Selecting **Quote** doesn't automatically send a message.
* **Ask in a Side Chat**: Enter your question in **Ask Question** and press `kbstyle(Enter)`. A new side chat opens beside the source conversation with the selected fragment as context.

If the selection shows **Ask Question** directly, enter the question there to start a side chat. The `setting(chat.agentSessions.responseSelectionMenu.enabled)` setting controls whether the selection menu appears and is on by default.

<!-- TODO: Replace agents-window-side-chat.png with a screenshot showing selected response text and the Ask in a Side Chat and Quote menu actions. -->

{% /tab %}
{% tab label="{% data variables.copilot.chat_view %}" %}

Select text in an agent response, right-click it, and select **Ask in Side Chat**. Enter your question in **Ask Question** and press `kbstyle(Enter)`. The side chat opens in an adjacent editor. Unlike the {% data variables.copilot.agents_window %}, selecting text doesn't automatically open a menu.

{% /tab %}
{% /tabs %}

In either interface, you can also type `/btw <question>` to start a side chat from the latest turn, including a response in progress, without selecting a fragment.

A side chat inherits the source conversation's agent, model, and context through the source turn. Inherited messages aren't shown in its transcript. The question and answer stay in the side chat rather than the source conversation. Side chats favor explanation unless you ask for changes or actions.

Side chats aren't available for Local harness sessions `feature(local-harness)` or sessions from the {% data variables.product.prodname_openai_codex %} extension.

## Monitor progress and switch conversations

Use the sessions list to check session status, harness, and file changes. Select a session to inspect its response or provide input. Before integrating its work, [review the code edits and validate the result](/docs/agents/run/review-code-edits.md).

For sessions with multiple chats, progress and unread indicators belong to each chat. The session remains in progress while any chat is working, and the session header **Changes** pill combines their edits.

{% tabs id="chat-surface" %}
{% tab label="{% data variables.copilot.agents_window %}" %}

Select a nested session in the list or, in the **Multiple** presentation, select its chat tab. Use the **Chats** dropdown to show or hide chats. To reopen the last closed chat, press `kb(sessions.chatCompositeBar.reopenLastClosedChat)`.

To rename a chat, select **Rename** from its tab's context menu. Chat titles are independent of the session title.

To keep conversations visible together, [arrange chat tabs in split groups](/docs/agents/run/agents-window-configuration.md#arrange-chat-tabs-and-groups). For separate top-level sessions, [arrange sessions in a grid](/docs/agents/run/agents-window-configuration.md#arrange-sessions-in-a-grid).

{% /tab %}
{% tab label="{% data variables.copilot.chat_view %}" %}

Show the sessions list in the [side-by-side layout](/docs/agents/run/chat-view.md#sessions-list-layout), expand the main chat row, and select a nested session. Select the main row to return to the main conversation. Each chat retains its messages and unsent draft when you switch.

Right-click a nested session and select **Open as Editor** for an editor tab, or **Open to the Side** for another editor group.

<!-- TODO: Add a screenshot showing the editor's Sessions view with an expanded main chat, two nested sessions, and the selected nested session's conversation in the Chat view. -->

Side chats also appear beneath their parent in the sessions list. Use the {% data variables.copilot.agents_window %} to view [read-only subagent chats](/docs/agents/run/subagents.md#agents-window).

{% /tab %}
{% /tabs %}

For optional ways to keep track of work, configure [application icon badges (Preview)](/docs/agents/run/agents-window-configuration.md#monitor-sessions-from-the-application-icon-preview) or the [title-bar status indicator (Experimental)](/docs/agents/run/chat-view.md#session-status-indicator-experimental).

To have an agent create sessions, read another conversation's context, or send follow-up messages, see [Coordinate work across sessions with tools](/docs/agents/run/tools.md#coordinate-work-across-sessions).

## Keep long conversations focused

The context window control in the chat input shows how much context the active chat uses. Hover over it for token counts, a category breakdown, and the session's total AI credits. Available context depends on the model.

![Screenshot showing the context window usage control in the {% data variables.copilot.chat_view %} input.](../../../chat/images/copilot-chat/chat-context-window-control.png)

### Compact conversation context

Compaction summarizes earlier history to free context space and reduce tokens sent with subsequent requests. Conversations compact automatically when the context window fills. To turn this off, set `setting(github.copilot.chat.summarizeAgentConversationHistory.enabled)` to `false`.

For manual compaction in Local, {% data variables.product.prodname_copilot_short %}, or {% data variables.product.prodname_anthropic_claude_short %} sessions:

* Type `/compact`, optionally adding what to retain, such as `/compact focus on the database schema decisions`.
* Select the context window control, then **Compact Conversation**.

For a fresh conversation instead of a summary, [start a nested session or a new session](#start-a-new-or-related-conversation). In the {% data variables.copilot.chat_view %}, you can also enter `/clear` to archive the current chat and immediately open a new chat using the same session target. In the {% data variables.copilot.agents_window %}, select **New Session** to start fresh and **Mark as Done** when you finish the earlier session. None of these actions revert saved files, custom instructions, or persistent memory. To undo code changes, [review and revert them](/docs/agents/run/review-code-edits.md).

Stable context and forks can preserve prompt caching to reduce cost and latency. Learn about [AI credit usage](/docs/agents/guides/optimize-usage.md) and use the [Cache Explorer](/docs/agents/agent-troubleshooting/cache-explorer.md) to investigate cache hits.

## Organize sessions

Keep related work together or prioritize what needs attention without finishing the session:

* [Pin sessions and create custom groups](/docs/agents/run/sessions/organize-sessions.md#pin-and-group-sessions) to keep related tasks accessible.
* [Triage sessions with Inbox mode](/docs/agents/run/sessions/organize-sessions.md#triage-sessions-with-inbox-mode) to acknowledge or defer work without archiving it.
* [Move chats between sessions](/docs/agents/run/sessions/organize-sessions.md#move-chats-between-sessions-experimental) to reorganize conversations without changing their working folders.

## Finish and restore sessions

Choose the action that matches what you want to keep:

| Action | Effect |
|---|---|
| Close a chat tab | Hide the conversation without deleting it. Reopen it when needed. |
| [Acknowledge](/docs/agents/run/sessions/organize-sessions.md#acknowledge-defer-or-finish-work) | Clear current Inbox activity without stopping, marking read, or archiving the session. Unpinned sessions move to **Acknowledged** until new activity or a new notification. |
| Archive or mark as done | Remove completed work from the active list while retaining its conversation. Worktree or container resources can be removed as described below. |
| Delete | Permanently remove the conversation. Associated worktrees or containers can also be removed. |

### Archive sessions

1. Hover over the session and select **Archive** ({% data variables.copilot.chat_view %}) or **Mark as Done** ({% data variables.copilot.agents_window %}).

1. To find it later, select the **Archived** or **Done** list filter.

1. To continue, right-click the session and select **Unarchive** ({% data variables.copilot.chat_view %}) or **Restore** ({% data variables.copilot.agents_window %}).

![Screenshot showing the archive action for an agent session in the sessions list.](../../images/agents-overview/agent-sessions-archive.png)

For a worktree session, archiving commits uncommitted changes to the session branch before removing the worktree folder. If changes can't be preserved or the folder can't be removed, the worktree remains. The branch and commits are retained, so restoring re-creates the worktree.

For a [project Dev Container](/docs/agents/run/dev-containers.md#use-your-projects-dev-container), marking done removes the container when no other session or draft uses it, and restoring starts a replacement container. Marking a session done doesn't remove a [standalone Dev Container](/docs/agents/run/dev-containers.md#create-a-container-without-a-project-experimental). Manage standalone containers in **Remote Environments**.

> [!NOTE]
> A Local session automatically archived by [enterprise runtime policy enforcement](/docs/enterprise/manage-ai-settings.md#runtime-policies-and-harness-selection) remains read-only while the policy applies. Continue in its replacement {% data variables.product.prodname_copilot_short %} session instead.

### Mark an individual chat as done

In the {% data variables.copilot.agents_window %}, expand the parent session, right-click an additional chat, and select **Mark as Done**. This hides it from the active list and closes its tab without affecting the parent or other chats. Its title and transcript are preserved after reload.

To restore it, select the global **Done** filter or right-click the parent and select **Show Done Chats**. Right-click the done chat and select **Restore**.

Main chats, side chats, and subagent chats can't be marked done independently.

### Delete sessions

> [!CAUTION]
> Deletion is permanent. Integrate or commit worktree changes first: uncommitted files that exist only in a removed worktree can be lost. To hide a session without deleting it, archive it instead.

Right-click a session and select **Delete**. For {% data variables.product.prodname_copilot_short %} harness sessions, this also removes associated worktrees created for the session while keeping any shared worktree in use by another session. For a [project Dev Container](/docs/agents/run/dev-containers.md#use-your-projects-dev-container), deletion removes the container when unused. A [standalone Dev Container](/docs/agents/run/dev-containers.md#create-a-container-without-a-project-experimental) persists until you delete it in **Remote Environments**.

To delete an individual chat in the {% data variables.copilot.agents_window %} **Multiple** presentation, select **Delete Chat** in its tab's context menu, or press `kb(sessions.chatCompositeBar.deleteChat)` while it has focus.

### Clean up session worktrees

Archive or mark a session done to finish its conversation without deleting its history. To reclaim disk space from multiple inactive sessions or leftover worktrees, use **Chat: Open Worktree Cleanup**. Marking a session done doesn't guarantee that its worktree was removed.

For the shared procedure in the regular editor window and {% data variables.copilot.agents_window %}, including remote hosts, preservation rules, and failures, see [Clean up session worktrees](/docs/agents/run/worktrees.md#clean-up-session-worktrees).

### Automatically clean up merged sessions

`feature(automatic-session-cleanup)`

For {% data variables.product.prodname_copilot_short %}, {% data variables.product.prodname_anthropic_claude_short %}, and the [experimental {% data variables.product.prodname_openai_codex_short %} integration](/docs/agents/run/agent-harnesses.md#codex), configure two separate inactivity periods. Both default to `0` (off). Use positive whole numbers of days, with `15` recommended:

* `setting(chat.agentSessions.autoMarkAsDoneMergedSessionsAfterDays)`: Days before an eligible session is automatically marked done.
* `setting(chat.agentSessions.autoDeleteMarkedAsDoneMergedSessionsAfterDays)`: Grace period after automatic completion before permanent deletion.

Eligible sessions aren't in progress, exceed the inactivity threshold, have at least one merged pull request, and have no related open pull requests. External sessions aren't eligible. Checks run at startup and hourly while either setting is on.

Only automatically completed sessions qualify for automatic deletion. Manually completed sessions don't qualify. Restoring an automatically completed session clears its deletion eligibility.

Unlike manual archiving, automatic cleanup removes a worktree only if its branch tracks an upstream and has no outgoing commits or uncommitted changes. Unknown Git state or unmet conditions retain the worktree. It is never force-removed.

When a merged pull request makes a session eligible, **Configure Automatic Cleanup** in the **Mark as Done** suggestion opens both settings without turning them on.

To retain or share conversation content separately, [export a chat as JSON or copy messages as Markdown](/docs/agents/run/sessions/session-history.md#export-or-copy-a-conversation). Review the contents before sharing.

## Move a chat to another folder or worktree

In the {% data variables.copilot.agents_window %}, continue a task in another folder or a new worktree without losing its conversation history. This requires a single-chat Agent Host session with one local folder. Use the {% data variables.product.prodname_copilot_short %} harness, or [{% data variables.product.prodname_openai_codex_short %} (Experimental)](/docs/agents/run/agent-harnesses.md#codex) in Interactive mode.

Ask the agent to move the chat. There isn't a separate move button:

```prompt
Move this chat to <absolute folder path> and continue the current task there.
```

The destination must be on the same host. To isolate implementation before making changes, request a new worktree instead:

```prompt
Continue this task in a new Git worktree of the current repository before implementing it.
```

Confirm the destination and whether to use it directly or create a worktree. Review tool approvals and Workspace Trust requests. The agent finishes its turn and moves the chat. Wait for the workspace-change notice and automatic continuation before sending more prompts.

A folder move uses the destination's existing files, without moving or copying the original files. A new worktree starts from committed Git state and requires at least one commit. Uncommitted changes stay in the original folder, except files copied by configured worktree include rules. See [code isolation prerequisites and file-copy behavior](/docs/agents/run/agent-harnesses.md#choose-code-isolation).

## Related resources

* [Understand sessions and chats](/docs/agents/concepts/sessions.md)
* [Use chat to send and steer requests](/docs/chat/chat-overview.md)
* [Delegate two tasks without mixing their changes](/docs/agents/guides/delegate-two-tasks.md)
