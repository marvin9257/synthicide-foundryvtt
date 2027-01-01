const SYNTHICIDE = {};

// Centralized item type to icon mapping for default artwork
SYNTHICIDE.ICON_TYPE_MAP = {
  armor: 'armor.svg',
  artifact: 'artifact.svg',
  aspect: 'aspect.svg',
  bioclass: 'bioclass.svg',
  gear: 'gear.svg',
  implant: 'implant.svg',
  shield: 'shield.svg',
  trait: 'trait.svg',
  vehicleWeapon: 'vehicle_weapon.svg',
  weapon: {
    axe: 'axe.svg',
    blaster: 'blaster.svg',
    charge:'charge.svg',
    grenade: 'grenade.svg',
    hammer: 'hammer.svg',
    knife: 'knife.svg',
    martial: 'martial.svg',
    mine: 'mine.svg',
    pistol: 'pistol.svg',
    rifle: 'rifle.svg',
    shotgun: 'shotgun.svg',
    sword: 'sword.svg',
    default: 'weapon.svg',
  }
};

// Centralized shocking strike outcome constants and flavor keys
SYNTHICIDE.SHOCK_OUTCOMES = {
  LETHAL: 'lethal',
  SUCCESS: 'success',
  DEATH: 'death',
  MINUS_ONE: 'minusOne',
};

SYNTHICIDE.SHOCK_FLAVOR_KEYS = {
  [SYNTHICIDE.SHOCK_OUTCOMES.LETHAL]: 'SYNTHICIDE.Chat.Shock.LethalApplied',
  [SYNTHICIDE.SHOCK_OUTCOMES.SUCCESS]: 'SYNTHICIDE.Chat.Shock.Success',
  [SYNTHICIDE.SHOCK_OUTCOMES.DEATH]: 'SYNTHICIDE.Chat.Shock.FailureDeath',
  [SYNTHICIDE.SHOCK_OUTCOMES.MINUS_ONE]: 'SYNTHICIDE.Chat.Shock.FailureMinusOne',
};

SYNTHICIDE.SETUP_MODES = {
  NONE: 'none',
  AIM: 'aim',
  CRIT: 'crit',
};

SYNTHICIDE.SETUP_MODE_OPTIONS = [
  { value: SYNTHICIDE.SETUP_MODES.NONE, label: 'SYNTHICIDE.Roll.Dialog.SetupNone' },
  { value: SYNTHICIDE.SETUP_MODES.AIM, label: 'SYNTHICIDE.Roll.Dialog.SetupAim' },
  { value: SYNTHICIDE.SETUP_MODES.CRIT, label: 'SYNTHICIDE.Roll.Dialog.SetupCrit' },
];

// Shared dropdown options for bodyType and brainType
SYNTHICIDE.bodyBrainTypes = {
  Organic: 'SYNTHICIDE.Item.BodyType.Organic',
  Rigged: 'SYNTHICIDE.Item.BodyType.Rigged'
};

SYNTHICIDE.IMPLANT_LOCATIONS = {
  body: 'SYNTHICIDE.Item.Implant.Location.Body',
  head: 'SYNTHICIDE.Item.Implant.Location.Head'
};

SYNTHICIDE.IMPLANT_TYPES_BY_LOCATION = {
  body: {
    cyberLimbs: 'SYNTHICIDE.Item.Implant.Type.cyberLimbs',
    bionites: 'SYNTHICIDE.Item.Implant.Type.bionites',
    twitchMuscles: 'SYNTHICIDE.Item.Implant.Type.twitchMuscles',
    techHands: 'SYNTHICIDE.Item.Implant.Type.techHands',
    jumpJets: 'SYNTHICIDE.Item.Implant.Type.jumpJets',
    respirator: 'SYNTHICIDE.Item.Implant.Type.respirator',
    synthSkin: 'SYNTHICIDE.Item.Implant.Type.synthSkin',
    custom: 'SYNTHICIDE.Item.Implant.Type.custom'
  },
  head: {
    cyberSenses: 'SYNTHICIDE.Item.Implant.Type.cyberSenses',
    cortexPlug: 'SYNTHICIDE.Item.Implant.Type.cortexPlug',
    ventromedialImplant: 'SYNTHICIDE.Item.Implant.Type.ventromedialImplant',
    dataStores: 'SYNTHICIDE.Item.Implant.Type.dataStores',
    eideticMemoryCore: 'SYNTHICIDE.Item.Implant.Type.eideticMemoryCore',
    autoPilot: 'SYNTHICIDE.Item.Implant.Type.autoPilot',
    limbModule: 'SYNTHICIDE.Item.Implant.Type.limbModule',
    soulCage: 'SYNTHICIDE.Item.Implant.Type.soulCage',
    custom: 'SYNTHICIDE.Item.Implant.Type.custom'
  }
};

// Flattened convenience map for schema choices and generic lookups.
SYNTHICIDE.IMPLANT_TYPES = {
  ...SYNTHICIDE.IMPLANT_TYPES_BY_LOCATION.body,
  ...SYNTHICIDE.IMPLANT_TYPES_BY_LOCATION.head
};

