/* ==========================================================================
   DentaLearn — exam question bank (prototype data)
   24 items across DEN-101 / DEN-102 / DEN-103, ordered so the first six
   questions show one of each interaction type for demo purposes.
   Types: single | multi | order | figure (static image) | video (clip) | image (hotspot)
   ========================================================================== */
window.EXAM_QUESTIONS = [
  {
    topic: 'DEN-101', type: 'single', marks: 1,
    prompt: 'A complete permanent dentition has 32 teeth. Excluding the third molars, how many permanent teeth are present?',
    options: [{ k: 'A', t: '20' }, { k: 'B', t: '24' }, { k: 'C', t: '28' }, { k: 'D', t: '32' }],
    answer: 'C'
  },
  {
    topic: 'DEN-101', type: 'multi', marks: 2,
    prompt: 'Which of these teeth are normally single-rooted? Select all that apply.',
    options: [
      { k: 'A', t: 'Maxillary central incisor' },
      { k: 'B', t: 'Mandibular canine' },
      { k: 'C', t: 'Maxillary first premolar' },
      { k: 'D', t: 'Mandibular first molar' },
      { k: 'E', t: 'Maxillary first molar' }
    ],
    answer: ['A', 'B']
  },
  {
    topic: 'DEN-102', type: 'figure', marks: 1, figure: 'radiograph',
    caption: 'Simulated periapical radiograph — lower molars, the tip of one root in view.',
    prompt: 'What does the rounded dark area at the tip of the root most likely represent?',
    options: [
      { k: 'A', t: 'A periapical radiolucency — infection spreading from a necrotic pulp' },
      { k: 'B', t: 'An amalgam restoration' },
      { k: 'C', t: 'Caries at the enamel margin' },
      { k: 'D', t: 'Normal trabecular bone' }
    ],
    answer: 'A'
  },
  {
    topic: 'DEN-101', type: 'order', marks: 2,
    prompt: 'Arrange the layers of a tooth from outermost to innermost.',
    items: [
      { id: 'pulp', t: 'Pulp' },
      { id: 'enamel', t: 'Enamel' },
      { id: 'dentine', t: 'Dentine' }
    ],
    answer: ['enamel', 'dentine', 'pulp']
  },
  {
    topic: 'DEN-101', type: 'video', marks: 1,
    video: 'assets/video/probing-depth.mp4',
    poster: 'assets/img/probing-poster.png',
    caption: '12-second clip — press play to watch the probing sequence.',
    prompt: 'The clinician measures the probing depth at the distal site of this molar. What depth is recorded?',
    options: [
      { k: 'A', t: '2 mm' },
      { k: 'B', t: '3 mm' },
      { k: 'C', t: '5 mm' },
      { k: 'D', t: '7 mm' }
    ],
    answer: 'C'
  },
  {
    topic: 'DEN-102', type: 'image', marks: 2, figure: 'arches',
    prompt: 'In the Universal numbering system, click tooth #28 on the arches below.',
    answer: 't28'
  },
  {
    topic: 'DEN-101', type: 'single', marks: 1,
    prompt: 'In FDI two-digit notation, which number represents the maxillary left central incisor?',
    options: [{ k: 'A', t: '11' }, { k: 'B', t: '21' }, { k: 'C', t: '22' }, { k: 'D', t: '61' }],
    answer: 'B'
  },
  {
    topic: 'DEN-101', type: 'single', marks: 1,
    prompt: 'Which cells are responsible for forming dentine?',
    options: [
      { k: 'A', t: 'Ameloblasts' },
      { k: 'B', t: 'Odontoblasts' },
      { k: 'C', t: 'Cementoblasts' },
      { k: 'D', t: 'Osteoblasts' }
    ],
    answer: 'B'
  },
  {
    topic: 'DEN-101', type: 'order', marks: 2,
    prompt: 'Arrange these mandibular permanent teeth in their typical order of eruption, earliest first.',
    items: [
      { id: 'pm1', t: 'Mandibular first premolar' },
      { id: 'm1', t: 'Mandibular first molar' },
      { id: 'm2', t: 'Mandibular second molar' },
      { id: 'ci', t: 'Mandibular central incisor' },
      { id: 'canine', t: 'Mandibular canine' }
    ],
    answer: ['m1', 'ci', 'canine', 'pm1', 'm2']
  },
  {
    topic: 'DEN-102', type: 'single', marks: 1,
    prompt: 'Which intraoral radiograph is best for detecting interproximal caries?',
    options: [
      { k: 'A', t: 'Periapical' },
      { k: 'B', t: 'Bitewing' },
      { k: 'C', t: 'Occlusal' },
      { k: 'D', t: 'Panoramic' }
    ],
    answer: 'B'
  },
  {
    topic: 'DEN-102', type: 'single', marks: 1,
    prompt: 'On a radiograph, a “radiolucent” area appears:',
    options: [
      { k: 'A', t: 'Bright white' },
      { k: 'B', t: 'Dark' },
      { k: 'C', t: 'Grey with speckles' },
      { k: 'D', t: 'Green' }
    ],
    answer: 'B'
  },
  {
    topic: 'DEN-102', type: 'single', marks: 1,
    prompt: 'Which of these appears most radiopaque on a radiograph?',
    options: [
      { k: 'A', t: 'Enamel' },
      { k: 'B', t: 'Dentine' },
      { k: 'C', t: 'Amalgam' },
      { k: 'D', t: 'Pulp' }
    ],
    answer: 'C'
  },
  {
    topic: 'DEN-102', type: 'image', marks: 2, figure: 'arches',
    prompt: 'Click the mandibular left first molar on the arches below.',
    answer: 't19'
  },
  {
    topic: 'DEN-102', type: 'multi', marks: 2,
    prompt: 'Which are accepted indications for taking a dental radiograph? Select all that apply.',
    options: [
      { k: 'A', t: 'Suspected caries' },
      { k: 'B', t: 'Dental trauma' },
      { k: 'C', t: 'Assessing periodontal bone loss' },
      { k: 'D', t: 'Planning an extraction' },
      { k: 'E', t: 'Every patient at every visit, regardless of need' }
    ],
    answer: ['A', 'B', 'C', 'D']
  },
  {
    topic: 'DEN-102', type: 'order', marks: 2,
    prompt: 'Place the manual film-processing steps in the correct order.',
    items: [
      { id: 'fix', t: 'Fixing' },
      { id: 'dev', t: 'Developing' },
      { id: 'wash', t: 'Washing' },
      { id: 'rinse', t: 'Rinsing' }
    ],
    answer: ['dev', 'rinse', 'fix', 'wash']
  },
  {
    topic: 'DEN-103', type: 'single', marks: 1,
    prompt: 'The standard gravity-displacement autoclave cycle is:',
    options: [
      { k: 'A', t: '100 °C for 5 minutes' },
      { k: 'B', t: '121 °C at 15 psi for 15 minutes' },
      { k: 'C', t: '160 °C for 2 hours' },
      { k: 'D', t: '134 °C for 30 minutes' }
    ],
    answer: 'B'
  },
  {
    topic: 'DEN-103', type: 'multi', marks: 2,
    prompt: 'Which PPE is required for an aerosol-generating procedure? Select all that apply.',
    options: [
      { k: 'A', t: 'Examination gloves' },
      { k: 'B', t: 'Fluid-resistant gown' },
      { k: 'C', t: 'Eye protection' },
      { k: 'D', t: 'Fit-tested respirator' },
      { k: 'E', t: 'Reusable cloth face covering' }
    ],
    answer: ['A', 'B', 'C', 'D']
  },
  {
    topic: 'DEN-103', type: 'single', marks: 1,
    prompt: 'What is the recommended duration for an alcohol-based hand rub?',
    options: [
      { k: 'A', t: '5 seconds' },
      { k: 'B', t: '20–30 seconds' },
      { k: 'C', t: '2 minutes' },
      { k: 'D', t: '5 minutes' }
    ],
    answer: 'B'
  },
  {
    topic: 'DEN-103', type: 'order', marks: 2,
    prompt: 'Order the instrument reprocessing cycle correctly.',
    items: [
      { id: 'ster', t: 'Sterilisation' },
      { id: 'clean', t: 'Cleaning' },
      { id: 'store', t: 'Storage' },
      { id: 'pack', t: 'Packaging' },
      { id: 'inspect', t: 'Inspection' }
    ],
    answer: ['clean', 'inspect', 'pack', 'ster', 'store']
  },
  {
    topic: 'DEN-103', type: 'figure', marks: 1, figure: 'sharps',
    caption: 'Single-use sharps container, mounted beside the dental chair.',
    prompt: 'Identify this container. Which of these items goes into it?',
    options: [
      { k: 'A', t: 'Soiled gauze, gloves and disposable drapes' },
      { k: 'B', t: 'Used scaler blades, needles and other sharps' },
      { k: 'C', t: 'Instruments waiting to be sterilised' },
      { k: 'D', t: 'Packaging and domestic waste' }
    ],
    answer: 'B'
  },
  {
    topic: 'DEN-103', type: 'single', marks: 1,
    prompt: 'Which concentration of fluoride varnish is applied professionally?',
    options: [
      { k: 'A', t: '0.05% sodium fluoride' },
      { k: 'B', t: '0.5% sodium fluoride' },
      { k: 'C', t: '5% sodium fluoride' },
      { k: 'D', t: '50% sodium fluoride' }
    ],
    answer: 'C'
  },
  {
    topic: 'DEN-103', type: 'single', marks: 1,
    prompt: 'Below which pH does enamel begin to demineralise — the “critical pH”?',
    options: [
      { k: 'A', t: '7.0' },
      { k: 'B', t: '6.5' },
      { k: 'C', t: '5.5' },
      { k: 'D', t: '4.0' }
    ],
    answer: 'C'
  },
  {
    topic: 'DEN-101', type: 'image', marks: 2, figure: 'jaws',
    prompt: 'The mandible articulates with the skull at only one joint. Click it on the lateral view below.',
    answer: 'tmj'
  },
  {
    topic: 'DEN-103', type: 'single', marks: 1,
    prompt: 'For an adult at low caries risk, which recall interval is recommended?',
    options: [
      { k: 'A', t: '3 months' },
      { k: 'B', t: '6 months' },
      { k: 'C', t: '12 months' },
      { k: 'D', t: '24 months' }
    ],
    answer: 'C'
  }
];
