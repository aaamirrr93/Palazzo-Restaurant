\# Palazzo Restaurant Website — Project Structure \& Architecture



\## 1. Project Overview



\### 1.1 Project Description



The purpose of this project is to recreate the Palazzo restaurant website as accurately as possible, using the original website as the primary visual and interaction reference.



Reference:

https://palazzo.framer.website/



The project includes six main pages:



1\. Homepage

2\. Menu

3\. Private Dining

4\. Gift Cards

5\. The Room

6\. Reservations



The implementation must reproduce the original website's visual identity, page layouts, animations, interactions, and responsive behavior.



This is not a generic restaurant website. Visual and interaction fidelity to the reference is the primary objective.



\### 1.2 Main Objectives



\- Reproduce the original visual design.

\- Recreate all six pages.

\- Implement all distinctive interactive experiences.

\- Build reusable and maintainable components.

\- Keep complex interactions isolated.

\- Ensure responsive desktop, tablet, and mobile layouts.

\- Optimize animations, images, and 3D rendering.

\- Maintain clean TypeScript code.

\- Implement and test the project in controlled phases.



\### 1.3 Technology Stack



| Technology | Responsibility |

|---|---|

| Next.js | Application framework |

| App Router | Routing and layouts |

| TypeScript | Type safety |

| Tailwind CSS | Styling |

| shadcn/ui | Accessible UI primitives |

| Framer Motion | UI and image animations |

| GSAP | Advanced scroll animations |

| Three.js | 3D rendering |

| React Three Fiber | React integration for Three.js |

| React Hook Form | Form management |

| Zod | Form validation |

| Lucide React | Icons |



\### 1.4 Development Principles



1\. Visual fidelity is more important than introducing new design ideas.

2\. Every page must follow the reference website.

3\. Complex interactions must have dedicated components.

4\. Components must have clear responsibilities.

5\. Avoid unnecessary abstractions.

6\. Prefer Server Components by default.

7\. Use Client Components only when browser-side interactivity is required.

8\. Avoid unnecessary global state.

9\. Optimize images and animations.

10\. Test every implementation phase before continuing.



\---



\# 2. Architecture Responsibilities



\## 2.1 App Router



The App Router manages:



\- Page routing.

\- Shared layouts.

\- Metadata.

\- Server and Client Component boundaries.

\- Loading and error states.



Each website page must have its own route.



\## 2.2 Pages



Pages are responsible for composing feature components.



Pages must not contain large amounts of complex interaction logic.



Example:



`app/page.tsx` composes homepage sections.



`app/menu/page.tsx` composes menu-related components.



\## 2.3 Layouts



Layouts provide shared application structure.



Responsibilities:



\- Global typography.

\- Global styles.

\- Header.

\- Navigation.

\- Footer.

\- Shared providers.



\## 2.4 Components



Components are responsible for individual UI elements or interactions.



Examples:



\- Header.

\- Footer.

\- RotatingDiningTable.

\- TonightMenuReveal.

\- FoggedGlassReveal.

\- GiftCardCustomizer.

\- ReservationCalendar.



Complex interactions must be separated into dedicated components.



\## 2.5 Hooks



Custom hooks contain reusable client-side logic.



Examples:



\- Pointer tracking.

\- Drag interaction.

\- Touch interaction.

\- Selected course state.

\- Gift card configuration.

\- Reservation selection.



Hooks must not contain unrelated UI rendering logic.



\## 2.6 Services



Services handle communication with external systems.



Examples:



\- Reservation provider integration.

\- Gift card purchase integration.

\- Contact form submission.



Do not place API requests directly inside presentational components.



\## 2.7 Types



Types define application data structures.



Examples:



\- Menu course.

\- Gift card configuration.

\- Reservation.

\- Private dining enquiry.

\- Restaurant supplier.



Avoid using `any`.



\## 2.8 Constants



Constants contain static configuration and content.



Examples:



\- Navigation links.

\- Menu courses.

\- Restaurant information.

\- Gift card designs.

\- Gift card amounts.

\- Reservation time options.

\- Timeline entries.

\- Supplier information.



Do not duplicate static content across components.



\## 2.9 Providers



Providers contain shared application-level contexts.



Only introduce providers when there is a genuine need.



Potential providers:



\- ThemeProvider, if required.

\- Other shared application providers, if necessary.



Do not introduce a global state library simply for isolated component interactions.



\---



\# 3. Complete Project Structure



