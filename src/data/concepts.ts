import type { ConceptEntry } from './types.ts';
import { CONCEPTS_PART1 } from './conceptsPart1.ts';
import { CONCEPTS_PART2 } from './conceptsPart2.ts';

export const CONCEPTS: ConceptEntry[] = [...CONCEPTS_PART1, ...CONCEPTS_PART2];

export const CONCEPT_MAP: Record<string, ConceptEntry> = Object.fromEntries(
  CONCEPTS.map((c) => [c.id, c])
);
