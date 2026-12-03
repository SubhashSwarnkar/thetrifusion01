---
title: "EV Charging Payments in India: UPI, RFID, Plug & Charge"
meta_description: "How Indian CPO apps take payment: UPI QR, Reserve Pay blocks, wallets, RFID and ISO 15118 Plug & Charge, mapped to OCPP messages and refunds."
slug: "ev-charging-payments-india-upi-rfid-plug-and-charge"
date: 2026-12-03
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charging payment integration India (UPI, wallet, RFID, Plug & Charge for CPO app and CMS)"
sources:
  - "https://openchargealliance.org/ocpp-info-whitepapers/ocpp-upi-mobile-payments/"
  - "https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf"
  - "https://openchargealliance.org/wp-content/uploads/2026/09/ocpp_in_emerging_countries-v10.pdf"
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf"
  - "https://www.npci.org.in/uploads/UPI_Consolidated_Circular_f9c023a0ef.pdf"
  - "https://www.npci.org.in/uploads/UPI_OC_No_228_FY_2025_26_Enhancement_in_UPI_Single_Block_Multiple_Debits_UPI_Reserve_Pay_a9095c181d.pdf"
  - "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156"
  - "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896"
  - "https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2151393&lang=2&reg=3"
  - "https://www.iso.org/standard/77845.html"
  - "https://arxiv.org/abs/2202.04631"
  - "https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_tokens.asciidoc"
  - "https://evroaming.org/ocpi/"
  - "https://www.hubject.com/blog-posts/hubject-announces-strategic-partnership-with-numocity-to-enable-plug-charge-across-global-charging-networks"
  - "https://www.exicom.com/insights/press-releases/strategic-partnership-between-hubject-and-exicom-aims-to-fuel-further-growth-in-indias-booming-ev-market"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://plugone.in"
  - "https://thetrifusion.in/services/ev-charging-app-development"
---

# EV Charging Payments in India: How to Build UPI, Wallet, RFID and Plug & Charge Flows into a CPO App and CMS

**Short answer:** In India, EV charging payments happen outside OCPP. A payment gateway confirms the UPI, card or wallet payment, and your CMS turns it into an OCPP remote start with an energy or cost limit. TheTriFusion builds one ledger shared by UPI QR, wallets, RFID and, later, Plug & Charge, so every rupee maps to a session or a refund.

This guide is for charge point operators (CPOs), fleets and charger OEMs planning the payment layer of their [EV charging management software (CMS & app)](https://thetrifusion.in/services/ev-charging-app-development). It covers which payment methods Indian drivers actually use, how each one maps to OCPP messages, what the RBI and NPCI rules mean for refunds and wallets, and where Plug & Charge really stands in India in December 2026.

Backend architecture and GST on sessions are in our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india), and protocol versions in the [OCPP 1.6J to 2.0.1 migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india). This post stays on money: authorising, limiting, capturing and refunding it.

## Why payments are the hard part of a charging app

Three facts shape the design.

