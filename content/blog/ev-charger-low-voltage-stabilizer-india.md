---
title: "EV Charger Low Voltage in India: Stabilizer or Fix?"
meta_description: "EV charger slow or tripping on low voltage? India's voltage bands, charger input ranges, an electrician-led test, when a stabilizer helps and OCPP alerts."
slug: "ev-charger-low-voltage-stabilizer-india"
date: "2026-12-14"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charger low voltage problem India / do I need a stabilizer for my EV charger (under-voltage error, slow charging in the evening)"
sources:
  - "https://law.resource.org/pub/in/bis/S05/is.12360.1988.pdf"
  - "https://rerc.rajasthan.gov.in/Uploads/Ombudsman/WEB_MATERIAL_Ombudsman.pdf"
  - "https://rerc.rajasthan.gov.in/Regulations"
  - "https://forumofregulators.gov.in/Data/Reports/Regulation_Model%20Supply%20Code.pdf"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://e4ev.energy/store/wp-content/uploads/2026/07/ExicomSpinAirEVACChargerSpecifications.pdf"
  - "https://bs-ather-jobs-assests.s3.ap-south-1.amazonaws.com/bpa-assests/Ather+Dot+manual+for+Ather+450.pdf"
  - "https://mkp.gem.gov.in/catalog_data/catalog_support_document/21/74/601/CatalogAttrs/SpecificationDocument/2023/7/18/2023_07_18_11_48_18_10kw_and_3-3kw_ac_charger_speci_2023-07-18-11-48-20_c6200bb3b795e60ef288761c14d8ee8e.pdf"
  - "https://knowledge.alfen.com/categories/CAT-00927/KA-01134"
  - "https://havells.com/media/wysiwyg/Brochure-and-pricelist/Consumer_Cables/Catalogue_Havells_Consumer_Cable.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/ocpp/v16/enums.py"
  - "https://www.servostabilizer-india.com/blog/voltage-stabilizer-for-ev-charger/"
---

# EV Charger Low Voltage in India: Do You Need a Stabilizer, or a Fix?

