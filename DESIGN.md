---
name: Luis Zambrano Portfolio
description: A printed monograph read on screen. Condensed poster type on warm paper, each project a full-width plate where the demo floats on a washed-blue stage beside a plain statement of what it is and what Luis did.
colors:
  paper: "oklch(0.965 0.012 88)"
  paper-tint: "oklch(0.935 0.016 88)"
  surface: "oklch(0.99 0.005 88)"
  rule: "oklch(0.85 0.016 88)"
  ink: "oklch(0.2 0.012 260)"
  ink-soft: "oklch(0.4 0.014 260)"
  accent: "oklch(0.48 0.24 268)"
  accent-deep: "oklch(0.4 0.22 268)"
  stage: "oklch(0.915 0.04 268)"
  dark: "oklch(0.19 0.012 260)"
  on-dark: "oklch(0.95 0.008 88)"
  on-dark-soft: "oklch(0.78 0.012 88)"
  accent-on-dark: "oklch(0.8 0.12 268)"
typography:
  statement:
    fontFamily: "Tanker, Arial Narrow, Helvetica Neue, Impact, sans-serif"
    fontSize: "clamp(3.25rem, 1rem + 8vw, 7.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  case-title:
    fontFamily: "Tanker, Arial Narrow, Helvetica Neue, Impact, sans-serif"
    fontSize: "clamp(3.25rem, 1.2rem + 7vw, 7rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  h2:
    fontFamily: "Tanker, Arial Narrow, Helvetica Neue, Impact, sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 4vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  plate:
    fontFamily: "Tanker, Arial Narrow, Helvetica Neue, Impact, sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 3.4vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  case-h2:
    fontFamily: "Tanker, Arial Narrow, Helvetica Neue, Impact, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2vw, 3rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  case-next:
    fontFamily: "Tanker, Arial Narrow, Helvetica Neue, Impact, sans-serif"
    fontSize: "clamp(1.9rem, 1.4rem + 1.8vw, 2.9rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  tab:
    fontFamily: "Tanker, Arial Narrow, Helvetica Neue, Impact, sans-serif"
    fontSize: "clamp(1.5rem, 0.95rem + 2.4vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  h3:
    fontFamily: "Switzer, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  lead:
    fontFamily: "Switzer, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.05rem + 0.45vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Switzer, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.58
  label:
    fontFamily: "Switzer, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.58
  ui:
    fontFamily: "Switzer, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.58
  code:
    fontFamily: "ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.88em"
    fontWeight: 400
    lineHeight: 1.58
  button:
    fontFamily: "Switzer, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  focus: "2px"
  code: "3px"
  sm: "4px"
  button: "6px"
  shot: "8px"
  stage: "12px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  gap: "clamp(1rem, 2vw, 1.75rem)"
  section-pad: "clamp(4rem, 9vw, 8rem)"
  plate-gap: "clamp(4rem, 9vw, 8rem)"
  wrap-max: "88rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.8rem 1.15rem"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0.8rem 1.15rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  stage-frame:
    backgroundColor: "{colors.stage}"
    rounded: "{rounded.stage}"
    padding: "clamp(0.75rem, 2.6vw, 2.25rem)"
  stage-view:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.button}"
  shot:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.shot}"
  dark-band:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.on-dark}"
  loop-frame:
    backgroundColor: "{colors.stage}"
    rounded: "{rounded.stage}"
    padding: "clamp(0.5rem, 1.6vw, 1.25rem)"
  code-chip:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.code}"
    padding: "0.05em 0.3em"
  tint-band:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
---

# Design System: Luis Zambrano Portfolio

## Overview

**Creative North Star: "The Printed Monograph"**

The site reads like a printed monograph on a screen: huge condensed poster type (Tanker) on warm paper, and one project per full-width plate. Each plate pairs a recorded demo, floating on a washed-blue stage, with a plain statement of what the project is and what Luis built. Chrome recedes. The demos carry the colour, and hairline rules do the structural work that cards and boxes would do elsewhere.

It refuses the developer-portfolio default (dark gradient hero over a grid of equal cards) and the tinted-teal gallery wall it replaced. There is one dark surface (the method band), one accent hue, one icon (an arrow), and no decorative labelling. Honest attribution (role, with, scope of who built what) is the design material: fixed fact fields appear on every project.

On 2026-12-21 the owner compared four louder alternatives (chalk with per-project colour blocks, butter and cobalt, pink and oxblood, black and orange) against the real hero, two plates and the dark band, and chose to keep this paper-and-ink palette. That is a recorded decision, not an open question: the quiet ground is what lets the demos carry the colour.

