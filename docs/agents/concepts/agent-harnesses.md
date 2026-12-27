---
ContentId: 7f1d9a52-3c84-4e17-9a2b-6d5c8e4f0b19
DateApproved: 12/19/2026
MetaDescription: Understand how agent harnesses connect models, tools, and permissions in {% data variables.product.prodname_vscode_shortname %}.
MetaSocialImage: ../images/agent-harnesses/agents-window-session-target-2.png
Keywords:
- copilot
- ai
- agents
- agent harness
- local agent
- cloud sessions
- worktree
- code isolation
---

# Understand agent harnesses

An agent harness is the software layer that runs an agent session. The **model** decides what to say or which tool to request. The **harness** prepares context, coordinates tool calls and approvals, and maintains the conversation as work progresses.

Two agents using the same model can behave differently because their harnesses provide different tools, instructions, approval handling, and workflows. Choosing a harness is therefore different from choosing a model.

This article explains those differences and follows a request through a harness. To choose and start using one in {% data variables.product.prodname_vscode_shortname %}, see [Choose an agent harness](/docs/agents/run/agent-harnesses.md).

## Understand what the harness choice changes

{% data variables.product.prodname_vscode_shortname %} supports the {% data variables.product.prodname_copilot_short %}, {% data variables.product.prodname_anthropic_claude %}, and {% data variables.product.prodname_openai_codex %} harnesses. Each provides its own agent implementation, including:

* **Tools**: which built-in, extension-provided, [MCP](/docs/agent-customization/mcp-servers.md), or provider-specific integrations the agent supports.
* **Customizations and workflows**: which instructions, commands, and session features it uses.
* **Permissions**: which approval modes and tool permission settings it supports.
* **Model options**: which models it offers and how it prepares their requests.

For a model supported by both {% data variables.product.prodname_copilot_short %} and {% data variables.product.prodname_anthropic_claude_short %} harnesses, these configurations still use different agent implementations:

| Configuration | Model | Tools, customizations, and approval handling |
|---------------|-------|---------------------------------------------|
| **{% data variables.product.prodname_copilot_short %} harness** with a {% data variables.product.prodname_anthropic_claude_short %} model | The selected {% data variables.product.prodname_anthropic_claude_short %} model. | Provided by the {% data variables.product.prodname_copilot_short %} harness. |
| **{% data variables.product.prodname_anthropic_claude_short %} harness** with the same model | The same {% data variables.product.prodname_anthropic_claude_short %} model. | Provided by the {% data variables.product.prodname_anthropic_claude_short %} harness. |

Selecting a {% data variables.product.prodname_anthropic_claude_short %} model in a {% data variables.product.prodname_copilot_short %} session does not switch to the {% data variables.product.prodname_anthropic_claude_short %} harness. If you change harnesses, check that the tools and customizations your task needs are supported, rather than assuming they carry over.

## Follow a turn through an agent harness

Consider this request, with the failing test output attached as context:

```prompt
Find the cause of this failing test.
```

The harness coordinates the investigation:

1. **Prepare context.** The harness sends the model your request, the test output, applicable instructions, and definitions of the available tools.
1. **Ask the model.** The model returns a response or a tool request, such as a request to read the test file. It does not read the file itself.
1. **Apply permissions and call the tool.** The harness applies the configured permission rules, requests your approval if needed, and invokes the tool in the environment where the file is available.
1. **Return the result.** The harness adds the file contents to the context for the next model request. The model uses that information to request another tool or explain the cause.
1. **Present the response.** The harness shows the model's answer or request for input in {% data variables.product.prodname_vscode_shortname %}.

