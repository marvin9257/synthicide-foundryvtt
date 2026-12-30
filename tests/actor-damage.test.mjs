import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

globalThis.foundry = {
  documents: { Actor: class {} },
  abstract: { TypeDataModel: class {} },
  canvas: { placeables: { Region: class {} } },
  data: { fields: {} },
  utils: {
    getProperty: (object, path) => path.split('.').reduce((value, key) => value?.[key], object),
  },
};
globalThis.ChatMessage = class {};
globalThis.CONFIG = { ChatMessage: { dataModels: {} } };

let shockEnabled = true;
let rolls = [];
let messages = [];
globalThis.game = {
  i18n: {
    localize: (key) => key === 'SYNTHICIDE.Roll.ModifierLabels.starvationPenalty' ? 'Starvation Penalty' : key,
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
};

const { SynthicideActor } = await import('../module/documents/actor.mjs');
const { SynthicideChatMessage } = await import('../module/documents/synthicide-chat-message.mjs');
const { ShockCardSystemData } = await import('../module/data/cards/shock-card.mjs');
CONFIG.ChatMessage.dataModels.shock = ShockCardSystemData;
SynthicideChatMessage.createActionMessage = async (message) => messages.push(message);

beforeEach(() => {
  shockEnabled = true;
  rolls = [];
  messages = [];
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

test('barrier absorption includes additional damage dice', async () => {
  const actor = makeActor({ hp: 30, threshold: 22, armor: 12, barrier: 2 });
  rolls = [3];
  await actor.damageActor(22, { specialAmmoUsed: 'cinder', lethal: 12 });
  assert.equal(actor.system.hitPoints.value, 7);
  assert.ok(actor.statuses.has('burning'));
  assert.equal(actor.statuses.has('dead'), false);
  assert.equal(messages.length, 0);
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
