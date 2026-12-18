---
ContentId: d4e5f6a7-8b9c-0d1e-2f3a-4b5c6d7e8f9a
DateApproved: 12/15/2026
MetaDescription: Understand how tools let AI agents act in {% data variables.product.prodname_vscode_shortname %}, including built-in, MCP, and extension tools.
Keywords:
- copilot
- ai
- tools
- MCP
- model context protocol
- built-in tools
- extension tools
- copilot connectors
- tool approval
---

# Understand tools in AI agents

A tool is a capability that lets an [agent](/docs/agents/concepts/agents.md) gather information or take an action. Without tools, a [language model](/docs/agents/concepts/language-models.md) can only generate text. With tools, an agent can read files, edit code, run terminal commands, search your codebase, and connect to external services.

When the agent uses a tool, it makes a **tool call** with the inputs that the tool needs. The tool runs and returns **tool output**, which becomes part of the [context](/docs/agents/concepts/context.md) for the next step in the [agent loop](/docs/agents/concepts/agents.md#agent-loop).

This article explains how tools fit into the agent loop, the origins and capability classes of tools in {% data variables.product.prodname_vscode_shortname %}, where tools run, and how you control their use.

## Tools in the agent loop

For example, when you ask an agent to fix a failing test, it might:

1. Call search and file-reading tools to find the test and related code.
1. Use the returned file contents to decide what to change.
1. Call an editing tool to apply the change.
1. Call the terminal tool to run the test.
1. Use the test output to decide whether the task is complete or another change is needed.

Each call gives the agent new information or changes the development environment. Depending on your [permission level](/docs/agents/run/approvals.md#permission-levels), {% data variables.product.prodname_vscode_shortname %} might ask you to approve a tool call before it runs.

## Types of tools

{% data variables.product.prodname_vscode_shortname %} supports three types of tools:

* **Built-in tools**: tools supplied for common development tasks, like reading and writing files, running terminal commands, and searching your codebase. Which tools are available depends on the harness and interface.
* **MCP tools**: tools provided by [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) servers, an open standard for connecting AI models to external tools and data sources. MCP tools can come from servers you [configure directly](/docs/agent-customization/mcp-servers.md), managed [{% data variables.product.prodname_copilot_short %} connectors](/docs/agent-customization/copilot-connectors.md) `feature(copilot-connectors)`, or servers bundled in [agent plugins](/docs/agent-customization/agent-plugins.md). MCP servers can run locally on your machine or be hosted remotely. Use MCP tools to connect to databases, APIs, and other external services.
* **Extension tools**: tools contributed by {% data variables.product.prodname_vscode_shortname %} extensions through the Language Model Tools API. Extension tools integrate deeply with the editor and are available when you install the extension.

An MCP server can also supply [skills](/docs/agent-customization/agent-skills.md#use-skills-from-an-mcp-server) `feature(mcp-skills)` in {% data variables.product.prodname_copilot_short %} harness sessions: tools provide actions the agent can take, while skills provide workflow instructions.

### Connect external services

[{% data variables.product.prodname_copilot_short %} connectors](/docs/agent-customization/copilot-connectors.md) `feature(copilot-connectors)` are {% data variables.product.prodname_github %}-managed connections that add MCP tools to your agent. For example, connect Microsoft Learn Docs so the agent can retrieve official documentation while working on a task.

Use a connector for a supported service when you want a managed connection, an [MCP server](/docs/agent-customization/mcp-servers.md) for a custom integration, or an [agent plugin](/docs/agent-customization/agent-plugins.md) when the integration is part of a packaged workflow. Connectors require a {% data variables.product.prodname_copilot_short %} harness session. Follow the [connector guide](/docs/agent-customization/copilot-connectors.md) for availability and setup.

## What tools enable

Beyond where a tool comes from, different capability classes change how an agent verifies work and what it can affect:

* **Workspace inspection and execution**: read and search files, apply code edits, and run terminal commands to build, lint, and test changes in the session's environment.
* **Browser feedback loops**: built-in [browser tools](/docs/agents/run/browser-tools.md) let an agent open a web app, interact with elements, read console errors, and inspect screenshots to verify behavior directly. Agent-opened pages use isolated ephemeral sessions, while pages you explicitly share expose your existing cookies and sign-in state.
* **Desktop {% data variables.copilot.computer_use %}**: `feature(computer-use)` lets an agent inspect and interact with desktop applications outside the editor when workspace or browser tools aren't enough. It can run on supported local platforms or inside an isolated [cloud session sandbox](/docs/agents/run/cloud-sandbox-sessions.md#use-computer-use-and-preview-the-desktop-preview).
* **Multi-step execution and orchestration**: experimental [programmatic tool calling](/docs/agents/run/tools.md#chain-tool-calls-with-programmatic-tool-calling-experimental) lets an agent chain dependent tool calls and filter large outputs locally before returning a concise result to the model, reducing round trips and context noise. Supported Agent Host sessions can also [coordinate work across nested or separate sessions](/docs/agents/run/tools.md#coordinate-work-across-sessions).

## Where tools run

In Agent Host sessions, tools fall into two runtime locations:

* **Host-owned tools** run next to the workspace in the session's execution environment, such as on your machine, on a remote host, in a Dev Container, or in the cloud. These tools continue working even if you close an editor window while the host remains running.

* **Client-contributed tools** run in a connected client window, such as tools from installed {% data variables.product.prodname_vscode_shortname %} extensions or the integrated browser. The Agent Host routes calls back to that window, so these tools require the contributing client to remain connected.

Learn more about [session lifetime and client dependencies](/docs/agents/concepts/agent-host.md#session-lifetime-and-client-dependencies).

## How agents choose tools

By default, the agent chooses from the enabled tools based on your request and the current context. You can give the agent a high-level goal without naming each tool that it should use.

To direct the agent to a specific tool or group of tools, add a `#` reference to your prompt. Learn how to [use tools in a request](/docs/agents/run/tools.md#use-tools-in-a-request).

## Control which tools are available

An available tool comes from {% data variables.product.prodname_vscode_shortname %}, an installed extension, or an MCP server. To add MCP tools, configure a server, connect a {% data variables.product.prodname_copilot_short %} connector, or install an agent plugin that bundles a server. An enabled tool is one that the agent is permitted to choose for a request.

Limit enabled tools to the capabilities that are relevant to your task. Every enabled tool adds its definition to the prompt, and large tool results consume space in the [context window](/docs/agents/concepts/language-models.md#context-window). A focused set helps the agent choose appropriate tools, reduces the chance of unnecessary actions, and keeps prompt definitions stable for [prompt caching](/docs/agents/concepts/language-models.md#prompt-caching).

Tool selection and how long it persists depend on the harness. Tools can also be configured for a reusable [custom agent](/docs/agent-customization/custom-agents.md). Learn how to [manage available tools](/docs/agents/run/tools.md#manage-available-tools).

An enabled tool isn't automatically approved to run. The agent can request it, but the applicable permission checks still determine whether the call proceeds.

## Tool approval and trust

Tools can edit files, modify your environment, or access external services. {% data variables.product.prodname_vscode_shortname %} provides controls for reviewing and limiting these actions:

* **Approval prompts**: based on your permission level, a tool call can require confirmation before it runs.
* **URL approval**: controls whether a tool can contact a website. In {% data variables.product.prodname_copilot_short %} sessions, web fetch approves contacting the destination. In deprecated Local harness sessions `feature(local-harness)`, separate prompts verify the request and the returned response content.
* **Permission levels**: the [permissions picker](/docs/agents/run/approvals.md#permission-levels) controls which actions require confirmation (**Manual permissions**, **{% data variables.copilot.assisted_permissions_caps %}**, or **Allow all**). This is separate from [Autopilot mode](/docs/agents/run/approvals.md#autopilot-mode), which controls whether the agent continues across turns without waiting for another prompt.

Review the tool name and inputs before you approve a call. Learn more about [trust and safety](/docs/agents/concepts/trust-and-safety.md).

## Related resources

* [Use tools with agents](/docs/agents/run/tools.md)
* [Manage approvals and permissions](/docs/agents/run/approvals.md)
* [Add MCP servers](/docs/agent-customization/mcp-servers.md)
