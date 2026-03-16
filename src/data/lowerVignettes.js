// ============================================================
// LOWER DISTRICT VIGNETTES — 30 total, 3 per station
// Lumbosacral plexus: femoral, obturator, sciatic,
//                     common peroneal, tibial
// ============================================================

export const LOWER_VIGNETTES = [

  // ──────────────────────────────────────────────────────────
  // FEMORAL — Retroperitoneum (fem_proximal)
  // ──────────────────────────────────────────────────────────
  {
    id: 'fp1',
    targetNerve: 'femoral', targetLesion: 'fem_proximal',
    difficulty: 'easy', highYield: true,
    clinical: 'A 45-year-old man on warfarin develops sudden right groin and anterior thigh pain after a minor strain. Exam shows he cannot flex his hip or extend his knee against resistance. Patellar reflex is absent. Sensation is lost over the anterior thigh and medial leg.',
    textbook: 'Retroperitoneal hematoma in the iliopsoas compresses the femoral nerve proximal to the inguinal ligament, affecting both iliopsoas and quadriceps.',
    hint: 'Think about what structure sits in the retroperitoneum and can bleed into it — and what happens when both hip flexion and knee extension are lost together.',
    teachingPoint: 'Loss of BOTH hip flexion (iliopsoas) and knee extension (quadriceps) together localizes to the femoral nerve proximal to the inguinal ligament, because iliopsoas branches exit before the inguinal ligament. Anticoagulants are a classic cause via retroperitoneal hematoma.',
    nerveReason: 'The femoral nerve (L2–L4) is the only nerve that supplies both iliopsoas and quadriceps. An obturator lesion would spare quads; a sciatic lesion would spare quads and affect hamstrings.',
    levelReason: 'Proximal compression (retroperitoneum/psoas level) is required to affect iliopsoas, since the iliopsoas branch exits before the inguinal ligament. A distal (femoral triangle) lesion leaves hip flexion intact.',
  },
  {
    id: 'fp2',
    targetNerve: 'femoral', targetLesion: 'fem_proximal',
    difficulty: 'medium', highYield: false,
    clinical: 'A 32-year-old woman who recently had a hysterectomy reports difficulty walking upstairs. She cannot raise her knee to her chest and cannot kick her leg out. Her patellar reflex is absent. She has numbness down the medial side of her shin to the foot.',
    textbook: 'Pelvic surgery can injure the femoral nerve within the psoas muscle or as it exits the pelvis, causing proximal femoral neuropathy affecting both divisions.',
    hint: 'She cannot both flex her hip AND extend her knee — what single nerve accounts for both deficits?',
    teachingPoint: 'Femoral neuropathy proximal to the inguinal ligament (e.g., pelvic surgery) causes iliopsoas and quadriceps weakness plus patellar reflex loss. The saphenous nerve (terminal sensory branch) produces medial leg and foot numbness.',
    nerveReason: 'Femoral nerve (L2–L4) is the only nerve supplying both iliopsoas and quadriceps. Obturator supplies adductors. Genitofemoral supplies different territory.',
    levelReason: 'Proximal involvement is confirmed by iliopsoas weakness — the motor branch to iliopsoas leaves the femoral nerve before the inguinal ligament, so distal lesions spare hip flexion.',
  },
  {
    id: 'fp3',
    targetNerve: 'femoral', targetLesion: 'fem_proximal',
    difficulty: 'hard', highYield: false,
    clinical: 'A 60-year-old man with a 6 cm retroperitoneal mass presents with progressive weakness. He cannot flex his hip and has a very weak knee extension. The patellar reflex is gone. Curiously, he reports burning pain along the inner leg but his adductor strength is 5/5.',
    textbook: 'A retroperitoneal mass can compress the femoral nerve in its intrapelvic course, causing proximal femoral neuropathy; preserved adductor strength rules out obturator involvement.',
    hint: 'Strong adductors eliminate one nearby nerve. What nerve runs through the psoas and loses both hip flexion and knee extension when compressed here?',
    teachingPoint: 'Differentiating proximal femoral from obturator neuropathy: femoral lesion = weak hip flexion AND weak knee extension + patellar loss. Obturator lesion = weak hip adduction, NORMAL quad and hip flexors. Intact adductors here confirm this is purely femoral.',
    nerveReason: 'Hip adductors are supplied by the obturator nerve, which runs separately through the obturator canal. The fact that adductors are intact while hip flexors and quads are not points directly to the femoral nerve.',
    levelReason: 'The retroperitoneal level is confirmed by iliopsoas involvement. Femoral triangle lesions leave iliopsoas intact because its branch exits the femoral nerve before the inguinal ligament.',
  },

  // ──────────────────────────────────────────────────────────
  // FEMORAL — Femoral Triangle (fem_inguinal)
  // ──────────────────────────────────────────────────────────
  {
    id: 'fi1',
    targetNerve: 'femoral', targetLesion: 'fem_inguinal',
    difficulty: 'easy', highYield: true,
    clinical: 'A 68-year-old man undergoes cardiac catheterization via the femoral artery. The next day he cannot extend his knee and has numbness along his medial calf and foot. He can flex his hip without difficulty. His patellar reflex is absent.',
    textbook: 'Femoral artery catheterization can injure the femoral nerve at the femoral triangle, distal to the iliopsoas branch, sparing hip flexion.',
    hint: 'He can flex his hip — that muscle\'s nerve branch already departed. What is lost when femoral nerve is injured at the groin level?',
    teachingPoint: 'The KEY localizing finding for a femoral triangle (post-inguinal) lesion is PRESERVED hip flexion. The branch to iliopsoas exits proximal to the inguinal ligament. Quadriceps weakness, patellar loss, and saphenous sensory loss (medial leg/foot) confirm femoral nerve involvement.',
    nerveReason: 'The femoral nerve (L2–L4) supplies quadriceps and carries the saphenous sensory branch. The absent patellar reflex and medial foot sensory loss point to femoral — not saphenous alone, not sciatic.',
    levelReason: 'Preserved hip flexion (iliopsoas) is the critical clue placing the lesion at or below the inguinal ligament. Proximal lesions would also knock out iliopsoas.',
  },
  {
    id: 'fi2',
    targetNerve: 'femoral', targetLesion: 'fem_inguinal',
    difficulty: 'medium', highYield: true,
    clinical: 'A 44-year-old woman presents with a painless lump in the femoral triangle and difficulty climbing stairs. She can walk on level ground but cannot lift her thigh or kick against resistance — wait, hip flexion actually seems normal. Patellar reflex: absent. Numbness: inner calf and medial arch of foot.',
    textbook: 'A femoral triangle mass (lymphadenopathy, sarcoma) can compress the femoral nerve distal to the inguinal ligament, causing quadriceps palsy with spared iliopsoas.',
    hint: 'Despite the "difficulty walking upstairs" — read the exam carefully. What exactly is weak, and what is normal?',
    teachingPoint: 'Quadriceps palsy makes stair-climbing very difficult but hip flexion (iliopsoas) remains intact with a femoral triangle lesion. This is often tested as the distinguishing feature between proximal and distal femoral nerve injuries. Saphenous sensory loss (medial leg/foot) accompanies but no motor loss from that branch.',
    nerveReason: 'Weak quadriceps + absent patellar + medial leg sensory loss = femoral nerve. Intact adductors exclude obturator. Intact hip extensors, dorsiflexors, and plantarflexors exclude sciatic.',
    levelReason: 'Preserved hip flexion localizes the lesion to the femoral triangle (distal to the inguinal ligament) because the branch to iliopsoas has already departed.',
  },
  {
    id: 'fi3',
    targetNerve: 'femoral', targetLesion: 'fem_inguinal',
    difficulty: 'hard', highYield: false,
    clinical: 'An athlete sustains a hip flexor strain and is treated with direct pressure to the groin. Three days later, his quadriceps are markedly weak (2/5) but he can flex his hip to 4/5. Patellar reflex is absent. Paresthesias extend along the inner knee and medial ankle.',
    textbook: 'Prolonged compression of the femoral nerve at the femoral triangle by hematoma or direct pressure spares iliopsoas because its branch has already exited.',
    hint: 'Hip flexion is nearly normal at 4/5 — that branch was spared. Focus on what was lost and where the nerve runs at this level.',
    teachingPoint: 'Near-normal hip flexion (4/5) with profound quadriceps weakness strongly localizes to the femoral triangle. The iliopsoas branch exits more proximally and even at 4/5 (some weakness from co-existing bruising) the quad-dominant weakness pattern points distal. Saphenous distribution sensory loss confirms the nerve territory.',
    nerveReason: 'Quadriceps isolation with saphenous distribution sensory loss points to femoral nerve. Obturator would give adductor weakness with no patellar involvement. Lateral femoral cutaneous neuropathy (meralgia) is purely sensory.',
    levelReason: 'The relatively preserved hip flexion (even at 4/5 versus 2/5 for quads) confirms the lesion is at or below the inguinal ligament. True proximal lesions would equalize the two deficits.',
  },

  // ──────────────────────────────────────────────────────────
  // OBTURATOR — Obturator Canal (obt_canal)
  // ──────────────────────────────────────────────────────────
  {
    id: 'oc1',
    targetNerve: 'obturator', targetLesion: 'obt_canal',
    difficulty: 'easy', highYield: false,
    clinical: 'A 72-year-old woman with a known obturator hernia complains of medial thigh pain and difficulty bringing her legs together. Hip flexion is 5/5. Knee extension is 5/5. She has paresthesias along the inner thigh.',
    textbook: 'The obturator nerve (L2–L4) passes through the obturator canal, supplying hip adductors and medial thigh sensation; hernias at this location produce a characteristic presentation.',
    hint: 'The deficits are limited to hip adduction and medial thigh sensation. Which nerve runs through a bony foramen in the medial pelvis?',
    teachingPoint: 'Isolated hip adductor weakness with medial thigh sensory loss is the hallmark of obturator nerve injury. Normal quadriceps and hip flexion rule out femoral involvement. Obturator hernia, pelvic surgery, and childbirth are classic causes.',
    nerveReason: 'The obturator nerve (L2–L4) is the exclusive motor supply to hip adductors (gracilis, adductors). Femoral nerve supplies quads and iliopsoas — both intact here. Sciatic would affect hamstrings and foot.',
    levelReason: 'The obturator canal is the primary site of compression/injury for this nerve. The nerve can also be injured at pelvic level (same presentation) — the obturator canal is the clinically relevant level for localization.',
  },
  {
    id: 'oc2',
    targetNerve: 'obturator', targetLesion: 'obt_canal',
    difficulty: 'medium', highYield: false,
    clinical: 'A 38-year-old woman develops inner thigh pain and difficulty adducting her leg 2 weeks after a difficult vaginal delivery. She cannot cross her legs at the knees. Quadriceps strength is 5/5. Patellar reflex is normal. A narrow strip of numbness is found along the medial thigh.',
    textbook: 'Obturator neuropathy can occur during prolonged labor as the fetal head compresses the nerve against the obturator foramen.',
    hint: 'What specific movement is impaired? What nerve is responsible for that exact motion, and what adjacent nerve would be involved if quads were also weak?',
    teachingPoint: 'Pure hip adductor weakness distinguishes obturator neuropathy from femoral neuropathy — the patellar reflex is intact and quads are normal. This is a classic obstetric complication and also seen with pelvic masses and total hip replacement.',
    nerveReason: 'Isolated adductor weakness with medial thigh sensory loss is obturator. Femoral damage would add quad weakness and patellar reflex loss. Sciatic would produce foot and posterior thigh findings.',
    levelReason: 'The obturator canal within the obturator foramen is the single clinically tested compression point for this nerve. Presentation is the same whether compressed at foramen or in the pelvis.',
  },
  {
    id: 'oc3',
    targetNerve: 'obturator', targetLesion: 'obt_canal',
    difficulty: 'hard', highYield: false,
    clinical: 'A 55-year-old male soccer player has chronic right medial thigh pain that worsens with running. On exam, resisted hip adduction reproduces pain and shows slight weakness. Hip flexion and knee extension are 5/5. Patellar reflex is normal. Imaging reveals a small mass in the obturator canal.',
    textbook: 'Obturator neuropathy from entrapment or mass effect in athletes can be subtle, presenting primarily with adductor weakness and medial thigh pain with exercise.',
    hint: 'Only adductors are weak. Normal quads and patellar reflex rule out one major nerve. What is the dedicated nerve for hip adductors?',
    teachingPoint: 'Obturator neuropathy in athletes (adductor neuropathy) can mimic adductor strain. The distinguishing features: sensory loss along medial thigh and weakness specifically of the adductors with intact quadriceps function. This is separate from femoral or sciatic pathology.',
    nerveReason: 'Hip adductors (gracilis, adductor group) are the functional domain of the obturator nerve. No other nerve specifically tests this motion. Femoral (intact quads), sciatic (intact hamstrings and foot), and lateral femoral cutaneous (pure sensory) are all negative here.',
    levelReason: 'The obturator canal is the only clinically tested level for this nerve. Obturator neuropathy essentially always refers to this level — there is no meaningful proximal vs. distal distinction for clinical testing.',
  },

  // ──────────────────────────────────────────────────────────
  // SCIATIC — Gluteal Region (sci_gluteal)
  // ──────────────────────────────────────────────────────────
  {
    id: 'sg1',
    targetNerve: 'sciatic', targetLesion: 'sci_gluteal',
    difficulty: 'easy', highYield: true,
    clinical: 'A 28-year-old male motorcyclist has a posterior hip dislocation after a crash. His left foot drags as he attempts to walk. He cannot flex his knee or extend his toes. Achilles and knee flexion are absent. Sensation is lost over the entire foot and posterior thigh. Patellar reflex is intact.',
    textbook: 'Posterior hip dislocation is the classic mechanism for gluteal-level sciatic nerve injury; the intact patellar reflex confirms the femoral nerve is unaffected.',
    hint: 'The foot drags — that is foot drop. But knee flexion is also weak, which goes beyond common peroneal. How far up does the deficit reach?',
    teachingPoint: 'Sciatic nerve injury at the gluteal level causes combined foot drop (peroneal division) + plantarflexion loss (tibial division) + hamstring weakness — this \'total sciatic\' picture distinguishes it from a lesion at the fibular head (which spares plantarflexors and hamstrings). Intact patellar reflex confirms the femoral nerve (L2–L4) is spared.',
    nerveReason: 'The sciatic nerve carries both the tibial and common peroneal divisions. Foot drop + plantarflexion loss + hamstring weakness can only be explained by sciatic involvement. Common peroneal alone spares plantarflexors; tibial alone spares dorsiflexors.',
    levelReason: 'Hamstring weakness localizes the lesion to the gluteal/proximal level, since hamstring branches leave the sciatic nerve in the posterior thigh. A thigh-level lesion would spare the hamstrings.',
  },
  {
    id: 'sg2',
    targetNerve: 'sciatic', targetLesion: 'sci_gluteal',
    difficulty: 'medium', highYield: true,
    clinical: 'A 40-year-old nurse received an IM gluteal injection for an abscess. Two days later she reports severe buttock pain radiating into the calf. She has a steppage gait. Knee flexion is 3/5. Plantarflexion is 3/5. Sensation is absent over the lateral calf, dorsum, and plantar surface of the foot.',
    textbook: 'Misplaced gluteal IM injection into the medial inferior gluteal quadrant can directly injure the sciatic nerve, causing a mixed tibial and peroneal deficit.',
    hint: 'Steppage gait = foot drop. But plantarflexion is also weak, and hamstrings partially involved. What nerve accounts for all of these?',
    teachingPoint: 'The sciatic nerve should be avoided by placing IM gluteal injections in the upper outer quadrant. A misplaced injection into the medial/inferior quadrant can cause the classic \'sciatic injection palsy\' — combined peroneal + tibial deficits. Hamstring weakness is the clue placing this at gluteal level.',
    nerveReason: 'Foot drop + plantarflexion weakness together cannot be explained by a single more distal nerve. The sciatic is the parent trunk of both common peroneal and tibial divisions. Femoral is spared (patellar intact, hip flexion normal).',
    levelReason: 'Knee flexion weakness (hamstrings) identifies the gluteal level — sciatic branches to hamstrings exit in the proximal/gluteal region. A mid-thigh lesion would spare this.',
  },
  {
    id: 'sg3',
    targetNerve: 'sciatic', targetLesion: 'sci_gluteal',
    difficulty: 'hard', highYield: false,
    clinical: 'A 50-year-old woman with piriformis hypertrophy presents with deep buttock pain exacerbated by sitting. She has mild foot drop and 4/5 knee flexion. Plantarflexion is 4/5. Reflexes: Achilles reduced, patellar normal. Sensation: patchy loss over posterior thigh and below knee.',
    textbook: 'Piriformis syndrome compresses the sciatic nerve at the greater sciatic notch, causing partial sciatic neuropathy with buttock pain, varying foot drop, and plantarflexion weakness.',
    hint: 'Mild foot drop plus reduced plantarflexion plus reduced knee flexion — all on the same side. What large nerve carries all three functions and where does the piriformis sit?',
    teachingPoint: 'Piriformis syndrome is a clinical diagnosis of exclusion; the piriformis muscle lies adjacent to the sciatic nerve at the greater sciatic notch. Partial involvement of both tibial and peroneal divisions with some hamstring involvement localizes to this gluteal level. Imaging may show asymmetric piriformis muscle.',
    nerveReason: 'The combination of peroneal (foot drop) + tibial (plantarflexion, Achilles) + hamstring (knee flexion) deficits, however mild, indicates sciatic nerve involvement rather than any single branch. Intact patellar reflex rules out femoral.',
    levelReason: 'The reduced hamstring strength (knee flexion 4/5) is the key localizing clue to the gluteal or proximal sciatic level. Hamstring branches emerge early. A lesion at the fibular head or in the thigh would leave knee flexion fully intact.',
  },

  // ──────────────────────────────────────────────────────────
  // SCIATIC — Posterior Thigh (sci_thigh)
  // ──────────────────────────────────────────────────────────
  {
    id: 'st1',
    targetNerve: 'sciatic', targetLesion: 'sci_thigh',
    difficulty: 'easy', highYield: false,
    clinical: 'A 22-year-old man sustains a stab wound to the posterior mid-thigh. He develops foot drop and is unable to plantarflex. Achilles reflex is absent. He cannot flex his toes. However, his hamstrings are strong — he can flex his knee normally against resistance. Patellar reflex is intact.',
    textbook: 'Distal sciatic injury in the posterior thigh spares the hamstrings because their motor branches exit the sciatic nerve proximally in the thigh or at the gluteal level.',
    hint: 'Foot drop + plantarflexion loss, but hamstrings work fine. Can a single nerve explain the foot + leg deficit if the hamstrings are spared?',
    teachingPoint: 'A posterior thigh sciatic lesion produces combined foot drop and plantarflexion loss (like a gluteal lesion) BUT with preserved hamstring strength. This is the distinguishing feature: knee flexion is INTACT. This localizes to the thigh rather than the gluteal region.',
    nerveReason: 'The combined peroneal + tibial deficit (foot drop AND plantarflexion loss) cannot be explained by a more distal nerve. The sciatic nerve in the posterior thigh carries both divisions. Femoral (patellar intact), isolated peroneal (would spare plantarflexion), and tibial (would spare dorsiflexion) are all excluded.',
    levelReason: 'Intact hamstrings are the critical localizing clue. Hamstring branches exit the sciatic nerve at the gluteal region / proximal thigh. Injury distal to these branches spares knee flexion, distinguishing thigh-level from gluteal-level sciatic injury.',
  },
  {
    id: 'st2',
    targetNerve: 'sciatic', targetLesion: 'sci_thigh',
    difficulty: 'medium', highYield: false,
    clinical: 'A 35-year-old cyclist falls and strikes the back of her thigh on a guardrail. She presents with a foot drop and cannot plantarflex against resistance. Sensation is absent over the dorsum and sole of the foot. She can flex her knee normally (5/5) and hip examination is normal. Patellar reflex: intact.',
    textbook: 'Posterior thigh trauma can compress or lacerate the sciatic nerve distal to the hamstring branches, causing complete below-knee motor and sensory loss with sparing of knee flexion.',
    hint: 'Foot drop AND absent plantarflexion — more than just peroneal. But knee flexion (hamstrings) is normal. That key finding places the lesion below the hamstring branches.',
    teachingPoint: 'The hallmark of posterior thigh sciatic injury is the combination of (1) complete below-knee motor loss (both peroneal and tibial) and (2) spared hamstring function (normal knee flexion). This tests knowledge of where the hamstring branches exit the sciatic nerve.',
    nerveReason: 'Neither common peroneal alone (would spare plantarflexion) nor tibial alone (would spare dorsiflexion) can account for complete foot and ankle motor loss. The parent sciatic nerve must be involved. Patellar intact confirms femoral nerve is unaffected.',
    levelReason: 'Normal knee flexion (hamstrings intact) confirms the lesion is in the posterior THIGH, not the gluteal region. The branches to biceps femoris, semitendinosus, and semimembranosus exit proximal to the mid-thigh.',
  },
  {
    id: 'st3',
    targetNerve: 'sciatic', targetLesion: 'sci_thigh',
    difficulty: 'hard', highYield: false,
    clinical: 'A 48-year-old man with a posterior thigh soft tissue sarcoma has progressive weakness. He has 3/5 dorsiflexion, 3/5 plantarflexion, and 4/5 knee flexion. The examining physician notes the last finding carefully. Sensory loss covers the lateral calf, dorsum, and plantar surfaces of the foot. Patellar reflex is 2+.',
    textbook: 'A mid-thigh sciatic lesion causes combined tibial and peroneal deficits; near-normal knee flexion (4/5) versus severely impaired foot/ankle (3/5) helps localize to the thigh level rather than gluteal.',
    hint: 'When both dorsiflexion and plantarflexion are weak together, you need the parent trunk. But what critical test remains relatively preserved here, and what does that tell you?',
    teachingPoint: 'In partial sciatic injuries, the relative sparing of hamstring function (4/5 knee flexion versus 3/5 at the foot/ankle) is the key differentiating test. Gluteal-level lesions impair hamstrings more equally with foot/ankle muscles. Even mild hamstring sparing suggests the lesion is in the thigh.',
    nerveReason: 'Combined dorsiflexion and plantarflexion weakness requires sciatic nerve (parent of both common peroneal and tibial). A fibular head lesion would spare plantarflexion. A popliteal tibial lesion would spare dorsiflexion.',
    levelReason: 'Relatively preserved knee flexion (4/5) compared to distal weakness (3/5) points to the mid-posterior thigh. The hamstring branches exit early — a gluteal lesion would show more symmetric impairment of all sciatic-innervated muscles.',
  },

  // ──────────────────────────────────────────────────────────
  // COMMON PERONEAL — Fibular Head (cp_fibular)
  // ──────────────────────────────────────────────────────────
  {
    id: 'cf1',
    targetNerve: 'common_peroneal', targetLesion: 'cp_fibular',
    difficulty: 'easy', highYield: true,
    clinical: 'A 30-year-old man who has been bedridden for 3 weeks in a full leg cast develops foot drop when the cast is removed. He cannot dorsiflex or evert his foot. Sensation is absent over the dorsum of the foot and lateral calf. Plantarflexion and knee flexion are intact. Achilles reflex is normal.',
    textbook: 'Compression of the common peroneal nerve at the fibular head — from casts, leg crossing, or prolonged immobility — causes foot drop with both dorsiflexion and eversion loss.',
    hint: 'He has foot drop. But eversion is also lost. Where do dorsiflexors AND evertors share a common nerve trunk?',
    teachingPoint: 'The most common mononeuropathy in the lower extremity is common peroneal nerve palsy at the fibular head. The nerve winds superficially around the fibular neck, making it vulnerable to compression. Loss of BOTH dorsiflexion (deep branch) AND eversion (superficial branch) with dorsal foot sensory loss is pathognomonic. Achilles reflex is intact (tibial nerve).',
    nerveReason: 'Dorsiflexion loss (deep peroneal) + eversion loss (superficial peroneal) + dorsal foot sensory loss together indicate the common peroneal nerve at its common origin. A deep peroneal lesion alone would spare eversion; a superficial peroneal lesion alone would spare dorsiflexion.',
    levelReason: 'The fibular head is the classic compression site — the common peroneal nerve wraps tightly around the fibular neck and is easily compressed by external pressure. At this level, both deep and superficial branches have not yet separated.',
  },
  {
    id: 'cf2',
    targetNerve: 'common_peroneal', targetLesion: 'cp_fibular',
    difficulty: 'medium', highYield: true,
    clinical: 'A 55-year-old woman who lost 20 lbs after a gastric bypass procedure develops a progressive steppage gait. She cannot dorsiflex or evert her right foot. Sensation is reduced over the dorsal foot and lateral leg. Plantarflexion is 5/5, patellar and Achilles reflexes are intact.',
    textbook: 'Rapid weight loss removes subcutaneous fat padding around the fibular head, predisposing to common peroneal nerve compression, especially in those who sit cross-legged.',
    hint: 'Foot drop that appeared gradually after weight loss. Eversion is also affected. What nerve just became unprotected as the fat padding around the knee disappeared?',
    teachingPoint: 'Weight loss–associated peroneal palsy is a well-recognized entity — loss of subcutaneous fat at the fibular head leaves the nerve unprotected. Both branches (deep: dorsiflexors; superficial: evertors) are affected simultaneously when the common trunk is compressed. Intact Achilles confirms tibial nerve is normal.',
    nerveReason: 'Both dorsiflexion (deep peroneal) and eversion (superficial peroneal) are impaired, pointing to the parent common peroneal trunk. Tibial nerve is intact (plantarflexion, Achilles normal). Sciatic nerve injury would also impair hamstrings and plantarflexion.',
    levelReason: 'Fibular head is the anatomical bottleneck for this nerve — the only external compression site. Deep and superficial divisions split just below the fibular head, so compression above this point affects both.',
  },
  {
    id: 'cf3',
    targetNerve: 'common_peroneal', targetLesion: 'cp_fibular',
    difficulty: 'hard', highYield: false,
    clinical: 'A 42-year-old farmer steps on a pitchfork, driving a tine into the lateral proximal leg just below the knee. He has a steppage gait. Dorsiflexion is 2/5 and eversion is 2/5. Sensation: decreased over dorsal foot, first webspace, and lateral calf. Plantarflexion: 5/5. A fibular fracture is noted on X-ray.',
    textbook: 'Fibular head or neck fractures can directly lacerate or contuse the common peroneal nerve at its most vulnerable point, causing combined deep and superficial peroneal deficits.',
    hint: 'Dorsiflexion AND eversion both weak, plantarflexion intact. Which nerve is always at risk with a fibular head fracture?',
    teachingPoint: 'Fibular neck fractures are a classic cause of common peroneal palsy. The nerve wraps so tightly around the fibular neck that fractures often injure it directly. Combined dorsiflexion + eversion weakness with dorsal foot + lateral calf sensory loss confirms the common trunk, not a single branch. Full tibial function (plantarflexion, Achilles) is preserved.',
    nerveReason: 'Eversion loss (superficial peroneal) in addition to dorsiflexion (deep peroneal) confirms this is the common peroneal trunk, not a distal branch injury. Sciatic is excluded by preserved plantarflexion and Achilles reflex.',
    levelReason: 'The fibular head/neck is the classic compression and fracture site for this nerve — anatomically, both branches originate from the common trunk as it wraps around the fibular neck.',
  },

  // ──────────────────────────────────────────────────────────
  // COMMON PERONEAL — Deep Peroneal (cp_deep)
  // ──────────────────────────────────────────────────────────
  {
    id: 'cd1',
    targetNerve: 'common_peroneal', targetLesion: 'cp_deep',
    difficulty: 'easy', highYield: true,
    clinical: 'A 26-year-old skier develops anterior ankle pain and weakness after wearing tight ski boots all day. He has 3/5 dorsiflexion and weak toe extension. However, he can still evert his foot normally (5/5). Sensation is decreased only in the first webspace.',
    textbook: 'The deep peroneal nerve can be compressed by tight footwear at the anterior ankle, causing foot drop and first webspace sensory loss with spared eversion.',
    hint: 'Foot drop is present but eversion works fine. Which division of the peroneal nerve controls only dorsiflexors and has a very small sensory territory?',
    teachingPoint: 'Preserved eversion (superficial peroneal) with impaired dorsiflexion (deep peroneal) and first webspace numbness is pathognomonic for deep peroneal nerve injury. The deep peroneal nerve innervates the TA, EHL, EDL, and has a tiny sensory area in the first webspace — often called "anterior tarsal tunnel syndrome" when compressed under the extensor retinaculum.',
    nerveReason: 'The deep peroneal nerve (branch of common peroneal) selectively innervates dorsiflexors (TA, EHL, EDL) and the first webspace. The superficial peroneal supplies evertors and dorsal foot sensation — the fact that eversion is intact pinpoints the deep branch.',
    levelReason: 'Deep peroneal compression by tight footwear occurs at the anterior ankle / beneath the extensor retinaculum. This is distal to the bifurcation of the common peroneal, so the superficial branch (evertors) is unaffected.',
  },
  {
    id: 'cd2',
    targetNerve: 'common_peroneal', targetLesion: 'cp_deep',
    difficulty: 'medium', highYield: true,
    clinical: 'A 38-year-old runner develops anterior compartment syndrome requiring fasciotomy. Post-operatively, she has foot drop (2/5 dorsiflexion) but can evert her foot against resistance (5/5). Sensation: isolated numbness between the big and second toes. Achilles reflex is 2+.',
    textbook: 'Anterior compartment syndrome damages the deep peroneal nerve preferentially, sparing the superficial peroneal (lateral compartment) and producing an isolated deep peroneal palsy.',
    hint: 'Foot drop after anterior compartment syndrome — but eversion is intact and sensory loss is only at the first webspace. What nerve runs exclusively through the anterior compartment?',
    teachingPoint: 'Anterior compartment syndrome specifically injures the deep peroneal nerve. The superficial peroneal runs through the lateral compartment and is typically spared. Intact eversion (superficial peroneal) in the setting of foot drop points definitively to the deep peroneal nerve.',
    nerveReason: 'Foot drop (deep peroneal = TA, EHL, EDL) with preserved eversion (superficial peroneal = peroneus longus/brevis) identifies the deep branch specifically. A common peroneal (fibular head) lesion would have also knocked out eversion.',
    levelReason: 'Deep peroneal nerve injury within the anterior compartment occurs along the nerve\'s course through the leg, distal to where it branches off the common peroneal. Compartment syndrome compresses all structures within the fascial compartment.',
  },
  {
    id: 'cd3',
    targetNerve: 'common_peroneal', targetLesion: 'cp_deep',
    difficulty: 'hard', highYield: false,
    clinical: 'A 52-year-old hiker notes progressive painless foot drop over 3 months. He wears very tight hiking boots. He has 3/5 dorsiflexion and 3/5 great toe extension. He can evert his foot against full resistance. Sensory exam: numbness limited to the dorsal first webspace. No other neurological deficits.',
    textbook: 'Chronic deep peroneal entrapment under the inferior extensor retinaculum (anterior tarsal tunnel) produces insidious dorsiflexion weakness with minimal first webspace sensory loss.',
    hint: 'Slow onset, tight boots, only dorsiflexion affected, first webspace numbness, eversion intact — what nerve lives in the anterior tarsal tunnel?',
    teachingPoint: 'Anterior tarsal tunnel syndrome is entrapment of the deep peroneal nerve under the inferior extensor retinaculum at the ankle. The tiny first webspace sensory loss is often the only sensory finding and is easily missed. The key: preserved eversion (superficial peroneal intact) rules out fibular head compression or common peroneal involvement.',
    nerveReason: 'The deep peroneal nerve exclusively serves dorsiflexors and the first webspace. Normal eversion (peroneus longus/brevis via superficial peroneal) with impaired dorsiflexion and toe extension isolates the deep peroneal. Fibular head lesion or sciatic injury would produce broader deficits.',
    levelReason: 'Anterior tarsal tunnel / extensor retinaculum is the deep peroneal–specific compression point at the ankle, distal to the bifurcation of the common peroneal nerve. This is why the superficial branch remains unaffected.',
  },

  // ──────────────────────────────────────────────────────────
  // COMMON PERONEAL — Superficial Peroneal (cp_superficial)
  // ──────────────────────────────────────────────────────────
  {
    id: 'cs1',
    targetNerve: 'common_peroneal', targetLesion: 'cp_superficial',
    difficulty: 'easy', highYield: false,
    clinical: 'A 19-year-old soccer player turns his ankle inward. Afterward, he has weakness everting his foot but can walk without a foot drop. Sensation is decreased over the dorsum of his foot (but not the first webspace). Achilles and patellar reflexes are intact.',
    textbook: 'Inversion ankle sprains can stretch the superficial peroneal nerve as it exits the lateral compartment, causing eversion weakness and dorsal foot sensory loss with spared dorsiflexion.',
    hint: 'Eversion is weak but there is NO foot drop. Dorsal foot numbness but not the first webspace. Which branch of the peroneal nerve exclusively controls evertors?',
    teachingPoint: 'Superficial peroneal nerve injury produces pure evertor (peroneus longus/brevis) weakness with dorsal foot sensory loss. Importantly, dorsiflexion is INTACT — the deep peroneal nerve (TA, EHL) is unaffected. This pattern is seen with inversion sprains stretching the nerve as it emerges from the lateral compartment fascia.',
    nerveReason: 'Isolated eversion weakness with dorsal foot sensory loss (excluding the first webspace) is the signature of the superficial peroneal nerve. Deep peroneal would additionally impair dorsiflexion. Common peroneal at the fibular head would impair both.',
    levelReason: 'The superficial peroneal nerve emerges from the lateral compartment fascial opening in the distal third of the leg — this is the site of injury in inversion sprains and lateral compartment compression, distal to the fibular head bifurcation.',
  },
  {
    id: 'cs2',
    targetNerve: 'common_peroneal', targetLesion: 'cp_superficial',
    difficulty: 'medium', highYield: false,
    clinical: 'A 45-year-old distance runner develops lateral calf pain and difficulty everting her foot after increasing her mileage. Dorsiflexion is 5/5. Sensation is decreased over the dorsum of the foot. The first webspace feels normal. Compartment pressures in the lateral compartment are elevated.',
    textbook: 'Lateral compartment syndrome can compress the superficial peroneal nerve, causing eversion weakness and dorsal foot sensory loss while sparing the deep peroneal.',
    hint: 'Eversion is weak but dorsiflexion is completely normal. The sensory loss skips the first webspace. Which compartment does this nerve run through?',
    teachingPoint: 'Lateral compartment syndrome specifically damages the superficial peroneal nerve (which runs within the lateral compartment), leaving the deep peroneal nerve (anterior compartment) intact. This explains preserved dorsiflexion despite eversion weakness — a key anatomical distinction from fibular head compression.',
    nerveReason: 'Isolated evertor weakness with dorsal foot sensory loss sparing the first webspace is the superficial peroneal nerve pattern. The deep peroneal (dorsiflexors + first webspace) is normal here, as it runs in the anterior compartment.',
    levelReason: 'The superficial peroneal runs through the lateral compartment for most of its course — compartment syndrome at this level damages the nerve while it is still within the lateral compartment, distal to its origin from the common peroneal at the fibular head.',
  },
  {
    id: 'cs3',
    targetNerve: 'common_peroneal', targetLesion: 'cp_superficial',
    difficulty: 'hard', highYield: false,
    clinical: 'A 30-year-old martial artist develops intermittent lateral foot and dorsal foot numbness after high kicks. He has subtle peroneus longus weakness (4/5 eversion) but normal dorsiflexion (5/5). The first webspace sensation is intact. Tapping the distal lateral calf reproduces the tingling.',
    textbook: 'The superficial peroneal nerve can be compressed or kinked as it pierces the deep fascia of the lateral compartment, causing intermittent eversion weakness and dorsal sensory symptoms.',
    hint: 'Intermittent dorsal foot numbness after repetitive movement. Dorsiflexion is normal. Which peroneal branch is both motor to evertors and sensory to the dorsal foot?',
    teachingPoint: 'The superficial peroneal nerve pierces the deep fascia of the lateral compartment in the distal lateral leg — a potential entrapment point. Tinel\'s sign at this site, combined with intact dorsiflexion and normal first webspace sensation, isolates the superficial branch from both common trunk and deep branch pathology.',
    nerveReason: 'Subtle eversion weakness + dorsal foot sensory symptoms sparing the first webspace = superficial peroneal. The deep peroneal (dorsiflexion, first webspace) is intact. The common peroneal (fibular head) lesion would have also involved the deep branch.',
    levelReason: 'The superficial peroneal exits the lateral compartment fascia in the distal third of the leg — this specific exit point is where the nerve becomes most vulnerable to entrapment or contusion, distinct from the fibular head where the common trunk divides.',
  },

  // ──────────────────────────────────────────────────────────
  // TIBIAL — Popliteal Fossa (tib_popliteal)
  // ──────────────────────────────────────────────────────────
  {
    id: 'tp1',
    targetNerve: 'tibial', targetLesion: 'tib_popliteal',
    difficulty: 'easy', highYield: true,
    clinical: 'A 58-year-old woman presents with posterior knee pain and difficulty walking on tiptoe. A soft mass is found in the popliteal fossa. She cannot plantarflex or flex her toes. Achilles reflex is absent. Sensation is decreased over the heel and plantar foot. Dorsiflexion is 5/5.',
    textbook: 'A Baker\'s cyst or popliteal mass can compress the tibial nerve in the popliteal fossa, causing plantarflexion and toe flexion weakness with plantar/heel sensory loss.',
    hint: 'She can dorsiflexe (walk on heels) but cannot plantarflex (walk on tiptoe). The sensory loss is on the bottom of the foot. Which nerve handles both plantarflexion and plantar sensation?',
    teachingPoint: 'Tibial nerve compression at the popliteal fossa causes (1) plantarflexion weakness, (2) toe flexion loss, (3) foot intrinsic weakness, (4) plantar + heel sensory loss, and (5) absent Achilles reflex. Preserved dorsiflexion distinguishes this from sciatic involvement.',
    nerveReason: 'The tibial nerve carries the gastrocnemius/soleus motor supply and the plantar sensory branches. Loss of plantarflexion + absent Achilles + plantar sensory loss points to the tibial nerve. Common peroneal (dorsiflexion, eversion) is normal.',
    levelReason: 'The popliteal fossa is the proximal tibial nerve level. At this site, all tibial branches are present: plantarflexors, toe flexors, foot intrinsics, and sensory (sural + medial/lateral plantar). A tarsal tunnel lesion would spare the gastrocnemius (Achilles would be normal there).',
  },
  {
    id: 'tp2',
    targetNerve: 'tibial', targetLesion: 'tib_popliteal',
    difficulty: 'medium', highYield: false,
    clinical: 'A 65-year-old man undergoes popliteal artery aneurysm repair. Post-operatively, he has a burning pain over the plantar foot and cannot push off during gait. Ankle dorsiflexion and eversion are normal. Achilles reflex is absent on the affected side. Sensation is reduced over the heel and sole.',
    textbook: 'Popliteal fossa surgery can injure the tibial nerve during exposure or repair of vascular structures, producing isolated tibial neuropathy with plantarflexion loss and plantar sensory loss.',
    hint: 'Dorsiflexion and eversion both intact. The deficit is on the posterior side — plantarflexion, Achilles, plantar sensation. One nerve.',
    teachingPoint: 'Isolated tibial nerve injury at the popliteal fossa is recognized by: absent Achilles, plantarflexion weakness, plantar sensory loss, with PRESERVED dorsiflexion (common peroneal unaffected). Intact peroneal function is the key discriminator from sciatic nerve injury.',
    nerveReason: 'The tibial nerve specifically serves: gastrocnemius/soleus (plantarflexion, Achilles), foot intrinsics, and plantar sensation via medial/lateral plantar nerves. The peroneal division is separate and passes more laterally — it was not affected in this surgical injury.',
    levelReason: 'Popliteal fossa is the proximal tibial level. This level affects all tibial-supplied structures in the leg and foot. A tarsal tunnel lesion would spare the gastrocnemius (Achilles would be intact), as the gastrocnemius branch exits proximal to the tarsal tunnel.',
  },
  {
    id: 'tp3',
    targetNerve: 'tibial', targetLesion: 'tib_popliteal',
    difficulty: 'hard', highYield: false,
    clinical: 'A 40-year-old triathlete reports S1 radiculopathy symptoms — burning plantar foot pain with a reduced Achilles reflex. MRI L5-S1 shows a small disc bulge. On closer exam, however, dorsiflexion is 5/5 and there is NO weakness of hip abductors or hamstrings. Sensory loss is strictly plantar.',
    textbook: 'Tibial neuropathy at the popliteal fossa can mimic S1 radiculopathy: both reduce the Achilles reflex and produce plantar sensory symptoms, but only radiculopathy involves myotomes beyond the tibial nerve territory.',
    hint: 'Achilles reduced + plantar pain = S1 radiculopathy? Check what a true S1 root lesion would show beyond what the tibial nerve can explain. What tibial-only findings are present here?',
    teachingPoint: 'Distinguishing S1 radiculopathy from tibial neuropathy at the popliteal fossa: an S1 root lesion affects multiple muscles (hip extensors, hamstrings, plantarflexors) and can also affect the bladder. Isolated tibial neuropathy only impairs tibial-supplied muscles with plantar sensory loss. Normal dorsiflexion confirms peroneal nerve is intact, which further localizes this away from sciatic.',
    nerveReason: 'The tibial nerve carries the Achilles reflex arc (S1) and plantar sensation. If the only findings are reduced Achilles + plantar sensory loss + plantarflexion weakness, this fits tibial neuropathy better than an S1 root lesion, which would affect more widespread musculature.',
    levelReason: 'Popliteal fossa tibial neuropathy affects all tibial-innervated structures below this point. A tarsal tunnel lesion would leave the Achilles reflex and plantarflexion intact (gastrocnemius branches exit proximal to the tarsal tunnel).',
  },

  // ──────────────────────────────────────────────────────────
  // TIBIAL — Tarsal Tunnel (tib_tarsal)
  // ──────────────────────────────────────────────────────────
  {
    id: 'tt1',
    targetNerve: 'tibial', targetLesion: 'tib_tarsal',
    difficulty: 'easy', highYield: true,
    clinical: 'A 50-year-old nurse who stands for 12 hours daily reports burning and tingling on the sole of her foot, worse at night. She has weakness of toe spread and clawing of toes. Achilles reflex is 2+. Plantarflexion is 5/5. Tapping posterior to the medial malleolus reproduces the pain.',
    textbook: 'Tarsal tunnel syndrome compresses the tibial nerve beneath the flexor retinaculum posterior to the medial malleolus, affecting the medial and lateral plantar nerves with spared gastrocnemius function.',
    hint: 'Plantar burning with foot intrinsic weakness — but a normal Achilles. Where does the tibial nerve get compressed at the ankle, and what does it spare there?',
    teachingPoint: 'Tarsal tunnel syndrome (tibial nerve at the medial ankle) = burning plantar pain + foot intrinsic weakness + plantar sensory loss. The ACHILLES REFLEX IS NORMAL because the gastrocnemius/soleus branches exit the tibial nerve well above the tarsal tunnel. This preserved Achilles distinguishes tarsal tunnel from popliteal-level tibial neuropathy.',
    nerveReason: 'The tibial nerve carries plantar sensation (medial/lateral plantar nerves) and foot intrinsics through the tarsal tunnel. Burning plantar dysesthesias + foot intrinsic weakness + positive Tinel\'s at the medial ankle point to tibial nerve at this specific site.',
    levelReason: 'Intact Achilles reflex and normal plantarflexion are the definitive localizing features for tarsal tunnel. These proximal tibial functions leave via branches above the tarsal tunnel. If plantarflexion were also impaired, the lesion would have to be at the popliteal fossa or higher.',
  },
  {
    id: 'tt2',
    targetNerve: 'tibial', targetLesion: 'tib_tarsal',
    difficulty: 'medium', highYield: true,
    clinical: 'A 44-year-old marathon runner develops plantar foot pain after increasing mileage. Exam shows reduced sensation over the plantar surface, weakness of toe spread, and mild clawing of toes. She can walk on her tiptoes easily. Achilles reflex is brisk bilaterally. Tinel\'s sign is positive at the medial ankle.',
    textbook: 'Repeated trauma to the tarsal tunnel from high-impact exercise can compress the tibial nerve beneath the flexor retinaculum, causing plantar symptoms with preserved Achilles function.',
    hint: 'She can walk on tiptoe (plantarflexion intact). Achilles is normal. The problem is on the plantar surface and intrinsics. What landmark produces a positive Tinel\'s here?',
    teachingPoint: 'The ability to walk on tiptoe (normal Achilles, normal gastrocnemius) and the brisk Achilles reflex are key findings that place this at the tarsal tunnel rather than the popliteal fossa. In tarsal tunnel syndrome, the branches to the calf muscles have long since departed — only intrinsic foot muscles and plantar sensation are affected.',
    nerveReason: 'Plantar burning + foot intrinsic weakness + positive Tinel\'s at the medial ankle = tibial nerve at the tarsal tunnel. The peroneal nerve (dorsum of foot, eversion, dorsiflexion) is completely uninvolved.',
    levelReason: 'Normal Achilles and normal plantarflexion (gastrocnemius) definitively localize to the tarsal tunnel. The branches to gastrocnemius/soleus exit the tibial nerve in the popliteal fossa, well proximal to the tarsal tunnel.',
  },
  {
    id: 'tt3',
    targetNerve: 'tibial', targetLesion: 'tib_tarsal',
    difficulty: 'hard', highYield: false,
    clinical: 'A 62-year-old diabetic woman presents with bilateral plantar numbness and clawing of toes. She reports that she used to have plantar numbness and was told it was "neuropathy," but now her toes are also weak. Achilles reflex: absent bilaterally (attributed to diabetic neuropathy). Plantarflexion: 5/5 on one side. Imaging of the ankle reveals a ganglion cyst posterior to the medial malleolus.',
    textbook: 'A ganglion cyst within the tarsal tunnel can compress the tibial nerve, superimposing focal tarsal tunnel syndrome on a background of diabetic polyneuropathy.',
    hint: 'Absent Achilles can mislead here — it might be diabetic neuropathy. What else does she have that points to a specific focal compression at the ankle? And what is preserved that would not be if the lesion were at the popliteal fossa?',
    teachingPoint: 'In a patient with existing diabetic neuropathy, superimposed tarsal tunnel syndrome may be missed. The key: PLANTARFLEXION IS PRESERVED (5/5) despite absent Achilles — this combination can occur in diabetic neuropathy (sensorimotor polyneuropathy often spares strength initially). The ganglion cyst at the tarsal tunnel adds focal motor intrinsic weakness + plantar sensory loss beyond what polyneuropathy would cause at this stage.',
    nerveReason: 'The tibial nerve carries the medial and lateral plantar nerves (foot intrinsics, plantar sensation) through the tarsal tunnel. A ganglion compressing this specific territory would add focal tibial neuropathy on top of the diffuse neuropathy.',
    levelReason: 'Preserved plantarflexion (gastrocnemius function) localizes the compressive lesion to the tarsal tunnel. If the popliteal fossa tibial nerve were involved, plantarflexion would also be compromised. The absent Achilles in this case is attributed to the pre-existing peripheral neuropathy, not to the focal compression.',
  },
];
