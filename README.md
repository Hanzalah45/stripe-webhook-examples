# Stripe Webhook Examples for Every Stack

Most Stripe webhook bugs come from one of two things: the signature is checked on a parsed body, or the endpoint uses the wrong `whsec_` secret.

Copy the handler for your stack from the table below into your app. Verify the signature on the raw request body with your endpoint signing secret. The Next.js, Express, Laravel, Django, FastAPI and Supabase examples do this with Stripe's library. The PayPal example calls PayPal's verify-webhook-signature API, because PayPal has no local secret check. Each Stripe handler also notes how to skip an event you already processed.

## Test locally

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
stripe trigger checkout.session.completed
```

Point `stripe listen` at the path your handler uses.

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

## More

* [Stripe decline codes explained, with fixes](https://hanzalah-seikhai.vercel.app/stripe-errors/)
* [Customer paid but order still pending](https://hanzalah-seikhai.vercel.app/blog/stripe-customer-paid-order-still-pending/)
* [Stopping duplicate charges with idempotency keys](https://hanzalah-seikhai.vercel.app/blog/stripe-duplicate-charges-idempotency/)
* [Hire a Stripe developer](https://hanzalah-seikhai.vercel.app/stripe-developer/)
* [Free Stripe webhook signature checker](https://hanzalah-seikhai.vercel.app/tools/stripe-webhook-signature-checker/)

## License

MIT. Use the code freely.

Maintained by [Hanzalah Seikhai](https://hanzalah-seikhai.vercel.app/), 2x Stripe certified freelance Stripe developer for webhooks, subscriptions, Connect and other payment gateway integrations. [Hire me on Upwork](https://www.upwork.com/freelancers/~01b3e216db1f39f00b).
