export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Capabilities", href: "#what-we-do" },
  { label: "Operations", href: "#live-monitoring" },
  { label: "Setup", href: "#how-model-is-built" },
  { label: "Planning", href: "#what-if" },
  { label: "Industries", href: "#use-cases" },
  { label: "FAQ", href: "#faq" },
];

export const HERO_CONTENT = {
  badge: "Live 3D Operations Platform",
  headlinePrefix: "See your operation, ",
  headlineGradient: "live, in 3D.",
  subheadline: "See your entire plant, warehouse, or site in a live 3D view. Spot bottlenecks early, prevent downtime, and test decisions before committing capital.",
  ctaPrimary: "Open Live Demo",
  ctaSecondary: "See how it works",
  hudMetrics: [
    { label: "Active Stations", value: "8 / 8", tag: "SAMPLE", status: "running" },
    { label: "Hourly Output", value: "482 units/hr", tag: "SAMPLE", status: "running" },
    { label: "Active Alerts", value: "0 Critical", tag: "SAMPLE", status: "running" },
  ],
};

export const WHAT_IS_TWIN_CONTENT = {
  badge: "Business Value",
  title: "From scattered reports to one clear 3D view",
  subtitle: "A digital twin is not a static drawing. It is a live visual mirror of your daily operations, built so leaders and managers can track output and test changes in real time.",
  comparison: {
    physical: {
      title: "Your Physical Operation",
      description: "Active stations, production schedules, staffing zones, and material flows across your shop floor.",
      specs: ["Live station status updates", "Shift output and pacing", "Safety and heat thresholds"],
    },
    digital: {
      title: "Your Live 3D View",
      description: "An intuitive 3D replica where teams track performance, spot delays early, and test business scenarios.",
      specs: ["Instant visibility across teams", "Early warning before stoppages", "Risk-free what-if planning"],
    },
  },
};

export interface MachineData {
  id: string;
  name: string;
  type: string;
  status: 'running' | 'idle' | 'alert';
  temp: string;
  vibration: string;
  throughput: string;
  load: number; // percentage
  coordinates: [number, number, number];
  description: string;
}

export const SAMPLE_MACHINES: MachineData[] = [
  {
    id: "m1",
    name: "Machining Line 01",
    type: "Production",
    status: "running",
    temp: "64.2°C",
    vibration: "Normal",
    throughput: "142 units/hr",
    load: 88,
    coordinates: [-4, 0.75, -2],
    description: "Primary aluminum parts shaping and finishing line"
  },
  {
    id: "m2",
    name: "Assembly Station A",
    type: "Assembly",
    status: "running",
    temp: "48.7°C",
    vibration: "Normal",
    throughput: "210 units/hr",
    load: 92,
    coordinates: [0, 0.75, -2],
    description: "Automated component assembly and fastening station"
  },
  {
    id: "m3",
    name: "Quality & Sorting 01",
    type: "Inspection",
    status: "running",
    temp: "41.0°C",
    vibration: "Normal",
    throughput: "320 units/hr",
    load: 74,
    coordinates: [4, 0.75, -2],
    description: "High-speed visual quality check and sorting line"
  },
  {
    id: "m4",
    name: "Forming Press 02",
    type: "Forming",
    status: "idle",
    temp: "37.5°C",
    vibration: "Standby",
    throughput: "0 units/hr",
    load: 12,
    coordinates: [-4, 0.75, 2],
    description: "Heavy sheet forming press scheduled for Batch B"
  },
  {
    id: "m5",
    name: "Packaging & Dispatch",
    type: "Packaging",
    status: "running",
    temp: "52.3°C",
    vibration: "Normal",
    throughput: "195 units/hr",
    load: 85,
    coordinates: [0, 0.75, 2],
    description: "Automated carton packing and pallet wrapping station"
  },
  {
    id: "m6",
    name: "Fleet Charging Hub",
    type: "Logistics",
    status: "alert",
    temp: "71.8°C",
    vibration: "Elevated",
    throughput: "3 carts docked",
    load: 96,
    coordinates: [4, 0.75, 2],
    description: "Floor transport charging bay reporting higher heat"
  },
];

