---
ContentId: 8c4e1a92-5f3b-4d7e-9a21-6b8f0c3d5e7a
DateApproved: 12/17/2026
MetaDescription: Understand local and cloud agent automations, triggers, ownership, and safety boundaries in {% data variables.product.prodname_vscode_shortname %}.
Keywords:
- copilot
- ai
- agents
- automations
- cloud automations
- schedules
- triggers
- unattended
- hooks
- autopilot
---

# Understand agent automations

An automation runs an agent task from a saved prompt and session configuration without requiring you to start each session manually. Use automations for repeatable tasks such as summarizing recent commits, checking for stale documentation, or triaging repository activity.

This article explains how automations differ from interactive sessions, Autopilot mode, and hooks, how local and cloud automations compare, and what ownership and safety boundaries apply to unattended runs. For setup steps, see [Create and manage agent automations](/docs/agents/run/automations.md).

{% action-card title="Create an automation" display="sidebar" %}
Save a repeatable prompt as a local or cloud automation and review a manual run before enabling a schedule.

* [Create and manage agent automations](/docs/agents/run/automations.md)
{% /action-card %}

## How automations differ from related features

Several features in {% data variables.product.prodname_vscode_shortname %} reduce manual effort, but they work at different points in the agent lifecycle:

| Feature | What starts it | Where it runs | Typical use |
|---------|----------------|---------------|-------------|
| **[Interactive session](/docs/agents/concepts/sessions.md)** | You send prompts directly. | Local, remote host, Dev Container, or cloud. | Exploratory coding, feature work, and interactive reviews. |
| **[Autopilot mode](/docs/agents/concepts/trust-and-safety.md#permission-levels-and-autopilot-mode)** | Your prompt in an active session. | Within that ongoing session across multiple turns. | Letting an interactive agent finish a multi-step task without prompting after every turn. |
| **Automation** | A manual trigger, a recurring schedule, or a supported repository event. | Starts a new run locally or on {% data variables.product.prodname_github %} cloud. | Routine summaries, periodic checks, and event-driven repository triage. |
| **[Hook](/docs/agents/concepts/customization.md#model-driven-vs-deterministic-behavior)** | A harness lifecycle event inside an active turn, such as after a file edit. | Deterministic command or script configured for the harness. | Enforcing formatting, linting, or checks whenever an agent takes an action. |

An automation starts new agent runs on a trigger. By contrast, a hook executes deterministic code during an existing turn, and Autopilot keeps an interactive session moving across turns.

For a one-time delayed request in a new session or an existing chat, use [Send Later](/docs/agents/run/automations.md#send-a-request-later) `feature(agents-window-send-later)` rather than creating a recurring automation.

## Local and cloud automations

You can run an automation locally on a development machine or in {% data variables.product.prodname_github %}'s cloud, depending on what the task needs:

| Aspect | Local automation | Cloud automation `feature(cloud-automations)` |
|--------|------------------|----------------------------------------------|
| **Where it runs** | Your machine (or a connected [{% data variables.copilot.github_environment %}](/docs/agents/run/remote-agent-sessions.md#github-environments) host). | Managed {% data variables.product.prodname_github %} cloud infrastructure. |
| **Workspace access** | Uses your local workspace, tools, dependencies, and optional Git worktree. | Runs against an eligible private GitHub.com repository without your local working tree or uncommitted changes. |
| **Triggers** | Manual or recurring schedule. | Manual, recurring schedule, or supported repository issue and pull request events. |
| **Host availability** | Requires the machine to stay awake and the Agent Host to remain running. | Continues on schedule or on events even when {% data variables.product.prodname_vscode_shortname %} and your computer are off. |

A cloud automation is also different from an interactive [cloud session](/docs/agents/run/cloud-sandbox-sessions.md) `feature(cloud-sessions)`. Creating a cloud session starts an interactive workspace you reconnect to manually. It doesn't create a schedule or event trigger.

## Ownership and visibility

Cloud automations `feature(cloud-automations)` distinguish who owns the definition from who can inspect its runs:

* **Personal (`Only me`)**: only you can view and edit the automation definition, and its runs act as your account.

* **Repository-owned**: the definition belongs to the private repository and runs as {% data variables.product.prodname_copilot_short %}. Anyone with read access can view the definition, and anyone with write access can edit and run it.

You can't change the owner after creating a cloud automation. Even when a definition is set to **Only me**, its run sessions and logs can remain visible to people who have repository access. Never place secrets or sensitive data in an automation prompt.

## Safety boundaries for unattended work

Unattended runs operate without you watching every step, so configure scope and permissions before turning on a schedule or event trigger:

* **Validate manually first.** Run the automation manually and check its output, tool calls, and side effects before enabling recurring or event-driven runs.

* **Grant minimal tools and permissions.** Cloud automations select no tools by default so you can allow only what the task requires. Local automations follow the configured agent and [permission level](/docs/agents/concepts/trust-and-safety.md#permission-levels-and-autopilot-mode) without bypassing organization policies.

* **Separate local and cloud controls.** Local approval rules and [agent sandboxing](/docs/agents/concepts/trust-and-safety.md#agent-sandboxing) settings don't configure {% data variables.product.prodname_github %}'s cloud execution environment.

* **Disable triggers and stop runs separately.** Closing {% data variables.product.prodname_vscode_shortname %} doesn't disable cloud triggers. Disable an automation to prevent future runs, and stop an active run separately if it is already in progress. Stopping doesn't undo completed actions.

Scheduled and event-triggered runs consume usage under the applicable local model plan or {% data variables.product.prodname_github %} automation service terms. Scope triggers and schedules deliberately so noisy repository activity doesn't generate unexpected runs.

## Related resources

* [Create and manage agent automations](/docs/agents/run/automations.md)
* [Trust and safety](/docs/agents/concepts/trust-and-safety.md)
* [Sessions and chats](/docs/agents/concepts/sessions.md)
