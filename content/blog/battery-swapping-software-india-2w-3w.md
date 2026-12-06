---
title: "Battery Swapping Software for 2W/3W in India"
meta_description: "How to build battery swapping software for Indian e-2W/3W fleets: swap state machine, BMS data, ToD charge scheduling, MoP 2025 rules and Battery Aadhaar."
slug: "battery-swapping-software-india-2w-3w"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
target_query: "battery swapping station management software India (2W/3W)"
sources:
  - "https://www.powermin.gov.in/static/uploads/2025/07/f5dc487ca8dfdcd0e5daeb4bb666423c.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.niti.gov.in/sites/default/files/2022-04/20220420_Battery_Swapping_Policy_Draft.pdf"
  - "https://www.bis.gov.in/wp-content/uploads/2022/08/Standard-of-the-week-ev-charging.pdf"
  - "https://standardsbis.bsbedge.com/BIS_Preview.aspx?id=17896_2_2022"
  - "https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/"
  - "https://psa.gov.in/CMS/web/sites/default/files/publication/Battery%20Pack%20Aadhaar%20Guideline.pdf"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# Battery Swapping Software for Electric 2-Wheelers and 3-Wheelers in India: Architecture, Rules and a Worked Example

*By TheTriFusion team, Jaipur · 6 December 2026*

**Short answer:** Battery swapping software has to track every battery pack, not just every charger. It needs a pack registry tied to BMS data, a swap transaction that survives power cuts, charge scheduling against time-of-day tariffs, and rider billing. TheTriFusion can scope and build these backends and apps around India's January 2025 MoP swapping guidelines.

A plug-in network sells kilowatt-hours through a cable. A swap network lends an expensive asset that leaves in a stranger's scooter and must come back. That changes the data model, the failure modes and the business logic. This guide is for battery providers, e-rickshaw and delivery-fleet operators and cabinet makers who are scoping software, whether they build it in-house or with a partner for [EV charging and swapping software](https://thetrifusion.in/services/ev-charging-app-development).

## What the rules say as of December 2026

Requirement documents often cite a "battery swapping policy". Here is where things actually stand, from the primary documents we checked on 6 December 2026.

