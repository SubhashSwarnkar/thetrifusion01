---
title: "EV Charging Franchise in India: Due Diligence Checklist"
meta_description: "FOCO, FOFO or your own brand? What an EV charging franchise in India really sells you, the service-charge cap on margins, exit risks and scam red flags."
slug: "ev-charging-franchise-india-due-diligence-foco-fofo"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals"
target_query: "EV charging station franchise India (FOCO vs FOFO vs own brand, what to check before signing)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://openchargealliance.org/wp-content/uploads/2025/11/migrating_charging_stations-v10-1.pdf"
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
  - "https://openchargealliance.org/certification/"
  - "https://www.tatapower.com/ezcharge/ev-charging-station-franchise"
  - "https://www.tatapower.com/ezcharge/scam-alert"
  - "https://www.chargezone.co.in/franchise"
  - "https://www.earthtronev.com/ev-charging-station-franchise-partner/"
  - "https://timesofindia.indiatimes.com/city/rajkot/bizman-duped-of-rs-24-lakh-in-fake-ev-charging-dealership-scam/articleshow/112092311.cms"
  - "https://starofmysore.com/beware-of-ev-charging-station-vehicle-dealership-fraud-sp/"
  - "https://i4c.mha.gov.in/ncrp.aspx"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# EV Charging Franchise in India: FOCO vs FOFO vs Your Own Brand, and What to Check Before You Sign

**Short answer:** An EV charging franchise in India usually means you fund the chargers and site while a network runs the software, app and often pricing. Before signing, check who the legal operator is, how payouts are calculated, whether the chargers can move to another platform, and whether the offer is genuine. TheTriFusion builds charging software, not franchises.

Most franchise pages are written by the people selling the franchise. This one is written by a team that builds [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development), so it focuses on the software, data and contract side. We sell no franchises or chargers and take no revenue share from any network. It is not a brand ranking, just the questions that separate a sound offer from an expensive one, with the Indian rules behind each. It is a buyer's checklist, not legal or financial advice; have a lawyer and a CA review any agreement before you sign.

## Five models hiding behind the word "franchise"

