import type { BlogPost, BlogSection } from "@/types";

// Content from the Blog design export (14 posts). Only "fridge-running-constantly" has a full custom article in the
// design; the others use the design's generic three-part template until real articles are written (BACKLOG).

export const BLOG_AUTHORS = {
  mc: { name: "Michael Carter", role: "Master Technician" },
  jw: { name: "James Whitaker", role: "Senior Technician" },
  db: { name: "Daniel Brooks", role: "Laundry Specialist" },
} as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "fridge-running-constantly",
    title: "Why Is My Refrigerator Running Constantly? 5 Common Causes & Solutions",
    excerpt:
      "Learn how dirty condenser coils, worn door gaskets, and faulty thermostats affect cooling efficiency and what you can safely check yourself.",
    category: "Troubleshooting",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Mar 04, 2026",
    readTime: "4 min read",
    cover: "/images/blog/fridge-running-constantly.jpg",
    coverAlt: "Technician testing refrigerator condenser coils",
    author: BLOG_AUTHORS.mc,
  },
  {
    slug: "seasonal-maintenance-checklist",
    title: "Seasonal Appliance Maintenance Checklist for Baltimore Homeowners",
    excerpt:
      "Prevent costly emergency breakdowns with this seasonal checklist covering your washer, dryer, refrigerator, and range.",
    category: "Maintenance",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Feb 18, 2026",
    readTime: "5 min read",
    cover: "/images/blog/seasonal-maintenance-checklist.jpg",
    coverAlt: "Technician working through an appliance maintenance checklist",
    author: BLOG_AUTHORS.mc,
  },
  {
    slug: "extend-appliance-lifespan",
    title: "10 Pro Tips to Extend the Lifespan of Your Kitchen & Laundry Appliances",
    excerpt:
      "Simple daily and monthly habits that keep your dishwasher sparkling, prevent washer odors, and save hundreds in repair bills.",
    category: "Homeowner Tips",
    appliance: { slug: "dishwasher", name: "Dishwasher" },
    date: "Feb 02, 2026",
    readTime: "6 min read",
    cover: "/images/blog/extend-appliance-lifespan.jpg",
    coverAlt: "Dishwasher loaded with clean dishes",
    author: BLOG_AUTHORS.jw,
  },
  {
    slug: "washer-wont-spin",
    title: "Washer Won’t Spin? Check These 4 Things Before You Call",
    excerpt:
      "An unbalanced load, a clogged drain pump or a worn lid switch can stop the spin cycle. Here is how to narrow it down.",
    category: "Troubleshooting",
    appliance: { slug: "washer", name: "Washer" },
    date: "Jan 21, 2026",
    readTime: "4 min read",
    cover: "/images/blog/washer-wont-spin.jpg",
    coverAlt: "Homeowner loading a front-load washing machine",
    author: BLOG_AUTHORS.db,
  },
  {
    slug: "dryer-vent-cleaning",
    title: "How Often Should You Clean Your Dryer Vent?",
    excerpt:
      "Lint build-up is the leading cause of dryer fires. Learn the warning signs and a simple cleaning schedule for your home.",
    category: "Maintenance",
    appliance: { slug: "dryer", name: "Dryer" },
    date: "Jan 09, 2026",
    readTime: "3 min read",
    cover: "/images/blog/dryer-vent-cleaning.jpg",
    coverAlt: "Washer and dryer pair in a laundry room",
    author: BLOG_AUTHORS.db,
  },
  {
    slug: "oven-uneven-heat",
    title: "Oven Heating Unevenly? What It Means and How to Fix It",
    excerpt:
      "Burnt edges and raw centers usually point to a failing bake element, a faulty sensor or a door that no longer seals.",
    category: "Troubleshooting",
    appliance: { slug: "oven", name: "Oven & Range" },
    date: "Dec 15, 2025",
    readTime: "5 min read",
    cover: "/images/blog/oven-uneven-heat.jpg",
    coverAlt: "Modern kitchen with a built-in wall oven",
    author: BLOG_AUTHORS.jw,
  },
  {
    slug: "lower-fridge-energy-bill",
    title: "Lower Your Refrigerator’s Energy Use by Up to 20%",
    excerpt:
      "Temperature settings, coil cleaning and smart loading habits that cut running costs without buying a new fridge.",
    category: "Homeowner Tips",
    appliance: { slug: "refrigerator", name: "Refrigerator" },
    date: "Dec 02, 2025",
    readTime: "4 min read",
    cover: "/images/blog/lower-fridge-energy-bill.jpg",
    coverAlt: "Well-organized refrigerator cooling properly",
    author: BLOG_AUTHORS.mc,
  },
  {
    slug: "dishwasher-not-draining",
    title: "Dishwasher Not Draining: A Step-by-Step Guide",
    excerpt:
      "Standing water after a cycle is often a clogged filter or drain hose. Start with these safe checks before calling a technician.",
    category: "Troubleshooting",
    appliance: { slug: "dishwasher", name: "Dishwasher" },
    date: "Nov 20, 2025",
    readTime: "5 min read",
    cover: "/images/blog/dishwasher-not-draining.jpg",
    coverAlt: "Dishwasher pulled out of the cabinet for service",
    author: BLOG_AUTHORS.jw,
  },
  {
    slug: "repair-or-replace",
    title: "Repair or Replace? How to Decide on an Older Appliance",
    excerpt: "Our 50% rule, typical lifespans by appliance type and the repairs that are almost always worth it.",
    category: "Homeowner Tips",
    appliance: { slug: "washer", name: "Washer" },
    date: "Nov 05, 2025",
    readTime: "6 min read",
    cover: "/images/blog/repair-or-replace.jpg",
    coverAlt: "Vintage kitchen with an old-fashioned icebox",
    author: BLOG_AUTHORS.mc,
  },
  {
    slug: "disposal-humming",
    title: "Garbage Disposal Humming but Not Grinding?",
    excerpt:
      "A humming disposal is usually jammed. Learn how to reset it safely and which foods to keep out of the drain.",
    category: "Troubleshooting",
    appliance: { slug: "disposal", name: "Garbage Disposal" },
    date: "Oct 22, 2025",
    readTime: "3 min read",
    cover: "/images/blog/disposal-humming.jpg",
    coverAlt: "Technician repairing a front-load washer",
    author: BLOG_AUTHORS.db,
  },
  {
    slug: "cooktop-glass-care",
    title: "Caring for Glass and Induction Cooktops",
    excerpt: "Cleaners to avoid, how to remove burnt-on residue and when a crack means the surface must be replaced.",
    category: "Homeowner Tips",
    appliance: { slug: "cooktop", name: "Cooktop & Stove" },
    date: "Oct 08, 2025",
    readTime: "4 min read",
    cover: "/images/blog/cooktop-glass-care.jpg",
    coverAlt: "Bright kitchen with a glass cooktop and stainless appliances",
    author: BLOG_AUTHORS.jw,
  },
  {
    slug: "ice-maker-not-making-ice",
    title: "Ice Maker Not Making Ice? 6 Likely Causes",
    excerpt:
      "From a frozen fill tube to a clogged water filter, these are the issues we see most often in Baltimore County homes.",
    category: "Troubleshooting",
    appliance: { slug: "icemaker", name: "Ice Maker" },
    date: "Sep 24, 2025",
    readTime: "4 min read",
    cover: "/images/blog/ice-maker-not-making-ice.jpg",
    coverAlt: "Refrigerator interior after an ice maker repair",
    author: BLOG_AUTHORS.mc,
  },
  {
    slug: "efficient-laundry-habits",
    title: "Energy-Efficient Laundry Habits That Protect Your Machines",
    excerpt:
      "Cold washes, correct load sizes and moisture-sensor drying save energy and reduce wear on belts and bearings.",
    category: "Maintenance",
    appliance: { slug: "dryer", name: "Dryer" },
    date: "Sep 10, 2025",
    readTime: "5 min read",
    cover: "/images/blog/efficient-laundry-habits.jpg",
    coverAlt: "Front-load washer with a pile of laundry",
    author: BLOG_AUTHORS.db,
  },
  {
    slug: "microwave-sparking",
    title: "Why Is My Microwave Sparking?",
    excerpt:
      "Metal, a damaged waveguide cover or worn interior paint can cause arcing. Learn what is safe to use and when to stop.",
    category: "Troubleshooting",
    appliance: { slug: "microwave", name: "Microwave" },
    date: "Aug 27, 2025",
    readTime: "3 min read",
    cover: "/images/blog/microwave-sparking.jpg",
    coverAlt: "Kitchen appliance after repair",
    author: BLOG_AUTHORS.jw,
  },
];

