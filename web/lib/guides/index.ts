import { GUIDES_PART_1 } from './guidesPart1';
import { GUIDES_PART_2 } from './guidesPart2';
import { GuideArticle } from './types';

export const ALL_GUIDES: GuideArticle[] = [...GUIDES_PART_1, ...GUIDES_PART_2];

export const GUIDES_BY_SLUG: Record<string, GuideArticle> = ALL_GUIDES.reduce(
  (acc, guide) => {
    acc[guide.slug] = guide;
    return acc;
  },
  {} as Record<string, GuideArticle>
);

export const GUIDE_SLUGS = ALL_GUIDES.map((g) => g.slug);
