---
title: "GST on EV Charging in India: 18% Rule, ITC, Invoices"
meta_description: "Why public EV charging is billed at 18% GST on the full fee under the Karnataka AAR view, what it binds, ITC on chargers, GSTINs and billing."
slug: "gst-on-ev-charging-india-18-percent-cpo-invoicing"
date: 2026-12-08
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/erp-software-development"
target_query: "GST on EV charging in India (18% GST on charging station service, SAC 998714, how CPOs should invoice)"
sources:
  - "https://gstcouncil.gov.in/sites/default/files/AAR/karnataka_state_aar_no._24-2023_of_chamundeswari_electricity_supply.pdf"
  - "https://www.gstcouncil.gov.in/ms-chamundeswari-electricity-supply-corporation-limited"
  - "https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418"
  - "https://www.caclubindia.com/news/no-gst-exemption-for-ev-charging-at-public-stations-18-tax-to-continue-23784.asp"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://gst.karnataka.gov.in/Documents/NOTIFICATIONS/CTR1518925.pdf"
  - "https://gstcouncil.gov.in/node/4515"
  - "https://www.gstpress.com/rates/hsn/8504"
  - "https://www.gstpress.com/rates/hsn/8703"
  - "https://gstcouncil.gov.in/sites/default/files/2024-10/ctr-09-2024.pdf"
  - "https://www.gstcouncil.gov.in/sites/default/files/2025-01/ctr07-2025.pdf"
  - "https://gstcouncil.gov.in/node/3992"
  - "https://www.gstcouncil.gov.in/sites/default/files/2024-09/central-tax-15-2024-11072024.pdf"
  - "https://einvoice.gst.gov.in/uiassets/js/assets/files/e-Invoice%20Overview%20English.pdf"
  - "https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-17"
  - "https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-22"
  - "https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-24"
  - "https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-25"
  - "https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-52"
  - "https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-103"
---

# GST on EV Charging in India: Why It Is 18% on the Whole Fee, and What Operators Must Get Right

**Short answer:** Public EV charging in India is treated as a service, not a sale of electricity. In a 2023 ruling that strictly binds only its applicant, the Karnataka AAR placed it under SAC 998714 at 18% GST on the full fee, energy part included, and in 2024 the GST Fitment Committee reportedly declined an exemption. There is no dedicated EV-charging rate entry, and the GST Council could change the position. TheTriFusion explains what this means for pricing, input tax credit and invoices.

