---
title: "7.4 vs 11 vs 22 kW AC EV Charger: Which to Buy in India"
meta_description: "7.4, 11 or 22 kW AC EV charger? Why a 22 kW box often gives 7.2 kW in India: onboard charger, single vs three-phase supply, DISCOM rules."
slug: "ac-ev-charger-7-4-vs-11-vs-22-kw-india"
date: 2026-12-08
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "7.4 kW vs 11 kW vs 22 kW AC EV charger India which to buy (why 22 kW charger gives only 7.2 / 11 kW)"
sources:
  - "https://mvault-cloudfront.mahindra.com/2025/10/10/Owners+Manual/BE6_07Oct2025/BE6_OM.html"
  - "https://www.mahindraelectricsuv.com/faq.html"
  - "https://ev.tatamotors.com/nexon/ev.html"
  - "https://ev.tatamotors.com/curvv/ev.html"
  - "https://www.hyundai.com/in/en/find-a-car/creta-electric/specification"
  - "https://www.hyundai.com/content/dam/hyundai/in/en/data/brochure/cretaelctricbrochure.pdf"
  - "https://www.mgmotor.co.in/vehicles/windsor-ev-electric-car-in-india"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://www.bsesdelhi.com/documents/55701/1198720035/FAQ_updated_03122021.pdf"
  - "https://www.tpadl.com/Editor_UploadedDocuments/Content/TCOS%202021.pdf"
  - "https://rerc.rajasthan.gov.in/Regulations"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
---

# 7.4 kW vs 11 kW vs 22 kW AC EV Charger in India: Which One to Buy

**Short answer:** Buy the AC charger that matches your car's onboard charger and your electricity supply, not the biggest number. Most of the popular Indian EVs we checked publish a 7.2–7.4 kW AC rating, so a 22 kW box gives them about 7.2–7.4 kW. 11 kW helps only three-phase cars on three-phase supply. TheTriFusion explains the maths below.

*By TheTriFusion team · 8 December 2026*

The question comes from two directions. A car owner is choosing between wallboxes, and an operator is deciding which hardware to standardise on for an office, society or fleet site. On the operator side it shows up as sessions on "22 kW" connectors that never go above about 7 kW, which look like a fault in a dashboard. Usually they aren't one. We build [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development), where this has to be explained to drivers in plain numbers. This guide covers the three numbers that decide real AC power, with rules and specs checked against manufacturer pages, the Ministry of Power guidelines and DISCOM supply codes.

## The rule that decides everything

On AC, the wallbox doesn't charge the battery. The car's onboard charger (OBC) does the AC-to-DC conversion, and the session runs at the lowest of three ceilings:

```
 Supply you have        Wallbox rating         Car's onboard charger
 (1-phase or 3-phase,   (7.4 / 11 / 22 kW)     (3.3 / 7.2 / 7.4 / 11 kW,
  sanctioned load)                              1-phase or 3-phase)
        │                      │                         │
        └──────────────┬───────┴─────────────────────────┘
                       ▼
        Real AC power = lowest of the three
        Phases used   = 3 only if supply, charger, cable AND car all support 3
```

