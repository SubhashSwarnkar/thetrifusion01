---
title: "OCPP Testing Before Go-Live: Simulators, OCTT, OCA"
meta_description: "Test a charger-to-CMS OCPP integration in India: free simulators, OCA's OCTT, what OCA certification proves and costs, and a per-model acceptance plan."
slug: "ocpp-simulator-testing-certification-india"
date: 2026-12-09
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "OCPP simulator and OCPP testing / OCPP certification (OCA, OCTT) for EV charger and CMS integration in India"
sources:
  - "https://openchargealliance.org/test-tool/"
  - "https://openchargealliance.org/wp-content/uploads/2026/10/OCTT-SaaS-Agreement-Professional-v10.pdf"
  - "https://openchargealliance.org/certificationocpp/certification-ocpp-1-6/"
  - "https://openchargealliance.org/certificationocpp/certification-ocpp-2-0-1/"
  - "https://openchargealliance.org/new-certification-program-ocpp-1-6/"
  - "https://openchargealliance.org/wp-content/uploads/2026/07/01.-Certification-Procedure-v362_final.pdf"
  - "https://openchargealliance.org/wp-content/uploads/2024/09/improving_uptime_with_ocpp_v1_3.pdf"
  - "https://openchargealliance.org/testing-laboratories/"
  - "https://github.com/SAP/e-mobility-charging-stations-simulator"
  - "https://github.com/matth-x/MicroOcpp"
  - "https://github.com/matth-x/MicroOcppSimulator"
  - "https://github.com/mobilityhouse/ocpp"
  - "https://github.com/steve-community/steve"
  - "https://github.com/citrineos/citrineos-core"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
---

# OCPP Testing Before Go-Live: Simulators, OCTT and What OCA Certification Really Proves

**Short answer:** Test an OCPP integration in three layers: open-source simulators against your CMS, conformance checks with the Open Charge Alliance's OCTT, and a field acceptance test of every charger model over its real 4G link. An OCA certificate is useful evidence, but it does not replace the field test.