When the model requests more tools, steps two through four repeat. A direct response skips the tool steps. The model decides which action to request next; the harness coordinates its execution. This repeated process is the [agent loop](/docs/agents/concepts/agents.md#agent-loop).

Throughout the turn, the harness keeps messages and tool results associated with the conversation. This ongoing state provides context for later model requests.

![Diagram showing a request flowing through the harness to a language model, with a permission-checked tool loop, results returning as context, and a direct response path.](../images/concepts/agent-harness-turn-2026121901.svg)

The blue cards show different responsibilities of the same harness. The tool loop returns file contents as model context, while the response path returns an answer through the harness to you. These are responsibilities, not deployment boundaries: the model and tools can run in different locations from the harness.

## How a harness differs from other agent concepts

These choices work together, but changing one does not automatically change the others:

| Concept | What it determines | Example |
|---------|--------------------|---------|
| **Language model** | How the agent reasons and generates responses. | Selecting a {% data variables.product.prodname_anthropic_claude_short %} model within a {% data variables.product.prodname_copilot_short %} chat keeps the {% data variables.product.prodname_copilot_short %} harness. |
| **Agent role** | The task-specific instructions, tools, and behavior within a harness. | Choosing Ask rather than Agent changes the role, not the harness. |
| **Interface** | Where you interact with the chat. | Opening a supported chat in the {% data variables.copilot.agents_window %} instead of the {% data variables.copilot.chat_view %} keeps its harness. |
| **Execution environment** | Where workspace tools run and code changes are made. | A session can work on your machine, a connected host, or managed cloud compute, depending on harness support. |

### Harness and host

The harness determines agent behavior. A host runs the harness and manages its sessions. The {% data variables.copilot.chat_view %} and {% data variables.copilot.agents_window %} are interfaces, not harnesses or execution environments.

For process boundaries and what happens when you close an editor window, see [Agent Host architecture](/docs/agents/concepts/agent-host.md#process-architecture).

### Model access

Model access determines which account, subscription, or credentials provide the model and how usage is billed. Each harness supports particular models and access options. Signing in to one service does not give you access to every harness.

See [model access, hosting, and BYOK](/docs/agents/concepts/language-models.md#model-access-hosting-and-byok) for the concepts, or [harness setup requirements](/docs/agents/run/agent-harnesses.md#requirements-and-setup) to configure access.

<a name="map-session-targets-to-harnesses"></a>

## Harness names and execution targets

Two names in the interface can cause confusion:

* **Local** `feature(local-harness)` is a harness name, not the only way to run agents on your machine. Other harnesses can also work with local files.

* **Cloud** is an execution target, not a separate harness. It uses the {% data variables.product.prodname_copilot_short %} harness in a managed environment, even when you select a model from another provider.

In the {% data variables.copilot.chat_view %}, **Session Target** presents harnesses and Cloud together. The desktop {% data variables.copilot.agents_window %} has separate environment and harness controls by default. Follow the [selection steps for your interface](/docs/agents/run/agent-harnesses.md#select-a-harness).

## Relate execution environments and code isolation

Execution location does not tell you where the language model runs. An agent working with files on your machine can still send model requests to a hosted service. Running locally does not necessarily mean working offline.

To change where workspace tools run, see [remote sessions](/docs/agents/run/remote-agent-sessions.md), [Dev Containers](/docs/agents/run/dev-containers.md), or [cloud sessions](/docs/agents/run/cloud-sandbox-sessions.md) `feature(cloud-sessions)`. Harness availability depends on the selected environment.

Code isolation is another choice: which working directory receives the changes. For supported sessions, folder isolation applies edits to your current workspace, while worktree isolation uses a separate working directory based on committed Git state. See [folder and worktree isolation](/docs/agents/run/worktrees.md#choose-folder-or-worktree-isolation).

A worktree is a Git code-isolation boundary, not a security boundary. It does not restrict commands, network access, or access to files outside the worktree. Use [agent sandboxing](/docs/agents/run/agent-sandboxing.md) for operating system-level file system and network restrictions.

## Related resources

* [Choose an agent harness](/docs/agents/run/agent-harnesses.md)
* [Complete your first task with an agent](/docs/agents/quickstart.md)
* [Sessions and handoff](/docs/agents/concepts/sessions.md)
