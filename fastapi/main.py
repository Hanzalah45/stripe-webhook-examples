# FastAPI Stripe webhook
import os

import stripe
from fastapi import FastAPI, Header, HTTPException, Request

stripe.api_key = os.environ["STRIPE_SECRET_KEY"]
WEBHOOK_SECRET = os.environ["STRIPE_WEBHOOK_SECRET"]

app = FastAPI()


@app.post("/stripe/webhook")
async def stripe_webhook(request: Request, stripe_signature: str = Header(None)):
    payload = await request.body()  # raw body, not a Pydantic model
    try:
        event = stripe.Webhook.construct_event(payload, stripe_signature, WEBHOOK_SECRET)
    except (ValueError, stripe.error.SignatureVerificationError):
        raise HTTPException(status_code=400, detail="Invalid signature")

    if event["type"] == "payment_intent.succeeded":
        pi = event["data"]["object"]
        # mark order paid with pi["metadata"]["order_id"], skip if event["id"] already seen
    elif event["type"] == "customer.subscription.deleted":
        pass  # remove access

    return {"received": True}
