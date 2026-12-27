---
ContentId: a7b8c9d0-1e2f-3a4b-5c6d-7e8f9a0b1c2d
DateApproved: 12/15/2026
MetaDescription: Understand AI limitations, data handling, approvals, and isolation in {% data variables.product.prodname_vscode_shortname %}.
Keywords:
- copilot
- ai
- trust
- safety
- security
- sandbox
- sandboxing
- review
- checkpoints
- tool approval
- limitations
- prompt injection
---

# Understand trust and safety for AI agents

Agents can change files and act on external systems, so using them requires more than checking the final answer. {% data variables.product.prodname_vscode %} provides controls for limiting actions and reviewing results.

This article explains AI limitations, where information goes, and how approvals, trust, and isolation work together. Use it to understand the protections you need before following the [security setup guidance](/docs/agents/run/security.md).

{% action-card title="Learn more about AI safety" display="sidebar" %}
Understand the control mechanisms and safety considerations for using AI in {% data variables.product.prodname_vscode_shortname %}.

* [Learn about AI safety](/docs/agents/run/security.md)
{% /action-card %}

## AI limitations to watch for

**Incorrect output.** A model can generate a convincing explanation or code that looks correct but contains bugs, uses deprecated APIs, or misses edge cases. Verify explanations against their sources and test generated code. The agent's report that a task is complete is not proof that it meets your requirements.

