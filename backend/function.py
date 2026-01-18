# from model import model
# from state import stateChatbot
# from langgraph.prebuilt import ToolNode
# from langchain_community.tools import DuckDuckGoSearchResults
# from test import chain
# import os

# search = DuckDuckGoSearchResults(output_format="list")
# tools = [search]
# model_with_tools = model.bind_tools(tools)
# tools_node = ToolNode(tools)


# def chat_node(state: stateChatbot):
#     user_message = state["messages"][-1].content
#     response_data = chain(user_message)

 
#     if hasattr(response_data, "content"):  
#         answer_text = str(response_data.content)
#         sources = []
#     elif isinstance(response_data, dict):
#         answer_text = str(response_data.get("answer", ""))
#         sources = response_data.get("sources", [])
#     else:
#         answer_text = str(response_data)
#         sources = []

   
#     text_lower = answer_text.lower()
#     needs_search = (
#         "i will perform a web search" in text_lower
#         or "no specific information" in text_lower
#         or len(answer_text.strip()) < 100
#     )

#     if needs_search:

#         web_results = search.run(user_message)


#         if isinstance(web_results, list):
#             search_context = "\n".join(
#                 [f"{r.get('title', '')}: {r.get('link', '')}" for r in web_results if isinstance(r, dict)]
#             )
#         else:
#             search_context = str(web_results)

#         refined_prompt = (
#             f"Based on the following latest web results, answer accurately:\n\n"
#             f"{search_context}\n\nQuestion: {user_message}"
#         )

#         web_response = chain(refined_prompt)

#         if hasattr(web_response, "content"):
#             answer_text = str(web_response.content)
#         elif isinstance(web_response, dict):
#             answer_text = str(web_response.get("answer", ""))
#         else:
#             answer_text = str(web_response)

#         sources = [
#             r.get("link", "") for r in web_results if isinstance(r, dict) and "link" in r
#         ]

 
#     valid_links = []
#     for src in sources:

#         if isinstance(src, str) and src.lower().endswith(".pdf"):
#             file_path = os.path.join("knowledge_base", src)
#             if os.path.exists(file_path):
#                 valid_links.append(f'- <a href="{file_path}" target="_blank">{src}</a>')
#             else:
#                 valid_links.append(f"- {src}")
#         else:

#             valid_links.append(f'- <a href="{src}" target="_blank">{src}</a>')

#     if valid_links:
#         sources_text = "\n\n**Sources:**\n" + "\n".join(valid_links)
#     else:
#         sources_text = ""

#     full_response = f"{str(answer_text).strip()}{sources_text}"

#     return {
#         "messages": [
#             {
#                 "role": "assistant",
#                 "content": full_response,
#             }
#         ]
#     }
from model import model
from state import stateChatbot
from langgraph.prebuilt import ToolNode
from langchain_community.tools.tavily_search import TavilySearchResults
from test import chain
from dotenv import load_dotenv
import os

load_dotenv()
tavily_key = os.getenv("TAVILY_API_KEY")
search = TavilySearchResults(max_results=5, tavily_api_key=tavily_key)
tools = [search]
model_with_tools = model.bind_tools(tools)
tools_node = ToolNode(tools)


def chat_node(state: stateChatbot):
    user_message = state["messages"][-1].content
    response_data = chain(user_message)

    if hasattr(response_data, "content"):
        answer_text = str(response_data.content)
        sources = []
    elif isinstance(response_data, dict):
        answer_text = str(response_data.get("answer", ""))
        sources = response_data.get("sources", [])
    else:
        answer_text = str(response_data)
        sources = []

    text_lower = answer_text.lower()
    needs_search = (
        "i will perform a web search" in text_lower
        or "no specific information" in text_lower
        or len(answer_text.strip()) < 100
    )

    if needs_search:
        try:
            web_results = search.run(user_message)  # 🔹 wrap in try-except
        except Exception as e:
            print("Web search failed:", e)
            web_results = []

        # ... rest of the code unchanged


        if isinstance(web_results, list):
            search_context = "\n".join(
                [
                    f"{r.get('title', '')}: {r.get('url', '')}"
                    for r in web_results
                    if isinstance(r, dict)
                ]
            )
        else:
            search_context = str(web_results)

        refined_prompt = (
            f"Based on the following latest web results, answer accurately:\n\n"
            f"{search_context}\n\nQuestion: {user_message}"
        )

        web_response = chain(refined_prompt)

        if hasattr(web_response, "content"):
            answer_text = str(web_response.content)
        elif isinstance(web_response, dict):
            answer_text = str(web_response.get("answer", ""))
        else:
            answer_text = str(web_response)

        sources = [
            r.get("url", "")
            for r in web_results
            if isinstance(r, dict) and "url" in r
        ]

    valid_links = []
    for src in sources:
        if isinstance(src, str) and src.lower().endswith(".pdf"):
            file_path = os.path.join("knowledge_base", src)
            if os.path.exists(file_path):
                valid_links.append(
                    f'- <a href="{file_path}" target="_blank">{src}</a>'
                )
            else:
                valid_links.append(f"- {src}")
        else:
            valid_links.append(f'- <a href="{src}" target="_blank">{src}</a>')

    sources_text = (
        "\n\n**Sources:**\n" + "\n".join(valid_links) if valid_links else ""
    )
    full_response = f"{answer_text.strip()}{sources_text}"

    return {
        "messages": [
            {
                "role": "assistant",
                "content": full_response,
            }
        ]
    }
