---
ContentId: 8faef870-7a5f-4070-ad17-8ba791006912
DateApproved: 12/15/2026
MetaDescription: Launch and configure {% data variables.product.prodname_vscode %} from the command line, and open files, settings, extensions, or agent session drafts with URLs.
---
# Command Line Interface (CLI)

{% data variables.product.prodname_vscode %} has a powerful command-line interface built-in that lets you control how you launch the editor. You can open files, install extensions, change the display language, and output diagnostics through command-line options (switches).

![command line example](images/command-line/hero.png)

If you are looking for how to run command-line tools inside {% data variables.product.prodname_vscode_shortname %}, see the [Integrated Terminal](/docs/terminal/basics.md).

## Command line help

To get an overview of the {% data variables.product.prodname_vscode_shortname %} command-line interface, open a terminal or command prompt and type `code --help`. You will see the version, usage example, and list of command line options.

![command line help](images/command-line/command-line-help.png)

## Launching from command line

You can launch {% data variables.product.prodname_vscode_shortname %} from the command line to quickly open a file, folder, or project. Typically, you open {% data variables.product.prodname_vscode_shortname %} within the context of a folder. To do this, from an open terminal or command prompt, navigate to your project folder and type `code .`:

![launch {% data variables.product.prodname_vscode_shortname %}](images/command-line/launch-vscode.png)

