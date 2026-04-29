// Mock data for SovrenAI

export const MOCK_USER = {
  name: "Alex Chen",
  email: "alex@sovrenai.com",
  avatar: "AC",
  plan: "Pro",
};

export const MOCK_STATS = [
  { label: "Accuracy", value: "93.9%", icon: "target" },
  { label: "Words Verified", value: "834K+", icon: "check" },
  { label: "Analysis Time", value: "<2s", icon: "clock" },
];

export const MOCK_BROWSER_EXAMPLES = [
  {
    text: "The Earth orbits the Sun at an average distance of 93 million miles.",
    label: "Established Fact",
    tier: "established",
    confidence: 97,
  },
  {
    text: "Classical music is more intellectually stimulating than modern pop.",
    label: "Personal Opinion",
    tier: "opinion",
    confidence: 91,
  },
  {
    text: "Drinking alkaline water cures cancer and reverses aging.",
    label: "Unsupported Claim",
    tier: "unsupported",
    confidence: 88,
  },
];

export const PRICING_TIERS = [
  {
    name: "Free",
    price: 0,
    period: "forever",
    description: "Perfect for individuals exploring truth-checking.",
    highlight: false,
    features: [
      "100 analyses per month",
      "Basic tier classification",
      "3 truth receipt exports",
      "Standard response time",
      "Community support",
      "Web app access",
    ],
    cta: "Get Started Free",
    ctaVariant: "outline" as const,
  },
  {
    name: "Pro",
    price: 19,
    period: "month",
    description: "For power users who need reliable fact-checking daily.",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited analyses",
      "All 5 tier classifications",
      "Unlimited truth receipt exports",
      "Priority response time (<2s)",
      "Confidence score breakdowns",
      "API access (1,000 req/mo)",
      "Email support",
      "Document audit (up to 50 pages)",
    ],
    cta: "Start Pro Trial",
    ctaVariant: "accent" as const,
  },
  {
    name: "Business",
    price: 79,
    period: "month",
    description: "For teams and organizations requiring enterprise-grade analysis.",
    highlight: false,
    features: [
      "Everything in Pro",
      "Unlimited API access",
      "Team workspace (up to 25 users)",
      "Custom model fine-tuning",
      "Bulk document processing",
      "SSO & SAML authentication",
      "Dedicated account manager",
      "SLA guarantee (99.9% uptime)",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    ctaVariant: "outline" as const,
  },
];

export const SIDEBAR_SECTIONS = [
  {
    title: "Flagship",
    items: [
      { label: "OS", icon: "Layout", href: "/app/os" },
      { label: "Create", icon: "Sparkles", href: "/app/create" },
      { label: "Word Processor", icon: "FileText", href: "/app/word-processor" },
      { label: "Idea Expander", icon: "GitBranch", href: "/app/idea-expander" },
      { label: "Document Builder", icon: "File", href: "/app/document-builder" },
    ],
  },
  {
    title: "Analyze",
    items: [
      { label: "Claim Receipt", icon: "Check", href: "/app/truth-receipt" },
      { label: "Document Audit", icon: "FileCode", href: "/app/document-audit" },
      { label: "Code", icon: "Terminal", href: "/app/code" },
    ],
  },
  {
    title: "System",
    items: [
      { label: "Analytics", icon: "Activity", href: "/app/analytics" },
      { label: "Inventory", icon: "Folder", href: "/app/inventory" },
      { label: "Standards", icon: "Star", href: "/app/standards" },
    ],
  },
  {
    title: "Links",
    items: [
      { label: "API", icon: "GitFork", href: "/app/api" },
      { label: "Reader", icon: "Eye", href: "/app/reader" },
      { label: "Settings", icon: "Settings", href: "/app/settings" },
    ],
  },
];

