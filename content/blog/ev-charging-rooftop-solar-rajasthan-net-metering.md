---
title: "EV Charging with Rooftop Solar in Rajasthan: Net Metering"
meta_description: "Does charging your EV from rooftop solar really cut the bill? Rajasthan net metering rules, slab billing, PM Surya Ghar subsidy and sizing, worked out."
slug: "ev-charging-rooftop-solar-rajasthan-net-metering"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "charge EV with rooftop solar net metering Rajasthan"
sources:
  - "https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf"
  - "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/apr/doc202242850101.pdf"
  - "https://www.cbip.org/regulationsdata/Rajasthan/July_2021/RJ_Grid%20Distributed_2021.pdf"
  - "https://uncomplycate.com/wp-content/uploads/2023/10/Rajasthan_Grid-Interactive-Distributed-Renewable-Energy-Generating-Systems-First-Amendment-Regulations-2023.pdf"
  - "https://jmkresearch.com/wp-content/uploads/2025/10/Third_Amendment.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
---

# EV Charging with Rooftop Solar in Rajasthan: Net Metering

**Short answer:** In Rajasthan, a net-metered home with connected load up to 10 kW is settled on monthly energy totals, so you don't need to charge your EV at noon to benefit from your solar. What matters is the size of your plant, your sanctioned load and the slab rule. Here, TheTriFusion works through RERC's regulations and the PM Surya Ghar subsidy with real numbers.

*By TheTriFusion team · 6 December 2026*