SYNTHICIDE.IMPLANT_MODIFICATIONS = {
  cyberLimbs: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    exoLifts: 'SYNTHICIDE.Item.Implant.Modification.exoLifts',
    burnProtocol: 'SYNTHICIDE.Item.Implant.Modification.burnProtocol',
    extraArm: 'SYNTHICIDE.Item.Implant.Modification.extraArm',
    retractableItem: 'SYNTHICIDE.Item.Implant.Modification.retractableItem'
  },
  bionites: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    drugStorage: 'SYNTHICIDE.Item.Implant.Modification.drugStorage',
    recoveryFunctions: 'SYNTHICIDE.Item.Implant.Modification.recoveryFunctions',
    cellularStacking: 'SYNTHICIDE.Item.Implant.Modification.cellularStacking'
  },
  twitchMuscles: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    reflexTraining: 'SYNTHICIDE.Item.Implant.Modification.reflexTraining',
    catfootProgram: 'SYNTHICIDE.Item.Implant.Modification.catfootProgram',
    extendedGait: 'SYNTHICIDE.Item.Implant.Modification.extendedGait'
  },
  techHands: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    geckoGrip: 'SYNTHICIDE.Item.Implant.Modification.geckoGrip',
    retractableBlades: 'SYNTHICIDE.Item.Implant.Modification.retractableBlades',
    fingerTools: 'SYNTHICIDE.Item.Implant.Modification.fingerTools'
  },
  jumpJets: {
    accelerated: 'SYNTHICIDE.Item.Implant.Modification.accelerated',
    retractable: 'SYNTHICIDE.Item.Implant.Modification.retractable',
    tacticalSpeed: 'SYNTHICIDE.Item.Implant.Modification.tacticalSpeed'
  },
  respirator: {
    vacuumReady: 'SYNTHICIDE.Item.Implant.Modification.vacuumReady',
    oxygenPod: 'SYNTHICIDE.Item.Implant.Modification.oxygenPod',
    ingestionFilter: 'SYNTHICIDE.Item.Implant.Modification.ingestionFilter',
    nutritionAmplifier: 'SYNTHICIDE.Item.Implant.Modification.nutritionAmplifier'
  },
  synthSkin: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    morphSkin: 'SYNTHICIDE.Item.Implant.Modification.morphSkin',
    stealthSkin: 'SYNTHICIDE.Item.Implant.Modification.stealthSkin'
  },
  cyberSenses: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    distanceHearing: 'SYNTHICIDE.Item.Implant.Modification.distanceHearing',
    zoom: 'SYNTHICIDE.Item.Implant.Modification.zoom',
    nightvision: 'SYNTHICIDE.Item.Implant.Modification.nightvision',
    scanningVision: 'SYNTHICIDE.Item.Implant.Modification.scanningVision',
    gunLink: 'SYNTHICIDE.Item.Implant.Modification.gunLink',
    psychovision: 'SYNTHICIDE.Item.Implant.Modification.psychovision',
    proximityAlarm: 'SYNTHICIDE.Item.Implant.Modification.proximityAlarm'
  },
  cortexPlug: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    deadface: 'SYNTHICIDE.Item.Implant.Modification.deadface',
    psychocortex: 'SYNTHICIDE.Item.Implant.Modification.psychocortex'
  },
  ventromedialImplant: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    mindshield: 'SYNTHICIDE.Item.Implant.Modification.mindshield',
    psychonautalis: 'SYNTHICIDE.Item.Implant.Modification.psychonautalis'
  },
  dataStores: {
    enhanced: 'SYNTHICIDE.Item.Implant.Modification.enhanced',
    superior: 'SYNTHICIDE.Item.Implant.Modification.superior',
    complexStorage: 'SYNTHICIDE.Item.Implant.Modification.complexStorage',
    computerInterface: 'SYNTHICIDE.Item.Implant.Modification.computerInterface',
    skullPhone: 'SYNTHICIDE.Item.Implant.Modification.skullPhone'
  },
  eideticMemoryCore: {
    mentalProjection: 'SYNTHICIDE.Item.Implant.Modification.mentalProjection',
    monkeyProtocol: 'SYNTHICIDE.Item.Implant.Modification.monkeyProtocol'
  },
  autoPilot: {
    complexProcedure: 'SYNTHICIDE.Item.Implant.Modification.complexProcedure'
  },
  limbModule: {
    advancedControl: 'SYNTHICIDE.Item.Implant.Modification.advancedControl',
    furyProtocol: 'SYNTHICIDE.Item.Implant.Modification.furyProtocol'
  },
  soulCage: {
    acceptanceMeditations: 'SYNTHICIDE.Item.Implant.Modification.acceptanceMeditations',
    darkSwitch: 'SYNTHICIDE.Item.Implant.Modification.darkSwitch'
  },
  custom: {}
};

SYNTHICIDE.ALL_IMPLANT_MOD_KEYS = [
  ...new Set(
    Object.values(SYNTHICIDE.IMPLANT_MODIFICATIONS)
      .flatMap((modsByType) => Object.keys(modsByType ?? {}))
  )
];

// Centralized debug flags for system modules
SYNTHICIDE.debug = {
  /** Enable detailed bioclass application debugging in Item-Bioclass */
  synthicideBioclass: false,
  // Add more debug flags as needed
};

// Settings constants
SYNTHICIDE.SHEET_STYLE_SETTING_KEY = 'sheetStyleMode';
SYNTHICIDE.SHARPER_ATTRIBUTES_LAYOUT_KEY = 'sharperAttributesLayout';
SYNTHICIDE.DEFAULT_TARGET_ARMOR_KEY = 'defaultTargetArmor';
SYNTHICIDE.SHEET_STYLE_CLASSIC = 'classic';
SYNTHICIDE.SHEET_STYLE_BOLD = 'rulebookBold';
SYNTHICIDE.SHEET_STYLE_CYBERPUNK = 'cyberpunk';
SYNTHICIDE.USE_SHOCKING_STRIKE_KEY = 'useShockingStrike';
SYNTHICIDE.SYNTHICIDE_STATUSES_ONLY_KEY = 'synthicideStatusesOnly';

