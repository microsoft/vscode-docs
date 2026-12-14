---
ContentId: 8b38ebbb-831f-43ba-8285-93846b7cb135
DateApproved: 12/15/2026
MetaDescription: Configure accounts, models, layout, settings, extensions, and editors in the {% data variables.copilot.agents_window %}.
---
# Configure the {% data variables.copilot.agents_window %}

The {% data variables.copilot.agents_window %} uses the AI providers and accounts configured in {% data variables.product.prodname_vscode_shortname %}. It shares settings and the default profile with the main {% data variables.product.prodname_vscode_shortname %} window. This article describes the shared account options and the window-specific layout, editor, setting, and extension configuration.

For instructions about starting and working with sessions, see [Use the {% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md).

## Manage AI providers and accounts

The {% data variables.copilot.agents_window %} uses the accounts and model credentials available in {% data variables.product.prodname_vscode_shortname %}:

* **GitHub Copilot**: select the account icon in the top-right corner, and then sign in to GitHub. To switch accounts, sign out and then authenticate with a different GitHub account.
* **Claude**: configure a Claude API key or another supported bring-your-own-key (BYOK) option for Claude.
* **Codex**: select the account icon, and then select **Sign in to ChatGPT**.
* **Bring your own key (BYOK)**: add a model in the Language Models editor and enable `setting(chat.agentHost.byokModels.enabled)` to make it available in the desktop {% data variables.copilot.agents_window %}. Learn how to [configure BYOK models](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key).

For account requirements, billing options, and integration setup, see [Agent harness requirements and setup](/docs/agents/run/agent-harnesses.md#requirements-and-setup).

> [!NOTE]
> Claude and Codex harnesses are disabled when [{% data variables.product.prodname_copilot_short %} enterprise-managed settings apply](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability), unless your administrator explicitly permits them. Separate provider credentials don't override that restriction. Contact the IT team that deployed the settings to discuss access.

<a name="open-without-github-sign-in-experimental"></a>

{% data variables.product.prodname_anthropic_claude_short %}, ChatGPT-backed {% data variables.product.prodname_openai_codex_short %}, and BYOK models can run in the desktop {% data variables.copilot.agents_window %} without {% data variables.product.prodname_github %} sign-in when you configure the supported provider credentials. If no provider is configured, select **Add Models** or **Sign In** in the window. Features that require {% data variables.product.prodname_github %} authentication prompt you to sign in when needed. The browser-based {% data variables.copilot.agents_window %} always requires {% data variables.product.prodname_github %} sign-in.

## Configure settings for the {% data variables.copilot.agents_window %}

The {% data variables.copilot.agents_window %} shares all of your {% data variables.product.prodname_vscode_shortname %} settings. To use different behavior in the {% data variables.copilot.agents_window %} and the editor window, override individual settings for the {% data variables.copilot.agents_window %} without affecting the main {% data variables.product.prodname_vscode_shortname %} setup.

To override a setting for the {% data variables.copilot.agents_window %} only, edit your settings file and scope the value under the {% data variables.copilot.agents_window %} section. Open the Settings editor (`kb(workbench.action.openSettings)`) from the {% data variables.copilot.agents_window %} to see which scope a setting applies to.

![Screenshot showing the Settings editor open in the {% data variables.copilot.agents_window %}, with the different scopes for settings highlighted.](../images/agents-window/agents-window-settings.png)

### Configure word wrap for code editors

`feature(agents-window-word-wrap)`

Control how code editors in the {% data variables.copilot.agents_window %} wrap long lines with `setting(sessions.editor.wordWrap)`. This setting has the following values:

* `inherit` (default): Follow the `setting(editor.wordWrap)` setting.
* `on`: Wrap lines at the editor viewport width.
* `off`: Never wrap lines.

To change this setting from a code editor, select **More Actions** (**...**) > **Word Wrap**. To temporarily override word wrapping for the current file, use `kb(editor.action.toggleWordWrap)`. This keyboard shortcut doesn't change `setting(sessions.editor.wordWrap)`.

This setting doesn't affect diff editors in the **Changes** view. To configure word wrapping in those editors, see [Configure word wrap in diff editors](/docs/agents/run/review-code-edits.md#configure-word-wrap-in-diff-editors).

## Configure the new-session experience

### Personalize the welcome heading (Experimental)

Enable `setting(sessions.chat.experimental.welcomePhrases)` to show a rotating welcome phrase above the new-session composer in the {% data variables.copilot.agents_window %}.

To personalize the heading, select the pencil icon (**Customize Welcome Message...**), and then choose one of the following options:

* **Name**: Set the name used in welcome phrases. Clear the name to use the first name from your GitHub profile when available, or omit the name when your profile doesn't include one. You can also set the name with `setting(sessions.chat.experimental.welcomeName)`. The name syncs across devices.
* **Phrases**: Open `setting(sessions.chat.experimental.welcomeMessages)` to add custom phrases or replace the default phrases.

The following example adds two custom phrases to the default phrases:

```json
"sessions.chat.experimental.welcomeMessages": {
    "mode": "append",
    "phrases": ["Ready, {name}?", "Let's ship it"]
}
```

Set `mode` to `append` to use your phrases and the default phrases, or set it to `replace` to use only your phrases. Use `{name}` anywhere in a phrase to insert the configured or GitHub profile name. If no name is available, {% data variables.product.prodname_vscode_shortname %} removes the placeholder and its adjoining separator.

To hide the heading, right-click it and select **Hide Welcome Message**. This action turns off `setting(sessions.chat.experimental.welcomePhrases)`. Re-enable the setting to show the heading again.

When screen reader optimized mode is active, the heading is announced once when the composer appears. Turn off `setting(accessibility.verbosity.newSessionWelcome)` to omit the announcement.

### Focus the workspace and harness pickers

With the unified workspace picker enabled, use `kb(sessions.focusNewSessionWorkspacePicker)` to focus the workspace picker or `kb(sessions.focusNewSessionHarnessPicker)` to focus the harness picker. To assign a keybinding, use the **Configure Keybinding** action in the picker's context menu.

### Configure isolation defaults

The `setting(sessions.useWorktree)` setting controls the initial isolation choice for a workspace that hasn't started a session before. After you start a session, {% data variables.product.prodname_vscode_shortname %} remembers that workspace's isolation choice instead. The branch selection isn't remembered.

For dependencies and ignored files, see [Prepare a worktree](/docs/agents/run/worktrees.md#prepare-a-worktree).

By default, the **Chats** group remains visible in the sessions list even when empty. Set `setting(sessions.list.showEmptyDefaultGroups)` to `false` to hide empty default groups.

## Adjust the window layout

### Arrange chat tabs and groups

For sessions that support [multiple chats](/docs/agents/run/sessions/manage-sessions.md#run-multiple-chats-in-a-session), use `setting(sessions.showChatTabs)` to choose how conversations appear:

* **Multiple**: Show each open chat as a tab, with optional split groups.
* **Single**: Show the active chat as the session view. Selecting a nested session replaces the unpinned chat pane. A chat explicitly opened to the side stays visible, and closing the last nested session pane doesn't reopen the main chat.

In **Multiple**, arrange chat groups with the mouse or keyboard:

* Drag a tab to the center of another group to move it there.
* Drag a tab to a group's left, right, top, or bottom edge to create a group in that direction.
* Run **Sessions: Split Chat Group Right**, **Sessions: Split Chat Group Down**, **Sessions: Move Chat to Previous Group**, or **Sessions: Move Chat to Next Group** from the Command Palette (`kb(workbench.action.showCommands)`).
* Press `kb(sessions.focusPreviousChatGroup)` or `kb(sessions.focusNextChatGroup)` to move focus between groups.

Moving or closing the last chat in a group closes that group and expands the remaining groups. Visible and hidden chats, their history, group assignments, active chats, and split sizes are restored when you switch sessions or reload the window.

To arrange separate top-level sessions instead, see [Arrange sessions in a grid](#arrange-sessions-in-a-grid).

To hide the sessions sidebar, select **Toggle Sidebar** in the top-left corner or press `kb(workbench.action.toggleSidebarVisibility)`.

### Arrange sessions in a grid

To keep two sessions visible, right-click a session in the list and select **Open to the Side**. To start another session without replacing the current pane, hold `kbstyle(Alt)` (`kbstyle(Option)` on macOS) and select **New Session**.

Drag a session to the top, bottom, left, or right edge of another session to create a horizontal or vertical split. Drag a session onto the middle of another pane to swap places if it is already open in the grid, or replace the pane otherwise. A placement preview shows where the session appears.

<video src="../images/agents-window/sessions-grid.mp4" title="Video showing agent sessions arranged in a grid in the {% data variables.copilot.agents_window %}." autoplay loop controls muted></video>

Only one pane is active at a time. Selecting another session in the list replaces an unpinned active view.

Use the session header's **Session Layout** menu (available with multiple panes or a single session with split chats) or the following keyboard shortcuts to arrange and resize panes:

| Action | Shortcut | Behavior |
|--------|----------|----------|
| Move pane | `kb(sessions.moveSessionLeft)`, `kb(sessions.moveSessionRight)`, `kb(sessions.moveSessionUp)`, `kb(sessions.moveSessionDown)` | Swap the focused pane with its neighbor (including detached chats), keeping grid shape and pane sizes. |
| Dock pane | `kb(sessions.dockSessionLeft)`, `kb(sessions.dockSessionRight)`, `kb(sessions.dockSessionUp)`, `kb(sessions.dockSessionDown)` | Dock the focused pane beside its neighbor, changing the grid shape or stacking side-by-side panes. |
| Reset sizes | `kb(sessions.evenSessionSizes)` | Give all session panes and split chat groups equal sizes without changing their arrangement. |
| Maximize or restore | `kb(sessions.chatCompositeBar.toggleMaximize)` | Expand the focused pane to fill the grid, or restore its size. Also available from **Maximize** and **Restore Size** in the session header. |

To control how pane sizes adjust automatically as panes open, move, or close, configure `setting(sessions.splitSizing)`:

* `split` (default): A new pane takes half of the pane it opens next to, and closing a pane gives its space to a neighbor.
* `distribute`: Panes in the affected row or column get equal sizes automatically. Saved layouts keep their sizes.

### Open chats in separate windows

`feature(agents-window-chat-windows)`

To keep a conversation and its files on another display, enable `setting(sessions.chatWindows.enabled)`, then right-click a session or chat in the sessions list and select **Open in** > **New Window**. The setting is on by default in Insiders.

You can also drag a chat tab or session title out of the window to open it separately, or into another chat window to move it there.

Use **Configure Layout** in the new window's title bar to show chat and editors side by side or stacked. In the stacked layout, run **Agents: Toggle Chat Conversation** from the Command Palette to hide the conversation and keep only the input visible.

To rearrange content, hover over the top edge of a chat, editor, or terminal area to reveal its layout handle. Drag the handle to an edge of another area, using the placement preview to choose its new position.

To move the window's chats and editors back to the main window, select **More Actions** (**...**) > **Move to Main Window** in the chat header.

## View and edit Markdown files

`feature(markdown-editor)`

The {% data variables.copilot.agents_window %} supports Markdown Preview and the Markdown Editor for `.md` files. Which editor opens by default depends on `setting(workbench.editor.markdownDefaultEditorInAgentsWindow)`.

* When enabled, `.md` files open with **Markdown Editor**.
* When disabled, `.md` files open with **Markdown Preview**.

This setting changes the default only in the {% data variables.copilot.agents_window %}. Learn how to open and use the editor in any window in [Markdown Editor](/docs/languages/markdown.md#markdown-editor).

## Use {% data variables.product.prodname_vscode_shortname %} extensions in the {% data variables.copilot.agents_window %}

Choose which installed {% data variables.product.prodname_vscode_shortname %} extensions run in the {% data variables.copilot.agents_window %} without changing their enablement in the editor window. Extensions must be installed in your default {% data variables.product.prodname_vscode_shortname %} profile.

To give an agent new tools, follow [Add extension tools for the {% data variables.product.prodname_copilot_short %} harness](/docs/agents/run/tools.md#add-extension-tools-for-the-copilot-harness). That workflow covers installation, extension enablement, and tool selection in both the editor and the {% data variables.copilot.agents_window %}. The options below apply to extensions generally, including those that don't contribute tools.

Extensions that contribute only static content, such as themes, grammars, languages, and keybindings, activate automatically.

### Manage extensions (Experimental)

Use the **Extensions** section of the Agent Customizations editor to find, install, and manage extensions for the {% data variables.copilot.agents_window %}. This experimental section requires `setting(extensions.experimental.agentsWindowManagement)`. If the section isn't visible, turn on this setting.

1. In the {% data variables.copilot.agents_window %}, select **Customizations** in the sidebar, or run **Chat: Open Customizations** from the Command Palette (`kb(workbench.action.showCommands)`).

1. Select **Extensions**.

1. Search for an extension. For a Marketplace result, select **Install** to add it and enable it in the {% data variables.copilot.agents_window %}.

1. To manage an installed extension, turn it on or off, or open its context menu and select **Uninstall**.

1. If **Restart Required** or **Reload Required** appears, select **Restart Extensions** or **Reload Window** to apply the change.

Enabling or disabling an extension affects only the {% data variables.copilot.agents_window %}. Installing or uninstalling also changes your {% data variables.product.prodname_vscode_shortname %} installation.

The list groups extensions by their support for the {% data variables.copilot.agents_window %}:

* **AI Features**: extensions that contribute AI features, such as tools, MCP servers, or skills, but haven't declared support for the {% data variables.copilot.agents_window %}.
* **Supported**: extensions that support the {% data variables.copilot.agents_window %}. These extensions are enabled by default.
* **Other Extensions**: other installed extensions that haven't declared support for the {% data variables.copilot.agents_window %}.

The `setting(extensions.experimental.agentsWindowSuggestions)` setting controls whether extension suggestions appear for the {% data variables.copilot.agents_window %}.

For extensions that haven't declared support, warnings identify unsupported features such as views or debuggers.

### Override extension support by ID

As an alternative to the **Extensions** section, use `setting(extensions.supportAgentsWindow)` to override support for individual extension IDs:

```json
"extensions.supportAgentsWindow": {
    "myextension.id": true
}
```

Set an extension ID to `true` to enable it even when it would otherwise be disabled, or to `false` to disable it even when it is supported by default. Reload the {% data variables.copilot.agents_window %} after changing this setting. These overrides don't affect editor windows.

Extension support is still evolving. If an extension doesn't behave as expected, [file an issue](https://github.com/microsoft/vscode/issues).

## Personalize chat

Add a decorative chat background, use the interactive VS Code pet, or adjust how chat content appears. Learn how to [personalize chat](/docs/chat/chat-overview.md#personalize-chat).

### Set a group icon and color

Give [custom session groups](/docs/agents/run/sessions/organize-sessions.md#create-a-custom-group) distinct icons and colors to recognize related work in a busy list.

Right-click a group header and select **Change Icon...** to search for an icon, or **Change Color...** to choose a color from the theme-aware palette.

To restore either default, open its picker and select **Reset to default**. Resetting one doesn't change the other. Both choices persist after reload.

<!-- TODO: Add a screenshot showing a custom group containing workspace sessions and quick chats, with a custom icon and color and the group context menu showing Change Icon and Change Color. -->

## Monitor sessions from the application icon (Preview)

Enable `setting(sessions.showApplicationBadge)` to show how many unarchived sessions need attention on the macOS dock, Linux launcher, or Windows taskbar icon. The setting defaults to `true` in Insiders and `false` in Stable.

![Screenshot showing the {% data variables.product.prodname_vscode_shortname %} application icon with a badge count of one in the Windows taskbar.](../images/agents-overview/application-icon-session-badge.png)

The badge counts sessions that:

* Have unread results and are no longer in progress.
* Are waiting for input.
* Have failing CI checks on an open, non-draft pull request and are no longer in progress.

Unread sessions still in progress aren't counted. Reading or archiving a session removes it from the count when it no longer needs attention.

## Next steps

* [Choose an agent harness](/docs/agents/run/agent-harnesses.md) - compare options, select a harness, and review its setup requirements.
* [Use the {% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) - start, monitor, review, and finish agent sessions across workspaces.
* [AI settings reference](/docs/agents/reference/ai-settings.md) - review settings for agents and chat.
