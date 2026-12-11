// Single source of truth for site copy.
// Facts come from her public Facebook profile and the "Recognition" certificate file (30 pages).
// Photos in /public/images/sample are stand-ins until Oindrila's own photos arrive (docs/SITEMAP.md).

export const person = {
  name: "Oindrila Barua",
  first: "Oindrila",
  last: "Barua",
  email: "barua2002@gmail.com",
  facebook: "https://www.facebook.com/oindriyo",
  study: "LLB (Hons), 4th year",
  university: "University of Chittagong",
  city: "Chattogram",
  roles: ["Law student", "Debater", "Anchor & host", "Performer", "Writer"],
};

export const education = [
  { stage: "University", place: "University of Chittagong", detail: "LLB (Hons), Faculty of Law · 2023 – present" },
  { stage: "College", place: "Chittagong College", detail: "Higher Secondary, Science" },
  { stage: "School", place: "Dr. Khastagir Government Girls' High School", detail: "Secondary, Chattogram" },
];

export const roles = [
  { title: "Research Secretary", org: "Chittagong University Moot Court Society" },
  { title: "Full Member", org: "Society for Critical Legal Studies" },
  { title: "Former Associate Event Secretary", org: "CU Research and Higher Study Society" },
  { title: "Founder", org: "MunuBappa" },
];

export const stats = [
  { value: 28, suffix: "", label: "certificates and awards since school" },
  { value: 3, suffix: "", label: "debate championships" },
  { value: 3, suffix: "", label: "best speaker and presenter awards" },
  { value: 2, suffix: "", label: "UNICEF and BDF national platforms" },
];

/** Law & academia: what she does now. */
export const lawWork = [
  {
    tag: "Moot court",
    title: "Research Secretary, CU Moot Court Society",
    text: "Her current role in the University of Chittagong's mooting society.",
    href: "/law",
  },
  {
    tag: "Organising · 2025",
    title: "SCLS National Law Olympiad 2025",
    text: "Recognised for her work behind RANCON presents SCLS National Law Olympiad 2025.",
    href: "/events",
  },
  {
    tag: "Research · 2025",
    title: "Chattogram Research & Innovation Festival",
    text: "Served as an officer at the festival held at the University of Chittagong on 26 February 2025.",
    href: "/research",
  },
];

/** Debate & oratory highlights, newest first. */
export const debate = [
  { year: "2019", title: "Champion team and Best Speaker", org: "School Debate Competition, Dhaka University Debating Society" },
  { year: "2019", title: "Debate champion and best debater", org: "Chittagong College annual competition" },
  { year: "2019", title: "Champion, quiz", org: "IDF-PKSF CSDS National Debate Carnival" },
  { year: "2018", title: "Best Presenter Award", org: "Royal Cement–Drishty 15th Inter College National Debate & D Teen Summit" },
  { year: "2018", title: "Award of Excellence", org: "Drishty School of Debate, Batch 20" },
  { year: "—", title: "National round delegate", org: "Bangladesh Generation Parliament · UNICEF and Bangladesh Debate Federation" },
  { year: "—", title: "Delegate", org: "South Asia Parliamentary Platform for Children · UNICEF and BDF" },
];

/** Stage: recitation, acting, speech. */
export const stage = [
  { title: "Bangla recitation", note: "Chittagong College, 2019 and 2020" },
  { title: "Solo acting", note: "Second place, Chittagong College 2019" },
  { title: "Tripitaka reading", note: "Placed in 2019 and 2020" },
  { title: "7th March speech", note: "Second place, Zilla Shilpakala Academy 2018" },
];

/** Selected awards for the homepage, newest first. */
export const awards = [
  { year: "2025", title: "Certificate of Recognition", org: "SCLS National Law Olympiad" },
  { year: "2025", title: "Certificate of Appreciation", org: "Chattogram Research & Innovation Festival" },
  { year: "2019", title: "Best Speaker", org: "Dhaka University Debating Society" },
  { year: "2018", title: "First place, district level", org: "National Children's Award Competition" },
  { year: "2018", title: "Second place, extempore speech", org: "Divisional Science & Technology Fair" },
  { year: "2018", title: "Regional winner", org: "Prothom Alo School Debate Festival" },
];

export type Section = { no: string; slug: string; title: string; line: string };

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
