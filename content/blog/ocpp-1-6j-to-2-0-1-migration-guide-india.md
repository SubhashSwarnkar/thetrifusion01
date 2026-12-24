---
title: "OCPP 1.6J vs 2.0.1: Migration Guide for Indian CPOs"
meta_description: "OCPP 1.6J vs 2.0.1 for Indian CPOs: device model, security profiles, TransactionEvent, smart charging, ISO 15118, OCPP 2.1 and a dual-stack CMS checklist."
slug: "ocpp-1-6j-to-2-0-1-migration-guide-india"
date: 2026-11-30
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/devops"
target_query: "OCPP 1.6J vs OCPP 2.0.1 migration for CPO and CSMS in India"
sources:
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
  - "https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf"
  - "https://openchargealliance.org/ocpp-info-whitepapers/ocpp-1-6-security-whitepaper-4th-edition/"
  - "https://openchargealliance.org/ocpp-info-whitepapers/ocpp-california-pricing-requirements/"
  - "https://openchargealliance.org/ocpp-2-1-is-now-available/"
  - "https://openchargealliance.org/ocpp-2-1-edition-1-is-now-officially-published-by-iec-as-iec-63584-210-2025/"
  - "https://tzi.app/developers/ocpp/1.6/security"
  - "https://tzi.app/developers/ocpp/2.0.1/security"
  - "https://www.protocol-c.com/articles/ocpp-201-transactions/"
  - "https://hashtech.com/blog/migrating-ocpp-1-6-to-2-0-1"
  - "https://otfabric.io/docs/protocols/ocpp/"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/datatypes.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/call.py"
  - "https://en.wikipedia.org/wiki/ISO_15118"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf"
  - "https://productgrowth.in/insights/energy-mobility/ocpp-india-ev-charging-standards-cpo/"
  - "https://www.servotech.in/catalogues/ev-charging-solutions.pdf"
  - "https://www.exicom.com/insights/blogs/precision-manufacturing-in-ev-chargers"
  - "https://ingroenergy.com/directory/product/exicom-harmony-direct-2-0-60-120-kw"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/ev-charging-app-development"
---

# OCPP 1.6J vs OCPP 2.0.1: What Changes for an Indian CPO and Its CMS

**Short answer:** OCPP 2.0.1 is not a patch on 1.6J. The two are incompatible. 2.0.1 adds a device model, standard security profiles, a single TransactionEvent message, richer smart charging, ISO 15118 hooks and display and cost messages. Many chargers sold in India still list 1.6J, so TheTriFusion recommends a CMS that runs both versions side by side.

