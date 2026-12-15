---
title: "EV Charger Utilisation in India: Formula & Break-Even"
meta_description: "How to calculate EV charging station utilisation in India, why reports say 1–5%, and the break-even utilisation a DC or AC charger needs to pay back."
slug: "ev-charging-station-utilisation-rate-india-break-even"
date: "2026-12-15"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charging station utilization rate India (how to calculate utilisation, break-even utilisation for a public charger, how CPOs measure it from OCPP data)"
sources:
  - "https://www.autocarindia.com/industry/indias-ev-charging-network-grows-but-usage-remains-low-report-440637"
  - "https://rubixds.com/assets/uploads/attachment/bf0c4-rubix-sectoral-insights-ev-charge-point-operator-sep-2026.pdf"
  - "https://www.sattva.co.in/quick-read/putting-ev-chargers-where-they-belong-the-case-for-utilisation-led-deployment-under-the-pm-e-drive-scheme/"
  - "https://www.greenfinanceinstitute.com/wp-content/uploads/2024/06/GFI-DEMYSTIFYING-UTILISATION.pdf?gfi_pdf_raw=1"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
---

# EV Charging Station Utilisation in India: How to Calculate It and What Break-Even Looks Like

**Short answer:** Utilisation is the share of a charger's capacity that actually gets used. Measure it two ways: time spent charging and energy delivered against the rated maximum. Indian reports put public chargers at 1–5%. [TheTriFusion](https://thetrifusion.in/services/ev-charging-app-development)'s worked example below shows a 60 kW DC bay needs roughly 12–14% energy utilisation just to cover hardware and software.

