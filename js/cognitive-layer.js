/* ==========================================================================
   Living English · Vol. II (C1–C2) — Cognitive-First Calibration Layer
   1. Adaptive Cognitive Bottleneck Finder (按认知卡点直达)
   2. Derivable Mechanism vs. Convention Tagging (可推导机制 vs 纯约定直记)
   3. Rhetorical Cost & Misuse Counterexamples (修辞代价与失效反例)
   4. Upstream Cognitive Repair for all 18 Typed Output Tasks (错因溯源回退)
   ========================================================================== */

window.COGNITIVE_LAYER = {
  bottlenecks: [
    {
      symptom: 'Grammar is spotless, yet emails accidentally alarm stakeholders (语法全对，但汇报总让人听出坏消息)',
      stageId: 'seed',
      targetLabel: 'Stage 0 · Framing & End-Focus'
    },
    {
      symptom: 'Keynotes & executive memos feel flat and lightweight (演讲和备忘录缺乏权威感，或名词化堆成官僚腔)',
      stageId: 'stage1',
      targetLabel: 'Stage 1 · Inversion & Nominalization'
    },
    {
      symptom: 'Still write "make a threat / very angry / make simpler" (仍有塑料翻译腔，动词搭配不地道)',
      stageId: 'stage2',
      targetLabel: 'Stage 2 · Collocations & Precision'
    },
    {
      symptom: 'Misread polite UK/US rejections as praise, or push back too bluntly (听不懂外企潜台词，或反驳太硬)',
      stageId: 'stage3',
      targetLabel: 'Stage 3 · Subtext & Pushback'
    },
    {
      symptom: 'Drop "furthermore" in casual chats or "super/gonna" in board decks (场合切换时语域穿帮)',
      stageId: 'stage4',
      targetLabel: 'Stage 4 · Register Gearbox'
    },
    {
      symptom: 'Miss idioms & dry irony in The Economist, podcasts, or dinners (外刊隐喻与英式冷幽默接不住梗)',
      stageId: 'stage5',
      targetLabel: 'Stage 5 · Metaphor & Dry Irony'
    }
  ],
  stages: {
    seed: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'End-Focus is a human working-memory law: listeners weight the final clause heaviest, so clause order predicts emotional framing.',
      wrongExample: 'Hiding an urgent blocker in a concessive clause: "While the server is completely down for all users, our design refresh looks clean."',
      rightExample: 'Match End-Focus to the real priority: "While the design refresh is ready, our top priority is restoring the live server outage."',
      whyFails: 'Framing is a spotlight, not a smokescreen. Putting a critical incident in the opening "While..." slot makes you sound evasive or out of touch with reality.',
      scopeRule: 'Use bad-news-first End-Focus when the setback is bounded and the net verdict is genuinely positive; put the risk LAST when you need urgent action.',
      outputRepairs: [
        '🧠 Upstream Repair: To demote the setback to background context, open the sentence with a concessive wrapper like "While" (or "Although").',
        '🧠 Upstream Repair: End-Focus puts the winning takeaway in the final clause — land the sentence directly on the positive outcome ("customer trust grew").',
        '🧠 Upstream Repair: To contrast what you rejected upfront against what you chose at the end, open with "Rather than" + -ing.'
      ]
    },
    stage1: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Negative inversion creates stage tension by delaying the subject; nominalization packs a whole clause into a noun so you can evaluate it — but it carries a real clarity cost.',
      wrongExample: 'Over-nominalizing to sound smart: "The implementation of the termination of the contract caused the dissatisfaction of the client."',
      rightExample: 'Targeted nominalization: "Ending the contract early triggered client dissatisfaction." (or "Their failure to respond triggered a crisis.")',
      whyFails: 'Nominalization hides WHO acted ("the implementation of the termination..."). Stacking nominalizations turns crisp editorial prose into evasive bureaucratic fog.',
      scopeRule: 'Use negative inversion sparingly (1 per speech/memo) for true emphasis; use nominalization ONLY when packaging an already-known action as the subject of a causal verb.',
      outputRepairs: [
        '🧠 Upstream Repair: Putting a negative phrase ("Not only") at the front triggers question-style auxiliary inversion — past tense "finished" splits into "did we finish".',
        '🧠 Upstream Repair: "Rarely" at the front pulls the Present Perfect auxiliary before the subject ("I have seen" → "Rarely have I seen").',
        '🧠 Upstream Repair: Compress the verb phrase "failed to respond" into a noun slot after "Their" → "failure".'
      ]
    },
    stage2: {
      nature: 'convention',
      natureLabel: '📌 Convention · Store Directly (纯约定直记)',
      natureNote: 'Strong collocations ("pose a threat", "reach a consensus", "heavy rain") are arbitrary native partnerships — do not try to derive them from Chinese logic; store the 2-word bond directly.',
      wrongExample: 'Swapping synonyms by dictionary meaning: "make a threat", "do a consensus", "large rain".',
      rightExample: 'Locking the native verb-noun bond: "pose a threat", "reach a consensus", "heavy rain".',
      whyFails: 'Grammar is legal, yet English stores high-frequency meanings as pre-bonded chunks. Breaking the bond immediately signals word-for-word translation.',
      scopeRule: 'Learn the verb + noun together as a single lexical unit; replace "very + adjective" with a single graded verb/adjective only when the intensity truly matches.',
      outputRepairs: [
        '🧠 Upstream Repair: "threat" marries the verb "pose" by native convention ("pose a threat"), never "make" or "do".',
        '🧠 Upstream Repair: Instead of "make simpler", pick the single executive verb meaning "remove friction from a workflow" → "streamline".',
        '🧠 Upstream Repair: Check the fixed verb-noun bond "reach a ___" for group agreement → "consensus".'
      ]
    },
    stage3: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'The politeness-distance mechanism (higher stakes → softer surface, firmer boundary) is derivable across cultures; exact UK/US diplomatic idioms ("With all due respect", "circle back") are conventions.',
      wrongExample: 'Using British soft-pushback ("That\'s certainly an interesting idea") when a direct legal/safety "No" is required — or mistaking "With all due respect" for genuine warmth.',
      rightExample: 'Pair a brief soft opener with a crystal-clear boundary: "I see the upside here, yet we can\'t ship before the security audit clears."',
      whyFails: 'Subtext works only when both sides share the cultural code. Over-softening in an urgent or cross-cultural setting leaves teammates thinking you actually agreed.',
      scopeRule: 'Soften the WRAPPER, never the DECISION. Make sure the concrete constraint or next action after "yet / however" is unambiguous.',
      outputRepairs: [
        '🧠 Upstream Repair: Avoid absolute claims ("always lower"). Use the calibrated frequency hedge meaning "generally lean toward" → "tend" ("tend to lower").',
        '🧠 Upstream Repair: Recall the classic velvet-glove veto opener: "With all due ___" → "respect".',
        '🧠 Upstream Repair: Recall the scope-limiting hedge chunk meaning "partially, not 100%" → "to some extent".'
      ]
    },
    stage4: {
      nature: 'mechanism',
      natureLabel: '⚙️ Derivable Mechanism (可推导机制)',
      natureNote: 'Register is a coupled system: contractions, pronouns, verbs, and connectors shift TOGETHER across Gears 1–4 — mixing two gears in one sentence creates an audible "leak".',
      wrongExample: 'Mixing Gear 4 & Gear 1: "Furthermore, the Q3 numbers were super messy, so we\'re gonna fix it ASAP."',
      rightExample: 'Gear-consistent prose: "Furthermore, Q3 results showed notable variance; consequently, we have initiated a full audit." (or casual: "Q3 was messy, so we\'re fixing it fast.")',
      whyFails: 'Neither casual nor formal is "better" — what sounds unnatural is wearing a tuxedo jacket ("Furthermore") with flip-flops ("super messy / gonna").',
      scopeRule: 'Pick ONE target gear for the room (pub / standup / client email / board memo) and align contractions, verbs, and connectors to that single gear.',
      outputRepairs: [
        '🧠 Upstream Repair: Replace casual "but" after a semicolon with a formal Gear-4 contrast connector → "nonetheless" (or "nevertheless").',
        '🧠 Upstream Repair: Replace everyday "Because of" with the formal Gear-4 evidence opener "___ of the new data" → "In light" ("In light of").',
        '🧠 Upstream Repair: For crisp side-by-side formal contrast between two regions ("Asia ... European ..."), open with "Whereas".'
      ]
    },
    stage5: {
      nature: 'hybrid',
      natureLabel: '🔀 Mechanism × Convention (机制×约定)',
      natureNote: 'Conceptual metaphor domains (Sailing / Sports / Theater) explain WHY clusters of idioms behave systematically; individual idiom wording ("move the goalposts", "weather the storm") and dry-irony delivery are cultural conventions.',
      wrongExample: 'Mixing incompatible metaphors ("We need to weather the goalposts on a level playing field") OR using dry deadpan irony in a high-stress text message with strangers.',
      rightExample: 'Stay inside ONE metaphor world per sentence ("weather the storm"), and reserve dry understatement for audiences who share your context and tone cues.',
      whyFails: 'Mixed metaphors collide visually and sound clumsy; dry irony has zero literal warning labels, so without vocal tone or shared trust it can be misread as hostility or incompetence.',
      scopeRule: 'One clean metaphor per thought; never stack two idioms in one clause, and skip dry irony when clarity or psychological safety is at stake.',
      outputRepairs: [
        '🧠 Upstream Repair: Picture the Sports metaphor of changing the target mid-game — "move the ___" → "goalposts".',
        '🧠 Upstream Repair: Picture the Sailing metaphor of surviving rough seas — "___ the storm" → "weather".',
        '🧠 Upstream Repair: Picture the Theater/Room metaphor of an obvious issue everyone avoids mentioning — "the ___ in the room" → "elephant".'
      ]
    }
  },
  diagnoseOutput: function (stageId, idx, rawInput) {
    const v = String(rawInput || '').trim().toLowerCase().replace(/[’‘]/g, "'");
    if (!v) return '🧠 Empty input — type your best attempt first so the feedback can pinpoint your exact cognitive gap!';

    if (stageId === 'seed') {
      if (idx === 0 && /\b(but|however)\b/.test(v)) return '🎯 Detected Flat Contrast: "but / however" puts the setback in the main clause. To demote bad news upfront, open with "While" (or "Although").';
      if (idx === 2 && /\binstead\b/.test(v)) return '🎯 Close! "Instead of" works in general, yet this frame trains the sharper executive opener "Rather than" + -ing.';
    }
    if (stageId === 'stage1') {
      if (idx === 0 && /\b(do|have|were|was)\b/.test(v)) return '🎯 Detected Auxiliary/Tense Mismatch: "finish" is a past action verb ("came in under budget"), so negative inversion pulls "did" before "we".';
      if (idx === 1 && /\b(did|do|was|am)\b/.test(v)) return '🎯 Detected Perfect-Aspect Miss: the verb is past participle "seen", so "Rarely" pulls the Present Perfect auxiliary "have" before "I".';
      if (idx === 2 && /\bfail\b|\bfailed\b|\bfailing\b/.test(v)) return '🎯 Detected Un-Nominalised Verb: after possessive "Their ___", you need the abstract noun slot → "failure".';
    }
    if (stageId === 'stage2') {
      if (idx === 0 && /\b(make|do|give|bring|cause)\b/.test(v)) return '🎯 Detected Translationese Verb: English binds "threat" to "pose" by native convention ("pose a threat"), never "make / do / give".';
      if (idx === 1 && /make|simpler|easy/.test(v)) return '🎯 Still using a weak multi-word phrase — replace "make simpler" with the single C1 verb for removing workflow friction: "streamline".';
      if (idx === 2 && /\b(agreement|decision|deal)\b/.test(v)) return '🎯 Good general noun, yet the executive collocation for unified group agreement is "reach a consensus".';
    }
    if (stageId === 'stage3') {
      if (idx === 0 && /\b(always|must|surely)\b/.test(v)) return '🎯 Detected Unhedged Absolute: swap the absolute for the calibrated tendency verb "tend" ("tend to lower").';
      if (idx === 1 && /\b(apologies|honesty|politeness)\b/.test(v)) return '🎯 Close diplomatic instinct! The exact fixed executive veto opener is "With all due respect".';
      if (idx === 2 && /\b(degree|level|point)\b/.test(v)) return '🎯 Right scope idea! The fixed high-frequency chunk paired with "to some ___" here is "extent".';
    }
    if (stageId === 'stage4') {
      if (idx === 0 && /\b(but|yet|still)\b/.test(v)) return '🎯 Detected Gear-2 Connector in a Gear-4 Slot: after a semicolon in formal prose, upgrade "but" to "nonetheless" (or "nevertheless").';
      if (idx === 1 && /\bbecause\b|\bdue\b/.test(v)) return '🎯 Detected Lower-Gear Opener: the slot ends with "of the new data" — use the formal evidence frame "In light" ("In light of").';
      if (idx === 2 && /\b(but|however)\b/.test(v)) return '🎯 Detected Mid-Sentence Connector at Opener: to contrast two regions cleanly from the start, open with "Whereas".';
    }
    if (stageId === 'stage5') {
      if (idx === 0 && /\b(rules|target|line)\b/.test(v)) return '🎯 Right meaning, literal wording! In the Sports metaphor, changing criteria mid-game is "move the goalposts".';
      if (idx === 1 && /\b(survive|pass|beat|overcome)\b/.test(v)) return '🎯 Right meaning, literal verb! In the Sailing metaphor, enduring rough seas is "weather the storm".';
      if (idx === 2 && /\b(problem|issue|matter)\b/.test(v)) return '🎯 Right meaning, literal noun! The iconic Theater/Room idiom for an ignored problem is "the elephant in the room".';
    }

    const stageObj = this.stages && this.stages[stageId];
    return (stageObj && stageObj.outputRepairs && stageObj.outputRepairs[idx]) || '🧠 Return to the stage mechanism above or tap Hint.';
  }
};
