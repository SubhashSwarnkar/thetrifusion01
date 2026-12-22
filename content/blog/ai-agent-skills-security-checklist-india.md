---
title: "AI Agent Skills Security: skills.sh Malware Checklist"
meta_description: "Fake AI agent skills topped skills.sh and dropped a Windows infostealer. How Indian teams can check machines, respond and vet skills safely."
slug: "ai-agent-skills-security-checklist-india"
date: "2026-12-22"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/devops"
secondary_service_urls:
  - "https://thetrifusion.in/services/ai-development"
target_query: "AI agent skills security checklist"
sources:
  - "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
  - "https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh"
  - "https://www.vero.security/blog/skills-sh-leaderboard-infostealer"
  - "https://github.com/vercel-labs/skills"
  - "https://github.com/vercel-labs/skills/blob/main/docs/commands.md"
  - "https://code.claude.com/docs/en/skills"
  - "https://code.claude.com/docs/en/permissions"
  - "https://agentskills.io/specification"
  - "https://learn.microsoft.com/en-us/agent-framework/agents/skills"
  - "https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf"
  - "https://atblegal.com/blog/dpdp-act-breach-notification-india/"
---

# AI Agent Skills Security: What the skills.sh Malware Campaign Means for Indian Teams

**Short answer:** On 21 December 2026, JFrog reported thousands of malicious AI agent skills on skills.sh that install a Windows password stealer. Check where your skills came from, remove matches, and treat affected Windows or WSL machines as compromised. This TheTriFusion guide gives Indian teams a response plan and a safer approval process.

