---
title: "Home EV Charger Installation in India: Load, RCD, Earthing"
meta_description: "Install a home EV charger in India safely: sanctioned load maths, dedicated circuit, RCD Type A vs Type B, 6 mA DC detection, earthing and CEA rules."
slug: "home-ev-charger-installation-india-load-rcd-earthing"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india"
  - "https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india"
target_query: "home EV charger installation India (sanctioned load, wiring, RCD type, earthing)"
sources:
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://cdn.standards.iteh.ai/samples/23321/ab4b5b18997a4cba851a801e627febe3/IEC-60364-7-722-2018.pdf"
  - "https://www.beama.org.uk/static/9fa28e39-62fe-4ba6-a5e6e571d731b3f0/b1887b7b-8e7e-4b8e-a5122bced2a142f1/BEAMA-Guide-RCD-selection-for-protection-of-Electric-Vehicle-charging-installations.pdf"
  - "https://ev.tata.cars/charging-support.html"
  - "https://www.bijlimitra.com/"
---

# Home EV Charger Installation in India: Load, RCD, Earthing

**Short answer:** A safe home EV charger in India needs four things: enough sanctioned load (or a load enhancement from your DISCOM), a dedicated circuit with its own breaker, a 30 mA RCD that can handle DC leakage (Type B, or Type A with 6 mA DC detection), and sound earthing. TheTriFusion explains each check below.

*By TheTriFusion team · 6 December 2026*

Most home-charger guides stop at "call an electrician". This one is for owners who want to know what that electrician should be checking, and for builders and operators who install chargers at customers' homes. We build [EV charging apps and charging management software](https://thetrifusion.in/services/ev-charging-app-development). Charger faults that show up in a CMS (earth faults, RCD trips, derating) can start in the wiring rather than the charger, so it pays to get the installation right. Throughout, we cite the CEA safety regulations, the Ministry of Power's 2024 guidelines and the IEC installation standard for EV supplies.

> This article explains requirements and the engineering behind them. It is not a substitute for a licensed electrical contractor who inspects your actual installation.

## Step 0: pick the charger, because it sets every other number

