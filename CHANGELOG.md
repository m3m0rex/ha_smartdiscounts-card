# Changelog

## [1.6.0] – 2026-12-30

### Added
- **Dutch (Nederlands)**: the card and its editor are available in Dutch when Home Assistant runs in Dutch.

### Fixed
- With many stores the line at the top no longer makes the page wider than the screen; it wraps now.

## [1.5.1] – 2026-12-16

### Changed
- **No fixed watch list products in the card editor when SmartLists is installed**.
  "Watch list: products" was a second way to a common list next to the shared watch lists and quickly led to
  duplicates. The editor now points to 👥 in the card instead. A card that still has such products offers
  **Move to a shared watch list**: it creates a watch list for everyone in the household with them and empties the
  field. Without SmartLists the field stays, and `watch:` in YAML keeps working.

## [1.5.0] – 2026-12-15

### Added
- **Share a watch list** (feature request #3, needs SmartLists 4.3). 👥 next to a watch list shares it with
  everyone in the household or with chosen people. They see it with 👥 and the name of the person who shared it,
  can add and remove products and get notified about offers at their own targets.
  - Shared with you: **Keep** or **Hide** the first time; afterwards switch its notifications off or hide it.
  - Hidden lists appear under "Hidden lists" with **Bring back**.
  - A shared list you kept can be your standard list (★).
  - Your own shared lists show who they are shared with and who hid them.
- **Prices with a customer card** (e.g. Kaufland Card, field `xtra_price`) are shown as "💳 0,99 € with card" and,
  with "I use bonus programmes", count when comparing prices.

### Changed
- **Watch list buttons use the same icons everywhere** instead of emoji, which every system draws differently.
- **Fields and selects are readable in every theme**, also when the theme sets no secondary background colour.

## [1.4.0] – 2026-12-15

### Changed
- **＋/− on a combined SmartLists list only changes your own entry.** The counter shows your own amount, and ＋/− never
  touches the same product on another person's list (before, − could remove it there too, especially with
  `mine_only: true`).
- **Works better without SmartLists**, on any to-do list – tested with Home Assistant's own shopping list.

### Fixed
- **＋ did nothing on Home Assistant's own shopping list.** That list cannot store notes, and Home Assistant refused
  every item the card added with the offer as a note. The card now adds the item without a note on such lists.
- **Offers expire at local midnight.** Expired offers now disappear at midnight even when the card stays open (e.g. on
  a wall tablet), and "today" is your local day, not UTC.
- **Markets after a restart.** A sensor that was "unavailable" right after a restart is picked up as soon as it has
  data.
- **No endless retries after an error.** When adding or changing an item failed, the card kept trying again.
- **A market that starts after the card was missing.** When an offers sensor appeared a few seconds after another one
  (for example while Home Assistant starts), the card did not show its offers until something else changed.

## [1.3.47] – 2026-12-14

### Fixed

- **Fast ＋ and − always end with the right amount.** Tapping quickly could make the counter jump back, count
  double for a moment or lose taps. The card now keeps the amount you chose, shows it at once and writes it to the
  list one change at a time.
- **Combined SmartLists lists: offers find their entries again.** If the combined list shows where an entry comes
  from ("Butter · Shopping"), the counter stayed at 0 and ＋ added a second entry. The card now leaves that
  addition out when it compares.
- **Offers from ALDI, NORMA and EDEKA** (FaserF integrations):
  - empty placeholders and offers at 0.00 € are left out (ALDI Nord),
  - ALDI Nord's `…_offers_next` counts as next week's preview instead of this week's offers,
  - "valid until" given once for the whole sensor, also without a year ("19.12."), applies to every offer.
- **Store names:** Nahkauf markets (from the REWE integration) are called "Nahkauf" instead of "REWE", ALDI SÜD is
  called "ALDI Süd".
- **Grocery Deals** sensors are no longer picked up: they only copy offers from the store sensors.

### Changed

- **"All offers" is much faster.** Only what changed is redrawn; a tap on ＋ rebuilds one row instead of all
  offers. On a mid-range phone this is about eight times faster, and pictures no longer reload while counting.
- **Faster matching** of offers and list entries.

## [1.3.46] – 2026-12-08

### Fixed

- **Preview offers are shown when nothing is on offer this week.** "All offers" grouped by store built its groups
  only from the offers valid today; with none of those, the switch "From …" showed the right number but the view
  stayed empty. The groups now come from the offers being shown, current or preview.

## [1.3.45] – 2026-12-05

