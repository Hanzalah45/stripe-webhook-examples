// app/api/stripe/webhook/route.js
// Next.js App Router Stripe webhook with signature check and idempotency.
import Stripe from 'stripe'

export const runtime = 'nodejs' // the Edge runtime changes the body, keep Node
export const dynamic = 'force-dynamic'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export async function POST(req) {
  // Read the RAW body. req.json() breaks the signature.
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  let event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    return new Response(`Webhook signature failed: ${err.message}`, { status: 400 })
  }

  // Idempotency: Stripe retries, so skip events you already handled.
  // if (await db.processedEvent.findUnique({ where: { id: event.id } })) return Response.json({ received: true })

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object
      // Mark the order paid using session.metadata.orderId or session.client_reference_id
      break
    }
    case 'invoice.paid':
      // Extend the subscription period
      break
    case 'invoice.payment_failed':
      // Flag the account, email the customer
      break
    case 'customer.subscription.deleted':
      // Remove access
      break
    default:
      break
  }

  // await db.processedEvent.create({ data: { id: event.id } })
  return Response.json({ received: true })
}