| Option | Typical supply | Current drawn | What to know |
|---|---|---|---|
| Portable charger in a 15 A socket | Single-phase 230 V | Up to 15 A (≈ 3.45 kW ceiling) | Slowest. Tata.ev says its 7.2 kW AC charger charges "almost twice as fast as a 15A socket" ([Tata.ev](https://ev.tata.cars/charging-support.html)) |
| 7.2–7.4 kW wallbox | Single-phase 230 V | ≈ 31–32 A | The common home choice. Needs real headroom in sanctioned load |
| 11 kW wallbox | Three-phase 415 V | ≈ 15–16 A per phase | Only useful if the car's on-board charger accepts three-phase 11 kW |
| 22 kW wallbox | Three-phase 415 V | ≈ 30–32 A per phase | Only useful if the car has a 22 kW on-board charger. See [7.4 vs 11 vs 22 kW AC chargers](/blog/ac-ev-charger-7-4-vs-11-vs-22-kw-india). |

The arithmetic behind the current column is simple:

```
single-phase:  I = P ÷ V           7,200 W ÷ 230 V        ≈ 31.3 A
three-phase:   I = P ÷ (√3 × V)    11,000 W ÷ (1.732 × 415 V) ≈ 15.3 A per phase
                                   22,000 W ÷ (1.732 × 415 V) ≈ 30.6 A per phase
```

The car caps what any wallbox can deliver. A 22 kW unit on a car with a 7.2 kW on-board charger charges at about 7.2 kW. We cover that limit in [EV charging time in India: kW, kWh and the 80% slowdown](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve).

## Step 1: sanctioned load, and why "it works at night" is not a plan

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure 2024* give home owners three routes (clause 15, [MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

1. **Use the existing connection.** Domestic electricity rates apply.
2. **Apply for a separate metered connection** with a dedicated EV charging tariff, granted within the timelines of the Electricity (Rights of Consumers) Rules, 2020.
3. **If the charger needs more than the current sanctioned load,** apply to the DISCOM to increase it.

How to size it: the IEC installation standard for EV supplies, IEC 60364-7-722:2018, says each connecting point should be treated as running at its rated (or configured maximum) current in normal use. The diversity factor is 1 unless load control is installed ([IEC 60364-7-722 preview](https://cdn.standards.iteh.ai/samples/23321/ab4b5b18997a4cba851a801e627febe3/IEC-60364-7-722-2018.pdf)). In plain words: don't assume the charger will only run when the AC is off. Plan for both together.

**Worked example (illustrative household):** a home with a 5 kW sanctioned load whose evening load (AC, fridge, lights, geyser) already reaches about 4 kW. Adding a 7.2 kW wallbox could push simultaneous demand to about 11 kW. That is more than double the sanction. The options are:

- **Load enhancement** on the existing connection. In Rajasthan, JVVNL consumers can file this through the "Load Change" service on [BijliMitra](https://www.bijlimitra.com/) using their K-number.
- **Three-phase upgrade.** Tata.ev's guidance for its 7.2 kW charger is a fully dedicated single-phase connection *or* a three-phase connection with one phase dedicated to the charger. Without that, the charger lowers its own output until the load is available ([Tata.ev charging support](https://ev.tata.cars/charging-support.html)).
- **A separate EV connection** with its own meter (MoP clause 15(1)), which also separates the EV units from the household slab.
- **Load control:** a charger that reads the main incomer current and throttles itself. This is the one case where IEC lets you take a diversity factor below 1 for the supply side; the charger's own final circuit is still sized for its full configured current.

Under-sanctioned charging is not only a paperwork issue. It is how main fuses, meter terminals and the service cable run hot for hours every night.

## Step 2: a dedicated circuit from the distribution board

Two documents agree here. The CEA (Measures relating to Safety and Electric Supply) Regulations, 2023 require each EV charging point to be "supplied individually by a dedicated sub-circuit protected by an overcurrent protective device", with that device part of a switchboard (reg. 125(1)), and protective devices coordinated (reg. 125(2)) ([CEA Regulations 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)). IEC 60364-7-722 likewise calls for a dedicated circuit for energy transfer to the vehicle (722.314.101).

Chapter XI of the CEA regulations is written for "electric vehicle charging stations" (reg. 123); CEA has no separate chapter for a private home garage. A home wallbox is a smaller case, but the same physics applies, so we treat these clauses as the baseline at home too.

### Cable size: let voltage drop guide the conversation

Your electrician chooses breaker rating and cable size under Indian wiring practice (IS 732), based on installation method, grouping and ambient temperature. Rajasthan summers matter here. What you can check yourself is the length effect, because home runs from the meter room to a parking spot are often long. Tata.ev's complimentary installation, for example, includes up to 15 m of cabling and charges for anything longer ([Tata.ev](https://ev.tata.cars/charging-support.html)).

A first-order voltage-drop estimate for a single-phase circuit, using copper's resistivity of about 0.0172 Ω·mm²/m at 20 °C:

```
loop resistance R = 2 × length × 0.0172 ÷ cross-section
voltage drop    ΔV = I × R
```

| Run (one way) | Cable | Loop R | ΔV at 32 A | % of 230 V |
|---|---|---|---|---|
| 15 m | 4 mm² | 0.129 Ω | 4.1 V | 1.8% |
| 25 m | 4 mm² | 0.215 Ω | 6.9 V | 3.0% |
| 25 m | 6 mm² | 0.143 Ω | 4.6 V | 2.0% |
| 40 m | 6 mm² | 0.229 Ω | 7.3 V | 3.2% |

This is an estimate: real conductors run warmer than 20 °C, so actual resistance and drop are higher. It still shows why a long run often needs a size up, and why the same cable a contractor uses for a short garage run may not suit a basement-to-podium route. Ask the contractor to state the cable size, the length and the expected voltage drop in writing.

## Step 3: the RCD, and why DC leakage changes the choice

The CEA regulations require installations to be protected by a residual current device. In domestic installations the RCD's residual operating current must not exceed **30 mA** (reg. 44, [CEA 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)). That part is familiar. The EV-specific issue is *DC leakage*.

An EV's on-board charger is power electronics. A fault on its side can leak smooth DC current back towards the supply. Ordinary RCDs are designed for AC residual current. BEAMA's guide to RCD selection for EV charging sums up the risk ([BEAMA guide](https://www.beama.org.uk/static/9fa28e39-62fe-4ba6-a5e6e571d731b3f0/b1887b7b-8e7e-4b8e-a5122bced2a142f1/BEAMA-Guide-RCD-selection-for-protection-of-Electric-Vehicle-charging-installations.pdf)):

- **Type AC RCD:** DC fault current *of any magnitude* may impair it, and in the worst case leave it inoperable.
- **Type A RCD:** DC fault current *above 6 mA* may impair it.
- **Type F RCD:** DC fault current *above 10 mA* may impair it.
- An RCD of a lower type fitted *upstream* of a higher type can be "blinded" by the load the downstream device was chosen for.

IEC 60364-7-722 therefore requires each AC connecting point to have its **own RCD of 30 mA or less** (722.411.3.3), and that RCD must be at least Type A, so a Type AC device does not qualify (722.531.2.101). Where the charger has an IEC 62196 socket or connector, it also requires DC-fault protection: **a Type B RCD, or a Type A or Type F RCD together with an RDC-DD to IEC 62955**, unless the charging station already provides it (722.531.2.101). We quote these clauses from the publicly available preview of the standard ([IEC 60364-7-722 preview](https://cdn.standards.iteh.ai/samples/23321/ab4b5b18997a4cba851a801e627febe3/IEC-60364-7-722-2018.pdf)).

| What you find | What it means | Action |
|---|---|---|
| Wallbox datasheet lists "6 mA DC detection" / RDC-DD | DC fault detection is built in | A dedicated Type A 30 mA RCD upstream is the usual pairing; confirm with the datasheet |
| No DC detection in the charger | DC protection must come from the installation | Type B 30 mA RCD on the charger circuit |
| Existing house RCCB marked Type AC (plain ~ symbol) feeding the charger circuit | Risk of blinding by DC leakage | Feed the charger circuit so it is not downstream of the Type AC device, or replace it; let the contractor design this |
| One RCD shared with sockets or the geyser | Not individual protection | Give the charger its own RCD |

Before you buy the wallbox, check the RCD type printed on your existing RCCB, and check the charger datasheet for DC detection. Those two facts decide the protection design and the bill of materials.

## Step 4: earthing and the protective conductor

A home charger needs a protective earth it can trust, and the regulations are specific:

- **Earth continuity monitoring.** Charging stations must have a system that disconnects supply if the earthing connection to the vehicle becomes ineffective (CEA reg. 125(3)).
- **Protective earth conductor** to bond the supply earth terminal to the vehicle's conductive parts (reg. 125(5)), and an earth-connected metal shield in the charging lead (reg. 125(4)).
- **Your own electrode on three-phase.** The supplier must provide an earthed terminal at the point of supply. For installations above 250 V, the consumer must also provide an independent earth electrode linked to it (reg. 18(1), [CEA 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)). That applies to three-phase homes, and a three-phase connection is one of the two routes Tata.ev lists for running its 7.2 kW charger at full power.
- **No PEN conductor in the charging circuit** on TN systems (IEC 60364-7-722, 722.312.2.1).

In practice, ask the contractor to measure and record earth electrode resistance, and to check neutral-to-earth voltage at the charger position. A charger that keeps refusing to start or throwing earth faults is often reporting a real installation problem. In OCPP terms, those faults reach your app as status notifications with error codes. Our [EVSE controller and control pilot guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india) explains how the charger detects them.

## Step 5: mounting position, in brief

Chapter XI of the CEA regulations also sets the physical rules: socket-outlets at least **800 mm** above finished ground (reg. 124(2)), the car no more than **5 m** from the charging point while charging (reg. 124(5)), **no extension cords, adaptors or portable socket outlets** (reg. 124(3), (4), (6)) and **four-core cable** for three-phase points (reg. 124(15)). Our [housing society EV charger guide](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing) has the full CEA checklist, along with society approval, metering and shared billing for apartments.

Two practical points to add. Follow the charger manufacturer's limits on ambient temperature and sun exposure, which matter in a Rajasthan summer. And route the cable where a reversing car can't crush it.

## Installation flow at a glance

```
Car's on-board charger kW ──► choose wallbox kW
        │
        ▼
Sanctioned load + simultaneous house load ──► enough? ──no──► load change / 3-phase / separate EV meter / load control
        │ yes
        ▼
Dedicated circuit + breaker (sized for length, method, temperature)
        │
        ▼
RCD ≤30 mA, own circuit ──► DC detection in charger? ──no──► Type B RCD
        │ yes → Type A RCD + built-in RDC-DD
        ▼
Earthing checked (own electrode on 3-phase), no PEN
        │
        ▼
Mount ≥800 mm, ≤5 m to car, no adaptors ──► test, record, commission
```

## Handover checklist: what to get from your electrician

- [ ] Sanctioned load before and after, with the DISCOM load-change or new-connection reference
- [ ] Single-line sketch: supply → meter → breaker → RCD → charger
- [ ] Breaker rating and curve; cable size, length and estimated voltage drop
- [ ] RCD type (B, or A plus the charger's RDC-DD) and rated 30 mA; trip test result
- [ ] Earth electrode resistance and neutral-to-earth voltage at the charger
- [ ] Charger datasheet showing DC fault detection and enclosure rating
- [ ] Photos of terminations before covers go on
- [ ] Charger configured to the circuit's maximum current (not the unit's nameplate if the circuit is smaller)

## Smart home chargers: where software earns its place

Once the wiring is right, software decides how pleasant the charger is to live with. An OCPP-connected wallbox lets an app or CMS:

- **cap current dynamically** so the charger and the house never exceed the sanctioned load, which is the "load control" IEC refers to. Our [OCPP load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india) shows how charging profiles do this
- **schedule charging** into cheaper or solar hours, and show energy per session in kWh and rupees
- **surface installation faults** (earth fault, RCD trip, over-temperature) as plain-language alerts instead of a blinking LED
- **push firmware updates** and collect diagnostics without a site visit

TheTriFusion built the product stack for [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), our client's EV charging platform: iOS, Android and web driver apps with a live charger map and session management, an operator CMS, OCPP for chargers and OCPI roaming via the ChargeIndia hub. If you sell or install home chargers and want an app that makes them smarter, WhatsApp or call **+91 63781 33780**, or request a quote on our [EV charging app development page](https://thetrifusion.in/services/ev-charging-app-development).

## FAQ

### Can I charge my EV from a normal 15 A socket at home?
Many EVs come with a portable charger for a 15 A socket, and the MoP 2024 guidelines allow home charging on your existing connection. Use a dedicated, properly earthed socket with RCD protection. CEA's EV charging-station rules (Chapter XI), which we treat as the home baseline, prohibit extension cords, adaptors and portable socket outlets for EV charging.

### What sanctioned load do I need for a 7.2 kW home charger?
Enough to cover the charger at full current plus everything else that runs at the same time. IEC 60364-7-722 says to assume the charger runs at rated current unless load control is installed. Tata.ev advises that home connected load be above 7.2 kW, with a dedicated single phase for the charger.

### Do I need a Type B RCD for an EV charger?
You need DC-fault protection on each charging point. IEC 60364-7-722 accepts a Type B RCD, or a Type A or Type F RCD paired with an RDC-DD (6 mA DC detection) to IEC 62955. Many wallboxes include the RDC-DD, so check the datasheet first.

### Can I use my existing house RCCB for the EV charger?
It should not be the charger's only protection. IEC requires an individual RCD of 30 mA or less per charging point. BEAMA warns that a Type AC RCD can be impaired by DC fault current of any magnitude, and an upstream Type AC device can be blinded.

### How do I apply for load enhancement in Rajasthan?
JVVNL consumers can use the "Load Change" service on BijliMitra with their K-number. The MoP guidelines confirm that home owners apply to their distribution licensee when an EV charger needs more than the current sanctioned load.

### Should I get a separate meter for my home EV charger?
It is optional. The MoP guidelines allow either the existing connection at domestic rates or a separate metered connection with a dedicated EV tariff. A separate connection keeps EV units out of your household slab and simplifies load planning, but it adds a connection and a fixed charge.

### Is three-phase supply better for home EV charging?
Only if it solves a load problem or your car accepts three-phase AC. If your car's on-board charger is single-phase, three-phase supply mainly lets you dedicate one phase to the charger. Three-phase installations above 250 V also need the consumer's own earth electrode under CEA reg. 18.