The site is bilingual. English is the default (`/`, `/work/<slug>/`), Spanish lives under `/es/`. Every demo clip exists once per language (`/video/<slug>.en.*` and `.es.*`, mp4 and webm, with its own poster and alt text), so the Spanish page shows Spanish-language demos.

**Key Characteristics:**
- Warm paper ground, near-black ink, one electric blue used sparingly.
- Two faces: Tanker for headlines (one weight, capitals, up to 7.5rem) and Switzer for everything you read.
- Hairline-ruled lists (1px `rule`, 1.5px `ink` for the heading rule) instead of boxes.
- Full-width 12-column plates, media 7 columns and text 4, alternating sides.
- Demos sit on a blue-washed stage; the stage is the only large colour field on paper.
- Flat: depth comes only from the clip floating on its stage.

## Colors

A restrained paper-and-ink palette with a single electric blue that either marks something clickable or tints the stage behind a demo.

### Primary
- **Electric Ink Blue** (oklch(0.48 0.24 268), `accent`): links on hover, focus ring, text selection, list markers on case pages, contact links, primary button hover fill. Never a large fill.
- **Deep Ink Blue** (oklch(0.4 0.22 268), `accent-deep`): reserved darker step of the accent; defined in the tokens and not yet applied by any rule.

### Secondary
- **Stage Wash** (oklch(0.915 0.04 268), `stage`): the same blue, washed, behind every demo clip. The only large coloured field on the paper sections.
- **Blue on Dark** (oklch(0.8 0.12 268), `accent-on-dark`): links, focus ring and selection inside the dark band.

### Neutral
- **Warm Paper** (oklch(0.965 0.012 88), `paper`): page ground.
- **Paper Tint** (oklch(0.935 0.016 88), `paper-tint`): the "underneath" band, inline `code` chips.
- **Surface** (oklch(0.99 0.005 88), `surface`): behind the video inside the stage, earlier-work thumbnails, and the text colour on ink buttons.
- **Hairline** (oklch(0.85 0.016 88), `rule`): every 1px divider and the ghost button border.
- **Ink** (oklch(0.2 0.012 260), `ink`): headings, body, primary button fill, 1.5px heading rules.
- **Soft Ink** (oklch(0.4 0.014 260), `ink-soft`): meta lines, dt labels, supporting copy, nav links.
- **Dark Ink** (oklch(0.19 0.012 260), `dark`), **On Dark** (oklch(0.95 0.008 88)), **On Dark Soft** (oklch(0.78 0.012 88)): the method band, the only dark surface.

### Named Rules
**The One Blue Rule.** Blue means "this goes somewhere" or "a demo lives here". It never decorates headings, backgrounds or borders.

**The One Dark Band Rule.** Exactly one dark surface exists (the method section). Do not add a second.

## Typography

**Display Font:** Tanker (Indian Type Foundry, free font licence; one weight, 400, self-hosted woff2, `font-display: swap`), always uppercase, falling back to Arial Narrow, Helvetica Neue, Impact. It is a condensed, filled-in poster grotesque; never bold it (`font-synthesis: none`) and never set it in lowercase or below the case-section size.

**Body / Label / UI Font:** Switzer (Indian Type Foundry, free font licence; 400, 400 italic, 600 and 700, self-hosted woff2, `font-display: swap`), falling back to Helvetica Neue, Arial, system-ui. Inline `code` is the only other face (`ui-monospace, SF Mono, Menlo`). Lining numerals everywhere, tabular numerals on years and meta lines.

The pair was chosen on 2026-12-21 by the owner after two comparison rounds (common web faces first, then designer-foundry faces); it is a recorded decision, not an open question.

