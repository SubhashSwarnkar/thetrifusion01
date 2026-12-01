---
title: "EV Charger Load Management with OCPP: India Guide"
meta_description: "How OCPP smart charging profiles and a CMS load manager keep EV chargers within sanctioned load and ToD tariffs in Indian societies, offices and depots."
slug: "ev-charger-load-management-ocpp-smart-charging-india"
date: 2026-12-01
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/services/devops"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charging load management software India (OCPP smart charging load balancing)"
sources:
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/call.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/datatypes.py"
  - "https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://egazette.gov.in/WriteReadData/2023/246571.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1945236&lang=2&reg=48"
  - "https://jankalyanfile.rajasthan.gov.in/Content/UploadFolder/DepartmentMaster/9/2025/Oct/30409/9149fb6c6-f0d3-4e88-9527-8361a8a092a4.pdf"
  - "https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2FSeeking_Public_Comments_on_draft_List_of_Relevant_Standards_applicable_under_CEA_Measures_relating_to_Safety_and_Electric_Supply_Regulation_2023_and_Amendments_thereof.pdf"
  - "https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/"
  - "https://www.chargesim.com/blog/building-a-smart-charging-backoffice-with-ocpp-a-guide-for-development-teams"
  - "https://en.wikipedia.org/wiki/SAE_J1772"
  - "https://voltedgeenergy.in/platform/features/load-balancing"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://plugone.in"
  - "https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india"
  - "https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india"
---

# EV Charger Load Management with OCPP: Smart Charging for Indian Societies, Offices and Fleet Depots

**Short answer:** EV load management keeps a group of chargers under one power limit, such as a society's sanctioned load or a depot transformer. The CMS reads a meter, works out each charger's share and sends OCPP charging profiles. TheTriFusion builds this in a CMS with safe offline defaults, ToD-aware schedules and read-back checks.

On most Indian sites, the chargers' combined rating is bigger than the connection can carry, and a sanctioned-load upgrade takes time and money. Load management lets you install more chargers and share the power in software. This guide is for CPOs, builders, RWAs and fleet operators who are building or buying [EV charging management software (CMS & app)](https://thetrifusion.in/services/ev-charging-app-development). It covers what OCPP lets the CMS control, how to design the allocation algorithm, and where Indian rules and tariffs come in.

We do not repeat protocol migration here. For 1.6J vs 2.0.1 in depth, see our [OCPP 1.6J to 2.0.1 migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india). For what happens inside the charger (control pilot, contactor, metering), see the [EVSE controller guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india).

## What the rules in India actually say about load and tariffs

**Sanctioned load.** The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* (17 September 2024) let residences, offices and housing societies charge from existing connections or take a separate metered EV connection. If charging needs more than the current sanctioned load, the owner or Group Housing Society "will apply to the distribution licensee" for an increase ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Load management lets you size that request to real demand, not the sum of nameplates.

**Smart charging is named in policy.** The same guidelines define smart charging as optimising charging "according to distribution grid constraints, utilization of renewable energy sources and customer preference", which helps reduce transformer overloading. They also say public CPOs "may maximise amount of smart charging instead of uncontrolled/unmanaged charging". Open protocols such as OCPP are recommended, not mandated ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