Use the following structure as the initial architectural foundation.



```text

palazzo/

│

├── public/

│   ├── images/

│   │   ├── home/

│   │   │   ├── hero/

│   │   │   ├── tonight/

│   │   │   ├── kitchen/

│   │   │   ├── truffle/

│   │   │   └── dining-room/

│   │   │

│   │   ├── menu/

│   │   │   ├── course-01/

│   │   │   ├── course-02/

│   │   │   ├── course-03/

│   │   │   ├── course-04/

│   │   │   ├── course-05/

│   │   │   ├── course-06/

│   │   │   ├── course-07/

│   │   │   └── course-08/

│   │   │

│   │   ├── private-dining/

│   │   ├── gift-cards/

│   │   ├── the-room/

│   │   ├── suppliers/

│   │   └── shared/

│   │

│   ├── models/

│   │   └── dining-table/

│   │       ├── dining-table.glb

│   │       └── textures/

│   │

│   ├── textures/

│   │   ├── glass/

│   │   ├── materials/

│   │   └── backgrounds/

│   │

│   ├── fonts/

│   │

│   └── icons/

│

├── src/

│   │

│   ├── app/

│   │   ├── layout.tsx

│   │   ├── page.tsx

│   │   ├── globals.css

│   │   ├── not-found.tsx

│   │   │

│   │   ├── menu/

│   │   │   └── page.tsx

│   │   │

│   │   ├── private-dining/

│   │   │   └── page.tsx

│   │   │

│   │   ├── gift-cards/

│   │   │   └── page.tsx

│   │   │

│   │   ├── the-room/

│   │   │   └── page.tsx

│   │   │

│   │   └── reservations/

│   │       └── page.tsx

│   │

│   ├── components/

│   │   │

│   │   ├── layout/

│   │   │   ├── Header.tsx

│   │   │   ├── Footer.tsx

│   │   │   ├── MainNavigation.tsx

│   │   │   ├── MobileNavigation.tsx

│   │   │   ├── PageContainer.tsx

│   │   │   └── PageTransition.tsx

│   │   │

│   │   ├── shared/

│   │   │   ├── SectionHeading.tsx

│   │   │   ├── PrimaryButton.tsx

│   │   │   ├── SecondaryButton.tsx

│   │   │   ├── ImageReveal.tsx

│   │   │   ├── AnimatedImage.tsx

│   │   │   ├── BookingCTA.tsx

│   │   │   ├── SectionDivider.tsx

│   │   │   └── ScrollReveal.tsx

│   │   │

│   │   └── ui/

│   │       └── shadcn-components/

│   │

│   ├── features/

│   │   │

│   │   ├── home/

│   │   │   ├── components/

│   │   │   │   ├── HomeHero.tsx

│   │   │   │   ├── RotatingDiningTable.tsx

│   │   │   │   ├── DiningTableScene.tsx

│   │   │   │   ├── HeroCourseInformation.tsx

│   │   │   │   ├── TonightSection.tsx

│   │   │   │   ├── TonightMenuReveal.tsx

│   │   │   │   ├── CourseItem.tsx

│   │   │   │   ├── KitchenSection.tsx

│   │   │   │   ├── TruffleSection.tsx

│   │   │   │   ├── DiningRoomSection.tsx

│   │   │   │   ├── FoggedGlassReveal.tsx

│   │   │   │   ├── PrivateDiningPreview.tsx

│   │   │   │   ├── GiftCardPreview.tsx

│   │   │   │   └── HomeBookingSection.tsx

│   │   │   │

│   │   │   ├── hooks/

│   │   │   │   ├── useDiningTableRotation.ts

│   │   │   │   ├── useTonightMenu.ts

│   │   │   │   └── useFoggedGlass.ts

│   │   │   │

│   │   │   └── types/

│   │   │       └── home.types.ts

│   │   │

│   │   ├── menu/

│   │   │   ├── components/

│   │   │   │   ├── MenuHero.tsx

│   │   │   │   ├── MenuNavigation.tsx

│   │   │   │   ├── TastingMenu.tsx

│   │   │   │   ├── DraggableCourseMenu.tsx

│   │   │   │   ├── CourseCard.tsx

│   │   │   │   ├── CourseDetails.tsx

│   │   │   │   ├── PairingSection.tsx

│   │   │   │   ├── AllergenSection.tsx

│   │   │   │   └── ByTheGlassSection.tsx

│   │   │   │

│   │   │   ├── hooks/

│   │   │   │   └── useCourseDrag.ts

│   │   │   │

│   │   │   └── types/

│   │   │       └── menu.types.ts

│   │   │

│   │   ├── private-dining/

│   │   │   ├── components/

│   │   │   │   ├── PrivateDiningHero.tsx

│   │   │   │   ├── PrivateRoomSection.tsx

│   │   │   │   ├── RoomConfigurations.tsx

│   │   │   │   ├── RoomConfigurationItem.tsx

│   │   │   │   ├── PrivateDiningMenus.tsx

│   │   │   │   ├── PrivateDiningMenuCard.tsx

│   │   │   │   ├── PrivateDiningEnquiry.tsx

│   │   │   │   └── PrivateDiningEnquiryForm.tsx

│   │   │   │

│   │   │   ├── hooks/

│   │   │   │   └── usePrivateDiningForm.ts

│   │   │   │

│   │   │   └── types/

│   │   │       └── private-dining.types.ts

│   │   │

│   │   ├── gift-cards/

│   │   │   ├── components/

│   │   │   │   ├── GiftCardHero.tsx

│   │   │   │   ├── GiftCardCustomizer.tsx

│   │   │   │   ├── GiftCardDesignSelector.tsx

│   │   │   │   ├── GiftCardAmountSelector.tsx

│   │   │   │   ├── CustomAmountInput.tsx

│   │   │   │   ├── GiftCardDeliverySelector.tsx

│   │   │   │   ├── GiftCardRecipientForm.tsx

│   │   │   │   ├── GiftCardPreview.tsx

│   │   │   │   ├── GiftCardOrderSummary.tsx

│   │   │   │   ├── GiftCardPurchase.tsx

│   │   │   │   └── GiftCardFAQ.tsx

│   │   │   │

│   │   │   ├── hooks/

│   │   │   │   └── useGiftCardConfiguration.ts

│   │   │   │

│   │   │   └── types/

│   │   │       └── gift-card.types.ts

│   │   │

│   │   ├── the-room/

│   │   │   ├── components/

│   │   │   │   ├── RoomHero.tsx

│   │   │   │   ├── RestaurantStory.tsx

│   │   │   │   ├── ChefSection.tsx

│   │   │   │   ├── RestaurantTimeline.tsx

│   │   │   │   ├── TimelineItem.tsx

│   │   │   │   ├── SupplierSection.tsx

│   │   │   │   ├── SupplierCard.tsx

│   │   │   │   ├── RestaurantGallery.tsx

│   │   │   │   └── RoomBookingCTA.tsx

│   │   │   │

│   │   │   └── types/

│   │   │       └── the-room.types.ts

│   │   │

│   │   └── reservations/

│   │       ├── components/

│   │       │   ├── ReservationsHero.tsx

│   │       │   ├── ReservationWidget.tsx

│   │       │   ├── GuestSelector.tsx

│   │       │   ├── ReservationCalendar.tsx

│   │       │   ├── CalendarHeader.tsx

│   │       │   ├── CalendarGrid.tsx

│   │       │   ├── CalendarDay.tsx

│   │       │   ├── AvailabilityLegend.tsx

│   │       │   ├── ReservationTimeSelector.tsx

│   │       │   ├── BookingSummary.tsx

│   │       │   ├── ReservationProviders.tsx

│   │       │   └── RestaurantLocation.tsx

│   │       │

│   │       ├── hooks/

│   │       │   └── useReservationSelection.ts

│   │       │

│   │       └── types/

│   │           └── reservation.types.ts

│   │

│   ├── hooks/

│   │   ├── useMediaQuery.ts

│   │   ├── useIsMobile.ts

│   │   ├── usePointerPosition.ts

│   │   ├── useDrag.ts

│   │   └── useScrollProgress.ts

│   │

│   ├── services/

│   │   ├── reservation.service.ts

│   │   ├── gift-card.service.ts

│   │   └── private-dining.service.ts

│   │

│   ├── constants/

│   │   ├── navigation.ts

│   │   ├── restaurant.ts

│   │   ├── menu.ts

│   │   ├── gift-cards.ts

│   │   ├── reservations.ts

│   │   ├── suppliers.ts

│   │   └── timeline.ts

│   │

│   ├── types/

│   │   ├── common.types.ts

│   │   └── navigation.types.ts

│   │

│   ├── lib/

│   │   ├── utils.ts

│   │   ├── animations.ts

│   │   ├── image-utils.ts

│   │   └── validations/

│   │       ├── private-dining.schema.ts

│   │       ├── gift-card.schema.ts

│   │       └── reservation.schema.ts

│   │

│   └── providers/

│       └── AppProviders.tsx

│

├── structure.md

├── assets.md

├── components.json

├── next.config.ts

├── tsconfig.json

├── package.json

└── README.md

```



