import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

globalThis.foundry = {
  documents: { Actor: class {}, Combat: class {} },
  abstract: { TypeDataModel: class { prepareDerivedData() {} } },
  applications: { sidebar: { tabs: { ChatLog: class {} }, apps: { ChatPopout: class {} } } },
  canvas: {
    placeables: { Region: class {} },
    layers: { CanvasLayer: class {} },
    geometry: { Ray: { towardsPoint: (origin, destination) => ({ A: origin, B: destination }) } },
  },
  data: { fields: {} },
  utils: {
    getProperty: (object, path) => path.split('.').reduce((value, key) => value?.[key], object),
    hasProperty: (object, path) => path.split('.').reduce((value, key) => value?.[key], object) !== undefined,
  },
};
globalThis.ChatMessage = class {
  static getSpeaker({ actor }) {
    return { alias: actor.name };
  }
};
globalThis.CONFIG = { ChatMessage: { dataModels: {} } };

let shockEnabled = true;
let rolls = [];
let messages = [];
let rollMessages = [];
globalThis.game = {
  i18n: {
    localize: (key) => key === 'SYNTHICIDE.Roll.ModifierLabels.starvationPenalty' ? 'Starvation Penalty' : key,
    format: (key) => key,
  },
  settings: {
    get: (scope) => scope === 'synthicide' ? shockEnabled : 'public',
  },
};
globalThis.Roll = class {
  constructor(formula, data = {}) {
    this.formula = formula;
    this.data = data;
  }

  async evaluate() {
    assert.ok(rolls.length, `Unexpected roll: ${this.formula}`);
    const die = rolls.shift();
    this.total = die + (this.data.attribute ?? 0) + (this.data.modifiers ?? 0);
    this.dice = [{ results: [{ result: die }] }];
    return this;
  }

  async toMessage(data, options) {
    rollMessages.push({ roll: this, data, options });
  }
};

const { SynthicideActor } = await import('../module/documents/actor.mjs');
const { SynthicideChatMessage } = await import('../module/documents/synthicide-chat-message.mjs');
const { DamageCardSystemData } = await import('../module/data/cards/damage-card.mjs');
const { ShockCardSystemData } = await import('../module/data/cards/shock-card.mjs');
const { AttackCardSystemData } = await import('../module/data/cards/attack-card.mjs');
const { default: SynthicideCombat } = await import('../module/documents/combat.mjs');
const { registerSynthicideChatContextHook } = await import('../module/documents/chatlog.mjs');
const { executeAttackActionRoll } = await import('../module/rolls/attack-rolls.mjs');
const { executeDerivedDamageRoll } = await import('../module/rolls/action-rolls.mjs');
const { default: SYNTHICIDE } = await import('../module/helpers/config.mjs');
CONFIG.ChatMessage.dataModels.shock = ShockCardSystemData;
SynthicideChatMessage.createActionMessage = async (message) => {
  messages.push(message);
  return { id: 'message' };
};

beforeEach(() => {
  shockEnabled = true;
  rolls = [];
  messages = [];
  rollMessages = [];
});

function makeActor({ hp, threshold = 18, armor = 8, barrier = 0 } = {}) {
  const actor = Object.create(SynthicideActor.prototype);
  actor.type = 'sharper';
  actor.name = 'Target';
  actor.uuid = 'Actor.target';
  actor.statuses = new Set();
  actor.effects = [];
  actor.system = {
    hitPoints: { value: hp },
    shockThreshold: { value: threshold },
    armorDefense: { value: armor },
    armorValues: { forceBarrier: { value: barrier } },
    attributes: { toughness: { value: 0 } },
  };
  actor.update = async (updates) => {
    if ('system.hitPoints.value' in updates) actor.system.hitPoints.value = updates['system.hitPoints.value'];
    if ('system.armorValues.forceBarrier.value' in updates) {
      actor.system.armorValues.forceBarrier.value = updates['system.armorValues.forceBarrier.value'];
    }
  };
  actor.toggleStatusEffect = async (status, { active }) => {
    if (active) actor.statuses.add(status);
    else actor.statuses.delete(status);
  };
  return actor;
}

