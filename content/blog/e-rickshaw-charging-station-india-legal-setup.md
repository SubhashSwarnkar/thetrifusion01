---
title: "E-Rickshaw Charging Station in India: Legal Setup Guide"
meta_description: "Run a legal e-rickshaw charging point in India: DISCOM EV connection, CEA wiring rules, lead-acid vs lithium bays, 2027 battery rule, per-kWh billing."
slug: "e-rickshaw-charging-station-india-legal-setup"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
target_query: "e rickshaw charging station India / e-rickshaw charging station business"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf"
  - "https://gazettetracker.com/g/CG-DL-E-13112025-267609"
  - "https://gazettetracker.com/g/CG-DL-E-29072025-265052"
  - "https://icat.in/wp-content/uploads/2026/02/E-cart-E-rickshaw.pdf"
  - "https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU452_HioZNr.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://www.bsesdelhi.com/documents/73527/75029/EV_Connection_FAQ.pdf"
  - "https://www.hindustantimes.com/cities/noida-news/illegal-e-rickshaw-station-found-stealing-power-in-gr-noida-fir-filed-101796237486642.html"
  - "https://timesofindia.indiatimes.com/city/noida/fir-against-e-rick-charging-station-owner-for-drawing-triple-permitted-load/articleshow/136389152.cms"
  - "https://www.hindustantimes.com/cities/delhi-news/vishwas-nagar-death-toll-in-illegal-e-rickshaw-charging-fire-rises-to-five-101796232744959.html"
  - "https://www.hindustantimes.com/cities/chandigarh-news/chandigarh-power-firm-detects-power-theft-20-e-rickshaws-found-being-charged-illegally-in-manimajra-101792095017485-amp.html"
  - "https://www.amarujala.com/delhi-ncr/ghaziabad/illegal-charging-points-were-operating-using-unauthorized-hook-ups-cases-of-electricity-theft-registered-against-two-individuals-ghaziabad-news-c-139-1-mdr1001-110108-2026-07-08"
  - "https://timesofindia.indiatimes.com/city/delhi/owner-knew-fire-could-break-out-fir-details-safety-violations-in-vishwas-nagar-building/articleshow/136343218.cms"
  - "https://www.patrika.com/jaipur-news/ramganj-raid-on-illegal-e-rickshaw-charging-station-fine-2-41-lakh-8622055"
  - "https://www.etvbharat.com/hi/state/efforts-to-zone-wise-allocate-e-rickshaws-in-jaipur-have-begun-but-registration-numbers-remain-low-rjs26080502718"
  - "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.441"
---

# E-Rickshaw Charging Station in India: How to Run One Legally, Safely and With Proper Billing

**Short answer:** A legal e-rickshaw charging point in India needs no special licence. It does need a DISCOM connection in the EV charging category, with its own meter and a sanctioned load that covers every bay. Wiring should follow CEA's 2023 EV safety rules, and customers should pay per metered kWh. TheTriFusion builds the software for metering, booking and UPI billing.

*By TheTriFusion team, Jaipur · 7 December 2026*

