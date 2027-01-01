import assert from 'node:assert/strict';
import { test } from 'node:test';

import { refreshStatusFilters, registerStatusFilterHooks } from '../module/hooks/status-filter.mjs';

const expectedStatuses = [
  'dead', 'bleeding', 'stun', 'frozen', 'target', 'burning', 'poison', 'restrain', 'blind',
  'defending', 'overwhelmed',
];
const filteredClass = 'synthicide-status-filtered';

function choice(id) {
  const classes = new Set();
  return {
    value: id,
    dataset: { statusId: id },
    classList: {
      toggle(name, active) {
        if (active) classes.add(name);
        else classes.delete(name);
      },
      contains: name => classes.has(name),
    },
  };
}

function element(selector, choices) {
  return { querySelectorAll: query => query === selector ? choices : [] };
}

test('status filters apply and reverse for every open HUD and effect sheet', () => {
  const hudChoices = [...expectedStatuses, 'prone', 'module-status'].map(choice);
  const effectChoices = ['', ...expectedStatuses, 'prone', 'module-status'].map(choice);
  const hudElement = element('.status-effects [data-status-id]', hudChoices);
  const sheetElement = element('multi-select[name="statuses"] select option[value]', effectChoices);
  const selectedStatuses = ['prone'];
  effectChoices.at(-2).selected = true;

  class TokenHUD { constructor() { this.element = hudElement; } }
  class ActiveEffectConfig {
    constructor() {
      this.element = sheetElement;
      this.document = { statuses: selectedStatuses };
    }
  }
  const sheet = new ActiveEffectConfig();
  globalThis.foundry = { applications: {
    hud: { TokenHUD },
    sheets: { ActiveEffectConfig },
    instances: new Map([['hud', new TokenHUD()], ['sheet', sheet]]),
  } };

  refreshStatusFilters(true);
  for (const item of [...hudChoices, ...effectChoices]) {
    assert.equal(item.classList.contains(filteredClass), ['prone', 'module-status'].includes(item.value), item.value);
  }
  assert.deepEqual(sheet.document.statuses, ['prone']);
  assert.equal(effectChoices.at(-2).selected, true);

  refreshStatusFilters(false);
  assert.ok([...hudChoices, ...effectChoices].every(item => !item.classList.contains(filteredClass)));
  assert.deepEqual(sheet.document.statuses, ['prone']);
  assert.equal(effectChoices.at(-2).selected, true);
});

test('newly rendered status selectors use the current world setting', () => {
  const hooks = new Map();
  let limited = true;
  globalThis.Hooks = { on: (name, handler) => hooks.set(name, handler) };
  globalThis.game = { settings: { get: (scope, key) => {
    assert.equal(scope, 'synthicide');
    assert.equal(key, 'synthicideStatusesOnly');
    return limited;
  } } };
  registerStatusFilterHooks();

  const hudChoices = ['dead', 'prone'].map(choice);
  const sheetChoices = ['defending', 'prone'].map(choice);
  const hudElement = element('.status-effects [data-status-id]', hudChoices);
  const sheetElement = element('multi-select[name="statuses"] select option[value]', sheetChoices);
  hooks.get('renderTokenHUD')(null, hudElement);
  hooks.get('renderActiveEffectConfig')(null, sheetElement);
  assert.equal(hudChoices[0].classList.contains(filteredClass), false);
  assert.equal(hudChoices[1].classList.contains(filteredClass), true);
  assert.equal(sheetChoices[0].classList.contains(filteredClass), false);
  assert.equal(sheetChoices[1].classList.contains(filteredClass), true);

  limited = false;
  hooks.get('renderTokenHUD')(null, hudElement);
  hooks.get('renderActiveEffectConfig')(null, sheetElement);
  assert.equal(hudChoices[1].classList.contains(filteredClass), false);
  assert.equal(sheetChoices[1].classList.contains(filteredClass), false);
});
