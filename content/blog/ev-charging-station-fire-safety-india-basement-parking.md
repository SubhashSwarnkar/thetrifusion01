---
title: "EV Charging Fire Safety in India: Basement Parking Rules"
meta_description: "EV charger fire safety in India: CEA 2023 rules, MoP fire NOC, NBCS 2026 basement limits, Mumbai and Maharashtra fire advisories, and a site checklist."
slug: "ev-charging-station-fire-safety-india-basement-parking"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/devops"
target_query: "EV charging station fire safety norms India / EV charger basement parking fire safety India"
sources:
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://archive.pib.gov.in/documents/rlink/2019/feb/p201921501.pdf"
  - "https://mahafireservice.gov.in/circular/Guidelines%20of%20Parking.pdf"
  - "https://www.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Mumbai%20Fire%20Brigade/Docs/Fire%20Safety%20Advisory%20_%20Guidlines%20for%20EV%20charging%20stations/EV%20Charging.pdf"
  - "https://www.thehindubusinessline.com/economy/basement-ev-charging-restrictions-could-hit-adoption-says-industry/article70186574.ece"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1907497"
  - "https://www.hindustantimes.com/india-news/ebike-battery-blast-may-have-led-to-hyd-fire-cops-101663180546818.html"
  - "https://www.thenewsminute.com/telangana/cctv-footage-secunderabad-fire-confirms-blaze-started-electric-bike-showroom-167848"
  - "https://timesofindia.indiatimes.com/city/jaipur/jdas-new-fire-noc-rule-slows-building-plan-approvals/articleshow/132720113.cms"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
---

# EV Charging Station Fire Safety in India: What Basement and Covered Parking Sites Must Follow

**Short answer:** Fire safety for EV chargers in India comes from more than one rulebook. The CEA 2023 regulations set the charger and enclosure rules. The MoP 2024 guidelines list a fire NOC for basement chargers. Your state fire authority decides where charging is allowed. TheTriFusion maps each layer below.

*By TheTriFusion team · 7 December 2026*

