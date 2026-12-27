---
ContentId: b8e2024a-7618-4a7c-a2ee-8618b4530f89
DateApproved: 12/15/2026
MetaDescription: Refactor code with an agent in {% data variables.product.prodname_vscode_shortname %}, from planning with /plan to checking callers, tests, and diffs.
MetaSocialImage: ../images/agents-overview/hero-vscode-dev-agents-dark.png
Keywords:
- agents
- refactoring
- planning
- regression testing
- existing projects
---
# Refactor code without changing behavior

A refactor changes how code is organized without changing what it does. For a symbol rename or a single-function extraction, the editor's [language-aware refactoring actions](/docs/editing/refactoring.md) are faster and deterministic.

Use an agent when a refactor spans multiple files or requires design decisions and coordinated updates, such as:

* Splitting an overgrown file or component into smaller, focused modules while preserving public exports.
* Consolidating duplicated logic across files where callers have subtle edge-case differences.
* Migrating callers across multiple files from a legacy internal helper or pattern to a cleaner interface.
* Separating data-fetching or business logic from UI components or route handlers so you can test it independently.

In this guide, you use an agent in {% data variables.product.prodname_vscode_shortname %} to plan a multi-file refactor with `/plan`, close regression test gaps, apply changes with controlled tool approvals, and verify callers, checks, and diffs in your own repository.

<video src="images/refactor-safely/refactor-safely-demo-2026120301.mp4" title="Video showing refactoring a blog page module in the {% data variables.copilot.chat_view %}: planning with /plan using {% data variables.copilot.assisted_permissions %}, inspecting multi-file diffs and inline links, and verifying unchanged behavior in the live app." controls muted></video>

## Prerequisites

**Project:** Your repository. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.chat_view %}.

* [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md).
* Open a trusted repository with a working development environment and existing tests.
* Choose a bounded area to restructure, such as splitting a growing page module or consolidating duplicated logic. If the existing behavior is unclear, [explore the codebase](/docs/agents/guides/explore-a-codebase.md) first.
* Preserve unrelated work and create a [development branch](/docs/sourcecontrol/branches-worktrees.md) using your team's normal workflow.

Review the [recommended security baseline](/docs/agents/run/security.md#recommended-security-baseline) before letting an agent run commands or edit files in an existing project.

## 1. Establish a baseline and plan the refactor with /plan

Before changing code structure, confirm your current tests and checks pass so you can distinguish pre-existing failures from regressions. Then use `/plan` to map callers, surface contract differences, and agree on a bounded plan.

1. Run your project's relevant tests and type checks in the terminal (or ask the agent to run them under **Manual permissions**) and record the baseline result.
1. Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) (`kb(workbench.panel.chat)`) and start a new chat.
1. Keep **{% data variables.product.prodname_copilot_short %}** selected as the **Session Target**, **Agent** as the role, and **Manual permissions** enabled.

    > [!TIP]
    > For a multi-file refactor with repeated test and lint runs, consider switching to [**{% data variables.copilot.assisted_permissions_caps %}**](/docs/agents/run/approvals.md#permission-levels) instead of **Manual permissions**. {% data variables.copilot.assisted_permissions_caps %} uses a model to decide which actions can run automatically and which need your review.

1. Optionally, select **Maximize Secondary Side Bar** in the {% data variables.copilot.chat_view %} title bar so you have more room to read the plan.
1. Run `/plan` with your structural goal, the behavior that must stay the same, and what to exclude. Adapt this prompt to a refactor in your repository:

    ```prompt
    /plan Refactor the blog page module to separate filter state and
    post-list rendering into focused modules without changing behavior.

    Constraints:
    - Preserve destination search, author filtering, empty-state reset,
      public exports, and existing styling and DOM behavior.
    - Check all callers and tests that import from the blog page or
      filter helpers, and flag any subtle contract differences or missing
      regression test coverage.
    - Split the refactor into reviewable phases if multiple callers need
      updates.
    - Do not fix unrelated bugs, add dependencies, or reformat
      untouched files.
    ```

1. Answer any clarifying questions the agent asks as it inspects your code and callers.
1. When the **Review Plan** card appears, select **Open Full Plan** to inspect the proposed file layout, affected callers, test gaps, and verification steps in the editor.
1. Check that similar-looking code isn't merged if callers rely on different defaults or error behavior, and that unrelated cleanup stays out of scope. If anything needs adjustment, enter revisions in the card's feedback box and select **Submit Feedback** before approving.

Learn more about refining and saving plans in [Plan work with agents](/docs/agents/run/planning.md).

## 2. Close regression test gaps before refactoring

If existing tests already cover the behavior you're restructuring, select **Implement Plan** on the **Review Plan** card and continue to [refactor with controlled approvals](#3-refactor-with-controlled-approvals-and-review-edits).

If `/plan` identifies uncovered paths (for example, combined destination and author filters, empty-state resets, or caller error handling), add targeted regression tests before moving production code. Keeping test additions separate from structural edits makes both diffs easier to review.

1. Select **Approve Plan Only** on the **Review Plan** card so you can establish test coverage first.
1. Ask the agent to [add targeted tests for the existing behavior](/docs/agents/guides/test-code-with-ai.md) without changing production code:

    ```prompt
    Before starting the refactor, add targeted regression tests for the
    uncovered behavior identified in the plan: combined destination and
    author filtering, clearing filters from the empty state, and
    preserved default ordering.

    Use the existing test framework, keep production code unchanged,
    and run the tests to confirm they pass against the current
    implementation.
    ```

1. Inspect the new assertions and confirm they verify observable behavior through public entry points rather than private implementation details.
1. Commit the passing test-only diff to your branch so the upcoming refactor diff contains only structural changes.

If adding tests exposes an existing bug, fix it in a separate change. Avoid silently turning a refactor into a behavior change.

## 3. Refactor with controlled approvals and review edits

Once your baseline and plan are ready, apply the structural changes while keeping diffs reviewable:

1. Start the refactor by selecting **Implement Plan** on the **Review Plan** card (or, if you approved the plan only to add tests first, ask the agent to implement the approved refactor plan). For a large refactor touching many files, ask the agent to work one phase at a time and run targeted tests after each phase.

1. If you maximized the {% data variables.copilot.chat_view %}, select **Restore Secondary Side Bar** so you can watch edits and inspect files side by side.

1. Review any tool approval prompts before letting the agent run commands. With **{% data variables.copilot.assisted_permissions_caps %}**, routine test and lint checks can run automatically while higher-risk commands still ask for confirmation.

1. Select the inline file and symbol links in the chat response to verify how exports, imports, and callers changed.

1. Use the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) above the chat input to step through pending diffs and select **Keep** or **Undo** as you verify each change.

