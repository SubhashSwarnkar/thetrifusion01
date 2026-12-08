---
title: "Workplace EV Charging in India: Employer Setup Guide"
meta_description: "How Indian offices and tech parks can set up employee EV charging: MoP 2024 rules, supply options, sizing, access policy, tenant billing and offline auth."
slug: "workplace-ev-charging-india-office-employer-guide"
date: 2026-12-08
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india"
  - "https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge"
target_query: "workplace EV charging India (office / corporate campus EV charging for employees: rules, sizing, access policy, billing)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://archive.pib.gov.in/documents/rlink/2019/feb/p201921501.pdf"
  - "https://ev.delhi.gov.in/files/Workplace-Charging-Guidebook-1.pdf"
  - "https://www.niti.gov.in/sites/default/files/2023-02/EV_Handbook_Final_14Oct.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://thetrifusion.in/services/ev-charging-app-development"
---

# Workplace EV Charging in India: An Employer's Guide to Rules, Sizing, Access and Billing

**Short answer:** Indian offices may charge employee EVs on their existing electricity connection or take a separate metered EV connection (MoP Guidelines 2024, clause 14). Start with AC chargers sized from an employee survey, write the access and payment policy before buying hardware, and plan offline authorisation. TheTriFusion builds the management software that enforces it.

Workplace charging usually fails after installation: one car hogs the only charger, two tenants argue over one bill, or the basement loses signal. We build [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development) for this, but most decisions below come before any software. This guide is for facility, admin and HR teams and tech-park owners, in the order the decisions constrain each other. For residents' chargers in apartments, see our [housing society EV charger guide](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing).

Central rules are quoted clause by clause; bye-laws and tariffs are state matters, so your local bye-law, DISCOM and tariff order have the final word.

## Five decisions, in the order they bind

Each decision limits the next. Pick chargers before the policy and you may buy hardware that cannot enforce it.

```text
1. Who may plug in?          employees only / + company fleet / + visitors / + public
        │  decides the tariff question and whether you need billing at all
        ▼
2. Which supply?             existing connection  or  separate metered EV connection
        │  decides the cost per unit and the load headroom
        ▼
3. How many charge points?   survey + bye-law share of parking + future growth
        │
        ▼
4. Which chargers?           LEV AC / Bharat AC-001 / Type 2 AC / DC
        │  must support what 1 and 5 need (OCPP, RFID, metering)
        ▼
5. Who pays, and how are bays shared?   free / capped / at cost / visitor rate
                                        + idle rules, reservations, tenant split
```

## 1. Who may plug in

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* (17 September 2024) list office buildings among "semi restricted places", alongside educational institutions, hospitals and housing societies (clause 2). The guidelines also say that setting up and running EV charging stations is a de-licensed activity (clause 5(1)). Clause 14 deals with offices and commercial buildings directly ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

- **New connection:** the building or office owner can ask the DISCOM for a separate metered connection "with a dedicated EV charging tariff", within the timelines of the Electricity (Rights of Consumers) Rules, 2020.
- **Existing connection:** the owner "may use their existing electricity connections to charge employee EVs at the workplace".
- **Increased load:** if needed, the owner can apply for a higher load.
- **Charger selection:** commercial building owners can choose the types and number of workplace chargers "based on employee needs", in consultation with the DISCOM.

NITI Aayog's charging handbook groups office campuses under **semi-public** charging, meaning shared charging for a restricted set of users. It notes that these categories are not fixed, and a facility can have hybrid characteristics ([NITI Aayog handbook](https://www.niti.gov.in/sites/default/files/2023-02/EV_Handbook_Final_14Oct.pdf)). The audience you choose affects everything that follows:

| Who can charge | Typical setup | What it adds to the project |
|---|---|---|
| Employees only | Reserved bays in staff parking | Access control and a usage policy; billing only if you recover costs |
| Employees + company fleet | Staff bays plus pool cars or shuttles | Fleet needs priority windows and may justify one DC unit |
| + visitors and clients | A few bays near reception | Guest access (QR or OTP), a separate rate, receipts |
| Open to the public | Bays outside the security gate | Public-station duties under the MoP guidelines: rate display, national database registration, payment options (clauses 12–13) |

Decide this row first. Opening chargers to the public turns an amenity into a public station with its own obligations; plan that as a separate project.

## 2. Which supply: existing connection or separate EV connection

