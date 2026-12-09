---
ContentId: 9f84b21e-5b76-4c3a-a5dd-2021ab343f1f
DateApproved: 12/9/2026
MetaDescription: Add and run tests for existing code with an agent in {% data variables.product.prodname_vscode_shortname %}, using Test Explorer, coverage, and diff review.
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

Adding tests to an existing codebase involves more than generating test code. You need to find which production paths lack coverage, reconcile requirements with existing callers, isolate external dependencies without mocking away the logic under test, and verify that assertions catch regressions.

In this guide, you pair an agent in the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) with {% data variables.product.prodname_vscode %}'s built-in testing tools, test coverage, and test result attachments to add and validate tests for existing code in your own repository. Start with one under-tested module, then expand coverage after you verify the first set of tests.

The walkthrough uses the {% data variables.product.prodname_copilot_short %} harness in the {% data variables.copilot.chat_view %} to collaborate alongside your editor and Test Explorer. To compare this approach with delegating higher-level tasks in the {% data variables.copilot.agents_window %}, see [Choose how you work](/docs/agents/overview.md#choose-how-you-work).

<!-- TODO: Capture and add a walkthrough demo video showing testing existing code in the Chat view: inspecting test coverage gaps, adding unit tests for filterPosts and postService without changing production code, running tests with the built-in Run tests tool and handing off a failure via Test Results / Add to Chat, reviewing the working-set diff, and verifying updated coverage. -->

## Prerequisites

**Project:** Your repository. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.chat_view %}.

* [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md).
* Open a trusted repository in {% data variables.product.prodname_vscode_shortname %} with its dependencies and test runtime installed.

* Commit or stash unrelated work and create a [development branch](/docs/sourcecontrol/branches-worktrees.md) before making edits.

