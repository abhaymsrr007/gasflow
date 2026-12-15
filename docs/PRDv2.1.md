# GASFlow PRD v2.2 — Regulatory Scope, Market Segmentation & OMC Compatibility

**Status:** Proposed Product Requirements Update  
**Supersedes:** PRD v2.1 draft market and regulatory assumptions  
**Target Market:** Indian Commercial LPG Distribution Businesses  
**Product Category:** Independent Supplementary LPG Business Management SaaS

---

# 1. Updated Target Market

GASFlow will serve two primary customer segments.

## 1.1 OMC-Authorized Commercial LPG Distributors

Agencies appointed by Government Oil Companies such as:

- Indian Oil Corporation Limited — IndianOil / Indane
- Bharat Petroleum Corporation Limited — Bharatgas
- Hindustan Petroleum Corporation Limited — HP Gas

These agencies may distribute commercial LPG cylinders under their applicable distributorship agreements.

GASFlow will provide supplementary business-management capabilities without replacing the concerned OMC's prescribed systems or contractual processes.

## 1.2 Private LPG Parallel Marketers and Their Distributors

GASFlow will also support eligible private LPG parallel marketers and distributors appointed by them.

The platform will support their internal operations, including:

- Customer management.
- Cylinder inventory.
- Trip management.
- Delivery tracking.
- Customer ledger.
- Billing and payments.
- Staff management.
- Business reports.
- Stock reconciliation.

Private LPG marketers and distributors must independently comply with applicable LPG regulations, rating requirements, agreements and safety obligations.

GASFlow will not certify, license or authorize any LPG marketer or distributor.

# 2. Regulatory Scope and Compliance Boundary

## 2.1 GASFlow as an Independent Software Provider

GASFlow is an independent technology and SaaS provider.

GASFlow will not:

- Purchase or sell LPG.
- Import LPG.
- Bottle, refill or manufacture LPG cylinders.
- Store or transport physical LPG.
- Operate an LPG distributorship.
- Appoint LPG distributors.
- Issue LPG supply authorization.
- Certify or license parallel marketers.
- Replace mandatory OMC operational systems.

GASFlow's commercial activity will be limited to providing software subscriptions, technology services and related support.

## 2.2 OMC System Compatibility

For agencies appointed by Government Oil Companies:

- The agency must continue using the applicable OMC-prescribed software and systems.
- GASFlow will operate as an additional internal business-management tool.
- GASFlow must not interfere with mandatory OMC processes.
- GASFlow will not perform unauthorized transactions on OMC portals.
- GASFlow will not scrape OMC websites or automate undocumented workflows.
- GASFlow will not access OMC databases without authorization.
- Official OMC integrations may only be implemented after obtaining the relevant written authorization, technical documentation and contractual approvals.

The OMC-specific distributorship agreement and applicable instructions remain authoritative for the agency's official operations.

## 2.3 Private Parallel Marketer Compatibility

For private LPG parallel marketers and their appointed distributors:

- GASFlow may support their internal operational and financial workflows.
- GASFlow does not replace their regulatory obligations.
- The customer is responsible for maintaining required rating certificates and applicable regulatory documentation.
- The customer is responsible for complying with storage, transportation, cylinder safety, quality and other applicable requirements.
- GASFlow may provide recordkeeping, reporting and reminder functionality.
- GASFlow must not represent itself as a regulatory approval or certification provider.

## 2.4 Regulatory References

The product must consider the latest applicable versions and amendments of:

- Liquefied Petroleum Gas (Regulation of Supply and Distribution) Order, 2000.
- Gas Cylinders Rules, 2016 and applicable amendments.
- Applicable Legal Metrology requirements.
- Applicable PESO requirements.
- Applicable OMC distributorship agreements and instructions.
- Applicable consumer protection and taxation laws.
- Digital Personal Data Protection Act, 2023 and applicable Rules.
- Other applicable central and state laws.

The legal applicability of individual requirements must be validated according to the customer's actual LPG business model.

# 3. Updated Agency Onboarding

During agency onboarding, GASFlow must capture the agency's business category.