### Added

- **Watch list: exact wording and hidden products.**
  - `"5,0 Original"` in quotes finds only offers with exactly this wording in one piece. Without quotes the
    numbers are ignored and every "… Original" matches.
  - `/-word` hides offers containing that word, `/-"two words"` a wording: `Pizza /-Fleischkäse`.
  - Every hit in the watch list has **Hide**: it adds the product to the term for you. Hidden products are
    listed under the term; tapping one brings it back.
  - With SmartLists, its notifications follow the same rules from SmartLists 4.1.12 on.

## [1.3.44] – 2026-12-05

### Fixed

- **The first ＋ no longer flickers.** Going from 0 to 1 the counter fell back to 0 for a moment and the row
  jumped: a combined list reports a new entry a little after it was written to its source list. The entry shown
  right away now stays until the list reports the real one, and further taps on ＋ or − count on meanwhile; the
  amount is written as soon as the entry exists.
- **Offer rows on narrow screens show store, bonus, unit price and validity.** The second line was cut off
  ("REW…", "…"); it now wraps.
- **The bonus label is readable.** Dark text on a filled yellow label replaces yellow text in a dashed frame.

### Changed

- **No more "✓ 2× on the list" under the product name** in the list view of "All offers". The counter on the
  right and the tick on the picture already say it.

## [1.3.43] – 2026-12-04

### Changed

- **The visual editor writes a short YAML.** It used to save every option with its default value. Now only
  options that differ from the default are written, empty entries and options that no longer exist (`compact`,
  `show_list_tab`, `notify_service`) are dropped, and the keys follow the order of the editor's sections. An
  existing card is tidied the next time a setting is changed in the editor; its behaviour stays the same.

### Fixed

- **An offer stays where it is while you tap ＋ or −.** In "All offers" the first ＋ moved the product to the
  front of its shelf and into the box "On your list", so a second tap hit a different product. It now keeps its
  place and moves up as soon as you tap another product.
- **Further offers in a watch list card are readable.** They used the wide row from "All offers", so in the narrow
  card the product name broke after every few letters and the store line was cut off. They now look like the first
  hit: picture, name above the price, store and validity below, counter on the right.

## [1.3.42] – 2026-12-04

### Added

- **`watch_all_offers: true`** (visual editor → *Watch list*) lists every offer for a watched product right away
  in the normal view, without tapping "Show n more offers".

## [1.3.41] – 2026-12-04

### Fixed

- **Watch list shows which product a price belongs to, and all hits.** A watched term such as "Pizza" can match
  several products. The card showed only the cheapest one per store and no product name, so a price and picture
  of a different product appeared under "Pizza". Now the product name stands above the price, and
  "Show n more offers" lists every other hit (the compact view lists them all when a row is opened).

## [1.3.40] – 2026-12-02

### Added

- **"📲 App icon" in the Home Assistant app (Android).** A small button in the footer of "All offers" and the
  watch list copies the address of the current page and opens the app settings, where "Manage shortcuts" puts an
  icon for this page on the home screen. The app offers no direct jump to the shortcuts, so the last two taps are
  described next to the button. `show_app_hint: false` (visual editor → *Header and tabs*) hides it.

## [1.3.39] – 2026-11-28

### Fixed

- **Watch list cards, counts and input fields are visible in every theme.** Their background used
  `--secondary-background-color`, which in many dark (and transparent) themes is nearly the card's own background –
  everything looked flat. Surfaces and borders are now derived from the text colour (themable with
  `--smartdiscounts-surface`); input fields get a visible border.
- **Wide cards show the watch list cards side by side** instead of stretching each one across the full width.

## [1.3.38] – 2026-11-28

### Added

- **Rename an item on the watch list:** tap its name (normal layout) or *Rename* in the opened row (compact layout),
  edit, Enter saves, Esc cancels. The item keeps its place; if the new name is already on the list, the old one is
  dropped. Works with SmartLists, the per-user store, a to-do list and on this device; items from `watch:` in the card
  configuration are changed there.

## [1.3.37] – 2026-11-28

### Added

- **New watch list layout, in two flavours – `watch_view: normal | compact`** (visual editor → *Watch list*, ☰ in
  the card switches, remembered per device; `locked: [watch_view]` keeps the setting).
  - **Normal:** counts on top (on offer · coming up · not now), then *On offer now* as cards with the cheapest offer
    (price, old price, −%, unit price, valid until, "only today", price trend, ＋ for the list) and the other stores
    below, *Coming up* with the preview offers, and *No offer right now* as short rows.
  - **Compact:** one row per product with a status dot, the best price and its store; tapping shows all offers.
