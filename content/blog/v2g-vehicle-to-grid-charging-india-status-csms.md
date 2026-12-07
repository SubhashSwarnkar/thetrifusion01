---
title: "V2G in India: Vehicle-to-Grid Charging Status 2026"
meta_description: "What V2G, V2H and V2L mean in India, what MoP, CEA and Kerala's KSERC have actually published, and what chargers and CSMS software need for export."
slug: "v2g-vehicle-to-grid-charging-india-status-csms"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
target_query: "V2G India / vehicle to grid charging India"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://cea.nic.in/whats-new/all-updates?lang=en"
  - "https://cea.nic.in/whats-new/file?path=/home/cea_website/reports/general/en/V2G_Report-1.pdf&mode=download"
  - "https://dev.erckerala.org/api/storage/final-regulations/BDm5OZBLIuAbHoyTX0xoploDz82DbFy1O6klxxfS.pdf"
  - "https://www.erckerala.org/regulationspage"
  - "https://www.thehindu.com/news/national/kerala/provisions-for-vehicle-to-grid-integration-included-in-keralas-new-renewable-energy-regulations/article70258945.ece"
  - "https://spb.kerala.gov.in/economic-review/ER2025/112.php?pid=112"
  - "https://acr.iitbombay.org/news/iit-bombay-and-kseb-collaborate-on-vehicle-to-grid-pilot/"
  - "https://www.ese.iitb.ac.in/~gil/reports/Recommendations%20for%20V2G%20Development%20in%20India;%20Report.pdf"
  - "https://www.iso.org/standard/77845.html"
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
  - "https://www.chademo.com/technology/v2g"
  - "https://www.chademo.com/wp2016/wp-content/uploads/2019/06/2019-05-20_CHAdeMO_V2X.pdf"
  - "https://github.com/chargex-consortium/ev-charge-seq-state/blob/main/diagrams/sequence/iso15118_20_ac_bpt-ocpp21_dynamic/README.md"
  - "https://www.hyundai.com/in/en/find-a-car/ioniq-5/convenience"
---

# V2G in India: What Vehicle-to-Grid Charging Really Needs in 2026

**Short answer:** Vehicle-to-grid (V2G) in India is permitted in policy but still at the pilot stage. The Ministry of Power lets DISCOMs enable it, and Kerala's regulator has written V2G rules that wait on a pilot. Real V2G needs a bidirectional charger, ISO 15118-20 or CHAdeMO, OCPP 2.1 and export metering. TheTriFusion builds EV charging management (CSMS) software that can be designed for V2G; we have not deployed a live V2G site.