1. **The rules ask for flexible payment.** The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* say public charging stations "will offer (prepaid/postpaid) payment options" ([MoP Guidelines 2024, clause 12(4)](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).
2. **CPOs collect money themselves.** A NITI Aayog-hosted 2023 report noted that payment managers were "not actively participating in the Indian EV market", and that CPOs receive payments directly through cards, e-wallets, UPI and net banking ([NITI Aayog 2023, section 3.10](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)).
3. **OCPP does not move money.** The Open Charge Alliance (OCA) says plainly that "OCPP does not transfer money between the driver and the operator". The payment service plugs into the CSMS, and OCPP then controls the charger ([OCA, EV Charging in Emerging Markets, Sept 2026](https://openchargealliance.org/wp-content/uploads/2026/09/ocpp_in_emerging_countries-v10.pdf)).

So the CMS connects two systems that fail in different ways: a UPI payment can succeed while the charger is offline. Most "I paid but it didn't charge" complaints come from that gap.

## The payment flow in one diagram

```
Driver ──scan QR / tap RFID / open app / plug in (ISO 15118)
   │
   ├─► Payment gateway / PA (UPI intent or QR, card, Reserve Pay block)
   │        │ webhook: paid ₹200, ref PSP-4444, charger CS-001/EVSE 1
   │        ▼
   │   Payments service ── ledger: hold → capture → refund (idempotent on PSP ref)
   │        │
   ▼        ▼
Charger ◄─OCPP─► CSMS: Authorize / RemoteStart (1.6) / RequestStartTransaction (2.x)
   │                  + limit: maxEnergy or maxCost (2.1) or CSMS-side meter watch
   │  MeterValues, StopTransaction / TransactionEvent(Ended)
   ▼
CSMS: final cost (energy + service charge + GST) ─► capture exact amount,
      refund the unused balance to the original method, issue invoice
      └─► OCPI CDR to eMSP when the driver came through a roaming partner
```

Our rule: **the payments service owns money, the CSMS owns sessions**, and they share a payment reference, not a table.

## Six ways Indian drivers pay, compared

| Method | How OCPP sees it | Unused balance refunded? | Works if charger is offline? | Build effort |
|---|---|---|---|---|
| Static UPI QR (sticker with your VPA) | Operator or system sends a remote start after the money arrives | Not possible in the pure static model ([OCA UPI paper](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf)) | No | Low |
| Webpage-redirect QR + payment gateway | Remote start with the payment reference as the token | Yes, through the gateway's refund API | No | Medium |
| In-app wallet (prepaid balance) | App user token; CSMS checks balance before remote start | Stays in the wallet; withdrawals go back to the source | No, unless RFID-linked and on a local list | Medium |
| UPI Reserve Pay / One Time Mandate block | Remote start after the block is confirmed; debit after the session | Only the used amount is debited | No | Medium–high; depends on your gateway |
| RFID card linked to wallet or postpaid account | `Authorize` with the card UID; local list possible | Billed from the account | Yes, via local list or cache | Medium |
| Plug & Charge (ISO 15118) | `Authorize` with eMAID and contract certificate data (OCPP 2.0.1) | Billed to the contract | Only if offline contract validation is enabled | High |

Most Indian networks need the first five; Plug & Charge belongs on the roadmap.

## 1. UPI QR: static versus webpage-redirect

OCA published a white paper on UPI for EV charging in October 2025. It describes two integration models ([OCA, OCPP & UPI mobile payments](https://openchargealliance.org/ocpp-info-whitepapers/ocpp-upi-mobile-payments/)).

**Static UPI QR.** The QR carries the CPO's merchant VPA and a charger reference, for example:

```
upi://pay?pa=cpo123@hdfcbank&pn=CPO-Name&tr=EVSE1234-1&am=200&cu=INR
```

When the payment lands, the operator's system sends `RemoteStartTransaction` (OCPP 1.6) or `RequestStartTransaction` (OCPP 2.x) to the charger named in `tr`. It is cheap and needs no app. But OCA notes that in this model refunds are not possible when a session fails to start or the prepaid amount is not fully used ([OCA UPI paper, §2.1.1](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf)).

**Webpage-redirect QR.** The QR holds an HTTPS URL with the charger ID, such as `https://cpo.example.com/pay?charger_id=EVSE1234-1`. Your page shows charger, price and terms, then hands the driver to a payment service provider (PSP), which confirms success to your backend by API or webhook and handles refunds ([OCA UPI paper, §2.1.2](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf)). OCA recommends this model for networked, OCPP-compliant charging where payment-to-charging automation matters.

For any public network that must refund ₹50 after a ₹150 session on a ₹200 payment, the redirect model is the baseline.

### Stop fake QR stickers with dynamic QR codes

A printed QR can be covered with a fraudster's sticker. OCPP 2.1 use case C25 has the charger display a QR whose URL carries a time-based one-time password from a secret shared with the CSMS, valid for a short window (OCA's example: 30 seconds), so a copied code soon stops working ([OCA UPI paper, §3.1](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf); [OCA, OCPP 2.1 features](https://openchargealliance.org/protocols/open-charge-point-protocol/)). Display-less AC boxes need tamper-evident QR plates checked on site visits.

### Turning rupees into a session limit

Once paid, the session must stop before the money runs out. OCA describes two ways.

- **OCPP 2.1 `transactionLimit`.** The CSMS returns a limit in the response to the transaction-started event, either `maxCost` or `maxEnergy`. Many chargers cannot calculate cost locally, so OCA suggests converting money to energy. At ₹10/kWh, a ₹200 prepayment becomes `maxEnergy = 20 kWh`, and the charger stops itself ([OCA UPI paper, §3.3](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf)).
- **OCPP 1.6 and 2.0.1.** These versions have no native prepaid limit. OCA suggests a `customData` extension on `TransactionEvent` (2.0.1) or a `DataTransfer` message (1.6). Otherwise the CSMS watches `MeterValues` and sends a remote stop. OCA notes this "was never exact, because meter values are only sent at certain intervals".

Two Indian details matter. Convert using the **all-in price per kWh**, including service charge and GST. And an energy limit will not cover idle fees, so keep a buffer or bill idle time separately. With CSMS-side metering on 1.6 chargers, stop slightly early to absorb meter-interval lag.

### Pending UPI and charger-offline cases

OCA's emerging-markets paper advises: don't accept payment for a station the CSMS considers offline, delay the payment request until it is reachable, and refund automatically when charging cannot start within a set period ([OCA, Emerging Markets, §7.4](https://openchargealliance.org/wp-content/uploads/2026/09/ocpp_in_emerging_countries-v10.pdf)).

RBI rules cover the bank side. For a UPI payment to a merchant where the "account [is] debited but transaction confirmation not received at merchant location", auto-reversal is due within T+5 days, with ₹100 per day compensation after that ([RBI TAT circular, 2019](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693)). Explain this in the app, and never start a session on an unconfirmed payment.

## 2. Pre-authorisation on UPI: Reserve Pay and One Time Mandate

Cards have long allowed "hold ₹500, capture ₹340". UPI mandates now support the same pattern.

**UPI Reserve Pay** (formerly Single Block Multiple Debits) lets a user block funds and allow a merchant to make several debits until the block is used up, revoked or expired. NPCI's October 2025 circular sets the block at a maximum of ₹10,000 for up to 90 days. One mobile number can hold only one active block per merchant. The block is not a guarantee of payment: only a successful debit response counts ([NPCI OC-228/2025-26](https://www.npci.org.in/uploads/UPI_OC_No_228_FY_2025_26_Enhancement_in_UPI_Single_Block_Multiple_Debits_UPI_Reserve_Pay_a9095c181d.pdf)). For EV charging specifically, NPCI's September 2026 consolidated circular says that where the amount "is determined based on the services consumed (e.g.: cab aggregators, EVs, among others), Merchant may debit post successful delivery of services" ([NPCI UPI Consolidated Circular, §16.7](https://www.npci.org.in/uploads/UPI_Consolidated_Circular_f9c023a0ef.pdf)).

For a CPO app, a regular driver could approve one block, say ₹2,000 for 30 days, and each session debits the exact amount after it ends: no top-up, no refund. Design notes from OC-228: a debit timeout counts as a decline (at most three retries in 24 hours for that case); your app must show the block, remaining balance, expiry and debit history and allow changes or revocation; and NPCI said Reserve Pay would first be enabled only for "online verified merchants with low ticket and high frequency transactions", so eligibility depends on your payment aggregator.

**UPI One Time Mandate (OTM)** blocks funds once for a single execution. If the execution is partial, the remitter bank unblocks the rest ([NPCI Consolidated Circular, §15.5](https://www.npci.org.in/uploads/UPI_Consolidated_Circular_f9c023a0ef.pdf)). In principle that matches a single walk-in session: block ₹500, debit ₹340, release ₹160. Ask your gateway whether it supports OTM for your merchant category before you design around it.

**UPI AutoPay** suits recurring payments such as monthly fleet invoices, not per-session ones: debits need a pre-debit notification at least 24 hours ahead, and recurring debits above ₹15,000 (₹1,00,000 for some MCCs) need extra authentication ([NPCI Consolidated Circular, §14](https://www.npci.org.in/uploads/UPI_Consolidated_Circular_f9c023a0ef.pdf)). OCA sees AutoPay as a possible route to postpaid charging ([OCA UPI paper, §2.3](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf)).

## 3. In-app wallets: what "closed system" means

Most CPO apps keep a prepaid balance. Under RBI's Master Directions, a **closed system PPI** is issued by an entity "for facilitating the purchase of goods and services from that entity only". It does "not permit cash withdrawal" and "cannot be used for payment or settlement for third party services". Issuing one is not classed as a payment system needing RBI authorisation ([RBI Master Directions on PPIs](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156)).

Three design consequences:

- **Keep the wallet for your own service.** If your balance starts paying other merchants, it no longer looks closed. Roaming is the grey area. If you act as an eMSP and resell partner charging to your own customer, structure the contract and invoice so that you are the seller. Get legal advice before launch.
- **No cash-out.** A "withdraw balance" button that pays to any bank account conflicts with "do not permit cash withdrawal". For refunds, the RBI Payment Aggregator Directions 2025 that your gateway operates under say refunds "shall be made to original method of payment unless specifically agreed by the customer to credit an alternate mode" ([RBI PA Directions 2025, Annexure-1, 2.4](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896)). So route refunds back through the gateway against the original payment.
- **Use a ledger, not a balance column.** Record top-up, hold, capture, release and refund as separate entries, each idempotent on the session or PSP reference, because OCPP stops and PSP webhooks both get retried.

The same annexure says card credentials "shall not be stored within the database or the server accessed by the merchant", so saved cards must live in your gateway's tokenised vault.

## 4. RFID cards: identity, not payment

An RFID card carries no money. It identifies an account whose wallet or postpaid plan your CMS bills. Fleets like cards partly because they can work offline.

**Token formats.** OCPP 1.6 limits an `idTag` to a 20-character case-insensitive string. It recommends that ISO 14443 card UIDs be sent as hex, with byte 0 first, and warns that chargers must not assume any format ([OCPP 1.6, §3.8](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). OCPP 2.0.1 allows up to 36 characters plus a type. `ISO14443` is "an array of 4 or 7 bytes in hexadecimal", and other types include `ISO15693`, `Central`, `eMAID`, `KeyCode`, `Local` and `NoAuthorization` ([OCPP 2.0.1 Part 2, IdTokenType](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)). Normalise UIDs at enrolment, or one card becomes two customers.

**Fleet grouping.** OCPP 1.6's `ParentId` groups several cards under one account, so any card in the group can stop a session another started. That maps neatly onto "company account → drivers → cards" ([OCPP 1.6, §3.9](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

**Offline authorisation.** OCPP offers an authorisation cache (recently accepted cards) and a local authorisation list that the operator pushes. OCA warns that accepting *unknown* cards offline "creates a clear financial risk" and should not be enabled on a commercial public network "without an explicit risk decision" ([OCA, Emerging Markets, §4.2](https://openchargealliance.org/wp-content/uploads/2026/09/ocpp_in_emerging_countries-v10.pdf)). Mobile payments cannot work offline at all, because they need a remote start.

**Cloning risk.** Radboud University researchers found that public charge points typically identify drivers only by the card UID, which is sent "plaintext through the air" and can be read with an NFC phone and replayed ([Van Aubel & Poll, Security of EV-Charging Protocols](https://arxiv.org/abs/2202.04631)). Practical CMS controls: one active session per token, alerts when a card starts sessions too far apart for the time between them, daily spend caps per card, and fast revocation with `SendLocalList`.

**Bharat AC-001 sites.** The NITI Aayog report says Bharat AC-001 uses IEC 60309 sockets "without communication protocols between EVSE and EV" ([NITI Aayog 2023, §2.1.3](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)). There, RFID, QR and app start are the only options; the vehicle cannot identify itself.

## 5. Cards and payment terminals

Highway sites may want card terminals. OCPP 2.1 adds native ad hoc payment through built-in or stand-alone credit/debit terminals, plus prepaid charge cards whose cost "cannot exceed prepaid card balance" ([OCA, OCPP 2.1 features](https://openchargealliance.org/protocols/open-charge-point-protocol/)). The pattern is a card reservation before charging, with the session ended as cost nears it ([OCA UPI paper, §3](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf)). On 1.6 or 2.0.1, terminal integrations are vendor-specific, so get the charger maker's terminal-to-CSMS interface before you commit.

## 6. Plug & Charge (ISO 15118) in India: the honest status

With Plug & Charge, the car identifies itself with a contract certificate. There is no app, card or QR. The standards base exists in India. BIS has adopted IS/ISO 15118-1, -2 and -3 ([PIB, 1 Aug 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2151393&lang=2&reg=3)). Internationally, ISO 15118-20:2022 defines the second-generation messages and now has a 2026 amendment ([ISO 15118-20](https://www.iso.org/standard/77845.html)).

**What the CSMS does (OCPP 2.0.1 use case C07).** The charger sends an `AuthorizeRequest` containing the eMAID and `iso15118CertificateHashData` for the contract certificate chain. The CSMS checks the certificate via real-time or cached OCSP and accepts or rejects it. If the charger is offline and `ContractValidationOffline` is false, it must not allow charging ([OCPP 2.0.1 Part 2, C07](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)). Billing then runs against the contract behind the eMAID, so your token table needs an `eMAID` type and an account link.

**Why it is not a launch feature for most Indian CPOs:**

- It needs DC or AC chargers with high-level PLC communication, which in practice means CCS2. Bharat AC-001 has no EV-to-charger communication at all ([NITI Aayog 2023](https://www.niti.gov.in/sites/default/files/2023-05/Final-smaller_Electric-Vehicles-Charging-Infrastructure.pdf)).
- It needs a certificate ecosystem in which vehicle makers, contract providers and chargers trust the same roots. Hubject and Exicom announced a regional Indian Plug&Charge hub in June 2024 ([Exicom](https://www.exicom.com/insights/press-releases/strategic-partnership-between-hubject-and-exicom-aims-to-fuel-further-growth-in-indias-booming-ev-market)). In December 2025, Hubject and Numocity announced an integration for India, APAC and the Middle East, with "implementation details and rollout schedule" to follow ([Hubject](https://www.hubject.com/blog-posts/hubject-announces-strategic-partnership-with-numocity-to-enable-plug-charge-across-global-charging-networks)).
- We found no public data, as of 3 December 2026, on how many Indian public chargers or vehicle models support Plug & Charge in live use.

Our advice: model `eMAID` tokens and certificate fields now, so Plug & Charge later is a PKI integration, not a schema migration. Keep it out of a first release unless an OEM or fleet partner has committed.

## Roaming: who charges the driver?

When another app's driver charges on your network through OCPI, the eMSP bills its driver and you bill the eMSP through the CDR. OCPI 2.2.1 token types are `AD_HOC_USER`, `APP_USER`, `RFID` and `OTHER`, and a whitelist setting (`ALWAYS`, `ALLOWED`, `ALLOWED_OFFLINE`, `NEVER`) says whether you may accept a token without real-time authorisation ([OCPI 2.2.1, mod_tokens](https://github.com/ocpi/ocpi/blob/release-2.2.1-bugfixes/mod_tokens.asciidoc)). Map these onto the same auth service as your own cards.

OCPI's current version, 2.3.0, adds an optional Payment Terminal module and a Plug & Charge indication ([EVRoaming Foundation](https://evroaming.org/ocpi/)). For Indian interoperability programmes such as Unified Bharat e-Charge, see our [UBC checklist](https://thetrifusion.in/blog/unified-bharat-e-charge-ev-charging-app-checklist-2026).

## Reconciliation: the failure cases to design for

| Situation | What the system should do |
|---|---|
| Paid, but the charger went offline before start | Refund automatically after a fixed timeout; block new payments for that charger while it is offline ([OCA](https://openchargealliance.org/wp-content/uploads/2026/09/ocpp_in_emerging_countries-v10.pdf)) |
| Remote start `Rejected`, or driver never plugged in | Release the hold or refund; show the reason |
| PSP webhook arrives twice or late | Process once, keyed on the PSP reference; poll the gateway's status API if no webhook arrives |
| UPI shows debited, merchant not confirmed | Do not start; tell the driver the bank auto-reverses within T+5 ([RBI](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693)) |
| Charger replays a stop after reconnecting | Final capture from register readings; capture is idempotent on session ID |
| Unused balance after the session | Refund to the original method, or keep as wallet credit only if the driver chose a wallet top-up |

Run a daily three-way match of gateway settlement report, payment ledger and CSMS sessions, so orphan payments become tickets before drivers complain.

## Payment-layer checklist for an Indian CPO app

- [ ] Webpage-redirect QR through a gateway; static VPA QR only for supervised sites
- [ ] Dynamic TOTP QR (OCPP 2.1 C25) on chargers with displays; tamper-evident plates elsewhere
- [ ] Prepaid amount converted to an energy limit at the all-in ₹/kWh, sent via `transactionLimit`, `customData` or `DataTransfer`
- [ ] No payment accepted for offline chargers; auto-refund timer for failed starts
- [ ] Reserve Pay or OTM availability confirmed with your gateway before designing around it
- [ ] Wallet run as a closed-system ledger: no cash-out, refunds to the original method
- [ ] No card data in your database; gateway tokenisation only
- [ ] RFID UIDs normalised; `ParentId` or group tokens for fleets; one active session per token
- [ ] `eMAID` token type and certificate fields in the schema, even before Plug & Charge
- [ ] OCPI token types and whitelist modes mapped to the same auth service
- [ ] Daily gateway ↔ ledger ↔ session reconciliation

## How TheTriFusion approaches EV payments

We built the operator CMS/CSMS and the iOS, Android and web driver clients for our live client [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform). The platform uses OCPP to connect chargers directly and OCPI for roaming through the ChargeIndia hub, and it is integrated with Ecoplug, Sonic and ChargeMOD. The case study's architecture diagram shows the driver app handling UPI, RFID and QR, with the CMS powering the driver app and payments.

On new builds the payment layer spans [mobile app development](https://thetrifusion.in/services/mobile-app-development) (QR start, RFID linking, wallet, receipts) and [custom software development](https://thetrifusion.in/services/software-development) (ledger, webhooks, reconciliation, OCPP limits). We are the software vendor, not a payment institution; UPI and cards run through a gateway you contract.

Planning UPI, wallet or RFID payments for your charging network, or fixing "paid but not charged" complaints? Send us your charger models, OCPP versions and payment gateway. WhatsApp or call **+91 63781 33780**, or get a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).

## FAQ

### Can an EV charger in India accept UPI directly?

A standard OCPP charger does not process UPI itself. The driver pays through a UPI app or a gateway page, and your CMS then starts the charger with an OCPP remote start. OCA describes both static VPA QR codes and webpage-redirect QR codes for this ([OCA UPI paper](https://openchargealliance.org/wp-content/uploads/2025/11/OCA-Whitepaper-OCPP-UPI-mobile-payments.pdf)).

### How do I refund the unused part of a UPI prepayment?

Use a payment gateway, not a bare VPA QR; its refund API returns the balance to the original method. OCA notes refunds are not possible in the pure static-QR model.

### Is UPI Reserve Pay allowed for EV charging?

NPCI's consolidated circular names EVs as a case where the merchant may debit after the service is delivered. Blocks are capped at ₹10,000 for up to 90 days, and NPCI said the feature would first be enabled only for selected online merchants, so confirm eligibility with your payment aggregator ([NPCI circular](https://www.npci.org.in/uploads/UPI_Consolidated_Circular_f9c023a0ef.pdf); [NPCI OC-228](https://www.npci.org.in/uploads/UPI_OC_No_228_FY_2025_26_Enhancement_in_UPI_Single_Block_Multiple_Debits_UPI_Reserve_Pay_a9095c181d.pdf)).

### Does an EV charging wallet need an RBI licence?

A closed-system PPI, used only for your own services with no cash withdrawal, is not classed as a payment system needing RBI authorisation ([RBI PPI Master Directions](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156)). If balances pay third parties, that changes. Get legal advice for roaming use.

### Are RFID charging cards secure?

Cards checked only by UID can be cloned, because the UID is sent in plaintext ([Van Aubel & Poll](https://arxiv.org/abs/2202.04631)). Limit the risk with one-session-per-card rules, spend caps and fast revocation.

### Can I offer Plug & Charge in India today?

Only with ISO 15118-capable chargers (in practice CCS2), compatible vehicles and a shared certificate ecosystem. Hubject announced Indian partnerships in 2024 and 2025, but we found no public coverage data. Build the token model now and integrate the PKI when a partner commits.

### What happens if a driver pays but the charger never starts?

Refund automatically after a timeout, and block payments for offline chargers. If the bank debited the driver but the merchant never got confirmation, RBI requires auto-reversal within T+5 days for UPI merchant payments ([RBI](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693)).
