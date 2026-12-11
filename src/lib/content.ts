// Single source of truth for site copy.
// Facts come from her public Facebook profile and the "Recognition" certificate file (30 pages).
// Photos in /public/images/sample are Pexels stand-ins until Oindrila's own photos arrive.

export const person = {
  name: "Oindrila Barua",
  first: "Oindrila",
  last: "Barua",
  email: "barua2002@gmail.com",
  facebook: "https://www.facebook.com/oindriyo",
  study: "LLB (Hons), 4th year",
  university: "University of Chittagong",
  city: "Chattogram",
  roles: ["Debater", "Anchor & host", "Performer", "Writer"],
};

export type Entry = { title: string; meta?: string; year?: string; text?: string };
export type Block = {
  heading: string;
  layout: "timeline" | "cards" | "list";
  entries: Entry[];
};
export type Page = {
  slug: string;
  title: string;
  line: string;
  intro: string;
  image: string;
  alt: string;
  blocks: Block[];
};

const img = (name: string) => `/images/sample/${name}.jpg`;

export const pages: Page[] = [
  {
    slug: "about",
    title: "About Me",
    line: "Biography, education and professional interests",
    intro:
      "Oindrila Barua is a fourth-year law student at the University of Chittagong. She grew up in Chattogram and has spoken on stages since primary school: debate, extempore speech, recitation and acting carried her through school and college, and led her to the law.",
    image: img("portrait"),
    alt: "Portrait of Oindrila Barua",
    blocks: [
      {
        heading: "Education",
        layout: "timeline",
        entries: [
          { year: "2023 –", title: "LLB (Hons), Faculty of Law", meta: "University of Chittagong · 4th year, thesis in progress" },
          { year: "2019 – 21", title: "Higher Secondary, Science", meta: "Chittagong College" },
          { year: "– 2019", title: "Secondary School", meta: "Dr. Khastagir Government Girls' High School, Chattogram" },
        ],
      },
      {
        heading: "What she works on",
        layout: "cards",
        entries: [
          { title: "Law", text: "Moot court research, legal studies and her undergraduate thesis." },
          { title: "Speech", text: "Debate, public speaking, anchoring and moderation." },
          { title: "Stage", text: "Recitation, acting and performance." },
          { title: "Writing", text: "Poetry, prose and scripts." },
        ],
      },
    ],
  },
  {
    slug: "research",
    title: "Research & Scholarship",
    line: "Research, publications, projects and presentations",
    intro:
      "Her research life runs through the Faculty of Law and the University of Chittagong's research society: an undergraduate thesis now, and work behind the university's research festival.",
    image: img("study-group"),
    alt: "Students working together over notes",
    blocks: [
      {
        heading: "Current work",
        layout: "cards",
        entries: [
          { title: "Undergraduate thesis", meta: "Faculty of Law, University of Chittagong", text: "Supervised by Prof. Dr. Md. Golzar Hossain." },
          { title: "Research Secretary", meta: "Chittagong University Moot Court Society", text: "Research for the society's mooting work." },
        ],
      },
      {
        heading: "Research community",
        layout: "timeline",
        entries: [
          { year: "2025", title: "Officer, Chattogram Research & Innovation Festival", meta: "Jamal Nazrul Islam–A F Mujibur Rahman Foundation, held at the University of Chittagong, 26 February 2025" },
          { year: "Former", title: "Associate Event Secretary", meta: "Chittagong University Research and Higher Study Society" },
        ],
      },
    ],
  },
  {
    slug: "law",
    title: "Law & Academia",
    line: "Legal education, moot court and academic engagement",
    intro:
      "Law is the long project. She joined the Faculty of Law at the University of Chittagong in 2023 and works in the mooting and critical legal studies communities on campus.",
    image: img("gavel"),
    alt: "A judge's gavel on a desk",
    blocks: [
      {
        heading: "Roles",
        layout: "cards",
        entries: [
          { title: "Research Secretary", meta: "Chittagong University Moot Court Society (CUMCS)" },
          { title: "Full Member", meta: "Society for Critical Legal Studies (SCLS)" },
        ],
      },
      {
        heading: "Milestones",
        layout: "timeline",
        entries: [
          { year: "2025", title: "SCLS National Law Olympiad 2025", meta: "Certificate of Recognition for her work towards the RANCON presents SCLS National Law Olympiad" },
          { year: "2023", title: "Began the LLB (Hons)", meta: "Faculty of Law, University of Chittagong" },
        ],
      },
    ],
  },
  {
    slug: "debate",
    title: "Debate & Oratory",
    line: "Competitive debate, public speaking and advocacy",
    intro:
      "Debate is where she learned to build and defend a case. From school competitions in Chattogram to national platforms run with UNICEF, she has argued, spoken and won on many stages.",
    image: img("debate-podium"),
    alt: "A speaker at a podium",
    blocks: [
      {
        heading: "Titles and awards",
        layout: "timeline",
        entries: [
          { year: "2019", title: "Champion team and Best Speaker", meta: "School Debate Competition, Dhaka University Debating Society" },
          { year: "2019", title: "Debate champion and best debater", meta: "Annual literary and cultural competition, Chittagong College" },
          { year: "2019", title: "Champion, quiz", meta: "IDF-PKSF presents CSDS National Debate Carnival" },
          { year: "2018", title: "Best Presenter Award", meta: "Royal Cement–Drishty 15th Inter College National Debate Competition & D Teen Summit" },
          { year: "2018", title: "Award of Excellence", meta: "Certificate Course on Debate, Drishty School of Debate, Batch 20" },
          { year: "School", title: "Regional winner", meta: "Prothom Alo School Debate Festival" },
        ],
      },
      {
        heading: "National platforms",
        layout: "cards",
        entries: [
          { title: "Bangladesh Generation Parliament", meta: "National round · UNICEF and Bangladesh Debate Federation" },
          { title: "South Asia Parliamentary Platform for Children", meta: "UNICEF and Bangladesh Debate Federation" },
        ],
      },
      {
        heading: "Extempore and speech",
        layout: "list",
        entries: [
          { year: "2019", title: "Third place, extempore speech", meta: "Chittagong College" },
          { year: "2018", title: "Second place, extempore speech (junior)", meta: "Chattogram Divisional Science & Technology Fair" },
          { year: "2018", title: "Second place, extempore speech (junior)", meta: "Science & Technology Fair, Chattogram District Administration" },
          { year: "2018", title: "Extempore speech", meta: "National Children's Award Competition, Kotwali thana level" },
        ],
      },
    ],
  },
  {
    slug: "hosting",
    title: "Anchoring & Hosting",
    line: "Stage hosting, event presentation and moderation",
    intro:
      "She hosts and moderates events on and off campus, carrying the running order, the speakers and the room. Her presenting was recognised early, with the Best Presenter Award at a national debate summit in 2018.",
    image: img("hosting-stage"),
    alt: "A presenter on a lit stage in front of an audience",
    blocks: [
      {
        heading: "Recognition",
        layout: "timeline",
        entries: [
          { year: "2018", title: "Best Presenter Award", meta: "Royal Cement–Drishty D Teen Summit" },
        ],
      },
      {
        heading: "What she hosts",
        layout: "cards",
        entries: [
          { title: "Ceremonies", text: "University and institutional programmes." },
          { title: "Cultural evenings", text: "Recitation, music and drama nights." },
          { title: "Seminars and panels", text: "Moderating speakers and questions." },
        ],
      },
    ],
  },
  {
    slug: "performing",
    title: "Performing Arts",
    line: "Recitation, acting and stage performance",
    intro:
      "Recitation and acting were her first stages. At Chittagong College she placed in recitation, solo acting and Tripitaka reading in consecutive years, and she was part of the college drama club.",
    image: img("concert"),
    alt: "A performance on a stage under blue light",
    blocks: [
      {
        heading: "Prizes",
        layout: "timeline",
        entries: [
          { year: "2019", title: "Second place, solo acting", meta: "Chittagong College" },
          { year: "2019", title: "Second place, Tripitaka reading", meta: "Chittagong College" },
          { year: "2019", title: "Third place, Bangla poetry recitation", meta: "Chittagong College" },
          { year: "2020", title: "Bangla recitation, solo acting and Tripitaka reading", meta: "Placed in all three, Chittagong College" },
          { year: "2018", title: "Second place, 7th March speech", meta: "Zilla Shilpakala Academy, Chattogram" },
        ],
      },
      {
        heading: "Groups",
        layout: "cards",
        entries: [{ title: "Chittagong College Drama Club", meta: "Member" }],
      },
    ],
  },
  {
    slug: "film",
    title: "Film & Audiovisual Arts",
    line: "Filmmaking, direction and visual storytelling",
    intro:
      "She made her first films as a child and still tells stories with a camera, from short films to reels for her audience on Facebook.",
    image: img("film-crew"),
    alt: "A small film crew setting up a shot",
    blocks: [
      {
        heading: "Work",
        layout: "cards",
        entries: [
          { title: "Short films", text: "Films made since childhood: writing, directing and acting." },
          { title: "Reels", text: "Short videos for her audience as a digital creator." },
        ],
      },
    ],
  },
  {
    slug: "writing",
    title: "Literature & Creative Writing",
    line: "Poetry, prose, scripts and literary work",
    intro:
      "She writes poetry, prose and scripts. In 2019 Chittagong College named her the best participant in the literature category of its annual competition.",
    image: img("reading"),
    alt: "Reading a handwritten page",
    blocks: [
      {
        heading: "Recognition",
        layout: "timeline",
        entries: [
          { year: "2019", title: "Best participant, literature", meta: "Annual literary and cultural competition, Chittagong College" },
        ],
      },
      {
        heading: "Forms",
        layout: "cards",
        entries: [
          { title: "Poetry" },
          { title: "Prose" },
          { title: "Scripts" },
        ],
      },
    ],
  },
  {
    slug: "events",
    title: "Event Management & Curation",
    line: "Planning, coordination and creative production",
    intro:
      "Behind the stage she plans and runs events: a national law olympiad, a university research festival and the programmes of the societies she serves.",
    image: img("events-venue"),
    alt: "An event hall set up with a stage and screens",
    blocks: [
      {
        heading: "Events",
        layout: "timeline",
        entries: [
          { year: "2025", title: "SCLS National Law Olympiad 2025", meta: "Recognised for her dedication to the olympiad's success" },
          { year: "2025", title: "Chattogram Research & Innovation Festival", meta: "Officer · University of Chittagong, 26 February 2025" },
          { year: "Former", title: "Associate Event Secretary", meta: "Chittagong University Research and Higher Study Society" },
        ],
      },
    ],
  },
  {
    slug: "leadership",
    title: "Leadership & Engagement",
    line: "Institutional roles, youth engagement and initiatives",
    intro:
      "She holds office in campus societies, founded her own venture, MunuBappa, and represented young people on national platforms run by UNICEF and the Bangladesh Debate Federation.",
    image: img("graduation"),
    alt: "Graduates in caps and gowns",
    blocks: [
      {
        heading: "Roles",
        layout: "cards",
        entries: [
          { title: "Research Secretary", meta: "Chittagong University Moot Court Society" },
          { title: "Full Member", meta: "Society for Critical Legal Studies" },
          { title: "Founder", meta: "MunuBappa" },
          { title: "Former Associate Event Secretary", meta: "CU Research and Higher Study Society" },
        ],
      },
      {
        heading: "Youth platforms",
        layout: "timeline",
        entries: [
          { year: "—", title: "Bangladesh Generation Parliament, national round", meta: "UNICEF and Bangladesh Debate Federation" },
          { year: "—", title: "South Asia Parliamentary Platform for Children", meta: "UNICEF and Bangladesh Debate Federation" },
        ],
      },
    ],
  },
  {
    slug: "awards",
    title: "Awards & Recognition",
    line: "Honours, awards and distinctions",
    intro:
      "Twenty-eight certificates from school, college and university. In class five she dreamed of winning a trophy for her school and hearing it announced at assembly. She did, and kept going.",
    image: img("awards-stage"),
    alt: "An awards stage under spotlights",
    blocks: [
      {
        heading: "University",
        layout: "timeline",
        entries: [
          { year: "2025", title: "Certificate of Recognition", meta: "RANCON presents SCLS National Law Olympiad 2025" },
          { year: "2025", title: "Certificate of Appreciation", meta: "Chattogram Research & Innovation Festival 2025" },
        ],
      },
      {
        heading: "College",
        layout: "timeline",
        entries: [
          { year: "2020", title: "Recitation, solo acting and Tripitaka reading", meta: "Chittagong College annual competition" },
          { year: "2019", title: "Debate champion · Best debater · Best in literature", meta: "Chittagong College annual competition" },
          { year: "2019", title: "Champion team and Best Speaker", meta: "School Debate Competition, Dhaka University Debating Society" },
          { year: "2019", title: "Champion, quiz", meta: "CSDS National Debate Carnival 2k19" },
        ],
      },
      {
        heading: "School",
        layout: "timeline",
        entries: [
          { year: "2018", title: "Best Presenter Award", meta: "Royal Cement–Drishty D Teen Summit" },
          { year: "2018", title: "Award of Excellence", meta: "Drishty School of Debate" },
          { year: "2018", title: "First place, district level", meta: "National Children's Award Competition, Chattogram district" },
          { year: "2018", title: "Second place, Chattogram region", meta: "National Children's Award Competition" },
          { year: "2018", title: "Second place, extempore speech", meta: "Divisional and district Science & Technology Fairs" },
          { year: "2018", title: "Second place, 7th March speech", meta: "Zilla Shilpakala Academy, Chattogram" },
          { year: "School", title: "Regional winner", meta: "Prothom Alo School Debate Festival" },
          { year: "2014", title: "Annual sports, Class Six", meta: "Dr. Khastagir Government Girls' High School" },
        ],
      },
    ],
  },
  {
    slug: "training",
    title: "Training & Certifications",
    line: "Professional development and courses",
    intro: "Courses and programmes that shaped how she speaks, argues and leads.",
    image: img("workshop"),
    alt: "Hands writing notes at a workshop table",
    blocks: [
      {
        heading: "Certificates",
        layout: "timeline",
        entries: [
          { year: "2018", title: "Certificate Course on Debate", meta: "Drishty School of Debate, Batch 20 · 27 January – 12 May 2018 · Award of Excellence" },
          { year: "2018", title: "D Teen Summit", meta: "Royal Cement–Drishty, 11–13 January 2018" },
          { year: "—", title: "Bangladesh Generation Parliament", meta: "UNICEF and Bangladesh Debate Federation" },
        ],
      },
    ],
  },
];

