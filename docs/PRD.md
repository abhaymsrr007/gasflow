# 📘 Product Requirements Document (PRD)

**Product:** GASFlow SaaS — Commercial LPG Distribution Management  
**Version:** 2.1  
**Status:** Updated Draft — Architecture & Product Scope  
**Target Market:** Commercial LPG Cylinder Distribution Agencies in India  
**Product Type:** Multi-Tenant SaaS  
**Primary Objective:** Commercial LPG agencies ko staff, trips, inventory, customers, deliveries, billing aur cash flow digitally manage karne ke liye ek secure, scalable platform provide karna.

---

# 1. Product Overview

GASFlow ek multi-tenant SaaS platform hai jo commercial LPG cylinder distribution agencies ke daily business operations ko digitize karega.

Platform ke do separate application experiences honge:

1. **GASFlow Platform Administration:** GASFlow SaaS ke Platform Owner aur future platform team ke liye.
2. **GASFlow Agency Application:** LPG distribution agencies ke Owners, Managers, Accountants, Drivers aur Delivery Men ke liye.

Dono applications ek hi initial Next.js codebase mein rahengi, lekin unke layouts, navigation, authentication boundaries, permissions aur workflows separate honge.

## 1.1 Product Goals

- Manual khata aur Excel-based business operations ko digitize karna.
- Filled aur empty cylinder custody track karna.
- Daily deliveries aur trip reconciliation manage karna.
- Cash collection aur outstanding payments track karna.
- Agency-wise customer balances maintain karna.
- SaaS subscription ke through multiple agencies ko onboard karna.
- Platform Owner ko centralized SaaS administration provide karna.
- Future platform operations team ke liye scalable architecture maintain karna.

# 2. Problem Statement

India mein commercial LPG agencies (19kg aur 47.5kg cylinders) abhi bhi manual khata aur Excel par depend karti hain.

Major problems:

1. **Cylinder Custody Tracking:** Customer ke paas kitne filled aur empty cylinders hain, iska accurate record maintain karna mushkil hota hai.
2. **Cash Flow & Udhaar:** Delivery Man cash collect karta hai, lekin Manager ko real-time collection aur outstanding ka pata nahi chalta.
3. **Customer Onboarding:** Naye dhaba/hotel customers ko delivery location par quickly add karna mushkil hota hai.
4. **Delivery Verification:** Customer ko delivered cylinders ka digital record aur invoice nahi milta.
5. **Trip Reconciliation:** Vehicle se nikle, deliver hue aur return hue cylinders ka hisaab mismatch ho sakta hai.
6. **Multi-Tenancy:** Multiple agencies ka data securely separate maintain karna zaroori hai.
7. **SaaS Operations:** Platform Owner ko agencies, subscriptions, billing aur platform performance manage karne ke liye centralized system chahiye.

# 3. Application Architecture

## 3.1 Two Separate Application Experiences

### A. Platform Administration

Platform Owner GASFlow SaaS ko operate aur manage karega.

Route examples:

- `/platform/login`
- `/platform/dashboard`
- `/platform/agencies`
- `/platform/plans`
- `/platform/subscriptions`
- `/platform/billing`
- `/platform/team`
- `/platform/analytics`
- `/platform/audit-logs`
- `/platform/settings`

### B. Agency Application

Agency employees apne LPG distribution business ko manage karenge.

Route examples:

- `/login`
- `/dashboard`
- `/customers`
- `/staff`
- `/trips`
- `/deliveries`
- `/stock`
- `/billing`
- `/reports`
- `/settings`

### 3.2 Frontend Architecture Requirements

- Initial implementation: One Next.js application and one codebase.
- Platform Admin aur Agency Application ke separate layouts.
- Separate sidebars, navigation and dashboards.
- Separate authentication and authorization boundaries.
- Separate platform and agency feature modules.
- Shared reusable UI primitives where appropriate.
- Existing Tailwind CSS, React, TypeScript and Lucide React setup preserve karna.
- Plain HTML elements and Tailwind CSS use karna.
- shadcn/ui aur Radix UI introduce nahi karna.
- Future mein separate domains/deployments support karne layak modular architecture maintain karna.

Possible future domains:

- `app.gasflow.in` — Agency Application
- `admin.gasflow.in` — Platform Administration
- `api.gasflow.in` — Backend API

Separate deployments future scalability decision honge; MVP mein mandatory nahi.

# 4. Platform Administration — SaaS Management

## 4.1 Platform Owner

Platform Owner GASFlow SaaS ka founder aur highest-authority administrator hoga.

Initial MVP mein ek Platform Owner account hoga.

Platform Owner responsibilities:

- All registered agencies manage karna.
- All agencies ka profile aur subscription dekhna.
- Agency activate, suspend aur reactivate karna.
- Subscription plans manage karna.
- Agency subscription assign/change karna.
- Trial period extend karna.
- SaaS invoices aur payment records manage karna.
- Global platform analytics dekhna.
- Platform settings manage karna.
- All agencies ke business data ko authorized administrative workflows ke through access karna.
- Platform team accounts aur permissions manage karne ki future capability.

Platform Owner ko kisi agency ke Owner ke credentials ya password access nahi honge.

## 4.2 Platform Dashboard

Dashboard par following information available honi chahiye:

- Total registered agencies.
- Active agencies.
- Trial agencies.
- Expired subscriptions.
- Suspended agencies.
- Total platform users.
- New agency registrations.
- Subscription plan distribution.
- Monthly Recurring Revenue (MRR), when applicable.
- Trial-to-paid conversion.
- Subscription renewals.
- Failed subscription payments.
- Platform health and API status.

All metrics backend data se calculate honge. Hardcoded dashboard figures allowed nahi honge.

## 4.3 Agency / Tenant Management

Platform Owner ke liye centralized Agency Management module hona chahiye.

Features:

- All registered agencies list.
- Agency name and unique identifier.
- Agency contact details.
- Agency Owner information.
- Registration date.
- Subscription plan.
- Trial start and expiry.
- Subscription status.
- Active/inactive/suspended status.
- Search, sorting and filtering.
- Agency profile detail page.
- Agency usage overview.
- Agency subscription history.
- Agency administrative status management.

## 4.4 Full Agency Data Access

Platform Owner ko all agencies ka full administrative data access chahiye.

Agency details ke andar following business modules inspect kar sakega:

- Agency profile.
- Staff and users.
- Customers.
- Vehicles.
- Trips.
- Deliveries.
- Cylinder stock.
- Stock movements.
- Invoices.
- Payments.
- Customer outstanding balances.
- Agency audit activity.

Security requirements:

- Cross-tenant access sirf authenticated Platform Owner authorization ke through allowed hoga.
- Selected agency ka tenant context backend par verify hoga.
- All sensitive agency-data access audit logs mein record hoga.
- Default agency inspection mode read-only hoga.
- Business records edit/delete karne ke liye explicit authorization and confirmation required hogi.
- Platform Owner agency Owner ka password kabhi access nahi karega.
- Platform access ke liye database owner credentials use nahi honge.
- Tenant RLS ko normal application operations mein bypass nahi kiya jayega.
- All privileged operations backend authorization ke through enforce honge.

## 4.5 Platform Team Management

MVP launch mein Platform Owner akela platform manage karega.

Lekin architecture future mein multiple platform employees ko support karega.

Platform Owner future mein team accounts create, update, deactivate aur permissions assign kar sakega.

Suggested platform roles:

| Role | Responsibilities |
|---|---|
| `platform_owner` | Complete platform control |
| `platform_admin` | Agency and platform operations |
| `support_agent` | Agency support and tickets |
| `billing_admin` | Subscription and SaaS billing |
| `customer_success` | Agency onboarding and retention |
| `technical_admin` | System monitoring and technical operations |

Rules:

- Initially only one active Platform Owner account.
- Future mein multiple platform users supported.
- Each employee gets an individual account.
- Shared login credentials allowed nahi honge.
- Platform permissions configurable hongi.
- Platform team members ko default unrestricted agency-data access nahi milega.
- Platform Owner final authority retain karega.
- Employee deactivation par active sessions revoke karne honge.
- Privileged platform accounts ke liye MFA mandatory hoga.

## 4.6 Platform Analytics

Platform Owner ko SaaS-level analytics available honi chahiye:

- Agency registration trends.
- Active vs inactive agencies.
- Trial conversion.
- Subscription revenue.
- Plan distribution.
- Subscription renewals.
- Churn.
- Agency usage statistics.
- Platform API health.
- System error trends.

## 4.7 Platform Audit Logs

Following activities ka permanent audit record maintain hoga:

- Platform login/logout.
- Agency creation.
- Agency profile modification.
- Agency suspension/reactivation.
- Agency business-data access.
- Subscription changes.
- Trial extensions.
- Plan modifications.
- SaaS invoice/payment operations.
- Platform team account changes.
- Permission changes.
- Global configuration changes.

Audit records mein actor, action, target, timestamp, result aur relevant metadata store honge.

Normal application users audit logs ko edit/delete nahi kar sakenge.

## 4.8 Platform Settings

Platform Owner following global configurations manage kar sakega:

- Platform branding.
- Subscription plan configuration.
- Global notification settings.
- WhatsApp provider configuration status.
- Payment gateway configuration status.
- Global feature flags.
- Maintenance mode.
- Security settings.

Secret credentials securely store honge aur UI mein masked rahenge.

# 5. SaaS Subscription Management

## 5.1 Subscription Plans

GASFlow subscription-based SaaS model follow karega.

Initial proposed plans:

1. Free Trial
2. Basic
3. Pro
4. Enterprise

Exact pricing, limits aur features configurable honge.

Platform Owner:

- Plans create kar sakega.
- Plans update kar sakega.
- Plans activate/deactivate kar sakega.
- Agency ko plan assign kar sakega.
- Agency subscription renew/extend kar sakega.
- Trial extend kar sakega.
- Subscription cancel/suspend kar sakega.

Plan pricing aur feature limits application code mein hardcode nahi honge.

## 5.2 Trial Management

- New agency onboarding par default 3-day trial.
- Trial start and expiry timestamps.
- Trial expiry dashboard.
- Trial extension by Platform Owner.
- Trial-to-paid conversion tracking.
- Trial expiry par defined access policy apply hogi.
- Expiry se agency data delete nahi hoga.

## 5.3 Subscription Lifecycle

Proposed states:

- `trial`
- `active`
- `expired`
- `suspended`
- `cancelled`
- `pending_payment`

Valid state transitions backend rules se control honge.

Subscription history preserve hogi. Existing subscription records ko overwrite karke historical data destroy nahi kiya jayega.

## 5.4 SaaS Billing

SaaS billing agency ke customer billing se completely separate hogi.

Platform Owner:

- SaaS invoices dekh sakega.
- Subscription payment status dekh sakega.
- Failed payment records inspect kar sakega.
- Renewal and cancellation workflows manage kar sakega.

SaaS payment gateway integration ka final provider and payment workflow separately finalize hoga.

All monetary amounts integer minor units (paise) mein store honge.

# 6. Agency Application — Target Users

Agency Application ke users:

## 6.1 Agency Owner

Business ka owner.

Permissions:

- Agency dashboard.
- Agency global settings.
- Staff management.
- Manager and Accountant management.
- Customers.
- Trips and deliveries.
- Stock management.
- Billing and payments.
- Reports.
- Customer pricing.
- Early payment discount configuration.
- Agency audit logs.
- Subscription details.

Important rule:

- Agency Owner ko delete nahi kiya ja sakta.
- Agency Owner ko downgrade nahi kiya ja sakta.
- Manager ya Accountant Owner role assign nahi kar sakte.
- Owner protection backend par enforce hogi.

## 6.2 Manager

Daily agency operations manage karega.

Permissions:

- Driver and Delivery Man add/manage.
- Customer creation and verification.
- Trips create/start/end.
- Delivery monitoring.
- Stock monitoring.
- Customer discount override within Owner-defined policy.
- Reconciliation.
- Operational reports.

Restrictions:

- Manager naya Manager create nahi kar sakta.
- Manager Owner ko remove/downgrade nahi kar sakta.
- Manager agency global security settings modify nahi kar sakta.

## 6.3 Accountant

Financial operations manage karega.

Permissions:

- Invoices.
- Payments.
- Customer ledger.
- Outstanding balances.
- Financial reports.
- Payment reconciliation.

Restrictions:

- Staff administration nahi.
- Trip management nahi.
- Delivery creation nahi, unless separately authorized by an explicit permission.

## 6.4 Driver

Field staff.

- Login through phone number and 4-digit PIN.
- Assigned trip and vehicle information.
- Trip status as permitted.
- Relevant operational information.

## 6.5 Delivery Man

Field staff.

- Login through phone number and 4-digit PIN.
- Assigned trip details.
- Delivery entries.
- Filled and empty cylinder quantities.
- Cash collection entries.
- Quick customer creation.
- End-of-trip remaining stock entry.

Field staff ke liye simple mobile-first interface mandatory hoga.

## 6.6 Customer

Customer ka GASFlow account/login nahi hoga.

Customer communication:

- WhatsApp invoice.
- Payment link.
- Delivery confirmation information.
- Current balance information.

QR/OTP verification future phase mein rahega.

# 7. Staff & Team Management

## 7.1 Direct Add — Office Staff

Owner/authorized user:

- Manager create kar sakta hai.
- Accountant create kar sakta hai.
- Email and temporary password set kar sakta hai.
- Account activate/deactivate kar sakta hai.

## 7.2 Field Staff

Manager/authorized user:

- Driver add karega.
- Delivery Man add karega.
- Name, phone number and 4-digit PIN set karega.

PIN securely hash karke store hoga.

## 7.3 Role Hierarchy

- Owner protected account.
- Manager cannot create another Manager.
- Manager cannot delete/downgrade Owner.
- All sensitive staff actions audit logged.
- Backend authorization is authoritative.

# 8. Customer Management

## 8.1 Customer Information

Customer fields:

- Customer name.
- Business name/type.
- Phone number.
- Address/location.
- Contact details.
- Customer-specific cylinder rates.
- Current filled cylinder balance.
- Current empty cylinder balance.
- Pending amount.
- Active/inactive status.

## 8.2 Quick Add

Delivery Man mobile app se customer create kar sakega.

Minimum fields:

- Name.
- Phone.
- Location.

New customer immediately active hoga.

Manager ko new customer creation alert milega for verification.

Customer record tenant-scoped hoga.

## 8.3 Customer Ledger

Customer-level record:

- Filled cylinders received.
- Empty cylinders returned.
- Current cylinder custody balance.
- Invoices.
- Payments.
- Outstanding amount.
- Discount history.

# 9. Trip Management

Manager trip create karega.

Trip information:

- Vehicle number.
- Driver.
- Delivery Man.
- Loaded filled cylinders.
- Trip start time.
- Trip end time.
- Remaining filled cylinders.
- Reconciliation status.

## 9.1 Trip Start

Trip start hote hi loaded filled cylinders godown stock se deduct honge.

Stock deduction and trip creation transactional honge.

## 9.2 Trip Deliveries

Delivery Man assigned trip ke through delivery entries create karega.

## 9.3 End Trip & Reconciliation

End trip par remaining stock enter hoga.

Formula:

`Loaded Filled Cylinders - Delivered Filled Cylinders = Expected Remaining Filled Cylinders`

Expected remaining aur actual returned stock match hona chahiye.

Mismatch par Manager ko alert milega.

Reconciliation result audit logged hoga.

# 10. Inventory & Stock Management

MVP assumption:

- One main godown per tenant.
- No complex multi-godown routing.

Stock tracking:

- Opening stock.
- Filled cylinders received.
- Empty cylinders received.
- Stock loaded into trips.
- Stock returned from trips.
- Customer deliveries.
- Stock adjustments with authorization.
- Current stock balance.
- Low stock alerts.

Stock movements immutable ledger records ke through maintain honge.

Stock balance and stock movement updates transactional honge.

# 11. Deliveries & Verification

Delivery Man customer select karke following details enter karega:

- Customer.
- Trip.
- Filled cylinders out.
- Empty cylinders in.
- Rate.
- Discount if eligible.
- Payment collected.
- Delivery timestamp.

## 11.1 Idempotency

Network failures or repeated requests ke karan duplicate delivery create nahi honi chahiye.

Critical delivery operations idempotency keys use karengi.

## 11.2 WhatsApp Invoice

Successful delivery ke baad customer ko WhatsApp par invoice aur payment link bheja jayega.

Invoice mein:

- Agency information.
- Customer information.
- Delivered cylinders.
- Returned cylinders.
- Item rates.
- Applicable GST.
- Discount.
- Total amount.
- Current customer balance.
- Payment link.

WhatsApp provider integration external dependency hai.

# 12. Billing, Payments & Discounts

## 12.1 Customer Billing

Agency apne customers ke cylinder rates khud set karegi.

System default rates suggest kar sakta hai.

Invoice and payment records customer aur tenant se associated honge.

## 12.2 Cash Collection

Delivery Man cash collect karke amount enter karega.

Cash collection record audit logged hoga.

## 12.3 Online Payment

Customer ko WhatsApp par Pay Now link bheja jayega.

Payment gateway:

- Razorpay or another approved provider.
- UPI/Card support subject to provider capabilities.
- Payment status webhook verification.
- Duplicate payment processing prevention.

## 12.4 Early Payment Discount

Owner global discount percentage aur time window configure karega.

Default example:

- Discount: 2%.
- Time window: 10 minutes.

Rules:

1. Full invoice payment specified time window ke andar honi chahiye.
2. Payment cash ya online ho sakti hai.
3. Partial payment par discount nahi milega.
4. Multiple partial payments ko automatically full-payment discount eligible nahi maana jayega.
5. Manager VIP customer ke liye discount percentage/time window override kar sakta hai, within Owner-defined permissions.
6. Discount calculation backend authoritative hogi.
7. Discount event audit logged hoga.

Exact discount timing, invoice creation timestamp aur payment confirmation timestamp ki calculation backend specification mein define hogi.

# 13. Dashboard & Reports

## 13.1 Agency Dashboard

Agency Owner/authorized users ke liye:

- Today's sales.
- Today's deliveries.
- Pending payments.
- Total outstanding.
- Vehicle/trip status.
- Filled and empty stock.
- Low stock alerts.
- Staff activity.
- Reconciliation alerts.

Dashboard metrics user permissions ke according visible honge.

## 13.2 Reports

MVP reports:

- Daily sales.
- Delivery report.
- Trip reconciliation report.
- Stock report.
- Customer ledger.
- Payment collection report.
- Outstanding report.
- Staff activity report.

# 14. Audit Logs

Agency-level audit events:

- Staff add/update/deactivate.
- Customer creation/update.
- Trip start/end.
- Delivery creation.
- Stock movements.
- Invoice creation.
- Payment collection.
- Discount application.
- Reconciliation.
- Sensitive settings changes.

Every event should include:

- Actor.
- Tenant.
- Action.
- Target entity.
- Timestamp.
- Relevant metadata.
- Result.

Audit logs immutable honge under normal application operations.

# 15. Authentication & Authorization

## 15.1 Separate Authentication Boundaries

Agency users:

- Agency login at `/login`.
- Agency user identity.
- Tenant membership and agency RBAC.

Platform users:

- Platform login at `/platform/login`.
- Platform user identity.
- Platform-level RBAC.
- Global platform scope.

## 15.2 Security Requirements

- Secure HttpOnly cookie-based sessions.
- No authentication tokens in localStorage.
- Access and refresh session security.
- Password hashing.
- PIN hashing.
- MFA mandatory for privileged Platform Owner accounts.
- Server-side authorization on every protected endpoint.
- Tenant context enforcement.
- Cross-tenant isolation.
- Session revocation.
- Rate limiting.
- Audit logging for sensitive actions.

Platform Owner identity ko Agency Owner identity se mix nahi karna.

# 16. Database & Domain Architecture

Database logically two domains support karega.

## 16.1 Platform Domain

Proposed entities:

- `platform_users`
- `platform_sessions`
- `platform_roles`
- `platform_permissions`
- `platform_user_roles`
- `platform_role_permissions`
- `platform_audit_logs`
- `subscription_plans`
- `tenant_subscriptions`
- `subscription_invoices`
- `subscription_payments`
- `platform_settings`
- `platform_access_grants`

Initial platform user count one ho sakta hai, lekin future multi-admin team support rahega.

## 16.2 Agency Domain

Existing and required tenant-scoped entities:

- `tenants`
- `tenant_members`
- `users`
- `roles`
- `permissions`
- `staff`
- `customers`
- `products`
- `vehicles`
- `trips`
- `deliveries`
- `stock_movements`
- `invoices`
- `payments`
- `audit_logs`

Existing database tables ko blindly recreate nahi karna.

Actual schema, migrations aur relationships audit karke changes plan karne honge.

## 16.3 Tenant Isolation

- Every tenant business record must be tenant-scoped.
- RLS enforcement preserve karna.
- Runtime DB credentials least privilege follow karenge.
- Platform Owner cross-tenant access controlled platform authorization path se hoga.
- Migration credentials runtime application mein use nahi honge.

## 16.4 Financial Data

- Money values integer BIGINT minor units (paise) mein store honge.
- Floating-point financial calculations prohibited.
- Critical financial operations transactional honge.
- Payment and invoice history preserve hogi.
- Idempotency required for critical payment operations.

# 17. API Architecture

Backend APIs logically separate namespaces follow karengi.

Agency APIs:

`/api/auth/*`

`/api/customers/*`

`/api/staff/*`

`/api/trips/*`

`/api/deliveries/*`

`/api/stock/*`

`/api/invoices/*`

`/api/payments/*`

Platform APIs:

`/api/platform/auth/*`

`/api/platform/dashboard/*`

`/api/platform/tenants/*`

`/api/platform/plans/*`

`/api/platform/subscriptions/*`

`/api/platform/billing/*`

`/api/platform/analytics/*`

`/api/platform/team/*`

`/api/platform/audit-logs/*`

These are logical API namespaces. Actual endpoints existing backend audit ke baad finalize honge.

No fabricated endpoints.

All APIs must have:

- Request validation.
- Response validation/typing where appropriate.
- Authentication and authorization.
- Consistent error responses.
- Pagination and filtering where needed.
- Swagger/OpenAPI documentation.
- Audit logging for sensitive operations.

# 18. Technology & Architecture Constraints

Existing project stack preserve karna:

- Monorepo: Turborepo.
- Package manager: pnpm.
- Frontend: Next.js, React, TypeScript, Tailwind CSS.
- Mobile: Expo React Native.
- Backend: Node.js, Express.js, TypeScript.
- Database: PostgreSQL.
- ORM: Prisma 7 with PrismaPg adapter.
- Native PostgreSQL queries for suitable complex operations.
- Tenant RLS.
- TanStack Query.
- React Hook Form.
- Zod.
- Lucide React.

Do not introduce shadcn/ui or Radix UI.

Do not change existing working business logic or schema without reviewing dependencies and approving the change.

# 19. MVP Scope

## 19.1 Agency MVP

- Agency authentication.
- Agency onboarding.
- Staff and RBAC.
- Customer management.
- Quick customer add.
- Product/rate management.
- Trip management.
- Delivery entry.
- Trip reconciliation.
- Stock ledger.
- Invoices.
- Payments.
- Early payment discount.
- WhatsApp integration.
- Agency dashboard.
- Audit logs.

## 19.2 Platform MVP

- Separate Platform Owner login.
- Platform Owner identity and authorization.
- Platform dashboard.
- Agency management.
- Agency details and business-data access.
- Subscription plans.
- Trial management.
- Subscription management.
- SaaS billing records.
- Platform audit logs.
- Basic platform settings.
- Initial single Platform Owner account.

## 19.3 Future-Ready Capabilities

Architecture must support future implementation of:

- Multiple platform employees.
- Platform Team Management.
- Support tickets.
- Customer Success workflows.
- Advanced analytics.
- Advanced platform monitoring.
- Temporary support access grants.
- Separate platform and agency frontend deployments.

# 20. Out of Scope

MVP mein include nahi honge:

- Vehicle GPS live tracking.
- Employee payroll/salary management.
- Tally or bank direct integration.
- Customer-facing login/application.
- QR/OTP delivery verification.
- Complex multi-godown routing.
- Returnable packaging tracking beyond cylinders.
- Employee recruitment and HR management.
- Full automated customer support system.

Future features separately approved scope mein add hongi.

# 21. Assumptions & Dependencies

