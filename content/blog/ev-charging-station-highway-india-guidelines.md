---
title: "Highway EV Charging Stations in India: Rules & Design"
meta_description: "MoP 2024 rules for highway EV charging: 20 km and 100 km spacing, 240 kW heavy-duty chargers, land models, grid sizing, queueing and CMS needs."
slug: ev-charging-station-highway-india-guidelines
date: 2026-12-07
author: TheTriFusion team
target_service_url: https://thetrifusion.in/services/ev-charging-app-development
secondary_service_urls:
  - https://thetrifusion.in/services/mobile-app-development
target_query: "EV charging station on highway India guidelines"
sources:
  - https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf
  - https://sansad.in/getFile/lsapps/loksabhaquestions/annex/185/AS414_dMVRKy.pdf
  - https://www.pib.gov.in/PressReleasePage.aspx?PRID=2117704
  - https://pib.gov.in/PressReleasePage.aspx?PRID=1883424
  - https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197548
  - https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042
  - https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc
  - https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_commands.asciidoc
---

# Highway EV Charging Stations in India: What the Guidelines Require and How to Engineer One

**Short answer:** India's 2024 Ministry of Power guidelines call for a public charging station every 20 km on both sides of highways. Long-range and heavy-duty EVs get a fast-charging station every 100 km, with at least two 240 kW chargers. TheTriFusion builds the charging software that keeps those sites visible, bookable and running.