This structure is a starting point. Add or remove files only when there is a clear technical reason.



\---



\# 4. Reusable Components



Reusable components must be implemented in `src/components`.



\## 4.1 Layout Components



\### Header



File: `components/layout/Header.tsx`



Responsibilities:

\- Display restaurant branding.

\- Display desktop navigation.

\- Display booking CTA.

\- Control mobile navigation.

\- Handle responsive behavior.



\### MainNavigation



File: `components/layout/MainNavigation.tsx`



Responsibilities:

\- Display navigation links.

\- Handle active and hover states.

\- Maintain the original spacing and typography.



\### MobileNavigation



File: `components/layout/MobileNavigation.tsx`



Responsibilities:

\- Mobile menu presentation.

\- Open and close interaction.

\- Navigation link behavior.

\- Keyboard accessibility.



\### Footer



File: `components/layout/Footer.tsx`



Responsibilities:

\- Display restaurant information.

\- Display navigation links.

\- Display address and opening hours.

\- Display social links.

\- Maintain the original footer design.



\## 4.2 Shared UI Components



\### SectionHeading



Reusable section title and subtitle.



\### PrimaryButton



Main CTA button.



\### SecondaryButton



Secondary actions and navigation.



\### AnimatedImage



Image wrapper with reusable animation behavior.



