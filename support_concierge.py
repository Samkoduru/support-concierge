from agents import (
    Agent,
    GuardrailFunctionOutput,
    InputGuardrail,
    Runner,
    function_tool,
)
from pydantic import BaseModel

MODEL = "gpt-5.4-nano"


class SupportCheck(BaseModel):
    is_support: bool
    reasoning: str


guardrail_agent = Agent(
    name="Support Guardrail Check",
    model=MODEL,
    instructions=(
        "Check if the user is asking a valid support question about our B2B SaaS "
        "product. Valid support questions are about billing, technical issues, or "
        "account-related problems. "
        "Return is_support=True when the question is a genuine support request. "
        "Otherwise return is_support=False and explain why in reasoning."
    ),
    output_type=SupportCheck,
)


async def support_guardrail(ctx, agent, input_data):
    result = await Runner.run(guardrail_agent, input_data, context=ctx.context)
    final_output = result.final_output_as(SupportCheck)

    return GuardrailFunctionOutput(
        output_info=final_output,
        tripwire_triggered=not final_output.is_support,
    )


@function_tool
def search_docs(query: str) -> str:
    """Search internal docs for an answer."""
    return f"Searching docs for: {query}"


@function_tool
def create_ticket(subject: str, priority: str = "normal") -> str:
    """Create a support ticket in the helpdesk system."""
    return f"Ticket created with subject='{subject}', priority='{priority}'."


@function_tool
def lookup_account(email: str) -> str:
    """Fetch account and subscription details for a customer."""
    return (
        f"Account lookup for {email}: plan=Pro, status=active, "
        f"billing_cycle=monthly, seats=10, renewal_date=2026-07-01."
    )


billing_agent = Agent(
    name="BillingAgent",
    model=MODEL,
    handoff_description="Handles billing and invoice questions.",
    instructions=(
        "You are a specialist for billing and invoices. Help users understand "
        "charges, refunds, and payment methods."
    ),
)

technical_agent = Agent(
    name="TechnicalAgent",
    model=MODEL,
    handoff_description="Handles technical and product usage issues.",
    instructions=(
        "You are a specialist for technical issues. Help users troubleshoot "
        "errors and configuration problems."
    ),
)

support_concierge = Agent(
    name="SupportConcierge",
    model=MODEL,
    instructions=(
        "You are the first-line support concierge for a B2B SaaS platform. "
        "You triage all incoming support requests and decide whether they are "
        "billing or technical issues. For billing questions, hand off to the "
        "Billing Support Agent. For technical issues, hand off to the Technical "
        "Support Agent. If the question is unclear, ask for clarification. "
        "Use tools to search documentation, look up account details, and create "
        "tickets when appropriate."
    ),
    tools=[search_docs, create_ticket, lookup_account],
    handoffs=[billing_agent, technical_agent],
    input_guardrails=[
        InputGuardrail(guardrail_function=support_guardrail, run_in_parallel=False),
    ],
)
