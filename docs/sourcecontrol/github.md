---
ContentId: bd1be8cf-b745-4737-be48-db381ec3acc6
DateApproved: 12/15/2026
MetaDescription: Manage {% data variables.product.prodname_github %} pull requests and issues in {% data variables.product.prodname_vscode %}.
Keywords:
- source control
- scm
- version control
- git
---
# Work with GitHub in {% data variables.product.prodname_vscode_shortname %}

{% data variables.product.prodname_vscode %} provides several ways to work with repositories, pull requests, and issues on [GitHub](https://github.com). Basic GitHub authentication and Git operations are built into {% data variables.product.prodname_vscode_shortname %}. Extensions add pull request, issue, and virtual repository workflows.

Choose an integration below, or go directly to [creating a pull request](#creating-pull-requests), [reviewing a pull request](#reviewing), or [working on an issue](#working-on-issues).

> [!TIP]
> New to Git in the editor? Complete the [source control quickstart](/docs/sourcecontrol/quickstart.md) before starting a collaboration workflow.

## Choose a GitHub workflow

Choose an integration based on what you want to do:

| Goal | Capability | Requirement |
|------|------------|-------------|
| [Clone, fetch, pull, and push](/docs/sourcecontrol/repos-remotes.md) | Built-in Git support | Install [Git](https://git-scm.com/download) and sign in when prompted. |
| [Create and review pull requests](#pull-requests) or [manage issues](#issues) | [GitHub Pull Requests and Issues](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github) extension | Install the extension and sign in. |
| [Browse and edit without cloning](#github-repositories-extension) | [GitHub Repositories](https://marketplace.visualstudio.com/items?itemName=github.remotehub) extension | Install the extension and sign in. Terminal, build, and debugging workflows require a different environment. |

The GitHub Pull Requests and Issues and GitHub Repositories extensions are separate. Install only the extension that supports your workflow.

## Prerequisites

For a local checkout, install [Git](https://git-scm.com/download) and [configure your commit identity](/docs/sourcecontrol/quickstart.md#prerequisites). To publish changes, create pull requests, or manage issues, you also need a [hosting account](https://docs.github.com/get-started/signing-up-for-github/signing-up-for-a-new-github-account).

Signing in does not grant write permission to every repository. If you can't push to the project, [create a fork](https://docs.github.com/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo), work in your fork, and open a pull request to the original project.

## Sign in to GitHub for Git operations

You don't need an extension to authenticate Git operations with GitHub. When you clone a private repository or push to a GitHub repository, {% data variables.product.prodname_vscode_shortname %} prompts you to sign in. Follow the browser prompts, then return to {% data variables.product.prodname_vscode_shortname %}.

![Screenshot showing the GitHub authentication prompt in {% data variables.product.prodname_vscode_shortname %}.](images/github/auth-prompt.png)

Personal access token authentication is supported for GitHub Enterprise Server. To use a personal access token, cancel the browser sign-in prompts until {% data variables.product.prodname_vscode_shortname %} asks for a token. For other authentication options, see [GitHub authentication methods](https://docs.github.com/authentication/keeping-your-account-and-data-secure/about-authentication-to-github).

## Get started with GitHub Pull Requests and Issues

After you install the [GitHub Pull Requests and Issues](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github) extension, sign in to use pull request and issue features.

1. Select the GitHub icon in the Activity Bar.

1. Select **Sign In** and follow the browser prompts.

    ![Screenshot showing the sign-in button in the GitHub view.](images/github/extension-signin.png)

1. Return to {% data variables.product.prodname_vscode_shortname %} when authentication is complete.

If you are not redirected to {% data variables.product.prodname_vscode_shortname %}, you can add your authorization token manually:

1. In the browser window, copy your authorization token.

1. In {% data variables.product.prodname_vscode_shortname %}, select **Signing in to github.com...** in the Status Bar.

1. Paste the token and press `kbstyle(Enter)` to complete the sign-in process.

## Setting up a repository

### Cloning a repository

You can search for and clone a repository from GitHub using the **Git: Clone** command in the Command Palette (`kb(workbench.action.showCommands)`) or by using the **Clone Repository** button in the Source Control view (available when you have no folder open).

From the GitHub repository dropdown you can filter and pick the repository you want to clone locally.

![Screenshot showing the GitHub repository Quick Pick filtered on microsoft/vscode.](images/github/github-repo-dropdown.png)

Learn more about [cloning repositories and working with remotes](/docs/sourcecontrol/repos-remotes.md#clone-repositories).

> [!NOTE]
> If you'd like to work on a repository without cloning the contents to your local machine, you can install the [GitHub Repositories](https://marketplace.visualstudio.com/items?itemName=github.remotehub) extension to browse and edit directly on GitHub. Learn more about the [GitHub Repositories extension](/docs/sourcecontrol/github.md#github-repositories-extension).

## Pull requests

Use the GitHub Pull Requests and Issues extension's **Pull Requests** view to create or review a proposed change.

![Screenshot showing the Pull Request view.](images/github/pull-request-view.png)

### Creating pull requests

1. Open your local repository, [create a branch](/docs/sourcecontrol/branches-worktrees.md#create-new-branches), and [commit your changes](/docs/sourcecontrol/staging-commits.md#commit-your-changes).

1. Run **GitHub Pull Requests: Create Pull Request** from the Command Palette (`kb(workbench.action.showCommands)`), or select **Create Pull Request** in the **Pull Requests** view.

1. In the **Create** view, select the base repository and branch that should receive your changes. Enter a title and description. If the repository has a pull request template, the extension fills in that template.

    ![Screenshot showing the base repository, branch, title, and description in the Create Pull Request view.](images/github/create-pull-request-view.png)

1. Select **Create**. If your branch isn't published, choose a remote you can push to, such as your fork, when prompted.

The extension opens the pull request in **Review Mode**. Verify the destination branch and changed files before requesting review.

Use the action bar to add **Assignees**, **Reviewers**, **Labels**, or a **Milestone**. For unfinished work, use **Create Draft** from the **Create** button menu. Other options, such as **Auto-Merge**, depend on repository support and your permissions.

### Reviewing

1. Select a pull request in the **Pull Requests** view to open its **Description**.

    ![Screenshot showing a pull request description with review actions.](images/github/pull-request-description-editor.png)

1. To inspect and test the code locally, first commit or [stash your current changes](/docs/sourcecontrol/branches-worktrees.md#manage-stashes), then select **Checkout**.

    The extension checks out the pull request branch and enters **Review Mode**. The **Changes in Pull Request** view lists the changed files and commits.

    ![Screenshot showing files and commits in the Changes in Pull Request view.](images/github/changes-view.png)

1. Select a file to inspect its diff and add comments. Use **Open File** to open the working file. Local navigation, IntelliSense, and editing are available in this checked-out workflow.

1. Submit your comments or review from the pull request **Description**. Approval and merge actions depend on your permissions and the repository's rules.

1. When finished, select **Exit Review Mode** to return to your previous branch. Preserve any local edits before switching.

### Customize the pull request list

Configure `setting(githubPullRequests.queries)` to choose which pull requests the view shows. Queries use the [GitHub search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax).

For example, add this setting to your [settings JSON file](/docs/configure/settings.md#settings-json-file):

```json
{
  "githubPullRequests.queries": [
    {
      "label": "Assigned To Me",
      "query": "is:open assignee:${user}"
    }
  ]
}
```

### Use AI assistance for pull requests

AI assistance is optional. To generate a pull request title and description, select the sparkle icon <i class="codicon codicon-sparkle"></i> next to the title field, then review the generated text.

This action uses the utility model configured by `setting(chat.utilitySmallModel)`, not the model selected for a chat or agent session. See [utility model setup and requirements](/docs/agent-customization/language-models.md#change-the-model-for-utility-tasks).

You can also [review proposed changes with AI](https://docs.github.com/en/copilot/using-github-copilot/code-review/using-copilot-code-review?tool=vscode) before creating the pull request. Review the feature requirements in that guide and select **Code Review** in the GitHub Pull Request view.

Before opening or updating a pull request, you can also [check your branch diff for untested behavior and add tests with an agent](/docs/agents/guides/test-code-with-ai.md#1-scope-what-to-test-and-agree-on-cases).

## Issues

### Creating issues

Issues can be created from the **+** button in the **Issues** view and by using the **GitHub Issues: Create Issue from Selection** and **GitHub Issues: Create Issue from Clipboard** commands. They can also be created using a Code Action for "TODO" comments. When creating issues, you can take the default description or select the **Edit Description** pencil icon in the upper right to bring up an editor for the issue body.

![Screenshot showing an issue created from a TODO comment.](images/github/issue-from-todo.gif)

You can configure the trigger for the Code Action using the **GitHub Issues: Create Issue Triggers** (`setting(githubIssues.createIssueTriggers)`) setting.

The default issue triggers are:

```json
"githubIssues.createIssueTriggers": [
  "TODO",
  "todo",
  "BUG",
  "FIXME",
  "ISSUE",
  "HACK"
]
```

### Working on issues

From the **Issues** view, you can see your issues and work on them.

![Screenshot showing an issue and its details in the Issues view.](images/github/issues-view.png)

By default, when you start working on an issue (**Start Working on Issue** context menu item), a branch will be created for you, as shown in the Status Bar in the image below.

![Screenshot showing an active issue and its branch in the Status Bar.](images/github/working-on-issue.png)

The Status Bar also shows the active issue and if you select that item, a list of issue actions are available such as opening the issue on the GitHub website or creating a pull request.

![Screenshot showing actions for the active issue in the Status Bar.](images/github/issue-status-bar-actions.png)

You can configure the name of the branch using the **GitHub Issues: Issue Branch Title** (`setting(githubIssues.issueBranchTitle)`) setting. If your workflow doesn't involve creating a branch, or if you want to be prompted to enter a branch name every time, you can skip that step by turning off the **GitHub Issues: Use Branch For Issues** (`setting(githubIssues.useBranchForIssues)`) setting.

> [!TIP]
> Learn more about [working with branches](/docs/sourcecontrol/branches-worktrees.md) to understand branch management, switching between branches, and organizing your development work.

Once you are done working on the issue and want to commit a change, the commit message input box in the **Source Control** view will be populated with a message, which can be configured with **GitHub Issues: Working Issue Format SCM** (`setting(githubIssues.workingIssueFormatScm)`).

## Editor integration

The GitHub Pull Requests and Issues extension also provides user and issue information while you edit.

### Hovers

Hover over an `@`-mentioned username to see the user's details, or over an issue reference to see its details.

![Screenshot showing a hover for a #-mentioned issue number in a code comment.](images/github/issue-hover.png)

### Suggestions

Type `@` for user suggestions or `#` for issue suggestions in the editor or commit message input box.

![Screenshot showing user and issue suggestions in the editor.](images/github/user-issue-suggest.gif)

Use `setting(githubIssues.queries)` to choose which issues appear. Queries use the [GitHub search syntax](https://docs.github.com/search-github/getting-started-with-searching-on-github/understanding-the-search-syntax).

To exclude languages from these suggestions, configure `setting(githubIssues.ignoreCompletionTrigger)` for issues or `setting(githubIssues.ignoreUserCompletionTrigger)` for users. Both accept [language identifiers](/docs/languages/identifiers.md). For example:

```json
{
  "githubIssues.ignoreCompletionTrigger": [
    "python"
  ]
}
```

## GitHub Repositories extension

The [GitHub Repositories](https://marketplace.visualstudio.com/items?itemName=github.remotehub) extension opens a {% data variables.product.prodname_github %} repository as a virtual repository, so you can access its files directly from {% data variables.product.prodname_github %} without creating a local clone. You can browse, search, edit, and commit changes, for example to review source code or make a small change to a file.

{% data variables.product.prodname_vscode_shortname %} calls this a virtual workspace. It uses a virtual file system rather than files in a local checkout. To run terminal commands, build, or debug the project, [continue in a local clone or another development environment](#continue-working-on).

![Screenshot showing a remote repository opened with the GitHub Repositories extension.](images/github/github-repositories-extension.png)

### Opening a repository

After you install the GitHub Repositories extension, open a repository with the **GitHub Repositories: Open Repository...** command from the Command Palette (`kb(workbench.action.showCommands)`) or by selecting the Remote indicator in the lower-left corner of the Status Bar.

![Screenshot showing the Remote indicator in the Status Bar.](images/github/remote-indicator.png)

When you run the **Open Repository** command, you then choose whether to open a repository from GitHub, open a Pull Request from GitHub, or reopen a repository that you had previously connected to.

If you haven't logged into GitHub from {% data variables.product.prodname_vscode_shortname %} before, you'll be prompted to authenticate with your GitHub account.

![Screenshot showing the repository picker for the GitHub Repositories extension.](images/github/open-github-repository-dropdown.png)

You can provide the repository URL directly or search GitHub for the repository you want by typing in the text box.

After you select a repository or pull request, {% data variables.product.prodname_vscode_shortname %} reloads the window and shows the repository contents in the Explorer view. You can open and edit files with syntax highlighting and bracket matching.

When you commit a change with the GitHub Repositories extension, it is committed directly to the repository on {% data variables.product.prodname_github %}. Unlike a local clone, there is no separate push step.

Another feature of the GitHub Repositories extension is that every time you open a repository or branch, you get the up-to-date sources available from GitHub. You don't need to remember to pull to refresh as you would with a local repository.

The GitHub Repositories extension supports viewing and even committing LFS-tracked files without needing to install [Git LFS](https://git-lfs.github.com) (Large File System) locally. Add the file types you want tracked with LFS to a [`.gitattributes` file](https://git-lfs.com), then commit your changes directly to GitHub using the Source Control view.

### Use Copilot in a virtual repository

Open the [{% data variables.copilot.chat_view %}](/docs/agents/run/chat-view.md) in the editor window to ask questions about the code, search across files, or make edits with the [Copilot harness](/docs/agents/run/agent-harnesses.md#copilot).

Because this is a virtual workspace, Copilot accesses repository files through the {% data variables.product.prodname_github %} Repositories extension rather than a local checkout. Its terminal, Git, and worktree tools aren't available. To run or test your changes, [continue in a local clone or another development environment](#continue-working-on).

### Switching branches

Select the branch indicator in the Status Bar to switch branches. You don't need to stash uncommitted changes first because the extension remembers your changes and reapplies them when you return to the branch.

![Screenshot showing the branch indicator in the Status Bar.](images/github/branch-indicator-status-bar.png)

### Remote Explorer

You can quickly reopen remote repositories with the Remote Explorer available on the Activity bar. This view shows you the previously opened repositories and branches.

![Screenshot showing remote GitHub repositories in Remote Explorer.](images/github/github-remote-explorer.png)

### Create pull requests

If your workflow uses Pull Requests, rather than direct commits to a repository, you can create a new PR from the Source Control view. You'll be prompted to provide a title and create a new branch.

![Screenshot showing the Create Pull Request button in the Source Control view.](images/github/github-repositories-create-pull-request.png)

Once you have created a Pull Request, you can use the [GitHub Pull Request and Issues](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github) extension to review, edit, and merge your PR as described [earlier](/docs/sourcecontrol/github.md#pull-requests) in this topic.

### Virtual file system

Some extensions and operations require a local file system and are unavailable or have limited functionality in a virtual workspace. To check feature support, hover over the Remote indicator in the Status Bar and select the **features are not available** link.

![Screenshot showing unavailable virtual workspace features in the Remote indicator hover.](images/github/features-not-available-hover.png)

Extension authors can learn more about running in a virtual file system and workspace in the [Virtual Workspaces extension author's guide](https://github.com/microsoft/vscode/wiki/Virtual-Workspaces).

### Continue working on

Sometimes you'll want to switch to working on a repository in a development environment with support for a local file system and full language and development tooling. The GitHub Repositories extension makes it easy for you to:

* Create a GitHub codespace (if you have the [GitHub Codespaces extension](https://marketplace.visualstudio.com/items?itemName=GitHub.codespaces)).
* Clone the repository locally.
* Clone the repository into a Docker container (if you have [Docker](https://docker.com/) and the Microsoft [Container Tools extension](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-containers) installed).

To switch development environments, use the **Continue Working On** command from the Command Palette (`kb(workbench.action.showCommands)`) or select the Remote indicator in the Status Bar.

![Screenshot showing development environment options for the Continue Working On command.](images/github/continue-working.png)

If you are using the [browser-based editor](/docs/remote/codespaces.md#browser-based-editor), the **Continue Working On** command has the options to open the repository locally or within a cloud-hosted environment in [GitHub Codespaces](https://github.com/features/codespaces).

![Screenshot showing Continue Working On options in the browser-based editor.](images/github/codespaces-continue.png)

The first time that you use **Continue Working On** with uncommitted changes, you will have the option to bring your edits to your selected development environment using **Cloud Changes**, which stores your pending changes on the same {% data variables.product.prodname_vscode_shortname %} service used for Settings Sync.

These changes are deleted from our service once they are applied to your target development environment. If you choose to continue without your uncommitted changes, you can always change this preference later by configuring the setting `"workbench.cloudChanges.continueOn": "prompt"`.

In the event that your pending changes are not automatically applied to your target development environment, you can view, manage, and delete your stored changes using the **Cloud Changes: Show Cloud Changes** command.

## Next steps

* [Resolve merge conflicts](/docs/sourcecontrol/merge-conflicts.md) when branches contain competing changes.
* [Troubleshoot authentication and push failures](/docs/sourcecontrol/troubleshooting.md) when remote operations fail.
* [Manage branches and worktrees](/docs/sourcecontrol/branches-worktrees.md) for parallel pull request work.