Most e-rickshaws in Indian cities still charge on off-board chargers plugged into a shared switchboard, with the owner collecting a flat nightly fee. This guide, from the team behind our [EV charging management software](https://thetrifusion.in/services/ev-charging-app-development), is for people who run those points, or want one that a DISCOM inspector, a fire officer and a bank would accept. It covers the electricity rules, the wiring rules, how lead-acid and lithium packs change the bay, and the minimum software a small operator needs.

This is an engineering reading of the documents, not legal advice. Your DISCOM and state Electrical Inspector have the final word.

## Why this matters now

Enforcement in 2026, and earlier in Jaipur, makes the risk concrete:

- **East Delhi, 29 November:** a fire at an unauthorised e-rickshaw charging setup in a residential building killed four people who were sleeping in a loft above the parking; a fifth victim died later ([HT](https://www.hindustantimes.com/cities/delhi-news/vishwas-nagar-death-toll-in-illegal-e-rickshaw-charging-fire-rises-to-five-101796232744959.html)). The FIR, as reported by the Times of India, says seven e-rickshaws were wired to "a temporary electrical switchboard", with no firefighting equipment, poor ventilation and no second exit ([TOI](https://timesofindia.indiatimes.com/city/delhi/owner-knew-fire-could-break-out-fir-details-safety-violations-in-vishwas-nagar-building/articleshow/136343218.cms)).
- **Greater Noida, early December:** Noida Power Company found 18 e-rickshaws charging on premises with a 17 kW sanction, drawing about 56 kW through a cable that bypassed the meter. An FIR followed; a discom official said such theft can attract imprisonment of up to three years under the Electricity Act, 2003 ([HT](https://www.hindustantimes.com/cities/noida-news/illegal-e-rickshaw-station-found-stealing-power-in-gr-noida-fir-filed-101796237486642.html)). The site held an LT commercial EV charging connection, and officials said 17 kW allows at most five e-rickshaws at a time ([TOI](https://timesofindia.indiatimes.com/city/noida/fir-against-e-rick-charging-station-owner-for-drawing-triple-permitted-load/articleshow/136389152.cms)).
- **Chandigarh, October:** 20 e-rickshaws drew about 30 kW through a direct tap on the mains, although the consumer had a registered connection. The distributor is now comparing e-rickshaw station consumption with sanctioned loads ([HT](https://www.hindustantimes.com/cities/chandigarh-news/chandigarh-power-firm-detects-power-theft-20-e-rickshaws-found-being-charged-illegally-in-manimajra-101792095017485-amp.html)).
- **Ghaziabad (Muradnagar), July:** vigilance shut hook-up ("katiya") points that charged e-rickshaws and scooters for a fixed fee, and registered theft cases against two people ([Amar Ujala](https://www.amarujala.com/delhi-ncr/ghaziabad/illegal-charging-points-were-operating-using-unauthorized-hook-ups-cases-of-electricity-theft-registered-against-two-individuals-ghaziabad-news-c-139-1-mdr1001-110108-2026-07-08)).
- **Jaipur, December 2023:** Jaipur Discom vigilance raided a Ramganj house charging e-rickshaws off an LT panel box, seized ten e-rickshaws and imposed a ₹2.41 lakh penalty ([Patrika](https://www.patrika.com/jaipur-news/ramganj-raid-on-illegal-e-rickshaw-charging-station-fine-2-41-lakh-8622055)).

Both the Noida and Chandigarh sites *had* a connection. The offence was excess load or bypassing the meter. Having a connection is not the same as running a legal charging point.

## Informal vs legal charging point

| | Informal "switchboard" point | Legal charging point |
|---|---|---|
| Connection | Hook-up, meter bypass, or a meter used beyond its sanctioned load | EV-category connection with separate metering, load sanctioned for all bays ([MoP 2024, cl. 9(3)](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)) |
| Tariff | None (theft) or wrong category | DISCOM EV tariff; MoP says it should not exceed the average cost of supply till 31 March 2028 (cl. 9) |
| Wiring | Shared board, extension leads | Dedicated protected sub-circuit per charging point; no extension sets, adaptors or portable socket outlets ([CEA 2023, regs 124–125](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)) |
| Earth fault | Often fuse or MCB only | RCD tests, earth continuity monitoring (CEA regs 125, 127) |
| Price | Flat nightly fee or monthly "subscription" | Displayed per-unit rate: electricity + service charge (+ land) + GST ([MoP 2024, cl. 8, 10](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)) |
| Records | Notebook, cash | kWh session log, UPI receipts, test records kept 7 years (CEA reg. 128) |

This informal model is well documented. The 2023 NITI Aayog–IIT Bombay report on EV charging infrastructure, citing BSES research, described makeshift Delhi hubs of up to 60 vehicles charging ₹2,500–3,000 a month or ₹100–200 per charge. It found fuses or MCBs in place of the ELCB BSES recommends, untrained electricians, poor wiring, over-used lead-acid batteries and no feeder overload control ([NITI Aayog/IIT Bombay 2023, pp. 164–165](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)).

## What the bay sees: lead-acid vs lithium

An e-rickshaw "charger" is usually an off-board box converting 230 V AC to the pack's DC voltage, usually 48 V, plugged into an ordinary socket. To the site, each bay is an AC load. Table 5.3 of the same 2023 NITI Aayog–IIT Bombay report lists e-3W models and their charging data. These are the report's figures for models on sale then, not our tests, so check current specs with your vehicle makers. Kinetic Green's DX takes 8–10 hours on lead-acid and 2–3 hours on lithium at 48 V, from a standard 15 A socket. A Bahubali VRLA model takes 7–10 hours at 48 V / 15 A. Piaggio's Ape E-Xtra has an 8 kWh lithium pack, a 3 kW off-board charger and a 3.75-hour charge. In the report's user survey, lead-acid users said they charged only overnight, while fleet drivers charged at least once a day, typically at lunch ([NITI Aayog/IIT Bombay 2023, pp. 153–154, 164](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)).

| At the bay | Lead-acid (VRLA/tubular) | Lithium-ion |
|---|---|---|
| Session length (report's table) | 7–10 h, one overnight session | About 2.5–4 h, so a bay can serve more than one vehicle a night plus day top-ups |
| Charger draw | 48 V × 15 A output ≈ 0.7 kW before losses (our calculation from the table's rating) | Varies widely; up to a 3 kW off-board charger in the table |
| Scheduling | Long, steady, easy to plan | Short peaks; needs load control |
| Data | Usually nothing readable | BMS, sometimes Bluetooth (see security note) |
| Site hazard | Gas from vented batteries, acid. As a reference only (a US construction-site rule, not Indian law), US OSHA requires ventilation "to prevent the accumulation of an explosive mixture" ([OSHA 1926.441](https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.441)) | Thermal runaway if BMS or charger fails; fire spreads between parked vehicles |
| Rules | New e-rickshaws manufactured from 1 April 2027 must use lithium-ion packs instead | Mandatory in new e-rickshaws from then, to AIS-156 Parts 1 and 2 |

**Sizing from the raid reports.** Dividing the reported loads by the reported vehicle counts (our calculation, not an official figure), Noida works out to about 3.1 kW per vehicle (56 kW / 18) and Chandigarh to 1.5 kW (30 kW / 20). Raid figures are rough, and with a twofold spread size the sanction from each charger's **nameplate input rating**, assuming every bay runs at once.

**Where LEV standards fit.** MoP's 2024 Annexure I lists the Light EV AC charge point (up to 7 kW, IS 17017-22-1, Bluetooth Low Energy), the Light EV DC charge point (up to 12 kW, IS 17017-25 over CAN, IS 17017-2-6 connector) and an AC/DC combo (IS 17017-31, IS 17017-2-7 connector). Clause 12(1) says public operators "will preferably provide a minimum 7.4 kW AC or DC" charger for small EVs ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). "Preferably" is advice, not a ban, but sockets feeding 0.7 kW chargers are far from it. Expect a mixed hub for years: metered AC outlets for legacy vehicles, LEV points for vehicles that support them.

## Electricity: connection, tariff, price cap

**De-licensed, but connected properly.** MoP's 2024 guidelines call charging "a de-licensed activity", and DISCOMs must give an LT connection up to 150 kW when a separate EV connection is sought ([MoP 2024, cl. 5](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Connection timelines, documents and the full approval sequence are in our [guide to starting an EV charging station business](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals), so we do not repeat them here.

**Separate metering and tariff.** "Each EV charging station must have separate metering arrangements." The tariff must be single-part and must not exceed the average cost of supply until 31 March 2028. Clause 9(2) adds a solar-hours design: 0.7× that cost from 9 AM to 4 PM and 1.3× at other times. Your state commission decides how far it applies this (cl. 9).

**What DISCOMs ask for.** BSES Delhi's FAQ shows how plain it can be. You use the normal new-connection process and pick the "E-Rickshaw/EV" category, and you apply only after the vehicle is delivered and the charger installed. You may charge from an existing connection or add an EV meter. No special licence is needed, the charger test report is "not mandatory" for 2/3-wheelers, and the contractor's wiring test report is needed at energisation. It lists ₹4.50/kWh at LT with no fixed charge, plus DERC levies. The FAQ is undated, so treat ₹4.50 as indicative and confirm the current rate against the latest DERC tariff order before you price anything ([BSES EV FAQ](https://www.bsesdelhi.com/documents/73527/75029/EV_Connection_FAQ.pdf)).

**Rajasthan.** RERC's FY 2026-27 order (30 March 2026) moved public charging stations to a single-part tariff: LT-8 keeps ₹6.00 per unit, and the fixed charge (earlier ₹45 per HP per month) becomes nil. The order notes that the Discoms projected an average cost of supply of ₹8.08 per unit, accepted their proposal "for now", and directed them to move towards the MoP solar/non-solar design in future years. Its schedule also has a time-of-day table for consumers above 10 kW connected load (agriculture and PSL excepted): a 5% surcharge from 6–8 AM, a 10% rebate from 12–4 PM and a 10% surcharge from 6–10 PM ([RERC order, paras 5.1.27–5.1.30 and pp. 337–338](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)). The order does not spell out how this table interacts with the LT-8 EV tariff, so ask JVVNL in writing whether it applies to your LT-8 connection. If it does, sessions starting when drivers return in the evening cost the most.

**Price ceiling.** Until 31 March 2028, the AC (slow) service charge is capped at ₹3.00 per unit in solar hours and ₹4.00 at other times, excluding GST and land cost, on top of pass-through electricity. Rates must be "prominently" displayed (cl. 8, 10). Our calculation for an assumed 5 kWh session at a Jaipur LT-8 point with no land cost: 5 × ₹6 + 5 × ₹4 = **₹50** before GST outside solar hours, and 5 × ₹6 + 5 × ₹3 = ₹45 between 9 AM and 4 PM. If JVVNL applies ToD terms, the electricity part changes. This is a price ceiling, not a revenue forecast; the session size is illustrative.

## Wiring: CEA rules that end the switchboard model

Chapter XI of the [CEA Safety Regulations, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf) applies to "electric vehicle charging stations". Our [licence and approvals guide](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals) lists its clauses; here is how they collide with a typical e-rickshaw garage:

| Garage habit | What Chapter XI says |
|---|---|
| One switchboard feeding a row of plugs | Each charging point on its own dedicated sub-circuit with an overcurrent device on a switchboard (125(1)); separate overload protection for input and output (124(1)) |
| Extension boards, multi-plugs, long leads | No cord extension sets or second leads, no adaptors, "portable socket outlets shall not be permitted", at most 5 m from point to vehicle (124(3)–(6)) |
| Sockets at floor level | Socket outlets at least 800 mm above finished ground level (124(2)) |
| MCB or fuse only | Earth continuity monitoring that cuts supply if the vehicle's earth fails (125(3)); RCD and station tests per the manufacturer (127) |
| Charger cuts off "when full" | The charging point must disconnect if output voltage exceeds the vehicle's limit (124(11)); ask your supplier how theirs does it |
| No records | Design, test and inspection records kept at least seven years (128) |

Whether, and how strictly, these clauses apply to a plain off-board 48 V charger plugged into a socket is a question for your state Electrical Inspector, and you should ask it *before* you buy hardware. We are not giving a legal ruling on it. The safe design is the same either way: one protected circuit per bay, fixed outlets, no daisy-chaining. Two lessons from the Delhi fire are not CEA clauses but common sense: nobody sleeps in or above the charging area, and keep a second exit and working extinguishers.

## Vehicles: AIS-156, AIS-038 and the 2027 lithium switch

- **S.O. 3467(E), 22 July 2025** revises the e-rickshaw/e-cart safety table. AIS-038/2003 (construction and functional safety) and AIS-048/2009 (traction batteries) apply until AIS-156 Part 1 (electrical safety) and Part 2 (rechargeable energy storage system) take over on **1 April 2027**. EMI/EMC requirements and a "Closed loop & Encryption System" requirement start the same day; for the marked items, L5M (e-rickshaw) and L5N (e-cart) provisions apply ([Gazette text](https://gazettetracker.com/g/CG-DL-E-29072025-265052)).
- **G.S.R. 835(E), 11 November 2025** adds CMVR rule 125-R. From 1 April 2026, manufacturers' facilities are audited as part of type approval. E-rickshaws and e-carts "manufactured on or after the 1st day of April, 2027 shall be fitted with lithium-ion battery packs" meeting AIS-156 Parts 1 and 2 ([Gazette text](https://gazettetracker.com/g/CG-DL-E-13112025-267609)).

Both links go to the full gazette text on the Gazette Tracker mirror, because the official e-Gazette portal did not load when we checked; the gazette IDs (CG-DL-E-29072025-265052 and CG-DL-E-13112025-267609) can be searched on egazette.gov.in.

ICAT's type-approval ready reckoner shows the same April 2027 tests ([ICAT](https://icat.in/wp-content/uploads/2026/02/E-cart-E-rickshaw.pdf)). The rule text covers vehicles *manufactured* from that date and says nothing about lead-acid vehicles already registered, so plan for mixed fleets and watch for state or RTO orders.

**Security note.** In a 21 July 2026 Lok Sabha reply, MHI said CERT-In had reports that low-cost e-rickshaw BMS with Bluetooth and "default or no credentials" let outsiders cut battery output through a public app. CERT-In reported the apps to MeitY for removal from app stores, and MHI has advised SIAM, ACMA and testing agencies. The same reply says that, as of July 2026, MoRTH had not framed cybersecurity regulations for e-rickshaws; draft rules on vehicle cybersecurity (AIS-189 and AIS-190) were published on 17 June 2026 ([Lok Sabha USQ 452](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU452_HioZNr.pdf)). Never base charging authorisation or safety decisions on BMS Bluetooth data.

## Jaipur: zones make demand mappable

An Additional DCP (Traffic) told ETV Bharat in August 2026 that about 40,000 e-rickshaws run in Jaipur. Registration into seven zones, with QR and colour codes, began on 1 August, and each vehicle is to operate only in its zone. The same report said registrations were slow at first, so check the current status with Jaipur traffic police before you plan around zones ([ETV Bharat](https://www.etvbharat.com/hi/state/efforts-to-zone-wise-allocate-e-rickshaws-in-jaipur-have-begun-but-registration-numbers-remain-low-rjs26080502718)). If zoning takes hold, demand for a charging operator becomes tied to a known area. Site hubs inside zones and filter the app's station list by the driver's zone.

## The software a small point actually needs

A 6–20 bay point does not need a full car-network CMS. It needs:

1. **Per-bay kWh metering** on the AC side (a meter per bay or metered smart outlet), or the meter in LEV chargers. The DISCOM meter stays the reference. See our [energy meter billing accuracy guide](https://thetrifusion.in/blog/ev-charger-energy-meter-billing-accuracy-legal-metrology-india) for accuracy classes and reconciliation.
2. **Remote on/off per bay**, through a relay or contactor: no payment, no power.
3. **A load cap** that keeps active bays under the sanction, queuing or throttling lithium arrivals during the overnight lead-acid block.
4. **Slot booking**: overnight bays for regulars, short day slots for lithium.
5. **Per-kWh billing via UPI.** MoP builds the fee from per-kWh parts, so a flat nightly fee can't show compliance. If drivers want a fixed number, sell prepaid packs ("up to 6 kWh") and carry unused units forward. Receipts show kWh, rate and service charge.

On the driver side, a UPI QR at each bay or a light Hindi/English Android app with OTP login is enough. Our [mobile app development](https://thetrifusion.in/services/mobile-app-development) team scopes that piece. Over OCPP, a multi-bay controller can appear as one charge point with several connectors, so the CMS handles it like any other site.

### Session flow

```
Driver scans bay QR / picks bay in app
  │
  ├─ Check: bay free? load headroom under sanction? booking valid?
  │     └─ no → offer next slot / queue
  ▼
UPI payment or prepaid hold (up to N kWh)
  ▼
CMS → controller: energise relay, record kWh_start
  │
  ├─ Each minute: read kWh, check load cap, RCD/earth status
  │     ├─ cap reached → pause lowest-priority bay
  │     └─ fault → de-energise, alert, refund balance
  ▼
Stop: kWh limit / driver stop / charger current falls to idle
  ▼
Bill = (kWh_end − kWh_start) × (tariff + service charge) + GST
  ▼
Receipt to driver · session row to daily reconciliation
  ▼
Night-end: Σ bay kWh vs DISCOM meter and sanctioned kW → flag gaps
```

The last step would catch the Noida pattern from the inside. Bay totals far above the DISCOM meter mean something is bypassing it. Peaks above the sanction invite a vigilance visit.

## Setup checklist

**Electricity**
- [ ] EV/e-rickshaw category connection with separate metering; keep the acknowledgement and demand note.
- [ ] Sanctioned kW ≥ sum of nameplate input ratings of bays that can run together.
- [ ] Tariff and any ToD terms confirmed on the first bill.

**Wiring and site**
- [ ] Dedicated protected sub-circuit per bay, RCD, earth continuity monitoring.
- [ ] Fixed outlets ≥ 800 mm high; no extension boards, adaptors or portable sockets; leads ≤ 5 m.
- [ ] Contractor's wiring test report; Electrical Inspector consulted.
- [ ] Ventilation for lead-acid, spill kit, extinguishers, second exit, no sleeping in the charging area.
- [ ] Test and inspection records kept seven years.

**Business and software**
- [ ] Per-unit rate and service charge displayed on site and in the app.
- [ ] Per-bay metering, remote on/off, session log.
- [ ] UPI with kWh receipts; prepaid packs if needed.
- [ ] Load cap and booking slots for lead-acid and lithium sessions.
- [ ] Nightly reconciliation against the DISCOM meter.

## FAQ

### Do I need a licence to open an e-rickshaw charging station?
No separate licence: MoP's 2024 guidelines make charging de-licensed. You still need a proper DISCOM connection, enough sanctioned load, CEA-compliant wiring and any local fire or building permissions.

### Can I charge e-rickshaws from my shop or house connection?
Some DISCOMs, such as BSES Delhi, say you can charge an EV from an existing connection; stay within your sanctioned load. For a paid, multi-vehicle point, take a separate EV-category meter, which is what MoP clause 9(3) expects.

### What is the electricity rate for an e-rickshaw charging station in Jaipur?
Under RERC's FY 2026-27 order, LT-8 public charging pays ₹6.00 per unit with no fixed charge. Ask JVVNL whether the ToD surcharge and rebate apply to your LT-8 connection.

### How much can I charge drivers per unit?
You pass electricity through at cost. MoP caps the AC slow service charge at ₹3.00 per unit in solar hours and ₹4.00 otherwise, till 31 March 2028, before GST and land cost.

### Can I charge a flat fee per night?
You can sell a fixed-price prepaid energy pack. Your system should still record each driver's kWh to show you stay within the per-unit ceiling.

### Will lead-acid e-rickshaws be banned from 2027?
CMVR rule 125-R requires lithium-ion packs to AIS-156 in e-rickshaws *manufactured* from 1 April 2027. Its text does not address vehicles already on the road.

### How many e-rickshaws can a 17 kW connection charge?
That depends on each charger's input rating. Noida officials put it at five. Our calculation from reported raid loads gives about 1.5 to 3.1 kW per vehicle, so add up your chargers' nameplate input ratings instead.

## Planning a compliant e-rickshaw charging point?

If you want per-bay metering, UPI billing, booking and DISCOM reconciliation for a multi-bay point, we can scope it with you. WhatsApp or call **+91 63781 33780**, or [get a quote for EV charging software](https://thetrifusion.in/services/ev-charging-app-development).
