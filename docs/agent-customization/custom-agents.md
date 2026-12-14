---
ContentId: 276ecd8f-2a76-467e-bf82-846d49c13ab5
DateApproved: 12/15/2026
MetaDescription: Reuse, create, and manage custom agents in {% data variables.product.prodname_vscode_shortname %} for specialized development roles and workflows.
Keywords:
- custom agents
- chat modes
- agent personas
- handoffs
- subagents
- copilot
- ai
- customize
- code review
---
# Custom agents in {% data variables.product.prodname_vscode_shortname %}

Custom agents combine instructions, tools, and an optional language model into a reusable configuration for a specific role, such as planning or code review. Switch to a custom agent instead of repeating the same instructions and selecting tools for every conversation.

Start with one recurring task where the default agent needs more specific guidance. This article walks through creating a code review agent, checking its results, and refining it before sharing it with your team. For file locations, syntax, and harness-specific options, see the [Custom agent file reference](/docs/agents/reference/custom-agent-file-reference.md).

## When to use a custom agent

Create a custom agent when a recurring role needs its own instructions, tools, or output format. For example:

* Review code against your team's criteria with reading and search tools.
* Investigate how a feature works and return findings with file references.
* Produce implementation plans that follow your team's required structure.

You don't need a custom agent for every task. Use the [built-in planning workflow](/docs/agents/run/planning.md) if it already meets your needs. Put project-wide conventions in [custom instructions](/docs/agent-customization/custom-instructions.md), and put one-time requirements in your prompt. For reusable workflows with supporting scripts or resources, consider an [agent skill](/docs/agent-customization/agent-skills.md).

