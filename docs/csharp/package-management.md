---
ContentId: 6e7d5ecf-d7aa-44b5-abc0-2257a2075906
DateApproved: 12/7/2026
MetaDescription: C# package management with NuGet in {% data variables.product.prodname_vscode %}
---
# NuGet in {% data variables.product.prodname_vscode %}

NuGet is the package manager for .NET. It defines how packages for .NET are created, hosted, and consumed, while providing the tools for each of those functions. NuGet also manages the dependency tree on behalf of a project, so you only need to focus on the packages that you're directly using in a project.

In {% data variables.product.prodname_vscode %}, you can manage your NuGet packages from the Explorer view, from the C# Project Details view, or by using the Command Palette.

* [NuGet Commands in C# Dev Kit](#nuget-commands-in-chash-dev-kit)
* [Dependency Management](#dependency-management)

To learn more about NuGet, go to the [NuGet documentation](https://learn.microsoft.com/nuget/what-is-nuget).

## NuGet commands in C# Dev Kit

In C# Dev Kit, you can perform NuGet package operations in the following ways:

* Use the Command Palette (`kb(workbench.action.showCommands)`).
* In a project file or `Directory.Packages.props`, use the NuGet package CodeLens to see available updates and known vulnerabilities, and to change a package version. For more information, see [Edit MSBuild files](/docs/csharp/msbuild-files.md#nuget-package-codelens).
* In the Explorer view, right-click a project file (`.csproj`) or a folder that contains a project, and then select **C# Package Management**.
* In the [C# Project Details view](/docs/csharp/project-management.md#chash-project-details-view), right-click a project and select **C# Package Management**, or use the inline actions on a project's package dependencies folder and on individual packages. If a project's packages have known vulnerabilities, hover over the package dependencies folder and select **Fix vulnerabilities with Copilot** to ask {% data variables.product.prodname_copilot_short %} to resolve them.

The following sections describe how to use each NuGet command from the Command Palette.

### Add a package

1. To add a NuGet package to your project, use the command **NuGet: Add NuGet Package** in the Command Palette (`kb(workbench.action.showCommands)`).

    ![Screenshot showing command 'NuGet: Add NuGet Package' in the command palette ](images/package-management/nuget-command-addpackage.png)

2. If you have more than one project in your solution, you are asked to select which project you want to add the package to.

    ![Screenshot showing quickpick menu with dropdown options "Project" and "Project2"](images/package-management/nuget-command-addackage-projectselection.png)

3. Next, enter a search term to search for NuGet packages by name.

    ![Screenshot showing command palette search bar with placeholder text that reads "Enter a search term to search for a NuGet package."](images/package-management/nuget-command-addpackage-search1.png)

    The Quick Pick shows a list of example NuGet packages to choose from.

    ![Screenshot showing quickpicks dropdown menu with placeholder text that reads: "Select a NuGet package". The quickpick options show a list of example NuGet packages to choose from.](images/package-management/nuget-command-addpackage-search2.png)

4. Next, select the version you want to apply.

    ![Screenshot showing quickpicks dropdown menu with placeholder text that reads: "Select a NuGet package version". The quickpick options show a list of example NuGet package versions to choose from.](images/package-management/nuget-command-addpackage-versionselection.png)

5. After you select a package and version number, C# Dev Kit adds it to your project and updates your project file and references.

### Update a package

1. To update a NuGet package in your project, use the command **NuGet: Update NuGet Package** in the Command Palette (`kb(workbench.action.showCommands)`).

2. If you have more than one project in your solution, you are asked to select which project contains the package that you would like to update.

3. Next, choose which package to update from the list of packages that are currently installed in your project and that have an update available. If no packages in your solution have an update available, you see a message notifying you of this.

4. Finally, you can select which version you would like to update the package to from a dropdown list of available versions.

    ![Screenshot showing quickpicks dropdown menu with placeholder text that reads: "Select a NuGet package version". The quickpick options show a list of example NuGet packages to choose from. There are indicators on the list to show which version is currently installed in the users project ("current"), and which is the latest available version ("latest")](images/package-management/nuget-command-update-versionselector.png)

5. C# Dev Kit then performs the necessary changes and updates your project file and references.

### Remove a package

1. To remove a NuGet package from your project, use the command **NuGet: Remove NuGet Package** in the Command Palette (`kb(workbench.action.showCommands)`).

2. If you have more than one project in your solution, you are asked to select which project that you would like to remove a package from.

3. Next, choose which package you want to remove from the list of packages that are currently installed in your project.

4. C# Dev Kit then performs the necessary changes and updates your project file and references.

### Include prerelease package versions

If you are looking to update or add a prerelease version of a NuGet package, you first need to set the **Include Prerelease Package Versions** to **true**.

You can find this option under **File** > **Preferences** > **Settings** (`kb(workbench.action.openSettings)`) and searching for `nuget.includePrereleasePackageVersions` to `true`.

## Dependency management

### Automatic NuGet restore

For a .NET project, a package restore happens automatically when you create a project from a template, build, load, or make changes to an SDK-style project. You can view in the progress and logs in the Output panel.

![Automatic NuGet package restore](images/package-management/automatic-nuget-package-restore.png)

For projects that use `<PackageReference>`, you can see the package references under the project's dependencies in the **C# Project Details** view.

![Screenshot showing the C# Project Details view with the Bank project Packages node expanded to Serilog 4.3.0 and the Add NuGet Package action.](images/project-management/project-details-packages.png)

For more information on managing packages, see [Install and manage NuGet packages with the dotnet CLI](https://learn.microsoft.com/nuget/consume-packages/install-use-packages-dotnet-cli).
