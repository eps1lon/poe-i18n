interface StatLocaleDatas {
  [key: string]: StatLocaleData;
}

// generated format from stat_descriptions.ne
interface ParsedDescriptions {
  [key: string]: LanguageDescription;
}

interface LanguageDescription {
  stats: StatIdentifier[];
  languages: Languages;
}

type StatIdentifier = string;

interface Languages {
  [key: string]: Translation[];
}
