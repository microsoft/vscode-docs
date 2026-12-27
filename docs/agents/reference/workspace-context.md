---
ContentId: c77dcce9-4ba9-40ac-8ae5-2df855088090
DateApproved: 12/15/2026
MetaDescription: Understand how Copilot agents search workspace code, gather context, and work within indexing and exclusion limits.
Keywords:
- workspace context
- semantic search
- cross-file reasoning
- codebase understanding
- large codebase
- monorepo
- indexing
- language intelligence
- LSP
- GitHub code search
- grep
- text search
- agentic search
---

# How Copilot understands your workspace

Copilot agents use search and file-reading tools to find relevant workspace code. For prompts like "where is authentication handled?" or "add tests for the list endpoint", they can gather context from related files instead of relying only on the current editor. What they find depends on available tools, indexing, exclusions, and the information you provide. Review their answers and edits against the source.

This article explains the tools and indexes Copilot uses to discover workspace context, and the limits to consider when a result is incomplete. An index helps find relevant snippets; it doesn't put the entire workspace into each model request.

## Search and read tools

When you send a prompt, Copilot analyzes what information it needs and automatically selects the right combination of search tools to either answer your question or start generating code edits. Copilot runs multiple tools for this, reviews the results, and automatically performs follow-up searches until it has a good understanding of the problem.

For example, when asked to "add error handling to the payment service", the agent might:

1. Use **semantic search** to find payment-related code across the project.
1. Use **grep** to find existing error handling patterns in the codebase.
1. Use **usages** to trace how the payment functions are called.
1. Use **file search** to locate related configuration and test files.
1. Read the relevant files and make coordinated changes.

This iterative approach lets the agent follow relationships across the codebase. It doesn't guarantee that every relevant file is found. Reference important files explicitly when you know they are needed.

Agents have access to the following built-in search tools. You can also explicitly reference these tools in your prompts by typing `#` followed by the tool name.

