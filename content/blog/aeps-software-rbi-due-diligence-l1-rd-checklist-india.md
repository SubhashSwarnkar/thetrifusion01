---
title: "AePS Software Compliance in India: RBI 2026 & L1 RD Guide"
meta_description: "2026 compliance checklist for AePS software in India: RBI ATO due diligence, 3-month KYC rule, UIDAI L1 RD devices, NPCI 2FA, and build costs."
slug: "aeps-software-rbi-due-diligence-l1-rd-checklist-india"
date: "2026-12-20"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/fintech-app-development/aeps-software"
secondary_service_urls:
  - "https://thetrifusion.in/services/fintech-app-development"
  - "https://thetrifusion.in/services/fintech-app-development/bbps-software"
  - "https://thetrifusion.in/pricing"
target_query: "AePS software RBI due diligence compliance checklist India 2026"
sources:
  - "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877"
  - "https://uidai.gov.in/en/biometric-devices"
  - "https://www.uidai.gov.in/images/L0_FingerPrint_RD_extension_25032025.pdf"
  - "https://www.npci.org.in/product/aeps"
  - "https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693"
  - "https://www.thehindubusinessline.com/money-and-banking/npci-swings-into-action-to-prevent-aeps-frauds/article67672192.ece"
---

# AePS Software Compliance in India: RBI 2026 & L1 RD Checklist

**Short answer:** Since January 1, 2026, RBI's AePS Touchpoint Operator Directions require acquiring banks to enforce full operator KYC, 3-month inactivity re-KYC, live velocity monitoring, and API-scope controls alongside UIDAI L1 biometric devices and NPCI two-factor authentication. TheTriFusion in Jaipur builds white-label [AePS software development](https://thetrifusion.in/services/fintech-app-development/aeps-software) panels from ₹99,999 (ex-GST) for networks holding sponsor-bank API access.

---

## Why 2026 Changed How Indian AePS Software Must Be Built

If you operate or plan to launch an Aadhaar Enabled Payment System (AePS) retailer network in India—whether across rural and semi-urban counters in Jaipur, Sikar, Alwar, Ajmer, Jodhpur, Kota, or pan-India—the compliance and engineering bar shifted permanently in 2026.

Older low-cost AePS scripts treated onboarding and biometric capture as thin API wrappers—activating kirana agents with minimal checks, leaving dormant IDs open indefinitely, and accepting Level 0 (L0) scanners. That architecture is now hard to reconcile with what sponsor banks are required to enforce. Three regulatory layers govern every live AePS touchpoint in India today:

1. **RBI's AePS Touchpoint Operator (ATO) Due Diligence Directions (`RBI/2025-26/63`, issued June 27, 2025, effective January 1, 2026):** Issued under Section 18 read with Section 10(2) of the Payment and Settlement Systems Act, 2007, the [RBI AePS Due Diligence Notification](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) mandates individual Customer Due Diligence (CDD) before ATO onboarding, mandatory KYC re-verification after three continuous months of inactivity, ongoing transaction monitoring with risk-based velocity parameters, and system-level controls restricting AePS APIs strictly to AePS operations.
2. **UIDAI's L1 Registered Device (RD) Mandate:** Under [UIDAI's March 25, 2025 L0 phase-out circular](https://www.uidai.gov.in/images/L0_FingerPrint_RD_extension_25032025.pdf) (`F. no. HQ-13021/1/2021-AUTH-I HQ`), UIDAI stopped whitelisting new L0 fingerprint devices on October 1, 2024, set the extended L0 sunset period to June 30, 2025, published model-wise hotlisting dates in Annexure A, and stated that an additional fee may be levied on transactions using L0 fingerprint devices from July 1, 2025 onward. Production networks must support chip-based **Level 1 (L1) Registered Devices** as defined on [UIDAI's Biometric Devices portal](https://uidai.gov.in/en/biometric-devices).
3. **NPCI Fraud Controls & RBI Failed-Transaction TAT:** NPCI's two-factor biometric authentication for Business Correspondents (BCs) and agents—implemented from January 1, 2024 to curb credential misuse as reported by [The Hindu BusinessLine](https://www.thehindubusinessline.com/money-and-banking/npci-swings-into-action-to-prevent-aeps-frauds/article67672192.ece)—works alongside RBI's [Harmonisation of Turn Around Time (TAT) circular (`RBI/2019-20/67`)](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693), which requires acquirers to initiate credit adjustments within **T + 5 days** for failed AePS debits or pay **₹100 per day** in customer compensation for delays beyond T + 5 days.

For fintech founders, district distributors, and BC aggregators, the operational lesson is straightforward: **your sponsor bank holds the regulatory licence, but your software has to enforce the daily workflows that keep your API keys active and your retailers transacting.**

---

## Understanding the Roles: Acquiring Bank, Network Operator, and Software Studio

Before commissioning a white-label panel or signing a custom build contract, separate legal responsibility from software responsibility. Many Indian buyers lose months—or spend money on scripts they cannot connect to a bank—because a vendor blurs this boundary.

- **Acquiring Bank (Sponsor Bank):** As defined in Clause 1(I)(b) of the [RBI AePS Due Diligence Directions](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877), the acquiring bank is the bank that onboards AePS Touchpoint Operators (ATOs), connects to the [NPCI AePS switch](https://www.npci.org.in/product/aeps), sets operational risk parameters, and remains accountable to RBI and NPCI.
- **BC Aggregator / Retailer Network Operator (You):** You hold the commercial agreement with the acquiring bank or its approved API partner, manage master distributors, distributors, and retail ATOs, supply or whitelist bank-approved L1 biometric devices, and run first-level field support and settlement operations.
- **Software Development Partner (e.g., TheTriFusion):** A software studio designs and builds your retailer Android, iOS, and web apps, distributor hierarchy, admin compliance console, RD service integration, and settlement ledger against your sponsor bank's documented APIs. **A software studio is not an acquiring bank, does not issue NPCI permissions, and does not certify biometric hardware.**

If a vendor promises "instant AePS licence included," you are almost always renting sub-agent seats on someone else's portal—with no source code ownership, no direct bank contract, and no clean way to migrate your retailers.

---

## Complete 2026 AePS Software Compliance & Engineering Checklist

The table below maps every active RBI, UIDAI, and NPCI requirement directly to the software modules and backend rules your AePS platform must implement before sponsor-bank UAT sign-off.

| Regulatory Requirement | Official Source | Required Software Module / Behaviour | Primary Owner |
| --- | --- | --- | --- |
| **Pre-onboarding ATO Due Diligence (CDD)** | [RBI `RBI/2025-26/63` Clause 2.1](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) | Structured individual KYC capture workflow aligned with Paragraph 16, Part-I, Chapter-VI of RBI KYC Master Direction 2016, document verification queue, maker-checker approval, and periodic KYC refresh reminders. | Acquiring bank approves; software captures & gates activation |
| **3-Month Inactivity Re-KYC Lock** | [RBI `RBI/2025-26/63` Clause 2.2](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) | Automated scheduler checking last financial or non-financial customer transaction timestamp per ATO. If idle for 3 continuous months, auto-freeze AePS endpoints and force re-KYC sign-off before re-enabling. | Acquiring bank enforces; software automates lock & re-KYC flow |
| **Ongoing Risk & Velocity Monitoring** | [RBI `RBI/2025-26/63` Clauses 3.1 & 3.2](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) | Rule engine tracking ATO location (GPS/geofence), outlet type, transaction count, ticket size, and velocity spikes; configurable thresholds that can be updated as fraud patterns evolve. | Acquiring bank sets policy; software logs telemetry & alerts |
| **API Scope Isolation** | [RBI `RBI/2025-26/63` Clause 3.3](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) | Dedicated API gateway credentials, service isolation, and strict endpoint whitelisting so AePS APIs are invoked exclusively for AePS operations—never reused for non-AePS wallets or unrelated services. | Acquiring bank audits; software enforces service boundary |
| **L1 Registered Device (RD) Capture** | [UIDAI Biometric Devices](https://uidai.gov.in/en/biometric-devices) & [March 2025 L0 Circular](https://www.uidai.gov.in/images/L0_FingerPrint_RD_extension_25032025.pdf) | RD Service integration supporting L1 chip-based fingerprint and iris scanners; block uncertified or hotlisted L0 serials in app config; transmit signed PID blocks directly without storing biometric templates. | Hardware OEM certifies; software integrates RD SDK cleanly |
| **Agent Two-Factor Authentication (2FA)** | [NPCI 2FA Mandate (BusinessLine)](https://www.thehindubusinessline.com/money-and-banking/npci-swings-into-action-to-prevent-aeps-frauds/article67672192.ece) | ATO Aadhaar biometric authentication before interoperable AePS cash withdrawals, plus the daily BC/agent 2FA login (at least one factor biometric), plus strict separation of BHIM Aadhaar Pay merchant acceptance from cash withdrawal flows. | NPCI & acquiring bank mandate; software enforces UI/session gate |
| **Failed-Transaction T+5 Reconciliation** | [RBI TAT Circular `RBI/2019-20/67`](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693) | Immutable transaction ledger tracking RRN, STAN, bank response codes, pending/deemed-approved states, and automated T+1 to T+5 aging alerts so credit adjustments never breach RBI's T+5 window. | Acquiring bank settles; software reconciles & escalates |

---

## Deep Dive: Six Engineering Details That Make or Break an AePS Build

### 1. Automating Pre-Onboarding CDD and the 3-Month Inactivity Rule

Clause 2.1 of the [RBI AePS Due Diligence Directions](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) requires acquiring banks to carry out individual Customer Due Diligence on every ATO before onboarding (while permitting reuse of existing due diligence if the ATO was already onboarded as a Business Correspondent or sub-agent) alongside periodic KYC updation. Clause 2.2 adds an operational trigger that directly affects software state management: **if an ATO has not performed any financial or non-financial transaction for a customer for a continuous period of three months, the acquiring bank must carry out KYC of the ATO again before enabling further transactions.**

In rural Rajasthan and seasonal agricultural belts, kirana agents often go quiet during off-season months. Waiting until a customer stands at the counter to surface a raw bank rejection code costs you both the retailer and customer trust.

**How to engineer it cleanly:**
- Track `last_customer_txn_at` per ATO across [NPCI-defined AePS services](https://www.npci.org.in/product/aeps) (Cash Withdrawal, Cash Deposit, Fund Transfer, Balance Inquiry, Mini Statement, BHIM Aadhaar Pay), excluding internal wallet top-ups.
- Send automated app and distributor alerts at **Day 75** and **Day 85** of inactivity.
- At **Day 90**, set status to `REKYC_REQUIRED`, block outbound AePS gateway calls, and route the operator through a guided re-KYC flow with an immutable approval audit log.

### 2. L1 Registered Device (RD) Integration and Biometric Data Hygiene

[UIDAI's Biometric Devices portal](https://uidai.gov.in/en/biometric-devices) draws a clear security distinction between Level 0 and Level 1 Registered Devices:
- **Level 0 (L0)** devices rely on the host phone or PC operating system for encryption and use software-based key storage. UIDAI says they offer minimal protection against spoofing and are less secure than L1 devices.
- **Level 1 (L1)** devices are chip-based and perform encryption and digital signing inside a secure hardware environment within the biometric device itself, adding liveness detection for anti-spoofing and working independently of the host operating system.

Because UIDAI stopped whitelisting new L0 fingerprint devices on October 1, 2024, set the extended sunset period to June 30, 2025, hotlisted legacy models on model-wise dates listed in Annexure A, and stated that an additional fee may be levied on transactions using L0 fingerprint devices from July 1, 2025 onward ([UIDAI Circular, March 25, 2025](https://www.uidai.gov.in/images/L0_FingerPrint_RD_extension_25032025.pdf)), any AePS platform deployed in 2026 must be built L1-first.

**Practical Android & Web RD architecture:**
- Integrate standard Android RD Service intents (USB OTG / Type-C) and desktop local HTTPS RD Service ports so counters can use any bank-approved discrete or integrated L1 fingerprint or iris scanner.
- Validate RD device metadata (`dpId`, `rdsId`, `mi`, `mc`, `dc`) against an admin whitelist of bank-accepted L1 models, showing a clear Hindi/English upgrade prompt if a hotlisted L0 scanner is connected.
- **Never store biometric templates or raw PID blocks.** Forward the hardware-signed, encrypted PID XML straight to your sponsor bank over TLS and log only non-sensitive metadata (timestamp, RRN, device model ID, response code).
- **Handle rural biometric wear:** For farmers, labourers, and senior citizens in Rajasthan with worn fingerprints, support **L1 Iris scanners** and **Best Finger Detection (BFD)** where your sponsor bank exposes it—documented on [NPCI's AePS portal](https://www.npci.org.in/product/aeps).

### 3. Implementing Agent 2FA and Separating BHIM Aadhaar Pay

Following documented fraud cases involving silicone-thumb spoofing and stolen credentials, NPCI directed acquiring banks from January 1, 2024 onward to allow interoperable AePS cash withdrawals only after Aadhaar-based biometric two-factor authentication (2FA) of Business Correspondents and agents, while enforcing daily monitoring to stop misuse of BHIM Aadhaar Pay for cash withdrawals ([The Hindu BusinessLine](https://www.thehindubusinessline.com/money-and-banking/npci-swings-into-action-to-prevent-aeps-frauds/article67672192.ece)).

**What your retailer app and backend must enforce:**
- Build a dedicated **Agent 2FA Gate** matching your sponsor bank's exact cadence: NPCI's measures call for Aadhaar-based biometric authentication of the BC/agent before interoperable AePS cash withdrawals, and the daily BC/agent login 2FA (at least once a day, with one factor being Aadhaar biometric authentication) continues. Also handle the rule that three consecutive declined BC/agent authentication requests due to a biometric mismatch block the agent for 24 hours.
- Separate **AePS Cash Withdrawal** and **BHIM Aadhaar Pay** into distinct role permissions, distinct UI flows, and separate settlement ledgers so an operator cannot misroute cash-out transactions through merchant-acceptance codes.
- Bind each active ATO session to a registered mobile device and SIM, attach verified GPS coordinates to every request payload, and force immediate re-authentication if a login occurs from a new handset.

### 4. Risk-Based Velocity Controls and Geo-Monitoring

Clauses 3.1 and 3.2 of the [RBI AePS Due Diligence Directions](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) mandate that acquiring banks monitor ATO activity on an ongoing basis and set operational parameters—explicitly including **location, type of ATO, volume, and velocity of transactions**—based on the operator's business risk profile, reviewing those parameters periodically as new fraud trends emerge.

Even though your acquiring bank operates its own central Fraud Risk Management (FRM) system, shipping a **configurable pre-check layer** inside your own admin panel protects your entire network from sudden API suspension:
- **Geofence & terminal-type rules:** Distinguish fixed kirana counters from approved mobile BC touchpoints (both are recognised in Clause 1(I)(c) of the RBI Directions) and flag transactions attempted outside the registered operating radius.
- **Velocity and retry alerts:** Trigger automated compliance alerts when an ATO logs unusually rapid back-to-back withdrawals, repeated exact-value splits for the same masked customer reference, or abnormal biometric-failure spikes.
- **Graduated onboarding limits:** Start newly onboarded ATOs on conservative daily transaction caps during their first 30 days, unlocking full sponsor-bank-permitted thresholds only after clean settlement history.

### 5. API Scope Isolation Under Clause 3.3

Clause 3.3 of the [RBI Directions](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) states clearly that acquiring banks must put in place adequate system-level controls to ensure technological integrations such as APIs are used **only for enabling AePS operations**.

Most Indian retailer apps bundle AePS alongside [BBPS bill payment software](https://thetrifusion.in/services/fintech-app-development/bbps-software), Domestic Money Transfer (DMT), and mobile recharge. You can still deliver a unified retailer app while staying strictly compliant on the backend:
- Run AePS inside an isolated backend service with dedicated API keys, outbound static IP whitelisting, and separate secrets management.
- Never call acquiring-bank AePS APIs for non-AePS balance checks, wallet verification, or unrelated identity lookups.
- Maintain segregated request/response audit logs per rail so bank auditors or third-party VAPT assessors can inspect AePS controls cleanly without sifting through bill-pay or recharge traffic.

### 6. Reconciliation Ledger Built Around RBI's T+5 TAT Rule

Under RBI's [Harmonisation of Turn Around Time (TAT) circular (`RBI/2019-20/67`)](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693), when a customer's bank account is debited during an AePS or Aadhaar Pay transaction without confirmation at the merchant location—or without credit to the beneficiary account—the acquirer must initiate a **Credit Adjustment within T + 5 days**. Any delay beyond T + 5 days attracts mandatory customer compensation of **₹100 per day**.

In semi-urban and rural belts where mobile data drops mid-handshake, pending timeouts happen every week. A production-grade AePS admin panel needs:
- A **double-entry ledger** separating retailer main wallet, AePS settlement wallet, distributor commissions, TDS deductions, and move-to-bank payouts so balances never drift.
- Automated **status-enquiry polling** against your sponsor bank's check-status API for every timed-out RRN before allowing manual retries.
- An **Aging & Escalation Queue** that highlights unresolved debits at **T+1**, generates sponsor-bank dispute files at **T+3**, and tracks closure ahead of the **T+5** statutory window.

---

## Ready-Made Portal vs White-Label Build vs Custom AePS Software (2026 Cost Guide)

Indian fintech founders typically weigh three approaches when launching an AePS network. For a deeper look at what you own versus rent under each model, see our [AEPS/BBPS portal ownership guide](https://thetrifusion.in/blog/aeps-bbps-portal-ready-made-vs-white-label-vs-custom). The comparison below uses TheTriFusion's published starting ranges on [thetrifusion.in/pricing](https://thetrifusion.in/pricing) (all figures in INR, ex-GST, scoped after discovery).

| Dimension | Ready-Made SaaS Portal (Rent) | White-Label AePS Build (TheTriFusion Basic / Standard) | Custom Multi-Rail Platform (TheTriFusion Premium) |
| --- | --- | --- | --- |
| **Published Starting Price** | Varies by portal vendor (monthly/setup rent + per-txn share) | **Basic: ₹99,999** (single rail: BBPS or AePS or DMT; retailer app + web admin; commission basics) · **Standard: ₹1,99,999** (BBPS + AePS + DMT bundle; retailer + distributor + admin; iOS + Android + Web; ledger & settlement) | **Premium: ₹3,99,999** (BBPS + AEPS + DMT + XDMT; white-label retailer network; UPI / KYC add-ons) |
| **Source Code Ownership** | Vendor owns code; you rent access | You own the source code after completion and payment | You own the source code after completion and payment |
| **Sponsor Bank & API Access** | Shared under portal owner's arrangement | You bring your own sponsor-bank / API partner credentials | You bring your own sponsor-bank / API partner credentials |
| **Post-Launch Support Included** | Depends on vendor SLA | **Basic:** 1 month · **Standard:** 3 months | **Premium:** 6 months (VAPT scoped separately) |
| **RBI 2026 Compliance Customisation** | Limited to whatever the portal vendor ships | Tailored to your sponsor bank's exact KYC, 3-month dormancy, and L1 RD rules | Full custom hierarchy, multi-rail isolation, custom FRM rules, and accounting/ERP exports |
| **Best Fit** | Testing market demand with minimal upfront build | Regional BC networks in Rajasthan and India launching their own branded retailer app | High-volume multi-state aggregators scaling white-label sub-networks |

*Note: All TheTriFusion prices listed above are published starting ranges in INR (ex-GST) from [thetrifusion.in/pricing](https://thetrifusion.in/pricing). Final written quotes depend on your sponsor bank's API specification, number of supported L1 RD SDKs, distributor commission complexity, and whether third-party VAPT is scoped alongside the build.*

If you are planning a multi-rail rollout combining Aadhaar banking with bill payments and remittances, explore our [fintech app development](https://thetrifusion.in/services/fintech-app-development) hub to see how the rails fit together cleanly. When the same retailer counter also sends money, [DMT software development](https://thetrifusion.in/services/fintech-app-development/dmt-software) needs its own KYC, limits and reversal ledger beside AePS.

---

## Step-by-Step Launch Roadmap for Jaipur, Rajasthan & Pan-India Networks

Whether you are setting up a regional BC network out of Jaipur or modernising an existing multi-state retailer portal, following this sequence prevents expensive rewrites:

1. **Lock Your Sponsor Bank or Approved API Partner First:** Finalise which acquiring bank will onboard your ATOs, collect their 2026 API specification and sandbox credentials, and get their exact list of approved L1 fingerprint and iris scanner models.
2. **Define Distributor Hierarchy, Commission Slabs & Tax Rules:** Document master distributor, distributor, and retailer margins, GST invoicing rules, TDS deductions, and move-to-bank settlement cutoffs before database schema design starts.
3. **Embed RBI 2026 Compliance Gates Into Sprint 1:** Treat ATO CDD fields, the 3-month inactivity auto-lock, agent 2FA session gating, and Clause 3.3 API isolation as core architecture—not post-launch patches.
4. **Test on Physical L1 Hardware Over Rural Connectivity:** Never approve an AePS build using only simulated JSON responses. Test Android OTG and desktop RD Service captures on physical L1 scanners over weak 4G networks typical of rural Rajasthan tehsils, including deliberate timeout and T+5 reconciliation drills.
5. **Complete Sponsor-Bank UAT & Security Review:** Finish bank UAT test cases, production IP whitelisting, TLS hardening, and any bank-mandated third-party VAPT audit before onboarding live retailers.
6. **Equip Distributors With Field SOPs:** Give district managers concise Hindi/English playbooks covering L1 USB-OTG troubleshooting, Best Finger Detection retries, 3-month dormancy re-KYC reminders, and T+5 dispute ticket escalation.

---

## Frequently Asked Questions

### What changed for AePS software in India on January 1, 2026?

The Reserve Bank of India's *Aadhaar Enabled Payment System – Due Diligence of AePS Touchpoint Operators* Directions (`RBI/2025-26/63`, issued June 27, 2025) took effect on **January 1, 2026**. Acquiring banks must enforce individual KYC due diligence before onboarding any AePS Touchpoint Operator (ATO), re-verify KYC after three continuous months of inactivity, run ongoing risk-based transaction monitoring, and restrict AePS APIs strictly to AePS operations.

### Can AePS software still use L0 fingerprint scanners in 2026?

No—networks should operate exclusively on **UIDAI Level 1 (L1) Registered Devices**. Per UIDAI's March 25, 2025 circular (`F. no. HQ-13021/1/2021-AUTH-I HQ`), UIDAI stopped whitelisting new L0 fingerprint devices on October 1, 2024, extended the L0 sunset period to June 30, 2025 with model-wise hotlisting dates in Annexure A, and stated that an additional fee may be levied on L0 transactions from July 1, 2025 onward. L1 devices perform encryption inside a dedicated hardware chip rather than relying on host operating-system software.

### What is the 3-month inactivity rule for AePS Touchpoint Operators?

Under Clause 2.2 of RBI's June 27, 2025 Directions, if an ATO has not performed any financial or non-financial transaction for a customer for a continuous period of **three months**, the acquiring bank must carry out KYC of the ATO again before enabling them to transact further. Well-built AePS software tracks this timer automatically, alerts distributors before Day 90, and freezes AePS endpoints until re-KYC is approved.

### Does TheTriFusion provide the sponsor bank licence or NPCI AePS API?

No. TheTriFusion (Trifusion Infotech Pvt Ltd, Jaipur) is a software development studio—not an acquiring bank, BBPOU, or hardware certifier. You bring your sponsor bank or approved API partner credentials and bank-accepted L1 devices; we design, build, and hand over the source code for your branded retailer app, distributor portal, and admin compliance panel.

### How much does custom or white-label AePS software cost in India?

On [TheTriFusion's published pricing page](https://thetrifusion.in/pricing), Fintech App Development plans start at **₹99,999** (ex-GST) for a single-module Basic setup (AePS or BBPS or DMT with retailer app, web admin, commission basics, and 1 month of support), **₹1,99,999** for the Standard multi-rail bundle (BBPS + AePS + DMT across iOS, Android, and Web with distributor hierarchy, ledger & settlement, and 3 months of support), and **₹3,99,999** for the Premium white-label network tier (adding XDMT, UPI/KYC add-ons, and 6 months of support; VAPT scoped separately).

### What is the RBI refund timeline for a failed AePS transaction?

Under RBI's *Harmonisation of Turn Around Time (TAT) and customer compensation for failed transactions* circular (`RBI/2019-20/67`), if a customer's account is debited during an AePS or Aadhaar Pay transaction without confirmation at the merchant location (or without beneficiary credit), the acquirer must initiate a **Credit Adjustment within T + 5 days**. Delays beyond T + 5 days attract mandatory customer compensation of **₹100 per day**.

### Should AePS apps store customer Aadhaar numbers or biometric templates?

No. Never build a side database of biometric templates or store raw PID blocks. Certified L1 RD Services sign and encrypt biometrics inside the scanner for direct TLS transmission to the sponsor bank; your backend stores only masked references, RRNs, timestamps, and audit logs.

### Can we combine AePS, BBPS, and DMT in one retailer app while staying compliant?

Yes—provided your backend respects **Clause 3.3** of RBI's AePS Directions. Retailers can use one unified branded app for AePS, BBPS, and DMT, while your server architecture isolates AePS API credentials, IP whitelists, and service endpoints so acquiring-bank AePS APIs are used exclusively for AePS operations.

---

## Need a Compliant AePS Platform Built for Your Sponsor Bank?

If you already have—or are finalising—sponsor-bank AePS API access and want a clean, code-owned retailer app and compliance admin panel built in Jaipur for Rajasthan and pan-India networks, talk to **TheTriFusion** (Trifusion Infotech Pvt Ltd).

- **Call or WhatsApp:** [+91 63781 33780](tel:+916378133780) (Monday to Saturday, 10:00 AM to 7:00 PM IST)
- **Office:** 5th Floor, Amoro Building, Patrakar Colony, Jaipur, Rajasthan 302020
- **Next step:** Share your sponsor bank's API overview and retailer hierarchy on our [AePS software development page](https://thetrifusion.in/services/fintech-app-development/aeps-software) or review published starting ranges on [thetrifusion.in/pricing](https://thetrifusion.in/pricing) to receive a written scope and timeline.

## Sources Checked

1. Reserve Bank of India — [Aadhaar Enabled Payment System – Due Diligence of AePS Touchpoint Operators (RBI/2025-26/63)](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12877) (June 27, 2025; effective January 1, 2026)
2. UIDAI — [Biometric Devices: Level 0 and Level 1 Registered Devices](https://uidai.gov.in/en/biometric-devices)
3. UIDAI — [Phase out of existing L0 fingerprint registered devices (circular dated March 25, 2025)](https://www.uidai.gov.in/images/L0_FingerPrint_RD_extension_25032025.pdf)
4. NPCI — [Aadhaar Enabled Payment System (AePS)](https://www.npci.org.in/product/aeps)
5. Reserve Bank of India — [Harmonisation of Turn Around Time (TAT) and customer compensation for failed transactions (RBI/2019-20/67)](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=11693) (September 20, 2019)
6. The Hindu BusinessLine — [NPCI swings into action to prevent AePS frauds](https://www.thehindubusinessline.com/money-and-banking/npci-swings-into-action-to-prevent-aeps-frauds/article67672192.ece) (December 24, 2023)
7. TheTriFusion — [Published pricing](https://thetrifusion.in/pricing) and [AePS software development](https://thetrifusion.in/services/fintech-app-development/aeps-software)
