---
ContentId: 47A8BA5A-A103-4B61-B5FB-185C15E54C52
DateApproved: 12/15/2026
MetaDescription: Get the best out of {% data variables.product.prodname_vscode %} for Markdown
---
# Markdown and {% data variables.product.prodname_vscode %}

Working with Markdown files in {% data variables.product.prodname_vscode %} is simple, straightforward, and fun. Besides {% data variables.product.prodname_vscode_shortname %}'s basic editing, there are a several Markdown-specific features that help you be more productive.

>**Note**: To help get you started with editing Markdown files, you can use the [Doc Writer profile template](/docs/configure/profiles.md#doc-writer-profile-template) to install useful extensions (spell checker, Markdown linter) and configure appropriate setting values.

## Editing Markdown

### Document outline

The Outline view is a separate section in the bottom of the File Explorer. When expanded, it shows the symbol tree of the currently active editor. For Markdown files, the symbol tree is the Markdown file's header hierarchy.

![Markdown Outline view](images/Markdown/markdown-outline-view.png)

The Outline view is a great way to review your document's header structure and outline.

### Snippets for Markdown

{% data variables.product.prodname_vscode_shortname %} includes some useful snippets that can speed up writing Markdown. This includes snippets for code blocks, images, and more. Press `kb(editor.action.triggerSuggest)` (Trigger Suggest) while editing to see a list of suggested Markdown snippets. You can also use the dedicated snippet picker by selecting **Insert Snippet** in the Command Palette.

>**Tip:** You can add in your own User Defined Snippets for Markdown. Take a look at [User Defined Snippets](/docs/editing/userdefinedsnippets.md) to find out how.

### Go to header in file

Use `kb(workbench.action.gotoSymbol)` to quickly jump to a header in the current file.

![Jumping to a header in a Markdown file](images/Markdown/go-to-symbol.png)

You can browse through all headers in the file or start typing a header name to find just the one you are after. Once you've found the header you what, press `kbstyle(Enter)` to move your cursor to it. Press `kbstyle(Esc)` to cancel jumping to the header.

### Go to header in workspace

Use `kb(workbench.action.showAllSymbols)` to search through headers across all Markdown files in the current workspace.

![Jumping to a header across all Markdown files in a workspace](images/Markdown/go-to-symbol-in-workspace.png)

Start typing a header name to filter down the list and find the header you are after.

### Path completions

Path completions help with create links to files and images. These paths are shown automatically by [IntelliSense](/docs/editing/intellisense.md) as you type the path of an image or link, and can also be manually requested by using `kb(editor.action.triggerSuggest)`.

![Path completions in a Markdown link](images/Markdown/path-completions.png)

Paths starting with `/` are resolved relative to the current workspace root, while paths staring with `./` or without any prefix are resolved relative to the current file. Path suggestions are automatically shown when you type `/` or can be manually invoked by using `kb(editor.action.triggerSuggest)`.

Path IntelliSense can also help you link to headers within the current file or within another Markdown file. Start the path with `#` to see completions for all the headers in the file (depending on your settings, you might need to use `kb(editor.action.triggerSuggest)` to see these):

![Header section suggestions in a Markdown link](images/Markdown/path-completions-header.png)

You can disable path IntelliSense with `"markdown.suggest.paths.enabled": false`.

### Creating links to a header in another file

Need to link to a header in another Markdown document but don't remember or want to type out the full file path? Try using workspace header completions! To start, just type `##` in a Markdown link to see a list of all Markdown headers from the current workspace:

![Suggestions for all Markdown headers in the current workspace](images/Markdown/md-workspace-header-suggestion.png)

Accept one of these completions to insert the full link to that header, even if it's in another file:

![Adding a link to the selected header in another file](images/Markdown/md-workspace-header-suggestion-insert.png)

You can configure if/when workspace header completions show with the `setting(markdown.suggest.paths.includeWorkspaceHeaderCompletions)` setting. Valid setting values are:

* `onDoubleHash` (the default)—Show workspace header completions only after you type `##`.
* `onSingleOrDoubleHash`—Show workspace header completions after you type `#` or `##`.
* `never`—Never show workspace header completions.

Keep in mind that finding all headers in the current workspace can be expensive, so there might be a slight delay the first time they are requested, especially for workspaces with lots of Markdown files.

### Inserting images and links to files

In addition to [path completion](#path-completions), {% data variables.product.prodname_vscode_shortname %} also supports a few other ways to insert images and file links into your Markdown documents:

You can **Drag and drop** a file from {% data variables.product.prodname_vscode_shortname %}'s Explorer or from your operating system into a Markdown editor. Start by dragging a file from {% data variables.product.prodname_vscode_shortname %}'s Explorer over your Markdown code and then hold down `kbstyle(Shift)` to start dropping it into the file. The preview cursor shows where it will be inserted when you drop it.

<video src="images/Markdown/drop-link.mp4" title="Video showing Inserting a Markdown link by dragging and dropping from the explorer." autoplay loop controls muted></video>

If you prefer using the keyboard, you can also **Copy and paste** a file or image data into a Markdown editor. When you paste a file, a link to a file, or a URL, you can choose to insert a Markdown link or to include the link as plain text.

![Inserting a Markdown link by pasting a link in the editor](images/Markdown/markdown-paste-link.png)

Or you can use the  **Markdown: Insert Image from Workspace** command to insert images and  **Markdown: Insert Link to File in Workspace** to insert file links.

Inserted images use Markdown image syntax `![](path/to/image.png)`. Links insert a normal Markdown link `[](path/to/file.md)`.

By default {% data variables.product.prodname_vscode_shortname %} automatically copies dropped or pasted images outside of the workspace into your workspace. The `setting(markdown.copyFiles.destination)` setting controls where the new image file should be created. This setting maps [globs](/docs/editor/glob-patterns.md) that match on the current Markdown document to image destinations. The image destinations can also use some simple variables. See the `setting(markdown.copyFiles.destination)` setting description for information about the available variables.

For example, if you want every Markdown file under `/docs` in your workspace to put new media files into an `images` directory specific to the current file, you can write:

```jsonc
"markdown.copyFiles.destination": {
  "/docs/**/*": "images/${documentBaseName}/"
}
```

Now when a new file is pasted in `/docs/api/readme.md`, the image file is created at `/docs/api/images/readme/image.png`.

You can even use simple regular expressions to transform variables in a [similar way to snippets](/docs/editing/userdefinedsnippets.md#variable-transforms). For example, this transform uses only the first letter of the document file name when creating the media file:

```jsonc
"markdown.copyFiles.destination": {
  "/docs/**/*": "images/${documentBaseName/(.).*/$1/}/"
}
```

When a new file is pasted into `/docs/api/readme.md`, the image is now created under `/docs/api/images/r/image.png`.

### Generating alt text for images

You can use AI to generate or update alt text for images in Markdown files. To generate alt text:

1. Make sure you have [set up Copilot](/docs/setup/copilot.md) in your {% data variables.product.prodname_vscode_shortname %} environment. You can get started with Copilot for free.

1. Open a Markdown file.
1. Put the cursor on an image link.
1. Select the Code Action (lightbulb) icon and select **Generate alt text**.

    ![Screenshot showing a Code Action menu with Generate alt text option for a Markdown image link.](../editing/images/copilot-smart-actions/generate-alt-text.png)

1. If you already have an alt text, select the Code Action, and select **Refine alt text**.

### Smart selection

Smart selection lets you quickly expand and shrink selection in Markdown documents. This can be used to quickly select entire block elements (such as code blocks or tables) and to select the entire contents of a header section in the Markdown file.

Smart selection uses the following commands:

* Expand: `kb(editor.action.smartSelect.expand)`
* Shrink: `kb(editor.action.smartSelect.shrink)`

Selection applies to the following, and follows a traditional hierarchical pattern:

* Headers
* Lists
* Block quotes
* Fenced code blocks
* Html code blocks
* Paragraphs

<video src="images/Markdown/smart-select.mp4" title="Video showing Smart select within a Markdown document expands from a block element, to the block element containing it, to the rest of the content under a header, to the header itself." autoplay loop controls muted></video>

### Link validation

Link validation checks local links in your Markdown code to make sure they are valid. This can catch common mistakes, such linking to a header that was renamed or to a file that no longer exists on disk.

![A warning shown in the editor when linking to a file that does not exist](images/Markdown/link-validation.png)

Link validation is off by default. To enable it, set `"markdown.validate.enabled": true`. {% data variables.product.prodname_vscode_shortname %} then analyzes Markdown links to headers, images, and other local files. Invalid links are reported as either warnings or errors. All link validation happens locally and there is no checking of external http(s) links.

There are a few settings you can use to customize link validation:

* `setting(markdown.validate.fileLinks.enabled)` - Enable/disable validation of links to local files: `[link](/path/to/file.md)`
* `setting(markdown.validate.fragmentLinks.enabled)` - Enable/disable validation of links to headers in the current file: `[link](#some-header)`
* `setting(markdown.validate.fileLinks.markdownFragmentLinks)` - Enabled/disable validation of links to headers in the other markdown file: `[link](other-file.md#some-header)`
* `setting(markdown.validate.referenceLinks.enabled)` - Enable/disable validation of reference links: `[link][ref]`.
* `setting(markdown.validate.ignoredLinks)` - A list of link globs that skip validation. This is useful if you link to files that don't exist on disk but do exist once the Markdown is published.

### Find All References to headers and links

Use the **Find All References** (`kb(references-view.findReferences)`) command to find all locations in the current workspace where a Markdown header or link is referenced:

![Screenshot showing the References view with seven results across three Markdown files for the IntelliSense heading](images/Markdown/find-all-references.png)

**Find All References** is supported for:

* Headers: `# My Header`. Shows all links to `#my-header`.
* External links: `[text](http://example.com)`. Shows all links to `http://example.com`.
* Internal links: `[text](./path/to/file.md)`. Shows all links to `./path/to/file.md`
* Fragments in links: `[text](./path/to/file.md#my-header)`. Shows all links to `#my-header` in `./path/to/file.md`

### Rename headers and links

Tired of accidentally breaking links when you change a Markdown header? Try using **Rename Symbol** (`kb(editor.action.rename)`) instead. After you type the new header name and press `kbstyle(Enter)`, {% data variables.product.prodname_vscode_shortname %} updates the header and automatically updates all links to that header:

<video src="images/Markdown/rename-header.mp4" title="Video showing Renaming a Markdown header to update all links to it." autoplay loop controls muted></video>

You can also use `kb(editor.action.rename)` on:

* Headers: `# My Header`. This updates all links to `#my-header`.
* External links: `[text](http://example.com/page)`. This updates all places that linked to `http://example.com/page`
* Internal links: `[text](./path/to/file.md)`. This renames the file `./path/to/file.md` and also updates all links to it.
* Fragments in links: `[text](./path/to/file.md#my-header)`. This renames the header in `./path/to/file.md` and also updates all links to it.

### Automatic link updates on file move or rename

With automatic Markdown link updating, {% data variables.product.prodname_vscode_shortname %} will automatically update Markdown links whenever a linked to file is moved or renamed. You can enable this feature with the `setting(markdown.updateLinksOnFileMove.enabled)` setting. Valid setting values are:

* `never` (the default) — Don't try to update links automatically.
* `prompt` — Confirm before updating links.
* `always` — Update links automatically without confirmation.

Automatic link updating detects renames of Markdown files, images, and directories. You can enable it for additional file types with `setting(markdown.updateLinksOnFileMove.include)`.

## Markdown Editor

`feature(markdown-editor)`

The Markdown Editor lets you edit rendered Markdown directly, without switching between the text editor and a separate preview. It is available in regular editor windows and the {% data variables.copilot.agents_window %}.

To open a Markdown file in the experimental editor:

1. Open a `.md` file.

1. In the breadcrumbs bar, select the editor type dropdown, such as **Text Editor**.

    ![Screenshot of the editor type dropdown showing the option to select Markdown Editor.](images/Markdown/markdown-editor-dropdown.png)

1. Select **Markdown Editor**.

Alternatively, in the editor title, select **More Actions** (**...**) > **Reopen Editor With** > **Markdown Editor**. You can also run **View: Reopen Editor With...** from the Command Palette (`kb(workbench.action.showCommands)`).

To make the experimental editor the default for Markdown files in the {% data variables.copilot.agents_window %}, see [View and edit Markdown files in the {% data variables.copilot.agents_window %}](/docs/agents/run/agents-window-configuration.md#view-and-edit-markdown-files).

### Use the Markdown editor

The editor has a toggle to switch between editing and locked modes. In locked mode, the document is read-only and rendered, while in editing mode, you can modify the content directly.

1. If the mode control shows **Locked**, select it to switch to **Editing**.

    ![Screenshot of the Markdown editor in Editing mode, showing the mode control set to Editing.](images/Markdown/markdown-editor-editing-mode.png)

1. Notice how the text at the cursor location is editable and how the Markdown syntax is visible. Place the cursor in the document and type to edit the content directly. Use Markdown syntax to format your content.

    ![Screenshot of a short document in Editing mode, with the cursor in a paragraph, visible Markdown syntax, and the mode control.](images/Markdown/markdown-editor-editing-mode-cursor.png)

1. Save the file as usual. To read without accidentally changing the document, select the mode control to switch back to **Locked**. The document remains rendered and read-only.

Git change markers in the margin show added, modified, and deleted content as you edit. Undo or revert the corresponding changes to remove the markers.

To copy a code sample without editing it, hover over a rendered fenced code block and select **Copy**. This copies the complete block.

On a blank line in Editing mode, select **+** in the gutter or press `kb(markdown.editor.openInsertMenu)` to insert blocks such as tables, code blocks, or Mermaid diagrams. Set `setting(markdown.editor.insertActions.enabled)` to `false` to hide the gutter insert menu.

Hold `kbstyle(Alt)` (`kbstyle(Option)` on macOS) and select a file link to open it to the side. To middle-click file links into a [modal editor](/docs/editing/getting-started/userinterface.md#modal-editors), enable `setting(workbench.editor.openLinksInModalOnMiddleClick)`.

To return to the raw Markdown source, select **Text Editor** from the editor type dropdown in the breadcrumbs bar.

#### Edit Mermaid flowcharts visually (Experimental)

To edit Mermaid flowcharts directly in the Markdown editor, turn on `setting(markdown-mermaid.interactiveEditing.enabled)` (off by default) and switch to **Editing** mode:

* Double-click a node or arrow to edit its label.
* Drag from a connection point on a node to another node to connect them, or drag to empty space to create a connected node.

The editor updates the underlying Mermaid source automatically as you make changes.

## Markdown preview

{% data variables.product.prodname_vscode_shortname %} supports Markdown files out of the box. You just start writing Markdown text, save the file with the `.md` extension and then you can toggle the visualization of the editor between the code and the preview of the Markdown file; obviously, you can also open an existing Markdown file and start working with it. To switch between views, press `kb(markdown.togglePreview)` in the editor. You can view the preview side-by-side (`kb(markdown.showPreviewToSide)`) with the file you are editing and see changes reflected in real-time as you edit.

Here is an example with a simple file.

![Markdown Preview](images/Markdown/preview.png)

>**Tip:** You can also right-click on the editor Tab and select **Open Preview** (`kb(markdown.togglePreview)`) or use the **Command Palette** (`kb(workbench.action.showCommands)`) to run the **Markdown: Open Preview to the Side** command (`kb(markdown.showPreviewToSide)`).

### Dynamic previews and preview locking

By default, Markdown previews automatically update to preview the currently active Markdown file:

<video src="images/Markdown/md-dynamic-preview.mp4" title="Video showing The preview automatically switching to preview the current Markdown document." autoplay loop controls muted></video>

You can lock a Markdown preview using the **Markdown: Toggle Preview Locking** command to keep it locked to its current Markdown document. Locked previews are indicated by **\[Preview]** in the title:

![A locked Markdown preview](images/Markdown/locked-preview-title.png)

>**Note:** The **Markdown: Toggle Preview Locking** command is available only if Markdown preview is the active Tab.

### Editor and preview synchronization

{% data variables.product.prodname_vscode_shortname %} automatically synchronizes the Markdown editor and the preview panes. Scroll the Markdown preview and the editor is scrolled to match the preview's viewport. Scroll the Markdown editor and the preview is scrolled to match its viewport:

<video src="images/Markdown/preview-scroll-sync.mp4" title="Video showing Markdown Preview editor selection scroll sync." autoplay loop controls muted></video>

You can disable scroll synchronization using the `setting(markdown.preview.scrollPreviewWithEditor)` and `setting(markdown.preview.scrollEditorWithPreview)` [settings](/docs/configure/settings.md).

The currently selected line in the editor is indicated in the Markdown preview by a light gray bar in the left margin:

![Markdown Preview editor line marker](images/Markdown/preview-selection-marker.png)

Additionally, double-clicking an element in the Markdown preview will automatically open the editor for the file and scroll to the line nearest the clicked element.

<video src="images/Markdown/double-click-preview-switch.mp4" title="Video showing Markdown Preview double click switches to editor." autoplay loop controls muted></video>

### Markdown preview in diff view

The Markdown preview can also render diffs, showing the rendered document with changes highlighted instead of the raw Markdown source.

This behavior is opt-in. You can switch a single diff to the preview, or change the default editor used for Markdown diffs.

#### Open a single diff in the Markdown preview

To switch an open Markdown diff (for example, a file opened from the **Source Control** view) to the rendered preview:

1. With the diff editor active, run **View: Reopen Editor With...** from the Command Palette (`kb(workbench.action.showCommands)`).
1. Select **Markdown Preview**.

To switch back, run **View: Reopen Editor With...** again and select the default text editor.

#### Set the Markdown preview as the default editor

To make the Markdown preview the default editor for all `.md` files, including diffs, configure the `setting(workbench.editorAssociations)` setting:

```json
"workbench.editorAssociations": {
    "*.md": "vscode.markdown.preview.editor"
}
```

With this setting, opening a Markdown file from the Explorer or a Markdown diff from Source Control opens the rendered preview by default. You can still use **View: Reopen Editor With...** to switch an individual editor back to the text view.

#### Use the Markdown preview only for diffs

To render only Markdown diffs in the preview while keeping regular file opens in the text editor, use the `setting(workbench.diffEditorAssociations)` setting:

```json
"workbench.diffEditorAssociations": {
    "*.md": "vscode.markdown.preview.editor"
}
```

`workbench.diffEditorAssociations` takes precedence over `workbench.editorAssociations` for diff views. You can combine the two settings to make the preview the default for normal file opens while keeping diffs in the text editor:

```json
"workbench.editorAssociations": {
    "*.md": "vscode.markdown.preview.editor"
},
"workbench.diffEditorAssociations": {
    "*.md": "default"
}
```

#### Inline and side-by-side layouts

Markdown diff previews support both side-by-side and inline layouts, like text diff editors. Switching the layout updates the default for any new Markdown diff editors you open.

In a side-by-side preview, the two editors stay scroll-synced to keep matching content lined up as you scroll. Changed lines are highlighted, and changes within a line are highlighted more strongly to call out the exact word or phrase that was modified.

### Mermaid diagram rendering

{% data variables.product.prodname_vscode_shortname %}'s built-in Markdown preview renders [Mermaid](https://mermaid.js.org) diagrams in `mermaid` fenced code blocks.

````markdown
```mermaid
flowchart LR
  Sleep[Sleep] --> Wake{Awake?}
  Wake -->|No| Sleep
  Wake -->|Hungry| Snack[Get treat]
  Wake -->|Not in sunbeam| Move[Move to sunbeam]
  Wake -->|Human is typing| Keyboard[Sleep on keyboard]
  Snack --> Sleep
  Move --> Sleep
  Keyboard --> Sleep
```
````

In the rendered preview, you can pan and zoom larger diagrams to inspect them in place. By default, mouse navigation uses `kbstyle(Alt)` (`kbstyle(Option)` on macOS): hold it and drag to pan, scroll to zoom, or click the diagram to zoom in. Hold `kbstyle(Alt)`+`kbstyle(Shift)` and click to zoom out. You can also use a pinch gesture to zoom without holding `kbstyle(Alt)`.

Hover over or focus the diagram to show controls for toggling pan mode, zooming in, zooming out, and resetting pan and zoom. Open the context menu for a rendered diagram and select **Copy Diagram Source** to copy its Mermaid source.

### Math formula rendering

{% data variables.product.prodname_vscode_shortname %}'s built-in Markdown preview renders math equations using [KaTeX](https://katex.org/).

![Markdown Preview rendering of math formulas with KaTeX](images/Markdown/math-formula-rendering.png)

Inline math equations are wrapped in single dollar signs:

```markdown
Inline math: $x^2$
```

You can create a math equation block with double dollar signs:

```markdown
Math block:

$$
\displaystyle
\left( \sum_{k=1}^n a_k b_k \right)^2
\leq
\left( \sum_{k=1}^n a_k^2 \right)
\left( \sum_{k=1}^n b_k^2 \right)
$$
```

You can set `"markdown.math.enabled": false` to disable the rendering of math formulas in Markdown files.

## Extending the Markdown preview

Extensions can contribute custom styles and scripts to the Markdown preview to change its appearance and add new functionality. Here's a set of example extensions that customize the preview:

<div class="marketplace-extensions-markdown-preview-curated"></div>

### Using your own CSS

You can also use your own CSS in the Markdown preview with the `"markdown.styles": []` [setting](/docs/configure/settings.md). This lists URLs for style sheets to load in the Markdown preview. These stylesheets can either be `https` URLs, or relative paths to local files in the current workspace.

For example, to load a stylesheet called `Style.css` at the root of your current workspace, use **File** > **Preferences** > **Settings** to bring up the workspace `settings.json` file and make this update:

```json
// Place your settings in this file to overwrite default and user settings.
{
    "markdown.styles": [
        "Style.css"
    ]
}
```

### Keep trailing whitespace in order to create line breaks

To create [hard line breaks](https://spec.commonmark.org/0.29/#hard-line-breaks), Markdown requires two or more spaces at the end of a line. Depending on your user or workspace settings, {% data variables.product.prodname_vscode_shortname %} might be configured to remove trailing whitespace. In order to keep trailing whitespace in Markdown files only, you can add these lines to your `settings.json`:

```json
{
  "[markdown]": {
    "files.trimTrailingWhitespace": false
  }
}
```

## Markdown preview security

For security reasons, {% data variables.product.prodname_vscode_shortname %} restricts the content displayed in the Markdown preview. This includes disabling script execution and only allowing resources to be loaded over `https`.

When the Markdown preview blocks content on a page, an alert popup is shown in the top right corner of the preview window:

![Markdown security alert](images/Markdown/security-alert.png)

You can change what content is allowed in the Markdown preview by clicking on this popup or running the **Markdown: Change preview security settings** command in any Markdown file:

![Markdown security selector](images/Markdown/security-selector.png)

The Markdown preview security settings apply to all files in the workspace.

Here are the details about each of these security levels:

### Strict

This is the default setting. Only loads trusted content and disables script execution. Blocks `http` images.

We recommended that you keep `Strict` security enabled, unless you have a very good reason to change it AND you trust all Markdown files in the workspace.

### Allow insecure content

Keeps scripts disabled but allows content to be loaded over `http`.

### Disable

Disables additional security in the preview window. This allows script execution and also allows content to be loaded over `http`.

## Doc Writer profile template

[Profiles](https://code.visualstudio.com/docs/configure/profiles) let you quickly switch your extensions, settings, and UI layout depending on your current project or task. To help you get started with editing Markdown, you can use the [Doc Writer profile template](/docs/configure/profiles.md#doc-writer-profile-template), which is a curated profile with useful extensions and settings. You can use a profile template as is or use it as a starting point to customize further for your own workflows.

You select a profile template through the **Profiles** > **Create Profile...** dropdown:

![Create Profile dropdown with profile templates](images/Markdown/profile-template-dropdown.png)

Once you select a profile template, you can review the settings and extensions, and remove individual items if you don't want to include them in your new Profile. After creating the new profile based on a template, changes made to settings, extensions, or UI are persisted in your profile.

## Markdown extensions

In addition to the functionality {% data variables.product.prodname_vscode_shortname %} provides out of the box, you can install an extension for greater functionality.

<div class="marketplace-extensions-markdown-curated"></div>

> Tip: Select an extension tile to read the description and reviews to decide which extension is best for you. See more in the [Marketplace](https://marketplace.visualstudio.com).

## Next steps

Read on to find out about:

* [CSS, SCSS, and Less](/docs/languages/css.md) - Want to edit your CSS? {% data variables.product.prodname_vscode_shortname %} has great support for CSS, SCSS, and Less editing.

## Common questions

### Is there spell checking?

Not installed with {% data variables.product.prodname_vscode_shortname %} but there are spell checking extensions. Check the [{% data variables.product.prodname_vs_marketplace %}](https://marketplace.visualstudio.com/vscode) to look for useful extensions to help with your workflow.

### Does {% data variables.product.prodname_vscode_shortname %} support GitHub Flavored Markdown?

No, {% data variables.product.prodname_vscode_shortname %} targets the [CommonMark](https://commonmark.org) Markdown specification using the [markdown-it](https://github.com/markdown-it/markdown-it) library. GitHub is moving toward the CommonMark specification, which you can read about in this [update](https://github.blog/2017-03-14-a-formal-spec-for-github-markdown/).
