---
title: "Can You Charge an EV With an Inverter or Generator?"
meta_description: "Charging an electric car or scooter from a home inverter, solar hybrid or genset in India: load maths, earth-fault errors, fuel use and DG backup rules."
slug: "can-we-charge-electric-car-with-inverter-generator-india"
date: "2026-12-23"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "can we charge electric car with inverter / can we charge EV with generator India (power cut charging)"
sources:
  - "https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev/nexon-ev-owners-manual.pdf"
  - "https://media.atherenergy.com/Portable-charger.pdf"
  - "https://archive.org/download/gov.in.is.3043.2018/IS3043%3A2018.pdf"
  - "https://archive.org/download/gov.in.is.17017.1.2018/IS17017%3APart1%3A2018.pdf"
  - "https://www.luminousindia.com/product/optimus-3500"
  - "https://www.lentoindia.com/blog/how-to-calculate-upsinverter-battery-backup-time-in-india-2023.html"
  - "https://www.hondaindiapower.com/product-detail/eu70is"
  - "https://desimachines.com/genset-guide/fuel-consumption/"
  - "https://www.devsolenergy.com/product/5kw-24v-hybird-inverter-ip54"
  - "https://www.tristarenergy.in/blog/why-ongrid-solar-stops-during-power-cut"
  - "https://github.com/openhab/openhab-addons/issues/22367"
  - "https://www.cartoq.com/tata-tigor-ev-owner-shows-how-to-charge-car-using-a-generator-in-an-emergency/"
  - "https://altchargeev.com/guides/generator-bonding-plug-tesla"
  - "https://ownersmanual.hyundai.com/full_webhelp/CE1/2025/en_US/id12191ce1c7a.html"
---

# Can You Charge an Electric Car With an Inverter or Generator in India?

**Short answer:** A normal home inverter is the wrong tool: a 3.3 kW car charger overloads most of them, and in our worked example the batteries add only about 8 to 16 km of driving. A correctly earthed generator or a large hybrid inverter can work in an emergency. TheTriFusion explains the limits, the earth-fault error and society DG backup below.

*By TheTriFusion team · Published December 23, 2026*

A backup source has to pass two separate tests. Can it supply the power for hours, not minutes? And will the charger accept its earthing?

