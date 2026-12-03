// PayPal webhook with signature verification (Express)
// PayPal has no local secret check like Stripe. You call verify-webhook-signature with the headers.
const express = require('express')
const app = express()
app.use(express.json())

const BASE = process.env.PAYPAL_ENV === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com'

async function token() {
  const auth = Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_SECRET}`).toString('base64')
  const r = await fetch(`${BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
  })
  return (await r.json()).access_token
}

app.post('/webhooks/paypal', async (req, res) => {
  const h = req.headers
  const r = await fetch(`${BASE}/v1/notifications/verify-webhook-signature`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      auth_algo: h['paypal-auth-algo'],
      cert_url: h['paypal-cert-url'],
      transmission_id: h['paypal-transmission-id'],
      transmission_sig: h['paypal-transmission-sig'],
      transmission_time: h['paypal-transmission-time'],
      webhook_id: process.env.PAYPAL_WEBHOOK_ID, // the ID of THIS webhook in the PayPal dashboard
      webhook_event: req.body,
    }),
  })
  const { verification_status } = await r.json()
  if (verification_status !== 'SUCCESS') return res.sendStatus(400)

  if (req.body.event_type === 'PAYMENT.CAPTURE.COMPLETED') {
    // mark order paid, skip if req.body.id already handled
  }
  res.sendStatus(200)
})

app.listen(3000)
