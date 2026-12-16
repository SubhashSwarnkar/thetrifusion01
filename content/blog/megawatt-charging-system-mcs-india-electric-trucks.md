---
title: "Megawatt Charging (MCS) in India: CCS2 vs MCS for Trucks"
meta_description: "What MCS is, where its standards stand in 2026, why Indian e-trucks still charge on CCS2, and how to make a truck hub and its CMS MCS-ready."
slug: "megawatt-charging-system-mcs-india-electric-trucks"
date: "2026-12-16"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "megawatt charging system India / MCS charger for electric trucks India (MCS vs CCS2, is MCS coming to India, how to plan a truck charging hub)"
sources:
  - "https://www.charin.global/technology/mcs/"
  - "https://www.charin.global/news/iec-61851-23-3-2026-completes-mcs-standards-framework/"
  - "https://www.charin.global/media/pages/news/iec-ts-63379-for-megawatt-charging-system-mcs/f803cb1662-1770646257/charin_mcs_standarization_05022026.pdf"
  - "https://doi.org/10.4271/j3271_202503"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/"
  - "https://trucks.tatamotors.com/assets/trucks/files/brochures/2026-01/Product%20Note%20-%20Tata%20Prima%20E.55S.pdf"
  - "https://www.montraelectric.com/e-mhcv/rhino"
  - "https://www.energyinmotion.in/documents/Press-Release-Rewari-Inauguration.pdf"
  - "https://chargeindia.com/blogs/megaw"
  - "https://github.com/ocpi/ocpi/blob/release-2.3.0-bugfixes/mod_locations.asciidoc"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf"
---

# Megawatt Charging System (MCS) in India: What It Is, Why Trucks Still Use CCS2, and How to Plan for It

**Short answer:** MCS is a single-connector DC charging system for heavy trucks and buses, rated up to 3,000 A and 1,250 V. Its core standards were completed in 2026, but India's guidelines and BIS programme still route truck charging through CCS2. TheTriFusion explains what that means for hubs and charging software.

We build [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development), and CPOs and fleets planning truck hubs on freight corridors will want to know whether a site or CMS is "MCS-ready". This guide is for that conversation. It sets the standards timeline against what Indian rules and Indian trucks actually support today, then turns that into site and software decisions you can make now. The last third covers the protocol side in detail.

## "Megawatt charging" means three different things

Marketing copy blurs these, and the difference matters when you sign a tender or a grid application:

| Phrase you will hear | What it actually means | Example |
|---|---|---|
| Megawatt-scale site | A site whose total connected load is a megawatt or more, spread across ordinary chargers or a swap station | Energy In Motion's NH-48 stations each have a connected load of 2.5 MW ([EIM press release, 29 Sep 2026](https://www.energyinmotion.in/documents/Press-Release-Rewari-Inauguration.pdf)) |
| High-power CCS2 | One or two CCS2 guns into one vehicle, in the hundreds of kW | Tata Prima E.55S: CCS2 dual-gun fast charging ([Tata Motors product note](https://trucks.tatamotors.com/assets/trucks/files/brochures/2026-01/Product%20Note%20-%20Tata%20Prima%20E.55S.pdf)) |
| MCS | A different connector and inlet, built for megawatt power through one plug into one vehicle | CharIN's Megawatt Charging System ([CharIN](https://www.charin.global/technology/mcs/)) |

ChargeIndia's explainer makes the same distinction. MCS means "megawatt power through one connector into one vehicle", and a hub with a megawatt of total capacity across CCS2 chargers is not MCS ([ChargeIndia, Nov 2026](https://chargeindia.com/blogs/megaw)).

## What MCS is, in engineering terms

CharIN started an MCS task force in 2018 to build a heavy-duty system based on CCS ([CharIN](https://www.charin.global/technology/mcs/)). Its listed requirements:

- a single conductive plug
- up to 1,250 V and 3,000 A DC
- Ethernet plus ISO/IEC 15118-20 for vehicle–charger communication
- a touch-safe design
- an on-handle, software-interpreted override switch

Power is just volts times amps, and the headline number falls out of it: 1,250 V × 3,000 A = 3.75 MW. That is a ceiling, not a typical session. ChargeIndia expects 1 MW-class sessions to be the realistic starting point ([ChargeIndia](https://chargeindia.com/blogs/megaw)).

The reason MCS needs a new connector is current, not voltage. Raising current through a CCS-sized pin means thicker cable or active cooling, and CharIN's own page explains that higher currents force either larger conductor cross-sections or extra measures in the cable assembly, while still allowing a driver to plug in by hand ([CharIN](https://www.charin.global/technology/mcs/)). Connector suppliers are already taking different routes. CharIN's member listing describes a Stäubli design rated up to 2,000 A "with limited cooling needs" ([CharIN](https://www.charin.global/technology/mcs/)).

The communication layer is also different from Indian DC chargers today. India's 2024 guidelines specify CAN (IS 17017-24) or PLC (IS 15118) for DC charging ([MoP Guidelines 2024, Annexure I](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). MCS uses automotive Ethernet defined in ISO 15118-10, with energy transfer control in ISO 15118-20 Amendment 1 ([CharIN, 30 Sep 2026](https://www.charin.global/news/iec-61851-23-3-2026-completes-mcs-standards-framework/)). Moving from CAN or PLC to an Ethernet link is a change to the physical layer. Expect a hardware change to the communication controller on both the charger and the truck, not only a firmware update, and confirm the details with the OEM.

## The standards timeline, checked

```
2018  CharIN starts the MCS task force
 |
2025  SAE J3271 published (5 Mar) - Technical Information Report, whole system
 |
2026  IEC TS 63379 published - connector, inlet, cable assembly (CharIN release, 5 Feb)
 |    IEC 61851-23-3 published - MCS charging equipment (CharIN news, 30 Sep)
 |
next  conformance testing, certification, interoperability events
```

| Document | Status | Covers | Source |
|---|---|---|---|
| SAE J3271 | Technical Information Report, 5 March 2025 | Couplers, communication and controls, cables and cooling, use cases including grid interconnection, interoperability testing | [SAE](https://doi.org/10.4271/j3271_202503) |
| IEC TS 63379 | Technical Specification | Connector, vehicle inlet and cable assembly; up to 1,500 V DC and 3,000 A | [CharIN press release, 5 Feb 2026](https://www.charin.global/media/pages/news/iec-ts-63379-for-megawatt-charging-system-mcs/f803cb1662-1770646257/charin_mcs_standarization_05022026.pdf) |
| IEC 61851-23-3:2026 | International Standard | MCS charging equipment; supply up to 1,000 V AC or 1,500 V DC; EV side max 1,250 V DC | [CharIN](https://www.charin.global/news/iec-61851-23-3-2026-completes-mcs-standards-framework/) |
| ISO 15118-10 / ISO 15118-20 AMD1 | Referenced by IEC 61851-23-3 | Ethernet physical/data link layer; charging communication and control | [CharIN](https://www.charin.global/news/iec-61851-23-3-2026-completes-mcs-standards-framework/) |
| ISO 5474-3 | Part of the framework | Vehicle-side requirements for DC power transfer, including MCS | [CharIN](https://www.charin.global/news/iec-61851-23-3-2026-completes-mcs-standards-framework/) |

Two details to note. SAE describes J3271 as a guide toward standard practice that is "subject to change in order to harmonize with international standards" ([SAE](https://doi.org/10.4271/j3271_202503)). And CharIN itself says that, now the core framework exists, attention turns to "conformance testing, certification, and interoperability validation" ([CharIN](https://www.charin.global/news/iec-61851-23-3-2026-completes-mcs-standards-framework/)). So the paperwork is done, but field interoperability is still being proved.

## Where India stands (checked 16 December 2026)

**Central guidelines.** The Ministry of Power's 2024 guidelines define "DC High Power for e-Bus and Trucks" as Power Level 4, covering 250 kW to 500 kW. They specify the IS 17017-2-3 connector, which is the CCS2 family, with IS 17017-24 (CAN) or IS 15118 (PLC) communication ([MoP Guidelines 2024, Annexure I](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Public stations for heavy-duty vehicles need at least two chargers of at least 240 kW each, at Power Level 3 or 4. Liquid-cooled cables are optional ([same, clause 12(7)](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). MCS is not mentioned.

**BIS.** The programme of work for ETD 51 (Electrotechnology in Mobility), which we downloaded today, lists a published **IS 17017 (Part 30):2025, Dual Gun DC EV Supply Equipment**. Its documents under development include Indian adoptions of ISO 15118-20 (ETD 51 (33563)) and an OCPP document (ETD 51 (33561)). We found no entry for IEC TS 63379, IEC 61851-23-3 or any MCS work item ([BIS ETD 51 programme of work](https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/)). That page is a live report, so check it again before you quote it in a tender.

**Vehicles.** The Indian 55-tonne trucks whose specs we checked use CCS2 or battery swapping, not MCS:

| Truck | Battery | Published charging claim | Source |
|---|---|---|---|
| Tata Prima E.55S | 453 kWh | "as little as 1.5 hours with CCS2 dual-gun charging"; range up to 350 km | [Tata Motors](https://trucks.tatamotors.com/assets/trucks/files/brochures/2026-01/Product%20Note%20-%20Tata%20Prima%20E.55S.pdf) |
| Montra Electric Rhino 5538EV | 282 kWh LFP | DC fast charging 20% to 100% in about 60 minutes; swappable battery chassis optional | [Montra Electric](https://www.montraelectric.com/e-mhcv/rhino) |

So in India today, "megawatt" means site capacity, not plug capacity.

## What Indian trucks actually draw (our arithmetic)

These figures are averages worked out from the manufacturers' published claims. They ignore charger losses, so grid-side power will be somewhat higher.

```
Rhino 5538EV   282 kWh x (100% - 20%)  = 225.6 kWh in ~60 min  -> ~226 kW average
Prima E.55S    453 kWh / 1.5 h          = ~302 kW average (upper bound; the
               note doesn't state the SoC window, so the real figure is likely lower)
```

Three conclusions follow:

1. **A single 240 kW CCS2 gun is roughly matched to the Rhino's published charge time.** A larger charger would not shorten it much, because the truck's acceptance, not the charger, sets the curve.
2. **The 453 kWh class is why dual-gun exists.** About 300 kW average is above the 250 kW top of Power Level 3, so it falls into Power Level 4, which IS 17017 (Part 30) dual-gun equipment covers.
3. **MCS only pays off when the truck can accept it.** At a sustained 1 MW, moving a 453 kWh pack from 20% to 80% (about 272 kWh) would take roughly 16 minutes. But no Indian truck we found has an MCS inlet. An MCS charger installed today would mostly sit idle, which is ChargeIndia's point too ([ChargeIndia](https://chargeindia.com/blogs/megaw)).

For grid sizing, compare the numbers with India's LT ceiling. DISCOMs must give a low-tension connection up to 150 kW for a separately applied charging station ([MoP Guidelines 2024, clause 5(3)](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). The two-charger heavy-duty minimum is already 480 kW. One 1 MW MCS dispenser would be more than six times the LT limit on its own. Any truck hub is an HT project. Our [highway charging guide](https://thetrifusion.in/blog/ev-charging-station-highway-india-guidelines) has a worked transformer-sizing example, so we won't repeat it here.

## Choosing the charging method for a truck route

| Option | Power into one truck | Indian standards basis today | Best fit | Main risk |
|---|---|---|---|---|
| Single-gun CCS2, 240 kW class | Up to the gun rating (Power Level 3 tops out at 250 kW) | MoP Power Level 3; IS 17017-2-3 | Trucks with ~280 kWh packs; depot top-ups | Too slow for 450 kWh packs during a short driver break |
| Dual-gun CCS2 | Two guns into one vehicle (Power Level 4, 250–500 kW) | IS 17017 (Part 30):2025; MoP Power Level 4 | 450 kWh-class tractors on corridors | Both guns tied up by one truck; billing must treat it as one session |
| Battery swapping | Pack exchanged in minutes | IS 17896 swap-system standards listed by BIS | Captive fleets on fixed routes | Pack ownership and fleet lock-in |
| MCS | Up to 3.75 MW ceiling; 1 MW-class sessions expected first | No MoP power level, no BIS work item found | Future long-haul tractors | No compatible Indian trucks yet; stranded hardware |

Montra says its Rhino allows battery replacement in under 6 minutes ([Montra Electric](https://www.montraelectric.com/e-mhcv/rhino)). EIM says a swap takes about 7 minutes, against 55–60 minutes on a conventional charger ([EIM](https://www.energyinmotion.in/documents/Press-Release-Rewari-Inauguration.pdf)). These are manufacturer and operator claims, not independent measurements.

## "MCS-ready" without buying MCS

The rational plan for 2027 is to build for CCS2 and dual-gun, and avoid decisions that block MCS later. Split it into site and software.

### Site checklist

- [ ] HT supply application and transformer sized for today's chargers, with the DISCOM told about a future capacity step. A second grid application years later is slower than a reserved expansion.
- [ ] Space for HT and LT panels, plus a cable trench sized for at least one future high-power dispenser per lane.
- [ ] Drive-through bays long enough for a tractor-trailer, so trucks don't have to reverse. ChargeIndia lists drive-through bays as part of the MCS site concept ([ChargeIndia](https://chargeindia.com/blogs/megaw)).
- [ ] Chargers with a documented route to ISO 15118-20. Ask the OEM in writing whether the communication controller can be replaced or upgraded.
- [ ] Liquid-cooled cable support where vehicles need it. The MoP guidelines already allow this as an option ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).
- [ ] No contract clause that guarantees "MCS" until a BIS standard or an MoP power level exists for it.

### Software checklist

This is where most CMS platforms built for car charging will need changes.

**1. Don't hard-code connector types as a closed enum.** OCPP 2.0.1's `ConnectorEnumType` has `cCCS2`, `cG105`, `cType2`, `Pan` and others, but no MCS value. The device-model variable `ConnectorType` is a *string*, which may hold any `ConnectorEnumType` value "plus additionally: cGBT, cChaoJi, OppCharge" ([OCPP 2.0.1 Part 2, §3.22 and §2.13.4](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)). Store what the charger reports as text, then map it to your own canonical list. Our [connector standards guide](https://thetrifusion.in/blog/ev-charger-connector-standards-india-bharat-ac001-ccs2-lev) covers the same problem for Bharat AC001 and LEV connectors.

**2. Plan the OCPI move to 2.3.0 for truck locations.** OCPI 2.3.0 adds an `MCS` connector type, "the MegaWatt Charging System (MCS) connector as developed by CharIN". It also adds a `Parking` object with `vehicle_types` (`RIGID`, `SEMI_TRACTOR`, `TRUCK_WITH_TRAILER`, `BUS`), `max_vehicle_weight`, `max_vehicle_length`, `drive_through`, `dangerous_goods_allowed` and even `refrigeration_outlet` ([OCPI 2.3.0 Locations](https://github.com/ocpi/ocpi/blob/release-2.3.0-bugfixes/mod_locations.asciidoc)). OCPI says Parking objects were added mainly for EU AFIR reporting and are optional elsewhere. Still, they are the only standard way to tell a roaming partner that bay 3 fits a 55-tonne tractor-trailer. OCPI 2.2.1 has neither.

**3. Treat ISO 15118 certificates as a CMS feature, not a charger feature.** MCS charging control runs over ISO 15118-20. Once Plug & Charge is involved, the CSMS has to handle certificate installation and status checks. OCPP 2.0.1 has a functional block for this, "M. ISO 15118 CertificateManagement", including `Get15118EVCertificate` ([OCPP 2.0.1 Part 2](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)). If your CMS is still 1.6J-only, plan this work as part of an OCPP 2.0.1 upgrade. We walk through the Plug & Charge flow in our [EV charging payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).

**4. Make dual-gun sessions bill as one.** Before you buy IS 17017 (Part 30) dual-gun equipment, ask the OEM exactly how a dual-gun session shows up over OCPP: one transaction or two, on which EVSE and connector IDs, and with which meter values. If it shows up as two transactions, your CMS has to merge them into one CDR, one invoice and one fleet charge. If it doesn't, the truck gets billed twice or its energy gets split across two records.

**5. Identify the truck, not just the token.** Freight fleets usually want energy cost per vehicle and per trip. Link each session to a vehicle ID (fleet RFID per truck, or the ISO 15118 contract ID when Plug & Charge arrives) so the fleet report shows kWh per truck per route.

Here is how the data flows at a truck hub:

```
Truck --(CCS2 today: CAN/PLC | MCS later: Ethernet, ISO 15118-20)--> Charger
Charger --(OCPP 1.6J / 2.0.1, ConnectorType as string)--> CSMS
CSMS  --(OCPI 2.2.1 now, 2.3.0 Parking + MCS later)--> roaming hub / eMSP apps
CSMS  --> fleet portal: per-truck kWh, dual-gun merged CDRs, invoices
```

Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI. Heavy-vehicle features such as merged dual-gun CDRs and OCPI 2.3.0 Parking objects are scoped per project, against your charger OEM's OCPP documentation.

## FAQ

### What is the Megawatt Charging System (MCS)?

MCS is a heavy-duty DC charging system with a single conductive plug, rated up to 1,250 V and 3,000 A, that uses Ethernet and ISO 15118-20 to talk to the vehicle ([CharIN](https://www.charin.global/technology/mcs/)). Its theoretical ceiling is 3.75 MW, and early sessions are expected to run in the 1 MW class.

### Is MCS available in India?

Not as of 16 December 2026, as far as we could find. India's 2024 charging guidelines cap their highest power level at 250–500 kW on the CCS2-family IS 17017-2-3 connector. BIS's ETD 51 programme lists no MCS standard or draft ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf); [BIS](https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/)).

### What is the difference between MCS and CCS2?

They use different connectors, different current ratings and different communication. CCS2 in India uses CAN or PLC and covers up to 500 kW under Power Level 4, with dual-gun for higher demand. MCS uses its own connector and vehicle inlet, defined in IEC TS 63379 and rated to 3,000 A, plus automotive Ethernet with ISO 15118-20. A truck with only a CCS2 inlet cannot use an MCS dispenser.

### What charger does an electric truck need in India?

For public heavy-duty stations, the guidelines require at least two chargers of 240 kW or more each ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Match it to the truck. A 282 kWh truck rated at about an hour (20–100%) works out to around 226 kW average on our arithmetic. A 453 kWh truck like the Prima E.55S is sold with CCS2 dual-gun charging.

### What is dual-gun DC charging?

It means two DC connectors feeding one vehicle at the same time to raise power. BIS has published IS 17017 (Part 30):2025 for dual-gun DC EV supply equipment, and Tata markets the Prima E.55S with CCS2 dual-gun charging.

### Should I install MCS chargers at a new truck hub now?

For most Indian sites, no. Build HT capacity, trench space and drive-through bays that can take MCS later, and buy CCS2 or dual-gun hardware with an ISO 15118-20 upgrade path. Until Indian trucks ship with MCS inlets, an MCS dispenser has few vehicles to charge.

### Does my charging software need changes for MCS?

Probably. Store connector types as open strings (OCPP 2.0.1 has no MCS enum value), plan for OCPI 2.3.0's MCS connector type and truck Parking objects, and add ISO 15118 certificate handling through OCPP 2.0.1.

## Planning a truck charging hub or fleet CMS?

We don't sell chargers or do electrical design. We build the software layer: OCPP integration with your chosen OEM, fleet billing that handles dual-gun sessions, OCPI roaming and driver or fleet apps. See our [EV charging app and CMS development service](https://thetrifusion.in/services/ev-charging-app-development). You can message us on WhatsApp or call **+91 63781 33780** with your charger models and fleet size for a written scope and quote.

*TheTriFusion team, Jaipur. Published 16 December 2026.*
