---
title: "EV Charging App Features Drivers Need: India UX Guide"
meta_description: "What an Indian EV charging app must do at the charger: compatible-only search, gun identification, honest status, reservations that hold, and Hindi UI."
slug: "ev-charging-app-features-driver-ux-india"
date: 2026-12-08
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/ui-ux-design"
  - "https://thetrifusion.in/services/mobile-app-development"
target_query: "EV charging app features India (driver app UX: find a compatible charger, live status, reservation, identifying the right charging gun)"
sources:
  - "https://www.thehindubusinessline.com/news/ev-charging-interoperability-push-hits-hurdles-mhi-delays-bharat-e-charge-national-rollout/article71757353.ece"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://github.com/ocpi/ocpi/blob/2.2.1/mod_locations.asciidoc"
  - "https://www.jdpower.com/business/press-releases/2026-u-s-electric-vehicle-experience-evx-public-charging-study"
  - "https://developer.android.com/develop/sensors-and-location/location/permissions"
  - "https://thetrifusion.in/services/ev-charging-app-development"
  - "https://plugone.in"
---

# EV Charging App Features Drivers Actually Need: A UX Guide for Indian Charging Networks

*By the TheTriFusion team, Jaipur · 8 December 2026*

**Short answer:** A good EV charging app gets a driver from "where can I charge?" to energy flowing without a phone call. In India that means compatible-only search, status the driver can trust, the price before start, a clear way to pick the right gun, reservations that really hold, and Hindi UI. TheTriFusion explains each below.

