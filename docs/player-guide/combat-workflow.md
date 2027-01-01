# Combat Workflow

## Purpose

Show how to run a smooth turn in Foundry combat using Synthicide tools.

## Before You Start

1. Confirm combat is started in Foundry.
2. Ensure your token is in the scene.
3. Verify your equipped armor, shield, and weapon setup.

## Steps

1. Start your turn by checking current resources.
2. Confirm Force Barrier, HP, Resolve, Cynicism, and current AP.
3. Perform movement and action decisions per your table rules.
4. When preparing an attack, verify weapon modifications and special ammo selection on your weapon item (if applicable).
5. Use challenge or attack rolls from your actor sheet.
6. Resolve hit, damage, and follow-up effects from chat output (including any non-automated modification or ammo effects).
7. End your turn after applying all required manual outcomes.

Example turn: check AP/Force Barrier -> select weapon modifications if needed -> make an attack roll from a weapon -> apply chat result and any manual effects -> end turn.

## What Happens Automatically

1. The system runs automatic turn-start combat updates.
2. At turn start, Force Barrier recovery is applied when the actor has valid recovery values (example: no recovery is applied if current Force Barrier is 0 and recovery is 0).
3. Roll cards capture detailed combat results in chat.

4. Special ammo is applied automatically when a weapon's `specialAmmo` is set. Implemented ammo behaviors include:

	- **Cryo:** On a successful hit the system toggles the `frozen` status on the target. `frozen` is cleared automatically at the end of the target's turn.

	- **Cinder:** Rolls immediate flame damage and handles burning automatically. See [Cinder and force barrier rulings](#cinder-and-force-barrier-rulings) for the calculation and assumptions.

	- **Power Wounding:** Adds extra damage dice to the damage follow-up (`+2d10`) and applies a lethal override that affects shocking-strike/lethal resolution.

	- **Homing:** Adjusts lethality for the attack (a lethal override) and applies a `target` status on the hit target to mark homing lock.

	- **Stun:** Toggles the `stun` status on hit.

	- **Poison:** Toggles the `poison` status on hit.

	- **Anchor:** Toggles the `restrain` status on the primary target, but not spread collateral.

	- **Flash:** Toggles the `blind` status on hit.

	- **None / unimplemented:** Some ammo keys present in the UI (for example `knockBack` and `bouncing`) are exposed in the weapon ammo choices but do not have automated on-hit behaviors implemented; those effects remain manual and should be resolved by the GM or players.

	These effects are applied by the attack/damage flows (attack adjustments, extra damage dice, lethal overrides, and on-hit status toggles/immediate damage). Select the ammo on the weapon item; the attack dialog does not provide an ammo override. Some interactions require manual resolution; see [known limitations](troubleshooting-and-known-limitations.md#rules-update-coverage-gaps-quick-reference).

	Implementation reference: [module/rolls/ammo-effects.mjs](module/rolls/ammo-effects.mjs#L1-L120) and related application logic in [module/documents/actor.mjs](module/documents/actor.mjs#L1-L320) and [module/rolls/roll-context.mjs](module/rolls/roll-context.mjs#L1-L360).

Example: if Force Barrier has a positive current value and recovery rate, it can recover at turn start.

## Defend

To defend, spend 1 AP and turn on the **Defending** status from your token's HUD. The system gives +1 Armor Defense (AD) against attacks aimed at you, and clears the status at the start of your next combat turn. A status already active before your first turn also clears at the start of that turn.

### Automatic

1. Melee attacks always include the +1.
2. Ranged attacks show a checked box in the attack dialog. Leave it checked if you have cover or are engaged with the attacker. Uncheck it if neither applies.
3. The attack card shows the Defend Bonus and Effective Armor, and uses them to decide Hit or Miss.
4. Spread collateral targets that are Defending always get the +1, because they are normally covered by the primary target.

You must target exactly one token before opening the attack dialog.

### Manual

1. **Cost and limit:** Spend the 1 AP yourself. Defending once per turn is not enforced.
2. **Moved without cover:** If you moved this turn and have no cover, the ranged attacker unchecks the box and also gets no +2 clear shot bonus. The clear shot bonus is never added automatically; when it applies, enter it as a misc modifier.
3. **Spread and blasts:** If a collateral target has no cover and is not engaged with the attacker, and the attack total exactly equals their normal AD, the system shows no damage card; apply the collateral damage yourself. Demolition blasts ignore Defend: if an attack total exactly equals the defender's normal AD and Defend applies, treat it as a miss.
4. **Damage resolution:** Apply Damage ignores the +1 when checking shock threshold, lethal rating, and the force barrier rule of twice AD. The GM should adjust borderline results.
5. **Combat ends or is not running:** Turn off the status yourself.
6. **Traits and shields:** Apply AP discounts (Cover Hugging, Shield Mastery) yourself. Add the extra AD from greater Hustle to the target AD in the attack dialog. Resolve the ballistic shield's cover for an ally at the table.

The rules do not say how long Defend lasts. Ending it at the start of your next turn is the system's interpretation. A character normally defends during their turn, so the status remains until their turn in the next round. If it is manually active before combat or applied during a surprise turn, the system clears it at the next tracked turn start, including the first turn of round 1. The GM can adjust the status for a different ruling.

## Overwhelmed

Apply **Overwhelmed** manually from the token HUD. The system applies -2 to initiative, action rolls, and shocking strike checks, and adds +1 against an overwhelmed target on weapon attacks, spread collateral, and thrown demolition blasts. The bonus is checked separately for each affected token; the system does not distinguish allies from enemies. Neither modifier changes damage.

At the start of an overwhelmed combatant's turn, the system subtracts 1 AP after the AP reset and clears the status. If it is applied during or after their turn, the roll modifiers apply immediately and the AP penalty waits until their next turn. If applied before their turn, including by another combatant earlier in round 1, it clears and costs 1 AP at that upcoming turn start. Turn-start automation requires a GM to be connected.

The rules do not explicitly settle how Overwhelmed works outside battle or when it was applied before combat. The system treats the first tracked combat turn as the next turn: the status affects initiative if it is still active when initiative is rolled, then costs 1 AP and clears at that turn's start. The same applies if it was inflicted during a surprise turn before round 1. Outside combat, the GM decides its duration and when to clear it manually.

For a persistent or multi-turn effect, the GM must track its duration and reapply the status manually after each turn starts if it continues. Resolve takedown-specific duration and roll exceptions manually.

Apply target bonuses on non-attack rolls manually. Arbitrary item formulas do not automatically apply the Overwhelmed roll penalty. Planted explosive detonations do not have a per-target detonation workflow; resolve them manually.

## Cinder and Force Barrier Rulings

The preview does not explicitly settle every interaction below. The system uses these interpretations; a GM may need to adjust HP, barrier HP, or statuses manually if the table rules differently.

1. **Initial hit and barrier:** Negative calculated weapon damage is floored at 0 before cinder is rolled. The system combines the 1d10 flame damage with weapon damage before the barrier absorbs damage. For example, 8 weapon damage plus 4 flame damage against a 10 HP barrier deals 2 HP damage. The initial flame roll appears in chat even if the barrier absorbs the full combined amount. It is already included in the applied damage; do not apply that roll separately.
2. **Burning:** If the combined hit deals no HP damage, it does not change burning, including burning already active. Otherwise an even initial flame roll leaves the target burning; an odd roll ends burning, including a previous cinder burn. This treats the burn as a single non-stacking status; whether a new odd roll ends an existing burn is a ruling.
3. **Shocking strikes and lethality:** With shocking-strike automation enabled, the combined damage remaining after the barrier is treated as one hit for shock. Cinder has no lethal rating of its own, but the system uses the weapon's lethal rating for that combined hit, so flame damage can help trigger weapon lethality. This is a table interpretation of how the separate ratings interact. If the barrier absorbs any damage, the attack loses lethality; the system also requires remaining damage to exceed the shock threshold and be at least twice Armor Defense to trigger a shock.
4. **Later turns:** Ongoing burning bypasses a recovered force barrier. Each turn-start roll applies its damage; an odd roll then ends burning. The bypass is a ruling because the preview does not explicitly describe a recovered barrier interacting with an existing burn.
5. **Spread:** Cinder and Anchor effects are not applied to spread collateral targets; Cryo's effect does apply. The system also excludes the Double Shot bonus from collateral damage when firing any special ammo. This interprets the preview's restriction on special ammo benefiting from Double Shot as applying to collateral too. Some other special-ammo interactions with spread still require manual resolution; see [known limitations](troubleshooting-and-known-limitations.md#rules-update-coverage-gaps-quick-reference).

## What You Must Set Manually

1. Tactical choices and target declarations.
2. Weapon modification selections and special ammo type before rolling (check your weapon items for these fields).
3. Any effects from non-automated modifications, special ammo, or traits.
4. Rule interpretations your table tracks manually.

Example: before using a weapon, open it to set or verify modifications and ammo if needed.

## Limitations and Not Implemented

1. Combat effects described in free-text traits or scenario rules are not auto-applied by chat cards (example: a narrative condition still needs manual application on the sheet).
2. Turn outcomes can require manual confirmation in chat and on sheet values (example: checking that the right target assumptions were used before applying results).
3. Turn-start force barrier refresh is conditional, not guaranteed every round (example: no refresh if force barrier value is 0 or recovery rate is 0).
4. Edge-case interactions need a GM ruling instead of a built-in resolution flow (example: unusual movement combined with blast overlap).
5. Force barrier overload and recharge-time tracking from the rules update must be tracked manually after collapse.
6. Advanced tactical actions from the rules kit (such as cover-fire style handling) do not have dedicated automation buttons and must be resolved manually.

## Troubleshooting

### Q: Force barrier did not change like I expected. What do I verify?

A: Verify force barrier values and armor setup first, including recovery-related fields.

### Q: Movement or range results look wrong. What should I check?

A: Verify token placement and confirm you are on the active scene.

### Q: Chat actions are missing. What usually causes this?

A: Check permissions and message visibility mode.

## Related Pages

1. [Making an Attack Roll](making-an-attack-roll.md)
2. [Virtual Grid Units and Combat Zones](virtual-grid-units-and-combat-zones.md)
3. [Resources and Derived Values](resources-and-derived-values.md)
4. [Demolition and Range-Based Actions](demolition-and-range-based-actions.md)
