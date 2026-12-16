---
ContentId: b850af5c-5578-4981-a810-62050e0abfb8
DateApproved: 12/15/2026
MetaDescription: Debug and fix a bug or runtime failure in {% data variables.product.prodname_vscode_shortname %} by pairing an AI agent with the debugger, runtime tools, and regression tests.
MetaSocialImage: ../images/agents-overview/chat-view-expanded.png
Keywords:
- ai
- agents
- debugging
- bug fix
- runtime failure
- debugger
- breakpoints
- logpoints
- regression testing
- chat view
---
# Debug and fix a bug with an agent

Fixing a bug in an existing codebase requires real evidence, not guesses from reading a single file. Runtime failures such as crashes, unhandled exceptions, and corrupted state often depend on live data, environment settings, or call order that unit test fixtures miss.

In this guide, you pair an AI agent in the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) with {% data variables.product.prodname_vscode %}'s built-in test tools, debugger, and runtime inspection tools to reproduce a bug in your own repository, confirm the root cause, lock in a failing regression test, and verify a minimal fix.

<video src="images/fix-a-bug-with-agents/fix-a-bug-demo-2026120701.mp4" title="Video showing debugging and fixing a runtime failure in the {% data variables.copilot.chat_view %}: reproducing the TypeError, attaching the paused debug session as context, adding a regression test and minimal fix, reviewing the diff, and verifying the fix with tests and the integrated browser." controls muted></video>

## Prerequisites

**Project:** Your repository with a reproducible bug or runtime failure. **Harness:** {% data variables.product.prodname_copilot_short %}. **Interface:** {% data variables.copilot.chat_view %}.