See the [customization building blocks](/docs/agents/concepts/customization.md#customization-building-blocks) if you're unsure which option fits.

## Reuse an agent from a plugin

Before creating a custom agent, [browse customization marketplaces](/docs/agent-customization/overview.md#discover-and-install-existing-customizations-preview) for a plugin that includes the role you need.

1. Select a plugin and review its included agents, instructions, tools, and setup requirements. Confirm that it supports your intended harness.
1. [Install the plugin](/docs/agent-customization/agent-plugins.md#install-a-plugin-from-a-marketplace) and complete its setup.
1. [Select the agent in chat](#use-a-custom-agent) if it supports user invocation, or use it as a [subagent](/docs/agents/run/subagents.md#run-a-custom-agent-as-a-subagent) as intended by the publisher.
1. Try a representative task and review the agent's response and tool calls before relying on it.

Manage the installation through the [Plugins section](/docs/agent-customization/agent-plugins.md#view-installed-plugins). Create your own agent when you need a role or configuration that the available plugins don't provide.

## Create a custom agent

> [!TIP]
> Before creating an agent, check whether a plugin already provides one for your task. [Browse and install plugins from a marketplace](/docs/agent-customization/agent-plugins.md#install-a-plugin-from-a-marketplace). Review the plugin's included agents and harness compatibility before installing it.

The following steps use the **{% data variables.product.prodname_copilot_short %}** harness and create a workspace agent that you can share through source control. Other harnesses have different file formats and tool rules. See [harness compatibility](/docs/agents/reference/custom-agent-file-reference.md#harness-compatibility) before reusing the file with another harness.

1. Open your project folder and select the **{% data variables.product.prodname_copilot_short %}** harness in chat.

1. Run **Chat: Open Customizations** from the Command Palette (`kb(workbench.action.showCommands)`) to open the [Agent Customizations editor](/docs/agent-customization/overview.md#agent-customizations-editor) and then select the **Agents** tab.

1. Select **New Agent** (plus icon) next to **Workspace**.

    ![Screenshot showing the Agent Customizations editor and the dropdown to create a new custom agent.](images/customization/create-custom-agent-2.png)

1. Choose the workspace location and enter `reviewer` as the file name.

1. Replace the generated file contents with the following example. Adapt the review criteria to problems your team repeatedly encounters.

    ```markdown
    ---
    name: Reviewer
    description: Review code for incorrect behavior and missing tests without editing files
    tools: ['read', 'search']
    ---
    Review the code supplied in the request. Read related code and tests
    when needed to check the behavior.

    Focus on:
    * Incorrect behavior and unhandled errors.
    * Missing tests for important behavior and error cases.

    Report only actionable findings. For each finding, include the file
    and line, the problem, its impact, and a suggested fix or test.
    If you find no issues, say so and note anything you couldn't verify.

    Do not edit files or run terminal commands.
    ```

1. Save the file, then [verify the agent](#verify-your-custom-agent) before adding more configuration.

The YAML header names the agent and selects reading and search tools. The Markdown body defines the review criteria and expected output. No model preference, handoff, or subagent configuration is needed for this example.

If you prefer to create the file directly, save it as `.github/agents/reviewer.agent.md`, creating the folders if needed. You can also run **Chat: New Custom Agent** or ask an agent to generate a starter file. Review generated instructions and tool choices before using them.

## Verify your custom agent

Check both whether the agent is available and whether it produces the result you need:

1. Open **Agents** in the Agent Customizations editor and confirm that **Reviewer** is listed without file errors.
1. Start a new chat with the same harness and repository folder. Select **Reviewer** from the **Agent** dropdown.
1. Use **Add Context** to attach a small source file and its tests. Choose code you understand so you can check the findings. Send a request without repeating the agent's instructions:

    ```prompt-reviewer
    Review these files.
    ```

1. Check that the response focuses on behavior and missing tests, cites relevant file locations, and explains each finding's impact. Verify the findings against the code, not just the requested output format.
1. Review the tool activity and workspace changes. For this reviewer, expect reading and search activity, not file edits or terminal commands. It should not claim to have run tests.

If the result isn't useful, clarify one instruction and repeat the same task in a new chat. Keep the harness, model, input files, and available tools consistent when comparing results. See [Troubleshoot custom agents](#troubleshoot-custom-agents) if the agent is missing or uses unexpected capabilities.

## Write effective agent instructions

Give the agent concrete decisions to make and a useful result to return, rather than only naming a persona.

* **Keep the role focused.** Define the task, the input it needs, and when it should stop. For example, replace 'Be an expert reviewer' with 'Review the supplied code for error-handling defects and missing tests. Report findings without editing files.'
* **Specify the output.** Ask for actionable findings with file and line references, not general feedback. For a planning agent, request implementation steps, affected files, tests to update, and decisions that need confirmation before coding.
* **Keep shared rules in project instructions.** Don't duplicate your repository's coding conventions in every agent. Use the agent body for role-specific guidance.
* **Match tools to the task.** A reviewer that only reads code doesn't need editing, terminal, or delegation tools. Use [editor completions](/docs/agents/reference/custom-agent-file-reference.md#edit-a-custom-agent-file) to select tools supported by your harness.
* **Refine from observed results.** Add a rule when it addresses a recurring failure, then repeat a representative task to check its effect.

Instructions guide the model. They don't guarantee compliance. A 'do not edit' instruction alone is not a permission boundary. Configure the tools the role needs and check their actual use. Tool restrictions differ by harness, so review [harness compatibility](/docs/agents/reference/custom-agent-file-reference.md#harness-compatibility) before sharing an agent across harnesses.

For more examples to adapt and verify, see the community-contributed [Awesome Copilot agents](https://github.com/github/awesome-copilot/blob/main/docs/README.agents.md).

## Use a custom agent

Select the intended harness from the **Session Target** control, then choose your custom agent from the **Agent** dropdown. Enter a request for its role and review the response and tool calls. The custom agent remains selected until you switch agents. Switch back to a general-purpose agent when you're ready for a different task, such as implementing a review finding.

In **Local** `feature(local-harness)` and **{% data variables.product.prodname_copilot_short %}** sessions, selecting an agent applies its preferred model and supported reasoning effort. You can choose a different model unless the agent uses `model-policy: required`, which limits your choices to its configured models. See [Model preferences](/docs/agents/reference/custom-agent-file-reference.md#model-preferences).

In the {% data variables.product.prodname_copilot_short %} harness, the agent's instructions are added to your custom instructions and take precedence if they conflict. Keep the guidance consistent rather than relying on conflicting rules. For details, see the [agent file reference](/docs/agents/reference/custom-agent-file-reference.md#body).

Another agent can also invoke a custom agent as a [subagent](/docs/agents/run/subagents.md#run-a-custom-agent-as-a-subagent). Delegation is optional. You don't need it to use the reviewer yourself.

## Manage and share custom agents

Use the Agent Customizations editor to find and edit your agents. You can open it with **Chat: Open Customizations**, from **Customizations** in the {% data variables.copilot.agents_window %}, or from **Configure Custom Agents** in the agent dropdown. Hover over an agent to check its source location.

* **Share with your repository.** Review and commit the workspace agent file after verifying its behavior. Teammates who use a compatible harness can select it from the agent dropdown.
* **Reuse across your projects.** Select **New Agent** next to **User** in the editor. Store the file in a [user location supported by your harness](/docs/agents/reference/custom-agent-file-reference.md#custom-agent-file-locations).
* **Share across an organization.** Use [organization-level custom agents](/docs/agents/reference/custom-agent-file-reference.md#organization-level-agents) for supported experiences.
* **Distribute a bundle.** Package agents with related skills, instructions, or tools in an [agent plugin](/docs/agent-customization/agent-plugins.md#what-plugins-provide). Supported components depend on the selected harness and plugin format.

To remove an agent you maintain, delete its file or hover over it in the editor and select the trash icon. Deleting a shared workspace file removes it for teammates when they receive the repository change. You can't delete extension-provided agents in this editor. Disable or uninstall the contributing extension instead, which also affects its other features.

### Customize the agents dropdown list

To keep a custom agent available as a [subagent](/docs/agents/run/subagents.md) without listing it in the **Agent** dropdown, set `user-invocable: false` in its YAML frontmatter:

```yaml
user-invocable: false
```

This property controls picker visibility in both **Local** `feature(local-harness)` and **Copilot**. To show the agent again, set it to `true` or remove the property. Subagent invocation is controlled separately by `disable-model-invocation`.

Editing this property changes the agent definition, not a personal visibility preference. If you share the file in a repository, the change applies to everyone who uses that definition. It doesn't delete the agent file.

## Handoffs

Handoffs connect agents into a workflow with suggested next steps. When an agent finishes its part of a task, it can offer choices that switch to another agent and optionally a different model with a follow-up prompt in the same chat, keeping conversation history intact.

Use handoffs to review one stage of a task before starting the next. For example:

* **Planning to implementation**: Review a plan, then hand off to an implementation agent to start coding.
* **Implementation to review**: Complete implementation, then switch to a code review agent.
* **Failing tests to passing tests**: Review generated tests, then hand off to an agent that implements the changes needed to pass them.

### Offer handoffs in Agent Host sessions

`feature(agent-host-handoffs)`

In [Agent Host](/docs/agents/concepts/agent-host.md) sessions (**{% data variables.product.prodname_copilot_short %}**, **{% data variables.product.prodname_anthropic_claude_short %}**, and the [experimental {% data variables.product.prodname_openai_codex_short %} integration](/docs/agents/run/agent-harnesses.md#codex)), custom-agent handoffs use the `request_agent_handoff` tool. Enable `setting(chat.agentHost.handoffs.enabled)` in User settings (off by default) to use them.

The following example uses the **{% data variables.product.prodname_copilot_short %}** harness. To use handoffs in **{% data variables.product.prodname_anthropic_claude_short %}** or **{% data variables.product.prodname_openai_codex_short %}** sessions, add the same `request_agent_handoff` instructions to a custom agent in that harness's [supported format and location](/docs/agents/reference/custom-agent-file-reference.md#custom-agent-file-locations).

1. Open Settings (`kb(workbench.action.openSettings)`) and enable `setting(chat.agentHost.handoffs.enabled)`.
1. Select the **{% data variables.product.prodname_copilot_short %}** harness in the {% data variables.copilot.chat_view %} or {% data variables.copilot.agents_window %}.
1. Open the Agent Customizations editor, select **Agents**, and select **New Agent** (plus icon) next to **Workspace**.
1. Choose the workspace location, enter `planner` as the file name, and replace the generated content with the following example.

```markdown
---
name: Planner
description: Generate an implementation plan without changing code
tools: ['read', 'search', 'request_agent_handoff']
---
Research the requested feature or refactoring task.
Do not edit files. Return a Markdown plan with these sections:
* Overview
* Requirements
* Implementation steps
* Tests to add or update

When the plan is complete, call the `request_agent_handoff` tool with the question
'The plan is ready. How do you want to continue?' and these choices:

* Label: Start Implementation. Agent: agent. Prompt: Implement the plan outlined above and run the relevant tests.
* Label: Review Plan. Agent: Reviewer. Prompt: Review the plan outlined above for gaps and missing edge cases.
```

If your custom agent specifies a restricted `tools` list, make sure it can access `request_agent_handoff` (in {% data variables.product.prodname_copilot_short %}, include `request_agent_handoff` in `tools`). Agents without a `tools` restriction have access to `request_agent_handoff` automatically when `setting(chat.agentHost.handoffs.enabled)` is enabled.

Save the file, then try the handoff. If you prefer to create the file directly, save the example as `.github/agents/planner.agent.md`.

1. Start a new chat in the selected harness, select **Planner**, and ask it to plan a change.
1. Review the plan and the **Hand Off** card, which displays each choice's target agent, optional model, and full prompt.
1. Select a choice to switch to that agent and send the follow-up prompt as the next turn in the same chat, or decline the card to keep the current agent and model unchanged.

Keep these rules in mind when authoring `request_agent_handoff` instructions:

* **Choices and target agents:** Each call offers one to five choices. Target agent names match user-invocable custom agents available in the current session case-insensitively, or use `agent` to switch to the default agent.
* **Model switching:** Include an optional model ID or exact display name from the current chat's model picker. Omitting the model keeps the current model. If a specified model is unavailable, ambiguous, or disabled by policy, the choices aren't offered.
* **Interactive top-level chats only:** Handoffs aren't offered inside subagent tasks or when the chat cannot prompt you for confirmation (such as Autopilot or automatic replies).
* **Immediate send after confirmation:** Accepting a choice always updates the chat's agent and optional model and queues the prompt to run when the current turn ends. Draft-only handoffs aren't supported.
* **New sessions after changing the setting:** Start a new chat after enabling `setting(chat.agentHost.handoffs.enabled)` so the harness registers `request_agent_handoff` for the session.

For full tool arguments and schema details, see [Handoff fields](/docs/agents/reference/custom-agent-file-reference.md#handoff-fields).

### Compatibility with existing handoffs frontmatter

In **{% data variables.product.prodname_copilot_short %}** sessions, existing custom agents that define `handoffs` in YAML frontmatter continue to work when `setting(chat.agentHost.handoffs.enabled)` is enabled. When a {% data variables.product.prodname_copilot_short %} session starts or resumes, {% data variables.product.prodname_vscode_shortname %} translates valid frontmatter entries into `request_agent_handoff` instructions and adds `request_agent_handoff` to restricted `tools` lists without modifying the `.agent.md` file. This automatic translation applies only to the {% data variables.product.prodname_copilot_short %} harness.

Review these behavioral differences when reusing Local `handoffs` frontmatter in {% data variables.product.prodname_copilot_short %} sessions:

* Every choice asks for confirmation and sends the selected prompt on approval. Setting `send: false` doesn't create a draft-only handoff.
* `showContinueOn` has no effect.
* `model` values must match a model ID or exact display name available in the current chat, rather than Local's `<model name> (<vendor>)` format.
* Changing `setting(chat.agentHost.handoffs.enabled)` updates tool availability for running {% data variables.product.prodname_copilot_short %} sessions, but translating `handoffs` frontmatter requires starting or resuming a session.
* The editor's {% data variables.product.prodname_copilot_short %} schema still flags `handoffs` as unsupported in frontmatter. For new custom agents or other Agent Host harnesses, instruct the agent to call `request_agent_handoff` in the Markdown body instead.

### Local harness handoffs

`feature(local-harness)`

In **Local** harness sessions, custom agents define `handoffs` in YAML frontmatter to show post-response handoff buttons. Unlike Agent Host handoffs, Local handoffs support pre-filling an unsent draft (`send: false`) and **Continue in** options for other supported session targets. See [Handoff fields](/docs/agents/reference/custom-agent-file-reference.md#handoff-fields) for the frontmatter properties.

Handoffs switch the active agent in your conversation. To delegate work without switching the main agent, [request a subagent](/docs/agents/run/subagents.md#delegate-a-task).

## Troubleshoot custom agents

Identify whether the problem is discovery, configuration, or the result before changing the agent's instructions.

| What you observe | What to check |
|------------------|---------------|
| The file isn't listed in the Agent Customizations editor. | Confirm the selected harness, [file name and location](/docs/agents/reference/custom-agent-file-reference.md#custom-agent-file-locations), and repository folder. A new worktree might not contain your uncommitted agent file. |
| The file is listed, but the agent isn't in the dropdown. | Check frontmatter errors and whether `user-invocable` is `false`. See [picker visibility](#customize-the-agents-dropdown-list). |
| Sending is blocked because no required model is available. | Check the agent's `model` list and your access to those models. Select another agent, or edit the agent to use an available model or `model-policy: preferred`. |
| The agent has unexpected tools or can't use a required tool. | Check the tool names supported by the selected harness and review actual tool activity. Editor completions don't prove runtime availability. For Local, also check whether a [prompt file overrides the tool list](/docs/agents/reference/custom-agent-file-reference.md#tool-list-priority). |
| The agent is selected, but the result doesn't follow its role. | Check for vague or conflicting instructions. Clarify one rule and [repeat the task in a new chat](#verify-your-custom-agent). Don't add more tools unless the task needs them. |

For unresolved problems, [inspect chat interactions](/docs/agents/agent-troubleshooting/troubleshooting.md#inspect-chat-interactions) to compare the request, instructions, and tool activity. File discovery alone doesn't establish that the agent follows the intended guidance.

## Related resources

* [Custom agent file reference](/docs/agents/reference/custom-agent-file-reference.md)
* [Configure AI for your codebase](/docs/agents/guides/customize-copilot-guide.md)
* [Create and use a reusable subagent](/docs/agents/run/subagents.md#run-a-custom-agent-as-a-subagent)
