---
title: "EVSE Controller Basics: Control Pilot to OCPP (India)"
meta_description: "How an EVSE controller works: IEC 61851 control pilot states A–F, proximity, contactor, RCD, metering, and how firmware reports to the CMS over OCPP."
slug: "evse-controller-control-pilot-ocpp-guide-india"
date: "2026-11-29"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/devops"
  - "https://thetrifusion.in/services/mobile-app-development"
target_query: "EVSE controller control pilot OCPP"
sources:
  - "https://www.ti.com/lit/ug/tidufe6a/tidufe6a.pdf"
  - "https://www.ti.com/lit/ug/tiduf04a/tiduf04a.pdf"
  - "https://www.ti.com/lit/an/slvaei6b/slvaei6b.pdf"
  - "https://en.wikipedia.org/wiki/SAE_J1772"
  - "https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec62955%7Bed1.0%7Db.pdf"
  - "https://evsensepower.com/guides/iec-62955-rdc-dd-explained/"
  - "https://everest.github.io/nightly/explanation/hardware-architecture.html"
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/messages.py"
  - "https://en.wikipedia.org/wiki/ISO_15118"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# EVSE Controller Basics: From the Control Pilot to OCPP

**Short answer:** An EVSE controller is the small computer inside a charger. It runs the IEC 61851 control pilot handshake, reads the cable's proximity resistor, closes the contactor only when it is safe, watches the RCD and the energy meter, and reports all of it to a CMS over OCPP. TheTriFusion builds the CMS and app side that this firmware talks to.

Every status your CMS shows, like "Charging", "SuspendedEV" or "Faulted", starts as a voltage on one wire inside the charger. Backend teams that don't understand that wire misread sessions and bill the wrong energy. This guide follows a session from the pilot pin to the OCPP message, for CPOs, charger OEMs and product teams in India building or buying [EV charging management software (CMS & app)](https://thetrifusion.in/services/ev-charging-app-development). We cover AC (Mode 3) charging in depth, then where DC, Bharat AC-001 and Light EV chargers differ.

## What an EVSE controller actually does

"EVSE" (electric vehicle supply equipment) is the charger. Its controller decides when power may flow, and in a modern AC charger it covers six jobs:

1. **Control pilot (CP):** a ±12 V, 1 kHz PWM signal that reads the vehicle's state.
2. **Proximity pilot (PP):** a resistor in the plug that gives the cable's current rating.
3. **Contactor drive:** switches mains to the outlet and checks the contacts really opened.
4. **Residual current protection:** cuts power on AC or DC leakage.
5. **Metering:** reads an energy meter for billing.
6. **Backend link:** an OCPP client to the charging station management system (CSMS, usually called the CMS in India).

Texas Instruments' EVSE front-end controller reference design shows this layout: a microcontroller generates the pilot PWM and reads CP and PP through ADC pins, with separate blocks for residual current detection, metering, RFID and Ethernet or wireless links ([TI TIDUFE6A](https://www.ti.com/lit/ug/tidufe6a/tidufe6a.pdf)).

### Two computers, not one

