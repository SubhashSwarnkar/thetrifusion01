---
title: "EV Charger Standards India: Connectors & Software Guide"
meta_description: "Type 2, CCS2, LECCS, LEVDC, Bharat AC-001: what India's EV charger standards (BIS, CEA, MoP, PM E-DRIVE) mean for firmware, OCPP, CMS and app."
slug: "ev-charger-connector-standards-india-bharat-ac001-ccs2-lev"
date: 2026-12-05
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charger standards India / EV charging connector types India"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://bee-drupal.shermanindia.com/sites/default/files/2025-01/Amendment_in_EVCI_Guidelines.PDF"
  - "https://www.saarcenergy.org/wp-content/uploads/2026/08/SAARC-India.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2110244"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf"
  - "https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/"
  - "https://www.services.bis.gov.in/tmp/Circular_75JF_2026-08-07.pdf"
  - "https://archive.org/details/gov.in.is.17017.2.7.2023"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2025/07/202507181967025239.pdf"
  - "https://evreporter.com/wp-content/uploads/2019/09/DHI-Protocols-for-EV-charging-infra.pdf"
  - "https://evreporter.com/future-of-bharat-charging-standard-dc-001/"
  - "https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf"
  - "https://www.thehindubusinessline.com/companies/ev-push-bureau-of-indian-standards-approves-indigenous-charging-standards-for-2ws-3ws/article67434046.ece"
  - "https://media.atherenergy.com/Press-Release-Jan-08-2026.pdf"
  - "https://www.evqpoint.com/post/understanding-is-17017-2-6-vs-is-17017-2-7-the-levdc-leccs-type-6-type-7"
  - "https://webstore.iec.ch/en/publication/32582"
  - "https://cdn.standards.iteh.ai/samples/23206/8da8f4453f3b41f584ae2abad7295938/IEC-61851-24-2023.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.3.0-bugfixes/types.asciidoc"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/ev-charging-app-development"
---

# EV Charger Standards in India: Connector Types and What Your Software Must Handle

**Short answer:** Indian EV chargers follow BIS IS 17017 standards listed in the Ministry of Power's 2024 guidelines: Type 2 and CCS2 for cars, buses and trucks, and LEVDC (Type 6) and LECCS (Type 7) for two- and three-wheelers. Bharat AC-001/DC-001 are legacy. TheTriFusion builds the OCPP CMS and driver apps that model them correctly.

