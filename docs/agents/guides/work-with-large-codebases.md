---
ContentId: e476d1b0-5625-47fd-bbc9-dce6a0839c90
DateApproved: 12/17/2026
MetaDescription: Prepare a large codebase for AI in {% data variables.product.prodname_vscode_shortname %}, then scope, implement, and validate focused changes.
MetaSocialImage: ../images/agents-overview/hero-vscode-dev-agents-dark.png
Keywords:
- ai
- agents
- large codebase
- monorepo
- workspace context
---
# Work with AI in a large codebase

In a large codebase, the component that displays a value, the code that calculates it, and the tests that protect it can live in different packages. Giving an agent the entire repository to explore can waste time, but restricting it to one folder can hide the dependency that matters.

In this guide, you try a task in your repository, adjust the project setup where the agent needs help, and check whether the result improves. Then you follow dependencies across components while keeping edits and tests focused.

The [public {% data variables.product.prodname_vscode_shortname %} codebase](https://github.com/microsoft/vscode) is the running example. You'll see how the team organizes project instructions, scopes guidance to individual features, and chooses which tests to run. Adapt these practices to your own repository. You don't need to clone or build {% data variables.product.prodname_vscode_shortname %} to follow along.

## Prerequisites

**Project:** Your repository. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.chat_view %} ({% data variables.copilot.agents_window %} for the optional **Compare Models** feature).

* [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md).
* Before implementing changes, confirm that the repository's development environment and existing tests work.

## Prepare your project once

### 1. Try a representative task before changing the setup

Open the repository root and start a fresh chat in **Ask**. Pick a feature you can check against a known implementation or regression test. If you're new to the project, start with a test that describes a behavior you recognize.

The example feature is the {% data variables.product.prodname_vscode_shortname %} minimap, the miniature view of your code beside the editor. Replace the minimap in this prompt with your feature. Leave out the file paths and commands you expect the agent to find:

```prompt
Before changing minimap layout, find the implementation and related tests.
What behavior should I preserve? Cite the source for each constraint.
Recommend checks, including commands, working directories, and prerequisites.
Don't edit files or run commands.
```