// Virtual Grid Movement Setting Key
SYNTHICIDE.VIRTUAL_GRID_MOVEMENT_KEY = 'virtualGridMovement';
SYNTHICIDE.DEMOLITION_AUTO_SCATTER_KEY = 'demolitionAutoScatter';
SYNTHICIDE.VIRTUAL_GRID_COLOR_KEY = 'virtualGridColor';

/**
 * The set of Attribute Scores used within the system.
 * @type {Object}
 */

SYNTHICIDE.attributes = {
  awareness: 'SYNTHICIDE.Attribute.Awareness.long',
  combat: 'SYNTHICIDE.Attribute.Combat.long',
  toughness: 'SYNTHICIDE.Attribute.Toughness.long',
  influence: 'SYNTHICIDE.Attribute.Influence.long',
  operation: 'SYNTHICIDE.Attribute.Operation.long',
  nerve: 'SYNTHICIDE.Attribute.Nerve.long',
  speed: 'SYNTHICIDE.Attribute.Speed.long',
};

/**
 * Localizable display keys for modifier target choices.
 * Keys are the canonical target paths used in schemas (e.g. "attributes.awareness.modifier").
 * Values are translation keys found in lang/en.json under SYNTHICIDE.Item.ModifierTargets.
 */
SYNTHICIDE.MODIFIER_TARGETS = {
  // Attributes (modifier slots only)
  'system.attributes.awareness.modifier': 'SYNTHICIDE.Item.ModifierTargets.attributes_awareness_modifier',
  'system.attributes.combat.modifier': 'SYNTHICIDE.Item.ModifierTargets.attributes_combat_modifier',
  'system.attributes.toughness.modifier': 'SYNTHICIDE.Item.ModifierTargets.attributes_toughness_modifier',
  'system.attributes.influence.modifier': 'SYNTHICIDE.Item.ModifierTargets.attributes_influence_modifier',
  'system.attributes.operation.modifier': 'SYNTHICIDE.Item.ModifierTargets.attributes_operation_modifier',
  'system.attributes.nerve.modifier': 'SYNTHICIDE.Item.ModifierTargets.attributes_nerve_modifier',
  'system.attributes.speed.modifier': 'SYNTHICIDE.Item.ModifierTargets.attributes_speed_modifier',

  // Derived values
  'system.hitPoints.modifier': 'SYNTHICIDE.Item.ModifierTargets.hitPoints_modifier',
  'system.armorDefense.modifier': 'SYNTHICIDE.Item.ModifierTargets.armorDefense_modifier',
  'system.toughnessDefense.modifier': 'SYNTHICIDE.Item.ModifierTargets.toughnessDefense_modifier',
  'system.nerveDefense.modifier': 'SYNTHICIDE.Item.ModifierTargets.nerveDefense_modifier',
  'system.battleReflex.modifier': 'SYNTHICIDE.Item.ModifierTargets.battleReflex_modifier',
  'system.actionPoints.modifier': 'SYNTHICIDE.Item.ModifierTargets.actionPoints_modifier',
  'system.shockThreshold.modifier': 'SYNTHICIDE.Item.ModifierTargets.shockThreshold_modifier',

  // Flags (removed: flags are not exposed as modifier targets)
};

// NOTE: modifier stacking behavior was removed as part of the
// modifiers UI/refactor. Keep `SYNTHICIDE.MODIFIER_TARGETS` intact
// (it's used by ActiveEffect UI) but do not expose a stacking constant.

/**
 * The set of Attribute Scores abbreviations used within the system.
 * @type {Object}
 */
SYNTHICIDE.attributeAbbreviations = {
  awareness: 'SYNTHICIDE.Attribute.Awareness.abbr',
  combat: 'SYNTHICIDE.Attribute.Combat.abbr',
  toughness: 'SYNTHICIDE.Attribute.Toughness.abbr',
  influence: 'SYNTHICIDE.Attribute.Influence.abbr',
  operation: 'SYNTHICIDE.Attribute.Operation.abbr',
  nerve: 'SYNTHICIDE.Attribute.Nerve.abbr',
  speed: 'SYNTHICIDE.Attribute.Speed.abbr',
};

/**
 * Centralized roll difficulty and sucess levels used by action-roll workflows.
 * @type {Object}
 */
SYNTHICIDE.rolls = {
  challengeDifficulties: [
    { value: 3, label: 'SYNTHICIDE.Roll.Difficulty.Easy' },
    { value: 6, label: 'SYNTHICIDE.Roll.Difficulty.Standard' },
    { value: 9, label: 'SYNTHICIDE.Roll.Difficulty.Difficult' },
    { value: 12, label: 'SYNTHICIDE.Roll.Difficulty.Challenging' },
    { value: 15, label: 'SYNTHICIDE.Roll.Difficulty.Fantastic' },
    { value: 21, label: 'SYNTHICIDE.Roll.Difficulty.Epic' },
    { value: 27, label: 'SYNTHICIDE.Roll.Difficulty.Legendary' },
  ],
  degreeBands: [
    { min: 10, label: 'SYNTHICIDE.Roll.Degree.Superb' },
    { min: 5, label: 'SYNTHICIDE.Roll.Degree.Excellent' },
    { min: 0, label: 'SYNTHICIDE.Roll.Degree.Standard' },
    { min: Number.NEGATIVE_INFINITY, label: 'SYNTHICIDE.Roll.Degree.Failure' },
  ],
};

/**
 * Trait type choices for items.  We store an object mapping the type
 * key to the corresponding localization key.  This lets callers simply
 * iterate the entries or derive the list of valid types with
 * `Object.keys(SYNTHICIDE.traitTypes)` when constructing schemas.
 * `spell` remains as a valid trait subtype (spells are represented as traits).
 * @type {Object}
 */