\### ImageReveal



Reusable image reveal behavior when suitable.



\### BookingCTA



Reusable booking action used throughout the website.



\### ScrollReveal



Reusable scroll-triggered reveal wrapper.



\### SectionDivider



Reusable decorative divider.



Important: Shared components must remain flexible through props. Avoid duplicating similar implementations across different pages.



\---



\# 5. Signature Interaction Architecture



The three most important homepage interactions must have independent implementations.



\## 5.1 Rotating Dining Table



Components:

\- `RotatingDiningTable.tsx`

\- `DiningTableScene.tsx`



Hook:

\- `useDiningTableRotation.ts`



Responsibilities:



`RotatingDiningTable`:

\- Manage the interactive hero presentation.

\- Handle user-facing interaction states.

\- Coordinate the 3D scene.



`DiningTableScene`:

\- Render the dining table model.

\- Configure lighting.

\- Configure camera.

\- Configure materials.

\- Render the 3D scene.



`useDiningTableRotation`:

\- Track pointer movement.

\- Track drag state.

\- Calculate rotation.

\- Support touch input.

\- Handle pointer release.



Requirements:

\- Smooth rotation.

\- Realistic rendering.

\- Proper drag boundaries.

\- Responsive behavior.

\- Optimized rendering.

\- Graceful fallback if the 3D asset cannot load.



Do not mix the 3D scene implementation with unrelated hero content.



\## 5.2 Tonight Menu Reveal



Components:

\- `TonightSection.tsx`

\- `TonightMenuReveal.tsx`

\- `CourseItem.tsx`



Hook:

\- `useTonightMenu.ts`



Responsibilities:



`TonightSection`:

\- Compose the course list and image area.



`TonightMenuReveal`:

\- Display the currently selected food image.

\- Animate image transitions.

\- Prevent layout shifts.



`CourseItem`:

\- Display course number.

\- Display course title.

\- Display wine pairing.

\- Handle hover and tap selection.



`useTonightMenu`:

\- Track selected course.

\- Handle selection changes.



Requirements:

\- Every course must map to the correct image.

\- Hover changes the selected course.

\- Tap works on mobile.

\- Transitions must be smooth.

\- Images should be preloaded when appropriate.



\## 5.3 Fogged Glass Reveal



Components:

\- `FoggedGlassReveal.tsx`



Hook:

\- `useFoggedGlass.ts`



Responsibilities:



`FoggedGlassReveal`:

\- Render the dining room image.

\- Render the fogged-glass appearance.

\- Display the clear region.

\- Coordinate pointer and touch interactions.



`useFoggedGlass`:

\- Track pointer coordinates.

\- Track interaction state.

\- Support touch movement.

\- Manage the reveal interaction.



Requirements:

