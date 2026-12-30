import type { Person } from './types.ts';
import { PEOPLE_CORE } from './peopleCore.ts';
import { PEOPLE_EXTENDED } from './peopleExtended.ts';

export const PEOPLE: Person[] = [...PEOPLE_CORE, ...PEOPLE_EXTENDED];

export const PERSON_MAP: Record<string, Person> = Object.fromEntries(
  PEOPLE.map((p) => [p.id, p])
);
