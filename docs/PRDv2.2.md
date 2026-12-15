# GASFlow — Product Requirements Document (PRD)

**Version:** 2.2  
**Status:** Consolidated Draft — Pending Final Review  
**Product:** Multi-tenant LPG Distribution Management SaaS  
**Market:** India  
**Last Updated:** 03 December 2026  
**Development Status:** Documentation and planning only. No coding authorized.

---

# 1. Product Overview

## 1.1 Product Name

GASFlow

## 1.2 Product Vision

GASFlow is a multi-tenant SaaS platform designed to help commercial LPG cylinder distribution businesses manage their daily operations through a centralized digital system.

The platform will support:

- Agency and business management.
- Customer management.
- Staff and role management.
- Vehicle trips and cylinder distribution.
- Cylinder inventory and stock reconciliation.
- Customer cylinder custody tracking.
- Invoicing and GST-related billing.
- Cash and online payment tracking.
- Customer outstanding management.
- SaaS subscription management.
- Platform-level agency administration.

GASFlow will target both OMC-authorized commercial LPG distributors and private LPG parallel marketers and their distributors.

## 1.3 Product Positioning

GASFlow will operate as an independent supplementary business-management platform.

It will not replace the official software, portals or systems prescribed by an Oil Marketing Company (OMC).

GASFlow will not claim OMC authorization, endorsement or regulatory certification unless separately and formally obtained.

---

# 2. Target Market and Business Categories

## 2.1 Primary Target Segments

### Segment A — OMC-authorized Commercial LPG Distributors

Businesses operating under applicable OMC distributor arrangements, including:

- IndianOil / Indane / Bharatgas commercial distribution.
- HP Gas commercial distribution.
- Other applicable OMC commercial LPG distributor networks.

GASFlow will provide supplementary operational management capabilities.

The agency must continue using the official OMC systems and processes applicable to its distributorship.

### Segment B — Private LPG Parallel Marketers and Distributors

Private LPG marketing businesses and their distributors that operate under applicable regulatory requirements.

GASFlow will provide operational and business-management software for these businesses.

GASFlow registration does not itself grant an LPG marketing licence, authorization or regulatory approval.

## 2.2 Agency Classification

During onboarding, an agency should be classified using relevant business information:

- Business category.
- Marketing organization.
- Distributor type.
- Regulatory profile.
- Applicable agreement or authorization reference.
- Relevant certificate status and expiry, where applicable.

The system should support different business profiles without assuming that every agency follows the same regulatory or operational process.

---

# 3. User Types and Roles

GASFlow will have two independent authorization domains:

1. Platform-level users.
2. Agency-level users.

Platform permissions must never be treated as Agency permissions, or vice versa.

## 3.1 Platform Roles

### Platform Owner

The primary administrator of the GASFlow SaaS platform.

Permissions:

- View all registered agencies.
- Read agency business data.
- Edit agency data.
- Perform authorized administrative actions.
- Manage agency status.
- Manage subscription plans and subscriptions.
- Review private LPG verification submissions.
- Manage platform-level users and permissions.
- Access platform analytics and audit records.

All Platform Owner agency-data access and administrative actions must be audited.

### Future Platform Team Roles

The platform architecture should be ready to support additional roles:

- Platform Admin.
- Support Agent.
- Billing Admin.
- Customer Success.
- Technical Admin.

These roles are future-ready requirements; their exact permission matrix remains to be defined.

## 3.2 Agency Roles

The initial agency roles are:

| Role | Responsibility |
|---|---|
| Owner | Agency ownership and overall administration |
| Manager | Daily operations and staff management |
| Accountant | Invoices, payments and financial records |
| Driver | Vehicle and trip-related responsibilities |
| Delivery Man | Customer deliveries and field operations |

### Owner

- Full access to the agency's permitted business operations.
- Manage agency settings.
- Manage staff and role assignments.
- Configure business-related rules.
- View financial and operational reports.

No other agency user may delete, deactivate or downgrade the Owner.

### Manager

- Manage customers and staff within assigned permissions.
- Create and manage trips.
- Assign Driver and Delivery Man.
- Monitor deliveries.
- Manage permitted stock and reconciliation operations.
- Configure VIP customer discount overrides, subject to authorization.

### Accountant

