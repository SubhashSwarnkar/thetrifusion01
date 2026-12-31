---
title: "DSC Rules 2027: One-Year Validity and RSA 4096"
meta_description: "New Indian DSCs are limited to one year from 1 January 2027, and RSA 4096 is mandatory from 1 April 2027. CCA changes, test cases and checklist."
slug: "dsc-rules-2027-one-year-validity-rsa-4096-india"
date: "2026-12-31"
author: "TheTriFusion team"
target_service_url: "https://thetrifusion.in/services/erp-software-development"
secondary_service_urls:
  - "https://thetrifusion.in/services/software-development"
  - "https://thetrifusion.in/services/business-modernization"
  - "https://thetrifusion.in/services/devops"
target_query: "DSC rules 1 January 2027 one year validity RSA 4096 P-384"
sources:
  - "https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf"
  - "https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf"
  - "https://cca.gov.in/digital_signature.html"
  - "https://cca.gov.in/sites/files/pdf/news/advisory.pdf"
  - "https://cca.gov.in/sites/files/pdf/news/Compatibility_with_SHA-2_and_FIPS_140-3_Compliant_Cryptographic_Devices.pdf"
  - "https://cca.gov.in/timestamping.html"
  - "https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf"
  - "https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0063"
  - "https://csrc.nist.gov/projects/crypto-transitions"
  - "https://www.dst.gov.in/static/uploads/2026/07/dba5f97fa8f4c8db5ef668306548a470.pdf"
  - "https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64154"
  - "https://www.rfc-editor.org/rfc/rfc8017.html"
  - "https://www.rfc-editor.org/rfc/rfc5480.html"
  - "https://www.rfc-editor.org/rfc/rfc5280.html"
  - "https://www.rfc-editor.org/rfc/rfc5652.html"
  - "https://www.rfc-editor.org/rfc/rfc3161.html"
  - "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf"
  - "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf"
  - "https://emudhra.com/en/blog/digital-signature-certificate-validity-in-india-emudhra"
  - "https://www.moneycontrol.com/news/business/india-tightens-digital-signature-rules-amid-ai-security-concerns-caps-new-certificates-validity-at-one-year-14105057.html"
  - "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
---

# DSC Rules from 1 January 2027: What Indian Signing Software Must Change

