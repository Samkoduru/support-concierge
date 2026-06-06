from agents import Runner, trace

from support_concierge import support_concierge

with trace("Billing issue trace"):
    result = Runner.run_sync(
        support_concierge,
        "I see two charges on my invoice this month. Why did I get billed twice?",
    )

print(result.final_output)
