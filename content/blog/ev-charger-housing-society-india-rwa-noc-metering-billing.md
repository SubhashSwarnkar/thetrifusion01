---
title: "EV Charger in a Housing Society: RWA, Meter & Billing"
meta_description: "Installing an EV charger in an Indian housing society: RWA NOC, own meter vs separate EV connection, CEA safety checks and fair shared-charger billing."
slug: "ev-charger-housing-society-india-rwa-noc-metering-billing"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india"
  - "https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge"
target_query: "EV charger installation in housing society / apartment India (RWA NOC, separate meter, shared charger billing)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.powermin.gov.in/static/uploads/2025/07/c7f4ff6aaac7392eef191248fc11a003.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2008289"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://archive.pib.gov.in/documents/rlink/2019/feb/p201921501.pdf"
  - "https://disputeresolution.cyrilamarchandblogs.com/2025/02/can-housing-societies-withhold-permission-to-install-electric-vehicle-chargers/"
  - "https://www.hindustantimes.com/cities/mumbai-news/housing-societies-alms-told-to-issue-nocs-for-installing-ev-charging-points-101669748907383.html"
  - "https://cdnbbsr.s3waas.gov.in/s392c5ad73d34a8c18d276a0f0b60ea745/uploads/2026/08/202608131680998144.pdf"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# EV Charger in a Housing Society in India: RWA Permission, Metering Options and Fair Billing

**Short answer:** In India a flat owner may install a private EV charger in their allotted parking bay. Power comes from their own meter, a sub-meter or a separate EV connection, which the DISCOM must give on request. The RWA's role is mainly safety and the use of common areas. For shared society chargers, TheTriFusion builds the per-flat billing software.

Most apartment EV disputes come from three things nobody wrote down: who pays for the cable run, which meter the charger hangs off, and how a shared charger's units become a fair bill. This guide covers all three for residents, RWA committees and builders. Shared chargers with app or RFID access need [EV charging management software and a resident app](https://thetrifusion.in/services/ev-charging-app-development), but most decisions here come before any software.

National rules are quoted clause by clause. State cooperative rules differ; Maharashtra is our example because it has written the most down. Your state registrar, DISCOM tariff order and bye-laws are the final word.

## Who controls what

Four parties have a say, and each controls a different thing:

| Party | What it actually controls | Where its power comes from |
|---|---|---|
| DISCOM | Load sanction, meter, tariff category, connection timeline | Electricity (Rights of Consumers) Rules, 2020 as amended in 2024 |
| RWA / society committee | Use of common property: cable routes, wall space, the common meter, safety inspection | Bye-laws and the state cooperative or apartment-ownership law |
| Resident | Choice of charger, which supply option, and the cost of their own installation | MoP Guidelines 2024, clause 16(5) |
| Licensed electrical contractor / inspector | Whether the installation is safe | CEA (Measures relating to Safety and Electric Supply) Regulations, 2023 |

The central position is clear. Clause 16(5) of the Ministry of Power's *Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024* (17 September 2024) says: "Residents can install private EV charging stations in their designated parking spaces. The Distribution Licensee will ensure electricity supply through the resident's existing meter or a separate sub-meter depending on consumer's choice" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Clause 16 also lets an RWA, a GHS or a flat owner request a separate metered EV-tariff connection (16(1)), and lets the society set up community chargers with the DISCOM (16(2)), chosen by residents (16(3)), open to authorised visitors (16(4)).

The DISCOM's duty is in binding rules. Rule 4(15), added by the Electricity (Rights of Consumers) Amendment Rules, 2024 (G.S.R. 125(E), 22 February 2024), says that on the request of "an Association or an owner of the flat or house in an Association or any other consumer, the distribution licensee shall provide a separate connection for supply of electricity for Electric Vehicle charging system". The timeline follows rule 4(11): no more than 3 days in metropolitan areas, 7 days in other municipal areas and 15 days in rural areas once the application is complete. It can stretch to 90 days if mains must be extended or a substation commissioned ([Gazette G.S.R. 125(E)](https://www.powermin.gov.in/static/uploads/2025/07/c7f4ff6aaac7392eef191248fc11a003.pdf); [PIB, 23 February 2024](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2008289)).

## The three supply options for a private charger

This is the decision a resident actually makes. The table compares the three options on what matters day to day.