SYNTHICIDE.traitTypes = {
  aspect: 'SYNTHICIDE.Item.Trait.Types.aspect',
  bioclass: 'SYNTHICIDE.Item.Trait.Types.bioclass',
  battlePower: 'SYNTHICIDE.Item.Trait.Types.battlePower',
  knowledgeArea: 'SYNTHICIDE.Item.Trait.Types.knowledgeArea',
  psychicPower: 'SYNTHICIDE.Item.Trait.Types.psychicPower',
  tacticalPower: 'SYNTHICIDE.Item.Trait.Types.tacticalPower',
  mutation: 'SYNTHICIDE.Item.Trait.Types.mutation',
  generalTalent: 'SYNTHICIDE.Item.Trait.Types.generalTalent',
  naturalTalent: 'SYNTHICIDE.Item.Trait.Types.naturalTalent',
  weaponProficiency: 'SYNTHICIDE.Item.Trait.Types.weaponProficiency',
  spell: 'SYNTHICIDE.Item.Trait.Types.spell'
};

// Legacy values remain schema-valid long enough for world migrations to run.
SYNTHICIDE.legacyTraitTypes = ['battlePowers', 'knowledgeAreas'];

/**
 * Weapon specialization/proficiency keys for trait items.
 * Values are localization keys used in select fields.
 * @type {Object}
 */
SYNTHICIDE.WEAPON_SPECIALIZATIONS = {
  axe: 'SYNTHICIDE.Item.WeaponProficiency.Axe',
  demolitions: 'SYNTHICIDE.Item.WeaponProficiency.Demolitions',
  hammer: 'SYNTHICIDE.Item.WeaponProficiency.Hammer',
  knife: 'SYNTHICIDE.Item.WeaponProficiency.Knife',
  martial: 'SYNTHICIDE.Item.WeaponProficiency.Martial',
  pistol: 'SYNTHICIDE.Item.WeaponProficiency.Pistol',
  primitive: 'SYNTHICIDE.Item.WeaponProficiency.Primitive',
  rifle: 'SYNTHICIDE.Item.WeaponProficiency.Rifle',
  shotgun: 'SYNTHICIDE.Item.WeaponProficiency.Shotgun',
  sword: 'SYNTHICIDE.Item.WeaponProficiency.Sword'
};

/**
 * MVP-only numeric proficiency effects by tier.
 * Tier keys mirror milestone trait levels (1, 4, 7).
 */
SYNTHICIDE.WEAPON_PROFICIENCY_MVP_BONUSES = {
  axe: {
    1: { damageBonus: 1, lethalBonus: 0, shockRdBonus: 2 },
    4: { damageBonus: 2, lethalBonus: 1, shockRdBonus: 2 },
    7: { damageBonus: 3, lethalBonus: 2, shockRdBonus: 4 },
  },
  demolitions: {
    1: { demolitionThrow: 2, demolitionPlacement: 5 },
    4: { demolitionThrow: 2, demolitionPlacement: 8 },
    7: { demolitionThrow: 2, demolitionPlacement: 8 },
  },
  hammer: {
    1: { attackBonus: 0, damageBonus: 2, lethalBonus: 0 },
    4: { attackBonus: 0, damageBonus: 4, lethalBonus: 0 },
    7: { attackBonus: 1, damageBonus: 7, lethalBonus: 0 },
  },
  knife: {
    1: { attackBonus: 0, damageBonus: 2, lethalBonus: 0 },
    4: { attackBonus: 0, damageBonus: 4, lethalBonus: 0 },
    7: { attackBonus: 1, damageBonus: 6, lethalBonus: 0 },
  },
  martial: {
    1: { attackBonus: 0, damageBonus: 2, lethalBonus: 0 },
    4: { attackBonus: 0, damageBonus: 3, lethalBonus: 0 },
    7: { attackBonus: 1, damageBonus: 5, lethalBonus: 0 },
  },
  pistol: {
    1: { attackBonus: 1, damageBonus: 0, lethalBonus: 0 },
    4: { attackBonus: 2, damageBonus: 0, lethalBonus: 0 },
    7: { attackBonus: 3, damageBonus: 0, lethalBonus: 0 },
  },
  primitive: {
    1: { primitiveRangedAttack: 1, primitiveMeleeAttack: 0, primitiveMeleeDamage: 2 },
    4: { primitiveRangedAttack: 2, primitiveMeleeAttack: 0, primitiveMeleeDamage: 3 },
    7: { primitiveRangedAttack: 3, primitiveMeleeAttack: 1, primitiveMeleeDamage: 5 },
  },
  rifle: {
    1: { attackBonus: 0, damageBonus: 0, lethalBonus: 0 },
    4: { attackBonus: 0, damageBonus: 0, lethalBonus: 0 },
    7: { attackBonus: 0, damageBonus: 0, lethalBonus: 0 },
  },
  shotgun: {
    1: { attackBonus: 1, damageBonus: 0, lethalBonus: 0 },
    4: { attackBonus: 2, damageBonus: 0, lethalBonus: 0 },
    7: { attackBonus: 3, damageBonus: 0, lethalBonus: 0 },
  },
  sword: {
    1: { attackBonus: 1, damageBonus: 0, lethalBonus: 0 },
    4: { attackBonus: 2, damageBonus: 0, lethalBonus: 0 },
    7: { attackBonus: 3, damageBonus: 0, lethalBonus: 0 },
  },
};

/**
 * Motivation choices for actors, referencing localization keys.
 * @type {Object}
 */
