---
title: "Dirty Wrap & Dec 2026 Patch Week: Server Checklist India"
meta_description: "Dirty Wrap Linux root bug, PgBouncer's 10 CVEs, today's scheduled critical PHP release and the Redis breach: a 72-hour patch checklist for Indian teams."
slug: "dirty-wrap-linux-php-pgbouncer-patch-checklist-india-2026"
date: "2026-12-17"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/devops"
secondary_service_urls:
  - "https://thetrifusion.in/services/website-development"
  - "https://thetrifusion.in/services/business-modernization"
target_query: "Dirty Wrap CVE-2026-145930 patch Linux server India"
sources:
  - "https://seclists.org/oss-sec/2026/q4/1214"
  - "https://lore.kernel.org/linux-cve-announce/2026121619-CVE-2026-145930-41d3@gregkh/T/"
  - "https://www.pgbouncer.org/changelog.html"
  - "https://www.php.net/archive/2026.php"
  - "https://redis.io/blog/security-incident-redis-development-systems-122026/"
  - "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf"
---

# Dirty Wrap and December 2026 Patch Week: A 72-Hour Server Checklist for Indian Teams

**Short answer:** In one week, a Linux kernel root bug ("Dirty Wrap", CVE-2026-145930), ten PgBouncer CVEs, a critical PHP security release scheduled for today and a Redis CI breach all made the news. TheTriFusion recommends patching kernels first, then PgBouncer and PHP, then rotating CI secrets — in that order, within 72 hours, with evidence for CERT-In.

