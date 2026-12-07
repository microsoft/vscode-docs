---
ContentId: 924a518d-d9de-4f32-aaf4-b16919f0e66b
DateApproved: 12/9/2026
MetaDescription: Compare model responses and code changes side by side in the {% data variables.copilot.agents_window %}, then continue with the strongest result.
MetaSocialImage: ../images/agents-window/agents-window-ui-annotated.png
Keywords:
- copilot
- ai
- agents
- compare models
- model evaluation
- judge
- synthesis
- worktrees
---

# Compare model results

Run the same prompt with multiple models or agent harnesses in the {% data variables.copilot.agents_window %}, then compare their responses or implementations side by side. Use a folderless chat to compare ideas and plans, or a Git repository to compare code changes in isolated worktrees. Choose the strongest attempt or synthesize a combined result from the best parts of several attempts.

Model comparison is available only in the {% data variables.copilot.agents_window %}. It isn't available in the editor {% data variables.copilot.chat_view %}.

For help deciding when to compare models, evaluating results, and trying Fusion separately, follow the [Compare and choose models guide](/docs/agents/guides/choose-a-model.md).

## Prerequisites

Before you start, make sure you have:

* Met the [{% data variables.copilot.agents_window %} prerequisites](/docs/agents/run/agents-window.md#open-the-agents-window).
* Access to an eligible Agent Host harness.

For a folderless comparison, use a harness that supports [quick chats](/docs/agents/run/agents-window.md#start-a-quick-chat). Folderless comparisons run independent chats without worktrees.

The models and harnesses available for comparison depend on your setup, credentials, and enterprise policies. Learn how to [configure and choose an agent harness](/docs/agents/run/agent-harnesses.md).

## Configure a comparison

Model comparison is on by default. If **Compare Models** isn't shown for an eligible new session, check that `setting(sessions.chat.compareAgents.enabled)` is enabled in **Settings**.

1. In the {% data variables.copilot.agents_window %}, select **New**, and then select the Git repository for the task. To compare responses without a repository, [start a quick chat](/docs/agents/run/agents-window.md#start-a-quick-chat) instead.

1. Open the model picker and select **Compare Models** (scale icon).

    ![Screenshot showing the model picker with the Compare Models option selected.](../images/compare-models/compare-models-icon.png)

1. Add between two and 10 models.

    Choose from the models available to your agent harnesses. When available, you can mix {% data variables.product.prodname_copilot_short %}, {% data variables.product.prodname_anthropic_claude %}, and {% data variables.product.prodname_openai_codex %} attempts. [Copilot Fusion](/docs/agent-customization/automatic-model-selection.md#use-copilot-fusion) and its supported effort tiers are also available. **Auto** isn't available for comparisons.

    For models that support thinking effort, add the same model more than once and select a different effort for each attempt.

1. Optionally select **Configure Judge**, and then choose a judge model to evaluate the attempts automatically.

1. To combine results later, select **Configure Synthesis** and choose a synthesizer model.

    Configure the judge and synthesizer before you run the comparison. Without a judge, compare the attempts manually. Synthesis requires both a judge and a synthesizer.

1. Select **Done**. To compare attempts without a judge or synthesizer, select **Done** directly after choosing the attempts.

## Run the same task across attempts

Enter one bounded prompt that gives every attempt the same goal and success criteria. For a repository comparison, use a coding task such as:

```prompt
Add validation to the profile form so the display name is required and no longer
than 50 characters. Show an inline error, preserve the existing form styles, and
add focused tests for valid, empty, and overlong names. Don't change other forms.
```

For a folderless comparison, ask a question or request a plan, such as outlining the trade-offs between two API designs.

![Screenshot showing a comparison prompt and the Run 4 Attempts button.](../images/compare-models/bake-off-multiple-attempts.png)

Select **Run N Attempts**, where `N` is the number of attempts you configured. All attempts start concurrently as independent sessions. The results appear in a tiled grid by default, where you can monitor each attempt and open its session.

![Screenshot showing two model comparison attempts running side by side in a grid.](../images/compare-models/bake-off-grid.png)

For repository comparisons, each attempt works in its own Git worktree based on the repository's committed state. It doesn't include changes that are uncommitted in your original working tree. Git-ignored files and dependencies might also be absent. For requirements and dependency setup, see [Prepare a worktree](/docs/agents/run/worktrees.md#prepare-a-worktree).

> [!CAUTION]
> Repository comparisons started from **Compare Models** use worktree sessions with **Allow all**, which skips tool approval prompts. Worktrees separate edits, not the agent's access to your machine or network. Review [approvals and permissions](/docs/agents/run/approvals.md) and [agent sandboxing](/docs/agents/run/agent-sandboxing.md) before you run a comparison.

## Ask an agent to run a comparison

`feature(agent-driven-model-comparisons)`

Ask an agent in an existing conversation to compare available models on a task and summarize the results. Agent comparison tools (`setting(sessions.chat.compareAgents.tools.enabled)`) and model comparison (`setting(sessions.chat.compareAgents.enabled)`) are on by default. Turn off `setting(sessions.chat.compareAgents.tools.enabled)` to disable agent-driven comparisons without affecting manual **Compare Models** runs. Comparisons inherit the conversation's workspace and permissions, and synthesis remains a separate, user-initiated action.

For example:

```prompt
Compare two available models on the task 'Suggest tests for a command-line calculator'.
Use a judge to evaluate their answers.
```

The comparison appears as a comparison group of peer sessions in the sessions list. Select **Open Comparison** in the agent's tool response to open the results.

## Compare the results

After the attempts finish, compare them manually or use the judge scorecard:

* Review the responses and, for repository comparisons, changed files for each attempt.
* Check whether each result meets the prompt's constraints. For code changes, also check that the implementation follows the repository's conventions.
* For code changes, run the relevant tests and checks in promising attempts.

If you configured a judge, evaluation starts automatically after the attempts finish. The scorecard includes a recommendation, time and token usage for each attempt, and expandable rationale with validation evidence. Select **Open Attempt N** to inspect an attempt's full session.

Token values can be lower bounds rather than complete totals. The scorecard doesn't measure credit or currency costs.

![Screenshot showing the judge scorecard with the recommended attempt, time and token usage, validation evidence, and Synthesize action.](../images/compare-models/bake-off-results.png)

> [!IMPORTANT]
> A judge's assessment isn't proof that a result is correct. Verify the evidence. For code changes, review the code and run the project's tests before you integrate a result.

## Synthesize a combined result

If you configured both a judge and a synthesizer, select **Synthesize** after reviewing the verdict. Add optional instructions to focus the synthesis on specific strengths, constraints, or corrections.

The synthesizer uses the judge verdict and strengths from the attempts to create a new grouped session. For repository comparisons, it produces a new implementation in another isolated worktree. For folderless comparisons, it combines the responses into a new answer. It doesn't modify the original attempts or your working tree.

Synthesis doesn't automatically merge code changes. Review and validate the combined result separately.

## Continue with a result

Open the attempt or synthesized session that you want to continue. For a folderless comparison, continue the conversation in the chat you choose. For code changes, review all changed and untracked files, run the relevant tests, and make any needed revisions.

When a repository result is ready, follow the [agent change review and worktree integration workflow](/docs/agents/run/review-code-edits.md). Comparison doesn't automatically merge, push, or create a pull request for the selected result.

To clean up a completed comparison, select **Mark All as Done** on its comparison group and confirm to archive its sessions and remove the comparison group. Select **Undo** to restore the group and its sessions together.

Each attempt, judge evaluation, and synthesis is separate model work. Consider the additional model usage when you choose the number of attempts and whether to enable evaluation or synthesis.

## Related resources

* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md)
* [Use Git branches and worktrees](/docs/sourcecontrol/branches-worktrees.md)
