---
ContentId: 76a5b461-bcbd-474f-9638-d4533c51a4e3
DateApproved: 12/15/2026
MetaDescription: Automate routine agent tasks locally or in GitHub from the {% data variables.copilot.agents_window %}, with schedules, repository triggers, and run history.
MetaSocialImage: ../images/agents-window/agents-window-ui-annotated.png
---
# Create and manage agent automations

Automations run agent tasks from a saved prompt and session configuration. Use them for work such as summarizing repository changes or triaging issues without starting each session manually. Run an automation on demand, on a recurring schedule, or, for cloud automations, in response to supported repository events. You can ask an agent to create an automation, start from a template, or share an automation as a reusable file.

Run an automation locally when the task needs your development environment. Run it in GitHub's cloud `feature(cloud-automations)` when you want recurring repository work to continue while {% data variables.product.prodname_vscode_shortname %} and your computer are off.

This article explains how to choose between local and cloud automations, and how to create, monitor, and safely manage them. To understand how automations differ from interactive sessions, Autopilot mode, and hooks, see [Understand agent automations](/docs/agents/concepts/automations.md).

For a one-time request in a new session or an existing conversation, use [Send Later](#send-a-request-later) `feature(agents-window-send-later)`.

## Prerequisites

* Set up and open the [{% data variables.copilot.agents_window %}](/docs/agents/run/agents-window.md#open-the-agents-window) with an available agent.
* For cloud automations `feature(cloud-automations)`, sign in with a GitHub.com account that has write access to an eligible private repository. Your Copilot plan and organization must allow automations. See [GitHub automation availability and permissions](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations#availability-and-permissions).

Automations and cloud automation management are on by default. If **Automations** isn't visible in the sidebar, check that `setting(chat.automations.enabled)` is on. If **Run in the Cloud** isn't available in the creation form, also check `setting(chat.automations.cloud.enabled)`. Turning on these settings doesn't grant access to the GitHub service.

## Choose where an automation runs

You can choose to run an automation locally or in the cloud based on your needs:

| Option | Choose it when | Execution requirements |
|--------|----------------|------------------------|
| **Local** | The task needs your local workspace, tools, or development environment. | Keep your computer awake and the agent available for scheduled runs. |
| **Cloud** | You want unattended repository work on a schedule or in response to supported issue and pull request events. | Runs on GitHub, even when your computer is off. Requires an eligible repository and service access. |

To create and manage local automations on another computer shared through [{% data variables.copilot.github_environments %}](/docs/agents/run/remote-agent-sessions.md#github-environments), see [Manage automations on a {% data variables.copilot.github_environment %} (Experimental)](#manage-automations-on-a-github-environment-experimental).

GitHub service plans, permissions, billing, security, and supported triggers can change independently of {% data variables.product.prodname_vscode_shortname %}. Review [{% data variables.product.prodname_copilot %} automations](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations) before enabling unattended cloud runs.

Automations start a run when a trigger fires. They are different from [cloud sessions](/docs/agents/run/cloud-sandbox-sessions.md), where you start an interactive task and reopen the same session to continue it. Creating a cloud session doesn't create an automation or schedule.

## Create an automation

For guided setup, [create an automation from chat](#create-an-automation-from-chat) with the built-in `/automate` skill. To enter the configuration yourself, follow the steps for local or cloud execution:

{% tabs id="automation-execution" %}
{% tab label="Local" %}

1. In the {% data variables.copilot.agents_window %} sidebar, select **Automations**.

1. Select the dropdown next to **Create with Agent**, and then select **Create Manually**. Alternatively, select one of the [starter templates](#start-from-a-template) to prepopulate the prompt and schedule fields.

1. Leave **Run in the Cloud** off.

1. Enter a descriptive **Name** and a **Prompt**. Specify the task, its scope, and the output you expect. For example:

    ```prompt
    Summarize commits on the current branch from the last 24 hours.
    Group the summary by feature, fix, and maintenance work.
    Include commit references and flag changes that might need documentation.
    Do not modify files.
    ```

    If you start with a template, review and adapt its prompt before saving.

1. Choose the workspace where the agent should work, or **Chat** for a task that doesn't need project files. The available agents depend on this choice.

1. Choose an available agent and review other configuration options like the model and permissions. For a Git workspace, you can select **New Worktree** and a base branch when the agent supports isolation. Learn how to [choose an agent and code isolation](/docs/agents/run/agent-harnesses.md).

1. Configure the **Trigger** to specify when the automation should run.

    You can choose between **Manual** or a [recurring schedule](#set-a-recurring-schedule).

1. Optionally, expand **Advanced Settings** to choose customizations or [set an end date](#set-an-end-date).

1. Review your automation settings, and then select **Create**.

![Screenshot showing the automation creation form with the prompt, workspace, session configuration, and schedule controls.](../images/automations/automation-creation-form.png)

> [!CAUTION]
> An automation can read files, run commands, and make changes according to its agent's permissions. Review the [permission level](/docs/agents/run/approvals.md#permission-levels) before scheduling unattended work. Saving an automation doesn't bypass organization policies or guarantee that future runs won't need your approval.

{% /tab %}
{% tab label="Cloud" %}

`feature(cloud-automations)`

1. In the {% data variables.copilot.agents_window %} sidebar, select **Automations**.

1. Select the dropdown next to **Create with Agent**, and then select **Create Manually**. Alternatively, select one of the [starter templates](#start-from-a-template) to prepopulate the prompt and schedule fields.

1. Turn on **Run in the Cloud**.

1. Choose an eligible private GitHub.com repository in the workspace picker. You can use a local clone or select a repository without cloning it to your machine. Public repositories aren't supported.

1. Enter a descriptive **Name** and **Prompt**. Make the task, scope, expected output, and safety constraints explicit. For example, name the automation 'Daily repository summary' and use:

    ```prompt
    Summarize commits merged into the default branch in the last 24 hours.
    Group them by feature, fix, and maintenance work.
    Include commit references and flag changes that might need documentation.
    Return the summary in the session. Do not modify files, open pull requests,
    or change issues.
    ```

1. Select an available model.

1. In **Tools**, select **Configure allowed tools** to choose which tools the automation can use. No tools are selected by default. Grant only the tools the task needs. For the summary example, allow repository-reading tools and leave tools that change files, issues, or pull requests off.

1. Choose an **Owner**.

    * **Only me**: Only you can see and edit this automation definition, and its runs act as you.
    * **Repository**: The automation is owned by a private repository, and it runs as Copilot. Anyone with read access to the repository can see the automation definition. Anyone with write access to the repository can edit and run it.

    You can't change the owner after creation. The Automations view groups personal and repository-owned automations under **Your automations** and **Shared automations**.

1. Configure the **Trigger** to specify when the automation should run.

    You can choose between **Manual**, a [recurring schedule](#set-a-recurring-schedule), or responding to [repository events](#run-on-repository-events) (issues or pull requests).

1. Review your automation settings, and then select **Create**.

For the summary example, compare the cited commits with the repository history, confirm the summary covers the requested time window, and check that no files or issues changed. After this check, [set a recurring schedule](#set-a-recurring-schedule).

<!-- TODO: Capture the cloud automation form with Run in the Cloud, repository, model, tools, Owner, and Trigger controls. -->

The cloud service runs the prompt in the selected repository. It doesn't use your local working tree, uncommitted changes, or local development environment.

{% /tab %}
{% /tabs %}

## Create an automation from chat

Use the built-in `/automate` skill in the {% data variables.copilot.agents_window %} to turn a completed task or a new idea into a recurring automation. The agent helps draft a reusable prompt and configuration for you to review before saving.

Start in any of these ways:

* **Reuse a completed task:** Enter `/automate` in the same chat. The agent uses the relevant goal, inputs, scope, and expected result, rather than saving the entire conversation. Add instructions after `/automate` to adjust what should repeat.
* **Start from a new idea:** In a new chat, enter `/automate` followed by the task you want to repeat. If you enter `/automate` without context, the agent suggests examples and helps you define a task.
* **Start from the Automations view:** Select **Automations** in the sidebar, and then select **Create with Agent**. This opens a new-session page with `/automate` prefilled. Add your task description and send the prompt.

For example, start a new chat with:

```prompt
/automate Create a local automation for this workspace that runs daily
at 9:00 AM in my local time zone.
Summarize commits from the last 24 hours, grouped by feature, fix, and maintenance.
Return the summary in the session. Do not modify files.
Stop scheduled runs two weeks from now.
Save the automation disabled so I can review it before enabling scheduled runs.
```

1. Answer questions about missing task or schedule details. The agent uses relevant information from the conversation instead of asking you to repeat it.

1. Review the proposed name, exact prompt, [execution environment](#choose-where-an-automation-runs), workspace, schedule, time zone, and any [end date](#set-an-end-date). Check any proposed [permissions](/docs/agents/run/approvals.md#permission-levels) and constraints before proceeding.

1. Ask for changes, or say `Create it` to save the reviewed automation. Invoking `/automate` alone doesn't confirm creation. Normal tool approvals and organization policies still apply.

1. Open **Automations** to review the saved configuration, then [run and review the automation](#run-and-review-an-automation) before enabling recurring work.

For an explicit [one-time scheduling request](#ask-the-agent-to-schedule-a-follow-up), you don't need a separate `Create it` message. Normal tool approvals still apply.

You can also ask the agent to change or remove an existing automation's end date. Review the resolved date and time zone before confirming the change. End dates stop future scheduled runs, not a run already in progress.

You can also ask for an automation in ordinary chat without invoking `/automate`. For a custom cadence, specify a cron expression and the time zone:

```prompt
Create a local Agent Host automation for this workspace.
Run at 9:00 AM and 5:00 PM Monday through Friday using the cron expression
0 9,17 * * MON-FRI in my local time zone.
Summarize commits from the last 24 hours. Do not modify files.
Save the automation disabled so I can review it before enabling scheduled runs.
```

Cron schedules require a local Agent Host and aren't supported for cloud automations. Review the [cron schedule and syntax guidance](#use-a-cron-schedule) before enabling the automation.

## Start from a template

Automation templates provide a starting name, prompt, and schedule that you can review and adapt:

* **Built-in Templates** contains templates included with {% data variables.product.prodname_vscode_shortname %}.
* **Templates from Plugins** contains templates from enabled [Agent Plugins](/docs/agent-customization/agent-plugins.md#what-plugins-provide). Each template shows a **Plugin** badge and its source plugin.

The template sections start expanded when you have no saved automations and collapsed when you have saved automations. A blue marker on **Templates from Plugins** indicates that an enabled plugin contributed a new template. Expand the section to clear the marker.

Select a template to open it in the **New Automation** dialog. Review the prompt and schedule, and then choose the workspace, agent, model, permissions, and isolation. The **Enabled** checkbox is cleared by default. Select it only after you review the complete configuration, and then select **Create**.

Disabling a plugin removes its templates from the view. Automations that you already created from those templates and their run history remain available.

## Run and review an automation

Select **Run now** on the automation card. The automation starts an agent session, and its run appears under **History**.

Select a run in **History** to open its session. Review the response and any changes before relying on the task's output. If the session needs approval, review the request there. If a run fails, inspect its error and session before trying again.

Each run uses the selected agent and model, so account for recurring usage when choosing a schedule.

For a cloud automation, the automation card and its history update while a run is active and show whether the run is queued, running, completed, or failed. Select a run to open its session in the {% data variables.copilot.agents_window %}, review its output, and send a follow-up when available. A follow-up continues that run's conversation. It doesn't update the automation's saved prompt or future triggers.

Select **Refresh** to retrieve changes made on GitHub. On a run, use **Open on GitHub** to review or manage it there, or if the session isn't available in the editor yet. If a run reports **Needs input on GitHub**, open it on GitHub to respond.

## Set a recurring schedule

After checking the first run, select the automation's name to edit it. Choose a schedule from **Trigger**, keep **Enabled** selected, and select **Save**.

| Schedule | When it runs |
|---|---|
| **Manual** | Only when you select **Run now**. |
| **Hourly** (local only) | Every hour. |
| **Daily** | At the selected **Time** each day. |
| **Weekly** | At the selected **Time** on the selected **Day of week**. |
| **Cron** (local only) | A custom schedule defined by a five-field cron expression. |

Daily and weekly times are displayed in your local time zone. Cloud schedules are stored in UTC. Review the saved time when your local UTC offset changes, such as after a daylight saving time change.

Cloud automations support **Manual**, **Daily**, and **Weekly** triggers. For daily and weekly cloud schedules, select a time with minutes set to `00`, `15`, `30`, or `45`.

For local automations, keep these execution requirements in mind:

* Keep the machine that runs the automation awake and its agent available. Agent Host-backed schedules require a running Agent Host process. Other schedules require a running {% data variables.product.prodname_vscode_shortname %} window. Don't assume that local automations continue after you quit the application.
* After an interruption, a missed schedule can trigger a catch-up run. Don't rely on every missed occurrence being replayed.
* An automation runs one session at a time. Another scheduled occurrence doesn't start a parallel run of the same automation.

Cloud schedules run on GitHub rather than through your local scheduler. You can close the {% data variables.copilot.agents_window %} or turn off your computer without stopping the schedule.

### Keep an Agent Host server running (Experimental)

By default, a standalone or remote [Agent Host](/docs/agents/concepts/agent-host.md) server, such as a host started with `code agent host` or an SSH or dev tunnel host, shuts down about five minutes after the last client disconnects. Scheduled automations on that host don't run again until a client reconnects.

Enable `setting(chat.automations.runInBackground)` (off by default) to keep supported Agent Host servers running without a connected client while scheduled work remains:

* The server stays running while automations are enabled on the host and at least one enabled scheduled automation has a next occurrence before its end date, or an automation run is still in progress.

* Disabling or deleting the last scheduled automation, reaching an end date before the next occurrence, or turning off `setting(chat.automations.runInBackground)` lets the server resume normal idle shutdown. Turning off the setting doesn't delete or disable saved automations, and it doesn't stop connected schedules or manual runs.

* Keep the host computer awake and running. This setting keeps an existing Agent Host server alive. It doesn't wake a sleeping computer, restart a stopped host, or keep the desktop {% data variables.product.prodname_vscode_shortname %} app's local Agent Host running after you quit the application.

### Set an end date

Set an end date for temporary work, such as a daily release summary that should run for two weeks. End dates are supported for automations on local or [remote Agent Hosts](/docs/agents/run/remote-agent-sessions.md), but not GitHub cloud automations.

1. Create or edit an automation, and expand **Advanced Settings**.

1. Under **Disables after**, select **Days**, **Weeks**, or **Months**, and enter a positive whole number.

1. Review the estimated end date and time, and then select **Create** or **Save**.

The duration is converted to a fixed end date when you save, using your local calendar. Reopening the form or editing unrelated fields doesn't extend it. Changing the duration calculates a new end date from the time you save.

When the end date is reached, the automation disables future scheduled runs, including catch-up runs. It doesn't stop an active run or prevent you from selecting **Run now**.

To remove the end date, select **Never** under **Disables after** and save, or select **More Actions** > **Remove end date** on the automation card. Removing the end date doesn't re-enable a disabled automation.

To resume scheduled runs, set a future end date or remove it, and then enable the automation. If you enable an expired automation from its card, **Remove expiration and enable** removes the cutoff and resumes scheduling without an end date.

### Use a cron schedule

Use a cron schedule when a preset doesn't fit, such as running twice each weekday or on the first day of each month. Cron schedules are not supported for cloud automations.

1. Create or edit a local automation and select **Cron** in **Trigger**.

1. Enter the expression in the five fields, or paste a complete five-field expression.

1. Review the schedule explanation and time zone shown in the form. An incomplete or invalid expression keeps **Create** or **Save** unavailable.

1. Select **Create** or **Save**. Keep **Enabled** cleared until you have reviewed the automation and checked its first run.

<!-- TODO: Capture the Cron schedule editor with all five fields, the time zone, and the schedule explanation. -->

New cron schedules use your local time zone. When you edit an existing cron schedule, the form shows its saved time zone rather than replacing it.

After saving, the schedule remains **Cron**, even if its cadence matches a preset. To switch to a preset, select it explicitly in **Trigger**.

#### Cron expression syntax

Use exactly five fields, separated by spaces, in this order:

| Field | Accepted values |
|-------|-----------------|
| Minute | `0` through `59` |
| Hour | `0` through `23` |
| Day of month | `1` through `31` |
| Month | `1` through `12`, or `JAN` through `DEC` |
| Day of week | `0` through `7`, or `SUN` through `SAT`. Both `0` and `7` mean Sunday. |

Each field supports:

* `*` for every value.
* Comma-separated lists, such as `9,17`.
* Ascending ranges, such as `MON-FRI`.
* Positive steps on `*` or a range, such as `*/30` or `0-59/15`.

Steps from a single starting value, such as `5/15`, aren't supported. Don't include a seconds field or aliases such as `@daily`.

| Expression | When it runs |
|------------|--------------|
| `0 9,17 * * MON-FRI` | At 9:00 AM and 5:00 PM, Monday through Friday. |
| `0 9 1 * *` | At 9:00 AM on the first day of each month. |
| `*/30 * * * *` | At minutes `00` and `30` of every hour. |

When both the day of month and day of week are restricted, either can match. The month field still applies to both. For example, `0 9 1 * MON` runs at 9:00 AM on the first day of each month and on Mondays, not only when the first day is a Monday.

## Run on repository events

Instead of a schedule, a cloud automation can respond to events advertised by GitHub for your account and repository:

1. Create or edit a cloud automation and set **Trigger** to **Issue** or **Pull Request**, when available.

1. Choose the event or pull request events to respond to. For example, respond when an issue receives a label or a pull request review is submitted. Available events depend on GitHub's trigger catalog.

1. Expand **Advanced** to configure the filters available for the selected event. The fields, allowed values, and required fields depend on GitHub's trigger catalog.

    | Field | Use it to |
    |-------|-----------|
    | **Query** | Limit which issues or pull requests match. |
    | **Comment text** | Filter by text in the triggering comment. |
    | **Labels added** | Match labels added to an issue or pull request. |
    | **Assignees** | Filter by assignees associated with the event. |
    | **Changed paths** | Limit triggering to matching file paths in a pull request. |
    | **Review states** | Filter by pull request review states. |

1. Under **Trigger activity**, select **Include activity from users without write access to this repository** to let these users trigger runs. Clear it to restrict triggers to users with write access. Repository settings can keep this option cleared and unavailable, with **Disabled by your repository settings** shown. Review the [security considerations](#cloud-automation-security-and-usage) before including activity from users without write access.

1. Review the prompt and allowed tools for the selected event, then save the automation with **Enabled** selected.

<!-- TODO: Capture Issue and Pull Request trigger configuration with the Advanced filters and Include activity from users without write access to this repository option. -->

Test with a controlled event in a repository where you can safely inspect the outcome. Event-triggered automations don't show **Run now**. To test the prompt manually first, create a separate automation with a **Manual** trigger.

If an existing automation uses triggers or fields that the editor doesn't support, those trigger controls are read-only. Other supported changes preserve the triggers. Use **Open on GitHub** to manage the unsupported trigger configuration.

## Share an automation

Export a local automation as a `.automation.md` file to reuse it on another machine or share it with someone else. The file is readable Markdown with YAML frontmatter and contains only portable information:

* Name and prompt.
* Manual, hourly, daily, weekly, or cron schedule.
* An optional end date.
* File format version and portable identifier.

Exported cron schedules use `timeZone: local`, so the importing machine uses its own local time zone. A cron schedule whose configured time zone differs from your current local time zone can't be exported.

Files with an end date use [format version `2`](/docs/agents/reference/agent-plugin-reference.md#automation-template-format) and preserve the fixed cutoff, not a duration that restarts on import. [Review or change the end date](#set-an-end-date) before enabling an imported automation.

The file doesn't include the workspace, provider, model, permissions, enabled state, or run history. The person who imports the file chooses these options locally.

Cloud automations don't offer **Export**. Manage their definitions and triggers on GitHub rather than relying on an exported `.automation.md` file to reproduce them.

### Export an automation

1. On the automation card, select **More Actions** > **Export**.

1. Choose where to save the proposed `.automation.md` file.

You can open the exported file in an editor to review its prompt and schedule before you share it.

### Import an automation

1. Select **Import Automation** in the Automations view, and then choose a `.automation.md` file. You can also drag one `.automation.md` file anywhere over the view.

1. In the **New Automation** dialog, review the imported name, prompt, schedule, and any end date.

1. Choose the workspace, agent, model, permissions, and isolation for the automation.

1. The **Enabled** checkbox is cleared by default. Select it only after you review the complete configuration, and then select **Create**.

{% data variables.product.prodname_vscode_shortname %} rejects unsupported files instead of silently changing their schedule or importing execution permissions.

## Manage an automation

* **Edit**: select the automation's name, update its supported fields, and select **Save**. For time-limited work, [set or change an end date](#set-an-end-date). A cloud automation's repository and **Owner** can't change after creation. Create another automation to use a different repository or owner, and disable the original if it should no longer run.
* **Enable or disable future runs**: select **More Actions** > **Enable** or **Disable**. Disabling an automation doesn't stop a run already in progress.
* **Duplicate**: select **More Actions** > **Duplicate**, review the copy in the **New Automation** dialog, and select **Create**. Duplicate event-triggered cloud automations on GitHub to preserve their complete configuration.
* **Stop an active run**: select **Stop** for the run in **History** when available. This requests cancellation, not a rollback of completed actions.
* **Export** (local only): select **More Actions** > **Export**. For more information, see [Share an automation](#share-an-automation).
* **Open on GitHub** (cloud only): select **More Actions** > **Open on GitHub** to open the automation definition. Use this action on an individual run to open that run instead.
* **Delete**: select **More Actions** > **Delete** and confirm. This permanently deletes the automation and its run history.

For cloud automations, edit, enable, disable, and delete actions update the automation on GitHub. Disabling a cloud automation prevents future scheduled runs but doesn't stop a run in progress. Deleting it removes the cloud automation and its schedule from GitHub. Select **Refresh** after managing an automation on GitHub to update the Automations view.

> [!IMPORTANT]
> Turning off `setting(chat.automations.cloud.enabled)` or `setting(chat.automations.enabled)` hides cloud automation controls in {% data variables.product.prodname_vscode_shortname %}, but it doesn't stop schedules or event triggers that are already active on GitHub. Disable or delete those cloud automations before turning off the settings.

### Manage automations on a {% data variables.copilot.github_environment %} (Experimental)

You can create, run, edit, monitor, and delete automations on another computer shared as a [{% data variables.copilot.github_environment %}](/docs/agents/run/remote-agent-sessions.md#github-environments). The automations run on the host computer using the host's own credentials, workspaces, and tools.

To set up remote automation management:

1. On both the host computer and the client computer, verify that `setting(chat.automations.enabled)` is enabled and explicitly set `setting(chat.automations.githubEnvironments.enabled)` to `true`. On the host, an explicit `true` value is required. An experiment rollout alone doesn't opt the host in.

1. On the host computer, open the {% data variables.copilot.agents_window %}, [share the machine as a {% data variables.copilot.github_environment %}](/docs/agents/run/remote-agent-sessions.md#make-a-host-available-for-remote-access), and verify that Automations are turned on in the host's **Host Settings**.

1. On the client computer, sign in with the same {% data variables.product.prodname_github %} account and [connect to the host](/docs/agents/run/remote-agent-sessions.md#github-environments).

1. Add or open a session in the target host folder from the sessions view. The host only grants remote automation access to folders already shared with the client.

After connecting, the host's automations and run history appear in **Automations** on the client. Select a host folder as the workspace when creating or duplicating an automation to run it on that host. To keep a standalone host server running for scheduled automations without a connected client, see [Keep an Agent Host server running (Experimental)](#keep-an-agent-host-server-running-experimental).

Keep these requirements and limits in mind:

* **Granted folders only:** Workspace-less (**Chat**) automations and file attachments outside the host's granted folders aren't supported over {% data variables.copilot.github_environments %}. Before each scheduled run of a remotely created or edited automation, the host rechecks folder access and records the run as failed if the folder grant was removed.
* **New sessions only:** Host automations configured to continue a previous session can't be run or edited over a {% data variables.copilot.github_environment %} connection. Their run history and **Delete** action remain available.
* **Connection and client opt-out:** While the host is disconnected or `setting(chat.automations.githubEnvironments.enabled)` is off on the client, the host's automations and history are hidden. They reappear automatically when you reconnect or turn the setting back on.
* **Host opt-out:** Turning off `setting(chat.automations.githubEnvironments.enabled)` on the host blocks future remote management and **Run now** requests, but it doesn't stop schedules already saved on the host. Disable or delete those automations on the host to stop scheduled runs.
* **CLI-shared hosts:** Computers shared with `code agent host --github-environment` don't yet have a UI to opt in to host Automations.

## Send a request later

`feature(agents-window-send-later)`

Use **Send Later** in the {% data variables.copilot.agents_window %} to start a new task or send a follow-up to an existing conversation at a future time. For tasks that repeat, [create an automation](#create-an-automation) instead.

Enable `setting(sessions.sendLater.enabled)`, which is off by default, and keep `setting(chat.automations.enabled)` enabled. Send Later currently only works on the local machine and not for remote agent sessions.

1. Compose a request in **New Session** or an existing conversation. For a new session, choose its workspace, agent, model, and other session options.

1. Open the **Send** dropdown and select **Send Later**.

1. Choose a preset, such as **In 5 Minutes** or **Tomorrow Morning** (9 AM the next day). Each preset shows its exact local send time.

    For a custom time, select **Choose Date and Time**, choose a future date and time, and select **Schedule**. The time dropdown uses 15-minute steps. Select **Exact Time** to choose a precise minute. Review the date, time, and time zone before scheduling.

<!-- TODO: Capture the Send Later calendar and an existing conversation's scheduled-message area. -->

A scheduled new-session request appears under **Drafts**. Use **Preview** to check its prompt, time, workspace, and model. A scheduled follow-up appears inside its original conversation, including a nested chat, rather than as a new sidebar draft.

At the scheduled time, a follow-up uses that conversation's current configuration. If the conversation is busy, the request joins its queue without interrupting or steering the active turn.

> [!NOTE]
> Keep your computer awake and the Agent Host running for on-time delivery. Scheduling doesn't wake a sleeping computer or start a stopped host. Pending requests survive window reloads, and a missed send catches up once when the host becomes available.

### Change or cancel a scheduled request

To update or manage a scheduled request, right-click a scheduled chat request and select an action.

| Action | Effect |
|---|---|
| **Reschedule** | Change the send time without changing the destination. |
| **Send Now** | Send immediately, or queue the request if its conversation is busy. It doesn't send again at the original time. |
| **Edit** | For an existing-chat request, change its text and send time, then select **Save**. |
| **Cancel Schedule** | Cancel delivery and retain the request content. For a new session, cancellation keeps an ordinary draft if saved drafts are enabled, or restores the content to the composer otherwise. |
| **Edit as Draft** | For a new-session request, cancel the schedule and reopen its content in the composer. |

Recovery doesn't overwrite other unsent input. If cancellation reports an uncertain outcome, check **Automations** before sending the request again.

Turning off `setting(sessions.sendLater.enabled)` doesn't cancel accepted schedules. Manage those requests in **Automations**.

> [!TIP]
> To view the list of scheduled requests, select the **Scheduled Only** filter option in the sessions list.

### Ask the agent to schedule a follow-up

You can ask the agent to schedule a text-only request in the same conversation:

```prompt
In 30 minutes, remind me in this chat to review the test results.
```

An explicit one-time request doesn't require a separate `Create it` message. Review the scheduling tool approval if prompted. Scheduling doesn't approve future tool actions.

The request targets the exact calling conversation unless you explicitly ask for a new session. You can also ask the agent to reschedule, cancel, or send a pending request now. Use the chat UI for requests with attachments.

## Cloud automation security and usage

Cloud automations perform unattended work with the tools you allow. Grant only the tools the task needs, use narrowly scoped prompts and event filters, and review a manual run before enabling recurring work. Don't assume that local approval or sandbox settings apply to GitHub's execution environment.

An **Only me** automation is private, but its run sessions and logs can be visible to people with repository access. Don't put secrets in prompts. Use the repository's supported secret configuration and review [GitHub automation security and safety](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations#security-and-safety).

Scheduled runs, event-triggered runs, and follow-ups can consume service usage. Check [GitHub automation billing](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-automations#billing) and your organization's policies before enabling frequent triggers.

## Troubleshoot cloud automations

| Symptom | What to check |
|---------|---------------|
| Cloud automation creation is unavailable | Check both automation settings, your GitHub.com account, repository write access, and service or organization eligibility. Turning on a setting doesn't grant access. |
| A repository isn't offered | Use an eligible private GitHub.com repository. Public repositories and non-Git folders aren't cloud automation targets. |
| A saved automation is missing | Check the signed-in account and selected repository. The view discovers automations in known repositories, not every repository in your account. Select the repository and then **Refresh**. |
| **Run now** isn't available | Cloud automations must be enabled. Event-triggered automations run from matching events instead of **Run now**. |
| A trigger or tool catalog doesn't load | Retry loading it and inspect the reported error. Don't replace saved tools or triggers with an empty selection to work around a load failure. |
| A run needs input or its session won't open | Use **Open on GitHub**. If the session isn't available yet, refresh and try opening it again. |
| Work continues after turning off an editor setting | Disable or delete the automation on GitHub. Hiding editor controls doesn't stop remote triggers or cancel an active run. |

## Cloud automation limitations

Cloud automation support in {% data variables.product.prodname_vscode_shortname %} currently has these limitations:

* Available repositories, event types, filters, models, and tools depend on GitHub service support and your account's permissions.
* A cloud automation uses the cloud model and tool configuration. It doesn't accept local mode or approval settings, custom agents, or local MCP configuration.
* Cloud automations don't support end dates. Disable or delete the automation when scheduled or event-triggered work should stop.
* Unsupported trigger configuration must be managed on GitHub. It isn't replaced when you edit other supported fields.

## Next steps

* [Manage agent sessions](/docs/agents/run/sessions/manage-sessions.md)
* [Discover and manage Agent Plugins](/docs/agent-customization/agent-plugins.md)
* [Review AI-generated code edits](/docs/agents/run/review-code-edits.md)