| | A. Flat's existing meter | B. Sub-meter | C. Separate DISCOM EV connection |
|---|---|---|---|
| Legal basis | MoP 2024 cl. 15(2), 16(5) | MoP 2024 cl. 16(5) | Consumer Rights Rules, rule 4(15); MoP 2024 cl. 16(1) |
| Tariff | Domestic (cl. 15(4)) | Whatever the parent meter pays, re-billed | EV tariff category in your state's order |
| Cable route | From the flat's distribution board down to the parking bay, often a long run through shafts | From the parent meter to the bay | From a new meter, usually at the society's meter room, to the bay |
| Who you deal with | DISCOM only if you need more sanctioned load (cl. 15(3)) | Society, with DISCOM supply per cl. 16(5) | DISCOM application plus society permission for the meter position and cable route |
| Bill clarity | EV units mixed into the household bill | Separate reading, but someone has to read and bill it | Fully separate bill |
| Typical fit | Bay close to the flat's riser; modest charger rating | Societies with a common EV feeder | Long cable runs, higher-rated chargers, or households that want EV units billed separately |

Three points the table hides:

1. **Cable length decides more than tariff.** A run from a 12th-floor distribution board to a stilt bay is long and crosses common shafts. Option C often puts the meter near the parking level, shortening the run.
2. **Sanctioned load is per connection.** Under option A, if the charger takes the flat beyond its sanctioned load, the owner applies for an increase (MoP cl. 15(3)). Under option C, the EV connection gets its own sanction.
3. **Check your society's connection type first.** That is the next section.

## If your society is on a single-point connection