Most "connector types in India" articles are written for drivers. This one is for firmware, CMS and app teams: what each standard changes in your controller, OCPP connector model, tariff engine and app screen. If you are building or replacing [EV charging management software and a driver app](https://thetrifusion.in/services/ev-charging-app-development), this is the standards layer that sits under everything else.

Every rule below links to a source checked on 5 December 2026; industry sources are labelled.

## Who sets the rules in 2026

Five bodies control different parts of your stack.

- **Ministry of Power (MoP): the guidelines.** The *Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024* (17 September 2024) replace all earlier MoP versions, and Annexure I lists the BIS standards every EVSE must meet ([MoP Guidelines 2024, hosted by BEE](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). A 10 January 2025 amendment widened the charging-station definition to include swappable-battery charging ([MoP amendment](https://bee-drupal.shermanindia.com/sites/default/files/2025-01/Amendment_in_EVCI_Guidelines.PDF)). A BEE presentation from August 2026 still calls that the latest version and shows the same Annexure I table ([BEE, Aug 2026](https://www.saarcenergy.org/wp-content/uploads/2026/08/SAARC-India.pdf)).
- **Bureau of Energy Efficiency (BEE): Central Nodal Agency.** BEE monitors implementation and keeps the national database of public chargers with State Nodal Agencies, with open APIs and "a common data format using minimal fields" (guideline clauses 13 and 20).
- **BIS committee ETD 51: the standards.** It writes the IS 17017 series and IS/ISO 15118 adoptions. Its programme of work, generated on 5 December 2026, lists 22 published standards and 34 under development ([BIS ETD 51](https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/)).
- **Central Electricity Authority (CEA): safety and grid connection.** Chapter XI of the CEA Safety Regulations 2023 covers charging stations ([CEA Gazette, 8 June 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)), and the connectivity regulations (amended 2019) set power-quality rules ([CEA compendium](https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2025/07/202507181967025239.pdf)).
- **Ministry of Heavy Industries (MHI): the subsidy filter.** The PM E-DRIVE operational guidelines (26 September 2025) accept fewer connectors for subsidised public chargers ([MHI guidelines](https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf)), backed by a ₹2,000 crore allocation for public charging ([PIB, 11 March 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2110244)).

Bharat AC-001 and DC-001 came from a sixth source, a 2017 Department of Heavy Industry order, covered below.

## Where each standard touches your system

```
Vehicle (BMS + inlet)
  │  Inlet/connector: IS 17017-2-2 (Type 2) · 2-3 (CCS2) · 2-6 (LEVDC) · 2-7 (LECCS)
  │  EV–EVSE link: control pilot · CAN (IS 17017-24/-25/-31) · PLC (IS 15118)
  │                · LEV AC: Bluetooth Low Energy to the driver's phone
  ▼
Charger controller (firmware, meter, contactor, connector lock, RCD, earth monitor)
  │  OCPP 1.6J / 2.0.1 over WebSocket:
  │  BootNotification · StatusNotification · MeterValues
  │  2.0.1 device model: ConnectorType · SupplyPhases · EVSE Power maxLimit
  ▼
CMS / CSMS
  │  Asset registry (canonical connector type, type-test certificate, CEA records)
  │  Tariff engine (AC vs DC service-charge ceilings, solar hours)
  │  Fault map (lock, earth continuity, overvoltage)
  │  Outbound: OCPI locations/tariffs · BEE national database · roaming partners
  ▼
Driver app (filter by vehicle connector · AC/DC + "up to" kW · price per unit
            + service charge · BLE pairing for LEV AC charge points)
```

Our [EVSE controller and control pilot guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india) covers the first two layers. This post focuses on what standards force onto the CMS and app.

## Connector-by-connector comparison

| Connector (Indian standard) | Power and segment | EV–EVSE communication | OCPP 2.0.1 `ConnectorType` | OCPI 2.2.1 `standard` | What software must handle |
|---|---|---|---|---|---|
| Type 2 AC (IS 17017-2-2) | Parkbay AC ~11/22 kW, 3W and 4W (M1) | Control pilot; IS 15118 PLC listed | `sType2` / `cType2` | `IEC_62196_T2` | 1 or 3 phases, socket vs tethered cable, vehicle onboard-charger limit |
| CCS2 (IS 17017-2-3) | DC 50–250 kW (4W, buses, trucks); 250–500 kW (buses, trucks) | IS 17017-24 CAN or IS 15118 PLC | `cCCS2` | `IEC_62196_T2_COMBO` | `SupplyPhases = 0`, SoC from vehicle, derating, lock state |
| LEV AC charge point (IS 17017-22-1; IS 60309 socket) | Up to 7 kW, 2W/3W/4W (M1) | Bluetooth Low Energy | `s309-1P-16A` (socket only) | `IEC_60309_2_single_16` (socket only) | Phone-led session, offline auth, later sync; the enum says nothing about the BLE flow |
| LEVDC "Type 6" (IS 17017-2-6; EVSE per IS 17017-25) | DC up to 12 kW, 2W/3W | CAN | No exact value | No exact value | Low-voltage DC, CAN data, custom type in CMS |
| LECCS "Type 7" (IS 17017-2-7; EVSE per IS 17017-31) | Up to 7 kW AC or 12 kW DC, 2W/3W | CAN for DC | No exact value | No exact value | One connector, two power types; per-mode tariff |
| Bharat AC-001 (IEC 60309, 2017 DHI spec) | 3 × 15 A, 230 V single-phase outputs | None between EVSE and EV | `s309-1P-16A` (closest) | `IEC_60309_2_single_16` | No plug-in signal; infer from current flow |
| Bharat DC-001 (GB/T 20234.3, 2017 DHI spec) | 48/60/72 V, 200 A output | CAN per IEC 61851-24 | `cGBT` (device-model addition) | `GBT_DC` | Legacy sites only; vehicle compatibility is narrow |
| CHAdeMO | Not in Annexure I or PM E-DRIVE | CAN (System A in IEC 61851-24) | `cG105` | `CHADEMO` | Keep for roaming data; don't plan new hardware around it |

Sources: [MoP Annexure I](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf), [PM E-DRIVE](https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf), [OCPP 2.0.1 Part 2](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf), [OCPI 2.2.1](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc), [NITI Aayog/IIT Bombay 2023](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf).

## Light EVs: LEVDC, LECCS and LEV AC

BEE's August 2026 presentation cites VAHAN data for FY 2025-26: 14,01,861 e-2W and 8,30,819 e-3W registrations out of 24,52,047 EVs, about 91% ([BEE, Aug 2026](https://www.saarcenergy.org/wp-content/uploads/2026/08/SAARC-India.pdf)). An app that ignores light-EV connectors ignores most Indian EV owners.

### LECCS (Type 7): one connector, AC and DC

BIS approved IS 17017 (Part 2/Sec 7):2023 in October 2023 as a combined AC and DC connector for light EVs. NITI Aayog's CEO called it "a unique global innovation indigenously developed by BIS" ([BusinessLine, 18 Oct 2023](https://www.thehindubusinessline.com/companies/ev-push-bureau-of-indian-standards-approves-indigenous-charging-standards-for-2ws-3ws/article67434046.ece)). The standard covers couplers rated up to 120 V DC and 100 A, and up to 240 V AC and 32 A. It is meant to be used with EVSE that complies with IS 17017 (Part 31) ([IS 17017-2-7 text](https://archive.org/details/gov.in.is.17017.2.7.2023)).

In January 2026, Ather Energy said its riders could use 5,000+ public LECCS fast chargers (1,400+ from partner networks), naming Hero Vida and Matter as OEM adopters and Bolt, Kazam and EVamp as operators. It dates Part 2/Sec 7 to August 2023 and Part 31 to February 2024 ([Ather press release, 8 Jan 2026](https://media.atherenergy.com/Press-Release-Jan-08-2026.pdf)). These are company figures, not an official count.

### LEVDC (Type 6): DC only

IS 17017 (Part 2/Sec 6):2021 covers DC couplers for EVSE "where protection relies on electrical separation". The matching EVSE standard, IS 17017 (Part 25):2021, applies to output up to 120 V DC and 100 A ([NITI Aayog/IIT Bombay 2023](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)). BIS lists a finalised draft revision of Part 2/Sec 6 (ETD 51 (33585)), so check the edition before you freeze a hardware design ([BIS ETD 51](https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/)).

Indian charger maker EVQPoint's pin table shows both Type 6 and Type 7 using CAN after the control-pilot handshake, with Type 7 adding AC pins (L1, N) and a proximity pin ([EVQPoint, Aug 2025](https://www.evqpoint.com/post/understanding-is-17017-2-6-vs-is-17017-2-7-the-levdc-leccs-type-6-type-7)). That is an industry source; confirm against the BIS text.

**For firmware and CMS:** with CAN, a light-EV DC charger can usually report `SoC` as an OCPP meter value. A LECCS connector delivers AC or DC through the same connector ID, so store `power_type` per session, not only per connector; the AC and DC service-charge ceilings below depend on it.

### LEV AC charge points: Bluetooth, not a cable signal

IS 17017 (Part 22/Sec 1):2021 covers an AC charge point for light EVs at 240 V and up to 16 A (MoP's table lists the category as up to 7 kW). It uses an IS 60309 industrial socket and Bluetooth Low Energy (4.0 or higher) to talk to the driver's mobile app, which can also handle payment. The NITI Aayog/IIT Bombay report lists problems with this design. Most 2W/3W chargers ship with a domestic 3-pin plug, so drivers would need an adaptor for the IEC 60309 socket. And "if the EV user does not possess a mobile with Bluetooth facility, they would not be able to charge their vehicle" ([NITI Aayog/IIT Bombay 2023](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)).

**For the app:** the phone is the network link. Your [mobile app](https://thetrifusion.in/services/mobile-app-development) needs offline authorisation, a local session log that syncs to the CMS later, and a fallback for users without BLE. And read the CEA no-adaptor rule below before suggesting one to drivers.

## Cars, buses and trucks: Type 2 and CCS2

For subsidised public charging, PM E-DRIVE Table 1 is blunt. e-4Ws and e-buses/e-trucks use CCS-II (IS 17017-2-3) at DC 50–250 kW, and buses and trucks also have a 250–500 kW band. For e-buses and e-trucks, "each charging gun to be minimum 120 kW". The table lists no Type 2 AC, LEV AC or Bharat chargers ([PM E-DRIVE guidelines](https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf)). Separately, MoP says public stations for long-range and heavy-duty EVs need at least two chargers of 240 kW or more each, at Power Level 3 or 4 ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

### IS 17017 (Part 23):2026, the DC EVSE revision

BIS has revised the DC EVSE standard. Licensees must implement IS 17017 (Part 23):2026 by **6 January 2027**, and no licence will run on the 2021 version after that. The revision changes some terminology: "charging session" is deprecated in favour of "coupling session", and "proximity pilot" becomes "proximity function PP". It adds terms such as "negotiated maximum power" and "target current / voltage / power", plus requirements for temperature-controlled energy transfer and under-voltage protection at the vehicle connector ([BIS CMD-III circular, 6 Aug 2026](https://www.services.bis.gov.in/tmp/Circular_75JF_2026-08-07.pdf)).

**For the CMS:** store rated, negotiated maximum and actual power as separate fields. Temperature-controlled transfer means delivered kW can legitimately drop mid-session, so the app should say "up to" and show live power. Track [which firmware matches which certified configuration](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india).

BIS also lists IS 17017 (Part 30):2025, *Dual Gun dc Electric Vehicle Supply Equipment* ([BIS ETD 51](https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/)). For dual-gun bus chargers, ask the OEM whether both guns appear in OCPP as one EVSE or two; it changes availability counts and billing.

## Legacy and imported: Bharat AC-001/DC-001, GB/T, CHAdeMO

A Department of Heavy Industry order dated 21 November 2017 adopted the Bharat EV Charger AC-001 and DC-001 specifications. They were meant for "electric 2W, electric 3W and passenger cars/vehicles having battery voltage less than 100 V" ([DHI order, via EVreporter](https://evreporter.com/wp-content/uploads/2019/09/DHI-Protocols-for-EV-charging-infra.pdf)). AC-001 has three 230 V single-phase 15 A outputs on IEC 60309 sockets, "without communication protocols between EVSE and EV", and uses OCPP towards the CMS. DC-001 uses the GB/T 20234.3 connector, CAN communication based on IEC 61851-24, and 48/60/72 V outputs ([NITI Aayog/IIT Bombay 2023](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)). EVreporter reported that the October 2019 revision of the guidelines removed any requirement to install particular charger types ([EVreporter, Oct 2019](https://evreporter.com/future-of-bharat-charging-standard-dc-001/)).

Neither appears in the 2024 Annexure I, yet the Annexure III DISCOM form still asks for "Type of EV Charger (CCS / Type 2 / Bharat AC-001 / Others)" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Your asset registry must still accept them.

**CHAdeMO and GB/T:** IEC 61851-24:2023 defines DC communication for systems A, B and C ([IEC webstore](https://webstore.iec.ch/en/publication/32582)), and its Annex A points to the CHAdeMO 2.0.1 specification for System A ([IEC 61851-24 preview](https://cdn.standards.iteh.ai/samples/23206/8da8f4453f3b41f584ae2abad7295938/IEC-61851-24-2023.pdf)). The 2026 Part 23 revision adds "System B (Annex BB)" to its scope ([BIS circular](https://www.services.bis.gov.in/tmp/Circular_75JF_2026-08-07.pdf)). Still, neither CHAdeMO nor GB/T is a listed connector in Annexure I or PM E-DRIVE. Keep both in your enums for roaming and legacy data only.

## CEA safety rules that become software requirements

Chapter XI of the CEA Safety Regulations 2023 is written for electricians, but several clauses become firmware states, CMS fields or app copy ([CEA Gazette, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)):

- **124(4), no adaptors:** "No adaptor shall be used to connect a vehicle connector to a vehicle inlet." Your compatibility filter must be strict.
- **124(10) and (13), locking:** a DC connector stays locked above 60 V DC and must not unlock while voltage to earth exceeds 60 V. If `UnlockConnector` is refused mid-session, the app should explain why.
- **124(11) and (12):** cut supply if output exceeds the vehicle's maximum voltage; never energise the cable while the connector is unlocked. Give each trip its own fault category.
- **124(5):** charge point to vehicle connection no more than 5 metres, so cable length is a site-survey field.
- **125(3):** earth continuity monitoring that disconnects supply. Treat it as a separate alarm type.
- **127 and 128:** RCD tests per the manufacturer, and design, test and inspection records kept for at least seven years. That calls for a per-charger document vault in the CMS.

The connectivity regulations add harmonics limits per IEEE 519-2014, continuous IEC 61000-4-30 Class A measurement, and DISCOM data sharing at 11 kV and above ([CEA compendium, reg. 11A](https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2025/07/202507181967025239.pdf)). HT depots need a power-quality data feed separate from OCPP.

## What MoP and BEE expect your CMS and app to show

From the 2024 guidelines ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

- **Real-time information (12(2)):** location, "EV Charger types (AC/DC, kW capacity)", availability, rates, extra fees and anything the Central Nodal Agency specifies.
- **Service-charge ceilings (10(1)):** until 31 March 2028, excluding GST and land cost: AC ₹3.00/unit in solar hours (9 AM–4 PM) and ₹4.00 otherwise; DC ₹11.00 and ₹13.00. They "are subject to annual review", so keep them in config. Your tariff engine needs AC/DC per session (this matters for LECCS) and the solar-hour boundary.
- **Separate metering (9(3))** so the right electricity tariff applies; model which meter feeds which chargers.
- **Payments (12(4)):** prepaid and postpaid options (see our [payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge)).
- **Protocols (12(3)):** UEI, OCPP, OCPI or OpenADR recommended, and "compliant to extant provisions of cyber security".
- **Type testing (Annexure II):** each EVSE model type-tested at an NABL-accredited lab; store the certificate per model.

## Modelling Indian connectors in OCPP and OCPI

Indian standards create a real modelling gap here.

**OCPP 1.6J has no connector-type field.** A charge point reports a `connectorId` integer and its status. The closest it gets is configuration keys such as `ConnectorPhaseRotation` and `MeterValuesSampledData` ([OCPP 1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). The connector type must come from commissioning data in your CMS.

**OCPP 2.0.1 reports it, but has no Indian LEV values.** Each `Connector` component carries a `ConnectorType` variable. Its values come from `ConnectorEnumType`, plus `cGBT`, `cChaoJi` and `OppCharge` in the device model. The enum has `cCCS2`, `sType2`, `cG105` (CHAdeMO) and IEC 60309 sockets, but nothing for IS 17017-2-6 or 2-7. The specification's own note says domestic-style sockets used for light EVs "can be represented with the enumeration value Other1PhMax16A". That works for a domestic-style AC socket, but it is clearly wrong for a 100 A LEVDC or LECCS DC connector. The same device model gives you `SupplyPhases` (1 or 3 for AC, 0 for DC) and the EVSE `Power` variable, whose `maxLimit` is required ([OCPP 2.0.1 Part 2](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)).

**OCPI 2.2.1 has the same gap.** Its `ConnectorType` enum covers `IEC_62196_T2`, `IEC_62196_T2_COMBO`, `CHADEMO`, `GBT_DC` and IEC 60309, but no Indian light-EV connector ([OCPI 2.2.1](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc)). OCPI 2.3.0 makes it an *OpenEnum* so implementers can "name new or custom plug types", following IETF RFC 6648 and EV Roaming Foundation guidance ([OCPI 2.3.0 types](https://github.com/ocpi/ocpi/blob/release-2.3.0-bugfixes/types.asciidoc)). Agree the exact string with each roaming partner.

So keep your own canonical connector code and translate it at each boundary:

```json
{
  "connector_code": "IN_IS17017_2_7_LECCS",
  "bis_standard": "IS 17017 (Part 2/Sec 7):2023",
  "evse_standard": "IS 17017 (Part 31):2024",
  "power_types": ["AC_1_PHASE", "DC"],
  "max_ac_kw": 7, "max_dc_kw": 12,
  "ocpp201_connector_type": "<agreed with OEM>",
  "ocpi_221_standard": null,
  "ocpi_230_standard": "agreed-with-partner",
  "app_label": "LECCS (Type 7) – 2W/3W, AC + DC"
}
```

There is no correct OCPP 2.0.1 value for this connector, so whatever the firmware reports, never build the app label from it. In OCPI 2.2.1 the connector `standard` field is mandatory, so a missing value is a roaming-contract decision, not a developer's guess. The [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india) shows where this registry sits.

Also watch BIS: ETD 51 lists a finalised draft titled "Open Charge Point Protocol OCPP" (ETD 51 (33561)) ([BIS ETD 51](https://www.services.bis.gov.in/php/BIS_2.0/bisconnect/pow_new/Pow/download_pow_pdf_dept_commtt/65/379/)). Its content isn't public yet, so don't design around guesses.

## What drivers should see in the app

- **Vehicle-first filtering:** show only chargers with the right connector; list LECCS and LEVDC as separate, named options, never "universal".
- **Honest power:** "DC up to 60 kW" plus live delivered power, because vehicle limits, [site load management](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india) and derating all reduce it.
- **Price per unit plus service charge**, with the solar-hour rate where it applies.
- **Human fault messages**, such as "Connector stays locked until voltage is safe", tied to the CEA-driven fault categories.
- **One registry for every channel**, because Unified Bharat e-Charge and other aggregators will show your connector data ([our UBC checklist](https://thetrifusion.in/blog/unified-bharat-e-charge-ev-charging-app-checklist-2026)).

## Standards checklist for charger, CMS and app teams

- [ ] Every charger model in the registry has its connector's IS 17017 part, its EVSE standard part and the edition year.
- [ ] NABL type-test certificate stored per model (MoP Annexure II).
- [ ] DC chargers: OEM confirms IS 17017 (Part 23):2026 conformance plan before 6 January 2027.
- [ ] Canonical connector codes, with explicit mapping tables to OCPP 1.6 (commissioning data), OCPP 2.0.1 `ConnectorType` and OCPI.
- [ ] LECCS sessions record AC or DC per session; the tariff engine applies the matching service-charge ceiling.
- [ ] Service-charge ceilings and solar hours held in config with an effective-date field.
- [ ] Rated, negotiated and live power stored separately; the app shows "up to" figures.
- [ ] Separate fault categories for lock refusal, earth-continuity loss, overvoltage cut-off and RCD trips.
- [ ] Seven-year record vault per station (CEA reg. 128).
- [ ] No "adaptor compatible" flag anywhere in the data model (CEA reg. 124(4)).
- [ ] LEV AC (BLE) flow: offline authorisation, local session log, later sync, and a non-BLE fallback.
- [ ] Bharat AC-001: idle and "no energy" logic based on current flow.
- [ ] Public-station screens show AC/DC, kW, availability, rate per unit and fees (MoP clause 12(2)).

## Where TheTriFusion fits

We build OCPP charging management systems and white-label driver apps from Jaipur for operators across India. For PlugOne (plugone.in), TheTriFusion built the live product stack: iOS and Android clients plus web, a CMS that operators run, OCPP for direct charger connection, and OCPI roaming through the ChargeIndia hub, tested and integrated with Ecoplug, Sonic and ChargeMOD. Details are on the [PlugOne case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform). For backend registries, tariff engines and integrations beyond charging, see our [custom software development](https://thetrifusion.in/services/software-development) service.

## FAQ

### Which EV charging connector is standard in India?

Cars use Type 2 (IS 17017-2-2) for AC and CCS2 (IS 17017-2-3) for DC. For 2W/3W, the 2024 MoP guidelines list LEVDC (IS 17017-2-6), LECCS (IS 17017-2-7) and the LEV AC charge point (IS 17017-22-1). PM E-DRIVE subsidies cover only LEVDC, LECCS and CCS-II.

### Is Bharat AC-001 still valid?

It is a 2017 DHI specification that is no longer in the 2024 Annexure I table. Older sites still run it and the MoP DISCOM form still lists it, so CMS software should support it. New subsidised public sites use the PM E-DRIVE connectors.

### What is the difference between LECCS and LEVDC?

LEVDC (Type 6) is DC-only. LECCS (Type 7, IS 17017-2-7) handles AC up to 240 V/32 A and DC up to 120 V/100 A through one connector. Both use CAN for DC. In software, LECCS sessions need a per-session AC/DC flag.

### Are CHAdeMO and GB/T used in India?

Neither is listed in MoP Annexure I or PM E-DRIVE Table 1. Bharat DC-001 used the GB/T 20234.3 connector, so some legacy sites have it. Keep both in your connector enums for roaming and legacy data.

### What changed for DC fast chargers in 2026?

BIS revised IS 17017 (Part 23) to a 2026 edition, and licences must move to it by 6 January 2027. Changes include temperature-controlled energy transfer and new terms such as "negotiated maximum power".

### How should OCPP represent a LECCS or LEVDC connector?

OCPP 1.6J has no connector-type field, and OCPP 2.0.1's enum has no Indian light-EV values. Keep a canonical connector code in your CMS, map it to the closest OCPP value agreed with your OEM, and agree any OCPI 2.3.0 custom value with each roaming partner.

### Who is the central nodal agency for EV charging in India?

The Bureau of Energy Efficiency (BEE). It monitors the MoP guidelines and keeps the national public-charging database with State Nodal Agencies.

### Can a charging station provide an adaptor for other connectors?

No. CEA Safety Regulations 2023, regulation 124(4), bans adaptors between a vehicle connector and a vehicle inlet.

## Talk to us

Planning a CMS, a driver app, or a connector-data clean-up across Type 2, CCS2, LECCS and legacy Bharat chargers? WhatsApp or call **+91 63781 33780**, or [request a quote for EV charging software](https://thetrifusion.in/services/ev-charging-app-development). We'll start with your charger list and map every connector before writing any code.
