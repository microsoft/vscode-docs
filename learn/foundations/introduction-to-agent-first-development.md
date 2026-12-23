---
ContentId: 9a8f0a40-f4f9-4d2b-b7b2-c1d54ef4c001
DateApproved: 12/2/2026
MetaDescription: Learn how harness, model, context, tools, and prompt work together for effective agent-first development in VS Code.
MetaSocialImage: ../images/shared/agent-first-development-social.png
---
# Introduction to agent-first development

How you write code is changing. You can still write every single line yourself, and that might be appropriate for specific use cases. But another pattern is emerging across the industry, using agents in programming, often called agentic programming or agent-first development.

Instead of writing each line, you direct an AI coding agent to read your codebase, make edits, run commands, fix its own mistakes, and accomplish work. These agents operate in a loop. You give direction, the agent acts, you course-correct, and repeat until you reach your goal.

This guide covers everything needed to kick off a first agent session with VS Code and GitHub Copilot.

Before you start, install [VS Code](https://code.visualstudio.com/) and [set up GitHub Copilot](https://code.visualstudio.com/docs/setup/copilot).

## The five pillars of great agent results

Agents are not magic. Great results come from five things working together.

1. Harness - the software layer that connects the model to your tools and workspace.
1. Model - the AI that does the reasoning and generates the code.
1. Context - the files, instructions, and details that help the agent understand your project.
1. Tools - the actions an agent can execute, such as reading files, running commands, and searching.
1. Prompt - the instructions you give the agent.

Get all five right, and agents accomplish significantly more. Miss one, and results become unfocused.

## The harness

The harness is the software layer that wraps around the model and handles everything except the thinking. In VS Code, you choose the harness with the **Session Target** control in the chat input. **Copilot** is the default. You can also choose **Claude** or **Codex**, or run a session in the cloud.

> [!NOTE]
> The Local harness is deprecated and will be removed in February 2027. This course uses the Copilot harness.

You can think of the harness like a wiring harness in a car. The engine still does the work, but the harness connects it to the dashboard, controls, and sensors so that power becomes usable.

The harness gives the agent:

* Eyes into your workspace, so it can read and understand your files.
* A terminal, so it can run commands and execute code.
* Edit capabilities, so it can apply changes directly to your codebase.

### Built-in agents

The agent you select in the chat input decides how your request is handled. The Copilot harness has three built-in agents.

| Agent | Behavior |
| --- | --- |
| Ask | Back-and-forth conversation. It researches your codebase with read-only tools, and it can't edit files. |
| Plan | Researches the task and creates an implementation plan for you to review before anything is implemented. Start it with `/plan`. |
| Agent | Implements changes and validates the result. It plans, executes, and iterates until the task is done. |

You can also select your own custom agents from the same picker. Autopilot is a mode, not another agent. It lets the agent keep working across turns until it decides the task is complete.

![Screenshot showing the chat input with the Copilot session target, the Agent agent, the language model, and Manual permissions.](../images/foundations/chat-input-controls.png)

If you are getting started, Ask or Plan is a good entry point. Once you are ready to implement, switch to Agent.

## The model

GitHub Copilot gives you a choice of models through the model picker. The model is the AI that does the reasoning and generates the code.

You can control how deeply the model thinks through effort levels.

* **Low**, less reasoning and faster responses. Best for formatting, boilerplate, and simple fixes.
* **Medium**, balanced reasoning and speed. Good for refactoring, code reviews, and standard implementations.
* **High**, deeper reasoning. Best for architecture decisions, multi-file refactors, and difficult debugging.

The available levels depend on the model, and some models offer more, such as **Extra High** or **Max**. By default, the model also adapts how much it thinks to the complexity of each request.

There are also options that choose for you.

* **Auto** selects a single model for each request based on task complexity and availability.
* **Copilot Fusion** can orchestrate multiple models on a substantial task, for example drafting, reviewing, and revising. It takes longer and uses more AI credits.

![Screenshot showing the effort level options for a model, from Low to Max.](../images/foundations/thinking-effort.png)

Match thinking effort to the task. Simple work? Low. Standard coding? Medium. Hard problem? High.

Each request uses AI credits from your GitHub Copilot plan, and higher effort levels use more of them. Learn more about [AI credits and model costs](https://code.visualstudio.com/docs/agents/concepts/language-models#ai-credits-and-model-costs).

## The prompt

The prompt is the message you send to the agent, your instructions, goals, and requirements. It is the biggest lever you have over output quality.

Here is a basic prompt to get started.

**Before continuing**, make sure you have [Python 3.13 or later](https://www.python.org/downloads/) and [`uv`](https://docs.astral.sh/uv/guides/install-python/) installed. The agent uses both to set up and run the project.

```prompt
Using Python 3.13 and uv, implement a base62 encoder/decoder.
```

![Prompt example in VS Code chat showing a request to implement a base62 encoder/decoder with Python 3.13 and uv.](../images/foundations/prompt.png)

This gets the agent started, but the more specific you are, the better the results. Reference existing files, specify the pattern to follow, and define the scope clearly. We'll cover prompt strategies in depth in later guides.

## Context

Context is everything the agent uses to understand your codebase, files, conversation history, instructions, and search results. Models are trained on general information, but they need context about your codebase to do useful work.

The agent can gather context automatically by searching your workspace and reading files. You can also provide it yourself.

* Select the `+` icon in the chat input to attach specific files or folders.
* Type `#` to see the context sources and tools available in the current session, such as files and editor selections.

Context is a balancing act. Too much information confuses the agent. Too little leaves out the specifics it needs. A dedicated guide covers [context strategies](https://code.visualstudio.com/docs/chat/copilot-chat-context) in more depth.

## Tools

Tools are the actions an agent can execute. Every action you see the agent take, reading a file, writing code, or running a command, is a tool call. To see and manage the available tools, select **Open Customizations** in the Chat view title bar, then select **Tools**.

![Screenshot showing the Customizations editor with Tools in the sidebar.](../images/foundations/customizations-tools.png)

Common built-in capabilities include the following. Tool names can differ between harnesses.

| Capability | What it does |
| --- | --- |
| read | Read files in your workspace. |
| edit | Edit files in your workspace. |
| execute | Run commands and execute code on your machine. |
| search | Search for files and symbols across your workspace. |
| web | Fetch information and documentation from the web. |
| agent | Delegate tasks to sub-agents. |
| todo | Manage and track todo items for task planning. |

In the **Tools** tab, you can turn tool groups on or off. The selection persists for the harness across windows and profiles, so it also applies to your other Copilot sessions. More tools mean more capability, but every enabled tool adds its definition and output to the context window, and a long list makes it harder for the agent to pick the right one. Keep the tool set selective for the task at hand.

You can extend this set by adding tools through MCP servers and VS Code extensions, which we will cover in a later guide.

## Approvals

By default, the agent uses **Manual permissions**. When it wants to take an action that nothing has already approved, such as running a terminal command, it pauses and asks for permission. Manual permissions doesn't mean that every command prompts, because read-only or sandboxed commands can run without asking.

![Screenshot showing a tool approval prompt in chat with Allow and Skip buttons and options for how long the approval lasts.](../images/foundations/approval-prompt.png)

Review the action and select **Allow** if it looks right. If something looks off, select **Skip** and correct the direction.

## What's next

You now have the mental model for what drives great agent results, harness, model, context, tools, and prompt. The agent is already capable of building real things - now it's about learning how to direct it well.

In the [next guide](/learn/foundations/approvals-autonomy-and-context-budget.md), we'll cover the approval system in depth, look at how to control agent autonomy, and understand how to monitor your context budget as a session runs.

## Learn more

* [Download VS Code](https://code.visualstudio.com)
* [Set up GitHub Copilot in VS Code](https://code.visualstudio.com/docs/setup/copilot)
* [Choose an agent harness](https://code.visualstudio.com/docs/agents/run/agent-harnesses)
* [Chat overview in VS Code](https://code.visualstudio.com/docs/chat/chat-overview)
* [Choosing an AI model for Copilot Chat](https://docs.github.com/copilot/using-github-copilot/ai-models/changing-the-ai-model-for-copilot-chat)