test('shocking strike failures distinguish positive, zero, and negative remaining HP', async () => {
  for (const [hp, expectedStatus] of [[30, 'bleeding'], [22, 'bleeding'], [20, 'dead']]) {
    const actor = makeActor({ hp });
    rolls = [3];
    await actor.damageActor(22);
    assert.equal(actor.system.hitPoints.value, -1, `starting HP ${hp}`);
    assert.deepEqual([...actor.statuses], [expectedStatus], `starting HP ${hp}`);
    assert.equal(messages.at(-1).systemData.rd, 4);
  }
});

test('meeting the shock RD succeeds but normal damage still causes dying', async () => {
  for (const [hp, expectedHp, expectedStatuses] of [
    [30, 8, []],
    [22, 0, ['bleeding']],
    [20, -1, ['bleeding']],
  ]) {
    const actor = makeActor({ hp });
    rolls = [4];
    await actor.damageActor(22);
    assert.equal(actor.system.hitPoints.value, expectedHp, `starting HP ${hp}`);
    assert.deepEqual([...actor.statuses], expectedStatuses, `starting HP ${hp}`);
    assert.equal(messages.at(-1).systemData.outcome, 'success');
  }
});

test('shock checks use the damaged actor roll modifiers, not attack modifiers', async () => {
  const actor = makeActor({ hp: 20 });
  actor.system.rollModifiers = { starvationPenalty: -2 };
  rolls = [5];
  await actor.damageActor(22, { rollModifiers: { attackerBonus: 10 } });

  const message = messages.at(-1);
  assert.equal(message.roll.formula, '1d10 + @attribute + @modifiers');
  assert.equal(message.systemData.rollTotal, 3);
  assert.equal(message.systemData.modifiers, -2);
  assert.deepEqual(message.systemData.modifierDetails, [{ key: 'starvationPenalty', value: -2 }]);
  assert.equal(message.systemData.outcome, 'death');
  assert.ok(actor.statuses.has('dead'));
});

test('stacked positive and negative shock modifiers can produce an RD tie', async () => {
  const actor = makeActor({ hp: 20 });
  actor.system.rollModifiers = { starvationPenalty: -2, resistance: 1 };
  rolls = [5];
  await actor.damageActor(22);

  const message = messages.at(-1);
  assert.equal(message.systemData.rollTotal, 4);
  assert.equal(message.systemData.modifiers, -1);
  assert.deepEqual(message.systemData.modifierDetails, [
    { key: 'starvationPenalty', value: -2 },
    { key: 'resistance', value: 1 },
  ]);
  assert.equal(message.systemData.outcome, 'success');
  assert.ok(actor.statuses.has('bleeding'));
});

test('a positive roll modifier can turn a failed shock check into a success', async () => {
  const actor = makeActor({ hp: 30 });
  actor.system.rollModifiers = { resilience: 1 };
  rolls = [3];
  await actor.damageActor(22);

  assert.equal(messages.at(-1).systemData.rollTotal, 4);
  assert.equal(messages.at(-1).systemData.outcome, 'success');
  assert.equal(actor.system.hitPoints.value, 8);
  assert.equal(actor.statuses.size, 0);
});

test('shock card displays modifier totals and individual contributions', () => {
  const card = Object.assign(Object.create(ShockCardSystemData.prototype), {
    d10: 5,
    toughnessValue: 0,
    modifiers: -1,
    modifierDetails: [{ key: 'starvationPenalty', value: -2 }, { key: 'resistance', value: 1 }],
    shockThreshold: 18,
    rd: 4,
    damageRemaining: 22,
  });
  assert.equal(card.equation, '5 + 0 -1');
  assert.deepEqual(card.equationTerms.at(-1), {
    label: 'SYNTHICIDE.Roll.Dialog.RollModifiers',
    value: -1,
  });
  assert.deepEqual(card.metadataRows.slice(-2), [
    { label: 'Starvation Penalty', value: '-2' },
    { label: 'Resistance', value: '+1' },
  ]);

  card.modifiers = 0;
  assert.equal(card.equation, '5 + 0');
  assert.equal(card.metadataRows.length, 5);
  delete card.modifierDetails;
  assert.equal(card.metadataRows.length, 3);
});