SYNTHICIDE.motivations = {
  proveStrength: {
    label: 'SYNTHICIDE.Actor.Motivation.proveStrength.label',
    behavior: 'SYNTHICIDE.Actor.Motivation.proveStrength.behavior',
  },
  spreadWisdom: {
    label: 'SYNTHICIDE.Actor.Motivation.spreadWisdom.label',
    behavior: 'SYNTHICIDE.Actor.Motivation.spreadWisdom.behavior',
  },
  forgiveness: {
    label: 'SYNTHICIDE.Actor.Motivation.forgiveness.label',
    behavior: 'SYNTHICIDE.Actor.Motivation.forgiveness.behavior',
  },
  getEven: {
    label: 'SYNTHICIDE.Actor.Motivation.getEven.label',
    behavior: 'SYNTHICIDE.Actor.Motivation.getEven.behavior',
  },
  makeFriends: {
    label: 'SYNTHICIDE.Actor.Motivation.makeFriends.label',
    behavior: 'SYNTHICIDE.Actor.Motivation.makeFriends.behavior',
  },
  knowUniverse: {
    label: 'SYNTHICIDE.Actor.Motivation.knowUniverse.label',
    behavior: 'SYNTHICIDE.Actor.Motivation.knowUniverse.behavior',
  },
  liveFast: {
    label: 'SYNTHICIDE.Actor.Motivation.liveFast.label',
    behavior: 'SYNTHICIDE.Actor.Motivation.liveFast.behavior',
  },
};

/**
 * Constants for validating data.
 */
//Alowed Trait levels
SYNTHICIDE.ALLOWED_TRAIT_LEVELS = [1, 4, 7];
//items that have quantity, weight and could be equipped
SYNTHICIDE.GEAR_TYPES = ["gear", "armor", "shield", "weapon", "implant", "drugs", "artifact"];
SYNTHICIDE.EQUIPABLE = ["armor", "shield", "weapon", "implant"];
SYNTHICIDE.EXCLUSIVE_EQUIP_TYPES = ["armor", "shield"];

/**
 * Weapon Constants
 */
SYNTHICIDE.WEAPON_CLASSES = {
  melee: "SYNTHICIDE.Item.Weapon.Melee.label",
  ranged: "SYNTHICIDE.Item.Weapon.Ranged.label",
  demolition: "SYNTHICIDE.Item.Weapon.Demolition.label"
};

SYNTHICIDE.WEAPON_TYPES = {
  melee: {
    axe: "SYNTHICIDE.Item.Weapon.Melee.Axe",
    hammer: "SYNTHICIDE.Item.Weapon.Melee.Hammer",
    knife: "SYNTHICIDE.Item.Weapon.Melee.Knife",
    martial: "SYNTHICIDE.Item.Weapon.Melee.Martial",
    sword: "SYNTHICIDE.Item.Weapon.Melee.Sword"
  },
  ranged: {
    pistol: "SYNTHICIDE.Item.Weapon.Ranged.Pistol",
    rifle: "SYNTHICIDE.Item.Weapon.Ranged.Rifle",
    shotgun: "SYNTHICIDE.Item.Weapon.Ranged.Shotgun",
    "blaster": "SYNTHICIDE.Item.Weapon.Ranged.Blaster"
  },
  demolition: {
    grenade: "SYNTHICIDE.Item.Weapon.Demolition.Grenade",
    mine: "SYNTHICIDE.Item.Weapon.Demolition.Mine",
    charge: "SYNTHICIDE.Item.Weapon.Demolition.Charge"
  }
};

/**
 * Rules-family mapping for weapon types where multiple display types
 * intentionally share the same rules behavior.
 */
SYNTHICIDE.WEAPON_TYPE_RULE_FAMILY = {
  axe: 'axe',
  hammer: 'hammer',
  knife: 'knife',
  martial: 'martial',
  sword: 'sword',
  pistol: 'pistol',
  rifle: 'rifle',
  shotgun: 'shotgun',
  blaster: 'shotgun',
  grenade: 'grenade',
  mine: 'mine',
  charge: 'charge'
};

/**
 * Weapon proficiency mapping keyed by weapon type.
 * This allows distinct types (e.g. blaster) to inherit a shared proficiency.
 */
SYNTHICIDE.WEAPON_TYPE_PROFICIENCY_KEY = {
  axe: 'axe',
  hammer: 'hammer',
  knife: 'knife',
  martial: 'martial',
  sword: 'sword',
  pistol: 'pistol',
  rifle: 'rifle',
  shotgun: 'shotgun',
  blaster: 'shotgun',
  grenade: 'demolitions',
  mine: 'demolitions',
  charge: 'demolitions'
};

