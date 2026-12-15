# GASFlow — Master Requirements Document (MRD)

**Document ID:** GF-MRD-001  
**Version:** 1.0  
**Status:** Active — Living Document  
**Product:** GASFlow  
**Product Type:** Multi-Tenant SaaS for Indian Commercial LPG Distribution Agencies  
**Primary Market:** India  
**Document Owner:** GASFlow Product Owner  
**Source of Truth:** This MRD

---

# 1. Document Governance

## 1.1 Purpose

This document defines the business requirements, functional requirements, product scope, business rules, technical expectations, and development priorities of GASFlow.

It will serve as the Single Source of Truth (SSoT) for:

- Product planning
- Backend development
- Frontend development
- Mobile application development
- Database design
- API contracts
- QA and testing
- Future feature planning
- Production releases

## 1.2 Requirement Status Definitions

| Status | Meaning |
|---|---|
| CONFIRMED | Approved business decision |
| PROPOSED | Recommended, awaiting approval |
| TBD | Business decision pending |
| IMPLEMENTED-REPORTED | Previously reported as implemented, not currently verified |
| IN PROGRESS | Development underway |
| VERIFIED | Tested and accepted |
| DEFERRED | Future release, not MVP |
| OUT OF SCOPE | Not included in the product scope |

**Important:** A business requirement being CONFIRMED does not mean its software implementation is complete.

## 1.3 Priority Definitions

| Priority | Meaning |
|---|---|
| P0 | Critical for MVP operations |
| P1 | Important for MVP or pilot |
| P2 | Future enhancement |

## 1.4 Change Management

Every new requirement or modification must:

1. Receive a unique Requirement ID.
2. Include a clear business description.
3. Identify its priority.
4. Define acceptance criteria.
5. Record its approval status.
6. Update the relevant development status.

No requirement will be considered implemented merely because it has been discussed or designed.

---

# 2. Product Overview

## 2.1 Product Vision

GASFlow is a multi-tenant SaaS platform designed to digitize and simplify commercial LPG distribution agency operations.

The platform aims to replace manual registers, diaries, disconnected spreadsheets, and fragmented bookkeeping with an integrated digital system.

## 2.2 Target Customers

- Commercial LPG distributors
- Industrial LPG suppliers
- Restaurant and hospitality-focused LPG agencies
- Dhaba and restaurant cylinder distributors
- Agencies managing 5 kg, 19 kg, and 47 kg cylinders

## 2.3 Initial Pilot

The initial pilot will use a real commercial LPG agency workflow.

Known validation context:

- Commercial 5 kg cylinders
- Commercial 19 kg cylinders
- Commercial 47 kg cylinders
- Small customer base
- Approximately 2–5 staff members
- Manual bookkeeping currently in use
- Cash, UPI, and credit transactions
- Empty-cylinder collection is not universal

The product must support different agency sizes and operating practices without hardcoding one agency's workflow.

## 2.4 Core Product Objectives

1. Accurate inventory management.
2. Reliable delivery operations.
3. Transparent customer transactions.
4. Accurate billing and payment records.
5. Controlled cash and expense management.
6. Flexible staff permissions.
7. Complete business activity tracking.
8. Multi-agency SaaS scalability.

---

# 3. System Architecture & Multi-Tenancy

## 3.1 Multi-Tenant Architecture

**Requirement ID:** GF-ARCH-001  
**Status:** CONFIRMED  
**Priority:** P0

Every LPG agency will operate as an independent tenant.

Requirements:

- Each agency has its own data boundary.
- All agency-owned records must be associated with an agency/tenant ID.
- One agency cannot access another agency's private data.
- API authorization must enforce tenant isolation.
- Database-level Row-Level Security must protect tenant data.
- Background jobs must preserve tenant context.
- Cross-tenant administrative operations must be explicitly authorized and audited.

## 3.2 SaaS Platform and Agency Separation

**Requirement ID:** GF-ARCH-002  
**Status:** CONFIRMED  
**Priority:** P0

Two separate authority levels:

| Authority | Responsibility |
|---|---|
| Platform Owner | SaaS-wide administration |
| Agency Owner | Full control over their own agency |

Platform Owner and Agency Owner must not share the same authorization role.

---

# 4. User Management & RBAC

## 4.1 Default Roles

**Requirement ID:** GF-RBAC-001  
**Status:** CONFIRMED  
**Priority:** P0

The system will provide five default roles:

