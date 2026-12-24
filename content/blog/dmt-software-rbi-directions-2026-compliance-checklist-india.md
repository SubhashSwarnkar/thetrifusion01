---
title: "DMT Software RBI 2026 Rules: Compliance & Cost Guide"
meta_description: "RBI Domestic Money Transfer Directions 2026 checklist for Indian DMT software portals: KYC, AFA, ₹5,000/₹25,000 caps, IMPS tags, and build costs."
slug: "dmt-software-rbi-directions-2026-compliance-checklist-india"
date: "2026-12-18"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/fintech-app-development/dmt-software"
secondary_service_urls:
  - "https://thetrifusion.in/services/fintech-app-development"
  - "https://thetrifusion.in/solutions/fintech-app-development-jaipur"
  - "https://thetrifusion.in/pricing"
  - "https://thetrifusion.in/blog/aeps-bbps-portal-ready-made-vs-white-label-vs-custom"
target_query: "DMT software RBI Domestic Money Transfer Directions 2026 compliance checklist India"
sources:
  - "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0"
  - "https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13141"
  - "https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=11693"
  - "https://www.rbi.org.in/Scripts/FS_PressRelease.aspx?prid=62052"
  - "https://www.scconline.com/blog/post/2026/11/17/rbi-issues-rbi-domestic-money-transfer-directions-2026/"
---

# DMT Software Under RBI's 2026 Domestic Money Transfer Directions: Compliance, Architecture & Cost Guide for India

