# views.py, Django Stripe webhook
# urls.py: path("stripe/webhook/", views.stripe_webhook)
import os

import stripe
from django.http import HttpResponse, JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

stripe.api_key = os.environ["STRIPE_SECRET_KEY"]
WEBHOOK_SECRET = os.environ["STRIPE_WEBHOOK_SECRET"]


@csrf_exempt  # Stripe cannot send a CSRF token
@require_POST
def stripe_webhook(request):
    payload = request.body  # raw bytes, do not json.loads before verifying
    sig = request.META.get("HTTP_STRIPE_SIGNATURE", "")
    try:
        event = stripe.Webhook.construct_event(payload, sig, WEBHOOK_SECRET)
    except (ValueError, stripe.error.SignatureVerificationError):
        return HttpResponse(status=400)

    # Idempotency: store event["id"] in a table with a unique constraint and skip repeats.

    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        # Order.objects.filter(pk=session["metadata"]["order_id"]).update(status="paid")
    elif event["type"] == "invoice.payment_failed":
        pass  # notify the customer

    return JsonResponse({"received": True})
