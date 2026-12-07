---
title: "EV Charging Station Cyber Security in India: CPO Guide"
meta_description: "Threat model and hardening checklist for Indian CPOs, charger OEMs and CMS teams: OCPP link, firmware, RFID, app, CERT-In 6-hour rule, DPDP and CEA rules."
slug: "ev-charging-station-cyber-security-india-ocpp-threat-model"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/devops"
target_query: "EV charging station cyber security India / OCPP security India"
sources:
  - "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf"
  - "https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf"
  - "https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIVN-2021-0389&pageid=PUBVLNOTES01"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1907497"
  - "https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf"
  - "https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa"
  - "https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2FCyber_Regulations_Notification.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf"
  - "https://www.saiflow.com/blog/hijacking-ev-charge-points-to-cause-dos/"
  - "https://www.cisa.gov/news-events/ics-advisories/icsa-26-176-02"
  - "https://cert-portal.siemens.com/productcert/html/ssa-556937.html"
  - "https://arxiv.org/abs/2202.04631"
  - "https://thetrifusion.in/services/ev-charging-app-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://plugone.in"
---

# EV Charging Station Cyber Security in India: A Threat Model and Hardening Checklist for CPOs, OEMs and CMS Teams

**Short answer:** Secure the charger-to-CMS link first. The advisories we reviewed mostly concern the OCPP connection, default credentials and weak authentication, not the power electronics. TheTriFusion recommends Indian CPOs map seven attack surfaces, enforce TLS and unique per-charger credentials, verify signed firmware, and wire CERT-In's 6-hour incident reporting into operations before scaling.

