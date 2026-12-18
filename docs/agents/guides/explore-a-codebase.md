---
ContentId: 87225324-0ae8-4dd8-bce1-bb38ec4f29b1
DateApproved: 12/15/2026
MetaDescription: Explore a codebase with an agent in {% data variables.product.prodname_vscode_shortname %}, trace a feature, and evaluate trade-offs before editing code.
MetaSocialImage: ../images/agents-overview/hero-vscode-dev-agents-dark.png
Keywords:
- agents
- codebase
- onboarding
- code understanding
---
# Explore a codebase with an agent

Before you change an unfamiliar project, you need to understand how it is structured, where a behavior is implemented, and what trade-offs the current design makes. An agent can help you map the architecture, trace a feature across files, locate relevant tests, and weigh alternatives before you write code. Treat its explanation as a starting point to check against the source, not as an authoritative description of the project.

In this guide, you investigate an existing repository without editing files. You move from a high-level architecture overview to a targeted code trace, verify claims directly in the editor, and evaluate pros, cons, and alternatives for a future change.

<video src="images/explore-a-codebase/explore-a-codebase-demo-2026120201.mp4" title="Video showing exploring a codebase in the {% data variables.copilot.chat_view %}, mapping the architecture with a diagram, following inline links to verify code and tests, and weighing trade-offs." controls muted></video>

## Prerequisites

**Project:** Your repository. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.chat_view %}.

* [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md).
* Open the repository you want to explore in {% data variables.product.prodname_vscode_shortname %}.
* Have a feature or behavior in mind that you want to understand or extend, such as search filtering, request authorization, or data persistence.

Review the [security guidance for working with agents](/docs/agents/run/security.md) before you trust or run unfamiliar code. You don't need to install dependencies or run the application to start reading its source.

## 1. Map the overall architecture

Start with a broad view of the project so you know where application code, shared modules, configuration, and tests live.

For a large repository or monorepo, start with one component rather than requesting a repository-wide map. Follow [Work with AI in a large codebase](/docs/agents/guides/work-with-large-codebases.md) for a bounded investigation that follows relevant dependencies.

1. Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) and start a new chat.
1. Keep **{% data variables.product.prodname_copilot_short %}** selected as the **Session Target**, **Agent** as the role, and **Manual permissions** enabled.

    > [!TIP]
    > If you want read-only tools enforced so the session cannot edit files or run state-changing commands, switch the role to **Ask**. In the **Agent** role, telling the agent not to edit or run code in a prompt is an instruction, not a permission boundary. If your team runs frequent read-only codebase investigations, create a read-only [custom agent](/docs/agent-customization/custom-agents.md#create-a-custom-agent) with restricted tools so you don't repeat those constraints in every prompt. Review [permissions](/docs/agents/run/approvals.md) and tool activity as you work.

1. Optionally, select **Maximize Secondary Side Bar** in the {% data variables.copilot.chat_view %} title bar to give long explanations and diagrams more room.
1. Ask for an architecture overview and a diagram:

    ```prompt
    Give me a high-level overview of this project's architecture.
    Explain the main directories, entry points, and how data flows
    through the application, and include an architecture diagram.
    Do not edit files or run commands.
    ```

Review the overview to identify the area of the codebase you want to inspect next. If the repository contains multiple applications or packages, name the one you care about in your follow-up prompts.

## 2. Trace how a specific feature is implemented

Next, narrow your focus to one concrete behavior. Include an entry point if you know one, such as a UI control, route, command, or folder.

For example, adapt this prompt to a feature in your repository:

```prompt
Explain how the destination search on the blog page filters posts.
Trace the flow from the UI input through any helper functions to the
rendered results, cite the relevant files and symbols, and list any
tests that cover this behavior. Do not edit files or run commands.
```

As you read the response, verify its claims against the actual code:

1. If you maximized the {% data variables.copilot.chat_view %}, select **Restore Secondary Side Bar** so you can view the conversation and editor side by side.
1. Select the file and symbol links in the chat response to jump directly to the referenced code and tests in the editor.
1. Check that:

    * The entry point is active code, not an unused example, generated copy, or test fixture.
    * Callers pass the expected values, return values reach the UI or response, and error paths match what the agent described.
    * Cited tests actually assert the behavior you care about, rather than only matching by name.

If the explanation skips a connection, ask a focused follow-up to locate the missing call site. Add key files as [chat context](/docs/chat/copilot-chat-context.md) if you want subsequent turns focused on a specific area.

If you need runtime confirmation for tests, review the project's setup instructions and test command first. Only run commands in a repository you trust, either in the terminal yourself or through the **Agent** role with **Manual permissions**. Don't treat an unexecuted test as a passing check.

## 3. Evaluate pros, cons, and alternatives

Once you verify how the current implementation works, use the agent to surface design trade-offs, edge cases, and options before you commit to a change:

```prompt
Based on the implementation and tests we inspected, what are the pros,
cons, and limitations of the current approach? Suggest practical
alternatives if we need to extend this feature, and note any missing
test coverage or risks to watch out for. Do not edit files.
```

Compare the suggested alternatives against your constraints, such as performance, maintainability, backward compatibility, and existing project patterns. Ask follow-up questions to probe assumptions or clarify which files an alternative would affect.

## 4. Move from exploration to your next step

{% action-card title="Keep a verified repo map" display="sidebar" %}
Save verified directory boundaries, entry points, and test commands in project instructions so future sessions start oriented.

* [Open Instructions in {% data variables.product.prodname_vscode_shortname %}](vscode://chat-customizations/open?page=instructions)
* [Get started with project instructions](/docs/agent-customization/custom-instructions.md#get-started-with-project-instructions)
{% /action-card %}

When you can locate the implementation, explain its key paths and edge cases, and weigh the trade-offs, you are ready to act on what you learned:

* To design and implement a change, stay in the session (or start a fresh chat with the key files attached) and ask for a plan before editing.
* If you want to save architecture notes for your team, verify every file reference and claim against the source first rather than committing an unchecked AI summary. Saving verified module boundaries, entry points, and test commands in [project instructions](/docs/agent-customization/custom-instructions.md#get-started-with-project-instructions) helps future agent sessions skip rediscovering the layout from scratch.

## Next steps

* [Add a feature to an existing project](/docs/agents/guides/add-a-feature.md).
* [Refactor code without changing behavior](/docs/agents/guides/refactor-safely.md).

