---
ContentId: 4e7a2c91-b8d3-4f6e-a1c5-9d0e3f7b2a84
DateApproved: 12/15/2026
MetaDescription: Monitor {% data variables.product.prodname_copilot %} agents in {% data variables.product.prodname_vscode_shortname %} with OpenTelemetry traces, metrics, events, and identity controls.
Keywords:
- monitoring
- telemetry
- OpenTelemetry
- OTel
- traces
- metrics
- agents
- enterprise
- managed settings
---

# Monitor agent usage with OpenTelemetry

Enable and configure [OpenTelemetry](https://opentelemetry.io/) (OTel) monitoring to export traces, metrics, and events for agent interactions in {% data variables.product.prodname_vscode_shortname %}. OTel export gives you visibility into agent runs, LLM calls, tool executions, and token usage. All signal names and attributes follow the [OTel GenAI Semantic Conventions](https://github.com/open-telemetry/semantic-conventions/blob/main/docs/gen-ai/), so the data works with any OTLP-compatible backend.

[Agent Host](/docs/agents/concepts/agent-host.md) sessions use the experimental `chat.agentHost.otel.*` user settings, while Local harness `feature(local-harness)` and extension-hosted sessions use `github.copilot.chat.otel.*`. Standard OTel environment variables and [enterprise-managed settings](#manage-otel-configuration-for-your-organization) work across both.

> [!TIP]
> For an interactive view of prompt cache metrics without setting up an OTel backend, use the [Cache Explorer](/docs/agents/agent-troubleshooting/cache-explorer.md) to inspect cache hit rates directly in {% data variables.product.prodname_vscode_shortname %}.

## Enable OTel monitoring

OTel monitoring is off by default and activates when any of the following conditions is true:

* `setting(chat.agentHost.otel.enabled)` or `setting(chat.agentHost.otel.dbSpanExporter.enabled)` is `true` (experimental, for [Agent Host](/docs/agents/concepts/agent-host.md) sessions)
* `setting(github.copilot.chat.otel.enabled)` or `setting(github.copilot.chat.otel.dbSpanExporter.enabled)` is `true` (for Local harness `feature(local-harness)` and extension-hosted sessions)
* `COPILOT_OTEL_ENABLED=true` or `OTEL_EXPORTER_OTLP_ENDPOINT` is set in the environment
* Your organization enables OTel through [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#manage-otel-configuration-for-your-organization)

### {% data variables.product.prodname_vscode_shortname %} settings

Open **Settings** (`kb(workbench.action.openSettings)`) and configure the settings for your session runtime.

{% tabs id="otel-runtime" %}

{% tab label="Agent Host (Experimental)" %}

Search for `agentHost otel` to configure the experimental `chat.agentHost.otel.*` settings for [Agent Host](/docs/agents/concepts/agent-host.md) sessions. These settings are configurable in user settings only.

| Setting | Type | Default | Description |
|---|---|---|---|
| `setting(chat.agentHost.otel.enabled)` | boolean | `false` | Enable OTel emission from the Agent Host |
| `setting(chat.agentHost.otel.exporterType)` | string | `"otlp-http"` | `otlp-http`, `otlp-grpc`, `console`, or `file`. `otlp-grpc` is downgraded to `otlp-http` in the CLI runtime. |
| `setting(chat.agentHost.otel.otlpEndpoint)` | string | `""` | OTLP collector endpoint URL when `exporterType` is `otlp-http` or `otlp-grpc` |
| `setting(chat.agentHost.otel.captureContent)` | boolean | `false` | Capture full prompt and response content in OTel span attributes. See [Agent Host content capture](#agent-host-content-capture). |
| `setting(chat.agentHost.otel.outfile)` | string | `""` | File path for JSON-lines output when `exporterType` is `file` |
| `setting(chat.agentHost.otel.dbSpanExporter.enabled)` | boolean | `false` | Persist OTel spans to a local SQLite database for the **Chat: Export Agent Host Traces Database** command. Implicitly enables OTel and works alongside an external OTLP/HTTP JSON endpoint. |

When `setting(chat.agentHost.otel.dbSpanExporter.enabled)` is `true`, run **Chat: Export Agent Host Traces Database** (`workbench.action.chat.agentHost.otel.exportAgentTracesDB`) from the Command Palette to export the local SQLite database for offline inspection or sharing.

{% /tab %}

{% tab label="Local harness (Deprecated)" %}

Search for `copilot otel` to configure OTel for Local harness `feature(local-harness)` and extension-hosted sessions.

| Setting | Type | Default | Description |
|---|---|---|---|
| `setting(github.copilot.chat.otel.enabled)` | boolean | `false` | Enable OTel emission |
| `setting(github.copilot.chat.otel.exporterType)` | string | `"otlp-http"` | `otlp-http`, `otlp-grpc`, `console`, or `file` |
| `setting(github.copilot.chat.otel.otlpEndpoint)` | string | `"http://localhost:4318"` | OTLP collector endpoint |
| `setting(github.copilot.chat.otel.captureContent)` | boolean | `false` | Capture full prompt and response content for Local harness `feature(local-harness)` and extension-hosted sessions |
| `setting(github.copilot.chat.otel.captureIdentity)` | boolean or null | `null` | Capture the authenticated account name, operating system username, and machine hostname for Local harness `feature(local-harness)` sessions. `null` leaves identity capture off by default. |
| `setting(github.copilot.chat.otel.maxAttributeSizeChars)` | integer | `0` | Maximum characters per content attribute (prompts, tool args, tool results). `0` disables truncation. Set a positive value to match your backend's per-attribute size limit. |
| `setting(github.copilot.chat.otel.outfile)` | string | `""` | File path for JSON-lines output |
| `setting(github.copilot.chat.otel.dbSpanExporter.enabled)` | boolean | `false` | Persist OTel spans to a local SQLite database for the **Chat: Export Agent Traces DB** command. Implicitly enables OTel. |

When `setting(github.copilot.chat.otel.dbSpanExporter.enabled)` is `true`, run **Chat: Export Agent Traces DB** (`github.copilot.chat.otel.exportAgentTracesDB`) from the Command Palette to export the local SQLite span database to a `.db` file.

{% /tab %}

{% /tabs %}

### Environment variables

Environment variables take precedence over user settings. When your organization mandates OTel configuration through [{% data variables.product.prodname_copilot_short %} managed settings](#manage-otel-configuration-for-your-organization), those managed values override user settings and inherited Agent Host environment variables. In the {% data variables.copilot.copilot_chat_short %} extension, OTel environment variables can still override managed values.

| Variable | Default | Description |
|---|---|---|
| `COPILOT_OTEL_ENABLED` | `false` | Enable OTel. Also enabled when `OTEL_EXPORTER_OTLP_ENDPOINT` is set. |
| `COPILOT_OTEL_ENDPOINT` | | OTLP endpoint URL (takes precedence over `OTEL_EXPORTER_OTLP_ENDPOINT`) |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | | Standard OTel OTLP endpoint URL |
| `OTEL_EXPORTER_OTLP_PROTOCOL` | `http/protobuf` | OTLP protocol. Only `grpc` changes behavior. |
| `COPILOT_OTEL_PROTOCOL` | | Override OTLP protocol (`grpc` or `http`). Takes precedence over `OTEL_EXPORTER_OTLP_PROTOCOL`. |
| `OTEL_SERVICE_NAME` | `copilot-chat` | Service name in resource attributes |
| `OTEL_RESOURCE_ATTRIBUTES` | | Extra resource attributes (`key1=val1,key2=val2`) |
| `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT` | `false` | Capture prompt and response content for [Agent Host content capture](#agent-host-content-capture) |
| `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` | `NO_CONTENT` | Capture mode for direct {% data variables.product.prodname_copilot_short %} runtime sessions. See [Agent Host content capture](#agent-host-content-capture). |
| `COPILOT_OTEL_CAPTURE_CONTENT` | `false` | Capture full prompt and response content for Local harness `feature(local-harness)` and extension-hosted sessions |
| `COPILOT_OTEL_CAPTURE_IDENTITY` | `false` | Capture developer and machine identity for Agent Host and Local harness `feature(local-harness)` sessions when no managed identity policy is configured. See [Identity capture](#identity-capture). |
| `COPILOT_OTEL_MAX_ATTRIBUTE_SIZE_CHARS` | `0` | Override the max character size for content attributes. `0` disables truncation. Takes precedence over the `maxAttributeSizeChars` setting. |
| `COPILOT_OTEL_LOG_LEVEL` | `info` | Minimum log level: `trace`, `debug`, `info`, `warn`, or `error`. |
| `COPILOT_OTEL_FILE_EXPORTER_PATH` | | Write all signals to this file as JSON lines. |
| `COPILOT_OTEL_HTTP_INSTRUMENTATION` | `false` | Enable HTTP-level OTel instrumentation. |
| `OTEL_EXPORTER_OTLP_HEADERS` | | Static HTTP headers for the collector. For managed Agent Host sessions, see [dynamic headers](#configure-dynamic-headers). |

### Alternative exporters

The default exporter is `otlp-http`. Switch to `otlp-grpc`, `console`, `file`, or local SQLite persistence to fit your backend or debugging workflow. The examples below use the experimental `chat.agentHost.otel.*` user settings; for Local harness `feature(local-harness)` sessions, replace `chat.agentHost.otel.` with `github.copilot.chat.otel.`.

{% tabs id="otel-exporter" %}

{% tab label="OTLP/gRPC" %}

Export spans to a gRPC OTLP receiver (for example, port `4317`):

```json
{
  "chat.agentHost.otel.enabled": true,
  "chat.agentHost.otel.exporterType": "otlp-grpc",
  "chat.agentHost.otel.otlpEndpoint": "http://localhost:4317"
}
```

> [!NOTE]
> The {% data variables.copilot.copilot_cli_short %} runtime only supports `otlp-http` and downgrades `otlp-grpc` to `otlp-http` transparently.

{% /tab %}

{% tab label="Console" %}

Write signals to the console output for quick local debugging:

```json
{
  "chat.agentHost.otel.enabled": true,
  "chat.agentHost.otel.exporterType": "console"
}
```

{% /tab %}

{% tab label="File (JSONL)" %}

Write signals as JSON lines for offline analysis or CI workflows:

```json
{
  "chat.agentHost.otel.enabled": true,
  "chat.agentHost.otel.exporterType": "file",
  "chat.agentHost.otel.outfile": "/tmp/copilot-otel.jsonl"
}
```

For organization-managed file output from {% data variables.product.prodname_copilot_short %} Agent Host sessions, see [Export managed telemetry to a file](#export-managed-telemetry-to-a-file).

{% /tab %}

{% tab label="Local SQLite database" %}

Persist spans to a local SQLite database without running an external collector:

```json
{
  "chat.agentHost.otel.dbSpanExporter.enabled": true
}
```

Enabling `dbSpanExporter.enabled` implicitly enables OTel. Export the database from the Command Palette with **Chat: Export Agent Host Traces Database** (`workbench.action.chat.agentHost.otel.exportAgentTracesDB`), or **Chat: Export Agent Traces DB** (`github.copilot.chat.otel.exportAgentTracesDB`) for Local harness `feature(local-harness)` sessions.

{% /tab %}

{% /tabs %}

For static HTTP headers, set `OTEL_EXPORTER_OTLP_HEADERS`. Administrators can also configure managed static headers and, for {% data variables.product.prodname_copilot_short %} Agent Host sessions, [dynamic headers](#configure-dynamic-headers).

## Use with observability backends

{% data variables.product.prodname_vscode_shortname %}'s OTel output works with any backend that supports the OTLP protocol. Point `setting(chat.agentHost.otel.otlpEndpoint)` (or `OTEL_EXPORTER_OTLP_ENDPOINT`) at your backend's OTLP ingestion URL, and set `exporterType` to match the backend's protocol (`otlp-http` or `otlp-grpc`).

The JSON examples below use the experimental `chat.agentHost.otel.*` user settings for [Agent Host](/docs/agents/concepts/agent-host.md) sessions. For Local harness `feature(local-harness)` sessions, replace `chat.agentHost.otel.` with `github.copilot.chat.otel.`. You can also set `OTEL_EXPORTER_OTLP_ENDPOINT` in your environment to configure both.

{% tabs id="otel-backend" %}

{% tab label="Aspire Dashboard" %}

The [Aspire Dashboard](https://aspire.dev/dashboard/standalone/) is the fastest way to inspect traces locally. It runs as a single app with a built-in OTLP endpoint and trace viewer, and requires no cloud account.

1. Start the dashboard with the [Aspire CLI](https://aspire.dev/get-started/install-cli/):

    ```bash
    aspire dashboard run
    ```

    Or run the standalone dashboard from its Docker container image:

    ```bash
    docker run --rm -d -p 18888:18888 -p 4318:18890 --name aspire-dashboard \
      mcr.microsoft.com/dotnet/aspire-dashboard:latest
    ```

1. Add the following settings to your user `settings.json` (enable `captureContent` only if you want prompt and response text in your local traces):

    ```json
    {
      "chat.agentHost.otel.enabled": true,
      "chat.agentHost.otel.otlpEndpoint": "http://localhost:4318",
      "chat.agentHost.otel.captureContent": true
    }
    ```

1. Open `http://localhost:18888` and go to **Traces** to view your agent interaction spans.

![Screenshot showing agent interaction traces in the Aspire Dashboard with spans for invoke_agent, chat, and execute_tool.](../images/monitoring-agents/trace-aspire-dashboard.png)

{% /tab %}

{% tab label="Jaeger" %}

[Jaeger](https://www.jaegertracing.io/) is an open-source distributed tracing platform that accepts OTLP directly.

1. Start Jaeger with Docker:

    ```bash
    docker run -d --name jaeger -p 16686:16686 -p 4318:4318 jaegertracing/jaeger:latest
    ```

1. Add the following settings to your user `settings.json`:

    ```json
    {
      "chat.agentHost.otel.enabled": true,
      "chat.agentHost.otel.otlpEndpoint": "http://localhost:4318"
    }
    ```

1. Open `http://localhost:16686`, select service `github-copilot` or `copilot-chat`, and select **Find Traces**.

{% /tab %}

{% tab label="Azure Application Insights" %}

Forward agent telemetry to Azure Application Insights using an [OTel Collector](https://opentelemetry.io/docs/collector/) with the [Azure Monitor exporter](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/azuremonitorexporter).

1. Run an OTel Collector configured to export to your Application Insights connection string.
1. Set `setting(chat.agentHost.otel.enabled)` to `true` and point `setting(chat.agentHost.otel.otlpEndpoint)` at the collector's OTLP endpoint.

For an end-to-end setup with a ready-made dashboard, see [Monitor AI coding agents with Grafana](https://learn.microsoft.com/azure/managed-grafana/grafana-opentelemetry-app-insights#github-copilot). The guide walks through running the OTel Collector, pointing {% data variables.product.prodname_vscode_shortname %} at it, and importing a prebuilt [Azure Managed Grafana](https://learn.microsoft.com/azure/managed-grafana/) dashboard that visualizes {% data variables.product.prodname_copilot_short %} operations, input and output tokens, chat sessions, tool calls, and per-model response time and TTFT.

{% /tab %}

{% tab label="Langfuse" %}

[Langfuse](https://langfuse.com/) is an open-source LLM observability platform with native OTLP ingestion and support for OTel GenAI Semantic Conventions.

1. Add the following settings to your user `settings.json` (enable `captureContent` only if you want prompt and response text sent to Langfuse):

    ```json
    {
      "chat.agentHost.otel.enabled": true,
      "chat.agentHost.otel.otlpEndpoint": "http://localhost:3000/api/public/otel",
      "chat.agentHost.otel.captureContent": true
    }
    ```

1. Set the authentication header with the `OTEL_EXPORTER_OTLP_HEADERS` environment variable. See the [Langfuse OTel docs](https://langfuse.com/docs/opentelemetry/introduction) for header details.

{% /tab %}

{% tab label="cetra" %}

[cetra](https://cetra.sh/) is an open-source LLM observability and evaluation platform that runs as a single binary and stores OTLP traces. It does not store OTLP logs or metrics.

1. Add the following settings to your user `settings.json`, replacing `<cetra-endpoint>` with the HTTPS endpoint for your cetra Cloud region (for example, `https://eu1.cetra.sh`) or self-hosted server:

    ```json
    {
      "chat.agentHost.otel.enabled": true,
      "chat.agentHost.otel.exporterType": "otlp-http",
      "chat.agentHost.otel.otlpEndpoint": "https://<cetra-endpoint>"
    }
    ```

    Enable `captureContent` only if you want to send prompt and tool content to cetra.

1. Set the `OTEL_EXPORTER_OTLP_HEADERS` environment variable to `Authorization=Bearer <cetra-api-key>`, using a cetra API key with the `ingest` scope. Use a literal space after `Bearer`, not `%20`, because the exporter does not percent-decode header values.

> [!NOTE]
> The `cetra agents setup copilot` CLI command prints `%20` in the header value, enables content capture by default, and is not supported on Windows. For {% data variables.product.prodname_vscode_shortname %}, replace `%20` with a space, pass `--no-content` to omit prompt and tool text, or configure the settings and environment variable manually. See the [cetra Copilot docs](https://cetra.sh/docs/integrations/copilot/) for details.

{% /tab %}

{% /tabs %}

### Other backends

Any OTLP-compatible backend works, including [Grafana Tempo](https://grafana.com/oss/tempo/), [Honeycomb](https://www.honeycomb.io/), and [Datadog](https://www.datadoghq.com/). Refer to each backend's documentation for OTLP ingestion URLs and authentication headers.

## Security and privacy

OTel monitoring is off by default. You or your organization must configure monitoring before data is exported. For managed deployments, your organization controls what is collected and where it goes.

| Aspect | Detail |
|---|---|
| **Off by default** | No OTel data is exported unless you or your organization enables monitoring. |
| **No content by default** | Prompts, responses, and tool arguments require explicit opt-in with content capture settings or environment variables. |
| **No PII in default attributes** | Session IDs, model names, and token counts are not personally identifiable. |
| **Configured destinations** | Data goes to the collector endpoint or file configured by you or your organization. |

### Identity capture

Identity capture is off by default and is independent of [content capture](#content-capture). Enabling identity capture does not enable OTel export.

When enabled, identity capture attributes agent activity to a developer and machine:

* **[Agent Host](/docs/agents/concepts/agent-host.md) sessions:** Host telemetry includes the operating system username (`process.user.name`) and machine hostname (`host.name`) as resource attributes, and preserves provider-supplied identity attributes such as the authenticated account name (`user.name`) on runtime spans when emitted by the bundled runtime. Explicit resource attributes override detected OS and host values.

* **Local harness `feature(local-harness)` sessions:** Telemetry includes `user.name` on agent invocation spans (including subagent and inline chat spans), plus `process.user.name` and `host.name` as resource attributes.

Configure identity capture using the highest-precedence control available for your deployment:

* **Enterprise-managed settings and device policies:** Set `telemetry.capture.identity` in [{% data variables.product.prodname_copilot_short %} enterprise-managed settings](#manage-otel-configuration-for-your-organization) or configure the `CopilotOtelCaptureIdentity` device policy. Explicit managed `true` or `false` values apply to both Agent Host and Local harness sessions and override `COPILOT_OTEL_CAPTURE_IDENTITY` and user settings.

* **Environment variable:** Set `COPILOT_OTEL_CAPTURE_IDENTITY=true` for Agent Host and Local harness sessions when no managed identity policy is configured.

* **User setting (Local harness only):** Set `setting(github.copilot.chat.otel.captureIdentity)` to `true`.

When identity capture is off, {% data variables.product.prodname_vscode_shortname %} removes `user.name`, `process.user.name`, and `host.name` from host and extension telemetry, even when they are set explicitly in `OTEL_RESOURCE_ATTRIBUTES`. Pseudonymous identifiers such as `enduser.pseudo.id` remain unchanged.

Managed policy changes automatically restart the local Agent Host. Environment changes and remote or standalone Agent Hosts require a manual restart. {% data variables.product.prodname_vscode_shortname %}'s host-side control governs host-owned telemetry and does not govern a runtime's direct exports.

> [!CAUTION]
> Identity attributes can identify a developer and their machine. Enable identity capture only when your organization has an appropriate purpose, access controls, and retention policy for this data.

### Content capture

By default, no prompt content, responses, or tool arguments are captured. Only metadata like model names, token counts, and durations are included.

> [!CAUTION]
> Content capture can include sensitive information such as code, file contents, and user prompts. Only enable this in trusted environments.

For Local harness `feature(local-harness)` and extension-hosted sessions, enable `setting(github.copilot.chat.otel.captureContent)` or set `COPILOT_OTEL_CAPTURE_CONTENT=true`.

#### Agent Host content capture

For sessions that run in a {% data variables.product.prodname_vscode_shortname %}-managed [Agent Host](/docs/agents/concepts/agent-host.md), content capture uses `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT` or the experimental `setting(chat.agentHost.otel.captureContent)` user setting (default `false`), in this order of precedence:

* **Enterprise managed settings:** Managed `telemetry.captureContent` or `telemetry.lockCaptureContent` overrides both inherited environment variables and user settings.
* **Inherited environment:** If `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT` is set in the environment that {% data variables.product.prodname_vscode_shortname %} inherits, it overrides `setting(chat.agentHost.otel.captureContent)`.
* **User setting:** When `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT` is absent from the inherited environment, {% data variables.product.prodname_vscode_shortname %} sets it to `true` or `false` based on `setting(chat.agentHost.otel.captureContent)`.

When OTel export is enabled for {% data variables.product.prodname_copilot_short %} sessions in a {% data variables.product.prodname_vscode_shortname %}-managed Agent Host, the {% data variables.product.prodname_copilot_short %} SDK maps that resolved boolean to `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` (`SPAN_ONLY` when enabled, `NO_CONTENT` when disabled). This overrides any `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` value inherited from the shell.

When the {% data variables.product.prodname_copilot_short %} runtime reads `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` directly without a boolean override from {% data variables.product.prodname_vscode_shortname %} (such as in {% data variables.copilot.copilot_cli_short %} terminal sessions or a standalone Agent Host where `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT` is unset), it accepts the four capture modes from the [OpenTelemetry GenAI semantic conventions](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md#recording-content-on-attributes):

| Value | Where content is captured |
|---|---|
| `NO_CONTENT` | Neither spans nor events (default) |
| `SPAN_ONLY` | Spans only |
| `EVENT_ONLY` | Events only |
| `SPAN_AND_EVENT` | Spans and events |

In those sessions, `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` takes precedence over the legacy boolean `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT`. When `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` is unset, setting `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=true` enables content capture.

Because `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` only accepts the four enum values above, setting it to `true` is invalid and disables content capture even when the legacy boolean is set to `true`:

```text
OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT=true
OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=true
```

Unset `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT` to use the legacy boolean, or set it to a supported capture mode.

## Manage OTel configuration for your organization

Enterprises can mandate OTel export configuration centrally through {% data variables.product.prodname_copilot_short %} enterprise-managed settings, without each developer setting `OTEL_*` environment variables. Managed telemetry configuration applies to both the Agent Host process and the {% data variables.copilot.copilot_chat_short %} extension. In addition to collector export, {% data variables.product.prodname_copilot_short %} Agent Host sessions support a managed file destination.

For delivery methods, configuration fields, client support, and precedence, see [`telemetry` in the enterprise-managed settings reference](https://docs.github.com/en/copilot/reference/enterprise-administrators/enterprise-managed-settings#telemetry). For the behavior specific to {% data variables.product.prodname_vscode_shortname %}, see [Configure managed OpenTelemetry](/docs/enterprise/manage-ai-settings.md#configure-managed-opentelemetry).

For Local harness sessions `feature(local-harness)`, {% data variables.product.prodname_vscode_shortname %} automatically tries once per editor session to restart the extension hosts when a managed OTel configuration that enables export arrives after {% data variables.copilot.copilot_chat_short %} starts. The restart can interrupt other extensions. If the automatic restart can't complete, or for later policy changes, select **Reload Window** when prompted.

> [!NOTE]
> When a managed telemetry value is configured, it overrides user settings. Managed identity capture also overrides `COPILOT_OTEL_CAPTURE_IDENTITY`, and managed resource attributes override `OTEL_RESOURCE_ATTRIBUTES`. Remove other conflicting OTel environment variables from managed devices to ensure that the enterprise configuration takes effect in the {% data variables.copilot.copilot_chat_short %} extension.

### Export managed telemetry to a file

Starting with {% data variables.product.prodname_vscode_shortname %} 1.143, administrators can set `telemetry.filePath` to save {% data variables.product.prodname_copilot_short %} Agent Host telemetry as JSON Lines (JSONL), without running an OTLP collector or requiring developers to opt in through personal OTel settings. This managed destination is separate from the user-configured [file exporter](#alternative-exporters).

For a local Agent Host, add the following telemetry block to the device-wide `managed-settings.json` file, not your editor settings JSON:

| Platform | Managed settings file |
|---|---|
| macOS | `/Library/Application Support/GitHubCopilot/managed-settings.json` |
| Linux | `/etc/github-copilot/managed-settings.json` |
| Windows | `%ProgramFiles%\GitHubCopilot\managed-settings.json` |

```json
{
    "telemetry": {
        "filePath": "~/copilot-telemetry/copilot-otel.jsonl",
        "captureContent": false,
        "capture": {
            "identity": false
        }
    }
}
```

Choose an absolute or home-relative output path that the Agent Host can write to. Paths refer to the machine that exports the telemetry. The `~/` prefix expands to that machine's user home directory. Environment-variable references such as `$HOME` or `%USERPROFILE%` in `filePath` are not expanded and are rejected.

Setting `filePath` enables Agent Host OTel export without `enabled: true`. An explicit managed `telemetry.enabled: false` takes precedence and turns off export.

After {% data variables.product.prodname_vscode_shortname %} resolves a managed telemetry change, it restarts the local Agent Host automatically. Start a new {% data variables.product.prodname_copilot_short %} Agent Host session and send a prompt, then check the destination file for spans such as `invoke_agent` and `vscode.agent_host.session`.

The exporter creates missing parent directories and appends one span per line. If it cannot resolve the path or write to the file, the Agent Host logs an error without blocking chat. It does not fall back to a collector. Apply your organization's access and retention controls to the exported files.

> [!IMPORTANT]
> A managed `filePath` takes precedence over collector configuration. While it is configured, Agent Host telemetry goes to the file instead of the collector, and [dynamic headers](#configure-dynamic-headers) do not apply. Include the file configuration in the [highest-precedence managed telemetry block](/docs/enterprise/manage-ai-settings.md#configure-managed-opentelemetry).

To remove the managed file destination, remove `telemetry.filePath` from the effective managed configuration. After the change is applied, another configured collector or personal Agent Host exporter can become effective again. Removing `filePath` stops all export only when no other exporter is configured. To turn off Agent Host OTel export through managed settings, set `telemetry.enabled` to `false`.

### Configure dynamic headers

Starting with {% data variables.product.prodname_vscode_shortname %} 1.143, administrators can configure `telemetry.headersProvider` for {% data variables.product.prodname_copilot_short %} Agent Host sessions to generate and refresh HTTP headers for OTLP export. The Agent Host runs a helper executable to obtain header values, so developers don't need to update them manually. Use these headers to supply collector-specific metadata, route telemetry, or authenticate with the collector.

Configure the provider through {% data variables.product.prodname_copilot_short %} enterprise-managed settings, not your editor settings JSON. For example, deploy the following telemetry block in `managed-settings.json`:

```json
{
    "telemetry": {
        "enabled": true,
        "endpoint": "https://<collector-host>:4318",
        "protocol": "http/protobuf",
        "captureContent": false,
        "capture": {
            "identity": false
        },
        "headers": {
            "x-organization": "<organization-id>"
        },
        "headersProvider": {
            "path": "<absolute-path-to-header-helper>",
            "args": [],
            "refreshIntervalMs": 1740000
        }
    }
}
```

Replace the endpoint, organization ID, and helper path with your deployment values. Install the helper and its dependencies on the machine where the Agent Host runs. For remote sessions, the executable and paths must exist on the remote host.

The helper runs from the execution host's home directory, with the arguments in `args` passed without shell evaluation. It must finish within 30 seconds and write a JSON object with string values to standard output:

```json
{
    "x-team": "platform",
    "x-environment": "production"
}
```

The helper can also return an `Authorization` header when the collector requires authentication.

The provider refreshes headers every 29 minutes by default. Set `refreshIntervalMs` to match how often your header values need to be refreshed. Returning `{}` clears dynamic headers. If a refresh fails, exports that require dynamic headers are blocked until the provider refreshes successfully.

Headers returned by the provider take precedence over managed static `telemetry.headers` values with the same name. Nonconflicting static headers remain in the request. Managed headers also take precedence over user-provided headers.

The provider requires an `endpoint` in the same telemetry block and supports HTTP OTLP export with `http/protobuf` or `http/json`, not gRPC. Managed export does not require developers to opt in through personal OTel settings.

Higher-precedence managed sources replace the entire `telemetry` block. Include all required fields in the winning source rather than splitting the endpoint and provider across delivery methods. See [managed-settings delivery precedence](/docs/enterprise/manage-ai-settings.md#across-managed-settings-delivery-methods) and the [header provider reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#dynamic-authentication-headers) for more information.

<a name="trace-structure-for-background-and-claude-agents"></a>

## Trace structure by harness

When OTel is enabled with `chat.agentHost.otel.*` for [Agent Host](/docs/agents/concepts/agent-host.md) sessions, `github.copilot.chat.otel.*` for Local harness `feature(local-harness)` and extension-hosted sessions, environment variables, or enterprise-managed settings, the {% data variables.product.prodname_copilot_short %} and Claude integrations described in this section are automatically instrumented.

<a name="copilot"></a>

### {% data variables.product.prodname_copilot_short %} harness

{% data variables.product.prodname_copilot_short %} harness sessions produce a trace hierarchy that includes subagents, permissions, hooks, and tool calls:

* **Agent Host sessions:** The Agent Host runs the native {% data variables.product.prodname_copilot_short %} runtime in a separate utility process and exports runtime spans under service `github-copilot`, alongside host session metadata spans such as `vscode.agent_host.session`.
* **Extension-hosted sessions:** The shared runtime runs in the same {% data variables.product.prodname_vscode_shortname %} process as the chat extension. The extension wrapper span (`invoke_agent copilotcli`, service `copilot-chat`) parents the runtime's native spans (service `github-copilot`), so both appear in the same trace in your collector.

{% data variables.product.prodname_copilot_short %} harness sessions also show the full runtime trace hierarchy in the **Agent Debug Logs** panel in {% data variables.product.prodname_vscode_shortname %}, identical to what appears in your trace viewer. The debug panel works even when OTel export is disabled, because the runtime's internal tracing is always active for the panel.

When OTel export is disabled, the debug panel automatically captures full prompt and response content. When OTel export is enabled, your content capture setting (`setting(chat.agentHost.otel.captureContent)` or `setting(github.copilot.chat.otel.captureContent)`) controls content capture for both the debug panel and OTLP export.

### {% data variables.copilot.copilot_cli_short %} (terminal session)

When you run a {% data variables.copilot.copilot_cli_short %} session in the terminal (**New {% data variables.copilot.copilot_cli_short %} Session**), it runs in a separate process. When OTel is enabled, the extension forwards `COPILOT_OTEL_ENABLED` and `OTEL_EXPORTER_OTLP_ENDPOINT` to the terminal process. Terminal traces appear as independent root traces under service `github-copilot` and are not linked to extension traces.

The CLI runtime only supports `otlp-http`. When `otlp-grpc` is configured, the terminal CLI still uses HTTP. Backends that serve both protocols on the same port (such as the Aspire Dashboard) work transparently.

### Claude agent

> [!NOTE]
> The Claude harness is disabled when [{% data variables.product.prodname_copilot_short %} enterprise-managed settings apply](/docs/enterprise/manage-ai-settings.md#claude-and-codex-availability), including managed telemetry settings, unless your administrator explicitly permits it. Permitting Claude doesn't make it enforce managed telemetry settings. Contact the IT team that deployed the settings to discuss access.

When OTel is enabled, Claude agent sessions produce spans that follow the GenAI semantic conventions. In extension-hosted sessions, the extension emits spans under service `copilot-chat` by intercepting Claude SDK messages and proxying LLM calls through a local HTTP server.

The `invoke_agent claude` root span wraps each user request, with nested `chat`, `execute_tool`, and `execute_hook` spans. When the tool is `Agent` (a Claude subagent invocation), child `chat` and `execute_tool` spans are nested underneath, giving full subagent visibility.

### Filter by agent type

In your trace viewer, filter by `service.name` to see traces from specific agent runtimes:

| `service.name` | Source |
|---|---|
| `github-copilot` | {% data variables.product.prodname_copilot_short %} Agent Host runtime spans, shared runtime spans, and CLI terminal sessions |
| `copilot-chat` | Local harness `feature(local-harness)` foreground agent, CLI wrapper, and extension-hosted Claude agent spans |
| `claude-code` | Claude Code subprocess SDK telemetry (when `CLAUDE_CODE_ENABLE_TELEMETRY` is forwarded) |

Within the `copilot-chat` service, distinguish agent types by `gen_ai.agent.name`:

| `gen_ai.agent.name` | Agent type |
|---|---|
| `{% data variables.copilot.copilot_chat %}` | Foreground agent (agent mode) |
| `copilotcli` | {% data variables.product.prodname_copilot_short %} wrapper span |
| `claude` | Claude agent |

## What gets collected

{% data variables.product.prodname_vscode_shortname %} emits three types of OTel signals for agent interactions: traces, metrics, and events.

### Attribute namespaces

Agent telemetry emits OTel attributes under three namespaces:

| Namespace | Source | When to use |
|---|---|---|
| `gen_ai.*` | [OTel GenAI Semantic Conventions](https://github.com/open-telemetry/semantic-conventions/blob/main/docs/gen-ai/) | Whenever a standard key exists |
| `github.copilot.*` | Canonical {% data variables.product.prodname_copilot_short %}-specific namespace, shared with the [{% data variables.copilot.copilot_cli %} OpenTelemetry conventions](https://docs.github.com/copilot/reference/copilot-cli-reference/cli-command-reference#opentelemetry-monitoring) | Preferred for new dashboards, alerts, and queries |
| `copilot_chat.*` | Original {% data variables.product.prodname_vscode_shortname %} extension namespace | Legacy. Several keys are now dual-emitted alongside `github.copilot.*` equivalents |

Legacy `copilot_chat.*` keys continue to emit indefinitely so existing collectors, dashboards, and downstream consumers keep working without changes. There is no sunset date. The tables in this section mark dual-emitted rows as **Legacy** with a pointer to the preferred key.

### Traces

Each agent interaction produces a hierarchical span tree that captures the full execution flow:

```text
invoke_agent copilot                           [~15s]
  ├── chat gpt-4o                              [~3s]  (LLM requests tool calls)
  ├── execute_tool readFile                    [~50ms]
  ├── execute_tool runCommand                  [~2s]
  ├── chat gpt-4o                              [~4s]  (LLM generates final response)
  └── (span ends)
```

When an agent invokes a subagent (for example, through the `runSubagent` tool), the trace context is automatically propagated. The subagent's `invoke_agent` span appears as a child of the parent agent's `execute_tool` span, producing a connected trace tree across async boundaries.

#### invoke_agent span

Wraps the entire agent orchestration, including all LLM calls and tool executions.

| Attribute | Description |
|---|---|
| `gen_ai.operation.name` | Always `invoke_agent` |
| `gen_ai.provider.name` | Provider (for example, `github`) |
| `gen_ai.agent.name` | Agent name (for example, `copilot`, `copilotcli`, `claude`) |
| `gen_ai.conversation.id` | Conversation session ID |
| `gen_ai.request.model` | Requested model |
| `gen_ai.response.model` | Resolved model |
| `gen_ai.usage.input_tokens` | Total input tokens across the session |
| `gen_ai.usage.output_tokens` | Total output tokens across the session |
| `gen_ai.usage.cache_read.input_tokens` | Cache-read input tokens, when available |
| `gen_ai.usage.cache_creation.input_tokens` | Cache-creation input tokens, when available |
| `github.copilot.agent.type` | `builtin`, `custom`, or `plugin` |
| `github.copilot.git.repository` | Repository remote URL, when in a Git repo |
| `github.copilot.git.branch` | Active branch, when in a Git repo |
| `github.copilot.git.commit_sha` | Current commit, when in a Git repo |
| `github.copilot.github.org` | GitHub org owner, for GitHub remotes only |
| `copilot_chat.repo.remote_url` | Legacy. Prefer `github.copilot.git.repository` |
| `copilot_chat.repo.head_branch_name` | Legacy. Prefer `github.copilot.git.branch` |
| `copilot_chat.repo.head_commit_hash` | Legacy. Prefer `github.copilot.git.commit_sha` |
| `copilot_chat.turn_count` | LLM round-trips in this session |
| `error.type` | Error class, on failure |
| `gen_ai.input.messages` | Full prompt messages (content capture only) |
| `gen_ai.output.messages` | Full response messages (content capture only) |
| `gen_ai.tool.definitions` | Tool schemas (content capture only) |

#### chat span

One span per LLM API call.

| Attribute | Description |
|---|---|
| `gen_ai.operation.name` | Always `chat` |
| `gen_ai.provider.name` | Provider name |
| `gen_ai.request.model` | Requested model |
| `gen_ai.response.model` | Resolved model |
| `gen_ai.response.finish_reasons` | Stop reasons (for example, `["stop"]`) |
| `gen_ai.request.max_tokens` | Max output tokens |
| `gen_ai.request.temperature` | Temperature, when set |
| `gen_ai.request.top_p` | Top-p, when set |
| `gen_ai.usage.input_tokens` | Input tokens for this call |
| `gen_ai.usage.output_tokens` | Output tokens for this call |
| `gen_ai.usage.cache_read.input_tokens` | Cache-read input tokens, when available |
| `gen_ai.usage.cache_creation.input_tokens` | Cache-creation input tokens, when available |
| `gen_ai.usage.reasoning.output_tokens` | Reasoning tokens, when available |
| `gen_ai.usage.reasoning_tokens` | Legacy. Prefer `gen_ai.usage.reasoning.output_tokens` |
| `copilot_chat.time_to_first_token` | Time to first SSE token (milliseconds) |
| `server.address` | API hostname |
| `error.type` | Error class, on failure |

#### execute_tool span

One span per tool invocation.

| Attribute | Description |
|---|---|
| `gen_ai.operation.name` | Always `execute_tool` |
| `gen_ai.tool.name` | Tool name (for example, `readFile`) |
| `gen_ai.tool.type` | `function` or `extension` (MCP tools) |
| `gen_ai.tool.call.id` | Tool call identifier |
| `github.copilot.tool.parameters.edit_type` | For edit tools: `create`, `update`, `str_replace`, or `insert` |
| `github.copilot.tool.parameters.skill_name` | For skill invocations |
| `github.copilot.tool.parameters.mcp_server_name_hash` | For MCP tools: SHA-256 of the server name |
| `github.copilot.tool.parameters.mcp_tool_name` | For MCP tools: invoked tool name |
| `github.copilot.tool.parameters.command` | For shell tools (content capture only, truncated) |
| `github.copilot.tool.parameters.file_path` | For file tools (content capture only) |
| `github.copilot.tool.parameters.mcp_server_name` | For MCP tools (content capture only) |
| `error.type` | Error class, on failure |
| `gen_ai.tool.call.arguments` | Tool input arguments (content capture only) |
| `gen_ai.tool.call.result` | Tool output (content capture only) |

#### execute_hook span

One span per hook execution (for example, `PreToolUse`, `Stop`).

| Attribute | Description |
|---|---|
| `gen_ai.operation.name` | Always `execute_hook` |
| `github.copilot.hook.decision` | `pass`, `block`, or `non_blocking_error` |
| `github.copilot.hook.duration` | Hook execution duration (seconds) |
| `github.copilot.hook.tool_names` | Tools the hook is scoped to, as a JSON array |
| `copilot_chat.hook_type` | Hook event (for example, `PreToolUse`) |
| `copilot_chat.hook_result_kind` | `success`, `error`, or `non_blocking_error` |
| `copilot_chat.hook_input` | Hook input payload (truncated) |
| `copilot_chat.hook_output` | Hook stdout, on success (truncated) |
| `error.type` | Error class, on failure |

### Metrics

GenAI semantic-convention metrics:

| Metric | Type | Description |
|---|---|---|
| `gen_ai.client.operation.duration` | Histogram | LLM API call duration (seconds) |
| `gen_ai.client.token.usage` | Histogram | Token counts (input and output) |

Extension-specific metrics:

| Metric | Type | Description |
|---|---|---|
| `copilot_chat.tool.call.count` | Counter | Tool invocations by name and success |
| `copilot_chat.tool.call.duration` | Histogram | Tool execution latency (milliseconds) |
| `copilot_chat.agent.invocation.duration` | Histogram | Agent end-to-end duration (seconds) |
| `copilot_chat.agent.turn.count` | Histogram | LLM round-trips per agent invocation |
| `copilot_chat.session.count` | Counter | Chat sessions started |
| `copilot_chat.time_to_first_token` | Histogram | Time to first SSE token (seconds) |

Agent activity and outcome metrics track agentic code changes across supported surfaces, including inline chat and agent sessions:

| Metric | Type | Description |
|---|---|---|
| `copilot_chat.edit.acceptance.count` | Counter | Edit accept and reject decisions (inline chat, chat editing, hunk-level) |
| `copilot_chat.chat_edit.outcome.count` | Counter | File-level chat editing session outcomes (accepted, rejected, saved) |
| `copilot_chat.lines_of_code.count` | Counter | Lines of code added or removed by accepted agent edits |
| `copilot_chat.edit.survival.four_gram` | Histogram | 4-gram text similarity survival score (0-1) |
| `copilot_chat.edit.survival.no_revert` | Histogram | No-revert survival score (0-1) |
| `copilot_chat.user.action.count` | Counter | User engagement actions: copy, insert, apply, followup |
| `copilot_chat.user.feedback.count` | Counter | Thumbs up and thumbs down votes on chat responses |
| `copilot_chat.agent.edit_response.count` | Counter | Agent edit responses by success or error |
| `copilot_chat.agent.summarization.count` | Counter | Context summarization outcomes (applied, failed) |
| `copilot_chat.pull_request.count` | Counter | Pull requests created by the {% data variables.product.prodname_copilot_short %} agent |
| `copilot_chat.cloud.session.count` | Counter | Cloud and remote agent sessions by partner agent |
| `copilot_chat.cloud.pr_ready.count` | Counter | Remote agent job PR-ready notifications |

Metrics include attributes for filtering, such as `gen_ai.request.model`, `gen_ai.provider.name`, `gen_ai.tool.name`, `copilot_chat.edit.source`, and `error.type`.

### Events

| Event | Description |
|---|---|
| `gen_ai.client.inference.operation.details` | Full LLM call metadata with model, tokens, and finish reason |
| `copilot_chat.session.start` | Emitted when a new chat session begins |
| `copilot_chat.tool.call` | Per-tool invocation with timing and error details |
| `copilot_chat.agent.turn` | Per-turn LLM round-trip with token counts |
| `copilot_chat.edit.feedback` | User accepted or rejected a file-level agent edit |
| `copilot_chat.edit.hunk.action` | User accepted or rejected an individual hunk |
| `copilot_chat.inline.done` | Inline chat edit was accepted or rejected |
| `copilot_chat.edit.survival` | Periodic measurements of how much AI-generated code survives after acceptance |
| `copilot_chat.user.feedback` | User voted on a chat response (thumbs up or down) |
| `copilot_chat.cloud.session.invoke` | A cloud or remote agent session was started |

### Resource attributes

All signals carry these resource attributes:

| Attribute | Value |
|---|---|
| `service.name` | `copilot-chat` (configurable with `OTEL_SERVICE_NAME`) |
| `service.version` | Extension version |
| `session.id` | Unique per {% data variables.product.prodname_vscode_shortname %} window |

Add custom resource attributes with `OTEL_RESOURCE_ATTRIBUTES` to filter by team, department, or other organizational boundaries:

```bash
export OTEL_RESOURCE_ATTRIBUTES="team.id=platform,department=engineering"
```

## Related content

* [AI settings reference](/docs/agents/reference/ai-settings.md)
* [Debug chat interactions](/docs/agents/agent-troubleshooting/chat-debug-view.md)
* [Video: Tracing agent sessions with OpenTelemetry and Aspire](https://www.youtube.com/watch?v=JsZ3q8OKsMM)