- Manage invoices and payments.
- View customer financial ledgers.
- Track outstanding amounts.
- Access financial reports.
- Perform permitted financial adjustments.

### Driver

- Access assigned trip information.
- View assigned delivery operations as permitted.
- Participate in trip completion and reconciliation workflows.

### Delivery Man

- View assigned trip and customer information.
- Record deliveries.
- Record empty-cylinder collection.
- Add customers through the quick customer creation flow.
- Access only permitted field-operation data.

Exact role permissions must be finalized in the FRS.

---

# 4. Authentication and Account Management

## 4.1 Agency Account Creation

Agency registration should create:

- Agency account.
- Initial Agency Owner.
- Tenant relationship.
- Initial subscription/trial record.

The previously specified initial trial period is 3 days.

## 4.2 Staff Creation

Initial staff onboarding methods:

- Manager: Email and temporary password.
- Driver: Phone number and 4-digit PIN.
- Delivery Man: Phone number and 4-digit PIN.

PINs and passwords must never be stored in plain text.

Secure password hashing and appropriate authentication protections are required.

## 4.3 Multi-Agency Owner Login

A single Owner login can be associated with multiple agencies.

Requirements:

- One login can access multiple authorized agency memberships.
- The Owner can switch between agencies.
- The active agency must be clearly visible.
- The same user can have different roles in different agencies.
- The backend must validate membership and permissions for the selected agency.
- Agency switching must not expose another agency's data.

---

# 5. Platform Application and Agency Application

GASFlow will initially use one Next.js codebase with two distinct application experiences.

## 5.1 Platform Application

The Platform Application is used by GASFlow's internal administration team.

Expected modules:

- Platform Login.
- Platform Dashboard.
- Agency Management.
- Agency Details.
- Subscription Plans.
- Subscription Management.
- SaaS Billing.
- Agency Verification.
- Platform Users and Roles.
- Platform Audit Logs.
- Platform Analytics.
- Platform Settings.

Suggested route namespace:

`/platform/*`

## 5.2 Agency Application

The Agency Application is used by LPG distribution businesses and their employees.

Expected modules:

- Agency Login.
- Agency Dashboard.
- Customers.
- Staff.
- Products.
- Stock and Inventory.
- Trips.
- Deliveries.
- Invoices.
- Payments.
- Customer Ledger.
- Reports.
- Agency Settings.

Suggested route namespace:

`/dashboard/*`

## 5.3 Separation Requirements

Although initially hosted in one codebase:

- Separate layouts.
- Separate navigation.
- Separate authorization boundaries.
- Separate login experiences.
- Separate role and permission systems.
- Separate platform and agency audit contexts.

The architecture should allow future independent domains or deployments.

---

# 6. Agency Subscription and SaaS Billing

GASFlow is a subscription-based SaaS platform.

Agency subscriptions and the agency's own customer invoices are two separate financial systems.

## 6.1 Subscription Plans

Initial plan categories:

- Trial.
- Basic.
- Pro.
- Enterprise.

Plan pricing, limits and feature entitlements remain configurable product policies.

## 6.2 Subscription Lifecycle

The subscription system should support:

- Trial.
- Active.
- Expired.
- Read-only.
- Suspended.
- Cancelled.

The exact internal status model may distinguish payment status from access status.

## 6.3 Subscription Expiry — Finalized Decision

**Approved behaviour: Read-only Mode.**

When an agency subscription expires:

- Authorized users can log in.
- Existing business data remains accessible for viewing.
- Historical records and permitted reports remain viewable.
- New business transactions are blocked.
- Transaction-related modifications are blocked.
- Subscription expiry and renewal information is displayed.
- Authorized users can access the renewal process.

Examples of blocked operations:

- Creating new deliveries.
- Creating or modifying trips.
- Creating invoices.
- Recording payments.
- Creating stock movements.
- Modifying customer transactions.
- Other business operations that change transactional records.

The backend must enforce Read-only Mode. Frontend button visibility is not sufficient.

Subscription renewal should restore access according to the renewed subscription and the user's existing permissions.

The exact treatment of non-transactional settings and profile updates remains to be specified.

## 6.4 SaaS Billing

The Platform Application must support:

- Subscription invoices.
- Subscription payments.
- Payment status.
- Renewal history.
- Plan changes.
- Subscription status.
- Applicable billing records.

