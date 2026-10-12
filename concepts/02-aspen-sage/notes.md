# Concept 02 — Aspen & Sage

The "logo as-is" build (`data-logo-default="original"`): a light, boutique look whose palette comes from the current logo, so the existing mark fits without a redesign.

## Palette
| Hex | Role |
|---|---|
| #FAF7F0 birch cream | page background |
| #FFFFFF | hero panel, form card, ways/locals bands |
| #BEBE5F logo sage | enso bullets, tab dots and other fills only (too light for text) |
| #6B6E35 deep sage | buttons, eyebrows, accent text (5.0:1 on cream, 5.4:1 white-on-sage) |
| #EFEFDA / #F5F4E6 sage tints | inquiry band, pricing band, active tab |
| #E2B74F aspen gold / #F6EBCB | eyebrow rules, Skiers Performance card, trust line |
| #D27D2A logo orange | link underlines, nav hover, focus ring only; #9A5412 when it has to be text |
| #3A2A1E brown ink / #6B5D50 muted | body text (12.8:1) / secondary text (5.9:1) |

## Type
Gilda Display (headings, prices, quotes) + Mulish 400/600/700 (body, labels, UI), both from Google Fonts. Gilda is a soft, boutique serif that sits well next to the original brush-script logo.

## Layout idea
- Hero: a 3-photo mosaic (condo table at window as the large tile, studio room, hot stones) with an overlapping white panel holding the H1, the visitor lead, Text/Call buttons, the last-minute line, and "inside Silver Mountain Sports Club & Spa".
- Main interaction: a "Where would you like your massage?" tab switcher (condo/hotel/home · studio · groups). Each panel has its own copy, price line, what's-included list, and a CTA that pre-selects the matching form option. The In-Room, Studio and Groups nav links open the matching tab. It's accessible (ARIA tabs, arrow keys) and without JS all three panels stay visible.
- Treatments in a 2-column list with small sage enso bullets, with Skiers Performance as a gold "Winter" feature card. Pricing is a clean card-table that stacks into per-row cards on mobile.
- Locals section: a Melissa portrait placeholder next to her first-person copy under "Park City locals since 2009". Then 4 soft review cards (the real ones only) and a white form card on a sage band.
- Moderate radii (10–16px), gentle hover lifts, a very faint birch-bark stripe above the footer. Reveal motion is turned off for reduced-motion users.

## 70/30 and booking
- Visitors first: the hero lead, the in-room tab (open by default), the travel area and the in-room "what to expect". Locals get their own white band with Melissa's voice. "Visit the studio" opens the studio tab.
- Text is the primary button everywhere. On desktop the phone number appears as text in the header, the inquiry side panel and the footer. Call is secondary, then the form (#inquire). "Book online" with a "soon" tag sits only in the hero and the inquiry section. On mobile a sticky bar shows Text · Call · Inquire (48px targets).

## Open questions for Melissa
- Does this light sage/cream feel like "how the spa looks"? Should the studio photos lead the hero instead of the condo shot?
- Is there a locals-only offer (packages, gift cards, regular-client pricing) to fill the [DRAFT] line?
- Are hours really 9am–10pm daily for both in-room and studio?
- Can we name the therapists, or show the team, in the locals section?