For Indian CPOs the real question is how one CMS handles new chargers on 2.0.1 firmware and older ones staying on 1.6J for years. This guide is for teams that build or buy [EV charging management software (CMS & app)](https://thetrifusion.in/services/ev-charging-app-development): what changes in the protocol, what it means for your database, billing and operations, and how to migrate without breaking live sessions. A dual-stack CMS is the core of [OCPP EV charging software](https://thetrifusion.in/services/ev-charging-app-development) when fleets mix firmware generations.

For what happens inside the charger (control pilot, contactor, metering), see our [EVSE controller basics guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india). This post starts at the backend.

## Is OCPP 2.0.1 mandatory in India?

Not under the national rules we could find. The Ministry of Power's *Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024* (17 September 2024) say "Open Standards are recommended" and that public CPOs "may adopt" UEI, OCPP, OCPI or OpenADR. The protocols "must be compliant to extant provisions of cyber security" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). No OCPP version is named.

Version requirements show up in tenders and contracts instead. A 2023 report hosted by NITI Aayog says India "has adopted the OCPP version 1.5 and the higher versions". It also summarises a Delhi public-charging tender where charger-to-CPO communication "must use the communication protocol OCPP 1.6 (or later version) or IEC 61850-90-8" ([NITI Aayog report](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)).

A caution: some 2026 blogs describe a Ministry of Power "OCPP 2.0 mandate" with an October 2026 deadline. On 30 November 2026 we found no such order in the Ministry of Power, BEE or PIB documents we checked, and a review dated 1 November 2026 reads the guidelines the same way ([productgrowth.in](https://productgrowth.in/insights/energy-mobility/ocpp-india-ev-charging-standards-cpo/)). Ask for the order number before budgeting a forced upgrade.

## Where OCPP sits in your stack

OCPP covers only the charger-to-CMS link. Car-to-charger (pilot, CAN, ISO 15118) and CMS-to-partner (OCPI) are separate protocols.

```
EV  ──(IEC 61851 pilot / ISO 15118 PLC on CCS2 / CAN on DC-001)──►  Charger controller
                                                                          │
                       OCPP-J: JSON over WebSocket (ws:// or wss://)      │
                       subprotocol "ocpp1.6" or "ocpp2.0.1"               ▼
                                                              CMS / CSMS gateway
                                                         (version adapter per socket)
                                                                          │
                                         version-neutral domain: sessions, tariffs,
                                         devices, alerts, smart-charging engine
                                              │                 │                │
                                              ▼                 ▼                ▼
                                       Driver app / UPI    Ops console     OCPI roaming
```

The station opens the WebSocket and offers its OCPP versions as subprotocols (e.g. `ocpp2.0.1`, `ocpp1.6`); the CMS picks one for the connection. Since 1.6 and 2.x differ in almost every message, a dual CMS needs a handler per version ([OT Fabric OCPP docs](https://otfabric.io/docs/protocols/ocpp/)).

## OCPP 1.6J vs 2.0.1 at a glance

| Area | OCPP 1.6J | OCPP 2.0.1 | What it means for your CMS |
|---|---|---|---|
| Released | 2015 | 2020; ed3 approved as IEC 63584 in 2024 | Both remain supported by OCA |
| Compatibility | — | Not compatible with 1.6 | Separate message handlers |
| Configuration | Flat keys (`GetConfiguration` / `ChangeConfiguration`) | Device model: components and variables (`GetVariables`, `SetVariables`, `GetBaseReport`) | New provisioning UI and storage |
| Monitoring | `StatusNotification` with error codes | `NotifyEvent` plus configurable variable monitors | Alerting rules per component |
| Transactions | `StartTransaction`, `MeterValues`, `StopTransaction`; CMS issues integer ID | One `TransactionEvent` (Started / Updated / Ended); station issues string ID; `seqNo` | Session table and billing logic change |
| Start/stop rules | Implicit, vendor-specific | Configurable `TxStartPoint` / `TxStopPoint` | Session duration and idle time can shift |
| Security | Optional add-on (Security Whitepaper) | Three security profiles, certificate management, signed firmware, security log built in | PKI and certificate rotation |
| Smart charging | 3 profile purposes | 4 purposes, external limits, EV charging needs | Load engine needs new inputs |
| ISO 15118 | Plug & Charge only, via OCA application note | Full ISO 15118-2 support including certificate handling | Contract certificate flows |
| Price and cost | No native support; custom `DataTransfer` | Display messages, running cost (`CostUpdated`), final cost (`totalCost`) | Tariff text per language and session |
| Logs | `GetDiagnostics` | `GetLog` with `DiagnosticsLog` or `SecurityLog` | Two log pipelines |
| Data use | JSON over WebSocket | Adds WebSocket compression | Lower 4G data use |

*Sources: [Open Charge Alliance](https://openchargealliance.org/protocols/open-charge-point-protocol/), [OCA "What is new in OCPP 2.0.1"](https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf), message and enum names from the [mobilityhouse/ocpp v1.6](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py) and [v2.0.1](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py) libraries.*

## 1. The device model: configuration becomes structured

In 1.6J, a charger is a flat list of configuration keys plus connector statuses. In 2.0.1, it reports a tree of **components** (EVSE, Connector, `AcDcConverter`, logical controllers such as `SmartChargingCtrlr` or `TxCtrlr`) and their **variables**. OCA calls the device model "a long awaited feature especially welcomed by CSOs who manage a network of complex charging stations from different vendors". It covers inventory reporting, better error and state reporting, structured configuration and customisable monitoring ([OCA, What is new in 2.0.1](https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf)).

In practice: the station reports its capabilities, power and outlets on connect, so onboarding needs less manual setup. And you can be alerted when, say, the `AcDcConverter` temperature on EVSE 1 crosses a threshold (OCA's example), which is useful for highway sites in a Rajasthan summer.

CMS impact: a generic store for component/variable values, provisioning screens that show the device tree, and config mapped across versions. For example, 1.6 `HeartbeatInterval` becomes `OCPPCommCtrlr.HeartbeatInterval`, and `MeterValueSampleInterval` becomes `SampledDataCtrlr.TxUpdatedInterval` ([HashTech mapping](https://hashtech.com/blog/migrating-ocpp-1-6-to-2-0-1)). Check names against the appendix of the spec edition you implement.

## 2. Security profiles 1–3 and certificates

OCPP 2.x defines three security profiles. OCA back-ported them to 1.6J in the "Improved security for OCPP 1.6-J" white paper, whose 4th edition is dated 5 February 2026 ([OCA](https://openchargealliance.org/ocpp-info-whitepapers/ocpp-1-6-security-whitepaper-4th-edition/)).

| Profile | Charger authenticates with | CMS authenticates with | Transport | Use |
|---|---|---|---|---|
| 1 | HTTP Basic (identity + password) | Not authenticated | No TLS | Trusted networks only, e.g. VPN/private APN |
| 2 | HTTP Basic | TLS server certificate | TLS 1.2+ | Common production baseline |
| 3 | TLS client certificate | TLS server certificate | Mutual TLS | Strongest; needs PKI |

*Sources: [tzi.app guide to the 1.6 Security White Paper ed. 4](https://tzi.app/developers/ocpp/1.6/security), [tzi.app guide to OCPP 2.0.1 Part 2, Section A](https://tzi.app/developers/ocpp/2.0.1/security).*

Details your CMS team must get right:

- **TLS rules.** For profile 2 the CMS must support TLS 1.2 or higher only, refuse older TLS/SSL, and not use TLS compression ([tzi.app 2.0.1](https://tzi.app/developers/ocpp/2.0.1/security)).
- **No silent downgrade.** Under the 1.6 white paper, a charger may only drop from profile 3 to 2, and only if `AllowSecurityProfileDowngrade` is enabled. It must never be pushed down to profile 1 over OCPP ([tzi.app 1.6](https://tzi.app/developers/ocpp/1.6/security)).
- **Certificate lifecycle.** 2.0.1 standardises the flows: the charger sends a CSR with `SignCertificate`, the CMS returns the chain with `CertificateSigned`, and roots are installed with `InstallCertificate`. Root types are `CSMSRootCertificate`, `ManufacturerRootCertificate`, `V2GRootCertificate` and `MORootCertificate`. Security events arrive via `SecurityEventNotification` ([mobilityhouse v2.0.1 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py)).
- **Clock first.** A charger with the wrong time cannot validate the server certificate; the white paper suggests NTP, mobile-network time or an installer tool ([tzi.app 1.6](https://tzi.app/developers/ocpp/1.6/security)). Verify time sync at commissioning.
- **Separate endpoints are allowed.** A CMS may use different ports per profile or version, so legacy profile-1 chargers can sit on an isolated endpoint while you upgrade them ([tzi.app 1.6](https://tzi.app/developers/ocpp/1.6/security)).

The MoP line on "extant provisions of cyber security" is not a technical spec, but profile 2 is a defensible minimum for public chargers.

## 3. Transactions: TransactionEvent replaces Start/StopTransaction

This is where most migration bugs come from. In 1.6, transaction data is spread across `StartTransaction`, `StopTransaction`, `MeterValues` and `StatusNotification`. In 2.0.1, all of these are replaced by `TransactionEvent` with `eventType` `Started`, `Updated` or `Ended`. `StatusNotification` remains only for connector availability ([OCA, What is new in 2.0.1](https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf)).

Three changes ripple into your CMS:

1. **The charger owns the transaction ID.** In 1.6 the CMS issues an integer ID, which forces offline chargers to invent temporary IDs and swap them later. In 2.0.1 the station generates a string `transactionId`. Messages no longer have to arrive in order, because each carries a `seqNo` the CMS uses to rebuild the timeline (OCA, same source). Your schema needs string IDs, and gap detection on `seqNo` should become an operations alert.
2. **You decide what a "transaction" is.** `TxCtrlr.TxStartPoint` and `TxStopPoint` accept values such as `EVConnected`, `Authorized`, `PowerPathClosed`, `ParkingBayOccupancy`, `EnergyTransfer` and `DataSigned`. Protocol-C advises using the same start and stop point on a station to avoid "hanging" transactions. For example, start on `EVConnected` but stop on `Authorized` leaves a session open if a driver plugs in and leaves without authorising ([Protocol-C](https://www.protocol-c.com/articles/ocpp-201-transactions/)).
3. **Every event says why.** `TransactionEvent` carries a `triggerReason` (`CablePluggedIn`, `Authorized`, `RemoteStart`, `EVCommunicationLost`, `AbnormalCondition` and others), an `offline` flag, and optional `evse` and `idToken` objects ([mobilityhouse v2.0.1 call.py](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/call.py)). That is far richer dispute data than a 1.6 stop reason.

**Billing implication for India.** If you charge idle fees or apply time-of-day prices, the start and stop points change what "session duration" means. The MoP guidelines set service-charge ceilings by time of day: ₹3.00/₹4.00 per unit for AC and ₹11.00/₹13.00 per unit for DC, solar hours (9 AM–4 PM) vs non-solar hours, valid until 31 March 2028 and subject to annual review ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). A session crossing 4 PM must be split correctly on either version. When hardware moves to 2.0.1 firmware, compare its old behaviour with the new `TxStartPoint` before trusting month-on-month reports ([HashTech](https://hashtech.com/blog/migrating-ocpp-1-6-to-2-0-1)).

Remote commands are renamed too: `RequestStartTransaction` (by EVSE, with a `remoteStartId`) and `RequestStopTransaction`.

## 4. Smart charging profiles

1.6 defines three charging-profile purposes: `ChargePointMaxProfile`, `TxDefaultProfile` and `TxProfile` ([mobilityhouse v1.6 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). 2.0.1 renames the first to `ChargingStationMaxProfile` and adds `ChargingStationExternalConstraints`. That purpose represents limits set from outside the CMS. The limit source can be `EMS`, `SO` (system operator), `CSO` or `Other`, and a charger reports such limits with `NotifyChargingLimit` ([mobilityhouse v2.0.1 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py)). 2.0.1 also adds `GetChargingProfiles` / `ReportChargingProfiles`, so the CMS can read back what is actually installed.

For Indian sites:

- **Housing societies and offices** share one sanctioned load; a local EMS can impose an external constraint the CMS can see instead of fighting.
- **Fleet depots** need departure-based scheduling. With ISO 15118, a CCS2 vehicle can send its charging needs (requested energy mode, departure time, AC/DC parameters) through `NotifyEVChargingNeeds` ([mobilityhouse v2.0.1 datatypes](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/datatypes.py)).
- **Solar-hour pricing** gives a commercial reason to shift fleet charging into 9 AM–4 PM, and profiles automate it.

Software cannot create capacity the transformer lacks, so the site cap must come from the electrical design.

## 5. ISO 15118 hooks (Plug & Charge)

OCA states that "OCPP 2.0.1 fully supports the ISO 15118-2 protocol": Plug & Charge authorisation, installing and updating ISO 15118 certificates, EV charging needs, and schedule renegotiation. Only Plug & Charge was made available to 1.6, through the OCA application note "Using ISO 15118 Plug & Charge with OCPP 1.6" ([OCA, What is new in 2.0.1](https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf)). On the wire, look for `Get15118EVCertificate`, `GetCertificateStatus` (OCSP) and the `eMAID` token type ([mobilityhouse v2.0.1](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/call.py)).

India-specific reality check:

- ISO 15118 needs high-level communication between car and charger. In India that means **CCS2** chargers. A NITI Aayog-hosted report notes that **Bharat AC-001** has no EVSE–EV communication protocol, and **Bharat DC-001** uses CAN-based communication per IEC 61851-24 ([NITI Aayog report](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)). Plug & Charge is not a feature for those fleets.
- Plug & Charge is as much PKI and contracts as protocol: the car identifies itself with certificates ([ISO 15118 overview](https://en.wikipedia.org/wiki/ISO_15118)), so you must agree which roots you trust. Make it a later phase unless a partner asks.

## 6. Display messages and tariffs

The MoP guidelines require public stations to "prominently display" charging rates per unit and applicable service charges, and to show real-time information including charging rates and any additional fees ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

- **In 1.6J**, OCA is blunt: "OCPP 1.6 does not provide any support for the communication of cost or prices." Its California pricing white paper describes custom `DataTransfer` messages (`SetUserPrice`, `RunningCost`, `FinalCost`) that both sides must implement identically ([OCA California Pricing Requirements](https://openchargealliance.org/ocpp-info-whitepapers/ocpp-california-pricing-requirements/)). Many Indian chargers either use a vendor-specific variant or show nothing, and your app becomes the only price display.
- **In 2.0.1**, OCA says the same requirements can be met "with standard messages", needing a single customised message only if the charger has to calculate cost in real time. `SetDisplayMessage` carries a message with priority (`AlwaysFront`, `InFront`, `NormalCycle`), optional start/end times and an optional link to a transaction. The CMS pushes running cost with `CostUpdated` and returns a `totalCost` in the `TransactionEvent` response ([mobilityhouse v2.0.1](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/datatypes.py)). OCA also lists language-specific personal messages, which matters if you want Hindi and English tariff text on the same screen ([OCA, What is new in 2.0.1](https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf)).

Store tariffs as data (energy, time, idle, solar window, GST) so the app, charger screen and OCPI module read one object.

## 7. Firmware and logging

- **Logs.** 1.6 `GetDiagnostics` becomes 2.0.1 `GetLog`, with `logType` either `DiagnosticsLog` or `SecurityLog` ([mobilityhouse v2.0.1 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py)). Store security logs separately.
- **Firmware.** 2.0.1 `UpdateFirmware` carries a firmware object with location, retrieve and install times, plus a signing certificate and signature ([mobilityhouse datatypes](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/datatypes.py)). Status reporting gains states such as `SignatureVerified`, `InvalidSignature`, `InstallVerificationFailed`, `InstallScheduled` and `InstallRebooting`. 1.6 had the shorter `Downloading → Installed` chain, and the 1.6 security extension adds `SignedUpdateFirmware` ([mobilityhouse v1.6 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). Treat `InvalidSignature` as a security incident.
- **Resets.** Hard/Soft becomes `Immediate`/`OnIdle`; `OnIdle` reboots without killing a paying session.

## What about OCPP 2.1?

OCPP 2.1 was released on 23 January 2025. OCA says care was taken so that application logic developed for 2.0.1 "will continue to work in OCPP 2.1", while 1.6 is "not compatible with OCPP 2.1". Both 2.0.1 and 1.6 will continue to be supported ([OCA](https://openchargealliance.org/ocpp-2-1-is-now-available/)). OCPP 2.1 Edition 1 was published by IEC as IEC 63584-210:2025, announced by OCA on 9 December 2025 ([OCA](https://openchargealliance.org/ocpp-2-1-edition-1-is-now-officially-published-by-iec-as-iec-63584-210-2025/)).

Additions most relevant to India: battery swapping support "for two- and three-wheelers", ad hoc payment with secure dynamic QR codes, prepaid-card limits, local cost calculation, ISO 15118-20 bidirectional charging and DER control.

Build your 2.x layer on 2.0.1 concepts now and 2.1 becomes an extension, not a rewrite. Don't buy hardware on a 2.1 promise without testable firmware.

## Which chargers in India speak which version?

We found no public registry of OCPP versions by charger model, so check per model. A sample:

| Charger / source | What is published | Read it as |
|---|---|---|
| Servotech EV catalogue | Most models list "OCPP 1.6"; one 120 kW DC model lists "OCPP 1.6J, upgradable to OCPP 2.0.1" ([Servotech PDF](https://www.servotech.in/catalogues/ev-charging-solutions.pdf)) | 1.6J today; 2.0.1 depends on a firmware release |
| Exicom | A blog lists "Native OCPP 2.0.1 & ISO 15118 interoperability" ([Exicom](https://www.exicom.com/insights/blogs/precision-manufacturing-in-ev-chargers)); a directory reading the Harmony Direct 2.0 datasheet lists OCPP 1.6J ([Ingro Energy](https://ingroenergy.com/directory/product/exicom-harmony-direct-2-0-60-120-kw)) | Confirm the exact model and firmware build |
| Bharat AC-001 / DC-001 class | OCPP to CMS; no EV comms on AC-001, CAN on DC-001 ([NITI Aayog report](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)) | Usually 1.6J; no ISO 15118 |

Before ordering, ask for the 2.0.1 firmware version and release notes, the functional blocks and security profiles implemented, whether a unit can switch between 1.6J and 2.0.1, and any OCA certificate (2.0.1 defines a Core certification profile plus extended ones, per [OCA](https://openchargealliance.org/wp-content/uploads/2024/01/new_in_ocpp_201-v10.pdf)).

Then test against your CMS.

## Designing a dual-stack CMS

The pattern that holds up is **a version adapter per connection, in front of a version-neutral domain model built on 2.0.1 concepts**.

1. **Negotiate the version at the handshake.** One endpoint can accept both `ocpp1.6` and `ocpp2.0.1`. Record the negotiated version on the connection ([OT Fabric](https://otfabric.io/docs/protocols/ocpp/)).
2. **Model the domain on 2.0.1.** Use station → EVSE → connector, string transaction IDs and typed tokens (2.0.1 types include `ISO14443` RFID, `Central`, `eMAID`, `MacAddress`, `KeyCode`). A 1.6 connector maps to an EVSE with one connector. Going the other way loses information ([HashTech](https://hashtech.com/blog/migrating-ocpp-1-6-to-2-0-1)).
3. **Adapters emit domain events.** A 1.6 `StartTransaction` and a 2.0.1 `TransactionEvent(Started)` both become "session started". Billing, UPI reconciliation, OCPI and analytics never see protocol messages.
4. **Commands go back through the same adapter.** "Start on EVSE 2" becomes `RemoteStartTransaction` or `RequestStartTransaction`.
5. **Keep configuration logical.** "Meter interval 60 s" renders as a 1.6 key or a 2.0.1 variable per station.
6. **Don't fake it.** Translating 2.0.1 into pseudo-1.6 messages for an old core works in a demo, then breaks on station-generated IDs, multi-connector EVSEs and the device model ([HashTech](https://hashtech.com/blog/migrating-ocpp-1-6-to-2-0-1)).

Thousands of long-lived WebSockets also need sticky routing, graceful redeploys and per-version metrics, which is as much [DevOps work](https://thetrifusion.in/services/devops) as protocol work.

## A migration plan in phases

1. **Inventory** every charger: model, firmware, OCPP version, security profile, connectivity.
2. **Refactor the domain while still on 1.6** (string IDs, EVSE layer, tariff-as-data). Low risk, most of the work.
3. **Build the 2.0.1 core:** boot, authorisation, transactions, remote control, availability. Enough to charge and bill.
4. **Security:** move legacy chargers to profile 2, automate certificates, alert on security events.
5. **Pilot one site** on 2.0.1 hardware; watch `seqNo` gaps, status accuracy and bills against the meter.
6. **Expand:** monitoring, smart charging, display and cost, then ISO 15118 if a partner needs it.
7. **Upgrade field units selectively,** only when idle, with re-provisioning and a rollback path ([HashTech](https://hashtech.com/blog/migrating-ocpp-1-6-to-2-0-1)).

## Migration checklist

- [ ] CMS accepts `ocpp1.6` and `ocpp2.0.1` subprotocols and logs the negotiated one
- [ ] `seqNo` gap detection and offline-transaction replay tested
- [ ] `TxStartPoint` / `TxStopPoint` set identically across the network and documented for finance
- [ ] Solar/non-solar tariff split tested on sessions crossing 9 AM and 4 PM
- [ ] Security profile 2 minimum on public chargers; TLS 1.2+; no profile-1 downgrade path
- [ ] Certificate issuance and renewal (`SignCertificate` / `CertificateSigned`) automated, with expiry alerts
- [ ] Charger time sync verified at commissioning
- [ ] Device-model report stored; key monitors configured (temperature, faults)
- [ ] Smart charging: site cap from the electrical design; `ChargingStationExternalConstraints` handled
- [ ] Price display: 1.6 vendor extension documented; 2.0.1 `SetDisplayMessage` and `CostUpdated` live
- [ ] Separate pipelines for diagnostics and security logs
- [ ] Signed firmware rollout staged by model; `InvalidSignature` raises an incident
- [ ] OCPI EVSE IDs checked if they were derived from 1.6 connector numbers

## Where TheTriFusion fits

TheTriFusion is a Jaipur software studio: we build the CMS, driver apps and integrations, not chargers. Our scope covers OCPP 1.6J and 2.0.1 (device model, security profiles, TransactionEvent path) and OCPI 2.2.1, built to the published specs and tested against your charger models. That is **not an Open Charge Alliance certification**. Published plans start at ₹4,50,000 ex-GST ([EV charging CMS & app](https://thetrifusion.in/services/ev-charging-app-development)).

For a live example, see the [PlugOne case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform). TheTriFusion built PlugOne's iOS, Android and web clients and a CMS/CSMS for operators, with OCPP for direct charger connection and OCPI roaming through the ChargeIndia hub. The case study lists Ecoplug, Sonic and ChargeMOD as tested or integrated.

## FAQ

### Is OCPP 2.0.1 backward compatible with 1.6J?

No. OCA states that OCPP 1.6 and 2.0.1 are not compatible, and that 2.0.1 is not an incremental extension of 1.6. A CMS needs separate handlers, or one endpoint that negotiates the version per charger.

### Can I add security profiles to my existing 1.6J chargers?

Often, if the firmware implements OCA's "Improved security for OCPP 1.6-J" white paper (4th edition, February 2026), which adds the three profiles, security logging and signed firmware. Ask your vendor.

### Should a new Indian CPO buy only OCPP 2.0.1 chargers?

Prefer 2.0.1-capable or upgradable chargers, but plan to run both: many models sold in India still list 1.6J. Your CMS should not force a hardware choice.

### Do I need OCPP 2.0.1 for Plug & Charge?

2.0.1 fully supports ISO 15118-2, including certificate management. 1.6J can do Plug & Charge only through an OCA application note. In India this applies to CCS2 chargers, not Bharat AC-001.

### Should we skip 2.0.1 and go straight to OCPP 2.1?

2.0.1 logic is designed to keep working in 2.1, so the work isn't wasted. Move when your chargers ship tested 2.1 firmware and you need features like battery swapping or bidirectional charging.

### Does the version change how we bill sessions?

It can. Configurable start and stop points may change session duration and idle time versus the same charger on 1.6. Reconcile against the meter during the pilot.

## Talk to us

Planning a mixed 1.6J/2.0.1 fleet or onboarding a new charger model? We can review your CMS and charger list and scope the work. WhatsApp or call **+91 63781 33780**, or [get a quote for EV charging CMS & app development](https://thetrifusion.in/services/ev-charging-app-development).

*Written by TheTriFusion team, Jaipur. Published 30 November 2026. Specs and rules change; check current OCA, Ministry of Power/BEE and vendor documents before design decisions.*
