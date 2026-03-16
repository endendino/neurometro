// ============================================================
// ALTERNATIVE VIGNETTES — Additional case library
// Expands coverage of underrepresented nerves and mechanisms
// ============================================================

export const ALT_LOWER_VIGNETTES = [

  // ──────────────────────────────────────────────────────────
  // OBTURATOR — 4 vignettes
  // ──────────────────────────────────────────────────────────
  {
    id: 'alt_obt_1',
    targetNerve: 'obturator', targetLesion: 'obt_canal',
    difficulty: 'easy', highYield: true,
    clinical: 'A 75-year-old woman with a history of hip osteoarthritis presents with sudden sharp medial thigh pain radiating to the knee (Howship-Romberg sign). She has difficulty with hip adduction and weak medial thigh muscles. Hip flexion is normal and her patellar reflex is intact. A CT scan shows an obturator hernia.',
    textbook: 'Obturator hernia compresses nerve in obturator canal; Howship-Romberg sign is medial thigh pain on hip extension/abduction.',
    hint: 'The medial thigh pain radiating to the knee is pathognomonic. What structure can herniate through the obturator canal and compress the nerve?',
    teachingPoint: 'Obturator hernia is rare but classically presents with Howship-Romberg sign (medial thigh pain on hip extension/abduction) and adductor weakness. Preserved hip flexion and patellar reflex (both femoral nerve) distinguish this from femoral neuropathy.',
    nerveReason: 'The obturator nerve (L2–L4) is the sole supplier of hip adductors. Medial thigh pain and adductor weakness with intact hip flexion points directly to obturator nerve.',
    levelReason: 'Compression at the obturator canal explains the syndrome. The hernia sac passes through this narrow canal, compressing the nerve as it exits.',
  },
  {
    id: 'alt_obt_2',
    targetNerve: 'obturator', targetLesion: 'obt_canal',
    difficulty: 'medium', highYield: false,
    clinical: 'A 45-year-old woman underwent a cemented total hip arthroplasty (THA) on the left two weeks ago. She now reports medial thigh numbness and weakness of hip adduction. Hip flexion and knee extension are preserved. Patellar reflex is intact. The surgical approach was anterolateral.',
    textbook: 'Iatrogenic obturator neuropathy can occur during THA pelvic retraction or cement leakage into obturator canal.',
    hint: 'After hip surgery, selective medial thigh numbness and adductor weakness with preserved femoral function suggests which nerve was injured?',
    teachingPoint: 'During THA, aggressive pelvic retraction or posterior capsule violation can stretch the obturator nerve. Cement leakage into the obturator canal is another mechanism. The key differential: obturator injury spares hip flexion and knee extension (femoral nerve intact).',
    nerveReason: 'Adductor weakness + medial thigh sensory loss with intact hip flexion/quad function = obturator nerve. The obturator is the only source of adductor innervation.',
    levelReason: 'Obturator canal compression from retraction or cement explains the localized deficit. Femoral function being normal rules out proximal lumbosacral plexus involvement.',
  },
  {
    id: 'alt_obt_3',
    targetNerve: 'obturator', targetLesion: 'obt_canal',
    difficulty: 'hard', highYield: false,
    clinical: 'A 38-year-old competitive cyclist presents with 3 months of progressive medial thigh pain, weak hip adduction, and sensory loss over the medial thigh. MRI reveals marked hypertrophy of the adductor magnus muscle compressing the posterior (deep) branch of the obturator nerve. There was no acute trauma — only chronic overuse. Hip flexion and quadriceps strength are 5/5.',
    textbook: 'Adductor compartment syndrome or obturator nerve compression by muscular hypertrophy in endurance athletes.',
    hint: 'In a chronic athlete with progressive adductor weakness, what structural change could compress the posterior obturator branch within the adductor canal?',
    teachingPoint: 'Chronic adductor overuse in cyclists can cause hypertrophy of the adductor magnus, compressing the posterior obturator nerve branch in the adductor canal. This is distinct from acute traumatic injury. Preserved hip flexion/quad distinguishes it from femoral neuropathy.',
    nerveReason: 'Selective adductor weakness + medial thigh numbness with intact femoral (hip flex, quad) and sciatic (hamstring, calf) territories = obturator nerve compression.',
    levelReason: 'The deep adductor magnus can compress the posterior obturator branch as it travels through the adductor canal — a space-occupying mechanism from muscular hypertrophy.',
  },
  {
    id: 'alt_obt_4',
    targetNerve: 'obturator', targetLesion: 'obt_canal',
    difficulty: 'medium', highYield: true,
    clinical: 'A 52-year-old woman was struck by a motorcycle on the pelvis and sustained a comminuted pubic ramus fracture. She has adductor weakness (3/5), medial thigh sensory loss, but preserved hip flexion strength (5/5) and intact patellar reflex. Quad strength is 5/5. Hamstring and calf are also 5/5.',
    textbook: 'Pelvic fracture can injure obturator nerve as it exits obturator canal.',
    hint: 'A pelvic fracture can injure which nerve as it exits the pelvis? The preservation of hip flexion and quad excludes what other nerve?',
    teachingPoint: 'Pelvic fractures, especially of the pubic rami, can directly trauma the obturator nerve as it transits the obturator canal. The preserved hip flexion (femoral nerve), quad (femoral), and hamstring/calf (sciatic) confirm the lesion is isolated to the obturator nerve.',
    nerveReason: 'Adductor weakness + medial thigh sensory loss with intact hip flexion, quad, and sciatic territories = obturator nerve. This combination is pathognomonic.',
    levelReason: 'Direct pelvic fracture trauma at the obturator canal site explains the obturator nerve-only pattern.',
  },

  // ──────────────────────────────────────────────────────────
  // FEMORAL — 2 new vignettes
  // ──────────────────────────────────────────────────────────
  {
    id: 'alt_fem_1',
    targetNerve: 'femoral', targetLesion: 'fem_inguinal',
    difficulty: 'hard', highYield: true,
    clinical: 'A 68-year-old man on warfarin underwent cardiac catheterization via the femoral artery. Three days later, he has a large groin hematoma, cannot extend his knee (2/5 quads), hip flexion is preserved (5/5), patellar reflex is absent, and sensory loss extends along the medial leg and foot. Dorsiflexion and plantarflexion are intact.',
    textbook: 'Femoral artery puncture with anticoagulation causes femoral triangle hematoma compressing nerve distal to inguinal ligament.',
    hint: 'Hip flexion is preserved but knee extension is lost. What does that tell you about the level of the lesion? The hematoma is in the inguinal region.',
    teachingPoint: 'Femoral artery catheterization can cause hematoma at the femoral triangle level (distal to inguinal ligament). The preserved hip flexion (iliopsoas branch has exited) with lost knee extension and patellar reflex confirms femoral triangle localization. Medial leg sensory loss is from the saphenous nerve branch.',
    nerveReason: 'Quadriceps weakness + patellar reflex loss + saphenous distribution sensory loss with preserved hip flexion = femoral nerve at femoral triangle level. Preserved sciatic function (dorsiflexion, plantarflexion intact) rules out more distal involvement.',
    levelReason: 'The preserved hip flexion (iliopsoas branch exits before inguinal ligament) with profound quad weakness localizes to the femoral triangle, below the inguinal ligament.',
  },
  {
    id: 'alt_fem_2',
    targetNerve: 'femoral', targetLesion: 'fem_proximal',
    difficulty: 'medium', highYield: true,
    clinical: 'A 55-year-old man with newly diagnosed retroperitoneal lymphoma presents with progressive quad weakness (3/5), hip flexion loss (3/5), anterior thigh numbness, and absent patellar reflex. On careful neurological exam, hip adductors are 5/5 and all sciatic-innervated muscles are intact. No abdominal mass is palpable but imaging confirms retroperitoneal disease.',
    textbook: 'Retroperitoneal lymphoma compresses femoral nerve in the psoas or iliopectineal region.',
    hint: 'Progressive loss of BOTH hip flexion AND knee extension with intact adductors and sciatic function — what single nerve controls both hip flexors and quads?',
    teachingPoint: 'Retroperitoneal lymphoma can compress the femoral nerve proximal to the inguinal ligament. Loss of both iliopsoas (hip flexion) and quadriceps (knee extension) together with patellar reflex loss and anterior thigh sensory loss confirms proximal femoral neuropathy. Intact adductor strength rules out obturator involvement.',
    nerveReason: 'Hip flexion + knee extension loss + patellar reflex loss + anterior thigh sensory loss with intact adductors and sciatic = femoral nerve proximal to inguinal ligament.',
    levelReason: 'The retroperitoneal lymphoma compresses the femoral nerve at the psoas or iliopectineal level, proximal to the inguinal ligament.',
  },

  // ──────────────────────────────────────────────────────────
  // TIBIAL — 2 new vignettes
  // ──────────────────────────────────────────────────────────
  {
    id: 'alt_tib_1',
    targetNerve: 'tibial', targetLesion: 'tib_tarsal',
    difficulty: 'easy', highYield: true,
    clinical: 'A 42-year-old recreational runner presents with medial ankle pain and burning/numbness of the plantar foot, worse at night. She has normal strength in the calf, plantarflexors, and hip/knee movements. Achilles reflex is intact. Sensation over the dorsum of the foot is preserved. Tinel sign is positive at the medial ankle, posterior to the malleolus.',
    textbook: 'Tarsal tunnel syndrome — tibial nerve compression under the flexor retinaculum at the ankle.',
    hint: 'Burning plantar foot numbness at night with preserved calf strength and normal dorsal sensation — what nerve is compressed in the tarsal tunnel?',
    teachingPoint: 'Tarsal tunnel syndrome results from tibial nerve compression beneath the flexor retinaculum at the medial ankle. Motor sparing (preserved calf, plantarflexion) indicates a sensory-predominant compression. Preserved dorsal foot sensation confirms the superficial peroneal (deep peroneal dorsal branch) is intact.',
    nerveReason: 'Plantar foot sensory loss with preserved calf motor and dorsal sensation = tibial nerve at tarsal tunnel. The tibial nerve is the sole provider of plantar sensation.',
    levelReason: 'Tarsal tunnel is the key anatomical compression site for the tibial nerve at the ankle level.',
  },
  {
    id: 'alt_tib_2',
    targetNerve: 'tibial', targetLesion: 'tib_tarsal',
    difficulty: 'hard', highYield: false,
    clinical: 'A 35-year-old woman with lifelong pes planus (flat feet) presents with insidious onset of plantar foot numbness and intrinsic foot muscle weakness. All lower leg motor is intact (calf, tibialis anterior, ankle motion preserved). Dorsal foot sensation is fine. EMG shows denervation in the abductor hallucis and interossei. MRI of the foot is unremarkable.',
    textbook: 'Chronic tarsal tunnel syndrome from pes planus — tibial nerve compression with motor terminal branch involvement.',
    hint: 'In a flat-footed patient with intrinsic foot weakness but preserved lower leg motor, what terminal branch of the tibial nerve is being compressed?',
    teachingPoint: 'Chronic pes planus can cause tarsal tunnel syndrome with selective compression of the motor branch (medial plantar nerve) to the intrinsic foot muscles (abductor hallucis, lumbricals, interossei). Lower leg muscles (calf, tibialis anterior) remain intact because their motor branches are proximal to the tarsal tunnel.',
    nerveReason: 'Intrinsic foot muscle weakness without lower leg motor loss = medial plantar nerve (motor terminal of tibial in tarsal tunnel). The tibial nerve is the only source of intrinsic foot innervation.',
    levelReason: 'Pes planus causes chronic traction and compression in the tarsal tunnel, affecting the motor terminal branch of the tibial nerve.',
  },

  // ──────────────────────────────────────────────────────────
  // SCIATIC — 1 new vignette
  // ──────────────────────────────────────────────────────────
  {
    id: 'alt_sci_1',
    targetNerve: 'sciatic', targetLesion: 'sci_gluteal',
    difficulty: 'medium', highYield: true,
    clinical: 'A 40-year-old woman reports deep buttock pain radiating down the back and lateral leg after driving across the country. Point tenderness is elicited deep to the gluteus maximus. The FAIR test (Flexion-Adduction-Internal Rotation) is positive, reproducing her symptoms. Exam shows combined peroneal and tibial territory weakness: foot dorsiflexion is 3/5, plantarflexion is 3/5, ankle inversion/eversion is 3/5. Hip strength is intact.',
    textbook: 'Piriformis syndrome — sciatic nerve compression by the piriformis muscle at the greater sciatic foramen.',
    hint: 'Deep buttock pain with a positive FAIR test and combined peroneal + tibial weakness (but intact hip function) points to which nerve being compressed by which muscle?',
    teachingPoint: 'Piriformis syndrome results from compression of the sciatic nerve as it exits the pelvis through the greater sciatic foramen, deep to the piriformis muscle. Combined peroneal and tibial weakness (foot drop, plantarflexion loss, inversion/eversion weakness) confirms sciatic territory involvement. Intact hip abductors (gluteus medius/minimus supplied by superior gluteal nerve) rules out superior gluteal neuropathy.',
    nerveReason: 'Combined peroneal + tibial territory weakness without hip abductor involvement = sciatic nerve. The sciatic nerve is the only structure that supplies both these territories.',
    levelReason: 'Piriformis muscle compression at the greater sciatic foramen compresses the sciatic nerve proximal to its division into tibial and common peroneal branches.',
  },

];

