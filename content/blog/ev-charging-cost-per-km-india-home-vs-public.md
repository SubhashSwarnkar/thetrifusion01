---
title: "EV Charging Cost per km in India: Home vs Public"
meta_description: "Work out your real EV charging cost per km in India: home slabs, public AC and DC fast-charging price caps, charging losses and petrol comparison."
slug: "ev-charging-cost-per-km-india-home-vs-public"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge"
target_query: "EV charging cost per km in India (home vs public AC vs DC fast charging)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://ev.tatamotors.com/nexon/ev.html"
  - "https://www.atherenergy.com/rizta/specifications"
  - "https://evs38-program.org/images/Proceedings/D%20Charging%20Infrastructure%20and%20grid%20integration/432_Paper%20Electric%20Vehicle%20AC%20Charging%20Efficiency%20at%20Low%20Charging%20Power%20and%20Consequences%20on%20Local%20Charging%20Strategies%20final.pdf"
  - "https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418"
  - "https://timesofindia.indiatimes.com/business/fuel-price/petrol-price/petrol-price-in-jaipur"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# EV Charging Cost per km in India: Home vs Public

**Short answer:** Your EV's cost per km is energy used per km (Wh/km, measured at the wall) multiplied by the price per kWh you actually pay. At Rajasthan's 2026-27 rates, home charging works out to about ₹1 per km for a compact electric SUV, and public DC fast charging can cost up to about three times that. TheTriFusion explains the full calculation below.

*By TheTriFusion team · 6 December 2026*

