## 2025-05-15 - Enhancing Tooltip Accessibility
**Learning:** Icon-only buttons in the UniGenius AI app were missing descriptive aria-labels and tooltips, making them inaccessible to screen readers and potentially confusing for new users.
**Action:** Always wrap icon-only buttons in a `Tooltip` component and provide a clear `aria-label` that matches the tooltip text. Ensure `TooltipProvider` is at the root of the application.