test('ordinary damage to zero HP causes dying without a shock check', async () => {
  const actor = makeActor({ hp: 10 });
  await actor.damageActor(10);
  assert.equal(actor.system.hitPoints.value, 0);
  assert.ok(actor.statuses.has('bleeding'));
  assert.equal(messages.length, 0);

  await actor.damageActor(1);
  assert.ok(actor.statuses.has('dead'));
});

test('damage equal to the shock threshold does not cause a shocking strike', async () => {
  const actor = makeActor({ hp: 30 });
  await actor.damageActor(18);
  assert.equal(actor.system.hitPoints.value, 12);
  assert.equal(actor.statuses.size, 0);
  assert.equal(messages.length, 0);
});

test('a barrier-suppressed shock applies normal damage, not shock failure', async () => {
  const actor = makeActor({ hp: 30, threshold: 22, armor: 12, barrier: 2 });
  await actor.damageActor(25);
  assert.equal(actor.system.hitPoints.value, 7);
  assert.equal(actor.system.armorValues.forceBarrier.value, 0);
  assert.equal(actor.statuses.size, 0);
  assert.equal(messages.length, 0);
});

test('remaining damage at twice AD can shock but barrier absorption removes lethal', async () => {
  const actor = makeActor({ hp: 30, threshold: 22, armor: 12, barrier: 2 });
  rolls = [4];
  await actor.damageActor(26, { lethal: 12 });
  assert.equal(actor.system.hitPoints.value, 6);
  assert.equal(actor.statuses.size, 0);
  assert.equal(messages.at(-1).systemData.outcome, 'success');
  assert.equal(messages.at(-1).systemData.lethal, 0);
});

test('a barrier that absorbs combined weapon and cinder damage prevents new cinder effects', async () => {
  for (const [flame, alreadyBurning] of [[1, true], [2, false]]) {
    const actor = makeActor({ hp: 30, barrier: 10 });
    if (alreadyBurning) actor.statuses.add('burning');
    rolls = [flame];
    await actor.damageActor(8, { specialAmmoUsed: 'cinder' });
    assert.equal(actor.system.hitPoints.value, 30);
    assert.equal(actor.system.armorValues.forceBarrier.value, 2 - flame);
    assert.equal(actor.statuses.has('burning'), alreadyBurning);
    assert.equal(rollMessages.at(-1).roll.total, flame);
  }
});

test('cinder damage can carry an otherwise blocked weapon hit through a barrier', async () => {
  const actor = makeActor({ hp: 30, barrier: 10 });
  rolls = [4];
  await actor.damageActor(8, { specialAmmoUsed: 'cinder' });
  assert.equal(actor.system.armorValues.forceBarrier.value, 0);
  assert.equal(actor.system.hitPoints.value, 28);
  assert.ok(actor.statuses.has('burning'));
});

test('zero cinder weapon damage rolls flame and applies barriers normally', async () => {
  for (const [barrier, expectedHp, expectedBarrier, burning] of [
    [0, 26, 0, true],
    [2, 28, 0, true],
    [5, 30, 1, false],
  ]) {
    const actor = makeActor({ hp: 30, barrier });
    rolls = [4];
    await actor.damageActor(0, { specialAmmoUsed: 'cinder' });
    assert.equal(actor.system.hitPoints.value, expectedHp);
    assert.equal(actor.system.armorValues.forceBarrier.value, expectedBarrier);
    assert.equal(actor.statuses.has('burning'), burning);
    assert.equal(rollMessages.at(-1).roll.total, 4);
  }
});

