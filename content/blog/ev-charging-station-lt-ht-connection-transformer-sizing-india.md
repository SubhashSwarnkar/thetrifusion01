---
title: "LT vs HT Connection & Transformer Sizing for EV Stations"
meta_description: "MoP 150 kW LT rule, state LT/HT limits, transformer kVA math, CEA 2023 CEIG & dry-type rules, and OCPP demand capping for Indian EV charging stations."
slug: "ev-charging-station-lt-ht-connection-transformer-sizing-india"
date: 2026-12-19
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ev-charging-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/portfolio/plugone-ev-charging-platform"
  - "https://thetrifusion.in/services/software-development"
target_query: "EV charging station LT vs HT electricity connection and transformer sizing India"
sources:
  - "https://powermin.gov.in/static/uploads/2025/08/5804f7f17e764f9ba1951183379b8e31.pdf"
  - "https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf"
  - "https://merc.gov.in/wp-content/uploads/2022/07/Statement-of-Reasons-Supply-Code-SOP-PQ-Regulations.pdf"
  - "https://www.bsesdelhi.com/documents/55701/1198720035/FAQ_updated_22_April_2021.pdf"
  - "https://www.beeindia.gov.in/showfile.php?lang=1&level=2&ls_id=548&lid=470"
  - "https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/"
---

# LT vs HT Electricity Connection and Transformer Sizing for EV Charging Stations in India

**Short answer:** Under the Ministry of Power's 2024 EV charging guidelines, Indian DISCOMs must grant a separate Low Tension (LT, 415 V) connection up to 150 kW for EV charging stations. Above the applicable LT limit, sites usually move to 11 kV High Tension (HT) supply with their own transformer; CEA inspection depends on the state's notified voltage. TheTriFusion explains the sizing math and OCPP demand-capping controls.

