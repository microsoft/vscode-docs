---
ContentId: 8fbfb21b-d9ec-439a-8f3e-e96d5ab7ffad
DateApproved: 12/15/2026
MetaDescription: Add a feature to an existing project with an agent in {% data variables.product.prodname_vscode_shortname %}, from planning with /plan to reviewing and testing changes.
MetaSocialImage: ../images/agents-overview/hero-vscode-dev-agents-dark.png
Keywords:
- agents
- feature development
- planning
- existing projects
---
# Add a feature to an existing project

Adding a feature means more than generating new code. The change needs to fit the project's structure, preserve existing behavior, and have test evidence that it works.

In this guide, you use an agent in {% data variables.product.prodname_vscode_shortname %} to plan a small multi-file feature in your own repository, implement the reviewed plan with controlled tool approvals, review the diffs and test results, and prepare the change for a pull request. You don't need custom agents or instructions to follow this workflow.

<video src="images/add-a-feature/add-a-feature-demo-2026120301.mp4" title="Video showing adding a feature in the {% data variables.copilot.chat_view %}: planning with /plan, refining the plan with feedback, reviewing multi-file diffs and inline links, and verifying the live app." controls muted></video>

## Prerequisites

**Project:** Your repository. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.chat_view %}.

* [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md).
* Open a trusted repository with a working development environment and existing tests.
* Choose a small feature with an observable result. If you're unfamiliar with the implementation, [explore the codebase](/docs/agents/guides/explore-a-codebase.md) first.
* Preserve unrelated work and create a [development branch](/docs/sourcecontrol/branches-worktrees.md) using your team's normal workflow.

Review the [recommended security baseline](/docs/agents/run/security.md#recommended-security-baseline) before letting an agent run commands or edit files in an existing project.

## 1. Plan the feature with /plan

{% action-card title="Get on-pattern plans with shorter prompts" display="sidebar" %}
Move recurring architecture, styling, test, and dependency rules into project instructions so plans follow your conventions automatically.

* [Open Instructions in {% data variables.product.prodname_vscode_shortname %}](vscode://chat-customizations/open?page=instructions)
* [Get started with project instructions](/docs/agent-customization/custom-instructions.md#get-started-with-project-instructions)
{% /action-card %}

Start by describing what should change, what must stay the same, and how you will test the result. Avoid vague requests such as "add filters" that leave important behavior for the agent to invent.

1. Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) and start a new chat.
1. Keep **{% data variables.product.prodname_copilot_short %}** selected as the **Session Target**, **Agent** as the role, and **Manual permissions** enabled.
1. Optionally, select **Maximize Secondary Side Bar** in the {% data variables.copilot.chat_view %} title bar so you have more room to read the plan.
1. Run `/plan` with concrete requirements, constraints, and test expectations. Adapt this prompt to a feature in your repository:

    ```prompt
    /plan Add an author filter dropdown next to the destination search on the
    blog page, plus an empty state with a Clear filters button when no posts
    match.

    Requirements:
    - Filter posts by both destination text and selected author, ignoring case
      and leading or trailing spaces in the destination query.
    - Populate the author dropdown dynamically from the existing posts, with an
      "All authors" default option that preserves current behavior.
    - Reuse the existing filter helper module and add unit tests covering author
      filtering, combined destination and author filters, empty queries, and no
      matches.
    - Keep the existing styling patterns and do not add dependencies.
    ```

1. Answer any clarifying questions the agent asks as it inspects your project.
1. When the **Review Plan** card appears, select **Open Full Plan** to inspect the affected files, approach, and verification steps in the editor.
1. Check that the plan names real files, reuses existing helpers, and covers both new behavior and regressions. If anything is missing or out of scope, enter revisions in the card's feedback box and select **Submit Feedback** before approving.

Learn more about refining and saving plans in [Plan work with agents](/docs/agents/run/planning.md).

> [!TIP]
> If you repeat the same standing rules in every `/plan` prompt, such as helper locations, styling patterns, test expectations, or avoiding new dependencies, capture them once in [project or file-scoped instructions](/docs/agent-customization/custom-instructions.md#apply-instructions-to-specific-files-or-tasks). Future prompts can then focus only on the new feature requirements.

## 2. Implement the plan and approve tool calls

Once the plan matches your expectations, start implementation and stay in control of side effects such as terminal commands:

1. Select **Implement Plan** on the **Review Plan** card.
1. If you maximized the {% data variables.copilot.chat_view %}, select **Restore Secondary Side Bar** so you can watch edits and inspect files side by side.
1. Review each tool approval prompt that appears under **Manual permissions**, such as running your project's unit tests or type checks. Inspect the exact command before selecting **Allow Once** or saving a scoped approval for the session.

If the agent proposes a broader refactor or changes unrelated behavior, send a focused correction rather than letting scope expand. For repeated failures or unwanted changes, see [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md).

## 3. Review edits and verify behavior

A completion message isn't evidence that the feature works. Inspect the changed code, test output, and live behavior directly.

1. Select the inline file and symbol links in the chat response to jump directly to the updated helper logic, UI components, and tests in the editor.
1. Use the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) above the chat input to step through pending diffs across files and select **Keep** or **Undo** as you verify each change.
1. Check the actual test output and confirm that tests assert the agreed requirements rather than skipping cases or weakening existing assertions:

    * Existing default behavior is unchanged when the new option isn't selected.
    * New behavior and combined interactions work as specified.
    * Edge cases such as empty inputs and zero matches are covered and render cleanly.

1. Run your project's required build, lint, or type checks, and exercise the feature yourself in the running app or API.

When a check fails, compare the output against your requirements before changing either the test or the implementation.

## 4. Prepare the change for review

{% action-card title="Reuse your pre-PR checklist" display="sidebar" %}
Turn your team's verification and pull request summary steps into an agent skill you can run on every feature.

* [Open Skills in {% data variables.product.prodname_vscode_shortname %}](vscode://chat-customizations/open?page=skills)
* [Create an agent skill](/docs/agent-customization/agent-skills.md#create-a-skill)
{% /action-card %}

1. Open the **Source Control** view to review the complete diff, including tests, documentation, and any untracked files. Confirm that every change supports the approved feature.
1. Optionally, ask the agent for a concise review summary grounded in the actual diff and checks:

    ```prompt
    Summarize this change for a pull request. Explain the user-visible
    behavior, how existing behavior is preserved, and the validation we ran.
    List any checks that were not run or remaining limitations. Base the
    summary on the actual diff and command output, not only the plan.
    Do not commit or publish anything.
    ```

1. Commit the intended changes and open a pull request through your team's normal workflow.

You now have a reviewed, tested feature whose plan, code edits, and verification evidence all trace back to an explicit set of requirements.

## Next steps

* [Adapt agents to your project with instructions and skills](/docs/agents/guides/customize-copilot-guide.md).
* [Run independent tasks in separate worktrees](/docs/agents/guides/delegate-two-tasks.md).