SYNTHICIDE.WEAPON_FEATURES = {
  melee: {
    twoHanded: "SYNTHICIDE.Item.Weapon.Melee.Feature.TwoHanded",
    primitive: "SYNTHICIDE.Item.Weapon.Melee.Feature.Primitive",
    counter: "SYNTHICIDE.Item.Weapon.Melee.Feature.Counter",
    guard: "SYNTHICIDE.Item.Weapon.Melee.Feature.Guard",
    arc: "SYNTHICIDE.Item.Weapon.Melee.Feature.Arc"
  },
  ranged: {
    twoHanded: "SYNTHICIDE.Item.Weapon.Ranged.Feature.TwoHanded",
    primitive: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Primitive",
    fossil: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Fossil",
    retroFit: "SYNTHICIDE.Item.Weapon.Ranged.Feature.RetroFit",
    close: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Close",
    guard: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Guard",
    slow1: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Slow1",
    slow2: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Slow2",
    spread: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Spread",
    arc: "SYNTHICIDE.Item.Weapon.Ranged.Feature.Arc",
    beamWaveHellfire: "SYNTHICIDE.Item.Weapon.Ranged.Feature.BeamWaveHellfire"
  },
  demolition: {
    twoHanded: "SYNTHICIDE.Item.Weapon.Demolition.Feature.TwoHanded",
    blast3: "SYNTHICIDE.Item.Weapon.Demolition.Feature.Blast3",
    blast5: "SYNTHICIDE.Item.Weapon.Demolition.Feature.Blast5",
    stun: "SYNTHICIDE.Item.Weapon.Demolition.Feature.Stun",
    plant8: "SYNTHICIDE.Item.Weapon.Demolition.Feature.Plant8",
    plant12: "SYNTHICIDE.Item.Weapon.Demolition.Feature.Plant12"
  }
};
SYNTHICIDE.WEAPON_MODIFICATIONS = {
  melee: {
    none: "SYNTHICIDE.Item.Weapon.Melee.Modification.None",
    expertCrafting1: "SYNTHICIDE.Item.Weapon.Melee.Modification.ExpertCrafting1",
    expertCrafting2: "SYNTHICIDE.Item.Weapon.Melee.Modification.ExpertCrafting2",
    expertCrafting3: "SYNTHICIDE.Item.Weapon.Melee.Modification.ExpertCrafting3",
    battleAssist1: "SYNTHICIDE.Item.Weapon.Melee.Modification.BattleAssist1",
    battleAssist2: "SYNTHICIDE.Item.Weapon.Melee.Modification.BattleAssist2",
    battleAssist3: "SYNTHICIDE.Item.Weapon.Melee.Modification.BattleAssist3",
    miniaturized: "SYNTHICIDE.Item.Weapon.Melee.Modification.Miniaturized",
    baneTuneOrganics: "SYNTHICIDE.Item.Weapon.Melee.Modification.BaneTuneOrganics",
    baneTuneSynthetics: "SYNTHICIDE.Item.Weapon.Melee.Modification.BaneTuneSynthetics",
    reach: "SYNTHICIDE.Item.Weapon.Melee.Modification.Reach",
    telescoping: "SYNTHICIDE.Item.Weapon.Melee.Modification.Telescoping",
    enhancedAlloy: "SYNTHICIDE.Item.Weapon.Melee.Modification.EnhancedAlloy",
    poisonReservoir: "SYNTHICIDE.Item.Weapon.Melee.Modification.PoisonReservoir"
  },
  ranged: {
    none: "SYNTHICIDE.Item.Weapon.Ranged.Modification.None",
    longRange: "SYNTHICIDE.Item.Weapon.Ranged.Modification.LongRange",
    expertCrafting1: "SYNTHICIDE.Item.Weapon.Ranged.Modification.ExpertCrafting1",
    expertCrafting2: "SYNTHICIDE.Item.Weapon.Ranged.Modification.ExpertCrafting2",
    expertCrafting3: "SYNTHICIDE.Item.Weapon.Ranged.Modification.ExpertCrafting3",
    snubNose: "SYNTHICIDE.Item.Weapon.Ranged.Modification.SnubNose",
    fullAuto: "SYNTHICIDE.Item.Weapon.Ranged.Modification.FullAuto",
    silencing: "SYNTHICIDE.Item.Weapon.Ranged.Modification.Silencing",
    battleAssist1: "SYNTHICIDE.Item.Weapon.Ranged.Modification.BattleAssist1",
    battleAssist2: "SYNTHICIDE.Item.Weapon.Ranged.Modification.BattleAssist2",
    battleAssist3: "SYNTHICIDE.Item.Weapon.Ranged.Modification.BattleAssist3",
    miniaturized: "SYNTHICIDE.Item.Weapon.Ranged.Modification.Miniaturized",
    baneTuneOrganics: "SYNTHICIDE.Item.Weapon.Ranged.Modification.BaneTuneOrganics",
    baneTuneSynthetics: "SYNTHICIDE.Item.Weapon.Ranged.Modification.BaneTuneSynthetics",
    scanningScope: "SYNTHICIDE.Item.Weapon.Ranged.Modification.ScanningScope",
    highPowered: "SYNTHICIDE.Item.Weapon.Ranged.Modification.HighPowered",
    slugShot: "SYNTHICIDE.Item.Weapon.Ranged.Modification.SlugShot",
    doubleShot: "SYNTHICIDE.Item.Weapon.Ranged.Modification.DoubleShot",
    rapidReload: "SYNTHICIDE.Item.Weapon.Ranged.Modification.RapidReload"
  },
  demolition: {
    none: "SYNTHICIDE.Item.Weapon.Demolition.Modification.None"
  }
};

SYNTHICIDE.ARC_BONUS = 2; // Flat bonus applied to attacks with the Arc feature

SYNTHICIDE.DEFEND = {
  STATUS: 'defending',
  AD_BONUS: 1,
};

SYNTHICIDE.OVERWHELMED = {
  STATUS: 'overwhelmed',
  ROLL_PENALTY: -2,
  TARGET_BONUS: 1,
  AP_PENALTY: -1,
};

SYNTHICIDE.WEAPON_AMMO = {
  none: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.None",
  cryo: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Cryo",
  cinder: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Cinder",
  knockBack: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.KnockBack",
  homing: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Homing",
  poison: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Poison",
  powerWounding: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.PowerWounding",
  flash: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Flash",
  anchor: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Anchor",
  bouncing: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Bouncing",
  //stun: "SYNTHICIDE.Item.Weapon.Ranged.Ammo.Stun"
};

