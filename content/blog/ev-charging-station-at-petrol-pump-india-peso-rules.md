---
title: "EV Charger at a Petrol Pump in India: PESO & PNGRB Rules"
meta_description: "PESO 2025 distances, PNGRB Schedule 6, CEA 2023 cabling rules and OCPP interlocks for setting up an EV charging station at a petrol pump in India."
slug: "ev-charging-station-at-petrol-pump-india-peso-rules"
date: 2026-12-18
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/software-development"
target_query: "EV charging station at petrol pump India / PESO guidelines minimum distance rules"
sources:
  - "https://peso.gov.in/web/sites/default/files/2025-01/EVS%20BSS%20Final%20Guidelines%2020-01-2025.pdf"
  - "https://peso.gov.in/web/en/updates/installation-electric-vehicle-chargingbattery-swapping-facilities-retail-outlet-guidelines"
  - "https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/D.%20Technical%20Standards%20and%20Specifications%20including%20Safety%20Standards%20(T4S)/D.5.%20Retail%20Outlets%20T4S%20Regulations/20250723-RO-T4S-Post-Amendment.pdf"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042&lang=1&reg=1"
  - "https://tzi.app/developers/ocpp/1.6/types"
---

# EV Charging Station at a Petrol Pump in India: PESO, PNGRB & CEA Rules

**Short answer:** Setting up an EV charging station in India is an unlicensed activity, but installing one inside a petrol pump requires prior PESO layout approval, strict non-hazardous-zone clearances (3 m to 9 m), PNGRB Schedule 6 electrical and ESD interlocks, and CEA 2023 underground cabling compliance. TheTriFusion breaks down every rule and the OCPP software controls required.

