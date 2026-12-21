---
ContentId: edd2c270-152c-419d-b5d9-06f2f95979cd
DateApproved: 12/18/2026
MetaDescription: C# Dev Kit extension Frequently Asked Questions (FAQ)
---
# C# Dev Kit FAQ

Use this FAQ (Frequently Asked Questions) topic to learn more about the C# Dev Kit extension and troubleshoot issues you may be experiencing.

## General

### What is C# Dev Kit?

[C# Dev Kit](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit) is an extension created to enhance your C# development experience in {% data variables.product.prodname_vscode %}. It aims to bring a more expansive, productive, and reliable C# experience to {% data variables.product.prodname_vscode_shortname %}. C# Dev Kit does not replace the [existing C# extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csharp) but adds on top of the great language service features it provides. Developers can choose to continue using the updated version of the existing C# extension or enhance their experience by adding C# Dev Kit.

### What project types are currently supported?

C# Dev Kit supports building web apps, console apps, class library projects, and test projects for .NET Core, often also called .NET. The [.NET MAUI extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.dotnet-maui) and the [Unity extension](https://marketplace.visualstudio.com/items?itemName=visualstudiotoolsforunity.vstuc) are built on top of C# Dev Kit and provide additional support for building [.NET Multi-platform App UI (MAUI)](https://dotnet.microsoft.com/apps/maui) apps and Unity apps. These extensions support the modern .NET project format, also known as "sdk-style" projects. If you are building non-SDK-format projects such as [.NET Framework](https://learn.microsoft.com/dotnet/standard/choosing-core-framework-server) apps and Xamarin apps, see the [Project System](#project-system) section.

### What extensions are included in C# Dev Kit?

Today the extensions included in the C# Dev Kit family are:

* [C# Dev Kit](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit)
* [.NET MAUI](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.dotnet-maui)
* [Unity](https://aka.ms/vscode-unity)

Use of these extensions are governed under the [EULA for the C# Dev Kit family of extensions](https://aka.ms/vs/csdevkit/license).

These extensions also have dependencies that carry their own licensing – for example, C# Dev Kit depends on the [C# extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csharp) and [.NET Install Tool](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.vscode-dotnet-runtime).

### Why isn't C# Dev Kit activating / C# Dev Kit commands are not found?

There are a few reasons why C# Dev Kit doesn't activate when you attempt to edit a C# file.

1. **the C# extension is missing or too old**. C# Dev Kit requires a compatible version of the C# extension, and its project features don't start until that requirement is met. When you open a C# project, C# Dev Kit opens C# Doctor, which reports that a compatible C# extension is required. If C# Doctor isn't open, run **C#: Check health with C# Doctor** from the Command Palette (`kb(workbench.action.showCommands)`). Select **Upgrade C# extension** (or **Install C# extension**). C# Doctor installs the required version, including a pre-release version when one is needed, and reloads the window.
1. **workspace prefers C# extension**. C# Dev Kit does not support .NET Framework projects and if you have set the `dotnet.preferCSharpExtension` setting to true, C# Dev Kit will be disabled for that workspace. If the project is not a .NET Framework project, make sure to disable this setting.
1. **using a readonly OS**. C# Dev Kit requires write access to its own extension folder and to the {% data variables.product.prodname_vscode_shortname %}-provided folder for extensions to write arbitrary state within the operating system, so if you are using an OS that is completely readonly, C# Dev Kit will not work.

If you have checked these and the C# Dev Kit commands are still not found, please report an issue and provide the information in the Output window for C# Dev Kit.

## Licensing and Contributing

### Who can use C# Dev Kit?

C# Dev Kit is available via a Community License for those who qualify and is also included as another addition to existing [Visual Studio Subscriptions](https://visualstudio.microsoft.com/subscriptions). This means that C# Dev Kit is available to use today for developers with active Visual Studio subscriptions.

For personal, academic, and open-source projects, C# Dev Kit can be used at no cost. For commercial purposes, teams of up to 5 can also use the C# Dev Kit at no cost. For 6+ developers, those users will need a Visual Studio Professional (or higher) subscription. C# Dev Kit is also included in GitHub Codespaces and Microsoft Dev Box, so users of those products have access to C# Dev Kit at no additional charge.

### Where do I submit feedback and suggestions?

Use the Issue Reporter in {% data variables.product.prodname_vscode_shortname %} to report a bug or suggest a feature for C# Dev Kit.

1. Open the Command Palette (`kb(workbench.action.showCommands)`) and run **Help: Report Issue**.
1. Select **A VS Code extension** as the source and choose **C# Dev Kit** from the extension list.
1. Select the issue type and enter a title and description. Follow the prompts to submit your report on GitHub.

### Is C# Dev Kit open source? Why not?

No. C# Dev Kit is closed source but depends upon the C# for {% data variables.product.prodname_vscode_shortname %} extension, which is open source, and both communicate with open-source components such as [Roslyn](https://github.com/dotnet/roslyn) and [Razor](https://github.com/dotnet/razor). One of our goals with C# Dev Kit is to provide an improved productivity experience for C# developers who use {% data variables.product.prodname_vscode_shortname %}.  To achieve this, C# Dev Kit includes some proprietary, closed-source features that are shared with our other tools. To make these experiences available to {% data variables.product.prodname_vscode_shortname %} users, we needed to introduce C# Dev Kit as a closed source extension.

### How can I contribute?

The C# extension, which is a part of the C# Dev Kit, is fully open source and is subject to [these license terms](https://aka.ms/vs/csdevkit/license). The source code to this extension is available on [https://github.com/dotnet/vscode-csharp](https://github.com/dotnet/vscode-csharp) and licensed under the MIT license.

This project has adopted the code of conduct defined by the [Contributor Covenant](https://www.contributor-covenant.org) to clarify expected behavior in our community. For more information, see the [.NET Foundation Code of Conduct](https://dotnetfoundation.org/about/policies/code-of-conduct). By signing the [CLA](https://cla.dotnetfoundation.org/), the community is free to use your contribution to .NET Foundation projects.

## .NET SDK

### How do I check that C# Dev Kit found everything it needs?

Run **C#: Check health with C# Doctor** from the Command Palette (`kb(workbench.action.showCommands)`). The **Requirements** tab shows whether C# Dev Kit found a supported .NET SDK, and checks NuGet restore, your project configuration, and the .NET runtimes your projects need. When something needs attention, C# Doctor explains the problem and offers a fix. It installs software only when you select that fix.

### Which .NET SDK should I use with C# Dev Kit?

We recommend the latest .NET SDK. If C# Dev Kit can't find an SDK that it supports, C# Doctor offers to install one for you. To install an SDK yourself, use [dotnetup](https://learn.microsoft.com/dotnet/core/tools/dotnetup/getting-started) or download it from the [Download .NET](https://aka.ms/dotnet/download) page.

If your workspace has a `global.json` file that requests an SDK that isn't installed or isn't supported, C# Doctor offers to install the required SDK or to update `global.json`. It asks before it changes the file and keeps a backup.

### The C# extension fails to download the .NET runtime

The C# extension needs a .NET runtime for its language server. If it doesn't find a suitable runtime on your machine, it uses the [.NET Install Tool](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.vscode-dotnet-runtime) to download one. This download is separate from the .NET SDK. If the download fails or times out:

* To allow more time, set `dotnetAcquisitionExtension.installTimeoutValue` (in seconds).
* If you use a proxy that can't be detected automatically, set `dotnetAcquisitionExtension.proxyUrl`.
* To use a .NET installation that's already on your machine, set `dotnetAcquisitionExtension.existingDotnetPath`:

    ```json
    {
        "dotnetAcquisitionExtension.existingDotnetPath": [
            { "extensionId": "ms-dotnettools.csharp", "path": "C:\\Program Files\\dotnet\\dotnet.exe" }
        ]
    }
    ```

## Project System

### C# Dev Kit reports that my project is not supported

This is usually because the project targets .NET Framework rather than .NET Core/.NET. At this time, C# Dev Kit does not support .NET Framework projects.

To resolve this issue, you have two options.

You can [update your project](https://learn.microsoft.com/dotnet/core/porting) to an SDK-style project to access all available C# Dev Kit features.

Alternatively, you can delegate project and solution load to the [C# extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csharp), using the **Prefer CSharp Extension** workspace setting in the Settings editor. Keep in mind that some C# Dev Kit features will not be available with this setting. To access this setting, go to the Settings editor and select the **Workspace** tab. Then, search for "Prefer CSharp" in the search bar and check the box next to the **Prefer CSharp Extension** setting. If you're trying to load a .NET Framework project, C# Dev Kit will automatically display a notification asking you to either update your project to an SDK-style project or have the C# extension load your project or solution by selecting **Use C# Extension** from the notification. This option will automatically select the **Prefer CSharp Extension** setting. Note that you'll need to reload {% data variables.product.prodname_vscode_shortname %} for this setting to take effect.

### I clicked on the "Create .NET Project" button and nothing happened

This usually occurs when the installed [C# extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csharp) is too old for C# Dev Kit. In that case, C# Dev Kit commands don't work properly. To fix this, select **Upgrade C# extension** in C# Doctor. If C# Doctor isn't open, run **C#: Check health with C# Doctor** from the Command Palette. C# Doctor installs the required version and reloads the window.

### The Project System reports that it ran into a problem

When an internal Project System error occurs, you'll generally see a notification like this pop up in a corner of {% data variables.product.prodname_vscode_shortname %}:

![Failed to Restore Solution](images/faq/failed-to-restore-solution.png)

Select the **Open log** button to open a view showing a stack trace of where the problem occurred. Select and copy all the text in the log. Report the issue through {% data variables.product.prodname_vscode_shortname %} and make sure to include the copied text from the log.

### When I open my solution, I get the notification "Failed to restore solution"

Select **Show error**. This opens the Output panel for NuGet. Read through the error to determine why the package restore was unable to complete. If you are unable to resolve the problem, report the issue through {% data variables.product.prodname_vscode_shortname %}.

## Test Explorer

### Why don't my tests appear in the Test Explorer panel?

Make sure C# Dev Kit loaded your test project. When a solution is open, only test projects that are part of that solution are included. To check, look for the test project in the [C# Project Details view](/docs/csharp/project-management.md#chash-project-details-view). To add a test project to the open solution, right-click the solution file in the Explorer view, select **Solution File Management**, and then select **Add Existing Project** or **New Project**. In workspace development mode, C# Dev Kit loads all C# projects in your workspace, including test projects.

C# Dev Kit also requires that it has built your project successfully before tests appear in the Test Explorer panel. Also, if a **Clean** is done on your project/solution, the test dlls are removed from the Test Explorer panel.

Once you have validated that C# Dev Kit loaded your test project, build it by right-clicking the solution or project file in the Explorer view and selecting **Build**, or use `kb(workbench.action.tasks.build)`. Once the build has been completed, your tests will appear in the Test Explorer panel.

If your tests are still not appearing, consider the following additional checks:
- **Build output**: Confirm that the build is complete and has generated the corresponding output binaries, such as `.dll` or `.exe` files.
- **Project loading**: Ensure all projects have finished loading, and that your test projects appear in the C# Project Details view.

### My tests appear in the Test Explorer panel, but I cannot debug them

Make sure that your tests are targeting NET Core. C# Dev Kit does not support .NET Framework projects, although .NET Framework projects may load and appear to work. The debugger in {% data variables.product.prodname_vscode_shortname %} does not support .NET Framework.

### I just added new tests to my test project, and they are not appearing in the Test Explorer panel?

C# Dev Kit requires that it has built your project successfully before tests will appear in the Test Explorer panel.

Build your project by right-clicking the solution or project file in the Explorer view and selecting **Build**, or use `kb(workbench.action.tasks.build)`. Once the build has been completed, your tests will appear in the Test Explorer panel.

### How do I collect logs for troubleshooting issues with Test Explorer?

If you are encountering issues with Test Explorer, collect logs to gather more information for troubleshooting:

1. Increase the log level:
    Open the Output panel, select **C# Dev Kit - Test Explorer** from the dropdown, and use the log level control in the Output panel to select **Trace** or **Debug**. You can also run **Developer: Set Log Level** from the Command Palette (`kb(workbench.action.showCommands)`).
2. Reproduce the issue.
3. Collect the logs:
    Run **.NET: Collect C# Dev Kit Logs** from the Command Palette. This command packages the C# Dev Kit, .NET Install Tool, C#, and Razor logs, together with a snapshot of the related settings, into a ZIP file.
4. When reporting an issue, include:
   - The ZIP file with the collected logs.
   - Your operating system and version (for example, Windows 11, macOS 15).
   - The version of the C# Dev Kit extension you are using. Go to the Extensions view, and hover over the extension to view the version information.

This information will help in diagnosing and resolving the issue more efficiently.

## Debugger

### When I F5, nothing happens

Make sure you have a C# project open or that the active document is a `.cs` or `.razor` file. If the debugger still fails to load, make sure that both the C# Dev Kit and the C# extensions have been activated.

### When I F5, it asks me to "Select a Debugger". How do I know which one to pick?

If you're trying to debug .NET Console Applications, Blazor Server Apps, Blazor WebAssembly, or Web Applications, make sure to select the **C#** option. The other options may be part of other extensions such as **Node** for JavaScript debugging or **Python** for Python debugging, and are not part of C# Dev Kit.

### When I F5, it prompts me to input a password (macOS only)
macOS has Developer Mode disabled by default and prompts a password to protect the user if a program wants to be used as a debugger.

If you wish to disable these prompts, you can run the following commands:
- `DevToolsSecurity --enable`
- `sudo dscl . append /Groups/_developer GroupMembership $USER`

### Why is debugging not working?

If you're trying to debug a library or a test project, it's likely that you'll need to take some extra steps to ensure that your code is properly debugged. To debug a library, you can create a console or web application that interacts with the library. For a test project, you can use the Test Explorer to debug your code effectively.

### While debugging, my breakpoints aren't binding

The process you're debugging is not built in Debug, make sure to build as debugging before debugging the process.

## C# Editor

### How do I get IntelliSense to work correctly?

Make sure that you have a project or solution open. If you have multiple solutions, the extension will automatically open one or prompt you to open one. Next, search for "Trace" in the Settings search bar, and set the **Dotnet** > **Server:** to **Trace** from the drop-down. This option provides more output information to help the developer team diagnose the issue.

![Set Dotnet Server to Trace](images/faq/dotnet-server-trace.png)

Once you've made this change, reload the window by opening the Command Palette (`kb(workbench.action.showCommands)`), then typing "Reload Window" and pressing `kbstyle(Enter)`. After reloading the window, check the project log in the Output panel (`kb(workbench.action.output.toggleOutput)`) and selecting **Projects** from the drop-down. This will show any errors related to your project not being fully loaded. Copy all the text in the Output panel and report the issue through {% data variables.product.prodname_vscode_shortname %}, making sure to include the copied text.

### C# extension fails to launch the server

The C# extension's language server needs a .NET runtime. If the extension can't find or download one, see [The C# extension fails to download the .NET runtime](#the-chash-extension-fails-to-download-the-net-runtime).

### I have too many diagnostics or I don't have enough diagnostics

The [C# extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csharp) allows you to configure various background code analysis settings. To access the settings, go to **File** > **Preferences** > **Settings** or use the keyboard shortcut (`kb(workbench.action.openSettings)`). In the search bar, type "analysis" to narrow down the settings related to code analysis. Under **Run background code analysis for:**, you can choose the analysis scope from a drop-down menu. The default setting is to analyze open files, but you can customize it to full solution, none, or open documents.

![Configure Background Code Analysis](images/faq/background-code-analysis.png)

You can also use an EditorConfig file to configure diagnostics and code analysis. To learn more about EditorConfig, check out the [documentation](https://learn.microsoft.com/dotnet/fundamentals/code-analysis/code-style-rule-options).

If you're not seeing enough diagnostics or none at all, it's possible that your project isn't fully loaded. To check if this is the case, refer to the section [How do I get IntelliSense to work correctly?](#how-do-i-get-intellisense-to-work-correctly) It provides instructions on how to verify if your project is fully loaded.

## Razor Editor

### Most or all Blazor components show up with warnings

Before Blazor components can be discovered, C# Dev Kit needs to load your project successfully. Additionally, the Razor language server requires a `project.razor.vscode.bin` file to be generated in order to understand the state of your projects. If this file isn't generated, or is generated without any components, the Razor experience may be affected.

To improve performance, the extension sometimes defers generating or loading this file until you open your first `.razor` or `.cshtml` file. Make sure that the project you're trying to use loaded without errors.

If your project has loaded correctly, verify that a `project.razor.vscode.bin` file exists in the `obj\Debug\<tfm>` folder on your file system. Since it is a binary file, it isn't straight forward to verify the contents of the file directly, but in general most Razor projects should result in a file that is at least 150KB in size. If the file is only a few kilobytes it means that tag helpers and/or components are probably not being discovered correctly.

To force the file to regenerate, close any open `.razor` or `.cshtml` files, reload the {% data variables.product.prodname_vscode_shortname %} window, and once the project has loaded correctly, open any `.razor` or `.cshtml` file to trigger the regeneration process.

### Target framework errors are mentioned in Razor files

The Razor language server generally does not have a concept of a "solution", but instead loads projects based on the presence of a `project.razor.vscode.bin` file in the projects `obj\Debug\<tfm>` folder. Sometimes, old files from target frameworks that are no longer in use can cause confusion, making the Razor server think a project is multi-targeted or that some components are still referenced when they're not.

To resolve this issue, clear out old folders from within the `obj` folder or clear all of them. Then, reload the {% data variables.product.prodname_vscode_shortname %} window and open a `.razor` file. This should ensure that new JSON files are generated, and the old ones are removed.

## Hot Reload

### Hot Reload icon not appearing after I started debugging

The debugger only starts a Hot Reload session if the option for Hot Reload is enabled in the C# Dev Kit [debugger settings](/docs/csharp/debugging.md#user-settings). If the option is enabled, it is expected that the Hot Reload icon appears in the status bar while debugging:

![Hot Reload icon in the bottom bar](images/debugging/hotreload-statusbar.png)

You can either click on the Hot Reload icon or can see diagnostic information by opening the **.NET Hot Reload** Output window. If you don't see either of those, the project may not be supported by C# Dev Kit extension, see [Hot Reload supported projects](/docs/csharp/debugging.md#supported-projects-and-scenarios).

### What types of edits are supported with Hot Reload?

See [Supported code changes](https://learn.microsoft.com/visualstudio/debugger/supported-code-changes-csharp?view=vs-2022) for a list of the supported C# code changes with Hot Reload.