Most "₹1 per km" claims online skip two things: the energy lost while charging, and the slab your extra units land in on the electricity bill. This guide does the full calculation using primary sources: a state tariff order, the Ministry of Power price caps and manufacturer specifications. We build [EV charging apps and charging management software](https://thetrifusion.in/services/ev-charging-app-development) for Indian operators, and showing the price clearly is one of the first things a driver checks in those apps. That is why we care about getting this number right.

All rupee figures below are worked examples from cited tariffs. Your state, DISCOM, vehicle and driving will change them, and the method stays the same.

## The formula, and the three inputs people get wrong

```
cost per km (₹) = (battery Wh per km ÷ charging efficiency) × price per kWh ÷ 1000
```

1. **Wh per km.** The certified range on a brochure is a lab-cycle figure. Your trip meter's real-world number is the one that counts.
2. **Charging efficiency.** Not every unit your meter records reaches the battery. Some is lost in the on-board charger, the cabling and the battery's thermal management.
3. **Price per kWh.** At home this is your *marginal* slab rate, plus any jump in fixed charges. At a public charger it is energy + service charge + GST (and, where it applies, a land-cost component).

The rest of this article works through each input.

## Input 1: how much energy your EV uses per km

Start with the manufacturer's numbers, then switch to your own.

| Vehicle (example) | Battery (installed) | Certified range | Lab-cycle Wh/km |
|---|---|---|---|
| Tata Nexon.ev 45 | 46.08 kWh | 489 km (MIDC Part 1 + Part 2) | ≈ 94 Wh/km |
| Ather Rizta (2.9 kWh pack) | 2.9 kWh | 123 km (IDC) | ≈ 24 Wh/km |

Sources: [Tata.ev Nexon.ev page](https://ev.tatamotors.com/nexon/ev.html), [Ather Rizta specifications](https://www.atherenergy.com/rizta/specifications). Ather lists both 2.7 kWh and 2.9 kWh against the 123 km IDC figure; this table uses the 2.9 kWh pack.

Two caveats an engineer would add:

- **Installed capacity is not the same as usable capacity.** Manufacturers keep a buffer, so dividing installed kWh by certified range only gives a rough lab baseline.
- **MIDC and IDC are test cycles, not your commute.** Air-conditioning, highway speed, summer heat, load and tyre pressure all raise consumption.

Here is the practical fix. Most Indian EVs show average Wh/km or km/kWh in the cluster or the companion app. Reset it, drive normally for two weeks and use that figure. If your car shows km/kWh, Wh/km = 1000 ÷ km/kWh.

For the worked examples we use two figures for the Nexon.ev: the lab baseline (94 Wh/km) and an **example real-world figure of 350 km per full charge**, which gives 46.08 kWh ÷ 350 km ≈ **132 Wh/km**. The 350 km is an illustrative assumption, not a Tata claim. Use your own number.

## Input 2: charging losses (the part most calculators ignore)

Your home meter measures energy at the wall. With AC charging, the conversion to DC happens inside the car's on-board charger, so those losses are on your side of the meter.

How big are they? A 2025 EDF R&D study presented at EVS38 measured AC charging efficiency on three EV models. At 32 A it ranged from **83.9% to 89.8%** depending on the model. At low current (8 A) one model dropped to **65.0%**, which means 29% more energy drawn for the same charge ([Brincourt et al., EVS38](https://evs38-program.org/images/Proceedings/D%20Charging%20Infrastructure%20and%20grid%20integration/432_Paper%20Electric%20Vehicle%20AC%20Charging%20Efficiency%20at%20Low%20Charging%20Power%20and%20Consequences%20on%20Local%20Charging%20Strategies%20final.pdf)).

We use **88%** in the examples below. It sits inside the range that study measured at normal charging current, but it is our working assumption, not a constant for every vehicle. Two practical points for India:

- **A 15 A wall socket or a low-current portable charger may be less efficient** than a dedicated 7.4 kW wallbox for some vehicles. The car's electronics and cooling run for more hours to deliver the same energy.
- **Load-managed society chargers that throttle current** to share a limited connection can push some cars into that low-efficiency zone. If you run a shared setup, our [housing society EV charger guide](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing) covers the metering side.

With DC fast charging, the AC-to-DC conversion happens inside the station. If the station bills from a meter on its DC output, that conversion loss is the operator's cost. If it bills from the AC input side, it is yours. The session invoice or the operator's tariff page should say which meter the bill is based on.

## Input 3: the price per kWh you actually pay

### At home: marginal slab and fixed-charge jumps (Rajasthan example)

The Rajasthan Electricity Regulatory Commission's FY 2026-27 tariff order (30 March 2026) sets domestic energy charges by slab: ₹4.75 (first 50 units), ₹6.00 (51–150), ₹7.00 (151–500) and ₹7.50 above 500 units per month. Monthly fixed charges also step up by consumption category: ₹150 (up to 150 units), ₹300 (up to 300), ₹500 (up to 500) and ₹800 (above 500) per connection ([RERC tariff order, Annexure schedule](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)).

An EV adds units at the *top* of your bill, so what matters is your marginal rate, not your average. Most homes that already run an AC or geyser are past 150 units, so EV units usually cost **₹7.00**, or **₹7.50** above 500 units.

The fixed-charge step is where it gets less obvious. Here are two worked examples, using energy and fixed charges only:

**Example A: household at 280 units/month adds 150 EV units (to 430).**

| Item | Calculation | ₹ |
|---|---|---|
| Extra energy | 150 units × ₹7.00 | 1,050 |
| Fixed charge step | ₹500 − ₹300 (category 2 → 3) | 200 |
| **Effective EV rate** | 1,250 ÷ 150 | **≈ ₹8.33/unit** |

**Example B: household at 420 units/month adds 150 EV units (to 570).**

| Item | Calculation | ₹ |
|---|---|---|
| Units 421–500 | 80 × ₹7.00 | 560 |
| Units 501–570 | 70 × ₹7.50 | 525 |
| Fixed charge step | ₹800 − ₹500 (category 3 → 4) | 300 |
| **Effective EV rate** | 1,385 ÷ 150 | **≈ ₹9.23/unit** |

Electricity duty, fuel surcharge, urban cess and other line items on a Rajasthan bill are left out here. Add them from your own bill. We have read the categories as the schedule labels them (by monthly consumption). Confirm how your DISCOM applies them on a real bill before you rely on the step.

### At a public charger: what the price can legally include

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure 2024* say the fee at a public charging station has four parts: electricity tariff (pass-through), a service charge, land cost (pass-through) and GST (clause 8). They also set service-charge ceilings, excluding GST and land cost, valid until 31 March 2028 ([MoP guidelines, clause 10](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)):

| Charger type | Solar hours (9 AM–4 PM) | Non-solar hours (4 PM–9 AM) |
|---|---|---|
| AC (slow) | ₹3.00 per unit | ₹4.00 per unit |
| DC (fast) | ₹11.00 per unit | ₹13.00 per unit |

The same guidelines require stations to display the per-unit rate and the service charge prominently (clause 10(3)).

For the energy component in Rajasthan, the FY 2026-27 order sets public charging stations (LT-8) at **₹6.00 per unit with nil fixed charge** ([RERC order](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)). On GST, the Karnataka Authority for Advance Ruling held in 2023 that EV battery charging is a single service taxed at **18%** ([LiveLaw report on KAR ADRG 24/2023](https://www.livelaw.in/tax-cases/gst-charging-battery-electrical-vehicle-aar-233418)). An advance ruling binds only its applicant, so treat 18% as the working figure and confirm the current position with a CA.

That gives the **maximum** price a Rajasthan public station could charge before any land-cost component:

| Session type | Energy + service cap | With 18% GST |
|---|---|---|
| AC, solar hours | ₹6.00 + ₹3.00 | ₹10.62/kWh |
| AC, non-solar hours | ₹6.00 + ₹4.00 | ₹11.80/kWh |
| DC, solar hours | ₹6.00 + ₹11.00 | ₹20.06/kWh |
| DC, non-solar hours | ₹6.00 + ₹13.00 | ₹22.42/kWh |

These are ceilings, not market prices. Operators can and do charge less, and the rate shown in the app before you start is the one that counts. For the approvals and tariff side from the operator's view, see our guide on [starting an EV charging station business in India](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals).

## Putting it together: cost per km, side by side

The Nexon.ev example at **132 Wh/km** (battery side). For home and public AC we divide by 0.88 for charging losses, which gives ≈ 150 Wh/km at the meter. For DC we assume the station bills from its DC output, so 132 Wh/km applies.

| Where you charge | ₹ per kWh used | Wh/km billed | **₹ per km** |
|---|---|---|---|
| Home, ₹7.00 marginal slab | 7.00 | 150 | **≈ 1.05** |
| Home, above 500 units (₹7.50) | 7.50 | 150 | **≈ 1.12** |
| Home, Example A effective rate | 8.33 | 150 | **≈ 1.25** |
| Public AC at cap, solar hours | 10.62 | 150 | **≈ 1.59** |
| Public AC at cap, non-solar hours | 11.80 | 150 | **≈ 1.77** |
| Public DC at cap, solar hours | 20.06 | 132 | **≈ 2.64** |
| Public DC at cap, non-solar hours | 22.42 | 132 | **≈ 2.95** |

At the lab baseline (94 Wh/km → ≈ 107 Wh/km at the meter), home charging at ₹7.00 comes to about **₹0.75/km**. That gap is why two Nexon.ev owners can honestly quote different numbers.

**Two-wheeler check.** For the Ather Rizta's 2.9 kWh pack, the lab baseline is ≈ 24 Wh/km. Assuming the same 88% efficiency (a two-wheeler's portable charger may differ), that is ≈ 27 Wh/km at the meter, or **about ₹0.19/km** at ₹7.00. If your real-world range is 90 km (an example figure), it rises to ≈ ₹0.26/km.

**Against petrol.** Petrol in Jaipur was ₹113.19 per litre on 6 December 2026 ([Times of India fuel tracker](https://timesofindia.indiatimes.com/business/fuel-price/petrol-price/petrol-price-in-jaipur); other trackers showed slightly different city rates). Fuel cost per km is simply price ÷ mileage:

| Petrol car real-world mileage | ₹ per km |
|---|---|
| 12 km/l | ≈ 9.43 |
| 15 km/l | ≈ 7.55 |
| 18 km/l | ≈ 6.29 |

Even the most expensive case in our EV table (DC fast charging at the non-solar ceiling) costs well under half the per-km energy cost of a 15 km/l petrol car at that price. This compares energy cost only. Purchase price, insurance and battery or tyre wear are outside this calculation.

## Checklist: calculate your own number in 10 minutes

- [ ] Read your real Wh/km (or km/kWh) from the car or app after two weeks of normal driving
- [ ] Find last month's units on your electricity bill, then add your expected EV units (km per month × Wh/km at the meter ÷ 1000)
- [ ] Look up the slab rate for the units you are adding, and check whether you cross a fixed-charge category
- [ ] Add duty and surcharges from your own bill
- [ ] Divide battery-side Wh/km by your charging efficiency (use 0.85–0.90 if you have no better data; lower for very low-current charging)
- [ ] For public charging, use the app's displayed ₹/kWh including GST, and note the time band (solar vs non-solar)
- [ ] Check whether the DC session is billed from a DC-output or AC-input meter
- [ ] Re-run the numbers when your DISCOM's tariff order changes, usually each financial year

## Four habits that actually lower cost per km

1. **Charge at home where you can, at normal current.** It is the cheapest kWh you will buy, and normal current avoids the low-current efficiency penalty some cars show.
2. **Use public AC in solar hours.** Under the MoP caps, the service-charge ceiling is ₹1 lower per unit for AC and ₹2 lower for DC between 9 AM and 4 PM.
3. **Keep DC fast charging for trips.** Besides the higher price, DC sessions slow down sharply near full. We explain why in [EV charging time in India: kW, kWh and the 80% slowdown](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve).
4. **Watch your slab, not just your EV.** If an EV pushes the house into a higher fixed-charge category, spreading other heavy loads or checking with your DISCOM about a separate EV connection may change the maths.

## What this means if you run a charging network or build an app

From the operator's side, cost per km is a trust problem. Drivers compare your ₹/kWh with their home slab, and they leave when the final bill doesn't match the estimate shown before charging. A charging app and CMS that hold up under that scrutiny usually:

- show energy, service charge, land cost (if any) and GST as separate lines, before the session starts and on the invoice
- switch tariffs automatically between solar and non-solar hours, with the right band per charger type
- say which meter the bill is based on, and send that meter value from the charger to the CMS
- let drivers save a vehicle profile, so the app can turn ₹/kWh into an estimated ₹/km and ₹ per session
- record per-session energy cleanly for GST invoicing and reporting

TheTriFusion built the product stack for [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform), our client's EV charging platform live at plugone.in: an interactive charger map, live charger status, session management across networks, iOS, Android and web clients, an operator CMS, OCPP for chargers and OCPI roaming via the ChargeIndia hub. For the payment layer specifically, see [EV charging payments in India: UPI, RFID and Plug & Charge](https://thetrifusion.in/blog/ev-charging-payments-india-upi-rfid-plug-and-charge).

If you are planning a charging app or CMS that shows pricing this transparently, WhatsApp or call us on **+91 63781 33780**, or request a quote on the [EV charging app development page](https://thetrifusion.in/services/ev-charging-app-development).

## FAQ

### What is the EV charging cost per km in India?
It depends on your vehicle's real Wh/km and the price per kWh. With Rajasthan's FY 2026-27 domestic slab of ₹7.00, an electric compact SUV using about 132 Wh/km (battery side) costs roughly ₹1.05/km at home including charging losses. Public DC charging at the MoP service-charge ceiling can reach about ₹2.6–3.0/km.

### Is home EV charging always cheaper than public charging?
Usually, yes. In Rajasthan, the domestic marginal rate (₹7.00–7.50) is below the maximum public AC price (₹10.62–11.80/kWh including GST). The exception is a home that crosses a fixed-charge category because of the EV, where the effective rate can rise to roughly ₹8–9 per unit.

### What is the maximum service charge at a public EV charger in India?
Under the Ministry of Power's 2024 guidelines, the ceiling (excluding GST and land cost) is ₹3/₹4 per unit for AC and ₹11/₹13 per unit for DC, in solar/non-solar hours, until 31 March 2028. The ceilings are subject to annual review.

### Is GST charged on EV charging?
Yes. A 2023 Karnataka advance ruling treated EV battery charging as a single service at 18% GST. Advance rulings bind only the applicant, so operators should confirm the current position with their tax advisor.

### Why is my real cost higher than the "₹1 per km" I read online?
Common reasons: real-world consumption is higher than the certified range suggests, roughly 10–16% of the energy is lost during AC charging (per the EVS38 measurements at normal current), extra units fall in a higher slab, and duty or surcharges on your bill were left out.

### Does slow charging from a 15 A socket cost more per km?
It can for some vehicles. EDF's EVS38 study found that efficiency at 8 A dropped sharply for one model (to 65%), while another stayed near 88%. If your car shows high consumption on low-current charging, a proper wallbox at normal current may lower your bills.

### How do I find the electricity tariff for EV charging in my state?
Check the latest tariff order from your State Electricity Regulatory Commission. Look for the EV charging station category (in Rajasthan, LT-8/HT-6) and the domestic slabs if you charge at home.
