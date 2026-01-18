
# from fastapi import FastAPI, HTTPException, Query
# from fastapi.middleware.cors import CORSMiddleware
# from fastapi.responses import StreamingResponse
# from pydantic import BaseModel
# import uuid
# import json
# from chatbot import workflow, retrieve
# from langchain_core.messages import HumanMessage

# app = FastAPI()

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # ---------------------- Data Models ----------------------
# class ChatRequest(BaseModel):
#     thread_id: str | None = None
#     message: str

# # ---------------------- Utility Functions ----------------------
# def generate_id():
#     return str(uuid.uuid4())

# # ---------------------- API Endpoints ----------------------
# @app.get("/")
# def home():
#     return {"message": "Chatbot FastAPI backend running successfully!"}


# @app.get("/threads")
# def get_threads():
#     """Return all saved thread IDs."""
#     try:
#         threads = retrieve()
#         return {"threads": threads}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))


# @app.post("/new_thread")
# def new_thread():
#     """Create and return a new chat thread ID."""
#     new_id = generate_id()
#     return {"thread_id": new_id}


# @app.get("/conversation/{thread_id}")
# def load_conversation(thread_id: str):
#     """Load all messages for a given thread."""
#     try:
#         state = workflow.get_state(config={"configurable": {"thread_id": thread_id}})
#         messages = state.values.get("messages", [])
#         formatted = []
#         for msg in messages:
#             role = "user" if isinstance(msg, HumanMessage) else "assistant"
#             formatted.append({"role": role, "content": msg.content})
#         return {"messages": formatted}
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))


# @app.post("/chat")
# def chat(req: ChatRequest):
#     """Handle chat messages and return bot response (non-streaming)."""
#     try:
#         thread_id = req.thread_id or generate_id()
#         config = {"configurable": {"thread_id": thread_id}}

#         stream = workflow.stream(
#             {"messages": HumanMessage(content=req.message)},
#             config=config,
#             stream_mode="messages"
#         )

#         ai_response = ""
#         for message_chunk, _ in stream:
#             ai_response += message_chunk.content

#         return {
#             "thread_id": thread_id,
#             "user_message": req.message,
#             "assistant_response": ai_response
#         }

#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))


# @app.get("/chat_stream")
# def chat_stream(thread_id: str = Query(None), message: str = Query(...)):
#     """Stream chatbot responses in real-time using Server-Sent Events (SSE)."""
#     try:
#         thread_id = thread_id or generate_id()
#         config = {"configurable": {"thread_id": thread_id}}

#         def event_generator():
#             stream = workflow.stream(
#                 {"messages": HumanMessage(content=message)},
#                 config=config,
#                 stream_mode="messages"
#             )
#             for message_chunk, _ in stream:
                
#                 yield f"data: {json.dumps({'chunk': message_chunk.content})}\n\n"

#         return StreamingResponse(event_generator(), media_type="text/event-stream")

#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))


from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain_core.messages import HumanMessage
from chatbot import workflow
import uuid, json, os, traceback
from fastapi.responses import StreamingResponse
import asyncio

# ---------------------- Initialize App ----------------------
app = FastAPI(title="Chatbot Backend", version="1.2")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow all origins (frontend can connect easily)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------- Constants ----------------------
DATA_FILE = "conversations.json"

# ---------------------- Models ----------------------
class ChatRequest(BaseModel):
    thread_id: str | None = None
    user_id: str | None = None
    message: str

# ---------------------- Utility Functions ----------------------
def generate_id():
    """Generate unique ID for threads."""
    return str(uuid.uuid4())

def load_data():
    """Load conversation data from file."""
    if not os.path.exists(DATA_FILE):
        return {}
    try:
        with open(DATA_FILE, "r") as f:
            return json.load(f)
    except json.JSONDecodeError:
        return {}

def save_data(data):
    """Save conversation data to file."""
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2)

# ---------------------- Routes ----------------------
@app.get("/")
def home():
    return {"message": "Chatbot FastAPI backend running successfully!"}

@app.post("/new_thread")
def new_thread():
    thread_id = generate_id()
    return {"thread_id": thread_id}

@app.get("/threads")
def get_threads(user_id: str = Query(None)):
    data = load_data()
    user_threads = [
        tid for tid, info in data.items()
        if info.get("user_id") == user_id
    ]
    return {"threads": user_threads}

@app.get("/conversation/{thread_id}")
def get_conversation(thread_id: str):
    data = load_data()
    thread = data.get(thread_id)
    if not thread:
        return {"messages": []}
    return {"messages": thread.get("messages", [])}

@app.delete("/delete/{thread_id}")
def delete_chat(thread_id: str):
    data = load_data()
    if thread_id in data:
        del data[thread_id]  
        save_data(data)     
        return {"message": f"Thread {thread_id} deleted successfully."}
    else:
        raise HTTPException(status_code=404, detail="Thread not found")

@app.post("/chat")
def chat(req: ChatRequest):
    try:
        thread_id = req.thread_id or generate_id()
        user_id = req.user_id or "guest"

        config = {"configurable": {"thread_id": thread_id, "user_id": user_id}}

        stream = workflow.stream(
            {"messages": HumanMessage(content=req.message)},
            config=config,
            stream_mode="messages",
        )

        ai_response = ""
        for message_chunk, _ in stream:
            ai_response += message_chunk.content or ""

        data = load_data()
        if thread_id not in data:
            data[thread_id] = {"user_id": user_id, "messages": []}

        data[thread_id]["messages"].append({"role": "user", "content": req.message})
        data[thread_id]["messages"].append({"role": "assistant", "content": ai_response})

        save_data(data)

        return {
            "thread_id": thread_id,
            "user_message": req.message,
            "assistant_response": ai_response,
        }

    except Exception as e:
        print("ERROR in /chat:", str(e))
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Server Error: {str(e)}")


# ---------------------- Streaming Chat Endpoint ----------------------
@app.get("/chat_stream")
async def chat_stream(
    message: str,
    thread_id: str = Query(None),
    user_id: str = Query(None)
):
    try:
        thread_id = thread_id or generate_id()
        user_id = user_id or "guest"
        config = {"configurable": {"thread_id": thread_id, "user_id": user_id}}
        bot_reply = ""

        async def event_generator():
            nonlocal bot_reply

            # ---- RUN STREAM IN THREAD SAFE WAY ----
            def sync_generator():
                for msg_chunk, _ in workflow.stream(
                    {"messages": HumanMessage(content=message)},
                    config=config,
                    stream_mode="messages",
                ):
                    yield msg_chunk

            # iterate in thread safely
            for msg_chunk in await asyncio.to_thread(lambda: list(sync_generator())):
                if msg_chunk and getattr(msg_chunk, "content", None):
                    bot_reply += msg_chunk.content
                    yield f"data: {json.dumps({'chunk': msg_chunk.content})}\n\n"
                    await asyncio.sleep(0.01)  # small sleep for smooth streaming

            # ---- SAVE TO FILE AFTER STREAM ----
            data = load_data()
            if thread_id not in data:
                data[thread_id] = {"user_id": user_id, "messages": []}

            data[thread_id]["messages"].append({"role": "user", "content": message})
            data[thread_id]["messages"].append({"role": "assistant", "content": bot_reply})
            save_data(data)

        return StreamingResponse(
            event_generator(),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "Transfer-Encoding": "chunked",
            },
        )

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
