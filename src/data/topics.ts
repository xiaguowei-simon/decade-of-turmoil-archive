import type { ResearchTopic } from './types.ts';
import { TOPICS_PART1 } from './topicsPart1.ts';
import { TOPICS_PART2 } from './topicsPart2.ts';

export const TOPICS: ResearchTopic[] = [...TOPICS_PART1, ...TOPICS_PART2];

export const TOPIC_MAP: Record<string, ResearchTopic> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);
