---
title: "AI Chatbot Cost in India 2026: Build, SaaS and Run Costs"
meta_description: "What an AI chatbot really costs in India in 2026: build price, SaaS plans, LLM token bills and Meta's WhatsApp fees, with worked monthly math."
slug: "ai-chatbot-cost-india-2026-build-saas-running-costs"
date: "2026-12-06"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/ai-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/crm-erp-development"
  - "https://thetrifusion.in/services/rpa"
target_query: "AI chatbot development cost in India"
sources:
  - "https://thetrifusion.in/pricing"
  - "https://thetrifusion.in/services/ai-development"
  - "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing"
  - "https://www.gupshup.ai/resources/wp-content/uploads/2026/11/INR_Oct2026.pdf"
  - "https://www.campaignhq.co/products/whatsapp-pricing-calculator"
  - "https://aisensy.com/pricing"
  - "https://developers.openai.com/api/docs/pricing"
  - "https://ai.google.dev/pricing"
  - "https://www.datasofttechnologies.com/ai-chatbot-development-cost-in-india"
  - "https://www.indiacode.nic.in/handle/123456789/20029"
---

# AI Chatbot Cost in India (2026): Build Price, SaaS Plans and the Monthly Bills Nobody Quotes

*By TheTriFusion team, Jaipur · 6 December 2026*

> **Short answer:** An AI chatbot in India has two costs: a one-time build and a monthly run bill. At TheTriFusion, published AI plans start at ₹2,00,000. Running costs are model tokens (billed on your OpenAI or Gemini account) and Meta's WhatsApp fees: ₹0.1150 per service message after 1,000 free a month.