Most charger safety guides stop at earthing and RCDs. A mall, a housing society or a charge point operator (CPO) with a basement site has a different question: *may we charge here at all, and what fire protection must surround the charger?* This post answers that, and covers what [EV charging management software](https://thetrifusion.in/services/ev-charging-app-development) can and cannot add.

We quote the documents and flag where they disagree. This is an engineering reading, not legal advice; fire services are a state subject, so your Chief Fire Officer and Electrical Inspector have the final word.

## Two different hazards, two different rulebooks

- **Electrical faults at the charger** (earth leakage, overcurrent, a hot termination) are handled by Central Electricity Authority (CEA) rules and the charger's own protection. Our [home charger installation guide](https://thetrifusion.in/blog/home-ev-charger-installation-india-load-rcd-earthing) covers RCDs and earthing.
- **A vehicle battery fire in a parking structure** is a problem of heat, smoke, toxic gas and firefighter access. That belongs to building codes and fire services.

The Directorate of Maharashtra Fire Service describes the second hazard plainly: lithium-ion batteries "typically ignite due to a chemical reaction referred to as thermal runaway", these fires "cannot simply be extinguished by 'usual' means", and the reactions produce toxic gases such as hydrogen fluoride, which can also contaminate fire-water runoff. Its recommended response is "very large amounts of water directly to the outside of the battery pack, potentially for several hours" ([MFS Circular MFS/51/2024/1140, pp. 14–15](https://mahafireservice.gov.in/circular/Guidelines%20of%20Parking.pdf)).

The same circular sizes a single vehicle fire "in the order of 5-8 MW peak heat release rate". That is for vehicles generally, not EVs alone, but it explains why basements are treated as high fire load.

## The layers of rules, side by side

| Instrument | Status | What it says on fire / location | Who it binds |
|---|---|---|---|
| [CEA (Measures relating to Safety and Electric Supply) Regulations, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf), Chapter XI | Notified 8 June 2023; replaced the 2010 regulations | Reg. 126: EVSE enclosure "fire retardant", "self-extinguishing" and "free from halogen"; "fire detection, alarm and control system" as per relevant standards | Every EV charging station owner |
| [MoP Guidelines for EV Charging Infrastructure, 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf) | Issued 17 September 2024 | Annexure II: "adequate fire protection equipment and facilities" as per Indian Standards. Annexure III(B) item 8: "NOC from fire department (if EV charger is to be installed in the basement of a building)" | CPOs; item 8 is in the document list for a DISCOM connection application |
| [MoHUA Model Building Bye-Laws amendment, 2019](https://archive.pib.gov.in/documents/rlink/2019/feb/p201921501.pdf) | Model for states | Charging bays planned at 20% of parking capacity, extra load with a 1.25 safety factor. Leaves "connectivity regulations and safety norms" to CEA/MoP; no fire-location rules | States that adopt it in their bye-laws |
| BIS National Building Construction Standards 2026 (SP 7:2026), Part F, Annex G-6 | Published 2026; Part F says it is "only for guidance and referral" for states | Charging "may not be permitted below the ground level"; if permitted, only the first basement, near the entrance; EV compartments in basements max 1,000 m²; CL-5 sprinklers and rate-of-rise heat detection | Becomes binding where a state or city adopts it |
| [Mumbai Fire Brigade advisory FB/H/1035](https://www.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Mumbai%20Fire%20Brigade/Docs/Fire%20Safety%20Advisory%20_%20Guidlines%20for%20EV%20charging%20stations/EV%20Charging.pdf) | Dated 18 October 2022 | Charging allowed in first basement with ramps, ground floor, first podium only; never in automated or stacked parking | BMC limits |
| [Maharashtra Fire Service circular MFS/51/2024/1140](https://mahafireservice.gov.in/circular/Guidelines%20of%20Parking.pdf) | Dated 18 July 2024 | "No Electric Vehicle charging point/station shall be allowed in the Automated car parking tower, Puzzle car parking and basement car parking" | Issued by the Directorate of Maharashtra Fire Service; the basement wording is read differently (see below) |
| Rajasthan fire provisions, 2026 | Implemented 16 June 2026 ([Times of India](https://timesofindia.indiatimes.com/city/jaipur/jdas-new-fire-noc-rule-slows-building-plan-approvals/articleshow/132720113.cms)) | An unofficial copy of the contents page we found lists a section on fire provisions for EV charging points. We could not open an official copy, so we do not quote or summarise it | Implemented by Rajasthan's local self-government department, per the Times of India |

The only *national, binding* fire clause written for chargers is CEA regulation 126, and it is short. *Where* charging may go is answered locally, and the answers differ.

### A note on the "Safety of EV Charging Stations" Lok Sabha reply

Searches for this topic often surface a PIB release titled "Safety of EV Charging Stations" (16 March 2023). Despite the title, it is about cyber security: CERT-In "received reports of vulnerabilities in products and applications related to Electric Vehicle Charging stations" ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1907497)). It sets no fire rules.

## The basement question: what the documents actually allow

**Most restrictive: Maharashtra, 2024.** The circular says no charging point "shall be allowed" in the "Automated car parking tower, Puzzle car parking and basement car parking", but that sentence closes a passage about charging inside mechanised parking systems. Elsewhere it says charging "shall not be provided in basement / on upper levels of automated car parking facility", which supports a narrower reading. Readings differ, so do not treat it as a settled statewide basement ban either way; get the Chief Fire Officer's position in writing before planning a basement bay. Our [housing society guide](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing) explains how this affects the society NOC process.

**Conditional: Mumbai, 2022.** The BMC fire advisory allows charging in "the first basement with ramps, ground floor & first podium level/First level car parking floor only". It bans it in "any kind of Automated mechanized Car parking system/stacked car parking/Car Parking Towers". It predates the 2024 state circular, and the two do not obviously agree.

**National guidance: NBCS 2026.** Annex G-6 of Part F says EV parking is "best planned in outdoors in well ventilated condition or in separate parking building at/above ground level". It says charging points "may not be permitted below the ground level" and, where permitted, should be restricted to the first basement, placed "at the entrance/first opportunity of the basement" so it can get "immediate attention". While it was a draft, BIS's NBC head told BusinessLine "the provisions are not binding, and it is up to the local authorities to permit charging as per their discretion" ([BusinessLine, Oct 2025](https://www.thehindubusinessline.com/economy/basement-ev-charging-restrictions-could-hit-adoption-says-industry/article70186574.ece)). The published Part F still calls itself guidance for states.

**Procedural floor: MoP 2024.** Whatever your state says, a CPO putting a charger in a basement should expect to need a fire department NOC (Annexure III(B), item 8). Our [EV charging business approvals guide](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals) covers the rest of that document list.

For a new site, put chargers at ground level or in open parking when you can; both NBCS 2026 and the Mumbai advisory prefer it. Choose a basement only after the fire authority confirms it, and design to the strictest text that could apply.

## What happened in Secunderabad, and why it matters for site design

The incident most cited in India is the September 2022 fire at Ruby Pride hotel, Secunderabad, above an e-two-wheeler showroom in the cellar. Police said CCTV showed "the smoke first emerged from an e-bike kept for charging". Eight people died, and the DCP said all of them "suffocated due to inhalation of toxic smoke" ([Hindustan Times](https://www.hindustantimes.com/india-news/ebike-battery-blast-may-have-led-to-hyd-fire-cops-101663180546818.html)). The News Minute reported that the battery-or-generator theory was "yet to be confirmed" at the time. Police also listed generators, open batteries, petrol bikes and gas cylinders in the cellar. A tarpaulin over stored vehicles may have helped the fire spread ([The News Minute](https://www.thenewsminute.com/telangana/cctv-footage-secunderabad-fire-confirms-blaze-started-electric-bike-showroom-167848)).

It was not a public charging station, but it shows failure modes any covered site must design out: charging below ground beside combustibles (Mumbai's advisory bans storing "any combustible/inflammable substances" near chargers), smoke rather than flame as the killer, and late detection; the News Minute reported management "probably realised that there was a fire in the basement only a little later".

## What a covered or basement site needs, by layer

The Mumbai advisory is the most detailed and applies only within BMC limits, but in our reading it is a useful baseline elsewhere. Confirm each item locally.

### Charger and electrical layer

- Enclosure: fire-retardant, self-extinguishing, halogen-free (CEA reg. 126(1)).
- The other CEA charger rules (dedicated protected sub-circuits, earth continuity monitoring, no extension leads or adaptors, regs 124–125) are covered in our [approvals guide](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals); we do not repeat them here.
- Mumbai: cables to IEC 62893-1 and 17505 (Part 1), chargers certified by a nationally recognised lab such as NABL, and EVSE with IoT-based safety devices (the advisory says these "shall be insisted upon" for private points and "can be insisted upon" for semi-public and public ones).
- NBCS 2026: isolation cut-off switches and a fireman's emergency switch, "preferably of the automated type", or reachable from ground level if manual.

### Detection and alarm layer

- CEA reg. 126(2): a fire detection, alarm and control system "as per relevant standards".
- NBCS 2026: rate-of-rise heat detection in EV parks and charging areas, and smoke detection in basements.
- Mumbai (covered/enclosed semi-public and public points): an addressable automatic fire alarm with the main panel in the fire control room or at ground level, plus a public address system. In open areas without sprinklers, heat detectors that pick up temperatures "beyond 70 degrees Celsius".

### Suppression and passive layer

- NBCS 2026: CL-5 sprinkler protection where EVs park in a podium or basement. Water-mist sprinklers and smart detection of thermal runaway are listed as active measures, and vermiculite, clay or mica based encapsulating agents "may also be used". Fire-rated walls are preferred over fire or smoke curtains. Basement EV compartments are capped at 1,000 m².
- Mumbai: cladding with at least two hours' fire resistance on nearby floor, walls and ceiling for semi-public points above 11 kW in covered areas, and for all public points in covered areas; a sprinkler head above each car space for covered semi-public and public points; a wet riser for points above 11 kW in the first podium or first basement.
- Mumbai portable equipment (numbers and capacity "may change case to case basis"): 9 kg ABC powder extinguishers and sand buckets near the chargers for every 100 m², 9 kg F-500 encapsulator-agent extinguishers for every 100 m², and ABC extinguishers with two sand buckets at the main switchboard.

### People and paperwork layer

- Trained staff who can use extinguishers and call the fire brigade (Mumbai, item 11).
- CEA reg. 127: RCD and station tests as the manufacturer specifies. Reg. 128: design, test and inspection records kept for at least seven years, on paper or electronically, and shown to officials on inspection.
- In Mumbai, fire systems are installed by a licensed agency with Form-A, and Form-B maintenance certificates go in twice a year, in January and July, under the Maharashtra Fire Prevention and Life Safety Measures Act, 2006.

## Who carries which risk: CPO or building owner?

Malls, hospitals and offices often host a CPO's chargers. The MoP 2024 guidelines include a model agreement between the land-owning agency and the CPO. It states that "Safety is of paramount importance" and that the CPO "shall take all safety precautions". It also makes the CPO liable for damage to the host's property "due to any fault" in its equipment, and requires insurance covering "fire and explosion risk" ([MoP 2024, model agreement](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

A typical split, which your contract should state explicitly:

| Item | Usually the CPO | Usually the building owner |
|---|---|---|
| Charger certification, enclosure, protection, RCD tests | ✓ | |
| Sub-circuit, switchboard and feeder to the bay | Shared; agree in writing | Shared |
| Building fire alarm, sprinklers, ventilation, compartments | | ✓ |
| Fire NOC for a basement installation | Applies (MoP list) | Building's own NOC must cover the change |
| Linking the fire alarm to the EV supply cut-off | Shared design decision | Shared |
| CEA records (7 years) | ✓ for the charging station | |

The fire-alarm-to-EV-supply interlock is the row easiest to leave unowned. Settle it before commissioning.

## Where software helps, and where it does not

Software is not a protective device. The RCD, overcurrent device and earth-continuity monitor act locally, online or not; the charging management system (CMS) learns of the event afterwards. What it adds is faster response, a record, and control across sites. The flow we design for:

```
Fault at the charger (earth leakage, overcurrent, internal over-temperature)
   │
   ▼
Local protection acts first: RCD / OCPD trips, or the charger
stops the session and opens its contactor           ← hardware; no network needed
   │
   ▼
Charger reports over OCPP: StatusNotification = Faulted
with an error code (GroundFailure, OverCurrentFailure,
HighTemperature, …) plus a vendor code               ← only if the charger is online
   │
   ▼
CMS raises an alert by severity: site staff, CPO NOC, technician
(SMS / app / email per the escalation matrix)
   │
   ▼
Operator actions: ChangeAvailability → Inoperative to block new
sessions; RemoteStopTransaction on other connectors if needed;
no repeated remote resets on a safety fault
   │
   ▼
On-site check by a competent person → repair → test → re-enable
   │
   ▼
Incident, test and inspection records kept (CEA reg. 128: 7 years)
```

- **What the error codes mean.** In OCPP 1.6, `HighTemperature` means "Temperature inside Charge Point is too high". `GroundFailure` means a "ground fault circuit interrupter has been activated". `OverCurrentFailure` means an "over current protection device has tripped" ([OCPP 1.6 spec](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). None is a reading of the vehicle's battery temperature, so don't sell a CMS as "battery fire detection". Our [OCPP fault code guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) explains how to triage each code.
- **The fire alarm is a separate system.** Cutting EV supply on alarm should be a hardwired interlock or automated isolator, as NBCS prefers. A CMS command is a backup; the network may fail first.
- **Trends catch slow problems.** A charger reporting `HighTemperature` every afternoon, or a connector tripping on earth leakage weekly, is an early warning. Counting repeat faults per connector and auto-opening a ticket catches what a monthly visit misses.
- **Load management keeps cables and switchgear within rating.** Good practice, but a design-margin tool, not fire protection.
- **Records.** Reg. 128 allows electronic records, so fault events, RCD test dates and inspection notes per charger can live in the CMS.

Alert escalation (who is called at 2 a.m., what happens if nobody acknowledges) is ordinary monitoring engineering, the same discipline our [DevOps team](https://thetrifusion.in/services/devops) applies to production systems.

## Site safety checklist for covered and basement charging

A walk-through for your contractor and fire consultant; it does not replace their sign-off.

**Before design**
- [ ] Fire authority's position on charging at this level obtained in writing (basement, podium, stilt)
- [ ] Ground-level or open alternative considered first
- [ ] For Rajasthan sites: the 2026 state fire provisions' EV section obtained from the ULB fire officer
- [ ] Fire NOC requirement confirmed (MoP Annexure III(B) for basements) and building NOC impact checked

**Electrical**
- [ ] NABL type-test certificates on file; CEA regs 124–126 items verified by the contractor
- [ ] Surge protection Type 1 and Type 2 (MoP Annexure II)
- [ ] Ground-level or automated isolation and fireman's switch (NBCS 2026)

**Fire protection**
- [ ] Heat detection (rate-of-rise) at charging bays; smoke detection in basement
- [ ] Sprinkler coverage to the level your authority requires (NBCS cites CL-5 for EV parks below ground or in podiums)
- [ ] Fire alarm → EV supply interlock designed, tested and documented
- [ ] Bay compartment and fire-rated separation as required; ventilation verified
- [ ] Extinguishers, sand buckets and any encapsulating agent placed as advised
- [ ] No combustible storage, generators or gas cylinders near the bays

**Operations**
- [ ] Every charger online to the CMS; offline chargers flagged as their own alert
- [ ] Safety-fault alerts routed with escalation and acknowledgement
- [ ] Rule: no remote reset loops on `GroundFailure` or `OverCurrentFailure`
- [ ] RCD tests per manufacturer schedule logged (CEA 127)
- [ ] Records retained seven years (CEA 128)
- [ ] Staff trained; emergency numbers displayed

## FAQ

### Is EV charging allowed in basement parking in India?

It depends on your city. MoP 2024 lists a fire NOC for basement chargers, NBCS 2026 suggests at most the first basement near the entrance, and Mumbai's 2022 advisory allows the first basement with ramps. Maharashtra's 2024 circular is read by some as barring basement charging, but the line sits in its automated-parking passage. Get your fire authority's position in writing first.

### Do I need a fire NOC for an EV charging station?

For a basement, the MoP 2024 guidelines list a fire department NOC among the CPO's documents. Above ground, the building's fire NOC and state rules decide; adding chargers can change them, so check with the fire office.

### Is NBCS 2026 binding on my building?

Part F of SP 7:2026 says it is for guidance and referral for state governments and local authorities. It becomes binding where your state or city adopts it in bye-laws or fire rules. Your local fire authority can tell you which version it applies.

### Can charging management software detect an EV battery fire?

Not directly. OCPP error codes such as `HighTemperature` report conditions inside the charger, not the vehicle's battery. Software helps by alerting staff quickly, blocking new sessions and keeping records. Detection of an actual fire comes from heat and smoke detectors connected to the building's fire alarm.

### What should happen when a charger reports a ground fault?

The charger's protection should already have cut the supply. The operator should take that connector out of service, avoid repeated remote resets, and send a competent technician to inspect it before re-enabling. Record the event and the repair, since CEA regulation 128 expects inspection and test records.

### Are slow chargers treated differently from DC fast chargers?

In Mumbai, partly. The advisory says private slow or moderate power points "shall be allowed only in the parking areas in the building", asks for places with DC fast charging at 500 V DC to be differentiated from conventional points, and adds measures such as a wet riser for semi-public and public points above 11 kW in the first podium or first basement.

## Planning chargers for a covered site?

If you are a CPO, a mall or a builder planning chargers for basement or covered parking, we can help with the software side: fault alerting, escalation, remote availability control and the record trail an inspector asks for. TheTriFusion built the CMS and driver apps for [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), a live client EV charging platform that uses OCPP and OCPI. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development) for your charging management system.
