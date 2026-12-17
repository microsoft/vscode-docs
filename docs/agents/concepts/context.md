---
ContentId: c3d4e5f6-7a8b-9c0d-1e2f-3a4b5c6d7e8f
DateApproved: 12/15/2026
MetaDescription: Understand AI context, conversation history, instructions, and memory in {% data variables.product.prodname_vscode_shortname %}.
Keywords:
- copilot
- ai
- context
- context window
- workspace indexing
- prompt
- mentions
- implicit context
---

# Understand context in AI agents

Context is the information available to an AI agent and its language model while they work on your request. It can include conversation history, files from your workspace, tool outputs, custom instructions, and references you add to your prompt.

The language model reasons over this information to decide what to say or do next. The agent can use [tools](/docs/agents/concepts/tools.md) to gather more context, take actions, and evaluate the results. This article explains how {% data variables.product.prodname_vscode_shortname %} assembles and discovers context, and how to work within context window limits.

## Why context matters

A prompt with relevant files, clear instructions, and focused history produces better results than a vague prompt with no context. The language model can only reason over information included in its current context.

You don't need to identify every relevant file before you start. During the [agent loop](/docs/agents/concepts/agents.md#agent-loop), the agent can search your workspace, read files, run commands, and add the results to the context for its next step. Explicit references are useful when you already know which information the agent should consider.

Conversation history is scoped to a chat and isn't automatically shared with other chats or sessions. Context can be passed explicitly, such as in a delegated task or a [handoff](/docs/agents/concepts/sessions.md#hand-off-a-session). Persistent sources, such as [custom instructions](/docs/agent-customization/custom-instructions.md) or [agent memory](/docs/agents/concepts/agents.md#memory), can also provide information across conversations.

## Context, knowledge, and memory

Several sources help an agent respond, but they have different lifetimes:

| Source | What it provides | What persists |
|--------|------------------|---------------|
| **Model training** | General capabilities and knowledge learned before your request. | The model's trained knowledge is separate from your chat. It doesn't automatically include your project. |
| **Current context** | Information included in a particular model request, such as your message, files, and tool results. | Later requests need to include that information again, or retrieve it when needed. |
| **Conversation history** | The discussion and tool activity in the current chat. | Saved history can outlast a request, but the model only sees the portion included in its context, which can be summarized. Other chats don't automatically inherit it. |
| **Custom instructions** | Reusable guidance, such as project conventions and test commands. | Instructions remain in their configured source and apply when the harness discovers and includes them. |
| **Memory** | Selected preferences or project facts stored separately from the conversation. | Retention and sharing depend on the memory system. A saved fact must be retrieved to inform a response. |

Adding context is not the same as training a model. Correcting an answer can guide later responses while that correction remains in context, but doesn't by itself update the trained model or establish memory in other chats. Separate provider policies govern data retention and use for training. See [where information goes](/docs/agents/concepts/trust-and-safety.md#where-information-goes).

For example, put a required project test command in [custom instructions](/docs/agent-customization/custom-instructions.md) rather than relying on an earlier chat. Use [memory](/docs/agents/run/memory.md) for supported preferences and reusable facts, and review saved information for accuracy.

### How memory differs from custom instructions