SYNTHICIDE.ARMOR_MODIFICATIONS = {
  none: "SYNTHICIDE.Item.Armor.Modification.None",
  endoPlating1: "SYNTHICIDE.Item.Armor.Modification.EndoPlating1",
  endoPlating2: "SYNTHICIDE.Item.Armor.Modification.EndoPlating2",
  endoPlating3: "SYNTHICIDE.Item.Armor.Modification.EndoPlating3",
  lighterMaterials: "SYNTHICIDE.Item.Armor.Modification.LighterMaterials",
  psychicInsulator: "SYNTHICIDE.Item.Armor.Modification.PsychicInsulator",
  superiorCrafting1: "SYNTHICIDE.Item.Armor.Modification.SuperiorCrafting1",
  superiorCrafting2: "SYNTHICIDE.Item.Armor.Modification.SuperiorCrafting2",
  reinforcedHelmet: "SYNTHICIDE.Item.Armor.Modification.ReinforcedHelmet",
  slick: "SYNTHICIDE.Item.Armor.Modification.Slick",
  radiative: "SYNTHICIDE.Item.Armor.Modification.Radiative",
  reactiveCamo: "SYNTHICIDE.Item.Armor.Modification.ReactiveCamo",
  calling: "SYNTHICIDE.Item.Armor.Modification.Calling"
}

SYNTHICIDE.SHIELD_MODIFICATIONS = {
  none: "SYNTHICIDE.Item.Shield.Modification.None",
  weaponRest: "SYNTHICIDE.Item.Shield.Modification.WeaponRest",
  shocking: "SYNTHICIDE.Item.Shield.Modification.Shocking",
  radiodynamic: "SYNTHICIDE.Item.Shield.Modification.Radiodynamic",
  gravatic: "SYNTHICIDE.Item.Shield.Modification.Gravatic"
}

/**
 * The valid target Area Types in the game system.
 */
SYNTHICIDE.AREA_TARGET_TYPES = {
  none: {
    label: "SYNTHICIDE.Target.None",
    template: ""
  },
  radius: {
    label: "SYNTHICIDE.Target.Radius",
    template: "circle"
  },
  sphere: {
    label: "SYNTHICIDE.Target.Sphere",
    template: "circle"
  },
  cylinder: {
    label: "SYNTHICIDE.Target.Cylinder",
    template: "circle"
  },
  cone: {
    label: "SYNTHICIDE.Target.Cone",
    template: "cone"
  },
  square: {
    label: "SYNTHICIDE.Target.Square",
    template: "rect"
  },
  cube: {
    label: "SYNTHICIDE.Target.Cube",
    template: "rect"
  },
  line: {
    label: "SYNTHICIDE.Target.Line",
    template: "ray"
  },
  wall: {
    label: "SYNTHICIDE.Target.Wall",
    template: "ray"
  }
};

SYNTHICIDE.npc = {
  roles: {
    fastTalker: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.fastTalker.Label',
      strong: 'influence',
      good: ['awareness', 'operation'],
      weak: 'toughness',
      power: 'SYNTHICIDE.Actor.NPC.Roles.fastTalker.Power',
    },
    guardian: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.guardian.Label',
      strong: 'awareness',
      good: ['combat', 'nerve'],
      weak: 'influence',
      power: 'SYNTHICIDE.Actor.NPC.Roles.guardian.Power',
    },
    killer: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.killer.Label',
      strong: 'combat',
      good: ['toughness', 'nerve'],
      weak: 'operation',
      power: 'SYNTHICIDE.Actor.NPC.Roles.killer.Power',
    },
    professional: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.professional.Label',
      strong: 'operation',
      good: ['awareness', 'nerve'],
      weak: 'combat',
      power: 'SYNTHICIDE.Actor.NPC.Roles.professional.Power',
    },
    psycherManifestor: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.psycherManifestor.Label',
      strong: 'nerve',
      good: ['awareness', 'influence'],
      weak: 'operation',
      power: 'SYNTHICIDE.Actor.NPC.Roles.psycherManifestor.Power',
    },
    psycherProjector: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.psycherProjector.Label',
      strong: 'influence',
      good: ['awareness', 'nerve'],
      weak: 'combat',
      power: 'SYNTHICIDE.Actor.NPC.Roles.psycherProjector.Power',
    },
    psycherRevelator: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.psycherRevelator.Label',
      strong: 'influence',
      good: ['influence', 'nerve'],
      weak: 'toughness',
      power: 'SYNTHICIDE.Actor.NPC.Roles.psycherRevelator.Power',
    },
    sneak: {
      label: 'SYNTHICIDE.Actor.NPC.Roles.sneak.Label',
      strong: 'speed',
      good: ['awareness', 'influence'],
      weak: 'nerve',
      power: 'SYNTHICIDE.Actor.NPC.Roles.sneak.Power',
    },
  },
  wealthTiers: {
    savage: { label: 'SYNTHICIDE.Actor.NPC.Wealth.savage' },
    destitute: { label: 'SYNTHICIDE.Actor.NPC.Wealth.destitute' },
    crook: { label: 'SYNTHICIDE.Actor.NPC.Wealth.crook' },
    established: { label: 'SYNTHICIDE.Actor.NPC.Wealth.established' },
    wealthy: { label: 'SYNTHICIDE.Actor.NPC.Wealth.wealthy' },
    rareAnimal: { label: 'SYNTHICIDE.Actor.NPC.Wealth.rareAnimal' },
    synthetic: { label: 'SYNTHICIDE.Actor.NPC.Wealth.synthetic' },
    priest: { label: 'SYNTHICIDE.Actor.NPC.Wealth.priest' },
  },
};

