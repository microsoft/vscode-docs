---
ContentId: 7b232695-cbbe-4f3f-a625-abc7a5e6496c
DateApproved: 12/15/2026
MetaDescription: Configure AI features and agents in {% data variables.product.prodname_vscode %}, including chat, agent sessions, dictation, and accessibility settings.
---
# AI settings reference

This article lists the configuration settings for the AI features and agents in {% data variables.product.prodname_vscode %}. For general information about working with settings in {% data variables.product.prodname_vscode_shortname %}, refer to [User and workspace settings](/docs/configure/settings.md).

The team is continuously working on improving the AI features in {% data variables.product.prodname_vscode_shortname %} and adding new functionality. Some features are still experimental. Try them out and share your feedback in [our issues](https://github.com/microsoft/vscode/issues). Get more info about the [feature lifecycle in {% data variables.product.prodname_vscode_shortname %}](/docs/configure/settings.md#feature-lifecycle).

> [!TIP]
> If you don't yet have a Copilot subscription, you can use Copilot for free by signing up for the [{% data variables.copilot.copilot_free_short %} plan](https://github.com/github-copilot/signup) and get a monthly allowance of inline suggestions and AI credits.

> [!NOTE]
> Claude and Codex harnesses are disabled when [{% data variables.product.prodname_copilot_short %} enterprise-managed settings apply](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability), including managed permission or sandbox settings, unless your administrator explicitly permits them. Enabling their user settings does not override that restriction. Contact the IT team that deployed the settings to discuss access. If you don't know the owner, ask your IT help desk to find the responsible administrator.

Use the following links to jump to the settings for a specific area:

* Core AI features: [general](#general-settings), [code editing](#code-editing-settings), [chat](#chat-settings), [agents](#agent-settings), [agent sessions](#agent-sessions), and [inline chat](#inline-chat-settings).
* Agent customization: [migration](#customization-migration-settings), [custom instructions](#custom-instructions-settings), [prompt files](#reusable-prompt-files-settings), [custom agents](#custom-agents-settings), [agent skills](#agent-skills-settings), [marketplace and connectors](#customization-marketplace-settings), and [agent plugins](#agent-plugins-settings).
* Other AI features: [code review](#code-review-settings), [source control](#source-control-settings), [observability](#observability-settings), [debugging](#debugging-settings), [testing](#testing-settings), [notebooks](#notebook-settings), [voice and dictation](#voice-and-dictation-settings), and [accessibility](#accessibility-settings).

## General settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.commandCenter.enabled)`<br/>Controls whether to show the Chat menu in the {% data variables.product.prodname_vscode_shortname %} title bar. | `true` |
| `setting(workbench.settings.showAISearchToggle)`<br/>Enable searching settings with AI in the Settings editor. | `true` |
| `setting(workbench.commandPalette.experimental.askChatLocation)` _(Experimental)_<br/>Controls where the Command Palette should ask chat questions. | `"chatView"` |
| `setting(search.searchView.semanticSearchBehavior)` _(Preview)_<br/>Configure when to run semantic search in the Search view: manually (default), when no text search results are found, or always. | `"manual"` |
| `setting(search.searchView.keywordSuggestions)` _(Preview)_<br/>Controls whether to show keyword suggestions in the Search view. | `false` |
| `setting(chat.disableAIFeatures)`<br/>Disable and hide built-in AI features in {% data variables.product.prodname_vscode_shortname %}, such as chat and inline suggestions, and disable the Copilot extensions. | `false` |

## Code editing settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(github.copilot.editor.enableCodeActions)`<br/>Controls if AI commands are shown as Code Actions when available. | `true` |
| `setting(github.copilot.renameSuggestions.triggerAutomatically)`<br/>Generate symbol renaming suggestions. | `true` |
| `setting(github.copilot.enable)`<br/>Enable or disable inline suggestions for specified [languages](/docs/languages/identifiers.md). | `{ "*": true, "plaintext": false, "markdown": false, "scminput": false }` |
| `setting(github.copilot.nextEditSuggestions.enabled)`<br/>Enables [{% data variables.copilot.next edit suggestions %}](/docs/editing/ai-powered-suggestions.md#next-edit-suggestions) (NES). | `true` |
| `setting(editor.inlineSuggest.edits.allowCodeShifting)`<br/>Configure if NES is able to shift your code to show a suggestion. | `"always"` |
| `setting(editor.inlineSuggest.edits.renderSideBySide)`<br/>Configure if NES can show larger suggestions side-by-side if possible, or if NES should always show larger suggestions below the relevant code. | `"auto"` |
| `setting(github.copilot.nextEditSuggestions.fixes)`<br/>Enable {% data variables.copilot.next edit suggestions %} based on diagnostics (squiggles). For example, missing imports. | `true` |
| `setting(editor.inlineSuggest.edits.showCollapsed)`<br/>Show NES code changes in the editor only when you press `kbstyle(Tab)` to navigate to the suggestion or hover over the gutter arrow. | `false` |
| `setting(editor.inlineSuggest.fontFamily)`<br/>Configure the font family for inline completions. | `"default"` |
| `setting(editor.inlineSuggest.showToolbar)`<br/>Enable or disable the toolbar that appears for inline completions. | `"onHover"` |
| `setting(editor.inlineSuggest.minShowDelay)`<br/>Time in milliseconds to wait before showing inline suggestions. | `0` |

## Chat settings

### Chat experience

| Setting and Description | Default |
|------------------------|---------------|
| `setting(github.copilot.chat.localeOverride)`<br/>Specify a locale for chat responses, such as `en` or `fr`. | `"auto"` |
| `setting(github.copilot.chat.useProjectTemplates)`<br/>Use relevant GitHub projects as starter projects when using `/new`. | `true` |
| `setting(github.copilot.chat.terminalChatLocation)`<br/>Controls where chat queries from the terminal should be opened. | `"chatView"` |
| `setting(chat.detectParticipant.enabled)`<br/>Control detection of [deprecated chat participants](/docs/agent-customization/migrate-customizations.md#replace-chat-participants) in Local harness chat `feature(local-harness)`. Does not apply to the Copilot harness. | `true` |
| `setting(chat.stickyScroll.enabled)`<br/>Controls whether the current prompt is pinned to the top of the chat transcript while scrolling. | `true` |
| `setting(chat.editor.fontFamily)`<br/>Font family in chat codeblocks. | `"default"` |
| `setting(chat.editor.fontSize)`<br/>Font size in pixels in chat codeblocks. | `14` |
| `setting(chat.editor.fontWeight)`<br/>Font weight in chat codeblocks. | `"default"` |
| `setting(chat.editor.lineHeight)`<br/>Line height in pixels in chat codeblocks. | `0` |
| `setting(chat.editor.wordWrap)`<br/>Toggle line wrapping in chat codeblocks. | `"off"` |
| `setting(chat.fontFamily)`<br/>Font family for Markdown content in chat. | `"default"` |
| `setting(chat.fontSize)`<br/>Font size in pixels for Markdown content in chat. | `13` |
| `setting(chat.verbose)`<br/>Show request and completion timestamps in chat. Hover over a completion timestamp to show elapsed response time. | `true` |
| `setting(chat.persistentProgress)` _(Experimental)_<br/>Keep a [progress indicator visible until an agent response finishes](/docs/chat/chat-overview.md#customize-the-chat-display). Values are `off`, `draw`, `drawMonochrome`, and `drawMonochromeNoIcon`. | `"draw"` |
| `setting(chat.persistentProgressVerbosity)` _(Experimental)_<br/>Control reasoning and tool-call details while persistent progress is active. `compact` previews running tool calls and collapses completed groups, `verbose` keeps tool calls expanded, and `conversation` groups reasoning and tool calls into collapsed sections. | `"compact"` |
| `setting(chat.responseStats)` _(Experimental)_<br/>Control whether and where chat shows [elapsed working time and output tokens](/docs/chat/chat-overview.md#customize-the-chat-display) while a response runs. Values are `off`, `title`, `progress`, and `progressWithMessage`. Unless `off`, the finished response footer also shows working time. `progress` and `progressWithMessage` require `setting(chat.persistentProgress)` to be enabled. | `"progressWithMessage"` |
| `setting(chat.responseStatsTokens)` _(Experimental)_<br/>Control how [response stats](/docs/chat/chat-overview.md#customize-the-chat-display) format output tokens while a response runs. Values are `count` (cumulative output tokens, updated after each model call) and `speed` (latest model call output rate in `tk/s`, shown when the agent reports timing). | `"count"` (Insiders)<br/>`"speed"` (Stable) |
| `setting(chat.notifyWindowOnConfirmation)`<br/>Configure when to show an OS notification when user input is needed in a chat session: `off` to never show notifications, `windowNotFocused` (default) to show notifications only when the {% data variables.product.prodname_vscode_shortname %} window is not focused, `always` to always show notifications. | `"windowNotFocused"` |
| `setting(chat.notifyWindowOnResponseReceived)`<br/>Configure when to show an OS notification when a chat response is received: `off` to never show notifications, `windowNotFocused` (default) to show notifications only when the {% data variables.product.prodname_vscode_shortname %} window is not focused, `always` to always show notifications. | `"windowNotFocused"` |
| `setting(chat.requestQueuing.defaultAction)`<br/>Configure the default action for the **Send** button while a request is in progress: `queue` adds the message to the queue, `steer` signals the current request to yield. | `"queue"` |
| `setting(chat.math.enabled)` <br/>Enable or disable math rendering with [KaTeX](https://katex.org) in chat. | `false` |
| `setting(chat.htmlPreview.enabled)`<br/>Render [HTML previews](/docs/chat/chat-overview.md#request-visual-responses) in {% data variables.copilot.agents_window %} responses. When off, preview blocks appear as source code. | `false` |
| `setting(chat.nativeComponents.enabled)` _(Experimental)_<br/>Render [native visuals](/docs/chat/chat-overview.md#request-visual-responses), such as metrics, tables, and bar charts, in {% data variables.copilot.agents_window %} responses. When off, visual blocks appear as source code. | `false` |
| `setting(imageCarousel.chat.enabled)`<br/>Enable the image carousel for browsing images from chat responses. Select image pills in tool results or assistant messages to open a carousel view. | `true` |

### Chat editing and artifacts

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.editor.workingSet.enabled)` `feature(editor-working-set)`<br/>Show the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) for {% data variables.product.prodname_copilot_short %} harness sessions in the editor window, with **Keep**, **Undo**, and **View All Edits** controls. Turn off to show the Changes pill instead. Does not enable the working set for Claude or Codex. In the {% data variables.copilot.agents_window %}, this setting is fixed to `false`. | `true` |
| `setting(chat.artifacts.enabled)` `feature(agent-artifacts)`<br/>Show the [artifacts panel](/docs/agents/run/artifacts.md) in chat. | `false` |
| `setting(chat.artifacts.rules.byMimeType)` `feature(agent-artifacts)`<br/>Rules for extracting artifacts from tool results by MIME type pattern. Maps MIME type patterns (such as `"image/*"`) to a group configuration. | `{ "image/*": { "groupName": "Screenshots", "onlyShowGroup": true } }` |
| `setting(chat.artifacts.rules.byFilePath)` `feature(agent-artifacts)`<br/>Rules for extracting artifacts from written files by file path glob pattern. Maps glob patterns (such as `"**/*plan*.md"`) to a group configuration. | `{ "**/*plan*.md": { "groupName": "Plans" } }` |
| `setting(chat.artifacts.rules.byMemoryFilePath)` `feature(agent-artifacts)`<br/>Rules for extracting artifacts from memory tool writes by memory file path glob pattern. Maps glob patterns to a group configuration. | `{ "**/*plan*.md": { "groupName": "Plans" } }` |
| `setting(chat.checkpoints.enabled)` <br/>Enable or disable [checkpoints](/docs/agents/run/review-code-edits.md#restore-a-checkpoint) in the chat. | `true` |
| `setting(chat.checkpoints.showFileChanges)` <br/>Show a summary of file changes at the end of each chat request. | `false` |
| `setting(chat.editRequests)`<br/>Enable or disable [editing previous chat requests](/docs/agents/run/review-code-edits.md#edit-a-previous-chat-request). | `"inline"` |
| `setting(chat.editing.confirmEditRequestRemoval)`<br/>Ask for confirmation before undoing an edit. | `true` |
| `setting(chat.editing.confirmEditRequestRetry)`<br/>Ask for confirmation before performing a redo of the last edit. | `true` |
| `setting(chat.editing.autoAcceptDelay)`<br/>Configure a delay after which suggested edits are automatically accepted, use zero to disable auto-accept. | `0` |
| `setting(chat.editing.revealNextChangeOnResolve)`<br/>Controls whether the editor automatically reveals the next change after keeping or undoing a chat edit. | `true` |

### Chat models and context

| Setting and Description | Default |
|------------------------|---------------|
| `setting(github.copilot.chat.scopeSelection)`<br/>Whether to prompt for a specific symbol scope if you use `/explain` and the active editor has no selection. | `false` |
| `setting(github.copilot.chat.codesearch.enabled)` _(Preview)_<br/>When using `#codebase` in the prompt, the agent automatically discovers relevant files to be edited. | `false` |
| `setting(chat.appWindowScreenshots.enabled)` `feature(chat-app-window-screenshots)`<br/>[Attach screenshots of other app windows](/docs/chat/copilot-chat-context.md#capture-another-app-window) to chat on desktop, with a system-wide shortcut or window picker. | `true` (Insiders)<br/>`false` (Stable) |
| `setting(imageCarousel.chat.enabled)`<br/>Enable the image carousel for browsing images from chat responses. Select image pills in tool results or assistant messages to open a carousel view. | `true` |
| `setting(chat.copilot.imageGeneration.model)`<br/>Select the image model that {% data variables.product.prodname_copilot_short %} uses to [generate and edit images](/docs/chat/chat-overview.md#generate-and-edit-images). Values are `off` and `gpt-image-2.5-flare` (GPT Image 2.5 Flare). Image generation requires account and tool access and uses additional AI credits. | `"gpt-image-2.5-flare"` |
| `setting(chat.copilot.imageGeneration.watermark)`<br/>Request a visible 'Made with AI' label on [generated or edited images](/docs/chat/chat-overview.md#generate-and-edit-images) in new and existing {% data variables.product.prodname_copilot_short %} sessions. Labels are generated by the image model and aren't guaranteed. This setting doesn't turn on image generation, and turning it off doesn't remove existing labels from input images. | `false` |
| `setting(workbench.browser.sendElementsToChat.attachImages)`<br/>Include a screenshot of the selected element when adding elements from the integrated browser to chat context. | `true` |
| `setting(workbench.browser.enableChatTools)`<br/>Enable [browser tools](/docs/debugtest/integrated-browser.md#browser-tools-for-agents) that let agents interact with pages in the integrated browser. | `true` |
| `setting(chat.agentHost.browserUse.enabled)` _(Preview)_<br/>Offer [browser use](/docs/agents/run/browser-tools.md#use-chrome-or-edge-with-browser-use-preview) for local {% data variables.product.prodname_copilot_short %} sessions to work in Chrome or Edge. Requires the browser extension, Node.js 22 or later, and plugin enablement. Restart {% data variables.product.prodname_vscode_shortname %} after changing this setting. | `false` |
| `setting(chat.useClaudeMdFile)`<br/>Enable or disable using `CLAUDE.md` files as always-on custom instructions. | `true` |
| `setting(chat.useNestedAgentsMdFiles)` `feature(nested-agents-md-files)`<br/>List `AGENTS.md` files in workspace subfolders for on-demand loading in Local harness sessions `feature(local-harness)`. Requires `setting(chat.useAgentsMdFile)` to be enabled. Does not affect other harnesses. | `false` |
| `setting(github.copilot.chat.customOAIModels)` _(Deprecated)_<br/>Configure custom OpenAI-compatible models for chat. Deprecated in favor of the [Custom Endpoint](/docs/agent-customization/model-providers.md#add-a-custom-endpoint-model) provider, which supports Chat Completions, Responses, and Messages APIs. | `[]` |
| `setting(chat.utilityModel)`<br/>Override the language model used for built-in [utility flows](/docs/agent-customization/language-models.md#change-the-model-for-utility-tasks), such as generating titles, summaries, and fallback responses. | `"Default"` |
| `setting(chat.utilitySmallModel)`<br/>Override the language model used for fast, lightweight [utility flows](/docs/agent-customization/language-models.md#change-the-model-for-utility-tasks), such as commit messages, pull request titles and descriptions, rename suggestions, and intent detection. A fast, inexpensive model is recommended. | `"Default"` |
| `setting(chat.byokUtilityModelDefault)`<br/>Control which model built-in [utility flows](/docs/agent-customization/language-models.md#configure-the-default-utility-model-for-byok-models) use when the main agent model is a [BYOK](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key) model. Choose the main agent model, GitHub Copilot utility models, or no default utility model. Has no effect when the main agent model is provided by GitHub Copilot. | `"GitHub Copilot"` |

## Agent settings

### Agent behavior

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.agent.enabled:true)`<br/>Enable or disable using agents (requires {% data variables.product.prodname_vscode_shortname %} 1.99 or later). | `true` |
| `setting(chat.agent.maxRequests)`<br/>Maximum number of requests that the agent can make. | `25` |
| `setting(github.copilot.chat.agent.autoFix)`<br/>Automatically diagnose and fix issues in the generated code changes. | `true` |
| `setting(chat.subagents.allowInvocationsFromSubagents)`<br/>Allow [Local harness subagents to delegate further](/docs/agents/run/subagents.md#nested-subagents) `feature(local-harness)`, up to a maximum depth of five. Doesn't configure other harnesses. | `false` |
| `setting(github.copilot.chat.searchSubagent.subagentSemanticSearchEnabled)` _(Experimental)_<br/>Enable the semantic search tool for the Search subagent. This only affects the Search subagent and does not disable semantic search elsewhere. | `true` |
| `setting(chat.agent.thinking.collapsedTools)` _(Experimental)_<br/>Configure how tool calls are grouped with thinking content: `off` keeps tool calls separate, `withThinking` groups them only when thinking is present, and `always` always groups tool calls in collapsible sections. | `always` |
| `setting(chat.agent.thinkingStyle)` _(Experimental)_<br/>Configure how thinking is rendered in chat: `collapsed` collapses thinking by default and can separate reasoning from grouped tool calls, `collapsedPreview` starts expanded and collapses after non-thinking content appears, and `fixedScrolling` shows thinking in a fixed-height auto-scrolling panel that you can expand. | `fixedScrolling` |

### MCP settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.mcp.access)`<br/>Manage which Model Context Protocol (MCP) servers can be used in {% data variables.product.prodname_vscode_shortname %}. | `true` |
| `setting(chat.mcp.discovery.enabled)`<br/>Configure automatic discovery of MCP server configuration from other applications. | `false` |
| `setting(chat.mcp.serverSampling)`<br/>Configure which models are exposed to MCP servers for sampling. | `{}` |
| `setting(chat.mcp.apps.enabled)` `feature(mcp-apps)`<br/>Enable or disable MCP Apps, which are rich user interfaces provided by MCP servers. | `true` |
| `setting(chat.mcp.apps.enabled)` _(Experimental)_<br/>Enable or disable MCP Apps, which are rich user interfaces provided by MCP servers. | `true` |
| `setting(chat.mcp.autostart)` _(Experimental)_<br/>Control which MCP servers {% data variables.product.prodname_vscode_shortname %} starts automatically when you submit a chat message. This setting doesn't prevent a Copilot harness session from starting servers it manages independently. See [MCP autostart behavior](/docs/agents/run/manage-mcp-servers.md#automatically-start-mcp-servers). | `newAndOutdated` |

### Agent tools

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.tools.compressOutput.enabled)` _(Preview)_<br/>Compress large terminal output before sending it to the model to reduce context window usage. Collapses unchanged diff hunks, drops lockfile diffs, and strips install progress. | `false` |
| `setting(chat.tools.terminal.autoReplyToPrompts)` <br/>Automatically reply to terminal prompts with a default answer. | `false` |
| `setting(chat.permissions.assisted.instructions)`<br/>Give the [{% data variables.copilot.assisted_permissions %} reviewer](/docs/agents/run/approvals.md#customize-assisted-permissions) instructions for {% data variables.product.prodname_copilot_short %} sessions. Applies to open sessions without overriding permission rules, organization policy, or sandbox restrictions. | `""` |
| `setting(chat.tools.terminal.terminalProfile.<platform>)`<br/>Configure which terminal profile to use for chat terminal commands on each platform. | `""` |
| `setting(chat.tools.terminal.outputLocation)` _(Experimental)_<br/>Configure where terminal command output appears: inline in chat or in the integrated terminal. | `"chat"` |
| `setting(chat.tools.terminal.outputReflow)`<br/>Reflow [integrated-terminal output previews](/docs/agents/run/tools.md#integrated-terminal-controls) to fit the chat width. Turn this off to preserve the terminal's column width and scroll horizontally. | `true` |
| `setting(chat.tools.terminal.enforceTimeoutFromModel)` _(Experimental)_<br/>Control whether to enforce the timeout value that the agent specifies for terminal commands. When enabled, the agent stops tracking the command after the specified duration and returns the output collected so far. | `true` |
| `setting(workbench.browser.enableChatTools)`<br/>Enable [browser tools](/docs/debugtest/integrated-browser.md#browser-tools-for-agents) that let agents interact with pages in the integrated browser. | `true` |

### Approvals and permissions

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.tools.riskAssessment.enabled)`<br/>Show an AI-generated risk badge on terminal command confirmations, indicating whether a command is safe, requires caution, or should be reviewed carefully. | `true` |
| `setting(chat.tools.terminal.autoApprove)` <br/>Configure rule-based [terminal command approval](/docs/agents/run/approvals.md#configure-terminal-approval-rules). Set commands to `true` to approve them or `false` to require confirmation when the rule engine is reached. Regular expressions can be wrapped in `/` characters. For Copilot shell tools, local User and policy rules apply to the local Agent Host. They aren't copied to remote Agent Hosts. The integrated terminal tool uses its effective configuration scopes. | `{ "rm": false, "rmdir": false, "del": false, "kill": false, "curl": false, "wget": false, "eval": false, "chmod": false, "chown": false, "/^Remove-Item\\b/i": false }` |
| `setting(chat.tools.terminal.enableAutoApprove)` <br/>Turn [rule-based terminal approval](/docs/agents/run/approvals.md#configure-terminal-approval-rules) on or off. When off, the {% data variables.product.prodname_copilot_short %} shell doesn't use saved command approvals or offer to save new ones. The session permission level, runtime, or sandbox can still allow commands to run without a prompt. | `true` |
| `setting(chat.tools.edits.autoApprove)` <br/>Configure which files require approval before edits are applied. Uses glob patterns to match file paths in your workspace. | `{}` |
| `setting(chat.tools.terminal.ignoreDefaultAutoApproveRules)` _(Experimental)_<br/>Ignore built-in terminal rules. Explicit rules and saved command approvals still apply when rule-based approval is on. | `false` |
| `setting(chat.tools.global.autoApprove)`<br/>Automatically approve all tools - this setting [disables critical security protections](/docs/agents/run/security.md). | `false` |
| `setting(chat.defaultConfiguration)`<br/>Set the starting [permission level](/docs/agents/run/approvals.md#permission-levels) and mode for new {% data variables.product.prodname_copilot_short %} sessions. Set `approvals` to `manual`, `assisted`, or `allowAll`. Set `mode` separately to `interactive`, `plan`, or `autopilot`. | `{ "mode": "interactive", "approvals": "manual" }` |
| `setting(chat.permissions.default)`<br/>Set the starting permission level for new [Local harness sessions](/docs/agents/run/approvals.md#local-harness-deprecated) `feature(local-harness)`. Options: `default`, `autoApprove`, or `autopilot` (Preview). This setting doesn't set the {% data variables.product.prodname_copilot_short %} harness default. | `"default"` |
| `setting(chat.autopilot.advanced.enabled)` _(Experimental)_<br/>Enable [Advanced Autopilot](/docs/agents/run/approvals.md#autopilot-mode), where a separate model evaluates whether your request is complete after each Autopilot turn and guides the next turn, instead of relying on the agent to signal completion. | `false` |
| `setting(chat.tools.urls.autoApprove)` <br/>Control which [URL requests and responses are auto-approved](/docs/agents/run/approvals.md#url-approval). | `[]` |
| `setting(chat.agent.thinking.collapsedTools)` _(Experimental)_<br/>Configure how tool calls are grouped with thinking content: `off` keeps tool calls separate, `withThinking` groups them only when thinking is present, and `always` always groups tool calls in collapsible sections. | `always` |
| `setting(chat.agent.thinkingStyle)` _(Experimental)_<br/>Configure how thinking is rendered in chat: `collapsed` collapses thinking by default and can separate reasoning from grouped tool calls, `collapsedPreview` starts expanded and collapses after non-thinking content appears, and `fixedScrolling` shows thinking in a fixed-height auto-scrolling panel that you can expand. | `fixedScrolling` |
| `setting(chat.tools.eligibleForAutoApproval)`<br/>Configure which tools require manual approval before they can be used by agents. | `[]` |
| `setting(chat.tools.terminal.blockDetectedFileWrites)` `feature(terminal-block-detected-file-writes)`<br/>Configure approval for detected file writes in the integrated terminal tool. It doesn't configure the default or Agent Host custom Copilot shell tool. | `outsideWorkspace` |
| `setting(github.copilot.chat.additionalReadAccessFolders)`<br/>Grant read-only access to additional folders outside the current workspace for built-in agent tools. | `[]` |
| `setting(github.copilot.chat.claudeAgent.allowDangerouslySkipPermissions)` <br/>Bypass all permission checks for the Claude agent. Only enable this in isolated sandbox environments. | `false` |

### Sandboxing and network access

The sandbox settings below apply to Copilot harness sessions that use the default tools. Defaults, paths, and platform behavior refer to the machine where commands run, including for remote sessions. For remote agent hosts, an assigned [sandbox profile](/docs/agents/run/agent-sandboxing.md#use-sandbox-profiles-for-remote-hosts) overrides these defaults for new sessions on that host, except for settings that profiles don't include. Local harness sessions `feature(local-harness)` and custom terminal tools have [separate compatibility settings](#local-harness-and-custom-terminal-sandbox-settings).

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.agent.sandbox.enabled)`<br/>Control [sandboxing](/docs/agents/run/agent-sandboxing.md) on all platforms. Possible values are `off` and `on`. | `off` |
| `setting(chat.agent.sandbox.network.allowNetwork)`<br/>Permit external network access for sandboxed processes. | `true` |
| `setting(chat.agent.sandbox.network.allowLocalNetwork)`<br/>Permit sandboxed processes to access local network resources. | `false` |
| `setting(chat.agent.sandbox.allowUnsandboxedCommands)`<br/>Allow the agent to request confirmation to run a command outside the sandbox when sandbox restrictions block it. | `true` |
| `setting(chat.agent.sandbox.fileSystem.userConfiguredPaths)`<br/>Configure additional execution-host paths with `readwritePaths`, `readonlyPaths`, and `deniedPaths` arrays. Denied access takes precedence over read-only access, which takes precedence over read-write access. The working directory is granted automatically. | `{ "readwritePaths": [], "readonlyPaths": [], "deniedPaths": [] }` |
| `setting(chat.agent.sandbox.fileSystem.allowDevToolAccess)`<br/>Grant access to directories, configuration, and caches for developer tools. These locations can include credentials such as package registry tokens. | `true` |
| `setting(chat.agent.sandbox.mcpServers)`<br/>Apply sandboxing to MCP servers launched or managed for the session when sandboxing is enabled. | `true` |
| `setting(chat.agent.sandbox.lspServers)`<br/>Apply sandboxing to language servers launched or managed for the session when sandboxing is enabled. | `true` |
| `setting(chat.agent.sandbox.credentials.authenticategit)`<br/>Provide Git authentication to sandboxed processes. | `true` |
| `setting(chat.agent.sandbox.credentials.authenticategh)`<br/>Provide GitHub CLI authentication to sandboxed processes. | `true` |
| `setting(chat.agent.networkFilter)`<br/>Apply domain filtering to supported editor fetch and integrated browser tools using `setting(chat.agent.sandbox.network.allowedDomains)` and `setting(chat.agent.sandbox.network.deniedDomains)`. Turning this off doesn't remove restrictions from an enabled {% data variables.product.prodname_copilot_short %} sandbox. Restart after changes so new integrated browser sessions use the updated policy. | `false` |
| `setting(chat.agent.sandbox.network.allowedDomains)`<br/>Configure [allowed network destinations](/docs/agents/run/agent-sandboxing.md#configure-network-access). In sandboxed {% data variables.product.prodname_copilot_short %} sessions, an empty list adds no restriction and a nonempty list limits destinations. It doesn't turn on outbound access. Also used by supported editor tools when `setting(chat.agent.networkFilter)` is on; outside sandboxing, those tools block all domains when both lists are empty. Supports `*.example.com`. Restart after changes so new integrated browser sessions use the updated policy. | `[]` |
| `setting(chat.agent.sandbox.network.deniedDomains)`<br/>Configure [blocked network destinations](/docs/agents/run/agent-sandboxing.md#configure-network-access) for sandboxing and supported editor tools using `setting(chat.agent.networkFilter)`. Denied domains take precedence over allowed domains. Supports `*.example.com`. Restart after changes so new integrated browser sessions use the updated policy. | `[]` |

<a name="legacy-local-and-custom-terminal-sandbox-settings"></a>

<a name="local-and-custom-terminal-sandbox-settings"></a>

#### Local harness and custom terminal sandbox settings

The following settings configure the Local harness sandbox `feature(local-harness)` or custom terminal behavior. They do not configure sandboxing for the Copilot harness's default tools.

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.agent.sandbox.allowNetwork)` _(Deprecated)_<br/>Former network access setting. Its value migrates to `setting(chat.agent.sandbox.network.allowNetwork)`. | `true` |
| `setting(chat.agent.sandbox.retryWithAllowNetworkRequests)` _(Preview, deprecated, Local harness only)_<br/>Allow a blocked terminal command in a Local harness session to retry inside the sandbox with unrestricted network access after user confirmation. | `true` |
| `setting(chat.agent.sandbox.fileSystem.linux)` _(Preview, deprecated)_<br/>Configure Local harness sandbox file system access on Linux with `allowRead`, `allowWrite`, `denyRead`, and `denyWrite`. | `{}` |
| `setting(chat.agent.sandbox.fileSystem.mac)` _(Preview, deprecated)_<br/>Configure Local harness sandbox file system access on macOS with `allowRead`, `allowWrite`, `denyRead`, and `denyWrite`. | `{}` |

### Planning, models, and agent providers

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.planWidget.inlineEditor.enabled)` <br/>Use an inline editor inside the plan control to edit plans, instead of opening a separate editor tab. | `true` |
| `setting(chat.planAgent.defaultModel)` <br/>Select a default language model for the plan agent. | `"Auto (Vendor Default)"`|
| `setting(github.copilot.chat.implementAgent.model)` _(Experimental)_<br/>Select the language model used for the implementation step after planning. | `` |
| `setting(github.copilot.chat.planAgent.additionalTools)` _(Experimental)_<br/>Give the plan agent access to additional tools during research and planning phases. | `[]` |
| `setting(github.copilot.chat.claudeAgent.enabled)` <br/>Enable or disable support for Claude agent sessions powered by Anthropic's Claude Agent SDK, subject to [enterprise-managed restrictions](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability). | `true` |
| `setting(github.copilot.chat.summarizeAgentConversationHistory.enabled)` _(Experimental)_<br/>Automatically summarize the agent conversation history when the context window is full. | `true` |
| `setting(github.copilot.chat.virtualTools.threshold)` _(Experimental)_<br/>Tool count over which virtual tools should be used. Virtual tools group similar sets of tools together and enable the model to activate them on-demand. Enables you to go beyond the limit of 128 tools for a chat request. | `128` |

## Agent sessions

Use the [session lists](/docs/agents/run/sessions/manage-sessions.md#find-and-resume-a-session) to manage local and remote agent sessions, switch between tasks, and track their progress.

### Session experience

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.viewSessions.enabled)` <br/>Show the agent sessions list in the {% data variables.copilot.chat_view %}. | `true` |
| `setting(chat.viewSessions.orientation)` <br/>Control the layout orientation of the sessions list in the {% data variables.copilot.chat_view %}. | `"sideBySide"` |
| `setting(chat.viewSessions.openChatIn)` _(Experimental)_<br/>Choose where selected sessions open in a local editor window: `chatPanel`, `chatArea`, or `editorArea`. See [chat layout options](/docs/agents/run/chat-view.md#open-session-chats-in-another-area-experimental) for requirements. | `"chatPanel"` |
| `setting(chat.agentSessions.showExternal)` _(Experimental)_<br/>Control which [sessions from supported external applications](/docs/agents/run/sessions/manage-sessions.md#view-sessions-from-other-applications) appear in the session lists. Values are `none`, `recent`, `last24Hours`, `last7Days`, and `last30Days`. Discovery limits still apply. | `"last7Days"` |
| `setting(sessions.drafts.enabled)` `feature(agents-window-drafts)`<br/>Save unsent New Session requests as [drafts](/docs/agents/run/agents-window.md#save-and-resume-drafts) in the {% data variables.copilot.agents_window %} when you navigate away. Turning this off hides saved drafts without deleting them. | `false` |
| `setting(sessions.workspaces.enabled)` `feature(agents-window-workspaces)`<br/>Offer [named workspaces](/docs/agents/run/agents-window.md#create-and-manage-workspaces) (`.code-workspace` files), workspace grouping, and **New Worktree for All Folders** in the {% data variables.copilot.agents_window %}. Working across multiple folders in a single session doesn't require this setting. | `true` (Insiders)<br/>`false` (Stable) |
| `setting(sessions.sendLater.enabled)` `feature(agents-window-send-later)`<br/>[Schedule requests to send later](/docs/agents/run/automations.md#send-a-request-later) in the {% data variables.copilot.agents_window %}. Requires Automations and a supported local desktop Agent Host. Turning this off doesn't cancel accepted schedules, which remain manageable in Automations. | `false` |
| `setting(sessions.list.inboxEnabled)` `feature(sessions-list-inbox)`<br/>Show the [Inbox mode](/docs/agents/run/sessions/organize-sessions.md#triage-sessions-with-inbox-mode) toggle in the sessions list. Turning off the toggle restores the previous grouping. Disabling this setting also exits Inbox mode. | `false` |
| `setting(sessions.list.inboxAutoAdvance)` `feature(sessions-list-inbox)`<br/>Choose where focus moves after replying or explicitly approving a tool request in an Inbox conversation. Values are `auto`, `on`, `off`, and `newSession`. See [Inbox navigation behavior](/docs/agents/run/sessions/organize-sessions.md#work-through-the-inbox), including screen reader defaults. | `"auto"` |
| `setting(sessions.list.inboxHighPriority.enabled)` _(Experimental)_<br/>[Mark sessions as high priority](/docs/agents/run/sessions/organize-sessions.md#mark-sessions-as-high-priority-experimental) from their context menu in Inbox mode so flagged sessions appear first in their current section. Requires `setting(sessions.list.inboxEnabled)`. Turning this off hides flags without clearing them. | `true` |
| `setting(sessions.list.needsYou.enabled)` _(Experimental)_<br/>Flag finished sessions whose last message asks for your response with the waiting-for-input icon and raise them in Inbox mode. See [automatically prioritize sessions](/docs/agents/run/sessions/organize-sessions.md#automatically-prioritize-sessions-experimental). | `false` |
| `setting(sessions.list.inboxPriorities.enabled)` _(Experimental)_<br/>Match Inbox sessions against priorities in `~/.copilot/inbox.md` and list matching sessions first in their Inbox section. Requires `setting(sessions.list.inboxEnabled)`. See [automatically prioritize sessions](/docs/agents/run/sessions/organize-sessions.md#automatically-prioritize-sessions-experimental). | `false` |
| `setting(sessions.list.inlineActions)` `feature(sessions-list-inline-actions)`<br/>Show [Fix Checks and Address Comments actions](/docs/agents/run/sessions/organize-sessions.md#fix-checks-and-address-comments-from-the-sessions-list) beneath eligible sessions and chats in the {% data variables.copilot.agents_window %}. Actions run in the background without opening the chat or changing permissions. | `false` |
| `setting(chat.agentSessions.sessionStorageCleanupSuggestion.enabled)` _(Experimental)_<br/>Show [worktree cleanup suggestions](/docs/agents/run/worktrees.md#configure-cleanup-suggestions) in the {% data variables.copilot.agents_window %} when inactive worktrees use at least 5 GiB, 20 worktrees qualify, or a local worktree's disk is low on space. Doesn't show suggestions in the regular editor window or monitor remote free disk space. | `true` |
| `setting(chat.agentSessions.autoMarkAsDoneMergedSessionsAfterDays)` `feature(automatic-session-cleanup)`<br/>Control the number of inactive days before an eligible session with a merged pull request is [automatically marked as done](/docs/agents/run/sessions/manage-sessions.md#automatically-clean-up-merged-sessions). Set to `0` to disable automatic cleanup. The recommended value is `15`. | `0` |
| `setting(chat.agentSessions.autoDeleteMarkedAsDoneMergedSessionsAfterDays)` `feature(automatic-session-cleanup)`<br/>Control the number of days after an eligible session is automatically marked as done before it is permanently deleted. Sessions that you mark as done manually aren't deleted automatically. Set to `0` to disable permanent deletion. The recommended value is `15`. | `0` |
| `setting(sessions.showChatTabs)` _(Preview)_<br/>Show each chat as a tab with `multiple`, or show only the active chat as the session view with `single`. | `"multiple"` |
| `setting(sessions.splitSizing)`<br/>Control how [session panes in the {% data variables.copilot.agents_window %}](/docs/agents/run/agents-window-configuration.md#arrange-sessions-in-a-grid) are sized when a pane opens, moves, or closes. Set to `split` to split the neighbor pane or `distribute` to equalize panes in the affected row or column. | `"split"` |
| `setting(chat.agentHost.multipleChatProviders.enabled)` `feature(mixed-harness-chats)`<br/>[Use different harnesses for chats in one session](/docs/agents/run/sessions/manage-sessions.md#use-different-harnesses-in-a-session) in the {% data variables.copilot.agents_window %}, with each chat's own model and permission settings. | `false` |
| `setting(chat.agentHost.moveChats.enabled)` _(Experimental)_<br/>[Move chats between sessions or into a new session](/docs/agents/run/sessions/organize-sessions.md#move-chats-between-sessions-experimental) in the {% data variables.copilot.agents_window %}. Moving between harnesses also requires `setting(chat.agentHost.multipleChatProviders.enabled)`. | `true` (Insiders)<br/>`false` (Stable) |
| `setting(sessions.chat.compareAgents.enabled)`<br/>Enable [model comparison](/docs/agents/run/compare-models.md) for eligible new sessions in the {% data variables.copilot.agents_window %}. Run the same prompt with multiple models in independent chats or isolated worktrees. | `true` |
| `setting(sessions.chat.compareAgents.tools.enabled)` `feature(agent-driven-model-comparisons)`<br/>Allow agents to [launch model comparisons and read their results](/docs/agents/run/compare-models.md#ask-an-agent-to-run-a-comparison). Requires `setting(sessions.chat.compareAgents.enabled)`. Disabling this setting doesn't affect manual comparisons. | `false` |
| `setting(sessions.chat.unifiedWorkspacePicker.enabled)`<br/>Use the unified workspace picker in the {% data variables.copilot.agents_window %} to search local, GitHub, and remote workspaces and, when supported, start a session without a workspace. | `true` |
| `setting(sessions.chat.experimental.environmentPicker)`<br/>Show a separate Environment picker for new sessions in the {% data variables.copilot.agents_window %}. Requires the unified workspace picker. When off, environment choices remain in the workspace and harness pickers. | `true` |
| `setting(sessions.chat.experimental.environmentPickerManageRemotes)` _(Experimental)_<br/>Enable [remote environment management](/docs/agents/run/remote-agent-sessions.md#manage-remote-environments-experimental) and its picker visibility preferences. Requires the Environment picker and `setting(chat.remoteAgentHostsEnabled)`. Turning this off ignores saved visibility preferences without deleting them. | `true` |
| `setting(sessions.chat.experimental.welcomePhrases)` _(Experimental)_<br/>Show rotating welcome phrases above the new-session composer in the {% data variables.copilot.agents_window %}. | `false` |
| `setting(sessions.chat.experimental.welcomeName)` _(Experimental)_<br/>Set the name in new-session welcome messages. Leave empty to use the first name from the signed-in GitHub profile when available. | `""` |
| `setting(sessions.chat.experimental.welcomeMessages)` _(Experimental)_<br/>Add custom welcome phrases to the defaults with `append`, or use only custom phrases with `replace`. Use `{name}` to position the welcome name in a phrase. | `{"mode": "append", "phrases": []}` |
| `setting(chat.editMode.hidden)` <br/>Restore the deprecated Edit mode for multi-file code edits. | `true` |
| `setting(chat.agentsControl.enabled)` _(Experimental)_<br/>Control how the [session status indicator](/docs/agents/run/chat-view.md#session-status-indicator-experimental) appears in the title-bar command center: `hidden`, `badge`, or `compact`. Values other than `hidden` enable `setting(window.commandCenter)`. Unread and in-progress badges require `setting(chat.viewSessions.enabled)`. | `"compact"` |
| `setting(sessions.showApplicationBadge)` _(Preview)_<br/>Show the number of unarchived sessions that need attention on the [application icon](/docs/agents/run/agents-window-configuration.md#monitor-sessions-from-the-application-icon-preview). | `true` (Insiders)<br/>`false` (Stable) |
| `setting(chat.agentSessions.appearanceTools.enabled)`<br/>Enable the agent tools and built-in skill for [generating and setting chat backgrounds](/docs/chat/chat-overview.md#generate-a-chat-background) in the {% data variables.copilot.agents_window %}. Disabling the setting doesn't remove existing backgrounds or affect manual background controls. | `true` |
| `setting(chat.agentSessions.preferredDarkBackgroundImageLayout)` _(Experimental)_<br/>Control the [chat background image layout](/docs/chat/chat-overview.md#customize-the-agents-window-chat-background) in the {% data variables.copilot.agents_window %} when using a dark color theme. | `"repeat"` |
| `setting(chat.agentSessions.preferredLightBackgroundImageLayout)` _(Experimental)_<br/>Control the [chat background image layout](/docs/chat/chat-overview.md#customize-the-agents-window-chat-background) in the {% data variables.copilot.agents_window %} when using a light color theme. | `"repeat"` |
| `setting(chat.unifiedAgentsBar.enabled)` _(Experimental)_<br/>Replace the command center search box with a unified chat and search control. | `false` |
| `setting(sessions.editor.wordWrap)` _(Experimental)_<br/>Control [how code editors in the {% data variables.copilot.agents_window %} wrap long lines](/docs/agents/run/agents-window-configuration.md#configure-word-wrap-for-code-editors). Values are `off`, `on`, and `inherit`. | `"inherit"` |
| `setting(sessions.diffEditor.wordWrap)` _(Experimental)_<br/>Control [how diff editors in the **Changes** view wrap long lines](/docs/agents/run/review-code-edits.md#configure-word-wrap-in-diff-editors). Values are `off`, `on`, and `inherit`. | `"inherit"` |
| `setting(sessions.changes.testFilePatterns)`<br/>Configure glob patterns that identify test files for [Separate Test Files](/docs/agents/run/review-code-edits.md#separate-test-files) in the {% data variables.copilot.agents_window %} **Changes** view. Uses the same `{ "<glob>": boolean }` map format as `setting(files.exclude)`. Set a default pattern key to `false` to disable it. | Built-in test globs |
| `setting(chat.experimental.agentsWindowPRComments)` `feature(agents-window-pr-comments)`<br/>Show **Add PR Comment** when you [add pull request review comments while reviewing agent changes](/docs/agents/run/review-code-edits.md#add-pull-request-review-comments). | `false` |
| `setting(chat.experimental.agentsWindowEditorComments)` _(Experimental)_<br/>Show agent feedback and [pull request review comments](/docs/agents/run/review-code-edits.md#add-pull-request-review-comments) in the {% data variables.copilot.agents_window %} with the standard editor comment control instead of the inline feedback box. | `false` |
| `setting(sessions.useWorktree)` _(Insiders)_<br/>Control whether **New Worktree** is selected when no previous code-isolation choice has been saved. After you start a session, the saved choice applies across workspaces instead. | `true` |
| `setting(chat.automations.enabled)`<br/>Show [Automations](/docs/agents/run/automations.md) in the {% data variables.copilot.agents_window %} and dispatch local scheduled tasks. Turning this off hides entry points and stops local dispatch, not active triggers on GitHub. | `true` |
| `setting(chat.automations.cloud.enabled)` `feature(cloud-automations)`<br/>Manage [cloud automations](/docs/agents/run/automations.md#create-an-automation) in eligible private GitHub repositories. Turning this off hides cloud controls but doesn't stop existing GitHub schedules or event triggers. | `true` |
| `setting(chat.automations.runInBackground)` _(Experimental)_<br/>Keep supported [Agent Host servers running](/docs/agents/run/automations.md#keep-an-agent-host-server-running-experimental) without a connected client while scheduled automation work or unfinished runs remain. This machine-scoped setting syncs to the host. Turning this off restores normal idle shutdown without stopping connected automations or manual runs. | `false` |
| `setting(chat.automations.githubEnvironments.enabled)` _(Experimental)_<br/>[Manage automations on computers shared through {% data variables.copilot.github_environments %}](/docs/agents/run/automations.md#manage-automations-on-a-github-environment-experimental). Must be enabled on both the client and the sharing host, alongside `setting(chat.automations.enabled)`. On the host, an explicit `true` value is required. Turning this off doesn't stop schedules already saved on the host. | `false` |
| `setting(chat.agentHost.remoteConnections)`<br/>Choose the method for [enabling remote access to this machine](/docs/agents/run/remote-agent-sessions.md#make-a-host-available-for-remote-access): `devTunnel` or `githubEnvironment`. Selecting a method in **Remote Connections** starts sharing. **Off** stops sharing without changing the preference. Editing this setting directly stops sharing. | `"devTunnel"` |
| `setting(chat.agentHost.githubEnvironments.enabled)`<br/>Allow sharing this machine as a [{% data variables.copilot.github_environment %}](/docs/agents/run/remote-agent-sessions.md#github-environments), and discovering and connecting to other registered machines. [Organization policies](/docs/enterprise/manage-ai-settings.md#control-github-environments) can restrict this feature. | `true` |
| `setting(chat.workspaceRemoteAgentHosts)` _(Experimental)_<br/>Configure WebSocket Agent Hosts for the {% data variables.copilot.chat_view %} with an `address`, `name`, and optional `connectionToken`. Requires a trusted workspace. Connected hosts receive your {% data variables.product.prodname_github %} credentials, so configure only hosts you trust and keep tokens private. | `[]` |
| `setting(chat.remoteAgentHostsAutoConnect)` _(Experimental)_<br/>Automatically connect to eligible remote hosts. For [{% data variables.copilot.github_environments %}](/docs/agents/run/remote-agent-sessions.md#github-environments) in the installed {% data variables.copilot.agents_window %}, first connect explicitly. Reconnection is scoped to the profile and account. Explicit disconnect suppresses it until you connect manually. | `true` |
| `setting(github.copilot.chat.localIndex.enabled)`<br/>Enable local session tracking for [session insights](/docs/agents/run/sessions/session-history.md#query-session-history-with-chronicle) and `/chronicle` commands. | `true` |
| `setting(chat.sessionSync.enabled)` `feature(session-sync)`<br/>Upload read-only [session history](/docs/agents/run/sessions/session-history.md#enable-or-disable-session-sync) for eligible new local {% data variables.product.prodname_copilot_short %} sessions to GitHub.com for cross-device access. Requires `setting(github.copilot.chat.localIndex.enabled)`. Separate from live remote continuation through [{% data variables.copilot.github_environments %}](/docs/agents/run/remote-agent-sessions.md#github-environments). Set a preference explicitly and check the [sync status](/docs/agents/run/sessions/session-history.md#session-sync-status). | `false` |
| `setting(chat.sessionSync.excludeRepositories)` `feature(session-sync)`<br/>Repository patterns to exclude from [session sync](/docs/agents/run/sessions/session-history.md#exclude-repositories-from-sync). Use exact `owner/repo` names or glob patterns like `my-org/*`. Matching sessions are not uploaded by session sync. | `[]` |

### Agent Host

| Setting and Description | Default |
|------------------------|---------------|
| `setting(sessions.keepAwakeWhileWorking)`<br/>Control when each Agent Host prevents idle sleep on its machine while a chat is working. This machine-scoped setting applies to the host, not a connecting client. `whenPluggedIn` prevents idle sleep when the host reports external power, `always` also prevents it on battery, and `never` allows idle sleep. Linux desktop cannot detect external power, so `whenPluggedIn` allows idle sleep there. The hold ends two minutes after the last running chat stops. The display can turn off, and explicit sleep isn't inhibited. | `"whenPluggedIn"` |
| `setting(chat.agentHost.resumeSessionsAfterRestart)` _(Experimental)_<br/>Control when active local {% data variables.product.prodname_copilot_short %} sessions [continue automatically after {% data variables.product.prodname_vscode_shortname %} restarts](/docs/agents/run/sessions/manage-sessions.md#resume-active-sessions-after-a-restart): `afterRestart` (restarts and updates only), `afterShutdown` (including quitting), or `off`. Sessions waiting for input don't auto-continue. | `"afterRestart"` |
| `setting(chat.agentHost.byokModels.enabled)` `feature(agent-host-byok-models)`<br/>Make extension-provided [BYOK](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key) models available to the Agent Host. Changes are synchronized to the running process. | `false` |
| `setting(chat.agentHost.byokModels.directEndpoints.enabled)` _(Experimental)_<br/>Share [BYOK provider groups](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key) with local and remote agent hosts so each host calls endpoints directly (including Azure with your Microsoft account). Requires `setting(chat.agentHost.byokModels.enabled)`. Keys stay in memory only, and remote hosts receive only public HTTPS endpoints. | `false` |
| `setting(chat.agentHost.handoffs.enabled)` `feature(agent-host-handoffs)`<br/>Enable agents in Agent Host chats ({% data variables.product.prodname_copilot_short %}, {% data variables.product.prodname_anthropic_claude_short %}, and {% data variables.product.prodname_openai_codex_short %}) to offer user-confirmed [handoffs](/docs/agent-customization/custom-agents.md#handoffs) that switch to another agent and optional model with a follow-up prompt in the same chat. In {% data variables.product.prodname_copilot_short %} sessions, also translates legacy `handoffs` frontmatter in custom agents when a session starts or resumes. | `false` |
| `setting(chat.copilot.memory.local.enabled)` _(Experimental)_<br/>Store repository memories in [`.github/copilot-memories.jsonl`](/docs/agents/run/memory.md#store-copilot-memory-in-the-repository-experimental) instead of the cloud. Requires a {% data variables.product.prodname_github %}-hosted repository. User-scoped memories aren't supported. Cloud-memory policies don't apply, although organization policy disables this setting when **Editor preview features** is turned off. The file can be committed. Changing this setting restarts the runtime after active turns finish. | `false` |
| `setting(chat.agentHost.claudeAgent.enabled)`<br/>Make the Claude provider available to the [Agent Host](/docs/agents/concepts/agent-host.md), unless [enterprise-managed settings disable it](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability). Restart the Agent Host process for the change to take effect. | `true` |
| `setting(chat.agentHost.codexAgent.enabled)`<br/>Make the Codex provider available to the [Agent Host](/docs/agents/concepts/agent-host.md), unless [enterprise-managed settings disable it](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability). Enabling takes effect without a restart. Disabling takes effect after the next Agent Host restart. | `true` |
| `setting(chat.agentHost.computerUse.enabled)` `feature(computer-use)`<br/>Offer [{% data variables.copilot.computer_use %}](/docs/agents/run/tools.md#control-desktop-applications) in local {% data variables.product.prodname_copilot_short %} sessions on macOS and Windows to interact with desktop applications. The plugin downloads on first use and requires activation and application approvals. Restart {% data variables.product.prodname_vscode_shortname %} after changing this setting. | `false` |
| `setting(chat.copilot.localModel.enabled)` `feature(on-device-models)`<br/>Offer [on-device models](/docs/agent-customization/model-providers.md#use-on-device-models) to download and run on this device with llama.cpp. Changes restart the local Copilot runtime after active turns finish. | `false` |
| `setting(chat.copilot.localModel.useInAuto)` `feature(on-device-models)`<br/>Enable Auto to route turns to the active on-device model, with cloud fallback. Changes take effect immediately. | `false` |
| `setting(chat.copilot.localModel.llamaServerPath)` `feature(on-device-models)`<br/>Specify the absolute path to a user-installed `llama-server` executable. {% data variables.product.prodname_vscode_shortname %} doesn't install llama.cpp. | `""` |
| `setting(chat.copilot.modelRouter.enabled)` `feature(model-routers)`<br/>Offer [model routers](/docs/agent-customization/automatic-model-selection.md#use-model-routers) from `~/.agents/model-routers/` in {% data variables.product.prodname_copilot_short %} sessions on desktop, share them with directly connected remote agent hosts, and show the **Model Routers** tab in the Language Models editor. | `false` |
| `setting(chat.copilot.modelRouter.decisionModel)` `feature(model-routers)`<br/>Specify the {% data variables.product.prodname_copilot_short %} decision model ID used to pick a [model router](/docs/agent-customization/automatic-model-selection.md#use-model-routers) route for each turn. Requires `setting(chat.copilot.modelRouter.enabled)`. Leave empty to use the default decision model. | `"gpt-6-luna-decisions"` |
| `setting(chat.copilot.securityReview.secretDetection.enabled)` _(Preview)_<br/>Run {% data variables.product.prodname_github %}'s secret detection model during [`/security-review`](/docs/agents/run/review-code-edits.md#detect-secrets-with-security-review-preview) in {% data variables.product.prodname_copilot_short %} harness sessions to detect unstructured credentials such as passwords. Requires organization preview features and consumes AI credits under the Secret Protection AI Credit SKU. | `false` |
| `setting(chat.copilot.programmaticToolCalling.enabled)` _(Experimental)_<br/>Enable [programmatic tool calling](/docs/agents/run/tools.md#chain-tool-calls-with-programmatic-tool-calling-experimental) in new and resumed {% data variables.product.prodname_copilot_short %} harness sessions so the agent can use `run_program` to chain tool calls in a restricted local JavaScript environment and return only the final result. Every tool call still follows your normal permissions, hooks, and sandbox settings. | `false` |
| `setting(chat.agentHost.devContainer.enabled)`<br/>Show **Use Dev Container** for eligible local folders and folders on SSH, Tunnel, or WSL hosts, and [run sessions in the project's Dev Container](/docs/agents/run/dev-containers.md). | `true` |
| `setting(chat.agentHost.devContainer.appleContainer.enabled)` _(Experimental)_<br/>Enable new Dev Containers in the {% data variables.copilot.agents_window %} to use [Apple container](/docs/agents/run/dev-containers.md#choose-a-container-engine-experimental) on macOS 26 or later with Apple silicon, and expose **Agents: Install Apple Container** in the Command Palette. When off, new containers don't use Apple container, while existing Apple containers keep working. | `false` |
| `setting(chat.agentHost.devContainer.containerEngine)` _(Experimental)_<br/>Choose `docker`, `wslc` (Windows hosts), `appleContainer` (macOS 26 with Apple silicon, requires `setting(chat.agentHost.devContainer.appleContainer.enabled)`), or `ask` for [new Dev Containers](/docs/agents/run/dev-containers.md#choose-a-container-engine-experimental). With `ask`, interactive creation prompts when more than one enabled engine is available. If the selected engine is unavailable, another available enabled engine is used, Docker first. Existing containers keep their engine. | `"docker"` |
| `setting(chat.agentHost.devContainer.credentialForwarding.enabled)` _(Experimental)_<br/>[Copy your Git configuration and forward your Git credentials, SSH agent, and GPG agent](/docs/agents/run/dev-containers.md#git-configuration-and-credentials) to unsandboxed Dev Container sessions in the {% data variables.copilot.agents_window %}. Sandboxed sessions receive only your Git user name and email. Turning this off closes active forwarded connections immediately. Turning it on applies the next time a Dev Container connects. | `true` |
| `setting(chat.agentHost.devContainer.discovery.enabled)` _(Experimental)_<br/>[Discover running folder Dev Containers](/docs/agents/run/dev-containers.md#continue-chats-from-dev-container-editor-windows) on this computer and connected SSH, Tunnel, or WSL hosts in Remote Environments and auto-connect trusted folders so their chats appear in the {% data variables.copilot.agents_window %}. Never starts stopped containers. Requires `setting(chat.agentHost.devContainer.enabled)` and `setting(chat.remoteAgentHostsEnabled)`. | `false` |
| `setting(chat.agentHost.devContainer.environments.enabled)` _(Experimental)_<br/>[Create standalone Dev Containers](/docs/agents/run/dev-containers.md#create-a-container-without-a-project-experimental) from Remote Environments on this computer or connected SSH, Tunnel, or WSL hosts with Docker, WSL containers (Windows hosts), or Apple container (macOS hosts). Requires `setting(chat.agentHost.devContainer.enabled)` and `setting(chat.remoteAgentHostsEnabled)`. | `false` |
| `setting(chat.agentHost.devContainer.handoff.enabled)` _(Experimental)_<br/>Let agents [create a Dev Container and continue a task in a new session inside it](/docs/agents/run/dev-containers.md#ask-the-agent-to-continue-in-a-new-container-experimental). Requires `setting(chat.agentHost.devContainer.environments.enabled)` and also provides the remote session tools. | `false` |
| `setting(chat.agentHost.devContainer.stateVolume.enabled)` `feature(dev-container-state-volume)`<br/>[Preserve user and agent state across Dev Container rebuilds](/docs/devcontainers/create-dev-container.md#preserve-chat-sessions-across-rebuilds) in the {% data variables.copilot.agents_window %} with a per-container volume. Applies to newly created containers, not existing ones. | `false` |
| `setting(chat.agentHost.cloudSandbox.autoConnectOnOpen)` `feature(cloud-sessions)`<br/>Connect to or wake a cloud environment when opening or restoring its chat in the {% data variables.copilot.agents_window %}. Turn off to wait until you start composing or explicitly connect. | `true` |
| `setting(chat.agentHost.cloudSandbox.portForwarding.enabled)` _(Preview)_<br/>Show the **Ports** panel in the {% data variables.copilot.agents_window %} and the **Agent Ports** panel in the editor window to [forward ports from a cloud session](/docs/agents/run/cloud-sandbox-sessions.md#forward-ports-from-a-cloud-session-preview) to private URLs. Requires port forwarding to be enabled for your {% data variables.product.prodname_github %} account. | `false` |
| `setting(sessions.sessionDesktop.enabled)` _(Preview)_<br/>Show **Desktop** to [preview and interact with the desktop](/docs/agents/run/cloud-sandbox-sessions.md#use-computer-use-and-preview-the-desktop-preview) of a supported session in the desktop {% data variables.product.prodname_vscode_shortname %} app. For cloud sessions, also requires `setting(chat.agentHost.cloudSandbox.portForwarding.enabled)`. | `false` |
| `setting(chat.agentHost.openOnWebAndMobile.enabled)` `feature(continue-on-web-and-mobile)`<br/>Offer [Continue on Web and Mobile](/docs/agents/run/sessions/manage-sessions.md#continue-a-session-on-the-web-or-mobile) actions in the session's context and **More Actions** menus and in the toolbar of its last completed response. Supports cloud sessions, sessions on computers shared as {% data variables.copilot.github_environments %}, eligible local sessions, and dev tunnel sessions (web only). | `false` |
| `setting(chat.agentHost.agentOrchestrationLimits)` _(Experimental)_<br/>Control [per-session creation and messaging limits](/docs/agents/run/tools.md#coordinate-work-across-sessions) over a sliding one-hour window and recursive session creation depth. Set to `off` to remove the limits without changing confirmation or validation requirements. | `"on"` |
| `setting(chat.remoteAgentHostsEnabled)` _(Experimental)_<br/>Turn off to prevent this client from connecting to [remote machines for agent sessions](/docs/agents/run/remote-agent-sessions.md) or [cloud sessions](/docs/agents/run/cloud-sandbox-sessions.md). | `true` |
| `setting(chat.remoteSessions.tools.enabled)` _(Experimental)_<br/>Provide built-in tools for agents to discover connected remote machines, create and inspect remote sessions, and send messages between sessions. Requires `setting(chat.remoteAgentHostsEnabled)`. Turning this off doesn't disconnect machines or stop remote sessions that are already running. | `false` |
| `setting(chat.agentHost.shellTool.initScript.enabled)` `feature(agent-host-shell-initialization)`<br/>Load `~/.bashrc` on macOS and Linux or your PowerShell profiles on Windows before each SDK shell command in local Copilot harness sessions. With [Python Environments](/docs/python/environments.md#terminal-settings) installed and `setting(python-envs.terminal.autoActivationType)` set to `shellStartup`, also activate the selected workspace environment. This does not apply to remote sessions or the Agent Host custom terminal tool. | `false` |
| `setting(chat.editor.codex.preferAgentHost)`<br/>Use the Codex harness integration for sessions opened from the {% data variables.copilot.chat_view %} instead of the OpenAI extension. Only one Codex implementation appears per window. Requires `setting(chat.agentHost.codexAgent.enabled)` and prompts for a restart when changed. | `true` |

### {% data variables.copilot.agent_merge_caps %}

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.agentMerge.enabled)` _(Experimental)_<br/>Enable [{% data variables.copilot.agent_merge %}](/docs/agents/run/agents-window.md#finish-a-pull-request-with-agent-merge) and its commands. {% data variables.copilot.agent_merge_caps %} monitors a session's pull request and can ask the agent to address selected blockers. Paused while `setting(chat.artifactIntegrations.enabled)` is enabled (saved choices are preserved). | `false` (Stable), `true` (Insiders) |
| `setting(chat.agentMerge.addressReviews)` _(Experimental)_<br/>Address unresolved review threads, changes-requested reviews, and new pull request comments from repository maintainers or the Copilot pull request reviewer. | `true` |
| `setting(chat.agentMerge.fixCI)` _(Experimental)_<br/>Ask the agent to fix failed required CI checks. | `true` |
| `setting(chat.agentMerge.resolveConflicts)` _(Experimental)_<br/>Ask the agent to update branches that are behind and resolve merge conflicts. | `true` |
| `setting(chat.agentMerge.mergePullRequest)` _(Experimental)_<br/>Control whether {% data variables.copilot.agent_merge %} merges or enqueues the pull request when it is ready. `always` merges after any selected maintenance work, `ifUnchanged` merges only until an agent repair turn changes the pull request, and `never` turns off automatic merging. | `"never"` |
| `setting(chat.agentMerge.mergeMethod)` _(Experimental)_<br/>Select the merge method. `auto` uses the first repository-compatible method in this order: squash, merge commit, or rebase. You can also require `squash`, `merge`, or `rebase`. | `"auto"` |
| `setting(chat.agentMerge.replyAttribution)` _(Experimental)_<br/>Include an automated-reply attribution in review-thread replies posted by {% data variables.copilot.agent_merge %}. | `true` |

## Inline chat settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(inlineChat.defaultModel)`<br/>Configure the default language model for editor inline chat. The model you select persists during the session, but resets to this configured default after {% data variables.product.prodname_vscode_shortname %} reloads. | N/A |
| `setting(inlineChat.askInChat)`<br/>When a file belongs to an active chat editing session, use "Ask in Chat" in the {% data variables.copilot.chat_view %} instead of opening regular inline chat when you press `kb(inlineChat.start)`. When disabled, always opens regular inline chat. | `true` |
| `setting(editor.inlineSuggest.syntaxHighlightingEnabled)`<br/>Show syntax highlighting for inline suggestions. | `true` |
| `setting(inlineChat.affordance)` _(Experimental)_<br/>Show a visual hint when you select text to help start inline chat. `off`: no hint, `editor`: shows at cursor position with lightbulb. | `"off"` |

## Code review settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(github.copilot.chat.reviewSelection.enabled)`<br/>Enable code review with AI for an editor text selection. | `true` |
| `setting(github.copilot.chat.reviewSelection.instructions)`<br/>Custom instructions that are added to requests for reviewing the current editor selection with AI. | `[]` |

## Source control settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(git.addAICoAuthor)`<br/>Append a `Co-authored-by:` Git trailer to commit messages for AI-generated changes. Options: `off` (no trailer), `chatAndAgent` (trailer for Copilot Chat or agent mode changes), `all` (trailer for all AI-generated code, including inline completions). See [AI co-author attribution](/docs/sourcecontrol/staging-commits.md#ai-co-author-attribution). | `"off"` |

## Customization migration settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.customizations.migration.enabled)` _(Experimental)_<br/>Show migration actions, hints, compatibility badges, and compatibility details for customizations that the selected harness can't use in their current location or format. | `true` |

Learn how to [migrate agent customizations](/docs/agent-customization/migrate-customizations.md).

## Custom instructions settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.instructionsFilesLocations)`<br/>Additional instruction locations discovered by the editor and forwarded to Agent Host harnesses. Supported, but not recommended for Copilot workflows because other clients do not inherit this setting. Prefer [native harness locations](/docs/agent-customization/migrate-customizations.md#move-customizations-from-configured-locations). | `{ ".github/instructions": true, ".claude/rules": true, "~/.copilot/instructions": true, "~/.claude/rules": true }` |
| `setting(chat.includeApplyingInstructions)`<br/>Automatically add instruction files with a matching `applyTo` pattern to Local chat requests. | `true` |
| `setting(chat.includeReferencedInstructions)`<br/>Automatically add instruction files referenced via Markdown links to Local chat requests. | `false` |
| `setting(github.copilot.chat.codeGeneration.useInstructionFiles)`<br/>Automatically add custom instructions from `.github/copilot-instructions.md` to Local chat requests. | `true` |
| `setting(github.copilot.chat.commitMessageGeneration.instructions)` _(Experimental)_<br/>Custom instructions for generating commit messages with AI. | `[]` |
| `setting(github.copilot.chat.pullRequestDescriptionGeneration.instructions)` _(Experimental)_<br/>Custom instructions for generating pull request titles and descriptions with AI. | `[]` |
| `setting(github.copilot.chat.organizationInstructions.enabled)`<br/>Control the Local organization instruction provider. See [organization instruction availability](/docs/agents/reference/custom-instructions-reference.md#organization-instructions). | `true` |
| `setting(chat.useCustomizationsInParentRepositories)`<br/>Enable discovery of agent customizations (instructions, prompts, agents, skills, hooks) in [parent repository folders](/docs/agent-customization/overview.md#use-customizations-in-a-monorepo) for Local sessions. Useful for monorepo setups where you open a subfolder rather than the repository root. | `false` |
| `setting(chat.useHooks)` `feature(agent-hooks)`<br/>Control [hook execution](/docs/agent-customization/hooks.md#control-which-hooks-run) for Local and Copilot sessions. Copilot uses User settings or policy to control repository and custom-agent hooks, not workspace settings. User hooks, policy hooks, and hooks loaded directly from plugin folders still run when this is off. Does not configure Claude or Codex hook execution. | `true` |
| `setting(chat.hooks.showWarnings)` _(Preview)_<br/>Show Copilot hook execution errors and warnings in chat. Turning this off does not disable hooks or hide blocked-prompt errors. | `true` in Insiders; `false` in Stable |
| `setting(chat.hookFilesLocations)` `feature(agent-hooks)`<br/>Configure additional Local hook file locations. Specify folders containing `*.json` files or individual `.json` files, using relative or tilde paths. For Copilot, [migrate to a supported hook source](/docs/agent-customization/migrate-customizations.md#find-every-hook-source) instead. | `{}` |
| `setting(chat.useClaudeHooks)` `feature(agent-hooks)`<br/>Enable the Local harness to parse hooks from Claude configuration files. The Local harness ignores Claude matcher values. | `false` |
| `setting(chat.useAgentsMdFile)` <br/>Automatically attach instructions from workspace-root `AGENTS.md` files to chat requests in Local harness sessions only. Does not control [{% data variables.product.prodname_copilot_short %} instruction discovery](/docs/agents/reference/custom-instructions-reference.md#nested-project-instructions) or discovery in other harnesses. | `true` |
| `setting(chat.useClaudeMdFile)`<br/>Enable or disable using `CLAUDE.md` files as always-on custom instructions in Local sessions. | `true` |
| `setting(chat.useNestedAgentsMdFiles)` `feature(nested-agents-md-files)`<br/>List `AGENTS.md` files in workspace subfolders for on-demand loading in Local harness sessions `feature(local-harness)`. Requires `setting(chat.useAgentsMdFile)` to be enabled. Does not affect other harnesses. | `false` |

## Reusable prompt files settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.promptFilesLocations)` _(Deprecated)_<br/>Configure prompt file locations for the Local harness `feature(local-harness)`. Use [prompt file migration](/docs/agent-customization/migrate-customizations.md#convert-prompt-files-to-skills) to convert prompts to skills. | `{ ".github/prompts": true }` |
| `setting(chat.promptFilesRecommendations)` <br/>Enable or disable prompt file recommendations when opening a new chat session. List of key-value pairs of prompt file name and boolean or when clause. | `[]` |

## Custom agents settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.agentFilesLocations)`<br/>Additional custom agent locations discovered by the editor and forwarded to Agent Host harnesses. Supported, but not recommended for Copilot workflows because other clients do not inherit this setting. Prefer [native harness locations](/docs/agent-customization/migrate-customizations.md#move-customizations-from-configured-locations). | `{ ".github/agents": true, ".claude/agents": true, "~/.copilot/agents": true }` |
| `setting(github.copilot.chat.cli.customAgents.enabled)` <br/>Enable using custom agents in Copilot harness sessions. | `false` |
| `setting(github.copilot.chat.organizationCustomAgents.enabled)` <br/>Enable discovery of custom agents defined at the GitHub organization level. | `true` |

## Agent skills settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.useAgentSkills)` <br/>Enable support for [agent skills](/docs/agent-customization/agent-skills.md) in {% data variables.product.prodname_vscode_shortname %}. | `true` |
| `setting(chat.agentSkillsLocations)`<br/>Deprecated. Additional skill locations discovered by the editor and forwarded to Agent Host harnesses. Other clients do not inherit this setting. Move existing skills to [native harness locations](/docs/agent-customization/migrate-customizations.md#move-customizations-from-configured-locations). | `{ ".agents/skills": true, ".github/skills": true, ".claude/skills": true, "~/.agents/skills": true, "~/.copilot/skills": true, "~/.claude/skills": true }` |
| `setting(github.copilot.chat.skillTool.enabled)` _(Experimental)_<br/>Enable the dedicated skill tool for invoking [agent skills](/docs/agent-customization/agent-skills.md). Required to run skills with [`context: fork`](/docs/agents/reference/agent-skills-reference.md#run-a-skill-in-a-forked-context) in a separate subagent context. | `false` |

## Observability settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(github.copilot.chat.otel.enabled)` <br/>Enable [OpenTelemetry](/docs/agents/guides/monitoring-agents.md) emission for Copilot Chat agent interactions. | `false` |
| `setting(github.copilot.chat.otel.exporterType)` <br/>OTel exporter type: `otlp-http`, `otlp-grpc`, `console`, or `file`. | `"otlp-http"` |
| `setting(github.copilot.chat.otel.otlpEndpoint)` <br/>OTLP collector endpoint URL. | `"http://localhost:4318"` |
| `setting(github.copilot.chat.otel.outfile)` <br/>File path for JSON-lines output when using the `file` exporter type. | `""` |
| `setting(github.copilot.chat.otel.captureContent)` <br/>Capture full prompt and response content in OTel spans. May include sensitive information. | `false` |
| `setting(github.copilot.chat.otel.captureIdentity)` <br/>Capture the authenticated account name, operating system username, and machine hostname in OTel data for legacy Local harness sessions `feature(local-harness)`. This is independent of content capture and may include sensitive information. `null` leaves identity capture off by default. | `null` |

## Customization marketplace settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.customizations.marketplace.enabled)` _(Preview)_<br/>Show the unified [**Browse** page](/docs/agent-customization/overview.md#discover-and-install-existing-customizations-preview) when a marketplace source is available. When disabled, discovery remains in the existing customization management pages. | `true` |
| `setting(chat.customizations.copilotConnectors.enabled)` `feature(copilot-connectors)`<br/>Control [{% data variables.product.prodname_copilot_short %} connectors](/docs/agent-customization/copilot-connectors.md) in the unified marketplace and the availability of connected connector MCP servers in {% data variables.product.prodname_copilot_short %} agent sessions. | `true` |

Organization policy forces both settings off when **Editor preview features** is disabled. See [organization and enterprise settings](/docs/enterprise/manage-ai-settings.md#github-organization-and-enterprise-settings).

## Agent plugins settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(chat.plugins.enabled)`<br/>Enable or disable support for [agent plugins](/docs/agent-customization/agent-plugins.md). | `false` |
| `setting(chat.plugins.marketplaces)` _(Experimental)_<br/>Configure additional plugin marketplace Git repositories for discovering agent plugins. | `["github/copilot-plugins", "github/awesome-copilot"]` |
| `setting(chat.plugins.enabledPlugins)`<br/>Plugin IDs to enable or disable. When [centrally managed through enterprise policy](/docs/enterprise/manage-ai-settings.md#manage-agent-plugins-and-marketplaces), `true` force-enables a plugin, `false` force-disables it, and omitted plugins remain under normal user enablement. | `{}` |
| `setting(chat.pluginLocations)` _(Experimental)_<br/>Register locally cloned or downloaded agent plugins by mapping directory paths to an enabled or disabled state. | `{}` |

## Debugging settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(github.copilot.chat.agentDebugLog.fileLogging.enabled)` _(Experimental)_<br/>Enable file logging for [agent debug logs](/docs/agents/agent-troubleshooting/chat-debug-view.md) in extension host chat sessions. This setting writes debug events to disk for the Agent Debug Logs panel and the [`/troubleshoot`](/docs/agents/agent-troubleshooting/chat-debug-view.md) slash command. Reload the window after changing this setting. | `false` |
| `setting(chat.agentHost.agentDebugLog.enabled)` _(Experimental)_<br/>Enable agent debug logging for Agent Host sessions and show their debug events in the Agent Debug Logs panel. Only sessions that run while this setting is enabled are captured. | `false` |
| `setting(github.copilot.chat.copilotDebugCommand.enabled)` _(Preview)_<br/>Enables the `copilot-debug` terminal command. | `true` |

## Testing settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(github.copilot.chat.setupTests.enabled)` _(Experimental)_<br/>Enables the experimental `/setupTests` intent and prompting in `/tests` generation. | `true` |

## Notebook settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(notebook.experimental.generate)` _(Experimental)_<br/>Enable the **Generate** action to create code cells with notebook inline chat. | `true` |
| `setting(github.copilot.chat.notebook.followCellExecution.enabled)` _(Experimental)_<br/>Show the currently executing cell in the editor. | `false` |

## Voice and dictation settings

Learn how to [use Voice Mode and built-in dictation](/docs/configure/accessibility/voice.md).

| Setting and Description | Default |
|------------------------|---------------|
| `setting(agents.voice.enabled)` `feature(voice-mode)`<br/>Controls whether Voice Mode is available for spoken conversations with an agent. | `false` |
| `setting(agents.voice.useBYOKVoiceModel)` `feature(voice-mode)`<br/>Selects an OpenAI Live model for [Voice Mode with your own API key](/docs/configure/accessibility/voice.md#use-your-own-openai-key). Leave empty to use hosted Voice Mode. | `""` |
| `setting(agents.voice.sessionAwareness)` `feature(voice-mode)`<br/>Shares a limited session briefing with OpenAI BYOK Voice Mode so it can answer [session-status questions](/docs/configure/accessibility/voice.md#ask-about-your-sessions-experimental). Changes take effect when Voice Mode reconnects. | `true` |
| `setting(agents.voice.showButton)` `feature(voice-mode)`<br/>Controls whether the **Voice Mode** button appears in the chat input. The keyboard shortcut remains available when the button is hidden. | `true` |
| `setting(agents.voice.speakResponses)` `feature(voice-mode)`<br/>Controls whether the agent reads responses aloud. Enable `setting(agents.voice.showTranscript)` to read responses as text when spoken responses are off. | `true` |
| `setting(agents.voice.agentProgress)` `feature(voice-mode)`<br/>Controls whether the agent speaks brief progress updates while it works. | `true` |
| `setting(agents.voice.voice)` `feature(voice-mode)`<br/>Selects the voice that reads agent responses aloud. | `"birch_neutral"` |
| `setting(agents.voice.language)` `feature(built-in-dictation)`<br/>Selects the language for speech recognition, dictation, and spoken responses. Use `auto` to use the configured display language when supported, or the system or browser locale otherwise. Spoken responses fall back to English when native voice output isn't supported. Language changes take effect immediately. | `"auto"` |
| `setting(agents.voice.showTranscript)` `feature(voice-mode)`<br/>Shows the Voice Mode transcript in the chat input while Voice Mode is active. | `false` |
| `setting(agents.voice.liveTranscript)` `feature(voice-mode)`<br/>Shows speech word by word while you are speaking. Requires `setting(agents.voice.showTranscript)`. | `false` |
| `setting(agents.voice.handsFree)` `feature(voice-mode)`<br/>Starts listening again after the agent finishes speaking for a hands-free conversation. | `true` |
| `setting(agents.voice.turn.silenceMs)` `feature(voice-mode)`<br/>Sets the trailing silence, in milliseconds, before Voice Mode ends and sends a turn. Set to `-1` to turn off silence-based turn ending. | `800` |
| `setting(agents.voice.turn.stopPhrases)` `feature(voice-mode)`<br/>Lists phrases that end and send a turn when spoken at the end of an utterance. | `["send it"]` |
| `setting(dictation.enabled)` `feature(built-in-dictation)`<br/>Controls whether built-in dictation is available in chat, the {% data variables.copilot.agents_window %}, editors, and terminals. | `true` |
| `setting(dictation.model)` `feature(built-in-dictation)`<br/>Selects the speech recognition model for dictation. | `"nemotron-3.5-asr-streaming-0.6b"` |
| `setting(dictation.showTranscript)` `feature(built-in-dictation)`<br/>Shows interim transcription while you speak. Final text is still inserted when this setting is off. | `true` |
| `setting(dictation.experimental.llmCleanup)` `feature(built-in-dictation)`<br/>Uses a language model to improve punctuation, capitalization, paragraphs, lists, and number formatting in the final transcript. | `true` |

## Accessibility settings

| Setting and Description | Default |
|------------------------|---------------|
| `setting(accessibility.signals.chatRequestSent)`<br/>Plays a signal - sound (audio cue) and/or announcement (alert) - when a chat request is made. | `{ "sound": "auto", "announcement": "auto" }` |
| `setting(accessibility.signals.chatResponseReceived)`<br/>Plays a sound / audio cue when the response has been received. | `{ "sound": "auto" }` |
| `setting(accessibility.signals.chatEditModifiedFile)`<br/>Plays a sound / audio cue when the file has been modified by chat edits. | `{ "sound": "auto" }` |
| `setting(accessibility.signals.chatUserActionRequired)`<br/>Plays a sound / audio cue when the user needs to take an action in chat. | `{ "sound": "auto", "announcement": "auto" }` |
| `setting(accessibility.signals.confetti)`<br/>Plays a joyful sound when chat feedback or marking a session as done displays confetti. | `{ "sound": "auto" }` |
| `setting(accessibility.signals.lineHasInlineSuggestion)`<br/>Plays a sound / audio cue when the cursor is on a line that has an inline suggestion. | `{ "sound": "auto" }` |
| `setting(accessibility.signals.nextEditSuggestion)`<br/>Plays a sound / audio cue when a next edit suggestion is available. | `{ "sound": "auto", "announcement": "auto" }` |
| `setting(accessibility.verboseChatProgressUpdates)`<br/>Provide verbose updates about chat activity. | `true` |
| `setting(accessibility.verbosity.inlineChat)`<br/>Provide information about how to access the inline editor chat accessibility help menu and alert with hints that describe how to use the feature when the input is focused. | `true` |
| `setting(accessibility.verbosity.inlineCompletions)`<br/>Provide information about how to access the inline suggestions hover and Accessible View. | `true` |
| `setting(accessibility.verbosity.panelChat)`<br/>Provide information about how to access the chat help menu when the chat input is focused. | `true` |
| `setting(accessibility.verbosity.newSessionWelcome)`<br/>Announce the welcome heading when a new-session composer appears in the {% data variables.copilot.agents_window %}. | `true` |
| `setting(accessibility.voice.keywordActivation)`<br/>Controls whether the keyword phrase 'Hey Code' is recognized to start a voice chat session. | `"off"` |
| `setting(accessibility.voice.autoSynthesize)`<br/>Controls whether a textual response should automatically be read out aloud when speech was used as input. | `"off"` |
| `setting(accessibility.voice.speechTimeout)`<br/>Stops terminal dictation after the specified number of milliseconds of silence. Set to `0` to keep listening. | `0` |

## Related resources

* [Get a quick overview of the AI features in {% data variables.product.prodname_vscode_shortname %}](/docs/agents/reference/ai-features-cheat-sheet.md)
