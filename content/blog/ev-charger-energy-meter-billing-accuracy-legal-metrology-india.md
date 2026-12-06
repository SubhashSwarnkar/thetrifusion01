---
title: "EV Charger Energy Meters in India: Billing Accuracy"
meta_description: "How EV charger meters decide billing accuracy in India: new Legal Metrology meter rules, accuracy classes, AC vs DC metering, signed meter values."
slug: "ev-charger-energy-meter-billing-accuracy-legal-metrology-india"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charger energy meter and billing accuracy India (legal metrology, accuracy class, AC vs DC metering)"
sources:
  - "https://consumeraffairs.gov.in/public/upload/files/LM_Gen_Rules_Energy_Meters_1789967396.pdf"
  - "https://teamleaseregtech.com/updates/article/59644/legal-metrology-general-fifth-amendment-rules-2026/"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://webstore.iec.ch/en/publication/32643"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/ocpp/v16/schemas/MeterValues.json"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/ocpp/v201/schemas/MeterValuesRequest.json"
  - "https://github.com/SAFE-eV/OCMF-Open-Charge-Metering-Format/blob/master/OCMF-en.md"
---

# EV Charger Energy Meters in India: Billing Accuracy, Accuracy Classes and the New Legal Metrology Rules

*By TheTriFusion team · 6 December 2026*

**Short answer:** Every rupee a public charger bills is only as good as the meter behind it. India's new Legal Metrology rules for electricity meters (notified 15 September 2026, in force from mid-March 2027) set accuracy classes, verification and software sealing. TheTriFusion builds charging software that keeps a meter-to-invoice trail you can defend.

Charge point operators (CPOs) compare chargers on kW, connectors and price, and the energy meter inside gets one line on the datasheet. Yet the Ministry of Power's fee structure is built per unit (kWh), so the meter decides what the customer pays and whether your invoice survives a dispute. This guide is for CPOs, charger OEMs and teams building [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development): what the September 2026 notification says, what it leaves open, and how to carry a reading to a GST invoice intact.

One caution. None of the documents cited here say exactly how state Legal Metrology departments will treat a meter built into a charger. Where we interpret, we say so. Confirm with your state's Controller of Legal Metrology before buying hardware at scale. This article is general technical guidance, not legal advice.

## Three meters, three different questions

A public station has at least two layers of metering, and a DC charger can add a third. Most billing arguments start when people mix them up.

```
 DISCOM grid
     │
 [1] DISCOM revenue meter ──► what the CPO pays the DISCOM
     │                          (MoP 2024 cl. 9(3): separate EV metering)
 Site LT panel
     │
     ├── AC charger ── [2] charger meter (AC) ──► what the driver pays
     │
     └── DC charger
           ├── [2a] AC input meter  ──► energy drawn, incl. conversion losses
           │
           │   AC→DC power modules
           │
           └── [2b] DC output meter ──► energy delivered at the cable
```

