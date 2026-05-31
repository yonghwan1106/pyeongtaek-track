# PT-Track Image Prompts

This file is the source of truth for the seven GPT Image 2.0 assets used by the PT-Track prototype.

Common production rules:
- Model path: built-in image generation, GPT Image 2.0 quality target.
- Final workspace size: `2048x1152` PNG for every asset.
- Destination: `public/pt-track-images/`.
- Korean text must be short, exact, sharp, and readable.
- Do not add logos, watermarks, personal data, dates, names, or extra Korean copy beyond the text listed for each image.
- Keep the visual style consistent: premium Korean civic-tech dashboard, public-sector trust, polished UI, restrained purple plus lime accent, crisp white surfaces, and clear data hierarchy.

## 01_hero_policy_flow.png

Use case: `infographic-diagram`

Asset type: website hero background

Revision note: the first hero output was too visually busy behind the live headline. Use the v2 prompt below for the active site asset.

Active filename: `01_hero_policy_flow_v2.png`

Prompt:

Create a wide 16:9 premium public-sector hero background for a Korean civic tech prototype. The image must be calm and spacious, not busy. Keep the left 55% as a clean deep violet-to-ink empty gradient with no readable text, no UI cards, and no bright objects, so live website headline text can sit over it. Put the main visual only on the right 45%: a simplified glass dashboard, a few soft timeline nodes, one subtle chart, and a restrained city council chamber hint. Use large quiet shapes and soft depth, not many small details.

Text: no in-image text at all. The website HTML will provide all Korean copy.

Style/medium: realistic polished UI illustration, high-end Korean civic technology, deep violet civic trust tones, subtle lime accent highlights, premium but quiet.

Constraints: no readable text, no Hangul, no English, no numbers, no fake official logo, no watermark, no tiny UI labels, no clutter, no many arrows. Left side must remain calm and usable for overlaid headline text.

## 02_before_after_board.png

Use case: `infographic-diagram`

Asset type: homepage before/after comparison visual

Prompt:

Create a wide 16:9 split-screen infographic comparing an old citizen request bulletin board with the improved PT-Track tracking model. Left side: muted, flat, old-style list board that ends after a reply. Right side: modern dashboard with visible stages, status chips, and policy-tracking cards. Make the contrast clear and persuasive, suitable for a Korean policy proposal website.

Text (verbatim, exact Hangul and punctuation only):
- "현행 게시판"
- "답변 후 종료"
- "PT-Track"
- "처리단계 공개"

Style/medium: polished Korean civic-tech infographic, clean UI, public-sector trust, subtle purple and lime accent.

Constraints: short Korean labels only, no paragraphs, no extra text, no fake official logo, no watermark. Hangul must be readable at web size.

## 03_lifecycle_7steps.png

Use case: `infographic-diagram`

Asset type: homepage lifecycle workflow visual

Prompt:

Create a wide 16:9 polished civic workflow infographic showing the seven-step lifecycle of a citizen proposal becoming a tracked policy item. Use seven connected nodes with clear icons and directional arrows, arranged in a balanced left-to-right flow over a clean dashboard-like background.

Text (verbatim, exact Hangul only):
- "접수"
- "분류"
- "소관검토"
- "집행부협의"
- "의정연계"
- "결과공개"
- "사후점검"

Style/medium: high-quality public-sector UI infographic, Korean civic technology, crisp labels, purple trust palette with lime progress accents.

Constraints: all seven labels must appear exactly once and be legible. No extra text, no watermark, no fake logo, no tiny paragraphs.

## 04_pyeongtaek_issue_map.png

Use case: `infographic-diagram`

Asset type: homepage repeated-issue and regional-cluster visual

Prompt:

Create a wide 16:9 schematic regional issue-map visual inspired by Pyeongtaek, not an official map. Show several abstract regional zones with issue pins flowing into a structured dashboard side panel. The image should communicate that repeated local issues become policy clusters and council action data.

Text (verbatim, exact Hangul only):
- "교통"
- "도시개발"
- "환경"
- "평택항"
- "청년"

Style/medium: polished civic data visualization, schematic map, dashboard panel, clean public-sector design, restrained purple tones with lime and emerald issue markers.

Constraints: not an official map, avoid real boundary accuracy claims, use only the five labels above, no extra text, no watermark, no fake logo.

## 05_quarterly_report_cover.png

Use case: `productivity-visual`

Asset type: quarterly report cover visual

Prompt:

Create a wide 16:9 official Korean policy report cover visual for a civic proposal dashboard. Show a refined report cover with dashboard charts, public accountability graphics, and clean civic design. It should feel credible enough for a city council quarterly report, not like an advertisement.

Text (verbatim, exact Hangul and number only):
- "2026년 2분기 시민제안 정책보고서"

Style/medium: official report cover, polished Korean typography, chart overlays, civic trust, premium but restrained.

Constraints: use exactly the title above and no other text. No author names, no extra dates, no fake official seal, no watermark.

## 06_submit_classification_preview.png

Use case: `ui-mockup`

Asset type: submit page classification preview visual

Prompt:

Create a wide 16:9 polished UI mockup showing a Korean citizen proposal form being transformed into structured policy data. Include simple form fields, selected chips, an arrow, and a clean data card that implies committee routing. Use a modern civic dashboard style.

Text (verbatim, exact Hangul only):
- "분류 미리보기"
- "정책 데이터화"
- "소관 상임위원회"

Style/medium: high-fidelity Korean web UI mockup, clear chips and cards, public-sector trustworthy design, purple and lime accents.

Constraints: no personal data, no names, no phone numbers, no extra text, no watermark. Hangul labels must be sharp.

## 07_detail_tracking_panel.png

Use case: `ui-mockup`

Asset type: proposal detail tracking visual

Prompt:

Create a wide 16:9 serious public-sector UI mockup showing one citizen proposal detail page with a timeline and linked city council action tags. The image should communicate that a single proposal can connect to ordinance review, budget review, and administrative audit.

Text (verbatim, exact Hangul only):
- "조례검토"
- "예산심사"
- "행정사무감사"
- "현재 단계"

Style/medium: polished Korean civic-tech interface, timeline plus council-action chips, clean dashboard, restrained purple civic trust palette with lime progress highlights.

Constraints: use only the four labels above, no clutter, no personal data, no fake official logo, no watermark, no tiny paragraphs.
