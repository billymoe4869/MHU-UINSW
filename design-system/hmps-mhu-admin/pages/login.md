# Login Page Overrides

> **PROJECT:** HMPS MHU Admin
> **Generated:** 2026-12-03 15:52:24
> **Page Type:** Authentication / Admin Login

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

---

## Page-Specific Rules

### Layout Overrides

- **Layout:** Split identity panel and sign-in form on wide screens; stack the panels on phones.
- **Form Width:** Keep the credential form at a readable maximum width.
- **Mobile:** Hide redundant category tiles on small screens; keep the sign-in action immediately after the fields.

### Spacing Overrides

- **Content Density:** Low — prioritize the sign-in task and keep supporting copy short.

### Typography Overrides

- No overrides — use Master typography

### Color Overrides

- No overrides — use Master colors

### Component Overrides

- Avoid: Block paste or require manual OTP transcription with no alternative
- Avoid: Invisible text during font load
- Avoid: Keyboard traps or illogical tab order

---

## Page-Specific Components

- Accessible credentials form with password visibility toggle and keyboard-focusable error summary.

---

## Recommendations

- Effects: Subtle hover (200ms), visible focus, clear type hierarchy, fast loading
- Security / Accessibility: Allow password managers and paste; offer passkeys OAuth or another non-cognitive method
- Performance: Use font-display swap or optional
- Accessibility: Keep tab order aligned with visual order and test every action without a pointer
