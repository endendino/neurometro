// ============================================================
// PLEXUS VIGNETTES — Brachial Plexus Trunk & Cord Lesions
// 20 vignettes covering upper trunk (Erb's), lower trunk (Klumpke's),
// lateral/posterior/medial cord, and middle trunk.
// ============================================================

export const PLEXUS_VIGNETTES = [
  // ============================================================
  // UPPER TRUNK (Erb's point) — 5 vignettes
  // ============================================================
  {
    id: 'pl1', targetNerve: 'upper_trunk', targetLesion: 'trunk_upper_erb',
    difficulty: 'easy', highYield: true,
    clinical: "A newborn is delivered via forceps after shoulder dystocia. The infant's right arm hangs limply at the side with the elbow extended and the forearm pronated — the classic 'waiter's tip' posture. The hand grip is normal.",
    textbook: "Erb's palsy — shoulder dystocia, waiter's tip posture",
    hint: "The hand is fine but the shoulder and elbow are not. Which roots supply the proximal arm muscles?",
    teachingPoint: "Traction on C5–C6 at Erb's point (junction of C5 and C6 roots) causes upper trunk injury. The waiter's tip posture results from unopposed internal rotation, elbow extension, and pronation with intact hand function.",
    nerveReason: "Shoulder abduction and elbow flexion loss with intact hand = upper trunk (C5–C6). These are the hallmark deficits of Erb's palsy.",
    levelReason: "Erb's point is the most vulnerable site for traction — it is where C5 and C6 join to form the upper trunk, just lateral to the SCM.",
  },
  {
    id: 'pl2', targetNerve: 'upper_trunk', targetLesion: 'trunk_upper_erb',
    difficulty: 'easy', highYield: true,
    clinical: "A 22-year-old motorcyclist is thrown from his bike. He cannot abduct his shoulder or flex his elbow. Wrist extension, finger extension, and grip are all preserved. The biceps reflex is absent; the triceps reflex is normal.",
    textbook: "Upper trunk injury — motorcycle accident (shoulder-neck separation)",
    hint: "The reflex pattern tells you exactly which roots are injured and which are spared.",
    teachingPoint: "High-speed motorcycle accidents produce violent shoulder depression with neck deviation, stretching C5–C6 at Erb's point. Absent biceps reflex (C5–C6) with intact triceps reflex (C7) confirms upper trunk level.",
    nerveReason: "Loss of shoulder abduction (deltoid, C5) and elbow flexion (biceps/brachialis, C5–C6) with preserved hand function = upper trunk (C5–C6) injury.",
    levelReason: "Absent biceps reflex (C5–C6) with intact triceps (C7) localizes to the upper trunk. Traction at Erb's point is the most common mechanism in adult traumatic brachial plexus injuries.",
  },
  {
    id: 'pl3', targetNerve: 'upper_trunk', targetLesion: 'trunk_upper_erb',
    difficulty: 'medium', highYield: true,
    clinical: "A 30-year-old woman sustains a fall onto her shoulder. She has weakness of shoulder abduction and external rotation, and she cannot flex her elbow. Sensation is reduced over the lateral shoulder and lateral forearm. The dorsal hand, fingers, and grip are all intact. Triceps strength is 5/5.",
    textbook: "Upper trunk — C5–C6 sensory territory lateral arm and forearm",
    hint: "Map the sensory loss to the dermatomes. Which roots cover the lateral shoulder down to the lateral forearm?",
    teachingPoint: "The lateral shoulder (axillary nerve, C5) and lateral forearm (LABC via musculocutaneous, C6) represent the pure C5–C6 sensory territory — confirming upper trunk involvement. The triceps (C7–C8) is spared.",
    nerveReason: "Shoulder abduction and elbow flexion weakness with lateral arm/forearm sensory loss = C5–C6 = upper trunk. Multiple C5–C6 muscles are affected, ruling out a single terminal nerve.",
    levelReason: "Both axillary (C5) and musculocutaneous (C6) territories are involved, pointing to the trunk level before they diverge into separate cords/terminal nerves.",
  },
  {
    id: 'pl4', targetNerve: 'upper_trunk', targetLesion: 'trunk_upper_erb',
    difficulty: 'medium', highYield: true,
    clinical: "A 26-year-old man presents after a rugby tackle in which his neck was forced laterally. He notes he cannot raise his arm to comb his hair or flex his elbow against resistance. On exam, supraspinatus and infraspinatus strength are also reduced. Sensation is decreased over the lateral shoulder and upper lateral arm. Finger dexterity is normal.",
    textbook: "Upper trunk — suprascapular nerve involvement confirms trunk-level injury",
    hint: "Supraspinatus and infraspinatus are innervated by the suprascapular nerve, which branches directly off which structure?",
    teachingPoint: "The suprascapular nerve branches directly from the upper trunk (before cord formation). Weakness of supraspinatus and infraspinatus — innervated only via this branch — confirms the lesion is at the upper trunk level, not distal.",
    nerveReason: "C5–C6 distribution (deltoid, biceps, supraspinatus, infraspinatus) with preserved hand = upper trunk. No single terminal nerve explains all four muscle groups.",
    levelReason: "The suprascapular nerve (to supraspinatus and infraspinatus) is the key localizing finding — it arises from the upper trunk before cord formation. Its involvement proves the lesion is at trunk level.",
  },
  {
    id: 'pl5', targetNerve: 'upper_trunk', targetLesion: 'trunk_upper_erb',
    difficulty: 'hard', highYield: true,
    clinical: "A 35-year-old surgeon falls off a horse and is evaluated for right arm weakness. She has 3/5 shoulder abduction, 2/5 elbow flexion, and normal wrist/hand strength. External shoulder rotation is weak. The biceps reflex is absent. The triceps reflex is present but diminished. She asks: 'Why is my triceps a little weak too?' The triceps receives contribution from C7, which is primarily the middle trunk. What is the site of her injury?",
    textbook: "Upper trunk injury — partial triceps involvement due to C7 root adjacency",
    hint: "The bulk of the injury is C5–C6. The partial triceps involvement can be explained by root proximity, not a second-level lesion.",
    teachingPoint: "In high-energy upper trunk injuries, the adjacent C7 root may be partially stretched, causing subtle triceps weakness. However the dominant deficit (absent biceps reflex, severe shoulder/elbow weakness) localizes this to the upper trunk (Erb's point), not a cord-level lesion.",
    nerveReason: "Shoulder abduction and elbow flexion are the primary deficits, with absent biceps reflex — this is the C5–C6 upper trunk pattern. The mild triceps weakness is incidental.",
    levelReason: "The absent biceps reflex with preserved grip and hand intrinsics confirms C5–C6 trunk level. Erb's point traction injuries can partially stretch adjacent roots without cord involvement.",
  },

  // ============================================================
  // LOWER TRUNK (Klumpke's) — 4 vignettes
  // ============================================================
  {
    id: 'pl6', targetNerve: 'lower_trunk', targetLesion: 'trunk_lower_klumpke',
    difficulty: 'easy', highYield: true,
    clinical: "A newborn is delivered after a prolonged second stage with the arm delivered in a hyperabducted position. The infant's hand hangs in a claw-like posture with inability to flex the fingers independently, though the shoulder and elbow move normally. Sensation appears decreased over the medial forearm.",
    textbook: "Klumpke's palsy — hyperabduction injury, claw hand, medial forearm sensory loss",
    hint: "The shoulder and elbow work fine but the hand doesn't. Which roots supply the intrinsic hand muscles?",
    teachingPoint: "Klumpke's palsy results from forced hyperabduction of the arm, stretching C8–T1 at the lower trunk. The intrinsic hand muscles (interossei, lumbricals, thenar, hypothenar) are lost while proximal arm function is preserved.",
    nerveReason: "Intrinsic hand muscle loss with preserved shoulder/elbow function + medial forearm sensory loss = C8–T1 = lower trunk. The widespread intrinsic involvement distinguishes this from a single ulnar or median nerve injury.",
    levelReason: "BOTH ulnar and median intrinsic contributions are lost (all interossei + thenar + hypothenar), pointing above the level where these nerves split — i.e., the lower trunk or medial cord.",
  },
  {
    id: 'pl7', targetNerve: 'lower_trunk', targetLesion: 'trunk_lower_klumpke',
    difficulty: 'medium', highYield: true,
    clinical: "A 58-year-old man is found to have a Pancoast tumor at the lung apex. He presents with wasting of the hand intrinsics, weakness of all finger movements, and sensory loss over the medial forearm and hand. Shoulder and elbow strength are normal. Examination also reveals ptosis, miosis, and anhidrosis on the right side.",
    textbook: "Klumpke's palsy from Pancoast tumor — C8–T1 + Horner's syndrome",
    hint: "What runs alongside the T1 nerve root that, when damaged, causes the eye and face findings?",
    teachingPoint: "A Pancoast tumor at the lung apex can invade the C8–T1 lower trunk. The T1 root carries preganglionic sympathetic fibers to the superior cervical ganglion — avulsion causes ipsilateral Horner's syndrome (ptosis, miosis, anhidrosis).",
    nerveReason: "Diffuse intrinsic hand weakness + medial forearm sensory loss = C8–T1 lower trunk. Horner's syndrome from T1 sympathetic fiber injury is the classic accompanying sign of a lower trunk lesion.",
    levelReason: "The combination of hand intrinsic wasting (C8–T1) with Horner's syndrome (T1 sympathetics) at the lung apex is pathognomonic for lower trunk involvement by Pancoast tumor.",
  },
  {
    id: 'pl8', targetNerve: 'lower_trunk', targetLesion: 'trunk_lower_klumpke',
    difficulty: 'medium', highYield: false,
    clinical: "A 44-year-old lineman fell from a utility pole and grabbed the wire overhead, forcibly hyperabducting his arm. He now has marked wasting and weakness of all intrinsic hand muscles on the right. FCU and FDP to the ring and little fingers are weak. Shoulder abduction and elbow flexion are 5/5. Sensation is reduced over the ring and little fingers and the medial forearm.",
    textbook: "Lower trunk injury — wire grab hyperabduction mechanism",
    hint: "FCU weakness plus all intrinsics is more than one peripheral nerve can explain. What trunk carries both C8 and T1?",
    teachingPoint: "Grabbing an overhead wire during a fall produces violent hyperabduction traction on C8–T1. The lower trunk injury explains weakness of FCU and FDP (C8 via ulnar), plus all intrinsic hand muscles (C8–T1), distinguishing it from a single ulnar nerve lesion.",
    nerveReason: "All-intrinsic weakness + FCU + medial forearm sensory loss affecting C8–T1 distribution = lower trunk. No single peripheral nerve explains this combination.",
    levelReason: "FCU (ulnar, C8) + thenar intrinsics (median, C8–T1) + hypothenar (ulnar, C8–T1) are all involved — multiple terminal nerves with a shared C8–T1 root origin point to the lower trunk.",
  },
  {
    id: 'pl9', targetNerve: 'lower_trunk', targetLesion: 'trunk_lower_klumpke',
    difficulty: 'hard', highYield: true,
    clinical: "A 60-year-old woman presents with progressive right hand wasting noticed over 6 months. She has weakness of all finger abduction and adduction, loss of thumb opposition, and weak finger flexion at the DIP joints of the ring and little fingers. The thenar and hypothenar eminences are flat. Shoulder and elbow movements are full. There is no Horner's syndrome. Imaging reveals a cervical rib compressing the lower trunk.",
    textbook: "Cervical rib — chronic lower trunk compression, thoracic outlet syndrome",
    hint: "A cervical rib sits at the level of the lower trunk. What is the full motor deficit when C8–T1 are compressed together?",
    teachingPoint: "A cervical rib (extra rib from C7) elevates the first rib, compressing the C8–T1 lower trunk in the thoracic outlet. Unlike the acute Pancoast presentation, this causes gradual intrinsic hand wasting. The absence of Horner's syndrome suggests incomplete T1 involvement.",
    nerveReason: "Generalized intrinsic hand wasting (all interossei + thenar + hypothenar) + DIP flexion weakness = C8–T1 lower trunk territory. This bilateral pattern of weakness cannot be explained by ulnar or median nerve alone.",
    levelReason: "The cervical rib compresses the lower trunk at the thoracic outlet — this is the anatomical chokepoint for C8–T1 before they diverge into the medial cord and medial head of the median nerve.",
  },

  // ============================================================
  // LATERAL CORD — 4 vignettes
  // ============================================================
  {
    id: 'pl10', targetNerve: 'lateral_cord', targetLesion: 'cord_lateral',
    difficulty: 'easy', highYield: true,
    clinical: "A 40-year-old man sustains a blunt injury to the axilla in a car accident. He cannot flex his elbow and has weakness of thumb opposition and lateral finger flexion. The deltoid is intact (5/5 shoulder abduction). The intrinsic hand muscles are intact. Sensation is reduced over the lateral forearm and the lateral 3.5 digits.",
    textbook: "Lateral cord injury — elbow flexion + thenar weakness + lateral forearm sensory loss",
    hint: "The lateral cord gives two branches: the musculocutaneous nerve and the lateral head of the median nerve. What muscles do these supply?",
    teachingPoint: "The lateral cord (C5–C7) gives rise to the musculocutaneous nerve (biceps, brachialis) and the lateral contribution to the median nerve (thenar muscles, lumbricals 1–2). Together: elbow flexion loss + thenar weakness + lateral forearm/digit sensation loss = lateral cord.",
    nerveReason: "Elbow flexion loss (musculocutaneous territory) COMBINED WITH thenar weakness (lateral median contribution) cannot be explained by a single terminal nerve — this combination points to the lateral cord.",
    levelReason: "Both musculocutaneous and lateral median contributions arise from the lateral cord. The posterior cord (deltoid, extensors) is intact, confirming the lesion is specific to the lateral cord.",
  },
  {
    id: 'pl11', targetNerve: 'lateral_cord', targetLesion: 'cord_lateral',
    difficulty: 'medium', highYield: true,
    clinical: "A 55-year-old underwent a left shoulder replacement. Postoperatively she cannot flex her elbow and reports difficulty pinching objects between thumb and index finger. The shoulder abducts normally. She has no wrist drop or finger drop. Sensation is absent over the left lateral forearm and the palmar surface of the thumb, index, and middle fingers.",
    textbook: "Lateral cord injury — iatrogenic, elbow flexion + pinch weakness",
    hint: "Pinch failure implicates thenar function (median nerve). Elbow flexion failure implicates the musculocutaneous. What structure gives rise to both?",
    teachingPoint: "Lateral cord injury disrupts both the musculocutaneous nerve (elbow flexion) and the lateral head of the median nerve (thenar muscles, particularly APB for pinch). The posterior cord is spared (extensors normal), and the medial cord is spared (intrinsics normal).",
    nerveReason: "Elbow flexion weakness + thenar pinch failure + lateral 3.5 digits sensory loss = lateral cord. The intact deltoid rules out a more proximal or trunk-level lesion.",
    levelReason: "Sensory loss over the lateral forearm (LABC, from musculocutaneous) and palmar lateral digits (lateral median) maps precisely to the lateral cord distribution.",
  },
  {
    id: 'pl12', targetNerve: 'lateral_cord', targetLesion: 'cord_lateral',
    difficulty: 'medium', highYield: false,
    clinical: "A 28-year-old rock climber fell and has axillary bruising. She has a 3/5 biceps and 4/5 brachioradialis. Wrist drop is absent. Grip strength is reduced but intrinsic hand function (interossei, hypothenar) is normal. Lateral forearm numbness is present.",
    textbook: "Lateral cord — partially preserved brachioradialis helps localize",
    hint: "Brachioradialis is supplied by the radial nerve (posterior cord). If it's partially intact, what structure is spared?",
    teachingPoint: "Brachioradialis is innervated by the radial nerve (posterior cord) and is intact, confirming the posterior cord is partially spared. The biceps weakness (musculocutaneous, lateral cord) with lateral forearm numbness (LABC, lateral cord) localizes the primary injury to the lateral cord.",
    nerveReason: "Biceps weakness + lateral forearm numbness + partial grip reduction (lateral median) with intact interossei (medial cord intact) = lateral cord injury.",
    levelReason: "Intact brachioradialis (posterior cord/radial) with absent biceps reflex (lateral cord/musculocutaneous) confirms lateral cord specificity in this axillary injury.",
  },
  {
    id: 'pl13', targetNerve: 'lateral_cord', targetLesion: 'cord_lateral',
    difficulty: 'hard', highYield: true,
    clinical: "A 48-year-old has a brachial plexus MRI showing a discrete lesion at the lateral cord. On exam: elbow flexion 2/5, thumb opposition abolished, index and middle finger DIP flexion intact. No wrist drop. Medial forearm and little finger sensation are normal.",
    textbook: "Lateral cord — AIN (FDP index/middle) is spared because it originates below the cord",
    hint: "Why would DIP flexion of the index and middle fingers be intact despite thenar weakness from the same nerve?",
    teachingPoint: "AIN (which innervates FDP index/middle via C8) comes from the medial head of the median nerve, not the lateral cord contribution. Thus a lateral cord lesion spares AIN function (DIP flexion of index/middle) even though APB (lateral median, C8–T1 contribution) can be affected by C8 contributions from the medial cord.",
    nerveReason: "Elbow flexion loss + thenar weakness + intact DIP flexion of index/middle = lateral cord. AIN originates from the anterior interosseous branch well distal to the cord.",
    levelReason: "The key is that lateral cord supplies the C5–C7 contribution to the median nerve. AIN is a separate medial cord branch distally. Preserved DIP flexion of index/middle narrows the deficit to the lateral cord.",
  },

  // ============================================================
  // POSTERIOR CORD — 4 vignettes
  // ============================================================
  {
    id: 'pl14', targetNerve: 'posterior_cord', targetLesion: 'cord_posterior',
    difficulty: 'easy', highYield: true,
    clinical: "A 32-year-old man is evaluated after an axillary artery repair following trauma. He cannot abduct his shoulder or extend his wrist and fingers. Elbow flexion is 5/5. Grip is weak due to wrist position but intrinsics are intact. Sensation is absent over the lateral shoulder and dorsal forearm.",
    textbook: "Posterior cord injury — axillary + radial deficits together",
    hint: "Which two terminal nerves arise from the posterior cord? Identifying both in the same patient points directly to their source.",
    teachingPoint: "The posterior cord (C5–T1) gives rise to the axillary nerve (deltoid, teres minor) and the radial nerve (triceps, brachioradialis, wrist/finger extensors). Loss of BOTH in one patient = posterior cord injury.",
    nerveReason: "Shoulder abduction loss (axillary territory) PLUS wrist/finger extension loss (radial territory) = two terminal nerves from the posterior cord. No single peripheral nerve explains this combination.",
    levelReason: "Intact elbow flexion (lateral cord musculocutaneous) and intact intrinsics (medial cord) confirm the lesion is posterior cord-specific.",
  },
  {
    id: 'pl15', targetNerve: 'posterior_cord', targetLesion: 'cord_posterior',
    difficulty: 'medium', highYield: true,
    clinical: "A 45-year-old woman undergoes axillary lymph node dissection for breast cancer. Postoperatively she has a wrist drop and cannot abduct her shoulder. She can flex the elbow fully (4/5 biceps) and grip is preserved. Sensation is reduced over the posterior arm, posterior forearm, and lateral shoulder.",
    textbook: "Posterior cord injury — axillary dissection, combined axillary + radial deficit",
    hint: "Map the sensory loss: posterior arm (radial), posterior forearm (radial), lateral shoulder (axillary). These three cutaneous branches all arise from the same cord.",
    teachingPoint: "Axillary lymph node dissection can injure the posterior cord in the axilla. The sensory signature — lateral shoulder (axillary cutaneous) + posterior arm + posterior forearm (both radial) — confirms posterior cord involvement over a peripheral radial nerve injury.",
    nerveReason: "Wrist drop (radial) + shoulder abduction loss (axillary) + posterior arm/shoulder sensory loss = posterior cord. Preserved biceps and grip confirm lateral and medial cords are intact.",
    levelReason: "Axillary cutaneous nerve (from axillary nerve) + posterior cutaneous nerve of arm and forearm (from radial) all trace back to the posterior cord, providing the sensory map that localizes the lesion.",
  },
  {
    id: 'pl16', targetNerve: 'posterior_cord', targetLesion: 'cord_posterior',
    difficulty: 'medium', highYield: false,
    clinical: "A 38-year-old construction worker was struck on the lateral axilla by a swinging beam. He has 2/5 deltoid, cannot extend his wrist, and triceps are 3/5. The biceps reflex is intact and grip strength is 4/5. Dorsally, the hand and posterior forearm are numb.",
    textbook: "Posterior cord — combined deltoid + triceps + wrist extension + dorsal sensory loss",
    hint: "Both deltoid (axillary) and triceps + wrist extensors (radial) are weak. What structure is the common origin?",
    teachingPoint: "Posterior cord injury within the axilla causes combined axillary and radial deficits. The intact biceps reflex (musculocutaneous, lateral cord) and preserved grip help distinguish this from a more proximal plexus lesion.",
    nerveReason: "Deltoid weakness (axillary) + triceps + wrist extension loss (radial) + dorsal hand numbness (superficial radial) = posterior cord. The axillary nerve alone cannot explain the wrist drop.",
    levelReason: "Both axillary and radial nerves exit the posterior cord in the axilla. Their simultaneous injury locates the lesion to the posterior cord before their divergence.",
  },
  {
    id: 'pl17', targetNerve: 'posterior_cord', targetLesion: 'cord_posterior',
    difficulty: 'hard', highYield: true,
    clinical: "A 25-year-old presents after a shoulder dislocation. He has wrist drop, absent triceps reflex, and 2/5 deltoid. Elbow flexion is 5/5. On careful sensory exam, the palmar surface of the hand is entirely normal; only the dorsal surface is numb. The interossei test normally.",
    textbook: "Posterior cord — wrist drop with normal palmar sensation confirms distal cord level over radial axilla",
    hint: "Normal palmar sensation (C6–T1 palmar = lateral and medial cord territory) with dorsal numbness (posterior cord/radial) helps confirm which cord.",
    teachingPoint: "The posterior cord provides dorsal sensation (via radial) and lateral shoulder sensation (via axillary), but NOT palmar sensation — which comes from the lateral and medial cords. Normal palmar sensation + wrist drop + deltoid weakness = posterior cord lesion.",
    nerveReason: "Wrist drop (radial) + deltoid weakness (axillary) = posterior cord. Normal palm confirms the lateral and medial cords are intact.",
    levelReason: "The absent triceps reflex confirms radial nerve involvement at a level where the triceps branch is still affected (above the spiral groove). Combined with deltoid weakness, this points to the posterior cord in the axilla.",
  },

  // ============================================================
  // MEDIAL CORD — 4 vignettes
  // ============================================================
  {
    id: 'pl18', targetNerve: 'medial_cord', targetLesion: 'cord_medial',
    difficulty: 'easy', highYield: true,
    clinical: "A 50-year-old woman is involved in a motor vehicle accident involving her left axilla. She has marked intrinsic hand wasting, loss of all finger abduction and adduction, flat thenar and hypothenar eminences, and weak wrist flexion. Elbow flexion is intact. Wrist and finger extension are normal. Sensation is absent over the medial forearm and medial 1.5 digits.",
    textbook: "Medial cord injury — all intrinsics lost, medial forearm sensory loss, extensors intact",
    hint: "The medial cord gives rise to the ulnar nerve and the medial head of the median nerve. What muscles do these supply together?",
    teachingPoint: "The medial cord (C8–T1) gives rise to the ulnar nerve (FCU, FDP ring/little, all interossei, hypothenar, adductor pollicis) and the medial contribution to the median nerve (part of thenar, FDP index/middle via AIN). Loss of ALL intrinsics from BOTH thenar and hypothenar + medial forearm sensory loss = medial cord.",
    nerveReason: "Complete intrinsic hand muscle loss (both thenar and hypothenar) + medial forearm numbness with intact biceps and extensors = medial cord (C8–T1).",
    levelReason: "The medial antebrachial cutaneous nerve (medial forearm sensation) arises directly from the medial cord — its involvement confirms the lesion is at the cord level, not just a peripheral ulnar nerve.",
  },
  {
    id: 'pl19', targetNerve: 'medial_cord', targetLesion: 'cord_medial',
    difficulty: 'medium', highYield: true,
    clinical: "A 42-year-old man underwent axillary vein grafting for thoracic outlet syndrome. Postoperatively he has a flattened hand with inability to spread or adduct the fingers. Thumb opposition is abolished. Wrist flexion is weak. Elbow flexion and extension are full. He reports tingling over the medial forearm and medial palm.",
    textbook: "Medial cord injury — iatrogenic, thenar + hypothenar + interossei, medial forearm sensory",
    hint: "Thenar and hypothenar loss together means both median and ulnar intrinsic contributions are affected. What carries both C8–T1 fibers before the two nerves diverge?",
    teachingPoint: "Axillary surgery risks the medial cord, which carries all C8–T1 motor fibers before they diverge into the ulnar nerve and the medial head of the median nerve. The medial antebrachial cutaneous nerve (direct medial cord branch) explains the medial forearm tingling.",
    nerveReason: "Complete thenar (median C8–T1) + hypothenar (ulnar C8–T1) + interossei loss with medial forearm sensory change = medial cord. No combination of single peripheral nerves explains the thenar + hypothenar dual loss.",
    levelReason: "The medial antebrachial cutaneous nerve branches directly from the medial cord — its involvement is the key localizing sign that distinguishes medial cord from peripheral ulnar nerve injury.",
  },
  {
    id: 'pl20', targetNerve: 'medial_cord', targetLesion: 'cord_medial',
    difficulty: 'hard', highYield: true,
    clinical: "A 35-year-old presents with 6 months of progressive hand weakness after a car accident. Exam shows clawed ring and little fingers (ulnar claw), weak thenar eminence (APB 2/5), normal biceps, normal deltoid, and full wrist/finger extension. Sensation is lost over the medial forearm, medial arm, and medial 1.5 digits. Lateral forearm sensation is intact.",
    textbook: "Medial cord — ulnar claw + APB weakness + medial arm/forearm sensory loss",
    hint: "Why would APB be weak if the median nerve seems mostly intact (wrist flexion works)? Something above the median nerve is providing C8–T1 fibers to APB.",
    teachingPoint: "APB (abductor pollicis brevis) is innervated by the median nerve's recurrent motor branch, which derives its C8–T1 root values from the medial cord. In medial cord injury, APB weakness occurs alongside ulnar intrinsic loss. Intact lateral forearm sensation (LABC, lateral cord) confirms the lateral cord is spared.",
    nerveReason: "Ulnar territory weakness (clawed 4th–5th) + APB weakness (C8–T1 median via medial cord) + medial forearm/arm sensory loss = medial cord (C8–T1).",
    levelReason: "The medial brachial and medial antebrachial cutaneous nerves (both medial cord branches) are involved, confirming cord-level injury. Intact lateral forearm sensation (lateral cord) rules out a combined medial + lateral cord lesion.",
  },
];
