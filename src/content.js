import {
  BookOpen,
  BriefcaseBusiness,
  Check,
  Clock3,
  Download,
  Gauge,
  Globe2,
  LifeBuoy,
  LockKeyhole,
  Newspaper,
  Orbit,
  Search,
  Sparkles,
  Trophy,
  UserRound,
  Wifi
} from "lucide-react";

export const appStoreUrl =
  "https://apps.apple.com/us/app/briefly/id6768728439";

export const productModes = [
  {
    key: "home",
    label: "Home",
    icon: Newspaper,
    color: "#8f5cff",
    glow: "rgba(143, 92, 255, 0.35)",
    title: "Today in 60 Seconds",
    headline: "Five essential stories, explained with context.",
    detail: "Ask follow-ups, save what matters, and come back with your place intact.",
    meta: ["5 essentials", "Ask Briefly", "Saved reads"],
    preview: [
      { label: "Brief refreshed", value: "just now", detail: "Today in 60 Seconds" },
      { label: "Ask Briefly", value: "Why does this matter?", detail: "Plain-English context" },
      { label: "Saved story", value: "Middle East crisis", detail: "Synced to account" }
    ]
  },
  {
    key: "sports",
    label: "Sports",
    icon: Trophy,
    color: "#53a6ff",
    glow: "rgba(83, 166, 255, 0.32)",
    title: "Live sports pulse",
    headline: "Scores, fixtures, and match context without the clutter.",
    detail: "Follow the match, scan the table, and understand momentum quickly.",
    meta: ["Live scores", "Fixtures", "Standings"],
    preview: [
      { label: "Live", value: "2 - 1", detail: "Momentum, cards, and key events" },
      { label: "Fixtures", value: "Tonight", detail: "Upcoming matches in one scan" },
      { label: "Table", value: "+3 places", detail: "Standings without the noise" }
    ]
  },
  {
    key: "jobs",
    label: "Jobs",
    icon: BriefcaseBusiness,
    color: "#35e174",
    glow: "rgba(53, 225, 116, 0.28)",
    title: "Matched roles",
    headline: "Discover roles, save shortlists, and track applications.",
    detail: "Your saved and applied jobs stay tied to your account across devices.",
    meta: ["Match score", "Saved", "Applied"],
    preview: [
      { label: "iOS Developer", value: "91% match", detail: "Remote - Quik Hire Staffing" },
      { label: "Saved role", value: "Restored", detail: "Available after login" },
      { label: "Applied", value: "Tracked", detail: "Follows your account" }
    ]
  },
  {
    key: "books",
    label: "Books",
    icon: BookOpen,
    color: "#d982ff",
    glow: "rgba(217, 130, 255, 0.28)",
    title: "Reading orbit",
    headline: "Books, previews, goals, and reading time in one place.",
    detail: "Set a daily goal and Briefly tracks time while previews or readers are open.",
    meta: ["Daily goal", "Week", "Overall"],
    preview: [
      { label: "Daily reading", value: "30m goal", detail: "Tracked while previews are open" },
      { label: "This week", value: "2h 10m", detail: "Reading momentum visible" },
      { label: "Saved book", value: "Library", detail: "Restores on every device" }
    ]
  }
];

export const productLoop = [
  {
    icon: Newspaper,
    title: "Start with the brief",
    body: "Get the day in a short, edited read before opening the full source."
  },
  {
    icon: Search,
    title: "Ask what changed",
    body: "Use AI follow-ups for context instead of digging through tabs."
  },
  {
    icon: BriefcaseBusiness,
    title: "Act on opportunities",
    body: "Save roles, track applications, and keep your shortlist synced."
  },
  {
    icon: BookOpen,
    title: "Return to reading",
    body: "Preview books, set a goal, and keep time visible across sessions."
  }
];

export const featureFlow = [
  {
    icon: Sparkles,
    title: "Summaries that feel edited",
    body: "Briefly turns noisy sources into short, readable context across the things you already check every day."
  },
  {
    icon: Orbit,
    title: "One account, many surfaces",
    body: "Saved articles, saved jobs, applied roles, books, and reading progress restore when you sign in anywhere."
  },
  {
    icon: Gauge,
    title: "Fast enough to become a habit",
    body: "Scan the essentials, open what deserves attention, then leave without losing your place."
  }
];

export const syncItems = [
  { label: "Saved articles", icon: Newspaper },
  { label: "Saved jobs", icon: BriefcaseBusiness },
  { label: "Applied roles", icon: Check },
  { label: "Saved books", icon: BookOpen },
  { label: "Reading time", icon: Clock3 },
  { label: "Account restore", icon: Wifi }
];

export const trustNotes = [
  {
    label: "Account-backed memory",
    value: "Saved stories, jobs, applications, books, and reading time are designed to restore after login."
  },
  {
    label: "Public app polish",
    value: "Internal service status and fallback language stay behind the product surface."
  },
  {
    label: "Calm by default",
    value: "Briefly favors short context, readable surfaces, and fewer interruptions over infinite feed behavior."
  }
];

export const supportTopics = [
  {
    icon: UserRound,
    title: "Account access",
    body: "Use the same email or Apple sign-in you used in the app. Password resets are available from the login screen."
  },
  {
    icon: LockKeyhole,
    title: "Saved content",
    body: "Saved articles, saved jobs, applied roles, books, and reading progress restore when you sign back in."
  },
  {
    icon: Search,
    title: "App issues",
    body: "If content does not load, check your connection, reopen Briefly, then install the latest App Store update."
  },
  {
    icon: LifeBuoy,
    title: "Billing",
    body: "Purchases, subscriptions, refunds, and payment methods are managed through your Apple ID settings."
  }
];

export const navItems = [
  { label: "Experience", href: "/#experience" },
  { label: "Sync", href: "/#sync" },
  { label: "Support", href: "/support" }
];

export const worldPills = [
  { label: "News", icon: Globe2 },
  { label: "Sports", icon: Trophy },
  { label: "Jobs", icon: BriefcaseBusiness },
  { label: "Books", icon: BookOpen }
];
