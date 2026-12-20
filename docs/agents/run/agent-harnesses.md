---
ContentId: 5b1e6f94-2c73-4a80-9d15-7f3c8e2a6b41
DateApproved: 12/18/2026
MetaDescription: Compare agent harnesses in {% data variables.product.prodname_vscode_shortname %} and choose, set up, and select one for your coding task.
MetaSocialImage: ../images/agent-harnesses/agents-window-session-target-2.png
Keywords:
- copilot
- ai
- agents
- agent harness
- copilot harness
- session target
- claude
- codex
- cloud sessions
---

# Choose an agent harness

An agent harness coordinates the language model, tools, permissions, and customizations an agent uses for your task. Start with **{% data variables.product.prodname_copilot_short %}** for day-to-day coding in {% data variables.product.prodname_vscode_shortname %}. Choose another harness when you need its particular tools, customizations, or workflows.

Use this guide to choose a harness, set up access, select it for a new chat, and confirm which harness your chat uses.

To understand why the same model can behave differently in different harnesses, see [agent harness concepts](/docs/agents/concepts/agent-harnesses.md).

> [!IMPORTANT]
> The Local harness is deprecated and will be removed in **February 2027**. [Move existing workflows to the {% data variables.product.prodname_copilot_short %} harness](/docs/agents/run/move-to-copilot.md) before then.

<a name="choose-a-session-target"></a>

## Compare agent harnesses

Choose based on the workflow you need, not only the model you want to use.

