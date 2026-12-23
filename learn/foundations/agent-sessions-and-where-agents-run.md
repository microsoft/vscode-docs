---
ContentId: 9a8f0a40-f4f9-4d2b-b7b2-c1d54ef4c004
DateApproved: 12/2/2026
MetaDescription: Manage agent sessions in VS Code and choose where an agent runs, with the Copilot harness on your machine, other harnesses, or a cloud session.
MetaSocialImage: ../images/shared/agent-first-development-social.png
---
# Agent sessions and where agents run

As you work with agents, you accumulate multiple sessions across different features, bug fixes, and explorations. You also want to run several agents simultaneously, one working interactively while another handles a longer task, for example. This guide covers how to navigate and manage agent sessions, and the difference between where an agent can run: on your machine with the Copilot harness, with another harness such as Claude or Codex, or in a managed cloud environment.

## The sessions list

The sessions list is your control center for everything happening across your agents. In the Chat view, it shows the sessions for your current workspace. If the list isn't visible, right-click in an empty chat and select **Show Sessions**. The Agents window shows sessions across all your workspaces. Select **Open in Agents** in the title bar to open it.

![Screenshot of the Chat view in VS Code, showing the Sessions list next to a conversation, with session names, file change counts, and timestamps.](../images/foundations/chat-view-sessions.png)

The list shows every session you have worked in. Each entry shows:

* The session name.
* A timestamp for when it was last active.
* A file change count if the agent made changes you have not reviewed yet. This clears once you keep or undo them.

Select any session to open it in the Chat view. The full conversation history is there, exactly where you left it. Every session is independent, with its own context window, conversation history, and tool results. What you do in one doesn't affect any other.

### Running multiple agents in parallel

You do not have to finish one session before starting another. Start a new session, and the previous one keeps working.

This lets you run multiple agents at once.

* A Copilot session for interactive debugging.
* A second Copilot session for refactoring a test suite.
* A cloud session for writing documentation.

If you want to watch more than one session at once, move a session into an editor tab or separate window.

### Managing sessions

Hover over or right-click a session for management options.

* **Archive** in the Chat view, or **Mark as Done** in the Agents window, hides the session from the active list but keeps it intact. To find it again, use the **Archived** or **Done** filter. Use this to declutter without losing history.
* **Delete** removes the session permanently, including worktrees that were created for it. Use this only when you're certain you don't need it.

## The Session Target control

At the bottom of the chat input is the **Session Target** control. It shows which harness runs the session, and it also lets you choose the Cloud target. Choose it before you send the first prompt, because it determines the tools, customizations, and workflow around the model.

![Screenshot showing the Session Target control with the Copilot, Claude, and Codex options.](../images/foundations/session-target.png)

## Copilot sessions

Copilot is the default. It runs the agent in the Agent Host process on your machine, so sessions run independently of the editor window and can keep working after you close it, as long as VS Code stays running. You can run multiple Copilot sessions in parallel.

Use the Copilot harness when you want to:

* Work hands-on and iterate quickly.
* Stay in control of each decision.
* Run several independent tasks in parallel.

Learn more about [Copilot sessions](/docs/agents/run/agent-harnesses.md#copilot).

> [!NOTE]
> The Local harness is deprecated and will be removed in February 2027. Move your workflows to the Copilot harness. See [Move from the Local to the Copilot harness](https://code.visualstudio.com/docs/agents/run/move-to-copilot).

## Claude and Codex sessions

Claude and Codex are also harnesses. Choose one when you specifically want the provider's agent behavior. They keep the session in the VS Code chat experience, and your organization can restrict which harnesses are available. The Agent Extensions course covers [using third-party agents in VS Code](/learn/agents/4-using-third-party-agents-in-vs-code.md).

## Cloud sessions

Cloud is an execution target, not a separate harness. A cloud session (Experimental) runs the Copilot harness in a managed cloud environment, so you can send follow-ups and reconnect to it later without keeping your own machine online. It has its own workspace and tools, and it doesn't move your local conversation or files into the cloud.

This is the option for work that you want to run asynchronously. Use cloud sessions for tasks that are:

* Well-scoped with a clear done state.
* Suitable to hand off completely.
* Naturally suited to review before you bring the changes back.

### Starting a cloud session

Turn on `setting(chat.agentHost.cloudSandbox.enabled)` and make sure your account has access. Then, in a fresh session, select **Cloud** in the **Session Target** control.

Here is an example prompt.

```prompt
Add a README documenting the base62 encoder, what it does, how to run it, and examples of encoding and decoding from the command line.
```

### Reviewing cloud changes

Review the session's pull request on GitHub, or check out its branch locally to inspect and revise the changes. If you have the [GitHub Pull Requests extension](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github) installed, you can also work with the pull request inside VS Code.

## Continuing and handing off

Selecting a harness is a choice you make before the first prompt. A Copilot session can't hand off to another harness or to a cloud session in the middle of a conversation. These options help you continue the work:

* **Continue in another interface:** open the same Copilot session in the Agents window with **Open in Agents Window** from the Chat view **...** menu, or back in the editor with **Open in Editor**. The harness, workspace, and worktree stay the same.
* **Start a related conversation:** run `/fork`, or add a nested chat to the session. A mixed-harness chat (Experimental) starts a separate conversation on another harness inside the same session.
* **Move local work to the cloud:** start a separate cloud session. This doesn't move your existing local conversation.
* **Continue on a remote host:** open the existing session through SSH, dev tunnels, or GitHub Environments. The host must stay running.

## Choosing where an agent runs

| Situation | Best choice |
| --- | --- |
| Interactive, hands-on development | Copilot |
| Several independent tasks in parallel | Several Copilot sessions |
| Exploratory work where you want to stay in the loop | Copilot with the Ask or Plan agent |
| You want a provider-specific agent | Claude or Codex |
| Async work to review later, away from your machine | Cloud |

## What's next

The sessions list gives a complete view of work happening across your agents. Copilot for interactive and parallel work. Claude or Codex when you want a provider's agent. Cloud for work that keeps running without your machine.

In the [next guide](/learn/foundations/debugging-and-whats-happening-behind-the-scenes.md), you will go behind the scenes and inspect prompts, tool calls, and responses to understand what the agent is doing.

## Learn more

* [Using agents in VS Code](https://code.visualstudio.com/docs/agents/overview)
* [Manage agent sessions](https://code.visualstudio.com/docs/agents/run/sessions/manage-sessions)
* [Choose an agent harness](https://code.visualstudio.com/docs/agents/run/agent-harnesses)
* [GitHub Pull Requests extension](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github)