If you are comparing quotes for a WhatsApp bot, a website assistant or an internal "ask our documents" tool, this guide breaks the price into parts you can check yourself. We build these as part of our [AI chatbot and AI agent development service](https://thetrifusion.in/services/ai-development) from Jaipur, so we see the same questions from Rajasthan shop owners, coaching institutes, clinics, distributors and SaaS teams every week: *Why is one quote ₹30,000 and another ₹6 lakh? What will I pay every month after launch? Is a ₹1,350-a-month SaaS plan enough?*

Most "chatbot cost" pages give you one big range and stop there. The build price is only half of it. A bot that works in demo but costs more each month than the staff time it saves is a bad buy, and a cheap SaaS bot that gives wrong prices to customers is worse. So below you get:

- what actually drives the build price, module by module;
- the three ways to get a chatbot (SaaS builder, custom build, hybrid) and what each one owns;
- the running costs, with today's published rates from Meta, OpenAI and Google;
- a worked monthly bill for a realistic Indian SME;
- a checklist to compare vendor quotes line by line.

All third-party prices below were checked on 6 December 2026 and are linked to their source. Vendors change rates often, so re-check before you sign anything.

---

## 1. First, decide what kind of chatbot you are buying

"Chatbot" covers very different products. The type decides most of the cost, so name it before you ask for quotes.

| Type | What it does | Brain | Typical risk |
|---|---|---|---|
| **Menu / flow bot** | Buttons and keyword replies: "Press 1 for timings" | Fixed rules, no AI model | Breaks the moment a customer types something unexpected |
| **FAQ AI bot** | Answers free-text questions from a short FAQ | An LLM with a fixed prompt | Makes up answers outside the FAQ |
| **RAG assistant** | Searches your documents (catalogue, policies, manuals) and answers only from what it finds, with a source | LLM + search over your content | Quality depends on how clean your documents are |
| **Transactional bot / agent** | Checks order status, books slots, creates leads in your CRM, drafts replies for staff | LLM + your APIs + a human review step | Needs proper access control and logs |

RAG (retrieval-augmented generation) is what most businesses actually want when they say "a ChatGPT for my company". It is also where cheap builds cut corners, so we explain it in plain words on our [AI development page](https://thetrifusion.in/services/ai-development).

A simple test: if the bot only needs to answer ten fixed questions, you may not need AI at all. A flow bot or a deterministic automation (see our [RPA service](https://thetrifusion.in/services/rpa)) is cheaper and never makes things up. AI earns its cost when questions are varied, documents are long, or replies need to be drafted in Hindi and English.

---

## 2. What drives the build price (one-time cost)

When two Indian vendors quote ₹40,000 and ₹5,00,000 for "a WhatsApp AI chatbot", they are almost never quoting the same thing. These are the line items that move the price.

### 2.1 Channels

- **Website widget only:** the simplest, because you control the page.
- **WhatsApp:** needs the WhatsApp Business Platform (Cloud API) through Meta directly or a Business Solution Provider, approved message templates, an opt-in flow and handling of Meta's 24-hour customer-service window.
- **Inside your app:** the bot becomes a feature of your Android/iOS app, with login and user context.
- **Instagram, voice/IVR:** each extra channel adds integration and testing.

### 2.2 Knowledge sources

One clean PDF of FAQs is cheap. A 2,000-product catalogue that changes daily, scanned policy documents, and a Tally or ERP stock feed are not. The work is in cleaning, chunking and keeping the content fresh, not in "connecting ChatGPT".

### 2.3 Integrations

Every system the bot reads from or writes to adds scope: CRM lead creation, order status from your ERP, slot booking, payment links, ticket creation. If your leads already sit in a CRM, the bot should create and update records there; we cover that side under [custom CRM development](https://thetrifusion.in/services/crm-erp-development).

### 2.4 Languages

Hindi + English (and Hinglish typed in Roman script, which is how many Rajasthan customers actually write) needs testing with real messages. Each extra Indian language adds evaluation work.

### 2.5 Safety, human handoff and logs

This is the line cheap quotes leave out. A business bot needs:

- a clear handoff to a human when the bot is unsure or the customer asks;
- limits on what it may say (no invented prices, discounts or medical/legal advice);
- conversation logs your team can review;
- an evaluation sheet: a fixed set of real questions with expected answers, re-run after every change.

### 2.6 Data protection

If the bot handles names, phone numbers, health or financial details, the Digital Personal Data Protection Act, 2023 ([India Code](https://www.indiacode.nic.in/handle/123456789/20029)) applies to how you collect and keep that data. Your build should cover consent text, retention and where data is stored. (This is not legal advice; involve your counsel for obligations.)

### What one Indian agency publishes, for comparison

To give a market reference with a source: Datasoft Technologies publishes ₹2.4 lakh to ₹7.2 lakh for a production bot (WhatsApp + web + CRM + analytics) and ₹7.2 lakh to ₹15 lakh+ for enterprise builds with voice and fine-tuning ([Datasoft, checked 6 Dec 2026](https://www.datasofttechnologies.com/ai-chatbot-development-cost-in-india)). Use this as one data point, not a market average.

### TheTriFusion's published AI pricing

Our published AI plans on [/pricing](https://thetrifusion.in/pricing) and the AI service page start at **₹2,00,000 (Basic), ₹5,00,000 (Standard) and ₹10,00,000 (Premium)**. Projects usually start with a **2–4 week pilot on one workflow with a written success metric**, and the pilot is the first slice of that range, not a separate fee. Model/API usage is billed by the model vendor on your own account, so you see the real token bill.

---

## 3. Three ways to get a chatbot: SaaS, custom or hybrid

### Option A: A SaaS chatbot builder

Indian WhatsApp platforms sell chatbot and AI-agent add-ons by the month. As a sourced example, AiSensy's pricing page lists ([checked 6 Dec 2026](https://aisensy.com/pricing)):

- **Drag & Drop WhatsApp Chatbot Builder:** ₹2,500 per month for 5 chatbots (₹2,250 per month billed annually);
- **WhatsApp AI Agent Builder:** ₹1,350 per month including 1,000 AI messages (₹1,215 per month billed annually);
- WhatsApp message credits recharged separately, listed on that page at ₹1.09 per marketing message and ₹0.145 per utility, authentication or service message for Indian users.

These sit on top of the platform's subscription plans, so read the full page for your total.

**Good for:** a small business with simple questions, a short FAQ, and no need to connect to internal systems.

**Watch out for:** you rent the bot. Flows, prompts and conversation history live on the vendor's platform. Deep integrations with your ERP or custom pricing logic are limited to what the platform supports.

### Option B: A custom-built chatbot

You (or an agency) build the bot on the WhatsApp Cloud API and an LLM API, with your own database, search index and admin panel.

**Good for:** bots that must read live stock, prices or order status; bots inside your own app; businesses with data residency needs; volume high enough that per-seat or per-AI-message SaaS fees add up.

**Watch out for:** a higher upfront cost and the need for someone to maintain prompts, content and integrations.

### Option C: Hybrid

Keep a WhatsApp provider for templates, opt-ins and the shared team inbox, and add a custom AI service behind it for the hard part: RAG over your documents, CRM writes and human-reviewed drafts. Many Indian SMEs land here.

### Side-by-side

| Question | SaaS builder | Custom build | Hybrid |
|---|---|---|---|
| Upfront cost | Low | Higher (TheTriFusion from ₹2,00,000) | Medium to high |
| Monthly fixed fee | Platform subscription + add-ons | Hosting on your cloud account | Provider plan + your hosting |
| Token / AI cost | Bundled (e.g. per AI message) | Billed at vendor rates on your account | On your account |
| Who owns prompts, data, code | Vendor platform | You (with full source handover) | Split: inbox on provider, AI on yours |
| Live ERP / CRM integration | Limited to platform connectors | Anything with an API | Anything with an API |
| Switching later | Rebuild flows elsewhere | Move code and data | Swap the provider, keep the AI |
| Best fit | Simple FAQ, low volume | Complex workflows, apps, high volume | Most growing SMEs on WhatsApp |

---

## 4. The running costs, with today's published rates

### 4.1 Meta's WhatsApp fees

Since moving to per-message pricing, Meta charges per delivered template message, by category and market. From Meta's rate card effective **1 October 2026**, messages delivered to Indian numbers cost **₹0.8631 per marketing message** and **₹0.1150 per utility or authentication message** before volume tiers ([Meta INR rate card, Oct 2026](https://www.gupshup.ai/resources/wp-content/uploads/2026/11/INR_Oct2026.pdf); also summarised by [CampaignHQ](https://www.campaignhq.co/products/whatsapp-pricing-calculator)). Utility discounts only start above 25 million messages a month, and authentication above 7.5 lakh, so most SMEs pay list rate.

Two rules matter a lot for chatbot budgets ([Meta pricing documentation](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)):

1. **Messages from customers to you are not charged.**
2. **Each business phone number gets 1,000 free service messages a month**, which reset monthly and do not roll over. Meta charges from the 1,001st service message. Messages inside the free entry-point window (for example from Click-to-WhatsApp ads) are not charged either.

The same documentation notes that Meta's own "Meta Business Agent" messages stay charged on a separate per-token meter, so if you use Meta's built-in AI agent rather than your own bot, budget for that line too.

Provider markups and taxes come on top of Meta's rate. Compare the AiSensy credit prices above (₹1.09 and ₹0.145) with Meta's list (₹0.8631 and ₹0.1150) to see how much a provider's card can differ from the base rate.

### 4.2 LLM token costs

A custom bot pays the model vendor per million tokens (roughly, a token is ¾ of an English word; Hindi often uses more tokens per word). Published standard rates, checked 6 December 2026:

| Model | Input (USD / 1M tokens) | Output (USD / 1M tokens) | Source |
|---|---|---|---|
| OpenAI gpt-5-nano | $0.05 | $0.40 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| OpenAI gpt-5-mini | $0.25 | $2.00 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| OpenAI gpt-5.4-mini | $0.75 | $4.50 | [OpenAI pricing](https://developers.openai.com/api/docs/pricing) |
| Google Gemini 2.5 Flash-Lite | $0.10 | $0.40 | [Gemini API pricing](https://ai.google.dev/pricing) |
| Google Gemini 3.5 Flash-Lite | $0.30 | $2.50 | [Gemini API pricing](https://ai.google.dev/pricing) |

Google's page also notes that Gemini 3.8 Flash is $0.75 input / $3.75 output through 31 December 2026 and doubles to $1.50 / $7.50 from 1 January 2027. This is exactly the kind of change that breaks a budget set once and never reviewed.

For choosing between cheaper and frontier models, see our guide on [open-source vs frontier AI models for Indian businesses](https://thetrifusion.in/blog/open-source-vs-frontier-ai-models-business-india).

### 4.3 Hosting, search index and upkeep

A custom bot also needs a small server or serverless functions, a database, and usually a vector search index (often PostgreSQL with pgvector, which avoids a separate subscription at small scale). These costs depend on your cloud provider and volume, so ask any vendor for a written estimate at *your* message volume. Plan time each month for updating content, reviewing logs and re-running the evaluation sheet. A bot left alone for six months will be giving out-of-date answers.

---

## 5. A worked monthly bill for an Indian SME

Here is the arithmetic for one realistic case. The volumes are assumptions for illustration, not data from a client. Change them to match your own business.

**Assumptions:** a Jaipur distributor gets 3,000 customer chats a month on WhatsApp. The bot sends 6 replies per chat on average (18,000 bot replies). Each reply sends the model about 2,500 input tokens (instructions + retrieved catalogue text + recent chat history) and gets back about 250 output tokens. The business also sends 5,000 marketing template messages a month (offers) on one phone number.

**Tokens per month:** 18,000 × 2,500 = 45 million input tokens; 18,000 × 250 = 4.5 million output tokens.

| Cost line | Calculation | Monthly cost |
|---|---|---|
| Model: gpt-5-mini | 45 × $0.25 + 4.5 × $2.00 | **$20.25** |
| Model: gpt-5.4-mini (instead) | 45 × $0.75 + 4.5 × $4.50 | **$54.00** |
| Model: Gemini 2.5 Flash-Lite (instead) | 45 × $0.10 + 4.5 × $0.40 | **$6.30** |
| WhatsApp service replies | (18,000 − 1,000 free) × ₹0.1150 | **₹1,955** |
| WhatsApp marketing templates | 5,000 × ₹0.8631 | **₹4,315.50** |

Convert the USD lines at the day's exchange rate, and add provider fees, taxes and hosting.

What this shows:

1. **Model tokens are usually not the biggest line for a well-built SME bot.** The model choice changes the bill by a few thousand rupees a month at this volume. A bigger driver is often marketing broadcasts.
2. **Input tokens dominate.** Most cost comes from what you send *to* the model each turn: long instructions, too many retrieved pages, full chat histories. A good build trims these, uses cached input where the vendor offers it (OpenAI lists cached input at a tenth of the input rate for gpt-5-mini), and routes simple questions to a cheaper model.
3. **The free 1,000 service messages matter for small shops**, but a busy bot passes them in the first days of the month.

Compare that with a SaaS AI add-on priced per AI message: the AiSensy plan above includes 1,000 AI messages for ₹1,350 a month. At 18,000 bot replies, ask the vendor what the extra messages cost before you compare. At low volume a SaaS plan is often cheaper; at higher volume, paying model rates directly on your own account tends to win. Do the sum with your own numbers.

---

## 6. Hidden costs to ask about before you sign

- **Content preparation.** Who cleans your catalogue, price list and policies into something the bot can search? This is often 30–50% of the real work on RAG projects, and it is often left out of low quotes.
- **WhatsApp setup.** Business verification, display name approval, template approval and opt-in collection all take time.
- **Change requests.** New products, new offers, a new branch: is updating the bot included or billed per change?
- **Evaluation and monitoring.** Is there a test set of real questions, and who re-runs it after changes?
- **Model price changes.** Does the contract let you switch models when a vendor raises prices (as Google has announced for Gemini 3.8 Flash from January 2027)?
- **Exit.** If you leave, do you get the prompts, the content index, the conversation logs and the source code?

---

## 7. A checklist to compare chatbot quotes

Send every vendor the same list and ask for a written answer to each line.

- [ ] Which channels are included (web, WhatsApp, app, Instagram)?
- [ ] Which documents and data sources, and who prepares them?
- [ ] Which systems does the bot read from and write to (CRM, ERP, booking, payments)?
- [ ] Which languages, tested with real Hinglish messages?
- [ ] What happens when the bot is unsure: human handoff, to whom, and during which hours?
- [ ] What is the bot *not* allowed to say (prices, discounts, legal or medical advice)?
- [ ] Where is data stored, and how are DPDP Act consent and retention handled?
- [ ] Whose account pays for the model and WhatsApp messages, and at what rate?
- [ ] What is the estimated monthly running cost at our volume, in writing?
- [ ] What is the success metric for the pilot, and what happens if it is missed?
- [ ] Who owns the code, prompts and logs, and what is handed over at the end?
- [ ] What support is included after launch, and for how long?

If a vendor cannot answer the running-cost line at your volume, their price is not complete.

---

## 8. How we run an AI chatbot project at TheTriFusion

We are a software company in Jaipur, Rajasthan. We do not train foundation models; we apply existing models (OpenAI, Anthropic Claude, Google Gemini, or an open-weight model on your servers when data must stay inside your network) to one of your workflows. Our published process on the [AI development page](https://thetrifusion.in/services/ai-development):

1. **Pick one workflow and a success metric.** For example: "answer stock and price questions on WhatsApp correctly 9 times out of 10 in a 100-question test", or "draft first replies that staff approve without edits most of the time".
2. **Connect sample data with access you approve.** No blanket dump of your systems.
3. **Build the bot with a human review step** before anything sensitive is sent.
4. **Measure for 2–4 weeks** with your team against the metric.
5. **Decide: scale, change or stop.** If the metric fails, we stop or change the brief. We do not promise a model will replace your team.

You get the working feature, the prompts, the retrieval set-up, the evaluation sheet, a written result against the metric, and a running-cost estimate at your volume, with model usage billed on your own vendor account.

Bots that live next to your sales pipeline often pair with a CRM; if your follow-ups still run on WhatsApp reminders, read our guide on [WhatsApp scheduled messages vs a CRM](https://thetrifusion.in/blog/whatsapp-scheduled-messages-vs-crm-follow-ups-india) first.

---

## 9. Quick decision guide

- **Under a few hundred chats a month, simple FAQs, no system integration:** start with a SaaS builder. Keep your FAQ content in your own documents so you can move later.
- **Answers depend on live stock, prices, orders or bookings:** you need integrations. A custom or hybrid build is usually the realistic route.
- **Thousands of chats a month:** do the token math above. Paying model rates directly on your own account often beats per-AI-message bundles.
- **Sensitive data (health, finance, KYC):** prioritise data location, consent and logs over the cheapest quote, and talk to your counsel about DPDP obligations.
- **Your process still runs on Excel:** fix the process and data first. An AI bot on top of messy spreadsheets gives messy answers.

---

## FAQ

### How much does it cost to build an AI chatbot in India in 2026?
It depends on channels, data sources, integrations and safety needs. TheTriFusion's published AI plans start at ₹2,00,000, with a 2–4 week pilot as the first slice. One other Indian agency publishes ₹2.4–7.2 lakh for a production WhatsApp + web + CRM bot ([source](https://www.datasofttechnologies.com/ai-chatbot-development-cost-in-india)). Ask every vendor for a line-by-line scope.

### What are the monthly costs of a WhatsApp AI chatbot?
Three main lines: model tokens (if custom), Meta's WhatsApp message fees, and hosting or the SaaS subscription. Meta's India rates from 1 October 2026 are ₹0.8631 per marketing and ₹0.1150 per utility/authentication message, with 1,000 free service messages per number each month ([Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)).

### Are customer messages to my WhatsApp chatbot charged?
No. Meta does not charge for messages a WhatsApp user sends to a business. You pay for messages your business sends, by category, and service replies are free for the first 1,000 each month per phone number.

### Is a SaaS chatbot builder cheaper than a custom chatbot?
At low volume and for simple FAQs, usually yes: AiSensy, for example, lists an AI agent add-on at ₹1,350 a month including 1,000 AI messages ([AiSensy](https://aisensy.com/pricing)). At higher volume, or when the bot needs live ERP/CRM data, a custom or hybrid build often costs less over time and gives you ownership.

### Which AI model is cheapest for a chatbot?
Among published rates checked on 6 December 2026, small models such as OpenAI gpt-5-nano ($0.05/$0.40 per million tokens) and Gemini 2.5 Flash-Lite ($0.10/$0.40) are among the cheapest. The right choice depends on answer quality in your language, so test two or three on your own questions.

### Can an AI chatbot answer in Hindi and Hinglish?
Yes, current hosted models handle Hindi and Roman-script Hinglish, but quality varies by model and topic. Test with real customer messages before launch, and note that Hindi text often uses more tokens per word than English, which raises the token bill.

### Will the chatbot make up wrong answers?
Any LLM can. A RAG design that answers only from your documents, strict rules on prices and offers, a human handoff and a regular evaluation sheet reduce the risk a lot. Do not let any bot quote prices or discounts that are not in its source data.

### How long does it take to build an AI chatbot?
At TheTriFusion a pilot on one workflow usually takes 2–4 weeks. Our AI service page lists 6–8 weeks for focused MVPs and 10–12 weeks for complex workflows, after a written scope.

---

## Get a written estimate for your chatbot

Have one workflow you think AI could take off your team's plate? Tell us the channel, the documents it must know, the systems it must touch and roughly how many chats you get a month. We will reply with a scoped pilot, a running-cost estimate at your volume, and the published price range it falls in.

**WhatsApp or call +91 63781 33780** (Mon–Sat, 10 AM–7 PM IST), email contact@thetrifusion.in, or [book an AI pilot call on our AI development page](https://thetrifusion.in/services/ai-development). You can also see all starting ranges on our [pricing page](https://thetrifusion.in/pricing).

*TheTriFusion (Trifusion Infotech Pvt Ltd), 5th Floor, Amoro Building, Patrakar Colony, Jaipur, Rajasthan 302020.*