test('zero and legacy negative cinder cards apply flame without changing zero healing', async () => {
  const actor = makeActor({ hp: 30 });
  let contextHook;
  const warnings = [];
  let card = { subtype: 'damage', total: 0, specialAmmoUsed: 'cinder' };
  const message = { isContentVisible: true, getCardPayload: () => card };
  globalThis.Hooks = { on: (_name, callback) => { contextHook = callback; } };
  globalThis.ui = { notifications: { warn: (warning) => warnings.push(warning) } };
  globalThis.canvas = { tokens: { controlled: [{ actor }] } };
  game.user = { id: 'user' };
  game.messages = { get: () => message };
  try {
    registerSynthicideChatContextHook();
    const options = [];
    contextHook(null, options);
    const applyDamage = options.find((option) => option.label === 'SYNTHICIDE.Chat.Roll.ApplyDamage');
    const applyHealing = options.find((option) => option.label === 'SYNTHICIDE.Chat.Roll.ApplyHealing');
    const entry = { dataset: { messageId: 'message' } };
    assert.ok(applyDamage.visible(entry));

    rolls = [4];
    await applyDamage.onClick(null, entry);
    assert.equal(actor.system.hitPoints.value, 26);
    assert.ok(actor.statuses.has('burning'));

    card = { subtype: 'damage', total: 0, specialAmmoUsed: 'none' };
    await applyDamage.onClick(null, entry);
    card = { subtype: 'damage', total: -3, specialAmmoUsed: 'cinder' };
    rolls = [4];
    await applyDamage.onClick(null, entry);
    assert.equal(actor.system.hitPoints.value, 22);
    card = { subtype: 'damage', total: 0, specialAmmoUsed: 'cinder' };
    await applyHealing.onClick(null, entry);
    assert.equal(actor.system.hitPoints.value, 22);
    assert.equal(warnings.length, 2);
  } finally {
    delete globalThis.Hooks;
    delete globalThis.ui;
    delete globalThis.canvas;
    delete game.user;
    delete game.messages;
  }
});

test('derived weapon damage cards floor negative totals before cinder', async () => {
  const actor = makeActor({ hp: 30 });
  actor.system.attributes.combat = { value: 2 };
  game.user = { id: 'user', isGM: true };
  globalThis.canvas = { tokens: { controlled: [] } };
  foundry.utils.fromUuidSync = () => actor;
  const attack = {
    subtype: 'attack', hit: true, actorUuid: actor.uuid, d10: 3,
    attributeValue: 2, damageBonus: -8, specialAmmoUsed: 'cinder',
  };
  const sourceMessage = { id: 'attack', getCardPayload: () => attack, speaker: {} };
  try {
    await executeDerivedDamageRoll({ sourceMessage });
    const card = messages.at(-1).systemData;
    assert.equal(card.rawTotal, -3);
    assert.equal(card.total, 0);
    assert.equal(card.clamped, true);
    assert.equal(card.specialAmmoUsed, 'cinder');

    attack.damageBonus = -3;
    await executeDerivedDamageRoll({ sourceMessage });
    const positiveCard = messages.at(-1).systemData;
    assert.equal(positiveCard.total, 2);
    assert.equal(positiveCard.rawTotal, 2);
    assert.equal(positiveCard.clamped, false);
  } finally {
    delete foundry.utils.fromUuidSync;
    delete globalThis.canvas;
    delete game.user;
  }
});

test('setup aim doubles the d10 only for the attack total', async () => {
  const actor = { name: 'Shooter', uuid: 'Actor.shooter', type: 'sharper', system: { attributes: { combat: { value: 2 } } } };
  const sourceItem = { name: 'Pistol', system: { weaponClass: 'ranged', bonuses: { damage: 1 } } };
  game.user = { id: 'user', targets: { size: 0 } };
  globalThis.canvas = { tokens: { controlled: [] } };
  const OriginalRoll = globalThis.Roll;
  globalThis.Roll = class {
    constructor(formula, data = {}) {
      this.formula = formula;
      this.data = data;
    }
    async evaluate() {
      const die = rolls.shift();
      this.dice = [{ results: [{ result: die }] }];
      // Like Foundry, total is getter-only and derived solely from the formula.
      const expression = this.formula
        .replace('1d10', die)
        .replace(/@(\w+)/g, (_match, key) => this.data[key] ?? 0);
      Object.defineProperty(this, 'total', {
        configurable: true,
        get: () => Function(`return ${expression}`)(),
      });
      return this;
    }
  };
  const ctx = {
    actor,
    sourceItem,
    input: { messageMode: 'public', setupMode: SYNTHICIDE.SETUP_MODES.AIM, attackBonus: 3, damageBonus: 1 },
    rollData: { attribute: 2, attackBonus: 3, damageBonus: 1, modifiers: 0, actorModifierTotal: 0, rangeModifier: 0, misc: 0 },
    attributeKey: 'combat',
    attackRangeContext: { isImpossible: false, rangeModifier: 0 },
    specialization: {},
    getAmmoInfo: () => ({ specialAmmoUsed: 'none' }),
  };

  try {
    rolls = [5];
    await executeAttackActionRoll({ ctx });
    const card = messages[0].systemData;
    assert.equal(card.attackTotal, 15);
    assert.equal(messages[0].roll.total, 15);
    assert.equal(card.d10, 5);
    assert.equal(card.setupMode, SYNTHICIDE.SETUP_MODES.AIM);
    const attackCard = Object.assign(Object.create(AttackCardSystemData.prototype), {
      parent: { rolls: [messages[0].roll] },
    });
    assert.equal(attackCard.equation, messages[0].roll.formula);
  } finally {
    delete globalThis.canvas;
    delete game.user;
    globalThis.Roll = OriginalRoll;
  }
});