Proposed agency categories:

1. OMC-authorized distributor.
2. Private parallel marketer.
3. Distributor appointed by a private parallel marketer.
4. Other commercial LPG distribution category — subject to administrative review.

For OMC-authorized distributors, capture:

- OMC name.
- Distributorship name.
- Distributorship identifier, where applicable.
- Agency contact information.
- Agency Owner information.
- Relevant agreement/reference information, where appropriate.

For private parallel marketers and their distributors, capture:

- Legal business name.
- Business category.
- Appointment/authorization relationship, where applicable.
- Relevant regulatory documentation status.
- Rating certificate status and validity, where applicable.
- Business contact information.

Document collection and verification requirements must be configurable.

GASFlow must not automatically declare an LPG business legally compliant based only on submitted information.

# 4. Agency Configuration

Each agency must have a configurable business profile.

Required fields:

- Agency category.
- OMC/marketing organization, where applicable.
- Business legal name.
- Agency display name.
- Address.
- Contact details.
- Applicable operational settings.
- Cylinder categories and sizes.
- Customer pricing.
- Billing configuration.
- Applicable tax configuration.

The product must not assume that every customer follows identical operational workflows.

# 5. OMC Compatibility Requirements

The agency application must include an informational statement:

"GASFlow is an independent supplementary business-management platform. Agencies must continue following their applicable OMC systems, distributorship agreements and statutory obligations."

Additional requirements:

- No OMC affiliation claims without written permission.
- No OMC logos or trademarks without authorization.
- No unofficial data imports from OMC systems.
- Manual CSV/import workflows may be provided only for data the customer is authorized to use.
- Future integrations must be implemented through documented and authorized interfaces.

# 6. Regulatory-Aware Product Configuration

GASFlow must support configurable operational settings for different agency categories.

Examples:

- Different cylinder sizes and product categories.
- Filled and empty cylinder stock.
- Agency-specific customer rates.
- Applicable GST configuration.
- Customer billing rules.
- Stock and trip reconciliation.
- Operational record exports.

The software must distinguish internal business records from statutory or OMC-prescribed records.

GASFlow reports must not be represented as official statutory certificates or OMC-approved reports unless such status is separately authorized.

# 7. Customer Data and Privacy

GASFlow will process personal data belonging to agency owners, employees, customers and other contacts.

Requirements:

- Clear privacy notice.
- Appropriate customer data collection.
- Defined purpose of processing.
- Role-based access.
- Tenant isolation.
- Secure storage and transmission.
- Retention and deletion policies.
- Data export workflows.
- Incident response procedures.
- Appropriate contractual data-processing terms.
- Compliance with applicable data protection laws and their commencement timelines.

Agency customers and GASFlow must have clearly documented responsibilities regarding the data they provide and process.

# 8. Updated Out-of-Scope

The following are explicitly excluded from GASFlow MVP:

- Official OMC software replacement.
- Unauthorized OMC portal automation.
- Unauthorized OMC API integration.
- OMC order booking or official refill transaction processing.
- OMC delivery confirmation on behalf of the OMC.
- LPG licensing or rating certification.
- Physical LPG sale, storage, bottling, filling or transportation by GASFlow.
- Regulatory compliance certification for customer agencies.

# 9. Updated Success Metrics

In addition to existing agency and SaaS metrics, track:

- Successful onboarding by agency category.
- OMC and private marketer customer distribution.
- Agency onboarding completion.
- Data migration success.
- Daily active field staff.
- Stock reconciliation accuracy.
- Agency retention.
- Support resolution time.
- Customer-reported operational savings.

# 10. Updated Product Positioning

GASFlow is an independent Commercial LPG Distribution Management Platform designed for OMC-authorized commercial LPG distributors, private LPG parallel marketers and their eligible distributors.

It helps agencies manage customers, staff, cylinders, trips, deliveries, stock, billing and cash flow through one centralized platform.

GASFlow complements applicable OMC and statutory systems and does not replace them.

**Document End — GASFlow PRD v2.2 Regulatory and Market Update**