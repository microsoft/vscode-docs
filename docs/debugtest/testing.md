---
ContentId: d44f1a5c-5454-4037-92d5-c2bf5d4cffed
DateApproved: 12/15/2026
MetaDescription: Run and debug tests in {% data variables.product.prodname_vscode_shortname %}, inspect coverage, and use optional AI assistance to add tests.
---
# Testing

{% data variables.product.prodname_vscode %} provides tools to discover, run, and debug tests, inspect results, and measure code coverage. This article covers testing extensions, test execution, coverage, and integration with tasks.

AI assistance is optional. If you use {% data variables.product.prodname_copilot %}, you can also [add tests with an agent](#write-tests-with-ai), get help configuring a test framework, and investigate failures.

<!-- ![Testing in {% data variables.product.prodname_vscode %}](images/testing/testing-hero.png) -->

## About testing in {% data variables.product.prodname_vscode_shortname %}

Testing support in {% data variables.product.prodname_vscode_shortname %} is language-specific and depends on the [testing extensions](#extensions-for-testing) you have installed. Language extensions or standalone extensions can implement the testing features for a particular language or testing framework.

{% data variables.product.prodname_vscode_shortname %} has the following features for testing your code:

* **Support multiple testing frameworks**: language [extensions](#extensions-for-testing) and standalone testing extensions provide support for various languages and test runners, such as Jest, Mocha, Pytest, JUnit, and more.

* **Centralized test management**: the [Test Explorer](#automatic-test-discovery-in-testing-view) provides a centralized place to manage and run the tests in your project. The Test Explorer might automatically discover the tests in your project, depending on the testing extension.

* **Integrated test results**: view the test status inline in the editor alongside the test code, or view all tests in the Test Explorer. Detailed test results are available in the Test Results panel.

* **Debugging**: [debug](#run-and-debug-tests) your tests to diagnose test failures. Take advantage of the rich [debugging support](/docs/debugtest/debugging.md) in {% data variables.product.prodname_vscode_shortname %}, such as breakpoints, watch variables, and more.

* **Test coverage**: [run tests with coverage](#test-coverage) to see how much of your code is covered by your tests.

* **AI-assisted testing**: optionally use {% data variables.product.prodname_copilot %} to [add and review tests](#write-tests-with-ai), inspect your testing setup, and investigate failures.

* **Task integration**: make your testing work easier by [creating tasks to run your tests](#task-integration). You can also run your tests in the background when you change your code.

## Get started with testing in {% data variables.product.prodname_vscode_shortname %}

To get started with testing in {% data variables.product.prodname_vscode_shortname %}, follow these steps:

1. Open the Extensions view and install a testing extension for your project. Filter the extensions by the **Testing** category (_@category:"testing"_).

1. Select the beaker icon (<i class="codicon codicon-beaker"></i>) in the Activity Bar to open the Test Explorer and discover the tests in your project.

1. Run and debug your tests from the Test Explorer or directly from the editor.

## Extensions for testing

You can find extensions that support testing by looking in the [Visual Studio Marketplace](https://marketplace.visualstudio.com/search?target=VSCode&category=Testing&sortBy=Installs). You can also go to the Extensions view (`kb(workbench.view.extensions)`), and filter by the **Testing** category.

<div class="marketplace-extensions-testing-tools-curated"></div>

> [!TIP]
> For AI help, ask an agent to [inspect your project's testing setup](/docs/agents/guides/test-code-with-ai.md#check-the-testing-setup-optional) and recommend a framework only if one isn't already configured. Review the proposal before installing dependencies. You can also use `/setupTests` (Experimental) when it is offered in your session's slash-command list.

## Automatic test discovery in Testing view

The Testing view provides a centralized place to manage and run your tests. You can get to the Testing view by selecting the beaker icon (<i class="codicon codicon-beaker"></i>) in the Activity Bar. You can also use the **Testing: Focus on Test Explorer View** command in the Command Palette (`kb(workbench.action.showCommands)`).

If you have a project with tests, the Test Explorer view discovers and lists the tests in your workspace. By default, the discovered tests are displayed in a tree view in the Test Explorer. The tree view matches the hierarchical structure of your tests, making it easy to navigate and run your tests.

![Screenshot that shows {% data variables.product.prodname_vscode_shortname %} with the Test Explorer showing the tests, matching the test code that is shown in the editor.](images/testing/test-explorer-view.png)

You can run tests from the Test Explorer by selecting the play button. Learn more about running and debugging tests in the [Run and debug tests](#run-and-debug-tests) section.

> [!TIP]
> Navigate to the test code by double-clicking on the test in the Test Explorer view. If you select a test that failed, the editor opens the test file, highlights the failed test, and shows the error message.

If you have many tests, you can use the filtering options to quickly find the tests you're interested in. You can use the **Filter** button to filter tests by status or only show tests for the current file. You can also use the search box to search for specific tests by name or use the `@` symbol to search by status.

![Test Explorer view with filtering options](images/testing/test-explorer-view-filtering.png)

In the **More Actions** menu, you can access more functionality, such as sort and display options.

If you add new tests or change your tests, use the **Refresh Tests** button to refresh the list of tests in the Test Explorer. You can also use the **Test Explorer: Reload tests** command in the Command Palette (`kb(workbench.action.showCommands)`).

> [!NOTE]
> Depending on the testing extension, you might first have to configure the test framework or test runner to discover the tests in your project. For more information, consult the documentation of the testing extension. For AI-assisted setup, [identify the project's framework and test commands](/docs/agents/guides/test-code-with-ai.md#check-the-testing-setup-optional) before making changes.

## Write tests with AI

An agent can help add tests, run the project's test command, and investigate failures. You still need to review the assertions and verify the results. Start with one function or module rather than asking for tests for the entire project.

The following workflow uses the {% data variables.product.prodname_copilot_short %} harness in the {% data variables.copilot.chat_view %}, alongside your code. Both the {% data variables.copilot.chat_view %} and the {% data variables.copilot.agents_window %} run agents; see [Choose how you work](/docs/agents/overview.md#choose-how-you-work) to choose an interface for your work.

1. [Set up {% data variables.product.prodname_copilot %}](/docs/setup/copilot.md), open your project, and install the project's dependencies.

1. Open the {% data variables.copilot.chat_view %} (`kb(workbench.action.chat.open)`), start a new chat, and select **{% data variables.product.prodname_copilot_short %}** as the **Session Target** and **Agent** as the agent.

1. [Attach the source file, a representative test if available, and relevant requirements](/docs/chat/copilot-chat-context.md#add-files-as-context). Ask the agent to inspect the existing framework and propose cases before editing:

    ```prompt
    Propose tests for the attached code using this project's existing
    framework and test helpers. Use the supplied requirements to define
    expected results, including boundary and error cases.
    Identify the targeted test command and any setup requirements.
    Do not edit files or install dependencies yet.
    ```

1. Review the proposed cases. Once you agree on the expected behavior, ask the agent to add and run the tests without changing implementation code. Request the exact command, pass and fail counts, and any skipped tests.

1. [Review the diff](/docs/agents/run/review-code-edits.md) and run the tests yourself. Check that assertions test the intended behavior and that unrelated files remain unchanged. Treat tests that couldn't run as unverified.

If a test fails, identify whether the cause is test setup, an incorrect expectation, or an implementation bug before accepting a fix. Don't weaken assertions, skip tests, or change expected values solely to obtain a passing result.

For a complete walkthrough, follow [Test existing code with AI](/docs/agents/guides/test-code-with-ai.md). It covers baseline tests, failure diagnosis, assertion quality, and coverage. In matching local Editor-window workspaces with a testing extension, the agent can run discovered tests (including coverage) directly through built-in test tools. Without a testing extension, the agent can still run test commands in the terminal.

To develop new behavior rather than cover existing code, follow [test-driven development with AI](/docs/agents/guides/test-driven-development-guide.md), with review checkpoints between writing a failing test, implementing the behavior, and refactoring.

To reuse project testing conventions, add [custom instructions](/docs/agent-customization/custom-instructions.md).

## Run and debug tests

After the discovery of the tests in your project, you can run and debug your tests, and view test results directly from within {% data variables.product.prodname_vscode_shortname %}.

In the Test Explorer, use the controls in the section heading to run or debug all tests. You can also run or debug specific tests in the tree view by selecting the run/debug icon on a specific node.

![Run and debug tests in Test Explorer](images/testing/run-debug-tests-test-explorer.png)

As you're viewing the test code in the editor, use the play control in the editor gutter to run the test at that position.

![Run and debug tests in editor gutter](images/testing/run-debug-tests-editor-gutter.png)

Right-click on the gutter control to view other actions, such as debugging the test.

> [!TIP]
> Configure the default testing action for the gutter control by using the `setting(testing.defaultGutterClickAction)` setting.

After you run one or more tests, the editor gutter and tree view in the Test Explorer display the corresponding test status (passed/failed). When a test fails, notice that the test error message is shown as an overlay in the editor.

![Screenshot that shows a test error message overlay in the editor.](images/testing/editor-failed-test-message.png)

Use the **Show Output** button in the Test Explorer to view the test output in the **Test Results** panel.

![Test Results panel](images/testing/test-results-panel.png)

> [!TIP]
> For AI help with a failing test in an editor-window {% data variables.copilot.chat_view %} session (including Remote Development windows such as Remote - SSH, WSL, Dev Containers, and Remote - Tunnels), right-click the test or result in **Test Explorer**, **Test Results**, **Failure Peek**, or the **editor gutter** and select **Add to Chat** (or use **Add Context** (`+`) > **Test Results** in chat) to attach structured failure context without sending. To send the failure directly to the active chat session to investigate, fix, and rerun tests, select **Fix Test Failure** (sparkle icon) in **Test Explorer**, **Test Results**, or **Failure Peek**, or choose the **Fix Test Failure** Quick Fix in the editor. Review the suggested change against the expected behavior before keeping it. See [Investigate failing tests](/docs/agents/guides/test-code-with-ai.md#3-investigate-failing-tests) for how to distinguish a test problem from an implementation bug.

![Screenshot showing the Test Explorer, highlighting the "Fix Test Failure" button, and a chat session with a request to fix the failing test.](images/testing/copilot-fix-test-failure-2026120901.png)

When a test exposes a bug in your application, [investigate the cause with an agent and use the test to verify the fix](/docs/agents/guides/fix-a-bug-with-agents.md).

## Test coverage

Test coverage is a measure of how much of your code is covered by your tests. It helps you identify areas of your code that are not being tested. {% data variables.product.prodname_vscode_shortname %} supports running tests with coverage and viewing the coverage results if the corresponding testing extension support test coverage.

You can run tests with coverage, just like you can run and debug tests. Use corresponding the actions in the Test Explorer view, editor gutter, or commands in the Command Palette (`kb(workbench.action.showCommands)`).

![Run tests with coverage](images/testing/run-tests-with-coverage.png)

After you run tests with coverage, you can view the coverage results in different locations:

* In the Test Coverage view

    The tree shows coverage percentages for source files and, when available, their functions. A color indicator also gives a visual cue about the coverage percentage. Hover over each line to see more details about the coverage results.

    ![Test Coverage view](images/testing/test-coverage-view.png)

* As an overlay in the editor

    For code files that have test coverage, the editor shows a color overlay in the gutter to indicate which lines are covered by tests or not. When you hover over the gutter, notice that for covered lines, there is also an indicator for the number of times the line was executed. You can also select the **Show Inline Coverage** button in the editor title bar or use the **Test: Show Inline Coverage** command (`kb(testing.toggleInlineCoverage)`) to toggle the coverage overlay.

    ![View coverage in editor](images/testing/view-coverage-in-editor.png)

* In the Explorer view, which shows the coverage percentage of your code files

    The Explorer view shows the coverage percentage of your code files. Hover over a file or node in the Explorer to see more details about the coverage results.

    ![View coverage in Explorer view](images/testing/view-coverage-in-explorer.png)

* In the diff editor

    If you have a diff editor open, the coverage results are also shown in the diff editor, similar to how they're shown in the editor.

* In the Test Coverage toolbar

	The Test Coverage toolbar in the editor shows the test coverage results, lets you navigate between uncovered code blocks, and toggle inline coverage. Enable the Test Coverage toolbar with the `setting(testing.coverageToolbarEnabled)` setting.

	![Test Coverage toolbar](images/testing/test-coverage-toolbar.png)

To turn uncovered lines into targeted tests with optional AI assistance, attach the coverage run summary in chat with **Add Context** (`+`) > **Test Results** (or ask an agent to run tests with coverage) and [scope what to test before editing files](/docs/agents/guides/test-code-with-ai.md#1-scope-what-to-test-and-agree-on-cases).

## Task integration

Tasks in {% data variables.product.prodname_vscode_shortname %} can be configured to run scripts and start processes within {% data variables.product.prodname_vscode_shortname %}, without having to enter a command line or write new code. In {% data variables.product.prodname_vscode_shortname %}, you can define a default test task that runs your tests, and optionally create keyboard shortcuts to run the tests.

Use the command **Tasks: Configure Default Test Task** to configure the default test task. {% data variables.product.prodname_vscode_shortname %} tries to automatically detect the test task, for example based on your `package.json` file. After you select the default test task, the `tasks.json` file is opened for you to customize the task.

The following code snippet shows a `tasks.json` file that specifies the `node --test` command as the default test task.

```json
{
	"version": "2.0.0",
	"tasks": [
		{
			"type": "npm",
			"script": "test",
			"group": {
				"kind": "test",
				"isDefault": true
			},
			"problemMatcher": [],
			"label": "npm: test",
			"detail": "node --test src/tests/**.js"
		}
	]
}
```

To run the test task, use the command **Tasks: Run Test Task** or [create a keyboard shortcut](/docs/configure/keybindings.md) for the command.

Learn more about [using and configuring Tasks](/docs/debugtest/tasks.md).

> [!NOTE]
> Currently, tasks don't have special integration into {% data variables.product.prodname_vscode_shortname %}'s testing functionality, so running tests in a task won't update the user interface. Individual testing extensions can provide specific test automation functionality that integrates in the UI.

## Test configuration settings

There are multiple settings that you can configure to customize the testing experience in {% data variables.product.prodname_vscode_shortname %}. Each language extension might provide additional settings specific to testing in that language. Here are some common settings that you can configure:

| Setting ID | Details |
|-|-|
| `setting(testing.countBadge)` | Controls the count badge on the Testing icon on the Activity Bar |
| `setting(testing.gutterEnabled)` | Configure whether to show the test control in the editor gutter |
| `setting(testing.defaultGutterClickAction)` | Configure the default action when selecting the gutter test control |
| `setting(testing.coverageBarThresholds)` | Configure the colors for the coverage bar thresholds for the Test Coverage view |
| `setting(testing.displayedCoveragePercent)` | Configure what percentage value is displayed in the Test Coverage view (total, statement, or minimum) |
| `setting(testing.showCoverageInExplorer)` | Configure whether to show the coverage percentage in the Explorer view |

You can find all testing-related settings in the Settings editor (`kb(workbench.action.openSettings)`).

## Next steps

* Get started with testing in [Python](/docs/python/testing.md), [Java](/docs/java/java-testing.md), [C#](/docs/csharp/testing.md), or [Ruby](/docs/languages/ruby.md#run-and-debug-tests)

* Follow the workflow to [add and validate tests with an agent](/docs/agents/guides/test-code-with-ai.md)

* Learn more about [using and configuring Tasks](/docs/debugtest/tasks.md)