A public charger is an internet-connected computer that switches tens of kilowatts and takes payments in a car park. If you build or run [EV charging management software (CMS & app)](https://thetrifusion.in/services/ev-charging-app-development), its security is your problem whether or not a tender mentions it. This guide, for engineering leads at Indian CPOs, charger OEMs and CMS vendors, maps the attack surface to controls and sets out the Indian rules that apply, with dates.

OCPP security profiles 1–3 and certificate messages are explained in our [OCPP 1.6J to 2.0.1 migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india); here they appear only as controls.

## Is this a real risk in India, or a conference topic?

It is on the government's record. In a written Lok Sabha reply on 16 March 2023, the Road Transport Minister said EV charging stations "are also susceptible to cyber-attacks and cyber security incidents", and that CERT-In had "received reports of vulnerabilities in products and applications related to Electric Vehicle Charging stations and issued alerts and vulnerability notes" ([PIB, 16 March 2023](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1907497)).

One of those notes is public. CERT-In's CIVN-2021-0389 (31 December 2021, severity High) covers Schneider Electric EVlink City, Parking and Smart Wallbox chargers on firmware before R8 V3.4.0.1. The listed flaws include cross-site scripting, signature-verification bypass, unsalted hashes, SSRF and hard-coded default credentials that could give an attacker administrative privileges ([CERT-In CIVN-2021-0389](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIVN-2021-0389&pageid=PUBVLNOTES01)).

Two more recent advisories show the pattern is not limited to one vendor:

- **CSMS side.** CISA's ICSA-26-176-02 (June 2026) describes a US charging management system whose WebSocket endpoints let attackers impersonate charging stations without authentication (CVSS v3.1 9.4), with no rate limiting and multiple connections allowed per charger ID ([CISA](https://www.cisa.gov/news-events/ics-advisories/icsa-26-176-02)).
- **Charger side.** Siemens SSA-556937 (May 2025): VersiCharge AC chargers had Modbus on by default, letting anyone on the same network control them (CVSS 8.8), and no immutable hardware root of trust ([Siemens](https://cert-portal.siemens.com/productcert/html/ssa-556937.html)).

We found no published, sourced account of a successful attack on an Indian public charging network in the documents we checked on 7 December 2026. That does not mean none has happened; treat unsourced claims of one as unverified.

## The attack surface, end to end

```
 Driver phone ──HTTPS/API──► Driver app backend ──► Payment gateway (UPI/cards)
      │                              │
   QR scan / RFID tap                │ internal events
      ▼                              ▼
 ┌────────────── Charger ──────────────┐   OCPP over WebSocket   ┌──────── CMS / CSMS (cloud) ────────┐
 │ RFID reader · display/QR · meter    │ ◄─────────────────────► │ OCPP gateway · auth · billing ·    │
 │ controller firmware · modem/SIM     │   (TLS? creds? certs?)  │ firmware store · admin console     │
 │ debug/USB/Ethernet/Modbus ports     │                         └──────────┬────────────────────────┘
 └──────────────┬──────────────────────┘                                    │ OCPI / partner APIs
                │ IEC 61851 pilot / ISO 15118 (CCS2)                        ▼
                ▼                                                Roaming hubs, eMSPs, fleet portals
               EV
```

Seven surfaces matter in practice:

1. **Charger firmware and controller.** Default passwords, a local web UI, unsigned images, no secure boot.
2. **The OCPP link.** Charger identity in the WebSocket URL, plain `ws://`, shared passwords, duplicate-connection handling.
3. **CSMS cloud.** Admin console, APIs, the firmware file server and its credentials, tenant isolation, logging.
4. **Driver app and payments.** Account takeover, session API abuse, payment callback spoofing.
5. **RFID cards.** UID-only authentication and cloning.
6. **Physical access.** Debug headers, USB, service-bay Ethernet or Modbus, removable SIMs.
7. **OTA updates.** The firmware pipeline is a fleet-wide code-execution channel if anyone else can use it.

## Threat → impact → control

| # | Threat | Impact on an Indian CPO | Primary control | Who owns it |
|---|---|---|---|---|
| 1 | Charger impersonation on OCPP (connect with a known charger ID) | Fake sessions, billing disputes, charger shown offline, data leak | Unique per-charger credentials (profile 2) or client certs (profile 3); reject unknown IDs | CMS + OEM |
| 2 | Duplicate WebSocket for the same charger ID | Real charger cut off or ignored; remote stop never arrives | One active connection per ID; verify with ping/Heartbeat; alert on IP change | CMS |
| 3 | Plain `ws://` over public mobile data | Credentials and idTags readable in transit | TLS 1.2+ only; no profile-1 endpoint on the internet | CMS + OEM |
| 4 | Factory-default or shared `AuthorizationKey` | One leak opens the whole fleet | Rotate per charger at commissioning; 16-byte minimum | CPO ops |
| 5 | Unsigned or tampered firmware via OTA | Fleet-wide compromise, bricked chargers | Signed firmware, cert check on charger, staged rollout | OEM + CMS |
| 6 | Local web UI or Modbus left open | Remote control from the same LAN or SIM network | Disable unused services; private APN; no inbound ports | OEM + CPO |
| 7 | Debug/USB access in the cabinet | Code execution, key extraction | Locked enclosures, tamper switch → security event, secure boot | OEM |
| 8 | RFID UID cloning | Charging billed to someone else | One session per token, velocity rules, fast revocation; move to app/UPI or challenge-response cards | CMS + CPO |
| 9 | CSMS admin account takeover | Remote stop/reset of all chargers, tariff changes | SSO + MFA, role separation, audit log on every remote command | CMS |
| 10 | Brute force or flood on OCPP endpoint | Mass disconnects, CMS downtime that counts against uptime SLAs | Rate limits at gateway, connection caps per IP | CMS + DevOps |
| 11 | Payment callback spoofing in the app backend | Sessions started without real payment | Verify gateway signatures server-side; never trust client "paid" flags | App backend |
| 12 | Personal data breach (phone, vehicle, location history) | DPDP Rules breach intimation; CERT-In report | Encryption, access logs, minimisation, 1-year log retention | CPO as data fiduciary |

*Sources: rows 1–2, 10 [SaiFlow](https://www.saiflow.com/blog/hijacking-ev-charge-points-to-cause-dos/), [CISA](https://www.cisa.gov/news-events/ics-advisories/icsa-26-176-02); row 4 [OCA white paper](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf); rows 6–7 [Siemens](https://cert-portal.siemens.com/productcert/html/ssa-556937.html); row 8 [Van Aubel & Poll](https://arxiv.org/abs/2202.04631); row 12 [DPDP Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf).*

## The OCPP link: where most published attacks start

### Charger identity is not authentication

In OCPP-J the charger puts its identity in the WebSocket URL. Under the 1.6J security extension a charger can be authenticated by identity alone, by identity plus password, or by identity plus client certificate, and SaiFlow's February 2023 research said CSMS providers were in most cases configured to enforce only the first. An attacker who learns or guesses a charger ID can connect as that charger ([SaiFlow](https://www.saiflow.com/blog/hijacking-ev-charge-points-to-cause-dos/)).

SaiFlow also notes the ID stays the same for the charger's lifetime and can be brute-forced, so treat it as public. The fix is a secret the charger holds: in profile 2, a per-charger password sent with HTTP Basic auth over TLS. The OCA white paper says the `AuthorizationKey` must be at least 16 bytes, that changes must be logged in the charger's security log, and that the charger must not disclose the key ([OCA 1.6 security white paper, §7.2 and A01](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf)). For profile details and downgrade rules, see the [migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india).

### Decide what happens when the same charger connects twice

According to SaiFlow, the OCPP standard does not define what a CSMS should do with a second live connection for a charger that is already connected. It found that the CSMS products it tested behaved differently. Some dropped the real charger. Others kept both connections but only talked to the new one, which could send responses meant for the real charger to the attacker ([SaiFlow](https://www.saiflow.com/blog/hijacking-ev-charge-points-to-cause-dos/)). The 2026 CISA advisory lists the same weakness as a CVE ([CISA](https://www.cisa.gov/news-events/ics-advisories/icsa-26-176-02)).

Duplicates also happen innocently when a 4G modem reconnects before the old session times out, so write a rule and test it. With credentials enforced, a new authenticated connection may replace the old one, logged. On identity-only legacy chargers, ping both, keep the one that answers and alert on a source-IP change. Rate-limit repeated connections per source at the gateway.

### Legacy chargers that cannot be upgraded

For chargers whose maker no longer ships firmware, the CISA advisory records one vendor's response: accept only charger IDs in inventory, one connection per ID, flag unexpected IP changes, and adopt a lifecycle policy for models that cannot support stronger profiles ([CISA](https://www.cisa.gov/news-events/ics-advisories/icsa-26-176-02)). Add a private APN or VPN so their weak endpoint is never reachable from the open internet.

## Charger firmware, physical ports and OTA

**Ask the OEM for a hardening statement, not a brochure.** The Siemens advisory is a good checklist of questions: Is any field-bus or management service (Modbus, Telnet, a local web UI) enabled by default? Is there a hardware root of trust? What can someone with a screwdriver and a laptop do ([Siemens SSA-556937](https://cert-portal.siemens.com/productcert/html/ssa-556937.html))? The Schneider note adds two more: does the charger ship with hard-coded credentials, and does it verify firmware signatures ([CERT-In CIVN-2021-0389](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIVN-2021-0389&pageid=PUBVLNOTES01))?

**Make tampering visible in the CMS.** The OCA white paper marks security events such as `TamperDetectionActivated`, `SecurityLogWasCleared`, `SettingSystemTime` and `ResetOrReboot` as critical, to be pushed to the central system; `InvalidFirmwareSignature` is listed but not marked critical ([OCA 1.6 security white paper, §8](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf)). Route these to on-call alerts instead of a table nobody reads, and treat an invalid signature as an incident anyway.

**OTA is a fleet-wide code channel.** Signed firmware (`SignedUpdateFirmware`), the status state machine and staged rollouts are covered step by step in our [OCPP firmware and diagnostics guide](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india). Three points below sit outside OCPP and are our engineering advice, not standard or legal requirements:

- Keep the signing key with the OEM, ideally in an HSM, never in the CMS.
- Give the firmware file server short-lived, per-request URLs. SaiFlow notes that a hijacked OCPP session could expose "CSMS's credentials for file servers used for over-the-air firmware updates" ([SaiFlow](https://www.saiflow.com/blog/hijacking-ev-charge-points-to-cause-dos/)).
- Require two people to approve a fleet-wide rollout in the admin console.

## RFID, app and payment surfaces

**RFID cards.** Radboud University researchers call the common public-charge-point method the "weak UID method": the card's UID is "transmitted plaintext through the air", can be read with an NFC phone, and is enough to be accepted ([Van Aubel & Poll](https://arxiv.org/abs/2202.04631)). Moving off UID-only cards needs challenge-response, for example EMV-style bank cards or ISO 15118 Plug & Charge. Until then, contain the damage in the CMS with one active session per token, velocity checks and fast revocation. Card and QR payment fraud is covered in our [EV charging payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).

**Driver app and payments.** Check ownership on every session API call (can user A stop user B's session by changing an ID?), verify gateway webhooks server-side, and never let the app tell the backend a payment succeeded. CERT-In's reportable incident list explicitly includes "Attacks or incident affecting Digital Payment systems", "Attacks through Malicious mobile Apps" and "Fake mobile Apps" ([CERT-In Directions, Annexure I](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)). In our reading, a fake copy of your charging app circulating on WhatsApp would fall within that list.

## ISO 15118 PKI, at the level a CPO needs

Plug & Charge replaces the RFID card with the car: the vehicle presents an X.509 contract certificate over the cable ([Van Aubel & Poll](https://arxiv.org/abs/2202.04631)). That is far stronger than a UID, but the risk moves into certificate management. Chargers and CMS must hold the right V2G and mobility-operator roots, check revocation and keep accurate time (OCPP 2.0.1 root types are listed in the [migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india)).

One point from the same paper matters for roaming: TLS protects each hop, not data a CPO or hub forwards. Our engineering inference: signed meter values from ISO 15118 or OCPP 2.0 stop being verifiable if a platform reformats them, so keep the original signed payload end to end.

## What Indian rules actually require

### CERT-In Directions (28 April 2022): in force now

The directions apply to "service providers, intermediaries, data centres, body corporate and Government organisations", which in our reading covers a company running a CPO network or a CMS. The operational requirements are:

- **Report within 6 hours** of noticing an Annexure I incident, or of being told about one, to incident@cert-in.org.in. The list includes attacks on IoT devices and systems, digital payment systems, cloud systems, malicious or fake mobile apps, DoS/DDoS, data breaches and data leaks ([CERT-In Directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)).
- **Logs:** enable logs of all ICT systems and keep them securely for a rolling 180 days within Indian jurisdiction ([CERT-In Directions, (iv)](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)). CERT-In's FAQ later clarified that logs "may be stored outside India also as long as the obligation to produce logs to CERT-In is adhered to... in a reasonable time" ([CERT-In FAQ, Q35](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf)).
- **Clocks:** synchronise to NIC or NPL NTP servers, or sources traceable to them.
- **Point of contact:** designate one and send it to CERT-In.

The FAQ also says you may report what you know within 6 hours and add the rest later, and that logs should record successful and unsuccessful events ([CERT-In FAQ, Q30 and Q37](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf)). For a CMS, that means failed OCPP connections, admin actions, remote commands and security events all need to be searchable for 180 days.

### DPDP Act 2023 and DPDP Rules 2025: key duties expected from May 2027

A CPO app holds phone numbers, vehicle details, payment references and charging-location history, all personal data. The DPDP Rules were notified on 13 November 2025 (G.S.R. 846(E)). Rule 1(4) brings Rules 3 and 5–16, including security safeguards and breach intimation, into force 18 months after publication; the December 2025 corrigendum did not change that period ([DPDP Rules 2025, Rule 1](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf); [MeitY](https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa)). By our calculation that is 13 May 2027; no official calendar date has been published. Build for them now:

- **Rule 6 safeguards (minimum):** encryption, obfuscation, masking or tokenisation; access control; logs and monitoring to detect unauthorised access; backups; one-year retention of logs and personal data for investigation; security clauses in contracts with data processors ([Rule 6](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)).
- **Rule 7 breach intimation:** tell each affected user without delay, tell the Data Protection Board without delay, and send the Board a detailed report within 72 hours unless it allows longer ([Rule 7](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)).

That gives three clocks for one breach: CERT-In in 6 hours, the Board "without delay" with a 72-hour follow-up, and the affected drivers. Draft the templates before you need them.

### CEA (Cyber Security in Power Sector) Regulations, 2026: check whether you are in scope

The CEA notified these regulations on 31 July 2026, effective 1 April 2027. They apply to entities that "own, operate, or manage Operational Technology infrastructure associated with the interconnected power system" and the IT connected to it. For generating companies, captive plants and storage owners, they apply only at 50 MW or more ([CEA Regulations 2026, reg. 1–2](https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2FCyber_Regulations_Notification.pdf)). EV charging stations are not named. Whether a private CPO is covered is a question for counsel. Our reading, not a stated rule: a distribution utility running chargers on its network is more likely to be in scope.

For OEMs and CMS vendors selling to covered entities, regulation 11 requires tested recovery procedures, signed or authenticated patches for the contract period or useful life (whichever is later), end-of-support dates, a bill of materials (including firmware) for critical systems, hardened default configurations and a vulnerability-reporting process ([CEA Regulations 2026, reg. 11](https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2FCyber_Regulations_Notification.pdf)). Those are good procurement questions for any CPO, in scope or not.

### Ministry of Power charging guidelines (2024)

The 2024 guidelines recommend open protocols and say they "must be compliant to extant provisions of cyber security" ([MoP Guidelines 2024, via BEE](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)), without a technical baseline of their own. In our reading, the main such provisions for a CPO are the CERT-In Directions and, once in force, the DPDP Rules.

## CPO hardening checklist

**Commissioning (per charger)**
- [ ] OEM hardening statement on file: default services, credentials, debug ports, secure boot, signed firmware
- [ ] Unique `AuthorizationKey` set (≥16 bytes); factory password gone
- [ ] `wss://` only; profile 2 minimum on public chargers; profile-1 units only on a private APN/VPN endpoint
- [ ] Clock synced; certificate validation tested
- [ ] Modbus/local web UI/Telnet disabled unless needed and firewalled
- [ ] Cabinet locked; tamper switch wired and `TamperDetectionActivated` seen in the CMS

**CMS and cloud**
- [ ] Unknown charger IDs rejected; one-connection-per-ID policy written and tested
- [ ] Gateway rate limits per IP and per charger ID
- [ ] Critical OCPP security events routed to on-call alerts
- [ ] Admin console behind SSO + MFA; remote commands role-restricted and audit-logged
- [ ] Signed firmware only
- [ ] Our advice: two-person approval for fleet-wide firmware or tariff changes; short-lived download URLs
- [ ] Logs kept ≥180 days (CERT-In); ≥1 year for personal-data processing (DPDP)

**Driver app and payments**
- [ ] Object-level authorisation on every session endpoint
- [ ] Payment webhooks signature-verified server-side
- [ ] RFID: one session per token, velocity rules, same-day revocation
- [ ] Driver data encrypted at rest; access logged

**Governance**
- [ ] CERT-In point of contact designated; 6-hour reporting runbook with on-call owner
- [ ] DPDP breach templates (user notice, Board intimation, 72-hour report)
- [ ] Vendor contracts modelled on CEA reg. 11: patch period, end-of-life, firmware BOM, vulnerability disclosure
- [ ] Independent penetration test of charger, OCPP endpoint, CMS and app

Much of the CMS list is infrastructure work (gateways, log pipelines, secrets, access control) that sits with [DevOps and cloud](https://thetrifusion.in/services/devops) as much as with the application team.

## Where TheTriFusion fits

TheTriFusion is a Jaipur software studio that builds OCPP 1.6J/2.0.1 CMS platforms, driver apps and OCPI integrations, including the CMS and apps for our live client [PlugOne](https://plugone.in). We do not make chargers and are not a CERT-In-empanelled auditor, so keep an independent audit on your list. We can scope the CMS-side controls above into a new or existing platform.

## FAQ

### Which OCPP security profile should an Indian public charger use?

At least profile 2 (TLS with a per-charger password). Use profile 3 (client certificates) where the charger and your load balancer support it. Keep profile-1 chargers off the public internet. The [migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india) explains the profiles and downgrade rules.

### Does a CPO have to report a charger hack to CERT-In?

If it falls under Annexure I of the April 2022 directions, yes, within 6 hours of noticing it. The list covers attacks on IoT devices, digital payment systems, cloud systems, malicious or fake apps, DoS and data breaches ([CERT-In Directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)). You can send partial information first ([CERT-In FAQ, Q30](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf)).

### How long must a charging CMS keep logs in India?

CERT-In requires 180 days, rolling, for ICT system logs. Once DPDP Rules 6 and 8 apply (18 months from 13 November 2025; 13 May 2027 by our calculation), logs tied to personal data processing need at least one year ([CERT-In Directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf); [DPDP Rules 2025](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf)). A one-year policy for security logs covers both.

### Do the CEA power-sector cyber security regulations apply to EV charging stations?

They do not name charging stations. They cover entities operating OT tied to the interconnected power system from 1 April 2027, and their vendor duties apply to suppliers of those entities ([CEA Regulations 2026](https://cea.nic.in/whats-new/file?mode=download&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2FCyber_Regulations_Notification.pdf)). Get a legal view for your structure.

### Is OCPP 2.0.1 secure by default?

No. It defines the security mechanisms, but an implementation can still accept weak authentication or mishandle duplicate connections. SaiFlow notes that 2.0.1 "can also be vulnerable to this attack if not implemented properly" ([SaiFlow](https://www.saiflow.com/blog/hijacking-ev-charge-points-to-cause-dos/)).

## Talk to us

Want a second pair of eyes on your charger-to-CMS security before a tender or a network expansion? Send your charger models, OCPP versions and current CMS setup. WhatsApp or call **+91 63781 33780**, or [request a quote for EV charging software](https://thetrifusion.in/services/ev-charging-app-development). We reply from Jaipur, usually the same day.
