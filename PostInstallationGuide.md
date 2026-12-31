# Authoria — Requiem Reforged — Post-installation & Official Options

Do these steps after [installation](InstallationGuide.md) and before you start your character. They cover what to do before your first launch and the optional features that come with Authoria.

## Contents

- [Open Mod Organizer 2](#open-mod-organizer-2)
- [Choose your included options](#choose-your-included-options)
- [Choose your difficulty](#choose-your-difficulty)
- [Performance tuning](#performance-tuning-optional)
- [Controller support](#controller-support-optional)
- [Ultrawide support](#ultrawide-support-optional)
- [Launch the game](#launch-the-game)
- [Continue with character setup](#continue-with-character-setup)

## Open Mod Organizer 2

- Go to your **Authoria - Requiem Reforged installation folder**.
- Launch **ModOrganizer.exe** (MO2) from that folder.

## Choose your included options

In **Mod Organizer 2 (MO2)**, find the **Customization** separator in the left panel. The customization options are in the groups below it.

**Choose your customizations before you start a new character.** Changes outside the Difficulty separator need a new save, unless an option has a documented exception. We still prefer a new game for Authoria - Slower Leveling. Requiem Lite can be enabled at any time. If you're switching an existing character to Easy Mode, follow the difficulty instructions below.

> The screenshot is slightly outdated, but the optional mods are laid out the same way.

<img width="1041" height="423" alt="Customization groups in Mod Organizer 2" src="https://github.com/user-attachments/assets/8c8adb60-2a4a-4f76-9843-c96be1680dd1" />

<details>
<summary><strong>Customization options</strong></summary>

| Group | What to do |
| --- | --- |
| RaceMenu Presets | Add the character presets you want to use here. |
| ENB Presets | Pick the ENB preset you like. If you switch away from Cabbage ENB, disable Cabbage ENB and clear MO2's Overwrite folder. |
| ReShade | Enable everything in this group if you want to use ReShade. |
| Weaker Followers | Lowers follower damage, for when you plan to use several modded followers. See the recommendations below. |
| Authoria - Slower Leveling | Enable for slower early leveling. See [Leveling and perks](GameplayGuide.md#leveling-and-perks) for details. |
| Crafting pulls resources from containers | Enable for shared crafting storage. It's already configured. **Warning: this can be heavy on performance.** |

The follower damage reductions we recommend:

| Number of followers | Reduction |
| --- | --- |
| 1–2 | 25% |
| 3 | 50% |
| More than 3 | 75% |

</details>

## Choose your difficulty

**We strongly recommend Easy Mode for your first Requiem playthrough.** It slows survival needs, increases the damage you deal, reduces the damage you take, and adjusts the economy and stamina costs.

To start a new character in Easy Mode:

1. Before you start your character, enable both **[Requiem Lite 2](https://www.nexusmods.com/skyrimspecialedition/mods/120272)** and **Authoria - Easy Mode Settings** in MO2.
2. During character initialization, choose the **Easy** options when you're asked.
3. In game, open the **Mod Configuration Menu (MCM)**, find **Requiem Lite**, and enable it.

**Already finished initialization?** You can enable Requiem Lite at any time. You don't need a new character to switch to an easier difficulty.

1. Exit Skyrim completely.
2. Enable **Requiem Lite 2** in MO2.
3. Relaunch the game and load your save.
4. Open **MCM Recorder** in the MCM and run the **`Authoria_Easy`** recording yourself. This applies Authoria's Easy Mode settings.
5. Open **Requiem Lite** in the MCM and enable it by hand. MCM Recorder does not do this for you.

**[Engaging Combat - Keep Combat Dynamic at Higher Levels](https://www.nexusmods.com/skyrimspecialedition/mods/132625?tab=description)** can be enabled or disabled before or during your playthrough.

## Performance tuning (optional)

* We encourage you to enable the optional **Texture Downscaler** mod unless you have at least 16 GB of VRAM. With 10 GB of VRAM or less, we consider it a functional *necessity*.
* You can reinstall **Texture Downscaler** to switch between several performance presets.

## Controller support (optional)

Controller support is fully built into Authoria, but all the related mods are **disabled by default** so you only get them if you want them. To turn it on:

1. Scroll to the **`Controller Setup`** separator in MO2.
2. **Enable all the disabled mods in the separator**:

  ![image](https://github.com/user-attachments/assets/c88e097c-b34c-415c-a39e-d00d28f15776)  

- and that's it.

## Ultrawide support (optional)

Authoria supports **21:9** and **32:9**, with a separate MO2 mod for each aspect ratio. The related mods are disabled by default.

1. Find the separator for your monitor's aspect ratio in MO2.
2. Enable all the disabled mods for your aspect ratio.

Use the group that matches your display. The 21:9 and 32:9 options are separate mods.

## Launch the game

- Make sure **`Authoria - Requiem Reforged`** is selected as the modlist in the **top-right executable dropdown** in MO2.
- Click **Run** to start the game.

>  **Important Warning: Never Click "Unlock" in MO2**
>
> Do **not** click **"Unlock"** in Mod Organizer 2 while Authoria - Requiem Reforged is launching or running.
>
> **The game may take several minutes to launch depending on your system specs.**  
> That’s normal. Be patient. If it’s taking forever, your PC might just be a potato in disguise. Don’t take it out on MO2.
>
> MO2 unlocks by itself once the game has fully closed.  
> Clicking "Unlock" yourself can break the virtual file system, sever mod links, or corrupt your entire install.

## Continue with character setup

Next is [Creating your character](GameplayGuide.md#creating-your-character). Follow the initialization prompts, spend your starting perks, and choose your start.

Then read [First-session settings and controls](GameplayGuide.md#first-session-settings-and-controls) and [Saving and loading](GameplayGuide.md#saving-and-loading). They have the MCM adjustments, keybinds, OBody instructions, and SSSO3 setup.
