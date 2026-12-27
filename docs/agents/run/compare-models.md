---
ContentId: 924a518d-d9de-4f32-aaf4-b16919f0e66b
DateApproved: 12/18/2026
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

# Compare models side by side

Run the same prompt with multiple models or agent harnesses in the {% data variables.copilot.agents_window %}, then compare their responses or implementations side by side. Use a folderless chat to compare ideas and plans, or a Git repository to compare code changes in isolated worktrees. Choose the strongest attempt or synthesize a combined result from the best parts of several attempts.

Model comparison is available only in the {% data variables.copilot.agents_window %}. It isn't available in the editor {% data variables.copilot.chat_view %}.

To choose a starting model or decide whether a comparison is worthwhile, see [Choose a model for your task](/docs/agents/guides/choose-a-model.md).

## Prerequisites

Before you start, make sure you have:

* Met the [{% data variables.copilot.agents_window %} prerequisites](/docs/agents/run/agents-window.md#open-the-agents-window).
* Access to an eligible Agent Host harness.

For a folderless comparison, use a harness that supports [quick chats](/docs/agents/run/agents-window.md#start-a-quick-chat). Folderless comparisons run independent chats without worktrees.

For a code comparison, use a trusted Git repository with at least one commit and a Git remote, and make sure the relevant tests run. Each attempt works in its own worktree based on committed code, without your uncommitted changes. Commit the starting code and project instructions before comparing. Git-ignored files and dependencies might also be absent. See [Prepare a worktree](/docs/agents/run/worktrees.md#prepare-a-worktree) for requirements and dependency setup.

The models and harnesses available for comparison depend on your setup, credentials, and enterprise policies. Learn how to [configure and choose an agent harness](/docs/agents/run/agent-harnesses.md).

## Configure a comparison

Model comparison is on by default. If **Compare Models** isn't shown for an eligible new session, check that `setting(sessions.chat.compareAgents.enabled)` is enabled in **Settings**.

Start with two or three candidates. Each attempt, judge evaluation, and synthesis is separate model work and adds to your usage.

1. In the {% data variables.copilot.agents_window %}, select **New**, and then select the Git repository for the task. To compare responses without a repository, [start a quick chat](/docs/agents/run/agents-window.md#start-a-quick-chat) instead.

1. Open the model picker and select **Compare Models** (scale icon).

    ![Screenshot showing the model picker with the Compare Models option selected.](../images/compare-models/compare-models-icon.png)

1. Add between two and 10 models.

    Choose from the models available to your agent harnesses. When available, you can mix {% data variables.product.prodname_copilot_short %}, {% data variables.product.prodname_anthropic_claude %}, and {% data variables.product.prodname_openai_codex %} attempts. [Copilot Fusion](/docs/agent-customization/automatic-model-selection.md#use-copilot-fusion) and its supported effort tiers are also available. **Auto** isn't available for comparisons.

    For models that support thinking effort, open the model's details and use **Compare at another effort** to add another attempt of that model with a different effort level.

1. Optionally select **Configure Judge**, and then choose a judge model to evaluate the attempts automatically.

1. To combine results later, select **Configure Synthesis** and choose a synthesizer model.

    Configure the judge and synthesizer before you run the comparison. Without a judge, compare the attempts manually. Synthesis requires both a judge and a synthesizer.

1. Select **Done**. To compare attempts without a judge or synthesizer, select **Done** directly after choosing the attempts.

## Run the same task across attempts

Enter one bounded prompt that gives every attempt the same goal and success criteria. Keep the starting code, project instructions, tools, and permissions the same when evaluating models. If you change harnesses too, you're comparing complete agent setups rather than only models. For a repository comparison, use a coding task such as:

```prompt
Require a display name of 1 to 50 characters in the profile form.
Reject whitespace-only names and show an inline validation error.
Preserve the existing styling and behavior of other fields.
Add tests for valid, empty, whitespace-only, and overlong names.
Run <test-command> and report the results, including anything you couldn't verify.
```

Replace the example with a task from your project and its actual test command.

For a folderless comparison, ask a question or request a plan, such as outlining the trade-offs between two API designs.

> [!CAUTION]
> Check the draft's permissions before launching. Comparisons preserve the selected permissions for each harness. **Allow all** skips tool approval prompts. Worktrees separate edits, not the agent's access to your machine or network. Review [approvals and permissions](/docs/agents/run/approvals.md) and [agent sandboxing](/docs/agents/run/agent-sandboxing.md) before you run a comparison.

![Screenshot showing a comparison prompt and the Run 2 Attempts button.](../images/compare-models/bake-off-multiple-attempts.png)

Select **Run N Attempts**, where `N` is the number of attempts you configured. All attempts start concurrently as independent sessions. The results appear in a tiled grid by default, where you can monitor each attempt and open its session.

![Screenshot showing two model comparison attempts running side by side in a grid.](../images/compare-models/bake-off-grid.png)

## Compare the results

After the attempts finish, compare them manually or use the judge scorecard:

* Review the responses and, for repository comparisons, changed files for each attempt.
* Check whether each result meets the prompt's constraints. For code changes, also check that the implementation follows the repository's conventions.
* For code changes, run the relevant tests and checks in promising attempts.

If you configured a judge, evaluation starts automatically after the attempts finish. The scorecard includes a recommendation, time and token usage for each attempt, and expandable rationale with validation evidence. Select **Open Attempt N** to inspect an attempt's full session.

Token values can be lower bounds rather than complete totals. The scorecard doesn't measure credit or currency costs.

![Screenshot showing the judge scorecard with the recommended attempt, time and token usage, and validation evidence.](../images/compare-models/bake-off-results.png)

> [!IMPORTANT]
> A judge's assessment isn't proof that a result is correct. Verify the evidence. For code changes, review the code and run the project's tests before you integrate a result.

### Check credit usage

For {% data variables.product.prodname_copilot_short %} attempts, inspect the reported per-request and session credit usage, including follow-up corrections. See [Monitor your usage](/docs/agents/guides/optimize-usage.md#monitor-your-usage) for the controls. Other harnesses use their providers' billing.

Account for judge and synthesis usage separately as comparison overhead, rather than adding it to one candidate's cost. Token totals aren't AI credit costs. If credit usage isn't shown, treat it as unknown, not zero.

## Synthesize a combined result

If you configured both a judge and a synthesizer, select **Synthesize** after reviewing the verdict. Add optional instructions to focus the synthesis on specific strengths, constraints, or corrections.

The synthesizer uses the judge verdict and strengths from the attempts to create a new grouped session. For repository comparisons, it produces a new implementation in another isolated worktree. For folderless comparisons, it combines the responses into a new answer. It doesn't modify the original attempts or your working tree.

Synthesis doesn't automatically merge code changes. Review and validate the combined result separately.

## Continue with a result

Open the attempt or synthesized session that you want to continue. For a folderless comparison, continue the conversation in the chat you choose. For code changes, review all changed and untracked files, run the relevant tests, and make any needed revisions.

When a repository result is ready, follow the [agent change review and worktree integration workflow](/docs/agents/run/review-code-edits.md). Comparison doesn't automatically merge, push, or create a pull request for the selected result.

## Ask an agent to run a comparison

`feature(agent-driven-model-comparisons)`

Ask an agent in an existing conversation to compare available models on a task and summarize the results. Both `setting(sessions.chat.compareAgents.tools.enabled)` and `setting(sessions.chat.compareAgents.enabled)` must be enabled and are on by default. Comparisons inherit the conversation's workspace and permissions. Synthesis remains a separate, user-initiated action.

For example:

```prompt
Compare two available models on the task 'Suggest tests for a command-line calculator'.
Use a judge to evaluate their answers.
```

Select **Open Comparison** in the agent's tool response to open the results.

## Compare in separate sessions

Use separate sessions to compare **Auto**, which isn't offered in **Compare Models**, or to compare results in the editor {% data variables.copilot.chat_view %}.

1. For code changes, create separate worktrees from the same starting commit and open each as its own workspace. Don't start a candidate from another attempt's changes. For response-only comparisons, no worktree is needed.
1. Start a fresh chat for each candidate. Keep the same harness, instructions, tools, permissions, and project setup.
1. Select the model or automatic option and note its configuration. Send the same prompt without including other attempts' answers.
1. Apply the [same review criteria](/docs/agents/guides/choose-a-model.md#decide-whether-the-result-meets-your-needs) to every result.

For Fusion or Auto, compare the complete result and usage, not an assumed underlying model.

## Related resources

* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md)
* [Use Git branches and worktrees](/docs/sourcecontrol/branches-worktrees.md)