export const ALT_PLEXUS_VIGNETTES = [

  // ──────────────────────────────────────────────────────────
  // LATERAL CORD — 1 new vignette (thoracic outlet mechanism)
  // ──────────────────────────────────────────────────────────
  {
    id: 'alt_pl_1',
    targetNerve: 'lateral_cord', targetLesion: 'cord_lateral',
    difficulty: 'hard', highYield: true,
    clinical: 'A 48-year-old woman with a history of cervical ribs (bilateral) presents with progressive weakness of elbow flexion and thumb opposition over 6 months. She cannot pinch or oppose her thumb. Wrist extension and finger extension are intact. Sensation is reduced over the lateral forearm and palmar thumb/index finger. Shoulder abduction is 5/5. EMG shows denervation in the biceps and thenar muscles (APB).',
    textbook: 'Lateral cord compression from cervical rib or abnormal scalene muscle in thoracic outlet syndrome (TOS).',
    hint: 'Progressive elbow flexion + thenar weakness from two branches of the same cord compressed at the thoracic outlet. What cord gives rise to both?',
    teachingPoint: 'Thoracic outlet syndrome (TOS) with cervical rib can compress the lateral cord as the plexus traverses the outlet. Loss of biceps (musculocutaneous from lateral cord) PLUS thenar weakness (lateral median head from lateral cord) with intact posterior cord (extensors, deltoid) and medial cord (intrinsics) localizes the compression to the lateral cord. This is more common than medial cord TOS (which causes intrinsic wasting).',
    nerveReason: 'Elbow flexion weakness + thenar/pinch weakness with intact other hand function + lateral forearm sensory loss = lateral cord (C5–C7 contribution). Biceps and APB both derive from the lateral cord.',
    levelReason: 'Cervical rib or scalene muscle hypertrophy in the thoracic outlet compresses the lateral cord before it diverges into its terminal branches (musculocutaneous and lateral median).',
  },

];
