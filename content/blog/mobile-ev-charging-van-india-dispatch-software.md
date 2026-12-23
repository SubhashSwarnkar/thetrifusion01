---
title: "Mobile EV Charging Vans in India: Rules, Ops, Software"
meta_description: "How doorstep mobile EV charging works in India: what the rules say, real prices, van dispatch, offline OCPP, billing and the software an operator needs."
slug: "mobile-ev-charging-van-india-dispatch-software"
date: 2026-12-09
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
target_query: "mobile EV charging van India / doorstep (on-demand) EV charging service: how it works, rules, software"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.bis.gov.in/wp-content/uploads/2025/10/EV-Publication-online-mode_compressed.pdf"
  - "https://ct.odisha.gov.in/sites/default/files/2023-07/EV%20Policy%20-%202021%28Amended%202023%29_0.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://www.autocarpro.in/news/tataev-partners-with-hopcharge-to-launch-on-demand-ev-charging-vans-in-ncr-131445"
  - "https://www.team-bhp.com/news/tata-launches-doorstep-ev-charging-service-delhi-ncr"
  - "https://www.autocarindia.com/industry/hopcharge-aims-to-triple-its-mobile-ev-charging-fleet-429093"
  - "https://plusxelectric.in/mobile-ev-charging"
  - "https://thetrifusion.in/pricing"
---

# Mobile EV Charging Vans in India: Rules, Operations and the Software Behind Doorstep Charging

**Short answer:** A mobile EV charging van brings a battery and charger to the car, so people without home charging can charge where they park. India's 2024 power ministry guidelines make EV charging a de-licensed activity but don't mention mobile vans, and chargers must meet BIS and CEA safety rules. TheTriFusion builds the booking, dispatch, OCPP and billing software behind these services.

Doorstep charging is no longer a pilot idea in India. Tata.ev and Hopcharge now offer it across the NCR, and smaller operators sell per-session packages through their apps. If you are planning such a service, most of the hard problems are operational: where the van can park, how much energy it still carries, and what happens when the charger loses its 4G signal in a basement. We build [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development), and this guide covers what a mobile operator needs beyond what a fixed station needs.

## What is actually running in India today

Three public data points show how the model is sold:

- **OEM partnership.** In March 2026 Tata.ev partnered with Hopcharge to deploy on-demand charging vans across the NCR. Customers book through a dedicated platform and a van comes to their location. Buyers of a Tata EV through authorised dealers are eligible for complimentary doorstep charging under a promotional offer (terms apply) ([Autocar Professional](https://www.autocarpro.in/news/tataev-partners-with-hopcharge-to-launch-on-demand-ev-charging-vans-in-ncr-131445)).
- **Subscriptions with session counts.** The plans for that service are counted in sessions, not kWh. "Success 3.3" (12 months) includes 48 doorstep fast-charging sessions and 12 "RescueCharge" top-ups of up to 5 kWh each. All plans allow one charge to 100% SoC per month ([Team-BHP](https://www.team-bhp.com/news/tata-launches-doorstep-ev-charging-service-delhi-ncr)).
- **Packages priced per kWh.** PlusX Electric in Gurugram lists packages "starting at ₹30 per kWh": 20 kWh for a ₹600 charging fee plus a ₹199 service fee, or 40 kWh for ₹1,200 plus ₹199. The owner need not be present once the session starts ([PlusX Electric](https://plusxelectric.in/mobile-ev-charging); prices as listed on 9 December 2026).

An older interview gives a sense of the economics. In 2023 Hopcharge's CEO said its service was "nearly twice as expensive as a public charging station". At that time it ran 25–30 kW chargers and offered an unlimited-charging subscription of about ₹50,000 a year ([Autocar India](https://www.autocarindia.com/industry/hopcharge-aims-to-triple-its-mobile-ev-charging-fleet-429093)). Those figures are from 2023 and only show the model; check current prices before you plan around them.

Governments have noticed the model too. Odisha's amended EV policy says mobile charging vans for on-road assistance "shall be explored" so stranded drivers can reach the nearest station ([Odisha EV Policy 2021, amended 2023, cl. 6.2.2](https://ct.odisha.gov.in/sites/default/files/2023-07/EV%20Policy%20-%202021%28Amended%202023%29_0.pdf)). A BIS publication on charging infrastructure describes "Charging-as-a-Service" platforms that "dispatch mobile charging units to EVs in need" ([BIS–ICA, EV Charging Infrastructure and Standards](https://www.bis.gov.in/wp-content/uploads/2025/10/EV-Publication-online-mode_compressed.pdf)).

## What the rules say, and what they leave open

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure 2024* are the national reference. Four clauses matter here ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

| Clause | What it says | What it means for a van operator |
|---|---|---|
| 5(1) | Setting up and operating EV charging stations is a de-licensed activity | No distribution licence is needed to sell a charging service |
| 6(1)–(2) | EVSE must meet the BIS standards in Annexure I, and the CEA Safety and Electric Supply Regulations 2023 | The charger on the van is EVSE; buy units with the right BIS standard and test reports |
| 9(1)–(3) | Single-part EV tariff capped at Average Cost of Supply until 31 March 2028; 0.7× ACoS from 9 AM to 4 PM and 1.3× at other hours; separate metering | Relevant to the depot connection where vans recharge, if the DISCOM classifies it as EV charging |
| 10(1) | Service-charge ceilings of ₹3/₹4 per unit (AC) and ₹11/₹13 per unit (DC), solar/non-solar hours, for conductive AC/DC charging at public and community EV charging stations on public or private land, until 31 March 2028 | Written for fixed stations; whether a doorstep visit fee falls under it is not addressed |

The guidelines do not mention mobile charging units by name. In practice that leaves three questions to settle with advisers and the authorities before launch, not after:

1. **Depot tariff category.** Your vans recharge at a base. Ask the DISCOM in writing whether that connection gets the EV-charging tariff, given that the energy goes into a storage battery on a truck rather than straight into an EV.
2. **Pricing structure.** Whether the service-charge ceiling in clause 10 applies to a doorstep session is not settled in the text. Itemise energy and the visit or service fee separately on the invoice so you can adjust if it is clarified.
3. **The vehicle itself.** A van fitted with a large battery and charger may count as a modified or specially built vehicle. Registration, fitness and insurance are motor-vehicle matters, separate from the electricity rules; ask your RTO and insurer before you build the first unit.

### Safety rules that shape daily operations

A BIS–ICA publication summarises the CEA safety rules for charging installations. Two of them hit a mobile service harder than a fixed one ([BIS–ICA, section 5.3.1](https://www.bis.gov.in/wp-content/uploads/2025/10/EV-Publication-online-mode_compressed.pdf)):

- **No extension cords, second cable sets or adaptors** between the vehicle connector and the vehicle inlet. Portable socket outlets are not permitted either.
- **The charging point must be within 5 metres of the vehicle connector.**

Together these mean the van must physically park close to the car's charging port. You cannot solve a tight basement by running a longer cable. That turns parking access into the most important data point in the booking flow, which most generic booking apps don't capture.

## One booking, end to end

This is the flow a mobile charging platform has to support. The parts in brackets are where it differs from a fixed-station CSMS.

```text
Customer app                 Platform                          Van + technician
------------                 --------                          ----------------
Book: car model, connector,
target kWh or SoC, address,
parking level + slot photo  ──►  Feasibility check
                                 [Is there a van with enough
                                  energy left after its queue?
                                  Can it reach the slot?]
Prepay / use subscription   ──►  Reserve energy on a van,
                                 assign job, send ETA      ──►  Job appears in technician app
                                                                Drive (energy and time logged)
Live ETA in app             ◄──  [Van GPS from telematics,
                                  not from OCPP]
                                                                Arrive: photos of slot, port,
                                                                cable route; safety checks
                                 RemoteStart / local start ◄──  Plug in
Live kWh (and SoC on DC)    ◄──  MeterValues over 4G
                                 [Queued if offline;
                                  replayed in order later]
                                                                Unplug, photos, close job
Invoice + receipt           ◄──  Bill from charger kWh,
                                 service fee, GST;
                                 update van's energy left
```

## Five problems a fixed-station CSMS doesn't handle

### 1. Energy on board is a scheduling constraint

A fixed charger has grid power available all day. A van carries a fixed amount of usable energy, and every booking uses some of it. Dispatch has to plan against what the van will have left after its queue, not just against technician time:

```text
energy left after job N = energy at start of shift
                          − Σ kWh delivered for jobs 1..N
                          − Σ losses and auxiliary use for jobs 1..N
```

Losses and auxiliary consumption (cooling, electronics) vary by unit, so measure them for your own vans instead of borrowing a figure. In software terms, a booking should **reserve** energy on a van the way a ticketing system reserves a seat. It should release that energy if the customer cancels, and block new bookings once the van would drop below the reserve you set for SOS calls.

Subscription products add a second ledger. A plan like the one above counts sessions and RescueCharge top-ups separately, with a monthly allowance for a 100% charge. That needs an entitlement ledger per customer, not just a wallet balance.

### 2. The charger's location keeps changing

OCPP describes a charge point and its connectors; OCPP 1.6 has no standard message for GPS position. Vendor-specific data can travel over `DataTransfer` ([OCPP 1.6, §6.15](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)), but it is cleaner to take location from the vehicle's telematics. Then join it to the charger record by van ID. This affects two other choices:

- Do not show the van as a fixed public station on your own map or in data feeds built for fixed stations. Show availability as bookable slots instead.
- Keep each session's location as the **customer address and parking slot** from the booking, not the van's depot. Disputes and GST invoices need it.

### 3. Connectivity is worst exactly where the work happens

Doorstep sessions often run in basements and covered parking where mobile data is weak. The charger has to finish the session and bill correctly even if it loses the server partway through. OCPP 1.6 already defines most of what you need ([OCPP 1.6, §3.4 and §3.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)):

- When offline, a charge point **must queue** transaction-related messages (StartTransaction, StopTransaction and transaction-related MeterValues). It delivers them in chronological order once it reconnects.
- `LocalAuthorizeOffline` and a Local Authorization List let the charger authorise known IDs without the server.
- `AllowOfflineTxForUnknownId`, if supported, lets it start sessions for unknown IDs while offline. For a prepaid booking service you usually want this **off**, with the technician starting sessions using a known staff ID tied to the job.

Your backend has to accept late, queued messages and match them to the right booking, even when the technician app has already closed the job. Test this before launch: take a van into a basement, start a session, cut connectivity, finish, and check that the invoice matches the charger's meter.

### 4. Billing has two meters, not one

A fixed station compares the DISCOM meter with the energy sold. A mobile operator has a chain: depot meter → van battery → charger output → car. For each van and day, reconcile:

| Quantity | Where it comes from |
|---|---|
| kWh drawn to recharge the van | Depot energy meter (separately metered, per MoP clause 9(3), if it is an EV connection) |
| kWh delivered to customers | Charger `Energy.Active.Import.Register` readings per session |
| Gap | Conversion losses, auxiliary use, meter differences |

Track the gap as a trend per van. A sudden jump points to a battery, cooling or metering fault before the customer notices. Customer bills should be based on charger kWh, with any visit or service fee as a separate line. For the payment side (UPI refunds, wallets, failed sessions), see our [EV charging payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).

### 5. The customer is often not there

PlusX states that the owner need not be present while the car charges. This is a selling point, but it moves work into software:

- **Access permissions.** Society gate passes, parking-level access and, where needed, a way to unlock the charging flap. Capture these at booking and confirm them the day before.
- **Evidence.** Time-stamped photos on arrival and departure: slot, charging port, cable route, any existing damage. These settle most disputes.
- **Progress updates.** On DC sessions the charger can report the car's state of charge through the OCPP `SoC` measurand. Basic AC signalling does not carry SoC, so an AC session can show kWh delivered but not battery percentage. Set that expectation in the app instead of showing an estimate as fact.

Housing societies are a big part of the market, but getting access can be hard. The reasons societies refuse home chargers (load, NOCs, metering) are covered in our [housing society EV charger guide](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing). A van doesn't touch society wiring, but it still needs the society's permission to enter and park.

## Fixed station vs mobile service: software requirements

| Capability | Fixed public station | Mobile van service |
|---|---|---|
| Unit of sale | kWh or time at a location | Booked visit: kWh + service fee, or session entitlements |
| Availability shown to drivers | Live connector status on a map | Bookable time slots per area |
| Capacity constraint | Grid connection, connectors | Energy left on each van + technician time + travel |
| Location | Static | Per session (customer slot); van position from telematics |
| Offline handling | Occasional | Routine (basements); queued OCPP messages must reconcile |
| Field app | Maintenance only | Every session: arrival, photos, start, handover |
| Priority jobs | Not applicable | SOS / rescue top-ups that pre-empt the queue |
| Reconciliation | DISCOM meter vs energy sold | Depot meter vs van battery vs charger output |
| Customer presence | Driver present | Often absent; access and evidence needed |

A booking-and-dispatch layer of this kind shares a lot with other on-demand service apps (slots, live tracking, field-agent workflows). We cover that side under [on-demand app development](https://thetrifusion.in/services/mobile-app-development). The charging-specific parts, OCPP, metering and energy reconciliation, are what set it apart.

## Pre-launch checklist for a mobile charging operator

**Regulatory and physical**
- [ ] Charger on the van meets the BIS standard for its type (Annexure I of the MoP Guidelines), with test reports on file
- [ ] Written answer from the DISCOM on the depot connection's tariff category
- [ ] RTO and insurer have cleared the vehicle modification
- [ ] Cable reach planned around the 5-metre limit; no adaptors or extension sets in the kit
- [ ] Written society entry and parking process for each residential cluster you serve

**Software**
- [ ] Booking captures car model, connector type, parking level, slot photo and access instructions
- [ ] Dispatch reserves energy per booking and holds a reserve for SOS
- [ ] OCPP offline queue tested in a real basement; late messages map to the right booking
- [ ] Unknown-ID offline charging disabled unless you have a reason to allow it
- [ ] Session location stored as the customer slot; van location from telematics
- [ ] Invoice shows energy (from charger kWh), service fee and GST as separate lines
- [ ] Daily depot-to-delivery energy reconciliation per van, with alerts on drift
- [ ] Technician app enforces arrival and departure photos before closing a job
- [ ] Subscription entitlements (sessions, rescue top-ups, monthly full charge) tracked separately from wallet money

## How TheTriFusion can help

We build the CMS, driver apps and operator consoles behind EV charging services. Live client PlugOne — OCPP + OCPI ([PlugOne case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform)). For a mobile service we would add the booking, energy-aware dispatch, technician app and reconciliation described above. Our illustrative tiers for EV charging management software on the [pricing page](https://thetrifusion.in/pricing) are ₹4,50,000 (Basic), ₹9,00,000 (Standard) and ₹18,00,000 (Premium) per project, ex-GST; the extra mobile-specific modules are scoped separately.

## FAQ

### Is mobile EV charging legal in India?
The Ministry of Power's 2024 guidelines make setting up and operating EV charging a de-licensed activity, and the charging equipment must meet BIS standards and CEA safety rules. The guidelines don't mention mobile units by name, so confirm the depot tariff with your DISCOM and the vehicle modification with your RTO and insurer.

### How much does doorstep EV charging cost in India?
It depends on the operator. As of 9 December 2026, PlusX Electric in Gurugram listed 20 kWh for ₹600 plus a ₹199 service fee. Tata.ev and Hopcharge sell subscriptions counted in sessions. In 2023, Hopcharge's CEO described the service as nearly twice the cost of a public charging station.

### Can a mobile charging van charge my car in a basement?
Only if the van can park close to the car. CEA rules, as summarised by BIS, cap the distance between the charging point and the vehicle connector at 5 metres and prohibit extension cords and adaptors. Low headroom, ramps and gate access also decide it, so operators ask for parking details when you book.

### Do I need to be with the car while it charges?
Not always. Some operators, PlusX for example, say the owner need not be present once the session starts and send progress updates in the app. You will usually need to arrange parking access and, for some cars, leave the charging flap accessible.

### Does a mobile charger need OCPP?
OCPP is not mandatory by name. The MoP guidelines recommend open protocols such as OCPP and OCPI for public charge point operators. For a van it is the practical choice: it gives you remote start and stop, meter values for billing, and defined offline behaviour, so sessions in poor-signal basements still reconcile.

### Will I see my battery percentage during a mobile charging session?
On a DC session, usually yes: the car reports its state of charge to the charger, and OCPP can carry it as the `SoC` measured value. On an AC session over basic signalling the charger does not receive the car's SoC, so the app can show kWh delivered but not the battery percentage.

## Planning a mobile charging service?

If you are scoping a doorstep charging service or adding vans to an existing network, we can walk through the booking, dispatch and OCPP design with you. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development) for EV charging software.
