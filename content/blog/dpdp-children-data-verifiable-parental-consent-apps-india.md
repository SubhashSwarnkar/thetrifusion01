---
title: "DPDP Children's Data: App Checklist Before May 2027"
meta_description: "India's DPDP rules on children's data start 13 May 2027. What school, coaching, ed-tech and gaming apps must build: parental consent, no tracking."
slug: "dpdp-children-data-verifiable-parental-consent-apps-india"
date: "2026-12-17"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/android-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/mobile-app-development"
  - "https://thetrifusion.in/services/ui-ux-design"
  - "https://thetrifusion.in/services/website-development"
target_query: "DPDP verifiable parental consent children data app India"
secondary_queries:
  - "DPDP Rule 10 verifiable consent child"
  - "DPDP children data compliance deadline 2027"
  - "DPDP Fourth Schedule exemption educational institution"
  - "parental consent DigiLocker token app"
sources:
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014"
  - "https://www.dpdpa.in/dpdpa_rules_2025/Rule_10.htm"
  - "https://www.dpdpa.in/dpdpa_rules_2025/schedule4-A.htm"
  - "https://www.dpdpa.in/dpdpa_rules_2025/schedule4-B.htm"
  - "https://www.infofacility.com/laws/dpdp-act-2023/section-9"
  - "https://www.doctorlawyer.in/pharma-ipr/dpdp-order-section-9-children-consent-wording-data-audit"
  - "https://emergelegal.in/dpdp-act-tracker/"
  - "https://techcrunch.com/2026/12/16/meta-adds-teen-safety-features-including-15-minute-break-reminders-after-18b-settlement/"
  - "https://support.google.com/googleplay/android-developer/answer/9893335?hl=en"
  - "https://developer.apple.com/app-store/review/guidelines/"
---

# DPDP and Children's Data: What Your App Must Build Before 13 May 2027

*By TheTriFusion team · 17 December 2026*

**Short answer:** From 13 May 2027, any Indian app or website that processes data of users under 18 must get verifiable parental consent first, unless a narrow exemption applies, and must not track, profile or target ads at children. TheTriFusion, a Jaipur software company, explains the build changes: age gates, parent verification, consent logs and ad-free child modes.

If your product is a school app, a coaching institute portal, an ed-tech course, a kids' game or any consumer app that teenagers use, this is a product change, not just a privacy-policy edit. This guide walks through what the law says, who is exempt, and a practical engineering checklist. If you want a team to build or retrofit the flow in your app, our [Android app development team in Jaipur](https://thetrifusion.in/services/android-app-development) can plan and build these flows with you.

> This article explains the published law in plain language. It is not legal advice. Ask your lawyer to confirm how the rules apply to your specific product.

## Why this is the right moment to act

Two things happened this week and this year that make children's data a live topic for Indian product owners.

