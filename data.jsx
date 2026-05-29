// data.jsx — content for the AI ROI report widget
// All copy lifted from the source doc; no synthesis.

const REPORT_DATA = {
  hero: {
    eyebrow: "Rival Tech / Insights",
    title: "The researcher's guide to AI ROI",
    lead: "AI is already embedded in the daily work of most insights teams. The speed of adoption is striking — but the path to ROI is less straightforward.",
    meta: [
      { label: "Read time", value: "8 min" },
      { label: "Format", value: "Report + worksheet" },
      { label: "Audience", value: "Insights leaders" },
    ],
  },

  stats: [
    {
      num: 62, suffix: "%",
      label: "of respondents said most or some of their insights team was using AI — up from 39% the year before.",
      source: "MRII",
    },
    {
      num: 98, suffix: "%",
      label: "of market research professionals now use AI tools in their work.",
      source: "Harris Poll, via VentureBeat",
    },
    {
      num: 72, suffix: "%",
      label: "use AI tools daily or more often.",
      source: "Harris Poll, via VentureBeat",
    },
    {
      num: 64, suffix: "%",
      label: "of researchers said the number of AI tools they use increased over the past year.",
      source: "Rival Technologies",
    },
  ],

  ladder: {
    intro: "The AI maturity ladder is a way to think about progress over time rather than a fixed state of adoption. The point is to build the habits, skills and proof points that help AI deliver value at each step — rather than a race to the top.",
    steps: [
      {
        tag: "Step 1",
        title: "Micro-wins",
        blurb: "Quick efficiency moments that prove AI is useful at all.",
        bullets: [
          "Faster summaries of long inputs",
          "Easier first-pass survey drafting",
          "Quicker internal memos and recaps",
        ],
      },
      {
        tag: "Step 2",
        title: "Workflow efficiency",
        blurb: "AI gets embedded in everyday work — not a one-off experiment.",
        bullets: [
          "Repeatable prompts and templates",
          "Less context-switching between tools",
          "Lower cost per project",
        ],
      },
      {
        tag: "Step 3",
        title: "Quality & productivity",
        blurb: "Output gets stronger, not just faster. Quality compounds with practice.",
        bullets: [
          "Sharper questions and angles",
          "Better recommendations",
          "More room for thinking and judgment",
        ],
      },
      {
        tag: "Step 4",
        title: "Interoperability",
        blurb: "AI threads across the insights stack — not stuck in one tool.",
        bullets: [
          "Shared knowledge bases",
          "Connected research, analysis and reporting",
          "Standards for review and security",
        ],
      },
      {
        tag: "Step 5",
        title: "Enterprise impact",
        blurb: "Insights work shapes decisions and outcomes beyond the team.",
        bullets: [
          "Influence on product and brand strategy",
          "Faster, more confident calls",
          "AI-supported work the business can trust",
        ],
      },
    ],
  },

  moves: [
    {
      title: "Define the outcome before you choose the tool",
      body: "Teams often get pulled toward new tools because the features look impressive or the use cases sound broad. A better starting point is to define the result that matters most — whether that is time saved, lower cost, better quality or faster delivery. Once the desired outcome is clear, it becomes easier to evaluate where AI can help and how success should be measured. This kind of discipline makes it easier to separate useful experiments from random activity.",
      checklistLabel: "Questions worth answering early",
      checklist: [
        "What business problem are we trying to solve?",
        "Where is the biggest drag on time or cost today?",
        "What would a meaningful improvement look like?",
        "How will we know if the pilot worked?",
        "Who owns the result?",
      ],
    },
    {
      title: "Map AI against the jobs your team already does",
      body: "AI becomes far more useful when it is tied to real work, identifying where AI belongs based on \u201Cjobs to be done.\u201D For insights teams, that might mean research design, data processing, analysis, reporting, stakeholder communication or internal planning. Looking at the work this way helps teams avoid vague AI ambitions and focus on the workflows that can actually benefit from support — and where the gains in efficiency, cost or quality are biggest.",
      checklistLabel: "Useful categories to map",
      checklist: [
        "Design and setup of research",
        "Data processing and synthesis",
        "Reporting and delivery",
        "Internal communications",
        "Stakeholder engagement",
      ],
    },
    {
      title: "Treat time savings as the entry point, not the end goal",
      body: "Time savings and cost savings are often the easiest returns to spot, which is why they show up early on the ladder. AI can remove some of the mundane, low-judgment work that slows research teams down — report writing, summarizing long text, organizing inputs, packaging insights. Saving time matters, but the larger value comes from what that time makes possible. The value of an insights team still rests on thinking, judgment and influence. AI supports that work best when it creates more room for it.",
      checklistLabel: "When repetitive work shrinks, researchers can spend more energy on",
      checklist: [
        "Framing stronger questions",
        "Exploring more possible angles",
        "Tailoring insights for different stakeholders",
        "Building better recommendations",
        "Thinking more creatively about what the data means",
      ],
    },
    {
      title: "Build trust into the workflow before you scale",
      body: "A faster workflow does not create value if the output cannot be trusted. Hallucinations, weak sourcing and polished-but-shallow output can undermine confidence quickly — which is why teams need review habits that hold up under real-world pressure. If a team wants to operationalize AI, trust has to be built into the design through review, security and responsible use.",
      checklistLabel: "Practical ways to reduce risk",
      checklist: [
        "Read the output before sharing it",
        "Ask the model to cite its sources",
        "Ask for direct quotes when summarizing reports",
        "Give it permission to say it does not know",
        "Stay close to the underlying data",
        "Keep approved materials, templates and examples in a structured knowledge base",
      ],
    },
    {
      title: "Build capability in parallel with adoption",
      body: "The teams making the most progress with AI are building the skills and habits that let the tools they're adopting produce lasting value. That includes prompt crafting, data literacy, AI tool proficiency, automation skills, basic API awareness and security judgment. It also requires a mindset shift toward using AI as a copilot, building skills continuously and prioritizing critical thinking — so researchers can spend less time on busywork and more time on high-level strategy.",
      checklistLabel: "Useful ways to build momentum",
      checklist: [
        "Run pilots alongside current workflows",
        "Compare AI-supported outputs with existing approaches",
        "Create regular checkpoints to review progress",
        "Share prompts, templates and examples across the team",
        "Build internal playbooks around what works",
        "Give teams time to experiment, learn and refine",
      ],
    },
  ],

  conclusion: {
    eyebrow: "The takeaway",
    title: "For insights teams, AI ROI comes from focus more than volume.",
    body: "The strongest results tend to come from clear use cases, practical measurement and a willingness to build on what works.",
    cta: "Use the worksheet to evaluate use cases, define measurable outcomes and decide what to test, adopt or scale next.",
  },
};

window.REPORT_DATA = REPORT_DATA;
