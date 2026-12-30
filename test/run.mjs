/**
 * ecoflow-powerstream-flow-card — behaviour tests.  Run with:  node test/run.mjs
 *
 * Two families of failure this card has actually shipped, or could:
 *
 *   1. A dead editor. From v0.1.0 to v0.2.1 config-changed was built with
 *      new CustomEvent(...) and had its detail assigned afterwards. detail is a
 *      readonly accessor, so the assignment was dropped, Home Assistant received
 *      null and discarded every edit. No console error, nothing to see. A test
 *      that only checks the DOM survives passes right through it, which is
 *      exactly what happened, so the assertion here is on detail.config.
 *
 *   2. A sign convention read the wrong way round. The battery link runs off one
 *      signed sensor; flip it and the card renders perfectly while saying the
 *      opposite of the truth. Direction is asserted on the path geometry, not
 *      just on the label.
 */
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { loadCard, check, contains, report } from './harness.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
// CARD_FILE lets the same suite run against an older build, which is how the
// v0.2.1 editor regression is demonstrated rather than described.
const SRC  = process.env.CARD_FILE
  ? resolve(process.env.CARD_FILE)
  : join(HERE, '..', 'dist', 'ecoflow-powerstream-flow-card.js');

const registry = await loadCard(SRC);
const Card   = registry.get('ecoflow-powerstream-flow-card');
const Editor = registry.get('ecoflow-powerstream-flow-card-editor');

// ── Fixtures ─────────────────────────────────────────────────────────────────

const W   = v => ({ state: String(v), attributes: { unit_of_measurement: 'W' } });
const KW  = v => ({ state: String(v), attributes: { unit_of_measurement: 'kW' } });
const PCT = v => ({ state: String(v), attributes: { unit_of_measurement: '%' } });
const DEAD = { state: 'unavailable', attributes: {} };

const BASE = {
  solar_entity        : 'sensor.solar_total',
  solar_1_entity      : 'sensor.solar_1',
  solar_2_entity      : 'sensor.solar_2',
  inverter_entity     : 'sensor.inverter_out',
  battery_power_entity: 'sensor.battery_in',
  soc_entity          : 'sensor.soc',
  grid_entity         : 'sensor.grid_in',
  smart_plug_entity   : 'sensor.plugs',
  output_entities     : ['sensor.ac_out', 'sensor.dc_out'],
  rated_power         : 800,
  title               : 'Test',
};

/** hass.states for one moment of the chain. Overrides replace whole entities. */
function scene({ solar = 0, s1 = 0, s2 = 0, inv = 0, bat = 0, soc = 50,
                 grid = 0, plugs = 0, ac = 0, dc = 0, ...over } = {}) {
  return {
    'sensor.solar_total' : W(solar),
    'sensor.solar_1'     : W(s1),
    'sensor.solar_2'     : W(s2),
    'sensor.inverter_out': W(inv),
    'sensor.battery_in'  : W(bat),
    'sensor.soc'         : PCT(soc),
    'sensor.grid_in'     : W(grid),
    'sensor.plugs'       : W(plugs),
    'sensor.ac_out'      : W(ac),
    'sensor.dc_out'      : W(dc),
    ...over,
  };
}

/**
 * Renders the card and hands back its SVG.
 *
 * The card draws into a node it found with querySelector, which the harness
 * returns as an inert stub, so the markup never reaches shadowRoot.markup and
 * has to be read off _wrap directly. Two stub methods the harness has no reason
 * to provide are filled in so _update() can run to the end.
 */
function render(states, cfg = {}, lang = 'en') {
  try {
    const c = new Card();
    c.setConfig({ ...BASE, ...cfg });
    c._build();
    c._wrap.style.setProperty = () => {};
    c._card.removeAttribute   = () => {};
    c.hass = { states, locale: { language: lang } };
    return c._wrap.innerHTML;
  } catch (e) {
    // A broken build must show up as red assertions, not abort the run: the
    // point of the suite is to list everything that regressed at once.
    return `(exception) ${e.message}`;
  }
}

