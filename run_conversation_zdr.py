"""ZDR deployment: export traces internally, not to OpenAI's dashboard.

Use set_trace_processors() to replace the default OpenAI backend exporter.
Spans are redacted before export to your internal observability stack.
"""

import json
import re
from typing import Any

from agents import RunConfig, Runner, TracingProcessor, set_trace_processors, trace

from support_concierge import support_concierge

EMAIL_PATTERN = re.compile(r"\b[\w.+-]+@[\w.-]+\.\w+\b")
CARD_PATTERN = re.compile(r"\b\d{4,}\b")


def redact_pii(value: Any) -> Any:
    """Redact or hash PII before spans leave your infrastructure."""
    if isinstance(value, str):
        redacted = EMAIL_PATTERN.sub("[REDACTED_EMAIL]", value)
        return CARD_PATTERN.sub("[REDACTED_NUMBER]", redacted)
    if isinstance(value, dict):
        return {key: redact_pii(item) for key, item in value.items()}
    if isinstance(value, list):
        return [redact_pii(item) for item in value]
    return value


class InternalTraceExporter(TracingProcessor):
    """Stand-in for Datadog, Splunk, Elastic, or your SIEM pipeline."""

    def _export(self, event_type: str, payload: dict[str, Any]) -> None:
        safe_payload = redact_pii(payload)
        print(f"[internal {event_type}] {json.dumps(safe_payload, default=str)}")

    def on_trace_start(self, trace_obj):
        self._export(
            "trace_start",
            {"trace_id": trace_obj.trace_id, "name": trace_obj.name},
        )

    def on_trace_end(self, trace_obj):
        self._export(
            "trace_end",
            {"trace_id": trace_obj.trace_id, "name": trace_obj.name},
        )

    def on_span_start(self, span):
        span_type = span.span_data.type if span.span_data else "unknown"
        data = span.span_data.export() if span.span_data else {}
        self._export(
            "span_start",
            {"trace_id": span.trace_id, "span_id": span.span_id, "type": span_type, "data": data},
        )

    def on_span_end(self, span):
        span_type = span.span_data.type if span.span_data else "unknown"
        data = span.span_data.export() if span.span_data else {}
        self._export(
            "span_end",
            {
                "trace_id": span.trace_id,
                "span_id": span.span_id,
                "type": span_type,
                "data": data,
                "error": span.error,
            },
        )

    def shutdown(self):
        pass

    def force_flush(self):
        pass


# Register once at startup — replaces OpenAI's default trace backend.
set_trace_processors([InternalTraceExporter()])

with trace("Concierge workflow"):
    result = Runner.run_sync(
        support_concierge,
        "Update my account details — email is alice@acme.com, card ending 4242.",
        run_config=RunConfig(trace_include_sensitive_data=False),
    )

print("\n--- Agent response ---")
print(result.final_output)
