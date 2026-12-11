---
name: Sagar Patidar Portfolio
description: "A machine-bound futurist book: every section is a spread on cream, black, red or aluminum stock, wood type does the talking, and two bolts hold the binding."
colors:
  stock: "#f1ead7"
  ink: "#141210"
  red: "#c9211a"
  red-bright: "#e8392f"
  red-deep: "#a81812"
  alu: "#b9bdbf"
  ink-soft: "#453e34"
  stock-dim: "#cfc6b0"
  paper-on-red: "#f8f2e3"
  blush-on-red: "#fbe6db"
  paper-on-accent: "#f6f0e0"
  graphite: "#2a2d2f"
  under-sheet: "#0b0a09"
  wood-side: "#a8814e"
typography:
  display:
    fontFamily: "'Anybody Variable', 'Arial Narrow', Arial, sans-serif"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.012em"
  numeral:
    fontFamily: "'Anybody Variable', 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(2.6rem, 4.6vw, 4.5rem)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 110"
  title:
    fontFamily: "'Anybody Variable', 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(1.3rem, 2vw, 1.85rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 82"
  control:
    fontFamily: "'Anybody Variable', 'Arial Narrow', Arial, sans-serif"
    fontSize: "clamp(1.3rem, 1.75vw, 1.7rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 100"
  lead:
    fontFamily: "'Archivo Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.2rem, 1.7vw, 1.6rem)"
    fontWeight: 500
    lineHeight: 1.34
  body:
    fontFamily: "'Archivo Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Archivo Variable', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.09em"
    fontVariation: "'wdth' 84"
rounded:
  none: "0px"
  ring: "50%"
spacing:
  rail: "92px"
  bar: "56px"
  gutter: "clamp(20px, 4.4vw, 68px)"
  pad-y: "clamp(64px, 11vh, 128px)"
  pad-y-narrow: "clamp(48px, 8vh, 80px)"
  column-gap: "clamp(24px, 4vw, 72px)"
components:
  sheet-cream:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
  sheet-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
  sheet-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper-on-red}"
  sheet-alu:
    backgroundColor: "{colors.alu}"
    textColor: "{colors.ink}"
  lever:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "0.14em 0.1em 0.3em"
    height: "48px"
  lever-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
  lever-lead:
    backgroundColor: "transparent"
    textColor: "{colors.red}"
    rounded: "{rounded.none}"
    padding: "0.14em 0.1em 0.3em"
    height: "48px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.5em 0.8em 0.44em"
    height: "44px"
  chip-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
  chip-pressed:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper-on-accent}"
  index-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "16px 12px 14px"
  index-row-open:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
  slip:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "22px 22px 20px"
  binding:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    width: "92px"
  binding-link:
    textColor: "{colors.stock-dim}"
  binding-link-hover:
    textColor: "{colors.stock}"
  binding-link-current:
    textColor: "{colors.red-bright}"
---

# Design System: Sagar Patidar Portfolio

## Overview

**Creative North Star: "The Bolted Book"**

The site is a machine-bound book in the Futurist tradition, not a website with sections. A fixed black binding carries two aluminum bolts and the section words; everything beside it is a stack of spreads. Each spread is printed on one stock, hinges on the binding and slams flat as it scrolls in, and its wood type lands a beat later. Type is the only imagery: there are no photographs, screenshots, illustrations or icon sets, and figures taken from the projects are set at display size.

The voice is loud, mechanical and exact. Display lines are fitted to their measure the way a poster compositor picks a size per line, tilted off the horizontal and printed with uneven ink. Under the noise, the reading layer is quiet and square: Archivo at a steady size, solid rules, tabular figures, strong contrast on every stock. Controls are not chrome. They are words in wood type that slam wider when touched and throw a printed shockwave ring when struck.

The system refuses the dark glass-card developer grid.

**Key Characteristics:**
- Four printed stocks (cream, ink, red, aluminum), one per spread, never the same twice running.
- One accent hue, mechanical red, pressed at three strengths; ink takes over as the accent on red stock.
- Wood type (Anybody, width axis 50 to 150) fitted line by line and set off-axis; Archivo for everything read at length.
- Square corners and heavy solid rules, 2px at the lightest; the only curve is a full circle.
- Words are the controls and width is the state.
- Percussive motion: hinge, drop, small overshoot, stop. Everything lies still under reduced motion.
- Two real 3D objects, the wood-type name and the bolts, each with a flat fallback.

