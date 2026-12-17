---
ContentId: e5f6a7b8-9c0d-1e2f-3a4b-5c6d7e8f9a0b
DateApproved: 12/15/2026
MetaDescription: Understand how agents in {% data variables.product.prodname_vscode_shortname %} use models, context, and tools to complete coding tasks.
Keywords:
- copilot
- ai
- agents
- agent loop
- agentic loop
- autonomous
- subagents
- memory
- planning
- local agents
- cloud sessions
- remote agent sessions
- agent host protocol
---

# Understand AI agents

An agent is an AI system that uses a language model and [tools](/docs/agents/concepts/tools.md) to complete a goal on your behalf. A language model generates responses based on the information in a prompt. An agent goes further by gathering context, taking actions in your development environment, evaluating the results, and repeating these steps as needed.

You choose the goal, control which actions require approval, and review the resulting changes. This article explains how the agent loop works and introduces the sessions, planning, subagents, memory, and customizations that support agentic work.

For an overview of AI workflows in {% data variables.product.prodname_vscode_shortname %} and where to work with agents, see [Build with AI in {% data variables.product.prodname_vscode_shortname %}](/docs/agents/overview.md).

{% action-card title="Get started with agents" display="sidebar" %}
Complete a short quickstart to create and validate an app with an agent in {% data variables.product.prodname_vscode_shortname %}.

* [Start the agents quickstart](/docs/agents/quickstart.md)
{% /action-card %}

## Start with the essentials

You don't need to configure every agent option before your first task. Read this article to understand the agent loop, then explore these concepts in order:

1. [Agent harnesses](/docs/agents/concepts/agent-harnesses.md): how the runtime coordinates models, tools, permissions, and execution environments.
1. [Language models](/docs/agents/concepts/language-models.md): what a model can do, its limitations, and how tokens and context limits affect your work.
1. [Context](/docs/agents/concepts/context.md): what information the agent uses and what it remembers across conversations.
1. [Tools](/docs/agents/concepts/tools.md): how an agent reads code, makes changes, and checks results.
1. [Sessions and chats](/docs/agents/concepts/sessions.md): how to organize conversations and keep code changes separate.
1. [Trust and safety](/docs/agents/concepts/trust-and-safety.md): how to control actions, review results, and understand data handling.

When you have recurring team workflows, explore [agent customization](/docs/agents/concepts/customization.md) and [agent automations](/docs/agents/concepts/automations.md). For deeper runtime internals, see [Agent Host architecture](/docs/agents/concepts/agent-host.md). These are optional next steps, not prerequisites for the [agents quickstart](/docs/agents/quickstart.md).

## Beyond inline suggestions

Not every AI feature in {% data variables.product.prodname_vscode_shortname %} runs an agent loop. Editor assistance features such as [inline suggestions](/docs/editing/ai-powered-suggestions.md), {% data variables.copilot.next_edit_suggestions_caps %}, and [Smart Actions](/docs/editing/copilot-smart-actions.md) make fast, single-pass predictions around your cursor or recent edits without calling tools or running commands. Inline suggestions also continue to use the {% data variables.product.prodname_copilot %} service even when you configure your own API key (BYOK) for chat.

Use an agent when a task benefits from gathering workspace context, editing multiple files, running tests, and iterating on the results. See [Choose how you work](/docs/agents/overview.md#choose-how-you-work) to compare editor and agent interfaces.

## How the concepts fit together

The core concepts work together each time you send a request:

1. **Request:** You describe a goal and provide any requirements or constraints.
1. **Context and reasoning:** {% data variables.product.prodname_vscode_shortname %} assembles relevant [context](/docs/agents/concepts/context.md), such as files and conversation history. A [language model](/docs/agents/concepts/language-models.md) reasons over that information and determines the next action.
1. **Tool action:** The agent uses [tools](/docs/agents/concepts/tools.md) to gather more information or act on your environment, such as reading a file, editing code, or running a command.
1. **Validation:** The result of the tool call returns to the model as context. The agent evaluates its progress and decides whether to take another action.
1. **Review:** When the task is complete, you review the response, code changes, and validation results.

The repeated reasoning, action, and validation steps form the **agent loop**. A [session](/docs/agents/concepts/sessions.md) keeps the conversation and task state together. An [agent harness](/docs/agents/concepts/agent-harnesses.md) coordinates the loop, while the execution environment determines where tools run and code changes are made.

## Agent loop

The agent loop enables an agent to work through a task instead of producing a single response. At each step, the agent evaluates its progress and chooses the next action. The output of that action informs the next decision.

![Screenshot showing a diagram of the agentic loop from the user prompt through reasoning, tool calls, updates, and final review.](../images/concepts/agent-loop.png)

For example, when you ask an agent to add validation to a form, the loop typically includes these stages:

1. **Understand:** The agent finds the form, reads related code and tests, and identifies the project's existing validation patterns.
1. **Act:** The agent updates the form and adds or modifies tests.
1. **Validate:** The agent runs the relevant tests and checks for errors. If validation fails, it diagnoses the result, makes another change, and validates again.

Simple questions might require only a few file reads. Larger implementation tasks might repeat the loop many times as the agent edits code, runs tests, and fixes problems.

## Choose what the agent should do

An agent doesn't need to change code to be useful. Start by deciding what outcome you want:

| Intent | Example request | What to review |
|--------|-----------------|----------------|
| **Understand** | 'Explain how this form validates an email address.' | The explanation and the source code it references. |
| **Plan** | 'Propose how to add server-side validation. Identify decisions before implementation.' | The approach, assumptions, and verification steps before approving implementation. |
| **Implement** | 'Add server-side validation and tests for invalid email addresses.' | The code changes, test results, and behavior of the app. |

Supported harnesses offer built-in agents such as **Ask**, **Plan**, and **Agent** for these intentions. See [choose a built-in agent](/docs/agents/run/agent-harnesses.md#choose-a-built-in-agent) and [plan work with agents](/docs/agents/run/planning.md) for the available workflows.

Describe your goal, constraints, and how to verify success. A request to 'explain without making changes' guides the model, but doesn't change its available tools or permissions. Use the appropriate agent and [permission controls](/docs/agents/concepts/trust-and-safety.md) when you need to restrict actions.

## Stay in control

An agent can take actions, but you remain responsible for directing the task and deciding which changes to keep. During a session, you can:

* Choose which tools are available and which tool calls require approval.
* Review an approval request before an action runs.
* Send another message to add context or redirect the work.
* Stop the agent if it is taking the wrong approach.
* Review changed files and validation results before you keep the changes.

Learn more about [trust and safety controls](/docs/agents/concepts/trust-and-safety.md).

## Sessions

A session is the unit of work with an agent. It brings together the workspace, code changes, and execution state for a task. Depending on the harness, a session can contain multiple chats, each with its own conversation history.

Sessions can run in parallel. Both the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) and the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md) support agents, but the harness determines whether you can continue the same session in both interfaces. For example, Local harness sessions `feature(local-harness)` are editor-only. Sessions can use the same folder or separate worktrees, so separate conversations don't necessarily isolate code changes. Learn about [session compatibility, execution environments, and handoff](/docs/agents/concepts/sessions.md).

