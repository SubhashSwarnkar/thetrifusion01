---
title: "DC Fast Charger Components: 30–120 kW Guide India"
meta_description: "Inside a 30/60/120 kW DC charger: power modules, contactors, IMD, CCS2 cable, gun power sharing, CableCheck to CurrentDemand, heat derating and OCPP data."
slug: "dc-fast-charger-components-india-60kw-120kw"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "DC fast charger components / 60 kW DC charger India how it works"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge"
  - "https://mecofe.com/blog/ccs-dc-energy-transfer-and-ocpp"
  - "https://typhoon-hil.com/documentation/typhoon-hil-software-manual/References/din70121_protocol.html"
  - "https://www.omnionpower.com/assets/pdfs/windchill/data-sheet/ev100_ds.pdf"
  - "https://zenergize.in/documents/DC%2060%20DG.pdf"
  - "https://zenergize.in/products/dc-charger/120kw"
  - "https://www.phoenixcontact.com/en-gb/products/dc-charging-cable-charx-st2c-dc200-50mcs00p-1674670"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://en.wikipedia.org/wiki/IP_code"
  - "https://mausam.imd.gov.in/pdfs/heatcolduser/FAQ_heat_wave.pdf"
---

# DC Fast Charger Components: How a 30, 60 or 120 kW Unit Works in India

**Short answer:** A DC fast charger is a pool of rectifier modules (30 kW blocks are one common size) feeding DC contactors, an insulation monitor, a temperature-sensed CCS2 cable, an energy meter and a controller that talks to the car and, over OCPP, to the back office. TheTriFusion builds the software side: the CSMS and apps that watch those parts.

