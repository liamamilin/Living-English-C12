/* ==========================================================================
   Living English · Vol. II (C1–C2) — Complete Organic Growth Dataset
   English-first executive/editorial immersion with (中文) key glosses
   ========================================================================== */

window.BOOK_DATA = {
  meta: {
    title: 'Living English · Vol. II (活体英语·第二册 C1–C2)',
    subtitle: 'From Literal Courier to Framing, Subtext & Rhetoric Master',
    seedSummary:
      'At B2 you deliver facts accurately. At C1–C2 you shape attention (操控注意力), subtext (潜台词), register (语域), and rhythm (修辞节奏). Play each 2-minute simulator, then lock it in with a micro-story & 3 typed rewrites.'
  },

  stages: [
    /* ======================================================================
       STAGE 0: CORE SEED — FRAMING & END-FOCUS
       ====================================================================== */
    {
      id: 'seed',
      kicker: 'Stage 0 · C1–C2 Core Seed (核心种子)',
      shortTitle: 'Framing & End-Focus (装框与句尾重心)',
      title: 'The Core Seed: Framing & End-Focus (信息装框与句尾定调位)',
      levelTag: 'B2 → C1 Leap',
      subtitle:
        'Facts are neutral until you frame them (装框). In English discourse, the START holds known context (Old), and the END delivers the emotional verdict (End-Focus — 谁站句尾谁定调).',
      tensionLabel: 'Why Does Everything in C1–C2 Grow From Here? (为什么高阶英语一切从这里长出？)',
      tensionText:
        'At B2, your sentences are grammatically spotless yet feel flat, robotic, or accidentally alarming. Why? Because you treat every piece of information with equal weight. Swap which half lands at the end of a sentence, and an investor goes from panicking to nodding — every C1–C2 tool (inversion, nominalization, hedging, metaphor) grows out of steering attention and psychological distance.',
      toyType: 'framing_heatmap',
      toyName: 'Investor Attention Heat-Map (投资人情绪热力图)',
      toyBadge: '2-Min Toy · 4 Framing Cases',
      modules: ['Old → New Information Flow (已知到未知信息流)', 'End-Focus Emotional Verdict (句尾情绪定调位)'],
      insightTitle: 'Put Bad News First, Good News Last — The Tail Wins the Room',
      insightBody:
        'Human memory clings to the final beat of an English sentence (End-Focus). Bury the setback in an opening concessive clause ("While traffic dipped 20%...") and let the win own the final spotlight ("...core retention actually climbed")!',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'You can now reshape how any stakeholder feels about the exact same fact just by reordering clauses. Still, plain B2 sentence shapes lack punch on stage or authority in reports — Stage 1 brings in Inversion & Nominalization.',
      cases: [
        {
          scenario: '📊 Board Update (董事会汇报): Traffic dipped 20% after the redesign, while core user retention climbed 15%.',
          flat: {
            text: 'Core user retention climbed 15%, though traffic dipped 20% after the redesign.',
            moodEmoji: '😰',
            moodLabel: 'Investor Anxiety (投资人紧张)',
            confidence: 32,
            color: '#dc2626',
            note: 'Because "traffic dipped 20%" lands at the END (End-Focus), the whole room remembers the drop!'
          },
          framed: {
            text: 'While traffic dipped 20% following the redesign, core user retention actually climbed 15%.',
            moodEmoji: '😌',
            moodLabel: 'Board Reassured (董事会点头)',
            confidence: 88,
            color: '#0f9d68',
            note: 'Same exact facts! Tucking the dip into "While..." and landing on "climbed 15%" leaves the room confident.'
          }
        },
        {
          scenario: '💰 Pricing Pitch (报价沟通): Our plan costs 15% more upfront, but saves teams 40% in maintenance.',
          flat: {
            text: 'Our plan saves teams 40% in maintenance, even though it costs 15% more upfront.',
            moodEmoji: '🤨',
            moodLabel: 'Price Shock (只记住贵)',
            confidence: 38,
            color: '#d97706',
            note: 'Ending on "costs 15% more" triggers immediate budget resistance.'
          },
          framed: {
            text: 'Although our plan requires 15% more upfront, it cuts long-term maintenance costs by 40%.',
            moodEmoji: '🤝',
            moodLabel: 'ROI Focused (聚焦回报)',
            confidence: 91,
            color: '#0f9d68',
            note: 'The price objection is acknowledged early and resolved by the closing ROI punch!'
          }
        },
        {
          scenario: '🧪 Performance Review (绩效反馈): Leo misses minor deadlines occasionally, yet his product instincts are unmatched.',
          flat: {
            text: 'Leo has unmatched product instincts, but he occasionally misses minor deadlines.',
            moodEmoji: '😬',
            moodLabel: 'Feels Like a Warning (听起来像批评)',
            confidence: 35,
            color: '#dc2626',
            note: 'Anything after "but" erases everything before it — Leo hears a reprimand.'
          },
          framed: {
            text: 'While Leo occasionally misses minor deadlines, his product instincts are genuinely unmatched.',
            moodEmoji: '🌟',
            moodLabel: 'Feels Like Praise (听起来像高度认可)',
            confidence: 90,
            color: '#0f9d68',
            note: 'Putting the critique in the opening "While" frame lets the praise carry the final verdict!'
          }
        },
        {
          scenario: '🚀 Launch Delay (延期同步): We are pushing the launch back by one week to eliminate every security risk.',
          flat: {
            text: 'To eliminate every security risk, we are pushing the launch back by one week.',
            moodEmoji: '😟',
            moodLabel: 'Delay Dominates (焦点卡在延期)',
            confidence: 40,
            color: '#d97706',
            note: 'Landing on "pushing the launch back" makes the delay the headline.'
          },
          framed: {
            text: 'We are moving the launch by one week to guarantee a completely airtight, zero-risk release.',
            moodEmoji: '🛡️',
            moodLabel: 'Trust Reinforced (信任感拉满)',
            confidence: 89,
            color: '#0f9d68',
            note: 'Acknowledging the shift early and ending on "airtight, zero-risk release" frames delay as discipline.'
          }
        }
      ],
      story: {
        title: '📊 Quarterly Review (零阶微短文：感受句尾重心如何掌控全场)',
        lines: [
          'While Q2 opened with unexpected supply delays, our operations team kept fulfillment above 98%.',
          'Although marketing spend remained flat, organic referrals drove a 30% surge in enterprise signups.',
          'Rather than chasing short-term vanity metrics, we doubled down on product reliability.',
          'As a result, the quarter closed not with panic, but with our strongest retention on record.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Soften bad news upfront (用 While 开头把坏消息前置): "___ costs rose slightly, profit hit a record high."',
          placeholder: 'Type While or Although…',
          answers: ['while', 'although', 'though', 'while costs rose slightly, profit hit a record high', 'although costs rose slightly, profit hit a record high'],
          hint: 'Use a concessive opener (While / Although) to tuck the bad news at the start!'
        },
        {
          prompt: '2) Land on the positive verdict (把利好放句尾): "Although the launch was delayed, ___." (fill: customer trust grew)',
          placeholder: 'Type customer trust grew…',
          answers: ['customer trust grew', 'although the launch was delayed, customer trust grew'],
          hint: 'End-Focus: put "customer trust grew" right at the end!'
        },
        {
          prompt: '3) Contrast framing (用 Rather than 开头制造反差): "___ chasing clicks, we focused on retention."',
          placeholder: 'Type Rather than or Instead of…',
          answers: ['rather than', 'instead of', 'rather than chasing clicks, we focused on retention', 'instead of chasing clicks, we focused on retention'],
          hint: 'Two-word contrast opener: "Rather than" (or "Instead of").'
        }
      ],
      chunks: [
        { en: 'While traffic dipped, core retention climbed.', zh: '虽然流量下滑，核心留存却上升了（坏前好后定调）' },
        { en: 'Rather than chasing short-term gains, we invested in quality.', zh: '与其追逐短期收益，我们选择了投入品质' },
        { en: 'What matters most is long-term trust.', zh: '最重要的是长期信任（句尾聚光灯）' },
        { en: 'As a result, the quarter closed on a high note.', zh: '因此，本季度以亮眼成绩收官' }
      ]
    },

    /* ======================================================================
       STAGE 1: C1 AUTHORITY — CLEFTS, INVERSION & NOMINALIZATION
       ====================================================================== */
    {
      id: 'stage1',
      kicker: 'Stage 1 · C1 Authority (气场与权威)',
      shortTitle: 'Inversion & Nominalization (倒装与名词化)',
      title: 'Syntactic Power: Clefts, Negative Inversion & Nominalization (强调·倒装·名词化)',
      levelTag: 'C1 Opening',
      subtitle:
        'Turn flat intern updates into TED-stage punch (倒装强调) or Economist-grade authority (名词化高密骨架).',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'End-Focus works in everyday flow, yet on stage or in executive memos, plain "We did X and then Y happened" feels lightweight and chatty. To command a room, English pulls negative adverbs to the front (triggering Inversion: "Not only did we...") and freezes loose verb chains into dense abstract nouns (Nominalization: "Their failure to act triggered...").',
      toyType: 'authority_tuner',
      toyName: 'TED & Economist Authority Tuner (演讲倒装与外刊名词化调频台)',
      toyBadge: '2-Min Toy · 4 Live Transformations',
      modules: [
        'Clefts & Negative Inversion (It was X that / Not only did...)',
        'Executive Nominalization (动作凝固为高密名词骨架)'
      ],
      insightTitle: 'Inversion = Stage Electricity (演讲电流); Nominalization = Editorial Gravity (外刊重量感)',
      insightBody:
        'Put a negative/limiting phrase at the very start ("Not only / Rarely / Never / Little") and the auxiliary MUST jump before the subject ("Not only DID we hit..." — never "Not only we hit"). In formal writing, freeze "Because they failed to invest" into "Their failure to invest" for instant authority.',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'Your sentence architecture now carries C1 stage presence and analytical weight. Yet advanced syntax paired with weak B2 words ("very big / make a mistake") still sounds like plastic tires on a Ferrari — Stage 2 upgrades your lexical precision.',
      cases: [
        {
          id: 'c1',
          topic: '🏆 Delivering Results (汇报超额成果)',
          b2: {
            text: 'We hit our revenue target, and we also cut cloud costs by 40%.',
            tag: 'B2 Flat (平铺直叙)',
            note: 'Accurate, but reads like a routine checklist.'
          },
          ted: {
            text: 'Not only did we hit our revenue target, but we also slashed cloud costs by 40%.',
            tag: 'TED Inversion (否定前置倒装)',
            note: '"Not only" upfront forces "did we hit" inversion — instant keynote energy!'
          },
          econ: {
            text: 'Our disciplined execution delivered both full revenue targets and a 40% reduction in cloud expenditure.',
            tag: 'Economist Nominalization (名词化高密版)',
            note: 'Verbs freeze into nouns ("execution", "reduction") — dense, objective, boardroom-ready.'
          }
        },
        {
          id: 'c2',
          topic: '🔍 Diagnosing Root Cause (复盘真正死因)',
          b2: {
            text: 'The budget did not kill the project; the unrealistic timeline killed it.',
            tag: 'B2 Flat (平铺直叙)',
            note: 'Clear, but repeats "killed" and lacks dramatic snap.'
          },
          ted: {
            text: 'It wasn\'t the budget that killed the project — it was the unrealistic timeline.',
            tag: 'Cleft Spotlight (裂变强调句)',
            note: '"It wasn\'t X that... it was Y" slices the sentence open to spotlight the single culprit.'
          },
          econ: {
            text: 'The project\'s collapse stemmed less from budget constraints than from an untenable timeline.',
            tag: 'Economist Nominalization (名词化高密版)',
            note: '"killed the project" freezes into "The project\'s collapse" — surgical analytical tone.'
          }
        },
        {
          id: 'c3',
          topic: '🤯 Unprecedented Shift (强调罕见变革)',
          b2: {
            text: 'I have rarely seen an industry transform this fast.',
            tag: 'B2 Flat (平铺直叙)',
            note: 'Polite observation, zero dramatic gravity.'
          },
          ted: {
            text: 'Rarely have I seen an industry transform at such breathtaking speed.',
            tag: 'Negative Inversion (极值前置倒装)',
            note: 'Fronting "Rarely" flips "I have" → "have I", gripping listeners on word one.'
          },
          econ: {
            text: 'The sheer velocity of this industry\'s transformation has few historical parallels.',
            tag: 'Economist Nominalization (名词化高密版)',
            note: '"transform this fast" freezes into "The sheer velocity of this transformation".'
          }
        },
        {
          id: 'c4',
          topic: '⚠️ Hidden Risk (警示危机前兆)',
          b2: {
            text: 'Because they failed to invest in security, customers lost trust.',
            tag: 'B2 Flat (平铺直叙)',
            note: 'Two loose clauses joined by "because".'
          },
          ted: {
            text: 'Little did they realize that neglecting security would cost them customer trust.',
            tag: 'Dramatic Inversion (叙事倒装)',
            note: '"Little did they realize..." creates instant cinematic storytelling tension!'
          },
          econ: {
            text: 'Their failure to invest in security triggered a sharp erosion of customer trust.',
            tag: 'Economist Nominalization (名词化高密版)',
            note: 'Two clauses compress into one powerhouse line: "failure to invest" → "erosion of trust".'
          }
        }
      ],
      story: {
        title: '🎙️ Keynote Opening (第一阶微短文：倒装与名词化如何制造演讲气场)',
        lines: [
          'Rarely have we witnessed a shift as rapid as the rise of autonomous tools.',
          'It is not raw computing power that decides the winner, but clarity of design.',
          'Not only did our small team ship ahead of schedule, but we also halved latency.',
          'Ultimately, the simplification of complex workflows drove adoption across every market.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Trigger Negative Inversion (倒装填空): "Not only ___ we finish on time, but we also came in under budget."',
          placeholder: 'Type did or do…',
          answers: ['did', 'not only did we finish on time, but we also came in under budget'],
          hint: 'Past tense + "Not only" at the start → flip "we finished" into "did we finish"!'
        },
        {
          prompt: '2) Front "Rarely" with Inversion (补全倒装): "Rarely ___ I seen such a clean architecture."',
          placeholder: 'Type have or had…',
          answers: ['have', 'had', 'rarely have i seen such a clean architecture', 'rarely had i seen such a clean architecture'],
          hint: '"I have rarely seen" flips to "Rarely have I seen"!'
        },
        {
          prompt: '3) Nominalize the verb (名词化改写): "Because they failed to respond..." → "Their ___ to respond triggered a crisis."',
          placeholder: 'Type noun form of fail…',
          answers: ['failure', 'their failure to respond triggered a crisis'],
          hint: 'Turn the verb "fail" into its abstract noun: f_ _ _ _ _ _.'
        }
      ],
      chunks: [
        { en: 'Not only did we hit the goal, but we also cut costs.', zh: '我们不仅达成目标，还降低了成本（否定前置倒装）' },
        { en: 'Rarely have I seen such clarity.', zh: '我极少见过如此清晰的表述（极值前置倒装）' },
        { en: 'It was the timeline, not the budget, that mattered.', zh: '真正关键的是时间表而非预算（裂变强调）' },
        { en: 'Their failure to act triggered an erosion of trust.', zh: '他们的不作为引发了信任流失（高密名词化）' }
      ]
    },

    /* ======================================================================
       STAGE 2: C1 PRECISION — STRONG COLLOCATIONS & PRECISION VERBS
       ====================================================================== */
    {
      id: 'stage2',
      kicker: 'Stage 2 · C1 Precision (母语级精准度)',
      shortTitle: 'Collocations & Precision (强搭配与精准动词)',
      title: 'Killing Translationese: Strong Collocations & Precision Verbs (粉碎翻译腔)',
      levelTag: 'C1 Core',
      subtitle:
        'Stop bolting plastic words ("very big", "make a mistake", "do research") onto advanced syntax. Master natural word marriages (固定搭配) and high-resolution verbs.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Even with flawless C1 grammar, saying "make a big impact", "very angry", or "do a decision" instantly signals translationese (塑料翻译腔). Native fluency stores language in pre-bonded chunks (Collocations: "pose a threat", "mitigate risk") and single-word precision verbs ("streamline", "scrutinize").',
      toyType: 'precision_sniper',
      toyName: 'Chinglish Precision Sniper & Very-Killer (翻译腔狙击手与精准词升级)',
      toyBadge: '2 Mini-Toys · 6 Sniper Targets · 4 Gradients',
      modules: [
        'Strong Collocations (固定搭配婚姻: pose a threat / mitigate risk)',
        'Precision Verbs & Gradient Adjectives (彻底戒掉 very + adj 与万能 make)'
      ],
      insightTitle: 'English Words Marry Specific Partners — Never Swap Synonyms Blindly',
      insightBody:
        'We say "heavy rain" (never "big rain"), "pose a threat" (never "make a threat"), and "draw a conclusion" (never "do a conclusion"). Whenever you catch yourself typing "very + adj", replace both words with ONE high-resolution upgrade ("very clear" → "crystal-clear / unambiguous")!',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'Your writing now reads like an authentic native professional rather than translated Chinese. Next in Stage 3: decode what British and American colleagues REALLY mean when they smile and say "That\'s an interesting idea."',
      sniperTargets: [
        {
          id: 'p1',
          plastic: 'make a big risk',
          contextBefore: 'Launching without a stress test could ',
          contextAfter: ' to our enterprise clients.',
          options: [
            { text: 'pose a serious risk', ok: true, note: 'Bullseye! Risks and threats are always POSED ("pose a risk / threat").' },
            { text: 'do a large risk', ok: false, note: 'Still sounds like Google Translate — we never "do" a risk!' },
            { text: 'build a big risk', ok: false, note: 'You build a product, not a risk — try "pose"!' }
          ]
        },
        {
          id: 'p2',
          plastic: 'make our process more simple',
          contextBefore: 'Instead, we should ',
          contextAfter: ' before the Q3 rollout.',
          options: [
            { text: 'streamline our workflow', ok: true, note: 'Sleek! "streamline" replaces 4 clunky words with one crisp executive verb.' },
            { text: 'do our workflow simpler', ok: false, note: 'Awkward collocation — "do" cannot take an adjective upgrade here.' },
            { text: 'put our workflow easy', ok: false, note: 'Direct Chinglish! Look for the single precision verb.' }
          ]
        },
        {
          id: 'p3',
          plastic: 'get a conclusion',
          contextBefore: 'We shouldn\'t ',
          contextAfter: ' until we inspect the raw logs.',
          options: [
            { text: 'jump to a conclusion', ok: true, note: 'Spot on! Native English either "draws" or "jumps to" a conclusion.' },
            { text: 'take a conclusion', ok: false, note: 'Close, but native speakers say "draw / reach / jump to" a conclusion.' },
            { text: 'make a conclusion', ok: false, note: 'Textbook translationese — swap "make" for "jump to" or "draw"!' }
          ]
        },
        {
          id: 'p4',
          plastic: 'very angry',
          contextBefore: 'Several key accounts were ',
          contextAfter: ' about the sudden pricing shift.',
          options: [
            { text: 'furious', ok: true, note: 'Instant upgrade! One vivid word ("furious / livid") beats "very angry" every time.' },
            { text: 'strongly angry', ok: false, note: 'Unnatural pairing — "strongly" pairs with "disagree / recommend", not "angry".' },
            { text: 'heavily angry', ok: false, note: '"heavily" goes with rain, traffic, or regulated — not angry!' }
          ]
        },
        {
          id: 'p5',
          plastic: 'reduce the damage',
          contextBefore: 'Our immediate priority is to ',
          contextAfter: ' and restore confidence.',
          options: [
            { text: 'mitigate the fallout', ok: true, note: 'Executive C1 gold! "mitigate risk / fallout" is peak workplace English.' },
            { text: 'shrink the brokenness', ok: false, note: 'Too literal and clunky for a leadership email.' },
            { text: 'lower the hurt', ok: false, note: 'Non-native phrasing — "mitigate" is the exact partner verb.' }
          ]
        },
        {
          id: 'p6',
          plastic: 'reach an agreement together',
          contextBefore: 'By Friday, both teams hope to ',
          contextAfter: ' on the new roadmap.',
          options: [
            { text: 'reach a consensus', ok: true, note: 'Crisp! "consensus" already means shared agreement, cutting redundant "together".' },
            { text: 'arrive an agreement', ok: false, note: '"arrive" needs "at" and still sounds weaker than "reach a consensus".' },
            { text: 'touch a consensus', ok: false, note: 'Wrong verb marriage — always "reach / build a consensus"!' }
          ]
        }
      ],
      veryKillers: [
        { weak: 'very clear (非常清楚)', upgrades: ['crystal-clear (通透清晰)', 'unambiguous (毫无歧义)', 'transparent (透明)'], ex: 'The contract terms are completely unambiguous.' },
        { weak: 'very important (非常重要)', upgrades: ['pivotal (起决定作用的)', 'paramount (至高无上的)', 'indispensable (不可或缺的)'], ex: 'Data security is of paramount importance.' },
        { weak: 'make stronger (使变强)', upgrades: ['bolster (大力支撑)', 'reinforce (加固强化)', 'cement (巩固牢靠)'], ex: 'This partnership will cement our lead in Asia.' },
        { weak: 'look closely at (仔细看)', upgrades: ['scrutinize (严格审查)', 'audit (审计核查)', 'dissect (深度剖析)'], ex: 'Regulators will scrutinize every clause of the merger.' }
      ],
      story: {
        title: '🔎 Crisis Memo (第二阶微短文：零翻译腔的精准搭配与动词)',
        lines: [
          'The sudden outage posed a serious threat to our flagship launch.',
          'Rather than jumping to hasty conclusions, leadership scrutinized the root cause.',
          'Within hours, engineers streamlined the recovery pipeline to mitigate the fallout.',
          'By Monday morning, both departments had reached a consensus on a crystal-clear prevention plan.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Strong Collocation (搭配动词填空): "Unchecked debt can ___ a serious threat to growth."',
          placeholder: 'Type pose or make…',
          answers: ['pose', 'poses', 'unchecked debt can pose a serious threat to growth'],
          hint: 'Threats and risks are always POSED ("pose a threat").'
        },
        {
          prompt: '2) Kill "make simpler" with 1 verb (用1个精准动词替代): "We need to ___ our onboarding workflow."',
          placeholder: 'Type s_ _ _ _ _ _ _ _ _…',
          answers: ['streamline', 'simplify', 'we need to streamline our onboarding workflow'],
          hint: 'Starts with "stream..." — makes a process sleek and friction-free!'
        },
        {
          prompt: '3) Strong Collocation (达成共识): "After three hours of debate, the board finally reached a ___."',
          placeholder: 'Type c_ _ _ _ _ _ _ _…',
          answers: ['consensus', 'after three hours of debate, the board finally reached a consensus'],
          hint: 'One C1 word meaning shared group agreement: c_n_e_s_s.'
        }
      ],
      chunks: [
        { en: 'pose a serious threat', zh: '构成严重威胁（固定动宾搭配）' },
        { en: 'mitigate the risk / fallout', zh: '降低风险 / 减轻不良后果' },
        { en: 'streamline the workflow', zh: '精简优化工作流（告别 make simpler）' },
        { en: 'reach a consensus', zh: '达成共识（职场高频强搭配）' }
      ]
    },

    /* ======================================================================
       STAGE 3: C1+ DIPLOMACY — HEDGING & SUBTEXT X-RAY
       ====================================================================== */
    {
      id: 'stage3',
      kicker: 'Stage 3 · C1+ Diplomacy (潜台词与软刀子)',
      shortTitle: 'Subtext X-Ray & Pushback (潜台词与外交)',
      title: 'Reading Between the Lines: Hedging, Subtext & Diplomatic Pushback (对冲与潜台词)',
      levelTag: 'C1+ Global Office',
      subtitle:
        'Decode polite British/American corporate code (潜台词 X 光) and push back firmly without burning bridges (软刀子外交).',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'In multinational meetings, literal B2 ears get blindsided: when a UK director says "That\'s certainly a bold approach", they are NOT praising you — they think it\'s reckless! Meanwhile, blunt Chinese-style rebuttals ("You are wrong") sound hostile, while total silence makes you invisible. C1+ grows Hedging (防杠留余地) and Diplomatic Pushback (微笑立边界).',
      toyType: 'subtext_xray',
      toyName: 'Subtext X-Ray Scanner & Diplomatic Pushback Lab (潜台词X光与软刀子)',
      toyBadge: '2 Mini-Toys · 5 X-Ray Scans · 3 Pushback Battles',
      modules: [
        'Executive Hedging (arguably / tend to / it would appear that)',
        'Soft-Knife Pushback (With all due respect / I\'m not entirely convinced)'
      ],
      insightTitle: 'The More Senior the Speaker, the Softer the Words — and the Harder the Steel Underneath',
      insightBody:
        'Never mistake politeness for agreement! Phrases like "With the greatest respect", "I hear what you\'re saying, yet...", or "Let\'s circle back" are velvet gloves around firm boundaries. Use Hedging ("arguably", "to some extent") so critics cannot poke holes in your claims.',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'You can now spot hidden rejections instantly and push back with executive poise. Yet one subtle trap remains: wearing the right tone for the right room — Stage 4 hands you the 4-Gear Register Chameleon.',
      xrayCases: [
        {
          surface: '“With the greatest respect, I’m not entirely convinced that’s the best use of our Q3 budget.”',
          speaker: '🇬🇧 UK VP of Finance',
          subtext: '“这个方案完全不靠谱，我明确反对把 Q3 预算砸在这儿。”',
          danger: '🔥 杀伤力 95%（礼貌包裹的硬否决）',
          tip: 'Cue: "With the greatest respect" + "not entirely convinced" = polite veto (礼貌一票否决)!'
        },
        {
          surface: '“That’s certainly a bold approach — let’s park this for now and circle back in Q4.”',
          speaker: '🇺🇸 US Product Director',
          subtext: '“这想法太激进/跑偏了，今天先把它打入冷宫，大概率不会再提。”',
          danger: '🧊 杀伤力 85%（委婉终结话题）',
          tip: 'Cue: "bold approach" often means "risky"; "park this / circle back" = polite shelf.'
        },
        {
          surface: '“I hear what you’re saying, though I’d gently push back on the assumption that users want this.”',
          speaker: '🌍 Senior Staff Engineer',
          subtext: '“你的话我听懂了，但你的核心前提就不成立，我不认同。”',
          danger: '⚔️ 杀伤力 80%（高情商正面反驳模板）',
          tip: 'Notice the steel inside velvet: acknowledge first ("I hear what you\'re saying"), then strike ("gently push back on the assumption").'
        },
        {
          surface: '“We encountered a slight hiccup during migration, so delivery may slip marginally.”',
          speaker: '💼 Consulting Partner',
          subtext: '“迁移出大事故了，项目肯定要延期，但我得把话说得云淡风轻。”',
          danger: '🚨 杀伤力 90%（英美经典轻描淡写 Understatement）',
          tip: 'In corporate English, "slight hiccup" = major bug; "slip marginally" = delayed by weeks!'
        },
        {
          surface: '“Per my last email, the revised numbers are attached for your convenience.”',
          speaker: '📧 Project Lead',
          subtext: '“我上封邮件早就发过了，麻烦你睁开眼睛看一眼！”',
          danger: '⚡ 杀伤力 88%（职场经典阴阳怪气）',
          tip: '"Per my last email" is universally known as the polite translation of "READ MY PREVIOUS EMAIL!"'
        }
      ],
      pushbackBattles: [
        {
          situation: 'Scenario 1: A stakeholder asks you to add 3 huge features 2 days before launch (上线前两天临时加需求).',
          options: [
            { label: 'Blunt (直球翻车)', text: 'No, that is impossible. You are asking too late.', result: '❌ Sounds defensive and creates conflict — even though you are right.', ok: false },
            { label: 'Weak (委屈退让)', text: 'Okay, I guess I can try to work all weekend…', result: '❌ You burn out and still risk shipping a broken product.', ok: false },
            { label: 'Soft-Knife C1+ (优雅软刀子)', text: 'I love the ambition here; to protect Friday\'s launch quality, could we slot these into Phase 2?', result: '✅ Masterclass! Validates intent, cites shared goal ("launch quality"), and redirects cleanly.', ok: true }
          ]
        },
        {
          situation: 'Scenario 2: In a review, a senior peer cites shaky data to reject your proposal (对方用不靠谱数据否定你).',
          options: [
            { label: 'Blunt (直球翻车)', text: 'Your data is completely wrong and outdated.', result: '❌ Publicly humiliates a senior colleague — instant political enemy.', ok: false },
            { label: 'Soft-Knife C1+ (对冲反击)', text: 'That\'s a fair concern — though the latest Q3 cohort data would appear to point in the opposite direction.', result: '✅ Surgical! "fair concern" + hedged "would appear to" wins the room effortlessly.', ok: true },
            { label: 'Weak (委屈退让)', text: 'Oh, maybe I was wrong then, never mind.', result: '❌ Gives up a winning idea without defending it.', ok: false }
          ]
        },
        {
          situation: 'Scenario 3: You are writing an analysis essay and want to sound rigorous, not arrogant (学术/商业防杠).',
          options: [
            { label: 'Overconfident (易被杠死)', text: 'Remote work always destroys team creativity.', result: '❌ One counter-example destroys your entire argument.', ok: false },
            { label: 'Hedged C1+ (防杠装甲)', text: 'Fully remote setups tend to reduce spontaneous brainstorming, though structured rituals can offset this to some extent.', result: '✅ Unshakeable! "tend to" + "to some extent" makes your point nuanced and bulletproof.', ok: true },
            { label: 'Vague (毫无观点)', text: 'Maybe remote work is good or maybe it is bad.', result: '❌ Too wishy-washy — hedging adds precision, not weakness.', ok: false }
          ]
        }
      ],
      story: {
        title: '🤝 Executive Review (第三阶微短文：对冲装甲与软刀子博弈)',
        lines: [
          'The VP smiled and remarked that our aggressive timeline was "certainly a bold approach."',
          'Reading the subtext immediately, Maya acknowledged his concern without sounding defensive.',
          '"I hear where you are coming from," she said, "yet the pilot metrics would appear to support an earlier release."',
          'By hedging her claims and offering a phased fallback, she won approval without ruffling a single feather.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Add Academic/Executive Hedging (加防杠对冲词): "Long commutes ___ to lower employee morale." (往往/倾向于)',
          placeholder: 'Type tend or always…',
          answers: ['tend', 'long commutes tend to lower employee morale'],
          hint: 'One soft verb meaning "倾向于": t_ _ _ to.'
        },
        {
          prompt: '2) Polite Veto Phrase (礼貌反驳高频词): "With all due ___, I\'m not entirely convinced by this forecast."',
          placeholder: 'Type r_ _ _ _ _ _…',
          answers: ['respect', "with all due respect, i'm not entirely convinced by this forecast"],
          hint: '"With all due ___" = 恕我直言（表面客气，实则反驳）.'
        },
        {
          prompt: '3) Hedge a strong claim (用“在某种程度上”留余地): "AI will reshape hiring, at least to some ___."',
          placeholder: 'Type e_ _ _ _ _…',
          answers: ['extent', 'degree', 'ai will reshape hiring, at least to some extent'],
          hint: '"to some ___" = 在某种程度上 (e_t_n_).'
        }
      ],
      chunks: [
        { en: "I hear where you're coming from, yet...", zh: '我理解你的出发点，不过……（先肯定再反驳）' },
        { en: "I'm not entirely convinced that...", zh: '我并不完全确信……（礼貌表达强烈怀疑）' },
        { en: 'The data would appear to suggest...', zh: '数据似乎表明……（严谨防杠对冲）' },
        { en: 'to a certain extent / arguably', zh: '在某种程度上 / 可以说（留余地神词）' }
      ]
    },

    /* ======================================================================
       STAGE 4: C2 CHAMELEON — REGISTER GEARBOX & COHESIVE GEARS
       ====================================================================== */
    {
      id: 'stage4',
      kicker: 'Stage 4 · C2 Chameleon (语域变色龙)',
      shortTitle: 'Register Gearbox & Cohesion (语域与衔接)',
      title: 'The Social Chameleon: 4-Gear Register Shifting & Cohesive Gears (四档语域与衔接)',
      levelTag: 'C2 Entrance',
      subtitle:
        'Master the hallmark of C2 fluency: shifting the exact same message seamlessly across Slang, Slack, Executive Email, and Legal/Boardroom Memo without leaking a single out-of-place word.',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'Many C1 speakers know fancy words, yet wear the wrong outfit to the wrong room: dropping "furthermore / subsequently" over beers sounds robotic, while slipping "super / gonna / messed up" into a client apology destroys credibility. C2 demands total Register Control (语域掌控) plus surgical discourse gears ("nonetheless / whereas / in light of / barring").',
      toyType: 'register_gearbox',
      toyName: '4-Gear Register Shifter & Leak Detector (社交变色龙换挡器与穿帮排雷)',
      toyBadge: '2 Mini-Toys · 3 Scenarios × 4 Gears · 3 Leak Traps',
      modules: [
        '4-Gear Register Shifting (Slang ↔ Casual ↔ Executive ↔ Legal)',
        'High-Precision Cohesive Gears (nonetheless / whereas / in light of / barring)'
      ],
      insightTitle: 'Register Isn\'t Just Vocabulary — It Shifts Contractions, Pronouns & Connectors Together',
      insightBody:
        'Watch what happens as you shift from Gear 1 to Gear 4: contractions vanish ("we\'re" → "we are"), personal pronouns fade into impersonal structure ("we blew it" → "an outage occurred"), and "so / but" upgrade into "consequently / nonetheless / in light of"!',
      boundaryTitle: 'Closed Loop & Growth Boundary (当下闭环与边界)',
      boundaryBody:
        'You can now walk into a pub, a tech standup, or a board meeting and match the exact acoustic temperature of the room. One final glass wall stands at C2\'s peak — Conceptual Metaphors, Rule of Three, and Dry Irony in Stage 5.',
      gearScenarios: [
        {
          id: 'outage',
          name: '🔥 Server Outage (核心服务器宕机2小时)',
          gears: [
            { gear: 'Gear 1 · Close Friend (深夜闺蜜吐槽)', badge: 'SLANG / RAW', text: 'Dude, we totally blew up the server for two hours — total nightmare!', notes: 'Raw slang ("blew up", "Dude"), exclamation mark, emotional honesty.' },
            { gear: 'Gear 2 · Team Slack (内部群同步)', badge: 'CASUAL WORK', text: 'Heads up — the server went down for 2 hours, but we\'ve already patched it.', notes: 'Contractions ("we\'ve"), friendly idiom ("Heads up"), crisp action.' },
            { gear: 'Gear 3 · Client Apology (客户致歉邮件)', badge: 'EXECUTIVE', text: 'We experienced a brief service disruption; nonetheless, full access has now been restored.', notes: 'Neutral noun ("service disruption"), cohesive gear ("nonetheless"), passive polish.' },
            { gear: 'Gear 4 · Board / Legal Memo (董事会/法务备忘)', badge: 'LEGAL / FORMAL', text: 'In light of an unforeseen infrastructure outage, remediation protocols were promptly executed.', notes: 'Zero contractions, impersonal nominalization ("infrastructure outage", "remediation protocols").' }
          ]
        },
        {
          id: 'delay',
          name: '⏳ Product Delay (项目延期需重做)',
          gears: [
            { gear: 'Gear 1 · Close Friend (私下吐槽)', badge: 'SLANG / RAW', text: 'Honestly, the prototype is super buggy, so we gotta push it back.', notes: 'Spoken reductions ("gotta"), "super buggy", informal "so".' },
            { gear: 'Gear 2 · Team Slack (内部同步)', badge: 'CASUAL WORK', text: 'Quick update: we ran into a few bugs, so we\'re pushing launch back a week.', notes: 'Phrasal verbs ("ran into", "pushing back"), warm direct tone.' },
            { gear: 'Gear 3 · Stakeholder Update (高管汇报)', badge: 'EXECUTIVE', text: 'Given several edge-case defects, we have revised our launch window to ensure stability.', notes: 'Cohesive opener ("Given..."), zero contractions, calm control.' },
            { gear: 'Gear 4 · Official Press Release (官方公告)', badge: 'LEGAL / FORMAL', text: 'Barring unforeseen contingencies, commercial deployment shall commence following final quality assurance.', notes: '"Barring..." (除非出现), formal modal "shall", pure institutional voice.' }
          ]
        },
        {
          id: 'budget',
          name: '💸 Budget Cut (削减市场预算)',
          gears: [
            { gear: 'Gear 1 · Close Friend (私下聊)', badge: 'SLANG / RAW', text: 'Finance just slashed our ad money — we\'re totally broke this quarter.', notes: 'Hyperbole ("totally broke"), vivid casual verb ("slashed").' },
            { gear: 'Gear 2 · Team Slack (内部群)', badge: 'CASUAL WORK', text: 'FYI, Finance trimmed our Q3 ad budget, so we\'ll focus on organic channels.', notes: 'Shorthand ("FYI"), pragmatic and upbeat.' },
            { gear: 'Gear 3 · Cross-Team Email (跨部门邮件)', badge: 'EXECUTIVE', text: 'Whereas paid acquisition spend has been pared back, we are doubling down on organic growth.', notes: 'Sharp contrast gear ("Whereas..."), refined verb ("pared back").' },
            { gear: 'Gear 4 · Annual Filing (年报措辞)', badge: 'LEGAL / FORMAL', text: 'Capital allocation has been recalibrated toward higher-margin organic channels in light of macro headwinds.', notes: 'High-density financial register ("recalibrated", "macro headwinds").' }
          ]
        }
      ],
      leakTraps: [
        {
          context: 'Spot the 1 Register Leak (揪出正式客户邮件里穿帮的口语词):',
          tokens: ['In light of', 'recent feedback,', 'we have', 'totally fixed', 'the billing discrepancy.'],
          leakIndex: 3,
          fix: 'fully resolved',
          explain: '"totally fixed" belongs in Gear 1/2 Slack chat — in a formal client email, upgrade it to "fully resolved"!'
        },
        {
          context: 'Spot the 1 Register Leak (揪出董事会备忘录里穿帮的口语词):',
          tokens: ['Whereas', 'Q1 revenue', 'exceeded projections,', 'operating costs', 'went kinda crazy.'],
          leakIndex: 4,
          fix: 'escalated sharply',
          explain: '"went kinda crazy" breaks formal tone instantly — replace with "escalated sharply"!'
        },
        {
          context: 'Spot the 1 Register Leak (揪出学术摘要里穿帮的随意词):',
          tokens: ['The findings', 'demonstrate a', 'clear correlation;', 'nonetheless,', 'tons of', 'questions remain.'],
          leakIndex: 4,
          fix: 'numerous',
          explain: '"tons of" is casual speech — academic prose calls for "numerous" or "substantial"!'
        }
      ],
      story: {
        title: '⚙️ The Tone Shift (第四阶微短文：感受高级连接齿轮的精密咬合)',
        lines: [
          'In light of tightening market conditions, the board recalibrated its expansion strategy.',
          'Whereas competitors continued burning cash on ads, we prioritized sustainable unit economics.',
          'The transition required tough trade-offs; nonetheless, team morale remained remarkably steady.',
          'Barring unforeseen regulatory shifts, the division is projected to break even by Q4.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Formal Contrast Gear (高级转折连接词，替代 but): "The launch faced delays; ___, customer satisfaction hit 96%."',
          placeholder: 'Type nonetheless or nevertheless…',
          answers: ['nonetheless', 'nevertheless', 'however', 'the launch faced delays; nonetheless, customer satisfaction hit 96%'],
          hint: 'One crisp C2 adverb meaning "尽管如此": n_n_t_e_e_s.'
        },
        {
          prompt: '2) Formal Reason Opener (替代 Because of): "___ of the new data, we have revised our forecast."',
          placeholder: 'Type In light…',
          answers: ['in light', 'in light of', 'in light of the new data, we have revised our forecast'],
          hint: '"___ light of" = 鉴于/考虑到……'
        },
        {
          prompt: '3) Formal Contrast Opener (对比两者，替代 While): "___ Asia grew 25%, European sales remained flat."',
          placeholder: 'Type Whereas…',
          answers: ['whereas', 'while', 'whereas asia grew 25%, european sales remained flat'],
          hint: 'Formal contrast connector starting with "Where...": W_ _ _ _ _ _.'
        }
      ],
      chunks: [
        { en: 'In light of recent developments...', zh: '鉴于近期进展……（正式书面原因开头）' },
        { en: 'The risk was real; nonetheless, we prevailed.', zh: '风险确实存在；尽管如此，我们还是赢了' },
        { en: 'Whereas Team A focused on speed, Team B prioritized accuracy.', zh: 'A组注重速度，而B组优先准确度（精准对比）' },
        { en: 'Barring unforeseen delays, we ship Monday.', zh: '除非出现意外延误，我们周一发布（C2 极简条件）' }
      ]
    },

    /* ======================================================================
       STAGE 5: C2 PINNACLE — METAPHORS, RULE OF THREE & DRY IRONY
       ====================================================================== */
    {
      id: 'stage5',
      kicker: 'Stage 5 · C2 Pinnacle (隐喻·节拍·反讽)',
      shortTitle: 'Metaphor Atlas & Dry Irony (隐喻与冷幽默)',
      title: 'The Invisible Glass Wall: Conceptual Metaphors, Rule of Three & Dry Irony (隐喻·修辞·反讽)',
      levelTag: 'C2 Mastery',
      subtitle:
        'Crack the final layer of native English: 4 Metaphor Universes (16 idioms from 4 roots), the rhythmic Rule of Three (三拍金句), and Deadpan British/American Irony (冷面反讽).',
      tensionLabel: 'What Tension Forced This to Grow? (上一阶遇到了什么张力？)',
      tensionText:
        'You now command grammar, precision, diplomacy, and register — yet when watching stand-up comedy, reading The Economist, or sitting in a lively dinner debate, everyone laughs or applauds while you only catch the literal words. Why? Because native English thinks in Conceptual Metaphors (航海/体育/建筑/戏剧) and plays with Dry Irony (用极度克制的词吐槽极大灾难).',
      toyType: 'metaphor_irony',
      toyName: '16-Idiom Metaphor Atlas & Dry Irony Radar (隐喻宇宙图谱与反讽雷达)',
      toyBadge: '2 Mini-Toys · 4 Metaphor Roots · 4 Irony Tests',
      modules: [
        '4 Conceptual Metaphor Roots (航海/体育/建筑/戏剧 → 16 高频地道习语)',
        'Rule of Three & Deadpan Irony (三拍修辞韵律与英美冷幽默)'
      ],
      insightTitle: 'Idioms Aren\'t Random — They Sprout From 4 Physical Worlds; Irony = Extreme Restraint',
      insightBody:
        'Once you see "Business = Sailing" (weather the storm, rock the boat, test the waters) or "Negotiation = Sports" (move the goalposts, level playing field, ball is in your court), hundreds of C2 idioms unlock effortlessly. And when someone describes a disaster with calm understatement ("Slightly over budget"), laugh — that\'s dry irony!',
      boundaryTitle: 'C1 → C2 Full Organic Mastery Complete (高阶闭环圆满达成)',
      boundaryBody:
        'You have completed both Living English Vol. I (A1–B2) and Vol. II (C1–C2). From one beating Verb Heart all the way to Framing, Subtext, Register, and Metaphor, English is no longer a foreign subject — it is a living instrument in your hands.',
      metaphorUniverses: [
        {
          id: 'sports',
          name: '🏟️ Sports Arena (体育竞技场)',
          root: 'Negotiation & competition are framed as a game with rules, courts, and goalposts.',
          idioms: [
            { phrase: 'move the goalposts', zh: '中途改规则/提高门槛', ex: 'Just as we met the KPI, leadership moved the goalposts.' },
            { phrase: 'a level playing field', zh: '公平的竞争环境', ex: 'Open-source tools create a level playing field for startups.' },
            { phrase: 'the ball is in your court', zh: '下一步该你出牌了', ex: 'We sent our final offer — the ball is in their court now.' },
            { phrase: 'drop the ball', zh: '关键时刻掉链子', ex: 'I apologize — I really dropped the ball on that client follow-up.' }
          ]
        },
        {
          id: 'sailing',
          name: '⛵ Open Sea (航海与风浪)',
          root: 'Projects and careers are ships navigating storms, waters, and wind.',
          idioms: [
            { phrase: 'weather the storm', zh: '安然渡过危机/风波', ex: 'Strong cash reserves helped the company weather the storm.' },
            { phrase: 'test the waters', zh: '先试水探探风向', ex: 'Let\'s launch in one city first to test the waters.' },
            { phrase: 'rock the boat', zh: '搅局/打破现有平衡', ex: 'Everything is running smoothly — don\'t rock the boat.' },
            { phrase: 'uncharted waters', zh: '从未涉足的未知领域', ex: 'With generative AI, regulators are sailing into uncharted waters.' }
          ]
        },
        {
          id: 'architecture',
          name: '🏛️ Architecture (建筑与地基)',
          root: 'Ideas, arguments, and trust are physical structures built on foundations.',
          idioms: [
            { phrase: 'lay the groundwork', zh: '打好前期基础/铺路', ex: 'Her early research laid the groundwork for the breakthrough.' },
            { phrase: 'bridge the gap', zh: '弥合鸿沟/拉近差距', ex: 'Great translators bridge the gap between two cultures.' },
            { phrase: 'a glass ceiling', zh: '看不见的晋升天花板', ex: 'The mentorship program aims to shatter the glass ceiling.' },
            { phrase: 'build on shaky ground', zh: '建立在站不住脚的前提上', ex: 'Without user interviews, the whole pitch rests on shaky ground.' }
          ]
        },
        {
          id: 'theater',
          name: '🎭 Theater & Stage (戏剧舞台)',
          root: 'Public life, politics, and launches are performances under spotlights.',
          idioms: [
            { phrase: 'behind the scenes', zh: '幕后/台下', ex: 'Months of quiet work happened behind the scenes.' },
            { phrase: 'steal the spotlight', zh: '抢走全场风头', ex: 'The unexpected live demo completely stole the spotlight.' },
            { phrase: 'set the stage for', zh: '为……拉开序幕/创造条件', ex: 'Lower interest rates set the stage for a market rebound.' },
            { phrase: 'the elephant in the room', zh: '大家心知肚明却避而不谈的棘手问题', ex: 'Let\'s finally address the elephant in the room: our burn rate.' }
          ]
        }
      ],
      ironyRadar: [
        {
          scene: '🌧️ Walking outside into a freezing hurricane in London:',
          quote: '“Well, lovely weather we’re having today, isn’t it?”',
          options: [
            { text: 'Literal praise (真的觉得天气很好)', ok: false, note: 'Nope! Nobody calls a freezing hurricane "lovely" literally.' },
            { text: 'Deadpan Irony (经典英式反讽吐槽)', ok: true, note: 'Spot on! Saying the exact cheerful opposite during misery is classic British irony.' }
          ]
        },
        {
          scene: '💸 A software project goes 500% over budget and crashes on day one:',
          quote: '“Let’s just say the rollout was… a valuable learning experience.”',
          options: [
            { text: 'Sincere celebration (真诚庆祝学到很多)', ok: false, note: 'Read the pause ("...")! In corporate speak, "learning experience" = disaster!' },
            { text: 'Ironic Understatement (极其克制的翻车自嘲)', ok: true, note: 'Nailed it! Softening a catastrophe into "a learning experience" is peak C2 dry humor.' }
          ]
        },
        {
          scene: '🎤 Listening to a famous keynote ending:',
          quote: '“We built it to be fast, effortless, and fearless.”',
          options: [
            { text: 'Rule of Three Rhythm (三拍排比修辞节奏)', ok: true, note: 'Yes! Three beats ("fast, effortless, and fearless") feel complete, punchy, and unforgettable.' },
            { text: 'Sarcastic insult (讽刺挖苦)', ok: false, note: 'No irony here — this is classic rhetorical Rule of Three (三拍金句节奏)!' }
          ]
        },
        {
          scene: '⏰ A colleague arrives 45 minutes late to a 30-minute meeting holding an iced latte:',
          quote: '“Oh, don’t rush — we’ve only been waiting since last Tuesday.”',
          options: [
            { text: 'Playful Hyperbole & Irony (夸张式冷吐槽)', ok: true, note: 'Bullseye! "since last Tuesday" exaggerates 45 minutes into a week for sharp ironic humor.' },
            { text: 'Actual schedule error (对方记错会议日期了)', ok: false, note: 'Haha no — they know it\'s today! That\'s dry sarcastic exaggeration.' }
          ]
        }
      ],
      rhythmPairs: [
        {
          title: '🚀 Product Vision (产品宣言：两拍平淡 vs 三拍金句)',
          twoBeat: 'We built it to be fast and effortless.',
          threeBeat: 'We built it to be fast, effortless, and fearless.',
          note: '2 beats stop abruptly; adding the 3rd escalating beat ("and fearless") gives the ear total closure and stage punch!'
        },
        {
          title: '🏛️ Leadership Memo (高管总结：信息完整 vs 排比韵律)',
          twoBeat: 'Our strategy requires discipline and patience.',
          threeBeat: 'Our strategy demands clear focus, steady discipline, and quiet patience.',
          note: 'Parallel 3-part noun phrases ("adjective + noun" × 3) create unmistakable editorial authority.'
        },
        {
          title: '🔥 Classic Rhetoric (经典三拍结构：动词连击)',
          twoBeat: 'We listened to users and rebuilt the core.',
          threeBeat: 'We listened to users, stripped out the noise, and rebuilt the core.',
          note: 'Three crisp action beats paint a complete arc: listen → simplify → rebuild.'
        }
      ],
      story: {
        title: '🎭 The Turnaround (第五阶微短文：隐喻、三拍节奏与冷幽默实战)',
        lines: [
          'After months of sailing through uncharted waters, the startup finally addressed the elephant in the room.',
          'Their previous launch had been — to put it mildly — "a humbling learning experience."',
          'Instead of dropping the ball again, the founders laid the groundwork for a cleaner, sharper, and bolder rebuild.',
          'When the new version stole the spotlight at the summit, they knew they had weathered the storm.'
        ]
      },
      outputTasks: [
        {
          prompt: '1) Sports Metaphor (中途改规则): "Just as we hit the target, they moved the ___."',
          placeholder: 'Type g_ _ _ _ _ _ _ _…',
          answers: ['goalposts', 'goal posts', 'just as we hit the target, they moved the goalposts'],
          hint: 'Football/soccer posts at the end of the field: goal + posts!'
        },
        {
          prompt: '2) Sailing Metaphor (渡过难关): "Our loyal community helped us ___ the storm."',
          placeholder: 'Type w_ _ _ _ _ _…',
          answers: ['weather', 'our loyal community helped us weather the storm'],
          hint: 'Used as a verb meaning "经受住风浪": w_a_h_r.'
        },
        {
          prompt: '3) Theater Metaphor (心照不宣的棘手问题): "Let\'s address the ___ in the room."',
          placeholder: 'Type e_ _ _ _ _ _ _…',
          answers: ['elephant', "let's address the elephant in the room"],
          hint: 'The giant animal everyone pretends not to see: e_e_h_n_!'
        }
      ],
      chunks: [
        { en: 'address the elephant in the room', zh: '直面大家心知肚明却避而不谈的棘手问题' },
        { en: 'weather the storm / test the waters', zh: '渡过风波 / 先试水探风向（航海隐喻）' },
        { en: 'move the goalposts / drop the ball', zh: '中途提高门槛 / 关键时刻掉链子（体育隐喻）' },
        { en: 'fast, effortless, and fearless', zh: '快速、轻松、无畏（三拍金句修辞节奏）' }
      ]
    }
  ],

  /* ========================================================================
     60-SECOND VIRAL SUBTEXT & REGISTER QUIZ (8 Questions)
     ======================================================================== */
  quiz: {
    title: 'How Many Episodes Would You Survive in a Global Office? (你在跨国职场能活过几集？)',
    subtitle: '8 timed C1–C2 subtext, collocation & register traps — get your shareable PNG Diagnosis Poster!',
    timePerQuestion: 9,
    questions: [
      {
        q: 'A British VP says: "With the greatest respect, I’m not entirely convinced by this plan." What does he mean?',
        options: [
          { text: 'He respects me deeply and just needs 2 minor tweaks.', score: 0, tag: 'naive', roast: '💀 Episode 1 KO! "With the greatest respect" + "not entirely convinced" = polite veto (他已经把方案枪毙了)!' },
          { text: 'He thinks the plan is flawed and is politely vetoing it.', score: 1, tag: 'diplomat', roast: '🕵️ X-Ray Vision! You spotted the steel inside the velvet glove immediately.' },
          { text: 'He wants me to present it again louder.', score: 0, tag: 'naive', roast: '😱 Please don\'t present it louder — he is diplomatically saying NO!' }
        ]
      },
      {
        q: 'Your director emails: "That’s certainly a bold approach — let’s park this and circle back in Q4." Translation?',
        options: [
          { text: 'This feels risky/off-track; we are quietly shelving it.', score: 1, tag: 'diplomat', roast: '🎯 Spot on! "bold" = risky; "park this" = put it in cold storage.' },
          { text: 'She loves my courage and booked a Q4 celebration!', score: 0, tag: 'naive', roast: '😭 Sweet summer child — "parking" an idea almost never means a celebration!' },
          { text: 'She wants me to drive to the parking lot.', score: 0, tag: 'plastic', roast: '🚗 Literal translation trap!' }
        ]
      },
      {
        q: 'Which sentence sounds 100% native in a leadership memo (zero translationese)?',
        options: [
          { text: 'This bug could make a very big threat to our clients.', score: 0, tag: 'plastic', roast: '🧪 Plastic Translationese! Risks/threats are POSED, never "made"!' },
          { text: 'This bug could pose a serious threat to our clients.', score: 1, tag: 'diplomat', roast: '💎 Executive C1 Gold! Clean collocation ("pose a serious threat").' },
          { text: 'This bug could do a heavy danger to our clients.', score: 0, tag: 'plastic', roast: '🚨 Double collocation crash!' }
        ]
      },
      {
        q: 'Fix the keynote inversion: "Not only ___ we hit the target, but we also halved costs."',
        options: [
          { text: 'did', score: 1, tag: 'diplomat', roast: '🎙️ Keynote Energy! Negative fronting ("Not only") forces "did we hit" inversion!' },
          { text: 'we', score: 0, tag: 'plastic', roast: '⚡ Missed the inversion! Never write "Not only we hit..."' },
          { text: 'were', score: 0, tag: 'plastic', roast: 'Almost — "hit" is an action verb, so it needs auxiliary "did", not "were"!' }
        ]
      },
      {
        q: 'Spot the Register Leak (语域穿帮) in a formal client apology email:',
        options: [
          { text: 'We experienced a brief service disruption.', score: 0, tag: 'chameleon', roast: 'That line is actually spotless Executive English!' },
          { text: 'Full access has now been restored.', score: 0, tag: 'chameleon', roast: 'Also spotless formal register!' },
          { text: 'Our engineers totally fixed the super crazy bug.', score: 1, tag: 'diplomat', roast: '🦎 Register Pro! "totally / super crazy" belongs in Gear 1 group chat, never a client apology!' }
        ]
      },
      {
        q: 'Which framing makes the board feel MOST confident about the exact same numbers?',
        options: [
          { text: 'Core retention climbed 15%, though traffic dipped 20%.', score: 0, tag: 'naive', roast: '😰 End-Focus backfired! Landing on "traffic dipped 20%" leaves the whole board anxious.' },
          { text: 'While traffic dipped 20%, core retention actually climbed 15%.', score: 1, tag: 'diplomat', roast: '📊 Master Framing! Tuck the dip upfront and let the 15% win own the final beat.' },
          { text: 'Traffic dipped 20% and retention climbed 15%.', score: 0, tag: 'plastic', roast: 'Flat B2 courier style — misses the psychological framing lever.' }
        ]
      },
      {
        q: 'A teammate says: "Just as we hit our goal, management moved the goalposts." What happened?',
        options: [
          { text: 'Management changed the rules / raised the bar mid-game.', score: 1, tag: 'diplomat', roast: '🏟️ Metaphor Master! Sports arena idiom decoded instantly.' },
          { text: 'The office relocated its soccer field.', score: 0, tag: 'naive', roast: '⚽ Haha, pure literal trap!' },
          { text: 'Management celebrated early.', score: 0, tag: 'chameleon', roast: 'Opposite — moving the goalposts makes winning harder!' }
        ]
      },
      {
        q: 'After a chaotic launch that crashed twice, your British colleague sighs: "Well, that was a learning experience."',
        options: [
          { text: 'Deadpan Irony — he means it was a total disaster.', score: 1, tag: 'diplomat', roast: '🎭 C2 Legend! Dry understatement decoded like a native.' },
          { text: 'He is thrilled about the training value.', score: 0, tag: 'naive', roast: '💀 Survived 7 episodes and tripped on British dry irony at the finish line!' },
          { text: 'He wants to enroll in a night class.', score: 0, tag: 'chameleon', roast: '😅 Nope — pure corporate dry humor!' }
        ]
      }
    ],
    archetypes: {
      naive: {
        badge: 'C1–C2 DIAGNOSIS · 01',
        title: 'Literal Rookie (潜台词绝缘体·直球实习生)',
        emoji: '🧸📩',
        color: '#dc2626',
        roast: 'Native execs politely vetoed your pitch three times, and you walked out thinking you had a deal (老外客套三回合，你以为已签单).',
        patch: 'Your Patch: Play Stage 3 Subtext X-Ray & Stage 5 Dry Irony Radar for 2 mins!',
        recommendStage: 'stage3'
      },
      plastic: {
        badge: 'C1–C2 DIAGNOSIS · 02',
        title: 'Plastic Translator (塑料翻译机·Very忠实粉)',
        emoji: '🤖🔧',
        color: '#b45309',
        roast: 'Zero grammar errors, yet "make a big risk" and flat B2 rhythm still give off faint dictionary vibes (语法满分，但自带翻译腔).',
        patch: 'Your Patch: Play Stage 1 Authority Tuner & Stage 2 Precision Sniper!',
        recommendStage: 'stage2'
      },
      chameleon: {
        badge: 'C1–C2 DIAGNOSIS · 03',
        title: 'Outfit Mismatcher (场合错位侠·论文聊天师)',
        emoji: '🎩🩳',
        color: '#3730a3',
        roast: 'You drop "furthermore" over beers and slip "super crazy" into board memos (撸串念论文，汇报太随意).',
        patch: 'Your Patch: Shift gears in Stage 4 Register Gearbox & Leak Detector!',
        recommendStage: 'stage4'
      },
      diplomat: {
        badge: 'C1–C2 DIAGNOSIS · 04',
        title: 'Wall Street Diplomat (华尔街外交官·C2大师)',
        emoji: '🧭✨',
        color: '#0f9d68',
        roast: 'You read British subtext at 100 paces, shift registers effortlessly, and laugh at deadpan irony on cue (软刀子收放自如，英美冷幽默秒懂)!',
        patch: 'Mastery Challenge: Complete Stage 4 Cohesion & Stage 5 Metaphor Atlas!',
        recommendStage: 'stage5'
      }
    }
  }
};