If you run a website, a SaaS product, a fintech backend or an internal ERP on Linux servers in India, this is not a week to "wait for the next maintenance window". Below we break down what actually changed, who is exposed, and a practical order of work. If your team does not have the bandwidth to do this safely, our [DevOps and cloud team](https://thetrifusion.in/services/devops) can help you plan and run the patch cycle.

*Written by TheTriFusion team, 17 December 2026. Everything below is based on the primary advisories linked in each section; details may change as vendors publish updates, so always re-check the source before acting.*

## What happened this week (and why it is trending)

Four separate security events surfaced between 14 and 17 December 2026, and each of them drew wide attention on Hacker News within about a day:

| Event | What it is | Who is exposed | Fix available? |
|---|---|---|---|
| **Dirty Wrap (CVE-2026-145930)** | Linux kTLS bug: any unprivileged user can become root | Linux kernels from v4.20 (2018) up to v7.4-rc6, plus some distro kernels with backports | Yes — stable fixes shipped 14 Dec 2026 |
| **PgBouncer 1.26.2** | 10 CVEs incl. login with the literal password `md5` | Anyone running PgBouncer before 1.26.2 in front of PostgreSQL | Yes — released 15 Dec 2026 |
| **PHP security releases** | Fixes for all supported PHP versions; highest severity CRITICAL | Every PHP app: WordPress, Laravel, Magento, custom portals | Scheduled for 17 Dec 2026, 14:00–14:30 UTC (19:30–20:00 IST) |
| **Redis security incident** | Attacker used compromised GitHub tokens to run malicious CI workflows | Redis's own build/test systems; 26 entry-level databases' backups | Redis says no confirmed package/image tampering so far; signing key replaced |

Each item on its own would be routine. Together, they hit the most common Indian web stack — **Linux + PHP or Node + PostgreSQL/Redis + GitHub Actions** — at every layer at once. That is why they deserve one coordinated plan rather than four separate tickets.

## 1. Dirty Wrap: the one to fix first

### What actually changed

According to the [oss-security disclosure](https://seclists.org/oss-sec/2026/q4/1214) posted on 16 December 2026 and the [kernel.org CVE announcement](https://lore.kernel.org/linux-cve-announce/2026121619-CVE-2026-145930-41d3@gregkh/T/), Dirty Wrap is a flaw in kTLS, the Linux kernel's built-in TLS module. kTLS builds each record as a ring of memory pieces. When a program uses `splice()` to add pages from a file it can only *read*, and then calls `send()` in a carefully arranged way, a bookkeeping cursor is left in the wrong place. The kernel then writes the caller's bytes into the page cache of that read-only file.

The researcher's published exploit overwrites the cached copy of `/bin/su`, a program that runs as root, so that whoever runs it next gets root. The advisory says:

- The bug was introduced in **v4.20 (December 2018)** and fixed in **v7.4-rc6**.
- Fixes are in stable kernels **6.1.195, 6.6.165, 6.12.122, 6.18.68 and 7.3.9**.
- The exploit was confirmed on **six major distros in default configuration**.
- On mainline v6.5 and later the exploit is **deterministic**; before v6.5 it is a race that can be won in about a second.
- Distro kernels can be affected **outside** the upstream range — the advisory names **RHEL 8.10** (a 4.18 kernel with the vulnerable code backported) as exploitable.
- **Container to host:** at least Ubuntu 22.04, Ubuntu 24.04 and SLES 16.1 on AWS load the `tls` module at boot or login, which makes it reachable from inside containers. The advisory lists container-to-host root as the worst case and lateral movement between containers as the minimum impact on those systems.

The researcher has published working exploit code. That changes the risk calculation: this is no longer theoretical.

### Why it matters for Indian businesses

"Local privilege escalation" sounds less scary than "remote code execution", but think about how attackers actually get a first foothold on Indian SME servers:

- an outdated WordPress plugin or an unpatched PHP app (see the PHP release below),
- a leaked SSH key or a shared cPanel/hosting account,
- a vulnerable container image or a compromised CI job.

Each of those gives an attacker an *unprivileged* shell. Dirty Wrap turns that shell into full root — and on shared Kubernetes nodes or Docker hosts, potentially into access to every other workload on the machine. For a company handling customer data, root on the host means access to databases, environment files and backups.

### What to do now

1. **Inventory kernels.** On each server run `uname -r` and compare with your distro's security advisory for CVE-2026-145930. Do not rely only on the upstream version numbers above — distro kernels use their own numbering and backports.
2. **Install the fixed kernel and reboot.** A kernel fix is not active until the machine boots into it. Schedule rolling reboots for clusters.
3. **If you cannot reboot today, apply the advisory's interim mitigation.** The disclosure recommends stopping the module from loading:

```bash
echo "install tls /bin/false" | sudo tee /etc/modprobe.d/dirtywrap.conf
sudo modprobe -r bonding tls
lsmod | grep -w tls   # should print nothing
```

   Note the advisory's own warnings: simply *blacklisting* `tls` is **not** enough, and restricting unprivileged user namespaces only helps if nothing else loads the module — which is not the case on Ubuntu 22.04/24.04 and SLES 16.1 on AWS. Also check whether anything you run depends on kTLS or interface bonding before unloading those modules; test on one machine first.
4. **Prioritise multi-tenant hosts.** Kubernetes worker nodes, shared Docker hosts, build runners and any server where more than one team or customer can run code come first.
5. **Managed services:** if you use a managed Kubernetes or PaaS, check the provider's bulletin for node-image updates and trigger a node upgrade where needed.

## 2. PgBouncer 1.26.2: ten CVEs in your database's front door

PgBouncer is the connection pooler that sits in front of PostgreSQL in a huge number of Django, Rails, Laravel and Node apps. The [official changelog](https://www.pgbouncer.org/changelog.html) for **1.26.2 (15 December 2026)** lists ten security fixes. The most important for typical setups:

- **CVE-2026-145678 — the "md5" password bug.** When `auth_query` returned a NULL password, PgBouncer 1.6.0 through 1.26.1 stored the string `md5` as the password and then *accepted* `md5` as valid. With the default `auth_query`, that happens for roles whose password has expired (`VALID UNTIL` in the past) and for roles with no password. An unauthenticated attacker who knows such a role name could log in.
- **CVE-2026-145683 — cross-user SQL in transaction pooling.** In transaction and statement pooling mode, part of a client's packet could be delivered to a different server connection, potentially one authenticated as another user in another database. The default *session* pooling mode is not affected — but transaction pooling is extremely common in production.
- **CVE-2026-145680 — empty SCRAM passwords** accepted for users whose stored password is empty.
- **CVE-2026-145682 — auth_user privilege leak** affecting `plain`, `trust`, `cert` and `peer` authentication when `auth_query` is used.
- Several memory-safety bugs (use-after-free, a stack overflow from a long SCRAM nonce, and crash/denial-of-service from over-long passwords or startup messages).

### What to do now

- Upgrade every PgBouncer instance to **1.26.2** (or your distro's patched package).
- Until then: make sure PgBouncer is **never reachable from the public internet** — bind it to private networks and restrict security groups/firewalls to app servers only.
- Audit PostgreSQL roles: find roles with expired `VALID UNTIL` dates or no password and either drop them or set strong passwords. This is good hygiene regardless of the patch.
- If you use transaction pooling for multiple tenants or databases, treat this upgrade as urgent.

## 3. Today's critical PHP security release

The [PHP project announced](https://www.php.net/archive/2026.php) on 16 December 2026 that security releases for **all supported PHP versions** are scheduled for **Thursday, 17 December 2026, between 14:00 and 14:30 UTC** — that is **19:30 to 20:00 IST**. The highest severity is **CRITICAL**, though PHP says the critical issues "require either non-default configuration or uncommon setups". Technical details and fixed version numbers are being published alongside the releases, so check php.net for the exact versions rather than guessing.

### Why this hits India especially hard

A large share of Indian small-business websites, e-commerce stores, school and coaching portals and recharge/B2B portals run on PHP — WordPress, WooCommerce, Laravel, CodeIgniter or older custom code. Many also run on shared hosting or old VPS images where PHP was installed once and never updated.

The bigger risk is **unsupported PHP**. The release covers *supported* versions only. If your site still runs an end-of-life PHP version, there will be no patch for you at all — and every future vulnerability stays open. That is a modernisation problem, not a patching problem; our [business modernization](https://thetrifusion.in/services/business-modernization) work covers exactly this kind of upgrade path.

### What to do now

1. Run `php -v` on each server (and check the PHP version in your hosting panel for shared hosting).
2. Book a short maintenance window tonight or tomorrow to apply the new release once your OS vendor, Docker base image or hosting provider ships it.
3. Rebuild Docker images that use `php:*` base images — an updated base image does not update containers that are already running.
4. If you are on an unsupported PHP version, plan the upgrade now: test on staging, check plugin and framework compatibility, and keep a rollback.

If your site is a WordPress or custom PHP build that has drifted out of date, our [website development team](https://thetrifusion.in/services/website-development) can audit and upgrade it.

## 4. The Redis incident: a lesson about CI secrets, not just Redis

The [Redis security incident post](https://redis.io/blog/security-incident-redis-development-systems-122026/) is worth reading even if you do not use Redis, because the attack path is one that many Indian product teams are exposed to.

According to Redis:

- On **13 December**, the attacker accessed a service Redis uses to manage software test results, then used a compromised access key to read stored credentials.
- On **14 December**, using compromised GitHub tokens, the attacker added malicious GitHub Actions workflows to public and internal repositories. The workflows exposed credentials through job output or files.
- The attacker retrieved **8.4 MB of backup data from 26 entry-level Redis databases** purchased through third-party services; Redis says it contacted all affected owners and the exposure does not extend to other tiers.
- Redis says it has **no confirmed tampering** of Redis packages or container images in the logs it reviewed, but its release review continues, verification of the Terraform provider 2.21.0 is pending, and a later update on 16 December says Redis **replaced the previous Open Source signing key** and created separate signing keys for APT and RPM.

### Practical takeaways

- Keep **APT signature verification enabled** (Redis's own guidance). If you install or update from packages.redis.io, follow Redis's APT or RPM instructions to remove the old signing key and configure the replacement before your next install or update.
- If you installed or updated Redis Software on or after 14 December, follow Redis's guidance in that post.
- Most important: audit **your own** GitHub Actions. Long-lived personal access tokens, secrets available to every workflow, and third-party CI services with broad access keys are exactly what this attacker used.

## The 72-hour action checklist

Use this as a working checklist. Assign an owner and a deadline to each line.

| # | Action | Priority | Done when |
|---|---|---|---|
| 1 | Inventory all Linux hosts, kernels, containers and node pools | Day 1 | Spreadsheet with host, distro, kernel, owner |
| 2 | Patch + reboot multi-tenant hosts (K8s nodes, Docker hosts, CI runners) for Dirty Wrap | Day 1 | `uname -r` shows fixed distro kernel |
| 3 | Apply the `tls` module mitigation where reboot must wait | Day 1 | `lsmod | grep -w tls` is empty |
| 4 | Upgrade PgBouncer to 1.26.2; confirm it is not internet-facing | Day 1–2 | Version check + firewall review |
| 5 | Audit PostgreSQL roles with expired or empty passwords | Day 2 | Roles dropped or reset |
| 6 | Apply PHP security releases once your vendor ships them; rebuild images | Day 2–3 | `php -v` shows patched version in prod |
| 7 | List any servers on end-of-life PHP or kernels | Day 3 | Upgrade plan with dates |
| 8 | Rotate GitHub tokens and CI secrets older than 90 days; restrict workflow permissions | Day 3 | Token inventory updated |
| 9 | Review logs for unusual root logins, new SUID files, new cron jobs | Day 3 | Review notes saved |
| 10 | Record evidence of what was patched and when | Ongoing | Change log stored |

## India-specific compliance angle: CERT-In

Patching is also a compliance matter in India. The [CERT-In Directions of 28 April 2022](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf) require service providers, intermediaries, data centres and body corporates to report specified cyber incidents to CERT-In within **6 hours** of noticing them, and to keep ICT system logs for a rolling 180 days within Indian jurisdiction.

Two practical points follow:

- **If you find signs of exploitation** (for example, an unexpected root shell or modified system binaries) while patching, your reporting clock may start. Decide in advance who in your company makes that call.
- **Logs are your evidence.** Keeping server, authentication and CI logs is what lets you prove a server was *not* compromised — or find out quickly if it was.

For a broader resilience plan beyond this week, see our guide on [cloud outage and disaster recovery planning for Indian businesses](https://thetrifusion.in/blog/cloud-outage-disaster-recovery-plan-india-2026), and our piece on [why legacy software is a growing target for AI-assisted attacks](https://thetrifusion.in/blog/legacy-software-modernization-ai-cyberattacks-india).

## Risks and limits of this guide

- **Details are still moving.** PHP fixed versions publish today; Redis's investigation is ongoing. Re-check each source before acting.
- **Distro versions differ from upstream.** Always use your distribution's advisory for the exact fixed kernel package.
- **Mitigations have side effects.** Unloading `tls` and `bonding` can break workloads that rely on kernel TLS offload or bonded network interfaces. Test first.
- **Patching is not detection.** If a server was already compromised before you patched, a kernel update will not remove an attacker. Investigate any host where you see suspicious activity.

## Frequently asked questions

### What is Dirty Wrap (CVE-2026-145930)?

Dirty Wrap is a Linux kernel vulnerability in the kTLS module, disclosed on 16 December 2026. It lets an unprivileged local user overwrite the page cache of files they can only read, and the public exploit uses this to gain root. It affects kernels from v4.20 up to v7.4-rc6, plus some distro kernels with backported code.

### Is my AWS EC2 or cloud server affected?

Possibly. The advisory specifically says Ubuntu 22.04, Ubuntu 24.04 and SLES 16.1 on AWS load the `tls` module at boot or login, making it reachable even from containers. Check your distro's advisory, install the fixed kernel and reboot. Managed Kubernetes users should upgrade node images.

### Which kernel versions fix Dirty Wrap?

Upstream stable fixes are in 6.1.195, 6.6.165, 6.12.122, 6.18.68 and 7.3.9, and in v7.4-rc6. Distro kernels have their own version numbers, so use your distribution's security notice to find the right package.

### Does Dirty Wrap affect shared hosting websites?

It affects the underlying Linux server, which your hosting provider controls. On shared hosting you cannot patch the kernel yourself, so ask your provider whether they have applied the fix. What you *can* control is your PHP version and your application's plugins.

### Which PHP versions get the 17 December 2026 security release?

According to php.net, all supported PHP versions receive security releases on 17 December 2026 between 14:00 and 14:30 UTC (19:30–20:00 IST). Check [php.net](https://www.php.net/) for the released versions and fixed version numbers once they are out. End-of-life PHP versions do not get these fixes.

### Do I need to upgrade PgBouncer if it is on a private network?

Yes, but the urgency is lower. Several of the ten CVEs can be exploited by an unauthenticated client who can reach PgBouncer, and one lets a user with a valid login run SQL as another user in transaction pooling mode. Private networking reduces exposure; the upgrade to 1.26.2 removes it.

### Should I stop using Redis after the breach?

Redis's post says there is no confirmed tampering of packages or container images in the records it reviewed, and only 26 entry-level databases had backups exposed. Keep APT signature verification on, follow Redis's guidance if you installed or updated on or after 14 December, and use this as a prompt to audit your own CI secrets.

### Do I need to report a vulnerability to CERT-In?

A vulnerability you patch is not by itself an incident. If you find evidence that a system was actually compromised, the CERT-In Directions of April 2022 require reporting specified incidents within 6 hours of noticing them. Take legal advice for your specific situation.

## Need a hand with this week's patch cycle?

If you would rather have experienced engineers plan the rollout, test mitigations on staging and keep a clean change log, TheTriFusion's [DevOps team](https://thetrifusion.in/services/devops) can help — from kernel and container patching to CI secret hygiene and long-term upgrades. Message us on WhatsApp or call **+91 63781 33780**, or [request a quote](https://thetrifusion.in/contact).

*— TheTriFusion team, Jaipur. Published 17 December 2026.*
