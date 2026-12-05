export type PageRoute = '/' | '/my-story' | '/plumbing' | '/media';

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: 'Podcast' | 'Media Feature' | 'UPC Code' | 'Field Short';
  description: string;
  thumbnail: string;
  isShort?: boolean;
  url: string;
}

export interface ProjectItem {
  id: string;
  category: 'copper' | 'water-heating' | 'mains-commercial' | 'tools-code';
  categoryLabel: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  alt: string;
  youtubeId?: string;
}

export const BRAND_INFO = {
  brandName: 'THE GREEK PLUMBER',
  owner: 'Dimitrios Gkasialis',
  handle: '@thegreekplumber',
  location: 'Hawaii',
  origin: 'Athens, Greece',
  taglines: [
    'The Greek guy plumbing in Hawaii 🌊',
    'Second Generation Plumber from Athens',
    'Passionate About Quality Work',
    'Fixing Pipes & Spreading Aloha 🤙🏽',
  ],
  logoPath: '/assets/images/the-greek-plumber/Original Logo/the-greek-plumber-logo.png',
  socials: {
    instagram: {
      url: 'https://www.instagram.com/thegreekplumber/',
      label: 'Instagram',
      handle: '@thegreekplumber',
      posts: '397 posts',
      followers: '1,628 followers',
      following: '1,453 following',
    },
    youtube: {
      url: 'https://youtube.com/@thegreekplumber?si=4ZbkRP_uatHhiLci',
      label: 'YouTube',
      handle: '@thegreekplumber',
    },
    tiktok: {
      url: 'https://www.tiktok.com/@thegreekplumber',
      label: 'TikTok',
      handle: '@thegreekplumber',
    },
  },
};

export const PAGE_SEO: Record<
  PageRoute,
  { title: string; description: string }
> = {
  '/': {
    title: 'The Greek Plumber — Dimitrios Gkasialis | Hawaii Plumber & Creator',
    description:
      'Dimitrios Gkasialis (@thegreekplumber) — Second-generation plumber from Athens plumbing in Hawaii. Quality pipework, UPC education, and Aloha spirit.',
  },
  '/my-story': {
    title: 'My Story — Dimitrios Gkasialis | The Greek Plumber Hawaii',
    description:
      'From Athens, Greece to Hawaii: discover the second-generation plumbing journey of Dimitrios Gkasialis, founder of The Greek Plumber and podcast host.',
  },
  '/plumbing': {
    title: 'Plumbing Work & Projects Hawaii — The Greek Plumber',
    description:
      'Explore authentic Hawaii plumbing work by Dimitrios Gkasialis: copper soldering, ProPress, backflow prevention, tankless water heaters, and UPC code craft.',
  },
  '/media': {
    title: 'Media, Videos & Contact — The Greek Plumber (@thegreekplumber)',
    description:
      'Watch YouTube videos, The Greek Plumber Podcast, TikTok and Instagram clips, or send a collaboration or plumbing enquiry to Dimitrios Gkasialis.',
  },
};

export const HOME_HERO_IMAGES = {
  left: {
    src: '/assets/images/the-greek-plumber/Hawaii Lifestyle/team-craftsmanship-viega-hawaii.jpg',
    alt: 'Dimitrios pressing copper and brass pressure reducing valve assembly in a Hawaiian garden',
  },
  center: {
    src: '/assets/images/the-greek-plumber/Dimitrios Portraits/dimitrios-hawaii-outdoor-portrait.jpg',
    alt: 'Dimitrios Gkasialis, The Greek Plumber, smiling outdoors in Hawaii',
  },
  right: {
    src: '/assets/images/the-greek-plumber/Plumbing Installations/backflow-preventer-to-code.jpg',
    alt: 'Brass backflow preventer and copper riser installed to code beside a Hawaiian lava rock wall',
  },
};