Indian networks use "franchise", "dealership" and "DOCO" loosely. ChargeZone, for example, says its franchise model was "formerly known as the Dealer Owned Company Operated (DOCO) Model" ([ChargeZone](https://www.chargezone.co.in/franchise)). EarthtronEV publishes a three-way split into COCO, FOCO and FOFO by who invests and who operates ([EarthtronEV](https://www.earthtronev.com/ev-charging-station-franchise-partner/)). Add two options franchise pages rarely mention and you get five:

| Model | Who pays for chargers and civil work | Who runs software, app and support | Who usually sets the price | Whose brand drivers see |
|---|---|---|---|---|
| COCO (company owned, company operated) | The network | The network | The network | The network |
| FOCO / DOCO (franchise or dealer owned, company operated) | You | The network | The network | The network |
| FOFO (franchise owned, franchise operated) | You | You, on the network's platform | Agreement decides | Usually the network |
| Site host on revenue share or rent | Varies by deal | The network | The network | The network |
| Own-brand CPO on a CMS you control | You | You (or a contractor you choose) | You, within the caps | Yours |

The column that matters most in the long run is not "who invests". It is "who runs the software", because the software decides who owns the customer, the session data and the charger's connection to the internet.

Tata Power's franchise page spells out this split. It lists the franchisor's jobs as supplying hardware and software (apps), maintenance and "owning and upholding the franchise brand". It lists the partner's jobs as finding sites, daily operations and local promotion, while "adhering to TPEVCSL guidelines on branding, pricing, and service standards" ([Tata Power EZ Charge](https://www.tatapower.com/ezcharge/ev-charging-station-franchise)). That is a normal franchise trade: you get a known brand and a running app; the brand sets the rules on branding and pricing.

## Rule one: the service charge is the whole margin pool

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* (17 September 2024) say the total fee a charge point operator collects has four parts: the electricity tariff as a pass-through, a service charge, land cost as a pass-through "as per registered land deed", and GST (clause 8). Clause 10 caps the service charge, excluding GST and land cost, until 31 March 2028 for public and community charging stations on public or private land ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

| Charger type | Solar hours (9 AM–4 PM) | Non-solar hours (4 PM–9 AM) |
|---|---|---|
| AC (slow) | ₹3.00 per unit | ₹4.00 per unit |
| DC (fast) | ₹11.00 per unit | ₹13.00 per unit |

The guidelines note that these ceilings are subject to annual review.

Follow the money through that structure:

```
Driver pays per kWh
 ├─ Electricity tariff ........ pass-through → DISCOM
 ├─ Land cost (if registered) . pass-through → land owner
 ├─ GST ........................ → government
 └─ Service charge (capped) .... → EVERYTHING ELSE:
        payment gateway fees, CMS/app fees, SIM data,
        maintenance, insurance, staff, the network's share,
        and your return on the chargers
```

Our reading of clauses 8 and 10: every rupee of your payout, and every rupee the network keeps, has to come from the service charge, because electricity and land are meant to pass straight through. Confirm how your agreement treats the tariff and any extra fees with your lawyer.

### Worked example (illustrative volumes, not a forecast)

Take a DC station that bills **4,000 kWh in a month**, all in non-solar hours, priced at the full ₹13 cap:

- Maximum service-charge pool: 4,000 × ₹13 = **₹52,000** for the month.
- If the same 4,000 kWh were billed in solar hours: 4,000 × ₹11 = ₹44,000.
- The same 4,000 kWh on AC chargers in non-solar hours: 4,000 × ₹4 = ₹16,000.

These are ceilings before any cost; every deduction and the network's share come out of them. The 4,000 kWh is a round number for the arithmetic, not a utilisation claim.

The quick test (our rule of thumb, not a legal formula): ask the seller to rebuild any payback projection as **billed kWh per month × service charge per kWh − every deduction**. A projection that needs a service charge above the cap, or treats electricity as profit, does not work.

### Read the payout definition, not the percentage

Two offers with the same headline can pay very differently. Get the formula in writing:

| Question | Why it moves your payout |
|---|---|
| Is the base gross revenue, service charge or "net margin"? | Gross includes pass-through electricity; net margin may subtract costs you never see itemised. |
| Which deductions come before the split? | Gateway fees, CMS fees, SIM, AMC, insurance, marketing levies, refunds. |
| Who pays the DISCOM bill? | If you pay for electricity but the network sets prices, a price change can squeeze you. |
| What counts as a "billable" or "eligible" kWh? | Failed, free, test or staff sessions may be excluded. |
| What does settlement come with? | A monthly PDF total is not session-level data you can check. |

## Rule two: insist on data you can check against a meter

A payout statement is only as good as the data behind it. You have two independent checks; a fair agreement lets you use both.

**The DISCOM meter.** Clause 9(3) of the MoP guidelines says each EV charging station "must have separate metering arrangements" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). That meter is your ground truth for energy drawn from the grid.

**The CMS session log.** The CMS records each session's energy from the charger's own meter readings. Summed over a month, it should sit a little below the DISCOM meter; the gap is charger losses, auxiliaries and idle consumption.

```
DISCOM meter (kWh in)
   ≥ Σ session energy from CMS (kWh billed)
   ≈ Σ energy in your payout statement
   and Σ payments settled ≈ Σ session amounts − refunds
```

Without session-level data you cannot run this check. Ask for a read-only CMS login, or at least a monthly export with transaction ID, connector, start/stop time, kWh, amount and payment reference.

The government's own model contract sets a precedent. Annexure IV of the MoP guidelines, the model revenue-sharing agreement between a public land-owning agency and a CPO, says the CPO "shall furnish the complete details of accounting of the billed units" to the land owner for transparency ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). If that is reasonable for a government landlord collecting a per-kWh fee, it is reasonable for an investor who paid for the chargers.

Our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india) shows what a properly built session and billing pipeline looks like.

## Rule three: know who the "operator" is on paper

