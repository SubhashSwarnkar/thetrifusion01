---
title: "SIM Binding Rules 2027: Guide for Apps and Businesses"
meta_description: "India's SIM binding rules took effect on 1 January 2027. See which apps are covered, how Android and iOS checks differ, and what businesses should do."
slug: "sim-binding-2027-messaging-apps-business-guide-india"
date: "2027-01-01"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/mobile-app-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/android-app-development"
  - "https://thetrifusion.in/services/ios-app-development"
  - "https://thetrifusion.in/services/crm-erp-development"
target_query: "SIM binding rules India 1 January 2027"
sources:
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1"
  - "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197146&reg=3&lang=2"
  - "https://www.dot.gov.in/static/uploads/2026/10/4942fd5009e1be49adf1cfb3a8fa6ff8.pdf"
  - "https://internetfreedom.in/sim-binding-starts-on-1-january-2027-dot-has-not-published-the-directions-that-require-it/"
  - "https://help.arattai.in/portal/en/kb/articles/sim-binding"
  - "https://www.arattai.in/blog/sim-binding-on-arattai.html"
  - "https://developer.android.com/reference/android/telephony/SubscriptionManager"
  - "https://developer.apple.com/documentation/coretelephony/ctcarrier"
  - "https://developer.apple.com/documentation/messageui/mfmessagecomposeviewcontroller"
  - "https://support.google.com/googleplay/android-developer/answer/9047303?hl=en"
  - "https://faq.whatsapp.com/647349420360876"
  - "https://developers.facebook.com/docs/whatsapp/cloud-api/overview"
  - "https://www.indiatoday.in/technology/news/story/sim-binding-starts-today-here-is-what-changes-on-whatsapp-arattai-other-messaging-apps-3072685-2027-01-01"
  - "https://gadgets.beebom.com/news/whatsapp-sim-binding-rolling-out-india-android-ios"
  - "https://www.moneycontrol.com/technology/sim-binding-now-in-effect-for-whatsapp-telegram-and-six-other-apps-what-users-in-india-should-know-article-14114963.html"
  - "https://www.cnbctv18.com/india/whatsapp-begins-sim-binding-tests-in-india-ahead-of-january-1-deadline-what-changes-20057081.htm"
---

# SIM Binding in India from 1 January 2027: A Technical Guide for App Teams and Businesses

**Short answer:** From 1 January 2027, major messaging apps in India must create new accounts only with SIM binding and gradually bind existing accounts. TheTriFusion explains what changed, how Android and iOS implementations differ, and how app teams and businesses can update verification flows without locking out legitimate users.

*By TheTriFusion team · 1 January 2027*

