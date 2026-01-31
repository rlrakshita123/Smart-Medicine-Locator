from fastapi import APIRouter
from app.models.schemas import ChatRequest, ChatResponse
from app.services.retrieval_service import retrieve_context
from app.services.prompt_builder import build_prompt
from app.services.llm_service import get_llm_response

router = APIRouter()

@router.post("/message", response_model=ChatResponse)
def chat_message(request: ChatRequest):
    user_message = request.message

    context = retrieve_context(user_message)
    prompt = build_prompt(user_message, context)
    reply = get_llm_response(prompt)

    return ChatResponse(reply=reply)