\- Smooth radial reveal.

\- Realistic fogged-glass effect.

\- No excessive rendering cost.

\- Touch support.

\- Proper cleanup of event listeners and animation frames.



Use Canvas or an optimized mask implementation.



The reveal must follow the pointer, not simply clear the entire image when hovered.



\---



\# 6. Feature Responsibilities



\## 6.1 Homepage Feature



Directory: `features/home`



Responsible for:

\- Homepage composition.

\- Interactive hero.

\- Rotating dining table.

\- Tonight section.

\- Food image reveal.

\- Kitchen section.

\- Seasonal section.

\- Fogged-glass reveal.

\- Private dining preview.

\- Gift card preview.

\- Booking CTA.



\## 6.2 Menu Feature



Directory: `features/menu`



Responsible for:

\- Menu hero.

\- Menu navigation.

\- Eight-course presentation.

\- Drag interaction.

\- Pairings.

\- Allergen information.

\- By-the-glass information.



\## 6.3 Private Dining Feature



Directory: `features/private-dining`



Responsible for:

\- Private dining hero.

\- Room presentation.

\- Room configuration information.

\- Dining menus.

\- Enquiry form.

\- Validation.



\## 6.4 Gift Cards Feature



Directory: `features/gift-cards`



Responsible for:

\- Gift card design selection.

\- Amount selection.

\- Custom amount.

\- Delivery options.

\- Recipient information.

\- Sender information.

\- Message.

\- Live preview.

\- Order summary.

\- Price calculation.

\- Purchase action.

\- FAQ.



\## 6.5 The Room Feature



Directory: `features/the-room`



Responsible for:

\- Restaurant story.

\- Chef introduction.

\- Timeline.

\- Supplier showcase.

\- Image gallery.

\- Booking CTA.



\## 6.6 Reservations Feature



Directory: `features/reservations`



Responsible for:

\- Guest selector.

\- Calendar.

\- Availability.

\- Date selection.

\- Time selection.

\- Booking summary.

\- Reservation provider links.

\- Location information.



\---



\# 7. Data Models and Types



All important data models must be defined using TypeScript.



\## 7.1 Menu Types



File: `features/menu/types/menu.types.ts`



```ts

export interface MenuCourse {

&#x20; id: string;

&#x20; number: number;

&#x20; name: string;

&#x20; description: string;

&#x20; image: string;

&#x20; pairing?: string;

}



export interface MenuPairing {

&#x20; id: string;

&#x20; name: string;

&#x20; description?: string;

&#x20; price: number;

}

```



\## 7.2 Gift Card Types



File: `features/gift-cards/types/gift-card.types.ts`



```ts

export type GiftCardDesign = "walnut" | "linen" | "night";



export type GiftCardDelivery = "email" | "physical";



export interface GiftCardConfiguration {

&#x20; design: GiftCardDesign;

&#x20; amount: number;

&#x20; delivery: GiftCardDelivery;

&#x20; recipientName: string;

&#x20; recipientEmail: string;

&#x20; senderName: string;

&#x20; message: string;

}



export interface GiftCardPricing {

&#x20; amount: number;

&#x20; deliveryCost: number;

&#x20; total: number;

}

```



\## 7.3 Reservation Types



File: `features/reservations/types/reservation.types.ts`



```ts

export type AvailabilityStatus =

&#x20; | "available"

&#x20; | "waitlist"

&#x20; | "closed";



export interface ReservationDate {

&#x20; date: string;

&#x20; status: AvailabilityStatus;

}



export interface ReservationSelection {

&#x20; guests: number;

&#x20; date: string | null;

&#x20; time: string | null;

}



export interface ReservationTime {

&#x20; id: string;

&#x20; time: string;

&#x20; available: boolean;

}

```



\## 7.4 Private Dining Types



File: `features/private-dining/types/private-dining.types.ts`



```ts

export interface PrivateDiningEnquiry {

&#x20; name: string;

&#x20; email: string;

&#x20; date: string;

&#x20; guests: number;

&#x20; occasion: string;

&#x20; message: string;

}



export interface RoomConfiguration {

&#x20; id: string;

&#x20; name: string;

&#x20; capacity: string;

&#x20; description?: string;

}

```



\## 7.5 Homepage Types



File: `features/home/types/home.types.ts`



```ts

export interface HomeCourse {

&#x20; id: string;

&#x20; number: number;

&#x20; name: string;

&#x20; description: string;

&#x20; image: string;

&#x20; pairing?: string;

}

```