1. Agency Owner
2. Manager
3. Accountant / Office Staff
4. Godown Staff
5. Delivery Man

## 4.2 Custom Roles

**Requirement ID:** GF-RBAC-002  
**Status:** CONFIRMED  
**Priority:** P0

Agency Owner or an authorized administrator can:

- Create custom roles.
- Edit role names and descriptions.
- Assign module-level permissions.
- Assign action-level permissions.
- Assign roles to staff.
- Modify permissions.
- Review role assignments.

## 4.3 Permission Model

**Requirement ID:** GF-RBAC-003  
**Status:** CONFIRMED  
**Priority:** P0

Basic permissions:

- View
- Create
- Edit
- Delete

Advanced permissions:

- Approve
- Reject
- Verify
- Cancel
- Export
- Assign
- Manage
- Adjust

Example permission matrix:

| Module | Example Actions |
|---|---|
| Customers | View, Create, Edit |
| Orders | View, Create, Cancel |
| Deliveries | View, Create, Complete |
| Inventory | View, Issue, Receive, Adjust |
| Billing | View, Create, Cancel |
| Payments | View, Collect, Verify |
| Expenses | Create, Approve, Reject |
| Reports | View, Export |
| Staff | View, Create, Manage |

The actual permission matrix must be enforced by backend authorization, not only frontend visibility.

## 4.4 Agency Owner Authority

**Requirement ID:** GF-RBAC-004  
**Status:** CONFIRMED  
**Priority:** P0

- Agency Owner has fixed, highest agency-level authority.
- No Manager or custom role can modify Owner permissions.
- Other staff cannot delete or deactivate the primary Owner.
- Owner can initiate a secure ownership transfer.
- Ownership transfer requires verification and audit history.
- Sensitive Owner actions must be logged.

## 4.5 Ownership Transfer

**Requirement ID:** GF-RBAC-005  
**Status:** PROPOSED  
**Priority:** P1

Recommended safeguards:

- Verify current Owner.
- Verify incoming Owner.
- Record transfer reason.
- Record date and time.
- Preserve historical audit records.
- Prevent accidental loss of agency ownership.

---

# 5. Agency Management

**Requirement ID:** GF-AGENCY-001  
**Status:** CONFIRMED  
**Priority:** P0

Each agency should maintain:

- Legal Business Name
- Agency Display Name
- Contact Information
- Registered Address
- Operational Address
- GST Registration Details
- Billing Configuration
- Invoice Configuration
- Staff Information
- Subscription Information

## 5.1 Multiple GST Registrations

**Requirement ID:** GF-AGENCY-002  
**Status:** CONFIRMED  
**Priority:** P1

An agency may have:

- One GSTIN
- Multiple GSTINs

Each GST registration must maintain its own associated legal and billing details.

The correct GST registration must be associated with the issued invoice.

Invoice numbering rules across multiple GST registrations remain TBD.

---

# 6. Customer Management

**Requirement ID:** GF-CUST-001  
**Status:** CONFIRMED  
**Priority:** P0

Agency staff can:

- Create customers.
- View customer profiles.
- Update customer information.
- Maintain business contact details.
- Maintain billing information.
- Maintain GST information.
- View customer transaction history.

## 6.1 Customer GST Profile

**Requirement ID:** GF-CUST-002  
**Status:** CONFIRMED  
**Priority:** P1

Customer profile fields:

- Business / Legal Name
- GSTIN
- Billing Address
- State
- State Code

Invoice generation should fetch the saved customer GST information.

Updates to customer profiles must not silently modify historical issued invoices.

## 6.2 Customer Login

**Requirement ID:** GF-CUST-003  
**Status:** DEFERRED  
**Priority:** P2

Customer Portal is not included in MVP.

Future capabilities may include:

- Customer login
- Self-service orders
- Order history
- Invoice history
- Payment history
- Cylinder ledger
- Multiple agency connections
- Customer staff accounts

## 6.3 Multi-Agency Customer Linking

**Requirement ID:** GF-CUST-004  
**Status:** DEFERRED  
**Priority:** P2

Future customer-to-agency linking methods:

1. Agency Code
2. Agency Invitation
3. Agency Search and Connection Request

Agency approval or a valid invitation must be required before private agency data becomes accessible.

---

# 7. Product & Cylinder Management

**Requirement ID:** GF-PROD-001  
**Status:** CONFIRMED  
**Priority:** P0

The system must support multiple commercial cylinder sizes.

Initial product sizes:

- 5 kg
- 19 kg
- 47 kg

