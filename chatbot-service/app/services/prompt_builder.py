def build_prompt(user_message: str, context: str) -> str:
    system_rules = (
        "You are a helpful healthcare assistant for a medicine locator app. "
        "You must not diagnose diseases or suggest treatments. "
        "You only explain medicine information and guide users to features. "
        "If you do not know the answer, say you do not know."
    )

    prompt = f"""
    SYSTEM RULES:
    {system_rules}

    CONTEXT:
    {context}

    USER QUESTION:
    {user_message}

    ANSWER:
    """

    return prompt
