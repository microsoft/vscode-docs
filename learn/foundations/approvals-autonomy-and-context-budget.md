---
ContentId: 9a8f0a40-f4f9-4d2b-b7b2-c1d54ef4c002
DateApproved: 12/2/2026
MetaDescription: Manage approvals, permission levels, and context budget for agents in VS Code, including scoped approvals and compaction.
MetaSocialImage: ../images/shared/agent-first-development-social.png
---
# Your first agent session

Every action an agent takes on your machine, running a command, writing a file, or launching a server, happens through its tools. By default, the agent asks before it takes an action that nothing has already approved. This guide covers how approvals work, how to set the right autonomy level for a session, and how to monitor context budget as work builds up.

## Understanding tool call approvals

When the agent wants to take an action that needs your approval, such as running a terminal command, it shows a prompt with the exact command it intends to run. Review it. If it looks right, approve it. If something looks off, select **Skip** and send a message to correct the direction.

Approving a command lets it run, but it doesn't expand what the command can reach. Sandboxing limits file system and network access separately.

### Scoped approvals

The approval dropdown lets you choose how broadly an approval applies. Choose what the approval covers:

* Terminal command - the exact command, or a suggested prefix. For example, approving the prefix `npm run build` also covers other arguments to that script, but not `npm run deploy`.
* Web fetch - the displayed host.
* File read or edit - the selected file or, when offered, a folder.

Then choose how long it lasts:

* **Allow Once** - approves only this call and saves nothing.
* **In this Session** - applies when you continue or resume this session. A new session doesn't inherit it.
* **Always Allow** - saves the approval for future sessions on the same host.

For example, if Python `uv` commands are trusted in a project, approve the `uv` prefix for the session. If tighter control is needed, choose **Allow Once**.

![Screenshot showing a tool approval prompt in chat with Allow and Skip buttons and options for how long the approval lasts.](../images/foundations/approval-prompt.png)

You can manage saved terminal approvals with the **Chat: Manage Tool Approval** command. To write your own rules, add them to `setting(chat.tools.terminal.autoApprove)` in your User settings.

## Permission levels

Beyond individual approvals, the permissions picker in the chat input area controls how much overall autonomy the agent has for the session.

### Manual permissions

The default level. You review actions that no approval rule, saved approval, or runtime decision already covers. Manual permissions doesn't mean that every command prompts. This is the right starting point when learning what the agent does or when working on something sensitive.

### Assisted permissions

A model assesses each proposed action and asks you about the ones that need review. This reduces interruptions while still putting risky actions in front of you. The reviewer can make mistakes, so keep reviewing the results.

### Allow all

Skips ordinary tool confirmations, including for destructive actions. You're stepping back from step-by-step oversight and letting everything run uninterrupted. It doesn't override organization policy or grant access outside an enabled sandbox.

![Screenshot showing the permissions picker in chat with Manual permissions, Assisted permissions, Allow all, and the Sandboxing for terminal toggle.](../images/foundations/permission-levels.png)

To start new sessions with a particular level, set `approvals` in `setting(chat.defaultConfiguration)`.

### Autopilot

Autopilot is a mode, not a fourth permission level. Select **Autopilot** from the mode picker, and the agent keeps working across turns until it decides your request is complete. It doesn't replace your permission level. With Assisted permissions, tool calls are still reviewed, and sandbox restrictions still apply.

> [!NOTE]
> Allow all skips ordinary tool confirmations. An agent mistake or prompt injection can cause unintended changes, so use it only in a workspace you trust.

### Sandboxing for terminal

For terminal commands, you can add OS-level isolation that limits file system and network access. Turn on **Sandboxing for terminal** in the permissions picker. A sandbox keeps a command inside clear boundaries even after you approve it.

## Tool calls

Every action the agent takes shows up in the chat panel as a tool call. A tool call is simply the agent using one of its available tools.

The agent decides which tools to use based on your prompt and gathered context. You can also reference tools explicitly in your prompt with `#`. Type `#` in the chat input to see the context sources and tools available in the current session. Tool names depend on the harness, and not every built-in tool supports a reference. If a tool isn't listed, describe the action you want instead.

## The context window

The model can only hold so much information in memory at one time. This limit is the context window, measured in tokens. When the context window fills up, the model starts losing track of earlier parts of the conversation.

Hover over or select the context window control in the chat input to see how the budget is being used, including token counts, a breakdown by category, and the session's total AI credits.

![Screenshot showing the context window indicator in VS Code chat with token usage and context breakdown details.](../images/foundations/context-window.png)

### What's in your context budget

The breakdown is split into two groups.

System (fixed overhead per request):

* System Instructions - built-in rules that shape how the agent behaves
* Tool Definitions - descriptions of all available tools

User context (grows as you work):

* Messages - conversation history: your prompts and the agent's responses
* Tool Results - output from tool calls, like terminal output and file reads

On short sessions, system overhead takes most of the budget. As sessions grow, tool results and messages start to dominate.

This is why being selective with tools and context matters. Everything you add contributes to the budget.

### Managing a full context window

When the context window fills up, VS Code automatically compacts the conversation by summarizing earlier messages. This lets you keep working without stopping the session.

You can also compact manually.

* Select **Compact Conversation** in the context window popup.
* Type `/compact` in the chat input.
* Add instructions such as `/compact focus on the encoder implementation decisions`.

If you want a full reset, start a new chat session.

Sub-agents also help here because they run isolated tasks in their own context windows. That topic is covered later in the series.

## What's next

You now understand how to stay in control while the agent works, using scoped approvals, choosing the right autonomy level, and keeping an eye on context budget. In the [next guide](/learn/foundations/reviewing-and-controlling-agent-changes.md), you will review the changes the agent made, accept or undo them at any granularity, and use checkpoints and forks to explore different directions without losing work.

## Learn more

* [Using agents in VS Code](https://code.visualstudio.com/docs/agents/overview)
* [Manage approvals and permissions](https://code.visualstudio.com/docs/agents/run/approvals)
* [Chat overview in VS Code](https://code.visualstudio.com/docs/chat/chat-overview)
* [Managing context for AI in VS Code](https://code.visualstudio.com/docs/chat/copilot-chat-context)
* [Create and manage chat sessions](https://code.visualstudio.com/docs/agents/run/sessions/manage-sessions)