[{% data variables.copilot.copilot_memory %}](/docs/agents/run/memory.md#copilot-memory) stores facts in two scopes with different audiences:

* **User memory**: personal coding and workflow preferences that follow your account across repositories.
* **Repository memory**: codebase conventions backed by code citations and shared with collaborators who have access to the repository.

Saved memories are validated against the codebase over time, and unused memories are deleted automatically after 28 days. Keep personal preferences and emerging observations in memory, and promote stable, team-reviewed standards into source-controlled [custom instructions](/docs/agent-customization/custom-instructions.md) so they stay versioned with the code.

## How {% data variables.product.prodname_vscode_shortname %} assembles context

Each time the agent sends a request to the language model, {% data variables.product.prodname_vscode_shortname %} assembles a prompt from multiple sources:

![Diagram showing the context window as a container with seven layers: system instructions, customizations, user message, conversation history, implicit context, explicit references, and tool outputs, with an arrow sending the assembled prompt to the language model.](../images/concepts/context-assembly.png)

* **System instructions**: built-in guidelines that define the agent's behavior.
* **Customizations**: AI customizations you set up, including custom agents, skills, and custom instructions.
* **User message**: the current request or follow-up message you send to the agent. This is one part of the full prompt sent to the model.
* **Conversation history**: the messages exchanged so far in the current chat.
* **Implicit context**: editor information, such as the active file or selection, when the interface, harness, and context settings include it.
* **Explicit references**: files, editor context, web content, and other sources you reference with `#`-mentions.
* **Tool outputs**: results from file reads, terminal commands, codebase search results, and other tool calls during agent sessions.

The context changes as the agent works. For example, the output of a code search can lead the agent to read a file, and that file can then inform the next model request. Information that isn't included in a request is unavailable to the model, but the agent can use tools to discover and add more information.

The agent can also retrieve context from external services through [{% data variables.product.prodname_copilot_short %} connectors](/docs/agent-customization/copilot-connectors.md) `feature(copilot-connectors)` or other MCP tools. Connecting a service doesn't automatically load its data into the context. Results become tool output when an agent retrieves them.

The order of these layers also affects [prompt caching](/docs/agents/concepts/language-models.md#prompt-caching). Stable early layers, such as system instructions, customizations, and enabled tool definitions, form a reusable prefix across turns in a session, whereas changing them mid-conversation can force the model provider to reprocess more input tokens.

## Workspace indexing

{% data variables.product.prodname_vscode_shortname %} uses a semantic index to find code by meaning rather than only by exact keywords. The index helps the agent locate relevant snippets quickly, especially in a large codebase. It doesn't add your entire workspace to every model request.

{% data variables.product.prodname_vscode_shortname %} builds and maintains the index automatically. If a semantic index isn't available yet, the agent can still find context by using text search, file search, and language intelligence.

Learn more about [workspace indexing](/docs/agents/reference/workspace-context.md).

## Implicit context

{% data variables.product.prodname_vscode_shortname %} can use your editor activity to provide context to a request or suggest an attachment. This behavior depends on the interface, harness, and context settings:

* In the {% data variables.copilot.chat_view %}, the active file, notebook, or selected text can provide editor context.
* Agent Host sessions, such as {% data variables.product.prodname_copilot_short %}, can receive active editor context automatically in the {% data variables.copilot.chat_view %}.
* In the {% data variables.copilot.agents_window %}, implicit editor context is off by default. Add the files or project context that the request needs.
* In deprecated Local harness sessions `feature(local-harness)` with default context settings, **Ask** includes active editor context, while **Agent** suggests the active file as an attachment and includes selected text.

A suggested attachment isn't the same as an explicitly attached file. When a source is important, [add it to the request](/docs/chat/copilot-chat-context.md#add-files-and-folders-as-context) instead of assuming that an open editor supplies the full file. The agent can also gather more context through its tools.

## Explicit context

Add explicit context when you want to ensure that the agent considers a specific file, folder, symbol, image, web page, or other source. Type `#` in the chat input to choose a context item, or select **Add Context** (`+` icon) in the chat input field.

Explicit context guides the agent toward relevant information but still counts toward the context window. Add only the sources that help the agent complete the current task. Learn more about [adding context to chat](/docs/chat/copilot-chat-context.md).

> [!TIP]
> Providing focused context up front might reduce the searches and file reads the agent needs, which can lower AI credit use. Avoid adding unrelated or large sources because they also consume context window tokens. Learn more about [optimizing AI credit usage](/docs/agents/guides/optimize-usage.md).

## Context window and compaction

The context window is the maximum amount of information a language model can process in one request. The user message, conversation history, instructions, referenced files, and tool outputs all use space in this window.

When a conversation approaches the limit, {% data variables.product.prodname_vscode_shortname %} automatically compacts older parts of the conversation into a summary. Compaction makes room for new information, but details from earlier messages might be summarized or omitted. You can also enter `/compact` in the chat input to compact the conversation manually.

To start with fresh conversation history while keeping the same workspace and code changes, [create another chat in the session](/docs/agents/run/sessions/manage-sessions.md#run-multiple-chats-in-a-session), where supported. Start a new session for an unrelated task or a different project. Neither action removes saved files, applicable custom instructions, or persistent memory. If an instruction should apply across conversations, store it in [custom instructions](/docs/agent-customization/custom-instructions.md). Learn more about [managing conversation context](/docs/agents/run/sessions/manage-sessions.md#compact-conversation-context).

## Context isolation with subagents

An agent can delegate a focused task to a [subagent](/docs/agents/concepts/agents.md#subagents) that works in its own context and returns a result. This keeps intermediate work separate from the main conversation. Compaction, by contrast, summarizes content already in that conversation.

Context isolation is not code isolation. It doesn't by itself create a separate worktree or sandbox. An agent's access to files and tools depends on the [execution environment](/docs/agents/concepts/agent-harnesses.md#relate-execution-environments-and-code-isolation) and [permission controls](/docs/agents/concepts/trust-and-safety.md).

Learn how to [delegate work to subagents](/docs/agents/run/subagents.md).

## Working effectively with context

* **Describe the goal and constraints.** Explain the outcome you want and any requirements the agent should follow.
* **Let the agent discover context.** The agent can search your workspace and read related files as it works. You don't need to attach the entire codebase.
* **Reference important sources.** Explicitly add files, symbols, errors, or documentation that the agent must consider.
* **Keep each conversation focused.** Use a new chat for related work that doesn't need the current history, or a separate session for an unrelated task.

### How context improves a response

Consider asking an agent to explain how authentication works in your project.

With an ambiguous request:

```prompt
How does authentication work?
```

An agent with workspace search tools can look for authentication code, but this request doesn't identify the part of the system or the outcome you care about. It might search broadly or ask you to clarify.

After attaching `src/auth.ts` to the request as context:

```prompt
Explain the authentication flow and identify where tokens are validated.
```

The referenced file gives the agent a starting point, and the request identifies what to explain. The agent can then search for related code and ground its answer in specific functions and configuration values. Attaching the file focuses discovery; it isn't a prerequisite for the agent to search your workspace.

## Related resources

* [Language models](/docs/agents/concepts/language-models.md)
* [Prompt examples](/docs/agents/guides/prompt-examples.md)
* [Context engineering guide](/docs/agents/guides/context-engineering-guide.md)
