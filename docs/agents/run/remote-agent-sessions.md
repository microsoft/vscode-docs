---
ContentId: c7e2f4a1-8d3b-4a6e-9c5d-2f1b3e8a7d4c
DateApproved: 12/15/2026
MetaDescription: Continue agent work from another machine or start tasks on a remote host with {% data variables.product.prodname_vscode_shortname %}.
---
# Run and manage remote agent sessions

Use remote agent sessions to run tasks on another machine and interact with them from your current device. Connect to a host from the {% data variables.copilot.agents_window %}, then start a new task or continue an existing conversation.

The machines have two roles:

* **Host machine:** Runs the agent and contains the project, tools, and session.
* **Client machine:** Runs the application you use to connect and interact with the session.

`setting(sessions.keepAwakeWhileWorking)` can prevent idle sleep while an [Agent Host](/docs/agents/concepts/agent-host.md) chat is working (the Agent Host is the dedicated process that runs agent harnesses and manages sessions). Configure it on the host machine, not the client. See the [AI settings reference](/docs/agents/reference/ai-settings.md#agent-host) for its modes and platform limitations.

Keep the host machine awake, online, and its Agent Host or owning application running. Connecting doesn't transfer the session or copy the project to the client machine.

[Make a host available for remote access](#make-a-host-available-for-remote-access), then [connect to an existing session](#continue-an-existing-remote-session) or [start a new remote session](#start-a-remote-session). To edit and debug the remote project alongside chat, see [Use remote sessions in the {% data variables.copilot.chat_view %}](#use-remote-sessions-in-the-chat-view).

## Choose how to connect

![Screenshot showing three client groups with directly labeled connections to a host machine. The installed Agents window uses {% data variables.copilot.github_environments %}, SSH, or a dev tunnel. The browser-based Agents window uses {% data variables.copilot.github_environments %} or a dev tunnel. Other {% data variables.product.prodname_copilot_short %} experiences use {% data variables.copilot.github_environments %}. A shared cloud-sessions path connects all three groups to managed cloud.](../images/remote-agent-sessions/remote-session-connections.svg)

Choose the workflow that matches what you want to do:

| Your task | Start here | What you need |
|---------------|------------|---------------|
| Continue an existing agent session from another machine. | Use [{% data variables.copilot.github_environments %}](#github-environments) from the {% data variables.copilot.agents_window %} on the client machine. | Register the host machine as a {% data variables.copilot.github_environment %} (a {% data variables.product.prodname_github %} feature for cross-client agent access, separate from GitHub Actions deployment environments) and sign in with the same {% data variables.product.prodname_github %} account on both machines. |
| Run agent tasks on an SSH-accessible development server. | [Start a remote session](#start-a-remote-session) in the {% data variables.copilot.agents_window %}, choosing **SSH** and a folder on that server. | SSH access to the server. |
| Connect through an existing dev tunnel or use a browser. | [Start a remote session](#start-a-remote-session) with **Dev Tunnels** in the installed app, or follow the [browser workflow](#use-the-agents-window-in-the-browser). | For a dev tunnel, an authenticated tunnel running on the host. For browser access, either a registered {% data variables.copilot.github_environment %} or a dev tunnel. The browser doesn't connect directly over SSH. |
| Edit and debug a remote project while using chat. | Open the project through [Remote Development](#work-in-a-remote-workspace), then use the {% data variables.copilot.chat_view %}. | A remote workspace open in the editor. This is different from opening an existing agent conversation. |
| Run agent tasks without keeping a development machine online. | Start a [cloud session](/docs/agents/run/cloud-sandbox-sessions.md) `feature(cloud-sessions)`. | Managed cloud compute. Starting a cloud session doesn't move an existing session from your own host into the cloud. |

Opening a remote project in the editor is a separate workflow, described under [Use remote sessions in the {% data variables.copilot.chat_view %}](#use-remote-sessions-in-the-chat-view). To sync or search past session transcripts across devices instead of connecting to a live host, see [Save, sync, and query session history](/docs/agents/run/sessions/session-history.md#enable-or-disable-session-sync) `feature(session-sync)`.

## Make a host available for remote access

Enable remote access to start or continue agent sessions from another device while the project, tools, and execution stay on the host machine. Remote clients can access its Agent Host-backed sessions, such as a {% data variables.product.prodname_copilot_short %} session. **Local** harness sessions `feature(local-harness)` and older extension-host sessions aren't shared this way.

Run these steps on the host machine to make it available for remote access.

If you're already connected to an SSH host, WSL distribution, or dev tunnel, you can instead [share that remote as a {% data variables.copilot.github_environment %}](#share-a-remote-as-a-github-environment) from the client machine.

1. On the host machine, open the {% data variables.copilot.agents_window %}, or use an Agent Host-backed session in the {% data variables.copilot.chat_view %} in an editor window.

1. Open **Remote Connections** (antenna icon) in the {% data variables.copilot.agents_window %} title bar or the {% data variables.copilot.chat_view %} input area.

    ![Screenshot showing the Remote Connections menu with {% data variables.copilot.github_environments_caps %} selected and the registered environment name.](../images/remote-agent-sessions/remote-connections-picker-2026121301.png)

1. Choose a connection method to start sharing.

    * **{% data variables.copilot.github_environments_caps %}**: Register the host as a {% data variables.copilot.github_environment %} for access from supported {% data variables.product.prodname_copilot_short %} clients.
    * **Dev Tunnels**: Allow remote access from {% data variables.product.prodname_vscode_shortname %} or the browser-based {% data variables.copilot.agents_window %}.

1. Complete any sign-in or confirmation prompts.

From the client machine, [continue an existing session](#continue-an-existing-remote-session) or [start a remote session](#start-a-remote-session) for a new task. To stop remote access, select **Off** in the same **Remote Connections** menu. This doesn't stop running agent tasks.

> [!IMPORTANT]
> Remote connections enable access to the host's supported sessions, tools, and workspace resources, not just the current conversation. With {% data variables.copilot.github_environments %}, session actions are mirrored to {% data variables.product.prodname_github %} for catalog and history storage, and conversation content is not end-to-end encrypted. Review [remote connection security](/docs/agents/run/security.md#remote-connections-and-github-environments) before enabling access.

## Continue an existing remote session

Connect to the host that owns the session through [{% data variables.copilot.github_environments %}](#github-environments), [SSH](#connect-via-ssh), or a [dev tunnel](#connect-via-dev-tunnel). After connecting, select the existing session from the {% data variables.copilot.agents_window %} [sessions list](/docs/agents/run/sessions/manage-sessions.md#find-and-resume-a-session).

Connecting to a host doesn't by itself reopen a conversation. To continue a task, select its existing session rather than submitting the task as a new prompt.

To manage its customizations, keep the remote session selected and open **Customizations**. The editor uses that session's harness and remote workspace. It can show both host-owned customizations and supported customizations supplied by your connected client. Changes aren't necessarily limited to the selected session. See [Manage customizations for remote sessions](/docs/agent-customization/overview.md#manage-customizations-for-remote-sessions).

<a id="_github-environments-preview"></a>

### {% data variables.copilot.github_environments %}

[Enable remote access on the host](#make-a-host-available-for-remote-access) and select **{% data variables.copilot.github_environments_caps %}** to make it discoverable through your {% data variables.product.prodname_github %} account. Registration doesn't create a new machine or copy your code.

On the **client machine**, where you want to interact with the remote session:

1. Sign in with the same {% data variables.product.prodname_github %} account you used to register the host.

1. Open the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md#open-the-agents-window). If needed, select **New Session** to show the chat input and its **Environment** picker.

1. Run the **Agents: Manage Remote Environments** command from the Command Palette.

1. Find the remote host and select **Connect** on its row.

1. Select the existing session from the sessions list in the {% data variables.copilot.agents_window %} to continue the conversation.

The session's files, tools, and execution remain on the host machine. If you don't see the task, check the selected host and [session filters](/docs/agents/run/sessions/manage-sessions.md#find-a-missing-session).

For other supported {% data variables.product.prodname_copilot_short %} clients, use that client's environment connection controls. Registration makes the machine discoverable; it doesn't guarantee that every client supports the same harnesses, sessions, or actions.

{% data variables.copilot.github_environments_caps %} sharing works independently of [session sync](/docs/agents/run/sessions/session-history.md#session-sync-and-github-environments) `feature(session-sync)` (`setting(chat.sessionSync.enabled)`), which uploads read-only history. When both are on, they share the same session identity and do not create duplicate entries. For a session listed as read-only through session sync, selecting **{% data variables.copilot.github_environments_caps %}** in **Remote Connections** on the same computer makes that existing session continuable remotely while {% data variables.product.prodname_vscode_shortname %} stays open and the host stays online.

To create, run, and manage scheduled automations on a connected {% data variables.copilot.github_environment %} host, enable `setting(chat.automations.githubEnvironments.enabled)` on both the host and client computers. See [Manage automations on a {% data variables.copilot.github_environment %} (Experimental)](/docs/agents/run/automations.md#manage-automations-on-a-github-environment-experimental).

#### Open a {% data variables.copilot.github_environment %} folder in an editor

Editor windows can't connect directly through {% data variables.copilot.github_environments %}. When you select **Open in Editor** in the {% data variables.copilot.agents_window %} on a session with a folder, {% data variables.product.prodname_vscode_shortname %} offers to also share the host computer through a dev tunnel and opens the remote folder in a desktop editor window.

1. Connect to the host in the {% data variables.copilot.agents_window %} and open a session that has a folder.

1. Select **Open in Editor** in the title bar.

1. When prompted to share the host through a dev tunnel, select **Share and Open**.

1. If the host doesn't have a Dev Tunnels sign-in for the same {% data variables.product.prodname_github %} account, select **Request Sign-In**. On the host computer, select **Sign In** in the notification (or run **Remote Tunnels: Turn on Remote Tunnel Access** from the Command Palette with that account), then select **Open in Editor** again on the client machine.

The host stays listed once as a {% data variables.copilot.github_environment %} on the client, and **Remote Connections** on the host continues to show **{% data variables.copilot.github_environments_caps %}**. Because the folder opens in a standard [Remote - Tunnels](/docs/remote/tunnels.md) editor window, you can edit, run terminals, test, and debug against the remote files.

Keep these requirements and limits in mind:

* **Host window and sign-in:** An open {% data variables.product.prodname_vscode_shortname %} window on the host computer must start the dev tunnel using that host's own Dev Tunnels sign-in. Credentials don't cross the {% data variables.copilot.github_environment %} relay.
* **Folder only:** **Open in Editor** opens the remote folder without continuing the agent session in the editor window. Editor chat actions such as **Add to Chat** from test results or the debug view attach context to a separate chat in that editor window's {% data variables.copilot.chat_view %}, not the original session in the {% data variables.copilot.agents_window %}.
* **CLI-shared hosts:** Computers shared with `code agent host --github-environment` don't support starting a dev tunnel from **Open in Editor** yet.

## Start a remote session

Start a new remote session to run a task in a project folder on another machine.

Have the project folder and its required tools available on the host. For {% data variables.copilot.github_environments %} or dev tunnels, [enable remote access with the antenna button](#make-a-host-available-for-remote-access) first. You can also [start a dev tunnel from the command line](#set-up-a-dev-tunnel).

In the {% data variables.copilot.agents_window %}:

1. Select **New Session** or press `kb(workbench.action.chat.newChat)`.

1. Open the **Environment** picker in chat. Select an existing remote environment, or choose [**{% data variables.copilot.github_environments_caps %}**](#github-environments), [**SSH**](#connect-via-ssh), or [**Dev Tunnels**](#connect-via-dev-tunnel) to connect to a new one.

    ![Screenshot showing the environment picker in the chat window.](../images/remote-agent-sessions/remote-agent-environment-picker.png)

1. Choose a folder on the remote host when prompted, or select one in the workspace picker. Use the folder that contains the project you want the agent to work on.

1. Review the selected [agent](/docs/agents/run/agent-harnesses.md#compare-agent-harnesses) and [permission level](/docs/agents/run/approvals.md#permission-levels). Confirm the host and folder before sending your request.

1. Describe the task, any constraints, and how the agent should check its work. Press `kbstyle(Enter)` to submit it. Review any tool approval requests before proceeding.

The agent uses the selected folder and tools on the host machine, not the client machine's local workspace. [Review its edits](/docs/agents/run/review-code-edits.md) before integrating the result.

> [!TIP]
> To verify the connection, ask the agent to report the operating system and current working directory without changing files. Check that the result matches the intended host and project folder before requesting edits.

### Connect via SSH

**Prerequisite**: the remote machine must be accessible over SSH. {% data variables.product.prodname_vscode_shortname %} installs the required CLI on the remote machine when needed.

Select **SSH** in the **Environment** picker, then select a configured host or enter a connection string, such as `user@hostname`. Complete any authentication prompts.

![Screenshot showing how to select SSH in the environments dropdown when starting a new agent session in the {% data variables.copilot.agents_window %}.](../images/agents-window/agents-window-remote-2.png)

### Connect via dev tunnel

**Prerequisite**: a dev tunnel is already running on the host machine. Enable **Dev Tunnels** through [Remote Connections](#make-a-host-available-for-remote-access), or [start a tunnel from the command line](#set-up-a-dev-tunnel).

> [!IMPORTANT]
> Ensure your dev tunnel requires authentication (GitHub or Microsoft account). If the tunnel allows anonymous access, anyone who discovers the URL can reach your machine and start agent sessions. With auto-approval enabled, those sessions can execute commands with your credentials. For more information, see [remote connection security](/docs/agents/run/security.md#remote-connections-and-github-environments).

Select **Dev Tunnels** in the **Environment** picker, choose your account type, then select the active tunnel from the list.

![Screenshot showing how to select Tunnels in the environments dropdown when starting a new agent session in the {% data variables.copilot.agents_window %}.](../images/agents-window/agents-window-remote-2.png)

## Use the {% data variables.copilot.agents_window %} in the browser

Use the browser-based {% data variables.copilot.agents_window %} to access remote sessions from a device with a browser, without installing {% data variables.product.prodname_vscode %} on that device. The agent and its project stay on the host machine.

Prepare the host using **one** of these methods (the browser doesn't connect directly over SSH):

* **{% data variables.copilot.github_environments %}**: [Enable remote access on the host](#make-a-host-available-for-remote-access) with **{% data variables.copilot.github_environments_caps %}**. If it's already registered, you don't need to start a dev tunnel.
* **Dev tunnel:** Enable **Dev Tunnels** through [Remote Connections](#make-a-host-available-for-remote-access), [start a tunnel from the command line](#set-up-a-dev-tunnel), or use one that's already running.

Then, on the device you want to connect from:

1. Open the [browser-based {% data variables.copilot.agents_window %}](https://vscode.dev/agents).

1. Sign in with **Continue with GitHub** when prompted. For a {% data variables.copilot.github_environment %}, use the same account that registered the host. For a dev tunnel, authenticate with the account that owns the tunnel when prompted for tunnel access.

1. Select the host in the sidebar's host picker. On mobile, the host picker is in the title bar of the new-session screen.

1. If the selected host is **Disconnected**, use its connection control to connect. On larger layouts, you can also select **Connect** from the host picker's menu.

1. Choose what you want to do:

    * **Continue a task:** Select its existing session from the sessions list, review the conversation, and send a follow-up.
    * **Start a new task:** Start a new session, choose a folder on the host and an available agent, then enter your task. Check the selected host and folder before sending the prompt.

> [!TIP]
> To jump directly from an active session in {% data variables.product.prodname_vscode_shortname %} to the browser or your phone, enable `setting(chat.agentHost.openOnWebAndMobile.enabled)` and [continue the session on the web or mobile](/docs/agents/run/sessions/manage-sessions.md#continue-a-session-on-the-web-or-mobile) `feature(continue-on-web-and-mobile)`. **Continue on** > **Web** opens a direct `vscode.dev/agents/env/<environment-id>/<session-id>` or `vscode.dev/agents/tunnel/<tunnel>/<session-id>` link (on `insiders.vscode.dev` in Insiders) that selects the host, connects, and opens the session automatically.

### Set up a dev tunnel

Skip this step if you use {% data variables.copilot.github_environments %} or already have a tunnel running.

On the **host machine**, open a terminal and run:

```bash
code tunnel
```

For {% data variables.product.prodname_vscode_shortname %} Insiders, use `code-insiders tunnel` instead. Complete the GitHub or Microsoft authentication prompts if this is your first tunnel. Tunnels require authentication by default.

Leave the tunnel running, then follow the [browser connection steps](#use-the-agents-window-in-the-browser) or [start a session in the installed app](#start-a-remote-session). For more setup options, see [Developing with Remote Tunnels](/docs/remote/tunnels.md).

### Host management

The host picker scopes the sessions list to the selected machine. Selecting a host and connecting to it are separate actions.

Use **Re-discover Hosts** if a machine is missing. If a host is **Disconnected**, check that its tunnel or environment sharing is running and that the host is reachable, then reconnect. Disconnected doesn't necessarily mean that the remote machine is powered off.

In the browser, {% data variables.copilot.github_environments %} can connect automatically when available and `setting(chat.remoteAgentHostsAutoConnect)` is on. They don't require the prior connection history used by the installed app. Explicitly disconnecting suppresses automatic reconnection until you connect again.

If a connection drops during a session, let automatic recovery complete or reconnect through the host's connection control. Reopen the existing session to continue its conversation rather than starting a replacement.

## Use remote sessions in the {% data variables.copilot.chat_view %}

Use the {% data variables.copilot.chat_view %} to work with an agent alongside the editor, terminal, and debugger. Open a remote workspace to work with code on another machine.

The **Environment** picker and connected-host list belong to the {% data variables.copilot.agents_window %}. The editor's {% data variables.copilot.chat_view %} uses the separate workflows below.

### Work in a remote workspace

To edit and debug a remote project alongside chat, [open the project through Remote Development](/docs/remote/remote-overview.md), such as with the [Remote - SSH extension](/docs/remote/ssh.md), then [start a chat](/docs/agents/run/chat-view.md#start-a-session) in that editor window.

The chat uses the remote project's context and tools while the editor runs on the client machine.

Opening the remote project isn't the same as reopening an existing agent conversation. To continue a task, select its session from the sessions list if it is available in that window. Don't assume that opening the same repository starts or resumes a session from another application.

### Share this machine from the {% data variables.copilot.chat_view %}

The **Remote Connections** control in the {% data variables.copilot.chat_view %} enables access to the machine running the agent. It doesn't connect the editor to another machine. In a local editor window with an Agent Host-backed session, follow [Make a host available for remote access](#make-a-host-available-for-remote-access) to use {% data variables.copilot.github_environments %} or dev tunnels.

## Manage remote connections

### Disconnect or stop sharing

For an SSH, WSL, or tunnel remote shared as a {% data variables.copilot.github_environment %}, you can [keep sharing when you disconnect](#share-a-remote-as-a-github-environment) to continue its sessions through that environment.

If you shared a dev tunnel alongside a {% data variables.copilot.github_environment %} through [**Open in Editor**](#open-a-github-environment-folder-in-an-editor), disconnecting from that environment prompts you to choose **Keep Dev Tunnel** (disconnect the {% data variables.copilot.github_environment %} and continue its sessions through the dev tunnel) or **Stop Dev Tunnel** (stop the dev tunnel and keep the host shared as a {% data variables.copilot.github_environment %} only). On the host, selecting **Off** in **Remote Connections** stops both.

* **Disconnect a client** to end that client's connection. This doesn't stop the host or its running tasks.

* **Stop sharing the host** by opening **Remote Connections** on the host and selecting **Off**. This stops sharing without changing the preferred connection method.

* **Stop an agent task** in its session when you want to halt active work. Disconnecting or turning sharing off is not a task-cancellation action.

The `setting(chat.agentHost.remoteConnections)` setting records your preferred connection method. Changing the setting directly turns sharing off. To start sharing, select the method in **Remote Connections**.

In the installed {% data variables.copilot.agents_window %}, discovering a machine doesn't connect to it for the first time. Connect explicitly. With `setting(chat.remoteAgentHostsAutoConnect)` on, previously connected online environments can reconnect for the same profile and account. Explicitly disconnecting suppresses automatic reconnection until you connect manually again.

### Manage remote environments (Experimental)

Use the Remote Environments editor in the installed {% data variables.copilot.agents_window %} to find and manage your remote machines in one place. This editor is optional; you don't need to open it to follow the connection steps above.

You can also [create and manage standalone Dev Containers](/docs/agents/run/dev-containers.md#create-a-container-without-a-project-experimental) here, on this computer or a connected host. Unlike a connection to an existing machine, each standalone container provides a new workspace with its files in a container volume. See the [container engine requirements](/docs/agents/run/dev-containers.md#choose-a-container-engine-experimental) for Docker, WSL containers, and Apple container.

The **This computer** section above **Other environments** manages how this computer is shared. Choose **{% data variables.copilot.github_environments_caps %}** (when available), **Dev Tunnels**, or **Off** to apply a sharing choice immediately, or select **Rename Sharing Name** to change the name other clients see. Local sessions continue to run on this computer whether sharing is on or off.

The **Other environments** table lists known SSH hosts, dev tunnels, and WSL distributions on Windows. When support for [{% data variables.copilot.github_environments %}](#github-environments) is available and enabled, it also lists your registered machines, including offline ones. These are user-shared machines, not the managed environments used by cloud sessions.

Remote environment management requires `setting(sessions.chat.experimental.environmentPicker)`, `setting(sessions.chat.experimental.environmentPickerManageRemotes)`, and `setting(chat.remoteAgentHostsEnabled)`. All three settings are on by default.

![Screenshot showing the Remote Environments editor in the Agents window with the Sandbox Profile column.](../images/remote-agent-sessions/remote-environments-editor-2026121301.png)

#### Open remote environment management

Run **Agents: Manage Remote Environments** from the Command Palette (`kb(workbench.action.showCommands)`), or select **Manage Remote Environments** from **Remote Connections** (antenna icon) in the title bar or the sessions list **More Actions** (`...`) menu.

You can also open the editor from the **Environment** picker:

1. Create a new chat or session in the {% data variables.copilot.agents_window %}.

1. Open the **Environment** picker and select **Manage**.

    ![Screenshot showing the Environment picker and its Manage entry.](../images/remote-agent-sessions/environment-picker-manage.png)

#### Share a remote as a {% data variables.copilot.github_environment %}

Share an SSH host, WSL distribution, or dev tunnel to continue its agent sessions through {% data variables.copilot.github_environments %}, including from another machine. Sharing requires {% data variables.copilot.github_environments %} to be enabled and available for your account, and a remote Agent Host that supports sharing.

1. In **Manage Remote Environments**, connect to the remote.
1. On its row, select **More Actions** (`...`) > **Share as {% data variables.product.prodname_github %} Environment**. Complete any sign-in prompts.
1. When you disconnect from the shared remote, choose what should happen:

    | Choice | Effect |
    |---|---|
    | **Keep Sharing** | End the direct connection but keep the remote Agent Host running and available as a {% data variables.copilot.github_environment %}. |
    | **Stop Sharing** | Stop sharing the remote as a {% data variables.copilot.github_environment %}, then disconnect. |
    | **Cancel** | Keep the direct connection. |

With **Keep Sharing**, the remote appears as a {% data variables.copilot.github_environment %} in remote environment management and the environment picker. Continue its existing sessions without starting new conversations. Their pins and groups are preserved. On another machine, sign in with the same {% data variables.product.prodname_github %} account.

When you reconnect directly, the same sessions return to that connection and the separate {% data variables.copilot.github_environment %} entry is hidden. Sessions aren't duplicated.

To stop sharing while directly connected, select **More Actions** (`...`) > **Stop Sharing as {% data variables.product.prodname_github %} Environment** on the remote's row.

Keep the remote machine running and reachable. **Keep Sharing** doesn't move execution to managed cloud compute. Sharing grants access to the host's supported sessions, tools, and workspace resources. Review [remote connection security](/docs/agents/run/security.md#remote-connections-and-github-environments) before enabling it.

#### Find and organize remote machines

Use the search field to find a remote machine. Select **Filter** in that field to choose **Sort By** or **Group By**. Sorting and grouping are remembered for your profile. Use **Reset Filter** to restore the defaults.

**Connected** means this window has an active connection. **Available** means you can try connecting, not that the host is confirmed reachable. SSH hosts aren't checked for reachability before you connect. **Last Activity** and **System** can show previously observed information rather than live measurements.

Select **Connect** on a row to use that environment. When **New Session** is available on a connected row, it opens a new session with that environment selected. To continue an existing task, select its session from the sessions list instead.

Keep these behaviors in mind:

* Disconnecting doesn't stop running tasks. Refreshing discovers machines without connecting.

* Use **More Actions** (`...`) > **Rename** or **Hide from Environment Picker** to change how a machine appears on this client. Hiding doesn't disconnect it or remove sessions. Leave a name empty to restore the default.

* Removal actions in **More Actions** have different effects depending on the connection:
  * **Remove Environment** removes a {% data variables.copilot.github_environment %} registration and disconnects this client. The environment can reappear if its owning application registers it again.
  * **Forget SSH Connection** forgets an eligible saved SSH connection and disconnects this client. It doesn't change your SSH configuration.
  * **Delete Dev Tunnel** deletes the tunnel registration and disconnects its clients. Stop hosting a tunnel from this application before deleting it. A machine that starts hosting the tunnel again can recreate it.

  These connection-removal actions don't delete files on the remote machine. **Delete Dev Container** for a standalone container is different: it removes the container and its Docker volumes, including workspace files, and its sessions can no longer continue. Save any work you need elsewhere first.

To reclaim disk space from agent-managed worktrees on a connected host, use [Worktree Cleanup](/docs/agents/run/worktrees.md#clean-up-session-worktrees) in {% data variables.product.prodname_vscode_shortname %} Insiders. Unlike disconnecting or forgetting a host, cleanup removes selected worktree folders on that host. Review the host identity and preservation rules before confirming.

#### Choose how agents run on a remote

On an SSH host or dev tunnel's row, select **More Actions** (`...`) > **Configure Agent Run Behavior** to choose how agent tasks run:

* **Run in the Background**: Agents can keep working after you close {% data variables.product.prodname_vscode_shortname %} on the remote computer.
* **Use Remote {% data variables.product.prodname_vscode_shortname %}**: Uses an open editor window on the remote computer when available. Agents stop when that window closes.

Keep the remote computer awake and online with either choice. Selecting a choice doesn't apply it immediately. For a disconnected environment, **Save** applies the choice the next time you connect without connecting now. For a connected environment, **Save and Reconnect** applies the choice and reconnects. If reconnection fails, the preference remains saved, but you need to reconnect before continuing.

#### Assign a sandbox profile to a remote

Use the **Sandbox Profile** column in **Other environments** to assign a reusable sandbox configuration to a connected remote host for new {% data variables.product.prodname_copilot_short %} sessions.

* **Assign or reset:** Connect to the host, then choose a profile in its **Sandbox Profile** column, or choose **Default** to use your Settings editor sandbox values. Widen the editor if the column is hidden on narrow layouts. If the picker is disabled while connected, [update the remote server](#update-a-remote-server).
* **Disconnected hosts:** The picker is disabled while disconnected and displays the last-known profile remembered on this computer. Reconnect to refresh or change it.
* **Profiles from another device:** When a host uses a profile that isn't saved on this computer, the dropdown displays `<Profile> (on host)`. Open the dropdown and select **Save "<Profile>" to My Profiles** to save a local copy.
* **Out-of-sync profiles:** When your local copy differs from the host's copy, hovering the picker shows `(out of sync)` and an inline **Sync** button appears when one copy is known to be newer. Hover **Sync** to see which copy is newer, or select it to push this computer's version to the host.

To create, edit, or delete profiles with **Sandbox: Manage Sandbox Profiles** and review how profiles interact with Settings editor values, session toggles, and enterprise policies, see [Use sandbox profiles for remote hosts](/docs/agents/run/agent-sandboxing.md#use-sandbox-profiles-for-remote-hosts).

#### Update a remote server

When a connected host supports server updates and a newer build is available, select **More Actions** (`...`) > **Update Server** on its row.

> [!CAUTION]
> Updating restarts the remote server and interrupts sessions running on it. Save your work or stop active tasks before confirming the update.

For an incompatible server that supports updating, **Connect** offers **Update and Connect**. If an update isn't offered, follow the setup guidance for your connection method to update the host.

## Other remote workflows

### Start a chat without a workspace on a remote host

In the installed {% data variables.copilot.agents_window %}, use a chat without a workspace when a task needs the resources or environment of a remote host but doesn't need a repository. The **Chat** workspace option isn't available in the browser-based interface.

To start a chat without a workspace:

1. Select **New Session** or press `kb(workbench.action.chat.newChat)`.

1. In the **Environment** picker, select the connected remote host.

1. In the workspace picker, select **Chat** instead of a project folder. This option requires a supported harness and environment.

1. Choose an agent harness, enter your prompt, and press `kbstyle(Enter)`.

Select a folder on that host instead when the task needs an existing project.

### Run a session in a remote Dev Container

Run agents inside a container on a connected SSH, Tunnel, or WSL host to use its tools and dependencies without installing them directly on that host. This requires the installed {% data variables.copilot.agents_window %}, a host that supports Dev Container sessions, and Docker installed and running on that host.

* For an existing project, select its remote folder and follow [Use your project's Dev Container](/docs/agents/run/dev-containers.md#use-your-projects-dev-container).
* For a fresh workspace without a project configuration, follow [Create a container without a project](/docs/agents/run/dev-containers.md#create-a-container-without-a-project-experimental).

The main [Dev Container procedure](/docs/agents/run/dev-containers.md) covers setup, troubleshooting, and the different cleanup behavior of these two choices.

### Use your own models and model routers on remote hosts (Experimental)

For directly connected remote hosts (such as over SSH, dev tunnels, or WSL), you can make your local BYOK providers and model routers available in remote {% data variables.product.prodname_copilot_short %} sessions:

* **BYOK models:** Enable `setting(chat.agentHost.byokModels.enabled)` `feature(agent-host-byok-models)` and `setting(chat.agentHost.byokModels.directEndpoints.enabled)` to share your BYOK provider groups with local and remote agent hosts. Remote hosts call provider endpoints directly, keep keys in memory only, support Azure providers with your Microsoft account, and receive only models with public HTTPS endpoints (local endpoints such as Ollama on `localhost` stay local-only). See [Bring your own language model key](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key).

* **Model routers:** With `setting(chat.copilot.modelRouter.enabled)` `feature(model-routers)`, {% data variables.product.prodname_vscode_shortname %} shares your local model routers with directly connected remote hosts (including Dev Containers). Routing runs on the remote host using models available there, and anyone connected to that host can read shared router configurations. Computers shared as [{% data variables.copilot.github_environments %}](#github-environments) don't receive local routers and instead offer routers stored on that machine. See [Use model routers on remote agent hosts](/docs/agent-customization/automatic-model-selection.md#use-model-routers-on-remote-agent-hosts).

### Preview a remote web app

`feature(integrated-browser-remote)`

In the installed {% data variables.copilot.agents_window %}, use the integrated browser to preview a web app running on a supported session host without forwarding its port. Enable `setting(workbench.browser.enableRemoteProxy)`, leave `setting(workbench.browser.dataStorage)` at `default`, and open the app's original localhost URL. Check that the remote indicator in the address bar identifies the intended host.

You can also [preview remote HTML files directly](/docs/debugtest/integrated-browser.md#open-remote-html-files) without starting a web server.

Select **Share with Agent** to let the agent interact with your page, or ask it to open the app and validate a user flow. See [browsing through a remote agent host](/docs/debugtest/integrated-browser.md#browse-through-a-remote-agent-host) for supported hosts, storage behavior, and connection troubleshooting.

<a name="delegate-work-to-remote-agent-hosts-experimental"></a>

### Delegate tasks to remote machines (Experimental)

Ask an agent in the installed {% data variables.copilot.agents_window %} to run work on another connected machine, such as testing a project on a different operating system. This starts remote work rather than resuming a session from the sessions list.

The originating chat must run on an [Agent Host](/docs/agents/concepts/agent-host.md), and the connected target must advertise remote delegation support. Other chat providers aren't supported.

Turn on `setting(chat.remoteSessions.tools.enabled)` and `setting(chat.remoteAgentHostsEnabled)`, and connect the machines that the agent can use. You don't need to select the target machine in the workspace picker.

For example:

```prompt
Run the tests in <remote-project-path> on the connected Windows host <host-name>.
Use the existing folder and send the results back to this chat when you finish.
```

The agent can discover connected hosts, start remote sessions, inspect their status, and send follow-up messages. You can name a host or ask the agent to choose one that matches requirements such as operating system, memory, CPU count, or model. If no connected host meets the criteria, the tool reports an error.

For repository work, specify an existing trusted folder on the target machine, either directly or in a new Git worktree. The tools don't clone or copy the coordinating session's workspace to the remote machine. If you don't specify a workspace, the remote session starts without one.

Normal approval requirements still apply to delegated work and messages. Review the selected host, folder, worktree, and inherited model shown in the approval prompt before proceeding, especially when the agent uses automatic placement.

Unless the agent requests a different model, the remote session inherits the originating chat's model and model options (such as reasoning effort and context window) when the target agent offers that model, and otherwise uses the host default. If the originating chat uses a model router, it passes on the resolved model and options. The remote session also inherits the originating chat's permissions and mode where supported (across different agents, only default and allow-all permissions map). Unsupported settings fall back to default permissions and interactive mode rather than remembered new-session selections. Host policies still apply, and delegation rejects hosts that start only in autopilot unless the originating chat uses autopilot.

Keep the coordinating {% data variables.copilot.agents_window %} open and connected while delegated work runs so messages can flow between sessions. A remote session's final response isn't forwarded automatically. Ask the remote agent to send the result back to the originating chat, as in the example above.

Turning off `setting(chat.remoteSessions.tools.enabled)` removes the remote delegation tools, but doesn't disconnect remote machines or stop remote sessions that are already running.

## Troubleshoot remote sessions

| Symptom | What to check |
|---------|---------------|
| Remote connection options are missing | Confirm that `setting(chat.remoteAgentHostsEnabled)` is on. Turning it off prevents this client from connecting to remote agent hosts. For {% data variables.copilot.github_environments %}, also check the feature-specific requirements below. |
| The host is offline or won't connect | Keep the host awake and online, with its application or Agent Host running. Connecting to an offline registered machine doesn't start the host. Use [connection troubleshooting](#troubleshoot-a-connection-experimental) for diagnostics and recovery actions, or check [SSH setup](/docs/remote/ssh.md) or [dev tunnel setup](/docs/remote/tunnels.md) for your connection method. |
| A session is missing | Check the connected host, supported session types, workspace group, and [sessions list filters](/docs/agents/run/sessions/manage-sessions.md#find-a-missing-session). Starting a new session doesn't resume a missing one. |
| A transcript is visible but can't accept messages | Reconnect to the host. A cached transcript or [synced history](/docs/agents/run/sessions/session-history.md#session-sync-and-github-environments) is read-only and is not a live connection. If the session appears through session sync, select **{% data variables.copilot.github_environments_caps %}** in **Remote Connections** on the host computer and keep {% data variables.product.prodname_vscode_shortname %} open to continue it remotely. |
| **Sandbox trusted CA is not installed** appears, or sandboxed tools report certificate errors | For Windows and macOS hosts, follow the [remote certificate-trust steps](/docs/agents/run/agent-sandboxing.md#remote-environments). Run the certificate commands on the host, not the client computer. |

### Troubleshoot a connection (Experimental)

In the {% data variables.copilot.agents_window %}, use **Troubleshoot Connection** to review connection details and find suggested recovery actions.

1. Run **Agents: Manage Remote Environments** from the Command Palette (`kb(workbench.action.showCommands)`).

1. On the environment's row, select **More Actions** (`...`) > **Troubleshoot Connection**.

1. Review the details and follow the suggested actions for your connection type. Retry the connection after addressing the problem.

When a connection attempt in **Remote Environments** fails, select **Troubleshoot** in its notification while the editor remains open to reach the same page.

Use **Open Diagnostic Report** to review the collected details, or **Copy Report** to copy them. Reports can include names, addresses, and local logs for all environments. Review the report and remove sensitive details before sharing.

> [!CAUTION]
> **Restart Distribution** stops all programs and agent sessions in that WSL distribution before reconnecting. Save your work first.

### Troubleshoot {% data variables.copilot.github_environments %}

For host connectivity or missing sessions, start with the [common checks](#troubleshoot-remote-sessions).

| Symptom | What to check |
|---------|---------------|
| {% data variables.copilot.github_environments %} or the connection command is missing | Check feature availability, `setting(chat.agentHost.githubEnvironments.enabled)`, `setting(chat.remoteAgentHostsEnabled)`, and [organization policy](/docs/enterprise/manage-ai-settings.md#control-github-environments). |
| The machine isn't listed | Confirm that sharing is on at the host and both clients use the same account. Refresh the environment picker. |
| A discovered machine doesn't connect automatically | In the installed {% data variables.copilot.agents_window %}, connect explicitly the first time. Automatic reconnection requires `setting(chat.remoteAgentHostsAutoConnect)` and a previously connected online environment for the same profile and account. In the browser, prior connection history isn't required. After an explicit disconnect, connect manually again. |
| **Open in Editor** can't open a folder on a {% data variables.copilot.github_environment %} | Confirm that the {% data variables.copilot.agents_window %} is connected to the host and that a {% data variables.product.prodname_vscode_shortname %} window is open on the host. If the host needs a Dev Tunnels sign-in for the same {% data variables.product.prodname_github %} account, select **Request Sign-In** and complete sign-in on the host, or run **Remote Tunnels: Turn on Remote Tunnel Access** on the host, then retry. Computers shared with `code agent host --github-environment` aren't supported yet. |

## Related resources

* [Use the {% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) - agent-first workflows across multiple projects.
* [Developing with Remote Tunnels](/docs/remote/tunnels.md) - set up and manage dev tunnels.
* [Agent Host architecture](/docs/agents/concepts/agent-host.md) - technical details about remote connections and session execution.
