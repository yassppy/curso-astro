---
name: Technical Editorial
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#46474a'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#76777b'
  outline-variant: '#c7c6ca'
  surface-tint: '#5f5e5f'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1c'
  on-primary-container: '#858384'
  inverse-primary: '#c8c6c7'
  secondary: '#585f6c'
  on-secondary: '#ffffff'
  secondary-container: '#dce2f3'
  on-secondary-container: '#5e6572'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#001a42'
  on-tertiary-container: '#3980f4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e3'
  primary-fixed-dim: '#c8c6c7'
  on-primary-fixed: '#1b1b1c'
  on-primary-fixed-variant: '#474647'
  secondary-fixed: '#dce2f3'
  secondary-fixed-dim: '#c0c7d6'
  on-secondary-fixed: '#151c27'
  on-secondary-fixed-variant: '#404754'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc6ff'
  on-tertiary-fixed: '#001a42'
  on-tertiary-fixed-variant: '#004395'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system is built for high-density information environments with a focus on technical clarity and editorial elegance. It is designed to feel like a modern, digital-first publication for engineers and AI researchers. 

The aesthetic is rooted in **Minimalism** with a **Corporate / Modern** precision. It prioritizes content hierarchy above all else, using generous whitespace to define structure rather than heavy lines. The emotional response is one of authority, reliability, and technical sophistication. Visual noise is aggressively reduced to ensure that complex code snippets and long-form technical analysis remain the focal point.

## Colors
The palette is monochromatic and functional. It uses a high-contrast base to ensure maximum legibility.

- **Primary:** A deep charcoal/black used for primary headings and body text to provide a "printed ink" feel.
- **Secondary:** A medium gray for metadata, timestamps, and secondary navigation elements.
- **Backgrounds:** Pure white for main article surfaces and a very light gray (`#F9FAFB`) for secondary UI regions, such as code block headers and sidebars.
- **Accents:** A subtle blue is reserved strictly for links and interactive affordances to prevent visual clutter.
- **Code Palette:** Code blocks use a dark theme (near-black background) with vibrant, high-legibility syntax highlighting to differentiate technical logic from natural language.

## Typography
Typography is the primary driver of the visual identity. 

- **Headlines:** Use **Hanken Grotesk** with tight tracking and heavy weights. This creates a strong, "tech-news" impact.
- **Body:** **Inter** is used for its exceptional readability and neutral tone, ensuring long-form content is comfortable to consume.
- **Technical/Metadata:** **JetBrains Mono** is employed for code blocks and specific technical labels, signaling a "builder" environment.

Text-heavy layouts should maintain a line-length between 60-80 characters for optimal reading speed. Use vertical rhythm to separate distinct ideas rather than horizontal dividers.

## Layout & Spacing
The system utilizes a **Fixed Grid** on desktop and a **Fluid Grid** on mobile.

- **Grid:** A 12-column system is used for the main landing page, while article pages transition to a single, centered 720px column to focus the eye.
- **Margins:** Desktop margins are generous (40px) to provide "breathing room," while mobile margins tighten to 16px to maximize content area.
- **Rhythm:** Spacing follows a 4px base unit. Vertical stack spacing is used to group related elements (e.g., 8px between a title and its metadata, 24px between paragraphs, and 48px between major sections).

## Elevation & Depth
Depth is created through **Tonal Layers** rather than shadows. 

- **Level 0:** The primary page background is white.
- **Level 1:** Cards and secondary containers use a subtle `#F3F4F6` background or a fine 1px border (`#E5E7EB`).
- **Overlays:** Modals or tooltips use a very soft, highly-diffused ambient shadow (10% opacity) to suggest elevation without breaking the minimalist aesthetic.
- **Code Blocks:** Elevation is inverted—code blocks "recede" into the page with dark backgrounds, creating a clear visual break from the prose.

## Shapes
The shape language is **Soft (Level 1)**. 

Corners use a 4px (0.25rem) radius for standard elements like buttons and input fields, and an 8px (0.5rem) radius for card containers and featured images. This subtle rounding prevents the UI from feeling "sharp" or "hostile" while maintaining the precision of a professional tool. Fully rounded "pill" shapes are avoided to keep the design aligned with a structured, grid-based layout.

## Components
- **Buttons:** Primary buttons use a solid black background with white text. Secondary buttons are transparent with a light gray border. Interactive states involve a subtle background shift (e.g., black to a very dark gray).
- **Cards:** Content cards for blog posts feature a top-aligned image with an 8px radius. Titles are bolded, followed by metadata in a smaller, lighter gray font.
- **Code Blocks:** A header bar in `#1F2937` contains the language name and a "Copy" button. The main code area uses a deep `#0D1117` background.
- **Chips/Labels:** Used for tags, these are low-contrast (light gray background, dark gray text) with a 4px radius to keep them from distracting from the main headlines.
- **Inputs:** Clean, 1px bordered boxes with no shadows. On focus, the border transitions to a subtle blue.
- **Navigation:** Top-level navigation items use simple text with a slight gray background capsule for the active state, maintaining a flat, integrated appearance.