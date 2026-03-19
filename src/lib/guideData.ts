import type { ReactNode } from "react";
import type { BadgeTone } from "@/components/Badge";
import type { NavbarSection } from "@/components/Navbar";

export type GuideBadge = {
  label: string;
  tone?: BadgeTone;
  icon?: ReactNode;
};

export type GuideTag = { label: string; icon: string };

export type GuideCard = {
  title: string;
  description: string;
  href?: string;
  badges?: GuideBadge[];
  tags?: GuideTag[];
  tip?: string;
};

export type GuideSection = {
  id: string;
  label: string;
  subtitle?: string;
  badge?: GuideBadge;
  cards: GuideCard[];
};

export const navSections: NavbarSection[] = [
  { id: "resources", label: "Resources" },
  { id: "food", label: "Best Food Spots" },
  { id: "study", label: "Study Spots" },
  { id: "getting-around", label: "Getting Around" },
  { id: "hockey", label: "Hockey / School Spirit" },
  { id: "instagram", label: "Instagram Accounts" },
  { id: "student-life", label: "Student Life" },
  { id: "clubs", label: "Clubs" },
  { id: "classes", label: "Classes" },
  { id: "nuworks", label: "NUWorks & Co-op" },
  { id: "senior-advice", label: "Senior Advice" },
];