SYNTHICIDE.shipFlavors = {
  origins: {
    none: 'SYNTHICIDE.Vehicle.ShipFlavors.none',
    hardEarned: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.hardEarned',
    stolen: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.stolen',
    borrowed: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.borrowed',
    salvaged: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.salvaged',
    discovered: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.discovered',
    inherited: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.inherited',
    experimental: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.experimental',
    customMade: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.customMade',
    paidCompanions: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.paidCompanions',
    churchAffiliation: 'SYNTHICIDE.Vehicle.ShipFlavors.Origins.churchAffiliation',
    other: 'SYNTHICIDE.Vehicle.ShipFlavors.other'
  },
  appearance: {
    none: 'SYNTHICIDE.Vehicle.ShipFlavors.none',
    boring: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.boring',
    overdone: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.overdone',
    cruddy: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.cruddy',
    sleak: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.sleak',
    fearsome: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.fearsome',
    ancient: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.ancient',
    churchSurplus: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.churchSurplus',
    workhorse: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.workhorse',
    plainUgly: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.plainUgly',
    gadgetHeavy: 'SYNTHICIDE.Vehicle.ShipFlavors.Appearance.gadgetHeavy',
    other: 'SYNTHICIDE.Vehicle.ShipFlavors.other'
  },
  flaws: {
    none: 'SYNTHICIDE.Vehicle.ShipFlavors.none',
    awfulNoise: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.awfulNoise',
    visibleExhaust: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.visibleExhaust',
    sluggish: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.sluggish',
    electroInterference: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.electroInterference',
    badAir: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.badAir',
    thermalError: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.thermalError',
    toxicResidue: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.toxicResidue',
    vermin: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.vermin',
    brittleFrame: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.brittleFrame',
    trulyAwful: 'SYNTHICIDE.Vehicle.ShipFlavors.Flaws.trulyAwful',
    other: 'SYNTHICIDE.Vehicle.ShipFlavors.other'
  },
  mysteries: {
    none: 'SYNTHICIDE.Vehicle.ShipFlavors.none',
    impossibleJumps: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.impossibleJumps',
    follower: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.follower',
    crypts: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.crypts',
    mindOfItsOwn: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.mindOfItsOwn',
    voices: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.voices',
    madWriting: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.madWriting',
    sharedDreams: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.sharedDreams',
    apparition: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.apparition',
    spectralShifts: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.spectralShifts',
    sharedMemory: 'SYNTHICIDE.Vehicle.ShipFlavors.Mysteries.sharedMemory',
    other: 'SYNTHICIDE.Vehicle.ShipFlavors.other'
  },
  upgrades: {
    none: 'SYNTHICIDE.Vehicle.ShipFlavors.none',
    hotSensors: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.hotSensors',
    efficient: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.efficient',
    magneticDefense: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.magneticDefense',
    extraArmor: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.extraArmor',
    extraEngines: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.extraEngines',
    crashAlert: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.crashAlert',
    extraStorage: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.extraStorage',
    toughLocks: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.toughLocks',
    secureSoftware: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.secureSoftware',
    highGrade: 'SYNTHICIDE.Vehicle.ShipFlavors.Upgrades.highGrade',
    other: 'SYNTHICIDE.Vehicle.ShipFlavors.other'
  }
};

SYNTHICIDE.vehicleCustomizations = {
  ship: {
    engineAmp: 'SYNTHICIDE.Vehicle.Customizations.engineAmp',
    crashDampeners: 'SYNTHICIDE.Vehicle.Customizations.crashDampeners',
    extendedLivingQuarters: 'SYNTHICIDE.Vehicle.Customizations.extendedLivingQuarters',
    combatPlating: 'SYNTHICIDE.Vehicle.Customizations.combatPlating',
    secretCompartment: 'SYNTHICIDE.Vehicle.Customizations.secretCompartment',
    antiSniff: 'SYNTHICIDE.Vehicle.Customizations.antiSniff',
    grappler: 'SYNTHICIDE.Vehicle.Customizations.grappler',
    crusher: 'SYNTHICIDE.Vehicle.Customizations.crusher',
    other: 'SYNTHICIDE.Vehicle.ShipFlavors.other'
  },
  planetary: {
    engineAmp: 'SYNTHICIDE.Vehicle.Customizations.engineAmp',
    extraSeating: 'SYNTHICIDE.Vehicle.Customizations.extraSeating',
    combatPlating: 'SYNTHICIDE.Vehicle.Customizations.combatPlating',
    secretCompartment: 'SYNTHICIDE.Vehicle.Customizations.secretCompartment',
    antiSniff: 'SYNTHICIDE.Vehicle.Customizations.antiSniff',
    weaponMount: 'SYNTHICIDE.Vehicle.Customizations.weaponMount',
    other: 'SYNTHICIDE.Vehicle.ShipFlavors.other'
  }
};

SYNTHICIDE.VEHICLE_WEAPON_RANGES = {
  far: 'SYNTHICIDE.Item.VehicleWeapon.Range.far',
  sight: 'SYNTHICIDE.Item.VehicleWeapon.Range.sight',
  close: 'SYNTHICIDE.Item.VehicleWeapon.Range.close'
};

SYNTHICIDE.VEHICLE_TYPES = {
  groundCar: 'SYNTHICIDE.Vehicle.Type.GroundCar',
  cycle: 'SYNTHICIDE.Vehicle.Type.Cycle',
  skyCar: 'SYNTHICIDE.Vehicle.Type.SkyCar',
  spaceship: 'SYNTHICIDE.Vehicle.Type.Spaceship'
};

export default SYNTHICIDE;

