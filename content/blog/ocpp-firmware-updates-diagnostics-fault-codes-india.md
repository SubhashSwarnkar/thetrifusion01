---
title: "OCPP Firmware Updates, Diagnostics & Fault Codes: India"
meta_description: "How an Indian CPO's CMS should run OTA firmware, GetDiagnostics/GetLog, OCPP fault codes and remote commands to meet PM E-DRIVE-era uptime SLAs."
slug: "ocpp-firmware-updates-diagnostics-fault-codes-india"
date: 2026-12-04
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/devops"
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "OCPP firmware update, remote diagnostics and fault codes for EV charger CMS in India"
sources:
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/call.py"
  - "https://openchargealliance.org/ocpp-info-whitepapers/159297-2/"
  - "https://openchargealliance.org/wp-content/uploads/2024/09/improving_uptime_with_ocpp_v1_3.pdf"
  - "https://openchargealliance.org/wp-content/uploads/2026/09/ocpp_in_emerging_countries-v10.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf"
  - "https://pmedrive.heavyindustries.gov.in/docs/policy_document/264796.pdf"
  - "https://odishatransport.gov.in/Application/uploadDocuments/Notification/document_0_1791003063.pdf"
  - "https://www.services.bis.gov.in/tmp/Circular_75JF_2026-08-07.pdf"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/ev-charging-app-development"
---

# OCPP Firmware Updates, Diagnostics and Fault Codes: A Remote Operations Guide for Indian CPOs

**Short answer:** To keep chargers inside an Indian uptime SLA, your CMS needs four things: heartbeat and WebSocket monitoring, a fault-code map that turns OCPP `errorCode` and vendor codes into actions, safe remote commands, and staged, signed firmware updates over `UpdateFirmware`. TheTriFusion builds these remote-operations modules into OCPP CMS platforms for Indian CPOs.