export const HOME_STORY_IMAGES = {
  portrait: {
    src: '/assets/images/the-greek-plumber/Dimitrios Portraits/dimitrios-aloha-shirt-lanai.jpg',
    alt: 'Dimitrios Gkasialis wearing a Hawaiian aloha shirt on a lanai in Hawaii',
  },
  studio: {
    src: '/assets/images/the-greek-plumber/Original Brand Identity/the-greek-plumber-podcast-studio.jpg',
    alt: 'Dimitrios Gkasialis in The Greek Plumber podcast and media studio',
  },
};

export const HOME_CRAFT_GALLERY: LightboxImage[] = [
  {
    src: '/assets/images/the-greek-plumber/Plumbing Installations/rinnai-tankless-water-heater-hawaii.jpg',
    alt: 'Rinnai RXP199iN tankless water heater with neat copper piping installed in Hawaii',
    caption: 'Rinnai RXP199iN tankless water heater & copper manifold',
    category: 'Water Heating',
  },
  {
    src: '/assets/images/the-greek-plumber/Plumbing Projects/soldering-moen-shower-valve.jpg',
    alt: 'Dimitrios soldering a brass Moen shower mixing valve in a recessed wall cavity',
    caption: 'Precision torch soldering on a Moen brass shower valve',
    category: 'Copper Craft',
  },
  {
    src: '/assets/images/the-greek-plumber/Plumbing Projects/hdpe-water-main-repair-knipex.jpg',
    alt: 'HDPE underground water main repair using Knipex Cobra pliers in Hawaii red soil',
    caption: 'Field HDPE water main repair in volcanic Hawaii soil',
    category: 'Water Mains',
  },
  {
    src: '/assets/images/the-greek-plumber/Tools & Equipment/pipe-vise-milwaukee-ridgid-knipex-tools.jpg',
    alt: 'Plumbing pressure gauge adjustment and brass fitting assembly outdoors in Hawaii',
    caption: 'Static pressure calibration & precision brass prep',
    category: 'Diagnostics',
  },
];

export const YOUTUBE_FEATURED_VIDEOS: VideoItem[] = [
  {
    id: 'oy7zDRXGN90',
    title: 'Interviewed on Greek National News Channel from Hawaii',
    category: 'Media Feature',
    description:
      'Dimitrios Gkasialis featured on Greek national television (SKAI) sharing his story as a Greek plumber living and working in Hawaii.',
    thumbnail:
      '/assets/images/the-greek-plumber/Original Brand Identity/greek-national-news-skai-hawaii.jpg',
    url: 'https://www.youtube.com/watch?v=oy7zDRXGN90',
  },
  {
    id: 'w5HtH9DbaME',
    title: 'Episode 1: Master Plumber Shares Hard-Earned Lessons from Years in the Field',
    category: 'Podcast',
    description:
      'The debut episode of The Greek Plumber Podcast — real conversations with experienced tradespeople about craft, mindset, and longevity.',
    thumbnail:
      '/assets/images/the-greek-plumber/Creator Photography/podcast-episode-1-master-plumber.jpg',
    url: 'https://www.youtube.com/watch?v=w5HtH9DbaME',
  },
  {
    id: '90M6SnGj6ro',
    title: 'What Does The Code (UPC) Say About The Trap Arm?',
    category: 'UPC Code',
    description:
      'Clear, practical breakdown of Uniform Plumbing Code trap arm rules, crown weir geometry, and avoiding prohibited S-traps.',
    thumbnail:
      '/assets/images/the-greek-plumber/Plumbing Projects/upc-code-trap-arm-breakdown.jpg',
    url: 'https://www.youtube.com/watch?v=90M6SnGj6ro',
  },
  {
    id: '1WZKGneLUfY',
    title: 'Wye Fitting Vs Combo — Which One Is Better?',
    category: 'UPC Code',
    description:
      'Hands-on fitting comparison demonstrating flow geometry, drainage direction, and code-compliant DWV selection.',
    thumbnail:
      '/assets/images/the-greek-plumber/Plumbing Installations/wye-vs-combo-fitting-guide.jpg',
    url: 'https://www.youtube.com/watch?v=1WZKGneLUfY',
  },
  {
    id: 'oNsMzkVRFlQ',
    title: 'Why Thermal Expansion Tanks Are Necessary (UPC 608.2 / 608.3)',
    category: 'UPC Code',
    description:
      'Whiteboard technical walkthrough explaining closed water systems, static pressure matching, and thermal expansion protection.',
    thumbnail:
      '/assets/images/the-greek-plumber/Plumbing Installations/thermal-expansion-tank-explained.jpg',
    url: 'https://www.youtube.com/watch?v=oNsMzkVRFlQ',
  },
  {
    id: 'g6CQGz8jR-M',
    title: 'The Greek Plumber Podcast — Official Channel Launch',
    category: 'Podcast',
    description:
      'Why Dimitrios launched a dedicated platform to spotlight real plumbers, apprentices, and trade stories across the industry.',
    thumbnail:
      '/assets/images/the-greek-plumber/Original Brand Identity/the-greek-plumber-podcast-studio.jpg',
    url: 'https://www.youtube.com/watch?v=g6CQGz8jR-M',
  },
];

