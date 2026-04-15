# Design System Specification: The Institutional Curator

## 1. Overview & Creative North Star
This design system is built to transform a standard administrative portal into a high-end editorial experience. Moving away from the generic "dashboard" aesthetic, we adopt a philosophy titled **"The Institutional Curator."** 

This North Star emphasizes authority, clarity, and timelessness. We achieve this through intentional white space, extreme typographic contrast, and a departure from traditional structural lines. Instead of boxing content into rigid grids, we use **asymmetric tonal layering** to guide the eye. The result is a system that feels like a prestigious academic publication rather than a database—elevating the act of digital certification to a moment of significant achievement.

---

## 2. Colors & Surface Philosophy
The palette is rooted in the heritage of the university—anchored by `primary` (#4c5d89) and supported by a sophisticated range of neutral grays.

### The "No-Line" Rule
To maintain a premium editorial feel, **1px solid borders are strictly prohibited** for sectioning or container definition. Boundaries must be defined solely through:
1.  **Background Shifts:** Placing a `surface-container-lowest` card on a `surface-container-low` background.
2.  **Negative Space:** Using the spacing scale to create distinct visual groupings.

### Surface Hierarchy & Nesting
We treat the UI as a series of physical layers. Use the surface-container tiers to create "nested" depth:
*   **Base:** `surface` (#f8f9fa) for the main application canvas.
*   **Structural Sections:** `surface-container-low` (#f1f4f6) for sidebar or secondary navigation areas.
*   **Content Containers:** `surface-container-lowest` (#ffffff) for primary cards and certificate previews.
*   **Interaction Layers:** `surface-container-high` (#e3e9ec) for active or elevated states.

### Signature Textures
Main Action Areas (CTAs) should utilize a subtle "Atmospheric Gradient." Instead of a flat `primary`, use a linear transition from `primary` (#4c5d89) to `primary_dim` (#40517c) at a 135-degree angle. This provides a "weighted" feel that mimics fine stationery.

---

## 3. Typography
We utilize **Inter** as our sole typeface, relying on a rigorous scale to convey hierarchy.

*   **Editorial Contrast:** Pair `display-md` (2.75rem) for page titles with `label-md` (0.75rem) for metadata. This "high-low" contrast creates an authoritative, curated look.
*   **Headlines:** Use `headline-sm` (#2b3437) for section headers. Ensure a minimum of 48px top-margin to provide the necessary "breathing room" required for a premium feel.
*   **Data Density:** For certificate tables and technical logs, use `body-sm` (#586064). The reduced size maintains a professional, systematic appearance without cluttering the interface.

---

## 4. Elevation & Depth
In this system, depth is communicated through **Tonal Layering** rather than traditional shadows.

*   **The Layering Principle:** Place a `surface-container-lowest` object on top of a `surface-container-low` background to create a soft, natural lift.
*   **Ambient Shadows:** If a floating element (like a modal or dropdown) is required, use a "Cloud Shadow": `0px 20px 40px rgba(43, 52, 55, 0.06)`. The shadow color must be derived from `on-surface` (#2b3437), never pure black.
*   **The "Ghost Border" Fallback:** If a boundary is strictly required for accessibility, use the `outline_variant` token at **15% opacity**. This creates a suggestion of a line rather than a hard barrier.
*   **Atmospheric Transparency:** For floating navigation bars, use `surface` at 85% opacity with a `12px backdrop-blur`. This integrates the UI into the content beneath it.

---

## 5. Components

### Buttons
*   **Primary:** Solid `primary` fill, `on_primary` text. Radius: `md` (0.375rem). Use the Atmospheric Gradient on hover.
*   **Secondary:** `surface-container-high` background with `on_surface` text. No border.
*   **Tertiary:** Text only, using `primary` color with a 2px underline offset by 4px of white space.

### Form Inputs
*   **Style:** Minimalist. `surface-container-lowest` background with a `ghost border` (#abb3b7 at 20% opacity).
*   **Focus State:** The border transitions to `primary` at 100% opacity, with a 2px `primary_container` outer glow.
*   **Labels:** Always use `label-md` in `on_surface_variant`. Position labels 8px above the input field.

### Data Tables (The "Curated List")
*   **Prohibition:** Never use vertical or horizontal grid lines.
*   **Separation:** Use a 1px height shift (color change) or simply 16px of vertical padding between rows. 
*   **Header:** Use `label-sm` in all-caps with 0.05em letter spacing to denote column headers.

### The Certificate Card
*   A specialized component utilizing `surface-container-lowest`. 
*   **Detail:** A 4px vertical accent bar on the far-left using `primary_fixed_dim` (#c5d4ff) to signify "Valid" status.

---

## 6. Do's and Don'ts

### Do
*   **Do** embrace asymmetry. Align a title to the left and metadata to the extreme right to create tension and visual interest.
*   **Do** use the Spacing Scale religiously. If two elements are related, use `8px`. If they are new sections, use `64px`.
*   **Do** ensure all icons are "Minimalist Wireframe" style—never filled—to match the Inter typeface weight.

### Don't
*   **Don't** use 100% black text. Always use `on_surface` (#2b3437) for better optical comfort.
*   **Don't** use standard "Drop Shadows." They feel dated. Use tonal shifts.
*   **Don't** use "Alert Red" for warnings unless absolutely critical. Use `error` (#9f403d) and `error_container` (#fe8983) for a more sophisticated, muted warning system.