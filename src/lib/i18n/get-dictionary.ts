import { en } from "@/messages/en";
import { id, type DictionaryShape } from "@/messages/id";
import type { Locale } from "./config";

const dictionaries: Record<Locale, DictionaryShape> = { id, en };

export function getDictionary(locale: Locale): DictionaryShape {
  return dictionaries[locale];
}