**Short answer:** Have an electrician measure first. In Rajasthan, LT supply should stay within ±6% of 230 V at the point of supply, and many chargers accept a wider range. If it is low at the meter, the DISCOM must fix it. If it drops only inside your wiring, fix the circuit. A stabilizer is a last resort. TheTriFusion builds [EV charging software](https://thetrifusion.in/services/ev-charging-app-development) for charging operators.

*By TheTriFusion team · 14 December 2026*

The question usually arrives as one of three complaints. A 7.2 kW wall box shows about 6 kW in the evening. The charger trips with an "under voltage" light at 8 PM and works fine at 2 AM. Or an electrician has quoted a 10 kVA servo stabilizer "for safety". This guide gives you the numbers to decide, and shows operators how to catch the same problem in their management software.

Any work inside a distribution board is a licensed electrician's job.

## 1. What voltage you are actually entitled to

Two documents set the band.

**The national voltage band.** BIS standard [IS 12360:1988](https://law.resource.org/pub/in/bis/S05/is.12360.1988.pdf), "Voltage Bands for Electrical Installations Including Preferred Voltages and Frequency", as amended, lists 230 V single-phase and 230/400 V three-phase as preferred low-voltage system voltages. It gives a highest system voltage of 253 V and a lowest of 207 V for single-phase (440 V and 360 V line-to-line for three-phase). That is the familiar ±10% band.

**Your state regulator's performance standard.** DISCOMs are held to a tighter band at the point of supply. In Rajasthan, the [RERC (Standards of Performance for Distribution Licensees) Regulations, 2021](https://rerc.rajasthan.gov.in/Uploads/Ombudsman/WEB_MATERIAL_Ombudsman.pdf), listed on the [RERC regulations page](https://rerc.rajasthan.gov.in/Regulations), require voltage "at the point of supply to a consumer" within **+6% and −6% for LT supply** (+6%/−9% for HT). On a 230 V nominal that works out to roughly **216 V to 244 V**. Other states have their own standards-of-performance regulations; check your state commission's version for the exact band.

Two words in that clause matter: **point of supply**. The Forum of Regulators' Model Supply Code describes supply as given "at the outgoing terminal of the licensee" ([clause 6.117](https://forumofregulators.gov.in/Data/Reports/Regulation_Model%20Supply%20Code.pdf)). In practice, treat the DISCOM's responsibility as ending at your meter. Whatever voltage drop happens in the wiring after that point, through your distribution board and the run to the charger, is on your side. That single fact decides who fixes the problem.

### Compensation and timelines (Rajasthan example)

The same RERC regulations set resolution timelines for a voltage complaint, counted from when the consumer reports it:

| What the fix needs | Time limit in RERC SoP 2021 |
|---|---|
| No network upgrade | 2 working days |
| LT line upgrade or transformer capacity increase | 15 days |
| New distribution transformer substation | 60 days |
| New or augmented 33/11 kV substation | 120 days |

If the licensee misses the standard, Schedule-II lists compensation of **Rs. 150 for an LT consumer** (Rs. 450 for HT) for voltage variation, and regulation 8.6 says the compensation claim must be filed within 60 days of the complaint being resolved. The amount is small, but a written complaint creates a record.

## 2. What your charger and car will accept

Input ranges vary a lot between products, so read the datasheet of the exact unit installed. Some published examples:

| Equipment | Stated input range | What it means for you | Source |
|---|---|---|---|
| Exicom Spin Air AC charger | 90–270 V AC single-phase; 160–460 V three-phase. Lists under/over-voltage protection | Very wide; low voltage is more likely to slow the car than trip the wall box | [Exicom spec sheet](https://e4ev.energy/store/wp-content/uploads/2026/07/ExicomSpinAirEVACChargerSpecifications.pdf) |
| Ather Dot home charging point | 185–275 V AC single-phase | Works across the RERC band with margin; trouble begins below 185 V | [Ather Dot manual](https://bs-ather-jobs-assests.s3.ap-south-1.amazonaws.com/bpa-assests/Ather+Dot+manual+for+Ather+450.pdf) |
| Bharat AC-001 type charger (3 × 3.3 kW), seller spec sheet on GeM | 200–240 V AC input (3.3 kW); 380–440 V AC three-phase input (10 kW model); lists under-voltage protection | Narrower: a high-side swell above 240 V may matter as much as a sag | [GeM specification document](https://mkp.gem.gov.in/catalog_data/catalog_support_document/21/74/601/CatalogAttrs/SpecificationDocument/2023/7/18/2023_07_18_11_48_18_10kw_and_3-3kw_ac_charger_speci_2023-07-18-11-48-20_c6200bb3b795e60ef288761c14d8ee8e.pdf) |

The wall box is only half of it. With AC charging, the car's on-board charger does the conversion, and it has its own limits. Alfen, a European charger maker, notes in its [undervoltage troubleshooting guide](https://knowledge.alfen.com/categories/CAT-00927/KA-01134) that a number of vehicle brands may stop charging if the voltage is too low. If the charger log shows no fault but the car stops, check the car's manual too.

## 3. Why low voltage means slow charging, even without a fault

An AC charger tells the car the maximum current it may draw, through the control pilot signal. The car then draws up to that current. Power is roughly voltage × current, so at a fixed current limit, lower voltage means lower power:

| Supply at the charger | Power at a 32 A limit (single-phase) | Change vs 230 V |
|---|---|---|
| 244 V (top of RERC band) | ≈ 7.8 kW | +6% |
| 230 V (nominal) | ≈ 7.4 kW | — |
| 216 V (bottom of RERC band) | ≈ 6.9 kW | −6% |
| 207 V (IS 12360 lowest) | ≈ 6.6 kW | −10% |
| 190 V | ≈ 6.1 kW | −17% |

This is arithmetic, not a measured result for any specific car. Real power is a little lower again because of on-board charger losses. The point holds, though: a "7.2 kW" charger showing 6.3–6.6 kW in the evening may be working correctly. Before you call it a fault, have an electrician check what voltage it is seeing.

## 4. The measure-first test (for a qualified electrician)

Most bad stabilizer purchases skip this step. Ask a qualified electrician to take two readings at two places, under two conditions. Do not open the meter enclosure, the distribution board or the charger yourself: these are live mains terminals. A charger app or OCPP back end that shows live voltage can add useful readings without anyone opening a panel.

```text
                 Reading A                      Reading B
DISCOM ──► [Energy meter] ──► [DB / MCB-RCD] ──────────────► [EV charger]
             (point of supply)       your wiring (run length L)

Ask the electrician to take A and B twice:
  1. Idle   – car not charging
  2. Loaded – car charging at full current, ideally 7–10 PM
```

Then read the result off this table:

| Pattern | Most likely cause | Who fixes it |
|---|---|---|
| A is low (below the state band) even at idle, worst in the evening | Overloaded distribution transformer or long LT line | DISCOM: file a voltage complaint and keep the complaint number |
| A is fine, B sags a lot more than A when the car charges | Undersized or long cable, loose terminal, tired MCB contacts | A qualified electrician: re-terminate, upsize the cable, shorten the run |
| A sags heavily only while the car charges, other heavy loads off | High source impedance: a weak service cable or a crowded transformer | Ask the DISCOM to check the service line; consider charging at a lower current |
| On three-phase, one phase is low and another reads high | Unbalanced loads across phases, or a neutral fault | Urgent electrician check (see section 6) |
| Voltage is fine at both points, car still stops | Car-side or charger-side issue | Charger and car service, not the supply |

### Why "B minus A" matters

Cable resistance is published data. Havells' [consumer cable catalogue](https://havells.com/media/wysiwyg/Brochure-and-pricelist/Consumer_Cables/Catalogue_Havells_Consumer_Cable.pdf) lists maximum conductor resistance at 20 °C of 4.95 Ω/km for 4 mm² and 3.30 Ω/km for 6 mm² flexible copper. A single-phase circuit has two conductors (line and neutral), so a 30 m run means 60 m of copper:

- 4 mm²: 0.060 km × 4.95 Ω/km ≈ 0.30 Ω → at 32 A, about **9.5 V** drop
- 6 mm²: 0.060 km × 3.30 Ω/km ≈ 0.20 Ω → at 32 A, about **6.3 V** drop

Warm cable and every terminal add a little more. If B is 15–20 V below A on a 30 m run, the cable alone does not explain it. Have the electrician check for a loose or heat-discoloured termination before you buy anything. Our [home EV charger installation guide](https://thetrifusion.in/blog/home-ev-charger-installation-india-load-rcd-earthing) has a voltage-drop table by cable length and size, plus RCD choice. Here the cable maths is only a diagnostic.

## 5. Stabilizer: when it is reasonable and when it is the wrong fix

Even stabilizer sellers do not claim every home needs one. [Servo Stabilizer India](https://www.servostabilizer-india.com/blog/voltage-stabilizer-for-ev-charger/), a stabilizer maker, writes that many homes do not, if voltage stays roughly between 200 V and 250 V. It suggests considering one if voltage regularly drops below about 180 V or rises above about 270 V. Its sizing rule of thumb is charger kW plus about 25% (for example, 10 kVA for a 7.4 kW single-phase charger).

Combining that guidance with the regulatory picture above:

**A stabilizer is the wrong fix when:**
- Reading A is below your state's band. That is a DISCOM obligation with a legal timeline. A stabilizer hides the evidence and pulls more current from an already weak line to make up the voltage.
- B sags far more than A. The problem is your wiring. A stabilizer downstream cannot repair a hot terminal, and one placed upstream adds another set of connections.
- The car stops but voltage is normal. The supply is not the cause.

**A stabilizer can be reasonable when:**
- Your DISCOM complaint is logged and the remedy is a new transformer or substation (60–120 days under the Rajasthan timelines), and you need to charge in the meantime.
- You are in a rural or line-end location where the measured voltage regularly falls below your charger's or car's stated minimum.

**If you do fit one, insist on these:**
- An output rating above the charger's maximum draw, plus margin, and an input range that covers your measured low.
- An output voltage within the charger's datasheet range at all input points, not just at nominal.
- Correct earth continuity through the installation, checked by the electrician. CEA's 2023 safety regulations require an earth continuity monitoring system that disconnects supply if the vehicle earth connection becomes ineffective (reg. 125(3)). The stabilizer must not defeat it.
- A dedicated circuit kept intact. The [CEA (Measures relating to Safety and Electric Supply) Regulations, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf) require each charging point to be fed by its own sub-circuit protected by an overcurrent device on a switchboard (reg. 125(1)). They also bar extension cords, adaptors and portable socket outlets for EV charging (reg. 124(3), (4), (6)). A stabilizer that connects to the charger through a plug and socket is exactly the kind of arrangement to avoid. Have it hard-wired into the dedicated circuit by a licensed electrical contractor.
- Written confirmation from the charger maker. Warranty terms on input conditions vary, so ask before you install, not after a failure.

A practical middle path many owners miss: **charge at a lower current.** Most wall boxes and apps let you cap the current. Dropping from 32 A to 16 A halves the cable drop (ΔV = I × R) and eases the load on a weak line. On an overnight charge you may not lose anything that matters.

## 6. Three-phase sites: imbalance and neutral faults

Three-phase supply is 400 V between phases and 230 V from each phase to neutral. Two failure modes show up on EV sites:

- **Phase imbalance.** A society or office puts several single-phase 3.3 kW or 7.4 kW chargers on the same phase. That phase sags while the others look healthy. Spreading chargers across phases, or using load management that knows each charger's phase, fixes this without new hardware. The Model Supply Code for DISCOMs requires 3-phase HT and EHT consumers to balance their load so that the difference in loading between phases does not exceed 5% of the average ([Forum of Regulators, Model Supply Code, clause 5.6](https://forumofregulators.gov.in/Data/Reports/Regulation_Model%20Supply%20Code.pdf)). That clause does not bind an LT home, but the engineering logic is the same.
- **Loose or broken neutral.** If the neutral connection fails on a four-wire supply, the phase-to-neutral voltages are no longer held near 230 V. Lightly loaded phases can swing well above it, towards the 400 V line-to-line value. That is an over-voltage event, and it can damage electronics. If one phase reads high while another reads low, stop charging, switch off the chargers at their isolator or breaker if you can do so safely, and call a qualified electrician. Do not touch the wiring or neutral connections. A stabilizer is not the answer here. CEA's reg. 124(15) requires four-core cable for three-phase charging points.

## 7. For CPOs and society operators: catch voltage problems in the CMS

At a public or shared site, the driver only sees "charging slow" or "charger faulted". Your back end can see far more, and OCPP already has the fields. In OCPP 1.6J ([enumerations in the open-source mobilityhouse/ocpp library](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/ocpp/v16/enums.py)):

- **StatusNotification** carries `errorCode` values including `UnderVoltage` and `OverVoltage`, plus a free-text `vendorErrorCode`.
- **MeterValues** can carry the `Voltage` measurand with a `phase` attribute (`L1-N`, `L2-N`, `L3-N`, `L1-L2` and so on).
- The configuration key `MeterValuesSampledData` controls which measurands a charger sends during a session. Voltage is often not in the default set, so add it with ChangeConfiguration if the charger supports it.

A simple rule set we would put in a CMS:

```text
for each site, every 15 min:
  v_idle  = median Voltage(L-N) from chargers not in a session
  v_load  = min Voltage(L-N) from chargers in a session
  if v_idle < band_low (state SoP, e.g. 230 V × 0.94):
      raise SUPPLY_LOW  → attach 7-day trend, prompt DISCOM complaint
  elif (v_idle - v_load) > drop_limit for one charger only:
      raise CIRCUIT_DROP → create maintenance ticket for that charger's feeder
  if any phase > band_high and another phase < band_low:
      raise NEUTRAL_SUSPECT → urgent alert, suggest remote stop on site
  count UnderVoltage/OverVoltage StatusNotifications per charger per day
```

Three things make this useful in practice:

1. **Evidence for the DISCOM.** A voltage trend from the charger, with timestamps, is far more persuasive with a junior engineer than "voltage is low in the evening". Under a standards-of-performance regulation, it also helps you track the resolution timeline.
2. **Honest driver messaging.** If the site is known to be in SUPPLY_LOW, the app can say "charging at reduced power due to grid voltage" rather than leave the driver to suspect a broken charger.
3. **Smarter load management.** If you know which phase each charger sits on, the smart-charging engine can lower current on the sagging phase first. Our earlier posts cover [OCPP fault codes and remote diagnostics](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) and a [preventive maintenance and AMC checklist](https://thetrifusion.in/blog/ev-charger-amc-maintenance-checklist-india) that this telemetry feeds into.

Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI. Voltage alerting like the above is a feature an operator can specify when scoping a CMS.

## 8. Quick checklist

- [ ] Datasheet input range noted for the charger **and** the car's on-board charger
- [ ] Voltage measured by a qualified electrician at the meter and at the charger, idle and while charging, in the evening peak
- [ ] Reading at the meter compared with your state's SoP band (Rajasthan LT: ±6% of 230 V)
- [ ] DISCOM complaint filed with a reference number if the meter reading is out of band
- [ ] Terminations in the DB and charger checked and re-torqued by an electrician if the drop between meter and charger is large
- [ ] Charge current capped temporarily if the line is weak
- [ ] Stabilizer considered only after the above, sized and installed without breaking the dedicated circuit or earth continuity
- [ ] For CPOs: Voltage in MeterValuesSampledData, UnderVoltage/OverVoltage counts on the dashboard, per-phase mapping of every charger

## FAQ

### Is 210 V okay for an EV charger?
It is inside the IS 12360 band (207–253 V) but below the Rajasthan LT performance band, which bottoms out near 216 V. All three chargers in the table above accept 210 V, so expect slower charging rather than a trip, but check your own charger's datasheet. If the reading is at your meter, you can file a voltage complaint with your DISCOM.

### Do I need a stabilizer for a 7.2 kW home charger?
Usually not. Have an electrician measure first. If the meter voltage is low, that is a DISCOM issue with a regulated timeline. If only the charger voltage is low, fix the wiring. A stabilizer makes sense mainly as a stop-gap when the measured voltage is below your charger's or car's stated minimum and the DISCOM fix will take months.

### Why does my EV charge slower in the evening?
Evening is peak load on local transformers, so voltage dips. At a fixed current limit, charging power falls in proportion to voltage. A 32 A charger gives about 7.4 kW at 230 V but about 6.6 kW at 207 V.

### What does an "UnderVoltage" error on a public charger mean?
In OCPP 1.6, `UnderVoltage` is a standard error code the charger reports to its management system. It means the charger measured supply voltage below its own limit, so the problem is usually on the supply side, not your car. Try another charger at the site, or report it in the operator's app.

### Can low voltage damage my EV?
The chargers in the table above list under-voltage protection, which stops the session rather than letting it run out of range. The bigger risk on three-phase supply is over-voltage from a neutral fault, which can push phase voltages towards 400 V. If one phase reads high and another low, stop charging and call a qualified electrician.

### How do I complain about low voltage in Rajasthan?
Register a complaint with your DISCOM (for Jaipur, JVVNL) through its customer care channels and keep the complaint number. Under RERC's 2021 standards of performance, a voltage problem that needs no network upgrade should be fixed within 2 working days, with longer limits where a transformer or substation is needed.

### Will a stabilizer void my charger warranty?
It depends on the maker's terms, which we have not seen standardised. Ask the charger maker in writing before you install one.

## Talk to us

If you run chargers and want your CMS to flag supply problems before drivers do, or you are scoping a charging app for a society, fleet or CPO network, message us on WhatsApp or call **+91 63781 33780**. You can also request a quote on the [EV charging app development page](https://thetrifusion.in/services/ev-charging-app-development).
