## 2025-05-14 - Accessible Collapsed Sidebars
**Learning:** When using collapsed sidebars with icon-only navigation, users lose the textual context. Standard accessibility requires `aria-label` for screen readers and tooltips for visual users to maintain usability without increasing cognitive load.
**Action:** Always wrap icon-only buttons in a Tooltip and ensure they have descriptive `aria-label` attributes.
