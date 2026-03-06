## 2025-05-22 - Enhancing Sidebar and Dashboard Accessibility
**Learning:** Collapsed sidebars with icon-only buttons are major accessibility barriers without proper ARIA labels and Tooltips. Users rely on visual hints (Tooltips) and screen readers rely on labels to understand navigation.
**Action:** Always wrap icon-only buttons in Tooltips and provide descriptive `aria-label` attributes. Ensure `TooltipProvider` is at the root of the application.