export const MOCK_CHAT_MESSAGES = [
  {
    id: "1",
    role: "user" as const,
    content: "Is it true that humans only use 10% of their brains?",
    timestamp: "10:32 AM",
  },
  {
    id: "2",
    role: "assistant" as const,
    content:
      "**Verdict: Unsupported Claim** — This is a widely circulated myth with no scientific basis.\n\nBrain imaging studies using fMRI and PET scans consistently show that virtually all regions of the brain have some function and are active over the course of a day. While not every neuron fires simultaneously (which would cause a seizure), there is no evidence that 90% of the brain is dormant or unused.\n\nThe origin of this myth is unclear — it may stem from misquoted research by psychologist William James or early neuroscience misinterpretations.\n\n**Confidence: 96%** | Sources: NIH, Scientific American, Nature Neuroscience",
    timestamp: "10:32 AM",
  },
  {
    id: "3",
    role: "user" as const,
    content: "What about the claim that coffee stunts your growth?",
    timestamp: "10:35 AM",
  },
  {
    id: "4",
    role: "assistant" as const,
    content:
      "**Verdict: Contested** — Limited evidence, largely debunked but not fully settled.\n\nThe claim that coffee stunts growth in children has been studied but not confirmed. Early concerns stemmed from caffeine's effect on calcium absorption, but large-scale longitudinal studies have not found a meaningful correlation between moderate coffee consumption and reduced height in adolescents.\n\nHowever, excessive caffeine intake in children is still discouraged for other health reasons (sleep disruption, cardiovascular effects).\n\n**Confidence: 74%** | Sources: Harvard Health, Journal of Pediatrics",
    timestamp: "10:35 AM",
  },
];

export const TRUTH_RECEIPT_SAMPLE =
  "The Great Wall of China is visible from space with the naked eye. Water boils at 100 degrees Celsius at sea level. Vaccines cause autism in children. Shakespeare wrote 37 plays during his lifetime. The human body replaces all its cells every 7 years. Eating carrots improves your night vision significantly.";

export const MOCK_TRUTH_RESULTS = [
  {
    sentence: "The Great Wall of China is visible from space with the naked eye.",
    tier: "unsupported" as const,
    label: "Unsupported Claim",
    confidence: 92,
    explanation: "Astronauts and scientific consensus confirm this is false — the wall is too narrow to be seen from orbit.",
  },
  {
    sentence: "Water boils at 100 degrees Celsius at sea level.",
    tier: "established" as const,
    label: "Established Fact",
    confidence: 99,
    explanation: "This is a fundamental physical constant verified by countless experiments worldwide.",
  },
  {
    sentence: "Vaccines cause autism in children.",
    tier: "unsupported" as const,
    label: "Unsupported Claim",
    confidence: 98,
    explanation: "The original 1998 Wakefield study was retracted; extensive research involving millions of children finds no link.",
  },
  {
    sentence: "Shakespeare wrote 37 plays during his lifetime.",
    tier: "measured" as const,
    label: "Measured",
    confidence: 81,
    explanation: "The commonly cited number is 37, though some scholars argue for 38 or 39 depending on attribution criteria.",
  },
  {
    sentence: "The human body replaces all its cells every 7 years.",
    tier: "contested" as const,
    label: "Contested",
    confidence: 68,
    explanation: "Cell replacement rates vary enormously by type — neurons can last a lifetime while gut cells replace in days.",
  },
  {
    sentence: "Eating carrots improves your night vision significantly.",
    tier: "opinion" as const,
    label: "Opinion / Misleading",
    confidence: 77,
    explanation: "Carrots contain beta-carotene which supports normal vision, but won't improve vision beyond baseline in healthy individuals.",
  },
];

export const STREAMING_STATUSES = [
  "Classifying your input…",
  "Searching the web…",
  "Cross-referencing sources…",
  "Generating response…",
  "Finalizing analysis…",
];

export const MODELS = [
  { id: "sonnet", label: "Sonnet", description: "Balanced speed & accuracy" },
  { id: "haiku", label: "Haiku", description: "Fastest responses" },
  { id: "opus", label: "Opus", description: "Maximum accuracy" },
];
