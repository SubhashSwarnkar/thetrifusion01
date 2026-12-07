---
title: "Electric Bus Charging Infrastructure in India (2026)"
meta_description: "E-bus depot vs opportunity charging in India: who owns chargers under PM-eBus Sewa and GCC contracts, depot grid sizing, 240 kW CCS2 and the CMS it needs."
slug: "electric-bus-charging-infrastructure-india-depot-opportunity"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
target_query: "electric bus charging infrastructure India (PM e-Bus Sewa charging depot)"
sources:
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1949429&lang=2&reg=3"
  - "https://pm-ebus-sewa.mohua.gov.in/wp-content/uploads/2025/08/PM-eBus-Sewa-Guidelines-Part-I-1.pdf"
  - "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2053890&lang=1&reg=3"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2241264&lang=2&reg=3"
  - "https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU1512_PjxWd6.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053889&lang=1&reg=3"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290696&lang=1&reg=3"
  - "https://www.convergence.co.in/public/upload/tender_pdf/u188it4z6mzil9lwvh.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://cmo.rajasthan.gov.in/pressreleasedetail/253776"
  - "https://transport.rajasthan.gov.in/content/dam/transport/RSRTC/pdf/Tenders/2026/BIDCHARGINGINFRA.pdf"
  - "https://www.thehindubusinessline.com/economy/logistics/centre-weighs-pantograph-charging-model-for-high-capacity-e-buses/article71329719.ece"
  - "https://webstore.iec.ch/en/publication/92838"
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
---

# Electric Bus Charging Infrastructure in India: Depot vs Opportunity Charging, Who Owns What, and the Software It Needs

*By the TheTriFusion team, Jaipur · 7 December 2026*

**Short answer:** In the scheme documents and tenders we read, Indian e-buses are planned to charge overnight at the depot on high-power CCS2 DC chargers, with one top-up of up to 45 minutes allowed where duty runs beyond the single-charge range. Under gross cost contracts the bus operator supplies and runs the chargers. The city or state provides depot land, and PM-eBus Sewa funds the power infrastructure behind the meter. TheTriFusion builds the charging management software that ties chargers to the timetable.

