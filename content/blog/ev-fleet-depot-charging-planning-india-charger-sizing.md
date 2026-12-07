---
title: "EV Fleet Depot Charging in India: How to Size It"
meta_description: "Size an Indian EV fleet depot: energy per shift, dwell time, charger count, LT vs HT connection, ToD windows and the CMS it needs, with a worked example."
slug: "ev-fleet-depot-charging-planning-india-charger-sizing"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV fleet depot charging planning in India (how many chargers and what electricity connection)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.niti.gov.in/sites/default/files/2021-08/HandbookforEVChargingInfrastructureImplementation081221.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://xprest.tatamotors.com/electric/specification"
  - "https://xprest.tatamotors.com/electric/assets/images/downloads/content/brochures/Xpres-T-EV-The-Electric-Sedan-Brochure.pdf"
  - "https://mahindralastmilemobility.com/treo"
  - "https://docs.warp-charger.com/en/docs/tutorials/iso15118_details/"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py"
  - "https://thetrifusion.in/services/ev-charging-app-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# EV Fleet Depot Charging in India: How Many Chargers, What Connection, Which Software

*By the TheTriFusion team, Jaipur · 7 December 2026*

**Short answer:** Size a fleet depot from the energy each vehicle uses per shift and the hours it is parked, not from the number of vehicles. That tells you how many chargers you need and their power. Smart charging then sets peak load, which decides LT or HT. TheTriFusion builds the depot CMS that keeps all this working.

Most "fleet charging" pages sell one charger model or stop at "install smart charging". This guide is for Indian cab, e-auto, cargo and corporate depots deciding before they buy: how many plugs, what kW, what connection to ask the DISCOM for, and what the [charging management software](https://thetrifusion.in/services/ev-charging-app-development) must do on day one. One worked depot runs through it, built on OEM specs, the Ministry of Power's 2024 guidelines and Rajasthan's current tariff order.

---

## Is a depot a "charging station" under Indian rules?

Yes, but a specific kind. The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* define a **Captive Charging Station** as "an exclusive facility for charging of EVs owned or controlled by the owner of charging station or governed by him under a business agreement", and give "Bus Depots, fleet owners etc." as examples ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf), clause 4(a)). The same document defines a **Charger Management System** as one "used by fleet operators, charge point operators, and others, to monitor and optimize electric vehicle charging operations" (clause 4(d)).

Four clauses matter most for a depot planner:

| Clause (MoP 2024) | What it says | Why a depot cares |
|---|---|---|
| 5(1) | Setting up charging is a de-licensed activity | No charging licence needed. You still need a connection and safety compliance |
| 5(2) | DISCOM connection within 3 days (metro), 7 (other municipal), 15 (rural), 30 (hilly rural); 90 days if mains extension or a new substation is needed | Your project timeline depends on whether the local network has spare capacity |
| 5(3) | DISCOMs must provide an LT connection up to 150 kW when a separate EV connection is applied for | A depot that stays under 150 kW can ask for LT instead of HT (the clause says "charging stations"; confirm with your DISCOM that it covers a captive depot) |
| 9(1)–(3) | EV supply tariff is single-part, not above Average Cost of Supply till 31 March 2028; 0.7× ACoS in solar hours (9 AM–4 PM), 1.3× outside; separate metering | Your cheapest window may be midday, not night |

*Source: [MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf). Check how your state regulator has implemented clause 9; states differ. In Rajasthan, for example, RERC's FY 2026-27 order kept a flat single-part rate for EV charging stations for now and directed the DISCOMs to "eventually move towards the tariff design as per MoP Guidelines in future years" ([RERC FY 2026-27 order](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf), para 5.1.30).*

NITI Aayog's charging handbook treats captive fleet charging as **private** infrastructure, and notes that it "can be opened to the public as a paid charging service when fleets are in circulation" ([NITI Aayog Handbook](https://www.niti.gov.in/sites/default/files/2021-08/HandbookforEVChargingInfrastructureImplementation081221.pdf)). That option has software consequences, which we cover below.

