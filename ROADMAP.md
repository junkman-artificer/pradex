# Pradex roadmap

A working plan for making Pradex feel like a real Pokedex for Prado Traveler. Written on 2026-11-16 as a handover, so any assistant (or Ezraek) can pick it up cold.

## How to work on this project

These are standing rules from Ezraek. Follow them before anything else.

1. **Discuss first.** Explain each change and wait for a yes before making it.
2. **One question at a time.**
3. **No em dashes anywhere, and no dashes at all in site text.**
4. **Keep things similar.** Reuse the existing formats and wording before inventing new ones.
5. **Hand written sections belong to Ezraek.** Proofread, fact check, and suggest. Draft only when asked ("spitball").
6. **Never present a farming spot as the best one without checking with Ezraek.** There is no public loot table.
7. **Ezraek commits manually.** Give the PowerShell commands, never run git. Put them on one pasteable line: `git add -A; git commit -m "..."; git push`.
8. **Always re-read a file from disk right before editing it,** keep its line endings (most Markdown here is CRLF, the CSS and JS are LF), and verify the write afterward.
9. **Check every visual change at 360, 390, and 1280 px wide.** No sideways page scrolling on phones.
10. **Use the Oxford comma in lists:** "this, that, and these." Applied across the whole site on 2026-12-08. Official ability text in the ability tables stays exactly as the game writes it.
11. **Capitalize the first word after a bold label,** like "**Where:** The Riverbend Tavern" or "**Draws:** Fatigue keeps building." Applied across the whole site on 2026-12-08.

## The design language

The site is a handheld dex: a red casing (header and footer), a dark screen (the content panel), green readouts for anything the "device" says, and gold for anything Unique.

| Colour | Token | Meaning |
|---|---|---|
| Red `#dc0a2d` | `--pdx-red` | The casing. Header, footer edge, the bar under each page title. |
| Screen green `#7ee08f` | `--pdx-screen` | Device readouts: links, labels, entry numbers, table headers, progress. |
| Gold `#f2c230` | `--pdx-amber` | Unique items, found state, tips. |
| Ink `#12161b` | `--pdx-ink` | Boxes sitting on the screen. |

Stat colours are used the same way everywhere (item card chips, attribute pills, the STR/DEX/INT abbreviations): **STR red, DEX green, INT blue** to match the game, then **Health pink, Mana purple, Barrier teal, Spell Power gold** so they never clash with the attributes. Don't introduce a second scheme.

Type: **Chakra Petch** (`--pdx-readout`) for anything the device "prints" (headings, labels, numbers, pills). Body text stays in the theme font so guides stay easy to read.

Voice: guide pages use Ezraek's casual voice. Reference pages stay short and dex-like.

All of this lives in `docs/stylesheets/extra.css`. The section headed "Pokedex layer 2" holds the components below.

## Component cookbook

**Dex entry header.** Put the number on the H1 and the pills right under it:

```markdown
# Warrior { data-no="01" data-kind="Class" }

<p class="pdx-types"><span class="pdx-type pdx-type--bruiser">Bruiser</span><span class="pdx-tag">Everyone</span></p>
```

- `pdx-type` is a solid colour pill. Role colours: `--bruiser`, `--caster`, `--skirmisher`, `--cleric`, `--support`, `--juggernaut`, `--marksman`. Attribute colours: `--str`, `--dex`, `--int`.
- `pdx-tag` is a quiet outlined pill for facts like availability.
- Numbers in use: Classes 01 to 07, Regions 01 to 05. Two digits everywhere, since no set will reach 100.

**Data plate.** Any `!!! info` box whose list items start with a bold label becomes a label and value table automatically. Keep labels to one or two words so they don't wrap on phones.

**Menu tiles.** Every `<div class="grid cards" markdown>` grid gets the tile style, and the whole tile is clickable. Add `pdx-numbered` to the class list (`grid cards pdx-numbered`) only when the tile numbers match entry numbers, as on the Classes page. Ezraek decided numbers anywhere else are clutter.

**Unique item cards.** The existing `pdx-item` cards, used for every Unique item on the class, Arena and region pages.