## Colors

A four-stock letterpress palette: warm cream paper, warm machine black, one red and a cool aluminum. Every value is tinted; none is pure white or pure black.

### Primary
- **Mechanical Red** (`red`, #c9211a): the one accent. On cream it prints the accent line of a title, lead numerals, the lead lever, list dashes, the Live mark and the pressed chip. It is also a stock in its own right: the contact spread and the red case studies are printed on it. Selection, caret, scrollbar thumb and skip link use it too.
- **Mechanical Red, Bright** (`red-bright`, #e8392f): the same red pressed lighter so it holds 4.5:1 on ink. The accent on every ink spread and the current word on the binding.
- **Mechanical Red, Deep** (`red-deep`, #a81812): the same red pressed darker for aluminum stock.

### Neutral
- **Unvarnished Cream** (`stock`, #f1ead7): the default paper (cover, index, proof slips) and the type colour on ink stock.
- **Machine Black** (`ink`, #141210): type on cream and aluminum, a stock of its own (manifesto, proofs, the binding), and the accent on red stock.
- **Aluminum** (`alu`, #b9bdbf): the cool metal stock, used for case-study spreads; it echoes the bolts.
- **Second inks** for labels, captions and secondary columns, one per stock: `ink-soft` (#453e34) on cream, `stock-dim` (#cfc6b0) on ink, `blush-on-red` (#fbe6db) on red, `graphite` (#2a2d2f) on aluminum. Measured contrast: 8.8, 11.0, 4.7 and 7.3 to 1.
- **Paper On Red** (`paper-on-red`, #f8f2e3): running type on red stock and selected text.
- **Paper On Accent** (`paper-on-accent`, #f6f0e0): text on a red fill on cream and aluminum stock (the pressed chip).
- **Under-Sheet** (`under-sheet`, #0b0a09): the dark seen behind a sheet while it is hinged up.
- **Bare Wood** (`wood-side`, #a8814e): the sides of the 3D type blocks. A material colour; it appears only on the wood-type name.

Each stock resolves five roles, and every component reads those roles instead of naming a colour:

| Stock | Ground | Ink | Second ink | Accent | On accent |
|---|---|---|---|---|---|
| Cream | `stock` | `ink` | `ink-soft` | `red` | `paper-on-accent` |
| Ink | `ink` | `stock` | `stock-dim` | `red-bright` | `ink` |
| Red | `red` | `paper-on-red` | `blush-on-red` | `ink` | `paper-on-red` |
| Aluminum | `alu` | `ink` | `graphite` | `red-deep` | `paper-on-accent` |

Rules are the stock's ink at 90 to 95% opacity. Every stock carries paper grain: a 260px fractal-noise fibre tile, dark specks on cream, red and aluminum, light specks on ink.

### Named Rules
**The One Stock Rule.** A spread is printed on exactly one stock, and no two adjacent spreads share one. Colour inside a spread comes only from that stock's five roles. A loose object (a proof slip) may carry its own stock.

**The One Red Rule.** There is one accent hue. It changes strength to hold contrast (red on cream, bright on ink, deep on aluminum) and hands the job to ink on red stock. A second accent hue never appears.

**The Shout-Size Accent Rule.** Accent colours only ever print wood type, numerals, marks and control fills, never Archivo running text. On red and aluminum stock the accent sits at 3.3 and 4.0 to 1, so there it is display-size only.

## Typography

**Display Font:** Anybody Variable, weight and width axes (with Arial Narrow, Arial)
**Body Font:** Archivo Variable, weight and width axes (with Helvetica Neue, Arial)
**Label Font:** Archivo, bold, condensed to width 84

**Character:** Anybody is the wood type: one black weight pulled from compressed to extra-wide so that every line can be a different width and still fill the measure. Archivo is the jobbing text face beside it, plain and steady, so the shouting never has to carry the facts.

### Hierarchy
- **Display** (900, fitted, line-height 0.86, uppercase): the name, the shouts and case titles. It has no fixed size: each line is scaled to fill its container width, capped per context (112px for spine titles, 60px for them on narrow screens, 150 to 300px for most lines, up to 460px for the biggest shout line), and case titles are also capped so the whole title stays within 56% of the viewport height. A staircase title steps its lines down to 84% and 68% of the measure. Printed through the uneven-ink mask.
- **Numeral** (900, clamp(2.6rem, 4.6vw, 4.5rem), line-height 0.82, width 110): project figures. A spread's lead numeral is sized by its container to fill the column (up to 16rem, width 120) and prints in the accent; inside index rows figures drop to clamp(2rem, 3vw, 2.9rem).
- **Title** (800, clamp(1.3rem, 2vw, 1.85rem), line-height 0.95, width 62 to 100): index row titles, service names, slip titles (1.5rem).
- **Control** (900, clamp(1.3rem, 1.75vw, 1.7rem), line-height 0.9, width 100): lever words. The lead lever runs clamp(1.9rem, 2.9vw, 2.9rem). Chips (800, 0.95rem, width 88) and binding words (800, 1.05rem) are the small controls.
- **Lead** (Archivo 500, clamp(1.2rem, 1.7vw, 1.6rem), line-height 1.34): the opening paragraph of a spread, 26 to 34em wide; case summaries run one step smaller (clamp(1.15rem, 1.5vw, 1.45rem)).
- **Body** (Archivo 400, 1.0625rem, line-height 1.5): lists and detail text (detail drops to 1rem), measures held to 34ch to 34em.
- **Label** (Archivo 700, 0.8125rem, tracking 0.09em, width 84, uppercase): captions under numerals, record meta lines, stack lines, folios, the colophon. Folios, years and counts use tabular figures.

Type lands after the page does: each display line drops from 0.2em above, 1.2 times size, a 2.5 degree twist and weight 300, hits weight 900 at 62% of a 0.5s run, compresses to 0.985 and settles. Lines start 0.34s after the page slam, in 80ms steps.

### Named Rules
**The Compositor Rule.** A display line is sized by its measure, never by a type scale, and its width is chosen by its length: up to 3 letters set at 150, up to 5 at 128, up to 8 at 100, up to 11 at 76, longer at 56. Neighbouring lines should differ in width.

**The One Line In Accent Rule.** At most one line of a title prints in the accent: the shortest line of a case title, the second line of a shout.

**The Width Is State Rule.** Wood type changes state on the width axis, not with colour alone or weight: a lever goes 100 to 150 on hover (130 for the lead lever, so the big word never outgrows its row), a binding word to 150 (132 when current), a row title 82 to 112 when hovered or open. Weight stays fixed: 900 for display, numerals and levers, 800 for titles, chips and binding words.

## Layout

The page is a book. The binding is fixed to the left edge at `rail` (92px) and the spreads stack beside it. A spread is one sheet at least a full viewport tall, padded by `pad-y` top and bottom and `gutter` at the sides, clipped at its edges so tilted type can run off the page. From the second spread on, a two-digit folio sits bottom-right in the label style.

Inside a sheet the usual pattern is a shout and then the facts: a tilted display block with generous air below it, then a two-part body on a 5/7 or 7/5 split with `column-gap` between. Case-study spreads use a 12-column grid from 980px and cycle five compositions: a banner title against one huge numeral, a spine title running up the page edge with the facts centred beside it, a centred poster, a numeral struck inside a printed ring, and the facts first with a flush-right staircase title at the foot. Each is paired with a stock, a tilt (4 to 7 degrees either way; the spine title turns 90 instead) and sometimes a mirror, eight combinations in the cycle.

Responsive behaviour is structural. At 820px and below the binding becomes a 56px bar across the top with a bolt at each end, the name drops out, and section words run horizontally. At 900px the two-part bodies become one column. Below 980px each case-study composition keeps its own thrust instead of collapsing into one stack: the banner goes steeper (1.6 times its tilt), the spine stays vertical with the figures beside it, the ring leads the page, and the staircase title leads too, flush right, so the job is named before its facts. On narrow screens the 3D name turns from 12 to 46 degrees so it still fills the page, index rows fold to title, client and status, and the cover pitch stacks over its lever. Touch targets stay at 44px or more (levers 48px).

### Named Rules
**The Off-Axis Rule.** Every display block sits off the horizontal: 12 degrees for the name, 3 to 7 for titles, 90 for a spine title. A lead numeral counter-rotates against its title. Running text stays square to the page unless it rides on a loose object.

**The No Two Alike Rule.** Neighbouring spreads never share a composition, stock and tilt. Vary the arrangement before repeating one.

## Elevation & Depth

Depth is physical, not interface elevation. Printed matter is flat; only objects that are separate from the page cast shadows. The sheet shows a 46px gutter shade where it meets the binding, the binding throws a soft shadow onto the page, proof slips lie loose on the ink stock, and the wood-type blocks cast real shadows onto the cream.

The page slam is the system's depth event. A spread below the fold waits hinged 15 degrees up on its bound edge (perspective 2400px), swings flat in 0.66s, rebounds 1.1 degrees and settles, once, when it is 22% into the viewport. The landing jolts the bolts. Under reduced motion every sheet simply lies flat.

### Shadow Vocabulary
- **Binding** (`box-shadow: 8px 0 22px -6px rgba(0, 0, 0, 0.5)`): the rail over the page; turned to fall downward when the binding is a top bar.
- **Gutter shade** (`linear-gradient(90deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0))`, 46px wide): the fold on the bound edge of every sheet.
- **Slip at rest** (`box-shadow: 0 12px 22px -8px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.35)`): a loose proof on the page.
- **Slip lifted** (`box-shadow: 0 24px 34px -10px rgba(0, 0, 0, 0.65), 0 3px 6px rgba(0, 0, 0, 0.35)`): the same slip picked up on hover.

### Named Rules
**The Loose Object Rule.** Only things physically separate from the page cast a shadow: the binding, the wood blocks, the slips. Printed things (type, levers, chips, rows, rules) never do.

**The Hard Landing Rule.** Things arrive by hinge or by drop, accelerate in, overshoot slightly and stop. No single movement runs longer than 0.66s, and state colour flips in a tenth of a second or less.

## Shapes

Rectangles are dead square: no radius on any chip, slip, row or sheet, and a lever has no box at all until it is pressed. The only curve is the full circle, kept for struck rings (the lever shockwave, the ringed numeral with its fainter outer echo); the only other outline is the hexagon of a bolt. Lines are solid and heavy in the stock's ink: 2px for row dividers and chip outlines, 3px for section rules, list dashes, the lever shockwave and the focus outline, 4px for the head of the index and the numeral ring. The rule under a lever scales with its word at 0.13em. There are no hairlines and no dashed lines.

Marks are drawn from squares and bars, never from an icon set: a status square (solid accent for Live, half-filled for Rolling out, Pilot and Launch-ready, outlined for In build, Prototype and Experiment), a 3px accent dash as the list bullet, and a plus built from two 3px bars that closes to a minus when a row opens. Rotation is part of the form language: display blocks and slips are set at an angle, and the texture of the ink (a speckled mask where stock shows through) belongs to display type only.

### Named Rules
**The Square And Circle Rule.** Corners are never rounded. A shape is a square-cornered rectangle, a full circle, or the hexagon of a bolt.

## Components

### Levers (buttons)
Words you press. A lever is a word in wood type standing on a printed rule, not a box with a label in it.
- **Shape:** no fill and no outline at rest. The word sits on a solid rule 0.13em thick in its own colour, in a hit area at least 48px tall (padding 0.14em 0.1em 0.3em).
- **Plain:** lettered and ruled in the stock's ink, at the control size. Used for secondary links.
- **Lead:** the one main action on a spread: the same lever in the stock's accent at clamp(1.9rem, 2.9vw, 2.9rem).
- **On red stock:** the lead lever is lettered in the stock's paper instead of the ink accent, as on the contact spread, where it carries the address at a larger setting.
- **Hover / Focus:** the word sets wider over 0.26s: width 100 to 150, or to 130 for the lead lever so the big word never outgrows its row. Focus is a 3px accent outline, 4px off the word.
- **Press:** the lever inverts into a solid block (filled with the stock's ink, lettered in the ground, rule gone), jumps to 1.14 scale with a 2 degree twist in 0.04s, and replays a 3px shockwave ring that expands from 0.32 to 1.12 and fades over 0.62s. The ring also replays on Enter and Space.

### Chips (filters)
- **Style:** square outline (2px inset), 44px tall, control type at 0.95rem and width 88, with a small tabular count in the second ink.
- **State:** hover fills with ink; pressed fills with the accent and drops the outline; pressing twists it 1 degree at 1.06 scale. One chip is pressed at a time.

### Proof slips (cards)
The only card in the system, and it is a piece of paper: used for small experiments pinned on an ink spread.
- **Corner Style:** square.
- **Background:** cream stock with its own grain, regardless of the spread beneath.
- **Shadow Strategy:** slip at rest, slip lifted on hover (see Elevation & Depth).
- **Border:** none; a 2px rule heads the foot inside.
- **Internal Padding:** 22px 22px 20px.
- **Order:** title, summary, then the foot with the status mark, the year and the stack line.
- **Behaviour:** each slip is turned between -3 and 3 degrees (half that on narrow screens) and straightens, lifts 6px and grows to 1.015 on hover. Slips flow in up to three columns of at least 300px.

### Index rows
A printed ledger that opens. The list is headed by a 4px rule and each row ends in a 2px rule.
- **Row head:** title, client, kind, status mark and the plus mark on one baseline; on narrow screens it folds to title, client and status.
- **Hover / Open:** the whole head inverts to ink with ground-coloured type and the title widens from 82 to 112. The plus closes to a minus.
- **Body:** opens by height over 0.34s into three columns: summary, dash list, then figures, the stack line and a sector and year label. One row is open at a time.

### Navigation (the binding)
- **Style:** a fixed ink rail with light grain, a bolt at each end, the name set vertically at width 70 and four section words set vertically in control type.
- **States:** words rest in the dim second ink, widen to 150 and brighten on hover, and the current section holds at width 132 in bright red.
- **Mobile:** a 56px top bar, bolts at left and right, words horizontal at 0.9rem and width 80.

### Figures, record lines and stack lines
- **Figure:** a numeral with a label caption beneath, held to about 15ch. One figure per case study may be promoted to the lead numeral, in accent, either free-standing or struck inside the ring.
- **Record line:** sector, client, year and status mark in the label style and the second ink. It carries record data only.
- **Stack line:** the tools a project is built with, in the label style, separated by middle dots.

### 3D objects
- **Wood-type name:** each letter is an extruded block with an inked face (ink for the first word, red for the second) and bare wood sides, dropped onto the cream one at a time with a bounce, a page shake and a ring, casting real shadows. Letters kick up when the pointer crosses them, the block leans toward the pointer and lifts away on scroll. Without WebGL it falls back to two fitted display lines at the same 12 degree angle.
- **Bolts:** two hex nuts with washers in brushed aluminum on the binding. They turn with scroll, lean toward the pointer and jolt on every page slam. Without WebGL they fall back to printed marks with no shadow: a flat aluminum hexagon with a cream washer ring and an ink hole, 44px on the rail and 30px on the bar.

## Do's and Don'ts

### Do:
- **Do** print each new spread on one stock and change stock from its neighbours.
- **Do** read colour from the stock's five roles (ground, ink, second ink, accent, on accent) so a component works on all four stocks.
- **Do** fit every display line to its measure and give neighbouring lines different widths.
- **Do** tilt display blocks 3 to 7 degrees and keep running text square.
- **Do** make a control a word in wood type that widens on hover, at least 44px tall, with the 3px accent focus outline. Give a spread one lead lever at most.
- **Do** set project figures as numerals with a label caption, and let one lead a spread.
- **Do** land motion hard: accelerate in, overshoot slightly, stop, and switch all of it off under reduced motion.
- **Do** give every 3D object a flat fallback that keeps the same position and angle.

### Don't:
- **Don't** build the dark glass-card developer grid: surfaces are opaque printed stock, never translucent or blurred panels.
- **Don't** round the corner of a rectangle or draw a hairline; corners are square and rules are solid, never thinner than 2px.
- **Don't** put a drop shadow on anything printed. Shadows belong to loose objects only.
- **Don't** introduce a second accent hue or use the accent for running text.
- **Don't** use pure white or pure black for a stock or for type.
- **Don't** set display type at a fixed size from a scale, or repeat the same width on stacked lines.
- **Don't** add icon sets, illustrations, screenshots or logos. Type, numerals, drawn marks and the two 3D objects are the imagery.
- **Don't** use the label style as a kicker over a title. Labels caption data: a numeral, a record, a folio.
- **Don't** print more than one line of a title in the accent.
