# Temporary refactoring handoff

This file is the whole brief for the next LLM session working on behavior-preserving backend refactoring slices.
Delete it when the work is finished. It is not part of the product. It is tracked by Git: never commit it yourself.

To start a session, give it this message:

    Read REFACTORING-HANDOFF.md in the repository root and follow section 0, "Start here".

---

## 0. Start here

You are running one behavior-preserving backend refactoring slice on DocuHyphen (Kotlin, Quarkus) in
`D:\Projects\docu-hyphen`. Everything you need is in this file and in `AGENTS.md`, which takes precedence over
everything here.

### What to read

This file is long. Do not read it end to end.

1. This section.
2. Section 1, the slice prompt (Phases 1 to 6 and all limits). Follow it exactly.
3. Section 4, the next target.
4. Section 5, practical gotchas.
5. Sections 2 (history) and 3 (findings): search them for the classes and files you are about to touch, and read
   only the matching parts.

### Current state (after slice 19, 2026-12-28)

- `HEAD` is `a6b5b1761b25094c554c499c7f547071a5fa3307`, branch `main`.
- Slices 1 to 17 are committed. Slices 18 and 19, the retirement of password account linking, automatic linking
  through an organization's own identity provider (both at the end of section 3) and this file are uncommitted.
  Those two changes also edit files of both slices and delete `OAuthLinkConfirmationService.kt` and
  `OAuthLinkConfirmationServiceEligibilityTest.kt`.
- An ownership check on organization identity provider secret references and a change to organization identity
  provider secret rotation are also uncommitted (organization identity provider services, `ConfigurationService.kt`,
  `AwsSecretsManagerService.kt`, environment files and tests). The table below covers slices 18 and 19 only, so treat
  every other uncommitted file as belonging to another change.
- Java 25 and Docker are required. Check Docker with `docker info`, not `docker --version`.
- On 2026-12-28 the full suites passed on this uncommitted tree: backend `.\mvnw.cmd package` with 6,268 tests in 869
  classes (1 h 2 min, run from a copy of the tree), web app with 2,097 tests and `npm run build`, website with 65
  passed and 9 skipped.

Uncommitted files at the end of slice 19 (compare with `git status`, the user may have committed since):

| Owner | Files |
|---|---|
| Slice 18 | `IdentityProviderLinkService.kt`, `UserIdentityProviderService.kt`, `OAuthUserLinkingService.kt`, `OAuthUserLinkingServiceTest.kt`, `IdentityProviderLinkServiceTest.kt`, `IdentityProviderLinkInitiationHttpTest.kt` (new), `UserIdentityProviderServiceLinkInitiationTest.kt` (new) |
| Slice 19 | `AppUser.kt`, `SignInEligibility.kt` (new), `SignInService.kt`, `OAuthUserLinkingService.kt`, `OAuthCallbackService.kt`, `OAuthLinkConfirmationService.kt`, `SignInServiceTest.kt`, `OAuthUserLinkingServiceTest.kt`, `SignInEligibilityHttpTest.kt` (new), `OAuthCallbackServiceLinkEligibilityTest.kt` (new), `OAuthLinkConfirmationServiceEligibilityTest.kt` (new) |
| Neither (leave alone) | `website/PLAN.md` |

### Session rules

- Run one slice per session.
- Target: the first item in section 4 that is not marked as needing user approval. Verify the friction yourself;
  if it no longer exists or is not justified, end NO CHANGE for that item and say why.
- Files listed under "Changes" in section 2 may be uncommitted from earlier slices. Read and edit them only if they
  are in your declared write set. Any other uncommitted file stays untouched, and you must not pick a slice that
  needs one.
- Keep your working plan in the session. This file is the only one outside your write set that you may edit.
- Never commit, push, stash, reset, restore, or check out files without the user's explicit permission.
- Do not start behavior changes that section 4 lists as needing approval. Ask the user only if no other item
  remains.
- Finish with the Phase 6 handoff (READY, NO CHANGE, or BLOCKED) and confirm this file was updated.

### Before you finish: update this file

- Append your slice to section 2: revision, outcome, behavior traced, friction, files changed, tests added, exact
  commands and results, what was not verified.
- Add new findings to section 3.
- Rewrite section 4 so the finished item is gone and the next recommended slice, with evidence, is first.
- Add new practical gotchas to section 5.
- Update "Current state" in this section.
- Keep section 1 as it is unless something in it has stopped being true.

---

## 1. Slice prompt

Adapted from the user's original prompt so that nothing in it conflicts with section 0 or with the code as it is now.

```
# DocuHyphen: one backend refactoring slice

## Input

Target behavior: the first item in section 4 that is not marked as needing user approval, unless the user names
another.

## The problem

DocuHyphen has become hard for people and LLMs to navigate and change safely. Contributors and AI sessions have left inconsistent conventions. Related behavior can be scattered across files while unrelated behavior shares one. Some code is compressed enough to hide its purpose, and some custom utilities may duplicate the standard library or an existing dependency. Treat these as reported symptoms to verify, not reasons to rewrite code.

The cost is that a small change can require reading a lot of unrelated code to find the authoritative implementation, the rules that must hold, and the right tests. That wastes context and makes it easy to miss an invariant or rebuild something that already exists. The goal is less effort and less uncertainty per change, not fewer lines or files.

## Direction

This is context for judgment, not scope for this session.

DocuHyphen is moving toward a modular monolith. A maintainer should be able to start from one user action and find its entry point, business rules, direct dependencies, and tests without reading unrelated features. Modules depend on each other through explicit contracts, and shared code holds only what is genuinely shared. It remains one deployment: the backend and frontend ship together from the same revision, so an HTTP contract change breaks the release. Do not build a plugin framework, runtime loading, or separate deployments.

Terms:

- **Module**: a top-level domain package, the segment after `resource.`, `service.`, or `repository.` (for example `exchange`, `workflow`, `informationrequest`, `variable`).
- **Sub-feature**: a package one level below a module (for example `informationrequest.review`).
- **Contract**: a public method on a module's `@ApplicationScoped` service. Other modules call a module's services, never its repositories.
- **Shared**: used by two or more modules with the same meaning.

Sub-features within a module may share repositories. That is friction only when the importing code duplicates or bypasses a rule that the owning sub-feature enforces.

**AGENTS.md takes precedence over this direction.** Data classes stay under `model/`, `toDto` methods live in dedicated mapper classes, and code stays in the `resource/[module]`, `service/[module]`, and `repository/[module]` layout. If the right fix would depart from AGENTS.md, such as moving models next to their feature, do not make it. Write it up as a proposal in the handoff.

## Limits

- Work in this checkout and this session, on the backend only. Do not modify `web-app/`, run its build, or start another session. Read a frontend call site only to confirm how an existing endpoint is used.
- Preserve the external contract: routes, HTTP methods, headers, status codes, error bodies, serialized fields and defaults, null versus omitted values, authorization and tenant boundaries, transactions, idempotency, audit records, domain events, and the order of side effects. Internal Kotlin signatures may change if every caller is updated within the write set.
- Do not change configuration, the database schema or migrations, `pom.xml`, infrastructure, or the release process. Do not add dependencies or services.
- Do not commit, push, or deploy. Do not stash, reset, restore, or check out files. Leave existing uncommitted changes alone. Files from earlier slices (section 2) may be edited only when they are in your declared write set; do not pick a slice that needs any other uncommitted file.
- Keep plans in the session. `REFACTORING-HANDOFF.md` is the only file outside your write set that you may edit; create no other notes files.

## Phase 1: Snapshot

Read AGENTS.md if it is not already in your context. From the repository root in PowerShell, run and record:

    git rev-parse HEAD
    git status --porcelain=v1 --untracked-files=all
    java --version

Use `java --version` rather than `java -version` so JDK 25 writes to stdout instead of triggering PowerShell stderr errors under strict error preferences. If `java --version` does not report 25, end BLOCKED rather than building with another JDK.

## Phase 2: Choose the slice

Trace one real behavior from its entry point (usually a `...ResourceOperations` method) through the resource, the service that makes the business decision, and that service's direct dependencies. Follow persistence, authorization, interceptors, events, and side effects only where they affect the behavior. Use symbol searches and targeted reads. Do not inventory the backend or read generated output.

Start from the section 4 target. A behavior is well owned when its entry point, business rules, direct dependencies, and tests can be found without reading unrelated features. If the target is well owned, examine at most one adjacent bounded behavior that has existing tests, chosen deterministically from a direct consumer or neighbor encountered during the first trace rather than picked at random. Examine at most two behaviors total. If neither justifies a safe change, end NO CHANGE.

Friction worth fixing, shown with paths and symbols:

- A business decision in a resource or other adapter instead of the owning service.
- A service that uses another module's repository (`RepositoryOwnershipContractTest` already blocks direct cross-domain imports, so verify rather than assuming they exist).
- A sub-feature that duplicates or bypasses a rule another sub-feature enforces.
- One class or file with several unrelated responsibilities, or `toDto` and formatting logic mixed into a DTO data-class file instead of a dedicated mapper class as AGENTS.md requires.
- Two implementations of the same behavior with equivalent inputs and outputs.
- Dense code that hides a business rule. Name the rule.
- Tests for a behavior that sit in another feature's test package (a test package with no production counterpart and no grouping purpose), where a maintainer would not look.

Not friction on its own:

- File length, directory names, or style.
- Repetition that AGENTS.md requires, such as each resource method's own `return try {} catch {}` with a unique error message.
- An inconsistency in the external contract. Record it; changing it is a behavior change.
- Homegrown code that a library could replace. Record the location, the alternative, and the edge cases that would have to match. Do not adopt the library now.

## Phase 3: Plan and protect, before editing production code

Write these down in the session before creating or editing any file:

1. The behavior traced and the friction, with paths and symbols.
2. The smallest change that removes the friction, and why it makes ownership or the dependency path clearer instead of spreading the same complexity over more files.
3. The exact write set, declared up front (including any new characterization or dependency test files):
   - Existing files of the behavior, plus new files inside the owning module (or under `model/` when AGENTS.md requires a dedicated model or `toDto` mapper class).
   - Existing test classes that reference what you change, plus new or relocated test classes in the mirrored test package (allowed even when relocating misplaced tests with no production code change).
   - At most one new narrow method (with its test) on another module's or sub-feature's service when it replaces a call that crosses that boundary.
   - Nothing else.
4. An invariant table: one row for each part of the external contract the change could affect, naming the test that protects it. A row without a test is a gap: add a characterization test, shrink the change so the row no longer applies, or end BLOCKED.
5. A mechanical proof of improvement, with its output on the original code. For example, a search that finds the import, call, misplaced test, or duplicate you will remove, or a dependency-direction test that fails now and should pass after the change.

Select tests by usage, not by name. Search `src\test\kotlin` for every method you will change or move and every class you will move or rename, and include each test class that references them. Tests can sit in unexpected packages. Include `RepositoryOwnershipContractTest` when changing service or adapter dependencies rather than writing a duplicate repository-import test. Include `ResourceRouteNamingContractTest` when touching a resource class or its operations interface. Include `ResourceRouteResolutionHttpTest` only when changing an operations interface, JAX-RS annotations, or a CDI bean boundary.

Know what each test exercises. A unit test that constructs a service directly with mocks skips interceptors such as `@EnforceAdminAction` and `@Transactional`, dependency injection, and the HTTP layer. `ResourceRouteResolutionHttpTest` only verifies that routes listed in its tables resolve and refuse an unauthenticated caller with `401`; do not credit it in the invariant table for authenticated status codes, response serialization, or `@EnforceAdminAction`. If the change moves code across a bean boundary, changes injection, or touches an intercepted method, at least one row needs a `@QuarkusTest` that exercises that path. Those tests use an existing Testcontainers resource, for example `@QuarkusTestResource(DocumentVersionStoragePostgreSQLResource::class)`, and need Docker. Never point tests at `localhost:5432` or any shared database. If a row needs Docker and it is unavailable, choose a slice that does not, or end BLOCKED.

After recording the plan and full write set, write any characterization tests with neutral synthetic data in the test package that mirrors the code under test, and confirm they pass on the original production code. Do not add tests that only pin where a class lives. A dependency-direction test is allowed when it locks in a removed dependency not already covered by `RepositoryOwnershipContractTest`: run it alone to show it fails now, and leave it out of the baseline. You may use `.\mvnw.cmd "-Dtest=..." test` for fast characterization or red-green checks.

Run the baseline selection once with `package` before editing production code, so the Quarkus build also validates dependency injection:

    .\mvnw.cmd "-Dtest=FirstTest,SecondTest" package

For example, a Sequence slice can start from `VariableResourceOperationsContractTest,SequenceTenantBoundaryTest,SequenceAuthorizationTest`. It covers authorization rules and annotation placement only, not HTTP responses or interceptors.

If the baseline fails before any production edit, record the failures and leave unrelated ones alone. If a failing test covers the behavior under change, end BLOCKED.

If the plan fits these limits, proceed without asking for approval.

## Phase 4: Make one behavior-preserving change

Follow AGENTS.md and stay inside the declared write set. If you need any other file, or the change grows past about 8 production files or 300 changed production lines, stop and end BLOCKED with a plan to split it.

Do not add an interface, facade, or generic helper unless it replaces a real dependency or duplicate. Do not mix in formatting, unrelated renames, package moves, or library adoption. When you move or rename a class, update tests that reference it by string or reflection (`Class.forName`, `packageName`). Otherwise they can keep passing while checking nothing.

## Phase 5: Verify

1. Rerun the baseline selection with `package`, adding every test you created.
2. Rerun the proof of improvement and show the before and after output.
3. Review the whole change: `git status --porcelain=v1 --untracked-files=all`, `git diff`, and each new file in full. Run `git diff --check -- src`. It ignores untracked files, so check new files by reading them.
4. Compare `git status` with the Phase 1 snapshot. Only files declared in the Phase 3 write set may differ.
5. Check changed code, tests, and names for industry-specific terms or rules.

Do not weaken, skip, or delete tests to get a pass. Never validate against production. If a check cannot run, report it as not verified, never as passed.

## Phase 6: Handoff

Start with one outcome:

- **READY**: the change is made, every invariant row has a passing test, and all checks pass.
- **NO CHANGE**: no candidate justified a change. Say what you traced and why it is already well owned.
- **BLOCKED**: a justified change cannot be finished within these limits, for example because it needs a behavior change, a wider write set, a departure from AGENTS.md, or a check that cannot run. Include the plan you would have followed.

Then report:

- The starting revision, the behavior traced, and the friction found.
- What changed and which files now own the behavior.
- What still depends on it, and confirmation that the HTTP contract is unchanged, so there is no frontend impact.
- The invariant table with results.
- The exact commands and results, including the proof of improvement.
- What was not verified, such as the frontend build and the full test suite.
- The result of the industry-neutral check.
- Records: contract inconsistencies, library-replacement candidates, and any AGENTS.md change the direction would need.
- One next slice, with evidence. Do not start it.
```


---

## 2. What was done (slice 1, outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, clean tree. OpenJDK 25.0.5, Docker 26.0.0.
Slices 1 to 17 have since been committed; section 0 has the current state.

### Behavior traced

`POST /sequences`: `SequenceDefinitionResourceOperations.createSequence` to `SequenceDefinitionResource.createSequence`
(thin: `requireUser`, `requireNotBlank(name)`, builds `AdminApprovalContext(requestId)`) to
`SequenceDefinitionService.createSequence` (`@EnforceAdminAction("ORG_SEQUENCE_CREATE")`, `@Transactional`; org admin
check via `UserRoleService.isOrgAdminIn`, `VariableSubscriptionGuard.requireOrganizationManagement`, key regex
`^[A-Z0-9_]{1,64}$` after trim and uppercase, duplicate key check, `resetPeriod` parse, save, map to DTO).
Adjacent behavior examined: `TemplateVariableInterpolator` (sequence allocation and template token rendering).

### Friction fixed

`model/dto/VariableDtos.kt` mixed DTO data classes with `fun SequenceDefinition.toDto()` and the rendering rule
`formatSequenceValue` (zero-pad when `padWidth > 0`, never truncate, then prefix + value + suffix). AGENTS.md requires
`toDto` in a dedicated mapper class. `TemplateVariableInterpolator` imported that business rule from the DTO file.

### Changes

Production:
- A `src/main/kotlin/com/docuhyphen/app/api/model/SequenceDefinitionDtoMapper.kt` (`object`, `toDto(sequence)`)
- A `src/main/kotlin/com/docuhyphen/app/api/service/variable/SequenceValueFormatter.kt` (`object`, `format(value, padWidth, prefix, suffix)`)
- M `model/dto/VariableDtos.kt` (removed the two functions and the `SequenceDefinition` import)
- M `service/variable/SequenceDefinitionService.kt` (list, get, create, update, reset use the mapper)
- M `service/variable/AvailableVariablesService.kt` (sequences use the mapper)
- M `service/variable/TemplateVariableInterpolator.kt` (uses `SequenceValueFormatter.format`)

New characterization tests (all passed on the original code before the production edit):
- `src/test/kotlin/com/docuhyphen/app/api/resource/variable/SequenceDefinitionCreateHttpTest.kt` (`@QuarkusTest`,
  Testcontainers via `DocumentVersionStoragePostgreSQLResource`; POST and GET `/sequences`, exact JSON keys, nulls,
  normalization, previewValue, persisted row, no sequence-type audit row)
- `src/test/kotlin/com/docuhyphen/app/api/service/variable/SequencePreviewValueTest.kt` (get, update, reset, list,
  AvailableVariables DTO output)
- `src/test/kotlin/com/docuhyphen/app/api/service/variable/TemplateVariableInterpolatorSequenceTest.kt` (allocation
  and `{{SEQ:...}}` rendering with a mocked `EntityManager`)

### Verification

Baseline and post-change command (both: `Tests run: 102, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`):

```
.\mvnw.cmd "-Dtest=VariableResourceOperationsContractTest,SequenceTenantBoundaryTest,ResourceAuthorizationTest,RepositoryOwnershipContractTest,CommunicationTenantBoundaryTest,InformationRequestNoticeRendererTest,ExchangeInitiationFieldsTest,ExchangeAcceptancePermutationTest,ExchangeInitiationBlueprintStartTest,ExchangeInitiationNotificationTest,TemplateVariableInterpolatorSequenceTest,SequencePreviewValueTest,SequenceDefinitionCreateHttpTest" package
```

Not verified: full backend test suite, frontend build (out of scope).
HTTP contract unchanged, so no frontend impact.

### Slice 2 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 files uncommitted (same
`git status` set before and after this slice). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced: sequence allocation in `service/variable/TemplateVariableInterpolator.kt`.
`allocateSequence(organizationId, key)` (`@Transactional(MANDATORY)`, called by
`InformationRequestNoticeRenderer`) and the private `resolveSequenceToken` used by `interpolateWithSequences`
(`@Transactional`, called by `ExchangeInitiationTextResolver`, `CommunicationService`, `CommunicationResolver`).

Friction: the native `UPDATE sequence_definition SET current_value = current_value + 1 WHERE organization_id =
:orgId AND key = :key AND is_active = TRUE AND is_deleted = FALSE RETURNING current_value, pad_width, prefix,
suffix` query and its row-to-`SequenceValueFormatter.format` mapping existed twice, so the allocation rule
(active, not deleted, org-scoped, atomic increment) had to be changed in two places.

Change: one `private fun incrementSequence(organizationId, key): SequenceAllocation?` owns the query and the
mapping. `allocateSequence` delegates to it (annotation unchanged). `resolveSequenceToken` calls it inside the
existing `try`, keeping the no-organization short circuit, the warn log on no row, the error log on exception,
and the `unresolved` + `{{token}}` fallback. The helper is private, so no interceptor is involved.

Files changed:
- M `src/main/kotlin/com/docuhyphen/app/api/service/variable/TemplateVariableInterpolator.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/service/variable/TemplateVariableInterpolatorSequenceTest.kt`

Tests added (all passed on the original code before the production edit, 9/9): allocation is null when no row
matches; `{{SEQ:...}}` with no row stays in place and is unresolved; no organization leaves the token in place
and issues no query (`verifyNoInteractions(entityManager)`); a `PersistenceException` from the query leaves
both tokens in place and unresolved; the query receives the organization id and the trimmed key for
`{{ SEQ: SYNTHETIC_COUNTER }}`.

Invariant table: rendered format (existing 4 cases), null on no row, unresolved fallback on no row, on no
organization and on exception, query parameters (new 5 cases), transaction annotations unchanged (diff review),
callers compile and DI valid (`package` with Quarkus build). All passed.

Commands and results:
- `.\mvnw.cmd "-Dtest=TemplateVariableInterpolatorSequenceTest" test` on original code: `Tests run: 9, Failures: 0`.
- Baseline before edit and rerun after edit, same command as slice 1 (13 classes, `package`): both
  `Tests run: 107, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Proof: `(Select-String -Path src\main\kotlin\com\docuhyphen\app\api\service\variable\TemplateVariableInterpolator.kt -Pattern 'UPDATE sequence_definition').Count`
  before `2`, after `1`.
- `git diff --check -- src`: exit 0, no output.

Not verified: the native query against a real database for the token path (mocked `EntityManager` only; the
SQL text is unchanged apart from indentation inside the string), full backend suite, frontend build.
HTTP contract unchanged, so no frontend impact. Industry-neutral check: only synthetic names
(`SYNTHETIC_COUNTER`, `OTHER`, `process.test`).

### Slice 3 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 and 2 files uncommitted (same set
as listed above). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced: `/variables` create, update, list and available.
`VariableDefinitionResourceOperations` (`GET /variables/available`, `GET /variables?scope=`, `POST /variables`,
`PATCH /variables/{id}`, `DELETE /variables/{id}`) to `VariableDefinitionResource` (thin: `requireUser`,
`requireNotBlank(key)`, `uuid(id)`, `AdminApprovalContext(requestId)`) to `VariableDefinitionService`
(`@Transactional` create and update: scope parse, key `trim().uppercase()` + `^[A-Z0-9_]{1,64}$`, org admin check
via `UserRoleService.isOrgAdminIn` for ORG create, duplicate check, `AdminActionGuardService.enforce`
(`ORG_VARIABLE_*` / `PERSONAL_VARIABLE_*`, step-up), `VariableSubscriptionGuard`, save, map to DTO) and
`AvailableVariablesService.getAvailableVariables` (active-only org and personal variables plus sequences).

Friction: `fun VariableDefinition.toDto()` was the last mapping function in the DTO data-class file
`model/dto/VariableDtos.kt` (line 69). AGENTS.md requires `toDto` in a dedicated mapper class. It was reached
through `import com.docuhyphen.app.api.model.dto.toDto` (`VariableDefinitionService`) and the `model.dto.*`
wildcard (`AvailableVariablesService`).

Change: new `object VariableDefinitionDtoMapper { fun toDto(variable) }` in `model/`, mirroring
`SequenceDefinitionDtoMapper`. Callers use `VariableDefinitionDtoMapper::toDto` or
`VariableDefinitionDtoMapper.toDto(...)`. Field mapping is identical (`scope.name`, all other fields copied).

Files changed:
- A `src/main/kotlin/com/docuhyphen/app/api/model/VariableDefinitionDtoMapper.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/model/dto/VariableDtos.kt` (removed the extension and the
  `VariableDefinition` import; the file now holds only `@Serializable` data classes)
- M `src/main/kotlin/com/docuhyphen/app/api/service/variable/VariableDefinitionService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/variable/AvailableVariablesService.kt`
- A `src/test/kotlin/com/docuhyphen/app/api/resource/variable/VariableDefinitionHttpTest.kt`

Test added (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`; 2/2 passed on the
original code before the production edit):
- ORG: `POST /variables` (201, exact 8 JSON keys, key normalized, `scope` `ORG`, organizationId, creator,
  isActive, numeric `createdAt`; omitted `defaultValue` serialized as `null`), `PATCH` (200, `isActive:false`,
  blank `defaultValue` becomes `null`, `createdAt` unchanged), `GET /variables?scope=ORG` (both, with keys).
- PERSONAL rows inserted by SQL, then `GET /variables` (default scope PERSONAL, includes inactive,
  `organizationId` null) and `GET /variables/available` (org and personal lists hide inactive, exact keys).

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| JSON keys, values, nulls of `VariableDefinitionDto` on POST, PATCH, GET list, GET available | `VariableDefinitionHttpTest` |
| Status codes 201 and 200 | `VariableDefinitionHttpTest` |
| Transactions, interceptors, DI, step-up path through the real beans | `VariableDefinitionHttpTest` + `package` Quarkus build |
| Available variables hide inactive definitions | `VariableDefinitionHttpTest` |
| Authorization and tenant boundaries | `ResourceAuthorizationTest`, `VariableTenantBoundaryTest` |
| Sequence DTOs in available variables | `SequencePreviewValueTest` |
| Operations annotations, repository ownership | `VariableResourceOperationsContractTest`, `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=VariableDefinitionHttpTest" test` on original code: `Tests run: 2, Failures: 0`.
- Baseline before edit and rerun after edit (both `Tests run: 46, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`):
  `.\mvnw.cmd "-Dtest=VariableResourceOperationsContractTest,VariableTenantBoundaryTest,ResourceAuthorizationTest,RepositoryOwnershipContractTest,SequencePreviewValueTest,VariableDefinitionHttpTest" package`
- Proof: `(Select-String -Path src\main\kotlin\com\docuhyphen\app\api\model\dto\*.kt -Pattern '^fun .*\.toDto\(').Count`
  before `1`, after `0`; count of `import com.docuhyphen.app.api.model.dto.toDto` in `src\main\kotlin` before `1`,
  after `0`.
- `git diff --check -- src`: exit 0, no output. `git status` differs from the snapshot only by the three
  write-set files above (plus this handoff file).

Not verified: `DELETE /variables/{id}` over HTTP (it does not map a DTO), PERSONAL create and update over HTTP
(rows were inserted by SQL to avoid depending on user-level plan setup), full backend suite, frontend build.
HTTP contract unchanged, so no frontend impact. Industry-neutral check: only synthetic names (`SYNTHETIC_VALUE`,
`PLAIN_VALUE`, `SHARED_VALUE`, `HIDDEN_VALUE`, `OWN_VALUE`, `OWN_INACTIVE`, `process.test`).

### Slice 4 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 3 files uncommitted (same set as
listed above). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced: key validation on `POST /variables` and `POST /sequences`.
`VariableDefinitionResource.createVariable` (`requireNotBlank(key)`) to `VariableDefinitionService.createVariable`
(scope parse, then key rule, then org admin check, duplicate check, admin guard, plan guard) and
`SequenceDefinitionResource.createSequence` (`requireNotBlank(name)` only, so a blank key reaches the service) to
`SequenceDefinitionService.createSequence` (`@EnforceAdminAction`, org admin, plan guard, then key rule, duplicate
check). Both keys become `{{KEY}}` / `{{SEQ:KEY}}` token identifiers matched by exact string in
`TemplateVariableInterpolator`, and both columns are `VARCHAR(64)` (`V9__variables_sequences.sql`). The frontend has
no copy of the rule (search `A-Z0-9_` in `web-app\src`), so the backend is its only authority.

Friction: one token-key rule (Kotlin `trim()` then `uppercase()`, then `^[A-Z0-9_]{1,64}$`) was implemented twice:
`private val KEY_REGEX` in both service companions plus the normalize-and-match lines in both create methods.

Change: new `object TemplateTokenKey { fun normalize(raw: String): String? }` in `service/variable` owns the
normalization and format; it returns the normalized key or null. Each service calls it at the same point as before
and keeps its own exception message (`Variable key must be ...` / `Sequence key must be ...`). Check order relative
to authorization is unchanged in both services.

Files changed:
- A `src/main/kotlin/com/docuhyphen/app/api/service/variable/TemplateTokenKey.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/variable/VariableDefinitionService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/variable/SequenceDefinitionService.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/resource/variable/VariableDefinitionHttpTest.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/resource/variable/SequenceDefinitionCreateHttpTest.kt`