A petrol pump already has highway frontage, land control, washrooms and steady vehicle traffic. If you are a Charge Point Operator (CPO) or fuel-retail partner building a backend for multi-site chargers, see our [EV charging app and CMS development service](https://thetrifusion.in/services/ev-charging-app-development). Oil Marketing Companies (OMCs) had installed **27,737** EV public charging stations across India in the five years up to 1 March 2026 ([PIB PRID 2246042](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042&lang=1&reg=1)), yet only **22,753** were operational — so **4,984 units (18.0%)** were not operational. Reliable uptime depends on getting both forecourt compliance and OCPP operations right.

## The three regulators every petrol-pump EV project answers to

Public EV charging is de-licensed under India's power framework, but a petroleum retail outlet (RO) is a licensed flammable-fuel facility under the Petroleum Rules, 2002. Co-locating an EV charger or battery-swapping cabinet puts the site under three overlapping regulators:

1. **PESO (Petroleum and Explosives Safety Organisation):** Approves the revised site layout before installation. On 20 January 2025, the Chief Controller of Explosives, Nagpur issued [Circular No. C.VIII(3)125/CIRCULAR/PETROLEUM](https://peso.gov.in/web/sites/default/files/2025-01/EVS%20BSS%20Final%20Guidelines%2020-01-2025.pdf) (published on the [PESO portal](https://peso.gov.in/web/en/updates/installation-electric-vehicle-chargingbattery-swapping-facilities-retail-outlet-guidelines) on 21 January 2025 and copied to IOCL, BPCL, HPCL, Nayara, Reliance, MRPL and Shell) setting uniform separation distances and non-hazardous-zone placement rules.
2. **PNGRB (Petroleum and Natural Gas Regulatory Board):** Governs engineering, electrical safety, fire protection, automation and operating procedures under **Schedule 6** of the [Retail Outlets T4S Regulations (consolidated post-amendment, July 2025)](https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/D.%20Technical%20Standards%20and%20Specifications%20including%20Safety%20Standards%20(T4S)/D.5.%20Retail%20Outlets%20T4S%20Regulations/20250723-RO-T4S-Post-Amendment.pdf) (Schedule 6 was inserted by the 2022 amendment, in force from 14 December 2022). Under Regulation 8 and Section 28 of the PNGRB Act, 2006, unrectified defaults can trigger civil penalties up to **₹1 crore per contravention**, plus **₹10 lakh per day** for continuing failure, and suspension or termination of operations.
3. **CEA (Central Electricity Authority):** Governs electrical safety and underground cable routing under **Regulation 124** of the [CEA (Measures relating to Safety and Electric Supply) Regulations, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf), verified during CEIG and DISCOM inspection.

## PESO 2025 minimum safety distances at retail outlets

The January 2025 PESO circular permits **more than one** EV charging or battery-swapping unit inside a retail outlet if space allows and safety is not compromised. Every unit and its dedicated parking bay must stay **outside the hazardous zone**, must **not** sit above underground petroleum storage tanks, and must **not** obstruct vehicle movement.

| Fuel infrastructure at retail outlet | Minimum clearance to EVSE / BSS | Source |
|---|---|---|
| Fill point of underground petroleum storage tanks (UST) | **3 metres** | PESO Circular (20 Jan 2025), 6(i) |
| Vents of underground petroleum storage tanks | **4 metres** | PESO Circular (20 Jan 2025), 6(ii) |
| MS / HSD / ALDS / CNG / LNG dispensing units | **6 metres** | PESO Circular (20 Jan 2025), 6(iii) |
| CNG installation (from fencing) | **6 metres** (or RO rule, whichever is higher) | PESO 6(vi); PNGRB Schedule 6 |
| ALDS (Auto LPG) installation (from fencing) | **9 metres** | PESO Circular (20 Jan 2025), 6(iv) |
| LNG installation (from fencing) | **9 metres** | PESO Circular (20 Jan 2025), 6(v) |
| LPG unloading point & centre of tank-truck platform | **9 metres** | PESO Circular (20 Jan 2025), 6(vii) |
| LNG unloading point & centre of tank-truck platform | **9 metres** | PESO Circular (20 Jan 2025), 6(viii) |

### The measurement trap most layouts fail on

A common layout mistake is measuring clearances only from the centre of the charger cabinet. [PNGRB Schedule 6, Section 4.0(1)(xviii)](https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/D.%20Technical%20Standards%20and%20Specifications%20including%20Safety%20Standards%20(T4S)/D.5.%20Retail%20Outlets%20T4S%20Regulations/20250723-RO-T4S-Post-Amendment.pdf) says the recommended safety distances "shall be observed" around **all** EV charging equipment — chargers, power units, cooling units, **and the connector at full cable length**. Under [CEA Regulation 124(5)](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf), the vehicle connection must sit within 5 metres of the charging point, and the parked EV must remain completely outside the hazardous zone.

```
         [RO Boundary — EV Bay in a Non-Hazardous Area]
  ┌─────────────────────────────────────────────────────────────────────┐
  │  [EV Bay — Drive-out]   [EVSE on >=30 cm plinth + bollards]         │
  │  (level floor, not      (connector at full cable reach still        │
  │   sloped)                outside hazardous zone; >=100 lux + CCTV)  │
  │                                  │                                  │
  │              <── >= 6 m ─────────┴────────── >= 4 m ──>             │
  │                                                                     │
  │     [MS/HSD Dispenser Island]             [UST Vent Pipes]          │
  │                                                                     │
  │     [Underground Tanks — NO EVSE above, NO EV cables crossing]      │
  │          └── Fill Point (>= 3 m) | Tanker Bay (pause EV on unload)  │
  │                                                                     │
  │  [Sales Room / Forecourt ESD] ══ hardwired/fibre interlock ══▶ EVSE │
  └─────────────────────────────────────────────────────────────────────┘
```

PNGRB Schedule 6 says the battery charging or swapping facility should preferably be located in a **non-hazardous area** of the service station that does not hinder existing facilities or vehicle movement, with vehicles preferably parked in a **drive-out position** (or drive-through side island) so EVs exit without blocking refuelling or fire-tender access. For general bay sizing and turning radii, see our [EV charging station layout design guide](https://thetrifusion.in/blog/ev-charging-station-layout-design-india).

## Civil, electrical and fire rules unique to a fuel forecourt

Because petrol vapours are heavier than air and pool near ground level, PNGRB Schedule 6 and CEA Regulation 124 enforce stricter civil and electrical rules than standalone sites:

### 1. Bay level, plinth height and air intakes
- **Level parking place:** PNGRB Schedule 6, Section 4.0(1)(i)(c) says the designated parking place at the EV charging point should not be sloped, to prevent accidental cable or cord pulling and the EVSE being toppled by an EV.
- **Plinth and socket height:** Foundation must be **≥ 30 cm above ground** (higher in low-lying areas), and any supply socket-outlet must sit **≥ 800 mm above finished ground level** (PNGRB Schedule 6 and [CEA Regulation 124(2)](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)).
- **Ventilation intakes:** Mechanically ventilated charger intakes must be **≥ 1.0 m above ground** and face away from the hazardous area (PNGRB Schedule 6, Section 5.0(3)(i)(e)).

### 2. Enclosure durability and underground cabling
- **IP, IK and fire-retardant body:** Outdoor RO chargers require at least **IP54** ingress protection, **IK10** impact rating on the body, **IK08** on the display, a halogen-free, fire-retardant enclosure with self-extinguishing properties (CEA Regulation 126(1)), and lockable doors with automatic isolation when opened.
- **Tethered Mode 3 / Mode 4 only:** Four-wheeler bays must use Mode 3 (AC) or Mode 4 (DC) tethered cables. Portable sockets, extension cords, second supply leads and plug adaptors are prohibited under PNGRB Schedule 6 and CEA Regulation 124(3)–(6).
- **Cables around underground oil tanks:** Under [CEA Regulation 124(15)–(17)](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf), three-phase chargers must use **four-core cable**; underground cables **must not cross underground oil tanks or oil pipelines**; and cables under vehicle passages should be avoided — if unavoidable, bury them at **≥ 1 metre depth** with continuous runs (no mid-run joints), in conduits/trays, documented on layout drawings and labelled at both ends.

### 3. Earthing, RCDs, lightning and forecourt fire kit
- **RCD & earthing:** Dedicated final sub-circuit per charger with a voltage-independent **30 mA RCD** (minimum Type A, IS 732-2018) interrupting all live conductors including neutral, permanently marked, plus earth-continuity monitoring and **IS 3043** earthing.
- **Lightning & DC discharge:** Lightning protection is mandatory (CEA 124(7)) alongside Surge Protection Devices (SPDs). Connectors above 60 V DC must lock onto the vehicle inlet and stay locked above 60 V to earth; within 1 second of disconnect, accessible voltage must fall to **≤ 42.4 Vpeak (30 Vrms) or 60 V DC** with stored energy **< 20 J** (CEA 124(9)–(13)).
- **Fire & site safety:** Dry sand fire buckets, **CO2 and DCP fire extinguishers**, first-aid box with trained staff, bilingual (English/Hindi and district language) electric-shock resuscitation chart, **≥ 100 lux** lighting, wheel stops and bollards, and **CCTV with ≥ 24-hour recording retention**.

## Battery-swapping cabinets at petrol pumps

PESO's January 2025 circular and PNGRB Schedule 6 apply the **same 3 m / 4 m / 6 m / 9 m clearances** to 2W/3W battery-swapping stations (BSS). [PNGRB Schedule 6, Annexure II](https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/D.%20Technical%20Standards%20and%20Specifications%20including%20Safety%20Standards%20(T4S)/D.5.%20Retail%20Outlets%20T4S%20Regulations/20250723-RO-T4S-Post-Amendment.pdf) adds cabinet-level requirements:

- **Cabinet specs:** Minimum **IP54** enclosure with enclosed sealed charging slots (typically 48 V / 60 V / 72 V packs, 1.5–2 kWh, 0.3–1 C charging), inbuilt meter, emergency shutdown push button, and automatic protection against overcharge, over-discharge, short circuit and high temperature.
- **Per-battery telemetry:** The charger must be capable of recording and communicating **State of Health (SOH), State of Charge (SOC), battery temperature, total charging time, units and total power** per battery.
- **Thermal-runaway firefighting:** Section 3.0(4)(vii) says suitable arrangements may be provided at a battery-swapping facility to extinguish burning batteries, prevent thermal runaway and prevent re-ignition. Operator-assisted swaps must be carried out under the supervision of skilled, trained personnel (Section 4.0(1)(v)).

## Five permitted DISCOM electrical supply setups

A petrol pump's existing supply may not have spare capacity for a DC fast charger, so the site survey must check spare capacity first. [PNGRB Schedule 6, Section 5.0(2)](https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/D.%20Technical%20Standards%20and%20Specifications%20including%20Safety%20Standards%20(T4S)/D.5.%20Retail%20Outlets%20T4S%20Regulations/20250723-RO-T4S-Post-Amendment.pdf) allows five supply setups:

| Supply option | Best fit | Engineering & compliance watchout |
|---|---|---|
| **1. Existing RO supply** | Single 7.4 kW or 22 kW AC charger with spare load | Verify spare capacity, earthing and feeder fault (kA) rating first |
| **2. Upgraded RO supply** | Small site adding 30–60 kW DC on one meter | Forecourt ESD cuts both fuel and EV, but EV kWh sits on commercial tariff |
| **3. Separate dedicated DISCOM EV supply** | Most CPO-run 60–120 kW DC setups at OMC outlets | Gets state EV tariff; interlock with the forecourt emergency system by hardwire or fibre-optic cable should be considered; if the EVSE is not controlled by the filling-station main switch, the supply cubicle needs a prominent warning label |
| **4. Dedicated DISCOM substation at RO** | Highway hubs with multiple 60–120 kW DC units | Size transformer at full connected load (active, reactive, apparent power) outside hazardous zones |
| **5. Autonomous source (solar, BESS, genset)** | Weak-grid highway pumps | Needs reverse-power protection (CEA 124(8)) and non-hazardous BESS placement |

Most third-party CPOs pick **Option 3** to bill electricity on the state EV tariff instead of the fuel station's commercial slab — see our [state-wise EV charging electricity tariff guide](https://thetrifusion.in/blog/ev-charging-station-electricity-tariff-state-wise-india-2026-27).

## What the March 2026 OMC numbers show — and why OCPP software matters

[PIB Press Release PRID 2246042 (27 March 2026)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042&lang=1&reg=1) gives state-wise OMC EV public charging stations (EVPCS) as on 1 March 2026:

| State | OMC EVPCS installed (5 yrs) | Operational | Installed minus operational |
|---|---|---|---|
| Uttar Pradesh | 3,284 | 2,893 | 391 (11.9%) |
| Karnataka | 2,400 | 2,039 | 361 (15.0%) |
| Tamil Nadu | 2,286 | 1,677 | 609 (26.6%) |
| Maharashtra | 2,243 | 1,786 | 457 (20.4%) |
| **Rajasthan** | **1,985** | **1,740** | **245 (12.3%)** |
| Gujarat | 1,488 | 1,118 | 370 (24.9%) |
| **All-India OMC total** | **27,737** | **22,753** | **4,984 (18.0%)** |

[PNGRB Schedule 6, Section 5.0(4)(iii)](https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/D.%20Technical%20Standards%20and%20Specifications%20including%20Safety%20Standards%20(T4S)/D.5.%20Retail%20Outlets%20T4S%20Regulations/20250723-RO-T4S-Post-Amendment.pdf) mandates that RO chargers incorporate a harmonised protocol such as **OCPP**. At a petrol pump, your Charge Station Management System (CSMS) must handle four site-specific realities:

### 1. Tanker-unloading pause without corrupting sessions
PNGRB Schedule 6, Section 4.0(1)(xv) says **EV charging shall be stopped during tanker unloading or refueller loading**. Flipping a breaker mid-session opens DC contactors under load and orphans UPI pre-authorisations. Instead, provide a one-tap "Tanker Unloading Pause" in the site-operator app that stops active sessions cleanly (controlled DC ramp-down) and sends OCPP `ChangeAvailability` → `Inoperative` ([OCPP 1.6 Types](https://tzi.app/developers/ocpp/1.6/types)), showing "Paused — fuel delivery in progress" to drivers, then restores `Operative` when unloading ends.

### 2. Manned-hours scheduling
Under PNGRB Schedule 6, Section 6.0(3)(ii), operator-assisted RO chargers must be available **only when the retail outlet is manned**. For non-24-hour pumps, schedule automated `Inoperative` / `Operative` windows in the CSMS so drivers do not route to a closed forecourt overnight.

### 3. Forecourt ESD trips vs hardware faults
Because the EVSE supply interlocks with the forecourt Emergency Shutdown (ESD), a safety drill or ESD press drops power or sends `ChargePointErrorCode: EmergencyStop` in `StatusNotification.req` ([OCPP 1.6 Types](https://tzi.app/developers/ocpp/1.6/types)). Separate **forecourt ESD events** (alert site manager to verify and reset) from **internal rectifier or insulation faults** (dispatch technician). See our [OCPP diagnostics and fault codes guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) for triage rules.

### 4. Dealer settlement and OCPI roaming
Dealers need clean monthly statements separating EV kWh, DISCOM reimbursement, GST invoices and per-kWh or rent share — independent of fuel POS — while drivers expect roaming discovery across networks via OCPI. Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI.

## Pre-submission & audit checklist

Verify every item below (aligned with PESO's Jan 2025 circular and PNGRB Schedule 6 Annexure III) before submitting drawings to your OMC office and PESO circle:

- [ ] **Hazardous-zone drawing:** Operating and non-operating boundaries marked; EVSE, power/cooling unit, parked car and connector at full cable length all outside the hazardous zone.
- [ ] **PESO 2025 clearances:** 3 m (UST fill), 4 m (UST vents), 6 m (MS/HSD/ALDS/CNG/LNG dispensers & CNG fence), 9 m (ALDS/LNG fence & LPG/LNG unloading).
- [ ] **Underground checks:** No EVSE above fuel tanks; no EV cables crossing oil tanks/pipelines (≥ 1 m depth if crossing vehicle passage, continuous cable without joints).
- [ ] **Civil & mechanical:** Level drive-out bay (parking place not sloped), ≥ 30 cm plinth, ≥ 800 mm socket, ≥ 1.0 m air intake facing away from fuel zone, wheel stops, bollards, ≥ 100 lux lighting, CCTV (≥ 24 h retention).
- [ ] **Electrical & ESD:** Complete SLD with fault levels, 4-core 3-phase cable, IS 3043 earthing, 30 mA Type A RCD (IS 732-2018), lightning/SPD protection, and hardwired/fibre-optic forecourt ESD interlock.
- [ ] **Fire & maintenance:** Dry sand buckets, CO2/DCP extinguishers, first-aid box, bilingual resuscitation chart, staff trained on tanker-unloading pause, and Annexure III periodic checks (rectifier cleaning, contactor/IMD retorque, SPD & RCD tests).
- [ ] **CSMS live:** OCPP link tested (dual-SIM on highways), tanker-pause `ChangeAvailability` tested, separate EV meter reconciled, and GST invoicing active.

For general DISCOM and business setup steps outside fuel stations, read [starting an EV charging station business in India](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals).

## Frequently asked questions

### Do I need a separate licence to install an EV charger at my petrol pump in India?
No electricity-selling licence is needed because public EV charging is de-licensed ([PIB PRID 2246042](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042&lang=1&reg=1)). However, because a petrol pump operates under the Petroleum Rules, 2002, you **must** obtain prior layout approval from **PESO**, consent from your OMC (IOCL, BPCL, HPCL, Nayara, etc.), and DISCOM/CEIG electrical clearance.

### What is the minimum distance between a petrol dispenser and an EV charger in India?
Under [PESO Circular No. C.VIII(3)125/CIRCULAR/PETROLEUM (20 Jan 2025)](https://peso.gov.in/web/sites/default/files/2025-01/EVS%20BSS%20Final%20Guidelines%2020-01-2025.pdf), EV chargers and battery-swapping units must sit at least **6 metres** from MS, HSD, ALDS, CNG or LNG dispensers, **3 metres** from underground tank fill points, **4 metres** from tank vent pipes, and **9 metres** from Auto LPG/LNG fencing and LPG/LNG tanker unloading platforms.

### Can I install more than one EV charger at a single petrol pump?
Yes. Clause 1 of the January 2025 PESO guidelines permits more than one EV charging or battery-swapping facility inside a retail outlet if adequate space exists, every unit and parking bay stays outside the hazardous zone, and vehicle movement is unobstructed.

### Does EV charging have to stop when a fuel tanker is unloading?
Yes. [PNGRB Schedule 6, Section 4.0(1)(xv)](https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/D.%20Technical%20Standards%20and%20Specifications%20including%20Safety%20Standards%20(T4S)/D.5.%20Retail%20Outlets%20T4S%20Regulations/20250723-RO-T4S-Post-Amendment.pdf) requires stopping EV charging during tanker unloading or refueller loading. CPOs should give site staff an OCPP `ChangeAvailability` (`Inoperative`) pause button so sessions ramp down cleanly instead of tripping a main breaker.

### Can the EV charger use a separate electricity meter from the petrol pump?
Yes. PNGRB Schedule 6, Section 5.0(2) permits a dedicated DISCOM supply for the EVSE so you can use state EV tariffs, but where the EVSE has a separate supply, Schedule 6 says consideration shall be given to interlocking it with the forecourt emergency system by hardwire or fibre-optic cable. If the EVSE is not controlled by the filling-station main switch, a prominent warning label must be mounted on its supply cubicle.

### Can underground EV power cables pass over underground petrol tanks?
No. [CEA Regulation 124(16)](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf) prohibits underground EV cables from crossing underground oil tanks or oil pipelines, and PNGRB Schedule 6 requires documenting all cable routes outside hazardous areas on the site layout drawing.

---

Planning to deploy or manage EV chargers across petrol pumps and highway retail outlets? TheTriFusion builds OCPP-compliant CSMS platforms, driver apps, dealer settlement dashboards and OCPI roaming integrations for Indian CPOs. Message us on WhatsApp or call **+91 63781 33780**, or request a quote on our [EV charging app development page](https://thetrifusion.in/services/ev-charging-app-development).
