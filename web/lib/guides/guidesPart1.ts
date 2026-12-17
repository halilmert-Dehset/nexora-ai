import { GuideArticle } from './types';

export const GUIDES_PART_1: GuideArticle[] = [
  {
    slug: 'google-meta-description-pixel-width-guide',
    title: 'Google Meta Description Length Explained: Pixel Width vs. Character Count',
    metaDescription: 'Learn why Google truncates search snippets by pixel width (~960px desktop, ~680px mobile), how often snippets are rewritten, and how to write high-CTR meta descriptions.',
    category: 'SEO & Search',
    readTimeMinutes: 7,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Why counting characters alone is not enough for Google SERPs—and how proportional font widths, mobile viewports, and query bolding affect your click-through rate.',
    keyTakeaways: [
      'Google measures search snippets by rendered pixel width rather than a fixed character quota.',
      'Desktop snippets generally fit ~920–960 pixels (~150–160 characters), while mobile viewports truncate closer to ~680 pixels (~115–120 characters).',
      'Front-loading your core value proposition in the first 115 characters protects your message across both mobile and desktop screens.',
      'Even well-crafted meta descriptions are dynamically rewritten by Google when on-page body copy matches a long-tail query more directly.'
    ],
    sections: [
      {
        heading: 'Why Character Counts Are Only an Approximation',
        paragraphs: [
          'Most SEO checklists repeat a convenient rule of thumb: keep meta descriptions under 160 characters. While helpful as a quick drafting guideline, search engines do not actually enforce a strict character limit. Instead, Google renders search result snippets inside a fixed-width HTML container measured in pixels.',
          'Because Google displays search snippets in a proportional sans-serif font (Arial on most desktop browsers and Roboto on Android), different characters occupy dramatically different horizontal widths. An uppercase "W" or "M" consumes nearly four times the horizontal pixel space of a lowercase "i", "l", or "t". A 155-character description filled with uppercase acronyms and wide letters can truncate prematurely, whereas a 165-character description made of narrow lowercase letters may display completely intact.'
        ],
        callout: {
          title: 'Practical Width Reality',
          body: 'Publishing date prefixes (such as "Dec 18, 2026 — ") also consume roughly 90 to 110 pixels of your snippet container on blog posts and news pages, reducing the space left for your actual description by about 15 to 20 characters.'
        }
      },
      {
        heading: 'Desktop vs. Mobile Snippet Display Benchmarks',
        paragraphs: [
          'Over 60% of global search queries occur on mobile devices, yet many writers only inspect their search snippets on wide desktop monitors. When a description exceeds the mobile container threshold, Google appends a trailing ellipsis ("...") that can slice right through your call-to-action or key metric.',
          'Use the comparison table below as a practical drafting reference when preparing metadata for landing pages, guides, and product pages.'
        ],
        table: {
          caption: 'Estimated Google SERP Meta Description Display Limits',
          headers: ['Device Viewport', 'Approx. Pixel Limit', 'Typical Character Range', 'Drafting Strategy'],
          rows: [
            ['Desktop (Standard)', '~920 – 960 px', '145 – 158 characters', 'Full value proposition + secondary benefit + CTA'],
            ['Desktop (With Date)', '~810 – 850 px', '125 – 140 characters', 'Keep sentences tighter; avoid filler openings'],
            ['Mobile (Standard)', '~680 – 720 px', '110 – 120 characters', 'Front-load primary benefit in the opening clause'],
            ['Too Short (Risk)', '< 550 px', 'Under 90 characters', 'Under-utilizes SERP real estate compared to rivals']
          ]
        }
      },
      {
        heading: 'Why Google Rewrites Meta Descriptions (and How to Reduce It)',
        paragraphs: [
          'Industry-wide SERP studies consistently show that Google replaces custom meta descriptions on roughly 60% to 70% of search queries. This is not a technical penalty or an indexing error. When a user searches for a highly specific long-tail phrase that appears in your third paragraph rather than your meta tag, Google dynamically stitches together an excerpt from the page body to prove relevance to the searcher.',
          'You cannot force Google to use your meta description 100% of the time, but you can significantly increase retention rates by avoiding vague marketing slogans and writing concrete, query-aligned summaries.'
        ],
        bulletPoints: [
          'Match the primary search intent directly: if users want a calculator or checklist, explicitly mention the deliverable in the first sentence.',
          'Avoid duplicate descriptions across paginated or templated pages—Google almost always discards boilerplate copy.',
          'Include natural variations of your primary topic so Google bolds matching terms in the search result, increasing visual contrast.',
          'Skip quotation marks (") inside HTML meta attributes unless properly escaped, as unescaped double quotes can break CMS rendering.'
        ]
      },
      {
        heading: 'Before-and-After Examples of High-CTR Meta Descriptions',
        paragraphs: [
          'Weak meta descriptions merely restate the page title or rely on empty superlatives like "best in the world." Strong meta descriptions specify what the reader gets, remove friction (such as cost or sign-up requirements), and fit comfortably inside both desktop and mobile containers.',
          'Weak Example (178 chars — truncates and lacks specificity): "Welcome to our website where you can find the best free online word counter tool for all your writing needs, essays, blogs, and assignments with amazing features and fast results today!"',
          'Strong Example (146 chars — front-loaded, concrete, safe across devices): "Count words, characters, and double-spaced essay pages in real time. Free browser-based counter with reading time estimates and zero sign-up."'
        ]
      }
    ],
    relatedTool: {
      name: 'Meta Description Character Counter & SERP Preview',
      href: '/tools/word-counter/meta-description-counter',
      description: 'Test your meta description live across desktop (~960px) and mobile (~680px) Google SERP previews.'
    },
    relatedGuideSlugs: ['apa-mla-chicago-title-case-rules', 'youtube-seo-metadata-discovery-guide']
  },

  {
    slug: 'apa-mla-chicago-title-case-rules',
    title: 'APA vs. MLA vs. Chicago Title Case Rules: The Complete Comparison Guide',
    metaDescription: 'Understand the exact capitalization differences between APA 7th Edition, MLA 9th Edition, and The Chicago Manual of Style with side-by-side headline examples.',
    category: 'Writing & Style Guides',
    readTimeMinutes: 8,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Stop guessing whether "with", "from", or "is" should be capitalized. A clear breakdown of how major academic and editorial manuals treat prepositions, hyphenated words, and subtitles.',
    keyTakeaways: [
      'Every major style manual agrees on capitalizing the first word, the last word, and all nouns, pronouns, verbs, adjectives, and adverbs.',
      'APA 7th Edition capitalizes all words of four or more letters—including prepositions like "With", "From", and "Over".',
      'Chicago (CMOS) and MLA 9th Edition keep prepositions lowercase regardless of length (such as "through" and "between") unless they start or end the title.',
      'Short verbs like "Is", "Are", "Be", and "Was" are ALWAYS capitalized in every style guide despite having only two or three letters.'
    ],
    sections: [
      {
        heading: 'The Universal Rules Every Style Guide Agrees On',
        paragraphs: [
          'Title case—sometimes called headline style—is the standard capitalization format for book titles, research paper headings, news headlines, and web articles. Although academic and journalistic style manuals diverge on edge cases, they share a foundational core that covers roughly 90% of English headlines.',
          'Regardless of whether your professor or editor requires APA, MLA, or Chicago style, always apply these non-negotiable rules first:'
        ],
        bulletPoints: [
          'Always capitalize the first word of the title and the final word of the title, even if it is a short preposition or article.',
          'Always capitalize the first word immediately following a colon (:), em dash (—), or terminal punctuation inside a title.',
          'Capitalize all major parts of speech: nouns, pronouns (It, They, Her), verbs (Is, Are, Be, Run), adjectives, and adverbs.',
          'Keep articles (a, an, the) and coordinating conjunctions (for, and, nor, but, or, yet, so) lowercase when they appear in the middle of a title.'
        ]
      },
      {
        heading: 'Where APA, MLA, and Chicago Disagree: Prepositions',
        paragraphs: [
          'The single biggest source of confusion in title capitalization is how each manual handles prepositions of four or more letters—words like "with", "from", "into", "over", "between", "through", and "against".',
          'APA 7th Edition simplifies the decision with a strict letter-count threshold: any word with four or more letters is capitalized, period. By contrast, The Chicago Manual of Style (CMOS) and MLA 9th Edition prioritize grammatical function over word length, keeping prepositions lowercase even if they have seven or eight letters.'
        ],
        table: {
          caption: 'Side-by-Side Capitalization Rules Across Major Style Guides',
          headers: ['Rule Category', 'APA 7th Edition', 'MLA 9th Edition', 'Chicago (CMOS)'],
          rows: [
            ['Prepositions (3 letters or fewer: in, on, at, to)', 'Lowercase', 'Lowercase', 'Lowercase'],
            ['Prepositions (4+ letters: with, from, through)', 'Capitalize (With, From)', 'Lowercase (with, from)', 'Lowercase (with, from)'],
            ['Short Verbs (is, are, be, was)', 'Capitalize (Is, Are)', 'Capitalize (Is, Are)', 'Capitalize (Is, Are)'],
            ['First Word After a Colon', 'Capitalize', 'Capitalize', 'Capitalize'],
            ['Reference List Book/Article Titles', 'Sentence case!', 'Title Case', 'Title Case']
          ]
        }
      },
      {
        heading: 'Tricky Edge Cases: Phrasal Verbs, Hyphens, and "To"',
        paragraphs: [
          'Automated title case tools rely on word lists rather than full grammatical parsing, which means human editors should always review three notorious edge cases before publishing.',
          'First, watch out for phrasal verbs. Words like "up", "down", "off", and "out" are prepositions in some contexts ("Walking down the Street") but function as adverbs inside phrasal verbs ("How to Back Up Your Files" or "Turn Down the Noise"). When a word is part of a phrasal verb, capitalize it.',
          'Second, look closely at hyphenated compounds. In APA style, both parts of a hyphenated major compound are capitalized (e.g., "Self-Report Measures" or "Long-Term Memory"). In Chicago style, the second element is capitalized unless it is an article, preposition, or coordinating conjunction (e.g., "Up-to-Date Guide" vs. "High-Quality Results").',
          'Third, remember that APA 7th Edition uses Title Case for headings inside the body of your paper, but strictly requires Sentence case for article and book titles listed in the References section at the end of your document.'
        ]
      },
      {
        heading: 'Real-World Examples Formatted by Style',
        paragraphs: [
          'Consider the raw draft title: "a practical guide to writing essays with clarity through active voice". Notice how the exact same sentence changes depending on the required style manual:',
          'APA 7th Edition: "A Practical Guide to Writing Essays With Clarity Through Active Voice" (4-letter prepositions "With" and "Through" are capitalized).',
          'MLA 9th & Chicago Style: "A Practical Guide to Writing Essays with Clarity through Active Voice" (all prepositions remain lowercase regardless of letter count).'
        ]
      }
    ],
    relatedTool: {
      name: 'Title Case Converter & Headline Tool',
      href: '/tools/case-converter/title-case-converter',
      description: 'Convert headlines and academic headings to clean Title Case in one click directly in your browser.'
    },
    relatedGuideSlugs: ['common-app-college-essay-structure-guide', 'google-meta-description-pixel-width-guide']
  },

  {
    slug: 'common-app-college-essay-structure-guide',
    title: 'Common App & UC PIQ Word Limits: How to Structure a Winning College Essay',
    metaDescription: 'A complete structural guide to the Common Application 650-word personal essay and UC 350-word Personal Insight Questions, including ideal pacing and editing checklists.',
    category: 'Academic & Admissions',
    readTimeMinutes: 8,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Admissions portals strictly enforce automated word cutoffs. Learn how to budget every paragraph of your 650-word Common App essay or 350-word UC response without losing your voice.',
    keyTakeaways: [
      'The Common Application personal statement enforces a hard floor of 250 words and a strict ceiling of 650 words.',
      'University of California (UC) applicants answer 4 of 8 Personal Insight Questions, each strictly capped at 350 words.',
      'Aiming for 550–620 words on the Common App gives you narrative depth while leaving a safe buffer against word-processor counting discrepancies.',
      'Titles count toward your total word budget in online portals—most admissions counselors recommend omitting a title entirely.'
    ],
    sections: [
      {
        heading: 'Why Admissions Portals Enforce Hard Word Cutoffs',
        paragraphs: [
          'Admissions officers at selective universities often read 30 to 50 applications per day during peak review season. Strict word limits serve two practical purposes: they keep evaluation timelines manageable, and they test whether an applicant can communicate complex personal reflections with discipline and clarity.',
          'Unlike classroom essays where a teacher might accept a paper that runs 5% over the assigned target, digital application portals enforce programmatic input caps. If you paste a 665-word draft into the Common App text box, the final 15 words are physically sliced off before submission—potentially erasing your closing sentence.'
        ]
      },
      {
        heading: 'Word Budget Breakdown: How to Pace a 650-Word Essay',
        paragraphs: [
          'One of the most common structural mistakes applicants make is spending 400 words setting up the backstory and leaving only 100 words for reflection and personal growth. Admissions committees care far more about how you think and what you learned than about a chronological play-by-play of an event.',
          'A balanced 600-to-640-word Common App personal statement typically allocates its word budget across four clear phases:'
        ],
        table: {
          caption: 'Recommended Word Allocation for a 650-Word Common App Essay',
          headers: ['Essay Section', 'Target Word Budget', 'Primary Objective'],
          rows: [
            ['Opening Hook & Context', '80 – 110 words', 'Drop the reader into a specific moment or question without cliché definitions.'],
            ['Core Challenge / Narrative', '180 – 220 words', 'Show concrete actions, obstacles, or turning points using specific details.'],
            ['Reflection & Insight', '200 – 240 words', 'Explain how your perspective shifted, what values emerged, and why it matters.'],
            ['Forward-Looking Conclusion', '70 – 90 words', 'Connect your insight to who you are today and how you will contribute on campus.']
          ]
        }
      },
      {
        heading: 'Common App vs. UC Personal Insight Questions (PIQs)',
        paragraphs: [
          'Students applying to both private universities (via Common App) and the University of California system often try to recycle the exact same writing style for both portals. That is usually a mistake. The Common App rewards narrative storytelling and reflective voice across 650 words, whereas UC admissions explicitly advise students to treat the 350-word PIQs more like structured interview answers.',
          'In a 350-word UC PIQ, you have no space for extended metaphors or slow scene-setting. Open directly with your concrete example, quantify your impact where possible (hours, people helped, outcomes achieved), and dedicate the second half to what you learned and how it shaped your academic or community goals.'
        ]
      },
      {
        heading: 'How to Cut 100 Words Without Weakening Your Story',
        paragraphs: [
          'Nearly every strong first draft runs 15% to 25% over the limit. Trimming your essay is not about deleting entire memories; it is about tightening sentence mechanics so every word carries weight.'
        ],
        bulletPoints: [
          'Remove throat-clearing openers like "Throughout my entire life, I have always believed that..." and start directly with the action.',
          'Replace weak verb-plus-adverb pairs ("ran very quickly", "really struggled") with precise single verbs ("sprinted", "wrestled").',
          'Cut redundant transitions ("Furthermore, in addition to this fact...") and let logical paragraph flow connect your ideas.',
          'Paste your final draft into the official portal preview box 24 hours before the deadline to catch hyphenation or smart-quote counting differences.'
        ]
      }
    ],
    relatedTool: {
      name: 'College Essay Word Counter (Common App & UC PIQ)',
      href: '/tools/word-counter/college-essays',
      description: 'Track your draft live against Common App (650 max), UC PIQ (350 max), and supplemental essay limits.'
    },
    relatedGuideSlugs: ['apa-mla-chicago-title-case-rules', 'reading-speed-wpm-speech-pacing-guide']
  },

  {
    slug: 'reading-speed-wpm-speech-pacing-guide',
    title: 'Reading Speed (WPM) & Speech Pacing Guide for Writers and Presenters',
    metaDescription: 'Learn average adult silent reading speeds (200–250 WPM) versus clear public speaking speeds (120–150 WPM) and how to time blog posts, podcasts, and keynotes accurately.',
    category: 'Content & Speaking',
    readTimeMinutes: 6,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Why a 1,000-word article takes 4 minutes to read silently but nearly 8 minutes to deliver on stage—and how to calibrate your script length for any audience.',
    keyTakeaways: [
      'Average adult silent reading speed for English non-fiction is roughly 200 to 250 words per minute (WPM).',
      'Clear, authoritative public speaking runs much slower—typically 120 to 140 WPM—to allow for breathing, emphasis, and audience comprehension.',
      'Technical documentation, legal contracts, and ESL reading drop silent reading speeds down to 120–150 WPM.',
      'Always add 15–20 seconds per visual slide, chart, or live demo when timing a presentation.'
    ],
    sections: [
      {
        heading: 'Silent Reading Speed vs. Spoken Delivery Speed',
        paragraphs: [
          'One of the most frequent timing errors made by first-time keynote speakers, YouTubers, and students preparing classroom presentations is estimating speech length based on how fast they read their script silently in their head. Silent reading bypasses vocal articulation, breath pauses, and audience reaction time.',
          'Psychological meta-analyses of adult reading rates show that most native English speakers read general non-fiction silently at approximately 200 to 250 words per minute. However, when speaking aloud clearly into a microphone or to a room, conversational pacing averages 130 to 150 words per minute—and formal TED-style presentations often intentionally slow down to 120–130 WPM during key arguments.'
        ]
      },
      {
        heading: 'Word Count to Time Conversion Reference Table',
        paragraphs: [
          'Use the benchmark table below to map your target word count to realistic silent reading durations and spoken delivery windows.'
        ],
        table: {
          caption: 'Estimated Duration by Word Count and Context',
          headers: ['Word Count', 'Technical Silent (130 WPM)', 'Web Article (200 WPM)', 'Fast Skim (260 WPM)', 'Clear Speech (130 WPM)'],
          rows: [
            ['250 words', '1 min 55 sec', '1 min 15 sec', '0 min 58 sec', '1 min 55 sec'],
            ['500 words', '3 min 51 sec', '2 min 30 sec', '1 min 55 sec', '3 min 51 sec'],
            ['1,000 words', '7 min 42 sec', '5 min 00 sec', '3 min 51 sec', '7 min 42 sec'],
            ['1,500 words', '11 min 32 sec', '7 min 30 sec', '5 min 46 sec', '11 min 32 sec'],
            ['2,500 words', '19 min 14 sec', '12 min 30 sec', '9 min 37 sec', '19 min 14 sec']
          ]
        }
      },
      {
        heading: 'Why Displaying Reading Time Improves Web Engagement',
        paragraphs: [
          'Major publishing platforms popularized the "5 min read" header label because it reduces psychological uncertainty. Readers scrolling on mobile phones hesitate to start a dense article if they cannot tell whether it requires two minutes or twenty minutes.',
          'When calibrating blog posts, remember that formatting directly affects perceived speed. Long walls of unbroken text cause readers to re-read lines and abandon pages, whereas short paragraphs, descriptive subheadings, and scannable bullet lists allow readers to move comfortably through a 1,500-word guide in 6 to 7 minutes.'
        ]
      },
      {
        heading: 'Practical Rehearsal Tips for Timed Presentations',
        paragraphs: [
          'If you have a strict 10-minute speaking slot at a conference, webinar, or pitch meeting, never write a 10-minute script. Aim for a 1,050-to-1,150-word script (roughly 8 to 8.5 minutes of pure speech) so you have breathing room for slide transitions, pauses after key statistics, and unexpected audience laughter or questions.',
          'Record yourself reading the script aloud at least once. Nervous presenters tend to accelerate to 170+ WPM on stage, which makes complex ideas harder to follow. Marking deliberate pause cues ("[PAUSE]") directly inside your speaker notes helps maintain a confident 130 WPM rhythm.'
        ]
      }
    ],
    relatedTool: {
      name: 'Reading Time & Speech Duration Calculator',
      href: '/tools/word-counter/reading-time-calculator',
      description: 'Calculate exact minute and second estimates for 130, 200, and 260 WPM silent reading and spoken delivery.'
    },
    relatedGuideSlugs: ['common-app-college-essay-structure-guide', 'youtube-seo-metadata-discovery-guide']
  }
];
