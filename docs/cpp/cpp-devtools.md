---
ContentId: 1d39c52e-5856-4ce0-b622-82d1fd1c7a54
DateApproved: 02/17/2026
MetaDescription: Use C++ code understanding and CMake tools to provide Copilot with rich symbol context and knowledge of your build configurations.
Keywords:
- C++
- CMake
- Copilot
---
# Using C++ Development Tools with GitHub Copilot Chat

Refactoring and making updates in C++ code often requires tracking down edits across multiple files and having knowledge of your build configuration.

GitHub Copilot Chat can use the C++ tools built into {% data variables.product.prodname_vscode_shortname %} to provide context-aware assistance for your C++ projects. By using code understanding and CMake tools, Copilot can understand your codebase structure, dependencies, and build configurations to give you more accurate, helpful, and fast responses.

This guide covers the available tools and how to use them effectively with AI agents to accomplish tasks such as:

- Navigate and understand complex C++ codebases
- Refactor code with full context awareness
- Configure and build projects efficiently

## Prerequisites

- [C/C++ DevTools](https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpp-devtools) extension
- [C/C++](https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpptools) extension
- [CMake Tools](https://marketplace.visualstudio.com/items?itemName=ms-vscode.cmake-tools) extension

These extensions are available as part of the [C/C++ Extension Pack](https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpptools-extension-pack).

You can enable/disable any of these tools at any point by navigating to the `Tools` option in chat and selecting the respective tool you'd like to enable/disable.

![Screenshot showing the list of cpp tools in the chat tools Quick Pick.](images/cpp-devtools/all-cpp-tools.png)

> [!NOTE]
> Only enable relevant tools to your development workflow to avoid context bloat. You can disable other tools, such as tools installed through MCP, via the same dialog.


## C++ code understanding tools

The C++ extension provides tools that use language services to give Copilot Chat deep understanding of your code structure, symbols, and relationships. Ensure you have [configured with IntelliSense](/docs/cpp/configure-intellisense.md) to take advantage of these tools.

To enable these tools, select the **Enable Cpp Code Editing Tools** setting in your {% data variables.product.prodname_vscode_shortname %} user settings.

![Screenshot of the Settings editor, showing the Enable Cpp Code Editing Tools setting.](images/cpp-devtools/cpp-code-editing-tools-setting.png)

### Get Symbol Information (`GetSymbolInfo_CppTools`)

**What it does:** Retrieves detailed information about symbols (functions, classes, variables, etc.) in your codebase, including their definitions, types, and documentation.

**Example Use Case:**
*Optimize memory performance and ensure non-breaking changes*

![Screenshot of the {% data variables.copilot.chat_view %}, showing a prompt to refactor a symbol to be memory-safe, which invokes the get symbol info tool.](images/cpp-devtools/get-symbol-info-example.png)

---

### Get Symbol References (`GetSymbolReferences_CppTools`)

**What it does:** Finds all references to a specific symbol throughout your codebase, showing where functions, classes, or variables are used.

**Example Use Case:**
*Add additional functionality to existing functions*

![Screenshot of the {% data variables.copilot.chat_view %}, showing a prompt to update an existing function and add a parameter for logging, which invokes the get symbol references tool.](images/cpp-devtools/get-symbol-references-example.png)

> [!NOTE]
> You can control the maximum number of symbol references returned by the tool by adjusting the symbol references limit setting in {% data variables.product.prodname_vscode_shortname %}.
>
> ![Screenshot of the Settings editor, showing the symbol references limit setting.](images/cpp-devtools/get-symbol-references-setting.png)

---

### Get Symbol Call Hierarchy (`GetSymbolCallHierarchy_CppTools`)

**What it does:** Shows the call hierarchy for functions, revealing both incoming calls (who calls this function) and outgoing calls (what this function calls).

**Example Use Case:**
*Dependency analysis for module migration*

![Screenshot of the {% data variables.copilot.chat_view %}, showing a prompt to migrate a module into a separate library and thus requesting a dependency analysis, which invokes the get symbol call hierarchy tool.](images/cpp-devtools/get-symbol-call-hierarchy-example.png)

---

## CMake Tools Integration

CMake tools allow Copilot Chat to understand your build configuration, targets, and dependencies, enabling build-aware assistance.

### CMake Build (`Build_CMakeTools`)

**What it does:** Builds your CMake project using the current configuration and selected target.

**Example Use Case:**
*Resolving build errors*

![Screenshot of the {% data variables.copilot.chat_view %}, showing a prompt to resolve build errors, which invokes the CMake build tool.](images/cpp-devtools/cmake-build-example.png)

---

### Run CTest (`RunCTest_CMakeTools`)

**What it does:** Runs test suite defined by CTest in your project

**Example Use Case:**
*Fix code according to unit tests*

![Screenshot of the {% data variables.copilot.chat_view %}, showing a prompt to fix failing unit tests, which invokes run ctest.](images/cpp-devtools/run-ctest-example.png)

When CTest reports failures, classify whether the cause is test setup, an incorrect expectation, or an implementation bug before accepting edits. See [Investigate failing tests](/docs/agents/guides/test-code-with-ai.md#3-investigate-failing-tests) for a workflow that keeps assertions intact and separates test updates from production fixes.

---

### Tips for Effective Prompts

- **Be specific:** Identify the exact symbol, file, or component you're asking about (for example, "refactor the `getConfig()` function" rather than "make this faster")
- **Reference context:** Ask Copilot Chat to consider specific files, functions, or modules when analyzing changes
- **Directly reference tools**: Directly reference relevant tools using # in chat to ensure invocation.
- **Use custom instructions:** Set up [custom instructions](/docs/agent-customization/custom-instructions.md) to guide Copilot Chat. See example custom instructions for improving call rates of C++ tools documented [in the awesome-copilot repo](https://github.com/github/awesome-copilot/blob/main/instructions/cpp-language-service-tools.instructions.md?plain=1).
- **Leverage latest models:** Use the latest AI models that support tool-calling for the most accurate code understanding and tool usage
- **Optimize tool performance:** Only enable relevant tools to your development workflow to avoid context bloat

### When to Use Each Tool

**Symbol Information:** Use when you need to understand the structure of existing code or verify properties before making changes.

**Symbol References:** Use when refactoring to identify all usages and ensure changes don't break existing code.

**Call Hierarchy:** Use when analyzing dependencies, understanding call chains, or planning module migrations.

**CMake Build:** Use when troubleshooting build issues or verifying that changes compile successfully.

**CTest:** Use when validating changes against your test suite or debugging test failures.
