import {
  FacilitySpace,
  FaqItem,
  GalleryItem,
  JournalArticle,
  JourneyStep,
  PatientStory,
  VeterinarianProfile,
  VeterinaryService,
} from '../types';

export const CLINIC_IMAGES = {
  heroDogCat: '/src/assets/images/hero_vet_hospital_dog_cat_1795009897065.jpg',
  aboutVetExam: '/src/assets/images/about_vet_compassion_1795009852937.jpg',
  surgerySuite: '/src/assets/images/service_surgery_diagnostic_1795009852423.jpg',
  doctorClara: '/src/assets/images/doctor_portrait_1_1795009855022.jpg',
  doctorJulian: '/src/assets/images/doctor_portrait_2_1795009905672.jpg',
  sculpturalRelief: '/src/assets/images/illustration_3d_pet_care_1795009859310.jpg',
};

export const CLINIC_INFO = {
  name: 'Kestrel Veterinary Hospital',
  shortName: 'Kestrel Veterinary',
  tagline: 'The Future of Compassionate Veterinary Care.',
  addressLine1: '428 Meridian Avenue, Suite 100',
  addressLine2: 'Portland, OR 97205',
  fullAddress: '428 Meridian Avenue, Suite 100, Portland, OR 97205',
  coordinates: { lat: 45.523064, lng: -122.676483 },
  phoneDisplay: '(503) 555-0194',
  phoneHref: 'tel:+15035550194',
  emergencyDisplay: '(503) 555-0199',
  emergencyHref: 'tel:+15035550199',
  whatsappHref: 'https://wa.me/15035550194?text=Hello%20Kestrel%20Veterinary%20Hospital%2C%20I%20would%20like%20to%20inquire%20about%20an%20appointment.',
  email: 'care@kestrelveterinary.com',
  hours: [
    { day: 'Monday – Saturday', time: '07:30 – 20:00' },
    { day: 'Sunday', time: '09:00 – 17:00' },
    { day: 'Emergency Triage', time: '24 Hours · 7 Days' },
  ],
};

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    slug: 'general-veterinary-consultation',
    indexNumber: '01',
    title: 'General Veterinary Consultation',
    shortTag: 'Primary Clinical Care',
    summary:
      'Unhurried 40-minute nose-to-tail physical examinations in acoustically quiet, species-separated suites.',
    clinicalFocus:
      'Comprehensive auscultation, lymph node palpation, ocular and otoscopic screening, pain scoring, and tailored diagnostic planning.',
    duration: '40 minutes',
    equipment: ['Digital Otoscopy', 'Doppler Blood Pressure', 'Ophthalmoscope', 'Fear-Free Warming Tables'],
    whatToExpect: [
      'Pre-visit behavioral and dietary intake review before you step inside.',
      'Separate feline and canine arrival pathways to minimize cortisol spikes.',
      'Clear written clinical summary and transparent treatment cost options before any procedure.',
    ],
    idealFor: 'New patient onboarding, sudden changes in appetite or mobility, and thorough second opinions.',
    illustration: 'consultation',
    imageUrl: CLINIC_IMAGES.aboutVetExam,
  },
  {
    slug: 'vaccination-preventive-care',
    indexNumber: '02',
    title: 'Vaccination & Preventive Care',
    shortTag: 'Targeted Immunity',
    summary:
      'Risk-stratified immunization protocols, titer testing, and seasonal parasite protection matched to your pet’s lifestyle.',
    clinicalFocus:
      'Evidence-based core and lifestyle vaccine schedules paired with antibody titer assessments to avoid unnecessary over-vaccination.',
    duration: '30 minutes',
    equipment: ['Cold-Chain Vaccine Vault', 'In-House Antibody Titer Kits', 'Microchip ISO Scanner'],
    whatToExpect: [
      'Lifestyle risk evaluation covering daycare, trail travel, and household exposure.',
      'Gentle distraction feeding and low-restraint administration techniques.',
      'Automated digital immunization passport and booster reminder schedule.',
    ],
    idealFor: 'Puppies, kittens, indoor cats, and outdoor adventure dogs needing calibrated immunity.',
    illustration: 'vaccination',
  },
  {
    slug: 'pet-surgery',
    indexNumber: '03',
    title: 'Pet Surgery',
    shortTag: 'Surgical Theatre',
    summary:
      'Soft-tissue, minimally invasive laparoscopic, and orthopedic procedures performed inside positive-pressure sterile suites.',
    clinicalFocus:
      'Dedicated veterinary anesthesia monitoring, multiparameter capnography, regional nerve blocks, and individualized post-operative pain control.',
    duration: 'Day admission · Scheduled recovery',
    equipment: ['HEPA Positive-Pressure Theatre', 'Multiparameter Anesthesia Monitor', 'Bair Hugger Thermal Care', 'Laparoscopic Tower'],
    whatToExpect: [
      'Pre-anesthetic hematology and organ chemistry panel the morning of surgery.',
      'Dedicated veterinary nurse assigned 1-to-1 from induction through extubation.',
      'Direct surgeon phone update immediately following closure and structured home recovery guide.',
    ],
    idealFor: 'Spay/neuter, mass removals, soft-tissue reconstruction, foreign body retrieval, and orthopedic repair.',
    illustration: 'surgery',
    imageUrl: CLINIC_IMAGES.surgerySuite,
  },
  {
    slug: 'diagnostic-laboratory-services',
    indexNumber: '04',
    title: 'Diagnostic & Laboratory Services',
    shortTag: 'Precision Imaging & Lab',
    summary:
      'Point-of-care hematology, digital radiography, and high-resolution abdominal and cardiac ultrasound with rapid turnaround.',
    clinicalFocus:
      'Eliminating diagnostic waiting anxiety with same-visit blood chemistry, cytology microscopy, and non-invasive ultrasound imaging.',
    duration: '30 – 60 minutes',
    equipment: ['Low-Dose Digital X-Ray', 'High-Frequency Ultrasound', 'In-House Hematology Analyzer', 'Digital Cytology'],
    whatToExpect: [
      'Same-day complete blood counts, renal/hepatic panels, and urinalysis in 20 minutes.',
      'Calm, padded ultrasound positioning without routine sedation whenever possible.',
      'Side-by-side image walkthrough with your veterinarian in plain, understandable language.',
    ],
    idealFor: 'Unexplained lethargy, chronic gastrointestinal symptoms, cardiac murmurs, and pre-surgical clearance.',
    illustration: 'diagnostics',
    imageUrl: CLINIC_IMAGES.surgerySuite,
  },
  {
    slug: 'dental-healthcare',
    indexNumber: '05',
    title: 'Dental Healthcare',
    shortTag: 'Oral Surgery & Imaging',
    summary:
      'Full-mouth digital dental radiography, ultrasonic scaling, periodontal therapy, and atraumatic extractions.',
    clinicalFocus:
      'Detecting hidden sub-gingival root pathology, feline resorptive lesions, and oral pain before systemic organ strain develops.',
    duration: 'Half-day dental suite care',
    equipment: ['Intraoral Digital Dental X-Ray', 'Piezoelectric Ultrasonic Scaler', 'High-Speed Air-Driven Unit'],
    whatToExpect: [
      'Every dental procedure includes full-mouth intraoral X-rays to inspect roots below the gumline.',
      'Local nerve blocks ensure pets wake comfortably with minimal systemic analgesic load.',
      'Before-and-after oral charting shared with you at discharge.',
    ],
    idealFor: 'Halitosis, tartar buildup, fractured teeth, feline stomatitis, and annual oral hygiene.',
    illustration: 'dental',
  },
  {
    slug: 'pet-nutrition-wellness',
    indexNumber: '06',
    title: 'Pet Nutrition & Wellness',
    shortTag: 'Clinical Dietetics',
    summary:
      'Calibrated caloric planning, therapeutic renal or hypoallergenic diets, and body-condition optimization.',
    clinicalFocus:
      'Bridging nutritional biochemistry with practical daily feeding routines for weight management, allergies, and metabolic disease.',
    duration: '40 minutes',
    equipment: ['Body Condition Scoring Metrics', 'Resting Energy Requirement Calculator', 'Therapeutic Diet Formulary'],
    whatToExpect: [
      'Detailed review of current kibble, fresh food, treats, and supplements.',
      'Gram-accurate daily portion targets tailored to age, breed, and metabolic rate.',
      'Six-week follow-up weigh-ins to refine caloric intake safely.',
    ],
    idealFor: 'Food sensitivities, chronic pancreatitis, kidney support, healthy puppy growth, and safe weight loss.',
    illustration: 'nutrition',
  },
  {
    slug: 'senior-pet-care',
    indexNumber: '07',
    title: 'Senior Pet Care',
    shortTag: 'Geriatric Longevity',
    summary:
      'Proactive mobility support, arthritis pain management, cognitive screening, and bi-annual organ function monitoring.',
    clinicalFocus:
      'Preserving joyful daily comfort in aging dogs and cats through multimodal osteoarthritis therapy, blood pressure checks, and renal preservation.',
    duration: '45 minutes',
    equipment: ['Non-Invasive Blood Pressure', 'Mobility & Pain Scoring Matrix', 'Laser Photobiomodulation'],
    whatToExpect: [
      'Twice-yearly baseline bloodwork and urinalysis to catch subtle kidney or thyroid shifts early.',
      'Targeted joint support combining modern targeted therapies, physical guidance, and home ergonomics.',
      'Compassionate quality-of-life partnership grounded in dignity and comfort.',
    ],
    idealFor: 'Dogs over 7 years (giant breeds over 5) and cats over 8 years experiencing stiffness or subtle behavioral shifts.',
    illustration: 'senior',
  },
  {
    slug: 'emergency-veterinary-care',
    indexNumber: '08',
    title: 'Emergency Veterinary Care',
    shortTag: '24/7 Critical Triage',
    summary:
      'Immediate stabilization, oxygen therapy, trauma wound care, and continuous ICU monitoring when every minute matters.',
    clinicalFocus:
      'Rapid triage assessment within minutes of arrival, bedside point-of-care ultrasound (POCUS), and transparent stabilization updates.',
    duration: 'Immediate triage',
    equipment: ['Flow-By & Cage Oxygenation', 'Point-of-Care Lactate & Blood Gas', 'Digital Telemetry ICU', 'Fluid Infusion Pumps'],
    whatToExpect: [
      'Call our triage line ahead of arrival so our surgical and ICU team prepares an oxygen bay.',
      'Immediate stabilization of airway, breathing, and circulation before administrative paperwork.',
      'Dedicated liaison updates during hospitalization and transfer coordination if needed.',
    ],
    idealFor: 'Respiratory distress, toxin ingestion, acute trauma, seizures, bloat, or sudden collapse.',
    illustration: 'emergency',
  },
  {
    slug: 'routine-health-checkups',
    indexNumber: '09',
    title: 'Routine Health Check-ups',
    shortTag: 'Annual & Bi-Annual Screening',
    summary:
      'Baseline wellness examinations designed to establish healthy physiological benchmarks across every life stage.',
    clinicalFocus:
      'Early detection through consistent longitudinal records—comparing weight trends, dental grades, cardiac murmurs, and lab values over time.',
    duration: '35 minutes',
    equipment: ['Digital Calibrated Scales', 'Longitudinal Medical Charting', 'Fecal & Heartworm Screening'],
    whatToExpect: [
      'Thorough coat, ear, heart, lung, abdominal, and orthopedic assessment.',
      'Preventive blood and parasite screening personalized to your pet’s age bracket.',
      'Actionable seasonal care roadmap for the year ahead.',
    ],
    idealFor: 'Healthy adult dogs and cats maintaining peak vitality through consistent annual monitoring.',
    illustration: 'checkup',
  },
];