### Hierarchy
- **Statement** (Tanker 400, uppercase, clamp 3.25rem to 7.5rem, line-height 1, tracking 0.005em, max 17ch): the home headline only. Line-height stays at 1 so Spanish accents on capitals (Ó, É) clear the line above.
- **Case title** (Tanker 400, uppercase, clamp 3.25rem to 7rem, 1, 0.005em, max 16ch): case page h1.
- **H2** (Tanker 400, uppercase, clamp 2.5rem to 4.75rem, 1, 0.005em): home section headings.
- **Group title** (Tanker 400, uppercase, clamp 2rem to 3rem, 1, 0.005em, same step as Case H2): the h3 that opens each group inside the Projects section. Project titles under it are h4.
- **Plate title** (Tanker 400, uppercase, clamp 2.5rem to 4.5rem, 1, 0.005em): project name on each plate, a link that tints blue on hover.
- **Case H2** (Tanker 400, uppercase, clamp 2rem to 3rem, 1, 0.005em): case page section headings.
- **Next case** (Tanker 400, uppercase, clamp 1.9rem to 2.9rem, 1, 0.005em): the link to the next project at the foot of a case.
- **H3** (Switzer 700, 1.25rem, 1.25, -0.005em): prose sub-heads, points titles (1.125rem), loop and print titles. Sub-heads stay in Switzer so long titles remain readable.
- **Lead** (400, clamp 1.15rem to 1.375rem, 1.45): hero sub, plate lede, case lede (in `ink-soft` where a supporting line), first prose paragraph when more than one.
- **Body** (400, 1.0625rem, 1.58); prose measure 40rem, case sections 44rem, `text-wrap: pretty`.
- **UI** (400, 0.9375rem, 1.58): masthead links, case facts values, back link (600).
- **Code** (SF Mono stack via `ui-monospace`, 0.88em): inline `code` chips on `paper-tint` with a 3px radius. The one intentional second face, for file names and commands only; never a display or UI face, and the hook exception is recorded in `.impeccable/config.json`.
- **Tab** (Tanker 400, uppercase, clamp 1.5rem to 2.75rem, 1, 0.005em): the label of each group of projects, the one place Tanker goes below the case-section size, so that three fit side by side on a 320px screen. Under or beside it, the number of projects (Switzer 600, 0.875rem) and a short note (400, 0.875rem).
- **Tag** (600, 0.875rem, `ink`): what kind of thing a project is.
- **Label** (700, 0.875rem): `dt` field names, in `ink-soft`. Meta lines are 400 at 0.875rem. Never uppercase, never letter-spaced; capitals belong to Tanker headlines only.
- **Button** (600, 1rem, 1.2).

### Named Rules
**The Poster and Quiet Rule.** Headlines are Tanker 400 in capitals; everything you read is Switzer at 400, UI labels at 600 or 700, h3 at 700. Nothing between, and no italics except the pending-note.

## Layout

A single 88rem `wrap` with fluid `gutter` (clamp 1.25rem to 3.5rem). Sections pad `section-pad` (clamp 4rem to 8rem) top and bottom; the projects section starts tight (clamp 1.5rem to 2.5rem) under the hero. Breakpoints: 48em (three-up earlier-work prints, scope table columns), 62em (the 12-column grid: hero two-column, section heads and splits, plates, case body), 80em (hero index column widens from 22rem to 26rem).

- **Masthead:** name left (700), nav right wrapping (Work, Earlier, Method, Contact, EN/ES, Pause demos), 0.9375rem, `ink-soft` links turning `ink`. No bar, no background.
- **Hero:** statement + lead + two buttons on the left, a ruled "Selected work" index on the right (title, year, arrow per row), aligned to the bottom edge. Stacks on small screens.
- **Section head / split:** heading in columns 1 to 5, prose in columns 7 to 12 above 62em.
- **Projects:** one section with three groups behind tabs (Work, Earlier, Own). The heading, then the tabs as one control across the full content width. Each group opens with its own split intro; Work ends with the tinted "underneath" band.
- **Plates:** 12-column; media columns 1 to 7 and body columns 9 to 12, mirrored on even plates (media 6 to 12, body 1 to 4). Vertical gap between plates `clamp(4rem, 9vw, 8rem)`. Stacked media-then-text below 62em.
- **Facts:** `dl` of rows, each with a 1px `rule` top border and 0.9rem padding.
- **Prose sections:** heading plus 40rem prose, on paper, on `paper-tint`, or on `dark`.
- **Earlier work:** split intro then a three-up grid of hairline-bordered thumbnails with a title, a note and an italic pending line.
- **Own projects:** one lead project (full-width stage, text split 5 and 6 columns), then six tiles. One column on phones; two from 48em, where the two `wide` tiles take a full row; six columns from 80em, in rows of 4 + 2, 2 + 4 and 3 + 3. Adding or removing a project means rechecking that no tile is left alone in its row.
- **Contact:** a `dl` under a 1.5px ink top rule; 7rem label column, value column, 1px rules between rows; unset values render a dashed-underlined placeholder.
- **Case page:** back link, case title, lede, full-width stage, then a 12-column body: sticky facts in columns 1 to 4 (top 2rem), sections in columns 6 to 12. Each section opens with a 1.5px ink rule. Ends with a hairline-topped nav (back to work, next project as a large Tanker title with arrow).

### Named Rules
**The Hairline Rule.** Structure is drawn with 1px `rule` lines (1.5px `ink` for a heading or list head), never with boxes, cards or tinted panels around text. The one exception is the project tabs, a control and not a container.

## Elevation & Depth

