export const profile = {
  name: "Dr. Karandeep Singh",
  shortName: "Karandeep Singh",
  brand: "Karandeep Singh",
  photo: "/profile.jpg",
  headline:
    "At Bayer I deploy AI into regulatory work in life sciences, and I lead the digital transformation that work sits in.",
  location: "Germany · open to relocation (on-site or hybrid)",
  email: "karandeep.singh2427@gmail.com",
  phone: "+49 151 54094870",
  linkedin: "https://www.linkedin.com/in/karandeepsingh2/",
  github: "https://github.com/karansingh2427",
  everybuild: "https://everybuild.ai",
  karuna: "https://www.karuna-space.com/",
  karunaEmail: "karan@karuna-space.com",
  about: [
    "I work at Bayer in Monheim, as Global Project & Program Lead and Product Owner. The job is regulatory digital transformation in life sciences: getting label and registration data off paper, and putting AI into the workflows the department actually runs. I have been at Bayer since 2018, including Pharma R&D IT in Leverkusen before this role.",
    "For EPA use-summary tables, regulatory managers were spending 100+ hours building the tables by hand from pesticide-label PDFs. The system now in production drafts those tables in a few minutes. Managers only spot-check them, which takes minutes, so the submission gets to market faster. A run costs about $0.50–$0.75 per label. I owned that workflow from the manual process through to the live system. A second system is in production for country registration portfolios. It reads a safety data sheet and drafts the toxicology and ecotoxicology sections, which are most of the work per active ingredient. A reviewer still signs that off. A third, for AgriGuide, checks each digital label against the approved document before a person publishes it. All three ship with the same guardrails: kill switch, cost cap, audit trail.",
    "The scale around it is the label-data platform: 27 countries, more than 100 labels a quarter, a bit over €500k a year, vendor contracts over €250k. I lead the global digital label programme. The mission is to turn static labels into trusted, structured data that people, systems and machines can reuse. AgriGuide is the EU project, live at agriguide.eu with BASF, Syngenta and Corteva. The same programme runs in APAC, North America, ANZ and LATAM. Structured authoring cut label-authoring effort by about 40–50%. Bayer is working toward a digitised EU portfolio by 2028. Separately, I keep a portable AI Pre-Flight checklist — a generic version distilled from shipping agents in regulated work — so the next agent does not reinvent governance from scratch. Outside Bayer, I am founding a regulatory-data startup in stealth, I ran my own study on when a frontier model is worth its cost, and I build agents: Chiku, my personal agent, and agents for a sales team and a yoga school.",
    "Before Bayer I did a PhD in physics at Cologne and Jülich, on nanoparticles and red blood cells. Outside work I teach yoga, meditation and breathwork at Karuṇā Space.",
  ],
  openTo: [
    "Global Project / Program Lead",
    "Product Owner / AI Product Owner",
    "Agentic AI Enablement / Transformation",
    "Digital Transformation Manager",
  ],
  openToSectors:
    "Life sciences, regulatory sciences, R&D, pharma and medtech",
  featuredSkills: [
    {
      name: "AI in the department",
      proof:
        "Systems deployed into life sciences regulatory workflows, so submissions and label data move faster without dropping the human check.",
    },
    {
      name: "Digital transformation",
      proof:
        "The point is the department's cycle time: less transcription across the portfolio, and regulatory information that can be reused instead of retyped.",
    },
    {
      name: "Regulated documents",
      proof:
        "Pesticide labels, country registration files, and the platform those labels sit on. The rules are fussy, and the fussy parts are the job.",
    },
    {
      name: "Running the work",
      proof:
        "Roadmap, backlog, budget, vendors, steering meetings. The unglamorous half, and the half that keeps a tool alive after the demo.",
    },
    {
      name: "Safe enough to run",
      proof:
        "Kill switch, spend cap, audit trail, human sign-off — and a portable AI Pre-Flight checklist I distilled from shipping agents in regulated work (not an official standard; a generic version I reuse on each new agent).",
    },
  ],
  capabilities: [
    {
      title: "AI systems",
      items: [
        "Production extraction for regulatory files",
        "PDF and Excel, written back into the templates teams already use",
        "Human review before anything is submitted",
        "Kill switch, spend cap, source on every cell",
      ],
    },
    {
      title: "Department rollout",
      items: [
        "Fitted to the existing regulatory process",
        "Training for the people who own the submission",
        "Measured on cycle time, not on a demo",
        "Same pattern reused across workflows, not one-off builds",
      ],
    },
    {
      title: "Programme",
      items: [
        "Product owner for the label platform",
        "Backlog and acceptance criteria",
        "Budget and vendor contracts",
        "Steering updates that say what slipped",
      ],
    },
    {
      title: "Tools and languages",
      items: [
        "Cursor, Claude, Copilot",
        "Cloudflare, Jira, Confluence",
        "English and German, full professional",
        "Hindi and Punjabi",
      ],
    },
  ],
  impact: [
    {
      metric: "In production",
      label: "across regulatory work",
      detail:
        "AI extraction is deployed inside Bayer life sciences regulatory work, on the submissions and registration files the department is responsible for.",
    },
    {
      metric: "100+ hrs",
      label: "no longer spent by hand",
      detail:
        "Regulatory managers spent 100+ hours building EPA use-summary tables by hand from pesticide-label PDFs. Those tables are now drafted in a few minutes, then spot-checked. About $0.50–$0.75 per label, and the submission gets to market faster.",
    },
    {
      metric: "1,500+",
      label: "labels on AgriGuide",
      detail:
        "AgriGuide is the EU project in the global digital label programme I lead. Already published on agriguide.eu, with BASF, Syngenta, Corteva and others. The programme also runs in APAC, North America, ANZ and LATAM. Bayer is working toward a digitised EU portfolio by 2028.",
    },
    {
      metric: "€500k+",
      label: "a year on the platform",
      detail:
        "Label data across 27 countries. More than 100 labels a quarter, and vendor contracts over €250k.",
    },
  ],
  experience: [
    {
      org: "Bayer AG",
      place: "Monheim am Rhein, Germany",
      period: "08/2021 – Present",
      role: "Global Project & Program Lead and Product Owner, label data and AI tools",
      bullets: [
        "Product owner for the label-data platform used in 27 countries. About €500k a year, vendor contracts over €250k, and a backlog aimed at more than 100 labels a quarter.",
        "Three production AI systems in life sciences regulatory workflows, all with a person checking the output. One drafts EPA use-summary tables. Another drafts toxicology and ecotoxicology in country registration workbooks from safety data sheets.",
        "The third checks digital labels against the approved document before they go onto AgriGuide. Rule checks on the safety and legal blocks, a model for the rest, and it never publishes. On a planted-error test it caught 65 of 65 mistakes.",
        "The use-summary agent takes any number of pesticide labels. The schema stays at 28 columns, and the row count follows the labels. On a gold-standard check of five labels, 149 pages became 155 rows, at 88% field-level accuracy against an expert table, with source text on every cell, a kill switch and a spend cap.",
        "I lead the global digital label programme. AgriGuide is the EU project, live at agriguide.eu, with Bayer, BASF, Syngenta and Corteva. I worked the tech and reference-data streams there, and lined up IT, Marketing and Product Supply across Bayer's countries. The programme also runs in APAC, North America, ANZ and LATAM.",
      ],
    },
    {
      org: "Bayer AG",
      place: "Leverkusen, Germany",
      period: "06/2018 – 07/2021",
      role: "Project & Product Manager, Pharma R&D IT",
      bullets: [
        "Led PIx Portfolio Tracking (PIx PT) at Bayer Pharma R&D IT. It tracked every Pharma indication from Phase 0 to Phase 2, from what the labs asked for through to a release they could use. About 500–1,000 researchers, about €1 million, and a steering committee watched the money. PIx was connected to that tracking.",
        "I was one of the business analysts on the PIx platform, and did data analysis for a PIx module.",
        "I was the person in the middle for PIx PT: scientists, the business, and the teams doing the work. Requests became a roadmap, user stories and a scope we could ship, with Scrum, Kanban, testing and training.",
      ],
    },
    {
      org: "Forschungszentrum Jülich",
      place: "Jülich, Germany",
      period: "08/2014 – 05/2018",
      role: "International Helmholtz Research Fellow (Doctoral Researcher)",
      bullets: [
        "Four years on how nanoparticles sit on red blood cells, using large molecular simulations. The applied question was malaria.",
        "Published the work, and talked about it in public, including a Science Slam.",
      ],
    },
  ],
  education: [
    {
      title: "PhD in Physics",
      detail:
        "University of Cologne (2014–2018); dissertation at Forschungszentrum Jülich. International Helmholtz Research Fellowship.",
    },
    {
      title: "Five-Year Dual BS-MS in Physics",
      detail:
        "IISER Mohali, India (2009–2014). INSPIRE Scholarship (Government of India).",
    },
  ],
  training: [
    "Generative AI for Business Leaders (2025)",
    "AI For Everyone · Data Science in Real Life",
    "AI workflows, learned by shipping them at Bayer",
    "Mindfulness Life Coach",
  ],
  publication:
    "Nanoparticle-decorated erythrocytes reveal that particle size controls the extent of adsorption, cell shape, and cell deformability",
  honors: [
    "Graduate Fellowship at Forschungszentrum Jülich",
    "INSPIRE Scholarship",
    "S. N. Bose Scholars Program",
    "DAAD RISE Program",
  ],
  beyond: {
    title: "Karuṇā Space",
    tagline: "Breathe. Awaken. Belong.",
    blurb:
      "Separate from Bayer. I teach yoga, meditation, breathwork and coaching, and I run the sessions myself. If you want the longer version, it is on karuna-space.com.",
    offerings: [
      "Yoga",
      "Meditation",
      "Breathwork",
      "Sound Healing",
      "Chi Nei Tsang",
      "Coaching",
    ],
  },
} as const;
