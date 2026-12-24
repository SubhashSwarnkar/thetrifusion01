---
title: "Start an EV Charging Station in India: Approvals Guide"
meta_description: "No licence needed, but approvals still matter: DISCOM connection, CEA safety, documents, pricing caps, GST and PM E-DRIVE for Indian EV charging stations."
slug: "start-ev-charging-station-business-india-licence-approvals"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "how to start EV charging station business in India (licence, approvals, electricity connection)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.powermin.gov.in/static/uploads/2025/07/c7f4ff6aaac7392eef191248fc11a003.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2008289"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf"
  - "https://gstcouncil.gov.in/sites/default/files/AAR/karnataka_state_aar_no._24-2023_of_chamundeswari_electricity_supply.pdf"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# How to Start an EV Charging Station Business in India: Licence, Approvals and Electricity Connection

**Short answer:** You do not need a licence to run an EV charging station in India; the activity is de-licensed. You still need land rights, a DISCOM connection, CEA-compliant wiring with electrical-safety clearance, BIS-tested chargers and transparent pricing within service-charge caps. TheTriFusion builds the charging software that runs the station after approval.

The licence question has an easy answer; what follows it decides your launch date and margin. Running sessions, billing and reporting later is the job of [EV charging management software and a driver app](https://thetrifusion.in/services/ev-charging-app-development). Before that come the electricity connection, the safety design and the pricing rules. This guide takes them in the order a project actually moves, with a worked tariff example for Jaipur. Once sites and meters are ready, [EV charging software development](https://thetrifusion.in/services/ev-charging-app-development) is what turns a charger into a billed session.

Central rules are cited clause by clause below; state rules vary, so your DISCOM's portal and tariff order are final.

## What "de-licensed" really means

Clause 5(1) of the MoP 2024 guidelines says setting up and operating EV charging stations "is a de-licensed activity and any entity is free to establish EV Charging Infrastructure by adhering to these guidelines" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

A 13 April 2018 MoP clarification, cited in a 2023 Karnataka advance ruling, also treats charging a battery as a service that consumes electricity, not a sale of electricity ([Karnataka AAR KAR ADRG 24/2023](https://gstcouncil.gov.in/sites/default/files/AAR/karnataka_state_aar_no._24-2023_of_chamundeswari_electricity_supply.pdf)). So you need no distribution licence.

"No licence" does not mean "no approvals". It means no single permit from a single regulator. You still deal with four separate gates:

| Gate | Who controls it | What it decides |
|---|---|---|
| Site rights | Land owner, landlord, RWA, or public land-owning agency | Whether you may install and operate there, and on what revenue share |
| Electricity connection | Your DISCOM, under the state commission's rules | Load, LT/HT supply, tariff category, energisation date |
| Electrical safety | Electrical Inspectorate (or self-certification, depending on voltage) | Whether the installation can be energised |
| Equipment and operation | BIS standards (via NABL type tests), MoP guidelines, BEE | Which chargers qualify, what you must display, what you must report |

On top sit site-specific permissions: PESO approval at petrol pumps and a fire NOC for basements (MoP Annexure III-B), plus any municipal building or land-use permission.

## Pick your station type first

The MoP guidelines treat stations differently by who can use them. Your type changes the connection, the tariff and the obligations, so decide this before you approach a DISCOM.

| Station type (MoP term) | Example | Connection route | Pricing rule |
|---|---|---|---|
| Public Charging Station (PCS) | Highway site, mall, market parking | Separate metered EV connection; open access also allowed (cl. 12(5)) | EV tariff pass-through + capped service charge + land cost + GST (cl. 8–10) |
| Captive Charging Station | Fleet depot, corporate or bus depot | DISCOM connection; e-bus depots may also use open access (cl. 17) | Mostly internal use by the owner or its fleet |
| Community Charging Station | Group housing society, RWA | Separate metered EV connection for the RWA or a resident (cl. 16) | Society sets fees from tariff and the service-charge ceilings (cl. 16(7)) |
| Workplace | Office or commercial building | Existing connection, or separate EV connection (cl. 14) | Not prescribed; employer's policy |

Selling charging to the public makes you a CPO running a PCS, and everything below applies. The display and national-database duties are written for public stations, though some signage rules also cover semi-public sites such as societies.

## The approval sequence, step by step

Buying chargers before the DISCOM confirms load is the classic delay. The order that works:

```
1. Site + load study  ──►  2. Land agreement  ──►  3. DISCOM application
                                                        │
                                                        ▼
6. Energise + commission ◄── 5. Safety clearance ◄── 4. Demand note + install
        │
        ▼
7. Register on BEE database, publish prices, go live on CMS/app
```

### 1. Site and load study

Before signing anything, check nearby supply and add up charger ratings, auxiliaries (lighting, CCTV, network gear) and future expansion. Clause 5(3) of the MoP guidelines says the DISCOM "must provide Low Tension (LT) connection up to 150 kW" when you apply for a separate LT connection for the charging station. That threshold shapes the design: staying at or below 150 kW keeps you on LT supply, which usually means no consumer-owned transformer or HT metering.

If two DC chargers would push you over a limit, consider whether dynamic load management lets you size the connection to realistic demand rather than nameplate total. We explain how in our guide on [EV charger load management with OCPP](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india).

### 2. Land agreement

DISCOM applications ask for land proof. Annexure III-B lists, as item 1, a "registered land deed between Land Owning Agency and the CPO or between lessee and charge point operator in case of sub leased property". On public land, clause 7 sets a revenue-sharing model: the land-owning agency receives ₹1 per kWh used for charging, paid quarterly, under an agreement that may initially run for 10 years. Public agencies may also offer land to private CPOs by bidding, with ₹1/kWh as the floor price. A model agreement is attached as Annexure IV ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

On private land, negotiate a lease or revenue share. Whatever you agree, clause 8 lets you pass land cost through to customers "as per registered land deed", so get it registered.

### 3. DISCOM application

The guidelines ask DISCOMs to run an online single-window system (Annexure III). The proposed application form (Annexure III-A) asks for:

- applicant and company registration details, authorised person, ID
- site type (retail outlet, public, semi-public), address, PIN and GPS coordinates
- details of your Network Service Provider (the app or platform that will list the station)
- existing and desired load in kW/kVA, LT or HT supply, tariff category
- charger type (CCS, Type 2, Bharat AC-001 or other), number of chargers, kW per charger, number of guns and total connected load

The tentative CPO document list (Annexure III-B):

- [ ] Registered land deed or sub-lease
- [ ] Power of attorney for the signatory
- [ ] Certified company registration certificate
- [ ] PAN and GST registration
- [ ] Self-attested government ID of the authorised representative
- [ ] PESO approval, if the site is at a petrol pump or gas station
- [ ] Fire department NOC, if chargers go in a basement
- [ ] Charger type-test certificate from a NABL-accredited lab
- [ ] Stamp-paper undertaking to use the supply only for public EV charging

The SOP gives the DISCOM 3 days to scrutinise and point out discrepancies, and you 3 days to resubmit.

Note the "Network Service Provider" field: choose your software before you file.

### 4. Connection timelines and the demand note

The Electricity (Rights of Consumers) Amendment Rules 2024 (22 February 2024) cap the time for a new connection, after a complete application, at 3 days in metropolitan areas, 7 days in other municipal areas and 15 days in rural areas. Rural areas in hilly states get 30 days. If the DISCOM must extend mains or commission a new substation, the limit is 90 days. The same amendment requires DISCOMs to provide a separate connection for EV charging when an RWA, a flat owner or any other consumer asks ([Gazette G.S.R. 125(E)](https://www.powermin.gov.in/static/uploads/2025/07/c7f4ff6aaac7392eef191248fc11a003.pdf); [PIB, 23 February 2024](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2008289)). The MoP guidelines repeat this table and add that DISCOMs face penalties for delay under the state commission's rules.

The clock starts only when the application is "complete in all respects", which is why the checklist matters. Sites far from a transformer can fall into the 90-day case, so get the feasibility answer early.

Clause 5(3) also requires state commissions to pre-specify connection charges up to 150 kW, so ask your DISCOM for the published schedule.

Once the demand note is paid, install chargers, cabling, protection and metering. Clause 9(3) requires separate metering for each EV charging station so that the EV tariff can be applied.

### 5. Electrical safety: CEA rules and clearance

Chapter XI of the CEA (Measures relating to Safety and Electric Supply) Regulations 2023 adds charging-station rules on top of the general installation rules ([CEA Regulations 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)). These directly shape the electrical drawing:

- separate overload protection on input and output; socket-outlets at least 800 mm above finished ground (reg. 124(1)–(2))
- no extension cords, adaptors or portable socket-outlets; at most 5 m from charging point to vehicle (124(3)–(6))
- lightning protection and protection against uncontrolled reverse power flow from the vehicle (124(7)–(8))
- DC connectors locked above 60 V DC; four-core cable for three-phase points (124(10), 124(15))
- cables clear of underground oil tanks, and at least 1 m deep under vehicle passages (124(16)–(17))
- a dedicated sub-circuit and overcurrent device per charging point, plus earth continuity monitoring (125)
- halogen-free, self-extinguishing EVSE enclosures and fire detection and alarm (126)
- RCD and station tests per the manufacturer; records kept seven years (127–128)

Who signs off depends on voltage. Under regulation 45, installations at or below the state's "notified voltage" are inspected, tested and self-certified by the owner, and the report goes to the Electrical Inspector. It is deemed received if not acknowledged within three working days. Above that voltage, the Electrical Inspector's approval is needed. Step 6 of the MoP SOP asks the CPO to share electrical-inspectorate clearance before energisation.

MoP Annexure II adds Type-1 and Type-2 surge protection, fire protection equipment and weather protection per IS 17017 (Part 1).

### 6. Energise with qualifying chargers

Every EVSE must meet the BIS standards in Annexure I, and clause 12(1) says public CPOs should preferably offer at least 7.4 kW AC or DC for small EVs. Connectors are covered in [EV charger standards in India](https://thetrifusion.in/blog/ev-charger-connector-standards-india-bharat-ac001-ccs2-lev). For approvals, what matters is a NABL type-test certificate for every model and rating.

### 7. Go live: display, payments, data

A public station must display location, charger types and kW, number of available chargers, charging rates, any additional fees and information specified by BEE (clause 12(2)). It must offer prepaid or postpaid payment (12(4)), and display the per-unit rate and service charge (10(3)). Annexure II-B adds instructions in English, Hindi and the local language, the CPO customer-care number, 112 and the women's helpline 1091, and marked EV-only parking.

Clause 13 asks public CPOs to register stations on BEE's national database and to share annual energy sold per charger. Open protocols (UEI, OCPP, OCPI, OpenADR) are recommended, not mandated, and must follow cyber-security provisions (12(3)).

## How much can you charge? A Jaipur worked example

Clause 8 fixes the structure of the customer price: electricity tariff (pass-through) + service charge + land cost (pass-through) + GST. Clause 9 says the DISCOM tariff to EV stations is single-part and may not exceed the Average Cost of Supply until 31 March 2028. It sets 0.7× ACoS in solar hours (9 AM–4 PM) and 1.3× in other hours. Clause 10 caps the service charge, excluding GST and land cost, until 31 March 2028:

| Charging type | Solar hours (9 AM–4 PM) | Non-solar hours (4 PM–9 AM) |
|---|---|---|
| AC (slow) | ₹3.00 per unit | ₹4.00 per unit |
| DC (fast) | ₹11.00 per unit | ₹13.00 per unit |

The caps are reviewed annually on a CEA committee's recommendation.

**Rajasthan's tariff.** In its FY 2026-27 order dated 30 March 2026, the Rajasthan Electricity Regulatory Commission moved public EV charging stations to a single-part tariff. LT-8 stations now pay ₹6.00 per unit with the fixed charge set to nil, where it was earlier ₹45 per HP per month. The HT-6 category also pays ₹6.00 per unit. The DISCOMs said the MoP's 0.7×/1.3× ACoS design would mean a much higher tariff (projected ACoS ₹8.08/unit). The Commission accepted the flat rate "for now" and directed the DISCOMs to move towards the MoP design in future years ([RERC order, FY 2026-27, paras 5.1.25–5.1.30 and tariff schedule](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)).

**Example.** A CPO runs one DC fast charger on an LT-8 connection in Jaipur, on private land with no land cost passed through. A car takes 30 kWh at 7 PM, which falls in non-solar hours.

| Line | Calculation | Amount |
|---|---|---|
| Electricity (pass-through) | 30 × ₹6.00 | ₹180.00 |
| Service charge at the DC cap | 30 × ₹13.00 | ₹390.00 |
| Subtotal before tax | | ₹570.00 (₹19.00/kWh) |
| GST at 18%, if the AAR view applies | 0.18 × ₹570 | ₹102.60 |
| Maximum customer bill | | ₹672.60 (₹22.42/kWh) |

The same session at 11 AM tops out at ₹17.00/kWh before tax. An AC charger in the same city could charge at most ₹9.00 (solar) or ₹10.00 (non-solar) per kWh before tax.

**The margin hides a loss term.** The DISCOM bills energy at its meter. You bill the driver for energy at the connector. Conversion and cable losses sit between those two meters, and they come out of your service charge. To illustrate with an assumed figure: if 6% of metered energy were lost, delivering 30 kWh would need about 31.9 kWh from the grid. The real electricity cost would be about ₹191, not ₹180, and about ₹11 of the ₹390 service charge would go to losses. Measure your own losses from commissioning data. The software should log both meters so you can see this per charger.

**On GST.** The Karnataka AAR held that the energy and service components together are a single "battery charging service" under SAC 998714 at 18%, with input tax credit available ([Karnataka AAR, 13 July 2023](https://gstcouncil.gov.in/sites/default/files/AAR/karnataka_state_aar_no._24-2023_of_chamundeswari_electricity_supply.pdf)). An advance ruling binds only the applicant and its jurisdictional officer. Get your CA's written view before you set the invoice format.

## Can a private CPO get PM E-DRIVE subsidy?

Not directly. MHI's operational guidelines (26 September 2025) let GoI ministries, CPSEs, states/UTs and their PSUs submit proposals through nodal agencies. Those entities may run the stations themselves or select CPOs "through a transparent bidding mechanism" ([PM E-DRIVE EV PCS guidelines](https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf)). For a private CPO, the route in is to win those tenders.

| Category | Locations | Subsidy |
|---|---|---|
| A | Government premises with free public access | 100% upstream + 100% EVSE |
| B | Government/PSU-controlled sites: railway stations, AAI airports, PSU OMC outlets, STU bus stations, metro, municipal parking, toll plazas | 80% upstream + 70% EVSE |
| C | All other locations: streets, malls, market complexes, highways | 80% upstream |
| D | Battery swapping/charging stations | 80% upstream |

Subsidy is a percentage of BEE benchmark cost or actual cost, whichever is lower: ₹6.04 lakh upstream for stations up to 50 kW, ₹7.25 lakh for a 50 kW CCS-II EVSE. Chargers must meet MoP standards and Phased Manufacturing Programme rules. Nodal agencies must share station data with MHI's National Unified Hub and keep chargers available, so a bidding CPO's software must produce that data and uptime evidence from day one.

## Pre-launch checklist

- [ ] Load calculated; LT (≤150 kW) or HT path chosen; load management considered
- [ ] Land agreement registered; land cost per kWh known if passing through
- [ ] DISCOM application complete, including NSP details and all Annexure III-B documents
- [ ] PESO approval (fuel station) and fire NOC (basement), where applicable
- [ ] NABL type-test certificate for every charger model and rating
- [ ] Electrical drawing checked against CEA regs 124–126; RCD and station tests done
- [ ] Self-certification or Electrical Inspector approval in hand before energisation
- [ ] Separate EV meter installed; tariff category on the bill verified
- [ ] Prices set within clause 10 caps; rates and service charge displayed
- [ ] Signage: instructions in three languages, helplines, EV-only parking
- [ ] Station registered on BEE national database; annual energy reporting planned
- [ ] Prepaid/postpaid payment live; GST invoice format confirmed with CA; seven-year records (CEA reg. 128)

## Where the software comes in

Most of the go-live list is software: tariffs by time band and charger type, separate energy, service, land and GST lines, live availability, payments, per-charger energy reports for BEE, fault alerts and uptime records. TheTriFusion built the CMS, driver apps, OCPP charger integration and OCPI roaming for [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), a live EV charging platform you can check at plugone.in. We scope the same modules for new CPOs. The CMS and app plan starts from ₹4,50,000 ex-GST, as published on our pricing page.

## FAQ

### Do I need a licence to open an EV charging station in India?

No. Clause 5(1) of the MoP 2024 guidelines makes it a de-licensed activity. You still need a DISCOM connection, electrical-safety clearance, BIS-compliant chargers and, at some sites, PESO or fire approval.

### How long does a DISCOM take to give an EV charging connection?

Under the 2024 consumer-rights amendment, the limit after a complete application is 3 days in metro areas, 7 in other municipal areas, 15 in rural areas and 30 in hilly rural areas. It is up to 90 days if mains extension or a new substation is needed.

### Can I get an LT connection for a DC fast charging station?

Yes, up to 150 kW. Clause 5(3) of the MoP guidelines requires DISCOMs to provide an LT connection up to 150 kW when you apply for a separate LT connection for the station.

### What is the electricity tariff for EV charging stations in Rajasthan?

Under RERC's FY 2026-27 order, public stations pay a single-part ₹6.00 per unit; the LT-8 fixed charge is nil.

### What is the maximum price I can charge customers?

Electricity tariff plus a service charge capped at ₹3/₹4 per unit for AC and ₹11/₹13 for DC (solar/non-solar hours), plus registered land cost and GST. The caps run until 31 March 2028 and are reviewed annually.

### Is GST charged on EV charging?

A 2023 Karnataka advance ruling treated charging as a service under SAC 998714 at 18%, on energy and service charges together. Advance rulings bind only the applicant, so confirm with your CA.

### Can a housing society run its own charging station?

Yes. The RWA or a resident can request a separate metered EV connection, and the society sets community charging fees from the applicable tariff and the service-charge ceilings (clause 16).

## Planning a station network?

If your approvals are moving and you need the software that runs pricing, payments, availability and reporting, tell us about your sites. WhatsApp or call **+91 63781 33780**, or [request a CMS quote](https://thetrifusion.in/services/ev-charging-app-development). We usually reply the same day.
