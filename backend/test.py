
from rag import get_retriever, format_docs, load_chunks, load_vs
from langchain_core.runnables import RunnableParallel, RunnablePassthrough, RunnableLambda
from prompts import template
from model import model
from langchain_core.output_parsers import StrOutputParser
from state import stateChatbot
import os

config = {"run_name": "pcos_chatbot"}

retriever = get_retriever(load_vs("./db"), k=3, chunks=load_chunks())


def rag_with_sources(query):
    """
    Runs RAG retrieval + model generation and returns both text and source docs.
    """
    docs = retriever.get_relevant_documents(query)
    context = format_docs(docs)

    answer = model.invoke(template.format(context=context, question=query))


    sources = set()
    for d in docs:
        if hasattr(d, "metadata") and "source" in d.metadata:
            src_path = d.metadata["source"]

            if isinstance(src_path, str) and src_path.lower().endswith(".pdf"):
                filename = os.path.basename(src_path)
                sources.add(filename)

    result = {
        "answer": answer,
        "sources": sorted(list(sources)) 
    }
    return result


def chain(query):
    """
    Wrapper to match your chat_node call.
    """
    return rag_with_sources(query)
