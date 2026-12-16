---
ContentId: 9f84b21e-5b76-4c3a-a5dd-2021ab343f1f
DateApproved: 12/15/2026
MetaDescription: Add tests for existing code and diagnose failing tests with an agent in {% data variables.product.prodname_vscode_shortname %}, using Test Explorer, coverage, and diff review.
MetaSocialImage: ../images/agents-overview/chat-view-expanded.png
Keywords:
- ai
- agents
- testing
- test explorer
- test coverage
- unit tests
- chat view
---
# Test existing code with AI

Adding reliable tests to an existing codebase involves more than generating test code. You need to target the right behavior, isolate external dependencies without mocking away the logic under test, separate real bugs from test setup issues, and verify that assertions actually catch regressions.

In this guide, you pair an agent in the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) with {% data variables.product.prodname_vscode %}'s built-in testing tools, test coverage, and test result attachments to cover recent changes, close coverage gaps, and investigate failing tests in your own repository.

The walkthrough uses the {% data variables.product.prodname_copilot_short %} harness in the {% data variables.copilot.chat_view %} so you can work alongside your editor and Test Explorer. To compare this approach with delegating higher-level tasks in the {% data variables.copilot.agents_window %}, see [Choose how you work](/docs/agents/overview.md#choose-how-you-work).

<video src="images/test-code-with-ai/test-code-with-ai-demo-2026121001.mp4" title="Video showing testing existing code in the {% data variables.copilot.chat_view %}: running coverage in Test Explorer, attaching Test Results to propose test cases, adding tests without changing production code to expose a bug, handing off the failing test via Add to Chat to fix it, reviewing the Working Set diff, and verifying updated coverage." controls muted></video>

## Prerequisites

**Project:** Your repository. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.chat_view %}.

