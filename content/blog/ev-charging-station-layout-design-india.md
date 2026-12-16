---
title: "EV Charging Station Layout in India: Bay & Civil Guide"
meta_description: "How to lay out an EV charging station in India: bay sizes, aisle widths, charger strip, cable reach, trenches, canopy, signage and accessible bays."
slug: "ev-charging-station-layout-design-india"
date: "2026-12-16"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charging station layout design India (parking bay size, charger placement, clearances, civil work)"
sources:
  - "https://india.itdp.org/wp-content/uploads/2025/09/For-Printing-TN-Public-Charging-Infrastructure-Guidelines.pdf"
  - "https://www.niti.gov.in/sites/default/files/2023-02/EV_Handbook_Final_14Oct.pdf"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://cdnbbsr.s3waas.gov.in/s35d6646aad9bcc0be55b2c82f69750387/uploads/2021/11/2021110234.pdf"
  - "https://github.com/ocpi/ocpi/blob/2.2.1/mod_locations.asciidoc"
---

# EV Charging Station Layout in India: Bays, Clearances and Civil Work, Drawn Properly

**Short answer:** A good EV charging station layout in India starts from published numbers: 2.5 m × 5 m car bays, a 6 m aisle for perpendicular parking, a 1.5 m equipment strip, and CEA's rules on socket height, cable reach and buried cables. TheTriFusion walks through each layer with a worked four-bay example.

Many charging-site problems are not electrical. The charger works, but the cable will not reach the car's inlet, the pedestal sits where a reversing car hits it, or the trench runs under the driveway at 300 mm. These problems are cheap to fix on paper and expensive after the concrete is poured. We build [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development), and a clean physical layout makes the software side simpler too: every bay, connector and sign maps to one record.

This guide assumes you have already picked the site. If you haven't, start with our [site-scoring method for choosing a charging location](https://thetrifusion.in/blog/ev-charging-station-location-site-selection-india) and come back here for the drawing.

## The four layers of a layout drawing

Treat the drawing as four overlays. Each one has its own sources and its own failure modes.

```
Layer 4  Information   signage, pavement marking, tariff board, helpline numbers
Layer 3  Protection    bollards / wheel stops, canopy, lighting, CCTV, fire detection
Layer 2  Electrical    feeder pillar, DB, dedicated sub-circuits, trench route, earthing
Layer 1  Geometry      bays, aisle, equipment strip, entry/exit, cable reach
```

Draw them in order. Geometry fixes where the chargers can go, which fixes the trench, which fixes where bollards and signs can stand.

## Layer 1: geometry

### Bay and aisle dimensions

