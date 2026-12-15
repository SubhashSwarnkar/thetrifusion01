---
title: "Portable EV Charger on a 15A Socket: India Safety Guide"
meta_description: "Charging an EV from a 15A socket in India? How Mode 2 portable chargers work, why plugs overheat, earth faults, extension-cord rules and a checklist."
slug: "portable-ev-charger-15a-socket-india-safety"
date: "2026-12-15"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "portable EV charger India / 15 amp socket for EV charging (is it safe, plug heating, earth fault, extension cord)"
sources:
  - "https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf"
  - "https://webstore.iec.ch/en/publication/66220"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf"
  - "https://law.resource.org/pub/in/bis/S05/is.1293.2005.pdf"
  - "https://evb.com/wp-content/uploads/2024/01/Portable-EV-Charger-Manual-EVB-2024.01.04.pdf"
  - "https://www.team-bhp.com/news/diy-how-tackle-earthing-issue-your-portable-ev-chargers"
  - "https://www.allaboutcircuits.com/technical-articles/four-ev-charging-modes-iec61851-standard/"
---

# Portable EV Charger on a 15A Socket: What Makes It Safe in India

**Short answer:** A portable EV charger (the "charging gun" that plugs into a 15A/16A wall socket) is a Mode 2 charger with its own leakage and earth protection in the control box. It is safe only on a dedicated, well-earthed socket in good condition, without extension cords or adaptors. TheTriFusion explains what to check and why.

Many electric cars in India come with, or offer, a portable charger, used at home before a wallbox goes in or at a hotel on a road trip. It is also easy to misuse: old sockets, extension reels, earth checks switched off.