| Harness | Choose it when | Get started |
|---------|----------------|-------------|
| **{% data variables.product.prodname_copilot_short %}** | You want general coding help in the {% data variables.copilot.chat_view %} or {% data variables.copilot.agents_window %}, using the shared {% data variables.product.prodname_copilot %} agent runtime. This is the recommended starting point. | [{% data variables.product.prodname_copilot_short %} setup](#copilot) |
| **{% data variables.product.prodname_anthropic_claude_short %}** | You want {% data variables.product.prodname_anthropic_claude_short %} agent workflows and project configuration, rather than only a {% data variables.product.prodname_anthropic_claude_short %} language model. | [{% data variables.product.prodname_anthropic_claude_short %} setup](#claude) |
| **{% data variables.product.prodname_openai_codex_short %}** | You want {% data variables.product.prodname_openai_codex_short %} agent workflows, or want to use its supported ChatGPT account access. | [{% data variables.product.prodname_openai_codex_short %} setup](#codex) |
| **Local** `feature(local-harness)` | An existing integration requires it while you migrate to {% data variables.product.prodname_copilot_short %}. Local is available only in the editor's {% data variables.copilot.chat_view %}. | [Local setup](#local) |

If you only want a different language model, [change the model](/docs/agent-customization/language-models.md) within your current harness. For example, selecting a {% data variables.product.prodname_anthropic_claude_short %} model in a {% data variables.product.prodname_copilot_short %} chat still uses the {% data variables.product.prodname_copilot_short %} harness. Available models depend on your harness, account, and organization policies.

Before reusing an existing workflow in another harness, check its [available tools](/docs/agents/run/tools.md#manage-available-tools), [instruction support](/docs/agents/reference/custom-instructions-reference.md), and [hook compatibility](/docs/agent-customization/hooks.md#migrate-hooks-between-harnesses).

### Choose where the work runs

Harness choice is separate from execution location. {% data variables.product.prodname_copilot_short %}, {% data variables.product.prodname_anthropic_claude_short %}, and {% data variables.product.prodname_openai_codex_short %} can work on your machine. **Local** is a deprecated harness name, not the only way to work with local files.

To work on managed compute without keeping your machine online, choose the [Cloud environment](#cloud-target) `feature(cloud-sessions)`. Cloud runs the {% data variables.product.prodname_copilot_short %} harness in a separate workspace; it is not another harness.

For Agent Host sessions managed by desktop {% data variables.product.prodname_vscode_shortname %} on your machine, work can continue after you close an editor window, but keep the application running. Tools provided by a window also require that window to stay connected. See [session lifetime and client dependencies](/docs/agents/concepts/agent-host.md#session-lifetime-and-client-dependencies).

## Select a harness

Select the harness for a new chat before sending its first prompt. Complete the [setup for your chosen harness](#requirements-and-setup) if you haven't already.

{% tabs id="harness-selection" %}
{% tab label="{% data variables.copilot.chat_view %}" %}

1. Open your project and the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md), then select **New Chat** (`+`).

1. At the bottom of the chat input, select the current harness name, such as **{% data variables.product.prodname_copilot_short %}**, to open the **Session Target** picker.

1. Select the harness you want to use.

1. Confirm that the picker shows your chosen harness, not a different selection in the model or agent picker.

![Screenshot showing the {% data variables.product.prodname_copilot_short %} harness control outlined in red below the separate Agent and {% data variables.product.prodname_copilot_short %} Fusion model controls in the {% data variables.copilot.chat_view %}.](../images/agent-harnesses/editor-harness-controls-2026121801.png)

{% /tab %}
{% tab label="{% data variables.copilot.agents_window %}" %}

1. Open the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) and select **New Session**.

1. To work on your machine, select **This Computer** in the environment picker above the input, then select your project folder in the workspace picker.

1. Select the current harness name, such as **{% data variables.product.prodname_copilot_short %}**, beside the workspace picker. Choose the harness you want to use.

    ![Screenshot showing the {% data variables.product.prodname_copilot_short %} harness picker open beside the separate This Computer environment and project folder controls in the {% data variables.copilot.agents_window %}.](../images/agent-harnesses/agents-window-session-target-2.png)

1. Confirm that the harness control shows your selection. The environment and model are separate controls.

For a different execution location, follow the steps for [remote sessions](/docs/agents/run/remote-agent-sessions.md) or [cloud sessions](/docs/agents/run/cloud-sandbox-sessions.md). In the desktop {% data variables.copilot.agents_window %}, select **Cloud** in the environment picker, not the harness picker.

{% /tab %}
{% /tabs %}

If a choice is missing or disabled, see [troubleshoot harness selection](#troubleshoot-harness-selection). To change harnesses after a conversation has started, see [continue with a different harness](#continue-with-a-different-harness).

Before sending your task, choose an available model and [agent role](#choose-a-built-in-agent), and review the [permissions](/docs/agents/run/approvals.md). Enter the task and send the prompt. When you return to the conversation, use the following indicators to confirm its harness.

### Identify your current harness

To identify the harness for an existing chat:

* In the editor window, check the harness prefix in the chat title.

* In the {% data variables.copilot.agents_window %}, check the watermark in the empty chat input, or hover over the session entry in the sessions list.

For a chat that uses a different harness from its parent session, hover over its chat tab or its entry in the sessions list.

### Choose a built-in agent

The agent role determines how to approach the task within the selected harness. In the {% data variables.product.prodname_copilot_short %} harness, choose **Ask** for read-only questions or **Agent** to implement changes. To create a plan for review before implementation, use [`/plan`](/docs/agents/run/planning.md#how-to-plan-a-task).

Available agents depend on the harness. Where supported, you can also select [custom agents](/docs/agent-customization/custom-agents.md). Changing the role does not change the harness.

<a name="choose-code-isolation"></a>

Before an agent makes changes, decide whether to work in your current folder or a separate [worktree](/docs/agents/run/worktrees.md#choose-folder-or-worktree-isolation). This choice is independent of the harness.

## Requirements and setup

Use the tab for your chosen harness to configure access. Model access determines which account's usage limits and billing apply; selecting a provider's model through {% data variables.product.prodname_copilot_short %} is different from using that provider's own credentials.

> [!NOTE]
> {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} harnesses are disabled when [{% data variables.product.prodname_copilot_short %} enterprise-managed settings apply](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability), unless your administrator explicitly permits them. Separate provider credentials or user settings don't override this restriction. Contact your IT team if you need access.

{% tabs id="harness-setup" %}
{% tab label="{% data variables.product.prodname_copilot_short %}" %}

### {% data variables.product.prodname_copilot_short %}

To use models through {% data variables.product.prodname_copilot %}, follow the [{% data variables.product.prodname_copilot_short %} setup guide](/docs/setup/copilot.md). The harness runtime is included in {% data variables.product.prodname_vscode_shortname %}; you don't need to install {% data variables.copilot.copilot_cli %} or the SDK separately.

{% data variables.product.prodname_copilot_short %} harness sessions use the same {% data variables.product.prodname_github %} authentication context as chat, including your {% data variables.product.prodname_github %} Enterprise account when configured. For managed accounts on GHE.com, follow [Using {% data variables.product.prodname_copilot %} with an account on GHE.com](https://docs.github.com/en/copilot/managing-copilot/configure-personal-settings/using-github-copilot-with-an-account-on-ghecom).

To use supported models through your own credentials, follow the [Experimental Agent Host BYOK setup](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key).

The shared runtime does not make tools, models, permissions, or customizations identical across products, or synchronize all sessions and personal settings. Before reusing a Local harness configuration, follow the [migration guide](/docs/agents/run/move-to-copilot.md).

#### Use canvases with the {% data variables.product.prodname_copilot_short %} harness

For interactive visual surfaces shared with the agent, see [Use canvases with agents](/docs/agents/run/canvases.md) `feature(canvases)`.

{% /tab %}
{% tab label="{% data variables.product.prodname_anthropic_claude_short %}" %}

### {% data variables.product.prodname_anthropic_claude_short %}

To use {% data variables.product.prodname_anthropic_claude_short %}, configure one of these authentication and billing options:

* **{% data variables.product.prodname_copilot %} subscription**: sign in to {% data variables.product.prodname_github %} to use {% data variables.product.prodname_copilot_short %}-routed models. Usage is billed through your subscription.
* **Bring your own key (BYOK)**: use a {% data variables.product.prodname_anthropic_claude_short %} API key or another supported {% data variables.product.prodname_anthropic_claude_short %} BYOK option. Your provider's usage limits, billing, and data-handling terms apply.

When both options are available, the model picker groups models by **Anthropic** and **{% data variables.product.prodname_copilot_short %}**. The model you select determines the provider and billing method for the next turn. You can switch between BYOK-backed and {% data variables.product.prodname_copilot_short %}-routed models in an existing {% data variables.product.prodname_anthropic_claude_short %} harness session.

<a id="use-claude-without-github-sign-in" name="use-claude-without-github-sign-in"></a>

To use {% data variables.product.prodname_anthropic_claude_short %} without signing in to {% data variables.product.prodname_github %} _(Experimental)_, configure a {% data variables.product.prodname_anthropic_claude_short %} API key or another supported {% data variables.product.prodname_anthropic_claude_short %} BYOK option. For an Anthropic API key, set `ANTHROPIC_API_KEY` in your environment or in the `env` object in `~/.claude/settings.json`. Learn more about [{% data variables.product.prodname_anthropic_claude_short %} Code authentication](https://code.claude.com/docs/en/authentication).

With your BYOK credentials configured, open the {% data variables.copilot.agents_window %} while signed out of {% data variables.product.prodname_github %}. The model picker only shows models from your {% data variables.product.prodname_anthropic_claude_short %} BYOK configuration until you sign in. After you sign in to {% data variables.product.prodname_github %}, {% data variables.product.prodname_copilot_short %}-routed models are also available.

See [{% data variables.product.prodname_anthropic_claude_short %} permission modes](/docs/agents/run/approvals.md#claude-permission-modes) for approval behavior and related cautions.

{% data variables.product.prodname_anthropic_claude_short %} support is on by default, subject to organization restrictions. When policy permits it, control support with `setting(chat.agentHost.claudeAgent.enabled)`. Changes take effect after the Agent Host restarts.

{% /tab %}
{% tab label="{% data variables.product.prodname_openai_codex_short %}" %}

### {% data variables.product.prodname_openai_codex_short %}

The built-in Agent Host integration for {% data variables.product.prodname_openai_codex %} is on by default in both the {% data variables.copilot.chat_view %} and the {% data variables.copilot.agents_window %}, subject to organization restrictions. You don't need to install the {% data variables.product.prodname_openai_codex %} extension.

#### Agent Host integration

Choose one of these access options for the Agent Host integration:

* **{% data variables.product.prodname_copilot %} subscription**: sign in to {% data variables.product.prodname_github %} to use {% data variables.product.prodname_copilot_short %}-backed models. This option requires {% data variables.copilot.copilot_pro_plus_short %}.
* **ChatGPT account**: open the account menu and select **Sign in to ChatGPT**. A free ChatGPT account is sufficient. Your provider's usage limits, billing, and data-handling terms apply.

When both accounts are signed in, the model picker groups models by **{% data variables.product.prodname_copilot_short %}** and **ChatGPT**. Your selection determines which account provides model access, and {% data variables.product.prodname_vscode_shortname %} saves that provider with the session.

To use {% data variables.product.prodname_openai_codex_short %} without signing in to {% data variables.product.prodname_github %} _(Experimental)_, sign in to ChatGPT as described above. The {% data variables.copilot.agents_window %} then shows ChatGPT-backed models while signed out of {% data variables.product.prodname_github %}. {% data variables.product.prodname_copilot_short %}-backed models prompt you to sign in to {% data variables.product.prodname_github %}, and the browser-based {% data variables.copilot.agents_window %} still requires {% data variables.product.prodname_github %} sign-in.

See [{% data variables.product.prodname_openai_codex_short %} approval presets](/docs/agents/run/approvals.md#codex-approval-presets) for approval behavior and related cautions.

If you need to change the integration, these settings are on by default and remain subject to organization policy:

* `setting(chat.agentHost.codexAgent.enabled)`: Controls the built-in {% data variables.product.prodname_openai_codex_short %} provider in the Agent Host.
* `setting(chat.editor.codex.preferAgentHost)`: Routes {% data variables.product.prodname_openai_codex_short %} sessions in the {% data variables.copilot.chat_view %} through the Agent Host instead of the OpenAI extension. Changing this setting prompts you to restart {% data variables.product.prodname_vscode_shortname %}. Only one {% data variables.product.prodname_openai_codex_short %} implementation appears in each window.

#### Extension-based integration

To use the [{% data variables.product.prodname_openai_codex %} extension](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) in the {% data variables.copilot.chat_view %} instead of the built-in Agent Host integration, install and enable the extension, disable `setting(chat.editor.codex.preferAgentHost)`, and restart {% data variables.product.prodname_vscode_shortname %} when prompted. Follow the extension's documentation for authentication and permissions.

{% /tab %}
{% tab label="Local" %}

### Local

`feature(local-harness)`

Local harness sessions use the models configured in {% data variables.product.prodname_vscode_shortname %}. [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md) to use {% data variables.product.prodname_copilot_short %}-provided models, or [configure your own model credentials](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key) for a supported model.

Local is available only in the editor's {% data variables.copilot.chat_view %}. Keep that editor window open while the agent works. For a migration blocker, see [temporary Local availability](#can-i-keep-the-local-harness-available-while-migrating) and [move existing workflows to {% data variables.product.prodname_copilot_short %}](/docs/agents/run/move-to-copilot.md).

{% /tab %}
{% /tabs %}

<a name="cloud"></a>

### Cloud target

Choose Cloud to work interactively on managed compute without keeping your machine online. Cloud uses the {% data variables.product.prodname_copilot_short %} harness, not a separate harness.

<a name="cloud-sessions-experimental"></a>

#### Cloud sessions

`feature(cloud-sessions)`

Cloud connections require `setting(chat.remoteAgentHostsEnabled)` and service access for your account. Follow [Run cloud sessions](/docs/agents/run/cloud-sandbox-sessions.md) for prerequisites, creation steps in either interface, and session lifetime.

The cloud environment has its own workspace and tools. Starting a cloud session does not transfer your local conversation, files, or editor state.

## Troubleshoot harness selection

If a harness is missing or disabled:

1. Read the explanation beside the disabled choice or in its tooltip. It can identify a sign-in, model-access, or organization restriction.

1. Check the [requirements for that harness](#requirements-and-setup). Access to a provider's model does not necessarily give you access to its harness.

1. Check the interface and execution environment. Local is editor-only, and Cloud runs the {% data variables.product.prodname_copilot_short %} harness. Other choices depend on the selected host and its available providers.

1. If your organization restricts access, contact your IT team. Changing a user setting or signing in to another provider does not bypass organization controls.

For unresolved problems, follow the [basic AI troubleshooting checks](/docs/agents/agent-troubleshooting/troubleshooting.md#start-with-basic-checks).

## Continue with a different harness

A running {% data variables.product.prodname_copilot_short %}, {% data variables.product.prodname_anthropic_claude_short %}, or {% data variables.product.prodname_openai_codex_short %} Agent Host conversation can't be handed off to another harness or a cloud session. Start a new chat with the desired harness instead.

For supported sessions, [mixed-harness chats](/docs/agents/run/sessions/manage-sessions.md#use-different-harnesses-in-a-session) `feature(mixed-harness-chats)` let you group a new conversation on another harness within the same session. This does not transfer the existing conversation.

Opening the same chat in another supported interface, or changing its model or agent role, does not change its harness.

### Hand off from a Local harness session

`feature(local-harness)`

Local conversations support a one-way handoff. In the Local chat input, open **Session Target** and select **{% data variables.product.prodname_copilot_short %}**, **{% data variables.product.prodname_anthropic_claude_short %}**, or **{% data variables.product.prodname_openai_codex_short %}**. The handoff carries conversation history and context, but the available tools, permissions, and models can change.

For automatic transitions required by organization policy and other ways to preserve history, see [continue an existing Local conversation](/docs/agents/run/move-to-copilot.md#continue-an-existing-local-conversation).

## Frequently asked questions

### Does running locally mean the language model runs on my machine?

No. An agent that edits local files can still send model requests to a hosted service. Neither local execution nor the **Local** harness name means that the model runs locally or that the session works offline. See [model access, hosting, and BYOK](/docs/agents/concepts/language-models.md#model-access-hosting-and-byok).

### Can I keep the Local harness available while migrating?

Yes, when organization controls permit it, until its removal in February 2027. Use it only for a [migration blocker](/docs/agents/run/move-to-copilot.md#use-the-local-harness-temporarily-for-a-blocker).

In an unmanaged editor, these settings make Local visible and turn off automatic {% data variables.product.prodname_copilot_short %} preference:

```json
{
    "chat.editor.localAgent.enabled": true,
    "chat.defaultToCopilotHarness": false,
    "chat.editor.preferCopilotHarness": false
}
```

Then start a new chat in the editor and select **Local** `feature(local-harness)` from **Session Target**. The Local visibility setting is experimental. Organization policy can override these settings; administrators should follow the [temporary fallback guidance](/docs/enterprise/manage-ai-settings.md#keep-local-harness-as-default).

> [!WARNING]
> Local does not enforce {% data variables.product.prodname_copilot_short %} runtime-only sandbox and permission rules. Administrators must review that security gap before permitting fallback.

## Related resources

* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md), including [continuing in the terminal](/docs/agents/run/sessions/manage-sessions.md#use-copilot-cli-from-the-terminal).
* [Remote agent access through {% data variables.copilot.github_environments %}, SSH, or dev tunnels](/docs/agents/run/remote-agent-sessions.md#choose-how-to-connect)
* [Approvals and permissions](/docs/agents/run/approvals.md)