1. One main godown per agency in MVP.
2. Commercial cylinder sizes primarily 19kg and 47.5kg.
3. Every agency has tenant-isolated business data.
4. A user can be a member of multiple agencies where supported by tenant membership.
5. Customer does not require login.
6. WhatsApp integration requires a third-party provider.
7. Online payment links require a payment gateway.
8. Agency-specific customer rates are configurable.
9. Platform subscription pricing and limits are configurable.
10. Initial trial duration is 3 days.
11. Platform Owner initially operates alone.
12. Future platform team members use separate identities and permissions.
13. Platform Owner has full administrative agency-data access through controlled, audited backend workflows.

# 22. Success Metrics

## 22.1 Agency Product Success

1. Delivery Man daily app adoption.
2. Trip stock reconciliation accuracy.
3. Reduced customer cylinder custody disputes.
4. Improved cash collection visibility.
5. Faster customer payment.
6. Reduced outstanding payment tracking errors.
7. Agency user adoption and retention.

## 22.2 SaaS Business Success

1. Number of registered agencies.
2. Active paying agencies.
3. Trial-to-paid conversion.
4. Monthly Recurring Revenue.
5. Subscription renewal rate.
6. Agency churn.
7. Platform uptime.
8. Customer support response and resolution time.

# 23. Open Decisions / Items to Finalize

The following decisions require detailed functional specifications before implementation:

1. Exact subscription prices and plan limits.
2. Trial expiry access policy and grace period.
3. Subscription payment gateway and webhook flow.
4. SaaS GST invoice and numbering rules.
5. Agency suspension and reactivation workflow.
6. Platform Owner support access and write-operation policy.
7. Exact early-payment discount timing and calculation.
8. Cash collection verification and reconciliation workflow.
9. WhatsApp provider selection.
10. Agency data retention and deletion policy.
11. Customer balance calculation rules for filled/empty cylinders.
12. Multiple agency membership and switching experience.

These decisions must be documented before their respective modules are implemented.

# 24. Updated Product Status

**Product Requirements:** Updated draft v2.1.

**Architecture Direction:**
- Multi-tenant SaaS.
- Separate Platform Admin and Agency Application experiences.
- One initial Next.js codebase.
- Separate authentication and authorization boundaries.
- Platform Owner full administrative access.
- Future-ready multi-admin platform team.
- Configurable subscription plans.
- Separate SaaS and agency billing.
- Tenant RLS and audit logging preserved.

**Next Step:** PRD review and approval.

No implementation, database migration or source-code modification is authorized merely by updating this document.

---


-------------------------------------------------------------------------------------------------------------------------------

                    [ AUTH LAYER ]
                    +---------------+
                    |     User      | (Email, Password, isActive)
                    +---------------+
                        |
                        | 1-to-Many (Ek user multiple agencies mein ho sakta hai)
                        V
                    +-----------------+
                    | TenantMember    | (Role: Owner, Manager, etc.)
                    +-----------------+
                        |                     |
                        | Many-to-1           | Many-to-1
                        V                     V
                    +-------------+       +---------------+
                    |   Tenant    |<------|     Role      | (System ya Custom)
                    | (Agency)    |       +---------------+
                    +-------------+               |
                        |                      | Many-to-Many
                        |                      V
                        |              +---------------+
                        |              |  Permission   | (customer:view, delivery:create)
                        |              +---------------+
                        |
                        | 1-to-Many (Agency ke paas kai customers hain)
                        V
        -------[ OPERATIONS LAYER ]--------
                    +----------------+
                    |    Customer    | (Dhaba/Hotel, Phone, Balance)
                    +----------------+
                        ^
                        | 1-to-Many (Customer ke paas kai Trips/Deliveries jayengi)
                        |
                    +----------------+          +------------------+
                    |     Trip       |--------->|   Delivery       |
                    | (Vehicle, Load)| 1-to-Many| (Filled Out/In)  |
                    +----------------+          +------------------+
                        |                           |
                        | 1-to-Many                 | 1-to-1 (Delivery se Invoice banta hai)
                        V                           V
                    +----------------+          +------------------+
                    |    Staff       |          |     Invoice      | (Total Amount, GST)
                    | (Driver/Deliv) |          +------------------+
                    +----------------+                  |
                                                        | 1-to-Many
                                                        V
                                                +------------------+
                                                |     Payment      | (Cash/Online)
                                                +------------------+