The most detailed public dimensioning for Indian charging sites is in the [Tamil Nadu Public Charging Infrastructure Guidelines](https://india.itdp.org/wp-content/uploads/2025/09/For-Printing-TN-Public-Charging-Infrastructure-Guidelines.pdf) (Guidance Tamil Nadu with ITDP India, September 2025, section 7.4). They are a state document, but the geometry applies anywhere. The off-street figures:

| Off-street layout | Bay (B × L) | Aisle (w) | Overall width (W) | Equipment strip (O) |
|---|---|---|---|---|
| Perpendicular | 2.5 m × 5 m | ≥ 6 m | ≥ 16 m | 1.5 m |
| Diagonal 60° | 2.5 m × 5 m | ≥ 4.5 m | ≥ 14 m | 1.5 m |
| Diagonal 45° | 2.5 m × 5 m | ≥ 4.0 m | ≥ 13 m | 1.5 m |
| Diagonal 30° | 2.5 m × 5 m | ≥ 3.5 m | ≥ 11 m | 1.5 m |
| Parallel | 2 m × 5.5–7 m | ≥ 3 m | ≥ 9.5 m | 1.5 m |

*Source: TN guidelines, Figures 42–45. Diagonal layouts are for one-way traffic.*

Two details in that table are easy to miss:

- **The 1.5 m "O" strip is separate from the bay.** In the guidelines' perpendicular drawing it is the strip at the head of the bays holding the EVSE, the information board and the branding board. If you put the charger inside the 5 m bay, you either shorten the bay or the car's bumper ends up against the pedestal.
- **The overall width W assumes two rows facing a shared aisle** (5 m + 6 m + 5 m = 16 m for perpendicular). A single row against a wall needs about 1.5 + 5 + 6 = 12.5 m from the wall, before any footpath.

The [NITI Aayog EV charging handbook](https://www.niti.gov.in/sites/default/files/2023-02/EV_Handbook_Final_14Oct.pdf) gives the same 5 m × 2.5 m car bay. It adds a rule of thumb: including circulation, one Equivalent Car Space (ECS) takes 23 to 32 m², depending on whether the parking is open or in a basement. Its indicative on-street plan uses 2.5 m × 5.5 m e-car bays, 2.5 m × 1.4 m e-scooter bays and a 0.5 m buffer strip. Its off-street plan marks a 1 m stop clearance.

### Wall-mounted or pedestal?

NITI's guidance is practical. Normal-power AC chargers can be wall-mounted, which is cheaper and saves space, and suits residential and commercial buildings. High-power chargers in public off-street lots work better on pedestals, which give more room to manoeuvre and can host several charging points in one unit.

### Cable reach decides where the charger stands

The [CEA (Measures relating to Safety and Electric Supply) Regulations, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf), regulation 124, sets three limits that shape the geometry:

- The distance between the charging point and the connection on the vehicle must not exceed **five metres** during charging (124(5)).
- No cord extension set or second supply lead may be added (124(3)), and **no adaptor** may sit between the vehicle connector and the inlet (124(4)).
- Socket-outlets must be at least **800 mm** above finished ground level (124(2)).

So the cable cannot be "fixed" later with an extension. Charging inlets sit in different places on different cars (front, rear, either side), so place pedestals where a 5 m reach covers the likely inlet positions for both nose-in and reverse-in parking. A common solution is a pedestal on the line between two bays at the head of the row, so one unit can reach either bay. Then check the reach with a tape on site, not on the CAD file.

## Layer 2: electrical and civil

### Space for the supply side

Upstream equipment needs floor space too. NITI's Table 4 gives indicative areas for distribution transformers:

| Estimated load | Recommended DT set-up | Minimum area |
|---|---|---|
| 100–300 kW | One 11 kV pole- or plinth-mounted DT | 4 m × 4 m (pole) or 8 m × 5 m (plinth) |
| 300–700 kW | One 11 kV plinth-mounted DT | 9 m × 5 m |
| 700–1,500 kW | Two 11 kV plinth-mounted DTs | 10 m × 8 m |

The handbook also notes that a dedicated DT is not universal. It is typically needed only for HT connections with several high-power charging points. Your DISCOM's load study decides this, so keep the space on the drawing until the demand note arrives.

### Circuits, trenches and earthing

The CEA regulations add the civil rules that most often get value-engineered out:

- **One dedicated sub-circuit per charging point**, each with its own overcurrent device on a switchboard (125(1)). Draw the DB with one outgoing way per charge point, not one per pedestal.
- **Four-core cable** for three-phase charging points (124(15)).
- **Avoid underground cables through the charging area or vehicle passage.** If a crossing can't be avoided, bury it at least **1 m** below the finished surface (124(17)). Underground cables must not cross an underground oil tank or pipeline (124(16)).
- **An earth continuity monitoring system** that cuts supply if the earth connection to the vehicle fails (125(3)).
- **Lightning protection** as per relevant standards (124(7)).
- At fuel stations, the clearance between the dispenser and the charging point follows the order CEA issues (124(14)). Get the current figure from the oil company's safety team before you draw.

The [Ministry of Power's 2024 charging guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf) add Type-1 and Type-2 surge protection and weather protection as per clause 12.4 of IS 17017 (Part 1) in their safety checklist (Annexure II, Checklist A).

The practical rule: route the trench along the equipment strip, behind the chargers, and bring the supply in from the side of the row. A trench that crosses the aisle is the one that later cracks under traffic.

## Layer 3: protection

- **Bollards or guardrails.** In their on-street standards, the TN guidelines call protecting the EVSE with bollards or guardrails "imperative" for perpendicular and diagonal layouts. For parallel layouts, a kerb between the vehicle area and the chargers is optional.
- **Canopy.** The same list recommends a canopy that covers the EVSE and the vehicle, fully or partly, to keep water out and reduce short-circuit risk in rain.
- **Lighting.** MoP Checklist B asks for a well-lit station. The TN guidelines require enough lighting to operate the EVSE.
- **CCTV.** MoP lists cameras with one month of storage as optional. NITI asks site owners to secure the charging area against theft and vandalism.
- **Fire.** CEA requires fire-retardant, self-extinguishing, halogen-free EVSE enclosures and fire detection, alarm and control systems as per relevant standards (126). Covered and basement sites have a deeper rulebook, which we cover in [EV charging fire safety for basement parking](https://thetrifusion.in/blog/ev-charging-station-fire-safety-india-basement-parking).

## Layer 4: information and access

### What the station must display

MoP's 2024 guidelines are specific. Public stations should show:

- location, charger types (AC/DC, kW), number of chargers available, charging rates and any extra fees (clause 12(2)(ii))
- pictorial instructions in English, Hindi and the local language
- the specifications of each charger, on the EVSE itself
- the CPO's customer care number, the national emergency number 112 and the women's helpline 1091
- clearly marked parking spaces reserved for EV charging

The TN guidelines split signage into **way-finding signs** (guiding drivers to the station, for example from a highway exit) and **station signs** (marking the bays and stating the rules). They recommend adding pavement markings as well.

### The accessible bay

If the site has an accessible bay, the [Harmonised Guidelines and Standards for Universal Accessibility in India 2021](https://cdnbbsr.s3waas.gov.in/s35d6646aad9bcc0be55b2c82f69750387/uploads/2021/11/2021110234.pdf) (MoHUA) set the minimum at **5,000 mm × 3,600 mm**. Two adjoining accessible bays may share the 1,200 mm side transfer zone, which gets cross-hatch markings. Adapted scooters and tricycles get 3,000 mm × 2,400 mm. The surface should be firm and level, and preferably sheltered.

That bay needs a charger whose screen, payment terminal and holster can be reached from a wheelchair, and a walking route to the pedestal that doesn't run behind other parked cars.

## Worked example: a four-bay off-street row (illustrative)

This is our calculation for a surface lot, not a design for a specific site. A mall in Jaipur wants one DC fast charger and two 7.4 kW AC chargers in a single perpendicular row against a boundary wall, including one accessible bay.

```
              boundary wall
 ┌──────────────────────────────────────────────────────┐
 │ [AC1]      [AC2]         [DC 60kW]     [Info board]   │  equipment strip 1.5 m
 │  ▲ bollards ▲             ▲  ▲                         │  trench runs here →
 ├──────────┬────────┬────────┬────────┤                  │
 │  Bay 1   │ Bay 2  │ Bay 3  │ Bay 4  │                  │  bays 5.0 m deep
 │ 3.6 m    │ 2.5 m  │ 2.5 m  │ 2.5 m  │                  │
 │ (access- │  AC2   │ DC     │ DC     │                  │
 │  ible)   │        │        │        │                  │
 ├──────────┴────────┴────────┴────────┤                  │
 │          aisle ≥ 6.0 m (shared with opposite row)       │
 └──────────────────────────────────────────────────────┘
```

**Dimensions:**

- Row width: 3.6 + 2.5 × 3 = **11.1 m**
- Depth from wall: 1.5 (strip) + 5.0 (bay) + 6.0 (aisle) = **12.5 m**
- Footprint of strip plus bays: 11.1 × 6.5 = **72.2 m²**, with the aisle shared

**Placement logic:**

- The DC pedestal sits on the line between Bays 3 and 4, so either bay is within the 5 m reach. Whether it can charge both cars at once depends on the model you buy.
- AC1 serves the accessible bay and is wall-mounted at a reachable height. The socket-outlet, if any, sits at 800 mm or more.
- The trench runs inside the equipment strip from a feeder pillar at the right end, so no cable crosses the aisle.

**Load:** 60 + 7.4 + 7.4 = **74.8 kW** connected. That is below the smallest band (100 kW) in NITI's DT table. Whether you get an LT connection or need HT is your DISCOM's call under its supply code.

**Three circuits** on the DB, one per charging point, as CEA 125(1) requires.

One thing to test on site: an inlet that the 5 m cable can't reach on a long SUV parked nose-in. The fix is a "reverse in" sign and a pavement arrow, decided before opening day, not after the first complaint.

## From drawing to software: give every bay an identity

The layout should produce a bay schedule that your CMS and apps can use without re-surveying the site:

| Field | Example (Bay 1) | Where it is used |
|---|---|---|
| Bay ID painted on ground | JP-MALL-01 | Driver app, support calls |
| EVSE / connector ID | AC1 / connector 1 | OCPP sessions, fault tickets |
| OCPI `physical_reference` | 01 | Roaming partners' apps |
| OCPI `parking_restrictions` | EV_ONLY, DISABLED | Filters in partner apps |
| OCPI `parking_type` | PARKING_LOT | Location search |
| `floor_level` | G | Multi-level and basement sites |

These field names and values come from the [OCPI 2.2.1 Locations module](https://github.com/ocpi/ocpi/blob/2.2.1/mod_locations.asciidoc). Other values include ON_STREET and UNDERGROUND_GARAGE for parking type, and PLUGGED, CUSTOMERS and MOTORCYCLES for restrictions. Getting them right at layout stage means a driver searching for an accessible or two-wheeler bay finds the right one. Our [OCPI roaming guide](https://thetrifusion.in/blog/ocpi-roaming-guide-india-cpo-emsp-hub) explains how those records travel between CPOs and apps.

Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI.

## Layout review checklist

Run this before the civil contractor starts:

- [ ] Bays at 2.5 m × 5 m (car), with a 1.5 m equipment strip that is not inside the bay
- [ ] Aisle width matches the parking angle (6 m perpendicular; 4.5 / 4.0 / 3.5 m for 60° / 45° / 30° one-way)
- [ ] Every likely inlet position within 5 m of its charger; no extensions or adaptors planned
- [ ] Socket-outlets at 800 mm or more above finished ground level
- [ ] One dedicated sub-circuit per charging point; four-core cable for three-phase points
- [ ] Trench outside vehicle paths, or at least 1 m deep where it must cross; clear of oil tanks and pipelines
- [ ] Underground services surveyed before digging (TN guidelines)
- [ ] Space held for a DT or feeder pillar until the DISCOM confirms the connection type
- [ ] Bollards or guardrails at perpendicular and diagonal bays
- [ ] Canopy over the EVSE and at least part of the vehicle
- [ ] Lighting, plus CCTV if planned, covering pedestals and payment points
- [ ] Surge protection (Type 1 and 2) and lightning protection on the single-line diagram
- [ ] Accessible bay at 5,000 × 3,600 mm with a step-free route to the charger
- [ ] Rates, fees, helplines (CPO, 112, 1091) and pictorial instructions placed where drivers can read them
- [ ] Bay schedule (IDs, connectors, OCPI fields) handed to the software team

## FAQ

### What is the standard EV charging parking bay size in India?

Both the NITI Aayog handbook and the Tamil Nadu guidelines use 2.5 m × 5 m for a car bay. Parallel bays are 2 m wide and 5.5–7 m long. An accessible car bay under MoHUA's 2021 harmonised guidelines is at least 5 m × 3.6 m.

### How much space does a small EV charging station need?

For a perpendicular row, plan about 12.5 m of depth from the wall (1.5 m equipment strip, 5 m bay, 6 m aisle) and 2.5 m of width per standard bay. Our four-bay example with one accessible bay needs an 11.1 m row. NITI's thumb rule is 23–32 m² per car space including circulation.

### At what height should an EV charger socket be installed?

CEA's 2023 safety regulations require socket-outlets for EV charging points to be at least 800 mm above finished ground level (regulation 124(2)).

### How long can an EV charging cable be in India?

CEA caps the distance between the charging point and the vehicle's connection at 5 m during charging, and bans extension leads and adaptors. Place the charger so a 5 m reach covers the inlet. Don't plan around a longer lead.

### Does a public EV charging station need a canopy?

No central rule makes it mandatory. The Tamil Nadu guidelines recommend a canopy covering the EVSE and the vehicle to prevent water ingress, and MoP's safety checklist lists weather protection as per IS 17017 (Part 1) clause 12.4.

### Can cables run under the driveway of a charging station?

CEA says to avoid underground cables through the charging area or vehicle passage. Where a crossing is unavoidable, the cable must be at least 1 m below the finished surface.

### What must a public charging station display?

Under MoP's 2024 guidelines: location, charger types and kW, number of chargers available, rates and extra fees, pictorial instructions in English, Hindi and the local language, charger specifications, and the CPO helpline plus 112 and 1091.

## Planning a new site or a network?

We don't do civil design, but we build the software that runs on top of it: OCPP charger integration, bay-level status in the driver app, OCPI location data, billing and fault alerts. See our [EV charging app and CMS development service](https://thetrifusion.in/services/ev-charging-app-development), message us on WhatsApp or call **+91 63781 33780** for a written scope and quote.

*TheTriFusion team, Jaipur. Published 16 December 2026.*
