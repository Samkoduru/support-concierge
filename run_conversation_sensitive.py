"""Run a support conversation with tracing disabled for a single request.

Use this for sensitive flows (e.g. full payment details) where nothing
should be sent to the OpenAI trace backend for that run.
"""

from agents import RunConfig, Runner

from support_concierge import support_concierge

result = Runner.run_sync(
    support_concierge,
    "Please check my invoice — my card ending in 4242 was charged twice.",
    run_config=RunConfig(tracing_disabled=True),
)

print(result.final_output)