export const YOUTUBE_SHORTS: VideoItem[] = [
  {
    id: '4ACOgb_dTOA',
    title: 'Backflow Preventer Installed to Code and Built to Last',
    category: 'Field Short',
    description: '28K+ views — Outdoor brass & copper backflow assembly in Hawaii.',
    thumbnail:
      '/assets/images/the-greek-plumber/Plumbing Installations/backflow-preventer-to-code.jpg',
    isShort: true,
    url: 'https://www.youtube.com/shorts/4ACOgb_dTOA',
  },
  {
    id: 'BEwTagCIEh0',
    title: 'Repairing an HDPE Water Main with Knipex Pliers',
    category: 'Field Short',
    description: '15K+ views — Field main repair in wet trench conditions.',
    thumbnail:
      '/assets/images/the-greek-plumber/Plumbing Projects/hdpe-water-main-repair-knipex.jpg',
    isShort: true,
    url: 'https://www.youtube.com/shorts/BEwTagCIEh0',
  },
  {
    id: 'X1CsPG1TkAQ',
    title: 'Why Is That Solar Collector Relief Valve Leaking?',
    category: 'Field Short',
    description: '9.2K+ views — Rooftop solar hot water diagnostics in Hawaii.',
    thumbnail:
      '/assets/images/the-greek-plumber/Plumbing Projects/solar-collector-relief-valve-hawaii.jpg',
    isShort: true,
    url: 'https://www.youtube.com/shorts/X1CsPG1TkAQ',
  },
  {
    id: 'AivyIxl2fY4',
    title: 'Is This an Approved T&P Relief Valve Discharge Receptor?',
    category: 'Field Short',
    description: 'Interactive Uniform Plumbing Code field quiz for plumbers.',
    thumbnail:
      '/assets/images/the-greek-plumber/Videos & Thumbnails/tp-relief-valve-code-quiz.jpg',
    isShort: true,
    url: 'https://www.youtube.com/shorts/AivyIxl2fY4',
  },
];

