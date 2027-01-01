import SYNTHICIDE from '../helpers/config.mjs';

const SYNTHICIDE_STATUSES = new Set([
  'dead', 'bleeding', 'stun', 'frozen', 'target', 'burning', 'poison', 'restrain', 'blind',
  SYNTHICIDE.DEFEND.STATUS, SYNTHICIDE.OVERWHELMED.STATUS,
]);

function filterChoices(element, selector, getId, limited) {
  for (const choice of element.querySelectorAll(selector)) {
    const id = getId(choice);
    if (!id) continue;
    choice.classList.toggle('synthicide-status-filtered', limited && !SYNTHICIDE_STATUSES.has(id));
  }
}

function filterTokenHUD(element, limited) {
  filterChoices(element, '.status-effects [data-status-id]', choice => choice.dataset.statusId, limited);
}

function filterEffectConfig(element, limited) {
  filterChoices(element, 'multi-select[name="statuses"] select option[value]', choice => choice.value, limited);
}

export function refreshStatusFilters(limited) {
  for (const app of foundry.applications.instances.values()) {
    if (app instanceof foundry.applications.hud.TokenHUD) filterTokenHUD(app.element, limited);
    else if (app instanceof foundry.applications.sheets.ActiveEffectConfig) filterEffectConfig(app.element, limited);
  }
}

export function registerStatusFilterHooks() {
  const isLimited = () => game.settings.get('synthicide', SYNTHICIDE.SYNTHICIDE_STATUSES_ONLY_KEY);
  Hooks.on('renderTokenHUD', (_app, element) => filterTokenHUD(element, isLimited()));
  Hooks.on('renderActiveEffectConfig', (_app, element) => filterEffectConfig(element, isLimited()));
}
