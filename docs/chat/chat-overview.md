---
ContentId: 557a7e74-f77e-488d-90ea-fd2cfecfffda
DateApproved: 12/9/2026
MetaDescription: Use chat in {% data variables.product.prodname_vscode_shortname %} to ask about code, send requests, add context, and review AI-generated changes.
---
# Work with chat messages and responses

Chat in {% data variables.product.prodname_vscode %} lets you use natural language for interacting with AI agents. Ask questions about your code, get help understanding complex logic, generate new features, fix bugs, and more, all through a conversational interface.

This article describes interaction mechanics shared by chat surfaces in {% data variables.product.prodname_vscode_shortname %}, including how to send and steer requests, add context, generate and edit images, navigate a conversation, and personalize the chat display. For an introduction to AI workflows, agents, and the available interfaces, see [Build with AI in {% data variables.product.prodname_vscode_shortname %}](/docs/agents/overview.md).

<div class="docs-action" data-show-in-doc="false" data-show-in-sidebar="true" title="Get started with agents">
Follow a hands-on tutorial to build an app with AI agents in {% data variables.product.prodname_vscode_shortname %}.

* [Start agentic coding tutorial](/docs/agents/agents-tutorial.md)

</div>

## Choose where to chat

The interaction mechanics in this article apply to the {% data variables.copilot.chat_view %}, chat editor tabs, and the {% data variables.copilot.agents_window %}. Both the {% data variables.copilot.chat_view %} and the {% data variables.copilot.agents_window %} run agents. To choose between collaborating over code in your current workspace and coordinating work across projects, see [Choose how you work](/docs/agents/overview.md#choose-how-you-work).

For lightweight interactions, use [inline chat](/docs/chat/inline-chat.md) to edit code or get terminal suggestions in place, or open [Quick Chat](/docs/chat/inline-chat.md#use-quick-chat) for a temporary conversation.

## Send a chat request

Type your message in the chat input box and press `kbstyle(Enter)` or select the **Send** button. The agent can answer questions, analyze your code, run tools, make changes, and respond with a summary. You can then continue the conversation with follow-up messages. For example, you might ask an agent to make this change:

```prompt
Add input validation to the signup form
```

For a hands-free conversation, start [Voice Mode](/docs/configure/accessibility/voice.md#use-voice-mode) from the chat input. Voice Mode listens for follow-up requests and reads the agent's responses aloud. `feature(voice-mode)`

To give extra project-specific context, you can [add context to your prompt](#add-context-to-your-prompts) by referencing files, symbols, or other information with `#`-mentions.

For common tasks, you can use slash commands as shortcuts for frequently used prompts or to invoke [agent skills](/docs/agent-customization/agent-skills.md). Type `/` in the chat input to see all available commands.

You can run multiple sessions in parallel and switch between them without losing context. Learn more in [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md).

Each session has controls that shape how the agent responds: **Session Target**, **Agent**, **Language model**, and **Permissions**. Learn how to [compare agent harnesses](/docs/agents/run/agent-harnesses.md#compare-agent-harnesses) and [select one for a session](/docs/agents/run/agent-harnesses.md#select-a-harness).

> [!TIP]
> To get the best results, be specific about what you want, provide relevant context, and write clear instructions. For more information, see [Get better responses](#get-better-responses).

## Run terminal commands from chat

Start a message with `!` to run a terminal command directly from the {% data variables.copilot.chat_view %} or {% data variables.copilot.agents_window %}. The `!` must be the first character and must be followed by a command.

For example, enter the following message to run your tests:

```shell
!npm test
```

The command runs immediately in the session's default shell, without sending the message to the agent or asking for approval. It uses the session folder or worktree as the working directory. The command output and exit status appear in the chat transcript.

> [!NOTE]
> The `!` command isn't available in Local harness sessions `feature(local-harness)`, cloud sessions, or extension-based agent integrations. Use the [integrated terminal](/docs/terminal/getting-started.md) to run commands yourself instead.

## Send messages while a request is running

You don't have to wait for a response to finish before sending your next message. While a request is in progress, the **Send** button changes to a dropdown that gives you three options for how to handle the new message.

![Screenshot of the Send button dropdown menu showing options to queue, steer, or stop and send a new message.](images/chat-sessions/send-dropdown.png)

* **Add to Queue**: your message waits and sends automatically after the current response completes. The current response finishes uninterrupted.
* **Steer with Message**: signals the current request to yield after finishing the current tool execution. The current response stops and your new message processes immediately. Use this to redirect the agent when it's heading in the wrong direction.
* **Stop and Send**: cancels the current request entirely and sends your new message right away.

Stopping a request doesn't undo file edits, terminal commands, or other actions that already completed. To restore affected workspace files and chat history, [restore a checkpoint](/docs/agents/run/review-code-edits.md#restore-a-checkpoint). Checkpoints don't reverse changes to external services.

For examples of when to steer or stop a request and how to write a focused correction, see [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md#redirect-a-running-request).

The default action for the **Send** button is configurable. Use `setting(chat.requestQueuing.defaultAction)` to set it to `steer` (default) or `queue`.

### Reorder pending messages

When you have multiple pending messages (queued or steering), you can drag and drop them to change the order in which they are processed. A drag handle appears on hover when more than one message of the same type is pending.

![Screenshot of pending messages in the chat input box with drag handles to reorder them.](images/chat-sessions/pending-messages.png)

## Add context to your prompts

Providing the right context helps the AI generate more relevant and accurate responses.

* **Implicit context**: {% data variables.product.prodname_vscode_shortname %} can include or suggest editor context, such as the active file or selection. The behavior depends on the interface, harness, and context settings. Attach important files explicitly instead of assuming that opening a file adds its contents to the request. Learn how [implicit context works](/docs/agents/concepts/context.md#implicit-context).

* **`#`-mentions**: type `#` in the chat input to explicitly reference files (`#file`), folders, symbols, your codebase (`#codebase`), terminal output (`#terminalSelection`), or tools like `#fetch`.

* **Vision**: attach images, such as screenshots or UI mockups, as context for your prompt.

* **Browser elements**: select elements from the [integrated browser](/docs/debugtest/integrated-browser.md) to add HTML, CSS, and screenshot context to your prompt.

* **Debug sessions**: attach an active running or paused [debug session](/docs/chat/copilot-chat-context.md#add-debug-session-context), or specific paused variables, scopes, and watch expressions, from the debugger in the {% data variables.copilot.chat_view %}.

Learn more about [managing context for AI](/docs/chat/copilot-chat-context.md).

## Request visual responses

In the {% data variables.copilot.agents_window %}, ask for a visual response when a layout, chart, or table makes a result clearer than text alone. Two built-in [skills](/docs/agent-customization/agent-skills.md) support different kinds of output:

* **HTML previews**: reports, diagrams, comparisons, and static UI mockups. Enable `setting(chat.htmlPreview.enabled)` and include `/html-preview` in your request.

* **Native visuals (Experimental)**: metrics, badges, tables, bar charts, and expandable details rendered by {% data variables.product.prodname_vscode_shortname %} to match your theme, including high contrast themes. Enable `setting(chat.nativeComponents.enabled)` and include `/vscode-ui` in your request.

Both settings are off by default. For example:

```prompt
/html-preview compare the two caching approaches in a visual report.
```

```prompt
/vscode-ui compare the full and incremental build times.
```

HTML previews support self-contained HTML and CSS, tables, inline SVG, and expandable sections. They don't support scripts, forms, external links, or external resources. Use them for static documents, not running applications.

Right-click a preview or native visual and select **Show Source** to inspect its markup. For an HTML preview, select **Open Preview** for a larger view or **Save HTML** to export a sanitized, self-contained HTML file. When the corresponding rendering setting is off, visual response blocks appear as source code instead.

## Generate and edit images

`feature(image-generation)`

Generate illustrations, UI mockups, or other image assets directly in chat. In a [{% data variables.product.prodname_copilot_short %} harness](/docs/agents/run/agent-harnesses.md) session, the agent uses a dedicated image-generation model, separate from the language model selected for the conversation.

1. Verify that `setting(chat.copilot.imageGeneration.model)` is set to an image-generation model.

1. Ask the agent to generate an image. Describe the subject, style, and intended use. For example:

    ```prompt
    Generate a wide mountain landscape illustration for my app's welcome screen. Use muted colors and leave space for a heading on the left.
    ```

1. Review the result and send a follow-up request to edit it:

    ```prompt
    Make it nighttime and add a few stars, keeping the space for the heading.
    ```

1. Select **Save** next to the image in chat to download it to your device.

To edit an existing image, [attach the image as context](/docs/chat/copilot-chat-context.md#vision) and describe the changes. You can also ask for multiple images, such as three variations of an illustration with different color palettes.

Image generation requires access to the image model and follows [tool permission controls](/docs/agents/run/approvals.md). Prompts and selected reference images are sent to the image model. Generation and editing use [AI credits](/docs/agents/concepts/language-models.md#ai-credits-and-model-costs) in addition to those used by the conversation model. Check the model setting for current rates, and expand an image-generation tool call to review its AI-credit usage, duration, and input and output usage.

To request a visible 'Made with AI' label on generated or edited images, turn on `setting(chat.copilot.imageGeneration.watermark)`. This setting defaults to `false` and applies to new and existing {% data variables.product.prodname_copilot_short %} sessions without turning image generation on. The image model generates the label, so it isn't guaranteed. Turning the setting off doesn't remove existing labels from reference images.

To turn off image generation, set `setting(chat.copilot.imageGeneration.model)` to **Off**. This prevents future image-generation tool calls, but doesn't prevent the agent from creating SVGs or other graphics by writing code.

## Image carousel

You can select images or videos in chat responses to open a dedicated carousel view. Media files from tool results (such as the integrated browser, Playwright, or other MCP servers) and inlined in assistant messages are all accessible from the carousel.

On desktop, you can also open an image attached to the chat input and select **Mark Up** to draw or crop it before sending. See [Mark up an image](/docs/chat/copilot-chat-context.md#mark-up-an-image).

![Screenshot showing the image carousel view with multiple images.](images/chat-sessions/image-carousel.png)

To disable the image carousel, set `setting(imageCarousel.chat.enabled)` to `false`.

## Review and manage changes

After the AI changes files, review and validate the result before you commit or integrate it. In a {% data variables.product.prodname_copilot_short %} harness session in the editor window, expand the working set `feature(editor-working-set)` above the chat input to review tracked edits and use **Keep** or **Undo**. This works without Git, but doesn't list edits made through terminal commands. **Keep** clears pending review for edits that are already saved.

You can also select a changed file in a response to open its diff. In the {% data variables.copilot.agents_window %}, use the **Changes** panel instead of the editor working set. Review controls depend on the harness and interface.

For keyboard and screen reader access to a diff, use the [Accessible Diff Viewer](/docs/configure/accessibility/accessibility.md#diff-editor-accessibility).

For harness-specific review controls, requesting revisions, restoring checkpoints, and integrating folder or worktree changes, see [Review AI-generated code edits](/docs/agents/run/review-code-edits.md).

## Get notified about chat responses

When you're working in another window or application, {% data variables.product.prodname_vscode_shortname %} can send you OS notifications to let you know about important chat events, so you don't have to keep checking back.

Use `setting(chat.notifyWindowOnResponseReceived)` to configure when you receive an OS notification when a chat response is received. The notification includes a preview of the response, and selecting it brings focus to the chat session.

Use `setting(chat.notifyWindowOnConfirmation)` to configure when you receive an OS notification when the agent needs your input or confirmation to continue.

Both settings have three possible values:

* `off`: never show notifications
* `windowNotFocused` (default): show notifications only when the {% data variables.product.prodname_vscode_shortname %} window is not focused
* `always`: show notifications even when the {% data variables.product.prodname_vscode_shortname %} window is in focus

> [!TIP]
> Set the value to `always` if you want to stay aware of chat activity while working in other parts of {% data variables.product.prodname_vscode_shortname %}, such as when running long agent tasks in the background.

## Find text in a chat session

Press `kb(workbench.action.chat.find)` to search the entire conversation. Find is available in the {% data variables.copilot.chat_view %}, chat editor tabs, and the {% data variables.copilot.agents_window %}. It searches prompts and responses, including off-screen content and code blocks.

Use `kb(workbench.action.chat.findNext)` and `kb(workbench.action.chat.findPrevious)` to navigate between matches. When a match is inside a collapsed **Completed N steps** section, navigating to the match expands the section. Use the **Match Case**, **Whole Word**, and **Regular Expression** options to refine the results.

> [!NOTE]
> Find is not available in Quick Chat or inline chat. It does not search text inside tool pills or collapsed reasoning.

## Navigate between prompts in a chat session

Use the following keyboard shortcuts to navigate between prompts in a chat session:

* `kb(workbench.action.chat.previousUserPrompt)`: Go to the previous prompt in the chat session.
* `kb(workbench.action.chat.nextUserPrompt)`: Go to the next prompt in the chat session.
* `kb(workbench.action.chat.previousCodeBlock)`: Go to the previous code block in the chat session.
* `kb(workbench.action.chat.nextCodeBlock)`: Go to the next code block in the chat session.

To inspect a chat response character by character or line by line with a keyboard or screen reader, run **Open Accessible View** (`kb(editor.action.accessibleView)`). Learn more about the [Accessible View](/docs/configure/accessibility/accessibility.md#accessible-view).

## Personalize chat

Adjust how chat content appears, add an interactive pet, or set a decorative background in the {% data variables.copilot.agents_window %}.

### Customize the chat display

Use these settings to adjust the chat transcript:

| Display option | Settings |
|----------------|----------|
| Markdown font | Set the font family with `setting(chat.fontFamily)` and the font size with `setting(chat.fontSize)`. |
| Code block font and layout | Set the font family, size, weight, and line height with `setting(chat.editor.fontFamily)`, `setting(chat.editor.fontSize)`, `setting(chat.editor.fontWeight)`, and `setting(chat.editor.lineHeight)`. Control line wrapping with `setting(chat.editor.wordWrap)`. |
| Sticky prompts | Use `setting(chat.stickyScroll.enabled)` to pin the current prompt to the top of the transcript while you scroll. |
| Request timestamps | Use `setting(chat.verbose)` to show or hide request and completion timestamps. Hover over a completion timestamp to view the elapsed response time. |
| Persistent progress (Experimental) | Use `setting(chat.persistentProgress)` to keep a progress indicator visible until an agent response finishes. Choose a colored or monochrome **Draw** animation, or turn the indicator off. |
| Response stats (Experimental) | Use `setting(chat.responseStats)` to show working time and output tokens while a response runs (for example, `Working · 12s · 1.1k tokens`). Choose **Progress with Message** (default), **Progress**, **Title**, or **Off**. Use `setting(chat.responseStatsTokens)` to show output tokens as a cumulative **Count** or latest model call **Speed** (`tk/s`). |

To adjust reasoning and tool-call details, select **More Actions** > **View Mode** in the {% data variables.copilot.chat_view %}, or use `setting(chat.persistentProgressVerbosity)` (Experimental). **Compact** (default) previews tool calls as they run and collapses completed groups, **Verbose** keeps tool calls expanded, and **Conversation** groups reasoning and tool calls into collapsed sections.

Persistent progress defaults to **Draw**. The verbosity setting has no effect when persistent progress is **Off**.

Response stats exclude time spent waiting for your confirmation and also add the working time to the footer of a finished response unless `setting(chat.responseStats)` is **Off**. **Title** places stats after the chat title in both the {% data variables.copilot.chat_view %} and the {% data variables.copilot.agents_window %}. **Progress** and **Progress with Message** show nothing while persistent progress is **Off**. Token counts update as each model call finishes and include subagent output when reported, while token speed appears only when the agent reports model call timing.

For more chat preferences, see the [AI settings reference](/docs/agents/reference/ai-settings.md#chat-experience).

### Customize the {% data variables.copilot.agents_window %} chat background

`feature(agents-window-chat-backgrounds)`

Add a decorative background to the chat area of the {% data variables.copilot.agents_window %} without changing chat in the main {% data variables.product.prodname_vscode_shortname %} window.

To set a background, run the **Chat: Set Background...** command from the Command Palette (`kb(workbench.action.showCommands)`) or right-click an empty area of the chat. Then, choose one of these options:

* **No Background**: remove the background for the current color theme.
* **Codicons**: use a theme-aware pattern of built-in {% data variables.product.prodname_vscode_shortname %} icons.
* **Image...**: select an image from your machine.
* **Recently used**: reuse one of your five most recent background images.

For an image background, run **Chat: Change Background Layout...** to repeat, stretch, center, or position the image along an edge or in a corner for the current color theme. Moving through the layout options previews each one. Select an option to save it, or dismiss the picker to restore the previous layout.

> [!NOTE]
> Light and dark color themes have separate backgrounds and image layouts. These choices are stored on the current machine and don't sync across devices.

Backgrounds are hidden in high contrast themes to preserve chat readability. The background commands are also unavailable while a high contrast theme is active.

#### Generate a chat background

`feature(image-generation)`

Generate a background from a text description instead of finding an image yourself. [Configure image generation](#generate-and-edit-images) and keep `setting(chat.agentSessions.appearanceTools.enabled)` turned on.

In a [Copilot harness](/docs/agents/run/agent-harnesses.md) session in the {% data variables.copilot.agents_window %}, ask the agent to generate an image and apply it as your chat background. For example:

```prompt
Generate a subtle mountain landscape and set it as my chat background.
```

If you don't specify colors, the agent uses your current theme as guidance and aims to keep chat messages readable. Explicit colors and design preferences in your prompt take precedence over the theme.

> [!NOTE]
> Image generation requires access to the selected model and uses [AI credits](/docs/agents/concepts/language-models.md#ai-credits-and-model-costs) in addition to those used by the conversation model. This workflow isn't available in the browser version of the {% data variables.copilot.agents_window %}.

## Get better responses

Chat provides several ways to improve the quality and relevance of AI responses:

* **Write effective prompts**: be specific about what you want, reference relevant files and symbols, and use `/` commands for common tasks. Get inspired by [prompt examples](/docs/agents/guides/prompt-examples.md) or review the full [prompt engineering guide](/docs/agents/best-practices.md).

* **Customize the AI**: tailor the AI's behavior to your project by adding [custom instructions](/docs/agent-customization/custom-instructions.md), creating reusable [prompt files](/docs/agent-customization/prompt-files.md), or building [custom agents](/docs/agent-customization/custom-agents.md) for specialized workflows. For example, create a "Code Reviewer" agent that provides feedback on code quality and adherence to your team's coding standards.

* **Extend with tools**: connect [MCP servers](/docs/agent-customization/mcp-servers.md) or install extensions that contribute tools to give the agent access to external services, databases, or APIs.

For more information, see [Customize agent behavior in {% data variables.product.prodname_vscode_shortname %}](/docs/agent-customization/overview.md).

## Troubleshoot chat interactions

Use [Agent Logs and the Chat Debug view](/docs/agents/agent-troubleshooting/chat-debug-view.md) to inspect what happens when you send a prompt. Agent Logs shows a chronological event log of tool calls, LLM requests, and prompt file discovery. The Chat Debug view shows the raw system prompt, user prompt, context, and tool payloads for each interaction. These tools are useful for understanding why the AI responded in a certain way or for troubleshooting unexpected results.

## Support

Support for GitHub Copilot Chat is provided by GitHub and can be reached at <https://support.github.com>.

To learn more about Copilot's security, privacy, compliance, and transparency, see the [GitHub Copilot Trust Center FAQ](https://copilot.github.trust.page/faq).

## Related resources

* [Create and manage agent sessions](/docs/agents/run/sessions/manage-sessions.md)

* [Choose an agent harness](/docs/agents/run/agent-harnesses.md)

* [Prompt examples](/docs/agents/guides/prompt-examples.md)
