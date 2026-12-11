# AdhemSwag Page Shell Standard

Use this as the baseline for every new public page in `AdhemSwag/adhemswagstore`.
Reference pages: `dashboard/index.html` and `pickem/index.html`.
Do not copy a page-specific hero, cards, content styles, or feature scripts as part of the shell.

## Required structure and order

1. Shared left sidebar:
   - One `.sidebar-brand` containing one `.logo-link` and one `.sidebar-logo-img`.
   - Existing category groups and links; preserve the site's established order and active state.
   - Reuse the existing sidebar markup and category script rather than inventing a new navigation.
2. Mobile navigation scrim, paired with the existing sidebar open/close behavior.
3. Shared top header (`.adhem-topbar` / existing page header) with account/Twitch controls where that page requires them.
4. Page-specific `main` content only.
5. Shared footer and social links.
6. Existing mobile bottom navigation on pages that use it.
7. Existing shared scripts/styles, including mobile sidebar, sidebar categories, language switcher, and account/auth scripts as applicable.

## Logo sizing (canonical)

- Desktop expanded sidebar: `.sidebar-logo-img { width:100%; max-width:190px; height:auto; object-fit:contain; }`
- Mobile expanded drawer (max-width:700px): `.sidebar-logo-img { width:auto; max-width:155px; max-height:72px; height:auto; object-fit:contain; }`
- Collapsed tablet sidebar: sidebar width 64px; hide link labels and section labels. Do not enlarge the logo in collapsed mode.
- Mobile header logo: hidden by default; show only inside the mobile breakpoint, max-width 120px and max-height 46px.
- Never render two desktop logos. The sidebar logo is the only desktop brand image; the mobile header logo is mobile-only.
- Avoid later CSS overrides that increase the mobile drawer logo above 155px.

## Layout breakpoints

- Desktop: expanded left sidebar and content offset matching the shared reference page.
- Up to 1024px: 64px collapsed sidebar; content offset 64px; hide sidebar text labels.
- Up to 700px: full-width page, sidebar becomes an off-canvas drawer (max 330px / 88vw), mobile header logo and bottom navigation are enabled, horizontal overflow is prevented.
- Respect safe-area insets on mobile.

## Visual rules

- Preserve the shared dark AdhemSwag theme, cyan/orange accent variables as defined by the reference page, Inter body font, Rajdhani display font, and JetBrains Mono labels.
- Reuse existing header/footer dimensions, borders, sidebar spacing, icon sizing, and navigation behavior.
- Keep page-specific styles scoped to that page; do not globally change shared site shell styles while adding a new feature.
- Keep language/RTL behavior compatible with the existing language switcher and full-page direction rules.

## Before marking a page complete

- Compare its sidebar, logo, header, footer, category navigation, and mobile drawer against Dashboard or Pick'em.
- Check desktop expanded sidebar, tablet collapsed sidebar, and mobile drawer separately.
- Confirm only one desktop logo is visible and the mobile header logo is mobile-only.
- Verify page links, active navigation state, auth/account controls, and footer links.
- Do not claim visual/device QA unless screenshots or a live browser check were actually completed.

## Current Betting alignment

Betting uses the same 190px desktop logo cap as the reference shell and now uses the canonical 155px / 72px mobile drawer cap. Its feature content remains separate from this shell standard.
