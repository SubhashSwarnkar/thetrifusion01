---
title: "EV Charging Idle Fees & ToD Dynamic Pricing in India"
meta_description: "Build EV charging ToD dynamic pricing & idle fees in India: MoP 2024 solar-hour ceilings, OCPP SuspendedEV logic, OCPI 2.2.1 tariffs & wallet guards."
slug: "ev-charging-idle-fee-tod-dynamic-pricing-india"
date: 2026-12-21
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/software-development"
target_query: "EV charging idle fee ToD dynamic pricing India OCPP OCPI"
sources:
  - "https://sansad.in/getFile/loksabhaquestions/annex/184/AU3437_zNLDOX.pdf?source=pqals"
  - "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=1934673"
  - "https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2200851"
  - "https://github.com/ocpi/ocpi/blob/2.2.1/mod_tariffs.asciidoc"
  - "https://ocpp-handbook.vercel.app/modules/07-the-transaction-lifecycle"
  - "https://docs.rs/open_ocpp/latest/open_ocpp/v16/types/enums/enum.ChargePointStatus.html"
  - "https://tzi.app/developers/ocpp/2.0.1/transactions"
  - "https://www.exicom.com/insights/blogs/ev-charging-parking-costs-guide"
  - "https://vahanbazaar.in/tips/public-ev-charging-networks-compared-india-vahanbazaar"
---

# EV Charging Idle Fees & Time-of-Day Dynamic Pricing in India: MoP Rules, OCPP Logic & OCPI 2.2.1 Guide

**Short answer:** Indian Charge Point Operators (CPOs) can align retail tariffs with Ministry of Power solar-hour (9:00 AM–4:00 PM) and non-solar rules while deterring bay hogging via per-minute idle fees. Doing this reliably requires OCPP `SuspendedEV`/`Finishing` filtering, OCPI 2.2.1 `PARKING_TIME` modeling, and prepaid wallet guards—billing architecture that **TheTriFusion** builds for Indian EV networks.

*By TheTriFusion team · December 21, 2026*

