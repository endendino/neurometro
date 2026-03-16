/**
 * studyModules.js — Guided tour content for the Study mode.
 *
 * Each tour has:
 *   - sections[]: prose + mapHighlight per section
 *   - Each section can have an inline quickCheck question
 *   - pattern: the deficit fingerprint (nerve tours only)
 *   - trap: the classic mimic or pitfall (nerve tours only)
 *
 * mapHighlight: { nerveId, stationId }
 *   nerveId  → dims all other nerve lines, highlights this one
 *   stationId → adds a pulsing ring to this specific station
 *   both null → full map, neutral state
 */

// ─────────────────────────────────────────────────────────────────────────────
// FRAMEWORK TOURS — concept-first, no specific nerve
// ─────────────────────────────────────────────────────────────────────────────

export const FRAMEWORK_TOURS = [
  {
    id: 'framework_map',
    title: 'How to Read the Map',
    subtitle: 'The subway metaphor explained',
    icon: '🗺️',
    color: '#0891B2',
    estimatedMinutes: 4,
    district: 'upper',
    nerveId: null,
    sections: [
      {
        id: 'the-hub',
        heading: 'The Hub: Origin of Everything',
        body: `Every line on the map starts at the same place — the hub on the left. In the upper district, that's the brachial plexus: a tangle of roots from C5 through T1 that reorganizes itself into five distinct peripheral nerves. Think of it as Grand Central. Nerve roots arrive from the spinal cord and depart as named lines heading down the arm. Damage to the hub affects everything downstream; damage to a single line only affects what that line supplies.`,
        mapHighlight: { nerveId: null, stationId: null },
      },
      {
        id: 'the-lines',
        heading: 'The Lines: Individual Nerves',
        body: `Each colored line is a named peripheral nerve. The radial line runs along the back of the arm (extensors). The median line runs through the carpal tunnel (thenar muscles, flexor side). The ulnar line hugs the medial elbow then dives into the hand (intrinsics). Each line has its own color — and you'll see the same color in the game when that nerve is the answer. The color isn't decorative; it's a memory scaffold.`,
        mapHighlight: { nerveId: 'radial', stationId: null },
        quickCheck: {
          question: 'Which nerve line supplies the thenar muscles (thumb abduction/opposition)?',
          choices: ['Radial', 'Median', 'Ulnar', 'Axillary'],
          answer: 1,
          explanation: 'The median nerve supplies the thenar eminence — specifically APB, opponens pollicis, and the lateral head of FPB. This is why carpal tunnel syndrome causes thenar wasting.',
        },
      },
      {
        id: 'the-stations',
        heading: 'The Stations: Lesion Sites',
        body: `Each circle on a line is a station — a specific anatomical location where that nerve is vulnerable to injury. The spiral groove on the radial line. The carpal tunnel on the median line. The cubital tunnel on the ulnar line. The station isn't a random point; it's a place where anatomy makes the nerve exposed: a tight tunnel, a bone groove, a fibrous arch. When you answer a vignette in the game, you're identifying both the line (which nerve?) and the station (where on that nerve?).`,
        mapHighlight: { nerveId: 'radial', stationId: 'rad_spiral' },
        quickCheck: {
          question: 'What does it mean clinically if a station is "further distal" on the line?',
          choices: [
            'More muscles are affected',
            'Fewer muscles are affected — only those whose branches leave distal to that point',
            'The sensory loss is larger',
            'The reflex loss is more pronounced',
          ],
          answer: 1,
          explanation: 'As you move distally, proximal branches have already left the nerve. A wrist-level ulnar injury spares FCU and FDP (branches leave at the elbow), so fewer muscles are lost than a cubital tunnel injury.',
        },
      },
      {
        id: 'the-game',
        heading: 'From Map to Bedside',
        body: `The game presents you with a real clinical scenario — a patient, a mechanism, a set of deficits — and asks you to find the station. Before you click, you're doing exactly what a neurologist does: first narrow the line (which nerve fits this pattern?), then narrow the station (which level explains what's lost AND what's spared?). The station you click is your localization. Get both right, and you understand the case. That's the whole skill.`,
        mapHighlight: { nerveId: null, stationId: null },
      },
    ],
    pattern: null,
    trap: null,
  },

  {
    id: 'framework_localize',
    title: 'The Localization Ladder',
    subtitle: 'UMN → nerve → level — step by step',
    icon: '🪜',
    color: '#7C3AED',
    estimatedMinutes: 5,
    district: 'upper',
    nerveId: null,
    sections: [
      {
        id: 'umn-lmn',
        heading: 'Step 1 — UMN or LMN?',
        body: `Before you touch the map, ask one question: is this an upper or lower motor neuron problem? UMN lesions (brain, spinal cord) give you hyperreflexia, spasticity, and an extensor plantar response. LMN lesions (nerve roots, plexus, peripheral nerve) give you flaccidity, hyporeflexia, and atrophy. Everything in this game is LMN — peripheral nerve injury. If you see brisk reflexes or a Babinski sign, stop: the problem is above the map.`,
        mapHighlight: { nerveId: null, stationId: null },
        quickCheck: {
          question: 'A patient has wrist drop, a flaccid arm, and a depressed brachioradialis reflex. This is most consistent with:',
          choices: [
            'Upper motor neuron lesion (cortical stroke)',
            'Lower motor neuron lesion (peripheral nerve injury)',
            'Neuromuscular junction dysfunction',
            'Myopathy',
          ],
          answer: 1,
          explanation: 'Flaccidity, hyporeflexia, and focal weakness in a nerve distribution (wrist drop = radial nerve territory) all point to LMN / peripheral nerve. UMN lesions cause spasticity and hyperreflexia, not flaccidity.',
        },
      },
      {
        id: 'which-nerve',
        heading: 'Step 2 — Which Nerve?',
        body: `Once you're sure it's LMN, match the pattern of weakness to a nerve's motor territory. Wrist drop with intact biceps and grip? That's radial. Thenar wasting with thumb/index numbness? Median. Claw hand affecting ring and little fingers with hypothenar wasting? Ulnar. The pattern-match doesn't require memorizing lists — it requires understanding what each nerve supplies. The lines on the map are a visual anchor for that.`,
        mapHighlight: { nerveId: 'ulnar', stationId: null },
      },
      {
        id: 'which-level',
        heading: 'Step 3 — Which Level?',
        body: `Now you have the line — but which station? The key principle: branches leave the nerve proximally. So the more proximal the lesion, the more you lose. Use what's SPARED to localize. If triceps is working, the radial nerve lesion must be distal to where the triceps branch leaves (below the axilla). If FCU is working, the ulnar lesion must be at the wrist, not the elbow. Spared muscles are often more diagnostic than lost ones.`,
        mapHighlight: { nerveId: 'radial', stationId: 'rad_spiral' },
        quickCheck: {
          question: 'A patient has ulnar nerve injury with FCU weakness AND claw hand. The lesion is most likely at:',
          choices: ["Guyon's canal (wrist)", 'Cubital tunnel (elbow)', 'Axilla', 'Carpal tunnel'],
          answer: 1,
          explanation: "FCU is supplied by branches that leave the ulnar nerve at the elbow. If FCU is weak, the lesion must be at or above the cubital tunnel — Guyon's canal (wrist) would spare FCU.",
        },
      },
      {
        id: 'the-spared-key',
        heading: 'The Golden Rule: Use What\'s Spared',
        body: `Every exam question gives you both what's lost and what's intact. The intact findings are the gift. Triceps works → radial nerve lesion is below the spiral groove. Hip flexion works → femoral nerve lesion is below the inguinal ligament. This isn't a memorization trick — it's basic anatomy. Branches that leave a nerve proximally are spared when the lesion is distal. Build this habit, and localization becomes logical, not rote.`,
        mapHighlight: { nerveId: null, stationId: null },
      },
    ],
    pattern: null,
    trap: null,
  },

  {
    id: 'framework_deficit',
    title: 'Reading the Deficit',
    subtitle: 'Motor, sensory, and reflex — each tells a different story',
    icon: '🔬',
    color: '#059669',
    estimatedMinutes: 4,
    district: 'upper',
    nerveId: null,
    sections: [
      {
        id: 'motor',
        heading: 'Motor: What Can\'t They Do?',
        body: `Motor deficits are the most localizing finding in peripheral nerve disease. Test each muscle group individually and ask: does this weakness fit one nerve's territory? A patient who can't extend the wrist but can still flex it and grip strongly — that's a focal, nerve-specific pattern. Compare this to proximal symmetric weakness (myopathy) or distal symmetric weakness (polyneuropathy). Focal, asymmetric weakness in a nerve distribution is the fingerprint of mononeuropathy.`,
        mapHighlight: { nerveId: null, stationId: null },
        quickCheck: {
          question: 'Proximal symmetric weakness affecting both legs equally is most suggestive of:',
          choices: [
            'Mononeuropathy (single nerve injury)',
            'Myopathy or proximal polyneuropathy',
            'Carpal tunnel syndrome',
            'Radial nerve palsy',
          ],
          answer: 1,
          explanation: 'Focal mononeuropathy causes weakness in one nerve\'s territory, unilaterally. Symmetric proximal weakness affecting multiple muscles in both limbs is the pattern of myopathy or inflammatory polyneuropathy — not a single nerve injury.',
        },
      },
      {
        id: 'sensory',
        heading: 'Sensory: Follow the Map',
        body: `Sensory loss in peripheral nerve injury follows the nerve's cutaneous distribution — not a dermatomal pattern (which would suggest a nerve root problem). The median nerve supplies the palmar surface of the thumb, index, middle, and lateral ring finger. The ulnar nerve supplies the medial 1.5 fingers. If the sensory loss follows a precise nerve territory, you're dealing with mononeuropathy. If it follows a dermatomal strip, think radiculopathy. If it's stocking-glove, think polyneuropathy. The distribution is the diagnosis.`,
        mapHighlight: { nerveId: 'median', stationId: null },
      },
      {
        id: 'reflex',
        heading: 'Reflex: The Built-in Level Indicator',
        body: `Reflexes are your free localization tool. The biceps reflex runs through C5-C6 and the musculocutaneous nerve. Brachioradialis through C6 and the radial nerve. Triceps through C7 and the radial nerve. A depressed brachioradialis with a preserved triceps? The radial nerve is injured below where the triceps branch departs — consistent with a spiral groove lesion. You don't need extra tests; the reflex already told you the level. In the lower limb: patellar reflex → femoral nerve (L4); Achilles reflex → tibial nerve (S1).`,
        mapHighlight: { nerveId: 'radial', stationId: 'rad_spiral' },
        quickCheck: {
          question: 'A patient has an absent patellar reflex with preserved Achilles reflex. Which nerve is most likely affected?',
          choices: ['Sciatic nerve', 'Tibial nerve', 'Femoral nerve', 'Common peroneal nerve'],
          answer: 2,
          explanation: 'The patellar reflex is mediated by the femoral nerve (L2-L4). The Achilles reflex depends on the tibial nerve (S1). An absent patellar reflex with preserved Achilles points squarely to the femoral nerve.',
        },
      },
    ],
    pattern: null,
    trap: null,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// NERVE TOURS — one per nerve, upper + lower district
// ─────────────────────────────────────────────────────────────────────────────

export const NERVE_TOURS = [
  // ── UPPER DISTRICT ────────────────────────────────────────────────────────

  {
    id: 'tour_radial',
    nerveId: 'radial',
    district: 'upper',
    title: 'The Radial Line',
    subtitle: 'Wrist drop, spiral groove, and the PIN',
    icon: '💪',
    color: '#DC2626',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'overview',
        heading: 'The Extensor Nerve',
        body: `The radial nerve is the extension nerve of the upper limb. If it extends something — wrist, fingers, thumb — the radial nerve is almost certainly involved. It carries fibers from C5 through T1, originates as the largest branch of the posterior cord, and takes a winding course through the axilla and down the posterior humerus. Its defining anatomical feature is the spiral groove: a shallow channel on the posterior humerus where the nerve is exposed to compression.`,
        mapHighlight: { nerveId: 'radial', stationId: null },
      },
      {
        id: 'axilla',
        heading: 'Station: The Axilla',
        body: `A radial nerve injury in the axilla is the most proximal — and most damaging — lesion on this line. You lose everything: triceps (elbow extension), wrist extensors, finger extensors, thumb extensors, and brachioradialis. Sensory loss covers the posterior arm, dorsal forearm, dorsal hand, and first web space. The classic cause is a crutch that's used too long and compresses the nerve in the axilla — "crutch palsy." The triceps reflex is lost.`,
        mapHighlight: { nerveId: 'radial', stationId: 'rad_axilla' },
        quickCheck: {
          question: 'At the axilla, the radial nerve gives a branch to triceps. What does this mean for a spiral groove lesion?',
          choices: [
            'Triceps will be weak',
            'Triceps will be spared — its branch leaves before the spiral groove',
            'The reflex will be absent',
            'Only sensory loss occurs',
          ],
          answer: 1,
          explanation: 'The triceps branch departs proximal to the spiral groove. So a spiral groove compression (like Saturday Night Palsy) leaves triceps function and the triceps reflex intact — a key clinical differentiator from an axilla-level lesion.',
        },
      },
      {
        id: 'spiral-groove',
        heading: 'Station: The Spiral Groove',
        body: `This is the high-yield station on the radial line — the most common site of radial nerve compression. The nerve winds around the posterior humerus here, making it vulnerable whenever the arm is pressed against a hard surface for a prolonged period. "Saturday Night Palsy" (arm draped over a chair) and "Honeymoon Palsy" (partner's head on arm during sleep) both happen here. You get wrist drop and finger drop, but — crucially — triceps is spared and the triceps reflex is intact. Brachioradialis reflex is depressed.`,
        mapHighlight: { nerveId: 'radial', stationId: 'rad_spiral' },
      },
      {
        id: 'pin',
        heading: 'Station: The PIN (Posterior Interosseous Nerve)',
        body: `After the radial nerve passes the elbow, it splits. The deep motor branch dives through the supinator muscle and becomes the posterior interosseous nerve (PIN). A PIN injury is purely motor — there is no sensory loss at all, because the sensory branch (superficial radial) takes a separate course. Even within the motor loss, wrist extension is preserved: the extensor carpi radialis longus (ECRL) gets its branch before the nerve enters the supinator. So you see finger and thumb extension loss with intact wrist extension and intact sensation. This is the "PIN syndrome" trap.`,
        mapHighlight: { nerveId: 'radial', stationId: 'rad_pin' },
        quickCheck: {
          question: 'A patient has loss of finger and thumb extension but can extend the wrist and has no sensory loss. Where is the lesion?',
          choices: ['Axilla', 'Spiral groove', 'PIN (posterior interosseous nerve)', 'Wrist (superficial radial)'],
          answer: 2,
          explanation: 'PIN syndrome: purely motor, spares wrist extension (ECRL branch leaves before the supinator), and has no sensory loss (the superficial branch is separate). Spiral groove injuries cause wrist drop and have a dorsal hand sensory component.',
        },
      },
      {
        id: 'wrist',
        heading: 'Station: The Wrist (Superficial Radial)',
        body: `The superficial radial nerve is the sensory-only terminal branch, coursing along the radial side of the wrist before spreading over the dorsal hand and first web space. A lesion here — from a tight watch strap, handcuffs, or wrist fracture — causes purely sensory loss on the dorsal hand and dorsal thumb/index/middle. No motor loss whatsoever. The wrist extends fine, the fingers extend fine. This is the most distal and clinically mildest station on the radial line.`,
        mapHighlight: { nerveId: 'radial', stationId: 'rad_wrist' },
      },
    ],
    pattern: 'Wrist drop + finger/thumb extension loss + dorsal hand sensory loss → radial nerve. Triceps SPARED = spiral groove (not axilla). NO sensory + wrist ext preserved = PIN.',
    trap: 'Don\'t confuse spiral groove with PIN. In the spiral groove: wrist drops, brachioradialis is weak, and there IS dorsal hand sensory loss. In PIN: wrist extends (ECRL intact), NO sensory loss, only finger/thumb extensors fail. The sensory exam is the differentiator.',
  },

  {
    id: 'tour_median',
    nerveId: 'median',
    district: 'upper',
    title: 'The Median Line',
    subtitle: 'Thenar wasting, AIN, and the carpal tunnel',
    icon: '✋',
    color: '#059669',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'overview',
        heading: 'The Hand\'s Flexor Nerve',
        body: `The median nerve runs down the anterior (flexor) compartment of the forearm and enters the hand through the carpal tunnel. It's most famous for carpal tunnel syndrome, but its territory is broader: it controls most forearm flexors, the thenar eminence (thumb opposition), and sensation over the palmar thumb, index, middle, and lateral ring fingers. The mnemonic is "LOAF": Lumbricals 1&2, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis. These are the thenar muscles you test.`,
        mapHighlight: { nerveId: 'median', stationId: null },
      },
      {
        id: 'proximal',
        heading: 'Station: Proximal Arm',
        body: `A high median nerve injury in the proximal arm is rare but complete. You lose all forearm flexors (pronators, FCR, FDS, FDP index/middle, FPL), the thenar muscles, and the first two lumbricals. Sensory loss covers the lateral palm, palmar thumb, and palmar index/middle/lateral ring fingers. In practice, this level is most often seen after supracondylar humerus fractures in children or penetrating trauma. The hand is profoundly weak — the patient can't pronate, flex the wrist, or oppose the thumb.`,
        mapHighlight: { nerveId: 'median', stationId: 'med_proximal' },
      },
      {
        id: 'pronator',
        heading: 'Station: Pronator Teres',
        body: `Pronator syndrome is the elbow-level median nerve entrapment — often overlooked because it lacks the dramatic presentation of carpal tunnel. The nerve gets compressed between the two heads of pronator teres, or under the flexor digitorum superficialis arch. What's key: the palmar cutaneous branch (which supplies thenar skin and exits proximal to the carpal tunnel) IS involved, causing thenar skin numbness. This distinguishes it from carpal tunnel, where palmar cutaneous is spared. Symptoms are vague aching in the forearm, often worse with repetitive pronation.`,
        mapHighlight: { nerveId: 'median', stationId: 'med_pronator' },
        quickCheck: {
          question: 'A patient with forearm aching and median nerve distribution numbness also has numbness over the thenar skin (not just the fingers). The lesion is most likely:',
          choices: ['Carpal tunnel', 'Pronator syndrome (elbow level)', 'AIN syndrome', 'C6 radiculopathy'],
          answer: 1,
          explanation: 'The palmar cutaneous branch exits 5 cm proximal to the carpal tunnel and is NOT compressed in CTS. If thenar skin is numb, the lesion must be proximal to where the palmar cutaneous branch leaves — i.e., above the carpal tunnel, consistent with pronator syndrome.',
        },
      },
      {
        id: 'ain',
        heading: 'Station: Anterior Interosseous Nerve (AIN)',
        body: `The AIN is a purely motor branch that leaves the median nerve just below the elbow. It supplies three muscles only: flexor pollicis longus (thumb IP flexion), the lateral half of flexor digitorum profundus (DIP flexion of index and middle fingers), and pronator quadratus. There is NO sensory loss — ever. The clinical test is the "OK sign": ask the patient to make the OK circle with thumb and index finger. In AIN syndrome, they can't — the thumb IP won't flex, so they pinch with the pulp instead of the tip. Caused by fibrous bands near the elbow, often in young athletes.`,
        mapHighlight: { nerveId: 'median', stationId: 'med_ain' },
        quickCheck: {
          question: 'A patient cannot make an OK sign but has no sensory loss and normal wrist and finger flexion otherwise. This is:',
          choices: ['Carpal tunnel syndrome', 'AIN syndrome', 'Median nerve lesion at the axilla', 'Ulnar nerve injury'],
          answer: 1,
          explanation: 'AIN syndrome: purely motor (FPL + FDP index/middle + pronator quadratus), no sensory loss, preserved grasp. The failed OK sign (can\'t flex thumb IP + index DIP simultaneously) is pathognomonic.',
        },
      },
      {
        id: 'carpal',
        heading: 'Station: The Carpal Tunnel',
        body: `Carpal tunnel syndrome is the most common peripheral neuropathy — period. The median nerve is compressed under the flexor retinaculum at the wrist. Two key pearls: first, the palmar cutaneous branch exits proximal to the tunnel, so thenar SKIN is spared even when the thenar muscles are wasting. The numbness is palmar thumb/index/middle/lateral ring, not the palm itself. Second, Phalen's sign (wrist flexion reproduces symptoms) and Tinel's sign (tapping the wrist) are suggestive but not definitive. Late-stage CTS causes APB wasting — the patient literally can't oppose the thumb.`,
        mapHighlight: { nerveId: 'median', stationId: 'med_carpal' },
      },
    ],
    pattern: 'Thenar wasting + palmar thumb/index/middle numbness + weak opposition = median nerve. Carpal tunnel: palmar skin SPARED (palmar cutaneous). AIN: failed OK sign, zero sensory loss.',
    trap: 'The palmar cutaneous branch trick: it exits 5 cm proximal to the carpal tunnel and supplies thenar SKIN. CTS spares it. If a patient has numbness over the palm itself (not just fingers), the lesion is proximal to the carpal tunnel — think pronator syndrome or higher.',
  },

  {
    id: 'tour_ulnar',
    nerveId: 'ulnar',
    district: 'upper',
    title: 'The Ulnar Line',
    subtitle: 'Claw hand, cubital tunnel, and the ulnar paradox',
    icon: '🖐️',
    color: '#7C3AED',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'overview',
        heading: 'The Intrinsic Hand Nerve',
        body: `The ulnar nerve is the "intrinsic hand nerve" — it controls most of the small muscles of the hand that allow fine motor coordination. Its signature presentation is claw hand: when the ring and little fingers curl at rest because the interossei (which straighten the fingers at the MCP joint) are paralyzed. The ulnar nerve also controls the hypothenar muscles, all interossei, adductor pollicis, and the medial two lumbricals. Sensation covers the medial 1.5 fingers (palm and dorsum) and medial palm.`,
        mapHighlight: { nerveId: 'ulnar', stationId: null },
      },
      {
        id: 'axilla',
        heading: 'Station: Axilla',
        body: `A high ulnar injury in the axilla is the most complete lesion. You lose FCU (wrist flexion toward the little finger), FDP to ring and little fingers (DIP flexion of those digits), all interossei, hypothenar muscles, adductor pollicis, and lumbricals 3-4. Sensory loss covers the medial 1.5 fingers (both palmar and dorsal) and medial palm. This level is seen with shoulder dislocations, axillary crutch use, or stab wounds. Claw hand will be pronounced because FDP is also lost (see the paradox below).`,
        mapHighlight: { nerveId: 'ulnar', stationId: 'uln_axilla' },
      },
      {
        id: 'cubital',
        heading: 'Station: Cubital Tunnel',
        body: `Cubital tunnel syndrome is the second most common peripheral neuropathy after CTS, and the most common ulnar nerve compression site. The nerve passes behind the medial epicondyle in a shallow groove — you can feel it there, and bumping it gives the familiar "funny bone" sensation. Prolonged elbow flexion (leaning on a desk, sleeping with a bent arm) compresses it. You get intrinsic hand weakness, ring-little finger numbness (dorsal AND palmar), and a positive Tinel's at the medial elbow. FCU is weak because its branch leaves at this level. Claw hand is present but mild.`,
        mapHighlight: { nerveId: 'ulnar', stationId: 'uln_cubital' },
        quickCheck: {
          question: 'A patient with cubital tunnel syndrome will have weakness of FCU (wrist ulnar flexion). A patient with Guyon\'s canal syndrome will:',
          choices: ['Also have FCU weakness', 'Have FCU spared, because its branch leaves at the elbow', 'Have no hand intrinsic weakness', 'Have normal sensation'],
          answer: 1,
          explanation: "FCU's branch leaves the ulnar nerve at the elbow (cubital tunnel level). Guyon's canal is at the wrist — by the time the nerve gets there, the FCU branch has long since departed. So Guyon's spares FCU, while cubital tunnel does not.",
        },
      },
      {
        id: 'guyons',
        heading: "Station: Guyon's Canal",
        body: `Guyon's canal is the fibro-osseous tunnel at the wrist through which the ulnar nerve passes. An injury here spares FCU and FDP (both leave the nerve at the elbow) and spares dorsal hand sensation (the dorsal cutaneous branch departs 5–6 cm above the wrist). So: the medial palm and palmar medial 1.5 fingers are numb; the dorsum of the hand is normal. Intrinsic hand muscles are weak, producing claw hand. The classic cause is handlebar pressure in cyclists or repeated use of tools. A hypothenar mass from a hook of hamate fracture is another.`,
        mapHighlight: { nerveId: 'ulnar', stationId: 'uln_guyon' },
        quickCheck: {
          question: 'The "ulnar paradox" states that claw deformity is more pronounced with wrist-level ulnar injuries than elbow-level. Why?',
          choices: [
            'Wrist injuries also damage the radial nerve',
            "At wrist level, FDP to ring/little is intact (spared) and still flexes the DIPs, worsening the claw",
            'Elbow injuries affect more muscles',
            'The paradox refers to sensory loss, not motor',
          ],
          answer: 1,
          explanation: "At elbow level (cubital tunnel), FDP to ring/little is also lost — so the DIP joints don't flex strongly, and the claw is mild. At wrist level (Guyon's), FDP is intact and actively pulls the DIP into flexion, making the claw worse. More distal = worse claw. That's the paradox.",
        },
      },
    ],
    pattern: 'Ring + little finger claw + hypothenar wasting + medial 1.5 finger numbness = ulnar nerve. FCU weak → elbow level. FCU spared + dorsal hand normal → wrist level (Guyon\'s).',
    trap: "The ulnar paradox: a wrist-level injury produces a WORSE claw than an elbow-level injury, because FDP (which flexes the DIP joints) is spared at the wrist. Also remember: the dorsal cutaneous branch leaves 5–6 cm above the wrist — so Guyon's canal injuries spare the dorsal hand. If dorsal medial hand is numb, the lesion is at or above the elbow.",
  },

  {
    id: 'tour_axillary',
    nerveId: 'axillary',
    district: 'upper',
    title: 'The Axillary Line',
    subtitle: 'Shoulder abduction, deltoid, and the quadrangular space',
    icon: '🤷',
    color: '#0891B2',
    estimatedMinutes: 4,
    sections: [
      {
        id: 'overview',
        heading: 'The Shoulder Abduction Nerve',
        body: `The axillary nerve is a short nerve with a specific job: abduct the arm past 15 degrees and externally rotate it at the shoulder. It supplies the deltoid (the bulk of shoulder abduction) and teres minor (external rotation). The sensory territory is a circular patch over the lateral shoulder — historically called the "regimental badge" area, where an epaulette would sit. The nerve exits the posterior cord of the brachial plexus and passes through the quadrangular space alongside the posterior circumflex humeral artery.`,
        mapHighlight: { nerveId: 'axillary', stationId: null },
      },
      {
        id: 'quad-space',
        heading: 'Station: Quadrangular Space',
        body: `The quadrangular space is a bony gap bordered by the surgical neck of the humerus above, the long head of triceps medially, and teres major below. The axillary nerve passes through it on its way to the deltoid. Compression here — from a shoulder dislocation, humeral neck fracture, or in athletes with quadrangular space syndrome — causes deltoid and teres minor weakness. The patient can't abduct the arm against resistance, and the lateral shoulder is numb. Shoulder dislocations are the classic cause in young patients; humeral neck fractures in the elderly.`,
        mapHighlight: { nerveId: 'axillary', stationId: 'ax_quad' },
        quickCheck: {
          question: 'After a shoulder dislocation, a patient cannot abduct the arm and has a numb lateral shoulder. Which test distinguishes axillary nerve injury from a rotator cuff tear?',
          choices: [
            'MRI of the shoulder',
            'Sensory testing over the lateral shoulder patch (regimental badge area)',
            'Biceps reflex testing',
            'EMG of the biceps',
          ],
          answer: 1,
          explanation: 'A rotator cuff tear causes mechanical weakness (supraspinatus) but no sensory deficit. Sensory loss over the regimental badge (lateral shoulder) strongly suggests axillary nerve injury, not a purely structural rotator cuff problem.',
        },
      },
      {
        id: 'distal',
        heading: 'Station: Distal Branch',
        body: `A distal axillary nerve injury (beyond where teres minor's branch leaves) results in partial deltoid loss with preserved teres minor. The lateral shoulder sensory loss is still present. This distinction matters less clinically but is occasionally tested. More practically: deltoid strength testing (abduction against resistance between 15 and 90 degrees) is the key physical exam. Supraspinatus initiates the first 15 degrees; deltoid drives the arc beyond that.`,
        mapHighlight: { nerveId: 'axillary', stationId: 'ax_distal' },
      },
    ],
    pattern: 'Deltoid weakness (can\'t abduct arm past 15°) + lateral shoulder sensory loss (regimental badge) = axillary nerve. Most common cause: anterior shoulder dislocation.',
    trap: "Don't confuse axillary nerve palsy with suprascapular nerve injury. The suprascapular nerve (from the upper trunk) supplies supraspinatus and infraspinatus — causing weakness in abduction initiation and external rotation, but NO sensory loss and a different mechanism (usually entrapment at the suprascapular notch in overhead athletes).",
  },

  {
    id: 'tour_musculocutaneous',
    nerveId: 'musculocutaneous',
    district: 'upper',
    title: 'The Musculocutaneous Line',
    subtitle: 'Biceps, coracobrachialis, and lateral forearm sensation',
    icon: '💪',
    color: '#D97706',
    estimatedMinutes: 4,
    sections: [
      {
        id: 'overview',
        heading: 'The Short Flexor Nerve',
        body: `The musculocutaneous nerve has the shortest course of any upper limb nerve. It pierces the coracobrachialis muscle almost immediately after arising from the lateral cord, then runs between biceps and brachialis on its way to the lateral forearm. Its motor territory is just three muscles: coracobrachialis (assists shoulder flexion), biceps (elbow flexion and supination), and brachialis (elbow flexion). Its sensory territory is the lateral forearm — from elbow to wrist on the radial side. The biceps reflex depends on this nerve (C5-C6).`,
        mapHighlight: { nerveId: 'musculocutaneous', stationId: null },
      },
      {
        id: 'proximal',
        heading: 'Station: Proximal (Coracobrachialis Level)',
        body: `Injury at the proximal level affects all three muscles and the lateral forearm sensation. The patient can't flex the elbow powerfully (brachialis and biceps both lost), can't supinate (biceps), and has weak shoulder flexion (coracobrachialis). The biceps reflex is absent. Lateral forearm is numb. This level is most often injured by shoulder dislocation, coracobrachialis hypertrophy in weightlifters, or penetrating trauma. Isolated musculocutaneous nerve injury is rare — usually part of a brachial plexus injury.`,
        mapHighlight: { nerveId: 'musculocutaneous', stationId: 'mc_proximal' },
        quickCheck: {
          question: 'A patient has weak elbow flexion, absent biceps reflex, and numbness over the lateral forearm. Shoulder abduction is normal. The most likely nerve injured is:',
          choices: ['Axillary', 'Radial', 'Musculocutaneous', 'Median'],
          answer: 2,
          explanation: 'Biceps weakness + absent biceps reflex + lateral forearm numbness is the musculocutaneous pattern. The axillary nerve causes deltoid weakness (shoulder abduction) with lateral SHOULDER numbness, not forearm numbness.',
        },
      },
      {
        id: 'distal-sensory',
        heading: 'Station: Lateral Cutaneous Nerve (Distal)',
        body: `The terminal sensory branch of the musculocutaneous nerve — the lateral cutaneous nerve of the forearm — can be compressed independently at the elbow. This happens at the lateral edge of the biceps tendon, particularly in activities requiring repetitive elbow extension with forearm pronation (throwing, rowing). The result is purely sensory: lateral forearm numbness and paresthesias, with entirely normal motor function. The biceps reflex is preserved. This "lateral antebrachial cutaneous nerve entrapment" is under-recognized and often mistaken for C6 radiculopathy.`,
        mapHighlight: { nerveId: 'musculocutaneous', stationId: 'mc_distal' },
      },
    ],
    pattern: 'Weak elbow flexion + weak supination + absent biceps reflex + lateral forearm numbness = musculocutaneous nerve. Pure lateral forearm sensory loss with normal motor = lateral cutaneous nerve entrapment at elbow.',
    trap: "Musculocutaneous palsy looks a lot like C6 radiculopathy: both cause biceps weakness and lateral arm/forearm sensory changes. The key differentiator: C6 radiculopathy also involves the brachioradialis (radial nerve territory, C6 root) and often has neck pain. Musculocutaneous injury leaves brachioradialis intact.",
  },

  // ── LOWER DISTRICT ───────────────────────────────────────────────────────

  {
    id: 'tour_femoral',
    nerveId: 'femoral',
    district: 'lower',
    title: 'The Femoral Line',
    subtitle: 'Quad weakness, patellar reflex, and the retroperitoneum',
    icon: '🦵',
    color: '#2563EB',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'overview',
        heading: 'The Quadriceps Nerve',
        body: `The femoral nerve is the nerve of knee extension and the patellar reflex. It carries L2-L4 fibers through the psoas muscle, passes under the inguinal ligament, and enters the femoral triangle to supply the quadriceps and sartorius. Its sensory branches include the saphenous nerve — the longest sensory nerve in the body — which runs all the way down the medial leg to the foot. The patellar reflex (L4) is your quick bedside test: if it's absent with intact Achilles, think femoral nerve or L4 pathology.`,
        mapHighlight: { nerveId: 'femoral', stationId: null },
      },
      {
        id: 'retroperitoneum',
        heading: 'Station: Retroperitoneum',
        body: `A femoral nerve injury in the retroperitoneum is the more proximal lesion — and critically, it takes out iliopsoas as well as quadriceps. The iliopsoas is the main hip flexor, and its branches leave the femoral nerve before it exits the pelvis. So: proximal injury → hip flexion weak + knee extension weak + patellar reflex absent. Causes include retroperitoneal hematoma (warfarin patients, hemophilia), psoas abscess, or retroperitoneal tumor compressing the nerve in the psoas groove. This is the "surgical" femoral nerve injury.`,
        mapHighlight: { nerveId: 'femoral', stationId: 'fem_proximal' },
        quickCheck: {
          question: 'A patient on warfarin develops sudden thigh pain with quadriceps weakness, hip flexor weakness, and absent patellar reflex. The diagnosis is:',
          choices: [
            'L4 radiculopathy from disc herniation',
            'Retroperitoneal hematoma compressing the femoral nerve proximally',
            'Femoral triangle compression (inguinal level)',
            'Common peroneal nerve palsy',
          ],
          answer: 1,
          explanation: 'Warfarin + sudden onset + hip flexor weakness (iliopsoas) + quad weakness + absent patellar reflex = retroperitoneal hematoma compressing the femoral nerve at the psoas level. The hip flexor weakness is the giveaway — it only occurs at the proximal level.',
        },
      },
      {
        id: 'femoral-triangle',
        heading: 'Station: Femoral Triangle',
        body: `At the femoral triangle (groin), the nerve has already given off branches to iliopsoas — so an injury here spares hip flexion. You get isolated quadriceps weakness and patellar reflex loss, but the patient can still flex the hip. Causes: femoral artery catheterization (interventional cardiology complication), inguinal lymph node dissection, hip replacement, or retractors during pelvic surgery. The saphenous sensory branch can also be affected, causing medial leg and foot numbness. Testing iliopsoas is the clinical trick that places the lesion.`,
        mapHighlight: { nerveId: 'femoral', stationId: 'fem_inguinal' },
      },
    ],
    pattern: 'Quad weakness + absent patellar reflex + medial leg sensory loss (saphenous) = femoral nerve. Iliopsoas (hip flexion) weak → proximal (retroperitoneal). Iliopsoas SPARED → distal (femoral triangle).',
    trap: "Femoral neuropathy vs L4 radiculopathy: both cause quad weakness and patellar reflex loss. L4 radiculopathy usually has back pain, dermatomal sensory loss on the anterior shin, and may involve tibialis anterior (dorsiflexion). Femoral neuropathy has medial leg/foot numbness (saphenous distribution) and no back pain. EMG differentiates definitively.",
  },

  {
    id: 'tour_obturator',
    nerveId: 'obturator',
    district: 'lower',
    title: 'The Obturator Line',
    subtitle: 'Hip adductors and medial thigh',
    icon: '🦵',
    color: '#9333EA',
    estimatedMinutes: 3,
    sections: [
      {
        id: 'overview',
        heading: 'The Hip Adductor Nerve',
        body: `The obturator nerve is the simplest lower limb nerve to characterize: it adducts the hip, and it supplies sensory innervation to the medial thigh. L2-L4 fibers travel through the obturator foramen — a notch in the pubic bone — to reach the adductor compartment. Loss of adductor function means the patient can't squeeze their knees together. Sensory loss produces a stripe of numbness on the inner thigh. Because the adductors aren't tested in the standard neurological exam, this nerve is frequently missed.`,
        mapHighlight: { nerveId: 'obturator', stationId: null },
      },
      {
        id: 'canal',
        heading: 'Station: Obturator Canal',
        body: `The obturator canal is the critical choke point — a tight passage through the obturator foramen where the nerve is susceptible to compression by pelvic tumors, obturator hernias, or during pelvic/hip surgery. The Howship-Romberg sign is classic for obturator hernia: pain down the medial thigh that worsens with hip extension, abduction, or internal rotation (movements that increase hernia pressure). Adductor weakness accompanies the pain. Post-total hip arthroplasty obturator palsy is another classic board scenario — the nerve is at risk from retractors.`,
        mapHighlight: { nerveId: 'obturator', stationId: 'obt_canal' },
        quickCheck: {
          question: 'An elderly patient has medial thigh pain and cannot adduct the hip. The pain worsens when the hip is extended. This is most consistent with:',
          choices: [
            'Femoral nerve compression',
            'Obturator hernia causing obturator nerve compression (Howship-Romberg sign)',
            'Meralgia paresthetica (lateral femoral cutaneous nerve)',
            'L4 radiculopathy',
          ],
          answer: 1,
          explanation: "Howship-Romberg sign: medial thigh pain + hip adductor weakness + pain worsens with hip extension/abduction. This is pathognomonic of obturator nerve compression from an obturator hernia. Meralgia paresthetica affects the lateral (not medial) thigh and is purely sensory.",
        },
      },
    ],
    pattern: 'Weak hip adduction (can\'t squeeze knees) + medial thigh sensory loss = obturator nerve. Howship-Romberg sign (pain with hip extension) → obturator hernia.',
    trap: "Don't confuse obturator with femoral. Femoral: knee extension (quads), anterior thigh/medial leg sensation, absent patellar reflex. Obturator: hip adduction only, medial thigh sensation, no reflex change. A practical test: have the patient cross their legs — adductor weakness makes this difficult.",
  },

  {
    id: 'tour_sciatic',
    nerveId: 'sciatic',
    district: 'lower',
    title: 'The Sciatic Line',
    subtitle: 'The longest nerve — and the most complete lower limb palsy',
    icon: '🦶',
    color: '#B45309',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'overview',
        heading: 'The Trunk of the Lower Limb',
        body: `The sciatic nerve is not really one nerve — it's two nerves wrapped in a common sheath: the tibial division (medial) and the common peroneal division (lateral). They travel together from the sacral plexus through the gluteal region and down the posterior thigh, usually dividing at the popliteal fossa. A complete sciatic lesion devastates the lower limb: foot drop (common peroneal), loss of plantarflexion (tibial), loss of hamstrings, and absent Achilles reflex. The only spared movements are hip flexion (femoral) and hip abduction/adduction.`,
        mapHighlight: { nerveId: 'sciatic', stationId: null },
      },
      {
        id: 'gluteal',
        heading: 'Station: Gluteal Region',
        body: `The gluteal region is the most proximal station on the sciatic line, just as the nerve exits the greater sciatic notch below piriformis. Injury here causes the complete picture: hamstrings weak (knee flexion, hip extension), everything below the knee gone (foot drop, no plantarflexion, no intrinsics), and absent Achilles reflex. Sensory loss covers the posterior thigh, entire lower leg, and entire foot. Classic causes: misplaced intramuscular injection into the medial gluteal region, hip replacement, or posterior hip dislocation.`,
        mapHighlight: { nerveId: 'sciatic', stationId: 'sci_gluteal' },
        quickCheck: {
          question: 'A patient has foot drop, absent Achilles reflex, and weak knee flexion (hamstrings), but normal hip abduction and normal patellar reflex. The lesion is:',
          choices: ['Common peroneal nerve at the fibular head', 'Femoral nerve at the inguinal ligament', 'Sciatic nerve in the gluteal region', 'L5 nerve root'],
          answer: 2,
          explanation: 'Hamstring weakness + foot drop + absent Achilles reflex = sciatic nerve. Common peroneal only causes foot drop (no hamstring weakness, no Achilles loss). The patellar reflex (femoral) is intact because the femoral nerve is separate.',
        },
      },
      {
        id: 'thigh',
        heading: 'Station: Posterior Thigh',
        body: `A lesion of the sciatic nerve in the posterior thigh (after the gluteal region) is distinguished by one critical finding: hamstrings are SPARED. The branches to the hamstrings leave the sciatic nerve in the proximal posterior thigh, before it descends further. So a posterior thigh lesion presents with foot drop, plantarflexion loss, absent Achilles, and distal lower leg/foot sensory loss — but knee flexion (hamstrings) is intact. This level is seen with posterior thigh trauma, fibrous bands, or tumors. The hamstring check is the key to separating gluteal from thigh-level sciatic injury.`,
        mapHighlight: { nerveId: 'sciatic', stationId: 'sci_thigh' },
      },
    ],
    pattern: 'Foot drop + plantarflexion loss + absent Achilles + posterior thigh/lower leg/foot sensory loss = sciatic nerve. Hamstrings weak → gluteal level. Hamstrings SPARED → thigh level.',
    trap: "Sciatic nerve vs common peroneal nerve: the most common mimic is a fibular head common peroneal injury causing foot drop. Key check: ask the patient to plantarflex (push down on the gas pedal). If plantarflexion is normal, the tibial division is intact, and it's common peroneal — not sciatic. Also check Achilles reflex: intact in common peroneal, absent in sciatic.",
  },

  {
    id: 'tour_common_peroneal',
    nerveId: 'common_peroneal',
    district: 'lower',
    title: 'The Common Peroneal Line',
    subtitle: 'Foot drop, fibular head, and the three peroneal stations',
    icon: '🦶',
    color: '#0E7490',
    estimatedMinutes: 6,
    sections: [
      {
        id: 'overview',
        heading: 'The Most Vulnerable Lower Limb Nerve',
        body: `The common peroneal nerve is the most frequently injured nerve in the lower limb — because it wraps around the fibular head, where it's completely unprotected by soft tissue. It's sitting just under the skin. Anything that compresses the lateral leg at this point (plaster cast, prolonged squatting, leg crossing, prolonged bed rest with the knee resting on a hard surface) can damage it. Its terminal branches are the deep peroneal (dorsiflexion + first web space) and superficial peroneal (eversion + dorsal foot sensation).`,
        mapHighlight: { nerveId: 'common_peroneal', stationId: null },
      },
      {
        id: 'fibular-head',
        heading: 'Station: Fibular Head',
        body: `A complete common peroneal lesion at the fibular head takes out both its terminal branches simultaneously. The result: foot drop (no dorsiflexion), loss of toe extension, loss of foot eversion — and sensory loss over the dorsum of the foot, lateral leg, and first web space. Plantarflexion and inversion are intact (tibial nerve). The Achilles reflex is preserved. The patient walks with a high-stepping gait (lifting the knee to clear the dropped foot). This is the classic "foot drop" presentation on exams.`,
        mapHighlight: { nerveId: 'common_peroneal', stationId: 'cp_fibular' },
        quickCheck: {
          question: 'A patient has foot drop. Plantarflexion is normal. Achilles reflex is intact. Sensation is absent over the dorsum of the foot. The lesion is:',
          choices: ['Sciatic nerve', 'Tibial nerve', 'Common peroneal nerve at the fibular head', 'L5 nerve root'],
          answer: 2,
          explanation: 'Intact plantarflexion = tibial nerve okay. Intact Achilles = no sciatic involvement. Foot drop + dorsal foot sensory loss = both divisions of common peroneal affected. The fibular head is the site. L5 radiculopathy causes similar weakness but also involves tibialis posterior (inversion) and has a dermatomal sensory pattern.',
        },
      },
      {
        id: 'deep-peroneal',
        heading: 'Station: Deep Peroneal Nerve',
        body: `The deep peroneal nerve supplies the dorsiflexors (tibialis anterior, EHL, EDL) and the tiny first web space skin patch between the great and second toe. Nothing else. A deep peroneal lesion causes foot drop with preserved eversion (superficial peroneal intact) and a minimal sensory deficit — just the first web space. This level is classically compressed at the ankle by tight footwear (anterior tarsal tunnel syndrome). The foot drop without eversion loss is the motor key; the isolated first web space numbness is the sensory key.`,
        mapHighlight: { nerveId: 'common_peroneal', stationId: 'cp_deep' },
      },
      {
        id: 'superficial-peroneal',
        heading: 'Station: Superficial Peroneal Nerve',
        body: `The superficial peroneal nerve supplies peroneus longus and brevis (foot eversion) and the dorsum of the foot excluding the first web space. A superficial peroneal lesion at the lateral leg (fascia exit point, lateral compartment syndrome) causes loss of eversion and dorsal foot numbness — but dorsiflexion is preserved (deep peroneal intact). The patient can pick the foot up (TA works) but can't roll it outward. This level is under-recognized and often misdiagnosed as an ankle sprain because eversion weakness mimics lateral ankle instability.`,
        mapHighlight: { nerveId: 'common_peroneal', stationId: 'cp_superficial' },
        quickCheck: {
          question: 'A patient has intact dorsiflexion but cannot evert the foot. Sensation is absent on the dorsum of the foot but the first web space is normal. The lesion is:',
          choices: ['Deep peroneal nerve', 'Superficial peroneal nerve', 'Common peroneal at fibular head', 'Tibial nerve'],
          answer: 1,
          explanation: 'Intact dorsiflexion = deep peroneal okay. Lost eversion = peroneus longus/brevis affected (superficial peroneal). Dorsal foot sensory loss excluding first web space = superficial peroneal sensory territory. This is isolated superficial peroneal nerve palsy.',
        },
      },
    ],
    pattern: 'Foot drop + eversion loss + dorsal foot sensory loss (not first web) = common peroneal at fibular head. Foot drop + eversion OK + first web only = deep peroneal. Eversion loss + dorsal foot (not first web) + DF OK = superficial peroneal.',
    trap: "CPN vs L5 radiculopathy: both cause foot drop. L5 also impairs tibialis posterior (inversion), which is a sciatic/tibial territory muscle — so inversion is weak in L5 but NOT in CPN. Also, L5 has a dermatomal pattern (lateral shin + dorsal foot) vs CPN's nerve pattern. The inversion test is your single best differentiator at the bedside.",
  },

  {
    id: 'tour_tibial',
    nerveId: 'tibial',
    district: 'lower',
    title: 'The Tibial Line',
    subtitle: 'Plantarflexion, Achilles reflex, and tarsal tunnel',
    icon: '🦶',
    color: '#047857',
    estimatedMinutes: 5,
    sections: [
      {
        id: 'overview',
        heading: 'The Plantarflexion Nerve',
        body: `The tibial nerve is the larger, medial division of the sciatic nerve. It controls plantarflexion (pointing the foot down), toe flexion, and all the intrinsic muscles of the foot. Sensory territory is the plantar surface of the foot — sole, toes, and heel. The Achilles reflex (S1) runs through this nerve; a lost Achilles with intact patellar reflex is a reliable sign of tibial nerve or S1 root pathology. The tibial nerve runs through the popliteal fossa and then behind the medial malleolus, where it passes through the tarsal tunnel.`,
        mapHighlight: { nerveId: 'tibial', stationId: null },
      },
      {
        id: 'popliteal',
        heading: 'Station: Popliteal Fossa',
        body: `A popliteal fossa lesion of the tibial nerve causes a significant disability: no plantarflexion (can't stand on tiptoe), no toe flexion, intrinsic foot muscle loss, and absent Achilles reflex. Sensory loss covers the entire plantar foot and sole. Dorsiflexion (common peroneal) is intact, so the foot actually stays dorsiflexed at rest — the opposite of foot drop. Common causes: popliteal artery aneurysm (the nerve runs just medial to the artery), Baker's cyst, or posterior knee trauma. The calf atrophies visibly in chronic cases.`,
        mapHighlight: { nerveId: 'tibial', stationId: 'tib_popliteal' },
        quickCheck: {
          question: 'A patient cannot plantarflex the foot, has absent Achilles reflex, and has numb plantar foot. Dorsiflexion is normal. The lesion is:',
          choices: ['Common peroneal nerve', 'Sciatic nerve', 'Tibial nerve', 'Femoral nerve'],
          answer: 2,
          explanation: 'Plantarflexion loss + absent Achilles + plantar sensory loss with INTACT dorsiflexion = tibial nerve. If it were sciatic, dorsiflexion would also be lost (common peroneal division). If it were common peroneal, plantarflexion would be intact.',
        },
      },
      {
        id: 'tarsal',
        heading: 'Station: Tarsal Tunnel',
        body: `The tarsal tunnel is the "carpal tunnel of the foot" — a fibro-osseous canal behind the medial malleolus through which the tibial nerve passes before splitting into the medial and lateral plantar nerves. Compression here (tarsal tunnel syndrome) causes burning pain and numbness on the plantar foot, often worse at night. The critical distinction from a popliteal lesion: the Achilles reflex is NORMAL in tarsal tunnel syndrome, because the Achilles reflex arc closes at the popliteal fossa level before the nerve enters the tarsal tunnel. Gastrocnemius and plantarflexion are also preserved. Only the intrinsics and plantar sensation are affected.`,
        mapHighlight: { nerveId: 'tibial', stationId: 'tib_tarsal' },
        quickCheck: {
          question: 'A runner with plantar foot burning and numbness has an intact Achilles reflex and normal plantarflexion. The diagnosis is:',
          choices: [
            'Tibial nerve injury in the popliteal fossa',
            'Sciatic nerve injury',
            'Tarsal tunnel syndrome',
            'S1 radiculopathy',
          ],
          answer: 2,
          explanation: 'Tarsal tunnel syndrome: plantar sensory symptoms + intact Achilles reflex + normal plantarflexion. The Achilles reflex arc closes proximally (popliteal fossa) and is spared. S1 radiculopathy would give back pain and involve the Achilles reflex.',
        },
      },
    ],
    pattern: 'Plantarflexion loss + absent Achilles + plantar foot sensory loss = tibial nerve. Achilles NORMAL + plantarflexion OK + only plantar sensory = tarsal tunnel. Dorsiflexion always intact (peroneal division).',
    trap: "Tarsal tunnel vs plantar fasciitis: both cause plantar foot pain. Plantar fasciitis is worst with the first steps in the morning (inflammatory) and is mechanical, not neurological — no numbness, normal reflexes. Tarsal tunnel causes burning paresthesias at night (neurogenic) with positive Tinel's behind the medial malleolus.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// COMBINED + LOOKUP
// ─────────────────────────────────────────────────────────────────────────────

export const ALL_TOURS = [...FRAMEWORK_TOURS, ...NERVE_TOURS];

export const TOUR_BY_ID = {};
ALL_TOURS.forEach(t => { TOUR_BY_ID[t.id] = t; });

export const TOURS_BY_NERVE = {};
NERVE_TOURS.forEach(t => { TOURS_BY_NERVE[t.nerveId] = t; });