export const VETERINARIANS: VeterinarianProfile[] = [
  {
    slug: 'dr-clara-vance',
    name: 'Dr. Clara Vance',
    credentials: 'DVM',
    role: 'Medical Director & Internal Medicine Lead',
    specialization: 'Small Animal Internal Medicine & Endocrine Disorders',
    experienceYears: '12 years clinical experience',
    languages: ['English', 'French'],
    shortBio:
      'Leads hospital-wide medical protocols with a focus on feline internal medicine, complex endocrine diagnostics, and calm, transparent client communication.',
    fullBio: [
      'Dr. Clara Vance founded the clinical philosophy at Kestrel Veterinary Hospital around one simple standard: advanced diagnostic clarity delivered in an unhurried, quiet environment.',
      'With twelve years in small animal internal medicine and hospital leadership, her clinical focus encompasses autoimmune conditions, chronic gastrointestinal disorders, feline renal health, and multimodal senior pain management.',
      'Pet parents consistently note her knack for translating complex blood panels and ultrasound findings into clear, reassuring decisions made in true partnership.',
    ],
    clinicalInterests: [
      'Feline Renal & Thyroid Management',
      'Immune-Mediated Disease',
      'Abdominal Ultrasonography',
      'Low-Stress Clinical Protocols',
    ],
    educationSummary: 'Doctor of Veterinary Medicine (DVM), University of California, Davis',
    consultationDays: 'Monday, Tuesday, Thursday, Friday',
    imageUrl: CLINIC_IMAGES.doctorClara,
    portraitTone: 'sage',
  },
  {
    slug: 'dr-julian-mitchell',
    name: 'Dr. Julian Mitchell',
    credentials: 'DVM',
    role: 'Lead Veterinary Surgeon',
    specialization: 'Soft-Tissue Surgery & Orthopedic Stabilization',
    experienceYears: '14 years clinical experience',
    languages: ['English', 'Spanish'],
    shortBio:
      'Directs the Kestrel surgical theatre, specializing in minimally invasive soft-tissue procedures, fracture stabilization, and multimodal peri-operative analgesia.',
    fullBio: [
      'Dr. Julian Mitchell brings fourteen years of dedicated surgical experience across soft-tissue reconstruction, oncologic mass resection, and orthopedic joint stabilization.',
      'At Kestrel, he designed the positive-pressure surgical suite workflow to eliminate unnecessary delays between pre-anesthetic screening, surgical execution, and warmth-supported recovery.',
      'Every surgical patient under Dr. Mitchell’s care receives individualized regional nerve blocks and continuous capnography monitoring to prioritize safety and comfort.',
    ],
    clinicalInterests: [
      'Minimally Invasive Laparoscopy',
      'Cranial Cruciate Stabilization',
      'Oncologic Soft-Tissue Resection',
      'Regional Anesthesia & Analgesia',
    ],
    educationSummary: 'Doctor of Veterinary Medicine (DVM), Colorado State University',
    consultationDays: 'Monday, Wednesday, Thursday, Saturday',
    imageUrl: CLINIC_IMAGES.doctorJulian,
    portraitTone: 'teal',
  },
  {
    slug: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    credentials: 'BVSc, MVSc',
    role: 'Preventive Care & Veterinary Dentistry Lead',
    specialization: 'Oral Surgery, Periodontics & Clinical Nutrition',
    experienceYears: '9 years clinical experience',
    languages: ['English', 'Hindi', 'Malayalam'],
    shortBio:
      'Champions preventive longevity through high-resolution dental radiography, pain-free oral surgery, and evidence-based nutritional formulation.',
    fullBio: [
      'Dr. Priya Nair oversees Kestrel’s preventive wellness, dental surgery, and clinical nutrition programs.',
      'Having completed postgraduate clinical training in veterinary clinical medicine, she focuses heavily on uncovering silent oral pain—particularly feline tooth resorption and early periodontal disease—using full-mouth digital dental X-rays.',
      'She also works closely with families managing canine food allergies, weight optimization, and therapeutic renal diets.',
    ],
    clinicalInterests: [
      'Full-Mouth Dental Radiography',
      'Feline Stomatitis & Oral Comfort',
      'Therapeutic Clinical Nutrition',
      'Targeted Vaccination Titers',
    ],
    educationSummary: 'Bachelor & Master of Veterinary Science (BVSc, MVSc)',
    consultationDays: 'Tuesday, Wednesday, Friday, Saturday',
    portraitTone: 'aqua',
  },
  {
    slug: 'dr-henrik-lindqvist',
    name: 'Dr. Henrik Lindqvist',
    credentials: 'DVM',
    role: 'Diagnostic Imaging & Emergency Triage Clinician',
    specialization: 'Critical Triage, Point-of-Care Ultrasound & Cardiology Screening',
    experienceYears: '10 years clinical experience',
    languages: ['English', 'Swedish'],
    shortBio:
      'Leads acute triage stabilization and bedside diagnostic imaging, guiding families calmly through urgent medical moments.',
    fullBio: [
      'Dr. Henrik Lindqvist directs rapid emergency stabilization and bedside imaging at Kestrel Veterinary Hospital.',
      'His calm, methodical presence in acute care situations ensures pets arriving with respiratory distress, trauma, or sudden toxin exposure receive immediate oxygenation and point-of-care ultrasound assessment without delay.',
      'He collaborates seamlessly with our surgical and internal medicine teams so urgent patients never face fragmented care.',
    ],
    clinicalInterests: [
      'Point-of-Care Emergency Ultrasound',
      'Acute Respiratory Stabilization',
      'Echocardiographic Screening',
      'Toxicology & Intensive Monitoring',
    ],
    educationSummary: 'Doctor of Veterinary Medicine (DVM), Cornell University',
    consultationDays: 'Thursday, Friday, Saturday, Sunday',
    portraitTone: 'sand',
  },
];