## The sizing chain

Each decision depends on the one before it. Buy chargers before you know the dwell time and you end up short of energy or paying for a connection you don't need.

```
Duty cycle (km/shift, per vehicle class)
      │  × kWh/km from OEM range data, then your own meter data
      ▼
Energy per vehicle per night (battery side)
      │  ÷ charging efficiency (assumption until measured)
      ▼
Energy per vehicle from the grid
      │  compared with dwell window (return → departure)
      ▼
Charger power and plugs per vehicle (1:1 or shared)
      │  × number of vehicles
      ▼
Unmanaged peak kW ──► managed cap kW (smart charging)
      │
      ▼
Connection class (LT ≤150 kW EV connection, or HT) + tariff windows
      │
      ▼
CMS requirements: per-vehicle targets, departure priority, cap, reports
```

## The worked depot: 40 e-autos and 15 e-sedans in Jaipur

*The duty cycles, efficiency and fleet mix below are assumptions we chose to show the method. They are not from a real client. The vehicle specs are OEM-published figures.*

**Vehicle A, e-auto (passenger 3W).** Mahindra Treo: 7.4 kWh lithium-ion battery, 110 km real-world range (ARAI certified 139 km), full charge in about 3 hours 50 minutes ±10 minutes ([Mahindra Treo](https://mahindralastmilemobility.com/treo)).

**Vehicle B, e-sedan (cab).** Tata Xpres-T EV 2.0 XM 32: 32 kWh battery, CCS2 DC, Type 2 AC. The brochure gives charging time as about 12 hours (10–100%) on 3.3 kW, about 4.6 hours (10–100%) on 7.2 kW AC, and about 30 minutes (10–70%) on a 50 kW DC charger. It also lists a usable range of 240–260 km from 100% to 10% ([Tata Xpres-T specification](https://xprest.tatamotors.com/electric/specification); [Xpres-T brochure](https://xprest.tatamotors.com/electric/assets/images/downloads/content/brochures/Xpres-T-EV-The-Electric-Sedan-Brochure.pdf)).

**Assumed operations:**

- E-autos run 90 km a day and are parked 10 PM to 6 AM (8 hours).
- Cabs run 200 km a day and are parked 11 PM to 6 AM (7 hours).
- Charging efficiency from the grid meter to the battery is assumed at 90%. Replace this with measured data after the pilot.

### Step 1: energy per vehicle

**E-auto:** 7.4 kWh ÷ 110 km ≈ 0.067 kWh/km. 90 km × 0.067 ≈ **6.05 kWh** into the battery. From the grid: 6.05 ÷ 0.9 ≈ **6.7 kWh**.

**Cab:** 90% of 32 kWh is 28.8 kWh, over 240–260 km of usable range, so 0.111–0.120 kWh/km. Take the higher figure to be conservative: 200 km × 0.12 = **24 kWh** into the battery, which is three quarters of the pack. From the grid: 24 ÷ 0.9 ≈ **26.7 kWh**.

Sanity check: 7.2 kW for 4.6 hours is at most 33.1 kWh drawn to put 28.8 kWh (10–100%) into the pack, so the OEM figure implies at least ~87% efficiency. Our 90% is plausible; your meter will settle it.

**Depot total per night:** 40 × 6.7 + 15 × 26.7 ≈ 269 + 400 = **about 669 kWh**.

### Step 2: does the dwell window fit?

**E-autos.** Treo's average charge rate works out to about 7.4 kWh in 3.83 hours (3 h 50 min), or roughly 1.9 kW into the battery. This is our calculation from the OEM's full-charge figures, not a published rating; read the actual rating off the off-board charger's label. 6.05 kWh needs about **3.2 hours**. The 8-hour window fits one auto per charger easily, and even fits **two autos per charger** (about 6.3 hours plus the swap). The catch is that someone has to move plugs at around 2 AM.

**Cabs on 7.2 kW AC.** 26.7 kWh ÷ 7.2 kW ≈ **3.7 hours**, plus some slowdown near the top of the charge. One cab per charger fits the 7-hour window. Two cabs per charger (7.4+ hours) do not. On 3.3 kW (about 12 hours for 10–100%), a cab cannot recover a 200 km day in 7 hours at all, so the slow charger is ruled out for this duty cycle.

**Cabs on DC.** 10–70% in about 30 minutes on 50 kW implies roughly 19 kWh in half an hour, but a 24 kWh refill goes past 70%, where DC slows (see our [charging-curve explainer](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve)). DC suits a **midday top-up** better than overnight bulk.

### Step 3: count plugs and unmanaged peak

| Design | E-auto chargers | Cab chargers | Unmanaged peak (grid side) |
|---|---|---|---|
| 1:1 everywhere | 40 × ~2.1 kW | 15 × 7.2 kW | ≈ 86 + 108 = **194 kW** |
| Autos shared 2:1 | 20 × ~2.1 kW | 15 × 7.2 kW | ≈ 43 + 108 = **151 kW** |

The e-auto grid figure (~2.1 kW) is the derived 1.9 kW battery-side rate divided by the assumed 90% efficiency.

Both designs land at or above the **150 kW** LT figure in MoP clause 5(3). If every charger is allowed to start at full power the moment a vehicle plugs in, this depot is pushed toward an HT connection or a delay for network work.

### Step 4: managed cap: how small can the connection be?

Energy, not plug count, sets the floor. Suppose the CMS caps the depot at **100 kW**:

- **10–11 PM:** only autos are parked. They draw about 86 kW for an hour, which is ~86 kWh.
- **11 PM–6 AM:** 7 hours at up to 100 kW, so up to 700 kWh.
- **Capacity:** about 786 kWh against **669 kWh** needed, roughly 17% headroom.

Each cab needs only ~3.8 kW on average (26.7 kWh over 7 hours), so the cap holds as long as software allocates by **departure time and remaining energy**, not equally. The OCPP side of that is in our [load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india). What matters here is the **connection**: 194 kW unmanaged becomes a 100 kW requirement inside the LT provision of clause 5(3). Headroom for growth and safety is for your electrical consultant and the DISCOM to set.

NITI Aayog's handbook notes that a system upgrade is advised when a feeder's utilisation is expected to exceed "the permitted threshold (commonly 70%)" after a new connection, and that network augmentation can be "expensive and time-consuming" ([NITI Aayog Handbook](https://www.niti.gov.in/sites/default/files/2021-08/HandbookforEVChargingInfrastructureImplementation081221.pdf)). A smaller managed demand is the cheapest way to avoid that, and the 90-day extension timeline in clause 5(2).

### Step 5: put the energy in the right hours

Rajasthan's FY 2026-27 tariff order (dated 30 March 2026) lists **Public charging station (LT-8 and HT-6)** at **₹6.00 per unit** with the LT-8 fixed charge set to nil. Its general ToD schedule, for consumers with connected load above 10 kW (except agriculture and public street lighting), adds a **5% surcharge 6–8 AM**, gives a **10% rebate 12–4 PM** and adds a **10% surcharge 6–10 PM**. The schedule does not name the EV category separately, so whether it applies to your EV connection (the DISCOMs told RERC that ToD has been extended to above-10 kW consumers with smart meters) is something to confirm ([RERC FY 2026-27 order](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)).

If your connection is billed at that rate and the ToD schedule applies, then for our depot:

- 10 PM–6 AM sits **between** the surcharge bands, at the base rate. At ₹6.00, 669 kWh is about **₹4,014 a night in energy charges**, before electricity duty, levies and any fixed charge.
- So: hold autos arriving at 9 PM until 10 PM, and don't let sessions run past 6 AM.
- Cabs with a lunch break could move some energy into **12–4 PM** at ₹5.40 after the rebate, a natural fit for DC top-ups that also shrinks the night load.

**Check first:** the RERC schedule names the category "Public charging station". Whether a closed captive depot is billed under LT-8/HT-6 or a non-domestic/industrial category is a question for JVVNL (or your DISCOM) in writing; it changes the rate and the fixed charge.

## Five depot strategies compared

| Strategy | Connection need | Staff effort | Software must do | Fits when |
|---|---|---|---|---|
| **1:1 AC, unmanaged** | Highest (sum of nameplates) | Lowest | Monitoring and per-vehicle energy logs | Small depots well under the LT limit |
| **1:1 AC, managed cap** | Set by energy ÷ hours, plus headroom | Low | Departure-priority allocation, cap enforcement, safe fallback | Most overnight 3W/4W fleets |
| **Shared AC (2 vehicles per plug)** | Lower plug count, same energy | Night shift moves plugs | Queue and "next vehicle" alerts | Long dwell, short charge (e.g. e-autos) |
| **Midday DC top-up + night AC** | Adds DC peak in daytime | Drivers return mid-shift | Booking slots, SoC-based stop rules | High-km cabs; solar-hour or rebate tariffs |
| **Battery swapping** | Charging moves to the swap station | Swap operators | Battery tracking, not just sessions | 2W/3W fleets that can't afford downtime |

**E-bus depots are a separate class.** MoP clause 17 requires chargers of at least **240 kW** (Power Level 3 or 4) and allows **open access within 15 days** of a complete application, with a surcharge capped at 20% of the applicable tariff plus transmission and wheeling charges ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). The method is the same; the numbers are bigger.

## What the depot CMS must know that a public CMS doesn't

A public network serves whoever turns up. A depot knows its vehicles, routes and departure times, and the software should use them.

### Vehicle identity, not just a session

Bind each vehicle to its own RFID tag or ID token so every kWh maps to a registration number, then track **kWh per km per vehicle** from odometer or telematics data. A vehicle drifting well above its peers is often a battery, tyre or driving problem showing up first in energy data.

### State of charge: where it actually comes from

Basic AC charging over the IEC 61851 control pilot does not carry the battery's state of charge. ISO 15118-2 reports SoC only during DC charging, and only ISO 15118-20 carries it over AC ([WARP charger documentation](https://docs.warp-charger.com/en/docs/tutorials/iso15118_details/)). OCPP 1.6 has an `SoC` measurand for MeterValues ([OCPP 1.6 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)), but your AC chargers can only send what the car tells them.

For AC-heavy depots, take SoC from **vehicle telematics** and join it to the session in the CMS. Without telematics, estimate it from the previous session and the day's km, and label it as an estimate.

### Departure-time priority

Feed departure times from dispatch into the allocator, so the 5 AM airport cab charges before the 9 AM shuttle. Equal sharing suits a housing society, not a depot.

### The 5:30 AM readiness report

One message per shift supervisor: vehicles below target, chargers that faulted, sessions that stopped early. Build it before any dashboard.

### Meter-to-bill reconciliation

MoP clause 9(3) requires separate metering. Reconcile charger meters against the DISCOM meter monthly; a persistent gap means losses, auxiliary load on the EV meter, or a charger misreporting energy.

### If you open the depot to the public

Then public rules apply: the MoP clause 10 service-charge ceilings (₹3.00/₹4.00 per unit AC, ₹11.00/₹13.00 DC, solar/non-solar hours, till 31 March 2028, excluding GST and land cost), price display and public payment. MoP notes the ceilings are subject to annual review. Plan **tariffs per user group** from the start: internal rates for fleet vehicles, the public tariff for others, on the same charger.

## Pre-build checklist

- [ ] Duty cycle per vehicle class: km per shift, return time, departure time, midday breaks
- [ ] kWh/km and efficiency assumptions written down, then replaced with pilot meter data
- [ ] Dwell-window fit checked per class (1:1 vs shared plugs), including slowdown near full charge
- [ ] Unmanaged peak and managed cap both calculated; LT ≤150 kW vs HT decision made with the DISCOM ([MoP 5(3)](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf))
- [ ] Tariff category for a captive depot confirmed in writing; ToD bands mapped into charging schedules
- [ ] Chargers meet BIS standards per MoP Annexure I; electrical work per CEA safety regulations (clause 6)
- [ ] At least one spare charger per vehicle class, so a fault doesn't strand a vehicle
- [ ] Vehicle ↔ token binding; telematics SoC source chosen; dispatch integration for departure times
- [ ] Readiness report, fault alerts, meter reconciliation and any public-access plan specified before launch

## Where TheTriFusion fits

We are a Jaipur software studio; we don't sell chargers or do electrical work. We build the CMS and apps on top, which for a depot can include OCPP charger control, per-vehicle energy and cost reports, departure-aware load management, dispatch and telematics integration, and public tariffs, payments and roaming when needed.

Our live EV reference is [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform). We built its CMS/CSMS and its iOS, Android and web driver apps. It uses OCPP to connect chargers and OCPI to roam through the ChargeIndia hub. PlugOne is a public charging platform, not a fleet depot; the depot numbers in this guide are a worked illustration, not a project we ran. Our EV charging software plans start at ₹4,50,000 ex-GST, as published on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development). Scope is confirmed after a requirements call.

Planning a depot and want the sizing checked before you apply to the DISCOM, or the CMS scoped? **WhatsApp or call +91 63781 33780**, or request a quote on the service page.

## FAQ

### How many chargers does an EV fleet depot need?

Divide each vehicle's nightly energy by charger power and compare it with parked hours. If charging takes under half the dwell time, two vehicles can share a plug if someone moves cables. In our example 40 e-autos could share 20 chargers; 15 cabs on 7.2 kW needed 15.

### Do I need an HT connection for a fleet depot?

Not always. MoP's 2024 guidelines require DISCOMs to give an LT connection up to 150 kW for a separate EV connection, and a managed cap often keeps a depot under it (194 kW unmanaged became 100 kW in our example). Your DISCOM decides the final sanction.

### Is a fleet depot a public charging station?

No. MoP calls it a Captive Charging Station, exclusive to the owner's vehicles. Open it to the public and public-station rules, such as service-charge ceilings and price display, apply to those sessions.

### Should a cab fleet use AC or DC chargers at the depot?

With 6–8 hours parked overnight, 7.2 kW AC usually covers a day's refill at far lower connection demand. DC suits midday top-ups, since charging slows near the top of the battery where night sessions finish.

### Can the charger tell my CMS each vehicle's battery percentage?

On DC, usually yes, if the charger reports it. On AC, mostly no: basic IEC 61851 AC charging carries no SoC and ISO 15118-2 reports it only on DC. Use telematics, or estimate from energy and km.

### What electricity tariff applies to an EV depot in Rajasthan?

RERC's FY 2026-27 order sets ₹6.00 per unit for public charging stations (LT-8/HT-6). Its general ToD schedule for connected loads above 10 kW (a 10% rebate 12–4 PM, surcharges of 10% 6–10 PM and 5% 6–8 AM) does not name EV stations separately. Whether a closed captive depot falls in this category, and whether ToD applies, must be confirmed with JVVNL or your DISCOM.

### What charger power do e-bus depots need?

At least 240 kW per charger, Power Level 3 or 4, under MoP's 2024 guidelines, which also allow open access within 15 days of a complete application.

---

*This is planning guidance, not legal, regulatory or electrical advice. Figures in the worked example are illustrative and use stated assumptions. Vehicle specs are from OEM pages, and rules from the documents linked above, as checked on 7 December 2026. Tariffs and guidelines change. Confirm the current order, your tariff category and the connection rules with your DISCOM and a licensed electrical contractor before you commit.*