const CUSTOM_BODIES: Record<string, BlogSection[]> = {
  "fridge-running-constantly": [
    {
      heading: "1. Dirty condenser coils",
      paragraphs: [
        "Condenser coils release heat from inside the refrigerator. When they are covered in dust and pet hair, the compressor has to run longer to keep the cabinet cold.",
        "Clean the coils every 6 to 12 months with a coil brush and vacuum. On most models they sit behind the kick plate at the bottom or on the back of the unit.",
      ],
    },
    {
      heading: "2. Worn door gaskets",
      paragraphs: [
        "A torn or loose gasket lets warm air into the cabinet. Close the door on a dollar bill: if it slides out easily, the seal is not holding.",
      ],
      tip: "Clean gaskets with warm soapy water. If they are cracked or flattened, a replacement usually costs far less than the extra energy used.",
    },
    {
      heading: "3. Thermostat set too low",
      paragraphs: [
        "The recommended settings are 37°F for the fresh food section and 0°F for the freezer. Colder settings make the compressor run almost continuously.",
      ],
    },
    {
      heading: "4. Faulty defrost system",
      paragraphs: [
        "When the defrost heater, timer or thermostat fails, frost builds up on the evaporator coils and blocks airflow. The fridge keeps running but struggles to cool.",
      ],
      list: [
        "Frost visible on the back wall of the freezer",
        "Fresh food section warmer than usual",
        "Water dripping under the crisper drawers",
      ],
    },
    {
      heading: "5. Failing evaporator or condenser fan",
      paragraphs: [
        "These fans move air across the coils. A noisy, slow or stopped fan reduces cooling efficiency and keeps the compressor on. Fan motors are a common, affordable repair.",
      ],
    },
    {
      heading: "When to call a professional",
      paragraphs: [
        "If you have cleaned the coils and checked the gaskets and the refrigerator still runs non-stop, the issue is likely electrical or in the sealed system. Our EPA-certified technicians can diagnose it on the first visit.",
      ],
    },
  ],
};