* [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md).
* Open a trusted repository with a working build or test command. Install a [testing extension](/docs/debugtest/testing.md#extensions-for-testing) if you want the agent to run discovered tests in Test Explorer, and the [debugger extension](/docs/debugtest/debugging.md#debugger-extensions) for your runtime if you need live debugger inspection.
* Commit or stash unrelated work and create a [development branch](/docs/sourcecontrol/branches-worktrees.md) before making edits.
* Review the [recommended security baseline](/docs/agents/run/security.md#recommended-security-baseline) before letting an agent run commands on an existing repository.

## 1. Capture a reproduction and runtime evidence

Start by gathering concrete output from the failing behavior instead of describing the symptom from memory. In [{% data variables.product.prodname_copilot_short %} harness sessions](/docs/agents/run/agent-harnesses.md#copilot), provide evidence in whichever way fits the failure:

| Evidence source | How to share it in the {% data variables.copilot.chat_view %} |
|-----------------|---------------------------------------------------------------|
| Failing test in Test Explorer | Select **Add Context** (`+`) > **Test Results** in chat to attach failing tests or recent runs, or right-click a test or result in **Test Explorer**, **Test Results**, **Failure Peek**, or the **editor gutter** and select **Add to Chat** (without auto-sending). You can also ask the agent to run tests with the built-in **Run tests** tool, inspect recent failures with **Test failures**, or select **Fix Test Failure** (sparkle icon or editor Quick Fix) to send the failure directly to chat. Learn more about [adding test results context](/docs/chat/copilot-chat-context.md#add-test-results-context). |
| Running or paused debug session | Start debugging and select **Add Context** (`+`) > **Debug Session** to attach an active session snapshot, or right-click a session in **CALL STACK** or a variable, scope, or watch expression in **VARIABLES** or **WATCH** and select **Add to Chat**. Learn more about [adding debug session context](/docs/chat/copilot-chat-context.md#add-debug-session-context). |
| Failing command or test script | Run the command directly in chat with a leading `!` (for example, `!npm test`), which adds stdout, stderr, and the exit status to the transcript without calling the agent. Alternatively, ask the agent to run the reproduction command under **Manual permissions**. Learn more about [running terminal commands from chat](/docs/chat/chat-overview.md#run-terminal-commands-from-chat). |
| Stack trace, terminal output, or Debug Console output | Copy and paste the relevant error output directly into the chat prompt. Large pasted blocks attach cleanly as text context. |
| Saved log file | Select **Add Context** (`+`) > **Files** to [attach the log file from disk](/docs/chat/copilot-chat-context.md#attach-files-from-disk), even if it sits outside your workspace. |
| Web application runtime errors | Open the app in the [integrated browser](/docs/debugtest/integrated-browser.md#add-context-to-ai-chat) and select **Add to Chat** > **Add Console Logs to Chat**. |
| {% data variables.product.prodname_github %} issue | Paste the issue URL directly into the prompt or select **Add Context** (`+`) > **Issue** to attach the bug report and reproduction details. |

> [!CAUTION]
> Review stack traces, terminal output, log files, and attached debug sessions or variables before sharing them in chat. Redact API keys, access tokens, connection strings, and sensitive customer data.

## 2. Investigate and form hypotheses before editing

{% action-card title="Give agents your test and debug setup upfront" display="sidebar" %}
Store test commands, log paths, and triage steps so bug investigations start from your real environment.

* [Open Instructions in {% data variables.product.prodname_vscode_shortname %}](vscode://chat-customizations/open?page=instructions)
* [Configure AI for your codebase](/docs/agents/guides/customize-copilot-guide.md)
{% /action-card %}

Ask the agent to diagnose the bug without changing files first. A confident explanation from static code reading is a hypothesis, not proof of the root cause.

1. Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) (`kb(workbench.action.chat.open)`) and start a new chat.
1. Keep **{% data variables.product.prodname_copilot_short %}** selected as the **Session Target**, **Agent** as the role, and **Manual permissions** enabled.
1. Attach or paste your reproduction evidence, describe expected versus actual behavior, and ask for ranked root-cause hypotheses plus where to inspect live state if static reading isn't conclusive. Adapt this prompt to a bug in your repository:

    ```prompt
    Investigate this runtime failure on the blog page without editing any
    files yet.

    Symptom: Searching destinations on /blog after selecting an author throws
    "TypeError: Cannot read properties of undefined (reading 'toLowerCase')"
    at src/utils/filterPosts.ts:18 against live blog data. Existing unit tests
    pass.

    Expected behavior: Posts with missing optional metadata shouldn't crash
    filtering, and matching posts should still render.

    Check recent test failures if available, trace the failing path through
    the code, and list the top two or three root-cause hypotheses with exact
    files and line numbers. For each hypothesis, suggest a conditional
    breakpoint or logpoint to confirm or rule it out.
    ```

1. Select the file and symbol links in the chat response to verify that the referenced code paths and call sites match what you see in the editor.

## 3. Inspect live state with the debugger or runtime tools

If a stack trace or existing failing test already confirms the exact root cause, skip ahead to [add a failing regression test first](#4-add-a-failing-regression-test-first).

When the bug depends on live data shapes, environment configuration, UI interactions, or call order, verify the agent's hypotheses against real runtime state before changing code.

### Pair the built-in debugger with chat

Use the {% data variables.product.prodname_vscode_shortname %} debugger alongside the {% data variables.copilot.chat_view %} for any language with a debugger extension:

1. If the project does not have a debug configuration yet, ask the agent to [generate a `launch.json` configuration](/docs/debugtest/debugging-configuration.md#generate-a-launch-configuration-with-ai). Verify the generated command, arguments, and environment variables before running it.

1. Set the suggested [breakpoints, conditional breakpoints, or logpoints](/docs/debugtest/debugging.md#breakpoint-types) in the editor margin (`kb(editor.debug.action.toggleBreakpoint)`). For example, set a conditional breakpoint such as `!post.author?.name || !post.destination` at `src/utils/filterPosts.ts:18` to stop only on malformed data. Prefer logpoints in high-frequency loops or timing-sensitive code where pausing changes the behavior.

1. Start debugging (`kb(workbench.action.debug.start)`) and trigger the failure.

1. When execution pauses, inspect the **VARIABLES** and **CALL STACK** panels in the **Run and Debug** view and evaluate expressions in the **Debug Console** (`kb(workbench.debug.action.toggleRepl)`). Use **Step Over** (`kb(workbench.action.debug.stepOver)`) to watch state change across lines.

1. Attach the paused debugger state directly to the {% data variables.copilot.chat_view %} instead of copying values by hand:

    * **Full debug session**: Select **Add Context** (`+`) > **Debug Session** and pick the paused session, or right-click the session row in **CALL STACK** and select **Add to Chat**. This attaches a point-in-time snapshot of the session state, call stack, breakpoints, watch expressions, loaded variables, and recent **Debug Console** output.
    * **Specific variable, scope, or expression**: Right-click an item in **VARIABLES** or **WATCH** and select **Add to Chat**, or use **Add Context** (`+`) > **Debug Session** > **Expression Value** to evaluate and attach an expression.

    Learn more about [adding debug session context](/docs/chat/copilot-chat-context.md#add-debug-session-context). Send a follow-up prompt that references the attached debug session. Adapt this example to your bug:

    ```prompt
    I paused at the conditional breakpoint in the attached debug session.
    Use the attached call stack, local variables, and Debug Console output
    to confirm why filtering throws on this guest post, and explain the
    smallest safe fix without editing files yet.
    ```

Repeat this check until live evidence confirms the exact root cause.

### Let the agent inspect live apps directly

For web, JavaScript, TypeScript, or desktop apps, you can also let the agent gather runtime state directly instead of stepping through every interaction manually:

| Runtime tool | When to use it |
|--------------|----------------|
| [Built-in browser tools](/docs/agents/run/browser-tools.md) | Reproduce web app bugs in the integrated browser, inspect rendered DOM content and console errors, and verify visual or interactive behavior after a fix. |
| [Playwright MCP server](https://github.com/microsoft/playwright-mcp) | Steer an external browser via [MCP servers](/docs/agent-customization/mcp-servers.md) when you need external browser profiles, browser-specific behavior, or capabilities outside the integrated browser. |
| [`dbgjs` extension and skill](https://marketplace.visualstudio.com/items?itemName=ms-vscode.dbgjs) | Attach an agent directly to a running JavaScript or TypeScript process (Node.js, Electron, or browsers) to set breakpoints or logpoints and inspect live variables, call stacks, coverage, CPU profiles, and heap snapshots. |
| [{% data variables.copilot.computer_use_caps %}](/docs/agents/run/tools.md#control-desktop-applications) `feature(computer-use)` | Reproduce or inspect bugs in desktop applications outside the editor and browser in local {% data variables.product.prodname_copilot_short %} sessions on macOS and Windows. Review application access prompts and avoid exposing sensitive windows. |

## 4. Add a failing regression test first

Once you confirm the root cause, check whether an existing test already catches the bug. If the test checks the expected behavior and fails because of the bug, use it as your regression test and [continue to the fix](#5-implement-a-minimal-fix-and-verify-behavior). Otherwise, add a focused regression test before changing production code.

1. Ask the agent to add focused regression tests without changing production code yet:

    ```prompt
    Add regression tests in src/utils/filterPosts.test.ts without changing
    filterPosts or other production code yet.

    Cover:
    - Filtering posts when a guest post has author set to null
    - Filtering posts when destination is missing or empty
    - Matching valid posts alongside posts with missing optional metadata

    Run the targeted test file and confirm the new tests fail with the
    reported TypeError rather than a test setup error.
    ```

1. Review tool approval prompts under **Manual permissions** (or switch to [**Assisted permissions**](/docs/agents/run/approvals.md#permission-levels) for repeated test runs). When tests are discovered by a testing extension in Test Explorer, the agent can run the focused test file or test names directly with the built-in **Run tests** tool and receive the results automatically. If test discovery isn't available, the agent runs your repository's configured test command in the shell.

1. Inspect the new test assertions and failure output. Confirm that the test fails because of the reported defect and doesn't rely on mocks that hide the bug.

If the agent also changes production code prematurely, [restore the previous checkpoint](/docs/agents/run/review-code-edits.md#restore-a-checkpoint) and repeat the request with a narrower scope.

## 5. Implement a minimal fix and verify behavior

After the failing test captures the expected behavior, ask the agent to fix only the root cause.

1. Enter a focused implementation prompt:

    ```prompt
    Implement the smallest change in src/utils/filterPosts.ts to fix the
    confirmed root cause. Handle missing optional author and destination
    fields safely without changing existing filter results, return shapes,
    or dependencies.

    Run the regression tests and the related test suite, and report the
    results.
    ```

1. Confirm that the regression tests and existing suite pass using the built-in **Run tests** tool or your project's test command.

1. Review the agent's pending changes with the [working set](/docs/agents/run/review-code-edits.md#review-pending-edits-with-the-working-set) above the chat input, stepping through modified files and selecting **Keep** or **Undo** as you verify each edit.

1. Rerun the original reproduction scenario (in the debugger with `kb(workbench.action.debug.start)`, the integrated browser, or your failing command) to verify the bug no longer reproduces against real runtime state.

If a test still fails, inspect the full failure details rather than accepting weakened assertions or skipped cases.

## 6. Review the diff and clean up debug artifacts

Debugging sessions often leave temporary artifacts behind. Inspect the complete diff before committing:

1. Open the **Source Control** view and inspect every changed and untracked file in the [diff editor](/docs/sourcecontrol/staging-commits.md#review-changes-with-the-diff-editor).

1. Check that:

    * The production change addresses only the confirmed root cause without unrelated refactoring or new dependencies.
    * Temporary `console.log` statements, diagnostic logging, disabled checks, or unwanted edits to `.vscode/launch.json` are removed.
    * Temporary breakpoints and logpoints are cleared from the **BREAKPOINTS** section of the **Run and Debug** view.

1. Run your project's relevant test suite yourself to verify the final clean state, then commit the fix and regression tests.

> [!TIP]
> When an investigation uncovers a recurring test command, environment gotcha, log path, or triage checklist, capture it in [project instructions](/docs/agent-customization/custom-instructions.md#get-started-with-project-instructions) or package your regression-first debugging loop as an [agent skill](/docs/agent-customization/agent-skills.md#create-a-skill). If you regularly pull diagnostics from external log or monitoring services, connect them through [MCP servers](/docs/agent-customization/mcp-servers.md).

## Next steps

* [Debug code with {% data variables.product.prodname_vscode %}](/docs/debugtest/debugging.md) for conditional breakpoints, logpoints, and multi-target debugging.
* [Add and validate tests with AI](/docs/agents/guides/test-code-with-ai.md) for broader test coverage and assertion review.
* [Get an agent back on track](/docs/agents/guides/get-agent-back-on-track.md) if an investigation starts looping or editing the wrong files.