We build driver apps and charging management software through our [EV charging app development](https://thetrifusion.in/services/ev-charging-app-development) work. This is not a list of every feature an app could have. It covers where Indian charging sessions fail, and the data each screen needs from your backend to tell the truth.

---

## The evidence: sessions fail in the last ten metres

The best recent Indian data point comes from the government's own interoperability pilot. *The Hindu BusinessLine* reported on 29 November 2026 that between 3 and 13 September, only **9 of 148 transaction attempts** on Unified Bharat e-Charge (UBC) ended in a completed charging session, which the report puts at a 6.1% completion rate ([BusinessLine](https://www.thehindubusinessline.com/news/ev-charging-interoperability-push-hits-hurdles-mhi-delays-bharat-e-charge-national-rollout/article71757353.ece)).

An operator quoted anonymously in that report blamed "local-level operational issues": non-functional chargers, incompatible connectors, power cuts and **difficulty identifying charging guns**. Some users were just testing the booking flow. The Ministry of Heavy Industries has held back a national rollout until those issues are fixed. The pilot runs in Maharashtra, Karnataka, Delhi-NCR, Haryana and Rajasthan, and drivers can only reach it through the BHIM app (same source).

Look at that list again. Two of the four causes are information problems, not hardware problems. If the app had known the car's connector, it would not have sent the driver to an incompatible gun. If it had said which physical gun to use, the driver would not have been left guessing in the parking bay.

A large US driver survey points the same way. JD Power's 2026 U.S. EVX Public Charging Study (6,594 owners, run with PlugShare) scores ten factors, and four are things an app shapes directly: ease of charging, charger availability, ease of finding the location and ease of payment. Satisfaction with public Level 2 (AC) charging fell 12 points to 595 out of 1,000, "primarily" on ease of payment and ease of charging ([JD Power](https://www.jdpower.com/business/press-releases/2026-u-s-electric-vehicle-experience-evx-public-charging-study)). That is US data; we cite it for which factors matter, not for the numbers.

**The design principle that follows:** most UX failures in charging apps are data failures you can see on screen. Better UI starts with better data from the charger and the backend.

---

## The driver journey in six moments

We plan a charging app around six moments, not around screens:

```
1. PLAN        "Which charger can my car use, and is it working?"
      │
2. COMMIT      "Hold it for me" / "Navigate me there"
      │
3. ARRIVE      "Which bay, which gun, which floor?"
      │
4. START       Price confirmed → authorise → contactor closes
      │
5. WATCH       Live kWh, ₹ so far, stop button, notifications
      │
6. CLOSE       Receipt, refund if needed, "how was it?"
```

Each moment has a typical Indian failure, something the app must show, and data it depends on:

| Moment | Typical failure in India | What the app must show | Data it depends on |
|---|---|---|---|
| Plan | Car's connector not at the site | Only compatible chargers, by default | Vehicle profile + connector type and power for each gun |
| Plan | Charger shown "Available" but dead | Status plus how fresh it is | OCPP status + connection state; OCPI `last_updated` |
| Commit | Bay taken on arrival | Reservation with a visible expiry | OCPP `ReserveNow` support on that charger |
| Arrive | Wrong gun or wrong level | Gun label, floor, photo, directions | OCPI `physical_reference`, `floor_level`, `images`, `directions` |
| Start | Price surprise | Rate, extra fees, time-of-day band | Tariff engine tied to the connector |
| Watch | App froze in the basement | Last known state, a retry, SMS fallback | Server-side session state, push notifications |
| Close | Paid but no energy | Automatic refund status | Payment reconciliation against meter values |

---

## Moment 1: Plan — filter by the car, not by the map

Most apps open on a map full of pins, but a light-EV three-wheeler and a CCS2 car need completely different pins. Ask for the vehicle once at onboarding, store its connector types and AC/DC power limits, and **hide incompatible chargers by default**, with a "show all" toggle.

This needs connector data per gun, not per site. A site listed as "DC fast" tells the driver nothing if one gun is CCS2 and the other is a light-EV connector. Our [guide to EV charger connector standards in India](https://thetrifusion.in/blog/ev-charger-connector-standards-india-bharat-ac001-ccs2-lev) covers the connector mix you need to model.

The Ministry of Power's 2024 guidelines list the information public stations should give users: location, charger type (AC/DC, kW capacity), number of available chargers, charging rates, any additional fees, and anything else the Central Nodal Agency specifies (clause 12(2)(ii) of the [Guidelines for Installation and Operation of EV Charging Infrastructure-2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Treat that as the minimum for a charger card; "any additional fees" belongs on the card, not the receipt.

### Status the driver can trust

OCPP 1.6 has nine connector states. The spec treats Available, Preparing, Charging, SuspendedEVSE, SuspendedEV, Finishing and Reserved as operative, and Unavailable and Faulted as inoperative ([OCPP 1.6, §7.7](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). Two details matter for UX:

1. **"Offline" is not an OCPP status.** A charger whose 4G link dropped still has "Available" as its last reported status. Your backend has to combine the last status with the WebSocket connection state. OCPI does this explicitly: its `UNKNOWN` status is "also used when offline" ([OCPI 2.2.1, Locations](https://github.com/ocpi/ocpi/blob/2.2.1/mod_locations.asciidoc)).
2. **Status can arrive late by design.** A charger MAY skip status notifications for states shorter than the optional `MinimumStatusDuration` key, and manufacturers can add their own delay on top of it (OCPP 1.6, §4.9 and §9.1.18). A badge that changes "instantly" in a demo can lag in the field.

So show **freshness** next to status: "Available · updated 2 min ago" reads very differently from "Available · last seen 3 h ago". Grey out anything your backend cannot vouch for. Our [Unified Bharat e-Charge checklist](https://thetrifusion.in/blog/unified-bharat-e-charge-ev-charging-app-checklist-2026) covers the backend side of status mapping. For the driver, an honest "unknown" costs one session; a false "available" costs the customer.

---

## Moment 2: Commit — reservations that actually hold

A "booking" that exists only in your database does not stop a walk-in driver from plugging in. The Ministry of Power makes online booking **optional**: public stations "may partner with network service providers for convenient selection of EV chargers and remote booking of charging slots" (clause 12(2)(i), [MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). You do not have to offer it. If you do, it has to be real.

### What OCPP 1.6 really gives you

Reservation is its own OCPP 1.6 feature profile, outside Core, so not every charger implements it. Your CSMS sends `ReserveNow` with a connector ID, an `expiryDate`, an `idTag` and a reservation ID. The charger answers with one of five statuses ([OCPP 1.6, §5.13 and §7.40](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)):

| Charger reply | What it means | What the app should say |
|---|---|---|
| Accepted | Connector held for this idTag until expiry | "Held for you until 6:40 PM" with a countdown |
| Occupied | In use, or already reserved | "Just taken. Nearest alternative: …" |
| Faulted | Connector in fault | Remove from results; offer alternatives |
| Unavailable | Taken out of service | Same as Faulted |
| Rejected | Charger configured not to take reservations | Do not show a "Reserve" button for this charger again |

Three rules from the spec change how you design the screen:

- **While a reservation is Accepted, the charger refuses every other idTag** on that connector. Only the reserved idTag or its parent can start. A driver who reserved in the app but taps a different RFID card will be refused, so reserve against the token they will use, or use a parent idTag for the account.
- **"Any connector" reservations need a config key.** Connector 0 means "keep one connector free for this driver". It only works if `ReserveConnectorZeroSupported` is true. Otherwise the charger returns Rejected.
- **Reservations end on their own.** A reservation ends when the driver starts, when `expiryDate` passes, or when the connector goes Faulted or Unavailable; the operator can also cancel it with `CancelReservation`. Tell the driver about every one of these; a silent expiry while they are stuck in traffic is the worst outcome.

In OCPI, a partner EVSE advertises this with the `RESERVABLE` capability ([OCPI 2.2.1](https://github.com/ocpi/ocpi/blob/2.2.1/mod_locations.asciidoc)). If a roaming partner's charger does not list it, do not offer booking on it.

The protocol does not decide your policy: how long a hold lasts (longer holds block walk-in revenue), whether it costs money or a no-show forfeits it, and whether to allow holds at single-charger sites at all. Put the rules in plain words before the driver taps "Reserve".

---

## Moment 3: Arrive — the "which gun?" problem

The operator quoted in the UBC pilot report named this failure directly. At a site with eight guns, "CP-0023 connector 2" means nothing to someone standing in the bay.

OCPI already has fields for this. Each EVSE (OCPI's term for a charging point that serves one vehicle at a time) can carry a `physical_reference` ("a number/string printed on the outside of the EVSE for visual identification"), a `floor_level`, multilingual `directions`, and `images` ([OCPI 2.2.1, EVSE object](https://github.com/ocpi/ocpi/blob/2.2.1/mod_locations.asciidoc)). The work is operational. Paint or sticker a short, unique label on every gun holster, put the same string in your CSMS, and make it the **largest text on the start screen**.

Arrival checklist for a charger card:

- [ ] Gun label that matches the physical sticker (e.g. "B-2"), shown in large type
- [ ] Floor or level for basements and malls ("B2, near lift 3")
- [ ] One site photo showing the dispensers, plus one close-up of the label
- [ ] Entry directions in English and Hindi ("Enter from the service lane; chargers are behind the petrol pump canopy")
- [ ] Access notes: parking fee, gate timing, guard to inform
- [ ] A QR code on each gun that opens the session for that gun, so drivers never pick from a list

QR-per-gun removes the selection step: the sticker tells the backend exactly which connector the driver means. Labels and CSMS IDs must stay in sync when a dispenser is swapped, so put "update labels" on the field team's maintenance checklist.

---

## Moment 4: Start — price first, then authorise

The Ministry's guidelines expect public stations to offer prepaid or postpaid payment, "potentially with time-based rates and discounts during solar hours" (clause 12(4), [MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). For the start screen this means:

- Show the **rate that applies now** and when it changes. If a session crosses from solar hours (9 AM to 4 PM in the guidelines) into non-solar hours, say so before the driver confirms.
- Show additional fees (parking, idle fee) on the same screen as the energy rate.
- For prepaid, show what the amount buys in kWh at the current rate, and promise a refund of the unused balance.
- After the driver taps Start, show the steps as they happen: "Payment received → Charger contacted → Waiting for your car → Charging". Each step maps to a real backend event. A spinner hides which step failed.

---

## Moment 5: Watch — design for the basement

Many chargers sit in basements and multi-level parking, where phones lose signal on the way to the lift. Design for that:

- **Keep session truth on the server.** The app shows the last known kWh, rupees spent and time. It reconnects without the driver doing anything and never tells them to "start again".
- **Push and SMS for state changes.** "Charging started", "Charging stopped: reason", "Idle fee starts in 10 minutes".
- **A way to stop without signal.** Show, before they walk away, how to stop at the charger itself.
- **Stop reasons in plain words.** "Your car ended the session" and "Charger fault" are different stories; the raw stop reasons are in OCPP, so translate them.

The Ministry's Annexure II checklist (Functionality and User Experience) asks public stations to show visual aids or pictorial guides in English/Hindi and the local language, and to show the operator's customer care number, the national emergency number (112) and the women's helpline (1091) prominently ([MoP Guidelines 2024, Annexure II, Checklist B](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Carry that into the app: offer Hindi, a one-tap help button, and the safety numbers on the live-session screen, so nobody charging alone at night has to hunt for them.

---

## Moment 6: Close — receipts and refunds without a ticket

The receipt shows energy (kWh), duration, rate bands applied, fees, tax and the payment reference. If payment succeeded but no energy flowed, the refund status appears straight away. Our driver-side [EV charger not working guide](https://thetrifusion.in/blog/ev-charger-not-working-india-payment-deducted-troubleshooting) lists what drivers face when this breaks; every symptom in it is something your app could explain first.

End with a one-tap problem report ("gun damaged", "bay blocked", "wrong price shown") that opens a ticket against that exact gun: your cheapest field data on dead chargers.

---

## Permissions and privacy: ask for less

Charging apps often ask for precise, always-on location at first launch. Android's guidance says a feature that uses location "for a defined amount of time" needs only foreground access, Google Play restricts background location to apps that need it for core features, and **your app should still work when the user grants only approximate location** (about 3 square kilometres) ([Android Developers](https://developer.android.com/develop/sensors-and-location/location/permissions)). So:

- Ask for location when the driver taps "Find chargers near me", not at install.
- Work with approximate location (sort by distance, city-level map). Ask for precise location only for turn-by-turn navigation to the bay.
- Skip background location unless a core feature truly needs it.

---

## Build order: what goes in version 1

| Feature | v1 (launch) | v2 | Later / only if needed |
|---|---|---|---|
| Vehicle profile + compatible-only search | ✔ | | |
| Status with freshness and offline handling | ✔ | | |
| Gun labels, floor, photos, QR per gun | ✔ | | |
| Price, fees and time-of-day band before start | ✔ | | |
| Step-by-step start with clear failure reasons | ✔ | | |
| Live session, push notifications, receipt | ✔ | | |
| Automatic refund status | ✔ | | |
| Hindi UI | ✔ | Regional languages | |
| One-tap problem report per gun | ✔ | | |
| Reservations via OCPP `ReserveNow` | | ✔ (where chargers support it) | |
| Roaming partner chargers via OCPI | | ✔ | |
| Plug & Charge (ISO 15118) | | | ✔ once cars and chargers in your network support it |

v1 is everything that stops a driver failing at the charger. Bookings and roaming add reach; they do not fix a session that fails in the bay.

---

## Field acceptance test: ten checks before launch

Run these at a real site with real cars:

- [ ] Phone in airplane mode mid-session: the app recovers its state when signal returns
- [ ] Charger's SIM pulled: the app shows "offline/unknown" within your target time, not "Available"
- [ ] Wrong-connector vehicle profile: that charger does not appear by default
- [ ] Reservation by app, start by a different RFID card: refusal message is clear
- [ ] Reservation expires while driving: driver is notified before arrival
- [ ] Session crosses a tariff band: the receipt shows both bands correctly
- [ ] Payment succeeds, charger never starts: the refund status appears without contacting support
- [ ] A first-time driver finds the right gun using only the app (time it)
- [ ] Hindi UI on a low-end Android phone with large system font
- [ ] Help, 112 and 1091 reachable in one tap from the live-session screen

---

## How TheTriFusion approaches charging app UX

We treat the driver app and the CSMS as one product, because every screen above is only as honest as the data behind it. Our [UI/UX design](https://thetrifusion.in/services/ui-ux-design) work draws the failure states (offline, faulted, reservation expired, refund pending) before the happy path. [PlugOne](https://plugone.in) is a live client platform we built: a charging management system and driver apps, using OCPP for chargers and OCPI for roaming.

If you run chargers or have an app drivers complain about, share your current flow and we will review it with you. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development) for a scoped estimate.

---

## FAQ

### What features should an EV charging app have in India?
At launch: compatible-only search based on the driver's vehicle, live status with its freshness, price and extra fees before start, a clear way to identify the right gun, live session tracking, automatic refunds and Hindi UI. Reservations and roaming can follow.

### Is advance booking of EV charging slots mandatory in India?
No. The Ministry of Power's 2024 guidelines say public charging stations *may* partner with network service providers for remote booking of charging slots. It is listed as optional. Real-time information such as location, charger type, availability and charging rates is listed separately as something stations will display.

### Why does a charging app show a charger as available when it is not working?
Often because the charger lost its internet link. The last status it reported was "Available", and OCPP has no separate "offline" status. The backend must combine connection state with the last status and mark such chargers unknown.

### How do EV charger reservations work with OCPP?
The backend sends `ReserveNow` to the charger with a connector, an expiry time and the driver's ID token. If the charger accepts, it refuses all other ID tokens on that connector until the driver starts, the reservation expires or is cancelled, or the connector becomes Faulted or Unavailable. Reservation is an optional OCPP 1.6 feature, so not every charger supports it.

### How can drivers identify the right charging gun at a large site?
Give every gun a short unique label printed on the hardware, store the same label in the CSMS (OCPI carries it per EVSE as `physical_reference`), and show it in large type in the app. A QR code on each gun that starts the session for that exact gun removes the guesswork.

### Should a charging app ask for background location?
Usually not. Finding and navigating to a charger needs only foreground location, and Android expects apps to keep working with approximate location.

---

*Information in this post reflects the public sources linked above, checked on 8 December 2026. UBC rollout plans and protocol support on specific charger models change. Confirm current requirements with your nodal agency and your hardware vendor before you commit to a feature.*