**First, the global platforms are moving.** On 16 December 2026, [TechCrunch reported](https://techcrunch.com/2026/12/16/meta-adds-teen-safety-features-including-15-minute-break-reminders-after-18b-settlement/) that Meta is rolling out new teen safety features in the US after agreeing to pay up to $18 billion to settle a lawsuit brought by 29 US state attorneys general. Teens aged 13 to 17 will see break reminders after 15 minutes of continuous use, parents can set chronological feeds, and from next year parents can set a default two-hour daily limit. Meta will also block teen access between midnight and 6 a.m. by default. When the biggest consumer apps redesign for minors, parents' expectations everywhere, including in India, move with them.

**Second, India's own deadline is fixed and close.** The Government notified the Digital Personal Data Protection (DPDP) Rules, 2025 on 13 November 2025, and the [Press Information Bureau announced it on 14 November 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014). The main duties, including Section 9 on children's data, come into force 18 months after that notification, on **13 May 2027** (see the [Section 9 summary on Infofacility](https://www.infofacility.com/laws/dpdp-act-2023/section-9)). That is about five months from today.

There was some uncertainty in 2026. MeitY had floated a proposal to pull the main duties forward, but according to the [Emerge Legal DPDP tracker](https://emergelegal.in/dpdp-act-tracker/), no amendment to the commencement rule has been notified, and 13 May 2027 remains the legal date (tracker last updated 9 December 2026). Check for any later notification or court order before you plan. A MeitY Removal of Difficulties Order of 5 October 2026 corrected the wording of Section 9(1), but, as [this note on the order](https://www.doctorlawyer.in/pharma-ipr/dpdp-order-section-9-children-consent-wording-data-audit) explains, it added no new duty and did not move the date.

Five months is not long for a product change that touches sign-up, identity, analytics, ads and your database. Most teams need a sprint for design, one or two for build, and time for app store review.

## What the law actually says about children

Here is the core in plain language. For the exact words, read the official text linked in each point.

### 1. A "child" is anyone under 18

Under the DPDP Act, a child is an individual who has not completed 18 years. This is much higher than the age of 13 that many global apps use as their cut-off. For India, a 16-year-old JEE aspirant is a child, and so is a 17-year-old using your fantasy cricket or shopping app.

### 2. Verifiable parental consent before any processing

Section 9(1) requires the data fiduciary (that is you, the business deciding why and how data is processed) to obtain verifiable consent of the parent before processing any personal data of a child. The same applies to a person with disability who has a lawful guardian, where the guardian's consent is needed ([Section 9 text](https://www.infofacility.com/laws/dpdp-act-2023/section-9)).

"Before any processing" matters. Collecting a child's name, phone number, photo, class or location to create an account is already processing.

### 3. How "verifiable" works: Rule 10

[Rule 10 of the DPDP Rules](https://www.dpdpa.in/dpdpa_rules_2025/Rule_10.htm) says you must adopt appropriate technical and organisational measures to make sure the parent's consent is obtained, and you must do due diligence to check that the person claiming to be the parent is an identifiable adult. You can check this by reference to:

- **reliable identity and age details you already hold** (for example, the parent is already a verified user of your platform), or
- **identity and age details provided voluntarily** by the person, or through a **virtual token mapped to those details**, issued by an authorised entity. The rule says this includes details or tokens made available and verified by a **Digital Locker service provider**, which in practice points to DigiLocker-style verification.

An "adult" here means someone who has completed 18 years.

### 4. No harmful processing, no tracking, no targeted ads

Section 9(2) bars processing that is likely to have a detrimental effect on a child's well-being. Section 9(3) bars **tracking or behavioural monitoring of children** and **targeted advertising directed at children** ([Section 9 summary](https://www.infofacility.com/laws/dpdp-act-2023/section-9)).

For product teams, this is the part that hurts most. Third-party analytics SDKs, ad networks, retargeting pixels and "recommended for you" engines that profile behaviour all need to be reviewed for child accounts.

### 5. The penalty

The Schedule to the Act sets a penalty of **up to ₹200 crore** for failing to meet the additional obligations for children (item 3 of the Schedule, as summarised by [Infofacility](https://www.infofacility.com/laws/dpdp-act-2023/section-9)). The Data Protection Board decides the actual amount case by case, but the ceiling tells you how seriously the law treats this.

## Who gets an exemption (and how narrow it is)

Rule 12 and the Fourth Schedule exempt some businesses and purposes from the parental consent rule (Section 9(1)) and the tracking/ad ban (Section 9(3)). Each exemption comes with a condition that limits what you can do. Read the full text of [Part A](https://www.dpdpa.in/dpdpa_rules_2025/schedule4-A.htm) and [Part B](https://www.dpdpa.in/dpdpa_rules_2025/schedule4-B.htm).

| Who or what | Exempt only for | Not exempt for |
|---|---|---|
| Clinical establishments, mental health establishments, healthcare professionals | Providing health services to the child, to the extent needed to protect her health | Marketing, unrelated analytics |
| Allied healthcare professionals | Supporting a treatment and referral plan recommended for the child | Anything beyond that plan |
| Educational institutions | Tracking and behavioural monitoring for the institution's educational activities, or for the safety of enrolled children | Ads, selling data, unrelated profiling |
| Crèche or child day-care carers | Tracking and behavioural monitoring for the safety of children in their care | Other uses |
| Transport providers engaged by a school, crèche or day-care centre | Tracking the child's location during travel to and from the institution, for safety | Location history used for other purposes |
| Any fiduciary, for an email-only account | Creating a user account used only for email communication | Other features on that account |
| Any fiduciary, for real-time location | Tracking a child's real-time location for her safety, protection or security | Location-based marketing |
| Any fiduciary, for blocking harmful content | Making sure harmful information, services or ads do not reach the child | Using that data for anything else |
| Any fiduciary, for age checks | Confirming a user is not a child, and doing Rule 10 due diligence | Keeping age data for other purposes |

Three practical points follow from this table:

1. **An exemption covers a purpose, not your whole app.** A school ERP can track attendance and bus location without separate parental consent for those purposes, but if the same app also runs a fee-loan offer or a third-party ad SDK, that part is not covered.
2. **"Educational institution" means an institution of learning.** The Schedule defines it as an institution that imparts education, including vocational education. If you are a pure-play ed-tech app selling courses directly to students, take legal advice before assuming you fit.
3. **The age check itself is allowed.** Processing to confirm that a user is not a child is exempt, so you can build an age gate without first needing parental consent for that step.

## Who in Rajasthan should care most

Rajasthan has a large education and youth-facing digital economy. Kota is known nationally as a coaching hub, Jaipur has a dense network of schools, colleges and coaching institutes, and many local businesses now run apps for students and families. The products most likely to be affected include:

- **School and college apps and ERPs**: attendance, homework, fee payment, report cards, transport tracking.
- **Coaching institute apps and test-series portals**: student logins, mock tests, performance analytics, doubt-solving chat, video lectures.
- **Ed-tech and skill apps** sold directly to students.
- **Gaming, quiz and contest apps**, where teenagers are common users even when they are not the target audience.
- **E-commerce, food and fashion apps** with no age check, where under-18 users sign up and get the same personalised feed and ads as adults.
- **Health, fitness and clinic apps** that register children as patients.

If your app has any chance of real under-18 users, you need at least an age gate and a plan for child accounts. "Our terms say users must be 18+" is weak if your marketing, content or user base clearly includes teenagers.

## The engineering checklist: what to actually build

This is the part most legal explainers skip. Below is a practical checklist for reviewing an app for children's data. It works for Android, iOS, React Native, Flutter and web apps.

### Step 1: Map where children's data lives

Before writing code, list every place personal data enters and leaves your system:

- Sign-up and profile fields (name, DOB, class, school, photo, phone, email, address).
- Device data: advertising ID, device ID, IP address, location.
- Content the child creates: chat, uploads, test answers, voice notes.
- Every third-party SDK: analytics, crash reporting, ads, attribution, push notifications, chat widgets, payment gateways.
- Every outbound flow: CRM, WhatsApp/SMS providers, data warehouse, marketing tools.

Output: a simple data-flow sheet with "collected from child accounts? yes/no" against each item. This sheet also helps with the broader DPDP notice and breach duties.

### Step 2: Add a neutral age gate

The first screen asks for date of birth (or year of birth) **without hinting at the "right" answer**. Avoid a pre-ticked "I am 18+" box. Good practice:

- Ask DOB in a neutral picker, not a yes/no "Are you over 18?" button.
- If the user enters an under-18 DOB, do not let them simply go back and change it in the same session. Store the attempt on the device for a short period.
- Route under-18 users into a **parent consent flow** before creating a full account.
- Process the DOB only to confirm age (this purpose is exempt under Part B), and do not reuse it for marketing.

### Step 3: Build the parent verification flow

Rule 10 gives you options. Design for the simplest one that fits your users:

| Situation | Practical flow | What to store |
|---|---|---|
| Parent is already a verified adult user of your platform (for example, the school already holds verified parent records) | Child account is created from the parent's logged-in account, or the parent approves a request from their account | Parent ID, child ID, timestamp, consent text version |
| Parent is new to your platform | Parent verifies identity and age through a token from an authorised entity, such as a DigiLocker-based age/identity check, then gives consent | Token reference and result (adult: yes/no), not a copy of the ID document |
| Parent provides details voluntarily | Parent submits identity and age details through a verified channel | Minimum needed to prove the check was done |

Design tips that reduce drop-off:

- Let the child request access, and send the parent a link by SMS or WhatsApp to complete consent on their own phone.
- Keep the consent screen short and in plain language, in English and Hindi at least for a Rajasthan audience.
- Show exactly what you will collect and why, with a link to the full notice.
- Never ask a parent to upload a full Aadhaar copy if a token-based check is available. Collect the least data that proves the check.

### Step 4: Keep a consent ledger

If the Data Protection Board ever asks, you must show that consent was verifiable. Build a simple, tamper-evident consent table:

- Child account ID, parent account ID.
- Verification method used and result.
- Consent notice version shown, language, timestamp, IP/device.
- Withdrawal date if the parent withdraws consent.

Give parents a visible way to **withdraw consent** in the app. Withdrawal must actually stop processing and trigger deletion or anonymisation according to your retention policy.

### Step 5: Create a "child mode" with no tracking and no targeted ads

For any account flagged as under 18:

- **Turn off** behavioural analytics events that build a profile, advertising ID collection, and ad SDK personalisation.
- **Turn off** retargeting pixels on web and remarketing audiences.
- Keep crash reporting and security logs only if they are necessary and do not profile behaviour. Confirm this with your lawyer.
- **Replace** "recommended for you" feeds driven by behaviour with simple, non-profiled ordering (for example, by syllabus or newest first). Meta's move to chronological feeds for teens, reported by [TechCrunch](https://techcrunch.com/2026/12/16/meta-adds-teen-safety-features-including-15-minute-break-reminders-after-18b-settlement/), shows the direction.
- **Block** harmful content and ads from reaching children (Part B, item 5 allows processing for this purpose).

Implement child mode as a server-side flag that every SDK initialisation reads, so a forgotten SDK does not leak data. On Android, initialise analytics and ad SDKs only after the flag is known, not in Application.onCreate by default.

### Step 6: Check app store rules too

App stores have their own rules on children that sit alongside the DPDP Act:

- Google Play has [Families Policies](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) for apps whose target audience includes children, covering ads, SDKs and data practices.
- Apple's [App Review Guidelines, section 1.3](https://developer.apple.com/app-store/review/guidelines/) say Kids Category apps must not include links out of the app, purchasing opportunities or other distractions unless they are behind a parental gate.

Our [Play Store and App Store launch checklist for Indian businesses](https://thetrifusion.in/blog/play-store-app-store-launch-checklist-india-2026) covers store listing, data safety forms and review in more detail.

### Step 7: Fix the web side as well

If you have a website or student portal, the same rules apply. Check cookie banners, analytics tags, chat widgets and lead forms. A coaching institute's "Book a free demo" form that captures a 15-year-old's phone number for sales calls is processing a child's data. Our [website development team](https://thetrifusion.in/services/website-development) can audit and fix tags, forms and consent on Next.js and other stacks.

### Step 8: Test, document and train

- Write test cases: under-18 sign-up, parent approval, parent rejection, consent withdrawal, age re-entry attempts, child mode SDK behaviour.
- Use a network inspector to confirm no ad or analytics calls go out from child accounts.
- Document the design decisions and the exemptions you rely on, with the reason for each.
- Train support staff on handling parent requests (access, correction, withdrawal, deletion).

## Quick self-audit: 12 questions

Use this list in your next product meeting. Any "no" is a task.

1. Do we know whether under-18 users use our app or site?
2. Do we ask age neutrally before creating an account?
3. Do under-18 users go through a parent consent flow before we store their data?
4. Can we prove the consenting person is an adult parent (Rule 10)?
5. Do we store a consent record with notice version and timestamp?
6. Can a parent withdraw consent easily inside the app?
7. Are ad SDKs and advertising IDs off for child accounts?
8. Are behavioural analytics and retargeting off for child accounts?
9. Are personalised feeds replaced with non-profiled ordering for children?
10. If we rely on a Fourth Schedule exemption, is each use limited to the exempt purpose?
11. Do our Play Store and App Store declarations match what the app actually does?
12. Has a lawyer reviewed our notice and consent text?

## Retrofit vs rebuild: which do you need?

| Your current app | Usually enough | When a bigger rebuild makes sense |
|---|---|---|
| Clean codebase, few SDKs, clear user model | Add age gate, parent flow, consent table and child-mode flag | Rarely |
| Many third-party SDKs initialised at app start | Refactor SDK start-up behind a consent/child flag | If SDKs are deeply tied into core screens |
| Parent and child share one login | Split into parent and child profiles linked to one family account | If the data model has no notion of "parent" |
| Old app with no source code or no original developer | Code audit first | Often, if the code cannot be safely changed |

Who owns and holds your source code matters here. If your previous vendor still holds it, read our guide on [who owns software source code in India](https://thetrifusion.in/blog/who-owns-software-source-code-ip-guide-india) before you plan the retrofit.

## A suggested 5-month plan to 13 May 2027

- **December–January: discover.** Data-flow mapping, SDK inventory, legal review of exemptions, decide the verification method.
- **January–February: design.** Age gate, parent flow, consent screens in English and Hindi, child mode rules. A short [UI/UX design](https://thetrifusion.in/services/ui-ux-design) sprint here pays for itself in lower drop-off at the parent step.
- **February–March: build.** Backend consent ledger, family account model, SDK refactor, web tag changes.
- **April: test and submit.** QA, network inspection, store declarations, app store review.
- **Before 13 May 2027: go live and monitor.** Watch consent completion rates and support tickets, and keep an eye on any new MeitY notification or Data Protection Board guidance.

This leaves a buffer for app store review delays and legal changes.

## How TheTriFusion can help

We are a software company based in Jaipur, Rajasthan, building Android, iOS, web and backend systems for Indian businesses. For children's data compliance, we can:

- Audit your current app and website for data flows and third-party SDKs.
- Design and build the age gate, parent verification and consent ledger.
- Implement a child mode that switches off tracking and targeted ads at the SDK level.
- Update Play Store and App Store declarations to match.

We work alongside your lawyer: they interpret the law for your case, we build what they sign off on. Our [mobile app development services](https://thetrifusion.in/services/mobile-app-development) cover Android, iOS and cross-platform apps, and published Android plans are listed on our [Android app development page](https://thetrifusion.in/services/android-app-development) and [pricing page](https://thetrifusion.in/pricing).

**Want a quick review of your app?** WhatsApp or call us on **+91 63781 33780**, or [request a quote](https://thetrifusion.in/contact). Tell us what your app does and who uses it, and we will tell you honestly what needs changing.

## Frequently asked questions

### When do the DPDP children's data rules start?

Section 9 of the DPDP Act and Rule 10 come into force on 13 May 2027, 18 months after the DPDP Rules were notified on 13 November 2025. MeitY consulted in January 2026 on bringing some provisions forward, but no amendment to the commencement rule has been notified, according to the [Emerge Legal tracker](https://emergelegal.in/dpdp-act-tracker/). Check for any later notification or court order before you plan.

### Who counts as a child under the DPDP Act?

Anyone who has not completed 18 years. This is stricter than the age of 13 that many global platforms use, so a 16- or 17-year-old user in India needs parental consent.

### What is "verifiable parental consent" under Rule 10?

It means you take reasonable technical and organisational steps to confirm that the person giving consent is an identifiable adult parent. You can rely on reliable identity and age details you already hold, details the parent provides, or a virtual token from an authorised entity, including details verified through a Digital Locker service provider ([Rule 10 text](https://www.dpdpa.in/dpdpa_rules_2025/Rule_10.htm)).

### Do schools and coaching institutes need parental consent for everything?

No. Educational institutions are exempt from parental consent and the tracking ban, but only for tracking and behavioural monitoring for their educational activities or the safety of enrolled children ([Fourth Schedule Part A](https://www.dpdpa.in/dpdpa_rules_2025/schedule4-A.htm)). Marketing, ads and unrelated uses are not covered. Whether a particular coaching business counts as an "educational institution" is a question for your lawyer.

### Can I show ads in an app used by teenagers?

You cannot show targeted advertising directed at children or track and monitor their behaviour, under Section 9(3). Non-targeted, age-appropriate content may still be possible, but get legal advice. Many apps simply turn off ads for under-18 accounts.

### Is a school bus tracking app allowed without parental consent?

Location tracking by a transport provider engaged by a school, crèche or day-care centre is exempt, but only during travel to and from the institution and for the child's safety ([Fourth Schedule Part A](https://www.dpdpa.in/dpdpa_rules_2025/schedule4-A.htm)). Using that location history for anything else is not covered.

### What is the penalty for getting it wrong?

The DPDP Act's Schedule allows a penalty of up to ₹200 crore for breaching the additional obligations for children. The Data Protection Board decides the amount in each case.

### Is updating my privacy policy enough?

No. The law requires consent to be obtained and verifiable, and it bans tracking and targeted ads for children. Those are product and engineering changes: age gates, parent verification, consent records and SDK controls. A policy update is needed too, but on its own it is not enough.

## Sources

- Press Information Bureau, "Government notifies DPDP Rules to empower citizens and protect privacy", posted 14 November 2025: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014
- DPDP Rules 2025, Rule 10 (text): https://www.dpdpa.in/dpdpa_rules_2025/Rule_10.htm
- DPDP Rules 2025, Fourth Schedule Part A: https://www.dpdpa.in/dpdpa_rules_2025/schedule4-A.htm
- DPDP Rules 2025, Fourth Schedule Part B: https://www.dpdpa.in/dpdpa_rules_2025/schedule4-B.htm
- Infofacility, Section 9 DPDP Act summary (commencement 13 May 2027; penalty up to ₹200 crore): https://www.infofacility.com/laws/dpdp-act-2023/section-9
- Pharma and IPR Watch, note on DPDP (Removal of Difficulties) Order 2026, S.O. 5458(E), checked 23 November 2026: https://www.doctorlawyer.in/pharma-ipr/dpdp-order-section-9-children-consent-wording-data-audit
- Emerge Legal, DPDP Act Tracker, last updated 9 December 2026: https://emergelegal.in/dpdp-act-tracker/
- TechCrunch, "Meta adds teen safety features, including 15-minute break reminders, after $18B settlement", 16 December 2026: https://techcrunch.com/2026/12/16/meta-adds-teen-safety-features-including-15-minute-break-reminders-after-18b-settlement/
- Google Play Console Help, Families Policies: https://support.google.com/googleplay/android-developer/answer/9893335?hl=en
- Apple, App Review Guidelines (section 1.3 Kids Category): https://developer.apple.com/app-store/review/guidelines/