| Tool | Description |
|------|-------------|
| **Semantic search** (`#codebase`) | Finds code that matches the meaning of your question, not just exact keywords. Requires a [workspace index](#semantic-index-sources). |
| **Text search** | Searches file content for text matches, such as specific keywords. |
| **Grep** | Searches for exact text or regex patterns across files. Works without an index. |
| **File search** | Finds files by name or glob pattern. |
| **Usages** | Combines Find All References, Find Implementation, and Go to Definition to trace how symbols are used across files. |
| **List directory** | Lists the contents of a directory to explore the project structure. |
| **Read file** | Reads the content of a specific file to examine its code in detail. |

These tools work for any workspace size. For small projects, the entire workspace can be read directly into the agent's context. For larger projects, the agent selects the most efficient search strategy based on your project size and available resources.

### Search GitHub repositories beyond your workspace

In addition to searching the current workspace, agents can search code in other GitHub repositories. This is useful when the agent needs to learn about a codebase that is not open locally, for example to look up an API in an upstream library or compare an implementation across repositories.

| Tool | Description |
|------|-------------|
| **Semantic Search GitHub Repository** (`#githubRepo`) | Semantic search a GitHub repository for relevant source code snippets. Specify a repository using `owner/repo`. |
| **GitHub Text Search** (`#githubTextSearch`) | Text search a GitHub repository or organization for files containing specific keywords or code patterns. |

For more advanced GitHub workflows, such as searching and managing issues or pull requests, use the [GitHub MCP server](https://github.com/github/github-mcp-server).

### What the agent has access to

Depending on the harness, tools, and context settings, agents can gather information from:

* [Indexable workspace files](#what-content-is-included-in-the-semantic-index), subject to indexing and exclusion rules
* Directory structure with nested folders and file names
* Code symbols and definitions (classes, functions, variables)
* [Editor context](/docs/agents/concepts/context.md#implicit-context), such as selected text, when included in the request
* Conversation history and previous tool results

> [!IMPORTANT]
> `.gitignore` is bypassed if you have a file open or have text selected within an ignored file.

### Improve agent search with exclusion settings

When an agent searches your workspace with text search or grep, every match returned becomes part of the conversation context, even if the agent never opens the file. Generated files, build artifacts, logs, and large datasets can produce many irrelevant matches that fill the context window with noise.

Configure exclusion settings to keep agent searches focused on source code you care about:

* **`.gitignore`**: excludes files from text search, grep, and the [semantic index](#what-content-is-included-in-the-semantic-index).
* **`setting(files.exclude)`**: hides files from the Explorer and excludes them from text search, grep, and the semantic index.
* **`setting(search.exclude)`**: excludes files from text search and grep while keeping them visible in the Explorer.

Strict exclusions improve search relevance, speed up searches over large workspaces, and reduce the tokens consumed by search results. This also helps [manage AI credit usage](/docs/agents/guides/optimize-usage.md#exclude-files-from-chat-context).

Add exclusion patterns to your [workspace settings](/docs/configure/settings.md). Patterns use [glob syntax](/docs/editor/glob-patterns.md).

> [!TIP]
> When a text search returns no results, the agent receives a hint that the pattern may be excluded, for example when investigating a dependency in `node_modules`.

## Semantic search

The semantic search tool (`#codebase`) finds code by meaning rather than exact keywords.

Semantic search requires an index so that it can run quickly, even on very large codebases. {% data variables.product.prodname_copilot_short %} maintains supported indexes automatically when indexing is available for your workspace. Availability depends on the repository host, your account's policies, and workspace settings.

You can view the indexing status in the Copilot status dashboard in the {% data variables.product.prodname_vscode_shortname %} Status Bar.

![Screenshot showing the workspace index status in the Copilot status menu.](../images/workspace-context/workspace-index-status.png)

### Semantic index sources

The index source determines availability and how quickly the index becomes available for the first time:

* **GitHub repositories**: GitHub indexes the GitHub repositories in your workspace. Sign in with your GitHub account to use them. This index only needs to be built once per repository, which means it is often instantly available. GitHub builds and updates this index when needed. This is fast for small and medium-sized projects, but might take some time if your repository contains hundreds of thousands of files. Remote indexing works for repositories hosted on GitHub.com or GitHub Enterprise Cloud. It is not supported for GitHub Enterprise Server.

* **Azure DevOps repositories**: Indexes are automatically built and maintained. Sign in with your Microsoft account in {% data variables.product.prodname_vscode_shortname %} for Copilot to start using the index. Check the Copilot Status Bar item for the current index status.

* **Other workspaces**: For local folders and repositories without a supported {% data variables.product.prodname_github %} or Azure DevOps repository index, {% data variables.product.prodname_copilot_short %} can use **external ingest**. This uploads indexable workspace files to {% data variables.product.prodname_github %} to make them searchable. It must be permitted by your account's policy and enabled for the workspace. See [semantic indexing for non-GitHub repositories](https://docs.github.com/en/copilot/concepts/prompting-and-context/repository-indexing#semantic-indexing-for-non-github-repositories) for availability and policy requirements.

External ingest also helps search files and local changes that aren't covered by an existing repository index. If you see 'External ingest is disabled', follow the [troubleshooting guidance](#why-do-i-see-external-ingest-is-disabled).

When indexing is available and enabled, run the **Build Codebase Semantic Index** command from the Command Palette to build or rebuild the index for the current workspace on demand.

### What content is included in the semantic index

{% data variables.product.prodname_vscode_shortname %} indexes relevant text files that are part of your current project. This is not limited to specific file types or programming languages. {% data variables.product.prodname_vscode_shortname %} automatically skips some common file types that are typically not relevant, such as `.tmp` or `.out` files.

The workspace index also excludes files that are excluded from {% data variables.product.prodname_vscode_shortname %} by the `setting(files.exclude)` setting or by a `.gitignore` file.

Binary files, such as images or PDFs, are not indexed.

## Tips for better results

The way you phrase your prompt influences which tools the agent uses and the quality of the results.

* **Be specific**: avoid vague terms like "what does this do", where "this" could mean the last answer, current file, or whole project.
* **Use code terms**: use function names, class names, and concepts that appear in your code so the agent can find exact matches.
* **Add context manually**: select code, reference files, or [#-mention context items](/docs/chat/copilot-chat-context.md) such as debug context, terminal output, and more.
* **Scope your request**: responses can draw from multiple references, such as "find exceptions without a catch block". But don't expect a full codebase analysis, such as "how many times is this function invoked?".
* **Use external tools for non-code questions**: for information like "who contributed to this file?", configure the relevant [tools or MCP servers](/docs/agents/run/tools.md).

To apply these techniques to a bounded investigation and follow its dependencies, see [Work with AI in a large codebase](/docs/agents/guides/work-with-large-codebases.md).

## Private repositories

To use semantic search for private repositories, Copilot may need additional permission. If these permissions are not already granted, {% data variables.product.prodname_vscode_shortname %} asks for them at startup. Once granted, the session is securely stored for the future.

![Modal window asking for additional authentication for a private repository.](../images/workspace-context/authentication.png)

Learn more about security, privacy, and transparency in the [GitHub Copilot Trust Center](https://resources.github.com/copilot-trust-center/).

## Frequently asked questions

### Do I need to use `#codebase` in my prompts?

No. Agents automatically use semantic search when it makes sense. You don't need to add `#codebase` to your prompt.

The `#codebase` tool is always semantic and provides consistent results. If you want to force a semantic search for a specific prompt, you can still add `#codebase` as a [context item](/docs/chat/copilot-chat-context.md).

### What happens if my workspace is not semantically indexed?

If an index is still building or unavailable because of policy or workspace settings, agents can still search your code with text search, grep, file search, and language intelligence. These tools don't require a semantic index. You can also reference important files explicitly to help the agent find relevant code.

### Why do I see 'External ingest is disabled'?

This message means that external ingest is blocked by your account's policy or disabled for the workspace. Open the {% data variables.product.prodname_copilot_short %} status dashboard from the {% data variables.product.prodname_vscode_shortname %} Status Bar and check **Codebase Semantic Index** for the full message.

| Message | What to do |
|---------|------------|
| 'External ingest is disabled by your organization's policy' | Ask your organization or enterprise owner to set the **Semantic indexing for non-GitHub repositories** policy to **Enabled**. For {% data variables.product.prodname_copilot %} Business and Enterprise, leaving the policy **Unconfigured** keeps the feature unavailable. |
| 'External ingest is disabled in this workspace' | Select **Enable external ingest?** in the status dashboard, if offered. Alternatively, open [workspace settings](/docs/configure/settings.md#workspace-settings) and enable `setting(github.copilot.chat.workspace.codeSearchExternalIngest.enabled)`. |

For administrator steps, see {% data variables.product.prodname_github_docs %} on [managing organization policies](https://docs.github.com/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies) and [managing enterprise policies](https://docs.github.com/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-enterprise-policies). Workspace settings and rebuilding the index cannot override these policies.

External ingest is available on github.com, but not on GHE.com or {% data variables.product.prodname_github %} Enterprise Server. See [semantic indexing for non-GitHub repositories](https://docs.github.com/copilot/concepts/prompting-and-context/repository-indexing#semantic-indexing-for-non-github-repositories).

An existing repository index can remain available when external ingest is disabled, but semantic search results might be incomplete or out of date for local changes and files outside that index. If no usable index is available, use the [search tools that don't require an index](#search-and-read-tools) or reference files explicitly.