* Review the [recommended security baseline](/docs/agents/run/security.md#recommended-security-baseline) before letting an agent run commands on an existing repository.

* Install a [testing extension](/docs/debugtest/testing.md#extensions-for-testing) for your language or framework. Without a testing extension, or in isolated Git worktrees, standalone remote agent host sessions, and cloud sessions, the agent runs your project's test command in the shell instead.

## 1. Identify the testing setup and baseline

Reuse the project's test framework, helpers, and conventions instead of introducing a new runner. Running a baseline first ensures you can separate pre-existing failures from problems introduced by new tests.

1. Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) (`kb(workbench.action.chat.open)`), start a new chat, and keep **{% data variables.product.prodname_copilot_short %}** as the **Session Target**, **Agent** as the role, and **Manual permissions** enabled.

    > [!TIP]
    > If you plan to run tests and coverage repeatedly, consider switching to [**{% data variables.copilot.assisted_permissions_caps %}**](/docs/agents/run/approvals.md#permission-levels) so routine test runs can proceed without interrupting you on every iteration while higher-risk commands still ask for confirmation.

1. Ask the agent to inspect the project before making changes:

    ```prompt
    Inspect this project's testing setup. Identify the test framework,
    test file locations, and commands for running a single test file,
    running the related suite, and collecting coverage. Note any required
    runtime, working directory, environment variables, or runner options,
    and cite one existing test file that shows the project's naming,
    assertion, and mocking conventions.
    Do not edit files or install dependencies.
    ```

1. Run the relevant existing tests as a baseline and record any pre-existing failures:

    * **With a testing extension:** Ask the agent to run the relevant test file or suite with the built-in **Run tests** tool, or run the tests yourself in Test Explorer.
    * **With a shell command:** Run the command directly in chat with a leading `!` (for example, `!npm test -- src/utils/filterPosts.test.ts`) to capture stdout, stderr, and exit status in the transcript without calling the agent, or ask the agent to run it under **Manual permissions**.

If the project has no tests yet, ask the agent to propose a framework and minimal setup first. Review the proposal before asking it to install dependencies or change configuration.

If tests pass in Test Explorer but fail in the agent's terminal, compare the runtime, working directory, environment variables, and runner options before changing tests or production code.

> [!TIP]
> To reuse your testing conventions and safeguards across sessions, see [Make the workflow repeatable](#6-make-the-workflow-repeatable).

## 2. Find untested behavior and agree on cases

Adding tests to existing code works best when you start from concrete coverage gaps and real callers rather than guessing what might be missing. Keep the scope to one module or boundary at a time so every test case remains straightforward to review.

1. Identify uncovered paths in your target module:

    * **Ask the agent to run coverage:** When your testing extension supports coverage in a matching local workspace, ask the agent to run the existing tests with coverage on your target files (using the **Run tests** tool in coverage mode) and summarize uncovered branches.
    * **Inspect coverage in the editor:** Run tests with coverage from Test Explorer, review uncovered lines in the **Test Coverage** view or the inline gutter overlay (`kb(testing.toggleInlineCoverage)`), and attach the run summary to chat with **Add Context** (`+`) > **Test Results**. Learn more about [adding test results context](/docs/chat/copilot-chat-context.md#add-test-results-context).

1. Attach the source files and a representative existing test as [context in your prompt](/docs/chat/copilot-chat-context.md#add-files-and-folders-as-context) (for example, `#filterPosts.ts`, `#postService.ts`, and an existing `.test.ts` file).

1. Describe the expected behavior from requirements or documented contracts, not only from reading the current code. Asking the agent to infer every expectation from the implementation risks locking in an existing bug.

    For example, suppose your blog app already has basic destination-search tests, but coverage shows untested branches in `src/utils/filterPosts.ts` and `src/services/postService.ts`. Adapt this prompt to your modules:

    ```prompt
    Based on the coverage results, existing callers, and existing tests,
    propose unit tests for src/utils/filterPosts.ts and
    src/services/postService.ts without editing files yet.

    Expected behavior:
    - Combined destination and author filtering ignores case and leading
      or trailing whitespace in the destination query.
    - Posts with missing optional metadata (such as author or destination)
      do not throw and are excluded only when a filter requires that field.
    - fetchFilteredPosts returns an empty array when the API returns no
      posts and surfaces a clear error when the fetch rejects.

    Stub only the HTTP fetch boundary in postService tests so the real
    filtering logic still executes. Separate documented requirements from
    observed current behavior, and flag any ambiguous edge cases or
    potential bugs before writing code.
    ```

1. Review the proposed cases before generating code. Confirm boundary inputs, error paths, and mocking boundaries, and explicitly decide how any ambiguous edge cases should behave so the agent doesn't invent requirements.

## 3. Add tests without changing production code

Keeping production code unchanged enables the new tests to expose existing defects and keeps bug fixes separate for review.

1. After you agree on the test cases, ask the agent to implement only the tests:

    ```prompt
    Add the agreed tests using the existing framework, test helpers, and
    file conventions. Stub only the external fetch boundary and exercise
    the real filtering logic. Keep expected results explicit rather than
    computing them with the code under test.
    Do not change production code, add dependencies, or refactor
    unrelated tests.
    ```

1. Inspect the generated tests in the editor. Check that they exercise the intended public entry points, assert observable outputs or error states, and keep expected values independent of the code under test.

If the agent edits a production file prematurely, undo that file in the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) or [restore the previous checkpoint](/docs/agents/run/review-code-edits.md#restore-a-checkpoint) and repeat the request with a narrower scope.

## 4. Run tests and investigate failures

Start with the smallest test selection that covers your new tests to get fast feedback and isolate failures.

1. Ask the agent to run the new tests and classify any failures without editing code yet:

    ```prompt
    Run the new test file using the built-in Run tests tool if available,
    or the project's test command otherwise. Report the pass, fail, and
    skip counts. If any test fails, explain whether the cause is test
    setup, an incorrect expectation, or a possible implementation bug.
    Do not edit production code or weaken assertions to make tests pass.
    ```

1. Review tool approval prompts before approving commands. If a required environment or service isn't available to the agent, run the command yourself (or with `!` in chat) and treat unexecuted tests as unverified.

1. Classify each failure before accepting any edit:

    * **Test setup problem**: Fix imports, fixtures, mocks, or runner configuration, then rerun the tests.
    * **Incorrect expectation**: Compare the assertion against the agreed requirements and callers before updating the test.
    * **Implementation bug**: Keep the failing test as evidence of the defect and fix the production code in a separate step (or follow [Debug and fix a bug with an agent](/docs/agents/guides/fix-a-bug-with-agents.md)).

After the targeted tests pass, run the related test suite to check for regressions or unintended interactions with existing tests.

### Hand off failing tests from Testing UI to chat

When you run tests in Test Explorer or the editor in a local Editor-window session, choose between two Testing UI handoffs depending on whether you want diagnosis first or an immediate fix attempt:

* **Attach without sending (diagnose first):** Select **Add Context** (`+`) > **Test Results** in chat to pick an individual failing test, all failing tests from the latest run, or a recent test run summary. You can also right-click a test or failure in **Test Explorer**, **Test Results**, **Failure Peek**, or the **editor gutter** and select **Add to Chat**. Both options attach structured test result chips and focus the chat input without sending, so you can ask the agent to diagnose the failure without modifying production code.

* **Investigate, fix, and rerun in one step:** Select **Fix Test Failure** (sparkle icon) on a failing test in **Test Explorer**, **Test Results**, or **Failure Peek**, or choose the **Fix Test Failure** Quick Fix in the editor. This attaches the failure snapshot to the active local chat session and submits a prompt asking the agent to determine whether the cause is an implementation bug, test setup issue, or incorrect expectation, apply a fix, and rerun the test with **Run tests**. Review whether the resulting diff modifies the test or production code before keeping it.

For details on test result chips and supported session types, see [Add test results context](/docs/chat/copilot-chat-context.md#add-test-results-context).

## 5. Review assertions, mocks, and coverage

Before keeping or committing the new tests, inspect both the code diff and the actual test output:

1. Step through modified and new files with the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) above the chat input, selecting **Keep** or **Undo** as you verify each edit, then check the full diff in the **Source Control** view.

1. Verify test quality against your checklist:

    * **Requirements match:** Each assertion checks an agreed behavior, boundary, or error path rather than only confirming that execution completes.
    * **Clean mocking boundary:** Mocks stop at external collaborators (such as the HTTP fetch call in `postService.ts`) and don't replace the production logic under test (such as `filterPosts`).
    * **Test isolation:** Tests don't depend on live services, shared mutable state, execution order, or brittle timing unless explicitly intended.
    * **Scope and results:** Production files and unrelated tests remain unchanged, and actual test output confirms no skipped cases or silently weakened assertions.

1. For complex suites or subtle mocks, optionally ask for a read-only second opinion with [Rubber Duck](/docs/agents/run/review-code-edits.md#get-a-second-opinion-with-rubber-duck) `feature(rubber-duck)`:

    ```prompt
    /rubber-duck Review the new tests for tautological assertions,
    over-mocking that hides real behavior, missing error or boundary
    cases, and accidental changes to production code.
    ```

1. Rerun tests with [test coverage](/docs/debugtest/testing.md#test-coverage) (in Test Explorer or via the agent's **Run tests** tool in coverage mode) to confirm that the targeted branches now execute and identify what to cover next. Coverage shows which lines ran, not whether the assertions are strong enough to catch bugs.

## 6. Make the workflow repeatable

{% action-card title="Save your project's testing conventions" display="sidebar" %}
Store test commands, mocking boundaries, and assertion safeguards in workspace instructions so every agent session starts with the right rules.

* [Open Instructions in {% data variables.product.prodname_vscode_shortname %}](vscode://chat-customizations/open?page=instructions)
* [Configure AI for your codebase](/docs/agents/guides/customize-copilot-guide.md)
{% /action-card %}

Save your project's test framework, targeted test commands, mocking conventions, and assertion safeguards in workspace instructions so you don't repeat them in every chat.

1. Run **Chat: Open Customizations** from the Command Palette (`kb(workbench.action.showCommands)`) and select **Instructions** in the Agent Customizations editor.

1. Open your existing workspace instructions, or select `+` next to **Workspace** to create project-wide instructions (or [file-scoped instructions](/docs/agent-customization/custom-instructions.md#apply-instructions-to-specific-files-or-tasks) targeting your test files, such as `**/*.test.ts`).

1. Add your verified test commands, preferred test helpers, mocking boundaries, and safeguards such as:

    ```markdown
    * Do not delete or weaken assertions, skip tests, or change expected
      values solely to make failing tests pass.
    * If a test fails, classify whether the cause is test setup, an
      incorrect expectation, or an implementation bug before changing code.
    * Stub external I/O boundaries only. Do not mock the module under test.
    * Run the relevant tests after changes and report pass, fail, skip
      counts, and any checks that could not run.
    ```

1. Save the instructions in version control and [verify them in a new chat](/docs/agent-customization/custom-instructions.md#verify-your-instructions).

If you prefer to create instructions files manually, add them to `.github/copilot-instructions.md` or `AGENTS.md` at the repository root. Instructions guide the agent but don't enforce file boundaries, so keep reviewing the diff and actual test results.

## Next steps

* Follow a complete workflow to [debug and fix a bug with an agent](/docs/agents/guides/fix-a-bug-with-agents.md).
* Practice [test-driven development with AI](/docs/agents/guides/test-driven-development-guide.md), with review checkpoints between writing a failing test, implementing behavior, and refactoring.
* Try [validating web apps with browser agent tools](/docs/agents/guides/browser-agent-testing-guide.md).