Check the answer against the source, tests, contributor documentation, and build scripts. If the agent already finds the right code, constraints, and checks without repeated prompting, [start your task](#work-on-one-bounded-task).

Otherwise, keep the prompt and first answer as your baseline. Note missing dependencies, unrelated searches, and corrections you had to supply. Choose the step that addresses the problem and [repeat the task](#5-verify-the-setup-in-a-fresh-chat) after each change.

| What the agent missed | Example | Where it belongs |
|---|---|---|
| A dependency boundary | Shared utilities in `src/vs/base` must not import workbench code. | Project instructions |
| A deliberate feature behavior | A translucent minimap background must reveal the code underneath. | Instructions scoped to the feature and its tests |
| A build prerequisite | Core tests run against compiled JavaScript, not the TypeScript you just edited. | Project instructions with a pointer to the build procedure |
| A detailed contract | Several clients depend on the same API response format. | The existing specification and contract tests, read when needed |
| Evidence for this task | A failing assertion and the input that triggered it. | The current prompt and attachments |

### 2. Check search and filter generated output

If the agent misses a known file, check which folder the session uses. In a monorepo, opening only one package can leave shared code outside the workspace. Check which [parent project instructions](/docs/agents/reference/custom-instructions-reference.md#nested-project-instructions) apply, too.

Open the {% data variables.product.prodname_copilot_short %} status dashboard from the Status Bar to [check the semantic index](/docs/agents/reference/workspace-context.md#semantic-search). An index helps find code by meaning. Without one, the agent can still search for an exact error message, file name, or symbol.

If searches keep finding generated copies of the same symbol, exclude the output folders. In a single-folder workspace, merge the relevant patterns into `search.exclude` in `.vscode/settings.json`. For example, the [shared settings in the {% data variables.product.prodname_vscode_shortname %} repository](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/.vscode/settings.json#L81) exclude compiled output and extension bundles:

```json
{
    "search.exclude": {
        "out/**": true,
        "extensions/**/dist/**": true
    }
}
```

Use your build's output paths rather than excluding an entire file type. For example, excluding all JavaScript might hide maintained code. Check that you can still find the source and tests. [Search exclusions](/docs/agents/reference/workspace-context.md#improve-agent-search-with-exclusion-settings) aren't security controls. For other layouts, see [workspace settings](/docs/configure/settings.md#workspace-settings).

### 3. Create or update project instructions

Add project instructions when the agent repeatedly chooses the wrong layer or command. Replace vague advice like 'follow the architecture' with a boundary the agent can check. Leave feature-specific details out of unrelated tasks.

1. Run **Chat: Open Customizations** from the Command Palette and select **Instructions** for your {% data variables.product.prodname_copilot_short %} session.
1. Open existing project instructions, such as `AGENTS.md` or `.github/copilot-instructions.md`. If none exist, select **+** next to **Workspace** and choose the project instructions option offered by the editor.
1. Add only the missing guidance you verified and save the file.

For example, a short project file based on the [repository-wide guidance](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/.github/copilot-instructions.md#L3) could contain:

```markdown
# Project map and checks

* Keep `src/vs/base` independent of the workbench.
* Look in `src/vs/editor` for editor features and
  `src/vs/workbench/contrib` for workbench features.
* For client type checks, run `pnpm run typecheck-client` from the root.
  For build tooling, run `pnpm run typecheck` from `build`.
* Core tests use compiled JavaScript. Check that the output is current.
```

Use your own paths and commands. Keep full procedures in contributor documentation or a reusable skill. Say when to consult them. A link alone doesn't guarantee inclusion, so [ask the agent to read a required document or attach it](/docs/agents/reference/custom-instructions-reference.md#reference-other-files).

### 4. Add scoped guidance where a feature needs it

Use scoped guidance for behavior that a plausible change might break. For example, a minimap layout change can look correct at default zoom but fail at fractional zoom. Build tooling doesn't need that guidance.

1. In the Agent Customizations editor's **Instructions** tab, select **+** next to **Workspace** and choose a new instructions file, not a project-wide file.
1. Choose `.github/instructions` if prompted and give the file a feature-specific name, such as `minimap`. The file uses the `.instructions.md` suffix.
1. Set `applyTo` to the relevant implementation and test paths, add the constraints, and save.

For example, this scopes two minimap rules to its renderer and browser tests:

```markdown
---
applyTo: 'src/vs/editor/browser/viewParts/minimap/**,src/vs/editor/test/browser/view/minimap*.test.ts'
---
# Minimap changes

* A translucent minimap background is intentional: editor content
  must remain visible underneath. Don't make it opaque as a cleanup.
* Check layout at fractional zoom as well as default zoom.
  Pixel-ratio defects might not appear at default zoom.
```

Check [patterns relative to the project root](/docs/agent-customization/custom-instructions.md#apply-instructions-to-specific-files-or-tasks) against a source file, a test, and an unrelated file. The example matches `minimap.ts` and `minimapLayout.test.ts` in the specified folders. It doesn't match `editorOptions.ts`, where the editor calculates minimap layout.

If a rule applies to every change in a shared file, include that path. If it matters only for some tasks, [attach the instructions for that request](/docs/agent-customization/custom-instructions.md#attach-instructions-to-one-request) instead of applying them to the entire editor. Compare the [repository's minimap instructions](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/.github/instructions/editor-minimap.instructions.md), which also cover section headers and the overview ruler.

### 5. Verify the setup in a fresh chat

If you changed instructions, confirm that the Agent Customizations editor lists them without errors. Start a fresh chat in the same folder or worktree to keep your uncommitted changes available without carrying over the earlier conversation. Repeat the original prompt with the same model, harness, and tools. Don't restate the new rules.

Compare the answer and tool activity with your baseline. For the minimap, check that the agent found both the renderer and the layout calculation, identified the transparency and fractional zoom requirements, and recognized that tests need current compiled output. Did it need fewer searches or corrections to get there?

* **Missing files:** check the workspace and search exclusions.
* **Wrong command:** verify the working directory and prerequisites for that component.
* **Missed constraint:** check [which instructions reached the agent](/docs/agent-customization/custom-instructions.md#verify-your-instructions). If it received the rule, look for conflicting or vague guidance before adding another copy.

Try a second component with different checks. For example, a build-tool task should use the `build` directory for type checking without requiring minimap checks. This read-only exercise tests the agent's recommendations. You still need to verify actual edits and test results.

### Choose a model for your workload (optional)

If the agent still misses dependencies on a recurring task or costs more than you expect, use **Compare Models** to review results side by side. Commit your project instructions first because each attempt runs in a separate Git worktree based on committed code.

1. In the {% data variables.copilot.agents_window %}, select **New**, choose your repository, and select **Compare Models** from the model picker. Choose two models from the same harness and run your [original investigation prompt](#1-try-a-representative-task-before-changing-the-setup).
1. Check correctness first. For the minimap, did each model find both the renderer and the layout calculation, identify the behavior to preserve, and recommend the right tests?
1. For correct results, compare unnecessary searches, total time including review and corrections, and [AI credits used](/docs/agents/guides/optimize-usage.md#monitor-your-usage), including retries.

If you're still testing uncommitted instructions, repeat the same prompt in fresh chats in the {% data variables.copilot.chat_view %} instead. Keep the same folder open and [select a different model](/docs/agent-customization/language-models.md#change-the-model-for-chat) for each chat.

For detailed comparison setup, see [Compare models side by side](/docs/agents/run/compare-models.md).

## Work on one bounded task

### Start with the evidence you have

Describe the result you need and what must stay unchanged. Give the agent a starting point rather than attaching an entire package:

| Starting point | What to give the agent |
|---|---|
| A failing test | [Attach the failure](/docs/chat/copilot-chat-context.md#add-test-results-context) and ask where the actual value first differs from the expected value. |
| An unfamiliar feature | Name the visible action or exact error and ask for the entry point and one test that exercises it. |
| A change to a shared API | [Attach the contract and one caller](/docs/chat/copilot-chat-context.md#add-files-and-folders-as-context). Ask which other callers rely on the behavior you're changing. |

### Follow one dependency at a time

Suppose you're reviewing a proposal to simplify how the minimap rounds its scale. Use **Ask** to find out whether the rounding protects an existing behavior:

```prompt
Start where the minimap draws text. Trace where it gets its scale
and how the editor calculates that value at different pixel ratios.
Find a test that would catch a change in rounding. Cite the relevant
files and symbols, then stop. Don't edit files or run commands.
```

Check each link in the answer against the source:

1. The [renderer](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/src/vs/editor/browser/viewParts/minimap/minimap.ts#L183) reads the scale from the editor's layout information. If the answer ends there, ask which code supplies that value.
1. The [layout calculation](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/src/vs/editor/common/config/editorOptions.ts#L2883) includes a tolerance so the minimap doesn't shrink abruptly just below a whole step.
1. The [regression test](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/src/vs/editor/test/browser/config/editorLayoutProvider.test.ts#L667) expects the same scale at pixel ratios `1.9999998` and `2`. The nearby [minimap layout tests](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/src/vs/editor/test/browser/view/minimapLayout.test.ts#L79) check slider movement instead.

You now have a reason to reject a simplification that changes that result. Following a dependency outside the starting folder doesn't mean you need to edit it.

If the agent keeps reopening files or repeating broad searches without finding new evidence, [redirect it](/docs/agents/guides/get-agent-back-on-track.md#redirect-a-running-request). Name the last verified symbol and the missing link, for example: 'Find the test that checks `minimapScale` near a pixel ratio of two. Skip slider tests.'

### Agree on scope, then implement

For a change that spans packages, use **Ask** to get a plan you can verify in stages. Consider a hypothetical web app that needs a change to both its profile API and its web client:

```prompt
Plan a change to add an optional displayName to the profile API. The web client should
show it when present and fall back to username for older responses.
Identify clients that might reject an extra field. Propose separate
API and web changes, with a test for each. Wait for my review.
```

Check the list of affected clients against actual usages. Switch to **Agent** with **Manual permissions** when you're ready to delegate work or make changes.

If reviewing a client library is a substantial, independent task, [delegate it to a subagent](/docs/agents/run/subagents.md#delegate-a-task). Ask for a read-only review that returns incompatible callers, source references, and missing tests. This keeps intermediate results out of the main chat but adds model requests. Keep short lookups in the current chat.

Once you agree on scope, ask the agent to implement one stage at a time and pause for review. Inspect command approvals and verify each stage before continuing:

1. **API:** verify existing fields are unchanged and current clients accept the extra field. If a client rejects it, resolve compatibility before shipping the API change.
1. **Web client:** verify that the page displays `displayName` when present and `username` for older responses.

### Validate and finish the change

Check existing task output before starting another build. Choose checks for the code you changed and the consumers you identified. For example, the [validation guidance for the {% data variables.product.prodname_vscode_shortname %} repository](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/.github/copilot-instructions.md#L51) distinguishes these checks:

| Changed area | Check when warranted | Run from |
|---|---|---|
| Main client TypeScript | `pnpm run typecheck-client` | Repository root |
| Build tooling | `pnpm run typecheck` | `build` |
| [Layer boundaries](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/build/checker/layersChecker.ts#L394) | `pnpm run valid-layers-check` | Repository root |

For minimap changes, first confirm that compiled JavaScript is up to date. On a prepared Windows checkout of {% data variables.product.prodname_vscode_shortname %}, run these suites from the repository root:

```powershell
.\scripts\test.bat --grep "Minimap|SectionHeaders|EditorLayoutProvider"
```

Check that the expected tests ran. An empty run isn't a pass, and transpiling the code doesn't type-check it. See the [unit-testing skill](https://github.com/microsoft/vscode/blob/97d8ab30007122ade49feb8e42358476ef83f880/.github/skills/unit-tests/SKILL.md) for build prerequisites and other platforms.

[Review the complete diff](/docs/agents/run/review-code-edits.md) for unexpected files or weakened assertions. Compare the results with your acceptance criteria and note any checks you couldn't run. Protect behavior with regression tests and dependency boundaries with automated checks. Save recurring guidance where it applies, not every correction in the project instructions.

If repeated tool output fills the [context window](/docs/agents/run/sessions/manage-sessions.md#keep-long-conversations-focused), [compact the conversation](/docs/agents/run/sessions/manage-sessions.md#compact-conversation-context) and specify the decisions, files, and test commands to retain. Start fresh for unrelated work.

## Next steps

* [Add a feature to an existing project](/docs/agents/guides/add-a-feature.md).
* [Adapt agents to your project](/docs/agents/guides/customize-copilot-guide.md).
* [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md).
