---
title: "OCPI Roaming in India: CPO, eMSP and Hub Guide"
meta_description: "OCPI 2.2.1 and 2.3.0 for Indian CPOs and eMSPs: credentials handshake, modules, hubs, INR tariffs with GST, CDR settlement and a build checklist."
slug: "ocpi-roaming-guide-india-cpo-emsp-hub"
date: 2026-12-07
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "OCPI protocol India / OCPI vs OCPP / OCPI 2.2.1 implementation guide"
sources:
  - "https://github.com/ocpi/ocpi/tree/release-2.2.1-bugfixes"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/credentials.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/transport_and_format.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/topology.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/terminology.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/types.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_tariffs.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_sessions.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_cdrs.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_commands.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_tokens.asciidoc"
  - "https://github.com/ocpi/ocpi/tree/2.3.0/release/core"
  - "https://github.com/ocpi/ocpi/blob/2.3.0/release/core/changelog.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/2.3.0/release/core/mod_invoice_reconciliation.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/2.3.0/release/core/types.asciidoc"
  - "https://github.com/ocpi/ocpi/blob/2.3.0/release/core/mod_tariffs.asciidoc"
  - "https://ocpi.github.io/openapi-specification/ocpi/2.3.0/"
  - "https://ocpi.github.io/openapi-specification/ocpi/2.3.0/roles/cpo-interface.html"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/changelog.asciidoc"
  - "https://evroaming.org/ocpi/"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://chargeindia.com/business"
  - "https://github.com/Pulse-Energy/ubc-ocpi-adaptor"
  - "https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418"
  - "https://gstcouncil.gov.in/sites/default/files/AAR/karnataka_state_aar_no._24-2023_of_chamundeswari_electricity_supply.pdf"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# OCPI Roaming in India: An Engineering Guide for CPOs, eMSPs and Hubs

**Short answer:** OCPI is the API between charging businesses. A CPO shares locations, tariffs, sessions and CDRs, and an eMSP sends tokens and commands, directly or through a hub. OCPP is a different layer, between a charger and its own backend. TheTriFusion builds both. The usual failure points are tariffs, IDs and stale charger status.

