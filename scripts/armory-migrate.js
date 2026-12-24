/**
 * Axecleft's Armory — one-time repair (1.14.9.41): special abilities' enhancement bonus.
 *
 * Before 1.14.9.41 the Armory put each special ability on an item with D35E's "enh" set to the ability's level
 * (Bane 1, Holy 2, Keen 1…). D35E adds an ability's enh to the item's enhancement bonus unless the ability is a level
 * (enhIsLevel), so a +1 holy longsword attacked as +3 and a +1 bane holy keen one as +5; armor and shields got the same
 * extra AC. The price was always right.
 *
 * When a GM loads the world with the setting on (it starts on), this sets those abilities back to their own enh (0) on
 * every item the Armory made — in the Items directory, on actors (and unlinked tokens on scenes), and in the world's
 * compendiums and the Item compendiums of modules (a locked one is unlocked for the repair and locked again) — puts the
 * item's enhancement bonus back to its +N, and fixes the attacks D35E made from those weapons. Then it whispers the GM
 * a list of what changed and turns the setting off. Turn it on again to run it again (it changes nothing twice).
 * D35E's own compendiums are never touched.
 */
const MOD = "axeclefts-armory";
const SETTING = "repairAbilityBonus";
const t = (s, d) => globalThis.AxecleftTools?.t?.(s, d, import.meta.url) ?? (d ? String(s).replace(/\{(\w+)\}/g, (m, k) => d[k] ?? m) : String(s));
const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** An ability whose enh D35E adds to the item's bonus, but which the Armory set from its level. */
const inflated = (e) => {
  const s = e?.system ?? {};
  if (s.enhancementType !== "weapon" && s.enhancementType !== "armor") return false;
  if (s.enhIsLevel || /@enhancement/.test(String(s.enhIncreaseFormula ?? ""))) return false;
  return Number(s.enh) !== 0 && Number.isFinite(Number(s.enh));
};
const kindOf = (item) => (item.type === "weapon" ? "weapon" : item.type === "equipment" ? "armor" : null);
/** What D35E counts as the item's enhancement bonus from these abilities. */
const bonusOf = (items, kind) => items.reduce((n, e) => n + (!e.system?.enhIsLevel && e.system?.enhancementType === kind ? Number(e.system?.enh) || 0 : 0), 0);

/**
 * The repair for one item (plain data or document): null if nothing to do, else { update, before, after }.
 * Only items the Armory made (its flags) are changed.
 */
export function repairFor(item) {
  const src = typeof item.toObject === "function" ? item.toObject() : item;
  if (!src?.flags?.[MOD]) return null;
  const kind = kindOf(src);
  const list = src.system?.enhancements?.items;
  if (!kind || !Array.isArray(list) || !list.some(inflated)) return null;
  const fixed = foundry.utils.deepClone(list);
  for (const e of fixed) if (inflated(e)) e.system.enh = 0;
  const before = bonusOf(list, kind), after = bonusOf(fixed, kind);
  const update = { _id: src._id, "system.enhancements.items": fixed };
  if (kind === "weapon") update["system.enh"] = after;
  else update["system.armor.enh"] = after;
  return { update, before, after };
}

/** Repair the Armory items in one collection of items (an actor's, or the Items directory). */
async function repairItems(items, { parent = null, where, report, pack = null }) {
  const updates = [], attacks = [];
  for (const it of items) {
    const r = repairFor(it);
    if (!r) continue;
    updates.push(r.update);
    report.push({ name: it.name, where, before: r.before, after: r.after });
    // D35E's attack made from this weapon keeps its own copy of the bonus
    if (parent && it.type === "weapon") {
      for (const a of parent.items.filter((x) => x.type === "attack" && x.system?.originalWeaponId === it.id && Number(x.system?.enh) === r.before)) {
        attacks.push({ _id: a.id, "system.enh": r.after });
      }
    }
  }
  if (!updates.length) return 0;
  const opts = pack ? { pack } : {};
  if (parent) await parent.updateEmbeddedDocuments("Item", [...updates, ...attacks]);
  else await Item.implementation.updateDocuments(updates, opts);
  return updates.length;
}