- **The watch list tab counts preview hits separately:** "Watch list · 2 · 📅 1" – products only on offer from next
  week no longer go uncounted.

## [1.3.36] – 2026-11-28

### Added

- **`stores_list: true`** (visual editor, below "Only these stores"): "My shopping list" shows only items of the
  stores in `stores`, plus items without a store. The store of an item comes from SmartLists (also a store word in
  the text or the list's default store), otherwise from `@Store` in the text or the offer attached to the item. In
  the embedded SmartLists card this needs SmartLists 4.1.10 or newer; new items added there get no store attached.

## [1.3.35] – 2026-11-27

### Fixed

- **A preview without a start date no longer starts on Sunday.** It started the day after the store's current offers
  end – for offers ending on Saturday that was Sunday. It now starts on the first `preview_start` weekday (default
  Monday) after that day. Without current offers it starts on the next such weekday, today included.

## [1.3.34] – 2026-11-27

### Changed

- **With SmartLists the visual editor no longer shows `watch_list`.** SmartLists keeps a watch list per user, so a
  to-do list in the card settings has no effect there. Without SmartLists the setting stays as before (optional).
- **Removed the "Copy to my watch list" hint.** With SmartLists installed and a `watch_list` still set, the card no
  longer offers to copy the to-do list's entries into the user's own watch list.

## [1.3.33] – 2026-11-26

### Fixed

- **Own tab names keep their icon.** With `label_shop`, `label_all` or `label_watch` set, the 🛒 🏷️ ⭐ in front
  of the name disappeared.

### Added

- **`show_tab_icons: false`** (visual editor → *Header and tabs*) hides the icons on all tabs.
- **`shop_clear_done: false`** (visual editor → *My shopping list*, with `shop_view: smartlists`) removes the
  "Remove completed" button from the embedded SmartLists card.
- **`shop_card:`** passes any option of the SmartLists card on to the embedded card (YAML), for example
  `sort`, `show_clear_done` or `clear_expired_done`. The list itself always comes from `list`.

## [1.3.32] – 2026-11-26

### Changed

- **Visual editor regrouped.** List and stores stay on top; everything else sits in sections named after what
  it changes: *Header and tabs*, *My shopping list*, *All offers*, *Watch list*, *Offer sensors* and *Fix*.
  Each title shows how many settings the section holds. No option was renamed or removed.
- "Hide items without an offer" no longer appears in the editor: it only worked in the old "My list" tab,
  which is switched off.

## [1.3.31] – 2026-11-26

### Added

- **`show_tab_counts: false`** (visual editor → *Look*) hides the counters on the tabs, such as "· 3".

## [1.3.30] – 2026-11-26

### Added

- **Own names for the tabs:** `label_shop`, `label_all` and `label_watch` (visual editor → *Look*) replace
  "My shopping list", "All offers" and "Watch list". Counters such as "· 3" stay behind the name.

## [1.3.29] – 2026-11-25

### Changed

- **README with screenshots** of "My shopping list" and "All offers" (English and German).
- **HACS validation** runs on every push, in preparation for the HACS default catalog.

## [1.3.28] – 2026-11-22

### Fixed

- **"No offer sensors found" on a day without valid offers** (e.g. Sunday, between two leaflets). When only next
  week's preview is there, "All offers" shows it right away; when nothing is valid, the card says so instead of
  asking you to install a sensor.

## [1.3.27] – 2026-11-21

### Changed

- **"Cheaper next week" compares the price per litre or kilo** and shows it ("from 27.11. 1,51 €/l at REWE (instead of
  1,91 €/l)"). Without a unit price on both sides there is no hint – a six-pack is not "cheaper" than a crate.

## [1.3.26] – 2026-11-21

### Added

- **Offers from next week's preview on the shopping list.** An offer added from the preview is written with its
  start date; "My shopping list" lists it under "Not valid yet" with "valid from Mon, 23.11." until that day. The
  total counts what is valid today and names the rest ("+ 0,99 € from 23.11.").
- **"Cheaper next week" hint:** an item that gets a (cheaper) offer in the preview says "from 23.11. for 0,99 € at REWE".
- **Watch list shows preview offers** with "from …"; they are reported only once they are valid.
- **Start of a preview without a date:** the day after the store's current offers end; otherwise the weekday set with
  `preview_start` (default Monday).

## [1.3.25] – 2026-11-21

### Added

- **Choose the preview sensors yourself** (`preview_entities`, editor → *More*): the sensors picked there count as
  next week's offers, whatever they are called. Their list of offers is found even under an unusual attribute name.

## [1.3.24] – 2026-11-21

### Added

- **Preview sensors count as next week's offers.** A sensor with "preview", "vorschau" or "next_week" in its name is
  listed under "from …" in "All offers", also when its offers carry no start date (then from next Monday).
  `preview: true` / `false` on a source sets it by hand.

## [1.3.23] – 2026-11-21

### Added

- **"My shopping list" in the SmartLists style** (`shop_view: smartlists`, editor → *Look*): with SmartLists installed
  the tab shows the connected list in the SmartLists card itself – input, categories, badges, ticking off, offer hints.

## [1.3.22] – 2026-11-21

### Fixed

- **My shopping list showed the price twice** ("1,79 € · 1,79 €") for offers written as a readable note line.

## [1.3.21] – 2026-11-21

### Fixed

- **＋ in "All offers" was still slow with a long list.** For every offer the card went through all items of the
  list on every redraw; the counts are now worked out once per change. ＋ also counts at once when new offers go to
  another list (`add_to`, a source list of a combined list).

## [1.3.20] – 2026-11-21

### Changed

- **Shorter bonus label:** "🎁 0,20 € bonus" instead of "… · only with the REWE app".

## [1.3.19] – 2026-11-21

### Added

- **"On your list" at the top of "All offers":** the offers that are already on the list, with their total; the box
  folds. The offers stay in their shelf as well, so nothing jumps when you tap ＋.

## [1.3.18] – 2026-11-21

### Fixed

- **With SmartLists the tabs could no longer be switched** (1.3.17): the card stopped drawing after loading the list.

## [1.3.17] – 2026-11-21

### Added

- **New tab "My shopping list"** in place of "My list": the items of the connected list, with what came from offers on
  top (store, price, bonus, "until", expired marked), the other items below with a hint when there are offers for
  them, − / + for the count, a circle to tick an item off and the total of the offers on the list. With a combined
  SmartLists list every item names its source list and "＋ Add to" picks where new offers go. Without `list` in the
  card the tab offers to connect a to-do list (remembered in this browser). `tabs` / `default_tab` use `shop`;
  an old `list` is read as `shop`.

## [1.3.16] – 2026-11-21

### Added

- **`show_title: false`** hides the card header (title, number of offers, stores).

## [1.3.15] – 2026-11-21

### Added

- **Without SmartLists: watch lists per user in Home Assistant.** They are kept in Home Assistant's own per-user
  storage instead of this browser – private, the same on all your devices, several lists per user, and every card
  remembers which one it shows. What was kept in the browser moves over once.
- **Keep the watch list as a to-do list** (on request, in the watch-list tab): the products move to an existing
  to-do list or – for admins – a new one, and the card shows them from there for this user. "Keep it private again"
  undoes the link. A `watch_list` set in the card still comes first.

## [1.3.14] – 2026-11-21

### Changed

- **"My list" is switched off for now.** The card starts with "All offers"; `tabs` and `default_tab` that name `list`
  are ignored, and the editor no longer offers the tab, its layouts and "Collect under My list first". The code stays.
  With it the note about expired offers and the "merge duplicates" hint are gone too, as they lived in that tab.
- **"Link store categories" is switched off for now:** the section is gone from the editor and `category_map` is
  ignored. The code stays.

### Added

- **Categories "from the store only"** (`category_source: store_only`): SmartLists is not asked at all; offers without
  a usable store category go to "Other".

### Fixed

- **＋ counts at once.** Adding an offer or changing the count shows the new number immediately and writes to Home
  Assistant in the background; before, the card waited for the write and reloaded list and rights first. A change on
  the list no longer re-reads all offers or asks SmartLists for the categories again.
- **List of offers:** a price with bonus ("1,59 € (1,49 €)") no longer runs into the − 0 + counter; the bonus price
  sits below.
- **Bonus offers:** no tooltip on "🎁 … Bonus · only with the … app" any more – the label says it already.

## [1.3.13] – 2026-11-21

### Added

- **Collect under "My list" first** (`collect_first: true`, visual editor → *More*, off by default). ＋ in "All offers"
  sets an offer aside instead of adding it straight away; "My list" shows the set-aside offers with their total and
  adds them with "Add to list". Kept in this browser, per card. Without the "My list" tab ＋ adds directly as before.

## [1.3.12] – 2026-11-21

### Changed

- **"Cheapest shopping trip" is switched off for now.** "My list" no longer shows "One store / Two stores / 3 stores".
  The calculation stays in the card; `show_cheapest_trip: true` brings it back.
- **"One line per item" (`list_view: compact`) is switched off for now.** "My list" offers "One offer per row" and
  "Table"; a card set to `compact` shows rows.

## [1.3.11] – 2026-11-18

### Fixed

- **Only one tab chosen** (e.g. only "All offers"): the card showed "null" above the search.
- **Bonus offers added to the list** keep the bonus: with SmartLists the item shows "🎁 Bonus" instead of "Offer"
  (SmartLists 4.0.1 or newer); without SmartLists the note says "🎁 0,20 € bonus · only with the REWE app".

## [1.3.10] – 2026-11-18

### Changed

- **Faster first load.** The offers show up at once; the to-do list and the watch list load at the same time instead
  of one after the other, and the categories from SmartLists (the slowest request with many offers) come last.

## [1.3.9] – 2026-11-18

### Added

- **Why a bigger pack is cheaper.** Under a cheapest shopping trip a line like "▸ 1 bigger pack" opens what it
  means: "+4,00 € at the till", "12 l instead of 6 l", "1,00 €/l instead of 1,33 €/l" and "for 6 l that is 1,98 € less".

## [1.3.8] – 2026-11-18

### Fixed

- **Cheapest shopping trip counts by the price per unit.** A bigger pack that is cheaper per litre or kilo now
  wins, and the saving is worked out for the same amount (6 l of cola at 1,00 €/l instead of 1,33 €/l saves 1,98 €),
  not from the pack prices.

## [1.3.7] – 2026-11-18

### Changed

- **Cheapest shopping trip with more than two stores.** Besides "One store" and "Two stores" the card now also
  suggests three or more stores, as long as each extra store covers more items or makes the trip cheaper.

## [1.3.6] – 2026-11-18

### Added

- **Compare with the bonus.** New option "I use bonus programmes": offers with a bonus are compared at the price
  after the credit is taken off. The real price stays in front, the bonus price follows in brackets – "1,00 €
  (0,50 €)", and the price per unit the same way, "1,33 €/l (0,67 €/l)". Cheapest shopping trip and the ★ for the
  cheapest offer use the bonus price; price history and what goes onto the list keep the real price.

## [1.3.5] – 2026-11-18

### Added

- **Bonus offers are marked clearly.** Offers with a loyalty bonus (for example REWE Bonus, `loyalty_bonus_value` /
  `loyalty_bonus_type`) show "🎁 0,50 € bonus · REWE app only" next to the shop; the tooltip explains that you pay
  the normal price and get the credit in the shop's app. When the same offer also comes from the normal sensor, it is
  shown once – with the bonus.

## [1.3.4] – 2026-11-18

### Fixed

- **With SmartLists the watch list never goes into a to-do list any more.** If the card still had `watch_list` (a
  to-do list) set, every user of the dashboard wrote their watch list into that one list – it then showed up in
  every combined list containing it and triggered "added to list" notifications. With SmartLists everyone's watch
  list is kept per user in Home Assistant; `watch_list` is only used without SmartLists. The tab says so and offers
  to copy what is on the to-do list into your own watch list.

## [1.3.3] – 2026-11-18

### Changed

- **Offers put on a SmartLists list carry the product group of the shop.** SmartLists 4.0.0-beta.15 or newer uses it
  to sort the item into the right category when the name alone is misleading ("Cocktailtomaten" are no drink).

## [1.3.2] – 2026-11-18

### Added

- **All watch lists.** With SmartLists 4.0.0-beta.14 or newer and more than one watch list, the picker offers "All
  watch lists": every product of all your lists together, each with the name of its list. New products go to your
  default list, removing applies to every list. Home Assistant remembers the choice per user – not the browser.

## [1.3.1] – 2026-11-18

### Fixed

- **The watch list could silently end up "on this device"** although SmartLists was installed: when Home Assistant
  did not answer the request, the card fell back to the browser without saying so. With SmartLists the watch list is
  now always kept in Home Assistant. If it cannot be loaded, the card says so and offers "Try again" – nothing is
  written to the device. Products that were stored in the browser before move into your watch list in Home Assistant
  once, and the tab now says where the list is kept.

## [1.3.0] – 2026-11-18

### Added

- **Your own watch lists.** With SmartLists 4.0.0-beta.13 or newer the watch list is no longer shared by the whole
  household: every user has their own, and can keep several (for example "Party" next to the everyday one). The tab
  "Watch list" gets a picker with buttons to add, rename, set the default and delete. Nobody sees the watch lists of
  others, and Home Assistant notifies each user about their own lists. On the first visit you get a copy of the
  former shared list, so nothing is lost.

### Fixed

- **"Cheapest shopping trip" was hard to read** when two shops cover more items: the line showed a higher total next
  to "saves 0,10 €". It now says what the difference is – "2 more items for 3,78 € · the others 0,10 € cheaper".

## [1.2.0] – 2026-11-18

### Changed

- **"Was it cheaper before?" is the same in every browser.** With SmartLists 4.0.0-beta.13 or newer the price history
  is kept in Home Assistant instead of in the browser: Chrome, Firefox and every phone show the same hint, and the
  history also grows while no card is open. What a browser has remembered so far is taken over once. The history
  holds the prices of all offers, not what somebody looked at, so it says nothing about people; prices not seen for
  90 days are dropped. Without SmartLists (or with an older version) the card keeps remembering in the browser as
  before.

## [1.1.0] – 2026-11-17

### Added

- **Cheapest shopping trip.** "My list" works out which single shop has the most of your items on offer and what
  that costs – and whether a second shop covers more items or saves money. Tap a line to select those offers.
- **Offers that start later** (for example next week's leaflet) are kept apart: "All offers" gets a switch
  "Now / From 23.11.", and "My list" names the items that will be on offer soon. They no longer mix with what is
  valid today. The start date comes from `valid_from` / `start_date` (field `from` in `map`).
- **Was it cheaper before?** The card remembers the price of every offer in this browser. When the same product in
  the same shop comes back at a different price, it shows "▲ 0,99 €" (was cheaper) or "▼ 1,79 €" (was dearer) with
  the date. Switch it off with `show_price_trend: false`. Nothing leaves the browser.

## [1.0.2] – 2026-11-17

### ⚠️ Removed

- **"Prices side by side"** (`list_view: chips`) is gone from "My list": it looked different on a wide card than on a
  small one. Three layouts remain – one offer per row (`rows`, the new default), one line per item (`compact`) and the
  table (`table`). A card that still has `list_view: chips` shows `rows`.

### Fixed

- The tab "All offers" has an icon like the other two.
- **My list → table:** on a very wide card the columns ran far apart and the lines between the rows were bent at the
  price cells. The table now grows with the card up to a limit (760 px for the item plus 260 px per store; set your
  own with `table_max_width` in px, `0` = no limit), the lines run straight through the row and the prices stand
  right-aligned under their store.

## [1.0.1] – 2026-11-17

### Changed

- **List view:** price and buttons no longer jump. The price has a column of its own, and every row has the same
  counter (− 0 +) – pale while the item is not on the list, green once it is.

### Fixed

- **Editor:** changing a setting no longer jumps back to the start tab – you stay on the tab you are looking at, and
  the search, the chosen category and what is folded stay as well.
- **My list:** the chosen view is the view you get at every width. A wide card used to switch to the price table on
  its own, so the same view looked different on a small screen (with pictures) than on a large one (without). The
  table is now shown only when "prices side by side" is selected.
- Rows no longer show a store category that says nothing about the product (such as "Store").

## [1.0.0] – 2026-11-17

First release with its own version number. Until now the card was shipped inside the SmartLists integration and carried
its version (4.0.0-beta.x).

### ⚠️ Breaking changes

- **The card is no longer part of SmartLists.** SmartLists 4.0.0-beta.7 and later do not ship it any more – install this
  repository through HACS (Dashboard) to keep `custom:smartdiscounts-card` and the offer hints in the SmartLists card.
- Three options that existed twice were removed: `show_list_tab` (use `tabs`), `notify_service` (use
  `notify_targets`), `compact` (use `list_view: compact`).

### Added

- `category_map` links store categories to your own; the editor lists the categories the sensors report.
- `locked` fixes the view, so it cannot be switched inside the card.
- With a combined SmartLists list everyone picks where new items go.
- One file per language in `lang/` – corrections and new languages by pull request.

### Changed

- Unit prices (€/kg, €/l) on their own line, the lowest one in green.
- Store categories such as "Store" or "Online" no longer count as categories.
- The remembered view belongs to the card, not to the browser.
- The same offer from two sensors appears once; searching no longer redraws the whole card.
