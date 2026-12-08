---
title: "EV Charger Certification in India: Tests & Approvals"
meta_description: "What an EV charger needs in India: an IS 17017 type test at an NABL lab, the real BIS status, extra rules for subsidised sites and voluntary OCPP certification."
slug: "ev-charger-certification-testing-india-is-17017"
date: 2026-12-08
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charger certification India / EV charger testing IS 17017 / NABL type test certificate EV charger"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/264796.pdf"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/FAQs-Operational%20Guidelines%20for%20EV%20PCS%20under%20PM%20E-DRIVE.pdf"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/Operatioal%20Guidelines%20dt.%2030.09.2024%20for%20P%20E-DRIVE.pdf"
  - "https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-1/?lang=en"
  - "https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/?lang=en"
  - "https://www.bis.gov.in/upcoming-qcos-notified-and-due-for-implementation/?lang=en"
  - "https://www.services.bis.gov.in/tmp/Circular_75JF_2026-08-07.pdf"
  - "https://lims.bis.gov.in/home/search_is_number/?is_number__doc_no=17017"
  - "https://www.services.bis.gov.in/tmp/compendium_2025-06-02-05-05-20.pdf"
  - "https://cpri.res.in/en/content/ev-charger-test-research-laboratory"
  - "https://openchargealliance.org/wp-content/uploads/2026/07/01.-Certification-Procedure-v362_final.pdf"
  - "https://openchargealliance.org/certificationocpp/certification-ocpp-2-0-1/"
  - "https://openchargealliance.org/updated-certification-program-2-0-1/"
  - "https://openchargealliance.org/testing-laboratories/"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# EV Charger Certification in India: Which Tests and Approvals a Charger Actually Needs

**Short answer:** For public charging in India, each charger model needs an IS 17017 type-test certificate from an NABL-accredited lab, and the CPO files it with the DISCOM. EV chargers are not on BIS's compulsory-certification lists as of 8 December 2026, and OCPP certification is voluntary. Only chargers bought with PM E-DRIVE subsidy face extra gates: a Phased Manufacturing Programme (PMP) certificate and IS 17017 certification by an MHI testing agency.

"Is my charger certified?" usually hides four questions from four people. The DISCOM wants a type-test certificate, a PM E-DRIVE nodal agency wants a PMP certificate, a distributor asks about the BIS mark, and the CPO's software team wants to know whether the charger really speaks OCPP. This guide separates them, with IS 17017 type testing first because every public charger needs it, and ends with a firmware checklist to run before booking lab time. TheTriFusion builds [EV charging CMS and driver apps](https://thetrifusion.in/services/ev-charging-app-development); we do not test or certify chargers and hold no charger certification, so this guide is drawn from the official documents, not from lab work of our own. Everything was checked against official documents on 8 December 2026; where a status is unclear, we say so.

## Four approvals, four questions

| Approval | Question it answers | Who asks for it | Mandatory? |
|---|---|---|---|
| IS 17017 type test at an NABL-accredited lab | Does this model meet the Indian charger standards? | DISCOM (connection application), MoP safety checklist | Yes for public charging under the MoP 2024 guidelines |
| PMP compliance + MHI testing agency certification | Is it made in India to the required depth, and tested by MHI's agency? | PM E-DRIVE nodal agency, MHI | Only for chargers bought with PM E-DRIVE subsidy |
| BIS licence (ISI mark) / CRS registration | Is the product covered by a Quality Control Order? | Customs, retailers, buyers | Not on BIS's compulsory lists as of 8 Dec 2026 (see below) |
| OCA OCPP certificate | Does this firmware implement OCPP correctly? | CPOs, tenders that write it in | Voluntary; no Indian rule we found requires it |

The first two block money or electricity. The third gets misreported. The fourth is commercial, but it decides how long your CMS team spends debugging someone else's firmware.

## 1. The type test that every public charger needs

The Ministry of Power's *Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024* (17 September 2024) put the requirement in Annexure II, Checklist A: "Each EVSE model with different power ratings and communication protocols" must be type tested by the original equipment manufacturer to the BIS standards in Annexure I, at a testing agency accredited by NABL, "with a valid Type Test certificate" ([MoP Guidelines 2024, hosted by BEE](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Annexure III(B), the CPO's document list for the DISCOM, repeats it as item 9: "EV Charger type test certificate from NABL Accredited Lab". The rest of that document list is covered in our [EV charging station licence and approvals guide](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals).