A highway site is not a city charger with a longer drive to it. Drivers arrive low on charge, have no nearby alternative, and come in bursts on festival weekends. The hard problems are rules, grid and queueing, and the last mile is software, which we build as part of our [EV charging app and CMS development](https://thetrifusion.in/services/ev-charging-app-development) work.

This guide covers the highway-specific parts only. For general approvals, tariff ceilings and connection paperwork that apply to every public station, see our [guide to starting an EV charging station business in India](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals).

## 1. The highway clauses, in one table

The governing document is the Ministry of Power's *Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024*, dated 17 September 2024. It replaces all earlier MoP versions and explicitly applies to chargers "on highways & expressways" ([MoP guidelines, cl. 2](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). These are the clauses that matter most for a highway site:

| Clause | What it says | Why it matters on a highway |
|---|---|---|
| 11(1)(b) | Charging stations "every 20 km on both sides of highways, expressways, and major roads" | Each carriageway is planned separately. A site on the up side doesn't serve down-side traffic. |
| 11(1)(c) | For long-range EVs and heavy-duty vehicles such as buses and trucks, a fast-charging station every 100 km on each side of designated corridors, ideally within or near existing public stations | Heavy-duty bays are an add-on to the 20 km grid, not a separate network |
| 12(7)(i) | Such stations need at least two chargers of at least 240 kW each, Power Level 3 or 4 | That's 480 kW of charger capacity before any car chargers, which means an HT connection in practice (see §3) |
| 12(7)(ii) | Liquid-cooled cables are optional | It's a procurement choice, not a compliance item |
| 11(3) | States and UTs use these distances to secure land and prioritise transformers and feeders, even without subsidies | Ask the state nodal agency and DISCOM what is already planned on your stretch |
| 11(4) | Government may prioritise OMC fuel outlets, with signage and directional signs on nearby roads | Fuel outlets are the default competition and the default partner |
| 7(a) | Public land offered on revenue share: the land-owning agency gets ₹1 per kWh, paid quarterly, for an initial 10 years. Private CPOs can be selected by bidding with ₹1/kWh as the floor | On public land, land cost becomes a per-kWh cost instead of fixed rent |
| 12(2) | Online booking is optional. Real-time information is required: location, charger type and kW, number of available chargers, rates, other fees | Your software has to publish live availability, not just a static pin on a map |
| 12(6) | Stations with more than 10 four-wheeler chargers *may* add washrooms, drinking water, covered waiting areas, and CCTV with one month's storage | Optional under MoP, but wayside amenity (WSA) contracts bundle these anyway |
| 13 | Public CPOs register stations on BEE's national database and share annual energy sold per charger | Your CMS needs this export |

Source for every row: [MoP 2024 guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf).

Note the wording. Clause 11 says the placement guidelines "may be adopted". The 20 km figure is a planning density for governments, not a licence condition on any one operator. Charging is a de-licensed activity under clause 5(1). What *is* binding on your site is BIS-compliant chargers, CEA safety rules, the tariff and service-charge structure, and the user-information requirements.

## 2. Where highway sites actually come from

### What the spacing math implies (our calculation)

Take a hypothetical 300 km corridor. At one station every 20 km on each side, that is roughly 15 sites per direction, or about 30 in total. The heavy-duty rule adds about 3 high-power sites per direction, ideally co-located with some of those 30.

Now compare that with the road ministry's own plan. The government plans wayside amenities (WSAs) at intervals of 40–60 km along national highways and expressways, and EV charging is mandatory at WSA sites larger than 1 hectare ([Lok Sabha starred question 414, 21 Aug 2025](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/185/AS414_dMVRKy.pdf)). At 40–60 km, WSAs alone give about 5–7 sites per direction on our 300 km example. That is less than half the 20 km density (again our arithmetic). The gap has to be filled by fuel outlets, hotels, dhabas and private land.

### The status on the ground

The latest official figures we could find:

- **WSAs:** 501 awarded and 94 operational, with more than 700 expected by FY 2028-29. They are run by operators chosen through private bidding ([PIB, 2 Apr 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2117704)).
- **EV charging at WSAs:** 62 stations operational on WSAs along national highways and expressways. BEE counted 4,557 public EV charging stations installed along national and state highways ([Lok Sabha SQ 414, Aug 2025](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/185/AS414_dMVRKy.pdf)).
- **Rajasthan is in the earliest list.** In December 2022, two of the seven WSAs then equipped with EV charging were on NH-48 near Jaipur, at Srigovindpura and Bilouchi (Jaipur Bypass), each listed at 4.5 ha ([PIB, 14 Dec 2022](https://pib.gov.in/PressReleasePage.aspx?PRID=1883424)). State-level highway support is in our [Rajasthan EV policy guide](https://thetrifusion.in/blog/rajasthan-ev-policy-charging-station-incentives-2026).
- **Corridor data is thin.** Asked about highway readiness, the government said "corridor-wise data is not available on centralized basis". OMC data for four Bengaluru corridors listed 236 stations: 149 under "Installed" and 87 under "Commissioned", labels the release does not define ([PIB, 2 Dec 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197548)).
- **Installed is not operational.** OMC figures to 1 March 2026 show 27,737 public stations installed over five years and 22,753 operational ([PIB, 27 Mar 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2246042)). By our calculation that is about 82% operational, so roughly one in five installed stations was not counted as operational.

### Site models compared

| Site model | Who controls land | How you pay for land | Strengths | Watch-outs |
|---|---|---|---|---|
| NHAI/NHLML wayside amenity | WSA operator selected by bidding ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2117704)) | Commercial deal with the WSA operator | Toilets, food, parking and footfall already there. EV charging is mandatory on WSAs over 1 ha | You negotiate with the WSA operator, not NHAI directly. Get power capacity and bay count in writing |
| OMC fuel outlet | IOCL / BPCL / HPCL or dealer | OMC programme terms | Signage priority under cl. 11(4), existing frontage | Many outlets already have an OMC-owned charger. Check exclusivity |
| Public land on revenue share | Government / public land-owning agency | ₹1/kWh to the agency, quarterly, initially 10 years. Bidding floor ₹1/kWh for private CPOs ([MoP cl. 7, Annexure IV](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)) | Low fixed cost while utilisation is low | Under the model agreement, the CPO pays for its own connection, transformer and meter, and must give the agency full accounts of billed kWh |
| Private highway hotel / dhaba / plot | Private owner | Rent or negotiated share | Fastest to sign, flexible layout | Long service-line runs to the nearest 11 kV feeder. Shared metering disputes if you don't take a separate connection |

The revenue-share row has a software consequence that people often miss. The model agreement (Annexure IV, cl. 3) bases the share on **billed units (kWh)**, and the CPO must furnish "complete details of accounting of the billed units" ([MoP guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Your CMS needs a per-site, per-quarter billed-kWh report that reconciles to session records. A spreadsheet export from the charger vendor's portal won't do.

## 3. Engineering the site

### Grid connection

Clause 5(3) obliges DISCOMs to give an LT connection up to 150 kW for a separately applied EV station. A heavy-duty-compliant site starts at 480 kW of charger capacity, which is well past that, so plan for HT supply with your own transformer. Clause 5(2) sets connection timelines: 15 days for rural areas, which covers most highway stretches. But the limit is **90 days if extension of distribution mains or a new substation is needed** ([MoP guidelines, cl. 5](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). For a greenfield highway plot, assume the 90-day case until the DISCOM tells you otherwise.

Open access is also available to public stations, within 15 days of a complete application, with a surcharge capped at 20% of the applicable tariff plus transmission and wheeling charges (cl. 12(5)(ii)). Worth modelling for large sites with steady load.

### Worked example: sizing the transformer (our calculation)

Assumed site: 2 × 240 kW heavy-duty chargers (the cl. 12(7) minimum) + 2 × 60 kW car chargers + 15 kW auxiliaries (lighting, CCTV, network, HVAC for the electrical room).

```
Charger output         = 2×240 + 2×60          = 600 kW
Input at 95% eff.      = 600 / 0.95            ≈ 632 kW
+ auxiliaries          = 632 + 15              ≈ 647 kW
Apparent power @0.98PF = 647 / 0.98            ≈ 660 kVA
```

The 95% efficiency, 0.98 power factor and 15 kW auxiliary figures are our assumptions. Use your charger datasheets. A 660 kVA peak sits just above 630 kVA, a common distribution-transformer size. You can step up to the next rating your DISCOM's approved-vendor list offers, or sign a lower contract demand and enforce it in software. Site-level load management keeps all four guns running under the limit, at the cost of slower charging when every gun is busy. Either way, decide before you file the connection application, because the sanctioned load goes on the form.

Two highway-specific notes:

1. **Heat.** Rajasthan and central-India highway sites run hot for months. Check each charger's rated ambient range and derating behaviour on its datasheet, and give the electrical room real ventilation. We don't quote a derating figure because it is model-specific.
2. **Future bays.** Clause 11(1)(c) says heavy-duty stations ideally sit within or near existing public stations. If you are building a 20 km car site that could later host the 100 km heavy-duty bays, size the cable trench, HT panel space and plot layout for that now.

### Worked example: queueing on a peak travel day (our model)

Highway demand is lumpy. Here is a simple M/M/c queue model (Erlang C) for a 4-gun car site. The assumptions are ours and illustrative: average session 30 minutes (so each gun serves 2 cars/hour), random arrivals.

| Cars arriving per hour | Working guns | Chance a driver must wait | Average wait |
|---|---|---|---|
| 3 (ordinary day) | 4 | ~7% | ~1 min |
| 5 | 4 | ~32% | ~6 min |
| 7 (holiday peak) | 4 | ~74% | ~44 min |
| 7 (holiday peak) | 5 | ~38% | ~8 min |
| 6 | 3 (one gun faulty) | queue never clears | grows all day |

Steady-state models flatter real peaks, but the shape holds: a few extra cars per hour take you from comfortable to painful. And **one faulted gun at peak is worse than a fifth gun is good.** That is why uptime and fault response matter more on highways than in cities. Your choices are to add capacity, shorten sessions (idle fees once charging ends, nudging drivers to leave at 80%), or redirect drivers before they arrive, which requires live status (next section).

## 4. What the operator software must handle

The MoP clauses tell you *what* to show. The protocols tell you *how*. Clause 12(3) recommends open protocols such as OCPP and OCPI, and clause 13(2) advises CPOs to use them for data sharing ([MoP guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

### The data path

```
Charger (OCPP StatusNotification / MeterValues)
      │
      ▼
CMS ── fault rules, alerts, auto-reset ──► O&M technician app
      │
      ├─► Driver app & web map (live status, price, reservation)
      ├─► OCPI Locations/Tariffs ──► roaming partners and eMSP apps
      ├─► On-site display (cl. 12(2)(ii) real-time info)
      └─► BEE national database (registration + annual kWh per charger)
```

### Requirements checklist

- [ ] **Truthful status.** OCPI 2.2.1 statuses include `AVAILABLE`, `CHARGING`, `BLOCKED` (physically blocked, e.g. by a car), `INOPERATIVE`, `OUTOFORDER`, `RESERVED` and `UNKNOWN`. `UNKNOWN` is "also used when offline" ([OCPI Locations](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc)). Never let a charger that stopped heartbeating show as `AVAILABLE`. On a highway, a false green costs a driver 20 km.
- [ ] **Tag the site as highway.** OCPI's `ParkingType` has `ALONG_MOTORWAY`: "a parking facility/rest area along a motorway, freeway, interstate, highway" ([OCPI Locations](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc)). Route planners filter on it.
- [ ] **Publish real power.** Use connector `max_electric_power` where the deliverable power is below volts × amps. The spec's own example is a 920 V/400 A charger limited to 150 kW ([OCPI Locations](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc)). If load management caps a site, update it.
- [ ] **Say where trucks and buses fit.** OCPI 2.2.1's `ParkingRestriction` values are `EV_ONLY`, `PLUGGED`, `DISABLED`, `CUSTOMERS` and `MOTORCYCLES`. There is no heavy-vehicle value ([OCPI Locations](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc)). For your 240 kW bays, carry bay length and vehicle suitability in your own app and in the location's free-text fields, and test how each roaming partner displays it.
- [ ] **Reservations, done carefully.** Booking is optional under cl. 12(2)(i). If you offer it, mark EVSEs `RESERVABLE` and support OCPI `RESERVE_NOW`/`CANCEL_RESERVATION`, and handle the charger rejecting a reservation, which the spec shows as a normal flow ([OCPI Commands](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_commands.asciidoc)). On a 4-gun site, reserving every gun on a holiday peak strands walk-ins. Cap reservable guns and set short no-show windows.
- [ ] **Roaming.** Highway drivers come from every app. OCPI roaming puts your site in other eMSPs' apps. Our [OCPI roaming guide for Indian CPOs](https://thetrifusion.in/blog/ocpi-roaming-guide-india-cpo-emsp-hub) covers the modules and hub choices.
- [ ] **Payments that work without your app.** Clause 12(4) requires prepaid/postpaid options. Highway visitors are often first-time users, so a QR/UPI path that needs no account or download is worth building.
- [ ] **Uptime you can measure.** Track availability per connector from status history, not from "charger online". Alert on `OUTOFORDER`, on long `UNKNOWN` periods, and on sessions that start but deliver near-zero kWh. Given the installed-versus-operational gap above, publish this number internally every week.
- [ ] **Revenue-share and BEE reporting.** Produce per-site billed-kWh by quarter (Annexure IV) and annual kWh per charger (cl. 13).
- [ ] **Signage data.** Show the CPO customer-care number, 112 and 1091 in the app's site page as well as on the physical board (Annexure II, Checklist B).

This is the stack we built for [PlugOne](https://plugone.in), India's Unified EV Charging Platform: a CMS with OCPP, iOS/Android/web apps, and OCPI roaming via ChargeIndia. Our [mobile app development](https://thetrifusion.in/services/mobile-app-development) team builds driver apps against the same CMS APIs.

## 5. Pre-commissioning checklist for a highway site

- [ ] Site is on the correct carriageway for the traffic you're targeting. Check the opposite side's plan
- [ ] Land model chosen (WSA / OMC / public revenue share / private) and power capacity written into the agreement
- [ ] DISCOM application filed for HT supply, with the 90-day mains-extension case assumed in your schedule
- [ ] Transformer sized against a datasheet-based load calculation, or a contract demand enforced by load management
- [ ] Heavy-duty bays (≥2 × 240 kW) either built or planned for in trench and panel space
- [ ] Chargers BIS-compliant with valid NABL type-test certificates (Annexure II, Checklist A)
- [ ] OCPP connection tested end-to-end, including offline and reboot behaviour
- [ ] OCPI location published with `ALONG_MOTORWAY`, real `max_electric_power` and tariffs
- [ ] Status mapping verified: pull the network cable and confirm the app shows `UNKNOWN`, not `AVAILABLE`
- [ ] Walk-in UPI/QR payment tested from a phone that has never used your app
- [ ] Station registered on BEE's national database
- [ ] On-site board: rates, service charges, customer care, 112, 1091; pictorial instructions in English, Hindi and the local language

## FAQ

### What is the rule for EV charging stations on highways in India?
The Ministry of Power's 2024 guidelines plan a public charging station every 20 km on both sides of highways, expressways and major roads. They add a fast-charging station for long-range and heavy-duty EVs every 100 km on each side of designated corridors. These are planning densities that governments may adopt, not a licence condition on individual operators.

### What chargers does a heavy-duty highway station need?
At least two chargers of at least 240 kW each, at Power Level 3 or 4 as defined in the guidelines' BIS annexure. Liquid-cooled cables are optional.

### Is EV charging mandatory at NHAI wayside amenities?
Yes, for wayside amenity sites larger than 1 hectare, per the road ministry's August 2025 Lok Sabha reply. WSAs are planned every 40–60 km, so they cover only part of the 20 km density.

### Do I need a licence to set up a charging station on a highway?
No. Setting up a charging station is de-licensed under clause 5(1). You still need land rights, a DISCOM connection, BIS-compliant chargers and CEA safety compliance, and NHAI or WSA-operator permissions if you are on their land.

### How does the ₹1 per kWh land revenue share work?
Public land-owning agencies can provide land to government or public entities for public charging stations in return for ₹1 per kWh of electricity used for charging, paid quarterly, under an agreement initially for 10 years. For private CPOs it can be a bidding process with ₹1/kWh as the floor price.

### Why do highway chargers so often show available but don't work?
Often it's the software. A charger that loses its network connection should be published as `UNKNOWN`. Systems that keep showing its last known status give drivers a false "available". Separately, OMC data to 1 March 2026 counted 22,753 operational stations out of 27,737 installed by OMCs; the release gives no reasons.

### Should highway stations allow reservations?
Optional under the guidelines. Reservations help planned trips but hurt walk-ins at small sites. Cap the number of reservable guns and use short no-show windows.

## Planning a highway charging network?

If you are planning highway sites and need a CMS, a driver app, or OCPI roaming built so that live status is always accurate, [request a quote](https://thetrifusion.in/services/ev-charging-app-development) or WhatsApp/call us on +91 63781 33780. Bring your site list and charger models.