Watch for existing tests that were weakened or rewritten to match new code instead of preserving observable assertions. If scope expands or an edit goes in the wrong direction, send a focused correction or [restore a checkpoint](/docs/agents/run/review-code-edits.md#restore-a-checkpoint). See [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md) for more recovery options.

## 4. Verify callers, checks, and the complete diff

{% action-card title="Run format and lint checks automatically" display="sidebar" %}
Configure a hook to run your formatter or type check deterministically after edits instead of reminding the agent in every prompt.

* [Open Hooks in {% data variables.product.prodname_vscode_shortname %}](vscode://chat-customizations/open?page=hooks)
* [Create your first {% data variables.product.prodname_copilot_short %} hook](/docs/agent-customization/hooks.md#create-your-first-copilot-hook)
{% /action-card %}

A cleaner file structure doesn't prove that existing callers still work. Verify diagnostics, tests, and live behavior directly before committing.

1. Check the **Problems** view and run your project's build, type check, and lint commands to confirm there are no broken imports, missing exports, or type mismatches across callers.

    > [!TIP]
    > Prompt reminders to format or lint code aren't guaranteed to run on every edit. To run a formatter, linter, or type check deterministically after edits, configure a [hook](/docs/agent-customization/hooks.md#create-your-first-copilot-hook), and store standing module-boundary or export rules in [file-scoped instructions](/docs/agent-customization/custom-instructions.md#apply-instructions-to-specific-files-or-tasks).

1. Run the targeted tests and the related test suite, then inspect the actual command output. Confirm that entry-point tests still pass without skipped cases or weakened assertions.

1. Exercise key flows in the running app or API to confirm that user-visible behavior, edge cases, and error responses match your baseline.

1. For complex or high-risk refactors, optionally ask for a read-only second opinion with [Rubber Duck](/docs/agents/run/review-code-edits.md#get-a-second-opinion-with-rubber-duck) `feature(rubber-duck)`:

    ```prompt
    /rubber-duck Review this refactor for subtle behavior changes,
    missed callers, changed error handling, or weakened test assertions.
    ```

1. Open the **Source Control** view to review the complete diff across all modified and untracked files. Check for unrelated formatting churn, stray dependency changes, or unintended edits to public interfaces.

1. Optionally, ask the agent for a concise pull request summary grounded in the actual diff and check output, then commit the verified changes.

You finish with cleaner, better-scoped modules and concrete evidence from checks, tests, and diffs that existing behavior still holds.

## Next steps

* [Add a feature to an existing project](/docs/agents/guides/add-a-feature.md).
* [Practice test-driven development with AI](/docs/agents/guides/test-driven-development-guide.md).