Flat. The page has no shadows on text, buttons or cards. The single shadow belongs to the demo clip lifting off its stage.

**Shadow Vocabulary**
- **Clip on stage** (`0 1px 2px oklch(0.25 0.05 268 / 0.16), 0 18px 40px -12px oklch(0.3 0.12 268 / 0.38)`): the `frame__view` only. The shadow is blue-tinted so it belongs to the stage.

Hover on a plate's frame (pointer devices, motion allowed) lifts it 0.35rem; focus is an outline, not a shadow.

### Named Rules
**The Floating Clip Rule.** The only thing that casts a shadow is a demo clip on its stage.

## Shapes

Small, disciplined corners: 4px skip link and `code` 3px, 6px buttons and the clip inside the stage, 8px earlier-work thumbnails, 12px stage frame. Inline `code` takes 3px. Borders are 1px `rule` (thumbnails, dividers, ghost button) or 1.5px `ink` (outlined button, heading rules). Focus is a 2px accent outline offset 3px with a 2px radius. No pills, no circles.

## Components

### Masthead
Name and a plain text nav; no background. The language link is weight 700 in `ink`. "Pause demos" is a text button underlined like a link, toggling `aria-pressed` and its label to "Play demos".

### Buttons
Rectangular with 6px radius, 1.5px ink border, 0.8rem x 1.15rem padding, weight 600, arrow icon with 0.6rem gap that nudges 0.2rem right on hover.
- **Primary:** ink fill, surface text; hover turns accent fill and border.
- **Ghost:** transparent with `rule` border; hover darkens the border to ink and fills ink.
- **Default (plate "Read the full case"):** transparent with ink border; hover fills ink.

### Tabs
Only for the three groups of projects. A segmented control across the full content width: three equal, square-cornered parts in a 1.5px `ink` outline, divided by 1.5px `ink` lines, at least 4.5rem tall (6rem from 48em). The open part is filled with `ink` and its text is `paper`; the others are transparent with `ink` text and fill with `stage` on hover. Each shows its label, how many projects it holds (counted from the data) and, from 48em, a short note. No pill, no icon, no shadow.

This is a deliberate exception to the Hairline Rule and to "no tinted panels", made on 2026-12-29 because the first version (words with an underline) was easy to miss. It covers this control only: text and projects still sit on hairlines, never in boxes. It does not stick to the top while scrolling: it would cover the demos and whatever has the focus, and changing group from deep inside one would force a jump.

ARIA tablist: arrows, Home and End move and open. The hashes `#work`, `#earlier` and `#own` open their tab from anywhere, stop the page just above the tabs, the address follows the open tab, and the language switch keeps it. Changing group closes any enlarged screen. The group is chosen by an inline script before it is parsed, so nothing flashes. Without scripts there are no tabs and the three groups follow each other.

### Tags
What kind of thing a project is (Builder, AI, Security), one to three per project, from the short shared vocabulary in `src/data/tags.ts`. Plain `ink` words at weight 600 under the project title, divided by 1px vertical hairlines, so they never read as the stack line (`ink-soft`, regular, commas or middots). On a case page they are the Type row of the facts. They inform; they are not links or filters. Never above a title, never in capitals, never in a box. Add a word to the vocabulary only when no existing one fits.

### Index list (hero)
Label "Selected work" over a 1.5px ink rule, then rows divided by 1px `rule`: title (600), year (tabular, `ink-soft`), arrow. Arrow shifts 0.25rem on hover.

### Plate
Media 7 columns and body 4 columns, alternating sides. Body order: meta (year and short medium, `ink-soft`), plate title link, tags, lede, short facts (Role), outlined button. Body text settles 0.75rem upward as the plate enters (scroll-linked, 0 to 55% of entry).

### Stage frame
A 12px `stage` block with fluid padding (clamp 0.75rem to 2.25rem; 3.5rem on the case page) holding a 16:10 clip (video with poster, or an image when no video) in a 6px surface mat with the clip shadow. On the home page the whole stage is a link (out of tab order, the title link carries the semantics); on the case page it is a plain block. It carries `view-transition-name: work-<slug>`.

### Facts
A hairline-ruled `dl`: `dt` 700 0.875rem `ink-soft`, `dd` 1rem (0.9375rem in short and case variants). Fixed fields on every project: Type, Period, Stack, Role (case page); Role (plate).

### Prose
Grid with 1.1rem gap, 40rem max. First paragraph steps up to lead when there are several. Inside the dark band paragraphs are `on-dark-soft` with the first in `on-dark`, links `accent-on-dark`.

### Earlier-work print
A hairline-bordered 8px thumbnail (16:10, lazy), an h4 title, tags, a soft note and an italic "pending" line. No fabricated detail.