export async function runRepair({ quiet = false } = {}) {
  const report = [], skipped = [];
  // The Items directory and the world's actors
  await repairItems(game.items, { where: t("Items directory"), report });
  for (const a of game.actors) await repairItems(a.items, { parent: a, where: a.name, report });
  // Unlinked tokens (their own copies of the actor's items)
  for (const sc of game.scenes) for (const tok of sc.tokens) {
    if (tok.actorLink || !tok.actor) continue;
    if (!(tok.delta?.items?.size ?? tok.actorData?.items?.length)) continue; // no item changes of its own: it uses the actor's, repaired above
    await repairItems(tok.actor.items, { parent: tok.actor, where: `${tok.name} (${sc.name})`, report });
  }
  // Compendiums: the world's (Items and Actors) and modules' Item compendiums; never D35E's
  for (const pack of game.packs) {
    const type = pack.documentName, pkg = pack.metadata.packageType, owner = pack.metadata.packageName;
    if (owner === "D35E" || pkg === "system") continue;
    if (type !== "Item" && !(type === "Actor" && pkg === "world")) continue;
    let docs;
    if (type === "Item") {
      const idx = await pack.getIndex({ fields: [`flags.${MOD}`, "system.enhancements.items"] });
      const ids = idx.filter((e) => e.flags?.[MOD] && (e.system?.enhancements?.items ?? []).some(inflated)).map((e) => e._id);
      if (!ids.length) continue;
      docs = (await Promise.all(ids.map((id) => pack.getDocument(id)))).filter(Boolean); // one at a time: works on Foundry 11 too
    } else {
      docs = (await pack.getDocuments()).filter((a) => a.items.some((i) => repairFor(i)));
      if (!docs.length) continue;
    }
    const wasLocked = pack.locked;
    try {
      if (wasLocked) await pack.configure({ locked: false });
      if (type === "Item") await repairItems(docs, { where: pack.title, report, pack: pack.collection });
      else for (const a of docs) await repairItems(a.items, { parent: a, where: `${a.name} (${pack.title})`, report });
    } catch (err) {
      console.error(`${MOD} | repair: ${pack.collection}`, err);
      skipped.push(pack.title);
    } finally {
      if (wasLocked) await pack.configure({ locked: true });
    }
  }
  console.log(`${MOD} | ability bonus repair: ${report.length} item(s) changed`, report);
  if (!quiet) {
    const rows = report.map((r) => `<li>${esc(r.name)} <em>(${esc(r.where)})</em>: +${r.before} → +${r.after}</li>`).join("");
    const content = `<h3>${esc(t("Axecleft's Armory: special ability repair"))}</h3>`
      + (report.length
        ? `<p>${esc(t("Special abilities were adding to the enhancement bonus of {n} Armory item(s). Fixed (prices unchanged):", { n: report.length }))}</p><ul>${rows}</ul>`
        : `<p>${esc(t("No Armory items needed it."))}</p>`)
      + (skipped.length ? `<p>${esc(t("Couldn't repair these compendiums (see the console): {list}", { list: skipped.join(", ") }))}</p>` : "")
      + `<p><em>${esc(t("This ran once and turned itself off (Configure Settings → Axecleft's Armory → Repair special ability bonuses)."))}</em></p>`;
    await ChatMessage.create({ content, whisper: ChatMessage.getWhisperRecipients("GM").map((u) => u.id), speaker: { alias: "Axecleft's Armory" } });
  }
  return { changed: report, skipped };
}

export function registerRepair(api) {
  Hooks.once("init", () => {
    game.settings.register(MOD, SETTING, {
      name: /*t*/"Repair special ability bonuses",
      hint: /*t*/"Armory items made before 1.14.9.41 had special abilities (Keen, Holy, the Banes, energy resistance…) adding to their enhancement bonus. When on, the next time a GM loads the world this fixes every Armory item (Items directory, actors, tokens, the world's and modules' compendiums), whispers the GM what changed, and turns itself off. Turn it on to run it again.",
      scope: "world", config: true, type: Boolean, default: true,
    });
  });
  api.repairAbilityBonus = runRepair;
  Hooks.once("ready", async () => {
    // One GM only: the first active one
    const firstGM = game.users.activeGM ?? game.users.find((u) => u.isGM && u.active); // Foundry 11 may have no activeGM
    if (!game.user.isGM || (firstGM && firstGM.id !== game.user.id)) return;
    let on = false;
    try { on = game.settings.get(MOD, SETTING); } catch (e) { return; }
    if (!on) return;
    try {
      await runRepair();
      await game.settings.set(MOD, SETTING, false);
    } catch (err) {
      console.error(`${MOD} | the special ability repair failed (it stays on and runs again next time)`, err);
      ui.notifications.error(t("Axecleft's Armory: the special ability repair failed; see the console. It will try again the next time the world loads."));
    }
  });
}
