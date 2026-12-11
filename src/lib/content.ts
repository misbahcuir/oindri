// Single source of truth for site copy. Sample photos live in /public/images/sample
// and are stand-ins until Oindrila's own photos arrive (see docs/SITEMAP.md).

export const person = {
  name: "Oindrila Barua",
  short: "Oindrila",
  handle: "oindriyo",
  role: "Law student, host and filmmaker",
  study: "LLB (Hons), 4th year · University of Chittagong",
  city: "Chittagong",
  email: "hello@oindrila.example", // TODO: real address
  facebook: "https://www.facebook.com/oindriyo",
};

export type Section = {
  no: string;
  slug: string;
  title: string;
  line: string;
};

export const sections: Section[] = [
  { no: "01", slug: "about", title: "About Me", line: "Biography, education and professional interests" },
  { no: "02", slug: "research", title: "Research & Scholarship", line: "Research, publications, projects and presentations" },
  { no: "03", slug: "law", title: "Law & Academia", line: "Legal education, moot court and academic engagement" },
  { no: "04", slug: "debate", title: "Debate & Oratory", line: "Competitive debate, public speaking and advocacy" },
  { no: "05", slug: "hosting", title: "Anchoring & Hosting", line: "Stage hosting, event presentation and moderation" },
  { no: "06", slug: "performing", title: "Performing Arts", line: "Recitation, acting and stage performance" },
  { no: "07", slug: "film", title: "Film & Audiovisual Arts", line: "Filmmaking, direction and visual storytelling" },
  { no: "08", slug: "writing", title: "Literature & Creative Writing", line: "Poetry, prose, scripts and literary work" },
  { no: "09", slug: "events", title: "Event Management & Curation", line: "Planning, coordination and creative production" },
  { no: "10", slug: "leadership", title: "Leadership & Engagement", line: "Institutional roles, youth engagement and initiatives" },
  { no: "11", slug: "awards", title: "Awards & Recognition", line: "Honours, awards and distinctions" },
  { no: "12", slug: "training", title: "Training & Certifications", line: "Professional development and courses" },
];

export const bySlug = (slug: string) => sections.find((s) => s.slug === slug);

export const roles = [
  { title: "Research Secretary", org: "Chittagong University Moot Court Society" },
  { title: "Full Member", org: "Society for Critical Legal Studies" },
  { title: "Former Associate Event Secretary", org: "CU Research and Higher Study Society" },
  { title: "Founder", org: "MunuBappa" },
];