export const bySlug = (slug: string) => pages.find((p) => p.slug === slug);

/* ---------- homepage picks ---------- */

export const stats = [
  { value: 28, label: "certificates and awards" },
  { value: 3, label: "debate championships" },
  { value: 3, label: "best speaker and presenter awards" },
];

/** Three areas the homepage leads with. */
export const featured = [
  { slug: "law-research", title: "Law & Research", text: "Research Secretary of the CU Moot Court Society. Writing her LLB thesis.", image: img("graduation") },
  { slug: "speaking", title: "Debate & Oratory", text: "Champion and Best Speaker, Dhaka University Debating Society school competition.", image: img("debate-school") },
  { slug: "speaking#hosting", title: "Anchoring & Hosting", text: "Stage anchor and moderator. Best Presenter, D Teen Summit.", image: img("hosting-stage") },
];

export const topAwards = [
  { year: "2025", title: "SCLS National Law Olympiad", meta: "Certificate of Recognition" },
  { year: "2019", title: "Best Speaker", meta: "Dhaka University Debating Society" },
  { year: "2018", title: "Best Presenter", meta: "D Teen Summit" },
];

/* ---------- menu: the 12 pages in 6 groups; each group is one page ---------- */
export type Group = { slug: string; label: string; line: string; slugs: string[] };

export const menu: Group[] = [
  { slug: "about", label: "About", line: "Biography, education and training", slugs: ["about", "training"] },
  { slug: "law-research", label: "Law & Research", line: "Legal education, moot court and research", slugs: ["law", "research"] },
  { slug: "speaking", label: "Speaking", line: "Debate, oratory, anchoring and hosting", slugs: ["debate", "hosting"] },
  { slug: "arts", label: "Arts", line: "Performance, film and writing", slugs: ["performing", "film", "writing"] },
  { slug: "leadership", label: "Leadership", line: "Roles, initiatives and events", slugs: ["leadership", "events"] },
  { slug: "awards", label: "Awards", line: "Honours, awards and distinctions", slugs: ["awards"] },
];

export const groupBySlug = (slug: string) => menu.find((g) => g.slug === slug);
/** Link to a section: its group page plus an anchor (no anchor when it leads the group). */
export const sectionHref = (slug: string) => {
  const g = menu.find((m) => m.slugs.includes(slug))!;
  return g.slugs[0] === slug ? `/${g.slug}` : `/${g.slug}#${slug}`;
};
