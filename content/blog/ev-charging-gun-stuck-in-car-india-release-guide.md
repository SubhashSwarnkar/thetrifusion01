---
title: "EV Charging Gun Stuck in Car? India Release Guide"
meta_description: "Charging gun stuck in your EV? Why the lock sits in the car on CCS2, what Tata, Mahindra and MG manuals say, and what a CPO can unlock over OCPP."
slug: "ev-charging-gun-stuck-in-car-india-release-guide"
date: "2026-12-11"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
target_query: "EV charging gun stuck in car India / Nexon EV charger not coming out (how to release a locked charging connector safely)"
sources:
  - "https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/tiago-ev-owner-manual.pdf"
  - "https://tata.cars/content/dam/tml/pv/general/service/owners-manual/pdf/nexon/Nexon_EV.pdf"
  - "https://www.mahindraelectricsuv.com/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwf0befeef/OwnerManual/XEV_9e_HTML/XEV9e-OM.html"
  - "https://s7ap1.scene7.com/is/content/mgmotor/mgmotor/documents/MG%20Windsor%20EV%20Owners%20Manual.pdf"
  - "https://www.te.com/en/products/connectors/automotive-connectors/intersection/amp-charging-inlet-actuators.html"
  - "https://www.digikey.com/en/articles/use-ccs-connectors-to-simplify-the-implementation-of-safe-ev-fast-charging-systems"
  - "https://www.ti.com/lit/ug/tidufe6a/tidufe6a.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf"
  - "https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf"
  - "https://www.team-bhp.com/news/nexon-ev-how-i-solved-very-common-charging-port-related-issue"
  - "https://www.team-bhp.com/news/charging-gun-got-stuck-when-fast-charging-ev-how-i-managed-free-it"
---

# EV Charging Gun Stuck in Your Car? How to Release It Safely in India

