---
ContentId: 90d72255-dbe2-402a-aecc-a6edd12aadba
DateApproved: 12/21/2026
MetaDescription: Learn how C# Dev Kit loads your C# projects in solution mode or workspace development mode, and how to manage projects and solutions in {% data variables.product.prodname_vscode %}.
---
# Project management

When you open a folder that contains C# projects, the [C# Dev Kit extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit) loads those projects so that you get IntelliSense, build, debug, and test support. C# Dev Kit can load your projects from a **solution** file, or it can discover the projects in your workspace without a solution. This article explains how C# Dev Kit chooses what to load, how to switch between solutions, and how to work with projects by using the Explorer and the **C# Project Details** view.

## Solution mode and workspace development mode

C# Dev Kit loads your projects in one of two ways:

* **Solution mode**: C# Dev Kit loads the projects in a solution file (`.sln`, `.slnx`, or `.slnf`). The status bar shows the name of the open solution.
* **Workspace development mode**: C# Dev Kit discovers and loads the C# projects in your workspace without a solution file. The status bar shows **C# Workspace Dev Mode**.

When you open a folder, C# Dev Kit chooses what to load as follows:

1. If you previously opened a solution in this folder, C# Dev Kit opens the same solution again.
1. Otherwise, if the `setting(dotnet.defaultSolution)` setting points to a solution file that exists, C# Dev Kit opens that solution.
1. Otherwise, C# Dev Kit looks for solution files (`.sln`, `.slnx`, or `.slnf`) in the root of the folder. Solution files in subfolders aren't opened automatically.
    * If the root contains no solution file, C# Dev Kit uses workspace development mode.
    * If the root contains one solution file, C# Dev Kit opens that solution.
    * If the root contains more than one solution file, C# Dev Kit doesn't load any projects yet. When you open a C# file, C# Dev Kit asks you to open a solution. If you dismiss the prompt, select **No Solution** in the Status Bar to choose a solution later.

If you open a [multi-root workspace](/docs/editing/workspaces/multi-root-workspaces.md), C# Dev Kit uses workspace development mode unless you previously opened a solution or `setting(dotnet.defaultSolution)` specifies one.

To open a solution file that's in a subfolder, run **.NET: Switch Solution** from the Command Palette. The solution picker searches the whole folder, excluding `bin`, `obj`, and `node_modules` folders.

![Screenshot showing the C# Workspace Dev Mode status bar item, a Projects: 1 count, and the Bank project in the C# Project Details view.](images/project-management/workspace-development-mode.png)

Workspace development mode is useful for folders that don't have a solution file, such as repositories that contain several independent projects. If your workspace contains more than 500 C# projects, C# Dev Kit asks you to open or create a solution that contains the projects you need, to load all projects with reduced performance, or to continue without loading the projects, with reduced editing features.

### Switch to a different solution

To open a different solution, use one of these options:

* Run **.NET: Switch Solution** from the Command Palette (`kb(workbench.action.showCommands)`) and select a solution file.
* In the Explorer view, right-click a `.sln`, `.slnx`, or `.slnf` file and select **Switch Solution**.

### Create a solution file from workspace development mode

When you're in workspace development mode, you can save the loaded projects to a solution file. Run **.NET: Create a Solution File** from the Command Palette, and then choose a name, location, and solution file format.

## Work with projects in the Explorer

C# Dev Kit uses the built-in Explorer view for your source files and folders. You open, create, rename, and delete files as you do for any other folder in {% data variables.product.prodname_vscode_shortname %}. By default, SDK-style projects include all source files in the project folder, so new files that you save in the project folder are part of the project.

C# Dev Kit adds .NET actions to the Explorer context menu. Right-click an item to access the actions:

* **Project files (`.csproj`) and folders that contain projects**: **Build**, **Rebuild**, **Clean**, **Restore**, **Publish**, **Debug**, **Add Project Reference**, **Remove Project Reference**, **C# Package Management**, and **Manage User Secrets**.
* **Solution files (`.sln`, `.slnx`, and `.slnf`)**: **Build**, **Rebuild**, **Clean**, **Restore**, and **Switch Solution**.
* **Folders**: **New .NET File** and **New .NET Project**, to create a file or project from a template.
* **C# files and project files**: **Reveal in C# Project Details**, to show the owning project in the C# Project Details view.

![Screenshot showing the Explorer context menu for Bank.csproj with C# Dev Kit build, debug, and package management actions.](images/project-management/explorer-project-actions.png)

### Manage the projects in a solution

When a solution is open, you can add and remove projects from it. In the Explorer view, right-click the open `.sln` or `.slnx` file, select **Solution File Management**, and then select one of these actions:

* **New Project**: create a project from a template and add it to the solution.
* **Add Existing Project**: add a project file from disk to the solution.
* **Remove Project from Active Solution**: remove a project from the solution. The project files aren't deleted from disk.

![Screenshot showing the Solution File Management submenu for Bank.slnx with New Project, Add Existing Project, and Remove Project from Active Solution.](images/project-management/solution-file-actions.png)

If you right-click a project file that isn't part of the open solution, you can also select **Add to Open Solution**.

## C# Project Details view

The **C# Project Details** view in the Explorer shows the projects that C# Dev Kit loaded and their dependencies, such as package references, frameworks, analyzers, and project references.

![Screenshot showing the C# Project Details view with the Bank project Packages node expanded to Serilog 4.3.0 and the Add NuGet Package action.](images/project-management/project-details-packages.png)

Right-click a project in the C# Project Details view to build, debug, or publish it, create a new file, add or remove project references, manage NuGet packages from the **C# Package Management** submenu, or manage user secrets. Select **Reveal in Explorer** to locate the project in the Explorer view.

The view also shows the open solution, or the workspace in workspace development mode, as a root node. Right-click the root node or a solution folder to build, rebuild, clean, or restore the projects it contains, or to add a project. When a solution file is open, you can also add an existing project, create, rename, or remove solution folders, and select **Switch Solution** to open a different solution if your workspace has more than one.

To manage NuGet packages inline, hover over a project's package dependencies folder and select **Add NuGet Package**, or hover over an individual package and select **Update NuGet Package** or **Remove NuGet Package**. If any of the project's packages have known vulnerabilities, the package dependencies folder also shows a **Fix vulnerabilities with Copilot** action that asks {% data variables.product.prodname_copilot_short %} to resolve them. For more information, see [NuGet in {% data variables.product.prodname_vscode_shortname %}](/docs/csharp/package-management.md).

## Next steps

* [Edit MSBuild files](/docs/csharp/msbuild-files.md): edit project files, `.props`, and `.targets` files with completions, diagnostics, and NuGet package CodeLens.
* [Build tools](/docs/csharp/build-tools.md): build your projects and solutions.
* [Debugging](/docs/csharp/debugging.md): run and debug your C# projects.
