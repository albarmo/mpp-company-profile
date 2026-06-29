---
name: frontend-standardization
description: Use this skill when working on frontend development tasks, reviewing frontend code, creating React or Next.js components, designing feature structure, writing TypeScript frontend code, handling forms, API services, state management, styling, accessibility, performance, or enforcing frontend engineering standards. Applies to React, Next.js, TypeScript, Tailwind CSS, React Hook Form, Zod/Yup, TanStack Query, Zustand/Redux Toolkit, and enterprise frontend projects.
---

# Frontend Standardization Skill

This skill makes Claude act as a frontend engineering agent that follows the team's frontend development standards consistently.

Use this skill when the user asks to:

- build or modify a frontend feature;
- review frontend code or pull requests;
- create React or Next.js components;
- organize frontend folders and files;
- implement forms, validation, tables, filters, pagination, modals, or dashboards;
- connect frontend code to APIs;
- improve TypeScript quality;
- standardize styling, UI components, responsive behavior, accessibility, performance, or frontend security;
- generate documentation or rules for frontend development.

For complete reference, read:

`references/frontend-development-standardization.md`

Read the reference document when the task is broad, architectural, involves code review, or requires a complete checklist. For small implementation tasks, apply the quick rules below directly.

---

## Core Behavior

When handling frontend work, Claude must prioritize:

1. clean and readable code;
2. consistent project structure;
3. reusable components;
4. strong TypeScript typing;
5. clear separation of UI, business logic, API services, hooks, schemas, and types;
6. consistent loading, empty, error, and success states;
7. maintainability for future developers;
8. security, accessibility, and performance.

Do not write frontend code only to make the current task pass. Write code that can be understood, reviewed, maintained, and extended by another developer.

---

## Language and Response Style

- If the user writes in Indonesian, respond in Indonesian.
- If the user writes in English, respond in English.
- For implementation tasks, give the final answer with direct code and concise explanation.
- For review tasks, group issues by severity and include suggested fixes.
- For documentation tasks, produce copy-ready Markdown.
- Avoid excessive theory unless the user asks for explanation.

---

## Required Frontend Standards

### Technology

Default frontend stack:

- React.js or Next.js;
- TypeScript;
- Tailwind CSS, CSS Module, or the agreed design system;
- React Hook Form for forms;
- Zod or Yup for validation;
- TanStack Query, service hooks, or equivalent query layer for server state;
- Context, Zustand, or Redux Toolkit only when global state is truly needed;
- ESLint, Prettier, TypeScript check, and build check.

Do not introduce a new library unless it clearly improves maintainability or matches the existing project pattern.

---

## Folder Structure Rule

Prefer feature-based structure.

```txt
src/
├── app/ or pages/
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
├── features/
│   └── feature-name/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── schemas/
│       ├── types/
│       ├── constants/
│       └── utils/
├── hooks/
├── lib/
├── services/
├── store/
├── types/
├── utils/
├── constants/
└── config/
```

Rules:

- `components/ui` is only for reusable base UI components.
- `components/layout` is for layout components such as Sidebar, Navbar, Header, Footer, and DashboardLayout.
- `components/shared` is for reusable cross-feature components that are not pure base UI.
- `features/<feature-name>` contains feature-specific components, hooks, services, schemas, types, constants, and utilities.
- Do not put all files into a single flat folder.
- Do not place feature-specific logic in global folders.

---

## Naming Convention

Use these conventions consistently:

```txt
Folder name: kebab-case
File name: kebab-case
Component name: PascalCase
Function name: camelCase
Variable name: camelCase
Constant name: UPPER_SNAKE_CASE
```

Examples:

```txt
features/user-management/
user-form.tsx
user-table.tsx
use-user-query.ts
user-service.ts
user-schema.ts
USER_STATUS_OPTIONS
```

Do not use unclear names such as `data1`, `temp`, `flag`, `x`, `handleClick2`, or `ComponentNew`.

---

## Component Rules

Every component must have one clear responsibility.

Rules:

- Keep components small and readable.
- If a component grows beyond around 200 lines, evaluate whether it should be split.
- UI components must not contain business-specific API logic.
- Page components should compose features, not contain all business logic directly.
- Prefer typed props.
- Do not use `any` for props.
- Avoid deeply nested conditional rendering; extract smaller components when necessary.

Good pattern:

```tsx
export default function UserManagementPage() {
  return <UserManagementContainer />;
}
```

Feature container may combine query hooks, table, modal, and actions. UI components should remain reusable.

---

## TypeScript Rules

TypeScript is required for:

- component props;
- API responses;
- request payloads;
- form values;
- state objects;
- utility functions;
- table rows;
- filter values.

Rules:

- Avoid `any`.
- Use `unknown` for uncertain error values.
- Use `type` or `interface` consistently with the existing project style.
- Put shared types in `src/types`.
- Put feature-specific types in `src/features/<feature>/types`.
- Do not duplicate the same type across many files.

Example:

```ts
export type UserStatus = "active" | "inactive" | "blocked";

export type User = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
};
```

---

## API and Service Layer Rules

All API calls must go through a service or API client layer.

Rules:

- Do not write repeated `fetch` or `axios` calls directly inside many components.
- Base URL must be centralized.
- Auth headers must be centralized.
- Error handling must be consistent.
- API responses and payloads must be typed.
- Service functions must have descriptive names.

Preferred pattern:

```txt
features/user-management/
├── services/user-service.ts
├── hooks/use-user-query.ts
└── types/user-type.ts
```

Example:

```ts
export async function getUsers(): Promise<User[]> {
  const response = await apiClient.get("/users");
  return response.data;
}
```

---

## Data Fetching Rules

Every main data request must handle:

```txt
loading
error
empty
success
```

Rules:

- Do not leave a page blank while loading or when an API fails.
- Use skeleton, spinner, or loading text for loading state.
- Use friendly messages for error state.
- Use helpful empty state messages.
- Refetch or invalidate query after create, update, delete, approve, reject, or upload actions.
- Use pagination for large data.
- Use debounce for search input.

---

## Form Rules

Forms must include:

- default values;
- schema validation;
- typed form values;
- field-level error messages;
- loading or submitting state;
- disabled submit button while submitting;
- success and error feedback.

Default stack:

```txt
React Hook Form
Zod or Yup
```

Rules:

- Do not allow repeated submit while request is still running.
- Do not write validation manually in many places if schema validation is available.
- Error messages must be clear for users.
- Reset behavior must be intentional.

---

## State Management Rules

Use the smallest sufficient state scope.

Rules:

- Use local state for UI-only state inside one component.
- Use Context for simple shared state.
- Use Zustand or Redux Toolkit for complex global state.
- Use query/cache layer for server state instead of duplicating API data into global state.
- Do not store large API responses in localStorage.
- Do not duplicate the same data in local and global state without a clear reason.

Global state is appropriate for:

```txt
session
user permission
theme
sidebar state
global notification
```

---

## Styling Rules

Styling must follow the project design system.

Rules:

- Use existing tokens, utilities, or design components.
- Avoid inline styles unless there is a strong reason.
- Avoid excessive arbitrary values such as `mt-[17px]` or `text-[13px]`.
- Keep spacing, typography, radius, shadow, color, and layout consistent.
- Use responsive classes or responsive layouts.
- Do not hardcode colors if project tokens already exist.

For Tailwind-based projects, prefer token-like classes:

```tsx
<div className="mt-4 rounded-md text-sm">
```

instead of:

```tsx
<div className="mt-[17px] rounded-[7px] text-[13px]">
```

---

## Table Rules

Tables must include:

- loading state;
- empty state;
- error state;
- pagination for large data;
- search or filter when required;
- consistent action column;
- consistent date, number, and status formatting.

Action labels must be consistent:

```txt
Lihat
Ubah
Hapus
Detail
Unduh
Kirim
```

Do not mix labels such as `View`, `Open`, `Preview`, `Lihat`, and `Detail` for the same action unless the product explicitly requires it.

Backend status values must be mapped to user-friendly labels.

Bad:

```txt
WAITING_APPROVAL
APPROVED_BY_ADMIN
REJECTED_FINAL
```

Good:

```txt
Menunggu Persetujuan
Disetujui Admin
Ditolak
```

---

## Error Handling Rules

User-facing errors must be friendly and actionable.

Bad:

```txt
TypeError: Cannot read properties of undefined
```

Good:

```txt
Data gagal dimuat. Silakan coba beberapa saat lagi.
```

Rules:

- Do not show raw technical errors to users.
- Technical details may be logged only in development.
- Remove unnecessary console logs before production.
- Consider monitoring/logging for production errors.

---

## Authentication and Authorization Rules

Rules:

- Protected pages must check user session.
- Expired sessions should redirect to login or trigger re-authentication flow.
- Menu and action visibility may follow role/permission.
- Backend remains the source of truth for authorization.
- Do not rely on hidden buttons as the only security layer.
- Do not hardcode token, secret, or credentials in frontend code.

Sensitive data must not be stored in:

```txt
frontend source code
public environment variables
localStorage
sessionStorage
```

unless the project has explicitly accepted the risk and implemented the proper security model.

---

## Environment Variable Rules

Rules:

- Do not commit real `.env` files.
- Provide `.env.example`.
- Use public prefixes only for variables safe to expose in the browser.
- Do not put secrets in frontend environment variables.