For housing societies and charging operators, the same problem becomes a software job. That is the part we work on, as developers of [EV charging apps and charger management software](https://thetrifusion.in/services/ev-charging-app-development), and it has its own section below.

## Which backup source can do what

The car figures assume a 3.3 kW portable charger drawing about 14.3 A at 230 V.

| Backup source | Electric car at 3.3 kW | Electric car at 7.4 kW | What usually stops it |
| :--- | :--- | :--- | :--- |
| Home inverter, 1–3 kVA with lead-acid batteries | No | No | Overload, then a flat battery |
| On-grid rooftop solar, no battery | No | No | It shuts down with the grid |
| 5 kW hybrid inverter with a battery | Possible, with little else running | No | Battery size and other house loads |
| Portable petrol generator, 5.5 kVA rated | Possible if correctly earthed | No (32 A needed, 23.9 A available) | Earth-fault error, fuel use |
| Society or office DG set | Only within spare capacity | Only within spare capacity | Lifts and pumps come first |

"Possible" means electrically possible. Your vehicle or charger maker may still forbid it, so check the manual first. One Indian maker does, as you will see in the scooter section.

## Why the home inverter fails: a worked example

Take one example. Luminous lists its Optimus 3500+ at 3,000 VA with a **maximum load of 2,400 W**, running on two batteries at 24 V ([Luminous](https://www.luminousindia.com/product/optimus-3500)). The "3500" in the name isn't watts, and neither is the VA figure.

A 3.3 kW charger asks for 900 W more than that maximum before a single fan is switched on.

Some portable chargers let you lower the current. A Hyundai portable charger manual, for instance, shows 6, 8, 10 and 12 A settings ([Hyundai, US-market manual](https://ownersmanual.hyundai.com/full_webhelp/CE1/2025/en_US/id12191ce1c7a.html)). At 6 A the load drops to 6 × 230 = 1,380 W, which the inverter can carry. Now the battery becomes the problem:

```text
Two 12 V, 150 Ah batteries        = 2 × 12 × 150              = 3.6 kWh on paper
At 50–80% depth of discharge      = 3.6 × 0.50 to 0.80        = 1.8 to 2.9 kWh
Usable AC energy at 70–85%        = 1.8 × 0.70 to 2.9 × 0.85  = 1.3 to 2.4 kWh
Running time at 1,380 W           = about 0.9 to 1.8 hours
Current pulled from the bank      = 1,380 ÷ 0.85 ÷ 24         = about 68 A
```

The 70–85% range is the efficiency factor in Lento's [backup-time formula](https://www.lentoindia.com/blog/how-to-calculate-upsinverter-battery-backup-time-in-india-2023.html). The 50–80% depth of discharge is our worked assumption for a lead-acid bank, because draining it completely shortens battery life. Treat the result as a ceiling: 68 A is a heavy draw from 150 Ah batteries, and capacity falls at high discharge currents.

How far does that take you? At an example consumption of 132 Wh/km and 88% charging efficiency, 1.3 to 2.4 kWh from the inverter puts about 1.1 to 2.2 kWh into the car, which gives about **8 to 16 km**. Low-current charging can also waste more energy than charging at full current, so treat this as the optimistic end.

So you would sit in the dark to gain **8 to 16 km**, then pay to refill the inverter batteries. Unless those kilometres are the difference between reaching a public charger and not, leave the inverter for the fans and lights.

## Solar owners: check which inverter you have

**On-grid systems stop when the grid stops.** This is anti-islanding protection, which prevents your panels from feeding a line that a lineman believes is dead ([Tristar Energy](https://www.tristarenergy.in/blog/why-ongrid-solar-stops-during-power-cut)). Full sun makes no difference. Our guide to [charging an EV from rooftop solar in Rajasthan](https://thetrifusion.in/blog/ev-charging-rooftop-solar-rajasthan-net-metering) covers the normal, grid-connected case.

**Hybrid systems with a battery can continue,** but only up to the inverter's backup rating. One 5 kW model sold in India specifies one minute of operation at 102–120% load and ten seconds above 120% ([Devsol](https://www.devsolenergy.com/product/5kw-24v-hybird-inverter-ip54)). On that machine:

- A 3.3 kW charger leaves 1.7 kW for the rest of the house. One air conditioner or geyser may use that up.
- A 7.4 kW wallbox is 148% of the rating. It falls in the ten-second band.

A 10 kWh battery feeding 3.3 kW is flat in about three hours even before losses. For most homes, the sensible default is to wire the car charger on the **grid side** of the hybrid inverter, not on the backup output. A power cut then pauses the car and saves the battery for the house. If you do want emergency charging, ask the installer for a manual selector switch and a current-limited charger, so it is always a deliberate choice.

## Generators: enough power, but the charger shows an earth fault

A 3.3 kW load is within reach of a good portable set. Honda's EU70is is sold in India with a 5,500 VA rated output and 23.9 A rated current ([Honda India Power Products](https://www.hondaindiapower.com/product-detail/eu70is)). Note that the "70" refers to its 7,000 VA maximum, not what it can hold for hours. A 7.4 kW charger needs 32 A, so it is out.

Then you plug in, and the charger blinks red.

### What the charger is checking

IS 17017 (Part 1), the Indian standard for conductive EV charging, requires a portable charger's control box to continuously monitor the earth conductor **between the box and the car** ([clause 6.3.1.2](https://archive.org/download/gov.in.is.17017.1.2018/IS17017%3APart1%3A2018.pdf)). Many products go further and check the wall side too. Tata's Nexon EV manual lists "improper earth connection" among the control-box faults, along with supply voltage below 190 V or above 250 V ([Nexon EV owner's manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev/nexon-ev-owners-manual.pdf)).

In a properly earthed house, neutral is tied to earth at a defined point upstream. The charger sees neutral close to earth potential and phase at about 230 V above it. On many portable generators, neither output wire is connected to earth. This is called a **floating neutral** ([AltChargeEV](https://altchargeev.com/guides/generator-bonding-plug-tesla)). The engine is running and a bulb will light, but the charger has no valid earth reference, so it refuses to start.

An inverter can create the same symptom if the house loses its neutral-earth reference when it switches to backup. That depends on the inverter and the wiring, so it has to be measured on site.

### What the Indian earthing code says

IS 3043:2018 covers this directly. For portable generators up to 5 kVA, where earthing is the means of shock protection, clause 29.2.5 says a single-phase machine should have either a centre tap connected to earth or **one end of the winding connected to earth and designated the neutral**. It also recommends a residual current device for additional protection and shows how to connect an earth rod ([IS 3043:2018](https://archive.org/download/gov.in.is.3043.2018/IS3043%3A2018.pdf)).

There is a public Indian example. In 2022, a Tigor EV owner in Wagamon, Kerala, used a 3 kW petrol generator with the neutral and earth joined and connected to a metal rod in the ground. The charger accepted it, and the car went from 26% to 36% in almost an hour ([Cartoq](https://www.cartoq.com/tata-tigor-ev-owner-shows-how-to-charge-car-using-a-generator-in-an-emergency/)). It shows that the earthing explanation is right. It isn't a wiring guide.

**Please don't copy it with loose wire.** A neutral-earth link in the wrong place can put current on metal parts that should be dead, and a second link in an already earthed house defeats the leakage protection. Have a licensed electrician do three things:

1. Confirm from the generator manual whether the neutral is floating or already bonded.
2. Make the bond at one point only, with a proper earth electrode and a tested RCD.
3. Measure phase-neutral, phase-earth and neutral-earth voltage under load before the car is connected.

Two shortcuts are never acceptable. Don't switch off the charger's ground detection to clear the error; our [portable charger safety guide](https://thetrifusion.in/blog/portable-ev-charger-15a-socket-india-safety) explains what you lose. And don't feed a house by plugging a generator into a wall socket. IS 3043 requires a changeover arrangement that prevents the generator and the electricity board supply from being connected together by accident.

## How much fuel does it burn?

At 132 Wh/km and 88% charging efficiency, 100 km needs about 15 kWh from the generator, or roughly 4.5 hours at 3.3 kW.

| Generator | Published fuel use at full rated output | Litres per kWh | Fuel for 100 km of driving |
| :--- | :--- | :--- | :--- |
| Honda EU70is, petrol | 19.2 L tank lasts 6.5 h at 5.5 kVA | about 0.54 | about 8 L |
| 7.5 kVA diesel (6 kW) | 2.9 L/h | about 0.48 | about 7.3 L |
| 15 kVA diesel (12 kW) | 3.8 L/h | about 0.32 | about 4.8 L |

*Our arithmetic. Honda figures are from the product page above, treating 5.5 kVA as 5.5 kW. Diesel figures are Mahindra Powerol data collected by [DesiMachines](https://desimachines.com/genset-guide/fuel-consumption/).*

These are best cases, because a set uses more fuel per unit when lightly loaded, and one 3.3 kW car is a light load for a 15 kVA machine. Multiply the last column by today's local fuel price and compare it with your nearest DC charger. Think of the generator as a way to reach that charger, not to fill the battery.

Run it outdoors, well away from windows, doors and basements. Exhaust carbon monoxide can kill, and an EV session means hours of running.

## Electric scooters: easy load, but read the manual

A scooter looks like the simple case. Ather's Portable Charger Lite puts out 59 V at up to 8 A, which is about 470 W, and accepts 185–275 V. Many home inverters could carry that.

However, the same Ather guide says: **"Do not use private power generators as a power source for charging"** ([Ather](https://media.atherenergy.com/Portable-charger.pdf)). You may read elsewhere that almost any generator can charge a scooter. For an Ather with this charger, that advice contradicts the manufacturer. The guide doesn't mention home inverters either way, so ask Ather support before relying on one.

For other brands, search the charger manual for "generator", "inverter" and the input voltage range. If the maker says no, a warranty claim after a failure could be difficult.

## Societies and offices: charging on DG backup

In a building with a common DG set, residents can plug in without knowing the supply has changed. If the chargers were never counted in the DG load, a few cars can overload the set that runs the lifts, water pumps and emergency lighting.

Here is an example, not a design. The society has a 125 kVA set (100 kW at 0.8 power factor), a chosen ceiling of 80%, and 68 kW of essential load:

```text
Available for EVs = (100 × 0.80) − 68 = 12 kW

At full power:   12 ÷ 7.4  = 1 car
At 6 A each:     12 ÷ 1.38 = 8 cars, balanced across the three phases
```

Six amps matters because it is the lowest current that the standard AC pilot signal can offer ([IS 17017 Part 1, Annex A](https://archive.org/download/gov.in.is.17017.1.2018/IS17017%3APart1%3A2018.pdf)). Below that, the only choice is to pause.

### The control sequence

```text
Grid fails → changeover panel moves to DG
   │
   ├─ 1. Auxiliary contact tells the on-site controller "on DG"
   ├─ 2. EV load is cut first, before any cloud command
   ├─ 3. Controller measures the essential load and works out headroom
   ├─ 4. Chosen chargers resume at 6 A, or all stay paused
   ├─ 5. App tells drivers: "Running on backup, charging reduced"
   │
Grid returns → wait for stable supply → restore chargers in batches
```

Step 2 must work locally. The building's internet can fail in the same power cut, so a command from a cloud server can't be your only protection. A contactor on the EV feeder is a simple backstop. On the electrical side, IS 3043 says that four-pole changeover switching should generally be used between mains and standby supplies, to keep the two neutral earths separate.

### The "0 A" trap in OCPP

The obvious software method is to send each charger a limit of 0 A. **Test that on your actual charger and firmware.**

In a November 2026 report on the openHAB project, a user tested one EN+ AC charger on OCPP 1.6J. Limits of 10 A and 6 A sent as a `ChargePointMaxProfile` worked within about a minute. A limit of 0 A did not pause the car: the charger's own schedule went back to its 32 A maximum and charging carried on ([openHAB issue 22367](https://github.com/openhab/openhab-addons/issues/22367)). This is one user's result on one firmware version, but it is precisely the failure you don't want on a loaded DG set.

Use this acceptance test for each charger model:

- [ ] Send 6 A during a live session and confirm the drop in `MeterValues`, not just an `Accepted` reply.
- [ ] Send 0 A and check that current really falls to zero.
- [ ] Read back `GetCompositeSchedule` after every limit.
- [ ] If 0 A fails, use `RemoteStopTransaction` and decide how the session restarts and how the two parts are billed.
- [ ] Disconnect the internet, simulate a grid failure and confirm that EV load still drops.
- [ ] Restore the grid and confirm chargers don't all restart together.

Our [EV load management and OCPP smart charging guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india) explains profiles and stack levels in detail.

### Bill DG units separately

Diesel energy usually costs a society more than grid energy, but the charger's meter can't tell which source it came from. The management software has to record the changeover times and split each session into grid and DG units. Agree the DG rate, or a "no charging on DG" rule, in the committee before the first dispute. The [housing society charging guide](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing) covers metering and approvals.

## What to do in a power cut

1. **Enough charge for tomorrow?** Do nothing. Most sessions can simply wait.
2. **Need a little more?** Look for a working public charger within range. Confirm its live status before leaving, because the same outage may have hit it.
3. **Cannot reach one?** Call your vehicle maker's roadside assistance.
4. **No other option?** Use an earthed generator of adequate rating, only if your manual allows it, and only to add enough range to reach a charger.

If your area has frequent cuts, keep a higher minimum charge in the car. It costs nothing and works better than any backup in this article.

## FAQ

### Can we charge an electric car with a home inverter?
Not usefully. A 3.3 kW charger exceeds the rating of a typical 1–3 kVA home inverter. Even at a reduced 6 A, two 150 Ah batteries give roughly 8 to 16 km of driving in our worked example and leave the house without backup.

### What size generator do I need to charge an EV?
For a 3.3 kW portable charger, look for a continuous rating of about 5 kVA or more, which leaves a margin above the 14.3 A load. Use the rated output, not the maximum. A 7.4 kW charger needs a larger set that can hold 32 A per phase.

### Why does my EV charger show an earth fault on a generator?
The generator's neutral is probably floating, so the charger has no valid earth reference. The fix is a correct neutral-earth bond at one point with an electrode and RCD, done by a licensed electrician.

### Can I charge my EV from solar panels during a power cut?
Not with an ordinary on-grid system, which shuts down with the grid. You need a hybrid or off-grid inverter with a battery, and enough backup rating for the charger plus the house.

### Can I charge an electric scooter from an inverter or generator?
The load is small, but permission depends on the brand. Ather's Portable Charger Lite guide says not to use private power generators. Check your own charger's manual.

### Will charging resume by itself when the power returns?
It depends on the car, the charger and how the session was started. App or RFID sessions may need a fresh start. Check the car or app after the supply returns; don't assume it resumed.

### Should a housing society allow EV charging on DG backup?
Only within measured spare capacity, after lifts, pumps and emergency lighting. If there is no automatic load control, a clear "no EV charging on DG" rule with an interlock is safer.

## Planning chargers for a site with power cuts?

Ask your software vendor to show you the grid-to-DG switch on real hardware, not on a slide. Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI.

If you want to discuss DG-aware load control or split billing for your society, office or network, see our [EV charging software development service](https://thetrifusion.in/services/ev-charging-app-development), or call or WhatsApp **+91 63781 33780**.

*This article is general information, not an electrical design. Generator, changeover and earthing work should be done by a licensed electrical contractor.*