export const guideSections: GuideSection[] = [
  {
    id: "resources",
    label: "Resources",
    subtitle:
      "The \"where do I find that?\" links you'll use constantly your first semester.",
    badge: { label: "must know", tone: "outline", icon: "🐾" },
    cards: [
      {
        title: "Husky ID",
        description:
          "Your Husky Card gets you into buildings, meals, and helps unlock lots of campus services.",
        href: "https://www.northeastern.edu/onecard/",
        badges: [
          { label: "must know", tone: "red", icon: "🎓" },
          { label: "husky dollars", tone: "neutral", icon: "$" },
        ],
      },
      {
        title: "Northeastern Student Hub",
        description:
          "A single place to check announcements, holds, and important student info.",
        href: "https://my.northeastern.edu/",
        badges: [{ label: "student deal", tone: "neutral", icon: "⚡" }],
      },
      {
        title: "Canvas",
        description:
          "Your course hub for assignments, readings, and (yes) late-night submissions.",
        href: "https://canvas.northeastern.edu/",
        badges: [{ label: "must know", tone: "outline", icon: "📚" }],
      },
      {
        title: "Academic Calendar",
        description:
          "Deadlines, exam periods, and important dates - so you're never surprised.",
        href: "https://www.northeastern.edu/registrar/academic-calendar/",
        badges: [{ label: "cheap", tone: "neutral", icon: "🧘" }],
      },
      {
        title: "Registering for Classes",
        description:
          "Your on-ramp to adding/dropping classes and planning your semester.",
        href: "https://registrar.northeastern.edu/group/registration/",
        badges: [{ label: "student deal", tone: "outline", icon: "🗓️" }],
      },
    ],
  },
  {
    id: "food",
    label: "Best Food Spots",
    subtitle:
      "Quick wins for meal plans, budget-friendly bites, and \"I need food now\" moments.",
    badge: { label: "cheap", tone: "red", icon: "🍜" },
    cards: [
      {
        title: "Mamacita",
        description:
          "Bold Mexican favorites and a fun vibe for when you want more than cafeteria-level comfort.",
        href:
          "https://www.google.com/maps/search/?api=1&query=Mamacita+near+Northeastern+University",
        tags: [
          { label: "cheap", icon: "💸" },
          { label: "husky dollars", icon: "💳" },
          { label: "comfort food", icon: "🌯" },
        ],
        tip: "go before 12 or it's packed",
      },
      {
        title: "Wings Over",
        description:
          "Wings + crunch. Note: ask for the $12 student deal when ordering.",
        href:
          "https://www.google.com/maps/search/?api=1&query=Wings+Over+near+Northeastern+University",
        tags: [
          { label: "cheap", icon: "💸" },
          { label: "husky dollars", icon: "💳" },
          { label: "student deal", icon: "🎓" },
          { label: "late-night", icon: "🍗" },
        ],
        tip: "ask for the $12 student deal!",
      },
      {
        title: "Symphony Sushi",
        description:
          "Easy sushi pick when you want something fresh without overthinking it.",
        href:
          "https://www.google.com/maps/search/?api=1&query=Symphony+sushi+near+Northeastern+University",
        tags: [{ label: "comfort food", icon: "🌯" }],
      },
      {
        title: "Pressed Cafe",
        description:
          "Sandwich/juice/quick-bite energy for when you need a fast reset between classes.",
        href:
          "https://www.google.com/maps/search/?api=1&query=Pressed+Cafe+near+Northeastern+University",
        tags: [{ label: "quick bite", icon: "⚡" }],
      },
      {
        title: "Oakleaf",
        description:
          "Great coffee and a cozy, community-forward stop. (Also: a solid study break.)",
        href:
          "https://www.google.com/maps/search/?api=1&query=Oakleaf+near+Northeastern+University",
        tags: [
          { label: "woman-owned", icon: "🧑‍🍳" },
          { label: "study spot", icon: "☕" },
        ],
        tip: "perfect place to sit for 2+ hours",
      },
      {
        title: "Farmer's Horse",
        description:
          "A farmers-market-style meal option for when you want something hearty and wholesome.",
        href:
          "https://www.google.com/maps/search/?api=1&query=Farmers+horse+near+Northeastern+University",
        tags: [{ label: "comfort food", icon: "🌯" }],
      },
    ],
  },
  {
    id: "study",
    label: "Study Spots",
    subtitle:
      "Where you can focus, collaborate, or quietly disappear (in the best way).",
    badge: { label: "study mode", tone: "neutral", icon: "🧠" },
    cards: [
      {
        title: "Snell Library (hours & building info)",
        description:
          "Quiet study energy with built-in academic momentum. Check hours first.",
        href:
          "https://library.northeastern.edu/ideas/about-snell-library/hours/",
        badges: [{ label: "must know", tone: "outline", icon: "📖" }],
      },
      {
        title: "Rooms & Spaces (reserve/booking hub)",
        description:
          "Find study rooms and spaces - and (when needed) reserve them.",
        href: "https://library.northeastern.edu/ideas/rooms-spaces/",
        badges: [{ label: "student deal", tone: "neutral", icon: "🗝️" }],
      },
      {
        title: "University Library Locations",
        description:
          "Snell and Olin - plus other library resources you'll want during crunch time.",
        href: "https://library.northeastern.edu/library-locations/",
        badges: [{ label: "must know", tone: "outline", icon: "🏛️" }],
      },
    ],
  },
  {
    id: "getting-around",
    label: "Getting Around",
    subtitle:
      "Transit, shuttles, and bike options - so campus doesn't feel huge.",
    badge: { label: "easy travel", tone: "outline", icon: "🧭" },
    cards: [
      {
        title: "MBTA routes (T map all in one place)",
        description:
          "Your go-to for figuring out subway/bus routes in Boston.",
        href: "https://www.mbta.com/routes",
        badges: [{ label: "must know", tone: "outline", icon: "🚇" }],
      },
      {
        title: "Husky Card MBTA / U-Pass info",
        description:
          "Details on the MBTA pass program and how it works for students.",
        href: "https://huskycard.northeastern.edu/mbta/",
        badges: [
          { label: "husky dollars", tone: "neutral", icon: "$" },
          { label: "student deal", tone: "outline", icon: "🎟️" },
        ],
      },
      {
        title: "Northeastern commuting services (home base)",
        description:
          "One page for the essentials: shuttle/transit tips and planning help.",
        href: "https://www.northeastern.edu/commutingservices/",
        badges: [{ label: "must know", tone: "outline", icon: "🗺️" }],
      },
      {
        title: "Blue Bikes (bike share + discounted membership)",
        description:
          "A simple way to get around when you want to bike instead of wait.",
        href:
          "https://www.northeastern.edu/commutingservices/bicycling/discounted-blue-bike-sharing-program/",
        badges: [{ label: "cheap", tone: "neutral", icon: "🚲" }],
      },
    ],
  },
  {
    id: "hockey",
    label: "Hockey / School Spirit",
    subtitle: "If you want to feel the Huskies vibe fast, start here.",
    badge: { label: "Go Huskies", tone: "red", icon: "🏒" },
    cards: [
      {
        title: "NU Huskies Men's Ice Hockey",
        description:
          "Schedules, news, and everything you need to jump into hockey season.",
        href: "https://nuhuskies.com/sports/mens-ice-hockey",
        badges: [{ label: "must know", tone: "red", icon: "🐾" }],
      },
      {
        title: "Hockey East (league overview)",
        description:
          "Understand the teams and matchups your hockey schedule is made of.",
        href: "https://www.hockeyeastonline.com/",
        badges: [{ label: "student deal", tone: "neutral", icon: "📣" }],
      },
      {
        title: "NU Athletics home",
        description:
          "Follow all sports, not just the hockey highlights.",
        href: "https://nuhuskies.com/",
        badges: [{ label: "must know", tone: "outline", icon: "🏟️" }],
      },
    ],
  },
  {
    id: "instagram",
    label: "Instagram Accounts to Follow",
    subtitle:
      "A low-effort way to learn about events, opportunities, and campus energy.",
    badge: { label: "follow up", tone: "neutral", icon: "📱" },
    cards: [
      {
        title: "Northeastern University",
        description: "Campus updates, student wins, and big moments.",
        href: "https://www.instagram.com/northeastern/",
        badges: [{ label: "must know", tone: "outline", icon: "📰" }],
      },
      {
        title: "NU Athletics",
        description: "Go Huskies content and game-day energy.",
        href: "https://www.instagram.com/nuathletics/",
        badges: [{ label: "must know", tone: "outline", icon: "🏒" }],
      },
      {
        title: "NU Admissions",
        description: "Good vibes, tips, and the things incoming students should know.",
        href: "https://www.instagram.com/nuadmissions/",
        badges: [{ label: "student deal", tone: "neutral", icon: "🎓" }],
      },
      {
        title: "Career Design (NUWorks)",
        description:
          "Co-op/internship tips, events, and \"what to do next\" reminders.",
        href: "https://www.instagram.com/careerdesignnu/",
        badges: [{ label: "must know", tone: "outline", icon: "💼" }],
      },
      {
        title: "Husky Card / campus connections",
        description:
          "Transit info and student service updates (great for day-one questions).",
        href: "https://www.instagram.com/nuhuskycard/",
        badges: [{ label: "cheap", tone: "neutral", icon: "🧾" }],
      },
    ],
  },
  {
    id: "student-life",
    label: "Student Life",
    subtitle:
      "Support resources + community: the stuff that keeps you steady semester to semester.",
    badge: { label: "you've got this", tone: "outline", icon: "🫶" },
    cards: [
      {
        title: "NU Student Life (main hub)",
        description:
          "Programs, explore pages, and the \"what's happening on campus?\" entry point.",
        href: "https://studentlife.northeastern.edu/",
        badges: [{ label: "must know", tone: "outline", icon: "🌟" }],
      },
      {
        title: "Counseling & Psychological Services (CAPS)",
        description:
          "Mental health support and resources for when you need it most.",
        href: "https://uhcs.northeastern.edu/counseling-services/find-at-northeastern/",
        badges: [{ label: "student deal", tone: "neutral", icon: "🧠" }],
      },
      {
        title: "Disability Access Services (DAS)",
        description:
          "Accommodation support and accessibility resources.",
        href: "https://www.northeastern.edu/drc/",
        badges: [{ label: "must know", tone: "outline", icon: "♿" }],
      },
      {
        title: "Housing & Residential Life",
        description:
          "Where to live, how housing works, and the vibe of campus communities.",
        href: "https://housing.northeastern.edu/",
        badges: [{ label: "cheap", tone: "neutral", icon: "🏠" }],
      },
    ],
  },
  {
    id: "clubs",
    label: "Clubs",
    subtitle:
      "Find your people, meet them early, and join something that feels fun (and useful).",
    badge: { label: "join early", tone: "red", icon: "🤝" },
    cards: [
      {
        title: "NU Engage (Involvement Network)",
        description:
          "Search thousands of organizations and jump into events and meetings.",
        href: "https://neu.campuslabs.com/engage",
        badges: [{ label: "must know", tone: "outline", icon: "🗂️" }],
      },
      {
        title: "Campus events calendar (via Engage)",
        description:
          "A quick way to discover events happening this week.",
        href: "https://neu.campuslabs.com/engage/events",
        badges: [{ label: "student deal", tone: "neutral", icon: "📅" }],
      },
    ],
  },
  {
    id: "classes",
    label: "Classes",
    subtitle:
      "Your academic tools: where to register, what to check, and how to stay organized.",
    badge: { label: "planner mode", tone: "outline", icon: "🗓️" },
    cards: [
      {
        title: "Canvas (classwork + deadlines)",
        description:
          "Where most of your assignments, quizzes, and course announcements live.",
        href: "https://canvas.northeastern.edu/",
        badges: [{ label: "must know", tone: "outline", icon: "📚" }],
      },
      {
        title: "Course Registration",
        description:
          "The system used for official registration and schedule actions.",
        href: "https://reg-prod.ec.northeast.edu/StudentRegistrationSsb/ssb/registration/registration",
        badges: [{ label: "student deal", tone: "neutral", icon: "✅" }],
      },
      {
        title: "Registrar (policies + scheduling help)",
        description:
          "For adds/drops, deadlines, and \"what counts for graduation?\" questions.",
        href: "https://registrar.northeastern.edu/group/registration/",
        badges: [{ label: "must know", tone: "outline", icon: "📄" }],
      },
    ],
  },
  {
    id: "nuworks",
    label: "NUWorks & Co-op",
    subtitle:
      "Your co-op/internship path starts earlier than you think - use these to get oriented.",
    badge: { label: "co-op ready", tone: "red", icon: "💼" },
    cards: [
      {
        title: "NUworks (student platform)",
        description:
          "Search and apply to co-op, internship, part-time, and full-time roles.",
        href: "https://nuworks.northeastern.edu",
        badges: [
          { label: "must know", tone: "red", icon: "🐾" },
          { label: "student deal", tone: "neutral", icon: "🚀" },
        ],
      },
      {
        title: "Co-op for students (overview)",
        description:
          "How co-op works, key dates, and what to expect throughout your journey.",
        href: "https://www.northeastern.edu/co-op/inside-co-op/",
        badges: [{ label: "must know", tone: "outline", icon: "🧭" }],
      },
      {
        title: "Career Development resources",
        description:
          "Guidance for interviews, job search strategy, and career planning.",
        href: "https://www.northeastern.edu/career/",
        badges: [{ label: "student deal", tone: "neutral", icon: "🎯" }],
      },
    ],
  },
  {
    id: "senior-advice",
    label: "Senior Advice",
    subtitle:
      "A few things we wish we knew sooner - so your first semesters feel easier.",
    badge: { label: "you got this", tone: "outline", icon: "🎓" },
    cards: [
      {
        title: "Start your co-op plan sooner than you think",
        description:
          "Use the first weeks to learn the systems (NUworks + career resources), then build momentum.",
        badges: [{ label: "must know", tone: "red", icon: "🐾" }],
      },
      {
        title: "Pick 1–2 routines (not 10)",
        description:
          "A weekly study rhythm beats last-minute chaos every time.",
        badges: [{ label: "cheap", tone: "neutral", icon: "🧠" }],
      },
      {
        title: "Join something before you feel ready",
        description:
          "Most people are just as nervous as you. Showing up is the whole secret.",
        badges: [{ label: "student deal", tone: "outline", icon: "🤝" }],
      },
      {
        title: "Ask for help early (it's a flex)",
        description:
          "Office hours, tutoring, advising - using support makes you stronger, not \"behind.\"",
        badges: [{ label: "must know", tone: "outline", icon: "🫶" }],
      },
    ],
  },
];