export const FACILITY_SPACES: FacilitySpace[] = [
  {
    id: 'consultation-suites',
    index: '01',
    name: 'Acoustic Consultation Suites',
    zone: 'Primary Care Wing',
    description:
      'Six sound-insulated examination rooms engineered with non-slip warm oak floors, recessed lighting, and separate canine and feline scent pathways.',
    clinicalSpecs: ['Separate Feline & Canine Suites', 'Warming Examination Tables', 'Natural Daylight Diffusers'],
    imageUrl: CLINIC_IMAGES.aboutVetExam,
    accentTone: 'sage',
  },
  {
    id: 'surgical-theatre',
    index: '02',
    name: 'Sterile Surgical Theatre',
    zone: 'Surgical Core',
    description:
      'Positive-pressure ventilation with HEPA filtration, surgical LED shadowless booms, and dedicated anesthesia induction bays.',
    clinicalSpecs: ['HEPA Positive-Pressure Airflow', 'Multiparameter Capnography', 'Dedicated Scrub & Sterilization Core'],
    imageUrl: CLINIC_IMAGES.surgerySuite,
    accentTone: 'teal',
  },
  {
    id: 'diagnostic-imaging',
    index: '03',
    name: 'Diagnostic Imaging & Ultrasound',
    zone: 'Diagnostic Wing',
    description:
      'Low-dose digital radiography and high-frequency ultrasound enabling non-invasive cardiac and abdominal evaluations in real time.',
    clinicalSpecs: ['Low-Dose Digital X-Ray', 'Doppler Echocardiography', 'Intraoral Dental Radiography'],
    accentTone: 'aqua',
  },
  {
    id: 'in-house-lab',
    index: '04',
    name: 'In-House Reference Laboratory',
    zone: 'Diagnostic Wing',
    description:
      'Automated hematology, serum chemistry, coagulation profiles, and digital microscopy delivering actionable blood results within 20 minutes.',
    clinicalSpecs: ['20-Minute Blood Chemistry', 'Electrolyte & Blood Gas Analysis', 'Digital Cytology Microscopy'],
    accentTone: 'butter',
  },
  {
    id: 'recovery-wards',
    index: '05',
    name: 'Quiet Recovery & Oxygen Wards',
    zone: 'Inpatient Sanctuary',
    description:
      'Thermally regulated glass-fronted recovery suites with direct nurse sightlines, oxygen piping, and acoustic dampeners.',
    clinicalSpecs: ['Dedicated Canine & Feline Wards', 'Heated Floor Recovery Bays', 'Continuous Telemetry Monitoring'],
    accentTone: 'teal',
  },
  {
    id: 'waiting-sanctuary',
    index: '06',
    name: 'Separated Waiting Sanctuaries',
    zone: 'Hospital Atrium',
    description:
      'Curved architectural alcoves with elevated cat-carrier perches, indoor botanicals, and calm check-in stations that reduce pre-exam stress.',
    clinicalSpecs: ['Elevated Feline Alcoves', 'Pheromone-Diffused Air', 'Private Bereavement & Quiet Room'],
    imageUrl: CLINIC_IMAGES.heroDogCat,
    accentTone: 'sage',
  },
];

