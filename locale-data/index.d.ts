export interface StatLocaleData {
    meta: {
        include?: string;
    };
    data: Descriptions;
}
export interface Descriptions {
    [key: string]: Description;
}
export interface Description {
    stats: string[];
    translations: Translation[];
    no_description?: boolean;
}
export interface Translation {
    matchers: Matcher[];
    text: string;
    formatters: Formatter[];
}
export type ValueRange = [Value, Value];
export type Matcher = ValueRange | Value;
export type Value = AnyValue | number;
export type AnyValue = "#";
export interface Formatter {
    id: string;
    arg: ArrayIndex | ReminderIdentifier;
}
export type ArrayIndex = number;
export type ReminderIdentifier = string;
declare module "poe-i18n/locale-data/*/AchievementItems.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/Achievements.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/ActiveSkills.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/active_skill_gem_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/Ascendancy.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/atlas_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/aura_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/BaseItemTypes.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/beam_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/BuffDefinitions.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/Characters.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/CharacterStartStates.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/Chests.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/chest_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/Commands.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/CraftingBenchOptions.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/CurrencyItems.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/curse_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/DailyMissions.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/debuff_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/gem_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/ItemClasses.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/ItemThemes.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/Labyrinths.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/LabyrinthSecrets.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/leaguestone_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/MapPins.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/map_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/minion_attack_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/minion_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/minion_spell_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/Mods.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/MonsterVarieties.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/monster_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/NPCs.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/offering_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/PantheonPanelLayout.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/PassiveSkills.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/passive_skill_aura_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/passive_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/Prophecies.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/Quest.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/Realms.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/ShopItem.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/ShopToken.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/Shrines.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/SkillGems.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/variable_duration_skill_stat_descriptions.json" {
    const json: StatLocaleData;
    export default json;
}
declare module "poe-i18n/locale-data/*/WarbandsPackMonsters.json" {
    const json: any;
    export default json;
}
declare module "poe-i18n/locale-data/*/WorldAreas.json" {
    const json: any;
    export default json;
}