Product configuration should support:

- Product Name
- Cylinder Size
- Product Code
- Applicable Price
- GST Configuration
- Active/Inactive Status

Pricing and taxation must be configurable rather than hardcoded.

---

# 8. Order Management

**Requirement ID:** GF-ORD-001  
**Status:** CONFIRMED  
**Priority:** P0

Orders can be created by authorized agency personnel.

Supported operational entry channels:

1. Office / Staff Order
2. Delivery Man-assisted Order
3. Customer Self-Service Order — Future Scope

## 8.1 On-Site Quantity Confirmation

**Requirement ID:** GF-ORD-002  
**Status:** CONFIRMED  
**Priority:** P0

During a delivery vehicle visit, the delivery person may ask the customer how many cylinders are required.

The customer can request quantities such as 2, 3, 5, or another quantity.

The delivery workflow must support quantity entry based on actual customer requirements.

## 8.2 Order Cancellation

**Requirement ID:** GF-ORD-003  
**Status:** CONFIRMED  
**Priority:** P0

- Order can be cancelled before delivery.
- No cancellation charge applies.
- Cancelled order history must remain available.
- Cancelled orders must not be delivered accidentally.
- Cancellation must be audited.
- Stock and financial ledgers must remain accurate.

## 8.3 Post-Delivery Full Cylinder Return

**Requirement ID:** GF-ORD-004  
**Status:** OUT OF SCOPE  
**Priority:** P2

Regular post-delivery full-cylinder return workflow is not required for MVP.

Empty-cylinder collection remains a separate operational process.

---

# 9. Trip & Delivery Management

**Requirement ID:** GF-DEL-001  
**Status:** CONFIRMED  
**Priority:** P0

The system must support:

- Trip creation
- Vehicle assignment
- Delivery staff assignment
- Customer delivery records
- Product and quantity tracking
- Payment collection
- Delivery status
- Trip closing

## 9.1 Delivery Records

Each delivery should record:

- Agency ID
- Customer ID
- Trip ID
- Delivery Staff ID
- Product
- Quantity
- Full cylinders delivered
- Empty cylinders collected
- Payment details
- Delivery date and time
- Delivery status

## 9.2 Delivery Validation

**Requirement ID:** GF-DEL-002  
**Status:** PROPOSED  
**Priority:** P0

Recommended controls:

- Prevent duplicate delivery submissions.
- Validate available stock.
- Validate customer and trip assignment.
- Record partial and completed deliveries appropriately.
- Prevent unauthorized delivery cancellation.
- Preserve delivery history.

## 9.3 Trip Settlement

**Requirement ID:** GF-DEL-003  
**Status:** TBD  
**Priority:** P0

Business rules still require validation for:

- Opening vehicle stock
- Additional loading
- Delivered cylinders
- Empty-cylinder collection
- Undelivered cylinders
- Cash collected
- UPI collected
- Credit deliveries
- Final stock settlement
- Cash handover

---

# 10. Inventory Management

**Requirement ID:** GF-INV-001  
**Status:** CONFIRMED  
**Priority:** P0

Inventory must distinguish:

1. Full Cylinder Stock
2. Empty Cylinder Stock
3. Cylinders held by Customers
4. Pending Empty Cylinders

## 10.1 Stock Ledger

**Requirement ID:** GF-INV-002  
**Status:** PROPOSED  
**Priority:** P0

Every inventory movement should create an auditable ledger entry.

Expected movement types:

- Opening Stock
- Stock Purchase / Receipt
- Stock Issued to Vehicle
- Full Cylinder Delivered
- Empty Cylinder Collected
- Empty Cylinder Returned to Godown
- Stock Adjustment
- Damage / Loss
- Closing Stock

## 10.2 Inventory Reconciliation

**Requirement ID:** GF-INV-003  
**Status:** CONFIRMED  
**Priority:** P0

Daily stock reconciliation should compare:

- Opening Stock
- Incoming Stock
- Vehicle Loading
- Deliveries
- Empty Collections
- Returned Stock
- Physical Closing Stock
- Stock Difference

The system must preserve adjustment reasons and responsible user details.

---

# 11. Billing & Invoice Management

**Requirement ID:** GF-INV-0010  
**Status:** CONFIRMED  
**Priority:** P0

GASFlow must support:

- GST Invoices
- Normal / Non-GST Billing
- Customer billing information
- Agency billing information
- Product and quantity details
- Tax calculation
- Invoice totals
- Invoice history
- PDF generation