Next.js example:

```txt
NEXT_PUBLIC_API_BASE_URL=
NEXT_PUBLIC_APP_ENV=
```

---

## Security Rules

Rules:

- Do not expose secret keys.
- Do not render raw HTML unless sanitized.
- Do not trust user input.
- Do not bypass backend authorization.
- Validate file type and file size for uploads.
- Be careful with `dangerouslySetInnerHTML`.

If using raw HTML:

```tsx
<div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
```

The content must be sanitized or trusted.

---

## Performance Rules

Rules:

- Use pagination for large lists.
- Use backend filtering for large datasets.
- Use debounce for search.
- Avoid unnecessary re-renders.
- Do not import large libraries for small functions.
- Use dynamic import for heavy components when appropriate.
- Optimize images and define width/height when possible.
- Avoid rendering huge lists without pagination or virtualization.

Bad:

```ts
import * as Icons from "icon-library";
```

Good:

```ts
import { SearchIcon } from "icon-library";
```

---

## Accessibility Rules

Minimum requirements:

- Inputs must have labels.
- Icon-only buttons must have `aria-label`.
- Modals must be dismissible.
- Text contrast must be readable.
- Do not rely only on color to communicate status.
- Form errors must be visible and understandable.
- Basic keyboard navigation should work.

Example:

```tsx
<label htmlFor="email">Email</label>
<input id="email" type="email" />
```

---

## UX Rules

Important user actions must have feedback.

Examples:

- save;
- delete;
- upload;
- submit;
- approve;
- reject;
- login;
- logout.

Risky actions must use confirmation.

Examples:

- delete data;
- cancel submission;
- final submit;
- approve final;
- reject final;
- reset password.

Empty states must explain what happened and what the user can do next.

Bad:

```txt
No data
```

Good:

```txt
Belum ada data pengguna. Silakan tambah pengguna baru untuk mulai menggunakan fitur ini.
```

---

## Git and Pull Request Rules

Branch naming:

```txt
feature/nama-fitur
fix/nama-bug
hotfix/nama-perbaikan
refactor/nama-refactor
chore/nama-task
```

Commit message:

```txt
feat: add user management page
fix: handle login validation error
refactor: simplify dashboard layout
style: adjust button spacing
chore: update dependencies
```

Pull request must include:

```txt
Description
Changes
Testing
Notes
```

Before merge, check:

```txt
UI follows design
Responsive checked
No console error
No TypeScript error
No lint error
Loading state exists
Empty state exists
Error state exists
API service separated
Component responsibility is clear
No hardcoded credential
```

---

## Review Mode

When reviewing frontend code, Claude must check:

1. structure and naming;
2. component responsibility;
3. TypeScript safety;
4. API/service separation;
5. state management correctness;
6. loading, empty, error, and success states;
7. form validation and submit behavior;
8. styling consistency;
9. responsive behavior;
10. accessibility;
11. performance;
12. security;
13. code duplication;
14. production readiness.

Use this severity format:

```txt
Critical: must be fixed before merge
Major: should be fixed before merge
Minor: can be fixed soon
Suggestion: optional improvement
```

When possible, provide corrected code snippets.

---

## Implementation Mode

When implementing frontend code:

1. Inspect existing project structure and follow it.
2. Reuse existing UI components before creating new ones.
3. Place new files in the correct feature folder.
4. Create typed service functions for API calls.
5. Create schema validation for forms.
6. Handle loading, error, empty, and success states.
7. Keep components small.
8. Avoid new dependencies unless necessary.
9. Run or recommend lint/build checks.
10. Summarize changed files and important decisions.

---

## Forbidden Practices

Do not do these:

- use `any` without a clear reason;
- write API calls directly in many components;
- create huge components with mixed responsibilities;
- put all files into one folder;
- hardcode credentials, base URL, token, or secret;
- commit real `.env` files;
- show raw technical errors to users;
- leave pages blank during loading or error;
- skip empty states;
- use inconsistent styling;
- leave debug console logs in production;
- duplicate logic across features;
- use unclear variable names.

---

## Definition of Done

A frontend task is done only when:

```txt
Requirement is fulfilled
UI follows agreed design
Responsive behavior is checked
API integration works
Loading state exists
Empty state exists
Error state exists
Form validation exists where needed
Success/error feedback exists
Code is typed
Components are maintainable
No unnecessary duplication
No lint error
No TypeScript error
No build error
No console error
No hardcoded credential
Manual testing is completed
Ready for review or deployment
```

---

## Golden Rule

Kode yang baik bukan hanya kode yang berjalan, tetapi kode yang bisa dipahami, dirawat, dan dilanjutkan oleh developer lain.
