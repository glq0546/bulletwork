---
title: "I Built a Free Credit Card Statement Decoder — Here's How It Works (and Why DRI*ADOBE Is Not a Scam)"
published: true
tags: programming, api, cloudflare, payments
canonical_url: https://charge-decode.vercel.app
---

Have you ever checked your credit card statement on a quiet Sunday morning, only to freeze at a cryptic charge like:

**`DRI*ADOBE CREATIVE CLOUD $59.99`** or **`DRI*ADOBE SYSTEMS`**

Your first thought: *"I've been hacked. Who is DRI? I never bought anything from them!"*

I've been there. So I built a free tool to decode these statements in 2 seconds. No sign-ups, no fees — just a clean database of billing descriptors mapped back to real brands.

---

## The Problem: Cryptic Billing Descriptors

In the payments industry, these cryptic charges are called **"billing descriptors."** They're the text that appears on your bank statement when a merchant processes a transaction.

The problem? The descriptor often doesn't match the consumer-facing brand.

- You buy from Adobe → you see `DRI*ADOBE CREATIVE CLOUD`
- You buy from Netflix via PayPal → you see `PAYPAL *NETFLIX`
- You buy from a SaaS tool on FastSpring → you see `FS*TOOLNAME`

This disconnect creates two massive problems:
1. **Consumer confusion** — chargebacks spike because people don't recognize the charge
2. **Merchant risk** — when consumers file disputes, merchants lose money + get hit with penalty fees

---

## The Solution: A Simple Lookup API

I built a public tool at **[ChargeDecode](https://charge-decode.vercel.app)** that maps these cryptic billing descriptors back to the real brand, customer service numbers, and refund pages.

### The Tech Stack

| Layer | Technology | Why |
|-------|------------|-----|
| Frontend | Static HTML + Tailwind CSS | Fast, zero dependencies, deploy anywhere |
| Hosting | Vercel | Free tier, global CDN, automatic HTTPS |
| Data Layer | Static JSON of billing descriptors | 35+ merchants indexed, instant lookup |
| Dispute Letter Generation | AI (via Cloudflare Worker) | Generates legally-vetted dispute letters in 2 seconds |

---

## Case Study: DRI*ADOBE CREATIVE CLOUD

### What is "DRI*"?
**`DRI`** stands for **Digital River** — a global payment gateway and licensed Merchant of Record (MoR). Tech giants like Adobe, Microsoft, Kaspersky, and Lenovo outsource their global subscription management to Digital River.

### Why $59.99?
On a credit card, `$59.99` (plus local tax) is the standard monthly rate for the **Adobe Creative Cloud All Apps plan**.

Three scenarios explain 90% of these charges:
1. Active subscription
2. Free trial rollover
3. Family member purchase

### Why You Should NOT Immediately Dispute
When you file an accidental dispute ("friendly fraud"):
- The bank charges the merchant a penalty fee ($15–$50 per transaction)
- Adobe's automated system blacklists your card
- Your Adobe ID gets permanently locked

### How to Get a Refund (The Safe Way)
1. Search your email inboxes for `$59.99` to find the original receipt
2. Log into your Adobe account and start a live chat with billing support
3. Explain it was an accidental trial rollover
4. In 90% of cases, Adobe issues a full refund immediately

---

## The Architecture Behind ChargeDecode

### Static Data, Dynamic Lookup
```json
{
  "prefix": "DRI*",
  "brand": "Adobe",
  "merchant_of_record": "Digital River",
  "typical_amount": "$59.99",
  "refund_path": "Contact Adobe billing directly",
  "dispute_code": "No authorization",
  "legal_basis": "FCBA 60-day window"
}
```
