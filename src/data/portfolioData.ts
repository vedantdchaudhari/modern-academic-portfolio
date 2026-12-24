import {
  Achievement,
  Certification,
  ContactProfile,
  Course,
  Education,
  Experience,
  NavSectionItem,
  ProfessorProfile,
  Project,
  Publication,
  PublicationCategory,
  ResearchPillar,
} from '../types/portfolio';

export const ASSETS = {
  heroFrame: '/src/assets/images/hero_editorial_frame_1798050764557.jpg',
  profileDesk: '/src/assets/images/profile_study_desk_1798050765950.jpg',
  researchAtrium: '/src/assets/images/research_architectural_light_1798050766056.jpg',
  teachingHall: '/src/assets/images/teaching_seminar_hall_1798050765651.jpg',
  certificateDetail: '/src/assets/images/achievement_certificate_detail_1798050764634.jpg',
  projectArchive: '/src/assets/images/project_archival_index_1798052185272.jpg',
  projectOptical: '/src/assets/images/project_optical_model_1798052184443.jpg',
  projectLibrary: '/src/assets/images/project_library_stacks_1798052186199.jpg',
} as const;

export const NAV_SECTIONS: NavSectionItem[] = [
  { id: 'home', index: '01', label: 'Home' },
  { id: 'about', index: '02', label: 'About' },
  { id: 'experience', index: '03', label: 'Experience' },
  { id: 'education', index: '04', label: 'Education' },
  { id: 'teaching', index: '05', label: 'Teaching' },
  { id: 'research', index: '06', label: 'Research' },
  { id: 'publications', index: '07', label: 'Publications' },
  { id: 'projects', index: '08', label: 'Projects' },
  { id: 'achievements', index: '09', label: 'Achievements' },
  { id: 'certifications', index: '10', label: 'Certifications' },
  { id: 'contact', index: '11', label: 'Contact' },
];

export const PROFESSOR_PROFILE: ProfessorProfile = {
  monogram: 'AM',
  brandTitle: 'Academic Monograph',
  editionLabel: 'Design Concept II · Editorial Prototype',
  namePlaceholder: '[Professor Full Name]',
  designationPlaceholder: '[Academic Designation & Chair Title]',
  affiliationPlaceholder: '[Department Name] · [University / Institution Placeholder]',
  missionStatement:
    'Placeholder for an authoritative academic mission statement articulating scholarly inquiry, pedagogical rigor, and institutional stewardship across teaching and collaborative research.',
  portraitCaption: '[Portrait Placeholder — 3:4 Editorial Frame]',
  statBadges: [
    { label: 'Tenure', value: '[XX+ Yrs]' },
    { label: 'Works', value: '[XX+ Papers]' },
    { label: 'Guidance', value: '[XX Scholars]' },
  ],
  biography: [
    'This magazine-style editorial biography accommodates a formal academic narrative covering foundational appointments, interdisciplinary inquiry, and leadership within scholarly committees. Every sentence is paced for effortless institutional reading across light and dark editions.',
    'A secondary paragraph may summarize editorial board participation, visiting fellowships, curriculum innovation, and doctoral supervision. Replace all bracketed placeholders in portfolioData.ts with approved records without altering layout or typography.',
  ],
  philosophyQuote:
    '“[Placeholder for an enduring academic philosophy quote expressing intellectual rigor, clarity in mentorship, and civic value of scholarship.]”',
  philosophySource: '[Academic Philosophy Statement — Editable Placeholder]',
  careerOverview: [
    { label: 'Current Appointment', value: '[Title & Faculty Rank]' },
    { label: 'Academic Unit', value: '[Department / Research School]' },
    { label: 'Location', value: '[Campus, City, Country]' },
    { label: 'Editorial Service', value: '[Journal & Committee Roles]' },
  ],
  coreExpertise: [
    '[Core Expertise I]',
    '[Core Expertise II]',
    '[Core Expertise III]',
    '[Methodological Focus]',
    '[Interdisciplinary Study]',
    '[Curriculum Architecture]',
    '[Policy Advisory]',
  ],
  specializations: [
    {
      index: 'I',
      title: '[Primary Specialization]',
      description: '[Brief neutral note outlining theoretical scope and foundational discipline.]',
    },
    {
      index: 'II',
      title: '[Secondary Specialization]',
      description: '[Brief neutral note outlining applied methodology or archival framework.]',
    },
    {
      index: 'III',
      title: '[Emerging Inquiry Area]',
      description: '[Brief neutral note outlining collaborative or cross-faculty direction.]',
    },
  ],
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-01',
    institution: '[University / Institution Placeholder I]',
    designation: '[Senior Academic Designation Placeholder]',
    department: '[Department / Faculty Name]',
    duration: '[Year] — Present',
    location: '[City, Country]',
    responsibilities: [
      '[Departmental leadership, academic committee governance, and program direction placeholder.]',
      '[Supervision of graduate research cohorts, thesis committees, and curriculum standards placeholder.]',
    ],
    contributions: [
      '[Major institutional milestone, research center initiative, or syllabus transformation placeholder.]',
    ],
  },
  {
    id: 'exp-02',
    institution: '[University / Research Institute Placeholder II]',
    designation: '[Associate Academic Designation Placeholder]',
    department: '[School / Division Name]',
    duration: '[Year] — [Year]',
    location: '[City, Country]',
    responsibilities: [
      '[Coordination of externally funded scholarly projects and interdisciplinary workshops placeholder.]',
      '[Core undergraduate and postgraduate instruction across foundational courses placeholder.]',
    ],
    contributions: [
      '[Notable collaborative program, symposium series, or laboratory development placeholder.]',
    ],
  },
  {
    id: 'exp-03',
    institution: '[Academic Institution Placeholder III]',
    designation: '[Assistant / Visiting Faculty Placeholder]',
    department: '[Department / Division Name]',
    duration: '[Year] — [Year]',
    location: '[City, Country]',
    responsibilities: [
      '[Seminar instruction, academic advising, and peer-reviewed research dissemination placeholder.]',
    ],
    contributions: [
      '[Foundational teaching resource, open curriculum module, or symposium paper placeholder.]',
    ],
  },
];

