## 2025-05-14 - Collapsed Sidebar Navigation Accessibility
**Learning:** Collapsed sidebars that only show icons are a common UX pattern but create accessibility and usability barriers if they lack text equivalents or tooltips. Screen readers need 'aria-label' on these icon-only links, and sighted users need tooltips to identify the destination without guessing the icon's meaning.
**Action:** Always wrap icon-only sidebar items in a Tooltip and provide a descriptive 'aria-label' when the label text is hidden. Ensure the TooltipProvider is present at the root of the application.
