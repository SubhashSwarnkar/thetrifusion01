---
title: "Per-Seat App Subscriptions for Teams: India Guide 2026"
meta_description: "Apple now sells app seats to teams of up to 100. How Indian B2B apps should price seats across iOS, Android and web, with fees, rules and a rollout plan."
slug: "apple-group-purchases-per-seat-app-subscriptions-india-2026"
date: "2026-12-16"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ios-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/services/android-app-development"
  - "https://thetrifusion.in/services/software-development"
target_query: "per seat subscription for mobile app India"
sources:
  - "https://techcrunch.com/2026/12/15/apple-expands-the-app-stores-business-model-by-letting-devs-offer-group-subscriptions/"
  - "https://developer.apple.com/news/scale-subscriptions-with-group-purchases"
  - "https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app"
  - "https://developer.apple.com/news/migrate-users-with-app-replacement"
  - "https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.superseded-application-identifiers"
  - "https://developer.apple.com/app-store/review/guidelines/"
  - "https://developer.apple.com/app-store/subscriptions/"
  - "https://developer.apple.com/app-store/small-business-program/"
  - "https://developer.apple.com/custom-apps/"
  - "https://developer.android.com/blog/posts/driving-growth-on-google-play-the-next-era-of-subscriptions"
  - "https://support.google.com/googleplay/android-developer/answer/112622?hl=en"
  - "https://support.google.com/googleplay/android-developer/answer/13821247?hl=en"
  - "https://support.google.com/googleplay/android-developer/answer/9858738?hl=en"
  - "https://theprint.in/judiciary/what-is-the-antitrust-case-against-apple-why-has-delhi-hc-allowed-cci-probe-but-paused-final-order/2934606/"
  - "https://www.npci.org.in/product/autopay"
  - "https://thetrifusion.in/services/ios-app-development"
  - "https://thetrifusion.in/pricing"
---

# Per-Seat App Subscriptions for Teams: India Guide 2026

*By TheTriFusion team · 16 December 2026*

**Short answer:** Apple now lets one buyer pay for up to 100 seats of an app subscription. Indian B2B apps should use it for small iPhone teams, bill companies directly with GST invoices, use Play billing on Android, and run one seat server. TheTriFusion builds this in Jaipur.

If you run a field-sales app, a coaching app, a clinic tool or any "software for teams" product in India, this week's App Store change affects how you charge. This guide explains what Apple launched, what it does not fix for Indian buyers, and how to design one seat system for iPhone, Android and web. If you want a team to build it, our [iOS app development team in Jaipur](https://thetrifusion.in/services/ios-app-development) does this work end to end.

---

## What Apple launched this week

On 14 December 2026 Apple switched on **Group Purchases** for auto-renewable subscriptions. One person can now buy several seats of an app's subscription in a single in-app purchase and invite others to use them. Each member joins with their own Apple Account ([Apple Developer News](https://developer.apple.com/news/scale-subscriptions-with-group-purchases)). TechCrunch described the move as Apple turning the App Store into a place where developers can sell to "teams and businesses, not just individual consumers" ([TechCrunch](https://techcrunch.com/2026/12/15/apple-expands-the-app-stores-business-model-by-letting-devs-offer-group-subscriptions/)).

The details that matter for product and pricing decisions, all from Apple's documentation:

- **No new product type.** A seat purchase uses the same product ID as an individual subscription, so one subscription can be sold both ways ([Apple StoreKit docs](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app)).
- **Up to 100 people per group**, including the buyer, who always holds the first seat (same source).
- **The buyer pays for every seat**, filled or empty, and all seats renew together on one date. Seats can be added at any time, but the group can only be made smaller at the next renewal (same source).
- **Pricing:** one per-seat price, or up to five volume discount tiers ([Apple Developer News](https://developer.apple.com/news/scale-subscriptions-with-group-purchases)).
- **On by default.** Multiseat purchases are switched on in App Store Connect unless you changed the setting. To show seat pricing in your app you need StoreKit 2 and Xcode 27.3 or later (same source).
- **Offer codes do not work for groups**, though other subscription offers do. With Family Sharing on, only the buyer can share access with family ([Apple StoreKit docs](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app)).

There is also a second route called **Volume Purchasing**. An organisation buys seats in Apple Business or Apple School Manager and assigns them to staff through device management, with no group size limit (same source). Apple Business is not available in every country, so confirm it is offered in India for your buyer before you plan around it ([Apple](https://developer.apple.com/custom-apps/)).

Apple announced a related feature on the same day: **App Replacement**. We cover it later, because it matters for any Indian business stuck with an old app.

## Why Indian app owners should care, and where it stops

The upside is simple. Until now, if a Jaipur CA firm wanted ten staff on your iPhone app, you either created fixed "Team of 10" products or sent the firm to your website to pay. Now the partner can buy ten seats inside the app and invite the team.

Four Indian realities limit what this solves on its own:

1. **iPhone is a minority platform here.** ThePrint, reporting on the Delhi High Court hearing in May 2026, put Apple's iPhone share in India at around 9% ([ThePrint](https://theprint.in/judiciary/what-is-the-antitrust-case-against-apple-why-has-delhi-hc-allowed-cci-probe-but-paused-final-order/2934606/)). A team of ten in Jaipur or Jodhpur will usually include Android users, so an Apple-only seat plan leaves most of the team out.
2. **Apple-hosted invitations stay inside Apple.** With Apple-hosted invites, every member needs an Apple Account in the buyer's country and must accept on an Apple device. If you want Android or web users in the same group, you must use developer-hosted invitations and keep the seat records yourself ([Apple StoreKit docs](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app)).
3. **Google Play's equivalent is not generally available yet.** Google announced Multi-Quantity Subscription Purchase in September 2026, so one buyer could assign seats to a team. It said many of the new features were in an Early Access Program or still rolling out ([Android Developers Blog](https://developer.android.com/blog/posts/driving-growth-on-google-play-the-next-era-of-subscriptions)). Check your Play Console before you promise Android seat billing to customers.
4. **Store payment rules in India are still in dispute.** The CCI's probe into Apple's in-app payment rules began with a December 2021 complaint; in May 2026 the Delhi High Court let it continue but recorded that no final order would be passed before the July hearing ([ThePrint](https://theprint.in/judiciary/what-is-the-antitrust-case-against-apple-why-has-delhi-hc-allowed-cci-probe-but-paused-final-order/2934606/)). Check for later developments before you lock in a billing design, and keep billing logic easy to change.

For most Indian B2B apps, the answer is not "Apple" or "web" but a design where **every payment route feeds one seat system**.

## Your options for selling seats in 2026

| Route | Who buys | How seats reach users | Store fee (see next section) | Best fit |
|---|---|---|---|---|
| Apple Group Purchases (in-app) | A team lead or owner on iPhone/iPad | Invites, Apple-hosted or your own | Apple commission | Small teams, coaches, clinics, agencies that pay by card or UPI in the App Store |
| Apple Volume Purchasing | An organisation in Apple Business or Apple School Manager | Admin assigns through device management | Apple commission | Companies and schools that already manage iPhones centrally |
| Google Play subscriptions | Android user in-app | One subscription per user today; multi-quantity in early access | Play service fee, or Play fee minus 4% with user choice billing in India | Android-first products |
| Direct billing (web, invoice, UPI AutoPay, NEFT) | A company, often with a GSTIN and purchase order | Admin adds users in your web panel; users sign in on any device | No store fee; payment gateway fee only | Mid-size and large company deals |

### The App Store rules that decide which route you may use

Read these guidelines first; getting them wrong is a common rejection reason.

- **3.1.1 / 3.1.2:** Selling digital features or a SaaS subscription inside an iOS app means using in-app purchase. Apple lists "software as a service" as an acceptable auto-renewable subscription ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).
- **3.1.3(b) Multiplatform Services:** Users can access a subscription bought on your website, as long as those items are *also available as in-app purchases* inside the app (same source).
- **3.1.3(c) Enterprise Services:** If your app is **only** sold directly by you to organisations or groups for their employees or students, enterprise users can access what they bought elsewhere. "Consumer, single user, or family sales must use in-app purchase" (same source).

In practice, this means:

- **Pure B2B product, sold only to companies?** You can usually bill outside the App Store under 3.1.3(c), and the iOS app becomes a sign-in client.
- **Anyone, including individuals, can subscribe?** You need in-app purchase on iOS. Web billing can sit alongside it under 3.1.3(b), and Group Purchases is now the clean way to sell team seats inside the app.
- **Physical goods or services used outside the app** (deliveries, bookings, field visits) are a different case. Those must *not* use in-app purchase under 3.1.3(e) (same source).

On Android, Google's Payments policy says Play-distributed apps that accept payment for in-app features or services, explicitly including "business productivity software", must use Google Play's billing system unless a listed exception applies ([Google Play Payments policy](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en)). In India you can also offer user choice billing alongside Play billing ([Google Play Help](https://support.google.com/googleplay/android-developer/answer/13821247?hl=en)). If your Android app takes no payment at all and only signs users in to a company account, get your developer to check the current policy wording before launch.

## The money: what you actually keep per seat

The fee rules, as published today:

- **Apple, standard:** in a subscriber's first year you receive 70% of the price at each billing cycle, rising to 85% after a year of paid service ([Apple](https://developer.apple.com/app-store/subscriptions/)).
- **Apple Small Business Program:** developers with up to US$1 million in proceeds in the prior calendar year (and new developers) pay a 15% commission ([Apple](https://developer.apple.com/app-store/small-business-program/)), so you receive 85% from the start ([Apple](https://developer.apple.com/app-store/subscriptions/)).
- **Google Play, India:** India is not yet on Google's new regional fee table, so auto-renewing subscriptions currently carry a 15% service fee. With user choice billing, the fee on those transactions is 4% lower ([Google Play Help](https://support.google.com/googleplay/android-developer/answer/112622?hl=en)).

Here is an **illustrative** example: a team of 10 seats at roughly ₹499 per seat per month, so about ₹4,990 a month in gross sales. It ignores GST, currency rounding and Apple's exact price points.

| Route | Fee applied | You receive per month (approx.) |
|---|---|---|
| Apple, standard, subscriber's first year | 30% | ₹3,493 |
| Apple, standard, after one year of paid service | 15% | ₹4,242 |
| Apple Small Business Program | 15% | ₹4,242 |
| Google Play subscription (India) | 15% | ₹4,242 |
| Google Play user choice billing (India) | 11%, plus your gateway's fee | about ₹4,441 before the gateway fee |
| Direct billing (company deals) | Gateway fee only | Highest, but you run billing yourself |

Two takeaways. If you qualify for the Small Business Program and have not enrolled, the jump from 70% to 85% is the easiest money you will recover. And direct billing is not free: you run invoices, failed payments and refunds yourself, which the stores handle for in-app subscriptions.

### Designing seat tiers in rupees

Apple allows up to five volume tiers ([Apple Developer News](https://developer.apple.com/news/scale-subscriptions-with-group-purchases)). A starting structure that suits many Indian SME buyers (our opinion, not a rule):

- **1–4 seats:** full price. These buyers compare you with doing it on WhatsApp and Excel.
- **5–19 seats:** a modest discount. This is the typical office or branch team.
- **20–49 seats:** a bigger discount. Multi-branch firms and coaching institutes with several batches.
- **50–100 seats:** your best in-app price, plus a visible "Talk to us for 100+ seats" link to a sales contact where the guidelines allow it.

Keep rupee prices identical, or explainably close, across iOS, Android and web. Indian buyers compare quotes, and a team lead who finds the web price cheaper will ask why.

## Architecture: one seat server, three payment doors

Most projects go wrong here. Teams check the receipt on the phone and later cannot tell who owns which seat. Build it the other way round.

### 1. Make your server the source of truth

Create an entitlement service with at least these records: **organisation** (or group), **seat**, **user**, **plan**, and **source** (Apple, Google, web or invoice). Every client, whether iPhone, Android or browser, asks the server "what can this user access?" and never decides access on its own.

### 2. Connect Apple correctly

- Grant access when the subscription transaction arrives, and follow each group through its life cycle with **App Store Server Notifications V2** and the App Store Server API ([Apple StoreKit docs](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app)).
- Apple says group membership does not decide access; transactions do. Apps that only unlock features do not need membership data at all (same source).
- If your app has a shared team space, such as common folders or a shared lead list, you can ask the buyer to share group visibility. Apple asks you not to ask repeatedly, and your team features must still work if they say no (same source).

### 3. Choose Apple-hosted or developer-hosted invitations

| | Apple-hosted invitations | Developer-hosted invitations |
|---|---|---|
| Who builds the invite flow | Apple | You |
| Members can accept on | Apple devices, same country storefront as the buyer | Any platform, any storefront |
| Who keeps the seat record | Apple | Your server, and you must keep Apple's seat count updated through the App Store Server API |
| Extra obligations | Fewer | You must make sure only age-appropriate users join, at minimum by using Apple's age range API on Apple platforms |
| Best for | iPhone-only teams, quick launch | Mixed iPhone + Android + web teams, which is most Indian teams |

All of the above is from [Apple's multiseat documentation](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app). The setting applies to new purchases only. Existing groups keep their original model, so your code must support both once you switch (same source).

### 4. Add Android and web doors to the same server

Android users subscribe through Play billing or sign in to a company-paid seat; web buyers pay through your gateway or by invoice. All three write to the same seat table, so a Jaipur team lead can pay on iPhone while an Android colleague signs in with an email invite.

### 5. Plan for UPI AutoPay limits on direct billing

If you bill companies monthly through UPI AutoPay, two NPCI rules shape the plan. Customers get a pre-debit notification at least 24 hours before each debit. The higher ₹1,00,000 limit for debits without extra authentication applies only to credit card bills, mutual funds and insurance; other recurring payments stay at ₹15,000 ([NPCI](https://www.npci.org.in/product/autopay)). For a 40-seat annual plan worth more than ₹15,000 per charge, expect an extra authentication step, or offer invoice and NEFT for annual contracts.

## App Replacement: a cleaner path off your old app

Many Indian businesses have an old iPhone app nobody wants to patch. Rebuilding used to mean publishing a new app and asking users to delete the old one.

Starting with iOS 27.2 and iPadOS 27.2, **App Replacement** lets a new app take over the old app's icon and Home Screen position, and users keep their data and settings. After the user confirms, the system removes the original app ([Apple Developer News](https://developer.apple.com/news/migrate-users-with-app-replacement)). The conditions:

- Both apps must belong to the **same Apple Developer Program account** (same source).
- Both must have "substantively the same primary purpose and functionality" (same source).
- You must request the App Replacement entitlement from Apple and list the old app identifiers in priority order ([Apple docs](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.superseded-application-identifiers)).
- The replacement offer appears only once, on first launch, and Apple asks you to test the full flow in TestFlight before release (same sources).

TechCrunch pointed out that developers could use this to move existing users to a rebuilt app aimed at selling to businesses through group subscriptions ([TechCrunch](https://techcrunch.com/2026/12/15/apple-expands-the-app-stores-business-model-by-letting-devs-offer-group-subscriptions/)). That is exactly the "consumer app to team product" move many Indian SaaS founders are considering.

**The Indian catch:** the same-account rule. Many Indian businesses find their app sits in a freelancer's or former agency's developer account. If that describes you, transfer the app into your company's account first. Our guide on [who owns your app's source code and accounts](https://thetrifusion.in/blog/who-owns-software-source-code-ip-guide-india) explains what to ask for.

## A practical rollout plan (6 to 10 weeks)

For a typical Indian B2B app that already has individual subscriptions:

1. **Week 1 – Know your buyer and settings.** Count recent customers who were individuals, small teams or companies wanting a GST invoice; this decides whether 3.1.3(c) is open to you. Confirm Small Business Program status and your multiseat setting.
2. **Week 2 – Design the seat model.** Who can invite and remove, what happens to a removed member's data, what an admin sees, and which invitation model you use.
3. **Weeks 2–4 – Build the entitlement service.** Organisation, seat, user and source tables, plus App Store Server Notifications V2, Play Real-time Developer Notifications and your payment gateway's webhooks, all idempotent.
4. **Weeks 3–6 – Update the apps.** Seat picker and tier pricing on iOS with StoreKit 2 and Xcode 27.3, a team screen, and invite acceptance. On Android, a sign-in path for company-paid seats.
5. **Weeks 5–7 – Admin panel on web.** Add or remove users, see seat usage, download invoices for direct-billed customers.
6. **Weeks 6–8 – Test the ugly cases.** The buyer cancels, a seat is removed mid-month, a refund comes through, a member leaves, a parent declines an Ask to Buy request, or the group shrinks at renewal.
7. **Weeks 8–10 – Phased launch.** Release to a few friendly customers first, watch support tickets, then open to all.

## Pre-launch checklist

- [ ] Paywall clearly explains what each seat gets and the renewal date (guideline 3.1.2(c) asks you to describe what users get for the price)
- [ ] Per-seat prices consistent across iOS, Android and web
- [ ] Server, not the phone, decides access
- [ ] Group purchaser always keeps seat 1 in your data model
- [ ] Seat reductions apply at renewal, not instantly
- [ ] Removed members lose access promptly; company data stays with the organisation
- [ ] Developer-hosted invites, if used, keep Apple's seat count in sync
- [ ] No in-app "buy cheaper on our website" prompts on the Indian storefront, which guideline 3.1.3 forbids outside listed exceptions
- [ ] Refund and cancellation handling tested for every payment route

## Common mistakes to avoid

- **Launching an iPhone-only team plan in an Android-majority market.** The team lead buys, half the team cannot join, and you get a refund request.
- **Claiming the enterprise exception while also selling to individuals.** Guideline 3.1.3(c) covers apps sold *only* to organisations. Mixed products need in-app purchase available.
- **Building a new app in a different developer account,** then finding App Replacement will not work.

If you are still at the launch stage, our [Play Store and App Store launch checklist for India](https://thetrifusion.in/blog/play-store-app-store-launch-checklist-india-2026) covers accounts, privacy labels, account deletion and tax set-up, which this guide does not repeat.

## What this costs to build

Costs depend on whether you already have subscriptions, a backend and a web panel. For reference, TheTriFusion's published starting prices are **from ₹2,50,000** for a focused iOS MVP, **₹5,00,000** for the Standard iOS tier with API and web admin, and **₹9,00,000** for the Premium tier with a shared iOS + Android app ([TheTriFusion pricing](https://thetrifusion.in/pricing)). Prices are ex-GST and confirmed after discovery. Adding seat billing to an existing app is usually a scoped module, not a full rebuild. Our [module-by-module custom software cost guide](https://thetrifusion.in/blog/custom-software-development-cost-india-module-by-module) shows how we break such estimates down.

## FAQ

### What are Apple Group Purchases?

A way for one person to buy multiple seats of an auto-renewable app subscription in a single in-app purchase and invite others to use them. It launched on 14 December 2026, with up to 100 people per group, including the buyer ([Apple](https://developer.apple.com/news/scale-subscriptions-with-group-purchases), [Apple docs](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app)).

### Can Indian developers use Group Purchases now?

It is a global App Store feature and is on by default in App Store Connect. To show seat pricing in your own app you need StoreKit 2 and Xcode 27.3 or later, and the full multiseat API needs iOS 27.3 or later on the device ([Apple](https://developer.apple.com/news/scale-subscriptions-with-group-purchases), [Apple docs](https://developer.apple.com/documentation/storekit/supporting-multiseat-purchases-in-your-app)).

### Can Android users join an iPhone group subscription?

Not with Apple-hosted invitations, which require an Apple Account and acceptance on an Apple device. With developer-hosted invitations, members can accept on any platform, but your server must manage their access (same source).

### Does Google Play support per-seat subscriptions?

Google announced Multi-Quantity Subscription Purchase in September 2026 but said many of the new features were in early access or still rolling out ([Android Developers Blog](https://developer.android.com/blog/posts/driving-growth-on-google-play-the-next-era-of-subscriptions)). Check availability in your Play Console.

### Can a B2B app avoid Apple's commission?

Only in specific cases. If the app is sold only by you to organisations for their employees or students, guideline 3.1.3(c) lets those users access what was bought outside the app. Consumer, single-user or family sales must use in-app purchase ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)).

### How much commission does Apple take on subscriptions?

Under standard terms, 30% in a subscriber's first year and 15% after a year of paid service. Developers in the Small Business Program pay 15% from the start ([Apple](https://developer.apple.com/app-store/subscriptions/), [Apple](https://developer.apple.com/app-store/small-business-program/)).

### Can TheTriFusion add seat billing to our existing app?

Yes. We work with existing Swift, React Native and Flutter apps, and keep the developer accounts in your company's name. We usually start by reviewing your current subscription code, backend and store settings, then send a written scope.

## How TheTriFusion can help

We are a Jaipur-based team building iPhone, Android and web products for Indian businesses. For team subscriptions, a typical engagement covers the seat model, an entitlement server shared by iOS, Android and web, StoreKit 2 seat pricing, a team admin panel, store compliance review and a tested launch. We also handle App Replacement when you rebuild an old app. We are not lawyers or tax advisers, so take GST and contract questions to your CA.

If Apple's change has you rethinking how you charge teams, start with our [iOS app development services](https://thetrifusion.in/services/ios-app-development), or our broader [mobile app development services for iOS and Android](https://thetrifusion.in/services/mobile-app-development). You can also WhatsApp or call us on **+91 63781 33780**, or email contact@thetrifusion.in to request a quote.
