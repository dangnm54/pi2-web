# Mock-up design spec v3 · Realistic (LOCKED, 30 Dec 2026) · live on the site

## Read this first
- A text description alone will NOT make any image AI redraw the exact same picture. To keep it identical: attach the master image(s) as the reference / input image, paste the matching section below as the prompt, and ask for an edit, not a new image.
- For new colours, do not regenerate. Use the ready files in assets/gift/ (box-<lid>-<ribbon>.webp, bar-<box>-<ribbon>.webp).
- Tag words and the bar wrapper are NOT painted into those files; the page draws them on top. master-*.png show them composited.

| Attach | File |
|---|---|
| Box master (cream lid, red ribbon, "Happy birthday!") | pi2-design/master-box.png |
| Bar master (red box, cream ribbon, Bến Tre, "Happy birthday!") | pi2-design/master-bar.png |
| Real wrappers (copy exactly, never let the AI invent them) | assets/ben-tre.webp, lam-dong.webp, dak-lak.webp, tien-giang.webp, dong-nai.webp, ba-ria.webp |

Coordinates below are x,y in pixels from the top left of the base canvas (approximate, +/- 10 px).

## Shared colours (RGB)
| Name | Box / lid | Ribbon |
|---|---|---|
| Navy | 40,50,104 | 44,56,122 |
| Red | 172,40,34 | 200,38,30 |
| Green | 36,102,62 | 48,128,70 |
| Cream | 246,228,188 | 240,224,186 |
| Gold | - | 224,160,28 |

## A. Box mock-up (open 6-bar gift box) · 1060 × 888
Prompt:
> Realistic product illustration with soft painted shading and fine gold line art. An open rectangular chocolate gift box seen from the front and slightly above, turned so its front edge rises to the right. Warm studio light from the upper left, soft shadows, blurred warm tan background with a few dark green leaves at the left edge, pale stone table.

| Element | Where (x,y) | Description |
|---|---|---|
| Lid | corners about 33,108 · 727,13 · 822,322 · 130,550 | Stands open behind the tray, leaning back, thin visible side edge at left. Matte paper in the LID colour, including its thin top and side edges (no pale or white line) |
| Lid art | four corners | Large hand-drawn cacao leaves, gold outline with veins (236,170,48) |
| Plate | 335-533 × 165-270 | Dark octagon with gold border: "MAROU" large, "FAISEURS DE CHOCOLAT" small |
| Lid text | centre 462,310 and 466,340 | "DÉCOUVERTE VIETNAM" then "SÉLECTION D’ORIGINES", condensed capitals, rising slightly to the right. Ink: cream box 196,122,28 then 96,48,18; other colours 250,226,166 |
| Tray | front 296,874 to 1025,766; left corner 191,431 | Dark chocolate brown sides with gold cacao-leaf drawings, thin gold rim, near-black liner (36,21,13). Never changes colour |
| Bars | inside the tray | Six real wrappers, equal width, tilted left, small dark gaps. Left to right: Bến Tre, Lâm Đồng, Đắk Lắk, Tiền Giang, Đồng Nai, Bà Rịa |
| Bow | 618-1002 × 239-496, knot 809,344 | Glossy satin, two loops and two tails, over lid and tray. RIBBON colour only |
| Gift tag | 807-1014 × 380-592 | Cream luggage tag, eyelet at top left, tilted about 18° anticlockwise |
| Tag text | centre 908,496 | Patrick Hand, dark brown (58,26,18), 44 px (35 px when the words have 12+ characters), rotated 18° anticlockwise, two lines, clear margin all round |
| Cacao pod | 26-235 × 718-848 | Yellow-orange pod cut open showing pale beans, green leaves |
| Chocolate | 866-1044 × 787-870 | Small dark-milk squares |

## B. Bar mock-up (one bar + wrapped box) · 1212 × 1188
Prompt:
> Realistic product illustration with soft painted shading. A single chocolate bar stands on the left, slightly leaning, in front of an upright wrapped gift box on the right. Two chocolate squares in the front. Plain seamless warm cream background (252,235,218), soft light from the upper left, soft contact shadows.

| Element | Where (x,y) | Description |
|---|---|---|
| Bar body | corners 8,112 · 518,45 · 655,978 · 172,1052 | Brown (82,45,25), shows as an edge around the wrapper on left, top and bottom. No blue or any box colour |
| Wrapper | corners 39,123 · 507,63 · 654,960 · 186,1020 | One real Marou wrapper, undistorted apart from the lean, soft highlight left, slight shade right |
| Gift box | 546,8 · 1176,44 · 1108,960 · 650,950 | Matte paper in the BOX colour, including the narrow right side and the full top right corner |
| Box art | four corners | Gold hand-drawn cacao leaf sprigs: top left 565-722 × 48-162, top right 975-1145 × 48-208, bottom left 625-775 × 705-845, bottom right 950-1110 × 655-830. Gold 232,170,60 (198,138,38 on cream) |
| Logo | centre x 812, y 630-750 | Curved "MAISON", then "VIETNAM" in bold condensed capitals (cap height about 24 px, clearly readable), then large "MAROU". Ink 240,184,88, VIETNAM slightly lighter 255,214,122 (dark brown on a cream box) |
| Ribbon | band y 205-335; knot 820,230 | Flat satin band across the box with stitched edges, two-loop bow (600-1030 × 78-270), long tail down to 605,560. RIBBON colour only, including the bow centre, the small gaps beside the knot and the whole tail end (no cream or white patches) |
| Gift tag | 838-1108 × 285-610, eyelet 912,336 | Cream tag hung from the knot to the right, gold eyelet, tilted about 22° anticlockwise |
| Tag text | centre 966,474 | Same handwriting as A, 51 px (41 px when 12+ characters), rotated 22° anticlockwise |
| Chocolate | 668-932 × 1000-1130 and 878-1160 × 912-1120 | Two dark squares with a pressed cross pattern. Colour never changes |

## Words
- Tag: "All the best!", "Happy birthday!", "Much love!" (Vietnamese: "Chúc mọi điều tốt đẹp!", "Sinh nhật vui vẻ!", "Thương mến!")

## Where it is used
- Site: step 4 Personalise, step 5 Preview, step 6 Confirm, order-confirmed screen. Drawn by mockArt in app.js

## Never
- Change the camera angle, layout, fonts, tray, wrappers or chocolate when changing a colour
- Invent or redraw wrapper art or MAROU lettering
- Let box colour tint the chocolate, the bar edge or the ribbon
- Let tag text touch the tag edge

## Versions
- v3 (30 Dec 2026, 15:56): now the only style (B "clean drawn" removed) and live on the site. Locked: art style, box lid colour, box ribbon, box tag, bar ribbon, bar tag, chocolate bar. Not yet marked locked: bar box colour.
- Change a locked item only after approval; then raise the version number.

Note: AI-assisted artwork built from reference images and Marou product photos. Student concept; check rights before public hosting.