export const EDUCATIONS: Education[] = [
  {
    id: 'edu-01',
    degree: '[Doctoral Degree Title Placeholder]',
    university: '[Awarding University Placeholder]',
    specialization: '[Specialization / Dissertation Area]',
    graduationYear: '[Year]',
    location: '[City, Country]',
    milestones: [
      '[Doctoral fellowship, dissertation distinction, or archival award placeholder.]',
      '[Primary research committee or international exchange milestone placeholder.]',
    ],
  },
  {
    id: 'edu-02',
    degree: '[Master’s / Postgraduate Degree Placeholder]',
    university: '[Awarding University Placeholder]',
    specialization: '[Primary Academic Concentration]',
    graduationYear: '[Year]',
    location: '[City, Country]',
    milestones: [
      '[Thesis honors, graduate scholarship, or academic medal placeholder.]',
    ],
  },
  {
    id: 'edu-03',
    degree: '[Bachelor’s / Undergraduate Degree Placeholder]',
    university: '[Awarding Institution Placeholder]',
    specialization: '[Foundational Discipline]',
    graduationYear: '[Year]',
    location: '[City, Country]',
    milestones: [
      '[Graduating distinction, capstone project recognition, or academic honor placeholder.]',
    ],
  },
];

export const TEACHING_OVERVIEW = {
  philosophy:
    'Placeholder for teaching philosophy summarizing how primary literature, analytical dialogue, and structured mentorship cultivate independent thinkers across undergraduate, postgraduate, and doctoral cohorts.',
  programs: ['[Undergraduate Program]', '[Postgraduate Program]', '[Doctoral Colloquium]', '[Executive / Continuing Seminar]'],
  methodologyNote:
    'Structured around seminar critique, reproducible documentation, guided inquiry, and iterative written feedback.',
};

