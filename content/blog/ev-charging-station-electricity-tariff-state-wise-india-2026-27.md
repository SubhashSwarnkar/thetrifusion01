---
title: "EV Charging Station Electricity Tariff by State (2026-27)"
meta_description: "FY 2026-27 EV charging station power tariffs from six state orders, how they depart from MoP rules, and how to set a compliant price in your CMS."
slug: "ev-charging-station-electricity-tariff-state-wise-india-2026-27"
date: 2026-12-08
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
target_query: "EV charging station electricity tariff state wise India 2026-27 (DISCOM EV tariff per unit, ToD windows, kVAh billing, and how CPOs set the charging price)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf"
  - "https://www.uperc.org/App_File/UPPCLTariffOrder-pdf72202630151PM.pdf"
  - "https://jserc.org/pdf/tariff_order/JBVNL-2026.pdf"
  - "https://berc.co.in/images/pdf/tariff-order/2026-27/Tariff_Chart_FY_2026-27.pdf"
  - "https://kpdcl.jk.gov.in/uploads/content_manager/Schedule_9_-_Electric_Vehicle_%28EV%29_Charging_Station.pdf"
  - "https://jpdcl.jk.gov.in/downloads/tariff/JPDCL_KPDCL_Tariff_Order_2026_27.pdf"
  - "https://openchargealliance.org/protocols/open-charge-point-protocol/"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://indianexpress.com/article/cities/pune/merc-approves-tariff-cuts-electricity-rates-to-fall-annually-till-2030-10605196/"
---

# EV Charging Station Electricity Tariff by State (FY 2026-27): What the Orders Say and How to Price Against Them

**Short answer:** In FY 2026-27, the LT electricity rate for public EV charging stations in the six state orders we checked runs from ₹6.00 per unit (Rajasthan) to ₹9.26 per kVAh (Maharashtra, MSEDCL). Billing units, time-of-day windows and adherence to the Ministry of Power formula also differ. TheTriFusion explains how to turn these into a correct charging price.