SaaS billing must remain separate from agency-to-customer billing.

---

# 7. Agency Onboarding

## 7.1 OMC-authorized Agency Onboarding

The platform should collect relevant agency and business information.

The agency's official OMC systems and obligations remain independent of GASFlow.

## 7.2 Private LPG Onboarding — Finalized Decision

**Approved behaviour: Basic Self-registration followed by Later Verification.**

Private LPG businesses can register themselves without waiting for prior manual platform approval.

The platform should initially collect:

- Business / agency name.
- Owner or primary contact.
- Mobile number.
- Email, where available.
- Business address.
- Business category.
- Marketing organization, where applicable.
- Distributor type.
- Relevant regulatory profile information.

## 7.3 Verification Lifecycle

Suggested statuses:

1. Registration Started.
2. Registered / Pending Verification.
3. Verification In Progress.
4. Verified.
5. Verification Rejected.
6. Additional Information Required.

The Platform Owner or authorized platform team can review and update verification status.

## 7.4 Verification Records

Where applicable, support:

- Submitted documents.
- Agreement references.
- Authorization details.
- Rating certificate status.
- Certificate expiry.
- Verification notes.
- Reviewer information.
- Review timestamp.

GASFlow registration or internal verification does not itself create a statutory licence or regulatory authorization.

The exact permissions available to unverified businesses remain a pending product policy.

---

# 8. Agency Dashboard

The agency dashboard should provide a consolidated view of daily operations.

Expected information:

- Total customers.
- Today's deliveries.
- Active trips.
- Available godown stock.
- Filled cylinder stock.
- Empty cylinder stock.
- Customer outstanding amount.
- Recent invoices.
- Recent payments.
- Operational exceptions.
- Subscription status.

Dashboard visibility must follow the user's agency role and permissions.

Exact dashboard KPIs and calculations will be defined in the FRS.

---

# 9. Customer Management

## 9.1 Customer Account

Customers are managed by the agency.

**Customers do not have their own login or customer application in the MVP.**

Customer records should support relevant information such as:

- Customer name.
- Contact number.
- Address.
- Business information, where applicable.
- Customer type or classification.
- Assigned rates.
- VIP status, where applicable.
- Active/inactive status.

Exact required fields and customer classification rules remain to be finalized.

## 9.2 Quick Customer Creation

Delivery Man must be able to add a customer quickly during field operations.

The quick-add flow should collect the minimum required customer information.

The system must validate the new record and associate it with the active agency.

## 9.3 Customer Pricing

The agency sets customer-specific product rates.

GASFlow must not assume that every customer purchases LPG at one universal rate.

---

# 10. Product and Cylinder Management

The initial target product scope includes commercial LPG cylinders:

- 19 kg.
- 47.5 kg.

The product configuration should support agency-specific selling rates.

The system should distinguish product identity, cylinder size and relevant stock quantities.

Additional cylinder sizes should not be assumed to be part of the initial MVP unless approved separately.

---

# 11. Stock and Inventory Management

## 11.1 Godown

The MVP supports one godown per agency.

Multi-godown management is outside the initial MVP scope.

## 11.2 Inventory

The agency must be able to track cylinder stock and movements.

Expected operational categories include:

- Filled cylinders.
- Empty cylinders.
- Stock issued to trips.
- Stock delivered.
- Stock returned.
- Remaining stock.
- Reconciliation differences.

## 11.3 Stock Ledger

Stock movements must be recorded as auditable transactions.

The system must preserve the history of stock movements rather than relying only on a manually editable current quantity.

## 11.4 Trip Stock Allocation

When a Manager creates a Trip, the assigned cylinders are issued from godown stock.

The corresponding stock movement must be recorded.

## 11.5 End-trip Reconciliation

At the end of a trip, the system must reconcile loaded, delivered and remaining cylinders.

Core calculation:

`Loaded - Delivered = Remaining`

If calculated remaining stock and physically returned/recorded remaining stock do not match:

- A reconciliation mismatch must be recorded.
- The Manager must receive an operational alert or exception.
- The mismatch must remain traceable.

The detailed rules for damaged, lost or otherwise exceptional cylinders remain to be defined.

---

# 12. Trip Management

## 12.1 Trip Creation

The Manager creates a trip and assigns:

- Vehicle.
- Driver.
- Delivery Man.
- Products and cylinder quantities to be loaded.

