---
ContentId: 85ce0bcc-d2b8-4b7c-b744-5eddce9a8d00
DateApproved: 12/15/2026
MetaDescription: Build, run, and debug a Vue app in {% data variables.product.prodname_vscode %} with IntelliSense, code navigation, and linting.
---
# Using Vue in {% data variables.product.prodname_vscode %}

[Vue.js](https://vuejs.org/) is a popular JavaScript library for building web applications and user interfaces, and {% data variables.product.prodname_vscode %} has built-in support for the Vue.js building blocks of [HTML](/docs/languages/html.md), [CSS](/docs/languages/css.md), and [JavaScript](/docs/languages/javascript.md). For a richer Vue.js development environment, you can install the [Vue - Official (previously Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension to have support for IntelliSense, [TypeScript](/docs/languages/typescript), formatting, and more.

>**Note**: [Vue 2 support ended on December 31st, 2023](https://v2.vuejs.org/lts/), so the use of the [Vetur](https://marketplace.visualstudio.com/items?itemName=octref.vetur) extension is [not recommended](https://github.com/vuejs/vetur/discussions/3378). You will need to [disable Vetur](https://vuejs.org/guide/typescript/overview.html#ide-support) to use the Vue - Official extension.

---

![welcome to Vue](images/vuejs/welcome-to-vue.png)

---

## Welcome to Vue

We'll be using the [Vite](https://vitejs.dev/) tooling for this tutorial. If you are new to the Vue.js framework, you can find great documentation and tutorials on the [vuejs.org](https://vuejs.org) website.

To install and use Vite and Vue.js, you'll need the [Node.js](https://nodejs.org/) JavaScript runtime and [npm](https://www.npmjs.com/) (the Node.js package manager) installed. npm is included with Node.js, which you can install from [Node.js downloads](https://nodejs.org/en/download/).

>**Tip**: To test that you have Node.js and npm correctly installed on your machine, you can type `node --version` and `npm --version`.

To get started, make sure you are in the parent directory where you intend to create a project. Then open your terminal or command prompt and type:

```bash
npm create vue@latest
```

You will be prompted to install `create-vue`.

![Create vue](images/vuejs/create-vue.png)

This may take a few minutes to install and run [create-vue](https://github.com/vuejs/create-vue), which scaffolds your Vue project. Select **ESLint** when prompted for features to follow the linting example later in this tutorial. Accept the defaults for the other options.

![Vue app scaffolding](images/vuejs/vue-app-scaffolding.png)

Once the project is created, navigate into it and install dependencies. It may take a few minutes to install its dependencies.

```bash
cd <your-project-name>
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed in the terminal, usually [http://localhost:5173](http://localhost:5173). The page displays **You did it!**.

Leave the server running. In another terminal, navigate to the same project folder and open it in {% data variables.product.prodname_vscode_shortname %}:

```bash
cd <your-project-name>
code .
```

{% data variables.product.prodname_vscode_shortname %} will launch and display your Vue application in the File Explorer.

## Vue - Official extension

In Explorer, expand the `src` folder and open `App.vue`. Without a Vue extension, the file opens as **Plain Text**.

To add syntax highlighting, IntelliSense, and formatting for `.vue` files, open the Extensions view (`kb(workbench.view.extensions)`), search for [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (`Vue.volar`), and select **Install**.

![Vue - Official extension](images/vuejs/vue-extension.png)

After installation, return to `App.vue` to see Vue syntax highlighting and hover descriptions.

![Vue language features](images/vuejs/vue-language-features.png)

## IntelliSense

As you start typing in `App.vue`, you'll see smart suggestions or completions both for HTML and CSS but also for Vue.js specific items like declarations (`v-bind`, `v-for`) in the Vue `template` section:

![Vue.js suggestions](images/vuejs/suggestions.png)

and auto-import suggestions for Vue APIs such as `computed` in the `<script setup>` block:

![Vue.js JavaScript suggestions](images/vuejs/javascript-suggestions.png)

### Go to Definition, Peek definition

With Vue - Official installed, use these commands to find where a symbol is defined:

- **Go to Definition** (`kb(editor.action.revealDefinition)`): Navigate to the symbol's definition.
- **Peek Definition** (`kb(editor.action.peekDefinition)`): View the definition inline without leaving the current editor.

To try Peek Definition, add these lines inside the `<script setup>` block in `src/App.vue`, after the existing imports:

```js
import { computed } from 'vue'
const fullname = computed(() => '')
```

1. Place the cursor on `computed` in `computed(() => '')`.
2. Right-click, hover over **Peek** in the context menu, and select **Peek Definition**.
3. In this example, the [Peek window](/docs/editing/editingevolved.md#peek) shows the declaration of `computed` in `runtime-core.d.ts` and lists another definition in `reactivity.d.ts`.

![Vue.js peek definition](images/vuejs/peek-definition.png)

Press `kbstyle(Escape)` to close the Peek window, then remove the two lines you added.

## Hello World

In `App.vue`, change the `HelloWorld` component's `msg` value from `You did it!` to `Hello World!`.

```html
<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="Hello World!" />
    </div>
  </header>

  <main>
    <TheWelcome />
  </main>
</template>
```

Once you save the `App.vue` file (`kb(workbench.action.files.save)`), Vite's [Hot Module Replacement (HMR)](https://vite.dev/guide/features.html#hot-module-replacement) feature will instantly reflect the updates in the browser, and you'll see "Hello World!". Keep the server running as we move on to learn about Vue.js client-side debugging.

> [!TIP]
> Auto Save is off by default. To save files automatically after a delay, select **File** > **Auto Save**. You can also configure the `files.autoSave` [setting](/docs/configure/settings.md).

---

![hello world](images/vuejs/hello-world.png)

---

## Linting

If you selected **ESLint** during setup, the project includes [eslint-plugin-vue](https://eslint.vuejs.org/) to check Vue code for problems.

To see a lint error, add this list inside `<main>` in `src/App.vue` and save the file:

```html
<ul>
  <li v-for="item in [1, 2]">{{ item }}</li>
</ul>
```

From the project folder, run `npx eslint src/App.vue`. ESLint reports a missing key (`vue/require-v-for-key`). Add `:key="item"` to the `<li>`, save the file, and run the command again. The error no longer appears.

## Debugging

You can debug client side Vue.js code with the built-in JavaScript debugger. Follow this [conversation](https://github.com/vitejs/vite/discussions/4065#discussioncomment-1359932) to use Vite/Vue.js 3 project with {% data variables.product.prodname_vscode_shortname %} using Microsoft Edge.

For Vue CLI, which is [now in maintenance mode](https://vuejs.org/guide/scaling-up/tooling#vue-cli), check out [Vue.js debugging in {% data variables.product.prodname_vscode_shortname %}](https://github.com/microsoft/vscode-recipes/tree/main/vuejs-cli) recipe on the {% data variables.product.prodname_vscode_shortname %} debugging [recipes](https://github.com/microsoft/vscode-recipes) site to learn more.

Another popular tool for debugging Vue.js is the [vue-devtools](https://devtools.vuejs.org/) plug-in, which can be used regardless of the environment.

## Other extensions

- Search in the Extensions view (`kb(workbench.view.extensions)`) by typing _vue_ to find other Vue extensions.

  ![Vue.js extensions](images/vuejs/vue-extensions.png)

- Extensions like [Vue {% data variables.product.prodname_vscode_shortname %} Snippets](https://marketplace.visualstudio.com/items?itemName=sdras.vue-vscode-snippets) can be handy for Vue snippets.

  ![Vue {% data variables.product.prodname_vscode_shortname %} Snippets](images/vuejs/vue-vscode-snippets.png)

- There are also Extension Packs, which bundle extensions that other people have found useful for Vue.js development.

  ![Vue.js Extension Pack](images/vuejs/vue-extension-pack.png)