export const SIMULATION_PRESETS = [
  { name: "Standard Shift", speed: 1.0, workers: 6, downtime: 2, throughput: "482 units/hr", efficiency: "94%" },
  { name: "High Demand Rush", speed: 1.8, workers: 10, downtime: 1, throughput: "614 units/hr", efficiency: "97%" },
  { name: "Planned Maintenance", speed: 0.6, workers: 4, downtime: 15, throughput: "288 units/hr", efficiency: "72%" },
];

export const REPLAY_TIMELINE_EVENTS = [
  { time: "00:02", title: "Shift Start", type: "info", desc: "Morning shift started on schedule across all stations" },
  { time: "00:06", title: "Peak Output Reached", type: "info", desc: "Order volume and assembly output hit shift high" },
  { time: "00:11", title: "Heat & Load Warning", type: "warning", desc: "Fleet charging bay reached heat threshold during rush" },
  { time: "00:16", title: "Issue Resolved", type: "recovery", desc: "Backup cooling restored normal operating pace" },
  { time: "00:20", title: "Order Batch Completed", type: "success", desc: "Work order 402 packed, checked, and cleared for dispatch" },
];

export const ANIMATED_CLIPS = [
  {
    id: "factory-clip",
    title: "Production & Assembly Line",
    category: "Manufacturing",
    description: "Watch production lines, assembly steps, and daily output targets stay on schedule.",
    badge: "Production Flow",
  },
  {
    id: "warehouse-clip",
    title: "Warehouse & Fulfillment",
    category: "Logistics",
    description: "Track inventory movement, loading docks, and order dispatch without congestion.",
    badge: "Dispatch Flow",
  },
  {
    id: "construction-clip",
    title: "Capital Construction Site",
    category: "Construction Projects",
    description: "Coordinate cranes, material deliveries, and milestones to keep projects on budget.",
    badge: "Site Schedule",
  },
  {
    id: "hospital-clip",
    title: "Hospital Patient Flow",
    category: "Healthcare Operations",
    description: "Improve patient intake flow, room turnover, and staff scheduling across departments.",
    badge: "Capacity Planning",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Connect Your Data",
    description: "Link your existing production logs, schedules, and floor trackers without replacing your current tools.",
    subtext: "Works alongside your existing business software.",
  },
  {
    step: "02",
    title: "Build Your Visual Twin",
    description: "Our specialists turn your facility layout and active zones into an intuitive, interactive 3D map.",
    subtext: "Zero technical setup effort required from your team.",
  },
  {
    step: "03",
    title: "Test Decisions Safely",
    description: "Run what-if scenarios on staffing, order surges, and maintenance windows before touching live shifts.",
    subtext: "Compare outcomes side-by-side with zero operational risk.",
  },
  {
    step: "04",
    title: "Roll Out & Cut Costs",
    description: "Share clear schedules, prevent costly stoppages, and align leadership and floor managers around one view.",
    subtext: "Shared visibility across plants and leadership teams.",
  },
];

export const USE_CASES = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    icon: "Cpu",
    tagline: "Spot assembly bottlenecks before shifts begin.",
    benefits: [
      "Live station health and output tracking",
      "Immediate stoppage alerts across shop floors",
      "Risk-free shift and schedule testing",
    ],
  },
  {
    id: "logistics",
    title: "Logistics & Warehousing",
    icon: "Boxes",
    tagline: "Keep orders moving and prevent loading dock congestion.",
    benefits: [
      "Clear aisle and fleet traffic visibility",
      "Faster picking and packing turnaround",
      "Stress-testing for peak seasonal order volume",
    ],
  },
  {
    id: "construction",
    title: "Construction & Capital Projects",
    icon: "Building2",
    tagline: "Keep deliveries, heavy equipment, and milestones aligned.",
    benefits: [
      "Clear safety zone and site planning",
      "Material delivery schedule coordination",
      "Visual progress tracking against target dates",
    ],
  },
  {
    id: "healthcare",
    title: "Hospital & Clinical Ops",
    icon: "Activity",
    tagline: "Shorten patient wait times and balance room capacity.",
    benefits: [
      "Emergency intake queue and staffing planning",
      "Instant visibility into shared equipment availability",
      "Faster room and surgical suite turnover",
    ],
  },
];

