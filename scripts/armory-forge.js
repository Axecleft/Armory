/**
 * Axecleft's Armory — the Forge: a Treasure Generator tab for making arms by hand.
 *
 * Every choice is a dropdown with Random; Random parts are rolled on the SRD tables at the chosen grade
 * when you press Generate. A live preview shows the name, price and any rule the choices break.
 */
import * as D from "./armory-d35e.js";
import { abilityTitle, materialName } from "./armory-builder.js";

const MOD = "axeclefts-armory";
const T = () => globalThis.AxecleftTreasure;

/** A name from this module's English data as shown in the world's language: the word file's entry, else the name given
 *  (Babele's), else the English; first letter capitalised for lists. */
const dn = (en, shown) => {
  const s = String(globalThis.AxecleftTools?.word?.(en, { text: shown ?? null })?.text || shown || en || "");
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const opt = (v, label, sel, extra = "") => `<option value="${esc(v)}"${String(v) === String(sel ?? "") ? " selected" : ""}${extra}>${esc(label)}</option>`;
const { gp, t } = D;
const H = (s, d) => esc(t(s, d));
const normName = (s) => String(s ?? "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']+/g, " ").trim();
/**
 * An ability with no D35E enhancement for Babele to translate (the SRD psionic and epic abilities, armor ghost touch):
 * the language file's title ("Bodyfeeder": "…"), else the word file's word made into a title
 * ("d'ingestion corporelle (adj)" → "Ingestion corporelle"; "dissipateur/dissipatrice/…" → "Dissipatrice", as D35E's "Dansante"), else English.
 */
const ownTitle = (k) => {
  const en = abilityTitle(k), tr = D.ownT(en) ?? t(en);
  if (tr && tr !== en) return tr;
  const A = globalThis.AxecleftTools;
  if (!A?.word || game.i18n?.lang === "en") return en;
  const found = (w) => w && (w.forms || (w.text && normName(w.text) !== normName(k) && normName(w.text) !== normName(en)));
  const w = [A.word(k), A.word(en)].find(found); // "Power resistance (13)" is "Power Resistance 13" in the word file
  if (!w) return en;
  let s = String((w.forms ? w.forms.f : w.text) ?? "").trim();
  if (w.role) s = s.replace(/^(de|del|do|da|di)\s+|^d['’]/i, "");
  return s.charAt(0).toLocaleUpperCase() + s.slice(1);
};
const d100 = () => 1 + Math.floor(Math.random() * 100);
const pick = (l) => l[Math.floor(Math.random() * l.length)];
const inGrade = (rows, grade, r) => rows.find((x) => x[grade] && r >= x[grade][0] && r <= x[grade][1]);
const SLOTS = 4; // ability rows shown at first; another appears whenever every row is filled
/** The builder's price part labels, translated when shown. */
const PART_WORDS = [/*t*/"base", /*t*/"masterwork"]; // eslint-disable-line no-unused-vars
const KINDS = [["weapon", /*t*/"Weapon"], ["armor", /*t*/"Armor"], ["shield", /*t*/"Shield"], ["ammo", /*t*/"Ammunition"]];
const KIND_LABEL = Object.fromEntries(KINDS);
const STORE = "axeclefts-armory.forge.";
const remember = (k, v) => { try { localStorage.setItem(STORE + k, v); } catch (e) { /* private mode */ } };
const recall = (k, d) => { try { return localStorage.getItem(STORE + k) ?? d; } catch (e) { return d; } };

export class ArmoryForge {
  constructor(api) { this.api = api; this.bases = null; this.custom = null; }
  get b() { return this.api.builder; }
  get g() { return this.api.generator; }
  get data() { return this.api.data; }

  /* ---------- catalogs ---------- */

  /** Mundane arms in the item sources (D35E's first), by kind: { weapon: [{ pack, id, name, label, ranged }], ... }. */
  async loadBases() {
    const out = { weapon: [], armor: [], shield: [], ammo: [] }, seen = new Set();
    const packs = [...new Set(["D35E.weapons-and-ammo", "D35E.armors-and-shields", ...(T()?.itemSources?.().packs ?? [])])]
      .filter((id) => id !== "D35E.magicitems" && !/magic|wondrous|enchant/i.test(game.packs.get(id)?.metadata?.originalLabel ?? game.packs.get(id)?.metadata?.label ?? ""));
    for (const id of packs) {
      const pack = game.packs.get(id);
      if (!pack) continue;
      let index = [];
      try { index = await D.enIndex(pack, { fields: ["type", "system.equipmentType", "system.subType", "system.enh", "system.armor.enh", "system.price", "system.weaponSubtype", "system.properties.dbl"] }); } catch (e) { continue; }
      for (const e of index) {
        const kind = D.armsKind(e);
        if (!kind || Number(e.system?.enh) > 0 || Number(e.system?.armor?.enh) > 0 || /\bunarmed\b|\bspikes?\b/i.test(e.name)) continue;
        if (e.system?.price === null || e.system?.price === undefined) continue;
        const key = `${kind}|${normName(e.name)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out[kind].push({ pack: id, id: e._id, name: dn(e.name, e.display ?? e.name), en: e.name, label: pack.metadata?.label ?? id, ranged: e.system?.weaponSubtype === "ranged", double: !!e.system?.properties?.dbl }); // shown as named in this world
      }
    }
    for (const k of Object.keys(out)) out[k].sort((a, b) => a.name.localeCompare(b.name));
    this.bases = out;
    return out;
  }
  /** Enhancements from the sources that aren't SRD abilities the Armory knows (GM or Shared Data ones). */
  async loadCustom() {
    // Read fresh each time a window opens, so enhancements imported since (Shared Data, MIC…) are listed without a reload
    const items = await (T()?.kindItems?.(`${MOD}.enhancements`, { force: true }) ?? []);
    // English name -> name as this world shows it (Babele: "Flaming" -> "Feu"), for the ability dropdowns
    this.shownAb = new Map(items.filter((x) => x.display && x.display !== x.name).map((x) => [normName(x.name), x.display]));
    const known = new Set([...Object.values(this.data.abilities.weapon), ...Object.values(this.data.abilities.armor)].map((o) => normName(o.d35e)).filter(Boolean));
    for (const f of this.data.tables.baneFoes) known.add(normName(f.d35e));
    ["+1 weapon enhancement", "+1 armor enhancement"].forEach((n) => known.add(normName(n)));
    // Materials made as enhancements (Shared Data's Mithral, Dragonhide, Bluewood) are superseded by the Material dropdown
    for (const m of this.data.materials) known.add(normName(m.name));
    ["bluewood", "dragonhide", "mithral", "adamantine", "darkwood", "intelligence"].forEach((n) => known.add(n));
    // D35E's own epic enhancements that the Armory's SRD epic abilities cover (Dread of Undead is Dread against undead)
    ["everdancing", "dread of undead"].forEach((n) => known.add(n));
    this.custom = items.filter((x) => !known.has(normName(x.name)) && ["weapon", "armor"].includes(x.entry?.system?.enhancementType))
      .map((x) => ({ name: x.name, type: x.entry.system.enhancementType, pack: x.packLabel }))
      .sort((a, b) => a.name.localeCompare(b.name));
    return this.custom;
  }
  async prepare() {
    await this.api.loaded;
    await Promise.all([this.loadBases(), this.loadCustom(), this.api.intelligence?.loadTables().catch((e) => console.warn(`${MOD} | intelligent item tables`, e))]);
  }

  /** Abilities for the slot dropdowns, with the kinds each fits: [{ value, label, kinds }]. */
  abilityOptions() {
    const out = [];
    const w = this.data.abilities.weapon, a = this.data.abilities.armor;
    const wKinds = (o) => [o.applies.some((x) => x === "melee" || x === "ranged" || x === "thrown") ? "weapon" : null, o.applies.includes("ammo") ? "ammo" : null].filter(Boolean);
    const psi = T()?.rules?.()?.psionics !== false; // the shared Psionics switch
    const epic = T()?.rules?.()?.epic === true;      // the shared Epic items switch
    const ok = (o) => (!o.psionic || psi) && (!o.epic || epic);
    // In a translated world: the enhancement's translated name; the English one added when D35E's item covers several grades ("Défense (Light Fortification)")
    // The Armory's language file first ("Light Fortification": "Défense légère"), so a translator can override Babele's names
    const label = (k, o) => {
      const mine = D.ownT(abilityTitle(k));
      if (mine) return mine;
      const en = o.d35e ?? k, shown = this.shownAb?.get(normName(en));
      return !shown ? ownTitle(k) : normName(en) === normName(k) ? shown : `${shown} (${abilityTitle(k)})`;
    };
    for (const [k, o] of Object.entries(w)) if (ok(o)) out.push({ value: `srd:${k}`, label: label(k, o), kinds: wKinds(o), group: t(o.psionic ? "SRD psionic weapon abilities" : o.epic ? "SRD epic weapon abilities" : "SRD weapon abilities") });
    for (const [k, o] of Object.entries(a)) if (ok(o)) out.push({ value: `srd:${k}`, label: label(k, o), kinds: o.applies.filter((x) => x === "armor" || x === "shield"), group: t(o.psionic ? "SRD psionic armor and shield abilities" : o.epic ? "SRD epic armor and shield abilities" : "SRD armor and shield abilities") });
    for (const c of this.custom ?? []) out.push({ value: `custom:${c.name}`, label: `${c.name} (${c.pack})`, kinds: c.type === "weapon" ? ["weapon", "ammo"] : ["armor", "shield"], group: t("Your enhancements") });
    return out;
  }

  /* ---------- intelligence ---------- */
  intelContent() {
    const I = this.api.intelligence;
    if (!I) return ""; // D35E before 3.1.0: no intelligent items
    if (!I?.tables) return `<p class="hint">${H("Intelligent items need D35E's Intelligent Item Tables compendium.")}</p>`;
    const sel = (name, kind, first = ["", t("Random")]) => `<select name="forge.${name}">${opt(first[0], first[1], "")}${I.options(kind).map((o) => opt(o.value, o.label, "")).join("")}</select>`;
    const aligns = [["", /*t*/"Random (suits holy, unholy, axiomatic, anarchic)"], ["lg", /*t*/"Lawful good"], ["ng", /*t*/"Neutral good"], ["cg", /*t*/"Chaotic good"], ["ln", /*t*/"Lawful neutral"], ["nn", /*t*/"Neutral"], ["cn", /*t*/"Chaotic neutral"], ["le", /*t*/"Lawful evil"], ["ne", /*t*/"Neutral evil"], ["ce", /*t*/"Chaotic evil"]];
    return `<div class="form-group" data-forge="intel"><label>${H("Intelligent")}</label><select name="forge.intel">${opt("settings", t("By Generation settings (random)"), recall("intel", "settings"))}${opt("none", t("No"), recall("intel", "settings"))}${opt("random", t("Yes, all features random"), recall("intel", "settings"))}${opt("choose", t("Yes, choose the features"), recall("intel", "settings"))}</select></div>
      <div data-forge="intel-choose">
        <div class="form-group"><label>${H("Alignment")}</label><select name="forge.ialign">${aligns.map(([v, l]) => opt(v, t(l), "")).join("")}</select></div>
        <div class="form-group"><label>${H("Mind")}</label>${sel("icap", "capabilities")}</div>
        ${[0, 1, 2, 3].map((i) => `<div class="form-group" data-forge-il="${i}"><label>${H("Lesser power {n}", { n: i + 1 })}</label>${sel(`il${i}`, "lesser")}</div>`).join("")}
        ${[0, 1, 2].map((i) => `<div class="form-group" data-forge-ig="${i}"><label>${H("Greater power {n}", { n: i + 1 })}</label>${sel(`ig${i}`, "greater")}</div>`).join("")}
        <div class="form-group"><label>${H("Special purpose")}</label><select name="forge.ipurpose">${opt("rule", t("By Generation settings"), "")}${opt("none", t("None"), "")}${opt("random", t("Random"), "")}${I.options("purpose").map((o) => opt(o.value, o.label, "")).join("")}${opt("custom", t("Your own…"), "")}</select></div>
        <div class="form-group" data-forge="intel-purpose-text"><label>${H("Your purpose")}</label><input type="text" name="forge.ipurposeText" placeholder="${H("e.g. Defend the town of Hommlet")}"><p class="hint">${H("Used for Your own…, and when the roll gives the GM's choice. Blank: the item says the GM chooses.")}</p></div>
        <div class="form-group" data-forge="intel-dedicated"><label>${H("Dedicated power")}</label>${sel("idedicated", "dedicated")}</div>
        <p class="hint">${H("The mind sets how many lesser and greater powers it has. Prices follow the SRD and are added to the item's price.")}</p>
      </div>`;
  }
  /** Make the built item intelligent as the form says (Generation settings, random, or chosen). */
  async applyIntel(built, facts, spec, f) {
    const I = this.api.intelligence;
    if (!I || facts.kind === "ammo" || !f.intel || f.intel === "none") return;
    if (!(spec.bonus > 0 || (spec.abilities ?? []).length)) return; // only magic items can be intelligent
    if (f.intel === "settings") return this.g.maybeIntelligent(built, facts, spec.bonus);
    const choice = { abilities: (built.craft?.abilities ?? []).map((a) => ({ name: a.title })), bonus: spec.bonus, effective: built.effective };
    if (f.intel === "choose") Object.assign(choice, { alignment: f.ialign || null, capabilities: f.icap, lesser: f.ilesser, greater: f.igreater, purpose: f.ipurpose, purposeText: f.ipurposeText, dedicated: f.idedicated });
    I.apply(built, await I.roll(choice));
  }

  /* ---------- the tab ---------- */

  content() {
    if (!this.bases) return `<p class="hint">${H("Loading the Forge…")}</p>`;
    const r = (k, d) => recall(k, d);
    const kind = r("kind", "weapon");
    const baseOpts = KINDS.map(([k, label]) => `<optgroup label="${H(label)}" data-kind="${k}">${(this.bases[k] ?? []).map((b) => opt(`${b.pack}|${b.id}`, b.name, r("base", ""), ` data-kind="${k}"${b.double ? ' data-double="1"' : ""}`)).join("")}</optgroup>`).join("");
    const mats = this.data.materials.map((m) => opt(m.name, materialName(m, { cap: true }), r("material", ""), ` data-kinds="${m.applies.join(" ")}"`)).join("");
    const abOpts = this.abilityOptions();
    const groups = [...new Set(abOpts.map((o) => o.group))];
    // One ability dropdown: "ab" for the item (the main end of a double weapon), "sb" for a double weapon's other end
    const abSelect = (i, p = "ab") => `<select name="forge.${p}${i}">${opt("", t("None"))}${opt("random", t("Random (by grade)"))}${T()?.rules?.()?.psionics !== false ? opt("randompsi", t("Random psionic (by grade)")) : ""}${groups.map((g) => `<optgroup label="${esc(g)}">${abOpts.filter((o) => o.group === g).map((o) => opt(o.value, o.label, "", ` data-kinds="${o.kinds.join(" ")}"`)).join("")}</optgroup>`).join("")}</select>`;
    this.abRow = (i, p = "ab") => `<div class="form-group"><label>${H("Ability {n}", { n: i + 1 })}</label>${abSelect(i, p)}</div>`;
    const foes = this.data.tables.baneFoes.map((f) => opt(f.foe, f.foe, "")).join("");
    const L = this.data.generation.light;
    const themes = Object.keys(L.themes).map((k) => opt(k, k, "")).join("");
    const anims = L.animationTypes.map((a) => opt(a, a ? a[0].toUpperCase() + a.slice(1) : t("None"), "")).join("");
    const GRADES = { minor: /*t*/"Minor", medium: /*t*/"Medium", major: /*t*/"Major" };
    return `<p class="hint">${H("Make weapons, armor, shields and ammunition by hand. Any choice can be Random: random parts are rolled on the SRD tables for the grade you pick. Prices follow the SRD; magic items start unidentified.")}</p>
      <div class="form-group"><label>${H("Kind")}</label><select name="forge.kind">${opt("random", t("Random"), kind)}${KINDS.map(([k, l]) => opt(k, t(l), kind)).join("")}</select></div>
      <div class="form-group"><label>${H("Base item")}</label><select name="forge.base">${opt("", t("Random (SRD tables)"), r("base", ""))}${baseOpts}</select></div>
      <div class="form-group"><label>${H("Grade")}</label><select name="forge.grade">${["minor", "medium", "major"].map((g) => opt(g, t(GRADES[g]), r("grade", "medium"))).join("")}${T()?.rules?.()?.epic ? opt("epic", t("Epic (SRD epic tables)"), r("grade", "medium")) : ""}</select><span class="hint" style="flex:1">${H("for Random bonus and abilities")}</span></div>
      <div class="form-group"><label>${H("Enhancement")}</label><select name="forge.bonus">${opt("", t("None"), r("bonus", "1"))}${opt("random", t("Random (by grade)"), r("bonus", "1"))}${[1, 2, 3, 4, 5].map((n) => opt(n, `+${n}`, r("bonus", "1"))).join("")}${Array.from({ length: 15 }, (_, i) => i + 6).map((n) => opt(n, t("+{n} (epic)", { n }), r("bonus", "1"), ' data-epic="1"')).join("")}</select></div>
      ${T()?.rules?.()?.epic ? `<div class="form-group"><label>${H("Epic")}</label><label class="atg-cb" style="flex:1"><input type="checkbox" name="forge.epic" ${r("epic", "0") === "1" ? "checked" : ""}> ${H("Allow epic items: enhancement past +5 and a total past +10, at SRD epic prices (×10)")}</label></div>` : ""}
      <div class="form-group"><label>${H("Masterwork")}</label><label class="atg-cb" style="flex:1"><input type="checkbox" name="forge.masterwork" ${r("masterwork", "1") === "1" ? "checked" : ""}> ${H("Masterwork (always, with a bonus, abilities or adamantine, mithral, darkwood, dragonhide)")}</label></div>
      <div class="form-group"><label>${H("Material")}</label><select name="forge.material">${opt("", t("None (ordinary)"), r("material", ""))}${opt("random", t("Random (one that fits)"), r("material", ""))}${mats}</select></div>
      <div class="form-group"><label>${H("Size")}</label><select name="forge.size">${opt("med", t("Medium"), r("size", "med"))}${opt("sm", t("Small (same price, half the weight)"), r("size", "med"))}${opt("lg", t("Large (twice the base price and weight)"), r("size", "med"))}${opt("random", t("Random (Generation settings)"), r("size", "med"))}</select></div>
      <fieldset><legend>${H("Special abilities")}</legend>
        <div data-forge-slots="ab">${Array.from({ length: SLOTS }, (_, i) => this.abRow(i)).join("")}</div>
        <div class="form-group" data-forge="bane"><label>${H("Bane foe")}</label><select name="forge.foe">${opt("random", t("Random (SRD table)"))}${foes}</select></div>
        <p class="hint">${H("Another ability row appears when every row is filled. Each ability needs at least +1; past +10 in all (the SRD limit unless epic items are allowed) the item is still made, with a warning. Abilities that don't fit the base (keen on a mace, returning on a longsword) are refused.")}</p>
      </fieldset>
      <fieldset data-forge="second"><legend>${H("Other end (double weapons)")}</legend>
        <div class="form-group"><label>${H("Enhancement")}</label><select name="forge.sbonus">${opt("random", t("Random (SRD: half the time the same bonus, else one less and no abilities)"), r("sbonus", "random"))}${opt("none", t("None (masterwork)"), r("sbonus", "random"))}${opt("same", t("Same as the main end"), r("sbonus", "random"))}${[1, 2, 3, 4, 5].map((n) => opt(n, `+${n}`, r("sbonus", "random"))).join("")}${Array.from({ length: 15 }, (_, i) => i + 6).map((n) => opt(n, t("+{n} (epic)", { n }), r("sbonus", "random"), ' data-epic="1"')).join("")}</select></div>
        <div data-forge-slots="sb">${this.abRow(0, "sb")}</div>
        <p class="hint">${H("SRD: each end of a double weapon is enchanted separately and priced as a weapon of its own. D35E keeps one set of enhancements per item, so the other end's bonus and abilities go in the item's attack note and description.")}</p>
      </fieldset>
      <details class="atg-sec" data-sec="forge-extras" ${r("sec.extras", "0") === "1" ? "open" : ""}><summary>${H("Light, inscription and more")} <small data-forge="extras-note"></small></summary>
        <div class="form-group"><label>${H("Light")}</label><select name="forge.light">${opt("settings", t("By Generation settings (random)"), r("light", "settings"))}${opt("none", t("None"), r("light", "settings"))}${opt("on", t("Sheds light"), r("light", "settings"))}</select></div>
        <div data-forge="light">
          <div class="form-group"><label>${H("Look")}</label><select name="forge.theme">${opt("", t("From its abilities (or neutral)"))}${themes}${opt("custom", t("Custom"))}</select></div>
          <div class="form-group" data-forge="custom-light"><label>${H("Color")}</label><input type="color" name="forge.color" value="#ffd27f" style="flex:0 0 4em"><label style="flex:0 0 auto;margin-left:8px">${H("Animation")}</label><select name="forge.anim">${anims}</select></div>
          <div class="form-group" data-forge="custom-light"><label>${H("Speed / intensity")}</label><input type="number" name="forge.speed" value="3" min="1" max="10"><input type="number" name="forge.intensity" value="4" min="1" max="10"></div>
          <div class="form-group"><label>${H("Bright / dim (ft)")}</label><input type="number" name="forge.bright" value="" min="0" step="5" placeholder="20"><input type="number" name="forge.dim" value="" min="0" step="5" placeholder="40"><span class="hint" style="flex:1">${H("blank: from Generation settings")}</span></div>
        </div>
        ${this.intelContent()}
        ${T()?.curseField?.("forge.cursed") ?? ""}
        <div class="form-group"><label>${H("Inscription hint")}</label><select name="forge.hint">${opt("settings", t("By Generation settings (random)"))}${opt("yes", t("Yes"))}${opt("no", t("No"))}</select></div>
        <div class="form-group"><label>${H("Identified")}</label><label class="atg-cb" style="flex:1"><input type="checkbox" name="forge.identified"> ${H("Start identified (magic items are unidentified otherwise)")}</label></div>
        <div class="form-group" data-forge="ammo"><label>${H("Ammunition")}</label><input type="number" name="forge.qty" value="50" min="1" step="1"><span class="hint" style="flex:1">${H("pieces (magic ammunition is priced per 50)")}</span></div>
        <div class="form-group"><label>${H("Items to make")}</label><input type="number" name="forge.count" value="1" min="1" max="10" step="1"><span class="hint" style="flex:1">${H("for each target; Random parts are rolled for each")}</span></div>
      </details>
      <div class="atg-preview" data-forge="preview"></div>`;
  }

  wire(section) {
    if (!section || !this.bases) return;
    const el = (n) => section.querySelector(`[name="forge.${n}"]`);
    const show = (sel, on) => section.querySelectorAll(`[data-forge="${sel}"]`).forEach((x) => { x.style.display = on ? "" : "none"; });
    // Ability rows: another appears whenever every row is filled
    const grow = () => {
      for (const box of section.querySelectorAll("[data-forge-slots]")) {
        const p = box.dataset.forgeSlots, sels = [...box.querySelectorAll("select")];
        if (sels.length && sels.every((x) => x.value) && this.abRow) box.insertAdjacentHTML("beforeend", this.abRow(sels.length, p));
      }
    };
    const filter = () => {
      grow();
      const kind = el("kind").value;
      // Base items, materials and abilities that fit the kind
      section.querySelectorAll('select[name="forge.base"] optgroup').forEach((g) => { g.style.display = kind === "random" || g.dataset.kind === kind ? "" : "none"; });
      const baseKind = el("base").selectedOptions[0]?.dataset.kind;
      if (kind !== "random" && baseKind && baseKind !== kind) el("base").value = "";
      const k = baseKind ?? (kind === "random" ? null : kind);
      const epic = !!el("epic")?.checked; // the Epic row only shows while the world's Epic items switch is on
      section.querySelectorAll("option[data-epic]").forEach((o) => { o.hidden = !epic; o.disabled = !epic; });
      if (el("bonus").selectedOptions[0]?.disabled) el("bonus").value = "5";
      section.querySelectorAll("option[data-kinds]").forEach((o) => { const fits = !k || o.dataset.kinds.split(" ").includes(k); o.hidden = !fits; o.disabled = !fits; });
      // Ability groups with nothing that fits (epic armor abilities on ammunition…) are hidden too
      section.querySelectorAll('select[name^="forge.ab"] optgroup, select[name^="forge.sb"] optgroup').forEach((g) => { const none = [...g.querySelectorAll("option")].every((o) => o.hidden); g.hidden = none; g.style.display = none ? "none" : ""; });
      for (const s of section.querySelectorAll('select[name^="forge.ab"], select[name^="forge.sb"], select[name="forge.material"]')) if (s.selectedOptions[0]?.disabled) s.value = s.name === "forge.sbonus" ? "5" : "";
      show("bane", [...section.querySelectorAll('select[name^="forge.ab"], select[name^="forge.sb"]')].some((s) => s.value === "srd:Bane"));
      // A double weapon's other end: for a chosen double weapon, or a random weapon (used if it comes out double)
      const dbl = el("base").selectedOptions[0]?.dataset.double === "1";
      show("second", dbl || (!el("base").value && (kind === "weapon" || kind === "random")));
      show("light", el("light").value === "on");
      show("custom-light", el("light").value === "on" && el("theme").value === "custom");
      show("ammo", k === "ammo" || (kind === "ammo"));
      const intel = el("intel")?.value;
      show("intel", k !== "ammo" && kind !== "ammo");
      show("intel-choose", intel === "choose" && k !== "ammo");
      const cap = this.api.intelligence?.tables?.capabilities?.[Number(el("icap")?.value)];
      const nl = el("icap")?.value === "" || !cap ? 4 : Number(cap.flags.lesser) || 0, ng = el("icap")?.value === "" || !cap ? 3 : Number(cap.flags.greater) || 0;
      section.querySelectorAll("[data-forge-il]").forEach((x) => { x.style.display = intel === "choose" && Number(x.dataset.forgeIl) < nl ? "" : "none"; });
      section.querySelectorAll("[data-forge-ig]").forEach((x) => { x.style.display = intel === "choose" && Number(x.dataset.forgeIg) < ng ? "" : "none"; });
      show("intel-dedicated", intel === "choose" && el("ipurpose")?.value !== "none");
      show("intel-purpose-text", intel === "choose" && el("ipurpose")?.value !== "none");
      const note = section.querySelector('[data-forge="extras-note"]');
      if (note) { const n = Number(el("count").value) || 1; note.textContent = `(${t("light {light}", { light: el("light").selectedOptions[0]?.text.toLowerCase() })}; ${t(el("identified").checked ? "identified" : "unidentified")}; ${t(n > 1 ? "{n} items" : "{n} item", { n })})`; }
      T()?.refreshSize?.();
    };
    let tmo = null;
    const changed = (ev) => {
      if (ev?.target?.name) { const k = ev.target.name.slice(6); if (["kind", "base", "grade", "bonus", "material", "light", "intel", "size", "sbonus"].includes(k)) remember(k, ev.target.value); if (k === "masterwork" || k === "epic") remember(k, ev.target.checked ? "1" : "0"); }
      filter();
      clearTimeout(tmo); tmo = setTimeout(() => this.preview(section), 250);
    };
    section.addEventListener("change", changed);
    section.addEventListener("input", (ev) => { if (ev.target.type === "number") changed(ev); });
    section.querySelector('details[data-sec="forge-extras"]')?.addEventListener("toggle", (ev) => { remember("sec.extras", ev.target.open ? "1" : "0"); T()?.refreshSize?.(); });
    filter();
    this.preview(section);
  }

  /** Read the form: what's chosen, with "random" left in place. */
  read(root) {
    const v = (n) => root.querySelector(`[name="forge.${n}"]`)?.value ?? "";
    const c = (n) => !!root.querySelector(`[name="forge.${n}"]`)?.checked;
    const [pack, id] = v("base").split("|");
    return {
      kind: v("kind"), base: v("base") ? { pack, id } : null, baseKind: root.querySelector('[name="forge.base"]')?.selectedOptions?.[0]?.dataset.kind ?? null,
      grade: v("grade") || "medium", bonus: v("bonus"), size: v("size") || "med", masterwork: c("masterwork"), epic: c("epic"), material: v("material"),
      abilities: [...root.querySelectorAll('select[name^="forge.ab"]')].map((x) => x.value).filter(Boolean), foe: v("foe"),
      sbonus: v("sbonus") || "random", sabilities: [...root.querySelectorAll('select[name^="forge.sb"]:not([name="forge.sbonus"])')].map((x) => x.value).filter(Boolean),
      light: v("light"), theme: v("theme"), color: v("color"), anim: v("anim"), speed: Number(v("speed")) || 3, intensity: Number(v("intensity")) || 4,
      intel: v("intel") || "settings", ialign: v("ialign"), icap: v("icap"), ipurpose: v("ipurpose") || "rule", ipurposeText: v("ipurposeText"), idedicated: v("idedicated"),
      ilesser: [0, 1, 2, 3].map((i) => v(`il${i}`)), igreater: [0, 1, 2].map((i) => v(`ig${i}`)),
      bright: v("bright"), dim: v("dim"), hint: v("hint"), identified: c("identified"), qty: Math.max(1, Number(v("qty")) || 50), count: Math.min(10, Math.max(1, Number(v("count")) || 1)),
    };
  }
  hasRandom(f) {
    return f.kind === "random" || !f.base || f.bonus === "random" || f.material === "random" || f.size === "random" || f.abilities.some((a) => a === "random" || a === "randompsi") || f.light === "settings" || f.hint === "settings" || ["settings", "random", "choose"].includes(f.intel)
      || (f.abilities.includes("srd:Bane") && f.foe === "random") || f.sbonus === "random" || (f.sabilities ?? []).some((a) => a === "random" || a === "randompsi");
  }

  /**
   * Turn the form into a builder spec, rolling every Random part. Returns { spec, facts }.
   * Abilities that don't fit are rerolled (Random) or reported (chosen).
   */
  async resolve(f) {
    const tb = this.data.tables;
    // Kind and base item
    let kind = f.baseKind ?? (f.kind === "random" ? null : f.kind);
    let base = f.base, rename = null;
    if (!base) {
      kind ??= pick(["weapon", "weapon", "weapon", "weapon", "armor", "armor", "shield", "ammo"]);
      if (kind === "weapon") { const w = this.g.weaponBase(false); if (w.row.table || /arrow|bolt|bullet/i.test(w.base.name)) return this.resolve({ ...f, kind: "weapon" }); base = w.base; rename = w.rename ? { to: w.rename, price: w.renamePrice } : null; }
      else if (kind === "ammo") base = { name: tb.ammunition[Math.floor(Math.random() * tb.ammunition.length)].d35e };
      else base = { name: (kind === "shield" ? tb.shieldType : tb.armorType).find((x) => d100() <= x.d[1])?.d35e ?? (kind === "shield" ? "Heavy Steel Shield" : "Chain Shirt") };
    }
    const baseDoc = await this.b.baseDoc(base);
    const facts = D.baseFacts(D.cleanCopy(baseDoc));
    kind = facts.kind;
    // Enhancement bonus: Random rolls the grade's table (specific-item and ability rows are rerolled)
    let bonus = f.bonus === "random" ? null : Number(f.bonus) || 0;
    const epicGrade = f.grade === "epic";
    if (epicGrade) f.epic = true; // the SRD epic tables make epic items
    if (bonus === null) {
      const table = epicGrade ? (kind === "armor" || kind === "shield" ? tb.epicArmorAndShields : tb.epicWeapons) : kind === "armor" || kind === "shield" ? tb.armorAndShields : tb.weapons;
      for (let i = 0; i < 50 && bonus === null; i++) {
        const row = inGrade(table, f.grade, d100());
        if (row?.bonus) bonus = row.bonus;
        else if (epicGrade && /^epic(Bonus|Armor|Shield)$/.test(row?.result ?? "")) bonus = this.g.epicBonus(kind === "armor" || kind === "shield" ? "epicArmorBonus" : "epicWeaponBonus");
      }
      bonus ??= 1;
    }
    // Abilities: chosen ones as they are; Random ones from the grade's table
    const chosen = [], randoms = f.abilities.filter((a) => a === "random").length, randomPsi = f.abilities.filter((a) => a === "randompsi").length;
    for (const a of f.abilities) {
      if (a === "random" || a === "randompsi") continue;
      if (a.startsWith("custom:")) { chosen.push({ d35e: a.slice(7), name: a.slice(7) }); continue; }
      const name = a.slice(4);
      const ab = { name };
      if (name === "Bane") ab.foe = f.foe === "random" ? tb.baneFoes.find((x) => { const r = d100(); return r >= x.d[0] && r <= x.d[1]; })?.foe ?? pick(tb.baneFoes).foe : f.foe;
      chosen.push(ab);
    }
    // Random psionic first (SRD psionic tables; a base nothing fits gets normal abilities instead), then Random
    let normal = randoms;
    if (randomPsi) {
      if (bonus < 1) bonus = 1;
      const table = kind === "armor" ? tb.psionicArmorAbilities : kind === "shield" ? tb.psionicShieldAbilities : facts.ranged ? tb.psionicRangedAbilities : tb.psionicMeleeAbilities;
      const rolled = await this.g.rollAbilities(facts, table, f.grade, randomPsi, bonus + chosen.reduce((s, x) => s + (this.b.tableRow(kind, x.name)?.bonus ?? 0), 0), { limit: f.epic ? Infinity : 10 });
      let got = 0;
      for (const r of rolled) if (!chosen.some((c) => normName(c.name) === normName(r.name))) { chosen.push(r); got++; }
      normal += randomPsi - got;
    }
    if (normal && epicGrade) {
      // SRD epic special ability tables (their "roll on the nonepic table" rows use the major table)
      if (bonus < 1) bonus = 1;
      const epicT = kind === "armor" ? tb.epicArmorAbilities : kind === "shield" ? tb.epicShieldAbilities : facts.ranged ? tb.epicRangedAbilities : tb.epicMeleeAbilities;
      const plainT = kind === "armor" ? tb.armorAbilities : kind === "shield" ? tb.shieldAbilities : facts.ranged ? tb.rangedAbilities : tb.meleeAbilities;
      const rolled = await this.g.rollEpicAbilities(facts, epicT, plainT, normal, bonus + chosen.reduce((s, x) => s + (this.b.tableRow(kind, x.name)?.bonus ?? 0), 0));
      for (const r of rolled) if (!chosen.some((c) => normName(c.name) === normName(r.name))) chosen.push(r);
      normal = 0;
    }
    if (normal) {
      if (bonus < 1) bonus = 1;
      const table = kind === "armor" ? tb.armorAbilities : kind === "shield" ? tb.shieldAbilities : facts.ranged ? tb.rangedAbilities : tb.meleeAbilities;
      const rolled = await this.g.rollAbilities(facts, table, f.grade, normal, bonus + chosen.reduce((s, x) => s + (this.b.tableRow(kind, x.name)?.bonus ?? 0), 0), { limit: f.epic ? Infinity : 10 });
      for (const r of rolled) if (!chosen.some((c) => normName(c.name) === normName(r.name))) chosen.push(r);
    }
    // A double weapon's other end (SRD: enchanted separately). Random (SRD): half the time the same bonus, else one less and no abilities.
    let second = null;
    if (kind === "weapon" && facts.double) {
      const sb = f.sbonus ?? "none";
      const sab = f.sabilities ?? [];
      let b2 = sb === "none" ? 0 : sb === "same" ? bonus : sb === "random" ? null : Number(sb) || 0;
      let randomNoAbilities = false;
      if (b2 === null) { if (d100() <= 50) b2 = bonus; else { b2 = Math.max(0, bonus - 1); randomNoAbilities = true; } }
      const abs2 = [];
      if (!randomNoAbilities || sab.some((a) => !/^random/.test(a))) {
        for (const a of sab) {
          if (a === "random" || a === "randompsi") continue;
          if (a.startsWith("custom:")) { abs2.push({ d35e: a.slice(7), name: a.slice(7) }); continue; }
          const ab = { name: a.slice(4) };
          if (ab.name === "Bane") ab.foe = f.foe === "random" ? pick(tb.baneFoes).foe : f.foe;
          abs2.push(ab);
        }
        const nr = randomNoAbilities ? 0 : sab.filter((a) => a === "random" || a === "randompsi").length;
        if (nr) {
          if (b2 < 1) b2 = 1;
          const table = facts.ranged ? tb.rangedAbilities : tb.meleeAbilities;
          const used = b2 + abs2.reduce((s, x) => s + (this.b.tableRow(kind, x.name)?.bonus ?? 0), 0);
          const grade = epicGrade ? "major" : f.grade;
          for (const r of await this.g.rollAbilities(facts, table, grade, nr, used, { limit: f.epic ? Infinity : 10 })) if (!abs2.some((c) => normName(c.name) === normName(r.name))) abs2.push(r);
        }
      }
      if (abs2.length && b2 < 1) b2 = 1;
      if (b2 > 0 || abs2.length) second = { bonus: b2, abilities: abs2 };
    }
    // Material: Random picks one that fits this base
    let material = f.material === "random" ? null : f.material || null;
    if (f.material === "random") {
      const fits = this.data.materials.filter((m) => !this.b.materialProblem(facts, m));
      material = fits.length ? pick(fits).name : null;
    }
    // Light and inscription
    let light = null;
    const magic = bonus > 0 || chosen.length;
    if (f.light === "settings") light = magic ? this.g.light(facts, chosen, bonus) : null;
    else if (f.light === "on" && kind !== "ammo") {
      const cat = kind === "armor" || kind === "shield" ? "armor" : facts.ranged ? "ranged" : "melee";
      const g = T()?.generation?.().light ?? {}, L = this.data.generation.light;
      const themeKey = f.theme && f.theme !== "custom" ? f.theme : null;
      const th = f.theme === "custom" ? { color: f.color, type: f.anim, speed: f.speed, intensity: f.intensity }
        : themeKey ? L.themes[themeKey]
        : chosen.map((a) => L.themes[Object.keys(L.themes).find((k) => normName(k) === normName(a.name))]).find(Boolean) ?? L.neutral[0];
      const dflt = g[cat] ?? { bright: 20, dim: 40 };
      light = { color: th.color, type: th.type ?? "", speed: th.speed ?? 3, intensity: th.intensity ?? 4, alpha: Math.min(0.9, 0.4 + 0.05 * bonus),
        bright: f.bright !== "" ? Number(f.bright) : Number(dflt.bright) || 20, dim: f.dim !== "" ? Number(f.dim) : Number(dflt.dim) || 40 };
    }
    const hint = f.hint === "yes" ? true : f.hint === "no" ? false : magic ? this.g.hint(facts) : false;
    const size = kind === "ammo" ? undefined : f.size === "random" ? this.g.size() : f.size || "med";
    const spec = { base, bonus, abilities: chosen, second: second ?? undefined, masterwork: f.masterwork, size, epic: f.epic || undefined, material, light, hint, identified: f.identified || undefined,
      quantity: kind === "ammo" ? f.qty : undefined };
    return { spec, facts, rename };
  }

  /** Build one item from the form (Random parts rolled). Returns the hub entry. */
  async makeOne(f) {
    let lastErr = null;
    for (let tries = 0; tries < (this.hasRandom(f) ? 10 : 1); tries++) {
      try {
        const { spec, facts, rename } = await this.resolve(f);
        const built = await this.b.build(spec);
        if (rename) this.g.renameBase(built, rename.to, rename.price, facts);
        await this.applyIntel(built, facts, spec, f);
        return { name: built.quantity > 1 ? `${built.name} (${built.quantity})` : built.name, data: built.data,
          summary: `${t("Forge: {summary}", { summary: built.summary })}; ${gp(built.price)}${built.quantity > 1 ? t(" each") : ""}${spec.light ? t("; sheds light") : ""}${(built.warnings ?? []).length ? ` (${built.warnings.join(" ")})` : ""}` };
      } catch (err) { lastErr = err; }
    }
    throw lastErr ?? new Error(t("Could not make an item with these choices."));
  }

  async preview(section) {
    const box = section.querySelector('[data-forge="preview"]');
    if (!box) return;
    const f = this.read(section);
    if (this.hasRandom(f) && (f.kind === "random" || !f.base || f.bonus === "random" || f.material === "random" || f.abilities.some((a) => a === "random" || a === "randompsi"))) {
      box.innerHTML = `<i class="fas fa-dice"></i> ${H(f.count > 1 ? "Random choices are rolled when you press Generate, separately for each of the {n} items." : "Random choices are rolled when you press Generate.", { n: f.count })}`;
      return;
    }
    try {
      const { spec, facts, rename } = await this.resolve({ ...f, light: f.light === "settings" ? "none" : f.light, hint: f.hint === "settings" ? "no" : f.hint });
      const built = await this.b.build(spec);
      if (rename) this.g.renameBase(built, rename.to, rename.price, facts);
      if (f.intel === "choose") await this.applyIntel(built, facts, spec, f); // a sample roll for anything left Random
      const parts = (built.data.flags?.[MOD]?.price ?? []).map(([l, n]) => `${t(l)} ${gp(n)}`).join(" + ");
      box.innerHTML = `<strong>${esc(built.name)}</strong>${built.quantity > 1 ? ` (${built.quantity})` : ""}: ${esc(gp(built.price))}${built.quantity > 1 ? H(" each") : ""}<br><small>${esc(built.summary)}${parts ? ` — ${esc(parts)}` : ""}${built.data.system?.identified === false ? H("; players see \"{name}\" until identified", { name: built.data.system.unidentified?.name }) : ""}</small>${(built.warnings ?? []).map((w) => `<br><span style="color:var(--color-level-warning,#c80)"><i class="fas fa-triangle-exclamation"></i> ${esc(w)}</span>`).join("")}`;
    } catch (err) {
      box.innerHTML = `<span style="color:var(--color-level-error,#c33)"><i class="fas fa-triangle-exclamation"></i> ${esc(err.message)}</span>`;
    }
  }

  /** The hub calls this once per target actor. */
  async generate(form, ctx = {}) {
    const section = ctx.section ?? form.querySelector?.('section[data-tab="t-axeclefts-armory-forge"]') ?? form;
    const f = this.read(section);
    const entries = [];
    for (let i = 0; i < f.count; i++) entries.push(await this.makeOne(f));
    // Treasure Generator 9.96: an SRD curse when the GM asks for one
    const cursed = section.querySelector?.('[name="forge.cursed"]')?.value ?? "none";
    const made = (await T()?.curseEntries?.(entries, cursed)) ?? entries;
    return { entries: made, note: f.count > 1 ? t("{n} items from the Forge", { n: f.count }) : "" };
  }
}

/** Register the Forge as a Treasure Generator tab. */
export function registerForge(api) {
  const hub = T();
  if (!hub?.registerTab) return;
  const forge = new ArmoryForge(api);
  api.forge = forge;
  hub.registerTab({
    module: MOD, name: "forge", title: /*t*/"Forge", icon: "fas fa-hammer", order: 40,
    prepare: () => forge.prepare(),
    content: () => forge.content(),
    wire: (section) => forge.wire(section),
    generate: (form) => forge.generate(form),
    generateTitle: () => t("Forge"),
  });
  registerForgeTour(hub);
}

/** A tour of the Forge tab (Axecleft's Tools 9.7): Configure Settings → Tour Management, or the window's ⋮ menu. */
function registerForgeTour(hub) {
  const R = globalThis.AxecleftTools?.registerTour;
  if (!R || !hub.tourOpen) return;
  const tab = `t-${MOD}-forge`;
  R({ module: MOD, id: "forge", app: "axecleft-treasure-generator", tab, open: hub.tourOpen(tab), next: [`${MOD}.crystals`],
    title: /*t*/"Treasure Generator: Forge", description: /*t*/"Make weapons, armor, shields and ammunition by hand, part by part.",
    steps: [
      hub.tourTabStep(tab, /*t*/"Forge", /*t*/"The Forge makes weapons, armor, shields and ammunition by hand. Any choice can be Random: random parts are rolled on the SRD tables for the grade you pick. Prices follow the SRD."),
      { id: "kind", field: "forge.kind", title: /*t*/"Kind", content: /*t*/"Weapon, armor, shield or ammunition, or Random. The lists below only offer what fits." },
      { id: "base", field: "forge.base", title: /*t*/"Base item", content: /*t*/"The mundane item it starts from (a longsword, chainmail…), from your item sources, or Random from the SRD tables." },
      { id: "grade", field: "forge.grade", title: /*t*/"Grade", content: /*t*/"Minor, medium or major (and epic while Epic items is on): the SRD table used for a Random bonus and Random abilities." },
      { id: "bonus", field: "forge.bonus", title: /*t*/"Enhancement", content: /*t*/"None (a mundane or masterwork item), +1 to +5, or Random by grade. While Epic items is on, an Epic box allows bonuses past +5 at the SRD's epic prices." },
      { id: "masterwork", field: "forge.masterwork", title: /*t*/"Masterwork", content: /*t*/"Masterwork quality. Always on for an item with a bonus, abilities or a material that is masterwork by nature." },
      { id: "material", field: "forge.material", title: /*t*/"Material", content: /*t*/"A special material (adamantine, cold iron, mithral, darkwood…), Random (one that fits), or none. Only materials that suit the item are offered; prices follow the SRD." },
      { id: "size", field: "forge.size", title: /*t*/"Size", content: /*t*/"Medium, Small (same price, half the weight) or Large (twice the base price and weight)." },
      { id: "abilities", sel: "[data-forge-slots=ab]", title: /*t*/"Special abilities", content: /*t*/"Each row is an ability: a chosen one, Random by grade, or Random psionic. Another row appears whenever every row is filled. Bane asks for its foe.\nEach ability needs at least +1; past +10 in all the item is still made, with a warning. Abilities that don't fit the base item are refused." },
      { id: "second", sel: "[data-forge=second]", title: /*t*/"Other end (double weapons)", content: /*t*/"Shown for a double weapon: the other end's own enhancement and abilities. SRD: each end is enchanted and priced separately." },
      { id: "extras", sel: "[data-sec=forge-extras] > summary", title: /*t*/"Light, inscription and more", content: /*t*/"Click this heading to open the less common choices." },
      { id: "light", field: "forge.light", title: /*t*/"Light", content: /*t*/"Whether it sheds light: by Generation settings (random), never, or always, with its look, color and radius. SRD: the creator decides when it is made." },
      { id: "intel", field: "forge.intel", title: /*t*/"Intelligent", content: /*t*/"Shown when D35E's Intelligent Item Tables compendium is available: make it intelligent, with its mind, alignment, powers and special purpose chosen or rolled. Their SRD prices are added." },
      { id: "purpose", field: "forge.ipurpose", title: /*t*/"Special purpose", content: /*t*/"For an intelligent item: by Generation settings, none, random, one of D35E's purposes, or Your own… with a Your purpose box. What you write becomes the item's purpose, and also replaces \"A purpose of the GM's choice\" when that is rolled." },
      { id: "cursed", field: "forge.cursed", title: /*t*/"Cursed", content: /*t*/"Give it a curse from the SRD tables (or your own), or none." },
      { id: "hint", field: "forge.hint", title: /*t*/"Inscription hint", content: /*t*/"A word or symbol on the item that hints at its power: by Generation settings, yes or no." },
      { id: "identified", field: "forge.identified", title: /*t*/"Identified", content: /*t*/"Magic items start unidentified. Tick to hand it over identified." },
      { id: "count", field: "forge.count", title: /*t*/"Items to make", content: /*t*/"How many items for each target; Random parts are rolled for each. Ammunition also has a box for its number of pieces." },
      { id: "preview", sel: "[data-forge=preview]", title: /*t*/"Preview", content: /*t*/"The item's name, price and what was chosen, with any warning." },
      ...hub.tourFooter(),
    ] });
}
