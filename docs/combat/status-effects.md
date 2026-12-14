# Status Effects

What each status effect does, how to apply it, and how to protect yourself from it. Combat is automatic, so these all come from your gear, consumables, and class abilities.

Each status lists:

- **Type:** The colored pill under its name.
- **At a glance:** How long it lasts, whether it stacks, and whether a Shield can make you immune.
- **Apply it:** Stats, consumables, and abilities that cause it.
- **Empower it:** Things that make the status hit harder or last longer.
- **Works well with:** Things that take advantage of a target that has it.

Abilities are listed by name. Higher ranks of the same ability are stronger or last longer. See each [class page](../classes/index.md) for exact numbers.

!!! tip "Protection from every status"
    - **% Reduced Status Effect Debuff Duration** (Suffix) shortens every status effect on you. See [Stats](../gearing-up/stats.md#status-effects).
    - Some abilities remove negative statuses: **Cleanse** and **Mass Dispel** (Priest), **Berserk** (Warrior), and **Bloodrage** (Blood Knight).

## Bleed

<p class="pdx-types"><span class="pdx-type pdx-type--dot">Damage over time</span></p>

!!! info "At a glance"
    - **Duration:** 4 to 7 seconds, depending on the source
    - **Stacks:** Yes
    - **Immunity:** Immune to Bleed (Shield Prefix)

Deals damage every second, and each application adds its own stack. The number on a Bleed icon is that stack's **damage per second**.

How much each stack deals depends on the source:

- **Blood Strike and Cruel Weapon** (Blood Knight) scale with the **target's** max health, so they hit hardest against big, tanky enemies. <span class="pdx-status pdx-status--observed" title="Seen in play or testing. No official source.">Observed</span> Their Bleed is [Pure damage](index.md#damage-types), so Armor and Magic Resistance don't reduce it.
- **Blood Boil** (Blood Knight) scales with **your** max health.
- **Hemorrhage** (Warrior) deals a flat amount each second.

??? example "Bleed math"
    Blood Strike IV applies Bleed for 25 + 5.25% of the target's max health over 7 seconds. Against a Ward Captain with 3,488 max health:

    - 5.25% of 3,488 = 183.1, plus 25 = **208.1 total damage**
    - Spread over 7 seconds = **about 30 per second**, which is the number shown on that stack

- **Apply it:**
    - % Chance to Apply Bleed (Suffix)
    - Hemorrhage (Warrior)
    - Blood Strike, Cruel Weapon, Blood Boil (Blood Knight)
- **Works well with:**
    - % Bonus Damage to Bleeding Targets (Suffix)
    - Death Strike: extra damage per Bleed stack (Blood Knight)
    - Heart Strike: heals per Bleed stack (Blood Knight)

## Blind

<p class="pdx-types"><span class="pdx-type pdx-type--debuff">Debuff</span></p>

!!! info "At a glance"
    - **Duration:** 4 seconds from Flash Bomb
    - **Stacks:** <span class="pdx-status pdx-status--observed" title="Seen in play or testing. No official source.">Observed</span> No. Reapplying it refreshes the duration.
    - **Immunity:** Immune to Blind (Shield Prefix)

Increases the target's chance to miss. Shown as **Blinded** in combat replays.

How much depends on the source: Flash Bomb adds 30% at rank I and 45% at rank II. <span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span> Blind from **% Chance to Apply Blind** adds 30%.

- **Apply it:**
    - % Chance to Apply Blind (Suffix)
    - Flash Bomb: the target and adjacent enemies (Thief)

<span class="pdx-status pdx-status--observed" title="Seen in play or testing. No official source.">Observed</span> [Dazzle](#dazzle) is a separate status, and both can be on the same enemy at once. <span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span> Their effects add together, so a Blinded and Dazzled enemy misses far more often.

## Burn

<p class="pdx-types"><span class="pdx-type pdx-type--dot">Damage over time</span></p>

!!! info "At a glance"
    - **Duration:** 3 seconds from abilities
    - **Stacks:** Yes
    - **Immunity:** Immune to Burn (Shield Prefix)

Deals damage over time. Each rank deals more:

| Rank | Base damage |
|---|---|
| Burn I | 3 |
| Burn II | 6 |
| Burn III | 9 |
| Burn IV | 12 |
| Burn V | 15 |

Higher ranks of Burn abilities apply higher ranks of Burn.

- **Apply it:**
    - % Chance to Apply Burn (Suffix)
    - Fireball, Firebrand Weapon, Dragon's Breath (Magician)
    - Ember Oil: 10% chance on weapon hits (weapon oil)
    - Explosive Shot (Ranger)
- **Empower it:** Fire Spell Power: every 4 points adds 1 Burn damage

## Curse

<p class="pdx-types"><span class="pdx-type pdx-type--debuff">Debuff</span></p>

!!! info "At a glance"
    - **Duration:** 5 seconds
    - **Stacks:** No. Reapplying it refreshes the duration.
    - **Immunity:** None

Lowers the target's magic resistance by **40%** for **5 seconds**.

- **Apply it:** % Chance to Curse (Suffix)

## Dazzle

<p class="pdx-types"><span class="pdx-type pdx-type--debuff">Debuff</span></p>

!!! info "At a glance"
    - **Duration:** 3 seconds from Dazzling Strike
    - **Stacks:** <span class="pdx-status pdx-status--observed" title="Seen in play or testing. No official source.">Observed</span> No. Reapplying it refreshes the duration.
    - **Immunity:** None

Lowers the target's chance to hit. Shown as **Dazzled** in combat replays. Dazzling Strike lowers it by **30%** at rank I.

- **Apply it:** Dazzling Strike (Warrior)
- **Works well with:** [Blind](#blind), which can be on the same enemy at the same time.

## Deep Wound

<p class="pdx-types"><span class="pdx-type pdx-type--debuff">Debuff</span></p>

!!! info "At a glance"
    - **Duration:** 5 seconds
    - **Stacks:** No. Reapplying it refreshes the duration.
    - **Immunity:** None

Reduces the target's healing from all sources by **40%** for **5 seconds**.

- **Apply it:** % Chance to Deep Wound (Suffix)

## Enfeeble

<p class="pdx-types"><span class="pdx-type pdx-type--debuff">Debuff</span></p>

!!! info "At a glance"
    - **Duration:** 5 seconds
    - **Stacks:** No. Reapplying it refreshes the duration.
    - **Immunity:** None

Reduces the target's damage by **40%** for **5 seconds**.

- **Apply it:** % Chance to Enfeeble (Suffix)

## Freeze

<p class="pdx-types"><span class="pdx-type pdx-type--cc">Crowd control</span></p>

!!! info "At a glance"
    - **Duration:** 1 to 3 seconds, depending on the source
    - **Stacks:** No, and it has diminishing returns
    - **Immunity:** Immune to Freeze (Shield Prefix)

Stops **all** of the target's action timers, both weapon attacks and abilities, for as long as it lasts. Each Freeze or Stun also gives the target diminishing returns against more Freeze and Stun for 7 seconds after it's applied. See [Freeze and Stun](index.md#freeze-and-stun).

- **Apply it:**
    - % Chance to Apply Freeze (Suffix)
    - Icebite Weapon Oil: Frostbite, a 50% chance to Freeze on weapon hits (duration: <span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span>)
    - Frostbolt, Icebrand Weapon, Blizzard (Magician)
    - Freezing Shot (Ranger)
- **Empower it:** Frost Spell Power: every 4 points adds 0.2 seconds
- **Works well with:** % Bonus Damage to Frozen Targets (Suffix)

## Hamstring

<p class="pdx-types"><span class="pdx-type pdx-type--debuff">Debuff</span></p>

!!! info "At a glance"
    - **Duration:** 5 seconds
    - **Stacks:** No. Reapplying it refreshes the duration.
    - **Immunity:** None

Lowers the target's evasion by **40%** for **5 seconds**.

- **Apply it:** % Chance to Hamstring (Suffix)

## Poison

<p class="pdx-types"><span class="pdx-type pdx-type--dot">Damage over time</span></p>

!!! info "At a glance"
    - **Duration:** 7 seconds, longer with Poison Duration
    - **Stacks:** Yes
    - **Immunity:** Immune to Poison (Shield Prefix)

Deals **1 damage per stack, every second**. Each poisoning ability applies a set number of stacks, listed in its description, and **Poison Potency** adds more.

For example, a level 1 Poisoned Dagger applies 1 stack, so it deals 1 damage per second. With +2 Poison Potency, it applies 3 stacks and deals 3 damage per second.

- **Apply it:**
    - % Chance to Apply Poison (Suffix)
    - Deadly Poison, Poisoned Dagger, Strangling Gas (Thief)
    - Serpent Shot (Ranger)
- **Empower it:**
    - Poison Potency (Prefix, mostly Daggers and Bows): each point adds 1 stack to your poisoning abilities
    - Blight Oil: +1 Poison Potency (weapon oil)
    - Poison Duration (Prefix, mostly Daggers and Bows)
- **Works well with:**
    - % Bonus Damage to Poisoned Targets (Suffix)
    - Venomous Strike: extra [Pure damage](index.md#damage-types) per Poison stack (Thief)
    - Leech and Extraction: restore health and mana per Poison stack (Thief)

## Slow

<p class="pdx-types"><span class="pdx-type pdx-type--cc">Crowd control</span></p>

!!! info "At a glance"
    - **Strength:** 30% to 60%, depending on the source
    - **Duration:** 0.5 to 4 seconds, depending on the source
    - **Stacks:** Different sources add together, up to 150%. The same ability never adds to itself, whoever cast it. See [How Haste and Slow add up](#how-haste-and-slow-add-up).
    - **Immunity:** None

Makes all of the target's cooldowns, weapon attacks and abilities, take longer by its percentage. With 60% Slow, a 5 second cooldown takes 8 seconds. 100% Slow is half speed, and the 150% cap is 0.4 times normal speed. Slowed timers show a blue tint in combat replays.

Haste works against it. A target with 60% Haste and 60% Slow acts at normal speed.

- **Apply it:**
    - Thunderclap: 60% (Warrior)
    - Requiem of Suffering, Sorcerer's Lament: 30% at rank I, up to 60% at the highest rank (Bard)
    - Mud: 60%, lasting 0.5 seconds per stack (monsters)
- **Empower it:** Performance: every point adds 3% to the Slow of every song (Bard)

## Stun

<p class="pdx-types"><span class="pdx-type pdx-type--cc">Crowd control</span></p>

!!! info "At a glance"
    - **Duration:** 1 to 3 seconds, depending on the source
    - **Stacks:** No, and it has diminishing returns
    - **Immunity:** None

Stops **all** of the target's action timers, both weapon attacks and abilities, for as long as it lasts. Each Freeze or Stun also gives the target diminishing returns against more Freeze and Stun for 7 seconds after it's applied. See [Freeze and Stun](index.md#freeze-and-stun).

- **Apply it:**
    - % Chance to Apply Stun (Suffix)
    - Kidney Punch, Subduing Strike (Thief)
- **Works well with:** % Bonus Damage to Stunned Targets (Suffix)

## Sunder Armor

<p class="pdx-types"><span class="pdx-type pdx-type--debuff">Debuff</span></p>

!!! info "At a glance"
    - **Duration:** 5 seconds
    - **Stacks:** No. Reapplying it refreshes the duration.
    - **Immunity:** None

Reduces the target's armor by **40%** for **5 seconds**.

- **Apply it:** % Chance to Sunder Armor (Suffix)

## Positive effects

Not every status is bad. These are buffs that help you or your allies.

!!! tip "Enemies can remove these"
    The Priest's **Purge** and **Mass Exorcism** remove positive effects from enemies, so don't be surprised when enemy casters strip yours too.

### How Haste and Slow add up

Every Haste and Slow has a percentage, and the ability card states it.

- **Haste adds to your speed.** With 30% Weapon Haste, you make 30% more weapon attacks in the same amount of time. 100% Haste is double speed.
- **Slow adds to your cooldowns.** With 60% Slow, every cooldown takes 60% longer. 100% Slow is half speed.
- **They work against each other.** 60% Haste and 60% Slow together is normal speed.
- **Weapon Haste** speeds up weapon attacks, **Ability Haste** speeds up abilities, and **All Haste** speeds up both.

!!! info "The caps"
    - **Haste:** 200% total, which is 3 times normal speed.
    - **Slow:** 150% total, which is 0.4 times normal speed.

How they stack:

- **Different abilities add together.** A Blood Knight in Bloodrage (100% Weapon Haste) who also hears Soldier's Fanfare (30% Weapon Haste) has 130% Weapon Haste.
- **The same ability never adds to itself,** whatever its rank and whoever cast it. Two Warriors landing Thunderclap on the same enemy slow it by 60%, not 120%.
- **For songs, the higher rank replaces the lower one.** If one Bard plays Soldier's Fanfare and another plays Soldier's Fanfare II, the party gets Soldier's Fanfare II only: 16 weapon damage and 45% Weapon Haste.
- **Different songs add together.** Soldier's Fanfare and Ode to Glory both give 30% Weapon Haste at rank I. Hearing both gives you the weapon damage from one, the damage reduction from the other, and 60% Weapon Haste. Slow songs add the same way.
- **Haste from gear** is always on, and adds to the same total and the same cap. See [Stats](../gearing-up/stats.md#offense).

### Ability Haste

<p class="pdx-types"><span class="pdx-type pdx-type--buff">Buff</span></p>

!!! info "At a glance"
    - **Strength:** 30% to 100%, depending on the source
    - **Duration:** 2 to 5 seconds, depending on the source
    - **Stacks:** Different sources add together, up to 200%. See [How Haste and Slow add up](#how-haste-and-slow-add-up).
    - **Removed by:** Purge, Mass Exorcism

Speeds up ability timers by its percentage, so abilities come back sooner. 100% Ability Haste is double speed. It's the mirror of [Slow](#slow), and it doesn't affect weapon timers.

- **Get it:**
    - Wizard's Minuet, Moonlight Rhapsody, Meadowland Pastoral: 30% at rank I, up to 60% at the highest rank, for as long as the song lasts (Bard songs, whole party)
    - Virtuoso: 3% All Haste per Performance for 3 seconds, every time the Bard spends mana on an ability (Bard trait)
    - Quick Draw: 100% All Haste for 2 to 5 seconds (Ranger, self only)
    - % Ability Haste and % All Haste (Suffix, always on)
- **Empower it:** Performance: every point adds 3% to the Haste of every song (Bard)

### Weapon Haste

<p class="pdx-types"><span class="pdx-type pdx-type--buff">Buff</span></p>

!!! info "At a glance"
    - **Strength:** 5% to 100%, depending on the source
    - **Duration:** 1.5 to 5 seconds, depending on the source
    - **Stacks:** Different sources add together, up to 200%. See [How Haste and Slow add up](#how-haste-and-slow-add-up).
    - **Removed by:** Purge, Mass Exorcism

Speeds up weapon attacks by its percentage. With 30% Weapon Haste, you attack 30% more often, and 100% is double speed. It's the weapon version of [Ability Haste](#ability-haste), and it doesn't affect ability timers.

- **Get it:**
    - Soldier's Fanfare, Ode to Glory, Rogue's Scherzo, Dancer's Bagatelle: 30% at rank I, up to 60% at the highest rank, for as long as the song lasts (Bard songs, whole party)
    - Bloodrage: 100% for 3 to 5 seconds (Blood Knight)
    - Quick Draw: 100% All Haste for 2 to 5 seconds (Ranger, self only)
    - Deadeye: 100% for 1.5 seconds after a weapon critical hit (Ranger trait)
    - Tiger Stance: 5% to 14% per stack (Monk)
    - Saffron Oil: +10% (weapon oil)
    - % Weapon Haste and % All Haste (Suffix, always on)
- **Empower it:** Performance: every point adds 3% to the Haste of every song (Bard)

[:lucide-arrow-right: Next: Parties](../parties/index.md)