**Confidence tags.** Three levels, used everywhere a claim isn't certain. Never write "likely", "seems to" or "hasn't been confirmed" in running text. Use the tag instead:

```html
<span class="pdx-status pdx-status--observed" title="Seen in play or testing. No official source.">Observed</span>
<span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span>
```

- No tag means **Confirmed**: the game or the official site says so.
- **Observed**: seen in play or testing, no official source. Put the tag in front of the sentence.
- **Unconfirmed**: a best guess nobody has tested. In icon tooltips, where HTML can't go, write "Unconfirmed: " in front of the text.
- Both words are defined in the Glossary. Ask Ezraek which level a new claim belongs at.

**Section and label names.** Advice from experience goes under "Field notes" ("Starter notes" on class pages). Data plate labels are short nouns: "Access", "Shares gear with", "Found in".

**Boxes.** Colours carry meaning, so pick the box by meaning: `info` is device data (green), `tip` is advice (gold), `warning` is a mistake to avoid (orange), `??? note` is reserved for Unique item sources (gold edge), `??? abstract` for long reference tables, `??? example` for worked maths, `??? question` for FAQ entries.

## What was done on 2026-11-16

- Screen scanlines and glow, breadcrumbs as a status line, sidebar cursor, footer casing.
- One palette for every admonition and collapsible. "At a glance" boxes became data plates.
- Dex entry headers on all 7 class pages and all 5 region pages.
- Menu tiles (numbered only on the Classes page), readout table headers, glossary entry styling.
- Confidence tags (Observed, Unconfirmed) replaced every hedged phrase. "Tips" sections became "Field notes".
- Site description set to "Field Guide: ONLINE. Accessing all known data on Prado Traveler." It shows in link previews and search results.
- Home page boot screen with counts for classes, regions and professions. These are typed by hand in `docs/index.md`, so update them if a class or region is added.
Nothing in the written guides was changed.

## What was done on 2026-11-17

- **Spellbooks section** (`docs/spellbooks/`), right after Classes in the menu. A landing page with the drop rule, a "Going deeper" tip and a link to the learning steps in First Steps, plus one page per class with every ability on its own row. Traits are left out (they have no spellbook). Each class page ends its Starter notes with a "Need a spellbook?" link.
- **Ability names link to the official ability page** (`pradotraveler.com/abilities/<id>`, opens in a new tab), so descriptions and drop lists stay current without upkeep.
- **Deck data saved** to `data/decks.json` (outside `docs/`, not published): all 84 decks with region, type, level, card counts, common monsters and the 13 deck chains.
- **Maximizing Waystones** written with Ezraek: keep decks small, rune sorting rules, saving VITA as a group, Shrines then Treasures, and two Observed field notes.
- **Crafting data filled:** Smithing and Tailoring attribute ranges, Alchemy and Cooking required levels, and Stormwatch Provisions shop stock (Thundercap, Elderwort, Frost Hide, Frostfern).
- **Uniques section** under Gearing Up: Leveling (every leveling Unique Monster and the two treasure boxes, by region), Endgame (waystone Uniques from the region pages, plus Stormcaller Drake, Icehowl and Zephyra, whose gear stays strong in T5), and Arena (moved off the Arena page, which now links to it). The Leveling and late boss cards were built from the official monster and item pages. The class pages keep their hand picked "Uniques to watch for".
- **Off-hand types:** cards name the real type (Orb, Relic, Shield, Instrument, Quiver) instead of "Off-hand". The official site only says "Offhand", so ask Ezraek when a new one turns up.
- **Arena draws** treated as a loss (Unconfirmed).

## How the spellbook tables are built

Rerun this if the game adds abilities, decks or shop stock.

