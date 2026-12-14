---
ContentId: 37fd3bd2-4209-49f6-bec5-c544d6b1b289
DateApproved: 12/15/2026
MetaDescription: Set up {% data variables.product.prodname_copilot %} in {% data variables.product.prodname_vscode_shortname %}, understand billing and data use, and manage your account.
---
# Set up {% data variables.product.prodname_copilot %} in {% data variables.product.prodname_vscode_shortname %}

Use this guide to sign in to {% data variables.product.prodname_copilot %} in {% data variables.product.prodname_vscode %} and manage your account. If you already have {% data variables.product.prodname_copilot_short %} access, sign in with that {% data variables.product.prodname_github %} account.

To use another provider's account or your own API key, see [other AI access options](#other-ai-access-options).

<div class="docs-action" data-show-in-doc="false" data-show-in-sidebar="true" title="Choose your first AI task">
Start with your own code or a guided sample project.

* [Explore your code without changing files](/docs/agents/guides/explore-a-codebase.md)
* [Build a sample app](/docs/agents/quickstart.md)

</div>

## Before you start

Review these account, workspace, usage, and data-handling details before you send project content to an AI model:

* **Workspace Trust**: trust your project folder when prompted. [Restricted Mode](/docs/editing/workspaces/workspace-trust.md) blocks {% data variables.product.prodname_copilot_short %} setup and prevents agents from running tools or editing files.
* **Account access**: the recommended setup uses a {% data variables.product.prodname_github %} account with a {% data variables.product.prodname_copilot_short %} plan. If your employer provides {% data variables.product.prodname_copilot_short %}, use the account and policies for your organization. Without a plan, signing in enrolls an eligible account in {% data variables.copilot.copilot_free_short %}.
* **Usage and billing**: models accessed through {% data variables.product.prodname_copilot_short %} consume AI credits from your {% data variables.product.prodname_copilot_short %} plan. Both {% data variables.copilot.copilot_free_short %} and paid individual plans such as {% data variables.copilot.copilot_pro_short %}, {% data variables.copilot.copilot_pro_plus_short %}, and {% data variables.copilot.copilot_max_short %} include a monthly AI credits allowance. Learn about [AI credits and model costs](/docs/agents/concepts/language-models.md#ai-credits-and-model-costs).
* **Monitor usage**: open the {% data variables.product.prodname_copilot_short %} status dashboard from the {% data variables.product.prodname_vscode_shortname %} Status Bar to view the percentage of your monthly allowance that you used. Keep **Auto** model selection active to balance quality and credit usage, or learn [how to monitor usage and what happens when you reach a limit](/docs/agents/agent-troubleshooting/faq.md#how-can-i-monitor-my-copilot-usage).
* **Data handling**: review the [GitHub Copilot Trust Center](https://resources.github.com/copilot-trust-center/) and your organization's policies before you send work code. {% data variables.product.prodname_vscode_shortname %} [telemetry settings](/docs/configure/telemetry.md) are separate from AI-provider data handling.

## Set up {% data variables.product.prodname_copilot %}

Follow these steps to get started with {% data variables.product.prodname_copilot_short %} in {% data variables.product.prodname_vscode_shortname %}:

1. Start sign-in using one of these entry points:

    * Select **Sign In** in the {% data variables.product.prodname_vscode_shortname %} title bar.
    * Select the **Accounts** menu in the Activity Bar, and then select **Sign in to use {% data variables.product.prodname_copilot %}**.
    * Select the {% data variables.product.prodname_copilot_short %} icon in the Status Bar.
    * Alternatively, open the {% data variables.copilot.chat_view %} with **Toggle Chat** and select **Sign In** in the signed-out notification.

1. If you have an untrusted project folder open and {% data variables.product.prodname_vscode_shortname %} prompts you to trust the workspace, trust the folder so setup and agent tools can run.

1. Choose a sign-in method in the dialog (**{% data variables.product.prodname_github %}**, **Google**, **Apple**, or **GHE.com**) and follow the prompts in your browser.

    * If you already have a {% data variables.product.prodname_copilot_short %} subscription for your account, {% data variables.product.prodname_vscode_shortname %} uses that subscription.

    * If you don't have a {% data variables.product.prodname_copilot_short %} subscription yet, you sign up for the [{% data variables.copilot.copilot_free_short %} plan](https://github.com/github-copilot/signup) and get a monthly allowance of inline suggestions and AI credits. Learn more about the different [GitHub Copilot plans](https://docs.github.com/en/copilot/get-started/plans).

After signing in, confirm that the {% data variables.product.prodname_copilot_short %} icon in the Status Bar shows your active status. If sign-in fails or your organization restricts access, review the [AI troubleshooting guide](/docs/agents/agent-troubleshooting/troubleshooting.md) or contact your organization administrator. If you arrived here from a quickstart or guide, return to it now, or pick a starting path from [Next steps](#next-steps).

> [!IMPORTANT]
> When you sign up for {% data variables.copilot.copilot_free_short %}, code suggestions that match public code (including code references in {% data variables.product.prodname_vscode_shortname %} and on [github.com](https://github.com/copilot)) and product-improvement data use are enabled by default. You can change these preferences anytime in [Copilot Settings](https://github.com/settings/copilot). Separately, to opt out of {% data variables.product.prodname_vscode_shortname %} and Microsoft extension telemetry, set `setting(telemetry.telemetryLevel)` to `off`.

## Use {% data variables.product.prodname_copilot_short %} with a GHE account

If your {% data variables.product.prodname_copilot_short %} subscription is associated with a {% data variables.product.prodname_github %} Enterprise (GHE) account, you can sign in to {% data variables.product.prodname_copilot_short %} in {% data variables.product.prodname_vscode_shortname %} with your GHE credentials.

1. Start sign-in using any entry point from [Set up {% data variables.product.prodname_copilot %}](#set-up-github-copilot), such as selecting **Sign In** in the title bar or **Sign in to use {% data variables.product.prodname_copilot %}** from the **Accounts** menu.

1. In the sign-in dialog, choose **Continue with GHE.com**, enter your GHE.com instance name or HTTPS URL, and sign in with your enterprise credentials.

If enterprise sign-in or authorization fails:

* Verify your GHE.com instance URL and confirm that you are signed in to the account assigned a {% data variables.product.prodname_copilot_short %} seat.
* Confirm with your organization administrator that {% data variables.product.prodname_copilot %} and editor policies are enabled for your enterprise account.
* Review [Using GitHub Copilot with an account on GHE.com](https://docs.github.com/en/copilot/managing-copilot/configure-personal-settings/using-github-copilot-with-an-account-on-ghecom) and [collect network diagnostics](/docs/agents/agent-troubleshooting/troubleshooting.md#collect-network-diagnostics) if you work behind a corporate proxy or firewall.

If you need to switch between a {% data variables.product.prodname_github %}.com account and a GHE account, see [Use a different {% data variables.product.prodname_github %} account per workspace or profile](#use-a-different-github-account-per-workspace-or-profile) for instructions.

## Other AI access options

To use another provider's account, follow the [{% data variables.product.prodname_anthropic_claude %} setup](/docs/agents/run/agent-harnesses.md#claude) or [{% data variables.product.prodname_openai_codex %} setup](/docs/agents/run/agent-harnesses.md#codex). To connect a model with your own API key, follow the [bring your own key (BYOK) setup](/docs/agent-customization/model-providers.md#bring-your-own-language-model-key) and run the [BYOK verification checks](/docs/agent-customization/model-providers.md#verify-your-byok-setup) after adding a model. These routes have their own requirements. Some agent workflows without {% data variables.product.prodname_github %} sign-in are experimental.

Access through another provider's credentials follows that provider's usage, billing, and data-handling terms. Compare [harness authentication and billing options](/docs/agents/run/agent-harnesses.md#requirements-and-setup).

BYOK can provide chat access without a {% data variables.product.prodname_copilot_short %} plan, but it doesn't replace the {% data variables.product.prodname_copilot %} service for inline suggestions, semantic search, or embeddings.

> [!NOTE]
> {% data variables.product.prodname_anthropic_claude_short %} and {% data variables.product.prodname_openai_codex_short %} harnesses are disabled by default when [{% data variables.product.prodname_copilot_short %} enterprise-managed settings apply](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability), even with separate provider credentials, unless your administrator explicitly permits them. Contact the IT team that deployed the settings to discuss access.

## Use a different {% data variables.product.prodname_github %} account with {% data variables.product.prodname_copilot_short %}

If your {% data variables.product.prodname_copilot_short %} subscription is associated with another {% data variables.product.prodname_github %} account, sign out of your current {% data variables.product.prodname_github %} account in {% data variables.product.prodname_vscode_shortname %} and sign in with the other account.

1. Select the **Accounts** menu in the Activity Bar, select your current {% data variables.product.prodname_github %} account, and then select **Sign Out**.

    ![Screenshot showing the Accounts menu in {% data variables.product.prodname_vscode_shortname %} with the Sign Out option for the current {% data variables.product.prodname_github %} account.](images/copilot/vscode-accounts-menu-signout.png)

1. Sign in to your other {% data variables.product.prodname_github %} account using any entry point from [Set up {% data variables.product.prodname_copilot %}](#set-up-github-copilot):

    * Select **Sign In** in the title bar, or select the {% data variables.product.prodname_copilot_short %} icon in the Status Bar.

        ![Screenshot showing the Sign In button highlighted in the {% data variables.product.prodname_vscode_shortname %} title bar when signed out.](images/copilot/copilot-signedout-sign-in-2026120101.png)

    * Select the **Accounts** menu in the Activity Bar, and then select **Sign in to use {% data variables.product.prodname_copilot %}**.

    * Run the **Chat: Use AI Features with Copilot for free** command in the Command Palette (`kb(workbench.action.showCommands)`).

## Use a different {% data variables.product.prodname_github %} account per workspace or profile

You can use different {% data variables.product.prodname_github %} accounts for {% data variables.product.prodname_copilot_short %} per {% data variables.product.prodname_vscode_shortname %} workspace or profile. This is useful if you use {% data variables.product.prodname_copilot_short %} with different accounts for work and personal projects, or if you want to use different accounts for different extensions that use {% data variables.product.prodname_github %} authentication.

Follow these steps to choose which account to use within your {% data variables.product.prodname_github %} authentication provider. This configuration is saved per workspace and per profile.

1. In the **Accounts** menu in the Activity Bar, select **Manage Extension Account Preferences**.
1. Select **{% data variables.product.prodname_copilot %}** from the list of extensions.
1. Choose the {% data variables.product.prodname_github %} account you want to use for {% data variables.product.prodname_copilot_short %} in the current workspace and profile.

> [!NOTE]
> **Manage Extension Account Preferences** switches accounts within a single authentication provider ({% data variables.product.prodname_github %}.com or GHE.com). To use a GHE.com account, follow [Continue with GHE.com](#use-copilot-with-a-ghe-account) first. Only if an existing GHE.com workspace does not detect your enterprise authentication provider, add `"github.copilot.advanced": { "authProvider": "github-enterprise" }` to your user or workspace `settings.json` file and sign in again.

## Remove AI features from {% data variables.product.prodname_vscode_shortname %}

You can disable the built-in AI features in {% data variables.product.prodname_vscode_shortname %} with the `setting(chat.disableAIFeatures)` setting, similar to how you configure other features in {% data variables.product.prodname_vscode_shortname %}.

This setting disables and hides features like chat and inline suggestions in {% data variables.product.prodname_vscode_shortname %} and disables the {% data variables.product.prodname_copilot_short %} extension. You can configure it at the user or workspace level in the Settings editor (`kb(workbench.action.openSettings)`) or in `settings.json`.

## Next steps

* [Explore your codebase without changing files](/docs/agents/guides/explore-a-codebase.md).
* [Build and validate a sample app with an agent](/docs/agents/quickstart.md).