test('setup crit doubles the d10 only on the derived damage card', async () => {
  const actor = makeActor({ hp: 30 });
  actor.system.attributes.combat = { value: 2 };
  game.user = { id: 'user', isGM: true };
  globalThis.canvas = { tokens: { controlled: [] } };
  foundry.utils.fromUuidSync = () => actor;
  const attack = {
    subtype: 'attack',
    hit: true,
    actorUuid: actor.uuid,
    d10: 3,
    attributeValue: 2,
    damageBonus: 4,
    setupMode: SYNTHICIDE.SETUP_MODES.CRIT,
    specialAmmoUsed: 'none',
  };
  const sourceMessage = { id: 'attack', getCardPayload: () => attack, speaker: {} };

  await executeDerivedDamageRoll({ sourceMessage });
  const card = messages.at(-1).systemData;
  assert.equal(card.d10, 3);
  assert.equal(card.total, 12);
  assert.equal(card.setupMode, SYNTHICIDE.SETUP_MODES.CRIT);

  // Extra damage dice are not doubled by Crit.
  attack.extraDamageDice = 1;
  rolls = [4];
  await executeDerivedDamageRoll({ sourceMessage });
  assert.equal(messages.at(-1).systemData.total, 16);

  delete foundry.utils.fromUuidSync;
  delete globalThis.canvas;
  delete game.user;
});

test('direct negative damage is rejected without changing the barrier', async () => {
  const actor = makeActor({ hp: 30, barrier: 5 });
  const warnings = [];
  globalThis.ui = { notifications: { warn: (...args) => warnings.push(args) } };
  try {
    assert.equal(await actor.damageActor(-3), actor);
    assert.deepEqual(warnings, [['SYNTHICIDE.Roll.Warnings.NoDamageToApply', { localize: true }]]);
    assert.equal(actor.system.hitPoints.value, 30);
    assert.equal(actor.system.armorValues.forceBarrier.value, 5);
  } finally {
    delete globalThis.ui;
  }
});

test('penetrating cinder uses the immediate flame roll to start or end burning', async () => {
  for (const [flame, burning] of [[3, false], [4, true]]) {
    const actor = makeActor({ hp: 30, barrier: 10 });
    if (!burning) actor.statuses.add('burning');
    rolls = [flame];
    await actor.damageActor(12, { specialAmmoUsed: 'cinder', messageMode: 'gmroll', whisper: ['gm'] });
    assert.equal(actor.system.hitPoints.value, 28 - flame);
    assert.equal(actor.system.armorValues.forceBarrier.value, 0);
    assert.equal(actor.statuses.has('burning'), burning);
    assert.equal(rollMessages.at(-1).roll.total, flame);
    assert.deepEqual(rollMessages.at(-1).data.whisper, ['gm']);
    assert.equal(rollMessages.at(-1).options.messageMode, 'gmroll');
  }
});