1. **Drops follow level, not monster.** A spellbook drops from any common monster within 1 level of the ability's required level (the "Spellbook Dropped By" list on each ability page confirms it).
2. **Buy beats farm.** If any shop sells the book ("Manual of ..." on a vendor page), the row says "Buy at <cheapest shop>, <price>". Pricier shops go in the store icon hovertext: `:lucide-store:{ title="Also at <shop> for <price>" }`. Ezraek confirmed spellbooks are always in stock. Sunflower Market sells every class's first two books for 50 copper, each class has a guild shop in Eastern Gate, Westfield Supply Store, Gloomguard Armaments and Gale's Training Yard sell a few more.
3. **Farm spot = highest share of Monster cards,** counting every deck in a chain you must clear first (chains are in `data/decks.json`). Only Adventure and Travel decks count. Current picks by ability level: 2 Pebble Beach, 3 to 4 Whispering Caves, 5 to 6 Old Mill Dungeon, 7 Thieves' Hideout, 8 to 9 Old City Catacombs then The Bone Gallery, 10 to 12 Sunken Crypts, 13 Gloomwood Den, 14 to 16 Goblin Warrens, 17 to 18 Briarstone Keep then The Guard Tower, 19 to 20 Shepherd's Steppes, 21 to 23 Icetooth Peaks, 24 Ravenspire Tower through The Arcanist's Study.
4. **Level 25 books** come from waystones. If the ability page has a Tier box, the row says "Farm in T3+ waystones" (the Tier is a minimum). Untiered ones say "Farm in any waystone".
5. **The tables stay about the spellbook only.** No leveling advice in the rows (Ezraek's call); the landing page tip covers Venture Deeper.

## Next steps, in order

### 1. Finish what is half built

Nothing right now.

### On hold until Season 10

Dylan (the developer) acknowledged Pradex on 2026-11-20 and asked us to wait for the Season 10 release before making too many changes, since significant parts of the game are changing. Until S10 drops, keep edits small (fixes and confirmed facts) and use the time to plan the sections below. Once it lands, recheck every page against the new season before adding anything new. Season 10 dropped by 2026-12-08 and added quests, so the recheck of older pages is still to do. As of 2026-12-09 the Season 10 rebuild of the world only goes up to just before Gloomhaven, so later regions may still change. Known recheck items: the Tailoring page says Highland Fleece only drops in the Shepherd's Steppes double-decker, but Season 10 has no double-deckers; the Economy page says the Trading Post unlocks at Eastern Gate, but Sweetwater now has one. To do: a Sweetwater Market entry (the long row of stalls in Meadowshire, with skillbooks for sale, the first Trading Post, and more). Ezraek is getting screenshots.

### 2. Extend the dex pattern to the pages that are already entries

Each of these is a set of like things, which is exactly what entry numbers and pills are for. Do one set at a time and show Ezraek a screenshot before doing the rest.

- ~~**Professions.**~~ Dropped (Ezraek): dex headers on the crafting pages added nothing.
- [x] **Status effects.** Done 2026-11-17: a colored type pill under each status (`pdx-type--dot`, `--debuff`, `--cc`, `--buff`), and the Type line came out of the data plates. Ezraek turned down extra tags for Stacks and Immunity since the plate already says it.
- ~~**Class tiles.**~~ Dropped 2026-11-17 (Ezraek): role pills on the tiles only repeated the text already there.
- ~~**Region table.**~~ Dropped 2026-11-17 (Ezraek): attribute pills added nothing a five row table needs.

### 3. New dex features, biggest payoff first

- ~~**Monster Dex.**~~ Covered better by the Uniques pages (Leveling, Endgame, Arena) and the monster cards on each region page.
- ~~**Ability Dex.**~~ Covered better by the Spellbooks pages, which list every ability per class and link to the official ability page.
- [x] **A real "entry not found" page.** Done 2026-11-17: `overrides/404.html` ("Unknown No. ??", link home), with `custom_dir` on in `zensical.toml`. Locally it only looks right when served under `/pradex/`.
- [x] **What's Changed.** Filled in 2026-11-17, newest first, player-facing changes only. Add a dated entry when something notable ships.

### Parked: the Unique Dex tracker

A "Found?" toggle on every Unique item card plus a checklist page with a progress bar was built and then removed on 2026-11-16. It could only save progress in one browser, and Ezraek's call is that it needs real storage and accounts to be worth having. Don't rebuild it on browser storage. Revisit only if the site ever gets sign in or a hosted database.

### 4. Content still waiting on Ezraek

Placeholders left in the site, to fill by spitballing one section at a time:

- Parties: Building a Team (Ezraek is reworking the layout), Synergies folded into Building a Team as "Combos worth knowing" (Mana Loop, Deep Freeze, Dodge Tank, Spell Storm); review at the end whether it stays, formation tips on Combat.
- In game checks: shop caps, ongoing. Tooltips without a known cap say "Sold at <shop>" (Alembics & Infusions, plus Moonmoss, Dreamshade and Frostfern at Stormwatch Provisions); every shop rotates its stock, so add caps as screenshots come in, Magic, Spirit and Mystic essence costs for imbuing Gloomhaven gear, Arena draw rating, whether Blind and Dazzle add up (both can be on one enemy; seen 2026-11-17), Alchemy +1 and +2 quality, whether Moonlight Rhapsody's mana discount applies to every spell or only spells with a matching tag (Ezraek is getting a video).
- Idea on hold until that video: a Bard variant of the Mana Loop on Building a Team. If the Bard keeps Rhapsody up permanently (back within its 5 seconds, through Ability Haste from songs and Virtuoso plus Ability Speed), Prayer of Healing III and IV and Arcane Infusion II and III cost less than the mana they give back, so Bard + Priest or Bard + Magician can loop without the other caster. Also unknown: whether Prayer and Infusion refill the caster too. Not on the site yet, by Ezraek's call.

### Ideas for after Season 10

- **Collapsible screenshots** in spots that can confuse new players, so they can match the guide to what's on screen. Suggested by a reader, whose example was Gems versus Crystals: the in game names are clear, but players new to RPGs may not know which is which without seeing them. Use a collapsible box so pages stay short. Crop out anything personal (names, notifications, chat) before a screenshot goes in.
- **Time Capsule section** for things tied to one season that won't come back, like Season achievements, so the history isn't lost when the season ends.

### 5. Known rough edges

None right now. Every page was checked at 360, 390 and 1280 px on 2026-11-16 with nothing scrolling sideways. Keep it that way: wrap any new wide table in `<div class="pdx-compact" markdown>` (use `pdx-compact pdx-dense` for four or more columns, which shrinks the text a little on phones), and show Unique items as `pdx-item` cards, never as table rows.

## Reading the official site

pradotraveler.com is a Next.js app, so plain fetches return an empty shell. Open it in a real browser tab and read `document.body.innerText`. Useful paths: `/classes/WAR` (and MAG, THF, PST, BRD, BLO, RNG), `/abilities/<id>` (Tier box and "Spellbook Dropped By"), `/decks`, `/decks/<id>` (card counts, monsters, "Connected Decks"), `/monsters`, `/locations/<id>` and `/vendors/<id>` (shop stock and prices). To move between pages without a fresh approval each time, use `window.next.router.push(path)` in the open tab. Calling the backend API directly is blocked, so read pages instead. Loot tables are on each monster's page. Two leveling monsters (Silverhorn Stag, Old Briar Lord) list no loot.

## Testing a change

```powershell
zensical serve
```

Then check the page at phone width in the browser's device toolbar. Before handing back: the build prints "No issues found" and nothing scrolls sideways at 360 px.

## Needs Proof

`docs/reference/needs-proof.md` lists every Unconfirmed claim on the site. Whenever an Unconfirmed tag is added or cleared, update that table in the same change so it never drifts. Observed items stay off it. Leatherworking attributes came from in-game screenshots on 2026-11-17; every piece in a tier shares one range, so the 8 recipes nobody had found yet use their tier's range too.

## Rune Combinations

`docs/waystones/runes.md` lists all 84 three-rune combinations. Source: Ezraek's Rune Gap Check spreadsheet (Waystone Forge recipes checked against the community runecrafting site). Flower + Mask + Night was crafted in game by Ezraek, so it carries no tag. The 5 High priority combos were crafted too, but are now cursed (see below). The 17 Medium priority combos use the Waystone Forge pick. Ezraek has since crafted 7 of them (City + City + Mud, City + Mask + Mud, City + Mud + Night, Flower + City + City, Flower + City + Mask, Flower + Flower + City, River + City + Mud), all matching, so those lost the tag. The other 10 stay tagged Observed until crafted. Song + Mask + Mud has made both Gloomwood Depths and Outer Wards of the Old City (2026-11-23), so Ezraek ruled it and the other four High priority combos cursed (Flower + Mask + Mud, River + Mask + Mud, River + Mask + Night, Song + City + Night: one rune from each group, no pair, no recipe on the community site). All five are left out of every list and named in a warning box instead. The page no longer links out to the runecrafting site; readers should find it all here.

## Tools

`docs/tools/` is for things that run on Pradex itself, starting with the Mana Calculator (`tools/mana-calculator.md`, logic in `docs/javascripts/mana-calc.js`, ability data in `docs/javascripts/pdx-abilities.js`, generated from `data/abilities.tsv` by `tools/gen-abilities.py`; rerun it after every change to the TSV). Season 10 (2026-12-14): the calculator counts fights, not cards (the world is open now, Ezraek's call), and a good build lasts at least 15 fights before running out of mana (Ezraek's bar, shown under the result). Haste is a percentage per the official Season 10 post: sources add up to a 200% cap, the same ability never adds to itself, Performance adds 3% per point to song Haste, Virtuoso is 3% All Haste per Performance for 3 seconds on every mana spend, and gear Ability and All Haste count as always-on Haste. Still a guess: that the weapon speed on the stats screen already includes gear Weapon Haste. Ability text, Ranger costs, and the rest of `data/abilities.tsv` were re-read from pradotraveler.com/classes on 2026-12-14. Outside sites and community tools stay in Reference > Resources, so the two lists never overlap. Every new tool gets a card on the Tools page.

## Quests

`docs/quests/` holds the Season 10 quests, grouped by region and then by the person who gives them: `quests/index.md` (how quests work), `quests/<region>/index.md` (who's who, quest order, places to know) and one page per NPC with each quest in order. Pebble Beach counts as Sweetwater (Ezraek's call, 2026-12-08). The Sweetwater page has a "Quest list" grouped by person (no fixed order, by Ezraek's call 2026-12-08). Once a region is fully mapped, look for overlaps and add a short "Route tips" box (example: grab Toby's Frogs in the Pond before heading up the creek to Pell, since you fight frogs on the way). Source: Ezraek's screenshots in OneDrive `Pictures/Pradex_Quest_Log/Upload N` (read only; only the cropped, marked-up picks in the galleries are copied into the project, see Screenshot galleries below). Upload 1 covered Marvin, Bram, Hilda, Pell and Toby. Upload 2 (2026-12-09) finished Frogs in the Pond and Soup for Edith, added Toby's A Balm for the Road and Water from a Living Spring, Edith's Tending the Graves, and Pell's A Letter Home, and opened a Westfield region (Bess, Silas, and Mrs. Berry at The Hayloft, who had no quest yet). Westfield (Bess, Silas, Jem) was hidden in `drafts/` while it was being mapped and went live on 2026-12-11 once Upload 4 finished Jem's The Miller's Vault, which is turned in to Edith back in Sweetwater, not to Jem. Bess and Silas have no more quests (Ezraek, 2026-12-10). Rockrose Hills (Upload 6, 2026-12-13) was hidden in `drafts/quests/rockrose-hills/` while it was being mapped: Dougal, Petra, Garrick, and Orrin, 8 quests, with the town of Anvil Top and the Redlode Mines (Ezraek picked the region name over Anvil Top because Dougal and Orrin are outside town). Its gallery pictures sit in `drafts/screens/rockrose-hills/` with their marks in `drafts/screens/rockrose-hills-marks.json`; at publish, move the pages to `docs/quests/rockrose-hills/`, the pictures to `docs/assets/screens/rockrose-hills/`, merge the marks into `tools/screens/marks.json`, and add the nav block. Upload 7 (2026-12-14) repeated most of Upload 6 (57 exact copies and 12 smaller re-saves, skipped) and added Amos (goatherd, 2 quests), Garrick's More Where That Came From turn-in (the bars are "taken from a bandit") and his The Maker's Mark (to Aldous, just inside the Eastern Gate of the Old City), and 2 of Petra's 5 Road Posts. Jackals spawn anywhere around Amos's fold, and any bandit (hills or Crude Hideout) can drop an Old Bronze Bar (Ezraek, 2026-12-14). Upload 8 (2026-12-15) finished Lighting the Way (all 5 Road Posts), The Maker's Mark (Aldous, The Old City · 38, 48), and Aldous's Closed by Order (asked Brother Edmund at the Sanctum, turned in to Garrick), and started Garrick's The Old Furnace (Old Copper Works, west of town across the white sand), which Ezraek expects to be the last Rockrose quest. Upload 9 (2026-12-16) finished The Old Furnace (Mine Entrance at Rockrose Hills · 25, 54, turned in to Orrin in The Old Copper Works · 61, 60) and opened Orrin's Picks (5 Redlode Picks: Old Copper Works 61, 46 and 55, 43, then Thieves' Hideout 52, 52, 46, 44, and 39, 53, through the passage at Old Copper Works 51, 45) and Voices Below (investigate the Thieves' Hideout, 250 EXP). Party warning (Ezraek, 2026-12-15): bars don't drop for everyone in the same fight, so party members can get out of sync before the Thieves' Hideout; on Garrick's and Orrin's pages. Upload 10 (2026-12-17) finished Orrin's Picks and Voices Below (through the Thieves' Hideout into the Old City Catacombs, Gate Lever at The Old City · 39, 22, turned in to Brother Edmund at the Sanctum, The Old City · 37, 31). Rockrose Hills is fully mapped (Ezraek, 2026-12-18). Old City added Brother Edmund (Grave Goods, Incense for the Dead, Laid to Rest with the Masked Revenant Lv 11), Sabine's Under the South Wall, and Tavian (harbour master, The West Quay · 26, 48; Short on the Tally), and is fully mapped too (Ezraek, 2026-12-18). Rockrose Hills and the Old City went live on 2026-12-18. The game's new zoomed-out map draws the West Quay and the Burrows inside the Old City, so Tavian's Back to the Quay (the Lanes and the Burrows, leading into the Sewers) and the quests after it go on new Old City pages, not a new region (Ezraek, 2026-12-18); until then it's only previewed on Tavian's page. Draft new Old City pages in `drafts/quests/old-city/` the same way and move them in when done. Route pictures added 2026-12-18 from shots loose in the quest log folder: the road from Garrick to Aldous on The Maker's Mark (Eastern Gate labeled "Entrance to the Old City"), and Tavian's Getting there now starts at the Lantern Inn (The Old City · 49, 40). Straight dashed lines are fine where no shot shows the route (Ezraek). Upload 11 (2026-12-19) went live the same day except the sewers (Ezraek: go live minus the Sewer): Tavian's Back to the Quay (Harbour Crates at The Lanes 33, 63, 32, 57, 42, 69, and 40, 62; 125 EXP and 5 silver), Nib (Crimson Hand messenger, The West Quay 25, 51; Sent For, 100 EXP, turned in to Varro), and Varro (Varro's Tower Level 2 51, 47, door at The Lanes 37, 64; Bad for Business, defeat Malco Lv 12 in the Rust Quarter, 150 EXP, Malco gives 100 EXP; Boor stands in the tower with nothing to discuss). The South Gate Lever (The Old City 52, 58) opens the south gate and has no quest tag. Upload 12 (2026-12-19, Ezraek's last questing upload for now) finished the Old City and went live the same day: the Keeper's Logbook (its own page so the boss isn't spoiled, Ezraek's call; full objectives are fine) gives Beneath the Waters (sluice levers at Old City Sewers 40, 58, 38, 36, and 52, 56, handle at 63, 54, stairs down at 50, 50 into the Buried Sea, cavern at The Buried Sea 48, 34 into Relic's Rest, Calypthia the Guardian Nereid Lv 13, 300 EXP plus 100 from the fight), and Calypthia (Relic's Rest 50, 46) gives Heart of the Spring (rowboat at The Buried Sea 51, 44 to Smuggler's Cove, Varro and Boor the Butcher Lv 13 at a dock in Rockrose Hills 34, 85, relic at 35, 84, back by the cave at Rockrose Hills 21, 79 and the rowboat at Smuggler's Cove 52, 48, Empty Pedestal at Relic's Rest 50, 48; 500 EXP, choose Nereid's Crown, Cuirass of the Deep Warden, or Seal of the Deep Warden, and the Selbinan Compass, which unlocks support classes at any inn). Shortcut home: Tomb Lever at The Buried Sea 35, 35 (Tomb of the Fathers) drains the tombs, stairs up at 35, 22 into the Old City Catacombs. Support classes are the old subclasses; the site now says "support class" everywhere (Ezraek, 2026-12-19), keeping the old #subclasses and #subclass-level anchors so links still work. Only history (the changelog and "before Season 10" notes) still says subclass. The Selbinan Compass from Heart of the Spring now unlocks them. The shots from 2026-12-18 that were loose in the quest log folder (Garrick to Aldous route, Lantern Inn) were removed from the folder, so their marks.json entries point at files that no longer exist; the rendered pictures are fine. Rockrose Hills is done, shops included (Ezraek, 2026-12-19: Redlode seam spots and the pickaxe question are dropped).  Spellbooks section is still pre Season 10 (old shops, deck farming, VITA); in Season 10 the Old City's Sanctum (Priest, Monk), Academy (Magician), Brotherhood of Steel (Warrior, Ranger), and Crooked Fiddle (Thief, Bard) sell skillbooks at 1 or 4 silver. Rebuild it later from screenshots of each shop's book list (Ezraek, 2026-12-18: quests first). Screenshot pass after all quests are mapped (Ezraek, 2026-12-18): use the game's new zoom-out mode to redo route pictures where the walk isn't shown. First on the list: the walk inside the Old Copper Works from the Mine Entrance to Orrin (The Old Furnace, Orrin's Picks), which no current shot covers. Amos's "Ask about the river" is a talk with no quest (boats going down the river at night without a lamp, landing below the bend), on his page. The route in is Upload 6's first Dougal shot (the road south from The Hayloft), now drawn as a dashed path (Ezraek, 2026-12-15). Old City (Upload 8) was hidden in `drafts/quests/old-city/` (pictures in `drafts/screens/old-city/`, marks in `drafts/screens/old-city-marks.json`): Sabine (market stall 49, 36; Sabine's Notes) and Aldous (Closed by Order), with the inns, shops, wells, and Sanctum in Places to know. Toby's Water for Sabine on the live Sweetwater page now shows where Sabine is. Setting your Hearth at The Hayloft is how players move on from Sweetwater (Ezraek, 2026-12-11); it isn't a shortcut. Toby's Water for Sabine is picked up at level 6 and turned in to Sabine at her apothecary in the Old City; where she is is still open. Sweetwater is fully mapped for questing as of 2026-12-09 (only Water for Sabine is left, and it sends you two regions away). Meadowbloom needs a sickle (free Copper Sickle from Pell's Errand, or 90 copper from Toby); that note lives on Toby's and Edith's pages. A Route tips box was tried and removed (2026-12-09, Ezraek felt the tips weren't worth it); only add one for a route that really saves time. Pell's A Letter Home unlocks after Soup for Edith is turned in (checked with the developer). Season 10 changed Alchemy (the lab shows 73 recipes, with new ones like Meadowshire Balm, Brookmint Tea, and Chub Oil), so the Alchemy page needs a full recheck. Still open: Soup for Edith (Edith's cottage across the river by the old graveyard) and Frogs in the Pond (frog locations), both marked "Still being mapped". Manual of Closed Fist is the Monk's (new Season 10 class, /classes/MNK); the Monk has a class page (2026-12-08) but no Spellbooks page or Mana Calculator data yet. Rewards on the potions (Nimbleweed Tonic +4 DEX at Lv 3) differ from the Alchemy page (+3 Dexterity), so Alchemy may need a Season 10 check. Coordinates show a screenshot on hover (PC) or tap (phone) via docs/javascripts/pdx-locshot.js: a picture on the same page whose caption ends with the same coordinates, else the site-wide index docs/javascripts/pdx-locshots.js, which `python tools/gen-locshots.py` rebuilds from every gallery caption (rerun it whenever pictures or captions change). A pill can name its own picture with data-shot (path relative to the page URL) and data-shot-caption, as the Shops pages do. Map coordinates are written as `<span class="pdx-loc">Area · x, y</span>`, a green pill with a pin (Ezraek picked it over plain text on 2026-12-08, since plain green reads like a link).

