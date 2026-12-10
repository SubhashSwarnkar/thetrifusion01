---
title: "BESS for EV Charging Stations in India: Sizing & Payback"
meta_description: "How to size a BESS for a grid-capped Indian DC charging site, why ToD arbitrage rarely pays, and how the EMS and CSMS split control."
slug: "bess-ev-charging-station-india-sizing-control"
date: 2026-12-10
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "BESS for EV charging station India (battery energy storage with DC fast chargers: sizing on a sanctioned-load cap, tariff payback, EMS and CSMS control)"
sources:
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf"
  - "https://driveelectric.gov/files/battery-buffered-case-study.pdf"
  - "https://driveelectric.gov/files/battery-buffered-help-sheet.pdf"
  - "https://atb.nlr.gov/electricity/2025/2023/commercial_battery_storage"
  - "https://www.exicom.com/insights/blogs/bess-for-ev-charging"
  - "https://www.jem.energy/JEM_BESS_Charging_Station.pdf"
  - "https://inverted.in/bess-casestudy"
  - "https://ingroenergy.com/projects/sanvaru-jio-bp-ev-charging"
  - "https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
---

# BESS for EV Charging Stations in India: Sizing, Tariff Payback and Who Controls What

**Short answer:** A battery energy storage system (BESS) lets an Indian DC charging site deliver more power than its sanctioned load allows. Size it on the energy above the grid limit on your busiest day, not on charger kW. Tariff arbitrage alone rarely pays for it. TheTriFusion explains the sizing maths and the EMS–CSMS software split.

*By TheTriFusion team · 10 December 2026*

We build [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development), and storage changes what that software has to do. Operators usually ask about storage after the DISCOM has given its answer: the connection you have is the connection you get, at least for now. The questions that follow are engineering ones. How many kWh do you need? What does the battery do to your electricity bill? Which piece of software stops the site going over its limit when the battery is half empty at 7 pm? This guide works through one Rajasthan-style site from start to finish using public rules and published sizing methods.

## First, is storage the right tool at all?

A BESS adds power (kW) to a site, but only for a limited time, because its energy (kWh) is finite. The grid gives the opposite: limited power that never runs out. The US Joint Office's technical help sheet, prepared with NREL, puts it in exactly those terms and lists three use cases: avoiding grid upgrades, cutting operating cost through peak shaving, and resilience during outages ([DriveElectric help sheet](https://driveelectric.gov/files/battery-buffered-help-sheet.pdf)). In India, these three carry very different weight:

```
Is your DC site limited by the grid connection?
│
├── No ──► Storage is mostly an arbitrage / backup play.
│          Check your tariff order first (see "The tariff test" below).
│          On a flat EV tariff it rarely pays.
│
└── Yes ─► Can the DISCOM upgrade quickly and cheaply?
           │
           ├── Yes ──► Compare the upgrade first.
           │          It often costs less than a battery.
           │
           └── No (HT conversion, new transformer, substation work)
                 │
                 ▼
              Is your average daily demand below the grid limit?
              ├── No ──► A battery cannot fix this. You need more grid,
              │          on-site generation, or a second site.
              └── Yes ─► BESS is a real option. Size it on energy.
```

The "average below the limit" test matters more than it looks. NREL's case study sets two conditions for a battery-buffered site to meet charging demand on the design day and recharge itself: the available grid power must be at least the average design-day charging demand, and the battery must have enough storage for the periods when charging demand exceeds the power available from the grid ([NREL case study](https://driveelectric.gov/files/battery-buffered-case-study.pdf)). If the first condition fails, the battery never fully recharges and the site slowly runs out of stored energy.

### Why Indian sites hit the limit

The Ministry of Power's *Guidelines for Installation and Operation of EV Charging Infrastructure-2024* require DISCOMs to provide a **Low Tension (LT) connection up to 150 kW** for a charging station that applies for a separate LT connection. They also set connection timelines from 3 days in metropolitan areas to 15 days in rural areas, with a separate **90 days where mains extension or a new substation is needed** ([MoP guidelines, clause 5](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

