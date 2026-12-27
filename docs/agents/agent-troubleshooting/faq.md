---
ContentId: e02ded07-6e5a-4f94-b618-434a2c3e8f09
DateApproved: 12/15/2026
MetaDescription: Find answers about GitHub Copilot access, usage, chat, agents, inline suggestions, and troubleshooting in {% data variables.product.prodname_vscode %}.
---
# GitHub Copilot frequently asked questions

Find answers about GitHub Copilot access, usage, chat, agents, inline suggestions, and troubleshooting in {% data variables.product.prodname_vscode %}.

## GitHub Copilot subscription

### Can I use {% data variables.product.prodname_vscode_shortname %} without signing in?

Yes. You don't need an account to use the core editor features in {% data variables.product.prodname_vscode_shortname %}.

To use AI features, choose one of these access methods:

* Sign in with the GitHub account that has your GitHub Copilot plan. This provides the models, features, and usage allowances included with the plan.
* Configure a [bring-your-own-key model](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key) for supported chat features without GitHub sign-in.

Some features, including inline suggestions, semantic search, and embeddings, require the GitHub Copilot service and aren't available through bring-your-own-key models.

If you don't want to use AI, you can continue using {% data variables.product.prodname_vscode_shortname %} without signing in. To hide the built-in AI features, see [Remove AI features from {% data variables.product.prodname_vscode_shortname %}](/docs/setup/copilot.md#remove-ai-features-from-vs-code).

### How can I get a Copilot subscription?

There are different ways to get access to GitHub Copilot:

| Type of User                   | Description |
|--------------------------------|-------------|
| Individual                     | <ul><li>Set up {% data variables.copilot.copilot_free %} to explore basic functionality at no cost with a monthly allowance of inline suggestions and AI credits.</li><li>Sign up for a paid GitHub Copilot plan for more flexibility and access to premium features.</li><li>See [Setting up GitHub Copilot for yourself](https://docs.github.com/en/copilot/setting-up-github-copilot/setting-up-github-copilot-for-yourself) for all options. </li></ul> |
| Organization/Enterprise member | <ul><li>If you are a member of an organization or enterprise that has a subscription to GitHub Copilot, you can request access to Copilot by going to <https://github.com/settings/copilot> and requesting access under "Get Copilot from an organization."</li><li>See [Setting up GitHub Copilot for your organization](https://docs.github.com/en/copilot/setting-up-github-copilot/setting-up-github-copilot-for-your-organization) to enable Copilot for your organization.</li></ul> |

### What's the advantage of signing in with a GitHub account?

Signing in with a GitHub account that has access to GitHub Copilot has the following benefits:

* [Higher monthly AI credits allowance](https://docs.github.com/en/copilot/get-started/plans#comparing-copilot-plans)
* [Access to premium language models in chat](https://docs.github.com/en/copilot/reference/ai-models/supported-models#supported-ai-models-per-copilot-plan) beyond auto model selection
* [Bring your own model keys](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key) (BYOK) to access more models
* [Remote repository indexing and semantic code search](/docs/agents/reference/workspace-context.md#semantic-index-sources)
* [Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review)
* [Copilot content exclusions](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot)
* [Run tasks in cloud sessions](/docs/agents/run/cloud-sandbox-sessions.md) `feature(cloud-sessions)` for managed remote execution.

Depending on your Copilot plan, you might have different levels of access and limits. See [GitHub Copilot plans](https://docs.github.com/en/copilot/get-started/plans) for more information.

### How can I monitor my Copilot usage?

You can view the current Copilot usage in the Copilot status dashboard, available through the {% data variables.product.prodname_vscode_shortname %} Status Bar. The dashboard shows the following information:

* **Inline suggestions**: The percentage of inline suggestions quota you have used in the current month. Paid plans have an unlimited quota for inline suggestions.
* **AI credits**: The percentage of your monthly AI credits allowance you have used in the current month.

Visit the GitHub Copilot documentation for more information about [monitoring usage and entitlements](https://docs.github.com/en/copilot/managing-copilot/monitoring-usage-and-entitlements/monitoring-your-copilot-usage-and-entitlements). For tips on reducing credit consumption, see [optimize AI credit usage](/docs/agents/guides/optimize-usage.md).

### I reached my inline suggestions or AI credits limit

Your inline suggestions allowance and AI credits allowance reset every month. If you've only reached the AI credits limit, you can still use inline suggestions. Similarly, if you've reached the limit for inline suggestions, you can still use chat.

For users on {% data variables.copilot.copilot_free_short %}, to access more inline suggestions and AI credits, you can sign up for a [paid plan](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals) directly from {% data variables.product.prodname_vscode_shortname %}. Alternatively, you can wait until the next month to continue using Copilot for free.

If you're on a paid plan and exhaust your AI credits, you can set a budget for additional usage and keep working, or wait until the next monthly cycle when your allowance resets. Learn more about [what happens if you exceed your included AI credits](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals#what-happens-if-i-exceed-my-included-ai-credits) in the GitHub Copilot documentation.

For tips on reducing credit consumption, see [optimize AI credit usage](/docs/agents/guides/optimize-usage.md).

### My Copilot subscription is not detected in {% data variables.product.prodname_vscode_shortname %}

To use your Copilot plan in chat, you must be signed into {% data variables.product.prodname_vscode %} with the GitHub account that has access to the plan.

* If your Copilot subscription is associated with another GitHub account, sign out of your GitHub account and sign in with another account. Use the **Accounts** menu in the Activity Bar for signing out of your current GitHub account. See [Use a different GitHub account with Copilot](/docs/setup/copilot.md#use-a-different-github-account-with-copilot) for more information.

* Verify that your Copilot subscription is still active in [GitHub Copilot settings](https://github.com/settings/copilot).

* If you're using a Copilot plan for a managed user account on GHE.com, you need to update some settings before you sign in. See [Using GitHub Copilot with an account on GHE.com](https://docs.github.com/en/copilot/managing-copilot/configure-personal-settings/using-github-copilot-with-an-account-on-ghecom).

### How can I switch accounts for Copilot?

If your Copilot subscription is associated with another GitHub account, sign out of your GitHub account in {% data variables.product.prodname_vscode_shortname %}, and sign in with another account.

See [Use a different GitHub account with Copilot](/docs/setup/copilot.md#use-a-different-github-account-with-copilot) for more information.

## General Copilot questions

### How can I remove Copilot from {% data variables.product.prodname_vscode_shortname %}?

You can disable the built-in AI features in {% data variables.product.prodname_vscode_shortname %} with the `setting(chat.disableAIFeatures)` setting, similar to how you configure other features in {% data variables.product.prodname_vscode_shortname %}. This disables and hides features like chat or inline suggestions in {% data variables.product.prodname_vscode_shortname %} and disables the Copilot extensions. You can configure the setting at the workspace or user level.

Alternatively, use the **Learn How to Hide AI Features** action from the Chat menu in the title bar to access the setting.

> [!NOTE]
> If you have previously disabled the built-in AI features, your choice is respected upon updating to a new version of {% data variables.product.prodname_vscode_shortname %}.

### Network and firewall configuration for Copilot

* Configure your firewall or proxy to permit the domains, ports, and protocols required by GitHub Copilot. See [Troubleshoot firewall settings for GitHub Copilot](https://docs.github.com/en/copilot/troubleshooting-github-copilot/troubleshooting-firewall-settings-for-github-copilot).

* If you use a corporate VPN or HTTP proxy, check whether Copilot can reach GitHub without connection or certificate errors. See [Troubleshoot network errors for GitHub Copilot](https://docs.github.com/en/copilot/troubleshooting-github-copilot/troubleshooting-network-errors-for-github-copilot).

To identify a failing connection, [collect network diagnostics](/docs/agents/agent-troubleshooting/troubleshooting.md#collect-network-diagnostics).

### My request is rate-limited

This error means that the service is temporarily limiting requests. A rate limit can occur even when your monthly AI credits allowance is not exhausted. Wait a few minutes and retry the request.

See [Rate limits for GitHub Copilot](https://docs.github.com/en/copilot/troubleshooting-github-copilot/rate-limits-for-github-copilot) for more information about rate limits and what to do if you are rate limited.

### Are there pre-release builds of the Copilot extensions?

Yes, you can switch to the pre-release (nightly) version of a Copilot extension to try the latest features and fixes. From the Extensions view, right-click or select the gear icon to bring up the context menu, and then select **Switch to Pre-Release Version**:

![Extensions view context menu with Switch to Pre-Release Version option](../images/faq/switch-to-pre-release.png)

You can tell if you're running a pre-release version by the "Pre-release" badge in the extension details:

![Pre-release version of the GitHub Copilot extension](../images/faq/copilot-ext-pre-release.png)

## Inline suggestions

### How do I enable or disable inline suggestions?

You can enable or disable inline suggestions in {% data variables.product.prodname_vscode_shortname %} by using the checkboxes in the Copilot status dashboard from the {% data variables.product.prodname_vscode_shortname %} Status Bar. You can enable or disable inline suggestions globally or for the file type of the active editor.

![Screenshot showing the {% data variables.product.prodname_vscode_shortname %} status bar, highlighting the Copilot icon that indicates Copilot is active.](../images/faq/copilot-disable-completions.png)

Alternatively, use the `setting(github.copilot.enable)` and `setting(github.copilot.nextEditSuggestions.enabled)` settings to enable or disable inline suggestions and {% data variables.copilot.next edit suggestions %}, respectively. You can configure these settings at the workspace or user level.

### Inline suggestions are not working in the editor

* Verify that [GitHub Copilot is not turned off](#how-do-i-enable-or-disable-inline-suggestions) globally or for this language.
* Verify that your [GitHub Copilot subscription is active and detected](#my-copilot-subscription-is-not-detected-in-vs-code).
* Verify that your [network settings](#network-and-firewall-configuration-for-copilot) permit connectivity to GitHub Copilot.
* Verify that you have not reached the inline suggestions limit for the month with the [{% data variables.copilot.copilot_free_short %} plan](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan).

If these checks pass, [view the GitHub Copilot logs](/docs/agents/agent-troubleshooting/troubleshooting.md#view-logs-for-github-copilot).

## Chat and agents

### Chat features aren't working for me

Check the following requirements:

* Run **Code: Check for Updates** to update {% data variables.product.prodname_vscode %}.
* If you use a Copilot plan, verify that {% data variables.product.prodname_vscode_shortname %} is signed in with the GitHub account that has the active plan.
* If you use a bring-your-own-key model, verify the model provider configuration. Some chat features still require the GitHub Copilot service.
* Check the Copilot status dashboard for an exhausted AI credits allowance. If the request reports a temporary rate limit, wait a few minutes and retry it.
* Check your [network and firewall configuration](#network-and-firewall-configuration-for-copilot).

If these checks pass, follow the [symptom-based troubleshooting steps](/docs/agents/agent-troubleshooting/troubleshooting.md#choose-a-troubleshooting-path).

### Agents are not available in chat

Verify that agents are turned on with the `setting(chat.agent.enabled)` setting. Your organization can manage this setting with a policy. If the setting is unavailable or managed, contact your administrator.

### What can agents do in {% data variables.product.prodname_vscode_shortname %}?

Agents handle complete coding tasks autonomously. They plan multi-step implementations, execute coordinated changes across multiple files, run terminal commands, invoke tools, and self-correct when they encounter errors. Use agents for feature implementation, architecture-level refactoring, framework migrations, debugging, and test generation. Learn more about [using agents](/docs/agents/overview.md).

### Does Copilot work with large codebases and monorepos?

Yes. {% data variables.product.prodname_vscode_shortname %} automatically indexes your workspace using semantic search, language intelligence (LSP), and GitHub's code search to provide deep understanding across your repository. For large repositories, [remote indexing](/docs/agents/reference/workspace-context.md#semantic-index-sources) uses GitHub's index for fast, comprehensive results across related repositories. Use [multi-root workspaces](/docs/editing/workspaces/multi-root-workspaces.md) to scope context in monorepos, and [custom instructions](/docs/agent-customization/custom-instructions.md) to describe your project's architecture. See [best practices for large codebases](/docs/agents/best-practices.md#work-with-large-codebases).

For a practical workflow, follow [Work with AI in a large codebase](/docs/agents/guides/work-with-large-codebases.md) to focus discovery, trace shared dependencies, and choose validation for a bounded change.

### Why did the agent ignore my custom instructions?

Custom instructions can be missed during discovery, excluded by activation rules, or overlooked by the model. Check these three areas in order:

* **Verify discovery for the active session:** Open the [Agent Customizations editor](/docs/agent-customization/overview.md#agent-customizations-editor) (**Chat: Open Customizations**) with the affected session selected, then select **Instructions**. Confirm that your file is listed without errors for that harness and workspace folder (or worktree).

* **Verify activation and loaded context:** Project-wide files such as `AGENTS.md` or `.github/copilot-instructions.md` load automatically for supported harnesses, whereas targeted `.instructions.md` files apply only when the active files match `applyTo` (or `paths` for Claude rules). Check the response's **References** section, or follow [customization diagnostics](/docs/agents/agent-troubleshooting/troubleshooting.md#check-customization-diagnostics) and [Agent Debug Logs](/docs/agents/agent-troubleshooting/chat-debug-view.md#instructions-or-a-prompt-file-are-not-applied) to confirm what reached the model.

* **Keep guidance concise and enforce hard rules deterministically:** Long or contradictory instruction files reduce compliance, and instructions are [model-driven guidance rather than enforcement](/docs/agents/concepts/customization.md#model-driven-vs-deterministic-behavior). Shorten vague rules and test them in a fresh chat. For requirements that must run every time, such as formatting or lint checks, use [agent hooks](/docs/agent-customization/hooks.md), linters, or CI checks instead.

### Should I use instructions, skills, custom agents, hooks, or MCP?

Choose the smallest option that solves a recurring need. For a one-time requirement, put it directly in your current prompt instead of creating a customization.

* **Custom instructions:** Standing project conventions, architecture boundaries, and build or test commands that apply broadly or to matching files.

* **Agent skills:** Reusable, multi-step workflows with instructions and optional scripts that load when relevant or run explicitly as slash commands.

* **Custom agents:** Specialized roles with focused guidance and tool restrictions, such as a read-only reviewer or planner.

* **Hooks:** Deterministic commands or scripts that the harness runs automatically at configured workflow events, such as formatting files after an edit.

* **MCP servers or {% data variables.product.prodname_copilot_short %} connectors `feature(copilot-connectors)`:** Integrations that connect agents to external tools, APIs, and services.

* **Agent plugins:** Packaged bundles that install and share related skills, custom agents, hooks, and MCP servers together.

To compare options side by side, see [Understand agent customization](/docs/agents/concepts/customization.md#customization-building-blocks) and [Choose how to customize](/docs/agent-customization/overview.md#choose-how-to-customize).

### Can my organization control AI features and agent access?

Yes. Organization administrators can manage Copilot through [enterprise AI settings](/docs/enterprise/manage-ai-settings.md) and [policies](/docs/enterprise/policies.md), including enabling or disabling agents, controlling model access, configuring content exclusions, and enforcing trust boundaries. See the [GitHub Copilot Trust Center](https://resources.github.com/copilot-trust-center/) for compliance details.

### Are agents usage-limited?

Agents consume AI credits from your Copilot plan. Paid plans include a monthly AI credits allowance, and you can set a budget for additional usage if needed. You can run multiple agent sessions in parallel. Users on the free plan have a monthly AI credits allowance. Learn more about [usage-based billing](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals) and [GitHub Copilot plans](https://docs.github.com/en/copilot/get-started/plans).

### Not all models are available in the language model picker

You can choose which models are available in the language model picker. Learn how to [customize the language model picker](/docs/agent-customization/language-models.md#customize-the-model-picker).

Organizations can restrict access to certain models. If you believe a model should be available, contact your organization administrator.

### How do I prevent the {% data variables.copilot.chat_view %} from opening automatically?

By default, the {% data variables.copilot.chat_view %} opens in the Secondary Side Bar. When you close the {% data variables.copilot.chat_view %} for a workspace, {% data variables.product.prodname_vscode_shortname %} remembers this setting and does not open the {% data variables.copilot.chat_view %} automatically the next time you open that workspace.

You can change the default visibility directly from the {% data variables.copilot.chat_view %}:

1. Open the {% data variables.copilot.chat_view %} (`kb(workbench.action.chat.open)`).
1. Select the `...` icon in the top-right corner of the {% data variables.copilot.chat_view %}.
1. Select **Show View by Default** to enable or disable the automatic opening of the {% data variables.copilot.chat_view %}.

You can also control the default visibility of the Secondary Side Bar with the `setting(workbench.secondarySideBar.defaultVisibility)` setting. Set it to `hidden` to prevent the {% data variables.copilot.chat_view %} from opening automatically.

## Working across {% data variables.product.prodname_copilot_short %} experiences

### Can I continue a {% data variables.copilot.copilot_cli_short %} or {% data variables.copilot.github_copilot_app_short %} session in {% data variables.product.prodname_vscode_shortname %}?

Yes. The **External** filter defaults to **Last 7 Days** and shows [supported sessions from other applications on your machine](/docs/agents/run/sessions/manage-sessions.md#view-sessions-from-other-applications) in the {% data variables.copilot.chat_view %} or {% data variables.copilot.agents_window %}. Open a session and send a message to continue it. After you send a message in {% data variables.product.prodname_vscode_shortname %}, the session is no longer external, so the **External** filter no longer controls whether it appears.

### Why can't I see a {% data variables.product.prodname_copilot_short %} session I already started?

Check the workspace, host, state filters, and [**External** filter](/docs/agents/run/sessions/manage-sessions.md#view-sessions-from-other-applications). **None** hides external sessions; **Last 7 Days** is the default. **Recent** shows up to two recently updated external sessions and, at startup, hides those older than the second-most-recently updated local session. {% data variables.product.prodname_copilot_short %} only discovers supported local sessions updated within the last seven days, so **Last 30 Days** doesn't extend its discovery period.

### Can I continue a {% data variables.product.prodname_vscode_shortname %} {% data variables.product.prodname_copilot_short %} session in the terminal?

Yes, open a {% data variables.product.prodname_copilot_short %} session's context menu and select **Resume in Terminal** to continue it with {% data variables.copilot.copilot_cli %}. Learn about [using {% data variables.copilot.copilot_cli_short %} in the integrated terminal](/docs/agents/run/sessions/manage-sessions.md#use-copilot-cli-from-the-terminal).

### Does switching between the {% data variables.copilot.chat_view %} and {% data variables.copilot.agents_window %} start a new session?

No. When a session supports both interfaces, opening it in either one keeps the same conversation, harness, workspace, and worktree. [Switching surfaces](/docs/agents/concepts/sessions.md#sessions-across-surfaces) does not create, fork, or hand off a session.

### Is picking up a session the same as syncing its history?

No, [local session discovery](/docs/agents/run/sessions/manage-sessions.md#view-sessions-from-other-applications) lets you continue supported sessions from another application on your machine, while [history sync](/docs/agents/run/sessions/session-history.md) `feature(session-sync)` makes recorded session data available through your {% data variables.product.prodname_github %} account. Sync is subject to your settings and organization policies and does not by itself provide control over a running agent. For live access from another device, use [{% data variables.copilot.github_environments %}](/docs/agents/run/remote-agent-sessions.md#github-environments) or [SSH or dev tunnels](/docs/agents/run/remote-agent-sessions.md#choose-how-to-connect). The session's host must remain running and reachable.

## Troubleshooting and feedback

### How can I provide feedback on Copilot?

Use the feedback action associated with an inline suggestion or next edit suggestion. For chat and agent issues, use the {% data variables.product.prodname_vscode_shortname %} Issue Reporter.

See [Report an unresolved issue](/docs/agents/agent-troubleshooting/troubleshooting.md#report-an-unresolved-issue) for the reporting steps, evidence checklist, and precautions for sharing diagnostic data. Follow the [Copilot issue-reporting guidelines](https://github.com/microsoft/vscode/wiki/Copilot-Issues) to make the report actionable.

## Additional resources

* [GitHub Copilot Trust Center](https://resources.github.com/copilot-trust-center/)
* [Security considerations for AI in {% data variables.product.prodname_vscode_shortname %}](/docs/agents/run/security.md)
* [GitHub Copilot FAQ](https://github.com/features/copilot#faq) in the GitHub documentation
