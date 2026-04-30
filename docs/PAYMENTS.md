# Payments

## Provider

Razorpay is used for INR payments.

Main files:

- `src/lib/razorpay.ts`
- `src/app/api/payments/razorpay/order/route.ts`
- `src/app/api/payments/razorpay/webhook/route.ts`

## Payment Types

Planned payment purposes:

- `COURSE`
- `DONATION`
- `PRODUCT`

## Order Flow

```txt
Checkout page
  -> POST /api/payments/razorpay/order
  -> Razorpay order created in INR
  -> frontend opens Razorpay checkout
  -> Razorpay sends webhook
  -> webhook verifies signature
  -> payment record/enrollment/order updated
```

## Webhook Security

Webhook route checks:

```txt
x-razorpay-signature
```

using:

```txt
RAZORPAY_WEBHOOK_SECRET
```

Do not trust payment success from the browser alone. Final payment status must
come from Razorpay webhook verification.

## Donation Rule

Donation pages must clearly say:

```txt
This donation is not for zakat.
```

## Next Payment Tasks

- Add frontend Razorpay checkout script.
- Enroll student after successful course payment.
- Add product order tables for books and planners.

## Current Admin Features

- Payment records are created by the Razorpay order API.
- Captured payments are marked `PAID` by webhook.
- Failed payments are marked `FAILED` by webhook.
- Admin can manually set payment status.
- Admin can add validation notes.
- Admin can see pending, paid, failed, and refunded counts.
