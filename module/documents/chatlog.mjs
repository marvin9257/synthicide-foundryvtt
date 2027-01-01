
/**
 * Modern Application V2 ChatLog Override subclass for Synthicide.
 * Achieves pure, seamless Pattern 3 theme reactivity through options pipeline inheritance.
 */
export class SynthicideChatLog extends foundry.applications.sidebar.tabs.ChatLog {

  /** @override */
  static PARTS = {
    log: {
      template: "systems/synthicide/templates/chat/chat-log-view.hbs",
      templates: ["systems/synthicide/templates/chat/notifications.hbs"]
    },
    input: {
      template: "templates/sidebar/tabs/chat/input.hbs"
    }
  };

  /** @override */
  async _prepareOptions(options) {
    const prepared = await super._prepareOptions(options);
    prepared.classes.push("synthicide-chat-panel");
    return prepared;
  }

}

/**
 * The chat popout
 * @extends {ChatPopout}
 *
 */
export class SynthicideChatPopout extends foundry.applications.sidebar.apps.ChatPopout {
  /** @inheritDoc */
  /**
   * Get context menu entries for chat messages in the log.
   * @returns {ContextMenuEntry[]}
   * @inheritDoc
   */
  _getEntryContextOptions() {
    const options = super._getEntryContextOptions();
    return newContextOptions(options);
  }
}

let synthicideChatContextHookRegistered = false;

/**
 * Register context menu augmentation for chat messages.
 * Call during init so ChatLog first render picks up custom options.
 */
export function registerSynthicideChatContextHook() {
  if (synthicideChatContextHookRegistered) return;
  Hooks.on('getChatMessageContextOptions', (_app, options) => {
    newContextOptions(options);
  });
  synthicideChatContextHookRegistered = true;
}

/** Function that adds chat card context
* @param {ContextMenuEntry[]} coreContext
* @returns {ContextMenuEntry[]} object of context
*/
function newContextOptions(coreContext)  {
  if (coreContext.some(o => o?.label === game.i18n.localize("SYNTHICIDE.Chat.Roll.ApplyDamage"))) {
    return coreContext;
  }

  const canApply = li => {
    const message = game.messages.get(li.dataset?.messageId);
    if (!message) return false;
    const rollData = message.getCardPayload?.();
    const hasTotal = message.isRoll || (rollData && typeof rollData.total === 'number');
    return Boolean(hasTotal && message.isContentVisible && canvas.tokens?.controlled.length);
  };
  coreContext.push(
    {
      label: game.i18n.localize("SYNTHICIDE.Chat.Roll.ApplyDamage"),
      icon: '<i class="fas fa-user-minus"></i>',
      visible: canApply,
      onClick: (_event, li) => applyChatCardDamage(li, 1)
    },
    {
      label: game.i18n.localize("SYNTHICIDE.Chat.Roll.ApplyHealing"),
      icon: '<i class="fas fa-user-plus"></i>',
      visible: canApply,
      onClick: (_event, li) => applyChatCardDamage(li, -1)
    }
  );
  return coreContext;
}

/**
 * Apply rolled dice damage to the token or tokens which are currently controlled.
 *
 * @param {HTMLElement} li      The chat entry which contains the roll data
 * @param {number} multiplier   A damage multiplier to apply to the rolled damage.
 * @returns {Promise|undefined}
 */
function applyChatCardDamage(li, multiplier) {
  const message = game.messages.get(li.dataset?.messageId);
  if (!message) {
    ui.notifications.warn("SYNTHICIDE.Roll.Warnings.NoDamageToApply", {localize: true});
    return;
  }
  const rollData = message.getCardPayload?.();
  const baseDamage = (rollData && typeof rollData.total === 'number') ? rollData.total : message.getFirstRollTotal?.();
  const appliedDamage = multiplier > 0 && rollData?.subtype === 'damage' && baseDamage < 0 ? 0 : baseDamage;
  const zeroCinderDamage = appliedDamage === 0 && multiplier > 0
    && rollData?.subtype === 'damage' && rollData.specialAmmoUsed === 'cinder';
  if (appliedDamage > 0 || zeroCinderDamage) {
    if (!canvas?.tokens?.controlled?.length) {
      ui.notifications.warn("SYNTHICIDE.Roll.Warnings.NoDamageToApply", {localize: true});
      return;
    }
    return Promise.all(canvas.tokens.controlled.map(t => {
      const targetActor = t.actor;
      if (["sharper", "npc", "vehicle"].includes(targetActor.type)) {
        const damage = Math.floor(appliedDamage * multiplier);
        if (multiplier > 0) {
          const messageMode = rollData.messageMode ?? undefined;
          const whisper = message.getWhisper?.();
          const lethal = rollData.lethal ?? 0;
          const options = {
            messageMode,
            whisper,
            sourceItemUuid: rollData.sourceItemUuid ?? null,
            attack: rollData.subtype === 'attack' ? rollData : null,
            lethal,
            shockRdBonus: Number(rollData.shockRdBonus ?? 0),
            specialAmmoUsed: rollData.specialAmmoUsed ?? 'none',
            userId: game.user.id,
          };
          return targetActor.damageActor(damage, options);
        } else if (multiplier < 0 ) {
          return targetActor.healActor(-damage);
        }
        return undefined;
      } else {
        ui.notifications.warn("SYNTHICIDE.Warnings.CantAutoDamage", {localize: true});
        return undefined;
      }
    }));
  } else {
    ui.notifications.warn("SYNTHICIDE.Roll.Warnings.NoDamageToApply", {localize: true});
  }
}
