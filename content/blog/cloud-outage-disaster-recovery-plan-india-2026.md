---
title: "Cloud Outage Plan for Indian Businesses: DR Guide 2026"
meta_description: "After the Azure outage that hit 287 IndiGo flights: a cloud DR plan for Indian apps with RTO/RPO tiers, India regions, drills and CERT-In duties."
slug: "cloud-outage-disaster-recovery-plan-india-2026"
date: "2026-12-15"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/devops"
secondary_service_urls:
  - "https://thetrifusion.in/services/business-modernization"
  - "https://thetrifusion.in/services/software-development"
target_query: "disaster recovery plan for cloud applications India"
sources:
  - "https://techcrunch.com/2026/12/14/microsoft-is-investigating-a-new-outage-affecting-microsoft-365-services-including-teams/"
  - "https://www.thehindu.com/news/national/indigo-check-in-systems-restored-after-global-microsoft-azure-outage-says-ministry-of-civil-aviation/article71813260.ece"
  - "https://www.business-standard.com/industry/aviation/microsoft-azure-outage-disrupts-indigo-287-flights-cancelled-moca-126121400517_1.html"
  - "https://www.thehindubusinessline.com/economy/logistics/indigo-cancels-280-flights-after-microsoft-azure-outage-impacts-51000-passengers/article71814854.ece"
  - "https://www.investing.com/news/stock-market-news/indias-indigo-cancels-over-230-flights-delays-870-due-to-microsoft-service-outage-5084308"
  - "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
  - "https://aws.amazon.com/compute/sla/"
  - "https://aws.amazon.com/blogs/aws/now-open-the-30th-aws-region-asia-pacific-hyderabad-region-in-india/"
  - "https://news.microsoft.com/source/asia/features/microsofts-newest-india-datacenter-region-goes-live-to-power-the-countrys-ai-economy-and-enable-frontier-firms/"
  - "https://www.cloudequiv.com/regions/country/india"
  - "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf"
  - "https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf"
  - "https://www.dpdpa.in/dpdpa_rules_2025/Rule_6.htm"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014&lang=1&reg=3"
  - "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11244"
  - "https://thetrifusion.in/services/devops"
  - "https://thetrifusion.in/pricing"
---

# Cloud Outage Plan for Indian Businesses (2026 DR Guide)

*By TheTriFusion team · 15 December 2026*

**Short answer:** Give each system an RTO (how long it may be down) and an RPO (how much data you can lose). Back up to a second Indian region, write a manual fallback and test it. TheTriFusion's Jaipur DevOps team builds this on AWS, Azure or Google Cloud.

