<?php
// app/Http/Controllers/StripeWebhookController.php
// Route: Route::post('/stripe/webhook', StripeWebhookController::class);
// Exclude 'stripe/webhook' from CSRF (bootstrap/app.php validateCsrfTokens except, or VerifyCsrfToken $except).
// If you use Laravel Cashier, extend Laravel\Cashier\Http\Controllers\WebhookController instead.

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Stripe\Exception\SignatureVerificationException;
use Stripe\Webhook;

class StripeWebhookController extends Controller
{
    public function __invoke(Request $request)
    {
        try {
            // getContent() is the raw body. Do not use $request->all() here.
            $event = Webhook::constructEvent(
                $request->getContent(),
                $request->header('Stripe-Signature'),
                config('services.stripe.webhook_secret')
            );
        } catch (\UnexpectedValueException | SignatureVerificationException $e) {
            return response('Invalid signature', 400);
        }

        // Idempotency: Stripe can send the same event more than once.
        if (! Cache::add('stripe_event_'.$event->id, true, now()->addDays(3))) {
            return response()->json(['received' => true]);
        }

        switch ($event->type) {
            case 'checkout.session.completed':
                $session = $event->data->object;
                // Order::whereKey($session->metadata->order_id)->update(['status' => 'paid']);
                break;
            case 'invoice.payment_failed':
                // Notify the customer, mark subscription past_due
                break;
        }

        return response()->json(['received' => true]);
    }
}