The MoP guidelines define a Charge Point Operator as "any individual/entity operating the EV Charging Station" ([MoP Guidelines 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Duties attach to that role at public stations, such as registering the station on BEE's national database and sharing annual energy sold per charger (clause 13), displaying rates and service charges (clause 10(3)), and displaying the CPO's customer care number along with 112 and 1091 (Annexure II, Checklist B).

In FOCO the network usually takes these on; in FOFO some may fall on you. Get the agreement to name the CPO for each duty, whose customer care number goes on the station, and whose name the electricity connection is in. The guidelines also call charging stations "a de-licensed activity" (clause 5(1)), so in our reading a "licence fee" from a network is a commercial charge, not a government one, and should be invoiced as such.

For the full list of CPO duties and the approval path (DISCOM connection, electrical safety and pricing caps), see our [guide to starting an EV charging station business](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals).

## Rule four: make sure your chargers can leave

This is the clause most investors skip, and the one that matters if the network stops answering the phone. The Open Charge Alliance (OCA), which maintains OCPP, wrote in a November 2025 white paper that charging stations are expected to stay in operation "oftentimes more than a decade", while operators switch platforms or "go out of business entirely" ([OCA, *Migrating Charging Stations*](https://openchargealliance.org/wp-content/uploads/2025/11/migrating_charging_stations-v10-1.pdf)). The same paper lists what has to move when a charger changes operator: its network configuration, SIM card, QR/NFC stickers, payment terminal contracts, signage and user accounts.

Key points from that paper:

- **OCPP 1.6 does not standardise how a charger's backend URL is set.** Configuration key names "are not standardized", so you need the manufacturer's documentation. If the URL is hard-coded in firmware, you need the manufacturer's help or a site visit.
- **OCPP 2.0.1 has a standard way to do it.** The CSMS writes the new backend into a spare network-profile slot with `SetNetworkProfile`, then changes `NetworkConfigurationPriority` so the charger tries the new backend first and can fall back to the old one.
- **Without the old operator's cooperation, migration gets hard.** The only online access to the chargers is through the old CSMS. The OCA recommends agreeing up front that the operator must cooperate in a migration, and setting up an escrow for the information needed.
- **SIM cards belong to the old operator's account** and must be transferred or replaced.

OCA describes OCPP as a way to build infrastructure that is "less dependent on proprietary systems", and notes that OCPP 1.6 and 2.0.1 "are not compatible" ([OCA, OCPP](https://openchargealliance.org/protocols/open-charge-point-protocol/)). If an upgrade is in your plan, our [OCPP 1.6J to 2.0.1 migration guide](https://thetrifusion.in/blog/ocpp-1-6j-to-2-0-1-migration-guide-india) covers the dual-stack approach.

What to put in the agreement:

1. Charger make, model and OCPP version for each unit, and whether that model appears on OCA's list of certified products ([OCA certification](https://openchargealliance.org/certification/)).
2. The method, and for OCPP 1.6 the exact configuration keys, used to change the backend URL.
3. A duty on the network to re-point the chargers to a backend you name, within a set number of days, on exit or on the network's insolvency.
4. Who owns the SIM cards, and a duty to transfer them.
5. A full export of your sites' session history in a usable format.
6. Ownership of the QR codes and station IDs on your chargers.

A network confident in its open OCPP setup should have little reason to refuse. If it does refuse, your chargers may be hard to move if that network fails.

## Rule five: prove the offer is real

Fake franchise offers target would-be investors, and the losses can be large.

- In August 2023, Mysuru police warned about fraudsters offering dealerships for electric vehicles and EV charging stations through social media ads and look-alike websites. Victims were asked for Aadhaar, PAN and company documents, sent fake letters of intent and NOCs, and then asked for money as dealership and licence fees ([Star of Mysore](https://starofmysore.com/beware-of-ev-charging-station-vehicle-dealership-fraud-sp/)).
- In July 2024, the *Times of India* reported that a businessman from Morbi in Gujarat lost over ₹24 lakh after submitting an online form. A man claiming to represent Tata Power then collected money in stages for a registration fee, a security deposit, "machine charges" and an NOC, paid into various accounts. The businessman learned the documents were fake only when he contacted the company's customer care ([Times of India](https://timesofindia.indiatimes.com/city/rajkot/bizman-duped-of-rs-24-lakh-in-fake-ev-charging-dealership-scam/articleshow/112092311.cms)).

Tata Power now runs a scam-alert page for fake EZ Charge franchise sites ([Tata Power scam alert](https://www.tatapower.com/ezcharge/scam-alert)), and its franchise page states that registration fees "are not applicable" ([Tata Power EZ Charge](https://www.tatapower.com/ezcharge/ev-charging-station-franchise)).

Red flags that should stop a payment:

- [ ] You found the offer through a social media ad, a sponsored search result or a link, not by typing the company's own domain (the Mysuru warning and Tata Power's alert both describe fake ads and look-alike sites).
- [ ] The email address, domain or phone number only resembles the official one.
- [ ] You are asked for a "registration", "dealership", "licence" or "NOC" fee, or a deposit, before a written agreement with the company itself.
- [ ] You are asked to pay into several different accounts, or into an account that is not in the company's name.
- [ ] You receive letters of intent, NOCs or a "dealer code" but no signed agreement or GST invoice from the company.
- [ ] The message uses urgent language, or leans on a subsidy you cannot see approved in writing.

Verify through the company's official website and published support number before you share documents. If money has already gone, report it on the national cyber-fraud helpline **1930** or at cybercrime.gov.in; the Indian Cybercrime Coordination Centre says complaints about financial cyber fraud can be made either way ([I4C](https://i4c.mha.gov.in/ncrp.aspx)).

**Subsidy claims.** Some pitches lean on PM E-DRIVE. ChargeZone's own franchise page carries a disclaimer, about social media accounts misusing its name, stating that PM E-DRIVE subsidies for charging stations "are approval-based and not an automatic legal entitlement" and that CPOs "currently have limited scope to directly apply" ([ChargeZone](https://www.chargezone.co.in/franchise)). Treat any subsidy figure as zero until you see the approval. Our approvals guide linked above explains who can apply under the scheme.

## When a franchise makes sense, and when your own brand does

A franchise is not a bad deal by default. It buys things that are hard to build: an app with existing users, a support desk, fault monitoring and a known brand on the map.

**A franchise (FOCO) tends to fit when:**

- you have one or two sites and no wish to run a charging operation;
- the site's value is its location (a highway hotel, a fuel station) and the brand's app brings drivers you could not reach alone;
- the agreement passes the payout, data and exit checks above.

**Your own brand on a CMS you control tends to fit when:**

- you plan several sites, or already run fleets, properties or a charger business;
- pricing, customer data and the driver relationship are part of what you are building;
- you can staff or contract operations: fault response, payments reconciliation and customer support.

**A middle path:** run your own CMS for charger control, billing and reporting, and publish your stations to other networks' apps through OCPI roaming, so you get their drivers without handing over your chargers. Start with one roaming partner; agreements take time.

It is the kind of stack we built for PlugOne, a live client: an operator CMS, iOS, Android and web driver apps, OCPP for direct charger connection, and OCPI roaming through the ChargeIndia hub ([PlugOne case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform)). We do not publish PlugOne's session or revenue numbers, and this guide does not assess any network's franchise offer, including PlugOne's.

## A one-page checklist before you sign

- [ ] Payout formula in writing: base, every deduction, split, settlement cycle
- [ ] Projection rebuilt as billed kWh × service charge − deductions, within the MoP caps
- [ ] Who pays the DISCOM bill, and what happens when prices change
- [ ] Read-only CMS access or a monthly session-level export, with an audit right
- [ ] Charger models, OCPP versions and certification status listed
- [ ] Documented way to change the backend URL, a duty to cooperate in a migration, and an escrow
- [ ] SIM, QR code and station ID ownership; full data export on exit
- [ ] Named CPO for BEE registration, price display and customer care
- [ ] Offer confirmed through the official site; no fee before a site survey and a written agreement

## FAQ

### Is an EV charging franchise profitable in India?
It depends on billed kWh at your site, the service charge and the deductions in your agreement. Under the MoP 2024 guidelines the service charge, excluding GST and land cost, is capped at ₹3/₹4 per unit for AC and ₹11/₹13 for DC (solar/non-solar hours) until 31 March 2028. Your payout comes out of that pool.

### What is the difference between FOCO and FOFO?
In FOCO you own the chargers and the network operates them: software, support, billing and maintenance. In FOFO you own and operate them yourself, usually on the network's platform and brand. The agreement decides who carries electricity, rent and utilisation risk in each case.

### Can I switch my franchise chargers to another network later?
It can be possible, but do not assume it. It depends on open OCPP support and on whether the backend address can be changed. OCPP 2.0.1 has a standard method; with OCPP 1.6 it depends on the manufacturer, and some configurations are hard-coded in firmware. Without the old operator's cooperation, the Open Charge Alliance notes that migration may need manufacturer help or site visits, so write migration duties into the agreement.

### How do I check whether an EV charging franchise offer is genuine?
Contact the company through its official website and published support number, not through the person who called you. Be wary of fees before a site survey, payments to personal accounts and missing GST invoices. Report losses on 1930 or cybercrime.gov.in.

## Weighing a franchise against your own platform?

Comparing a franchise offer with your own brand? We can review the software side with you: charger protocol support, data access, roaming options and what a CMS of your own would involve. TheTriFusion's EV charging CMS plans start at ₹4,50,000 ex-GST; every quote is a written scope after discovery.

WhatsApp or call **+91 63781 33780**, or [request a quote for EV charging software](https://thetrifusion.in/services/ev-charging-app-development).
