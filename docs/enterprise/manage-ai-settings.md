---
ContentId: f8a9c3d2-4e7b-5f1a-b6c8-9d0e2f3a7b4c
DateApproved: 12/15/2026
MetaDescription: Manage enterprise AI controls that affect {% data variables.product.prodname_vscode_shortname %} and {% data variables.product.prodname_copilot_short %}.
---

# Manage AI settings in enterprise environments

As an IT or {% data variables.product.prodname_copilot_short %} admin, choose where to manage AI access, tools, and execution in {% data variables.product.prodname_vscode_shortname %}, then verify the controls in the clients and environments your developers use.

You can use {% data variables.product.prodname_copilot_short %} enterprise-managed settings, {% data variables.product.prodname_vscode_shortname %} device policies, and GitHub organization or enterprise settings. These solutions control different layers of the AI experience. Configure an overlapping control in only one system when possible.

## Start with an admin task

* **Plan an AI rollout**: [Choose a management solution](#choose-a-management-solution) and [verify the workflow and controls](#verify-an-ai-rollout).
* **Restrict access**: Review [approved accounts](#restrict-ai-features-to-approved-github-organizations), [harness selection](#runtime-policies-and-harness-selection), and [GitHub service-side controls](#github-organization-and-enterprise-settings).
* **Govern agent tools and customizations**: Configure [tool approvals and permission rules](#configure-agent-tool-approvals), [MCP server access](#configure-managed-mcp-server-access), or [plugins and marketplaces](#manage-agent-plugins-and-marketplaces).
* **Constrain agent execution**: Review [sandboxing](#configure-agent-sandboxing) and [network filtering](#configure-agent-network-filtering) on the execution host.
* **Configure models and data handling**: Set [managed model defaults](#set-managed-model-defaults), review [dictation data](#control-dictation-data), or configure [managed OpenTelemetry](#configure-managed-opentelemetry).
* **Resolve an unexpected restriction or policy result**: Follow [administrator troubleshooting](/docs/enterprise/troubleshooting.md).

If you're a developer rather than an administrator, start with the [AI troubleshooting guidance](/docs/agents/agent-troubleshooting/troubleshooting.md#start-with-basic-checks).

## Choose a management solution

Choose the solution for each control based on its scope. An organization can use all three solutions.

| Control you need | Where to manage it |
|------------------|--------------------|
| Consistent {% data variables.product.prodname_copilot_short %} guardrails across supported clients and keys. | Use [enterprise-managed settings](#copilot-enterprise-managed-settings) with GitHub-supported server, MDM, or file delivery. |
| An editor-specific control on managed {% data variables.product.prodname_vscode_shortname %} installations. | Use [VS Code device policies](#vs-code-device-policies) through operating system or device management tools. |
| {% data variables.product.prodname_copilot_short %} access, model availability, or GitHub-hosted organization behavior. | Use [GitHub organization and enterprise settings](#github-organization-and-enterprise-settings) for account-level and service-side controls. |

Some controls are available through more than one solution. Review the [order of precedence](#understand-precedence) before you combine them.

## Understand the three management solutions

Before you choose a solution, understand where each one is configured, what it controls, and which [agent harness](/docs/agents/concepts/agent-harnesses.md) enforces it:

* {% data variables.product.prodname_copilot_short %} enterprise-managed runtime controls, such as `permissions.*` rule lists and `sandbox`, are enforced by the {% data variables.product.prodname_copilot_short %} harness (Agent Host). They are not enforced by the deprecated Local harness `feature(local-harness)`, {% data variables.product.prodname_anthropic_claude_short %}, or {% data variables.product.prodname_openai_codex_short %}.

* {% data variables.product.prodname_vscode_shortname %} device policies apply at the editor layer and can behave differently across harnesses.

* {% data variables.product.prodname_github %} organization and enterprise settings are complementary service-side controls that govern the signed-in account and {% data variables.product.prodname_github %}-hosted features rather than client or device configuration.

### {% data variables.product.prodname_copilot_short %} enterprise-managed settings

Use enterprise-managed settings for {% data variables.product.prodname_copilot_short %} guardrails that should apply across supported clients, such as {% data variables.product.prodname_vscode_shortname %}, {% data variables.copilot.copilot_cli_short %}, {% data variables.copilot.github_copilot_app %}, and other supported clients.

Administrators can deliver these settings in three ways:

* **Server-managed**: Store `copilot/managed-settings.json` in your enterprise's `.github-private` repository on {% data variables.product.prodname_github %}. {% data variables.product.prodname_github %} delivers the settings automatically to signed-in enterprise members.
* **MDM-managed**: Deploy individual keys to Windows or macOS devices through your MDM platform. Even when you use MDM, these settings use the {% data variables.product.prodname_copilot_short %} format and policy path, not the {% data variables.product.prodname_vscode_shortname %} device-policy namespace.
* **File-based**: Place a local `managed-settings.json` file directly on each machine, such as on Linux or in containers.

Server-managed deployments also support overrides for specific enterprise teams. To customize a supported setting for a team, you mark the key as `overridable` with an enterprise default in `copilot/managed-settings.json`, then map one or more enterprise teams to separate override files. {% data variables.product.prodname_github %} resolves the effective settings based on each person's enterprise team membership, and anyone outside a mapped team receives the enterprise default. Some keys, such as `model` and `fusionTier`, accept `"unmanaged"` to leave non-members unaffected, while list keys such as `permissions.allow`, `permissions.ask`, and `permissions.deny` do not. See [Override enterprise-managed settings for teams](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/override-settings-for-teams).

Refer to the [enterprise-managed settings setup guide](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/get-started) and [settings reference](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings) in the GitHub documentation for supported keys, client coverage, configuration schemas, and precedence. Not every enterprise-managed setting applies to every client. Before you configure a key for {% data variables.product.prodname_vscode_shortname %}, check the **Supported clients** column in the [enterprise-managed settings reference](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings#supported-keys).

### {% data variables.product.prodname_vscode_shortname %} device policies

Use device policies to enforce specific {% data variables.product.prodname_vscode_shortname %} settings on managed installations. Each policy maps to a {% data variables.product.prodname_vscode_shortname %} setting and overrides any default, user, or workspace value so developers cannot change it.

Administrators deploy these policies at the device level through platform management tools, such as Group Policy, Microsoft Intune, macOS configuration profiles, or Linux JSON policy files.

> [!IMPORTANT]
> {% data variables.product.prodname_copilot_short %} harness sessions don't enforce every device policy the same way as Local harness `feature(local-harness)` sessions. The task sections below note known differences. Test a policy in the harness that your developers use before you rely on it.

Refer to [enterprise policy deployment](/docs/enterprise/policies.md) for platform-specific setup and the policy reference.

### GitHub organization and enterprise settings

Use {% data variables.product.prodname_github %} organization and enterprise settings for account-level and service-side controls, such as {% data variables.product.prodname_copilot_short %} access, model availability, preview feature eligibility, content exclusions, MCP registry policies, and organization-provided customizations.

These controls complement enterprise-managed settings and {% data variables.product.prodname_vscode_shortname %} device policies rather than duplicating them. Administrators configure them on {% data variables.product.prodname_github %}, and they follow the signed-in {% data variables.product.prodname_github %} account and its organization or enterprise membership. Service-side restrictions apply alongside client and device policies: for example, disabling a model or turning off **Editor preview features** on {% data variables.product.prodname_github %} prevents developers from using that model or feature even if client policies permit it.

In particular, turning off **Editor preview features** forces `setting(chat.customizations.marketplace.enabled)` and `setting(chat.customizations.copilotConnectors.enabled)` off, even though both default to `true`. Developers can't override this restriction in Settings. Other eligibility requirements and managed restrictions still apply when preview features are permitted.

Refer to [Manage {% data variables.product.prodname_copilot_short %} for your enterprise](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise) for configuration and reference information about these controls.

## Understand precedence

Precedence applies at two levels: across the three management solutions, and across delivery methods within {% data variables.product.prodname_copilot_short %} enterprise-managed settings. Configure an overlapping control in one system when possible, and run **Developer: Policy Diagnostics** to inspect the effective value and its source.

### Across management solutions

When more than one management solution applies, controls layer in this order (highest precedence first):

1. **{% data variables.product.prodname_github %} organization and enterprise settings**: Act as a service-side boundary. If {% data variables.product.prodname_github %} disables {% data variables.product.prodname_copilot_short %} access, a model, or **Editor preview features**, client and device policies cannot re-enable it. As an exception for editor-managed MCP servers, a managed `allowedMcpServers` allowlist takes precedence over a registry-only policy (see [Managed MCP allowlists and registry precedence](#managed-mcp-allowlists-and-registry-precedence)).

1. **{% data variables.product.prodname_copilot_short %} enterprise-managed settings**: Take precedence over {% data variables.product.prodname_vscode_shortname %} device policies when both configure the same control, without merging values.

1. **{% data variables.product.prodname_vscode_shortname %} device policies**: Apply when enterprise-managed settings do not configure that control.

1. **User and workspace settings**: Apply when no policy or managed setting governs the control.

If two systems configure different controls, both controls apply.

### Across managed-settings delivery methods

Within {% data variables.product.prodname_copilot_short %} enterprise-managed settings, when the same key is delivered through more than one method, {% data variables.product.prodname_vscode_shortname %} applies them in this order (highest precedence first):

1. MDM-managed settings.
1. Server-managed settings (after {% data variables.product.prodname_github %} resolves any enterprise team overrides).
1. File-based settings (`managed-settings.json` on the device).

For most keys, the value from the highest-precedence source wins. Some keys, including `permissions.deny`, `permissions.ask`, `permissions.allow`, `sandbox`, and `strictPluginOnlyCustomization`, combine restrictions from multiple sources in the most restrictive direction. See [Precedence of deployment methods](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/deploy-managed-settings#precedence-of-deployment-methods) for the complete and current rules.

## Control access and feature availability

### Restrict AI features to approved GitHub organizations

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Set the `ChatApprovedAccountOrganizations` device policy to require developers to sign in with a {% data variables.product.prodname_github %} account that belongs to an approved organization before AI features are activated.

Provide a JSON array of {% data variables.product.prodname_github %} organization logins, or use `["*"]` to allow any signed-in {% data variables.product.prodname_github %} account. For example, in a Linux `policy.json` file (or with the same policy name and JSON array value in Windows Group Policy or a macOS configuration profile):

```json
{
    "ChatApprovedAccountOrganizations": ["contoso", "contoso-research"]
}
```

The policy is fail-closed. AI features remain disabled until account policy data resolves and the signed-in account belongs to an approved organization. Run **Developer: Policy Diagnostics** to inspect the **Account Policy Gate** state.

### Meet minimum {% data variables.product.prodname_vscode_shortname %} version requirements

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

The managed-settings service can require a minimum {% data variables.product.prodname_vscode_shortname %} version before AI features are available. When the installed version does not meet the requirement:

* Chat shows the required and installed versions and provides the appropriate update action.
* The editor window shows a banner even when Chat is closed. Other editor features remain available.
* The {% data variables.copilot.agents_window %} shows a blocking notice with an **Open Editor Window** action.

If built-in updates are disabled by policy, the notice directs the developer to contact an administrator. AI features become available after the installed version meets the requirement.

### Control the Agent option and {% data variables.copilot.agents_window %}

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

The `ChatAgentMode` device policy controls the `setting(chat.agent.enabled)` {% data variables.product.prodname_vscode_shortname %} setting. Set it to `false` to disable the **Agent** option in the agents dropdown in the {% data variables.copilot.chat_view %} and make the {% data variables.copilot.agents_window %} unavailable. When agent mode is disabled by policy, the built-in **Ask** and deprecated **Edit** modes remain available.

The `ChatAgentMode` policy is not a blanket restriction on [agent sessions](/docs/agents/overview.md). It does not remove Agent Host harnesses, such as **{% data variables.product.prodname_copilot_short %}**, from the [**Session Target** dropdown](/docs/agents/run/agent-harnesses.md#select-a-harness) in the {% data variables.copilot.chat_view %}, so developers can still start agent sessions for those harnesses. Test the available harnesses as well as the dropdown before relying on this policy.

To control agent access at the account level, use [{% data variables.product.prodname_github %} organization and enterprise settings](#github-organization-and-enterprise-settings). To restrict what agent sessions can do, configure [managed permission rules](#manage-permission-rule-lists) and [sandboxing](#configure-agent-sandboxing).

### Control agent tool integrations

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Use these device policies to disable specific tool categories available to chat agents, without turning off chat or other built-in agent tools:

* **`ChatAgentExtensionTools`** (`setting(chat.extensionTools.enabled)`): Set to `false` to prevent agents from using tools contributed by third-party extensions.

* **`BrowserChatTools`** (`setting(workbench.browser.enableChatTools)`): Set to `false` to prevent agents from opening and interacting with pages in the integrated browser.

* **`ChatPluginsEnabled`** (`setting(chat.plugins.enabled)`): Set to `false` to disable [agent plugin](/docs/agent-customization/agent-plugins.md) integration completely. To permit only specific plugins or marketplaces instead, see [Manage agent plugins and marketplaces](#manage-agent-plugins-and-marketplaces).

### Configure {% data variables.product.prodname_copilot_short %} code review

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

{% data variables.product.prodname_copilot_short %} code review generates review comments and suggestions directly in the editor for selected code, uncommitted changes, and pull requests. Use these device policies to control which code review entry points are available:

* **`CopilotReviewSelection`** (`setting(github.copilot.chat.reviewSelection.enabled)`): Set to `false` to disable code review for selected code in the editor.

* **`CopilotReviewAgent`** (`setting(github.copilot.chat.reviewAgent.enabled)`): Set to `false` to disable the code review agent for uncommitted changes and pull requests.

Learn more about [Copilot code review](https://docs.github.com/copilot/how-tos/use-copilot-agents/use-code-review) in the GitHub documentation.

### Configure next edit suggestions

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Next edit suggestions (NES) predict and propose follow-up edits across a file in the editor based on a developer's recent changes, beyond standard ghost-text completions.

Set the `CopilotNextEditSuggestions` device policy (`setting(github.copilot.nextEditSuggestions.enabled)`) to `false` to disable next edit suggestions while keeping standard inline completions available. Learn more about [next edit suggestions](/docs/editing/ai-powered-suggestions.md#next-edit-suggestions).

### Enable or disable the copilot command

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

{% data variables.product.prodname_vscode_shortname %} includes a `copilot` command that starts {% data variables.copilot.copilot_cli %}. When {% data variables.copilot.copilot_cli_short %} isn't installed, the command offers to install it from GitHub. On Windows, setup can also [add the command to `PATH` and install {% data variables.copilot.copilot_cli_short %}](/docs/setup/windows.md#set-up-the-copilot-command).

Set the `CopilotCliCommand` device policy to `false` to turn off the command. This policy controls the `setting(chat.copilotCliCommand.enabled)` {% data variables.product.prodname_vscode_shortname %} setting. When the policy is disabled:

* New integrated terminals don't include the `copilot` command.
* On Windows, setup doesn't show its **{% data variables.copilot.copilot_cli %}** page or install {% data variables.copilot.copilot_cli_short %}. The next time setup runs, for example during an update, it removes the `copilot` command from `PATH`. Until then, the command doesn't install {% data variables.copilot.copilot_cli_short %}.

The policy doesn't affect a {% data variables.copilot.copilot_cli_short %} installation that you deploy separately. To control which {% data variables.copilot.copilot_cli_short %} version developers use and where it comes from, disable the policy and deploy {% data variables.copilot.copilot_cli_short %} with your own software distribution tools. Learn more about [installing {% data variables.copilot.copilot_cli %}](https://docs.github.com/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli).

Whether developers can use {% data variables.copilot.copilot_cli_short %} is controlled by your [GitHub organization and enterprise settings](#github-organization-and-enterprise-settings), which {% data variables.copilot.copilot_cli_short %} applies after sign-in.

### Control {% data variables.copilot.github_environments %}

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies), [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Registering a development machine as a [{% data variables.copilot.github_environment %}](/docs/agents/run/remote-agent-sessions.md#github-environments) lets developers access its agent sessions from supported {% data variables.product.prodname_copilot_short %} clients. Administrators can control this registration and connection path to meet remote-access and data-handling requirements while allowing approved cross-device work.

Set the `ChatAgentHostGitHubEnvironments` device policy to `false` to prevent sharing a machine as a {% data variables.copilot.github_environment %} and discovering or connecting to other registered machines through this feature. The policy controls `setting(chat.agentHost.githubEnvironments.enabled)` and requires {% data variables.product.prodname_vscode_shortname %} 1.144 or later.

Use the `remoteControl.mode` managed setting to control access:

* `disabled` blocks host registration and withdraws any existing registration.
* `requireSSO` blocks host registration and withdraws any existing registration when the registering account doesn't match an approved GitHub.com organization or GitHub Enterprise Cloud host.

If either policy blocks access, {% data variables.product.prodname_vscode_shortname %} also prevents sharing, discovery, and connections through {% data variables.copilot.github_environments %}. Neither `enabled` nor `requireSSO` starts sharing or forces the feature on.

These controls don't govern all remote connectivity. Review SSH, dev tunnels, and other clients' policies separately before treating them as an organization-wide remote-access boundary.

## Control agent harnesses

### {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} availability

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings), [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

By default, the {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} harnesses are disabled in {% data variables.product.prodname_vscode_shortname %} whenever {% data variables.product.prodname_copilot_short %} enterprise-managed settings apply (through server-managed, MDM-managed, or file-based delivery). Because those harnesses cannot enforce {% data variables.product.prodname_copilot_short %}'s managed runtime controls, {% data variables.product.prodname_vscode_shortname %} disables them automatically without deleting existing sessions. This restriction applies to harness availability, not to {% data variables.product.prodname_anthropic_claude_short %} or OpenAI models selected in a {% data variables.product.prodname_copilot_short %} harness session.

Without a `vscode.allowedHarnesses` exception, the presence of any managed setting triggers this restriction, even if a rule list is empty or a feature is off (for example, `permissions.disableBypassPermissionsMode`, `permissions.allow`, `permissions.ask`, or `permissions.deny` including `[]`, `sandbox.enabled: false`, or managed plugin and telemetry settings). User settings (`setting(chat.agentHost.claudeAgent.enabled)`, `setting(chat.agentHost.codexAgent.enabled)`), device policies (`Claude3PIntegration: true`, `Codex3PIntegration: true`), and separate provider credentials (a {% data variables.product.prodname_anthropic_claude_short %} API key or ChatGPT account) do not bypass it.

Starting with {% data variables.product.prodname_vscode_shortname %} 1.147, you can permit one or both harnesses by listing the lowercase IDs `claude` and `codex` in `vscode.allowedHarnesses`. You can distribute the list through file-based or native MDM-managed settings.

For server-managed delivery, add the following entry to `copilot/managed-settings.json` in your enterprise's `.github-private` repository.

```json
{
    "vscode": {
        "allowedHarnesses": ["claude", "codex"]
    }
}
```

The list permits only the harnesses it names, and other entries are ignored. Setting `[]` or omitting `vscode.allowedHarnesses` keeps both harnesses disabled.

`vscode.allowedHarnesses` only lifts the default managed-settings restriction. Other controls still disable a harness, including `vscode.temporaryAllowLocalHarness: false`, turning off **Editor preview features** in {% data variables.product.prodname_github %} organization or enterprise settings, and device policies (`Claude3PIntegration` or `Codex3PIntegration` set to `false`).

> [!WARNING]
> Permitting a harness does not make it enforce your enterprise-managed settings. {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} sessions run without {% data variables.product.prodname_copilot_short %}'s managed permission, sandbox, MCP, and plugin controls. Review your organization's requirements before permitting these harnesses.

#### Disable {% data variables.product.prodname_anthropic_claude_short %} or {% data variables.product.prodname_openai_codex_short %} with device policies

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

If you do not use {% data variables.product.prodname_copilot_short %} enterprise-managed settings, or want an explicit device-level restriction, use these {% data variables.product.prodname_vscode_shortname %} device policies:

* **`Claude3PIntegration`** (`setting(chat.agentHost.claudeAgent.enabled)`): Set to `false` to disable {% data variables.product.prodname_anthropic_claude_short %} agent sessions.

* **`Codex3PIntegration`** (`setting(chat.agentHost.codexAgent.enabled)`): Set to `false` to disable {% data variables.product.prodname_openai_codex_short %} agent sessions.

Setting either device policy to `true` does not bypass the default managed-settings restriction above. Learn more about [third-party agent harness requirements and setup](/docs/agents/run/agent-harnesses.md#requirements-and-setup).

#### For developers: if {% data variables.product.prodname_anthropic_claude_short %} or {% data variables.product.prodname_openai_codex_short %} is missing

If you are a developer and need access to one of these harnesses:

1. Run **Developer: Policy Diagnostics** from the Command Palette to inspect the effective `Claude3PIntegration` and `Codex3PIntegration` policies and their sources.
1. Contact the IT team that deployed the managed settings with the unavailable harness and the relevant policy values and sources.
1. If you don't know who owns the settings, ask your IT help desk to route the request to the administrator responsible for {% data variables.product.prodname_copilot_short %} enterprise-managed settings or device management.

You cannot restore access by changing your user or workspace settings.

### Runtime policies and harness selection

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings), [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Enterprise-managed settings and device policies can require the {% data variables.product.prodname_copilot_short %} harness, route to it automatically when runtime policies apply, or set a starting default. When multiple controls apply, they take precedence in this order:

| Control | Behavior in {% data variables.product.prodname_vscode_shortname %} |
|---------|--------------------------------------------------------------------|
| `vscode.temporaryAllowLocalHarness: false` (1.143+) | Prohibits Local, {% data variables.product.prodname_anthropic_claude_short %}, and {% data variables.product.prodname_openai_codex_short %}. Takes precedence over `vscode.temporaryDefaultToLocalHarness: true` and `vscode.allowedHarnesses`. Setting it to `true` does not override other policies. |
| `vscode.temporaryDefaultToLocalHarness: true` (1.142+) | Suppresses automatic routing to the {% data variables.product.prodname_copilot_short %} harness during migration off Local. Does not restore {% data variables.product.prodname_anthropic_claude_short %} or {% data variables.product.prodname_openai_codex_short %}. See [Keep Local harness as default](#keep-local-harness-as-default). |
| `sandbox.enabled: true` or nonempty `permissions.deny` (1.143+) | Automatically requires the {% data variables.product.prodname_copilot_short %} harness unless the [temporary Local default](#keep-local-harness-as-default) applies. |
| `ChatEditorPreferCopilotHarness` (device policy) | Prefers the {% data variables.product.prodname_copilot_short %} harness when a new editor chat would otherwise use Local, without prohibiting other harnesses. |

Other `permissions.*` settings and an empty `permissions.deny` list do not trigger automatic routing, although empty permission rule lists still affect [tool approvals in {% data variables.product.prodname_copilot_short %} harness sessions](#manage-permission-rule-lists).

Automatic routing is separate from the [default {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} restriction](#claude-and-codex-availability), which depends on the presence of managed settings. Use `vscode.allowedHarnesses` to permit those harnesses while enterprise-managed settings apply. For conversation and archive behavior when {% data variables.product.prodname_copilot_short %} is required, see [continue an existing Local conversation](/docs/agents/run/move-to-copilot.md#continue-an-existing-local-conversation).

### Keep Local harness as default

`feature(local-harness)`

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Starting with {% data variables.product.prodname_vscode_shortname %} 1.142, organizations can keep the Local harness `feature(local-harness)` as the default for new agent sessions and prevent automatic selection of the {% data variables.product.prodname_copilot_short %} harness.

Set `vscode.temporaryDefaultToLocalHarness` to `true` in your enterprise-managed settings:

```json
{
    "vscode": {
        "temporaryDefaultToLocalHarness": true
    }
}
```

This control suppresses [automatic routing to the {% data variables.product.prodname_copilot_short %} harness](#runtime-policies-and-harness-selection), including routing triggered by managed sandbox requirements or nonempty deny lists. It does not change explicit, remembered, or current harness choices, and it does not override `vscode.temporaryAllowLocalHarness: false`. Set `vscode.temporaryDefaultToLocalHarness` to `false` or remove the key to restore normal harness routing.

> [!WARNING]
> The Local harness does not enforce runtime-only sandbox and permission rules. Those managed rules continue to be enforced in {% data variables.product.prodname_copilot_short %} harness sessions. Review the security impact before you use this temporary control.

## Configure models and data handling

### Set managed model defaults

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Give developers a consistent starting model without locking their choices. Managed model defaults take precedence over saved personal preferences for new conversations in both the {% data variables.copilot.chat_view %} and the {% data variables.copilot.agents_window %}. Developers can still change the model or tier within a conversation, and existing conversations keep their selections. Removing a managed default restores saved personal preferences for new conversations.

Set the top-level `model` managed setting to choose either:

* **A specific model ID**: Starts new conversations on that available model.

* **Automatic selection (`"auto"`)**: Starts new conversations on Auto or [{% data variables.product.prodname_copilot_short %} Fusion](/docs/agent-customization/automatic-model-selection.md#use-copilot-fusion). A value of `"fusion"` is also accepted as `"auto"`, without enabling Fusion or granting access to an unavailable tier.

For automatic selection, starting with {% data variables.product.prodname_vscode_shortname %} 1.144 you can also set `fusionTier` to choose the starting Auto or Fusion tier for {% data variables.product.prodname_copilot_short %} harness sessions (not Local sessions). `fusionTier` takes precedence over the legacy `autoTier` setting:

| `fusionTier` value | Starting tier |
|--------------------|---------------|
| `"standard"` | Fusion **Standard**, or Auto **Balance** when Fusion is unavailable. |
| `"high"` | Fusion **High** when available, otherwise Auto **Intelligence**. |
| `"max"` | Fusion **Max** when available. If it isn't available, the runtime default remains in effect. |
| `"unmanaged"` | No managed tier selection. The legacy `autoTier` setting is also ignored. |

For example, add the following values to your enterprise-managed settings:

```json
{
    "model": "auto",
    "fusionTier": "high"
}
```

To verify the model default, check **Org default** in the model picker and the briefcase indicator for `setting(chat.defaultModel)` in Settings. See [Organization-managed model defaults](/docs/agent-customization/language-models.md#organization-managed-model-defaults).

### Set a default chat model

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Set the `ChatDefaultModel` device policy to choose the default model for new conversations on managed {% data variables.product.prodname_vscode_shortname %} devices. This policy controls `setting(chat.defaultModel)` and accepts `auto`, a model family name, or a full model ID.

Developers can select another model for an individual conversation. Reopened conversations keep their saved model.

For cross-client defaults delivered through {% data variables.product.prodname_copilot_short %} enterprise-managed settings (which take precedence over `ChatDefaultModel`), see [Set managed model defaults](#set-managed-model-defaults).

### Control dictation data

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Use the following device policies to control whether [dictation](/docs/configure/accessibility/voice.md#use-built-in-dictation) audio and transcripts leave the developer's device.

| Policy | Setting | Behavior |
|--------|---------|----------|
| `DictationEnabled` | `setting(dictation.enabled)` | Controls whether built-in dictation is available. |
| `DictationModel` | `setting(dictation.model)` | Selects an on-device model or the `mai` cloud transcription service. |
| `DictationLLMCleanup` | `setting(dictation.experimental.llmCleanup)` | Controls whether final transcripts are sent to a language model for cleanup. |

To keep dictation audio on the device, set `DictationModel` to `nemotron-3.5-asr-streaming-0.6b`. In {% data variables.product.prodname_vscode_shortname %} for the Web, where on-device transcription is not supported, this policy makes dictation unavailable.

To prevent transcript text from being sent to a language model, set `DictationLLMCleanup` to `false`. For more information, see [Dictation privacy](/docs/configure/accessibility/voice.md#understand-dictation-privacy).

## Govern agents, tools, and customizations

### Configure managed MCP server access

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings), [{% data variables.product.prodname_github %} organization and enterprise settings](#github-organization-and-enterprise-settings)

Use `allowedMcpServers` in {% data variables.product.prodname_copilot_short %} enterprise-managed settings to limit which [MCP servers](/docs/agent-customization/mcp-servers.md) developers can install and run. Use `deniedMcpServers` to block servers even when they match the allowlist. Configure these keys through a [supported managed-settings delivery method](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/get-started), not in a developer's editor settings or `mcp.json`.

For example, the following managed settings permit remote servers under `https://mcp.example.com/`, except the blocked endpoint:

```json
{
    "allowedMcpServers": [
        {
            "serverUrl": "https://mcp.example.com/*"
        }
    ],
    "deniedMcpServers": [
        {
            "serverUrl": "https://mcp.example.com/blocked"
        }
    ]
}
```

Each rule uses one matcher:

* `serverUrl` matches a remote server's URL and supports `*` wildcards.
* `serverCommand` matches a local server's exact command followed by its arguments, in order.
* `serverName` matches the configured server name. The configuration author supplies this name, so it does not verify the command, endpoint, or publisher.

Prefer command or URL rules when you need to constrain what runs or where it connects. If the allowlist contains command rules, local servers must match a command rule rather than a name rule. If it contains URL rules, remote servers must match a URL rule.

#### Managed MCP allowlists and registry precedence

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings), [{% data variables.product.prodname_github %} organization and enterprise settings](#github-organization-and-enterprise-settings)

An MCP registry is a catalog for discovering and installing servers. A managed allowlist determines which servers your organization permits. Starting with {% data variables.product.prodname_vscode_shortname %} 1.145, an enterprise-managed allowlist takes precedence over registry-only access for editor-managed MCP servers:

| Server configuration | Result |
|----------------------|--------|
| Matches the managed allowlist but is absent from the registry. | Permitted, unless a deny rule or MCP disablement blocks it. |
| Appears in the registry but does not match the managed allowlist. | Blocked. Registry membership does not grant an exception. |

The registry remains available for discovery. These precedence rules apply to editor-managed servers, including Local harness `feature(local-harness)` sessions, not servers owned by an [Agent Host](/docs/agents/concepts/agent-host.md).

* An explicit `allowedMcpServers: []` blocks all servers. It does not fall back to registry approval.
* Removing `allowedMcpServers` restores the effective access mode, including registry-only access, and any deny rules.
* Deny rules and explicit MCP disablement, such as `setting(chat.mcp.access)` set to `"none"`, still take priority over the allowlist.

User settings and workspace server definitions cannot broaden the enterprise-managed allowlist or remove its deny rules. Commands and URLs are checked again after variable resolution. Configuration edits must still match the managed rules, even if the server keeps its registry name.

See [Verify applied managed settings](#verify-applied-managed-settings) to inspect the effective configuration and its source.

#### Understand MCP registry policy refresh failures

**Configured with:** [{% data variables.product.prodname_github %} organization and enterprise settings](#github-organization-and-enterprise-settings)

{% data variables.product.prodname_github %} organization and enterprise policies can restrict MCP access to servers in the configured registry. Starting with {% data variables.product.prodname_vscode_shortname %} 1.145, a temporary network or service failure while refreshing that policy does not remove a previously received restriction. {% data variables.product.prodname_vscode_shortname %} retains the last known registry URL and access restriction.

A response confirming that no registry applies removes the cached registry restriction. Signing out or switching accounts also clears it.

> [!IMPORTANT]
> Retaining a cached policy is not a startup enforcement guarantee. If no registry policy is cached and the first fetch fails, registry policy alone does not restrict MCP access. For restrictions that must apply independently of a successful {% data variables.product.prodname_github %} policy fetch, configure the `ChatMCP` [device policy](/docs/enterprise/policies.md).

This refresh behavior applies to editor-managed MCP servers. It is separate from [managed MCP allowlist precedence](#managed-mcp-allowlists-and-registry-precedence) and does not describe enforcement for Agent Host-owned servers.

### Enable or disable hooks

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies), [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Hook controls depend on the selected harness. For {% data variables.product.prodname_copilot_short %} harness sessions, use [Policy Hooks](#verify-policy-hook-coverage) and the [managed hook-source controls](#restrict-hook-sources) below.

The `ChatHooks` policy enforces `setting(chat.useHooks)`. In Copilot sessions, setting it to `false` stops repository hooks and hooks declared by custom agents. It does not stop user hooks, policy hooks, or hooks that the runtime loads from installed plugin folders. Do not treat it as a global hook-disable policy. Review [hook execution controls](/docs/agent-customization/hooks.md#control-which-hooks-run) and verify the sources your developers use.

> [!NOTE]
> **For Local harness sessions:** `feature(local-harness)` Set the `ChatHooks` policy to `false` to disable hook execution in that harness.

<a name="use-the-sdk-harness-for-policy-hooks"></a>

#### Verify Policy Hook coverage

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

{% data variables.product.prodname_copilot_short %} Policy Hooks apply to Copilot harness sessions, which use the {% data variables.copilot.copilot_sdk_short %} hook implementation. Confirm that developers select **Copilot** from the [**Session Target** UI control](/docs/agents/run/agent-harnesses.md#select-a-harness) before relying on these hooks for enforcement. Test the required hook behavior in the session that will perform the work.

Local harness `feature(local-harness)` sessions do not load SDK Policy Hooks. Configuring hooks for one harness does not enforce them in another harness. See [hook compatibility](/docs/agent-customization/hooks.md#choose-the-hook-implementation-for-your-session).

When moving to Copilot, inventory policy hooks, managed plugins, and any permitted user or repository hooks. Convert and test their scripts as well as their configuration. See [Migrate hooks](/docs/agent-customization/migrate-customizations.md#migrate-hooks).

Test failures and timeouts separately. The [Copilot command-hook reference](https://docs.github.com/en/copilot/reference/hooks-reference#exit-codes-for-command-hooks) documents timeouts as fail-open even for policy hooks. A requirement for complete audit coverage or fail-closed enforcement therefore needs more than the presence of a hook file.

> [!WARNING]
> Copilot policy hooks run on the host, outside the session sandbox. Keep their scripts in administrator-controlled locations. Do not promote a repository hook to a policy hook while retaining a workspace-controlled script path; that would run editable workspace code outside the sandbox. See [policy hooks and sandboxed sessions](https://docs.github.com/en/copilot/reference/hooks-reference#sandboxed-sessions).

<a id="deploy-hooks-through-managed-plugins"></a>

#### Restrict hook sources

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies), [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Set `ChatAllowManagedHooksOnly` to allow hooks only from enterprise-managed sources and plugins that policy force-enables. Set `ChatStrictPluginOnlyCustomization` when you also need to block standalone user and workspace skills, agents, instructions, and MCP servers.

Plugin distribution is a separate decision. To force-enable plugins or govern marketplaces across supported {% data variables.product.prodname_copilot_short %} clients, use the plugin controls in the [enterprise-managed settings reference](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings#enabledplugins).

### Manage agent plugins and marketplaces

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies), [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Use the following VS Code device policies to govern [agent plugins](/docs/agent-customization/agent-plugins.md) and customization discovery in {% data variables.product.prodname_vscode_shortname %}:

* `ChatEnabledPlugins` force-enables or force-disables named plugins.
* `ChatExtraMarketplaces` adds plugin marketplaces.
* `ChatStrictMarketplaces` restricts plugin installation to approved marketplace sources. An empty list blocks installation from all marketplaces.
* `ChatCustomizationMarketplace` controls the unified **Browse** discovery surface. When disabled, marketplace discovery remains available in the existing customization management pages.
* `ChatCopilotConnectors` controls connector discovery and whether connected connector MCP servers are available to {% data variables.product.prodname_copilot_short %} sessions.

Plugins blocked by policy remain visible but appear disabled. In **Customize** > **Plugins**, policy-managed plugins are identified as managed by policy, and their toggles are locked. Marketplaces managed by policy are identified in the marketplace picker.

For cross-client plugin governance instead of {% data variables.product.prodname_vscode_shortname %}-only policy, follow [Manage plugin marketplaces and plugins](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/manage-plugin-marketplaces-and-plugins) to configure {% data variables.product.prodname_copilot_short %} enterprise-managed settings.

Enterprise-managed plugin settings only require or block plugins. They don't set optional defaults.

For optional project-specific plugins, use [repository defaults](/docs/agent-customization/agent-plugins.md#workspace-plugin-recommendations). Members can turn off these defaults unless managed policy requires the plugin.

The enterprise-managed `strictKnownMarketplaces` setting also disables built-in marketplaces. Configure the permitted sources explicitly.

### Configure agent tool approvals

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings), [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

In {% data variables.product.prodname_copilot_short %} harness sessions, enterprise-managed `permissions.*` settings provide two layers of control: [session permission levels](#manage-permission-levels) (which presets developers can choose in the permissions picker) and [permission rule lists](#manage-permission-rule-lists) (per-operation deny, ask, and allow rules for shell commands, files, and network domains). For editor-specific approval controls, use the {% data variables.product.prodname_vscode_shortname %} device policies below.

#### Manage permission levels

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Control which permission levels developers can select and the initial level for new sessions:

| Managed setting | Effect in {% data variables.product.prodname_vscode_shortname %} |
|-----------------|------------------------------------------------------------------|
| `permissions.disableBypassPermissionsMode` | Set to `"disable"` to disable **Allow all** in the permissions picker. |
| `permissions.disableAssistedPermissionsMode` | Set to `true` to disable **{% data variables.copilot.assisted_permissions_caps %}** in the permissions picker. |
| `permissions.defaultMode` | Sets the initial permission level. Supported values are `"manual"`, `"assisted"`, and `"allow-all"`. |

For example, start sessions with **{% data variables.copilot.assisted_permissions_caps %}** when available, while preventing **Allow all**:

```json
{
    "permissions": {
        "disableBypassPermissionsMode": "disable",
        "disableAssistedPermissionsMode": false,
        "defaultMode": "assisted"
    }
}
```

If the configured default is unavailable, new sessions use **Manual permissions**. Setting a default doesn't prevent developers from switching to another permission level that the organization allows.

In both the editor and the {% data variables.copilot.agents_window %}, supported permission levels restricted by policy remain visible but disabled. Unsupported permission levels aren't shown.

These managed settings control [session permission levels](/docs/agents/run/approvals.md#permission-levels). The `ChatToolsAutoApprove` device policy controls global auto-approval separately. Refer to the [enterprise-managed settings reference](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings) for configuration and deployment details.

#### Manage permission rule lists

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Configure `permissions.deny`, `permissions.ask`, and `permissions.allow` as JSON arrays of rule strings (for example, `"Shell(git push *)"`, `"Read(~/.ssh/**)"`, `"Edit(/src/**)"`, or `"Domain(api.github.com)"`) to govern individual tool calls.

| Managed setting | Effect in {% data variables.product.prodname_vscode_shortname %} |
|-----------------|------------------------------------------------------------------|
| `permissions.deny` | Blocks matching operations without showing an approval prompt. |
| `permissions.ask` | Requires a fresh, one-time confirmation (**Allow Once** or **Skip**) for matching operations. |
| `permissions.allow` | Permits matching operations to run without prompting. |

Rules evaluate in `deny` > `ask` > `allow` order. Selectors match shell commands (`Shell(...)`, `Bash(...)`, `PowerShell(...)`), file reads and edits (`Read(...)`, `Edit(...)`), and network origins (`Domain(...)`). For the full rule syntax and multi-source combination rules, see [managed permission rules in the enterprise-managed settings reference](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings#deny-ask-allow).

When no managed rule lists are configured, {% data variables.product.prodname_vscode_shortname %} uses its normal approval flow based on the session's permission level and saved approvals. Declaring managed rule lists changes how unmatched tool calls behave:

* **Any managed `permissions.allow` list turns on approval-by-default for unmatched calls, including `[]`.** An empty list permits nothing, so every shell, file, URL, MCP, and custom-tool call prompts for approval.
* **Declaring `permissions.deny` or `permissions.ask` also turns on approval-by-default for unmatched shell, file, and URL requests.** For server-managed settings, an empty `deny` or `ask` list (`[]`) has the same effect whenever the key is present.
* **Managed approval prompts are strictly one-time.** They offer only **Allow Once** and **Skip**. Selecting **Allow all**, using **{% data variables.copilot.assisted_permissions_caps %}**, or relying on saved session or persistent approvals does not settle these prompts, so developers see a prompt every time.

> [!CAUTION]
> **Avoid `{"overridable": []}` when piloting permission rules with server-managed team overrides.** In server-managed deployments, the value inside `overridable` in `copilot/managed-settings.json` is the enterprise default delivered to every user outside a mapped team. Unlike scalar keys such as `model`, permission list keys have no `"unmanaged"` value. Setting `{"overridable": []}` at the enterprise level to pilot rules for one team delivers `[]` to everyone else and prompts non-members for one-time approval on every tool call. Omit `permissions.allow`, `permissions.ask`, and `permissions.deny` from `copilot/managed-settings.json` unless you intend to enable approval-by-default across the enterprise. To test rules with a pilot group first, deliver them to that group through MDM or file-based settings instead. See [Override enterprise-managed settings for teams](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/override-settings-for-teams).

#### Define managed shell permission rules

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

Use regular expressions in shell permission rules to match command alternatives or word boundaries with a single rule. `Shell(...)`, `Bash(...)`, and `PowerShell(...)` rules accept JavaScript regular expressions written as `/pattern/flags` in `permissions.deny`, `permissions.ask`, and `permissions.allow`.

For example, require approval for commands that start with `git push` or `git pull`:

```json
{
    "permissions": {
        "ask": ["Shell(/^git\\s+(push|pull)\\b/)"]
    }
}
```

Escape backslashes in JSON strings, as shown by `\\s` and `\\b` in this example.

#### Disable global auto-approval

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Set the `ChatToolsAutoApprove` device policy to `false` to prevent developers from enabling global auto-approval. While this policy is set, tool confirmations offer only one-time approval, and tool approvals that developers saved earlier aren't applied.

> [!CAUTION]
> Global auto-approval bypasses security prompts for tool invocations. Disable it unless your threat model explicitly supports this behavior.

#### Limit automatic approval for specific tools

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Use the `ChatToolsEligibleForAutoApproval` device policy to configure tool approval eligibility. This policy controls `setting(chat.tools.eligibleForAutoApproval)`, but its enforcement differs by harness:

* For Local harness `feature(local-harness)` sessions, setting a tool to `false` requires manual approval for that tool and removes its auto-approval option.

* For {% data variables.product.prodname_copilot_short %} harness sessions, a tool marked `false` removes **Allow all** from the permissions picker for the whole session. It does not require confirmation for each call to that tool. **{% data variables.copilot.assisted_permissions_caps %}** and saved session approvals can still approve it.

For {% data variables.product.prodname_copilot_short %} session-level restrictions, use [managed permission levels](#manage-permission-levels). Verify the actual approval behavior in the intended harness. A policy value in diagnostics alone does not demonstrate per-call confirmation.

#### Configure terminal auto-approval

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Set the `ChatToolsTerminalEnableAutoApprove` device policy to `false` to turn off rule-based terminal auto-approval. For Local harness `feature(local-harness)` sessions, this policy does not prevent automatic approval of sandboxed commands or approval through session-level permissions.

For {% data variables.product.prodname_copilot_short %} harness sessions, the policy requires approval for commands that run through the built-in shell tool. Set `ChatAgentHostCustomTerminalTool` to `false` to keep these sessions on that tool.

Learn more about [tool approval](/docs/agents/run/approvals.md#tool-approval).

### Configure organization-level custom instructions

**Configured with:** [{% data variables.product.prodname_github %} organization and enterprise settings](#github-organization-and-enterprise-settings)

Organization administrators create custom instructions on {% data variables.product.prodname_github %}. When `setting(github.copilot.chat.organizationInstructions.enabled)` is `true`, supported {% data variables.product.prodname_copilot_short %} sessions in {% data variables.product.prodname_vscode_shortname %} include organization instructions that the signed-in account can access.

Learn how to [add custom instructions for your organization](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-organization-instructions).

### Configure organization-level custom agents

**Configured with:** [{% data variables.product.prodname_github %} organization and enterprise settings](#github-organization-and-enterprise-settings)

Organization administrators create custom agents on {% data variables.product.prodname_github %}. When `setting(github.copilot.chat.organizationCustomAgents.enabled)` is `true`, organization and enterprise agents that the signed-in account can access appear in the agents dropdown.

Learn how to [create custom agents for your organization](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/create-custom-agents).

## Configure security and observability

### Configure agent sandboxing

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

For {% data variables.product.prodname_copilot_short %} harness sessions, use the [session sandbox controls](/docs/agents/run/agent-sandboxing.md#control-sandboxing-for-the-current-session) and verify the [effective sandbox policy](/docs/agents/run/agent-sandboxing.md#inspect-the-effective-sandbox-policy) on the machine where commands run.

<a id="deploy-copilot-managed-sandbox-settings"></a>

Use the shared `sandbox` key in enterprise-managed settings to enforce supported minimum sandbox restrictions. Follow the [sandbox schema and minimum client versions](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings#sandbox). Verify policy delivery and the [effective sandbox policy](/docs/agents/run/agent-sandboxing.md#inspect-the-effective-sandbox-policy) where the agent runs, including remote hosts and containers. Local harness `feature(local-harness)` sessions cannot enforce these runtime-only controls.

<details>
<summary>Sandbox device policies for Local harness sessions</summary>

The following {% data variables.product.prodname_vscode_shortname %} device policies are deprecated and apply to Local harness `feature(local-harness)` sessions. They do not enforce sandboxing for Copilot harness sessions.

| Policy | Local-session behavior |
|--------|------------------------|
| `ChatAgentSandboxEnabled` | Requires or disables sandboxing for supported terminal commands. |
| `ChatAgentSandboxAllowNetwork` | Controls outbound network access for sandboxed terminal commands. |
| `ChatAgentSandboxAllowUnsandboxedCommands` | Controls whether a command can run outside the sandbox after user confirmation. |

Local harness `feature(local-harness)` sessions approve sandboxed terminal commands automatically. The [terminal auto-approval policy](#configure-terminal-auto-approval) controls rule-based approval, not sandbox auto-approval.

</details>

### Configure agent network filtering

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Set the `ChatAgentNetworkFilter` device policy to `true` to restrict network access according to the allowed and denied domain policies.

Use `ChatAgentAllowedNetworkDomains` for permitted domain patterns and `ChatAgentDeniedNetworkDomains` for blocked patterns. Denied domains take precedence.

In Local harness `feature(local-harness)` sessions, network filtering applies to the fetch tool and Integrated Browser. In {% data variables.product.prodname_copilot_short %} harness sessions, these policies also apply to the Integrated Browser.

When the `ChatAgentNetworkFilter` policy is `true` and the `ChatAgentAllowedNetworkDomains` policy contains permitted domains, {% data variables.product.prodname_copilot_short %} harness sessions block the runtime's web fetch tool from accessing domains outside that list, even with **Allow all** selected. This restriction does not require sandboxing.

Terminal coverage depends on the selected harness, platform, and sandbox configuration. See [Configure sandbox network access](/docs/agents/run/agent-sandboxing.md#configure-network-access).

Restart {% data variables.product.prodname_vscode_shortname %} after you change network filtering settings so new Integrated Browser sessions use the updated policy.

### Configure managed OpenTelemetry

**Configured with:** [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#copilot-enterprise-managed-settings)

The enterprise-managed `telemetry` block configures OpenTelemetry export for both the {% data variables.copilot.copilot_chat_short %} extension and the [Agent Host](/docs/agents/concepts/agent-host.md) without requiring developers to opt in through personal OTel settings. After a configuration change, {% data variables.product.prodname_vscode_shortname %} restarts the local Agent Host automatically, while the extension might offer **Reload Window**. For editor-only `CopilotOtel*` device policies instead of cross-client managed settings, see [Configure telemetry export with OpenTelemetry](#configure-telemetry-export-with-opentelemetry).

Starting with {% data variables.product.prodname_vscode_shortname %} 1.143, {% data variables.product.prodname_copilot_short %} harness sessions support two additional options:

* **`telemetry.filePath`**: Saves Agent Host telemetry to a JSONL file without running an OTLP collector. A managed file destination takes precedence over collector configuration (and `telemetry.headersProvider` does not apply) unless managed `telemetry.enabled` is `false`, which turns off export. See [Export managed telemetry to a file](/docs/agents/guides/monitoring-agents.md#export-managed-telemetry-to-a-file).

* **`telemetry.headersProvider`**: Generates and refreshes HTTP headers for OTLP export to supply collector metadata, route telemetry, or authenticate with the collector. See [Configure dynamic headers](/docs/agents/guides/monitoring-agents.md#configure-dynamic-headers).

Keep these rules in mind when deploying managed telemetry:

* **Whole-block precedence**: The [highest-precedence delivery source](#across-managed-settings-delivery-methods) that supplies `telemetry` owns the entire block. Omitted fields do not inherit values from lower-precedence sources.

* **Capture controls and environment variables**: Identity capture is off by default and independent of content capture. Review both controls before deployment, and remove conflicting OpenTelemetry environment variables from managed devices.

For the configuration schema and supported clients, see [`telemetry` in the enterprise-managed settings reference](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings#telemetry).

### Configure telemetry export with OpenTelemetry

**Configured with:** [{% data variables.product.prodname_vscode_shortname %} device policies](#vs-code-device-policies)

Use the `CopilotOtel*` device policies to control [OpenTelemetry](https://opentelemetry.io/) export for {% data variables.product.prodname_copilot_short %} in {% data variables.product.prodname_vscode_shortname %}. These policies cover export enablement, the collector endpoint and protocol, content and identity capture, the service name, resource attributes, and exporter headers.

For the complete list of policies and the settings they control, see the [enterprise policy reference](/docs/enterprise/policies.md#vs-code-enterprise-policy-reference).

## Verify an AI rollout

Follow the [deployment pilot checklist](/docs/enterprise/deployment.md#validate-a-pilot) before expanding access. For AI workflows, record the client, signed-in account, harness, and execution host used in each test.

* Confirm the effective policy values and their sources with **Developer: Policy Diagnostics**. A delivered value does not establish that every harness enforces it in the same way.
* Test an approved workflow and a harmless operation that policy should block in the intended harness. Check actual execution and approval behavior, not only the agent's response.
* For sandbox requirements, inspect the [effective sandbox policy](/docs/agents/run/agent-sandboxing.md#inspect-the-effective-sandbox-policy) where commands run. Repeat checks on approved remote hosts and containers.
* Give developers a support contact. Use [administrator troubleshooting](/docs/enterprise/troubleshooting.md) when delivery, account eligibility, or enforcement differs from expectations.

For an existing Local deployment, follow [Move from the Local to the Copilot harness](/docs/agents/run/move-to-copilot.md) for the compatibility checklist and migration procedure.

### Verify applied managed settings

Run **Developer: Policy Diagnostics** in {% data variables.product.prodname_vscode_shortname %} to inspect effective policy values and their sources. For more information, see [Verify policy enforcement](/docs/enterprise/policies.md#verify-policy-enforcement).

If the diagnostics show a server-managed source with an unexpected value, check `copilot/managed-settings.json`, `copilot/team-mappings.json`, the mapped file under `copilot/teams/`, and the user's enterprise team memberships. {% data variables.product.prodname_github %} resolves team overrides before it delivers the server-managed settings to {% data variables.product.prodname_vscode_shortname %}.

For {% data variables.product.prodname_github %}-side validation errors or delivery troubleshooting, follow [Validate server-managed settings](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/get-started#validate-server-managed-settings).

## Security considerations

AI-powered development features can perform actions with user-level permissions. Review [AI security considerations](/docs/agents/run/security.md) before enabling agents or auto-approval.

For {% data variables.product.prodname_copilot_short %} security, privacy, compliance, and transparency information, see the [{% data variables.product.prodname_copilot_short %} Trust Center FAQ](https://copilot.github.trust.page/faq).

## Related resources

* [{% data variables.product.prodname_vscode_shortname %} enterprise policy reference](/docs/enterprise/policies.md#vs-code-enterprise-policy-reference)
* [Get started with {% data variables.product.prodname_copilot_short %} enterprise-managed settings](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/use-managed-settings/get-started)
* [Troubleshoot managed deployments](/docs/enterprise/troubleshooting.md)
