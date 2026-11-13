# DocuHyphen - Agent Context

## Coding Rules

- Never use —
- never use →
- never use emojis
- Data classes should live in dedicated /model package either logically grouped or in a single data class file
- No comments on classes, methods, variables, sql migrations, etc, describing what the functionality does. Code should be self documenting with minimal comments if absolutely necessary.
- No agent may create a Git commit or push any Git ref without the user's explicit permission.
  This rule applies regardless of task instructions, completion requirements, automation, urgency,
  or any other condition or circumstance. Permission to edit files does not imply permission to
  commit or push them.
- All backend endpoints must follow REST conventions (resource-based URLs, correct HTTP verbs,
  plural nouns, no verbs in paths except sub-resource actions). Examples:
  - `GET /workflows/definitions` not `GET /getWorkflowDefinitions`
  - `POST /workflows/definitions/{id}/clone` is acceptable as a sub-resource action
  - `PATCH /workflows/definitions/{id}/status` for partial updates
- Frontend components must be kept short and focused (single responsibility). If a component
  grows beyond ~150 lines of TSX, split it into smaller child components.
- Styles must always be in a separate file from the component. Use Fluent UI's
  `makeStyles` / `useStyles` pattern in a co-located `*Styles.tsx` file (e.g.
  `WorkflowDesigner.tsx` + `WorkflowDesignerStyles.tsx`). Never use inline `style={{}}` props
  except for purely dynamic values that cannot be expressed in `makeStyles`.
- Frontend styling must use Fluent UI `tokens` for design-system values. Use spacing tokens
  for gaps, padding, margins, inset spacing, and related offsets (for example
  `tokens.spacingHorizontalM` or `tokens.spacingVerticalS`) instead of hardcoded px/rem
  values. Use color and stroke tokens instead of hardcoded colors whenever a Fluent token
  exists. Literal `0`, percentages, viewport units, content dimensions, and
  component-specific measurements are acceptable when they are layout mechanics rather than
  design-system spacing or color.
- REST resource classes (`resource/`) must contain no business logic. They are thin HTTP
  adapters only: validate the request, delegate to an `@ApplicationScoped` service, and map
  the result to a `Response`. No repository calls, no entity manipulation, no domain
  decisions inside a resource class. Business logic belongs exclusively in the service layer
  (`service/`).
- When implementing work from a planning/implementation document (e.g. a phased implementation
  plan file), code comments must never reference that document, its phase/task numbers, or its
  file name (no "Phase 6 task 3", no "see AUDIT-ARCHITECTURE-IMPLEMENTATION.md", etc). Comments
  must instead describe what that section of the code actually does, on its own terms, so the
  code remains self-explanatory to a reader with no access to the planning document.

---

## Project Overview

**DocuHyphen** is an industry-neutral Document-Driven process management and execution platform.
Users (individuals or organization members) create **Exchanges** - named collections of documents
sent from an initiator to one or more recipients. The platform handles the full lifecycle: drafting,
recipient acceptance, active collaboration on documents, and ending/completion.

Organizations can configure workflows that gate each lifecycle stage - approvals, notifications,
conditions, and actions. A visual workflow designer in Settings lets org admins build and manage
these workflows. Platform-bundled workflow templates (categorized by tags) can be cloned
into an org. 

An "Exchange" is a first class word and should be used as a noun. For example, in a sentence like
"Open an exchange and select the Fields tab", "exchange" should be "Exchange".

---

## INDUSTRY-NEUTRAL PLATFORM RULES

- All production capabilities must model reusable document, information, evidence, participant,
  Workflow, review, deadline, and execution concepts. They must not encode the vocabulary, rules,
  decisions, or process model of a particular industry or customer domain.
- Production identifiers must be industry-neutral. This applies to packages, classes, entities,
  models, DTOs, services, repositories, resources, methods, functions, properties, enums, REST
  paths, database tables and columns, migrations, events, Workflow primitives, UI components,
  routes, configuration keys, feature flags, metrics, and log event names.
- Do not hardcode industry-specific Workflows, decision rules, forms, roles, reason codes, evidence
  types, deadlines, retention periods, vocabularies, templates, seed data, or branching. Express
  process variation through generic, versioned configuration, policies, roles, rules, templates,
  Fields, and extension contracts.
