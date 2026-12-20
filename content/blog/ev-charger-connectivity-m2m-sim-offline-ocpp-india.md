---
title: "EV Charger Connectivity: M2M SIM & Offline OCPP in India"
meta_description: "Fix EV charger drops in Indian basements & highways: DoT 13-digit M2M SIM rules, Ethernet/RS-485 gateways, monthly data budgets, and OCPP offline mode."
slug: "ev-charger-connectivity-m2m-sim-offline-ocpp-india"
date: 2026-12-20
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/software-development"
target_query: "EV charger basement connectivity M2M SIM offline OCPP India"
sources:
  - "https://www.dot.gov.in/static/uploads/2026/02/62f86787a8cb5cb87ac9ab055675bb73.pdf"
  - "https://www.dot.gov.in/static/uploads/2026/02/cd99783148de26988684d267802f7681.pdf"
  - "https://www.trai.gov.in/sites/default/files/2024-08/PR_No.14of2024.pdf"
  - "https://powermin.gov.in/static/uploads/2025/08/5804f7f17e764f9ba1951183379b8e31.pdf"
  - "https://www.dot.gov.in/static/uploads/2025/07/cbf3efe646b03c856848f9b22accb0bd.pdf"
  - "https://tzi.app/developers/ocpp/1.6/operations-initiated-by-charge-point"
  - "https://tzi.app/developers/ocpp/2.0.1/transactions"
  - "https://ocpp-handbook.vercel.app/modules/07-the-transaction-lifecycle"
---

# EV Charger Connectivity in Indian Basements and Highways: M2M SIM Rules, Failover Hardware, and Offline OCPP

**Short answer:** Reliable EV charger connectivity in India requires Department of Telecommunications-compliant 13-digit M2M SIMs (not consumer SIMs), wired Ethernet or dual-SIM external-antenna failover in concrete basements and highways, and properly tuned OCPP offline authorisation queues. **TheTriFusion** engineers resilient OCPP backends and mobile apps built for Indian telecom conditions.

*By TheTriFusion team · December 20, 2026*

