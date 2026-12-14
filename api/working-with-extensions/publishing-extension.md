---
# DO NOT TOUCH — Managed by doc writer
ContentId: 7EA90618-43A3-4873-A9B5-61CC131CE4EE
DateApproved: 12/15/2026

# Summarize the whole topic in less than 300 characters for SEO purpose
MetaDescription: Learn how to publish Visual Studio Code extensions to the public Marketplace and share them with other developers.
---

# Publishing Extensions

Once you have made a high-quality extension, you can publish it to the [VS Code Extension Marketplace](https://marketplace.visualstudio.com/vscode) so others can find, download, and use your extension. Alternatively, you can [package](#packaging-extensions) an extension into the installable VSIX format and share it with other users.

This topic covers:

- Using [vsce](#vsce), the CLI tool for managing VS Code extensions
- [Packaging](#packaging-extensions), [publishing](#publishing-extensions) and [unpublishing](#unpublishing-extensions) extensions
- [Registering a publisher](#create-a-publisher) necessary for publishing extensions

## vsce

[vsce](https://github.com/microsoft/vscode-vsce), short for "Visual Studio Code Extensions", is a command-line tool for packaging, publishing and managing VS Code extensions.

### Installation

Make sure you have [Node.js](https://nodejs.org/) installed. Then run:

```bash
npm install -g @vscode/vsce
```

### Usage

You can use `vsce` to easily [package](#packaging-extensions) and [publish](#publishing-extensions) your extensions:

```bash
$ cd myExtension
$ vsce package
# myExtension.vsix generated
$ vsce publish
# <publisher id>.myExtension published to VS Code Marketplace
```

`vsce` can also search, retrieve metadata, and unpublish extensions. For a reference on all the available `vsce` commands, run `vsce --help`.

## Publishing extensions

---

> [!NOTE]
> Due to security concerns, `vsce` will not publish extensions that contain user-provided SVG images.

The publishing tool checks the following constraints:

- The icon provided in `package.json` may not be an SVG.
- The badges provided in the `package.json` may not be SVGs unless they are from [trusted badge providers](/api/references/extension-manifest#approved-badges).
- Image URLs in `README.md` and `CHANGELOG.md` need to resolve to `https` URLs.
- Images in `README.md` and `CHANGELOG.md` may not be SVGs unless they are from [trusted badge providers](/api/references/extension-manifest#approved-badges).

---

Visual Studio Code uses [Azure DevOps](https://azure.microsoft.com/services/devops/) for its Marketplace services. This means that authentication, hosting, and management of extensions are provided through Azure DevOps.

> [!IMPORTANT]
> On December 1, 2026, global Personal Access Tokens (PATs) in Azure DevOps are retired. To keep publishing extensions, use [secure automated publishing](#secure-automated-publishing-to-visual-studio-marketplace) with federated identity instead of PATs. For more information, see [Retirement of global Personal Access Tokens in Azure DevOps](https://devblogs.microsoft.com/devops/retirement-of-global-personal-access-tokens-in-azure-devops/).

### Secure automated publishing to Visual Studio Marketplace

We recommend that extension publishing use federated identity to publish
extensions without storing long-lived secrets such as Personal Access Tokens
(PATs).

| CI/CD provider | Secure publishing method |
| -------------- | ------------------------ |
| GitHub Actions | Publish with GitHub Actions and Trusted Publishing (see below). |
| Azure Pipelines | Publish from Azure Pipelines with Microsoft Entra ID (see below). |
| Other CI/CD providers | Marketplace Trusted Publishing isn't supported. |

Marketplace Trusted Publishing doesn't currently support other OIDC providers.
Support for additional providers might be added in the future.

Both options remove stored publishing credentials and simplify credential
management. For more information, see
[Reduce PAT usage](https://devblogs.microsoft.com/devops/reducing-pat-usage-across-azure-devops/).

#### Publish with GitHub Actions and Trusted Publishing

Trusted Publishing uses OpenID Connect (OIDC) to publish from GitHub Actions
without storing a PAT as a repository secret.

First, create a Trusted Publishing policy for the workflow:

1. Sign in to the
   [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage).
1. Open the publisher that owns your extension.
1. Select **Trusted Publishing**.
1. Expand **Create**, and enter the policy details:
   - **Policy name**: A descriptive name, such as `Release workflow`.
   - **Repository owner**: The exact GitHub organization or user login that
     owns the repository, such as `contoso`.
   - **Repository**: The repository name without the owner, such as
     `sample-extension`.
   - **Workflow**: The workflow filename under `.github/workflows`, such as
     `publish.yml`.
   - **Environment**: If the workflow uses a GitHub environment, enter its
     exact name, such as `production`. Otherwise, leave this field empty.
1. Select **Create**.

> [!NOTE]
> For a private repository, run the configured workflow within 48 hours after
> creating the policy. The first successful token exchange permanently
> activates the policy.

Next, grant the publishing job permission to request an OIDC token and publish
with `vsce`:

```yaml
jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npx @vscode/vsce publish --oidc
```

<!--
TODO: Document the minimum stable @vscode/vsce version that supports --oidc
before publication.
-->

The Marketplace credential expires after 15 minutes. Each GitHub OIDC token can
be exchanged only once. For more information, see
[Visual Studio Marketplace Trusted Publishing](https://aka.ms/vsm/trustedpublishing) and
[Trusted Publishing in the `vscode-vsce` repository](https://github.com/microsoft/vscode-vsce#trusted-publishing).

#### Publish from Azure Pipelines with Microsoft Entra ID

1. Create a Service Connection (Azure DevOps)

   - Navigate to **Project Settings → Service Connections**
   - Create a new **Azure Resource Manager** connection
   - Select **Workload Identity Federation (manual)**
   - Save the connection in draft mode to collect required values later

2. Create a Managed Identity (Azure)

   - Create a **user-assigned managed identity** in Azure
   - Assign the **Reader** role
   - Record the following values: **Client ID**, **Tenant ID**, **Subscription** details

3. Configure Federated Credentials

   Establish link between Azure DevOps and Azure:

   - Add a federated credential to the managed identity
   - Exchange required values between systems:
      * From Azure DevOps → Azure: **issuer and subject**
      * From Azure → Azure DevOps: **client ID, tenant ID, subscription**
   - In Azure DevOps, select **Verify and save**

4. Grant Pipeline Access

   - Open the service connection
   - Grant access to the pipelines responsible for publishing

5. Retrieve Managed Identity Resource ID (one-time)

   - Run an Azure CLI task to retrieve the identity information:
      ```yaml
      steps:
      - task: AzureCLI@2
        displayName: 'Get identity details'
        inputs:
          azureSubscription: <ServiceConnectionName>
          scriptType: pscore
          scriptLocation: inlineScript
          inlineScript: |
            az rest -u https://app.vssps.visualstudio.com/_apis/profile/profiles/me --resource 499b84ac-1321-427f-aa17-267ca6975798
      ```
   - From the output JSON, capture the managed identity resource ID (the `id` field).

6. Authorize the Identity in Visual Studio Marketplace

   - Add the managed identity (using its resource ID) as a member of your publisher.
   - Assign the **Contributor** role

7. Configure the CI/CD Pipeline

   - Set up your Azure Pipelines CI/CD workflow
   - Replace PAT-based authentication with the identity-based approach

8. Publish Using Managed Identity

   - In your pipeline, generate a Microsoft Entra ID (AAD) access token via Azure CLI.
   - Use the token with your publishing commands (for example: `vsce publish --azure-credential`).

Sample YAML tasks.  Replace <ExtensionDirectory> with the extension directory path.

```yaml
# Install VS Code Extension Manager (vsce >= v2.26.1 needed) and dependencies
- script: |
    cd <ExtensionDirectory>
    npm install -g @vscode/vsce
    npm install
  displayName: "Install vsce and dependencies"

# Publish
- task: AzureCLI@2
  displayName: 'Publish using managed identity'
  inputs:
    azureSubscription: <ServiceConnectionName>
    scriptType: pscore
    scriptLocation: inlineScript
    inlineScript: |
      cd <ExtensionDirectory>
      vsce publish --azure-credential
```

### Create a publisher

A **publisher** is an identity that can publish extensions to the Visual Studio Code Marketplace. Every extension needs to include a `publisher` identifier in its [`package.json` file](/api/references/extension-manifest).

To create a publisher:

1. Go to the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage).
1. Log in with your Microsoft account. If you use a [Personal Access Token](#publish-an-extension-using-personal-access-tokens-not-recommended), sign in with the same account that created it.
1. Click **Create publisher** in the pane on the left.
1. In the new page, specify the mandatory parameters for a new publisher - identifier and name (**ID** and **Name** fields respectively):

    - **ID**: the **unique** identifier for your publisher in Marketplace that will be used in your extension URLs. ID cannot be changed once created.
    - **Name**: the **unique** name of your publisher that will be displayed in Marketplace with your extensions. This can be your company or brand name.

    Below is an example of publisher identifier and name for the Python extension:

    ![Example of publisher identifier and name](images/publishing-extension/publisher-id-and-name.png)

1. Optionally, fill out the rest of the fields.
1. Click **Create**
1. Verify the newly created publisher using `vsce`. In your terminal, run the following command, and when prompted, type the Personal Access Token created in the previous step:

    ```bash
    vsce login <publisher id>

    https://marketplace.visualstudio.com/manage/publishers/
    Personal Access Token for publisher '<publisher id>': ****************************************************

    The Personal Access Token verification succeeded for the publisher '<publisher id>'.
    ```

Once verified, you are ready to publish an extension.

### Publish an extension

You can publish an extension in two ways:

1. Automatically, using `vsce publish` command:

    ```bash
    vsce publish
    ```

    If you haven't already provided your personal access token with the `vsce login` command above, `vsce` will ask for it.

1. Manually, using `vsce package` to package the extension into the installable VSIX format and then uploading it to the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage):

    ![Add an extension through management page](images/publishing-extension/add-extension.png)

## Review extension installs and ratings

The [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage) gives you access to each extension's Acquisition Trend over time, as well as Total Acquisition counts and Ratings & Reviews. To see the reports, click an extension or choose **More Actions > Reports**.

![Marketplace extension report](images/publishing-extension/extension-report.png)

## Auto-increment the extension version

When publishing an extension, you can auto-increment its version number by specifying the [SemVer](https://semver.org/)-compatible number or version (`major`, `minor`, or `patch`) to increment. For example, to update an extension's version from 1.0.0 to 1.1.0, you would specify:

```bash
vsce publish minor
```

or

```bash
vsce publish 1.1.0
```

Both commands will first modify the extension's `package.json` [version](/api/references/extension-manifest#fields) attribute and then publish it with the updated version.

> [!NOTE]
> If you run `vsce publish` in a git repo, it will also create a version commit and tag via [npm-version](https://docs.npmjs.com/cli/version#description). The default commit message will be the extension's version, but you can supply a custom commit message using the `-m` flag. (The current version can be referenced from the commit message with `%s`).

## Unpublishing extensions

You can unpublish an extension from the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage) by clicking **More Actions > Unpublish**:

![Unpublish the extension via the Marketplace management page](images/publishing-extension/unpublish-extension.png)

Once unpublished, the extension's Availability status is changed to **Unpublished** and it will no longer be available for download from both the Marketplace and Visual Studio Code:

![Unpublished extension](images/publishing-extension/unpublished-extension.png)

> [!NOTE]
> When you unpublish an extension, the Marketplace preserves the extension statistics. The extension remains publicly discoverable and available via an existing API.

## Removing extensions

You can remove an extension in two ways:

1. Automatically, using [`vsce`](#vsce) with the `unpublish` command:

    ```bash
    vsce unpublish <publisher id>.<extension name>
    ```

1. Manually, from the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage) by clicking **More Actions > Remove**:

    ![Remove the extension via the Marketplace management page](images/publishing-extension/remove-extension.png)

In both cases, you will be prompted to confirm the removal by typing the extension name. Note that the removal action is **irreversible**.

> [!NOTE]
> When you remove an extension, the Marketplace also removes any extension statistics. You may want to unpublish your extension rather than remove it.
> Important! Extension names are unique identifiers in the Visual Studio Code Marketplace. Once an extension is removed, its extension name is permanently reserved and cannot be reused, even by the original publisher. This helps protect users from impersonation and maintains trust in the Marketplace ecosystem. Before deleting an extension, ensure that you no longer need the name, as this action is irreversible.

## Removing specific extension versions

You can remove a specific extension version from the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage) by selecting **More Actions > Reports**:

![Screenshot showing the More Actions menu with the Reports option in the Marketplace publisher management page](images/publishing-extension/extension-manage.png)

On the **Manage** tab, select **Delete this version**.

![Screenshot showing the manage tab with the Delete this version button](images/publishing-extension/remove-version.png)

You are prompted to confirm the removal by typing the extension name. This action is **irreversible**.

> [!IMPORTANT]
> Once deleted, you can't reuse this version number for a new publish. Additionally, you cannot delete the latest version of an extension.

## Deprecating extensions

You can deprecate an extension from the [{% data variables.product.prodname_vs_marketplace %} publisher management page](https://marketplace.visualstudio.com/manage) when it is no longer maintained, has been replaced, or is no longer needed because its functionality is built into {% data variables.product.prodname_vscode_shortname %}.

When you mark an extension as deprecated in the {% data variables.product.prodname_vs_marketplace %}, you can optionally include:

* A replacement extension so users can navigate directly to the recommended alternative.
* A custom message that explains what changed or points users to built-in {% data variables.product.prodname_vscode_shortname %} features or settings.
* Both a replacement extension and a custom message, or neither.

You can update the deprecation guidance or remove the deprecated status from the publisher management page at any time without publishing a new extension version. Existing {% data variables.product.prodname_vscode_shortname %} deprecation entries were carried over to the {% data variables.product.prodname_vs_marketplace %}, so you don't need to recreate them.

On the {% data variables.product.prodname_vs_marketplace %}, the extension page remains accessible and displays a deprecation notice with your guidance. In {% data variables.product.prodname_vscode_shortname %}, deprecated extensions appear with dimmed strikethrough text and a yellow warning icon in the Extensions view and on the extension details page:

![Screenshot showing a deprecated extension with dimmed strikethrough text and a yellow warning icon in extension search.](images/publishing-extension/deprecated-extension.png)

Hovering over the extension tile or opening its details page displays the deprecation notice, any custom message you provided, and a link to the replacement extension if specified:

* Without a replacement extension:

  ![Screenshot showing a hover tooltip for a deprecated extension without alternatives.](images/publishing-extension/deprecated-with-no-alternatives.png)

* With a replacement extension:

  ![Screenshot showing a hover tooltip for a deprecated extension with a replacement extension link.](images/publishing-extension/deprecated-with-alternative-extension.png)

{% data variables.product.prodname_vscode_shortname %} does not automatically uninstall or migrate already-installed deprecated extensions. When a replacement extension is specified, {% data variables.product.prodname_vscode_shortname %} shows a **Migrate** button to help users switch to the recommended extension:

![Screenshot showing a deprecated extension with a Migrate button in the Extensions view.](images/publishing-extension/deprecated-migrate-button.png)

In {% data variables.product.prodname_vscode_shortname %}, Marketplace deprecation is advisory. Users receive a confirmation prompt before installing a deprecated extension, and deprecation alone does not block automatic updates.

## Packaging extensions

You can choose to package your extension if you want to:

- Test it on your VS Code instance.
- Distribute it without publishing it to the Marketplace.
- Share it with others privately.

Packaging means creating a `.vsix` file that contains your extension. This file can then be installed in VS Code. Some extensions publish `.vsix` files as a part of their GitHub releases.

To package an extension, run the following command in your extension's root folder:

```bash
vsce package
```

This command creates a `.vsix` file in your extension's root folder. For example, `my-extension-0.0.1.vsix`.

For users, to install a `.vsix` file in VS Code:

* From the Extensions view in VS Code:

  1. Go to the Extensions view.
  1. Select **Views and More Actions...**
  1. Select **Install from VSIX...**

* From the command line:

  ```bash
  # if you use VS Code
  code --install-extension my-extension-0.0.1.vsix

  # if you use VS Code Insiders
  code-insiders --install-extension my-extension-0.0.1.vsix
  ```

## Your extension folder

To load an extension, you need to copy the files to your VS Code extensions folder `.vscode/extensions`. Depending on your operating system, this folder has a different location:

- **Windows:** `%USERPROFILE%\.vscode\extensions`
- **macOS:** `~/.vscode/extensions`
- **Linux:** `~/.vscode/extensions`

## Visual Studio Code compatibility

When authoring an extension, you must specify the versions of VS Code your extension is compatible with. To do this, use the `engines.vscode` property inside `package.json`:

```json
{
  "engines": {
    "vscode": "^1.8.0"
  }
}
```

- A value of `1.8.0` (without caret) means that your extension is compatible only with VS Code `1.8.0`.
- A value of `^1.8.0` means that your extension is compatible with VS Code `1.8.0` and onwards, including `1.8.1`, `1.9.0`, etc.

You can use the `engines.vscode` property to ensure the extension only gets installed for clients that contain the API you depend on. This mechanism plays well both with Stable and Insiders releases.

For example, imagine that the latest Stable version of VS Code is `1.8.0`. During the development of version `1.9.0`, a new API was introduced and made available in the Insider release through the version `1.9.0-insider`. If you want to publish an extension version that benefits from this API, you should indicate a version dependency of `^1.9.0`. In this way, your new extension version will only be available on VS Code `>=1.9.0` (in other words, users with the current Insiders release). Users with the VS Code Stable will only get the update when the Stable release reaches version `1.9.0`.

To target an Insiders build by date, append a date tag in `YYYYMMDD` format to the version. VS Code 1.57 and later enforce the date tag. Earlier versions evaluate only the numeric portion of the version. For example, `^1.56.0-20210428` targets VS Code 1.56 or later builds created on or after 0:00 UTC on April 28, 2021.

## Advanced usage

### Marketplace integration

You can customize how your extension looks in the Visual Studio Marketplace. See the [Go extension](https://marketplace.visualstudio.com/items/golang.go) for an example.

Here are some tips for making your extension look great on the Marketplace:

- Add a `README.md` file to the root of your extension with the content you want to show on the extension's Marketplace page.

  > [!NOTE]
  > If you have a `repository` property in your `package.json` that points to a public GitHub repository, `vsce` will automatically detect it and adjust relative links accordingly, using the `main` branch by default. You can override this with the `--githubBranch` flag when running `vsce package` or `vsce publish`. You can also set base URLs for links and images with the `--baseContentUrl` and `--baseImagesUrl` flags.

- Add a `LICENSE` file to the root of your extension with the information about the extension's license.
- Add a `CHANGELOG.md` file to the root of your extension with the information about the history of the changes for your extension.
- Add a `SUPPORT.md` file to the root of your extension with the information about how to get support for your extension.
- Set the banner background color on the Marketplace page by specifying the corresponding hex value via the `galleryBanner.color` property in `package.json`.
- Set an icon by specifying a relative path to a PNG file of at least 128x128px included in your extension via the `icon` property in `package.json`.

See more information in [Marketplace Presentation Tips](/api/references/extension-manifest#marketplace-presentation-tips).

### Verify a publisher

You can become a **verified publisher** by verifying ownership of an [eligible domain](#eligible-domains) associated with your brand or identity. Once your publisher is verified, the Marketplace will add a verified badge to your extension details.

#### Prerequisites
To become verified, a publisher must have one or more extensions on the VS Marketplace for a minimum of 6 months, and the registration of the domain must also be at least 6 months old. Please wait until these criteria are met before applying for verification.

![Verified publisher indicators in VS Code](images/publishing-extension/verified-publisher.png)

To verify a publisher:

1. Go to the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage).
2. In the pane on the left, select or [create a publisher](#create-a-publisher) you wish to verify.
3. In the main pane, select the **Details** tab.

   ![Publisher details tab location](images/publishing-extension/publisher-details-tab.png)

4. In the **Details tab**, under the **Verified domain** section, type an [eligible domain](#eligible-domains).

   ![Publisher details tab with provided domain to verify](images/publishing-extension/publisher-details-tab-verified-domain.png)

   > **Note**: Notice an asterisk (*) next to **Details** tab title after you start typing. Just like in VS Code, this indicates that you have unsaved changes. For the same reason, the **Verify** button is disabled yet.

5. Select **Save** and then **Verify**.

   ![Saved domain to verify](images/publishing-extension/saved-domain-to-verify.png)

   A dialog window will appear, providing you with instructions about adding a TXT record to your domain's DNS configuration.

   ![TXT record verification](images/publishing-extension/txt-record-verification.png)

6. Follow the instructions to add the TXT record to your domain's DNS configuration.
7. Select **Verify** in the dialog window to validate that the TXT record has been successfully added.

   ![Validation submitted](images/publishing-extension/validation-submitted.png)

   Once your TXT record has been validated, the Marketplace team will review your request and let you know the result within 5 business days. The validation includes, but is not limited to: domain, website and extensions [prerequisites for track record](#verify-a-publisher), content eligibility, legitimacy, trust and positive reputation.

If validation is passed, you will see the corresponding badge next to your publisher name in the Visual Studio Marketplace publisher management page:

![Verified publisher manage](images/publishing-extension/verified-publisher-manage.png)

> **Notes**:
> - Any changes to the publisher display name will revoke the verified badge.
> - Any future [Terms of Use](https://cdn.vsassets.io/v/M190_20210811.1/_content/Microsoft-Visual-Studio-Marketplace-Terms-of-Use.pdf) or above mentioned validation violations from the publisher will revoke the verified badge.

### Eligible domains

Eligible domains meet the following criteria:

- You must be able to manage the DNS configuration settings and add a TXT record.
- It is not a subdomain ({subdomain}.github.io, {subdomain}.contoso.com, or similar).
- It must use an HTTPS protocol.
- It must be able to respond with an HTTP 200 status to a HEAD request.

### Extension pricing label

You can opt in to show a pricing label on your extension's Marketplace page to indicate that it is `Free` or `Free Trial`.

To show a pricing label, add the `pricing` property to your `package.json`. For example:

```json
{
  "pricing": "Free"
}
```

Allowed values are: `Free` and `Trial` (case-sensitive). When the `pricing` property is not specified, the default value is `Free`.

> [!NOTE]
> Make sure to use the `vsce` version >= `2.10.0` when publishing your extension for the pricing label to work.

### Extension Sponsor

You can opt in to sponsorship to give your users a way to support your work.

To show a sponsor link, add the `sponsor` property to your `package.json`. For example:

```json
"sponsor": {
  "url": "https://github.com/sponsors/nvaccess"
}
```

> [!NOTE]
> Make sure to use the `vsce` version >= `2.9.1` when publishing your extension for sponsorship to work.

The sponsor link will appear on your extension's page in Marketplace and VS Code in the extension details header:

![Sponsor link in extension details page](images/publishing-extension/sponsor-link-example.png)

We hope this will allow our users to fund the extensions that they depend on to improve the extension's performance, reliability, and stability.

### Using .vscodeignore

You can create a `.vscodeignore` file to prevent some files from being included in your extension's package. This file is a collection of [glob](https://github.com/isaacs/minimatch) patterns, one per line. For example:

```bash
**/*.ts
**/tsconfig.json
!file.ts
```

You should ignore all files not needed at runtime. For example, if your extension is written in TypeScript, you should ignore all `**/*.ts` files, like in the example above.

> [!NOTE]
> Development dependencies listed in `devDependencies` will be automatically ignored, so you don't need to add them explicitly.

### Pre-publish step

You can add a pre-publish step to your manifest file, which will be called every time the extension is packaged. For example, you may want to invoke the [TypeScript](https://www.typescriptlang.org/) compiler at this stage:

```json
{
  "name": "uuid",
  "version": "0.0.1",
  "publisher": "someone",
  "engines": {
    "vscode": "0.10.x"
  },
  "scripts": {
    "vscode:prepublish": "tsc"
  }
}
```

### Pre-release extensions

Users can install pre-release versions of extensions in VS Code or VS Code Insiders to regularly get the latest extension version before the official extension release.

![GitHub PR extension pre-release version in the extensions view](images/publishing-extension/pre-release.png)

To publish a pre-release version, pass the `--pre-release` flag to the `vsce package` or `vsce publish` commands:

```bash
vsce package --pre-release
vsce publish --pre-release
```

We only support `major.minor.patch` for extension versions, `semver` pre-release tags are **not supported**. Versions must be different between pre-release and regular releases. That is, if `1.2.3` is uploaded as a pre-release, the next regular release must be uploaded with a distinct version, such as `1.2.4`. Full `semver` support will be available in the future.

VS Code will automatically update extensions to the highest version available, so even if a user opted-into a pre-release version and there is an extension release with a higher version, the user will be updated to the released version. So, we recommend that extensions use `major.EVEN_NUMBER.patch` for release versions and `major.ODD_NUMBER.patch` for pre-release versions. For example: `0.2.*` for release and `0.3.*` for pre-release.

If extension authors do not want their pre-release users to be updated to the release version, we recommend always incrementing and publishing a new pre-release version before publishing a release version to make sure that the pre-release version is always higher. Note that while pre-release users will be updated to a release version if it is higher, they still remain eligible to automatically update to future pre-releases with higher version numbers than the release version.

Pre-release extensions are supported after VS Code version `1.63.0`, so all pre-release extensions should have the `engines.vscode` value in their `package.json` set to `>= 1.63.0`.

> [!NOTE]
> Extensions that already have a separate standalone pre-release extension should reach out to the VS Code team to enable the automatic uninstall of the outdated separate extension and install the pre-release version of the main extension.

### Platform-specific extensions

You can publish your extension's VSIX package for each platform (Windows, Linux, macOS) VS Code is running on. We call such extensions **platform-specific**.

Starting with version `1.61.0`, VS Code looks for the extension package that matches the current platform.

Platform-specific extensions are useful if your extension has platform-specific libraries or dependencies, so you can control the exact binaries that are included in a platform package. A common use case is the use of **native node modules**.

Platform-specific extensions are published as separate packages containing platform-specific content. You can specify the target platform by passing the `--target` flag, as shown below. If you don't pass this flag, that package will be used as a fallback for all platforms that have no platform-specific package.

The currently available platforms are: `win32-x64`, `win32-arm64`, `linux-x64`, `linux-arm64`, `alpine-x64`, `alpine-arm64`, `darwin-x64`, `darwin-arm64` and `web`.

If you want a platform-specific extension to also support running in the browser as a [web extension](/api/extension-guides/web-extensions), it **must** target the `web` platform when publishing. The `web` platform respects the `browser` entry point in the `package.json`. To disable the extension capabilities that are not supported in the `web`, we recommend using `when` clauses in the `package.json` instead of shipping separate `package.json` for the web platform or removing parts of the VSIX that do not work in the `web`.

#### Publishing

Starting from version `1.99.0`, [vsce](https://github.com/microsoft/vscode-vsce) supports a `--target` parameter that allows you to specify the target platform while packaging and publishing a VSIX.

Here's how you can publish a VSIX for the `win32-x64` and `win32-arm64` platforms:

```bash
vsce publish --target win32-x64 win32-arm64
```

Alternatively, you can also use the `--target` flag when packaging to create a platform-specific VSIX. For example, to package a VSIX for the `win32-x64` platform and then publish it:

```bash
vsce package --target win32-x64
vsce publish --packagePath PATH_TO_WIN32X64_VSIX
```

#### Continuous integration

Managing multiple platform-specific VSIXs might get overwhelming, so we suggest automating your extension's build process with [continuous integration](/api/working-with-extensions/continuous-integration) (CI) tooling. For example, you can use [GitHub Actions](https://github.com/features/actions) to build your extensions. Our [platform-specific extension sample](https://github.com/microsoft/vscode-platform-specific-sample) can be used as a starting point for learning: its [workflow](https://github.com/microsoft/vscode-platform-specific-sample/blob/main/.github/workflows/ci.yml) enables the common scenario of using platform-specific extension support to distribute native node modules as dependencies across all supported VS Code targets.

### Publish an extension using Personal Access Tokens (Not Recommended)

> [!IMPORTANT]
> Global PATs in Azure DevOps are retired on December 1, 2026. We recommend that you use [secure automated publishing](#secure-automated-publishing-to-visual-studio-marketplace) with Microsoft Entra ID instead of PATs. For more information, see [Retirement of global Personal Access Tokens in Azure DevOps](https://devblogs.microsoft.com/devops/retirement-of-global-personal-access-tokens-in-azure-devops/).

#### Get a Personal Access Token

You can create a Personal Access Token (PAT) through the Azure DevOps portal. For more information, see [Use Personal Access Tokens](https://learn.microsoft.com/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate).

To create a PAT, follow these steps:

1. If you don't have an Azure DevOps organization yet, follow the steps in the [Create an organization](https://learn.microsoft.com/azure/devops/organizations/accounts/create-organization) article.

1. Go to the [Azure DevOps portal](https://go.microsoft.com/fwlink/?LinkId=307137), and select your organization.

1. Open the User settings dropdown menu next to your profile image and select **Personal access tokens**:

    ![Personal settings menu](images/publishing-extension/menu-pat.png)

1. On the **Personal Access Tokens** page, select **New Token**:

    ![Create new token button](images/publishing-extension/new-token.png)

1. In the Create a new personal access token modal, select the following details for the token:

    - Name: any name you want for the token
    - Organization: **All accessible organizations**
    - Expiration (optional): set the desired expiration date for the token
    - Scopes: **Custom defined**:
      - click **Show all scopes** link below the **Scopes** section
      - in the Scopes list, scroll to **Marketplace** and select **Manage** scope

    ![Create personal access token](images/publishing-extension/create-token.png)

1. Click **Create**.

    You'll be presented with your newly created Personal Access Token. **Copy** it to the safe location, you'll need it to [create a publisher](#create-a-publisher).

## Next steps

- [Extension Marketplace](/docs/configure/extensions/extension-marketplace) - Learn more about VS Code's public Extension Marketplace.
- [Testing Extensions](/api/working-with-extensions/testing-extension) - Add tests to your extension project to ensure high quality.
- [Bundling Extensions](/api/working-with-extensions/bundling-extension) - Improve load times by bundling your extension files with webpack.

## Common questions

### I get a "You exceeded the number of allowed tags of 30" error when I try to publish my extension?

The Visual Studio Marketplace does not allow an extension package to have more than 30 `keywords` in the `package.json`. Limit the number of keywords/tags to maximum 30 to avoid this error.

### I get 403 Forbidden (or 401 Unauthorized) error when I try to publish my extension?

One easy mistake to make when creating the PAT (Personal Access Token) is to select a specific organization instead of **All accessible organizations** in the **Organizations** field dropdown. Another possible mistake is incorrect scope - you should set the Authorized Scopes to `Marketplace (Manage)` for the publish to work.

### I can't unpublish my extension through the `vsce` tool?

You may have changed your extension ID or publisher ID. You can also manage your extensions directly via the [Visual Studio Marketplace publisher management page](https://marketplace.visualstudio.com/manage). For example, update or [unpublish](#unpublishing-extensions).

### Why does vsce not preserve file attributes?

Note that when building and publishing your extension from Windows, all the files included in the extension package will lack POSIX file attributes, namely the executable bit. Some `node_modules` dependencies rely on those attributes to function properly. Publishing from Linux and macOS works as expected.

### Can I publish from a continuous integration (CI) build?

Yes, see the [Automated publishing](/api/working-with-extensions/continuous-integration#automated-publishing) section of the [Continuous Integration](/api/working-with-extensions/continuous-integration) topic to learn how to configure Azure DevOps, GitHub Actions, and GitLab CI to automatically publish your extension to the Marketplace.

### I get "ERROR The extension 'name' already exists in the Marketplace" error when I try to publish my extension?

The Marketplace requires the [extension name](/api/references/extension-manifest) to be unique for every extension. If an extension with the same name already exists in the Marketplace, you will get the following error:

```
ERROR The extension 'name' already exists in the Marketplace.
```

The same rule applies for the [display name](/api/references/extension-manifest) of an extension.

### What package managers are supported?

You can either use npm or yarn v1 to manage your extension's dependencies.

### I need help with my VS Marketplace account or support in publishing an extension?

You can reach out to the VS Marketplace support team by signing in at [Manage Publishers & Extensions](https://marketplace.visualstudio.com/manage) and clicking on the ‘Contact Microsoft’ link at the top right.
