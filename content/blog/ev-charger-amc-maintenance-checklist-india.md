---
title: "EV Charger AMC & Maintenance Checklist for India"
meta_description: "What an EV charger AMC in India should cover: a maintenance schedule, uptime and restore-time maths, OCPP fault-to-task mapping and CEA records."
slug: "ev-charger-amc-maintenance-checklist-india"
date: "2026-12-10"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charger AMC India / EV charging station maintenance checklist (what an annual maintenance contract should include, uptime SLA, preventive maintenance schedule)"
sources:
  - "https://www.thehindubusinessline.com/news/ev-charging-interoperability-push-hits-hurdles-mhi-delays-bharat-e-charge-national-rollout/article71757353.ece"
  - "https://ieefa.org/articles/india-needs-make-ev-charging-more-reliable-affordable-and-accessible-accelerate-shift"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://www.ceimah.in/uploads/cie/gallery/media/283_CEI%20_%20Safety%20Advisory_%20Standard%20Operating%20Procedure%20for%20EV%20Charging%20Stations%20(EVCS)%20across%20Maharashtra_organized.pdf"
  - "https://www.bsesdelhi.com/documents/55701/1198720035/Checklist_of_activities_to_be_performed_by_operator_Rev.pdf"
  - "https://www.ecfr.gov/current/title-23/chapter-I/subchapter-G/part-680/section-680.116"
  - "https://www.transportationenergy.org/wp-content/uploads/2026/03/26TEI_CAP_Report_25Q4_V03.pdf"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py"
  - "https://www.iec.ch/system/files/2020-07/content/media/files/2020_iec_ip_ratings_0.pdf"
---

# EV Charger AMC and Maintenance Checklist for India: What to Put in the Contract

**Short answer:** A useful EV charger AMC in India says three things in writing: how uptime is measured and from what data, how fast a fault must be *restored* (not just "attended"), and which preventive tasks happen when, with records kept as CEA's 2023 safety rules require. [TheTriFusion builds the CMS side](https://thetrifusion.in/services/ev-charging-app-development): fault alerts, work orders and an auditable uptime log.

*By TheTriFusion team · 10 December 2026*

