import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()
client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))

grader = {
    "type": "string_check",
    "name": "Label Match",
    "input": "{{ sample.output_text }}",
    "reference": "{{ item.correct_label }}",
    "operation": "eq"
}

# Validate grader before use
response = client.graders.validate(grader=grader)
print(response)