test('penetrating weapon and cinder damage combine for shock while barriers remove lethal', async () => {
  const actor = makeActor({ hp: 30, threshold: 22, armor: 12, barrier: 2 });
  rolls = [4, 5];
  await actor.damageActor(22, { specialAmmoUsed: 'cinder', lethal: 12 });
  assert.equal(actor.system.hitPoints.value, 6);
  assert.ok(actor.statuses.has('burning'));
  assert.equal(actor.statuses.has('dead'), false);
  assert.equal(messages.at(-1).systemData.damageRemaining, 24);
  assert.equal(messages.at(-1).systemData.lethal, 0);
  assert.equal(messages.at(-1).systemData.outcome, 'success');
});

test('combined shock can trigger weapon lethality without a barrier', async () => {
  const actor = makeActor({ hp: 40 });
  rolls = [8];
  await actor.damageActor(12, { specialAmmoUsed: 'cinder', lethal: 8 });
  assert.ok(actor.statuses.has('dead'));
  assert.equal(messages.at(-1).systemData.damageRemaining, 20);
  assert.equal(messages.at(-1).systemData.outcome, 'lethal');
  assert.equal(rollMessages.length, 1);
});

test('defend adds AD to melee attacks and to ranged attacks only when selected', async () => {
  const statuses = new Set([SYNTHICIDE.STATUS_DEFENDING]);
  const target = { actor: { statuses, system: { armorDefense: { value: 8 } }, itemTypes: {} } };
  game.user = { id: 'user', targets: { size: 1, first: () => target } };
  const originalGet = game.settings.get;
  game.settings.get = () => 5;
  globalThis.canvas = { tokens: { controlled: [] } };
  const attack = (weaponClass, defendApplies) => executeAttackActionRoll({
    ctx: {
      actor: { name: 'Attacker', uuid: 'Actor.attacker', system: {} },
      sourceItem: { name: 'Weapon', system: { weaponClass, bonuses: {} } },
      input: { messageMode: 'public', defendApplies },
      rollData: {},
      attackRangeContext: { isImpossible: false },
      getAmmoInfo: () => ({ specialAmmoUsed: 'none' }),
    },
  });

  try {
    rolls = [5, 5, 5];
    await attack('melee', false);
    await attack('ranged', true);
    await attack('ranged', false);
    assert.deepEqual(messages.slice(-3).map((message) => message.systemData.defendBonus), [1, 1, 0]);

    // An attack total equal to the target's AD hits, but misses once Defend adds to it.
    const hits = [0, 1].map((defendBonus) => {
      const card = Object.assign(Object.create(AttackCardSystemData.prototype), {
        attackTotal: 8, armor: 8, shieldBonus: 0, defendBonus,
      });
      card.prepareDerivedData();
      return card.hit;
    });
    assert.deepEqual(hits, [true, false]);
  } finally {
    game.settings.get = originalGet;
    delete globalThis.canvas;
    delete game.user;
  }
});

test('turn-start burning bypasses a recovered barrier and ends on an odd roll', async () => {
  const actor = makeActor({ hp: 30, barrier: 5 });
  actor.system.armorValues.forceBarrier.max = 10;
  actor.system.armorValues.forceBarrier.recoveryRate = 2;
  actor.statuses.add('burning');
  const combat = new SynthicideCombat();

  await combat._refreshForceBarrierOnStartTurn(actor);
  rolls = [4];
  await combat._handleBurningOnStartTurn(actor, 'public');
  assert.equal(actor.system.armorValues.forceBarrier.value, 7);
  assert.equal(actor.system.hitPoints.value, 26);
  assert.ok(actor.statuses.has('burning'));

  rolls = [3];
  await combat._handleBurningOnStartTurn(actor, 'public');
  assert.equal(actor.system.armorValues.forceBarrier.value, 7);
  assert.equal(actor.system.hitPoints.value, 23);
  assert.equal(actor.statuses.has('burning'), false);
});

