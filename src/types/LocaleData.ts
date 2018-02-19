// this file is inlined into locale-data/index.d.ts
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
export type AnyValue = '#';

export interface Formatter {
  id: string;
  arg: ArrayIndex | ReminderIdentifier;
}

export type ArrayIndex = number;
export type ReminderIdentifier = string;