This week showed why that matters. If your billing, booking, CRM or customer app runs in one cloud region, an outage you cannot control can stop your business for hours. This guide turns the lessons into a plan an Indian SME or startup can actually run, and shows where our [DevOps and cloud services team in Jaipur](https://thetrifusion.in/services/devops) fits in.

---

## What happened this week, and why Indian businesses should care

Late on Sunday, 13 December 2026, an Azure Storage outage disrupted IndiGo's check-in, reservation and crew scheduling systems for nearly eight hours. The airline cancelled 287 flights on Monday, about 12% of its schedule, and the Ministry of Civil Aviation said 51,264 passengers were directly affected ([The Hindu](https://www.thehindu.com/news/national/indigo-check-in-systems-restored-after-global-microsoft-azure-outage-says-ministry-of-civil-aviation/article71813260.ece)). The same report says the disruption spanned 37 regions worldwide, and that Microsoft found no evidence of a cybersecurity event, pointing instead to memory corruption and a recent software or configuration change.

The details that matter for any business are these:

- IndiGo uses the Navitaire platform for check-in and reservations, and that platform is hosted on Microsoft infrastructure. In other words, the airline was hit through a **vendor's** cloud, not only its own ([The Hindu BusinessLine](https://www.thehindubusinessline.com/economy/logistics/indigo-cancels-280-flights-after-microsoft-azure-outage-impacts-51000-passengers/article71814854.ece)).
- IndiGo had a backup check-in system and activated it by 12:30 am ([Business Standard](https://www.business-standard.com/industry/aviation/microsoft-azure-outage-disrupts-indigo-287-flights-cancelled-moca-126121400517_1.html)). An executive said switching to backup operations at that scale "requires time" ([The Hindu BusinessLine](https://www.thehindubusinessline.com/economy/logistics/indigo-cancels-280-flights-after-microsoft-azure-outage-impacts-51000-passengers/article71814854.ece)). Having a plan is not the same as a fast plan.
- Airport staff issued boarding passes and reconciled boarding manually at the gates ([The Hindu](https://www.thehindu.com/news/national/indigo-check-in-systems-restored-after-global-microsoft-azure-outage-says-ministry-of-civil-aviation/article71813260.ece)). The manual fallback kept some flights moving.

Then, on Monday, Microsoft began investigating a second, separate problem. Teams, SharePoint Online, OneDrive for Business, Office for the web and the Microsoft 365 admin centre were affected, mostly in Europe, through an issue in the Azure Front Door routing layer in West Europe ([TechCrunch](https://techcrunch.com/2026/12/14/microsoft-is-investigating-a-new-outage-affecting-microsoft-365-services-including-teams/)). TechCrunch also noted that a November Microsoft outage took down Outlook and Teams globally for over a day.

None of this is a reason to leave the cloud; a server room in your office just moves outages to your power supply and hardware. The lesson is narrower: **every cloud system needs a written answer to "what do we do when it is down?"**

## Four kinds of outage your plan must cover

Most SME "backup plans" only cover one of these. Write a line for each.

| Outage type | Example | What usually saves you |
|---|---|---|
| Your own app or server fails | Bad deploy, full disk, database crash | Monitoring, rollback in CI/CD, tested restores |
| A cloud region or core service fails | The Azure Storage incident above | Backups or a standby in a second region |
| A SaaS tool you rent fails | Microsoft 365, Google Workspace, a payment gateway, WhatsApp API provider | A manual or alternate workflow, data exports |
| Data is corrupted, deleted or encrypted | Ransomware, a wrong `DELETE`, a leaked admin key | Point-in-time, isolated backups (replication alone is not enough) |

The fourth row is easy to miss. AWS's own disaster recovery guidance warns that continuous replication copies data fast but "may not protect against disaster events such as data corruption or malicious attack" as well as point-in-time backups do ([AWS DR whitepaper](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)). A replica faithfully copies your mistake.

## RTO and RPO in plain language

Two numbers drive every decision and every rupee:

- **RTO (Recovery Time Objective):** the longest a system may stay down before the business is hurt badly. "Billing must be back within 2 hours."
- **RPO (Recovery Point Objective):** the most data you can afford to lose, measured in time. "We can re-enter at most 15 minutes of orders."

Set them per system, and let the owner of the business process decide, not only the IT person. A Jaipur jewellery exporter's order portal, a Kota coaching institute's fee-payment app and an internal HR leave tracker should not get the same targets. If everything is "critical", you will pay for standby capacity you never use, or you will give up and protect nothing.

### A simple tiering sheet

These are planning targets we suggest as a starting point for discussion, not industry rules. Adjust them to your own revenue and customer impact.

| Tier | Typical systems | Suggested RTO | Suggested RPO |
|---|---|---|---|
| Tier 1: revenue stops | Checkout, payments, booking, POS sync, customer app login | Minutes to 1 hour | Near zero to 15 minutes |
| Tier 2: work slows | CRM, ERP, dispatch, support desk | 2 to 8 hours | Up to 1 hour |
| Tier 3: can wait | Reports, analytics, internal wikis | 1 to 3 days | Up to 24 hours |

Write the numbers down. A target nobody has tested is a hope, which is why the drill section later matters more than the architecture.

## The four disaster recovery patterns, compared

The major clouds describe the same four strategies, from cheap and slow to expensive and fast. The definitions below follow AWS's whitepaper; Azure and Google Cloud support the same ideas with their own services ([AWS DR whitepaper](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)).

| Pattern | What runs in the second region | Recovery speed | Running cost | Good fit for |
|---|---|---|---|---|
| Backup and restore | Only backups (data, code, configuration) | Slowest: you rebuild everything | Lowest | Tier 3, most small business sites |
| Pilot light | Database replica and core network; app servers switched off | Faster: start and scale servers | Low to medium | Tier 2, many Tier 1 SME apps |
| Warm standby | A smaller but working copy of production | Fast: scale up and shift traffic | Medium to high | Tier 1 apps with steady revenue |
| Multi-site active/active | Full production in two regions, both serving users | Near zero for most failures | Highest, most complex | Large consumer or payment platforms |

A few points from the whitepaper that small teams often get wrong:

1. **Backup and restore only works fast if your infrastructure is code.** AWS says that without infrastructure as code, restoring in a recovery region "may be complex" and can lead you to exceed your RTO ([AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)). If your server was set up by hand three years ago, nobody can rebuild it at 2 am.
2. **Back up more than the database.** Code, configuration and machine images must be in the backup set too (same source).
3. **Pilot light vs warm standby** comes down to readiness: a pilot light cannot serve requests until you start and scale compute, while a warm standby already takes reduced traffic (same source).
4. **Automatic failover is not always better.** AWS advises caution with fully automatic failover because a false alarm costs you availability and data; a manually triggered but automated runbook is often used instead (same source).

For most Indian SMEs we talk to, the honest answer is **backup and restore for everything, plus pilot light for the one or two systems where revenue stops**. Active/active is rarely worth the cost and the data-consistency work until you have real scale.

## Keep data in India: your second-region options

Indian businesses now have more than one in-country region with every major cloud, so cross-region recovery does not have to mean sending data abroad:

| Cloud | India regions |
|---|---|
| AWS | Asia Pacific (Mumbai) `ap-south-1`; Asia Pacific (Hyderabad) `ap-south-2`, opened November 2022 ([AWS News Blog](https://aws.amazon.com/blogs/aws/now-open-the-30th-aws-region-asia-pacific-hyderabad-region-in-india/)) |
| Microsoft Azure | Central India (Pune), South India (Chennai), West India (Mumbai) and India South Central (Hyderabad), generally available from 6 August 2026 ([Microsoft](https://news.microsoft.com/source/asia/features/microsofts-newest-india-datacenter-region-goes-live-to-power-the-countrys-ai-economy-and-enable-frontier-firms/)) |
| Google Cloud | Mumbai `asia-south1` and Delhi `asia-south2` ([CloudEquiv region list](https://www.cloudequiv.com/regions/country/india)) |

Microsoft's own launch note quotes HDFC Bank describing the Hyderabad region as "a dedicated DR region" that complements its Central India footprint ([Microsoft](https://news.microsoft.com/source/asia/features/microsofts-newest-india-datacenter-region-goes-live-to-power-the-countrys-ai-economy-and-enable-frontier-firms/)). The same pattern works at SME scale.

Two cautions:

- **Not every service exists in every region.** Check that your database engine, managed Kubernetes or AI service is available in the recovery region before you design around it.
- **Raise quotas in advance.** AWS warns that service quotas in the DR region must be high enough to scale to production capacity ([AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)). The day of an outage is the worst day to ask for a limit increase, because thousands of other customers are asking too.

**Is multi-cloud better?** Reuters noted that many large companies spread workloads across providers to reduce single-provider risk ([Reuters via Investing.com](https://www.investing.com/news/stock-market-news/indias-indigo-cancels-over-230-flights-delays-870-due-to-microsoft-service-outage-5084308)). For an SME it doubles the skills and testing needed. A cheaper middle path: keep **a copy of backups and infrastructure code** with a second provider, so you could rebuild there without running two clouds daily.

## What an SLA does and does not give you

Many owners assume the cloud "guarantees" uptime. Read the actual contract. AWS's EC2 region-level SLA targets 99.99% monthly uptime, but only when your instances run across two or more Availability Zones, and the remedy is a **service credit** against future EC2 bills, which the SLA calls your "sole and exclusive" remedy ([AWS Compute SLA](https://aws.amazon.com/compute/sla/)). A single EC2 instance has a lower 99.5% target (same source).

So an SLA refunds a slice of your cloud bill. It does not refund lost orders, penalties to your customers or your staff's overtime. Resilience is something you design; it is not something you buy in the SLA.

## Indian rules that touch outage planning

You do not need to be a bank to have duties here. Check which of these apply to you with your own legal or compliance adviser; we are an engineering team, not auditors.

- **CERT-In directions (2022):** service providers, data centres, body corporates and others must report listed cyber incidents to CERT-In within 6 hours of noticing them, and keep logs of ICT systems for a rolling 180 days ([CERT-In directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)). CERT-In's FAQ adds that logs may also be stored outside India if you can still produce them to CERT-In within a reasonable time ([CERT-In FAQ](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf)). The directions themselves still say logs should be maintained within Indian jurisdiction, so keeping a copy in India is the safer default. A plain outage is not automatically a cyber incident, but ransomware, intrusion and data breaches are on the list. Your runbook should say who decides and who reports.
- **DPDP Rules, 2025:** Rule 6(1)(d) asks data fiduciaries for "reasonable measures for continued processing" when personal data is compromised, including through loss of access, "such as by way of data-backups", and Rule 6(1)(e) calls for retaining logs and personal data for one year for investigation and continued processing ([DPDP Rule 6 text](https://www.dpdpa.in/dpdpa_rules_2025/Rule_6.htm)). The government has described an 18-month phased timeline from notification in November 2025 ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014&lang=1&reg=3)), so now is the time to build the backup and log practices, not the month before they bite.
- **RBI payment data storage:** payment system operators must store payment system data only in India ([RBI circular, 6 April 2018](https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11244)). If you build fintech or payment features, your DR region choice must respect that, which the India regions above make easier.
- **Sector regulators move fast after incidents.** On 10 December 2026, DGCA had already advised airlines to update business continuity plans, keep manual backups for critical operations, and report major IT disruptions within two hours, with a root-cause report within seven days ([The Hindu](https://www.thehindu.com/news/national/indigo-check-in-systems-restored-after-global-microsoft-azure-outage-says-ministry-of-civil-aviation/article71813260.ece)). Expect similar questions from your enterprise and government customers in tenders and vendor audits.

## A 30-day cloud outage plan for an Indian SME

This is the sequence we would follow with a typical small team running a website, a customer app and a couple of SaaS tools.

### Week 1: Map what you depend on

1. List every system: your apps, databases, domains and DNS, email, payment gateway, SMS or WhatsApp provider, accounting software and file storage.
2. For each, note who owns it, which cloud and region it runs in, and which **vendor** platform sits under it (the IndiGo lesson).
3. Assign a tier, an RTO and an RPO, signed off by the business owner.
4. Note where admin passwords, MFA devices and domain registrar access live. If only one person can log in to the cloud console, that person is your single point of failure.

### Week 2: Fix backups first

1. Turn on automated, point-in-time backups for every database.
2. Copy backups to a second India region, and keep at least one copy in a separate account or with restricted delete rights, so a stolen admin key cannot wipe both.
3. Move hand-built servers into infrastructure as code (Terraform is our usual choice) so a recovery region can be built from a repository.
4. Store application code and configuration in Git, outside the server it runs on.

### Week 3: Make the Tier 1 path survivable

1. For Tier 1 systems, add a pilot light: a database replica in the second region and a tested script to start app servers and switch DNS.
2. Lower DNS TTLs on records you may need to switch, so the change spreads quickly.
3. Put monitoring and a public status page **outside** the cloud region they watch. A status page hosted on the failed region tells nobody anything.
4. Raise service quotas in the recovery region.

### Week 4: Write the manual fallback and drill it

1. Write a one-page runbook per Tier 1 system: who declares an outage, who triggers failover, who talks to customers, and when you fail back.
2. Design the manual fallback for the business, not only the software: printed or offline order sheets, a POS that can bill offline and sync later, a WhatsApp template explaining the delay, a phone number staff can give out.
3. Run a restore drill: restore last night's backup into the second region and time it. Compare the measured time against your RTO. Most first drills miss, and that is the point of drilling.
4. Book the next drill in the calendar. Twice a year is a sensible minimum; after any major architecture change is better.

## Outage-readiness checklist

Use this as a quick self-audit. Every "no" is a task.

- [ ] Every system has a named owner, tier, RTO and RPO in writing
- [ ] Databases have automated point-in-time backups
- [ ] Backups are copied to a second India region and at least one copy cannot be deleted by a single admin key
- [ ] Infrastructure is defined as code and can be rebuilt from Git
- [ ] At least two people can access the cloud console, DNS and domain registrar, with MFA
- [ ] Monitoring and the status page run outside the primary region
- [ ] Tier 1 systems have a pilot light or warm standby, with quotas raised
- [ ] A manual or offline fallback exists for billing, orders and customer communication
- [ ] Logs are kept long enough for CERT-In (180 days) and your DPDP plan
- [ ] A restore drill has been run in the last six months and its time recorded
- [ ] SaaS data (email, files, CRM) can be exported, and someone knows how
- [ ] The runbook says who decides whether an incident is reportable to CERT-In

## What this looks like for businesses in Jaipur and Rajasthan

The patterns are the same in Jaipur as in Mumbai, but a few local realities change the priorities:

- **Peak seasons are short and costly to miss.** Wedding-season jewellery and textile orders, tourism bookings in Udaipur and Jaisalmer in winter, and admission and fee windows in Kota are all periods where an hour of downtime costs more than a week in the off-season. Schedule drills and risky deployments away from those windows.
- **Hybrid retail needs offline-first software.** Many Rajasthan retailers sell in-store and online. A POS that keeps billing when the internet or the cloud fails, then syncs, is often more valuable than a second region.
- **Field and logistics apps need graceful degradation.** For fleet and tracking apps, the question is what drivers and dispatchers can still do when the server is unreachable: cache today's routes, queue updates and retry.
- **Always-on customer apps need the strictest tier.** On an EV charging platform, a driver standing at a charger cannot wait for a morning restore. Our charging work includes a live client, [PlugOne](https://thetrifusion.in/portfolio/plugone-ev-charging-platform) — OCPP + OCPI. Session start, payments and charger status belong in Tier 1.
- **Old Windows and on-premise systems are a risk of their own.** If your core software only runs on one office server, cloud DR planning starts with [modernisation](https://thetrifusion.in/services/business-modernization). Our guide to [patching, isolating or replacing unpatchable legacy software](https://thetrifusion.in/blog/legacy-software-modernization-ai-cyberattacks-india) covers that decision.

## Common mistakes we see

1. **Calling replication a backup.** Replication copies deletes and ransomware too. Keep point-in-time, isolated copies.
2. **Never testing a restore.** A backup that has never been restored is unproven.
3. **One region, one account, one admin.** All three are single points of failure.
4. **Forgetting the vendors.** Your payment gateway, SMS provider or industry platform may run in a single region even if your app does not.
5. **Automatic failover with no guardrails.** Flapping between regions can cause more data loss than the outage. Our post on [guardrails for AI code review and auto-approval in CI/CD](https://thetrifusion.in/blog/ai-code-review-auto-approval-guardrails-india) covers the same principle for deployments: automate the steps, keep a human on the trigger.

## How much does this cost?

The honest answer depends on the pattern you choose and your current cloud bill. Backup and restore adds mostly storage and data-transfer costs; pilot light adds an always-on database replica; warm standby adds a running copy of your application; active/active roughly means running production twice. Your cloud provider's pricing calculator for the two regions you pick will give real numbers for your workload.

On the engineering side, TheTriFusion's published DevOps plans start at ₹1,00,000 (Basic), ₹2,50,000 (Standard) and ₹5,00,000 (Premium), and the infrastructure audit that comes first is free ([TheTriFusion pricing](https://thetrifusion.in/pricing)). Cloud bills stay on your own account. If the outage plan reveals that the application itself needs rework, our [custom software cost guide](https://thetrifusion.in/blog/custom-software-development-cost-india-module-by-module) explains how module-level estimates are built.

## FAQ

### What is the difference between backup and disaster recovery?

A backup is a copy of data. Disaster recovery is the whole plan to get a working service back: data, code, configuration, infrastructure, DNS, people and a tested runbook. You need backups to do disaster recovery, but backups alone do not tell you how long recovery will take.

### Do small businesses in India really need a second cloud region?

For backups, yes. A copy of your data and infrastructure code in a second India region is cheap insurance against a regional outage. A running standby in that region is only worth it for systems where revenue stops when they stop.

### Is my data safe if my cloud provider has an outage?

Usually an outage affects availability, not the data itself. Microsoft said this week's Azure Storage incident was not a cybersecurity event ([The Hindu](https://www.thehindu.com/news/national/indigo-check-in-systems-restored-after-global-microsoft-azure-outage-says-ministry-of-civil-aviation/article71813260.ece)). Data loss risks come more often from deletion, corruption or ransomware, which is why isolated point-in-time backups matter.

### Do I have to report a cloud outage to CERT-In?

Not every outage. CERT-In's directions list specific incident types, such as intrusion, ransomware, denial-of-service attacks and data breaches, which must be reported within 6 hours of noticing them ([CERT-In](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf)). If an outage turns out to be caused by one of these, the clock applies. Take legal advice for your specific case.

### Will the cloud provider pay for my losses during an outage?

Generally no. Standard SLAs give service credits against future cloud bills, not compensation for business losses. AWS's EC2 SLA, for example, calls service credits the sole remedy ([AWS](https://aws.amazon.com/compute/sla/)).

### How often should we test our disaster recovery plan?

At least twice a year, and after major changes to your architecture. AWS stresses that regularly assessing and testing your strategy is what gives you confidence to invoke it ([AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)).

### What can we do when Microsoft 365 or Google Workspace is down?

Keep a short fallback list: a backup chat channel your team already uses, critical files synced locally, customer phone and WhatsApp numbers that do not depend on the failed tool, and the provider's status page bookmarked.

### Can TheTriFusion set up disaster recovery on our existing cloud account?

Yes. We work on AWS, Azure and Google Cloud, inside accounts that stay in your name. The work usually starts with the free infrastructure audit, which reviews backups, monitoring and access, and produces a written priority list.

## How TheTriFusion can help

We are a Jaipur-based team that builds and runs cloud platforms for Indian businesses. For outage planning, a typical engagement covers a dependency map, RTO and RPO tiers, backups to a second India region, infrastructure as code, monitoring outside the primary region, and a timed restore drill with a written runbook. We are not a compliance auditor, and we will tell you when a simpler setup is enough.

If this week's outages made you wonder what would happen to your own billing or customer app, start with a free infrastructure audit through our [DevOps and cloud services page](https://thetrifusion.in/services/devops). You can also WhatsApp or call us on **+91 63781 33780**, or email contact@thetrifusion.in to get a quote.
