# Design System — Job Notification App

Premium SaaS design system for a B2C product. Calm, intentional, coherent, confident.

---

## Design philosophy

- **Calm, intentional, coherent, confident** — not flashy, not playful, not hackathon-style.
- **No gradients** — flat color only.
- **No glassmorphism** — solid backgrounds.
- **No neon colors** — muted, readable palette.
- **No animation noise** — minimal, purposeful motion only.

---

## Color palette

Maximum **4 colors** across the entire UI.

| Token        | Hex       | Use |
|-------------|-----------|-----|
| Background  | `#F7F6F3` | Page and surface (off-white, not pure white). |
| Primary text| `#111111` | Body and headings. |
| Accent      | `#8B0000` | Primary actions, links, critical emphasis (deep red). |
| Success     | `#2D5A4A` | Success states, completed items (muted green). |
| Warning     | `#8B6914` | Warnings, in-progress (muted amber). |

Use only these. No extra palette.

---

## Spacing scale

**Only these values.** Never use random spacing (e.g. 13px, 27px).

| Token   | Value |
|--------|-------|
| space-1 | 8px  |
| space-2 | 16px |
| space-3 | 24px |
| space-4 | 40px |
| space-5 | 64px |

Whitespace must feel intentional.

---

## Typography

- **Headings:** Serif (Lora). Large, confident, generous spacing.
- **Body:** Sans-serif (Source Sans 3). 16–18px base, line-height 1.6–1.8.
- **Max width for text blocks:** 720px.
- **No decorative fonts.** No random sizes.

Scale: 16px base, 18px lead, 24px / 32px / 40px for headings.

---

## Layout structure

Every page follows this structure:

```mermaid
flowchart TB
  subgraph page [Page]
    TopBar[Top Bar]
    ContextHeader[Context Header]
    Main[Main]
    ProofFooter[Proof Footer]
  end
  TopBar --> ContextHeader
  ContextHeader --> Main
  Main --> ProofFooter
  Main --> Primary[Primary Workspace 70%]
  Main --> Secondary[Secondary Panel 30%]
```

- **Top Bar:** Left = app name. Center = Step X / Y. Right = status badge (Not Started | In Progress | Shipped).
- **Context Header:** Large serif headline + one-line subtext. Clear purpose. No hype language.
- **Primary Workspace (70%):** Clean cards, predictable components, subtle borders, no heavy shadows.
- **Secondary Panel (30%):** Step explanation, copyable prompt box, consistent buttons.
- **Proof Footer:** Checklist: □ UI Built, □ Logic Working, □ Test Passed, □ Deployed.

---

## Component rules

- **Primary button:** Solid deep red (`#8B0000`), white text.
- **Secondary button:** Outlined (same border as cards), transparent background.
- **Same border radius** everywhere (6px).
- **Inputs:** Clean 1px border, clear focus state (accent).
- **Cards:** Subtle border, no drop shadows.

---

## Interaction rules

- **Transitions:** 150–200ms, ease-in-out.
- **No bounce.** No parallax.

---

## Error and empty states

- **Errors:** Clearly explain what went wrong and how to fix it. Never blame the user.
- **Empty states:** Short message + single suggested next action. Never leave blank screens.

---

## Consistency checklist

- [ ] No gradients, glassmorphism, neon, or decorative animation.
- [ ] Only 4 colors in UI.
- [ ] Only spacing 8, 16, 24, 40, 64px.
- [ ] One border radius; subtle borders; no heavy shadows.
- [ ] Serif headings, sans body; max text width 720px.
- [ ] All transitions 150–200ms ease-in-out.
- [ ] Error/empty states follow guidelines above.
