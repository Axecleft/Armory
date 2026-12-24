# Axecleft's Armory — changelog

## 1.14.9.41

- **Money changers** (Merchant Generator 7.99, shop sheet 1.44; suggested by Seph): a merchant can change coins for the players: any currency it takes, at its own rate, less a fee, set in its sheet's GM settings. The new **Money changer** shop type has no stock and only changes money (5% fee; it never runs out of coins).
- **Shop name** (Merchant Generator 7.99; suggested by Seph): the Merchant tab has a Shop name field beside Name. Leave it blank for a random name that fits the shop; the dice button rolls both.
- Shop sheet 1.43: the Pick a pocket and haggling buttons show the Trading as character's skill bonus (Sleight of Hand, Diplomacy, Intimidate, Bluff).
- **Fixed: special abilities added to the enhancement bonus.** The Armory gave each special ability D35E's *enh* value of its level, and D35E adds that to the item's enhancement bonus unless the ability is a level. So a +1 holy longsword attacked as +3, a +1 bane holy keen one as +5, and armor and shields got the same extra AC (71 abilities: Keen, Holy, Unholy, Axiomatic, Anarchic, the Banes, the bursts, Speed, the energy resistances…). Prices were always right. New items are correct, and a **one-time repair** fixes the ones already made: the first time a GM loads a world with this version, it sets those abilities back on every Armory item (Items directory, actors, unlinked tokens, the world's compendiums and modules' Item compendiums, unlocking a locked one for the repair), puts each item's bonus back to its +N, fixes the attacks D35E made from those weapons, whispers the GM a list of what changed, and turns itself off (Configure Settings → Axecleft's Armory → **Repair special ability bonuses**; turn it on to run it again). D35E's own compendiums are never touched.
- D35E 3.2.0: **ammunition** with Bane, Holy, Unholy, Axiomatic or Anarchic shows its extra damage in the attack note again (3.2.0 moved it to a conditional target bonus). Weapons get D35E's own per-target bonus from the ability.
- D35E 3.1.3 and later: an **intelligent item's languages** are written as D35E's language tags (Common, plus "n more (the GM's choice)").

## 1.14.9.39

- French: Gilgalad's corrections to the translation file.
- Ships Axecleft's Tools 9.75: no more `InteractionLayer` deprecation warning at Foundry startup. Reported by Gilgalad.

## 1.14.9.38

- **Merchants that take one currency** (Axecleft's Shop 1.40, suggested by Seph): in a merchant's GM shop settings, **Coins it takes** can be any coins, the standard coins only, or one of D35E's custom currencies (such as *Minted Geld*). With a custom currency, prices show and are paid in whole coins of it, and what the merchant buys he pays in it too. See MERCHANT-GENERATOR-CHANGELOG.md.

## 1.14.9.37

- **One link installs the whole suite.** Every Axecleft module now recommends all the others (Gemstones, Armory, Curios, Traps, Adventurers and Minions, Hoard Editor, Printable Sheets, VooDoo and the Tools Suite manager), so installing any one of them offers to install the rest.
- Ships Axecleft's Tools 9.74: **Help on hover**. In a window that has a tour, turn on **Help on hover** in its ⋮ menu and rest the mouse on a part of the window to see that part's tour text.
- French: the Forge's and Crafting's ability dropdowns showed the SRD psionic and epic abilities (and armor ghost touch) in English, as D35E has no enhancement for Babele to translate. They now take the language file's title when there is one, else the word from the word file made into a title ("d'ingestion corporelle" → *Ingestion corporelle*). Spotted by Gilgalad.

## 1.14.9.36

- Tours reuse the windows' own sentences where they said the same thing (Axecleft's Tools 9.73: a tour step can be built from several texts), so a translator translates each once. Asked by Gilgalad.
- Suggested by Gilgalad: random magic **armor and shields** can carry an **inscription hint** (Generation settings, default 30%: the DMG's figure; the SRD gives none). The Forge's *Inscription hint* works on armor and shields too.
- Ships the Treasure Generator 9.997: **Epic share of the extra items** on its own line in Generation settings; the **chance of each custom curse** (Lists tab), with how weights work on the Custom Curses page (asked by Gilgalad); inscription hint % for armor and shields and for other magic items. Ships the Crafting engine 1.98: the crafting window closes once a request is sent (a VooDoo phone shows its Chat), and the end of a craft (finished, failed, materials ruined) is posted at the bottom of the chat with a notification.
- French: Gilgalad's fifth translation file.

## 1.14.9.35

- Suggested by Gilgalad: a rolled **special purpose** takes the place of a power, as the SRD has it (two percentages in Generation settings: items with greater powers, default 100%, and items with only lesser powers, default 0%; your settings carry over), and shop types can sell **items by Shop tag**, including tags of your own (`Shop: Statue`), and only **gems or art objects named** with your words (a diamond merchant). Treasure Generator 9.996 and Merchant Generator 7.96.
- Ships Axecleft's Tools 9.71: **tours**. Foundry's own guided tours (Configure Settings → **Tour Management**) walk through a window one tab at a time, pointing out what each part of the tab does. Each Axecleft window with tours also has **Tour of this tab** in its ⋮ menu (top right), or a **Tour** button in its title bar on Foundry 11, and the welcome window has **Take a tour**, which opens Tour Management. Foundry 11, 13 and 14.
- Ships the Merchant Generator 7.96 and **Axecleft's Shop** (new): merchants get Axecleft's own sheet. Players need only Limited or Observer on a merchant; every purchase and sale is carried out by the GM's game, coins really change hands (with change), the merchant's purse pays for what it buys, trade goods have their own sell and buy % (a world house rule, SRD 100%, or per shop), and the GM can let players haggle (Diplomacy, Intimidate or Bluff, GM approval). D35E's loot sheet is no longer needed for merchants. Players can also try pickpocketing and shoplifting (Sleight of Hand against the target's Spot; the GM decides each attempt on a card in chat, with a time-out and a shop lock-out); the sheet is on D35E's parchment. A merchant's **Security** (guards, a watchful owner, locked goods, magic wards, or a careless or crowded shop) changes the DCs and its Spot. The same sheet serves **loot piles and party storage** (take, put in, split coins, sneak things out), with **locks** (keys, Open Lock, forcing, breaking, *knock*) and **traps** (simple, or a trap from Axecleft's Traps).
- Ships the Treasure Generator 9.995: tours of the **Treasure by Level**, **Generation settings**, **Token Loot** and **Lists** tabs, and every treasure tab's tour ends with Put items in and Generate.
- Tours of the **Forge** and **Crystals** tabs.
- Ships the Crafting engine 1.96 and the Merchant Generator 7.94: tours of every crafting tab and every Merchant Generator tab.
- Tours of the Armory's crafting tabs: **Magic arms and armor**, **Specific magic arms**, **Arms and armor (Craft)** and **Socket crystals**.
- Axecleft's Shop 1.31–1.34: the merchant's **log** (sales, purchases, haggling, pickpocketing, shoplifting, lock-outs), a **basket** to buy several things at once, item **descriptions** on hover or click (the unidentified one for an unidentified item), and the item list keeps its place when the sheet redraws.
- Ships the Crafting engine 1.97: feats show by the names this world uses (the translated Feats compendium, e.g. *Création d'armes et d'armures magiques*); a request card's tab name is in the world's language; construction lines can also be written with French, Spanish or Portuguese words (*NLS 5 ; Prérequis : … ou … ; Prix 12 000 po ; Coût 6 000 po + 480 PX*); the Approve / Edit / Reject buttons no longer break a word in two in a narrow chat.
- Ships the Treasure Generator 9.996: in another language a loot card's coins read *40 PO*, not *40 PO (gp)*.
- The Forge's note under the form says *identified* / *unidentified* in the world's language.
- French: Gilgalad's corrections from the third review file; texts the language files had missed (Craft progress in silver pieces, a merchant's restock note, hiding an item on the shop sheet) and the new ones drafted for review.
- **Your own special purpose** for an intelligent item (asked by Gilgalad): the Forge's Special purpose list has **Your own…** and a **Your purpose** box. What you write becomes the item's purpose, and it also replaces *A purpose of the GM's choice* when the roll lands on the table's GM-chooses result.
- Tours: the Forge's **Special purpose** step (with **Your own…**), and a step for the **How requirements are found** help on the Magic arms and armor and Specific magic arms tabs.
- Axecleft's Shop 1.35: **tours** of the shop sheet, for players (**Buying and selling**; **Loot and party storage**) and for the GM (**the merchant**: prices, haggling, security, purse, restock, log, stock; **loot and party storage**: who opens it, coins, lock, container, trap). Start them from the sheet's ⋮ menu (**Tour of this window**) or Tour Management. While a tour runs, the sheet shows an example of the parts it points at that aren't there yet (haggling, a basket, a lock, the log) (Shop 1.36).
- Ships Axecleft's Tools 9.72: searchable lists can have headings that divide them.

