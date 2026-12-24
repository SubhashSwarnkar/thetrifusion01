---
title: "How to Build an EV Charging CSMS in India: Architecture"
meta_description: "Backend architecture for an OCPP charging management system in India: WebSocket gateway, idempotent sessions, meter data, tariffs, GST, OCPI and scaling."
slug: "ev-charging-management-system-csms-architecture-india"
date: 2026-12-02
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/services/devops"
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charging management system software India (build CSMS OCPP architecture)"
sources:
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-j-1.6-specification.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part4_ocpp-j-specification.pdf"
  - "https://evroaming.org/ocpi/"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_cdrs.asciidoc"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287125&lang=1&reg=1"
  - "https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418"
  - "https://github.com/steve-community/steve"
  - "https://citrineos.github.io/latest/core-concepts/architecture/"
  - "https://github.com/citrineos/citrineos-core"
  - "https://github.com/EVerest/EVerest"
  - "https://github.com/aws-samples/aws-ocpp-gateway"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://plugone.in"
  - "https://thetrifusion.in/services/ev-charging-app-development"
---

# How to Build an EV Charging Management System (CSMS) in India: Architecture, OCPP WebSockets, Transactions and Tariffs

**Short answer:** A production CSMS is a WebSocket gateway that holds one OCPP connection per charger. Behind it sit a message bus, idempotent transaction and billing services, a meter-data store and OCPI for roaming. TheTriFusion builds these as separate layers, so a retried StopTransaction, a reconnect storm or a tariff change never corrupts an invoice.

This guide is for Indian CPOs, fleets and charger OEMs deciding whether to build their own [EV charging management software (CMS & app)](https://thetrifusion.in/services/ev-charging-app-development). It covers the backend only: how OCPP connections behave, where state lives, how to bill a session exactly once, how to price it under Indian rules and how to scale. If you are shortlisting an [EV charging software development company in India](https://thetrifusion.in/services/ev-charging-app-development), ask how the CSMS keeps charger connections, session billing and operator apps as separate layers.

We have covered the surrounding topics elsewhere: the charger side in our [EVSE controller guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india), protocol versions in the [OCPP 1.6J to 2.0.1 migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india), and site power limits in [load management with OCPP smart charging](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india).

## Why the backend matters more in 2026

A PIB release dated 21 July 2026 says the BHEL portal lists 52,718 public charging stations, 16,561 of them with fast chargers for cars ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287125&lang=1&reg=1)). Each one needs a backend that knows whether it is online, who is charging and what to bill.

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* ask public stations to show location, charger type, availability, rates and extra fees, and to offer prepaid or postpaid payment. They recommend open protocols (UEI, OCPP, OCPI, OpenADR) that "must be compliant to extant provisions of cyber security". Public CPOs are also asked to register stations on BEE's national database and share annual energy sold per charger ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). You cannot report any of this reliably unless your CSMS records it reliably.

## The reference architecture in one flow

```
EV ─(IEC 61851 / ISO 15118)─► Charger controller (firmware, meter, RFID)
        │  OCPP-J over WebSocket: wss://…/ocpp/<chargerId>
        ▼
  Load balancer (TLS termination, or pass-through for client certificates)
        ▼
  OCPP gateway nodes ── connection registry (chargerId → node)
        │  validate schema, match CALL ↔ CALLRESULT, reply fast
        ▼
  Message bus (partitioned by chargerId → per-charger ordering)
        ▼
  Services: tokens/auth · transactions · tariff & billing · smart charging
            · firmware · device inventory · alerts
        ▼
  Stores: relational DB (sites, chargers, sessions, invoices)
          time-series store (meter values, status history)
        ▼
  Edges: driver app & operator console · UPI/card payments
         · OCPI 2.2.1 to eMSPs/hubs · BEE/state reporting exports
```