A lot of charger downtime is fixed, or made worse, from a dashboard rather than at the site. When a connector shows `Faulted` at 11 PM, your operator needs to know what failed, whether a remote reset is safe, and whether every unit on the same firmware is affected. This guide covers the protocol details for CPOs, charger OEMs and teams building [EV charging management software](https://thetrifusion.in/services/ev-charging-app-development).

We have already covered [OCPP 1.6J to 2.0.1 migration](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india) and [CSMS architecture](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india). This post is about daily operations: detecting downtime, reading fault codes, running remote commands, collecting logs and rolling out firmware safely.

## Why remote operations now decide contract compliance in India

Under PM E-DRIVE, uptime is an obligation, and at least one state tender already attaches penalties to it.

- **Ministry of Power guidelines (17 September 2024).** The guidelines define EV charging infrastructure to include a "communication network to assist data exchange in real time and remotely manage EV charging stations". They also define OCPP as the protocol "used for communication between EVSE and the Charger Management system". They recommend open protocols (UEI, OCPP, OCPI, OpenADR) and say "the protocols must be compliant to extant provisions of cyber security" ([MoP Guidelines 2024, via BEE](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).
- **PM E-DRIVE operational guidelines (MHI, 26 September 2025).** Nodal agencies "shall ensure continued availability and uptime of EV chargers". They must also share operational data (location, slot availability, pricing, digital payment options) with the "National Unified Hub" that MHI is developing. The undertaking for the second (final) subsidy tranche certifies that chargers have been onboarded to that hub ([MHI operational guidelines](https://pmedrive.heavyindustries.gov.in/docs/policy_document/EV%20PCS%20operational%20guidelines_F.pdf)).
- **PM E-DRIVE Phased Manufacturing Programme (Gazette, 18 July 2025).** For "Software/Mobile Application for OCPP and CMS (Central Server)", it "shall be demonstrated that the software is indigenously developed". Several hardware items, including charger controllers, list "software/firmware flashing" among the steps that must be done domestically ([S.O. 3318(E)](https://pmedrive.heavyindustries.gov.in/docs/policy_document/264796.pdf)).
- **A state tender as a concrete example.** Odisha's State Transport Authority RFP for CPOs under PM E-DRIVE (Tender Ref. 17486/TC, dated 01.10.2026) requires that all chargers "support the latest applicable version of Open Charge Point Protocol (OCPP) and shall be capable of remote monitoring, diagnostics, firmware updates". It sets a minimum monthly uptime of 90% per station, measured through the CMS, and charges a penalty of ₹2,000 per station for every 1% shortfall below 90%. Performance Security can be forfeited if uptime stays below 85% for three consecutive months, and the contract can be terminated after six. It also says any CMS non-availability attributable to the bidder "shall be treated as downtime" ([Odisha STA RFP](https://odishatransport.gov.in/Application/uploadDocuments/Notification/document_0_1791003063.pdf)).

That last point matters for software teams: **your CMS's own availability counts against the CPO.** Other states may use different numbers, so read each RFP; don't assume Odisha's 90% applies everywhere.

## The remote-operations flow

Here is how a fault travels from the charger to a fix, and where firmware and logs move separately:

```
EV ─► Charger controller (firmware, meter, RCD, connector lock)
        │
        │  OCPP over WebSocket (ping/pong, Heartbeat, StatusNotification,
        │  NotifyEvent, SecurityEventNotification)
        ▼
CMS / CSMS ──► Fault engine: errorCode + vendorErrorCode → category → action
   │              │
   │              ├─► Alert / ticket → NOC operator or field technician
   │              └─► Uptime ledger (per EVSE, per minute) → SLA report, Unified Hub feed
   │
   ├─► Remote commands: TriggerMessage, Reset, UnlockConnector,
   │   ChangeAvailability, RemoteStart/Stop (RequestStart/Stop in 2.0.1)
   │
   └─► File plane (separate from the WebSocket)
         ├─ Firmware: CMS sends URL + time → charger downloads image from file server
         └─ Logs: CMS sends upload URL → charger uploads diagnostics/log file
```

The file plane is easy to miss. In OCPP 1.6, `UpdateFirmware.req` carries "a date and time after which the Charge Point is allowed to retrieve the new firmware and the location from which the firmware can be downloaded". `GetDiagnostics.req` carries "a location where the Charge Point MUST upload its diagnostic data" ([OCPP 1.6 §5.9, §5.19](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). The image never travels over the OCPP socket. You need a file server the chargers can reach over their 4G link.

## Step 1: Detect downtime before the driver does

The Open Charge Alliance's white paper *Improving Uptime Monitoring with OCPP* (v1.3, September 2024) is the best single reference here ([OCA](https://openchargealliance.org/wp-content/uploads/2024/09/improving_uptime_with_ocpp_v1_3.pdf)). The key points for a CMS:

- **WebSocket ping** detects a broken connection, but the paper notes it "does not necessarily mean that the charging station application is fully functional". Suggested `WebSocketPingInterval`: 50–600 seconds.
- **Heartbeat** proves the OCPP application is alive. Suggested `HeartbeatInterval`: 300–3600 seconds. The paper's list of actions recommends 15 minutes (or 1 hour). In OCPP 1.6, a charger may skip a heartbeat if it sent another message within the interval, so the CMS "SHOULD assume availability of a Charge Point whenever a PDU has been received" ([OCPP 1.6 §4.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).
- **Don't poll.** The OCA says there is "no added value" in sending `TriggerMessage` for a `StatusNotification` every 15 minutes. Errors arrive by themselves, and heartbeats cover liveness.
- **Calculate uptime per EVSE**, not per site; it can always be rolled up later.
- **Add an uptime counter.** OCPP has no standard "seconds since power-up" variable; the OCA recommends a read-only `UptimeSeconds` so the CMS knows whether a charger stayed powered while offline.

On Indian 4G sites, short intervals raise SIM data bills, while long ones let a dead charger look healthy for an hour. OCA's 2026 emerging-markets paper advises using "the longest intervals that still meet the operational requirements of the service" ([OCA, OCPP in emerging countries](https://openchargealliance.org/wp-content/uploads/2026/09/ocpp_in_emerging_countries-v10.pdf)). For 2.0.1 chargers, the uptime paper also suggests reconnect back-off values such as `BackOffRepeatTimes=0`, `BackOffMinimumWaitTime=5` and `BackOffRandomTimeRange=300`, to spread out reconnects after a backend restart.

## Step 2: Turn fault codes into actions

### What OCPP 1.6 gives you

In 1.6, `StatusNotification.req` carries a `status`, an `errorCode`, and optional free-text `info` and `vendorErrorCode` fields. The `errorCode` enumeration has 15 error values plus `NoError` ([OCPP 1.6 §7.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf); [enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v16/enums.py)). Two rules from the spec catch many CMS teams out:

1. If `status` is not `Faulted`, the condition "should be considered a warning since charging operations are still possible". `EVCommunicationError` must only be used with Preparing, SuspendedEV, SuspendedEVSE or Finishing, and treated as a warning.
2. After an offline period, a 1.6 charger sends its *current* status and may report errors, but it should not replay every historical status change. Don't expect a complete timeline.

The table below combines the spec's code definitions with the OCA's checks per failure category. The "first remote action" column is our practical suggestion. Always check it against the charger vendor's manual.

| `errorCode` (1.6) | Spec meaning (shortened) | OCA failure category | First remote action (suggested) | Usually a site visit? |
|---|---|---|---|---|
| `GroundFailure` | Ground fault interrupter activated | Electrical safety (RCD tripped) | Do **not** remote-reset repeatedly; pull logs | Often, if it repeats |
| `OverCurrentFailure` | Over-current protection tripped | Electrical safety | Check meter values for the session; pull logs | If it repeats |
| `OverVoltage` / `UnderVoltage` | Voltage outside acceptable level | Grid faults | Compare with other chargers on the same feeder | Rarely; often a DISCOM supply issue |
| `HighTemperature` | Temperature inside charger too high | — | Check ambient conditions and the time of day; consider derating through smart charging | If cooling has failed |
| `ConnectorLockFailure` | Failure to lock/unlock connector | Connector lock failure | `UnlockConnector` if a driver is stuck | Often |
| `ReaderFailure` | idTag (RFID) reader failure | RFID reader failure | Steer drivers to app/QR start | Yes, eventually |
| `PowerMeterFailure` | Failure to read power meter | Power electronics | Stop selling kWh-billed sessions on that EVSE | Yes |
| `PowerSwitchFailure` | Failure to control power switch | Power electronics | `ChangeAvailability` to Inoperative | Yes |
| `WeakSignal` | Wireless device reports weak signal | Data communication loss | Check modem/SIM; review heartbeat gaps | Antenna or SIM change |
| `EVCommunicationError` | Communication failure with vehicle | EV handshake failure | None; it may be the vehicle | No; often should not count as downtime |
| `InternalError` / `OtherError` | Internal hw/sw error / other | — | Read `vendorErrorCode`; pull logs; soft reset if safe | Depends |
| `ResetFailure` | Unable to perform a reset | — | Escalate; don't retry in a loop | Often |
| `LocalListConflict` | Auth info conflicts with local list | Authorization error | Re-send local list (full) | No |

### The real work: vendor codes

The OCA paper is blunt here. OCPP 1.6 certification has "no test cases that check that a correct errorCode is reported", and many chargers send only a generic `OtherError`. The useful detail sits in `vendorErrorCode` and `info`, which are "non-standardized, free format fields". So your CMS needs a **per-model fault dictionary** (vendor, model, firmware → vendor code, meaning, severity, downtime category, runbook step). Get each OEM's code list before the purchase order and version it like code.

There is a reference pattern for standardising this. In the USA, the ChargeX Consortium defined 26 "Minimum Required Error Codes" (CX001–CX026), sent as `vendorErrorCode` in 1.6 or `techCode` in 2.0.1. South Korea's KSGA has a similar fault-ID standard ([OCA uptime paper §6](https://openchargealliance.org/wp-content/uploads/2024/09/improving_uptime_with_ocpp_v1_3.pdf)). As of 4 December 2026, we did not find an equivalent national fault-code list in the Indian documents we reviewed (MoP 2024, PM E-DRIVE guidelines, the Odisha RFP). Map every vendor's codes to one internal taxonomy anyway, so multi-OEM networks report faults consistently.

### What changes in OCPP 2.0.1

In 2.0.1, `StatusNotificationRequest` carries only `timestamp`, `connectorStatus`, `evseId` and `connectorId`. The error code is gone ([mobilityhouse v2.0.1 call.py](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/call.py)). Errors arrive as `NotifyEvent` messages about device-model components, with optional vendor `techCode`/`techInfo`. The OCA lists the components worth asking vendors about, such as `RCD.Tripped`, `ConnectorPlugRetentionLock.Problem`, `TokenReader.Problem`, `DataLink.SignalStrength`, `AcDcConverter.Temperature` and `PowerContactor.Problem`. Only a few availability-related components are mandatory, including `ChargingStation`/`EVSE` with `Problem` and `AvailabilityState`.

2.0.1 also lets the CMS *set* monitors (`SetVariableMonitoring`) with `UpperThreshold`, `LowerThreshold`, `Delta`, `Periodic` or `PeriodicClockAligned` triggers. These settings persist across reboots ([OCPP 2.0.1 Part 2, N04](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)). That gives early warning, such as an event when a DC converter's temperature crosses a threshold on a Rajasthan afternoon. One edge case: high-severity events above `OfflineMonitoringEventQueuingSeverity` may not be queued while offline. The CMS can then receive a "cleared" event for a threshold breach it never saw (spec remark under N07).

## Step 3: Remote commands as a runbook, not a button panel

Each command below can help, or make things worse if fired at the wrong moment.

| Goal | OCPP 1.6 | OCPP 2.0.1 | Guard rail in the CMS |
|---|---|---|---|
| Get fresh state | `TriggerMessage` (StatusNotification, Heartbeat, MeterValues, FirmwareStatusNotification…) | `TriggerMessage` | Use after reconnects or stale firmware status, not on a timer |
| Restart software | `Reset` Soft / Hard | `Reset` OnIdle / Immediate | Prefer Soft/OnIdle; log who triggered it |
| Free a stuck cable | `UnlockConnector` (ends any running transaction) | `UnlockConnector` (if an authorized transaction is ongoing, respond `OngoingAuthorizedTransaction` and do not unlock — CSMS should `RequestStopTransaction` first) | Prefer stop-then-unlock in 2.0.1; do not treat unlock as a session stop |
| Take out of service | `ChangeAvailability` Inoperative | `ChangeAvailability` | Expect `Scheduled` if a session is running |
| Start/stop for a driver | `RemoteStartTransaction` / `RemoteStopTransaction` | `RequestStartTransaction` / `RequestStopTransaction` | Match app UX to the charger's timeout |
| Read/change settings | `GetConfiguration` / `ChangeConfiguration` | `GetVariables` / `SetVariables`, `GetBaseReport` | Store before/after values |
| Pull logs | `GetDiagnostics` | `GetLog` | Upload endpoint ready before you ask |
| Update firmware | `UpdateFirmware` | `UpdateFirmware` | Staged rollout only (see below) |

Sources: [OCPP 1.6 §5](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf); remote-support command tables in the [OCA uptime paper](https://openchargealliance.org/wp-content/uploads/2024/09/improving_uptime_with_ocpp_v1_3.pdf).

Spec details that should shape your code:

- **Resets end sessions.** In 1.6, both soft and hard reset terminate any running transaction "normally" before rebooting, and a connector set to Unavailable stays that way after the reset. In 2.0.1, `OnIdle` returns `Scheduled` and waits for sessions to finish. `Immediate` ends them, and the transaction event carries `stopReason = ImmediateReset` ([2.0.1 B11/B12](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)). Show "1 active session will be stopped" before the operator confirms.
- **`ChangeAvailability` persists.** Unavailable survives a reboot, so a forgotten setting is self-inflicted downtime. Report operator-disabled connectors daily.
- **`UnlockConnector` is for cable retention**, not access doors or stopping sessions. In OCPP 1.6 it ends any running transaction on that connector; in 2.0.1, if an authorized transaction is ongoing the station must reply `OngoingAuthorizedTransaction` and leave the connector locked — stop first with `RequestStopTransaction` (or Remote Stop in 1.6).
- **Remote start depends on `AuthorizeRemoteTxRequests`.** If true, the charger authorises the idTag first; if false, the CMS checks it when `StartTransaction` arrives. The `ConnectionTimeOut` key decides when an unplugged start is cancelled ([OCPP 1.6 §5.11, §9.1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)), so show a matching countdown in the app.
- **`TriggerMessage` can be refused** (`Rejected`, `NotImplemented`) and returns only current data, never history.

## Step 4: Diagnostics and log collection

`GetDiagnostics` (1.6) asks the charger to upload a single file. Optional `startTime`/`stopTime`, `retries` and `retryInterval` fields are available, and the spec states that "format of the diagnostics file is not prescribed". Progress comes back through `DiagnosticsStatusNotification`. In 2.0.1, `GetLog` adds a `requestId` and a `logType` of `DiagnosticsLog` or `SecurityLog`, and progress arrives as `LogStatusNotification` with the same `requestId` ([OCPP 1.6 §5.9](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf); [1.6 security white paper, N01](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf)).

Practical design for the upload side:

- Check `SupportedFileTransferProtocols` (FTP, FTPS, HTTP, HTTPS) per charger before you generate the URL. The 1.6 spec recommends FTP(S) because it can resume interrupted transfers, and FTP URLs may carry credentials (`ftp://user:password@host:port/path`). Those credentials travel in the OCPP frame, so use per-request, short-lived credentials over a TLS-secured connection.
- Store each file against charger ID, firmware version and ticket, and keep security logs apart with tighter access.

## Step 5: Firmware OTA without bricking a fleet

### The state machine

OCPP 1.6 (in the optional Firmware Management profile, not Core) reports firmware progress with `FirmwareStatusNotification`: `Downloading`, `Downloaded`, `DownloadFailed`, `Installing`, `Installed`, `InstallationFailed`, and `Idle`, which is sent only in reply to a `TriggerMessage` when nothing is in progress ([OCPP 1.6 §4.5](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). The 1.6 spec says signing is only "RECOMMENDED".

The **OCPP 1.6 security extension** (and 2.0.1's L01 use case) makes it rigorous with `SignedUpdateFirmware`. Its requirements, from the [OCA 1.6 security white paper, L01](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf):

- The CMS includes the manufacturer's Firmware Signing certificate in the request. The charger verifies it and replies `InvalidCertificate`/`RevokedCertificate` if it fails.
- After download, the signature is validated over the whole file (RSA-PSS or ECSchnorr, with SHA-256). On failure the charger reports `InvalidSignature` and raises the security event `InvalidFirmwareSignature`.
- If charging cannot continue during installation, the charger waits for running transactions to end. It sets idle connectors to Unavailable while it waits.
- Extra states such as `DownloadScheduled`, `DownloadPaused`, `InstallScheduled` and `InstallRebooting` must be reported. Every status carries the same `requestId` as the original request.
- Firmware should be sent encrypted, either over HTTPS/SFTP/FTPS or as an encrypted image.

In 2.0.1, the charger's next `BootNotification` carries a boot `reason`. `FirmwareUpdate` is one of the values ([enums](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py)). Combined with the reported firmware version, that is your proof the update actually took.

### A rollout plan your CMS should enforce

1. **Inventory first.** Track model, hardware revision and firmware per charger from `BootNotification`.
2. **Approve images.** Store each with vendor release notes, checksum and signing certificate. Treat `InvalidSignature` as a security incident, not a retry.
3. **Canary.** Update a few chargers of one model at low-traffic sites. Pick an `installDateTime` in the early-morning hours for that region.
4. **Watch, then widen.** Compare fault rate, reconnects and session success against chargers on the old version for a day or more, then roll out in waves by model, never "all chargers".
5. **Time-box each state.** If a charger reports `Downloading` and then goes quiet, send `TriggerMessage(FirmwareStatusNotification)`. An `Idle` answer means the update was abandoned.
6. **Plan for rollback with the vendor.** OCPP has no "rollback" command. Rollback is a vendor feature (for example, a dual-bank image) or a fresh `UpdateFirmware` with the old image. Get it in writing.
7. **Re-check settings after the update.** Under 2.0.1, monitors survive a firmware update only "if the monitored variable still exists". Re-read the configuration and compare it with the stored baseline.

### India-specific firmware notes

- **BIS IS 17017 (Part 23): 2026.** BIS has revised the DC EVSE standard. The concurrent-running period of the 2021 version ends on **6 January 2027**, after which licences must not run on the old standard. Listed changes include requirements for emergency shutdown on short-circuit, under-voltage protection at the vehicle connector and temperature-controlled energy transfer ([BIS CMD-III circular, 6 August 2026](https://www.services.bis.gov.in/tmp/Circular_75JF_2026-08-07.pdf)). The circular is addressed to BIS licensees (manufacturers) and says nothing about retrofitting installed chargers. Still, ask your OEM which firmware release matches which certified configuration.
- **PMP evidence.** If you sell chargers or CMS software into PM E-DRIVE projects, keep records of where firmware is flashed and of indigenous source-code development for the OCPP/CMS software. The Gazette PMP text asks for both to be *demonstrated* ([S.O. 3318(E)](https://pmedrive.heavyindustries.gov.in/docs/policy_document/264796.pdf)). Git history, CI logs and release records in your [DevOps pipeline](https://thetrifusion.in/services/devops) are the natural evidence.

## Step 6: Measure uptime the way a tender will

The Odisha RFP defines uptime as the time a charger is "fully operational, functional, connected to the network, and available for use", measured through the CMS and validated by the authority. It excludes certified DISCOM outages, force majeure, directed planned shutdowns and failures of government platforms such as the National Unified Hub "provided charging services remain available to users" ([Odisha STA RFP §7.1–7.2](https://odishatransport.gov.in/Application/uploadDocuments/Notification/document_0_1791003063.pdf)).

So build an **uptime ledger** rather than a single percentage:

- One row per EVSE per interval, with a state (available, charging, faulted, offline, inoperative-by-operator) and a reason code.
- An `excluded` flag with an evidence link (DISCOM certificate, shutdown order) so exclusions can be audited.
- Downtime caused by your own CMS (backend outage, expired certificate) recorded honestly, because the RFP counts it.

As a worked example of the arithmetic only: a 30-day month has 720 hours, so 90% uptime allows 72 hours of non-excluded downtime per station. Under that RFP's table, a station at 87% for the month (a 3% shortfall) would attract 3 × ₹2,000 = ₹6,000 in SLA penalty for that station.

## Remote-operations checklist

- [ ] WebSocket ping and heartbeat intervals set per charger model and SIM plan, inside the OCA's suggested ranges.
- [ ] Offline detection uses "no message received" plus socket state, not heartbeats alone.
- [ ] Uptime calculated per EVSE, with reason codes and auditable exclusions.
- [ ] Fault dictionary for every model and firmware version: `errorCode` + `vendorErrorCode`/`techCode` → category → severity → runbook.
- [ ] `EVCommunicationError` and non-`Faulted` errors treated as warnings, not automatic downtime.
- [ ] Remote commands show their effect (sessions stopped, persistent unavailability) before the operator confirms.
- [ ] Log upload endpoint with short-lived credentials; security logs kept apart.
- [ ] Firmware images approved, checksummed and signed; `InvalidSignature` raises a security incident.
- [ ] Canary → wave rollout by model; automatic pause if the fault rate rises.
- [ ] Post-update check of firmware version, boot reason and configuration baseline.
- [ ] Vendor contract covers its code list, rollback method and firmware release notes.
- [ ] CMS's own uptime monitored, because a tender may count it as charger downtime.

## Where TheTriFusion fits

TheTriFusion is a Jaipur software company (Trifusion Infotech Pvt Ltd) that builds OCPP CMS/CSMS platforms and driver apps. On our [EV charging software service](https://thetrifusion.in/services/ev-charging-app-development), the scope we publish includes live charger and connector monitoring from heartbeats and status, remote start, stop, reset and configuration keys where firmware allows, firmware update triggers, and fault alerts from charger status and error codes.

For [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), a live client at plugone.in, we built the operator CMS/CSMS and the iOS, Android and web clients. Chargers connect directly over OCPP, "so hardware telemetry and remote control stay on an open protocol". Charger integration was tested against Ecoplug hardware, and Sonic chargers connect through the same OCPP path. That case study does not describe firmware rollout or fault-dictionary features, so we don't claim them for PlugOne here. We build against the chargers you actually run, test each model in discovery, and don't claim OCA certification.

If your network also needs custom back-office or fleet tooling, see our [custom software development](https://thetrifusion.in/services/software-development) work.

## FAQ

### Can a CMS push firmware to any OCPP charger?

Only if the charger supports it. The CMS sends a download URL and time via `UpdateFirmware`, and the charger fetches the image itself. Check `SupportedFileTransferProtocols` and whether the model supports signed updates (`SignedUpdateFirmware` in the 1.6 security extension).

### What is the difference between GetDiagnostics and GetLog?

`GetDiagnostics` is in OCPP 1.6's optional Firmware Management profile: it uploads one file in a vendor-defined format. `GetLog` comes from the 1.6 security extension and OCPP 2.0.1. It adds a `requestId` and lets you request a `DiagnosticsLog` or a `SecurityLog` separately.

### Why does my charger only ever report "OtherError"?

Many chargers map most faults to `OtherError` and put the real code in `vendorErrorCode`. OCPP 1.6 certification does not test whether correct error codes are sent. Ask the OEM for its code list and map it in your CMS.

### Does a remote reset stop an ongoing charging session?

In OCPP 1.6, yes. Both soft and hard reset terminate running transactions before rebooting. In 2.0.1, an `OnIdle` reset waits until sessions end, and `Immediate` stops them with stop reason `ImmediateReset`.

### Is OCPP firmware update support mandatory for public chargers in India?

The MoP 2024 guidelines recommend open protocols such as OCPP; they don't spell out firmware update requirements. Individual tenders can. Odisha's PM E-DRIVE CPO RFP, for example, requires OCPP chargers capable of remote monitoring, diagnostics and firmware updates. Check each tender.

### Is there an Indian standard list of EV charger fault codes?

We did not find one in the documents reviewed for this guide (as of 4 December 2026). The USA (ChargeX MRECs) and South Korea (KSGA) have published lists, which work as references for an internal taxonomy.

## Talk to us

If your chargers report faults your team can't act on, or a tender's uptime clause worries you, we can review your current CMS and charger models and scope the remote-operations work. WhatsApp or call **+91 63781 33780**, or [get a quote on our EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).