The trip creation process must account for available godown stock.

## 12.2 Trip Lifecycle

The product must support the operational flow:

1. Trip Creation.
2. Staff and Vehicle Assignment.
3. Cylinder Loading.
4. Trip Start.
5. Delivery Operations.
6. Trip Completion.
7. Remaining Stock Reconciliation.

Exact trip statuses and cancellation rules will be finalized in the FRS.

## 12.3 Active Trips

The Manager should be able to view active trips and their delivery progress.

---

# 13. Delivery Management

## 13.1 Delivery Recording

The Delivery Man records customer deliveries against an assigned trip.

A delivery record should be associated with:

- Agency.
- Trip.
- Customer.
- Product.
- Delivered quantity.
- Applicable customer rate.
- Delivery timestamp.
- Relevant payment or invoice information, where applicable.

## 13.2 Delivery Idempotency

Every critical delivery submission must support idempotency.

An `Idempotency-Key` must prevent duplicate delivery records or stock movements caused by:

- Double-clicks.
- Network retries.
- Request retries.
- Repeated submissions.

## 13.3 Delivery and Stock Consistency

Delivery posting and related stock movements must be processed consistently.

Critical stock and delivery operations must use atomic database transactions.

---

# 14. Customer Cylinder Custody Ledger

## 14.1 Finalized Balance Decision

Customer cylinder balances must be maintained separately for:

1. Filled cylinders.
2. Empty cylinders.

Financial balance must be maintained independently.

There must not be a single net cylinder balance that combines filled and empty cylinders.

## 14.2 Customer Balance Display

The customer profile should display:

- Filled Cylinder Balance.
- Empty Cylinder Balance.
- Financial Outstanding / Account Balance.

## 14.3 Custody Tracking

The system must track filled cylinders delivered to customers and empty cylinders collected from them.

The exact business rules for cylinder exchange, return, damaged cylinders and adjustments must be defined in the FRS.

---

# 15. Invoicing and Billing

## 15.1 Agency Customer Invoices

The agency must be able to create customer invoices for LPG deliveries.

Invoice functionality should support:

- Customer details.
- Product details.
- Quantity.
- Customer-specific rate.
- Subtotal.
- Applicable discount.
- Applicable GST calculations.
- Total payable.
- Payment status.
- Outstanding amount.

Exact GST rates, HSN/SAC mapping, tax treatment, invoice numbering and credit-note rules require separate accounting and regulatory validation.

## 15.2 Invoice Sharing

The system should support sharing invoices with customers through WhatsApp.

WhatsApp delivery depends on an approved WhatsApp provider and the relevant account configuration.

## 15.3 Payment Links

The system should support sending online payment links through WhatsApp, subject to payment-gateway and provider integration.

---

# 16. Payment Management

## 16.1 Payment Methods

The agency must support recording:

- Cash payments.
- Online payments.

## 16.2 Payment Tracking

The system must track:

- Invoice amount.
- Amount paid.
- Outstanding amount.
- Payment method.
- Payment status.
- Payment timestamp.
- Relevant transaction reference.

## 16.3 Financial Ledger

The customer financial ledger must remain separate from filled and empty cylinder custody balances.

Financial entries should cover invoices, payments, discounts, adjustments and authorized reversals.

Critical payment operations must be protected against duplicate processing.

---

# 17. Early Payment Discount

## 17.1 Business Rule

The system supports an early-payment discount.

The previously specified default example is:

- Discount: 2%.
- Eligibility window: 10 minutes.

The discount applies only when the customer pays the full payable amount within the configured time window.

## 17.2 Eligibility

- Full payment within the configured window: eligible.
- Partial payment: not eligible.
- Cash payment: eligible, subject to the same rule.
- Online payment: eligible, subject to the same rule.

## 17.3 Configuration

- Agency Owner can configure the global discount policy.
- Manager can configure an override for VIP customers, subject to authorization.

## 17.4 Calculation and Integrity

- Discount calculation must happen on the backend.
- Frontend-supplied discount values must not be trusted.
- Partial payment must not receive the discount.
- Payment, discount calculation and invoice balance updates must remain consistent.
- Duplicate payment attempts must not create duplicate financial entries.

Exact discount calculation rounding and time-window boundary behaviour remain to be specified.

