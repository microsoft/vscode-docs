---
ContentId: 431b4458-34c4-4aba-a0ee-eaddf7cd91a1
MetaDescription: Check Git, SSH, and {% data variables.product.prodname_github %} Enterprise support in {% data variables.product.prodname_vscode %}.
DateApproved: 12/15/2026
Keywords:
- source control
- scm
- version control
- git
---
# Source control FAQ

This article answers support and compatibility questions about source control in {% data variables.product.prodname_vscode %}. To perform a Git task, use the [task guides](#common-tasks). For errors and unexpected behavior, see [source control troubleshooting](/docs/sourcecontrol/troubleshooting.md). If you're setting up Git for the first time, start with the [quickstart](/docs/sourcecontrol/quickstart.md).

## Git clients and providers

### Can {% data variables.product.prodname_vscode_shortname %} use GitHub Desktop for Git operations?

No. {% data variables.product.prodname_vscode_shortname %} uses the [official Git distribution](https://git-scm.com/) for its built-in Git integration. Installing GitHub Desktop doesn't replace this requirement.

### Can I use Team Foundation Version Control?

The former Azure Repos extension that provided TFVC support is deprecated and is no longer available from the Marketplace. For current TFVC clients and workflows, see the [TFVC documentation](https://learn.microsoft.com/azure/devops/repos/tfvc/what-is-tfvc?view=azure-devops).

### Can I use another source control provider?

Yes. Git support is built into {% data variables.product.prodname_vscode_shortname %}, and extensions can contribute support for other source control systems. Search the Extensions view (`kb(workbench.view.extensions)`) for `@category:"scm providers"`.

### Can I use a SHA-256 Git repository?

Yes. The built-in Git extension supports repositories that use SHA-256 object IDs. To show the full 64-character commit ID, set `setting(git.commitShortHashLength)` to `64`.

## Authentication

### Can I use SSH authentication with {% data variables.product.prodname_vscode_shortname %}?

Yes. {% data variables.product.prodname_vscode_shortname %} uses the SSH configuration from your Git installation. If an SSH key has a passphrase, configure an SSH agent so Git can request or reuse the passphrase.

For platform-specific configuration, see [GitHub's SSH documentation](https://docs.github.com/authentication/connecting-to-github-with-ssh).

### How do I authenticate with an Azure DevOps organization that requires multifactor authentication?

Use [Git Credential Manager](https://github.com/GitCredentialManager/git-credential-manager), the recommended Git credential helper for Windows, macOS, and Linux. Git for Windows includes Git Credential Manager.

## GitHub

### Is GitHub Enterprise Server supported?

Yes. {% data variables.product.prodname_vscode_shortname %} supports authentication with GitHub Enterprise Server. Open a local checkout of a GitHub Enterprise Server repository and follow the sign-in prompt.

The [GitHub Pull Requests and Issues extension](https://marketplace.visualstudio.com/items?itemName=GitHub.vscode-pull-request-github) also supports GitHub Enterprise Server. Configure the extension for your server before you manage pull requests or issues.

## Common tasks

Use these focused guides for Git tasks and workflow questions:

| Task or question | Guide |
|------------------|-------|
| Choose which changes to commit | [Stage changes](/docs/sourcecontrol/staging-commits.md#staging-changes) |
| Undo the last commit or reverse a shared commit | [Undo a local commit](/docs/sourcecontrol/staging-commits.md#undo-the-last-commit) or [undo a pushed commit](/docs/sourcecontrol/staging-commits.md#undo-a-pushed-commit) |
| Remove uncommitted edits | [Discard changes](/docs/sourcecontrol/staging-commits.md#discard-changes) |
| Understand why a file is both staged and unstaged | [Why a file appears in both lists](/docs/sourcecontrol/staging-commits.md#why-a-file-appears-in-both-lists) |
| Create, rename, or delete a branch | [Work with branches](/docs/sourcecontrol/branches-worktrees.md#working-with-branches) |
| Download or upload commits without doing both | [Choose between fetch, pull, push, and sync](/docs/sourcecontrol/repos-remotes.md#push-pull-and-sync) |
| Finish or stop a merge or rebase | [Complete the operation](/docs/sourcecontrol/merge-conflicts.md#complete-the-merge-operation) or [cancel an operation](/docs/sourcecontrol/merge-conflicts.md#cancel-an-operation) |
| Understand why an ignored file still appears | [Troubleshoot ignored files](/docs/sourcecontrol/troubleshooting.md#ignored-files-still-appear-in-source-control) |
| Inspect commits and branches | [View branch and commit history](/docs/sourcecontrol/history.md#view-branch-and-commit-history) |