A charger that passes factory bench tests often turns unreliable within its first week in an Indian B2 basement or rural highway plaza. If you are scaling a CPO network with [EV charging app and CSMS development](https://thetrifusion.in/services/ev-charging-app-development), connectivity must be engineered across four layers together: DoT and TRAI M2M telecom compliance, site-matched physical backhaul, realistic cellular data budgets, and OCPP 1.6J/2.0.1 offline transaction handling.

## Why EV Charger Connectivity Fails Differently in India

Indian deployments break standard Western charger assumptions in four ways:

1. **Multi-level RCC basements:** Residential towers, IT parks, and malls place EV bays in B2 or B3 basements behind reinforced concrete slabs. Even when a driver's phone shows one bar near the ramp, an internal 4G modem inside a steel EVSE cabinet drops TLS handshakes.
2. **Highway cell-tower handoffs:** Rural highway towers run on backup generators during grid cuts. When a tower falls back to congested bands, OCPP WebSockets silently go half-open until missed pings force a full TCP/TLS teardown.
3. **Consumer SIM compliance risk:** DoT permits only 13-digit SIMs, issued under its M2M KYC framework, for new M2M connections. Retail 10-digit prepaid SIMs do not meet that framework, so installers who use them put the charger's connectivity on a non-compliant footing.
4. **Roaming visibility:** Under the [Ministry of Power's EV Charging Infrastructure Guidelines–2024](https://powermin.gov.in/static/uploads/2025/08/5804f7f17e764f9ba1951183379b8e31.pdf) (September 17, 2024), OCPP connects EVSE to the CMS and OCPI enables roaming across Network Service Providers (NSPs). Flapping chargers show stale `Available` statuses and route drivers to dead guns.

## Indian Telecom Rules and Recommendations for EV Charger SIMs

Before procuring SIMs from Airtel, Jio, Vi, or BSNL, align your hardware and contracts with two binding DoT instructions and one TRAI recommendation.

### 1. Mandatory 13-Digit M2M SIMs and KYC (DoT)

In a [DoT clarification dated June 14, 2024](https://www.dot.gov.in/static/uploads/2026/02/62f86787a8cb5cb87ac9ab055675bb73.pdf) (File No. 800-09/2010-VAS-III), the Department of Telecommunications reiterated to all telecom licensees that:
- M2M SIMs can **only** be issued under DoT's KYC framework (dated May 16, 2018, as amended)—end-user KYC cannot be dispensed with.
- **Only 13-digit SIMs** are permitted for new M2M connections to M2M Service Providers (effective October 1, 2018); retail 10-digit SIMs are not permitted.

Procure enterprise M2M SIMs via a registered telecom operator or M2M Service Provider (M2MSP) with corporate KYC and IMEI mapping, and verify that older imported EVSE modems do not hardcode 10-digit MSISDN length checks.

### 2. DoT Restrictive Features and Private APN / VPN Exemption

Under [DoT's March 21, 2024 amendment](https://www.dot.gov.in/static/uploads/2026/02/cd99783148de26988684d267802f7681.pdf) (File No. 800-09/2010-VAS-III), licensees must enforce network-level restrictive features on M2M SIMs:
- Outgoing/incoming voice calls limited to a maximum of **four (4)** predefined numbers.
- Outgoing/incoming SMS limited to a maximum of **four (4)** predefined numbers.
- Data communication limited to a maximum of **100 predefined public IPs or URLs** on a fixed APN.

Crucially, DoT explicitly states that **these restrictions do not apply to data communication on private networks or VPNs**. For medium and large CPOs, a private APN with an IPsec VPN tunnel to your CSMS cloud VPC keeps chargers off the public internet while avoiding broken OTA or NTP endpoints behind rotating cloud IPs.

### 3. Imported Chargers With Foreign eSIMs (TRAI's 6-Month Recommendation)

In [TRAI Press Release No. 14/2024 (March 21, 2024)](https://www.trai.gov.in/sites/default/files/2024-08/PR_No.14of2024.pdf), TRAI recommended that all communication profiles on any M2M eSIM fitted in an imported device on international roaming in India should be mandatorily converted or reconfigured into profiles of Indian telecom service providers (TSPs) within **six months** of activation of international roaming on that eSIM or on change of ownership of the device, whichever is earlier. This is a TRAI recommendation to the Government, not a DoT order: DoT's later [instructions on M2M eSIM usage (June 26, 2025)](https://www.dot.gov.in/static/uploads/2025/07/cbf3efe646b03c856848f9b22accb0bd.pdf) adopted parts of the recommendations, such as SM-SR ownership and switching, but point to separately notified Government instructions for roaming of foreign M2M SIMs and eSIMs. Treat the six-month conversion as a regulatory direction to plan for, and before buying imported DC chargers, ask the supplier how the eSIM profile will be switched to an Indian TSP or whether the unit accepts a physical Indian M2M SIM.

## Choosing the Right Site Connectivity Architecture

Match physical backhaul to the building structure and connector count rather than forcing a single cellular setup everywhere.

```text
BASEMENT / SOCIETY CLUSTER (6–20 Chargers)
[EVSE 1..N] --(Cat6 / RS-485)--> [Industrial Switch / Site Gateway]
                                       |
                 +---------------------+---------------------+
                 | Primary: Wired FTTH | Failover: Dual-SIM 4G Router
                 | Broadband / Lease   | + Coax to Ground MIMO Antenna
                 +---------------------+---------------------+
                                       |
                                       v
                           [CSMS Cloud (OCPP over WSS)]

HIGHWAY DC PLAZA (2–6 Fast Chargers)
[60/120 kW DC] --(Shielded Cat6)--> [DIN-Rail Dual-SIM 4G Router (Jio + Airtel M2M)]
                                           |
                              [Roof-Mounted 4G MIMO Antenna]
                                           |
                                           v
                             [Private APN / IPsec VPN -> CSMS]
```

### Backhaul Topology Comparison for Indian Sites

| Topology | Best Fit in India | Reliability | Main Failure Mode | Mitigation |
| --- | --- | --- | --- | --- |
| **Direct 4G M2M SIM inside EVSE** | Standalone street AC or single rural DC charger | Moderate | Single-carrier outage; steel cabinet RF loss | External SMA antenna outside cabinet + modem watchdog |
| **Dual-SIM 4G Router + External MIMO** | Highway DC hubs, petrol pumps, resorts | High | Slow carrier failover during tower brownouts | Two carriers (e.g., Jio + Airtel M2M) + 30 s health checks |
| **Wired Ethernet + Dual-SIM Failover** | Malls, IT parks, airports, B1–B3 basements | Very High | Building ISP reboot or firewall blocking port 443 | Static DHCP leases, CSMS WSS whitelist, ground-level 4G antenna |
| **RS-485 / Modbus Local Gateway** | Apartment societies, fleet depots (10+ AC units) | Very High | Master gateway power loss | Small DC UPS for gateway/switch + local load balancing |
| **Site Wi-Fi (Consumer AP)** | Factory bench testing only | Low | Password rotations, captive portals, idle TCP drops | Do not use for commercial public charging |

If a B2 basement has no broadband drop, run low-loss coax (LMR-400) or a PoE outdoor cellular router to the basement ramp or ground shaft, then feed every charger over shielded Cat6 via an industrial switch.

## Worked Example: Monthly Cellular Data Budget Per Connector

Leaving debug-level metering turned on drains pooled M2M plans quickly. A JSON-over-WebSocket (`wss://`) control frame (`Heartbeat`, `StatusNotification`) consumes roughly **400–900 bytes** with TCP/TLS overhead, while a rich `MeterValues` frame takes **1.2–2.5 KB**.

For one busy **60 kW DC connector** running 10 sessions/day (30 minutes each = 150 active hours/month):

| Traffic Component | Conservative Tuning | Aggressive Tuning | Monthly Data (Conservative) | Monthly Data (Aggressive) |
| --- | --- | --- | --- | --- |
| **Heartbeat + WS Pings** | 300 s heartbeat; 60 s WS ping | 30 s heartbeat; 20 s WS ping | ~35 MB | ~140 MB |
| **MeterValues (Active)** | 60 s interval (~1.5 KB round-trip) | 10 s interval (~2.0 KB round-trip) | ~13.5 MB | ~108 MB |
| **Start/Stop, Auth, Status** | 10 sessions/day (~12 KB/session) | 10 sessions/day + flapping | ~3.6 MB | ~10 MB |
| **TLS Reconnects** | Stable (~2/day × 8 KB) | Poor basement RF (~60/day) | ~0.5 MB | ~14.4 MB |
| **Logs / Diagnostics** | On-demand compressed | Continuous verbose | ~5 MB | ~50 MB |
| **Steady-State Subtotal** | — | — | **~58 MB / mo** | **~322 MB / mo** |
| **Firmware OTA** | 15 MB once/quarter | 40 MB monthly | ~5 MB/mo amortized | ~40 MB/mo |

*Note: Illustrative engineering estimates based on UTF-8 OCPP-J framing plus TLS/TCP overhead; billed usage also reflects carrier PDP session rounding.*

Set `MeterValueSampleInterval` to 30–60 seconds instead of 10 seconds to cut active-session `MeterValues` traffic by roughly 3×–6×, and gate firmware OTAs in your CSMS by backhaul type so 40 MB images never flood pooled 100 MB M2M plans.

## What Happens When the Internet Drops: OCPP 1.6J vs OCPP 2.0.1

When WAN links drop during a fiber cut or CSMS maintenance, your OCPP configuration decides whether drivers keep charging safely or sessions fail.

### OCPP 1.6J Offline Configuration Keys

Per the [tzi.app OCPP 1.6 CSMS Developer Guide](https://tzi.app/developers/ocpp/1.6/operations-initiated-by-charge-point) and [OCPP Handbook Module 7](https://ocpp-handbook.vercel.app/modules/07-the-transaction-lifecycle), five keys govern offline authorization:
- **`LocalAuthListEnabled`**: Enables CSMS-pushed RFID token lists via `SendLocalList`.
- **`AuthorizationCacheEnabled`**: Caches tokens previously authorized online.
- **`LocalAuthorizeOffline`**: Allows offline starts for tokens valid in the Local List or Cache.
- **`LocalPreAuthorize`**: Starts locally even while online to reduce tap latency on slow 4G.
- **`AllowOfflineTxForUnknownId`**: Starts offline sessions for *unknown* cards. Keep this **`false`** on public paid chargers; enable it only on gated fleet depots or free employee lots.

After reconnection, the Charge Point replays queued transaction messages (`StartTransaction`, `MeterValues`, `StopTransaction`) chronologically. Retry persistence is controlled by **`TransactionMessageAttempts`** (total attempts) and **`TransactionMessageRetryInterval`** (base wait in seconds with linear backoff: `interval × preceding attempts`). With `Attempts = 3` and `RetryInterval = 60`, the charger waits 60 s, then 120 s, then discards the poison message so later transactions are not permanently blocked.

**The OCPP 1.6J limitation:** Because the Central System assigns `transactionId` in `StartTransaction.conf`, an offline charger has no official ID until reconnect. If your CSMS rejects historical timestamps or mishandles queued replays, billing records are lost.

### How OCPP 2.0.1 Improves Offline Transactions

As detailed in the [tzi.app OCPP 2.0.1 Transactions guide](https://tzi.app/developers/ocpp/2.0.1/transactions), OCPP 2.0.1 moves transaction ID generation to the Charging Station itself:
- Every queued `TransactionEventRequest` (`Started`, `Updated`, `Ended`) carries **`offline: true`**, a charger-generated **`transactionId`**, and a monotonic **`seqNo`** (`E04.FR.01`–`E04.FR.03`).
- Upon reconnect, the CSMS reconstructs exact session order via `seqNo` and timestamps and MUST respond to every event to drain the queue.
- If a locally authorized token fails retroactive validation (`E05.FR.01`), the CSMS returns `Blocked`/`Invalid`/`Expired` in `TransactionEventResponse.idTokenInfo`, and the charger enforces `StopTxOnInvalidId` or `MaxEnergyOnInvalidId`.

| Capability | OCPP 1.6J | OCPP 2.0.1 |
| --- | --- | --- |
| **Transaction ID owner** | Central System (assigned after reconnect) | Charging Station (assigned immediately offline) |
| **Offline flag** | None (inferred from old timestamp) | Explicit `"offline": true` on `TransactionEventRequest` |
| **Replay ordering** | Chronological FIFO queue | Per-transaction `seqNo` + ISO 8601 timestamps |
| **Retroactive token block** | Limited; depends on `StartTransaction.conf` handling | Standardized `idTokenInfo` + `StopTxOnInvalidId` |

For deeper backend planning, read our [OCPP 1.6J to 2.0.1 migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india) and [EV CSMS architecture guide for India](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india).

## Billing and Driver UX Edge Cases During Outages

- **UPI QR starts require live connectivity:** A UPI QR start is confirmed in the cloud before the CSMS can send `RemoteStartTransaction`, so show an explicit `Offline` state in the driver app rather than debiting a wallet and timing out. See our guide on [EV charging payments in India (UPI, RFID, and Plug & Charge)](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).
- **RFID fallback for societies and fleets:** Pre-synced `SendLocalList` RFID cards let residents and fleet drivers charge through basement outages, settling against prepaid balances when queued messages replay.
- **Half-open WebSocket zombies:** Align `WebSocketPingInterval` (30–60 s) with server-side timeouts so Indian 4G carrier NAT tables do not silently drop idle sockets.
- **NTP clock drift:** Verify battery-backed real-time clocks and whitelist NTP servers inside your DoT M2M IP list or VPN so offline `StopTransaction` timestamps never reset to 1970 and corrupt GST invoices.

## Site Commissioning Checklist for Indian CPOs

- [ ] **In-cabinet RF test:** Measure Jio and Airtel RSRP/SINR *with the steel charger door closed*.
- [ ] **DoT 13-digit M2M SIM compliance:** Confirm corporate KYC, 13-digit MSISDN modem support, and either a private APN/VPN or a documented DoT endpoint whitelist (within 100 public IPs/URLs).
- [ ] **Basement wired/external path:** Route Cat6 Ethernet to building broadband or pull coax/PoE cellular uplink to ground level.
- [ ] **Tuned OCPP keys:** Configure `WebSocketPingInterval` (30–60 s), `HeartbeatInterval` (120–300 s), `MeterValueSampleInterval` (30–60 s), `TransactionMessageAttempts` (5+), and `TransactionMessageRetryInterval` (30–60 s).
- [ ] **Offline RFID dry run:** Set `AllowOfflineTxForUnknownId = false` on public paid units; unplug WAN and verify a full RFID start-stop-reconnect billing replay before launch.
- [ ] **Modem watchdog:** Confirm automatic modem power-cycling if the CSMS WebSocket stays down past 5 minutes.

## Engineering Resilient CSMS Connectivity With TheTriFusion

At **TheTriFusion**, we build OCPP WebSocket gateways, local authorization list sync, idempotent offline replay pipelines, and UPI timeout safeguards for Indian CPOs. Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI.

Planning a custom CSMS or white-label EV charging app for Indian basements, fleets, or highways? Review our [EV charging app and CSMS development service](https://thetrifusion.in/services/ev-charging-app-development), call or WhatsApp our Jaipur team at **+91 63781 33780**, or request a scoping quote.

## Frequently Asked Questions

### Can I use a normal 10-digit Jio or Airtel prepaid SIM inside an EV charger in India?

No. Under DoT's June 14, 2024 clarification (File No. 800-09/2010-VAS-III), only 13-digit SIMs have been permitted for new M2M connections issued to M2M Service Providers since October 1, 2018, and such SIMs can only be issued under DoT's M2M KYC framework. Use enterprise 13-digit M2M SIMs from a licensed operator or registered M2M Service Provider instead of retail 10-digit SIMs.

### How do EV chargers stay online in multi-level Indian basements?

Use wired Cat6 Ethernet from each charger to an industrial switch on building broadband, backed by a dual-SIM 4G failover router whose external MIMO antenna runs via coaxial cable to the ramp or ground floor. Where broadband is absent, pair an RS-485/Ethernet local gateway with a ground-level cellular uplink.

### Does DoT's 100-IP limit on M2M SIMs block cloud CSMS or OTA servers?

DoT's March 21, 2024 order caps public-internet M2M data at 100 predefined public IPs/URLs on a fixed APN, which can break dynamic cloud endpoints. However, the same order exempts data over private networks and VPNs—so connecting M2M SIMs via a private APN and IPsec VPN to your CSMS VPC avoids the limit cleanly.

### What happens if an imported EV charger ships with a foreign eSIM?

TRAI Press Release No. 14/2024 (March 21, 2024) recommended that all communication profiles on an M2M eSIM fitted in an imported device on international roaming in India should be converted to Indian TSP profiles within six months of roaming activation or change of ownership, whichever is earlier. It is a TRAI recommendation, not a DoT order, so confirm the current DoT position with your operator or M2M Service Provider before procurement.

### How much cellular data does one OCPP EV charger use per month?

With a 300-second heartbeat, 60-second WebSocket pings, and 60-second active `MeterValues`, one illustrative busy DC connector is estimated at roughly 50–70 MB/month for steady-state OCPP traffic (excluding OTA binaries). Aggressive 10-second metering or basement TLS reconnect loops can exceed 300 MB/month.

### Can drivers start a UPI QR-code charging session while a charger is offline?

No. UPI QR starts require live cloud communication to issue `RemoteStartTransaction`. Offline charging works only via locally cached or pre-synced RFID cards (`LocalAuthorizeOffline = true`), with transactions replayed to the CSMS for billing after reconnect.