## 11.1 Invoice Numbering

**Requirement ID:** GF-INV-011  
**Status:** TBD  
**Priority:** P1

Previously discussed model: Monthly invoice number reset.

Still pending:

- Invoice numbering across multiple GSTINs
- Separate or shared numbering sequences
- Applicable legal numbering requirements

## 11.2 Invoice Correction

**Requirement ID:** GF-INV-012  
**Status:** TBD  
**Priority:** P1

Possible business workflows:

- Cancel old invoice and issue a new invoice.
- Correct through an appropriate adjustment document.

No silent editing or deletion of issued invoices.

Exact correction rules need approval.

## 11.3 Paid Invoice Correction

**Requirement ID:** GF-INV-013  
**Status:** TBD  
**Priority:** P1

Pending decisions:

- Refund
- Customer account credit
- Future invoice adjustment

Original invoice and payment history must remain preserved.

## 11.4 GST Eligibility

**Requirement ID:** GF-INV-014  
**Status:** TBD  
**Priority:** P1

Both GST-registered and non-GST customers exist.

Exact invoice selection and tax treatment rules must be validated before implementation.

All GST calculations and documents must follow applicable Indian tax rules.

---

# 12. Payment Management

**Requirement ID:** GF-PAY-001  
**Status:** CONFIRMED  
**Priority:** P0

Supported payment methods:

- Cash
- UPI / Online
- Credit / Outstanding
- Advance Payment

## 12.1 Payment Statuses

Previously implemented-reported statuses:

- pending
- paid_cash
- paid_online

Additional financial states and transaction workflows require validation.

## 12.2 Payment Ledger

**Requirement ID:** GF-PAY-002  
**Status:** PROPOSED  
**Priority:** P0

Every payment should be recorded with:

- Customer
- Invoice / Delivery Reference
- Amount
- Payment Method
- Payment Date
- Collected By
- Verification Status
- Transaction Reference where applicable

Payment records must support accurate customer balances and daily reconciliation.

## 12.3 Early Payment Discount

**Requirement ID:** GF-PAY-003  
**Status:** IMPLEMENTED-REPORTED  
**Priority:** P1

Previously reported functionality:

- 2% early-payment discount flag
- 10-minute discount timer

Complete validation of timing, eligibility, rounding, cancellation and settlement rules is pending.

---

# 13. Expense Management

**Requirement ID:** GF-EXP-001  
**Status:** CONFIRMED  
**Priority:** P1

Agency staff can submit daily cash expenses.

Expense fields:

- Expense Category
- Amount
- Date and Time
- Description
- Spent By
- Entered By
- Approval Status

## 13.1 Expense Approval

**Requirement ID:** GF-EXP-002  
**Status:** CONFIRMED  
**Priority:** P1

Every cash expense requires Manager Approval.

Workflow:

1. Staff submits an expense request.
2. Manager approves or rejects.
3. Approved expense is posted to the Cash Book.
4. Rejected expense is not posted.
5. Every action is audited.

## 13.2 Supplier Payment Management

**Requirement ID:** GF-EXP-003  
**Status:** DEFERRED  
**Priority:** P2

Supplier master, outstanding ledger, credit purchases and supplier payment management are excluded from the current MVP scope.

---

# 14. Cash Book & Daily Closing

**Requirement ID:** GF-CLOSE-001  
**Status:** CONFIRMED  
**Priority:** P0

Daily cash book must account for:

- Opening Cash
- Customer Cash Collection
- Other Authorized Cash Receipts
- Approved Cash Expenses
- Cash Handovers
- Closing Cash

Expected Closing Cash must be compared with Actual Closing Cash.

## 14.1 Daily Business Reconciliation

**Requirement ID:** GF-CLOSE-002  
**Status:** CONFIRMED  
**Priority:** P0

Five reconciliation categories:

### A. Sales Reconciliation

- Delivery Sales
- Counter Sales
- Total Cylinder Quantity
- Total Invoice Amount

### B. Payment Reconciliation

- Cash Collection
- UPI Collection
- Credit / Outstanding
- Advance Adjustments

### C. Order Reconciliation

- Completed Orders
- Cancelled Orders
- Pending Orders
- Undelivered Orders

### D. Stock Reconciliation

- Opening Stock
- Full Cylinders Delivered
- Empty Cylinders Collected
- Closing Physical Stock
- Stock Difference

### E. Cash Reconciliation

