# Dashboard Page Overrides

> **PROJECT:** HMPS MHU Admin
> **Generated:** 2026-12-03 16:04:02
> **Page Type:** Dashboard / Data View

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## Page-Specific Rules

### Layout Overrides

- **Max Width:** 1400px or full-width
- **Grid:** 12-column grid for data flexibility
- Keep the dashboard's light blue background and white content surfaces from the Master palette.
- Keep the existing desktop sidebar and use a full-height drawer on small screens.

### Spacing Overrides

- **Content Density:** High — optimize for information display

### Typography Overrides

- No overrides — use Master typography

### Color Overrides

- No overrides — use Master colors

### Component Overrides

- Use shared page headers and status badges across all content modules.
- Present table rows as labelled cards on small screens; allow contained horizontal table scrolling on larger screens when needed.
- Keep CRUD forms in a readable, centred column with visible labels and 48px controls.
- Use the same blue focus treatment and green primary action across dashboard modules.
- Avoid: Wide tables breaking the page layout
- Avoid: Arbitrary large z-index values
- Avoid: Overflow or broken layout

---

## Page-Specific Components

- Content summary and quick-action cards
- Pie and monthly bar charts
- Responsive content table and status badge
- Shared content form shell

---

## Recommendations

- Keep chart interaction limited to tooltips; do not make chart zoom a required workflow.
- Maintain clear empty states and visible edit/delete controls.
- Use contained table scrolling only where the card layout is not suitable.
