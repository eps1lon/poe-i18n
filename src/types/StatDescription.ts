import { StatLocaleData, Translation } from './LocaleData';

export interface StatLocaleDatas {
  [key: string]: StatLocaleData;
}

// generated format from stat_descriptions.ne
export interface ParsedDescriptions {
  [key: string]: LanguageDescription;
}

export interface LanguageDescription {
  stats: StatIdentifier[];
  languages: Languages;
}

export type StatIdentifier = string;

export interface Languages {
  [key: string]: Translation[];
}