Tests added (one `@Test` in each HTTP class; both passed on the original code before the production edit, 5/5 for
the two classes): invalid character (`-`), inner space (variables), blank key (sequences), 65 characters all give
`400` with the exact `errorMessage`; a 64-character lowercase key padded with spaces gives `201` and the uppercased
key; `"\t\u2003stra\u00dfe_1\u2003"` gives `201` and `STRASSE_1` (pins Kotlin `trim()` Unicode whitespace and
`uppercase()` full case mapping); only the two valid rows are persisted.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| `400` status and exact `errorMessage` for invalid keys, both resources | new HTTP cases |
| 64-character boundary accepted, 65 refused | new HTTP cases |
| Normalization semantics (Unicode trim, full uppercase mapping) | new HTTP cases |
| Blank sequence key reaches the service and gets the sequence message | `SequenceDefinitionCreateHttpTest` |
| No row persisted for invalid keys | new HTTP cases |
| Authorization before or after the key check, tenant boundaries | unchanged call position; `VariableTenantBoundaryTest`, `SequenceTenantBoundaryTest`, `ResourceAuthorizationTest` |
| Interceptors, transactions, DI | both `@QuarkusTest` classes + `package` Quarkus build |
| Success DTO fields | existing cases in both HTTP classes, `SequencePreviewValueTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=VariableDefinitionHttpTest,SequenceDefinitionCreateHttpTest" test` on original code:
  `Tests run: 5, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS` (3:16 min).
- Baseline before edit and rerun after edit (both `Tests run: 59, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`, 2:16 min each):
  `.\mvnw.cmd "-Dtest=VariableResourceOperationsContractTest,VariableTenantBoundaryTest,SequenceTenantBoundaryTest,ResourceAuthorizationTest,RepositoryOwnershipContractTest,SequencePreviewValueTest,VariableDefinitionHttpTest,SequenceDefinitionCreateHttpTest" package`
- Proof (`$f = Get-ChildItem -Recurse src\main\kotlin -Filter *.kt`):
  `($f | Select-String -SimpleMatch 'Regex("^[A-Z0-9_]{1,64}$")').Count` before `2`, after `1`;
  `($f | Select-String -SimpleMatch 'KEY_REGEX').Count` before `4`, after `0`.
- `git diff --check -- src`: exit 0, no output. `git status` differs from the snapshot only by the new
  `TemplateTokenKey.kt`; the other changed files were already in the uncommitted set and are in the write set.

Not verified: PERSONAL variable create over HTTP (the key rule runs before the scope branch, so it is the same
call for both scopes), full backend suite, frontend build. HTTP contract unchanged, so no frontend impact.
Industry-neutral
check: `TemplateTokenKey`, `process-value`, `PROCESS VALUE`, `process-counter`, `STRASSE_1`, `K` repeated; no
industry terms.

### Slice 5 (outcome NO CHANGE)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 4 files uncommitted (same 13 entries
as listed above, plus this file). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed. No source or test file was
created or edited; `git status` is identical to the snapshot.

Behavior 1 traced (the recommended item from section 4): notice rendering with sequence tokens.
`InformationRequestNoticeDispatcher.claimAndRender` (`@Transactional(REQUIRES_NEW)`, line 71, the only caller of
`render`) to `InformationRequestNoticeRenderer.render`: when the request has an owner organization,
`sequenceKeysOf` (own `SEQUENCE_TOKEN` `\{\{\s*SEQ:([^}]+)}}`, trim, drop blank, `distinct`, subject before body)
then `TemplateVariableInterpolator.allocateSequence` per key (`MANDATORY`, so the check only runs when a key exists),
then `withSequences` (same regex, substitutes allocated values, leaves the rest) on subject and body, then
`interpolate` (which leaves `SEQ:` tokens in place without reporting them).

Friction confirmed but not fixable without a behavior change: the two grammars are not equivalent. Run-verified with
`java.util.regex` (the engine behind Kotlin `Regex`) in jshell:

| Template | Renderer keys | Interpolator keys |
|---|---|---|
| `{{SEQ:A}}`, `{{ SEQ: A }}`, `{{\nSEQ:A}}` | `A` | `A` |
| `{{SEQ:}}`, `{{SEQ: }}` | none | `''` (no row, stays unresolved) |
| `{{{SEQ:A}}` | `A` | none |
| `{{X {{SEQ:A}}` | `A` | none |
| `{{\u2003SEQ:A}}` | none | `A` |
| `{{SEQ:A:B}}` | `A:B` | `A:B` |

So either path parsing with the other's grammar changes which values are allocated and what text is rendered.
The exact-preserving alternative (move `SEQUENCE_TOKEN` into the variable module) needs two contract methods
(key extraction and substitution, over the limit of one), or one method returning texts plus allocations, which needs
a new model class and moves the `MANDATORY` check to every render with an owner organization, even when there are no
keys. Either version only relocates the second grammar into `TemplateVariableInterpolator`, next to `TOKEN_REGEX`,
without removing it. Not justified. Unifying the grammar is now listed in section 4 as needing approval.

