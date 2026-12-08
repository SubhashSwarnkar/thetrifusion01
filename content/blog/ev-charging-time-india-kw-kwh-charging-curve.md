---
title: "EV Charging Time in India: kW, kWh and the 80% Slowdown"
meta_description: "How long an EV takes to charge in India: kW vs kWh, the car and charger limits, why DC slows after 80%, with worked examples from OEM data."
slug: "ev-charging-time-india-kw-kwh-charging-curve"
date: 2026-12-06
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charging time in India explained (kW vs kWh, charging curve, why DC fast charging slows after 80%)"
sources:
  - "https://ev.tatamotors.com/nexon/ev.html"
  - "https://ev.tatamotors.com/punch/ev.html"
  - "https://www.hyundai.com/in/en/find-a-car/creta-electric/highlights"
  - "https://www.mgmotor.co.in/vehicles/windsor-ev-electric-car-in-india"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.epa.gov/greenvehicles/watts-important-seven-tips-every-ev-driver-should-know"
  - "https://spj.science.org/doi/10.34133/energymatadv.0113"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
---

# EV Charging Time in India Explained: kW vs kWh, the Charging Curve and Why DC Slows After 80%

**Short answer:** Charging time is the energy you add (kWh) divided by the *average* power the car actually accepts (kW). That average is set by the weakest of three things: the charger, the car's onboard electronics and the battery's state of charge and temperature. DC power falls sharply above roughly 80%. TheTriFusion builds charging apps that show drivers honest time estimates.