So 150 kW on LT is the easy path. Two 120 kW DC chargers already add up to 240 kW. Going above the LT ceiling usually means HT supply, transformer work or both, and that is the gap Indian BESS vendors describe. JEM Energy writes about a fleet site on a 110 kW LT connection that wanted a 240 kW charger without "HT connectivity" ([JEM Energy](https://www.jem.energy/JEM_BESS_Charging_Station.pdf)). Inverted describes two 120 kW DC chargers on a 112 kVA sanctioned load ([Inverted case study](https://inverted.in/bess-casestudy)). These are vendor-published claims, not audited data, but the constraint is the common one.

## Sizing: work in kWh above the line

Charger kW tells you the BESS **power** rating. The **energy** rating comes from a load profile. NREL uses two checks. The *First Hour* test asks whether every port can deliver its target energy in the first hour starting from a full battery. The *Design Day* test uses the heaviest day you plan to serve without running empty, for example the 99th-percentile day ([NREL case study](https://driveelectric.gov/files/battery-buffered-case-study.pdf)). NREL's First Hour figure is 150 kWh per port, which is set for US corridor vehicles. For Indian cars, derive the figure from your own session data rather than copying it.

### Worked example: 2 × 120 kW DC on a 150 kW LT connection

Every input below is **illustrative**: an assumed hourly profile for a busy urban DC site, not measured data. Replace each one with your CMS session history.

| Inputs | Value | Where it comes from |
|---|---|---|
| Grid limit | 150 kW | MoP LT ceiling (charger losses ignored for clarity) |
| Charger nameplate | 2 × 120 kW = 240 kW | Site design |
| BESS discharge power | 100 kW | Must cover 240 − 150 = 90 kW, plus margin |
| Round-trip efficiency | 85% | NREL/NLR ATB representative value ([ATB 2025](https://atb.nlr.gov/electricity/2025/2023/commercial_battery_storage)) |
| Design-day profile (avg site kW) | 00–06: 10 · 06–08: 40 · 08–10: 80 · 10–12: 100 · 12–16: 120 · 16–18: 160 · 18–21: 220 · 21–22: 160 · 22–24: 60 | Assumption |

**Design Day check.** The profile adds up to 2,240 kWh, so average demand is 2,240 ÷ 24 ≈ 93 kW. That is below the 150 kW grid limit, so the battery can recover every day. This test passes.

**Energy above the line.** Demand is above 150 kW only from 16:00 to 22:00:

```
16–18  (160−150) × 2 h =  20 kWh
18–21  (220−150) × 3 h = 210 kWh
21–22  (160−150) × 1 h =  10 kWh
                         -------
                         240 kWh from the battery
```

**Recovery.** To put back 240 kWh at 85% round-trip efficiency, the battery has to draw about 282 kWh from the grid. After 22:00 the site has 90 kW of headroom, and from midnight to 06:00 the 100 kW battery inverter is the limit, not the grid. That is more than enough. An hour-by-hour simulation of this profile, using a battery with 240 kWh usable and starting the day full, shows the battery at 0 kWh at 22:00 after supplying the 240 kWh above the line, and full again by about 01:00 the next morning.

**Nameplate.** You need at least 240 kWh *usable*. Batteries are not operated from 100% to 0%, so divide by the usable state-of-charge window on the datasheet. With an assumed 90% window, that is about **267 kWh nameplate** at about 100 kW. For comparison, the Inverted site above, with the same two 120 kW chargers on a smaller 112 kVA sanctioned load, uses 261 kWh and 125 kW ([Inverted](https://inverted.in/bess-casestudy)). That is a sanity check, not proof, because their load profile isn't published.

**What hourly averages hide.** Within the hour, both guns can draw 120 kW together, which is 240 kW. That needs 90 kW from the battery at that moment, and the 100 kW inverter covers it. If you size the inverter only on hourly averages, the chargers will derate at exactly the moments drivers notice.

Two more things the example shows:

1. **Battery size grows with the length of the peak, not its height.** Add one more hour at 220 kW and the battery needs another 70 kWh. Look at how long your peak lasts in the session data before you look at how high it goes.
2. **Reserves and degradation come on top**: a margin for an unplanned busy night, a further reserve if you want outage ride-through, and the fade in your vendor's warranty curve.

## The tariff test: what the battery does to your bill

Vendors often sell storage on bill savings. In India, check two parts of the tariff order before you believe a payback figure.

### Demand charges: often not there

MoP clause 9(1) says the tariff for EV charging stations "shall be single part" and capped at the Average Cost of Supply until 31 March 2028 ([MoP guidelines](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Rajasthan's FY 2026-27 order shows what that means in practice. Public charging stations on LT-8 and HT-6 pay ₹6.00 per unit, and the fixed charge is now **nil**. Before the order, it was ₹45 per HP per month of sanctioned connected load on LT-8 and ₹150 per kVA per month on HT-6 ([RERC order, p. 337](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)). With no demand or fixed charge, peak shaving saves no money on the bill.

JEM's case study claims payback "from demand-charge savings alone" ([JEM](https://www.jem.energy/JEM_BESS_Charging_Station.pdf)). That can only be true where the tariff actually has a demand charge, so ask the vendor which tariff schedule the model uses. Much of the US analysis behind BESS payback assumes demand charges ([NREL help sheet](https://driveelectric.gov/files/battery-buffered-help-sheet.pdf)); many Indian EV tariffs don't have them.

### Time-of-day arbitrage: losses eat it

Rajasthan's ToD table applies to consumers with connected load above 10 kW (except agriculture and public street lighting). It adds a **+5% surcharge from 06:00 to 08:00**, gives a **−10% rebate from 12:00 to 16:00**, and adds a **+10% surcharge from 18:00 to 22:00** ([RERC order, p. 338](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)). Check your own bill to confirm the ToD rows are applied to your EV connection.

At 85% round-trip efficiency, each kWh out of the battery needs 1 ÷ 0.85 ≈ 1.18 kWh in:

| Battery charged in… | Grid price | Cost per kWh delivered from battery | Price of that kWh direct from grid at 18–22 | Saving per kWh |
|---|---|---|---|---|
| Normal hours (e.g. night) | ₹6.00 | ₹7.06 | ₹6.60 | **−₹0.46 (a loss)** |
| Rebate window 12–16 | ₹5.40 | ₹6.35 | ₹6.60 | ₹0.25 |
| *Hypothetical* MoP 0.7×/1.3× design, ACoS ₹8.08 | ₹5.66 | ₹6.65 | ₹10.50 | ₹3.85 |

The last row uses the Rajasthan DISCOMs' projected FY 2026-27 ACoS of ₹8.08 per unit. RERC did not adopt the 0.7×/1.3× design for now and told the DISCOMs to move towards it "in future years" ([RERC §5.1.29–5.1.30](https://jankalyanfile.rajasthan.gov.in/WebMyWayFiles/DepartmentMaster/9/2026/Apr/30409/99a6a9c26-aaa0-40bf-8b36-58a70358f51e.pdf)). Fuel surcharges, duty and GST are left out for simplicity.

Now apply this to the example site. It needed 240 kWh from the battery, and the 12–16 window has only 30 kW of headroom. Over four hours the battery can draw at most 120 kWh of the roughly 282 kWh it needs, so most of the refill happens at night at the normal rate. In energy cost alone, pretending for a moment that the grid could carry 240 kW, the evening's 240 kWh would cost about ₹1,572 direct from the grid and about ₹1,694 if the battery is refilled at night. Around 42 kWh a day goes to conversion losses, and the CPO pays for it because the customer's charger meter never sees it.

Compare that with the capital cost. Exicom gives an indicative equipment cost of **₹25,000–40,000 per kWh** before installation and balance-of-system ([Exicom](https://www.exicom.com/insights/blogs/bess-for-ev-charging)). At that rate, 267 kWh is roughly ₹67 lakh to ₹1.07 crore. On a flat EV tariff, arbitrage won't pay that back.

**What does justify it** is the comparison the bill ignores. That is the cost and time of HT conversion or a transformer, the evening sessions you would lose on a site capped at 150 kW, and outage cover if your site really needs it. NREL's corridor study estimated a 65% capital saving and 2–5 years less construction time against building a substation ([NREL case study](https://driveelectric.gov/files/battery-buffered-case-study.pdf)). Those are US figures, so get your DISCOM's estimate and lead time in writing and run the same comparison.

## Who controls what: EMS, chargers and CSMS

This is where projects fail quietly. Three systems touch the same power limit, and each one has to know who has the final say.

```
          DISCOM meter / site CT  (grid import, 1 s)
                     │
                     ▼
   ┌──────────────────────────────────┐   Modbus TCP   ┌───────────────┐
   │  Site EMS / controller (local)   │◄──────────────►│ BMS + PCS     │
   │  HARD RULE: grid import ≤ 150 kW │                │ SoC, temps,   │
   └───────────────┬──────────────────┘                │ faults        │
                   │ site power budget                 └───────────────┘
                   │ (grid headroom + BESS available kW)
                   ▼
   ┌──────────────────────────────────┐
   │  Chargers (OCPP)                 │◄── charging profiles ───┐
   └───────────────┬──────────────────┘                          │
                   │ status, meter values, sessions              │
                   ▼                                             │
   ┌──────────────────────────────────┐                          │
   │  CSMS (cloud)                    │──────────────────────────┘
   │  policy, pricing, apps, reports  │
   └──────────────────────────────────┘
```

**The EMS owns the hard limit.** Keeping grid import under the sanctioned load is a control loop that runs in seconds, using a local meter. It cannot depend on a round trip to the cloud over a 4G link. In the Jio-BP storage project described by Ingro Energy, the EMS reads cell voltages, temperatures, SoC, SoH and fault codes from the BMS at 1-second intervals over Modbus TCP, and safety interlocks reduce or stop discharge on their own ([Ingro Energy](https://ingroenergy.com/projects/sanvaru-jio-bp-ev-charging)). That is the right layer for this job.

**OCPP carries the result to the chargers.** In OCPP 2.0.1, a limit set from outside the CSMS has its own profile purpose, `ChargingStationExternalConstraints`, and the limit source can be `EMS`, `SO`, `CSO` or `Other` ([OCPP 2.0.1 enums, mobilityhouse](https://github.com/mobilityhouse/ocpp/blob/master/ocpp/v201/enums.py)). The CSMS can then tell an EMS limit apart from its own profiles and see why a station is running slow. On OCPP 1.6 there is no such purpose. The EMS usually acts as a local proxy or uses vendor-specific means, and the CSMS has to be told about the limit separately. Our [OCPP load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india) covers the profile mechanics.

**The CSMS owns everything slower than a second.** That includes:

- **Live site power budget in the driver app.** A battery at 15% SoC means the second gun gets less. The app should show an estimated speed per connector, not a nameplate "120 kW".
- **SoC-aware reservations and fleet slots.** Don't confirm a 7 pm fleet block if the battery forecast says it will be empty by 6:30.
- **Refill scheduling against ToD windows.** The CSMS or EMS tells the battery when to charge, and that decision must use the same time bands as your [state tariff rules](https://thetrifusion.in/blog/ev-charging-station-electricity-tariff-state-wise-india-2026-27).
- **Energy accounting by source.** For each session, record how much energy came from the grid and how much from the battery, and record the battery's losses. Without this, your margin per kWh is wrong and nobody can say why the DISCOM bill is higher than the energy you sold.
- **BMS alarms in the same queue as charger faults**, so operations get one ticket for "Site 14 derated", not three alerts.

## Failure modes to design for before commissioning

| Event | What should happen | Who acts |
|---|---|---|
| BESS trips or goes offline | Chargers fall back to a combined cap at the grid limit within seconds | EMS (local) |
| EMS–charger link lost | Chargers apply a safe local default profile no higher than the grid share | Charger config, set by CSMS in advance |
| CSMS / cloud unreachable | The site keeps charging inside EMS limits; sessions upload later | EMS + charger offline mode |
| Battery temperature high (summer afternoon) | Discharge derates; the app shows a lower speed; the operator gets an alert | BMS → EMS → CSMS |
| SoC low before the evening peak | Reservations are adjusted; an optional grid-only refill runs if there is headroom | CSMS policy |
| Grid outage | Charging continues only if the system is designed and approved for islanded (grid-forming) operation; otherwise everything stops safely | BESS/EMS design |
| Site CT/meter reading fails | The EMS assumes worst-case import and caps the chargers | EMS |

On outages, NREL's help sheet is explicit: a battery "alone does not guarantee" that a DC charger will run when the grid is down, because the hardware and software must be configured for it ([NREL help sheet](https://driveelectric.gov/files/battery-buffered-help-sheet.pdf)). Inverted's site does switch to grid-forming mode during an outage ([Inverted](https://inverted.in/bess-casestudy)). That is a design decision for your electrical contractor and vendor, and it brings its own protection and approval work. Storage also adds a large battery to the site's fire plan, so bring your fire consultant in at layout stage.

## Pre-purchase checklist

- [ ] Average design-day demand is below the grid limit (NREL Design Day test).
- [ ] Usable kWh is sized on energy above the line on your busiest realistic day, from session data.
- [ ] BESS discharge kW covers the instantaneous peak (all guns at full power minus the grid limit), not the hourly average.
- [ ] The usable SoC window, round-trip efficiency at your temperatures, and the fade curve are in the datasheet and the warranty.
- [ ] The payback model names the tariff schedule and the ToD rows it uses, and doesn't count demand charges you don't pay.
- [ ] The alternative is costed: the DISCOM's HT or upgrade estimate and lead time, in writing.
- [ ] The grid-limit loop runs locally from a site meter, and fallback behaviour is tested by pulling the BESS offline.
- [ ] The EMS interface (Modbus TCP register map or API) is documented and handed over, not locked inside the vendor's cloud.
- [ ] OCPP version and external-limit handling are agreed between the charger, EMS and CSMS vendors.
- [ ] The CSMS records grid and battery energy separately and shows realistic speeds in the app.
- [ ] Islanding, if you want it, is in scope with protection design, not assumed.

## Where TheTriFusion fits

We don't sell batteries or chargers. We build the software layer: the CSMS, driver and operator apps, and the integrations that let an EMS, chargers and a cloud platform agree on one power budget. Our charging work includes a live client, PlugOne — OCPP + OCPI ([portfolio page](https://thetrifusion.in/portfolio/plugone-ev-charging-platform)). For a storage-backed site, we would add the external-limit handling, SoC-aware reservations, source-split energy accounting and alerting described above. Integration work outside the EV stack falls under our [custom software development](https://thetrifusion.in/services/software-development) practice.

## FAQ

### Is BESS worth it for an EV charging station in India?

Usually only when the grid connection is the bottleneck and upgrading it is slow or expensive. On flat EV tariffs like Rajasthan's ₹6.00 per unit with no fixed charge, bill savings are small or negative after battery losses.

### How big a battery does a station with two 120 kW DC chargers need?

It depends on the length of your evening peak, not the charger rating. In our illustrative profile on a 150 kW LT limit, the battery supplies 240 kWh a day. That means about 267 kWh nameplate at a 90% usable window, with an inverter of at least 90–100 kW. Your session data will give a different number.

### Can a BESS reduce my EV charging electricity bill in Rajasthan?

Only slightly, and only if it refills in the 12:00–16:00 rebate window and discharges in the 18:00–22:00 surcharge window. At 85% round-trip efficiency that saves about ₹0.25 per kWh shifted. If it refills at the normal rate, it costs about ₹0.46 per kWh more than taking the same energy from the grid in the evening.

### Will the chargers keep working during a power cut?

Only if the BESS and site wiring are designed for islanded, grid-forming operation and the controls are set up for it. Without that design, expect the storage and chargers to stop when the grid does. Plan the reserve energy and the session limits for outage mode as well.

### Does a BESS need OCPP?

The battery talks to the site EMS, usually over Modbus TCP; OCPP links the chargers and the CSMS. OCPP 2.0.1 can carry the EMS limit as `ChargingStationExternalConstraints`. On 1.6, agree with your vendors how the limit is passed on.

### Can I combine solar, storage and chargers on one site?

Yes. MoP's guidelines (clause 19) describe solar carports with battery storage that can store solar energy on site and use it later to charge EVs. Solar peaks at midday, when a busy site has little spare grid headroom, so the battery moves that energy to the evening. Model solar output, battery and load together, hour by hour.

## Planning a storage-backed charging site?

If you are weighing a BESS against a DISCOM upgrade, or your EMS and CSMS don't yet agree on who sets the limit, we can review your load data and software design with you. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development) for EV charging software.