Behavior 2 (adjacent, the renderer's first dependency): `CommunicationResolver.sourceOf(communicationId)`. It loads by
id, returns null for inactive or deleted communications, and copies six fields into `CommunicationSource`. Well
owned. The only repetition is `!isActive || isDeleted`, which also appears in `resolve` in the same class, where it
logs separate warnings. Not friction. The tenant check is not in `sourceOf`; it runs when the id is stored
(`InformationRequestClockPolicyService.requireVisibleCommunications`, line 245), see section 3.

Commands and results:
- `git rev-parse HEAD`: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`. `git status --porcelain=v1 --untracked-files=all`:
  the 13 slice 1 to 4 entries plus `?? REFACTORING-HANDOFF.md`, before and after. `java --version`: `openjdk 25.0.5.0.2
  2026-10-22 LTS`.
- Grammar comparison, piped into `jshell -q`:
  ```
  Pattern NOTICE = Pattern.compile("\\{\\{\\s*SEQ:([^}]+)}}");
  Pattern TOKEN = Pattern.compile("\\{\\{([^}]+)}}");
  String notice(String t) { var m = NOTICE.matcher(t); var out = new java.util.ArrayList<String>(); while (m.find()) { var k = m.group(1).strip(); if (!k.isBlank()) out.add(k); } return out.toString(); }
  String interp(String t) { var m = TOKEN.matcher(t); var out = new java.util.ArrayList<String>(); while (m.find()) { var tok = m.group(1).strip(); if (tok.startsWith("SEQ:")) out.add("'" + tok.substring(4).strip() + "'"); } return out.toString(); }
  ```
  Output lines: `{{SEQ:A}} notice=[A] interpolator=['A']`, `{{ SEQ: A }} notice=[A] interpolator=['A']`,
  `{{SEQ:}} notice=[] interpolator=['']`, `{{SEQ: }} notice=[] interpolator=['']`, `{{{SEQ:A}} notice=[A] interpolator=[]`,
  `{{X {{SEQ:A}} notice=[A] interpolator=[]`, `{{\u2003SEQ:A}} notice=[] interpolator=['A']`,
  `{{\nSEQ:A}} notice=[A] interpolator=['A']`, `{{SEQ:A:B}} notice=[A:B] interpolator=['A:B']`.
- No Maven run (no change to verify).

Not verified: the grammar table used Java `String.strip()` in place of Kotlin `trim()`. Both treat `\u2003` as
whitespace, and slice 4 pinned Kotlin `trim()` stripping `\u2003`, but the table was not run through the Kotlin
classes. Full backend suite and frontend build not run. HTTP contract untouched, so no frontend impact.
Industry-neutral check: no code changed; synthetic keys `A`, `B`, `X` only.

### Slice 6 (outcome READY, test-only)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 4 files uncommitted (the 13 entries
listed above, plus this file). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed. No production file was touched.

Behavior traced (the recommended item from section 4): authorization unit tests for four services held in
`src/test/kotlin/.../service/content/ResourceAuthorizationTest.kt` (25 tests): `CommunicationService.getTemplate` and
`updateTemplate` (10), `SequenceDefinitionService.listSequences`, `getSequence`, `updateSequence` (5),
`VariableDefinitionService.updateVariable` (4), `BlueprintDefinitionService.getBlueprint` and `updateBlueprint` (6).

Friction confirmed: `src/main/kotlin/.../service/content` does not exist, so a maintainer of any of the four services
would not look there. Each owning module already has a mirrored test package with a `...TenantBoundaryTest`, and the
`<Subject>AuthorizationTest` name is an existing convention (`service/exchange/ExchangeAuthorizationTest`,
`service/organization/OrgGroupAuthorizationTest`). Nothing in `src`, `pom.xml` or `.github` referenced the class or
the `service.content` package (only the earlier `-Dtest` selections in this file).

Change: split into four classes in the owning packages. Test method names, bodies and fixtures are unchanged. Each
class carries only the private fields and helpers it uses (`makeFactory`, `makeUnauthFactory` (communication only),
`makeAuthService`, `makeRoleService`, the subject builder and the service builder). No shared helper was added:
per-class private mock helpers are the repository convention (the same `Decision.Deny("test-deny", ...)` helper
appears in more than 10 test classes), and a helper for only these four would be a new inconsistency.
The wildcard `model.entity.*` import became explicit imports.

Files changed:
- D `src/test/kotlin/com/docuhyphen/app/api/service/content/ResourceAuthorizationTest.kt` (directory removed, it was
  the only file)
- A `src/test/kotlin/com/docuhyphen/app/api/service/communication/CommunicationAuthorizationTest.kt` (10)
- A `src/test/kotlin/com/docuhyphen/app/api/service/variable/SequenceAuthorizationTest.kt` (5)
- A `src/test/kotlin/com/docuhyphen/app/api/service/variable/VariableAuthorizationTest.kt` (4)
- A `src/test/kotlin/com/docuhyphen/app/api/service/blueprint/BlueprintAuthorizationTest.kt` (6)

Tests added: none new; 25 relocated.

Invariant table (all passed):

| Contract part | Protected by |
|---|---|
| Production code and HTTP contract | not touched (`git status` shows no new `src/main` entry) |
| Same 25 test methods, same names, all passing | surefire XML method names before vs after, `Compare-Object` empty |
| Every moved test and helper textually identical | Python block comparison: 25/25 tests, 0 differing blocks |
| New classes compile beside existing classes in the target packages | `package` with the four `...TenantBoundaryTest` classes |

Commands and results:
- Baseline before the change (`Tests run: 76, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`; 25 in
  `ResourceAuthorizationTest`):
  `.\mvnw.cmd "-Dtest=ResourceAuthorizationTest,CommunicationTenantBoundaryTest,SequenceTenantBoundaryTest,VariableTenantBoundaryTest,BlueprintTenantBoundaryTest" package`
- After the change (`Tests run: 76, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`; 6 + 10 + 5 + 4 in the new
  classes):
  `.\mvnw.cmd "-Dtest=CommunicationAuthorizationTest,SequenceAuthorizationTest,VariableAuthorizationTest,BlueprintAuthorizationTest,CommunicationTenantBoundaryTest,SequenceTenantBoundaryTest,VariableTenantBoundaryTest,BlueprintTenantBoundaryTest" package`
- Method names: the 25 `testcase` names from
  `target\surefire-reports\TEST-com.docuhyphen.app.api.service.content.ResourceAuthorizationTest.xml` saved before the
  change; after the change the names from the four new XML reports (all without failure, error or skipped) give an
  empty `Compare-Object`.
- Proof: `Test-Path src\test\kotlin\com\docuhyphen\app\api\service\content\ResourceAuthorizationTest.kt` before `True`,
  after `False`. `(Select-String -Path src\test\kotlin\com\docuhyphen\app\api\service\content\*.kt -Pattern 'SequenceDefinitionService|VariableDefinitionService|CommunicationService|BlueprintDefinitionService').Count`
  before `44`, after: the directory no longer exists (`Cannot find path`), so nothing matches. References to
  `ResourceAuthorizationTest|service\.content` in `src\**\*.kt` after: `0`.
- `git diff --check -- src`: exit 0, no output. `git status` differs from the snapshot only by the deleted file and
  the four new files.

Not verified: full backend suite, frontend build. HTTP contract untouched, so no frontend impact. Industry-neutral
check: string literals in the new files are `Test Comm`, `Subject`, `Body`, `New Name`, `Test Seq`, `TEST_KEY`,
`Updated`, `TEST_VAR`, `Test Blueprint`, `{}`, `test-deny`, `denied in test`; no industry terms.

### Slice 7 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 6 files uncommitted (the 18 entries
listed above, plus this file; 19 status lines). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced (the recommended item from section 4): communication rendering.
`POST /communications/{id}/preview`: `CommunicationResourceOperations.previewTemplate` to
`CommunicationResource.previewTemplate` (thin: `requireUser`, `uuid(id)`) to `CommunicationService.preview` (not
`@Transactional`: `findById`, `checkReadAccess`, user lookup, organization lookup from `activeOrgId`,
`VariableResolutionContext(user, org, Instant.now(), sampleVariables)`). Workflow notifications:
`WorkflowStepNotifier.notifyAssignees` (line 65) to `CommunicationResolver.resolve` (id parse, `findById`, inactive or
deleted gives null, overrides merged with `subjectData`).

Friction: the rendering rule "if subject or body contains `{{SEQ:`, render subject then body with
`TemplateVariableInterpolator.interpolateWithSequences`, otherwise both with `interpolate`, and return
`RenderedCommunication(subject, body)`" was implemented twice in the module (`CommunicationService.preview` lines 220-235,
`CommunicationResolver.resolve` lines 46-59). `CommunicationService` injected the variable module's interpolator only for
this copy.

Change: new public `CommunicationResolver.render(subject, body, context): RenderedCommunication` holds the rule; `resolve`
calls it with the enriched context. `CommunicationService` replaces its `interpolator: TemplateVariableInterpolator`
constructor parameter with `communicationResolver: CommunicationResolver` and `preview` calls `render`. No cycle
(the resolver depends only on `CommunicationRepository` and the interpolator). `render` has no interceptor annotations,
`preview` stays non-transactional, and `interpolateWithSequences` is still called through the injected interpolator
bean, so its `@Transactional` still applies. The `contains("{{SEQ:")` check is unchanged.
`CommunicationService` no longer imports anything from `service.variable`.

Files changed:
- M `src/main/kotlin/com/docuhyphen/app/api/service/communication/CommunicationResolver.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/communication/CommunicationService.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/service/communication/CommunicationTenantBoundaryTest.kt` (constructor argument)
- M `src/test/kotlin/com/docuhyphen/app/api/service/communication/CommunicationAuthorizationTest.kt` (constructor argument;
  slice 6 file, still untracked)
- A `src/test/kotlin/com/docuhyphen/app/api/service/communication/CommunicationRenderingTest.kt`
- A `src/test/kotlin/com/docuhyphen/app/api/resource/communication/CommunicationPreviewHttpTest.kt`

Tests added (all passed on the original code before the production edit, 5/5; the only later edit was the
`CommunicationService` constructor argument in the `CommunicationRenderingTest` helper):
- `CommunicationRenderingTest` (unit, mocked interpolator that tags its output `seq[...]` or `plain[...]`): for both
  `preview` and `resolve`, `{{SEQ:` in subject only, in body only, in neither, and `{{ SEQ:K}}` in both (plain path);
  asserts the returned `RenderedCommunication`, subject-then-body call order (`inOrder`), no other interpolator call,
  and the context passed (preview: user, organization, sample overrides, timestamp within the call; resolve: subject data
  overrides base overrides). Also: preview read access is denied before any rendering; resolve returns null with no
  rendering for null, invalid, unknown, inactive and deleted ids.
- `CommunicationPreviewHttpTest` (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`): a
  PERSONAL communication with `{{SEQ:PREVIEW_COUNTER}}` in the subject and `{{ SEQ:PREVIEW_COUNTER}}` plus
  `{{SEQ:PREVIEW_COUNTER}}` in the body gives `200`, exact keys `subject`, `body`, `metadata` (`metadata` is `{}`),
  subject `Ref P-001-X for Sample Name`, body `Body P-002-X and P-003-X`, stored `current_value` 3; a second
  communication with only `{{ SEQ:PREVIEW_COUNTER}}` gives the token unchanged and `current_value` stays 3.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Which interpolator method renders subject and body, per `{{SEQ:` placement, both callers | `CommunicationRenderingTest` |
| Subject rendered before body (sequence allocation order) | `CommunicationRenderingTest` (`inOrder`), `CommunicationPreviewHttpTest` (P-001 in subject) |
| Context passed to the interpolator for both callers | `CommunicationRenderingTest` |
| Preview read access before rendering; resolve null paths without rendering | `CommunicationRenderingTest`, `CommunicationTenantBoundaryTest` |
| `200`, JSON keys and values of the preview response | `CommunicationPreviewHttpTest` |
| Sequence allocation persisted through the real transactional interpolator bean; DI of the new injection | `CommunicationPreviewHttpTest` + `package` Quarkus build |
| `{{ SEQ:` alone stays in text and allocates nothing | `CommunicationRenderingTest`, `CommunicationPreviewHttpTest` |
| Authorization and tenant rules | `CommunicationAuthorizationTest`, `CommunicationTenantBoundaryTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=CommunicationRenderingTest,CommunicationPreviewHttpTest" test` on original code:
  `Tests run: 5, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Baseline before edit and rerun after edit (both `Tests run: 37, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`, 2:24 min and 2:18 min):
  `.\mvnw.cmd "-Dtest=CommunicationRenderingTest,CommunicationPreviewHttpTest,CommunicationAuthorizationTest,CommunicationTenantBoundaryTest,RepositoryOwnershipContractTest,InformationRequestNoticeRendererTest" package`
- Proof: `Select-String -Path src\main\kotlin\com\docuhyphen\app\api\service\communication\*.kt -SimpleMatch '{{SEQ:'`
  before `CommunicationResolver.kt:46`, `CommunicationService.kt:220` (2 lines), after `CommunicationResolver.kt:51`
  (1 line). `(Select-String -Path ...\CommunicationService.kt -SimpleMatch 'TemplateVariableInterpolator').Count` before
  `2`, after `0`.
- `git diff --check -- src`: exit 0, no output. `git status` differs from the snapshot only by the six write-set files
  above (`CommunicationAuthorizationTest.kt` was already untracked).

Not verified: `WorkflowStepNotifier` end to end with a real communication (the resolver is mocked in
`WorkflowEngineFixture`; `resolve` is covered by the unit test only), full backend suite, frontend build. HTTP contract
unchanged, so no frontend impact. Industry-neutral check: `Rendering Communication`, `Preview Communication`,
`PREVIEW_COUNTER`, `Preview Counter`, `Sample Name`, `NAME`, `K`, `P-`, `-X`, `Process Owner`, `Process Member`,
`process.test`; no industry terms.

### Slice 8 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 7 files uncommitted (24 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced (the recommended item from section 4): the stored `general_tags` codec. The column is
`TEXT NOT NULL DEFAULT '[]'` in `communication`, `document_library_entry`, `blueprint_definition` and
`workflow_definition`. Each of `CommunicationService`, `DocumentLibraryService`, `BlueprintDefinitionService` and
`WorkflowDefinitionService` encodes `request.generalTags` on create and on update (only when non-null), and decodes
the stored text for the `?tag=` list filter (`decode(...).contains(tag)`). `CommunicationDtoMapper.toDto`,
`DocumentLibraryDtoMapper.toDto` / `toSummaryDto`, `WorkflowDefinitionDtoMapper.toDto` / `toListItemDto` and
`BlueprintDefinitionService.describe` decode it for the DTO `generalTags`. Clone copies the stored text unchanged.

Friction: 11 private copies of the same codec (`decodeTags` = `runCatching { json.decodeFromString(ListSerializer(String.serializer()), s) }.getOrDefault(emptyList())`,
`encodeTags` = `json.encodeToString(...)`) in 4 services and 3 mappers, over three `Json` configurations:
A `{ ignoreUnknownKeys = true }` (communication and document library services and mappers), B
`{ ignoreUnknownKeys = true; encodeDefaults = true }` (blueprint service), C `WorkflowSpecJson.instance` (workflow
service and mapper). Run-verified first that the three configurations give identical results for `List<String>`
(29 rows, `DIFFS=0`, see commands), so one codec preserves behavior.

Change: new `object GeneralTagsJson { fun decode(tagsJson: String): List<String>; fun encode(tags: List<String>): String }`
in `model/` (configuration A, the majority), beside the mapper objects that need it, so the mappers do not depend on a
domain service. Every copy is removed and its call sites use `GeneralTagsJson`. The `json` fields and imports that
only the tag code used are removed (communication and document library services, all three mappers, workflow
service); `BlueprintDefinitionService` keeps its `json` for `configJson`. Side effect: `WorkflowDefinitionDtoMapper`
no longer imports `service.workflow.WorkflowSpecJson`.

Files changed (about 125 changed production lines):
- A `src/main/kotlin/com/docuhyphen/app/api/model/GeneralTagsJson.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/model/CommunicationDtoMapper.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/model/DocumentLibraryDtoMapper.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/model/WorkflowDefinitionDtoMapper.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/communication/CommunicationService.kt` (already had slice 7 changes)
- M `src/main/kotlin/com/docuhyphen/app/api/service/documentlibrary/DocumentLibraryService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/blueprint/BlueprintDefinitionService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/workflow/WorkflowDefinitionService.kt`
- A `src/test/kotlin/com/docuhyphen/app/api/service/communication/CommunicationServiceGeneralTagsTest.kt` (3)
- A `src/test/kotlin/com/docuhyphen/app/api/service/documentlibrary/DocumentLibraryServiceGeneralTagsTest.kt` (4)
- A `src/test/kotlin/com/docuhyphen/app/api/service/blueprint/BlueprintDefinitionServiceGeneralTagsTest.kt` (3)
- A `src/test/kotlin/com/docuhyphen/app/api/service/workflow/WorkflowDefinitionServiceGeneralTagsTest.kt` (4)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/communication/CommunicationGeneralTagsHttpTest.kt` (1)

Tests added (all 15 passed on the original code before the production edit):
- One unit class per service (mocks, PERSONAL rows owned by the caller, so no authorization stubs): create stores the
  exact text `["beta","alpha","beta","quo\"te","\u00e9t\u00e9"]` where the two `\u00e9` are written as raw U+00E9
  characters, not JSON escapes (order, duplicates, escaped quote, raw non-ASCII)
  and `[]` when tags are omitted; update keeps the text when `generalTags` is null and replaces it with `["new"]` and
  then `[]`; list with `tag = "alpha"` returns only the exact, case-sensitive matches in order (`["beta","alpha","beta"]`
  and ` ["alpha"] `), and list without a tag returns the decoded table below. Document library and workflow also
  check `get` (the other mapper function).
- Decode table used by every class: `[]`, `["beta","alpha","beta"]`, `["Alpha"]`, `[""]` (one empty string),
  ` ["alpha"] `, `["\u00e9"]` (JSON escape) decode normally; `""`, `not json`, `null`, `["alpha",null]`, `[1,true]`,
  `{"alpha":1}`, `["alpha",]`, `['alpha']` all give `[]`.
- `CommunicationGeneralTagsHttpTest` (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`):
  `POST /communications` gives `201`, the response `generalTags` and the stored `general_tags` text; `PATCH` without
  tags leaves the text; `GET /communications?tag=alpha` returns only the created row (not a SQL row with `["Alpha"]`);
  `PATCH` with tags gives `200` and `["gamma"]`; `GET /communications` returns `[]` for a SQL row stored as `not json`.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Stored text on create, four modules (order, duplicates, escapes, non-ASCII, empty) | four `...ServiceGeneralTagsTest` classes |
| Stored text on update when tags are given; unchanged when null | four `...ServiceGeneralTagsTest` classes |
| `tag` filter: exact, case-sensitive, malformed rows never match, order kept | four `...ServiceGeneralTagsTest` classes, `CommunicationGeneralTagsHttpTest` |
| DTO `generalTags` for every mapper function and `describe` (valid, whitespace, escapes, malformed gives `[]`) | four `...ServiceGeneralTagsTest` classes |
| `201`/`200`, serialized `generalTags`, real column text | `CommunicationGeneralTagsHttpTest` |
| Transactions, DI, real beans of touched `@Transactional` methods | `CommunicationGeneralTagsHttpTest`, `InformationRequestBlueprintVersionPinningTest` (real `updateBlueprint`), `package` Quarkus build |
| Authorization and tenant rules | the four `...TenantBoundaryTest` and `...AuthorizationTest` classes |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- Exact classpath: `.\mvnw.cmd -q dependency:build-classpath -Dmdep.outputFile=<session file> -Dmdep.includeScope=compile`
  (kotlinx-serialization 1.12.0, Kotlin 2.5.0).
- Configuration comparison, piped into `jshell -q --class-path <core-jvm jar>;<json-jvm jar>;<kotlin-stdlib jar>;target\classes`:
  ```
  var ser = BuiltinSerializersKt.ListSerializer(BuiltinSerializersKt.serializer(kotlin.jvm.internal.StringCompanionObject.INSTANCE));
  Json a = JsonKt.Json(Json.Default, b -> { b.setIgnoreUnknownKeys(true); return Unit.INSTANCE; });
  Json bp = JsonKt.Json(Json.Default, b -> { b.setIgnoreUnknownKeys(true); b.setEncodeDefaults(true); return Unit.INSTANCE; });
  Json wf = com.docuhyphen.app.api.service.workflow.WorkflowSpecJson.INSTANCE.getInstance();
  ```
  24 decode inputs (the table above plus `[ ]`, `["a","a"]`, ` `, `[null]`, `[1]`, `"a"`, `[["a"]]`, `[a]`,
  `["a"] x`, `/* c */["a"]`, `["a"]\n`) and 5 encode lists (empty, `a`, `""`, quote/backslash/non-ASCII/tab/`\u0001`/`\u2028`/CJK,
  duplicates). Every row `same=true`; last line `ROW DIFFS=0 rows=29`. `[""]` decodes to one empty string in all three.
- `.\mvnw.cmd "-Dtest=CommunicationServiceGeneralTagsTest,DocumentLibraryServiceGeneralTagsTest,BlueprintDefinitionServiceGeneralTagsTest,WorkflowDefinitionServiceGeneralTagsTest,CommunicationGeneralTagsHttpTest" test`
  on original code: `Tests run: 15, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Baseline before edit (2:23 min) and rerun after edit (2:37 min), both `Tests run: 132, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=CommunicationServiceGeneralTagsTest,DocumentLibraryServiceGeneralTagsTest,BlueprintDefinitionServiceGeneralTagsTest,WorkflowDefinitionServiceGeneralTagsTest,CommunicationGeneralTagsHttpTest,CommunicationTenantBoundaryTest,CommunicationAuthorizationTest,CommunicationRenderingTest,DocumentLibraryTenantBoundaryTest,DocumentLibraryServiceAuditOwnerTest,DocumentLibraryAuditOwnershipTest,BlueprintTenantBoundaryTest,BlueprintAuthorizationTest,BlueprintTemplateVersionReferenceTest,WorkflowTenantBoundaryTest,WorkflowDefinitionServiceValidationTest,WorkflowDefinitionServiceActiveBlockingTest,RepositoryOwnershipContractTest,InformationRequestBlueprintVersionPinningTest" package`
- Mutation check: `GeneralTagsJson` temporarily set to `isLenient = true`; the four unit classes gave
  `Tests run: 14, Failures: 6`; file restored byte-identical (hash compared), then the four classes rerun:
  `Tests run: 14, Failures: 0`, `BUILD SUCCESS`.
- Proof (`$f = Get-ChildItem -Recurse src\main\kotlin -Filter *.kt`):
  `($f | Select-String -Pattern 'private fun (decode|encode)Tags').Count` before `11`, after `0`;
  `($f | Select-String -SimpleMatch 'ListSerializer(String.serializer())').Count` before `11`, after `1` (in `GeneralTagsJson`).
- `git diff --check -- src`: exit 0, no output (only Git's existing LF-to-CRLF warning for the slice 7 file
  `CommunicationTenantBoundaryTest.kt`). `git status` differs from the snapshot only by the six newly modified files,
  `GeneralTagsJson.kt` and the five new test files (36 status lines).

Not verified: document library, blueprint and workflow tag endpoints over HTTP (covered by unit tests through the
real services and mappers; only communication runs over HTTP), clone flows (they copy the text and do not call the
codec), full backend suite, frontend build. HTTP contract unchanged, so no frontend impact. Industry-neutral check:
`GeneralTagsJson`; test strings `alpha`, `beta`, `Alpha`, `gamma`, `old`, `new`, `quo"te`, `\u00e9t\u00e9`,
`Tagged ...`, `Plain`, `Renamed`, `process.tagged`, `Process Owner`, `Process Member`, `process.test`; no industry terms.

### Slice 9 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 8 files uncommitted (36 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced (the recommended item from section 4): the App Administrator gate of the subscription module. 19 public
methods in six `@RequestScoped` services in `service/subscription` start with a private `requirePlatformAdmin(action)`:
`authTokenContext.authToken.appUser ?: throw UnauthorizedException("User is not authenticated")`, then
`userRoleService.isAppAdmin(actor.id)`; when false, `authAuditService.emit(action, "DENIED", actorId = actor.id,
reason = "Caller lacks effective App Administrator privilege", targetType)` and `throw ForbiddenException(message)`;
otherwise return the `AppUser`. Per service only `targetType` and the message differ:

| Service (methods) | `targetType` | Denial message |
|---|---|---|
| `PlatformOrganizationSubscriptionPolicyService` (`getEffectivePolicy`, `listPolicies`, `upsertPolicy`) | `PLATFORM_ORGANIZATION` | `User does not have permission to manage organization subscription policies` |
| `PlatformSubscriptionTrialRequestService` (`list`, `decide`) | `SUBSCRIPTION_TRIAL_REQUEST` | `User does not have permission to manage trial requests` |
| `PlatformSubscriptionTrialService` (4 start/extend) | `SUBSCRIPTION_TRIAL` | `User does not have permission to manage subscription trials` |
| `PlatformSubscriptionTrialTransitionService` (4 end/convert) | `SUBSCRIPTION_TRIAL` | same as above |
| `PlatformUserFeatureEntitlementService` (`get`, `replace`) | `APP_USER` | `User does not have permission to administer individual account feature entitlements` |
| `PlatformUserSubscriptionPolicyService` (`list`, `get`, `update`) | `PLATFORM_USER_SUBSCRIPTION` | `User does not have permission to manage user subscription policies` |

`EndpointAuthorizationFilter` has no App Administrator rule (no `platform`, `APP_ADMIN` or `isAppAdmin` match in
`interceptor/`), so this gate is the only App Administrator check on the 9 platform subscription resources. Every
resource maps `UnauthorizedException` to `401` and `ForbiddenException` to `403` with `ResponseError(message)`.
`@EnforceAdminAction` runs before the body; with a fresh sign-in it records a `SUCCESS` audit and proceeds, so the gate
is reachable over HTTP for the mutations too.

Friction: one authorization and audit rule (who may administer subscriptions, and how a refusal is audited) was copied
six times; `authTokenContext` and `userRoleService` were injected into each service only for that copy. Tightening the
rule (for example adding `actorRole` or step-up) needed six identical edits, and only one service had a denial test.

Change: new `@ApplicationScoped class PlatformSubscriptionAdminGuard` in `service/subscription` (injects
`AuthTokenContext`, `UserRoleService`, `AuthAuditService`) with `fun requireAppAdmin(action, targetType, deniedMessage):
AppUser` holding the body above unchanged. Each service drops `authTokenContext`, `userRoleService` and the
`UnauthorizedException` / `ForbiddenException` imports, injects the guard, and keeps a one-expression private
`requirePlatformAdmin(action)` that passes its own `targetType` and message, so the 19 call sites and their position
before any other work are unchanged. No cycle: the guard depends only on `service.auth` beans and the interceptor
context. The organization copies and `AppRoleAssignmentService.requireAppAdmin` were left alone (different exception).

Files changed (7 production files: 36 new lines, plus 42 added and 142 removed in the six services):
- A `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionAdminGuard.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformOrganizationSubscriptionPolicyService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionTrialRequestService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionTrialService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionTrialTransitionService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserFeatureEntitlementService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserSubscriptionPolicyService.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/service/subscription/PlatformOrganizationSubscriptionPolicyServiceTest.kt` (constructor)
- M `src/test/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserFeatureEntitlementServiceTest.kt` (constructor)
- A `src/test/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionAdminAccessTest.kt` (3)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/subscription/PlatformSubscriptionAdminAccessHttpTest.kt` (2)

Tests added (all 5 passed on the original code before the production edit; the only later edits were the service
constructors in the unit fixture and typing the case lambda as returning `Unit` to silence two compiler warnings):
- `PlatformSubscriptionAdminAccessTest` (unit, one table of all 19 public methods with action, `targetType` and message,
  fresh mocks per case): no signed-in account gives `UnauthorizedException("User is not authenticated")` with no role
  check, no audit and no downstream call; a non-admin gives `ForbiddenException(message)`, exactly one `isAppAdmin(actor.id)`
  and exactly one `emit` with all 14 arguments pinned (other arguments at their defaults), and no downstream call; an App
  Administrator gets no `Unauthorized`/`Forbidden` and no `DENIED` emit.
- `PlatformSubscriptionAdminAccessHttpTest` (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`):
  a signed-in non-admin calls seven routes covering all six services (org policy `GET` and `PUT`, trial request list,
  user trial `POST` and `DELETE /current`, user feature entitlements `GET`, user subscription policy `GET`): each gives
  `403` with exactly `{"errorMessage": <message>, "reasonCode": null, "retryAfterSeconds": null}`; the four
  non-transactional routes leave exactly one `audit_outbox` row (`event_type_key|DENIED|targetType|-|-|PLATFORM|reason`),
  the three `@Transactional` mutations leave none. An App Administrator gets `200` on the four reads with one `SUCCESS`
  row each (actor id from the guard), and `400 Invalid app user ID format` on the two trial mutations (gate passed).

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Unauthenticated, non-admin and admin outcomes of all 19 methods, action name per method | `PlatformSubscriptionAdminAccessTest` |
| Exact `DENIED` audit arguments (action, outcome, actor, reason, `targetType`, nothing else) | `PlatformSubscriptionAdminAccessTest` (mutation-checked) |
| Gate runs before any other work (no downstream call on refusal) | `PlatformSubscriptionAdminAccessTest` |
| `403` status and exact error body per service | `PlatformSubscriptionAdminAccessHttpTest` |
| Persisted `DENIED` rows on reads, none on rolled-back mutations | `PlatformSubscriptionAdminAccessHttpTest` |
| DI of the new bean in all six services, interceptors and transactions on the real beans | `PlatformSubscriptionAdminAccessHttpTest` (admin path) + `package` Quarkus build |
| Returned actor used in success audits | `PlatformSubscriptionAdminAccessHttpTest`, `PlatformUserFeatureEntitlementServiceTest` |
| `@EnforceAdminAction` values and step-up on trial mutations | `PlatformSubscriptionTrialServiceContractTest` |
| Resource routes, verbs and exception mapping (mocked services) | the five `Platform...ResourceContractTest` classes |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=PlatformSubscriptionAdminAccessTest,PlatformSubscriptionAdminAccessHttpTest" test` on original
  code: first run failed only on my guessed error-body key set (the body also carries `reasonCode` and
  `retryAfterSeconds`); after pinning the observed body: `Tests run: 5, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Baseline before edit (2:29 min) and rerun after edit (2:25 min, and 2:23 min after the warning fix), all
  `Tests run: 32, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=PlatformSubscriptionAdminAccessTest,PlatformSubscriptionAdminAccessHttpTest,PlatformOrganizationSubscriptionPolicyServiceTest,PlatformUserFeatureEntitlementServiceTest,PlatformSubscriptionTrialServiceContractTest,PlatformSubscriptionTrialRequestResourceContractTest,PlatformUserFeatureEntitlementResourceContractTest,PlatformOrganizationSubscriptionPolicyResourceContractTest,PlatformOrganizationSubscriptionTrialResourceContractTest,PlatformUserSubscriptionTrialResourceContractTest,RepositoryOwnershipContractTest" package`
- Mutation checks with `.\mvnw.cmd "-Dtest=PlatformSubscriptionAdminAccessTest" test`: guard `outcome = "DENY"` (which
  `AuthAuditService.mapOutcome` stores as `DENIED`, so HTTP rows would not notice) gave `Failures: 1`; transition
  service `targetType = "SUBSCRIPTION_TRIALS"` alone gave `Failures: 1`; files restored byte-identical (hash compared),
  rerun `Tests run: 3, Failures: 0`.
- Proof (`$s = Get-ChildItem -Recurse src\main\kotlin\com\docuhyphen\app\api\service\subscription -Filter *.kt`), before -> after:
  `($s | Select-String -SimpleMatch 'Caller lacks effective App Administrator privilege').Count` `6` -> `1`;
  `($s | Select-String -SimpleMatch 'userRoleService.isAppAdmin(').Count` `6` -> `1`;
  `($s | Select-String -SimpleMatch 'UnauthorizedException("User is not authenticated")').Count` `6` -> `1`;
  `($s | Select-String -Pattern 'private fun requirePlatformAdmin\(\w+: String\): AppUser$').Count` (block-bodied
  copies) `6` -> `0`. Across `src\main\kotlin` the reason string count went from `10` to `5`.
- `git diff --check -- src`: exit 0, no output besides Git's LF-to-CRLF warnings (the two edited test files were
  already all-LF, like the untouched `PlatformSubscriptionTrialServiceContractTest.kt`; no mixed endings). `git status`
  differs from the snapshot only by the 11 write-set entries above (47 status lines).

Not verified: org trial routes, trial request `decide`, user policy `list`/`update`, feature entitlement `replace` and
org policy collection over HTTP (covered by the unit table through the same delegate; one route per service and both
trial services run over HTTP), full backend suite, frontend build. HTTP contract unchanged, so no frontend impact.
Industry-neutral check: `PlatformSubscriptionAdminGuard`, `requireAppAdmin`; test strings `Synthetic change`,
`Synthetic trial`, `Synthetic end`, `Synthetic decision`, `Synthetic conversion`, `Synthetic extension`,
`PROCESS_CAPABILITY`, `process-member@process.test`, `platform-access-...@process.test`, `Process Owner`,
`Process Member`, `REG-...`; no industry terms.

### Slice 10 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 9 files uncommitted (47 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced (the recommended item from section 4): the App Administrator gate of the organization module.
`PlatformOrganizationResourceOperations` (`GET /platform/organizations`, `GET /platform/organizations/{organizationId}`,
`PATCH /platform/organizations/{organizationId}/status`) and `PlatformOrganizationFeatureEntitlementResourceOperations`
(`GET` and `PUT /platform/organizations/{organizationId}/feature-entitlements`) to the thin resources
`PlatformOrganizationResource` and `PlatformOrganizationFeatureEntitlementResource` (each maps
`UnauthorizedException` to `403 FORBIDDEN` with `ResponseError(message)`) to the two `@RequestScoped` services:
`PlatformOrganizationService` (`list`, `get`, `getFeatureEntitlements`, `replaceFeatureEntitlements`, which is
`@EnforceAdminAction` + `@Transactional`), each starting with private `requirePlatformAdmin(attemptedAction): AppUser`
(line 192), and `PlatformOrganizationStatusService.update` (`@EnforceAdminAction` + `@Transactional`), starting with
private `requirePlatformAdmin(): UUID` (line 88, fixed action `PLATFORM_ORGANIZATION_STATUS_UPDATE`).

Friction: one authorization and audit rule ("who may administer platform organizations, and how a refusal is
audited") was copied in both services with the same body: `authTokenContext.authToken.appUser ?: throw
UnauthorizedException("User is not authenticated")`, `userRoleService.isAppAdmin(actor.id)`, on refusal
`authAuditService.emit(action, "DENIED", actorId, reason = "Caller lacks effective App Administrator privilege",
targetType = "PLATFORM_ORGANIZATION")` and `throw UnauthorizedException("User does not have permission to administer
platform organizations")`. Only the action and the return type (`AppUser` vs `UUID`) differed. `AuthTokenContext` and
`UserRoleService` were injected into both services only for that copy. The status service had no denial test, and no
test pinned the `DENIED` audit arguments. Decision on the "only moves 15 lines" question: the shared class removes a real
duplicate (rule, exception type, message and audit shape must stay identical across five routes, and any approved
alignment, such as `ForbiddenException`, is now one edit), and it mirrors `PlatformSubscriptionAdminGuard`, so a
maintainer finds each module's App Administrator gate in the same shape. That guard was not reused: it throws
`ForbiddenException` and would make `organization` depend on `subscription`.

Change: new `@ApplicationScoped class PlatformOrganizationAdminGuard` in `service/organization` (injects
`AuthTokenContext`, `UserRoleService`, `AuthAuditService`) with `fun requireAppAdmin(action: String): AppUser`, holding
the body above unchanged; the target type and message are fixed inside because both services used the same ones. Both
services drop `authTokenContext`, `userRoleService`, the `UnauthorizedException` import and the private copy, inject
the guard, and call `adminGuard.requireAppAdmin("<ACTION>")` at the same first-line position (the status service takes
`.id`). No cycle: the guard depends only on `service.auth` beans and the interceptor context.

Files changed (3 production files: 35 new lines, plus 7 added and 52 removed in the two services):
- A `src/main/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationAdminGuard.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationStatusService.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationServiceTest.kt` (constructor)
- M `src/test/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationStatusServiceTest.kt` (constructor)
- M `src/test/kotlin/com/docuhyphen/app/api/resource/organization/PlatformOrganizationAuthorizationMatrixTest.kt`
  (constructor and import)
- A `src/test/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationAdminAccessTest.kt` (3)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/organization/PlatformOrganizationAdminAccessHttpTest.kt` (2)

Tests added (all 5 passed on the original code before the production edit; the only later edit was the service
constructors in the unit fixture):
- `PlatformOrganizationAdminAccessTest` (unit, one table of the 5 gated methods with their action, fresh mocks per case):
  no signed-in account gives `UnauthorizedException("User is not authenticated")` with no role check, no audit and no
  downstream call; a non-admin gives `UnauthorizedException("User does not have permission to administer platform
  organizations")`, exactly one `isAppAdmin(actor.id)` and exactly one `emit` with all 14 arguments pinned, and no
  downstream call; an App Administrator (organization found) completes without error and the only audit call is the
  method's own `SUCCESS` with the gate's actor id.
- `PlatformOrganizationAdminAccessHttpTest` (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`):
  a signed-in non-admin calls all 5 routes: each gives `403` with exactly `{"errorMessage": "User does not have
  permission to administer platform organizations", "reasonCode": null, "retryAfterSeconds": null}`; the three reads
  leave exactly one `DENIED|PLATFORM_ORGANIZATION|-|-|PLATFORM|<reason>` row each, the two `@Transactional` mutations
  leave none, and the organization flags stay `false|false`. An App Administrator gets `200` on all 5 routes with the
  exact `SUCCESS` rows (list without target, view and entitlement view with `ORGANIZATION` and the id; each mutation
  writes the `@EnforceAdminAction` row `...|SUCCESS|-|-|-|PLATFORM|-` plus the service row with `APP_ADMIN` and the
  change reason), and the flags become `true|true`.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Unauthenticated, non-admin and admin outcomes of all 5 methods, action name per method, exception type and message | `PlatformOrganizationAdminAccessTest` |
| Exact `DENIED` audit arguments (action, outcome, actor, reason, `targetType`, nothing else) | `PlatformOrganizationAdminAccessTest` (mutation-checked) |
| Gate runs before any other work (no downstream call on refusal) | `PlatformOrganizationAdminAccessTest`, `PlatformOrganizationServiceTest` |
| `403` status and exact error body on all 5 routes | `PlatformOrganizationAdminAccessHttpTest` |
| Persisted `DENIED` rows on reads, none on rolled-back mutations, no state change on refusal | `PlatformOrganizationAdminAccessHttpTest` |
| DI of the new bean in both services, interceptors and transactions on the real beans | `PlatformOrganizationAdminAccessHttpTest` (admin path) + `package` Quarkus build |
| Returned actor used in success audits (`actor.id` and the status service's `.id`) | `PlatformOrganizationAdminAccessTest`, `PlatformOrganizationAdminAccessHttpTest`, `PlatformOrganizationServiceTest` |
| Role matrix (APP_AUDITOR, organization roles, revoked, expired, inactive, deprovisioned) gives `403` | `PlatformOrganizationAuthorizationMatrixTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=PlatformOrganizationAdminAccessTest,PlatformOrganizationAdminAccessHttpTest" test` on original
  code: first run `Tests run: 5, Failures: 1`, only on my placeholder admin mutation rows (expected `[]`); every denial
  assertion and the unit table passed. After pinning the observed rows (and sorting rows per call), the baseline below
  ran them green on the original code.
- Baseline before edit (2:19 min) and rerun after edit (2:17 min), both `Tests run: 22, Failures: 0, Errors: 0,
  Skipped: 0`, `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=PlatformOrganizationAdminAccessTest,PlatformOrganizationAdminAccessHttpTest,PlatformOrganizationServiceTest,PlatformOrganizationStatusServiceTest,PlatformOrganizationAuthorizationMatrixTest,RepositoryOwnershipContractTest" package`
- Mutation check with `.\mvnw.cmd "-Dtest=PlatformOrganizationAdminAccessTest" test`: guard `targetType =
  "PLATFORM_ORGANIZATIONS"` gave `Tests run: 3, Failures: 1`; file restored byte-identical (hash compared), rerun
  `Tests run: 3, Failures: 0`.
- Proof (`$o = Get-ChildItem -Recurse src\main\kotlin\com\docuhyphen\app\api\service\organization -Filter *.kt`), before -> after:
  `($o | Select-String -SimpleMatch 'Caller lacks effective App Administrator privilege').Count` `2` -> `1`;
  `($o | Select-String -SimpleMatch 'userRoleService.isAppAdmin(').Count` `2` -> `1`;
  `($o | Select-String -SimpleMatch 'private fun requirePlatformAdmin').Count` `2` -> `0`;
  `($o | Select-String -SimpleMatch 'User does not have permission to administer platform organizations').Count` `2` -> `1`;
  `authTokenContext` in the two platform organization services `6` -> `0`. Across `src\main\kotlin` the reason string
  is now in 4 files (the two guards, `AppRoleAssignmentService`, `InformationRequestHealthService`).
- `git diff --check -- src`: exit 0, no output besides Git's LF-to-CRLF warnings (the three edited test files were
  already all-LF and stay all-LF; production and new files are all-CRLF; no mixed endings). `git status` differs from
  the snapshot only by the 8 write-set entries above (55 status lines).

Not verified: the role matrix over HTTP (unit level only, as before), unauthenticated requests over HTTP (the filter
answers before the service; the service path is covered by the unit table), full backend suite, frontend build. HTTP
contract unchanged, so no frontend impact. Industry-neutral check: `PlatformOrganizationAdminGuard`, `requireAppAdmin`;
test strings `Process Owner`, `Process Member`, `REG-PROCESS`, `REG-...`, `Synthetic change`,
`process-member@process.test`, `platform-organization-...@process.test`; no industry terms.

### Slice 11 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 10 files uncommitted (55 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0 (Docker Desktop had to be started first, see section 5). Nothing
committed.

Behavior traced (the recommended item from section 4): audited feature entitlement replacement.
`PUT /platform/organizations/{organizationId}/feature-entitlements` (`PlatformOrganizationFeatureEntitlementResource.replace`,
thin, `UnauthorizedException` to `403`, `IllegalArgumentException` to `400`) to
`PlatformOrganizationService.replaceFeatureEntitlements` (`@EnforceAdminAction`, `@Transactional`), and
`PUT /platform/users/{appUserId}/feature-entitlements` (`PlatformUserFeatureEntitlementResource.replace`, thin) to
`PlatformUserFeatureEntitlementService.replace` (`@EnforceAdminAction`, `@Transactional`). Both did: gate, owner lookup,
change reason `<= 1024` (`require`, message `Change reason must be at most 1024 characters`), map the request to
`FeatureEntitlementDecision`, `SubscriptionFeatureEntitlementAdminService.replaceDecisions` (normalize codes, read,
delete/save/update, re-read, snapshots), then `AuthAuditService.emitRequired(action, "SUCCESS", actorId, actorRole =
"APP_ADMIN", requestId, reason = trimmed non-blank reason or a default, before/after snapshots, targetType, targetId =
owner id, structuredDetails before_state/after_state)`.

Friction: the rule "how a platform administrator's replacement of an owner's feature entitlements is validated and
audited" was copied in two modules (`organization` and `subscription`): the reason limit and message, the trim/default
rule and a 17-line `emitRequired` shape. Only the action, `targetType` and default reason differed; the snapshots that
the audit carries are produced by the subscription service, so callers had to know to copy them into two places.
Decision on "only moves code": the owner of the decisions and their snapshots now also owns how a replacement is
validated and recorded, `organization` no longer builds a subscription audit record, and tightening the rule (for
example a required reason) is one edit.

Change: new public `SubscriptionFeatureEntitlementAdminService.replaceDecisionsAsAppAdmin(owner, requested, actorId,
changeReason, requestId, auditAction, auditTargetType, defaultReason)`: reason check, then `replaceDecisions`, then the
same `emitRequired` call (`targetId = owner.ownerId.toString()`, equal to the organization id and account id the callers
passed). The service now injects `AuthAuditService` (`@RequestScoped`, client proxy in this `@ApplicationScoped` bean)
and holds `MAX_CHANGE_REASON_LENGTH`. Both callers keep the gate, the owner lookup, the request mapping and the result
mapping, and drop their constant, private validator and audit block. Order of checks and side effects is unchanged:
gate, owner lookup, reason, code normalization, writes, audit. No interceptor annotations on the new method; it runs in
the caller's transaction like `replaceDecisions`. `replaceDecisions` stays public (8 of its 9 unit tests call it).

Files changed (3 production files: 37 lines added in the subscription service; about 10 added and 60 removed in the two
callers):
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/SubscriptionFeatureEntitlementAdminService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserFeatureEntitlementService.kt` (already had slice 9 changes)
- M `src/main/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationService.kt` (already had slice 10 changes)
- M `src/test/kotlin/com/docuhyphen/app/api/service/subscription/SubscriptionFeatureEntitlementAdminServiceTest.kt` (constructor)
- M `src/test/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserFeatureEntitlementServiceTest.kt` (constructor, 3 tests)
- M `src/test/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationServiceTest.kt` (constructor, 3 tests)
- M `src/test/kotlin/com/docuhyphen/app/api/service/organization/PlatformOrganizationAdminAccessTest.kt` (constructor)
- M `src/test/kotlin/com/docuhyphen/app/api/resource/organization/PlatformOrganizationAuthorizationMatrixTest.kt` (constructor)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/subscription/PlatformFeatureEntitlementReplacementHttpTest.kt` (2)

Tests added (all 8 passed on the original code before the production edit; the only later edits were the
`SubscriptionFeatureEntitlementAdminService` constructor arguments):
- In each caller's unit class (real `SubscriptionFeatureEntitlementAdminService` over a mocked repository, the audit mock
  shared with the caller): the full `emitRequired` call pinned with named arguments, inside `inOrder` after the
  repository `update`, then `verifyNoMoreInteractions`, with reason `"  Synthetic change  "` recorded as
  `Synthetic change`; `null`, `""` and `"   "` each record the default reason with empty snapshots; an unknown owner
  with a 1025-character reason and an invalid code gives the owner error (`OrganizationNotFoundException` /
  `App user not found`), a known owner gives `Change reason must be at most 1024 characters` with no repository
  interaction and no `emitRequired`, and exactly 1024 characters is accepted and recorded.
- `PlatformFeatureEntitlementReplacementHttpTest` (`@QuarkusTest`, Testcontainers via
  `DocumentVersionStoragePostgreSQLResource`), one test per route, four `PUT`s each: grant (`" process_capability "`,
  reason padded) gives `200`, exact response map, stored `PROCESS_CAPABILITY|true`, the two sorted audit rows and the
  service row's `payload_json` (without `source_ip`) `{request_id, state_changed: "true", before_state: "", after_state:
  "PROCESS_CAPABILITY=true"}`; refused (1025 characters plus an invalid code) gives `400` with the exact error body, no
  audit row and no entitlement change; withdraw (`[]`, blank reason) gives the default reason and `before_state`
  `PROCESS_CAPABILITY=true`; empty (`[]`, no reason) gives the default reason and no `state_changed` key.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Exact `emitRequired` arguments per route (action, role, request id, trimmed or default reason, snapshots, target, details) | two caller unit classes |
| Audit after the writes; exactly one audit call | two caller unit classes (`inOrder`, `verifyNoMoreInteractions`) |
| Reason limit: 1024 accepted, 1025 refused with the message, after the owner lookup, before any read and before code validation | two caller unit classes, HTTP refused step |
| `200` response bodies, `400` error body | `PlatformFeatureEntitlementReplacementHttpTest` |
| Persisted audit rows and payload keys; nothing persisted on refusal | `PlatformFeatureEntitlementReplacementHttpTest` |
| DI of `AuthAuditService` into the `@ApplicationScoped` bean, transactions, interceptors on the real beans | `PlatformFeatureEntitlementReplacementHttpTest`, `PlatformOrganizationAdminAccessHttpTest` + `package` Quarkus build |
| Gates before work, denial audits, only the method's own `SUCCESS` audit on the admin path | `PlatformOrganizationAdminAccessTest`, `PlatformSubscriptionAdminAccessTest`, both `...AdminAccessHttpTest` classes |
| Code normalization, owner columns, snapshot format | `SubscriptionFeatureEntitlementAdminServiceTest` |
| Role matrix, resource mapping | `PlatformOrganizationAuthorizationMatrixTest`, `PlatformUserFeatureEntitlementResourceContractTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=PlatformFeatureEntitlementReplacementHttpTest,PlatformOrganizationServiceTest,PlatformUserFeatureEntitlementServiceTest" test`
  on original code: first run, unit classes `8` and `12` passed and the HTTP class failed to boot (Docker daemon not
  running). After starting Docker Desktop, `.\mvnw.cmd "-Dtest=PlatformFeatureEntitlementReplacementHttpTest" test`:
  `Tests run: 2, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Baseline before edit (2:21 min) and rerun after edit (2:23 min), both `Tests run: 60, Failures: 0, Errors: 0,
  Skipped: 0`, `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=PlatformFeatureEntitlementReplacementHttpTest,PlatformOrganizationServiceTest,PlatformUserFeatureEntitlementServiceTest,SubscriptionFeatureEntitlementAdminServiceTest,PlatformOrganizationAdminAccessTest,PlatformOrganizationAdminAccessHttpTest,PlatformSubscriptionAdminAccessTest,PlatformSubscriptionAdminAccessHttpTest,PlatformOrganizationAuthorizationMatrixTest,PlatformUserFeatureEntitlementResourceContractTest,RepositoryOwnershipContractTest" package`
- Mutation check with the three-class `test` selection: `reason = changeReason?.trim()?.takeIf` changed to
  `changeReason?.takeIf` gave `Tests run: 22, Failures: 4` (both HTTP tests and one unit test per caller); file restored
  byte-identical (hash compared), rerun `Tests run: 22, Failures: 0`, `BUILD SUCCESS`.
- Proof (`$f = Get-ChildItem -Recurse src\main\kotlin -Filter *.kt`), before -> after:
  `($f | Select-String -SimpleMatch '"before_state" to replacement.beforeSnapshot').Count` `2` -> `1`
  (`SubscriptionFeatureEntitlementAdminService.kt:112`);
  `$f | Select-String -SimpleMatch 'Change reason must be at most $MAX_CHANGE_REASON_LENGTH characters'`
  `PlatformOrganizationService.kt:226`, `PlatformUserFeatureEntitlementService.kt:112` -> `SubscriptionFeatureEntitlementAdminService.kt:95`;
  `actorRole = "APP_ADMIN"` no longer appears in either caller.
- `git diff --check -- src`: exit 0, no output besides Git's LF-to-CRLF warnings (the edited LF-only test files stay
  LF-only; production and new files are all-CRLF; no mixed endings). `git status` differs from the snapshot only by the
  3 new entries (`SubscriptionFeatureEntitlementAdminService.kt`, its test, the new HTTP test; 58 status lines); the
  other changed files were already in the uncommitted set and are in the write set.

Not verified: `source_ip` in the audit payload (excluded from the comparison; set by `AuthAuditService`, unchanged),
the 100-decision limit and duplicate codes over HTTP (unit level only, unchanged code), full backend suite, frontend
build. HTTP contract unchanged, so no frontend impact. Industry-neutral check: `replaceDecisionsAsAppAdmin`,
`auditAction`, `auditTargetType`, `defaultReason`; test strings `Synthetic change`, `PROCESS_CAPABILITY`,
`process_capability`, `not a code`, `Process Owner`, `Process Member`, `REG-...`, `feature-replacement-...@process.test`,
`replacement-...`; no industry terms.

### Slice 12 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 11 files uncommitted (58 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced (the recommended item from section 4): feature entitlement replacement inside the subscription module.
`PUT /platform/organizations/{organizationId}/feature-entitlements` (`PlatformOrganizationService.replaceFeatureEntitlements`,
line 134) and `PUT /platform/users/{appUserId}/feature-entitlements` (`PlatformUserFeatureEntitlementService.replace`,
line 60) both call `SubscriptionFeatureEntitlementAdminService.replaceDecisionsAsAppAdmin` (reason limit, then
`replaceDecisions`, then `emitRequired`). `replaceDecisions` (line 44: normalize and refuse, read, delete/save/update,
re-read, snapshots) was public, and its only production caller was line 98 of the same class (search `replaceDecisions(`
in `src`: production 2 matches, both in that file; tests: 8 calls, all in `SubscriptionFeatureEntitlementAdminServiceTest`;
no reflection or string reference; `PlatformSubscriptionAdminAccessTest` mocks the class but never stubs the method).

Friction: the module contract exposed a write path that skips the rule slice 11 centralized (change-reason limit and
the required audit record). Any module holding the bean could replace an owner's entitlements without either, and
the unit tests of the normalization and refusal rules went through that unaudited path, not the one production uses.
Decision on "only test churn": kept, because the change turns the rule "every entitlement replacement is
validated and audited" from a convention into something the compiler enforces. The relocated tests now also prove that a
refused request writes no audit, which they could not prove before.

Change: `fun replaceDecisions` became `private fun replaceDecisions` (one keyword, position unchanged). The test class
calls the audited entry point through a private helper `replaceAsAppAdmin(owner, requested)` (`changeReason = null`,
`requestId = null`, synthetic `auditAction`, `auditTargetType`, `defaultReason`); the audit mock is now a named field. Every
test name and every existing assertion is unchanged. The three refusal tests (duplicate codes, code shape, more than
100) gained `verifyNoInteractions(audit)`. The private method has no interceptor annotations and is called only on the
bean instance, so CDI and transactions are unaffected.

Files changed (1 production line):
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/SubscriptionFeatureEntitlementAdminService.kt` (slice 11 file)
- M `src/test/kotlin/com/docuhyphen/app/api/service/subscription/SubscriptionFeatureEntitlementAdminServiceTest.kt`
  (slice 11 file, LF-only, kept LF-only)

Tests added: none new; 8 tests moved to the audited entry point, 3 of them with one extra assertion. All 9 passed on the
original production code before the edit, with the same 9 `testcase` names in the surefire XML.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| `200` / `400` bodies, persisted audit rows, entitlement rows on both routes; DI and transactions of the real beans | `PlatformFeatureEntitlementReplacementHttpTest` + `package` Quarkus build |
| Exact `emitRequired` arguments, audit after writes, reason limit position, per caller | `PlatformOrganizationServiceTest`, `PlatformUserFeatureEntitlementServiceTest` |
| Owner columns, owner-scoped reads, normalization, withdrawals, snapshots in code order | `SubscriptionFeatureEntitlementAdminServiceTest` (mutation-checked) |
| Duplicate, shape and 100-decision refusals before any write and before any audit | `SubscriptionFeatureEntitlementAdminServiceTest` |
| App Administrator gates before work, denial audits | `PlatformOrganizationAdminAccessTest`, `PlatformSubscriptionAdminAccessTest`, both `...AdminAccessHttpTest` classes |
| Role matrix, resource mapping | `PlatformOrganizationAuthorizationMatrixTest`, `PlatformUserFeatureEntitlementResourceContractTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=SubscriptionFeatureEntitlementAdminServiceTest" test` with the relocated tests on the original
  production code: `Tests run: 9, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Baseline before the production edit (2:29 min) and rerun after it (2:26 min), both `Tests run: 60, Failures: 0, Errors: 0,
  Skipped: 0`, `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=SubscriptionFeatureEntitlementAdminServiceTest,PlatformFeatureEntitlementReplacementHttpTest,PlatformOrganizationServiceTest,PlatformUserFeatureEntitlementServiceTest,PlatformOrganizationAdminAccessTest,PlatformOrganizationAdminAccessHttpTest,PlatformSubscriptionAdminAccessTest,PlatformSubscriptionAdminAccessHttpTest,PlatformOrganizationAuthorizationMatrixTest,PlatformUserFeatureEntitlementResourceContractTest,RepositoryOwnershipContractTest" package`
- Mutation check with `.\mvnw.cmd "-Dtest=SubscriptionFeatureEntitlementAdminServiceTest" test`: `normalize` changed
  from `it.featureCode.trim().uppercase()` to `it.featureCode.uppercase()` gave `Tests run: 9, Failures: 0, Errors: 1`;
  file restored byte-identical (hash compared), rerun `Tests run: 9, Failures: 0, Errors: 0`, `BUILD SUCCESS`.
- Proof, before -> after: `(Get-ChildItem -Recurse src\main\kotlin -Filter *.kt | Select-String -Pattern '^\s+fun replaceDecisions\(').Count`
  `1` -> `0` (`'^\s+private fun replaceDecisions\('` `0` -> `1`);
  `(Select-String -Path src\test\kotlin\com\docuhyphen\app\api\service\subscription\SubscriptionFeatureEntitlementAdminServiceTest.kt -SimpleMatch 'service.replaceDecisions(').Count`
  `8` -> `0`. Remaining `replaceDecisions(` matches in `src`: `SubscriptionFeatureEntitlementAdminService.kt:44` and `:98` only.
- `git diff --check -- src`: exit 0, no output besides Git's existing LF-to-CRLF warnings for LF-only test files.
  `git status` has the same 58 lines as the snapshot (both write-set files were already modified).

Not verified: full backend suite, frontend build. HTTP contract unchanged, so no frontend impact. Industry-neutral
check: `replaceAsAppAdmin`; test strings `process.feature_entitlements.replace`, `PROCESS_OWNER`, `Synthetic default`, plus
the existing `PROCESS_CAPABILITY`, `RETIRED_CAPABILITY`, `WITHDRAWN_CAPABILITY`; no industry terms.

### Slice 13 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 12 files uncommitted (58 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0 (daemon running, `docker info` checked). Nothing committed.

Behavior traced (the recommended item from section 4): account eligibility on the eight platform user routes. Every
resource is thin and maps `IllegalArgumentException` to `400 ResponseError(message)`:
`GET` / `PATCH /platform/users/{appUserId}/subscription-policy` (`PlatformUserSubscriptionPolicyService.get` / `update`),
`GET` / `PUT /platform/users/{appUserId}/feature-entitlements` (`PlatformUserFeatureEntitlementService.get` / `replace`),
`POST /platform/users/{appUserId}/subscription-trials` and `PATCH .../current` (`PlatformSubscriptionTrialService.startUserTrial`
/ `extendUserTrial`), `DELETE .../current` and `POST .../current/conversions`
(`PlatformSubscriptionTrialTransitionService.endUserTrial` / `convertUserTrial`). In all eight methods the account check is
the first line after the App Administrator gate, before any other request check.

Friction: the rule "a platform administrator may act only on a registered individual account" was a private copy in each of
the four services (`requireRegisteredUser` at policy 132, trial 111, transition 103; `requireIndividualAccount` at feature
entitlements 82): `UUID.fromString` in `runCatching` (two inline, two through `parseId(value, "app user ID")`, same message
`Invalid app user ID format`), `AppUserService.getByIdWithPerson` or `App user not found`, then
`require(!isTemporary && application == null)` with the caller's message. `AppUserService` was injected into three of the
services only for that copy. No test pinned any of the three refusal messages.

Change: new `@ApplicationScoped class PlatformSubscriptionAccountGuard` in `service/subscription` (mirrors
`PlatformSubscriptionAdminGuard`; injects `AppUserService`) with `fun requireRegisteredIndividualAccount(appUserId: String,
ineligibleMessage: String): AppUser`, holding the body above unchanged. The three messages differ, so each service keeps a
one-expression private wrapper that passes its own message; all eight call sites and their position are unchanged. The
feature entitlement and both trial services no longer inject `AppUserService`; the policy service keeps it for `list`. Both
trial services keep `parseId` for organization ids. Owner choice: the refusal wording and the "who may hold a platform
subscription grant" decision belong to the subscription module, and `AppUserService` is a large `@RequestScoped` bean in
the user module, so no method was added there. No cycle: the guard depends only on `service.user.AppUserService`, which the
module already used.

Files changed (5 production files: 23 new lines; in the four services about 24 added and 48 removed):
- A `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionAccountGuard.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserSubscriptionPolicyService.kt` (slice 9 file)
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserFeatureEntitlementService.kt` (slice 9 and 11 file)
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionTrialService.kt` (slice 9 file)
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionTrialTransitionService.kt` (slice 9 file)
- M `src/test/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionAdminAccessTest.kt` (constructors; slice 9 file)
- M `src/test/kotlin/com/docuhyphen/app/api/service/subscription/PlatformUserFeatureEntitlementServiceTest.kt` (constructor; LF-only, kept)
- A `src/test/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionAccountEligibilityTest.kt` (4)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/subscription/PlatformSubscriptionAccountEligibilityHttpTest.kt` (2)

Tests added (all 6 passed on the original code before the production edit; the only later edit was the four service
constructors in the unit fixture):
- `PlatformSubscriptionAccountEligibilityTest` (unit, one table of the 8 methods with their refusal message, App
  Administrator signed in, fresh mocks per case): `not-an-id`, `""` and a UUID with a leading space give `Invalid app user ID
  format` with no lookup and no downstream or audit call; a random UUID and the short form `1-1-1-1-1` give `App user not
  found` after exactly one `getByIdWithPerson(UUID.fromString(value))`; temporary, application, and temporary application
  accounts give the method's own message after one lookup with no downstream or audit call; a registered account gets past
  the check (the next check's message where the request carries one: unknown plan code, `Personal is the required trial
  plan`, invalid trial end, seat capacity on a user conversion).
- `PlatformSubscriptionAccountEligibilityHttpTest` (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`,
  App Administrator caller): all 8 routes with an invalid id, an unknown id, a temporary account and an application account,
  each request also carrying an otherwise invalid body (32 requests): `400` with exactly `{"errorMessage": <message>,
  "reasonCode": null, "retryAfterSeconds": null}` and no new `audit_outbox` row. A registered account: `200` on both reads
  with `appUserId` and one audit row each, and on the six mutations `400` with the next check's message (`Unknown subscription
  plan code: UNKNOWN_PLAN`, `Change reason must be at most 1024 characters`, `Personal is the required trial plan`, `Invalid
  trial end; use an ISO-8601 UTC timestamp`, `Subscription does not hold the required paid trial plan`, `Seat capacity is only
  valid for an organization conversion`).

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Messages for invalid, unknown, temporary and application accounts on all 8 methods, and their order | `PlatformSubscriptionAccountEligibilityTest` (mutation-checked) |
| UUID parse semantics (`UUID.fromString` leniency, blank, whitespace) and one lookup with the parsed id | `PlatformSubscriptionAccountEligibilityTest` |
| No downstream call and no audit on refusal | `PlatformSubscriptionAccountEligibilityTest`, HTTP audit row counts |
| Account check before every other request check of the route | both new classes (eligible path) |
| `400` status and exact error body on all 8 routes; `200` reads for a registered account | `PlatformSubscriptionAccountEligibilityHttpTest` |
| DI of the new `@ApplicationScoped` bean (client proxy of `@RequestScoped` `AppUserService`), transactions, interceptors | `PlatformSubscriptionAccountEligibilityHttpTest`, `PlatformSubscriptionAdminAccessHttpTest`, `PlatformFeatureEntitlementReplacementHttpTest` + `package` Quarkus build |
| App Administrator gate before the account check, denial audits | `PlatformSubscriptionAdminAccessTest`, `PlatformSubscriptionAdminAccessHttpTest` |
| Feature entitlement replacement, reason limit and audit after the account lookup | `PlatformUserFeatureEntitlementServiceTest`, `PlatformFeatureEntitlementReplacementHttpTest` |
| Step-up annotations on trial mutations | `PlatformSubscriptionTrialServiceContractTest` |
| Resource mapping | `PlatformUserSubscriptionTrialResourceContractTest`, `PlatformUserSubscriptionPolicyResourceContractTest`, `PlatformUserFeatureEntitlementResourceContractTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=PlatformSubscriptionAccountEligibilityTest,PlatformSubscriptionAccountEligibilityHttpTest" test` on the
  original code: unit class `Tests run: 4, Failures: 0`; the HTTP class failed only on my fixture (`application.api_secret` was
  renamed to `api_secret_hash` in V29) and on the placeholder for the trial end message. After fixing both,
  `.\mvnw.cmd "-Dtest=PlatformSubscriptionAccountEligibilityHttpTest" test`: `Tests run: 2, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`.
- Baseline before edit (2:32 min) and rerun after edit (2:31 min), both `Tests run: 38, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=PlatformSubscriptionAccountEligibilityTest,PlatformSubscriptionAccountEligibilityHttpTest,PlatformSubscriptionAdminAccessTest,PlatformSubscriptionAdminAccessHttpTest,PlatformUserFeatureEntitlementServiceTest,PlatformFeatureEntitlementReplacementHttpTest,PlatformSubscriptionTrialServiceContractTest,PlatformUserSubscriptionTrialResourceContractTest,PlatformUserSubscriptionPolicyResourceContractTest,PlatformUserFeatureEntitlementResourceContractTest,RepositoryOwnershipContractTest" package`
- Mutation check with `.\mvnw.cmd "-Dtest=PlatformSubscriptionAccountEligibilityTest" test`: guard condition reduced to
  `!account.isTemporary` gave `Tests run: 4, Failures: 1`; file restored byte-identical (hash compared), rerun
  `Tests run: 4, Failures: 0`, `BUILD SUCCESS`.
- Proof (`$s = Get-ChildItem -Recurse src\main\kotlin\com\docuhyphen\app\api\service\subscription -Filter *.kt`), before -> after:
  `($s | Select-String -SimpleMatch 'isTemporary && ').Count` `4` -> `1` (`PlatformSubscriptionAccountGuard.kt:20`);
  `'getByIdWithPerson('` `5` -> `2` (the guard and `SubscriptionTrialRequestService.kt:118`, a requester lookup);
  `'App user not found'` `4` -> `1`; `'Invalid app user ID format'` `2` -> `1`; `'appUserService: AppUserService'` `5` -> `3`
  (the guard, `PlatformUserSubscriptionPolicyService` for `list`, `SubscriptionTrialRequestService`).
- `git diff --check -- src`: exit 0, no output besides Git's existing LF-to-CRLF warnings for LF-only test files. Production
  and new files are all-CRLF. `git status` differs from the snapshot only by the 3 new files (61 status lines); the other
  changed files were already in the uncommitted set and are in the write set.

Not verified: PERSONAL trial start, extend and conversion success paths over HTTP (the eligible probes stop at the next
check; the success path code is unchanged), full backend suite, frontend build. HTTP contract unchanged, so no frontend
impact. Industry-neutral check: `PlatformSubscriptionAccountGuard`, `requireRegisteredIndividualAccount`,
`ineligibleMessage`; test strings `platform-admin@process.test`, `account-...@process.test`,
`account-eligibility-...@process.test`, `Process Member`, `Process Service`, `key-...`, `secret-...`, `UNKNOWN_PLAN`,
`PROCESS_CAPABILITY`, `Synthetic change`, `Synthetic trial`, `Synthetic extension`, `Synthetic end`, `Synthetic conversion`,
`not-an-id`, `not-a-time`, `1-1-1-1-1`; no industry terms.

### Slice 14 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 13 files uncommitted (61 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0 (daemon running). Nothing committed.

Behavior traced (the recommended item from section 4): the Kotlin definition of "registered individual account"
(`!isTemporary && application == null`), inline in three places in two modules:
- `service/user/AppUserService.provisionSubscriptionIfRegistered` (line 100, `if (user.isTemporary || user.application != null) return`),
  reached from `AppUserService.create` (OAuth linking, SCIM, organization member creation, temporary Exchange recipients) on
  the account returned by `AppUserRepository.save`; a registered account gets `SubscriptionPolicyService.ensureUserPolicy(id)`,
  and a failure is logged as `WARN` and swallowed.
- `service/subscription/SelfServiceSubscriptionTrialRequestService.requireRegisteredUser` (line 81, same negated form), the
  first call of `create` (`@Transactional`, `POST /subscription-trial-requests`) and `current` (`GET
  /subscription-trial-requests/current`), before the organization billing check; refusal `ForbiddenException("Only registered
  users can request subscription trials")`, mapped to `403` by `SubscriptionTrialRequestResource`. The account comes from
  `AuthTokenContext.authToken.appUser`, loaded by `EndpointAuthorizationFilter` with `AppUserService.getById` (lazy
  `application`). The filter has no account-type check.
- `service/subscription/PlatformSubscriptionAccountGuard.requireRegisteredIndividualAccount` (line 20, `require`, slice 13),
  the 8 platform user routes, `400` with the caller's message.

Friction: one account-type rule, whose three copies must agree (accounts that are provisioned a policy, accounts a platform
administrator may administer, accounts that may request a trial), was written out three times in two shapes, and the
meaning of `application != null` (a service account) was implicit at every site. Neither the provisioning skip nor the
self-service refusal had any test. Decision on "a one-line boolean": kept, because the rule now has a name that can be
searched, it sits with the data it reads, and changing who counts as registered (for example also excluding deprovisioned
accounts) is one edit plus the JPQL noted below, instead of a regex hunt across modules.

Owner choice: a function on the `AppUser` entity, following the existing entity predicates
(`OrganizationTrustSuspension.isActive()`, `OrganizationTrustRelationship.includes`). A method on `SubscriptionPolicyService`
would have added an injection to the self-service service and the guard for a pure check over entity state. A function, not
a `val` with a getter, so neither kotlinx serialization nor Hibernate field access sees a new property (no Jackson in
`src\main\kotlin`).

Change: `fun isRegisteredIndividualAccount(): Boolean = !isTemporary && application == null` on `AppUser`. The three callers
use it (`if (!user.isRegisteredIndividualAccount())` twice, `require(account.isRegisteredIndividualAccount())`). Messages,
exception types, call positions and the short-circuit order (`isTemporary` read first, `application` only when the account
is not temporary) are unchanged. No interceptor, injection or bean boundary changed.

Files changed (4 production files: 2 lines added in `AppUser`, 1 line changed in each caller):
- M `src/main/kotlin/com/docuhyphen/app/api/model/entity/AppUser.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/user/AppUserService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/SelfServiceSubscriptionTrialRequestService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/subscription/PlatformSubscriptionAccountGuard.kt` (slice 13 file, untracked)
- A `src/test/kotlin/com/docuhyphen/app/api/service/user/AppUserServiceSubscriptionProvisioningTest.kt` (5; new directory)
- A `src/test/kotlin/com/docuhyphen/app/api/service/subscription/SelfServiceSubscriptionTrialRequestEligibilityTest.kt` (4)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/subscription/SubscriptionTrialRequestEligibilityHttpTest.kt` (2)

Tests added (all 11 passed on the original code before the production edit, first run, no later edit):
- `AppUserServiceSubscriptionProvisioningTest` (unit, `AppUserService` with 11 mocks and `AuthTokenContext()`): `create` of a
  registered account returns the saved account and calls `ensureUserPolicy(id)` once; temporary, application and temporary
  application accounts give no policy call; the decision uses the account returned by `save` (registered input saved as
  temporary gives no call, application input saved as registered gives one call with the saved id); a throwing
  `ensureUserPolicy` does not fail `create`; `provisionSubscriptionIfRegistered` called directly follows the same rule and
  does not touch the repository.
- `SelfServiceSubscriptionTrialRequestEligibilityTest` (unit): no account in the token gives `UnauthorizedException("Authentication
  is required")` on `create` and `current` with no other call; temporary, application and temporary application accounts, with
  and without an active organization, give `ForbiddenException("Only registered users can request subscription trials")` with
  no authorization, request service or audit call; a registered account reads `current(USER, id)` and creates
  `create(USER, id, id, "Synthetic note")` with the exact `SUBSCRIPTION_TRIAL_REQUEST_CREATE` `SUCCESS` emit.
- `SubscriptionTrialRequestEligibilityHttpTest` (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`,
  accounts inserted by SQL and signed in with `InformationRequestSignedInCaller.signIn`): temporary, application and temporary
  application callers get `403` with exactly `{"errorMessage": "Only registered users can request subscription trials",
  "reasonCode": null, "retryAfterSeconds": null}` on `GET /subscription-trial-requests/current` and `POST
  /subscription-trial-requests`, and leave no `subscription_trial_request` row and no `audit_outbox` row; a registered caller
  gets `200` with `eligible: true`, then `201` with `status: PENDING` and one stored request.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Provisioning skip for temporary and application accounts, provisioning for registered ones, decided on the saved account, failure swallowed | `AppUserServiceSubscriptionProvisioningTest` (mutation-checked) |
| Self-service refusal type, message and position (before authorization, request service and audit), unauthenticated case | `SelfServiceSubscriptionTrialRequestEligibilityTest` (mutation-checked) |
| `403` status and exact body on both self-service routes; no row written; registered `200` / `201` | `SubscriptionTrialRequestEligibilityHttpTest` |
| The entity function on Hibernate-enhanced entities with a lazy `application` loaded from the database (token path and `getByIdWithPerson` path) | `SubscriptionTrialRequestEligibilityHttpTest`, `PlatformSubscriptionAccountEligibilityHttpTest` |
| Platform guard messages, order and `400` bodies on the 8 platform user routes | `PlatformSubscriptionAccountEligibilityTest` (mutation-checked), `PlatformSubscriptionAccountEligibilityHttpTest` |
| Entity mapping and DI unchanged | `package` Quarkus build |
| Gates and services that construct the guard | `PlatformSubscriptionAdminAccessTest`, `PlatformUserFeatureEntitlementServiceTest` |
| Self-service resource mapping | `SubscriptionTrialRequestResourceContractTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=AppUserServiceSubscriptionProvisioningTest,SelfServiceSubscriptionTrialRequestEligibilityTest,SubscriptionTrialRequestEligibilityHttpTest" test`
  on original code: `Tests run: 11, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Baseline before edit (2:54 min) and rerun after edit (2:45 min), both `Tests run: 38, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=AppUserServiceSubscriptionProvisioningTest,SelfServiceSubscriptionTrialRequestEligibilityTest,SubscriptionTrialRequestEligibilityHttpTest,PlatformSubscriptionAccountEligibilityTest,PlatformSubscriptionAccountEligibilityHttpTest,PlatformSubscriptionAdminAccessTest,PlatformUserFeatureEntitlementServiceTest,SubscriptionTrialRequestResourceContractTest,RepositoryOwnershipContractTest" package`
- Mutation check with the three unit classes (`test`): the entity function reduced to `!isTemporary` gave `Tests run: 13,
  Failures: 4` (one in each caller's class, two in the provisioning class); file restored byte-identical (hash compared),
  rerun `Tests run: 13, Failures: 0`, `BUILD SUCCESS`.
- Proof (`Get-ChildItem -Recurse src\main\kotlin -Filter *.kt | Select-String -Pattern 'isTemporary (&&|\|\|) !?\w*\.?application'`),
  before -> after: `PlatformSubscriptionAccountGuard.kt:20`, `SelfServiceSubscriptionTrialRequestService.kt:81`,
  `AppUserService.kt:100` (3) -> `AppUser.kt:112` (1, the definition). `isRegisteredIndividualAccount()` callers: the three
  former sites. The only other matches of `application IS NULL` / `.application == null` in `src\main\kotlin` are the two
  JPQL strings in `AppUserRepository` (116, 135).
- `git diff --check -- src`: exit 0, no output besides Git's existing LF-to-CRLF warnings for LF-only test files. All touched
  and new files are CRLF-only with no trailing whitespace. `git status` differs from the snapshot only by the 3 modified
  production files and the 3 new test files (67 status lines); the guard was already untracked.

Not verified: provisioning through each real `create` caller (OAuth linking, SCIM, organization member creation, temporary
Exchange recipients) over HTTP (the unit class covers the rule, and the entity function runs on enhanced entities in both
HTTP classes), self-service trial requests with an active organization over HTTP (unit level only), full backend suite,
frontend build. HTTP contract unchanged, so no frontend impact. Industry-neutral check: `isRegisteredIndividualAccount`; test
strings `Synthetic note`, `Synthetic failure`, `provisioning-...@process.test`, `trial-requester-...@process.test`,
`trial-request-...@process.test`, `Process Member`, `Process Service`, `key-...`, `secret-...`; no industry terms.

### Slice 15 (outcome READY)

Starting revision: `c47c1f49978d3c44572c7cb489892e7a35a15cdc`, with the slice 1 to 14 files uncommitted (67 status lines
including this file). OpenJDK 25.0.5, Docker 26.0.0 (daemon running, `docker info` checked). Nothing committed.

Behavior traced (the recommended item from section 4): the platform user list and its total.
`GET /platform/users/subscription-policies` (`PlatformUserSubscriptionPolicyResourceOperations.list`: `query`, `limit`,
`offset`, `X-Request-Id`) to `resource/user/PlatformUserSubscriptionPolicyResource.list` (thin: default limit 50, offset 0,
`IllegalArgumentException` to `400`, `ForbiddenException` to `403`) to `service/subscription/PlatformUserSubscriptionPolicyService.list`
(App Administrator gate, `limit in 1..100`, `offset >= 0`, query at most 100 characters; page from
`AppUserService.findForSubscriptionAdministration`, `findUserPolicies`, `ensureUserPolicy` for each listed account without a
policy, `total` from `AppUserService.countForSubscriptionAdministration`, then the `PLATFORM_USER_SUBSCRIPTION_POLICY_LIST`
`SUCCESS` emit with `total` and `returned`). Both `AppUserService` methods are one-line delegates to
`repository/user/AppUserRepository` (lines 111-128 and 130-144 before the change).

Friction confirmed: the two JPQL builders each held their own copy of the same filter: search normalization
(`query?.trim()?.lowercase()?.takeIf { it.isNotBlank() }`), the eligibility clause `a.isTemporary = false AND a.application IS
NULL` (the JPQL form of `AppUser.isRegisteredIndividualAccount()`), the search clause on email, first name and last name, and
the `"%$it%"` binding. A change to either rule had to be made twice, and a drift would make `total` disagree with the page and
make listing provision policies for a different set than the one counted. No test ran either query. Decision on "two short
builders": kept, because the page and its total must always describe the same set, and the shared builder makes that
structural instead of a matter of keeping two strings equal. A private helper in the same repository adds no class and no
module dependency.

Change: new `private fun <T> subscriptionAdministrationQuery(select, query, orderBy: String?, resultClass: Class<T>):
TypedQuery<T>` in `AppUserRepository` owns the normalization, the eligibility and search clauses and the parameter binding. The
public methods pass only what must differ: `SELECT a FROM AppUser a LEFT JOIN FETCH a.person p` with `ORDER BY LOWER(a.email)`
and paging, or `SELECT COUNT(a) FROM AppUser a LEFT JOIN a.person p` with no ordering and `singleResult`. The generated JPQL is
unchanged apart from whitespace (the count string lost a trailing space). `%` and `_` stay unescaped. Signatures and callers
unchanged.

Files changed (1 production file: 30 lines added, 20 removed):
- M `src/main/kotlin/com/docuhyphen/app/api/repository/user/AppUserRepository.kt`
- A `src/test/kotlin/com/docuhyphen/app/api/resource/user/PlatformUserSubscriptionPolicyListHttpTest.kt` (4)

Tests added (`@QuarkusTest`, Testcontainers via `DocumentVersionStoragePostgreSQLResource`, App Administrator caller; all 4
passed on the original code on the first run). Each test inserts its own accounts whose emails or names carry a random
12-character token, so `total` and `items` can be asserted in the shared container: registered `list-<t>-alpha` (with a stored
`PERSONAL` policy), `given-...` (first name `Given<T>`), `family-...` (last name `Family<T>`), `List-<T>-Beta@Process.Test` (no
person row), `list-<t>-inactive` (`is_active = FALSE`), and temporary, application and temporary application accounts whose
email and names all carry the token.
- Search: token, upper case token and padded token give the five registered accounts in `LOWER(email)` order with `total` 5;
  email fragment, first name, last name and mixed case email each give exactly one; `<t>-al_ha` and `<t>%beta` match (unescaped
  wildcards); the ineligible accounts are never listed or counted. Exact response keys (`total`, `limit`, `offset`, `items`)
  and the 12 item keys; `displayName` `Process Member`, and `null` for the account without a person.
- Paging: `limit` 2 at offsets 0, 2, 4, 5 and 10 gives the expected slices with `total` 5; no `limit` gives 50; the LIST audit
  rows carry `total`/`returned` `5/2`, `5/2`, `5/1`, `5/0`, `5/0`, `5/5`.
- Blank query: absent, `""` and `"   "` each give `total` equal to `SELECT count(*) FROM app_user WHERE is_temporary = FALSE
  AND application_id IS NULL` and the first 100 emails in `lower(email)` order.
- Provisioning: after one list call each of the five listed accounts has exactly one policy row whose `plan_code` is the item
  `planCode`; the stored `PERSONAL` policy is returned unchanged (same id); the ineligible accounts have none; one LIST audit
  row `5/5`.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Eligible set (temporary, application, temporary application excluded; inactive and person-less accounts included) for page and total | `PlatformUserSubscriptionPolicyListHttpTest` (mutation-checked) |
| Search normalization (trim, case), fields searched, unescaped `%` and `_`, blank means no filter | `PlatformUserSubscriptionPolicyListHttpTest` (mutation-checked) |
| Order, `limit`/`offset` paging, default limit, `total` independent of paging | `PlatformUserSubscriptionPolicyListHttpTest` |
| `200` response keys and item keys, null `displayName` | `PlatformUserSubscriptionPolicyListHttpTest` |
| Provisioning of listed accounts only; existing policy kept | `PlatformUserSubscriptionPolicyListHttpTest` |
| Audit `total` / `returned` | `PlatformUserSubscriptionPolicyListHttpTest` |
| Gate, validation messages, denial audit of `list` | `PlatformSubscriptionAdminAccessTest`, `PlatformSubscriptionAdminAccessHttpTest` |
| Route annotation | `PlatformUserSubscriptionPolicyResourceContractTest` |
| Other users of `AppUserService` / platform user routes unaffected | `AppUserServiceSubscriptionProvisioningTest`, `PlatformSubscriptionAccountEligibilityTest`, `PlatformSubscriptionAccountEligibilityHttpTest` |
| Repository ownership, DI, Hibernate query validation at runtime | `RepositoryOwnershipContractTest`, `package` Quarkus build, the HTTP class |

Commands and results:
- `.\mvnw.cmd "-Dtest=PlatformUserSubscriptionPolicyListHttpTest" test` on original code: `Tests run: 4, Failures: 0, Errors: 0,
  Skipped: 0`, `BUILD SUCCESS`.
- Baseline before edit (3:07 min) and rerun after edit (2:57 min), both `Tests run: 23, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`:
  `.\mvnw.cmd "-Dtest=PlatformUserSubscriptionPolicyListHttpTest,PlatformUserSubscriptionPolicyResourceContractTest,PlatformSubscriptionAdminAccessTest,PlatformSubscriptionAdminAccessHttpTest,PlatformSubscriptionAccountEligibilityTest,PlatformSubscriptionAccountEligibilityHttpTest,AppUserServiceSubscriptionProvisioningTest,RepositoryOwnershipContractTest" package`
- Mutation checks with `.\mvnw.cmd "-Dtest=PlatformUserSubscriptionPolicyListHttpTest" test`, one at a time on the shared
  builder: dropping ` AND a.application IS NULL` gave `Tests run: 4, Failures: 4`; dropping ` OR LOWER(p.lastName) LIKE :query`
  gave `Tests run: 4, Failures: 3`; file restored byte-identical (hash compared), rerun `Tests run: 4, Failures: 0`, `BUILD SUCCESS`.
- Proof (`Select-String -Path src\main\kotlin\com\docuhyphen\app\api\repository\user\AppUserRepository.kt -SimpleMatch <s>`),
  count before -> after: `a.isTemporary = false AND a.application IS NULL` `2` -> `1` (line 144); `LOWER(p.lastName) LIKE :query`
  `2` -> `1` (147); `trim()?.lowercase()?.takeIf` `2` -> `1` (141); `setParameter("query", "%$it%")` `2` -> `1` (152).
- `git diff --check -- src`: exit 0, no output besides Git's existing LF-to-CRLF warnings for LF-only test files. Both touched
  files are CRLF-only with no trailing whitespace. `git status` differs from the snapshot only by the two write-set entries
  (69 status lines).

Not verified: generated SQL text (Hibernate log not inspected; only results compared), search with non-ASCII input (Kotlin
`lowercase()` against PostgreSQL `lower()` may differ outside ASCII; unchanged code), full backend suite, frontend build. HTTP
contract unchanged, so no frontend impact. Industry-neutral check: `subscriptionAdministrationQuery`; test strings
`list-...@process.test`, `List-...-Beta@Process.Test`, `given-...`, `family-...`, `Given...`, `Family...`, `Process Member`,
`Process Service`, `Synthetic policy`, `key-...`, `secret-...`; no industry terms.

### Slice 16 (outcome READY; section 4 item 1 ended NO CHANGE, the adjacent behavior was changed)

Starting revision: `0e1963fe226bff8a59ff87e49ebfc3fefa6108e4` ("BE CHUNK refactor", child of `c47c1f49`): slices 1 to 15 are now
committed. `git status` had 427 entries: ` M src/main/resources/email-templates/email-header.ftl` (not touched) and 426
`web-app/` and `website/` entries; nothing under `src/main/kotlin` or `src/test`. OpenJDK 25.0.5, Docker 26.0.0 (Docker Desktop
had to be started). Nothing committed.

Behavior 1 traced (section 4 item 1): sign-up provisioning. `POST /auth/sign-up/completion` (and the confirmation-link
completion) reach `SignUpService.completeSignUp` (`@Transactional(dontRollbackOn = [SignUpVerificationRejectedException])`) or
`completeSignUpViaToken` (`@Transactional`), both calling private `finalizeSignUp`: sign-up row `VERIFIED`, hash, then either
upgrade the account from `AppUserLookupService.findTemporaryByEmail` (seat check, `isTemporary = false`,
`AppUserRecordService.update`) or `AppUserRecordService.create` a new one; then, each in its own `runCatching` with a `WARN` on
the masked email: contacts seeding, `subscriptionPolicyService.ensureUserPolicy(savedUser.id)` (line 403), INTERNAL link, App
Administrator notification; then the after-commit follow-up. Checks from section 4:
(a) `findTemporaryByEmail` filters only `isTemporary = true`. The schema allows `app_user.application_id` on any row (V1), no
Kotlin production code assigns `AppUser.application`, but SQL (legacy data, the slice 13/14 fixtures) can. For such a row sign-up
provisions a policy today, while `AppUserService.provisionSubscriptionIfRegistered` (`isRegisteredIndividualAccount()`) would skip
it, so routing sign-up through it is a behavior change (read from code, not run). (b) Order of side effects would be kept by
calling at the same position. (c) The log would change from the masked email to the account id. (d) `AppUserService` is a
12-dependency `@RequestScoped` bean; `AppUserRecordService` was introduced in `926a23b6` only to replace a direct repository
import. The only exact-preserving alternative (an unconditional shared helper) shares two lines of error handling, keeps the
divergent eligibility and swaps a subscription dependency for `AppUserService`. Not justified: NO CHANGE for item 1; moved to
the approval list in section 4.

Behavior 2 traced (adjacent: the next side effect in `finalizeSignUp`): the password sign-in (INTERNAL) identity link.
`SignUpService.createInternalIdpLink` (private, lines 451-467, inside `runCatching` at line 412) and
`OAuthUserLinkingService.ensureInternalLink` (`@Transactional`, lines 202-218; only caller `UserIdentityProviderService.linkedProviders`,
`GET /auth/identity-providers`, when the account has a password) had the same body: look up
`(INTERNAL, appUser.id.toString())`, return if found, else build `IdentityProviderLink(appUser, INTERNAL, appUser.id.toString(),
appUser.email)` and `IdentityProviderLinkService.create` it. Only the `INFO` text differed (`Created INTERNAL IDP link for user={}`
vs `Backfilled INTERNAL IDP link for existing user={}`).

Friction: the rule "an account's password sign-in link is keyed by the account id, carries its email, and exists at most once"
was built twice in `auth`, outside the `identity` module that owns `IdentityProviderLink`, and neither path had a test (no
`identity_provider_link` or `ensureInternalLink` in `src\test`).

Change: new `fun ensureInternalLink(appUser: AppUser): Boolean` on `service/identity/IdentityProviderLinkService` (lookup, `false`
when present, otherwise create the link and return `true`). Both auth methods call it and write their own `INFO` line only when it
returns `true`. No annotation, injection or bean scope changed: `IdentityProviderLinkService` has no interceptors and both callers
already injected it; `@Transactional` stays on `OAuthUserLinkingService.ensureInternalLink`; the sign-up call stays private inside
the same `runCatching` at the same position.

Files changed (3 production files: 19 lines added in the identity service; 3 added and 12 removed in each auth service):
- M `src/main/kotlin/com/docuhyphen/app/api/service/identity/IdentityProviderLinkService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/SignUpService.kt` (UTF-8 BOM kept)
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingService.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingServiceTest.kt` (2; LF-only, kept)
- M `src/test/kotlin/com/docuhyphen/app/api/service/auth/SignUpCompletionIntegrationTest.kt` (4; LF-only, kept)
- A `src/test/kotlin/com/docuhyphen/app/api/service/identity/IdentityProviderLinkServiceTest.kt` (2)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/identity/IdentityProviderLinkedProvidersHttpTest.kt` (3; new directory)

Tests added (the 9 caller-level tests passed on the original code on the first run; `IdentityProviderLinkServiceTest` tests the
new method and was written after the edit):
- `OAuthUserLinkingServiceTest`: no link gives exactly one lookup `(INTERNAL, id)` and one `save` of a link with the same account,
  `INTERNAL`, the id as subject and the account email, nothing else; an existing link gives the lookup only and is not changed.
- `SignUpCompletionIntegrationTest` (`@QuarkusTest`, `AuthPostgreSQLResource`): sign-up of a new address and of an invited
  temporary account each leave exactly `INTERNAL|<account id>|<email>`; an existing INTERNAL link of the temporary account (inserted
  by SQL with another email) is kept as the only row; with `IdentityProviderLinkRepository` replaced by `QuarkusMock` and `save`
  throwing, sign-up still returns the account, the sign-up row is `VERIFIED`, one registered account, no link row.
- `IdentityProviderLinkedProvidersHttpTest` (`@QuarkusTest`, `DocumentVersionStoragePostgreSQLResource`, accounts inserted by SQL,
  signed in with `InformationRequestSignedInCaller.signIn`): a password account gets `200` with exactly one item whose keys are
  `provider`, `externalEmail`, `createdDate` (`INTERNAL`, its email) on two calls, and one stored row; an account without a
  password gets `[]` and no row; an existing link is returned unchanged as the only row.
- `IdentityProviderLinkServiceTest`: `true` after a lookup that finds nothing, then `save` (in that order, nothing else); `false`
  and no `save` when a link exists.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Sign-up (new address and upgraded temporary account) leaves exactly one INTERNAL link with the account, its id as subject, its email | `SignUpCompletionIntegrationTest` |
| An existing INTERNAL link is never duplicated or changed (sign-up, provider list) | `SignUpCompletionIntegrationTest`, `IdentityProviderLinkedProvidersHttpTest`, `OAuthUserLinkingServiceTest` |
| A link failure does not undo sign-up; no new interceptor between sign-up and the link write | `SignUpCompletionIntegrationTest` (mutation-checked) |
| `GET /auth/identity-providers`: `200`, item keys and values, backfill once, none without a password | `IdentityProviderLinkedProvidersHttpTest` |
| Exact repository calls of the backfill path | `OAuthUserLinkingServiceTest`, `IdentityProviderLinkServiceTest` (mutation-checked) |
| Other sign-up behavior (budgets, concurrency, link completion, rollback, email failure) | `SignUpCompletionIntegrationTest`, `SignUpAbuseControlIntegrationTest`, `ExchangeNewUserAccessPermutationTest` |
| OAuth linking | `OAuthUserLinkingServiceTest` |
| DI, transactions, interceptors on the real beans | the three `@QuarkusTest` classes + `package` Quarkus build |
| Repository ownership | `RepositoryOwnershipContractTest` |
| Side-effect order, annotations, log texts | diff review; `Created INTERNAL IDP link` / `Backfilled INTERNAL IDP link` / link failure `WARN` counts `16` / `2` / `1` in the baseline and the post-change log |

Commands and results:
- `.\mvnw.cmd "-Dtest=OAuthUserLinkingServiceTest,SignUpCompletionIntegrationTest,IdentityProviderLinkedProvidersHttpTest" test`
  on original code: `Tests run: 29, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS` (3 + 18 + 8).
- Baseline before edit (3:42 min, `Tests run: 57`) and rerun after edit with `IdentityProviderLinkServiceTest` added (3:43 min,
  `Tests run: 59`), both `Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`, no Kotlin warnings:
  `.\mvnw.cmd "-Dtest=SignUpCompletionIntegrationTest,SignUpAbuseControlIntegrationTest,OAuthUserLinkingServiceTest,ExchangeNewUserAccessPermutationTest,RepositoryOwnershipContractTest,IdentityProviderLinkedProvidersHttpTest,IdentityProviderLinkServiceTest" package`
- Mutation checks, one at a time, file restored byte-identical (hash compared) after each: `@Transactional` added to the new
  method gave `SignUpCompletionIntegrationTest` `Tests run: 18, Failures: 0, Errors: 1` (the link failure test:
  `IllegalStateException: Syncs are not allowed to be registered when the transaction is in state 1`); the lookup result ignored
  (always create) gave `OAuthUserLinkingServiceTest,IdentityProviderLinkServiceTest` `Tests run: 10, Failures: 2`. Rerun of those
  two classes afterwards: `Tests run: 10, Failures: 0`, `BUILD SUCCESS`.
- Proof (`$f = Get-ChildItem -Recurse src\main\kotlin -Filter *.kt`), before -> after:
  `$f | Select-String -SimpleMatch 'this.provider = IdentityProviderType.INTERNAL'` `OAuthUserLinkingService.kt:212`,
  `SignUpService.kt:461` -> `IdentityProviderLinkService.kt:35`;
  `'IdentityProviderType.INTERNAL, appUser.id.toString()'` `OAuthUserLinkingService.kt:206`, `:243`, `SignUpService.kt:455` ->
  `OAuthUserLinkingService.kt:234` (the generic `createLink` in `unlinkProvider`), `IdentityProviderLinkService.kt:27`;
  `-Pattern 'IdentityProviderLink\(\)\.apply'` 4 -> 3 (the two OAuth provider links at `OAuthUserLinkingService.kt:138`, `:186`
  and the identity service).
- `git diff --check -- src`: exit 0, no output besides Git's LF-to-CRLF warnings for the LF-only test files and the untouched
  `email-header.ftl`. New files are CRLF-only, no trailing whitespace. `git status` has 434 entries: the 427 snapshot entries plus
  the 7 write-set entries above (plus this file).

Not verified: the application-bound temporary account case of behavior 1 at runtime (read from code only), OAuth callback and
password setup paths (they use the generic `createLink`, unchanged), full backend suite, frontend build. HTTP contract unchanged,
so no frontend impact. Industry-neutral check: `ensureInternalLink`; test strings `member@process.test`,
`linked-providers-...@process.test`, `earlier-...`, `earlier@example.com`, `synthetic-password-hash`, `synthetic-salt`,
`Synthetic link failure`, `sign-up-...@example.test`; no industry terms.

### Slice 17 (outcome READY)

Starting revision: `7474a0cd5ad9e6280b61007afe64b78abde8c9fc` ("Add the new logo to the web app"; slices 1 to 15 are in `0e1963fe`).
`git status` had 10 entries: this file, ` M src/main/resources/email-templates/email-header.ftl` (not touched) and the 8 slice 16
entries (uncommitted; the two new slice 16 test files are staged as `A `). OpenJDK 25.0.5, Docker 26.0.0 (daemon running).
Nothing committed.

Behavior traced (the recommended item from section 4): the last two builders of the password sign-in (INTERNAL) link.
- `POST /auth/identity-providers/internal/password-setup`: `IdentityProviderResource.setupPassword` (thin) to
  `UserIdentityProviderService.setupPassword` (required fields, match, strength, step-up, current password when one exists) to
  `AppUserCredentialService.setPassword` (`@Transactional`: `getById` or `User was not found`, salt and hash, `update`, then
  `OAuthUserLinkingService.createLink(appUser, IdentityProviderType.INTERNAL, appUser.id.toString(), appUser.email)`, then
  `deleteAllRefreshTokensForUser` and `revokeAllUserSessions` with `SECURITY_POLICY`, then `INFO Password credential updated`).
- `DELETE /auth/identity-providers/{provider}`: `IdentityProviderResource.unlinkProvider` (thin; `IllegalStateException` to `409`)
  to `UserIdentityProviderService.unlinkProvider` (step-up) to `OAuthUserLinkingService.unlinkProvider` (`@Transactional`:
  `findAllByAppUserId`, `Cannot unlink the last identity provider` when at most one link, for an external provider the
  password-setup refusal or, when the account has a password and no INTERNAL link, a self-invoked `createLink(appUser, INTERNAL,
  appUser.id.toString(), appUser.email)`, then the delete, password clearing only for INTERNAL, `INFO Unlinked provider`).
- For `INTERNAL`, `createLink` is lookup `(INTERNAL, subject)`, `WARN IDP link already exists for provider=INTERNAL` and return
  when found, skip the external-provider conflict check (only for `INTERNAL`), build the link, `IdentityProviderLinkService.create`,
  `INFO Created IDP link for user={} provider=INTERNAL`. That is exactly `IdentityProviderLinkService.ensureInternalLink`
  (slice 16) plus the two log lines.

Checks from section 4: (a) neither call sits in a `runCatching`, so any exception ends the request either way; the joined
`@Transactional` of `createLink` only marked rollback-only a transaction the caller's interceptor rolls back anyway (run-verified
both routes: `500` and nothing persisted, before and after). (b) Equivalent only for `INTERNAL`; the external callers
(`OAuthCallbackService` 214, `OAuthLinkConfirmationService` 94) keep `createLink`. (c) Log texts kept in the callers; counts
identical in the baseline and post-change `package` logs (4 `Created IDP link ... provider=INTERNAL`, 3 `IDP link already exists
for provider=INTERNAL`, 2 `Backfilled`), but the logger category of the two `setPassword` lines changed from
`OAuthUserLinkingService` to `AppUserCredentialService`. (d) Order in `setPassword` unchanged and pinned with `inOrder`.

Friction: the INTERNAL key convention (account id as subject, account email) that slice 16 gave to the identity module was still
spelled in two `auth` callers through the generic `createLink`; `AppUserCredentialService` injected the `@RequestScoped` OAuth
linking service only for that call; `unlinkProvider` self-invoked a public `@Transactional` method. Neither path had a test.

Change: both callers call `identityProviderLinkService.ensureInternalLink(appUser)` at the same position and log `INFO Created IDP
link for user={} provider={}` when it returns `true`, otherwise `WARN IDP link already exists for provider={}`.
`AppUserCredentialService` replaces its `oauthUserLinkingService: OAuthUserLinkingService` constructor parameter with
`identityProviderLinkService: IdentityProviderLinkService` (same position). No annotation changed; `createLink` is unchanged and
now has only its two external callers (`OAuthCallbackService`, `OAuthLinkConfirmationService`).

Files changed (2 production files: about 20 lines added and 8 removed):
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/AppUserCredentialService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingService.kt` (slice 16 file)
- M `src/test/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingServiceTest.kt` (5; slice 16 file, LF-only, kept)
- A `src/test/kotlin/com/docuhyphen/app/api/service/auth/AppUserCredentialServiceTest.kt` (4)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/identity/IdentityProviderPasswordLinkHttpTest.kt` (5)

Tests added (all 14 passed on the original code on the first run; the only later edit was the `AppUserCredentialService`
constructor in `AppUserCredentialServiceTest`):
- `OAuthUserLinkingServiceTest` (real `IdentityProviderLinkService` over a mocked repository): unlinking `GOOGLE` from a password
  account with `GOOGLE` and `MICROSOFT` links gives `findAllByAppUserId`, the `(INTERNAL, id)` lookup, `save` of a link with the same
  account, `INTERNAL`, the id and the email, then the delete (`inOrder`, `verifyNoMoreInteractions`, no `AppUserService` call); a
  link found by the account key is kept (no `save`); an INTERNAL link in the account's links skips the lookup; a failing `save`
  propagates and nothing is deleted; the last-provider and password-setup refusals touch only `findAllByAppUserId`.
- `AppUserCredentialServiceTest`: `getById`, salt, hash, `update`, link lookup, `save`, refresh token deletion and session
  revocation in that order with nothing else, the link fields and the account fields; an existing link is kept and both revocations
  still run; a failing `save` propagates before either revocation; an unknown account gives `User was not found` with no other call.
- `IdentityProviderPasswordLinkHttpTest` (`@QuarkusTest`, `DocumentVersionStoragePostgreSQLResource`, accounts and links inserted by
  SQL, `InformationRequestSignedInCaller.signIn`): first password setup gives `200` with an empty body and exactly
  `INTERNAL|<id>|<email>`; a second setup (new sign-in, current password) gives `200`, the same single link row (same id) and a new
  hash; with `IdentityProviderLinkRepository` replaced by `QuarkusMock` and `save` throwing, setup gives `500` with exactly
  `{"errorMessage": "Failed to set up password", "reasonCode": null, "retryAfterSeconds": null}` and the stored password stays
  `null` (rolled back); `DELETE /auth/identity-providers/google` gives `200`, removes `GOOGLE`, keeps `MICROSOFT` and adds
  `INTERNAL|<id>|<email>`; one external link gives `409` `Cannot unlink the last identity provider`, no password gives `409` with
  the password-setup message, links unchanged; a failing `save` during unlink gives `500` `Failed to unlink provider` and no delete.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Password setup: one INTERNAL link with the account, its id, its email; kept on a later setup | `IdentityProviderPasswordLinkHttpTest`, `AppUserCredentialServiceTest` |
| Order in `setPassword` (update, link, refresh tokens, sessions); link failure stops before revocation | `AppUserCredentialServiceTest` (mutation-checked) |
| Unlink: INTERNAL link created before the delete, kept when present, refusals without link writes | `OAuthUserLinkingServiceTest` (mutation-checked), `IdentityProviderPasswordLinkHttpTest` |
| `200` empty bodies, `409` and `500` exact error bodies on both routes | `IdentityProviderPasswordLinkHttpTest` |
| A link failure still ends the request and rolls back (no new interceptor boundary issue) | `IdentityProviderPasswordLinkHttpTest` (password `null`, no delete) |
| DI of `IdentityProviderLinkService` into `AppUserCredentialService`, transactions on the real beans | `IdentityProviderPasswordLinkHttpTest` + `package` Quarkus build |
| Other INTERNAL link paths (backfill on provider list, owner method) | `IdentityProviderLinkedProvidersHttpTest`, `IdentityProviderLinkServiceTest`, `OAuthUserLinkingServiceTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |
| Log texts and counts | baseline vs post-change `package` log comparison (category change noted above) |

Commands and results:
- `.\mvnw.cmd "-Dtest=OAuthUserLinkingServiceTest,AppUserCredentialServiceTest,IdentityProviderPasswordLinkHttpTest" test` on the
  original code: `Tests run: 22, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS` (13 + 4 + 5).
- Baseline before edit (2:34 min) and rerun after edit (2:14 min), both `Tests run: 29, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`, no Kotlin warnings:
  `.\mvnw.cmd "-Dtest=OAuthUserLinkingServiceTest,AppUserCredentialServiceTest,IdentityProviderPasswordLinkHttpTest,IdentityProviderLinkedProvidersHttpTest,IdentityProviderLinkServiceTest,RepositoryOwnershipContractTest" package`
- Mutation check with `.\mvnw.cmd "-Dtest=OAuthUserLinkingServiceTest,AppUserCredentialServiceTest" test`: in both production files
  `if (identityProviderLinkService.ensureInternalLink(appUser))` replaced by `if (true)` (this also hit the slice 16 backfill
  `if`) gave `Tests run: 17, Failures: 8` (3 in `AppUserCredentialServiceTest`; 5 in `OAuthUserLinkingServiceTest`, 3 unlink and
  2 backfill); files restored byte-identical (hash compared), rerun `Tests run: 17, Failures: 0`, `BUILD SUCCESS`.
- Proof (`$f = Get-ChildItem -Recurse src\main\kotlin -Filter *.kt`), before -> after:
  `$f | Select-String -SimpleMatch 'IdentityProviderType.INTERNAL, appUser.id.toString()'` `OAuthUserLinkingService.kt:234`,
  `IdentityProviderLinkService.kt:27` -> `IdentityProviderLinkService.kt:27`;
  `$f | Select-String -SimpleMatch 'IdentityProviderType.INTERNAL,'` `AppUserCredentialService.kt:39`, `OAuthUserLinkingService.kt:234`,
  `SignInService.kt:74` (a policy check), `IdentityProviderLinkService.kt:27` -> `SignInService.kt:74`, `IdentityProviderLinkService.kt:27`;
  `$f | Select-String -Pattern 'createLink\('` 5 -> 3 (`OAuthCallbackService.kt:214`, `OAuthLinkConfirmationService.kt:94`, the
  definition); `'oauthUserLinkingService'` in `AppUserCredentialService.kt` `2` -> `0`.
- `git diff --check -- src`: exit 0, no output besides Git's LF-to-CRLF warnings for LF-only test files and the untouched
  `email-header.ftl`. Production and new files are CRLF-only, no BOM, no trailing whitespace. `git status` after: the 10 snapshot
  entries plus ` M AppUserCredentialService.kt` and the two new test files (`??`), and two entries this session did not create or
  touch, which appeared during it: ` M web-app/src/app/components/app-logo/AppLogoStyles.tsx` and `?? website/PLAN.md` (14 lines).

Not verified: the OAuth callback and link confirmation paths (they keep `createLink`, unchanged), an `IllegalStateException`
from link persistence during unlink (read from code: it would map to `409`, see section 3), full backend suite, frontend build.
HTTP contract unchanged, so no frontend impact. Industry-neutral check: no new production identifiers; test strings
`password-link-...@process.test`, `member@process.test`, `Synthetic-Passw0rd!`, `Another-Synthetic-Passw0rd!`,
`synthetic-password-hash`, `synthetic-salt`, `Synthetic link failure`, `google-...`, `microsoft-...`, plus the existing
`user@example.com` and `earlier@example.com`; no industry terms.

### Slice 18 (outcome READY)

Starting revision: `a6b5b1761b25094c554c499c7f547071a5fa3307` ("BE CHUNK refactor and website update"). `git status` had 2
entries: ` M REFACTORING-HANDOFF.md` and `?? website/PLAN.md` (not touched). OpenJDK 25.0.5, Docker 26.0.0. Nothing
committed.

Behavior traced (the recommended item from section 4): "an account holds at most one external sign-in provider".
`POST /auth/identity-providers/link/initiation` (`IdentityProviderResource.initiateLinking`, thin,
`ExternalProviderAlreadyLinkedException` to `409`) to `service/identity/UserIdentityProviderService.initiateLinking`;
`service/auth/OAuthUserLinkingService.linkOrCreateUser` (OAuth sign-in of an existing account by email, after
`requireSignInEligible`) and `createLink` (`OAuthCallbackService` link flow, which turns the exception into an
`OAUTH_PROVIDER_CONFLICT` redirect with a `DENY` audit, and `OAuthLinkConfirmationService.confirm`, whose resource has no
branch for it, so it answers `500`). Answers to the four checks of the old section 4: (a) each caller keeps its own
message; (b) each check keeps its position and `createLink` keeps its `INTERNAL` skip; (c) as above; (d) the identity
module owns the rows, so `IdentityProviderLinkService` owns the lookup.

Friction: one rule (the first non-`INTERNAL` link of the account, refused when its provider differs from the requested one)
was written three times in two modules. `UserIdentityProviderService` (identity) read the rows through a pass-through on the
auth module's `OAuthUserLinkingService` and then applied the rule itself. `StepUpFlowService` (88) uses the same "first
external link" expression to choose a step-up provider; it is not a refusal rule and was left alone.

Change: new `fun findConflictingExternalLink(appUserId, provider): IdentityProviderLink?` on
`IdentityProviderLinkService` returns the first external link only when its provider differs. The three callers call it and
throw their own message. `OAuthUserLinkingService.findExternalLink` is removed; `UserIdentityProviderService` now injects
`IdentityProviderLinkService`. No annotation or bean scope changed; the new method has no interceptors.

Files changed (3 production files: about 17 lines added, 18 removed):
- M `src/main/kotlin/com/docuhyphen/app/api/service/identity/IdentityProviderLinkService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/identity/UserIdentityProviderService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingService.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingServiceTest.kt` (6 new; LF-only, kept)
- M `src/test/kotlin/com/docuhyphen/app/api/service/identity/IdentityProviderLinkServiceTest.kt` (2 new)
- A `src/test/kotlin/com/docuhyphen/app/api/service/identity/UserIdentityProviderServiceLinkInitiationTest.kt` (5)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/identity/IdentityProviderLinkInitiationHttpTest.kt` (2)

Tests added: 13 caller-level tests passed on the original code on the first run (the only later edit was the new
`UserIdentityProviderService` constructor argument); the 2 `IdentityProviderLinkServiceTest` cases test the new method and
were written with the edit.
- `createLink`: refusal with the exact message and no save; same provider accepted; the first external link decides with two
  external rows; an `INTERNAL` link does not block; no lookup for `INTERNAL` or for an already linked subject.
- `linkOrCreateUser`: same provider reaches confirmation; an ineligible account is refused before the links are read.
- `initiateLinking` (unit): refusals (different provider, first external decides, `internal` requested while external
  linked) before redirect URI, org policy and state; same provider, `INTERNAL` only and no links reach the authorization
  URL; blank provider reads nothing.
- HTTP (`@QuarkusTest`, `DocumentVersionStoragePostgreSQLResource`): initiation `409` with the exact body and `200` with a
  Google authorization URL; link confirmation `500` `An error occurred during account linking` with the links unchanged,
  then `200` and a second `MICROSOFT` row for the linked provider.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| `409` status and exact body on initiation; `200` for the linked provider | `IdentityProviderLinkInitiationHttpTest` |
| Initiation message, position before redirect and state, provider cases | `UserIdentityProviderServiceLinkInitiationTest` |
| `createLink` and `linkOrCreateUser` messages, exception type, positions, `INTERNAL` skip | `OAuthUserLinkingServiceTest` |
| First external link decides (not "any external link") | the three caller classes and `IdentityProviderLinkServiceTest` (mutation-checked) |
| Link confirmation status, body and stored rows through the real `@Transactional` `createLink` | `IdentityProviderLinkInitiationHttpTest` |
| DI of `IdentityProviderLinkService` into `UserIdentityProviderService` | `IdentityProviderLinkInitiationHttpTest` + `package` Quarkus build |
| Other link paths (password setup, unlink, backfill, sign-up) | `IdentityProviderPasswordLinkHttpTest`, `IdentityProviderLinkedProvidersHttpTest`, `AppUserCredentialServiceTest`, `ExchangeNewUserAccessPermutationTest` |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results:
- `.\mvnw.cmd "-Dtest=OAuthUserLinkingServiceTest,UserIdentityProviderServiceLinkInitiationTest,IdentityProviderLinkInitiationHttpTest" test`
  on original code: `Tests run: 26, Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`.
- Baseline before edit (`Tests run: 60`) and rerun after edit (`Tests run: 62`, the two new method tests), both
  `Failures: 0, Errors: 0, Skipped: 0`, `BUILD SUCCESS`, no Kotlin warnings:
  `.\mvnw.cmd "-Dtest=OAuthUserLinkingServiceTest,UserIdentityProviderServiceLinkInitiationTest,IdentityProviderLinkInitiationHttpTest,IdentityProviderLinkServiceTest,IdentityProviderPasswordLinkHttpTest,IdentityProviderLinkedProvidersHttpTest,AppUserCredentialServiceTest,ExchangeNewUserAccessPermutationTest,RepositoryOwnershipContractTest" package`
- Mutation check: the lookup changed to `firstOrNull { it.provider != INTERNAL && it.provider != provider }` with
  `.\mvnw.cmd "-Dtest=OAuthUserLinkingServiceTest,UserIdentityProviderServiceLinkInitiationTest,IdentityProviderLinkServiceTest" test`
  gave `Tests run: 28, Failures: 1, Errors: 3`; file restored byte-identical (hash compared), rerun `Tests run: 28,
  Failures: 0`, `BUILD SUCCESS`.
- Proof (`$f = Get-ChildItem -Recurse src\main\kotlin -Filter *.kt`), before -> after:
  `'it.provider != IdentityProviderType.INTERNAL'` `OAuthUserLinkingService.kt:260`, `StepUpFlowService.kt:88`,
  `UserIdentityProviderService.kt:59` -> `StepUpFlowService.kt:88`, `IdentityProviderLinkService.kt:23`;
  `'existingExternal.provider != '` 3 -> 0; `'findExternalLink('` 3 -> 0.
- `git diff --check -- src`: exit 0, no output besides Git's LF-to-CRLF warning for the LF-only test file. Production and
  new files are CRLF-only, no BOM. `git status` after: the 2 snapshot entries plus the 7 write-set entries above.

Not verified: the OAuth callback over HTTP (needs a provider token exchange; its `createLink` call and exception handling
are unchanged), `linkOrCreateUser` against a real database, full backend suite, frontend build. HTTP contract unchanged, so
no frontend impact. No user-visible change, so no help article update. Industry-neutral check:
`findConflictingExternalLink`; test strings `member@process.test`, `link-initiation-...@process.test`,
`https://process.test/...`, `Synthetic-Passw0rd!`, `synthetic-salt`, `state-token`, `state-nonce`, `code-challenge`,
`subject-1`, `subject-2`, `second-...`; no industry terms.

### Slice 19 (outcome READY)

Starting revision: `a6b5b1761b25094c554c499c7f547071a5fa3307`. `git status` had 9 entries: this file, the 7 slice 18
entries and `?? website/PLAN.md` (not touched). OpenJDK 25.0.5, Docker 26.0.0. Nothing committed.

Behavior traced (the recommended item from section 4): which accounts may sign in. All four production callers of
`TokenIssuanceService.issueTokenTriple` pass through it: `SignInService.initiateSignIn` and `completeSignIn`,
`OAuthUserLinkingService.requireSignInEligible` (both `linkOrCreateUser` paths, which lead to the ordinary
`OAuthCallbackService` sign-in), `OAuthCallbackService` link flow and `OAuthLinkConfirmationService.confirm`. Token
refresh applies the narrower "deactivated" rule and was left alone.

Friction: one rule was written five times in four services, in two shapes. Three sites did
`isTemporary && deprovisionedAt == null` (sign-up required) and then `!isActive || deprovisionedAt != null`
(inactive); two did `!isActive || deprovisionedAt != null || isTemporary`. Both shapes refuse the same accounts, but
nothing said so, and a new refusal condition needed five edits with a sign-in path left open if one was missed.

Change: new `enum SignInEligibility { ELIGIBLE, SIGN_UP_REQUIRED, INACTIVE }` in `model/auth` and
`AppUser.signInEligibility()`, which owns the rule and its precedence. The three sites that distinguish refusals use
an exhaustive `when` and keep their own log line and exception; the two that do not test `!= ELIGIBLE`. Call
positions are unchanged.

Files changed (6 production files):
- A `src/main/kotlin/com/docuhyphen/app/api/model/auth/SignInEligibility.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/model/entity/AppUser.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/SignInService.kt` (UTF-8 BOM kept)
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingService.kt` (slice 18 file)
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/OAuthCallbackService.kt`
- M `src/main/kotlin/com/docuhyphen/app/api/service/auth/OAuthLinkConfirmationService.kt`
- M `src/test/kotlin/com/docuhyphen/app/api/service/auth/SignInServiceTest.kt` (2 new; LF-only, kept)
- M `src/test/kotlin/com/docuhyphen/app/api/service/auth/OAuthUserLinkingServiceTest.kt` (2 new; LF-only, kept)
- A `src/test/kotlin/com/docuhyphen/app/api/service/auth/OAuthCallbackServiceLinkEligibilityTest.kt` (1)
- A `src/test/kotlin/com/docuhyphen/app/api/service/auth/OAuthLinkConfirmationServiceEligibilityTest.kt` (1)
- A `src/test/kotlin/com/docuhyphen/app/api/resource/auth/SignInEligibilityHttpTest.kt` (2)

Tests added (8, all passed on the original code on the first run, no later edit). Each unit class runs all eight
combinations of temporary, active and deprovisioned: the refusal or success at each site, no token, link or linked
provider read on refusal, the eligibility check before the temporary password rule, and no audit on the callback
refusal. The HTTP class (`@QuarkusTest`, `DocumentVersionStoragePostgreSQLResource`) pins the `403` bodies of
`POST /auth/sign-in/initiation` and `POST /auth/oauth/link-confirmations` and a `200` for an eligible account.

Invariant table (all passed after the change):

| Contract part | Protected by |
|---|---|
| Exception per account state at password sign-in initiation and completion, and its position | `SignInServiceTest` |
| Exception per account state on both provider sign-in paths, linked providers not read on refusal | `OAuthUserLinkingServiceTest` |
| Link callback redirect, no link, token or audit on refusal | `OAuthCallbackServiceLinkEligibilityTest` |
| Link confirmation exception and message, password not checked on refusal | `OAuthLinkConfirmationServiceEligibilityTest` |
| `403` bodies and `reasonCode`, the entity function on real Hibernate entities | `SignInEligibilityHttpTest` |
| Precedence of sign-up required over inactive | the unit classes (mutation-checked) |
| Transactions and DI (no annotation, constructor or scope changed) | `SignInVerificationAttemptIntegrationTest` + `package` Quarkus build |
| Log lines | diff review; counts of the four refusal lines identical in the baseline and post-change logs |
| Repository ownership | `RepositoryOwnershipContractTest` |

Commands and results (run from PowerShell):
- The five new or extended test classes with `test` on the original code: `Tests run: 32, Failures: 0`.
- Baseline before the edit and rerun after it, both `Tests run: 41, Failures: 0, Errors: 0, Skipped: 0`,
  `BUILD SUCCESS`, 3:05 min:
  `.\mvnw.cmd "-Dtest=SignInServiceTest,OAuthUserLinkingServiceTest,OAuthCallbackServiceLinkEligibilityTest,OAuthLinkConfirmationServiceEligibilityTest,SignInEligibilityHttpTest,SignInVerificationAttemptIntegrationTest,InternalProviderPolicyTest,IdentityProviderLinkInitiationHttpTest,OAuthResourceSecurityTest,RepositoryOwnershipContractTest" package`
- Mutation check: the two branches of `signInEligibility()` swapped, then the four unit classes with `test`, gave
  `Tests run: 30, Failures: 4` (both `SignInService` sites and both provider sign-in paths, each on the placeholder
  state); file restored byte-identical (hash compared), rerun `Tests run: 30, Failures: 0`, `BUILD SUCCESS`.
- Proof, over `src\main\kotlin`, before -> after: `isTemporary && \w+\.deprovisionedAt == null` 3 -> 0;
  `deprovisionedAt != null \|\| \w+\.isTemporary` 2 -> 0; `signInEligibility()` 0 -> 1 definition and 5 callers.
- `git diff --check -- src`: exit 0, only Git's LF-to-CRLF warnings for the two LF-only test files.

Not verified: the OAuth callback over HTTP (needs a provider token exchange), sign-in completion over HTTP, full
backend suite, frontend build. HTTP contract unchanged, so no frontend impact and no help article update.
Industry-neutral check: `SignInEligibility`, `signInEligibility`; test strings `member@process.test`,
`eligibility-...@process.test`, `https://process.test/...`, `Synthetic-Passw0rd!`, `synthetic-salt`,
`Synthetic link stop`, `stored-hash`; no industry terms.

---

## 3. Records (found, not changed)

- `ORG_SEQUENCE_CREATE`, `ORG_SEQUENCE_UPDATE`, `ORG_SEQUENCE_DELETE`, `ORG_SEQUENCE_RESET` are not in
  `service/audit/catalog/AuditEventType`. `AuthAuditService.emit` logs
  `Audit action is not registered in the event catalog: ORG_SEQUENCE_CREATE` and writes no audit row.
  `SequenceDefinitionCreateHttpTest` pins the current "no audit row" behavior. Fixing it is a behavior change and
  needs user approval (and that test assertion would change deliberately).
- Sequence create checks `UserRoleService.isOrgAdminIn`; update, delete and reset use `AuthorizationService` with
  `Action.SEQUENCE_EDIT`. Inconsistent authorization paths; aligning them is a behavior change.
- `model/SequenceDefinitionDtoMapper` imports `service.variable.SequenceValueFormatter` (model depends on service).
  Precedent: `model/FieldDefinitionDtoMapper` imports `service.fields.FieldTypeContract`.
- No library-replacement candidates found. No AGENTS.md change needed.
- (Slice 2) `resolveSequenceToken` catches every exception per token and continues. On PostgreSQL a failed
  statement aborts the surrounding transaction, so later statements in the same `interpolateWithSequences`
  transaction would likely fail too. Not run-verified; changing the catch is a behavior change.
- (Slice 2) Sequence allocation uses `allocateSequence` (`MANDATORY`, returns null on no row) for notices but
  `interpolateWithSequences` (`REQUIRED`, leaves `{{SEQ:KEY}}` in the text) for Exchange and communication text.
  Different failure surfaces for the same rule; recorded only.
- (Slice 3) `ORG_VARIABLE_CREATE`, `ORG_VARIABLE_UPDATE` (and by the same pattern `ORG_VARIABLE_DELETE` and
  `PERSONAL_VARIABLE_*`) are not in `service/audit/catalog` (no `VARIABLE` match there). Run-verified for CREATE
  and UPDATE: `AuthAuditService` logs `ERROR ... Authentication audit capture failed for action=ORG_VARIABLE_CREATE:
  Audit action is not registered in the event catalog` and the request still succeeds. Same family as the
  sequence finding above; adding them is a behavior change and needs approval.
- (Slice 3) Variable create checks `UserRoleService.isOrgAdminIn` for ORG scope; update and delete use
  `AuthorizationService` with `Action.VARIABLE_EDIT`. Same inconsistency as sequences; recorded only.
- (Slice 3) `GET /variables` returns inactive definitions; `GET /variables/available` filters them out. Pinned by
  `VariableDefinitionHttpTest`; looks intentional (management list vs token picker).
- (Slice 3) No remaining top-level `fun X.toDto(` extensions anywhere in `src\main\kotlin` (search
  `^fun [A-Z]\w+\.toDto\(`), and no `toDto` functions in `service/` or `resource/`. The mapper convention is now
  consistent for the variable module.
- (Slice 4) The `{{SEQ:KEY}}` token grammar is expressed in three modules: `service/variable/TemplateVariableInterpolator`
  (`TOKEN_REGEX` `\{\{([^}]+)}}`, then `trim()`, `startsWith("SEQ:")`, `removePrefix("SEQ:").trim()`),
  `service/informationrequest/notice/InformationRequestNoticeRenderer` (`SEQUENCE_TOKEN`
  `\{\{\s*SEQ:([^}]+)}}`, `sequenceKeysOf`, `withSequences`), and `service/communication`
  (`CommunicationService.preview` line 220 and `CommunicationResolver` line 46: `contains("{{SEQ:")`).
- (Slice 4, read only, not run-verified) The `contains("{{SEQ:")` check in `service/communication` misses
  `{{ SEQ:KEY}}` (leading whitespace), which the interpolator and the notice renderer both accept. Such a token in a
  communication goes through `interpolate`, where `resolveToken` returns null for `SEQ:` tokens, so the token
  stays in the text and no value is allocated. Aligning it is a behavior change and needs approval.
- (Slice 4, read only, not run-verified) `CommunicationService.preview(id, sampleVariables)` calls
  `interpolateWithSequences` when the text has `{{SEQ:`, which runs the `UPDATE sequence_definition SET current_value
  = current_value + 1` query. A preview therefore appears to consume real sequence values. Worth confirming with a
  test and asking the user; changing it is a behavior change.
- (Slice 4) Edge difference between the two parsers: `{{SEQ:}}` matches `TOKEN_REGEX` and the interpolator tries
  to allocate key `""` (no row, so it stays unresolved), while `SEQUENCE_TOKEN` needs at least one character after
  `SEQ:` and the renderer also drops blank keys. Any shared parser must keep both outcomes.
- (Slice 4) Kotlin `String.trim()` strips Unicode whitespace (for example `\u2003`) and `uppercase()` uses full case
  mapping (`\u00df` becomes `SS`), so `TemplateTokenKey.normalize` accepts keys that a char-wise or `java.lang.String.trim`
  implementation would refuse. Pinned by the slice 4 HTTP cases.
- (Slice 5) The notice renderer's `SEQUENCE_TOKEN` and the interpolator's `TOKEN_REGEX` + `startsWith("SEQ:")` give
  different keys for `{{{SEQ:A}}`, `{{X {{SEQ:A}}` (renderer allocates, interpolator does not) and `{{\u2003SEQ:A}}`
  (interpolator allocates, renderer does not), because Java `\s` is ASCII-only while Kotlin `trim()` is Unicode, and
  the interpolator's wider token can swallow a `{{SEQ:` that starts inside it. Blank keys agree. Run-verified at regex
  level (section 2, slice 5). One shared grammar is a behavior change and needs approval.
- (Slice 5) `InformationRequestNoticeRendererTest` never exercises sequences (its `OrganizationGroupService` mock
  returns null, so `allocateSequence` is never called). The only test of the notice sequence path is the
  `@QuarkusTest` `InformationRequestNoticeTransactionTest` (fixtures at lines 691-703, key `case-number`, inserted by
  SQL; `TemplateTokenKey` would refuse that key through the API). It checks one allocation shared by subject and body
  and the stored `current_value`, not the edge grammar.
- (Slice 5) The rule "which communications an owner may reference" exists twice with different results:
  `service/workflow/WorkflowSpecValidator.communicationVisibleTo` (line 480; `PLATFORM` only when `isTemplate`, ORG and
  PERSONAL require a non-null owner id) and `service/informationrequest/clock/InformationRequestClockPolicyService.requireVisibleCommunications`
  (line 245; any active `PLATFORM` communication, plain `==` comparisons, so a null owner id equals a null communication
  id). Read only, not run-verified. Aligning them is a behavior change and needs approval.
- (Slice 5) `CommunicationResolver.sourceOf` has no tenant check of its own. The clock policy validates the id when it
  is stored, and `InformationRequestClockNoticeHook` (line 61) copies it into the notice intent. Not a gap today, but
  any new caller of `sourceOf` must validate scope itself.
- (Slice 5) `src/test/kotlin/.../service/content/ResourceAuthorizationTest.kt` (506 lines) has no production
  counterpart (`src/main/kotlin/.../service/content` does not exist). It holds authorization unit tests for
  `CommunicationService` (lines 112-218), `SequenceDefinitionService` (250-295), `VariableDefinitionService`
  (331-376) and `BlueprintDefinitionService` (423-495). Each of those modules already has a test package with a
  `...TenantBoundaryTest` (`service/communication`, `service/variable`, `service/blueprint`). Resolved in slice 6.
- (Slice 6) No other misplaced test package found. Test directories without a production counterpart are deliberate
  groupings only: `migration` (schema contract tests), `service/exchange/permutation`,
  `service/informationrequest/conformance`, and `model` fixture subpackages under the owning test packages.
- (Slice 6) The communication rendering rule "if subject or body contains `{{SEQ:`, render both with
  `TemplateVariableInterpolator.interpolateWithSequences`, otherwise both with `interpolate`" exists twice in the same
  module: `service/communication/CommunicationService.preview` (lines 220-233, after `checkReadAccess` and building a
  `VariableResolutionContext` from sample variables) and `service/communication/CommunicationResolver.resolve`
  (lines 46-59, after the inactive or deleted check and merging `subjectData` into the overrides; called by
  `service/workflow/WorkflowStepNotifier` line 65). Same inputs (subject, body, context), same output
  (`RenderedCommunication`). `preview` is not `@Transactional`; `interpolateWithSequences` is `@Transactional` on the
  interpolator bean, so any shared code must keep calling it through the injected interpolator.
- (Slice 6) Test coverage of that rule is thin: `CommunicationResolver` is never constructed in `src\test` (only mocked
  in `service/workflow/WorkflowEngineFixture`), and `CommunicationService` is constructed only in
  `CommunicationTenantBoundaryTest` and `CommunicationAuthorizationTest`, neither of which renders a `{{SEQ:` text.
  Resolved in slice 7 (`CommunicationRenderingTest`, `CommunicationPreviewHttpTest`).
- (Slice 7) Run-verified: `POST /communications/{id}/preview` consumes real sequence values. Three tokens advanced the
  stored `current_value` from 0 to 3 (`CommunicationPreviewHttpTest` pins this). Whether preview should allocate is
  still the approval-only item in section 4.
- (Slice 7) Run-verified: the `contains("{{SEQ:")` gap only bites when no unspaced marker exists anywhere in the
  subject or body. Once one `{{SEQ:` is present, `interpolateWithSequences` also allocates `{{ SEQ:KEY}}` tokens in both
  texts (body `{{ SEQ:PREVIEW_COUNTER}}` rendered `P-002-X`). With only spaced markers, the token stays in the text.
- (Slice 7) `RenderedCommunication.metadata` (default `emptyMap()`) is serialized as `"metadata":{}` in the preview
  response, so the REST serializer encodes defaults for this type.
- (Slice 7) The stored-tag codec (`decodeTags`: `runCatching { json.decodeFromString(ListSerializer(String.serializer()), s) }.getOrDefault(emptyList())`;
  `encodeTags`: `json.encodeToString(ListSerializer(String.serializer()), tags)`) is copied 8 times across 4 modules
  and their mappers: `service/communication/CommunicationService` (308, 313), `service/documentlibrary/DocumentLibraryService`
  (348, 353), `service/blueprint/BlueprintDefinitionService` (525, 530), `service/workflow/WorkflowDefinitionService`
  (473, 478), and `decodeTags` in `model/CommunicationDtoMapper` (32), `model/DocumentLibraryDtoMapper` (59),
  `model/WorkflowDefinitionDtoMapper` (182). The `Json` instances differ: `{ ignoreUnknownKeys = true }`
  (communication, document library), `{ ignoreUnknownKeys = true; encodeDefaults = true }` (blueprint) and
  `WorkflowSpecJson.instance` (`ignoreUnknownKeys`, `coerceInputValues`, `encodeDefaults`, `classDiscriminator = "kind"`;
  workflow). For a `List<String>` these options should not matter, but `coerceInputValues` with a `null` element is
  the edge to run-verify. No test in `src\test\kotlin` mentions `generalTags`.
- (Slice 8) Resolved: `GeneralTagsJson` in `model/` is now the only stored-tag codec. Run-verified that the three former
  `Json` configurations are identical for `List<String>` (29 rows): `coerceInputValues` does not coerce a `null` list
  element (`["a",null]` fails and gives `[]`), and `encodeDefaults` and `classDiscriminator` do not affect a list.
- (Slice 8) Run-verified: the `tag` list filter is an exact, case-sensitive match on the decoded list, applied in memory
  after the repository query. A row whose stored text is malformed never matches and is returned with
  `generalTags: []`; no error is logged.
- (Slice 8) `BlueprintDefinitionDtoMapper.toDto` takes `generalTags: List<String>` as a parameter and
  `BlueprintDefinitionService.describe` decodes and passes it (with the defaults), while the other three mappers decode
  the entity text themselves. Small inconsistency, recorded only.
- (Slice 8, read only) Clone in all four services and `BlueprintDefaultsService` (line 119) copy `generalTags` text
  verbatim, so malformed stored text is copied as is.
- (Slice 8) Shipped seed data uses industry vocabulary: `V22__platform_seed_data.sql` inserts platform templates with
  tags such as `banking`, `lending`, `accounting`, `aml`, `kyc` and `gdpr`. AGENTS.md says shipped seed data must stay
  industry-neutral. Applied migrations cannot be edited; changing it needs a new migration (schema/data change) and
  user approval.
- (Slice 8) The rule "the caller must be an authenticated App Administrator; otherwise emit a `DENIED` auth audit with
  reason `Caller lacks effective App Administrator privilege` and refuse" is a private `requirePlatformAdmin` copied 8
  times: `service/subscription` `PlatformUserSubscriptionPolicyService` (148), `PlatformUserFeatureEntitlementService` (95),
  `PlatformSubscriptionTrialTransitionService` (128), `PlatformSubscriptionTrialService` (137),
  `PlatformSubscriptionTrialRequestService` (88), `PlatformOrganizationSubscriptionPolicyService` (180), and
  `service/organization` `PlatformOrganizationService` (192), `PlatformOrganizationStatusService` (88). The copies differ
  only in the audit `action`, `targetType`, the exception message and, for the two organization copies, the exception
  type (`UnauthorizedException` instead of `ForbiddenException`). A third variant, public
  `service/application/AppRoleAssignmentService.requireAppAdmin(actorId, attemptedAction)` (85), adds
  `structuredDetails = {required_role: APP_ADMIN}`, has no `targetType` and throws `SecurityException`, so reusing it
  would change audit records and probably status codes.
- (Slice 8, contract inconsistency, read only) A signed-in non-admin calling the two organization services gets an
  `UnauthorizedException`, while the six subscription services throw `ForbiddenException`. Check how each resource maps
  them before assuming the status codes; aligning them is a behavior change.
- (Slice 9) Resolved: `service/subscription/PlatformSubscriptionAdminGuard.requireAppAdmin` is the only App Administrator
  gate of the subscription module. Remaining copies of the same reason string: `service/organization`
  `PlatformOrganizationService` (192) and `PlatformOrganizationStatusService` (88), `AppRoleAssignmentService` (93), and
  `service/informationrequest/oversight/InformationRequestHealthService.reportFor` (71-74), a fourth variant that checks a
  `PrincipalRef` (`kind == USER`), audits through its own `audit(...)` helper and throws `ForbiddenException` with
  `Only platform administrators can read the Information Request health report`.
- (Slice 9) Run-verified: for the `@Transactional` platform subscription mutations (org policy `PUT`, user trial `POST`
  and `DELETE /current`), a refused non-admin leaves no `audit_outbox` row at all: the gate's `DENIED` row and the
  `@EnforceAdminAction` `SUCCESS` row are written in the request transaction (`AuditRecorder` has no transaction of its
  own; V41 says the outbox is written in the business transaction) and roll back with the `ForbiddenException`. The
  non-transactional reads keep their `DENIED` row. `service/audit/AuditDeniedAttemptService.record` is
  `REQUIRES_NEW` (line 24) and may be the intended path for refusals. Persisting refused mutation attempts is a
  behavior change and needs approval; `PlatformSubscriptionAdminAccessHttpTest` pins the current "no row" outcome.
- (Slice 9) Run-verified: success audits of the platform subscription reads are inconsistent in `actor_role`:
  `platform.subscription_trial_request.list` stores `APP_ADMIN`, while `platform.org_subscription_policy.view`,
  `platform.user_feature_entitlements.view` and `platform.user_subscription_policy.view` store none. The
  org policy view row has `target_type` `ORGANIZATION`, the user rows `APP_USER`. Recorded only.
- (Slice 9) Run-verified: the `403` bodies are `ResponseError` with `reasonCode` and `retryAfterSeconds` serialized as
  `null` (not omitted).
- (Slice 9, read only, not run-verified) `resource/organization/PlatformOrganizationResource` (lines 60, 95, 137) maps
  `UnauthorizedException` to `403 FORBIDDEN`, so the organization services' `UnauthorizedException` for a signed-in
  non-admin probably surfaces as `403` like the subscription services, and an unauthenticated service-level refusal
  would also be `403` there. Check the other organization resources before relying on it.
- (Slice 9) `EndpointAuthorizationFilter` has no App Administrator rule; the `/platform/**` routes rely entirely on the
  service-level gates.
- (Slice 10) Resolved: `service/organization/PlatformOrganizationAdminGuard.requireAppAdmin(action)` is the only App
  Administrator gate of the organization module. Remaining copies of the reason string in `src\main\kotlin`: the two
  module guards, `AppRoleAssignmentService` (93) and `InformationRequestHealthService` (73).
- (Slice 10) Run-verified (confirms the slice 9 read-only note): the platform organization resources map the service's
  `UnauthorizedException` to `403`, so a signed-in non-admin gets `403` with `{"errorMessage": "User does not have
  permission to administer platform organizations", "reasonCode": null, "retryAfterSeconds": null}` on all 5 routes, the
  same status as the subscription module. Only the exception class differs internally. Like slice 9, the reads keep their
  `DENIED` row and the two `@Transactional` mutations (`PUT .../feature-entitlements`, `PATCH .../status`) leave none.
- (Slice 10) Run-verified: a successful platform organization mutation writes two `audit_outbox` rows with the same
  `event_type_key`: the `@EnforceAdminAction` row (no target, no `actor_role`, no reason) and the service's
  `emitRequired` row (`ORGANIZATION`, id, `APP_ADMIN`, change reason). The reads store no `actor_role`; the list row has no
  `target_type`, the view rows have `ORGANIZATION`. Same `actor_role` inconsistency as slice 9; recorded only.
- (Slice 10) `private fun requireOrganization(organizationId: String): Organization` (UUID parse giving
  `IllegalArgumentException("Invalid organization ID format")`, then `findById` or `OrganizationNotFoundException("Organization
  not found")`) is identical in `PlatformOrganizationService` (187) and `PlatformOrganizationStatusService` (84). Two
  five-line copies in one module; not worth a slice on its own. The message string appears in 10 places across 5 classes
  (`SettingsService`, two `service/identity` classes, `OrganizationAuthSessionPolicyService`), but those are one-line parses
  with different exceptions (`DataIntegrityException` with the id appended in `SettingsService`), not one rule.
- (Slice 10) Feature entitlement administration is split by owner type across modules: organization-owned entitlements in
  `service/organization/PlatformOrganizationService` (`getFeatureEntitlements`, `replaceFeatureEntitlements`), user-owned
  ones in `service/subscription/PlatformUserFeatureEntitlementService` (`get`, `replace`). Both call
  `SubscriptionFeatureEntitlementAdminService.findDecisions` / `replaceDecisions` and repeat the same change-reason rule
  (`MAX_CHANGE_REASON_LENGTH = 1024`, same message, trimmed blank reason falls back to a default) and the same
  `emitRequired` shape (`actorRole = "APP_ADMIN"`, before/after snapshots, `structuredDetails` `before_state` /
  `after_state`). See section 4.
- (Slice 10) `PlatformOrganizationDtoMapper` is an injected `@ApplicationScoped class` (`mapper` constructor parameter),
  while 71 of the `*DtoMapper.kt` files in `model/` declare an `object` (5 declare a class). Style only; recorded.
- (Slice 11) Resolved: `service/subscription/SubscriptionFeatureEntitlementAdminService.replaceDecisionsAsAppAdmin` is the
  only owner of the change-reason limit and the audit record of a platform feature entitlement replacement, for both
  owner types. `replaceDecisions` is still public, and since this slice it has no production caller outside its own
  class, so any module could still replace entitlements without the reason check and without an audit. See section 4.
- (Slice 11) `AuthAuditService` is `@RequestScoped`; `SubscriptionFeatureEntitlementAdminService` is `@ApplicationScoped`
  and now holds a client proxy. `findDecisions`, `findOrganizationDecisions` and `replaceDecisions` never touch it, but a
  future caller of `replaceDecisionsAsAppAdmin` outside a request (for example a scheduled job) would fail with
  `ContextNotActiveException`.
- (Slice 11) Run-verified: the service audit row's `payload_json` holds `request_id` (the `X-Request-Id` header through
  `AdminApprovalContext`), `source_ip`, `before_state` and `after_state` (blank snapshots stored as `""`), and
  `state_changed: "true"` only when either snapshot is non-blank; an empty-to-empty replacement stores no
  `state_changed`.
- (Slice 11) Run-verified: an over-limit change reason gives `400` with `{"errorMessage": "Change reason must be at most
  1024 characters", "reasonCode": null, "retryAfterSeconds": null}` on both routes, wins over an invalid feature code in
  the same request, and leaves no `audit_outbox` row at all (the `@EnforceAdminAction` `SUCCESS` row rolls back with the
  transaction, like the slice 9 and 10 refusals) and no entitlement change.
- (Slice 11) The same optional-reason rule (at most 1024 characters with the same message, then trimmed reason or a
  default, `emitRequired` with `APP_ADMIN` and snapshots) is still inline in
  `service/organization/PlatformOrganizationStatusService.update` (lines 41-42 and 69), with its own snapshot format and
  no entitlement involvement. `SubscriptionLifecycleValidator` (16) uses the same message for a required reason, and the
  trial, trial request and decision reasons use other messages. Not one rule across modules; sharing it would need a
  generic helper. Recorded only.
- (Slice 11) The individual account response of `PUT /platform/users/{appUserId}/feature-entitlements` carries
  `displayName` from the person row (`Process Member` for first name `Process`, last name `Member`).
- (Slice 12) Resolved: `SubscriptionFeatureEntitlementAdminService.replaceDecisions` is private. The class's public
  contract is now `findDecisions`, `findOrganizationDecisions`, `replaceDecisionsAsAppAdmin` and the constant
  `MAX_DECISIONS_PER_OWNER`, so no module can replace entitlements without the reason limit and the audit record.
- (Slice 12) The private `replaceDecisions` still sits between the public methods (line 44) instead of with the other
  private helpers at the end of the class. It was left in place to keep the diff to one keyword. Style only.
- (Slice 12) The eligibility rule "a platform administrator may act only on a registered individual account" (parse the id
  with `Invalid app user ID format`, `AppUserService.getByIdWithPerson` or `App user not found`, then
  `require(!isTemporary && application == null)`) is copied four times in `service/subscription`:
  `PlatformUserSubscriptionPolicyService.requireRegisteredUser` (132), `PlatformUserFeatureEntitlementService.requireIndividualAccount`
  (82), `PlatformSubscriptionTrialService.requireRegisteredUser` (111) and `PlatformSubscriptionTrialTransitionService.requireRegisteredUser`
  (103). The refusal messages differ: `Only registered individual accounts can hold user subscriptions` (policy and
  transition), `... can hold feature entitlements` and `... can receive user trials`. Two copies parse inline and two through
  a private `parseId(value, "app user ID")` (`Invalid $label format`), which gives the same message. No test in
  `src\test\kotlin` contains `Only registered individual accounts`. Only `PlatformSubscriptionAdminAccessTest` and
  `PlatformUserFeatureEntitlementServiceTest` construct these services. See section 4.
- (Slice 12) `OrganizationAuthSessionPolicyService` (52-54) and `OrganizationMembershipService` (110) also parse or look up
  app users with the same messages but without the eligibility `require`. Not the same rule; recorded only.
- (Slice 13) Resolved: `service/subscription/PlatformSubscriptionAccountGuard.requireRegisteredIndividualAccount` is the only
  owner of the platform account eligibility check (parse, lookup, `!isTemporary && application == null`). The three refusal
  messages stay with the callers.
- (Slice 13, contract inconsistency) The same eligibility refusal has two messages on one resource,
  `PlatformUserSubscriptionTrialResource`: start and extend say `Only registered individual accounts can receive user trials`,
  end and convert say `... can hold user subscriptions`. Run-verified over HTTP. Aligning them is a behavior change.
- (Slice 13) Run-verified: on all 8 platform user routes the account check wins over every other request error in the same
  request (unknown plan code, wrong trial plan, invalid trial end, seat capacity on a user conversion, over-limit change
  reason), and a refusal leaves no `audit_outbox` row (the reads emit only after the check; the `@EnforceAdminAction` row of the
  mutations rolls back).
- (Slice 13) Run-verified: the id parse is `UUID.fromString`, which accepts the short form `1-1-1-1-1` (looked up as
  `00000001-0001-0001-0001-000000000001`, so `App user not found`) and refuses `""` and a leading space (`Invalid app user ID
  format`). Pinned by `PlatformSubscriptionAccountEligibilityTest`.
- (Slice 13) Run-verified: ending the trial of a registered account that has none gives `400 Subscription does not hold the
  required paid trial plan`.
- (Slice 13) The predicate "registered individual account" (`!isTemporary && application == null`) still has other copies
  with different shapes: `service/user/AppUserService.provisionSubscriptionIfRegistered` (line 100, skips provisioning),
  `service/subscription/SelfServiceSubscriptionTrialRequestService.requireRegisteredUser` (line 81, current caller,
  `ForbiddenException("Only registered users can request subscription trials")`), the JPQL of
  `repository/user/AppUserRepository.findForSubscriptionAdministration` / `countForSubscriptionAdministration` (lines 116 and
  135, the platform user policy list), and the `V71__subscription_policies.sql` backfill (line 66, cannot change). See
  section 4.
- (Slice 13) `PlatformSubscriptionAccountGuard` is `@ApplicationScoped` and holds a client proxy of the `@RequestScoped`
  `AppUserService`, like the slice 11 note: a caller outside a request would get `ContextNotActiveException`. All current
  callers are `@RequestScoped`.
- (Slice 14) Resolved: `AppUser.isRegisteredIndividualAccount()` (`model/entity/AppUser.kt:112`) is the only Kotlin definition
  of "registered individual account"; `AppUserService.provisionSubscriptionIfRegistered`, `SelfServiceSubscriptionTrialRequestService.requireRegisteredUser`
  and `PlatformSubscriptionAccountGuard` call it. The same rule is still written in JPQL in
  `AppUserRepository.findForSubscriptionAdministration` (116) and `countForSubscriptionAdministration` (135), and in the
  `V71__subscription_policies.sql` backfill (66); JPQL cannot call the entity function, so a change to the rule must update
  those two strings too.
- (Slice 14) Run-verified: `EndpointAuthorizationFilter` lets temporary and application-bound accounts with a user session
  token through to `/subscription-trial-requests` (it checks only active, deprovisioned, organization membership and session
  version). The service refusal is the only account-type gate there: `403` with `{"errorMessage": "Only registered users can
  request subscription trials", "reasonCode": null, "retryAfterSeconds": null}` on `GET .../current` and `POST`, no trial
  request row and no audit row. A registered account with no stored policy gets `200` with `eligible: true`, then `201`
  `PENDING`.
- (Slice 14, contract inconsistency) One account-type rule, three refusal shapes: the self-service trial request routes answer
  `403` with `Only registered users can request subscription trials`, the platform user routes `400` with three different
  messages (section 3, slice 13), and provisioning skips silently. Aligning them is a behavior change.
- (Slice 14) Run-verified (unit): provisioning is decided on the account returned by `AppUserRepository.save`, not on the
  argument, and an exception from `ensureUserPolicy` is logged as `WARN Failed to create subscription record for app user
  <id>` and swallowed, so `create` still returns the account.
- (Slice 14, read only) `PlatformUserSubscriptionPolicyService.list` (lines 36-45) calls `ensureUserPolicy` for every listed
  account without a stored policy, so the JPQL filter also decides provisioning for accounts whose provisioning failed or
  predates it. If the JPQL and the entity function drifted, listing could provision a policy for an account the platform
  routes then refuse.
- (Slice 14) The list and count queries of `GET /platform/users/subscription-policies` (`AppUserRepository` 111-128 and
  130-144) repeat the eligibility filter and the search clause (`trim().lowercase()`, blank means no filter, `LIKE` on email,
  first name and last name). They differ only where they must (`LEFT JOIN FETCH` and `ORDER BY LOWER(a.email)` on the list).
  No test runs either query: `PlatformUserSubscriptionPolicyResourceContractTest` only checks the route annotation, and
  `PlatformSubscriptionAdminAccessTest` (line 236) calls `list` with a mocked `AppUserService`. The search does not escape `%` or `_` in the query
  (both act as wildcards); recorded, changing it is a behavior change. See section 4.
- (Slice 14) `PlatformUserSubscriptionPolicyResource` and its operations interface live in `resource/user`, while the
  service is `service/subscription/PlatformUserSubscriptionPolicyService`. Module mismatch, recorded only.
- (Slice 14) The section 4 fallback `requireOrganization` (`PlatformOrganizationService` 168, `PlatformOrganizationStatusService`
  84) still has no second organization-module duplicate of the same rule: the other organization lookups in
  `OrganizationService`, `OrganizationGroupService` and `OrganizationAppUserService` use other messages (`Organization not found
  for id: <id>`, `Invalid organization ID`, `Organization ID cannot be null or blank`) and throw `OrganizationNotFoundException`
  for a bad id where the platform copies throw `IllegalArgumentException`. Not one rule; not worth a slice.
- (Slice 15) Resolved: `AppUserRepository.subscriptionAdministrationQuery` (private) is the only JPQL copy of the platform
  user list filter (eligibility, search normalization, search clause, binding); `findForSubscriptionAdministration` and
  `countForSubscriptionAdministration` supply only the projection, ordering and paging. A change to "registered individual
  account" must still update this clause and the entity function (and cannot change the `V71` backfill).
- (Slice 15) Run-verified: the platform user list includes inactive registered accounts (`is_active = FALSE`) and accounts
  without a person row (`displayName: null`); the filter checks only `isTemporary` and `application`. `%` and `_` in the query
  act as wildcards. Absent, empty and whitespace-only queries all mean no filter. An offset past the end gives `items: []`
  with the full `total`. The LIST audit payload carries `total` and `returned` as strings.
- (Slice 15) Run-verified: a list call provisions a policy for every listed account that has none, so a blank-query list is
  a read that writes up to `limit` `user_subscription_policy` rows across the platform. Existing behavior; recorded only.
- (Slice 15) `ORDER BY LOWER(a.email)` has no tie-breaker, but listed accounts are all non-temporary and
  `uq_app_user_registered_email_ci` (`V66`, `LOWER(email) WHERE is_temporary = FALSE`) makes their lower-cased emails unique,
  so paging is stable.
- (Slice 15) `AppUserRepository.searchActiveUsers` (line 92) has a similar but different search: active accounts only, not
  temporary, application accounts not excluded, blank query returns `[]` instead of no filter, limit coerced to 1..50, and
  parameter `:pattern`. Not the same rule; recorded only.
- (Slice 15) The slice 14 note "`PlatformUserSubscriptionPolicyResource` lives in `resource/user`" is a consistent convention,
  not one stray file: the three `/platform/users/**` subscription resources (`PlatformUserSubscriptionPolicyResource`,
  `PlatformUserSubscriptionTrialResource`, `PlatformUserFeatureEntitlementResource`) are in `resource/user`, and the three
  `/platform/organizations/**` subscription resources are in `resource/organization`, all calling `service/subscription`.
  Resources are grouped by route subject. Moving them would be six resources plus six operations interfaces and their
  contract tests for no rule change; not recommended without a decision on the convention.
- (Slice 15, read only) Sign-up provisions a subscription outside the user module: `service/auth/SignUpService.finalizeSignUp`
  (lines 370-410) creates or upgrades the account through `AppUserRecordService.create` / `update` (plain repository save and
  update, no provisioning; `AppUserRecordService.create` has no other caller), then runs its own
  `runCatching { subscriptionPolicyService.ensureUserPolicy(savedUser.id) }` with `WARN Failed to create subscription record
  after sign-up for <masked email>`. `AppUserService.create` provisions through `provisionSubscriptionIfRegistered` (entity
  check, `WARN ... for app user <id>`). See section 4.
- (Slice 16) Item 1 of the old section 4 (one provisioning path for newly registered accounts) is not behavior-preserving:
  `AppUserRepository.findTemporaryByEmail` filters only `isTemporary = true`, the schema allows `app_user.application_id` on any
  row, and sign-up provisions unconditionally, so an upgraded temporary account that carries an `application` gets a policy today
  and would not through `AppUser.isRegisteredIndividualAccount()`. No Kotlin production code assigns `AppUser.application`; only SQL
  can create such a row. Read from code, not run. Now an approval item in section 4.
- (Slice 16) Resolved: `service/identity/IdentityProviderLinkService.ensureInternalLink(appUser): Boolean` is the only place that
  builds the password sign-in (INTERNAL) link (account, `INTERNAL`, account id as subject, account email, at most once).
  `SignUpService.createInternalIdpLink` and `OAuthUserLinkingService.ensureInternalLink` keep their own `INFO` text and
  transaction context.
- (Slice 16) Two more callers create the same INTERNAL link through the generic `OAuthUserLinkingService.createLink(appUser,
  INTERNAL, appUser.id.toString(), appUser.email)` (`@Transactional`): `OAuthUserLinkingService.unlinkProvider` (line 234, before
  unlinking an external provider from a password account without an INTERNAL link) and `AppUserCredentialService.setPassword`
  (lines 37-42, password setup). Same rows; logs differ (`WARN IDP link already exists for provider=INTERNAL` when present, `INFO
  Created IDP link for user={} provider={}` otherwise). Neither path has a test (`setPassword(` and `unlinkProvider(` appear in
  no file under `src\test`). See section 4.
- (Slice 16) Run-verified mechanism (mutation): inside the sign-up transaction, an exception that passes through any
  `@Transactional` interceptor marks the transaction rollback-only, so the surrounding `runCatching` cannot keep sign-up alive;
  completion then fails with `IllegalStateException: Syncs are not allowed to be registered when the transaction is in state 1`.
  The real `BaseRepository.save` and `SubscriptionPolicyService.ensureUserPolicy` are both `@Transactional`, so (inferred, not run
  with the real beans) the "failure never blocks sign-up" intent of the provisioning and INTERNAL link `runCatching` blocks, and
  of `AppUserService.provisionSubscriptionIfRegistered`, holds only for exceptions raised outside an intercepted call. The new
  link failure test replaces the repository with a plain mock, which bypasses that interceptor. Changing this is a behavior change.
- (Slice 16) Run-verified: `GET /auth/identity-providers` needs no organization membership or person row; it writes (backfills
  the INTERNAL link) on the first read for an account with a password, never for an account without one, and returns items with
  exactly `provider`, `externalEmail` and `createdDate`. An existing link keeps its stored email even when it differs from the
  account email.
- (Slice 16) `SignUpPermutationSupport` (a `SignUpService` fixture with mocked repositories) lives in
  `service/exchange/permutation` and is used only by `ExchangeNewUserAccessPermutationTest`. It serves that exchange test, so it
  is not misplaced, but it is the only unit-level construction of `SignUpService`; a constructor change must update it.
- (Slice 17) Resolved: `IdentityProviderLinkService.ensureInternalLink` now builds every password sign-in (INTERNAL) link (sign-up,
  provider list backfill, password setup, unlink). No production code passes `IdentityProviderType.INTERNAL` with an account id
  outside `service/identity` (the remaining `IdentityProviderType.INTERNAL,` match is the `SignInService` policy check).
- (Slice 17) Run-verified (contract inconsistency): unlink counts only stored link rows, so a password account whose only row is one
  external link gets `409 Cannot unlink the last identity provider` even though it can sign in with its password. The INTERNAL link
  creation inside `unlinkProvider` is reachable only with two or more external rows and no INTERNAL row. In practice
  `GET /auth/identity-providers` backfills the INTERNAL row first. Changing it is a behavior change.
- (Slice 17, read only) `IdentityProviderResource.unlinkProvider` maps every `IllegalStateException` to `409` with its message, so
  an `IllegalStateException` from link persistence (for example the one the slice 16 sign-up test throws) would surface as `409`
  with an internal message, while other exceptions give `500 Failed to unlink provider` (run-verified with `RuntimeException`).
- (Slice 17) Run-verified: a failed link write during password setup gives `500 Failed to set up password` and rolls back the new
  password; a second password setup logs `WARN IDP link already exists for provider=INTERNAL` every time (expected, but noisy).
- (Slice 17, read only) `OAuthUserLinkingService.createLink` still skips the external-provider conflict check for `INTERNAL`. No
  production caller passes `INTERNAL` any more, but `InternalIdentityProvider` exists in `IdentityProviderRegistry` and
  `OAuthLinkConfirmationService` takes the provider from a link token claim, so the branch is not provably dead. Recorded only.
- (Slice 17) The rule "an account holds at most one external sign-in provider" is written three times:
  `OAuthUserLinkingService.linkOrCreateUser` (lines 70-78) and `createLink` (175-183), both through private `findExternalLink`
  (257) with `User already has <X> linked. Unlink it first before linking <Y>.`, and `UserIdentityProviderService.initiateLinking`
  (58-66) with its own `firstOrNull { it.provider != IdentityProviderType.INTERNAL }` and `Already linked to <X>. Unlink it first.`
  `StepUpFlowService` (88) uses the same "first external link" expression for another purpose. Only the `linkOrCreateUser`
  refusal has a test (`OAuthUserLinkingServiceTest` "external provider conflict uses display names"). See section 4.
- (Slice 17) `AppUserCredentialService` (`@ApplicationScoped`) no longer holds a client proxy of the `@RequestScoped`
  `OAuthUserLinkingService`; it still holds `AppUserService` (`@RequestScoped`), so it still needs an active request context.
- (Slice 18) Resolved: `IdentityProviderLinkService.findConflictingExternalLink` is the only copy of "an account holds at most
  one external sign-in provider". `StepUpFlowService` (88) keeps its own "first external link" expression to pick a step-up
  provider.
- (Slice 18, contract inconsistency) The same conflict reaches clients three ways: `409` with the message on link initiation
  (run-verified), an `OAUTH_PROVIDER_CONFLICT` redirect on the OAuth callback (read only), and `500` `An error occurred
  during account linking` on `POST /auth/oauth/link-confirmations` (run-verified), because `OAuthResource.linkConfirm` has no
  branch for `ExternalProviderAlreadyLinkedException`. Changing the `500` is a behavior change.
- (Slice 18, read only) `IdentityProviderLinkRepository.findAllByAppUserId` has no `ORDER BY`, so for an account with two
  external rows "the first external link" depends on database order.
- (Slice 18, read only) The "account must be able to sign in" checks are repeated in `auth`: the two-step check
  (`isTemporary && deprovisionedAt == null` gives `SignUpRequiredException`, then `!isActive || deprovisionedAt != null`
  gives `InactiveAccountException`) is in `SignInService` (86-96 and 251-261) and
  `OAuthUserLinkingService.requireSignInEligible`; `!isActive || deprovisionedAt != null || isTemporary` is in
  `OAuthCallbackService` (209) and `OAuthLinkConfirmationService` (83). See section 4.
- (Slice 19) Resolved: `AppUser.signInEligibility()` is the only definition of which accounts may sign in.
- (Slice 19) The narrower "deactivated account" rule `!isActive || deprovisionedAt != null` (temporary accounts
  allowed) is still written out at `PasswordResetService` 52 and 115, `TokenRefreshService` 125,
  `EndpointAuthorizationFilter` 246, `AppRoleAssignmentService` 106 and 212, `ExternalEmailAcceptancePolicyService`
  40, `ExternalIdentityResolutionService` 83 and 298, `OrganizationAppUserService` 110 and
  `TrustedRecipientValidationService` 135. `OrganizationMembershipService` 111-112 has the positive form of all three
  conditions but means "consumes a seat", not sign-in.
- (Slice 19, contract inconsistency) One ineligible account is answered differently per path: password sign-in `403`
  (with `reasonCode` `SIGN_UP_REQUIRED` or none), link confirmation `403` `Account is not eligible for sign-in`, the
  link callback an `OAUTH_ACCOUNT_NOT_ELIGIBLE` redirect, and (read only) the ordinary OAuth callback an
  `OAUTH_FAILED` redirect, because `handleCallback` does not catch `SignUpRequiredException` or
  `InactiveAccountException`.
- (Slice 19, security, needs a user decision) `POST /auth/oauth/link-confirmations` issues a full session after the
  password alone. Run-verified: an account whose MFA type is `EMAIL` gets `200` with no MFA step
  (`SignInEligibilityHttpTest`). Read only: there is no `isPasswordTemporary` or temporary password expiry check, no
  rate limit or attempt limit in the resource or service (no request filter mentions rate limiting; any limit at the
  load balancer or CDN was not checked), and the link token is not consumed, so it can be retried for its whole
  5 minute lifetime (`ConfigurationService.getLinkTokenExpiryMinutes`). A link token is issued even for an unverified
  provider email (pinned by `OAuthUserLinkingServiceTest`).
- (After slice 19, behavior change approved by the user 2026-12-28, not a refactoring slice) Password account linking is
  retired, which closes the two records above about `POST /auth/oauth/link-confirmations` (the `500` conflict answer and
  the missing MFA, temporary password, rate limit and single-use safeguards). Removed: the route, `OAuthResource.linkConfirm`,
  `OAuthLinkConfirmationService`, the two request and response classes, the link token (`generateLinkToken`,
  `parseLinkTokenClaims`, `TokenPurpose.LINK_TOKEN`, `getLinkTokenExpiryMinutes`), the two `LinkOrCreateResult` link fields,
  the web `/oauth/link-confirm` screen and its API call, `OAuthLinkConfirmationServiceEligibilityTest` and the one link
  confirmation test in each of `SignInEligibilityHttpTest` and `IdentityProviderLinkInitiationHttpTest`. Changed:
  `OAuthUserLinkingService.linkOrCreateUser` throws `ExistingAccountNotLinkedException` for an eligible account matched by
  email, and `OAuthCallbackService` answers it with a `/sign-in?errorCode=OAUTH_ACCOUNT_LINK_REQUIRED` redirect, no
  tokens and a `DENY` audit row. Web error copy and the linked accounts help article now point to
  **Settings** > **Personal** > **Linked accounts**, and the single sign-on help article tells existing members to link
  there. The `OAUTH_LINK_CONFIRM` audit event type and its web label stay for
  past audit rows. Added `OAuthCallbackServiceExistingAccountTest` and `oauthErrorUtils.test.ts`. Verification:
  41 backend classes (`service/auth`, `service/identity`, `resource/auth`, `resource/identity`, both route contract
  tests and the filter exclusion test) passed 221 of 221 with `test`; web `npm test -- help-docs oauthErrorUtils
  identityProviderDisplayName` passed 37 of 37 and `npm run build` succeeded. The full backend and web suites were not
  run, and the sign-in page redirect was not tried in a browser with a real provider.
- (Same change, behavior approved by the user 2026-12-28) An organization with a verified domain and an active
  external provider but no active `INTERNAL` config refuses password sign-in for every account on that domain,
  member or not (`assertProviderAllowedForEmail` checks the email domain only). So
  `OAuthUserLinkingService.linkOrCreateUser` now links an eligible account matched by email and signs it in when all
  of these hold: the sign-in used the provider config of the organization that verified the domain, that config names
  its own tenant or Workspace domain (`OrganizationIdentityPolicyService.namesOwnDirectory`), the provider confirms
  the email, the account has an `ACTIVE` membership of that organization
  (`OrganizationMembershipService.isMember`; `INVITED`, `SUSPENDED`, `LEFT` and removed do not count) and it has no
  external provider link. The `SUCCESS` audit row of that sign-in says so. Otherwise the refusal above applies. A
  member added by an administrator gets an `ACTIVE` membership and a temporary password, which does not affect
  provider sign-in. For Microsoft the email counts as confirmed only when the app registration sends `xms_edov`.
- (Same change, read only) Still without a way in where password sign-in is refused: an unlinked account that is not
  a member, until an administrator adds it (`addAppUser` accepts a registered account), and a member whose provider
  sign-in does not meet the conditions above. An existing session can still link from Settings while it lasts.
  Added `OAuthCallbackServiceAutomaticLinkTest` (real callback, policy and linking services: own connection links,
  another organization's connection does not, Microsoft without `xms_edov` does not while it is not required to sign
  in), `OAuthAutomaticLinkMembershipPostgresTest` (non-member, member of another organization, inactive
  memberships, new member) and `OrganizationIdentityPolicyDirectoryTest`. Verification: 397 of 397 across
  `service/auth`, `service/identity`, `resource/auth`, `resource/identity`, both route contract tests and the
  filter exclusion test; web `npm test -- help-docs oauthErrorUtils identityProviderDisplayName` 37 of 37 and
  `npm run build` succeeded. Not tried against a real provider.
- (Same change, read only) `infra/cloudformation.yml` sets `APP_OIDC_MICROSOFT_REQUIRE_EDOV=false` with multi-tenant
  sign-in on. `GET /auth/oauth/{provider}/authorize` accepts any `orgIdpConfigId`, which
  `resolveTrustedOrganizationForOAuth` ignores when the email domain has no organization provider config. The OAuth state
  is not tied to the browser that started the flow, including the signed-in link flow.
- (Same change, read only) Password sign-in limits attempts per IP address, not per account.

---

## 4. What still needs to be done (pick one per session, run the full prompt phases)

1. Recommended next slice (behavior-preserving, verify the friction first; NO CHANGE is a valid outcome): the rule
   that every issued session carries a policy-scoped refresh cookie and a CSRF cookie. Evidence: the same
   `buildRefreshTokenCookieWithPolicy`, `generateCsrfToken`, `buildCsrfTokenCookie` sequence is written in
   `OAuthCallbackService` (the link callback and the ordinary callback),
   `SignInFlowService` (about 160-172) and `TokenRefreshService` (about 324-326). A likely owner is one method on
   `TokenIssuanceService` returning the existing `model/auth/SessionCookies`. Check first: (a) `SignInFlowService`
   falls back to `buildRefreshTokenCookie` when it finds no account for the request email, so that path is not
   identical; (b) `SignOutFlowService` also builds `SessionCookies` but clears them, so leave it out; (c) keep the
   refresh cookie built before the CSRF token. No test asserts these cookies on any of those paths (only
   `TokenIssuanceCookieSecurityTest` covers the cookie builders), so write characterization tests first. `OAuthCallbackServiceLinkEligibilityTest` shows the
   callback mocks.
   Second choice if that ends NO CHANGE: an `AppUser` predicate for the deactivated rule used by
   `signInEligibility()`, `PasswordResetService`, `TokenRefreshService` and `EndpointAuthorizationFilter` (section 3,
   slice 19). Check that each means "may not hold access" before touching it.
   Not recommended: moving the `/platform/users/**` resources out of `resource/user` (section 3, slice 15: a consistent
   route-subject convention), `requireOrganization` in the two platform organization services (section 3, slice 14), sharing two
   lines of sign-up provisioning error handling with `AppUserService` without the eligibility rule (section 2, slice 16), and
   removing the `INTERNAL` skip in `createLink` (section 3, slice 17: not provably dead).
2. Behavior changes that need explicit user approval first: the missing audit catalog entries for
   `ORG_SEQUENCE_*`, `ORG_VARIABLE_*` and `PERSONAL_VARIABLE_*`, aligning sequence and variable create
   authorization with update, delete and reset, the per-token exception handling in `resolveSequenceToken`, the
   `contains("{{SEQ:")` whitespace gap in `service/communication`, whether `CommunicationService.preview`
   should consume sequence values, one `{{SEQ:KEY}}` grammar for the notice renderer and the interpolator (the edge
   inputs in section 3, slice 5, would change outcome in one of the two paths; once approved, the change is one
   narrow method on `TemplateVariableInterpolator` replacing `SEQUENCE_TOKEN`, `sequenceKeysOf` and `withSequences`,
   with characterization tests added to `InformationRequestNoticeRendererTest` first), one communication
   visibility rule for workflows and clock policies (`PLATFORM` `isTemplate` difference), aligning the App
   Administrator denial across `service/organization` (`UnauthorizedException`, now in `PlatformOrganizationAdminGuard`;
   the HTTP status is already `403` in both modules), `service/subscription`
   (`ForbiddenException`, now in `PlatformSubscriptionAdminGuard`), `AppRoleAssignmentService.requireAppAdmin`
   (`SecurityException`, different audit details) and `InformationRequestHealthService.reportFor`, persisting `DENIED`
   audit rows for refused `@Transactional` platform mutations (section 3, slice 9), consistent `actor_role` on platform
   success audits, one refusal message for an ineligible account across the user trial routes (section 3, slice 13), one
   refusal status and message for an ineligible account across the self-service trial request routes (`403`) and the platform
   user routes (`400`) (section 3, slice 14), escaping `%` and `_` in the platform user search, routing sign-up provisioning
   through `AppUser.isRegisteredIndividualAccount()` (an upgraded temporary account that carries an `application` would no
   longer get a policy at sign-up; section 3, slice 16), making the sign-up and `AppUserService` provisioning and INTERNAL link
   `runCatching` blocks survive failures raised inside `@Transactional` calls (such a failure marks the transaction
   rollback-only and sign-up fails; the mechanism is run-verified, the real-bean case inferred; section 3, slice 16), and a
   new migration replacing the industry-specific tags in the `V22__platform_seed_data.sql`
   templates. Also: one response for an ineligible account across sign-in paths (section 3, slice 19), and a way in
   for unlinked accounts that do not meet the automatic linking conditions where an organization turns password
   sign-in off (end of section 3).

---
## 5. Practical notes for the next session

- Jakarta Persistence 4: `EntityManager.createNativeQuery` returns `StatementOrTypedQuery`, not `Query`. Mock that
  type, then stub `ofType(Array<Any?>::class.java)` to return a mocked `TypedQuery`.
- Org-scoped HTTP tests: an org member needs a `person` row linked via `app_user.person_id`, otherwise the filter
  returns `401 MEMBERSHIP_INACTIVE`. The active organization comes from the `X-Active-Organization-Id` header.
  BUSINESS tier with an ACTIVE `organization_subscription_policy` satisfies `VariableSubscriptionGuard`.
  A token from `InformationRequestSignedInCaller.signIn` has a fresh `auth_time`, which satisfies step-up.
- Under PowerShell, Maven writing to stderr can produce a non-zero exit code even when tests pass. Run through
  `cmd /c '... > log 2>&1'` and check `$LASTEXITCODE`, or read `target\surefire-reports\*.txt`.
- Never commit or push without explicit user permission (AGENTS.md).
- Correction to the old slice 2 plan text: Quarkus ArC documents support for intercepted self-invocation, so a
  bean calling its own non-private `@Transactional` method may run the interceptor. When extracting shared
  logic, put it in a `private` helper (never intercepted) rather than having one public intercepted method call
  another.
- To exercise the exception path of a native query in a unit test, stub `entityManager.createNativeQuery(any<String>())`
  with `thenThrow(PersistenceException(...))`; the error log line appears in the test output and is expected.
- The 13-class selection takes about 3 minutes with `package`, about 30 s of it in Testcontainers startup.
- (Slice 3) The test helper `com.docuhyphen.app.api.migration.execute(connection, sql, vararg Any?)` accepts
  `null` values (uses `setObject`), which is handy for nullable columns in SQL fixtures.
- (Slice 3) To seed PERSONAL variables without user-level plan setup, insert into `variable_definition`
  (`id, key, default_value, scope='PERSONAL', created_by_app_user_id, is_active`); `organization_id` must be null
  (check constraint `variable_owner_scope_consistent`).
- (Slice 3) Variable create and update over HTTP log `ERROR ... Audit action is not registered in the event
  catalog: ORG_VARIABLE_*` from `AuthAuditService`. Expected; it is the recorded catalog gap, not a test failure.
- (Slice 3) The 6-class variable selection with `package` takes about 2 to 3 minutes.
- (Slice 4) In Kotlin raw strings (`"""..."""`) escapes are not processed, so `"\t\u2003"` inside a JSON body
  reaches the server as JSON escapes and is decoded there. Handy for Unicode cases without non-ASCII source.
- (Slice 4) The `ResponseError` body field is `errorMessage` (`model/api/RequestsResponses.kt:11`); read it with
  `jsonPath().getString("errorMessage")`.
- (Slice 4) Sequence create runs `@EnforceAdminAction` before the body, so an invalid-key request also logs the
  `ORG_SEQUENCE_CREATE` audit catalog error (run-verified: 7 log lines for 7 sequence POSTs, 3 of them invalid).
  Variable create calls `AdminActionGuardService.enforce` after the key check, so invalid variable keys log
  nothing (6 lines for 6 valid variable POSTs). Expected, not a failure.
- (Slice 4) The 8-class variable selection with `package` takes about 2:16 min.
- (Slice 5) To compare regex behavior without creating repository files, pipe a single-quoted here-string ending in
  `/exit` into `jshell -q`. Kotlin `Regex` uses `java.util.regex`, so match results are identical; use `strip()` as
  the closest stand-in for Kotlin `trim()`.
- (Slice 5) `\s` in Kotlin `Regex` (no `UNICODE_CHARACTER_CLASS`) matches only ASCII whitespace, while Kotlin
  `trim()` strips Unicode whitespace. Check this whenever two parsers differ only in "regex whitespace" versus
  "trim afterwards".
- (Slice 5) A unit test that mocks `OrganizationGroupService` without stubbing it gets null organizations, so any
  organization-only branch (such as notice sequence allocation) silently goes untested.
- (Slice 6) `ResourceAuthorizationTest` no longer exists. Earlier `-Dtest` selections in section 2 that name it now
  match nothing for that name (not run; surefire may fail or silently skip it); use `CommunicationAuthorizationTest`,
  `SequenceAuthorizationTest`, `VariableAuthorizationTest` and `BlueprintAuthorizationTest` instead (only the ones
  for the module you touch).
- (Slice 6) For a test relocation, prove equivalence with the surefire XML reports: save the `testcase` names from
  `target\surefire-reports\TEST-<fqcn>.xml` before the change (the file for a deleted class stays in `target` until a
  clean, so read it before deleting), then `Compare-Object` with the new reports. A Python script that splits each
  class body at `@Test` / `private fun` / `private val` and compares blocks by name catches accidental edits.
- (Slice 6) In this tool, a `Select-String -Path` on a directory that no longer exists aborts the rest of the
  PowerShell command. Guard with `Test-Path` or run that check as its own command.
- (Slice 6) The 8-class authorization and tenant selection with `package` takes about 2 minutes and needs no Docker.
- (Slice 7) A `communication` row inserted by SQL needs `created_at` and `updated_at` (both `NOT NULL`, no default); a
  PERSONAL row needs `created_by_app_user_id` and a null `organization_id`. A `sequence_definition` row needs only
  `organization_id`, `name` and `key` (the rest have defaults). Preview of a PERSONAL communication needs an active
  organization membership (for the header filter) but no organization role.
- (Slice 7) Kotlin classes are mockable with plain `mock<...>()` (for example `AppUserLookupService`,
  `OrganizationLookupService`), so a preview unit test does not need repository mocks behind the lookups.
- (Slice 7) Inside mockito-kotlin `inOrder(mock) { verify(mock).method(...) }`, `verify` resolves to `InOrder.verify`;
  combine it with `verifyNoMoreInteractions` to pin both the chosen method and the call order.
- (Slice 7) The 6-class communication selection with `package` takes about 2:20 min, about 25 s of it in the one
  `@QuarkusTest` class.
- (Slice 8) To run Kotlin library code in jshell, the full Maven classpath is too long for the Windows command line
  (`The filename or extension is too long`). Get it with
  `.\mvnw.cmd -q dependency:build-classpath -Dmdep.outputFile=<file> -Dmdep.includeScope=compile`, then pass only the
  jars you need (`kotlinx-serialization-core-jvm`, `kotlinx-serialization-json-jvm`, `kotlin-stdlib`) plus
  `target\classes`. From Java: `JsonKt.Json(Json.Default, b -> { b.setIgnoreUnknownKeys(true); return Unit.INSTANCE; })`,
  `BuiltinSerializersKt.serializer(kotlin.jvm.internal.StringCompanionObject.INSTANCE)`, and a Kotlin `object` through
  `INSTANCE` (for example `WorkflowSpecJson.INSTANCE.getInstance()`).
- (Slice 8) jshell output lines can carry prompt fragments, so a `^PREFIX` filter drops some of them. Print a marker
  such as `ROW ` and cut each line at `IndexOf('ROW ')`. Print list sizes and escape non-ASCII yourself; the console
  shows `?` or mojibake and `List.toString()` makes `[""]` look like `[]`.
- (Slice 8) The four content services (`CommunicationService`, `DocumentLibraryService`, `BlueprintDefinitionService`,
  `WorkflowDefinitionService`) can be unit-tested with plain `mock()` for every constructor argument when the rows are
  PERSONAL and owned by the caller and both roles are false: no authorization stubs are needed. Unstubbed
  repository methods returning `List` give an empty list (for example `findActiveForDefinition`).
- (Slice 8) A quick mutation check shows that new tests really guard a shared helper: save the file bytes, apply a
  one-line mutation, run the unit classes with `test`, restore the bytes and compare `Get-FileHash`, then rerun the
  classes so `target\classes` is rebuilt from the restored source.
- (Slice 8) Source files are CRLF without BOM. `[IO.File]::ReadAllText` / `WriteAllText` keep both. When removing a
  block with a regex, compare `\r\n\r\n\r\n` counts with `git show HEAD:<path>` to catch leftover blank lines.
- (Slice 8) The 19-class content-tags selection with `package` takes about 2:25 to 2:40 min, about 25 s of it in
  `CommunicationGeneralTagsHttpTest`.
- (Slice 9) An App Administrator for HTTP tests needs only an `app_user` row (with a `person`) plus
  `INSERT INTO app_role_assignment (id, app_user_id, role_name, granted_at, is_active) VALUES (?, ?, 'APP_ADMIN', now(), true)`;
  no organization membership or `X-Active-Organization-Id` header is needed for `/platform/**` routes. A token from
  `InformationRequestSignedInCaller.signIn` satisfies `@EnforceAdminAction` step-up.
- (Slice 9) To check audit rows from an HTTP test, read `audit_outbox` by `actor_id` (columns `event_type_key` such as
  `platform.user_subscription_policy.view`, `outcome`, `target_type`, `target_id`, `actor_role`, `owner_type`, `reason`)
  and count rows before and after each call; rows written inside a rolled-back `@Transactional` method disappear.
- (Slice 9) `AuthAuditService.mapOutcome` stores `DENY` and `DENIED` the same way, so a persisted-row check cannot tell
  them apart; pin the exact `emit` arguments with a mock (`verify(audit).emit(action = ..., outcome = "DENIED", ...)`
  with named arguments fills the defaults, then `verifyNoMoreInteractions`).
- (Slice 9) In a `forEach` over test cases, the first failing case stops the loop, so one mutation can mask another.
  Run mutation checks one at a time.
- (Slice 9) JUnit `assertAll` with a Kotlin `List` needs `Executable { ... }` elements; plain lambdas do not compile
  (`Argument type mismatch ... 'Executable' was expected`). A test lambda typed `(X) -> Any?` passed to `assertThrows`
  gives an "Unused return value" compiler warning; type it `(X) -> Unit`.
- (Slice 9) Some test files are LF-only in the working tree (for example under `service/subscription`); the edit tool
  keeps their style, and `git diff --check` then prints LF-to-CRLF warnings that are not errors.
- (Slice 9) The 11-class subscription selection with `package` takes about 2:25 min, about 27 s of it in
  `PlatformSubscriptionAdminAccessHttpTest`; it needs Docker.
- (Slice 10) A successful `@EnforceAdminAction` method writes its own `SUCCESS` row (same `event_type_key`, no target,
  no `actor_role`, no reason) besides the service's audit. When pinning rows per call, sort them: both rows come from
  one transaction and their `occurred_at` order is not something to rely on.
- (Slice 10) The platform organization routes need no organization membership or `X-Active-Organization-Id` header;
  the slice 9 `registeredUser` and `organization()` SQL fixtures work as is. Insert the organization with
  `is_active = FALSE, verification_complete = FALSE` to observe the status `PATCH` change through the flags.
- (Slice 10) `PlatformOrganizationServiceTest`, `PlatformOrganizationStatusServiceTest` and
  `PlatformOrganizationAuthorizationMatrixTest` are LF-only in the working tree; the edit tool keeps that.
- (Slice 10) The 6-class organization selection with `package` takes about 2:17 to 2:19 min, about 28 s of it in
  `PlatformOrganizationAdminAccessHttpTest`; it needs Docker.
- (Slice 11) `docker --version` succeeds even when the daemon is stopped. Check `docker info` instead. When Docker
  Desktop is stopped, the `@QuarkusTest` boot fails with `InvalidPathException: Illegal char <:> at index 15: PATH removed
  C:\Program Files\jdk-11.0.1\bin` from a Testcontainers fallback strategy; the real cause is the missing
  `//./pipe/docker_engine`. Start it with `Start-Process 'C:\Program Files\Docker\Docker\Docker Desktop.exe'` and poll
  `docker info` (ready in under a minute here).
- (Slice 11) To pin audit payload keys over HTTP, read `audit_outbox.payload_json` and parse it with
  `kotlinx.serialization.json.Json.parseToJsonElement(...).jsonObject`; drop `source_ip`, which depends on the client.
  Select the service row with `actor_role = 'APP_ADMIN'` to skip the `@EnforceAdminAction` row.
- (Slice 11) `verify(audit).emitRequired(action = ..., ...)` with named arguments works like `emit` (defaults are
  filled). Inside a loop over cases on a class-level mock, call `clearInvocations(mock)` first so `verify` and
  `verifyNoMoreInteractions` see one case only.
- (Slice 11) The 11-class feature entitlement selection with `package` takes about 2:21 to 2:23 min, about 27 s of it in
  the first `@QuarkusTest` class; it needs Docker.
- (Slice 12) Making a method of an `@ApplicationScoped` bean `private` is safe for in-class calls: the client proxy
  forwards the public call to the instance, and the private call runs there without interception. The `package` Quarkus
  build accepted it with no warning. A `mock<...>()` of the class in other tests is unaffected unless they stub the method.
- (Slice 12) To move unit tests to another entry point, edit the tests first and run them on the original production code,
  then compare the surefire `testcase` names. After the production edit, a one-line mutation through the new entry point
  shows the moved tests still guard the rule.
- (Slice 12) The 11-class feature entitlement selection with `package` took 2:26 to 2:29 min; it needs Docker.
- (Slice 13) SQL fixture for an application account: `INSERT INTO application (is_active, created_date, id, api_key,
  api_secret_hash, application_type, name) VALUES (TRUE, now(), ?, ?, ?, 'SERVICE', ?)` (V1's `api_secret` was renamed in V29;
  `role_name`, `owner_organization_id` and `granted_capabilities` have defaults), then `app_user.application_id` (unique). A
  temporary account is the same `app_user` insert with `is_temporary = TRUE`.
- (Slice 13) To pin a message you do not know yet, put a placeholder such as `OBSERVE` in the expected value and run the test
  on the original code: the assertion output prints the actual body. Replace it before the baseline run.
- (Slice 13) In a test fixture class, an `init` block placed after the mock properties can stub them (`whenever(...)`), because
  Kotlin runs property initializers and `init` blocks in source order.
- (Slice 13) The 11-class account eligibility selection with `package` took 2:31 to 2:32 min, about 26 to 31 s of it in the
  first `@QuarkusTest` class; it needs Docker.
- (Slice 14) `InformationRequestSignedInCaller.signIn` also works for temporary and application-bound `app_user` rows (slice 13
  SQL fixtures), and `EndpointAuthorizationFilter` lets those tokens through, so service-level account-type refusals can be
  tested over HTTP.
- (Slice 14) `AppUserService` can be unit-tested with plain `mock()` for its 11 bean arguments plus `AuthTokenContext()`.
  Stub `AppUserRepository.save(input)` to control which account `create` passes on.
- (Slice 14) `verify(policyService).ensureUserPolicy(id)` matches a production call that relies on Kotlin default arguments,
  because both go through the same `$default` bridge and record the filled-in defaults.
- (Slice 14) Adding a function (not a property) to an `@Entity @Serializable` class is invisible to kotlinx serialization and to
  Hibernate field access; the `package` Quarkus build accepted it with no warning.
- (Slice 14) The `create` tool needs the parent directory; create a new mirrored test package with `New-Item -ItemType Directory`
  first (`src\test\kotlin\...\service\user` did not exist).
- (Slice 14) `package` logs of the `@QuarkusTest` classes contain AWS SDK `SdkClientException` stack traces (no real storage
  endpoint in tests). They are noise, not failures; filter the log for `Tests run:` and `BUILD`.
- (Slice 14) The 9-class account-type selection with `package` took 2:45 to 2:54 min (the first `@QuarkusTest` boot with
  migrations about 30 s); it needs Docker.
- (Slice 15) To assert a list endpoint and its `total` in the shared Testcontainers database, give every fixture row a random
  token (in the email or names) and search by it. For a blank-query case, compute the expected `total` and order with SQL in
  the same test (`SELECT count(*) ...`, `ORDER BY lower(email) LIMIT n`); compare lower-cased emails.
- (Slice 15) RestAssured `queryParam` URL-encodes the value, so `%`, `_` and leading or trailing spaces reach the JAX-RS
  `@QueryParam` unchanged (run-verified with padded and wildcard queries).
- (Slice 15) A one-file mutation loop that works in PowerShell: read the bytes, `[IO.File]::WriteAllText($p, $text.Replace(a, b),
  (New-Object Text.UTF8Encoding $false))` (keeps CRLF and no BOM), run the class, then `[IO.File]::WriteAllBytes($p, $orig)` and
  compare `Get-FileHash`. Rerun the class afterwards so `target\classes` matches the restored source.
- (Slice 15) The 8-class platform user list selection with `package` took 2:57 to 3:07 min (about 30 s in the first
  `@QuarkusTest` boot); it needs Docker.
- (Slice 16) The revision can move between sessions: slices 1 to 15 were committed as `0e1963fe`, and this file is now tracked
  (edits show as ` M`). Record the new `HEAD`, recount `git status`, and compare against your own snapshot, not an older one.
- (Slice 16) `SignUpCompletionIntegrationTest` (`AuthPostgreSQLResource`, `restrictToAnnotatedClass = true`) calls the real
  `SignUpService` bean directly with SQL fixtures (`insertSignUp` with code `246810`, `insertAccount(email, temporary)`), so
  sign-up side effects can be pinned without HTTP. It gets its own Quarkus boot.
- (Slice 16) `QuarkusMock.installMockForType(mock, SomeRepository::class.java)` works for a `@RequestScoped` repository for one test
  only. The mock replaces the bean instance, so the bean's own interceptors (for example `@Transactional` on `BaseRepository.save`)
  do not run; it cannot reproduce an interceptor-driven rollback.
- (Slice 16) `IllegalStateException: Syncs are not allowed to be registered when the transaction is in state 1` means the
  transaction was marked rollback-only (state 1), typically by a `@Transactional` interceptor that saw a runtime exception the
  caller then swallowed.
- (Slice 16) For `/auth/identity-providers` an `app_user` row inserted by SQL with any non-blank `password` (and a
  `password_salt`) is enough; no person row, membership or `X-Active-Organization-Id` header is needed. RestAssured
  `response.jsonPath().getList<Map<String, Any?>>("$")` reads a root JSON array.
- (Slice 16) The 7-class sign-up and identity selection with `package` took 3:42 to 3:43 min (three Quarkus boots:
  `DocumentVersionStoragePostgreSQLResource`, `AuthAbuseControlResource` with Redis, `AuthPostgreSQLResource`); it needs Docker.
- (Slice 17) `QuarkusMock.installMockForType(mock, IdentityProviderLinkRepository::class.java)` also works for HTTP requests in a
  `@QuarkusTest` (the request thread sees the mock for that test only). Sign in with `InformationRequestSignedInCaller.signIn`
  before or after installing it; the sign-in does not touch that repository. Stub every repository method the path reads (for
  example `findAllByAppUserId` for unlink), because unstubbed list methods return `[]`.
- (Slice 17) Password setup revokes all sessions of the account, so a second `POST /auth/identity-providers/internal/password-setup`
  in the same test needs a new `InformationRequestSignedInCaller.signIn` and `currentPassword`. A strong synthetic password needs at
  least 12 characters with upper case, lower case, a digit and a symbol (`Synthetic-Passw0rd!`).
- (Slice 17) Sending RestAssured JSON bodies as raw strings with `contentType(ContentType.JSON)` avoids depending on an object
  mapper in tests; read error bodies with `response.jsonPath().getMap<String, Any?>("$")`.
- (Slice 17) A text replace used as a mutation can hit more than one site (here the slice 16 backfill `if` had the same text).
  Count the matches before running and report which tests each site broke.
- (Slice 17) The working tree can gain unrelated entries during a session (here `web-app/.../AppLogoStyles.tsx` and
  `website/PLAN.md`). Compare `git status` with your snapshot and report entries you did not create instead of touching them.
- (Slice 17) The 6-class identity selection with `package` took 2:14 to 2:34 min (one Quarkus boot,
  `DocumentVersionStoragePostgreSQLResource`); it needs Docker.
- (Slice 18) Redis-backed paths (for example the OAuth state written by link initiation) work in a `@QuarkusTest` that uses
  `DocumentVersionStoragePostgreSQLResource`; no extra Redis test resource was needed (run-verified).
- (Slice 18) `AuthenticationService` is `@RequestScoped`. From a test thread, wrap the call in
  `Arc.container().requestContext().activate()` / `terminate()`, as `InformationRequestSignedInCaller.signIn` does.
- (Slice 18) `OAuthStateService.createSignedState` has 8 parameters; a mockito stub needs a matcher for every one, including
  the defaulted ones.
- (Slice 18) This file has mostly CRLF lines with a few bare LF lines; edit it in a way that keeps each line's ending.
- (Slice 19) Run Maven from the PowerShell tool: `cmd /c '.\mvnw.cmd "-Dtest=..." package > "<log>" 2>&1'`. From Git
  Bash the quoting of `cmd //c` is mangled and nothing runs, while the shell still reports exit code 0.
- (Slice 19) In a `SignInService.initiateSignIn` unit test, give the account `isPasswordTemporary = true` to stop
  right after the eligibility check without stubbing MFA.
- (Slice 19) An `app_user` row with `multifactor_authentication_type = 'EMAIL'`, a BCrypt password and a
  `password_salt` is enough for `POST /auth/sign-in/initiation` refusals over HTTP; it needs no `person` row or
  signed-in caller.
- (Slice 19) The 10-class authentication selection with `package` takes about 3:05 min (two Quarkus boots); it needs
  Docker.
