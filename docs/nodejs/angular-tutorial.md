---
ContentId: f6b7b0c2-ccbe-4e5f-8f2e-6c1ecea52f69
DateApproved: 11/30/2026
MetaDescription: Angular TypeScript tutorial showing IntelliSense, debugging, and code navigation support in the {% data variables.product.prodname_vscode %} editor.
MetaSocialImage: images/angular/Welcome-to-app.png
---
# Using Angular in {% data variables.product.prodname_vscode %}

[Angular](https://angular.io/) is a popular web development platform developed and maintained by Google. Angular uses [TypeScript](/docs/languages/typescript.md) as its main programming language. The {% data variables.product.prodname_vscode %} editor supports TypeScript IntelliSense and code navigation out of the box, so you can do Angular development without installing any other extension.

![Welcome to app](images/angular/Welcome-to-app.png)

>**Note**: To help get you started with Angular development, you can use the [Angular profile template](/docs/configure/profiles.md#angular-profile-template) that includes useful extensions,  settings, and code snippets.

## Welcome to Angular

We'll be using the [Angular CLI](https://cli.angular.io/) for this tutorial. To install and use the command line interface as well as run the Angular application server, you'll need the [Node.js](https://nodejs.org/) JavaScript runtime and [npm](https://www.npmjs.com/) (the Node.js package manager) installed. npm is included with Node.js which you can install from [Node.js downloads](https://nodejs.org/en/download/).

>**Tip**: To test that you have Node.js and npm correctly installed on your machine, you can type `node --version` and `npm --version`.

To install the Angular CLI, in a terminal or command prompt type:

```bash
npm install -g @angular/cli
```

This may take a few minutes to install. You can now create a new Angular application by typing:

```bash
ng new my-app
```

`my-app` is the name of the folder for your application. The `ng new` command prompts you with options for the generated application. Accept the defaults by pressing the `kbstyle(Enter)` key. This may take a few minutes to create the Angular application in [TypeScript](/docs/languages/typescript.md) and install its dependencies.

Let's quickly run our Angular application by navigating to the new folder and typing `ng serve` to start the web server and open the application in a browser:

```bash
cd my-app
ng serve
```

You should see "Hello, my-app" on [http://localhost:4200](http://localhost:4200) in your browser. We'll leave the web server running while we look at the application with {% data variables.product.prodname_vscode_shortname %}.

To open your Angular application in {% data variables.product.prodname_vscode_shortname %}, open another terminal (or command prompt) and navigate to the `my-app` folder and type `code .`:

```bash
cd my-app
code .
```

### Syntax highlighting and bracket matching

Now expand the `src\app` folder and select the `app.ts` file. You'll notice that {% data variables.product.prodname_vscode_shortname %} has syntax highlighting for the various source code elements and, if you put the cursor on a parenthesis, the matching bracket is also selected.

![angular bracket matching](images/angular/bracket-matching.png)

### IntelliSense

As you hover your mouse over text in the file, you'll see that {% data variables.product.prodname_vscode_shortname %} gives you information about key items in your source code. Items such as variables, classes and Angular decorators are a few examples where you'll be presented with this information.

![angular decorator hover](images/angular/decorator-hover.png)

As you start typing in `app.ts`, you'll see smart suggestions and code snippets.

![angular suggestions](images/angular/suggestions.png)

You can click the information button (`i`) to see a flyout with more documentation.

![angular intellisense](images/angular/intellisense.png)

{% data variables.product.prodname_vscode_shortname %} uses the TypeScript language service for code intelligence ([IntelliSense](/docs/editing/intellisense.md)) and it has a feature called [Automatic Type Acquisition](/docs/nodejs/working-with-javascript.md#typings-and-automatic-type-acquisition) (ATA). ATA pulls down the npm Type Declaration files (`*.d.ts`) for the npm modules referenced in the `package.json`.

### Go to Definition, Peek definition

Through the TypeScript language service, {% data variables.product.prodname_vscode_shortname %} can also provide type definition information in the editor through **Go to Definition** (`kb(editor.action.revealDefinition)`) or **Peek Definition** (`kb(editor.action.peekDefinition)`). Open the `src\main.ts` file and put the cursor over `App` in the `bootstrapApplication(App, appConfig)` call, right-click and select **Peek** > **Peek Definition**. A [Peek window](/docs/editing/editingevolved.md#peek) will open showing the `App` class definition from `app.ts`.

![angular peek definition](images/angular/peek-definition.png)

Press `kbstyle(Escape)` to close the Peek window.

>**Note**: If your project uses NgModules instead of standalone components, open `app-module.ts` (or `app.module.ts` in older Angular projects) and put the cursor over `App` (or `AppComponent`) in the `bootstrap` property declaration to peek its definition in `app.ts` (or `app.component.ts`).

## Hello World

Let's update the sample application to "Hello World". Go back to the `src\app\app.ts` file and change the `title` signal value in `App` to "Hello World".

```ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Hello World');
}
```

Once you save the `app.ts` file, the running instance of the server will update the web page and you'll see "Hello, Hello World".

>**Tip**: {% data variables.product.prodname_vscode_shortname %} supports Auto Save, which by default saves your files after a delay. Check the **Auto Save** option in the **File** menu to turn on Auto Save or directly configure the `files.autoSave` user [setting](/docs/configure/settings.md).

![hello world](images/angular/hello-world.png)

## Debugging Angular

To debug the client side Angular code, we'll use the built-in JavaScript debugger.

>Note: This tutorial assumes you have the Edge browser installed. If you want to debug using Chrome, replace the launch `type` with `chrome`. There is also a debugger for the [Firefox](https://marketplace.visualstudio.com/items?itemName=hbenl.vscode-firefox-debug) browser.

### Set a breakpoint

To set a breakpoint in `app.ts`, select the gutter to the left of the line numbers. This will set a breakpoint which will be visible as a red circle.

![set a breakpoint](images/angular/breakpoint.png)

### Configure the debugger

Newer versions of the Angular CLI automatically create a `.vscode/launch.json` [debugger](/docs/debugtest/debugging.md) configuration file configured for Chrome at `http://localhost:4200/` with a `preLaunchTask` (`npm: start`) that starts the dev server automatically. If you use that generated configuration as-is, stop the `ng serve` terminal from earlier before starting the debugger (or remove `"preLaunchTask"` to attach against the running server).

If your project does not have a `launch.json` file yet, open the **Run and Debug** view (`kb(workbench.view.debug)`), select the **create a launch.json file** link, choose **Web App (Edge)** from the **Select debugger** dropdown list, and change the `url` port from `8080` to `4200`. If `.vscode/launch.json` already exists and you want to debug with Edge instead of Chrome, update it to look like this:

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "type": "msedge",
            "request": "launch",
            "name": "Launch Edge against localhost",
            "url": "http://localhost:4200",
            "webRoot": "${workspaceFolder}"
        }
    ]
}
```

Press `kb(workbench.action.debug.start)` or the green arrow to launch the debugger and open a new browser instance. The source code where the breakpoint is set runs on startup before the debugger was attached so we won't hit the breakpoint until we refresh the web page. Refresh the page and you should hit your breakpoint.

![hit breakpoint](images/angular/hit-breakpoint.png)

You can step through your source code (`kb(workbench.action.debug.stepOver)`), inspect variables such as `App`, and see the call stack of the client side Angular application.

![debug variable](images/angular/debug-variable.png)

For more information about the debugger and its available options, check out our documentation on [browser debugging](/docs/nodejs/browser-debugging.md).

## Angular profile template

[Profiles](https://code.visualstudio.com/docs/configure/profiles) let you quickly switch your extensions, settings, and UI layout depending on your current project or task. To help you get started with Angular development, you can use the [Angular profile template](/docs/configure/profiles.md#angular-profile-template), which is a curated profile with useful extensions and settings. You can use the profile template as is or use it as a starting point to customize further for you own workflows.

You select a profile template through the **Profiles** > **Create Profile...** dropdown:

![Create Profile dropdown with profile templates](images/angular/profile-template-dropdown.png)

Once you select a profile template, you can review the settings and extensions, and remove individual items if you don't want to include them in your new profile. After creating the new profile based on the template, changes made to settings, extensions, or UI are persisted in your profile.

## Popular Starter Kits

In this tutorial, we used the Angular CLI to create a simple Angular application. There are lots of great samples and starter kits available to help build your first Angular application.

### Recipes

The {% data variables.product.prodname_vscode_shortname %} team has created [recipes](https://github.com/microsoft/vscode-recipes) for more complex debugging scenarios. There you'll find the [Debugging with Angular CLI](https://github.com/microsoft/vscode-recipes/tree/main/Angular-CLI) recipe which also uses the Angular CLI and goes into detail on debugging the generated project's unit tests.

### MEAN Starter

If you'd like to see a full MEAN (MongoDB, Express, Angular, Node.js) stack example, look at [MEAN.JS](https://meanjs.org). They have documentation and an application generator for a sample MEAN project. You'll need to install and start [MongoDB](https://docs.mongodb.com/v3.0/installation/), but you'll quickly have a MEAN application running. {% data variables.product.prodname_vscode_shortname %} also has great [MongoDB support](/docs/azure/mongodb.md) through the [Azure Databases](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-cosmosdb) extension.

### React

[React](https://reactjs.org) is a library for building user interfaces and it is more minimal than Angular. If you'd like to see an example of React working with {% data variables.product.prodname_vscode_shortname %}, check out the [Using React in {% data variables.product.prodname_vscode_shortname %}](/docs/nodejs/reactjs-tutorial.md) tutorial. It will walk you through creating a React application and configuring the `launch.json` file for the JavaScript debugger.

## Angular Extensions

In addition to the features {% data variables.product.prodname_vscode_shortname %} provides out of the box, you can install {% data variables.product.prodname_vscode_shortname %} extensions for greater functionality.

<div class="marketplace-extensions-angular-curated"></div>

Click on an extension tile above to read the description and reviews on the [Marketplace](https://marketplace.visualstudio.com).

To find other Angular extensions, open the Extensions view (`kb(workbench.view.extensions)`) and type 'angular' to see a filtered list of Angular extensions.

![angular extensions](images/angular/angular-extensions.png)

The community has also created "Extension Packs" which bundle useful extensions together (for example, a linter, debugger, and snippets) into a single download. To see available Angular extension packs, add the "extension packs" category to your filter (angular @category:"extension packs").
