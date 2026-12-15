/**
 * Multi-Branch & Multi-Niche Configuration Schema
 * Swap or append configs here to adapt this landing engine for other branches
 * (Noida, Delhi, Jaipur) or other local businesses.
 */
export const siteConfig = {
  brand: {
    name: "Fighting Choice",
    cityLabel: "Gurugram",
    badgeText: "Sector 110 & Sector 28 • Gurugram",
    tagline: "From First-Time Beginner to Confident Fighter",
    heroHeadline: "Train Real Combat in Gurugram.",
    heroSubheadline:
      "MMA, Muay Thai, Boxing, Kickboxing, BJJ & Taekwondo — structured coaching for adults, kids, and fitness goals across Sector 110 & Sector 28.",
    phoneDisplay: "+91 81013 13713",
    whatsappDigits: "918101313713",
    previewModeNote:
      "Concept Preview Demo • Built for Fighting Choice Gurugram • Sample timings & studio visuals shown pending branch approval.",
  },

  branches: [
    {
      id: "sec-110",
      shortName: "Sector 110",
      fullName: "Sector 110 — New Palam Vihar",
      address:
        "B71, Phase 2, Northern Peripheral Rd, Block D, New Palam Vihar Phase 2, Sector 110, Gurugram, Haryana 122017",
      landmark: "Right off Dwarka Expressway / Northern Peripheral Road",
      mapsQueryUrl:
        "https://www.google.com/maps/search/?api=1&query=Fighting+Choice+Sector+110+New+Palam+Vihar+Gurugram",
      sampleTimings: [
        { label: "Morning Batches", value: "6:30 AM – 9:30 AM (Sample)" },
        { label: "Kids & Youth", value: "4:30 PM – 6:00 PM (Sample)" },
        { label: "Evening Combat", value: "6:00 PM – 9:00 PM (Sample)" },
      ],
      facilities: ["Competition Mats", "Heavy Bag Rack", "Cage Wall & Pads"],
    },
    {
      id: "sec-28",
      shortName: "Sector 28",
      fullName: "Sector 28 — Central Gurugram",
      address: "H. No. 137, Basement, Sector 28, Gurugram, Haryana 122002",
      landmark: "Accessible from MG Road & Golf Course Road belt",
      mapsQueryUrl:
        "https://www.google.com/maps/search/?api=1&query=Fighting+Choice+Sector+28+Gurugram",
      sampleTimings: [
        { label: "Morning Batches", value: "7:00 AM – 9:30 AM (Sample)" },
        { label: "Kids & Youth", value: "5:00 PM – 6:00 PM (Sample)" },
        { label: "Evening Combat", value: "6:00 PM – 9:00 PM (Sample)" },
      ],
      facilities: ["Padded Mat Floor", "Boxing & Thai Pads", "Beginner Friendly"],
    },
  ],

  disciplines: [
    {
      id: "mma",
      number: "01",
      name: "Mixed Martial Arts (MMA)",
      eyebrow: "Complete Striking + Grappling System",
      accent: "#e11d48",
      image: "./assets/mma-hero.jpg",
      imageAlt: "Modern MMA training octagon and heavy bags under dramatic arena lighting",
      summary:
        "Blend crisp stand-up striking, wall wrestling, takedown defense, and ground control into one cohesive combat system—scaled safely to your starting fitness.",
      highlights: [
        "Stance, range management & clean strike-to-takedown transitions",
        "Cage control, clinch escapes & positional awareness",
        "Beginner-safe drills with zero ego sparring pressure",
      ],
      tracks: {
        beginner: {
          label: "First-Timer Trial",
          focus: "Core guard, basic jab-cross combinations, safe sprawling & mat movement — zero prior fitness required.",
          duration: "60 Min Guided Session",
        },
        fitness: {
          label: "Fitness & Fat Loss",
          focus: "High-output pad intervals, bodyweight grappling circuits, and core conditioning that burns serious calories.",
          duration: "60 Min High Tempo",
        },
        competition: {
          label: "Fighter Track",
          focus: "Cage transitions, situational round sparring, takedown chaining & fight-camp conditioning.",
          duration: "90 Min Technical + Rounds",
        },
      },
    },
    {
      id: "muay-thai",
      number: "02",
      name: "Muay Thai",
      eyebrow: "The Art of Eight Limbs",
      accent: "#ea580c",
      image: "./assets/muay-thai.jpg",
      imageAlt: "Black leather Muay Thai heavy bag, curved Thai pads, and crimson hand wraps",
      summary:
        "Master authentic punches, roundhouse kicks, knees, elbows, and clinch balance through heavy Thai-pad rounds that sharpen timing and explosive power.",
      highlights: [
        "Authentic Thai kick mechanics, hip rotation & shin conditioning",
        "Clinch balance, sweeps & close-range knee/elbow entries",
        "Real coach-held Thai pad rounds for maximum accuracy",
      ],
      tracks: {
        beginner: {
          label: "First-Timer Trial",
          focus: "Hand-wrap basics, balanced Thai stance, crisp teep (push kick) & pad combinations.",
          duration: "60 Min Pad Fundamentals",
        },
        fitness: {
          label: "Fitness & Fat Loss",
          focus: "Explosive 3-minute heavy bag & Thai-pad rounds built to torch stamina and sharpen reflexes.",
          duration: "60 Min Pad Conditioning",
        },
        competition: {
          label: "Fighter Track",
          focus: "Clinch scoring, counter-kicking rhythms, check-and-return timing & controlled technical sparring.",
          duration: "90 Min Ring Craft",
        },
      },
    },
    {
      id: "boxing",
      number: "03",
      name: "Boxing",
      eyebrow: "Footwork, Speed & Head Movement",
      accent: "#dc2626",
      image: "./assets/boxing.jpg",
      imageAlt: "Matte black and crimson leather boxing gloves hanging over ring ropes",
      summary:
        "Build razor-sharp hand speed, slipping, pivots, and disciplined defense. Ideal for stress relief, shoulder endurance, and clean stand-up fundamentals.",
      highlights: [
        "Weight transfer, crisp jab mechanics & angle footwork",
        "Slips, rolls, parries & defensive pocket awareness",
        "Mitt work, shadowboxing & rhythm bag coordination",
      ],
      tracks: {
        beginner: {
          label: "First-Timer Trial",
          focus: "Proper fist alignment, footwork grid, jab-cross-hook mechanics & light mitt combinations.",
          duration: "60 Min Basics",
        },
        fitness: {
          label: "Fitness & Fat Loss",
          focus: "Skip-rope warmups, fast 3-minute punch-output drills & core stability blocks.",
          duration: "60 Min Cardio + Mitts",
        },
        competition: {
          label: "Fighter Track",
          focus: "Counter-punching setups, ring cutting, defensive shell drills & technical glove rounds.",
          duration: "90 Min Ring Work",
        },
      },
    },
    {
      id: "kickboxing",
      number: "04",
      name: "Kickboxing",
      eyebrow: "Fast Combos & Full-Body Conditioning",
      accent: "#f59e0b",
      image: "./assets/kickboxing.jpg",
      imageAlt: "Kickboxing shin guards, matte black gloves, and curved focus mitts on gym flooring",
      summary:
        "Clean boxing combinations paired seamlessly with dynamic kicks. Fast-paced, approachable for desk professionals, and structured for measurable weekly progress.",
      highlights: [
        "Fluid punch-to-kick combinations & defensive footwork",
        "Mobility, hip flexibility & high-burn athletic pacing",
        "Great for working professionals & practical self-defense",
      ],
      tracks: {
        beginner: {
          label: "First-Timer Trial",
          focus: "1-2-low kick rhythm, safe kicking balance & partner pad drills at your own pace.",
          duration: "60 Min Onboarding",
        },
        fitness: {
          label: "Fitness & Fat Loss",
          focus: "Non-stop combo pyramids, bag burnout rounds & functional athletic conditioning.",
          duration: "60 Min Endurance Burn",
        },
        competition: {
          label: "Fighter Track",
          focus: "Dutch-style combination chains, distance traps, checking drills & flow sparring.",
          duration: "90 Min Technical Rounds",
        },
      },
    },
    {
      id: "bjj-wrestling",
      number: "05",
      name: "Brazilian Jiu-Jitsu & Wrestling",
      eyebrow: "Leverage, Control & Ground Game",
      accent: "#0ea5e9",
      image: "./assets/bjj-mats.jpg",
      imageAlt: "Folded martial arts uniform and belt on clean dark charcoal tatami mats",
      summary:
        "Learn how smaller practitioners control larger opponents using angles, leverage, takedowns, escapes, and submissions—mental chess on the mats.",
      highlights: [
        "Safe breakfalls, posture & escaping bad ground positions",
        "High-percentage takedowns, guard retention & sweeps",
        "Controlled positional rolling built around technique",
      ],
      tracks: {
        beginner: {
          label: "First-Timer Trial",
          focus: "How to fall safely, shrimping/bridging mechanics & fundamental guard survival.",
          duration: "60 Min Mat Intro",
        },
        fitness: {
          label: "Fitness & Fat Loss",
          focus: "Isometric grip & core strength, scramble drills & functional mobility work.",
          duration: "60 Min Mat Conditioning",
        },
        competition: {
          label: "Fighter Track",
          focus: "Takedown-to-pass chains, submission traps, positional sparring & rule awareness.",
          duration: "90 Min Mat Rounds",
        },
      },
    },
    {
      id: "taekwondo",
      number: "06",
      name: "Taekwondo & Youth Self-Defense",
      eyebrow: "Discipline, Agility & Confidence",
      accent: "#10b981",
      image: "./assets/taekwondo.jpg",
      imageAlt: "Martial arts belt and target kick paddle on clean indoor training mats",
      summary:
        "Precision kicking footwork, balance, spatial awareness, and focused discipline—tailored for kids, teens, and adults seeking confidence and practical self-defense.",
      highlights: [
        "Dynamic kicks, balance drills & explosive agility footwork",
        "Structured focus, respect & screen-free confidence for kids",
        "Real-world distance & boundary awareness for self-defense",
      ],
      tracks: {
        beginner: {
          label: "First-Timer Trial",
          focus: "Flexibility warmup, stance control, target paddle kicks & simple reflex games.",
          duration: "60 Min Foundational",
        },
        fitness: {
          label: "Youth & Agility",
          focus: "Speed ladders, coordination drills, high-kick balance & confidence-building partner work.",
          duration: "60 Min Active Session",
        },
        competition: {
          label: "Belt & Technical",
          focus: "Spinning/counter-kick precision, sparring footwork & structured progression.",
          duration: "75 Min Technical Track",
        },
      },
    },
  ],

  membershipPlans: [
    {
      name: "Monthly",
      price: "₹4,000",
      subtext: "Save ₹500 vs. ₹4,500 shop rate",
      badge: "Flexible Start • 4 Weeks",
      features: [
        "12–24 coached group sessions / month",
        "Try 1 Free Trial Class before paying",
        "Day-1 beginner onboarding & stance check",
      ],
    },
    {
      name: "Quarterly (3 Months)",
      price: "₹8,900",
      subtext: "~₹2,967 / mo • Save 26%",
      badge: "Consistent Progress • 12 Weeks",
      features: [
        "Save ₹3,100+ vs. paying monthly",
        "12-week stamina & guard foundation",
        "Structured striking + mat progression",
      ],
    },
    {
      name: "Half-Yearly (6 Months)",
      price: "₹13,500",
      subtext: "~₹2,250 / mo • Save 44%",
      badge: "Silver Tier • 26 Weeks",
      tierGlow: "silver",
      features: [
        "Save ₹10,500 vs. monthly billing",
        "26 weeks for visible body & skill shift",
        "Ideal for working professionals in NCR",
      ],
    },
    {
      name: "Annual (12 Months)",
      price: "₹19,900",
      subtext: "~₹1,658 / mo • Save 59%",
      badge: "Best Value • 52 Weeks",
      featured: true,
      tierGlow: "gold",
      features: [
        "Save ₹28,100 vs. monthly — lowest rate",
        "52 weeks of striking + grappling mastery",
        "Full beginner-to-intermediate progression",
      ],
    },
  ],

  trialFormOptions: {
    audiences: ["Adult (18+)", "Kids & Teens (6–17)", "Women's Self-Defense"],
    slots: ["Morning (6:30–9:30 AM)", "Evening (6:00–9:00 PM)", "Weekend Slot"],
    // Config-driven schedule/package rules (easily customized per branch on launch)
    availabilityRules: [
      {
        match: {
          audience: "Kids & Teens (6–17)",
          slot: "Morning (6:30–9:30 AM)",
        },
        reason: "Sample schedule rule: Weekday morning slots overlap with school hours—Kids & Teens batches normally run Evening or Weekend.",
        recommendedSlot: "Evening (6:00–9:00 PM)",
      },
      {
        match: {
          audience: "Kids & Teens (6–17)",
          discipline: "Muay Thai",
        },
        reason: "Sample program note: Youth fundamentals start with Taekwondo, Boxing, Kickboxing, or Kids MMA rather than full adult Muay Thai clinch rounds.",
        recommendedDiscipline: "Taekwondo & Youth Self-Defense",
      },
      {
        match: {
          audience: "Women's Self-Defense",
          branchId: "sec-28",
          slot: "Morning (6:30–9:30 AM)",
        },
        reason: "Sample branch rule: Dedicated Women's Self-Defense cohorts at Sector 28 run in Evening / Weekend slots (or try Morning at Sector 110).",
        recommendedSlot: "Evening (6:00–9:00 PM)",
      },
    ],
  },

  faqs: [
    {
      q: "Do I need prior fitness or fighting experience before my trial?",
      a: "Not at all. Most new members start as complete beginners. Coaches scale intensity and pair first-timers safely with fundamentals before any contact drills.",
    },
    {
      q: "What should I bring to my Free Trial Class?",
      a: "Wear comfortable athletic t-shirt and shorts/track pants, carry a water bottle and small towel. Basic loaner gear is generally available for your first session—confirm your glove/wrap need on WhatsApp.",
    },
    {
      q: "Are both Gurugram centres included in one inquiry?",
      a: "Yes. Simply pick Sector 110 (New Palam Vihar / Dwarka Expy) or Sector 28 in the trial selector below and our team routes you to the right batch schedule.",
    },
    {
      q: "Can kids join Taekwondo or MMA safely?",
      a: "Yes. Kids and teen programs prioritize coordination, discipline, pad work, and controlled movement—not hard head sparring.",
    },
  ],
};
