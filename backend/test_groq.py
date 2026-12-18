
import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

try:
    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[
            {
                "role": "user",
                "content": "Generate one short Python interview question. Return only the question."
            }
        ],
        max_completion_tokens=150
    )

    print("\nGROQ CONNECTION SUCCESSFUL!")
    print(response.choices[0].message.content)

except Exception as e:
    print("\nGROQ CONNECTION FAILED!")
    print(e)
