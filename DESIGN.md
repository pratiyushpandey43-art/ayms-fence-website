# AYMS Fence Design Direction

## Brand atmosphere

AYMS should feel like a capable Houston fence crew documented by a disciplined local design studio: grounded, direct, tactile, calm, and specific. The visual subject is the work itself—wood grain, iron, mesh, hardware, soil, gates, property lines, and the people doing the installation. Interface decoration stays quiet.

The design references generated for this rebuild establish three recurring ideas:

- a clean, asymmetric, image-led opening with the full hero visible on a small laptop;
- open editorial project documentation with ruled specifications and field-note details;
- a mobile menu that exposes the same multi-page architecture and keeps call, estimate, and assistant actions reachable.

## Color tokens

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#F4F0E8` | Primary page background |
| `paper-deep` | `#E9E2D7` | Quiet contrast sections |
| `ink` | `#17201C` | Headlines, navigation, dark bands |
| `ink-soft` | `#36413B` | Body copy |
| `cedar` | `#A9552D` | Primary CTA and small emphasis |
| `cedar-dark` | `#813B20` | CTA hover/active |
| `sage` | `#657163` | Secondary accents and status |
| `rule` | `#C9C0B3` | Dividers and input borders |
| `white` | `#FFFEFB` | High-contrast surfaces/text |

No purple, neon, glow, glassmorphism, or decorative gradients.

## Typography

- Display: an editorial serif with warm, practical character (Fraunces with Georgia fallback).
- UI/body: a highly legible neutral sans (Inter/system stack).
- Hero headlines: short, two to three lines, tight leading, never paragraph-like.
- Labels: uppercase sans used sparingly for real metadata such as project number, location, material, and category.
- Long-form copy: 65–75 character measure with comfortable line height.

## Layout and spacing

- Maximum content width: about 80rem; main text columns remain narrower.
- Default section rhythm: 5–8rem desktop and 3.5–5rem mobile.
- Use a twelve-column desktop grid, but allow purposeful offsets and unequal spans.
- Photography alternates between full-bleed, wide landscape, portrait documentation, and close material detail.
- Similar media modules use stable aspect ratios; the page as a whole should not look templated.
- Corners are square or very lightly rounded. Boxes exist only when they clarify grouping.

## Core components and states

- Header: dark utility strip; quiet paper navigation; accessible desktop disclosure menus; full-architecture mobile drawer.
- CTAs: solid cedar primary, ink outline secondary, underlined editorial tertiary. Every CTA has an intentional URL or protocol.
- Breadcrumbs: visible on every deep page and mirrored with `BreadcrumbList` schema.
- Project record: image, public label/location where verified, material, problem/need, approach, result, related pages, and estimate CTA. Never invent measurements or customer details.
- Specification rows: open ruled rows, not nested cards.
- Forms: visible labels, useful autocomplete/input modes, inline errors, first-error focus, honest submission state, and phone/email fallback.
- Service-area checker: returns a conservative published-area result and explicitly asks AYMS to confirm an exact address.
- Assistant: a practical fence-planning helper kept behind the experience; never claims a lead was delivered unless a backend confirms it.

Interactive states must include hover, focus-visible, active, disabled, loading, validation error, and success/hand-off where relevant. Motion is limited to opacity and transform, and disabled for reduced-motion users.

## Page rhythm

Use at least four layout families across the system:

1. asymmetric image-led hero;
2. editorial text/image story;
3. ruled comparison/specification table;
4. gallery or project ledger;
5. numbered process band;
6. focused long-form article;
7. map/service-area index;
8. form/contact split.

Page families share tokens and navigation, not identical section stacks. Material, service, city, project, comparison, and resource pages must have their own H1, metadata, content, related links, imagery, schema, breadcrumbs, and CTA.

## Photography rules

Priority order:

1. verified AYMS crew and completed-project photos;
2. public AYMS gallery assets used only with the claims the source itself supports;
3. neutral material/application photography, never presented as a named AYMS project;
4. generated documentary placeholders only when clearly temporary.

Do not present stock or synthetic imagery as a real case study. Preserve real grass, soil, weather, construction marks, texture, and natural shadows. Avoid impossible fence geometry, plastic wood, perfect landscaping, over-saturated skies, and orange/teal grading.

## Copy rules

- Write like a Houston fence contractor: concrete nouns, installation consequences, and useful distinctions.
- Show quality through process, material choices, alignment, drainage, hardware, cleanup, and published work—not superlatives.
- Do not publish unverifiable review counts, hours, prices, warranties, project measurements, personnel claims, or neighborhood-specific experience.
- No generic phrases such as “transform your space,” “experience excellence,” or “trusted partner.”

## Responsive behavior

- Small-laptop first view must show the message, primary CTA, and documentary focal image without crowding.
- Mobile uses a readable full-height drawer with expandable Fence Types, Services, and Service Areas.
- Mobile sticky bar: Call, Free Estimate, Ask AYMS. It must not cover focused controls or assistant input.
- Tables scroll with a visible cue or collapse into labeled rows; content never clips horizontally.
- Touch targets are at least 44px. Navigation and disclosure controls remain keyboard-operable.

## Verified and unresolved business facts

Confirmed from AYMS's public site as of August 2026: primary phone `281-623-6945`, secondary phone `786-772-9437`, `sales@aymsfence.com`, address `10333 Harwin Dr. Ste No. 235 C, Houston, TX 77036`, Greater Houston/Katy positioning, 15+ years experience, licensed and insured claim, residential and commercial fencing, wood, aluminum, metal, wrought iron, chain link, barbed wire, gates, installation, repair/replacement language, and the published fourteen-city service-area list.

Do not publish as fact until AYMS supplies a source or integration: individual review text/count, business hours, exact price ranges, financing terms, warranty duration, payroll/subcontractor claims, response times, project specifications, named project locations beyond the public gallery, automated booking, live AI phone routing, or CRM delivery.

## Do / do not

Do use thin rules, asymmetry, generous space, documentary captions, real locations, material texture, descriptive links, direct phone/email actions, and honest limitations.

Do not use card spam, cards inside cards, huge rounded containers, decorative pills, generic icon grids, fake ratings, copied city pages, fake project stories, dead buttons, `href="#"`, or a one-page scroll architecture.
