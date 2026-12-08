---
title: "EV Charging Station Location in India: Site Scoring Guide"
meta_description: "Choose an EV charging station location in India: knock-out checks, dwell time, transformer capacity, MoP 2024 rules and a 100-point site scoring sheet."
slug: "ev-charging-station-location-site-selection-india"
date: 2026-12-08
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "how to choose EV charging station location in India (site selection)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.niti.gov.in/sites/default/files/2023-02/EV_Handbook_Final_14Oct.pdf"
  - "https://www.nrdc.org/sites/default/files/how-to-siting-ev-charging-stations-indian-cities-report.pdf"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2260367"
  - "https://vahan.parivahan.gov.in/vahan4dashboard/vahan/view/reportview.xhtml"
  - "https://dataful.in/datasets/21105/"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# How to Choose an EV Charging Station Location in India: A Site-Scoring Method with a Worked Example

**Short answer:** Pick a site in two passes. First, drop any site that fails a hard check: land rights, a feasible power connection, safe access, CEA clearances. Then score the survivors on demand, dwell time, transformer capacity, nearby competition, access and lease terms. TheTriFusion builds the charging software that later tells you whether the score was right.

Good hardware in the wrong place still fails: a 60 kW DC unit where cars park for three hours, or a busy market lot whose transformer has no spare capacity. This guide sets out a site-selection method a charge point operator (CPO) can run before buying hardware, and before any [EV charging management software or driver app](https://thetrifusion.in/services/ev-charging-app-development) gets deployed.

It assumes you know the approval path; if not, read our [guide to starting an EV charging station business in India](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals) first. Highways follow different spacing rules, covered in our [highway charging guidelines](https://thetrifusion.in/blog/ev-charging-station-highway-india-guidelines). This post covers city and town sites.

## The method in one picture

```
Candidate sites (long list from maps, landowners, SNA data)
        │
        ▼
Pass 1: KNOCK-OUT CHECKS  ── any "no" → drop the site
  land right · power path · safe access · CEA clearances · 24x7 or published hours
        │
        ▼
Pass 2: WEIGHTED SCORE (100 points)
  demand 30 · dwell fit 15 · grid 20 · market gap 10 · access 15 · terms 10
        │
        ▼
DISCOM feasibility + site visit for the top 2–3
        │
        ▼
Commission → measure real sessions in the CSMS → re-score and reweight
```

Two passes matter because a weighted score hides fatal flaws: a site with great demand and no power path can still total 70.

This mirrors the NITI Aayog-led *Handbook for EV Charging Infrastructure Implementation*, which groups siting indicators into **utilization** (density, traffic, points of interest, transit), **accessibility** (visibility, road access, 24x7 access) and **cost** (EVSE, land, power connection), and recommends macro analysis followed by on-ground site selection ([NITI Aayog handbook, ch. 4](https://www.niti.gov.in/sites/default/files/2023-02/EV_Handbook_Final_14Oct.pdf)).

## What the 2024 guidelines actually say about location

The Ministry of Power's 2024 guidelines set no minimum distance between stations. Clause 11 sets **coverage targets**, not exclusion zones ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

| Clause | Text, paraphrased | What it means for site selection |
|---|---|---|
| 11(1)(a) | At least one charging station within a 1 km × 1 km grid in urban areas by FY 2030 | Cells with no operational station are visible coverage gaps |
| 11(2) | More stations, standard and fast, can be installed beyond the minimum | No rule stops you from opening next to a competitor |
| 11(3) | States and UTs use these distances to secure land and prioritise transformers and feeders | Ask the DISCOM whether a feeder or DT upgrade is already planned near your site |
| 11(4) | Existing OMC fuel outlets may be prioritised for public charging | Fuel-station forecourts are a recognised site type |
| 11(5) | Stations can also go in housing societies, malls, office complexes, restaurants and hotels, educational institutions and hospitals, placed near entrances, exits or well-lit elevator areas | Where a charger sits inside a host property matters, not just which property |
| 5(4) | State Nodal Agencies and Municipal Commissioners assess potential EV charging demand yearly and the SNA publishes it for CPOs | Ask your SNA for this data before you buy any third-party study |

Two other clauses quietly decide many sites:

- **Clause 5(3):** the DISCOM must provide an LT connection up to 150 kW when you apply for a separate LT connection for the charging station. A site plan that stays at or under 150 kW can avoid an HT connection and a consumer-owned transformer.
- **Clause 5(2):** connection timelines run from 3 days (metro) and 7 days (other municipal) to 15 days (rural) and 30 days (hilly rural). If the site needs mains extension or a new substation, it is 90 days, so a site far from the network costs you time as well as cable.

Annexure II, Checklist B, adds physical requirements that rule out some plots: a well-lit station, adequate space for vehicle manoeuvring with easy entry and exit, and clearly marked, unobstructed EV-only bays.

## Pass 1: knock-out checks

Any "no" here ends the evaluation for that site. Don't score it.

1. **Legal right to build.** Can the person offering the space let you install equipment, dig trenches and keep public access? The NRDC how-to manual for Indian cities warns that a chosen site "may not be acceptable to the landowner and needs to be moved", and lists confirming the owner's right to allow construction as a separate step ([NRDC manual, steps 6–7](https://www.nrdc.org/sites/default/files/how-to-siting-ev-charging-stations-indian-cities-report.pdf)). The NITI handbook adds that many parking spaces are illegal, so charging can't legally be added there.
2. **A credible power path.** Either the nearby distribution transformer (DT) can carry your load on LT, or you can afford the space, cost and time of HT with your own DT.
3. **CEA clearances can be met.** The CEA (Measures relating to Safety and Electric Supply) Regulations, 2023 include site-level rules ([CEA Regulations 2023, regs 124–126](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)):
   - Clearance between an oil or gas dispenser and the charging point must follow the order issued by the Authority (reg 124(14)). Fuel-station sites must check this first.
   - Underground cables must not cross an underground oil tank or oil pipeline (124(16)).
   - Cables under the charging area or vehicle passage should be avoided. Where unavoidable, they must be at least one metre deep (124(17)).
   - The distance between the charging point and the vehicle's connection must not exceed five metres during charging (124(5)). Bay layout must keep every inlet within reach.
4. **Safe, usable access.** No monsoon waterlogging, unmanageable slopes or blind corners. NRDC also asks whether the site is lit, visible from the main drive aisle and has easy two-way entry and exit.
5. **Hours you can publish.** A public station has to display live information such as location, charger type and kW, availability and rates (MoP clause 12(2)). If the host locks the gate at 10 pm, your listing should say so.

## Pass 2: the 100-point scoring sheet

Score each criterion 0–5, multiply by its weight and divide by 5. These weights are our own starting framework for an urban public site, not an official standard or regulatory formula; reweight for depots, e-rickshaw hubs or residential sites.

| Criterion (weight) | 0–1 | 2–3 | 4–5 | Where the data comes from |
|---|---|---|---|---|
| **Demand (30)** | Few EVs registered locally, no trip generators | Steady local EV growth, some commercial activity | Strong local EV registrations plus fleets, cabs, offices, transit or tourist traffic | VAHAN registrations by RTO and fuel; fleet operators; footfall counts |
| **Dwell-time fit (15)** | Dwell time and charger type mismatched | Partial fit | Observed dwell matches the energy the charger can deliver | Your own parking observation (see below) |
| **Grid (20)** | DT near capacity, new DT or substation needed | Some spare capacity; long cable run | Spare DT capacity for your load on LT, short cable run | DISCOM feasibility, DT nameplate, site measurement |
| **Market gap (10)** | Several operational chargers of the same type within a short drive | One competitor, mixed reliability | No operational charger of your type nearby | Multi-network apps, field visits |
| **Access and visibility (15)** | Hidden, one-way lane, paid entry, limited hours | Visible but awkward entry, partial hours | Visible from the main road, two-way entry, 24x7 | Site visit at peak and off-peak hours |
| **Terms (10)** | Short lease, high fixed rent, landlord can relocate you | Medium tenure, revenue share | Long tenure, revenue share or ₹1/kWh public-land model, expansion space | Draft agreement |

### Demand: read registrations, not headlines

National EV numbers say nothing about one street. The public VAHAN dashboard of the road transport ministry lets you filter registrations by state, RTO and fuel ([VAHAN dashboard](https://vahan.parivahan.gov.in/vahan4dashboard/vahan/view/reportview.xhtml)). Its page says Vahan4Dashboard is being replaced by a new Public Dashboard, so use whichever is live. Two practical points:

- Battery-electric vehicles appear under more than one fuel code, including `ELECTRIC(BOV)` and `PURE EV`, so add them together. If you'd rather download a file, the [DataFul RTO-level dataset](https://dataful.in/datasets/21105/) is a third-party compilation of VAHAN data, refreshed monthly. It also includes hybrid fuel types, so filter those out, and treat it as a secondary source that can lag the live dashboard.
- Split by vehicle category. Electric two-wheeler counts say little about demand for a CCS2 car charger; three-wheeler counts point to e-rickshaw demand.

Registrations show where EVs are owned; fleets, cabs and offices show where they charge during the day. The NITI handbook's geospatial method does this at city scale: 1 sq km cells, parameters with "influence zones", weights, then cells ranked from high to low demand.

### Dwell time: match the charger to how long people stay

This criterion decides AC versus DC. Energy delivered is roughly charger power × time connected, capped by what the vehicle accepts. Watch the actual parking pattern on two weekdays and a weekend day before choosing hardware.

| Observed dwell at the site | Energy a 7.4 kW AC point can deliver | Energy a 60 kW DC charger can deliver (if the car accepts it) | Usually the better fit |
|---|---|---|---|
| 15–30 min (fuel stop, quick errand) | ~2–4 kWh, too little to matter | ~15–30 kWh | DC |
| 1–3 h (mall, restaurant, hospital visit) | ~7–22 kWh | More than most drivers need; DC bay occupied by a parked car | AC (7.4–22 kW) or a low-power DC |
| 8 h+ (office, overnight, depot) | ~59 kWh+ | DC capacity wasted | AC, with load management |

*Figures are straight arithmetic (power × time) before losses and vehicle limits, for illustration only.* On AC, the car's onboard charger may limit power further. Note that MoP clause 12(1) says CPOs will preferably provide chargers of at least 7.4 kW, AC or DC, for small EVs such as two-wheelers, three-wheelers, quadricycles and four-wheelers.

The costliest mismatch is DC at a long-dwell site: a car can finish in 40 minutes and then block the bay for two hours. If you must put DC there, plan idle fees and session-end notifications from day one.

### Grid: the transformer decides more than the map does

For an LT connection, the NITI handbook says "the CPO should take the available hosting capacity of the nearby DT into account". Fitting demand within that capacity "enables easier and faster award of electricity connections"; its example reconfigures a site to five 7 kW charging points plus a stack battery charging system, a maximum load of 48 kW, served by the existing DT without augmentation. On HT, the CPO installs its own DT and cables.

On site, do what the NRDC manual lists under power feasibility (step 4):

- Find the nearest DT and note its nameplate rating. Ask the DISCOM for its loading.
- Measure the distances site → pole, site → transformer → pole, and pole → pole, and the cable length from the DT.
- Estimate upstream cost at several load levels. NRDC suggests 25, 63, 100 and 160 kVA, so you know where the cost steps up.

Space is part of the grid score. NITI's indicative DT footprint is 4 m × 4 m (pole-mounted) or 8 m × 5 m (plinth) for 100–300 kW. It is 9 m × 5 m for 300–700 kW and 10 m × 8 m for two DTs at 700–1,500 kW. A plot that fits four car bays but has no room even for a pole-mounted DT cannot grow past LT.

Power can cost more than the chargers: in NRDC's case studies, Fortum reported several instances where upstream power infrastructure cost more than the charging equipment. EESL, in the same manual, runs a joint survey with the DISCOM and land-owning agency after scouting, because shortlisted sites can still prove "not commercially viable and/or difficult to energize". If you plan to add chargers later, design for [load management](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india) so the same connection serves more points.

### Market gap: count chargers that work, not chargers that exist

A competitor pin is not a competitor if it doesn't work. In a 27 March 2026 Rajya Sabha reply, the Ministry of Heavy Industries said oil marketing companies (OMCs) had installed 27,737 public charging stations over five years, of which 22,753 were operational as on 1 March 2026. For Rajasthan, the figures were 1,985 installed and 1,740 operational ([PIB, 27 Mar 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042)). These are OMC stations only, not every public charger. The release lists 21 decommissioned nationally but doesn't explain the rest of the gap.

For each nearby charger, record connector type and power (a 3.3 kW LEV socket doesn't compete with your CCS2 gun), whether a session actually started when you tried, opening hours and public access, and payment options.

Multi-network apps make the desk work faster. PlugOne, a live TheTriFusion client, is one example: its driver apps show partner networks through OCPI roaming. We built its [CMS, driver apps, OCPP charger connectivity and OCPI roaming](https://thetrifusion.in/portfolio/plugone-ev-charging-platform). The national Unified Bharat e-Charge app was still described as "work underway" in a May 2026 government release ([PIB, 12 May 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2260367)), so don't plan around it as a complete map yet. Visit in person anyway; live status is only as good as the operator's backend.

A low gap score isn't automatically bad: two working DC chargers nearby can mean proven demand, and the rules let you open there.

### Access and terms

Access: is the charger visible from the main road, can a car enter and leave without reversing into traffic, and is entry free? NRDC's checklist adds two-way access, flat terrain, 24x7 availability and nearby amenities where drivers can wait.

Terms: on public land, MoP clause 7 provides a revenue-sharing model where the land-owning agency receives ₹1 per kWh used for charging, paid quarterly, under an agreement that may initially run for 10 years. That rate applies between government and public entities; a public agency may offer land to a private CPO by bidding, with ₹1/kWh as the floor price. Under the Annexure IV model agreement, the CPO invests in the separate power connection, transformer and meter, if required. On private land, the questions are lease tenure versus your hardware payback, whether the host can relocate you, and whether there is room for more bays.

## Worked example: three candidate sites in Jaipur (illustrative)

*The sites, observations and scores below are hypothetical. They show the method, not real locations or real measurements.*

A CPO wants one 60 kW DC charger plus two 7.4 kW AC points, about 75 kW total, within the LT limit. Three sites pass the knock-out checks:

- **Site A, mall surface car park.** Dwell 1–3 h. The nearest DT has limited spare capacity; two operators already run chargers in the complex; parking is paid and closes at night; the mall wants a revenue share.
- **Site B, fuel-station forecourt on a ring road.** Dwell 15–40 min. The DISCOM indicates the nearby DT can take the load on LT; no working DC charger was found on the stretch; open 24x7, visible, two-way entry; long tenure. *Condition:* CEA dispenser clearance must be confirmed before signing.
- **Site C, municipal lot in an old-city market.** Highest footfall, but short, unpredictable dwell. The DT is near capacity, so only a small AC load might fit on LT, and a new DT needs space the lot lacks; entry is a narrow one-way lane; tenure is a short licence.

| Criterion (weight) | A: mall | B: fuel station | C: market lot |
|---|---|---|---|
| Demand (30) | 4 → 24 | 3 → 18 | 5 → 30 |
| Dwell fit (15) | 2 → 6 | 3 → 9 | 2 → 6 |
| Grid (20) | 2 → 8 | 4 → 16 | 1 → 4 |
| Market gap (10) | 2 → 4 | 5 → 10 | 3 → 6 |
| Access (15) | 3 → 9 | 4 → 12 | 2 → 6 |
| Terms (10) | 3 → 6 | 4 → 8 | 2 → 4 |
| **Total (100)** | **57** | **73** | **56** |

How to read it:

- **Site C has the best demand and the worst score.** Grid and access drag it down, and that is exactly the trap a demand-only heatmap creates.
- **Site B wins, but conditionally.** If the dispenser clearance fails, B drops out in Pass 1 regardless of its 73.
- **Site A is a hardware question.** Its 1–3 h dwell suits AC, not a 60 kW DC unit. Rescored as four 7.4 kW AC points (~30 kW), its dwell fit rises and its grid score improves because the smaller load fits the DT more easily. Rescore it with a different charger mix instead of rejecting it.

So the sheet does more than rank sites: it tells you which charger configuration each site can carry.

## After commissioning: let the CSMS re-score the site

A site score is a forecast. Your charging management system measures the reality: sessions per connector per day, energy per session, idle time after charging ends, hours offline and failed starts. Feed those back into the same sheet:

- High idle time at a DC site means the dwell assumption was wrong: add idle fees or swap a gun for AC.
- Utilisation at your best sites becomes the demand benchmark for the next candidate list.

That loop needs software that records sessions cleanly and publishes accurate live status, which MoP clause 12(2) expects anyway.

## Red flags that should stop a deal

- The host says the electricity connection "is already there" but it is their commercial connection, not a separate EV connection.
- No one can tell you which DT feeds the site.
- The lease is shorter than your expected hardware payback, or lets the landlord relocate you at will.
- The "high demand" evidence is national EV sales, not local registrations or observed traffic.

## FAQ

### What is the best location for an EV charging station in India?

No single type wins. Match the site to dwell time (fuel stops suit DC; malls, hospitals, offices and societies suit AC), then confirm the transformer can carry the load. MoP 2024 clause 11(5) lists these host types as suitable.

### Is there a minimum distance required between two EV charging stations?

No. The MoP 2024 guidelines set coverage targets: at least one station within each 1 km × 1 km urban grid by FY 2030, and one every 20 km on both sides of highways. Clause 11(2) allows more stations beyond these minimums.

### How far can my charging station be from the transformer?

The rules set no fixed distance. Distance drives cable cost and civil work, and if the DISCOM needs mains extension or a new substation, the connection timeline rises to 90 days under clause 5(2). Measure the cable route and get the DISCOM's feasibility view early.

### How much space does a public charging station need?

The NITI handbook uses 5 m × 2.5 m per car bay, or 23–32 m² of equivalent car space with circulation. Add the charger footprint and, for HT sites, a DT area from 4 m × 4 m (pole) upward.

### Can I set up an EV charging station at a petrol pump?

Yes. MoP clause 11(4) says OMC fuel outlets may be prioritised for public charging. The CEA 2023 safety regulations require the clearance between fuel dispensers and charging points to follow the Authority's order, and no underground cable may cross an underground oil tank or oil pipeline. Confirm that clearance before you sign.

## Shortlisting sites for a charging network?

If you're scoring candidate sites and want the CSMS, driver app and live-status publishing in place before the first charger is energised, send us your shortlist. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development).