> [!NOTE]
> On macOS, first run **Shell Command: Install 'code' and optionally 'copilot' commands in PATH** to add the {% data variables.product.prodname_vscode_shortname %} executable to the `PATH` environment variable. Installing {% data variables.copilot.copilot_cli %} is optional. Read the [macOS command-line setup instructions](/docs/setup/mac.md#configure-path-with-vs-code) for help.

Windows and Linux installations should add the {% data variables.product.prodname_vscode_shortname %} binaries location to your system path. If this isn't the case, you can manually add the location to the `Path` environment variable (`$PATH` on Linux). For example, on Windows, the default {% data variables.product.prodname_vscode_shortname %} binaries location is `AppData\Local\Programs\Microsoft {% data variables.product.prodname_vscode_shortname %}\bin`. To review platform-specific setup instructions, see [Setup](/docs/getstarted/overview.md).

> [!NOTE]
> If you are using the {% data variables.product.prodname_vscode_shortname %} [Insiders](/insiders) preview, you launch your Insiders build with `code-insiders`.

## Core CLI options

Here are optional arguments you can use when starting {% data variables.product.prodname_vscode_shortname %} at the command line via `code`:

Argument|Description
------------------|-----------
`-h` or `--help` | Print usage
`-v` or `--version` | Print {% data variables.product.prodname_vscode_shortname %} version (for example, 1.22.2), GitHub commit ID, and architecture (for example, x64).
`-n` or `--new-window`| Opens a new session of {% data variables.product.prodname_vscode_shortname %} instead of restoring the previous session (default).
`-r` or `--reuse-window` | Forces opening a file or folder in the last active window.
`-` | Read from stdin and open it in {% data variables.product.prodname_vscode_shortname %} (for example, 'echo Hello World | code.exe -')
`-g` or `--goto` | When used with *file:line{:character}*, opens a file at a specific line and optional character position. This argument is provided since some operating systems permit `:` in a file name.
`-d` or `--diff <file1> <file2>` | Open a file difference editor. Requires two file paths as arguments.
`-m` or `--merge  <path1> <path2> <base> <result>` | Perform a three-way merge by providing paths for two modified versions of a file, the common origin of both modified versions, and the output file to save merge results.
`-w` or `--wait` | Wait for the files to be closed before returning.
`--locale <locale>` | Set the [display language](/docs/configure/locales.md) (locale) for the {% data variables.product.prodname_vscode_shortname %} session. (for example, `en-US` or `zh-TW`)

![launch with locale](images/command-line/launch-locale.png)

## Opening Files and Folders

Sometimes you will want to open or create a file. If the specified file does not exist, {% data variables.product.prodname_vscode_shortname %} will create them for you along with any new intermediate folders:

```bash
code index.html style.css documentation\readme.md
```

For both files and folders, you can use absolute or relative paths. Relative paths are relative to the current directory of the command prompt where you run `code`.

If you specify more than one file at the command line, {% data variables.product.prodname_vscode_shortname %} will open only a single instance.

If you specify more than one folder at the command line, {% data variables.product.prodname_vscode_shortname %} will create a [Multi-root Workspace](/docs/editing/workspaces/multi-root-workspaces.md) including each folder.

Argument|Description
------------------|-----------
`file` | Name of a file to open. If the file doesn't exist, it will be created and marked as edited. You can specify multiple files by separating each file name with a space.
`file:line[:character]` | Used with the `-g` argument. Name of a file to open at the specified line and optional character position.
`folder` | Name of a folder to open. You can specify multiple folders and a new [Multi-root Workspace](/docs/editing/workspaces/multi-root-workspaces.md) is created.
`--skip-add-to-recently-opened` | Prevent the opened files and folders from being added to the recently opened list.

![go to line and column](images/command-line/goto-line-column.png)

## Select a profile

You can launch {% data variables.product.prodname_vscode_shortname %} with a specific [profile](/docs/configure/profiles.md) via the `--profile` command-line interface option. You pass the name of the profile after the `--profile` argument and open a folder or a workspace using that profile. The command line below opens the `web-sample` folder with the "Web Development" profile:

`code ~/projects/web-sample --profile "Web Development"`

If the profile specified does not exist, a new empty profile with the given name is created.

## Working with extensions

You can install and manage {% data variables.product.prodname_vscode_shortname %} [extensions](/docs/configure/extensions/extension-marketplace.md) from the command line.

Argument|Description
------------------|-----------
`--install-extension <extension-id> \| <extension-vsix-path>` | Install or update an extension. Provide either the full extension name `publisher.extension` or the path to a VSIX file as an argument. To install a specific version provide append `@{version}`. For example: `vscode.csharp@1.2.3`. Use `--force` argument to avoid prompts. Use `--profile` argument to install for a certain profile.
`--uninstall-extension <extension-id>` | Uninstall an extension. Provide the full extension name `publisher.extension` as an argument. Use `--profile` argument to uninstall for a certain profile.
`--disable-extensions` | Disable all installed extensions. Extensions will still be visible in the **Disabled** section of the Extensions view but they will never be activated.
`--list-extensions` | List the installed extensions. `--profile` argument can be used to list for a certain profile.
`--show-versions` | Show versions of installed extensions, when using `--list-extensions`
`--enable-proposed-api <ext>` | Enables proposed api features for an extension. Provide the full extension name `publisher.extension` as an argument.
`--update-extensions` | Update installed extensions and exit.

![install extension](images/command-line/install-extension.png)

## Start chat from the command line

You can start a chat session directly from the command line by using the `chat` subcommand in the {% data variables.product.prodname_vscode_shortname %} CLI. This enables you to open a chat session in your current working directory with a prompt you provide.

For example, the following command opens chat for the current directory and asks "Find and fix all untyped variables":

```bash
code chat Find and fix all untyped variables
```

The `chat` subcommand has the following command-line options:

* `-m`, `--mode <mode>`: The custom agent to use for the chat session. Available options: `ask`, `edit`, `agent`, or the identifier of a custom agent. Defaults to `agent`.
* `-a`, `--add-file <path>`: Add files as context to the chat session.
* `--maximize`: Maximize the chat session view.
* `-r`, `--reuse-window`: Use the last active window for the chat session.
* `-n`, `--new-window`: Open an empty window for the chat session.

The `chat` subcommand also supports piping input from `stdin` by passing `-` at the end of the command. For example:

```bash
python app.py | code chat why does it fail -
```

## Advanced CLI options

There are several CLI options that help with reproducing errors and advanced setup.

Argument|Description
------------------|-----------
`--extensions-dir <dir>` | Set the root path for extensions.<br>Overridden in [Portable Mode](/docs/setup/portable.md) by the `data` folder.
`--user-data-dir <dir>` | Specifies the directory that user data is kept in. Can be used to run multiple isolated instances of {% data variables.product.prodname_vscode_shortname %} with separate environments and settings. Also useful when running as root.<br>Overridden in [Portable Mode](/docs/setup/portable.md) by the `data` folder.
`-s, --status` | Print process usage and diagnostics information.
`-p, --performance` | Start with the **Developer: Startup Performance** command enabled.
`--disable-gpu` | Disable GPU hardware acceleration.
`--verbose` | Print verbose output (implies `--wait`).
`--prof-startup` | Run CPU profiler during startup.
`--upload-logs` | Uploads logs from current session to a secure endpoint.
`--remote <authority>` | Connect to a remote development environment. The authority specifies the remote connection for [WSL](/docs/remote/wsl.md#from-the-windows-command-prompt) (`wsl+<distro name> <path in WSL>`) or for [SSH](/docs/remote/troubleshooting.md#connect-to-a-remote-host-from-the-terminal) (`ssh-remote+<remote_server> <path on remote>`).
**Multi-root**|
`--add <dir>` | Add folder(s) to the last active window for a multi-root workspace.
`--remove <dir>` | Remove folder(s) from the last active window for a multi-root workspace.

## Isolating {% data variables.product.prodname_vscode_shortname %} instances

By default, {% data variables.product.prodname_vscode_shortname %} instances share environment variables in the following way:

* If this is the first {% data variables.product.prodname_vscode_shortname %} instance, environment variables are inherited from the parent process.
* If this is not the first {% data variables.product.prodname_vscode_shortname %} instance, environment variables are inherited from the already running {% data variables.product.prodname_vscode_shortname %} instance.

This behavior can cause issues when you need different environment variables for different projects or build configurations. For example, if you're working on two projects that require different versions of Node.js or different `PATH` settings.

To run {% data variables.product.prodname_vscode_shortname %} instances with separate environment variables, use the `--user-data-dir` option to specify a unique user data directory for each instance:

```bash
# First instance with its own environment
code ~/project1 --user-data-dir ~/vscode-data-project1

# Second instance with different environment
code ~/project2 --user-data-dir ~/vscode-data-project2
```

Each instance with a different `--user-data-dir` will maintain its own:

* Environment variables
* Settings and preferences
* UI state and layout

> [!NOTE]
> By default, instances share the directory for installed extensions. To use separate directories, add `--extensions-dir ~/vscode-extensions-project1` to the first command and `--extensions-dir ~/vscode-extensions-project2` to the second.

## Create remote tunnel

{% data variables.product.prodname_vscode_shortname %} integrates with other [remote environments](/docs/remote/remote-overview.md) to become even more powerful and flexible. Our goal is to provide a cohesive experience that allows you to manage both local and remote machines from one, unified CLI.

The {% data variables.product.prodname_vscode %} [Remote - Tunnels](https://marketplace.visualstudio.com/items?itemName=ms-vscode.remote-server)  extension lets you connect to a remote machine, like a desktop PC or VM, via a secure tunnel. Tunneling securely transmits data from one network to another. You can then securely connect to that machine from anywhere, without the requirement of SSH.

We've built functionality into the `code` CLI that will initiate tunnels on remote machines. You can run:

```bash
code tunnel
```

to create a tunnel on your remote machine. You may connect to this machine through a web or desktop {% data variables.product.prodname_vscode_shortname %} client.

You can review the other tunneling commands by running `code tunnel -help`:

![Output of tunnel help CLI command](images/command-line/tunnel-help.png)

As you may need to run the CLI on a remote machine that can't install {% data variables.product.prodname_vscode_shortname %} Desktop, the CLI is also available for standalone install on the [{% data variables.product.prodname_vscode_shortname %} download page](https://code.visualstudio.com/insiders/).

For more information on Remote Tunnels, you can review the [Remote Tunnels documentation](/docs/remote/tunnels.md).

## Opening {% data variables.product.prodname_vscode_shortname %} with URLs

You can also open projects and files using the platform's URL handling mechanism. Use the following URL formats to:

Open a project

```bash
vscode://file/{full path to project}/

vscode://file/c:/myProject/
```

Open a file

```bash
vscode://file/{full path to file}

vscode://file/c:/myProject/package.json
```

Open a file to line and column

```bash
vscode://file/{full path to file}:line:column

vscode://file/c:/myProject/package.json:5:10
```

Open the Settings editor

```bash
vscode://settings/{setting-id}

vscode://settings/editor.wordWrap
```

Clone a Git repository

```bash
vscode://vscode.git/clone?url={url-encoded repository URL}

vscode://vscode.git/clone?url=https%3A%2F%2Fgithub.com%2Fmicrosoft%2Fvscode.git
```

Open an extension in the Extensions view

```bash
vscode:extension/{publisher}.{extensionName}

vscode:extension/ms-python.python
```

Send a request to an extension (URI handler)

Extensions can register a custom URI handler using the `vscode.window.registerUriHandler` API to handle incoming deep links from external websites or tools, such as OAuth authentication callbacks. The URL authority matches the extension ID (`{publisher}.{extensionName}`):

```bash
vscode://{publisher}.{extensionName}/{path}?{query}

vscode://vscode-samples.uri-handler-sample/hello?name=world
```

Learn more about registering URI handlers in the [Extension API documentation](/api/advanced-topics/remote-extensions.md#callbacks-and-uri-handlers).

Open a remote resource

```bash
vscode://vscode-remote/{remoteName}+{authority}/{path}
```

For example, to open a remote SSH host or a container path in a remote workspace.

### Prepare a new agent session draft

Use an `agents/new` URL to open the {% data variables.copilot.agents_window %} with a prompt and workspace ready for review:

```text
vscode://agents/new?prompt=<url-encoded-prompt>&workspace=<url-encoded-folder-uri>
```

Both query parameters are optional:

* `prompt` adds decoded text to the **New Session** composer.
* `workspace` selects the folder URI for the session. If you omit this parameter, the draft uses **No Workspace**.

URL-encode each query parameter value. For example, this URL prepares a draft chat without a workspace:

```text
vscode://agents/new?prompt=Explain%20how%20this%20project%20runs%20its%20tests.%20Do%20not%20run%20anything%20yet.
```

Opening the URL doesn't submit the prompt. Review or edit the draft, and then send it when you're ready. If the new-session composer already contains a draft, {% data variables.product.prodname_vscode_shortname %} preserves it instead of replacing it with the URL contents.

You can use the URL in applications such as browsers or file explorers that can parse and redirect the URL. For example, on Windows, you could pass a `vscode://` URL directly to the Windows Explorer or to the command line as `start vscode://{full path to file}`.

![vscode url in Windows Explorer](images/command-line/vscode-url.png)

> [!NOTE]
> If you are using {% data variables.product.prodname_vscode_shortname %} [Insiders](/insiders) builds, the URL prefix is `vscode-insiders://` (for example, `vscode-insiders://file/{full path to file}`). To launch the desktop app through an HTTPS link, use `https://vscode.dev/redirect?url=<url-encoded-vscode-URL>`.

## Next steps

Read on to find out about:

* [Integrated Terminal](/docs/terminal/basics.md) - Run command-line tools from inside {% data variables.product.prodname_vscode_shortname %}.
* [Basic Editing](/docs/editing/codebasics.md) - Learn the basics of the {% data variables.product.prodname_vscode_shortname %} editor.
* [Code Navigation](/docs/editing/editingevolved.md) - {% data variables.product.prodname_vscode_shortname %} lets you quickly understand and move through your source code.

## Common questions

### 'code' is not recognized as an internal or external command

Your OS cannot find the {% data variables.product.prodname_vscode_shortname %} binary `code` on its path. The {% data variables.product.prodname_vscode_shortname %} Windows and Linux installations should have installed {% data variables.product.prodname_vscode_shortname %} on your path. Try uninstalling and reinstalling {% data variables.product.prodname_vscode_shortname %}. If `code` is still not found, consult the platform-specific setup topics for [Windows](/docs/setup/windows.md) and [Linux](/docs/setup/linux.md).

On macOS, you need to manually run the **Shell Command: Install 'code' and optionally 'copilot' commands in PATH** command (available through the **Command Palette** `kb(workbench.action.showCommands)`). Consult the [macOS](/docs/setup/mac.md) specific setup topic for details.

### How do I get access to a command line (terminal) from within {% data variables.product.prodname_vscode_shortname %}?

{% data variables.product.prodname_vscode_shortname %} has an [Integrated Terminal](/docs/terminal/basics.md) where you can run command-line tools from within {% data variables.product.prodname_vscode_shortname %}.

### Can I specify the settings location for {% data variables.product.prodname_vscode_shortname %} in order to have a portable version?

Not directly through the command line, but {% data variables.product.prodname_vscode_shortname %} has a [Portable Mode](/docs/setup/portable.md), which lets you keep settings and data in the same location as your installation, for example, on a USB drive.

### How do I detect when a shell was launched by {% data variables.product.prodname_vscode_shortname %}?

When {% data variables.product.prodname_vscode_shortname %} starts up, it may launch a shell in order to source the "shell environment" to help set up tools. This will launch an **interactive login** shell and fetch its environment. Depending on your shell setup, this may cause problems. For example, it may be unexpected that the shell is launched as an interactive session, which {% data variables.product.prodname_vscode_shortname %} needs in order to try to align `$PATH` with the exact value in a user created terminal.

Whenever {% data variables.product.prodname_vscode_shortname %} launches this initial shell, {% data variables.product.prodname_vscode_shortname %} sets the variable `VSCODE_RESOLVING_ENVIRONMENT` to `1`. If your shell or user scripts need to know if they are being run in the context of this shell, you can check the `VSCODE_RESOLVING_ENVIRONMENT` value.
