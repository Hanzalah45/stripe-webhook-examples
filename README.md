# Stripe Webhook Examples for Every Stack

Working Stripe webhook handlers for Next.js, Node.js Express, Laravel, Django, FastAPI and Supabase Edge Functions, plus a PayPal webhook with signature verification. Each one verifies the signature on the raw body and notes how to make it idempotent.

Maintained by [Hanzalah Seikhai](https://hanzalah-seikhai.vercel.app/), freelance Stripe and payment integration developer. [Hire me on Upwork](https://www.upwork.com/freelancers/~01b3e216db1f39f00b).

## Examples

| Stack | File | Full write up |
|---|---|---|
| Next.js App Router | [nextjs-app-router/route.js](nextjs-app-router/route.js) | [Stripe webhook in Next.js App Router](https://hanzalah-seikhai.vercel.app/blog/stripe-webhook-nextjs-app-router/) |
| Node.js Express | [node-express/server.js](node-express/server.js) | [Stripe developer for Next.js and Node.js](https://hanzalah-seikhai.vercel.app/stripe-developer/nextjs/) |
| Laravel | [laravel/StripeWebhookController.php](laravel/StripeWebhookController.php) | [Signature verification failed in Laravel](https://hanzalah-seikhai.vercel.app/blog/stripe-webhook-signature-verification-failed-laravel/) |
| Django | [django/views.py](django/views.py) | [Stripe webhooks in Django and FastAPI](https://hanzalah-seikhai.vercel.app/blog/stripe-webhook-django-fastapi-python/) |
| FastAPI | [fastapi/main.py](fastapi/main.py) | [Stripe webhooks in Django and FastAPI](https://hanzalah-seikhai.vercel.app/blog/stripe-webhook-django-fastapi-python/) |
| Supabase Edge Function | [supabase-edge/index.ts](supabase-edge/index.ts) | [Stripe with Supabase or Lovable, payment not updating](https://hanzalah-seikhai.vercel.app/blog/stripe-supabase-lovable-payment-not-updating/) |
| PayPal (Node.js) | [paypal-node/webhook.js](paypal-node/webhook.js) | [PayPal webhook not working](https://hanzalah-seikhai.vercel.app/blog/paypal-webhook-not-working-verify-signature/) |

WooCommerce uses the official Stripe plugin, so there is no handler to copy. See [WooCommerce Stripe order stuck on pending](https://hanzalah-seikhai.vercel.app/blog/woocommerce-stripe-order-pending-webhook/).

## The five mistakes behind most broken webhooks

1. **Parsed body.** The signature is computed on the raw bytes. `req.json()`, `express.json()` or `$request->all()` before verifying gives "No signatures found matching the expected signature".
2. **Wrong secret.** Test mode, live mode and the Stripe CLI each have their own `whsec_` secret.
3. **CSRF or auth in the way.** Laravel and Django block the POST unless the route is excluded. Supabase blocks it unless JWT verification is off.
4. **No idempotency.** Stripe retries for up to 3 days. Store `event.id` and skip repeats, or orders get marked twice.
5. **Slow handler.** Return 2xx fast and move heavy work to a queue, or Stripe times out and retries.

## Test locally

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
stripe trigger checkout.session.completed
```

## More

* [Stripe decline codes explained, with fixes](https://hanzalah-seikhai.vercel.app/stripe-errors/)
* [Customer paid but order still pending](https://hanzalah-seikhai.vercel.app/blog/stripe-customer-paid-order-still-pending/)
* [Stopping duplicate charges with idempotency keys](https://hanzalah-seikhai.vercel.app/blog/stripe-duplicate-charges-idempotency/)
* [Hire a Stripe developer](https://hanzalah-seikhai.vercel.app/stripe-developer/)

## License

MIT. Use the code freely.