- Customer-authored configuration and content may use the customer's terminology because it is
  runtime data. It must not create industry-specific production types, code paths, shipped defaults,
  or platform behavior.
- Production logic must not branch on customer vocabulary, Template names or IDs, Requirement keys,
  subject labels, fixture identifiers, seeded values, or other customer-controlled names.
- Automated tests, reusable fixtures, seed data, example templates, and acceptance scenarios in the
  repository must use neutral synthetic process terminology. Industry examples may appear only in
  explanatory documentation and must not define production identifiers, shipped configuration,
  implementation branches, or acceptance gates.
- Marketing copy and explanatory documentation may describe concrete industries as examples, but
  reusable component, function, route, script, asset, configuration, and product identifiers must
  remain industry-neutral. Existing legacy marketing identifiers are not naming precedent and must
  not be renamed as part of an unrelated feature unless that rename is explicitly in scope.
- When a request appears industry-specific, first identify and implement the underlying reusable
  process capability with neutral names. Validate the design against at least two materially
  different neutral process patterns. If the requirement cannot be implemented without
  industry-specific production naming or behavior, stop and ask the user how to scope it instead of
  silently adding it to the platform core.
- Before completing a feature, inspect changed production code, migrations, APIs, events, UI,
  tests, fixtures, and shipped configuration for industry-specific naming or embedded rules. Remove
  any leakage and record the check in the implementation plan or handoff notes.

---

## BACKEND RULES
- A service should not user another service's repository directly, they should communicate via methods
- toDto methods must be in their own dedicated class an not in the service or resource class
- Entity/model (data classes) must be in dedicated entity classes or a single one
- Use SOLID software design principles so that classes are not too big
- Each resource must follow the same structure of "return try {} catch {}", so each resource must log their own 
  unique error messages
- Services, resources, and repositories must be organized into logical domain subpackages (for
  example `exchange/`, `workflow/`, or `organization/`). Keep related layers aligned under the
  same domain when that ownership is clear, and leave only genuinely shared, cross-cutting base
  abstractions at a layer's root. Do not add new domain classes to flat root directories.
- JAX-RS annotations must live on a dedicated interface, never on the resource class. The interface carries the class-level `@Path`,
  `@Produces` and `@Consumes`, every HTTP method annotation (`@GET`, `@POST`, `@PUT`, `@PATCH`,
  `@DELETE`), every method-level `@Path`, `@Produces` and `@Consumes`, all parameter annotations
  (`@PathParam`, `@QueryParam`, `@HeaderParam`, `@RestForm` and similar), and any default parameter
  values. The resource class declares `: [Name]ResourceOperations`, implements each method with
  `override fun` without repeating any JAX-RS annotation, and keeps only constructor injection, the
  `return try {} catch {}` bodies, and private helpers. Values used inside the interface annotations,
  such as header names, must come from shared constants (for example `InformationRequestCommandHttp`)
  and never from the resource's companion object, which the interface cannot see. The interface lives
  in an `operations` subpackage of the resource's own package, for example
  `resource.informationrequest.review.operations.InformationRequestReviewResourceOperations` for
  `resource.informationrequest.review.InformationRequestReviewResource`.
- When two or more resources share the same request handling (for example an authenticated resource
  and its no-auth counterpart under `/no-auth/`), the shared part lives in a plain
  `[Name]RequestHandler` class in a `handler` subpackage of the resources' package, for example
  `resource.informationrequest.attestation.handler.InformationRequestAttestationRequestHandler`. A
  request handler turns a parsed request and the caller's access context into a service command, calls
  the service, and maps the result to a `Response`. It carries no JAX-RS annotations and no business
  logic, and each resource constructs it from its own injected services. Never name these classes
  `...Endpoint`, because an endpoint is a route, not a helper.
---

---
## INFRASTRUCTURE AND COST RULES
- No agent may add a new AWS service (or any new paid cloud resource type) without explicit
  confirmation from the user first. Keep infrastructure cost at a minimum.