**1. MoP guidelines, 10 January 2025 (in force).** The Ministry of Power issued the [Guidelines for Installation and Operation of Battery Swapping and Battery Charging Stations](https://www.powermin.gov.in/static/uploads/2025/07/f5dc487ca8dfdcd0e5daeb4bb666423c.pdf). The three-page document defines Battery Charging Station (BCS), Battery Swapping Station (BSS), "captive" stations for a closed group such as a fleet, Battery Provider, Battery-as-a-Service and Battery-to-Grid (B2G). It then does three practical things:

- It applies selected clauses of the [2024 EV charging guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf) to BCS, BSS and battery providers: clauses 5, 6 (except 6(1)), 7, 9, 11, 12(5), 13 (except 13(2)) and 20.
- It lets BCS/BSS owners charge swappable batteries from an **existing electricity connection**, with or without asking for more connected load.
- It allows liquid-cooled swappable batteries for larger vehicles such as trucks and buses.

**2. NITI Aayog draft Battery Swapping Policy, April 2022 (draft only).** The [draft](https://www.niti.gov.in/sites/default/files/2022-04/20220420_Battery_Swapping_Policy_Draft.pdf) was dated 20 April 2022 and open for comments until 5 June 2022. We found no notified final version on the NITI Aayog or Ministry of Power sites. It is still the most detailed public statement of what regulators expect from swap software. Treat it as direction, not law.

**3. BIS standards (only general and safety parts published).** BIS has published [IS 17896 (Part 1):2022 and IS 17896 (Part 2):2022](https://www.bis.gov.in/wp-content/uploads/2022/08/Standard-of-the-week-ev-charging.pdf). They are identical to IEC TS 62840-1 (general guidance) and IEC 62840-2 (safety, which includes security requirements for communication). The [2022 national foreword](https://standardsbis.bsbedge.com/BIS_Preview.aspx?id=17896_2_2022) listed Part 3 (Central Management System) and Part 4 (Light Electric Vehicle Battery Swap) as "under development". The [ETD 51 programme of work](https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/) we downloaded on 6 December 2026 still lists only Parts 1 and 2 as published swap standards. A revision of Part 1 (ETD 51 (33583)) and an Indian OCPP standard (ETD 51 (33561)) appear as work under development. No Indian standard is published yet for a swap central management system or for LEV pack interchangeability.

**4. Battery Pack Aadhaar (draft).** MoRTH set up a committee by an office memorandum dated 17 September 2025, and [draft guidelines for a Battery Pack Aadhaar system](https://psa.gov.in/CMS/web/sites/default/files/publication/Battery%20Pack%20Aadhaar%20Guideline.pdf) propose a 21-character Battery Pack Aadhaar Number (BPAN) for L, M and N category EV batteries, with dynamic data held on a government server. It is not yet a notified obligation.

### What this means for the software spec

| Source | Status | What it asks for | What to build |
|---|---|---|---|
| MoP BSS guidelines, Jan 2025 | Issued | BCS/BSS may use an existing connection; clause 9 of the 2024 guidelines (EV tariff, separate metering) also applies | Per-station energy metering, plus sub-meter or charger-level energy accounting when you share a building supply |
| MoP 2024, clause 9(2) via the Jan 2025 list | Issued; actual tariff set by your state commission | 0.7× Average Cost of Supply in solar hours (9 AM–4 PM), 1.3× at other times | A tariff-aware charge scheduler |
| MoP 2024, clause 13(1) via the Jan 2025 list | Issued | BEE runs a national database of public stations | Station master data kept in a clean, exportable format |
| NITI draft, s.5.1 | Draft | BMS-enabled packs; IoT monitoring, remote monitoring and immobilisation | Telemetry ingestion and a controlled, audited immobilise command |
| NITI draft, s.5.2 | Draft | A unique ID per pack and per station; the operator stores each pack's usage history and performance data | A pack registry with lifetime history keyed by pack ID |
| NITI draft, s.5.5 | Draft | Open back-end protocol "such as OCPP" that allows switching networks; open data on availability and compatibility | Protocol adapters that are not tied to one cabinet vendor; a public availability API |
| BPAN draft | Draft | 21-character ID, QR code, dynamic data (status, SoH and more) uploaded by producers and service providers | A BPAN field and a validator now; an upload adapter later |
| IS 17896-2 | Published | Includes security requirements for communication | TLS, device identity and signed commands between cabinet and cloud |

One detail is easy to miss. The January 2025 list includes clause 9 (tariff) but leaves out clause 8 (the components of the charging fee) and clause 10 (the service-charge ceilings). Read literally, the per-unit service-charge caps that bind public plug-in chargers are not extended to swapping. Get that reading checked by counsel before you price, but do build your tariff engine so that a cap can be added by configuration rather than a release.

## Plug-in CSMS vs swap platform: what actually differs

An existing OCPP backend's device connectivity, accounts, payments and ops dashboard can be reused (our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india) covers those layers). The core domain is different.

| Concern | Plug-in charging (CSMS) | Battery swapping platform |
|---|---|---|
| Primary asset | Charger and connector, fixed in place | Battery pack, which moves between vehicles, cabinets and depots |
| Unit of sale | kWh or session time | Swap, kWh delta, km, or subscription |
| Who holds the asset during use | Nobody; the cable stays put | The rider, often for days |
| Session | Start → meter values → stop | Authorise → return → validate → dispense → pair → bill |
| Main fraud risk | Fake sessions, card cloning | Foreign or tampered packs, SoC spoofing, packs that never come back |
| Inventory problem | None | Charged packs must be where riders are at peak hours |
| Health data | Charger faults | Pack SoH, cell imbalance, temperature history, cycle count |
| Grid lever | Load management on live sessions | Free choice of when each pack charges |

That last row is where software earns its keep: a pack in a slot only needs to be full by the time someone asks for it.

## A reference architecture

```
[Pack: BMS + telematics] --CAN--> [Vehicle VCU]
        |  (4G/MQTT, optional)
        v
[Swap cabinet controller] -- slots, locks, slot chargers, door/temp sensors
        |  TLS (MQTT or OCPP 2.0.1 with DataTransfer)
        v
+------------------------- Cloud ---------------------------+
| Device gateway -> Event bus                               |
|   Pack registry & lifecycle ledger  (pack ID / BPAN)      |
|   Swap transaction service (state machine)                |
|   Charge scheduler (tariff, demand forecast, thermal)     |
|   Inventory & rebalancing planner                         |
|   Billing: subscriptions, per-swap, wallet, invoices      |
|   Risk: geofence, immobilise workflow, anomaly rules      |
+-----------------------------------------------------------+
        |
  Rider app | Station partner app | Logistics app | Ops console
```

A few design choices matter more than the rest.

**The pack registry is the system of record.** Every pack gets an internal ID at induction, linked to the manufacturer serial and, when the manufacturer starts printing it, the BPAN. The NITI draft expects the operator to store each pack's "usage history and required performance data" against its ID for the whole lifecycle. Design that as an append-only event ledger (inducted, dispensed, returned, charged, fault, quarantined, repaired, retired), not as a status column that gets overwritten. Incident reviews and financiers will ask for that history.

**Choose the cabinet protocol deliberately.** OCPP was designed for EVSE with connectors and transactions, not slots full of loose packs. Two approaches work in practice:

- *MQTT with your own schema.* Flexible, light on 4G and common in cabinet firmware, but each new cabinet brand needs a new adapter.
- *OCPP 2.0.1* with each slot modelled through the device model, and swap-specific events carried in `DataTransfer`. This is closer to the NITI draft's "open standard ... which must allow switching of networks", but the swap semantics in `DataTransfer` are still vendor-defined.

Either way, put an anti-corruption layer between cabinet messages and your domain events, so the swap service never parses vendor payloads directly. Treat cabinet firmware updates with the same discipline as charger OTA; our [OCPP firmware and diagnostics guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) covers staged rollouts.

**Secure the command path.** IS 17896-2 includes communication security requirements. In practice: per-device certificates, TLS, and signed, short-lived commands for anything that unlocks a slot or immobilises a vehicle.

## The swap transaction, step by step

This is the heart of the system. Model it as an explicit state machine with a timeout and a compensating action for every state.

```
IDLE
 -> AUTHORISED        rider scans QR / app; subscription & dues checked
 -> EMPTY_SLOT_OPEN   cabinet opens a free slot (timeout 60 s -> CANCELLED)
 -> PACK_RETURNED     door closed; cabinet reads pack ID, SoC, faults, temp
 -> RETURN_VALIDATED  pack belongs to network, not flagged, not over-temp
       (fail -> RETURN_REJECTED: re-open slot, ask rider to remove, alert ops)
 -> FULL_SLOT_OPEN    best charged pack selected and unlocked
 -> PACK_TAKEN        door closed, slot empty
 -> PAIRED            ledger: pack -> rider -> vehicle; old pairing closed
 -> BILLED            charge event posted (per swap / kWh delta / plan quota)
 -> DONE
```

Here are the failure cases that decide whether operations stay calm:

- **Power cut after the return, before the dispense.** The cabinet must persist state locally and resume on reboot. The rider's app should show "your pack is safe in slot 4", and the backend must not bill twice or leave the rider without a pack.
- **Cabinet offline.** Allow a limited number of offline swaps against signed, cached rider tokens with an expiry. Queue the events and reconcile them when the link returns. Never let an offline cabinet accept a pack it cannot identify.
- **Dual-pack vehicles.** Some vehicles carry two packs. Treat it as one transaction with two returns and two dispenses, which must either all succeed or all roll back.
- **Pack selection.** Rank on SoC above the dispense threshold, then temperature, then SoH, and spread cycles so a few packs do not age faster than the rest.
- **Return validation.** Compare the reported SoC against the energy you expected the rider to use. A pack that comes back fuller than it left is a data or tampering problem and should be quarantined automatically.

Billing hangs off `PAIRED → BILLED`: per swap (simplest), kWh delta (fairer, but needs trustworthy BMS data) or a monthly plan with a swap quota. Recurring plans usually run on UPI mandates or a prepaid wallet.

## Charge scheduling: a worked example

Clause 9(2) of the 2024 guidelines, which the January 2025 document extends to battery charging stations, says the DISCOM will charge **0.7×** the Average Cost of Supply (ACoS) during solar hours (9:00 AM to 4:00 PM) and **1.3×** during non-solar hours. It also caps the single-part EV tariff at ACoS until 31 March 2028 ([MoP 2024 guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Your state commission's tariff order sets the actual rupee figures, so pull them from there.

*Illustrative assumptions (not measured data, replace with your own):*

- ACoS-linked base rate: ₹7.00/kWh. That gives ₹4.90 in solar hours and ₹9.10 in non-solar hours.
- The station sells 120 kWh of pack energy a day, including charging losses.
- Demand peaks in the morning (8–11 AM) and evening (6–10 PM), as we assume for delivery and passenger 3W shifts.

**Naive policy, "charge on return":** most returns land in the evening peak and overnight, so assume 75% of energy is drawn in non-solar hours.
Cost = 90 kWh × ₹9.10 + 30 kWh × ₹4.90 = ₹819 + ₹147 = **₹966/day**

**Scheduled policy:** packs returned after the morning peak wait for the solar window. Overnight charging is limited to what the morning peak needs. Assume the split becomes 55% solar and 45% non-solar.
Cost = 54 kWh × ₹9.10 + 66 kWh × ₹4.90 = ₹491.40 + ₹323.40 = **₹814.80/day**

That is about ₹151 a day per station on these assumptions, roughly ₹55,000 a year, with no hardware change.

The scheduler is a small constrained optimisation that reruns every 15 minutes:

1. **Forecast** dispense demand per hour for the next 24 hours from swap history (day of week, weather and local events help).
2. **Required ready stock:** for each hour, the number of packs above the dispense threshold must cover forecast demand plus a safety margin.
3. **Constraints:** slot charger power, the station's sanctioned load (more important now that existing connections are allowed), pack temperature (derate or pause hot packs) and each pack's charge time from its present SoC.
4. **Objective:** minimise energy cost under the ToD tariff, with a penalty for every forecast swap you could not serve.
5. **Output:** a per-slot start time and current limit, pushed to the cabinet as a charging profile.

A greedy rule ("cover the next peak, charge the rest in the cheapest window") gets most of the benefit; move to a linear-programming solver only when data justifies it. Log every decision, because "why wasn't this pack charged at 7 PM?" is the first question in a stock-out review.

### How many packs per station?

It helps to size this with Little's law. Packs in the charging pipeline ≈ arrival rate × time in system. If the evening peak brings 24 swaps an hour (illustrative) and a returned pack needs about 2.5 hours to cool, charge and become dispensable, roughly 60 packs are moving through the charge cycle at peak. Add the charged buffer the forecast requires, then check whether rebalancing by van between nearby stations is cheaper than buying more packs.

## Battery Pack Aadhaar: what to prepare now

The BPAN draft is not binding yet, but cheap preparation now avoids a migration later:

- **Add a `bpan` field** to the pack registry, nullable and unique. Per the draft, a BPAN has exactly 21 characters drawn from `ABCDEFGHJKLMNPRSTUVWXYZ` and `123456789`, so I, O, Q and zero are excluded. Validate against that set.
- **Map your lifecycle states** to the draft's battery status values: original, re-used, repurposed, remanufactured, waste. The draft also says a change of attributes through recycling or repurposing results in a new BPAN, so a pack can have more than one BPAN over its life. Model that as a history, not a single value.
- **Prepare dynamic-data events.** In the draft, dynamic data covers category, status, SoH, disassembly and circularity method and a timestamp, and service providers are among those who perform "event based updates during usage". A swap operator holding SoH data is the natural source.
- **Keep raw SoH inputs.** The draft says the government will develop the SoH validation method separately, so store throughput, temperature history and imbalance events to recompute later.

## Build checklist

**Regulatory and data**
- [ ] Station master data (location, type, captive or public, sanctioned load, meter ID) in an exportable format
- [ ] Pack registry with an append-only lifecycle ledger; manufacturer serial and BPAN fields
- [ ] Energy accounting per station and per slot charger, reconciled to the DISCOM meter monthly
- [ ] Tariff engine with ToD windows and configurable caps

**Cabinet and device**
- [ ] Per-device certificates, TLS and signed unlock/immobilise commands
- [ ] Local state persistence and resume after power loss
- [ ] Offline swap tokens with expiry and limits
- [ ] Protocol adapter layer (MQTT and/or OCPP 2.0.1); no vendor payloads in domain code
- [ ] Staged firmware rollout for cabinet controllers and, where supported, BMS

**Swap and operations**
- [ ] Explicit state machine with a timeout and compensation per state
- [ ] Return validation: ownership, faults, temperature, SoC sanity
- [ ] Pack selection that balances SoC, temperature and cycle wear
- [ ] Quarantine workflow with photos and technician sign-off
- [ ] Immobilisation as a two-person approved action with a full audit trail

**Commercial**
- [ ] Plans: per swap, kWh delta, monthly quota; GST invoices
- [ ] Rider, station-partner, logistics and ops apps
- [ ] Public availability API (station, pack type, packs ready), in line with the NITI draft's open-information intent

## Where TheTriFusion fits

We are a Jaipur software studio building EV backends and apps. Our live EV reference is [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), a plug-in charging platform (CMS and driver apps, OCPP for chargers, OCPI for roaming). It is not a swapping network; what carries over is the device gateway, payments, ops console and protocol work. Swap-specific modules are scoped per project around your cabinet and BMS vendors.

## FAQ

### Is there a notified battery swapping policy in India?
Not as a final policy. NITI Aayog released a draft in April 2022 for comments. What is in force is the Ministry of Power's 10 January 2025 guidelines for battery swapping and charging stations, which apply selected clauses of the 2024 EV charging guidelines to swap operators.

### Does a battery swapping station need a separate electricity connection?
Not necessarily. The January 2025 guidelines let BCS/BSS owners use an existing connection, with or without an increase in connected load. Clause 9 of the 2024 guidelines, which also applies, refers to separate metering for EV charging tariffs. So confirm the metering arrangement with your DISCOM and keep sub-metered energy data either way.

### Can OCPP be used for battery swapping cabinets?
Yes, with adaptation. OCPP models chargers and connectors, not swappable packs, so swap events usually travel in `DataTransfer` or through the 2.0.1 device model. The NITI draft suggests an open protocol "such as OCPP". Many cabinets use MQTT instead. Either works if your backend isolates vendor messages behind an adapter.

### Can batteries from different brands be swapped at one station?
Only if they are designed to be compatible. As of 6 December 2026, BIS lists IS 17896 Parts 1 and 2 (general guidance and safety) as published, but no Indian standard for LEV pack interchangeability. The NITI draft itself noted that providers were building separate ecosystems with components compatible only within each.

### What is Battery Pack Aadhaar and does it affect swapping operators?
A proposed 21-character ID (BPAN) and lifecycle record for EV batteries in MoRTH draft guidelines. Producers would assign it; service providers are among those expected to update dynamic data such as state of health. Adding a BPAN field now is cheap.

### Do the EV service-charge caps apply to battery swapping?
The January 2025 guidelines extend clauses 5, 6 (part), 7, 9, 11, 12(5), 13 (part) and 20 of the 2024 guidelines to swap stations. Clause 10, which sets the service-charge ceilings, is not on that list. Take legal advice before relying on this, and keep caps configurable.

## Planning a swap network?

If you are scoping software for a 2W or 3W swap network, a fleet's captive stations or a cabinet product, send us your cabinet and BMS documentation. We will tell you what can be reused and what has to be built. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/contact).