This guide is for engineering leads at Indian CPOs, app companies and fleets asked to "add roaming" (work we do under [EV charging app development](https://thetrifusion.in/services/ev-charging-app-development)). It walks through OCPI 2.2.1 module by module, flags what 2.3.0 changes, and covers what the spec leaves to you: INR tariffs with GST, IST time-of-day pricing and month-end CDR settlement. Token types and whitelists are in our [payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge); the event bus behind OCPI is in our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india).

---

## OCPP vs OCPI: two different conversations

| | OCPP | OCPI |
|---|---|---|
| Connects | One charger ↔ its operator's CSMS | One business's platform ↔ another's (CPO ↔ eMSP, either side ↔ hub) |
| Transport | WebSocket, charger keeps the connection open | REST over HTTPS, JSON, both sides host endpoints |
| Who starts the link | The charger dials the CSMS | Credentials exchange, then either side calls the other |
| Unit of data | Messages (BootNotification, StartTransaction, MeterValues…) | Objects (Location, EVSE, Tariff, Session, CDR, Token) |
| Typical question it answers | "Start charging on connector 1" | "Which of your EVSEs are free, at what price, and what did my driver owe?" |
| In India's 2024 MoP guidelines | Defined as the EVSE ↔ charger management system protocol | Defined as the protocol for roaming between public charging networks |

The last row comes from the Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure – 2024*. They define both protocols and advise public CPOs to adopt open standards such as UEI, OCPP, OCPI and OpenADR. These are recommendations, not mandates ([MoP guidelines 2024, BEE copy](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf), definitions and clauses 12(3) and 13(2)).

```
 Driver app (eMSP)                         Charging network (CPO)
 ┌────────────┐   OCPI (REST, both ways)   ┌──────────────┐   OCPP (WebSocket)   ┌─────────┐
 │ eMSP       │ ◄────────────────────────► │ CPO CSMS     │ ◄──────────────────► │ Charger │
 │ backend    │      or via a Hub          │              │                      └─────────┘
 └────────────┘                            └──────────────┘
   owns the driver,                          owns the hardware,
   token and invoice                         tariff and CDR
```

A charger never talks to an eMSP. Every OCPI command ends with the CPO turning it into an OCPP call.

## Roles: CPO, eMSP, Hub and the others

The OCPI 2.2.1 terminology defines these roles ([terminology](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/terminology.asciidoc)):

- **CPO** operates charge points; **eMSP** gives drivers access to charging; a **Hub** connects many CPOs to many eMSPs.
- **NSP** (navigation, locations only), **NAP** (national database of public locations) and **SCSP** (smart charging provider) are the minor roles.

In India a CPO with its own app is also an eMSP. Since 2.2, one connection can carry both roles: the credentials object lists every role a platform plays, each with its own country code and party ID ([credentials module](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/credentials.asciidoc)). Model roles as data, and key every partner by **country code + party ID** (`IN` + a 3-character ID), never by URL or company name.

## Step zero: credentials handshake and version negotiation

Nothing works until two platforms have exchanged tokens. The 2.2.1 flow ([credentials module](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/credentials.asciidoc)):

```
Receiver (R)                                         Sender (S)
    │  creates CREDENTIALS_TOKEN_A                        │
    │── token A + versions URL (out of band, securely) ──►│
    │                                                     │
    │◄── GET /versions          (Authorization: Token A) ─│
    │◄── GET /2.2.1 details     (Token A) ────────────────│  S picks a version both support
    │◄── POST /credentials {token B, S's versions URL} ───│
    │── GET S's /versions, /2.2.1 (using token B) ───────►│  R stores S's endpoints
    │── 200 {token C, R's business details} ─────────────►│
    │                                                     │
    │   From now on: S calls R with token C,              │
    │                R calls S with token B. Token A is dead.
```

Where teams lose days:

1. **Base64 the token in the header.** The value is `Authorization: Token <base64(token)>`. The spec itself warns that many 2.1.1 and 2.2 implementations send the token unencoded. If you connect to older partners, you need a per-partner flag ([transport and format](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/transport_and_format.asciidoc)).
2. **A second POST is an error.** In both 2.2.1 and 2.3.0 the credentials POST must return HTTP 405 if the client is already registered ([credentials module](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/credentials.asciidoc); [2.3.0 OpenAPI CPO interface](https://ocpi.github.io/openapi-specification/ocpi/2.3.0/roles/cpo-interface.html)). Re-registration and upgrades use PUT.
3. **Rotate tokens.** The spec advises renewal at least monthly, and immediately on suspected compromise. Make rotation a console button, not a database edit.
4. **Store endpoints per partner, per version.** Upgrades and endpoint changes both arrive as a PUT on credentials.

## The modules and who sends what

| Module | Data owner / sender | Main direction | Common pitfall |
|---|---|---|---|
| **Locations** (Location → EVSE → Connector) | CPO | CPO pushes PUT/PATCH; eMSP pulls on first sync | Status not pushed on every charger state change; hardware IDs used as `uid` |
| **Tariffs** | CPO | CPO pushes | Prices that live in the app's UI code, not in tariff objects; GST handled outside the object |
| **Sessions** | CPO | CPO PUTs, then PATCHes charging periods and cost | Session ID mismatches between OCPP transaction and OCPI session |
| **CDRs** | CPO | CPO POSTs (push preferred), eMSP may GET | Editing a sent CDR instead of crediting it |
| **Tokens** | eMSP | eMSP pushes; CPO may call real-time authorize | Whitelist and token-type handling (see the payments guide linked above) |
| **Commands** | eMSP sends, CPO executes | Synchronous accept, then asynchronous result | Treating the HTTP 200 as "charging started" |
| **ChargingProfiles** | eMSP/SCSP requests, CPO applies | Async, like Commands | Promising load control the charger's OCPP firmware can't do |
| **HubClientInfo** | Hub | Hub → clients | Ignoring it, then routing to a partner the hub has marked offline |

Module definitions are from the 2.2.1 spec files on [GitHub](https://github.com/ocpi/ocpi/tree/release-2.2.1-bugfixes). OCPI 2.3.0 keeps these modules and adds optional Payments and Bookings modules plus an Invoice Reconciliation module ([OCPI repository README and changelog](https://github.com/ocpi/ocpi/blob/2.3.0/release/core/changelog.asciidoc)).

### Push vs pull

The spec is clear on the default. During normal operation the sender pushes, which keeps latency low. The pull (GET) interface is for the first connection and for catching up after downtime ([Locations module](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc)). For CDRs, push is "the preferred model" ([CDRs module](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_cdrs.asciidoc)).

Build both: **push** from a durable outbound queue with per-partner retries (a slow partner must never block your OCPP gateway), and **pull** as a scheduled repair job using `date_from` and the `Link`/`X-Total-Count` pagination headers. Objects can change while you page, so de-duplicate.

## Peer-to-peer vs hub

OCPI began as a bilateral protocol. Hubs were used with 2.1.1 even though that version wasn't designed for them. Since 2.2, hub routing is part of the spec ([topology](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/topology.asciidoc)). Through a hub, every request carries `OCPI-to-country-code`, `OCPI-to-party-id`, `OCPI-from-country-code` and `OCPI-from-party-id`. A hub sends a **new** `X-Request-ID` on each hop but keeps the **same** `X-Correlation-ID` end to end ([transport and format](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/transport_and_format.asciidoc)). Log the correlation ID on every line. When a partner disputes a session, it is the only thread that connects your logs, the hub's logs and theirs.

Indian context: ChargeIndia describes itself as "the country's first OCPI hub" and says operators connect once to reach charging networks with standardised APIs, tariffs, status updates and settlement ([ChargeIndia for Business](https://chargeindia.com/business)). Treat its coverage claims as self-reported and confirm which networks are live before you sign. EVRoaming Foundation notes that many organisations use OCPI in a hybrid way: peer-to-peer with some partners and through hubs for others ([EVRoaming Foundation](https://evroaming.org/ocpi/)). Plan for hybrid from day one by putting a routing layer in front of partner connections.

## One roaming session, end to end

An eMSP driver starts charging at a CPO's DC charger from the app. Times are UTC on the wire.

```
 #   From → To        Message (OCPI unless marked OCPP)
 1   Driver → eMSP    taps Start in the app
 2   eMSP → CPO       POST commands/START_SESSION
                      {token, location_id, evse_uid, connector_id?, response_url}
 3   CPO → eMSP       HTTP 200 CommandResponse: ACCEPTED, timeout = N s  (sync)
 4   CPO → Charger    OCPP remote start
 5   Charger → CPO    OCPP accepted, transaction starts
 6   CPO → eMSP       POST response_url  CommandResult: ACCEPTED  (async)
 7   CPO → eMSP       PUT sessions/{id} (PENDING), then PATCH status ACTIVE
 8   CPO → eMSP       PATCH sessions/{id}  charging_periods, total_cost  (repeats;
                      the app shows live kWh)
 9   Driver → eMSP    taps Stop
10   eMSP → CPO       POST commands/STOP_SESSION  (same sync + async pattern)
11   CPO → Charger    OCPP remote stop
12   CPO → eMSP       PATCH sessions/{id}  status = COMPLETED
13   CPO → eMSP       POST cdrs  (final, priced, immutable)
14   Settlement       eMSP bills the driver; CPO bills the eMSP per CDR
                      (or the reverse, with reverse billing)

 Through a hub, each eMSP ↔ CPO call passes via the hub, which routes it
 by the OCPI-to-country-code and OCPI-to-party-id headers.
```

What the sequence hides:

- **ACCEPTED does not mean charging.** The synchronous `CommandResponse` only means the CPO accepted the request. The real outcome arrives later on `response_url`. OCPI doesn't require retries, so that callback may never arrive. The eMSP uses the `timeout` (in seconds) from the response to decide when to give up and tell the driver ([Commands module](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_commands.asciidoc)).
- **OCPP 1.x multi-connector EVSEs.** 2.2.1 added `connector_id` to StartSession and the `START_SESSION_CONNECTOR_REQUIRED` capability for exactly this case ([2.2.1 changelog](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/changelog.asciidoc)). Dual-gun DC units need it set correctly.
- **PENDING may never start.** The spec says a pending session "might never become an active session" ([Sessions](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_sessions.asciidoc)), so release wallet holds on timeout or INVALID.
- **Map IDs once:** OCPP `transactionId` ↔ OCPI `session.id` ↔ `cdr.id` ↔ invoice number. Most disputes become lookups in this table.

## Tariffs in INR with GST: a worked example

OCPI doesn't know about GST. It knows about currencies, price components and tax percentages. In **2.2.1**, each price component has an optional `vat` percentage, and totals are a `Price` with `excl_vat` and an optional `incl_vat`. The spec adds that leaving out `vat` is not the same as `0.0` ([Tariffs](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_tariffs.asciidoc), [types](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/types.asciidoc)). Currency is an ISO 4217 code, which for India is `INR`.

Which rate goes into `vat` is a tax question, not a protocol question. The most-cited reference is a 2023 advance ruling in which the Karnataka AAR held that EV battery charging (energy plus service charge) is a single supply of service under SAC 998714, taxed at 18% GST under entry 25(ii) of Notification 11/2017-Central Tax (Rate) ([LiveLaw report](https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418); [ruling PDF](https://gstcouncil.gov.in/sites/default/files/AAR/karnataka_state_aar_no._24-2023_of_chamundeswari_electricity_supply.pdf)). An advance ruling binds only the applicant and its tax officers, it is not a CBIC circular, and rates can change, so do not treat 18% as settled law for every operator. Get the rate from your CA and store it as configuration, not code. This section is engineering guidance, not tax or legal advice.

**Illustrative tariff, not a real price:** ₹20 per kWh before tax, using the 18% rate from that ruling purely as an example.

```json
{
  "country_code": "IN",
  "party_id": "ABC",
  "id": "DC-STD-01",
  "currency": "INR",
  "elements": [
    { "price_components": [
        { "type": "ENERGY", "price": 20.00, "vat": 18.0, "step_size": 1 }
    ] }
  ],
  "last_updated": "2026-12-07T04:30:00Z"
}
```

A 25 kWh session works out to: 25 × ₹20 = ₹500.00 `excl_vat`; tax ₹90.00; ₹590.00 `incl_vat`. Three things to settle before go-live:

1. **Rounding is yours to define.** The spec says it has no rounding parameters, because rounding depends on law, contracts and currency. Write the rule (per line or per total, paise precision) into the roaming agreement and implement it the same way on both sides.
2. **`step_size` changes the bill.** For time-based components, the last period is rounded up to the step. The spec's own example bills 45 minutes of parking for 42 minutes used.
3. **CGST/SGST/IGST split.** 2.2.1 has a single percentage per component. **2.3.0** replaces `excl_vat`/`incl_vat` with `before_taxes` plus a `taxes` list of `TaxAmount` entries, each with `name`, optional `account_number`, optional `percentage` and `amount`. It also adds a tariff-level `tax_included` field ([2.3.0 types](https://github.com/ocpi/ocpi/blob/2.3.0/release/core/types.asciidoc), [2.3.0 tariffs](https://github.com/ocpi/ocpi/blob/2.3.0/release/core/mod_tariffs.asciidoc)). The spec added this for North American taxes and does not mention GST. Our reading is that the structure can still carry Indian invoice lines: separate CGST and SGST entries (or one IGST entry), with your GSTIN in `account_number`. That mapping is a convention to agree with each partner and your CA, not something OCPI mandates. It is a reason to plan for 2.3.0, and a breaking change to account for when you do.

Keep one tariff engine for your app, RFID, OCPI partners and UBC. The MoP 2024 guidelines expect public stations to display charging rates and any additional fees (clause 12(2)(ii)), so a roaming app must show the same numbers your own screens do.

## Time zones: UTC on the wire, IST in the rules

Two rules in the spec look simple and cause trouble in practice:

- **Every DateTime is UTC.** A timestamp without a zone designator is treated as UTC, and the spec notes that `+00:00` is not the same as UTC ([types](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/types.asciidoc)). Never send `+05:30` timestamps.
- **Tariff restrictions use local time.** `start_time`, `end_time` and `start_date` in TariffRestrictions are local times in the Location's `time_zone`. Set that to the IANA value `Asia/Kolkata`.

So a "solar hours" discount from 10:00 to 16:00 IST is written as `"start_time": "10:00"`, while a session starting at 10:00 IST reports `start_date_time` as `04:30:00Z`. Unit-test a session that crosses 16:00 IST; it catches any code that mixes the two clocks.

## EVSE `uid`, `evse_id` and stale location data

**`uid` is forever.** An EVSE `uid` "can never be changed", and EVSEs are never deleted, only set to `REMOVED`. So the spec advises against hardware identifiers as `uid`: move a charger from a Jaipur mall to a highway site and uniqueness breaks ([Locations](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_locations.asciidoc)). Generate a UUID per installation, keep OCPP `chargePointId` + `connectorId` in your own mapping table, and put the human-readable eMI3-style ID in `evse_id`.

**Connector types need care in India.** The OCPI connector enum covers Type 2, CCS2, CHAdeMO, GB/T and IEC 60309, but it has no exact values for India's LEVDC and LECCS light-EV connectors. Our [connector standards guide](https://thetrifusion.in/blog/ev-charger-connector-standards-india-bharat-ac001-ccs2-lev) has the full mapping. 2.3.0 turns several enums into OpenEnums and adds a Parking object with `vehicle_types` such as `MOTORCYCLE`. That matters for networks that serve two- and three-wheelers.

**Stale status ruins roaming.** An eMSP can only show what you push. Practical rules:

- Every OCPP `StatusNotification` that changes OCPI status becomes an EVSE PATCH within seconds.
- If a charger's WebSocket drops, mark its EVSEs `UNKNOWN` (the spec's status "also used when offline") after a grace period, never leave them `AVAILABLE`.
- Run a nightly full pull comparison against each major partner, and alert on any difference.
- Set `last_updated` honestly, because partners use it for incremental pulls.

## CDR settlement and reconciliation

A CDR is final. Once sent it "cannot be changed or replaced". You fix mistakes with a **Credit CDR** (`credit: true`, negative amounts, new ID) followed by a new CDR ([CDRs](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_cdrs.asciidoc)). The CSMS architecture guide linked above explains how to share one correction path between invoices and CDRs.

What 2.2.1 doesn't give you is a way to agree on **which CDRs an invoice covers**. OCPI 2.3.0 Edition 2 adds an **Invoice Reconciliation** module for this (the repository's compatibility table still lists Edition 2 as planned at the time of writing, so check whether your partner supports it) ([module text](https://github.com/ocpi/ocpi/blob/2.3.0/release/core/mod_invoice_reconciliation.asciidoc)). It supports *direct billing*, where the CPO invoices the eMSP, and *reverse billing*, where the eMSP issues a credit invoice to the CPO, over the same interface. An invoice covers the CDR IDs listed in its record, not every CDR in a date range. In the spec's example, a CDR that arrives after month end but before the record is published is left out on purpose.

On 2.2.1, build the same thing internally: freeze each billing period by a list of CDR IDs (not timestamps), sum `total_cost` with the agreed rounding rule, exchange and diff the ID list with the partner, queue mismatches with reason codes (missing, duplicate, amount differs, credited), and book credit CDRs in the period they were issued without reopening closed ones.

## OCPI 2.2.1 vs 2.3.0: which to build

| Area | 2.2.1 | 2.3.0 |
|---|---|---|
| Status | Widely deployed; bugfix branch maintained | Current release, published as core plus optional modules ([README](https://github.com/ocpi/ocpi/tree/2.3.0/release/core)) |
| Taxes | `vat` % per component; `excl_vat`/`incl_vat` | `before_taxes` + list of named `TaxAmount`s; `tax_included` on Tariff |
| Extensibility | Fixed enums | OpenEnums; custom modules/fields allowed |
| Locations | Location/EVSE/Connector | Adds Parking (vehicle types, incl. disabled access), accepted eMSP contracts per EVSE, support phone |
| Hubs | Hub role, HubClientInfo | Hub party ID in Credentials; hub clients reported as normal roles |
| Settlement | CDRs + Credit CDRs | Adds Invoice Reconciliation (Edition 2, listed as planned) |
| Payments/booking | — | Optional Payments (terminals) and Bookings modules |

Sources: [2.3.0 changelog](https://github.com/ocpi/ocpi/blob/2.3.0/release/core/changelog.asciidoc) and [EVRoaming Foundation](https://evroaming.org/ocpi/), which also says 2.3.0 is going through CENELEC to become a Technical Specification and that 3.0 is targeted for mid-2027.

Our view for Indian teams: **ship 2.2.1 first if your hub or first partner runs it, but keep versions pluggable**, with per-version serializers over one domain model. The open-source [UBC OCPI adaptor from Pulse Energy](https://github.com/Pulse-Energy/ubc-ocpi-adaptor) is an OCPI **2.2.1** eMSP server that takes CPO locations, tariffs, sessions and CDRs and bridges them to Unified Bharat e-Charge's Beckn protocol, so clean 2.2.1 data also helps with UBC ([our UBC checklist](https://thetrifusion.in/blog/unified-bharat-e-charge-ev-charging-app-checklist-2026)).

## Implementation checklist

**Foundations**
- [ ] Partner registry keyed by country code + party ID, with roles, versions and endpoints stored per partner
- [ ] Credentials flow (A → B → C), PUT for upgrades and rotation, DELETE for unregistering
- [ ] Per-partner flag for Base64 vs raw token (legacy partners)
- [ ] `X-Request-ID` per hop, `X-Correlation-ID` propagated and logged everywhere
- [ ] Routing headers when a hub is involved; HubClientInfo consumed

**Data**
- [ ] EVSE `uid` generated, never hardware-derived; `REMOVED` instead of delete
- [ ] `time_zone: Asia/Kolkata` on every Location; all wire timestamps in UTC `Z`
- [ ] Tariffs as data in one engine; `currency: INR`; `vat` set explicitly; rounding rule agreed in writing
- [ ] Connector types mapped, with documented handling for LEV connectors without an exact enum value

**Flows**
- [ ] Outbound push queue with retries; scheduled pull repair using `date_from` and pagination
- [ ] Commands: handle sync ACCEPTED and async result separately, with timeout handling and wallet release
- [ ] OCPP transaction ↔ OCPI session ↔ CDR ↔ invoice ID map
- [ ] Credit CDR path; period freeze by CDR ID list; reconciliation diff and mismatch queue

**Operations**
- [ ] Partner console (health, last push/pull per module, token rotation) and alerts on status drift, CDR push failures and command timeouts
- [ ] Sandbox test with each partner or hub before production credentials

## Where TheTriFusion fits

[PlugOne](https://plugone.in) is a live TheTriFusion client. Its [case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) lists what we delivered: a CMS/CSMS, iOS, Android and web clients, OCPP for direct charger connection and OCPI roaming through the ChargeIndia hub, with Ecoplug, Sonic and ChargeMOD named as tested or integrated networks. For backend-only work, such as a partner console or reconciliation service on an existing CSMS, see [custom software development](https://thetrifusion.in/services/software-development).

## FAQ

### Is OCPI mandatory for charging operators in India?
No. The Ministry of Power's 2024 guidelines *recommend* open protocols, including OCPI, for public CPOs ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Individual tenders or roaming partners may still require it, so check each RFP.

### Do I need OCPI if my chargers already run OCPP?
Only if another business needs to use your chargers or you need theirs. OCPP connects your chargers to your backend. OCPI is what lets an app you don't own discover, start and settle sessions on them.

### Should we connect to a hub or do bilateral deals?
Use a hub for coverage and fewer integrations. Use bilateral connections for a few high-volume partners with custom terms. Many operators do both, so build a routing layer that supports either.

### How do we show GST correctly in OCPI?
In 2.2.1, set `vat` on each price component and send `excl_vat` and `incl_vat` totals. In 2.3.0, use `before_taxes` with a `taxes` list of named `TaxAmount` entries; in our reading these can carry separate CGST/SGST or IGST lines and your GSTIN, if your partner agrees. The rate itself should come from your CA; the 18% figure comes from a Karnataka advance ruling, not an all-India circular.

### What happens if a CDR was wrong?
You can't edit or delete it. Send a Credit CDR that reverses it, then a corrected CDR with a new ID. OCPI doesn't set how far back you can credit; that belongs in your roaming contract.

### Is OCPI related to Unified Bharat e-Charge?
They are separate protocols: UBC uses Beckn. Existing OCPI data can be mapped across, and at least one open-source adaptor bridges OCPI 2.2.1 to UBC. See our [UBC checklist](https://thetrifusion.in/blog/unified-bharat-e-charge-ev-charging-app-checklist-2026).

---

**Planning OCPI for your network or app?** Send us your partner list, OCPP versions and billing model, and we'll reply with a written integration scope. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development).