export const HEALTHCARE_JOURNEY: JourneyStep[] = [
  {
    step: '01',
    title: 'Schedule Your Visit',
    subtitle: 'Effortless Triage & Booking',
    description:
      'Reserve a routine, surgical, or urgent consultation online or via direct WhatsApp triage. Share medical history digitally before arrival.',
    detailNote: 'Pre-visit questionnaire minimizes waiting room time.',
  },
  {
    step: '02',
    title: 'Meet Your Veterinarian',
    subtitle: 'Calm Species-Separated Arrival',
    description:
      'Check directly into a quiet canine or feline suite. Your dedicated doctor reviews your pet’s baseline habits before touching a stethoscope.',
    detailNote: 'Zero rushed exams—40 minutes reserved per primary visit.',
  },
  {
    step: '03',
    title: 'Consultation & Diagnosis',
    subtitle: 'Same-Visit Laboratory Clarity',
    description:
      'If imaging or bloodwork is needed, our in-house diagnostic wing processes labs in 20 minutes while you review images alongside your clinician.',
    detailNote: 'Clear diagnostic options and itemized estimates upfront.',
  },
  {
    step: '04',
    title: 'Personalized Treatment',
    subtitle: 'Hospital-Grade Precision',
    description:
      'Whether preventive care, targeted nutrition, or sterile surgery, treatment is calibrated to your pet’s age, temperament, and medical profile.',
    detailNote: 'Multimodal pain management and dedicated nurse care.',
  },
  {
    step: '05',
    title: 'Follow-up & Wellness',
    subtitle: 'Continuous Care Partnership',
    description:
      'Receive written home care instructions, direct clinician check-ins after procedures, and proactive seasonal wellness reminders.',
    detailNote: 'Direct clinician portal notes and post-op phone follow-up.',
  },
];

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: 'story-milo',
    petName: 'Milo',
    species: '9-Year-Old Golden Retriever',
    guardianName: 'Hannah & David Morales',
    department: 'Orthopedic & Senior Mobility Care',
    outcomeSummary: 'Returned to comfortable 30-minute morning walks within 6 weeks.',
    story:
      'When Milo began hesitating at our porch stairs, we worried surgery was the only option. Dr. Vance walked us through his digital hip radiographs frame by frame and built a tailored mobility and weight plan that gave Milo his joyful stride back without rushing into invasive procedures.',
    attendingDoctor: 'Dr. Clara Vance, DVM',
  },
  {
    id: 'story-cleo',
    petName: 'Cleo',
    species: '6-Year-Old Russian Blue',
    guardianName: 'Simone Takahashi',
    department: 'Feline Dentistry & Oral Surgery',
    outcomeSummary: 'Resolved silent dental pain detected on intraoral X-rays.',
    story:
      'Cleo never stopped eating, so I had no idea she was hiding two resorptive root lesions. Having a separate feline entrance meant she stayed calm, and Dr. Nair’s post-dental recovery plan had Cleo purring and playing again the very next evening.',
    attendingDoctor: 'Dr. Priya Nair, BVSc, MVSc',
  },
  {
    id: 'story-barnaby',
    petName: 'Barnaby',
    species: '4-Year-Old Border Terrier',
    guardianName: 'Arthur Pendelton',
    department: 'Soft-Tissue Surgery',
    outcomeSummary: 'Full recovery following emergency abdominal foreign-body retrieval.',
    story:
      'Barnaby swallowed a dense rubber toy fragment on a Sunday afternoon. Dr. Lindqvist performed an ultrasound within fifteen minutes of arrival, and Dr. Mitchell called me personally the moment Barnaby woke up comfortably in the heated recovery bay.',
    attendingDoctor: 'Dr. Julian Mitchell, DVM',
  },
  {
    id: 'story-juniper',
    petName: 'Juniper',
    species: '11-Year-Old Domestic Shorthair',
    guardianName: 'Elena & Marcus Chen',
    department: 'Internal Medicine & Nutrition',
    outcomeSummary: 'Stabilized early-stage renal markers over 8 months of tailored dietetics.',
    story:
      'What sets Kestrel apart is how thoroughly they explain the why behind every lab number. With a gentle diet transition and twice-yearly blood pressure checks, Juniper’s kidney values have stayed remarkably steady.',
    attendingDoctor: 'Dr. Clara Vance, DVM',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'understanding-senior-dog-joint-comfort',
    title: 'Recognizing Subtle Mobility Shifts Before Arthritis Limits Daily Joy',
    category: 'Senior Pet Care',
    authorName: 'Dr. Clara Vance',
    authorCredentials: 'DVM · Medical Director',
    publishedDate: 'November 12, 2026',
    readTime: '5 min read',
    excerpt:
      'Dogs rarely limp at the start of osteoarthritis. Learn the quiet behavioral signals—from slower morning stretches to stair hesitation—that guide early intervention.',
    bodyParagraphs: [
      'Most guardians expect joint discomfort to announce itself with an obvious limp. In clinical practice, however, dogs are remarkably adept at redistributing weight across limbs long before a classic lameness appears.',
      'Early signs often look like mild behavioral changes: pausing at the bottom of stairs, taking longer to settle onto a bed, lagging behind during the final third of a familiar walk, or licking consistently over a carpal or stifle joint.',
      'At Kestrel Veterinary Hospital, our senior wellness check-ups pair standardized orthopedic palpation with low-dose digital radiography when needed. By intervening early with body-condition calibration, targeted joint therapies, and home traction adjustments, we protect muscle mass and preserve comfortable movement for years.',
    ],
    keyTakeaways: [
      'Schedule bi-annual mobility and bloodwork screenings once dogs reach 7 years (5 years for giant breeds).',
      'Keeping lean body condition reduces mechanical joint load more effectively than any single supplement.',
      'Video recording your dog walking at home helps your veterinarian evaluate gait patterns without exam-room adrenaline.',
    ],
    imageUrl: CLINIC_IMAGES.aboutVetExam,
  },
  {
    slug: 'why-intraoral-dental-radiographs-matter-for-cats',
    title: 'Beneath the Gumline: Why Full-Mouth Dental X-Rays Are Essential for Cats',
    category: 'Cat Health',
    authorName: 'Dr. Priya Nair',
    authorCredentials: 'BVSc, MVSc · Dentistry Lead',
    publishedDate: 'November 04, 2026',
    readTime: '6 min read',
    excerpt:
      'More than half of feline tooth pathology occurs entirely below the visible gumline. Here is how modern intraoral imaging prevents hidden chronic pain.',
    bodyParagraphs: [
      'Cats instinctively mask oral discomfort and frequently continue eating kibble even when severe tooth root resorption is present. A quick visual glance during a wellness exam only reveals the tooth crown—roughly 40% of the total tooth structure.',
      'Feline odontoclastic resorptive lesions (FORLs) erode dentin beneath the gingiva, exposing sensitive pulp cavities while appearing deceptively intact on the surface. Without intraoral digital radiography, painful roots can easily be missed.',
      'Every dental procedure at Kestrel includes full-mouth digital X-rays, regional nerve blocks for comfort, and gentle recovery monitoring inside our feline-only ward.',
    ],
    keyTakeaways: [
      'Watch for subtle signs: dropping food, chewing on one side, or sudden reluctance toward facial grooming.',
      'Non-anesthetic scaling only polishes visible enamel and cannot diagnose or treat painful root pathology.',
      'Annual oral grading helps time cleanings before bone loss occurs.',
    ],
    imageUrl: CLINIC_IMAGES.heroDogCat,
  },
  {
    slug: 'targeted-vaccination-and-antibody-titers',
    title: 'Calibrated Immunity: Balancing Core Vaccines and Antibody Titer Testing',
    category: 'Vaccination',
    authorName: 'Dr. Clara Vance',
    authorCredentials: 'DVM · Medical Director',
    publishedDate: 'October 26, 2026',
    readTime: '4 min read',
    excerpt:
      'Modern preventive veterinary medicine moves away from one-size-fits-all annual injections toward personalized immunity profiles.',
    bodyParagraphs: [
      'Immunizing puppies and kittens builds foundational protection against life-threatening viral diseases such as parvovirus, distemper, and panleukopenia. Once adult immunity matures, however, lifestyle exposure varies widely between pets.',
      'A city apartment cat faces a vastly different infectious risk profile than a sporting retriever swimming in Pacific Northwest lakes. Rather than administering identical annual boosters blindly, our clinicians evaluate regional exposure and offer in-house antibody titer testing where clinically appropriate.',
      'This calibrated approach preserves rock-solid protection while honoring individual patient sensitivities.',
    ],
    keyTakeaways: [
      'Core vaccines remain vital for every puppy and kitten series.',
      'Leptospirosis and Bordetella recommendations depend on trail, water, and boarding exposure.',
      'Discuss antibody titers with your veterinarian for senior pets or patients with prior vaccine sensitivities.',
    ],
  },
  {
    slug: 'preparing-your-pet-for-modern-anesthesia',
    title: 'Inside the Surgical Suite: How Modern Anesthesia Prioritizes Safety',
    category: 'Veterinary Advice',
    authorName: 'Dr. Julian Mitchell',
    authorCredentials: 'DVM · Lead Surgeon',
    publishedDate: 'October 18, 2026',
    readTime: '5 min read',
    excerpt:
      'Understanding pre-anesthetic blood panels, continuous capnography, and dedicated 1-to-1 nursing before your pet’s procedure.',
    bodyParagraphs: [
      'Hearing that your dog or cat requires anesthesia naturally raises questions. Modern veterinary surgery looks dramatically different than it did a decade ago, mirroring human hospital safety standards.',
      'Before any anesthetic induction at Kestrel, we verify hepatic and renal clearance via same-morning blood chemistry, place an intravenous catheter for continuous fluid support, and calculate multi-agent protocols tailored to age and breed.',
      'Throughout surgery, a dedicated veterinary nurse tracks end-tidal CO2, ECG waveforms, blood pressure, and core body temperature while active warming blankets prevent post-operative hypothermia.',
    ],
    keyTakeaways: [
      'Pre-surgical fasting guidelines protect airway safety—water is typically permitted until early morning.',
      'Regional nerve blocks reduce systemic anesthetic depth and keep recovery calm.',
      'Age alone is not a disease; individualized screening guides safe surgical care for seniors.',
    ],
    imageUrl: CLINIC_IMAGES.surgerySuite,
  },
  {
    slug: 'evidence-based-canine-nutrition-allergies',
    title: 'Decoding Pet Food Labels & Managing Chronic Dietary Sensitivities',
    category: 'Pet Nutrition',
    authorName: 'Dr. Priya Nair',
    authorCredentials: 'BVSc, MVSc · Dentistry & Nutrition',
    publishedDate: 'October 09, 2026',
    readTime: '7 min read',
    excerpt:
      'Why true food allergies are almost always triggered by protein sources rather than grains—and how structured elimination trials bring clarity.',
    bodyParagraphs: [
      'Over-the-counter pet food marketing often emphasizes grain-free claims, yet clinical dermatology studies show that canine and feline food allergies are overwhelmingly driven by common proteins like beef, dairy, or chicken.',
      'When chronic ear infections, paw licking, or intermittent soft stools persist, rotating random store-bought bags rarely solves the puzzle because shared manufacturing lines introduce trace proteins.',
      'Our nutrition consultations design strict 8-to-12-week hydrolyzed or novel-protein elimination trials paired with exact daily gram measurements so your pet receives complete micronutrient balance.',
    ],
    keyTakeaways: [
      'Look for AAFCO nutritional adequacy statements backed by feeding trials rather than marketing buzzwords.',
      'Treat calories should represent under 10% of daily caloric intake—especially during allergy trials.',
      'Measure meals by weight in grams rather than approximate scoops.',
    ],
  },
  {
    slug: 'recognizing-urgent-triage-symptoms-at-home',
    title: 'When Every Minute Counts: Five Symptoms That Warrant Immediate Triage',
    category: 'Common Pet Health Conditions',
    authorName: 'Dr. Henrik Lindqvist',
    authorCredentials: 'DVM · Emergency & Imaging',
    publishedDate: 'September 29, 2026',
    readTime: '4 min read',
    excerpt:
      'Distinguishing watchful waiting from urgent veterinary intervention for abdominal distension, breathing effort, and sudden toxin exposure.',
    bodyParagraphs: [
      'Knowing whether a sudden symptom can wait until morning or requires immediate hospital stabilization removes precious hesitation during stressful moments.',
      'Seek immediate triage if your dog or cat exhibits rapid open-mouth breathing at rest, unproductive retching with a tightening abdomen, pale or white gums, sudden inability to walk, or suspected ingestion of lilies, grapes, xylitol, or human medications.',
      'Calling our 24/7 triage line while en route allows our ICU nurses to prepare oxygen and point-of-care diagnostics before your car reaches our entrance.',
    ],
    keyTakeaways: [
      'Even tiny amounts of lily pollen or petals can cause acute kidney failure in cats.',
      'Resting respiratory rates consistently above 35 breaths per minute merit prompt evaluation.',
      'Never induce vomiting at home without direct veterinary guidance.',
    ],
  },
  {
    slug: 'feline-stress-free-hospital-visits',
    title: 'Designing Fear-Free Visits: How Carrier Preparation Changes Everything',
    category: 'Preventive Healthcare',
    authorName: 'Dr. Clara Vance',
    authorCredentials: 'DVM · Medical Director',
    publishedDate: 'September 14, 2026',
    readTime: '5 min read',
    excerpt:
      'Practical steps starting three days before your appointment to help cats and sensitive dogs feel safe from driveway to exam table.',
    bodyParagraphs: [
      'A veterinary exam actually begins in your living room. When a carrier only appears five minutes before a car ride, cats quickly associate its sight with sudden displacement.',
      'Leaving a top-opening hard carrier open in a sunlit corner with familiar bedding turns it into a neutral resting nook. Pairing carrier exploration with warm towels and feline facial pheromone spray markedly lowers heart rate upon arrival.',
      'Inside Kestrel, our separated feline lounge elevates carriers off floor level so cats never come face-to-face with curious dogs.',
    ],
    keyTakeaways: [
      'Choose hard-sided carriers with removable top halves so gentle exams can start right inside the base.',
      'Drape a light breathable blanket over the carrier during transit to soften visual overstimulation.',
      'Ask our team about pre-visit gentle anxiolytics for noise-sensitive or anxious patients.',
    ],
  },
  {
    slug: 'annual-baseline-bloodwork-in-healthy-dogs',
    title: 'The Quiet Power of Healthy Baseline Bloodwork for Adult Dogs',
    category: 'Dog Health',
    authorName: 'Dr. Henrik Lindqvist',
    authorCredentials: 'DVM · Emergency & Imaging',
    publishedDate: 'August 30, 2026',
    readTime: '5 min read',
    excerpt:
      'Why recording your dog’s personal normal lab values at age three makes diagnosing illness at age nine remarkably faster and more accurate.',
    bodyParagraphs: [
      'Laboratory reference intervals cover a broad healthy population—but an individual dog’s optimal kidney or liver enzyme level often sits within a much narrower personal window.',
      'Without an annual baseline taken when your dog feels completely well, a mildly elevated value years later looks ambiguous. With longitudinal records on file, even a subtle upward trend inside the normal range signals an early shift worth investigating.',
      'Our in-house laboratory delivers complete hematology and organ chemistry panels during your routine check-up so we can review trends together immediately.',
    ],
    keyTakeaways: [
      'Baseline chemistry panels establish your dog’s unique physiological fingerprint.',
      'Early kidney markers like SDMA detect functional changes months before outward thirst increases.',
      'Pair annual bloodwork with urine specific gravity for complete renal context.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Appointments',
    question: 'How long is a standard veterinary consultation at Kestrel?',
    answer:
      'We reserve a full 40 minutes for standard consultations and 45 minutes for senior wellness exams. This allows unhurried physical assessment, calm acclimation for sensitive pets, and ample time to answer all of your questions.',
  },
  {
    id: 'faq-2',
    category: 'Appointments',
    question: 'Do you separate dogs and cats in the waiting area and wards?',
    answer:
      'Yes. Cats and dogs have separate arrival seating alcoves, acoustic-insulated examination suites, and dedicated inpatient recovery wards so feline patients are never exposed to barking or canine scents.',
  },
  {
    id: 'faq-3',
    category: 'Emergency Care',
    question: 'What should I do if my pet has an after-hours emergency?',
    answer:
      'Call our 24/7 Emergency Triage Line at (503) 555-0199 immediately. A triage clinician will guide safe transport steps and prepare an oxygen and stabilization bay before you arrive.',
  },
  {
    id: 'faq-4',
    category: 'Surgery & Safety',
    question: 'What safety measures are taken before and during pet surgery?',
    answer:
      'Every surgical patient undergoes same-morning pre-anesthetic blood chemistry screening, IV catheter placement, continuous multiparameter monitoring (ECG, capnography, blood pressure, temperature), and 1-to-1 nursing supervision through recovery.',
  },
  {
    id: 'faq-5',
    category: 'Diagnostics',
    question: 'How quickly do I receive laboratory and imaging results?',
    answer:
      'Our in-house diagnostic laboratory processes complete blood counts, organ chemistry panels, and urinalysis within 20 minutes. Digital radiographs and ultrasound evaluations are reviewed with you during the same visit.',
  },
  {
    id: 'faq-6',
    category: 'Wellness',
    question: 'Do you provide transparent cost estimates prior to treatment?',
    answer:
      'Always. After your consultation, your veterinarian presents an itemized written treatment and diagnostic plan so you can make informed, unpressured decisions before any procedure proceeds.',
  },
  {
    id: 'faq-7',
    category: 'Wellness',
    question: 'Can I transfer medical records from my previous veterinary clinic?',
    answer:
      'Yes. Once you schedule your visit, our care coordination team contacts your previous clinic directly with your consent to obtain prior vaccination records, lab trends, and imaging.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Hospital Atrium & Travertine Reception',
    category: 'Architecture',
    caption: 'Warm acoustic plaster, natural oak seating, and calm daylight welcoming companions without clinical overwhelm.',
    imageUrl: CLINIC_IMAGES.heroDogCat,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Primary Consultation Suite',
    category: 'Clinical Care',
    caption: 'Unhurried physical examinations inside sunlit suites designed for low-stress handling.',
    imageUrl: CLINIC_IMAGES.aboutVetExam,
    aspect: 'portrait',
  },
  {
    id: 'gal-3',
    title: 'Sterile Surgical & Imaging Core',
    category: 'Diagnostics',
    caption: 'Positive-pressure surgical theatre equipped with digital radiography and multiparameter telemetry.',
    imageUrl: CLINIC_IMAGES.surgerySuite,
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    title: 'Sculptural Companion Relief',
    category: 'Architecture',
    caption: 'Custom ceramic and travertine bas-relief celebrating the bond between human medicine and animal care.',
    imageUrl: CLINIC_IMAGES.sculpturalRelief,
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Medical Leadership Consultation',
    category: 'Clinical Care',
    caption: 'Collaborative case rounds led by Dr. Clara Vance and our multidisciplinary hospital team.',
    imageUrl: CLINIC_IMAGES.doctorClara,
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    title: 'Surgical Team Preparation',
    category: 'Diagnostics',
    caption: 'Pre-operative diagnostic review and precision surgical readiness led by Dr. Julian Mitchell.',
    imageUrl: CLINIC_IMAGES.doctorJulian,
    aspect: 'portrait',
  },
];