test('cinder is excluded from spread collateral when resolved ammo differs from the weapon', async () => {
  const originalClamp = Math.clamp;
  Math.clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  try {
    const target = { center: { x: 150, y: 50 }, actor: { system: { armorDefense: { value: 1 } }, itemTypes: {} } };
    const collateral = { name: 'Collateral', bounds: { lineSegmentIntersects: () => true }, actor: { system: { armorDefense: { value: 1 } }, itemTypes: {} } };
    const shooter = { center: { x: 50, y: 50 } };
    globalThis.canvas = { grid: { size: 100 }, tokens: { placeables: [shooter, target, collateral] } };
    game.user = { id: 'user', targets: { size: 1, first: () => target } };
    const actor = { name: 'Shooter', uuid: 'Actor.shooter', system: {}, getActiveTokens: () => [shooter] };
    const sourceItem = { name: 'Shotgun', system: { features: ['spread'], bonuses: { damage: -4 }, specialAmmo: 'cryo' } };
    const ctx = {
      actor,
      sourceItem,
      input: { messageMode: 'public' },
      rollData: { attribute: 0, attackBonus: 0, damageBonus: 0, modifiers: 0 },
      attributeKey: 'combat',
      getAmmoInfo: () => ({ specialAmmoUsed: 'cinder' }),
    };
    rolls = [5];
    await executeAttackActionRoll({ ctx });
    assert.equal(messages[0].systemData.specialAmmoUsed, 'cinder');
    assert.equal(messages[1].systemData.specialAmmoUsed, 'none');
    assert.equal(messages[1].systemData.total, 0);
    assert.equal(messages[1].systemData.rawTotal, -4);
    assert.equal(messages[1].systemData.clamped, true);
  } finally {
    if (originalClamp === undefined) delete Math.clamp;
    else Math.clamp = originalClamp;
    delete globalThis.canvas;
    delete game.user;
  }
});

test('spread cards apply ammo exceptions and double shot correctly', async () => {
  const originalClamp = Math.clamp;
  Math.clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  try {
    const target = { center: { x: 150, y: 50 }, actor: { system: { armorDefense: { value: 1 } }, itemTypes: {} } };
    const collateral = { name: 'Collateral', bounds: { lineSegmentIntersects: () => true }, actor: { system: { armorDefense: { value: 1 } }, itemTypes: {} } };
    const shooter = { center: { x: 50, y: 50 } };
    globalThis.canvas = { grid: { size: 100 }, tokens: { placeables: [shooter, target, collateral] } };
    game.user = { id: 'user', targets: { size: 1, first: () => target } };
    const actor = { name: 'Shooter', uuid: 'Actor.shooter', system: {}, getActiveTokens: () => [shooter] };

    for (const { ammo, declaredAmmo, damage, expectedBonus, expectedRaw, expectedTotal, collateralAmmo } of [
      { ammo: 'none', declaredAmmo: 'cinder', damage: -1, expectedBonus: 2, expectedRaw: 3, expectedTotal: 3, collateralAmmo: 'none' },
      { ammo: 'cinder', declaredAmmo: 'none', damage: -1, expectedBonus: 0, expectedRaw: 1, expectedTotal: 1, collateralAmmo: 'none' },
      { ammo: 'anchor', declaredAmmo: 'none', damage: -1, expectedBonus: 0, expectedRaw: 1, expectedTotal: 1, collateralAmmo: 'none' },
      { ammo: 'cryo', declaredAmmo: 'none', damage: -1, expectedBonus: 0, expectedRaw: 1, expectedTotal: 1, collateralAmmo: 'cryo' },
      { ammo: 'cinder', declaredAmmo: 'none', damage: -3, expectedBonus: 0, expectedRaw: -1, expectedTotal: 0, collateralAmmo: 'none' },
    ]) {
      const sourceItem = { name: 'Shotgun', system: { features: ['spread'], bonuses: { damage, doubleShotBonus: 2 }, specialAmmo: declaredAmmo } };
      const ctx = {
        actor,
        sourceItem,
        input: { messageMode: 'public' },
        rollData: { attribute: 2, attackBonus: 0, damageBonus: damage, modifiers: 0 },
        attributeKey: 'combat',
        getAmmoInfo: () => ({ specialAmmoUsed: ammo }),
      };
      messages = [];
      rolls = [5];
      await executeAttackActionRoll({ ctx });
      const card = messages[1].systemData;
      assert.equal(messages[0].systemData.specialAmmoUsed, ammo);
      assert.equal(card.specialAmmoUsed, collateralAmmo, ammo);
      assert.equal(card.doubleShotBonus, expectedBonus, ammo);
      assert.equal(card.damageBonus, damage + expectedBonus, ammo);
      assert.equal(card.rawTotal, expectedRaw, ammo);
      assert.equal(card.total, expectedTotal, ammo);
      assert.equal(card.clamped, expectedRaw < 0, ammo);
      const damageCard = Object.assign(Object.create(DamageCardSystemData.prototype), card);
      const doubleShotRow = damageCard.metadataRows.find((row) => row.label === 'SYNTHICIDE.Roll.Card.DoubleShotBonus');
      assert.equal(doubleShotRow?.value, expectedBonus ? '+2 DMG' : undefined, ammo);

      if (ammo === 'anchor' || ammo === 'cryo') {
        const collateralActor = makeActor({ hp: 20 });
        await collateralActor.damageActor(card.total, { specialAmmoUsed: card.specialAmmoUsed });
        assert.equal(collateralActor.statuses.has(ammo === 'anchor' ? 'restrain' : 'frozen'), ammo === 'cryo');
        if (ammo === 'anchor') {
          const primaryActor = makeActor({ hp: 20 });
          await primaryActor.damageActor(card.total, { specialAmmoUsed: messages[0].systemData.specialAmmoUsed });
          assert.ok(primaryActor.statuses.has('restrain'));
        }
      }
    }
  } finally {
    if (originalClamp === undefined) delete Math.clamp;
    else Math.clamp = originalClamp;
    delete globalThis.canvas;
    delete game.user;
  }
});