**Time-of-Day (ToD) tariffs.** The Electricity (Rights of Consumers) Amendment Rules, 2023 require ToD tariffs for commercial and industrial consumers with maximum demand above 10 kW from no later than 1 April 2024, and for most other non-agricultural consumers by 1 April 2025. Solar-hour tariffs must be at least 20% below the normal tariff. Peak-hour tariffs must be at least 1.20 times normal for C&I and 1.10 times for others. ToD applies to the energy charge component ([Gazette G.S.R. 437(E)](https://egazette.gov.in/WriteReadData/2023/246571.pdf); [PIB, 2 August 2023](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1945236&lang=2&reg=48)).

For electricity supplied to EV charging stations, the MoP guidelines add a specific rule: a single-part tariff not above the Average Cost of Supply (ACoS) till 31 March 2028, with 0.7 × ACoS in solar hours (9 AM–4 PM) and 1.3 × ACoS in the remaining hours ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Actual billing follows your state commission's order.

**A state example: Rajasthan.** RERC's FY 2025-26 order (3 October 2025) for JVVNL, AVVNL and JdVVNL keeps EV charging stations (LT-8 and HT-6) at ₹6.00 per unit. For consumers with connected load above 10 kW it applies a 5% surcharge 6–8 AM, a 10% rebate 12–4 PM and a 10% surcharge 6–10 PM on energy charges ([RERC order, FY 2025-26](https://jankalyanfile.rajasthan.gov.in/Content/UploadFolder/DepartmentMaster/9/2025/Oct/30409/9149fb6c6-f0d3-4e88-9527-8361a8a092a4.pdf)). Rajasthan's cheap window is noon to 4 PM, not the MoP's 9 AM–4 PM, so store ToD windows as per-site data and check the current order before configuring them.

**Safety.** The CEA (Measures relating to Safety and Electric Supply) Regulations, 2023 require EV charging stations to have "separate protection against the overload of input supply and output supply", and each charging point to be supplied "by a dedicated sub-circuit protected by an overcurrent protective device" ([CEA draft list of relevant standards, quoting Regulations 124(1) and 125(1)](https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2FSeeking_Public_Comments_on_draft_List_of_Relevant_Standards_applicable_under_CEA_Measures_relating_to_Safety_and_Electric_Supply_Regulation_2023_and_Amendments_thereof.pdf)). Software limits sit on top of breakers and protection. They never replace them.

## How OCPP 1.6J smart charging works

OCPP 1.6 says smart charging lets a Central System influence "the charging power or current of a specific EV, or the total allowed energy consumption on an entire Charge Point / a group of Charge Points", for example based on a grid connection or "the wiring of a building" ([OCPP 1.6 specification, §3.12](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). The CMS does this by sending `SetChargingProfile` messages.

### The three profile purposes

| Purpose | Where it is set | What it does | Typical use in a load manager |
|---|---|---|---|
| `ChargePointMaxProfile` | Connector 0 only | Caps all connectors of one charge point combined | Hard ceiling per charger or per dual-gun DC unit; safe value if the CMS goes silent |
| `TxDefaultProfile` | Connector 0 (all connectors) or a specific connector | Default limits for new transactions | ToD schedules, "start low" policy before the CMS allocates |
| `TxProfile` | Connector > 0, only during an active transaction | Overrides `TxDefaultProfile` for that transaction; should be deleted when it ends | The live, per-session allocation from the load manager |

*Source: [OCPP 1.6 §3.12.1](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf); enum names from [mobilityhouse/ocpp v1.6](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py).*

If you send a `TxProfile` when no transaction is running on that connector, the charger must discard it and return an error. To attach a limit right at session start, `RemoteStartTransaction.req` can carry a `chargingProfile` whose purpose must be `TxProfile` ([OCPP 1.6 §3.12.1, §6.33](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

### Stacking and the composite schedule

Two rules decide the limit a connector actually applies:

1. **Within one purpose, the highest `stackLevel` wins** among profiles valid at that moment (`validFrom`/`validTo`). Two profiles with the same purpose and `stackLevel` cannot coexist; a new one replaces the old one. This lets you stack a weekly ToD calendar at level 0 and a holiday exception at level 1.
2. **Across purposes, take the minimum.** The composite schedule merges `ChargePointMaxProfile` with `TxProfile` (or `TxDefaultProfile` if there is no `TxProfile`) by taking the lowest value in each time interval ([OCPP 1.6 §3.12.2–3.12.3](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

One trap: a replacement profile with a future `validFrom` makes the charger revert to default behaviour until then, so the spec recommends a start time in the past ([OCPP 1.6 §3.12.2](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

### Schedule anatomy

A profile has a `chargingProfileKind` of `Absolute`, `Recurring` (with `recurrencyKind` `Daily` or `Weekly`) or `Relative`. Its schedule has a `chargingRateUnit` (`A` or `W`), an optional `duration` and `startSchedule`, a list of periods (each with `startPeriod` in seconds from the schedule start, a `limit` and optional `numberPhases`), and an optional `minChargingRate`. The spec describes `minChargingRate` as the EV's minimum useful rate, there so the balancing logic can avoid charging "below minChargingRate" where it is "inefficient" ([OCPP 1.6 §3.12.4, §7.13–7.14](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

**Time zones matter for ToD.** OCPP 1.6 "strongly recommend[s]" UTC for all time values ([§3.13](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). IST is UTC+5:30, so a daily schedule that starts at IST midnight has `startSchedule` at 18:30Z of the previous day. This illustrative `TxDefaultProfile` limits a 32 A single-phase charger to 10 A during a 6–10 PM peak window:

```json
[2, "a1b2c3", "SetChargingProfile", {
  "connectorId": 0,
  "csChargingProfiles": {
    "chargingProfileId": 501,
    "stackLevel": 0,
    "chargingProfilePurpose": "TxDefaultProfile",
    "chargingProfileKind": "Recurring",
    "recurrencyKind": "Daily",
    "chargingSchedule": {
      "duration": 86400,
      "startSchedule": "2026-11-30T18:30:00Z",
      "chargingRateUnit": "A",
      "chargingSchedulePeriod": [
        { "startPeriod": 0,     "limit": 32.0 },
        { "startPeriod": 64800, "limit": 10.0 },
        { "startPeriod": 79200, "limit": 32.0 }
      ]
    }
  }
}]
```

64800 s is 18:00 IST and 79200 s is 22:00 IST, counted from IST midnight. The structure mirrors the daily example in the spec, which limits power to 6 kW between 08:00 and 20:00 ([OCPP 1.6 §3.12.7](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

### Capability discovery and offline behaviour

A smart-charging-enabled charger must report `ChargeProfileMaxStackLevel`, `ChargingScheduleAllowedChargingRateUnit` (`Current`, `Power` or both), `ChargingScheduleMaxPeriods` and `MaxChargingProfilesInstalled` through `GetConfiguration`. `ConnectorSwitch3to1PhaseSupported` is optional ([OCPP 1.6 §3.12.5, §9.4](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). Read these at boot. Some controllers accept only amps: Bender's charge-controller docs require backends to "send profiles using chargingRateUnit: 'A'" ([Bender docs](https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/)).

Offline rules make or break a 4G-connected site. If a charger loses the CMS after receiving a `TxProfile`, it keeps using that profile for the transaction. If it never got one, it uses whatever `ChargePointMaxProfile` and `TxDefaultProfile` it has. **If it has no profiles at all, it charges "as if no constraints apply"** ([OCPP 1.6 §3.12.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). A load manager with no stored fallback can overload the site the first time the network drops.

### What changes in OCPP 2.0.1 (briefly)

- `ChargePointMaxProfile` becomes `ChargingStationMaxProfile`, and a fourth purpose, `ChargingStationExternalConstraints`, represents limits from outside the CSMS. Limit sources are `EMS`, `SO`, `CSO` or `Other` ([mobilityhouse v2.0.1 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py)).
- `SetChargingProfile` targets an `evseId` instead of a connector. New messages include `GetChargingProfiles`/`ReportChargingProfiles`, `NotifyChargingLimit`, `ClearedChargingLimit`, `NotifyEVChargingNeeds` and `NotifyEVChargingSchedule` ([mobilityhouse v2.0.1 call.py](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/call.py)).
- With ISO 15118-2, an EV can send "the requested amount of energy and anticipated departure time", which lets a CSMS "generate an accurate charging profile" ([OCA, What is new in OCPP 2.0.1](https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf)). That needs CCS2 high-level communication, so it will not help most AC chargers in a society basement.

Keep the allocator version-neutral (site, circuit, EVSE, limit, schedule) and translate at the protocol edge.

## Reference architecture: meter to charging profile

```
 DISCOM meter / main incomer
        │
        ▼
 CT or smart meter on the incomer (and per phase)  ──► reads building + EV load
        │  Modbus / MQTT / vendor API
        ▼
 Site gateway or local controller  ──(optional: holds a local fallback limit)
        │  HTTPS / MQTT over 4G or fibre
        ▼
 CMS load manager
   ├─ site model: incomer → feeders → phases → chargers → connectors
   ├─ inputs: sanctioned load, safety margin, ToD windows, priorities
   ├─ live data: MeterValues, StatusNotification, sessions
   └─ allocator (runs on events + fixed interval)
        │
        ▼
 OCPP gateway (1.6J / 2.0.1 adapters)
   ├─ ChargePointMaxProfile / ChargingStationMaxProfile  (static ceiling, stored)
   ├─ TxDefaultProfile  (ToD schedule + safe fallback, stored)
   └─ TxProfile         (live per-session allocation)
        │  OCPP-J over WebSocket
        ▼
 Chargers  ──► control pilot PWM (AC) / power module setpoint (DC)  ──► EV
        │
        └──► MeterValues + GetCompositeSchedule read-back to the CMS
```

OCPP 1.6 describes three topologies: load balancing inside one charge point, **central** smart charging where the Central System sets per-transaction limits, and **local** smart charging where a Local Controller sits between a group of chargers and the Central System and keeps the group within its limits ([OCPP 1.6 §3.12.4](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). Which one you pick decides your failure modes.

## Comparison: four ways to do load management

| Approach | How it works | Reacts to building load? | Behaviour if internet drops | Good fit |
|---|---|---|---|---|
| Static per-charger cap | `ChargePointMaxProfile` set once so the sum of caps ≤ available capacity | No | Safe (cap stored on charger) | Small sites, few chargers, plenty of headroom |
| Central (cloud CMS) dynamic | CMS divides a site limit among active sessions with `TxProfile` | Only if a site meter feeds the CMS | Falls back to stored profiles; no fallback = unconstrained | Offices, public hubs with stable connectivity |
| Local controller / EMS | On-site device acts as OCPP proxy or sets external limits | Yes, with local CT/meter | Keeps balancing locally | Societies sharing a connection with lifts and pumps; depots |
| Hybrid | CMS sets schedules, priorities and ToD; local device enforces fast limits | Yes | Local limits hold; CMS syncs later | Larger societies, fleet depots, mixed AC/DC sites |

Some Indian cloud-only products do not measure the rest of the building; one states that its cap "is a number you set for the chargers, so leave headroom for lifts, pumps and anything else on the same supply" ([VoltEdge](https://voltedgeenergy.in/platform/features/load-balancing)). That is fine if the EV circuit is on its own connection. It is risky if chargers share a society's common-area meter.

## Designing the allocation algorithm in the CMS

The basic loop: read meter values, split the limit, send profiles, repeat as vehicles come and go ([ChargeSim](https://www.chargesim.com/blog/building-a-smart-charging-backoffice-with-ocpp-a-guide-for-development-teams)). The production details decide success.

### 1. Model constraints as a tree, not one number

Indian sites often feed single-phase 7.4 kW AC chargers from a three-phase incomer, so the site total can look fine while one phase is overloaded. Model incomer → phase (L1/L2/L3) → feeder/DB → charger → connector. Each node has a limit, and every allocation must satisfy all of its ancestors.

### 2. Compute headroom from measured data

`available = (sanctioned or design limit × safety factor) − non-EV load`. Non-EV load is the incomer reading minus the sum of charger meter readings. If no incomer meter exists, use a conservative fixed figure and say so in the UI.

### 3. Allocate with a floor and a cap

- **Floor:** AC charging is signalled over the control pilot, and the lowest standard pilot setting is 6 A (10% duty cycle) ([SAE J1772 overview](https://en.wikipedia.org/wiki/SAE_J1772)). Use `minChargingRate` where the EV or charger reports one. If you cannot give every session its floor, pause the lowest-priority session (limit 0) instead of starving all of them.
- **Cap:** never allocate more than a session can draw. Estimate demand from recent `MeterValues`: start at charger maximum, lower it as measurements show the car drawing less, and allow a margin so a warming battery can ramp up ([ChargeSim](https://www.chargesim.com/blog/building-a-smart-charging-backoffice-with-ocpp-a-guide-for-development-teams)).
- **Share:** equal shares capped at demand, then redistribute leftover (water-filling). Add weights for priority bays, fleet vehicles with early departures, or paid fast lanes.

### 4. Send decreases before increases

If an increase reaches a charger before a decrease lands, the site can briefly exceed its limit. ChargeSim recommends sequencing decreases first and, for critical limits, confirming the lower draw in `MeterValues` before raising others, especially for AC chargers, where the car itself has to respond ([ChargeSim](https://www.chargesim.com/blog/building-a-smart-charging-backoffice-with-ocpp-a-guide-for-development-teams)).

### 5. Deduplicate and add a deadband

Chargers write profiles to flash, and repeated identical writes wear it ([ChargeSim](https://www.chargesim.com/blog/building-a-smart-charging-backoffice-with-ocpp-a-guide-for-development-teams)). Only send a profile when the new limit differs by more than a set step (for example 1 A), and respect `ChargingScheduleMaxPeriods` and `MaxChargingProfilesInstalled`.

### 6. Always leave a safe stored fallback

Because a charger with no profile charges unconstrained when offline ([OCPP 1.6 §3.12.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)), every charger on a shared supply should hold a `ChargePointMaxProfile` or `TxDefaultProfile` that is safe if every charger runs at it together: the lowest site limit of the day divided by the number of chargers. Some controllers also offer a local "disconnected upper limit" for exactly this case ([Bender docs](https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/)).

### 7. Verify, don't assume

Use `GetCompositeSchedule` to read the limit a charger is really applying ([Bender docs](https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/)). Exclude chargers that reject or ignore profiles from dynamic pools until fixed. Log every limit change with its reason; RWAs will ask why a car charged slowly.

### 8. Make ToD a schedule, not a hack

Express each site's tariff windows as recurring `TxDefaultProfile` stacks and let the live allocator work inside the composite limit. Shift flexible load (fleets, workplace cars) into rebate windows; leave residents' overnight charging alone unless the society opts in.

## Worked example (illustrative numbers only)

*These figures are made up to show the arithmetic. They are not from a real site. Use your own meter data and an electrician's design.*

A Jaipur housing society runs 12 single-phase 7.4 kW AC chargers (32 A × 230 V ≈ 7.36 kW each) from its common-area connection.

- Assumed sanctioned load: **100 kW**. Safety factor: 0.9 → design limit **90 kW**.
- Assumed evening (6–10 PM) common-area peak: lifts, pumps, lighting **55 kW**.
- Assumed night (11 PM–6 AM) common-area load: **20 kW**.
- Nameplate EV load: 12 × 7.36 = **88.3 kW**. Unmanaged, 55 + 88.3 = 143.3 kW, far above 100 kW.

**Evening, 8 cars plugged in:**
Headroom = 90 − 55 = 35 kW. Equal share = 35 ÷ 8 = 4.375 kW per car → 4,375 ÷ 230 ≈ **19 A** each. Above the 6 A floor, so everyone charges.

**Evening, all 12 plugged in:**
35 ÷ 12 = 2.92 kW → ≈ **12.7 A** each. Still above 6 A (6 A × 230 V = 1.38 kW). The floor only binds at 35 ÷ 1.38 ≈ 25 sessions, so this site has room to add chargers before anyone has to pause.

**Night, all 12 plugged in:**
Headroom = 90 − 20 = 70 kW → 70 ÷ 12 = 5.83 kW ≈ **25.4 A** each. A car needing 30 kWh gets it in about 30 ÷ 5.83 ≈ **5.1 hours**, well within the night.

**Phase check:** spread the chargers 4 per phase. In the evening, each phase carries 4 × 12.7 A ≈ 51 A of EV load on top of its share of the 55 kW common load. The allocator must check each phase limit as well as the 90 kW total, because lifts and pumps are rarely balanced.

**Fleet depot, energy check:**
An assumed depot charges 20 delivery vans, each needing 40 kWh overnight (before charger losses), between 10 PM and 6 AM (8 hours). Required average = 20 × 40 ÷ 8 = **100 kW**. If the depot's EV limit is 80 kW, the overnight window delivers at most 80 × 8 = 640 kWh, which is 160 kWh short. You can fix that with a larger connection, or by moving 160 kWh into a daytime window: at 80 kW that is 2 hours. In Rajasthan, the 12–4 PM rebate on an EV station's ₹6.00 energy charge means 10% less, ₹5.40 per unit, while 6–10 PM carries a 10% surcharge, ₹6.60 ([RERC FY 2025-26 order](https://jankalyanfile.rajasthan.gov.in/Content/UploadFolder/DepartmentMaster/9/2025/Oct/30409/9149fb6c6-f0d3-4e88-9527-8361a8a092a4.pdf)). Check the order in force for your site before you rely on these figures.

## Site-type notes for India

- **Housing societies and apartments.** The MoP guidelines let RWAs and GHSs set up community charging, let residents install private chargers on their own or a sub-meter, and let the GHS set community charging fees within the guideline ceilings ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). The CMS needs per-resident billing and visible fairness rules, not just a power algorithm.
- **Offices.** Cars park all day, so schedules can push charging into the cheap daytime window, on an existing or dedicated EV connection ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).
- **Fleet depots.** Departure-time priority matters more than equal sharing. Integrate the CMS with your dispatch or fleet system so the vehicle leaving first gets power first. ISO 15118 charging needs on 2.0.1 help only for CCS2 vehicles.

## Implementation checklist

- [ ] Get the sanctioned load, connection type (LT/HT, kW/kVA) and tariff category from the latest bill or DISCOM sanction letter
- [ ] Add a CT or smart meter at the incomer, with per-phase readings if you have single-phase chargers on a three-phase supply
- [ ] Map every charger to its phase and distribution board in the CMS site model
- [ ] At boot, read `ChargeProfileMaxStackLevel`, `ChargingScheduleAllowedChargingRateUnit`, `ChargingScheduleMaxPeriods`, `MaxChargingProfilesInstalled`
- [ ] Install a safe stored fallback on every charger before you enable dynamic mode
- [ ] Load ToD windows per site from the current state commission order; send all timestamps in UTC
- [ ] Set the 6 A floor (or `minChargingRate`) and a pause rule when the floor cannot be met
- [ ] Send decreases before increases; add a deadband; deduplicate identical profiles
- [ ] Read back with `GetCompositeSchedule` and compare with `MeterValues`
- [ ] Test offline: pull the 4G SIM during a full-site session and measure incomer load
- [ ] Log every limit change with its reason; show it to RWA or facility admins
- [ ] Keep breakers and protection as the final safety layer, per CEA Regulations 124–125

## How TheTriFusion builds this

We build CMS platforms, driver apps and operator consoles for EV charging. Our live client case study, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), is an EV charging platform with a CMS, iOS and Android driver apps, OCPP for charger-to-CMS control and OCPI roaming through the ChargeIndia hub. The public [plugone.in](https://plugone.in) site lists OCPP 1.6J/2.0.1 support including smart charging profiles, and dynamic peak/off-peak tariff management in its CMS.

For a load-management project we usually split the work across [custom software development](https://thetrifusion.in/services/software-development) (allocator, site model, OCPP adapters, billing), [mobile app development](https://thetrifusion.in/services/mobile-app-development) (resident and driver apps that show the current limit and expected finish time), and [DevOps](https://thetrifusion.in/services/devops) (WebSocket gateways that stay up, metrics on profile acceptance, and alerting when a site nears its limit).

Planning chargers for a society, office or depot? Send us your sanctioned load, charger list and recent meter data. WhatsApp or call **+91 63781 33780**, or request a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

## FAQ

### Do I need dynamic load balancing if my society has a separate EV connection?

Not always. If the EV connection's sanctioned load covers all chargers at full rating, a static cap is enough. Dynamic balancing helps when you want more chargers than the connection can run at full power, or when chargers share the common-area meter with lifts and pumps.

### Can OCPP 1.6J chargers do load balancing, or do I need OCPP 2.0.1?

OCPP 1.6 already includes smart charging with `ChargePointMaxProfile`, `TxDefaultProfile` and `TxProfile`, and it supports load balancing and central and local topologies ([OCPP 1.6 §3.12](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). 2.0.1 adds external-constraint profiles, profile read-back and EV charging needs. It is useful, but you do not need it for a basic site limit.

### What happens to load management if the charger loses internet?

It keeps using any `TxProfile` it already has for the running session, otherwise any stored `ChargePointMaxProfile`/`TxDefaultProfile`. With no stored profiles, it charges without limits ([OCPP 1.6 §3.12.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). That is why a safe stored fallback is mandatory in our designs.

### Should charging profiles use amps or watts?

Use whatever the charger reports in `ChargingScheduleAllowedChargingRateUnit`. Many AC controllers accept only amps, and Bender's docs, for example, require `A` ([Bender docs](https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/)). For single-phase AC chargers, amps map directly to the control pilot signal.

### How often should the CMS rebalance?

Run on events (session start or stop, a big meter change, a charger dropping off) plus a fixed interval. Bender suggests a meter sample interval of 10 seconds or less for backend operation on stable networks ([Bender docs](https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/)). For fast building-load swings, put a local controller on site.

### Is software load management a substitute for electrical protection?

No. CEA's 2023 safety regulations require overload protection and a dedicated, protected sub-circuit for each charging point ([CEA](https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2FSeeking_Public_Comments_on_draft_List_of_Relevant_Standards_applicable_under_CEA_Measures_relating_to_Safety_and_Electric_Supply_Regulation_2023_and_Amendments_thereof.pdf)). Software keeps you under the limit in normal operation. Breakers protect you when something goes wrong.