export const COLOR_PALETTE_OPTIONS = [
  {
    name: 'Active Identity: Deep Ocean & Botanical Clay',
    recommended: true,
    swatches: [
      { label: 'Primary', hex: '#123F46', name: 'Deep Ocean Teal' },
      { label: 'Secondary', hex: '#B9CEB9', name: 'Soft Sage' },
      { label: 'Canvas', hex: '#F8F7F1', name: 'Warm Cloud White' },
      { label: 'Accent', hex: '#E58D76', name: 'Coral Clay' },
    ],
    rationale: 'Balances authoritative hospital precision with warm botanical calm.',
  },
  {
    name: 'Option 02: Nordic Slate & Eucalyptus Amber',
    recommended: false,
    swatches: [
      { label: 'Primary', hex: '#1E2D3B', name: 'Nordic Slate Navy' },
      { label: 'Secondary', hex: '#C7D8D1', name: 'Mist Eucalyptus' },
      { label: 'Canvas', hex: '#FAF9F5', name: 'Alabaster Linen' },
      { label: 'Accent', hex: '#D98A4E', name: 'Burnished Amber' },
    ],
    rationale: 'Suited for multi-specialty surgical referral hospitals seeking crisp European minimalism.',
  },
  {
    name: 'Option 03: Forest Canopy & Mineral Blush',
    recommended: false,
    swatches: [
      { label: 'Primary', hex: '#18362B', name: 'Evergreen Pine' },
      { label: 'Secondary', hex: '#D8DFC8', name: 'Lichen Moss' },
      { label: 'Canvas', hex: '#F7F6F0', name: 'Chalk Stone' },
      { label: 'Accent', hex: '#D67D6B', name: 'Terracotta Blush' },
    ],
    rationale: 'Rooted in nature-first integrative wellness, rehabilitation, and holistic longevity care.',
  },
  {
    name: 'Option 04: Midnight Cobalt & Warm Limestone',
    recommended: false,
    swatches: [
      { label: 'Primary', hex: '#152A47', name: 'Clinical Cobalt' },
      { label: 'Secondary', hex: '#CBD6E2', name: 'Glacier Mist' },
      { label: 'Canvas', hex: '#FBFBF8', name: 'Porcelain White' },
      { label: 'Accent', hex: '#C96A5B', name: 'Warm Copper' },
    ],
    rationale: 'Ideal for 24/7 critical care and diagnostic imaging centres emphasizing clinical clarity.',
  },
];