/** Design template used for posts that do not have a written article yet. */
function genericBody(post: BlogPost): BlogSection[] {
  const appliance = post.appliance.name.toLowerCase();
  return [
    {
      heading: "What causes this problem",
      paragraphs: [
        `Most ${appliance} issues we see in Baltimore County homes come down to a small number of worn or dirty components. Knowing which ones to check first saves time and helps you describe the symptoms clearly if you need a technician.`,
      ],
      list: [
        "Worn seals, belts or gaskets after years of daily use",
        "Dirt, lint or debris restricting airflow or drainage",
        "A failing sensor, switch or control board",
        "Incorrect installation or leveling",
      ],
    },
    {
      heading: "What you can safely check yourself",
      paragraphs: [
        "Always unplug the appliance or switch off the breaker before inspecting it. Check the power supply, clean any accessible filters, and look for visible damage or blockages. Consult your owner’s manual for model-specific steps.",
      ],
      tip: "Write down any error codes and the model number from the rating plate. It helps our technician bring the right parts on the first visit.",
    },
    {
      heading: "When to call a professional",
      paragraphs: [
        "If the problem continues after basic checks, or involves gas lines, refrigerant or internal electrical parts, it is time to call a licensed technician. Attempting these repairs without training can be unsafe and may void your warranty.",
      ],
    },
  ];
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getPostBody(post: BlogPost): BlogSection[] {
  return CUSTOM_BODIES[post.slug] ?? genericBody(post);
}

/** Same appliance first, then same category, then newest — three posts (design rule). */
export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const ranked = [
    ...others.filter((p) => p.appliance.slug === post.appliance.slug),
    ...others.filter((p) => p.appliance.slug !== post.appliance.slug && p.category === post.category),
    ...others,
  ];
  return ranked.filter((p, i) => ranked.indexOf(p) === i).slice(0, count);
}