- **Meter 1** belongs to the DISCOM. The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* require that "each EV charging station must have separate metering arrangements to accurately record consumption and apply the appropriate tariff" (clause 9(3)), and allow sub-metering behind an existing HT connection (clause 9(4)) ([MoP guidelines, 17 Sept 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).
- **Meter 2** sits in or beside the charger. Its register is what the driver is billed on.
- **Meters 2a and 2b** are the DC charger choice: AC drawn from the panel, or DC energy that reaches the car.

The DISCOM's meter is not your problem to certify. Meter 2 is.

## What changed: Legal Metrology Part XIV in plain terms

On 15 September 2026 the Department of Consumer Affairs notified the **Legal Metrology (General) Fifth Amendment Rules, 2026** (G.S.R. 809(E)). It inserts a new **Part XIV, "Active Electrical Energy Meters"**, into the Eighth Schedule of the Legal Metrology (General) Rules, 2011 ([Gazette notification](https://consumeraffairs.gov.in/public/upload/files/LM_Gen_Rules_Energy_Meters_1789967396.pdf)). Rule 1(2) says the rules "shall come into force after one hundred and eighty days from the date of publication in the Official Gazette". The exact day depends on which date counts as publication. The notification and the Gazette issue (No. 741) are dated 15 September 2026, and 180 days from then is 14 March 2027, so the rules would apply from about 15 March 2027. The e-Gazette copy was uploaded and digitally signed on 18 September 2026, and counting from that date gives 17 March 2027, the date the [TeamLease RegTech summary](https://teamleaseregtech.com/updates/article/59644/legal-metrology-general-fifth-amendment-rules-2026/) uses. Our reading is that 15 September is the publication date, but the safe plan is to be compliant before 14 March 2027. Confirm the date with the Legal Metrology department.

What Part XIV sets out, in the parts that matter most for a charging business:

| Topic | What the notification says | Why a CPO should care |
|---|---|---|
| Accuracy classes | Manufacturer declares class A, B, C or D. Note: "Class B is the lowest accuracy class allowed for large consumers, i.e. where consumption exceeds 5000 kWh/year" | Decide the class you will accept before you shortlist chargers |
| Base maximum permissible error (unity power factor, normal current range) | A ±2.0%, B ±1.0%, C ±0.5%, D ±0.2% | Sets the dispute band on every session |
| Low-current accuracy | Wider limits below the "transitional current" (e.g. class B ±1.5% between Imin and Itr) | Matters for 2W/3W chargers and the slow tail of a session |
| Markings | Accuracy class, serial number, approval mark, year, Imax/Itr/Imin and more | Store these per meter in your asset register |
| Software | "Legally relevant software" must be identified by version, and protected by mechanical, electronic or cryptographic sealing | Firmware OTA on a charger with a built-in meter needs a policy |
| Parameters | Changes must be logged in a non-erasable audit trail; "a simple password is not a technically acceptable solution"; zeroing the total register counts as a parameter change | Your field team cannot "reset" a meter casually |
| Verification | Initial verification of all meters; re-verification after repair or change; electronic energy meters re-verified every 3 years | A recurring field job to schedule |

### What Part XIV does not say

Three gaps stand out for EV charging:

1. **It never mentions EV chargers.** It covers "active electrical energy meters" in general. How states will treat a charger's internal meter is for the authorities to clarify. Our reading is that a meter billing the public per kWh is the obvious candidate for legal control, so plan for it. Confirm with your state Controller of Legal Metrology.
2. **It is written for AC.** Operating conditions are framed around nominal frequency, power factor and harmonics. None of that describes a DC output meter.
3. **It stops at the meter.** Nothing governs how a reading travels over OCPP onto an invoice. A verified meter can still sit behind a backend that rounds, drops or rewrites readings. That gap belongs to software teams.

## Why kWh, not minutes, is the unit that matters

Some operators price by the minute or by the session. But the MoP 2024 guidelines build the fee from per-unit parts (clause 8):

- electricity supply tariff, passed through **per kWh**;
- service charge, **per kWh**, under the clause 10 ceilings;
- land cost, passed through **per kWh**;
- GST.

The service-charge ceilings are also per unit: ₹3.00 (solar hours) and ₹4.00 (non-solar hours) for AC, ₹11.00 and ₹13.00 for DC, valid until 31 March 2028 and "subject to annual review". Stations must "prominently display" charging rates per unit and applicable service charges (clause 10(3)). Where a charger sits on land from a public land-owning agency, the model revenue-sharing agreement in Annexure IV calculates the agency's share on "billed units (kWh)" and requires the CPO to furnish "complete details of accounting of the billed units" ([MoP guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). The meter register feeds more than the driver's bill.

A time-only price can't show that the per-unit ceiling was respected, because kWh per minute varies with the car, its state of charge and the site's power limit. Idle or overstay fees can still be time-based, as a separate, disclosed line. Once energy is the unit, meter accuracy becomes a money question.

## How big is a "small" meter error? A worked example

**Assumption for illustration:** a DC fast-charging session billed at **30 kWh** on an AC meter (input metering). The numbers use Part XIV's base maximum permissible errors (Table 2: unity power factor, current between Itr and Imax) and the MoP DC non-solar service-charge ceiling. They show the size of the band, not any real meter's performance. DC-side meters fall under IEC 62053-41's own classes (0.5 and 1) instead; their detailed error limits are set out in that standard, not here.

| Meter class | Base MPE | Energy band on a 30 kWh session | Service-charge value of that band at ₹13/kWh |
|---|---|---|---|
| A | ±2.0% | ±0.60 kWh | ±₹7.80 |
| B | ±1.0% | ±0.30 kWh | ±₹3.90 |
| C | ±0.5% | ±0.15 kWh | ±₹1.95 |
| D | ±0.2% | ±0.06 kWh | ±₹0.78 |

The electricity-tariff portion adds to this at whatever your state commission's EV rate is. Three engineering points follow.

**The band is per session, but disputes are not.** A daily driver comparing your app with the car's own display will spot a consistent bias long before a regulator does.

**Base error is the floor, not the total.** Part XIV adds "error shifts" for temperature, harmonics and other influence factors. A cabinet on a Rajasthan forecourt in May is not at reference conditions, so ask for the declared upper temperature limit (Part XIV makes the manufacturer pick +30, +40, +55 or +70 °C).

**Low current is where accuracy loosens.** Part XIV requires Imax/Itr ≥ 50 for direct-connected meters, and accuracy loosens below Itr. A meter sized for a large Imax but mostly carrying an e-2W's small current spends more of its life in the looser band. Match the meter's current rating to the chargers you actually deploy.

On the 5,000 kWh "large consumer" note: a DC charger delivering one 20 kWh session a day passes 5,000 kWh in under nine months (20 × 250 = 5,000). The note is written about consumers, not chargers, and Part XIV does not say it applies to EV charger meters. If it is read across, Class A meters will be hard to defend on busy public sites. Our reading is that Class B is a sensible minimum for public chargers either way, but this is a procurement recommendation, not settled law. Confirm the required class with your state Controller of Legal Metrology.

## AC side or DC side? Metering a DC fast charger

On an AC charger the meter sees the energy going to the car's onboard charger, and there is little debate. A DC charger converts AC to DC inside the cabinet, so the two meter positions read different numbers.

| | AC input metering (2a) | DC output metering (2b) |
|---|---|---|
| What it measures | Energy drawn by the charger, including power-module conversion losses and, depending on wiring, auxiliary loads (cooling, display, modem) | Energy delivered to the vehicle side of the charger |
| Standard | Part XIV (AC active energy meters) describes it directly | Part XIV's AC framing does not fit. IEC 62053-41:2021 covers static DC energy meters (classes 0.5 and 1, up to 1,500 V DC) and names "EV charging stations... if the measurement is placed on the DC side" as an application ([IEC webstore](https://webstore.iec.ch/en/publication/32643)). Its scope is written for two-pole DC networks with one pole earthed, so check the meter's declared configuration against your charger's output design |
| Fairness to the driver | The driver pays for losses inside your cabinet | The driver pays for what left the cable |
| Hardware | A standard AC meter on the feed | An extra DC meter per output, integrated in the cabinet |
| Per-connector billing on a dual-gun charger | Hard: one AC input feeds shared power modules | Natural: one DC meter per output |

That last row often decides it. When two guns share power modules behind one AC input meter, the charger must split energy between simultaneous sessions by internal estimates, which is hard to defend in a dispute. Per-gun DC meters avoid that.

For new public DC chargers, our suggestion is to meter each output on the DC side with a meter type-tested to IEC 62053-41, and to keep an AC sub-meter on the charger's feed for reconciliation. Then confirm with your state Legal Metrology office how they want DC-side meters approved, because Part XIV doesn't answer that.

## From meter register to invoice: keeping the chain intact

A verified meter is wasted if the reading changes on its way to the invoice. That part is left to you, and it's mostly software.

```
Meter register (Wh, cumulative)
   │  Modbus / internal bus
Charger controller ── signs reading? (OCMF / vendor format)
   │  OCPP over WebSocket
CSMS ingest ── store raw value + signature + meter serial, never overwrite
   │
Billing engine ── energy = register(end) − register(start)
   │
GST invoice / receipt ── shows start reading, end reading, kWh, rates
```

### Use cumulative registers, not intervals

Bill from the difference between two cumulative register readings, not summed intervals. In OCPP 1.6 the measurand is `Energy.Active.Import.Register`, and each sampled value carries a `context` such as `Transaction.Begin`, `Transaction.End` or `Sample.Periodic` ([OCPP 1.6 MeterValues schema](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/ocpp/v16/schemas/MeterValues.json)). Insist the charger sends explicit begin and end readings. Don't infer them from the nearest periodic sample. For the wider ingest and idempotency design, see our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india).

### Ask for signed meter values

OCPP already has room for signed readings. In 1.6, a sampled value's `format` can be `Raw` or `SignedData` ([schema](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/ocpp/v16/schemas/MeterValues.json)). OCPP 2.0.1 adds a structured `signedMeterValue` object with four required fields: `signedMeterData`, `signingMethod`, `encodingMethod` and `publicKey` ([OCPP 2.0.1 MeterValuesRequest schema](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/ocpp/v201/schemas/MeterValuesRequest.json)).

What goes inside the signature is a separate format. One open option is the **Open Charge Metering Format (OCMF)**, maintained by the SAFE e.V. group in Germany for meter readings "relevant under calibration law" ([OCMF specification](https://github.com/SAFE-eV/OCMF-Open-Charge-Metering-Format/blob/master/OCMF-en.md)). Three OCMF design choices are worth copying even if no Indian rule requires them yet:

- **Pagination:** each signed record carries a running counter, so a verifier can tell if a record was removed or inserted.
- **Transaction markers:** readings are tagged B (begin), E (end) and more specific end reasons such as local stop, remote stop, abort or power failure.
- **Verification rules:** a valid session starts with a begin record, ends with an end record, has no gaps, and every record comes from the same meter serial number.

None of the Indian documents cited here requires signed meter values. We still recommend chargers that can produce them: it is far easier to demand at procurement than to retrofit.

### Never "fix" a reading in the database

When an offline charger replays queued readings, or a meter reports an implausible jump, don't patch the session row. Keep the raw reading untouched and record any correction separately, with a reason and operator ID. That mirrors Part XIV's rule for meter parameters: changes are allowed only with a non-erasable audit trail.

### Treat meter firmware as legally relevant

Part XIV requires legally relevant software to be identifiable by version and protected against unauthorised loading, and re-verification applies to meters "repaired or otherwise changed". Whether a charger OTA update changes the meter depends on whether metering firmware is separate from application firmware. Ask the OEM in writing, and record which meter firmware was active for every session. Our guide to [OCPP firmware updates and diagnostics](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) covers the rollout side.

## Reconciling the DISCOM bill against your sessions

Each month, compare what the DISCOM meter says you bought with what your chargers say you sold. The gap is never zero; its trend matters more than its size.

**Illustrative example (assumed numbers, not from a real site):** a station's DISCOM meter records 10,000 kWh in a month. Completed sessions across its chargers sum to 9,300 kWh. That 700 kWh gap (7%) is made up of:

1. **Conversion losses** in DC power modules, if you meter on the DC side;
2. **Auxiliary loads:** cooling, displays, modems, lighting;
3. **Cable and transformer losses** between the DISCOM meter and the chargers;
4. **Meter errors** at both ends, within their classes;
5. **Unbilled energy:** sessions that never closed, test charges and offline transactions never replayed.

Items 1 to 4 are physics and move slowly. Item 5 is revenue leakage and can jump in a week. An AC sub-meter on each charger's feed and auxiliary loads on their own circuit let you separate them. Alert when the unexplained remainder leaves its usual range, not on a fixed total percentage.

## Procurement checklist: questions to ask a charger OEM about the meter

Ask these before the purchase order, not after installation. Our [EVSE controller guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india) shows where the meter connects inside the charger.

- [ ] What meter model is inside, and is it AC input, DC output, or both?
- [ ] Declared accuracy class, and the standard it is type-tested to (and IEC 62053-41 for DC meters)?
- [ ] One meter per connector, or a shared meter with software splitting?
- [ ] Declared temperature range and humidity class for the meter itself, not just the cabinet?
- [ ] Imax, Itr and Imin, and do they suit the current your vehicles actually draw?
- [ ] Is metering firmware separate from charger application firmware? Does an OTA update touch it?
- [ ] Can the charger send `Transaction.Begin` and `Transaction.End` register readings over OCPP?
- [ ] Does it support signed meter values (`SignedData` in 1.6, `signedMeterValue` in 2.0.1), and in which format?
- [ ] What is the OEM's written plan for Legal Metrology approval and verification before the rules apply in mid-March 2027?
- [ ] On your side: does the CMS store meter serial, class and firmware per connector, and track re-verification dates (3 years for electronic meters under Part XIV)?

## Where TheTriFusion fits

TheTriFusion is a Jaipur software studio building EV charging management systems and driver apps on OCPP and OCPI. We built [PlugOne](https://plugone.in)'s EV charging platform: an OCPP CSMS, driver apps and OCPI roaming ([PlugOne case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform)). On metering, we build what the rules leave to software: register-based billing, immutable reading storage, signed-value checks, per-meter records and DISCOM reconciliation. We don't certify meters; that sits with you, your OEM and the Legal Metrology authorities.

## FAQ

### What are the new Legal Metrology rules for electricity meters?
The Legal Metrology (General) Fifth Amendment Rules, 2026 (G.S.R. 809(E), 15 September 2026) add Part XIV for active electrical energy meters: accuracy classes A to D, type approval, markings, software protection and periodic verification. It takes effect 180 days after Gazette publication: 14 March 2027 counting from the 15 September issue date, or 17 March 2027 if counted from the 18 September e-Gazette upload. Plan to be ready before 14 March 2027.

### Do the new rules apply to the meter inside my EV charger?
The notification doesn't mention EV chargers, and its operating conditions are written for AC meters. Our reading is that a meter used to bill customers per kWh is the obvious candidate for legal control. How states apply Part XIV to chargers, and especially to DC-side meters, should be confirmed with your state Controller of Legal Metrology.

### Which accuracy class should a public EV charger meter have?
Part XIV does not set a class for EV chargers. It notes that Class B (±1.0% base error at unity power factor) is the lowest class allowed for "large consumers" above 5,000 kWh a year, a level a busy public charger passes quickly. Our reading is that Class B is a sensible floor for public sites, and better where affordable. Confirm the requirement with your state Controller of Legal Metrology.

### Should a DC fast charger bill on AC input or DC output energy?
DC output metering bills energy that actually left the cable and allows one meter per connector. IEC 62053-41 covers DC energy meters and names DC-side EV charging as an application. AC input metering is simpler but folds conversion losses into the driver's bill.

### Can I charge EV users per minute instead of per kWh?
The MoP 2024 fee structure expresses tariff, service charge and land cost per kWh, and stations must display per-unit rates and service charges. Time-based idle or overstay fees can sit alongside as a disclosed extra. Time-only pricing makes it hard to show the per-unit ceilings were respected.

## Talk to us

Choosing chargers, or session totals not matching your DISCOM bill? Send us a month of session exports and your meter details. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development) for EV charging software work.
