export const HIRING_COMPANIES: {
  name: string;
  file: string;
  darkFile?: string;
  width: number;
  lightenInDark?: boolean;
}[] = [
  { file: "google", name: "Google", width: 44 },
  { file: "microsoft", name: "Microsoft", width: 44 },
  { file: "meta", name: "Meta", width: 64 },
  { file: "amazon", lightenInDark: true, name: "Amazon", width: 112 },
  { darkFile: "apple-dark", file: "apple", name: "Apple", width: 38 },
  { darkFile: "nvidia-dark", file: "nvidia", name: "NVIDIA", width: 60 },
  { darkFile: "openai-dark", file: "openai", name: "OpenAI", width: 44 },
  {
    darkFile: "anthropic-dark",
    file: "anthropic",
    name: "Anthropic",
    width: 44,
  },
  { file: "adobe", name: "Adobe", width: 50 },
  { file: "netflix", name: "Netflix", width: 44 },
  { file: "tesla", name: "Tesla", width: 44 },
  { file: "spotify", name: "Spotify", width: 44 },
  { file: "oracle", name: "Oracle", width: 150 },
  { file: "salesforce", name: "Salesforce", width: 64 },
  { file: "intel", name: "Intel", width: 44 },
  { file: "ibm", name: "IBM", width: 104 },
  { darkFile: "cisco-dark", file: "cisco", name: "Cisco", width: 78 },
  { darkFile: "uber-dark", file: "uber", name: "Uber", width: 102 },
  { file: "airbnb", name: "Airbnb", width: 42 },
  { file: "atlassian", name: "Atlassian", width: 44 },
];

export const NAV_LINKS = [
  { href: "#compare", icon: "leaf", id: "compare", label: "Why BRB" },
  { href: "#overview", icon: "sparkle", id: "overview", label: "Overview" },
  {
    href: "#matching",
    icon: "search",
    id: "matching",
    label: "How it matches",
  },
  { href: "#how", icon: "clock", id: "how", label: "One run" },
  { href: "#notes", icon: "pin", id: "notes", label: "Startups" },
  { href: "#pricing", icon: "card", id: "pricing", label: "Pricing" },
  { href: "#faq", icon: "question", id: "faq", label: "Questions" },
] as const;

export const MATCHING_STEPS = [
  {
    body: "Drop in your resume and a few real projects you shipped. That's the only form you'll ever fill.",
    label: "Step 1",
    title: "A five-minute profile",
  },
  {
    body: "From career pages, Greenhouse, Lever, Ashby, Workday and YC boards, BRB gathers fresh openings and strips duplicates.",
    label: "Step 2",
    title: "We sweep 6+ sources",
  },
  {
    body: "Each role is scored against your real experience and constraints—honest gaps, no keyword theater.",
    label: "Step 3",
    title: "A shortlist of real fits",
  },
  {
    body: "Get a tailored resume and cover letter, review every line, and decide whether to apply. You always stay in control.",
    label: "Step 4",
    title: "One verdict, then apply",
  },
];

export const RUN_STEPS = [
  {
    body: "Your skills, past projects, location and preferences stay in one reusable career profile.",
    title: "Recall your proof",
  },
  {
    body: "BRB watches ATS boards and startup lists around the clock, catching fresh postings hours after they go live.",
    title: "Sweep fresh roles",
  },
  {
    body: "Ranking stays separate from discovery, so new sources earn trust and noise never crowds your list.",
    title: "Rank against you",
  },
  {
    body: "Every draft references work you actually did. If a claim can't be backed, it never goes out.",
    title: "Draft & fail closed",
  },
  {
    body: "Replies, rejections and silence feed back so next week's shortlist is sharper than last week's.",
    title: "Learn from outcomes",
  },
];

export const FAQS = [
  {
    a: "Start with your resume, a few projects or examples of your work, and the kind of role you want. In chat, BRB turns those details into a reusable career profile, including your skills, experience, location and preferences. You can refine it as your search changes.",
    q: "What do I need to get started?",
  },
  {
    a: "BRB compares your career profile with requirements in the continuously updated job corpus. Each recommendation explains relevant experience, gaps and practical constraints such as location or seniority, so you can decide whether the role deserves your time. A match is guidance, not an interview guarantee.",
    q: "How does BRB decide which jobs fit me?",
  },
  {
    a: "Yes. Autofill prepares repetitive fields and your selected documents. You check the answers, provide anything that needs your judgment and make the final submission yourself. You choose the roles; BRB helps with the repetitive work.",
    q: "Can I check an application before it is submitted?",
  },
  {
    a: "Tailoring uses the experience, projects and achievements in your profile to emphasize what matters for a particular role. It should not invent employers, qualifications or results. Review and edit the resume and cover letter before you use them; missing facts need to come from you.",
    q: "Will tailoring add skills or experience I do not have?",
  },
  {
    a: "One pack is a tailored resume and cover letter for one role. Packs and autofill have separate allowances, so you can use the documents to apply manually without spending an autofill credit.",
    q: "What do I get in an application pack?",
  },
  {
    a: "One autofill credit covers up to five minutes of active browser work. Longer forms ask before using another credit. Logins, verification checks and questions requiring your judgment are handed back to you. If a BRB-side error interrupts the run, the affected credit is restored. A credit covers browser work rather than a guaranteed completed application.",
    q: "What happens with long forms, logins or verification checks?",
  },
  {
    a: "Your profile and saved jobs stay available, and you can still use the employer's application link. Choose a $5 top-up for 10 autofill credits or a larger monthly plan if you need more. There are no automatic top-ups or annual commitments. Monthly allowances reset each billing cycle.",
    q: "What happens when I use all my credits?",
  },
  {
    a: "Your career profile is used for matching and tailoring. When you autofill a role, the relevant answers and documents are prepared for that employer's application form. You review what is being shared before submission. Dodo Payments handles checkout separately from your application documents.",
    q: "Who receives my resume and application details?",
  },
];

export const FOOTER_COLUMNS: {
  heading: string;
  links: { label: string; href: string }[];
}[] = [
  {
    heading: "Product",
    links: [
      { href: "/app", label: "Open assistant" },
      { href: "#how", label: "One run" },
      { href: "#pricing", label: "Pricing" },
    ],
  },
  {
    heading: "Open source",
    links: [
      { href: "https://github.com/parazeeknova/brb", label: "GitHub" },
      {
        href: "https://github.com/parazeeknova/brb/issues",
        label: "Report an issue",
      },
      { href: "#faq", label: "Questions" },
    ],
  },
  {
    heading: "People",
    links: [
      { href: "https://przknv.cc", label: "Author · pzk" },
      { href: "https://itssingularity.com", label: "Singularity Works" },
    ],
  },
];