Two phrases in that clause matter in practice.

- **"Each model with different power ratings and communication protocols."** A 60 kW and a 120 kW variant are different models, and so are a CAN light-EV charger and a PLC car charger. Do not assume one report covers a family.
- **"Type tested by the OEM."** The duty sits with the manufacturer, but the CPO attaches the certificate to the DISCOM application. Importers who rebadge a foreign charger need a report in their own model name, or a documented link between the two.

The same safety checklist also asks for Type-1 and Type-2 surge protection (citing IS/IEC 62305-4 and IEC 61643-12) and weather protection "as per Clause 12.4 of BIS 17017 (Part 1) 2018". Which IS 17017 parts apply to which charger type (Part 1, 22-1, 23, 24, 25, 31 and the connector parts) is set out in Annexure I. We covered that table connector by connector in our [EV charger connector standards guide](https://thetrifusion.in/blog/ev-charger-connector-standards-india-bharat-ac001-ccs2-lev), so it isn't repeated here.

### What a lab actually tests

CPRI Bengaluru publishes the scope of its EV Charger Test & Research Laboratory, and it is a useful map of what an IS 17017 campaign covers ([CPRI](https://cpri.res.in/en/content/ev-charger-test-research-laboratory)):

| IS part | What it covers at CPRI |
|---|---|
| IS 17017 (Part 1) | General safety: electrical, mechanical, environmental, protection, functional, charging performance and digital communication tests |
| IS 17017 (Part 21/Sec 2) | EMI/EMC: harmonics emission, voltage flicker emission, conducted emission, surge immunity |
| IS 17017 (Part 23) | DC EVSE only: DC safety and communication-based safety tests |
| IS 17017 (Part 24) | DC EVSE only: digital communication, "more than 250 test cases for CCS-2 connectors" |
| CPRI procedure | Efficiency and output ripple |

Note the limits on the same page: CPRI's facility handles AC up to 22 kW and DC up to 50 kW (500 V, 100 A), single-gun chargers only. A 120 kW dual-gun unit has to go elsewhere, so check every lab's ratings before you plan around it.

BIS also publishes its recognised labs per standard on LIMS. A search for IS 17017 on 8 December 2026 returned labs including Bharat Test House, International Testing and Compliance, Ace Test Labs & Metrology, Planet Electro Labs and AA Electro Magnetic Laboratory. Scope varies by part: some list Part 1 only, others connector sections or Part 23. LIMS also shows each lab's clause-wise testing charges ([BIS LIMS, IS 17017](https://lims.bis.gov.in/home/search_is_number/?is_number__doc_no=17017)). Two cautions. BIS recognition and NABL accreditation are separate things, so check the lab's NABL scope certificate for the exact IS part and edition. And the Part 23 entries we saw were still listed against the 2021 edition.

### The Part 23 revision changes your timing

BIS has revised the DC standard. Under a Central Marks Department circular of 6 August 2026, IS 17017 (Part 23):2026 runs concurrently with the 2021 edition only until **6 January 2027**. All licensees must implement the revision by that date, no licence may operate to the old standard after it, and after that date no licence will be granted without the revision ([BIS CMD-III circular](https://www.services.bis.gov.in/tmp/Circular_75JF_2026-08-07.pdf)). The circular's change table is mostly firmware-relevant:

- under-voltage protection at the vehicle connector (AA.6.3.7)
- temperature-controlled energy transfer (AA.3.16)
- emergency shutdown on short-circuit fault (AA.3.8.3)
- System B (Annex BB) added to the scope

The circular is addressed to BIS licensees and applicants; it is silent on NABL reports issued against the 2021 edition and on how DISCOMs will treat them. It also lets existing licence applications whose samples are already at a lab, or whose test report is already issued, be processed without the revision. If you start a DC test campaign now, ask the lab whether it can test to the 2026 edition.

## 2. BIS certification: mandatory or not?

Here is exactly what we checked.

- BIS's **Scheme I (ISI mark) list of products under compulsory certification**, last updated 4 December 2026, contains no IS 17017 entry and no EV charger ([BIS Scheme I](https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-1/?lang=en)).
- The **Scheme II (Compulsory Registration Scheme)** list has no EV charger either ([BIS Scheme II](https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/?lang=en)). It does list items that often sit *inside* a charger, such as standalone SMPS with output up to 48 V under IS/IEC 62368-1. A bought-in auxiliary supply may need its own CRS registration even if the charger does not.
- BIS's page of **upcoming QCOs, notified and due for implementation** (updated 4 December 2026) has no EV charger entry ([BIS upcoming QCOs](https://www.bis.gov.in/upcoming-qcos-notified-and-due-for-implementation/?lang=en)).

At least one certification consultant's website states that a Quality Control Order for EV chargers under IS 17017 was issued on 31 May 2025, without citing a gazette number. We could not find that order on any of the BIS lists above, so treat it as unconfirmed. Ask your BIS branch office in writing before you build an import plan on either answer.

What is clear is that BIS runs a licensing route for IS 17017. The Part 23 circular above is addressed to "Applicants and Licensees", so DC charger licences are being applied for and granted even without a QCO. If you hold or are applying for one, the 6 January 2027 deadline applies to you directly.

## 3. Subsidised chargers only: two extra PM E-DRIVE gates

This section applies only when a state nodal agency, OMC or CPSE is spending PM E-DRIVE money. For every other public charger, sections 1 and 2 are the whole story. For subsidised chargers, MoP's type test is necessary but not enough.

**Gate one: the Phased Manufacturing Programme (PMP).** MHI's gazette notification S.O. 3318(E) of 18 July 2025 replaced Annexure-6 of the scheme with a component-by-component localisation list for public charging stations ([PMP notification](https://pmedrive.heavyindustries.gov.in/docs/policy_document/264796.pdf)):

| Date in force | Components that must be made in India (at least the listed processes) |
|---|---|
| 1 Dec 2021 | Enclosure/panels; internal wiring harness; IS/IEC 60309 connector; **software/mobile application for OCPP and CMS** |
| 1 Jul 2022 | AC energy meter; RFID; input switchgear (RCD, fuses, SPD, MCB, MPCB); AC contactors |
| 1 Jan 2023 | AC charging gun, Type 2 |
| 1 Jun 2024 | DC charging gun, CCS2; charger controllers (EV communication, charge control, backend communication) |
| 1 Jun 2025 | Auxiliary SMPS; DC energy meter; HMI/display; DC output switchgear (contactors, relays, isolators, fuses) |
| 1 Dec 2025 | Power electronics: AC-to-DC power modules |

Its "Additional Conditions" are where projects get caught. The charger must meet the PMP "as prevailing on the date of the purchase order" for each lot; it must meet IS 17017 "as tested and certified by the testing agency of MHI"; PMP components may not be imported in CKD form from a single supplier; and "manufacture" takes its CGST Act 2017 meaning. For a charger ordered today, every row applies, including power modules.

**The software row is the one most hardware teams miss.** For OCPP and CMS software, "it shall be demonstrated that the software is indigenously developed, and indigenous source code development process / activity shall be demonstrated." The controller row separately requires domestic "software/firmware flashing". A licensed foreign OCPP stack rebranded in India is a weak position; keep repository history, commit authorship, build pipelines and design documents that show where the code is written.

**Gate two: who certifies.** The EV PCS operational guidelines (26 September 2025) release the first 70% tranche against an undertaking that the procured chargers comply with PMP and with MoP's charging standards. The undertaking formats for the first and final tranches (Annexures E and G) each enclose a "PMP certificate" from an "agency affiliated with MHI", and the advance-subsidy format (Annexure F) requires one too. The final tranche also needs commissioning and onboarding to MHI's National Unified Hub ([EV PCS guidelines](https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf)), which MHI's FAQs name Unified Bharat E-Charge ([MHI FAQs](https://pmedrive.heavyindustries.gov.in/docs/policy_document/FAQs-Operational%20Guidelines%20for%20EV%20PCS%20under%20PM%20E-DRIVE.pdf)). What that hub needs from your CMS is in our [Unified Bharat E-Charge checklist](https://thetrifusion.in/blog/unified-bharat-e-charge-ev-charging-app-checklist-2026).

Neither charging document names the testing agency. The scheme's general operational guidelines of 30 September 2024 define "Testing Agencies under this Scheme" as ARAI (Pune), iCAT (Manesar), GARC (near Chennai) and NATRAX (Pithampur) ([PM E-DRIVE operational guidelines](https://pmedrive.heavyindustries.gov.in/docs/policy_document/Operatioal%20Guidelines%20dt.%2030.09.2024%20for%20P%20E-DRIVE.pdf)). That clause sits in the vehicle-incentive section, so confirm with the nodal agency which of these agencies it will accept for EVPCS PMP and IS 17017 certificates before you book anything. CPRI, for example, is not on it.

## 4. OCPP certification: voluntary, version-locked, and not in India yet

MoP *advises* public CPOs to adopt open protocols such as OCPP and OCPI. It does not require OCPP certification. Certification is run by the Open Charge Alliance (OCA) through its own labs. As of 8 December 2026, OCA lists DEKRA (USA, Netherlands), DNV (USA, Netherlands, Singapore), the Korea Smart Grid Association, KTC and KTL ([OCA test labs](https://openchargealliance.org/testing-laboratories/)). None is in India. DNV's labs and KSGA offer only "partial service" for 2.0.1, with no ISO 15118 profile testing for DC chargers that need a battery voltage above 0 V.

What the certificate covers, from OCA's Certification Procedure v3.6.2 ([OCA procedure](https://openchargealliance.org/wp-content/uploads/2026/07/01.-Certification-Procedure-v362_final.pdf)):

- **It is tied to a firmware version**, the `firmwareVersion` in BootNotification (optional in OCPP, required for certification). A new version "is no longer certified and can no longer carry the OCPP certified logo" until it passes again. The lab needs a full firmware image; OCA's test tool (OCTT) hashes it during the test.
- **Hardware changes can trigger re-testing.** Changes that count include EVSE/connector count, connector type, socket versus fixed cable, number of token readers, AC versus DC, DC power ≤50 kW versus >50 kW, a lock that stops connection before authorisation, and the parking-bay sensor. OCA says the list is not exhaustive.
- **A certified software stack does not certify your charger.** The charger must still pass every test itself.
- For OCPP 1.6, certification includes the security extension (TLS 1.2 or higher). In the 2.0.1 program as updated in December 2025, the Core profile includes secure firmware updates and Security Profile 2 ([OCA update](https://openchargealliance.org/updated-certification-program-2-0-1/)). Smart Charging, Advanced Security and ISO 15118 are separate optional profiles ([OCA 2.0.1 certification](https://openchargealliance.org/certificationocpp/certification-ocpp-2-0-1/)).

So a non-certified charger is legal in India but shifts integration risk onto whoever runs the CMS, and a certified one stays certified only until the next firmware release.

## Worked example: certifying a 120 kW CCS2 DC charger

This example is illustrative: the maker, the tender and the dates are hypothetical. An Indian maker is quoting a 120 kW dual-gun CCS2 charger to a public charging tender, with the purchase order assumed for February 2027. The tender may or may not be PM E-DRIVE funded, so the subsidy-only steps are marked. Using only the documents above:

```
Design freeze
  │  firmware implements IS 17017-23:2026 clauses (UV protection,
  │  temperature-controlled transfer, short-circuit shutdown)
  ▼
IS 17017 testing ─── Part 1, 21-2 (EMC), 23, 24 at a lab whose NABL
  │                  scope covers 120 kW dual-gun and the 2026 edition
  │                  (CPRI's published limit is 50 kW single gun)
  ▼
[Subsidised only] PMP evidence pack: all rows apply for a 2027 PO,
  │   incl. power modules and indigenous OCPP/CMS + controller firmware;
  │   IS 17017 + PMP certificate from an MHI agency the nodal agency accepts
  ▼
Supply + commissioning ─ type-test certificate goes into the CPO's
  │                      DISCOM application (Annexure III-B, item 9)
  ▼
[Subsidised only] Onboarding to Unified Bharat E-Charge (final tranche)
  ▼
Optional: OCA certificate for the exact firmware version shipped
```

Three points drive the plan. BIS licences cannot run on the 2021 edition of Part 23 after 6 January 2027, so testing a new DC model to the 2026 edition avoids a likely retest. BIS has also published IS 17017 (Part 30):2025 for dual-gun DC EVSE ([BIS compendium](https://www.services.bis.gov.in/tmp/compendium_2025-06-02-05-05-20.pdf)); MoP's Annexure I does not list it, so ask your buyer whether they expect it. And if the order is subsidised, the PO date fixes which PMP rows apply.

## Pre-certification firmware and software checklist

Run this before booking lab time; every retest costs a slot in the lab's queue.

**Identity and versioning**
- [ ] `chargePointModel`/`model`, `chargePointVendor` and `firmwareVersion` in BootNotification exactly match the model name on the test report and nameplate.
- [ ] One firmware version frozen for the campaign, with its full image and hash archived. OCA certifies one specific build.
- [ ] A variant matrix (power rating × communication protocol × gun count) mapped to the reports you hold, since MoP counts each combination as a model.

**Safety behaviour the lab will provoke**
- [ ] Insulation check, contactor weld detection and emergency stop produce defined states and clear fault reports over OCPP (StatusNotification error codes plus vendor codes). Our [OCPP firmware and fault codes guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) covers the mapping.
- [ ] Part 23:2026 additions are implemented and logged: under-voltage at the vehicle connector, temperature-controlled energy transfer, short-circuit emergency shutdown.
- [ ] Cable temperature derating and post-power-cut behaviour are visible to the backend, not handled silently.

**Communication**
- [ ] Part 24 (CCS2 DC communication) regression run on your own bench against more than one EV simulator or vehicle before the lab's own test cases run.
- [ ] OCPP over TLS. Security Profile 2 is in the 2.0.1 Core certification profile, and TLS 1.2 or higher is in the 1.6 certification.
- [ ] Signed firmware update path tested end to end, including rollback.
- [ ] Offline behaviour: local authorisation, transaction queueing and meter-value backfill after reconnect.

**PM E-DRIVE evidence (if applicable)**
- [ ] Source-code ownership and development history for the OCPP/CMS software, plus firmware-flashing records for controllers, kept ready to demonstrate.
- [ ] Bill of materials showing that no PMP component arrives as single-supplier CKD.
- [ ] CMS can push location, availability, pricing and payment options to Unified Bharat E-Charge.

**Paperwork**
- [ ] NABL scope certificate of the lab (correct IS part and edition) filed with each report.
- [ ] Written answer from BIS on QCO/CRS status for your product, and CRS registrations for any covered sub-assemblies.

## Where TheTriFusion fits

We do not test or certify chargers, hold no charger certification, and do not claim Open Charge Alliance certification for our CMS. We build the software that has to agree with certified hardware: OCPP CMS, operator consoles and driver apps, developed in India. For [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), TheTriFusion built the CMS, iOS/Android/web apps, OCPP charger connectivity and OCPI roaming through the ChargeIndia hub, tested and integrated with Ecoplug, Sonic and ChargeMOD.

## FAQ

### Is BIS certification mandatory for EV chargers in India?
Not according to BIS's compulsory, CRS and upcoming-QCO lists checked on 8 December 2026. A claimed 2025 QCO could not be confirmed. BIS licences under IS 17017 exist, and sub-assemblies such as SMPS can fall under CRS.

### Which certificate does the DISCOM ask for?
The MoP 2024 guidelines list an "EV Charger type test certificate from NABL Accredited Lab" among the CPO's documents. It must cover the model's power rating and communication protocol.

### Can an imported charger be used under PM E-DRIVE?
Only if it meets the PMP as of the purchase-order date. For orders now that covers everything from enclosure to power modules, controller firmware and OCPP/CMS software, so a fully imported charger would not qualify.

### Which labs can test EV chargers to IS 17017?
Any NABL-accredited lab whose scope covers the required part and edition; BIS LIMS lists recognised labs per part. For PM E-DRIVE, the scheme names ARAI, iCAT, GARC and NATRAX as testing agencies; confirm acceptance with the nodal agency.

### Is OCPP certification required in India?
No Indian document we checked requires it. OCA certification is voluntary, tied to one firmware version, and no OCA-listed lab is in India as of December 2026.

### What changes with IS 17017 (Part 23):2026?
It adds under-voltage protection at the vehicle connector, temperature-controlled energy transfer, short-circuit emergency shutdown and System B. BIS licensees must move to it by 6 January 2027.

### Does a firmware update invalidate certification?
For OCA certification, yes: the new version is uncertified until it passes again. For NABL type tests, the documents we checked are silent on firmware changes, so ask your lab and buyer what they treat as a model change.

## Next step

If you need a CMS with documented OCPP behaviour, or India-developed source code with the development history a PMP audit asks for, WhatsApp or call TheTriFusion on +91 63781 33780, or request a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

*Regulatory status as checked on 8 December 2026 against the linked official documents. Rules change; confirm with BIS, your DISCOM and your PM E-DRIVE nodal agency before committing to a test plan.*