## Rune recipes

Region pages list the exact rune combinations for each waystone, copied from the Runes page, never a general rule like "any two Mud or Night runes, plus any rune". General rules break whenever a more specific recipe wins (City + Mud + Night makes The Pit of Hands, not Gloomwood Depths), and there were 15 such exceptions (Ezraek, 2026-12-12). When the Runes page changes, update the region pages to match.

## Screenshot galleries

Added 2026-12-11 (Ezraek's idea, after players said screenshots helped them most). Every quest section ends with a closed "Screenshots, Season 10" dropdown, and every NPC page has a "Getting there, Season 10" dropdown right under At a glance, showing where to find that person. Markup: a `??? example` block holding `<div class="pdx-gallery" markdown>` with plain Markdown images, each ending in `{ loading=lazy }` so nothing downloads until the dropdown opens. The alt text becomes the caption. `extra.js` turns each image into a captioned thumbnail and adds the full screen viewer (swipe, arrow keys, Esc); `extra.css` has the `.pdx-gallery` and `.pdx-lb` styles (3 across on phones). Pictures live in `docs/assets/screens/<region>/<npc>/<quest>-N.webp`, 720 px wide WebP, with the status bar, side margin, and bottom menu cropped off. They're made by `tools/screens/annotate.py` from `tools/screens/marks.json`, which lists every picture's source screenshot and marks; to change a mark or redo a picture, edit `marks.json` and rerun the script. Mark style (Ezraek, 2026-12-11): a gold ring or box around what matters, plus a dark tag with gold text only when the game itself doesn't already name it (no "Tap Light" or "Burn 5 sacks" style labels). Route pictures also get a dashed walking line along the roads (a `path` mark in `marks.json`, a list of points); when one picture shows two routes, the second is drawn in light blue (`"color": "alt"`) so they're easy to tell apart (Ezraek, 2026-12-11). Labels name places, not people ("Cave mouth", "Stilt House", "Bess's farm"), since people move once their quests are done (Ezraek, 2026-12-11). Voice (Ezraek, 2026-12-11): each quest's opening story paragraph keeps a little of the game's own dialogue flavor; the Objective, Where, Rewards lines and tip boxes use the site's plain, practical voice. Captions stay short and plain ("A sack of tainted grain"), with no coordinates for things there are several of. Check every picture for Ezraek's name before adding it. Bess's Getting there walks the road from the Riverbend Tavern in three shots, then the shortcut from The Hayloft in Flaxton (Ezraek, 2026-12-11: stay on the road, don't take the small bridge south). Upload 4 (2026-12-11) also holds the rest of The Miller's Vault and Water for Sabine. Screenshots sent in chat rather than the quest log go in `Pradex_Quest_Log/Upload 4` so `marks.json` can find them. Sweetwater quest givers got step by step routes from the Riverbend Tavern (or Bram's watchtower, for Hilda) on 2026-12-11, from map shots in `Upload 5`. Pell's route names its two creek crossings Stepping Stones 1 and 2 (Ezraek's call). Jem's route starts at The Hayloft. Silas has three: from the Riverbend Tavern through the market, and from The Hayloft either over the bridge and down the road around, or south across the Stepping Stones (Ezraek, 2026-12-11). Region tags count the quests a region's own people give, so Pell's A Letter Home counts for Sweetwater, not Westfield.

## All abilities dropdowns

Each class page has an "All <Class> abilities" dropdown between Overview and Priorities, listing every rank of every ability (Traits included) with what it does. The "What the <Class> unlocks by level 12" dropdown under As a subclass stays separate on purpose. Source: the official class pages (/classes/WAR etc. list every rank), pulled 2026-11-18 and checked character for character against the live site. The raw data, including mana cost and cooldown, lives in `data/abilities.tsv` (not published), so ability questions can be answered from the repo. Text formatting matches the subclass tables: ".0" dropped, a full stop at the end, and small typo fixes ("is will", "damage each" said twice, "2 second").
