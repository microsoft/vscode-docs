---
ContentId: c7134463-4fdd-4674-8685-77c94472902c
DateApproved: 02/04/2026
MetaDescription: A quick start guide to get you up and coding with the Python extension in {% data variables.product.prodname_vscode %}.
MetaSocialImage: images/tutorial/python-social.png
---
# Quick Start Guide for Python in {% data variables.product.prodname_vscode_shortname %}

The Python extension makes {% data variables.product.prodname_vscode %} an excellent Python editor, works on any operating system, and is usable with a variety of Python interpreters.

Get started by installing:

- [{% data variables.product.prodname_vscode_shortname %}](https://code.visualstudio.com/)
- [A Python Interpreter](/docs/python/python-tutorial.md#install-a-python-interpreter) (any [actively supported Python version](https://devguide.python.org/versions/))
- [Python extension](https://marketplace.visualstudio.com/items?itemName=ms-python.python) from the {% data variables.product.prodname_vs_marketplace %}

> [!TIP]
> These are three separate pieces that work together: {% data variables.product.prodname_vscode_shortname %} is the editor, the Python extension adds Python support to {% data variables.product.prodname_vscode_shortname %}, and the Python interpreter runs your code. For a plain-language explanation, see [Understand the Python setup](/docs/python/python-tutorial.md#understand-the-python-setup).

<video src="images/quick-start/qs-python-ext-install.mp4" title="Video showing Gif installing the Python extension in a fresh install of {% data variables.product.prodname_vscode_shortname %}." autoplay loop controls muted></video>

To further customize {% data variables.product.prodname_vscode_shortname %} for Python, you can leverage the [Python profile template](/docs/configure/profiles.md#python-profile-template), automatically installing recommended extensions and settings. For Data Science projects, consider using the [Data Science profile template](/docs/configure/profiles.md#data-science-profile-template).

<video src="images/quick-start/python-profile-create.mp4" title="Video showing Gif showing the Python profile template being installing into {% data variables.product.prodname_vscode_shortname %}." autoplay loop controls muted></video>

## How to create and open a Python project or file

If you have an existing Python project you wish to work on in {% data variables.product.prodname_vscode_shortname %}, you can begin by opening your folder or file from the {% data variables.product.prodname_vscode_shortname %} Welcome page or File Explorer view, or by selecting **File > Open Folder** (`kb(workbench.action.files.openFolder)`) or **File > Open File** (`kb(workbench.action.files.openFile)`).

You can create a new Python file by selecting **New File** on the {% data variables.product.prodname_vscode_shortname %} Welcome page and then selecting **Python file**, or by navigating to **File > New File** (`kb(workbench.action.files.newFile)`).

To scaffold a new Python project, run **Python Envs: Create New Project from Template** from the Command Palette (`kb(workbench.action.showCommands)`) and choose a **Package** or **Script** template. For more details on templates and environment management, see [Create a project from a template](/docs/python/environments.md#create-a-project-from-a-template).

> **Tip:** If you already have a workspace folder open in {% data variables.product.prodname_vscode_shortname %}, you can add new files or folders directly into your existing project. You can create new folders and files by using the corresponding **New Folder** or **New File** icons on the top level folder in the File Explorer view.

## UI tour

When you launch {% data variables.product.prodname_vscode_shortname %} for the very first time, you will need to install the Python extension to get Python-specific features and UI. Let’s look at the UI after installing the Python extension:

![Image of the Python UI highlights in {% data variables.product.prodname_vscode_shortname %}.](images/quick-start/ui-tour.png)

When you open a Python workspace, the **Python** icon also appears in the Activity Bar. Select it to open the **Python** sidebar, where you can manage [Python projects](/docs/python/environments.md#python-projects), create and switch environments, and install packages in the **Environment Managers** view.

![Screenshot showing the Python icon highlighted in the Activity Bar and the Python sidebar displaying Python Projects and Environment Managers beside main.py.](images/quick-start/python-environments-view-2026120101.png)

## Code Actions

Code Actions (also known as Quick Fixes) are provided to help fix issues when there are warnings in your code. These helpful hints are displayed in the editor left margin as a lightbulb (💡). Select the light bulb to display Code Action options. These Code Action can come from extensions such as Python, Pylance, or {% data variables.product.prodname_vscode_shortname %} itself. For more information about Code Actions, see [Python Quick Fixes](/docs/python/editing.md#quick-fixes).

![Screenshot showing Code Actions in a Python project.](images/editing/quickFix.png)

## Python commands

Python commands can be accessed through the [Command Palette](/docs/editing/getting-started/userinterface.md#command-palette) (`kb(workbench.action.showCommands)`). From the Command Palette, you have access to various features from {% data variables.product.prodname_vscode_shortname %} and installed extensions. Enter **“Python: “** in the Command Palette to find the commands available through the Python extension.

<video src="images/quick-start/cmd-plt-v2.mp4" title="Video showing Gif demonstrating how to access Python commands in the Command Palette." autoplay loop controls muted></video>

## Run, debug, and test

Now that you are more familiar with Python in {% data variables.product.prodname_vscode_shortname %}, let’s learn how to run, debug, and test your code.

### Run

There are a few ways to run Python code in {% data variables.product.prodname_vscode_shortname %}.

To run the Python script you have open in the editor, select the **Run Python File in Terminal** play button in the top-right of the editor.

![Image showing the Run Python File in Terminal play button.](images/tutorial/run-python-file-in-terminal-button.png)

There are also additional ways you can iteratively run snippets of your Python code within {% data variables.product.prodname_vscode_shortname %}:

- Select one or more lines, then press `kbstyle(Shift+Enter)` or right-click and select **Run Selection/Line in Python Terminal**. This command is convenient for testing just a part of a file.
- From the Command Palette (`kb(workbench.action.showCommands)`), select the **Python: Start Terminal REPL** command to open a REPL terminal for the currently selected Python interpreter. In the REPL, you can then enter and run lines of code one at a time.

### Debug

The debugger is a helpful tool that allows you to inspect the flow of your code execution and more easily identify errors, as well as explore how your variables and data change as your program is run. You can start debugging by setting a breakpoint in your Python project by clicking in the gutter next to the line you wish to inspect.

![Screenshot showing a debugger breakpoint in a Python program.](images/quick-start/breakpoint.png)

To start debugging, initialize the debugger by pressing `kbstyle(F5)`. Since this is your first time debugging this file, a configuration menu will open allowing you to select the type of application you want to debug. If it's a Python script, you can select **Python File**.

Once your program reaches the breakpoint, it will stop and allow you to track data in the Python Debug console, and progress through your program using the debug toolbar.

<video src="images/quick-start/qs-debug-v2.mp4" title="Video showing Gif showing how to configure the Python debugger for the first time." autoplay loop controls muted></video>

For a deeper dive into Python debugging functionality, see [Python debugging in {% data variables.product.prodname_vscode_shortname %}](/docs/python/debugging.md).

### Test

The Python extension provides robust testing support for [Unittest](https://docs.python.org/3.3/library/unittest.html) and [pytest](https://pytest.org/en/7.4.x/).

You can configure Python tests through the Testing view on the Activity Bar by selecting **Configure Python Tests** and selecting your test framework of choice.

You can also create tests for your Python project, which the Python extension will attempt to discover once your framework of choice is configured. The Python extension also allows you to run and debug your tests in the Testing view and inspect the test run output in the Test Results panel.

<video src="images/quick-start/qs-testing.mp4" title="Video showing Gif demonstrating test configuration, discovery, and run in the Python extension." autoplay loop controls muted></video>

For a comprehensive look at testing functionality, see [Python testing in {% data variables.product.prodname_vscode_shortname %}](/docs/python/testing.md).

## Next steps

To learn how to build web apps with popular Python web frameworks, see the following tutorials:

- [Use Django in {% data variables.product.prodname_vscode %}](/docs/python/tutorial-django.md)
- [Use Flask in {% data variables.product.prodname_vscode %}](/docs/python/tutorial-flask.md)
- [Use FastAPI in {% data variables.product.prodname_vscode %}](/docs/python/tutorial-fastapi.md)

There is much more to explore with Python in {% data variables.product.prodname_vscode %}:

- [Python profile template](/docs/configure/profiles.md#python-profile-template) - Create a new [profile](/docs/configure/profiles) with a curated set of extensions, settings, and snippets
- [Python environments](/docs/python/environments.md) - Create and switch environments, manage packages, and configure Python projects.
- [Editing code](/docs/python/editing.md) - Learn about autocomplete, IntelliSense, formatting, and refactoring for Python.
- [Linting](/docs/python/linting.md) - Enable, configure, and apply a variety of Python linters.
- [Debugging](/docs/python/debugging.md) - Learn to debug Python both locally and remotely.
- [Testing](/docs/python/testing.md) - Configure test environments and discover, run, and debug tests.
- [Settings reference](/docs/python/settings-reference.md) - Explore the full range of Python-related settings in {% data variables.product.prodname_vscode_shortname %}.
