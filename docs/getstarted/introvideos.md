---
ContentId: f29747b9-0f4f-4f62-b0a7-037ffc49d972
DateApproved: 12/16/2026
MetaDescription: Watch short {% data variables.product.prodname_vscode %} getting-started videos covering the UI, navigation, editing, terminal, debugging, Git, profiles, and AI.
MetaSocialImage: ../introvideos/images/opengraph/introvideos-social.png
---
# {% data variables.product.prodname_vscode_shortname %} introduction videos

Get oriented in {% data variables.product.prodname_vscode %} with short, silent demo videos covering essential editor and AI workflows. You don't need an account or extensions to follow the core editor basics; the AI video uses {% data variables.product.prodname_copilot %}.

## Get oriented and navigate

| Video | Details |
|---|---|
| <video src="images/introvideos/intro-open-file-workspace-2026121601.mp4" poster="images/introvideos/intro-open-file-workspace-poster-2026121601.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing opening a standalone file with Open File, opening a project folder workspace from Explorer, and opening a multi-root .code-workspace file from the File menu." controls muted></video> | **Open a file or workspace** (37s)<ul><li>Open a standalone file with **Open File** (`kb(workbench.action.files.openFile)`) for quick edits without a folder</li><li>Open a project folder from Explorer (`kb(workbench.action.files.openFolder)`) to browse and open project files</li><li>Open a multi-root `.code-workspace` file from **File > Open Workspace from File** to work across multiple folders</li></ul>**Read more:** [Workspaces](/docs/editing/workspaces/workspaces.md), [Multi-root workspaces](/docs/editing/workspaces/multi-root-workspaces.md) |
| <video src="images/introvideos/intro-workspace-ui-2026121301.mp4" poster="images/introvideos/intro-workspace-ui-poster-2026121301.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing browsing files in Explorer, switching views from the Activity Bar, editing files side by side, opening the Panel for Terminal and Problems, and checking the Status Bar." controls muted></video> | **Workspace and user interface tour** (27s)<ul><li>Browse files in Explorer (`kb(workbench.view.explorer)`) and switch views in the Activity Bar</li><li>Edit files side by side with Split Editor (`kb(workbench.action.splitEditor)`)</li><li>Toggle the Panel (`kb(workbench.action.togglePanel)`) for Terminal and Problems, and check the Status Bar</li></ul>**Read more:** [User interface overview](/docs/editing/getting-started/userinterface.md) |
| <video src="images/introvideos/intro-command-palette-navigation-2026121301.mp4" poster="images/introvideos/intro-command-palette-navigation-poster-2026121301.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing opening files with Quick Open, jumping to symbols with @, and running Settings, Split Editor Right, and Toggle Word Wrap from the Command Palette." controls muted></video> | **Command Palette and fast navigation** (27s)<ul><li>Jump to any file with Quick Open (`kb(workbench.action.quickOpen)`)</li><li>Navigate directly to symbols with Go to Symbol (`kb(workbench.action.gotoSymbol)`)</li><li>Run editor commands from the Command Palette (`kb(workbench.action.showCommands)`)</li></ul>**Read more:** [Code navigation](/docs/editing/editingevolved.md), [Tips and tricks](/docs/editing/getting-started/tips-and-tricks.md) |

## Edit and search code

