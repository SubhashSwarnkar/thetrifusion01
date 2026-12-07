---
title: "EV Charger Not Working in India? Fixes and Refunds"
meta_description: "Public EV charger won't start, stops early or took your UPI money? A symptom-by-symptom fix guide for Indian drivers, plus the right refund route."
slug: "ev-charger-not-working-india-payment-deducted-troubleshooting"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
target_query: "EV charger not working India / EV charging payment deducted but not charging"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693"
  - "https://www.rbi.org.in/Scripts/FAQDisplay.aspx?Id=153"
  - "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11946&Mode=0"
  - "https://consumerhelpline.gov.in/public/"
  - "https://www.credonomics.in/research/watch/npci-upi-dispute-reason-codes-effective-25-november-2026"
  - "https://en.wikipedia.org/wiki/SAE_J1772"
  - "https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
---

# Public EV Charger Not Working? A Driver's Fix-and-Refund Guide for India

**Short answer:** This guide groups public charger failures into six symptoms: no start, a DC stop within a minute, money debited with no session, a rejected RFID card, an early stop, or slow charging. TheTriFusion, a Jaipur team that builds charging apps and back offices, explains each symptom, what to try at the charger, and the right refund route.

We build charging software for operators through our [EV charging app development](https://thetrifusion.in/services/ev-charging-app-development) work, so we know the status messages, stop reasons and payment records an operator's back office holds. This guide brings that view to the driver: what to try, what to write down, and who has to give your money back.

## The first five minutes: a decision tree

Start with what you can see. App messages like "Something went wrong" are often generic; the symptom tells you more.

```text
Plugged in?
 ├─ Nothing happens / screen says "Preparing" forever ──► Symptom 1 (handshake)
 ├─ DC: starts, clicks, stops within ~1 min ───────────► Symptom 2 (CableCheck)
 └─ Session started?
     ├─ No, but money left your account ────────────────► Symptom 3 (payment)
     ├─ No, card/RFID tapped and refused ───────────────► Symptom 4 (authorisation)
     └─ Yes
         ├─ Stopped before you asked it to ─────────────► Symptom 5 (early stop)
         └─ Running, but kW far below the sticker ──────► Symptom 6 (slow charging)
```

One rule applies to every branch: **do not pay again until you know what happened to the first payment.** A second payment turns one refund into two.

## Symptom 1: Plugged in, nothing happens

### What is going on underneath

On AC charging (Type 2, and the control-pilot logic CCS2 cars also use), the charger and the car first talk over a single signal wire, the **control pilot (CP)**. The charger puts +12 V on it. The car pulls that voltage down through resistors to say "I'm here" and then "I'm ready". The charger reads the voltage and acts on it ([SAE J1772 / IEC 61851 pilot states](https://en.wikipedia.org/wiki/SAE_J1772); engineers, see our [control-pilot guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india)):

| Pilot state | CP voltage | Meaning | What you notice |
|---|---|---|---|
| A | +12 V | No vehicle connected | Charger shows "Available" |
| B | +9 V | Vehicle detected, not asking for power | "Preparing", "Connected" or "Waiting for vehicle" |
| C | +6 V | Vehicle ready, charging allowed | Session starts, contactor clicks |
| D | +3 V | Ready, ventilation needed | Rare on modern cars |
| E | 0 V | No power / shut off | Dead screen or "Unavailable" |
| F | −12 V | Error | "Faulted" or a red light |

A 1 kHz square wave on the same wire tells the car its maximum current ([same source](https://en.wikipedia.org/wiki/SAE_J1772)).

For you, one point matters: **a charger stuck in "Preparing" usually means it sees the car (state B), but the car has not moved to state C.** That is often a car-side decision, not a broken charger.

### Causes and fixes, most likely first

1. **The car is told to wait.** Scheduled charging, a charge limit already reached, or an "off-peak only" setting keeps the car in state B. Check the car's charging menu or app first. It takes 30 seconds and is the most common cause.
2. **The connector is not fully latched.** The proximity pin tells the car a plug is present and what rating it has. A half-seated plug can stop the session starting. Unplug it, check the pins for dirt or water, and push it in until it locks.
3. **The car has not been unlocked or woken.** Some cars won't start charging while locked or asleep. Unlock it and try again.
4. **The charger is "Unavailable" or "Faulted".** In OCPP, the protocol most Indian operators use, "Unavailable" and "Faulted" are the two inoperative states ([OCPP 1.6 specification](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). A faulted charger needs the operator. Report it and move to another connector.
5. **The site has a power cut or a tripped breaker.** Dark screens on every unit point here; nothing you do at the plug will help.

## Symptom 2: DC charger starts, then stops within a minute

### What is going on underneath

A CCS2 DC session has a safety step before the battery is connected. In **CableCheck**, the charger puts a test voltage on the DC cable while the car's battery contactors are still open. An **insulation monitoring device (IMD)** then measures how well DC+ and DC− are insulated from earth ([Mecofe, CCS DC CableCheck and PreCharge](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge)). The test voltage depends on the car. In Mecofe's worked example, a car reporting a 400 V maximum is tested at 450 V on a 1,000 V charger ([same source](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge)).

If insulation resistance is below the threshold (100 kΩ in the 2023 edition; 100 Ω/V in the 2014 edition), the result is **Fault** and the session ends. If the charger never gets a result, the car gives up; Mecofe lists a car-side timeout of about 40 seconds for the CableCheck loop ([same source](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge)). Then comes **PreCharge**, where the charger raises the cable voltage to match the pack before the car closes its contactors. That step can fail as well.

From the driver's seat: fans spin, a click, then "Charging stopped" or "Insulation fault" before any kWh are added.

### The diagnostic trick: compare across cars and chargers

The same source's failure table translates into a pattern drivers can use ([Mecofe](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge)):

| What you observe | Likely location of the fault | What to do |
|---|---|---|
| This charger fails for you, and other cars also fail on it | Charger cable or output | Use another charger; report the unit with its ID |
| This charger fails only for your car model; other cars charge fine | The car's inlet, or the car's own monitor interfering | Try a different charger brand; if it repeats, book a service visit |
| Your car fails on several different chargers | Your car's inlet or high-voltage system | Stop retrying and take it to the service centre |
| Loops on "preparing" and times out, no fault shown | Charger never finished the test (IMD or power-module issue) | Report it to the operator; one unplug-and-retry is fine |

**Our advice (engineering judgement, not a standard):** retry once with a full unplug, after checking the gun and inlet for water or debris. After two Faults, stop. Repeated retries won't fix an insulation fault. If the fault follows your car from charger to charger, the car needs inspection, not more attempts.

## Symptom 3: Money debited, session not started

Two different situations get mixed up here. Open your UPI app and check the transaction status. The status decides which rules apply.

### Case A: UPI shows "Failed" or "Pending", but your account is debited

This is a **failed transaction** under RBI's turnaround-time (TAT) framework. For a UPI payment to a merchant where the "account [is] debited but transaction confirmation not received at merchant location", the bank must auto-reverse within **T+5 days**. If it is late, it pays **₹100 per day** of delay. T is the calendar date of the transaction, and compensation must be credited without you having to claim it ([RBI TAT circular, 20 Sep 2019](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693)).

What to do: wait, don't pay again, and save the UTR (the 12-digit UPI reference). If nothing has arrived after T+5, raise it in your UPI app. RBI required payment system operators and participants to offer online dispute systems for failed transactions ([RBI ODR circular, 6 Aug 2020](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11946&Mode=0)).

### Case B: UPI shows "Success", but the charger never started

Here the payment worked. The operator, or its payment gateway, received your money. The TAT auto-reversal **does not cover this case**, because the transaction did not fail. What failed is the service. The operator owes you a refund under its own policy, and that is a different route:

1. **Raise it with the operator first**, in the app (session history → report issue) or on the helpline. Under the Ministry of Power's 2024 EV charging guidelines, public stations must prominently display the operator's customer care number ([MoP Guidelines 2024, Annexure II, Checklist B](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Photograph that board.
2. **If the operator stalls, dispute it through your UPI app or bank.** A secondary summary reports that, from 25 November 2026, NPCI's dispute system (URCS) has a separate reason code for "goods/services not provided or received"; we could not open NPCI's own circular to confirm. Even so, it is a back-office change for banks and apps, not a new customer refund deadline ([CredoNomics summary of NPCI OC 240/2026-27](https://www.credonomics.in/research/watch/npci-upi-dispute-reason-codes-effective-25-november-2026)).
3. **Escalate to the National Consumer Helpline** about the operator (see the escalation ladder below).

### Case C: you paid from the operator's in-app wallet

No bank money moved during the session, so the TAT rules don't apply. Ask the operator to re-credit the wallet. If the wallet issuer is a non-bank prepaid payment instrument (PPI) issuer, it falls under RBI's ombudsman scheme ([RB-IOS 2026 FAQ](https://www.rbi.org.in/Scripts/FAQDisplay.aspx?Id=153)). Some charging wallets may be closed-loop credits outside that scheme; if yours is, the operator and consumer channels are your route.

Operators: the design side of these cases (dynamic QR, pre-authorisation, reconciliation) is covered in our [EV charging payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).

## Symptom 4: RFID card or app ID rejected

When you tap a card, the charger checks the ID with the operator's back office, or with a local list if it is offline. OCPP 1.6 defines the possible answers ([OCPP 1.6 specification, AuthorizationStatus](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)):

| Answer | Spec meaning | Typical real-world cause | Fix |
|---|---|---|---|
| Invalid | Identifier is unknown | Card belongs to another network, or a new card not yet activated | Start from the app or UPI QR instead; activate the card |
| Blocked | Identifier has been blocked | Low or negative balance, card reported lost, account on hold | Top up or call the operator |
| Expired | Identifier has expired | Card or subscription validity ended | Renew it in the app |
| ConcurrentTx | Already in another transaction | A previous session never closed in the back office | Ask the operator to close the stale session |

**ConcurrentTx** catches drivers out. If your last session ended badly, for example in a power cut, the back office may still think it is running. Your card is then refused everywhere on that network until support closes the old session.

## Symptom 5: Session stops before you asked

When a session ends, an OCPP 1.6 charger reports a **stop reason** to the operator ([OCPP 1.6 specification, Reason](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). You don't see it. The operator does, so ask for it by name (operators: see our [OCPP fault-codes guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india)).

| Stop reason (OCPP 1.6) | Spec meaning | Who is usually responsible |
|---|---|---|
| EVDisconnected | Cable disconnected or vehicle moved away | Usually the car or the user, but check for a loose latch |
| Local | Stopped at the charger, e.g. a stop button or card tap | User, or someone else at the site |
| Remote | Stopped by the back office | App stop, operator action, or a prepaid limit (if the operator stops sessions that way) |
| PowerLoss | Complete loss of power | Site supply; refund for undelivered energy is fair |
| EmergencyStop | Emergency stop button used | Site staff or a safety event |
| HardReset / SoftReset / Reboot | Charger restarted | Charger or operator; not your fault |
| DeAuthorized | Stopped because of the authorisation result at session start | Account or ID problem |

If the car hit its own charge or battery-temperature limit, the charger may show **SuspendedEV**. That means the EVSE is ready to deliver energy but the contactor is open, for example because the EV is not ready ([OCPP 1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). The charger is working. The car has paused.

## Symptom 6: Charging, but far slower than the sticker

The sticker shows the charger's maximum. Your actual rate is the lowest of several limits, and the charger is only one of them.

1. **The car's acceptance limit.** On AC, the car's onboard charger does the AC-to-DC conversion, so it sets the ceiling.
2. **State of charge.** DC power tapers sharply as the battery fills, so charging from 80% to 100% is slow on any charger.
3. **Battery temperature.** A hot pack after highway driving in May, or a cold one on a December morning in north India, is often limited by the car's battery management.
4. **Power sharing.** Many dual-gun DC units split one power stage between two connectors. If the other gun is in use, you get part of the output.
5. **Site load management or heat derating.** The operator may cap a site to stay inside its sanctioned load, and a hot charger can derate.

**Worked example (our own illustrative calculation, not a measured result):** you plug into a "22 kW AC" charger with a car whose onboard charger is rated 7.2 kW. The most you can get is about 7.2 kW. Adding 30 kWh takes roughly 30 ÷ 7.2 ≈ 4.2 hours, not the 30 ÷ 22 ≈ 1.4 hours the sticker suggests. Nothing is broken. The car is the bottleneck. We cover charging curves and real kW figures in detail in [how long EV charging takes in India](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve).

When is it a real fault? The MoP 2024 guidelines require public stations to display charger types with **kW capacity**, plus rates per unit and service charges ([MoP Guidelines 2024, clauses 10(3) and 12(2)](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Suppose your car accepts more than the displayed rating, your state of charge is low, the battery is at a mild temperature, no other gun is in use, and you still get a fraction of the rating. Report it with a screenshot of the kW reading.

## Before you drive away: the evidence checklist

Two minutes here can make a refund much easier:

- [ ] Charger ID and connector number (sticker or QR on the unit)
- [ ] Photo of the charger screen showing any error text
- [ ] Photo of the operator's displayed customer-care number
- [ ] UPI UTR or card/wallet transaction ID, with amount and time
- [ ] Screenshot of the UPI app status (Failed, Pending or Success), which tells you whether you are in Case A or B
- [ ] App session ID, start/stop time and kWh shown, if a session existed
- [ ] Your car's SoC before and after, from the car's display
- [ ] Whether other cars charged on that unit (useful for Symptom 2)

## Where to complain, in order

Each channel covers a different party; the wrong one wastes weeks.

| Step | Channel | Covers | Key rules |
|---|---|---|---|
| 1 | Operator app or helpline | The operator (service failure, refund) | Number must be displayed at public stations ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)); check the operator's refund policy |
| 2 | Your UPI app or bank | Failed transactions; "service not provided" disputes | Failed UPI merchant payments: auto-reversal by T+5, then ₹100/day ([RBI TAT](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693)) |
| 3 | RBI Ombudsman, [cms.rbi.org.in](https://cms.rbi.org.in) | Your bank, or a non-bank PPI wallet issuer, not the operator | Complain to the bank first; wait 30 days (or the longer NPCI/card-network timeline) unless it replies; file within 90 days of that timeline expiring or the last reply ([RB-IOS 2026 FAQ](https://www.rbi.org.in/Scripts/FAQDisplay.aspx?Id=153)); helpline 14448 gives guidance but can't take complaints |
| 4 | National Consumer Helpline | The operator, as a service provider | Toll-free 1915 (8 AM–8 PM) or 1800114000, WhatsApp +91 8800001915; NCH forwards your grievance to the company and you can track it ([NCH portal](https://consumerhelpline.gov.in/public/)) |
| 5 | Consumer commission | The operator, if all else fails | Filing via e-Jagriti, linked from the NCH portal ([NCH](https://consumerhelpline.gov.in/public/)) |

For any safety issue, such as smoke, sparking, a damaged cable or a threat at the site, call **112**. The same MoP checklist requires public stations to display 112 and the women's helpline **1091** ([MoP 2024, Annexure II](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

## A note for charging operators

Every symptom above could be explained in the app as it happens. A charging app can:

- Show plain-language statuses ("Waiting for your car", not just "Preparing").
- Show the stop reason after every session.
- Show the UTR next to each session.
- Refund automatically when a payment succeeds but no meter values arrive.
- Close stale sessions before they cause ConcurrentTx rejections.

Much of this data is already in the OCPP messages. If you run a network and want this in your driver app and back office, our [EV charging app development](https://thetrifusion.in/services/ev-charging-app-development) and [mobile app development](https://thetrifusion.in/services/mobile-app-development) teams build exactly this layer. PlugOne ([plugone.in](https://plugone.in)), India's Unified EV Charging Platform, is one of our portfolio projects. We build software, not charger hardware.

## FAQ

### My UPI payment shows "Success" but charging never started. Will the bank auto-refund it?
Usually not. RBI's T+5 auto-reversal applies when the merchant never received confirmation, which is a failed transaction ([RBI TAT](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693)). A "Success" status means the operator received your money, so ask the operator for a refund first. Then dispute it through your UPI app as "service not provided".

### How long can a failed EV charging UPI payment take to come back?
For a UPI payment to a merchant where confirmation never reached the merchant, the bank must reverse it within T+5 calendar days. After that, it owes ₹100 per day of delay, credited without you having to claim it ([RBI TAT](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693)).

### Why does a DC charger stop after about a minute with an "insulation" error?
The charger's insulation test (CableCheck) found resistance to earth below the threshold, or never finished the test ([Mecofe](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge)). If other cars fail on that unit, the charger is at fault. If your car fails on several chargers, have your car's inlet inspected.

### The charger says "Preparing" and never starts. Is it broken?
Not necessarily. It usually means the charger detects the car but the car hasn't asked for power. Check scheduled charging, the charge limit and whether the car is locked or asleep, then reseat the plug.

### Can I complain to the RBI Ombudsman about a charging company?
Only if your complaint is about a covered regulated entity, such as your bank or a non-bank PPI issuer. You must complain to that entity first ([RB-IOS 2026 FAQ](https://www.rbi.org.in/Scripts/FAQDisplay.aspx?Id=153)). Complaints about the operator's service go to the operator and then the National Consumer Helpline.

### What details should I note when a public charger fails?
The charger ID and connector, a photo of the error, the UTR and UPI status, the session ID and the time. With these, the operator can match your complaint to its back-office logs.

## Need a charging app that explains failures?

If you are building or fixing a charging network's app or CMS and want fewer "payment deducted" tickets, talk to us. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/contact).