---

# 18. Notifications and WhatsApp Integration

Expected capabilities:

- Share customer invoices.
- Share online payment links.
- Send relevant customer notifications.

The WhatsApp integration depends on an approved provider, API access, templates and applicable platform policies.

WhatsApp integration is an external dependency, not a guaranteed capability without provider setup.

---

# 19. Reports and Analytics

## 19.1 Agency Reports

Expected report categories:

- Daily deliveries.
- Trip summaries.
- Stock summaries.
- Cylinder reconciliation.
- Customer outstanding.
- Invoice summaries.
- Payment summaries.

## 19.2 Platform Reports

Expected platform-level analytics:

- Registered agencies.
- Active agencies.
- Subscription distribution.
- Trial agencies.
- Expired subscriptions.
- SaaS billing summaries.
- Agency onboarding and verification status.

Exact metrics, filters and reporting periods will be specified in the FRS.

---

# 20. Audit Logs

## 20.1 Agency Audit Logs

Important agency operations must be traceable.

Relevant actions include:

- Staff changes.
- Customer changes.
- Trip creation and changes.
- Delivery posting.
- Stock movements.
- Invoice creation and changes.
- Payment recording.
- Financial adjustments.
- Permission changes.

## 20.2 Platform Audit Logs

Every Platform Owner action involving agency data must be audited.

The audit record should include:

- Platform user ID.
- Target agency / tenant ID.
- Action performed.
- Target resource and record identifier.
- Previous and updated values, where applicable.
- Timestamp.
- Reason or administrative context, where required.
- Request or correlation identifier.

Platform and agency audit contexts must remain distinguishable.

---

# 21. Platform Owner Agency Administration

## 21.1 Finalized Access Decision

The Platform Owner has:

- Full read access.
- Full edit access.
- Administrative action permissions.

All such access and actions must be audited.

## 21.2 Security Requirements

- Platform Owner identity is separate from Agency Owner identity.
- Platform permissions are evaluated independently.
- Cross-tenant access uses an explicitly authorized backend pathway.
- Tenant-level data isolation must remain enforced for normal agency operations.
- Existing RLS protections must not be casually disabled.
- Database migration-owner credentials must never substitute for Platform Owner application identity.
- Sensitive administrative actions must be traceable.

The exact confirmation and approval requirements for sensitive actions remain to be specified.

---

# 22. Multi-Tenancy and Data Isolation

GASFlow is a multi-tenant SaaS platform.

Each agency is a separate tenant.

Requirements:

- Agency data must be isolated.
- Users must only access agencies for which they have valid membership and permissions.
- Every agency operation must use the correct tenant context.
- Multiple agencies must not share business records unintentionally.
- Platform-level cross-tenant access must use a separately authorized and audited path.

The technical architecture must preserve the distinction between normal tenant-scoped access and Platform Owner administration.

---

# 23. Security and Data Protection Requirements

The product must be designed with:

- Secure authentication.
- Role-based access control.
- Tenant-level authorization.
- Secure password/PIN storage.
- Protected session handling.
- Server-side input validation.
- Audit logging.
- Secure payment processing boundaries.
- Protection of customer and business data.
- Appropriate data retention and access controls.

Financial values must use precise integer minor units (paise for INR), not floating-point arithmetic.

Critical operations such as delivery, stock movement, invoice and payment updates must be transactionally consistent.

Applicable Indian data protection and business regulations must be assessed as part of the product's compliance work.

---

# 24. MVP Scope

## 24.1 Included in MVP

- Multi-tenant agency accounts.
- Agency Owner and staff authentication.
- Agency roles and permissions.
- Platform Owner application.
- Platform agency management.
- Subscription plans and lifecycle.
- Read-only Mode on subscription expiry.
- Multiple agency memberships and agency switching.
- Private LPG self-registration and later verification workflow.
- Customer management.
- Quick customer creation by Delivery Man.
- Product management for initial commercial cylinder sizes.
- One godown per agency.
- Stock management.
- Trip management.
- Delivery management.
- End-trip reconciliation.
- Filled and empty cylinder custody balances.
- Separate customer financial ledger.
- Customer invoices.
- Cash and online payment tracking.
- Early payment discount.
- WhatsApp invoice and payment-link sharing, subject to provider integration.
- Audit logs.
- Operational and financial reports.