On an e-bus contract, the hard questions are who pays for which cable and whether every bus is charged before its first trip. This guide reads the scheme documents and two real tenders, CESL's PM E-DRIVE bus tender and RSRTC's 2026 charger tender. It ends with what the [charging management system (CMS)](https://thetrifusion.in/services/ev-charging-app-development) must do. For cars, cabs and e-autos, see our [fleet depot sizing guide](https://thetrifusion.in/blog/ev-fleet-depot-charging-planning-india-charger-sizing).

---

## Three schemes, three different jobs

| | PM-eBus Sewa (MoHUA) | PM E-DRIVE, bus component (MHI) | PM e-Bus Sewa – PSM (MHI) |
|---|---|---|---|
| What it funds | Per-km operating support, depot civil works, behind-the-meter power | Capex incentive per bus | Payment guarantee for operators |
| Scale | 10,000 e-buses in 169 cities; total cost ₹57,613 crore, of which ₹20,000 crore is central support ([PIB, 16 Aug 2023](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1949429&lang=2&reg=3)) | ₹4,391 crore for 14,028 e-buses, aggregated by CESL in nine cities above 40 lakh population: Delhi, Mumbai, Kolkata, Chennai, Ahmedabad, Surat, Bangalore, Pune, Hyderabad ([PIB, 11 Sep 2024](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2053889&lang=1&reg=3)) | ₹3,435.33 crore outlay, covering more than 38,000 e-buses for up to 12 years each ([PIB, 11 Sep 2024](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2053890&lang=1&reg=3)) |
| Charger relevance | Substation and related behind-the-meter infrastructure funded; **chargers are the operator's cost** | Bus subsidy of ₹10,000/kWh, capped at 20% of the CESL-discovered cost and at ₹35 lakh for a 10–12 m bus ([PIB, 28 Jul 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290696&lang=1&reg=3)) | Secures the monthly payments from which the operator recovers charger costs |

The MoHUA guidelines draw the charger line precisely. Central assistance covers 100% of behind-the-meter power infrastructure up to March 2027, which "would include substation and other related infrastructure but will not include charger and cabling from meter to the charger". For depot civil works, the "cost of bus chargers shall be borne by the operator" ([PM-eBus Sewa Guidelines Part I](https://pm-ebus-sewa.mohua.gov.in/wp-content/uploads/2025/08/PM-eBus-Sewa-Guidelines-Part-I-1.pdf), clauses 2.2.4 and 2.3.1).

Status: a Lok Sabha reply of 28 July 2026 lists buses allocated as on 22 July 2026: 13,800 under PM E-DRIVE (Gujarat, Karnataka, Maharashtra, Telangana, Delhi) and 10,000 under PM-eBus Sewa ([Lok Sabha USQ 1512](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU1512_PjxWd6.pdf)). The same day, MHI said Surat and Hyderabad had signed concession agreements for 600 and 915 buses ([PIB, 28 Jul 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290696&lang=1&reg=3)).

## GCC in one paragraph, and why it decides charger ownership

The MoHUA guidelines define a Gross Cost Contract on wet lease as a model where "the bus is owned, operated and maintained by service providers (OEM or a consortium of OEMs and bus operators) for a specific per km rate and a contract period". CESL aggregates demand, and contracts run 12 years ([Guidelines Part I](https://pm-ebus-sewa.mohua.gov.in/wp-content/uploads/2025/08/PM-eBus-Sewa-Guidelines-Part-I-1.pdf), clauses 5.2.2–5.2.3 and Annexure definitions). The authority pays per kilometre, not per kWh, so charging is part of the operator's cost of delivering kilometres.

The payment security scheme exists because operators worried about being paid. If a transport authority defaults, CESL can pay from the PSM fund into the operator's escrow account. The authority then has 90 days to repay with a late-payment surcharge, failing which MHI asks RBI to invoke the state's Direct Debit Mandate ([PIB, 17 Mar 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2241264&lang=2&reg=3)). As of 22 July 2026, 22 of 27 participating states and UTs had submitted the mandate ([Lok Sabha USQ 1512](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU1512_PjxWd6.pdf)).

### The ownership matrix in CESL's PM E-DRIVE contract

CESL's tender for 10,900 buses under PM E-DRIVE (NIT CESL/06/2025-26, dated 27 June 2025) spells out who does what ([CESL RFP](https://www.convergence.co.in/public/upload/tender_pdf/u188it4z6mzil9lwvh.pdf)):

| Item | Responsible party | Clause |
|---|---|---|
| Chargers at depots | Operator procures, installs and provides them. Each depot must be able to charge **at least 50 buses overnight** and give opportunity charging of **up to 45 minutes** | 5.12 |
| Opportunity charging away from depots | Authority provides the land, an HT connection (11/22/33 kV) and permits; the operator installs the chargers | 16.4.8 |
| Electricity bill | Operator pays the DISCOM on dedicated HT metering. The cost is built into the per-km fee | 22.5.1 |
| Tariff increases after bidding | Authority compensates, but only up to an "Allowed Energy Consumption". The RFP leaves the lot figure blank; its sample calculation and technical specification use 1.3 kWh/km (12 m AC), 1.1 (12 m non-AC), 1.0 (9 m AC), 0.85 (9 m non-AC) | 22.5.1–22.5.2; tech spec 5 |
| Assets at depot handover | Chargers, software licences and depot equipment vest in the authority | 16.1.3 |

Read that energy cap twice. Charging losses and poor scheduling above the norm come out of the operator's margin, so metered kWh per km has to be watched daily.

## Depot, opportunity, pantograph: how they compare

| | Depot plug-in (overnight) | Opportunity plug-in (terminal or depot top-up) | Pantograph / automated connection | Battery swapping for buses |
|---|---|---|---|---|
| Status in Indian contracts | Default. CESL spec requires CCS 2.0 DC fast charging, with overnight charging in under 5 hours | Allowed. CESL permits one top-up of up to 45 minutes for operation beyond 200 km | Under study. BusinessLine reported (11 Aug 2026) that the Centre reviewed pantograph flash charging for 18 m bi-articulated buses at an inter-ministerial meeting; no final financing framework or procurement programme had been announced ([BusinessLine](https://www.thehindubusinessline.com/economy/logistics/centre-weighs-pantograph-charging-model-for-high-capacity-e-buses/article71329719.ece)) | Not specified in the CESL or RSRTC tenders we read |
| Connector / standard | CCS2, IS-17017-2-3 | Same | IEC 61851-23-1:2026 covers DC supply equipment with an automated connection device (ACD); edition 1.0 published 18 June 2026 ([IEC](https://webstore.iec.ch/en/publication/92838)) | Pack-specific |
| Who provides the site | Depot land from city/state | Authority provides land, HT connection and permits at non-depot sites (CESL 16.4.8) | Route-side sites; same issue, but at more locations | — |
| Software emphasis | Night scheduling, power cap, readiness by first departure | Slot booking tied to layover time | Route-level timing; charge windows of minutes | Pack inventory |

Sources for the first two columns: CESL RFP technical specification, items 5 and 15 ([CESL RFP](https://www.convergence.co.in/public/upload/tender_pdf/u188it4z6mzil9lwvh.pdf)), and the Ministry of Power's 2024 charging guidelines, Annexure I ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

## What the rules say about the charger itself

Clause 17 of the Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* (dated 17 September 2024) is the section written for e-bus charging stations ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

- E-bus depots "must install EV chargers with a minimum capacity of 240 kW", at Power Level 3 or 4.
- Power Level 3 is DC 50–250 kW and Level 4 is DC high power from 250 kW to 500 kW. Both use IS-17017-23 for the charger, IS-17017-24 (CAN) or IS-15118 (PLC) for communication, and IS-17017-2-3 (CCS2) as the connector (Annexure I).
- Depots can take a DISCOM connection or obtain electricity through **open access within 15 days** of a complete application. The surcharge may not exceed 20% of the tariff applicable to that consumer category, plus transmission and wheeling charges.
- Liquid-cooled cables are optional, and STUs "may explore" renewable integration such as solar.

### A quick check on what 240 kW means (our arithmetic)

Using CESL's own figures for a 12 m AC bus, the 200 km minimum single-charge range (at 80% SoC) and the 1.3 kWh/km norm gives about 260 kWh to replace overnight. Spread over the five-hour overnight window CESL specifies, that averages **about 52 kW per bus**. These are our assumptions: we ignore the taper near full charge and treat the 1.3 kWh/km norm as energy drawn at the meter. So a 240 kW charger is not oversized for one bus. Its real value is serving two buses on two guns, or putting energy into a short layover. By our arithmetic, a 45-minute top-up at a full 240 kW delivers at most 180 kWh; at 120 kW per gun, if two buses share one charger, that drops to 90 kWh. Whether a "240 kW dual-gun" charger shares 240 kW across both guns or gives each gun 240 kW changes your plug count completely. Ask for it in writing.

## Grid connection: what real depots are asking for

Two published numbers help with sizing before you have your own data.

**About 60 kVA per bus in Hyderabad (our calculation).** CESL's RFP lists tentative depots for Hyderabad with the buses proposed and the load required. Almost every row works out to roughly 60 kVA per bus: for example, Bandlaguda has 104 buses and 6,200 kVA, Barkathpura 61 buses and 3,700 kVA, Ibrahimpatnam 110 buses and 6,600 kVA, all at 33 kV. Surat's listed depots are mostly at 11 kV ([CESL RFP](https://www.convergence.co.in/public/upload/tender_pdf/u188it4z6mzil9lwvh.pdf), Annexure C: Depot Details; the RFP says the depot details are tentative and locations may change). One row (HCU) lists a much lower additional load, and we do not quote the table's total. The ratio is our division, not a stated norm. Treat it as a reference point, not a design rule.

**33 kV and generator backup in Rajasthan.** RSRTC's tender requires the operator to "obtain 33kV or required connections", install transformers, HT/LT panels and cabling, and keep buses charging during power cuts by installing enough generator capacity ([RSRTC RFP](https://transport.rajasthan.gov.in/content/dam/transport/RSRTC/pdf/Tenders/2026/BIDCHARGINGINFRA.pdf), clauses 1.2.5 and 2.1.1(p)).

MoHUA's challenge method also scored cities on power readiness. A signed DISCOM agreement earned 20 points; an undertaking without an agreement earned 10 ([Guidelines Part I](https://pm-ebus-sewa.mohua.gov.in/wp-content/uploads/2025/08/PM-eBus-Sewa-Guidelines-Part-I-1.pdf), Annexure-1). If the substation is late, the whole programme waits. MHI notes that bus delivery starts within 24 weeks of the concession agreement, "subject to the readiness of depot infra by the city transport authority" ([Lok Sabha USQ 1512](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU1512_PjxWd6.pdf)).

## The planning flow for a bus depot

This differs from a car fleet because the timetable is fixed and published, and payment depends on kilometres actually run.

```
Schedule / blocks (route, trips, depot-out and depot-in times)
      │  × km per block, × kWh/km (contract norm first, measured later)
      ▼
Energy per bus per day ──► fits single-charge range (e.g. 200 km @ 80% SoC)?
      │ no                                   │ yes
      ▼                                      ▼
Opportunity window (≤45 min, where?)    Overnight only
      │                                      │
      └──────────────┬───────────────────────┘
                     ▼
Charge windows per bus (arrival → next departure)
      │  ÷ charger power per gun (confirm shared vs per-gun kW)
      ▼
Guns and chargers per depot (+ spare for faults)
      │  × simultaneity, smart-charging cap
      ▼
Depot kVA and voltage (11/22/33 kV), DG backup, open access or DISCOM
      │
      ▼
CMS: SoC-based queue, departure priority, power cap, kWh/km vs norm,
     per-bus reports for the authority, ITMS/telematics link
```

Our [OCPP load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india) explains how the power-cap step is enforced with charging profiles. At bus scale, one uncharged bus can cancel a trip.

## Tender walkthrough: reading RSRTC's 2026 bus-charger RFP

RSRTC's charger tender for its e-bus fleet is worth reading clause by clause. The RFP copy on RSRTC's website gave a bid submission deadline of 25 November 2026 (5 PM) and technical bid opening on 27 November. News reports have cited different bus numbers; the figures below are the RFP's own. RSRTC reserves the right to change charger numbers and locations at any stage, and the terms may have been amended after we read this copy; we could not find a later corrigendum, so check the e-procurement portal for the current version ([RSRTC RFP](https://transport.rajasthan.gov.in/content/dam/transport/RSRTC/pdf/Tenders/2026/BIDCHARGINGINFRA.pdf)):

- **Scope:** 172 chargers of the type "240kW DC, Dual Gun, (CCS II)" at 16 locations for 300 fully AC 3x2 electric buses. Locations include Ajmer (14), CBS Sindhi Camp Jaipur (13), Deluxe depot (12), Kota (13), Udaipur (13) and Jodhpur (9). Kotputli (4) and the NCR region (3) are to follow when RSRTC needs them (clause 1.1.2).
- **Model:** design, build, finance, operate and transfer (DBFOT) over 10+2+2 years. The operator owns the chargers during the project, and they then vest in RSRTC (clause 1.2.1; draft agreement clause 2.3).
- **What bidders compete on:** a single **per-unit service charge in INR per kWh**, inclusive of capex, opex, **electricity** and margin, lowest wins (clause 1.3.4). The performance-security formula assumes 4.79 crore kWh a year (clause 4.1.1).
- **Service level:** "Every incoming RSRTC bus must be provided with a functional charging gun immediately upon arrival", and buses must be charged as per operational requirement or within a maximum of 3 hours of arrival (not applicable to buses whose next trip is in the morning). If a trip is affected or cancelled for a reason attributable to the operator, the penalty is ₹10,000 per bus per day, capped at 10% of the amount payable for that location for that month (RFP clause 1.2.7; draft agreement clause 5.2.7).
- **Software:** a CMS "for remote monitoring, session scheduling and fault alerting", with a web portal and app, per-bus charging reports, and full CMS access for RSRTC. A data-confidentiality breach counts as an event of default (clauses 2.1.1(l), 2.1.3).
- **Other details:** charger-generated battery health reports, tamper-proof DISCOM-approved meters, a 1.1 kWh/km efficiency norm, and private cars (not taxis) allowed in idle hours with buses first (clauses 2.1.1(k), (q); 5.2.8).

**What the numbers imply (our arithmetic):** 172 dual-gun chargers give 344 guns for 300 buses. At 240 kW nameplate per charger, our calculation gives 41.28 MW across 16 sites. That helps explain the 33 kV connections, and why a CMS that caps power per site matters. Spread over 300 buses, 4.79 crore kWh a year comes to about 437 kWh per bus per day. At the 1.1 kWh/km norm, that is roughly 400 km a day, which is consistent with intercity duty. These are planning assumptions from the bid formula, not guaranteed volumes.

For the city side, Rajasthan's PM-eBus Sewa allocation is 1,150 buses across nine cities: Jaipur 550, Jodhpur 125, Ajmer and Kota 100 each, Bikaner 75, and Bhilwara, Alwar, Udaipur and Sikar 50 each. As of 24 October 2026, 103 buses had reached JCTSL in Jaipur and 58 were running from Bagrana depot. Depots exist at Bagrana, Todi Mor and Sanganer, and land has been allotted at Ralawata, Khatwada and Achrol. The release says the Centre had approved more than ₹60 crore for charging and other electrical infrastructure in bus depots and more than ₹53 crore for depot civil works; it does not break this down by city ([CMO Rajasthan, 24 Oct 2026](https://cmo.rajasthan.gov.in/pressreleasedetail/253776)).

## What the e-bus CMS must do that a public CMS doesn't

A public CMS is built around a stranger paying with UPI. A bus CMS is built around a contract:

1. **Timetable in, charge plan out.** Import blocks (depot-out and depot-in times per bus) and generate a charging queue ordered by departure time and state of charge (SoC), not by who plugged in first. Re-plan when a bus comes back late.
2. **Power cap per site.** Enforce depot kVA limits with OCPP charging profiles. OCPP 1.6 already includes smart charging with charge profiles, and 2.0.1 adds more ([Open Charge Alliance](https://openchargealliance.org/protocols/open-charge-point-protocol/)). Make sure profiles reduce load before they raise it.
3. **SoC from the right source.** CCS2 DC chargers usually see the battery's SoC during a session. Between sessions you need telematics. CESL's contract lists the data the operator must share: SoC (including the estimation method), battery voltage, current and temperature, state of health (SoH), charging start and end time, charging power, current and voltage, and BMS charging faults. Missing data counts as a **deductible** under the KPI schedule ([CESL RFP](https://www.convergence.co.in/public/upload/tender_pdf/u188it4z6mzil9lwvh.pdf), clause 19.7 and KPI schedule).
4. **kWh/km against the norm, daily.** Compare metered energy per bus with the contract's allowed figure (1.3/1.1/1.0/0.85 kWh/km under CESL, 1.1 under RSRTC). Flag outliers before the annual reconciliation does.
5. **SoH evidence.** CESL measures battery health by energy uptake while charging from 25% to 100% SoC, compared with the first quarter after commercial operation. Capture full-session kWh per bus so that report comes from your own data.
6. **Authority view.** RSRTC wants per-bus reports and full CMS access, with a metered monthly invoice by the 7th. Build role-based authority access and invoice-matching exports from day one.
7. **Mixed use, buses first.** If idle-hour public charging is allowed, the CMS must stop a car session when a scheduled bus needs the gun, and keep bus and public billing separate.

For [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), a live client at plugone.in, TheTriFusion built EV charging management software with OCPP and OCPI, a live charger map, and iOS, Android and web apps, as listed on our portfolio. PlugOne is a public charging network, not a bus project. Bus timetable and ITMS integration would be project-specific work, often alongside [custom software development](https://thetrifusion.in/services/software-development) for the operator's dispatch or depot tools.

## Depot planning checklist

**Contract and scope**
- [ ] Which scheme pays for what: behind-the-meter power (city/state), depot civil works, chargers (operator)
- [ ] Energy norm in the contract (kWh/km by bus type) and who bears tariff changes
- [ ] Whether opportunity-charging sites are named, and who provides their land, HT connection and permits
- [ ] Ownership and handover of chargers, CMS and software licences at contract end

**Power**
- [ ] DISCOM agreement signed (not just an undertaking), voltage level fixed (11/22/33 kV)
- [ ] Sanctioned kVA checked against peak managed load; reference point ~60 kVA/bus (our calculation from CESL's tentative Hyderabad list)
- [ ] Open access evaluated under MoP clause 17(2); DG or other backup if the contract requires charging through outages
- [ ] Separate sub-metering for authority loads and any public charging

**Chargers**
- [ ] ≥240 kW, Power Level 3/4, CCS2 (IS-17017-2-3) as required
- [ ] Dual-gun power sharing confirmed in writing (shared vs per-gun kW)
- [ ] Spare guns for faults
- [ ] OCPP version, smart-charging profile support and SoC reporting tested with your CMS before the purchase order

**Software and data**
- [ ] Timetable import and departure-priority queue
- [ ] Telematics/ITMS feed with the contract's data fields and frequency
- [ ] Daily kWh/km vs norm, SoH uptake tracking, fault alerts
- [ ] Authority portal and invoice-ready reports; data confidentiality controls

## FAQ

### Who pays for e-bus chargers under PM-eBus Sewa?

The operator. MoHUA's guidelines say the cost of bus chargers "shall be borne by the operator". Central assistance covers behind-the-meter power such as substations, and part of depot civil works, but not chargers or the cabling from meter to charger.

### What is the minimum charger size for an e-bus depot in India?

240 kW, under clause 17 of the Ministry of Power's 2024 guidelines, at Power Level 3 (DC 50–250 kW) or Level 4 (250–500 kW). Recent tenders such as RSRTC's specify 240 kW dual-gun CCS2.

### Do Indian e-buses use pantograph charging?

Not in the scheme tenders we read. CESL's PM E-DRIVE specification calls for CCS 2.0 DC fast charging. BusinessLine reported that in August 2026 the Centre reviewed pantograph flash charging for 18 m bi-articulated buses; no final financing framework or procurement programme had been announced.

### How much power does an e-bus depot need?

It depends on fleet, duty and charge windows. As a reference, our division of CESL's tentative Hyderabad depot list gives about 60 kVA per bus at 33 kV. Confirm with your own timetable, energy norm and DISCOM.

### What is the GCC model for electric buses?

Under a Gross Cost Contract on wet lease, the OEM or operator owns, runs and maintains the buses and is paid a per-km rate (with annual escalation) over the contract period, 12 years under the PM-eBus Sewa guidelines. Charging is the operator's job.

### How does the PM e-Bus Sewa payment security mechanism work?

If a transport authority misses a payment, CESL can pay the operator's escrow account from the PSM fund. The authority must repay within 90 days with a surcharge; otherwise MHI asks RBI to debit the state through its Direct Debit Mandate.

---

## Planning e-bus charging or bidding on a tender?

If you need a CMS that schedules against a bus timetable, caps depot power over OCPP and produces the reports your authority contract asks for, we can scope it with you. **WhatsApp or call +91 63781 33780**, or request a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

*This is planning guidance, not legal, tender or electrical advice. Scheme figures, tender clauses and statuses are from the documents linked above, as checked on 7 December 2026. Tender terms are often amended by corrigendum, so read the current version on the issuing portal. Figures labelled as our arithmetic use stated assumptions.*