## Agent harnesses and execution environments

An agent harness is the runtime that coordinates the agent loop, connecting the language model to tools and managing session state. Different harnesses offer different tools, permissions, and workflows even when they use the same model. See [choose an agent harness](/docs/agents/run/agent-harnesses.md) for available options and organization restrictions.

Where you interact with an agent (**client**), where workspace tools edit files and run commands (**execution environment**), and where the language model processes prompts (**model hosting**) are separate choices. For example, an agent can edit files on your machine or on a remote host while sending model requests to a hosted provider.

The diagram shows how these parts connect in Agent Host-backed sessions across local, Dev Container, remote, and managed cloud environments.

![Diagram of a client connected to an Agent Host, with a harness coordinating context, model requests, permissions, and workspace tools. Deployment examples distinguish execution on your machine, in a Dev Container, on another machine, and in managed cloud compute.](../images/concepts/agent-execution-2026112601.svg)

Learn more about [agent harnesses and execution environments](/docs/agents/concepts/agent-harnesses.md#relate-execution-environments-and-code-isolation) and [continuing sessions across devices](/docs/agents/concepts/sessions.md#remote-and-synced-sessions).

## Capabilities that extend agent work

Agents can use additional capabilities for complex tasks and recurring workflows. These capabilities are not required for every request.

### Planning

For complex tasks, use the built-in Plan agent to research the codebase, clarify requirements, and propose an implementation plan before code changes begin. Separating research and review from implementation reduces rework. Learn more about [planning with agents](/docs/agents/run/planning.md).

### Subagents

A main agent can delegate bounded subtasks, such as independent code research or parallel reviews, to subagents that run in isolated contexts and return focused results. Isolating intermediate output keeps the main [context window](/docs/agents/concepts/language-models.md#context-window) clean, though subagents still make their own model requests and add to [AI credit usage](/docs/agents/concepts/language-models.md#ai-credits-and-model-costs). Learn more about [using subagents](/docs/agents/run/subagents.md).

### Memory

Memory retains selected preferences and codebase knowledge separately from conversation history so an agent can reuse project facts across conversations. Saved facts are not a full transcript and must still be retrieved to inform a response. Compare [context, instructions, and memory](/docs/agents/concepts/context.md#context-knowledge-and-memory) or learn how to [use agent memory](/docs/agents/run/memory.md).

### Automations

Automations run a saved prompt and session configuration on demand, on a recurring schedule, or on supported repository events. Run them locally when a task needs your development environment, or in {% data variables.product.prodname_github %}'s cloud `feature(cloud-automations)` for unattended repository work. Learn about [agent automation concepts](/docs/agents/concepts/automations.md).

### Canvases

`feature(canvases)`

Canvases are interactive visual surfaces, such as boards or diagrams, that you and an agent update together alongside chat. Each canvas is contributed by a canvas extension in supported {% data variables.product.prodname_copilot_short %} sessions. Learn how to [use canvases with agents](/docs/agents/run/canvases.md).

### Customization

Tailor the agent loop for recurring project needs with [custom instructions](/docs/agent-customization/custom-instructions.md), [agent skills](/docs/agent-customization/agent-skills.md), [custom agents](/docs/agent-customization/custom-agents.md), [hooks](/docs/agent-customization/hooks.md), and external tool integrations. Learn how these pieces fit together in [agent customization concepts](/docs/agents/concepts/customization.md).

## Related resources

* [Tools](/docs/agents/concepts/tools.md)
* [Agent harnesses and execution environments](/docs/agents/concepts/agent-harnesses.md)
* [Trust and safety](/docs/agents/concepts/trust-and-safety.md)