We build [EV charging management software and driver apps](https://thetrifusion.in/services/ev-charging-app-development) for operators. This guide explains, in engineering terms, what the portable charger's control box is doing and why the socket matters more than the charger.

## What "Mode 2" means, and what is inside the box

IEC 61851-1 defines four charging modes. Mode 2 is the one that uses an ordinary household or industrial socket, with a control and protection unit built into the cable itself. That unit can monitor the protective earth connection and provides over-current and over-temperature protection, and it signals to the car how much current it may draw ([All About Circuits, on IEC 61851 modes](https://www.allaboutcircuits.com/technical-articles/four-ev-charging-modes-iec61851-standard/)).

The international product standard for that in-cable unit is **IEC 62752**, "In-cable control and protection device (IC-CPD) for mode 2 charging of electric road vehicles". Its scope is a portable device that detects residual (leakage) current, compares it with a trip threshold, and opens the circuit when the threshold is exceeded ([IEC webstore](https://webstore.iec.ch/en/publication/66220)).

The chain looks like this:

```
Wall socket (IS 1293, up to 16 A)
   │   ← heat is generated here first: pins, socket contacts, socket wiring
Household plug  [temperature sensor in newer designs]
   │
IC-CPD control box
   ├─ residual-current (leakage) detection and trip relay
   ├─ protective-earth presence check
   ├─ over-current, over/under-voltage, over-temperature checks
   └─ control pilot (CP) signal → tells the car its current limit
   │
Charging cable → Type 2 connector → car's on-board charger → battery
```

Two points from this chain matter for everything below:

1. **The box protects the cable and the car side. It cannot fix the wall side.** It can trip on leakage and refuse to start without earth, but it cannot cool a loose socket terminal inside your wall.
2. **The car does the charging.** The portable unit is a smart switch with safety logic. It does not convert AC to DC; the on-board charger does. That is why a portable charger is slow: it is capped by the socket's rating, not by the car.

### What changed in IEC 62752:2024

The second edition, published on 27 March 2024, added a requirement for a **mandatory control device that detects the temperature of the current-carrying parts in the household plug**, with a new test clause for it ([IEC 62752:2024](https://webstore.iec.ch/en/publication/66220)). The standards body, in other words, now treats plug heating as a known failure mode that the device itself must watch for. Older or cheaper units built to the 2016 edition may not have that sensor. When you compare portable chargers, ask the seller which edition of IEC 62752 the unit is tested to and whether the plug has a temperature sensor.

## The socket: what "15A" really means in India

The socket most people call a "15 amp power socket" falls under **IS 1293:2005**, which covers plugs and socket-outlets up to 250 V and up to 16 A for household and similar use ([BIS IS 1293, via law.resource.org](https://law.resource.org/pub/in/bis/S05/is.1293.2005.pdf)). At 230 V, 16 A is about 3.7 kW, and 15 A is about 3.45 kW. That is the ceiling for any portable charger on such a socket, which is why these units are often sold as "3.3 kW".

The problem is not the rating; it is **duration**. A geyser on the same socket runs for 20 minutes. An EV charger draws close to full current for six, ten or more hours. Tata's Nexon.ev owner's manual says it plainly: the socket used for EV charging and its wiring "should be able to supply 15A dedicated load continuously" ([Tata Nexon.ev owner's manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf)).

### Why plugs and sockets melt: a worked example

Heat in a contact is roughly current squared times contact resistance (P = I²R). The current is fixed by the charger, so the only variable is the resistance of the connection. The figures below are illustrative, to show the scale, not measurements of any particular socket:

| Contact condition (illustrative) | Contact resistance | Heat at 15 A (I²R) |
| --- | --- | --- |
| New, tight socket and plug | 5 mΩ | about 1.1 W |
| Slightly worn, plug a little loose | 20 mΩ | about 4.5 W |
| Worn spring contacts, discoloured pins | 50 mΩ | about 11 W |
| Loose screw terminal behind the socket | 100 mΩ | about 22 W |

Twenty watts sounds small until you remember it is concentrated in a few square millimetres of brass inside a plastic housing, for eight hours. That is enough to soften the plastic, which loosens the contact further, which raises the resistance: a runaway. It is also why the problem often appears weeks after installation, not on day one.

Tata's guidance matches this: the gun or couplers "may feel warm" in normal use, but if either "feels hot during charging, unplug the gun and have a qualified electrician inspect the connections before you continue charging" ([Tata manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf)). Warm is normal. Hot is a wiring problem.

## Extension cords, power strips and adaptors

This is the single most common mistake, and the rules are unambiguous.

- **CEA rules for charging stations.** The Central Electricity Authority (Measures relating to Safety and Electric Supply) Regulations, 2023 say a cord extension set or second supply lead "shall not be used in addition to the supply lead" for connecting the vehicle, that no adaptor shall be used to connect a vehicle connector to a vehicle inlet, and that "portable socket outlets shall not be permitted for electric vehicle charging" (regulation 124(3), (4) and (6), [CEA 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)). These are written for charging stations; we treat them as the safety baseline for any charging point.
- **Car makers say the same.** Tata's manual says "DO NOT plug into a power strip", warns that a separate extension cable such as a reel or an uncertified cable "may cause abnormalities of electrical outlets, leading to fire or explosion", and separately says not to use an extension cord with the trickle charger ([Tata manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf)).
- **Charger makers say the same.** A typical Mode 2 unit manual, EVB's, lists "Do not use extra wires or adapters" in its safety notes ([EVB portable charger manual](https://evb.com/wp-content/uploads/2024/01/Portable-EV-Charger-Manual-EVB-2024.01.04.pdf)).

Why extensions are worse than they look: every extra plug-socket pair adds another contact that can heat up, cheap reels use thinner conductors than the charger's own lead (EVB's EU-plug version, for comparison, uses a 2.5 mm² three-core lead), and a coiled reel cannot shed heat. An extension also lengthens the protective-earth path, which brings us to the most misunderstood error.

## Earth fault and "won't start" errors

A Mode 2 charger checks for a working protective earth before it closes its relay. CEA's rules for charging stations require an earth-continuity monitoring system that disconnects supply if the earthing connection to the vehicle becomes ineffective (regulation 125(3), [CEA 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)). So when a portable charger refuses to start, or shows a ground/earth fault LED, it is usually telling the truth about the socket.

Common causes:

- No earth wire at the socket at all (common in older wiring and some temporary connections).
- Earth wire present but connected to a poor or dried-out earth pit. Tata's manual includes earth-pit maintenance in its normal-charging precautions: add water and salt to the pits at intervals and check the electrodes annually ([Tata manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf)).
- Neutral and earth problems upstream, such as a loose neutral, which can show up as an earth fault on sensitive equipment.
- Long extension leads, which add resistance to the earth path.

Owners on road trips run into this. A Team-BHP member described slow-charging problems "at all the places I've booked in inner parts of Maharashtra, which is due to improper earthing", and built a portable kit with a 20 m cable and spare sockets as a workaround ([Team-BHP](https://www.team-bhp.com/news/diy-how-tackle-earthing-issue-your-portable-ev-chargers)). The experience is real and common. The workaround, though, is an extension set, which the CEA regulation above does not allow at charging points and which car makers warn against. The fix that holds up is a dedicated, properly earthed socket at the place you charge regularly.

### The "turn off ground detection" setting

Some portable chargers sold online let you bypass the earth check. EVB's manual, for example, has sections titled "How to set temporarily charging when the socket without ground wire" and "Permanently turn off the ground detection setting" ([EVB manual](https://evb.com/wp-content/uploads/2024/01/Portable-EV-Charger-Manual-EVB-2024.01.04.pdf)). The same manual also says the product "must be well grounded when using".

Do not use that setting. Without earth, a fault to the car's body has no low-resistance path back, so the leakage protection may not see it until current flows through a person touching the car. The earth check is the feature that makes a portable charger acceptable on a household socket in the first place. If a charger will not start at a socket, treat that as a finding about the socket.

## Portable charger vs wallbox: choosing honestly

| Question | Mode 2 portable on 15A/16A socket | Mode 3 AC wallbox (3.3 kW or 7.2 kW class) |
| --- | --- | --- |
| Where the protection sits | In the cable's control box (IEC 62752) | In the wall unit plus a dedicated breaker and RCD at the board |
| Power ceiling | About 3.45–3.7 kW at 230 V | Set by the wallbox and supply; 7.2 kW class is common for cars |
| Weak point | The household socket and its wiring | Installation quality (cable size, RCD type, earthing) |
| Extension cords | Avoid (barred at charging stations by CEA reg. 124(3), our safety baseline for home use; OEM manuals warn against them) | Not applicable, fixed wiring |
| Good fit | Low daily running, occasional charging, backup on trips | Daily overnight charging, higher running, society parking |
| Smart features | Some offer current selection and timers | App control, scheduling, metering, OCPP on many models |

Many portable units let you choose a lower current. EVB's unit, for instance, is rated for selectable 8/10/13/16 A ([EVB manual](https://evb.com/wp-content/uploads/2024/01/Portable-EV-Charger-Manual-EVB-2024.01.04.pdf)). On a socket you do not fully trust, such as at a relative's house, a hotel or a farmhouse, choosing a lower current cuts the I²R heat sharply: dropping from 16 A to 10 A cuts contact heat by more than half. It does not make a bad socket safe, but it reduces the margin you are spending.

If you are moving from a portable unit to a wallbox, our [home EV charger installation guide](https://thetrifusion.in/blog/home-ev-charger-installation-india-load-rcd-earthing) covers sanctioned load, cable sizing and RCD types. If your charging slows down in the evening, see our explainer on [low voltage and stabilizers for EV chargers](https://thetrifusion.in/blog/ev-charger-low-voltage-stabilizer-india).

## Before-you-plug checklist (home, hotel, relative's house)

- [ ] **Dedicated socket.** Nothing else on it; ideally its own circuit and breaker (CEA reg. 125(1) requires a dedicated, over-current-protected sub-circuit for each charging point at charging stations; the same is good practice at home).
- [ ] **Socket condition.** No discolouration, no burn marks, plug grips firmly. Loose = high resistance = heat.
- [ ] **Earth present.** If the charger shows an earth/ground fault, stop. Do not bypass it.
- [ ] **No extension, no multi-plug, no adaptor.** Plug the charger straight into the wall.
- [ ] **Socket height and cable run.** CEA's charging-station rules put socket-outlets at least 800 mm above finished ground and limit the charging-point-to-vehicle distance to 5 m (reg. 124(2) and (5)). Keep the control box off wet floors.
- [ ] **Dry hands, dry connectors.** Tata's manual asks you to make sure the socket, gun and port are dry, and to switch the source off before plugging in ([Tata manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/nexon-ev-owner-manual.pdf)).
- [ ] **Touch test after 30–45 minutes.** Warm is normal; hot means stop and call an electrician.
- [ ] **Reduce current on unknown sockets** if your charger allows it.
- [ ] **Watch for trips.** Tata says the RCBO should stay on and the gun should show no red error LEDs; if it trips or errors repeatedly, contact the service centre.

## Societies and shared parking: where software helps

In apartments, the portable charger usually ends up plugged into a common-area socket. That raises two problems a committee cannot solve with a notice board: whether that socket was ever wired for hours of continuous 15 A load, and who pays for the units. The 2024 Ministry of Power guidelines allow home charging on an existing connection, with domestic rates applying at home ([MoP Guidelines 2024, via BEE](https://beeindia.gov.in/WriteReadData/L45218/2841453721548450.pdf)), but a common-area meter belongs to everyone.

The cleaner pattern is a dedicated, metered charging point per bay or a shared Mode 3 charger, with sessions tied to a resident via app or RFID and billed per kWh. Our guide to [EV chargers in housing societies](https://thetrifusion.in/blog/ev-charger-housing-society-india-rwa-noc-metering-billing) covers the RWA NOC, metering and billing side. On the software side, this is what a charging management system does: it starts and stops sessions per user, records energy from the meter, flags faults such as earth errors or over-temperature as readable alerts instead of a blinking LED, and produces a monthly bill. Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — CMS + driver apps — OCPP and OCPI.

## FAQ

### Is a 15A socket enough for daily EV charging?

It is enough for low daily running if the car can stay plugged in overnight. At 230 V, a 15A socket caps the charger at about 3.45 kW, so a large battery charged from low will take most of a day. The socket must handle 15 A continuously, as Tata's Nexon.ev manual specifies, which usually means a dedicated circuit.

### Can I use an extension cord with a portable EV charger?

No. CEA's 2023 rules for EV charging stations bar cord extension sets, adaptors and portable socket outlets at charging points, and we treat them as the safety baseline for home charging too. Tata's owner's manual warns against power strips and extension reels. Each extra joint adds heat and a longer earth path.

### Why does my portable EV charger show an earth fault at some places?

The charger checks for a working protective earth before it starts. An earth fault usually means the socket has no earth wire, a poor earth pit, or a neutral problem upstream. It is a warning about the socket, so get it checked rather than forcing a charge.

### Is it safe to turn off ground detection on my portable charger?

No. Some chargers sold online offer the setting, but without earth a fault on the car body may go undetected until someone touches the car. Even the manual that offers the setting says the unit must be well grounded when in use.

### Why does the plug of my EV charger get hot?

Heat at the plug comes from resistance in the contact: a worn socket, a loose plug or a loose screw terminal. Because the charger draws high current for hours, small resistances turn into real heat. Warm is normal; hot means unplug and have an electrician inspect the socket.

### Which standard should a portable EV charger meet?

Look for IEC 62752 for the in-cable control and protection device. The 2024 edition requires a temperature-sensing device for the household plug. In India, ask the seller for the test report and check it covers the exact model.

### Can I charge from my housing society's common socket?

Only with the society's permission and a socket wired for continuous load. Common-area electricity is shared, so a metered charging point with per-resident billing avoids disputes and makes it clear who pays.

## Planning a charging network or society charging app?

If you run chargers, manage a fleet or are building a charging product, we can help with the software side: OCPP charger integration, fault alerts, metering and billing, and driver apps. See our [EV charging app and CMS development service](https://thetrifusion.in/services/ev-charging-app-development), message us on WhatsApp or call **+91 63781 33780** for a written scope and quote.

*TheTriFusion team, Jaipur. Published 15 December 2026.*
