---
ContentId: d5f8a2c1-3e7b-4a9d-b6c4-8f2e1a3d5c7b
DateApproved: 12/15/2026
MetaDescription: Use AI beside your code in the {% data variables.copilot.chat_view %}, ask questions, run agents, and choose a layout.
---
# Use the {% data variables.copilot.chat_view %}

The {% data variables.copilot.chat_view %} runs agents beside your code in the main {% data variables.product.prodname_vscode %} window. Use it when you want to collaborate over code in the current workspace while keeping the editor, debugger, tests, terminals, extensions, and notebooks available alongside the conversation.

Start with a question about your project, ask for a change when you're ready, and inspect the result alongside your code. This article shows how to open the {% data variables.copilot.chat_view %}, start a session, customize the layout around your editor, and isolate parallel tasks in worktrees. To compare this approach with coordinating tasks in the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md), see [Choose how you work](/docs/agents/overview.md#choose-how-you-work).

<div class="docs-action" data-show-in-doc="false" data-show-in-sidebar="true" title="Get started with agents">
Follow a hands-on tutorial to build an app with AI agents in {% data variables.product.prodname_vscode_shortname %}.

* [Start agentic coding tutorial](/docs/agents/agents-tutorial.md)

</div>

## Prerequisites

* {% data variables.product.prodname_vscode %} installed. [Download {% data variables.product.prodname_vscode_shortname %}](/download).
* Access to an AI model through a supported setup:
    * For models provided by {% data variables.product.prodname_copilot %}, [set up {% data variables.product.prodname_copilot %} in {% data variables.product.prodname_vscode_shortname %}](/docs/setup/copilot.md).
    * To use {% data variables.product.prodname_anthropic_claude %}, {% data variables.product.prodname_openai_codex %}, or your own model credentials for supported workflows, review the [agent harness authentication options](/docs/agents/run/agent-harnesses.md#requirements-and-setup) and [language model setup](/docs/agent-customization/language-models.md).

> [!NOTE]
> {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} harnesses are disabled when [{% data variables.product.prodname_copilot_short %} enterprise-managed settings apply](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability), unless your administrator explicitly permits them. Contact the IT team that deployed the settings to discuss access.

## Open the {% data variables.copilot.chat_view %}

The {% data variables.copilot.chat_view %} opens in the Secondary Side Bar, next to your editor. To open the {% data variables.copilot.chat_view %}, use one of the following methods:

* Select the **Toggle Chat** icon in the {% data variables.product.prodname_vscode_shortname %} title bar, or open its dropdown menu and select **Open Chat**.

* Use the keyboard shortcut `kb(workbench.action.chat.open)`.

* Run `code chat` from the command line to start chat from outside {% data variables.product.prodname_vscode_shortname %}. Learn more about [starting chat from the command line](/docs/configure/command-line.md#start-chat-from-the-command-line).

## Interface overview

The {% data variables.copilot.chat_view %} keeps the agent beside your code so you can prompt, inspect diffs, and edit in the same window. Each session is a saved conversation for a task in the current workspace, so you can leave and return later. Sessions from other workspaces aren't listed here. Use the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) to work across projects.

The {% data variables.copilot.chat_view %} has three main areas:

* **Sessions list**: at the top or side of the view, where you find, switch between, and manage sessions for the current workspace. Learn more about [finding and resuming sessions](/docs/agents/run/sessions/manage-sessions.md#find-and-resume-a-session).

* **Chat conversation**: in the center, where you read responses, inspect tool activity, and open changed files.

* **Chat input**: at the bottom, where you enter prompts, attach context, and configure how the session runs.

At narrower widths, the sessions list appears when no conversation is open and switches to the conversation once you select or start a chat. Widen the view to show both side by side.

![Screenshot showing the {% data variables.copilot.chat_view %} in side-by-side layout with the sessions list, conversation, and chat input controls.](../images/chat-view/chat-view-overview-202611301.png)

> [!TIP]
> To inspect a chat response with a keyboard or screen reader, run **Open Accessible View** (`kb(editor.action.accessibleView)`). Learn more about the [Accessible View](/docs/configure/accessibility/accessibility.md#accessible-view).

## Start a session

1. Open the project you want to work on and select **New Chat** (`+`) or press `kb(workbench.action.chat.newChat)`.

1. Keep the default input settings to start right away, or adjust the controls at the bottom of the chat input before sending your first prompt. Available choices depend on your account, installed providers, and organization policies.

    | Control | Example value | What it chooses |
    |---------|---------------|-----------------|
    | **Session Target** | **Copilot** | The [agent harness](/docs/agents/run/agent-harnesses.md#compare-agent-harnesses) (the runtime, tools, and workflow around the model). |
    | **Agent** | **Agent** | The built-in or custom agent role that determines how requests are handled. |
    | **Language model** | **Copilot Fusion**, **Standard** | Automatically selects a model. If the picker shows **Auto** instead, use **Auto**. |
    | **Permissions** | **Manual permissions** | Whether tool actions and terminal commands ask for your approval before running. |

    For a first coding task, follow the [agents quickstart](/docs/agents/quickstart.md) with **Copilot**, **Agent**, **Copilot Fusion** at **Standard** (or **Auto** if shown), and **Manual permissions**. For other tasks, see [Choose a model for your task](/docs/agents/guides/choose-a-model.md).

1. Enter a question or describe the task, and press `kb(workbench.action.chat.submit)`. For example, start with a read-only question about your workspace:

    ```prompt
    Explain how authentication works in this project and list the key files.
    ```

Once a session is running, use [chat interaction controls](/docs/chat/chat-overview.md) to attach context, steer or stop requests, and navigate responses, and see [Review and revert agent changes](/docs/agents/run/review-code-edits.md) to inspect diffs or keep and undo edits. In a [remote workspace](/docs/remote/remote-overview.md), the session uses that project's remote files and tools automatically.

## Customize the {% data variables.copilot.chat_view %} layout

You can open chats in several places within the main {% data variables.product.prodname_vscode_shortname %} window:

* **Side bar** (default): select **New Chat** (`+`) > **New Chat**, or run the **Chat: New Chat** command. Best for keeping chat visible alongside your code.

* **Editor tab**: select **New Chat** (`+`) > **New Chat Editor**, or run the **Chat: New Chat Editor** command. Best for giving chat more space or comparing sessions side by side.

* **Separate window**: select **New Chat** (`+`) > **New Chat Window**, or run the **Chat: New Chat Window** command. Best for multi-monitor setups.

You can also adjust the {% data variables.copilot.chat_view %} within the workbench:

* **Maximize or restore**: select **Maximize Secondary Side Bar** in the {% data variables.copilot.chat_view %} title bar to expand chat across the window, or select it again to restore the previous size.
* **Hide while work runs**: press `kb(workbench.action.toggleAuxiliaryBar)` to hide or show the Secondary Side Bar without interrupting an active session.
* **Move the view**: drag the **Chat** view tab to the Primary Side Bar or Panel to dock it where you prefer.

### Sessions list layout

Use the orientation toggle in the top-right corner of the **Sessions** header or `setting(chat.viewSessions.orientation)` to switch how the sessions list appears:

* **Stacked** (`stacked`): The sessions list displays above the chat input when no conversation is open. Select a session to open it, then use the back button to return to the list.
* **Side by Side** (`sideBySide`, default): The sessions list stays visible next to the conversation when the view is wide enough, falling back to stacked when narrow.

To hide or show the list, right-click in an empty chat and toggle **Show Sessions**, or configure `setting(chat.viewSessions.enabled)`. For filters, session actions, and switching between nested chats within a multi-chat session, see [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md).

### Open session chats in another area (Experimental)

By default, selecting a session opens its conversation inside the {% data variables.copilot.chat_view %}. To open conversations in another area of a local editor window instead, select **More Actions** (`...`) > **Show Chat In** in the {% data variables.copilot.chat_view %} title bar, or configure `setting(chat.viewSessions.openChatIn)`:

* **Chat Panel** (`chatPanel`, default): Open the conversation in the {% data variables.copilot.chat_view %}.
* **Chat Area** (`chatArea`): Open the conversation in a dedicated chat area beside the {% data variables.copilot.chat_view %}, which then shows only the sessions list. Requires `setting(chat.viewSessions.orientation)` set to `sideBySide`.
* **Editor Area** (`editorArea`): Open the conversation as an editor tab, revealing an already-open tab when selected again. In {% data variables.product.prodname_vscode_shortname %} Insiders, new chats also open as editors and the {% data variables.copilot.chat_view %} shows only the sessions list.

Switch back to `chatPanel` to return to the default layout or work with [legacy Local harness](/docs/agents/run/agent-harnesses.md) sessions.

### Session status indicator (Experimental)

Use `setting(chat.agentsControl.enabled)` to control how the agent status indicator appears in the title-bar command center so you can check sessions without switching views:

* `compact` (default): Replaces the command center search box with a compact agent status indicator and unified chat control.
* `badge`: Shows the agent status as a badge next to the command center.
* `hidden`: Hides the agent status indicator from the title bar.

Any value other than `hidden` automatically enables `setting(window.commandCenter)`. Showing unread and in-progress session counts also requires `setting(chat.viewSessions.enabled)`.

![Screenshot showing the compact agent status indicator highlighted in the title-bar command center.](../images/chat-view/chat-view-status-indicator-2026113001.png)

When sessions have unread replies or running agents, status badges appear inside the indicator:

* Select the **unread sessions badge** to filter the sessions list to conversations with new messages.
* Select the **in-progress sessions badge** to filter to sessions with running agents.
* Select the **Toggle Chat** dropdown icon for chat and session management options.

## Continue in another interface

When you want to coordinate work across projects, move from the editor window to the {% data variables.copilot.agents_window %} without restarting supported tasks:

* **Hand off the active session**: For a supported {% data variables.product.prodname_copilot_short %} session, select **More Actions** (`...`) > **Open in Agents Window** in the {% data variables.copilot.chat_view %} title bar.
* **Open the workspace in the {% data variables.copilot.agents_window %}**: Select **Open in Agents** in the application title bar to hand off your current local folder or multi-root workspace to a new session, or focus an already-open {% data variables.copilot.agents_window %} and select an existing supported session from the sessions list.

Review the [supported session types and continuation steps](/docs/agents/run/sessions/manage-sessions.md#continue-between-the-chat-view-and-agents-window) first: [legacy Local harness](/docs/agents/run/agent-harnesses.md) sessions and sessions from the {% data variables.product.prodname_openai_codex %} extension remain editor-only.

To work from a terminal instead, [start a {% data variables.copilot.copilot_cli_short %} session](/docs/agents/run/sessions/manage-sessions.md#start-a-copilot-cli-session) or [continue a CLI session in {% data variables.product.prodname_vscode_shortname %}](/docs/agents/run/sessions/manage-sessions.md#continue-a-cli-session-in-vs-code-experimental).

You can also keep using [inline suggestions](/docs/editing/ai-powered-suggestions.md) as you type, or use [inline chat](/docs/chat/inline-chat.md) for a focused edit. These approaches complement the conversation rather than replace it.

## Work in separate worktrees

`feature(editor-worktrees)`

Keep changes from parallel agent tasks separate without opening another editor window. Each chat can work in its own Git worktree, and the editor's folder location follows the chat you open. For isolation choices, starting code, and dependency setup, see [Work with agents in worktrees](/docs/agents/run/worktrees.md).

This workflow requires {% data variables.product.prodname_vscode_shortname %} Insiders, a single local Git folder with at least one commit, and a harness that supports worktree isolation, such as {% data variables.product.prodname_copilot_short %}.

1. Enable `setting(chat.editorWindow.enableWorktree)`, which is off by default.
1. Start a new chat and choose your harness.
1. Select **New Worktree** before sending the first prompt. If the chat input shows a folder picker, open it to select **New Worktree**.
1. Describe the task and send your prompt. The chat works in a new worktree on its own branch, separate from your original folder.

If the **Work in Parallel** callout appears, choose **Use New Worktree** to separate the task's changes, or **Continue in Folder** to share the folder. Later new chats use your answer as their default.

### Switch between your folder and worktrees

With editor worktree support enabled, a single editor window switches between your original project folder and any session worktree. Explorer and Source Control always show the files, changes, and Git branch for the active folder or worktree.

You can switch in two ways:

* **Switch from a chat**: Open a chat from the sessions list to switch the editor to that chat's folder or worktree.
* **Switch from the Status Bar**: Select **Folder Location** in the Status Bar and choose your original folder or an entry under **Worktrees**. The {% data variables.copilot.chat_view %} reopens the last unarchived chat used there.

Check the active folder or worktree in the Status Bar before editing files or committing changes.

![Screenshot showing the Folder Location menu with two worktrees and the current worktree identified in the menu and Status Bar.](../images/chat-view/editor-worktree-location-2026112301.png)

Switching between your folder and a worktree only changes what the editor shows. It doesn't merge changes. When a task is ready, [review and integrate the worktree changes](/docs/agents/run/worktrees.md#review-and-integrate-changes), and [clean up inactive worktrees](/docs/agents/run/worktrees.md#clean-up-session-worktrees) when you no longer need them.

> [!IMPORTANT]
> Switching the editor to another folder or worktree doesn't move running terminals, tasks, or debug sessions:
>
> * **Terminals**: Existing terminals keep their previous working directory. Check a terminal's directory before running commands, or open a new terminal after switching.
> * **Debug sessions and tasks**: When you switch manually by opening a chat or selecting **Folder Location**, {% data variables.product.prodname_vscode_shortname %} prompts you to stop affected debug sessions and tasks with **Stop and Switch**. When the editor switches automatically (for example, right after a new chat creates its worktree), existing debug sessions and tasks can remain running in the previous folder.

## Next steps

* [Work with chat messages and responses](/docs/chat/chat-overview.md): send and steer requests, add context, and navigate a conversation.
* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md): organize, archive, fork, and continue sessions across interfaces.
* [Use the {% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md): work with agents across multiple projects.