An AMC that is only a page of visit frequencies and a phone number may be enough for a single home charger. It isn't enough for a charge point operator (CPO), a fleet depot or a mall that has put its brand on a public charger. This guide is for the person who has to sign that contract, or write it. If you're building the software that runs the chargers, our [EV charging app and CMS development service](https://thetrifusion.in/services/ev-charging-app-development) covers the monitoring and work-order modules described below.

## Why maintenance has become a business problem in India

Two recent data points explain why "the charger is installed" is no longer the finish line.

- During the first pilot weeks of Unified Bharat e-Charge (UBC), only **9 of 148 transaction attempts** between 3 and 13 September 2026 ended in a completed charging session, a 6.1% completion rate. An operator quoted in the report blamed "non-functional chargers, incompatible connectors, power cuts and difficulties in identifying charging guns" ([The Hindu BusinessLine, 29 Nov 2026](https://www.thehindubusinessline.com/news/ev-charging-interoperability-push-hits-hurdles-mhi-delays-bharat-e-charge-national-rollout/article71757353.ece)). Some of those attempts were users testing the booking flow, so the number is not a clean reliability measure. Still, once every network sits on one shared map, a dead charger is visible to everyone.
- IEEFA's September 2026 briefing counts public charging stations rising from 5,151 in 2022 to 52,718 by July 2026, and recommends "linking public support for chargers to verified uptime and performance" ([IEEFA, 16 Sep 2026](https://ieefa.org/articles/india-needs-make-ev-charging-more-reliable-affordable-and-accessible-accelerate-shift)).

So the contract that keeps chargers working is becoming as important as the charger itself.

## What Indian rules actually require (and what they leave to you)

There is no single "EV charger maintenance regulation" in India. The duties are spread across a few documents, and most of the detail is left to the manufacturer's manual and to your contract.

| Source | What it says about maintenance | What it leaves open |
|---|---|---|
| CEA (Measures relating to Safety and Electric Supply) Regulations, 2023, reg. 32 | Periodic inspection and testing of installations; at or below the notified voltage the owner self-certifies; periodicity is set by the appropriate government but "shall not exceed five years" ([CEA Gazette](https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)) | The interval your state actually directs |
| Same regulations, reg. 127 (Testing of charging station) | The station owner must ensure the tests in the manufacturer's instructions for the RCDs and the charging station are carried out | No interval of its own; the OEM manual sets it ([CEA Gazette, reg. 127](https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)) |
| Same regulations, reg. 128 | Keep design, test-certificate and inspection/assessment records, on paper or electronically, for at least seven years, and show them on inspection | Who "the owner" is when a CPO operates someone else's site |
| Ministry of Power EVCI guidelines, 17 Sep 2024 | Public stations must display real-time information, including the number of available chargers; open protocols such as OCPP and OCPI are recommended ([MoP via BEE](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)) | No uptime percentage is defined |
| Maharashtra CEI safety SOP for EVCS (2022; Outward No. CEI/Tech/28J/2022) | Chargers to be "installed, used, and maintained in accordance with the manufacturer's instructions"; servicing "by a competent licensed electrician"; RCDs of at most 30 mA and at least Type A; an SPD upstream of the RCD; IP rating per IS/IEC 60529 for outdoor or damp locations ([CEI Maharashtra](https://www.ceimah.in/uploads/cie/gallery/media/283_CEI%20_%20Safety%20Advisory_%20Standard%20Operating%20Procedure%20for%20EV%20Charging%20Stations%20(EVCS)%20across%20Maharashtra_organized.pdf)) | Maharashtra-specific, but a good template elsewhere |
| BSES Delhi operator safety checklist | Charger foundation at least 1 ft above ground (higher in low-lying areas), barricading, earthing, fire extinguisher, signage; for basements, "no probability of water logging" ([BSES checklist](https://www.bsesdelhi.com/documents/55701/1198720035/Checklist_of_activities_to_be_performed_by_operator_Rev.pdf)) | A connection-time checklist, not a maintenance schedule |

The practical reading: **your AMC is where the maintenance schedule really lives.** If the contract says "as per OEM", attach the OEM's schedule as an annexure, because that's the document CEA reg. 127 points to.

For uptime, India has no national formula yet. Some state tenders set their own. We walked through one Odisha RFP's 90% monthly target and penalty table in our [OCPP remote-operations guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india). If your contract needs a definition and the tender doesn't give one, the clearest public reference we know is the US federal rule below.

## Uptime and restore time: the maths behind an SLA

The US NEVI rule defines a charging port as "up" when "its hardware and software are both online and available for use, or in use, and the charging port successfully dispenses electricity". It sets an average annual uptime of more than 97% and gives this formula ([23 CFR 680.116(b)](https://www.ecfr.gov/current/title-23/chapter-I/subchapter-G/part-680/section-680.116)):

```text
uptime % = (525,600 − (T_outage − T_excluded)) / 525,600 × 100

525,600     = minutes in a year
T_outage    = outage minutes in the previous 12 months
T_excluded  = outage minutes outside the operator's control:
              utility outages, vehicle-side faults, scheduled
              maintenance, vandalism, natural disasters, and
              hours outside the site's operating hours
```

The exclusions apply only where "the charging station operator can demonstrate that the charging port would otherwise be operational", so each excluded outage needs evidence.

This is not an Indian rule. It's useful because it answers the three questions an AMC usually dodges: what counts as "up" (dispensing power, not just a green LED), the measurement window, and exactly which outages are excluded.

### Worked example: turning a percentage into a restore-time clause

Take one DC port with a 97% annual target. This is illustrative arithmetic, not a recommendation for your site.

1. Allowed non-excluded downtime = 3% of 525,600 = **15,768 minutes, about 263 hours a year.**
2. Assume the port has 8 non-excluded faults a year that need a site visit (use your own fault history; this is an assumption).
3. Average budget per fault = 263 ÷ 8 ≈ **33 hours from fault to restoration.**
4. Split that budget: detection (CMS alert, minutes), remote attempt (reset or reconfiguration, under 1 hour), dispatch and travel, diagnosis, spare part, repair and a test session.

If the nearest spare DC power module is a two-day courier away, that one fault alone (about 48 hours) uses up more than the whole 33-hour budget for the year. That's why the useful clauses are about **restoration time and spares**, not "response within 4 hours". A technician who arrives in 4 hours without the part hasn't helped the uptime number.

At a 90% monthly target, the allowance is 72 hours in a 30-day month. Spread evenly, the 263-hour annual allowance at 97% is only about 22 hours a month, so the monthly 90% target is the looser of the two. Because it resets monthly, though, one long outage can still breach a single month.

### Session success rate: the number drivers feel

Port uptime can look fine while drivers still fail to charge: the port is "Available" but the handshake fails, the RFID reader is dead, or payment authorisation times out. The US Charging Analytics Program reports connection failure rates falling from 8.1% in October 2024 to 4.9% in December 2025 across its DC fast-charging data set ([TEI CAP report, Q4 2025](https://www.transportationenergy.org/wp-content/uploads/2026/03/26TEI_CAP_Report_25Q4_V03.pdf)). That's a different market, but the lesson carries over: **put both port uptime and session success rate in the SLA**, and define a "successful session" (for example, energy delivered above a small threshold after authorisation).

## Turning OCPP fault codes into field tasks

A CMS turns maintenance from calendar-driven into condition-driven. In OCPP 1.6, a charger reports its state in StatusNotification. "Available, Preparing, Charging, SuspendedEVSE, SuspendedEV, Finishing, Reserved" are operative states; "Unavailable" and "Faulted" are inoperative ([OCPP 1.6 enums, mobilityhouse/ocpp](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). The errorCode field uses a fixed list. A practical mapping from the common codes to what a field technician should check:

| OCPP 1.6 errorCode | Likely field cause | Technician task | Spare to carry |
|---|---|---|---|
| GroundFailure | Earth fault, RCD trip, moisture in gun or cable, degraded earth path | RCD trip test, earth continuity check, inspect gun and cable for water ingress | RCD/RCCB of the specified type |
| HighTemperature | Clogged filters, failed fan, blocked vents, direct sun on the cabinet | Clean or replace filters, test fans, thermal scan of terminals | Filter set, fan |
| ConnectorLockFailure | Worn latch, failed lock actuator | Test the lock cycle, replace the actuator or gun | Lock actuator / spare gun |
| EVCommunicationError | Dirty or bent pins, damaged CP/PLC wiring | Inspect and clean pins, test with a known-good vehicle | Gun assembly |
| PowerMeterFailure | Meter fault or comms loss to the meter | Check meter comms, compare meter reading with the CMS | Meter (match the approved model) |
| PowerSwitchFailure | Welded or failed contactor or relay | Contactor test, check coil supply | Contactor |
| ReaderFailure | RFID reader damage or cable | Replace the reader, test card authorisation | RFID module |
| OverVoltage / UnderVoltage | Supply-side issue | Log supply readings, check SPD status, escalate to the DISCOM with evidence (this is often an exclusion) | SPD cartridge |
| WeakSignal | SIM, antenna, poor coverage | Antenna position, SIM check, test the fallback network | SIM, antenna |
| OtherError / InternalError | Vendor-specific | Read vendorErrorCode; follow the OEM fault table | As per OEM |

Two practical points:

- **Map vendor codes before go-live.** Some chargers report OtherError and put the real reason in vendorErrorCode. The AMC should require the OEM to supply its fault-code table so the CMS can route it.
- **Repeat faults are a maintenance signal.** Three GroundFailure events in a week on one connector usually means a physical problem, not bad luck. Have the CMS raise a preventive work order before the port goes fully Faulted.

This table covers the on-site follow-up. For the remote side (spec meanings of each code, remote commands, heartbeat monitoring, diagnostics upload, OTA firmware), see our [OCPP firmware and diagnostics guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india); we don't repeat it here.

## A preventive maintenance schedule to start from

Use this as a starting draft and then correct it against the OEM manual. Where the manual says something different, the manual wins, because that's what CEA reg. 127 refers to.

| When | Where | Tasks | Basis / why |
|---|---|---|---|
| Continuous | Remote (CMS) | Offline and Faulted alerts, failed-session and failed-payment rate per connector, repeat-fault detection | MoP 2024 real-time availability display; SLA evidence |
| Weekly | Site (host staff can do it) | Gun holsters, cable damage, screen readable, bay markings, bollards intact, no non-EV parking, signage | BSES checklist items (barricading, signage, bay marking) |
| Monthly | Site (licensed electrician) | RCD test-button trip, visible earthing connections, emergency stop function, filters cleaned, enclosure seals | CEA reg. 127 (OEM tests); Maharashtra CEI SOP (2022) item 13: servicing by a competent licensed electrician |
| Quarterly | Site | Thermal scan of incomer, terminals and contactors; torque check of power terminals; SPD indicator | Loose terminals and contactor wear typically show up as heat first |
| Pre-monsoon | Site | Drainage around plinth, gland and seal condition, water marks inside cabinets, low-lying bays reviewed | BSES: foundation height and no water logging; IP rating per IS/IEC 60529 |
| Yearly | Site + office | Insulation resistance, earth resistance, meter accuracy check against a reference, firmware review, fire extinguisher service, records audit | CEA regs. 32 and 128; see our [meter accuracy guide](https://thetrifusion.in/blog/ev-charger-energy-meter-billing-accuracy-legal-metrology-india) |

For a DC-specific version of these tasks (daily CSMS checks, gun-pin and IMD checks, filter and fan checks), see the maintenance checklist in our [DC fast charger components guide](https://thetrifusion.in/blog/dc-fast-charger-components-india-60kw-120kw).

On IP ratings: the first digit covers solids and the second covers water. IP54 is dust-protected and protected against splashing water; IP65 is dust-tight and protected against water jets ([IEC IP ratings guide](https://www.iec.ch/system/files/2020-07/content/media/files/2020_iec_ip_ratings_0.pdf)). Neither means the charger survives standing in floodwater, so drainage belongs on the maintenance list, not just the purchase spec. For basement sites, our [fire safety guide](https://thetrifusion.in/blog/ev-charging-station-fire-safety-india-basement-parking) covers the extra layer.

## The AMC clause checklist

Before you sign, check that the contract covers each line below. Each one is a place where disputes tend to start.

**Scope**
- [ ] Comprehensive (parts included) or labour-only, stated per component. On DC chargers, power modules, guns and cooling parts are the high-value items.
- [ ] Which chargers, by serial number and site. New chargers are added by written amendment.
- [ ] Firmware updates: who tests them, who approves them, and who rolls back a bad one.

**Performance**
- [ ] Uptime definition, formula, measurement window (monthly or rolling 12 months) and **data source**: name the CMS whose logs count.
- [ ] Exclusions listed one by one, each needing evidence (DISCOM outage record, police report for vandalism, OEM recall notice).
- [ ] Session success rate as a second KPI, with the definition of "successful".
- [ ] Response time **and** restoration time, separately, by severity (whole site down vs one connector).
- [ ] Remote-first: the vendor attempts remote diagnosis within a fixed time before dispatch.

**Spares and people**
- [ ] Critical-spares list and where it is stocked (your city, the vendor's hub, or abroad).
- [ ] Technicians: licensed electrician for site electrical work; OEM-trained staff for DC power electronics.
- [ ] An escalation matrix with names and phone numbers, reviewed every quarter.

**Records and money**
- [ ] Every visit produces a digital job card: date, charger ID, readings taken, parts replaced, photos, test session result.
- [ ] Records kept at least seven years and handed over when the contract ends (CEA reg. 128).
- [ ] Service credits or penalties tied to the same uptime number, with a cap both sides accept.
- [ ] Exit clause: data export, OCPP configuration and admin credentials returned to the owner.

## How the data should flow

The contract only works if both sides look at the same numbers. A simple flow for a CMS maintenance module:

```text
Charger (OCPP StatusNotification / Heartbeat / MeterValues)
        │
        ▼
CMS event store ──► Uptime ledger (per connector, per minute,
        │            with exclusion flag + evidence link)
        ▼
Rules engine: Faulted > N min? repeat fault? session failures?
        │
        ├──► Remote action (reset, unlock, config change) ──► resolved? ──► close
        │
        ▼
Work order to AMC vendor (charger ID, fault history, suggested spare)
        │
        ▼
Technician job card (readings, photos, parts, test session)
        │
        ▼
Monthly SLA report: uptime, session success, restore times, credits
        │
        ▼
7-year record archive (CEA reg. 128)
```

The point of the ledger is that uptime is calculated from events, not typed into a spreadsheet at month end. Our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india) explains why after a connectivity gap you should compute availability from connection events and heartbeats rather than from the last status alone.

Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI.

## Who owns maintenance in common Indian setups

| Setup | Charger owner | Typical operator | Who should hold the AMC | Watch out for |
|---|---|---|---|---|
| CPO-owned public station on leased land | CPO | CPO | CPO with the OEM or a service partner | The landowner's duties (access, power, drainage) written into the lease |
| Franchise (FOFO style) | Franchisee | Franchisee, on the brand's CMS | Franchisee, but the uptime data sits on the brand's CMS | Get read access to your own uptime ledger |
| Housing society shared charger | Society | Society or a vendor | Society, with the vendor | The secretary changes; the seven-year records must not |
| Fleet depot | Fleet operator | Fleet operator | Fleet operator with the OEM | Restore time must fit vehicle shift patterns |

## FAQ

### What is included in an EV charger AMC in India?
It varies by vendor. A complete AMC states the chargers covered, preventive visits with a task list, whether parts are included, response and restoration times, the uptime definition and its data source, and the records you receive after each visit. If parts aren't named, assume they are excluded.

### How often should an EV charger be serviced?
The legal answer in India is "as the manufacturer's instructions say" for RCD and station tests (CEA reg. 127), within a periodic-inspection cycle that can't exceed five years (CEA reg. 32). A sensible pattern is continuous remote monitoring, monthly site checks and a yearly detailed test. Check the OEM manual for your model.

### What uptime should an EV charging station have in India?
There is no national figure in the Ministry of Power's 2024 guidelines. Some state tenders set their own, such as 90% monthly in one Odisha RFP. The US federal standard is more than 97% annual uptime per port. Pick a target, then make sure the contract defines how it is measured.

### Is AMC or CAMC better for DC fast chargers?
DC chargers contain high-value parts such as power modules and cooling components, so a contract that includes parts (often called comprehensive, or CAMC) moves that risk to the vendor. For simple AC chargers, a labour-only AMC plus a small spares stock is often enough. Compare by asking each vendor for the restoration time they'll commit to in writing.

### Can a CMS prove uptime for an SLA dispute?
Yes, if it keeps per-connector status events, heartbeats and session records with timestamps, and if the contract names that CMS as the data source. A monthly total typed into a report is much weaker evidence than an event log.

### Which records must an EV charging station keep?
Under CEA reg. 128: records of design, construction and labelling, test certificates, and the results of every inspection, test and periodic assessment, with any issues found and actions required. Keep them for at least seven years, on paper or electronically.

### Who should maintain a charger in a housing society?
The society usually owns a shared charger, so it should sign the AMC. Store the job cards and test records in a shared drive or the CMS, not with one committee member, so they survive committee changes.

## Need maintenance built into your charging platform?

If you run chargers, or plan to, and want fault alerts, work orders and an uptime ledger that stands up in an SLA review, talk to us. WhatsApp or call **+91 63781 33780**, or request a quote on our [EV charging app development](https://thetrifusion.in/services/ev-charging-app-development) page. We'll tell you plainly what your current CMS already handles and what it doesn't.
