from agents import Agent, Runner

agent = Agent(
    name="Assistant",
    instructions="You are a helpful assistant",
    model="gpt-5.4-nano",
)

result = Runner.run_sync(agent, "Write a haiku about recursion in programming.")
print(result.final_output)