Flat per-kWh pricing works when a CPO operates five chargers, but breaks down at scale. On high-traffic highway and mall DC fast chargers, flat pricing leaks margin in two ways: upstream DISCOM power swings sharply between daytime solar hours and evening peaks, and a single car left at 100% SoC for forty minutes blocks a 60 kW bay during rush hour. Fixing both requires an [EV charging app and CSMS platform](https://thetrifusion.in/services/ev-charging-app-development) engineered for accurate time-slicing, fault-safe idle detection, and roaming-ready tariffs. This guide covers India's Time-of-Day (ToD) rules, OCPP 1.6J/2.0.1 state logic, OCPI 2.2.1 tariff structure, and UPI wallet safeguards.

---

## 1. India's Regulatory Rules for Solar-Hour, ToD & Service-Fee Pricing

Any dynamic pricing engine deployed in India should account for two central policy frameworks: one governing upstream DISCOM tariffs and one governing retail service-charge ceilings.

### Electricity (Rights of Consumers) Amendment Rules, 2023 (Time-of-Day Tariff)

In June 2023, the Government of India amended the Electricity (Rights of Consumers) Rules, 2020 to mandate Time-of-Day (ToD) tariffs, as announced by the [Press Information Bureau (PIB, PRID 1934673)](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=1934673):

- **Applicability:** ToD tariffs were to take effect **not later than 1 April 2024** for Commercial and Industrial (C&I) consumers with maximum demand of **more than 10 kW**, and **not later than 1 April 2025** for other consumers except agricultural consumers. For consumers with smart meters, ToD applies immediately after smart-meter installation.
- **Solar-hour discount:** The PIB release described solar-hour tariffs as **10%–20% lower** than the normal tariff. The notified Amendment Rules set the solar-hour tariff (solar hours being an 8-hour block specified by the State Commission) at **at least 20% less** than the normal tariff for that consumer category.
- **Peak-hour surcharge:** Peak-period tariffs are **not less than 1.20× the normal tariff** for C&I consumers and **not less than 1.10×** for other consumers.
- **Scope:** ToD applies to the **energy charge component** of the normal tariff, and peak hours may not last longer than the solar hours notified by the State Commission or State Load Despatch Centre.

Because a 30 kW, 60 kW, or 120 kW DC fast-charging hub normally has sanctioned demand above 10 kW, CPOs in states that have implemented ToD for EV or commercial connections can face time-varying power costs even when they charge drivers a flat rate. Check the applicable State Electricity Regulatory Commission tariff order for each site.

### Ministry of Power EV Charging Guidelines (17 September 2024)

Operating an EV charging station is an unlicensed activity under the [Ministry of Power Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024 (PIB PRID 2200851)](https://pib.gov.in/PressReleaseIframePage.aspx?PRID=2200851). In its reply to [Lok Sabha Unstarred Question No. 3437 (20 March 2025)](https://sansad.in/getFile/loksabhaquestions/annex/184/AU3437_zNLDOX.pdf?source=pqals), the Ministry of Power summarized the tariff provisions, which it described as suggestions regarding the ceiling cost:

1. **Total retail fee components:** Electricity supply tariff + service charge + land cost + applicable GST.
2. **Upstream EV supply tariff (through 31 March 2028):** Single-part tariff not exceeding Average Cost of Supply (ACoS). DISCOMs may charge **0.7× ACoS during solar hours (9:00 AM–4:00 PM)** and **1.3× ACoS during non-solar hours**.
3. **Service-charge ceilings (public & community stations):**

| Pricing Layer | Solar Hours (9:00 AM – 4:00 PM) | Non-Solar Hours (4:00 PM – 9:00 AM) | Reference |
| :--- | :--- | :--- | :--- |
| **DISCOM EV Supply Tariff** | Up to **0.7× ACoS** | Up to **1.3× ACoS** | MoP 2024 / Lok Sabha Q.3437 |
| **AC Service Charge Ceiling** | **₹3.00 / kWh** | **₹4.00 / kWh** | MoP 2024 / Lok Sabha Q.3437 |
| **DC Service Charge Ceiling** | **₹11.00 / kWh** | **₹13.00 / kWh** | MoP 2024 / Lok Sabha Q.3437 |

For state-by-state LT and HT DISCOM rates, see our [state-wise EV charging station electricity tariff guide](https://thetrifusion.in/blog/ev-charging-station-electricity-tariff-state-wise-india-2026-27).

### Where Idle Fees Sit Legally and Commercially

MoP ceilings regulate per-kWh electricity supply and service charges. An **idle fee** (overstay fee) is a time-based bay-occupancy charge applied only after charging completes and a disclosed grace period expires. Whether a specific idle fee is permitted at a given site can also depend on state rules, the land or host agreement, and consumer-protection requirements, so confirm the position for each location and disclose the fee clearly. Published 2026 Indian network guides describe idle fees as common practice: [Exicom's EV charging parking guide](https://www.exicom.com/insights/blogs/ev-charging-parking-costs-guide) cites **₹2–₹5 per minute** after a **5–10 minute grace period**, while [VahanBazaar's India charging comparison](https://vahanbazaar.in/tips/public-ev-charging-networks-compared-india-vahanbazaar) cites roughly **₹1–₹2 per minute** on major networks. Both treat idle fees as separate from venue parking charges.

On tax invoices, keep **Energy/Charging Service Charges** and **Idle/Overstay Charges** as separate line items with applicable GST so drivers can verify kWh delivered versus post-charge minutes. See our [GST on EV charging and CPO invoicing guide](https://thetrifusion.in/blog/gst-on-ev-charging-india-18-percent-cpo-invoicing) for HSN/SAC and 18% GST invoicing details.

---

## 2. Worked Margin Math: Solar vs Non-Solar DC Fast Charging

Take an illustrative 60 kW highway DC station where the DISCOM's ACoS is **₹7.50/kWh** under the MoP 2024 split:

- **Solar hours (9:00 AM–4:00 PM):** 0.7 × ₹7.50 = **₹5.25/kWh** upstream.
- **Non-solar hours (4:00 PM–9:00 AM):** 1.3 × ₹7.50 = **₹9.75/kWh** upstream.

That **₹4.50/kWh swing** hits before transformer losses, AC-DC rectifier conversion losses, and payment fees:

- At a flat **₹18.00/kWh (excl. GST)**, gross energy spread is **₹12.75/kWh** at 1:00 PM but falls to **₹8.25/kWh** at 8:00 PM during peak highway queues.
- With a **two-band ToD tariff**—say **₹16.00/kWh** (solar) and **₹20.50/kWh** (non-solar)—fleet cabs and flexible drivers shift midday top-ups into the solar window, while evening sessions cover higher DISCOM cost and hardware capex.

Now factor in overstay. If a car takes 30 kWh in 35 minutes at the non-solar ₹20.50/kWh rate (₹615 excl. GST) and sits at 100% SoC for 45 minutes, a station without idle fees earns **₹0** during those 45 minutes and loses the next waiting car. Adding a **10-minute grace period** plus **₹2.50/min** idle fee either prompts the driver to unplug at minute 8 (freeing the bay for the next session) or recovers ₹87.50 across 35 billed idle minutes.

---

## 3. OCPP 1.6J Status Logic & 2.0.1 Charging States for Fault-Safe Idle Detection

The most common CSMS billing bug is starting the idle clock whenever `MeterValues` reports 0 W or whenever a connector leaves `Charging`. That triggers false penalties and immediate chargebacks.

Under OCPP 1.6J, each connector reports one of nine statuses in `StatusNotification.req`, as defined in the [OCPP 1.6 `ChargePointStatus` enum](https://docs.rs/open_ocpp/latest/open_ocpp/v16/types/enums/enum.ChargePointStatus.html) and explained in the [OCPP Handbook transaction lifecycle](https://ocpp-handbook.vercel.app/modules/07-the-transaction-lifecycle):

| OCPP 1.6J Status | Physical Cause | Bill Idle Fee? | Engineering Rule |
| :--- | :--- | :--- | :--- |
| **`Charging`** | Active energy transfer | **No** | Energy tariff active |
| **`SuspendedEV`** | Vehicle BMS stopped drawing current (100% SoC, user charge limit, or thermal pause) | **Yes (after confirmation + grace)** | Confirm SoC ≥ 98% (DC) or sustained 0 A draw for 120–180 s before starting grace |
| **`SuspendedEVSE`** | Charger/CSMS paused delivery (load management or grid limit) | **Never** | Station caused the pause; do not penalize driver |
| **`Finishing`** | `StopTransaction` sent, cable still plugged in | **Yes (after grace)** | Cleanest trigger: energy session closed, bay still occupied |
| **`Faulted` / `Unavailable`** | Hardware trip, E-stop, grid undervoltage | **Never** | Station or grid fault—never bill overstay |
| **`Available`** | Cable unplugged and holstered | **Stop immediately** | Finalize ledger and release wallet hold |

### OCPP 2.0.1 Equivalent: `TransactionEvent` Charging States

OCPP 2.0.1 has no `Finishing` status. Instead, `TransactionEventRequest` carries `transactionInfo.chargingState` (`ChargingStateEnumType`):

| 2.0.1 `chargingState` | Meaning | Idle-Fee Handling |
| :--- | :--- | :--- |
| **`Charging`** | Energy is flowing to the EV | No idle fee |
| **`SuspendedEV`** | Charging suspended by the EV | Same confirmation + grace rules as 1.6J |
| **`SuspendedEVSE`** | Charging suspended by the EVSE | Never bill idle |
| **`EVConnected`** | EV is connected but not charging | Candidate for post-transaction idle only if the transaction has ended or energy transfer has stopped; otherwise treat like a pre-charge plug-in |
| **`Idle`** | No EV connected | Stop idle accrual |

In 2.0.1 the transaction can start and end at configurable points (`TxStartPoint` / `TxStopPoint`, such as `EVConnected` or `EnergyTransfer`), so a station may report `EVConnected` before charging begins. Base idle detection on the combination of `eventType` (`Started`, `Updated`, `Ended`), `chargingState`, and connector status rather than on `EVConnected` alone.

### CSMS Idle-Detection State Flow

```text
  [Charging]
      ├──► SuspendedEVSE / Faulted ──► PAUSE (never start grace timer)
      ├──► SuspendedEV (Power < 100W for 120s, SoC >= 98% or AC 0A 180s)
      │        └──► Start GRACE TIMER (10 min) + Push/WhatsApp alert
      └──► StopTransaction + Finishing
               └──► Start GRACE TIMER (if not already running)
                        ├──► Available before grace ends ──► ₹0 idle fee
                        └──► Still plugged after grace ──► Bill PARKING_TIME
                                 ├──► Enforce hard rupee cap (e.g. ₹300–₹500)
                                 └──► Stop on Available OR WebSocket drop
```

### Four Edge Cases Indian CSMS Teams Must Handle

1. **AC Type 2 chargers lack SoC:** Standard 7.4/22 kW AC chargers using the IEC 61851-1 PWM control pilot do not receive battery SoC from the vehicle, so OCPP 1.6J `MeterValues` normally carry no `SoC` measurand on AC. If a driver sets an in-car delayed-charge schedule, the car enters `SuspendedEV` immediately. Require a minimum delivered energy threshold (e.g., `>= 0.5 kWh`) before treating `SuspendedEV` as "charge complete."
2. **Stuck `Finishing` microswitches & WebSocket drops:** Older CCS2 gun holsters sometimes fail to register `Available` after unplugging, or 4G drops mid-session. Always enforce a **per-session idle-fee cap** and freeze idle accrual if the charger misses `Heartbeat` messages beyond a configured threshold (for example, three missed intervals).
3. **Mid-session ToD boundary crossing:** If a session runs from 3:40 PM to 4:25 PM IST, do not bill the entire session at the start-time rate. Slice consumption using timestamped `MeterValues` (e.g., 60–300 s `MeterValueSampleInterval`) so Wh before 16:00 IST use the solar rate and Wh from 16:00 IST onward use the non-solar rate.
4. **Offline transaction replay:** When a basement or highway charger reconnects and replays queued transactions, evaluate ToD bands using the **charge point's NTP-synced UTC timestamp**, not server arrival time, and auto-waive idle fees if offline state prevented grace alerts from reaching the driver.

---

## 4. Modeling ToD Tariffs & Idle Fees in OCPI 2.2.1

For CPOs connecting to roaming eMSPs or national hubs, proprietary pricing breaks settlement. The [OCPI 2.2.1 Tariffs module (`mod_tariffs.asciidoc`)](https://github.com/ocpi/ocpi/blob/2.2.1/mod_tariffs.asciidoc) defines four exact `TariffDimensionType` values:

- **`ENERGY`:** Billed in **kWh** (`step_size` multiplier = **1 Wh**).
- **`FLAT`:** Flat per-session fee.
- **`TIME`:** Active charging time in **hours** (`step_size` multiplier = **1 second**).
- **`PARKING_TIME`:** Non-charging (idle/overstay) time in **hours** (`step_size` multiplier = **1 second**).

### Four OCPI 2.2.1 Details Developers Commonly Get Wrong

1. **No `IDLE_TIME` enum:** OCPI 2.2.1 uses `PARKING_TIME` for time plugged in without charging. Inventing a custom enum breaks eMSP parsing.
2. **Hourly price unit:** `PARKING_TIME` price is always **per hour**. A **₹2.00/minute** idle fee billed per minute must be encoded as `price: 120.0` with `step_size: 60` (60 seconds). Writing `price: 2.0` bills ₹2/hour.
3. **`min_duration` measures total session duration, not post-charge idle duration:** Per OCPI 2.2.1, `TariffRestrictions.min_duration` is the minimum duration in seconds the charging session must last before that TariffElement becomes active, not the time since charging stopped. OCPI has no standard field for a post-charge grace period, so CPOs publish the `PARKING_TIME` rate in OCPI, state the grace period clearly in `tariff_alt_text`, and apply the grace in their own billing before populating `total_parking_time` in the Charge Detail Record (CDR)—roaming partners should agree this handling in advance.
4. **`vat` for Indian GST:** `price` is always tax-exclusive; set `vat: 18.0` for 18% GST (omitting `vat` differs from `0.0`).

### Reference OCPI 2.2.1 Tariff JSON (India Solar/Non-Solar ToD + ₹2/Min `PARKING_TIME`)

```json
{
  "country_code": "IN",
  "party_id": "CPO",
  "id": "DC60_TOD_IDLE_2026",
  "currency": "INR",
  "type": "REGULAR",
  "tariff_alt_text": [
    {
      "language": "en",
      "text": "Solar 09:00-16:00: Rs 16/kWh. Non-solar: Rs 20.5/kWh. Idle fee Rs 2/min after 10-min post-charge grace. +18% GST."
    }
  ],
  "elements": [
    {
      "price_components": [{ "type": "ENERGY", "price": 16.0, "vat": 18.0, "step_size": 100 }],
      "restrictions": { "start_time": "09:00", "end_time": "16:00" }
    },
    {
      "price_components": [{ "type": "ENERGY", "price": 20.5, "vat": 18.0, "step_size": 100 }],
      "restrictions": { "start_time": "16:00", "end_time": "09:00" }
    },
    {
      "price_components": [{ "type": "PARKING_TIME", "price": 120.0, "vat": 18.0, "step_size": 60 }]
    }
  ],
  "last_updated": "2026-12-21T05:00:00Z"
}
```

Notice that `start_time: "16:00"` with `end_time: "09:00"` wraps cleanly across midnight in the `Location` object's local time zone (`Asia/Kolkata`). For roaming hub integration and CDR settlement, see our [OCPI roaming guide for India](https://thetrifusion.in/blog/ocpi-roaming-guide-india-cpo-emsp-hub).

---

## 5. Prepaid UPI Wallets, Zero-Balance Overstay & Driver UX

Most Indian EV drivers pay via **UPI-funded prepaid wallets** rather than open-ended credit card pre-authorizations. That creates a classic edge case: a driver starts with ₹300, consumes ₹295 of energy, auto-stops at ₹5 remaining, and stays plugged in for 30 minutes—accruing ₹60 in idle fees against a ₹5 balance.

Three production patterns solve this cleanly:

1. **Configurable reserve buffer:** Hold ₹50–₹100 (or stop energy delivery slightly before zero balance) at high-demand sites with idle fees, releasing any unused buffer immediately on `Available`.
2. **Capped negative-balance ledger—never trap the car:** Allow the wallet to go negative up to the idle-fee cap, send a UPI settlement link, and block the *next* session until cleared. Never keep a CCS2 connector physically locked over an unpaid idle fee.
3. **UPI AutoPay & fleet postpaid:** Pair retail wallets with UPI AutoPay mandates or monthly corporate invoicing for fleets. See our [EV charging payments guide (UPI, RFID & Plug & Charge)](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).

### Driver UX Rules That Prevent Disputes

- **Upfront rate card:** Show the active ToD band, next rate-change time, grace duration, and per-minute idle rate on the Start Charging screen.
- **Three-stage notifications:** Trigger push + SMS/WhatsApp alerts at (1) **85%–90% SoC**, (2) **charge complete / grace started**, and (3) **idle fee active**.
- **Live grace countdown:** Display a ticking grace-period timer on the active session screen.
- **Occupancy-aware waiver (optional):** Activate idle fees only when ≥50% of connectors at the station are occupied, and auto-waive if notifications failed or the charger went offline during `Finishing`.

---

## 6. Pre-Launch Checklist for Indian CPOs

- [ ] **SERC ToD slots mapped:** Verify whether each station's DISCOM ToD slots match the 9:00 AM–4:00 PM MoP solar window.
- [ ] **MoP ceilings checked:** Confirm public/community service charges stay within ₹3/₹4 (AC) and ₹11/₹13 (DC) ceilings where applicable.
- [ ] **16:00 IST boundary tested:** Run a simulator session from 15:55 to 16:05 IST and verify `MeterValues` slices kWh accurately across both bands.
- [ ] **Exclusion states verified:** Confirm `SuspendedEVSE` and `Faulted` never start the grace timer.
- [ ] **Cap & heartbeat guard live:** Enforce a hard per-session idle-fee cap and halt billing if OCPP WebSocket heartbeats drop.
- [ ] **OCPI 2.2.1 validated:** Verify `PARKING_TIME` uses hourly pricing (`₹/min × 60`), `step_size: 60`, and `vat: 18.0`.
- [ ] **Separate GST line items:** Split Energy Charges, Idle Charges, and GST on every tax invoice.

Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI. If you are building or upgrading an EV charging CSMS, driver app, or roaming billing engine in India, explore our [EV charging app development services](https://thetrifusion.in/services/ev-charging-app-development) or speak with our team—call or WhatsApp **+91 63781 33780** or request a quote at [thetrifusion.in](https://thetrifusion.in/services/ev-charging-app-development).

---

## Frequently Asked Questions

### Are EV charging idle fees legal in India?

The Ministry of Power's September 2024 guidelines make operating an EV charging station an unlicensed activity, and they set ceilings on electricity supply tariffs and service charges rather than addressing idle fees directly. Idle fees are widely used by Indian public networks as a commercial bay-occupancy charge. Disclose the grace period and per-minute rate before the session starts, invoice them separately with applicable GST, and check any state rules or host-site agreements that apply to the location.

### What are the Ministry of Power solar hours and service-charge ceilings in India?

Under the MoP 2024 EV Charging Guidelines (cited in Lok Sabha Q.3437, March 2025), solar hours are **9:00 AM–4:00 PM** (DISCOM supply up to 0.7× ACoS) and non-solar hours are the remaining hours (up to 1.3× ACoS) through 31 March 2028. Service-charge ceilings for public and community stations are **₹3/kWh (solar) and ₹4/kWh (non-solar) for AC**, and **₹11/kWh (solar) and ₹13/kWh (non-solar) for DC**.

### Why must a CSMS never bill an idle fee during OCPP `SuspendedEVSE`?

`SuspendedEVSE` means the **charger or CSMS** paused energy delivery—such as for dynamic load management or transformer protection—not the vehicle. Penalizing a driver while the station withholds power is technically wrong and triggers disputes.

### How is a ₹2/minute Indian idle fee encoded in OCPI 2.2.1?

Use `PriceComponent` with `type: "PARKING_TIME"`, `price: 120.0` (hourly rate, since OCPI defines `PARKING_TIME` in hours), `step_size: 60` (1-minute blocks), and `vat: 18.0`. Document the post-charge grace window in `tariff_alt_text` and subtract it when computing `total_parking_time` in the CDR. Because OCPI applies `step_size` to the total of a dimension across the session, any `PARKING_TIME` recorded before charging (for example, time plugged in before the driver authorizes) is included in that total.

### How does dynamic pricing handle a session crossing 4:00 PM IST?

The CSMS slices energy using timestamped OCPP `MeterValues` (e.g., 1–5 minute intervals). Wh delivered before 16:00 IST are billed at the solar-hour rate, and Wh from 16:00 IST onward are billed at the non-solar rate.

### Should a DC charger keep the CCS2 gun locked if a driver owes an idle fee?

No. Keeping a vehicle physically trapped creates safety hazards and connector damage. Unlock the gun normally when the session stops, use a wallet reserve buffer or capped negative balance, and collect via UPI before the next session.