\## 7.6 The Room Types



File: `features/the-room/types/the-room.types.ts`



```ts

export interface TimelineEntry {

&#x20; year: number;

&#x20; title: string;

&#x20; description: string;

&#x20; image?: string;

}



export interface Supplier {

&#x20; id: string;

&#x20; name: string;

&#x20; category: string;

&#x20; location: string;

&#x20; image: string;

}

```



All types should be extended only when the actual reference content or application requirements justify it.



\---



\# 8. State Management Strategy



Use local React state for interactions that belong to a single feature or component.



Do not introduce global state management unnecessarily.



| Feature | State location |

|---|---|

| Dining table rotation | Custom hook |

| Tonight active course | Tonight feature |

| Fogged glass pointer | Custom hook |

| Menu drag | Menu feature |

| Private dining form | React Hook Form |

| Gift card configuration | Gift card custom hook |

| Reservation selection | Reservation custom hook |



\## 8.1 Gift Card State



The gift card configuration should be managed through one clear state model.



Changing a configuration option must update the preview and order summary.



Avoid keeping duplicate values in separate components.



\## 8.2 Reservation State



The reservation selection must contain:



\- Guest count.

\- Selected date.

\- Selected time.



The booking summary must derive its values from this state.



\## 8.3 Interaction State



Keep animation-related state close to the components that own those animations.



Avoid unnecessary rerenders during pointer movement.



Use refs or animation-frame scheduling for high-frequency pointer interactions where appropriate.



\---



\# 9. Animation Architecture



Use Framer Motion and GSAP according to their strengths.



\## 9.1 Framer Motion



Use for:

\- Image transitions.

\- Hover animations.

\- Component transitions.

\- Menu image changes.

\- Interactive UI feedback.

\- Small reveal animations.



\## 9.2 GSAP



Use for:

\- Complex scroll-driven animations.

\- Multi-element timelines.

\- Section-based animation sequences.

\- Scroll-linked visual effects where appropriate.



Use ScrollTrigger only when required.



\## 9.3 Three.js / React Three Fiber



Use for:

\- Rotating dining table.

\- 3D object rendering.

\- Material and lighting configuration.



\## 9.4 Animation Rules



1\. Avoid animating unnecessary elements.

2\. Prefer transform and opacity animations.

3\. Avoid expensive layout recalculations.

4\. Clean up animation timelines and event listeners.

5\. Support reduced-motion preferences.

6\. Ensure animations do not block navigation.

7\. Optimize mobile performance.

8\. Do not use multiple animation libraries for the same simple interaction without a reason.



\---



\# 10. Styling and Design System



Use Tailwind CSS for styling.



Use CSS variables for global design tokens.



The exact colors, fonts, typography and spacing must be extracted from the reference website during Phase 0.



Do not guess the final design tokens.



Suggested organization:



`globals.css`



\- CSS variables.

\- Global reset.

\- Typography.

\- Backgrounds.

\- Shared layout styles.

\- Global animation utilities.



Tailwind should handle component-level layout and responsive styles.



\## 10.1 Typography



Typography must closely match the reference.



Inspect:

\- Heading font.

\- Body font.

\- Font weight.

\- Letter spacing.

\- Line height.

\- Uppercase and lowercase treatments.

\- Responsive font sizing.



\## 10.2 Colors



Extract the original palette.



Define reusable tokens for:

\- Primary background.

\- Secondary background.

\- Main text.

\- Secondary text.

\- Accent.

\- Borders.

\- Interactive states.



\## 10.3 Responsive Breakpoints



Use consistent breakpoints.



Do not create arbitrary breakpoints for individual components unless necessary.



\---



\# 11. Forms and Validation



Use React Hook Form and Zod.



Validation schemas belong in:



`src/lib/validations/`



Schemas:



\- `private-dining.schema.ts`

\- `gift-card.schema.ts`

\- `reservation.schema.ts`



Requirements:

\- Clear validation messages.

\- Required-field validation.

\- Email validation.

\- Correct input types.

\- Accessible labels.

\- Loading states where applicable.

\- Success and error feedback.



Do not claim a purchase or reservation was completed unless a real backend or external provider confirms it.



\---



\# 12. Services and External Integrations



Services belong in:



`src/services/`



\### reservation.service.ts



Responsible for:

\- Reservation provider integration.

\- Availability retrieval, if an API is available.

\- Reservation submission, if supported.



