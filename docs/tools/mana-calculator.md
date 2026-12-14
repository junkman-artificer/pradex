# Mana Calculator

How many fights can your build get through before it runs out of mana? Mana carries over from fight to fight and nothing refills it for free, so a build that's fine for one fight can start skipping casts a few fights later.

!!! tip "What a good build looks like"
    A good build lasts **at least 15 fights** before it runs out of mana.

Fill in your class, your spell slots, and the numbers from your character screen. Add your teammates if they help with mana, then set the mana cost increase and regen reduction to match the run you're planning.

<div id="pdx-mana-calc" class="pdx-calc-root"><p>The calculator needs JavaScript to run.</p></div>

!!! tip "Running Poison with Extraction?"
    You need not apply. Every fourth hit hands back mana for each Poison stack on the target, so a Thief stacking Poison basically never runs out.

## How it counts

Every fight is played out in small steps, using these rules:

- **Each fight lasts 40 seconds.** That's when [fatigue](../combat/index.md#fatigue) kicks in, so it's the longest a fight goes before something gives, and it's fair to slower builds.
- **Every ability starts on cooldown.** Nothing casts at 0 seconds. Each ability casts the moment its cooldown ends.
- **If you can't afford a cast, it's skipped,** and its cooldown starts over.
- **Mana Regen ticks every 5 seconds,** and whatever mana you have left carries into the next fight.
- **Regen reduction cuts every 5 second tick,** including Harmony. <span class="pdx-status pdx-status--observed" title="Seen in play or testing. No official source.">Observed</span> It cuts Arcane Infusion too, since that is also regen.
- **Nothing else refills you.** No potions, food, or Rests, since none of them are guaranteed.
- **Haste is a percentage.** 30% [Ability Haste](../combat/status-effects.md#ability-haste) makes cooldowns run 30% faster, and 100% is double speed. [Weapon Haste](../combat/status-effects.md#weapon-haste) does the same for attacks, and All Haste does both. Different abilities add together up to 200%, and the same ability never adds to itself. A song's Haste lasts as long as the song, and each point of Performance adds 3% to it. See [How Haste and Slow add up](../combat/status-effects.md#how-haste-and-slow-add-up).
- **Haste from gear is always on.** Your Ability Haste and All Haste from gear add to the Haste from songs, under the same cap. <span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span> The weapon speed on your stats already includes your gear's Weapon and All Haste, so it isn't added again.
- **Virtuoso** gives the Bard 3% All Haste per Performance for 3 seconds every time they spend mana on an ability.
- <span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span> **Cost cuts come first, then the increase.** Arcane Spell Power and Moonlight Rhapsody lower a cost before the waystone increase is applied, which is the safer way to count.
- **Teammates cast their support on cooldown,** sped up by their own Ability Haste from gear, and party Haste speeds their timers up just like yours. The calculator doesn't track their own mana. Harmony adds the Bard's Performance to your Mana Regen.
- **Mana on Kill is added when the fight ends.** <span class="pdx-status pdx-status--observed" title="Seen in play or testing. No official source.">Observed</span> Mana on Spell Hit counts one hit per target an ability damages. Arcane Missiles always counts 3, since it fires three projectiles whatever the number of enemies.
- **Weapon abilities count as weapon hits.** They trigger Weapon Manasteal, never Mana on Spell Hit. Flurry counts each strike (3, 4, or 5 by rank), Mutilate one per weapon, Shiv one, Whirlwind one per enemy, and Split Shot two. <span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span> Piercing Shot counts once, since the enemy behind only takes a portion of the damage. Decoy's counterattack and the splash from Mighty Strikes aren't counted.
- **Only spells trigger Mana on Spell Hit.** Bard songs don't hit anything, so they never do. <span class="pdx-status pdx-status--unconfirmed" title="A best guess that hasn't been tested yet.">Unconfirmed</span> Abilities that deal damage but don't sound like spells (Thunderclap, Explosive Grenade, Explosive Shot, Freezing Shot, and Tranquilizing Shot) aren't treated as spells, so they don't either.

[:lucide-arrow-right: Next: Reference](../reference/index.md)