export const PLUMBING_PROJECTS: ProjectItem[] = [
  {
    id: 'night-soldering',
    category: 'copper',
    categoryLabel: 'Copper & Pipework',
    title: 'Night-Shift Copper Soldering & Torch Control',
    summary:
      'Clean capillary joints on heavy brass and copper adapters under after-hours jobsite lighting.',
    detail:
      'Soldering large-diameter adapters requires steady heat distribution, thorough flux prep, and proper pipe vise stability so every joint pulls cleanly.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Projects/copper-soldering-night-hawaii.jpg',
    alt: 'Torch flame heating a heavy copper fitting mounted in a Ridgid chain vise at night',
    youtubeId: 'sGCStBgUxoA',
  },
  {
    id: 'vertical-soldering',
    category: 'copper',
    categoryLabel: 'Copper & Pipework',
    title: 'Vertical Copper Soldering Without Drips',
    summary:
      'Controlled solder feed technique on overhead and vertical copper risers.',
    detail:
      'Keeping copper runs spotless on exposed mechanical walls comes down to heat discipline and clean solder wipe timing.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Projects/vertical-copper-soldering-pro-tip.jpg',
    alt: 'Overhead vertical copper water heater piping with red gate valve and clean soldered fittings',
    youtubeId: 'WjqEFnOn-0Y',
  },
  {
    id: 'shower-roughin',
    category: 'copper',
    categoryLabel: 'Copper & Pipework',
    title: 'Multi-Port Brass Shower Valve Rough-In',
    summary:
      'Precision layout, centerline marking, and brass valve brazing inside custom tile framing.',
    detail:
      'Exact depth and plumb alignment during rough-in ensure trim plates and thermostatic controls sit flush once tile finishes.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Projects/brass-shower-mixing-valve-roughin.jpg',
    alt: 'Brazing copper lines into a multi-port brass shower mixing valve inside wood framing',
    youtubeId: 'Sq1eDiTZYEw',
  },
  {
    id: 'turbotorch-prep',
    category: 'copper',
    categoryLabel: 'Copper & Pipework',
    title: 'TurboTorch Brazing & Valve Prep',
    summary:
      'Preparing existing copper stub-outs and brass isolation valves before heat work.',
    detail:
      'Brushing, fluxing, and protecting surrounding wall finishes keeps service replacements reliable and safe.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/turbotorch-copper-brazing-hawaii.jpg',
    alt: 'Preparing a copper pipe and blue-handle gate valve above a water heater',
    youtubeId: 'IIIsWs1eZdU',
  },
  {
    id: 'old-school-solder',
    category: 'copper',
    categoryLabel: 'Copper & Pipework',
    title: 'Traditional Solder & Brazing Craft',
    summary:
      'Honoring timeless torch craftsmanship alongside modern press technology.',
    detail:
      'While press fittings speed up repairs, second-generation copper soldering skills remain foundational in tight mechanical bays.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/copper-soldering-brazing-old-school.jpg',
    alt: 'Soldering insulated overhead copper piping between wooden joists',
    youtubeId: 'AkcfImbEm-8',
  },
  {
    id: 'expansion-tank',
    category: 'water-heating',
    categoryLabel: 'Water Heating & Flow',
    title: 'Thermal Expansion Tank Installation',
    summary:
      'Mounting thermal expansion tanks without obstructing the water heater anode rod.',
    detail:
      'Installed to UPC 608.2 / 608.3 closed-system requirements with clear service access for future maintenance.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Installations/thermal-expansion-tank-install.jpg',
    alt: 'Dimitrios securing a thermal expansion tank above a water heater with copper risers',
    youtubeId: '0_CevwuaFrQ',
  },
  {
    id: 'solar-collector',
    category: 'water-heating',
    categoryLabel: 'Water Heating & Flow',
    title: 'Hawaii Solar Collector Relief Valve Service',
    summary:
      'Diagnosing rooftop solar thermal collector pressure and relief valve leaks.',
    detail:
      'Solar hot water systems are common across Hawaii and require heat-rated components and careful pressure checks.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Projects/solar-collector-relief-valve-hawaii.jpg',
    alt: 'Servicing a rooftop solar water heating collector relief valve in Hawaii',
    youtubeId: 'X1CsPG1TkAQ',
  },
  {
    id: 'grundfos-pump',
    category: 'water-heating',
    categoryLabel: 'Water Heating & Flow',
    title: 'Grundfos UP10-16 Hot Water Recirculation',
    summary:
      'Clean copper manifold upgrade with dedicated recirculation pump and brass check/isolation valves.',
    detail:
      'Before-and-after hydronic cleanup delivering consistent hot water delivery and serviceable ball valves.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Installations/grundfos-up10-16-recirculation-pump.jpg',
    alt: 'Finished copper manifold with Grundfos UP10-16 recirculation pump and brass ball valves',
    youtubeId: 'y-Un5jcLAm0',
  },
  {
    id: 'flowtech-bradford',
    category: 'water-heating',
    categoryLabel: 'Water Heating & Flow',
    title: 'Water Heater & Scale Conditioning Integration',
    summary:
      'Pairing Bradford White water heating with Flow-Tech anti-scale conditioning and copper lines.',
    detail:
      'Thoughtful equipment layout keeps electrical, plumbing, and conditioning gear organized and easy to inspect.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Installations/flowtech-bradford-white-copper.jpg',
    alt: 'Bradford White water heater piped in copper alongside a Flow-Tech conditioning unit',
    youtubeId: 'AEpK9Tp9kEA',
  },
  {
    id: 'halo-flowtech',
    category: 'water-heating',
    categoryLabel: 'Water Heating & Flow',
    title: 'Whole-Home Water Conditioning Setup',
    summary:
      'Clean mechanical wall mounting for physical water conditioning systems.',
    detail:
      'Neat strapping and copper overhead distribution preserve clear wall space and clean aesthetics.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Installations/halo-flowtech-water-conditioning.jpg',
    alt: 'Flow-Tech water conditioning controller mounted neatly beside insulated black pipework',
    youtubeId: 'TanTJ_JNKvc',
  },
  {
    id: 'hawaii-leak-diagnostics',
    category: 'mains-commercial',
    categoryLabel: 'Mains, DWV & Fixtures',
    title: 'Underground Leak Isolation in Hawaii',
    summary:
      'Locating and isolating active yard line leaks cleanly in tropical terrain.',
    detail:
      'Fast diagnostic isolation reduces property disruption before permanent piping repairs begin.',
    image:
      '/assets/images/the-greek-plumber/Hawaii Lifestyle/hawaii-sunny-plumbing-leak-repair.jpg',
    alt: 'Testing and flushing an underground water pipe outdoors in sunny Hawaii',
    youtubeId: 'qHQEt8zoqaQ',
  },
  {
    id: 'dwv-new-construction',
    category: 'mains-commercial',
    categoryLabel: 'Mains, DWV & Fixtures',
    title: 'New Construction DWV Rough-In',
    summary:
      'Laying drain, waste, and vent piping runs to proper grade in new Hawaii builds.',
    detail:
      'Correct slope, clean primer/cement joints, and thoughtful vent layout form the unseen backbone of every building.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Installations/dwv-piping-new-construction-hawaii.jpg',
    alt: 'Positioning heavy PVC DWV drainage pipe during new construction rough-in',
    youtubeId: 'LoVb8zDh490',
  },
  {
    id: 'geberit-wall-hung',
    category: 'mains-commercial',
    categoryLabel: 'Mains, DWV & Fixtures',
    title: 'Wall-Hung Geberit Carrier Servicing',
    summary:
      'Internal flush valve and fill assembly servicing inside concealed Geberit wall carriers.',
    detail:
      'Working cleanly through the actuator access opening without disturbing finished stone tile.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Installations/geberit-wall-hung-toilet-install.jpg',
    alt: 'Servicing internal Geberit concealed cistern flush components behind stone tile',
    youtubeId: 'CoRcK424h-Q',
  },
  {
    id: 'sloan-commercial',
    category: 'mains-commercial',
    categoryLabel: 'Mains, DWV & Fixtures',
    title: 'Commercial Sloan Flushometer Repair',
    summary:
      'Diaphragm and flushometer rebuilds for commercial restroom fixtures.',
    detail:
      'Keeping commercial fixtures flushing reliably with OEM diaphragms and vacuum breaker inspections.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Installations/commercial-sloan-flush-valve.jpg',
    alt: 'Inspecting a Sloan flushometer diaphragm assembly in a commercial restroom',
    youtubeId: 'ySbUdAuVHGE',
  },
  {
    id: 'toilet-flange-repair',
    category: 'mains-commercial',
    categoryLabel: 'Mains, DWV & Fixtures',
    title: 'Commercial Toilet Flange & Slab Repair',
    summary:
      'Chiseling damaged flange concrete and mentoring apprentices on rock-solid commercial resets.',
    detail:
      'Hands-on field training ensures apprentices understand slab anchors, wax sealing, and code compliance.',
    image:
      '/assets/images/the-greek-plumber/Plumbing Projects/commercial-toilet-flange-repair.jpg',
    alt: 'Clearing around a recessed commercial closet flange in concrete with a chisel',
    youtubeId: 'ivUYrQEvN84',
  },
  {
    id: 'ridgid-300',
    category: 'tools-code',
    categoryLabel: 'Tools & UPC Code',
    title: 'Ridgid 300 Galvanized Pipe Threading',
    summary:
      'Cutting, reaming, and threading galvanized steel pipe on the classic Ridgid 300 power drive.',
    detail:
      'Precision NPT threads and proper oil cooling remain vital skills for industrial and heavy commercial piping.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/ridgid-300-galvanized-pipe-threading.jpg',
    alt: 'Dimitrios operating a red Ridgid 300 pipe threading machine with oiled steel pipe',
    youtubeId: 'FluG8fcPryo',
  },
  {
    id: 'knipex-cobra',
    category: 'tools-code',
    categoryLabel: 'Tools & UPC Code',
    title: 'Knipex Cobra & Pliers Wrench Kit',
    summary:
      'Daily field pliers and smooth-jaw wrenches built for zero-mar brass and chrome finishes.',
    detail:
      'Choosing German-forged hand tools keeps finished valve nuts scratch-free and speeds up tight mechanical work.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/knipex-cobra-3pc-set.jpg',
    alt: 'Three-piece Knipex Cobra water pump pliers set',
    youtubeId: 'GUFbHT8L-_k',
  },
  {
    id: 'knipex-mini-tight-box',
    category: 'tools-code',
    categoryLabel: 'Tools & UPC Code',
    title: 'Tight-Access Box Connections',
    summary:
      'Using 5-inch mini pliers wrenches inside recessed braided supply boxes.',
    detail:
      'Compact precision jaws let you torque braided supply nuts cleanly without rounding brass.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/knipex-mini-pliers-wrench-hawaii.jpg',
    alt: 'Connecting a braided stainless steel water line inside a recessed outlet box',
    youtubeId: 'YUp9I2wFDkQ',
  },
  {
    id: 'tool-unboxing',
    category: 'tools-code',
    categoryLabel: 'Tools & UPC Code',
    title: 'Supply House Tool Rigging',
    summary:
      'Testing new pliers wrenches and field cutters straight from the supply house.',
    detail:
      'Evaluating ergonomics and jaw bite before tools earn a permanent slot in the daily bag.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/supply-house-tool-unboxing-knipex.jpg',
    alt: 'Holding two Knipex pliers wrenches over a supply house delivery box',
    youtubeId: 'DwypZpH2-m0',
  },
  {
    id: 'walabot-scanning',
    category: 'tools-code',
    categoryLabel: 'Tools & UPC Code',
    title: 'Non-Invasive Wall & Stud Diagnostics',
    summary:
      'Mapping metal studs and concealed framing before opening finished drywall.',
    detail:
      'Smart diagnostics minimize wall cuts during valve replacements and rough-in retrofits.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/walabot-stud-finder-demo.jpg',
    alt: 'Using a Walabot wall scanner on a smartphone to locate a metal stud center',
    youtubeId: 'pXS430_x7gc',
  },
  {
    id: 'primer-cement-caddy',
    category: 'tools-code',
    categoryLabel: 'Tools & UPC Code',
    title: 'Clean DWV Solvent Cement Workflow',
    summary:
      'Keeping purple primer and PVC cement upright and spill-free on active trenches.',
    detail:
      'Simple jobsite organization prevents spills and keeps solvent joints consistent all day.',
    image:
      '/assets/images/the-greek-plumber/Tools & Equipment/pvc-cement-primer-holder-tools.jpg',
    alt: 'Red dual holder carrying PVC primer and cement cans on a worksite',
    youtubeId: 'BbZmaoslYuw',
  },
];