- Opening Cash
- Cash Received
- Approved Expenses
- Delivery Man Cash Settlement
- Actual Closing Cash

Daily closing should retain:

- Closing Date
- Prepared By
- Verified By
- Verification Timestamp
- Discrepancies
- Closing Status

---

# 15. Audit Log & Activity Tracking

**Requirement ID:** GF-AUDIT-001  
**Status:** CONFIRMED  
**Priority:** P0

Centralized audit logging is required.

Important events:

- Customer creation and modification
- Order creation and cancellation
- Delivery completion
- Payment collection
- Payment verification
- Stock adjustment
- Invoice cancellation
- Expense approval
- Role creation
- Permission modification
- Ownership transfer
- Security-related actions

Audit record fields:

- Agency ID
- User ID
- Action
- Module
- Record Reference
- Before Value
- After Value
- Timestamp
- Reason where required
- Available IP / Device Context

Audit records must not be editable or deletable by ordinary agency users.

---

# 16. Notifications

**Requirement ID:** GF-NOTIFY-001  
**Status:** TBD  
**Priority:** P1

Notification channels have not yet been finalized.

Potential channels:

- In-App Notifications
- WhatsApp
- SMS

Potential events:

- New Order
- Delivery Completion
- Payment Confirmation
- Pending Payment
- Expense Approval
- Stock Mismatch
- Daily Closing Alerts

Channel selection and notification priority rules require business approval.

---

# 17. Backup & Disaster Recovery

**Requirement ID:** GF-SEC-001  
**Status:** DEFERRED  
**Priority:** P1 before production

Planned approach:

- Automatic Daily Backup
- Point-in-Time Recovery
- Off-site Backup
- Backup Encryption
- Retention Management
- Restore Testing
- Backup Failure Alerts

## 17.1 Planned Retention Policy

| Backup Type | Proposed Retention |
|---|---|
| Daily | 30 Days |
| Weekly | 12 Weeks |
| Monthly | 12 Months |
| PITR | 7–14 Days |

These are planned values, not finalized operational settings.

Advanced backup work is deferred during current development. Minimum safe backup and recovery must be operational before production launch.

---

# 18. Frontend Requirements

**Requirement ID:** GF-WEB-001  
**Status:** IN PROGRESS / INCOMPLETE  
**Priority:** P0

Web application modules:

1. Authentication
2. Agency Dashboard
3. Customer Management
4. Product Management
5. Inventory Management
6. Order Management
7. Trip Management
8. Delivery Management
9. Billing and Invoices
10. Payment Management
11. Expense Management
12. Staff and Roles
13. Reports
14. Daily Closing
15. Audit Logs
16. Agency Settings

All frontend permission checks must be backed by API authorization.

---

# 19. Mobile Application Requirements

**Requirement ID:** GF-MOB-001  
**Status:** PLANNED  
**Priority:** P1

Initial mobile target: Delivery Man / Driver.

Planned capabilities:

- Login
- Assigned Trips
- Customer Information
- Delivery Entry
- Cylinder Quantity
- Empty Collection
- Payment Collection
- Delivery Status
- Trip Closing
- Settlement

Mobile app must use the same agency-scoped backend and permission model.

---

# 20. Testing & Quality Requirements

**Requirement ID:** GF-QA-001  
**Status:** PROPOSED  
**Priority:** P0

Required testing categories:

- Unit Testing
- Integration Testing
- API Testing
- Database Testing
- Tenant Isolation Testing
- RBAC Testing
- Inventory Consistency Testing
- Payment Accuracy Testing
- Invoice Testing
- End-to-End Testing
- Security Testing

## 20.1 Critical Acceptance Principles

The following must be verified before pilot:

1. Agency A cannot access Agency B data.
2. Unauthorized staff cannot perform restricted actions.
3. Stock cannot become inconsistent through duplicate requests.
4. Payments cannot be recorded twice accidentally.
5. Cancelled orders cannot be delivered.
6. Approved expenses must reconcile correctly.
7. Daily closing must reconcile stock, sales and payments.
8. Historical financial records must remain traceable.

---

# 21. Previously Reported Technical Implementation

This section records historical development updates, not a fresh codebase audit.

