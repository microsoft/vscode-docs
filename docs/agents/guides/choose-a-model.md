---
ContentId: e0f478a1-d3e4-4d38-b312-f292b6a2c748
DateApproved: 12/18/2026
MetaDescription: Choose an AI model for coding tasks in {% data variables.product.prodname_vscode_shortname %}. Balance quality, speed, and AI credit usage.
MetaSocialImage: ../images/compare-models/bake-off-results.png
Keywords:
- copilot
- model selection
- best model for a task
- compare models
- Copilot Fusion
- AI credits
---

# Choose a model for your task

For everyday coding, explanations, and routine changes with {% data variables.product.prodname_copilot_short %}, start with **Copilot Fusion** at **Standard** when offered. If your model picker shows **Auto** instead, select **Auto**. Consider **Fusion High** for substantial tasks where additional review is worth extra time and AI credits. Choose an individual model when you need a specific capability or direct control over its configuration.

This guide helps you match a task to a starting option, decide whether the result meets your needs, and compare alternatives only when worthwhile. You don't need a repository, working tests, or a comparison run to choose a model.

The automatic options below apply to the [{% data variables.product.prodname_copilot_short %} harness](/docs/agents/run/agent-harnesses.md#copilot) in the {% data variables.copilot.chat_view %} or {% data variables.copilot.agents_window %}. Available models and Fusion effort levels depend on your account and organization policies. Other harnesses offer their own model choices.

## Choose for your task and priorities

Use your task and constraints to choose a starting point, rather than looking for one model that's best at everything.

| Your task or priority | Start with |
|---|---|
| Everyday coding, explanations, tests, or routine changes | **Fusion Standard**, which selects one model and balances quality, cost, and response time. To choose a model yourself, see the [current general-purpose model recommendations](https://docs.github.com/en/copilot/reference/ai-models/model-comparison#task-general-purpose-coding-and-writing). |
| A difficult bug, a multi-file change, or architectural planning | Consider **Fusion High** when additional model review is worth the extra time and credits. For an individual model, see the [current reasoning and debugging recommendations](https://docs.github.com/en/copilot/reference/ai-models/model-comparison#task-deep-reasoning-and-debugging). |
| Particularly demanding reasoning or thorough analysis | Consider **Fusion Max**, when available. Reserve it for work where the additional capability is worthwhile, and still validate the result. |
| Fast responses and low usage costs for small, repetitive tasks | Choose an available model from the [current recommendations for fast, simple tasks](https://docs.github.com/en/copilot/reference/ai-models/model-comparison#task-fast-help-with-simple-or-repetitive-tasks). |
| Understanding a screenshot, diagram, or other visual input | Choose a model that supports image input from the [current visual-task recommendations](https://docs.github.com/en/copilot/reference/ai-models/model-comparison#task-working-with-visuals-diagrams-screenshots). |
| Working with a large amount of source material | Start with focused [workspace context](/docs/agents/reference/workspace-context.md) and the model's normal context size. If the task requires more material at once, choose a model with [extended context support](https://docs.github.com/en/copilot/reference/ai-models/supported-models#models-with-extended-capabilities) and configure its context size. A larger window doesn't automatically include your whole repository. |

Select **Copilot Fusion** and its effort level in the model picker. Fusion Standard selects one model for a task. High and Max can add model calls for drafting, review, and revision, which can increase time and credit usage. Learn how to [configure Fusion or Auto](/docs/agent-customization/automatic-model-selection.md).

If the picker offers **Auto** rather than Fusion, use Auto to select one model per request. You don't need to find or enable Fusion to start your task.

## Choose an individual model

Choose an individual model when you need a specific input capability, want to control its configuration, or already prefer its results for your work. The task links above lead to named recommendations maintained in the {% data variables.product.prodname_github %} documentation.

Select an available candidate in the [model picker](/docs/agent-customization/language-models.md#change-the-model-for-chat). Check its capabilities and pricing, and start with its recommended thinking effort and normal context size. Higher effort or a larger window isn't automatically better for your task.

If a recommended model isn't listed, check [model availability for your plan and interface](https://docs.github.com/en/copilot/reference/ai-models/supported-models) and your organization's policies. For models accessed through your own API key or another harness, that provider's availability and billing apply.

The chat model doesn't control every AI feature. To change inline suggestions or utility models, see [models for other features](/docs/agent-customization/language-models.md#configure-models-for-other-features).

## Decide whether the result meets your needs

The best choice for your task is one that produces an acceptable result within your time and usage budget. Review the result using these checks:

| Check | What to consider |
|---|---|
| Correctness | Check the result against your requirements. For code changes, review the diff and run relevant tests. Reject incorrect results, even if they are faster or cheaper. |
| Maintainability | Prefer focused changes that follow your project's conventions and don't require unrelated dependencies or edits. |
| Time and effort | Include your review, follow-up prompts, and manual corrections, not only the initial response time. |
| Cost | [Monitor reported AI credit usage](/docs/agents/guides/optimize-usage.md#monitor-your-usage), including retries and corrections. A low token rate doesn't guarantee a lower total task cost. |

If the result meets your needs, keep using that approach. No further comparison is required. If it misses your requirements, check the prompt, context, and project setup before changing models. Use [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md) to choose a recovery action.

## Compare alternatives when worthwhile

Compare models when two candidates both look suitable, results remain unsatisfactory, or a recurring task justifies evaluating quality, time, and cost. You don't need to compare models before starting ordinary work.

Choose a bounded, representative task with a result you can check. Start with two or three candidates and keep the prompt, project state, instructions, tools, and permissions the same. If you change harnesses too, you're comparing complete agent setups rather than only models.

Follow [Compare models side by side](/docs/agents/run/compare-models.md) for the {% data variables.copilot.agents_window %} workflow, including Fusion, optional judging, and synthesis. It supports response-only comparisons without a repository and code comparisons in isolated worktrees. That article also covers [separate-session comparisons](/docs/agents/run/compare-models.md#compare-in-separate-sessions) for Auto or the editor {% data variables.copilot.chat_view %}.

## Reuse a choice for recurring work

Try a promising option on another representative task before treating it as your default. One successful attempt doesn't establish the best model for every task.

* [Pin a favorite model](/docs/agent-customization/language-models.md#pin-favorite-models) to keep it accessible in the picker.

* If you already prefer different models for recurring task types, [create a model router](/docs/agent-customization/automatic-model-selection.md#use-model-routers) `feature(model-routers)` to reuse those choices.

Revisit your choice when your tasks, available models, or pricing change.

## Related resources

* [Understand language models](/docs/agents/concepts/language-models.md)
* [Find prompt examples](/docs/agents/guides/prompt-examples.md)