export const COURSES: Course[] = [
  {
    id: 'crs-01',
    code: 'CRS-101',
    title: '[Foundational Core Subject Title]',
    category: 'Core',
    level: 'Undergraduate · Year I',
    semester: '[Autumn / Spring Term]',
    program: '[Degree Program Placeholder]',
    methodology: 'Structured lectures paired with guided reading tutorials, weekly analytical memos, and seminar discussion.',
    outcomes: [
      '[Outcome 1: Articulate foundational frameworks and canonical terminology.]',
      '[Outcome 2: Critically interpret primary source texts and structured case studies.]',
      '[Outcome 3: Compose clear, evidence-backed academic essays.]',
    ],
    description:
      'Editable course description summarizing foundational scope, prerequisite expectations, and assessment cadence.',
  },
  {
    id: 'crs-02',
    code: 'CRS-304',
    title: '[Applied Methodology & Analysis]',
    category: 'Applied',
    level: 'Upper Division · Year III',
    semester: '[Spring Term]',
    program: '[Degree Program Placeholder]',
    methodology: 'Workshop-based studio critique, collaborative investigation, and staged milestone reviews.',
    outcomes: [
      '[Outcome 1: Design structured inquiry plans with reproducible documentation.]',
      '[Outcome 2: Evaluate comparative methods and synthesize peer feedback.]',
      '[Outcome 3: Present coherent technical findings to academic audiences.]',
    ],
    description:
      'Editable course description detailing laboratory, studio, or computational seminar exercises.',
  },
  {
    id: 'crs-03',
    code: 'CRS-512',
    title: '[Graduate Research Seminar Title]',
    category: 'Graduate',
    level: 'Postgraduate · Level V',
    semester: '[Autumn Term]',
    program: '[Graduate Program Placeholder]',
    methodology: 'Close reading of contemporary literature, peer review simulation, and manuscript drafting clinics.',
    outcomes: [
      '[Outcome 1: Conduct systematic literature synthesis across emerging debates.]',
      '[Outcome 2: Formulate defensible original research proposals.]',
      '[Outcome 3: Produce conference-ready scholarly manuscripts.]',
    ],
    description:
      'Editable seminar overview outlining guest lectures, reading lists, and capstone paper expectations.',
  },
  {
    id: 'crs-04',
    code: 'CRS-608',
    title: '[Doctoral Colloquium & Synthesis]',
    category: 'Seminar',
    level: 'Doctoral · Research Track',
    semester: '[Annual Colloquium]',
    program: '[Doctoral Program Placeholder]',
    methodology: 'Roundtable dissertation defenses, interdisciplinary panels, and publication readiness coaching.',
    outcomes: [
      '[Outcome 1: Defend methodological choices before interdisciplinary committees.]',
      '[Outcome 2: Navigate scholarly peer review and editorial revisions.]',
      '[Outcome 3: Mentor junior researchers through structured feedback.]',
    ],
    description:
      'Editable colloquium summary covering research ethics, grant framing, and scholarly dissemination.',
  },
];

export const RESEARCH_OVERVIEW = {
  currentFocus:
    'Placeholder summarizing active annual research themes, multi-year inquiry programs, and open doctoral/postdoctoral collaboration slots.',
  interests: [
    '[Research Interest A]',
    '[Research Interest B]',
    '[Research Interest C]',
    '[Research Interest D]',
    '[Research Interest E]',
    '[Research Interest F]',
  ],
  collaborations: [
    '[Partner University Placeholder I]',
    '[Research Institute Placeholder II]',
    '[International Consortium Placeholder III]',
    '[Policy & Archival Network Placeholder IV]',
  ],
  labFocus: '[Laboratory / Research Unit Placeholder]',
  grantPlaceholder: '[Active Grant / Funding Agency Placeholder — Ref. XXXX-XX]',
};

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    id: 'rp-01',
    index: '01',
    title: '[Primary Research Pillar Title]',
    summary: '[Structured overview explaining core conceptual questions and long-horizon scholarly aims.]',
    focusAreas: ['[Focus Track 1A]', '[Focus Track 1B]', '[Focus Track 1C]'],
    grantPlaceholder: '[Funding Placeholder · Cycle YYYY]',
  },
  {
    id: 'rp-02',
    index: '02',
    title: '[Methodological & Empirical Pillar]',
    summary: '[Overview of archival, analytical, experimental, or computational instrumentation approaches.]',
    focusAreas: ['[Focus Track 2A]', '[Focus Track 2B]', '[Focus Track 2C]'],
    grantPlaceholder: '[Lab / Fellowship Placeholder · Cycle YYYY]',
  },
  {
    id: 'rp-03',
    index: '03',
    title: '[Collaborative & Policy Impact Pillar]',
    summary: '[Overview addressing translational scholarship, institutional governance, and public dissemination.]',
    focusAreas: ['[Focus Track 3A]', '[Focus Track 3B]', '[Focus Track 3C]'],
    grantPlaceholder: '[Consortium Placeholder · Cycle YYYY]',
  },
];