* [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md).
* Open a trusted repository in {% data variables.product.prodname_vscode_shortname %} with its dependencies and test runtime installed.
* Commit or stash unrelated work and create a [development branch](/docs/sourcecontrol/branches-worktrees.md) before making edits.
* Review the [recommended security baseline](/docs/agents/run/security.md#recommended-security-baseline) before letting an agent run commands on an existing repository.
* Install a [testing extension](/docs/debugtest/testing.md#extensions-for-testing) for your language or framework. Without a testing extension, or in isolated Git worktrees, standalone remote agent host sessions, and cloud sessions, the agent runs your project's test command in the shell instead.

## Choose your starting point

You don't need to follow every step in order. Start from the situation you have right now:

| Your goal | Where to start |
|-----------|----------------|
| Cover uncommitted changes or a branch before opening a pull request | Start at [Scope what to test and agree on cases](#1-scope-what-to-test-and-agree-on-cases) and ask the agent to inspect your Git diff or branch. |
| Close coverage gaps on an under-tested module | Start at [Scope what to test and agree on cases](#1-scope-what-to-test-and-agree-on-cases) using Test Explorer coverage or the agent's coverage run. |
| Diagnose or fix a failing test | Jump to [Investigate failing tests](#3-investigate-failing-tests) to hand off the failure from Testing UI to chat. |
| Explore an unfamiliar repository or set up tests from scratch | Start with [Check the testing setup (optional)](#check-the-testing-setup-optional). |

## Check the testing setup (optional)

Skip this section if you already know how your project runs tests and your current suite passes.

If you're working in an unfamiliar repository or haven't run tests recently, establish the test command and baseline first so you can separate pre-existing failures from new ones:

1. Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) (`kb(workbench.action.chat.open)`), start a new chat, and keep **{% data variables.product.prodname_copilot_short %}** as the **Session Target**, **Agent** as the role, and **Manual permissions** enabled.

1. Ask the agent to inspect the existing setup before changing files:

    ```prompt
    Inspect how this project runs tests. Identify the framework, test file
    locations, and commands for a single test file, related suite, and
    coverage. Point to one existing test file that shows our naming,
    assertion, and mocking conventions. Do not edit files or install
    dependencies.
    ```

1. Run the relevant existing tests as a baseline and note any pre-existing failures. You can run them in Test Explorer, ask the agent to run them, or run a command directly in chat with a leading `!` (for example, `!npm test -- path/to/file.test.ts`) to capture stdout, stderr, and the exit status without calling the agent.

If the project has no test framework yet, ask the agent to propose a minimal setup and review it before installing dependencies or changing configuration.

If tests pass in Test Explorer but fail in the agent's terminal, compare the runtime version, working directory, environment variables, and runner flags before modifying tests or production code.

## 1. Scope what to test and agree on cases

Keep the scope to one changed area or module at a time so every test case is fast to review. Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) (`kb(workbench.action.chat.open)`) with **{% data variables.product.prodname_copilot_short %}** as the **Session Target** and **Agent** as the role.

> [!TIP]
> If you plan to run tests and coverage repeatedly, consider switching from **Manual permissions** to [**{% data variables.copilot.assisted_permissions_caps %}**](/docs/agents/run/approvals.md#permission-levels) so routine test runs proceed without interrupting you while higher-risk commands still ask for confirmation.

1. Identify the behavior that lacks tests:

    * **From recent changes:** Ask the agent to inspect your uncommitted changes or current branch with Git (or attach a pull request with **Add Context** (`+`) > **Pull Request**) and list changed branches or edge cases that don't have tests yet.
    * **From coverage in chat:** In a local workspace with a testing extension that supports coverage, ask the agent to run the existing tests with coverage on your target files and summarize uncovered branches.
    * **From Test Explorer coverage:** Run tests with coverage in Test Explorer, inspect uncovered lines in the **Test Coverage** view or the inline gutter overlay (`kb(testing.toggleInlineCoverage)`), and attach the run summary with **Add Context** (`+`) > **Test Results**. Learn more about [adding test results context](/docs/chat/copilot-chat-context.md#add-test-results-context).

1. Attach the target source files and one representative existing test as [context in your prompt](/docs/chat/copilot-chat-context.md#add-files-and-folders-as-context) (for example, `#filterPosts.ts`, `#postService.ts`, and an existing `.test.ts` file) so the agent reuses your project's helpers and structure.

1. State the expected behavior from requirements, tickets, or existing callers rather than letting the agent infer every expectation from the current implementation. Inferring expectations solely from code risks locking in an existing bug.

    For example, suppose your blog app already has basic destination-search tests, and you want to cover combined filtering, missing optional metadata, and HTTP errors in `src/utils/filterPosts.ts` and `src/services/postService.ts`. Adapt this prompt to your codebase:

    ```prompt
    Look at the coverage gaps, callers, and existing tests for
    src/utils/filterPosts.ts and src/services/postService.ts, and propose
    test cases before editing files.

    Expected behavior:
    - Destination and author filters combine case-insensitively and ignore
      leading or trailing spaces in the destination query.
    - Posts missing optional metadata (author or destination) never throw
      and are excluded only when a filter requires that field.
    - fetchFilteredPosts returns an empty array when the API returns no
      posts and surfaces a clear error when the request fails.

    Tell me what external boundary to stub so the real filtering logic
    still runs, and flag any ambiguous edge cases or likely bugs before
    writing code.
    ```

1. Review the proposed cases before generating tests. Confirm boundary inputs, error paths, and any ambiguous edge cases so the agent doesn't invent requirements.

### Handle real-world dependencies and test boundaries

Production code often interacts with databases, clocks, filesystems, HTTP APIs, or UI state. Before generating tests, check whether unit tests with mocks are the right fit:

* **Mock at external boundaries, not internal helpers:** Stub network requests, clocks, environment variables, or third-party clients so the production logic under test still executes.
* **Choose an integration test when wiring is the risk:** If a function is thin glue around a database query, HTTP route, or middleware chain, a unit test with five mocks proves little. Prefer a focused integration test against a test database or fixture, or [validate interactive web UI flows with browser agent tools](/docs/agents/guides/browser-agent-testing-guide.md).
* **Add a small seam when legacy code resists testing:** If hard-coded dependencies (such as direct database calls, global state, or `Date.now()`) force brittle module mocks, ask the agent to extract a minimal seam (for example, passing a client or clock parameter) in a separate refactor before adding tests.

## 2. Add and run the tests

Keep production code unchanged while adding tests so new tests can expose real defects and bug fixes stay in their own reviewable diff.

1. Once you agree on the cases, ask the agent to write the tests and run them in one pass:

    ```prompt
    Add the agreed tests using our existing framework, test helpers, and
    file conventions. Stub only the HTTP fetch boundary so the real
    filtering logic runs, and keep expected values explicit.

    Run the new test file and report pass, fail, and skip counts. Do not
    edit production code, add dependencies, or weaken assertions. If any
    test fails, stop and explain why instead of changing code.
    ```

1. Review tool approval prompts before approving commands. When a testing extension discovers your tests in a matching local workspace, the agent uses the built-in **Run tests** tool automatically and falls back to your test command otherwise. If the test requires a local database, credentials, or environment the agent can't reach, run the command yourself (or with `!` in chat) and treat unexecuted tests as unverified.

1. If the agent edits a production file prematurely, undo that file in the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) or [restore the previous checkpoint](/docs/agents/run/review-code-edits.md#restore-a-checkpoint) and repeat the request with a narrower scope.

1. After the targeted tests pass, run the related test suite to check for regressions or shared-state interactions with existing tests.

## 3. Investigate failing tests

Whether a newly written test fails or an existing test breaks after a code change, classify the failure before accepting any edit:

* **Test setup or environment problem:** Missing imports, stale fixtures, incorrect mock setup, or runner configuration. Fix the test setup and rerun.
* **Incorrect expectation:** Compare the assertion against documented requirements and real callers before updating the test.
* **Implementation bug:** Keep the failing test as evidence of the defect and fix production code in a separate step, or follow [Debug and fix a bug with an agent](/docs/agents/guides/fix-a-bug-with-agents.md).
* **Flaky test:** If a test passes on rerun or fails only in a full suite, look for wall-clock time, timezones, async race conditions, or shared mutable state across tests. Ask the agent to isolate the nondeterminism and rerun the test multiple times.

### Hand off failing tests from Testing UI to chat

When you run tests in Test Explorer or the editor in an editor-window {% data variables.copilot.chat_view %} session, choose between two Testing UI handoffs depending on whether you want diagnosis first or a direct fix attempt:

| Need | How to hand off | What happens |
|------|-----------------|--------------|
| Diagnose first without editing code | Select **Add Context** (`+`) > **Test Results** in chat, or right-click a test or result in **Test Explorer**, **Test Results**, **Failure Peek**, or the **editor gutter** and select **Add to Chat**. | Attaches structured test result chips and file location and focuses chat without sending, so you can ask for diagnosis before any code changes. |
| Investigate, fix, and rerun in one step | Select **Fix Test Failure** (sparkle icon) on a failing test in **Test Explorer**, **Test Results**, or **Failure Peek**, or choose the **Fix Test Failure** Quick Fix in the editor. | Attaches the failure snapshot to the active chat session and sends a prompt to diagnose, apply a fix, and rerun the test. Review whether the diff edits the test or production code before keeping it. |

For details on test result chips and supported session types, see [Add test results context](/docs/chat/copilot-chat-context.md#add-test-results-context).

## 4. Review test quality and coverage

Passing tests and high coverage numbers don't guarantee that assertions catch real bugs. Inspect both the code diff and actual test output before committing.

1. Step through modified and new files with the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) above the chat input, selecting **Keep** or **Undo** as you verify each edit, then check the full diff in the **Source Control** view.

1. Check the diff for common AI testing traps:

    * **Implementation mirroring:** Assertions that check internal mock call counts or compute expected values with the same helper logic under test. Prefer explicit expected values and observable outputs or error states.
    * **Over-mocking:** Stubs that replace the real unit under test (such as mocking `filterPosts` instead of only the HTTP boundary in `postService.ts`).
    * **Weakened or skipped checks:** Skipped cases, overly loose matchers (such as checking only that a value is defined), or changed expectations added to force a passing run.
    * **Hidden flakiness or side effects:** Reliance on live services, current timestamps, execution order, or uncleaned mocks.

1. For critical paths, verify that at least one key assertion actually catches a broken behavior (for example, by checking how it fails when a required condition is inverted) rather than assuming a green test is meaningful.

1. For complex suites or subtle mocks, optionally ask for a read-only second opinion with [Rubber Duck](/docs/agents/run/review-code-edits.md#get-a-second-opinion-with-rubber-duck) `feature(rubber-duck)`:

    ```prompt
    /rubber-duck Review the new tests for tautological assertions,
    over-mocking that hides real behavior, missing error or boundary
    cases, and accidental changes to production code.
    ```

1. Rerun tests with [test coverage](/docs/debugtest/testing.md#test-coverage) (in Test Explorer or by asking the agent to run coverage) to confirm that the targeted branches now execute and decide what to cover next.

## 5. Save your testing conventions

{% action-card title="Save your project's testing conventions" display="sidebar" %}
Store test commands, mocking boundaries, and assertion safeguards in workspace instructions so every agent session starts with the right rules.

* [Open Instructions in {% data variables.product.prodname_vscode_shortname %}](vscode://chat-customizations/open?page=instructions)
* [Configure AI for your codebase](/docs/agents/guides/customize-copilot-guide.md)
{% /action-card %}

Save your project's test framework, targeted commands, and mocking conventions in workspace instructions so you don't repeat them in every chat.

1. Run **Chat: Open Customizations** from the Command Palette (`kb(workbench.action.showCommands)`) and select **Instructions** in the Agent Customizations editor.

1. Open your existing workspace instructions, or select `+` next to **Workspace** to create project-wide instructions (or [file-scoped instructions](/docs/agent-customization/custom-instructions.md#apply-instructions-to-specific-files-or-tasks) targeting test files such as `**/*.test.ts`).

1. Add your verified test commands, preferred fixtures or helpers, mocking boundaries, and safeguards such as:

    ```markdown
    * Do not delete or weaken assertions, skip tests, or change expected
      values solely to make failing tests pass.
    * When a test fails, classify whether the cause is test setup, an
      incorrect expectation, flakiness, or an implementation bug before
      editing code.
    * Stub external boundaries (network, clock, filesystem) only. Do not
      mock the module under test.
    * Run the relevant tests after changes and report pass, fail, skip
      counts, and any checks that could not run.
    ```

1. Save the instructions in version control and [verify them in a new chat](/docs/agent-customization/custom-instructions.md#verify-your-instructions).

If you prefer to create instructions files manually, add them to `.github/copilot-instructions.md` or `AGENTS.md` at the repository root. Instructions guide the agent but don't enforce file boundaries, so keep reviewing the diff and actual test output.

## Next steps

* Follow a complete workflow to [debug and fix a bug with an agent](/docs/agents/guides/fix-a-bug-with-agents.md).
* Practice [test-driven development with AI](/docs/agents/guides/test-driven-development-guide.md), with review checkpoints between writing a failing test, implementing behavior, and refactoring.
* Try [validating web apps with browser agent tools](/docs/agents/guides/browser-agent-testing-guide.md).
