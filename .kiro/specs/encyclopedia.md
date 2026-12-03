# Encyclopedia — Feature Specification

## Purpose

The encyclopedia gives each motif a museum-quality cultural context card, surfacing origin, historical meaning, and wearing etiquette sourced from documented Javanese textile scholarship. It transforms the generator from a pattern tool into a learning experience, and upholds the project's commitment to accurate, respectful representation of living cultural heritage.

## User stories

**US-1:** As a user exploring a motif, I want to read where it comes from and what it means so I understand the cultural significance behind the pattern I am generating.

**US-2:** As a user planning to wear or use a batik motif, I want to know its etiquette and any historical restrictions so I can make an informed, respectful choice.

**US-3:** As a user, I want the encyclopedia card to update when I switch motifs so I always see context relevant to my current selection.

**US-4:** As a developer, I want lore data separated from rendering code so cultural content can be reviewed and corrected independently of motif geometry.

## Functional requirements

**FR-1:** The system SHALL maintain a lore record for each of the six motifs in `public/js/encyclopedia.js`, keyed by motif ID.

**FR-2:** Each lore record SHALL contain exactly four fields:
- `region`: the geographic origin of the motif
- `era`: the historical period and context of origin
- `meaning`: the symbolism and cultural significance
- `etiquette`: wearing context, ceremony use, and any historical restrictions

**FR-3:** The `region` field SHALL name the specific city, court, or coastal area of origin (e.g. "Yogyakarta & Surakarta, Central Java"), not just a country.

**FR-4:** The `era` field SHALL state the dynasty, sultanate, or historical period (e.g. "Mataram Sultanate, 16th–18th century").

**FR-5:** The `meaning` field SHALL describe both the visual reading (what the form depicts) and the symbolic meaning attributed to it in Javanese culture.

**FR-6:** The `etiquette` field SHALL state who historically wore the motif, in what ceremonies, and whether it was or is *larangan* (restricted), even if the restriction is no longer legally enforced.

**FR-7:** The UI SHALL display the encyclopedia card for the currently selected motif below the workbench controls.

**FR-8:** The card SHALL display: motif display name as heading, region and era in the card header, and all four lore fields as a labelled definition list.

**FR-9:** The card SHALL include a footer note clarifying that generated patterns are algorithmic interpretations of traditional structures and that hand-drawn *batik tulis* by Javanese artisans is irreplaceable.

**FR-10:** The card SHALL update without a page reload when the user switches motifs.

**FR-11:** The MCP server's `get_motif(name)` tool SHALL return the complete lore record merged with the motif's `id` and `name`, enabling programmatic access to cultural content.

**FR-12:** The MCP server's `validate_motif` tool SHALL report `lore.<field> missing` for any lore record that is absent or missing any of the four required fields.

## Acceptance criteria

**AC-1:** WHEN the page loads, THEN the encyclopedia card SHALL display the lore for the initially selected motif.

**AC-2:** WHEN the user selects a different motif, THEN the card heading, region, era, meaning, and etiquette SHALL all update to reflect the newly selected motif.

**AC-3:** WHEN the card is displayed for parang, THEN the etiquette field SHALL mention its *larangan* (restricted) history and its association with the kraton royal family.

**AC-4:** WHEN the card is displayed for truntum, THEN the etiquette field SHALL state its traditional role in Javanese wedding ceremonies as worn by the parents.

**AC-5:** WHEN the card is displayed for sidomukti, THEN the etiquette field SHALL state its use in the Javanese wedding ceremony worn by the bride and groom.

**AC-6:** WHEN the card is displayed for kawung, THEN the meaning field SHALL reference both the aren (sugar palm) and the symbolism of purity and self-control.

**AC-7:** WHEN the card is displayed for mega mendung, THEN the meaning field SHALL mention the Chinese *xiangyun* cloud influence and the coastal (pesisir) origin in Cirebon.

**AC-8:** WHEN the card is displayed for lereng, THEN the etiquette field SHALL note its historical *larangan* variants in the kraton context.

**AC-9:** WHEN the footer note is visible, THEN it SHALL contain text distinguishing algorithmic interpretations from hand-drawn *batik tulis*.

**AC-10:** WHEN `validate_motif` is called via the MCP server for any motif, THEN the `problems` array SHALL be empty if all four lore fields are present and non-empty.

**AC-11:** WHEN `get_motif` is called via the MCP server with a valid motif name, THEN the response SHALL include `region`, `era`, `meaning`, and `etiquette` fields.