**Short answer:** TheTriFusion builds white-label [DMT software](https://thetrifusion.in/services/fintech-app-development/dmt-software) in Jaipur for Indian retailer networks that hold a bank or aggregator remittance contract. Under the RBI (Domestic Money Transfer) Directions, 2026, portals must enforce OVD-based remitter KYC, per-transaction AFA, ₹5,000/₹25,000 cash pay-in caps, cash-remittance IMPS/NEFT tags, and velocity monitoring. Published fintech plans start at ₹99,999.

If you operate or plan to launch a Business Correspondent (BC) network, distributor portal, or retailer app for cash-to-bank remittances in India, your software baseline changed on **November 11, 2026**. On that date, the Reserve Bank of India issued the [Reserve Bank of India (Domestic Money Transfer) Directions, 2026](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0) under Section 18 read with Section 10(2) of the Payment and Settlement Systems Act, 2007. Effective immediately, it consolidated domestic remittance rules and repealed both the October 5, 2011 relaxation circular (`DPSS.PD.CO.No. 622/02.27.019/2011-2012`) and the July 24, 2024 review circular (`CO.DPSS.POLC.No.S415/02.27.019/2024-25`).

Many DMT portal demos still assume an older baseline: a mobile number, a one-time onboarding OTP, and a bare IMPS payout call. Deploying software on those outdated flows leads to bank UAT rejection, float lockups during IMPS reversals, and compliance gaps during sponsor-bank audits.

This guide translates the November 2026 RBI Directions into concrete software modules, API payload checks, reconciliation controls, and published build costs for Indian fintech operators in Jaipur, across Rajasthan, and in pan-India BC networks.

## What Changed in the RBI (Domestic Money Transfer) Directions, 2026

The [RBI Domestic Money Transfer Directions, 2026](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0) (summarised by [SCC Times on November 17, 2026](https://www.scconline.com/blog/post/2026/11/17/rbi-issues-rbi-domestic-money-transfer-directions-2026/)) apply to Scheduled Commercial Banks (including Regional Rural Banks), Urban, State, and District Central Co-operative Banks, and Authorised Payment System Operators and System Participants (banks and non-banks). Card-to-card transfers are explicitly excluded and remain governed by their respective payment instrument rules.

The 2026 Directions tie DMT operations directly to three updated Indian regulatory frameworks:
1. **Know Your Customer (KYC) Directions, 2025** — defining accepted Officially Valid Documents (OVDs) for remitter registration.
2. **Income-Tax Act, 2025** — governing cash-deposit compliance for remitting banks and their Business Correspondents.
3. **Reserve Bank – Integrated Ombudsman Scheme (RB-IOS), 2026** — effective July 1, 2026 ([RBI Press Release, January 16, 2026](https://www.rbi.org.in/Scripts/FS_PressRelease.aspx?prid=62052)), covering DMT customer grievances.

### Cash Pay-In vs. Cash Pay-Out Limits Under the 2026 Directions

Enforce hard per-transaction and monthly caps in both your frontend validation and backend ledger before calling the bank or aggregator API. Relying only on upstream rejections wastes API calls, confuses retailers, and weakens your audit logs.

| Service Type | Channel | Per-Transaction Limit | Monthly Cap | Mandatory Identity & Record Rule |
| :--- | :--- | :--- | :--- | :--- |
| **Cash Pay-In** (Cash to Bank Account) | Business Correspondents (BCs), ATMs, authorised agent channels | **₹5,000** | **₹25,000 per remitter** | Verified mobile number + self-certified OVD ([KYC Directions, 2025](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13141)) + per-transaction AFA |
| **Cash Pay-In** (Walk-in at Bank Branch) | Bank branch counter via NEFT | **₹50,000** | Not specified in the Directions | Branch walk-in NEFT compliance |
| **Cash Pay-Out** (Bank Account to Cash) | ATM, Business Correspondent, or authorised payment channel | **₹10,000** | **₹25,000 per beneficiary** | Remitting bank must obtain and keep record of beneficiary's name and address |
| **Card-to-Card Transfers** | Excluded from DMT Directions, 2026 | Governed separately | Governed separately | Governed by card payment instrument approvals |

*Source: Clauses 4–12, [Reserve Bank of India (Domestic Money Transfer) Directions, 2026](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0).*

## Mandatory Software Engineering Requirements for a 2026-Compliant DMT Portal

Before signing off on any white-label demo or custom build specification, verify that these seven controls are built into the core architecture rather than deferred to "phase two."

### 1. Remitter Registration With Verified Mobile + Self-Certified OVD

Clause 10 requires remitting banks and BCs to register every remitter using a **verified cell phone number** and a **self-certified Officially Valid Document (OVD)** under the [RBI Know Your Customer Directions, 2025](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13141). The six OVDs are:
- Passport
- Driving licence
- Proof of possession of Aadhaar number (in the form issued by UIDAI)
- Voter's Identity Card issued by the Election Commission of India
- Job card issued by NREGA and duly signed by a State Government officer
- Letter issued by the National Population Register (NPR) containing name and address

Where an OVD lacks an updated address, RBI's KYC Directions allow deemed OVDs for address proof—such as a utility bill not older than two months (electricity, telephone, post-paid mobile, piped gas, or water), property or municipal tax receipt, government/PSU pension payment order (PPO), or an official-accommodation allotment letter from specified employers (such as government departments, PSUs, scheduled commercial banks, or listed companies).

**Engineering checklist:** OTP-verify the remitter's mobile before profile creation; capture OVD type, masked reference/image, and timestamped self-certification consent per your sponsor bank's spec; and sync the ₹25,000 monthly remitter ceiling with your upstream partner so split transfers across multiple counters never breach the cap.

### 2. Per-Transaction Additional Factor of Authentication (AFA)

Under Clause 11 of the [2026 Directions](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0), **every single transaction** by a remitter must be validated by an Additional Factor of Authentication (AFA). One-time onboarding OTP is insufficient.

**Engineering checklist:** Bind each AFA challenge (OTP or partner-mandated biometric/AFA token) to the exact transfer amount, beneficiary account, and session reference. Enforce short OTP expiry, retry throttling, and server-side state transitions (`INITIATED` → `AFA_VERIFIED` → `DISPATCHED` → `SUCCESS` / `PENDING` / `FAILED` / `REVERSED`) so patchy 4G at a counter cannot double-debit a retailer's wallet.

### 3. Remitter Details and Cash-Remittance Identifier in IMPS/NEFT Messages

Clauses 13 and 14 require the remitting bank to include **remitter details** inside the IMPS or NEFT transaction message along with an **identifier marking the transfer as a cash-based remittance**.

**Engineering checklist:** Validate remitter metadata before calling the payout API, map every required field cleanly to the bank/aggregator payload, and persist the correlation ID, UTR/RRN (Retrieval Reference Number), and rail (`IMPS` or `NEFT`) in an append-only transaction log.

### 4. Velocity Checks, Spurt Detection, and Suspicious Activity Alerts

Clauses 15–17 mandate velocity checks, customer credit alerts, immediate investigation of unusual spurts in credit volume to a beneficiary account or group of accounts, and alerting appropriate authorities on suspicious transactions.

**Engineering checklist:** Build configurable Admin velocity rules—max transfers per remitter per day, max inbound credits to a single beneficiary account across all network retailers, and counter-level anomaly triggers (such as repeated ₹4,990 transfers to one account in two hours). Route flagged cases to an Admin hold/review queue with exportable audit files for your compliance officer and sponsor bank.

### 5. Real-Time Execution, Auto-Reversal Tracking, and RBI TAT Compliance

Clause 18 expects real-time or near-real-time execution, and Clause 19 limits inter-bank settlement to RBI-approved payment systems. In practice, beneficiary bank switch timeouts still leave IMPS payouts in a `PENDING` state.

Under the [RBI circular on Harmonisation of Turn Around Time (TAT) and Customer Compensation for Failed Transactions](https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=11693) (effective October 15, 2019), when an **IMPS** transfer debits the account without crediting the beneficiary, the beneficiary bank must **auto-reverse latest by T+1 day**, and delays beyond T+1 attract **₹100 per day** in customer compensation.

**Engineering checklist:** Run automated `Check Status` polling on `PENDING` transactions with exponential backoff; maintain a double-entry retailer wallet ledger (`HOLD`, `DEBIT`, `REFUND`, `COMMISSION`) that releases a hold only on terminal `FAILED`/`REVERSED` confirmation; and surface a T+1 SLA queue in Admin so operations can escalate with exact RRN/UTR references.

### 6. Customer Grievance Redressal Aligned With RB-IOS, 2026

Clause 21 says banks and non-banks may put in place grievance redressal systems, and Clause 22 brings DMT customer grievances under the [Reserve Bank – Integrated Ombudsman Scheme (RB-IOS), 2026](https://www.rbi.org.in/Scripts/FS_PressRelease.aspx?prid=62052) (effective July 1, 2026).

**Engineering checklist:** Link an in-app/web dispute ticket module directly to Transaction ID and RRN/UTR, and issue SMS/WhatsApp receipts containing transaction date, amount, masked remitter mobile, masked beneficiary account/IFSC, service charge, RRN, and grievance contact details.

### 7. Income-Tax Act, 2025 & Audit Trail Readiness

Clause 12 requires remitting banks and BCs to comply with cash-deposit rules under the **Income-Tax Act, 2025**. Keep **principal remittance float** strictly separate from **service charges, distributor commissions, GST, and TDS** in your ledger, and maintain immutable Admin logs (commission slab edits, retailer KYC approvals, and manual wallet credits with user ID, IP, and timestamp).

## Step-by-Step Implementation Roadmap: From Bank Contract to Live Retailers

Follow this four-stage sequence so you do not waste weeks rebuilding flows after your partner shares its API specification:

### Stage 1: Finalise Your Bank or Aggregator DMT Contract (Weeks 1–2)
Confirm your licensed partner (sponsor bank BC contract or authorised API aggregator) and obtain the full API spec: remitter KYC/OVD endpoints, per-transaction AFA flow, penny-drop beneficiary verification, IMPS/NEFT payout and status-check APIs, static IP whitelisting, encryption/mTLS rules, and sandbox credentials.

### Stage 2: Build Core Ledger, Role Hierarchy, and Compliance Engine (Weeks 3–6)
Build the backend on an ACID relational database (such as PostgreSQL) with Redis for OTP state and polling queues:
- **Role hierarchy:** Super Admin → Finance/Ops Admin → Super Distributor → Distributor → Retailer.
- **Fund-request workflow:** Retailers upload bank deposit UTRs; Finance Admins approve wallet top-ups with maker-checker controls.
- **Rule engine:** Hard ₹5,000/tx and ₹25,000/month caps, velocity alerts, and effective-dated commission slabs.

### Stage 3: Integrate DMT Rail, Retailer App, and Distributor Panel (Weeks 6–9)
Deliver the Android retailer app and web portals for distributors and admins: fast remitter lookup by mobile, live remaining monthly limit display, saved beneficiaries, IMPS/NEFT selector, 58mm/80mm Bluetooth thermal receipt printing, SMS/WhatsApp receipts, and automated `PENDING` requery workers.

### Stage 4: Bank UAT, Security Hardening, and Controlled Pilot (Weeks 9–12)
Test negative cases in UAT—expired AFA OTP, duplicate reference ID, ₹5,001 over-limit attempt, monthly cap boundary, bank timeout, and T+1 reversal. Publish the Android app under your own Google Play Console account, pilot with 10–15 retailers for 7–10 days while reconciling your ledger rupee-for-rupee against bank settlement files daily, then roll out to your full network.

## Pre-Launch Technical & Compliance Checklist for Indian DMT Operators

| Category | Check Item | Pass Criteria |
| :--- | :--- | :--- |
| **Partner & Legal** | Bank or aggregator DMT contract signed | Written contract + sandbox and production API credentials in your company's name |
| **Remitter KYC** | Verified mobile + self-certified OVD flow | OTP-verified mobile, OVD capture per [RBI KYC Directions, 2025](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13141) |
| **Caps & Limits** | Hard backend limit enforcement | ₹5,000/tx and ₹25,000/month per remitter (BC cash pay-in); ₹10,000/tx and ₹25,000/month per beneficiary (cash pay-out) |
| **Authentication** | Per-transaction AFA | Fresh AFA bound to every payout request; idempotency key blocks duplicate debits |
| **Rail Payload** | IMPS/NEFT message tags | Remitter details + cash-based remittance identifier transmitted and logged |
| **Fraud & Velocity** | Spurt & anomaly monitoring | Automated alerts on high-frequency credits to a single beneficiary account or counter |
| **Reconciliation** | Double-entry ledger + T+1 tracker | Automated status requery, zero unlinked wallet credits, T+1 failed-IMPS escalation queue |
| **Retailer Ops** | Penny-drop beneficiary verification | Optional account-name verification before payout to cut wrong-account disputes |
| **Grievances** | Ticket module + customer receipt | Receipt carries RRN/UTR, charge breakup, and grievance contact aligned with RB-IOS, 2026 |
| **IP & Ownership** | Source code & hosting control | You own the source code after completion and payment, as published on the DMT service page |

## DMT Software Cost in India: What You Actually Pay For

When comparing DMT portal quotes, avoid comparing a locked SaaS login against an owned codebase. Our [AEPS and BBPS portal ownership guide](https://thetrifusion.in/blog/aeps-bbps-portal-ready-made-vs-white-label-vs-custom) breaks down ready-made vs. white-label vs. custom economics—and the same ownership rules apply to DMT. Networks that also run cash-withdrawal counters usually pair remittance with [AEPS software development](https://thetrifusion.in/services/fintech-app-development/aeps-software) so device, wallet and KYC rules stay separate.

On TheTriFusion's published [fintech app development](https://thetrifusion.in/services/fintech-app-development) and [pricing](https://thetrifusion.in/pricing) pages, starting software build tiers are (published niche ranges are INR, ex-GST, after discovery):

| TheTriFusion Published Plan | Starting Software Price | Typical Module Scope | Best Fit For |
| :--- | :--- | :--- | :--- |
| **Basic** | **₹99,999** / project | **DMT** or BBPS or AEPS module; retailer app + web admin; commission basics; 1 month support | Operators launching a focused remittance counter network with one aggregator API |
| **Standard** | **₹1,99,999** / project | **BBPS + AEPS + DMT** bundle; retailer + distributor + admin; iOS + Android + Web; ledger & settlement; 3 months support | Regional B2B fintech networks (e.g., Rajasthan or multi-state distributors) running multi-service apps |
| **Premium** | **₹3,99,999** / project | **BBPS + AEPS + DMT + XDMT**; white-label retailer network; UPI / KYC add-ons; 6 months support; VAPT scoped separately | Scaling networks needing multi-rail routing, custom approvals, and deeper admin controls |

**Key scope boundaries:**
- **You bring the licensed partner:** TheTriFusion builds and integrates the retailer app, distributor panel, and admin dashboard. We do **not** issue RBI licences, onboard you to NPCI, or hold customer funds. Bank, BBPOU, or aggregator onboarding fees and per-transaction API charges are separate.
- **Timeline:** Typical go-live takes **8–12 weeks** after API sandbox access is ready.
- **Code ownership:** You own the source code after completion and payment, with zero vendor lock-in.

### Ongoing Operating Costs to Budget Beyond Software Build

Budget four recurring items from day one: **cloud hosting** (managed PostgreSQL, Redis, encrypted backups, and whitelisted Indian static IPs), **TRAI DLT SMS & OTP credits** (for remitter KYC, per-transaction AFA, and receipts), **KYC/penny-drop API charges**, and **working capital float** prefunded with your bank or aggregator to handle salary-week volume spikes (1st–10th of each month).

## Architecture Tips for Jaipur, Rajasthan, and Pan-India Agent Networks

Retailer networks across Jaipur, Bhiwadi, Neemrana, Kota, Jodhpur, Udaipur, and rural Rajasthan tehsils operate under real field constraints:
- **Patchy 4G at counters:** Attach idempotency keys to every Android payout request so a double-tap never triggers two debits.
- **Salary-week load spikes:** Offload IMPS status polling and receipt webhooks to Redis-backed background workers so slow bank switches do not block active counters.
- **Multi-tier commission slabs:** Version commission tables by tier (Super Distributor / Distributor / Retailer), amount bracket, and rail (IMPS vs. NEFT) so rate revisions never corrupt historical reconciliations.
- **Maker-checker wallet security:** Encrypt OVD documents at rest and require two-person approval for manual wallet credits tied to a verified bank UTR.

To scope a Rajasthan or pan-India build with a Jaipur engineering team, see [fintech app development in Jaipur](https://thetrifusion.in/solutions/fintech-app-development-jaipur).

## Frequently Asked Questions About DMT Software in India

### What are the new RBI DMT transaction limits under the 2026 Directions?
Under the [RBI (Domestic Money Transfer) Directions, 2026](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0) (November 11, 2026), Cash Pay-In through Business Correspondents or ATMs is capped at **₹5,000 per transaction** and **₹25,000 per month per remitter**. Walk-in bank branch NEFT transfers are capped at **₹50,000**. Cash Pay-Out (bank account to cash) is capped at **₹10,000 per transaction** and **₹25,000 per month per beneficiary**.

### Does the software developer provide an RBI licence or bank API for DMT?
No. A software company builds the retailer app, distributor panel, admin dashboard, and API integrations, but cannot issue an RBI licence or move customer money. You sign a direct BC or DMT API aggregator contract with an RBI-regulated bank or authorised participant and supply those credentials for integration.

### Is extra authentication required on every DMT transaction now?
Yes. Clause 11 of the RBI (Domestic Money Transfer) Directions, 2026 requires every transaction by a remitter to be validated by an Additional Factor of Authentication (AFA), alongside remitter registration with a verified mobile number and self-certified OVD.

### What documents are accepted for remitter KYC in DMT software?
Under the [RBI KYC Directions, 2025](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13141), the six Officially Valid Documents (OVDs) are Passport, Driving Licence, proof of possession of Aadhaar number, Election Commission Voter's Identity Card, State-signed NREGA job card, and National Population Register (NPR) letter containing name and address.

### How should DMT software handle failed or pending IMPS transfers?
Run automated status requery jobs and keep the retailer's wallet debit in a tracked hold state until the bank confirms terminal success or failure. Under the [RBI TAT circular for failed transactions](https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=11693), failed IMPS transfers must auto-reverse by **T+1 day**, with **₹100 per day** compensation for delays beyond T+1.

### How much does white-label DMT software cost in India?
On TheTriFusion's published [pricing](https://thetrifusion.in/pricing) page, a single-rail fintech plan (such as DMT with retailer app and admin) starts at **₹99,999**, a BBPS + AEPS + DMT bundle with distributor layer starts at **₹1,99,999**, and a broader BBPS + AEPS + DMT + XDMT stack starts at **₹3,99,999**. Bank/aggregator API fees and hosting are separate.

### How long does it take to launch a white-label DMT portal?
Typical development, API integration, UAT, and Play Store go-live take **8–12 weeks** after your bank or aggregator sandbox credentials are ready.

## Plan Your 2026-Compliant DMT Portal With TheTriFusion

If you hold a bank or aggregator DMT contract—or are finalising one and want your architecture, UAT checklist, and budget scoped clearly—contact **TheTriFusion** (Trifusion Infotech Pvt. Ltd.) in Jaipur.

- **Service page:** [DMT software development](https://thetrifusion.in/services/fintech-app-development/dmt-software)
- **Call or WhatsApp:** [+91 63781 33780](tel:+916378133780) (Monday to Saturday, 10:00 AM–7:00 PM IST)
- **Request a scoped quote:** [thetrifusion.in/contact](https://thetrifusion.in/contact)
- **Office:** 5th Floor, Amoro Building, Patrakar Colony, Jaipur, Rajasthan 302020

## Sources Checked

1. Reserve Bank of India — [Reserve Bank of India (Domestic Money Transfer) Directions, 2026](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13752&Mode=0) (November 11, 2026)
2. Reserve Bank of India — [Reserve Bank of India (Commercial Banks – Know Your Customer) Directions, 2025](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13141)
3. Reserve Bank of India — [Harmonisation of Turn Around Time (TAT) and Customer Compensation for Failed Transactions](https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=11693) (September 20, 2019)
4. Reserve Bank of India — [Press Release: Reserve Bank – Integrated Ombudsman Scheme (RB-IOS), 2026](https://www.rbi.org.in/Scripts/FS_PressRelease.aspx?prid=62052) (January 16, 2026)
5. SCC Times — [Reserve Bank of India issues Domestic Money Transfer Directions, 2026](https://www.scconline.com/blog/post/2026/11/17/rbi-issues-rbi-domestic-money-transfer-directions-2026/) (November 17, 2026)