A charger can pass every lab test and still lose meter data when its SIM drops in a basement. TheTriFusion builds [EV charging CMS platforms and driver apps](https://thetrifusion.in/services/ev-charging-app-development). We do not make chargers and hold no OCA certification. This guide covers simulators, the official test tool, what certification leaves out, and a model-by-model test plan; certification facts come from OCA documents checked on 9 December 2026.

## Three layers of testing, three different questions

| Layer | Question it answers | Typical tool | Who runs it |
|---|---|---|---|
| 1. Simulation | Does our CMS handle every message, state and failure we can think of? | Open-source charge point simulators, or a test CSMS | CMS developers, every sprint |
| 2. Conformance | Does this implementation follow the OCPP specification? | OCA's OCTT; OCA certification at an OCA-designated lab | Charger vendor or CMS vendor |
| 3. Field acceptance | Does this exact charger model, on this firmware and this network, work with our CMS? | The real charger, your staging CMS, a test SIM | CPO and CMS team together |

Skipping layer 3 because a charger is "OCPP certified" is the common mistake. A practical bench setup:

```
[Simulator fleet] ─────────────────────────────────────────────────────┐
                                                                       ├─ wss:// (TLS) ─► [Staging CMS: gateway → queue → DB → billing]
[Real charger + 4G router] ─► [Impairment proxy: drop / delay / loss] ─┘
                                                                       (log every OCPP frame, both ways)
```

The impairment proxy is a way to reproduce flaky-network conditions on a desk. Because the charger-to-CMS link is TLS-encrypted, log OCPP frames at the staging CMS, or terminate TLS at a test proxy you control, rather than expecting the impairment proxy to read them.

## Simulators and test servers: what each one actually does

CMS teams need a fake *charger* to point at their backend; firmware teams need a fake *backend*. We checked each repository's README and licence on GitHub on 9 December 2026.

| Tool | What it simulates / is | OCPP versions (per its README) | Licence | Best for |
|---|---|---|---|---|
| [SAP e-mobility charging stations simulator](https://github.com/SAP/e-mobility-charging-stations-simulator) | Fleet of virtual charging stations (Node.js) with web UI, CLI and Docker | 1.6, 2.0/2.0.1 (`ocppVersion` template key) | Apache-2.0 | CMS load tests, reconnect storms, automated transactions |
| [MicroOcpp Simulator](https://github.com/matth-x/MicroOcppSimulator) | A single charging station with GUI and mocked hardware, built on the MicroOcpp library; also runs in the browser | Inherits MicroOcpp: 1.6 feature profiles; 2.0.1 use cases in alpha | GPL-3.0 | Quick manual checks against a new backend URL |
| [MicroOcpp](https://github.com/matth-x/MicroOcpp) | Charger-side OCPP client library in C/C++ for microcontrollers | 1.6 (all feature profiles), basic 2.0.1 use cases (alpha, off by default) | MIT | Firmware teams; also scriptable test clients |
| [mobilityhouse/ocpp](https://github.com/mobilityhouse/ocpp) | Python library for both charge point and central-system roles | 1.6, 2.0.1, 2.1 | MIT | Writing your own scripted test chargers or CSMS stubs |
| [SteVe](https://github.com/steve-community/steve) | Full open-source CSMS (Java) | 1.2, 1.5, 1.6 (SOAP and JSON, incl. 1.6J security extensions) | GPL-3.0 | Firmware teams needing a neutral 1.6 backend to test against |
| [CitrineOS](https://github.com/citrineos/citrineos-core) | Open-source CSMS (TypeScript) with Docker stack and OCPI module | 1.6 and 2.0.1 (with schema validation) | Apache-2.0 | Neutral 2.0.1 backend for firmware testing |
| [OCTT](https://openchargealliance.org/test-tool/) (OCA) | Hosted compliance test tool that acts as charger or CSMS and runs scripted test cases | 1.6, 2.0.1, 2.1 | Commercial SaaS | Conformance before certification |

- **The SAP simulator is the strongest free option for scale testing.** Its configuration lets you set the number of stations per template and list several `supervisionUrls`, and it distributes stations across them in round-robin, random or charging-station-affinity mode. Templates expose `autoReconnectMaxRetries` and `reconnectExponentialDelay`, and an Automatic Transaction Generator runs sessions without anyone touching the UI ([README](https://github.com/SAP/e-mobility-charging-stations-simulator)).
- **The MicroOcpp Simulator is the quickest way to answer "does our backend even accept a connection?"** You enter the WebSocket URL, charge box ID and auth key in its Control Center ([MicroOcpp README](https://github.com/matth-x/MicroOcpp)). The MicroOcpp README describes its 2.0.1 features as alpha and disabled by default, so do not treat the simulator as a 2.0.1 reference.
- **SteVe and CitrineOS mostly serve the other side of the wire**, as neutral backends for firmware testing. One detail from SteVe's README: an OCA certificate held by a commercial backend built on SteVe "formally applies only to the certified … backend and version, not to SteVe as a standalone, open-source distribution". That is exactly how OCA scopes certificates (see below).

No simulator reproduces a real charger's quirks, such as meter values in unexpected units or a transaction queue lost after a power cut. Simulators find *your* bugs; the bench charger finds the vendor's.

## OCTT: the official test tool and its current pricing

OCA's OCPP Compliance Test Tool (OCTT) is a cloud service. It can test a charging station, a CSMS or a charging station software stack against OCPP 1.6, 2.0.1 and 2.1 ([OCA OCTT page](https://openchargealliance.org/test-tool/)). OCA-designated labs use the same tool for certification. The Certification Procedure states that labs use "the latest version of the OCPP Conformance Test Tool (OCTT) for conformance and performance measurements" ([OCA Certification Procedure v3.6.2](https://openchargealliance.org/wp-content/uploads/2026/07/01.-Certification-Procedure-v362_final.pdf)).

What OCA publishes today:

- **OCTT Professional:** €7,900 a year for OCA participants and €17,900 a year for others. It includes all 2,000+ test cases, unlimited runs, an API for the system under test and for CI/CD integration, and a Vendor Declaration of Conformance.
- **OCTT Starter:** free, with 300+ Core test cases across 1.6, 2.0.1 and 2.1 and a limited number of daily runs. It is listed as "Coming in 2027", so you cannot use it yet.
- **14-day free trial:** for CSMS testing it includes 25 test cases for 1.6 and 34 for 2.0.1. For charging stations it includes 26 and 33 ([OCA OCTT page](https://openchargealliance.org/test-tool/)).
- **One system at a time:** each instance supports "one User testing one system (Charging Station or Charging Station Management System) at a time" ([OCTT Professional SaaS agreement](https://openchargealliance.org/wp-content/uploads/2026/10/OCTT-SaaS-Agreement-Professional-v10.pdf)).

That last point decides how you use OCTT. It is a conformance tool, not a load generator. Use OCTT, or the trial, to catch spec deviations in your message handling, then use simulators for scale.

## OCA certification: what the certificate covers

For where OCPP certification sits among India's charger approvals (IS 17017 type test, BIS, subsidised-site rules), see our [EV charger certification guide](https://thetrifusion.in/blog/ev-charger-certification-testing-india-is-17017). This section covers only what matters for CMS testing: profiles, maximum fees and the gaps a certificate leaves.

### Profiles for 1.6 and 2.0.1

| | OCPP 1.6 | OCPP 2.0.1 |
|---|---|---|
| Core | Mandatory. Since October 2025 it includes Firmware Management and Security Profile 2; Reservation, Local Auth List and Remote Trigger are optional features within Core | Mandatory. Booting, authorisation, configuration, transactions, remote control and basic security |
| Smart Charging | **Mandatory for a CSMS**, optional for a charger | Optional |
| Advanced Security (TLS with client authentication) | Optional | Optional |
| ISO 15118 support | Not a 1.6 profile | Optional |

Sources: [OCA 1.6 certification](https://openchargealliance.org/certificationocpp/certification-ocpp-1-6/), [OCA 1.6 program update](https://openchargealliance.org/new-certification-program-ocpp-1-6/), [OCA 2.0.1 certification](https://openchargealliance.org/certificationocpp/certification-ocpp-2-0-1/).

Two rules matter most for CMS teams. For 1.6, a CSMS "can only be certified for OCPP when it covers the entire published OCPP specification". Since March 2025, security certification for at least Security Profile 2 has also been required for CSMSs ([Certification Procedure](https://openchargealliance.org/wp-content/uploads/2026/07/01.-Certification-Procedure-v362_final.pdf)). A CMS that skips smart charging or TLS (Security Profile 2) cannot be 1.6-certified.

### What it costs

OCA publishes *maximum* fees for one full test run. They exclude "pretesting, debugging and/or retesting sessions", and the actual quote comes from the lab:

| Maximum fee (as of 1 April 2025) | AC charger | DC charger | CSMS |
|---|---|---|---|
| OCPP 1.6, OCA participant | €4,100 | €5,100 | €3,000 |
| OCPP 1.6, non-participant | €7,600 | €8,600 | €6,500 |
| OCPP 2.0.1 Core, OCA participant | €5,700 | €7,100 | €3,700 |
| OCPP 2.0.1 Core, non-participant | €9,200 | €10,600 | €7,200 |
| OCPP 2.0.1 Core + all additional profiles, OCA participant | €10,300 | €13,000 | €5,600 |
| OCPP 2.0.1 Core + all additional profiles, non-participant | €13,800 | €16,500 | €9,100 |

Sources: [OCA 1.6 fees](https://openchargealliance.org/certificationocpp/certification-ocpp-1-6/), [OCA 2.0.1 fees](https://openchargealliance.org/certificationocpp/certification-ocpp-2-0-1/). Adding a product family member costs up to €500 in lab fees plus €250 to OCA. OCA membership fees, travel, and any OCTT subscription for preparation are extra and not included above. As of 9 December 2026, none of the OCA-listed labs is in India. They are in the USA, the Netherlands, Singapore and Korea ([OCA testing laboratories](https://openchargealliance.org/testing-laboratories/)).

### What a certificate does not prove

Straight from OCA's own documents:

1. **Correct error codes are not tested in 1.6.** OCA's uptime white paper says 1.6 certification checks connector status (Available, Charging, Faulted). It also says "there are no test cases that check that a correct errorCode is reported, e.g. for situations of overvoltage, overcurrent failure or reader failure", because these are hard to provoke with the test tool. For 2.0.1, OCTT checks that `NotifyEvent` is supported but "cannot verify whether such a message will be sent when a hardware error occurs" ([OCA, Improving Uptime Monitoring with OCPP v1.3](https://openchargealliance.org/wp-content/uploads/2024/09/improving_uptime_with_ocpp_v1_3.pdf)). If your alerting depends on fault codes, you must test them yourself. Our [fault-code guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) covers how to map them.
2. **Performance numbers are lab numbers.** The performance measurements "give an idea how the device behaves in a lab environment" ([Certification Procedure](https://openchargealliance.org/wp-content/uploads/2026/07/01.-Certification-Procedure-v362_final.pdf)). They say nothing about a CAT-1 modem on a weak 4G signal.
3. **It applies to one firmware or software version.** A new firmware version "is no longer certified" until it passes again. A certified software stack does not make every charger that uses it certified (same document). Hardware-feature changes can also trigger re-testing.
4. **It says nothing about your CMS.** A charger's certificate does not test your tariff engine, GST invoice, wallet deduction, or how your backend reconciles a session that a charger replays three hours late.
5. **Two certified products can still disagree.** Optional features are tested only if the vendor declares them in its PICS ([Certification Procedure](https://openchargealliance.org/wp-content/uploads/2026/07/01.-Certification-Procedure-v362_final.pdf)). Compare the charger's PICS with what your CMS expects.

## The India context: what is actually required

- **OCPP is recommended, not mandated.** The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* say "Open Standards are recommended". CPOs "may adopt" protocols like UEI, OCPP, OCPI or OpenADR (clause 12(3)), and are "advised to adopt" them for data sharing (clause 13(2)) ([MoP guidelines, 17 September 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). We found no Indian rule requiring OCA certification.
- **IS 17017 is India's charger type-test standard** (safety, EMC and, in some parts, charger-to-vehicle communication), not an OCPP conformance test ([our IS 17017 guide](https://thetrifusion.in/blog/ev-charger-certification-testing-india-is-17017)). A charger with a valid report can still have a buggy OCPP stack.
- **The practical risk is the network.** Chargers on cellular links face power cuts, congested towers and basement sites, conditions no certification lab reproduces. So the field test below spends a lot of time offline.

## Per-charger-model acceptance plan

Run this on staging (same build as production) for every charger model *and* firmware version you deploy, keeping the full OCPP frame log for vendor bug reports. The durations, session lengths, soak times and fleet multiples in this plan, the 4G drills and the load section are suggested starting points, not standards or regulatory requirements; set your own from your network conditions and launch size.

| Area | What to do | Pass when |
|---|---|---|
| Boot and registration | Power-cycle; also test with an unknown charge box ID and with a wrong password | Charger retries on a Pending/Rejected response at the interval given; reported `firmwareVersion`, model and serial match the label |
| Heartbeat and liveness | Change the heartbeat interval from the CMS; watch the WebSocket ping | Charger adopts the new interval; CMS marks it offline within your set threshold |
| Authorization | RFID online, app/QR start, unknown tag, blocked tag, then repeat while offline | Behaviour offline matches your configured policy (local list, cache, or refuse) |
| Start/stop | Remote start/stop, local start/stop, cable pulled by EV, emergency stop pressed | Each ends with exactly one closed session and a stop reason your support team can read |
| Meter values | Suggested: 30-minute session on a test load with a reference meter | Start/stop meter readings match the reference within your billing tolerance; units and measurands as the vendor documented |
| Status and errors | Provoke what you safely can: RFID unplugged, door open, emergency stop | Status changes arrive unprompted; error codes or events are meaningful (certification did not check this) |
| Offline queue and reconnect | Suggested windows: pull the SIM mid-session for 10 min, 2 h and 12 h; reboot charger while offline | Every queued transaction and meter value arrives after reconnect, in order, without a duplicate bill |
| Remote commands | Reset (soft/hard), Unlock Connector, Change Availability, configuration change, Trigger Message | Each gets a correct response and the charger's behaviour matches it |
| Firmware and diagnostics | Push a firmware update and a bad image; request diagnostics/logs | Status notifications through each stage; bad image rejected; charger returns to service |
| Security | Connect over TLS (Security Profile 2); expire or rotate the CMS certificate in staging | Charger refuses a bad certificate and reconnects after rotation |

If the offline queue test shows lost meter data or double bills, the fix is idempotent transaction handling in the backend, covered in our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india).

### 4G drills worth scripting

Use an impairment proxy (a Linux box with `tc netem`, or any TCP proxy that can drop and delay traffic) between the charger's router and the CMS:

- **Short flaps (suggested):** cut the link for 5–30 seconds every few minutes for an hour; watch for duplicate start messages and orphan sessions.
- **Half-open sockets:** drop packets without closing TCP; check how long each side takes to notice, and whether the charger opens a second connection while the first still looks alive.
- **High latency (suggested):** add 2–5 seconds of delay to expose timeouts tuned for office Wi-Fi.
- **Clock drift:** boot the charger with the wrong time; confirm billing uses sensible timestamps.

## Load and soak testing with simulated fleets

Run hundreds of virtual chargers against staging with the SAP simulator or a `mobilityhouse/ocpp` script:

1. **Reconnect storm:** start every charger at once, as when a feeder returns after a power cut. Watch connection acceptance, database locks and boot-time configuration pushes.
2. **Soak (suggested duration):** run automated transactions for 48–72 hours; look for gateway memory growth, backlog, and session-count drift against simulator logs.
3. **Rolling deploy under load:** redeploy while sessions are live; every charger should reconnect and every session survive.

Watch p95 latency for `Authorize` and start/stop calls, queue depth, reconnects per minute, and sessions needing manual repair.

## Go-live checklist

- [ ] Every charger model and firmware version in the rollout has passed the acceptance table above on staging, with frame logs archived
- [ ] Vendor's PICS (and OCA certificate, if any) checked against the exact firmware version being shipped
- [ ] Fault codes and vendor error codes mapped to alerts and support scripts, tested on the bench
- [ ] Offline queue tested at the windows you chose (suggested: 10 min, 2 h and 12 h); zero duplicate or missing bills
- [ ] Meter readings reconciled against a reference meter within billing tolerance
- [ ] Reconnect storm and soak (suggested: 48–72 h) passed at your chosen fleet multiple (suggested: at least 2× expected launch fleet size)
- [ ] TLS certificates, rotation procedure and expiry alerts in place
- [ ] Firmware rollout plan with a pilot group and rollback image
- [ ] Simulator suite wired into CI so every CMS release re-runs the core flows

## FAQ

### Is there a free OCPP simulator?
Yes. The SAP e-mobility charging stations simulator (Apache-2.0) simulates fleets of 1.6 and 2.0.x stations with Docker support; the MicroOcpp Simulator (GPL-3.0) gives a single-charger GUI that also runs in a browser.

### Is OCA certification mandatory in India?
No. The MoP 2024 guidelines recommend open protocols such as OCPP and do not require certification. Some tenders or buyers may ask for it, so read the bid documents.

### How much does OCPP certification cost?
OCA publishes maximum lab fees per full run. For 1.6 they range from €3,000 (CSMS, OCA participant) to €8,600 (DC charger, non-participant). For 2.0.1 Core they range from €3,700 to €10,600. Debugging and retest sessions cost extra, and labs give the final quote.

### Can I test OCPP 2.0.1 without a physical charger?
For CMS logic, yes: the SAP simulator with `ocppVersion` 2.0.1, `mobilityhouse/ocpp` scripts, or OCTT. Meter accuracy, hardware faults and firmware quirks still need the real charger.

### Does IS 17017 cover OCPP?
No. IS 17017 is India's type-test standard for the charger itself, covering safety, EMC and, in some parts, charger-to-vehicle communication. OCPP conformance is a separate, voluntary OCA program.

### If a charger is OCA-certified, can I skip acceptance testing?
No. Certification covers one firmware version under lab conditions. It does not check 1.6 error-code correctness, and it never sees your CMS, your tariffs or your 4G network.

## Next step

If you are connecting a new charger model to your CMS, or building a CMS that has to survive Indian field conditions, WhatsApp or call TheTriFusion on +91 63781 33780, or request a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

*Written by TheTriFusion team, Jaipur. Published 9 December 2026. OCA prices, programs and lab lists change, so check the linked OCA pages before budgeting.*