A per-unit table on its own is not enough to set a price. When we design tariff engines for charge point operators (CPOs) as part of our [EV charging app and CMS development work](https://thetrifusion.in/services/ev-charging-app-development), three questions decide whether the price is right. Is the DISCOM billing in kWh or kVAh? Which clock does its time-of-day discount follow? And does that clock line up with the clock the central service-charge cap uses? This guide answers those questions from each state's own tariff order.

*Scope and method: every rate below was read from the regulator's or DISCOM's own published order or schedule, opened on 8 December 2026. Rates exclude electricity duty, fuel or power-purchase adjustments, and any other levies printed on your bill. Your DISCOM bill and the latest order have the final word.*

## The central rule every state starts from

The Ministry of Power's *Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024* (17 September 2024) set the design that state commissions are expected to follow ([MoP guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

- **Clause 9(1):** the tariff for supply to EV charging stations "shall be single part and shall not exceed 'Average Cost of Supply' till 31st March 2028."
- **Clause 9(2):** the DISCOM "will charge 0.7 times the Average Cost of Supply (ACoS) during solar hours (9:00 AM to 4:00 PM) and 1.3 times ACoS during non-solar hours."
- **Clause 9(3):** each station must have separate metering so the EV tariff can be applied.
- **Clause 8:** the driver's fee is the electricity tariff (pass-through) plus a service charge, plus land cost (pass-through), plus GST.
- **Clause 10(1):** service-charge ceilings, excluding GST and land cost, are ₹3.00 (solar) and ₹4.00 (non-solar) per unit for AC, and ₹11.00 and ₹13.00 for DC. Solar hours are defined as 9:00 AM to 4:00 PM. These limits apply until 31 March 2028 and are "subject to annual review".
- **Clause 10(3):** stations must "prominently display" the charging rate per unit and the applicable service charge.

These are guidelines. The rate a station actually pays is fixed by the state commission's tariff order, and as the next section shows, the orders depart from clause 9 in different ways.

## State-by-state: FY 2026-27 EV charging station tariffs

| State (DISCOM / order) | Public EV station rate, FY 2026-27 | Fixed / demand charge | Billing unit | Time-of-day treatment in the order |
|---|---|---|---|---|
| **Rajasthan** (JVVNL, AVVNL, JdVVNL; RERC order 30.03.2026) | ₹6.00 per unit, LT-8 and HT-6 | Nil (removed this year) | Unit | General ToD table for loads above 10 kW: +5% 06:00–08:00, −10% 12:00–16:00, +10% 18:00–22:00 |
| **Maharashtra** (MSEDCL; MERC Case 75 of 2025, 25.03.2026) | LT VIII: ₹7.73 energy + ₹1.52 wheeling = ₹9.26 per kVAh. HT IX: ₹8.92 energy + ₹0.81 wheeling = ₹9.73 per kVAh (EHV supply: ₹8.92, no wheeling charge) | Nil | kVAh, for all LT VIII loads | Order's ToD table: solar 09:00–17:00 rebate, 17:00–24:00 +20%, for "eligible consumer categories" |
| **Uttar Pradesh** (state DISCOMs; UPERC order 02.07.2026) | LMV-11(3) public stations, BaaS and state transport: LT ₹7.70/kWh, HT ₹7.30/kWh | Nil | kWh | −20% on energy charge 09:00–16:00; 0% at other hours |
| **Jharkhand** (JBVNL; JSERC order 25.03.2026) | Public charging station: ₹7.00/kWh 09:00–16:00, ₹8.70/kWh at other hours | Nil | kWh | Built into the two rates |
| **Bihar** (NBPDCL, SBPDCL; BERC tariff chart FY 2026-27) | LT EV stations ₹8.72/unit; HT EV stations ₹7.85/kVAh | None listed for EV rows | Unit (LT), kVAh (HT) | Not shown on the EV rows of the chart (rates are "without Govt subsidy") |
| **Jammu & Kashmir** (JPDCL, KPDCL; JERC order 20.08.2026, schedule 9) | LT ₹7.00/kVAh; 11 kV 10 paise lower, 33 kV and above 20 paise lower; applies to consumption from 1 September 2026 | Nil | kVAh | Chapter 11 ToD for loads above 10 kW: −20% 09:00–17:00; peak 06:00–09:00 and 17:00–22:00 carry a surcharge (10% for categories other than industrial and commercial) |

Sources: [RERC order, tariff schedule pp. 337–338 and §5.1.25–5.1.30](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf); [MERC order, FY 2026-27 LT and HT summaries and Table 8](https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf); [UPERC order, §8.4, pp. 364–367, and rate schedule LMV-11, pp. 439–440](https://www.uperc.org/App_File/UPPCLTariffOrder-pdf72202630151PM.pdf); [JSERC order, p. 345](https://jserc.org/pdf/tariff_order/JBVNL-2026.pdf); [BERC tariff chart](https://berc.co.in/images/pdf/tariff-order/2026-27/Tariff_Chart_FY_2026-27.pdf); [JERC schedule 9, Table 10-9](https://kpdcl.jk.gov.in/uploads/content_manager/Schedule_9_-_Electric_Vehicle_%28EV%29_Charging_Station.pdf); [JERC order No. 06 of 2026, §11.24 and para 32](https://jpdcl.jk.gov.in/downloads/tariff/JPDCL_KPDCL_Tariff_Order_2026_27.pdf).

**Why only six states?** We list only states where we could open a current FY 2026-27 order or schedule today and read the EV row ourselves. Some widely shared tables online still use older schedules for other states. If your state is missing, the method in the rest of this guide still applies to your own order.

## What the table hides: four ways the orders differ from clause 9

### 1. The 0.7× / 1.3× ACoS split is rarely applied as written

Rajasthan's order states the gap openly. The DISCOMs told RERC that their projected ACoS for FY 2026-27 is ₹8.08/unit, and that the 0.7× / 1.3× formula "would result in a significantly higher tariff compared to the existing structure". RERC accepted a flat single-part ₹6.00 "for now" and directed the DISCOMs "to eventually move towards the tariff design as per MoP Guidelines in future years" ([RERC §5.1.29–5.1.30](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)).

As a simple check of the arithmetic, using the DISCOMs' own ₹8.08 projection: 0.7 × 8.08 = ₹5.66 in solar hours and 1.3 × 8.08 = ₹10.50 in non-solar hours. The flat ₹6.00 is cheaper for any station that sells mostly in the evening. It also tells you the structure may change in a later order. For what else applies to Rajasthan stations, see our [Rajasthan EV policy guide for charging stations](https://thetrifusion.in/blog/rajasthan-ev-policy-charging-station-incentives-2026).

Jharkhand did adopt a solar/non-solar split, but its order cites the April 2023 version of the MoP guidelines, which used 0.8× and 1.2× ACoS, not the 0.7× and 1.3× in the 2024 guidelines ([JSERC p. 345](https://jserc.org/pdf/tariff_order/JBVNL-2026.pdf)). The table there also labels 09:00–16:00 as "Peak Hours (during solar hours)", even though it is the cheaper band. **Configure your system from the clock times, not from the labels.**

UP took a third route. The commission had abolished ToD for LMV-11 in its 10 October 2024 order because no consumption data existed for the category. This year it introduced only a solar-hour discount of 20% from 09:00 to 16:00, with no evening surcharge. The order also says the commission expects operators to pass this benefit on to drivers and to "promptly and prominently publicize" the lower daytime rates ([UPERC §8.4.5–8.4.8](https://www.uperc.org/App_File/UPPCLTariffOrder-pdf72202630151PM.pdf)).

### 2. "Per unit" may mean kVAh, not kWh

Maharashtra bills LT VIII EV stations in kVAh "for all loads", while other LT categories switch to kVAh only at 20 kW and above ([MERC LT summary note](https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf)). J&K's EV energy charge is also quoted in ₹/kVAh, as is Bihar's HT EV row.

Your charger's meter and your app count kWh delivered. A kVAh bill counts apparent energy, which is higher than real energy whenever the power factor is below 1. An **illustrative** example with an assumed average power factor of 0.98: 1,000 kWh drawn becomes about 1,020 kVAh. At MSEDCL's ₹9.26/kVAh that is roughly ₹9,449, not ₹9,260. The exact uplift depends on your site's real power factor over the billing period, so take it from your bills, not from this example. A tariff engine that treats a kVAh rate as a kWh rate will under-recover the "pass-through" electricity cost at every session.

### 3. Headline numbers in the news are often averages

Press coverage of the MERC order reported a tariff of ₹9.50 per unit for LT and HT EV stations ([Indian Express, 27 March 2026](https://indianexpress.com/article/cities/pune/merc-approves-tariff-cuts-electricity-rates-to-fall-annually-till-2030-10605196/)). In the order, ₹9.50 is the category's **Average Billing Rate** for FY 2026-27 (Table 11, both LT VIII and HT IX). The schedule rates you are billed on are the ₹9.26 and ₹9.73 per kVAh shown above ([MERC Table 11](https://www.mahadiscom.in/wp-content/uploads/2026/07/Tariff-Order_Case-No.-75-of-2025-dated-25th-March-2026.pdf)). Build from the schedule, not the headline.

### 4. Category boundaries decide which row you are on

The same site can fall under different rows depending on who holds the connection and who uses it:

- **UP** separates common-use charging in multistoried buildings (LT ₹6.20/kWh, HT ₹5.90/kWh) from public stations (LT ₹7.70, HT ₹7.30). It also says ordinary consumers "shall use their existing electricity connection to charge their EVs". In the same order it added battery charging and swapping stations to LMV-11 ([UPERC rate schedule LMV-11](https://www.uperc.org/App_File/UPPCLTariffOrder-pdf72202630151PM.pdf)).
- **J&K** applies the EV schedule to stations "including battery swapping stations". Someone charging their own vehicle at their own premises pays "the tariff applicable … as per the category of such premises" ([JERC schedule 9](https://kpdcl.jk.gov.in/uploads/content_manager/Schedule_9_-_Electric_Vehicle_%28EV%29_Charging_Station.pdf)).

For the connection and approval side, see our guide to [starting an EV charging station business in India](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals).

## The two-clock problem

A CPO's price follows two clocks at once:

```
Clock A: MoP service-charge cap (all states)
  09:00 ──────────── 16:00            → solar cap: AC ₹3 / DC ₹11
  16:00 ──────────── 09:00 next day   → non-solar cap: AC ₹4 / DC ₹13

Clock B: DISCOM energy rate (from each order)
  UP LMV-11(3)   09:00–16:00  −20%       | all other hours  base rate
  Jharkhand      09:00–16:00  ₹7.00/kWh  | all other hours  ₹8.70/kWh
  Maharashtra    09:00–17:00  rebate     | 17:00–24:00 +20%   (if your category is eligible)
  Rajasthan      12:00–16:00  −10%       | 06:00–08:00 +5%, 18:00–22:00 +10%   (loads above 10 kW)
  J&K            09:00–17:00  −20%       | 06:00–09:00 and 17:00–22:00 surcharge   (loads above 10 kW)

Session price per interval = Clock B energy rate + Clock A service charge (+ land) + GST
```

Where the two clocks don't match, a price schedule built on a single "solar/non-solar" flag goes wrong:

- **Maharashtra, 16:00–17:00:** the DISCOM's solar window (if it applies to your connection) runs until 17:00, but the MoP service-charge cap moves to the higher non-solar ceiling at 16:00. For that hour, your cost is in the cheap band while your allowed service charge is in the expensive band.
- **Rajasthan, 09:00–12:00:** this counts as solar hours for the service-charge cap, so DC is limited to ₹11. But the DISCOM's 10% rebate starts only at 12:00, and 06:00–08:00 and 18:00–22:00 carry surcharges if ToD applies to your LT-8 or HT-6 connection. One "night rate" cannot reflect all of that.
- **J&K, 16:00–17:00:** the same gap as Maharashtra. The chapter 11 solar rebate runs to 17:00 and the evening peak surcharge starts at 17:00, while the MoP cap changes at 16:00. The order applies ToD "subject to availability of compatible metering and billing infrastructure", so confirm on your bill whether your EV connection is billed with it.
- **UP and Jharkhand:** both windows are 09:00–16:00, so the clocks line up.

**Engineering rule:** store DISCOM time bands and the service-charge bands as separate, dated rule sets, each keyed to the connection's tariff category. Compute each session's price minute by minute (or per meter interval), so a session that crosses a boundary is split correctly.

## Worked example: the ceiling price for a DC session in UP

This example uses only figures from the UPERC order and MoP clause 10. It is a **ceiling**, not a recommended price. It ignores land cost and the conversion losses between the DISCOM meter and the vehicle.

| Component (per kWh) | 10:00 (solar) | 19:00 (non-solar) | Source |
|---|---|---|---|
| DISCOM energy, LT public station | 7.70 × 0.80 = ₹6.16 | ₹7.70 | UPERC LMV-11(3) and ToD table |
| Service-charge ceiling, DC | ₹11.00 | ₹13.00 | MoP cl. 10(1) |
| Subtotal before GST | ₹17.16 | ₹20.70 | — |
| GST at 18% | ₹3.09 | ₹3.73 | see our [GST on EV charging guide](https://thetrifusion.in/blog/gst-on-ev-charging-india-18-percent-cpo-invoicing) |
| **Ceiling price shown to driver** | **₹20.25** | **₹24.43** | — |

Two practical notes:

1. **Losses.** The DISCOM bills energy at its meter. A DC charger delivers less than that to the car because of conversion losses. How you treat that gap depends on how your meters are placed and certified. Our guide to [EV charger energy meters and billing accuracy](https://thetrifusion.in/blog/ev-charger-energy-meter-billing-accuracy-legal-metrology-india) covers what you can bill on.
2. **Sessions that cross 16:00.** A 45-minute session from 15:40 to 16:25 has 20 minutes in the solar band and 25 in the non-solar band. If the engine prices the whole session at its start time, the price is wrong.

## How to put a state tariff into your CMS: a checklist

- [ ] **Tariff category per connection**: e.g. RERC LT-8 vs HT-6, MSEDCL LT VIII vs HT IX, UP LMV-11(2) vs LMV-11(3). Store it against the meter, not the site, because one site can have two connections.
- [ ] **Billing unit**: kWh or kVAh. For kVAh, record the monthly average power factor from the bill and apply it when reconciling energy costs.
- [ ] **DISCOM time bands** as a separate rule set with start and end times, and with percentage or absolute adjustments (UP −20%; Rajasthan +5% / −10% / +10%; Jharkhand two absolute rates).
- [ ] **Seasonal variation** where the order has it (MSEDCL's solar-hour rebate for eligible categories is 15% April–September and 25% October–March in FY 2025-26 and FY 2026-27, rising to 20% and 30% thereafter per the note to Table 8).
- [ ] **Service-charge ceilings** from MoP clause 10(1), stored separately with their 09:00–16:00 window and an "until 31 March 2028, subject to annual review" end date.
- [ ] **Validity dates** on every rule, effective from the date the order applies. Late orders can mean a mid-year switch: UP's order of 2 July 2026 takes effect seven days after the DISCOMs publish the tariff, and J&K's order of 20 August 2026 applies to consumption from 1 September 2026.
- [ ] **Interval pricing** so sessions that cross band boundaries are split.
- [ ] **Display before start** of the rate per unit and the service charge, as clause 10(3) requires, in the app and on the charger screen where it has one.
- [ ] **Invoice lines** separating energy, service charge, land cost and GST, matching clause 8.
- [ ] **Monthly reconciliation**: energy billed by the DISCOM vs energy sold, per connection, to catch kVAh uplift, losses and meter drift.
- [ ] **Load shifting**: if your state rewards solar hours, use smart-charging profiles to push fleet and depot charging into them. See our guide to [OCPP load management and smart charging](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india).

### Where the price lives in OCPP

The OCPP 1.6 specification defines no tariff or pricing message (the word "tariff" does not appear in it), so in a 1.6 network the price is calculated in the CMS and shown in the app. The Open Charge Alliance lists "Local Cost Calculation" and transactions "with fixed costs, energy or time" among the additions in OCPP 2.1 ([OCA](https://openchargealliance.org/protocols/open-charge-point-protocol/); [OCPP 1.6 specification](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). That helps chargers that must show a running cost while offline. Even so, the tariff rules still have to be maintained centrally and pushed out when a new order arrives.

## How TheTriFusion helps

We design and build OCPP charging management systems and white-label driver apps for Indian CPOs and fleets, including tariff engines that handle per-connection categories, kVAh reconciliation, DISCOM and MoP time bands, and GST-ready invoices. Our EV charging software page lists PlugOne as a live client on OCPP and OCPI. If you are adding a new state or a new order has just changed your rates, we can review your current pricing logic against that order.

## FAQ

### What is the electricity tariff for an EV charging station in Rajasthan for 2026-27?
₹6.00 per unit for public charging stations on LT-8 and HT-6, with the fixed charge removed in RERC's order of 30 March 2026. The schedule's general ToD rebate and surcharges apply to consumers above 10 kW (except agriculture and public street lighting), so check your bill to see whether your connection is billed with them.

### Is the EV charging tariff the same as the price a driver pays?
No. Under clause 8 of the MoP guidelines, the driver pays the electricity tariff (pass-through) plus a capped service charge, plus land cost where applicable, plus GST. In the UP DC example above, a ₹6.16 energy cost becomes a ceiling of ₹20.25 at the charger.

### Have all states adopted the 0.7× / 1.3× ACoS tariff from the 2024 guidelines?
Not in the orders we checked. Rajasthan kept a flat ₹6.00 and said it will move toward the MoP design in future years. Jharkhand uses two time-based rates but cites the 2023 version (0.8× / 1.2×). UP applies a 20% solar-hour discount on a flat rate, and J&K applies its general ToD rules (a 20% rebate from 09:00 to 17:00) to a flat ₹7.00/kVAh.

### Why is my Maharashtra EV station bill higher than ₹9.26 × the kWh my chargers sold?
Three common reasons: MSEDCL bills LT VIII in kVAh, which runs above kWh when the power factor is below 1; your chargers deliver less energy than the DISCOM meter records because of conversion losses; and duty, fuel adjustment and other levies are added on top of the schedule rate.

### Can a housing society or office use the EV tariff?
That depends on the state's category rules. UP has a separate multistoried-building row at ₹6.20/kWh (LT) and ₹5.90/kWh (HT) for a separate common-use connection. J&K applies the premises' own category when an owner charges their own vehicle there. Confirm the category with your DISCOM before you apply.

### How often do EV charging tariffs change?
State commissions usually issue tariff orders every financial year, and some issue multi-year orders (MERC's covers FY 2025-26 to FY 2029-30, with different rates each year). The MoP service-charge ceilings are reviewed annually. Your CMS should treat every rate as a dated rule, not a constant.

### Do battery swapping stations get the EV tariff?
In UP, yes: the 2 July 2026 order added battery charging and swapping stations to LMV-11. J&K's schedule also covers battery swapping stations. Check other states' orders individually.

## Need your pricing checked against your state's order?

If you run chargers in more than one state, or a new tariff order has just come out, we can review how your CMS prices sessions against the order and show you where the gaps are. WhatsApp or call **+91 63781 33780**, or [request a quote on our EV charging software page](https://thetrifusion.in/services/ev-charging-app-development).
