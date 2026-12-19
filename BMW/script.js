(() => {
  "use strict";

  /* ========================================================================
     DATA DEFINITIONS (SINGLE SOURCE OF TRUTH)
     ======================================================================== */
  const HERO_TRIMS = {
    competition: {
      watermark: "M5",
      badge: "M Performance Flagship · Competition",
      title: "BMW M5",
      italic: "unleashed.",
      description:
        "Supercar-caliber acceleration meets executive grand-touring poise. TwinPower Turbo V8 authority, intelligent M xDrive precision, and an acoustically sculpted cabin built for every mile.",
      speed: "250",
      driveNum: "4",
      driveText: "WD",
      engine: "4.4",
      bookingValue: "BMW M5 Competition"
    },
    edition50: {
      watermark: "50",
      badge: "Heritage Edition · 50 Jahre BMW M",
      title: "BMW M5",
      italic: "heritage.",
      description:
        "Celebrating five decades of motorsport dominance with exclusive 50 Jahre heritage badging, extended Merino leather appointments, and M Driver's Package top-end calibration.",
      speed: "305",
      driveNum: "4",
      driveText: "WD",
      engine: "4.4",
      bookingValue: "BMW M5 M 50 Years Edition"
    },
    cs: {
      watermark: "CS",
      badge: "Track-Bred Limited Run · -70 kg",
      title: "BMW M5",
      italic: "CS track.",
      description:
        "The pinnacle of M sedan engineering. Carbon-fiber reinforced hood, roof, and splitter drop 70 kg while boosting TwinPower V8 output to 627 hp for razor-sharp apex response.",
      speed: "305",
      driveNum: "4",
      driveText: "WD",
      engine: "4.4",
      bookingValue: "BMW M5 CS"
    }
  };

  const HERO_STAGES = [
    { pct: "20%", speedBoost: 0, driveNum: "4", driveText: "WD", label: "Launch Control Primed" },
    { pct: "45%", speedBoost: 15, driveNum: "4", driveText: "WD", label: "TwinPower Boost 1.5 bar" },
    { pct: "70%", speedBoost: 35, driveNum: "4", driveText: "WD+", label: "Active M Differential" },
    { pct: "88%", speedBoost: 48, driveNum: "4", driveText: "WD+", label: "CFRP Aero Downforce" },
    { pct: "100%", speedBoost: 55, driveNum: "2", driveText: "WD", label: "Pure RWD Track Calibration" }
  ];

  const MODEL_PRICING = {
    "BMW M5 Competition": { price: 111900, img: "assets/bmw-m5-card.jpg" },
    "BMW M5 M 50 Years Edition": { price: 129500, img: "assets/bmw-m5-hero.jpg" },
    "BMW M5 CS": { price: 142900, img: "assets/bmw-m5-hero.jpg" },
    "BMW M4 Competition": { price: 84100, img: "assets/bmw-m4-competition.jpg" },
    "BMW M8 Gran Coupé": { price: 138800, img: "assets/bmw-m8-gran-coupe.jpg" },
    "BMW i7 M70 xDrive": { price: 168500, img: "assets/bmw-i7-m70.jpg" },
    "BMW i5 M60 xDrive": { price: 84100, img: "assets/bmw-i5-m60.jpg" },
    "BMW XM Label": { price: 185000, img: "assets/bmw-xm-label.jpg" }
  };

  const MODELS_DATA = [
    {
      id: "m5-competition",
      name: "BMW M5 Competition",
      category: "m-series",
      categoryLabel: "M Performance",
      price: "From $111,900",
      bookingValue: "BMW M5 Competition",
      image: "assets/bmw-m5-card.jpg",
      alt: "Alpine White BMW M5 Competition sedan in studio lighting",
      tagline: "4.4L V8 TwinPower Turbo executive super-sedan with M xDrive.",
      quickSpecs: [
        { label: "Power", value: "617 hp" },
        { label: "0–100", value: "3.1 s" },
        { label: "Drive", value: "M xDrive" }
      ],
      fullSpecs: [
        { label: "Engine", value: "4.4L TwinTurbo V8" },
        { label: "Horsepower", value: "617 hp @ 6,000 rpm" },
        { label: "Torque", value: "750 Nm" },
        { label: "0–100 km/h", value: "3.1 seconds" },
        { label: "Top Speed", value: "250 / 305 km/h*" },
        { label: "Transmission", value: "8-Speed M Steptronic" }
      ],
      paints: [
        { name: "Alpine White", hex: "#f1f5f9" },
        { name: "Marina Bay Blue", hex: "#1c69d4" },
        { name: "Frozen Brands Hatch Grey", hex: "#475569" }
      ],
      highlights: [
        "Active M Differential with selectable 4WD, 4WD Sport, and pure 2WD modes",
        "Carbon-fiber reinforced plastic (CFRP) roof lowers center of gravity",
        "M Sound Control dual-branch exhaust with four 100mm black chrome tailpipes"
      ],
      description:
        "Built in Dingolfing to bridge boardroom poise and circuit precision, the BMW M5 Competition pairs a high-revving S63 twin-scroll V8 with bespoke chassis bracing and M xDrive traction."
    },
    {
      id: "m4-competition",
      name: "BMW M4 Competition",
      category: "m-series",
      categoryLabel: "M Performance",
      price: "From $84,100",
      bookingValue: "BMW M4 Competition",
      image: "assets/bmw-m4-competition.jpg",
      alt: "Frozen Portimao Blue Metallic BMW M4 Competition Coupé on dark studio floor",
      tagline: "Track-honed inline-six coupé sculpted for apex precision and balance.",
      quickSpecs: [
        { label: "Power", value: "523 hp" },
        { label: "0–100", value: "3.4 s" },
        { label: "Engine", value: "3.0L I6" }
      ],
      fullSpecs: [
        { label: "Engine", value: "3.0L TwinTurbo I6" },
        { label: "Horsepower", value: "523 hp @ 6,250 rpm" },
        { label: "Torque", value: "650 Nm" },
        { label: "0–100 km/h", value: "3.4 seconds" },
        { label: "Top Speed", value: "290 km/h*" },
        { label: "Chassis", value: "Adaptive M + Strut Brace" }
      ],
      paints: [
        { name: "Frozen Portimao Blue", hex: "#2563eb" },
        { name: "Isle of Man Green", hex: "#0f766e" },
        { name: "Black Sapphire", hex: "#1e293b" }
      ],
      highlights: [
        "M Traction Control with 10-stage rear slip modulation for circuit tuning",
        "Forged staggered 19/20-inch M double-spoke light-alloy wheels",
        "Optional M Carbon bucket seats saving 9.6 kg with illuminated M4 badge"
      ],
      description:
        "Powered by the forged-crankshaft S58 straight-six, the BMW M4 Competition delivers instantaneous mid-range punch, razor-sharp turn-in, and unmistakable two-door motorsport proportions."
    },
    {
      id: "m8-gran-coupe",
      name: "BMW M8 Gran Coupé",
      category: "m-series",
      categoryLabel: "M Performance",
      price: "From $138,800",
      bookingValue: "BMW M8 Gran Coupé",
      image: "assets/bmw-m8-gran-coupe.jpg",
      alt: "Frozen Black Metallic BMW M8 Competition Gran Coupé with gold calipers",
      tagline: "Four-door flagship grand tourer with carbon-ceramic stopping authority.",
      quickSpecs: [
        { label: "Power", value: "617 hp" },
        { label: "0–100", value: "3.0 s" },
        { label: "Brakes", value: "Ceramic" }
      ],
      fullSpecs: [
        { label: "Engine", value: "4.4L V8 M TwinPower" },
        { label: "Horsepower", value: "617 hp" },
        { label: "Torque", value: "750 Nm" },
        { label: "0–100 km/h", value: "3.0 seconds" },
        { label: "Top Speed", value: "305 km/h*" },
        { label: "Wheelbase", value: "3,027 mm" }
      ],
      paints: [
        { name: "Frozen Black Metallic", hex: "#18181b" },
        { name: "Tanzanite Blue II", hex: "#1d4ed8" },
        { name: "Skyscraper Grey", hex: "#64748b" }
      ],
      highlights: [
        "Integrated M braking system allowing configurable Comfort or Sport pedal feel",
        "Iconic low-slung 4-door silhouette with frameless power-latching doors",
        "Bowers & Wilkins Diamond Surround Sound acoustic cabin"
      ],
      description:
        "Stretching flagship M engineering across a sweeping fastback stance, the BMW M8 Competition Gran Coupé fuses 3.0-second supercar pace with bespoke long-distance serenity for four."
    },
    {
      id: "i7-m70",
      name: "BMW i7 M70 xDrive",
      category: "electric",
      categoryLabel: "BMW i Electric",
      price: "From $168,500",
      bookingValue: "BMW i7 M70 xDrive",
      image: "assets/bmw-i7-m70.jpg",
      alt: "Two-tone Black Sapphire and Oxide Grey BMW i7 M70 xDrive electric sedan",
      tagline: "All-electric flagship limo pairing 650 hp silent thrust with Theatre luxury.",
      quickSpecs: [
        { label: "Power", value: "650 hp" },
        { label: "Range", value: "560 km" },
        { label: "Torque", value: "1,015 Nm" }
      ],
      fullSpecs: [
        { label: "Powertrain", value: "Dual eDrive Electric" },
        { label: "Peak Output", value: "650 hp (M Launch)" },
        { label: "Peak Torque", value: "1,015 Nm" },
        { label: "0–100 km/h", value: "3.7 seconds" },
        { label: "WLTP Range", value: "Up to 560 km" },
        { label: "DC Fast Charge", value: "195 kW (10–80% 34m)" }
      ],
      paints: [
        { name: "Sapphire / Oxide Two-Tone", hex: "#71717a" },
        { name: "Frozen Deep Grey", hex: "#334155" },
        { name: "Carbon Black Metallic", hex: "#0f172a" }
      ],
      highlights: [
        "Available 31.3-inch 8K BMW Theatre Screen descending from the panoramic roof",
        "Two-axle self-leveling air suspension with Integral Active Steering",
        "Automatic power opening and closing soft-touch comfort doors"
      ],
      description:
        "The most powerful electric BMW ever crafted. Combining 1,015 Nm of instantaneous dual-motor torque with near-zero cabin decibels, the i7 M70 redefines modern luxury travel."
    },
    {
      id: "i5-m60",
      name: "BMW i5 M60 xDrive",
      category: "electric",
      categoryLabel: "BMW i Electric",
      price: "From $84,100",
      bookingValue: "BMW i5 M60 xDrive",
      image: "assets/bmw-i5-m60.jpg",
      alt: "Tanzanite Blue II Metallic BMW i5 M60 xDrive electric sports sedan",
      tagline: "Executive agility electrified—593 hp instant response and 516 km WLTP range.",
      quickSpecs: [
        { label: "Power", value: "593 hp" },
        { label: "Range", value: "516 km" },
        { label: "0–100", value: "3.8 s" }
      ],
      fullSpecs: [
        { label: "Powertrain", value: "5th-Gen Dual eDrive" },
        { label: "Peak Output", value: "593 hp (Sport Boost)" },
        { label: "Peak Torque", value: "820 Nm" },
        { label: "0–100 km/h", value: "3.8 seconds" },
        { label: "WLTP Range", value: "Up to 516 km" },
        { label: "DC Fast Charge", value: "205 kW Peak" }
      ],
      paints: [
        { name: "Tanzanite Blue II", hex: "#1e3a8a" },
        { name: "Mineral White", hex: "#e2e8f0" },
        { name: "Brooklyn Grey", hex: "#94a3b8" }
      ],
      highlights: [
        "Iconic Glow illuminated kidney grille and Hans Zimmer M Electric soundscape",
        "MAX RANGE mode extends remaining reserve up to 25% intelligently",
        "Adaptive suspension Professional with active roll stabilization"
      ],
      description:
        "Designed for drivers who refuse to compromise executive dynamism for zero-tailpipe mobility. The i5 M60 xDrive translates classic 5 Series balance into electric immediacy."
    },
    {
      id: "xm-label",
      name: "BMW XM Label",
      category: "sav",
      categoryLabel: "Flagship SAV",
      price: "From $185,000",
      bookingValue: "BMW XM Label",
      image: "assets/bmw-xm-label.jpg",
      alt: "Frozen Carbon Black BMW XM Label Red flagship performance SAV",
      tagline: "Bespoke M Hybrid powerhouse delivering 738 hp and commanding presence.",
      quickSpecs: [
        { label: "Power", value: "738 hp" },
        { label: "Torque", value: "1,000 Nm" },
        { label: "0–100", value: "3.6 s" }
      ],
      fullSpecs: [
        { label: "Powertrain", value: "4.4L V8 + M Hybrid" },
        { label: "System Power", value: "738 hp" },
        { label: "System Torque", value: "1,000 Nm" },
        { label: "0–100 km/h", value: "3.6 seconds" },
        { label: "Electric Range", value: "Up to 83 km WLTP" },
        { label: "Wheels", value: "23-inch M Forged" }
      ],
      paints: [
        { name: "Frozen Carbon Black + Red", hex: "#dc2626" },
        { name: "Toronto Red Metallic", hex: "#991b1b" },
        { name: "Cape York Green", hex: "#3f6251" }
      ],
      highlights: [
        "Highest output series-production BMW M model ever engineered (738 hp)",
        "Sculptural 3D prism Alcantara headliner with 100 ambient LED nodes",
        "Pure electric silent urban cruising up to 140 km/h before V8 engagement"
      ],
      description:
        "Unapologetic proportions meet electrified V8 ferocity. The BMW XM Label combines a high-output electric motor integrated into the 8-speed gearbox with unmistakable Toronto Red trim."
    }
  ];

  const DRIVE_MODES = {
    road: {
      badge: "Road · Balanced Chassis",
      dynoText: "617 hp · 750 Nm @ 6,000 RPM",
      torquePath: "M 10 68 C 70 28, 170 26, 345 42",
      powerPath: "M 10 78 C 120 64, 240 32, 345 22",
      throttleLabel: "Comfort Linear · 75%",
      throttlePct: 75,
      chassisLabel: "Compliant · 60%",
      chassisPct: 60,
      shiftLabel: "Drivelogic S1 · 68%",
      shiftPct: 68,
      torqueLabel: "4WD Balanced · 65%",
      torquePct: 65
    },
    sport: {
      badge: "Sport Plus · Dynamic Precision",
      dynoText: "617 hp · Overboost Response · 6,400 RPM",
      torquePath: "M 10 64 C 65 22, 180 20, 345 34",
      powerPath: "M 10 76 C 115 56, 235 22, 345 14",
      throttleLabel: "Aggressive Boost · 92%",
      throttlePct: 92,
      chassisLabel: "Taut M Damper · 84%",
      chassisPct: 84,
      shiftLabel: "Drivelogic S2 · 86%",
      shiftPct: 86,
      torqueLabel: "4WD Sport Rear Bias · 82%",
      torquePct: 82
    },
    track: {
      badge: "Track M · Unfiltered Telemetry",
      dynoText: "627 hp Peak · M Track Redline 7,200 RPM",
      torquePath: "M 10 60 C 60 16, 190 15, 345 28",
      powerPath: "M 10 74 C 110 48, 225 14, 345 8",
      throttleLabel: "Instantaneous Peak · 100%",
      throttlePct: 100,
      chassisLabel: "Circuit Locked · 98%",
      chassisPct: 98,
      shiftLabel: "Drivelogic S3 Race · 100%",
      shiftPct: 100,
      torqueLabel: "2WD / Pure Rear · 100%",
      torquePct: 100
    }
  };

  const GALLERY_ITEMS = [
    {
      src: "assets/bmw-m5-hero.jpg",
      tag: "01 / 07 · M5 FLAGSHIP",
      title: "BMW M5 Competition — M Motorsport Key Visual",
      desc: "Alpine White sculpture set against the iconic sky-blue, cobalt, and crimson diagonal tri-stripes."
    },
    {
      src: "assets/bmw-cockpit.jpg",
      tag: "02 / 07 · M COCKPIT",
      title: "Driver-Focused Carbon & Curved OLED Cockpit",
      desc: "Alcantara M steering wheel with red M1/M2 paddles, forged carbon console, and adaptive digital telemetry."
    },
    {
      src: "assets/bmw-m4-competition.jpg",
      tag: "03 / 07 · M4 COUPÉ",
      title: "Frozen Portimao Blue Metallic Sculpture",
      desc: "Frameless athletic proportions with exposed carbon roof and forged double-spoke motorsport wheels."
    },
    {
      src: "assets/bmw-m8-gran-coupe.jpg",
      tag: "04 / 07 · M8 GRAN COUPÉ",
      title: "Frozen Black Metallic · Carbon-Ceramic Authority",
      desc: "Low-slung four-door grand touring silhouette highlighted by gold ceramic calipers and laser headlights."
    },
    {
      src: "assets/bmw-i7-m70.jpg",
      tag: "05 / 07 · BMW i7 M70",
      title: "Two-Tone Sapphire Over Oxide Grey Electric Luxury",
      desc: "Illuminated kidney contour and crystal split headlights delivering 650 hp in near-total silence."
    },
    {
      src: "assets/bmw-i5-m60.jpg",
      tag: "06 / 07 · BMW i5 M60",
      title: "Tanzanite Blue II · Executive Electric Agility",
      desc: "Dual-motor 593 hp precision paired with sculpted M aerodynamics and 516 km WLTP range."
    },
    {
      src: "assets/bmw-xm-label.jpg",
      tag: "07 / 07 · BMW XM LABEL",
      title: "Frozen Carbon Black with Toronto Red Accents",
      desc: "738 hp M Hybrid flagship SAV towering on 23-inch forged wheels with signature red surround trim."
    }
  ];

  const TURNTABLE_ANGLES = [
    { angle: 0, label: "FRONT VIEW", src: "assets/m5-360-000.jpg" },
    { angle: 45, label: "FRONT RIGHT 3/4", src: "assets/m5-360-045.jpg" },
    { angle: 90, label: "RIGHT PROFILE", src: "assets/m5-360-090.jpg" },
    { angle: 135, label: "REAR RIGHT 3/4", src: "assets/m5-360-135.jpg" },
    { angle: 180, label: "REAR DIFFUSER", src: "assets/m5-360-180.jpg" },
    { angle: 225, label: "REAR LEFT 3/4", src: "assets/m5-360-225.jpg" },
    { angle: 270, label: "LEFT PROFILE", src: "assets/m5-360-270.jpg" },
    { angle: 315, label: "FRONT LEFT 3/4", src: "assets/m5-360-315.jpg" }
  ];

  const EXTERIOR_HOTSPOTS = [
    {
      id: "v8",
      kicker: "POWERTRAIN",
      title: "4.4L M TwinPower Turbo V8",
      desc: "Cross-bank exhaust manifold and twin-scroll turbochargers deliver 617 hp and 750 Nm across a wide plateau.",
      coords: { 0: [50, 52], 45: [62, 52], 315: [52, 48] }
    },
    {
      id: "grille",
      kicker: "AERODYNAMICS",
      title: "Active M Kidney Grille & Cooling",
      desc: "Double-slat gloss black M kidney grille feeds dual intercoolers and dedicated transmission oil coolers.",
      coords: { 0: [50, 62], 45: [71, 61], 315: [50, 59] }
    },
    {
      id: "wheels",
      kicker: "CHASSIS",
      title: "20-Inch Forged 789M & M Brakes",
      desc: "Staggered Y-spoke forged alloys housing 6-piston blue M compound calipers for fade-free stopping authority.",
      coords: { 45: [45, 70], 90: [76, 68], 135: [53, 68], 225: [44, 69], 270: [25, 68], 315: [71, 69] }
    },
    {
      id: "roof",
      kicker: "LIGHTWEIGHT",
      title: "CFRP Carbon-Fiber Roof",
      desc: "Contoured carbon-fiber reinforced plastic roof sheds high-mounted mass to lower the center of gravity.",
      coords: { 45: [47, 36], 90: [48, 36], 135: [47, 39], 225: [50, 38], 270: [51, 37], 315: [69, 34] }
    },
    {
      id: "exhaust",
      kicker: "ACOUSTICS",
      title: "Quad Black-Chrome M Exhaust",
      desc: "Electronically controlled dual-branch sport exhaust with four 100mm tips and M Sound Control tuning.",
      coords: { 135: [24, 72], 180: [37, 74], 225: [73, 72] }
    }
  ];

  const COCKPIT_HOTSPOTS = [
    {
      id: "wheel",
      kicker: "DRIVER INTERFACE",
      title: "M Alcantara Wheel & M1 / M2 Triggers",
      desc: "Pre-configure two complete drivetrain, damper, and steering setups and recall them instantaneously from the wheel.",
      x: 41,
      y: 44
    },
    {
      id: "oled",
      kicker: "COCKPIT TECH",
      title: "BMW Curved Glass OLED Cluster",
      desc: "High-contrast motorsport shift lights, G-force telemetry, and real-time boost gauges in driver sightline.",
      x: 61,
      y: 37
    },
    {
      id: "console",
      kicker: "TRANSMISSION",
      title: "Carbon Console & M Drivelogic",
      desc: "3-stage Drivelogic shift selector beside carbon-fiber trim and tactile iDrive rotary controller.",
      x: 59,
      y: 72
    }
  ];

  const SIM_MODELS = {
    i7: {
      badge: "i7 M70 xDrive",
      bookingValue: "BMW i7 M70 xDrive",
      baseRange: 560,
      baseEfficiency: 20.8,
      charge170Min: 10
    },
    i5: {
      badge: "i5 M60 xDrive",
      bookingValue: "BMW i5 M60 xDrive",
      baseRange: 516,
      baseEfficiency: 18.4,
      charge170Min: 9
    }
  };

  const INFO_MODALS = {
    dealers: {
      kicker: "GLOBAL NETWORK",
      title: "BMW Flagship Showrooms",
      items: [
        {
          heading: "Munich — BMW Welt Flagship",
          body: "Am Olympiapark 1, 80809 Munich · Private M Studio delivery & Nürburgring concierge desk. Open Mon–Sat 09:00–19:00."
        },
        {
          heading: "London — Park Lane Studio",
          body: "70 Park Lane, Mayfair, London · Bespoke BMW Individual lounge & electric fleet test drives."
        },
        {
          heading: "New York — Manhattan Center",
          body: "555 W 57th Street, New York · Dedicated i7 & M Performance urban showcase with high-power DC charging bay."
        }
      ]
    },
    faq: {
      kicker: "OWNERSHIP & CONCIERGE",
      title: "Frequently Asked Questions",
      items: [
        {
          heading: "How long is a private BMW M or BMW i test drive?",
          body: "Every scheduled appointment reserves 60 minutes including a tailored specialist briefing, custom route preview, and unaccompanied drive time."
        },
        {
          heading: "What warranty covers BMW i electric high-voltage batteries?",
          body: "All BMW i models include an 8-year / 160,000 km high-voltage battery warranty alongside complimentary 4-year roadside assistance."
        },
        {
          heading: "Can I customize BMW Individual finishes before ordering?",
          body: "Yes. Over 120 BMW Individual exterior paints and Merino leather trims can be configured directly with your concierge during your showroom appointment."
        }
      ]
    },
    legal: {
      kicker: "TECHNICAL NOTICE",
      title: "Specifications & WLTP Disclaimer",
      items: [
        {
          heading: "Performance Figures & Top Speeds",
          body: "*Figures shown for BMW M5 Competition, Edition, and CS (305 km/h) reflect vehicles equipped with the optional M Driver's Package. Standard electronic limiter is 250 km/h."
        },
        {
          heading: "Electric Range & Charging Estimates",
          body: "WLTP ranges and interactive simulator projections vary based on ambient temperature, wheel/tire specification, terrain, and driving style."
        }
      ]
    }
  };

  /* ========================================================================
     DOM REFERENCES
     ======================================================================== */
  const introGate = document.getElementById("intro-gate");
  const introVideo = document.getElementById("bmw-intro");
  const replayIntroBtn = document.getElementById("replay-intro-btn");
  const introSoundPill = document.getElementById("intro-sound-pill");
  const introSoundLabel = document.getElementById("intro-sound-label");

  const siteHeader = document.getElementById("site-header");
  const scrollProgressBar = document.getElementById("scroll-progress-bar");
  const heroSection = document.getElementById("hero");
  const heroCarImage = document.querySelector(".hero__car-image");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileNavLinks = Array.from(document.querySelectorAll(".mobile-nav__link"));

  const heroWatermark = document.getElementById("hero-watermark");
  const heroEditionBadge = document.getElementById("hero-edition-badge");
  const heroTitle = document.getElementById("hero-title");
  const heroDescription = document.getElementById("hero-description");
  const specSpeed = document.getElementById("spec-speed");
  const specDriveNum = document.getElementById("spec-drive-num");
  const specDriveText = document.getElementById("spec-drive-text");
  const specEngine = document.getElementById("spec-engine");
  const trimPills = Array.from(document.querySelectorAll(".trim-pill"));
  const heroOrderBtn = document.getElementById("hero-order-btn");
  const heroFeaturesBtn = document.getElementById("hero-features-btn");
  const heroIgnitionBtn = document.getElementById("hero-ignition-btn");

  const modelsGrid = document.getElementById("models-grid");
  const filterChips = Array.from(document.querySelectorAll(".filter-chip[data-filter]"));
  const compareTray = document.getElementById("compare-tray");
  const compareTrayText = document.getElementById("compare-tray-text");
  const compareOpenBtn = document.getElementById("compare-open-btn");
  const compareClearBtn = document.getElementById("compare-clear-btn");
  const compareModal = document.getElementById("compare-modal");
  const compareGrid = document.getElementById("compare-grid");

  const dynoOutputText = document.getElementById("dyno-output-text");
  const dynoTorquePath = document.getElementById("dyno-torque-path");
  const dynoPowerPath = document.getElementById("dyno-power-path");

  const galleryMainImg = document.getElementById("gallery-main-img");
  const galleryTag = document.getElementById("gallery-tag");
  const galleryTitle = document.getElementById("gallery-title");
  const galleryDesc = document.getElementById("gallery-desc");
  const galleryThumbs = document.getElementById("gallery-thumbs");
  const galleryPrevBtn = document.getElementById("gallery-prev");
  const galleryNextBtn = document.getElementById("gallery-next");

  const showroomSection = document.getElementById("showroom-360");
  const showroomShell = document.querySelector(".showroom-shell");
  const showroomCanvas = document.getElementById("showroom-3d-canvas");
  const turntableStage = document.getElementById("turntable-stage");
  const turntable3dWrap = document.getElementById("turntable-3d-wrap");
  const turntableImgA = document.getElementById("turntable-img-a");
  const turntableImgB = document.getElementById("turntable-img-b");
  const showroomHotspots = document.getElementById("showroom-hotspots");
  const showroomAzimuthReadout = document.getElementById("showroom-azimuth-readout");
  const turntableAutorotateBtn = document.getElementById("turntable-autorotate");
  const anglePresetBtns = Array.from(document.querySelectorAll(".angle-pill"));
  const viewModeBtns = Array.from(document.querySelectorAll("[data-view-mode]"));
  const studioLightBtns = Array.from(document.querySelectorAll("[data-studio-light]"));
  const cockpitPanStage = document.getElementById("cockpit-pan-stage");
  const cockpit3dWrap = document.getElementById("cockpit-3d-wrap");
  const cockpitPanImg = document.getElementById("cockpit-pan-img");
  const cockpitHotspotsEl = document.getElementById("cockpit-hotspots");
  const hotspotCard = document.getElementById("hotspot-card");
  const hotspotKicker = document.getElementById("hotspot-kicker");
  const hotspotTitle = document.getElementById("hotspot-title");
  const hotspotDesc = document.getElementById("hotspot-desc");
  const hotspotCloseBtn = document.getElementById("hotspot-close");

  const driveModeBtns = Array.from(document.querySelectorAll(".drive-mode-btn"));
  const driveModeBadgeText = document.getElementById("drive-mode-badge-text");
  const meterThrottleLabel = document.getElementById("meter-throttle-label");
  const meterThrottleFill = document.getElementById("meter-throttle-fill");
  const meterChassisLabel = document.getElementById("meter-chassis-label");
  const meterChassisFill = document.getElementById("meter-chassis-fill");
  const meterShiftLabel = document.getElementById("meter-shift-label");
  const meterShiftFill = document.getElementById("meter-shift-fill");
  const meterTorqueLabel = document.getElementById("meter-torque-label");
  const meterTorqueFill = document.getElementById("meter-torque-fill");

  const simChips = Array.from(document.querySelectorAll(".sim-chip"));
  const simModelBadge = document.getElementById("sim-model-badge");
  const cruiseSpeedRange = document.getElementById("cruise-speed-range");
  const cruiseSpeedOutput = document.getElementById("cruise-speed-output");
  const simRangeOutput = document.getElementById("sim-range-output");
  const simChargeOutput = document.getElementById("sim-charge-output");
  const simEffOutput = document.getElementById("sim-eff-output");
  const simBookElectricBtn = document.getElementById("sim-book-electric");

  const bookingForm = document.getElementById("test-drive-form");
  const bookingModelSelect = document.getElementById("booking-model");
  const bookingCenterSelect = document.getElementById("booking-center");
  const bookingDateInput = document.getElementById("booking-date");
  const bookingNameInput = document.getElementById("booking-name");
  const bookingEmailInput = document.getElementById("booking-email");
  const bookingPhoneInput = document.getElementById("booking-phone");
  const bookingConsentInput = document.getElementById("booking-consent");
  const errorSummary = document.getElementById("form-error-summary");
  const errorSummaryList = document.getElementById("form-error-list");
  const bookingConfirmation = document.getElementById("booking-confirmation");
  const confirmRef = document.getElementById("confirm-ref");
  const confirmModel = document.getElementById("confirm-model");
  const confirmCenter = document.getElementById("confirm-center");
  const confirmDate = document.getElementById("confirm-date");
  const confirmGuest = document.getElementById("confirm-guest");
  const resetBookingBtn = document.getElementById("reset-booking-btn");
  const scrollRingBtn = document.getElementById("scroll-ring-btn");
  const scrollRingArc = document.getElementById("scroll-ring-arc");
  const scrollRingPct = document.getElementById("scroll-ring-pct");
  const scrubberSteps = document.querySelectorAll(".scrubber-step");
  const heroStagePct = document.getElementById("hero-stage-pct");
  const splitCompare = document.getElementById("split-compare");
  const splitAfterLayer = document.getElementById("split-after-layer");
  const splitDivider = document.getElementById("split-divider");
  const swirlCounter = document.getElementById("swirl-counter");
  const glossCounter = document.getElementById("gloss-counter");
  const buildPreviewImg = document.getElementById("build-preview-img");
  const buildPreviewTag = document.getElementById("build-preview-tag");
  const buildPreviewName = document.getElementById("build-preview-name");
  const buildPreviewMeta = document.getElementById("build-preview-meta");
  const buildTotalPrice = document.getElementById("build-total-price");
  const packageCards = document.querySelectorAll(".package-card");
  const slotPills = document.querySelectorAll(".slot-pill");
  const confirmHeading = document.getElementById("confirm-heading");

  const modelModal = document.getElementById("model-modal");
  const modalImage = document.getElementById("modal-image");
  const modalPaintName = document.getElementById("modal-paint-name");
  const modalSwatches = document.getElementById("modal-swatches");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalPrice = document.getElementById("modal-price");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecs = document.getElementById("modal-specs");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalBookBtn = document.getElementById("modal-book-btn");

  const infoModal = document.getElementById("info-modal");
  const infoModalKicker = document.getElementById("info-modal-kicker");
  const infoModalTitle = document.getElementById("info-modal-title");
  const infoModalContent = document.getElementById("info-modal-content");

  /* ========================================================================
     STATE
     ======================================================================== */
  let introDismissed = false;
  let introSoundPlayed = false;
  let introSafetyTimer = null;
  let introCleanupTimer = null;
  let activeHeroTrim = "competition";
  let activeFilter = "all";
  let activeSimModel = "i7";
  let currentModalModel = null;
  let lastFocusedTrigger = null;
  let scrollRafPending = false;
  let compareIds = [];
  let activeGalleryIndex = 0;
  let activeHeroStage = 0;
  let selectedPackage = "Standard";
  let selectedPackagePrice = 0;
  let selectedSlot = "Sat 11:30";

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateNumericValue(el, start, end, duration, decimals = 0) {
    if (!el) return;
    if (prefersReducedMotion() || duration <= 0) {
      el.textContent = decimals > 0 ? end.toFixed(decimals) : String(Math.round(end));
      return;
    }
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;
      el.textContent = decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  let introStageAnim = null;

  function getElementCurrentScale(el) {
    if (!el) return 1;
    const matrix = getComputedStyle(el).transform;
    if (!matrix || matrix === "none") return 1;
    try {
      const m = new DOMMatrixReadOnly(matrix);
      return Math.hypot(m.a, m.b) || 1;
    } catch (_) {
      return 1;
    }
  }

  /* ========================================================================
     1 & 2. INTRO GATE & MAXIMIZE-THROUGH HERO REVEAL
     ======================================================================== */
  function triggerHeroReveal() {
    if (document.body.classList.contains("hero-revealed")) return;
    requestAnimationFrame(() => {
      document.body.classList.add("hero-revealed");
      const currentTrim = HERO_TRIMS[activeHeroTrim] || HERO_TRIMS.competition;
      animateNumericValue(specSpeed, 0, Number(currentTrim.speed), 780, 0);
      animateNumericValue(specEngine, 0, Number(currentTrim.engine), 700, 1);
    });
  }

  function updateIntroSoundUI(mode) {
    if (!introSoundPill || !introSoundLabel) return;
    const active = mode === "active";
    introSoundPill.classList.toggle("is-active", active);
    introSoundLabel.textContent = active
      ? "M V8 ENGINE SOUND ACTIVE"
      : "TAP ANYWHERE FOR M V8 SOUND";
  }

  function onIntroUnlockGesture() {
    if (introDismissed || introSoundPlayed) return;
    introSoundPlayed = true;
    detachIntroSoundListeners();
    playM8IgnitionSound({
      autoplayAttempt: false,
      onStarted: () => updateIntroSoundUI("active"),
      onBlocked: () => {
        introSoundPlayed = false;
        updateIntroSoundUI("prompt");
      }
    });
  }

  function attachIntroSoundListeners() {
    if (introGate) {
      introGate.addEventListener("pointerdown", onIntroUnlockGesture);
    }
    document.addEventListener("keydown", onIntroUnlockGesture);
  }

  function detachIntroSoundListeners() {
    if (introGate) {
      introGate.removeEventListener("pointerdown", onIntroUnlockGesture);
    }
    document.removeEventListener("keydown", onIntroUnlockGesture);
  }

  function finishIntroGate() {
    detachIntroSoundListeners();
    if (introCleanupTimer) {
      clearTimeout(introCleanupTimer);
      introCleanupTimer = null;
    }
    introGate.style.display = "none";
    introGate.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("intro-locked");
    document.body.classList.remove("intro-locked");
    triggerHeroReveal();
  }

  function startOverlayFadeOut() {
    introGate.classList.add("is-fading");

    const onTransitionEnd = (event) => {
      if (event.target === introGate && event.propertyName === "opacity") {
        introGate.removeEventListener("transitionend", onTransitionEnd);
        finishIntroGate();
      }
    };

    introGate.addEventListener("transitionend", onTransitionEnd);
    introCleanupTimer = setTimeout(() => {
      introGate.removeEventListener("transitionend", onTransitionEnd);
      finishIntroGate();
    }, 840);
  }

  function dismissIntro() {
    if (introDismissed) return;
    introDismissed = true;
    detachIntroSoundListeners();
    if (activeAudioCtx && activeAudioCtx.state === "suspended") {
      activeAudioCtx.close().catch(() => {});
      activeAudioCtx = null;
    }

    if (introSafetyTimer) {
      clearTimeout(introSafetyTimer);
      introSafetyTimer = null;
    }

    if (introVideo && !introVideo.paused) {
      introVideo.pause();
    }

    const stage = document.getElementById("intro-stage");
    if (introStageAnim) {
      introStageAnim.cancel();
    }

    introGate.classList.add("is-maximizing");

    if (!prefersReducedMotion() && stage && stage.animate) {
      const currentScale = getElementCurrentScale(stage);
      introStageAnim = stage.animate(
        [
          { transform: `translate3d(0, 0, 0) scale(${currentScale.toFixed(3)})`, opacity: 1 },
          { transform: "translate3d(0, 0, 0) scale(3.5)", opacity: 0 }
        ],
        { duration: 800, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }

    // Trigger landing page reveal simultaneously as logo maximizes open
    triggerHeroReveal();
    startOverlayFadeOut();
  }

  function startIntroGate(options = {}) {
    const { fromGesture = false } = options;
    introDismissed = false;
    introSoundPlayed = false;
    detachIntroSoundListeners();
    if (introSafetyTimer) clearTimeout(introSafetyTimer);
    if (introCleanupTimer) clearTimeout(introCleanupTimer);
    if (introStageAnim) {
      introStageAnim.cancel();
      introStageAnim = null;
    }

    document.body.classList.remove("hero-revealed");
    document.documentElement.classList.add("intro-locked");
    document.body.classList.add("intro-locked");

    introGate.style.display = "flex";
    introGate.removeAttribute("aria-hidden");
    introGate.classList.remove("is-fading", "is-maximizing");
    updateIntroSoundUI("prompt");

    const ringProgress = introGate.querySelector(".intro-ring-progress");
    if (ringProgress) {
      ringProgress.style.animation = "none";
      void ringProgress.getBoundingClientRect();
      ringProgress.style.animation = "";
    }

    const stage = document.getElementById("intro-stage");
    if (stage && stage.animate && !prefersReducedMotion()) {
      // Keep logo centered cleanly in its own place with subtle presence while playing
      introStageAnim = stage.animate(
        [
          { transform: "translate3d(0, 0, 0) scale(0.96)", opacity: 0.75 },
          { transform: "translate3d(0, 0, 0) scale(1.04)", opacity: 1 }
        ],
        { duration: 4100, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }

    // 7-second safety fallback in case autoplay is blocked or video stalls
    introSafetyTimer = setTimeout(dismissIntro, 7000);

    if (introVideo) {
      try {
        introVideo.currentTime = 0;
        const playPromise = introVideo.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // Autoplay blocked by browser policy; 7-second safety timer handles reveal
          });
        }
      } catch (_) {
        // Handled cleanly by 7s safety fallback
      }
    }

    // Attempt M V8 roar while logo rotates; on first-load autoplay block, any tap/key starts it cleanly
    playM8IgnitionSound({
      autoplayAttempt: !fromGesture,
      forIntro: true,
      onStarted: () => {
        introSoundPlayed = true;
        detachIntroSoundListeners();
        updateIntroSoundUI("active");
      },
      onBlocked: () => {
        introSoundPlayed = false;
        updateIntroSoundUI("prompt");
        if (!introDismissed) attachIntroSoundListeners();
      }
    });
    if (!fromGesture && !introSoundPlayed && !introDismissed) {
      attachIntroSoundListeners();
    }
  }

  if (introVideo) {
    introVideo.addEventListener("ended", dismissIntro);
    introVideo.addEventListener("error", dismissIntro);
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      startIntroGate({ fromGesture: true });
    });
  }

  // Initialize intro gate immediately on script boot
  startIntroGate({ fromGesture: false });

  /* ========================================================================
     3. HEADER, MOBILE MENU & SCROLL NAVIGATION
     ======================================================================== */
  function setMobileMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !open;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isOpen);
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  const mobileCta = document.querySelector(".mobile-nav__cta");
  if (mobileCta) {
    mobileCta.addEventListener("click", () => setMobileMenu(false));
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && !mobileNav.hidden) {
      setMobileMenu(false);
    }
  });

  const RING_CIRCUMFERENCE = 125.66;

  function updateScrollEffects() {
    scrollRafPending = false;
    const scrollY = window.scrollY;
    siteHeader.classList.toggle("is-scrolled", scrollY > 24);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (scrollRingBtn && scrollRingArc && scrollRingPct) {
      scrollRingBtn.classList.toggle("is-visible", scrollY > 180);
      scrollRingArc.style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - ratio)).toFixed(2);
      scrollRingPct.textContent = `${Math.round(ratio * 100)}%`;
    }

    if (!modelsSectionObserved && modelsGrid) {
      const gridRect = modelsGrid.getBoundingClientRect();
      if (gridRect.top < window.innerHeight * 0.96 && gridRect.bottom > 0) {
        modelsSectionObserved = true;
        animateModelCards();
      }
    }

    if (!prefersReducedMotion() && heroSection && heroCarImage && document.body.classList.contains("hero-revealed")) {
      const heroRect = heroSection.getBoundingClientRect();
      if (heroRect.bottom > 0 && window.innerWidth > 960) {
        const offset = Math.min(48, Math.max(0, scrollY * 0.1));
        heroCarImage.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollRafPending) {
        scrollRafPending = true;
        requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );

  if (scrollRingBtn) {
    scrollRingBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  // Active nav highlighting via IntersectionObserver
  const observedSections = ["hero", "showroom-360", "correction", "models", "performance", "electric", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === id);
          });
          mobileNavLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );
    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ========================================================================
     4. HERO INTERACTIVE TRIM SWITCHER & CTAs
     ======================================================================== */
  function applyHeroStageVisuals(animateSpeed = true) {
    const trim = HERO_TRIMS[activeHeroTrim] || HERO_TRIMS.competition;
    const stage = HERO_STAGES[activeHeroStage] || HERO_STAGES[0];
    const targetSpeed = Math.min(305, Number(trim.speed) + stage.speedBoost);
    const prevSpeed = Number(specSpeed.textContent) || 250;

    if (animateSpeed) {
      animateNumericValue(specSpeed, prevSpeed, targetSpeed, 480, 0);
    } else {
      specSpeed.textContent = String(targetSpeed);
    }
    specDriveNum.textContent = stage.driveNum;
    specDriveText.textContent = stage.driveText;
    heroEditionBadge.textContent =
      activeHeroStage === 0 ? trim.badge : `${trim.badge} · ${stage.label}`;
    if (heroStagePct) heroStagePct.textContent = stage.pct;
  }

  function selectHeroTrim(trimKey) {
    const data = HERO_TRIMS[trimKey];
    if (!data) return;
    activeHeroTrim = trimKey;

    heroWatermark.textContent = data.watermark;
    heroTitle.innerHTML = `${data.title} <em class="editorial-italic editorial-italic--blue">${data.italic}</em>`;
    heroDescription.textContent = data.description;
    specEngine.textContent = data.engine;
    applyHeroStageVisuals(true);

    trimPills.forEach((pill) => {
      const selected = pill.dataset.trim === trimKey;
      pill.classList.toggle("is-active", selected);
      pill.setAttribute("aria-pressed", String(selected));
    });
  }

  function selectHeroStage(stageIndex) {
    if (!HERO_STAGES[stageIndex]) return;
    activeHeroStage = stageIndex;
    applyHeroStageVisuals(true);
    scrubberSteps.forEach((step) => {
      const active = Number(step.dataset.stage) === stageIndex;
      step.classList.toggle("is-active", active);
      step.setAttribute("aria-pressed", String(active));
    });
  }

  scrubberSteps.forEach((step) => {
    step.addEventListener("click", () => selectHeroStage(Number(step.dataset.stage)));
  });

  trimPills.forEach((pill) => {
    pill.addEventListener("click", () => selectHeroTrim(pill.dataset.trim));
  });

  function jumpToBookingWithModel(modelValue) {
    if (modelValue && bookingModelSelect) {
      bookingModelSelect.value = modelValue;
      clearFieldError(bookingModelSelect);
    }
    updateBuildPreview();
    // Reset form visibility if user already confirmed a prior drive
    if (!bookingConfirmation.hidden) {
      bookingConfirmation.hidden = true;
      bookingForm.hidden = false;
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => {
      if (bookingCenterSelect) bookingCenterSelect.focus({ preventScroll: true });
    }, 450);
  }

  heroOrderBtn.addEventListener("click", () => {
    const trim = HERO_TRIMS[activeHeroTrim] || HERO_TRIMS.competition;
    jumpToBookingWithModel(trim.bookingValue);
  });

  heroFeaturesBtn.addEventListener("click", () => {
    openModelModal("m5-competition", heroFeaturesBtn);
  });

  let activeAudioCtx = null;
  let ignitionUiTimer = null;

  function makeExhaustSaturationCurve(amount = 28) {
    const samples = 256;
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  function startEngineAudioGraph(ctx) {
    const now = ctx.currentTime;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-8, now);
    compressor.knee.setValueAtTime(10, now);
    compressor.ratio.setValueAtTime(6, now);
    compressor.attack.setValueAtTime(0.005, now);
    compressor.release.setValueAtTime(0.18, now);
    compressor.connect(ctx.destination);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    // Punchy cold-start bark -> deep idle dip -> second loud throttle stab -> sustained idle fade
    master.gain.exponentialRampToValueAtTime(0.95, now + 0.14);
    master.gain.exponentialRampToValueAtTime(0.62, now + 0.65);
    master.gain.exponentialRampToValueAtTime(0.92, now + 1.32);
    master.gain.exponentialRampToValueAtTime(0.68, now + 2.05);
    master.gain.exponentialRampToValueAtTime(0.42, now + 2.95);
    master.gain.exponentialRampToValueAtTime(0.001, now + 3.6);
    master.connect(compressor);

    const shaper = ctx.createWaveShaper();
    shaper.curve = makeExhaustSaturationCurve(22);
    shaper.oversample = "2x";
    shaper.connect(master);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(2.6, now);
    filter.frequency.setValueAtTime(190, now);
    filter.frequency.exponentialRampToValueAtTime(1180, now + 0.28);
    filter.frequency.exponentialRampToValueAtTime(340, now + 0.85);
    filter.frequency.exponentialRampToValueAtTime(1420, now + 1.38);
    filter.frequency.exponentialRampToValueAtTime(460, now + 2.25);
    filter.frequency.exponentialRampToValueAtTime(175, now + 3.55);
    filter.connect(shaper);

    // Multi-harmonic 4.4L TwinPower V8 core (sub-bass + firing fundamentals + metallic bite)
    const harmonics = [
      { freq: 38, type: "sine", gain: 0.55 },
      { freq: 56, type: "sawtooth", gain: 0.42 },
      { freq: 84, type: "sawtooth", gain: 0.36 },
      { freq: 112, type: "triangle", gain: 0.28 },
      { freq: 168, type: "sawtooth", gain: 0.16 }
    ];

    harmonics.forEach(({ freq, type, gain: layerLevel }) => {
      const layerGain = ctx.createGain();
      layerGain.gain.setValueAtTime(layerLevel, now);
      layerGain.connect(filter);

      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq * 0.78, now);
      // Starter catch -> cold-start flare -> settle -> second aggressive throttle blip -> rumble idle
      osc.frequency.exponentialRampToValueAtTime(freq * 2.15, now + 0.26);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.82);
      osc.frequency.exponentialRampToValueAtTime(freq * 2.55, now + 1.36);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.45, now + 2.05);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.96, now + 3.45);
      osc.connect(layerGain);
      osc.start(now);
      osc.stop(now + 3.65);
    });

    // Exhaust airflow rasp & overrun burble crackles
    const noiseDuration = 3.65;
    const noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * noiseDuration), ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.Q.setValueAtTime(1.4, now);
    noiseFilter.frequency.setValueAtTime(240, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(920, now + 0.3);
    noiseFilter.frequency.exponentialRampToValueAtTime(360, now + 0.85);
    noiseFilter.frequency.exponentialRampToValueAtTime(1080, now + 1.4);
    noiseFilter.frequency.exponentialRampToValueAtTime(220, now + 3.5);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.05, now);
    noiseGain.gain.linearRampToValueAtTime(0.36, now + 0.22);
    noiseGain.gain.linearRampToValueAtTime(0.18, now + 0.85);
    noiseGain.gain.linearRampToValueAtTime(0.44, now + 1.38);
    noiseGain.gain.linearRampToValueAtTime(0.18, now + 2.25);
    noiseGain.gain.linearRampToValueAtTime(0.04, now + 3.5);

    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(0.001, now);
    // Separate chronological pop bus for sharp overrun exhaust crackles on decel
    [0.88, 1.02, 1.78, 1.94, 2.12].forEach((popTime) => {
      popGain.gain.setValueAtTime(0.001, now + popTime - 0.01);
      popGain.gain.linearRampToValueAtTime(0.55, now + popTime);
      popGain.gain.exponentialRampToValueAtTime(0.001, now + popTime + 0.09);
    });

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseFilter.connect(popGain);
    noiseGain.connect(master);
    popGain.connect(master);
    noiseSrc.start(now);
    noiseSrc.stop(now + 3.65);

    setTimeout(() => {
      if (activeAudioCtx === ctx && ctx.state !== "closed") {
        ctx.close().catch(() => {});
        activeAudioCtx = null;
      }
    }, 3750);
  }

  function playM8IgnitionSound(options = {}) {
    const { autoplayAttempt = false, forIntro = false, onStarted = null, onBlocked = null } = options;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      if (onBlocked) onBlocked();
      return;
    }
    try {
      if (activeAudioCtx && activeAudioCtx.state !== "closed") {
        activeAudioCtx.close().catch(() => {});
      }
      const ctx = new AudioCtx();
      activeAudioCtx = ctx;
      const resumePromise = ctx.state === "suspended" ? ctx.resume() : Promise.resolve();

      if (!autoplayAttempt || ctx.state === "running") {
        startEngineAudioGraph(ctx);
        if (onStarted) onStarted();
        if (resumePromise && typeof resumePromise.catch === "function") {
          resumePromise.catch(() => {});
        }
        return;
      }

      // Fresh load suspended by autoplay policy: expose tap prompt immediately while monitoring resume
      if (onBlocked) onBlocked();

      Promise.resolve(resumePromise)
        .then(() => {
          const introStillWaiting = !forIntro || (!introDismissed && !introSoundPlayed);
          if (ctx.state === "running" && activeAudioCtx === ctx && introStillWaiting) {
            startEngineAudioGraph(ctx);
            if (onStarted) onStarted();
          } else if (activeAudioCtx === ctx && ctx.state !== "running") {
            ctx.close().catch(() => {});
            activeAudioCtx = null;
          }
        })
        .catch(() => {
          if (activeAudioCtx === ctx) {
            ctx.close().catch(() => {});
            activeAudioCtx = null;
          }
        });
    } catch (_) {
      if (onBlocked) onBlocked();
    }
  }

  if (heroIgnitionBtn) {
    heroIgnitionBtn.addEventListener("click", () => {
      playM8IgnitionSound();
      if (heroSection) {
        heroSection.classList.remove("is-ignited");
        void heroSection.offsetWidth;
        heroSection.classList.add("is-ignited");
      }
      heroIgnitionBtn.classList.add("is-running");
      const label = heroIgnitionBtn.querySelector("span");
      if (label) label.textContent = "M V8 Active";
      if (ignitionUiTimer) clearTimeout(ignitionUiTimer);
      ignitionUiTimer = setTimeout(() => {
        heroIgnitionBtn.classList.remove("is-running");
        if (label) label.textContent = "Start M V8";
        if (heroSection) heroSection.classList.remove("is-ignited");
      }, 3600);
    });
  }

  /* ========================================================================
     5. MODELS SHOWCASE GRID & FILTERING
     ======================================================================== */
  let modelsSectionObserved = false;

  function animateModelCards() {
    const cards = Array.from(modelsGrid.querySelectorAll(".model-card"));
    cards.forEach((card, index) => {
      const delay = prefersReducedMotion() ? 0 : index * 85;
      card.style.transitionDelay = `${delay}ms`;
      requestAnimationFrame(() => {
        card.classList.add("is-card-visible");
      });
      setTimeout(() => {
        card.style.transitionDelay = "0ms";
      }, delay + 700);
    });
  }

  function updateCompareTray() {
    if (!compareTray) return;
    if (compareIds.length === 0) {
      compareTray.hidden = true;
      return;
    }
    compareTray.hidden = false;
    const selectedModels = compareIds
      .map((id) => MODELS_DATA.find((m) => m.id === id))
      .filter(Boolean);
    if (selectedModels.length === 1) {
      compareTrayText.textContent = `${selectedModels[0].name} selected — choose 1 more vehicle to compare.`;
      compareOpenBtn.disabled = true;
    } else if (selectedModels.length === 2) {
      compareTrayText.textContent = `${selectedModels[0].name} vs. ${selectedModels[1].name}`;
      compareOpenBtn.disabled = false;
    }
  }

  function renderModelsGrid(filterKey, animateNow = false) {
    const filtered =
      filterKey === "all"
        ? MODELS_DATA
        : MODELS_DATA.filter((item) => item.category === filterKey);

    modelsGrid.innerHTML = filtered
      .map(
        (car) => {
          const isCompared = compareIds.includes(car.id);
          return `
      <article class="model-card" data-model-id="${car.id}">
        <div class="model-card__media">
          <img src="${car.image}" alt="${car.alt}" loading="lazy" decoding="async" width="1280" height="720" />
          <div class="model-card__badges">
            <span class="mono-tag ${car.category === "electric" ? "mono-tag--blue" : ""}">${car.categoryLabel}</span>
            <span class="mono-tag">${car.price}</span>
          </div>
        </div>
        <div class="model-card__body">
          <h3 class="model-card__title">${car.name}</h3>
          <p class="model-card__tagline">${car.tagline}</p>
          <div class="model-card__specs">
            ${car.quickSpecs
              .map(
                (spec) => `
              <div class="spec-mini">
                <span class="spec-mini__label">${spec.label}</span>
                <span class="spec-mini__value">${spec.value}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="model-card__actions">
            <button type="button" class="btn btn--outline btn--sm js-open-details" data-id="${car.id}">
              View Details
            </button>
            <button type="button" class="btn btn--ghost btn--sm js-toggle-compare ${isCompared ? "btn--compare-active" : ""}" data-id="${car.id}" aria-pressed="${isCompared}">
              ${isCompared ? "Added" : "Compare"}
            </button>
            <button type="button" class="btn btn--primary btn--sm js-quick-book" data-booking="${car.bookingValue}">
              Book
            </button>
          </div>
        </div>
      </article>
    `;
        }
      )
      .join("");

    if (animateNow || modelsSectionObserved || !("IntersectionObserver" in window)) {
      animateModelCards();
    }
  }

  // Scroll-triggered reveals for sections and staggered cards
  const revealTargets = Array.from(document.querySelectorAll(".reveal-item"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === modelsGrid) {
            modelsSectionObserved = true;
            animateModelCards();
          } else {
            entry.target.classList.add("is-visible");
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
    revealObserver.observe(modelsGrid);
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
    modelsSectionObserved = true;
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (!chip.dataset.filter) return;
      activeFilter = chip.dataset.filter;
      filterChips.forEach((btn) => {
        const active = btn === chip;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderModelsGrid(activeFilter, true);
    });
  });

  // Event delegation for model cards
  modelsGrid.addEventListener("click", (event) => {
    const detailsBtn = event.target.closest(".js-open-details");
    if (detailsBtn) {
      openModelModal(detailsBtn.dataset.id, detailsBtn);
      return;
    }

    const compareBtn = event.target.closest(".js-toggle-compare");
    if (compareBtn) {
      const id = compareBtn.dataset.id;
      if (compareIds.includes(id)) {
        compareIds = compareIds.filter((item) => item !== id);
      } else {
        if (compareIds.length >= 2) compareIds.shift();
        compareIds.push(id);
      }
      updateCompareTray();
      renderModelsGrid(activeFilter, true);
      return;
    }

    const bookBtn = event.target.closest(".js-quick-book");
    if (bookBtn) {
      jumpToBookingWithModel(bookBtn.dataset.booking);
    }
  });

  function openCompareModal(triggerEl) {
    if (compareIds.length < 2 || !compareModal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    const cars = compareIds.map((id) => MODELS_DATA.find((m) => m.id === id)).filter(Boolean);
    compareGrid.innerHTML = cars
      .map(
        (car) => `
      <div class="compare-col">
        <img src="${car.image}" alt="${car.alt}" decoding="async" />
        <h4>${car.name}</h4>
        <p class="compare-col__price">${car.price}</p>
        <ul class="compare-specs-list">
          ${car.fullSpecs.map((s) => `<li><span>${s.label}</span><strong>${s.value}</strong></li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("");
    compareModal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = compareModal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeCompareModal() {
    if (!compareModal || compareModal.hidden) return;
    compareModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  if (compareOpenBtn) {
    compareOpenBtn.addEventListener("click", () => openCompareModal(compareOpenBtn));
  }
  if (compareClearBtn) {
    compareClearBtn.addEventListener("click", () => {
      compareIds = [];
      updateCompareTray();
      renderModelsGrid(activeFilter, true);
    });
  }
  if (compareModal) {
    compareModal.querySelectorAll("[data-compare-close]").forEach((el) => {
      el.addEventListener("click", closeCompareModal);
    });
  }

  // Footer filter jump links
  document.querySelectorAll("[data-footer-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetFilter = link.dataset.footerFilter;
      const targetChip = filterChips.find((c) => c.dataset.filter === targetFilter);
      if (targetChip) targetChip.click();
    });
  });

  renderModelsGrid(activeFilter);

  /* ========================================================================
     6. ACCESSIBLE MODALS (MODEL DETAILS & INFO)
     ======================================================================== */
  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);
  }

  function trapFocus(modalEl, event) {
    if (event.key !== "Tab") return;
    const focusables = getFocusableElements(modalEl);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openModelModal(modelId, triggerEl) {
    const car = MODELS_DATA.find((item) => item.id === modelId);
    if (!car) return;

    currentModalModel = car;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalImage.src = car.image;
    modalImage.alt = car.alt;
    modalCategory.textContent = car.categoryLabel.toUpperCase();
    modalCategory.className = `mono-tag ${car.category === "electric" ? "mono-tag--blue" : ""}`;
    modalTitle.textContent = car.name;
    modalPrice.textContent = `${car.price} MSRP`;
    modalDesc.textContent = car.description;

    modalSpecs.innerHTML = car.fullSpecs
      .map(
        (spec) => `
      <div class="modal-spec-box">
        <span>${spec.label}</span>
        <strong>${spec.value}</strong>
      </div>
    `
      )
      .join("");

    modalHighlights.innerHTML = car.highlights.map((item) => `<li>${item}</li>`).join("");

    // Paint finish swatches
    modalPaintName.textContent = car.paints[0].name;
    modalSwatches.innerHTML = car.paints
      .map(
        (paint, idx) => `
      <button
        type="button"
        class="swatch-btn ${idx === 0 ? "is-active" : ""}"
        style="background-color: ${paint.hex}"
        aria-label="Finish: ${paint.name}"
        aria-pressed="${idx === 0}"
        data-paint-name="${paint.name}"
      ></button>
    `
      )
      .join("");

    modelModal.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = modelModal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModelModal() {
    if (modelModal.hidden) return;
    modelModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  modalSwatches.addEventListener("click", (event) => {
    const btn = event.target.closest(".swatch-btn");
    if (!btn) return;
    modalPaintName.textContent = btn.dataset.paintName;
    modalSwatches.querySelectorAll(".swatch-btn").forEach((swatch) => {
      const active = swatch === btn;
      swatch.classList.toggle("is-active", active);
      swatch.setAttribute("aria-pressed", String(active));
    });
  });

  modelModal.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", closeModelModal);
  });

  modalBookBtn.addEventListener("click", () => {
    const targetBooking = currentModalModel ? currentModalModel.bookingValue : "BMW M5 Competition";
    closeModelModal();
    jumpToBookingWithModel(targetBooking);
  });

  function openInfoModal(infoKey, triggerEl) {
    const info = INFO_MODALS[infoKey];
    if (!info) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    infoModalKicker.textContent = info.kicker;
    infoModalTitle.textContent = info.title;
    infoModalContent.innerHTML = info.items
      .map(
        (item) => `
      <div class="info-modal__item">
        <strong>${item.heading}</strong>
        <p>${item.body}</p>
      </div>
    `
      )
      .join("");
    infoModal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = infoModal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeInfoModal() {
    if (infoModal.hidden) return;
    infoModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-info-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openInfoModal(btn.dataset.infoModal, btn));
  });

  infoModal.querySelectorAll("[data-info-close]").forEach((el) => {
    el.addEventListener("click", closeInfoModal);
  });

  document.addEventListener("keydown", (event) => {
    if (!modelModal.hidden) {
      if (event.key === "Escape") {
        closeModelModal();
      } else {
        trapFocus(modelModal, event);
      }
      return;
    }

    if (compareModal && !compareModal.hidden) {
      if (event.key === "Escape") {
        closeCompareModal();
      } else {
        trapFocus(compareModal, event);
      }
      return;
    }

    if (!infoModal.hidden) {
      if (event.key === "Escape") {
        closeInfoModal();
      } else {
        trapFocus(infoModal, event);
      }
      return;
    }

    if (event.key === "Escape" && !mobileNav.hidden) {
      setMobileMenu(false);
      menuToggle.focus();
    }
  });

  /* ========================================================================
     7. PERFORMANCE DRIVE MODE SWITCHER & ELECTRIC SIMULATOR
     ======================================================================== */
  driveModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = DRIVE_MODES[btn.dataset.mode];
      if (!mode) return;

      driveModeBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      driveModeBadgeText.textContent = mode.badge;
      if (dynoOutputText) dynoOutputText.textContent = mode.dynoText;
      if (dynoTorquePath) dynoTorquePath.setAttribute("d", mode.torquePath);
      if (dynoPowerPath) dynoPowerPath.setAttribute("d", mode.powerPath);
      meterThrottleLabel.textContent = mode.throttleLabel;
      meterThrottleFill.style.transform = `scaleX(${(mode.throttlePct / 100).toFixed(2)})`;
      meterChassisLabel.textContent = mode.chassisLabel;
      meterChassisFill.style.transform = `scaleX(${(mode.chassisPct / 100).toFixed(2)})`;
      meterShiftLabel.textContent = mode.shiftLabel;
      meterShiftFill.style.transform = `scaleX(${(mode.shiftPct / 100).toFixed(2)})`;
      meterTorqueLabel.textContent = mode.torqueLabel;
      meterTorqueFill.style.transform = `scaleX(${(mode.torquePct / 100).toFixed(2)})`;
    });
  });

  function updateElectricSimulator() {
    const model = SIM_MODELS[activeSimModel];
    const speed = Number(cruiseSpeedRange.value);

    let speedLabel = "Highway";
    if (speed <= 90) speedLabel = "Urban / Eco";
    else if (speed >= 135) speedLabel = "Autobahn";

    // Physics-inspired aerodynamic drop above 100 km/h
    const speedFactor = 1 - Math.max(0, speed - 100) * 0.0046 + Math.max(0, 100 - speed) * 0.003;
    const estRange = Math.round(model.baseRange * speedFactor);
    const estEff = (model.baseEfficiency / speedFactor).toFixed(1);

    simModelBadge.textContent = model.badge;
    cruiseSpeedOutput.textContent = `${speed} km/h · ${speedLabel}`;
    simRangeOutput.textContent = `${estRange} km`;
    simChargeOutput.textContent = `${model.charge170Min} min`;
    simEffOutput.textContent = `${estEff} kWh`;
  }

  simChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeSimModel = chip.dataset.simModel;
      simChips.forEach((btn) => {
        const active = btn === chip;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      updateElectricSimulator();
    });
  });

  cruiseSpeedRange.addEventListener("input", updateElectricSimulator);
  simBookElectricBtn.addEventListener("click", () => {
    jumpToBookingWithModel(SIM_MODELS[activeSimModel].bookingValue);
  });
  updateElectricSimulator();

  /* ========================================================================
     7B. STUDIO PERSPECTIVES GALLERY
     ======================================================================== */
  function setGallerySlide(index) {
    if (!galleryMainImg || !GALLERY_ITEMS.length) return;
    activeGalleryIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[activeGalleryIndex];
    galleryMainImg.src = item.src;
    galleryMainImg.alt = item.title;
    galleryTag.textContent = item.tag;
    galleryTitle.textContent = item.title;
    galleryDesc.textContent = item.desc;

    if (galleryThumbs) {
      galleryThumbs.querySelectorAll(".gallery-thumb").forEach((thumb, idx) => {
        const active = idx === activeGalleryIndex;
        thumb.classList.toggle("is-active", active);
        thumb.setAttribute("aria-selected", String(active));
      });
    }
  }

  if (galleryThumbs) {
    galleryThumbs.innerHTML = GALLERY_ITEMS.map(
      (item, idx) => `
      <button
        type="button"
        class="gallery-thumb ${idx === 0 ? "is-active" : ""}"
        role="option"
        aria-selected="${idx === 0}"
        aria-label="${item.title}"
        data-gallery-idx="${idx}"
      >
        <img src="${item.src}" alt="" loading="lazy" decoding="async" />
      </button>
    `
    ).join("");

    galleryThumbs.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-gallery-idx]");
      if (btn) setGallerySlide(Number(btn.dataset.galleryIdx));
    });
  }

  if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener("click", () => setGallerySlide(activeGalleryIndex - 1));
  }
  if (galleryNextBtn) {
    galleryNextBtn.addEventListener("click", () => setGallerySlide(activeGalleryIndex + 1));
  }

  /* ========================================================================
     7C. 3D CANVAS ENGINE, 360° TURNTABLE, COCKPIT PAN & 3D DEPTH
     ======================================================================== */
  let currentAngle = 315;
  let targetAngle = 315;
  let dragVelocity = 0;
  let isTurntableDragging = false;
  let dragLastX = 0;
  let autoSpinEnabled = false;
  let showroomViewMode = "exterior";
  let showroomLight = "obsidian";
  let showroomVisible = false;
  let cockpitPanX = 0;
  let cockpitPanY = 0;
  let cockpitDragging = false;
  let cockpitLastX = 0;
  let cockpitLastY = 0;
  let lastAngleSnap = -1;
  let imagesPreloaded = false;

  const LIGHT_PALETTES = {
    obsidian: { primary: "rgba(28, 105, 212, 0.42)", secondary: "rgba(255, 255, 255, 0.16)", accent: "rgba(0, 154, 218, 0.35)" },
    motorsport: { primary: "rgba(226, 35, 26, 0.45)", secondary: "rgba(28, 105, 212, 0.42)", accent: "rgba(0, 154, 218, 0.45)" },
    cobalt: { primary: "rgba(0, 154, 218, 0.55)", secondary: "rgba(59, 130, 246, 0.38)", accent: "rgba(147, 197, 253, 0.42)" }
  };

  const particles3d = Array.from({ length: 26 }, (_, i) => ({
    angle: (i / 26) * Math.PI * 2,
    radius: 0.35 + ((i * 37) % 100) / 145,
    height: ((i * 53) % 100) / 100,
    size: 1.1 + (i % 3) * 0.7,
    speed: 0.002 + (i % 5) * 0.0006
  }));

  function preload360Frames() {
    if (imagesPreloaded) return;
    imagesPreloaded = true;
    TURNTABLE_ANGLES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }

  function normalizeAngle(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function shortestAngleDiff(from, to) {
    return ((to - from + 540) % 360) - 180;
  }

  function openHotspot(item, btnEl) {
    if (!hotspotCard) return;
    hotspotKicker.textContent = item.kicker;
    hotspotTitle.textContent = item.title;
    hotspotDesc.textContent = item.desc;
    hotspotCard.hidden = false;
    document.querySelectorAll(".hotspot-dot").forEach((dot) => {
      dot.classList.toggle("is-active", dot === btnEl);
    });
  }

  if (hotspotCloseBtn) {
    hotspotCloseBtn.addEventListener("click", () => {
      hotspotCard.hidden = true;
      document.querySelectorAll(".hotspot-dot").forEach((dot) => dot.classList.remove("is-active"));
    });
  }

  function renderExteriorHotspots(snapDeg) {
    if (!showroomHotspots) return;
    const visibleSpots = EXTERIOR_HOTSPOTS.filter((h) => Boolean(h.coords[snapDeg]));
    showroomHotspots.innerHTML = visibleSpots
      .map((spot) => {
        const [x, y] = spot.coords[snapDeg];
        return `<button type="button" class="hotspot-dot" style="left:${x}%;top:${y}%;" aria-label="${spot.title}" data-hotspot="${spot.id}"></button>`;
      })
      .join("");
  }

  if (showroomHotspots) {
    showroomHotspots.addEventListener("click", (event) => {
      const btn = event.target.closest(".hotspot-dot");
      if (!btn) return;
      event.stopPropagation();
      const spot = EXTERIOR_HOTSPOTS.find((h) => h.id === btn.dataset.hotspot);
      if (spot) openHotspot(spot, btn);
    });
  }

  if (cockpitHotspotsEl) {
    cockpitHotspotsEl.innerHTML = COCKPIT_HOTSPOTS.map(
      (spot) =>
        `<button type="button" class="hotspot-dot" style="left:${spot.x}%;top:${spot.y}%;" aria-label="${spot.title}" data-cockpit-spot="${spot.id}"></button>`
    ).join("");

    cockpitHotspotsEl.addEventListener("click", (event) => {
      const btn = event.target.closest(".hotspot-dot");
      if (!btn) return;
      event.stopPropagation();
      const spot = COCKPIT_HOTSPOTS.find((h) => h.id === btn.dataset.cockpitSpot);
      if (spot) openHotspot(spot, btn);
    });
  }

  function updateTurntableFrames() {
    if (!turntableImgA || !turntableImgB) return;
    const norm = normalizeAngle(currentAngle);
    const step = 45;
    const idxA = Math.floor(norm / step) % TURNTABLE_ANGLES.length;
    const idxB = (idxA + 1) % TURNTABLE_ANGLES.length;
    const frac = (norm - idxA * step) / step;

    const frameA = TURNTABLE_ANGLES[idxA];
    const frameB = TURNTABLE_ANGLES[idxB];

    if (turntableImgA.getAttribute("src") !== frameA.src) {
      turntableImgA.src = frameA.src;
    }
    if (turntableImgB.getAttribute("src") !== frameB.src) {
      turntableImgB.src = frameB.src;
    }
    turntableImgB.style.opacity = frac.toFixed(3);

    const nearestIdx = Math.round(norm / step) % TURNTABLE_ANGLES.length;
    const nearest = TURNTABLE_ANGLES[nearestIdx];

    if (showroomAzimuthReadout && showroomViewMode === "exterior") {
      showroomAzimuthReadout.textContent = `${Math.round(norm)}° · ${nearest.label}`;
    }

    if (nearest.angle !== lastAngleSnap) {
      lastAngleSnap = nearest.angle;
      anglePresetBtns.forEach((pill) => {
        pill.classList.toggle("is-active", Number(pill.dataset.angle) === nearest.angle);
      });
      renderExteriorHotspots(nearest.angle);
    }

    if (turntable3dWrap && !prefersReducedMotion()) {
      const tiltY = Math.max(-7, Math.min(7, dragVelocity * 0.45));
      turntable3dWrap.style.transform = `rotateY(${tiltY.toFixed(2)}deg)`;
    }
  }

  function draw3DShowroomFloor() {
    if (!showroomCanvas || !showroomVisible) return;
    const rect = showroomCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));

    if (showroomCanvas.width !== w || showroomCanvas.height !== h) {
      showroomCanvas.width = w;
      showroomCanvas.height = h;
    }

    const ctx = showroomCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const palette = LIGHT_PALETTES[showroomLight] || LIGHT_PALETTES.obsidian;
    const cx = w * 0.5;
    const cy = h * 0.78;
    const rxOuter = w * 0.36;
    const ryOuter = h * 0.105;
    const rad = (currentAngle * Math.PI) / 180;

    // 3D Concentric Showroom Turntable Rings
    [1, 0.78, 0.56].forEach((scale, idx) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rxOuter * scale, ryOuter * scale, 0, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 0 ? palette.primary : idx === 1 ? palette.accent : palette.secondary;
      ctx.lineWidth = (idx === 0 ? 2 : 1.1) * dpr;
      ctx.stroke();
    });

    // Rotating 3D Perspective Spokes synced to turntable angle
    const spokeCount = 12;
    ctx.lineWidth = 1 * dpr;
    ctx.strokeStyle = palette.secondary;
    for (let i = 0; i < spokeCount; i++) {
      const a = rad + (i / spokeCount) * Math.PI * 2;
      const x1 = cx + Math.cos(a) * rxOuter * 0.56;
      const y1 = cy + Math.sin(a) * ryOuter * 0.56;
      const x2 = cx + Math.cos(a) * rxOuter;
      const y2 = cy + Math.sin(a) * ryOuter;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Orbiting 3D Volumetric Dust Nodes
    particles3d.forEach((p) => {
      p.angle += p.speed;
      const theta = p.angle + rad * 0.5;
      const px = cx + Math.cos(theta) * (w * p.radius * 0.55);
      const depth = (Math.sin(theta) + 1) * 0.5;
      const py = h * 0.25 + p.height * h * 0.45 + Math.sin(theta) * (h * 0.04);
      ctx.beginPath();
      ctx.arc(px, py, p.size * (0.6 + depth * 0.7) * dpr, 0, Math.PI * 2);
      ctx.fillStyle = palette.accent;
      ctx.globalAlpha = 0.16 + depth * 0.36;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function step3DLoop() {
    if (!showroomVisible) return;

    if (showroomViewMode === "exterior") {
      if (!isTurntableDragging) {
        if (autoSpinEnabled) {
          targetAngle = normalizeAngle(targetAngle + 0.45);
        } else if (Math.abs(dragVelocity) > 0.05) {
          targetAngle = normalizeAngle(targetAngle + dragVelocity);
          dragVelocity *= 0.92;
        } else {
          dragVelocity = 0;
        }
      }
      const diff = shortestAngleDiff(currentAngle, targetAngle);
      if (!autoSpinEnabled && Math.abs(diff) < 0.35 && Math.abs(dragVelocity) < 0.05) {
        currentAngle = targetAngle;
      } else {
        currentAngle = normalizeAngle(currentAngle + diff * 0.26);
      }
      updateTurntableFrames();
    }

    draw3DShowroomFloor();
    requestAnimationFrame(step3DLoop);
  }

  if (showroomSection && "IntersectionObserver" in window) {
    const showroomObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const wasVisible = showroomVisible;
          showroomVisible = entry.isIntersecting;
          if (showroomVisible && !wasVisible) {
            preload360Frames();
            requestAnimationFrame(step3DLoop);
          }
        });
      },
      { threshold: 0.05 }
    );
    showroomObserver.observe(showroomSection);
  }

  // Pointer Drag for 360° Turntable
  if (turntableStage) {
    turntableStage.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".hotspot-dot")) return;
      isTurntableDragging = true;
      autoSpinEnabled = false;
      if (turntableAutorotateBtn) turntableAutorotateBtn.setAttribute("aria-pressed", "false");
      dragLastX = event.clientX;
      dragVelocity = 0;
      turntableStage.classList.add("is-dragging");
      turntableStage.setPointerCapture(event.pointerId);
    });

    turntableStage.addEventListener("pointermove", (event) => {
      if (!isTurntableDragging) return;
      const dx = event.clientX - dragLastX;
      dragLastX = event.clientX;
      const deltaDeg = dx * 0.48;
      dragVelocity = deltaDeg;
      targetAngle = normalizeAngle(targetAngle + deltaDeg);
    });

    const endDrag = () => {
      isTurntableDragging = false;
      turntableStage.classList.remove("is-dragging");
    };
    turntableStage.addEventListener("pointerup", endDrag);
    turntableStage.addEventListener("pointercancel", endDrag);

    turntableStage.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        autoSpinEnabled = false;
        targetAngle = normalizeAngle(Math.round(targetAngle / 45) * 45 + 45);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        autoSpinEnabled = false;
        targetAngle = normalizeAngle(Math.round(targetAngle / 45) * 45 - 45);
      }
    });
  }

  // Angle Preset Pills
  anglePresetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      autoSpinEnabled = false;
      if (turntableAutorotateBtn) turntableAutorotateBtn.setAttribute("aria-pressed", "false");
      dragVelocity = 0;
      targetAngle = Number(btn.dataset.angle);
      if (!showroomVisible) {
        currentAngle = targetAngle;
        updateTurntableFrames();
      }
    });
  });

  if (turntableAutorotateBtn) {
    turntableAutorotateBtn.addEventListener("click", () => {
      autoSpinEnabled = !autoSpinEnabled;
      turntableAutorotateBtn.setAttribute("aria-pressed", String(autoSpinEnabled));
    });
  }

  // Studio Light Switcher
  studioLightBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      showroomLight = btn.dataset.studioLight;
      if (showroomShell) showroomShell.setAttribute("data-light", showroomLight);
      studioLightBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  // View Mode Switcher (Exterior 360° <-> Cockpit 3D Pan)
  viewModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      showroomViewMode = btn.dataset.viewMode;
      viewModeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (hotspotCard) hotspotCard.hidden = true;

      const isInterior = showroomViewMode === "interior";
      if (turntableStage) turntableStage.hidden = isInterior;
      if (cockpitPanStage) cockpitPanStage.hidden = !isInterior;
      const angleBar = document.getElementById("angle-presets");
      if (angleBar) angleBar.hidden = isInterior;
      if (turntableAutorotateBtn) turntableAutorotateBtn.hidden = isInterior;
      if (showroomAzimuthReadout) {
        showroomAzimuthReadout.textContent = isInterior ? "3D COCKPIT PANORAMA" : `${Math.round(currentAngle)}° · FRONT LEFT 3/4`;
      }
    });
  });

  // Interactive 3D Cockpit Drag-to-Pan
  function applyCockpitTransform() {
    if (!cockpitPanImg || !cockpit3dWrap) return;
    cockpitPanImg.style.transform = `scale(1.22) translate3d(${cockpitPanX.toFixed(1)}px, ${cockpitPanY.toFixed(1)}px, 0)`;
    if (!prefersReducedMotion()) {
      cockpit3dWrap.style.transform = `rotateY(${(-cockpitPanX * 0.08).toFixed(2)}deg) rotateX(${(cockpitPanY * 0.08).toFixed(2)}deg)`;
    }
  }

  if (cockpitPanStage) {
    cockpitPanStage.addEventListener("pointerdown", (event) => {
      if (event.target.closest(".hotspot-dot")) return;
      cockpitDragging = true;
      cockpitLastX = event.clientX;
      cockpitLastY = event.clientY;
      cockpitPanStage.classList.add("is-dragging");
      cockpitPanStage.setPointerCapture(event.pointerId);
    });
    cockpitPanStage.addEventListener("pointermove", (event) => {
      if (!cockpitDragging) return;
      const dx = event.clientX - cockpitLastX;
      const dy = event.clientY - cockpitLastY;
      cockpitLastX = event.clientX;
      cockpitLastY = event.clientY;
      cockpitPanX = Math.max(-90, Math.min(90, cockpitPanX + dx * 0.45));
      cockpitPanY = Math.max(-42, Math.min(42, cockpitPanY + dy * 0.35));
      applyCockpitTransform();
    });
    const endCockpit = () => {
      cockpitDragging = false;
      cockpitPanStage.classList.remove("is-dragging");
    };
    cockpitPanStage.addEventListener("pointerup", endCockpit);
    cockpitPanStage.addEventListener("pointercancel", endCockpit);
  }

  // Site-wide 3D Pointer Tilt on Hero & Model Cards (fine pointer only)
  const supportsFinePointer =
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  if (supportsFinePointer && !prefersReducedMotion()) {
    if (heroSection && heroCarImage) {
      let heroRx = 0;
      let heroRy = 0;
      let targetRx = 0;
      let targetRy = 0;
      let heroTiltRaf = null;

      function updateHero3D() {
        heroRx += (targetRx - heroRx) * 0.12;
        heroRy += (targetRy - heroRy) * 0.12;
        heroCarImage.style.transform = `perspective(1400px) rotateX(${heroRx.toFixed(2)}deg) rotateY(${heroRy.toFixed(2)}deg) scale(1.015)`;
        if (Math.abs(targetRx - heroRx) > 0.02 || Math.abs(targetRy - heroRy) > 0.02) {
          heroTiltRaf = requestAnimationFrame(updateHero3D);
        } else {
          heroTiltRaf = null;
        }
      }

      heroSection.addEventListener("pointermove", (event) => {
        if (!document.body.classList.contains("hero-revealed") || window.innerWidth <= 960) return;
        const rect = heroSection.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        targetRy = nx * 4.5;
        targetRx = -ny * 3.0;
        if (!heroTiltRaf) heroTiltRaf = requestAnimationFrame(updateHero3D);
      });

      heroSection.addEventListener("pointerleave", () => {
        targetRx = 0;
        targetRy = 0;
        if (!heroTiltRaf) heroTiltRaf = requestAnimationFrame(updateHero3D);
      });
    }

    if (modelsGrid) {
      modelsGrid.addEventListener("pointermove", (event) => {
        const card = event.target.closest(".model-card.is-card-visible");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        card.classList.add("is-tilting");
        card.style.setProperty("--rx", `${(-ny * 6.5).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(nx * 7.5).toFixed(2)}deg`);
      });

      modelsGrid.addEventListener("pointerout", (event) => {
        const card = event.target.closest(".model-card");
        if (card && !card.contains(event.relatedTarget)) {
          card.classList.remove("is-tilting");
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        }
      });
    }
  }

  // Initialize initial 360° state cleanly
  updateTurntableFrames();

  /* ========================================================================
     8. TEST-DRIVE FORM VALIDATION & INSTANT CONFIRMATION
     ======================================================================== */
  function getTodayLocalISO() {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().split("T")[0];
  }

  if (bookingDateInput) {
    bookingDateInput.min = getTodayLocalISO();
  }

  function setFieldError(inputEl, message) {
    const errId = inputEl.getAttribute("aria-describedby");
    const errEl = errId ? document.getElementById(errId) : null;
    inputEl.setAttribute("aria-invalid", "true");
    if (errEl) {
      errEl.textContent = message;
      errEl.hidden = false;
    }
  }

  function clearFieldError(inputEl) {
    const errId = inputEl.getAttribute("aria-describedby");
    const errEl = errId ? document.getElementById(errId) : null;
    inputEl.removeAttribute("aria-invalid");
    if (errEl) {
      errEl.textContent = "";
      errEl.hidden = true;
    }
  }

  const formValidators = [
    {
      el: bookingModelSelect,
      validate: (val) => (val.trim() ? "" : "Select the BMW model you would like to drive.")
    },
    {
      el: bookingCenterSelect,
      validate: (val) => (val.trim() ? "" : "Choose a flagship showroom location.")
    },
    {
      el: bookingDateInput,
      validate: (val) => {
        if (!val) return "Select a preferred appointment date.";
        if (val < getTodayLocalISO()) return "Choose today or a future appointment date.";
        return "";
      }
    },
    {
      el: bookingNameInput,
      validate: (val) => (val.trim().length >= 2 ? "" : "Enter your full name (at least 2 characters).")
    },
    {
      el: bookingEmailInput,
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
          ? ""
          : "Enter a valid email address (e.g. name@domain.com)."
    },
    {
      el: bookingPhoneInput,
      validate: (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 7 ? "" : "Enter a valid phone number with at least 7 digits.";
      }
    },
    {
      el: bookingConsentInput,
      validate: (_val, el) => (el.checked ? "" : "Confirm concierge contact consent to continue.")
    }
  ];

  // Clear inline errors interactively once corrected
  formValidators.forEach(({ el, validate }) => {
    const evt = el.tagName === "SELECT" || el.type === "checkbox" || el.type === "date" ? "change" : "input";
    el.addEventListener(evt, () => {
      if (el.getAttribute("aria-invalid") === "true") {
        const err = validate(el.value, el);
        if (!err) clearFieldError(el);
      }
    });
  });

  // Before / After Paint Correction Split Slider
  let splitPct = 50;
  let splitDragging = false;

  function setSplitPosition(nextPct) {
    splitPct = Math.min(95, Math.max(5, Number(nextPct) || 50));
    if (splitAfterLayer) {
      splitAfterLayer.style.clipPath = `inset(0 ${(100 - splitPct).toFixed(1)}% 0 0)`;
    }
    if (splitDivider) {
      splitDivider.style.left = `${splitPct.toFixed(1)}%`;
    }
    if (splitCompare) {
      splitCompare.setAttribute("aria-valuenow", String(Math.round(splitPct)));
    }
    const norm = Math.max(0, Math.min(1, (splitPct - 5) / 90));
    if (swirlCounter) {
      swirlCounter.textContent = Math.round(2844 * (1 - norm)).toLocaleString("en-US");
    }
    if (glossCounter) {
      glossCounter.textContent = `${Math.round(splitPct)}%`;
    }
  }

  function updateSplitFromClientX(clientX) {
    if (!splitCompare) return;
    const rect = splitCompare.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPosition(pct);
  }

  if (splitCompare) {
    splitCompare.addEventListener("pointerdown", (e) => {
      splitDragging = true;
      splitCompare.setPointerCapture(e.pointerId);
      updateSplitFromClientX(e.clientX);
    });
    splitCompare.addEventListener("pointermove", (e) => {
      if (!splitDragging) return;
      updateSplitFromClientX(e.clientX);
    });
    const endSplitDrag = (e) => {
      if (!splitDragging) return;
      splitDragging = false;
      if (splitCompare.hasPointerCapture(e.pointerId)) {
        splitCompare.releasePointerCapture(e.pointerId);
      }
    };
    splitCompare.addEventListener("pointerup", endSplitDrag);
    splitCompare.addEventListener("pointercancel", endSplitDrag);
    splitCompare.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSplitPosition(splitPct - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setSplitPosition(splitPct + 5);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSplitPosition(5);
      } else if (e.key === "End") {
        e.preventDefault();
        setSplitPosition(95);
      }
    });
    setSplitPosition(50);
  }

  // Quote & Time-Slot Build Preview Configurator
  const SLOT_DAY_NAMES = {
    Thu: "Thursday",
    Fri: "Friday",
    Sat: "Saturday",
    Sun: "Sunday",
    Mon: "Monday",
    Tue: "Tuesday",
    Wed: "Wednesday"
  };

  function getSelectedModelBuild() {
    const modelName =
      bookingModelSelect && bookingModelSelect.value
        ? bookingModelSelect.value
        : "BMW M5 Competition";
    const base = MODEL_PRICING[modelName] || MODEL_PRICING["BMW M5 Competition"];
    return {
      modelName,
      total: base.price + selectedPackagePrice,
      img: base.img
    };
  }

  function updateBuildPreview() {
    const build = getSelectedModelBuild();
    const centerName =
      bookingCenterSelect && bookingCenterSelect.value
        ? bookingCenterSelect.value.replace(" Flagship", "")
        : "Munich — BMW Welt";

    if (buildPreviewImg && buildPreviewImg.getAttribute("src") !== build.img) {
      buildPreviewImg.setAttribute("src", build.img);
      buildPreviewImg.setAttribute("alt", `${build.modelName} configuration preview`);
    }
    if (buildPreviewTag) {
      buildPreviewTag.textContent = `YOUR BUILD · ${selectedPackage.toUpperCase()}`;
    }
    if (buildPreviewName) {
      buildPreviewName.textContent = build.modelName;
    }
    if (buildPreviewMeta) {
      buildPreviewMeta.textContent = `${centerName} · ${selectedSlot}`;
    }
    if (buildTotalPrice) {
      buildTotalPrice.textContent = `$${build.total.toLocaleString("en-US")}`;
    }
  }

  packageCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectedPackage = card.dataset.pkg || "Standard";
      selectedPackagePrice = Number(card.dataset.pkgPrice) || 0;
      packageCards.forEach((btn) => {
        const active = btn === card;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      updateBuildPreview();
    });
  });

  slotPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedSlot = pill.dataset.slot || "Sat 11:30";
      slotPills.forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      updateBuildPreview();
    });
  });

  if (bookingModelSelect) {
    bookingModelSelect.addEventListener("change", updateBuildPreview);
  }
  if (bookingCenterSelect) {
    bookingCenterSelect.addEventListener("change", updateBuildPreview);
  }
  updateBuildPreview();

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const errors = [];
    formValidators.forEach(({ el, validate }) => {
      const msg = validate(el.value, el);
      if (msg) {
        setFieldError(el, msg);
        errors.push({ id: el.id, msg });
      } else {
        clearFieldError(el);
      }
    });

    if (errors.length > 0) {
      errorSummaryList.innerHTML = errors
        .map((item) => `<li><a href="#${item.id}">${item.msg}</a></li>`)
        .join("");
      errorSummary.hidden = false;
      errorSummary.focus();
      return;
    }

    errorSummary.hidden = true;
    errorSummaryList.innerHTML = "";

    const build = getSelectedModelBuild();
    const slotPrefix = selectedSlot.split(" ")[0];
    const dayHeading = SLOT_DAY_NAMES[slotPrefix] || "Soon";
    const randomCode = Math.floor(10000 + Math.random() * 90000);
    if (confirmHeading) {
      confirmHeading.textContent = `Booked · See you ${dayHeading}`;
    }
    confirmRef.textContent = `BMW-M-${randomCode}`;
    confirmModel.textContent = `${bookingModelSelect.value} · ${selectedPackage}`;
    confirmCenter.textContent = `${bookingCenterSelect.value} · ${selectedSlot}`;
    confirmDate.textContent = bookingDateInput.value;
    confirmGuest.textContent = `${bookingNameInput.value.trim()} · $${build.total.toLocaleString("en-US")} est.`;

    bookingForm.hidden = true;
    bookingConfirmation.hidden = false;
    bookingConfirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  resetBookingBtn.addEventListener("click", () => {
    bookingForm.reset();
    selectedPackage = "Standard";
    selectedPackagePrice = 0;
    selectedSlot = "Sat 11:30";
    packageCards.forEach((btn, idx) => {
      const active = idx === 0;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    slotPills.forEach((btn) => {
      const active = btn.dataset.slot === selectedSlot;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateBuildPreview();
    formValidators.forEach(({ el }) => clearFieldError(el));
    errorSummary.hidden = true;
    bookingConfirmation.hidden = true;
    bookingForm.hidden = false;
    bookingModelSelect.focus();
  });
})();