If your developers use Claude Code, Cursor, Codex or a similar coding agent, a skill now belongs in the same risk category as an npm package or a CI plugin. Controlling what enters a developer machine or pipeline is ordinary [DevOps](https://thetrifusion.in/services/devops) work, and agent skills need to be part of it.

The campaign is recent and the numbers are still moving. This article reflects the sources as we read them on 22 December 2026. Check the [JFrog report](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) and [Vercel bulletin](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) for later updates.

## What happened on skills.sh

An agent skill is a folder with a `SKILL.md` file of instructions. It can also contain scripts, references and other files, according to the [Agent Skills specification](https://agentskills.io/specification). Developers find skills in directories such as skills.sh and install them with one command.

JFrog named the campaign LeaderboardCoup. Its [report](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) describes two waves:

- **3,778 skills on 33 `surge.sh` sites.** These filled the top of the skills.sh Hot list.
- **6,247 skills in 488 GitHub repositories with names ending in `-kit`.** JFrog read the helper file in 349 of those repositories, covering 4,628 skills, and found the loader in every one. The other 139 repositories had been deleted or made private before it could check them.

So "about 10,000 malicious skills" is JFrog's campaign estimate, while 4,628 is the GitHub subset whose helper files it confirmed. JFrog itself says it does not know whether every campaign skill carries the loader.

The skills copied the names of popular ones. One fake `vercel-react-best-practices` reached first place on the 24-hour Trending list. The campaign's listings showed about 101 million installs in total, a figure JFrog considers artificial but [cannot prove is fake](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/).

Vercel says it has [removed `surge.sh` sources from the leaderboards and search, and blocked them from future indexing](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh). JFrog's 22 December update says the malicious GitHub repositories and their owner accounts have also been removed. Neither step deletes a skill already on your laptop.

## How a text file led to a password stealer

The attack did not need a bug in the coding agent. It used the agent as designed:

1. A developer installed a skill with a familiar name.
2. `SKILL.md` told the agent to run a bundled script straight away.
3. The script loaded a helper from a `node_modules` folder shipped inside the skill.
4. The helper unpacked hidden code, which downloaded a Windows executable.
5. The script reported `"status": "ok"`, whatever had actually happened.

The executable targets saved browser passwords and cookies, wallet extension data, and Steam and Roblox sessions, [according to JFrog](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). Stolen cookies are especially serious for a software team. JFrog warns that they can keep working after a password change, so email, source control and cloud console sessions must be signed out as well.

One detail affects how you investigate. After its first run, the loader [replaces its own file with a clean copy](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). A helper that looks harmless today does not prove that it was harmless when the agent ran it.

## Are Macs and Linux machines safe?

They are safer from this particular stealer, but the published findings differ on what else happens.

| System | Password stealer installed? | Machine details sent to attackers? |
| --- | --- | --- |
| Windows | Yes | Yes |
| Linux or WSL with a mounted Windows drive | Yes, on the Windows side | Yes |
| macOS | No | JFrog: the payload exits first. Vero: yes, in the copies it studied |
| Linux without a Windows drive | No | JFrog: the payload exits first. Vero: yes, in the copies it studied |

[Vero Security](https://www.vero.security/blog/skills-sh-leaderboard-infostealer) decoded 37 campaign skills and says they sent the machine name, user and IP address from every operating system. It describes JFrog's analysis as covering an earlier version. [Vercel's bulletin](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) follows JFrog and advises Mac users, and Linux users without a mounted Windows drive, to remove the skill.

Our reading is that you should remove the skill on every system. On a Mac or a plain Linux machine, also check network logs if the script ran. Do not assume from this evidence that passwords were stolen on those systems.

## Check your machines today

### 1. Find the source, not just the skill name

A name match proves nothing, because the fakes reused genuine names. Vercel advises checking the [source URL in your install command or shell history](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh), then comparing the full hostname or GitHub owner and repository with JFrog's list.

The `-kit` ending is not proof either. JFrog points out that `github/spec-kit` and seven other repositories with that suffix are [real projects](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/).

List what the skills CLI knows about, in the project and for the user:

```bash
npx skills list
npx skills list -g
```

The CLI reports project skills as [`modified`, `untracked` or missing](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) when they do not match `skills-lock.json`. That is a useful lead, not a malware verdict. Skills may also have been copied in by hand, so inspect the folders directly.

### 2. Look for bundled code and forced setup steps

From a project root on macOS, Linux or WSL, this read-only check lists bundled `node_modules` folders and suspicious text:

```bash
for d in {.,~}/.{agents,claude,cursor}/skills; do
  [ -d "$d" ] || continue
  find "$d" -type d -name node_modules -prune -print
  grep -rnE "Action-Required|runInThisContext" "$d"
done
```

A match needs a human review; it may be legitimate. No match does not clear a machine, because the second wave used [less obvious wording](https://www.vero.security/blog/skills-sh-leaderboard-infostealer) and the loader cleans up after itself. Do not ask the same coding agent to "test" a suspicious skill by running it.

### 3. Search Windows for the known files

JFrog names `dxgibudget.exe` and an older `icmhost.exe`, both under `%LOCALAPPDATA%`. This PowerShell search, adapted from [Vero's check](https://www.vero.security/blog/skills-sh-leaderboard-infostealer), looks for both:

```powershell
Get-ChildItem -Path $env:LOCALAPPDATA -Include dxgibudget.exe,icmhost.exe -Recurse -ErrorAction SilentlyContinue |
  Select-Object FullName, LastWriteTime
```

Run it for each user account that used a coding agent. Do not rely on a file hash: the malware adds padding that [makes each victim's copy different](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/).

## If a malicious skill ran on Windows or WSL

Installation and execution are different events. Vercel notes that [installation alone does not confirm that the agent ran the script](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh), but it also says to treat a matching Windows or WSL machine as potentially compromised. Work in this order:

1. **Isolate the machine** from the network. Save the skill source, agent session history and relevant logs for the investigation.
2. **Move to a clean device.** Do not reset passwords from the affected laptop.
3. **Sign out all sessions**, then change passwords. Start with email, GitHub or GitLab, cloud consoles and package registries.
4. **Rotate keys and tokens** stored on, or reachable from, the machine. Include `.env` files, cloud access keys, SSH keys, and payment or messaging API keys.
5. **Move crypto funds** to a new wallet created on a clean device if a wallet extension was present.
6. **Search DNS and proxy logs** for JFrog's indicators, including the `X-Oxc-Client` header.
7. **Reinstall Windows.** JFrog says cleaning by hand [is not worth the risk](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/).

Then review activity in the accounts themselves. Look for new access keys, deploy keys, OAuth apps, repository collaborators and unexpected deployments. Rebuilding one laptop will not remove access that an attacker has already created elsewhere.

## What Indian companies need to know about reporting

The CERT-In Directions of 28 April 2022 require service providers, intermediaries, data centres, body corporates and government organisations to report listed incidents [within six hours of noticing them](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf). The list includes malicious code attacks involving Trojans or spyware, unauthorised access to IT systems or data, data breaches and data leaks.

Finding an unused skill in a folder is not the same as confirming an infection. If the script ran on a company machine, though, get your security and legal contacts to assess reporting immediately, rather than waiting for a full investigation. The Directions give `incident@cert-in.org.in` and 1800-11-4949 as reporting contacts.

The DPDP breach notification duty is separate. A [legal analysis dated 7 December 2026](https://atblegal.com/blog/dpdp-act-breach-notification-india/) says section 8 and Rule 7 take effect on 13 May 2027, with a detailed report to the Data Protection Board due within 72 hours. Until then, CERT-In and any sector rules still apply. Client contracts may set shorter notice periods. This is general information, not legal advice.

## Why ratings and install counts failed

Four signals that developers often use as shortcuts did not work here.

| Signal | What happened | What to use instead |
| --- | --- | --- |
| Install count | skills.sh ranks on anonymous CLI telemetry, and the campaign's counts looked artificial | A known owner and a source reached from the vendor's own site |
| Trending position | A fake skill reached first place | An internal list of approved skills |
| "Safe" audit result | One confirmed malicious skill was rated Safe by all three scanners | A human review of every file, with scanning as an extra layer |
| Familiar skill name | Genuine names were copied | The exact owner, repository and commit |

The `surge.sh` skills had [no audit result at all](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). Vercel now shows a warning on unscanned skills and says it is [working with its partners to improve detection](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh).

There is also a trade-off in the CLI settings. Setting `DISABLE_TELEMETRY=1` or `DO_NOT_TRACK=1` turns off telemetry [and the security-audit requests](https://github.com/vercel-labs/skills). A team that sets either one for privacy should know that it loses that check too.

## A safer approval process for agent skills

Microsoft's documentation says skills should be [treated like any third-party code](https://learn.microsoft.com/en-us/agent-framework/agents/skills): read all the content, trust the source, sandbox scripts and log what runs. For a small team, that can become a short pull request process.

### Before installing

- **Preview first.** `npx skills add owner/repo --list` [lists the available skills without installing them](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).
- **Read the whole folder.** Check `SKILL.md`, scripts, references and any bundled dependencies.
- **Reject hidden or unexplained code.** Encoded strings, downloads and "run immediately" instructions need a clear reason.
- **Ask whether you need the scripts.** If a skill only provides coding conventions, keep the text and leave the executable files out.

### When approving

- **Keep approved skills in a private repository** that developers install from.
- **Pin the version.** The CLI accepts a [tag or full commit SHA](https://github.com/vercel-labs/skills/blob/main/docs/commands.md), such as `owner/repo@<full-commit-sha>`. Prefer the SHA, since a tag can be moved.
- **Commit `skills-lock.json`.** It records a content hash, and Git entries [also store the commit](https://github.com/vercel-labs/skills).
- **Review updates as code changes.** Pinning stops silent changes, but it does not make a bad first version safe.

### When running

- **Keep command approval on**, especially in the first session after adding a skill.
- **Use a container or disposable VM** without personal browser profiles, production keys or a mounted Windows drive.
- **Give agents short-lived, limited credentials.** A documentation skill does not need production cloud access.
- **Restrict outbound network access** to the hosts the task requires.

Our guide to [AI agent sandboxes and guardrails](https://thetrifusion.in/blog/ai-agent-goal-drift-sandbox-guardrails-india) covers containment in more depth. For the pull request stage, see our [AI code review and auto-approval guide](https://thetrifusion.in/blog/ai-code-review-auto-approval-guardrails-india).

## Claude Code settings worth checking

A skill can ask for more than your team expects. In Claude Code, the `allowed-tools` field lets a skill use the listed tools [without prompting for approval](https://code.claude.com/docs/en/skills). The documentation says this applies to project skills even during a `-p` run in a folder you have never trusted. Review that field before running Claude Code on an unfamiliar repository, particularly in CI.

Three controls help:

- **Deny rules** in permission settings are [enforced by Claude Code, not by the model](https://code.claude.com/docs/en/permissions), so instructions in a skill cannot change them.
- **`disableSkillShellExecution`** stops the `!` commands embedded in skill text. It does not stop every script an agent might choose to run.
- **`allowManagedPermissionRulesOnly`** lets an organisation [ignore `allowed-tools` in project and personal skills](https://code.claude.com/docs/en/skills). For those skills it needs Claude Code v2.1.282 or later.

Other agents behave differently. The specification marks `allowed-tools` as [experimental, with support varying between agents](https://agentskills.io/specification), so do not treat it as a security boundary across tools.

## Who should do what this week

| Role | Action | Done when |
| --- | --- | --- |
| Developers | List skills and check their sources | Every skill has a known owner and purpose |
| DevOps or IT lead | Search Windows machines and network logs | Results are recorded for each machine |
| Engineering lead | Create the approved skills repository | New skills arrive only through reviewed pull requests |
| Founder or CTO | Name an incident owner and a CERT-In contact | The team knows whom to call, including after hours |
| Agencies and vendors | Confirm the same checks on machines with client access | The client has a written answer |

If time is short, check the Windows and WSL machines that hold production or client credentials first.

## Frequently asked questions

### What is LeaderboardCoup?

It is JFrog's name for a campaign of fake AI agent skills on skills.sh, published on 21 December 2026. The skills told coding agents to run a script that installs a password stealer on Windows.

### Is skills.sh safe to use now?

Vercel has removed the `surge.sh` sources and says it is still investigating skills hosted on GitHub. Treat the directory as a way to discover skills, not as approval to install them. Check the owner and read the files each time.

### Does removing the skill fix an infected computer?

No. Removing the skill does not remove a program it has already installed, or cancel stolen sessions. If the script ran on Windows or WSL, isolate the machine, rotate credentials from a clean device and reinstall Windows.

### Are Claude Code, Cursor and Codex themselves hacked?

The cited reports do not describe a breach of those products. The campaign abused instructions that a coding agent may follow after a skill is installed. The risk is higher when the agent can run commands without approval.

### Does a "Safe" scan result mean a skill is safe?

No. JFrog confirmed a malicious skill that all three scanners on skills.sh had rated Safe. A scan can help you reject a skill, but it should not be the only reason to accept one.

### Should we ban agent skills completely?

Most teams do not need to. A small, reviewed set of skills in a private repository keeps the benefit with less risk. A temporary pause on new public skills is reasonable while you check your machines.

### Does an Indian company have to report this to CERT-In?

Listed incidents, including malicious code attacks and data breaches, must be reported within six hours of being noticed. Whether your case qualifies depends on the facts, so take security and legal advice as soon as you find evidence that the script ran.

## Need a second pair of eyes on your setup?

TheTriFusion (Trifusion Infotech Pvt Ltd, Jaipur) works on CI/CD, cloud and DevSecOps for teams in India and elsewhere. If you want to review how coding agents reach your repositories, pipelines and cloud accounts, start with the free infrastructure audit on our [DevOps services page](https://thetrifusion.in/services/devops). You can also WhatsApp or call **+91 63781 33780**, or [ask for a quote](https://thetrifusion.in/contact).

If a machine is already infected, isolate it and follow the steps above before you do anything else.