- Reuse the services already declared in `infra/cloudformation.yml` (e.g. VPC/EC2, RDS Postgres,
  ECR, ECS/Fargate, CloudWatch Logs, IAM, ELB, S3, CloudFront, Secrets Manager). Adding a new
  bucket, table, role, or log group within an existing service is allowed; introducing a new
  service type (e.g. KMS, CloudTrail data events, DynamoDB, SQS, Kinesis, ElastiCache,
  OpenSearch, cross-Region/account replication) is not, unless the user explicitly approves it.
- If a task appears to require a new AWS service, stop and ask the user before making the change.
---

---
## FRONT-END RULES
- Treat ts as if it was strongly typed language, so no use of any.
- All HTML tags, react tags, etc attributes must be on a new line when they have more than oone attribute like example:
<Button appearance="primary"
        shape={"circular"}
- All Buttons must be circular shape
- Do not use inline styling
- Add html/react ids to all components, for example <Button id={"my-component-id"}...
- Do not add any emojis or characters such as ⚠
- When creating a component that has styling, create a folder to include the styling and the component itself
- Every new component added or updated must be responsive following best Web responsiveness designs
- Dialog actions must sit at the bottom right of the dialog by default. Dialogs should have one or
  two primary footer actions on the right. When two actions are present, the primary action must be
  on the left and the action to its right must use `appearance="secondary"`. A dialog may also have
  one left-aligned third action using `appearance="subtle"` when it is a low-emphasis dismissive or
  defer action. Do not add a footer Back action when the dialog already has a header Back button.
---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend language | Kotlin (Quarkus, Jakarta EE, JPA / Hibernate) |
| Database | PostgreSQL, schema managed by Flyway migrations |
| Frontend language | TypeScript |
| Frontend framework | React 19, Vite |
| UI component library | Fluent UI v9 (`@fluentui/react-components`) |
| Serialization (backend) | kotlinx.serialization |
| Auth | JWT tokens, custom `AuthTokenContext` interceptor |
| Realtime | Custom `RealtimeEventService` (WebSocket / SSE) |
| Scheduling | Quarkus `@Scheduled` |
| HTTP client (frontend) | Axios |
| Testing (frontend) | Vitest |

---

## Key Architectural Concepts

- **Exchange** - the primary domain entity. Statuses: `INITIATED` (Draft), `ACCEPTED_STARTED`
  (Active), `ENDED` (Completed), `REJECTED`.
- **Share** - unified authorization model. Every principal's access to an Exchange is a `Share`
  row (role, constraints, status). Roles: `OWNER`, `EDITOR`, `VIEWER`, `PARTICIPANT`,
  `REVIEWER`, `COMMENTER`, `SIGNER`.
- **WorkflowDefinition** - a reusable workflow template stored as a JSON DSL (`stepsJson`).
  Scoped to `APP` (platform-wide) or `ORG` (organization-specific).
- **WorkflowInstance** - one execution of a definition against a subject (e.g. an Exchange).
- **WorkflowStepInstance** - one step within an instance. Step types: `APPROVAL`,
  `NOTIFICATION`, `CONDITION`, `ACTION`.
- **DomainEvent** - published by services after state changes, routed by `EventRouter` to
  `NotificationRuleEngine` and business handlers (e.g. `ExchangeApprovalEventHandler`).
- **PrincipalGroup** - an org-owned group of users. Used in Share grants and workflow assignee
  resolution.

---

## Source Layout (abbreviated)

```
src/main/kotlin/com/docuhyphen/app/api/
  model/entity/          JPA entities
  model/dto/             Response DTOs
  resource/              JAX-RS REST resources (endpoints)
  service/
    exchange/            Exchange lifecycle services
    workflow/            Workflow engine (DefaultWorkflowEngineService, WorkflowSpec DSL)
    notification/        DomainEvent routing, rule engine, delivery dispatcher
    auth/                Authentication, authorization, authz helpers
    organization/        Org policy services
    communication/       Email, in-app notifications
  repository/<domain>/   JPA repositories grouped by owning domain
  interceptor/           Auth token context

web-app/src/
  app/
    models/models.tsx    All TypeScript DTO interfaces and enums
    settings/            Settings drawer (tabs: Profile, Org, Workflows, Templates, etc.)
    exchanges/           Exchange list and detail views
    components/          Shared UI components
  services/              Axios API service modules
  context/               React context providers (AuthContext, etc.)
```

---

