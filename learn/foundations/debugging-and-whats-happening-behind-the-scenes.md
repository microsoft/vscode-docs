---
ContentId: 9a8f0a40-f4f9-4d2b-b7b2-c1d54ef4c005
DateApproved: 12/2/2026
MetaDescription: Diagnose agent behavior in VS Code with Agent Debug Logs, the Chat Debug view, debug event snapshots, and troubleshooting.
MetaSocialImage: ../images/shared/agent-first-development-social.png
---
# Debugging agent work

When the agent does something unexpected, calls the wrong tool, produces an odd response, or ignores a customization file, you want to understand why. VS Code and GitHub Copilot Chat are open source, and that transparency extends to what happens at runtime. This guide covers the Agent Debug Logs panel, the Chat Debug view, and how to use both to diagnose agent behavior.

## Before you start

The Agent Debug Logs panel is in Preview, and it only records what happens after you turn logging on. Enable the experimental `setting(chat.agentHost.agentDebugLog.enabled)` setting before the activity you want to inspect. It captures events for Copilot sessions in both the Chat view and the Agents window. Capture is not retroactive, so reproduce the issue after you enable it.

> [!CAUTION]
> Debug views and exported logs can contain prompts, source code, file paths, and tool inputs and outputs. Review the content before you share it, and never include credentials or secrets.

## The Agent Debug Logs panel

The Agent Debug Logs panel is the primary diagnostic tool. Open it from the overflow menu at the top of the Chat view and select **Show Agent Debug Logs**, or run **Developer: Open Agent Debug Logs** from the Command Palette.

The panel opens as an editor tab. The breadcrumb at the top shows which session you are inspecting. The panel includes current and historical sessions, and the logs are stored locally.

### The logs view

The Logs view shows a chronological list of every event that happened during the session. Each row has:

* A timestamp.
* An event name.
* A summary in the details column.

At the start of each request, you'll see a cluster of discovery events. They show which customization files, such as instructions, agents, hooks, and skills, were loaded, skipped, or rejected. These show you exactly what the agent picked up before it started working. After that cluster, you'll see the tool calls and LLM requests as the session progressed.

Switch between a flat list and a tree grouped by sub-agent using the toggle at the top. Use the filters to narrow down to specific event types, for example if you only want to see tool calls or discovery events.

### Expanding event details

Select any row in the Logs view to see its details. Depending on the event type, you'll see:

* **Discovery event** - which customization files were found and whether they were loaded, skipped, or rejected.
* **Tool call** - the exact input payload and the returned output.
* **LLM Request** - the full system prompt that was sent to the model.

This is where most of the diagnostic value lives. If a customization is not taking effect, the discovery details show whether your file was found.

### The summary view

Select the session description in the breadcrumb to navigate to the Summary view. It shows aggregate stats for the session.

* Tool calls.
* Token usage.
* Errors.
* Total duration.

From the Summary view, you can also open the Logs, the Agent Flow Chart, and the Cache Explorer.

### The agent flow chart

The Flow Chart visualizes the event sequence as a navigable diagram. It is useful for understanding how sub-agents were invoked and how work was structured.

### Export and import a session

To keep the evidence from a session, select the **Export** icon in the panel toolbar to save it as an OpenTelemetry JSON file. To inspect a saved session later, select the **Import** icon and choose the file. Review exported files before you share them.

## The chat debug view

Where the Agent Debug Logs panel shows the sequence of events, the Chat Debug view shows the raw content of each LLM request and response.

Open it from the Chat view overflow menu and select **Show Chat Debug View**, or run **Developer: Show Chat Debug View**.

The sidebar lists every AI request made during the session, grouped by agent. Select a request to inspect:

* The system prompt.
* The user prompt.
* The attached context.
* The response and tool invocation payloads.

This is the exact data that went to the model and the exact data that came back. It's useful for answering questions like: Did the agent have the right file contents when it wrote that function? Was the system prompt shaped the way I expected?

## `#debugEventsSnapshot` and `/troubleshoot`

Once you are looking at the Agent Debug Logs panel for a session, you can attach a snapshot of those events directly to a chat message.

### `#debugEventsSnapshot`

Type `#debugEventsSnapshot` in the chat input to attach a snapshot of the current debug events as context.

Examples:

```prompt
#debugEventsSnapshot how many tokens did this session use?
```

```prompt
#debugEventsSnapshot which customization files were loaded?
```

```prompt
#debugEventsSnapshot why did it call that tool twice?
```

The agent reads the snapshot and answers based on what actually happened - not based on general knowledge, but on the actual event data from your session.

You can also click the sparkle icon in the top-right corner of the Agent Debug Logs panel to attach the snapshot to the chat composer automatically.

### `/troubleshoot`

`/troubleshoot` is a dedicated slash command for in-depth log analysis.

Examples:

```prompt
/troubleshoot list all paths you tried to load customizations from
```

```prompt
/troubleshoot the agent made an unexpected file edit in the last response, why?
```

For a session in the Agents window, enter `/troubleshoot #session`, select the session, and then add your question.

> [!NOTE]
> The debug events must already be captured, so turn on `setting(chat.agentHost.agentDebugLog.enabled)` before you reproduce the issue.

## What to look for

### Token usage

Check the Summary view first if responses start getting vague or repetitive. A filling context window is a common cause of degraded output.

### Tool invocation order

Look at the Logs view to confirm the agent followed a sensible sequence, such as reading a file before editing it or running tests after making changes.

### Customization file discovery

If custom instructions or skills do not seem to take effect, inspect the discovery events to see whether each file was found, loaded, skipped, or rejected.

### Errors

Failed tool calls, model timeouts, and missing dependencies show up inline in the Logs view.

## Log persistence

The Agent Debug Logs panel includes current and historical sessions, and the logs are stored locally, so you can come back to a session after you restart VS Code. Logging has to be on before the activity you want to inspect, because capture is not retroactive. Use export when you need to keep or share the evidence. The Chat Debug view shows request details for the session you are inspecting.

## What's next

The Agent Debug Log panel and Chat Debug view give you complete visibility into what the agent is doing: the Logs view for the timeline, the Summary for the numbers, the Flow Chart for the structure, and the Chat Debug view for the raw payloads. And when you need to ask questions about a session in plain language, `#debugEventsSnapshot` and `/troubleshoot` let you do exactly that.

That's the full foundation: harness, model, context, tools, prompt, sessions, and the debugging layer. In the [final guide](/learn/foundations/build-your-first-app-with-agent-mode.md), you will put everything together and build a real application from scratch.

## Learn more

* [Debug chat interactions](https://code.visualstudio.com/docs/agents/agent-troubleshooting/chat-debug-view)