// Express Stripe webhook. The webhook route must get the raw body.
const express = require('express')
const Stripe = require('stripe')

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const app = express()

// Register this BEFORE app.use(express.json()), or the body is parsed and the signature fails.
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), (req, res) => {
  let event
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    return res.status(400).send(`Webhook signature failed: ${err.message}`)
  }

  if (event.type === 'payment_intent.succeeded') {
    const pi = event.data.object
    // Mark order paid using pi.metadata.orderId. Check event.id first so retries do nothing.
  }
  if (event.type === 'payment_intent.payment_failed') {
    // Keep the order pending and tell the customer
  }

  res.json({ received: true })
})

app.use(express.json())
app.listen(3000, () => console.log('Listening on 3000'))
