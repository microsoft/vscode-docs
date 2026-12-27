---
ContentId: 6df7ca2a-1835-43a7-aa1f-63f2617b5bcc
DateApproved: 12/20/2026
MetaDescription: Register a file system provider in a VS Code extension so users can browse folders and edit files stored in memory or in a remote service.
---

# File System Provider

A file system provider lets users browse folders in the Explorer and edit files in VS Code even when the files live in memory or in a remote service. Your extension maps a URI scheme to the store that holds the files.

If you only need to display read-only text, use a [virtual document](/api/extension-guides/virtual-documents.md). To read or write files that another provider already exposes, use [`workspace.fs`](/api/references/vscode-api#workspace.fs).

## Try an in-memory file system

The [MemFS sample extension](https://github.com/microsoft/vscode-extension-samples/tree/main/fsprovider-sample) stores files in memory. Reloading the window discards your changes.

1. Run the sample in an Extension Development Host window with no folder open.
1. In the Command Palette, run **MemFS: Setup Workspace**, then **MemFS: Create Files**.
1. In the Explorer, open `file.txt`. Replace `foo` with your own text, save the file, and close it.
1. Reopen `file.txt` to verify that the provider returns the text you saved.

## Register a URI scheme

VS Code uses the scheme of a URI to select a provider. For example, `memfs:/file.txt` identifies the file you just edited. The scheme is `memfs` and the path is `/file.txt`.

Add the [onFileSystem activation event](/api/references/activation-events.md#onFileSystem) to your extension's `package.json` so VS Code can activate your extension when it needs to read a `memfs` resource.

```json
{
  "activationEvents": ["onFileSystem:memfs"]
}
```

In your extension's `activate` function, [register the provider](/api/references/vscode-api#workspace.registerFileSystemProvider) with the same scheme. This example uses the sample's [MemFS implementation](https://github.com/microsoft/vscode-extension-samples/blob/main/fsprovider-sample/src/fileSystemProvider.ts).

```typescript
import * as vscode from 'vscode';
import { MemFS } from './fileSystemProvider';

export function activate(context: vscode.ExtensionContext) {
  const provider = new MemFS();
  context.subscriptions.push(
    vscode.workspace.registerFileSystemProvider('memfs', provider, { isCaseSensitive: true })
  );
}
```

Adding the registration to `context.subscriptions` unregisters the provider when the extension deactivates. Choose a unique scheme for your own provider and set `isCaseSensitive` to match how your store compares file names.

## Implement file operations

Implement [`FileSystemProvider`](/api/references/vscode-api#FileSystemProvider) to translate requests from VS Code into operations on your store. Use `uri.path` for paths within the store. A URI like `memfs:/file.txt` has no corresponding local file for Node.js to open.

| User action | Provider behavior |
| --- | --- |
| Expand a folder | Return pairs of child names and file types from `readDirectory`. For the sample file, include `['file.txt', vscode.FileType.File]` as one entry. |
| Open a file | Return metadata from `stat` and the file contents as a `Uint8Array` from `readFile`. |
| Save a file | In `writeFile`, respect the `create` and `overwrite` options. Store the bytes and update the modification time and size that `stat` returns. |
| Organize files | Implement `createDirectory`, `rename`, and `delete`. Respect the caller's overwrite and recursive deletion options. |

Use [`FileSystemError`](/api/references/vscode-api#FileSystemError) to report failures. For example, if the file is missing and `create` is false, throw `vscode.FileSystemError.FileNotFound(uri)`. If the file exists, `create` is true, and `overwrite` is false, throw `vscode.FileSystemError.FileExists(uri)`.

## Keep open editors in sync

A file can change outside the editor. Implement `watch` to monitor the requested resource and return a disposable that stops monitoring it. When your store reports a change, fire `onDidChangeFile` with the affected URI and the corresponding `FileChangeType`. For a rename, report a deletion at the old URI and a creation at the new URI.

To see how VS Code handles these events, keep the saved `file.txt` open and run **MemFS: Delete "file.txt"**. The editor marks the file as deleted. Run **MemFS: Add "file.txt"** to recreate the file with its original contents.