export const STORY_MILESTONES = [
  {
    index: '01',
    place: 'Athens, Greece',
    title: 'Second-Generation Roots',
    body: 'Born and raised in Athens, Dimitrios Gkasialis grew up watching his master plumber father work with pride, discipline, and respect for the craft. After completing plumbing trade school in Athens, he carried that foundation forward.',
    image:
      '/assets/images/the-greek-plumber/Greek Heritage/ancient-greek-plumbing-history.jpg',
    alt: 'Dimitrios Gkasialis standing beside classical Greek marble sculptures while discussing ancient plumbing history',
  },
  {
    index: '02',
    place: 'United Kingdom & Abroad',
    title: 'Sharpening Technical Perspectives',
    body: 'Before establishing his life in Hawaii, Dimitrios also gained hands-on plumbing experience in the UK—seeing firsthand how different regions approach hydronics, pipework, and building standards.',
    image:
      '/assets/images/the-greek-plumber/Greek Heritage/dimitrios-chess-strategy.jpg',
    alt: 'Dimitrios seated behind a chessboard — strategic thinking applied to trade mastery',
  },
  {
    index: '03',
    place: 'Hawaii, USA',
    title: 'Fixing Pipes & Spreading Aloha',
    body: 'Living and working on the Big Island of Hawaii, Dimitrios blends Athenian work ethic with island warmth—tackling solar hot water, copper soldering, tankless installs, and underground mains under the Uniform Plumbing Code (UPC).',
    image:
      '/assets/images/the-greek-plumber/Dimitrios Portraits/love-what-i-do-ridgid-viega-hawaii.jpg',
    alt: 'Dimitrios pressing copper water lines inside a tropical Hawaii trench',
  },
  {
    index: '04',
    place: 'Global Trade Community',
    title: 'Creator, Podcast Host & Greek TV Feature',
    body: 'Through @thegreekplumber on Instagram, YouTube, and TikTok—plus The Greek Plumber Podcast and a feature on Greek national news channel SKAI—Dimitrios uplifts apprentices and connects tradespeople around the world.',
    image:
      '/assets/images/the-greek-plumber/Original Brand Identity/greek-national-news-skai-hawaii.jpg',
    alt: 'Dimitrios Gkasialis interviewed live from Hawaii on Greek national television SKAI HD',
  },
];

export const MEDIA_EXTRA_PHOTOS: LightboxImage[] = [
  {
    src: '/assets/images/the-greek-plumber/Creator Photography/chromex-brand-ambassador.jpg',
    alt: 'Dimitrios Gkasialis demonstrating a Chromex yellow jobsite tool bucket',
    caption: 'Brand Ambassador — Field gear testing with Chromex',
    category: 'Creator Collaborations',
  },
  {
    src: '/assets/images/the-greek-plumber/Creator Photography/plumbing-trade-code-learning.jpg',
    alt: 'Dimitrios inspecting an exterior standpipe and sprinkler connection while discussing plumbing codes',
    caption: 'Always learning — Exploring regional plumbing codes',
    category: 'Trade Education',
  },
  {
    src: '/assets/images/the-greek-plumber/Hawaii Lifestyle/hawaii-fellow-plumber-invention.jpg',
    alt: 'Freshly dug volcanic Hawaii trench showing utility piping work',
    caption: 'Big Island field discoveries & fellow plumber craftsmanship',
    category: 'Hawaii Fieldwork',
  },
];