The help docs live in `web-app/src/app/components/help-docs/sections/`, one folder per section.
Each article is a typed data file (`HelpArticleDefinition` in
`web-app/src/app/components/help-docs/model/helpDocModels.ts`). The help panel renders it and
generates element ids, search, badges, related links, and previous and next links.

### Help article format

- One article per file: `sections/<section-folder>/<name>Article.ts`, exporting one
  `HelpArticleDefinition`. Each section folder has a `<name>Section.ts` that lists its articles in
  reading order, and `sections/helpDocSections.ts` lists the sections in reading order.
- Fields: `id` (stable kebab-case, used in links and copied URLs), `title`, `summary` (one
  sentence, shown in search results), `keywords` (words people search for that the text may not
  use), `audiences` (`everyone`, `respondent`, `organization-admin`, `app-admin`), `plans` (only
  when the feature is not on every plan), `group` (a subheading inside a long section), `related`
  (two to four article ids), and `blocks`.
- Blocks: `paragraph`, `heading`, `steps` (numbered), `list`, `table`, and `note`.
- Inline markup inside block text: `**UI label**`, `` `token` ``, and `[link text](article-id)`.
  Nothing else: no HTML and no JSX.
- The first article of each section is its overview and links to every other article in it.
- Articles for the `respondent` audience link only to other `respondent` articles, because
  people who open a link without an account can read only those.
- A screen opens its article from F1 and **Help** by calling `useHelpTopic("article-id")`.
  Settings tabs map their articles in `web-app/src/app/settings/settingsTabHelpTopics.ts`.

### Writing help

- Write for the person using the screen. Open with one or two sentences on what the feature is
  and why to use it, then say where to find it, then give numbered steps, then reference tables.
- One topic per article, ideally under 400 words. Split by topic, never to fit a size limit.
- Put every UI label in bold, exactly as the app shows it, and search `web-app/src` to confirm it.
  Write navigation as **Settings** > **Content** > **Blueprints**.
- Use "select" for click or tap, "enter" for typing, and "turn on" or "turn off" for switches.
- Sentence case for titles and headings. Capitalize only Exchange, Information Request,
  Document Library, Trusted Organization, Platform Administration, DocuHyphen, plan names, role
  names, status names, and UI labels. Write blueprint, template, workflow, field, schema,
  variable, sequence, and communication in lowercase.
- US spelling (organize, customize, color, behavior), except "cancelled", which matches the app.
- Say "organization", never "org". Exchange statuses are Pending, Active, Ended, Rejected, and
  Rescinded. An Exchange's owner is the person who started it.
- Never include implementation details: HTTP methods, headers, endpoints, actions that only the
  API offers, internal flags, enum codes, database terms, scheduler intervals, retry or
  race-condition behavior, security-engineering guarantees, or layout details such as widths.
- Never document a feature that has no screen yet.
- Plan availability belongs in `plans-and-allowances` and role boundaries in
  `role-permission-matrix`. Link to them instead of repeating them in every article.
- Update the existing article when behavior changes. Do not append a paragraph per change.

### Required steps after any feature change

1. Search for existing coverage of the changed feature area:
   `grep -ri "your-feature-keyword" web-app/src/app/components/help-docs/sections/`
2. Read every matched article in full and correct anything the change made inaccurate:
   navigation paths, UI labels, permissions, steps, listed values, and status names.
3. If the change adds a screen or Settings tab, add or extend an article and map the screen to
   it with `useHelpTopic`.
4. Size limits (enforced by `helpDocs.test.tsx`):
   - Article files: under 150 lines.
   - Section files: under 300 lines.
   - `helpDocsRegistry.ts`: under 60 lines.
5. Run `npm test -- help-docs` and `npm run build` inside `web-app/`.

### What counts as a feature change requiring a docs update

- New user-visible feature, screen, dialog, or Settings tab added.
- Existing feature renamed (field names, UI labels, menu paths).
- Permission model changed (who can do what).
- Workflow or lifecycle behaviour changed.
- A settings tab added, removed, or relabelled.

### What does NOT require a docs update

- Pure refactoring with no user-visible change.
- Bug fix that restores the documented behaviour (no behaviour change).
- Infrastructure changes (CI, Flyway migrations, CloudFormation) with no UI impact.

---