## 24.2 Explicitly Out of Scope for MVP

- GPS tracking.
- Payroll.
- Tally integration.
- Customer login or customer application.
- Multiple godowns per agency.
- Returnable packaging management.
- Official OMC system replacement.
- Unauthorized OMC API access, portal scraping or automation.
- LPG sale, storage, filling or transportation by GASFlow itself.
- LPG licensing or regulatory certification by GASFlow.

---

# 25. External Dependencies

The following features depend on third-party services or external approvals:

| Dependency | Purpose |
|---|---|
| WhatsApp Business provider | Invoice and notification sharing |
| Payment gateway | Online payments and payment links |
| Email provider | Account and staff communication |
| Hosting and infrastructure | SaaS availability |
| Regulatory / accounting review | Applicable LPG, GST and data protection requirements |

Integration availability, commercial terms and credentials must be confirmed before implementation.

---

# 26. Finalized Product Decisions Register

The following decisions are approved and must be treated as the current product requirements.

| Decision | Approved Requirement |
|---|---|
| Subscription expiry | Read-only Mode: existing data can be viewed; new transactions are blocked |
| Platform Owner access | Full read + edit + administrative actions, all audited |
| Multiple agencies | One Owner login can switch between multiple agencies |
| Private LPG onboarding | Basic self-registration followed by later verification |
| Customer cylinder balances | Filled and empty balances separately; financial ledger separately |
| Target market | Both OMC-authorized commercial distributors and private LPG businesses |
| OMC integration | Supplementary software only; no OMC system replacement |
| Customer login | Not included in MVP |
| Godown | One per agency in MVP |

The latest subscription-expiry decision supersedes the previously discussed grace-period approach.

---

# 27. Open Product Decisions and TBD Items

The following details remain unresolved and must not be treated as approved functionality.

1. Exact permission matrix for Read-only Mode, including profile and settings changes.
2. Exact Platform Owner confirmation or approval rules for sensitive administrative actions.
3. Features available to private LPG agencies before verification.
4. Required documents and verification criteria for each business category.
5. Cylinder exchange, return, damage, loss and adjustment rules.
6. Detailed trip statuses, cancellation and exception handling.
7. GST configuration, HSN/SAC mapping and invoice compliance rules.
8. Discount rounding and time-window boundary rules.
9. Exact plan pricing, feature limits and usage quotas.
10. Agency staff invitation and membership lifecycle across multiple agencies.
11. Data retention, deletion, export and account closure policies.
12. Exact dashboard KPIs and report calculations.

These items will be elaborated in the Functional Requirements Specification and related product-policy documents.

---

# 28. Documentation Roadmap

The next documentation deliverables are:

1. **FRS — Functional Requirements Specification**
   - Module-wise workflows.
   - User permissions.
   - Validations.
   - Business rules.
   - Error and exception scenarios.

2. **NFR — Non-Functional Requirements**
   - Security.
   - Performance.
   - Availability.
   - Scalability.
   - Reliability.
   - Data protection.

3. **User Stories and Acceptance Criteria**
   - Role-based user stories.
   - Expected outcomes.
   - Testable acceptance criteria.

4. **Technical Architecture**
   - Application boundaries.
   - Tenant isolation.
   - Data architecture.
   - Platform and agency authorization.
   - Integration architecture.

5. **Design Audit**
   - Review existing Stitch designs.
   - Map screens to approved PRD requirements.
   - Identify missing and conflicting screens.

6. **Implementation Plan**
   - Development phases.
   - Module dependencies.
   - Testing strategy.
   - Release milestones.

---

# 29. Document Governance

This document is the consolidated PRD v2.2 draft.

Version history:

- `PRD_v2.0.md` — Original PRD, to be preserved.
- `PRD_v2.1.md` — Platform Owner and SaaS requirements update, to be preserved.
- `PRD_v2.2.md` — Consolidated current product requirements.

`PRD_CHANGELOG.md` should record changes made in future versions.

The previous versions must not be deleted or overwritten.

**Source of Truth:** Once this v2.2 draft is reviewed and approved, it becomes the single product-requirements source of truth for subsequent FRS, NFR, design and implementation planning.

**Implementation Authorization:** This PRD does not authorize coding, database migrations or production implementation.

---

**End of Document — GASFlow PRD v2.2**
