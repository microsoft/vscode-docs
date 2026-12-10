---
ContentId: 9a8f0a40-f4f9-4d2b-b7b2-c1d54ef4c003
DateApproved: 12/2/2026
MetaDescription: Review AI-generated changes in VS Code with diff controls, checkpoints, forks, and session steering for safe agent workflows.
MetaSocialImage: ../images/shared/agent-first-development-social.png
---
# Reviewing and controlling agent changes

When an agent finishes a round of work, it leaves behind proposed changes, edits to files, new files, and deleted files. Nothing is permanent until you say so. This guide covers how to review what the agent did, accept or undo changes at any granularity, and use the tools available to steer the agent, correct mistakes, and explore multiple directions without losing work.

## The files changed bar

After every agent response that includes file edits, a files changed bar appears above the chat input. It lists every file the agent touched in that response. This is your starting point for reviewing what happened. The edits are tracked as a working set (Experimental) that you can keep or undo.

![Files changed bar showing the list of agent-edited files in chat](../images/foundations/files-changed.png)

Select any file in the list to open the inline diff. Removals are highlighted in red and additions in green, shown inline in the same editor view so you can read exactly what changed.

Remember: the edits are already saved to disk, so you can run your app or tests against them, but they stay pending until you keep or undo them.

> [!NOTE]
> The working set only tracks edits made through the agent's edit tools. Changes made by terminal commands or scripts don't appear, so check Source Control as well. In the Agents window, review changes in the **Changes** view instead, where you can select **Mark as Reviewed** on each file.

## Per-change controls

Inside the diff view, you will find **Keep** and **Undo** controls on each individual edit. Use the arrow navigation to move between edits within the file without scrolling manually.

![Per-change controls showing Keep and Undo actions for individual edits in the diff view](../images/foundations/per-change-controls.png)

This lets you keep the correct changes and undo only the incorrect ones. This granularity matters. The agent might make ten changes to a file - nine correct, one wrong. You don't have to throw out the whole thing. Keep the nine, undo the one, and move on.

Once you've reviewed a file, move to the next one in the files changed bar and repeat.

### Accept all or undo all

When you're happy with all the changes across all files, the top-level **Keep** button accepts everything at once. The top-level **Undo** button rolls back every file the agent touched in this round, leaving your workspace exactly as it was before.

![Top-level Keep All controls for accepting all agent changes](../images/foundations/keep-all.png)

Use **Keep** when you trust the output. Use **Undo** when the agent went in the wrong direction and you'd rather start over.

## Editing a previous message

If your original prompt was missing a requirement, edit the prompt directly instead of sending a chain of follow-up corrections.

Hover over any message in the chat and select the edit icon. Update the requirement and resend.

![Editing a previous chat message in VS Code to update the original prompt](../images/foundations/edit-message.png)

The agent reruns from that point, replacing the conversation history after that message.

This keeps your prompt history clean. Instead of stacking several corrections, you end up with one clear instruction and a clean response.

For example, instead of sending a second message, rewrite the original prompt like this:

```prompt
Using Python 3.13 and uv, implement a base62 encoder/decoder.

Accept a number to encode or a base62 string to decode as a command-line argument.
```

![Edited previous chat message in VS Code showing an updated prompt requirement](../images/foundations/edited-message.png)

## Steering while the agent runs

Sometimes you send a prompt and realize partway through that you want to change direction. You don't have to wait for the agent to finish and then undo - you can steer it mid-run.

While the agent is working, the Send button becomes a dropdown with three options.

### Add to queue

Holds your message and delivers it after the current response finishes. The agent completes its current work uninterrupted, then picks up your message next.

Use this when you want to add something without interrupting the current flow.

### Steer with message

Signals the agent to yield after it finishes its current tool call, then processes your message immediately. The agent adjusts course without you having to cancel and lose what it's already done.

This is the go-to option for mid-run course corrections.

### Stop and send

Cancels the current request entirely and sends your message as a fresh start. Use this when the agent has gone clearly off-track and continuing is wasteful.

**Steer** is for adjusting direction. **Stop and Send** is for starting over. Most of the time, **Steer** is what you want. You can change which action the Send button uses by default with `setting(chat.requestQueuing.defaultAction)`.

![Steer with Message option in the VS Code Send button dropdown while an agent is running](../images/foundations/steer.png)

## Checkpoints and restore

Every agent response in the chat is a checkpoint. Hover over any response to find **Restore Checkpoint**.

Restoring a checkpoint rolls your workspace files back to the state they were in at that point in the conversation. The conversation history rolls back as if you never sent those subsequent messages. No manual cleanup, no `git stash` - it's a clean rollback.

![Restore Checkpoint control in VS Code chat for rolling back an agent session to an earlier state](../images/foundations/checkpoint.png)

This is your safety net. You can try something, see where it goes, and if it's not the direction you wanted, walk it back completely.

> [!IMPORTANT]
> A checkpoint restores affected workspace files and chat history. It doesn't reverse completed terminal commands, network requests, deployments, or changes that tools made to external services. Use Git and the external service's own recovery controls for those effects.

## Forking a session

Next to Restore Checkpoint is **Fork**.

* Restore takes you back. Everything after that checkpoint is gone, and you continue in the same session.
* Fork creates a new conversation that keeps the history up to that checkpoint. The original conversation stays intact.

![Fork control in VS Code chat for creating a new session from an earlier checkpoint](../images/foundations/fork.png)

After forking, you have two conversations: the original, continuing as it was, and the fork, going in a new direction. The conversations are separate, but they share the same folder or worktree, so forking doesn't isolate code changes. If both conversations edit files, use a [worktree](https://code.visualstudio.com/docs/agents/run/worktrees) or run them one at a time.

You can also type `/fork` in the chat input to fork from the current point. Use `/fork prompt` followed by a message to fork and send that message right away.

![Using the /fork command in the VS Code chat input to create a new session from the current point](../images/foundations/slash-fork.png)

When to fork:

* Explore a different architectural direction without losing current work.
* Take the project toward an API while keeping a CLI version intact.
* Compare two approaches.

Forks don't just protect against losing work - they change how boldly you can experiment. When you know you can always go back or branch off, you're free to try riskier approaches.

## Common patterns

### Cleaning up a prompt retroactively

Edit the original message and resend instead of stacking corrections. Cleaner history, cleaner response.

### Mid-run change of plans

Use **Steer with Message** so the agent adjusts without stopping. The agent finishes its current action, reads your new direction, and adjusts.

### Something went wrong and needs a clean rollback

Use **Restore Checkpoint** to go back to the last clean state before the wrong turn.

### Exploring two approaches at once

Use **Fork** to create a second conversation and try the alternative. Keep in mind that both conversations share the same files, so let one finish before the other edits the same code, or use a worktree.

## What's next

With the files changed view, per-change controls, message editing, steering, and checkpoints, you have complete control over what the agent produces and where the session goes.

In the [next guide](/learn/foundations/agent-sessions-and-where-agents-run.md), you will manage multiple agents at the same time and choose where an agent runs.

## Learn more

* [Reviewing AI-generated code edits in VS Code](https://code.visualstudio.com/docs/agents/run/review-code-edits)
* [Checkpoints and editing requests in VS Code](https://code.visualstudio.com/docs/agents/run/review-code-edits#_restore-a-checkpoint)
* [Create and manage chat sessions](https://code.visualstudio.com/docs/agents/run/sessions/manage-sessions)
* [Chat overview in VS Code](https://code.visualstudio.com/docs/chat/chat-overview)