export const WHY_TWIN_BENEFITS = [
  {
    title: "Fewer Costly Surprises",
    description: "Catch heat warnings, slowdowns, and line jams early before they escalate into lost production hours.",
    tag: "Downtime Prevention",
  },
  {
    title: "Test Changes Without Risk",
    description: "Try faster targets or new shift schedules in a safe 3D preview before changing real operations.",
    tag: "Safe Planning",
  },
  {
    title: "Faster Executive Decisions",
    description: "Replace long spreadsheet reviews with one visual source of truth everyone understands in seconds.",
    tag: "Clear Alignment",
  },
  {
    title: "Spot Hidden Bottlenecks",
    description: "See idle zones, waiting inventory, and slow handoffs that traditional reports hide.",
    tag: "Margin Protection",
  },
  {
    title: "Onboard Teams Faster",
    description: "Train new supervisors and operators on a realistic 3D copy of your facility without pausing real work.",
    tag: "Team Readiness",
  },
  {
    title: "One Shared Picture",
    description: "Keep plant managers, supervisors, planners, and executives aligned around the exact same live view.",
    tag: "Cross-Team Clarity",
  },
];

export const HONEST_STATS = [
  {
    label: "Live Visibility",
    title: "Real-Time Status",
    desc: "See what is operating, idle, or delayed across every zone at a glance.",
  },
  {
    label: "Scenario Planning",
    title: "Zero Floor Disruption",
    desc: "Evaluate shift changes and volume surges without halting live production.",
  },
  {
    label: "Shift Reviews",
    title: "Complete Replay History",
    desc: "Rewind any past shift to verify exactly what happened during a delay.",
  },
  {
    label: "Team Access",
    title: "Built For Every Role",
    desc: "Clear views tailored for floor supervisors, operations heads, and executives.",
  },
];

export const FAQS = [
  {
    question: "What happens if equipment breaks down or stops during a shift?",
    answer: "The moment a station stalls, overheats, or falls behind pace, the 3D view highlights that exact unit in flashing red and sends an instant alert to your floor supervisors via SMS, Slack, or email, helping your team respond faster and cut costly downtime.",
  },
  {
    question: "What is a digital twin in practical business terms?",
    answer: "Think of it as a live, interactive 3D map of your real operation. Unlike a static floor plan or spreadsheet report, it reflects current station performance in real time and lets you test business changes safely before making them.",
  },
  {
    question: "Do we need to replace our existing software or tracking tools?",
    answer: "No. The platform connects to the operational trackers, schedules, and production reports you already use, turning everyday numbers into one clear visual picture for managers and leadership.",
  },
  {
    question: "Can we test staffing or schedule changes without disrupting production?",
    answer: "Yes. Your team can adjust shift staffing, order pace, and maintenance windows in planning mode to see projected hourly output and bottlenecks before committing real floor resources.",
  },
  {
    question: "Can managers review past shifts to see why delays happened?",
    answer: "Yes. Every shift is recorded visually so managers can rewind any stoppage or slowdown like a video, see the exact sequence of events, and prevent repeat delays.",
  },
  {
    question: "Does this only work for manufacturing plants?",
    answer: "No. Operations teams use the same 3D platform across warehouses, distribution hubs, construction sites, hospitals, and multi-site networks.",
  },
  {
    question: "How can our team try it right now?",
    answer: "Click 'Open Live Demo' anywhere on this page to explore a working sample facility directly in your browser, with no downloads or installation required.",
  },
];