**Short answer:** From 1 January 2027, fresh Indian Digital Signature Certificates (DSCs) can be valid for at most one year; multi-year applications enrolled earlier may be downloaded within 30 days of enrolment. RSA 4096 becomes mandatory for fresh DSCs on 1 April 2027. TheTriFusion helps businesses update certificate tracking, signing middleware and verification as part of [ERP software development](https://thetrifusion.in/services/erp-software-development).

The Controller of Certifying Authorities (CCA), under MeitY, changed this timeline on 29 December 2026. Reports published before that date said fresh DSCs using RSA 2048 would be discontinued from 1 January 2027 ([Moneycontrol](https://www.moneycontrol.com/news/business/india-tightens-digital-signature-rules-amid-ai-security-concerns-caps-new-certificates-validity-at-one-year-14105057.html)). The revised order changes that, although the one-year limit and the elliptic-curve change still begin on 1 January 2027.

*By TheTriFusion team, 31 December 2026.*

## What the CCA ordered on 8 and 29 December

The CCA's [office order of 8 December 2026](https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf) directs all licensed Certifying Authorities (CAs) to strengthen cryptographic parameters. It cites advances in artificial intelligence, high-performance computing and cryptanalysis. It replaces existing RSA and elliptic-curve cryptography (ECC) parameters with larger ones, ahead of a planned migration to post-quantum cryptography (PQC).

| Certificate category | Previous parameters | Revised parameters | Timeline |
|---|---|---|---|
| End-user DSC, RSA | RSA 2048 | RSA 4096 | 1 April 2027, after the 29 December extension |
| End-user DSC, ECC | P-256 | P-384 | 1 January 2027 |
| CA signing certificate, RSA | RSA 2048 | RSA 4096 | CAs were directed to submit revised certificate signing requests by 18 December 2026 |
| CA signing certificate, ECC | P-256 | P-384 | Same CA certificate signing request deadline |
| Internal CA infrastructure, RSA | RSA 2048 | RSA 4096 | Directed by the 8 December order |

Sources: [8 December order](https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf) and [29 December extension](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf).

The [29 December extension](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf) does three things:

1. It postpones mandatory RSA 4096 for fresh subscriber DSCs under the RSA 4096 CA certificate chain until **1 April 2027**.
2. It keeps the validity cap: all fresh DSCs issued from **1 January 2027** shall have a maximum validity of **one year only**. Applications enrolled before 1 January 2027 for more than one year may be downloaded within the permitted **30-day window** from enrolment.
3. It leaves every other direction unchanged.

This resolves a difference in wording: paragraph 3.5 of the December order said the one-year cap applied from the date of that order, 8 December 2026. The later order ties the cap to fresh DSCs issued from 1 January 2027.

Because the extension mentions only RSA, ECC P-256 is still to be discontinued for fresh DSCs from 1 January 2027. The extension does not stop a CA from issuing RSA 4096 certificates before April, so ask your CA which key types it is issuing in January 2027.

The [8 December order](https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf) also requires CAs to protect their websites, subscriber portals, application interfaces and APIs end to end with TLS 1.3. CAs must assess compatibility across certificate issuance, validation and relying-party interfaces, and were to submit compliance reports by 30 December 2026.

These directions are addressed to licensed CAs, which issue DSCs to end users; the CCA itself issues certificates only to CAs ([CCA](https://cca.gov.in/digital_signature.html)). DSCs are widely used for statutory filings on portals such as GST and income tax ([Moneycontrol](https://www.moneycontrol.com/news/business/india-tightens-digital-signature-rules-amid-ai-security-concerns-caps-new-certificates-validity-at-one-year-14105057.html)).

## Which certificates will your system see in 2027?

Until old certificates expire, a signing application will encounter several legitimate generations. The cases below are based on the [original order](https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf) and its [extension](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf); the last column contains implementation recommendations.

| Scenario | What the orders say | Suggested software behaviour |
|---|---|---|
| Existing DSC issued in 2025 or early 2026 | The orders regulate fresh issuance and do not instruct holders to revoke existing DSCs | Keep accepting it if the chain, validity and revocation checks pass |
| Multi-year DSC enrolled on 28 December 2026, downloaded in January 2027 | Download is allowed within 30 days from enrolment | Read the validity from the certificate itself; do not reject it because it was first uploaded in 2027 |
| Fresh RSA DSC issued between 1 January and 31 March 2027 | Maximum one year; RSA 4096 is not yet mandatory | Accept RSA 2048 or RSA 4096, subject to the rest of validation |
| Fresh ECC DSC issued from 1 January 2027 | P-256 gives way to P-384 | Support ECDSA with P-384 in signing and verification |
| Fresh RSA DSC issued from 1 April 2027 | RSA 4096 mandatory, maximum one year | Flag unexpected RSA 2048 registrations for review instead of silently accepting or discarding them |

Neither order discusses renewals separately. Ask your CA in writing how it treats renewals issued in 2027.

## How a DSC moves through an application

The CCA's [October 2026 draft report on IT Act cryptographic standards](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf) describes the usual flow. The application computes a digest of the document, the signing device or service signs the relevant data, and a container carries the signature, certificates and signed attributes. CMS, also associated with PKCS #7, is the common container. PAdES is used for PDF documents, and XML transactions use XML Digital Signature.

```text
ERP / document app
   |  compute SHA-256 digest, prepare signed attributes
   v
Local signing utility / middleware (PKCS#11, CSP, KSP)
   |
   v
USB token / smart card / HSM  ---> returns signature
   |
   v
Assemble CMS / PDF / XML: signature + certificate chain
   |        optional trusted timestamp (RFC 3161)
   v
Store signed document and verification evidence
   |
   v
Verifier: integrity -> chain to RCAI -> validity -> usage -> revocation
```

Any of these steps can contain an assumption about key size or algorithm. A token may create a larger signature successfully while the desktop utility truncates it or the backend rejects it.

For online eSign, after e-KYC the service generates a one-time key pair and the CA issues a short-lived certificate; the private key is deleted after use. The application sends only a document hash ([CCA draft report](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf)). The two December orders discuss subscriber and end-user DSCs and do not separately describe eSign, so ask your eSign provider whether anything changes for your integration.

### Trust chains

The Root Certifying Authority of India (RCAI), operated by the CCA, issues certificates to licensed CAs. A [July 2025 CCA advisory](https://cca.gov.in/sites/files/pdf/news/advisory.pdf) says application owners should accept a subscriber DSC from any licensed CA if it chains to the RCAI root, and should not require separate enrolment for each CA.

This matters when CAs introduce new intermediate certificates. If your verifier has a fixed list of intermediate certificates saved in code, a user with a valid new DSC may fail verification. Build and validate the chain to the trusted root, and test both new intermediate certificates and older chains embedded in archived documents.

## Signature sizes and storage changes

Under [RFC 8017](https://www.rfc-editor.org/rfc/rfc8017.html), an RSA signature is an octet string whose length equals the RSA modulus in octets. Moving from RSA 2048 to RSA 4096 therefore doubles the raw signature from 256 to 512 bytes.

ECDSA signatures consist of two integers, r and s, encoded as a DER sequence ([RFC 5480](https://www.rfc-editor.org/rfc/rfc5480.html)). Their length varies slightly because of the encoding. Post-quantum signatures are considerably larger; the values below come from NIST [FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf) and [FIPS 205](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf).

| Algorithm | Signature size | Base64 characters for the signature alone | Role in this transition |
|---|---|---|---|
| RSA 2048 | 256 bytes | 344 | Existing and transitional certificates |
| RSA 4096 | 512 bytes | 684 | Interim RSA standard for fresh DSCs from 1 April 2027 |
| ECDSA P-256 | Variable-length DER | Varies | Existing ECC certificates |
| ECDSA P-384 | Variable-length DER | Varies | Fresh ECC certificates from 1 January 2027 |
| ML-DSA-44 | 2,420 bytes | 3,228 | Future PQC option |
| ML-DSA-65 | 3,309 bytes | 4,412 | Future PQC option |
| ML-DSA-87 | 4,627 bytes | 6,172 | Future PQC option |
| SLH-DSA-SHA2-128s | 7,856 bytes | 10,476 | Future hash-based PQC option |

Base64 counts are calculated from the byte sizes, including padding. Let the parser validate ECDSA encodings instead of checking for one fixed length.

The signature is only part of the payload. A [CMS SignedData object](https://www.rfc-editor.org/rfc/rfc5652.html) can also contain certificates and certificate revocation lists. The signer certificate, intermediate certificates and their signatures grow as well. Use variable-length binary or text fields for the complete object.

### Worked example: an archive of purchase orders

Suppose a manufacturer stores the signature values for 100,000 signed purchase orders as Base64 text. These are illustrative figures for the signature alone.

- RSA 2048: 100,000 × 344 = 34,400,000 bytes, about 34.4 MB.
- RSA 4096: 100,000 × 684 = 68,400,000 bytes, about 68.4 MB.
- ML-DSA-87: 100,000 × 6,172 = 617,200,000 bytes, about 617.2 MB.

The more immediate risk is a fixed limit. A database column defined as 512 characters, a PDF signature placeholder reserved for an older format, or an API gateway request limit can break signing entirely. Search schemas, mobile apps and integrations for signature and certificate length limits, and resize them now with post-quantum signatures in mind.

## Renewal costs and scheduling in India

eMudhra's [guide to DSC validity](https://emudhra.com/en/blog/digital-signature-certificate-validity-in-india-emudhra) describes DSCs as typically available for one, two or three years. With fresh DSCs limited to one year, renewals will occur more often for businesses that previously bought longer certificates.

Consider an illustrative accounting firm with 12 signatories whose certificates were bought for three years. Over six years, that pattern requires two certificate periods per person, or 24 issuances, counting the initial issuance. Annual certificates require six periods per person, or 72 issuances. The actual cost depends on the CA's current tariff, token charges and your existing contracts. Request a written quote rather than assuming the annual price is one-third of the old three-year price.

Separate the cost lines when budgeting:

- **Certificate fees:** ask each CA for its 2027 price for RSA 4096 and P-384, including GST.
- **Tokens and drivers:** ask whether existing USB tokens support generating RSA 4096 and P-384 keys.
- **Integration and staff time:** middleware updates, regression testing, portal re-registration, identity checks and downtime for authorised signatories.

Check whether each portal stores a registered copy of the certificate. After a renewal, the new certificate may have a different serial number and key. An application that identifies users by a saved certificate serial number must let the user register the replacement without losing access.

### A data model for certificate renewals

[RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) defines certificate validity through the `notBefore` and `notAfter` fields. Store those fields directly. Keep historical certificates, because documents signed with them still need to be verified.

```sql
-- Illustrative schema
CREATE TABLE signing_certificates (
  id                    BIGSERIAL PRIMARY KEY,
  user_id               BIGINT NOT NULL,
  issuer_dn             TEXT NOT NULL,
  serial_number         TEXT NOT NULL,
  sha256_fingerprint    TEXT NOT NULL UNIQUE,
  key_algorithm         TEXT NOT NULL,
  key_size_or_curve     TEXT NOT NULL,
  not_before            TIMESTAMPTZ NOT NULL,
  not_after             TIMESTAMPTZ NOT NULL,
  status                TEXT NOT NULL,
  certificate_der       BYTEA NOT NULL
);

CREATE TABLE document_signatures (
  id                    BIGSERIAL PRIMARY KEY,
  document_id           BIGINT NOT NULL,
  certificate_id        BIGINT NOT NULL REFERENCES signing_certificates(id),
  signature_algorithm   TEXT NOT NULL,
  document_digest       BYTEA NOT NULL,
  cms_or_xml_signature  BYTEA NOT NULL,
  timestamp_token       BYTEA,
  verification_status   TEXT NOT NULL
);
```

This table holds only public certificates and verification data. Keep private keys in the user's token, HSM or approved remote-signing service ([CCA draft report](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf)).

For reminders, a practical internal schedule is to notify the holder and a backup administrator 30 days, 15 days and 7 days before expiry, and once more on the final day. These are suggested intervals. Schedule jobs in IST and compare timestamps in UTC, so a certificate does not appear to expire on the wrong day. Before starting a batch-signing job, check every selected certificate and stop cleanly if one has expired.

## Choosing RSA 4096 or P-384

Base the choice on what your CA issues, what your token supports and what receiving systems accept.

| Situation | Preferred approach | Check before deciding |
|---|---|---|
| Existing workflow and portals only document RSA support | Stay with RSA and test RSA 4096 well before 1 April 2027 | Token capability, middleware version, PDF placeholder size |
| Application accepts certificates from many external users | Support RSA 2048, RSA 4096, P-256 and P-384 for verification | P-256 and P-384 DER handling, all licensed CA chains |
| High volume of signed records or bandwidth-sensitive clients | Consider P-384 if the CA and all recipients support it | ECC support in each portal; smaller signatures do not guarantee compatibility |
| Occasional signing by customers on mobile devices | Evaluate online eSign through an existing provider | Provider compatibility and retention of validation evidence |

Do not move every user to ECC merely because its signatures are smaller. The CCA draft report describes a large installed base of RSA certificates and says ECC deployment varies across CAs, devices and relying applications ([CCA draft report](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf)).

The CCA's [August 2026 compatibility advisory](https://cca.gov.in/sites/files/pdf/news/Compatibility_with_SHA-2_and_FIPS_140-3_Compliant_Cryptographic_Devices.pdf) says its interoperability guidelines mandate SHA-256-based signatures, including SHA256 with RSA and ECDSA with SHA256. It tells developers to review cryptographic libraries, middleware, PKCS #11 modules and CSP/KSP implementations, and not to use SHA-1 or MD5 for new signatures, document hashes or timestamps. Do not switch to a different hash just because CERT-In prefers SHA-384 or SHA-512 for general PQC migration; confirm the profile accepted by the receiving system.

## Verifying new and historical signatures

A verifier needs separate policies for creating a new signature and for checking an old one. Rejecting every RSA 2048 signature on 1 April 2027 would make older, genuine documents fail.

The CCA draft report lists the checks relying applications perform: chain of trust, validity period, permitted key usage, signature algorithm and issuing authority status. Revocation status comes from certificate revocation lists and Online Certificate Status Protocol services ([CCA draft report](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf)).

Before creating a new signature, check that the current time falls between `notBefore` and `notAfter`, that the certificate allows the intended use, and that it is not revoked. If revocation information cannot be retrieved, return a distinct "verification unavailable" state and retry.

For a historical document, evaluate the evidence of when it was signed. [RFC 3161](https://www.rfc-editor.org/rfc/rfc3161.html) describes timestamps that provide evidence that data existed before a particular time, including before a certificate was revoked. The [CCA timestamping page](https://cca.gov.in/timestamping.html) says CAs must provide timestamping services to their subscribers. Preserve the original signed bytes, certificate chain, timestamp and revocation evidence. Rebuilding or recompressing an archived PDF can invalidate its signature.

### Test cases for the release

| Test | Expected result |
|---|---|
| Sign PDF, XML and detached CMS objects with RSA 4096 | An independent verifier validates each object |
| Verify existing RSA 2048 and P-256 documents | Historical documents still validate under the historical policy |
| Sign and verify with P-384 | Middleware produces a format the backend and receiving portal accept |
| Register a multi-year certificate enrolled in December 2026 and downloaded in January 2027 | Application reads the embedded dates and accepts it if otherwise valid |
| Attempt to sign with an expired or revoked certificate | Operation is blocked with a clear reason |
| Change one byte of a signed document | Integrity check fails |
| Verify certificates from several licensed CAs, including new CA chains | Valid chains to RCAI are accepted |
| Make the revocation service unavailable in staging | Result is indeterminate, with logging and a retry path |
| Replace a user's certificate | New certificate becomes active; old documents remain linked to the old certificate |
| Run expiry reminder jobs around midnight IST | Reminders go to the correct holder and backup once per interval |

## The wider cryptographic transition

On 30 December 2026, [NIST updated its cryptographic transition timelines](https://csrc.nist.gov/projects/crypto-transitions). The update lists elliptic-curve cryptography on curves smaller than 384 bits, including P-256 and Ed25519, as deprecated, and says those curves are disallowed after 31 December 2027 except for legacy use. Other quantum-vulnerable public-key algorithms, including RSA and P-384, are to be deprecated after 31 December 2028 and are planned to be generally disallowed after 31 December 2032. This is US guidance, not an Indian deadline, but it is relevant to Indian software companies serving overseas customers.

RSA 4096 and P-384 buy limited time. The [CCA draft report](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf) notes that increasing an RSA key size does not remove its vulnerability to a sufficiently powerful quantum computer.

[CERT-In advisory CIAD-2026-0063](https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0063), issued on 4 December 2026 with a Critical rating, places document e-signing in its near-term priority group with other trust anchors. It recommends ML-DSA-87 for document e-signing and advises running post-quantum algorithms in hybrid with classical algorithms during the transition. The CCA's draft report recommends a different split: ML-DSA-44 for high-volume subscriber, remote-signing and eSign profiles, ML-DSA-65 for CA and higher-assurance profiles, and ML-DSA-87 for the highest-assurance profiles ([CCA draft report](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf)). Because these recommendations differ and the CCA report is a draft, wait for profiles approved for the Indian PKI before putting post-quantum document signing into production.

The [same draft report](https://www.cca.gov.in/sites/files/pdf/news/DRAFT_PQC_EXPERT_COMMITTEE_REPORT%201.2.pdf) warns that ML-KEM, which establishes shared secrets, cannot be used to sign documents.

Website certificates are separate from DSCs. [Chrome announced](https://blog.google/security/keeping-https-connections-safe-in-chrome/) that from 15 March 2027 it intends to stop trusting certificate chains to a Chrome Root Store root if a CA in that chain uses ECDSA P-256. CERT-In advises website operators to enable TLS 1.3 and hybrid post-quantum key exchange, and to automate certificate replacement ([CERT-In](https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0063)). Include that review in your [DevOps work](https://thetrifusion.in/services/devops), and keep the two certificate inventories distinct.

Longer-term Indian planning references include:

- The Department of Science and Technology's [May 2026 quantum-safe roadmap](https://www.dst.gov.in/static/uploads/2026/07/dba5f97fa8f4c8db5ef668306548a470.pdf), which sets foundational preparation by 31 December 2027 for critical information infrastructure and 31 December 2028 for enterprises. Full migration is listed as 31 December 2029 and 31 December 2033 respectively.
- The RBI's [9 December 2026 release](https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64154) of its Q-SAFE expert committee report, published for public feedback, which presents the SETU framework for the financial sector.

## Step-by-step implementation checklist

1. **Inventory certificates.** Export every DSC used by directors, finance staff, developers and automated jobs. Record the holder, issuing CA, algorithm, key size or curve, serial number, expiry date, token model and systems where it is registered.
2. **Resolve pending applications.** Download any multi-year DSCs enrolled before 2027 within the permitted [30-day window](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf).
3. **Contact CAs and vendors.** Ask when each CA will issue RSA 4096 and P-384, whether existing tokens support them, and which middleware versions are required. Get compatibility statements from ERP and signing-software vendors.
4. **Map software assumptions.** Search for fixed signature lengths, algorithm allow-lists, saved intermediate certificates, PDF placeholder sizes and user mappings based on certificate serial numbers.
5. **Update the certificate register.** Store certificate metadata and expiry from the parsed certificate, retain superseded certificates and enable renewal reminders.
6. **Release verification support first.** Update backend verifiers so they accept the full set of transitional certificates before users begin uploading them.
7. **Pilot signing.** Give a few users the new certificate types and complete a real workflow in each receiving portal. Keep a rollback path for the application release without reverting trust checks.
8. **Preserve archives.** Confirm that signed documents retain their original bytes, chains, timestamps and revocation evidence.
9. **Finish RSA 4096 before 1 April 2027.** Replace tokens where the vendor confirms it is needed, and ensure DSCs ordered for issuance from that date use RSA 4096 or P-384.
10. **Monitor and prepare for PQC.** Track signing errors by algorithm, middleware version and CA. Ask vendors for their post-quantum roadmap and add crypto-agility requirements to new contracts.

If you are already releasing changes for the new year, coordinate them with the [GST changes for 1 January 2027](https://thetrifusion.in/blog/gst-changes-1-january-2027-erp-checklist-india), but deploy signing changes separately where possible so that failures are easier to isolate.

## Pitfalls and risks

- **Disabling verification to restore service.** If a new chain fails, diagnose the trust path without turning off chain or revocation checks.
- **Sharing one DSC among staff.** More frequent renewals can tempt teams to pass around a remaining valid token. Give each authorised person their own certificate.
- **Re-signing archives unnecessarily.** Creating a new signature on an old document changes the record. Preserve the original and add preservation evidence only under a defined archival process.
- **Treating interim keys as quantum-safe.** Record RSA 4096 and P-384 as transitional in your inventory.
- **Trusting a client's reported certificate details.** Parse the certificate and verify the signature on the server.

Older signing modules are often embedded in desktop utilities or custom workflows that few people still maintain. In that case, isolating signing behind a small internal service makes later algorithm changes easier. That is a suitable scope for [custom software development](https://thetrifusion.in/services/software-development) or [business software modernisation](https://thetrifusion.in/services/business-modernization).

## Frequently asked questions

### What changes for DSCs on 1 January 2027?

All fresh DSCs issued from 1 January 2027 will have a maximum validity of one year. The CCA's earlier order also discontinues fresh issuance using ECC P-256 from that date, with P-384 as the replacement. The mandatory RSA 4096 requirement was moved to 1 April 2027 by the [29 December extension](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf).

### Has the CCA postponed all of the new DSC rules?

No. Only mandatory RSA 4096 for fresh subscriber DSCs was postponed. The one-year validity requirement and all other directions remain unchanged ([CCA extension](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf)).

### Do I need to replace my existing DSC now?

The [original order](https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf) and its [extension](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf) regulate fresh issuance and do not say that previously issued DSCs must be revoked or replaced immediately. Plan around your current certificate's expiry date, and ask your CA if you need confirmation.

### What if I applied for a two-year or three-year DSC before 2027?

The extension says applications enrolled before 1 January 2027 with validity of more than one year may be downloaded within the permitted 30-day window from enrolment ([CCA extension](https://cca.gov.in/sites/files/pdf/news/Extension_of_time_line_0001.pdf)). Contact the CA promptly if the download fails.

### Will I need a new USB token?

Not necessarily; the orders do not require universal replacement. Ask your CA or token vendor whether the token and its driver can generate and use RSA 4096 and P-384 keys. Also check that the driver meets the CCA's requirements for [SHA-2 and compatible cryptographic devices](https://cca.gov.in/sites/files/pdf/news/Compatibility_with_SHA-2_and_FIPS_140-3_Compliant_Cryptographic_Devices.pdf).

### Are RSA 4096 and P-384 post-quantum algorithms?

No. They are stronger parameters of existing algorithm families. The CCA introduced them in view of a planned migration to post-quantum signatures, which is also the reason it gives for limiting new certificates to one year ([CCA order](https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf)).

### Does the one-year limit change the validity of documents already signed?

The orders address the validity period of newly issued certificates, not a time limit on previously signed documents. To support later verification, retain the original document along with trusted timestamps and revocation evidence. [RFC 3161](https://www.rfc-editor.org/rfc/rfc3161.html) explains how a timestamp can show that a signature existed during a certificate's validity period.

### Does every business website need to switch to TLS 1.3 under this order?

The TLS 1.3 direction in this order applies to licensed CAs and their externally accessible interfaces ([CCA order](https://cca.gov.in/sites/files/pdf/news/CCA_%20Key_Strength.pdf)). Separately, [CERT-In advises](https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0063) website operators and hosting providers to upgrade to TLS 1.3 and enable hybrid post-quantum key exchange.

### Can an application accept DSCs from only one certifying authority?

The CCA advises application owners to accept valid subscriber DSCs issued by any licensed CA, provided the certificate chains to the RCAI root ([CCA advisory](https://cca.gov.in/sites/files/pdf/news/advisory.pdf)). Test new certificates from more than one CA during migration.

### Will the GST and income tax portals accept the new certificates?

The CCA orders are addressed to licensed CAs and do not mention individual filing portals, so they do not settle this question for any portal. Because many businesses rely on DSCs for statutory filings, test a newly issued certificate on every portal you use well before an important filing deadline. Register the replacement certificate wherever a portal stores a registered copy, and check that portal's own help pages or notices for supported key types before choosing P-384 for a signatory.

## Plan your DSC and signing-system update

If your ERP, portal or document workflow depends on digital signatures, TheTriFusion can review the signing flow and scope the changes for one-year certificates, RSA 4096 and P-384. Call or WhatsApp [+91 63781 33780](tel:+916378133780), or [request a quote](https://thetrifusion.in/contact).

*This article is general information for software planning and is not legal advice. Check the CCA website and your certifying authority for further updates.*