Most "V2G India" results are global explainers or forecasts. This page covers what Indian authorities have actually published, what the hardware and protocols need, and what a CPO or fleet can build now. The software layer is what we offer through our [EV charging management software and apps](https://thetrifusion.in/services/ev-charging-app-development) service. To be clear, we have not deployed a live V2G site, and as of December 2026 we found no commercial V2G programme in India open to the public.

## Where India stands, in date order

Here is what we could verify from primary documents.

| Date | What happened | Status |
|---|---|---|
| 28 Mar 2023 | Ministry of Power office memo asked the Central Electricity Authority to frame guidelines for "reverse charging of grid from batteries of electric vehicles" ([CEA V2G report, executive summary](https://cea.nic.in/whats-new/file?path=/home/cea_website/reports/general/en/V2G_Report-1.pdf&mode=download)) | Request to CEA |
| 17 Jul 2023 | After a CEA committee was set up (11 Apr 2023) and first met (10 May 2023), its sub-committee met with IIT Bombay, IIT Delhi, IIT Roorkee, BSES Rajdhani Power, and EVSE and EV makers to prepare a report on EV use for V2G services ([same report](https://cea.nic.in/whats-new/file?path=/home/cea_website/reports/general/en/V2G_Report-1.pdf&mode=download)) | Report, not a regulation |
| 17 Sep 2024 | MoP *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* added clause 18, "Implementation of Vehicle to Grid" ([MoP guidelines PDF via BEE](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)) | National guideline, enabling |
| May–Jul 2025 | ANERT and the India Smart Grid Forum started a pilot in May 2025 at ANERT's Thiruvananthapuram headquarters, inaugurated in July 2025, with one electric car converted to work in V2G mode ([Kerala Economic Review 2025](https://spb.kerala.gov.in/economic-review/ER2025/112.php?pid=112)) | Single-vehicle demo |
| 11 Jul 2025 | KSEB and IIT Bombay signed an MoU for a two-phase V2G pilot: a feasibility study first, then deployment on the distribution network ([Kerala Economic Review 2025](https://spb.kerala.gov.in/economic-review/ER2025/112.php?pid=112); [IIT Bombay](https://acr.iitbombay.org/news/iit-bombay-and-kseb-collaborate-on-vehicle-to-grid-pilot/)) | Utility pilot under way |
| 5–6 Nov 2025 | Kerala SERC notified its Renewable Energy and Related Matters Regulations, 2025 (notification dated 5 Nov, Kerala Gazette Extraordinary of 6 Nov), with Regulation 23 on V2G ([Kerala Gazette PDF](https://dev.erckerala.org/api/storage/final-regulations/BDm5OZBLIuAbHoyTX0xoploDz82DbFy1O6klxxfS.pdf); also listed on [KSERC's regulations page](https://www.erckerala.org/regulationspage); [The Hindu](https://www.thehindu.com/news/national/kerala/provisions-for-vehicle-to-grid-integration-included-in-keralas-new-renewable-energy-regulations/article70258945.ece)) | State V2G rules; start only after a pilot |
| 2026 | IIT Bombay's Grid Integration Lab published *Recommendations for V2G Development in India* ([report PDF](https://www.ese.iitb.ac.in/~gil/reports/Recommendations%20for%20V2G%20Development%20in%20India;%20Report.pdf)) | Research recommendations |
| 1 Sep 2026 | CEA's "What's New" page lists the *Report on Reverse Charging of Grid from Batteries of Electric Vehicles* with the date 01-09-2026 ([CEA updates](https://cea.nic.in/whats-new/all-updates?lang=en)). That is the listing date, not necessarily when the report was written: the PDF carries a 2023 CEA file number, and its file metadata shows it was created in November 2023 | Report listed by CEA; not a regulation |

### What the MoP 2024 guidelines actually say

Clause 18 is short, and it enables V2G rather than mandating it ([MoP 2024 guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

- V2G "may be enabled as per the requirements of respective Distribution Licensee."
- The V2G tariff "will be as determined by the appropriate Electricity Regulatory Commission."
- Public CPOs "may" add storage and "facilitate bi-directional flow of electricity between grid and electric vehicles."
- Vehicle and EVSE makers "may explore" V2G while "protecting the vehicle batteries against overcharging and discharging."

The same document defines smart charging as including "bi-directional vehicle to grid integration" and names OpenADR and the Beckn-based Unified Energy Interface as demand-response and interoperability building blocks.

### Kerala's Regulation 23: the most concrete text in India

Kerala is the one state where we found V2G written into notified regulations (we did not audit every SERC). Regulation 23 of the [KSERC RE Regulations, 2025](https://dev.erckerala.org/api/storage/final-regulations/BDm5OZBLIuAbHoyTX0xoploDz82DbFy1O6klxxfS.pdf) (gazette copy; also listed on [KSERC's regulations page](https://www.erckerala.org/regulationspage)):

- gives any EV owner "the right to export stored electricity" through authorised V2G-enabled chargers;
- lets EV owners, charging station operators, DISCOMs and others participate;
- requires smart metering "to measure bidirectional energy flow and ensure accurate settlement", plus compliance with CEA connectivity standards, the MoP charging guidelines, the Indian Electricity Grid Code 2023 and Kerala's own codes;
- sets ₹10 per kWh as an initial tariff for V2G export during peak hours (the regulations define peak hours as 18:00 to 23:30), which the Commission can specify afresh in later tariff orders;
- allows EVs to take part in frequency regulation, voltage support and peak shaving.

The catch is in a proviso to Regulation 1.3: V2G, along with virtual power plants and peer-to-peer trading, "shall commence only after a pilot study" by the distribution licensee and a detailed procedure notified after stakeholder consultation. So the rules are written, but the switch hasn't been turned on. Our reading is that the KSEB–IIT Bombay pilot is the route to that procedure. That procedure will define settlement and metering.

### What is still missing

IIT Bombay's 2026 report is blunt about the gaps. It says regulatory frameworks "do not yet adequately recognize EVs and EVSEs as grid-interactive resources." It calls for CEA to define interconnection, protection, reverse-power-flow and power-quality requirements, and for CERC and the SERCs to set rules for aggregation, metering, settlement and time-differentiated export tariffs ([IIT Bombay GIL report](https://www.ese.iitb.ac.in/~gil/reports/Recommendations%20for%20V2G%20Development%20in%20India;%20Report.pdf)). It also notes that most commercially available EVs in the Indian market are not equipped for V2G and that bidirectional DC chargers compatible with CHAdeMO or ISO 15118-20 "are still rare."

## V2L, V2H, V2G: three different things

The three terms differ in one way that matters most: who has to give permission.

| | V2L (vehicle-to-load) | V2H / V2B (vehicle-to-home or building) | V2G (vehicle-to-grid) |
|---|---|---|---|
| Where the energy goes | A device plugged into the car or an adapter | Your own wiring, behind the meter | Back through the meter into the DISCOM network |
| Grid sync needed | No, the car makes its own island supply | Yes if grid-tied, or islanded during an outage | Yes, always |
| DISCOM involvement | None | Depends on whether energy can leak to the grid; anti-islanding matters | Required: connection approval, export metering, tariff |
| Charger needed | None (car's own socket/adapter) | Bidirectional charger + home energy controller | Bidirectional charger, ISO 15118-20 or CHAdeMO, OCPP 2.1-class backend |
| Available in India today | Yes, on some models; for example, Hyundai's Indian Ioniq 5 page lists V2L up to 3.6 kW ([Hyundai India](https://www.hyundai.com/in/en/find-a-car/ioniq-5/convenience)) | Demo and niche installs | Pilots only (see timeline) |
| Money flow | None | Saves on your own bill | Export tariff or grid-service payment, set by regulator |

CHAdeMO describes the same ladder, V2L, V2H, V2B and V2G, and notes that V2G is "typically via an aggregator" ([CHAdeMO V2G/VGI](https://www.chademo.com/technology/v2g)). That aggregator role is exactly what Indian regulation hasn't defined yet.

## The technical stack, layer by layer

### Power electronics: where the inverter sits

In **DC bidirectional** systems, the charger contains the inverter that turns battery DC into grid AC. In **AC bidirectional** systems, the car's own on-board charger must be bidirectional and the wall box mostly switches and communicates. CHAdeMO's 2019 V2X briefing summarised the trade-off: AC V2X means a simpler, cheaper charger but a more expensive EV, and it is "more difficult to meet all grid requirements" (our gloss: each car's on-board charger effectively becomes the grid-tied inverter) ([CHAdeMO V2X presentation](https://www.chademo.com/wp2016/wp-content/uploads/2019/06/2019-05-20_CHAdeMO_V2X.pdf)). Our inference, not a published rule: DISCOMs will likely find DC bidirectional chargers at depots, with type-tested inverters, the easier first step.

### Car–charger protocol: ISO 15118-20 or CHAdeMO

- **ISO 15118-20:2022** "defines the communication messages and sequence requirements for bidirectional power transfer" between the vehicle and the charger. ISO lists a 2026 amendment covering an AC DER service, MCS and an improved security concept ([ISO 15118-20](https://www.iso.org/standard/77845.html)). This is the path for CCS2 vehicles. ISO 15118-2, the older part many CCS2 chargers implement, does not cover bidirectional transfer.
- **CHAdeMO** has had a V2X extension since 2014 and says it is "the only charging protocol in the world with the bidirectional charging (V2G) functionality enabled, with mass-market production and the certification system in place" ([CHAdeMO](https://www.chademo.com/technology/v2g)). That is CHAdeMO's own claim; it also says over 10,000 bidirectional units are installed "in Japan and the world."

In practice, a CCS2 car in India can only do V2G if its firmware supports ISO 15118-20 bidirectional power transfer (BPT) and the manufacturer allows it. Both conditions are rare today.

### Charger–backend protocol: OCPP 2.1

OCPP 1.6 has no standard messages for discharging. OCPP 2.0.1 added ISO 15118 support, but bidirectional control arrived in **OCPP 2.1 (released 2025)**: the Open Charge Alliance lists "Support for ISO 15118-20 with bidirectional power transfer," a "New Functional Block on Bidirectional Charging" (V2X) and a "New Functional Block on DER Control" ([OCA](https://openchargealliance.org/protocols/open-charge-point-protocol/)). OCA also says application logic written for 2.0.1 stays compatible with 2.1. That is why a 1.6J fleet should move to 2.0.1 first; we covered that path in our [OCPP 1.6J to 2.0.1 migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india).

The ChargeX consortium's public sequence diagram for an ISO 15118-20 AC BPT session over OCPP 2.1 (written for a home V2H case) shows what changes on the wire. These details come from that community diagram, not from the official OCPP 2.1 specification, which we have not reviewed for this article; check field names against the OCA spec before you build ([ChargeX sequence diagram](https://github.com/chargex-consortium/ev-charge-seq-state/blob/main/diagrams/sequence/iso15118_20_ac_bpt-ocpp21_dynamic/README.md)):

- the CSMS must explicitly allow a bidirectional energy-transfer mode (for example `AC_BPT`) in the authorisation response, and omitting it means charging only;
- the vehicle reports its charge **and discharge** limits, and with them its energy needs, to the CSMS;
- charging profiles carry an `operationMode`; in `CentralSetpoint` mode, a positive setpoint means charge and a negative setpoint means discharge;
- at session end, the charger sends a `NotifySettlementRequest`, where a negative amount means the EV owner earned a net credit for exported energy.

## A V2G dispatch, step by step

Here is how one discharge event would flow once a DISCOM procedure exists. The roles are generic, because India hasn't yet defined who the aggregator is.

```
1. Driver plugs in at depot. Sets departure 06:00 and a minimum
   state of charge it must not go below (e.g. enough for the first shift).
2. Car and charger negotiate ISO 15118-20 with BPT. Charger reports to
   CSMS: bidirectional capable, max charge kW, max discharge kW.
3. CSMS authorises the session and allows the bidirectional mode
   only if this vehicle, charger, contract and site are enrolled.
4. DISCOM or aggregator sends a peak event: "export X kW, 19:00-21:00".
5. CSMS splits X across enrolled vehicles using SoC floor, departure
   time, warranty limits and site import/export limits.
6. CSMS sends negative setpoints to chosen chargers. Chargers confirm.
7. Export meter at the connection point records kWh out, by time block.
8. At 21:00 CSMS returns chargers to charging-only and plans
   overnight recharge in cheaper ToD hours.
9. Next day: CSMS reconciles charger meter readings against the
   DISCOM export meter, computes payout per vehicle owner or fleet,
   and logs per-battery discharge throughput for warranty records.
```

In our reading, steps 4, 7 and 9 have no notified procedure in Indian rules yet; Kerala names bidirectional metering and settlement but leaves the procedure to come ([KSERC Reg. 23](https://dev.erckerala.org/api/storage/final-regulations/BDm5OZBLIuAbHoyTX0xoploDz82DbFy1O6klxxfS.pdf)).

## What the CSMS has to do that it doesn't today

V2G turns a one-way kWh billing backend into a small energy-dispatch system. The new modules:

**1. Capability registry.** Per charger: does the firmware support OCPP 2.1 V2X and ISO 15118-20 BPT, and what are the discharge limits? Per vehicle: is it BPT-capable and has the owner opted in?

**2. Flexibility forecasting.** Available export is not "battery size × vehicles". It is the energy above each vehicle's floor, available only while parked, minus what's needed to reach the departure target. The CSMS needs dwell-time and departure data.

**3. Site limits in both directions.** Load management already caps import ([our OCPP load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india)). V2G adds an export cap, which may be lower, plus whatever the DISCOM sets in the connection approval.

**4. Import/export metering and reconciliation.** You need two meter streams: charger-level readings per session, and the utility's bidirectional meter at the connection. They will not match exactly because of losses and site loads, so the CSMS needs a documented apportioning rule before any money moves.

**5. Settlement.** Who gets paid, the fleet owner, the driver or the CPO, and at what rate (₹10/kWh peak in Kerala's initial provision, otherwise whatever the SERC orders)? The ChargeX diagram (a community example, not the official spec) shows OCPP 2.1 tariff messages that support bidirectional pricing, where import and export carry different prices ([ChargeX](https://github.com/chargex-consortium/ev-charge-seq-state/blob/main/diagrams/sequence/iso15118_20_ac_bpt-ocpp21_dynamic/README.md)). Your billing ledger needs signed energy and separate tax handling for export income. We found no official GST ruling on V2G export income, so confirm the GST treatment with your CA before you bill or pay out.

**6. Battery-warranty guardrails.** IIT Bombay notes that OEM battery warranties "rarely include V2G use" and calls for OEM-backed warranties that explicitly cover V2G, plus SoC and cycle logging to separate V2G-induced degradation from regular driving wear ([IIT Bombay report](https://www.ese.iitb.ac.in/~gil/reports/Recommendations%20for%20V2G%20Development%20in%20India;%20Report.pdf)). Until OEMs publish V2G terms, the CSMS should enforce per-vehicle caps you agree with the OEM or fleet owner: maximum discharge kWh per day, minimum SoC, temperature limits, and an audit log of discharge throughput per battery.

**7. Grid-signal interface.** MoP's guidelines point to OpenADR and the Unified Energy Interface ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Build event intake as a swappable adapter.

**8. Security.** A charger that can be told to export becomes a grid-facing control point. Certificate-based security profiles and a signed audit trail of setpoint commands become baseline requirements.

## Unidirectional vs bidirectional: what changes for a CPO

| Area | Today's unidirectional site | V2G-ready site |
|---|---|---|
| Charger firmware | OCPP 1.6J or 2.0.1 | OCPP 2.1 with V2X and DER blocks, ISO 15118-20 BPT |
| Vehicle requirement | Any compatible car | BPT-capable car with OEM permission |
| Metering | Import kWh per session | Import and export per session, plus a bidirectional utility meter |
| Grid approval | Load sanction | Load sanction plus export/interconnection approval and protection settings |
| CSMS logic | Price × kWh, import cap | Setpoints, SoC floors, export cap, event dispatch, signed settlement |
| Revenue | Charging tariff | Charging tariff plus export/grid-service income where a regulator allows it |
| Main risk | Uptime, payments | Battery warranty, settlement disputes, cyber |

## Where to start, by site type

Fleet depots (e-buses, cabs, cargo) are the likeliest first V2G sites: dwell times are predictable, one owner controls every vehicle, and there is one grid connection. Public CPOs should not pitch V2G to customers yet. They should, however, require OCPP 2.0.1 with a written 2.1 roadmap in every new DC charger order. Kerala sites should track the KSEB pilot and the KSERC procedure. Everywhere else, solar plus smart charging is what the rules already allow today.

## V2G readiness checklist for a CPO or fleet

- [ ] Charger firmware: OCPP 2.0.1 today; vendor committed to OCPP 2.1 V2X/DER in writing
- [ ] Charger SECC supports ISO 15118-20 (not just -2) with BPT, DC or AC
- [ ] Vehicle list: which models have BPT firmware, and does the OEM permit discharge?
- [ ] OEM battery-warranty position on V2G, in writing
- [ ] Site single-line diagram with protection and anti-islanding reviewed by an electrical consultant
- [ ] DISCOM conversation: is there a pilot, an interconnection process, or an export tariff?
- [ ] Bidirectional utility meter, plus charger meters that log import and export separately
- [ ] CSMS stores signed energy values and per-direction meter values, and reconciles against the utility meter
- [ ] Driver/fleet consent flow with SoC floor and departure time
- [ ] Settlement rules: who is paid, at what rate, and with what tax treatment (confirm with your CA)
- [ ] Security: certificate-based OCPP security profile, signed command audit log
- [ ] Rollback: CSMS can force all chargers to charging-only in one action

## How TheTriFusion helps

We are a Jaipur software team. We build charging backends, driver apps and integrations: OCPP 1.6J/2.0.1 CSMS, OCPI roaming, load management and billing. One example is [PlugOne](https://plugone.in), a live client site in our portfolio: EV charging management software with OCPP + OCPI, a live charger map, and iOS, Android and web apps. It is not a V2G deployment. For V2G, what we offer is the software build: making your CSMS data model, metering and dispatch V2G-ready, so a pilot or a future DISCOM programme doesn't force a rewrite. Hardware certification and grid approvals stay with your charger OEM and electrical consultant. For integration with ERP, billing or fleet systems, see our [custom software development](https://thetrifusion.in/services/software-development) service.

If you're planning a depot or upgrading a CSMS and want to make it V2G-ready, WhatsApp or call **+91 63781 33780**, or request a quote from the [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

## FAQ

### Is V2G allowed in India?

Yes in principle. The MoP 2024 guidelines say V2G "may be enabled as per the requirements of respective Distribution Licensee," with tariffs set by the electricity regulator ([MoP](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). In practice you need your DISCOM's approval, and Kerala is the only state where we found notified V2G regulations (we did not check every state regulator). Even those wait on a pilot.

### Can I sell electricity from my EV to the grid in Kerala today?

Not yet. KSERC Regulation 23 gives EV owners the right to export and sets an initial peak export tariff of ₹10/kWh. But a proviso to Regulation 1.3 says V2G starts only after the DISCOM's pilot study and a notified detailed procedure ([KSERC gazette PDF](https://dev.erckerala.org/api/storage/final-regulations/BDm5OZBLIuAbHoyTX0xoploDz82DbFy1O6klxxfS.pdf)).

### What is the difference between V2G, V2H and V2L?

V2L powers devices directly from the car. V2H or V2B powers your own home or building behind the meter. V2G sends energy through the meter into the utility grid, which needs DISCOM approval, export metering and a tariff.

### Which Indian EVs support V2G?

We could not verify any car sold in India with V2G officially enabled for grid export. Some models offer V2L; Hyundai's Indian Ioniq 5 page, for example, lists up to 3.6 kW ([Hyundai](https://www.hyundai.com/in/en/find-a-car/ioniq-5/convenience)). IIT Bombay's 2026 report says most commercially available EVs in the Indian market aren't equipped for V2G.

### Does OCPP 1.6 support V2G?

Not as a standard feature. Bidirectional charging and DER control were added in OCPP 2.1, released in 2025, together with ISO 15118-20 bidirectional power transfer support ([OCA](https://openchargealliance.org/protocols/open-charge-point-protocol/)).

### Does V2G damage the EV battery?

Extra cycling adds wear; how much depends on dispatch. The bigger practical issue in India is warranty: IIT Bombay notes OEM warranties rarely cover V2G use ([report](https://www.ese.iitb.ac.in/~gil/reports/Recommendations%20for%20V2G%20Development%20in%20India;%20Report.pdf)). Get OEM terms before you discharge any vehicle.

### Is CCS2 or CHAdeMO better for V2G?

CHAdeMO has the longer production V2G record; it describes itself as the only protocol with mass-market bidirectional production and certification in place, and has run V2G demo projects since 2012 ([CHAdeMO](https://www.chademo.com/technology/v2g)). CCS2, the common DC standard on new cars in India, supports V2G through ISO 15118-20, but only where both the car and the charger implement bidirectional power transfer.