**Short answer:** A stuck charging gun is usually held by a motorised lock inside the car's charging inlet, not by the charger. Stop the session, wait for the unlock delay, and use the car's unlock control. Manual release differs by model: Mahindra documents one, Nexon EV says none is user-available. TheTriFusion builds the [EV charging software](https://thetrifusion.in/services/ev-charging-app-development) operators use to help.

*By TheTriFusion team · 11 December 2026*

Google's India suggestions show the problem by model: "nexon ev charger not coming out", "tiago ev charging gun stuck", "mg windsor charging gun stuck". Drivers tend to blame the charger, because the gun belongs to the charger. On CCS2 cars, the part that refuses to let go is usually on the vehicle side. That changes what you should try, and what an operator's [charging management software](https://thetrifusion.in/services/ev-charging-app-development) can do remotely.

This guide separates the two locks, compares four Indian owner manuals, and explains what the OCPP "unlock connector" command can and cannot free. If charging also failed or payment was taken without charging, our [public charger troubleshooting guide](https://thetrifusion.in/blog/ev-charger-not-working-india-payment-deducted-troubleshooting) covers those symptoms.

## Two locks, two owners: where the gun is actually held

A charging connection can be retained in two places:

1. **The latch on the gun handle.** Many CCS2 and Type 2 plugs have a mechanical latch or button on the handle.
2. **The locking pin in the vehicle inlet.** On Type 2 and CCS2 cars, a small actuator bolted to the car's charging inlet drives a pin that holds the plug in place.

TE Connectivity, which builds these actuators for car makers, describes them as devices that "lock the charging station's connector plug into the inlet, preventing the plug from being removed from the vehicle accidentally or by force during a charging cycle". The actuator drives "a hardened locking pin" and gives "clear electrical feedback" on its position. TE lists an operating range of 9 to 16 V DC and a blocking force of at least 150 N ([TE Connectivity](https://www.te.com/en/products/connectors/automotive-connectors/intersection/amp-charging-inlet-actuators.html)). DigiKey's CCS overview says that in Type 2 connectors "locking is accomplished using an electromagnetically activated metal bolt", and the caption to its figure places that bolt in the CCS vehicle inlet ([DigiKey](https://www.digikey.com/en/articles/use-ccs-connectors-to-simplify-the-implementation-of-safe-ev-fast-charging-systems)). A Texas Instruments charger reference design is explicit: "For CCS1, CCS2, and NACS the lock mechanism is located in the charging inlet", while for GB/T and CHAdeMO it sits in the plug and the charger controls it ([TI](https://www.ti.com/lit/ug/tidufe6a/tidufe6a.pdf)). This guide covers CCS2 and Type 2.

TE also lists a "manual service unlock" on its actuators. Whether a car maker gives owners access to one is model-specific, which is why the manuals below disagree.

So pressing the button on the gun handle releases the gun's own latch, but not the pin in the car. A charger can stop delivering power while the car still holds its pin.

A second lock matters in one case. An AC station with a **socket**, rather than an attached cable, may have its own lock that holds the driver's cable in that socket. TI notes that a detachable cable needs lock control on the charger side, and OCPP 2.0.1 describes a "Charging Station socket" that fails to unlock. Where that lock exists, it belongs to the charger, and it is the one a remote "unlock" command can reach.

| Connection | Who holds the plug in the car? | Who holds the cable at the charger? | Can the operator's backend release the car-side lock? |
|---|---|---|---|
| Portable AC cable in a wall socket, Type 2 plug in the car | Car inlet lock | Nothing (plain socket) | No |
| AC wallbox with attached Type 2 cable | Car inlet lock | Cable is fixed to the wallbox | No |
| AC station with a Type 2 socket and the driver's own cable | Car inlet lock | Station socket lock | Only the station-side lock |
| DC fast charger with attached CCS2 gun | Car inlet lock | Gun is fixed to the charger | No |

## What decides when the car lets go

The Nexon EV manual says the charging gun "will be locked after switching on the AC supply" for normal charging, and "will be locked after switching on the DC charging station" for fast charging ([Nexon EV owner's manual](https://tata.cars/content/dam/tml/pv/general/service/owners-manual/pdf/nexon/Nexon_EV.pdf)). The Tiago EV manual says the same for its slow and fast charging ([Tiago EV owner's manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/tiago-ev-owner-manual.pdf)).

Release depends on the charging type:

- **Nexon EV, normal AC charging:** "To stop the charging, switch off the AC power supply." Then "the charging gun will be unlocked after switching off the AC supply and pressing charging gun unlock switch."
- **Nexon EV, wall-mounted AC unit:** the gun "will be unlocked after pressing the fascia switch on the dashboard panel."
- **Nexon EV, DC fast charging:** "switch off DC charging station." Then "the charging gun will be unlocked 15 seconds after switching off the supply from DC charging station. For fast charging no fascia switch input is required. It unlocks automatically."
- **Tiago EV:** "Before unlocking the charging gun, switch off the ac power supply and press the 'charging gun unlock switch', on dashboard panel. In case of Fast charging, it will take around 15 to 20 sec for the charging gun to unlock."

Two details trip people up. On these Tata cars the AC supply must be off before the unlock switch works, so a portable charger still powered at the wall can hold up the sequence. And after DC charging the car waits on purpose; pulling during those seconds feels like a stuck gun.

Both Tata manuals also warn: "Don't pull out the charging gun if it is in locked condition as excess force can break or damage the locking mechanism."

## Release steps, in the order the manuals support

Stop as soon as the gun comes free, and never force it.

1. **Stop the session from the side that controls it.** At a public charger, stop it on the charger screen, in the operator's app, or with the RFID card you started with. For a home portable charger, switch off the supply at the socket, as the Tata manuals instruct.
2. **Confirm charging has actually stopped.** Check the charger display and the car's cluster. Nexon EV shows "Gun connection status" on the instrument cluster when the driver door is opened.
3. **Wait out the DC delay.** After a DC session, give it at least the 15 to 20 seconds the Tata manuals describe before trying.
4. **Use the car's own unlock control.** On Nexon EV and Tiago EV that is the charging gun unlock switch on the dashboard or fascia (AC sessions). On Mahindra XEV 9e it is the "Charge port disconnect switch" in the driver side switch bank. Other brands use the key fob, a button near the port, or unlock automatically when charging ends. Follow your own manual.
5. **Take the weight off the gun.** Support a heavy DC cable with one hand so it is not pulling down on the locking pin while the actuator tries to retract.
6. **Try the manual release only if your manual describes one.** See the comparison below. If it doesn't, don't hunt for hidden cables or panels.
7. **Call for help.** Public charger: the operator's helpline on the charger. Otherwise: the car maker's roadside assistance or authorised EV service centre.

### Release steps compared across four Indian owner manuals

| Car | What the manual says about releasing the gun | Manual release for the owner? |
|---|---|---|
| Tata Nexon EV | AC: switch off the AC supply, then press the fascia unlock switch. DC: unlocks automatically about 15 seconds after the station is switched off | "No mechanical override to remove the charging gun is available for user." |
| Tata Tiago EV | Switch off the AC supply and press the dashboard unlock switch; after fast charging, allow about 15 to 20 seconds | Contradictory: see the note below |
| Mahindra XEV 9e | Switch off the AC supply or fast charger. If the gun stays locked, press the "Charge port disconnect switch" in the driver side switch bank | Yes, if the switch fails. "Manual Plug Override" cable in the left-hand side of the rear luggage compartment |
| MG Windsor EV | "Post switch off the charger, provide min 5 seconds for touching and pulling out the gun." | Not described in the manual we checked |

Sources: [Nexon EV manual](https://tata.cars/content/dam/tml/pv/general/service/owners-manual/pdf/nexon/Nexon_EV.pdf), [Tiago EV manual](https://ev.tatamotors.com/content/dam/tml/ev/pdf/owners-manual/tiago-ev-owner-manual.pdf), [Mahindra XEV 9e vehicle manual](https://www.mahindraelectricsuv.com/on/demandware.static/-/Library-Sites-eSUVSharedLibrary/default/dwf0befeef/OwnerManual/XEV_9e_HTML/XEV9e-OM.html), [MG Windsor EV owner's manual](https://s7ap1.scene7.com/is/content/mgmotor/mgmotor/documents/MG%20Windsor%20EV%20Owners%20Manual.pdf). Manual editions differ, so check the copy supplied with your car.

Mahindra's override steps, for use only if the disconnect switch fails: open the trunk, locate the trim cover on the left-hand quarter trim, remove the safety cover, "pull the black handled release cable", then "gently remove the charger plug". It warns not to pull the release cable "with high force", and adds: "Confirm that charging has stopped before attempting manual removal" and "Never touch the metal connectors during the manual override process."

The Tiago EV manual needs a careful reading, because it says two different things about the same situation. Twice, on its charging do's and don'ts page and again in the slow-charging procedure, a note says that if the gun "is stuck to the socket after charging is done, user has to contact the service personnel. No mechanical override to remove the charging gun is available for user." On the very next page of that procedure it says: "If the charging gun remains stuck even after pressing the fascia switch five times, use the mechanical override lever located at the back of the vehicle", and "Pull this lever to release the gun from the CCS2 port." It adds: "Operate the mechanical lever only after ensuring that the current from the charger to the vehicle has stopped", and that Tata Motors is not liable if the lever is used without confirming this. Both passages are about a gun stuck in the car's port, so they genuinely conflict. The Nexon EV manual we checked carries only the "no mechanical override" note. Tiago EV owners should ask their service centre which instruction applies before using any lever.

Both Tata manuals also say: "In emergency charging shutdown conditions, Gun won't be unlocked", and tell you to contact an authorised Tata EV service centre. After an emergency shutdown, a locked gun can be expected behaviour.

Forum posts describe methods no manual we checked supports, such as disconnecting the 12 V battery, which one Team-BHP poster says a charging operator's helpdesk suggested ([Team-BHP](https://www.team-bhp.com/news/charging-gun-got-stuck-when-fast-charging-ev-how-i-managed-free-it)). We don't recommend them: follow your manual or call service.

## Why it happens: sorting the cause before blaming a part

**The session hasn't fully ended.** The charger may show "finished" while the car still sees an active connection. On DC, the deliberate unlock delay looks the same.

**The stop command never reached the charger.** If a public charger has lost its network connection, a stop pressed in the app may not arrive. The car then keeps the gun locked because charging has not been terminated from its point of view. Ask the operator to stop the session from their backend or to confirm the charger is online.

**The actuator can't move the pin.** Dirt, water or wear can jam the mechanism. A Nexon EV owner's report on Team-BHP describes a gun that refused to lock or unlock, blames dirt and water reaching charging ports placed just above the wheel well (it names Nexon, Tiago and Tigor among cars with that layout), and says the locking pin actuator was replaced ([Team-BHP](https://www.team-bhp.com/news/nexon-ev-how-i-solved-very-common-charging-port-related-issue)). That is one owner's account, not a manufacturer statement, but it points to a car-side part.

**The car's low-voltage supply is weak.** TE rates its inlet actuators at 9 to 16 V DC, so they run from the car's low-voltage system, not the traction battery. A weak 12 V battery is a plausible reason an actuator fails to retract, though a stuck gun alone doesn't prove it.

**The gun won't go in, which is the opposite problem.** Nexon EV warns: "If the Gun Lock is not released please don't insert the Charging Gun forcefully into the socket. It may damage the Charging Socket." If the pin is already extended before you plug in, forcing the gun will not help.

## What the charging operator can do remotely, and what it can't

OCPP, the protocol between a charger and its management system, has an unlock command. OCPP 1.6 section 5.18 says its purpose is to "Help EV drivers that have problems unplugging their cable from the Charge Point in case of malfunction of the Connector cable retention", for example when a driver "calls the CPO help-desk". The request "is intented only for unlocking the cable retention lock on the Connector" ([OCPP 1.6](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v16/ocpp-1.6.pdf)).

OCPP 2.0.1 use case F05 says the same: sometimes "a connector of a Charging Station socket does not unlock correctly. This happens most of the time when there is tension on the charging cable", and lists "The Charging Station has a connector lock" as a prerequisite ([OCPP 2.0.1 Part 2](https://raw.githubusercontent.com/mobilityhouse/ocpp/master/docs/v201/OCPP-2.0.1_part2_specification_edition2.pdf)).

Read carefully, both descriptions are about the lock **on the charge point**. On a DC fast charger with an attached CCS2 gun, the cable is permanently attached to the charger, and on CCS2 the lock holding that gun in the car is the car's inlet actuator. OCPP has no message that tells a car to release its inlet lock. So a remote unlock is useful in specific cases:

| Situation | What OCPP can do | Likely result |
|---|---|---|
| Driver's cable locked into an AC station socket | `UnlockConnector` releases the station's retention lock | Often frees the cable at the station end |
| DC charger, CCS2 gun stuck in the car | Command goes to the charger, which doesn't control the car's lock | Charger may reply `NotSupported` (1.6: "Charge Point has no connector lock") |
| Session still running, OCPP 1.6 | If a transaction is in progress, the charge point "SHALL finish the transaction first" | Session ends, then unlock is attempted |
| Session still running, OCPP 2.0.1 | Station must not unlock and replies `OngoingAuthorizedTransaction` | Stop the session first with a remote stop |
| Wrong connector ID | 2.0.1 replies `UnknownConnector` | Fix the connector mapping in the CMS |

Because 1.6 and 2.0.1 differ during a running session, don't treat unlock as a way to stop charging. Use remote stop, then unlock if needed.

OCPP also reports lock problems. In 1.6, `ConnectorLockFailure` means "Failure to lock or unlock connector". In 2.0.1, use case G05 covers a station whose own retention lock fails to lock: it "SHALL NOT start charging" and reports the problem on the `ConnectorPlugRetentionLock` component. See [OCPP firmware updates, diagnostics and fault codes](https://thetrifusion.in/blog/ocpp-firmware-updates-diagnostics-fault-codes-india) for how these codes fit remote operations.

### Help-desk checklist for a "gun stuck" call

- [ ] Identify the connector type and whether the cable is attached to the charger or brought by the driver.
- [ ] Check the session state in the CMS. If it is still active, stop it remotely and ask the driver to wait for the car's unlock delay.
- [ ] Check charger connectivity. A charger that is offline may not have received the driver's stop request.
- [ ] Look for `ConnectorLockFailure` or a 2.0.1 `ConnectorPlugRetentionLock` problem on that connector.
- [ ] Send `UnlockConnector` only when the charger has a retention lock of its own, and read the response status instead of assuming success.
- [ ] Ask which car the driver has, and point them to that car's unlock control. Never advise forcing the gun.
- [ ] Log charger ID, connector, time, session ID and outcome, so repeat cases stand out.

Our charging work includes a live client, PlugOne — OCPP + OCPI ([portfolio page](https://thetrifusion.in/portfolio/plugone-ev-charging-platform)).

## FAQ

### Why is my EV charging gun stuck in the car?

Most often the car's inlet lock has not retracted. The session may not have fully ended, the DC unlock delay may not have passed, or the actuator may be jammed by dirt, wear or a weak low-voltage supply.

### How do I remove a stuck charging gun from a Nexon EV?

After AC charging, switch off the supply and press the fascia unlock switch. After DC charging, it unlocks automatically about 15 seconds after the station is switched off. The manual offers no user override, so if it stays stuck, contact Tata service.

### Is there a manual release for a stuck charging gun?

It depends on the car. Mahindra XEV 9e has a "Manual Plug Override" cable in the boot, for use if the disconnect switch fails. The Nexon EV manual says no override is available to the user, and the Tiago EV manual contradicts itself (see the comparison above). Check your own manual, and ask your service centre if it is unclear.

### Can the charging company unlock my gun remotely?

Sometimes, and only at the charger end. OCPP's `UnlockConnector` releases the cable retention lock on the charge point, such as a socket lock on an AC station. It does not control the lock inside the car's inlet, which is what holds a CCS2 gun in the car on a DC fast charger.

### How long does it take for the charging gun to unlock after DC charging?

On Nexon EV, about 15 seconds after the DC station is switched off. On Tiago EV, around 15 to 20 seconds. MG Windsor EV asks for at least 5 seconds after switching off the charger before pulling out the gun. Other cars vary, so check your manual.

### What does "Gun Stuck" mean on a Mahindra XEV 9e?

In the XEV 9e manual's charge port LED table, "Amber (Blinking)" means **"Gun Stuck"**: the gun has not been released. Press the charge port disconnect switch first, then use the manual override if needed.

### Can pulling harder damage the charging port?

Yes. The Nexon EV and Tiago EV manuals warn that pulling the gun out while it is locked "can break or damage the locking mechanism". TE rates its inlet actuators' blocking force at 150 N or more.

## Stuck-gun calls filling up your support queue?

If you run chargers and want support staff to see session state, charger connectivity and lock faults in one place, with remote stop and unlock where the hardware supports it, talk to us. WhatsApp or call **+91 63781 33780**, or request a quote on our [EV charging app development](https://thetrifusion.in/services/ev-charging-app-development) page.
