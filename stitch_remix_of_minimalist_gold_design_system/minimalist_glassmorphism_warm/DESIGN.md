---
name: Minimalist Glassmorphism Warm
colors:
  surface: '#fff8f3'
  surface-dim: '#e2d9cf'
  surface-bright: '#fff8f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fcf2e8'
  surface-container: '#f6ece2'
  surface-container-high: '#f0e7dc'
  surface-container-highest: '#eae1d7'
  on-surface: '#1f1b15'
  on-surface-variant: '#4f4637'
  inverse-surface: '#343029'
  inverse-on-surface: '#f9efe5'
  outline: '#817665'
  outline-variant: '#d2c5b1'
  surface-tint: '#7b5800'
  primary: '#7b5800'
  on-primary: '#ffffff'
  primary-container: '#c89a3d'
  on-primary-container: '#4b3400'
  inverse-primary: '#f1bf5e'
  secondary: '#645e51'
  on-secondary: '#ffffff'
  secondary-container: '#e9dece'
  on-secondary-container: '#696255'
  tertiary: '#355f99'
  on-tertiary: '#ffffff'
  tertiary-container: '#7ba3e1'
  on-tertiary-container: '#00386e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdea6'
  primary-fixed-dim: '#f1bf5e'
  on-primary-fixed: '#271900'
  on-primary-fixed-variant: '#5d4200'
  secondary-fixed: '#ece1d1'
  secondary-fixed-dim: '#cfc5b6'
  on-secondary-fixed: '#201b11'
  on-secondary-fixed-variant: '#4c463a'
  tertiary-fixed: '#d5e3ff'
  tertiary-fixed-dim: '#a7c8ff'
  on-tertiary-fixed: '#001c3b'
  on-tertiary-fixed-variant: '#17477f'
  background: '#fff8f3'
  on-background: '#1f1b15'
  surface-variant: '#eae1d7'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '300'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-desktop: 64px
  container-padding-mobile: 24px
  gutter: 24px
  section-gap: 80px
  element-gap: 16px
---

## Brand & Style
This design system embodies a serene, high-end aesthetic that blends the clarity of Minimalism with the depth of Glassmorphism. It is designed for premium SaaS, wellness platforms, or boutique lifestyle brands that prioritize focus, calm, and tactile elegance.

The UI relies on significant whitespace and generous padding to allow content to breathe. By combining a warm, organic color palette with sophisticated translucent layers, the interface feels both human and technologically refined. The emotional response should be one of quiet confidence and effortless utility.

## Colors
The palette is rooted in an organic "Cream and Gold" harmony. The background uses a warm neutral to avoid the harshness of pure white, while glass components use high-transparency white to create a "frosted lens" effect over the background.

- **Primary Accent:** Used sparingly for calls-to-action and critical interactive states.
- **Surface Strategy:** Layers are built using varying levels of backdrop blur rather than heavy shadows.
- **Text:** High-contrast dark brown for readability, with a desaturated mid-tone for metadata and secondary information.

## Typography
The system utilizes **Inter** exclusively to maintain a clean, systematic feel. To preserve the minimalist ethos, bold weights are strictly avoided.

- **Headings:** Set in Medium weight with tight letter spacing to create a structured anchor for the layout.
- **Body:** Set in Light weight. The increased line-height ensures that even long-form content feels airy and approachable.
- **Labels:** Use Medium weight at smaller sizes to ensure legibility against translucent backgrounds.

## Layout & Spacing
The layout follows a **Fluid Grid** model with extreme internal margins. 

- **Desktop:** 12-column grid with 64px outer margins and 24px gutters.
- **Mobile:** 4-column grid with 24px outer margins.
- **Philosophy:** Spacing is used as a structural element. Elements should never feel crowded; when in doubt, increase padding by 1.5x the standard unit. All component spacing should be multiples of the 8px base unit.

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional Z-index shadows. 

- **Backdrop Blur:** All floating surfaces (cards, modals, navigation bars) must use a `12px` backdrop-blur filter.
- **Borders:** A 1px solid border (`rgba(255, 255, 255, 0.6)`) acts as a "highlight" edge, simulating the way light catches the corner of a glass pane.
- **Shadows:** Use only one global ambient shadow for the highest-level modals: `0 20px 40px rgba(63, 58, 51, 0.05)`. It should be barely perceptible.

## Shapes
The shape language is sophisticated and modern, using a tiered rounding system:

- **Large Surfaces:** Cards, modals, and main containers use a `16px` (rounded-lg) radius to feel soft and inviting.
- **Interactive Elements:** Buttons, input fields, and tags use an `8px` radius for a more precise, functional appearance.
- **Icons:** Always use Lucide React icons with a `1.5` stroke width to match the weight of the Light typography.

## Components

- **Buttons:** 
  - *Primary:* Solid `#C89A3D` with white text. No shadow.
  - *Secondary:* Transparent background with a 1px `#C89A3D` border and `#C89A3D` text.
- **Input Fields:** Background is a subtle `rgba(255,255,255,0.5)`, 1px border `#E3D7C8`. On focus, the border changes to `#C89A3D`.
- **Cards:** Glass-morphic background (85% white, 12px blur) with 1px white border and 32px internal padding.
- **Chips/Tags:** Rounded `8px`, light cream fill `#F4EDE4`, and `#8B8375` text.
- **Lists:** Separated by 1px `#E3D7C8` dividers with generous vertical padding (20px+) between items.
- **Navigation:** Top bar should be a full-width glass element with a bottom border `#E3D7C8`.