## 1.14.9.34

- Ships Axecleft's Tools 9.6: the **Join the Discord** and **Support on Patreon** buttons are gone from the Axecleft's Tools menu and the module settings. A welcome window opens when Foundry starts, with the links to the Tool Suite's Discord, Patreon and User Guide; it can be turned off for the whole world (GM) or just for you in Configure Settings → any Axecleft module → **Axecleft's Tool Suite**. Also fixes dice formulas that use a function as the number of dice (D35E's Lightning Bolt, `min((@cl),10)d6`), which Foundry 14 refused.
Fixes and gaps reported by Gilgalad:

- **Special materials in the world's language**: the Material lists (Forge, Craft Magic Arms and Armor, Arms and armor (Craft)), the material in item names, summaries, descriptions and price lines, and the "can't be made of" messages use the word file's names (fr.words.json: "fer froid", "adamantium"); the materials' effects are in the language file.
- **Masterwork base names in the world's language**: the "Masterwork {item}, bought" cost line, the Craft check labels and new item names use the word file's name, else Babele's ("Épée longue de maître", not "Longsword de maître"), even when an item's copy is untranslated.
- **Intelligent items in the world's language**: the lesser, greater and dedicated powers, the special purposes and the mind table (D35E's Intelligent Item Tables are in English) are now read from the language file; all 89 results are in template.json, with a French translation.
- **More than four special abilities**: the Forge and Craft Magic Arms and Armor show four ability rows, and another row appears whenever every row is filled.
- **Past +10 is a warning, not a refusal**: an item whose bonus and abilities total more than +10 without epic items allowed is still made, with a warning in the Forge preview and the crafting notes, priced by the normal formula (the SRD's limit is the GM's to bend). Random generation still keeps to +10.
- **Specific magic ammunition by the piece**: Specific magic arms → Ammunition has a **How many** box (up to 50); screaming bolts, slaying arrows and the like are priced per piece, so the price, cost, XP and time are multiplied.
- **Special materials on random magic arms**: a new setting, **Special material share of random magic arms (%)** (default 5, the core rules' 96–100 on d%), makes that share of random magic weapons, ammunition, armor and shields of a special material that fits them (metal or wood), priced by the SRD. 0 turns it off.
- **Double weapons**: each end of a double weapon now has its own enhancement bonus and abilities (SRD). The Forge and Craft Magic Arms and Armor have an **Other end** section for double weapons; the other end is priced like a weapon of its own (its gp, XP and time added) and its abilities count for prerequisites and caster level. Random magic double weapons follow the SRD: half the time the other end has the same bonus, else one less with no abilities. D35E gives an item one set of enhancements, so the other end's bonus and abilities go in the item's name ("+1 Flaming Two-Bladed Sword (other end +1 frost)"), description and attack note. Upgrading a double weapon keeps its other end.
- Intelligent items: a spell power's uses (3/day, at will, continuous) are also read from tables translated with Babele ("3/jour", "à volonté", and the Spanish, Portuguese and German forms).
- Intelligent items: a random alignment also suits the epic Holy Power, Unholy Power, Axiomatic Power and Anarchic Power (good, evil, lawful, chaotic), as it does holy, unholy, axiomatic and anarchic (asked by Gilgalad).
- **Epic ammunition** (reported by Gilgalad): the SRD epic weapon abilities that work through the missile's damage, as their non-epic versions do (acidic, fiery, icy, lightning and sonic blast; holy, unholy, axiomatic and anarchic power; dread), can now go on ammunition. Distant shot, unerring accuracy and triple-throw stay on the launcher or thrown weapon. Ability lists also hide groups with nothing that fits the chosen item.
- Random epic weapons: when the ranged weapons table gives ammunition (01–10, then 01–50 arrows, 51–80 bolts, 81–100 sling bullets, as the SRD and Epic Level Handbook tables give), it keeps its epic abilities that suit ammunition instead of being rerolled as a weapon. Random abilities never pair opposed alignments any more (holy with unholy, axiomatic with anarchic, epic "power" versions included).
- D35E's own epic enhancements no longer show under **Your enhancements** (asked by Gilgalad): **Everdancing** now uses D35E's Everdancing item (with its dancing property), and D35E's **Dread of Undead** is the Armory's Dread ability against undead.

## 1.14.9.33

- Ships Axecleft's Tools 9.3: **Support on Patreon**. Configure Settings → Axecleft's Armory has a new **Open Patreon** button, and the GM's Axecleft's Tools menu has a **Support on Patreon** button; both open [Axecleft's Patreon](https://www.patreon.com/Axecleft) in your web browser. The modules stay free; patrons get new releases two weeks early. The manifest lists the Patreon page as the author's link.
- **Join the Discord**: Configure Settings → Axecleft's Armory and the Axecleft's Tools menu (for everyone) have a button that opens [Axecleft's Tool Suite Discord server](https://discord.gg/FRhPPwDWta), for help, news and ideas.
- Translations: the Forge's base weapon, armor and shield list uses the word file's name when it has one, else Babele's. Socket crystal lists, and crystals you generate or craft, use the word file's names; the nine example crystals are added to words.template.json and fr.words.json to translate (reported by Gilgalad).

## 1.14.9.32

- Ships the Treasure Generator 9.994 and Merchant Generator 7.93: a new **Your item compendiums** row in Generation settings sets how much treasure (default 0%) and merchant stock (default 50%, as before) comes from your own Item compendiums instead of the SRD tables, and a `Treasure weight: n` item tag makes an item more or less likely (suggested by Gilgalad).

## 1.14.9.31

- Ships the Treasure Generator 9.993: in Generation settings, the Sizes of arms, Poisons and Cursed items rows start with their checkbox at the left like the other rows; the Shared treasure lists library setting no longer says the lists hold weapons.

## 1.14.9.30

- Ships the Treasure Generator 9.992: on the Lists tab, hovering a column label explains it, and a list's notes show under its fields.

## 1.14.9.29

- Number boxes in the Treasure Generator, Merchant Generator and Crafting windows are right-aligned, so a value sits next to the % or unit after it (suggested by Gilgalad). Axecleft's Treasure Lists journal is written entirely in the world's language and is rewritten when the language changes, keeping your rows; each page lists its columns one per line, warns to keep the column headings as they are, and shows an example row. Ships the Treasure Generator 9.991, the Merchant Generator 7.92 and the Crafting engine 1.95.

## 1.14.9.28

- Ships the Treasure Generator 9.99 and Merchant Generator 7.91: on the Merchant Generator's Item Sources tab, every source list (Enhancements, Special materials, Spells, Psionic powers…) now shows how many items each compendium it uses supplies, next to the compendium, as the Item compendiums list already did. Each heading reads "n of m used", like the Item compendiums heading. Rescan and Save and Rescan read these lists again too. The Armory's Enhancements list counts weapon and armor enhancements separately.

## 1.14.9.27

- Socket crystals: Crafting → Socket crystals and the Treasure Generator's Crystals tab now also list the crystals in your item compendiums (the item sources you pick in the Treasure Generator), such as the Magic Item Compendium import's augment crystals in Shared Data. They are read fresh each time the window opens. Crafting one uses the construction line in its description (spells, other prerequisites, caster level and the SRD cost); generating one copies the compendium item. Before, only the Armory's nine examples were listed.
- If an item tagged Augment crystal has no crystal data, the console says so (it can't be set into an item; import it again from the MIC repository).

## 1.14.9.26

- New: socket crystals, a world setting (Configure Settings → Axecleft's Armory → Socket crystals, off by default; Foundry reloads when you change it). While it is on:
  - A weapon, armor or shield a character carries gets a Socket crystal button on its sheet. Pick a crystal from the character's inventory and it is set into the item (one crystal per item). A Crystal button on the item then takes it out and puts it back in the inventory. A crystal's sheet also has a Set into… button.
  - A set crystal adds one enhancement entry to the item, marked as the crystal's, so D35E applies its bonuses, energy resistance, damage reduction and extra weapon damage the way it applies the item's other enhancements. Its notes are added to the item's notes. Taking it out removes exactly those. The item's price and name don't change.
  - The crystal must fit: the right kind of item; masterwork or magic for least crystals, an enhancement bonus of +1 for lesser and +3 for greater (special abilities don't count); melee-only and armor-category limits when a crystal has them.
  - A weapon's D35E attack item, if it has one, is remade so the crystal's damage is rolled.
  - Only items on a character are changed; compendium and sidebar items never are.
  - Works with the Augment Crystals of the Magic Item Compendium import (Shared Data) as well as the Armory's own.
- Nine homebrew example crystals (data/socket-crystals.json), three each for weapons, armor and shields, one of each rank. All are original: Cinder Shard, Stormglass Prism and Huntsman's Eye (weapons); Hushstone, Hearthfire Garnet and Ironheart Opal (armor); Warden's Pebble, Mirror Mica and Aegis Beryl (shields). They aren't in a compendium. While the setting is on you can:
  - Craft them: Crafting → Socket crystals, with Craft Magic Arms and Armor, half the price in gp and 1/25 in XP.
  - Generate them: the Treasure Generator's new Crystals tab, random or chosen.
  The file explains every field, so you can use it as a template for your own crystals; add them from a world script or macro with `game.modules.get("axeclefts-armory").api.sockets.register({...})`.
- Switching the setting off hides the Socket crystal buttons and the Crafting and Treasure Generator pages. Items that already hold a crystal keep it, and still show the button to take it out. To take every crystal out at once (GM), run `game.modules.get("axeclefts-armory").api.sockets.detachAll()` in a macro.
- French translation of the new texts.

## 1.14.9.25

- Forge and Crafting: the "Your enhancements" list is read fresh each time the window opens, so enhancement items you import while the world is running (Shared Data, the MIC repository…) appear without reloading Foundry. Before, the list was read once per session.

## 1.14.9.24

- Ships Axecleft's Tools 9.2: the User Guide button opens the Tool Suite's wiki in Foundry's language: French, Spanish, Brazilian Portuguese or European Portuguese when you play in one of them, English otherwise.

## 1.14.9.23

- Ships Axecleft's Tools 9.1: a User Guide button at the end of the Axecleft's Tools toolbar group (and menu), for GMs and players. It opens the Tool Suite's wiki (https://github.com/Axecleft/Axecleft-s-Tools-Suite/wiki/Home) in your web browser.

## 1.14.9.22

- Ships the Crafting engine 1.94: crafting time estimates use each skill's full bonus, as the character sheet shows it.

## 1.14.9.21

- Ships the Crafting engine 1.93: a Craft check's weekly progress can be counted in another coin (used by Traps' trap kits).

## 1.14.9.20

- Upgrading magic arms and armor follows the DMG's "Adding New Abilities" rule (p. 288), so it's no longer called a house rule. The upgrade now needs every prerequisite of the new item, old abilities included, as if it were made from scratch; the cost is still the difference in price. No 50% body-slot surcharge applies to arms and armor.

## 1.14.9.19

- Crafting, Magic arms and armor: magic weapons, armor, shields and ammunition the Armory made can be upgraded (house rule; the SRD only enchants masterwork items). Choose one from the inventory, give it a higher enhancement bonus and/or new abilities, and pay only the difference in price (gp, XP and time). Its existing bonus and abilities stay (a +2 flaming longsword can become a +2 flaming flaming burst longsword, not a +3 frost one), and its light was decided when it was made. Only the new abilities' prerequisites are needed. Cursed and intelligent items, and magic items the Armory didn't make, aren't offered.

## 1.14.9.18

- Crafting, Magic arms and armor: ammunition from the inventory uses the stack's own pieces (up to 50 at a time); the Pieces box is set to the stack and locked, and the price follows it. Before, any number up to 50 could be made from a few pieces. Magic ammunition is no longer offered as a masterwork base (+1 darts showed up in the list; magic arms and armor already didn't). Enchanting one item from a stack of masterwork arms or armor now uses one item, not the whole stack.

## 1.14.9.17

- Ships the Treasure Generator 9.98: a cursed item that sheds light keeps its own light until the curse is active ("Curse Active" ticked); only then does it glow with the curse's eerie light, and unticking it brings its own light back. Before, the eerie light was there from the start and gave the curse away. The eerie lights now use animations from D35E's item sheet, so saving the sheet no longer clears the animation.

## 1.14.9.16

- Ships the Treasure Generator 9.97: custom curses on a "Custom Curses" page of the Treasure Lists journal (your own curses, drawbacks, situations and specific cursed items, with weights, the items they fit and buff penalties); the SRD's curses can be switched off one by one.

## 1.14.9.15

- Crafting a specific magic item (Rings, rods, staffs, wondrous / Specific magic arms): the caster level needed is never lower than the minimum caster level that can cast the item's required spells (SRD), e.g. Ring Gates needs 17 for gate. The window says which spell sets it. Needs Curios for the spell data.
- Ships Crafting 1.92: a staff (or, for powers, a psicrown) can supply a spell; scrolls and wands name their psionic equivalents (power stone, dorje).

## 1.14.9.14

- Ships the Treasure Generator 9.96: cursed items (SRD tables; Generation settings: a flat rate, 1% by default, or by grade, 3% / 2% / 1%), with D35E's Cursed mark, buffs for active curses and an eerie light on cursed items that shed light.
- The Forge has a "Cursed" choice: no curse, a random SRD curse, or a chosen kind. A reversed curse turns the enhancement bonus into a penalty.

## 1.14.9.13

- The crafting window's caster-level reason for an intelligent item now reads "an intelligent item (caster level 15)" instead of "an intelligent item 15"; the number is filled in by the code, so translations keep the {n} placeholder (French: "un objet intelligent (NLS {n})").
- French words: Gilgalad's corrections to the Words tab are applied (Improved and Greater armor abilities in the right order, base ammunition named in the plural, shop words, gems, art objects and materials).

## 1.14.9.12

- Ships Axecleft's Tools 9.0, Treasure Generator 9.95, Merchant Generator 7.9, Crafting 1.91: the same scripts now run on Foundry v11 too (the Foundry v11 build of this module is 1.11 instead of 1.14). On v11, windows and dialogs use Foundry's classic ones; nothing changes on v13/v14.
- Intelligent items are offered only when the D35E system supports them (3.1.0 or later); with older D35E versions the Intelligent options are hidden.

## 1.14.9.11

- French draft, second pass: Gigalad's terminology corrections are applied (weapon and armor abilities, bane foes, metamagic words, item grades Faible/Puissant, Pierre psionique, Biens précieux, Token, Améliorer, Objet spécial, Grimoire).
- French weapon and armor names list their abilities after the bonus, each noun with its own "de": "Hache d'arme +2, sainte, de feu et de rapidité".
- Ships the Merchant Generator 7.8: shop-name words have their own lines in the word files (Shop: Anvil, Shop: Shadow), so a shop word can differ from the same English word in item names. English shop names are unchanged.

## 1.14.9.10

- French draft: lang/fr.json (buttons, menus, hints, messages and name patterns) and lang/fr.words.json (the words in item and shop names, with their genders) are filled in, and languages.json now lists fr, so worlds set to French show this module in French. A first draft for Gigalad to correct; English worlds are unchanged.

## 1.14.9.9

- Axecleft's Tools 8.4: word files. Each module's lang folder has words.template.json, every English word that goes into names (abilities, materials, base items, gems, art objects, item kinds, shop-name words); a translator copies it to <code>.words.json and writes each word with a short notation: "Épée longue (f)" (text and gender), "(f)" (gender only, keeping Babele's name), "acéré/acérée/acérés/acérées" (forms that agree with the noun), "de feu (of)" (a word that moves after the noun). Patterns can also hold agreeing words: {~sculpté/sculptée}. lang/README.md explains it. This module's template has 413 words.
- Ships the Merchant Generator 7.7: shop names ("The Gilded Anvil", "Garrick's Smithy") go through the grammar and the word files, so they can read "L'Enclume dorée" or "Forge de Garrick".
- Ability, material, size and base-item words come from the word file when it has them (with their genders, so abilities agree with the weapon or armor).
- English names are unchanged.

## 1.14.9.8

- Axecleft's Tools 8.3: names built from parts ("+1 Flaming Longsword of Speed", "Scroll of Fireball", "Gold Ring set with Ruby") follow the language's grammar: the name patterns are translated in lang/<code>.json like other texts (word order), and a new grammar file per language (lang/<code>.grammar.json) sets the word for "and", articles, agreement ("acérée" with "Épée longue"), elision (de → d'), contractions (de le → du) and capital letters. Drafts for French, Spanish and Portuguese are included (used once the language is listed in languages.json); lang/README.md explains patterns and grammar files.
- Built arms keep their English name (for matching) whatever language the world is in; armory.json marks which abilities go after "of" (as D35E's English items have them), since a translated enhancement's own name extension can't be used for that.
- English names are unchanged.

## 1.14.9.7

- The Armory's own windows are translatable: the Forge tab, the three crafting tabs (magic arms and armor, specific magic arms, arms and armor by Craft), rule messages, item descriptions and summaries, ammunition notes and intelligent items. Prices use the world's number format. lang/template.json now lists 1,068 texts.
- Fixed: crafting magic arms with a custom ability (Shared Data or your own enhancement item) stopped with an error.
- Fixed: in a translated world, making an item intelligent could add its intelligence section to the description twice.

## 1.14.9.6

- Axecleft's Tools 8.2: a language loader for Axecleft's modules. Each module has a lang folder (template.json to translate, one file per language, e.g. fr.json); texts not translated yet stay in English, Brazilian and European Portuguese fall back on each other, and setting names are translated too.
- Ships the Treasure Generator 9.94, Merchant Generator 7.6 and Crafting 1.9: their windows, chat cards and messages are translatable. The Armory's own windows follow next.

## 1.14.9.5

- Worlds in other languages: the special-ability dropdowns (Forge, Crafting) and the ability headings in an item's description use D35E's translated enhancement names ("Feu", "Froid"; "Défense (Light Fortification)" when one D35E item covers several grades). Abilities D35E has no item for stay in English. Item names keep the English ability words until the per-language grammar files.

## 1.14.9.4

- Ships Axecleft's Crafting 1.8: spell requirements in the world's language.

## 1.14.9.3

- Worlds in other languages: enhancement and material sources are found when Babele translates the compendium labels ("Propriétés spéciales", "Matériaux"); the forge and crafting lists use the English labels too. Ships the Treasure Generator 9.93.

## 1.14.9.2

- Axecleft's Tools 8.1: works with Babele 2.9 (Foundry 13/14), which keeps its translations in a new place; with it, translated compendium items are found by their English names again.

## 1.14.9.1

- Added module update function.

## 1.14.9

- **Worlds in other languages** (Babele-translated compendiums, French, Spanish, Portuguese…): base weapons and armor, enhancements, specific items and feats are found by their English names, so random arms, the Forge and crafting work there as in English. Wooden and metal parts are read from the English name (a "Bâton" is still a quarterstaff).
- Crafting specific magic arms and armor in a translated world reads D35E's English construction line for the item (new data/prereqs.json), since its translated description can't be read.
- Axecleft's Tools 8: in a world not in English, naming or renaming an item asks for its English name (optional; Skip / Don't ask again), and item sheets get an "English name" button, so items made in your language are recognized by the treasure, merchant and crafting tools.
- Ships the Treasure Generator 9.92 and the Crafting engine 1.7.
- Item names still mix languages ("+1 Épée longue of Flaming"); translated names come with the language files.

## 1.14.8.3

- Ships the Merchant Generator 7.5: epic stock in Epic campaign settlements of any size (about 1 magic item in 10, past the gp limit).

## 1.14.8.2

- Ships the Treasure Generator 9.91 (epic scrolls among the epic extra items at EL 21+).

## 1.14.8.1

- **Epic crafting** (Crafting engine 1.6): epic arms (enhancement above +5, total above +10, or an epic special ability) need Craft Magic Arms and Armor and Craft Epic Magic Arms and Armor, cost market price ÷ 100 + 10,000 XP, and take 1 day per 10,000 gp of base price (house rule, reported). Choosing an epic ability turns the item epic by itself. Only while Epic items is on.

## 1.14.8

- **SRD epic arms** (only while Epic items is on, Treasure Generator → Generation settings):
  - The SRD Epic Magic Items tables: epic weapons and armor/shields (+1 to +10, specific epic arms, epic special abilities, and +11 to +20 with "roll again and add +10"), epic weapon abilities (Acidic/Fiery/Icy/Lightning/Sonic Blast, Mighty Disruption, Dread, Anarchic/Axiomatic/Holy/Unholy Power, Everdancing, Distant Shot, Triple-Throw, Unerring Accuracy) and epic armor and shield abilities (Great Invulnerability, Great Spell Resistance 21–27, Negating, Acid/Cold/Fire/Lightning/Sonic Warding, Exceptional and Infinite Arrow Deflection, Great Reflection), with their "roll on the nonepic table" rows.
  - Specific epic arms: Stormbrand, Quarterstaff of Alacrity, Souldrinker, Backstabber, Mace of Ruin, Gripsoul, Elven Greatbow, Finaldeath, Chaosbringer, Holy Devastator, Unholy Despoiler, Everwhirling Chain; Shapeshifter's Armor, Warlord's Breastplate, Dragonskin Armor, Armor of the Celestial Battalion, Armor of the Abyssal Horde, Antimagic Armor, Bulwark of the Great Dragon (D35E's items at SRD prices; D35E has wrong prices for several).
  - Random treasure (Treasure Generator 9.9, EL 21+ epic items) and the Forge (new grade **Epic (SRD epic tables)**; epic abilities in their own groups). An epic roll keeps going until the item really is epic (the epic tables also hold +1 to +5 rows).
  - Price (SRD): an epic special ability (price modifier above +5) makes the item epic, so its whole magic price is ×10, as with an enhancement above +5 or a total above +10. Epic items are marked epic (system.epic).
- Ships the Treasure Generator 9.9.

## 1.14.7.3

- Ships the Treasure Generator 9.8: trap loot (incidental loot for trap tokens, ¼ to 1× by CR) and a fix for rolling loot by hand while Automatic loot is on.

## 1.14.7.2

- Ships the Crafting engine 1.5 (searchable lists without the Treasure Generator; also shipped by Axecleft's Traps, Poisons, and Diseases for its Trap kits tab).

## 1.14.7.1

- Ships Axecleft's Tools 7 (searchable lists that scroll, for modules without the Treasure Generator, such as Traps).
- Ships the Treasure Generator 9.7: **Token loot**, each NPC token's own treasure by its CR, by hand or automatically when an unlinked token is placed (see TREASURE-GENERATOR-CHANGELOG.md).

## 1.14.7

- **SRD psionic weapon, armor and shield abilities** (only while Psionics is on, Treasure Generator → Generation settings):
  - Weapons: Bodyfeeder, Collision, Coup de Grace, Dislocator, Dissipater, Great Dislocator, Lucky, Manifester, Mindcrusher, Mindfeeder, Parrying, Power Storing, Psibane, Psychic, Psychokinetic, Psychokinetic Burst, Soulbreaker, Sundering, Suppression, Teleporting.
  - Armor and shields: Aporter, Averter, Ectoplasmic, Floating, Gleaming, Heartening, Landing, Linked, Manifester, Mindarmor, Phasing, Power Resistance 13/15/17/19, Quickness, Radiant, Ranged, Seeing, Time Buttress, Vanishing, Wall.
  - D35E has no enhancement items for them, so the Armory builds each one from its SRD entry: name, +bonus or gp price, and a description with its construction line. The SRD effects aren't automated; the description says to see the SRD (as with Ghost Touch armor).
  - **Random treasure and merchants:** new world setting **Psionic share of magic arms and armor (%)** (default 10): that share of magic arms with special abilities roll on the SRD psionic ability tables instead. Curios' Psionic emporium now stocks a few psionic weapons and armor.
  - **Forge:** the ability lists have SRD psionic groups, and each slot has **Random psionic (by grade)**.
  - **Crafting:** psionic abilities need **Craft Psionic Arms and Armor**, with their powers in place of spells and manifester level as caster level (Power Storing: creator level 12). An item with only psionic abilities needs only that feat; mixed with ordinary abilities, both feats.
  - Items with psionic abilities are marked psionic (system.psionic), so they disappear while Psionics is off.
- Fixed: Flaming and Flaming Burst asked for flame blade *and* flame strike or fireball; the SRD needs any one of the three.
- Ghost Touch armor's description and name now come from armory.json like the psionic abilities (no change in play).
- "Coup de Grace": small words stay lowercase in ability names.

## 1.14.6.1

- The item boxes in the Crafting window (Specific magic arms) and the Treasure Generator now open a list that scrolls and stays on screen (Treasure Generator 9.6, Crafting engine 1.4).

## 1.14.6

- **Specific magic arms in the Crafting window** (new tab "Specific magic arms"): Flame Tongue, Celestial Armor, Holy Avenger, Javelin of Lightning, Lion's Shield… any named magic weapon, armor, shield or ammunition in your item compendiums (D35E's Magic Items by default). Epic ones are listed only while Epic items is on.
  - Requirements come from the item's **SRD construction line**: Craft Magic Arms and Armor (or the feat it names, e.g. Craft Rod for a rod of python), each spell with the SRD's "or", alignment, level, skills, and anything else for the GM.
  - Caster level: at least 5 and 3 × the item's enhancement bonus (SRD), or more where the line says so; the item's own caster level is shown.
  - **Cost by the SRD statblock:** "Cost 10,515 gp + 816 XP" is split the SRD way: the XP gives the magic's base price (816 × 25 = 20,400 gp, so supplies 10,200 gp) and the rest (315 gp) is the masterwork longsword the crafter supplies. Items without a Cost line count the whole price as magic (noted on the card).
  - **Price:** the Armory's price corrections first; otherwise, when the compendium's price is missing or differs from the statblock ("Price 26,500 gp"), the statblock wins.
  - A collapsible **How requirements are found** box explains the line, so custom specific items can be made craftable.
- Ships the Crafting engine 1.3.

## 1.14.5.2

- **Custom special abilities are now checked when crafting.** An enhancement that isn't an SRD ability (from Shared Data or your own compendium) has its prerequisites read from the SRD construction line in its description ("Moderate evocation; CL 10th; Craft Magic Arms and Armor, flame blade, flame strike or fireball; Price +1 bonus"): its caster level, spells (with "or") and alignment. Without the line, the GM still decides, as before.
- The Crafting window's magic arms tab has a collapsible **How requirements are found** box explaining the line's format.
- Ships the Crafting engine 1.2.

## 1.14.5.1

- **Epic is now a world switch.** The Forge's and the Crafting window's Epic options only appear while **Epic items** is ticked in the Treasure Generator's Generation settings (Treasure by Level tab). It is shared by every Axecleft module.
- Ships Treasure Generator 9.5 and Merchant Generator 7.4 (Psionics and Epic items switches, the Epic campaign settlement character).

## 1.14.5

Ammunition abilities and sizes. With this, the Armory's planned features are complete.

- **Special abilities on ammunition now work in D35E.**
  - Each ability's extra damage is added to the ammunition's own damage parts (D35E 3.1 "ammunition damage parts", mode add), so it is rolled whenever the ammunition is fired: flaming +1d6 fire, frost, shock, the bursts' critical dice, thundering.
  - Damage that only applies against some foes (holy, unholy, anarchic, axiomatic, bane) and other effects (thundering's deafness, wounding, merciful) go in the ammunition's attack note.
  - Magic ammunition also gets its enhancement as "ammunition enhancement", so it counts as magic against damage reduction.
- **Sizes (SRD):**
  - Small arms and armor cost the same and weigh half.
  - Large ones cost twice the base price and weigh twice as much; the masterwork and magic cost the same.
  - Weapons get D35E's weapon size, so D35E scales their damage dice itself.
  - Names show the size: "+1 Longsword (Small)".
  - Ammunition has no size.
  - Random treasure and merchants follow the SRD: 30% Small, 60% Medium, 10% another size (Large here). This is set in Generation settings (Treasure Generator 9.4) and can be changed or switched off.
  - The Forge and the Crafting window have a Size choice.
- Correction: earlier notes said Small armor costs half. That was 3.0; the 3.5 SRD keeps the price and halves the weight.

## 1.14.4

Intelligent items.

- **Intelligent arms and armor by the SRD**, built on D35E 3.1's own intelligent item support.
  - The Armory reads D35E's Intelligent Item Tables and doesn't post the table draws to chat. It rolls:
    - alignment (rerolled until it suits holy, unholy, axiomatic or anarchic);
    - the mind (two scores high, one 10, and which one is 10 is random);
    - communication, senses and languages (Common plus one per Intelligence bonus);
    - lesser and greater powers (no duplicates);
    - a special purpose and dedicated power.
  - Powers are attached as D35E powers: spells become spell-like powers with their uses per day, and the skill and alignment powers come from D35E's Intelligent Item Powers.
  - The SRD price of the mind, each power and the dedicated power is added to the item's base price.
  - The description lists every feature and the Ego (SRD Item Ego table); D35E keeps its own Ego on the sheet.
- **Random treasure and merchants:** magic weapons, armor and shields (specific items too, never ammunition) become intelligent at the Generation settings chance (SRD default 1%).
- **Special purpose** (Generation settings): the SRD doesn't say how often an item has one. By default, items with greater powers always have one; you can switch that off or add a chance for the others.
- **Forge:** "Intelligent" in the "Light, inscription and more" section: by Generation settings, no, random, or choose. Choosing lets you pick the alignment, the mind, each lesser and greater power, the special purpose and the dedicated power, each with Random.
- **Crafting:** "Make it intelligent" on magic arms and armor.
  - SRD: caster level 15, and the item takes the crafter's alignment.
  - The other features are rolled by the GM's client on approval ("Determine other features randomly"). Their price is added, so the gp, XP and time on the card rise accordingly before anything is charged.
  - If the crafter can't pay the new total, the card says so and stays pending.
- Shared scripts: Treasure Generator 9.3 (special purpose setting) and Crafting 1.1 (`beforeApprove` for features rolled at approval).

## 1.14.3

Crafting, by the SRD.

- **New Crafting window** (Axecleft's Tools, hammer icon), for players and the GM. It's the shared crafting engine (`axecleft-crafting.js`, version 1), so Curios, Gemstones and Traps, Poisons and Diseases can add their own items later.
  - **Magic arms and armor** (Craft Magic Arms and Armor):
    - The masterwork base can come from the crafter's inventory (it becomes the magic item), be bought (its price is the item cost), or be made with Craft first.
    - Choose the enhancement bonus (epic too), up to four special abilities with Bane's foe, and whether it sheds light. The SRD says the creator decides that at creation.
    - Costs follow the SRD. Magic supplies are ½ the base price in gp, and XP is 1/25 of the base price. The masterwork item is a separate item cost. A +1 flaming longsword is 4,000 gp and 320 XP plus the masterwork longsword.
    - Requirements are checked against the character:
      - the feat;
      - caster level, at least 3 × the bonus or the ability's own caster level if higher;
      - every required spell, which may also come from a helping caster, a scroll or a wand;
      - alignment (holy, unholy, anarchic, axiomatic);
      - the monk (ki focus);
      - gold;
      - XP, which can't cost a level.
    - Each SRD special ability's prerequisites come from the SRD and are now in `armory.json`.
  - **Arms and armor (Craft):**
    - Mundane and masterwork weapons, armor, shields and ammunition, with or without a special material.
    - The Craft DC comes from the SRD table, using weaponsmithing, armorsmithing or bowmaking.
    - The masterwork component is a separate DC 20 check.
    - Raw materials cost ⅓ of the price.
  - **Time** is shown, never enforced: 1 day per 1,000 gp of base price for magic items, and weeks from check × DC for Craft.
- **Requests and approval:**
  - A player's item goes to the GM as a private chat card with every cost, requirement (✔/✘), check, and the time required.
  - The GM chooses how the checks are rolled (public, private GM or blind GM), then **Approve**, **Edit** or **Reject**.
  - On approval the gp and XP are spent; the SRD spends them at the start of the work.
  - Then the player rolls the checks from the card. Craft rules apply:
    - Failing by 4 or less makes no progress; roll again.
    - Failing by 5 or more ruins half that part's raw materials; pay half again or abandon.
    - Blind rolls are resolved by the GM.
  - When every check succeeds, the item is created, identified, in the character's inventory, and the masterwork base it was made from is used up.
  - The GM can also **Approve and craft now**.
- **Settings** (Configure Settings → Axecleft's Armory):
  - Players may craft.
  - Magic item checks: SRD (no check, the default) or the Spellcraft house rule (DC 5 + caster level, +5 for each missing prerequisite instead of blocking; failing by 5 or more loses the gp and XP).
  - Poison crafting house rule, for later.
  - Default roll mode.
  - Charge gp, charge XP, and the XP level floor.
- An inventory item named "Masterwork Longsword" now enchants to "+1 Longsword", not "+1 Masterwork Longsword".

## 1.14.2.1

Epic items.

- **Epic option in the Forge:** a new "Epic" checkbox lifts the +5 enhancement and +10 total limits so the GM can craft high-powered items. The Enhancement dropdown then offers +6 to +20, and Random abilities may push the total past +10.
- Epic items are priced by the SRD's epic rules: the square of the total bonus × 20,000 gp for weapons and ammunition (per 50), × 10,000 gp for armor and shields. Examples: a +6 longsword is 720,315 gp, and a +6 full plate is 361,650 gp. An item at +5 / +10 or less keeps its normal price, even with Epic checked.
- In macros, pass `epic: true` to `api.build`. Random treasure and merchants never make epic items.

## 1.14.2

The Forge.

- **Forge tab** in the Treasure Generator (hammer icon): make weapons, armor, shields and ammunition by hand.
  - Dropdowns for kind, base item (the mundane arms in your item sources), grade, enhancement bonus (+1 to +5), masterwork, special material and up to four special abilities (SRD abilities plus any other enhancements in your Enhancements sources, under "Your enhancements"). Bane adds a foe dropdown.
  - Every choice can be Random. Random parts are rolled on the SRD tables for the chosen grade, and rolled again for each item when you make several.
  - Lists show only what fits the chosen kind or base item (no armor abilities on a sword, no darkwood on a chain shirt).
  - A live preview shows the name, the price with its parts, and what players see while the item is unidentified. Choices that break an SRD rule show the reason in red, and Generate refuses them.
  - "Light, inscription and more": light by Generation settings, none, or on (look from its abilities, a theme, or a custom color and animation, with bright and dim radii); inscription hint; start identified; number of ammunition pieces; items to make (1–10).
  - Items go wherever the window's destination says (Items folder, selected tokens or an actor), like the other tabs.
  - The Forge remembers your last kind, base, grade, bonus, material and light choice.

## 1.14.1

The builder and random generation.

- **Builder** (`game.modules.get("axeclefts-armory").api.build(spec)`): a mundane base item from your item sources plus masterwork, a special material, an enhancement bonus (+1 to +5) and special abilities becomes a finished D35E item.
  - Special abilities are D35E's own enhancement items (from your Enhancements sources), embedded at the right level (Flaming 1; Fortification, Shadow, Slick and Silent Moves 1–3; Spell Resistance 1–4). Bane takes a designated foe ("+1 Undead Bane Longsword", "+1 Orc Bane Dagger"). Armor Ghost Touch, which D35E lacks, is built from the Armory's data.
  - Special materials attach D35E's material item (hardness, damage-reduction properties) and apply the SRD: mithral (half weight, one category lighter, −10% spell failure, +2 max Dex, armor check penalty 3 less), darkwood (half weight; shields' penalty 2 less), adamantine, dragonhide, cold iron, alchemical silver.
  - SRD rules are enforced: abilities need at least +1, the total stays at +10 or less, keen and vorpal need the right damage type, disruption a bludgeoning weapon, throwing a melee weapon, returning a thrown one; metal materials need metal parts, darkwood needs wood; an ability listed twice is refused.
  - Priced by the SRD, materials included (D35E's automatic pricing leaves them out, so its name and price automation is switched off on Armory items). Examples: +1 longsword 2,315 gp; +1 flaming longsword 8,315; mithral chain shirt 1,100; dragonhide full plate 3,300; +1 cold iron longsword 4,330; 50 +1 arrows 2,302.5.
  - Magic items start unidentified: players see "Masterwork Longsword" at its mundane price until the item is identified. Masterwork and special-material items without magic are identified.
  - The description lists each ability with D35E's text, the material's effects, and any light or inscription.
  - Magic ammunition is a D35E ammunition item with its attack and damage bonus; abilities on ammunition are described (add their damage by hand for now).
- **Random generation by the SRD tables** for the Treasure Generator (Treasure by Level) and merchants:
  - Magic weapons, armor and shields by grade (minor, medium, major): enhancement bonus, "special ability and roll again", base item from the type tables, abilities from the melee, ranged, armor or shield tables (duplicates and invalid abilities rerolled, two versions of one ability keep the better, +10 limit), bane foes.
  - Specific weapons, armor and shields from D35E's Magic Items at their SRD prices (Luck Blade by wishes left).
  - Mundane items: the SRD Mundane Items table's armor and masterwork weapons, darkwood shields and masterwork shields.
  - A bowyer's (ranged) magic and masterwork weapons come from the ranged table.
  - Light and inscription hints follow the Generation settings (30% of magic melee weapons shed light, colored by their abilities; 15% of weapons carry a hint).
- Not yet: intelligent items, the Forge (crafting by hand), ammunition ability damage.

## 1.14.0.1

- Enhancement and special material sources (Item Sources tab), 17 price corrections for D35E's specific magic arms. Needs the Treasure Generator script version 9.

## 1.14.0

- First build: data/armory.json (SRD tables, D35E links, materials, generation defaults).