The nameplate kW tells you how much rectifier is in the box, not what a given car will get, how two guns split it, or what happens at 2 pm in a Rajasthan May. This guide opens the cabinet for buyers, site engineers and back-office teams. For the software side, see our [EV charging app and CSMS development](https://thetrifusion.in/services/ev-charging-app-development) work. This post is DC only; for AC control-pilot basics see our [EVSE controller and control pilot guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india), and for how the car's own charging curve limits speed see [EV charging time: kW, kWh and the charging curve](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve).

## The power path in one picture

```
 415 V 3-phase LT supply
        │
 [MCCB / surge protection (Type 1+2) / RCD]
        │
 [AC energy meter]  ← e.g. Zenergize lists an input AC meter
        │
 ┌──────┴───────────────────────────────┐
 │  Power modules (AC→DC, isolated)     │   e.g. 4 × 30 kW for 120 kW
 │  PFC stage → isolated DC/DC stage    │   controlled over CAN
 └──────┬───────────────┬───────────────┘
        │  module-to-gun switching (contactor matrix)
   ┌────┴────┐     ┌────┴────┐
   │ IMD     │     │ IMD     │  insulation monitor per output
   │ DC+ /DC−│     │ DC+ /DC−│  output contactors per gun
   │ contact.│     │ contact.│
   └────┬────┘     └────┬────┘
   [DC meter?]     [DC meter?]   optional, needed for per-gun billing
        │               │
   CCS2 gun A      CCS2 gun B   cable with Pt1000 sensors, CP/PP pins
        │               │
   car contactors  car contactors  → battery
 
 Charger controller: SECC (DIN 70121 / ISO 15118 over PLC) + module CAN
 + HMI + RFID/QR + OCPP modem (4G / Ethernet / Wi-Fi) → CSMS
```

## Component by component

| Component | What it does | What to check on the datasheet | What the CSMS should see |
|---|---|---|---|
| Power modules (rectifiers) | Convert grid AC to isolated, regulated DC. A common block is 30 kW, 150–1000 V, 100 A max, for example the [OmniOn EV100H3N1K](https://www.omnionpower.com/assets/pdfs/windchill/data-sheet/ev100_ds.pdf) | Constant-power voltage window, max current, derating temperature, efficiency, hot-swap | Module faults (via vendorErrorCode), output power vs offered |
| DC contactors | Connect and isolate each gun's DC+ and DC−; in shared designs, also route modules to guns | Rated DC voltage/current, welding detection, auxiliary feedback contacts | `PowerSwitchFailure` events, count of emergency opens |
| Insulation monitoring device (IMD) | Watches resistance from DC+ and DC− to earth before and during charging; the device family is defined by IEC 61557-8 ([mecofe](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge)) | Self-test, symmetric-fault detection, which IEC 61851-23 edition it follows | `GroundFailure` / vendor codes, CableCheck failure rate |
| CCS2 cable and gun | Carries DC current, PE, control pilot and proximity pins; temperature sensors in the DC pins | Rated current at what ambient, natural vs liquid cooling, sensor type, IP when mated | Cable temperature (`Temperature`, location `Cable`), derating events |
| Energy meter | Billing figure for the session | AC-side or DC-side, per gun or per cabinet | `Energy.Active.Import.Register` per connector |
| HMI and authentication | Touch screen, RFID, QR, emergency stop | Screen size, sunlight readability, languages | Reader faults (`ReaderFailure`) |
| Controller and modem | Runs the vehicle protocol (SECC), module control, OCPP | OCPP 1.6J or 2.0.1, ISO 15118 / DIN SPEC 70121, 4G and Ethernet | Heartbeat, firmware version, offline gaps |

As one example of a published Indian spec sheet (we have not tested this hardware; not an endorsement or recommendation), Zenergize's [60 kW dual-gun datasheet](https://zenergize.in/documents/DC%2060%20DG.pdf) lists 100–1000 Vdc, 200 A per gun, dynamic power sharing, an input AC meter, IP55, forced-air cooling, DIN SPEC 70121/ISO 15118 and OCPP 1.6J/2.0.1. Its [120 kW page](https://zenergize.in/products/dc-charger/120kw) lists 250 A per gun and >95.5% efficiency. Other makers' sheets will differ; compare them line by line.

## Power modules: why the voltage window matters more than the kW

The 30 kW module above holds constant power of 30 kW only from 300 V to 1000 V, with a 100 A ceiling ([OmniOn datasheet](https://www.omnionpower.com/assets/pdfs/windchill/data-sheet/ev100_ds.pdf)). Below 300 V it is current-limited. That single line is one hardware reason behind "why is my 60 kW charger giving 40 kW?" complaints; the car's own curve and battery temperature are the others, covered in our [charging time guide](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve).

**Worked example: one module at three pack voltages**

| Pack voltage | Current limit × voltage | Power limit | What one module can give |
|---|---|---|---|
| 250 V | 100 A × 250 V = 25 kW | 30 kW | **25 kW** (current-limited) |
| 400 V | 100 A × 400 V = 40 kW | 30 kW | **30 kW** (power-limited) |
| 800 V | 100 A × 800 V = 80 kW | 30 kW | **30 kW** (power-limited) |

The same logic applies at the gun (our arithmetic on the datasheet figure). With Zenergize's 250 A per gun, a 400 V pack can draw at most 250 A × 400 V = 100 kW, even with all 120 kW free; full 120 kW needs 480 V or more. And the car's battery management system sets its own charging curve, which can be lower still.

Also read on the module datasheet:

- **Derating point.** The OmniOn module gives full 30 kW at 55 °C and derates above that. It also derates if its internal PFC stage reaches 98 °C (at 2.5 kW per °C) or its DC/DC stage reaches 106 °C (at 1.25 kW per °C).
- **Discharge behaviour.** The same module brings its output below 60 V within 900 ms of a CAN stop command, and passive discharge takes it below 60 V within 240 seconds. This matters for the end of every session (see below).
- **Fault reporting.** Module faults go to the controller over CAN and firmware is remotely upgradable. Whether faults reach *your* CSMS depends on the maker's OCPP mapping.

## Two guns, one pool: how power sharing works

A "120 kW dual-gun" charger is normally one pool of modules and a switching network between modules and guns. With four 30 kW modules:

```
 Only gun A in use:        M1 M2 M3 M4 ──► Gun A   (up to 120 kW, limited by gun current)
 Both guns in use (even):  M1 M2 ──► Gun A ;  M3 M4 ──► Gun B   (60 + 60)
 Uneven demand:            M1 M2 M3 ──► Gun A ; M4 ──► Gun B    (90 + 30)
```

What the controller does:

1. Each car sends a target current and voltage many times a second (the CurrentDemand loop, below).
2. The controller converts each request into kW at the present voltage and decides how many modules each gun needs.
3. In typical designs a module moves between guns only through the contactor matrix and at or near zero current, since it cannot simply be paralleled onto a gun at a different voltage: ramp down, open, switch, match voltage, close, ramp up. Exact sequences are maker-specific.
4. A second car plugging in usually takes modules from the first; the first car simply sees lower offered power.

What this means in operation:

- **"Up to 120 kW" is shared, not per gun.** Two cars together never exceed the pool. Your app should show live offered power, not nameplate kW.
- **Granularity.** With 30 kW modules a gun gets 30, 60, 90 or 120 kW of capacity. Ask whether "dynamic sharing" means module steps or finer control.
- **Redundancy.** If the firmware handles it, a failed module removes 30 kW, not the whole charger. Per-module health should be visible remotely.
- **Billing.** If guns share modules behind one AC meter, the per-gun energy split is an estimate. Our [energy meter and billing accuracy guide](https://thetrifusion.in/blog/ev-charger-energy-meter-billing-accuracy-legal-metrology-india) covers when that is acceptable and when you need a DC meter per gun.

## A CCS2 DC session at the electrical level

Message names follow DIN SPEC 70121 and ISO 15118-2 ([Typhoon HIL reference](https://typhoon-hil.com/documentation/typhoon-hil-software-manual/References/din70121_protocol.html)); electrical detail follows [mecofe's CableCheck/PreCharge write-up](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge), which cites IEC 61851-23 and the EVerest and SwitchEV open-source stacks.

```
Plug in ─► CP state B ─► PLC link (SLAC) ─► SessionSetup / ServiceDiscovery
   ─► Authorization ─► ChargeParameterDiscovery (max V, I, P both sides)
   ─► CP state C, connector locked, car contactors OPEN
   ─► CableCheck   : charger raises a test voltage, IMD measures, current limited (EVerest: 2 A)
   ─► (2023 ed.)   : output brought back below 60 V
   ─► PreCharge    : charger ramps to pack voltage at ≤ 2 A
   ─► car closes its contactors ─► PowerDelivery(start)
   ─► CurrentDemand loop (target I, V ↔ present I, V, limit flags)
   ─► PowerDelivery(stop) ─► current to 0 ─► car opens contactors
   ─► WeldingDetection ─► SessionStop ─► output < 60 V ─► unlock
```

**CableCheck.** With the car's contactors open, only charger, cable and inlet are tested. The DC output is unearthed; the IMD measures insulation from DC+ and DC− to earth at a test voltage derived from the exchanged maximums. Under the 2023 edition's formula, a 400 V-max car on a 1000 V charger is tested at 450 V, an 800 V car at 880 V. Thresholds changed: IEC 61851-23:2014 used Ω-per-volt bands (valid above 500 Ω/V, fault below 100 Ω/V); the 2023 edition uses a fixed 100 kΩ. Ask which edition your charger's type test covered ([mecofe](https://mecofe.com/blog/ccs-dc-insulation-check-and-precharge)).

**PreCharge.** The charger matches the pack voltage at 2 A or less so the car's contactors close without inrush. Time is t = C × V / I; as our own example, 2 mF raised to 360 V at 2 A takes 0.36 s, well inside the 7 s car-side timeout that open-source stacks use for DIN and ISO 15118-2. mecofe notes that a PreCharge timeout is rarely about speed and nearly always about regulation: a power stage that cannot hold voltage near zero current, or overshoot past the car's maximum voltage.

**CurrentDemand.** The car sends target current, voltage and state of charge; the charger returns present voltage and current, its limits and flags showing which limit is active, within 250 ms in DIN SPEC 70121 and ISO 15118-2 ([mecofe, energy transfer](https://mecofe.com/blog/ccs-dc-energy-transfer-and-ocpp)). The charger's setpoint is the lowest of: the car's request, its hardware current and power at the present voltage, any OCPP charging profile, and thermal derating. The insulation monitor keeps running through this phase; under the 2023 edition, a reading below 100 kΩ during charging is a fault.

**Stop.** Current ramps to zero, the car opens its contactors and checks that the charger's output voltage falls (welding detection). The charger discharges below 60 V before unlocking, which is why the module discharge spec matters.

## Heat, dust and derating: the Indian part

**Heat.** IMD considers heat-wave conditions when a plains station reaches at least 40 °C, and an actual maximum of 45 °C or more counts as a heat wave on its own; 47 °C is severe ([IMD heat wave FAQ](https://mausam.imd.gov.in/pdfs/heatcolduser/FAQ_heat_wave.pdf)). IMD figures are shade air temperatures; a cabinet or cable in direct sun can run hotter. Now compare that with the parts' datasheet ratings:

| Part (example) | Full rating holds up to | Above that |
|---|---|---|
| OmniOn 30 kW module | 55 °C ambient | Derates; also derates on internal stage temperature |
| Zenergize 60 kW / 120 kW cabinet | 55 °C | Operates to 75 °C with derating |
| Phoenix Contact CHARX 200 A natural-cooled CCS2 cable | 200 A up to 40 °C ambient | Current reduction required up to 55 °C max; 90 °C DC contact switch-off; two Pt1000 sensors ([Phoenix datasheet](https://www.phoenixcontact.com/en-gb/products/dc-charging-cable-charx-st2c-dc200-50mcs00p-1674670)) |

So a 55 °C cabinet can still be limited by its cable from 40 °C, the same figure IMD uses as the plains heat-wave threshold. Liquid-cooled cables handle higher currents; MoP's 2024 guidelines list them as optional for high-power public stations ([MoP guidelines, para 12(7)](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

**Efficiency becomes heat.** Assume 95% conversion efficiency (the OmniOn module quotes ≥96% peak; Zenergize quotes >96.6% at rated load and 800 V for its 60 kW unit and >95.5% for its 120 kW unit). On that assumption (our arithmetic, not a maker's rating), delivering 60 kW draws about 63.2 kW from the grid; the ~3.2 kW difference is heat the fans must remove continuously. At 120 kW it is about 6.3 kW. Fan health is therefore an uptime metric, not a maintenance footnote.

**Dust and water: IP54 vs IP55.** Under IEC 60529, first digit 5 means "dust protected" (some dust may enter but not enough to affect safe operation), and 6 means dust-tight. Second digit 4 is splashing water; 5 is water jets from a 6.3 mm nozzle ([IP code summary](https://en.wikipedia.org/wiki/IP_code)). Air-cooled IP54/IP55 cabinets pull outside air through filters; on dusty sites clogged filters raise internal temperature and trigger derating long before anything "fails". IP55 helps in monsoon rain; it does not make the cabinet dust-proof.

## The India compliance layer a buyer should verify

From the Ministry of Power's [Guidelines for Installation and Operation of EV Charging Infrastructure-2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf):

- **Annexure I** places DC charging for cars, buses and trucks at "Power Level 3", **DC 50 kW to 250 kW**, with **IS 17017-23** as the charger standard, **IS 17017-24 [CAN]** or **IS 15118 [PLC]** for EV communication, and **IS 17017-2-3** for the connector. Power Level 4 covers 250–500 kW for buses and trucks.
- **Annexure II** asks for each EVSE model to be type-tested against those BIS standards at an NABL-accredited lab, Type-1 and Type-2 surge protection, and weather protection per clause 12.4 of IS 17017 (Part 1).
- **Grid connection:** distribution licensees must provide an LT connection up to 150 kW where a separate LT connection is applied for the charging station. Our calculation: a 120 kW charger at 95% efficiency draws about 126 kW of input power (≈128 kVA at 0.99 PF), so one unit fits under that ceiling and two do not. DISCOMs may sanction load in kW or kVA and add auxiliary loads, so confirm the figure with yours.
- **High-power stations** for long-range and heavy vehicles need at least two chargers of 240 kW or more each.
- **Protocols:** open protocols such as OCPP and OCPI are recommended for public CPOs.

A note on 30 kW DC: Annexure I's DC car level is listed as 50 kW to 250 kW, and the table does not list a separate sub-50 kW DC car level. If you are buying 30 kW DC units, ask the maker exactly which IS 17017 parts and which editions their NABL type-test certificate covers, and check with your state nodal agency or DISCOM if a scheme or tender cites the guidelines.

Standards also move: BIS has revised IS 17017 (Part 23), the DC EVSE standard, with a 2026 edition. Our [connector standards guide](https://thetrifusion.in/blog/ev-charger-connector-standards-india-bharat-ac001-ccs2-lev) covers the revision and its implementation date; ask makers which edition their certificate is against.

## 30 vs 60 vs 120 kW at a glance

| | 30 kW | 60 kW | 120 kW |
|---|---|---|---|
| Common build (30 kW modules) | One module | Two modules | Four modules |
| Sharing between guns | Usually none worth the name (one module) | 30 + 30 or 60 on one gun | 60 + 60, 90 + 30, or up to 120 on one gun |
| Input at 95% eff., 0.99 PF (our calculation) | ≈ 32 kVA | ≈ 64 kVA | ≈ 128 kVA |
| Losses as heat at full output (95%, our calculation) | ≈ 1.6 kW | ≈ 3.2 kW | ≈ 6.3 kW |
| Cable current pressure | Low | Moderate (≈ 150 A at 400 V) | High; gun current limit often binds before kW |
| MoP Annexure I level | Check certificate (below 50 kW band) | Power Level 3 | Power Level 3 |

## What the CSMS must monitor over OCPP on a DC unit

Measurands available in `MeterValues` include `Power.Offered`, `Current.Offered`, `SoC`, `Temperature` and `RPM` (fan speed), and a sample can be tagged with a location such as `Body`, `Cable`, `Inlet`, `Outlet` or `EV` ([OCPP 1.6 specification](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). Configure them with `MeterValuesSampledData`.

| Signal | OCPP 1.6 source | Why it matters on DC |
|---|---|---|
| Delivered vs offered power | `Power.Active.Import` vs `Power.Offered` | Persistent gap with high SoC is normal taper; gap at low SoC points to derating or a lost module |
| Car state of charge | `SoC` | On DC it comes from the car's CurrentDemand messages; drives ETA and idle-fee logic |
| Cabinet and cable temperature | `Temperature` with `Body` / `Cable` | Early warning for clogged filters and cable derating in summer |
| Fan speed | `RPM` | Falling RPM at the same temperature = failing fan |
| Insulation faults | `StatusNotification` `Faulted` + `GroundFailure` (OCPP defines it as a ground-fault interrupter trip; makers map IMD faults differently) or vendor code | Moisture in guns after rain; never treat as a normal stop |
| Contactor problems | `PowerSwitchFailure` | Welding or feedback faults; take the gun out of service |
| Overheating | `HighTemperature` | Correlate with time of day before dispatching a technician |
| Meter health | `PowerMeterFailure` | Billing risk; stop paid sessions if persistent |
| Vehicle comms | `EVCommunicationError` | Per OCPP 1.6 this should push the connector to `SuspendedEVSE`, not `Faulted`; count by car model |
| Module-level detail | `vendorErrorCode` / `DataTransfer` | OCPP 1.6 cannot see CableCheck or PreCharge natively; only vendor extensions expose them |

- **Prefer charging profiles in W for DC units.** OCPP 1.6 amp limits are built around AC phases (each period carries a `numberPhases` field); mecofe recommends W for DC chargers, or checking how your vendor interprets amperes ([mecofe](https://mecofe.com/blog/ccs-dc-energy-transfer-and-ocpp)).
- **Don't trust "Charging" until current flows.** Some chargers report `Charging` at plug-in; if CableCheck then fails, the CSMS shows a 0 kWh session and may start a time fee. Gate billing on energy, not status.

For decoding vendor error codes and pushing firmware to DC units, see our [OCPP firmware and fault codes guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india).

## Maintenance checklist for DC units

Intervals are a starting point; the maker's manual wins.

**Daily, remote (CSMS)**
- [ ] Every charger sent a heartbeat; list units offline for more than one hour
- [ ] Delivered/offered power ratio by charger; flag units below their own 30-day median
- [ ] Count of `GroundFailure` and CableCheck-related vendor codes per gun
- [ ] Peak cabinet and cable temperature versus ambient for the day
- [ ] Sessions showing "Charging" with 0 kWh

**On site, monthly**
- [ ] Clean or replace air filters; check fans spin freely and RPM matches the log
- [ ] Inspect CCS2 gun pins and mating face for pitting, burn marks or dust; check the latch
- [ ] Inspect cable sheath for cuts and crush damage from vehicles
- [ ] Test the emergency stop and confirm the CSMS records it

**Quarterly**
- [ ] Thermal camera scan of AC terminals, busbars and DC contactors under load
- [ ] Re-torque power terminals per the maker's values
- [ ] Verify the IMD self-test passes and the charger refuses a session with a known insulation fault (use the vendor's test procedure)

**Yearly**
- [ ] Earthing resistance test and surge protector status check
- [ ] Replace gun mating faces or contacts where wear is visible (some cables allow this, such as the Phoenix CHARX model above)

## Where TheTriFusion fits

We do not make charger hardware. We build the software that has to understand it: CSMS alerts from the signals above, driver apps showing live offered power, and billing that waits for real energy. Our work on [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), India's Unified EV Charging Platform, covered the CMS/CSMS, iOS, Android and web apps, OCPP integration and OCPI roaming via ChargeIndia. For non-EV systems around your network, such as ERP or field-service tools, see our [software development services](https://thetrifusion.in/services/software-development).

## FAQ

**How does a 60 kW DC charger work?**
Power modules (for example two 30 kW modules; sizes vary by maker) turn three-phase AC into isolated DC. The charger checks cable insulation, matches the battery voltage, then supplies the current the car's battery management system requests, within its own limits.

**Can a 120 kW dual-gun charger give 120 kW to two cars at once?**
No. Both guns share one module pool, so two cars typically get 60 + 60 kW, or an uneven split.

**Which charger parts can cap power below the nameplate?**
Modules that are current-limited at low pack voltage, the gun's current limit, a second car taking modules, a failed module, or heat derating at the cable or cabinet. The car's own taper is a separate limit, covered in our [charging time guide](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve).

**Is IP54 enough for an outdoor charger in India?**
IP54 and IP55 are both "dust protected", not dust-tight; IP55 adds water-jet protection. On dusty sites, filter maintenance matters more than the second digit.

**What electricity connection does a 120 kW DC charger need?**
By our calculation, about 126 kW of input power (≈128 kVA) at 95% efficiency and 0.99 power factor, before auxiliary loads. MoP's 2024 guidelines say DISCOMs must provide an LT connection up to 150 kW where a separate connection is applied for the charging station. Confirm the sanctioned load and connection type with your DISCOM.

**Can the CSMS see CableCheck and PreCharge failures?**
Not natively in OCPP 1.6: only as a `Faulted` status with an error code, or via vendor codes and `DataTransfer`. Get the maker's code list before you buy.

**What standards apply to DC chargers in India?**
MoP's 2024 Annexure I lists IS 17017-23 for 50–250 kW DC chargers, IS 17017-24 (CAN) or IS 15118 (PLC) for vehicle communication and IS 17017-2-3 for the connector, alongside CEA safety regulations. IS 17017-23 now has a 2026 revision, so check which edition a charger is certified against.

## Planning a DC network or a CSMS for one?

If you need a CSMS, an operator dashboard or a driver app that understands DC hardware, WhatsApp or call us on **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development). Send us your charger datasheets and we will tell you which signals your back office can and cannot see.