The Ministry of Communications set out the current requirements in a [12 December 2026 press release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1). For [mobile app development](https://thetrifusion.in/services/mobile-app-development) teams, checking a phone number once at sign-up is no longer enough: the app must also confirm that the SIM for that number is present on the device. This guide covers the regulatory position and a reference design for Indian apps, followed by a continuity plan for businesses that use WhatsApp and similar apps to talk to customers.

## What the Department of Telecommunications requires from 1 January 2027

The December 2026 announcement separates accounts into three cases:

- **New accounts:** Since 1 January 2027, providers must create new user accounts only with SIM binding.
- **Accounts existing on 31 December 2026:** Providers must try to complete binding automatically by checking through the app for the SIM of the registered mobile number. Users on dual-SIM phones, devices without a SIM, or devices with a different SIM may receive in-app instructions.
- **Web versions:** A laptop or desktop can continue to use the web version after linking it to the SIM-based device. The computer itself does not need a SIM.

If automated binding fails despite notifications and online assistance, a provider may apply phased restrictions and eventually log the account out after giving adequate opportunity. Logged-out users can return after meeting the SIM binding requirements and the app's terms. That release does not set a final date for the transition or specify which features must be restricted first.

The stated purpose is to stop criminals from registering an account with a SIM and then continuing to use that account without it, which makes them harder to identify. The government's [original explanation on 1 December 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197146&reg=3&lang=2) listed phishing, digital arrest, impersonation and investment scams among the problems it wanted to address.

### How the requirement changed between 2025 and 2027

| Date | Development | Meaning for implementation |
|---|---|---|
| 22 October 2025 | Amendment to the Telecommunications (Telecom Cyber Security) Rules, 2024, notified as G.S.R. 771(E) | Introduced obligations for telecom identifier user entities and the mobile number validation platform |
| 28 November 2025 | DoT issued directions to major app-based communication services | Named WhatsApp, Telegram, Snapchat, Arattai, ShareChat, Josh, JioChat and Signal; required continuous linkage to a specific active SIM |
| 26 February 2026 | DoT clarifications | Arattai says these cover check frequency and linked devices |
| 2 April 2026 | Rajya Sabha answer reported by IFF | Compliance timeframe moved to 31 December 2026; web logouts became risk-based |
| 10 December 2026 | DoT letter to six services, reported by IFF | Described a graded transition for existing users |
| 12 December 2026 | Public press release | Fixed 1 January 2027 for new accounts and described automated migration |

Sources: [DoT consolidated rules](https://www.dot.gov.in/static/uploads/2026/10/4942fd5009e1be49adf1cfb3a8fa6ff8.pdf), [PIB 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197146&reg=3&lang=2), [Arattai](https://www.arattai.in/blog/sim-binding-on-arattai.html), [Internet Freedom Foundation](https://internetfreedom.in/sim-binding-starts-on-1-january-2027-dot-has-not-published-the-directions-that-require-it/) and [PIB 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1).

The original directions required web logout at least every six hours. [PIB 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197146&reg=3&lang=2) Do not rebuild that fixed interval; [India Today](https://www.indiatoday.in/technology/news/story/sim-binding-starts-today-here-is-what-changes-on-whatsapp-arattai-other-messaging-apps-3072685-2027-01-01) reported on 1 January 2027 that the six-hour proposal was dropped in favour of risk-based logout, consistent with the 2 April 2026 Rajya Sabha answer cited by IFF.

### Where the public record is incomplete

The Internet Freedom Foundation (IFF), which opposes the mandate, wrote on 16 December 2026 that DoT had not published the four communications containing the detailed directions. IFF says the 10 December letter went to six services: WhatsApp, Telegram, Signal, Arattai, ShareChat and JioChat, dropping Snapchat and Josh. It also notes that this letter described optional steps for existing users, unlike the mandatory wording of the 12 December release. The letter reportedly retained earlier risk-based checks. IFF, citing ThePrint, attributes a minimum check frequency of once every 24 hours to the February 2026 communication. [IFF's analysis](https://internetfreedom.in/sim-binding-starts-on-1-january-2027-dot-has-not-published-the-directions-that-require-it/)

If your company has received a DoT direction, build against that direction and take legal advice on it. If it has not, do not treat the press release as a complete engineering specification.

## Who needs to act, and who should only prepare

The amended rules define a telecommunication identifier user entity (TIUE) as a person, other than a licensee or authorised entity, that uses telecommunication identifiers to identify customers or users or to provide or deliver services. Under rule 4(3), TIUEs must comply with directions and standards issued by the Central Government to prevent misuse of such identifiers. The rules also allow the government, in cases requiring immediate action, to order a TIUE to temporarily suspend use of a specific identifier. [Consolidated TCS Rules](https://www.dot.gov.in/static/uploads/2026/10/4942fd5009e1be49adf1cfb3a8fa6ff8.pdf)

That definition is broad, but the published SIM binding directions were addressed to major app-based communication services. A food-delivery app, online shop or clinic app that sends a login OTP has not automatically been issued the same direction. IFF argues that the same legal basis could support an extension, so keep authentication modular rather than adding phone permissions to every app pre-emptively. [IFF](https://internetfreedom.in/sim-binding-starts-on-1-january-2027-dot-has-not-published-the-directions-that-require-it/)

| Your product or setup | Current position | Recommended action |
|---|---|---|
| Messaging app named in a DoT direction | Direct obligation | Implement binding for new accounts and migrate existing users under the direction |
| E-commerce, booking or SaaS app using phone OTP | Covered by the broad TIUE definition, but not by the named SIM binding list | Keep existing login unless advised otherwise; review identifier-suspension handling |
| Shop or agency using WhatsApp Business app | Indirectly affected as a user | Inventory business SIMs, primary phones and linked devices |
| Team sending messages through Cloud API | Depends on the platform provider and number registration | Ask Meta or your solution provider how the rules affect your specific setup |

Do not confuse SIM binding with mobile number validation. The Mobile Number Validation (MNV) platform created by the same amendment checks whether a telecommunication identifier corresponds to the user recorded by a telecom operator. Rule 7A allows TIUEs to request validation for a fee, leaves the decision on a TIUE's own (suo motu) request with the Central Government, and requires compliance with data protection laws. [TCS Rules](https://www.dot.gov.in/static/uploads/2026/10/4942fd5009e1be49adf1cfb3a8fa6ff8.pdf) 

## What WhatsApp and Arattai are doing differently

**WhatsApp** uses permission-based checks. [CNBC TV18 reported on 18 December 2026](https://www.cnbctv18.com/india/whatsapp-begins-sim-binding-tests-in-india-ahead-of-january-1-deadline-what-changes-20057081.htm) that WhatsApp added a SIM permission option under Account settings in a phased rollout. [India Today](https://www.indiatoday.in/technology/news/story/sim-binding-starts-today-here-is-what-changes-on-whatsapp-arattai-other-messaging-apps-3072685-2027-01-01) adds that the app warns users about losing access if they remove or replace the registered SIM. [Beebom reported on 1 January 2027](https://gadgets.beebom.com/news/whatsapp-sim-binding-rolling-out-india-android-ios) that the rollout had reached Android and iOS users in stages, that restrictions are added gradually rather than all at once, and that WhatsApp has not said when every existing account will be covered.

**Arattai** asks the user to send a pre-filled SMS. Its [help centre](https://help.arattai.in/portal/en/kb/articles/sim-binding) documents the following product behaviour, which applies to Arattai and should not be read as a government specification:

- Only +91 accounts require SIM binding. Accounts from other countries can still use SMS OTP.
- A primary device must be a phone with the registered physical SIM or an active eSIM. Web, TV and a second phone are companion devices.
- Android opens the default messaging app; iOS opens a composer inside Arattai.
- Verification on a new primary device signs out other sessions, which must then be linked again. Its Zoho Flow, Zapier and IFTTT integrations remain connected.
- Arattai allows up to 20 verification messages per day. Standard SMS charges may apply.
- On iOS versions earlier than iOS 27, Arattai says it cannot detect a SIM change on the primary device, so companion devices keep working.

The help page is not fully consistent about what happens after a SIM change. Its FAQ says a user who removes the SIM stays signed in and can read existing chats but cannot send or receive messages until verifying again, and its iOS note refers to a read-only mode. Its Android data section says a confirmed SIM change signs the user out. App teams should not copy either behaviour as a rule; decide your own restriction policy and state it consistently in the product and help text.

[Arattai's announcement](https://www.arattai.in/blog/sim-binding-on-arattai.html) adds that verification works while roaming if the SIM can send SMS, and that it does not request permission to read SMS. Businesses using several devices should note that reinstalling or changing the primary phone can mean relinking those devices.

## Platform constraints on Android and iOS

### Android telephony APIs

Android's [SubscriptionManager reference](https://developer.android.com/reference/android/telephony/SubscriptionManager) provides `getPhoneNumber()`, added in API level 33. It requires `READ_PHONE_NUMBERS`, `READ_PRIVILEGED_PHONE_STATE` or carrier privileges. It can return an empty string, and the number format varies; Google suggests converting it to E.164 before programmatic comparison.

More importantly, Google states that the availability and correctness of the number depend on the source and network, and that additional verification is needed for security-related or sensitive scenarios. An empty result therefore cannot safely be treated as proof that the user removed the SIM.

Other useful details from the same reference:

- `getActiveSubscriptionInfoList()` returns currently active SIMs visible to the caller and requires `READ_PHONE_STATE` or carrier privileges. It was added in API level 22.
- `getAllSubscriptionInfoList()`, added in API level 34, also includes SIMs that were previously inserted. Do not use that list as evidence of current presence.
- A subscriptions-changed listener can notify the app when active subscriptions change. On API level 31 and later, use the `addOnSubscriptionsChangedListener()` overload that accepts an Executor; the single-argument overload is deprecated.

Because `getPhoneNumber()` is not available below API level 33, older devices need another verification path.

### iOS constraints

Apple's [CTCarrier documentation](https://developer.apple.com/documentation/coretelephony/ctcarrier) marks that carrier-information class as deprecated from iOS 16.0, with no replacement. Building an iPhone binding flow around carrier metadata is therefore fragile.

Apple's [MFMessageComposeViewController](https://developer.apple.com/documentation/messageui/mfmessagecomposeviewcontroller) displays a standard interface for composing SMS or MMS messages. The app can pre-fill recipients and text, but the user can edit the values or cancel. Apple also says the interface does not guarantee delivery. Your backend must wait for the actual incoming message; a result from the compose screen is not proof of verification.

### SMS permissions on Google Play

[Google Play restricts SMS and Call Log permissions](https://support.google.com/googleplay/android-developer/answer/9047303?hl=en), including `SEND_SMS`, `READ_SMS` and `RECEIVE_SMS`. Apps need to qualify under the policy and declare these permissions through Play Console, or risk removal. Opening the default messaging app with a pre-filled message, as Arattai does, avoids these permissions and lets the user approve any SMS charge. The same help page announces a change effective 27 January 2027: account verification by phone call will no longer be a permitted use of `READ_CALL_LOG`, and Google points developers to the Digital Credentials API or the SMS Retriever API instead.

### Choosing a verification design

| Approach | Best fit | Advantage | Main drawback |
|---|---|---|---|
| Local Android subscription check | Existing users, Android API 33+ | Can migrate users without a manual step | Permissions, empty or inconsistent numbers, client-side result |
| User-sent SMS challenge | Android and iOS sign-up, reinstall, fallback | Works across both platforms without SMS permissions | User may pay for SMS; fails without SMS service or roaming |
| Incoming SMS OTP | General apps outside the named directions | Familiar and works even when the code is read on another device | Only proves access to the number at one moment |

A practical combination is local detection for routine checks plus a server-verified SMS challenge for registration and recovery.

## A reference architecture for SIM binding

This is a recommended design, not a DoT-prescribed protocol; its limits are illustrative.

```text
Primary phone                     Backend                       SMS gateway
     |  1. Request challenge --------> |
     |  <-------- nonce + destination -|
     |  2. User sends SMS ---------------- SMS ------------------> |
     |                                 | <--- sender + message ---- |
     |                                 | 3. Match nonce, sender, expiry
     |  4. Poll challenge status ----> |
     |  <--- session bound to device --|
     |                                 |
     |  5. Change detected / periodic check
     |  -----------------------------> | 6. Update binding state
     |                                 |
Web / second phone -- linked session ->| 7. Inherit restrictions
```

### Registration

1. The user enters a number, and the server normalises it to E.164.
2. The server creates a random, single-use challenge tied to that number, the current app installation and a short expiry, such as ten minutes. It stores a hash of the challenge.
3. The app opens a message to the service's inbound SMS number with the challenge pre-filled and warns that the user's plan may charge for sending it.
4. The inbound gateway forwards the sender number and message to the backend over an authenticated connection.
5. The backend accepts the result only if the challenge is unused, unexpired and matches the expected sender, consuming it atomically to prevent duplicate sessions.
6. The server creates a primary-device session associated with a device key generated during registration.

Authenticate gateway callbacks and keep verification codes out of application logs.

### Ongoing checks and state

Keep binding state on the server so that changing the mobile app or modifying local storage cannot silently restore access. A useful state model is:

| State | Typical trigger | Suggested behaviour |
|---|---|---|
| Pending | New registration has started | Do not create an active account until verification succeeds |
| Bound | Server verification succeeded | Allow normal use |
| Uncertain | Permission denied, empty number, temporary telephony error | Retry, explain the problem, offer fallback verification |
| Reverification needed | Confirmed different SIM or removed SIM | Notify the user and allow verification again |
| Restricted | Repeated failure after support | Limit new messages or new device links, while keeping help reachable |
| Logged out | Adequate opportunity has passed | Revoke sessions; allow recovery |

Separating uncertain results from confirmed mismatches reduces false restrictions. For example, an Android telephony call can fail while the telephony process is unavailable, as documented in [Google's API reference](https://developer.android.com/reference/android/telephony/SubscriptionManager). Treat that case as retryable. The same exception is also thrown when the device lacks telephony subscription support, which is a permanent condition that needs a fallback, not repeated retries.

Apply changes to companion sessions through the same account state. When a user logs out of the primary device or replaces it, revoke linked sessions on the server and notify connected clients. Let users review and remove linked devices from the primary phone.

### Data to store

Store only what operation and auditing require: account identifier, phone number, primary device identifier, binding status, verification method, timestamps and reason codes. Avoid collecting IMEI or other permanent hardware identifiers without a documented need.

As a privacy-oriented example, [Arattai](https://help.arattai.in/portal/en/kb/articles/sim-binding) keeps the Android SIM details used to detect changes on the device and stores phone numbers on its servers in encrypted form for debugging and audit. Define retention periods and restrict support access accordingly.

## Worked examples

### Example 1: A dual-SIM salesperson in Jaipur

Consider a hypothetical salesperson whose work chat is registered to SIM 1. SIM 2 is a personal connection used for cheaper mobile data, and the phone is also set to send SMS from SIM 2.

The app should compare the registered number with every active subscription instead of rejecting a dual-SIM phone. DoT specifically identifies dual-SIM devices as a case for in-app guidance. [PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1)

If the salesperson sends an SMS challenge from SIM 2, the server correctly rejects it. Instead of a generic error, explain that the SMS came from a different number and show how to change the sending SIM. [Arattai's troubleshooting guide](https://help.arattai.in/portal/en/kb/articles/sim-binding) similarly asks dual-SIM users to check their default SMS SIM.

### Example 2: Estimating verification traffic

Suppose a hypothetical service has 200,000 existing +91 accounts, and 85% complete automated checks. The remaining 30,000 need assisted verification. At an assumed 1.2 SMS challenges each, the service receives 36,000 inbound messages.

- **User cost:** the user's plan determines any SMS charge, including roaming charges abroad.
- **Provider cost:** inbound gateway fees, integration work and support contacts. Use actual gateway quotes.
- **Latency:** the user waits for the SMS network. Arattai tells users confirmation can take up to a minute. [Arattai help](https://help.arattai.in/portal/en/kb/articles/sim-binding) Show progress and a clear timeout.
- **Load:** migrating all existing users at midnight concentrates gateway and support traffic. Ten daily batches would reduce this example to 20,000 accounts per day.

If accounts are checked periodically, add random offsets to avoid synchronised peaks, and send the server state changes rather than full device details.

### Example 3: A small retailer with a shared counter

A hypothetical Jaipur electronics shop uses the owner's phone as the primary device for its WhatsApp Business account, while staff answer customers from two computers.

[WhatsApp](https://faq.whatsapp.com/647349420360876) supports up to four linked devices and one phone for a WhatsApp Business account. Linked devices work without the phone being online, but the help page says they log out if the phone is unused for over 14 days. Further down, the same page says WhatsApp automatically disconnects linked devices after 30 days of inactivity. The page does not explain how the two periods relate, so plan around the shorter 14-day limit and have the owner open the account on the primary phone regularly.

If the owner travels abroad and removes the Indian SIM, the account may fail its binding check and eventually be logged out, disrupting customer conversations. The owner should complete verification before leaving and keep the Indian SIM active, using a second SIM slot or eSIM for local data if available.

## Business continuity for companies that rely on messaging apps

Most Indian small businesses are users rather than providers, but they still need to protect the accounts that run sales and support.

1. **Make an inventory.** List each business account, registered number, account holder, primary phone and linked-device users, especially numbers registered to former employees.
2. **Secure the SIMs.** Keep business connections active and record how to obtain a replacement from the carrier.
3. **Verify before changing devices.** Complete checks before travel, phone replacement or reinstallation.
4. **Review linked devices.** Remove unknown devices. WhatsApp advises scanning linking QR codes only on its supported applications. [WhatsApp](https://faq.whatsapp.com/647349420360876)
5. **Keep business records in a CRM.** A chat logout should not remove the team's access to leads, orders and support history.
6. **Publish another contact channel.** Keep a website form, support email or phone line available for customers.

Teams needing a shared multi-agent inbox can evaluate the [WhatsApp Business Platform Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api/overview), which Meta describes as a programmatic interface for WhatsApp messages and calls. The December government release does not address Cloud API specifically. Confirm its effect with Meta or your provider before migrating; an API migration is not a documented exemption.

A [CRM and ERP integration](https://thetrifusion.in/services/crm-erp-development) can centralise customer history regardless of which messaging app is used. For the trade-offs between native scheduling and CRM-based follow-ups, see our guide to [WhatsApp scheduled messages versus CRM follow-ups](https://thetrifusion.in/blog/whatsapp-scheduled-messages-vs-crm-follow-ups-india).

## Implementation checklist for app teams

1. **Confirm scope.** Record whether the company received a direct DoT instruction, which services it covers, and which Indian-number accounts are in scope. Save the applicable version of each instruction.
2. **Define the cutoff cohort.** Store a fixed flag for accounts existing on 31 December 2026, using a documented timestamp and the IST boundary.
3. **Gate new registrations.** Ensure the backend cannot issue an active session for a new in-scope account until binding succeeds. Apply the same check to every client, including older app versions.
4. **Implement platform-specific paths.** Use supported Android APIs and alternatives for older versions. Test physical devices on each platform; see TheTriFusion's [Android app development](https://thetrifusion.in/services/android-app-development) and [iOS app development](https://thetrifusion.in/services/ios-app-development) services.
5. **Add server-side challenge verification.** Use expiring, single-use challenges, authenticated gateway callbacks and rate limits per number, device and IP address.
6. **Connect companion sessions.** Record the primary device behind each linked session and its revocation rules.
7. **Design the gradual migration.** Start with automated checks, then show explanations, offer online help, apply limited restrictions and only then log out. Keep policy timings configurable.
8. **Prepare recovery.** Handle replacement SIMs with the same number, number changes, lost phones and reinstalls. Warn users before an action that signs out other devices.
9. **Review privacy and store compliance.** Check manifest permissions, Play Console declarations and the privacy notice.
10. **Test the edge cases below and release in stages.** Monitor verification success, retries, support contacts and unexpected logouts before expanding migration.

### Test matrix

| Scenario | Expected result |
|---|---|
| Single active SIM matching the account | Binding succeeds |
| Active eSIM matching the account | Treated as a valid subscription if the product supports eSIM |
| Dual SIM, registered number in second slot | Both slots are considered; SMS instructions identify the correct line |
| No SIM or Wi-Fi-only tablet | New account blocked; existing user guided |
| Permission denied | Uncertain state and an alternative verification or help path |
| Android returns an empty phone number | No immediate logout |
| SMS sent from the wrong SIM | Challenge fails with a specific explanation |
| User edits or cancels the pre-filled SMS | Challenge fails or times out cleanly |
| Duplicate or expired gateway callback | No extra session is created |
| Roaming with registered SIM retained | User can continue; SMS challenge depends on SMS availability |

## Pitfalls and risks

**Trusting the client.** A mobile client can report an incorrect number or be modified. Android's own documentation says local phone-number data needs additional verification for sensitive use. Keep the final authorisation decision on the server.

**Treating every failure as fraud.** Legitimate users reinstall apps, replace damaged SIMs, deny permissions and travel. Immediate logout turns those events into support incidents and conflicts with the graded transition described for existing accounts. [PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1)

**Assuming binding stops all fraud.** SIM binding does not prove that a message from a contact is genuine, particularly if that contact's account has been taken over. Retain linked-device alerts, suspicious-activity detection and user reporting.

**Neglecting lost-phone recovery.** Users whose phone and SIM are stolen need a way to revoke sessions and recover access with a replacement SIM. Design support recovery so an impostor cannot easily abuse it.

**Collecting too much device data.** Requesting SMS access or uploading subscription details unnecessarily increases privacy exposure and store-review risk. Use the least invasive method that satisfies the requirement.

**Hard-coding unsettled rules.** The requirements have changed several times since November 2025. Store country scope, check intervals and restriction policies as versioned server configuration, and record which version caused each restriction.

## Frequently asked questions

### When did SIM binding for messaging apps start in India?

On 1 January 2027, following DoT directions first issued on 28 November 2025 and an extended compliance deadline of 31 December 2026. New accounts require binding immediately; existing accounts are migrated gradually. [PIB 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197146&reg=3&lang=2), [IFF](https://internetfreedom.in/sim-binding-starts-on-1-january-2027-dot-has-not-published-the-directions-that-require-it/), [PIB 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1)

### Which messaging apps are covered?

The 2025 government announcement named WhatsApp, Telegram, Snapchat, Arattai, ShareChat, Josh, JioChat and Signal. IFF reports that the December 2026 letter went to six of these, excluding Snapchat and Josh, while some 1 January 2027 reports, such as [Moneycontrol](https://www.moneycontrol.com/technology/sim-binding-now-in-effect-for-whatsapp-telegram-and-six-other-apps-what-users-in-india-should-know-article-14114963.html), still list all eight. Check any direction your own company has received rather than relying only on media lists.

### Will existing users be logged out immediately on 1 January 2027?

The 12 December 2026 release describes automated checks, guidance, online assistance and phased restrictions before logout. Users can sign in again after meeting the requirements. [PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1)

### Does WhatsApp Web still work without a SIM in the computer?

Yes. The government says web versions on laptops and desktops can continue after linking to the SIM-based device, and the computer does not need its own SIM. The linked web session still depends on the status of the account on the primary phone.

### Does an eSIM count for SIM binding?

The 12 December government release uses the general term "SIM" and does not discuss eSIM separately. Arattai's documentation explicitly accepts an active eSIM on its primary phone. Check the implementation of each app and test eSIM devices if you are building your own service. [Arattai help](https://help.arattai.in/portal/en/kb/articles/sim-binding)

### Can Indians use these apps while travelling abroad?

Arattai says its verification works while roaming if the SIM can send SMS. Keeping the registered Indian SIM active is therefore the safer option. Removing it and using only a foreign SIM can cause verification to fail. Roaming SMS charges depend on the user's mobile plan. [Arattai blog](https://www.arattai.in/blog/sim-binding-on-arattai.html)

### Must every Indian app that uses phone OTP implement SIM binding?

The published directions were issued to major app-based communication services. Other phone-based services may be TIUEs with general obligations under the Telecom Cyber Security Rules, but this does not establish that the same direction applies to them. [TCS Rules](https://www.dot.gov.in/static/uploads/2026/10/4942fd5009e1be49adf1cfb3a8fa6ff8.pdf)

### Do users have to give messaging apps access to their SMS messages?

Not necessarily. WhatsApp's SIM permission asks to check the phone number associated with the SIM, while Arattai uses a user-sent message and says it never requests SMS permissions. The permissions requested depend on the app's verification design. [India Today](https://www.indiatoday.in/technology/news/story/sim-binding-starts-today-here-is-what-changes-on-whatsapp-arattai-other-messaging-apps-3072685-2027-01-01), [Arattai help](https://help.arattai.in/portal/en/kb/articles/sim-binding)

### What should a user do after being logged out because of SIM binding?

Restore the registered number to the phone, using the original SIM or a replacement issued for that number, complete the app's verification, and relink any web or secondary devices. If the number itself has changed, use the app's number-change or support process. Do not share verification codes with anyone who asks for them outside the official app.

## Plan your app's verification and session changes

If you need to add SIM-based verification, review linked-device sessions or move customer conversations into a more resilient CRM workflow, TheTriFusion can help scope the work. Call or WhatsApp [+91 63781 33780](tel:+916378133780), or [request a quote](https://thetrifusion.in/contact).

*This article is general information for software and business planning and is not legal advice.*