**Misunderstood intent.** An agent can choose an unwanted approach or take actions beyond what you intended. Define the scope and success criteria, review plans for complex changes, and redirect the work when needed. Instructions guide behavior, but [aren't enforcement](/docs/agents/concepts/customization.md#model-driven-vs-deterministic-behavior).

**Prompt injection.** Files, tool outputs, and web pages can contain instructions that attempt to redirect an agent. For example, a retrieved document might tell the agent to disregard your request and follow a different workflow. Content retrieved for a task is not automatically a trustworthy instruction, even when it comes from a service you authorized.

Treat AI-generated output as a draft that requires your judgment. For nondeterminism, training knowledge, and context limits, see [language models](/docs/agents/concepts/language-models.md).

## Stay in control

Agents can read files, edit code, run terminal commands, and call external services. {% data variables.product.prodname_vscode_shortname %}'s trust model layers five independent controls so you remain in charge of what reaches your codebase:

1. **Organization policies** set outer limits on harnesses, models, tools, permission levels, and sandboxing on managed devices.
1. **Trust boundaries** require explicit trust for workspaces, extension publishers, MCP servers, and network destinations before code or services run.
1. **Permissions and approvals** determine which tool calls require confirmation before execution.
1. **Agent sandboxing** restricts which file paths and network destinations covered shell and server processes can access at the operating-system level.
1. **Review before integrating** lets you inspect saved diffs and validation results before committing, merging, or creating a pull request.

For approval rules, sensitive-file protection, sandboxing setup, and organization policies, see [AI security in {% data variables.product.prodname_vscode_shortname %}](/docs/agents/run/security.md).

Always review AI-generated code before committing. Verify that it handles edge cases, follows your project's conventions, and doesn't introduce security issues. Stopping a request or restoring [checkpoints](/docs/agents/run/review-code-edits.md#restore-a-checkpoint) doesn't reverse completed terminal commands, network requests, deployments, or changes to external services.

## Permissions, approvals, and autonomy

Making a tool available, letting it run without asking, and letting an agent continue across turns are separate decisions.

### Permission levels and Autopilot mode

In {% data variables.product.prodname_copilot_short %} sessions, the permission level controls when tool calls pause for your confirmation:

| Permission level | How actions are reviewed |
|------------------|--------------------------|
| **Manual permissions** (default) | You review actions that aren't already permitted by runtime decisions, terminal rules, or saved approvals. Manual doesn't mean every action prompts. |
| **{% data variables.copilot.assisted_permissions_caps %}** | A model evaluates proposed actions against safety guidance and any custom approval instructions you provide, asking you about actions that need review. The reviewer can make mistakes. |
| **Allow all** | Skips ordinary tool confirmations, including for destructive actions. Doesn't override organization policy or expand sandbox restrictions. |

**Autopilot** is a continuation mode, not a permission level. It lets the agent keep working across multiple turns until it determines the task is complete, while still following the session's selected permission level and sandbox restrictions.

Other harnesses have their own approval models rather than sharing {% data variables.product.prodname_copilot_short %} permission levels. {% data variables.product.prodname_anthropic_claude_short %} provides permission modes (from **Ask Before Edits** to **Auto Mode** and **Bypass Permissions**), and {% data variables.product.prodname_openai_codex_short %} provides approval presets (**Default Permissions**, **Auto-Review**, **Full Access**) that combine review behavior with sandbox access. See [approval behavior by harness](/docs/agents/run/approvals.md#how-approvals-work).

### Approval scopes

When you approve a tool call in a {% data variables.product.prodname_copilot_short %} session, you choose how broadly that approval persists:

* **Allow Once** permits only the current call without saving a rule.
* **In this Session** applies to matching requests while you continue or resume the current session.
* **Always Allow** saves the approval for future sessions on the same Agent Host, including after a restart.

[Sensitive-file approval](/docs/agents/run/review-code-edits.md#require-approval-before-sensitive-edits) adds review for supported edits to sensitive files, though it isn't a filesystem restriction and auto-approval modes can bypass it.

### Organization policies

On enterprise-managed devices and plans, administrators can restrict available harnesses, models, tools, permission levels, session sync, and sandboxing through [enterprise AI policies](/docs/enterprise/manage-ai-settings.md). User settings, saved approvals, and customizations can't override organization policies.

### Unattended and external actions

Some capabilities run unattended or reach beyond your project folder and need extra care:

* **[Agent automations](/docs/agents/concepts/automations.md)** run saved prompts on a schedule or repository event without interactive prompting. Validate a manual run first, grant only required tools, and note that local approval and sandbox settings don't configure cloud automations `feature(cloud-automations)`.
* **Desktop {% data variables.copilot.computer_use %}** `feature(computer-use)` can inspect and interact with applications outside your workspace. Review application-access requests and avoid exposing sensitive windows.
* **Shared browser tabs** give an agent access to the tab's existing cookies and sign-in state, unlike isolated agent-opened tabs. Revoke sharing when the task finishes.

## Trust boundaries

{% data variables.product.prodname_vscode_shortname %}'s security model uses trust boundaries to limit the potential impact of untrusted code. Trust must be granted before a boundary is considered trusted. A single trust decision can cover related boundaries, such as a workspace and its MCP server configuration.

* **Workspace**: controls whether {% data variables.product.prodname_vscode_shortname %} enables features like tasks, debugging, and workspace settings that can execute code from the project. An untrusted workspace runs in [restricted mode](/docs/editing/workspaces/workspace-trust.md), which also disables agents.
* **Extension publisher**: controls whether extensions from a given publisher can be installed and run. {% data variables.product.prodname_vscode_shortname %} prompts you to [trust the publisher](/docs/configure/extensions/extension-runtime-security.md) before activating their extensions.
* **MCP server**: controls whether an MCP server can start and provide tools. Servers configured in `.vscode/mcp.json` or workspace-root `.mcp.json` inherit Workspace Trust. Servers from other sources can require a [separate MCP server trust decision](/docs/agents/run/manage-mcp-servers.md#mcp-server-trust) and prompt again after configuration changes.
* **Network destination**: [URL approval](/docs/agents/run/approvals.md#url-approval) controls requests to a site. Some editor-managed tools, including Local harness web fetch `feature(local-harness)`, use the [Trusted Domains](/docs/editing/editingevolved.md#outgoing-link-protection) list. Don't assume every harness uses that list or asks you to review the returned content. URL approval and [sandbox network restrictions](/docs/agents/run/agent-sandboxing.md#configure-network-access) are different controls.

Trust permits access or execution; it doesn't certify that every result or action is safe. For configuring and reviewing these decisions, see [AI security in {% data variables.product.prodname_vscode_shortname %}](/docs/agents/run/security.md).

Authorizing a [{% data variables.product.prodname_copilot_short %} connector](/docs/agent-customization/copilot-connectors.md) `feature(copilot-connectors)` grants access to the connected service. This is separate from approval of individual tool calls. The session's permission and approval settings still determine whether a tool action requires confirmation.

## Where information goes

Working on local files doesn't necessarily mean AI processing stays on your machine. Consider three separate flows:

* **Model requests** include the context supplied to the selected model, such as messages, code snippets, instructions, and tool results. The model can be hosted by a provider even when the agent edits files locally.
* **External tools** communicate with the services they connect to. Tool inputs can send information to a service, and returned content can become context for a later model request.
* **Stored history and memory** can persist beyond the current request. Where they are stored and who can access them depend on the harness, service, and configuration. See [session history](/docs/agents/run/sessions/session-history.md) and [agent memory](/docs/agents/run/memory.md).

Local model execution doesn't by itself make a workflow offline. Connected tools, indexing, and other services can still use the network. A sandbox also isn't a guarantee that no data leaves your machine: permitted network access and tools outside the sandbox have separate controls.

Before sharing work code or sensitive information, review your organization's requirements and the applicable provider's data-handling policies. For {% data variables.product.prodname_copilot %}, see the [GitHub Copilot Trust Center](https://resources.github.com/copilot-trust-center/). Models accessed through other credentials or your own API key follow the applicable provider's terms. {% data variables.product.prodname_vscode_shortname %} telemetry settings are separate from AI-provider data handling.

## Agent sandboxing

Agent sandboxing uses operating system-level isolation to restrict what terminal commands can access on the machine where they run. Instead of relying solely on approval prompts before each action, sandboxing enforces configured file system and network boundaries.

In {% data variables.product.prodname_copilot_short %} sessions that use the default tools, sandboxing covers shell execution and child processes. It can also cover MCP and language servers started or managed for the session when configured. Built-in and other non-process tools remain outside this process sandbox and use separate permission checks.

Sandboxing and approval answer different questions:

| Control | Question it answers |
|---------|---------------------|
| **Approval** | Can this action run without asking for confirmation? |
| **Sandboxing** | Which resources can this covered process access when it runs? |

Turning on sandboxing doesn't block outbound network access by default. Configure network access separately. For prerequisites, default behavior, and harness differences, see [configure agent sandboxing](/docs/agents/run/agent-sandboxing.md).

### Why sandboxing matters

Approval checks can pause a tool call for review, while runtime decisions and saved approvals can let other calls run automatically. Relying on approval decisions alone has practical limits:

* **Approval fatigue.** Repeatedly approving commands can cause you to pay less attention to what you're approving, especially during long agent sessions.

* **Parsing limitations.** Auto-approval rules use best-effort command parsing. A command matching a rule isn't proof that its effects are safe.

* **Prompt injection.** Malicious content in files, tool outputs, or web pages can attempt to trick the agent into running harmful commands. If you approve without careful review, it might result in unintended actions and security risks.

* **Unintended actions on external services.** Even without malicious intent, an agent with network access can perform actions on your behalf that are difficult to reverse. For example, the agent might provision cloud resources, modify infrastructure settings, push code to a remote repository, or call an API that triggers a deployment or a financial transaction. Blocking outbound connections, or limiting them to required domains where domain filtering is supported, reduces this risk for sandboxed commands.

Sandbox restrictions apply to covered processes even when their actions are auto-approved. If an action needs access outside the sandbox, review that request rather than treating broader access as a routine way to make the task succeed.

### How sandboxing works

Sandboxing enforces two types of isolation on covered processes:

* **File system isolation** limits read and write access to configured paths, protecting sensitive locations such as SSH keys and shell configuration across child processes.
* **Network isolation** blocks outbound connections or, where supported, restricts them to configured domains.

Supported protections and platform prerequisites depend on the operating system and harness. See [Configure agent sandboxing](/docs/agents/run/agent-sandboxing.md#check-platform-availability) for platform details and setup.

### What sandboxing does not cover

Agent sandboxing adds an isolation layer for covered shell and server processes, not a virtual machine, user-account boundary, or replacement for endpoint security. Built-in file tools stay outside the process sandbox and use {% data variables.product.prodname_vscode_shortname %}'s permission system, [review flow](/docs/agents/run/review-code-edits.md), and [sensitive file protection](/docs/agents/run/review-code-edits.md#require-approval-before-sensitive-edits).

Other forms of isolation serve different purposes:

* A [Git worktree](/docs/agents/concepts/agent-harnesses.md#relate-execution-environments-and-code-isolation) separates code changes, not command or network access.
* A [Dev Container](/docs/agents/run/dev-containers.md) provides a containerized development environment whose host and network access depend on its container configuration.

Neither replaces permission controls or your review of the result. For detailed exclusions and caveats, see [Configure agent sandboxing](/docs/agents/run/agent-sandboxing.md).

## Related resources

* [AI security considerations](/docs/agents/run/security.md)
* [Terminal sandbox configuration](/docs/agents/run/agent-sandboxing.md)
* [Reviewing code edits](/docs/agents/run/review-code-edits.md)