A "60 kW" charger in Jaipur and a 46 kWh battery suggest a full charge in under an hour. Then the session runs longer and the last few percent crawl. Nothing is broken. This guide is for drivers, fleet managers and charge point operators (CPOs) whose [EV charging app and management software](https://thetrifusion.in/services/ev-charging-app-development) must predict charging time instead of guessing. It explains the physics and arithmetic using figures Indian carmakers publish.

## One formula, and the word that breaks it

```
Charging time (hours) = Energy added (kWh) ÷ Average power accepted (kW)
```

The trap is the word *average*. The number on the charger is a ceiling. The car negotiates how much it takes at each moment, and that changes during the session.

**Worked example: Tata Nexon.ev 45.** Tata lists the battery as 46.08 kWh and says a 60 kW DC fast charger takes it from 10% to 80% "in just 40 mins" ([Tata Nexon.ev](https://ev.tatamotors.com/nexon/ev.html)).

- Energy added: 70% × 46.08 kWh ≈ 32.3 kWh
- Time: 40 minutes = 0.667 h
- Average power: 32.3 ÷ 0.667 ≈ **48 kW**

On Tata's own figures, the car averages about 80% of the charger's rating even across the "fast" part of the curve. Tata doesn't say whether 46.08 kWh is gross or usable, and the claim carries an asterisk, so treat 48 kW as an implied average, not a measurement.

## kW and kWh in one minute

- **kWh (kilowatt-hour)** is energy: the size of the tank, or how much you added. Your DISCOM bill and a public charger's invoice count it in "units". One unit is 1 kWh.
- **kW (kilowatt)** is power: how fast energy flows. A 7.2 kW wallbox running flat out for one hour delivers at most 7.2 kWh, before losses.

A bigger battery simply needs more kWh. Compare time per kWh, or per percent, rather than time to "full".

## Three limits, and the smallest one wins

At any moment, charging power is the lowest of these:

```
          ┌──────────────────────┐
Grid ───▶ │ 1. Charger (EVSE)    │  rated kW, site load limits, smart-charging caps
          └──────────┬───────────┘
                     ▼
          ┌──────────────────────┐
          │ 2. Vehicle hardware  │  AC: onboard charger rating
          │                      │  DC: max current/voltage the car accepts
          └──────────┬───────────┘
                     ▼
          ┌──────────────────────┐
          │ 3. Battery state     │  state of charge (SoC), cell temperature,
          │    (BMS decides)     │  cell balancing, battery age
          └──────────┬───────────┘
                     ▼
        Power actually flowing = min(1, 2, 3)
```

The US EPA puts it plainly. The figure on a dispenser is "the maximum power that a charger can provide but it doesn't mean your EV can accept that much power" ([US EPA](https://www.epa.gov/greenvehicles/watts-important-seven-tips-every-ev-driver-should-know)). If a 120 kW charger is paired with a car that accepts much less, the car's limit decides the session.

Limit 1 can also come from the site: a CPO may cap output for load management, so the same charger can be slower at a busy evening site.

## AC charging: the car's onboard charger is usually the cap

On AC, the wallbox does not charge the battery. It is a switched, protected supply that tells the car how much current it may draw, through the control pilot signal (we explain that signalling in our [EVSE controller and control pilot guide](https://thetrifusion.in/blog/evse-controller-control-pilot-ocpp-guide-india)). The car's **onboard charger (OBC)** converts AC to DC. Its rating is the real ceiling.

That explains three patterns Indian owners see:

1. **A bigger wallbox doesn't help if the OBC is smaller.** Installing a 22 kW three-phase charger for a car whose AC limit is 7.2 kW still gets you at most about 7.2 kW.
2. **A 15 A socket has a hard ceiling.** At India's nominal 230 V single-phase, 15 A works out to at most 230 × 15 ≈ 3.45 kW at the socket, before conversion losses. That is why portable-cable charging is an overnight job.
3. **Variant matters.** MG lists a 3.3 kW AC home charging box on some Windsor EV variants and a 7.4 kW AC fast charger on others ([MG Windsor EV](https://www.mgmotor.co.in/vehicles/windsor-ev-electric-car-in-india)). Two cars that look the same can charge at very different rates at home.

The Ministry of Power's charger table reflects the same split. Light EV AC charge points are listed up to 7 kW, and the Type 2 "Parkbay" AC charge points at 11 kW or 22 kW ([MoP Guidelines 2024, Annexure I](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Whether a car can use 11 or 22 kW depends on its OBC, not on the charger.

## DC charging: why the curve bends near 80%

On DC, the charger's power modules feed the battery directly, and the car's battery management system (BMS) asks for a current at each moment. Most lithium-ion charging follows a **constant current, then constant voltage (CC-CV)** pattern:

- **CC phase:** the BMS asks for a high, steady current. Pack voltage rises as SoC rises, so power (voltage × current) holds near the peak or even climbs slightly.
- **CV phase:** once the cells approach their maximum voltage, the BMS holds voltage and lets the current fall. Power falls with it, and every extra percent takes longer.

Real cars use multi-step, temperature-dependent profiles, but the shape holds: a plateau, then a taper.

**Why not just push full current to 100%?** The main reason is lithium plating on the graphite anode. As the anode fills, lithium ions move into it more slowly. Push current faster than they can move in, and metallic lithium starts to deposit on the surface. That causes permanent capacity loss and, in bad cases, a safety risk. A review in *Energy Material Advances* collects the evidence: plating risk rises with SoC, charging current and low temperature. It cites a lab study in which plating began at 75%, 50% and 25% SoC when charging at 2C, 3C and 4C ([Dong et al., Energy Material Advances](https://spj.science.org/doi/10.34133/energymatadv.0113)). Those are lab half-cell results, not car figures, but the trend holds: the fuller the battery, the less current it can safely take.

The practical result, in the EPA's words: charging beyond about 80% on DC "can double your time spent charging" ([US EPA](https://www.epa.gov/greenvehicles/watts-important-seven-tips-every-ev-driver-should-know)). It is also why Indian OEMs quote DC times as 10–80% or 20–80% rather than to 100%.

**Illustrative shape (not data for any specific car):**

```
Power
(kW)
 60 ┤
 50 ┤   ████████████████████▆▅
 40 ┤  █████████████████████████▄
 30 ┤  ███████████████████████████▃
 20 ┤  █████████████████████████████▂
 10 ┤  ███████████████████████████████▁▁▁
  0 ┼──┬────┬────┬────┬────┬────┬────┬────┬──▶ SoC
     10%  20%  30%  40%  50%  60%  70%  80%  100%
        ▲ fast ramp      plateau (CC)      ▲ taper (CV)
```

## What Indian OEM figures really imply

The table below uses only figures published on the manufacturers' Indian websites (opened 6 December 2026). The "implied average kW" column is our arithmetic: energy added (percentage window × stated battery kWh) ÷ stated time. It ignores whether capacity is gross or usable, and it ignores losses, so read it as a rough guide.

| Vehicle (stated battery) | Charger as stated by OEM | Window | Stated time | Energy added | Implied average |
|---|---|---|---|---|---|
| Tata Nexon.ev 45 (46.08 kWh) | 60 kW DC | 10–80% | 40 min | ~32.3 kWh | ~48 kW |
| Tata Nexon.ev 45 (46.08 kWh) | 7.2 kW AC wallbox | 10–100% | 6 h 36 min | ~41.5 kWh | ~6.3 kW |
| Tata Nexon.ev 45 (46.08 kWh) | 3.3 kW AC wallbox / 15 A cable | 10–100% | 17 h 36 min | ~41.5 kWh | ~2.4 kW |
| Tata Punch.ev (40 kWh) | DC, power not stated | 20–80% | 26 min | ~24 kWh | ~55 kW |
| Hyundai Creta Electric (42 kWh) | 7.4 kW AC | 10–100% | ~6 h | ~37.8 kWh | ~6.3 kW |
| MG Windsor EV (38 kWh) | 7.4 kW AC | 0–100% | ~6.5 h | ~38 kWh | ~5.8 kW |
| MG Windsor EV (52.9 kWh) | 7.4 kW AC | 0–100% | ~9.5 h | ~52.9 kWh | ~5.6 kW |
| MG Windsor EV (52.9 kWh) | 45–60 kW DC | 20–80% | ~50 min | ~31.7 kWh | ~38 kW |

Sources: [Tata Nexon.ev](https://ev.tatamotors.com/nexon/ev.html), [Tata Punch.ev](https://ev.tatamotors.com/punch/ev.html), [Hyundai Creta Electric](https://www.hyundai.com/in/en/find-a-car/creta-electric/highlights), [MG Windsor EV](https://www.mgmotor.co.in/vehicles/windsor-ev-electric-car-in-india). Hyundai also quotes 10–80% DC in 39 minutes for the Creta Electric but does not name the charger power on that page, so we have not calculated an average for it. Tata lists the 17 h 36 min figure under both the 15 A portable charger and an AC home wall box; the carousel on that page labels the wall box 3.3 kW, which is why those two share one row. Manufacturers can update these numbers, so treat the table as a snapshot of the pages on 6 December 2026.

Four lessons stand out:

1. **AC averages sit below the label.** The 7.2–7.4 kW rows average about 5.6–6.3 kW. Conversion losses, the car's own load while charging and the slow top-up near 100% all take a share; OEMs don't publish the split.
2. **The 3.3 kW row is the starkest,** at about 2.4 kW. Fine overnight; the number to plan around for a fleet that needs a full charge between shifts.
3. **Some DC claims quietly assume a powerful charger.** Tata's Punch.ev figure implies an average near 55 kW over the window. A 30 kW or 50 kW public unit cannot reproduce that, even though the car is "fast-charging capable".
4. **"45–60 kW" in a spec doesn't mean 45–60 kW average.** The Windsor's 20–80% figure implies about 38 kW.

## Heat, cold and the Indian summer

Battery temperature is the hidden fourth limit. The EPA notes that "EVs tend to charge slower at extreme temperatures", and that some cars precondition the battery when you navigate to a fast charger ([US EPA](https://www.epa.gov/greenvehicles/watts-important-seven-tips-every-ev-driver-should-know)). Hyundai's Indian disclaimer also lists ambient temperature among the factors that change charging time ([Hyundai Creta Electric](https://www.hyundai.com/in/en/find-a-car/creta-electric/highlights)). On a Rajasthan May afternoon, a pack already hot from highway driving may be held back by the BMS to protect the cells. We quote no numbers because no Indian OEM publishes a temperature-versus-power curve; the effect is real but varies by car.

## Time versus money at an Indian public charger

Public charging in India is billed mainly per unit of energy, not per minute. Under the Ministry of Power's 2024 guidelines, the electricity tariff for charging stations must not exceed the Average Cost of Supply (ACoS) until 31 March 2028. It is set at 0.7× ACoS during solar hours (9 AM–4 PM) and 1.3× ACoS at other times. The guidelines also set ceilings on the CPO's service charge, excluding GST and land cost: ₹11 per unit for DC during solar hours and ₹13 outside them, against ₹3 and ₹4 for AC ([MoP Guidelines 2024, clauses 9–10](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)).

**Illustrative calculation (ceilings only, not a price quote):** the Nexon.ev's 10–80% window adds about 32.3 kWh. At the DC service-charge ceilings, that portion is at most about ₹355 during solar hours and about ₹419 outside them, before the electricity tariff and GST. A session that starts at 3:40 PM and runs for 40 minutes crosses the 4 PM boundary. Fair billing means splitting the units at the timestamp where the tariff changes.

What this means for the 80% question:

- **For the driver,** the taper above 80% costs *time* rather than a higher price per unit, since units are priced the same wherever on the curve they came from.
- **For the CPO,** a car crawling from 85% to 100% at low power ties up an expensive DC charger while delivering few units. Any idle or overstay fee must be stated clearly in the app before the session starts. Check your state's rules and the guidelines before adding time-based charges at public stations.

## For CPOs: how your app should estimate "time to 80%"

A countdown that assumes the charger's rated power is wrong almost every time, and drivers notice. The data to do better already comes through OCPP:

- **SoC.** OCPP 1.6 defines a `SoC` measurand, "state of charge of charging vehicle in percentage", that a DC charger can report in `MeterValues`. It also defines `Power.Offered` and `Current.Offered`, which show what the charger *offered* as opposed to what flowed ([OCPP 1.6 specification](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).
- **Measured power.** `Power.Active.Import` (or energy deltas between samples) gives what the car is really taking.

How we approach the estimate in a charging backend (the full stack is in our [CSMS architecture guide](https://thetrifusion.in/blog/ev-charging-management-system-csms-architecture-india)):

```
MeterValues (SoC, kW, kWh) ──▶ session time-series
                                    │
           ┌────────────────────────┴───────────────────────┐
           ▼                                                ▼
  SoC < ~70%: estimate with the recent              SoC ≥ ~70%: switch to a taper
  rolling-average kW                                model learned from past sessions
           │                                         (per vehicle model where known)
           └────────────────────────┬───────────────────────┘
                                    ▼
             "≈ 18 min to 80%" with a range, refreshed every sample
```

Implementation checklist:

- [ ] Show *energy added* and *current kW* in the app, not only a percentage.
- [ ] Never compute ETA from the charger's nameplate rating. Use measured power.
- [ ] Give separate ETAs for "to 80%" and "to 100%", and make 80% the default target on DC.
- [ ] Handle chargers that don't report SoC. Many AC chargers can't, because the control pilot carries no SoC. Fall back to kWh added against a user-entered target.
- [ ] Record `Power.Offered` alongside measured power, so support staff can tell a site power cap from a slow car.
- [ ] Split energy at tariff boundaries (the 4 PM solar-hour change) for invoicing.
- [ ] If you charge overstay fees, start the clock only after a stated grace period and notify the driver before it begins.
- [ ] Store per-session curves; they become your ETA model and an early warning for weak power modules.

## Driver checklist: reading a charging spec before you buy or plug in

| Question | Where to look | Why it matters |
|---|---|---|
| What is the car's max AC charging power? | Spec sheet or wallbox included with the variant | Sets the ceiling for every home and AC public session |
| What DC window and charger power does the OEM quote? | OEM website or brochure footnotes | "10–80% in X min" means little without the charger kW |
| What is the battery capacity, and is it usable or gross? | Spec sheet | Needed to convert % to kWh |
| What power does the public charger actually deliver to *your* car? | Live kW in the CPO app | A 120 kW unit can't beat your car's own limit |
| Is the site load-managed? | CPO app or site signage | Shared power can cut per-car kW at peak times |
| Is the battery very hot or cold? | Car display or app | The BMS may cut power to protect the cells |

## Where TheTriFusion fits

TheTriFusion, a Jaipur software studio, builds EV charging management systems and driver apps for Indian CPOs and fleets on OCPP and OCPI. Our live client [PlugOne](https://plugone.in) runs EV charging management software from us: OCPP and OCPI, a live charger map, and iOS, Android and web apps ([PlugOne case study](https://thetrifusion.in/portfolio/plugone-ev-charging-platform)). For charging-time UX specifically, we help teams capture the right meter values, build ETA logic that respects the taper, and bill correctly across tariff windows.

## FAQ

### How long does it take to charge an electric car in India at home?
It depends on the car's onboard charger and the wallbox. On published OEM figures, a 7.2–7.4 kW AC wallbox takes about 6 to 9.5 hours to fill packs of roughly 38–53 kWh. A 3.3 kW wallbox or a 15 A cable takes much longer: Tata quotes 17 h 36 min (10–100%) for the Nexon.ev 45.

### Why does my EV charge slowly after 80% on a DC fast charger?
Near full charge the battery's anode cannot safely absorb lithium as fast, so the BMS switches from constant current to constant voltage and the current falls. This protects the cells from lithium plating. The EPA notes that going beyond about 80% can double total charging time.

### Will a 22 kW AC charger charge my car faster than a 7.4 kW one?
Only if the car's onboard charger accepts more than 7.4 kW. Many cars sold in India have 7.2–7.4 kW (or 3.3 kW) AC limits, so a 22 kW charger delivers no extra speed for them. For a full buying comparison, see our guide to [7.4 vs 11 vs 22 kW AC chargers](/blog/ac-ev-charger-7-4-vs-11-vs-22-kw-india).

### What is the difference between kW and kWh for EV charging?
kWh is energy: battery size or units added, which is what you are billed for. kW is power, the rate of charging. Time is kWh added divided by the average kW the car actually accepts.

### Do I pay more per unit after 80% at a public charger?
Usually not, because Indian public charging is billed per unit and the price per unit doesn't depend on SoC. Rates do change between solar hours (9 AM–4 PM) and other hours under the Ministry of Power's 2024 guidelines. Any idle or overstay fee should be disclosed by the operator in advance.

### Why is a 60 kW charger delivering only 30–40 kW to my car?
The car, its battery temperature or the site may be the limit. The car might accept less than 60 kW at that SoC, the battery might be hot or cold, or the operator might be sharing site power across several chargers. Live kW in the app tells you what is really flowing.

## Talk to us

If your charging app still promises "60 kW" and then misses its own countdown, we can review your meter-value data and ETA logic with you. WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/services/ev-charging-app-development) for EV charging software work.
