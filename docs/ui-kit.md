# UI kit and theming

[← Back to README](../README.md)

Theming and the first components work today; the rest of the component set is **planned**.

## Goal

One set of components, a unique look for every site, and theme changes without touching component code.

## How theming works

```mermaid
flowchart TD
    config["site.config.ts<br/>preset and overrides"] --> engine["theme-engine<br/>CSS variables on the html element"]
    engine --> tailwind["ui-kit styles.css<br/>maps variables to Tailwind tokens"]
    tailwind --> components["Components<br/>use classes such as bg-primary"]
```

The root layout of a site applies the theme on the server, so there is no flash of unstyled content and no client-side provider:

```tsx
<html lang={config.meta.language} style={themeToStyle(resolveTheme(config.theme))}>
```

Each app imports the styles once:

```css
@import 'tailwindcss';
@import '@platform/ui-kit/styles.css';
```

Preset colors are tested against the WCAG AA contrast ratio of 4.5:1.

## Minimum component set

Available now: `ButtonLink`, `Card`, `Container`, `Header`, `Footer`, `Hero`, `Features`, `Pricing`. The full target set:

| Group | Count | Components |
|-------|-------|------------|
| **Primitives** | 18 | Button, Input, Textarea, Checkbox, Radio, Switch, Select, Dropdown, Modal, Card, Badge, Avatar, Tabs, Accordion, Tooltip, Spinner, Progress, Skeleton |
| **Compositions** | 10 | Hero (split, centered, video), Pricing, Features, FAQ, Testimonials, CTA, Stats, LogoCloud, Newsletter, BlogCard |
| **Layouts** | 6 | Header, Footer, Sidebar, Container, Grid, Stack |
| **Forms** | 4 | ContactForm, SubscribeForm, CheckoutForm, SearchBar |

## Component standards

Goals for the finished kit:

- **Variants** – a `variant` prop, for example primary and secondary buttons.
- **Extensibility** – a `className` prop for overrides, merged with `clsx`.
- **Theming** – styles use theme CSS variables, so new tokens are easy to add.
- **Accessibility** – ARIA attributes by default, checked with axe-core.
- **Internationalization** – left-to-right and right-to-left layouts.
- **Performance** – ES modules for tree shaking, lazy loading and memoization where measurements justify it.
- **Testing** – unit tests (Vitest), stories (Storybook) and end-to-end tests (Playwright); coverage target above 80%.

## Styling choices

The kit is built on Tailwind CSS with `clsx`. Framer Motion is planned for sparing use in animation. Large frameworks such as MUI or Ant Design are avoided to limit overhead and keep full control over styles.

## Evolving the kit

1. Add the component under `libs/ui-kit/src/` and export it from `index.ts`.
2. Add tests.
3. Open a pull request.

Planned: Storybook, semantic versioning with a changelog, bundle size tracking and periodic reviews of obsolete components.
