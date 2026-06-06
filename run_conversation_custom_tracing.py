"""Send support concierge traces to a custom processor (e.g. your SIEM).

In production, replace the print statements with exports to Datadog,
Splunk, Elastic, or another observability stack. This keeps internal
visibility while meeting stricter data-retention policies.
"""

from agents import Runner, TracingProcessor, add_trace_processor, trace

from support_concierge import support_concierge


class LocalObservabilityProcessor(TracingProcessor):
    """Example processor — stand in for Datadog/Splunk/Elastic export."""

    def on_trace_start(self, trace_obj):
        print(f"[trace start] {trace_obj.name} ({trace_obj.trace_id})")

    def on_trace_end(self, trace_obj):
        print(f"[trace end]   {trace_obj.name} ({trace_obj.trace_id})")

    def on_span_start(self, span):
        print(f"[span start]  {span.span_data.type if span.span_data else 'unknown'}")

    def on_span_end(self, span):
        print(f"[span end]    {span.span_data.type if span.span_data else 'unknown'}")

    def shutdown(self):
        pass

    def force_flush(self):
        pass


add_trace_processor(LocalObservabilityProcessor())

with trace("Billing issue trace"):
    result = Runner.run_sync(
        support_concierge,
        "I see two charges on my invoice this month. Why did I get billed twice?",
    )

print("\n--- Agent response ---")
print(result.final_output)
