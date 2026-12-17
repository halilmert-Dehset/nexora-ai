import { GuideArticle } from './types';

export const GUIDES_PART_2: GuideArticle[] = [
  {
    slug: 'password-entropy-cryptographic-security-guide',
    title: 'Password Entropy Explained: Why Length Beats Complexity in Modern Security',
    metaDescription: 'Understand how password entropy (bits) is calculated, why 16+ random characters outperform short complex passwords, and how NIST SP 800-63B guidelines work.',
    category: 'Cybersecurity',
    readTimeMinutes: 7,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Why "P@ssw0rd1!" gets cracked in milliseconds by modern GPUs—and how cryptographic entropy, character pools, and password managers actually keep accounts safe.',
    keyTakeaways: [
      'Password strength is measured in bits of entropy: E = L × log2(R), where L is length and R is the character pool size.',
      'Adding just two extra random characters increases brute-force difficulty exponentially more than substituting "a" with "@".',
      'NIST SP 800-63B recommends prioritizing length (at least 12–16+ characters) and banning compromised passwords over forcing arbitrary periodic resets.',
      'True security requires unique passwords per account, generated locally via cryptographically secure randomness (such as Web Crypto API).'
    ],
    sections: [
      {
        heading: 'What Is Password Entropy and How Is It Calculated?',
        paragraphs: [
          'Entropy measures unpredictability in bits. Every single bit of entropy doubles the number of guesses an attacker must attempt in a brute-force search. For a truly random password where every character is chosen independently with equal probability, entropy is calculated with the formula: Entropy = Length × log2(Pool Size).',
          'For example, a character pool containing only lowercase English letters has 26 possibilities (~4.7 bits per character). Combining uppercase letters (26), lowercase letters (26), digits (10), and standard symbols (~32) expands the pool to 94 characters (~6.55 bits per character). A 16-character truly random password from a 94-character pool delivers roughly 105 bits of entropy—an astronomical search space.'
        ],
        callout: {
          title: 'Why Predictable Substitutions Fail',
          body: 'The formula only applies to genuinely random selections. Human-created passwords like "Summer2026!" or "P@ssw0rd!" have far lower effective entropy because cracking tools like Hashcat run dictionary and "leetspeak" mutation rules before ever attempting pure brute force.'
        }
      },
      {
        heading: 'Entropy Benchmarks Across Password Lengths',
        paragraphs: [
          'Modern multi-GPU cracking rigs can test tens of billions of fast hashes (like MD5 or NTLM) per second, though properly salted slow hashes (Argon2id, bcrypt) dramatically reduce attempt rates. Still, choosing high entropy protects your credentials even if a service suffers a poorly hashed database leak.'
        ],
        table: {
          caption: 'Approximate Entropy of Truly Random Passwords (94-Character Pool)',
          headers: ['Password Length', 'Estimated Entropy', 'Security Assessment', 'Recommended Use Case'],
          rows: [
            ['8 characters', '~52 bits', 'Weak / Outdated', 'Avoid for any online account'],
            ['12 characters', '~78 bits', 'Moderate / Baseline', 'Minimum acceptable for low-risk accounts'],
            ['16 characters', '~105 bits', 'Strong (Recommended)', 'Email, banking, cloud dashboards, work tools'],
            ['24+ characters', '~157+ bits', 'Cryptographic Grade', 'Master passwords, API secrets, root keys']
          ]
        }
      },
      {
        heading: 'Why Client-Side Generation Matters',
        paragraphs: [
          'When generating a password online, you should never rely on a tool that sends requests to a backend server to create your credential. Transmitting generated passwords over the network introduces unnecessary logging and interception risks.',
          'Client-side password generators run directly inside your browser using local memory and cryptographic random number generators. Once you copy the generated string into your password manager and close the tab, nothing is stored on any external server.'
        ]
      },
      {
        heading: 'Modern Password Hygiene Checklist (NIST-Aligned)',
        paragraphs: [
          'Combining high-entropy random generation with sound operational habits eliminates the vast majority of account takeover vectors:'
        ],
        bulletPoints: [
          'Never reuse a password across two different websites—credential stuffing from unrelated breaches is the #1 cause of hacked accounts.',
          'Store unique 16+ character passwords in a reputable password manager so you only need to memorize one strong master passphrase.',
          'Enable hardware-based or app-based Two-Factor Authentication (2FA / Passkeys) on email, financial, and domain registrar accounts.',
          'Avoid SMS-based 2FA where stronger authenticator apps or security keys are supported.'
        ]
      }
    ],
    relatedTool: {
      name: 'Client-Side Password Generator',
      href: '/tools/password-generator',
      description: 'Generate high-entropy, cryptographically strong random passwords locally in your browser with zero server storage.'
    },
    relatedGuideSlugs: ['qr-code-error-correction-print-sizing-guide', 'crypto-leverage-margin-liquidation-guide']
  },

  {
    slug: 'qr-code-error-correction-print-sizing-guide',
    title: 'QR Code Print Sizing, Error Correction & Contrast: A Practical Technical Guide',
    metaDescription: 'Learn how QR code error correction levels (L, M, Q, H), quiet zones, color contrast, and the 10:1 scan-distance ratio prevent unscannable printed QR codes.',
    category: 'Web & Print Utilities',
    readTimeMinutes: 7,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Printed flyers, product labels, and restaurant menus fail to scan for predictable technical reasons. Master quiet zones, static vs. dynamic QR codes, and sizing math before you print.',
    keyTakeaways: [
      'Static QR codes encode your destination URL directly in the matrix—they never expire and require zero paid subscription.',
      'Follow the 10:1 scan-distance rule: a QR code viewed from 100 cm away should be at least 10 cm × 10 cm wide.',
      'Always preserve a clean "quiet zone" (blank margin) of at least 4 modules around all four sides of the code.',
      'Keep dark foreground modules on a light background; inverted (white-on-black) QR codes still fail on many older camera scanners.'
    ],
    sections: [
      {
        heading: 'Static vs. Dynamic QR Codes: Why "Expiring" Codes Happen',
        paragraphs: [
          'Many users are surprised when a QR code they printed on 5,000 business cards suddenly stops working after 14 days and redirects to a billing page. That happens when a generator creates a "dynamic" QR code—meaning the matrix does not encode your actual website URL, but instead encodes a short redirect link controlled by a paid SaaS vendor.',
          'By contrast, a standard static QR code encodes your exact target URL, Wi-Fi credential, or text payload directly into the black-and-white pattern. Because no third-party redirect server sits in the middle, static QR codes work permanently for free as long as your destination webpage remains online.'
        ]
      },
      {
        heading: 'Understanding QR Error Correction Levels (L, M, Q, H)',
        paragraphs: [
          'QR codes use Reed-Solomon error correction, allowing smartphone cameras to reconstruct data even when part of the printed code is scratched, smudged, or partially obstructed. However, higher error correction increases pattern density, requiring slightly larger print sizes.'
        ],
        table: {
          caption: 'QR Code Error Correction Levels Compared',
          headers: ['Level', 'Max Recoverable Damage', 'Pattern Density', 'Best Use Case'],
          rows: [
            ['Level L (Low)', '~7%', 'Lowest (Cleanest)', 'Clean digital screens, short URLs, small stickers'],
            ['Level M (Medium)', '~15%', 'Balanced (Default)', 'Standard business cards, flyers, packaging'],
            ['Level Q (Quartile)', '~25%', 'Medium-High', 'Industrial labels, outdoor posters, restaurant menus'],
            ['Level H (High)', '~30%', 'Highest (Densest)', 'Harsh environments or QR codes with a small center logo']
          ]
        }
      },
      {
        heading: 'The 10:1 Scan Distance Rule & Quiet Zone Requirements',
        paragraphs: [
          'Physical print size depends directly on how far away the user will hold their smartphone. A reliable industry guideline is the 10:1 distance-to-size ratio: divide the expected scanning distance by 10 to find the minimum physical width of your QR code.',
          'For example, a business card scanned from 20 cm away should feature a QR code at least 2 cm × 2 cm (roughly 0.8 inches). A storefront window poster scanned from 1.5 meters away needs a QR code at least 15 cm × 15 cm. Never print a standard URL QR code smaller than 1.5 cm × 1.5 cm, as smartphone autofocus lenses struggle to resolve densely packed modules at close range.'
        ],
        bulletPoints: [
          'Quiet Zone: Leave an uninterrupted white border (at least 4 module widths) around all four edges—never place text or border lines touching the finder squares.',
          'Shorter URLs = Cleaner Codes: Encoding "https://example.com/menu" creates a much simpler, faster-scanning pattern than encoding a 180-character URL loaded with UTM tracking parameters.',
          'High Contrast: Use dark ink (#000000 or deep navy) on matte white paper. Avoid glossy laminates that reflect overhead lights directly into phone cameras.'
        ]
      },
      {
        heading: 'Pre-Print Verification Checklist',
        paragraphs: [
          'Before sending a design file to a commercial printer, print a single test copy at 100% scale on a standard office printer. Scan the physical paper under dim and bright lighting using both an iPhone (iOS Camera) and an Android device. Confirm that the decoded link opens cleanly over HTTPS without typos or broken redirects.'
        ]
      }
    ],
    relatedTool: {
      name: 'Permanent QR Code Generator',
      href: '/tools/qr-code-generator',
      description: 'Generate high-resolution static QR codes directly in your browser with zero expiration and no sign-up.'
    },
    relatedGuideSlugs: ['password-entropy-cryptographic-security-guide', 'google-meta-description-pixel-width-guide']
  },

  {
    slug: 'crypto-leverage-margin-liquidation-guide',
    title: 'Crypto Leverage, Margin & Liquidation Risk: An Educational Math Guide',
    metaDescription: 'Learn how spot vs. leveraged cryptocurrency ROI works, how trading fees affect breakeven prices, and why high leverage drastically narrows liquidation margins.',
    category: 'Finance & Risk Literacy',
    readTimeMinutes: 8,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Leverage amplifies both gains and losses symmetrically—but liquidation is permanent. A clear, math-first breakdown of position sizing, fees, and breakeven thresholds.',
    keyTakeaways: [
      'Spot trading (1x) has no forced liquidation price; leveraged futures positions can be liquidated completely by small routine price swings.',
      'At 10x leverage, an adverse price move of roughly ~9–10% (before maintenance margin and fees) wipes out 100% of your initial margin.',
      'Maker/taker fees and funding rates apply to the total leveraged position size—not just your initial collateral.',
      'This guide is strictly for educational math literacy and risk awareness; it is not financial or investment advice.'
    ],
    sections: [
      {
        heading: 'Spot Trading vs. Leveraged Derivatives: The Core Math',
        paragraphs: [
          'In spot trading, if you purchase $1,000 worth of an asset at $100 per unit (10 units) and the price rises 10% to $110, your profit is $100 (+10% ROI) minus exchange fees. If the price drops 20%, you hold an unrealized loss of -$200, but you still own the underlying 10 units and cannot be forcibly liquidated.',
          'With leveraged perpetual futures, your $1,000 acts as collateral ("margin") to control a larger notional position. At 5x leverage, your $1,000 margin controls a $5,000 position. A +10% price increase generates +$500 (+50% ROI on margin), while a -10% drop produces -$500 (-50% ROI). If losses approach your initial margin minus the exchange’s maintenance margin requirement, the exchange automatically liquidates the position.'
        ],
        callout: {
          title: 'Educational Disclaimer',
          body: 'Cryptocurrency markets are highly volatile and leveraged derivatives carry substantial risk of total capital loss. All formulas and examples in this guide are provided strictly for mathematical education.'
        }
      },
      {
        heading: 'How Leverage Compresses Liquidation Distance',
        paragraphs: [
          'Many beginners underestimate how routine intraday volatility interacts with leverage. In crypto markets, a 3% to 5% price wick within a single hour is common—even during an overall uptrend. Notice how rapidly your safety buffer shrinks as leverage rises:'
        ],
        table: {
          caption: 'Approximate Adverse Price Move to Liquidation (Ignoring Fees & Maintenance Margin)',
          headers: ['Leverage Multiple', 'Notional Position ($1,000 Margin)', 'Approx. Liquidation Move', 'Fee Impact on $1,000 Margin (0.05% x 2)'],
          rows: [
            ['1x (Spot)', '$1,000', 'None (Only at $0)', '$1.00 (0.10% of margin)'],
            ['3x Leverage', '$3,000', '~33.3% adverse move', '$3.00 (0.30% of margin)'],
            ['5x Leverage', '$5,000', '~20.0% adverse move', '$5.00 (0.50% of margin)'],
            ['10x Leverage', '$10,000', '~10.0% adverse move', '$10.00 (1.00% of margin)'],
            ['20x Leverage', '$20,000', '~5.0% adverse move', '$20.00 (2.00% of margin)']
          ]
        }
      },
      {
        heading: 'The Hidden Cost: Fees and Funding Rates on Notional Size',
        paragraphs: [
          'A critical mathematical reality that catches inexperienced traders off guard is that exchange trading fees are calculated on the full leveraged notional value, not on your initial collateral. At 20x leverage, a standard 0.05% taker fee on entry and 0.05% on exit equals 0.10% of the notional position—which translates to 2.00% of your actual margin just to open and close the trade at breakeven.',
          'Additionally, perpetual futures contracts charge periodic funding rates (typically every 8 hours). Holding a crowded leveraged position for several days can steadily erode margin even if the market price moves sideways.'
        ]
      },
      {
        heading: 'Risk Management Fundamentals Before Simulating Trades',
        paragraphs: [
          'Professional risk managers calculate maximum downside before ever considering upside ROI. Before evaluating any scenario, determine your exact invalidation price (stop-loss), calculate net profit after round-trip fees, and verify that a single losing trade represents only a small, predefined fraction (commonly 1% to 2%) of total portfolio equity.'
        ]
      }
    ],
    relatedTool: {
      name: 'Crypto Profit & ROI Calculator',
      href: '/tools/crypto-profit-calculator',
      description: 'Simulate spot and leveraged trade outcomes, net profit margins, and fee impacts locally in your browser.'
    },
    relatedGuideSlugs: ['password-entropy-cryptographic-security-guide', 'reading-speed-wpm-speech-pacing-guide']
  },

  {
    slug: 'youtube-seo-metadata-discovery-guide',
    title: 'YouTube SEO Metadata Guide: Titles, Descriptions, and the Real Role of Tags',
    metaDescription: 'Learn how YouTube actually ranks videos in search and suggested feeds, why CTR and retention outweigh tags, and how to structure metadata cleanly.',
    category: 'Creator & Video SEO',
    readTimeMinutes: 7,
    publishedDate: '2026-12-18',
    updatedDate: '2026-12-18',
    author: 'NEXORA AI Editorial Team',
    excerpt: 'Tags alone will never rescue a weak title or thumbnail—here is how modern YouTube discovery actually weighs titles, opening descriptions, transcripts, and viewer satisfaction.',
    keyTakeaways: [
      'YouTube explicitly states that tags play a minimal role compared to title, thumbnail, description, and viewer watch behavior.',
      'Tags remain useful primarily for common misspellings, alternate phrasing, and brand/product name disambiguation.',
      'The first 120–150 characters of your video description appear above the "Show more" fold and in YouTube search snippets.',
      'Consistent viewer retention and Click-Through Rate (CTR) remain the primary algorithmic signals for long-term discovery.'
    ],
    sections: [
      {
        heading: 'How Modern YouTube Discovery Actually Works',
        paragraphs: [
          'A decade ago, stuffing 500 characters of exact-match keywords into the YouTube tags box could noticeably boost search rankings. Today, YouTube’s recommendation and search systems rely heavily on automatic speech-to-text transcription, visual frame understanding, and real-time viewer satisfaction signals.',
          'When you upload a video, YouTube analyzes your spoken audio transcript alongside your title and description to understand topic context. Then it tests the video with a small audience sample to measure Click-Through Rate (CTR), Average View Duration (AVD), and post-watch satisfaction surveys.'
        ]
      },
      {
        heading: 'Metadata Priority Hierarchy for Creators',
        paragraphs: [
          'Rather than spending an hour obsessing over obscure tag permutations, allocate your optimization time according to how much weight each metadata element actually carries:'
        ],
        table: {
          caption: 'YouTube Video Metadata Elements Ranked by Practical Impact',
          headers: ['Element', 'Discovery Impact', 'Optimal Length / Format', 'Key Best Practice'],
          rows: [
            ['Title + Thumbnail Pair', 'Very High', '50 – 65 characters (avoids truncation)', 'Spark curiosity + clearly state the viewer payoff without misleading clickbait.'],
            ['Spoken Intro & Transcript', 'High', 'First 30 seconds confirm title promise', 'Say your core topic naturally early on; avoid 45-second generic channel intros.'],
            ['Description (Top 2 Lines)', 'Medium-High', '125 – 150 characters above fold', 'Summarize the video value cleanly with natural primary keywords and chapters.'],
            ['Video Tags', 'Low (Supportive)', '5 – 12 focused tags (< 500 chars)', 'Include core phrase, common misspellings, and niche category terms.']
          ]
        }
      },
      {
        heading: 'Writing Descriptions That Help Both Viewers and Search',
        paragraphs: [
          'Treat your YouTube description like a mini companion guide rather than a wall of pasted links. Write two natural, informative sentences at the very top explaining what the viewer will learn or solve. Immediately below, add clickable timestamp chapters (starting at 00:00). Chapters not only improve viewer navigation, they also enable Google Search to display "Key Moments" rich results directly on the web SERP.'
        ]
      },
      {
        heading: 'Common Metadata Mistakes That Hurt Channel Growth',
        paragraphs: [
          'Even strong videos underperform when creators fall into outdated SEO habits that violate platform guidelines or erode audience trust:'
        ],
        bulletPoints: [
          'Keyword stuffing in the description (listing 30 comma-separated keywords at the bottom) violates YouTube spam policies and can trigger demonetization or removal.',
          'Using misleading tags referencing unrelated trending celebrities or viral topics confuses the recommendation engine and tanks your retention metrics.',
          'Writing 95-character titles whose crucial payoff gets cut off with "..." on mobile home feeds.',
          'Ignoring the spoken hook: if viewers click your title and leave within 15 seconds, no amount of metadata optimization can keep the video recommended.'
        ]
      }
    ],
    relatedTool: {
      name: 'YouTube SEO Tags & Title Helper',
      href: '/tools/youtube-seo-tags',
      description: 'Brainstorm structured video title variations, descriptions, and focused topic tags quickly.'
    },
    relatedGuideSlugs: ['google-meta-description-pixel-width-guide', 'reading-speed-wpm-speech-pacing-guide']
  }
];
