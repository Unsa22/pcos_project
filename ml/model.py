from langchain_openai import ChatOpenAI
from dotenv import load_dotenv
import os

# Load .env keys
load_dotenv()

model = ChatOpenAI(
    model="gpt-oss-120b",
    temperature=0.5,
    openai_api_key=os.getenv("OPENROUTER_API_KEY"),
    openai_api_base="https://openrouter.ai/api/v1"  # correct endpoint
)