**Existing connection.** The fastest route; the Delhi Workplace Charging Guidebook notes AC chargers usually fit within existing sanctioned load ([Delhi Workplace Charging Guidebook, DDC and WRI India, Nov 2021](https://ev.delhi.gov.in/files/Workplace-Charging-Guidebook-1.pdf)). Units cost your commercial tariff, and EV use is hidden in the building bill unless sub-metered.

**Separate metered EV connection.** Clause 9 of the MoP guidelines says the tariff to EV charging stations shall be single-part and not exceed the Average Cost of Supply (ACoS) until 31 March 2028. It also sets 0.7× ACoS during solar hours (9:00 AM to 4:00 PM) and 1.3× ACoS at other times. Each station needs separate metering so the right tariff can be applied ([MoP Guidelines 2024, clause 9](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

That solar window fits workplaces better than any other site: office cars are parked through 9 AM–4 PM, while homes and societies mostly charge in the evening and overnight.

**Check what your state has actually adopted.** Rajasthan is a good example of the gap between the central design and the local tariff. In its FY 2026-27 order dated 30 March 2026, the Rajasthan Electricity Regulatory Commission moved EV charging stations to a single-part tariff: ₹6.00 per unit for LT-8 with the fixed charge set to nil, and ₹6.00 per unit for HT-6. The DISCOMs said the 0.7×/1.3× design would result in a significantly higher tariff than the existing structure (projected FY 2026-27 ACoS ₹8.08/unit). The Commission accepted the flat rate "for now" and told the DISCOMs to move towards the MoP design in future years ([RERC order, paras 5.1.25–5.1.30 and tariff schedule](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)). So in Rajasthan today there is no solar-hour discount to chase, but your software should be able to handle one later.

Note also that the schedule names the category "Public charging station (LT-8)" and "(HT-6)". Ask your DISCOM in writing whether a staff-only charger on a separate connection is billed under it.

**Demand charges on a second connection.** NITI Aayog's handbook points out that a separate EV connection normally pays its own demand or fixed charges, even when the existing connection has spare capacity. It suggests DISCOMs could waive these if the combined peak of both connections always stays below the existing connection's sanctioned load, with the EV connection linked to the same customer profile. Host buildings can keep within that limit using smart chargers and a central management system ([NITI Aayog handbook](https://www.niti.gov.in/sites/default/files/2023-02/EV_Handbook_Final_14Oct.pdf)). Ask your DISCOM whether it offers such a waiver. Capping total EV draw in software is covered in our [EV charger load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india).

## 3. How many charge points

There are three inputs, and you need all three.

**An employee survey.** The Delhi guidebook recommends surveying staff on current and planned EV ownership. It suggests adding your own fleet, likely visitor EVs and planned purchases. Even where current demand is low, it encourages employers to plan for 25% of employees moving to EVs ([Delhi guidebook, section 3.2](https://ev.delhi.gov.in/files/Workplace-Charging-Guidebook-1.pdf)).

**The bye-law share of parking.** The Ministry of Housing and Urban Affairs amended the Model Building Bye-Laws 2016 in February 2019. The model clause 10.4 assumes charging infrastructure for **20% of all parking capacity** at a premises. It also asks for extra power load equal to all those charging points running at once, with a **safety factor of 1.25** ([MBBL 2016 amendment, Feb 2019](https://archive.pib.gov.in/documents/rlink/2019/feb/p201921501.pdf)). Model bye-laws only bind once a state or city adopts them, so check your local development control regulations. Delhi, for example, directed commercial establishments and institutions with parking for 100 or more vehicles to reserve 5% of their parking for EVs in March 2021, according to the Delhi guidebook.

**The charger-to-vehicle ratio.** The same MBBL amendment recommends, for commercial-use stations: one slow charger per 3 electric cars, one fast charger per 10 electric cars, and one slow charger per 2 electric two- or three-wheelers. Treat this as a planning reference for an employee facility, not a mandate. Cars parked all day can share AC chargers, and a two-wheeler-heavy campus needs a different mix from a car-heavy one.

### Worked example (illustrative numbers only; our calculation)

The arithmetic below is our own calculation applying the MBBL ratios to a hypothetical campus, not a figure from any source. Take a hypothetical campus with 150 car bays and 300 two-wheeler bays.

| Step | Cars | Two-wheelers |
|---|---|---|
| 20% EV-ready bays (MBBL model) | 30 | 60 |
| Slow chargers at MBBL ratio | 30 ÷ 3 = 10 | 60 ÷ 2 = 30 |
| Example charger rating | 7.4 kW Type 2 AC | 3.3 kW LEV AC |
| Nameplate if all run together | 74 kW | 99 kW |
| × 1.25 MBBL safety factor | 92.5 kW | 123.75 kW |

By our calculation, the MBBL method gives about **216 kW** (92.5 + 123.75) of extra provision. That figure guides electrical design (cables, panel space, transformer planning), not the demand you must buy on day one. So:

- **Phase it.** Pre-wire for the full number of bays and add chargers as demand appears, as the Delhi guidebook also advises.
- **Cap it in software.** A CMS-enforced site limit lets chargers share the connection's headroom instead of all running at full power.

## 4. Which chargers

For cars parked through the working day, the Delhi guidebook recommends AC charging as the low-cost default. It suggests fast chargers mainly when a fleet runs all day or commutes are long. It also notes that DC units need more maintenance because of their cooling systems and filters ([Delhi guidebook, sections 3.3 and 3.8](https://ev.delhi.gov.in/files/Workplace-Charging-Guidebook-1.pdf)).

| Charger type | Output (per Delhi guidebook table) | Supply | Workplace fit | Software notes |
|---|---|---|---|---|
| LEV AC | 3.3 kW, 1 gun | 230 V single-phase | Two-wheeler and three-wheeler parking | Check the model supports OCPP if you need per-employee metering |
| Bharat AC-001 | 3 × 3.3 kW | 415 V three-phase | In 2021 the guidebook called it India's most common AC charger, used for two-wheelers (with an adapter) and early car models | The guidebook notes AC-001 talks to the CSMS but not to the vehicle |
| Type 2 AC | 7.4 kW (single-phase) or 22 kW (three-phase) | 230 V / 415 V | Default for staff car bays | The car's on-board charger sets the real speed; in 2021 the guidebook said 7.4 kW was enough for cars then on sale and 22 kW suited none of them yet |
| DC (CCS2) | 25–150 kW in the guidebook's table | 415 V three-phase | Fleet bays, visitor fast-charge point | Higher cost and load; justify it with fleet duty cycles |

The guidebook dates from November 2021, and vehicle on-board chargers have changed since then. Check the on-board AC rating of the models your staff actually drive before choosing 7.4 kW or 22 kW.

**Insist on OCPP even if charging is free.** You still want energy per employee, tenant or cost centre, fault alerts (the Delhi guidebook notes non-networked stations must be inspected manually), and the option to bill later without new hardware. That needs OCPP and a management system.

## 5. Who pays, and how bays are shared

The Delhi guidebook lists the policy questions an employer must answer: parking etiquette, access priority, time limits, moving fully charged cars, and payment ([Delhi guidebook, section 3.7](https://ev.delhi.gov.in/files/Workplace-Charging-Guidebook-1.pdf)). It suggests employers can consider a time-based penalty once a battery reaches 80%. On payment, it lists free charging as a benefit or charging by time, by energy or by membership.

| Payment model | Good for | What the software must do |
|---|---|---|
| Free, unlimited | Small sites, early pilots | Identify the user anyway; report kWh per person for the cost report |
| Free up to a monthly cap | Larger campuses | Count kWh per employee per month; switch to paid or block above the cap |
| At cost per kWh | Recovering electricity spend | Price per kWh from the meter; payroll deduction or UPI; receipts |
| Visitor rate | Client parking | Guest login by QR/OTP, upfront price display, invoice |

If you collect money from employees or visitors, talk to your CA about invoicing and tax before launch. Our [GST on EV charging guide](https://thetrifusion.in/blog/gst-on-ev-charging-india-18-percent-cpo-invoicing) explains how operators treat the charging service. Payment-flow design (UPI, RFID, wallets) is covered in our [EV charging payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).

**Enforce sharing rules in software.** A notice-board rule like "move your car after charging" rarely lasts. Build in:

- notify the driver when charging stops or reaches the target, then apply an idle grace period before any idle fee or warning
- allow reservations only for fleet or priority users, with automatic expiry
- set a maximum session length in peak months
- keep a "charger free" waitlist so the next person is notified instead of circling the basement

## Multi-tenant buildings and tech parks

The Delhi guidebook flags shared parking as its own case. Employers sharing a parking area can appoint a common charge point operator, share installation costs and agree a usage policy and revenue model. On leased premises it recommends a long-term agreement with the property owner, around 10 years, because that is roughly a charger's life.

The software problem is grouping: one network, several companies, each with its own users, limits and bill. OCPP 1.6 has a mechanism for this. The Central System can treat a set of ID tokens as a group by giving them a common **parent idTag** in `IdTagInfo`. Any token in the group can start a transaction, and the same token or another token in the group can stop it. The specification describes this as supporting "businesses with multiple drivers" on one account. Reservations can also be made for a parent idTag ([OCPP 1.6, sections 3.9 and 3.10](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

In a tech park that maps like this:

```text
Park CMS
 ├─ Tenant A  (parentIdTag = A-account) ── employee RFID cards / app tokens
 ├─ Tenant B  (parentIdTag = B-account) ── employee RFID cards / app tokens
 └─ Visitors  (guest tokens, pay per session)

Monthly: kWh and sessions per parentIdTag → tenant invoice or cost-share statement
```

The spec warns that the ParentId may not be a valid token itself (it can be a shared account number), so it should not be compared against presented tokens. Your CMS should keep tenant accounts and physical cards as separate records.

## Basements, weak signal and offline authorisation

Office chargers often sit in basements where mobile data drops. OCPP 1.6 gives three tools ([OCPP 1.6, section 3.4](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)):

- **Local Authorization List:** a list of identifiers that the Central System syncs to the charger, with each one's status and expiry. It should survive reboots and power cuts, and the `LocalAuthorizeOffline` key decides whether the charger uses it while offline. This is the right tool for a known staff list.
- **Authorization Cache:** the charger remembers identifiers recently authorised by the backend.
- **Unknown Offline Authorization** (`AllowOfflineTxForUnknownId`): the charger may accept any unknown card while offline. Cards on the local list with a status of Invalid, Blocked or Expired must still be rejected. When the connection returns, the charger reports the offline transactions and, if `StopTransactionOnInvalidId` is true, stops any ongoing session the backend rejects.

For staff bays, a synced local list is usually right: staff can always start, and a leaver's blocked card stays blocked. Accepting unknown cards offline suits visitor bays, where refusing a guest is the bigger risk.

## Workplace charging software checklist

Use this when you compare vendors or write a scope:

- [ ] OCPP 1.6J or 2.0.1 on every charger, tested with your chosen CMS
- [ ] User groups per tenant, department or fleet (parent idTag or equivalent)
- [ ] RFID and app or QR start; guest access for visitors
- [ ] Local Authorization List sync for staff; a documented offline policy for visitors
- [ ] Per-session kWh from the charger meter, rolled up per user, group and month
- [ ] Policy engine: free cap, at-cost rate, visitor rate, idle grace and fee, session limit
- [ ] Site power limit enforced in software, with a safe fallback if the backend is unreachable
- [ ] Time-band tariff support, even if your state tariff is flat today
- [ ] Fault alerts to the facility team; a status view per bay
- [ ] Exports for finance (cost allocation, tenant statements) and for sustainability reports

## FAQ

### Is a licence needed to install EV chargers at an office in India?
No electricity licence is needed: the MoP Guidelines 2024 make EV charging a de-licensed activity (clause 5(1)). You still need electrical safety compliance, the building owner's permission and DISCOM approval for any new connection or extra load.

### Can we use our existing office electricity connection for employee charging?
Yes. Clause 14(2) of the MoP Guidelines 2024 allows building or office owners to use existing connections to charge employee EVs. Your commercial tariff then applies to those units. If the load exceeds your sanctioned limit, apply for an increase or cap the chargers with load management.

### Should a workplace install DC fast chargers?
Usually not for staff parking. Cars parked through the day are served well by AC chargers, which cost less and need less maintenance. The Delhi Workplace Charging Guidebook suggests fast charging mainly for fleets that run all day or long commutes.

### How many EV chargers does an office need?
Start with an employee survey, then check your state's building bye-laws. As a planning reference, the MoHUA model bye-law amendment (February 2019) assumes 20% of parking is EV-ready and, for commercial-use charging stations, recommends one slow charger per three electric cars and one per two electric two-wheelers. It binds only where your state or city has adopted it. Phase installation, but wire for the full number.

### Should employee EV charging be free?
That is a benefits decision. Either way, meter usage per employee so you can see the cost, set a fair cap and move to at-cost billing later without new hardware. Ask your CA about tax treatment before charging staff.

### How do several companies in one building share chargers fairly?
Give each company its own account in the CMS. In OCPP 1.6, a common parent idTag groups each company's tokens for authorisation; the per-tenant roll-up and billing happen in the CMS. Bill each tenant from its sessions' recorded energy, and fix the rules and operator in the lease or a shared-parking agreement.

### What happens if the charger loses internet in the basement?
With a Local Authorization List and offline local authorisation enabled (`LocalAuthorizeOffline`), synced staff cards still work offline and blocked cards are still refused; sessions are reported when the connection returns. Test offline behaviour on each charger model before purchase.

## Planning charging for your office or tech park?

Send us your parking count, sanctioned load, charger shortlist and draft policy, and we will map them to a CMS scope: access groups, tenant billing, load limits and offline rules. The OCPP and driver-app foundations are the same kind of work we shipped for our live client [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), an EV charging platform with OCPP and OCPI. WhatsApp or call **+91 63781 33780**, or request a quote on our [EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).
