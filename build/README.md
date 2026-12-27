# Build and documentation tools

The `build` folder contains the tools used to preview, validate, and maintain the documentation.
Run the named npm scripts from the repository root; see [package.json](../package.json) for the available commands.

* `preview/`: Local site preview, sidebar generation, and page rendering helpers.
* `checks/`: Content, links, navigation, product references, and findings validation.
* `workflow/`: Documentation planning, drafting, and review helpers.
* `media/`: Attended capture, replay, media preparation, storyboards, and recipes.
* `release/`: Release preparation and keybinding maintenance.
* `assets/`: Image, video, and embed utilities.
* `lib/`: Helpers shared by multiple tools.
* `schemas/`: JSON schemas used by the tools.

Site data, including the sitemap, lifecycle registry, and `keybindings/`, remains at the root of `build`.
See [CONTRIBUTING.md](../CONTRIBUTING.md) and [DOCS-AGENT-WORKFLOW.md](../DOCS-AGENT-WORKFLOW.md) for the associated workflows.

## Prepare a release

Run these commands from the repository root in Windows PowerShell, WSL, macOS, or Linux:

```text
npm run docs-release-part1 -- 1.151.0 2026-12-16 <commit-hash>
npm run docs-release-part2 -- 1.151.0 2026-12-23
```

Run `npm ci` in the operating system that will run the release scripts. Node.js 20.19 or later and a working Sharp text renderer are required. Don't share `node_modules` between Windows and WSL. If the WSL runtime can't render the social image, the scripts try `node.exe` from the same checkout for that step.

* Part 1 prepares the Stable release. Put a current `code-insiders` CLI on `PATH` to export the editor and Agents window keybindings. The export isolates Insiders user-data, extension, shared-data, and agent state directories under a temporary folder so it doesn't touch your existing profiles or extensions. Both exports run with extensions disabled. In WSL, it uses the Windows Insiders installation when available.
* Part 2 optimizes the current release's media in place and prepares the next Insiders release. Put FFmpeg with the `libx264` and `libwebp` encoders on `PATH`. The image optimizer can use `cwebp` instead of FFmpeg for WebP. Review the generated media and Markdown changes before publishing.

Existing Bash entry points still work. To run the media optimizer directly, use `node build/assets/optimize-media.js <images|videos> <media-folder>`.
