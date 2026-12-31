# Authoria - Requiem Reforged: Installation Guide

This is the definitive guide to getting this list on your PC, covering:

- [System Requirements](#system-requirements)
- [Prerequisites](#prerequisites)
- [Preparation](#preparation)
- [Downloading](#downloading)
- [Installation](#installation)

Once Wabbajack is done and the list is installed, you will need to continue to the [Post Installation](PostInstallationGuide.md) section.

Disclaimer: this list is NSFW. It is not invasive, but nudity exists and adult content can be found when you go looking for it. [Presentation and adult content](GameplayGuide.md#presentation-and-adult-content) says what is in there.

## System Requirements

### My system specs

This is the PC the list is built and tested on.

| Component | Specs |
|-----------|-------|
| CPU | Intel Core i9-14900K |
| GPU | NVIDIA GeForce RTX 5090 (32GB) |
| RAM | 64GB DDR5-6400 |
| Storage | 2TB NVMe M.2 SSD (PCIe Gen 5) |

### What your PC needs

| Component | 🟡 Minimum (playable; see the Texture Downscaler guidance) | 🟢 Recommended |
|-----------|-------------------------------------------------------------|----------------|
| CPU | Intel Core i5 (11th Gen) / AMD Ryzen 5 (5000 series) | Intel Core i7 (13th Gen) / AMD Ryzen 7 (7000 series) |
| RAM | 32GB DDR4 | 32GB DDR5 |
| Pagefile | 40GB | 40GB |
| Storage | Internal SATA SSD | NVMe M.2 SSD |
| GPU | NVIDIA RTX 3000 series / AMD RX 6000 series | NVIDIA RTX 4000 series / AMD RX 7000 XT |
| VRAM | <16GB | 16GB |
| Disk space | ~256GB download / ~525GB installed / ~780GB total | ~256GB download / ~525GB installed / ~780GB total |

## Prerequisites

Wabbajack and Skyrim both need these installed:

- [Microsoft Visual C++ Redistributable](https://aka.ms/vs/17/release/vc_redist.x64.exe)
- [.NET SDK](https://dotnet.microsoft.com/download). You need both .NET 8 and .NET 9.
- [.NET Framework](https://dotnet.microsoft.com/download/dotnet-framework)

Not sure if you already have them? Install them again. They will update or repair themselves.

Three things are hard requirements:

- **You must own Skyrim Anniversary Edition (AE).** Standard Special Edition will not work. The list needs the full AE with all Creation Club content.
- **Install on an internal SSD.** An HDD or any external drive gives you long load times, freezing, and crashes.
- **Skyrim must be set to English.** [How to change Skyrim's language](https://help.bethesda.net/app/answers/detail/a_id/651/~/how-do-i-change-the-language-in-skyrim%3F)

## Preparation

1. **Make a clean Skyrim AE install.**
   This video shows every step below: [GamerPoets: Clean Skyrim Setup Guide](https://www.youtube.com/watch?v=B1QyAj4c564&ab_channel=GamerPoets)

    - Uninstall Skyrim in Steam if you have it installed.
    - Go to `Documents\My Games\Skyrim Special Edition` and delete everything in it. Back it up first if you want to keep it.
    - Install Skyrim Anniversary Edition in Steam.
    - Launch Skyrim once through Steam. Go to the main menu, download the Creation Club content from the popup, then close the game. Do not change any settings or start a game.

2. **Make two folders.**
   You need one for the list and one for the downloaded mods. This guide calls them `\modlists` and `\downloaded mods`, but you can name them anything. They can be on different drives, as long as each drive has enough free space.

3. **Add antivirus exclusions for both folders.**

    - In Windows Defender, open `Windows Security` -> `Virus and Threat Detection` -> `Manage settings`.
    - Scroll all the way down to Exclusions and click `Add or remove exclusions`.
    - Add the two folders you just made.
    - Turn off Smart App Control if your Windows has it.
    - If you use a different antivirus, add the exclusions however it wants them.

## Downloading

1. **Get Wabbajack.**
   Download the latest version from [wabbajack.org](https://www.wabbajack.org/).

2. **Find the list.**

    - Open Wabbajack and click the **Modlists Browser** tab.
    - In the upper-left corner, turn on **Show Unofficial Lists**.
    - Search for **Authoria - Requiem Reforged** and click it.

3. **Pick your two locations.**

    - **Download Location** is where Wabbajack keeps the mod archives. Pick your `\downloaded mods` folder.
    - **Installation Location** is where the list is installed and run from. Make an `\Authoria` folder inside your `\modlists` folder and pick that. It has to be on an SSD.

## Installation

1. **Click Start.**
   Wabbajack does the rest. If a file fails to download, it tells you which one.

    Optional: [watch Biggie's Wabbajack install guide](https://www.youtube.com/watch?v=nApuOZWp12c&ab_channel=biggie_boss).

2. **While Wabbajack is running:**

    - Join the [Discord server](https://discord.gg/J6VkyeXDUv) and ask us anything.
    - Read the [Gameplay Guide](GameplayGuide.md).

## After installation

Do [Post-installation & Official Options](PostInstallationGuide.md) before you start a character. The [Gameplay Guide](GameplayGuide.md) covers character initialization, saving, controls, and player reference material.