The second line is not our simplification. The OCPP 1.6 specification says "The amount of phases used during charging is limited by the capabilities of: The Charge Point, EV and Cable between CP and EV. If any of these 3 is not capable of 3 phase charging, the EV will be charged using 1 phase only" ([OCPP 1.6 specification, Open Charge Alliance; public copy](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

## Where 7.4, 11 and 22 kW come from

The three ratings aren't marketing tiers. They are current limits multiplied by voltage. At India's nominal 230 V phase-to-neutral:

| Wallbox | Supply | Current | Power arithmetic |
|---|---|---|---|
| 7.4 kW | Single-phase | 32 A on one phase | 230 V × 32 A = 7,360 W |
| 11 kW | Three-phase | 16 A on each phase | 3 × 230 V × 16 A = 11,040 W |
| 22 kW | Three-phase | 32 A on each phase | 3 × 230 V × 32 A = 22,080 W |

Two things follow from the table.

1. **There is no 22 kW single-phase home charger.** You'd need about 96 A on one phase, which domestic service can't supply.
2. **A 22 kW charger feeding a single-phase car is a 7.4 kW charger.** The car's OBC connects to one phase, draws up to 32 A from it, and the other two phases carry nothing for that session. Your three-phase supply isn't the problem. The car only uses one phase.

Car makers often write "7.2 kW" for what charger makers call "7.4 kW". Both describe roughly 32 A single-phase charging (Mahindra's manual, for example, lists its 7.2 kW box as 32 A). The difference is the voltage or rounding each maker quotes, not a different class of product.

India's charging guidelines list the same classes. The Ministry of Power's 2024 guidelines list a "Parkbay AC Charge Point (for 3W and 4W — M1 Category)" at "11kW/ 22 kW" against IS-17017-1 for the charger and IS-17017-2-2 for the socket and vehicle inlet. IS-17017-2-2 is India's adoption of IEC 62196-2, the AC plug standard that includes the Type 2 connector used on the cars below. The Light EV AC charge point, which the same table lists for 2W, 3W and 4W (M1), is "Up to 7 kW" ([MoP Guidelines 2024, Annexure I](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). The guideline gives the charger class. Whether a given car can use it depends on the car.

## What the car makers actually publish

We opened each manufacturer's Indian spec page or owner's manual on 8 December 2026. Only Mahindra states the onboard-charger rating outright. The others publish the AC wallbox they sell with the car and the charging time on it. That is the AC rating the maker stands behind, so treat it as the practical ceiling until your owner's manual says otherwise.

| Car (India) | Battery listed | AC rating the maker publishes | Maker's AC time claim | Source |
|---|---|---|---|---|
| Tata Nexon.ev 45 | 46.08 kWh | 7.2 kW AC home wall box (3.3 kW box and 15 A cable also listed); OBC rating not stated | 10–100% in 6 h 36 min on 7.2 kW | [Tata.ev Nexon.ev](https://ev.tatamotors.com/nexon/ev.html) |
| Tata Curvv.ev 55 | 55 kWh | 7.2 kW AC home wall box; OBC rating not stated | 10–100% in 7.6 h | [Tata.ev Curvv.ev](https://ev.tatamotors.com/curvv/ev.html) |
| Hyundai Creta Electric | 42 / 51.4 kWh | Spec page today: 7.4 kW AC fast charger. Launch brochure (Jan 2025): 11 kW wall box. OBC rating not stated | 7.4 kW: 6 h / 7 h 15 min (10–100%). Brochure, 11 kW: 4 h / 4 h 50 min | [Hyundai India spec](https://www.hyundai.com/in/en/find-a-car/creta-electric/specification), [Creta Electric brochure](https://www.hyundai.com/content/dam/hyundai/in/en/data/brochure/cretaelctricbrochure.pdf) |
| MG Windsor EV | 38 / 52.9 kWh | 3.3 kW AC box on some variants, 7.4 kW AC fast charger on others; OBC rating not stated | 0–100% on 7.4 kW: about 6.5 h (38 kWh), about 9.5 h (52.9 kWh) | [MG Windsor EV](https://www.mgmotor.co.in/vehicles/windsor-ev-electric-car-in-india) |
| Mahindra BE 6 | 59 / 79 kWh | **On-board charger 11 kW, liquid cooled.** Wall box options 7.2 kW (32 A) and 11 kW (16 A) | Approximate, start charge not stated. 59 kWh: 6 h (11 kW) / 8.7 h (7.2 kW); 79 kWh: 8 h / 11.7 h | [BE 6 owner's manual](https://mvault-cloudfront.mahindra.com/2025/10/10/Owners+Manual/BE6_07Oct2025/BE6_OM.html) |

Mahindra's FAQ says 7.2 kW and 11.2 kW wall chargers are offered "across the lineup", which includes the XEV 9e ([Mahindra Electric FAQ](https://www.mahindraelectricsuv.com/faq.html)). The manual quotes 11 kW and the FAQ 11.2 kW. That is the same three-phase 16 A class.

We left out models whose current Indian pages we couldn't open, or which didn't state an AC rating. The Tata Punch.ev page, for example, lists DC timings but no AC wallbox figure. None of the cars in the table lists 22 kW AC. Hyundai's two figures for the Creta Electric are a reminder that makers revise these pages, so check the owner's manual for your car. If a dealer offers you a 22 kW wallbox for one of them, ask which part of the car will accept 22 kW.

Two cautions:

- **Variant matters.** MG sells the same Windsor body with a 3.3 kW or a 7.4 kW AC setup. Check the variant you own, not the model name. The same goes for the Creta Electric, where Hyundai has published both a 7.4 kW and an 11 kW home-charging figure.
- **A 3-phase OBC isn't always good at 1-phase.** Mahindra's own table shows the BE 6 charging from a 7.2 kW, 32 A single-phase box, so that car is fine on single-phase. Some three-phase onboard chargers accept less current on a single phase than a dedicated single-phase unit would. If your car has a three-phase OBC, check its single-phase limit in the manual before buying a 7.4 kW box.

## Your supply: single-phase or three-phase is a DISCOM question

An 11 kW or 22 kW charger is only useful on a three-phase connection. Whether you have one, or can get one, depends on your state supply code and your sanctioned load. Two examples:

**Delhi.** Under the classification of supply in Regulation 6(1) of the DERC Supply Code, as reproduced by BSES, loads "upto 10 kW" are supplied single-phase at 230/240 V. Loads "above 10 kW and upto 200 kW/215 kVA" get three-phase, four-wire supply at 400/415 V ([BSES Delhi FAQ](https://www.bsesdelhi.com/documents/55701/1198720035/FAQ_updated_03122021.pdf)). A home already near 10 kW that adds a 7.4 kW charger may cross into three-phase territory anyway.

**Rajasthan.** Regulation 4.1 of the RERC Supply Code 2021 classifies domestic connected load "up to 5 kW" as "LT Single phase or three phase at the option of the consumer". Above 5 kW, with demand up to 50 kVA, it is "LT Three phase". Ajmer Vidyut Vitran Nigam's Terms & Conditions for Supply of Electricity-2021 (order dated 2 March 2021) repeat the same table ([AVVNL T&C 2021, copy hosted by TP Ajmer Distribution, AVVNL's Ajmer city franchisee](https://www.tpadl.com/Editor_UploadedDocuments/Content/TCOS%202021.pdf)). A 7.2 kW charger alone is above 5 kW. The Supply Code has been amended since. The First Amendment (Regulation No. 147, 20 April 2023) substituted sub-regulations 4.4 and 4.5, which deal with three-phase supply in areas without a 24-hour three-phase network and the single-phase option, and later amendments followed in January and March 2026 ([RERC regulations list](https://rerc.rajasthan.gov.in/Regulations)). We could not open the amendment texts themselves, so confirm with your discom (JVVNL in Jaipur, AVVNL in Ajmer, JdVVNL in Jodhpur) which rule applies to your connection before you assume you must convert.

The national rule sits on top of the state rule. The MoP 2024 guidelines say that if home charging "requires more power than the current sanctioned load, the owner will apply to the distribution licensee for seeking increase in the sanction load". Owners may also ask for a separate metered connection with an EV tariff ([MoP Guidelines 2024, clause 15](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)). Mahindra's installation checklist names the same step: "Application to DISCOM for 3 phase connection with enhance load or to install an EV meter" ([BE 6 owner's manual](https://mvault-cloudfront.mahindra.com/2025/10/10/Owners+Manual/BE6_07Oct2025/BE6_OM.html)).

Wiring, RCD type and earthing for the charger circuit are a separate job, covered in our [home EV charger installation guide](https://thetrifusion.in/blog/home-ev-charger-installation-india-load-rcd-earthing). Here we only care which supply you have, because that decides which charger class can work at all.

## Worked examples

The time formula is simple. The power term is where most estimates go wrong.

```
Charging time (h) ≈ Battery (kWh) × (SoC_end − SoC_start) ÷ Effective AC power (kW)

Effective AC power = min(supply limit, wallbox rating, OBC rating) × conversion efficiency
```

We don't assume an efficiency figure. We back it out of the makers' own claims.

### Example 1: Nexon.ev 45 on a 7.2 kW box, and what 22 kW would change

- Energy added, 10% → 100%: 0.90 × 46.08 kWh ≈ 41.5 kWh
- Tata's claim: 6 h 36 min = 6.6 h
- Implied average at the battery: 41.5 ÷ 6.6 ≈ **6.3 kW**

That is about 87% of the 7.2 kW rating. Tata publishes no AC home-charging option above 7.2 kW for this car, so a 22 kW three-phase wallbox should be planned as a 7.2 kW charger for it: the time stays at about 6.6 h and the extra money goes into hardware the car isn't sold to use. Why the average sits below the label (losses, the slower top end) is covered with more OEM examples in our [EV charging time guide](https://thetrifusion.in/blog/ev-charging-time-india-kw-kwh-charging-curve).

### Example 2: Mahindra BE 6 (59 kWh), 7.2 kW vs 11 kW

Mahindra's manual gives approximate times for both boxes. It doesn't state the starting charge, so the averages below assume a full 59 kWh and are upper bounds:

| Wallbox | Time | Implied average (59 kWh ÷ time, at most) |
|---|---|---|
| 7.2 kW, 32 A (single-phase current class) | 8.7 h | ≈ 6.8 kW |
| 11 kW, 16 A per phase, three-phase | 6 h | ≈ 9.8 kW |

The 11 kW box saves about 2.7 hours on a full charge. On the 79 kWh pack the gap is 11.7 h vs 8 h. This is the case where 11 kW is worth having: a car with a three-phase 11 kW OBC, on a three-phase connection, with a driver who regularly needs big top-ups overnight. A 22 kW box would add nothing here either, because the OBC is 11 kW.

### Example 3: Does overnight even need more than 7.4 kW?

Run the numbers on your actual driving. If you add 30–40 kWh a night, a 7.2 kW box finishes in roughly 5–6.5 hours at the ≈6.3 kW average from Example 1. That fits inside a normal night. 11 kW helps when the parking window is short, the battery is large, or the same bay serves more than one car.

## The decision, as a table

| Your situation | Buy | Why |
|---|---|---|
| Single-phase supply, any car | 7.4 kW (32 A) or a 3.3 kW box if load is tight | Nothing above 7.4 kW is possible on one phase |
| Three-phase supply, car with 7.2/7.4 kW single-phase AC rating | 7.4 kW single-phase unit on one phase | A 22 kW unit runs at ≈7.4 kW for this car |
| Three-phase supply, car with 11 kW three-phase OBC (e.g., BE 6) | 11 kW | Matches the OBC: 16 A per phase, a lower per-phase draw than a 32 A single-phase box |
| Three-phase supply, planning to change cars soon | 11 kW, or 22 kW only if the future car is known to accept 22 kW | Buy for a car you can name, not a hypothetical one |
| Society, office or fleet bays with mixed cars | 22 kW-capable hardware is reasonable **only with load management** | Lets three-phase cars draw more when power is free; software caps it when it isn't |

One note on the 11 kW row: at 16 A per phase, a three-phase 11 kW charger loads each phase less than a 32 A single-phase charger loads one phase. On a three-phase home connection that is often the easier box for the DISCOM, not the harder one. The sanctioned-load application still has to cover it.

## When 22 kW actually makes sense: shared and commercial sites

For a home, a 22 kW wallbox almost never pays off with today's Indian line-up. At shared sites the reasoning changes, and the deciding factor is software, not the box.

**1. Phase imbalance is the hidden problem.** Suppose an office installs six 22 kW chargers and six single-phase-OBC cars plug in. If every charger is wired L1-L2-L3 in the same order, all six cars draw 32 A from L1. That is 192 A on one phase while L2 and L3 sit idle. The fix is phase rotation at installation: wire charger 1 as L1-L2-L3, charger 2 as L2-L3-L1, charger 3 as L3-L1-L2, and repeat. Single-phase cars then spread across all three phases.

**2. Tell the software how each charger is wired.** OCPP 1.6 has a configuration key for exactly this, `ConnectorPhaseRotation`, with values such as RST, STR and TRS. R, S and T map to L1, L2 and L3 ([OCPP 1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)). A charging management system that reads it can tell which supply phase a single-phase session is loading. Without it, a load manager balancing "per phase" is guessing.

**3. Cap by phase count, not just kW.** OCPP 1.6 charging profiles carry an optional `numberPhases` field, and the spec says "numberPhases=3 will be assumed unless another number is given". If your software sets a 32 A per-phase limit, assumes three phases and books 22 kW for the session, while the car is single-phase and draws about 7.4 kW, the load budget is off by a factor of three. Good smart-charging logic reads the car's actual draw from meter values and recalculates. We cover the full algorithm in our [EV charger load management guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india).

**4. Size the feeder for what the cars draw, not the nameplate.** Ten 22 kW chargers have a 220 kW nameplate. With mostly 7.2 kW cars, rotated phases and a load manager, the real peak is far lower. That is the case for 22 kW hardware at workplaces: headroom for three-phase cars without paying for a feeder you'll never use. Employer-side policy (who pays, bay sharing, multi-tenant buildings) is in our [workplace EV charging guide](https://thetrifusion.in/blog/workplace-ev-charging-india-office-employer-guide).

```
Site controller (CSMS) view of one 3-phase feeder
 ┌────────────────────────────────────────────┐
 │ Feeder limit per phase: e.g. 100 A         │
 │                                            │
 │ CP1 rot RST  car 1-ph → loads L1  32 A     │
 │ CP2 rot STR  car 1-ph → loads L2  32 A     │
 │ CP3 rot TRS  car 3-ph → L1/L2/L3  16 A ea. │
 │ CP4 rot RST  car 1-ph → loads L1  32 A     │
 │                                            │
 │ L1 = 32+16+32 = 80 A  L2 = 48 A  L3 = 16 A │
 │ → next 1-ph car goes to a TRS/STR charger  │
 └────────────────────────────────────────────┘
```

(The 100 A figure is illustrative. Your limit comes from your sanctioned load and the electrical design.)

## Buyer's checklist before you pay for a wallbox

- [ ] **Car's AC rating:** from the owner's manual or the maker's spec page for your exact variant (3.3, 7.2/7.4 or 11 kW)
- [ ] **Single- or three-phase OBC:** if three-phase, the single-phase current limit too
- [ ] **Your supply:** the phase count and sanctioned load on your electricity bill
- [ ] **DISCOM step needed?** Load enhancement, three-phase conversion or a separate EV-tariff meter ([MoP 2024](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf))
- [ ] **Connector:** Type 2 (covered by IS-17017-2-2) for 11/22 kW parkbay AC
- [ ] **Adjustable current:** can the installer set the wallbox's maximum current (e.g., 16 A instead of 32 A) if load is tight?
- [ ] **Networked or not:** for shared sites, OCPP support and a working `ConnectorPhaseRotation` setting
- [ ] **Next car:** buy above today's car only if you can name a next car that needs it

## FAQ

### Will a 22 kW charger damage my car if the car only supports 7.2 kW?
No. The wallbox advertises the current available, and the car's onboard charger draws only what it is designed for. You lose nothing in safety. You only pay for capacity the car can't use.

### Why does my car show 7 kW on a 22 kW public charger?
Most likely your car's AC onboard charger is the limit. Most cars in our table publish a 7.2–7.4 kW AC home-charging rating, and a single-phase OBC draws from one phase only, so about 7.4 kW is the ceiling. For faster top-ups, use DC.

### Is an 11 kW charger worth it over 7.4 kW in India?
Only if your car has a three-phase 11 kW onboard charger and you have three-phase supply. Mahindra's BE 6 is one such car: 6 h vs 8.7 h for its 59 kWh pack. For a car rated 7.2 kW AC, an 11 kW box adds nothing.

### Can I install a 22 kW charger on single-phase supply?
It can be wired to run in single-phase mode, but then it delivers at most about 7.4 kW. That makes it an expensive 7.4 kW charger. Full 22 kW needs three-phase supply at 32 A per phase and a sanctioned load to match.

### Do I need DISCOM approval for a home EV charger?
If the charger takes you above your sanctioned load, yes. The MoP 2024 guidelines tell home owners to apply to the distribution licensee for a load increase, and they allow a separate metered EV connection. Mahindra's manual also lists DISCOM capacity approval as mandatory.

### Should a housing society install 7.4 kW or 22 kW chargers?
Most societies do well with 7.4 kW bays and smart load sharing, because most resident cars are single-phase. 22 kW hardware makes sense for a few shared bays only if chargers are phase-rotated and a load manager controls them.

### What is IS 17017-2-2?
It is the Indian standard the MoP 2024 guidelines list for the socket and vehicle inlet of the 11/22 kW "Parkbay AC" charge point. It is part of the IS 17017 series for EV conductive charging and is India's adoption of IEC 62196-2, the AC plug-and-inlet standard that includes the Type 2 connector used on the cars in our table. Check the charger's datasheet for compliance with it, and with IS 17017-1 for the charger itself.

## Running a site where "22 kW" keeps showing 7 kW?

That is usually a software problem, not a hardware one. The app should show the car's real AC limit, and the load manager should know which phase each session is on. [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) is our live client: we built its CMS and driver apps on OCPP and OCPI. We build CSMS and driver apps for operators, societies and fleets. WhatsApp or call **+91 63781 33780**, or [ask for a quote](https://thetrifusion.in/services/ev-charging-app-development) with your site layout and charger list.