### Contact list
Ruled `dl`; links are accent, weight 600, turning ink on hover; missing values show a dashed-underlined soft-ink placeholder.

### Extra loops
Under a case's main demo, optional pairs of smaller stages (padding clamp 0.5rem to 1.25rem) in two columns from 48em, each with an h3-size title and an `ink-soft` caption (max 42ch). Same stage, mat and clip shadow as the main frame.

### Case page
Sticky facts column; sections hairline-topped by 1.5px ink rule, each with a case-H2 and any of: paragraphs, bulleted items (accent markers), a numbered **points** list (h3 title plus body, rows divided by 1px `rule`), a **scope** table (area and what Luis built; two-column from 48em with an 11rem label column). Closes with the next-project nav.

### Motion
- **Shared-element transition:** cross-document `@view-transition { navigation: auto }`, declared inline in the `<head>` (from the external sheet Chrome sometimes skipped the transition); the stage (`work-<slug>`) morphs into the case header stage over 520ms, `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-out`); the root cross-fades over 220ms.
- **Video:** muted, looping, inline; plays only while 40% visible (IntersectionObserver threshold 0.4), pauses otherwise. The first plate preloads eagerly, the rest preload metadata.
- **Pause demos:** a masthead toggle pauses and resumes all clips.
- **Plate text settle:** scroll-driven `view()` animation, `translate` 0.75rem to 0, only when supported and motion is allowed.
- **Arrows and buttons:** 0.25s (arrow) and 0.2s (colour) transitions with `ease-out`; stage hover lift 0.4s.
- **Reduced motion:** smooth scroll off, view-transition animations disabled, frame/arrow/button transitions off, no hover lift, no settle; videos start paused (the toggle reads "Play demos") and show native controls over the poster.

## Do's and Don'ts

### Do:
- **Do** keep paper (`oklch(0.965 0.012 88)`) as the ground and ink (`oklch(0.2 0.012 260)`) as the type; structure with 1px `rule` hairlines.
- **Do** use `accent` only for links, focus, selection, list markers and the primary-button hover, and its washed form (`stage`) behind demos.
- **Do** put every demo on a `stage` with the 6px mat and the clip shadow; the stage is the colour of the page.
- **Do** keep the plate grid: media 7 columns, body 4, mirrored on even plates, stacked below 62em.
- **Do** show fixed fact fields (Type, Period, Stack, Role) on every project and describe what was built in the scope table.
- **Do** keep both locales in step: every demo clip, poster and alt text exists for `en` and `es`, and the language switch lands on the same page in the other language.
- **Do** use the single authored arrow (`Arrow`, 1.75 stroke, right/down/left) for every link that moves somewhere.
- **Do** set page and section headlines in Tanker 400 uppercase and everything else in Switzer, body at 400; measures stay at 40 to 44rem.
- **Do** state what the work is and what the author built, scoped to what he wrote (mostly front end, plus specific API work in NestJS and MongoDB); never claim the back-end architecture, the AI model or work he did not do; copy stays literal.
- **Do** give a wide own-project screen a narrow version (`narrow` in `projects.ts`) when its text would be unreadable on a phone.
- **Do** record each demo per language (`public/video/<slug>.<en|es>.*`) and show native controls under reduced motion.
- **Do** keep the page content visible by default; motion only enhances (settle, hover lift, view transition).

### Don't:
- **Don't** add kickers, eyebrows, numbered sections or any small uppercase label above headings.
- **Don't** add hard offset shadows, gradient text, or nested cards (a stage inside a card, a card inside a card).
- **Don't** reopen the palette: the louder options were compared and declined on 2026-12-21.
- **Don't** add a second icon, glyph icons or emoji; the arrow is the only icon.
- **Don't** wrap text in cards, bordered boxes or tinted panels; use hairlines. The project tabs are the only exception.
- **Don't** add shadows to anything except the clip on its stage.
- **Don't** add a second dark surface, gradients, glass or a dark mode; the site is light only (`color-scheme: light`).
- **Don't** use blue as a background, heading colour or border outside the stage (and the hover of the project tabs).
- **Don't** invent metrics, client names, testimonials or "in production" claims; unset contact values stay as marked placeholders.
- **Don't** let a clip autoplay under reduced motion, or play off-screen.

Not canonized: `accent-deep` is defined but unused, the italic `.pending` note is a stopgap for missing Upwork detail rather than a pattern, and the placeholder dashed underline is temporary until contact details exist. No craft-floor refusals (kickers, section numbers, hard shadows, gradient text, glyph icons) were found in the build, so none are recorded as defects.