If you run a charging network, or you're about to fund one, "utilisation" is the number your investors will ask about first. It's also the number most often quoted without a definition. This guide explains what the published Indian figures mean, gives you the formulas, maps them to the OCPP data your charging management system already collects, and works through break-even maths using the Ministry of Power's service-charge ceilings. If you need the measuring done in software, that's what we build on our [EV charging app and CMS development](https://thetrifusion.in/services/ev-charging-app-development) service.

## Why Indian utilisation figures don't agree

Several numbers are in circulation, and they don't match:

- A Rubix Data Sciences report (August 2026) cites an SBI report from April 2026 that puts utilisation at **1% to 3%** across most charging stations, and an S&P Global estimate from 2024 of **around 5%** ([Rubix Sectoral Insights](https://rubixds.com/assets/uploads/attachment/bf0c4-rubix-sectoral-insights-ev-charge-point-operator-sep-2026.pdf)).
- Autocar India's summary of the same report says public usage is "up to 5 percent at best" ([Autocar India](https://www.autocarindia.com/industry/indias-ev-charging-network-grows-but-usage-remains-low-report-440637)).
- Sattva Consulting writes that average utilisation across public stations is **below 10%** ([Sattva](https://www.sattva.co.in/quick-read/putting-ev-chargers-where-they-belong-the-case-for-utilisation-led-deployment-under-the-pm-e-drive-scheme/)).

None of these summaries spells out the formula behind the figure, and that matters more than it sounds. The UK's Green Finance Institute puts it plainly: "There is no industry standard definition or calculation for utilisation rates" in charging infrastructure ([GFI, *Demystifying Utilisation*](https://www.greenfinanceinstitute.com/wp-content/uploads/2024/06/GFI-DEMYSTIFYING-UTILISATION.pdf?gfi_pdf_raw=1)). The same charger can honestly be reported at 15% or at 5%, depending on whether you count hours or kilowatt-hours.

The reason behind the low Indian figures is less disputed. Autocar notes that a 2023 Tata Motors report found 93% of its EV owners charge at home or in the office, using public chargers mostly for emergencies and long trips ([Autocar India](https://www.autocarindia.com/industry/indias-ev-charging-network-grows-but-usage-remains-low-report-440637)). Private cars charge mostly at home. Public chargers that depend on them wait.

## Four definitions you should keep apart

The GFI paper describes the two common methods. Time-based utilisation is the share of the day a vehicle is plugged in. Energy-based utilisation is the energy supplied divided by the maximum that could have been supplied in the same period. It also explains why the energy figure is "almost always" the lower of the two: a car can sit plugged in after it is full, and a 22 kW point "will not always deliver 22kW" ([GFI](https://www.greenfinanceinstitute.com/wp-content/uploads/2024/06/GFI-DEMYSTIFYING-UTILISATION.pdf?gfi_pdf_raw=1)).

For operations you need to split time further, so it helps to track four measures per connector:

| Measure | Formula | What it tells you | Who cares most |
|---|---|---|---|
| **Occupancy** | Plugged-in minutes ÷ available minutes | Is the bay physically blocked? | Site host, drivers waiting |
| **Charging-time utilisation** | Minutes with energy flowing ÷ available minutes | Is the hardware doing work? | Operations |
| **Energy utilisation** | kWh delivered ÷ (rated kW × available hours) | Is the expensive power stage earning? | Investor, finance |
| **Idle-while-plugged** | (Plugged-in − charging minutes) ÷ plugged-in minutes | How much of the occupancy is a parked, full car? | Pricing (idle fees) |

The GFI gives a useful sanity check from the UK. Using Zapmap data, it estimated that rapid chargers (25–99 kW) averaged **14.8% time-based** utilisation in Q4 2022 but only **10.6% energy-based**. Ultra-rapid chargers (100 kW+) were at 16.1% time-based and 4.4% energy-based, because cars rarely draw anywhere near 100 kW+. Zapmap's rapid devices delivered energy at an average of about **35 kW** ([GFI](https://www.greenfinanceinstitute.com/wp-content/uploads/2024/06/GFI-DEMYSTIFYING-UTILISATION.pdf?gfi_pdf_raw=1)). The same hardware gives very different numbers depending on the formula.

### Which denominator: "available" or "calendar"?

Pick one and write it down:

- **Calendar basis** (24 × days) is honest for investors. A charger that was faulted for a week still cost money that week.
- **Availability-adjusted basis** (calendar minutes minus `Faulted` and `Unavailable` minutes) isolates demand from reliability. It tells you whether the *site* is bad or the *charger* is bad.

Report both. If a site's availability-adjusted utilisation is fine but its calendar figure is poor, the fix is maintenance, not marketing. That is the link between utilisation and the uptime discussion in our [EV charger AMC checklist](https://thetrifusion.in/blog/ev-charger-amc-maintenance-checklist-india).

## Getting the numbers out of OCPP

You don't need extra sensors. An OCPP 1.6 charger already reports what you need through `StatusNotification` (connector state) and `MeterValues` (energy). The OCPP 1.6 specification defines the connector states as follows ([OCPP 1.6 spec](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)):

- `Charging`: "the contactor of a Connector closes, allowing the vehicle to charge".
- `SuspendedEV`: the EVSE is ready to deliver energy, but the contactor is open, for example because the EV is not ready.
- `SuspendedEVSE`: the contactor opens on the EVSE's request, for example because of a smart-charging restriction.
- `Preparing` and `Finishing`: the connector is occupied (cable in, user identified, or session ended but cable not removed) without an active charge.
- `Faulted` and `Unavailable` are the "Inoperative" states. All the others count as "Operative".

That maps cleanly onto the four measures:

```
StatusNotification stream (per connector)
   │
   ├─ Preparing + Charging + SuspendedEV + SuspendedEVSE + Finishing ─► occupied minutes
   ├─ Charging ───────────────────────────────────────────────────────► charging minutes
   ├─ Faulted + Unavailable ──────────────────────────────────────────► downtime minutes
   │
MeterValues / StopTransaction (Energy.Active.Import.Register)
   └─ meterStop − meterStart, clipped to the reporting window ────────► kWh delivered

occupancy      = occupied ÷ (window − downtime)
charging util  = charging ÷ (window − downtime)
energy util    = kWh ÷ (rated kW × (window − downtime) ÷ 60)
idle-plugged   = (occupied − charging) ÷ occupied
```

### Five traps when operators compute this

1. **Short states go missing.** The spec lets a charger skip a `StatusNotification` if the state lasted less than the optional `MinimumStatusDuration`, and manufacturers may add their own minimum delay on top ([OCPP 1.6 spec](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). Your timeline is a reconstruction. Treat sub-minute precision as noise.
2. **Offline gaps are neither "available" nor "down".** When the WebSocket drops, the CMS doesn't know the state. Keep a separate `unknown` bucket rather than carrying the last state forward for hours. Otherwise a charger that went offline mid-session shows as "charging" all night.
3. **Sessions cross midnight and month-end.** Clip each session to the reporting window: `max(start, window_start)` to `min(end, window_end)`. Split energy pro-rata, or better, from interval `MeterValues`. Store everything in UTC and report in IST.
4. **Shared power cabinets.** A dual-gun DC unit often splits one power stage between two connectors. Summing "rated kW" per gun double-counts capacity. Compute energy utilisation against the cabinet's rating, and occupancy per connector.
5. **Rated kW is a ceiling, not a target.** Load management, battery state of charge and the car's own limit all keep delivered power below the nameplate. That is why energy utilisation is structurally lower than time utilisation, as the UK data above shows.

Our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india) covers how to store the raw OCPP event log so these figures can be recomputed when a definition changes. You will want that the first time an investor asks for "last year, the other way".

## Break-even utilisation: a worked example on Indian rules

Utilisation only means something next to the level you need. Two published Indian inputs make the maths possible.

**1. What a CPO may charge.** The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* split the customer fee into an electricity tariff (pass-through), a service charge, a land cost (pass-through) and GST (clause 8). They cap the service charge until 31 March 2028 (clause 10), excluding GST and land cost ([MoP guidelines, 17 Sep 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

| Charging type | Solar hours (9 AM–4 PM) | Non-solar hours (4 PM–9 AM) |
|---|---|---|
| AC (slow) | ₹3.00 per unit | ₹4.00 per unit |
| DC (fast) | ₹11.00 per unit | ₹13.00 per unit |

The same guidelines make the electricity tariff for charging stations single-part, not above Average Cost of Supply (ACoS), with the DISCOM charging 0.7 × ACoS in solar hours and 1.3 × ACoS in non-solar hours (clause 9). Because electricity is a pass-through, **the service charge is the CPO's gross margin per kWh**, before payment-gateway fees, unbilled conversion losses and any revenue share.

**2. What a bay costs.** Rubix reproduces Pulse Energy's indicative per-bay costs, excluding land: charger hardware ₹10–25 lakh for a 30–60 kW DC unit, ₹3–8 lakh for civil and electrical works, and ₹2–5 lakh a year for CPMS software. For a 7–22 kW AC bay the figures are ₹0.4–1.5 lakh, ₹1–3 lakh and ₹0.5–2 lakh a year ([Rubix / Pulse Energy](https://rubixds.com/assets/uploads/attachment/bf0c4-rubix-sectoral-insights-ev-charge-point-operator-sep-2026.pdf)).

The break-even formula is short:

```
kWh needed per month  =  monthly fixed cost ÷ margin per kWh
energy utilisation    =  (kWh per month ÷ 30) ÷ (rated kW × 24)
```

### Example A: one 60 kW DC bay

Our assumptions sit inside the Pulse ranges. They are illustrative, not a quote:

- Hardware plus civil/electrical: ₹25 lakh, recovered over 5 years with no interest → **₹41,667 per month**
- CPMS software: ₹3 lakh a year → **₹25,000 per month**
- Monthly fixed cost: **₹66,667**. This excludes rent, AMC, staff, connectivity, insurance and financing, so the real figure is higher.

| Service charge used as margin | kWh needed / month | kWh / day | Energy utilisation (60 kW × 24 h = 1,440 kWh) |
|---|---|---|---|
| ₹11 (DC solar-hour ceiling) | 6,061 | 202 | **14.0%** |
| ₹13 (DC non-solar ceiling) | 5,128 | 171 | **11.9%** |

Now compare that with the published Indian range. At 5% energy utilisation the bay sells 72 kWh a day, about 2,160 kWh a month. At ₹11 that is ₹23,760 of margin, roughly 36% of even this stripped-down fixed cost.

Translate the requirement into hours. If cars draw an average of about 35 kW (the UK rapid-charger average cited above; measure your own), 202 kWh a day is about 5.8 hours of active charging, or **24% charging-time utilisation**. The GFI notes that for some rapid public chargers, 25–30% is already "considered too high" because it signals queues at peak times ([GFI](https://www.greenfinanceinstitute.com/wp-content/uploads/2024/06/GFI-DEMYSTIFYING-UTILISATION.pdf?gfi_pdf_raw=1)). The GFI doesn't say which basis that threshold uses, so treat it as a warning sign, not a rule. The window between "pays for itself" and "drivers queue" is narrow, and you only find it with good data.

### Example B: one 7.4 kW public AC bay

- Hardware plus civil/electrical: ₹2.5 lakh over 5 years → **₹4,167 per month**
- CPMS at the bottom of the range, ₹50,000 a year → **₹4,167 per month**
- Monthly fixed cost: **₹8,333**

| Service charge | kWh needed / month | kWh / day | Energy utilisation (7.4 kW × 24 h = 177.6 kWh) |
|---|---|---|---|
| ₹3 (AC solar-hour ceiling) | 2,778 | 93 | **52%** |
| ₹4 (AC non-solar ceiling) | 2,083 | 69 | **39%** |

This is the more uncomfortable result. With the service charge capped at ₹3–4 a unit, a stand-alone public AC bay carrying its own software licence needs utilisation far above anything reported in India. In practice AC points pay their way in other setups. They can be an amenity paid for by a host such as a hotel, mall, office or society. Software costs can be shared across many chargers. Or they can serve a captive fleet that plugs in every night. If your plan depends on public AC service-charge revenue alone, rerun these numbers with your own costs before you buy hardware.

### Inputs to replace with your own

- [ ] Actual hardware, civil and electrical quotes per bay (and whether a dual-gun cabinet counts as one bay or two)
- [ ] Software cost per connector, not per site
- [ ] Rent or revenue share. On public land, MoP clause 7 sets ₹1 per kWh to the land-owning agency ([MoP guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf))
- [ ] AMC, connectivity, insurance, staff and cost of capital
- [ ] Your real service charge after discounts, and the solar vs non-solar split of your sessions
- [ ] Conversion losses between the DISCOM meter and the charger meter that you can't pass through (from the charger datasheet and your own meter comparison)
- [ ] Payment-gateway fees per transaction

## What actually moves utilisation

Rubix lists the revenue models CPOs combine to lift station economics: energy- or time-based charging, idle fees, subscriptions, fleet or contracted charging, roaming, site-host revenue sharing and ancillary revenue ([Rubix](https://rubixds.com/assets/uploads/attachment/bf0c4-rubix-sectoral-insights-ev-charge-point-operator-sep-2026.pdf)). Sattva argues that the best utilisation case lies at highway rest stops, logistics parks, freight hubs and market complexes, where "fleet vehicles park overnight" ([Sattva](https://www.sattva.co.in/quick-read/putting-ev-chargers-where-they-belong-the-case-for-utilisation-led-deployment-under-the-pm-e-drive-scheme/)). Each lever maps to a metric you can watch:

| Lever | Metric that should move | Software needed |
|---|---|---|
| Fleet contract with committed volume | kWh/day on weekdays, overnight occupancy | Fleet accounts, monthly invoicing, vehicle-wise reports |
| Idle fee after charging ends | Idle-while-plugged % falls, sessions/day rises | `SuspendedEV`/`Finishing` timers, grace period, tariff component |
| Solar-hour pricing | Share of kWh between 9 AM and 4 PM | Time-of-day tariffs that follow the MoP bands |
| Roaming / aggregator listing | Sessions from new driver IDs | OCPI, live status that is actually correct |
| Better site, not more chargers | Calendar utilisation per site | Site comparison dashboard on one definition |

The last row matters most before you build anything. Our [site-selection guide](https://thetrifusion.in/blog/ev-charging-station-location-site-selection-india) shows how to score a location. Feed your measured utilisation back into that scorecard every quarter.

## What a utilisation dashboard should show

A one-screen view per connector, filterable by site and month:

- Occupancy, charging-time and energy utilisation, each on calendar *and* availability-adjusted bases
- Idle-while-plugged %, with a median idle duration
- Sessions per day and median kWh per session
- Hour-of-day heatmap split into solar and non-solar bands
- Break-even line: kWh needed per month at the site's own fixed cost, plotted against actual kWh
- Data-quality flags: minutes in `unknown`, sessions without a stop meter value, clock drift

The break-even line is what turns the dashboard from reporting into a decision tool: it shows each site's distance from paying for itself.

We build this as part of our charging management systems. Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI.

## FAQ

### What is a good utilisation rate for an EV charging station in India?

There is no official benchmark, and published Indian figures (1–5%, or "below 10%") don't state their formula. Judge a site against its own break-even. In the illustrative example above, a 60 kW DC bay needs about 12–14% energy utilisation just to cover hardware and software at the ceiling service charge.

### How do I calculate EV charger utilisation?

Energy utilisation = kWh delivered ÷ (rated kW × hours in the period). Time utilisation = minutes actually charging ÷ minutes in the period. Calculate per connector, state whether downtime is excluded, and don't mix the two in one chart.

### Why is EV charger utilisation so low in India?

Most private EV charging happens at home or work. Autocar cites a 2023 Tata Motors finding that 93% of its EV owners charge there, so public chargers serve trips and emergencies. Site choice and reliability then decide which stations get the remaining demand.

### Is time-based or energy-based utilisation better?

Use both. Energy-based tracks revenue, because the MoP fee structure is per kWh. Time-based (and occupancy) shows whether bays are blocked. The gap between them tells you whether an idle fee would help.

### Can my CMS calculate utilisation automatically?

Yes, if it keeps the full `StatusNotification` and meter history per connector, handles offline gaps explicitly and clips sessions to reporting windows. Totals typed into a spreadsheet at month end can't be re-audited.

### Does the MoP service-charge ceiling apply to every charger?

Clause 10 of the 2024 guidelines applies the ceiling to conductive AC/DC charging at public charging stations set up on public or private land, until 31 March 2028. The ceiling is subject to annual review. Check the current notification and your state's orders before you set prices.

### How many charging sessions per day does a DC fast charger need to break even?

Divide the kWh needed per day by your median kWh per session. At 202 kWh a day and an average session of 20 kWh (a hypothetical figure; use your own data), that is about 10 sessions a day per bay.

## Talk to us

If you want utilisation, idle time and break-even tracked per connector from your own OCPP data, or you're planning a network and want the model checked before you commit to hardware, WhatsApp or call **+91 63781 33780**, or request a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

*TheTriFusion team · 15 December 2026*