\### gift-card.service.ts



Responsible for:

\- Gift card purchase integration.

\- Payment provider communication, if implemented.



\### private-dining.service.ts



Responsible for:

\- Private dining enquiry submission.



If no backend or provider API is available:

\- Implement the frontend interaction.

\- Use clearly identified mock data only during development.

\- Do not fabricate successful transactions.

\- Keep integration points ready for future implementation.



\---



\# 13. Asset Management



All images and models must be organized under `public/`.



\## 13.1 Image Organization



Keep images grouped by feature.



Do not put every image into a single directory.



Use descriptive file names.



Examples:



\- `hero-dining-table.webp`

\- `course-01-scallop.webp`

\- `dining-room-night.webp`

\- `private-cellar-room.webp`

\- `chef-portrait.webp`



\## 13.2 3D Models



The dining table model must be stored under:



`public/models/dining-table/`



Use optimized GLB/GLTF assets.



\## 13.3 Asset Rules



\- Use Next.js Image where appropriate.

\- Set image dimensions or aspect ratios.

\- Avoid layout shifts.

\- Lazy-load below-the-fold imagery.

\- Prioritize important hero assets.

\- Optimize large images.

\- Avoid unnecessary duplicate assets.

\- Use local assets where possible.



Create `assets.md` to document:



\- Asset name.

\- Feature.

\- File path.

\- Source.

\- Dimensions.

\- Usage.

\- Optimization status.



\---



\# 14. Performance and Accessibility



\## 14.1 Performance



Priorities:

\- Fast initial rendering.

\- Optimized images.

\- Efficient 3D rendering.

\- Reduced unnecessary JavaScript.

\- Minimal client-side state.

\- Efficient animation updates.

\- Lazy loading.

\- Proper component boundaries.



\## 14.2 Accessibility



All interactive elements must:

\- Be keyboard accessible where applicable.

\- Have appropriate accessible labels.

\- Support visible focus states.

\- Use semantic HTML.

\- Maintain sufficient color contrast.

\- Respect reduced-motion preferences.



For drag interactions, provide accessible alternatives where practical.



For hover-based interactions, provide equivalent focus and touch behavior.



\---



\# 15. Testing Strategy



Testing is required after each development phase.



Use browser-based testing whenever available.



Check:

\- Desktop layout.

\- Tablet layout.

\- Mobile layout.

\- Navigation.

\- Hover interactions.

\- Drag interactions.

\- Touch interactions.

\- Forms.

\- Validation.

\- Image loading.

\- Animation behavior.

\- Console errors.

\- TypeScript errors.

\- Build errors.



\## Signature Interaction Testing



\### Rotating Dining Table

\- Horizontal drag.

\- Reverse drag.

\- Repeated dragging.

\- Pointer release.

\- Touch interaction.

\- Performance.



\### Tonight Menu

\- Hover every course.

\- Change between courses quickly.

\- Verify image mapping.

\- Verify active states.

\- Mobile tap interaction.



\### Fogged Glass

\- Pointer movement.

\- Fast movement.

\- Slow movement.

\- Different image regions.

\- Smooth reveal boundaries.

\- Touch movement.

\- Performance.



\### Gift Cards

\- Every design option.

\- Every preset amount.

\- Custom amount.

\- Delivery selection.

\- Recipient details.

\- Sender details.

\- Message.

\- Dynamic pricing.

\- Preview synchronization.



\### Reservations

\- Guest selection.

\- Month navigation.

\- Date selection.

\- Availability states.

\- Time selection.

\- Booking summary.

\- External reservation links.



\---



\# 16. Development Phases



The project must follow this exact development workflow.



A phase is not complete simply because its code has been written.



It is complete only after testing and fixing identified problems.



\## Phase 0 — Reference Analysis and Architecture



Tasks:

\- Inspect all six pages.

\- Analyze page layouts.

\- Inspect interactions.

\- Identify assets.

\- Define architecture.

\- Create `structure.md`.

\- Create `assets.md`.

\- Prepare implementation roadmap.



Deliverables:

\- Architecture documentation.

\- Reference analysis.

\- Component inventory.

\- Asset inventory.

\- Implementation roadmap.



Stop and request my confirmation.



\## Phase 1 — Project Foundation



Tasks:

\- Initialize Next.js.

\- Configure TypeScript.

\- Configure Tailwind.

\- Install shadcn/ui.

\- Configure fonts.

\- Implement global styles.