Serious designs use two layers. The open-source EVerest charging stack explains why: "the high-level Linux controller cannot guarantee timings or even that it is running at all" ([EVerest hardware architecture](https://everest.github.io/nightly/explanation/hardware-architecture.html)). So:

- A **safety microcontroller** drives the pilot and reads states A–F. It closes the contactor only when the software requests it *and* its own check passes (for example, CP in state C and no over-temperature on the connector's PT1000 sensor). It opens the contactor on CP leaving state C, over-temperature, loss of earth or other critical faults, without waiting for Linux.
- A **high-level controller**, usually embedded Linux, runs session logic, authorisation, metering, the OCPP client and firmware updates.

This matters to backend teams: `RemoteStopTransaction` only asks the Linux side to request a stop, while the safety MCU can end a session on its own at any time. Your session model has to allow both.

## The flow: from pilot pin to driver app

Here is the signal path for a typical OCPP-connected AC charger:

```
EV on-board charger
   │  CP (±12 V PWM) · PP (resistor) · PE (earth)
   ▼
Safety MCU ── pilot states A–F, PP read, contactor interlock,
   │          RCD / weld / over-temperature trips
   │  UART / SPI / CAN
   ▼
High-level controller (Linux) ── session logic, RFID/QR auth,
   │          energy meter (Modbus), OCPP client, OTA agent
   │  OCPP-J: JSON over WebSocket + TLS (4G / Wi-Fi / Ethernet)
   ▼
CMS / CSMS ── chargers, sessions, tariffs, smart charging, alerts
   ├──► Driver app / web (REST, push)
   └──► Roaming partners and hubs (OCPI)
```

## Control pilot: IEC 61851 states A to F

The charger drives the pilot wire through a 1 kΩ resistor. The vehicle loads it through a diode with 2.74 kΩ when connected, adding 1.3 kΩ in parallel when it wants energy ([TI TIDUFE6A](https://www.ti.com/lit/ug/tidufe6a/tidufe6a.pdf)). The resulting voltage tells the charger the state.

| State | Pilot high level | Pilot low level | Signal | Meaning |
|---|---|---|---|---|
| A | +12 V | — | DC | No vehicle connected |
| B1 | +9 V | — | DC | Vehicle connected, EVSE not ready to supply |
| B2 | +9 V | −12 V | 1 kHz PWM | Vehicle connected, EVSE ready, PWM advertises current |
| C | +6 V | −12 V | 1 kHz PWM | Vehicle requests energy, charging |
| D | +3 V | −12 V | 1 kHz PWM | Charging with ventilation required |
| E | 0 V | 0 V | — | Error (short, no power) |
| F | — | −12 V | — | EVSE unavailable / unknown error |

*Source: TI EVSE front-end controller reference design, Table 2-3 ([TIDUFE6A](https://www.ti.com/lit/ug/tidufe6a/tidufe6a.pdf)); the same nominal levels and resistances appear in the [SAE J1772 summary](https://en.wikipedia.org/wiki/SAE_J1772), which shares its pilot signalling with IEC 61851-1.*

A normal session goes A → B1 → B2 → C → B → A, and the contactor should be closed only in C. The negative half of the PWM is a safety check: the vehicle's diode blocks it, so significant current there is treated as a fault ([SAE J1772](https://en.wikipedia.org/wiki/SAE_J1772)).

State D is a leftover from batteries that vented gas while charging; modern sealed lithium-ion packs don't request it, but firmware must still handle it.

### PWM duty cycle = maximum current

On AC, the pilot's duty cycle tells the car the most current it may draw. TI's design gives the relationship:

- **10% to 85% duty (6 A to 51 A):** duty cycle (%) = amps ÷ 0.6
- **85% to 96% duty (51 A to 80 A):** duty cycle (%) = amps ÷ 2.5 + 64
- **5% duty:** high-level digital communication is required (ISO 15118 over HomePlug Green PHY powerline on the pilot wire)

([TI TIDUFE6A](https://www.ti.com/lit/ug/tidufe6a/tidufe6a.pdf))

**Why this matters to software:** duty cycle is the knob smart charging turns. When your CMS limits a 32 A connector to 10 A over OCPP, firmware drops the PWM from about 53.3% to 16.7%, and the car follows. It can only go down from the hardware maximum, which TI says is "typically set as a permanent value in the firmware". Store each connector's hardware maximum in the CMS and never send a profile above it.

## Proximity pilot: what cable is plugged in

On untethered chargers, a resistor between PP and PE in the cable plug tells the controller the cable's rating:

| Cable rating | Resistor (Rc) | EVSE interpretation range |
|---|---|---|
| 13 A | 1.5 kΩ | 1–2.7 kΩ |
| 20 A | 680 Ω | 330 Ω–1 kΩ |
| 32 A | 220 Ω | 150–330 Ω |
| 63 A three-phase / 70 A single-phase | 100 Ω | 50–150 Ω |

*Source: [SAE J1772 / IEC 62196 proximity values](https://en.wikipedia.org/wiki/SAE_J1772).*

Firmware should advertise the lowest of charger rating, cable rating, smart-charging limit and site limit, so a 32 A charger with a 20 A cable advertises 20 A at most.

## Contactor, relay and weld detection

**Fail open.** The contactor connects the car to mains. TI's AC Level 2 platform design notes relays may be held closed for hours, but "if something fails in the control system, the relays must fail open" ([TI TIDUF04A](https://www.ti.com/lit/ug/tiduf04a/tiduf04a.pdf)).

**Check every opening.** Contacts can weld shut, leaving the plug live. TI's reference design monitors each phase and neutral at the contactor output and raises a fault input on the MCU if voltage is present after opening ([TI TIDUF04A](https://www.ti.com/lit/ug/tiduf04a/tiduf04a.pdf)). TI's design-considerations note says this check should happen "every time the relay is opened" ([TI SLVAEI6B](https://www.ti.com/lit/an/slvaei6b/slvaei6b.pdf)).

For the CMS, a welded contactor is a hard fault: the connector goes `Faulted` (OCPP 1.6 has a `PowerSwitchFailure` error code), leaves the app's available list, and a field visit is raised, not a remote reset.

## RCD and DC leakage: the 6 mA rule

On-board chargers can leak smooth DC to earth, which can blind a Type A RCD. IEC 62955's introduction gives the accepted measures for Mode 3 charging points: either an **RCD Type B**, or an **RCD Type A plus equipment that switches off the supply if DC fault current exceeds 6 mA**. IEC 62955 defines that equipment as an RDC-DD (residual direct current detecting device) ([IEC 62955 preview](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec62955%7Bed1.0%7Db.pdf)).

An **RDC-PD** has its own contacts, usually on a DIN rail. An **RDC-MD** is a sensor that tells the charger's own contactor to open. That is the usual choice inside wallboxes, and it means the controller knows why the session stopped and can report it ([EVsense guide](https://evsensepower.com/guides/iec-62955-rdc-dd-explained/)).

EVerest adds that if the main contactor also does RCD switch-off, IEC 62955 requires a 4-pole relay ([EVerest hardware architecture](https://everest.github.io/nightly/explanation/hardware-architecture.html)).

On the software side, keep residual-current trips (often reported with OCPP 1.6's `GroundFailure` code) separate from generic `OtherError`, so operations can tell site wiring, vehicle and charger problems apart.

## Metering: where billing data starts

The high-level controller reads an energy meter (often over Modbus RS-485) and sends readings to the CMS. In OCPP 1.6 the key measurand is `Energy.Active.Import.Register`, a cumulative kWh register. Others include `Power.Active.Import`, `Current.Import`, `Current.Offered`, `Voltage`, `Temperature` and `SoC` ([OCPP 1.6 enums, mobilityhouse/ocpp](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)).

CMS-side rules:

- **Bill from register deltas.** Stop reading minus start reading of the cumulative register is the session energy; interval values are for charts.
- **Store raw meter values with timestamps.** GST invoice and wallet disputes are settled with raw data.
- **Handle offline sessions.** If 4G drops, firmware should queue messages and replay them in order; the CMS must accept late messages and close the session with the right energy.
- **Compare `Current.Offered` with `Current.Import`.** If the charger offers 16 A and the car draws 6 A, the car is limiting itself. That is not a fault.

## How firmware talks to the backend: OCPP

The Ministry of Power's 2024 guidelines define OCPP as "an open protocol used for communication between EVSE and the Charger Management system" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). The Open Charge Alliance lists OCPP 1.6 (2015), 2.0.1 (2020) and 2.1 (2025), notes that 1.6 and 2.0.1 are not compatible, and that 2.0.1 edition 3 became IEC 63584 in 2024 ([Open Charge Alliance](https://openchargealliance.org/protocols/open-charge-point-protocol/)).

### OCPP-J in one paragraph

The charger opens a WebSocket to the CMS and exchanges JSON arrays. A request is `[2, "<uniqueId>", "<Action>", {payload}]`, a success response is `[3, "<uniqueId>", {payload}]`, and an error is `[4, ...]` (message types Call = 2, CallResult = 3, CallError = 4, as implemented in the [mobilityhouse/ocpp library](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/messages.py)). The charger sends `BootNotification`, `Heartbeat`, `StatusNotification`, `MeterValues` and transaction messages; the CMS sends remote start/stop, `SetChargingProfile`, `Reset` and firmware updates.

### Mapping pilot states to OCPP status

Most integration bugs live here. OCPP 1.6 connector statuses are: `Available`, `Preparing`, `Charging`, `SuspendedEV`, `SuspendedEVSE`, `Finishing`, `Reserved`, `Unavailable`, `Faulted` ([OCPP 1.6 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). OCPP 2.0.1 splits this: connector status is `Available`, `Occupied`, `Reserved`, `Unavailable` or `Faulted`, and detail moves to the transaction's charging state: `EVConnected`, `Charging`, `SuspendedEV`, `SuspendedEVSE`, `Idle` ([OCPP 2.0.1 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py)).

A typical mapping firmware teams implement (vendors differ, so test each model):

| Physical situation | Pilot state | OCPP 1.6 status | OCPP 2.0.1 |
|---|---|---|---|
| Nothing plugged in | A | Available | Available, no transaction |
| Plugged in, not yet authorised | B1 | Preparing | Occupied; EVConnected |
| Authorised, PWM on, car not drawing yet | B2 | SuspendedEV (in a transaction) | Occupied; SuspendedEV |
| Car drawing energy | C | Charging | Occupied; Charging |
| Charger limits to 0 A (smart charging or site cap) | C or B, PWM limited | SuspendedEVSE | Occupied; SuspendedEVSE |
| Car full or paused | C → B | SuspendedEV | Occupied; SuspendedEV |
| Session stopped, plug still in | B | Finishing | Occupied; transaction ended |
| Pilot short, RCD trip, weld, over-temperature | E / F or interlock | Faulted + error code | Faulted |

Two consequences for your CMS. First, **`SuspendedEV` is not a fault**: usually the car is full or its battery system paused, so don't alert or auto-refund on it. Second, **error codes carry the diagnosis**. OCPP 1.6 defines codes such as `ConnectorLockFailure`, `EVCommunicationError`, `GroundFailure`, `HighTemperature`, `OverCurrentFailure`, `OverVoltage`, `UnderVoltage`, `PowerMeterFailure` and `PowerSwitchFailure` ([OCPP 1.6 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). Store them per connector with timestamps: a site logging `UnderVoltage` every evening has a supply problem, not a charger defect.

### Smart charging reaches the PWM

OCPP 1.6 defines three charging-profile purposes: `ChargePointMaxProfile` (whole-charger cap), `TxDefaultProfile` (default for new sessions) and `TxProfile` (one live session) ([OCPP 1.6 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). On AC, firmware takes the lowest active limit and converts it to a duty cycle with the formulas above. So "dynamic load balancing" on an AC site is really the CMS deciding duty cycles across connectors, within the site's sanctioned load.

### Remote start, stop and firmware updates

- **Remote start** needs the plug in (state B). If the driver taps "Start" first, firmware may wait for a connection timeout, so the app needs a clear "plug in now" step.
- **Remote stop** ends the transaction: PWM off or contactor open via the safety MCU, then a stop message with the final meter reading.
- **Firmware updates:** OCPP 1.6 firmware status values run `Downloading → Downloaded → Installing → Installed`, with `DownloadFailed` and `InstallationFailed` for errors ([OCPP 1.6 enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). Don't update during an active transaction, and stage rollouts by model.

## DC chargers, Bharat AC-001 and Light EVs: what changes in India

India's charger mix is wider than Type 2 AC, and the backend contract changes with it.

### What the 2024 guidelines list

Annexure I of the Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* lists the BIS standards for chargers ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

| Charger type (MoP Annexure I) | Capacity | EV–EVSE communication listed | What it means for the controller |
|---|---|---|---|
| Light EV AC charge point (2W, 3W, 4W M1) | Up to 7 kW | Bluetooth Low Energy (IS-17017-22-1; IS-60309 socket) | Listed vehicle link is BLE, not a PWM pilot |
| Light EV DC charge point (2W, 3W) | Up to 12 kW | CAN (IS-17017-25; IS-17017-2-6 connector) | DC power stage, CAN dialogue with the vehicle |
| Light EV AC/DC combo (2W, 3W) | Up to 7 kW AC / 12 kW DC | IS-17017-31; IS-17017-2-7 connector | Combined AC and DC handling |
| Parkbay AC charge point (3W, 4W M1) | 11 kW / 22 kW | IS-17017-1; IS-15118 [PLC]; IS-17017-2-2 connector | Type 2–style AC with control pilot, PLC for high-level communication |
| DC charging (4W M1, buses, trucks) | 50–250 kW | IS-17017-24 [CAN] or IS-15118 [PLC]; IS-17017-2-3 connector | DC charging with digital vehicle communication |
| DC high power (e-bus, trucks) | 250–500 kW | IS-17017-24 [CAN] or IS-15118 [PLC]; IS-17017-2-3 connector | As above, higher power |

The guidelines require chargers to follow these Indian Standards, with each EVSE model type-tested at an NABL-accredited lab and safety per the CEA's "Measures relating to Safety and Electric Supply" Regulations 2023. On protocols the wording is softer: "Open Standards are recommended", public CPOs "may adopt" UEI, OCPP, OCPI or OpenADR, and protocols "must be compliant to extant provisions of cyber security" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). In practice, OCPP is usually required by a tender or network contract.

### Bharat AC-001 and DC-001

NITI Aayog's 2023 report on charging infrastructure describes Bharat AC-001 as using IEC 60309 sockets "without communication protocols between EVSE and EV", with OCPP used between the EVSE and the CMS. Its table lists three 230 V single-phase outputs at 15 A each. Bharat DC-001 uses CAN communication based on IEC 61851-24 and the GB/T 20234.3 connector, with 48/60/72 V outputs ([NITI Aayog 2023](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)).

For backend teams this is a big difference. With no pilot on an AC-001 socket, the controller can't tell "connected but not charging" from "nothing plugged in"; current flow is the only evidence. Idle detection, auto-stop and "no energy" refund logic must differ from Type 2. On DC chargers the vehicle controls current over CAN or PLC, so `SoC` can be reported as a meter value, which AC chargers usually can't do.

### Plug & Charge

ISO 15118 Plug & Charge lets the car identify itself with certificates, with no app or RFID card ([ISO 15118](https://en.wikipedia.org/wiki/ISO_15118)). OCA lists ISO 15118 support among OCPP 2.0.1's additions, and OCPP 2.1 adds ISO 15118-20 with bidirectional power transfer ([Open Charge Alliance](https://openchargealliance.org/protocols/open-charge-point-protocol/)). If Plug & Charge is on your roadmap, pick OCPP 2.0.1+ firmware with a 15118 stack and plan certificate management early.

## Firmware–CMS integration checklist

Run this before onboarding a new charger model onto your CMS.

- [ ] **Identity and limits:** store vendor, model, serial and firmware from `BootNotification`, plus each connector's maximum current.
- [ ] **Status mapping:** walk the plug through A → B → C → B → A and confirm each OCPP status matches the table above for this model.
- [ ] **Error codes:** trigger an RCD test and an emergency stop; check the codes that arrive.
- [ ] **Meter values:** confirm `Energy.Active.Import.Register` is cumulative, in the declared unit, with start and stop values.
- [ ] **Offline behaviour:** cut 4G mid-session, restore it, and confirm queued messages replay in order and the session bills correctly.
- [ ] **Remote commands:** remote start (with plug in and without), remote stop, unlock connector, soft and hard reset.
- [ ] **Smart charging:** send a `TxProfile` lowering current; confirm the car's draw drops (measured, not just acknowledged).
- [ ] **Firmware update:** stage on one unit; confirm status notifications.
- [ ] **Security:** TLS on the WebSocket and rotatable per-charger credentials.
- [ ] **India specifics:** for AC-001 or LEV sockets, confirm how "plugged in" is inferred, and that app copy doesn't promise status the hardware can't detect.

## Where TheTriFusion fits

TheTriFusion is a Jaipur software company. We don't make charger hardware or controller boards; we build the CMS, driver apps and integrations that charger firmware connects to.

In our [PlugOne case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), TheTriFusion built iOS, Android and web clients (charger map, charging-status tracking, session management) and a CMS/CSMS for operators. Chargers connect over OCPP; roaming runs over OCPI through the ChargeIndia hub, and the case study lists integration with Ecoplug, Sonic and ChargeMOD. Keeping hardware on OCPP and roaming on OCPI means the product isn't locked to one charger vendor's API.

A CMS project usually spans protocol engineering, the driver app (see [mobile app development](https://thetrifusion.in/services/mobile-app-development)) and infrastructure that keeps long-lived WebSocket connections healthy ([DevOps and cloud](https://thetrifusion.in/services/devops)). Published EV charging CMS & app plans start at ₹4,50,000 ex-GST.

## FAQ

### What is the difference between an EVSE controller and a CMS?

The EVSE controller is the firmware and electronics inside the charger: pilot handshake, contactor, protection and metering. The CMS (or CSMS) is cloud software managing many chargers over OCPP: sessions, tariffs, users, alerts and smart charging.

### What do control pilot states A to F mean?

Pilot voltage levels: A (+12 V) is no vehicle, B (+9 V) is vehicle connected, C (+6 V) is charging, D (+3 V) is charging with ventilation, E (0 V) is an error, and F (−12 V) means the EVSE is unavailable. The contactor should be closed only in state C (or D where ventilation is provided).

### Is OCPP mandatory for EV chargers in India?

Not under the Ministry of Power's 2024 guidelines, which recommend open standards and say public CPOs "may adopt" OCPP, OCPI, UEI or OpenADR. Tenders and network contracts often require it, and BIS compliance for the charger is required.

### Can a Bharat AC-001 charger report whether a vehicle is plugged in?

Not through a pilot signal. NITI Aayog notes that AC-001 has no EVSE–EV communication protocol, so the controller can only infer a vehicle from current flow. CMS logic for idle detection and auto-refunds has to account for that.

### Which OCPP version should a new charger network choose?

OCA describes OCPP 1.6 as widely implemented, while 2.0.1 adds device management, better transactions, security and ISO 15118 support, and 2.1 builds on it. With mixed fleets, many CPOs need a CMS that speaks both.

### Do I need an RCD Type B for an AC charger?

You need protection against DC leakage above 6 mA: either a Type B RCD, or a Type A RCD plus a 6 mA DC detection device (RDC-DD), often built into the charger. Follow the installation manual and CEA rules, with a qualified electrician's sign-off.

## Talk to us

If you are building a charging network, or connecting a new charger model to an existing backend, we can help with the CMS, apps and integration testing. WhatsApp or call **+91 63781 33780**, or [request a quote for EV charging CMS & app development](https://thetrifusion.in/services/ev-charging-app-development).

*Written by TheTriFusion team, Jaipur. Published 29 November 2026. Standards change; check the latest BIS, CEA and Ministry of Power documents and your charger vendor's documentation before making design decisions.*