The voltage boundary between Low Tension (LT) and High Tension (HT) supply is the sharpest engineering and capital cliff in an Indian EV charging project. If you are a Charge Point Operator (CPO) or site host building multi-charger hubs with automated load ceilings, explore our [EV charging app and CMS development service](https://thetrifusion.in/services/ev-charging-app-development). On an LT connection, the DISCOM delivers 415 V three-phase power directly from its distribution transformer to your meter panel. Crossing into HT (typically 11 kV) shifts the entire substation scope — switchgear, distribution transformer, civil plinth or fire-rated room, earthing grid, and Electrical Inspector (CEIG) clearance — onto your balance sheet.

Deciding whether to cap a 180 kW installed charger hub at 150 kW LT through software or install a 250–315 kVA HT transformer directly shapes your launch timeline, civil footprint, monthly fixed charges, and Maximum Demand (MD) penalty risk.

## The national 150 kW LT rule and connection timelines

Clause 5(3) of the [Ministry of Power Guidelines for Installation and Operation of Electric Vehicle Charging Infrastructure-2024 (17 September 2024)](https://powermin.gov.in/static/uploads/2025/08/5804f7f17e764f9ba1951183379b8e31.pdf) establishes two national rules for EV site connections:

1. **Separate LT connection up to 150 kW:** Distribution licensees must provide a Low Tension (LT) connection **up to 150 kW** for EV charging stations, provided the applicant requests a **separate LT electricity connection** dedicated to the charging station.
2. **Pre-specified connection charges:** Appropriate Electricity Regulatory Commissions (SERCs) must pre-specify connection charges up to 150 kW under Rule 4(13) of the Electricity (Rights of Consumers) Rules, 2020 (as amended).

Clause 5(2) of the [MoP 2024 Guidelines](https://powermin.gov.in/static/uploads/2025/08/5804f7f17e764f9ba1951183379b8e31.pdf) also sets binding maximum release timelines paired with an online single-window process (Annexure III):

| Area classification | Maximum DISCOM timeline | Legal basis |
| --- | --- | --- |
| Metropolitan area | **3 days** | MoP 2024 Guidelines, Clause 5(2) |
| Other municipal area | **7 days** | MoP 2024 Guidelines, Clause 5(2) |
| Rural area | **15 days** | MoP 2024 Guidelines, Clause 5(2) |
| Rural area having hilly terrain | **30 days** | MoP 2024 Guidelines, Clause 5(2) |
| Extension of distribution mains or new substation required | **90 days** | MoP 2024 Guidelines, Clause 5(2) |

Even when your load sits under 150 kW LT, an overloaded neighbourhood feeder or distribution transformer can push the application into the **90-day** augmentation track. Always obtain a feeder-capacity check from the local DISCOM subdivision before signing a lease.

## How state Supply Codes interact with the 150 kW EV threshold

State Electricity Supply Codes predate high-power DC fast charging. Some states already allow LT loads above 150 kW, while others have tighter general LT limits where CPOs must apply specifically under the separate EV charging meter route.

| Jurisdiction & source | General LT 3-phase (400/415 V) ceiling | 11 kV HT supply band | Practical takeaway for EV hubs |
| --- | --- | --- | --- |
| **Delhi (DERC Supply Code, 2017, Reg. 6(1))** — [BSES Delhi FAQ](https://www.bsesdelhi.com/documents/55701/1198720035/FAQ_updated_22_April_2021.pdf) | Above 10 kW up to **200 kW / 215 kVA** | Exceeding **100 kW / 108 kVA** up to **4,000 kVA** | Overlap band (100–200 kW) lets sites stay on LT or opt for HT for Phase 2 headroom |
| **Maharashtra (MERC Supply Code & SOP Regulations, 2021)** — [MERC Statement of Reasons](https://merc.gov.in/wp-content/uploads/2022/07/Statement-of-Reasons-Supply-Code-SOP-PQ-Regulations.pdf) | Contract Demand up to **160 kW / 200 kVA** (up to **480 kW / 600 kVA** cumulative across multiple consumers in one building) | Above LT limit up to **3,000 kVA** (**5,000 kVA** in MMR or express feeder) | A single 120 kW DC charger + auxiliaries fits in LT; larger plazas shift to 11 kV |
| **National EV floor (MoP 2024 Guidelines, Clause 5(3))** — [MoP Circular](https://powermin.gov.in/static/uploads/2025/08/5804f7f17e764f9ba1951183379b8e31.pdf) | **Up to 150 kW** for a separate EV connection | Above 150 kW (or state's higher LT ceiling) | Always apply for a separate EV meter rather than extending a shop or mall meter |

For state-wise energy rates, Time-of-Day (ToD) rebates, and kVAh billing rules once energised, see our [state-wise EV charging electricity tariff guide](https://thetrifusion.in/blog/ev-charging-station-electricity-tariff-state-wise-india-2026-27).

## LT vs HT connection: engineering and operational comparison

| Factor | Low Tension (LT — 415 V, 3-phase) | High Tension (HT — 11 kV / 22 kV / 33 kV) |
| --- | --- | --- |
| EV load envelope | Up to **150 kW** (MoP EV rule; 160–200 kW in states like Maharashtra and Delhi) | Above LT ceiling (typically **>150 kW** to several MVA) |
| Transformer ownership | DISCOM typically owns and maintains its distribution transformer; the applicant may have to provide space for it | Site owner / CPO typically buys, installs, and maintains the transformer |
| Core electrical gear | LT feeder pillar / MCCB panel, SPD, earthing, DISCOM CT meter | 11 kV RMU or VCB/LBS, HT metering cubicle, transformer, LT ACB panel, neutral + body earthing pits |
| Inspection ([CEA 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf)) | Self-certification up to state notified voltage (Reg. 45(1)) | Mandatory CEIG pre-energisation & periodic inspection above notified voltage (Regs. 32, 45(3), 46) |
| Civil footprint | Compact LT panel; no substation room | Outdoor fenced plinth or fire-rated indoor/basement transformer room |
| Phase 2 expansion | Capped by LT limit; adding a second 120 kW charger forces HT conversion | Ready for growth if transformer and switchgear include headroom |

```text
SITE LOAD DECISION FLOW (INDIA EV CHARGING STATION)

  [Planned EVSE + Aux Load (kW)]
                |
                +---> <= 150 kW (or state LT ceiling)?
                |       +-- YES --> Separate LT EV Connection (MoP Clause 5(3))
                |       |           -> 415 V Supply + CEA Reg. 45(1) Self-Certification
                |       |
                |       +-- NO  --> Can OCPP Smart Charging cap draw <= 150 kW?
                |                     +-- YES --> 150 kW LT + ChargePointMaxProfile
                |                     |           + CT-backed site load controller
                |                     |
                |                     +-- NO  --> 11 kV HT + IS 1180 Transformer
                |                                 -> CEA Reg. 45(3) & 46 CEIG Approval
```

## Transformer sizing math for Indian EV charging stations

Undersizing an HT transformer causes overheating, voltage sag, and DC charger trips during 45–50 °C Indian summers. Oversizing wastes capital and burns continuous **no-load (core) losses** 24 hours a day at low-utilisation sites.

### Step 1: Convert DC output to AC input kW

A "60 kW" DC charger delivers 60 kW on the **DC side**. Its rectifier modules, cooling fans, and control electronics draw extra AC power. At roughly **94% conversion efficiency**:

```text
AC Input Power (kW) = DC Rated Output (kW) / Charger Efficiency
```

A 60 kW DC charger at 94% efficiency draws **63.8 kW** AC; a 120 kW DC charger draws **127.7 kW** AC. Always verify rated AC input current and power factor (PF) from the charger OEM datasheet (modern active-front-end DC chargers typically run PF >= 0.98 at rated load, while canopy lighting and HVAC sit closer to 0.85–0.90).

### Step 2: Convert kW to kVA and apply continuous thermal headroom

Because EV fast charging runs at a high continuous load factor, electrical engineers avoid loading a distribution transformer at 100% nameplate kVA, typically targeting **75–80% maximum continuous loading**:

```text
Required Transformer kVA = [ (Sum of EVSE AC Input kW x DF) + Aux kW ] / (PF x Target Loading Factor)
```

- **DF (coincidence factor, often loosely called diversity):** Use **1.0** for 1–2 public DC chargers where all guns can run simultaneously. Use **0.80–0.90** on larger hubs only when an active OCPP site load controller enforces the ceiling.
- **PF (Power Factor):** Composite OEM + auxiliary power factor (commonly **0.95–0.98**).
- **Target Loading Factor:** **0.80** (20% thermal and harmonic margin).

### Worked transformer sizing table (illustrative math)

Assuming 94% DC efficiency, 0.96 composite PF, 10 kW auxiliary load, DF = 1.0 (unthrottled peak), and 80% target loading:

| EV hub configuration | DC nameplate | Est. AC + 10 kW aux | Apparent load (0.96 PF) | Min. kVA (80% load) | Standard rating to evaluate |
| --- | --- | --- | --- | --- | --- |
| 1 x 120 kW + 1 x 60 kW DC | 180 kW | ~201.5 kW | ~209.9 kVA | ~262.4 kVA | **315 kVA** (or **250 kVA** with OCPP cap) |
| 2 x 120 kW DC | 240 kW | ~265.3 kW | ~276.4 kVA | ~345.5 kVA | **400 kVA** or **500 kVA** (Phase 2 ready) |
| 3 x 120 kW DC | 360 kW | ~393.0 kW | ~409.4 kVA | ~511.7 kVA | **630 kVA** (or **500 kVA** with OCPP cap) |
| 4 x 120 kW DC | 480 kW | ~520.6 kW | ~542.3 kVA | ~677.9 kVA | **800 kVA** (or **630 kVA** with OCPP cap) |

*Note: Illustrative engineering math using 94% efficiency and 0.96 PF. Substitute your OEM's certified AC input current, harmonic distortion (THDi), and DISCOM contract-demand rules before procurement.*

### Oil-immersed vs dry-type transformers under CEA 2023

[BEE's Energy Conservation and Sustainable Building Code 2024](https://www.beeindia.gov.in/showfile.php?lang=1&level=2&ls_id=548&lid=470) cites **IS 1180 (Part 1): 2014** (Amendment 4, March 2021) for mineral-oil distribution transformers and **IS 1180 (Part 3): 2021** for ester-oil distribution transformers, and sets separate loss limits for dry-type transformers.

Under Regulation 46(2) of the [CEA (Measures relating to Safety and Electric Supply) Regulations, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf):
- **Residential and commercial buildings:** Clause (xii) mandates that **only dry-type transformers** shall be used inside residential and commercial buildings (malls, hotels, office towers, housing complexes).
- **Non-commercial indoor sites:** Clause (xi) requires oil-filled indoor transformers in non-residential, non-commercial buildings to sit on the ground floor or not below the first basement.
- **Basement substations:** Clause (x) requires placement in the **first basement at the periphery**, direct outside access, **4-hour fire-rated** surrounding walls, **2-hour fire-rated** closed doors with exterior signage, an entrance oil curb, **2-hour fire-rated** cable sealing, and **FRLSH** cables.
- **Outdoor standalone yards:** Oil-immersed IS 1180 (Part 1) transformers are standard outdoors with proper soak pits, fencing, and CEA clearances.

## CEIG approval, self-certification, and periodic inspections

The [CEA Safety Regulations, 2023](https://cea.nic.in/whats-new/file?mode=view&path=%2Fhome%2Fcea_website%2Freports%2Fgeneral%2Fen%2Fpdf_100_183_English.pdf) split clearance workflows around each state's **"notified voltage"** (Regulation 2(zu)):

1. **At or below notified voltage (Regulation 45(1)):** The owner or consumer tests and **self-certifies** the installation before supply commences (or resumes after a 6-month shutdown) and files Schedule II forms with the Electrical Inspector. Unacknowledged filings are deemed received after **three working days**.
2. **Above notified voltage (Regulation 45(3)):** Physical inspection and approval by the Electrical Inspector (CEIG) is mandatory before the DISCOM energises the site.
3. **Exceeding 650 V (Regulation 46(1)):** Apparatus must be inaccessible except to designated personnel and housed in a separate building or locked weather-proof, fire-proof enclosure accessible to the supplier.
4. **Periodic inspection (Regulation 32):** Installations above notified voltage require periodic CEIG inspection at intervals **not exceeding five years**.

For broader business and non-electrical clearances, see our [EV charging station approvals guide for India](https://thetrifusion.in/blog/start-ev-charging-station-business-india-licence-approvals).

## How OCPP load management keeps a site under 150 kW LT

Software load control can directly defer an HT substation. Consider a plaza with **three 60 kW DC chargers** (180 kW nameplate). Without active capping, simultaneous charging breaches 150 kW — tripping the incomer or triggering DISCOM **Maximum Demand (MD)** penalties over 15-minute or 30-minute billing windows.

Using **OCPP 1.6J Smart Charging** (or OCPP 2.0.1), a CSMS or local site controller holds total draw safely inside the sanctioned limit:

- **Station-wide ceiling (`ChargePointMaxProfile`):** Applied on `connectorId: 0`, capping total charger power regardless of active connectors.
- **Effective limit rule:** As specified in [OCPP 1.6 Smart Charging controller documentation](https://www.bender.de/docs/charge-controller/OCPP/ocpp-smart-charging/), overlapping profiles always resolve to the lowest active limit:

```text
EffectiveLimit = min(ChargePointMaxProfile, TxDefaultProfile, TxProfile)
```

- **Real-time bay rebalancing:** By reading `Power.Active.Import` / `Current.Import` via `MeterValues` alongside a main-incomer Modbus/CT meter, the CSMS dynamically updates `TxProfile` limits as cars plug in or taper off.
- **Offline failsafe & diagnostics:** Configure a conservative `TxDefaultProfile` so connectivity drops never unleash unthrottled draw, and use `GetCompositeSchedule` to audit active limits remotely.

We detail OCPP profile JSON payloads and ToD rules in our [OCPP load management and smart charging guide](https://thetrifusion.in/blog/ev-charger-load-management-ocpp-smart-charging-india). Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI.

## Pre-application checklist for CPOs and site hosts

- [ ] **Apply for a separate EV meter:** Unlocks the MoP 2024 **150 kW LT** right and dedicated EV tariff.
- [ ] **Check DISCOM feeder spare capacity:** Confirm upfront whether you qualify for 3/7/15-day release or the 90-day mains-extension track.
- [ ] **Match transformer type to building class:** Budget for a **dry-type transformer** inside residential or commercial buildings (CEA Reg. 46(2)(xii)).
- [ ] **Size on AC input kVA, not DC kW:** Account for ~94% rectifier efficiency, auxiliary loads, composite PF, and 20% continuous thermal headroom.
- [ ] **Verify state notified voltage:** Confirm whether CEA Reg. 45(1) self-certification or Reg. 45(3) CEIG inspection applies.
- [ ] **Check basement fire-rating readiness:** First-basement periphery, outside access, 4-hour walls, 2-hour doors/cable sealing, and FRLSH cables.
- [ ] **Deploy CT-metered OCPP load capping:** Protect 15-minute rolling kVA Maximum Demand from DISCOM penalties.
- [ ] **Reserve Phase 2 conduit and panel space:** Avoid redoing civil trenches when adding chargers later.

## Frequently asked questions

### Can I get an LT electricity connection for a 120 kW DC fast charger in India?

Yes. Clause 5(3) of the MoP 2024 EV Charging Guidelines requires DISCOMs to grant an LT connection up to **150 kW** when you apply for a separate EV charging connection. One 120 kW DC charger (~128 kW AC input plus lighting) fits comfortably within 150 kW LT.

### When do I need an 11 kV HT connection and my own transformer?

You need an 11 kV HT connection and dedicated transformer when your required sanctioned load exceeds the 150 kW MoP LT threshold — or a higher state LT ceiling such as 160 kW in Maharashtra or 200 kW in Delhi — and cannot be capped within LT using OCPP load management.

### What kVA transformer is needed for two 120 kW DC fast chargers?

Two 120 kW DC chargers draw roughly 255 kW AC at 94% efficiency, plus ~10 kW auxiliaries (~276 kVA at 0.96 PF). Allowing 20% continuous thermal headroom (80% target loading) requires ~345 kVA minimum, so engineers typically evaluate a **400 kVA** or **500 kVA** IS 1180 transformer.

### Are oil-filled transformers allowed in mall or apartment basements?

No. CEA Safety Regulations 2023 (Regulation 46(2)(xii)) permit **only dry-type transformers** inside residential and commercial buildings. Basement substations must also meet Regulation 46(2)(x) fire-rating, periphery placement, and FRLSH cabling rules.

### How long can a DISCOM take to release an EV charging connection?

Under MoP 2024 Clause 5(2), maximum release timelines are **3 days** (metro), **7 days** (other municipal), **15 days** (rural), **30 days** (rural hilly), and **90 days** if distribution mains extension or a new substation is required.

### How does OCPP software help avoid an HT transformer upgrade?

OCPP `ChargePointMaxProfile` and dynamic `TxProfile` schedules, paired with a main-incomer CT meter, let a site run higher installed charger capacity (such as three 60 kW DC units) under a 150 kW LT connection by dynamically trimming per-bay power during simultaneous peaks.

---

Planning a multi-charger hub or fleet depot and need a custom OCPP/OCPI backend with automated load-capping and billing? Reach **TheTriFusion team** (Jaipur) on WhatsApp or call **+91 63781 33780**, or request a technical quote at [thetrifusion.in/contact](https://thetrifusion.in/contact).