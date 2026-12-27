---
ContentId: 9b18cd39-21c1-4f77-a0ab-c54f221998b7
DateApproved: 12/15/2026
FeatureStatus: cloud-sessions
MetaDescription: Run cloud sessions in {% data variables.product.prodname_vscode_shortname %}, watch {% data variables.copilot.computer_use %} on the sandbox desktop, and forward ports privately.
Keywords:
- cloud sessions
- continuity
- remote execution
- computer use
- port forwarding
---
# Run agent sessions in the cloud

A cloud session runs an agent in a managed execution environment, so you can work with it without keeping your development machine online. Start a task, send follow-up instructions, and reconnect to the existing session from {% data variables.product.prodname_vscode_shortname %}. Your code and tools run in the cloud environment rather than on the device displaying the conversation.

Cloud sessions support continuity by separating the session's execution from your current client.

{% action-card title="Try a cloud agent session" display="inline" %}
Explore your own private repository in a cloud session, then continue the same conversation from a regular terminal.

* [Start in {% data variables.product.prodname_vscode_shortname %}, continue in {% data variables.copilot.copilot_cli_short %}](/docs/agents/cloud-continuity-tutorial.md)

{% /action-card %}

## Choose cloud or your own machine

| Option | Choose it when |
|--------|----------------|
| **Cloud session** | You want to keep agent tools and changes off your local machine, or work on managed cloud compute without maintaining a host or keeping your own machine online. Reconnect to the existing session to continue the task. |
| **[{% data variables.copilot.github_environments %}](/docs/agents/run/remote-agent-sessions.md#github-environments)** | You want to access sessions on your existing development machine across supported {% data variables.product.prodname_copilot_short %} clients. That machine and its Agent Host must remain running. |
| **[SSH or dev tunnels](/docs/agents/run/remote-agent-sessions.md#choose-how-to-connect)** | You want {% data variables.product.prodname_vscode_shortname %}-specific access to an agent host on another machine. |

Cloud execution separates agent activity from your local machine, but the agent can still affect the cloud workspace and services it has permission to access. See [cloud session security considerations](/docs/agents/run/security.md#cloud-sessions).

A cloud session currently supports the {% data variables.product.prodname_copilot_short %} harness only. You can choose an available model, but not switch to the Claude or Codex harness within the cloud session.

## Prerequisites

* Sign in with a {% data variables.product.prodname_github %} account that has access to the cloud service and the repository you want to use. Availability depends on your account and organization.
* Keep `setting(chat.remoteAgentHostsEnabled)` enabled (on by default) so {% data variables.product.prodname_vscode_shortname %} can connect to remote and cloud agent hosts.
* For the repository workflow below, choose a repository hosted on GitHub.com that your account can access.

In the {% data variables.copilot.agents_window %}, new **Cloud** sessions use this managed cloud environment instead of the {% data variables.copilot.copilot_cloud_agent %} workflow on {% data variables.product.prodname_github %} Actions.

## Start a cloud session

You can start a cloud session from either the {% data variables.copilot.agents_window %} or the {% data variables.copilot.chat_view %}.

{% tabs id="chat-surface" %}
{% tab label="{% data variables.copilot.agents_window %}" %}

In the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md):

1. Select **New** to start a session.

1. Choose the **Cloud** environment, then use **Choose Repository...** to select the repository for the task.

1. Select an available model and review the session's available mode and permission controls.

1. Enter the task and its verification criteria, then send the prompt.

1. Wait for the cloud environment to connect and the repository to be ready. Continue in the session when the agent starts responding.

<!-- TODO: Add a screenshot showing Cloud selected, the repository picker, and the cloud session controls in the Agents window. -->

{% /tab %}
{% tab label="{% data variables.copilot.chat_view %}" %}

In the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md):

1. Create a new chat.

1. Open the **Session Target** control and select the **Cloud** option.

1. Review the repository for the task. A single {% data variables.product.prodname_github %} repository in the current workspace is selected automatically. If the workspace has multiple {% data variables.product.prodname_github %} repositories, choose one in the **Repository** picker. If no workspace repository is available, use **Select repository...** to search {% data variables.product.prodname_github %}, or leave it unchanged to start a cloud session without a repository.

1. Select an available model and review the session's available mode and permission controls.

1. Enter the task and its verification criteria, then send the prompt.

1. Wait for the cloud environment and any selected repository to be ready. Continue in the session when the agent starts responding.

{% /tab %}
{% /tabs %}

### Cloud workspace

The selected repository is prepared in the cloud environment. Files, dependencies, terminal state, and uncommitted changes on your local machine aren't automatically copied there. Give the agent the context it needs in the prompt, and use the capabilities available in the cloud session rather than assuming local extension tools are present.

## Use computer use and preview the desktop (Preview)

{% data variables.product.prodname_copilot_short %} can interact with desktop applications and a browser inside a cloud session to run, test, and debug your app. Because {% data variables.copilot.computer_use %} runs inside the cloud sandbox, it doesn't access applications or files on your computer.

For example, ask {% data variables.product.prodname_copilot_short %} to exercise an app in the sandbox:

```prompt
Open the to-do app, add a task, and mark it complete.
```

You can follow along or interact with the sandbox desktop directly from the desktop {% data variables.product.prodname_vscode_shortname %} app:

* **In the {% data variables.copilot.agents_window %}:** Select **Desktop** in the session activity bar. You can also right-click forwarded port `6080` in the **Ports** panel and select **View Desktop**.
* **In the editor window:** Select the **Desktop** button above the chat input in an active cloud session.

<video src="../images/cloud-sandbox-sessions/cloud-session-computer-use-2026121501.mp4" title="Video showing where to open Desktop in the {% data variables.copilot.agents_window %}, the prompt to test a to-do app, and the recorded result confirming that the task was completed." autoplay loop controls muted></video>

The **Desktop** tab opens in view-only mode. If the stream doesn't connect automatically, select **Connect to Desktop**.

When the cloud environment supports desktop control, you can also send your own input:

* Select **Interact with Desktop** to send keyboard and mouse input to the sandbox desktop. While the desktop has focus, keys including `kbstyle(Tab)` go to the sandbox desktop. The agent can still use the desktop at the same time.
* Press `kbstyle(Shift+Escape)` or select **Return to View Only** to stop sending input.

> [!NOTE]
> The **Desktop** viewer requires the desktop {% data variables.product.prodname_vscode_shortname %} app (it isn't available in the browser) and a cloud environment that supports desktop preview. If the **Desktop** control doesn't appear automatically for a connected cloud session, turn on `setting(sessions.sessionDesktop.enabled)` and `setting(chat.agentHost.cloudSandbox.portForwarding.enabled)` in Settings. You don't need to enable `setting(chat.agentHost.computerUse.enabled)`, which configures [local {% data variables.copilot.computer_use %}](/docs/agents/run/tools.md#control-desktop-applications) on macOS and Windows.

## Forward ports from a cloud session (Preview)

Forward a port to try a web app or API running in a cloud session without checking out the code locally or deploying it to a staging environment.

You can ask {% data variables.product.prodname_copilot_short %} to start your app and forward its port, or forward the port yourself:

1. Open the **Ports** panel from the session activity bar in the {% data variables.copilot.agents_window %}, or open the **Agent Ports** panel in the editor window.

    In the editor window, **Agent Ports** is separate from the core **Ports** panel, which lists ports for the machine the editor window is connected to.

1. Select **Forward a Port**, or run **Sessions: Forward a Port** from the Command Palette (`kb(workbench.action.showCommands)`).

1. Enter the port number (`1` to `65535`) of the server running in the cloud session, such as `3000`.

<video src="../images/cloud-sandbox-sessions/cloud-session-port-forwarding-2026121501.mp4" title="Video showing how to forward port 3000 from the Agent Ports panel in the editor window." autoplay loop controls muted></video>

Use the row actions in the **Ports** or **Agent Ports** panel to manage forwarded ports:

* **Open in Browser:** Open the forwarded address in your browser to test the app.
* **Copy Forwarded Address:** Copy the forwarded URL to your clipboard.
* **Stop Forwarding Port:** Stop forwarding the port without stopping the server listening in the cloud session.
* **Refresh:** Reload the list from the panel title. Forwarded ports are read when the session opens, so select **Refresh** to display ports that the agent forwarded after you opened the session.

> [!NOTE]
> Forwarded addresses are private and accessible only to you when you're signed in with your {% data variables.product.prodname_github %} account. Port forwarding requires account availability. If the **Ports** or **Agent Ports** panel doesn't appear automatically for a connected cloud session, turn on `setting(chat.agentHost.cloudSandbox.portForwarding.enabled)` in Settings.

## Continue an existing cloud session

To pick up the same task, open its existing session rather than create another **Cloud** session:

1. Sign in to {% data variables.product.prodname_vscode_shortname %} with the account that owns the cloud session.

1. Find the session in the [sessions list](/docs/agents/run/sessions/manage-sessions.md#find-and-resume-a-session). Check the repository and list filters if it isn't visible.

1. Open the session and check its connection state before sending a follow-up.

1. Once connected, send your next instruction in the same conversation.

<!-- TODO: Add a screenshot showing an existing cloud session and its connection status. -->

In the {% data variables.copilot.agents_window %}, opening or restoring a cloud chat connects to or wakes its environment. To wait until you start composing or explicitly connect, turn off `setting(chat.agentHost.cloudSandbox.autoConnectOnOpen)`.

In the {% data variables.copilot.chat_view %}, opening an existing cloud session connects to its environment if it is already online, but doesn't automatically wake an offline environment.

To open an active cloud session directly in the browser-based {% data variables.copilot.agents_window %} or GitHub Mobile, enable `setting(chat.agentHost.openOnWebAndMobile.enabled)` and use [Continue on Web or Mobile](/docs/agents/run/sessions/manage-sessions.md#continue-a-session-on-the-web-or-mobile) `feature(continue-on-web-and-mobile)`.

A recorded transcript can be available even when the environment isn't connected. Reading history is different from resuming live work. If the session is read-only, check whether the environment is still available and connect before trying to send a message.

Cloud execution doesn't depend on your local application remaining open, but the service controls environment availability and lifetime. Don't treat a cloud environment as permanent storage or assume that a transcript guarantees a running environment.

## Review work and finish a session

Review the agent's changes and verification results in the connected session before you integrate them. Ask for the relevant tests and inspect what actually ran in the cloud environment. Use the repository's branch and pull request workflow when you want to share the result for review.

These actions have different effects:

| Action | Effect |
|--------|--------|
| Stop the active request | Requests cancellation of the current agent work. It doesn't undo completed edits or external actions. |
| Close the chat or disconnect | Ends your interaction or connection, not the cloud environment's lifetime. |
| Mark the session as done | Organizes the recorded task. It isn't a compute-shutdown control. |
| Delete the session | Deletes the cloud task. This doesn't confirm whether the underlying compute environment was deleted. |

The service manages cloud resources separately from the session list. Preserve work you need in your repository before deleting a task or relying on later environment access.

## Troubleshoot cloud sessions

| Symptom | What to check |
|---------|---------------|
| Cloud session creation is unavailable | Check feature availability, account access, organization restrictions, and `setting(chat.remoteAgentHostsEnabled)`. |
| The repository can't be selected or cloned | Use a GitHub.com repository and an account with access to it. Check the reported repository or authentication error before retrying. |
| An existing session is missing | Use the owning account and check repository grouping and session filters. A deleted task isn't an existing session to resume. |
| A transcript opens but can't accept messages | Check the environment's availability and connection state. History alone doesn't provide a live host. |
| Local tools or files are missing | Cloud execution uses its own workspace and tools. Local editor state and installed extensions aren't automatically available there. |
| **Ports**, **Agent Ports**, or **Desktop** isn't shown | Confirm the cloud session is connected and your account has access. Check `setting(chat.agentHost.cloudSandbox.portForwarding.enabled)` and, for **Desktop**, confirm you're using the desktop {% data variables.product.prodname_vscode_shortname %} app with `setting(sessions.sessionDesktop.enabled)` enabled. |
| A port forwarded by the agent doesn't appear | Select **Refresh** in the **Ports** or **Agent Ports** panel title. Ports are read when the session opens and aren't refreshed automatically after the agent forwards a port. |

## Related resources

* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md)
* [Connect to sessions on your own machines](/docs/agents/run/remote-agent-sessions.md)
* [Secure AI-assisted development](/docs/agents/run/security.md#cloud-sessions)