The 2024 amendment also added rule 4(14). Within an Association, the DISCOM provides "either a single point connection for the Association or individual connections for each and every owner", decided by a transparent ballot that the DISCOM holds. If more than half the owners prefer individual connections, everyone gets one. Metering, billing and collection must be kept separate for individual consumption, backup power supplied by the Association, and common-area consumption ([Gazette G.S.R. 125(E)](https://www.powermin.gov.in/static/uploads/2025/07/c7f4ff6aaac7392eef191248fc11a003.pdf)).

On a single-point connection, the "meter" in your flat is usually the Association's sub-meter, so option A is effectively option B. Two consequences follow:

- The society's sanctioned load caps all private chargers together. One 7.4 kW charger hardly matters; thirty means a load-sanction request to the DISCOM and a case for [OCPP load management](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india).
- Rule 4(15) still lets the individual owner ask for a separate EV connection, which takes EV load off the society's single point.

## Getting the NOC: how the process should run

Ownership explains why the NOC exists. A Cyril Amarchand Mangaldas analysis notes the Supreme Court upheld a Bombay High Court view that stilt parking and common amenities become society property once the society is registered, so alterations there need its consent ([Cyril Amarchand Mangaldas, Feb 2025](https://disputeresolution.cyrilamarchandblogs.com/2025/02/can-housing-societies-withhold-permission-to-install-electric-vehicle-chargers/)). Charging itself stays de-licensed.

Maharashtra has gone furthest in limiting how long a committee can sit on it:

- A Cooperation Department circular dated 21 November 2022 told housing societies to grant an NOC for a private charger within **seven days** of application, provided the installation follows the Chief Electrical Inspector's safety advisory. The society keeps the right to inspect and to revoke the NOC for non-compliance ([Hindustan Times, 30 Nov 2022](https://www.hindustantimes.com/cities/mumbai-news/housing-societies-alms-told-to-issue-nocs-for-installing-ev-charging-points-101669748907383.html); [Cyril Amarchand Mangaldas](https://disputeresolution.cyrilamarchandblogs.com/2025/02/can-housing-societies-withhold-permission-to-install-electric-vehicle-chargers/)).
- In January 2025 the Bombay High Court, hearing a resident who had been refused an NOC, directed the authorities to finalise rules for chargers in cooperative societies on priority. In a separate case, a Divisional Joint Registrar upheld an order directing a society to issue an NOC for a charger on a fifth-podium parking level ([Cyril Amarchand Mangaldas](https://disputeresolution.cyrilamarchandblogs.com/2025/02/can-housing-societies-withhold-permission-to-install-electric-vehicle-chargers/)).
- The **draft** Model Bye-laws, 2026 for Maharashtra housing societies include a bye-law 83 on EV charging. It says a private charger "shall not require the approval of the General Body". The society must issue the NOC within the government-prescribed period and may refuse only for "non-compliance with applicable law, safety standards or these Bye-laws". The draft also lists what an application must contain, puts the whole cost on the member, and bars committees from adding conditions "more restrictive than the applicable law or Government directions" ([Draft Bye-laws 2026, bye-law 83](https://cdnbbsr.s3waas.gov.in/s392c5ad73d34a8c18d276a0f0b60ea745/uploads/2026/08/202608131680998144.pdf)). It is a draft. Until it is notified and your general body adopts it, your existing bye-laws apply.

Outside Maharashtra there may be no written deadline, but the draft's document list is a sensible template anywhere.

### A process flow that avoids most disputes

```
Resident                     Committee                       Contractor / DISCOM
--------                     ---------                       -------------------
Application with:
 - parking bay number
 - charger make, rating, phase
 - supply option (A / B / C)
 - cable route sketch
 - contractor licence
 - safety undertaking  ---->  Completeness check (2-3 days)
                              Ask only for missing items
                              Agree cable route & meter spot
                              Issue NOC with conditions ---->  DISCOM application
                                                               (option C or load increase)
                                                               Installation & tests
                              Post-install inspection  <----   Test records handed over
                              Record in asset register
```

The committee's best protection is a written policy adopted once: required documents, approved cable routes, meter positions, who pays for what, and the post-install inspection.

## The safety checklist a committee can actually use

The committee need not be engineers; it needs to know what to ask the contractor to show. Chapter XI of the CEA (Measures relating to Safety and Electric Supply) Regulations, 2023 sets out additional requirements for EV charging stations ([CEA Regulations 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)). These are the items most relevant to a parking bay:

- [ ] **Dedicated circuit.** Each charging point is "supplied individually by a dedicated sub-circuit protected by an overcurrent protective device", and that device is part of a switchboard (reg. 125(1)).
- [ ] **Overload protection** on both the input and output supply (reg. 124(1)).
- [ ] **Earth continuity monitoring** that disconnects supply if the earthing connection to the vehicle becomes ineffective (reg. 125(3)).
- [ ] **No extension cords, no adaptors, no portable socket outlets** for charging (reg. 124(3), (4), (6)).
- [ ] **Socket height.** Socket-outlets are at least 800 mm above finished ground level (reg. 124(2)).
- [ ] **Five-metre limit.** The vehicle's connection is no more than 5 m from the charging point while charging (reg. 124(5)).
- [ ] **Three-phase chargers** use four-core cable only (reg. 124(15)).
- [ ] **Underground cable routes** avoid vehicle passages; where unavoidable, the cable is at least 1 m deep (reg. 124(17)).
- [ ] **Enclosure material** is fire-retardant, self-extinguishing and halogen-free (reg. 126(1)).
- [ ] **RCD and charger tests** done as the manufacturer's instructions specify (reg. 127).
- [ ] **Records.** Design, test certificates and inspection results are kept for at least seven years (reg. 128).

Siting is the other half. The Maharashtra advisory attached to the 2022 circular adds practical rules: keep the parking spot within 5 m of the charger, protect the charger from vehicle impact with kerbs, bollards or barriers, keep it child-proof and away from play areas, mark the bay, and avoid charging within 10 m of combustible materials where physical separation is not practicable ([Hindustan Times](https://www.hindustantimes.com/cities/mumbai-news/housing-societies-alms-told-to-issue-nocs-for-installing-ev-charging-points-101669748907383.html)). According to the Cyril Amarchand analysis, Maharashtra's July 2024 fire-service guidelines prohibit EV charging points in automated or puzzle car parking and in basement car parking areas ([Cyril Amarchand Mangaldas](https://disputeresolution.cyrilamarchandblogs.com/2025/02/can-housing-societies-withhold-permission-to-install-electric-vehicle-chargers/)). Other cities' fire departments may have their own rules, so ask your local fire authority before approving basement bays.

## Community chargers: making shared billing fair

Many societies also want a few shared chargers for residents without fixed bays, two-wheelers and visitors. Clause 16(7) says the society "will determine the charging fees for community charging based on the applicable electricity tariff and service ceiling limits laid down under these guidelines". The current ceiling for AC charging (excluding GST and land cost) is ₹3.00 per unit in solar hours (9 AM to 4 PM) and ₹4.00 per unit outside them, valid until 31 March 2028 and subject to annual review (cl. 10(1), [MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

Residents accept a fee when they can see how it was worked out. Four design choices make that possible.

### 1. Identify every session to a flat

With OCPP 1.6J chargers, each resident gets an RFID card or app identity that the charger sends as an `idTag`. The central system maps each tag to a flat number, not just a person, because the bill goes to the flat's maintenance account. Parking levels often have poor signal, so push the resident list to the charger with `SendLocalList`; residents can then start sessions offline, and transactions upload on reconnect.

### 2. Bill from the charger's meter, reconcile against the DISCOM meter

Each OCPP 1.6J transaction carries `meterStart` and `meterStop` in Wh, and periodic `MeterValues` (typically `Energy.Active.Import.Register`) give an energy trail during the session. The sum of all sessions will never exactly match the EV connection's DISCOM meter. The gap comes from charger standby consumption, cable losses and any lights or equipment on that circuit. Decide in the policy, before the first bill, who carries that gap: spread it pro rata, recover it in the per-unit fee, or treat it as a common-area cost.

### 3. Publish the fee formula, not just the fee

Show residents the formula once, and every monthly statement then explains itself:

```
Fee per unit = DISCOM energy rate for the EV connection
             + service charge (≤ MoP ceiling for that time band)
             + GST as applicable
```

### 4. Put rules in software, not on the notice board

Rules agreed at the general body (overstay limits, visitor windows, two-wheeler priority hours) belong in the charging system as configuration, not on a notice taped to a pillar. Visitors who are not in the resident list can pay per session by UPI. Our guide to [EV charging payments with UPI and RFID](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge) covers how those flows work.

### Worked example (illustrative numbers only)

*Assumptions, not real tariffs:* the society's separate EV connection is billed at an assumed ₹7.00 per unit energy rate. The committee sets the service charge at the ceiling. There are four AC community chargers.

| Item | Value |
|---|---|
| Units on the DISCOM EV meter for the month | 1,240 kWh (assumed) |
| Sum of all charger sessions (meterStop − meterStart) | 1,180 kWh (assumed) |
| Unallocated gap | 60 kWh, about 4.8% |
| Flat B-704 sessions: 42 kWh in solar hours, 88 kWh outside | from charger data |
| B-704 energy | 130 × ₹7.00 = ₹910 |
| B-704 service charge | 42 × ₹3.00 + 88 × ₹4.00 = ₹126 + ₹352 = ₹478 |
| B-704 subtotal before any gap share and GST | ₹1,388 |

If the policy spreads the gap pro rata, B-704's share is 130 ÷ 1,180 × 60 ≈ 6.6 kWh at the energy rate. Whatever the rule, show the gap line on the statement; a visible "60 kWh unallocated, shared by usage" is rarely disputed, a hidden markup usually is. In Rajasthan, the EV and domestic tariffs are set in RERC's tariff order; our [guide to starting an EV charging station](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals) shows how to read one.

## For builders and new projects

In February 2019 the Ministry of Housing and Urban Affairs amended the Model Building Bye-Laws 2016 with a clause 10.4 on EV charging. It assumes charging infrastructure for 20% of all parking capacity in a premise. It also asks for additional power load equal to all charging points running simultaneously, with a safety factor of 1.25. Group housing falls under "all other buildings" ([MBBL 2016 amendment, Feb 2019](https://archive.pib.gov.in/documents/rlink/2019/feb/p201921501.pdf)). These are model bye-laws: each state and development authority decides whether, and how, to adopt them, and the MoP 2024 guidelines encourage local authorities to do so (cl. 5(5)).

For a new tower, the cheapest time to make bays charger-ready is during construction: conduit from the meter room to each parking level, space for extra meters, and a feeder sized for EV load. Retrofitting those routes later causes most of the disputes above.

## FAQ

### Can my housing society refuse permission to install an EV charger?

It can set safety and routing conditions for work on common property, but the MoP 2024 guidelines let residents install private chargers in their designated bays. Maharashtra's 2022 circular asks for the NOC within seven days of a compliant application; elsewhere, check your bye-laws and state registrar.

### Do I need a separate electricity meter for my EV charger?

No. You can use your existing meter, a sub-meter or a separate EV connection. A separate connection must be provided on request under rule 4(15) of the consumer rights rules. It gives a clean EV bill and may shorten the cable run.

### How long does a DISCOM take to give a separate EV connection?

Once the application is complete: up to 3 days in metropolitan areas, 7 in other municipal areas and 15 in rural areas. It can take up to 90 days if mains extension or a new substation is needed. Your state commission may set shorter limits.

### Who pays for the cabling and load increase?

Usually the resident. Maharashtra's draft 2026 bye-law 83, for example, puts the cost of load augmentation, metering, cabling, the charger, installation and civil works solely on the member.

### Can we install EV chargers in basement parking?

It depends on your local fire authority. A Cyril Amarchand analysis reads Maharashtra's July 2024 fire-service guidelines as prohibiting charging points in basement and automated parking. Ask your city's fire department first.

### How should a society charge residents for shared chargers?

Bill per unit: the applicable electricity tariff plus a service charge within the MoP ceiling (currently ₹3 per unit in solar hours and ₹4 outside them for AC), plus GST. Use charger meter data per flat and reconcile it against the DISCOM meter every month.

## Planning shared chargers for your society?

If your committee has settled the supply and safety questions and wants per-flat RFID or app access, offline-tolerant authorisation, monthly statements and DISCOM reconciliation, TheTriFusion builds that layer. We built the CMS, driver apps and OCPP charger integration for [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), a live EV charging platform. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development) with your charger count and models.
