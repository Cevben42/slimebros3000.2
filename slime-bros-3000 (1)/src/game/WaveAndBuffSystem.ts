import { FRIENDLY_SLIME_KINDS, GAME_CONFIG, SLIME_CONFIGS } from './config';
import {
  BuffCategory,
  BuffDefinition,
  BuffRarity,
  EnemyPersonality,
  MergedEventCard,
  OpeningCard,
  OpeningDraftStage,
  WaveSpawnModifier,
} from './types';

export const RARITY_SCORES: Record<BuffRarity, number> = {
  [BuffRarity.Common]: 1,
  [BuffRarity.Uncommon]: 3,
  [BuffRarity.Rare]: 10,
};

export const BUFF_DEFINITIONS: BuffDefinition[] = [
  // ================= COMMON UPS (15) =================
  {
    id: 'common_up_friendly_reinforcement',
    name: 'Friendly Reinforcement',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'A friend answers your plea!.',
    effectText: '+1 Random Friendly Slime',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'common_up_growing_friends',
    name: 'Growing Friends',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Give all your slimes a pep talk. They need it TuT.',
    effectText: '+1 Might (all allies)',
    durationText: 'Permanent',
    scopeText: 'Current allies',
  },
  {
    id: 'common_up_reduced_variance',
    name: 'Reduced Variance',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Your enemies become smaller.',
    effectText: '-1 Size variance',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
  {
    id: 'common_up_watermelon_delivery',
    name: 'Watermelon Delivery',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'A gift from the sponsors to the tribute.',
    effectText: '+1 Watermelon near player',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'common_up_lime_delivery',
    name: 'Lime Delivery',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'When life gives you limes...',
    effectText: '+1 Lime near player',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'common_up_players_pace',
    name: "Player's Pace",
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Move faster. But only a bit.',
    effectText: '+1 Player Speed',
    durationText: 'Match',
    scopeText: 'Player',
  },
  {
    id: 'common_up_curnocopia_recovery',
    name: 'Curnocopia Recovery',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Heal the horn. But not too much.',
    effectText: '+10 Curnocopia HP',
    durationText: 'Instant',
    scopeText: 'Curnocopia',
  },
  {
    id: 'common_up_quick_recovery',
    name: 'Quick Recovery',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Friendly slimes recover faster from stun.',
    effectText: '-1.0s Friendly Stun',
    durationText: 'Match',
    scopeText: 'Friendly slimes',
  },
  {
    id: 'common_up_extra_padding',
    name: 'Extra Padding',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'You recover faster from stun.',
    effectText: '-0.25s Player Stun',
    durationText: 'Match',
    scopeText: 'Player',
  },
  {
    id: 'common_up_slime_magnet',
    name: 'Slime Magnet',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Slimes longer hands? Tentacles?.',
    effectText: '+20% Pickup Radius',
    durationText: 'Match',
    scopeText: 'Friendly slimes',
  },
  {
    id: 'common_up_heavy_friends',
    name: 'Heavy Friends',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Your next slime actually ate before coming here.',
    effectText: '+1 Might to next slime',
    durationText: '1 Spawn',
    scopeText: 'Next friendly slime',
  },
  {
    id: 'common_up_food_rush',
    name: 'Food Rush',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'A gift from the sponsors to the tribute.',
    effectText: '+2 Watermelons nearby',
    durationText: 'Instant',
    scopeText: 'Near Curnocopia',
  },
  {
    id: 'common_up_protective_instinct',
    name: 'Protective Instinct',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Urge the slimes to defend',
    effectText: 'Defensive Slimes',
    durationText: 'Match',
    scopeText: 'Friendly slimes',
  },
  {
    id: 'common_up_second_wind',
    name: 'Second Wind',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'Clutch stun Recovery.',
    effectText: 'Clear ally stuns',
    durationText: 'Instant',
    scopeText: 'Current allies',
  },
  {
    id: 'common_up_lucky_find',
    name: 'Lucky Find',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Friendly,
    description: 'A gift from the sponsors to the tribute.',
    effectText: '+1 Random Food / player',
    durationText: 'Instant',
    scopeText: 'Near player',
  },

  // ================= COMMON DOWNS (15) =================
  {
    id: 'common_down_gray_reinforcement',
    name: 'Gray Reinforcement',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'A gang of slimes will try to fight you',
    effectText: '+Wave Gray Slimes',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'common_down_increased_variance',
    name: 'Increased Variance',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'The enemy is calling for their big brothers.',
    effectText: '+1 Size variance',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
  {
    id: 'common_down_disruption',
    name: 'Disruption',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'You are slower. But only a bit.',
    effectText: '-1 Player Speed',
    durationText: 'Match',
    scopeText: 'Player',
  },
  {
    id: 'common_down_food_shortage',
    name: 'Food Shortage',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'The food nearby rot.',
    effectText: 'Remove 2 Watermelons',
    durationText: 'Instant',
    scopeText: 'Map food',
  },
  {
    id: 'common_down_swift_threat',
    name: 'Swift Threat',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'Enemy slimes are much faster next time.',
    effectText: '+1 Speed to new Grays',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
  {
    id: 'common_down_heavy_impact',
    name: 'Heavy Impact',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'Enemy slimes are much stronger next time.',
    effectText: '+1 Might to new Grays',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
  {
    id: 'common_down_player_fatigue',
    name: 'Player Fatigue',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'You get stunned more easily.',
    effectText: '+0.5s Player Stun',
    durationText: 'Match',
    scopeText: 'Player',
  },
  {
    id: 'common_down_lime_rain',
    name: 'Lime Rain',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'When life gives you more limes....',
    effectText: '+2 Limes nearby',
    durationText: 'Instant',
    scopeText: 'Near Curnocopia',
  },
  {
    id: 'common_down_hungry_migration',
    name: 'Hungry Migration',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'The enemy grows hungrier.',
    effectText: '+more hungry slimes spawn',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
  {
    id: 'common_down_hostile_migration',
    name: 'Hostile Migration',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'The enemy grows more spiteful.',
    effectText: '+more hostile slimes spawn',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
  {
    id: 'common_down_slippery_ground',
    name: 'Heat stroke',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'Players get affected by heat stroke.',
    effectText: '+heat to players',
    durationText: '10s',
    scopeText: 'Player',
  },
  {
    id: 'common_down_crowded_field',
    name: 'Crowded Field',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'A small number of slimes spawn near.',
    effectText: '+3 Gray Slimes near player',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'common_down_heavy_atmosphere',
    name: 'Heavy Atmosphere',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'Your slimes become slower.',
    effectText: '-20% Ally Speed',
    durationText: 'Match',
    scopeText: 'Friendly slimes',
  },
  {
    id: 'common_down_weakening_touch',
    name: 'Weakening Touch',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'Your slimes are more vulnerable to damage.',
    effectText: '-1 Might on Gray hit',
    durationText: 'Match',
    scopeText: 'Friendly slimes',
  },
  {
    id: 'common_down_bad_timing',
    name: 'Bad Timing',
    rarity: BuffRarity.Common,
    score: 1,
    category: BuffCategory.Enemy,
    description: 'The next wave hits earlier.',
    effectText: '-5s Wave Countdown',
    durationText: 'Instant',
    scopeText: 'Next wave',
  },

  // ================= UNCOMMON UPS (10) =================
  {
    id: 'uncommon_up_choose_companion',
    name: 'Choose Your Companion',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'A slime of your choice spawns in to help!.',
    effectText: 'Pick 1 Friendly Slime',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'uncommon_up_cowardly_migration',
    name: 'Cowardly Migration',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'Cause fear to all current gray slimes.',
    effectText: 'All Grays → Coward',
    durationText: 'Instant',
    scopeText: 'Current Gray Slimes',
  },
  {
    id: 'uncommon_up_lazy_migration',
    name: 'Lazy Migration',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'It is a warm, lazy afternooon for the gray slimes.',
    effectText: 'All Grays → Lazy',
    durationText: 'Instant',
    scopeText: 'Current Gray Slimes',
  },
  {
    id: 'uncommon_up_mass_celebration',
    name: 'Mass Celebration',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'Cmon Jump!!',
    effectText: 'All entities jump',
    durationText: 'Instant',
    scopeText: 'Arena',
  },
  {
    id: 'uncommon_up_powerful_friends',
    name: 'Powerful Friends',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'Your slimes are much stronger!',
    effectText: '+2 Might to all allies',
    durationText: 'Permanent',
    scopeText: 'Current allies',
  },
  {
    id: 'uncommon_up_slime_festival',
    name: 'Slime Festival',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'its a fruit cocktail!.',
    effectText: '+3 Watermelon & +3 Lime',
    durationText: 'Instant',
    scopeText: 'Near Curnocopia',
  },
  {
    id: 'uncommon_up_emergency_formation',
    name: 'Emergency Formation',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'Defend the Base!!.',
    effectText: 'Teleport allies to base',
    durationText: 'Instant',
    scopeText: 'Current allies',
  },
  {
    id: 'uncommon_up_second_army',
    name: 'Second Army',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: '2 friends show up to help you.',
    effectText: '+2 Random Friendly Slimes',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'uncommon_up_rejuvenation',
    name: 'Rejuvenation',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'Large healing for your friends!',
    effectText: 'Clear stuns & +25 HP',
    durationText: 'Instant',
    scopeText: 'Allies & Curnocopia',
  },
  {
    id: 'uncommon_up_lucky_bounce',
    name: 'Lucky Bounce',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Friendly,
    description: 'Cmon jump some more!.',
    effectText: 'Allies jump & push Grays',
    durationText: 'Instant',
    scopeText: 'Friendly slimes',
  },

  // ================= UNCOMMON DOWNS (10) =================
  {
    id: 'uncommon_down_hungry_migration',
    name: 'Hungry Migration',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'The enemy turns hungrier.',
    effectText: 'All Grays → Hungry',
    durationText: 'Instant',
    scopeText: 'Current Gray Slimes',
  },
  {
    id: 'uncommon_down_hostile_migration',
    name: 'Hostile Migration',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'The enemy gets fiercer.',
    effectText: 'All Grays → Hostile',
    durationText: 'Instant',
    scopeText: 'Current Gray Slimes',
  },
  {
    id: 'uncommon_down_increased_aggression',
    name: 'Increased Aggression',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'Enemy jumps more frequently',
    effectText: 'Faster Gray jumps',
    durationText: 'Match',
    scopeText: 'Gray Slimes',
  },
  {
    id: 'uncommon_down_gray_evolution',
    name: 'Gray Evolution',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'Stronger slimes will arrive',
    effectText: '+2 Might to new Grays',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
  {
    id: 'uncommon_down_unlucky_landing',
    name: 'Unlucky Landing',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'All players are stunned.',
    effectText: '1s Player Stun',
    durationText: '1s',
    scopeText: 'Player',
  },
  {
    id: 'uncommon_down_sudden_reinforcement',
    name: 'Sudden Reinforcement',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'A group of slimes will harass a player.',
    effectText: '+5 Gray Slimes near player',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'uncommon_down_food_corruption',
    name: 'Food Corruption',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'Melons to Limes!!',
    effectText: 'Watermelons → Limes',
    durationText: 'Instant',
    scopeText: 'Map food',
  },
  {
    id: 'uncommon_down_heavy_gravity',
    name: 'Heavy Gravity',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'Gravity gets stronger for a bit.',
    effectText: '-30% Move Speed',
    durationText: '15s',
    scopeText: 'All entities',
  },
  {
    id: 'uncommon_down_disorganized_defense',
    name: 'Disorganized Defense',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'All allies lose themselves.',
    effectText: 'Random ally wander',
    durationText: '12s',
    scopeText: 'Friendly slimes',
  },
  {
    id: 'uncommon_down_forced_migration',
    name: 'Forced Migration',
    rarity: BuffRarity.Uncommon,
    score: 3,
    category: BuffCategory.Enemy,
    description: 'Allies are dragged to the corner of the map.',
    effectText: 'Pull allies to corner',
    durationText: 'Instant',
    scopeText: 'Current allies',
  },

  // ================= RARE UPS (5) =================
  {
    id: 'rare_up_slime_army',
    name: 'Slime Army',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Friendly,
    description: 'An elite strike force of slimes follow your orders.',
    effectText: 'Pick 3 Friendly Slimes',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'rare_up_curnocopia_miracle',
    name: 'Curnocopia Miracle',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Friendly,
    description: 'The Curnocopia gets stronger.',
    effectText: 'Full HP & bigger Curnocopia',
    durationText: 'Permanent',
    scopeText: 'Curnocopia',
  },
  {
    id: 'rare_up_grand_celebration',
    name: 'Grand Celebration',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Friendly,
    description: 'Press for a grand Celebration!!',
    effectText: '+3 Might & big jump',
    durationText: 'Instant',
    scopeText: 'Allies & arena',
  },
  {
    id: 'rare_up_natures_blessing',
    name: "Nature's Blessing",
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Friendly,
    description: 'Nature blesses us all!.',
    effectText: '+2 Might & +10 Watermelons',
    durationText: 'Instant',
    scopeText: 'Allies & map',
  },
  {
    id: 'rare_up_time_reversal',
    name: 'Time Reversal',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Friendly,
    description: 'The DOH provides relief to all your allies.',
    effectText: 'Revert Might & Full HP',
    durationText: 'Instant',
    scopeText: 'Allies & Curnocopia',
  },

  // ================= RARE DOWNS (5) =================
  {
    id: 'rare_down_colossal_threat',
    name: 'Colossal Threat',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Enemy,
    description: 'It walks to you',
    effectText: '+1 Gray Slime (Might 10)',
    durationText: 'Instant',
    scopeText: 'Immediate spawn',
  },
  {
    id: 'rare_down_gravity_collapse',
    name: 'Gravity Collapse',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Enemy,
    description: 'Everything goes down!.',
    effectText: 'Pull to bottom edge',
    durationText: 'Instant',
    scopeText: 'Arena entities',
  },
  {
    id: 'rare_down_overwhelming_horde',
    name: 'Overwhelming Horde',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Enemy,
    description: 'An army approaches!.',
    effectText: '+10 Grays & +2 Might',
    durationText: '1 Wave',
    scopeText: 'Next wave',
  },
  {
    id: 'rare_down_natural_disaster',
    name: 'Natural Disaster',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Enemy,
    description: 'Pestilience takes us all.',
    effectText: '-2 Ally Might & -30 HP',
    durationText: 'Instant',
    scopeText: 'Allies & Curnocopia',
  },
  {
    id: 'rare_down_world_of_giants',
    name: 'World of Giants',
    rarity: BuffRarity.Rare,
    score: 10,
    category: BuffCategory.Enemy,
    description: 'They roam the earth and shake its foundations.',
    effectText: 'New Grays are massive',
    durationText: 'Match',
    scopeText: 'New Gray Slimes',
  },
];

// ================= DETERMINISTIC ENEMY STAT SYSTEM =================

export function rollEnemyStat(
  base: number,
  buffSteps: number,
  rng: () => number = Math.random,
): number {
  const totalDelta = buffSteps * GAME_CONFIG.enemyStatChancePerBuff;
  const guaranteed = Math.floor(totalDelta);
  const chance = totalDelta - guaranteed;
  const rolled = base + guaranteed + (rng() < chance ? 1 : 0);
  return Math.max(1, rolled);
}

export function formatEnemyStatDistribution(base: number, buffSteps: number): string {
  const totalDelta = buffSteps * GAME_CONFIG.enemyStatChancePerBuff;
  const guaranteed = Math.floor(totalDelta);
  const chance = totalDelta - guaranteed;
  const low = Math.max(1, base + guaranteed);
  if (Math.abs(chance) < 0.001) {
    return `${low}`;
  }
  const high = low + 1;
  const pct = Math.round(chance * 100);
  return `${low}-${high} (${pct}%)`;
}

// ================= OPENING 3-STAGE DRAFT =================

export function drawOpeningSlimeChoices(rng: () => number = Math.random): OpeningCard[] {
  const pool = [...FRIENDLY_SLIME_KINDS];
  const cards: OpeningCard[] = [];
  for (let i = 0; i < 3 && pool.length > 0; i++) {
    const idx = Math.floor(rng() * pool.length);
    const kind = pool.splice(idx, 1)[0];
    cards.push({
      id: `open_slime_${kind}`,
      stage: OpeningDraftStage.PickSlime,
      title: SLIME_CONFIGS[kind].displayName,
      bottomText: '+1 Gray Slime',
      slimeKind: kind,
    });
  }
  return cards;
}

export function getOpeningEnemyStatCards(): OpeningCard[] {
  return [
    {
      id: 'open_enemy_size',
      stage: OpeningDraftStage.PickEnemyStat,
      title: 'Increase Gray Slime Might',
      subtitle: '+1 Might variance roll',
    },
    {
      id: 'open_enemy_speed',
      stage: OpeningDraftStage.PickEnemyStat,
      title: 'Increase Gray Slime Speed',
      subtitle: '+25% chance for +1 Speed',
    },
    {
      id: 'open_enemy_knockback',
      stage: OpeningDraftStage.PickEnemyStat,
      title: 'Empower Gray Slime Horde',
      subtitle: '+1 Might to new Gray Slimes',
    },
  ];
}

export function getOpeningPlayerBuffCards(): OpeningCard[] {
  return [
    {
      id: 'open_player_speed',
      stage: OpeningDraftStage.PickPlayerBuff,
      title: 'Increase Player Speed',
      subtitle: '+1 Player Movement Speed',
    },
    {
      id: 'open_decrease_stun',
      stage: OpeningDraftStage.PickPlayerBuff,
      title: 'Decrease Stun Duration',
      subtitle: 'Shorter stuns on player & allies',
    },
    {
      id: 'open_decrease_enemy_speed',
      stage: OpeningDraftStage.PickPlayerBuff,
      title: 'Decrease Gray Slime Speed',
      subtitle: '-25% Gray Slime speed roll',
    },
  ];
}

// ================= DETERMINISTIC WAVE CALCULATIONS =================

/** Base wave spawn = 2 + waveNumber (+ event modifiers). */
export function calculateBaseWaveSpawn(waveNumber: number): number {
  const safeWave = Math.max(1, Math.floor(waveNumber));
  return 2 + safeWave;
}

export function sumWaveModifiers(
  waveNumber: number,
  modifiers: WaveSpawnModifier[],
): { spawnDelta: number; sizeBonus: number } {
  let spawnDelta = 0;
  let sizeBonus = 0;
  for (const mod of modifiers) {
    if (mod.remainingWaves <= 0) continue;
    if (mod.targetWave !== undefined && mod.targetWave !== waveNumber) continue;
    spawnDelta += mod.delta;
    if (mod.sizeBonus) sizeBonus += mod.sizeBonus;
  }
  return { spawnDelta, sizeBonus };
}

export function calculateFinalWaveSpawn(
  waveNumber: number,
  modifiers: WaveSpawnModifier[],
): { baseCount: number; modifierDelta: number; sizeBonus: number; finalCount: number } {
  const baseCount = calculateBaseWaveSpawn(waveNumber);
  const { spawnDelta, sizeBonus } = sumWaveModifiers(waveNumber, modifiers);
  const finalCount = Math.max(0, baseCount + spawnDelta);
  return { baseCount, modifierDelta: spawnDelta, sizeBonus, finalCount };
}

export function consumeWaveModifiers(
  waveNumber: number,
  modifiers: WaveSpawnModifier[],
): WaveSpawnModifier[] {
  const next: WaveSpawnModifier[] = [];
  for (const mod of modifiers) {
    if (mod.targetWave !== undefined && mod.targetWave === waveNumber) {
      const remaining = mod.remainingWaves - 1;
      if (remaining > 0) next.push({ ...mod, remainingWaves: remaining });
      continue;
    }
    if (mod.targetWave === undefined) {
      const remaining = mod.remainingWaves - 1;
      if (remaining > 0) next.push({ ...mod, remainingWaves: remaining });
      continue;
    }
    if (mod.remainingWaves > 0) next.push(mod);
  }
  return next;
}

// ================= FRIENDLY POPULATION PROTECTION RULE =================

export type SizeReductionOutcome =
  | { type: 'blocked_resilience'; newSize: number; stunDuration: number }
  | { type: 'shrunk'; newSize: number; stunDuration: number }
  | { type: 'protected'; newSize: number; stunDuration: number }
  | { type: 'despawn'; newSize: number; stunDuration: number };

export function evaluateFriendlySizeReduction(
  currentSize: number,
  amount: number,
  options: {
    playerCount: number;
    friendlyCount: number;
    naturalResilienceActive: boolean;
  },
): SizeReductionOutcome {
  if (amount <= 0) return { type: 'shrunk', newSize: currentSize, stunDuration: 0 };
  if (options.naturalResilienceActive) {
    return { type: 'blocked_resilience', newSize: currentSize, stunDuration: 0 };
  }
  const candidateSize = currentSize - amount;
  if (candidateSize >= 1) return { type: 'shrunk', newSize: candidateSize, stunDuration: 0 };
  if (options.friendlyCount <= options.playerCount) {
    return {
      type: 'protected',
      newSize: 1,
      stunDuration: GAME_CONFIG.friendlyProtectedStunDuration,
    };
  }
  return { type: 'despawn', newSize: 0, stunDuration: 0 };
}

// ================= ENEMY VARIANT PROBABILITY STEPS =================

export interface EnemyVariantProbabilities {
  sizeBuffSteps: number;
  speedBuffSteps: number;
  knockbackBuffSteps: number;
  personalityWeights: Record<EnemyPersonality, number>;
}

export function createDefaultEnemyProbabilities(): EnemyVariantProbabilities {
  return {
    sizeBuffSteps: 0,
    speedBuffSteps: 0,
    knockbackBuffSteps: 0,
    personalityWeights: {
      [EnemyPersonality.Neutral]: 40,
      [EnemyPersonality.Hungry]: 15,
      [EnemyPersonality.Hostile]: 15,
      [EnemyPersonality.Coward]: 15,
      [EnemyPersonality.Lazy]: 15,
    },
  };
}

export function rollEnemyPersonality(
  probs: EnemyVariantProbabilities,
  rng: () => number = Math.random,
): EnemyPersonality {
  const entries = Object.entries(probs.personalityWeights) as Array<[EnemyPersonality, number]>;
  const total = entries.reduce((sum, [, w]) => sum + Math.max(0, w), 0);
  if (total <= 0) return EnemyPersonality.Neutral;
  let pick = rng() * total;
  for (const [personality, weight] of entries) {
    pick -= Math.max(0, weight);
    if (pick <= 0) return personality;
  }
  return EnemyPersonality.Neutral;
}

// ================= MERGED UP / DOWN EVENT CARDS =================

/**
 * Generates 3 merged event cards, each containing a randomly selected
 * Friendly (Up) event on top and an Unfriendly (Down) event on the bottom.
 */
export function drawMergedEventCards(
  count = 3,
  rng: () => number = Math.random,
): MergedEventCard[] {
  const upsByRarity: Record<BuffRarity, BuffDefinition[]> = {
    [BuffRarity.Common]: BUFF_DEFINITIONS.filter((b) => b.category === BuffCategory.Friendly && b.rarity === BuffRarity.Common),
    [BuffRarity.Uncommon]: BUFF_DEFINITIONS.filter((b) => b.category === BuffCategory.Friendly && b.rarity === BuffRarity.Uncommon),
    [BuffRarity.Rare]: BUFF_DEFINITIONS.filter((b) => b.category === BuffCategory.Friendly && b.rarity === BuffRarity.Rare),
  };
  const downsByRarity: Record<BuffRarity, BuffDefinition[]> = {
    [BuffRarity.Common]: BUFF_DEFINITIONS.filter((b) => b.category === BuffCategory.Enemy && b.rarity === BuffRarity.Common),
    [BuffRarity.Uncommon]: BUFF_DEFINITIONS.filter((b) => b.category === BuffCategory.Enemy && b.rarity === BuffRarity.Uncommon),
    [BuffRarity.Rare]: BUFF_DEFINITIONS.filter((b) => b.category === BuffCategory.Enemy && b.rarity === BuffRarity.Rare),
  };

  const usedUps = new Set<string>();
  const usedDowns = new Set<string>();
  const cards: MergedEventCard[] = [];

  for (let i = 0; i < count; i++) {
    const roll = rng();
    const rarity =
      roll >= 0.88 ? BuffRarity.Rare : roll >= 0.58 ? BuffRarity.Uncommon : BuffRarity.Common;

    const upPool = upsByRarity[rarity].filter((b) => !usedUps.has(b.id));
    const downPool = downsByRarity[rarity].filter((b) => !usedDowns.has(b.id));

    const upChoices = upPool.length > 0 ? upPool : upsByRarity[rarity];
    const downChoices = downPool.length > 0 ? downPool : downsByRarity[rarity];

    const up = upChoices[Math.floor(rng() * upChoices.length)];
    const down = downChoices[Math.floor(rng() * downChoices.length)];

    usedUps.add(up.id);
    usedDowns.add(down.id);

    cards.push({
      id: `${up.id}__${down.id}`,
      rarity,
      score: RARITY_SCORES[rarity],
      up,
      down,
    });
  }

  return cards;
}

/** Legacy helper kept for compatibility. */
export function drawBuffChoices(
  count = 3,
  rng: () => number = Math.random,
  forcedCategory?: BuffCategory,
): BuffDefinition[] {
  const sourcePool = forcedCategory
    ? BUFF_DEFINITIONS.filter((b) => b.category === forcedCategory)
    : BUFF_DEFINITIONS;
  const selected: BuffDefinition[] = [];
  const usedIds = new Set<string>();
  let guard = 0;
  while (selected.length < count && guard < 120) {
    guard++;
    const chosen = sourcePool[Math.floor(rng() * sourcePool.length)];
    if (!chosen || usedIds.has(chosen.id)) continue;
    usedIds.add(chosen.id);
    selected.push(chosen);
  }
  return selected;
}
