# Authoria — Requiem Reforged — Safe Customization Practices

These are habits that keep your own changes separate, easy to follow, and easier to undo. They don't guarantee compatibility or save safety. Any change to the modlist falls under Rule 11.

## Rule 11 – Modlist Modification Disclaimer

If you modify or tweak **Authoria - Requiem Reforged** in any way, you do it at your own risk. That includes adding mods, changing load order, editing settings, and rebuilding components.

> **You have effectively voided your warranty.**

We absolutely encourage learning and modding, but please understand that:

- **Neither I nor the admin team are obligated to help troubleshoot issues** caused by your own edits or changes to the list.
- We can't guarantee support for lists that differ from the officially published Wabbajack version.
- If something breaks because of your changes, it’s your responsibility to fix it.

Thank you for respecting the work that went into Authoria - Requiem Reforged, and for being part of the community!

## Contents

- [Start with a separate MO2 profile](#start-with-a-separate-mo2-profile)
- [Keep original mod files intact](#keep-original-mod-files-intact)
- [Keep tool outputs separate where practical](#keep-tool-outputs-separate-where-practical)
- [Check compatibility before making changes](#check-compatibility-before-making-changes)
- [Make changes in small steps](#make-changes-in-small-steps)
- [Plan a way back](#plan-a-way-back)
- [Related guides](#related-guides)

## Start with a separate MO2 profile

1. Open the profile manager from MO2's profile dropdown.
2. Select the shipped Authoria profile and choose **Copy**.
3. Give the copy a clear name, such as **Authoria - Custom**.
4. Select the copied profile before you change which mods are enabled or the plugin order.

Keep the shipped profile as your reference for the original setup.

**A copied profile does not create independent copies of installed mods.** All profiles in the same MO2 instance share the mod folders, so editing or deleting those files can affect the original profile too. Do not treat a profile copy as a complete backup of the installation.

## Keep original mod files intact

- Put your own file edits in a separately named mod instead of editing the shipped files. Copy only the files you plan to change, and keep their folder paths.
- If you reinstall a mod to pick different installer options, give your version a different name. If you want to keep the original setup, don't merge it into the original mod folder or replace it.
- Check file conflicts and plugin order after you enable your version. Don't assume an added mod belongs at the bottom of both panes.
- Write down which files and options you changed.

Disabling a mod in a profile and deleting its installed folder are different things. Deleting a shared mod folder affects every profile that uses it. Disabling a mod can still break dependencies or an existing save. Neither one is automatically safe.

## Keep tool outputs separate where practical

If you have the storage, make separately named output mods for your own tool runs, and check the destination before you start each tool. A custom profile on its own does not redirect tool output paths or protect the files in a shipped output mod.

For Authoria's tool instructions, output paths, plugin names, rerun conditions, and order, follow the [Tool Running Guide](https://github.com/Authoria-Modding/Authoria-Requiem-Reforged/blob/main/Authoria_Tool_Running_Guide.md). Don't swap those steps for a generic tool checklist.

The Tool Running Guide lets you reuse the Pandora outputs, and replace the contents of the original LOD outputs when space is tight. You can still do both. If you do, the original profile no longer has an untouched copy of the shared output files you replaced. Decide how you'll restore those files before you overwrite or delete them.

Don't clear MO2's Overwrite folder without looking. Check what's in it and follow the instructions for what you're doing. The ENB-switching steps are in [Post-installation & Official Options](PostInstallationGuide.md#choose-your-included-options).

## Check compatibility before making changes

Read each mod's requirements, compatibility notes, installation instructions, and relevant author comments. If your change touches Authoria's Requiem integration, body setup, NPC appearance handling, seasons, or generated outputs, take those into account.

Check file conflicts in MO2. For plugin changes, look at the affected records and dependencies in xEdit. A game that launches doesn't mean the mod is compatible. A recommended position from another modlist is not an Authoria load-order instruction.

Keep the curated plugin order as your reference. Don't re-sort the whole list automatically to fit in something of your own. Work out where that change and its patches need to go.

## Make changes in small steps

- Make one change, or a small related set of changes, at a time.
- Write down the mod version, installer selections, priority, plugin position, settings edits, and any outputs you regenerated.
- Check for missing dependencies and unexpected conflicts before you launch.
- Test the thing you changed as well as startup. The game loading doesn't prove that quests, combat, NPCs, or seasonal worldspaces are unaffected.
- Use a separate test character when you're looking into changes that might affect a playthrough. Testing does not override a requirement to start a new game.

The Tool Running Guide says rerunning the **Reqtificator is not save safe**. Keep that warning in mind. A copied profile or a successful tool run does not make an existing save compatible with rebuilt patches.

## Plan a way back

Keep the original mod files and outputs where you can, and back up any files you plan to replace. Write down the original settings and load order before you change them.

Keep your saves from before the changes apart from your test saves. Reverting files doesn't necessarily undo changes already stored in a save. Don't assume that switching back to the original profile repairs a save made with different mods or generated patches.

When you're looking into a problem, work out which changes are yours and which version of the guide you followed. The Rule 11 disclaimer above still applies. These habits don't promise troubleshooting support.

## Related guides

- [Post-installation & Official Options](PostInstallationGuide.md): included options and first-launch preparation.
- [Tool Running Guide](https://github.com/Authoria-Modding/Authoria-Requiem-Reforged/blob/main/Authoria_Tool_Running_Guide.md): the separate technical guide.
- [Rule 11 Video Guides](https://www.youtube.com/playlist?list=PLF-HXyx5H2BMhZjI4aq2aBsvNlsSdrWX_).

>
> Credits: https://www.themoddingbordello.com/guides/sos-rule-11-guide
>