export const PUBLICATION_CATEGORIES: PublicationCategory[] = [
  'All',
  'Journals',
  'Conferences',
  'Books',
  'Book Chapters',
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-01',
    category: 'Journals',
    title: '[Journal Article Title Placeholder — Primary Empirical Study]',
    authors: '[Author A], [Author B], [Author C]',
    venue: '[Journal Title Placeholder], Vol. [XX], No. [X]',
    year: '2026',
    doi: '10.XXXX/journal.placeholder.2026.01',
    identifier: 'REF-JRN-01',
    abstractPreview:
      'Editable abstract preview summarizing the research objective, primary analytical framework, data corpus placeholder, and principal scholarly conclusion.',
    citationAPA: '[Author A, Author B, & Author C] (2026). [Journal Article Title Placeholder]. [Journal Title Placeholder], XX(X), pp–pp. https://doi.org/10.XXXX/journal.placeholder.2026.01',
    citationBibTeX: `@article{placeholder2026_01,\n  author  = {[Author A] and [Author B] and [Author C]},\n  title   = {[Journal Article Title Placeholder]},\n  journal = {[Journal Title Placeholder]},\n  year    = {2026},\n  doi     = {10.XXXX/journal.placeholder.2026.01}\n}`,
  },
  {
    id: 'pub-02',
    category: 'Conferences',
    title: '[Conference Paper Title Placeholder — International Symposium]',
    authors: '[Author A], [Author D]',
    venue: '[Proceedings of the Annual Conference Placeholder]',
    year: '2025',
    doi: '10.XXXX/conf.placeholder.2025.02',
    identifier: 'REF-CNF-02',
    abstractPreview:
      'Editable abstract preview describing the symposium submission, peer-review context, and methodological synthesis presented to international colleagues.',
    citationAPA: '[Author A & Author D] (2025). [Conference Paper Title Placeholder]. In [Proceedings Placeholder], pp–pp. https://doi.org/10.XXXX/conf.placeholder.2025.02',
    citationBibTeX: `@inproceedings{placeholder2025_02,\n  author    = {[Author A] and [Author D]},\n  title     = {[Conference Paper Title Placeholder]},\n  booktitle = {[Proceedings Placeholder]},\n  year      = {2025},\n  doi       = {10.XXXX/conf.placeholder.2025.02}\n}`,
  },
  {
    id: 'pub-03',
    category: 'Books',
    title: '[Monograph / Authored Book Title Placeholder — Scholarly Edition]',
    authors: '[Author A]',
    venue: '[Academic Press / University Publisher Placeholder]',
    year: '2024',
    doi: 'ISBN 978-X-XXXX-XXXX-0',
    identifier: 'REF-BOK-03',
    abstractPreview:
      'Editable synopsis outlining the structure, historical framing, chapter arc, and reference value of the authored academic monograph.',
    citationAPA: '[Author A] (2024). [Monograph / Authored Book Title Placeholder]. [Academic Press Placeholder]. ISBN 978-X-XXXX-XXXX-0',
    citationBibTeX: `@book{placeholder2024_03,\n  author    = {[Author A]},\n  title     = {[Monograph / Authored Book Title Placeholder]},\n  publisher = {[Academic Press Placeholder]},\n  year      = {2024},\n  isbn      = {978-X-XXXX-XXXX-0}\n}`,
  },
  {
    id: 'pub-04',
    category: 'Journals',
    title: '[Journal Article Title Placeholder — Comparative Framework Review]',
    authors: '[Author A], [Author E]',
    venue: '[Quarterly Review Journal Placeholder], Vol. [XX]',
    year: '2024',
    doi: '10.XXXX/journal.placeholder.2024.04',
    identifier: 'REF-JRN-04',
    abstractPreview:
      'Editable abstract preview summarizing systematic literature review criteria, taxonomy comparison, and open questions identified for future study.',
    citationAPA: '[Author A & Author E] (2024). [Journal Article Title Placeholder]. [Quarterly Review Journal Placeholder], XX, pp–pp. https://doi.org/10.XXXX/journal.placeholder.2024.04',
    citationBibTeX: `@article{placeholder2024_04,\n  author  = {[Author A] and [Author E]},\n  title   = {[Journal Article Title Placeholder]},\n  journal = {[Quarterly Review Journal Placeholder]},\n  year    = {2024},\n  doi     = {10.XXXX/journal.placeholder.2024.04}\n}`,
  },
  {
    id: 'pub-05',
    category: 'Book Chapters',
    title: '[Book Chapter Title Placeholder — Edited Handbook Entry]',
    authors: '[Author A], [Author F]',
    venue: '[Edited Handbook Title Placeholder], Ch. [XX]',
    year: '2023',
    doi: 'ISBN 978-X-XXXX-XXXX-1',
    identifier: 'REF-CHP-05',
    abstractPreview:
      'Editable abstract preview covering the thematic chapter scope, theoretical lineage, and cross-referenced chapters within the edited volume.',
    citationAPA: '[Author A & Author F] (2023). [Book Chapter Title Placeholder]. In [Edited Handbook Title Placeholder] (pp. pp–pp). [Publisher Placeholder].',
    citationBibTeX: `@incollection{placeholder2023_05,\n  author    = {[Author A] and [Author F]},\n  title     = {[Book Chapter Title Placeholder]},\n  booktitle = {[Edited Handbook Title Placeholder]},\n  publisher = {[Publisher Placeholder]},\n  year      = {2023}\n}`,
  },
  {
    id: 'pub-06',
    category: 'Conferences',
    title: '[Conference Paper Title Placeholder — Workshop Contribution]',
    authors: '[Author A], [Author B]',
    venue: '[Annual Scholarly Workshop Placeholder]',
    year: '2023',
    doi: '10.XXXX/conf.placeholder.2023.06',
    identifier: 'REF-CNF-06',
    abstractPreview:
      'Editable abstract preview detailing preliminary workshop results, open dataset notes, and community evaluation methodology.',
    citationAPA: '[Author A & Author B] (2023). [Conference Paper Title Placeholder]. In [Annual Scholarly Workshop Placeholder]. https://doi.org/10.XXXX/conf.placeholder.2023.06',
    citationBibTeX: `@inproceedings{placeholder2023_06,\n  author    = {[Author A] and [Author B]},\n  title     = {[Conference Paper Title Placeholder]},\n  booktitle = {[Annual Scholarly Workshop Placeholder]},\n  year      = {2023}\n}`,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'prj-01',
    title: '[Featured Archival Research Project]',
    category: 'Institutional Initiative',
    period: '2024 — Present',
    size: 'featured',
    thumbnail: ASSETS.projectArchive,
    thumbnailAlt: 'Linen archival drawers, vellum plans, and brass straightedge on travertine',
    description:
      'Placeholder for a flagship multi-year research initiative integrating archival cataloging, structured methodology, and open scholarly documentation.',
    methodologyTags: ['[Method I]', '[Framework II]', '[Archival Corpus]'],
    demoPlaceholder: '[Demo Link Placeholder]',
    repoPlaceholder: '[Repository Placeholder]',
  },
  {
    id: 'prj-02',
    title: '[Analytical Instrumentation Study]',
    category: 'Experimental Study',
    period: '2024 — 2025',
    size: 'wide',
    thumbnail: ASSETS.projectOptical,
    thumbnailAlt: 'Brushed brass drafting compass and glass prism on cotton paper',
    description:
      'Placeholder describing an applied modeling or analytical framework built for peer validation and collaborative teaching.',
    methodologyTags: ['[Analysis]', '[Simulation]', '[Open Spec]'],
    demoPlaceholder: '[Live View Placeholder]',
    repoPlaceholder: '[Code Archive Placeholder]',
  },
  {
    id: 'prj-03',
    title: '[Digital Monograph & Library Index]',
    category: 'Curriculum Resource',
    period: '2023 — 2024',
    size: 'compact',
    thumbnail: ASSETS.projectLibrary,
    thumbnailAlt: 'Symmetrical pale oak library reading shelves with navy and ivory volumes',
    description:
      'Placeholder for an annotated reading repository supporting graduate seminars.',
    methodologyTags: ['[Taxonomy]', '[Bibliography]'],
    demoPlaceholder: '[Preview Placeholder]',
    repoPlaceholder: '[Source Placeholder]',
  },
  {
    id: 'prj-04',
    title: '[Collaborative Seminar Platform]',
    category: 'Academic Tooling',
    period: '2023 — 2025',
    size: 'compact',
    thumbnail: ASSETS.teachingHall,
    thumbnailAlt: 'Minimalist university seminar room filled with daylight',
    description:
      'Placeholder for a structured peer-review workflow designed for student cohorts.',
    methodologyTags: ['[Pedagogy]', '[Workshop]'],
    demoPlaceholder: '[Preview Placeholder]',
    repoPlaceholder: '[Source Placeholder]',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-01',
    index: '01',
    title: '[Distinguished Fellowship Placeholder]',
    organization: '[National Academy / Society Placeholder]',
    year: '[Year]',
    category: 'Fellowship',
    description:
      'Editable citation placeholder outlining competitive selection scope, peer review recognition, and sustained scholarly leadership.',
    citationRef: 'CERT-REF-001',
    motif: 'laurel',
  },
  {
    id: 'ach-02',
    index: '02',
    title: '[Excellence in Teaching Recognition]',
    organization: '[University Faculty Senate Placeholder]',
    year: '[Year]',
    category: 'Pedagogy',
    description:
      'Editable recognition placeholder highlighting syllabus architecture, seminar instruction, and graduate mentorship outcomes.',
    citationRef: 'CERT-REF-002',
    motif: 'quill',
  },
  {
    id: 'ach-03',
    index: '03',
    title: '[Best Paper / Publication Honor]',
    organization: '[International Conference / Journal Placeholder]',
    year: '[Year]',
    category: 'Research',
    description:
      'Editable award placeholder noting publication significance, committee commendation, and scholarly impact.',
    citationRef: 'CERT-REF-003',
    motif: 'prism',
  },
  {
    id: 'ach-04',
    index: '04',
    title: '[Institutional Service Commendation]',
    organization: '[Academic Council / Consortium Placeholder]',
    year: '[Year]',
    category: 'Leadership',
    description:
      'Editable commendation placeholder reflecting editorial stewardship, governance contribution, and cross-faculty collaboration.',
    citationRef: 'CERT-REF-004',
    motif: 'seal',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-01',
    title: '[Certification / Accreditation Title I]',
    organization: '[Issuing Academic Body Placeholder]',
    date: '[Month Year]',
    category: 'Academic Accreditation',
    credentialId: 'ID-XXXX-01',
    summary: 'Placeholder summary detailing completed modules, assessment standard, and renewal cycle.',
  },
  {
    id: 'cert-02',
    title: '[Faculty Development Workshop II]',
    organization: '[University Center for Teaching]',
    date: '[Month Year]',
    category: 'Pedagogy Workshop',
    credentialId: 'ID-XXXX-02',
    summary: 'Placeholder summary highlighting curriculum design, seminar facilitation, and inclusive assessment.',
  },
  {
    id: 'cert-03',
    title: '[Research Methodology & Ethics Credential]',
    organization: '[National Research Council Placeholder]',
    date: '[Month Year]',
    category: 'Research Ethics',
    credentialId: 'ID-XXXX-03',
    summary: 'Placeholder summary covering responsible data stewardship, peer review ethics, and grant compliance.',
  },
  {
    id: 'cert-04',
    title: '[Executive Academic Leadership Seminar]',
    organization: '[International Institute Placeholder]',
    date: '[Month Year]',
    category: 'Leadership',
    credentialId: 'ID-XXXX-04',
    summary: 'Placeholder summary documenting program governance, strategic planning, and faculty mentoring.',
  },
  {
    id: 'cert-05',
    title: '[Symposium Chair & Convenor Certificate]',
    organization: '[Scholarly Society Placeholder]',
    date: '[Month Year]',
    category: 'Symposium Service',
    credentialId: 'ID-XXXX-05',
    summary: 'Placeholder summary honoring session moderation and editorial review committee leadership.',
  },
  {
    id: 'cert-06',
    title: '[Technical / Archival Standards Certificate]',
    organization: '[Standards Organization Placeholder]',
    date: '[Month Year]',
    category: 'Methodology',
    credentialId: 'ID-XXXX-06',
    summary: 'Placeholder summary outlining metadata curation, reproducible documentation, and open repositories.',
  },
];

export const CONTACT_PROFILES: ContactProfile[] = [
  {
    id: 'scholar',
    label: 'Google Scholar',
    handle: '[scholar.google.com/placeholder]',
    description: 'Citation index & bibliometric profile placeholder',
  },
  {
    id: 'researchgate',
    label: 'ResearchGate',
    handle: '[researchgate.net/profile/placeholder]',
    description: 'Preprints & collaborative network placeholder',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '[linkedin.com/in/placeholder]',
    description: 'Institutional appointments & updates placeholder',
  },
  {
    id: 'orcid',
    label: 'ORCID',
    handle: '[0000-0000-0000-0000]',
    description: 'Persistent researcher identifier placeholder',
  },
  {
    id: 'email',
    label: 'Institutional Email',
    handle: '[faculty@institution.edu]',
    description: 'Official academic correspondence placeholder',
  },
];