We build charging apps and charging management software through our [EV charging app development](https://thetrifusion.in/services/ev-charging-app-development) work, and tax is where many operator billing setups quietly go wrong. Sometimes the tariff engine applies GST to the service charge only. Sometimes an all-inclusive price is shown without working out what part of it is tax. Sometimes a second state goes live under the first state's GSTIN. This guide covers the law first, then the arithmetic, then the software settings that follow from it.

*This is a technical explainer, not tax advice. Rates and rulings change, so confirm your own case with a chartered accountant before you change your invoices.*

## Three numbers people mix up: 18%, 5% and 0%

Most confusion comes from mixing up three different supplies, each with its own GST treatment:

| What is being supplied | GST treatment | Basis |
|---|---|---|
| Charging an EV at a public station (the session a driver pays for) | **18%**, as a service under SAC 998714 | Karnataka AAR No. KAR ADRG 24/2023, 13 July 2023, applying entry 25(ii) of Notification 11/2017-CT(R) ([ruling PDF](https://gstcouncil.gov.in/sites/default/files/AAR/karnataka_state_aar_no._24-2023_of_chamundeswari_electricity_supply.pdf)) |
| Buying the charger or charging station itself (goods, HSN 8504) | **5%** | Cut to 5% from 1 August 2019 by [Notification 12/2019-CT(R)](https://gstcouncil.gov.in/node/4515). Still 5% as S. No. 438, Schedule I of Notification 9/2025-CT(R) ([rate history](https://www.gstpress.com/rates/hsn/8504)) |
| Buying an electric vehicle | **5%** | Same 2019 notification. Now S. No. 441, Schedule I of 9/2025-CT(R) ([rate history](https://www.gstpress.com/rates/hsn/8703)) |
| Electricity your DISCOM sells to the station | **Exempt** (no GST on the power bill) | Serial 104 of Notification 2/2017-CT(R), as cited in the AAR ruling above |

So the station buys exempt power and a 5% charger, and sells an 18% service. Keep that in mind. It explains both the higher price a driver sees and the input tax credit position covered below.

## What the Karnataka ruling actually decided

The applicant was Chamundeswari Electricity Supply Corporation (CESC), a Karnataka DISCOM that planned to run its own public charging stations. It wanted to bill an "Electric Vehicle Charging Fee" made up of an energy charge and a service charge. It asked whether it could treat the energy part as an exempt supply of electricity and tax only the service charge ([GST Council listing](https://www.gstcouncil.gov.in/ms-chamundeswari-electricity-supply-corporation-limited)).

The answer was no. The ruling's operative part says:

1. Charging an EV battery is a supply of service, a "Battery Charging Service" for motors.
2. The "supply of electrical energy" and the "service charges" **together** are one supply of service. They are not two components.
3. So the electricity exemption (serial 104 of Notification 2/2017) does not apply to the energy part.
4. The activity falls under **SAC 998714**, the code for maintenance and repair of transport machinery, which covers battery charging services for motor cars. The rate is **18% (9% CGST + 9% SGST)** under entry 25(ii) of Notification 11/2017-CT(R).
5. GST collected can be set off against input tax credit under Sections 16 and 17 of the CGST Act, read with Rules 42 and 43.

The authority leaned on the Ministry of Power's 2018 clarification that charging involves a service that consumes electricity at the station, not a sale of electricity ([LiveLaw summary](https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418)).

### "It is only an AAR. Does it bind me?"

Strictly, no. Under [Section 103](https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-103) of the CGST Act, an advance ruling binds only the applicant and its jurisdictional officers. It is not a nationwide statutory rate. In practice, though, it is the main published ruling on this exact question, and operators across India price on its reasoning. The industry asked for an exemption in 2024, and press reports say the GST Fitment Committee turned it down and recommended keeping 18% on public charging ([CAclubindia report, Sept 2024](https://www.caclubindia.com/news/no-gst-exemption-for-ev-charging-at-public-stations-18-tax-to-continue-23784.asp)).

We also checked the September 2025 rate overhaul. [Notification 15/2025-CT(R)](https://gst.karnataka.gov.in/Documents/NOTIFICATIONS/CTR1518925.pdf) changed several service entries from 22 September 2025, including serial numbers 21, 24 and 26. It did not touch serial 25, the entry the ruling relied on. An operator who charges only 5%, or splits out the energy part as exempt, is taking a position that goes against the Karnataka ruling. If a tax officer disagrees, any demand would typically be raised on the operator, not the driver.

## How 18% flows into the price a driver pays

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure 2024* (17 September 2024) list four parts of the fee a charge point operator (CPO) collects (clause 8): the electricity tariff as a pass-through, a service charge, land cost as a pass-through, and "GST as applicable" ([MoP guidelines PDF](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

Clause 10 caps the service charge until 31 March 2028, and the cap is stated **excluding GST and land cost**:

| Charger type | Solar hours (9 AM–4 PM) | Non-solar hours |
|---|---|---|
| AC (slow) | ₹3.00 per unit | ₹4.00 per unit |
| DC (fast) | ₹11.00 per unit | ₹13.00 per unit |

The guidelines note these ceilings are reviewed every year. Put clause 8 together with the AAR's "one supply" logic, and the pricing works like this:

```text
 Electricity tariff (pass-through, per kWh)   ┐
 Service charge (≤ MoP ceiling, per kWh)      ├─► taxable value of ONE service
 Land cost (pass-through, if any, per kWh)    ┘
                                                    │
                                                    ▼
                                         GST @ 18% on the whole taxable value
                                                    │
                                                    ▼
                                         Amount the driver pays
```

### Worked example: one DC session

Here is one illustrative session, with **our calculation** below. The electricity tariff is an **assumption** chosen for easy arithmetic, not any state's actual rate. Your DISCOM's EV tariff order gives the real number.

- Energy delivered: 30 kWh, non-solar hours
- Electricity cost passed through: assume ₹9.00/kWh
- Service charge: ₹13.00/kWh (the DC non-solar ceiling)
- Land cost: nil (private site)

| Line | Correct: 18% on the whole fee | Common mistake: 18% on service charge only |
|---|---|---|
| Energy (30 × ₹9.00) | ₹270.00 | ₹270.00 |
| Service charge (30 × ₹13.00) | ₹390.00 | ₹390.00 |
| Taxable value | ₹660.00 | ₹390.00 |
| GST @ 18% | ₹118.80 (CGST ₹59.40 + SGST ₹59.40) | ₹70.20 |
| Driver pays | **₹778.80** | ₹730.20 |

By our calculation, the gap is ₹48.60 of GST on one session. That is 18% of the energy cost. On a busy DC site it adds up over a year, and once the driver has paid you cannot collect it later. If the mistake comes to light, the operator would likely have to pay the shortfall out of its own margin.

### When the app shows an "all-inclusive" price

Many apps show one rate per kWh. If that rate is, say, ₹26.00/kWh **including** GST (an assumed figure), our calculation gives a taxable value of 26 ÷ 1.18 = ₹22.03/kWh and the GST inside it is ₹3.97/kWh. Your billing engine must do this back-calculation on every invoice. Clause 10(3) of the MoP guidelines also says stations must prominently display the charging rate per unit and the applicable service charge. So the app or kiosk should show the parts, not just the total.

## Input tax credit: what you can and cannot recover

The AAR confirmed that output GST can be set off against input tax credit. Because charging is taxed at 18% and most inputs are taxed at 5% or 18%, operators usually do **not** face the inverted duty structure that EV makers argue about. Your output tax is normally higher than your input tax. The real questions are which inputs give credit at all.

| Input | GST you pay | Credit position (confirm with your CA) |
|---|---|---|
| DISCOM electricity bill | None (exempt) | Nothing to claim. This is why 18% falls on the full energy cost. |
| Charger hardware (HSN 8504) | 5% | Generally creditable as capital goods used for a taxable supply |
| Software, CMS/SaaS, payment gateway fees, AMC | Mostly 18% | Generally creditable |
| Civil work, canopy, foundation, cabling | Usually 18% (works contract) | **Check carefully.** [Section 17(5)(c) and (d)](https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-17) block credit for building immovable property, except "plant and machinery". Plant and machinery includes the foundation and structural supports for equipment, but excludes "land, building or any other civil structures". A charger plinth and a parking shed may be treated differently. |
| Site rent from an unregistered landlord | 18% under reverse charge | Since 10 October 2024, a registered tenant pays GST under reverse charge on non-residential rent from an unregistered person ([Notification 09/2024-CT(R), entry 5AB](https://gstcouncil.gov.in/sites/default/files/2024-10/ctr-09-2024.pdf)). From 16 January 2025, tenants under the composition scheme are excluded ([Notification 07/2025-CT(R)](https://www.gstcouncil.gov.in/sites/default/files/2025-01/ctr07-2025.pdf)). You pay it in cash first, then usually claim it as credit. Your accounting software needs to raise the self-invoice. |

## One company, many states: GSTINs follow the chargers

A charging network spreads out faster than most service businesses. Once you open a station in a second state, GST registration has to follow it.

- **Threshold:** [Section 22](https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-22) requires registration once aggregate turnover crosses ₹20 lakh in a financial year (lower limits apply in some special category states).
- **Registration per state:** [Section 25(1)](https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-25) requires registration "in every such State or Union territory in which he is so liable", within 30 days. Each registration is a *distinct person* under Section 25(4).
- **What that means in the software:** every station needs a GSTIN mapping. A session at a Jaipur charger is invoiced from your Rajasthan GSTIN, normally with CGST + SGST for a driver paying there. For B2B customers registered in another state, the place of supply (and so CGST + SGST versus IGST) is a question to settle with your CA. A session in Gurugram goes out under your Haryana GSTIN. Each GSTIN needs its own invoice number series, and shared costs may need cross-charging between your own registrations.

A CMS that stores the tax setup once for the whole company, instead of per station or per site, is a common source of trouble. If you run several state entities or franchisees, this mapping sits between your CMS and your accounts. That is often where a custom [ERP or accounting integration](https://thetrifusion.in/services/erp-software-development) pays off.

## Roaming apps and marketplaces: who invoices, and who collects TCS?

This is where an EV app's design becomes a tax question. There are two common models:

**Model A: the app sells its own charging service.** The app owner is the supplier. It invoices the driver at 18% under its own GSTIN, and the site owner bills the app owner for hosting or energy. This is simple.

**Model B: the app is a marketplace for other operators' chargers.** It shows third-party CPOs, often through roaming, collects the driver's money, and settles with each CPO after deducting a commission. Now the app may be an **electronic commerce operator**. [Section 52](https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-52) requires an operator that collects consideration for supplies made through it by other suppliers to collect tax at source (TCS). Since July 2024 the TCS rate is 0.25% CGST + 0.25% SGST, or 0.5% IGST ([Notification 15/2024-Central Tax](https://www.gstcouncil.gov.in/sites/default/files/2024-09/central-tax-15-2024-11072024.pdf) cut the CGST part, with matching state and IGST notifications). [Section 24](https://legislations.in/central/2017/the-central-goods-and-services-tax-act-2017/section-24) also requires compulsory registration for such operators, and for suppliers selling through them, regardless of turnover. However, [Notification 65/2017-Central Tax](https://gstcouncil.gov.in/node/3992) exempts small suppliers of services through such a platform (aggregate turnover up to ₹20 lakh, ₹10 lakh in special category states) from that compulsory registration. Ask your CA how these rules apply to your operators.

In Model B, the invoice to the driver is issued by the **CPO**, at 18% under the CPO's GSTIN for that state. The app's commission is a separate supply from the app to the CPO, invoiced to the CPO. Settlement reports must show gross collections, TCS deducted and commission for each CPO GSTIN, so that each CPO can reconcile them with the TCS the platform reports.

Which model applies depends on your contracts and on who is shown as the supplier to the driver. Decide this in the term sheet, before you design the payment flow. Changing it after launch means rebuilding invoicing, wallets and settlement. Our [EV charging payments guide](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge) covers the payment side of that flow, and our [OCPI roaming guide](https://thetrifusion.in/blog/ocpi-roaming-guide-india-cpo-emsp-hub) covers how tariffs and tax fields travel between CPOs and eMSPs.

## Fleet and corporate billing: e-invoicing

Drivers paying by UPI are B2C customers. Fleets, cab aggregators and companies paying for staff charging are B2B customers. Once your PAN's aggregate turnover crosses **₹5 crore** in any financial year from 2017-18 onwards, B2B tax invoices, credit notes and debit notes must be reported to an Invoice Registration Portal (IRP) to get an IRN. B2C invoices are outside this requirement ([GSTN e-invoice overview](https://einvoice.gst.gov.in/uiassets/js/assets/files/e-Invoice%20Overview%20English.pdf)).

For a charging business, the practical pattern is:

- Collect the **customer's GSTIN** at fleet onboarding, not session by session.
- Group a fleet's sessions into a **periodic invoice** (for example, monthly), with session-level detail attached. One e-invoice per month is easier to manage than hundreds.
- Raise **credit notes** for disputed or failed sessions instead of editing an invoice that has already been issued.

## Billing-engine checklist for GST

Use this when you review your CMS or brief a developer. Each item follows from the rules above.

- [ ] Taxable value = energy + service charge + land cost (if any). The 18% applies to all of it, not to the service charge alone.
- [ ] SAC **998714** printed on every charging invoice.
- [ ] Tax rate stored as **configuration, with effective-from dates**, not hard-coded. If the rate changes, old sessions keep the old rate and new ones get the new rate.
- [ ] Each station mapped to a **GSTIN and state**. CGST + SGST for intra-state supplies, IGST where the place of supply rules call for it (your CA confirms the rule).
- [ ] Separate **invoice number series per GSTIN**, unique within the financial year.
- [ ] Back-calculation for tax-inclusive prices, with consistent rounding.
- [ ] MoP service-charge ceiling checked **before** GST, by solar or non-solar hour and AC or DC.
- [ ] Display of rate per unit and service charge in the app or kiosk (MoP clause 10(3)).
- [ ] Customer GSTIN capture and e-invoice (IRN) flow for B2B fleets, if your turnover is above the threshold.
- [ ] For marketplace or roaming models: supplier-wise collections, TCS and commission ledgers.
- [ ] Credit notes linked to the original invoice for refunds, overcharges and failed sessions.
- [ ] Reverse-charge self-invoices for rent from unregistered landlords, if your accounting system handles site leases.
- [ ] Energy readings on the invoice match the meter values from the charger. Tax errors and metering errors tend to show up together.

For the backend design behind most of these items (session models, tariff engine, idempotent billing), see our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india).

## What could still change

- **The rate itself.** The industry has asked for relief before and may ask again. In 2024 the fitment committee reportedly recommended no change. A future GST Council decision could change entry 25 or create a specific EV-charging entry. Keep the rate configurable.
- **A different authority taking a different view.** An AAR in another state, or an appellate ruling, could reason differently. Until then, the Karnataka ruling is the reference point.
- **The MoP service-charge ceilings.** They run to 31 March 2028 and are reviewed every year, so the pre-tax side of the calculation can move too.

## FAQ

### Is GST 18% or 5% on EV charging in India?

Public charging sessions are generally billed as a service at 18% under SAC 998714, following the Karnataka AAR of 13 July 2023. That ruling binds only its applicant, so confirm your own case with a CA. The 5% rate applies to buying an EV or buying a charger as goods, not to the charging service.

### Is GST charged only on the service charge, since electricity is exempt?

According to the Karnataka AAR, no. The AAR held that energy and service charges together form one supply of service. So 18% applies to the full taxable value, and the electricity exemption does not cover the energy part.

### Does GST apply to charging at home?

When you charge on your own home connection, you pay the DISCOM for electricity, and that supply is exempt from GST. The 18% applies when a business supplies a charging service, such as a public station or an operator-run charger.

### Can a charging station operator claim ITC on the charger?

Generally yes. Chargers are bought at 5% and used to make an 18% taxable supply. Credit on civil works may be blocked under Section 17(5), so have your CA review how the charger foundation, canopy and building works are split.

### We run stations in Rajasthan and Gujarat. Is one GSTIN enough?

No. Section 25 requires registration in every state where you are liable to register. Each registration is a distinct person, with its own invoices and returns, so your CMS must map each station to the right GSTIN.

### Does an EV charging aggregator app have to collect TCS?

If the app collects payment for charging supplied by other operators, it is likely an e-commerce operator under Section 52. It would then collect TCS at 0.5% in total of the net value of taxable supplies (since July 2024). If the app sells charging in its own name, it invoices as the supplier instead. Your contracts decide which model applies, so confirm it with your CA.

### Do EV charging invoices need e-invoicing?

B2C invoices to individual drivers do not. B2B invoices to fleets and companies do, once your PAN's aggregate turnover has crossed ₹5 crore in any financial year from 2017-18 onwards.

### Is the 18% rate on EV charging final?

No. It is the prevailing position, and press reports say the fitment committee declined an exemption in 2024. But it comes from one Karnataka advance ruling, which binds only the applicant, not from a dedicated rate entry. A GST Council decision could change it, so keep rates configurable.

## Getting the tax logic right in your charging software

The tax rules are not complicated. The trouble comes when they are built wrongly into a tariff engine, an app price display and a settlement report. TheTriFusion builds CSMS platforms, driver apps and billing for Indian operators. Our service page lists PlugOne as a live client: a CMS and driver apps on OCPP and OCPI. If you want your GST setup, station-to-GSTIN mapping or marketplace settlement reviewed or rebuilt, [WhatsApp or call us at +91 63781 33780](https://wa.me/916378133780) or [request a quote](https://thetrifusion.in/services/ev-charging-app-development). Bring your current invoice sample and tariff sheet, and we will show you where the numbers come from.