Most "solar + EV" articles are written by panel installers. They tell you to buy a solar-following charger and plug in at midday. For a Rajasthan household on net metering, that advice is often worth less than it sounds, and it skips the rules that actually decide your bill. We build [EV charging apps and smart-charging software](https://thetrifusion.in/services/ev-charging-app-development) in Jaipur, so we read the primary documents. This guide covers how the Rajasthan Electricity Regulatory Commission (RERC) settles net-metered homes, what an EV does to that maths, and when solar-aware charging software is worth paying for.

> Scope: domestic consumers (connected load up to 10 kW unless stated) in Rajasthan under RERC's distributed-renewables regulations as amended up to the Third Amendment (order dated 13 October 2025). Other states differ, and regulations change, so check the latest RERC notification before you sign a contract.

## How net metering settles your bill

The governing rules are the *RERC (Grid Interactive Distributed Renewable Energy Generating Systems) Regulations, 2021* ([RERC 2021](https://www.cbip.org/regulationsdata/Rajasthan/July_2021/RJ_Grid%20Distributed_2021.pdf)), as amended in 2023 ([First Amendment](https://uncomplycate.com/wp-content/uploads/2023/10/Rajasthan_Grid-Interactive-Distributed-Renewable-Energy-Generating-Systems-First-Amendment-Regulations-2023.pdf)) and 2025 ([Third Amendment](https://jmkresearch.com/wp-content/uploads/2025/10/Third_Amendment.pdf)). Five provisions matter for an EV owner:

1. **Netting is per billing period, not per hour.** Under regulation 12.6.1, the DISCOM compares the units you exported with the units you imported over the billing period. If you imported more, you pay for the net units after credit.
2. **The slab follows *total* consumption.** The 2023 amendment says net imported energy "(Total Consumption from all sources – Allowable Solar Generation) … shall be billed according to the applicable slab corresponding to the total consumption from all sources" ([First Amendment](https://uncomplycate.com/wp-content/uploads/2023/10/Rajasthan_Grid-Interactive-Distributed-Renewable-Energy-Generating-Systems-First-Amendment-Regulations-2023.pdf), amending 12.6.1(b)). The 2021 text said "highest slab"; the 2023 wording is "applicable slab". Solar reduces the number of units you pay for, but it does not move you into a cheaper slab. The regulation does not spell out the exact slab arithmetic, so check how your DISCOM bill shows it.
3. **Surplus earns a utility-scale rate.** If a domestic consumer exports more than it imports, the DISCOM buys the excess at the weighted average tariff of large (5 MW+) solar projects from the previous year's competitive bidding, plus 25%. The amount comes back as a credit in the next bill ([First Amendment](https://uncomplycate.com/wp-content/uploads/2023/10/Rajasthan_Grid-Interactive-Distributed-Renewable-Energy-Generating-Systems-First-Amendment-Regulations-2023.pdf)). That rate is tied to auction prices, not your retail slab.
4. **Plant size is capped by your sanctioned load.** The plant cannot exceed 100% of your sanctioned load or contract demand (reg 7.2). The inverter's AC capacity cannot exceed the contracted AC capacity, and generation above it lapses. The 2023 amendment adds that "there shall be no restriction on installed DC capacity" ([RERC 2021](https://www.cbip.org/regulationsdata/Rajasthan/July_2021/RJ_Grid%20Distributed_2021.pdf); [First Amendment](https://uncomplycate.com/wp-content/uploads/2023/10/Rajasthan_Grid-Interactive-Distributed-Renewable-Energy-Generating-Systems-First-Amendment-Regulations-2023.pdf)).
5. **ToD applies only above 10 kW.** In the FY 2026-27 tariff proceedings, the DISCOMs recorded that ToD tariff already applies to consumers of all categories except agriculture with connected load above 10 kW (with smart meters), and that wider ToD proposals are still being prepared ([RERC FY 2026-27 tariff order](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf), section 2.32). The approved tariff schedule in the same order applies the ToD rebate and surcharge to consumers with connected load above 10 kW, except agriculture and public street lighting. A typical home with connected load up to 10 kW is not on ToD.

Taken together, for a Rajasthan home on net metering with connected load up to 10 kW, **what you pay depends on how many units you use, not when you use them**. Units drawn at 11 PM to charge the car are offset by units exported at 1 PM in the same billing period.

```
   Daytime                         Night
 ┌─────────┐   export  ┌──────┐  import  ┌───────────┐
 │ Rooftop │──────────►│ Net  │─────────►│ EV charger│
 │  solar  │           │ meter│          │ (11 PM)   │
 └─────────┘           └──────┘          └───────────┘
        Billing period: units imported − units exported
        ├─ positive → pay net units at slab of TOTAL use
        └─ negative → credit at auction tariff + 25%
```

## Why an EV is the best use of surplus solar

Because exports earn an auction-linked rate while imports cost a retail slab rate, every surplus unit you use yourself is worth more than one you export. An EV is the easiest way for a household to use a large, predictable block of units.

Rajasthan's FY 2026-27 domestic energy charges are ₹4.75 (first 50 units), ₹6.00 (51–150), ₹7.00 (151–500) and ₹7.50 above 500 units per month ([RERC FY 2026-27 tariff order](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)). Fixed charges and duties come on top and are left out below.

**Worked example (illustrative numbers, not a quote).** The household uses 300 units a month and runs a 3 kWp plant. The MNRE says 1 kWp produces 4 to 5.5 units on a clear sunny day ([MNRE rooftop FAQ](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/apr/doc202242850101.pdf)). We assume 4 units/kWp/day, which gives about 360 units a month. Cloudy, monsoon and dusty months will be lower. The car is driven 1,000 km a month at about 150 Wh/km measured at the wall, the figure we used in our [EV charging cost per km guide](https://thetrifusion.in/blog/ev-charging-cost-per-km-india-home-vs-public), which adds 150 units.

| Scenario | Total use | Solar | Net position | What happens |
|---|---|---|---|---|
| No EV, 3 kWp | 300 | 360 | 60 exported | 60 units credited at the auction-linked rate |
| EV, no solar | 450 | 0 | 450 imported | All 450 units billed by slab, top units at ₹7.00 |
| EV, 3 kWp | 450 | 360 | 90 imported | 90 net units priced by the slab for 450 units of total use (the ₹7.00 band here, on our reading) |
| EV, 4 kWp | 450 | 480 | 30 exported | Small credit; the EV absorbed the surplus |

Three points stand out:

- Without the EV, 60 units a month were being "sold" at an auction-linked rate. With the EV, the same units displace grid units that would cost ₹7.00.
- In the 3 kWp case, the 90 net units are priced at the slab for 450 units, not at the cheaper rate 90 units alone would fall in. That is the total-consumption rule at work, on our reading of it.
- Rajasthan's domestic fixed charge steps up with the monthly consumption category (₹150, ₹300, ₹500 or ₹800 per connection per month in the FY 2026-27 order). How your DISCOM picks that category when solar and EV are both present is not spelled out in the clause we quote. Check one bill before you count on the saving.

## Sizing: start from your sanctioned load, not your panel count

Installer blogs size from kWh, which is fine, but in Rajasthan the sanctioned load decides what you may connect. A simple sequence:

1. **Estimate monthly EV units.** Monthly km × Wh/km at the wall ÷ 1,000. Use the figure your car shows after two weeks of normal driving, not the brochure range.
2. **Convert to kWp.** Divide by 30 days and by realistic daily output per kWp. MNRE's 4–5.5 units is a clear-day figure ([MNRE rooftop FAQ](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/apr/doc202242850101.pdf)), so use the lower end or below for annual planning.
3. **Check roof area.** MNRE suggests about 10–12 m² of shadow-free area per kWp ([MNRE rooftop FAQ](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2022/apr/doc202242850101.pdf)).
4. **Check sanctioned load.** Plant capacity ≤ 100% of sanctioned load ([RERC 2021](https://www.cbip.org/regulationsdata/Rajasthan/July_2021/RJ_Grid%20Distributed_2021.pdf), reg 7.2). A home on a 3 kW sanctioned load that wants 5 kWp needs a higher sanctioned load. Under the 2025 Third Amendment, a complete domestic application up to 10 kW is deemed accepted and the DISCOM carries out the matching load enhancement ([Third Amendment](https://jmkresearch.com/wp-content/uploads/2025/10/Third_Amendment.pdf), reg 8.8). A 7.4 kW wallbox may still need its own load-enhancement request ([MoP 2024 guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf), clause 15).
5. **Use DC oversizing deliberately.** Because the AC (inverter) side is capped but DC capacity is not, a slightly larger array on a compliant inverter can raise winter and morning output. Output above the inverter's AC limit is clipped (it lapses), so ask your installer for a clipping estimate.

Our [home EV charger installation guide](https://thetrifusion.in/blog/home-ev-charger-installation-india-load-rcd-earthing) covers the electrical side: load, RCD type and earthing.

## The subsidy: PM Surya Ghar in numbers

The central PM Surya Ghar: Muft Bijli Yojana gives residential consumers ₹30,000/kWp for the first 2 kWp and ₹18,000/kWp for the third kWp, so the maximum is ₹78,000. Nothing extra is paid beyond 3 kWp. The MNRE guideline's own example: a 6 kW plant still gets ₹78,000 ([MNRE PM Surya Ghar guidelines](https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf)). Modules must meet the **Domestic Content Requirement**, and non-DCR modules "in any form" make the installation ineligible. Group housing societies and RWAs get ₹18,000/kWp for common facilities (up to 3 kWp per house). The guidelines set the implementation period until **31 March 2027**.

What this means for EV owners: the subsidy covers the first 3 kWp. Any extra capacity you add for the car is unsubsidised, so the EV units have to justify that marginal cost on their own.

## Which homes this works less well for

- **Flats without their own roof.** The 2025 Third Amendment introduced group and virtual net metering in Rajasthan. Under virtual net metering, a shared plant's generation is credited to participating consumers' bills in an agreed ratio ([Third Amendment](https://jmkresearch.com/wp-content/uploads/2025/10/Third_Amendment.pdf), new reg 12.6(A)). It's promising for societies. See our [housing society EV charging guide](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing) for the metering side.
- **Non-domestic premises (shops, offices, small fleets).** Under the 2021 regulation, net surplus at the end of the billing period for consumers other than domestic "shall lapse and no payment shall be made" ([RERC 2021](https://www.cbip.org/regulationsdata/Rajasthan/July_2021/RJ_Grid%20Distributed_2021.pdf), 12.6.1(a)). Oversizing there is wasted. Matching EV charging to solar output, or the right plant size, matters much more.
- **Homes on a separate EV connection.** The Ministry of Power's 2024 guidelines let owners charge through the existing connection or request a separate metered connection ([MoP 2024 guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf), clause 15). A rooftop plant netted against the house meter does not automatically offset a different EV meter.

## When solar-following charging software is worth it

For a Rajasthan home on net metering with no ToD tariff (connected load up to 10 kW), a charger that follows the sun mostly changes *when* you use units, not how many. It is genuinely useful when:

| Situation | Why timing matters |
|---|---|
| Net billing instead of net metering | Exports and imports are valued differently in real time |
| Non-domestic net metering | Surplus lapses at period end, so self-use beats export |
| Inverter AC cap or transformer limits | Daytime load reduces clipped or curtailed generation |
| Connected load above 10 kW (ToD applies) | Ask the DISCOM how exports are settled across ToD time blocks; a wallbox plus AC load can push a home past 10 kW |
| A wider future ToD tariff | DISCOMs say more ToD proposals are coming; MoP's solar-hour logic already applies to public charging |
| Fleets and depots | Solar-hour service-charge ceilings are lower at public stations (₹3 vs ₹4 AC, ₹11 vs ₹13 DC) ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)) |

The last two rows are why we design charging software to be tariff-aware from day one. The ingredients are an OCPP charging profile that follows a solar or meter reading, a tariff table with time bands, and session reports that separate solar-hour and non-solar-hour energy. Our [OCPP smart charging and load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india) explains how that works at the protocol level.

## Checklist before you add solar for your EV

- [ ] Read your real monthly EV units from the car or app
- [ ] Check last year's bills: total units, and which slab you sit in
- [ ] Confirm sanctioned load; apply for enhancement if solar or the wallbox needs it
- [ ] Choose **net metering** (domestic) and get the connection agreement terms in writing
- [ ] Confirm modules are DCR-compliant if you want the PM Surya Ghar subsidy
- [ ] Ask the installer for an annual generation estimate and an inverter clipping estimate
- [ ] Decide whether the EV charges on the house meter or a separate meter
- [ ] After three bills, compare net units and credits against the plan

## Building for this market

TheTriFusion built the client product stack for [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), our client's EV charging platform. It includes iOS, Android and web apps with charger maps and session management, an operator CMS, OCPP connectivity and OCPI roaming. If you are a CPO, fleet or solar installer adding EV charging to your offer and need tariff-aware apps or OCPP smart charging, WhatsApp or call **+91 63781 33780**, or ask for a quote on our [EV charging app development page](https://thetrifusion.in/services/ev-charging-app-development).

## FAQ

### Do I need to charge my EV during the day to benefit from rooftop solar in Rajasthan?
Not on domestic net metering with connected load up to 10 kW. RERC settles net metering on billing-period totals, and ToD currently applies only to connections above 10 kW. Units you export during the day offset units the car draws at night in the same period.

### Does rooftop solar lower my electricity slab?
No. Since the 2023 amendment, net imported units are billed at the slab matching your total consumption from all sources, grid plus solar. Solar reduces the number of units you pay for, not the slab rate.

### How much solar do I need to charge an EV?
Divide monthly EV units by 30 and by realistic daily output per kWp. MNRE gives 4–5.5 units per kWp on a clear day. Driving 1,000 km a month at 150 Wh/km means 150 units, or roughly 1.25 kWp at 4 units/kWp/day before seasonal losses.

### What happens to extra solar units I export in Rajasthan?
For domestic consumers, net surplus in a billing period is bought at the previous year's weighted average utility-scale solar auction tariff plus 25%, credited in the next bill. For non-domestic consumers, net surplus at the end of the billing period lapses.

### Is there a subsidy for extra solar capacity added for an EV?
PM Surya Ghar caps support at ₹78,000 for 3 kWp. Capacity above 3 kWp gets no additional central subsidy, and modules must be domestically manufactured (DCR) for any support.

### Can I install more solar than my sanctioned load?
Not on the AC side. Plant capacity is limited to 100% of sanctioned load, and inverter AC output above the contracted capacity lapses. The 2023 amendment places no restriction on installed DC capacity.

### Is a solar-following EV charger worth it for a Rajasthan home?
For a domestic net-metered home below 10 kW (no ToD), the bill saving from timing alone is small. It matters more for net billing, non-domestic premises, inverter or transformer limits, fleets, and any future time-based tariff.