test('defend adds AD to spread collateral targets', async () => {
  const originalClamp = Math.clamp;
  Math.clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  try {
    const target = { center: { x: 150, y: 50 }, actor: { system: { armorDefense: { value: 1 } }, itemTypes: {} } };
    const [open, defending] = [[], ['defending']].map((statuses) => ({
      bounds: { lineSegmentIntersects: () => true },
      actor: { system: { armorDefense: { value: 5 } }, itemTypes: {}, statuses: new Set(statuses) },
    }));
    const shooter = { center: { x: 50, y: 50 } };
    globalThis.canvas = { grid: { size: 100 }, tokens: { placeables: [shooter, target, open, defending] } };
    game.user = { id: 'user', targets: { size: 1, first: () => target } };
    const ctx = {
      actor: { name: 'Shooter', uuid: 'Actor.shooter', system: {}, getActiveTokens: () => [shooter] },
      sourceItem: { name: 'Shotgun', system: { features: ['spread'], bonuses: { damage: 0 } } },
      input: { messageMode: 'public' },
      rollData: { attribute: 0, attackBonus: 0, damageBonus: 0, modifiers: 0 },
      attributeKey: 'combat',
      getAmmoInfo: () => ({ specialAmmoUsed: 'none' }),
    };
    messages = [];
    rolls = [5];
    await executeAttackActionRoll({ ctx });
    assert.equal(messages[0].systemData.attackTotal, 5);
    assert.equal(messages.length, 2);
  } finally {
    if (originalClamp === undefined) delete Math.clamp;
    else Math.clamp = originalClamp;
    delete globalThis.canvas;
    delete game.user;
  }
});

test('lethal shocks kill without a toughness roll; disabled shocks apply normal damage', async () => {
  const lethalTarget = makeActor({ hp: 30 });
  lethalTarget.system.rollModifiers = { resilience: 10 };
  await lethalTarget.damageActor(22, { lethal: 8 });
  assert.ok(lethalTarget.statuses.has('dead'));
  assert.equal(messages.at(-1).systemData.outcome, 'lethal');
  assert.equal(messages.at(-1).systemData.modifiers, 0);

  shockEnabled = false;
  const target = makeActor({ hp: 22 });
  await target.damageActor(22, { lethal: 8 });
  assert.equal(target.system.hitPoints.value, 0);
  assert.ok(target.statuses.has('bleeding'));
});
