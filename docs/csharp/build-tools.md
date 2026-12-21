---
ContentId: 1d35afc9-2439-48bf-84e5-547446d89239
DateApproved: 12/21/2026
MetaDescription: C# Build Tools for Visual Studio
---
# Build Tools

This document is an overview of how to build your C# projects and solutions in the C# tools for {% data variables.product.prodname_vscode %}. It covers the features provided by the [C# Dev Kit](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit) extension.

## Building a solution

When C# Dev Kit has loaded your projects, it provides several tasks that operate on the solution and the projects contained in it. To build a specific solution, project, or folder of projects, right-click the solution file, project file, or folder in the Explorer view and select **Build**, **Rebuild**, **Clean**, or **Restore**. You can also right-click a project, the solution or workspace node, or a solution folder in the [C# Project Details view](/docs/csharp/project-management.md#chash-project-details-view). To build your entire solution, use the `.NET: Build` command:

![Screenshot showing the Command Palette filtered to .NET: Build, with the .NET: Build command highlighted.](images/build-tools/net-build-command-2026121601.png)

You can also build your solution using the Tasks feature of {% data variables.product.prodname_vscode %}. C# Dev Kit integrates with the Task system and registers several tasks under the `dotnet` grouping. Here's what that looks like:

![Screenshot showing the Tasks: Run Task picker listing the dotnet tasks contributed by C# Dev Kit, including build and clean.](images/build-tools/show-dotnet-tasks-2026121601.png)

The `build` task builds the open solution via the [dotnet build](https://learn.microsoft.com/dotnet/core/tools/dotnet-build) command, and the `clean` task cleans all solution outputs via the [dotnet clean](https://learn.microsoft.com/dotnet/core/tools/dotnet-clean) command.

You can also `watch` specific projects with these tasks. Watching a project means looking at the project's files and rebuilding the project whenever those change. This is the same as running the [dotnet watch](https://learn.microsoft.com/dotnet/core/tools/dotnet-watch) command against the project directly, only integrated into your editor.

## Managing project files

The project file is an extensible XML document that describes how your project should build. You can learn more about .NET Project files in the [.NET project SDKs documentation](https://learn.microsoft.com/dotnet/core/project-sdk/overview), but in general you modify your build by adding Properties (XML elements with inner values) and Items (XML elements with attributes).

To add editor features like code completion for properties and items, syntax highlighting, and tooltips for common project properties, you can install the [MSBuild project tools](https://marketplace.visualstudio.com/items?itemName=tintoy.msbuild-project-tools) extension. Note that this extension is a community project and is not directly supported by Microsoft.
