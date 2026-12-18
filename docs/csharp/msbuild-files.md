---
ContentId: 491c9b8f-4c55-4e88-8acf-55dab505ec01
DateApproved: 12/7/2026
MetaDescription: Edit MSBuild project files, props, and targets in {% data variables.product.prodname_vscode %} with C# Dev Kit completions, diagnostics, navigation, and NuGet package CodeLens.
---
# Edit MSBuild files

.NET projects are defined by MSBuild files, such as project files (`.csproj`), shared property files (`.props`), and target files (`.targets`). The [C# Dev Kit extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit) includes an MSBuild language service that helps you edit these files with completions, diagnostics, navigation, and inline NuGet package information.

## Supported files

The MSBuild language service works with the following files:

* Project files, such as `.csproj` and `.proj` files
* `.props` files, including `Directory.Build.props` and `Directory.Packages.props`
* `.targets` files, including `Directory.Build.targets`
* `.tasks` files
* `.csproj.user` files

{% data variables.product.prodname_vscode_shortname %} uses the **MSBuild** language mode for these files. You can see the language mode in the Status Bar when an MSBuild file is open.

## Editing features

When you open an MSBuild file, C# Dev Kit provides the following features:

* **Completions**: Get suggestions for MSBuild elements, properties, items, item metadata, NuGet package names, and package versions as you type. Completions are triggered when you type characters such as `<`, `$(`, `@(`, and `%(`.
* **Hover information**: Hover over an element or property to see a description of what it does.
* **Diagnostics**: Problems in the file appear as squiggles in the editor and in the **Problems** panel.
* **Quick fixes**: For diagnostics that have a fix, select the lightbulb or press `kb(editor.action.quickFix)` to apply it.
* **Go to Definition**: Press `kb(editor.action.revealDefinition)` to go to where a symbol is defined, such as an imported `.props` or `.targets` file. Only definitions inside your workspace folders are opened.
* **Outline**: Use the **Outline** view or **Go to Symbol in Editor** (`kb(workbench.action.gotoSymbol)`) to navigate between targets, property groups, item groups, and imports.
* **Semantic highlighting**: Properties, items, package names, package versions, and MSBuild expressions are colorized based on their meaning.

## NuGet package CodeLens

C# Dev Kit shows CodeLens information above the project element and above each NuGet package declaration, such as `<PackageReference>` and `<PackageVersion>`. This information lets you review and update your packages without leaving the file.

* **Project summary**: The project element shows the number of package references and project references in the file.
* **Current version**: Each package shows its current version with a status indicator: 🟢 when the package is on the latest stable version, ⬆️ when a newer version is available, and ⚠️ when the version has a known vulnerability. Select the version to pick a different version from the configured package sources.
* **Latest version**: When a newer stable version is available, select **latest** to update the package to that version.
* **Vulnerabilities**: When the current version has a known vulnerability, the CodeLens shows its severity. Vulnerability information is shown for saved files.
* **Package source**: The CodeLens shows which configured NuGet source provides the package information. For packages from nuget.org, select **nuget.org** to open the package page in your browser.

If your solution uses [central package management](https://learn.microsoft.com/nuget/consume-packages/central-package-management), a `<PackageReference>` without a version gets its version from a `<PackageVersion>` element in `Directory.Packages.props`. Select the version CodeLens to open the central version declaration.

To include prerelease versions when you change a package version, enable the `setting(nuget.includePrereleasePackageVersions)` setting.

![Screenshot showing NuGet package CodeLens in Bank.csproj with an update-available icon next to the installed Serilog version, the latest available version, and the package source.](images/msbuild-files/nuget-package-codelens-2026121701.png)

For other ways to add, update, and remove packages, see [NuGet in {% data variables.product.prodname_vscode_shortname %}](/docs/csharp/package-management.md).

## Turn off the MSBuild language service

The MSBuild language service is enabled by default. To turn it off, disable the `setting(dotnet.msbuild.languageService.enabled)` setting, and then reload the window.

> [!NOTE]
> If you also have the **MSBuild Project Tools** extension installed, its features might conflict with the MSBuild language features in C# Dev Kit. To resolve the conflict, disable the MSBuild Project Tools extension, or turn off the C# Dev Kit MSBuild language features with the `setting(dotnet.msbuild.languageService.enabled)` setting.

## Next steps

* [Project management](/docs/csharp/project-management.md): learn how C# Dev Kit loads your projects and solutions.
* [NuGet in {% data variables.product.prodname_vscode_shortname %}](/docs/csharp/package-management.md): manage the NuGet packages in your projects.
* [Build tools](/docs/csharp/build-tools.md): build your projects and solutions.