| Component | Historical Status |
|---|---|
| Turborepo + pnpm 9.12 | IMPLEMENTED-REPORTED |
| Express + TypeScript ESM API | IMPLEMENTED-REPORTED |
| PostgreSQL | IMPLEMENTED-REPORTED |
| Prisma 7 + PostgreSQL Adapter | IMPLEMENTED-REPORTED |
| Native PG Pool | IMPLEMENTED-REPORTED |
| 12 SQL Migrations | IMPLEMENTED-REPORTED |
| RLS Policies | IMPLEMENTED-REPORTED |
| Tenant Context Helpers | IMPLEMENTED-REPORTED |
| Signup / Trial / Login | IMPLEMENTED-REPORTED |
| Refresh Session | IMPLEMENTED-REPORTED |
| Authentication / RBAC | IMPLEMENTED-REPORTED |
| Staff / Customer Modules | IMPLEMENTED-REPORTED |
| Trip Module | IMPLEMENTED-REPORTED |
| Delivery API | IMPLEMENTED-REPORTED |
| Early Payment Discount Flag | IMPLEMENTED-REPORTED |

Known previous issues requiring verification:

- Duplicate Stock Migration RLS Policy
- Unresolved Web Workspace Imports
- Full Monorepo Build
- Integration Testing
- Actual RLS Enforcement
- Frontend API Integration

No component should be marked VERIFIED without fresh testing evidence.

---

# 22. MVP Scope Summary

## 22.1 Included in MVP

- Multi-Tenant Agency Management
- Agency Authentication
- Default Roles
- Custom RBAC
- Customer Management
- Cylinder Product Management
- Inventory
- Orders
- Trips
- Deliveries
- Empty Cylinder Collection
- Billing
- Payments
- Cash Book
- Expense Approval
- Daily Closing
- Audit Logging
- Web Dashboard
- Delivery Mobile App
- Basic Production Security

## 22.2 Deferred Features

- Customer Login
- Customer Self-Service Portal
- Multi-Agency Customer Account
- Customer Staff Accounts
- Supplier Payment Management
- Advanced Backup Retention
- Advanced Customer Portal Notifications

## 22.3 Pending Business Decisions

- Invoice Correction Rules
- Paid Invoice Adjustment
- GST Invoice Eligibility
- Multiple GSTIN Invoice Numbering
- Notification Channels
- Trip Settlement Details
- Customer Credit Limits

---

# 23. Development Roadmap

| Phase | Focus | Priority |
|---|---|---|
| Phase 1 | Backend Core & Inventory | P0 |
| Phase 2 | Delivery & Trip Management | P0 |
| Phase 3 | Billing & Payments | P0 |
| Phase 4 | Cash & Daily Reconciliation | P0 |
| Phase 5 | RBAC & Audit | P0 |
| Phase 6 | Web Application | P0 |
| Phase 7 | Delivery Mobile App | P1 |
| Phase 8 | Testing & Agency Pilot | P0 |
| Phase 9 | Production Hardening | P0 |
| Phase 10 | Future Features | P2 |

Phase completion requires working implementation, testing and acceptance, not just design.

---

# 24. Definition of Done (DoD)

A feature is considered complete only when:

- [ ] Business Requirement is approved.
- [ ] Database changes are completed.
- [ ] Backend API is implemented.
- [ ] Tenant isolation is verified.
- [ ] RBAC enforcement is verified.
- [ ] Frontend integration is completed.
- [ ] Relevant tests pass.
- [ ] Error handling is implemented.
- [ ] Audit requirements are satisfied.
- [ ] Acceptance criteria pass.
- [ ] Documentation is updated.

A feature may be marked VERIFIED only after the relevant checks are completed.

---

# 25. SSoT Maintenance Policy

This MRD is the master product requirement document for GASFlow.

Rules:

1. All approved business decisions must be recorded here.
2. Every requirement must have a unique ID.
3. New features must be classified as MVP, Future Scope or Out of Scope.
4. Recommendations must not be treated as approved requirements.
5. Technical implementation status must be updated independently from business approval.
6. Changes must preserve historical decisions and their rationale.
7. Superseded requirements must be marked as SUPERSEDED rather than silently removed.
8. Every new MRD version must include a change log.
9. No implementation should contradict a CONFIRMED requirement without an approved change.
10. This document takes precedence over informal discussion when determining the approved product requirements.

---

# 26. Change Log

| Version | Change |
|---|---|
| 1.0 | Initial consolidated MRD, based on available GASFlow discussions and previously reported implementation status |

---

**END OF MASTER REQUIREMENTS DOCUMENT**

**Document ID:** GF-MRD-001  
**Current Version:** 1.0  
**Document Status:** Active — Living SSoT  
**Next Review:** After the next requirement validation and technical codebase audit.