\- Implement Header.

\- Implement Footer.

\- Implement navigation.

\- Implement shared components.



Test:

\- Routing.

\- Navigation.

\- Typography.

\- Responsive behavior.

\- Build.



Stop and request my confirmation.



\## Phase 2 — Homepage



Tasks:

\- Homepage structure.

\- Hero section.

\- Rotating dining table.

\- Tonight section.

\- Food image reveal.

\- Kitchen section.

\- Truffle section.

\- Fogged-glass reveal.

\- Private dining preview.

\- Gift card preview.

\- Booking CTA.



Test all signature interactions and responsive behavior.



Stop and request my confirmation.



\## Phase 3 — Menu



Tasks:

\- Menu layout.

\- Eight-course presentation.

\- Drag interaction.

\- Pairings.

\- Allergen section.

\- By-the-glass section.



Test and fix.



Stop and request my confirmation.



\## Phase 4 — Private Dining



Tasks:

\- Hero.

\- Room presentation.

\- Configurations.

\- Dining menus.

\- Enquiry form.

\- Validation.



Test and fix.



Stop and request my confirmation.



\## Phase 5 — Gift Cards



Tasks:

\- Gift card customizer.

\- Design selection.

\- Amount selection.

\- Delivery selection.

\- Recipient form.

\- Live preview.

\- Order summary.

\- Dynamic pricing.

\- Purchase CTA.

\- FAQ.



Test all combinations and fix.



Stop and request my confirmation.



\## Phase 6 — The Room



Tasks:

\- Story.

\- Chef.

\- Timeline.

\- Suppliers.

\- Gallery.

\- Scroll animations.



Test and fix.



Stop and request my confirmation.



\## Phase 7 — Reservations



Tasks:

\- Guest selector.

\- Calendar.

\- Availability.

\- Time selection.

\- Booking summary.

\- Reservation provider links.

\- Location.



Test all flows and fix.



Stop and request my confirmation.



\## Phase 8 — Final QA



Tasks:

\- Full website visual review.

\- Interaction review.

\- Responsive review.

\- Accessibility review.

\- Performance review.

\- Build verification.

\- Final bug fixes.



Provide a final report.



\---



\# 17. Git Commit Strategy



Use Git commits at logical development milestones.



Examples:



```text

chore: initialize project architecture



feat: implement global layout and navigation



feat: implement rotating dining table



feat: implement tonight menu reveal



feat: implement fogged glass interaction



feat: implement menu page



feat: implement private dining page



feat: implement gift card customizer



feat: implement the room page



feat: implement reservations page



fix: improve responsive interactions



fix: optimize animations and rendering

```



Only commit tested, stable milestones.



Do not create unnecessary commits for minor changes.



\---



\# 18. Strict Development Rules



1\. Never skip reference inspection.

2\. Never skip architecture documentation.

3\. Never start the next phase without my approval.

4\. Never omit any of the six pages.

5\. Never simplify signature interactions.

6\. Never use generic template styling.

7\. Never use random images.

8\. Never introduce unnecessary dependencies.

9\. Never put all page logic in one component.

10\. Never use `any` without a compelling technical reason.

11\. Never create unnecessary global state.

12\. Never leave broken images or unfinished sections.

13\. Never claim an interaction was tested if it was not.

14\. Always test after implementation.

15\. Always fix identified issues before requesting approval.

16\. Keep components modular and reusable.

17\. Maintain responsive behavior throughout development.

18\. Preserve the reference website's visual identity.



\---



\# 19. Final Definition of Done



The project is considered complete only when:



\- All six pages are implemented.

\- All main layouts match the reference.

\- Typography and spacing are consistent.

\- The hero dining table rotates through drag interaction.

\- The Tonight section reveals the correct food image on hover.

\- The fogged-glass effect follows pointer movement.

\- The menu drag interaction works.

\- The gift card preview updates dynamically.

\- Gift card pricing is calculated correctly.

\- Reservation selection works.

\- Private dining form validation works.

\- Navigation works across all pages.

\- Mobile interactions work.

\- Responsive layouts are complete.

\- Animations are smooth.

\- Images and 3D assets are optimized.

\- No major console errors remain.

\- No TypeScript errors remain.

\- Production build succeeds.

\- All phases have been tested and approved.



\*\*Primary objective: Recreate Palazzo as accurately as possible, prioritizing visual fidelity and the original interactive experiences over unnecessary architectural complexity.\*\*