Open-source CSMS projects use the same split. CitrineOS runs an OCPP router and modules in front of a RabbitMQ broker and PostgreSQL, with separate Transactions, SmartCharging, Certificates and Tenant modules and a separate OCPI server ([CitrineOS architecture](https://citrineos.github.io/latest/core-concepts/architecture/)). AWS's reference gateway puts a Network Load Balancer in front of containerised gateway tasks and maps each charger socket to an MQTT client keyed by charger ID ([aws-samples/aws-ocpp-gateway](https://github.com/aws-samples/aws-ocpp-gateway)).

The main rule: **the gateway knows sockets and frames, the services know sessions and money.** Then you can redeploy billing without dropping chargers, and run 1.6J and 2.0.1 adapters into one session model.

## Layer 1: The OCPP WebSocket gateway

The charger is the WebSocket client. It connects to a URL ending in its own identity, such as `ws://centralsystem.example.com/ocpp/CP001`, and that identity is a property of the connection, not repeated in messages ([OCPP-J 1.6 §3.1.1](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-j-1.6-specification.pdf)). Gateway duties that follow from the spec:

- **Subprotocol negotiation.** The charger offers `ocpp1.6` and/or `ocpp2.0.1` in `Sec-WebSocket-Protocol`. If the server accepts none, it completes the handshake without that header and closes. For an unknown charger ID it SHOULD return HTTP 404 ([OCPP-J 1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-j-1.6-specification.pdf); [OCPP 2.0.1 Part 4](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part4_ocpp-j-specification.pdf)).
- **One CALL in flight per direction, per connection.** In 2.0.1 neither side may send a new CALL until earlier ones are answered or timed out ([OCPP 2.0.1 Part 4 §4.1.1](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part4_ocpp-j-specification.pdf)); 1.6J says the same with SHOULD. A slow handler stalls that charger, and operator commands need a per-charger outbound queue, not a direct socket write.
- **Message IDs are correlation keys, not idempotency keys.** They must be unique per sender per connection, max 36 characters ([OCPP-J 1.6 §4.1.4](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-j-1.6-specification.pdf)). After a reconnect, the same transaction event can arrive with a new ID.
- **Ping/Pong plus Heartbeat.** WebSocket pings keep mobile-network paths alive but cannot sync clocks, so at least one Heartbeat a day is still recommended ([OCPP-J 1.6 §5.3](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-j-1.6-specification.pdf)). On 4G SIM backhaul, measure your carrier's idle timeout and ping inside it.
- **Schema validation at the edge.** Reject bad payloads with the correct CALLERROR (`FormationViolation`, `PropertyConstraintViolation`…). CitrineOS validates 1.6 and 2.0.1 schemas with AJV ([citrineos-core](https://github.com/citrineos/citrineos-core)).

**Respond fast, process later.** Do only what the response needs (token lookup, transaction ID) synchronously. Push notifications, OCPI updates and invoices go on the bus. A `StartTransaction.conf` that waits on a payment gateway makes chargers time out and retry, and retries create duplicates.

## Layer 2: Connection, device and transaction state

1. **Connection state** (which node holds charger X): short-lived, in Redis or similar with a TTL the gateway refreshes, so a crashed node's routes expire. On reconnect to another node, the new connection wins.
2. **Device state** (status, firmware, configuration, last heartbeat): events plus a latest view. After an offline period, a 1.6 charger reports only its current status and errors, not every past change ([OCPP 1.6 §4.9](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)), so compute uptime from socket events and heartbeats, not status alone.
3. **Transaction state** (sessions, readings, cost): durable and audited, in the relational database.

## Layer 3: Idempotent transactions and offline replay

This is where billing is won or lost.

In OCPP 1.6, an offline charger MUST queue `StartTransaction`, `StopTransaction` and transaction meter values, then deliver them in order. The CSMS only knows a message is historical from its timestamps and SHOULD process it as normal ([OCPP 1.6 §3.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). If your CSMS keeps failing on one, the charger retries per `TransactionMessageAttempts` and `TransactionMessageRetryInterval` and then may **discard** it. A handler bug can silently delete a stop record.

Two more 1.6 rules: the CSMS must re-check the `idTag` in `StartTransaction` (it may have been authorised offline from a stale cache), yet sanity checks must never stop it replying ([OCPP 1.6 §4.8](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). And "the Central System cannot prevent a transaction from stopping" (§4.10). Always accept and record; handle disputes in billing.

In OCPP 2.0.1, `TransactionEvent` replaces these. The **station** generates a `transactionId` (max 36 characters, unique per station), each event carries a `seqNo` that increases by 1, and offline events carry `offline = true`. Because retries can arrive out of order, the CSMS knows a transaction is complete when it holds the Started seqNo *a*, the Ended seqNo *o* and every number between ([OCPP 2.0.1 Part 2, block E](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)).

| Message | Idempotency key | On a duplicate |
|---|---|---|
| 1.6 `StartTransaction` | charger + connector + idTag + `meterStart` + `timestamp` | Return the **same** `transactionId` |
| 1.6 `StopTransaction` | charger + `transactionId` | Same response; never re-bill |
| 1.6 transaction `MeterValues` | charger + `transactionId` + timestamp + measurand | Upsert |
| 2.0.1 `TransactionEvent` | charger + `transactionId` + `seqNo` | Ignore, reply normally |

Decide the awkward cases on purpose:

- **Stop before start:** create a placeholder session from the stop data and flag it. Never drop it.
- **seqNo gaps:** keep the session provisional; invoice when complete or after a timeout, with a flag.
- **Offline unknown tokens** (`AllowOfflineTxForUnknownId` in 1.6): agree in advance whether to bill the site host, write off or chase.

Bill from **energy register readings**. In 1.6, `meterStart`/`meterStop` are integers in Wh and the default measurand is `Energy.Active.Import.Register` ([OCPP 1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). Register deltas survive missing samples; summed power readings do not.

## Layer 4: Meter values and time-series storage

Store meter data in two shapes:

- **Raw samples** in a time-series store, partitioned by time and keyed by charger, connector and measurand, with both the charger's timestamp and your receive time. The gap between them reveals replayed data and bad charger clocks. OCPP recommends UTC for all time values ([OCPP 1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)), and SteVe's setup notes ask for a UTC database too ([SteVe](https://github.com/steve-community/steve)). Convert to IST only for display and invoices.
- **Session aggregates** in the relational database (start/stop registers, Wh, duration, idle time). Billing reads these, not raw samples.

## Layer 5: Tariff and billing engine with Indian rules

The MoP 2024 guidelines say the fee charged to customers comprises the electricity tariff (pass-through), a service charge, land cost (pass-through) and GST as applicable (cl. 8). Clause 10 sets service-charge ceilings, excluding GST and land cost, until 31 March 2028, subject to annual review ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

| Charger type | Solar hours (9 AM–4 PM) | Non-solar hours (4 PM–9 AM) |
|---|---|---|
| AC (slow) | ₹3.00 per unit | ₹4.00 per unit |
| DC (fast) | ₹11.00 per unit | ₹13.00 per unit |

Stations must also display per-unit rates and service charges. So the engine needs time-of-day bands, per-component prices, and a ceiling check stored as dated configuration.

Design rules that survive audits:

- **Versioned tariffs.** Price each session with the version active at its start, saved on the session. Edits never reprice history.
- **Integer money.** Paise and Wh; round once, at a documented step.
- **Split at band edges.** A 3:30–5:00 PM session crosses the 4 PM boundary; use clock-aligned register readings or record that you interpolated.
- **Itemised receipts:** energy, service charge, idle fee, discounts, then tax.
- **Prepaid wallets and UPI:** reserve at start, settle at stop, refund the difference, in a double-entry ledger with settlement idempotent on session ID.
- **Credit notes, not edits.** OCPI uses the same rule: a CDR "cannot be changed or replaced once sent", so you issue a Credit CDR with negative totals and then a new CDR ([OCPI 2.2.1 CDRs](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_cdrs.asciidoc)). Build one correction path for both.

### GST on sessions

The Karnataka AAR held on 13 July 2023 (Chamundeshwari Electricity Supply Corporation) that EV battery charging is a supply of service under SAC 998714 at 18%, with energy and service charges treated together ([LiveLaw](https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418)). An advance ruling binds only its applicant, so confirm with your CA and keep the tax engine configurable: rate, SAC, CGST+SGST vs IGST, GSTIN capture for fleet invoices, and invoice series per GSTIN. The 5% GST on chargers and charging stations ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2287125&lang=1&reg=1)) concerns hardware, not the sessions you bill.

## Layer 6: Multi-tenancy for CPOs, franchises and site hosts

Indian networks mix CPOs, franchisees, site hosts on revenue share and fleets on corporate accounts. Design for it from day one:

- **Tenant ID on every row**, enforced in the data layer (PostgreSQL row-level security is a good backstop), not only in API filters.
- **Hierarchy:** CPO → sub-operator → site → charger → connector, with tariffs, revenue shares and alert routing inherited downward.
- **Settlements generated from the same session rows** as the driver's receipt.
- **Charger IDs unique across tenants**, because OCPP routes on the ID in the URL.

## Layer 7: OCPI hook for roaming

OCPP talks to hardware, and OCPI talks to other businesses. The EVRoaming Foundation describes OCPI as the link between eMSPs and CPOs, used peer-to-peer or via hubs, covering locations, live status, tariffs, sessions, CDRs, remote start/stop and smart charging. The current version is 2.3.0 ([EVRoaming Foundation](https://evroaming.org/ocpi/)).

Treat OCPI as a **consumer of domain events**: status feeds Locations, session updates feed Sessions, priced sessions become CDRs, and partner tokens reach your auth service. Queue outbound pushes with retries so a slow partner never blocks a charger. For UBC and hubs, see our [UBC checklist](https://thetrifusion.in/blog/unified-bharat-e-charge-ev-charging-app-checklist-2026).

## Layer 8: Security profiles, TLS and certificates

A Central System SHOULD NOT accept unencrypted OCPP-J from the internet ([OCPP-J 1.6 §6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-j-1.6-specification.pdf)). The 1.6 Security Whitepaper and OCPP 2.0.1 define three profiles: Basic Auth without TLS (trusted networks only), TLS with Basic Auth, and TLS with client certificates. Only one is active at a time ([1.6 Security Whitepaper](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6-security-whitepaper-edition-2.pdf); [OCPP 2.0.1 Part 2](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)).

- **Profile 2:** terminate TLS at the edge; check a per-charger hashed password; rotate passwords per charger, never one shared secret.
- **Profile 3:** the gateway must see the client certificate. A load balancer that terminates TLS and drops it breaks profile 3, so choose the load balancer after choosing the profile.
- **Clocks:** a charger with the wrong time cannot validate your certificate; 2.0.1 suggests NTP, mobile-network time or an installer tool.
- Put the console and public APIs on a **separate entry point** from the OCPP endpoint.

## Layer 9: Horizontal scaling and "sticky sessions"

A WebSocket stays on the node where it landed until it drops. The real problems are:

- **Routing commands.** A "remote stop" request lands on any API server. Look up the owning node in the registry and publish to that node's channel, as AWS's sample does with per-charger MQTT subscriptions. The registry is your stickiness; do not rely on cookie-based load-balancer stickiness.
- **Ordering.** Partition the bus by charger ID: in-order per charger, parallel across chargers.
- **Reconnect storms.** After an outage or deploy, many chargers send `BootNotification` together. If the CSMS replies with a status other than `Accepted`, the `interval` sets the minimum wait before the next attempt ([OCPP 1.6 §4.2](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). That is your built-in backpressure. Keep boot handling cheap and drain gateway nodes gradually during deploys.
- **Scale signals.** Autoscale services on bus lag; scale gateways on open connections and memory.

## Layer 10: Observability

- Connected chargers by model, firmware and tenant; reconnects per hour.
- CALL latency and timeouts by message type. Rising `RemoteStartTransaction` timeouts are what drivers feel as "the app doesn't work".
- CALLERROR counts by code, to catch firmware quirks after vendor updates.
- Integrity: open sessions after N hours, seqNo gaps, offline-replayed sessions, zero or negative energy.
- Billing: pending invoices, wallet settlement failures, OCPI CDR push failures.

Log every raw OCPP frame (charger, direction, message ID) for a fixed retention period. When a site host disputes a bill, the frames settle it.

## Build vs open source vs white-label

| Factor | Build from scratch | Start from open source | White-label SaaS CSMS |
|---|---|---|---|
| Time to first charger | Slowest | Fast for OCPP basics | Fastest |
| OCPP coverage | What you build and test | SteVe: up to 1.6J incl. security extensions; CitrineOS: 1.6, 2.0.1, 2.1 ([SteVe](https://github.com/steve-community/steve); [CitrineOS](https://citrineos.github.io/latest/core-concepts/architecture/)) | Vendor roadmap |
| Licence | Yours | SteVe: GPL; CitrineOS: Apache 2.0 ([citrineos-core](https://github.com/citrineos/citrineos-core)) | Subscription contract |
| Indian billing (fee split, GST, UPI) | Built to your rules | You add it | Varies; test it |
| Data ownership and exit | Full | Full | Contract-dependent |
| Best for | Large CPOs with unusual models | Teams with engineers | Small networks testing demand |

Two cautions. SteVe's README notes that Powerfill's OCA certificate applies to Powerfill's backend, not to SteVe on its own, so open source does not mean certified ([SteVe](https://github.com/steve-community/steve)). And EVerest is a charger-side stack (OCPP client, ISO 15118, IEC 61851), not a CSMS ([EVerest](https://github.com/EVerest/EVerest)). It is useful for testing your backend, not for replacing it.

A practical middle path is a **custom codebase you own, built on proven parts**: your own session model, billing and tenancy, with tested OCPP libraries where the licence fits. TheTriFusion's EV charging CMS plans are published as starting from ₹4,50,000 ex-GST, with code ownership ([service page](https://thetrifusion.in/services/ev-charging-app-development)). Scope sets the final quote.

## CSMS architecture checklist

- [ ] One OCPP endpoint negotiating 1.6J and 2.0.1; unknown IDs rejected at handshake
- [ ] TLS on the internet; security profile per charger model; load balancer fits profile 3
- [ ] Connection registry with TTL; per-charger outbound queue with timeouts
- [ ] Fast replies; heavy work on a bus partitioned by charger ID
- [ ] Idempotency on business keys, not message IDs
- [ ] Offline replay tested: queued start/stop, out-of-order events, seqNo gaps, stop-before-start
- [ ] Billing from register deltas (Wh), money in paise, tariff version per session
- [ ] ToD bands and MoP service-charge ceilings as dated configuration
- [ ] Configurable GST, confirmed with your CA
- [ ] One credit-note path for invoices and OCPI CDRs
- [ ] Tenant ID enforced in the data layer
- [ ] UTC storage, IST display, charger clock drift monitored
- [ ] Raw frame log; integrity and billing dashboards
- [ ] Load test with simulated chargers, including a full-fleet reconnect

## How TheTriFusion approaches CSMS builds

Our live client case study, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), is an EV charging platform for which we built an operator CMS/CSMS, iOS, Android and web driver clients, OCPP for direct charger connection and OCPI roaming through the ChargeIndia hub. Owner-confirmed charger integrations include Ecoplug, Sonic and ChargeMOD. The public [plugone.in](https://plugone.in) site lists OCPP 1.6J/2.0.1, OCPI 2.2.1 roaming and dynamic peak/off-peak tariffs in its CMS. We do not publish PlugOne session or revenue numbers because the product owner has not shared figures we can verify.

On a new CSMS, the work typically splits across [custom software development](https://thetrifusion.in/services/software-development) (gateway, transactions, tariffs, tenancy), [DevOps](https://thetrifusion.in/services/devops) (load balancers, registry, observability, zero-downtime gateway deploys) and the driver and operator apps.

Planning a CSMS, or replacing one that loses sessions? Send us your charger models, OCPP versions and billing model. WhatsApp or call **+91 63781 33780**, or get a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

## FAQ

### What is the difference between a CMS, CSMS and CPMS?

Mostly naming. OCPP 2.0.1 says CSMS, OCPP 1.6 says Central System, and Indian vendors often say CMS or CPMS. What matters is whether the system includes billing, multi-tenancy and roaming, or only device control.

### Which OCPP version should a new Indian CSMS support?

Both. The OCA says 1.6 is still widely used as the industry moves to 2.x, and that 1.6 and 2.0.1 are not compatible ([OCA](https://openchargealliance.org/protocols/open-charge-point-protocol/)). Build two adapters feeding one session model.

### How do I stop double billing when a charger retries?

Make handlers idempotent on business keys (station + connector + idTag + meterStart + timestamp for 1.6 starts; station + transactionId + seqNo for 2.0.1) and return the original response for duplicates. Never use the OCPP message ID.

### What happens to sessions while a charger is offline?

The charger queues transaction messages and sends them in order on reconnect, and the CSMS should process them normally ([OCPP 1.6 §3.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). Flag replayed sessions, re-check offline-authorised tokens and bill from register readings.

### Is GST charged on EV charging sessions in India?

A Karnataka AAR held in 2023 that EV charging is a service under SAC 998714 at 18%, covering energy and service charges together ([LiveLaw](https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418)). It binds only the applicant, so confirm with your CA and keep the rate configurable.

### Can a CSMS charge any price at public chargers?

No. The MoP 2024 guidelines cap service charges until 31 March 2028 at ₹3/₹4 per unit for AC and ₹11/₹13 for DC (solar/non-solar hours), excluding GST and land cost ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

### Do I need sticky sessions on my load balancer for OCPP?

Not cookie stickiness. You need a connection registry so commands reach the node holding the socket, and a load balancer that passes client certificates through if you use security profile 3.

### Should I start with SteVe or CitrineOS?

Both handle OCPP well as starting points: SteVe (GPL, up to 1.6J) and CitrineOS (Apache 2.0, 1.6 to 2.1). Neither gives you Indian billing, GST invoices or UPI wallets out of the box, so budget for those.