/** Last event dispatched by `el` after calling `fn`, or the throw it produced. */
function fired(el, fn) {
  try { fn(); return el.events.at(-1); }
  catch (e) { return { type: `(exception) ${e.message}` }; }
}

const led      = svg => (svg.match(/class="ef-led[^"]*"[\s\S]*?fill="([^"]+)"/) || [])[1];
/** Every <text class="sub"> in document order. */
const subs     = svg => [...svg.matchAll(/<text class="sub"[^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
const walk     = (n, out = []) => { for (const c of n.children ?? []) { out.push(c); walk(c, out); } return out; };

/** Fill of the arrowhead travelling along path `d`, or undefined if none does. */
function chevronFill(svg, d) {
  const esc = d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return (svg.match(new RegExp(`fill="(#[0-9a-f]{6})"><animateMotion[^>]*path="${esc}"`)) || [])[1];
}

// Geometry of the inverter → battery link, from EF_ROWS/EF_BOX/EF_GAP.
const DOWN = 'M 280 119 L 280 196';   // inverter charging the battery
const UP   = 'M 280 196 L 280 119';   // battery feeding the inverter

// ── 1. The editor contract ───────────────────────────────────────────────────
// The regression that shipped. detail must survive, or every edit is discarded.

const ed = new Editor();
try {
  ed.setConfig({ ...BASE });
  ed.hass = { states: scene(), locale: { language: 'fr' } };
} catch (e) {
  console.log(`⚠️  le rendu de l'éditeur a levé : ${e.message}`);
}

// In a browser the card is a classic script, so assigning a readonly accessor is
// a silent no-op. Under Node it is strict mode and throws. Both are the bug.
const ev = fired(ed, () => ed._emit({ flow_style: 'dashes' }));

check("l'éditeur émet config-changed", ev?.type, 'config-changed');
check('config-changed porte bien detail.config',
  ev?.detail?.config?.flow_style, 'dashes');
check('config-changed ne perd pas le reste de la config',
  ev?.detail?.config?.solar_entity, 'sensor.solar_total');
check('config-changed remonte (bubbles) et traverse le shadow DOM (composed)',
  `${ev?.bubbles}/${ev?.composed}`, 'true/true');

const listEv = fired(ed, () => ed._emit({ home_consumers: ['sensor.fridge'] }, true));
check('un changement de liste porte aussi son detail',
  listEv?.detail?.config?.home_consumers?.[0], 'sensor.fridge');

const cardForMoreInfo = new Card();
cardForMoreInfo.setConfig({ ...BASE });
const infoEv = fired(cardForMoreInfo, () => cardForMoreInfo._more('sensor.solar_total'));
check('hass-more-info porte son detail.entityId',
  infoEv?.detail?.entityId, 'sensor.solar_total');

// ── 2. The editor's controls ─────────────────────────────────────────────────
// mwc-list-item is not registered in recent frontends: items built from it are
// inert and the control falls back to showing the raw config value.

const built = walk(ed);
const tag = t => built.filter(n => n.tagName === t).length;

check('aucun mwc-list-item construit', tag('MWC-LIST-ITEM'), 0);
check('aucun ha-select construit', tag('HA-SELECT'), 0);
check('4 ha-selector construits (langue, onduleur, style de nœuds, style de flux)',
  tag('HA-SELECTOR'), 4);

const selectors = built.filter(n => n.tagName === 'HA-SELECTOR');
// Addressed from the end: a new dropdown added above must not silently move
// the assertion onto another control.
const flowSel = selectors[selectors.length - 1];
check('les options arrivent comme données, pas comme enfants inertes',
  flowSel?.selector?.select?.options?.length, 2);
check('les libellés des options sont traduits',
  flowSel?.selector?.select?.options?.map(o => o.label).join(' / '),
  'Pointes de flèche / Tirets');
check('le choix du modèle d\'onduleur est traduit lui aussi',
  selectors[1]?.selector?.select?.options?.map(o => o.label).join(' / '),
  'PowerStream / STREAM Ultra / Icône');
check('chaque ha-selector reçoit hass', selectors.every(s => !!s.hass), true);

// The only textual occurrence left in the source must be prose, not a control.
const src = readFileSync(SRC, 'utf8');
const liveListItem = src
  .split('\n')
  .some(l => l.includes('mwc-list-item') && /createElement|appendChild/.test(l));
check('mwc-list-item résiduel : commentaire, pas un dropdown actif', liveListItem, false);

// ── 3. Battery sign convention ───────────────────────────────────────────────
// Negative charges the battery, positive feeds the inverter. A flipped sign
// renders perfectly, so the arrow geometry is asserted, not only the wording.

const charging = render(scene({ solar: 685, s1: 342, s2: 343, inv: 96, bat: -568, soc: 72 }));
contains('batterie négative → état "Charging"', subs(charging).join('|'), 'Charging');
contains('batterie négative → flux dessiné du haut vers le bas', charging, DOWN);
check('batterie négative → chevrons en couleur de charge', chevronFill(charging, DOWN), '#3ddc84');

const discharging = render(scene({ inv: 196, bat: 217, soc: 34 }));
contains('batterie positive → état "Discharging"', subs(discharging).join('|'), 'Discharging');
contains('batterie positive → flux dessiné du bas vers le haut', discharging, UP);
check('batterie positive → chevrons en couleur de décharge', chevronFill(discharging, UP), '#ffb020');

const inverted = render(scene({ inv: 196, bat: 217, soc: 34 }), { battery_invert: true });
contains('battery_invert → le même capteur devient une charge', subs(inverted).join('|'), 'Charging');
contains('battery_invert → et le sens du flux s\'inverse', inverted, DOWN);

const idle = render(scene({ inv: 0, bat: 0, soc: 95 }));
contains('batterie à zéro → état "Idle"', subs(idle).join('|'), 'Idle');
// At 0 W the link is still drawn, but nothing may travel along it. Which of the
// two directions the inert track carries is meaningless, so it is not asserted.
check('batterie à zéro → liaison tracée mais sans flux',
  /class="track" d="M 280 \d+ L 280 \d+"/.test(idle) && !/path="M 280 \d+ L 280 \d+"/.test(idle), true);

// ── 4. Sums and units ────────────────────────────────────────────────────────

contains('les deux strings sont affichées séparément',
  render(scene({ solar: 685, s1: 342, s2: 343 })), '342 W · 343 W');

contains('les sorties sont additionnées (15 + 2.3 → 17 W)',
  render(scene({ ac: 15, dc: 2.3 })), '17 W');

contains('une sortie indisponible n\'annule pas la somme des autres',
  render(scene({ ac: 15, 'sensor.dc_out': DEAD })), '15 W');

contains('les kW sont normalisés en W puis reformatés',
  render(scene({ 'sensor.solar_total': KW(1.5) })), '1.5 kW');

check('la puissance nominale cadre le pourcentage de l\'onduleur',
  /400 W \/ 800 W/.test(render(scene({ inv: 400 }))), true);

// ── 5. Unavailable and missing entities ──────────────────────────────────────
// null must reach the display as an em dash, never as a silent zero.

const deadSolar = render(scene({ 'sensor.solar_total': DEAD }));
contains('capteur solaire unavailable → tiret, pas 0 W', deadSolar, '—');

const missing = render(scene({}), { soc_entity: 'sensor.nope' });
contains('entité absente de hass → tiret', missing, '—');
check('entité absente → pas de 0 % inventé', /<text class="val"[^>]*>0 %<\/text>/.test(missing), false);

const socDead = render(scene({ 'sensor.soc': DEAD }));
contains('SoC unavailable → tiret sur l\'écran de la station', socDead, '—');

check('tout indisponible → rendu sans exception',
  typeof render({ }) === 'string', true);

// ── 6. Status LED ────────────────────────────────────────────────────────────
// Reproduces the manual's colour code, and only the states a sensor can prove.

check('injection en cours → LED verte', led(render(scene({ inv: 410, bat: -260 }))), '#35d07f');
check('charge sans sortie CA → LED violette', led(render(scene({ solar: 312, inv: 0, bat: -305 }))), '#a259ff');
check('tout au repos → LED blanche', led(render(scene({}))), '#ffffff');
check('injection vers des Smart Plug → LED en respiration',
  /class="ef-led breathe"/.test(render(scene({ inv: 410, plugs: 180 }))), true);
check('injection sans Smart Plug → LED fixe',
  /class="ef-led breathe"/.test(render(scene({ inv: 410, plugs: 0 }))), false);

// ── 7. Household consumers ───────────────────────────────────────────────────
// The branch may only animate while the inverter actually injects: a load on
// grid power is not being fed by the panels.

const CONSUMER = { home_consumers: ['sensor.fridge'] };
const fridge = { 'sensor.fridge': W(140) };

const fed = render(scene({ inv: 410, ...fridge }), CONSUMER);
contains('la branche du consommateur est tracée', fed, 'M 532 88 C');
check('injection en cours → la branche est animée', fed.includes('path="M 532 88 C'), true);

const notFed = render(scene({ inv: 0, ...fridge }), CONSUMER);
contains('sans injection, la charge affiche quand même sa puissance', notFed, '140 W');
check('sans injection → branche non animée', notFed.includes('path="M 532 88 C'), false);

// ── 8. Escaping ──────────────────────────────────────────────────────────────

const named = render(
  { ...scene({ inv: 410 }), 'sensor.fridge': { state: '140', attributes: { unit_of_measurement: 'W', friendly_name: 'Frigo "atelier" <b>' } } },
  CONSUMER);
contains('nom de consommateur échappé', named, 'Frigo &quot;atelier&quot; &lt;b&gt;');
check('nom de consommateur : rien d\'injecté', /Frigo "atelier" <b>/.test(named), false);

// ── 9. Silent entity loss ────────────────────────────────────────────────────
// Home Assistant calls setConfig again after every config-changed the editor
// emits. If that rebuilds the form, the ha-entity-picker are recreated, and a
// fresh picker can announce an empty value before it knows its own. That empty
// value is then written over the configured entity and the card comes back with
// "entity not found" without anyone having touched the config.

/** An editor whose created nodes actually keep their listeners. */
function liveEditor(cfg) {
  const nodes = [];
  const real = document.createElement;
  document.createElement = (t) => {
    const n = real(t);
    n.listeners = {};
    n.addEventListener = (type, fn) => { (n.listeners[type] ||= []).push(fn); };
    nodes.push(n);
    return n;
  };
  const e = new Editor();
  // The harness swallows addEventListener, so the editor's own touch listeners
  // have to be captured before the first render wires them.
  e.listeners = {};
  e.addEventListener = (t, fn) => { (e.listeners[t] ||= []).push(fn); };
  e.setConfig({ ...cfg });
  e.hass = { states: scene(), locale: { language: 'en' } };
  document.createElement = real;
  return { e, nodes };
}
const pickers = ns => ns.filter(n => n.tagName === 'HA-ENTITY-PICKER');
/** Interacts with the form the way a user would, through the real listeners. */
const touch = e => (e.listeners?.focusin || []).forEach(fn => fn({}));
const pick = (n, value) =>
  (n?.listeners?.['value-changed'] || []).forEach(fn => fn({ detail: { value }, stopPropagation() {} }));
/** Nodes created while running `fn` (a rebuild). */
function created(fn) {
  const out = []; const real = document.createElement;
  document.createElement = (t) => {
    const n = real(t);
    n.listeners = {};
    n.addEventListener = (type, f) => { (n.listeners[type] ||= []).push(f); };
    out.push(n); return n;
  };
  fn(); document.createElement = real; return out;
}

{
  const { e } = liveEditor(BASE);
  e.innerHTML = 'SENTINELLE';
  e.setConfig({ ...e._config });
  check('écho identique de HA → le formulaire n\'est pas reconstruit',
    e.innerHTML, 'SENTINELLE');
}

{
  // HA does not promise to hand the config back with the keys in the same order.
  const { e } = liveEditor(BASE);
  e.innerHTML = 'SENTINELLE';
  e.setConfig(Object.fromEntries(Object.entries(e._config).reverse()));
  check('écho aux clés réordonnées → toujours pas de reconstruction',
    e.innerHTML, 'SENTINELLE');
}

{
  const { e, nodes } = liveEditor(BASE);
  pick(pickers(nodes).find(n => n.value === 'sensor.solar_total'), '');
  check('un picker annonçant du vide n\'efface pas l\'entité configurée',
    e._config.solar_entity, 'sensor.solar_total');
}

{
  const { e, nodes } = liveEditor(BASE);
  const fresh = created(() => e._emit({ home_consumers: ['sensor.a', 'sensor.b'] }, true));
  check('un changement de liste reconstruit bien les pickers',
    pickers(fresh).length > 0, true);
  pick(pickers(fresh).find(n => n.value === 'sensor.solar_total'), '');
  check('après reconstruction, un pick vide n\'efface toujours rien',
    e._config.solar_entity, 'sensor.solar_total');
}

{
  // Without this wiring the guard would never lift and no entity could ever be
  // cleared on purpose. Asserted through the listeners, not by setting the flag.
  const { e } = liveEditor(BASE);
  check('le formulaire écoute bien focusin / pointerdown / keydown',
    ['focusin', 'pointerdown', 'keydown'].every(t => (e.listeners[t] || []).length > 0), true);
  check('aucune interaction → non marqué comme touché', !!e._touched, false);
  touch(e);
  check('un focus dans le formulaire le marque comme touché', e._touched, true);
}

{
  // The same risk inside the entity lists: an empty announcement would splice
  // the row out instead of overwriting a scalar.
  const { e, nodes } = liveEditor(BASE);
  pick(pickers(nodes).find(n => n.value === 'sensor.ac_out'), '');
  check('un pick vide dans une liste ne supprime pas la ligne',
    e._config.output_entities?.join(','), 'sensor.ac_out,sensor.dc_out');

  touch(e);
  pick(pickers(nodes).find(n => n.value === 'sensor.ac_out'), '');
  check('après interaction, la ligne peut être retirée',
    e._config.output_entities?.join(','), 'sensor.dc_out');
}

{
  // home_consumers carries its own copy of the guard, so it needs its own case:
  // one list being protected says nothing about the other.
  const CFG = { ...BASE, home_consumers: ['sensor.fridge', 'sensor.cellar'] };
  const { e, nodes } = liveEditor(CFG);
  pick(pickers(nodes).find(n => n.value === 'sensor.fridge'), '');
  check('un pick vide dans les consommateurs ne supprime pas la ligne',
    e._config.home_consumers?.join(','), 'sensor.fridge,sensor.cellar');

  touch(e);
  pick(pickers(nodes).find(n => n.value === 'sensor.fridge'), '');
  check('après interaction, le consommateur peut être retiré',
    e._config.home_consumers?.join(','), 'sensor.cellar');
}

{
  // The guard must not make a deliberate clear impossible.
  const { e, nodes } = liveEditor(BASE);
  touch(e);
  pick(pickers(nodes).find(n => n.value === 'sensor.grid_in'), '');
  check('effacement volontaire après interaction → honoré',
    e._config.grid_in ?? e._config.grid_entity, undefined);
}

{
  // Choosing another entity must always work, touched or not.
  const { e, nodes } = liveEditor(BASE);
  pick(pickers(nodes).find(n => n.value === 'sensor.solar_total'), 'sensor.autre');
  check('choisir une autre entité passe toujours', e._config.solar_entity, 'sensor.autre');
}

// ── 9. A STREAM Ultra: an inverter that carries its own battery ─────────────
// The PowerStream has no battery of its own, so the battery node was always
// the station below it. A STREAM is a different animal: inverter and battery in
// one box, charging from the mains, with a second station AC-coupled to it. The
// assertions are on geometry and on the drawing picked, because both failures
// render perfectly while saying the wrong thing.

const ULTRA = {
  inverter_device              : 'stream_ultra',
  inverter_soc_entity          : 'sensor.ultra_soc',
  inverter_battery_power_entity: 'sensor.ultra_bat',
  inverter_energy_entity       : 'sensor.ultra_wh',
};
const WH = v => ({ state: String(v), attributes: { unit_of_measurement: 'Wh' } });
const ultraScene = (o = {}) => scene({
  'sensor.ultra_soc': PCT(o.soc ?? 23),
  'sensor.ultra_bat': W(o.bat ?? 0),
  'sensor.ultra_wh' : WH(o.wh ?? 442),
  ...o.rest,
  ...o,
});

// Geometry of the row-1 right link, which moves with the inverter box width.
const PS_OUT    = 'M 336 88 L 432 88';   // PowerStream box, inverter -> home
const ULTRA_OUT = 'M 319 88 L 432 88';   // STREAM box, inverter -> home
const ULTRA_IN  = 'M 432 88 L 319 88';   // STREAM box, mains -> inverter

check('par défaut, le nœud onduleur reste une PowerStream',
  /class="ef-led/.test(render(scene({ inv: 400 }))), true);
check('par défaut, le dessin STREAM n\'apparaît pas',
  /#c9a227/.test(render(scene({ inv: 400 }))), false);

const ultra = render(ultraScene({ inv: 310, soc: 23, bat: 55 }), ULTRA);
check('inverter_device: stream_ultra → le STREAM est dessiné', /#c9a227/.test(ultra), true);
check('inverter_device: stream_ultra → plus de LED PowerStream',
  /class="ef-led/.test(ultra), false);
contains('le STREAM étant plus étroit, la liaison vers la maison part de plus à gauche',
  ultra, ULTRA_OUT);

// The level is the panel filling up, not a label: a wrong reading draws a
// convincing box at the wrong height, so the height itself is asserted.
// Matched on the translucent level rect, not on the panel behind it: both sit
// at the same x and width, so a looser pattern silently measures the panel.
const levelH = svg => Number((svg.match(
  /x="256" y="[\d.]+" width="42" height="([\d.]+)"\s+rx="[\d.]+" fill="#[0-9a-f]{6}" opacity="\.32"/
) || [])[1]);
check('23 % → le panneau se remplit au quart (68 px de haut)', levelH(ultra), 15.6);
check('80 % → le panneau se remplit aux quatre cinquièmes',
  levelH(render(ultraScene({ soc: 80 }), ULTRA)), 54.4);
check('0 % → aucun niveau dessiné',
  Number.isNaN(levelH(render(ultraScene({ soc: 0 }), ULTRA))), true);
contains('la charge de la batterie intégrée s\'affiche sur le panneau',
  ultra, '23 %');
contains('la puissance de la batterie intégrée est signée sur le panneau', ultra, '+55 W');
contains('l\'énergie stockée complète le sous-titre de l\'onduleur', ultra, '442 Wh stored');

// Sign convention of the built-in battery: positive charges it, the opposite of
// the PowerStream's DC input. Only the wording can tell them apart here.
contains('batterie intégrée négative → la puissance est affichée en décharge',
  render(ultraScene({ bat: -120 }), ULTRA), '−120 W');
contains('inverter_battery_invert → le même capteur change de sens',
  render(ultraScene({ bat: -120 }), { ...ULTRA, inverter_battery_invert: true }), '+120 W');

// A signed output sensor: the STREAM charging from the socket must draw the
// link the other way, or the card claims it is exporting while it imports.
contains('sortie onduleur positive → flux vers la maison',
  render(ultraScene({ inv: 310 }), ULTRA), ULTRA_OUT);
contains('sortie onduleur négative → flux inversé, le secteur alimente l\'onduleur',
  render(ultraScene({ inv: -950 }), ULTRA), ULTRA_IN);
// efFormat had two branches that disagreed on the sign, so both scales are
// pinned here: under 1000 W it always absolutised, at or above it did not.
check('sortie négative → étiquette en valeur absolue sous 1 kW',
  /<text class="flabel" x="381"[^>]*>950 W<\/text>/.test(render(ultraScene({ inv: -950 }), ULTRA)), true);
check('sortie négative → étiquette en valeur absolue au-dessus de 1 kW',
  /<text class="flabel" x="381"[^>]*>1\.1 kW<\/text>/.test(render(ultraScene({ inv: -1050 }), ULTRA)), true);
contains('compteur maison négatif en kW → pas de signe sur le nœud Maison',
  render(scene({ inv: 400, 'sensor.meter': W(-1340) }), { house_grid_entity: 'sensor.meter' }),
  '>1.3 kW<');

contains('inverter_invert → le même capteur de sortie change de sens',
  render(ultraScene({ inv: 310 }), { ...ULTRA, inverter_invert: true }), ULTRA_IN);

check('sortie négative → le flux prend la couleur réseau',
  chevronFill(render(ultraScene({ inv: -950 }), ULTRA), ULTRA_IN), '#8e9aaf');
check('sortie négative → les pastilles ne sont plus alimentées',
  /fill="#4a9eff"><animateMotion/.test(
    render(ultraScene({ inv: -950, 'sensor.plug': W(60) }),
      { ...ULTRA, home_consumers: ['sensor.plug'] })), false);

// A PowerStream keeps its unsigned behaviour untouched.
contains('une PowerStream sans batterie intégrée garde son tracé d\'origine',
  render(scene({ inv: 400 })), PS_OUT);

// ── 10. The whole-house meter ───────────────────────────────────────────────
// Nothing measures the house until a meter is clamped at the panel. When one
// is, the home node must stop repeating the injection and report the exchange.

check('sans compteur maison, le nœud Maison répète l\'injection',
  subs(render(scene({ inv: 400 }))).includes('injected'), true);

const imp = render(scene({ inv: 400, 'sensor.meter': W(820) }),
  { house_grid_entity: 'sensor.meter' });
contains('compteur positif → soutirage affiché sur le nœud Maison', subs(imp).join('|'), 'imported 820 W');
const exp = render(scene({ inv: 400, 'sensor.meter': W(-310) }),
  { house_grid_entity: 'sensor.meter' });
contains('compteur négatif → injection affichée sur le nœud Maison', subs(exp).join('|'), 'exported 310 W');
contains('house_grid_invert → le même capteur change de sens',
  subs(render(scene({ inv: 400, 'sensor.meter': W(-310) }),
    { house_grid_entity: 'sensor.meter', house_grid_invert: true })).join('|'), 'imported 310 W');

// ── 11. The microinverter the second station passes through ────────────────
// The second station does not feed the inverter: it feeds a microinverter that
// does. Drawn as one straight line, the card claims a connection that does not
// exist, so the assertion is that the link really is cut in two.

const VIA = { ...ULTRA, battery_through_entity: 'sensor.via' };
const viaScene = (bat, via) => ultraScene({ bat: 0, 'sensor.via': W(via), 'sensor.battery_in': W(bat) });

const UP_DC   = 'M 280 196 L 280 182.5';   // station -> microinverter
const UP_AC   = 'M 280 155.5 L 280 142';   // microinverter -> inverter
const DOWN_DC = 'M 280 182.5 L 280 196';
const DOWN_AC = 'M 280 142 L 280 155.5';
const WHOLE_UP = 'M 280 196 L 280 142';    // the undivided link

const noVia = render(ultraScene({ bat: 0, 'sensor.battery_in': W(217) }), ULTRA);
contains('sans micro-onduleur, la liaison reste d\'un seul tenant', noVia, WHOLE_UP);
check('sans micro-onduleur, aucun boîtier intermédiaire', /PowerStream/.test(noVia), false);

const via = render(viaScene(217, 196), VIA);
contains('avec micro-onduleur, segment côté continu', via, UP_DC);
contains('avec micro-onduleur, segment côté alternatif', via, UP_AC);
check('avec micro-onduleur, plus de liaison d\'un seul tenant', via.includes(WHOLE_UP), false);
contains('le boîtier est dessiné, nommé PowerStream par défaut', via, 'PowerStream');
contains('son nom peut être changé',
  render(viaScene(217, 196), { ...VIA, battery_through_name: 'Hoymiles' }), 'Hoymiles');

const viaCharge = render(viaScene(-217, 196), VIA);
contains('en charge, le segment continu descend', viaCharge, DOWN_DC);
contains('en charge, le segment alternatif descend aussi', viaCharge, DOWN_AC);

// Two sensors, two sides: the DC one belongs to the station, the AC one to the
// microinverter. Reusing one for both hides the conversion loss.
const labels = via.match(/<text class="flabel"[^>]*>([^<]*)<\/text>/g).join('|');
contains('le côté continu porte la puissance de la station', labels, '217 W');
contains('le côté alternatif porte celle du micro-onduleur', labels, '196 W');

// A microinverter sitting at 0 W must show nothing travelling on its AC side,
// even while the station below it is discharging. Asserting only the label
// would miss it: both segments carry the same path either way.
const viaIdle = render(viaScene(217, 0), VIA);
check('micro-onduleur à 0 W → rien ne circule côté alternatif',
  chevronFill(viaIdle, UP_AC), undefined);
check('micro-onduleur à 0 W → le côté continu circule toujours',
  chevronFill(viaIdle, UP_DC), '#ffb020');

// Named but unmetered: still two segments, both carrying what the station gives.
const viaNoSensor = render(ultraScene({ bat: 0, 'sensor.battery_in': W(217) }),
  { ...ULTRA, battery_through_name: 'PowerStream' });
contains('un boîtier nommé sans capteur coupe quand même la liaison', viaNoSensor, UP_DC);
contains('et son segment alternatif reprend la puissance de la station', viaNoSensor, UP_AC);

// --- 12. Quatre chaînes PV -------------------------------------------------
// Un PowerStream en a deux, un STREAM Ultra quatre. Le sous-titre du nœud
// solaire les liste, et seulement celles qui remontent vraiment une valeur.
const strSub = cfg => subs(render(
  scene({ solar: 138, s1: 52, s2: 52,
          'sensor.solar_3': W(33), 'sensor.solar_4': W(1) }), cfg)
)[0];

check('deux chaînes → deux valeurs',
  strSub({}), '52 W · 52 W');
check('quatre chaînes → quatre valeurs',
  strSub({ solar_3_entity: 'sensor.solar_3', solar_4_entity: 'sensor.solar_4' }),
  '52 W · 52 W · 33 W · 1 W');
check('trois chaînes → trois valeurs, pas de quatrième vide',
  strSub({ solar_3_entity: 'sensor.solar_3' }), '52 W · 52 W · 33 W');

// Le cas réel d'une entrée MPPT libre : Home Assistant la publie en `unknown`
// tant que rien n'y est branché. Elle doit disparaître du sous-titre au lieu
// d'y écrire un tiret, pour qu'on puisse déclarer les quatre dès maintenant.
check('une entrée libre (unknown) est laissée de côté',
  subs(render(
    scene({ solar: 137, s1: 52, s2: 52,
            'sensor.solar_3': W(33),
            'sensor.solar_4': { state: 'unknown', attributes: {} } }),
    { solar_3_entity: 'sensor.solar_3', solar_4_entity: 'sensor.solar_4' }
  ))[0],
  '52 W · 52 W · 33 W');

// L'éditeur doit offrir une ligne pour chacune des quatre entrées, sinon elles
// ne se règlent qu'en YAML. Repéré par la valeur portée, pas par un rang, pour
// qu'une ligne ajoutée ailleurs ne déplace pas l'assertion.
const ed4 = new Editor();
ed4.setConfig({ ...BASE, solar_3_entity: 'sensor.solar_3', solar_4_entity: 'sensor.solar_4' });
ed4.hass = { states: scene(), locale: { language: 'fr' } };
const picked = pickers(walk(ed4)).map(n => n.value);
check("l'éditeur offre une ligne pour la 3e entrée",
  picked.includes('sensor.solar_3'), true);
check("l'éditeur offre une ligne pour la 4e entrée",
  picked.includes('sensor.solar_4'), true);

check('show_strings: false → aucun détail de chaîne',
  strSub({ solar_3_entity: 'sensor.solar_3', show_strings: false }) === '52 W · 52 W · 33 W',
  false);

report();
