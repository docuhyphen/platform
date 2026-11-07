# Fluent 2 design compliance audit: web-app

Date: 2026-11-07

Scope: `web-app/src`, 1,707 component files (tests excluded).

Reference: the Fluent 2 [Design principles](https://fluent2.microsoft.design/design-principles) page and the other pages in its Design language section: [Color](https://fluent2.microsoft.design/color), [Elevation](https://fluent2.microsoft.design/elevation), [Iconography](https://fluent2.microsoft.design/iconography), [Layout](https://fluent2.microsoft.design/layout), [Material](https://fluent2.microsoft.design/material), [Motion](https://fluent2.microsoft.design/motion), [Shapes](https://fluent2.microsoft.design/shapes) and [Typography](https://fluent2.microsoft.design/typography). The Design principles page has no child pages of its own, so "sub pages" was read as those eight pages. All were read on 2026-11-06.

## How this was checked

- A deterministic scan of every source file collected the raw evidence: motion declarations, typography and color tokens, icon-only buttons and labels, breakpoints, fixed sizes, shapes, shadows and overlays.
- Contrast ratios were computed from the app's real theme. The scan ran `createLightTheme` and `createDarkTheme` from `@fluentui/tokens` with the custom brand ramp and the dark-mode overrides in `context/theme.ts` (Appendix A).
- Five reviewers judged the scan output, one per group of Fluent pages. Four more reviewed how the screens are composed: the Exchanges workspace, Information Requests, Settings, and the shell with auth and admin.
- Seven independent verifiers then tried to refute every finding against the code. None was refuted: 57 were confirmed as stated and 37 were confirmed with corrections. The corrected severity, counts and line numbers are the ones used below.
- This was static analysis only. The app was not run in a browser, so responsive and contrast results come from the styles and token values.

## Summary

| Principle | High | Medium | Low |
|---|---|---|---|
| One for all, all for one | 5 | 3 | 1 |
| Natural on every platform | 2 | 6 | 3 |
| Built for focus | 0 | 5 | 4 |
| Unmistakably Microsoft (design language consistency) | 0 | 2 | 8 |
| Total | 7 | 16 | 16 |

One more item, P1 (pill-shaped buttons), is a deliberate project rule in `AGENTS.md` that diverges from Fluent 2, so it is listed separately.

Suggested order of work:

1. **O1**: name the 112 icon-only buttons. Most fixes are mechanical: change Tooltip `relationship="description"` to `"label"`.
2. **O2**: fix the dark theme in `context/theme.ts`. One file resolves most of the failing text contrast across about 120 usages.
3. **O3**: remove the 30% opacity on the header workspace name (one style).
4. **O4 and O5**: label the unnamed form controls and make audit rows and other click-only elements keyboard operable.
5. **N1 and N2**: give the help panel and onboarding a phone layout.
6. **F2 and F3**: stop failing silently, and give the recipient flow real end states.
7. **F1**: allow one primary action per surface.
8. **O6**: add one shared reduced-motion rule.

## What already follows Fluent 2

- Colors and spacing come from tokens almost everywhere. The only hex colors are the Google and Microsoft logo marks on the social sign-in buttons, and there is one spacing literal (a visually hidden `margin: -1px`).
- The app uses Fluent v9 components and Fluent system icons throughout. Regular and Filled pairs go through `bundleIcon` (112 uses).
- Corner radii use tokens: 142 token uses against 5 literals.
- Light, dark and system themes exist and the choice persists per user (the Color page asks to "let people personalize their color scheme").
- The seven page and step transitions already honour `prefers-reduced-motion`, and so do three other animated surfaces.
- Most text uses Fluent typography components (about 990 uses), and font sizes always come from tokens.
- Many destructive actions already confirm first (Workflows, Document Library, Groups).

---

## One for all, all for one

### O1. Icon-only buttons have no accessible name (High)

- **Status**: Fixed 2026-11-07 (not committed). 55 Tooltips switched to `relationship="label"`, 57 buttons given an `aria-label` (sort buttons are named "Sort order" and keep the current order as their description), and the Start Exchange SplitButton names its primary action. A re-scan finds no icon-only button without a name.
- **Fluent 2**: Iconography: icons "should always be recognizable, functional, and easily understood". One for all, all for one.
- **Evidence**: 112 icon-only buttons (Appendix B).
  - 62 are wrapped only in `Tooltip relationship="description"`. That sets `aria-describedby`, not a name.
  - 48 have no `aria-label`, no label Tooltip and no title.
  - 2 rely on `title` only.
  - By area: settings 61, exchanges 26, authorization 9, exchange-initiation 5, audit 4, shared components 4, onboarding 2, recipient flow 1.
  - Examples: the pagination bars ([AuditEventTablePagination.tsx:51](web-app/src/app/audit/components/audit-event-table/AuditEventTablePagination.tsx#L51), [ExchangeListPagination.tsx:33](web-app/src/app/exchanges/components/exchange-list/exchange-list-pagination/ExchangeListPagination.tsx#L33)); the Exchange header Add document, Edit and Manage access buttons ([ExchangeDetailsHeaderInlineActions.tsx:24](web-app/src/app/exchanges/components/exchange-details-header/exchange-details-header-inline-actions/ExchangeDetailsHeaderInlineActions.tsx#L24)); row menu triggers ([SequenceActionsMenu.tsx:18](web-app/src/app/settings/organization-sequences-tab/sequence-actions-menu/SequenceActionsMenu.tsx#L18)); the sign-in dismiss button ([SignIn.tsx:50](web-app/src/app/authorization/sign-in/SignIn.tsx#L50)).
  - On phones the Start Exchange SplitButton renders icon-only with no name ([ExchangeInitiationDialogTrigger.tsx:46](web-app/src/app/exchange-initiation/components/exchange-initiation-dialog-trigger/ExchangeInitiationDialogTrigger.tsx#L46)).
- **Impact**: Screen readers announce these as "button" with no purpose, and voice control users cannot target them.
- **Fix**: Use `relationship="label"` on the Tooltip (Fluent's pattern for icon-only buttons) or add `aria-label`. A shared pagination component would fix nine pagination bars at once.

### O2. The custom dark theme drops text below 4.5:1 (High)

- **Status**: Fixed 2026-11-07 (not committed). The lightened dark backgrounds are kept. [theme.ts](web-app/src/context/theme.ts) now raises every dark text foreground below 4.5:1 on `colorNeutralBackground1`: brand tokens move up the brand ramp (link and brand text become brand 130, #77AFEB) and the others are lightened just enough (for example red #e68a8d, danger #e58b93, green #62b662, Foreground4 #a3a3a3). `theme.test.ts` guards this.
- **Fluent 2**: Color: "Ensure contrast that's perceivable to people with low-visibility or color-blindness". Typography: "Standard text must have a contrast ratio of at least 4.5:1".
- **Evidence**: [theme.ts:53-105](web-app/src/context/theme.ts#L53) lightens 38 dark tokens by 8%, including every neutral background, while the foreground tokens stay unchanged. Dark `colorNeutralBackground1` (cards, dialogs, inputs) becomes #3a3a3a instead of Fluent's #292929.
  - On that surface: the link color is 2.89:1, brand text 3.48:1, `colorStatusDangerForeground1` 3.26:1, red, green and dark orange status text 4.07 to 4.26:1, and `colorNeutralForeground4` 3.99:1. Full table in Appendix A.
  - The custom brand ramp adds a second cause: even on Fluent's default #292929, the link color (brand 100) is 3.70:1 and brand 110 is 4.45:1. `colorStatusDangerForeground1` is 4.16:1 there too.
- **Affected usages**:
  - `colorPaletteRedForeground1`: 52, mostly error and validation text.
  - `colorStatusDangerForeground1`: 26.
  - `colorBrandForeground1`: 29, about two thirds of them text. Examples: the help article links ([HelpDocumentationSidebarStyles.tsx:75](web-app/src/app/components/help-docs/HelpDocumentationSidebarStyles.tsx#L75)) and the recipient overview ([NoAuthExchangeOverviewStyles.tsx:51](web-app/src/app/no-auth-exchange/components/exchange-overview/NoAuthExchangeOverviewStyles.tsx#L51)).
  - `colorNeutralForeground4`: 12, about half informative text. Example: [ExchangeAuditTabStyles.tsx:22](web-app/src/app/exchanges/components/exchange-audit-tab/ExchangeAuditTabStyles.tsx#L22).
  - Fluent's own components that use these tokens internally, such as Link.
- **Fix**:
  - Stop lightening the dark neutral backgrounds, or lighten the foregrounds to match.
  - In dark mode, point `colorBrandForegroundLink`, `colorBrandForeground1` and `colorNeutralForeground2BrandHover` at brand 130 (#77AFEB). That is 6.32:1 on #292929, and still 4.94:1 on #3a3a3a.
  - Use `colorPaletteRedForeground1` (5.20:1 on #292929) for error text instead of `colorStatusDangerForeground1`.
  - Use `colorNeutralForeground3` instead of `colorNeutralForeground4` for text that carries information.

### O3. The active workspace name in the header is at 30% opacity (High)

- **Status**: Fixed 2026-11-07 (not committed). `mainHeaderOrgTitle` uses `colorNeutralForeground3` instead of opacity.
- **Fluent 2**: Typography contrast (4.5:1). Color: use lighter neutrals, not transparency, to subdue text.
- **Evidence**: `mainHeaderOrgTitle` sets `opacity: 0.3` ([GlobalStyles.tsx:47](web-app/src/GlobalStyles.tsx#L47)) and is used on the workspace name in the header ([MainMenu.tsx:45](web-app/src/app/components/main-menu/MainMenu.tsx#L45)). That is 1.88:1 in light mode and 2.47:1 in dark mode.
- **Impact**: This label is the only always-visible indication of which workspace (Personal or an organization) is active.
- **Fix**: Remove the opacity and use `colorNeutralForeground3` (6.19:1 light, 5.07:1 dark).

### O4. Form controls without a programmatic label (High)

- **Status**: Fixed 2026-11-07 (not committed). 57 controls given `aria-label` (or `aria-labelledby` for the MFA dialog radio group) matching their visible text, and the person pickers take an `ariaLabel` prop for the three callers without a Field label. The controls the scan still lists are labelled by an enclosing Field or native label.
- **Fluent 2**: One for all, all for one: controls must be usable with assistive technology. Fluent's pattern is `Field` with `label`.
- **Evidence**:
  - **Workflow designer step forms**: Select and Input controls sit next to plain `Text` with no `Field`, `htmlFor` or `aria-label` ([StepIdentityFields.tsx:24](web-app/src/app/settings/workflows-tab/step-card/step-identity-fields/StepIdentityFields.tsx#L24), [OutcomeField.tsx:28](web-app/src/app/settings/workflows-tab/step-card/outcome-field/OutcomeField.tsx#L28), [ApprovalSlaFields.tsx:36](web-app/src/app/settings/workflows-tab/step-card/approval-sla-fields/ApprovalSlaFields.tsx#L36), [ConditionExpressionBuilder.tsx:34](web-app/src/app/settings/workflows-tab/step-card/condition-expression/ConditionExpressionBuilder.tsx#L34)). Inputs at least get their placeholder as a fallback name; the Selects get none.
  - **Placeholder-only or unlabeled controls elsewhere** (about 18 confirmed of 24 candidates): [ActionRequiredCard.tsx:109](web-app/src/app/exchanges/components/exchange-workflow-tab/ActionRequiredCard.tsx#L109), [DocumentTypeDropdown.tsx:19](web-app/src/app/exchange-initiation/components/exchange-initiation-documents-card/document-type-dropdown/DocumentTypeDropdown.tsx#L19), [OrganizationGroupCombobox.tsx:32](web-app/src/app/exchange-initiation/components/exchange-initiation-recipients-tab/my-organization-recipients/organization-group-combobox/OrganizationGroupCombobox.tsx#L32), [SchemaBindingsEditor.tsx:69](web-app/src/app/settings/fields-tab/schema-bindings-editor/SchemaBindingsEditor.tsx#L69), and the approval comment box ([PendingApprovalsTab.tsx:97](web-app/src/app/components/main-menu/notifications-panel/pending-approvals-tab/PendingApprovalsTab.tsx#L97)).
  - **Audit scope Dropdown** has no label ([AuditWorkspace.tsx:118](web-app/src/app/audit/AuditWorkspace.tsx#L118)).
- **Fix**: Wrap each control in `Field label=...`, or add `aria-label` where no visible label is wanted. Keep placeholders as hints only.

### O5. Interactions that only work with a mouse (High)

- **Status**: Fixed 2026-11-07 (not committed). Audit rows have a link in the first cell (new `AuditEventTableRow`), carousel dots are buttons and focus pauses autoplay, workflow instance rows and token hints are keyboard operable (`role="button"`, InteractionTag), the recipient Choose file button opens the file input through a ref, and the help panel handle is a focusable `separator` resized with the arrow keys, Home and End.
- **Fluent 2**: One for all, all for one.
- **Evidence**:
  - **Audit event rows** open the detail drawer only through a row `onClick`, with no focusable element or key handler ([AuditEventTable.tsx:110](web-app/src/app/audit/components/audit-event-table/AuditEventTable.tsx#L110)). The same table is used in the Exchange audit tab and Profile security events. The drawer is the only way to see full audit evidence.
  - **Clickable spans, divs and Badges** with no role, `tabIndex` or keys: the carousel dots ([SignInSignUpTipsCarousel.tsx:75](web-app/src/app/authorization/carousel/SignInSignUpTipsCarousel.tsx#L75)), workflow instance rows ([WorkflowInstanceRow.tsx:18](web-app/src/app/settings/workflows-tab/workflow-instance-dashboard/workflow-instance-row/WorkflowInstanceRow.tsx#L18)) and the token hint Badges ([CommunicationTokenHints.tsx:28](web-app/src/app/settings/communications-tab/communication-details-tab/communication-token-hints/CommunicationTokenHints.tsx#L28)).
  - **The recipient "Choose file" button** has no `onClick`. The picker opens only through an invisible file input nested inside it, so Enter or Space on the button does nothing, and the input is an unlabeled second tab stop ([NoAuthExchangeDocumentCard.tsx:78](web-app/src/app/no-auth-exchange/components/document-list/document-card/NoAuthExchangeDocumentCard.tsx#L78)).
  - **The help panel resize handle** works only by dragging. Its `aria-label` sits on a div with no role or `tabIndex` ([HelpDocumentationSidebar.tsx:56](web-app/src/app/components/help-docs/HelpDocumentationSidebar.tsx#L56)).
- **Fix**:
  - Use DataGrid row focus, or a link-style Button in the first cell, for the audit rows.
  - Use Button or Link for the other clickables.
  - Open the file input from the Button's `onClick` through a ref.
  - Give the resize handle `role="separator"` and arrow-key resizing.

### O6. Movement without a reduced-motion path (Medium)

- **Fluent 2**: Motion: "Design for and include a 'no motion' setting for your app or website as recommended by the WCAG."
- **Evidence**:
  - **Nine scale, translate and size animations** have no guard in their file or their importer: [ExchangeDocumentPreviewerStyles.tsx:41](web-app/src/app/exchanges/components/exchange-document-preview/ExchangeDocumentPreviewerStyles.tsx#L41) and :82, [EnlargedPreviewHeaderStyles.tsx:28](web-app/src/app/exchanges/components/exchange-document-preview/enlarged-preview-header/EnlargedPreviewHeaderStyles.tsx#L28), [PdfPageItemStyles.tsx:24](web-app/src/app/exchanges/components/exchange-document-preview/pdf-page-item/PdfPageItemStyles.tsx#L24), the Exchange list width ([ExchangeListStyles.tsx:17](web-app/src/app/exchanges/components/exchange-list/ExchangeListStyles.tsx#L17)), [ExchangeDetailsHeaderStyles.tsx:38](web-app/src/app/exchanges/components/exchange-details-header/ExchangeDetailsHeaderStyles.tsx#L38), [ExchangeDocumentsListStyles.tsx:25](web-app/src/app/exchanges/components/exchange-document-list/ExchangeDocumentsListStyles.tsx#L25) and [ExchangeDocumentMetadataStyles.tsx:18](web-app/src/app/exchanges/components/exchange-document-sidebar/document-metadata/ExchangeDocumentMetadataStyles.tsx#L18).
  - **Eight smooth programmatic scrolls** ignore the preference, for example [useDocumentStrip.ts:33](web-app/src/app/exchanges/components/exchange-document-list/useDocumentStrip.ts#L33), [usePreviewPageNavigation.ts:100](web-app/src/app/exchanges/components/exchange-document-preview/usePreviewPageNavigation.ts#L100) and [ExchangeInitiationDialogTabs.tsx:40](web-app/src/app/exchange-initiation/components/exchange-initiation-dialog-title-section/ExchangeInitiationDialogTabs.tsx#L40).
  - **Eight small opacity, color or shadow transitions** have no guard either. They are low impact.
- **Fix**: One shared reduced-motion rule (the existing guard in `ExchangesSectionStyles` shows the pattern), and `behavior: "auto"` when `useMediaQuery("(prefers-reduced-motion: reduce)")` matches.

### O7. Color as the only signal (Medium)

- **Fluent 2**: Color: "Don't use color as the only way to communicate." Semantic colors should be paired "with other indicators".
- **Evidence**:
  - **Exchange status in the details header** is shown only by a 5px colored left border for five statuses, with no text or badge ([ExchangeDetailsHeader.tsx:25](web-app/src/app/exchanges/components/exchange-details-header/ExchangeDetailsHeader.tsx#L25), [ExchangeDetailsHeaderStyles.tsx:77-100](web-app/src/app/exchanges/components/exchange-details-header/ExchangeDetailsHeaderStyles.tsx#L77)). Status text appears only on the Details tab, which some roles cannot see.
  - **Unread notifications** use a danger-red CounterBadge, red tab text and a red dot. The bell's accessible name never includes the count ([NotificationsPanel.tsx:40](web-app/src/app/components/main-menu/notifications-panel/NotificationsPanel.tsx#L40), [NotificationsPanelStyles.tsx:36](web-app/src/app/components/main-menu/notifications-panel/NotificationsPanelStyles.tsx#L36)).
  - **Onboarding progress** steps differ only by near-identical location icons and opacity, with no text status or `aria-current` ([OnBoardingBreadcrumbs.tsx:35](web-app/src/app/onboarding/onboarding-breadcrumbs/OnBoardingBreadcrumbs.tsx#L35)).
  - **No `forced-colors` rules exist anywhere.** The header status colors and the selected document card ([ExchangeDocumentsListStyles.tsx:185](web-app/src/app/exchanges/components/exchange-document-list/ExchangeDocumentsListStyles.tsx#L185)) collapse to one color in Windows high-contrast mode.
  - **Workflow graph** not-reached and skipped nodes are dimmed with opacity 0.45 to 0.75 ([workflowNodeStyleFragments.ts:20](web-app/src/app/settings/workflows-tab/workflow-graph/workflowNodeStyleFragments.ts#L20)). This is low impact.
- **Fix**:
  - Show the Exchange status as a Badge with text next to the name.
  - Put the unread count in the bell's name and use a brand or informative counter.
  - Use `aria-current="step"` plus a text status for onboarding.
  - Add `forced-colors` rules for border-only indicators.

### O8. Settings save results are not announced (Medium)

- **Fluent 2**: Motion, accessible motion: "Consider other ways of communicating information... like using ARIA live regions".
- **Evidence**: The security session policy card shows save errors in plain divs with no `role="alert"`, shows nothing on success, and changes the Save label silently ([IdpSessionPolicyCard.tsx:49](web-app/src/app/settings/organization-tab/security-session-policy-section/idp-session-policy-card/IdpSessionPolicyCard.tsx#L49), :68).
- **Fix**: Use a MessageBar or `role="alert"` for errors and a polite `role="status"` confirmation for success.

### O9. Global 6px scrollbars with a low-contrast thumb (Low)

- **Evidence**: [index.css:16-29](web-app/src/index.css#L16) restyles every scrollbar to 6px using `colorNeutralStroke1` (#d1d1d1, 1.53:1 on white).
- **Impact**: The scrollbars are hard to see and to grab, and the rule overrides the platform's own scrollbars (see also Natural on every platform).
- **Fix**: Use `colorNeutralStrokeAccessible` and a wider thumb, or keep native scrollbars outside custom panes.

---

## Natural on every platform

### N1. The help panel takes over the screen on phones (High)

- **Status**: Fixed 2026-11-07 (not committed). At 768px and below the panel covers the full width as an overlay, the spacer and resize handle are hidden, so the app keeps its width underneath. The height uses `100dvh` with a `100vh` fallback, and the starting width is clamped. The 768px cut-off matches the app's existing mobile breakpoint and the sign-in card rather than Fluent's 640px (see N7). The existing fixed panel was kept instead of moving to Drawer components.
- **Fluent 2**: Layout, responsive design: re-architect so small screens show one focused view.
- **Evidence**: The help panel is a fixed `aside` with a flex spacer of the same width beside the app.
  - The width starts at an unclamped 400px ([useHelpPanelResize.ts:6](web-app/src/app/components/help-docs/useHelpPanelResize.ts#L6)). The 320px minimum clamp ([helpPanelWidth.ts:2](web-app/src/app/components/help-docs/helpPanelWidth.ts#L2)) runs only on drag or window resize.
  - On a 375px phone, opening help leaves the app pane 0px wide, and about 55px after a resize.
  - The height is `100vh` ([HelpDocumentationSidebarStyles.tsx:7-14](web-app/src/app/components/help-docs/HelpDocumentationSidebarStyles.tsx#L7)).
- **Fix**: Use an InlineDrawer at large widths and a full-width OverlayDrawer below 640px with no spacer, and use `dvh` for the height.

### N2. The onboarding split card has no small-screen layout (High)

- **Status**: Fixed 2026-11-07 (not committed). At 768px and below [OnboardingStyles.tsx](web-app/src/app/onboarding/OnboardingStyles.tsx) stacks the form above the welcome and progress panel at full width, drops the large margin for small spacing tokens, and lets the page scroll. At 375px the form fields are 317px wide.
- **Evidence**: [OnboardingStyles.tsx](web-app/src/app/onboarding/OnboardingStyles.tsx#L20) has no media query. It keeps two 50% columns with about 84px of margin on each side, so at 375px each column has well under 100px of content width. The sign-in layout already stacks at 768px (`AuthorizationStyles.tsx`).
- **Fix**: Below 640px, stack the columns or collapse the brand progress column into a compact progress line, and replace the large margin with a gutter token.

### N3. Wide tables do not adapt (Medium)

- **Evidence**:
  - **Eight settings lists** hand-build `table` elements ([WorkflowTable.tsx:18](web-app/src/app/settings/workflows-tab/workflows-list-view/workflow-table/WorkflowTable.tsx#L18), [BlueprintTable.tsx:17](web-app/src/app/settings/blueprints-tab/blueprint-table/BlueprintTable.tsx#L17), [CommunicationTable.tsx:17](web-app/src/app/settings/communications-tab/communication-table/CommunicationTable.tsx#L17), [DocumentLibraryTable.tsx:18](web-app/src/app/settings/document-library-tab/document-library-table/DocumentLibraryTable.tsx#L18), [SequenceTable.tsx:21](web-app/src/app/settings/organization-sequences-tab/sequence-table/SequenceTable.tsx#L21) and others). They sit inside parents set to `overflowX: hidden`, so wide columns are clipped, while sibling lists use Fluent Table inside scroll containers. The card view is only a saved preference, with no automatic fallback.
  - **The audit event table** keeps `minWidth: 960px` at every size ([AuditEventTableStyles.tsx:23](web-app/src/app/audit/components/audit-event-table/AuditEventTableStyles.tsx#L23)), although a compact `AuditEventCardList` already exists.
- **Fix**: Use Fluent Table or DataGrid in a scroll container, and switch to the card layout below 640px.

### N4. The notifications popover is wider than a phone (Medium)

- **Evidence**: The content has a 360px minimum plus surface padding ([NotificationsPanelStyles.tsx:26](web-app/src/app/components/main-menu/notifications-panel/NotificationsPanelStyles.tsx#L26), [NotificationsTabStyles.tsx:7](web-app/src/app/components/main-menu/notifications-panel/notifications-tab/NotificationsTabStyles.tsx#L7)).
- **Fix**: Use `min(360px, 100vw minus a gutter)`, or an OverlayDrawer below 480px.

### N5. Organization sub-tabs and the Trusted Organizations split view clip (Medium)

- **Evidence**: Five tabs sit in an `overflow: hidden` container with no overflow menu ([OrganizationSubTabs.tsx:42](web-app/src/app/settings/organization-tab/organization-sub-tabs/OrganizationSubTabs.tsx#L42)). The Trusted Organizations grid needs 36rem and stacks only below 760px, while the 210px settings sidebar stays visible up to 768px ([TrustedOrganizationsTabStyles.tsx:20](web-app/src/app/settings/trusted-organizations-tab/TrustedOrganizationsTabStyles.tsx#L20)).
- **Fix**: Use Fluent `Overflow` with an overflow Menu, and base the stacking on container width.

### N6. Touch targets below 44x44 in phone-facing flows (Medium)

- **Fluent 2**: Layout: minimum touch targets "iOS & Web [44 x 44]". Iconography: "Use larger icons on smaller screens where people may need a larger touch target."
- **Evidence**:
  - `size="small"` (24px) appears 344 times in 234 files, and no `pointer: coarse` or `hover: none` rule exists anywhere.
  - Phone-facing examples: the recipient document card actions are raised only to 36 to 38px ([NoAuthExchangeDocumentCard.tsx:72](web-app/src/app/no-auth-exchange/components/document-list/document-card/NoAuthExchangeDocumentCard.tsx#L72), [NoAuthExchangeDocumentCardStyles.tsx:131](web-app/src/app/no-auth-exchange/components/document-list/document-card/NoAuthExchangeDocumentCardStyles.tsx#L131)); the recipient overview ([NoAuthExchangeOverview.tsx:42](web-app/src/app/no-auth-exchange/components/exchange-overview/NoAuthExchangeOverview.tsx#L42)); the pending approval actions ([PendingApprovalsTab.tsx:112](web-app/src/app/components/main-menu/notifications-panel/pending-approvals-tab/PendingApprovalsTab.tsx#L112)).
- **Fix**: Add a coarse-pointer rule, or a shared hook, that gives small buttons a hit area of at least 44px in phone-facing flows.

### N7. Breakpoints are ad hoc (Medium)

- **Fluent 2**: Layout breakpoints: small 320-479, medium 480-639, large 640-1023, x-large 1024-1365, xx-large 1366-1919, xxx-large 1920+.
- **Evidence**:
  - 18 different `max-width` values are in use: 768px (69 times), 640 (46), 600 (28), 900 (13), 480 (11), 520 (6), 1024 (4), 620 (4), 390 (4), 1100 (3), and 820, 350, 920, 760, 960, 1200, 700 and 420 once or twice each. Only 480, 640 and 1024 match Fluent's size classes.
  - `BREAKPOINTS` holds only 768 and 1024 ([useMediaQuery.ts:3](web-app/src/utils/useMediaQuery.ts#L3)), and `useIsTablet` is used only in tests.
- **Fix**: Add shared breakpoint constants at 480, 640, 1024, 1366 and 1920, and use them in styles and hooks.

### N8. Hand-built versions of standard Fluent components (Medium)

- **Fluent 2**: "reuse native platform components and patterns 80% of the time".
- **Evidence**:
  - **Exchange acceptance prompt**: an absolutely positioned div and Card over the details pane, with a blurred backdrop and no dialog role, `aria-modal` or focus trap ([ExchangeAcceptanceDialog.tsx:47](web-app/src/app/exchanges/components/exchange-acceptance-dialog/ExchangeAcceptanceDialog.tsx#L47), [ExchangeAcceptanceDialogStyles.tsx:13](web-app/src/app/exchanges/components/exchange-acceptance-dialog/ExchangeAcceptanceDialogStyles.tsx#L13)). Material reserves blur (acrylic) for transient light-dismiss surfaces.
  - **Enlarged document preview and enlarged workflow graph**: custom fixed full-screen layers with no focus trapping or dialog semantics ([ExchangeDocumentPreviewerStyles.tsx:20](web-app/src/app/exchanges/components/exchange-document-preview/ExchangeDocumentPreviewerStyles.tsx#L20), [WorkflowGraphCanvasStyles.tsx:43](web-app/src/app/settings/workflows-tab/workflow-graph/workflow-graph-canvas/WorkflowGraphCanvasStyles.tsx#L43)).
  - **Document preview controls**: a plain div shaped as a pill instead of a Toolbar, so they have no toolbar role and no arrow-key navigation ([PreviewInlineControlsBar.tsx:37](web-app/src/app/exchanges/components/exchange-document-preview/preview-inline-controls-bar/PreviewInlineControlsBar.tsx#L37)).
  - **Help docs navigation**: an Accordion of Buttons with no selected or `aria-current` state, instead of Nav ([HelpDocumentationNav.tsx:63](web-app/src/app/components/help-docs/help-documentation-nav/HelpDocumentationNav.tsx#L63)).
  - **Top navigation**: icon buttons whose visible labels exist only as native `title` tooltips, which never appear on touch or keyboard focus, and no current-location state ([MainMenu.tsx:60](web-app/src/app/components/main-menu/MainMenu.tsx#L60), [OperationsNavigation.tsx:18](web-app/src/app/components/main-menu/operations-navigation/OperationsNavigation.tsx#L18)). These buttons do have `aria-label`.
  - **Workspace switcher**: shows the active workspace as disabled instead of checked ([AccountMenu.tsx:86](web-app/src/app/components/main-menu/account-menu/AccountMenu.tsx#L86)). Fluent offers `MenuItemRadio` for this.
  - **Information Request lists**: raw `ul` rows in three different visual treatments ([OperationsQueue.tsx:67](web-app/src/app/information-requests/operations/operations-queue/OperationsQueue.tsx#L67), [ReviewQueueListStyles.tsx:19](web-app/src/app/information-requests/review/review-queue-list/ReviewQueueListStyles.tsx#L19)).
  - **Raw anchors**: two `mailto` links are raw anchors with browser styling ([OrganizationPendingReview.tsx:60](web-app/src/app/settings/organization-tab/organization-pending-review/OrganizationPendingReview.tsx#L60)), and the help article links are styled anchors with no hover or focus states.
- **Fix**: Use Dialog (or an inline decision card without the fake scrim), Dialog or OverlayDrawer for the enlarged views, Toolbar, Nav, `MenuItemRadio`, List or DataGrid, Link, and Tooltip with `relationship="label"`.

### N9. The Exchanges workspace keeps three panes at tablet widths (Low)

- **Evidence**: Between 769 and 1023px the 400px list ([ExchangeListStyles.tsx:5](web-app/src/app/exchanges/components/exchange-list/ExchangeListStyles.tsx#L5)), the document area and the 400px sidebar ([ExchangeDocumentSidebarStyles.tsx:6](web-app/src/app/exchanges/components/exchange-document-sidebar/ExchangeDocumentSidebarStyles.tsx#L6)) all stay side by side. The user can collapse the list by hand, but nothing collapses automatically.
- **Fix**: Below 1024px, show the sidebar as an OverlayDrawer or collapse the list automatically.

### N10. Respondent section navigation wraps on phones (Low)

- **Evidence**: Below 900px the section jump links become a wrapping block of multi-line buttons above the form, and nothing shows the current section ([ResponseSectionNavigation.tsx:26](web-app/src/app/information-requests/respondent-workspace/response-section-navigation/ResponseSectionNavigation.tsx#L26)).
- **Fix**: Use a compact menu on small screens, and highlight the current section as the page scrolls.

### N11. Platform defaults overridden (Low)

- **Theme default**: the theme defaults to light instead of the OS preference ([ThemeContext.tsx:36](web-app/src/context/ThemeContext.tsx#L36) and the inline script in `web-app/index.html`).
- **Recipient page**: always forces the light theme ([NoAuthExchange.tsx:25](web-app/src/app/no-auth-exchange/NoAuthExchange.tsx#L25)).
- **Dialog width override**: [index.css:40-52](web-app/src/index.css#L40) forces every dialog to `calc(100vw - 16px)` with `!important` below 768px. Fluent's DialogSurface sets no min-width and already adapts at small widths (the comment's stated reason is incorrect), and `!important` overrides any narrower dialog width.
- **Full-height surfaces**: they use `100vh` instead of `dvh`, for example [AuthorizationStyles.tsx:9](web-app/src/app/authorization/AuthorizationStyles.tsx#L9).

---

## Built for focus

### F1. Competing primary actions (Medium)

- **Fluent 2**: Built for focus: "Less visual clutter and noise keeps people centered, calm, and confident".
- **Evidence**:
  - **Access management dialog**: with the add-person or replace-recipient view open, it shows two primary buttons, two Cancel buttons and a Back button at once ([ExchangeAccessManagementDialog.tsx:110](web-app/src/app/exchanges/components/exchange-access-management-dialog/ExchangeAccessManagementDialog.tsx#L110), [RegisteredPersonAccessPanel.tsx:108](web-app/src/app/exchanges/components/exchange-access-management-dialog/registered-person-access-panel/RegisteredPersonAccessPanel.tsx#L108)).
  - **Empty Exchange**: shows two primary Add document buttons, and the empty-state one is not gated by `canAddDocument` ([NoExchangeDocuments.tsx:28](web-app/src/app/exchanges/components/exchange-documents-none/NoExchangeDocuments.tsx#L28)). The search toggle turns primary when on instead of using ToggleButton ([ExchangeTabsHeader.tsx:112](web-app/src/app/exchanges/components/exchange-tabs-header/ExchangeTabsHeader.tsx#L112)).
  - **Recipient page**: every requested document card has its own primary Upload ([NoAuthExchangeDocumentCard.tsx:85](web-app/src/app/no-auth-exchange/components/document-list/document-card/NoAuthExchangeDocumentCard.tsx#L85)), while the signed-in card uses a subtle one.
  - **Information Requests**: every row in the operations and review queues has a primary button next to the toolbar's primary ([OperationsQueueRow.tsx:104](web-app/src/app/information-requests/operations/operations-queue-row/OperationsQueueRow.tsx#L104), [ReviewQueueList.tsx:87](web-app/src/app/information-requests/review/review-queue-list/ReviewQueueList.tsx#L87)). The respondent page shows primary Upload file, Save responses, Use this answer and Submit together.
  - **Settings toolbars**: active filter and sort buttons turn primary while Create stays subtle ([SettingsToolbarMenu.tsx:48](web-app/src/app/settings/components/settings-toolbar-menu/SettingsToolbarMenu.tsx#L48), [OrganizationGroupsToolbar.tsx:77](web-app/src/app/settings/organization-groups-tab/organization-groups-toolbar/OrganizationGroupsToolbar.tsx#L77)).
  - **Trial requests**: a primary Approve on every row ([TrialRequestsTable.tsx:84](web-app/src/app/platform-administration/trial-requests/trial-requests-table/TrialRequestsTable.tsx#L84)).
- **Fix**: Keep one primary action per surface. Show filter state with a checked ToggleButton or a count Badge, and make row actions secondary or subtle.

### F2. Failures are silent or shown inconsistently (Medium)

- **Fluent 2**: Built for focus: "When technology communicates and performs it enables people to do what they want".
- **Evidence**:
  - **Silent failures**: workflow decisions have empty `catch` blocks ([ActionRequiredCard.tsx:33](web-app/src/app/exchanges/components/exchange-workflow-tab/ActionRequiredCard.tsx#L33)). Settings sequence, variable, field and schema actions swallow errors ([useOrganizationSequences.ts:28](web-app/src/app/settings/organization-sequences-tab/useOrganizationSequences.ts#L28), [useVariableList.ts:28](web-app/src/app/settings/variables-tab/useVariableList.ts#L28), [useFieldDefinitionsList.ts:58](web-app/src/app/settings/fields-tab/useFieldDefinitionsList.ts#L58), [useSchemaPanelActions.ts:53](web-app/src/app/settings/fields-tab/schemas-panel/useSchemaPanelActions.ts#L53)).
  - **No confirmation**: Delete, Reset Counter, Retire and Publish run straight from a menu ([SequenceActionsMenu.tsx:45](web-app/src/app/settings/organization-sequences-tab/sequence-actions-menu/SequenceActionsMenu.tsx#L45)), while Workflows, Document Library and Groups confirm first.
  - **Inconsistent presentation**: plain red text in some places and MessageBar in others. Examples: the Exchange audit and fields tabs ([ExchangeAuditTab.tsx:38](web-app/src/app/exchanges/components/exchange-audit-tab/ExchangeAuditTab.tsx#L38)); the Blueprints, Communications, Document Library, Sequences and Fields lists ([BlueprintsListContent.tsx:38](web-app/src/app/settings/blueprints-tab/blueprints-list-content/BlueprintsListContent.tsx#L38)); the Information Request save footer ([StructuredResponseSaveFooter.tsx:28](web-app/src/app/information-requests/structured-response-workspace/structured-response-save-footer/StructuredResponseSaveFooter.tsx#L28)); the audit sections ([AuditEventsSection.tsx:68](web-app/src/app/audit/audit-events-section/AuditEventsSection.tsx#L68)). Only Information Request templates and the Exchange details pane offer Retry.
  - **Exchange initiation**: shows validation errors in a header MessageBar but server errors in a toast that disappears after 15 seconds.
- **Fix**: Build one shared error state (MessageBar `intent="error"` with Retry) and use it everywhere, and send irreversible actions through the existing confirmation Dialog.

### F3. The recipient flow ends in a silent redirect (Medium)

- **Evidence**: After declining, or when a link is invalid, expired, rescinded or ended, or fails to load, recipients without an account are sent to the sign-in page with no explanation ([useNoAuthExchange.ts:23](web-app/src/app/no-auth-exchange/useNoAuthExchange.ts#L23), :70, :75, :83, :105).
- **Fix**: Show an in-page end state that explains what happened and offers the relevant next step.

### F4. Empty states differ and lack a next action (Medium)

- **Evidence**:
  - The first-run workspace tells people to find Start Exchange in the menu instead of offering the button ([ExchangesEmptyWorkspace.tsx:24](web-app/src/app/exchanges/components/exchanges-empty-workspace/ExchangesEmptyWorkspace.tsx#L24)).
  - The filtered Exchange list ([ExchangeListEmptyState.tsx:15](web-app/src/app/exchanges/components/exchange-list/exchange-list-empty-state/ExchangeListEmptyState.tsx#L15)) and the operations queue ([OperationsQueue.tsx:63](web-app/src/app/information-requests/operations/operations-queue/OperationsQueue.tsx#L63)) have no Clear filters action.
  - Settings lists show bare sentences.
- **Fix**: Use one empty-state pattern everywhere: illustration, title, one line and one action.

### F5. Too much on one surface (Medium)

- **Evidence**:
  - The author workspace shows up to ten panels in a single scroll, and the review page does the same, while the operations detail view of the same request uses a TabList ([AuthorWorkspaceContent.tsx:65](web-app/src/app/information-requests/authoring/author-workspace-content/AuthorWorkspaceContent.tsx#L65), [ReviewWorkspaceContent.tsx:82](web-app/src/app/information-requests/review/review-workspace-content/ReviewWorkspaceContent.tsx#L82)).
  - The operations queue shows search plus six filters at all times, stacked full width on phones ([OperationsQueueFilters.tsx:34](web-app/src/app/information-requests/operations/operations-queue-filters/OperationsQueueFilters.tsx#L34)).
- **Fix**: Group the secondary panels in a TabList or Accordion, and put the filters behind a Filters popover or drawer on small screens.

### F6. Whole-surface Spinners instead of Skeletons (Low)

- **Evidence**:
  - Settings has no Skeleton anywhere: about 29 list and designer loads replace content with a Spinner, and the loading copy varies.
  - Information Requests has 28 Spinners and no Skeleton.
  - In the Exchanges workspace, the tabs, pre-load and refetch overlay use Spinners ([ExchangeDetailsLoadingOverlay.tsx:12](web-app/src/app/exchanges/components/exchange-details-loading-overlay/ExchangeDetailsLoadingOverlay.tsx#L12)), while the list and details already use Skeletons.
- **Fix**: Use Skeletons for content loads and keep Spinners for in-place actions.

### F7. Clutter from strokes and repeated controls (Low)

- **Fluent 2**: Layout: "spacing creates logical sections of content on a page without having to use lines or other graphical elements as a divider".
- **Evidence**:
  - Bordered cards are nested inside bordered cards in the structured response form ([StructuredResponseOccurrenceStyles.tsx:10](web-app/src/app/information-requests/structured-response-workspace/structured-response-occurrence/StructuredResponseOccurrenceStyles.tsx#L10)).
  - Edit, Move up, Move down and Remove icons are always visible on every editable Template row ([TemplateItemActions.tsx:38](web-app/src/app/information-requests/template-document/template-item-actions/TemplateItemActions.tsx#L38)).
  - Record preservation separates rows with dividers and gives each active hold three equal-weight buttons ([RecordHoldRow.tsx:54](web-app/src/app/record-preservation/hold-row/RecordHoldRow.tsx#L54)).
  - Settings draws section headings as brand-colored Divider lines ([SettingsMenuTabs.tsx:95](web-app/src/app/settings/components/settings-menu/SettingsMenuTabs.tsx#L95), [AppSettingsTab.tsx:87](web-app/src/app/settings/app-settings-tab/AppSettingsTab.tsx#L87)).
  - A Divider follows every notification row ([NotificationsTab.tsx:82](web-app/src/app/components/main-menu/notifications-panel/notifications-tab/NotificationsTab.tsx#L82)).

### F8. Flow and wayfinding details (Low)

- **Exchange initiation**: tabs show no completion or error state, so missing input surfaces only on submit ([exchangeInitiationDialogTabsConfig.tsx:27](web-app/src/app/exchange-initiation/components/exchange-initiation-dialog-title-section/exchangeInitiationDialogTabsConfig.tsx#L27)).
- **Workflow designer**: shows two Back buttons at once with different destinations. A Breadcrumb would fit ([WorkflowDesignerHeader.tsx:32](web-app/src/app/settings/workflows-tab/workflow-designer/workflow-designer-header/WorkflowDesignerHeader.tsx#L32), [WorkflowFormNavigationHeader.tsx:25](web-app/src/app/settings/workflows-tab/workflow-designer/workflow-form-navigation-header/WorkflowFormNavigationHeader.tsx#L25)).
- **Blueprint editor**: puts a setting checkbox in the dialog title action slot ([BlueprintEditorDialog.tsx:57](web-app/src/app/settings/blueprints-tab/BlueprintEditorDialog.tsx#L57)).
- **Approvals**: decisions with comments happen inside the light-dismiss notifications popover, and each row repeats a Pending badge ([PendingApprovalsTab.tsx:109](web-app/src/app/components/main-menu/notifications-panel/pending-approvals-tab/PendingApprovalsTab.tsx#L109)).
- **Sign-out**: shows a blocking dialog with an empty title ([AccountMenu.tsx:120](web-app/src/app/components/main-menu/account-menu/AccountMenu.tsx#L120)).
- **Tour**: the Back button sits outside the TeachingPopover footer ([TourCoach.tsx:62](web-app/src/app/components/tour/TourCoach.tsx#L62)).

### F9. Destination changes slide instead of a quick fade (Low)

- **Fluent 2**: Motion, top level: "use a quick fade transition instead of moving or sliding UI elements around on and off the screen".
- **Evidence**: Settings pages, the workflow views, the Exchanges sections and the initiation steps slide 28px with a fade ([SettingsPageTransitionStyles.tsx:20](web-app/src/app/settings/components/settings-page-transition/SettingsPageTransitionStyles.tsx#L20), [WorkflowsTabStyles.tsx:42](web-app/src/app/settings/workflows-tab/WorkflowsTabStyles.tsx#L42), [ExchangesSectionStyles.tsx:36](web-app/src/app/exchanges/components/exchanges-section/ExchangesSectionStyles.tsx#L36) and four more). They are guarded for reduced motion.
- **Fix**: Replace them with one shared fade at `tokens.durationFast`.

---

## Unmistakably Microsoft (design language consistency)

### U1. Semantic colors used inconsistently and for decoration (Medium)

- **Fluent 2**: Color: semantic colors are for "feedback, status, or urgency... Don't use them for decoration", and should be used consistently.
- **Evidence**:
  - **Inconsistent mapping**: "Inactive" maps to warning, danger, severe, subtle or informative depending on the screen ([WorkflowTableRow.tsx:47](web-app/src/app/settings/workflows-tab/workflows-list-view/workflow-table/workflow-table-row/WorkflowTableRow.tsx#L47), [OrganizationGroupsTableRow.tsx:86](web-app/src/app/settings/organization-groups-tab/organization-groups-table/OrganizationGroupsTableRow.tsx#L86), [SequenceCard.tsx:41](web-app/src/app/settings/organization-sequences-tab/sequence-card/SequenceCard.tsx#L41)). The Exchange header paints Pending green and Active blue, while the Details badge shows Active as green.
  - **Decorative use**: audit event categories, Communication scopes and variable kinds use danger, success and warning for neutral categories ([AuditCategoryBadgeStyles.tsx:19](web-app/src/app/audit/components/audit-category-badge/AuditCategoryBadgeStyles.tsx#L19), [CommunicationPickerItem.tsx:13](web-app/src/app/components/communication-picker/communication-picker-item/CommunicationPickerItem.tsx#L13)). As a result a Document event looks successful and a Security event looks like a failure.
- **Fix**: Define one shared status-to-color map, and use brand, informative or subtle colors for categories.

### U2. Help article headings are off the type ramp (Medium)

- **Evidence**: The 335 `h3` headings in the help articles get browser defaults: 1.17em (about 16.4px), weight 700 and browser margins. The content style ([HelpDocumentationSidebarStyles.tsx:57-79](web-app/src/app/components/help-docs/HelpDocumentationSidebarStyles.tsx#L57)) styles `p`, `ul` and `li` but not `h3`.
- **Fix**: Add an `"& h3"` rule matching Subtitle 2 (`fontSizeBase400`, `lineHeightBase400`, `fontWeightSemibold`).

### U3. Title Case instead of sentence case, and the same label cased differently (Low)

- **Fluent 2**: Typography: "Use sentence case when writing, it fits most contexts."
- **Evidence**: About 195 UI strings use Title Case. Product nouns such as Exchange, area names and the help docs were excluded from this count.
  - Examples: "Yes, Delete" and "No, Cancel" ([ExchangeDeleteActions.tsx:47](web-app/src/app/exchanges/components/exchange-delete-dialog/exchange-delete-actions/ExchangeDeleteActions.tsx#L47)); "Clone to My Collection" ([BlueprintActionsMenu.tsx:65](web-app/src/app/settings/blueprints-tab/blueprint-actions-menu/BlueprintActionsMenu.tsx#L65)); "Reset Counter" ([SequenceActionsMenu.tsx:39](web-app/src/app/settings/organization-sequences-tab/sequence-actions-menu/SequenceActionsMenu.tsx#L39)); "Add Step" ([WorkflowStepListPage.tsx:66](web-app/src/app/settings/workflows-tab/workflow-designer/workflow-steps-section/workflow-step-list-page/WorkflowStepListPage.tsx#L66)); "Linked Accounts" and "Device Sessions" ([SettingsMenuTabs.tsx:39](web-app/src/app/settings/components/settings-menu/SettingsMenuTabs.tsx#L39)).
  - Inconsistent casing of the same label:

    | Label | One screen | Another screen |
    |---|---|---|
    | First name, Last name | "First Name", "Last Name" in onboarding and people forms ([IndividualOnboardingProfileFields.tsx:21](web-app/src/app/onboarding/individual-onboarding/IndividualOnboardingProfileFields.tsx#L21), [AppUserNameFields.tsx:24](web-app/src/app/settings/organization-people-tab/app-user-form-fields/AppUserNameFields.tsx#L24)) | "First name", "Last name" for new recipients ([NewRecipient.tsx:41](web-app/src/app/exchange-initiation/components/exchange-initiation-recipients-tab/new-recipient/NewRecipient.tsx#L41)) |
    | Phone number | "Phone Number" ([OrganizationOnboardingFields.tsx:41](web-app/src/app/onboarding/organization-onboarding/organization-onboarding-fields/OrganizationOnboardingFields.tsx#L41)) | "Phone number" ([PhoneManagementDialog.tsx:68](web-app/src/app/components/phone-management/PhoneManagementDialog.tsx#L68)) |
    | Group name | "Group Name" in four dialogs | "Group name" as a column header ([OrganizationGroupsTable.tsx:35](web-app/src/app/settings/organization-groups-tab/organization-groups-table/OrganizationGroupsTable.tsx#L35)) |

- **Fix**: Use sentence case, and keep shared labels in constants.

### U4. All caps labels (Low)

- **Evidence**: `textTransform: "uppercase"` with letter spacing on six small labels: [ExchangeDetailsTabStyles.tsx:20](web-app/src/app/exchanges/components/exchange-details-tab/ExchangeDetailsTabStyles.tsx#L20), [ExchangeFieldsTabStyles.tsx:24](web-app/src/app/exchanges/components/exchange-fields-tab/ExchangeFieldsTabStyles.tsx#L24), [NoAuthExchangeOverviewStyles.tsx:52](web-app/src/app/no-auth-exchange/components/exchange-overview/NoAuthExchangeOverviewStyles.tsx#L52), [WorkflowReviewSummaryStyles.tsx:21](web-app/src/app/settings/workflows-tab/save-workflow-dialog/workflow-review-summary/WorkflowReviewSummaryStyles.tsx#L21), [WorkflowStepNodeStyles.tsx:30](web-app/src/app/settings/workflows-tab/workflow-graph/workflow-step-node/WorkflowStepNodeStyles.tsx#L30) and [VariableTokenPickerGroupStyles.tsx:11](web-app/src/components/variable-token-input/picker-group/VariableTokenPickerGroupStyles.tsx#L11). The Typography page says "Avoid using all caps".
- **Fix**: Use Caption 1 Strong in sentence case.

### U5. Type values off the ramp (Low)

- **Evidence**:
  - 10 styles use the generic `monospace` keyword ([VariableTableStyles.tsx:5](web-app/src/app/settings/variables-tab/variable-table/VariableTableStyles.tsx#L5)), while 6 other files use `tokens.fontFamilyMonospace`.
  - About 45 text styles set `fontSize` without the matching `lineHeight` ([ExchangeWorkflowTabStyles.tsx:20](web-app/src/app/exchanges/components/exchange-workflow-tab/ExchangeWorkflowTabStyles.tsx#L20)).
  - 10 styles use unitless line heights ([NoAuthExchangeOverviewStyles.tsx:75](web-app/src/app/no-auth-exchange/components/exchange-overview/NoAuthExchangeOverviewStyles.tsx#L75)).
  - Two Text components use `weight="medium"`, which is not a Fluent 2 web ramp weight.
- **Fix**: Use `typographyStyles`, or matched `fontSizeBase` and `lineHeightBase` token pairs.

### U6. Motion values are not Fluent tokens (Low)

- **Evidence**:
  - About 70 literal durations (160, 180, 190, 220 and 260ms) are used.
  - `cubic-bezier(0.2, 0, 0, 1)` appears 27 times. It is Material Design 3's standard easing, not a Fluent curve.
  - `ease` appears 16 times. `tokens.duration*` is used three times and `tokens.curve*` never.
  - `transition: all` appears in [ExchangeListStyles.tsx:83](web-app/src/app/exchanges/components/exchange-list/ExchangeListStyles.tsx#L83) and [ExchangeListItemStyles.tsx:79](web-app/src/app/exchanges/components/exchange-list/exchange-list-item/ExchangeListItemStyles.tsx#L79).
- **Fix**:

  | Current value | Fluent token |
  |---|---|
  | 160ms | `durationFast` |
  | 180 to 200ms | `durationNormal` |
  | 220 to 260ms | `durationGentle` |
  | enter curves | `curveDecelerateMid` |
  | exit curves | `curveAccelerateMid` |
  | `ease` | `curveEasyEase` |

### U7. Filled icons in non-selected roles (Low)

- **Evidence**: The seven workflow node-type icons ([IconBundles.tsx:303](web-app/src/app/components/IconBundles.tsx#L303)), the help close action ([HelpDocumentationHeader.tsx:61](web-app/src/app/components/help-docs/help-documentation-header/HelpDocumentationHeader.tsx#L61)) and the billing feature icons ([BillingTab.tsx:24](web-app/src/app/settings/billing-tab/BillingTab.tsx#L24)) use the Filled theme. The Iconography page reserves Filled for selected states and small moments that need weight, and uses Regular for wayfinding and actions.

### U8. Elevation (Low)

- **Brand panel**: the main-ramp `shadow8` sits on the brand-colored onboarding panel, which calls for `shadow8Brand` ([OnboardingBreadcrumbsStyles.tsx:55](web-app/src/app/onboarding/onboarding-breadcrumbs/OnboardingBreadcrumbsStyles.tsx#L55)).
- **Acceptance prompt**: its card uses `shadow28`, while dialogs use `shadow64` ([ExchangeAcceptanceDialogStyles.tsx:24](web-app/src/app/exchanges/components/exchange-acceptance-dialog/ExchangeAcceptanceDialogStyles.tsx#L24)).

### U9. Brand color on large surfaces (Low)

- **Evidence**: Half of the sign-in and onboarding cards is solid `colorBrandBackground` carrying body copy ([AuthorizationStyles.tsx:55](web-app/src/app/authorization/AuthorizationStyles.tsx#L55), [OnboardingStyles.tsx:40](web-app/src/app/onboarding/OnboardingStyles.tsx#L40)). The Color page says to avoid "using them on large surfaces".
- **Fix**: Use `colorBrandBackground2`, or a neutral surface with brand accents.

### U10. Shapes, strokes and interaction states (Low)

- **Pill and circle shapes on non-people elements**: the preview toolbar container is a pill, and a non-person provider mark is a 42px circle ([PreviewInlineControlsBarStyles.tsx:26](web-app/src/app/exchanges/components/exchange-document-preview/preview-inline-controls-bar/PreviewInlineControlsBarStyles.tsx#L26), [LinkedProviderCardStyles.tsx:32](web-app/src/app/settings/linked-accounts-tab/linked-provider-card/LinkedProviderCardStyles.tsx#L32)).
- **Stroke widths**: 129 are literal 1, 2, 3 or 5px values instead of `strokeWidth` tokens ([ExchangeListStyles.tsx:9](web-app/src/app/exchanges/components/exchange-list/ExchangeListStyles.tsx#L9)).
- **Hover and selected states**: hovering an Exchange row draws the same 3px brand border as the selected row ([ExchangeListItemStyles.tsx:75](web-app/src/app/exchanges/components/exchange-list/exchange-list-item/ExchangeListItemStyles.tsx#L75), [ExchangeListStyles.tsx:80](web-app/src/app/exchanges/components/exchange-list/ExchangeListStyles.tsx#L80)). Fluent keeps the two states distinct.

---

## Project rule that diverges from Fluent 2

### P1. Every Button is pill-shaped

- **Rule**: `AGENTS.md` requires `shape="circular"` on all Buttons, and 718 usages follow it.
- **Fluent 2**: Shapes lists the rectangle with a 4px radius as the basic button shape, and keeps pills for slider tracks, toggles, tags, keywords and selections.
- **Side effects**: pills dominate the settings screens (together with the circular TabList), multi-line navigation buttons render as pills ([ResponseSectionNavigation.tsx:36](web-app/src/app/information-requests/respondent-workspace/response-section-navigation/ResponseSectionNavigation.tsx#L36)), and some surfaces need radius overrides.
- **Decision needed**: this is a deliberate project decision, so changing it means changing `AGENTS.md`. Either record the pill as an intentional brand deviation, or relax the rule, for example by allowing the default rounded shape for text buttons.

---

## Other issues noticed during verification

These are not Fluent compliance issues, but the verifiers confirmed them in the code:

- The Exchange header's "Ended" line formats `createdDate` instead of the end date ([ExchangeDetailsHeader.tsx:55](web-app/src/app/exchanges/components/exchange-details-header/ExchangeDetailsHeader.tsx#L55)).
- The recipient upload error says "click Upload new document", but the button is labelled "Upload file" ([useNoAuthExchangeDocumentList.ts:120](web-app/src/app/no-auth-exchange/components/document-list/useNoAuthExchangeDocumentList.ts#L120)).
- Static ids repeat inside the pending approvals loop, producing duplicate DOM ids ([PendingApprovalsTab.tsx:67](web-app/src/app/components/main-menu/notifications-panel/pending-approvals-tab/PendingApprovalsTab.tsx#L67)).
- `main-menu/notification/NotificationList` and `main-menu/pending-approvals/PendingApprovals` are not imported anywhere.
- The search toggle renders for an empty Exchange, although the toolbar it controls is not shown ([ExchangeTabsHeader.tsx:107](web-app/src/app/exchanges/components/exchange-tabs-header/ExchangeTabsHeader.tsx#L107)).
- The onboarding step item receives a `weight` prop that it never uses ([OnBoardingBreadcrumbs.tsx:91](web-app/src/app/onboarding/onboarding-breadcrumbs/OnBoardingBreadcrumbs.tsx#L91)).

## Coverage limits

- **Not examined in depth**:
  - Exchange document add, upload, update, download, zip, edit, end and rescind dialogs.
  - Document sidebar comments, versions and notes panels.
  - Information Request author sub-panels (parties, clocks, follow-ups, outcomes, recovery), operations sub-panels and template document dialogs.
  - Billing, linked accounts, MFA and profile dialogs.
  - Communication editor tabs.
  - Platform administration sub-pages.
  - OAuth pages.
  - Help article prose (only its heading styles were checked).
- **Sampled rather than checked line by line**: the sentence-case list, the font-size and line-height pairs, the `size="small"` touch targets and the unlabeled-input candidates.
- **Contrast** was computed from token values; overlays such as text on the brand panel were not measured in a browser.

## Appendix A: contrast in the current themes

Computed with `@fluentui/tokens` from the app's real theme objects. Ratios are WCAG 2.x; 4.5:1 is needed for normal text and 3:1 for large text.

| Foreground token | Dark: app bg1 #3a3a3a | Dark: app bg2 #313131 | Dark: Fluent default bg1 #292929 | Light: bg1 #ffffff |
|---|---|---|---|---|
| colorNeutralForeground3 | 5.07 | 5.80 | 6.48 | 6.19 |
| colorNeutralForeground4 | 3.99 | 4.57 | 5.11 | 4.95 |
| colorBrandForegroundLink (brand 100) | 2.89 | 3.31 | 3.70 | 7.24 |
| colorBrandForeground1 (brand 110 in dark) | 3.48 | 3.98 | 4.45 | 5.89 |
| colorBrandForeground2 (brand 120 in dark) | 4.19 | 4.79 | 5.35 | 7.24 |
| brand 130 (#77AFEB, suggested) | 4.94 | 5.65 | 6.32 | n/a |
| colorStatusDangerForeground1 | 3.26 | 3.72 | 4.16 | 7.12 |
| colorPaletteRedForeground1 | 4.07 | 4.65 | 5.20 | 5.85 |
| colorPaletteGreenForeground1 | 4.18 | 4.78 | 5.34 | 6.28 |
| colorNeutralForeground1 at opacity 0.3 | 2.47 | n/a | n/a | 1.88 |

In light mode, `colorNeutralForeground4` also fails on Background4 #f0f0f0 (4.35:1).

## Appendix B: icon-only buttons without a reliable accessible name (112)

Found by parsing every Fluent Button, ToggleButton, MenuButton, SplitButton and ToolbarButton that has an icon and no text children, then checking for aria-label, aria-labelledby, an enclosing Tooltip with relationship="label", and title. 110 have no name at all (62 sit inside a description-only Tooltip, 48 have nothing); 2 rely on the title attribute, which browsers use as a last-resort name but which never shows on touch or keyboard focus. 19 of 19 sampled rows were confirmed by hand.

### settings (61)
- `web-app/src/app/settings/blueprints-tab/blueprint-documents-tab/blueprint-document-card/BlueprintDocumentCard.tsx:62` Button, no name, icon DeleteIcon
- `web-app/src/app/settings/blueprints-tab/blueprint-tag-editor/BlueprintTagEditor.tsx:50` Button, no name, icon AddIcon
- `web-app/src/app/settings/blueprints-tab/blueprints-pagination/BlueprintsPagination.tsx:40` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/settings/blueprints-tab/blueprints-pagination/BlueprintsPagination.tsx:51` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/settings/blueprints-tab/blueprints-pagination/BlueprintsPagination.tsx:68` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/settings/blueprints-tab/blueprints-pagination/BlueprintsPagination.tsx:79` Button, description tooltip only, icon LastPageIcon
- `web-app/src/app/settings/blueprints-tab/blueprints-toolbar/blueprints-sort-menu/BlueprintsSortMenu.tsx:25` Button, description tooltip only
- `web-app/src/app/settings/blueprints-tab/blueprints-toolbar/blueprints-tag-filter/BlueprintsTagFilter.tsx:43` Button, description tooltip only, icon FilterIcon
- `web-app/src/app/settings/communications-tab/communication-details-tab/communication-tag-editor/CommunicationTagEditor.tsx:43` Button, no name, icon AddIcon
- `web-app/src/app/settings/communications-tab/communications-pagination/CommunicationsPagination.tsx:40` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/settings/communications-tab/communications-pagination/CommunicationsPagination.tsx:51` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/settings/communications-tab/communications-pagination/CommunicationsPagination.tsx:68` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/settings/communications-tab/communications-pagination/CommunicationsPagination.tsx:79` Button, description tooltip only, icon LastPageIcon
- `web-app/src/app/settings/communications-tab/communications-toolbar/CommunicationsToolbar.tsx:68` Button, description tooltip only, icon FilterIcon
- `web-app/src/app/settings/communications-tab/communications-toolbar/CommunicationsToolbar.tsx:91` Button, description tooltip only
- `web-app/src/app/settings/components/settings-toolbar-menu/SettingsToolbarMenu.tsx:45` Button, description tooltip only
- `web-app/src/app/settings/document-library-tab/document-library-editor-dialog/document-library-tag-editor/DocumentLibraryTagEditor.tsx:46` Button, no name, icon AddIcon
- `web-app/src/app/settings/document-library-tab/document-library-pagination/DocumentLibraryPagination.tsx:40` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/settings/document-library-tab/document-library-pagination/DocumentLibraryPagination.tsx:51` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/settings/document-library-tab/document-library-pagination/DocumentLibraryPagination.tsx:68` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/settings/document-library-tab/document-library-pagination/DocumentLibraryPagination.tsx:79` Button, description tooltip only, icon LastPageIcon
- `web-app/src/app/settings/document-library-tab/document-library-toolbar/document-library-sort-menu/DocumentLibrarySortMenu.tsx:17` Button, description tooltip only
- `web-app/src/app/settings/document-library-tab/document-library-toolbar/document-library-tag-filter/DocumentLibraryTagFilter.tsx:42` Button, description tooltip only, icon FilterIcon
- `web-app/src/app/settings/fields-tab/field-definition-dialog/FieldDefinitionDialog.tsx:45` Button, description tooltip only, icon QuestionCircleRegular
- `web-app/src/app/settings/fields-tab/field-definitions-panel/field-definition-actions-menu/FieldDefinitionActionsMenu.tsx:15` Button, no name, icon MoreVerticalRegular
- `web-app/src/app/settings/fields-tab/fields-filter-popover/FieldsFilterPopover.tsx:26` Button, description tooltip only, icon FilterIcon
- `web-app/src/app/settings/fields-tab/fields-pagination/FieldsPagination.tsx:42` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/settings/fields-tab/fields-pagination/FieldsPagination.tsx:53` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/settings/fields-tab/fields-pagination/FieldsPagination.tsx:70` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/settings/fields-tab/fields-pagination/FieldsPagination.tsx:81` Button, description tooltip only, icon LastPageIcon
- `web-app/src/app/settings/fields-tab/fields-sort-menu/FieldsSortMenu.tsx:22` Button, description tooltip only
- `web-app/src/app/settings/fields-tab/schema-card/schema-actions-menu/SchemaActionsMenu.tsx:18` Button, no name, icon MoreVerticalRegular
- `web-app/src/app/settings/my-groups-tab/manage-group-dialog/ManageGroupMemberList.tsx:51` Button, title attribute only, icon PersonDeleteRegular
- `web-app/src/app/settings/my-groups-tab/my-groups-table/MyGroupsTableRow.tsx:40` Button, no name, icon MoreHorizontalRegular
- `web-app/src/app/settings/organization-details-tab/organization-contact-details/OrganizationContactDetails.tsx:50` Button, no name, icon ProfileEditBasicDetailsIcon
- `web-app/src/app/settings/organization-details-tab/organization-contact-details/OrganizationContactDetails.tsx:70` Button, no name, icon ProfileEditBasicDetailsIcon
- `web-app/src/app/settings/organization-groups-tab/edit-group-dialog/EditGroupDialogMessages.tsx:33` Button, no name, icon DismissRegular
- `web-app/src/app/settings/organization-groups-tab/group-members-editor/GroupMemberRow.tsx:61` Button, title attribute only, icon DeleteRegular
- `web-app/src/app/settings/organization-groups-tab/organization-groups-pagination/OrganizationGroupsPagination.tsx:40` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/settings/organization-groups-tab/organization-groups-pagination/OrganizationGroupsPagination.tsx:51` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/settings/organization-groups-tab/organization-groups-pagination/OrganizationGroupsPagination.tsx:63` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/settings/organization-groups-tab/organization-groups-pagination/OrganizationGroupsPagination.tsx:74` Button, description tooltip only, icon LastPageIcon
- `web-app/src/app/settings/organization-groups-tab/organization-groups-table/OrganizationGroupsTableRow.tsx:96` Button, no name, icon MoreHorizontalRegular
- `web-app/src/app/settings/organization-people-tab/organization-people-pagination/OrganizationPeoplePagination.tsx:36` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/settings/organization-people-tab/organization-people-pagination/OrganizationPeoplePagination.tsx:47` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/settings/organization-people-tab/organization-people-pagination/OrganizationPeoplePagination.tsx:61` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/settings/organization-people-tab/organization-people-pagination/OrganizationPeoplePagination.tsx:72` Button, description tooltip only, icon LastPageIcon
- `web-app/src/app/settings/organization-people-tab/organization-people-table/OrganizationPeopleTable.tsx:109` Button, no name, icon MoreHorizontalRegular
- `web-app/src/app/settings/organization-people-tab/organization-people-toolbar/OrganizationPeopleFilterPopover.tsx:42` Button, description tooltip only
- `web-app/src/app/settings/organization-sequences-tab/sequence-actions-menu/SequenceActionsMenu.tsx:18` Button, no name, icon MoreVerticalRegular
- `web-app/src/app/settings/profile-tab/profile-overview-card/ProfileOverviewCard.tsx:110` Button, no name, icon PhoneEditIcon
- `web-app/src/app/settings/profile-tab/profile-overview-card/ProfileOverviewCard.tsx:80` Button, no name, icon PersonEditIcon
- `web-app/src/app/settings/profile-tab/profile-overview-card/ProfileOverviewCard.tsx:94` Button, no name, icon MailEditIcon
- `web-app/src/app/settings/variables-tab/variable-actions-menu/VariableActionsMenu.tsx:17` Button, no name, icon MoreVerticalRegular
- `web-app/src/app/settings/workflows-tab/workflow-designer/workflow-metadata-form/workflow-tag-editor/WorkflowTagEditor.tsx:51` Button, no name, icon AddIcon
- `web-app/src/app/settings/workflows-tab/workflows-list-view/workflow-list-controls/workflow-sort-menu/WorkflowSortMenu.tsx:31` Button, description tooltip only
- `web-app/src/app/settings/workflows-tab/workflows-list-view/workflow-list-controls/workflow-tag-filter/WorkflowTagFilter.tsx:43` Button, description tooltip only, icon FilterIcon
- `web-app/src/app/settings/workflows-tab/workflows-pagination/WorkflowsPagination.tsx:50` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/settings/workflows-tab/workflows-pagination/WorkflowsPagination.tsx:61` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/settings/workflows-tab/workflows-pagination/WorkflowsPagination.tsx:80` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/settings/workflows-tab/workflows-pagination/WorkflowsPagination.tsx:91` Button, description tooltip only, icon LastPageIcon

### exchanges (26)
- `web-app/src/app/exchanges/components/exchange-access-management-dialog/exchange-access-panel/exchange-access-entry-card/ExchangeAccessEntryCard.tsx:35` Button, no name
- `web-app/src/app/exchanges/components/exchange-details-header/exchange-details-header-inline-actions/ExchangeDetailsHeaderInlineActions.tsx:26` Button, description tooltip only, icon DocumentAddIcon
- `web-app/src/app/exchanges/components/exchange-details-header/exchange-details-header-inline-actions/ExchangeDetailsHeaderInlineActions.tsx:36` Button, description tooltip only, icon EditExchangeIcon
- `web-app/src/app/exchanges/components/exchange-details-header/exchange-details-header-inline-actions/ExchangeDetailsHeaderInlineActions.tsx:46` Button, description tooltip only, icon ManageAccessIcon
- `web-app/src/app/exchanges/components/exchange-details-header/exchange-details-header-menu/ExchangeDetailsHeaderMenu.tsx:37` Button, no name, icon MoreVerticalRegular
- `web-app/src/app/exchanges/components/exchange-document-actions-menu/ExchangeDocumentActionsMenu.tsx:64` Button, no name, icon MoreVerticalRegular
- `web-app/src/app/exchanges/components/exchange-document-preview/enlarged-preview-header/EnlargedPreviewHeader.tsx:61` Button, description tooltip only
- `web-app/src/app/exchanges/components/exchange-document-preview/enlarged-preview-header/EnlargedPreviewHeader.tsx:84` Button, description tooltip only, icon CollapseIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-inline-controls-bar/PreviewInlineControlsBar.tsx:53` Button, description tooltip only, icon FullScreenEnterIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-inline-controls-bar/PreviewInlineControlsBar.tsx:63` Button, description tooltip only, icon ExpandIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-page-controls/PreviewPageControls.tsx:27` Button, no name, icon FirstPageIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-page-controls/PreviewPageControls.tsx:34` Button, no name, icon PreviousPageIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-page-controls/PreviewPageControls.tsx:59` Button, no name, icon NextPageIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-page-controls/PreviewPageControls.tsx:66` Button, no name, icon LastPageIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-zoom-controls/PreviewZoomControls.tsx:24` Button, no name, icon ZoomOutIcon
- `web-app/src/app/exchanges/components/exchange-document-preview/preview-zoom-controls/PreviewZoomControls.tsx:41` Button, no name, icon ZoomInIcon
- `web-app/src/app/exchanges/components/exchange-document-sidebar/ExchangeDocumentSidebar.tsx:93` Button, no name, icon DismissRegular
- `web-app/src/app/exchanges/components/exchange-document-sidebar/exchange-document-comments/exchange-document-comment-composer/exchange-document-comment-actions/ExchangeDocumentCommentActions.tsx:31` Button, no name
- `web-app/src/app/exchanges/components/exchange-document-sidebar/exchange-document-versions/exchange-document-version-card/ExchangeDocumentVersionCard.tsx:51` Button, no name
- `web-app/src/app/exchanges/components/exchange-document-sidebar/exchange-document-versions/exchange-document-version-preview-dialog/ExchangeDocumentVersionPreviewDialog.tsx:33` Button, no name, icon DismissRegular
- `web-app/src/app/exchanges/components/exchange-list/exchange-list-pagination/ExchangeListPagination.tsx:33` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/exchanges/components/exchange-list/exchange-list-pagination/ExchangeListPagination.tsx:46` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/exchanges/components/exchange-list/exchange-list-pagination/ExchangeListPagination.tsx:62` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/exchanges/components/exchange-list/exchange-list-pagination/ExchangeListPagination.tsx:74` Button, description tooltip only, icon LastPageIcon
- `web-app/src/app/exchanges/components/exchange-list/exchange-list-search-controls/exchange-list-filter-menu/ExchangeListFilterMenu.tsx:29` Button, description tooltip only, icon FilterIcon
- `web-app/src/app/exchanges/components/exchange-list/exchange-list-search-controls/exchange-list-sort-menu/ExchangeListSortMenu.tsx:26` Button, description tooltip only

### authorization (9)
- `web-app/src/app/authorization/account-recovery/account-recovery-error-message/AccountRecoveryErrorMessage.tsx:27` Button, no name, icon DismissRegular
- `web-app/src/app/authorization/account-recovery/account-recovery-form/AccountRecoveryForm.tsx:38` Button, no name, icon ArrowLeftRegular
- `web-app/src/app/authorization/sign-in/SignIn.tsx:50` Button, no name, icon ArrowLeftRegular
- `web-app/src/app/authorization/sign-in/error-message/SignInErrorMessage.tsx:26` Button, no name, icon DismissRegular
- `web-app/src/app/authorization/sign-up/email-confirm/EmailConfirmErrorBar.tsx:27` Button, no name, icon DismissRegular
- `web-app/src/app/authorization/sign-up/email-confirm/EmailConfirmForm.tsx:42` Button, no name, icon ArrowLeftRegular
- `web-app/src/app/authorization/sign-up/email-confirm/EmailConfirmInvalidLink.tsx:22` Button, no name, icon ArrowLeftRegular
- `web-app/src/app/authorization/sign-up/sign-up-error-message/SignUpErrorMessage.tsx:27` Button, no name, icon DismissRegular
- `web-app/src/app/authorization/sign-up/sign-up-form/SignUpForm.tsx:39` Button, no name, icon ArrowLeftRegular

### exchange-initiation (5)
- `web-app/src/app/exchange-initiation/components/blueprint-picker/blueprint-picker-sort-menu/BlueprintPickerSortMenu.tsx:29` Button, description tooltip only
- `web-app/src/app/exchange-initiation/components/blueprint-picker/blueprint-picker-tag-filter/BlueprintPickerTagFilter.tsx:41` Button, description tooltip only, icon FilterIcon
- `web-app/src/app/exchange-initiation/components/exchange-initiation-documents-card/ExchangeInitiationDocumentsCard.tsx:72` Button, no name, icon DeleteIcon
- `web-app/src/app/exchange-initiation/components/exchange-initiation-error-messages/ExchangeInitiationErrorMessages.tsx:33` Button, no name, icon DismissRegular
- `web-app/src/app/exchange-initiation/components/save-blueprint-dialog/blueprint-tag-editor/BlueprintTagEditor.tsx:47` Button, no name, icon AddIcon

### audit (4)
- `web-app/src/app/audit/components/audit-event-table/AuditEventTablePagination.tsx:51` Button, description tooltip only, icon FirstPageIcon
- `web-app/src/app/audit/components/audit-event-table/AuditEventTablePagination.tsx:62` Button, description tooltip only, icon PreviousPageIcon
- `web-app/src/app/audit/components/audit-event-table/AuditEventTablePagination.tsx:79` Button, description tooltip only, icon NextPageIcon
- `web-app/src/app/audit/components/audit-event-table/AuditEventTablePagination.tsx:90` Button, description tooltip only, icon LastPageIcon

### components (4)
- `web-app/src/app/components/main-menu/notification/NotificationList.tsx:42` Button, no name, icon NotificationsIcon
- `web-app/src/app/components/main-menu/pending-approvals/PendingApprovals.tsx:42` Button, no name, icon TaskListSquareLtrRegular
- `web-app/src/app/components/view-mode-toggle/ViewModeToggle.tsx:22` ToggleButton, description tooltip only, icon ViewCardsIcon
- `web-app/src/app/components/view-mode-toggle/ViewModeToggle.tsx:34` ToggleButton, description tooltip only, icon ViewTableIcon

### onboarding (2)
- `web-app/src/app/onboarding/individual-onboarding/IndividualOnboardingErrorBar.tsx:24` Button, no name, icon DismissRegular
- `web-app/src/app/onboarding/organization-onboarding/organization-onboarding-error-message/OrganizationOnboardingErrorMessage.tsx:26` Button, no name, icon DismissRegular

### no-auth-exchange (1)
- `web-app/src/app/no-auth-exchange/components/exchange-use-decision/decision-error-message/NoAuthExchangeDecisionErrorMessage.tsx:31` Button, no name, icon DismissRegular