| Video | Details |
|---|---|
| <video src="images/introvideos/intro-fast-editing-2026121301.mp4" poster="images/introvideos/intro-fast-editing-poster-2026121301.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing multi-cursor editing, moving, duplicating, and commenting lines, smart expand selection, column cursors, and code folding in app.js." controls muted></video> | **Fast code editing** (26s)<ul><li>Edit multiple occurrences at once with Add Next Match (`kb(editor.action.addSelectionToNextFindMatch)`)</li><li>Reorder lines (`kb(editor.action.moveLinesDownAction)`) and toggle comments (`kb(editor.action.commentLine)`)</li><li>Expand selections structurally (`kb(editor.action.smartSelect.expand)`) and fold code blocks</li></ul>**Read more:** [Basic editing](/docs/editing/codebasics.md) |
| <video src="images/introvideos/intro-search-replace-2026121301.mp4" poster="images/introvideos/intro-search-replace-poster-2026121301.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing in-file Find and Replace with Preserve Case, workspace regex search with file globs, side-by-side Replace diff preview, and opening results in a Search Editor." controls muted></video> | **Search and replace across files** (31s)<ul><li>Find (`kb(actions.find)`) and replace (`kb(editor.action.startFindReplaceAction)`) in a file with Preserve Case</li><li>Search across the workspace (`kb(workbench.action.findInFiles)`) using regex and file globs</li><li>Preview replace diffs side by side and open results in a Search Editor</li></ul>**Read more:** [Search and replace](/docs/editing/codebasics.md#search-across-files) |

## Run and debug

| Video | Details |
|---|---|
| <video src="images/introvideos/intro-integrated-terminal-2026121401.mp4" poster="images/introvideos/intro-integrated-terminal-poster-2026121401.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing opening the integrated terminal, listing project files, launching a Linux WSL shell, splitting terminal panes, and dragging a terminal tab beside app.js." controls muted></video> | **Integrated terminal** (39s)<ul><li>Toggle the terminal (`kb(workbench.action.terminal.toggleTerminal)`) directly in your project root</li><li>Choose any installed shell (such as PowerShell or Linux WSL) and split terminal panes (`kb(workbench.action.terminal.split)`)</li><li>Move a terminal into the editor area and drag its tab beside your code</li></ul>**Read more:** [Integrated terminal basics](/docs/terminal/basics.md) |
| <video src="images/introvideos/intro-integrated-browser-2026121501.mp4" poster="images/introvideos/intro-integrated-browser-poster-2026121501.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing opening the integrated browser from the Command Palette, previewing and filtering a web app side by side with code, opening the Add to Chat toolbar menu to inspect page elements, and asking a Chat agent to test the live page and report results." controls muted></video> | **Integrated browser** (53s)<ul><li>Open the integrated browser with **Browser: Open Integrated Browser** from the Command Palette (`kb(workbench.action.showCommands)`) and preview a local web app beside your code</li><li>Use the **Add to Chat** toolbar menu to highlight elements, attach screenshots, or send console logs to Chat</li><li>Enable **Share with Agent** so an AI agent can interact with the live page and report UX test results</li></ul>**Read more:** [Integrated browser](/docs/debugtest/integrated-browser.md) |
| <video src="images/introvideos/intro-debugging-basics-2026121401.mp4" poster="images/introvideos/intro-debugging-basics-poster-2026121401.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing clicking the editor gutter to set a breakpoint, inspecting variables and Watch expressions, stepping over code, evaluating in the Debug Console, and filtering debugger extensions by category." controls muted></video> | **Debugging basics** (28s)<ul><li>Click the editor gutter to set a breakpoint and start debugging (`kb(workbench.action.debug.start)`)</li><li>Inspect Variables and Call Stack, track values in Watch, step over (`kb(workbench.action.debug.stepOver)`), and evaluate in the Debug Console</li><li>Filter the Extensions view by **Category > Debuggers** (`@category:"debuggers"`) for other languages</li></ul>**Read more:** [Debugging quickstart](/docs/debugtest/quickstart.md) |

## Source control

| Video | Details |
|---|---|
| <video src="images/introvideos/intro-git-source-control-2026121401.mp4" poster="images/introvideos/intro-git-source-control-poster-2026121401.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing initializing a local Git repository, staging and committing project files, editing calc.js, peeking inline gutter diffs, reviewing side-by-side diffs, and viewing commits in the Source Control Graph." controls muted></video> | **Git source control basics** (32s)<ul><li>Open Source Control (`kb(workbench.view.scm)`) to initialize a repository and make an initial commit</li><li>Edit code to see gutter change indicators, click them to peek inline diffs, and review red/green diffs side by side</li><li>Stage changes (`+`), commit updates, and inspect history in the Source Control Graph</li></ul>**Read more:** [Source control overview](/docs/sourcecontrol/overview.md), [Source control quickstart](/docs/sourcecontrol/quickstart.md) |

## Customize and extend

| Video | Details |
|---|---|
| <video src="images/introvideos/intro-settings-themes-extensions-2026121401.mp4" poster="images/introvideos/intro-settings-themes-extensions-poster-2026121401.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing opening Settings from the Manage gear icon, switching User and Workspace scopes, live-previewing Color Themes, searching Keyboard Shortcuts, and finding Prettier in the Extensions Marketplace." controls muted></video> | **Settings, themes, and extensions** (31s)<ul><li>Open Settings (`kb(workbench.action.openSettings)`) from the Manage gear icon to search User and Workspace settings</li><li>Live-preview Color Themes (`kb(workbench.action.selectTheme)`) and search Keyboard Shortcuts (`kb(workbench.action.openGlobalKeybindings)`)</li><li>Browse and preview extensions like Prettier in the Extensions view (`kb(workbench.view.extensions)`)</li></ul>**Read more:** [Settings](/docs/configure/settings.md), [Color themes](/docs/configure/themes.md), [Extension Marketplace](/docs/configure/extensions/extension-marketplace.md) |
| <video src="images/introvideos/intro-custom-layout-2026121501.mp4" poster="images/introvideos/intro-custom-layout-poster-2026121501.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing Customize Layout, moving the Primary Side Bar, Activity Bar, and Panel, dragging Problems into the Side Bar, dragging the Command Palette, and arranging editors in a 2x2 grid." controls muted></video> | **Customize the layout** (34s)<ul><li>Use **Customize Layout** in the title bar to reposition the Primary Side Bar, Activity Bar, and Panel</li><li>Drag and drop views between regions, and drag the Command Palette by its top edge to reposition it</li><li>Arrange multiple files in a 2x2 editor grid with **View: Grid Editor Layout (2x2)**</li></ul>**Read more:** [Custom layout](/docs/configure/custom-layout.md) |
| <video src="images/introvideos/intro-profiles-2026121501.mp4" poster="images/introvideos/intro-profiles-poster-2026121501.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing opening a Rust project, browsing built-in Profile Templates, creating and activating a Rust profile, installing rust-analyzer inside it, and switching profiles to isolate installed extensions." controls muted></video> | **Profiles for different stacks** (46s)<ul><li>Open **Profiles** from the Manage gear icon to start from built-in templates or copy your Default profile</li><li>Install stack-specific extensions (such as `rust-analyzer`) inside a dedicated profile</li><li>Switch profiles cleanly with **Profiles: Switch Profile...** so each stack keeps its own extensions and settings</li></ul>**Read more:** [Profiles](/docs/configure/profiles.md) |

## Code with AI

| Video | Details |
|---|---|
| <video src="../agents/images/agents-overview/build-with-ai-overview-2026112501.mp4" poster="images/introvideos/intro-build-with-ai-poster-2026121501.png" style="min-width: 240px; width: 100%; max-width: 320px;" preload="none" title="Video showing code suggestions, agent edits reviewed alongside code, parallel reviews, and a destination filter checked in the integrated browser." controls muted></video> | **Build with AI and agents** (56s)<ul><li>Accept inline code suggestions and delegate multi-file edits to AI agents</li><li>Review agent edits alongside your code and run parallel review sessions</li><li>Verify web app changes directly inside the integrated browser</li></ul>**Read more:** [AI overview](/docs/agents/overview.md), [Agents quickstart](/docs/agents/quickstart.md) |

## Next steps

For more videos and tutorials, visit the official {% data variables.product.prodname_vscode_shortname %} YouTube channel, or follow a step-by-step written tutorial.

<div class="card-grid">
    <a class="card" href="https://www.youtube.com/@code">
        <i class="codicon codicon-play-circle" aria-hidden="true"></i>
        <p>Visit the {% data variables.product.prodname_vscode_shortname %} YouTube channel</p>
    </a>
    <a class="card" href="/docs/editing/getting-started/editor-tutorial">
        <i class="codicon codicon-edit" aria-hidden="true"></i>
        <p>Learn the basics of editing in {% data variables.product.prodname_vscode_shortname %}</p>
    </a>
    <a class="card" href="/docs/agents/agents-tutorial">
        <i class="codicon codicon-mortar-board" aria-hidden="true"></i>
        <p>Get started with agents in {% data variables.product.prodname_vscode_shortname %}</p>
    </a>
</div>
