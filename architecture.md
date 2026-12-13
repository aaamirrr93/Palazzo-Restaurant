Project Architecture \& Development Guidelines

1\. Project Overview



This project is a Next.js application that recreates an existing Figma Make React application.



The original Figma Make project is used exclusively as a visual and functional reference.



The application must be independently implemented using Next.js, with clean architecture, reusable components, maintainable code, and consistent UI patterns.



2\. Technology Stack



The project uses:



Next.js (App Router)

React

TypeScript

Tailwind CSS

shadcn/ui

React Hook Form

Zod

next-themes

Lucide React



IMPORTANT:



These technologies are already installed or configured.



Do not reinstall, replace, or unnecessarily modify existing dependencies.



Before adding a new dependency, check whether the existing stack already provides the required functionality.



3\. Project Structure



Follow this architecture as the default organizational structure.



src/

├── app/

│   ├── layout.tsx

│   ├── page.tsx

│   ├── globals.css

│   │

│   ├── (routes)/

│   │   └── ...

│   │

│   └── providers/

│       └── theme-provider.tsx

│

├── components/

│   ├── ui/

│   │

│   ├── shared/

│   │

│   ├── layout/

│   │

│   └── sections/

│

├── features/

│   └── ...

│

├── hooks/

│

├── lib/

│   ├── utils.ts

│   └── ...

│

├── schemas/

│

├── types/

│

└── config/



public/

├── images/

├── icons/

└── fonts/





Adjust this structure when the actual application requires additional organization.



Do not create empty folders without a purpose.



4\. Architecture Responsibilities

app/



Responsible for:



Next.js routing.

Root layouts.

Nested layouts.

Page entry points.

Route-level loading and error states.

Metadata.



Keep page files relatively lightweight.



Pages should compose feature components rather than contain large amounts of implementation code.



components/ui/



Contains shadcn/ui components.



Rules:



Reuse existing shadcn components.

Customize components when necessary to match the original design.

Keep shared UI primitives reusable.

Do not duplicate existing primitives unnecessarily.

Preserve shadcn component conventions.

components/shared/



Contains reusable application-wide components.



Examples:



Logo.

Buttons.

Form fields.

Empty states.

Loading indicators.

Reusable cards.

Dialog wrappers.

components/layout/



Contains structural application components.



Examples:



Header.

Footer.

Sidebar.

Navigation.

Mobile navigation.

Page containers.

components/sections/



Contains reusable visual sections that are shared across multiple pages.



Examples:



Hero sections.

Feature sections.

Testimonials.

CTA sections.



Page-specific sections should generally live inside their corresponding feature.



features/



Organize complex application functionality by feature.



Each feature can contain:



features/

&nbsp; example/

&nbsp;   components/

&nbsp;   hooks/

&nbsp;   schemas/

&nbsp;   types/

&nbsp;   utils.ts





Only create the folders that are actually needed.



Keep feature-specific logic close to the feature.



hooks/



Contains reusable application-wide React hooks.



Do not move feature-specific hooks here unless they are genuinely shared.



lib/



Contains utilities, shared helpers, and infrastructure.



Examples:



Utility functions.

Formatting helpers.

Shared constants.

API clients when required.

schemas/



Contains application-wide Zod schemas when they are shared between features.



Feature-specific validation schemas should remain inside their feature.



types/



Contains shared TypeScript types and interfaces.



Avoid creating duplicate types.



5\. Component Development Rules

Use functional React components.

Use TypeScript.

Prefer Server Components by default.

Use Client Components only when interactivity requires them.

Keep components focused on a single responsibility.

Extract repeated UI into reusable components.

Avoid unnecessarily large components.

Avoid prop drilling when a simpler composition pattern is available.

Use semantic HTML.

Maintain accessibility.



Do not create abstractions for components that are used only once unless there is a clear architectural benefit.



6\. shadcn/ui Guidelines



Use shadcn/ui as the primary source for standard UI primitives.



Prefer existing components for:



Button.

Input.

Textarea.

Select.

Checkbox.

Radio Group.

Dialog.

Sheet.

Dropdown Menu.

Popover.

Tooltip.

Tabs.

Accordion.

Card.

Table.

Calendar.

Form-related UI.



Customize their styling to reproduce the original Figma Make design.



Do not force shadcn styling when it would make the UI visually different.



Keep component variants consistent.



7\. Forms: React Hook Form + Zod



Use React Hook Form for form state management.



Use Zod for validation.



Use the React Hook Form resolver integration where needed.



Requirements:



Define schemas with Zod.

Infer TypeScript types from schemas using z.infer.

Avoid duplicating validation rules.

Use reusable form fields when appropriate.

Show validation messages clearly.

Handle loading and submission states.

Handle server/API errors appropriately.

Ensure accessible labels and descriptions.



Use shadcn form components where appropriate.



Do not use uncontrolled custom validation logic when the existing form stack can handle it.



8\. Theme Management



Use the existing next-themes installation.



Requirements:



Reuse the existing ThemeProvider if already configured.

Avoid creating multiple theme providers.

Support light and dark modes when required.

Use CSS variables for theme-aware colors.

Avoid hardcoded colors when a shared design token exists.

Prevent hydration issues related to theme rendering.



Do not add another theme management library.



9\. Styling Guidelines



Use Tailwind CSS as the primary styling approach.



Requirements:



Maintain consistent spacing.

Maintain consistent typography.

Use reusable design tokens.

Use CSS variables where appropriate.

Keep responsive behavior consistent.

Avoid excessive arbitrary values.

Avoid duplicating styles.

Use component variants where appropriate.



The original Figma Make design takes priority over default shadcn appearance.



10\. Asset Management



Use the original project assets when appropriate.



Organize assets under public/.



Use meaningful file names.



Prefer:



Original images.

Original SVGs.

Original logos.

Original fonts.

Original illustrations.



Use next/image where appropriate.



Do not replace original assets with generic alternatives without a good reason.



11\. Routing Guidelines



Use Next.js App Router.



Use:



Link for navigation.

useRouter for programmatic navigation when needed.

usePathname when route awareness is needed.

Nested layouts where appropriate.

Loading and error boundaries when necessary.



Do not introduce React Router.



12\. Code Quality

Avoid any unless absolutely necessary.

Avoid unnecessary dependencies.

Avoid duplicate implementations.

Avoid deeply nested conditional rendering.

Avoid huge files.

Avoid unnecessary client-side rendering.

Avoid unused imports and variables.

Keep TypeScript types accurate.

Keep components maintainable.

Follow existing project conventions.

13\. Development Workflow



Before implementation:



Inspect the existing project.

Inspect package.json.

Inspect tsconfig.json.

Inspect Tailwind configuration.

Inspect shadcn configuration.

Inspect existing providers.

Inspect existing components.

Inspect the original Figma Make reference.



Before creating files, check whether equivalent files already exist.



Do not overwrite existing working configuration without a clear reason.



14\. Quality Assurance



Before considering any implementation complete:



Run TypeScript checks.

Run ESLint if configured.

Run the Next.js production build.

Check browser console errors.

Check broken routes.

Check missing assets.

Check responsive layouts.

Check interactive functionality.

Compare the implementation with the original reference.

15\. Architecture Priority



When making architectural decisions, prioritize:



Existing project conventions.

This architecture document.

Next.js best practices.

Maintainability.

Reusability.

Simplicity.



Do not over-engineer the application.



The objective is clean, professional, scalable code without unnecessary abstraction.

