// MyYardBasket MVP Application JavaScript (Seeds Token Economy)

// 1. Initial Mock Data & Schema Setup
const DEFAULT_USERS = [
  {
    UserID: "u1-alice-uuid-1111",
    Name: "Alice Graham",
    Email: "alice@gardengate.local",
    Neighborhood_Zone: "Santa Clara-01",
    Street_Address: "142 Blossom Hill Rd",
    City: "San Jose",
    State: "CA",
    Zip: "95123",
    Seed_Balance_Earned: 5,
    Seed_Balance_Purchased: 0,
    Default_Pickup_Instructions: "Items are in a paper bag by the front gate. Ring the bell if you need help.",
    // Verification fields
    email_verified: true,
    email_verified_at: "2025-03-15T09:55:00Z",
    phone_verified: true,
    phone_verified_at: "2025-03-15T10:00:00Z",
    identity_verified: true,
    identity_matched_name: "A. Graham",
    address_verified: false,
    address_verification_status: "none",
    address_mail_requested_at: null,
    address_mail_eta_at: null,
    address_mail_dev_code: null,
    verified_address: null,
    verified_lat_lng: null,
    verification_method: "govt_id",
    verification_tier: "full",
    bypass_expires_at: null,
    referred_by_user_id: null,
    referral_bypass_count: 1,
    completed_pickups_count: 12,
    average_rating: 2.9,
    no_show_count: 0,
    blocked_user_ids: [],
    account_created_at: "2025-03-01T00:00:00Z",
    pickup_mode: "drop_point",
    pickup_spot_notes: "Park roadside near the front gate planter",
    default_vehicle_note: "Green CR-V",
    default_fulfillment_mode: "scheduled_meetup",
    auto_approve_small_orders: false,
    availability_calendar: {
      preset: "after_work",
      active_days: ["mon", "tue", "thu", "fri"],
      start_hour: 16,
      end_hour: 20,
      slot_duration_mins: 60,
      blocked_dates: []
    },
    garden_profile: {
      default_chemical_free: true,
      default_growing_tags: ["compost_soil", "homegrown_backyard"],
      default_pickup_mode: "porch_window",
      default_pickup_window: "M, T, Th, F · 4–8 PM"
    }
  },
  {
    UserID: "u2-bob-uuid-2222",
    Name: "Bob Henderson",
    Email: "bob@gardengate.local",
    Neighborhood_Zone: "Santa Clara-01",
    Street_Address: "87 Orchard Lane",
    City: "Santa Clara",
    State: "CA",
    Zip: "95050",
    Seed_Balance_Earned: 5,
    Seed_Balance_Purchased: 0,
    Default_Pickup_Instructions: "Leave a note if you take something. Items are on the left side of the porch.",
    // Verification fields — Bob is referred by Alice, pending full ID or Mail check
    email_verified: true,
    email_verified_at: "2026-06-01T09:55:00Z",
    phone_verified: true,
    phone_verified_at: "2026-06-01T10:00:00Z",
    identity_verified: false,
    identity_matched_name: null,
    address_verified: false,
    address_verification_status: "none",
    address_mail_requested_at: null,
    address_mail_eta_at: null,
    address_mail_dev_code: null,
    verified_address: null,
    verified_lat_lng: null,
    verification_method: null,
    verification_tier: "referred",
    get bypass_expires_at() { return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(); },
    referred_by_user_id: "u1-alice-uuid-1111",
    referral_bypass_count: 0,
    completed_pickups_count: 3,
    average_rating: 3.0,
    no_show_count: 0,
    blocked_user_ids: [],
    account_created_at: "2026-06-01T00:00:00Z",
    pickup_mode: "drop_point",
    pickup_spot_notes: "",
    default_vehicle_note: "Blue Subaru",
    default_fulfillment_mode: "porch_instant",
    auto_approve_small_orders: true,
    availability_calendar: {
      preset: "after_work_weekends",
      active_days: ["mon", "tue", "wed", "thu", "fri", "sat"],
      start_hour: 17,
      end_hour: 20,
      slot_duration_mins: 60,
      blocked_dates: []
    },
    garden_profile: {
      default_chemical_free: true,
      default_growing_tags: ["homegrown_backyard"],
      default_pickup_mode: "porch_async",
      default_pickup_window: "Mon–Sat · 5–8 PM"
    }
  },
  {
    UserID: "u3-charlie-uuid-3333",
    Name: "Charlie Miller",
    Email: "charlie@gardengate.local",
    Neighborhood_Zone: "Santa Clara-02",
    Street_Address: "310 Sunflower Ave",
    City: "Sunnyvale",
    State: "CA",
    Zip: "94086",
    Seed_Balance_Earned: 5,
    Seed_Balance_Purchased: 0,
    Default_Pickup_Instructions: "Pickup from the back porch — walk around the right side of the house.",
    // Verification fields — Charlie has not started verification
    email_verified: false,
    email_verified_at: null,
    phone_verified: false,
    phone_verified_at: null,
    identity_verified: false,
    identity_matched_name: null,
    address_verified: false,
    address_verification_status: "none",
    address_mail_requested_at: null,
    address_mail_eta_at: null,
    address_mail_dev_code: null,
    verified_address: null,
    verified_lat_lng: null,
    verification_method: null,
    verification_tier: "unverified",
    bypass_expires_at: null,
    referred_by_user_id: null,
    referral_bypass_count: 0,
    completed_pickups_count: 0,
    average_rating: null,
    no_show_count: 0,
    blocked_user_ids: [],
    account_created_at: "2026-07-15T00:00:00Z",
    pickup_mode: "drop_point",
    pickup_spot_notes: "",
    default_vehicle_note: "White SUV",
    default_fulfillment_mode: "porch_instant",
    auto_approve_small_orders: false,
    availability_calendar: {
      preset: "weekends",
      active_days: ["sat", "sun"],
      start_hour: 10,
      end_hour: 18,
      slot_duration_mins: 60,
      blocked_dates: []
    },
    garden_profile: {
      default_chemical_free: false,
      default_growing_tags: [],
      default_pickup_mode: "porch_async",
      default_pickup_window: "Sat, Sun · 10 AM–6 PM"
    }
  }
];

// Canonical 5-Category Taxonomy & Readiness Cues
const LISTING_CATEGORIES = {
  produce: {
    id: 'produce',
    label: 'Fresh Produce',
    shortLabel: 'Produce',
    icon: '🍅',
    defaultReadiness: 'picked_today',
    readinessOptions: ['picked_today', 'picked_yesterday', 'picked_to_order'],
    uoms: ['lb', 'oz', 'each', 'bunch', 'bag'],
    defaultUom: 'lb',
    fallbackPreset: 'tomato'
  },
  flowers: {
    id: 'flowers',
    label: 'Flowers',
    shortLabel: 'Flowers',
    icon: '💐',
    defaultReadiness: 'cut_today',
    readinessOptions: ['cut_today', 'cut_to_order', 'dried'],
    uoms: ['bouquet', 'bunch', 'stem', 'cup', 'oz'],
    defaultUom: 'bunch',
    fallbackPreset: 'flowers'
  },
  rooted_plant: {
    id: 'rooted_plant',
    label: 'Rooted Plant',
    shortLabel: 'Rooted Plant',
    icon: '🪴',
    defaultReadiness: 'rooted_potted',
    readinessOptions: ['rooted_potted', 'rooted_seedling', 'rooted_bare_root'],
    uoms: ['pot', 'each', 'tray', 'bunch'],
    defaultUom: 'pot',
    fallbackPreset: 'aloe'
  },
  cutting: {
    id: 'cutting',
    label: 'Cutting',
    shortLabel: 'Cutting',
    icon: '🌿',
    defaultReadiness: 'rooted_cutting',
    readinessOptions: ['rooted_cutting', 'unrooted_cutting'],
    uoms: ['cutting', 'each', 'bunch'],
    defaultUom: 'cutting',
    fallbackPreset: 'monstera'
  },
  seeds: {
    id: 'seeds',
    label: 'Seeds & Bulbs',
    shortLabel: 'Seeds',
    icon: '🌾',
    defaultReadiness: 'saved_seeds',
    readinessOptions: ['saved_seeds', 'bulbs_tubers'],
    uoms: ['packet', 'each', 'oz', 'bulb'],
    defaultUom: 'packet',
    fallbackPreset: 'sunflower'
  }
};

const READINESS_STATES = {
  picked_today: { label: 'Picked today', pill: '🍅 Picked today', category: 'produce' },
  picked_yesterday: { label: 'Picked yesterday', pill: '🍅 Picked yesterday', category: 'produce' },
  picked_to_order: { label: 'Picked to order', pill: '🌿 Picked to order', category: 'produce' },
  cut_today: { label: 'Cut today', pill: '💐 Cut today', category: 'flowers' },
  cut_to_order: { label: 'Cut to order', pill: '💐 Cut to order', category: 'flowers' },
  dried: { label: 'Dried flowers', pill: '🌾 Dried Flowers', category: 'flowers' },
  rooted_potted: { label: 'Rooted · Potted', pill: '🪴 Rooted · Potted', category: 'rooted_plant' },
  rooted_seedling: { label: 'Rooted Seedling', pill: '🌱 Rooted Seedling', category: 'rooted_plant' },
  rooted_bare_root: { label: 'Bare-Root (Plant Soon)', pill: '🌱 Bare-Root', category: 'rooted_plant' },
  rooted_cutting: { label: 'Rooted Cutting', pill: '🌿 Rooted Cutting', category: 'cutting' },
  unrooted_cutting: { label: 'Unrooted Cutting', pill: '✂️ Unrooted Cutting', category: 'cutting' },
  saved_seeds: { label: 'Saved Seeds', pill: '🌾 2026 Seeds', category: 'seeds' },
  bulbs_tubers: { label: 'Bulbs / Tubers', pill: '🧅 Bulbs / Tubers', category: 'seeds' }
};

const UOM_DISPLAY = {
  lb: { singular: 'lb', plural: 'lbs' },
  oz: { singular: 'oz', plural: 'oz' },
  each: { singular: 'ea', plural: 'ea' },
  bunch: { singular: 'bunch', plural: 'bunches' },
  bouquet: { singular: 'bouquet', plural: 'bouquets' },
  stem: { singular: 'stem', plural: 'stems' },
  cup: { singular: 'cup', plural: 'cups' },
  bag: { singular: 'bag', plural: 'bags' },
  pot: { singular: 'pot', plural: 'pots' },
  tray: { singular: 'tray', plural: 'trays' },
  cutting: { singular: 'cutting', plural: 'cuttings' },
  packet: { singular: 'packet', plural: 'packets' },
  bulb: { singular: 'bulb', plural: 'bulbs' }
};

const GROWING_TAGS = {
  compost_soil: 'Compost / Organic Soil',
  homegrown_backyard: 'Homegrown Backyard',
  heirloom_non_gmo: 'Heirloom / Non-GMO'
};

const PICKUP_MODE_LABELS = {
  porch_async: 'Zero-Contact Porch Pickup',
  porch_window: 'Scheduled Porch Window',
  curbside_walkout: 'Curbside / Walk-Out Handoff',
  pick_together: 'Pick Together / Flexible'
};

const FULFILLMENT_MODE_LABELS = {
  porch_instant: '⚡ Ready Now · Instant Porch Drop',
  scheduled_meetup: '🗓️ Scheduled Meetup (Calendar Approval)'
};

const CALENDAR_DAYS = [
  { key: 'mon', short: 'M', label: 'Mon', jsDay: 1 },
  { key: 'tue', short: 'T', label: 'Tue', jsDay: 2 },
  { key: 'wed', short: 'W', label: 'Wed', jsDay: 3 },
  { key: 'thu', short: 'Th', label: 'Thu', jsDay: 4 },
  { key: 'fri', short: 'F', label: 'Fri', jsDay: 5 },
  { key: 'sat', short: 'Sa', label: 'Sat', jsDay: 6 },
  { key: 'sun', short: 'Su', label: 'Sun', jsDay: 0 }
];

const DEFAULT_LISTINGS = [
  {
    ListingID: "l1-tomato-uuid-1",
    ListerID: "u1-alice-uuid-1111",
    Title: "Sungold Cherry Tomato Seedlings",
    variety: "Sungold",
    description: "Healthy backyard tomato starts rooted in biodegradable starter cups. Ready to transplant into beds or 5-gallon pots.",
    Photo_URL: "tomato",
    photos: [],
    category: "rooted_plant",
    readiness_state: "rooted_seedling",
    Tier_Level: 5,
    min_qty: 3,
    uom: "each",
    MOQ_Unit: "3 ea",
    Total_MOQ_Available: 2,
    Remaining_MOQ: 2,
    total_lots: 2,
    remaining_lots: 2,
    growing: {
      chemical_free: true,
      chemical_free_source: "seller_profile_default",
      tags: ["compost_soil", "homegrown_backyard", "heirloom_non_gmo"],
      notes: "Started in organic seed mix with backyard compost, zero sprays."
    },
    category_details: {
      rooted_plant: {
        pot_included: true,
        container_size: "3-in starter cups",
        approx_size: "6–8 in tall",
        transplant_urgency: "none"
      }
    },
    care_or_use_tip: "Full sun (6+ hrs). Bury stem slightly deeper when transplanting for stronger roots.",
    pickup: {
      neighborhood_zone: "Santa Clara-01",
      approx_zip: "95123",
      approx_city: "San Jose",
      pickup_mode: "porch_async",
      pickup_window_label: "Anytime (Porch Drop)",
      public_prep_notes: "3 seedling cups in a cardboard tray — easy to carry.",
      private_pickup_instructions: "3 seedling cups in a tray near the mailbox."
    },
    Specific_Pickup_Instructions: "3 seedling cups in a tray near the mailbox.",
    Status: "Available",
    type: "Offer",
    created_at: "2026-12-12T15:00:00Z",
    published_at: "2026-12-12T15:00:00Z"
  },
  {
    ListingID: "l2-monstera-uuid-2",
    ListerID: "u3-charlie-uuid-3333",
    Title: "Monstera Deliciosa Cutting",
    variety: "Deliciosa",
    description: "Healthy single-node cutting with established water roots and an active growth point.",
    Photo_URL: "monstera",
    photos: [],
    category: "cutting",
    readiness_state: "rooted_cutting",
    Tier_Level: 15,
    min_qty: 1,
    uom: "cutting",
    MOQ_Unit: "1 cutting",
    Total_MOQ_Available: 1,
    Remaining_MOQ: 1,
    total_lots: 1,
    remaining_lots: 1,
    growing: {
      chemical_free: false,
      chemical_free_source: "unspecified",
      tags: ["homegrown_backyard"],
      notes: ""
    },
    category_details: {
      cutting: {
        propagation_medium: "water",
        node_count: 2,
        packaging: "damp_wrap"
      }
    },
    care_or_use_tip: "Pot into chunky aroid mix and keep in bright indirect light.",
    pickup: {
      neighborhood_zone: "Santa Clara-02",
      approx_zip: "94086",
      approx_city: "Sunnyvale",
      pickup_mode: "porch_async",
      pickup_window_label: "Weekends 10 AM – 6 PM",
      public_prep_notes: "Roots wrapped in damp paper towel inside a tote bag.",
      private_pickup_instructions: "Wrapped in damp newspaper. Look for the green tote bag on the porch steps."
    },
    Specific_Pickup_Instructions: "Wrapped in damp newspaper. Look for the green tote bag on the porch steps.",
    Status: "Available",
    type: "Offer",
    created_at: "2026-12-12T14:00:00Z",
    published_at: "2026-12-12T14:00:00Z"
  },
  {
    ListingID: "l3-basil-uuid-3",
    ListerID: "u1-alice-uuid-1111",
    Title: "Fresh Backyard Sweet Basil",
    variety: "Genovese",
    description: "Aromatic basil bunches harvested this morning from our raised bed. Great for pesto, caprese, or stir-fry.",
    Photo_URL: "basil",
    photos: [],
    category: "produce",
    readiness_state: "picked_today",
    Tier_Level: 5,
    min_qty: 1,
    uom: "bunch",
    MOQ_Unit: "1 bunch",
    Total_MOQ_Available: 3,
    Remaining_MOQ: 3,
    total_lots: 3,
    remaining_lots: 3,
    growing: {
      chemical_free: true,
      chemical_free_source: "seller_profile_default",
      tags: ["compost_soil", "homegrown_backyard"],
      notes: "Grown organically for our family table — never sprayed."
    },
    category_details: {
      produce: {
        washed_status: "unwashed",
        packaging: "pre_bagged"
      }
    },
    care_or_use_tip: "Rinse before using; stand stems in a glass of room-temp water on the counter.",
    pickup: {
      neighborhood_zone: "Santa Clara-01",
      approx_zip: "95123",
      approx_city: "San Jose",
      pickup_mode: "porch_async",
      pickup_window_label: "Today 1 PM – 7 PM",
      public_prep_notes: "Pre-bagged in brown paper bags in shaded porch bin.",
      private_pickup_instructions: "Paper bags are inside the shaded cooler by the front gate."
    },
    Specific_Pickup_Instructions: "Paper bags are inside the shaded cooler by the front gate.",
    Status: "Available",
    type: "Offer",
    created_at: "2026-12-12T16:00:00Z",
    published_at: "2026-12-12T16:00:00Z"
  },
  {
    ListingID: "l4-aloe-uuid-4",
    ListerID: "u2-bob-uuid-2222",
    Title: "Aloe Vera Plant in Terracotta Pot",
    variety: "Aloe barbadensis",
    description: "Mature, well-rooted backyard Aloe Vera with 2 offsets already forming. Thrives outdoors or on a sunny sill.",
    Photo_URL: "aloe",
    photos: [],
    category: "rooted_plant",
    readiness_state: "rooted_potted",
    Tier_Level: 15,
    min_qty: 1,
    uom: "pot",
    MOQ_Unit: "1 pot",
    Total_MOQ_Available: 1,
    Remaining_MOQ: 1,
    total_lots: 1,
    remaining_lots: 1,
    growing: {
      chemical_free: true,
      chemical_free_source: "seller_confirmed",
      tags: ["homegrown_backyard"],
      notes: "No pesticides or chemical fertilizers."
    },
    category_details: {
      rooted_plant: {
        pot_included: true,
        container_size: "6-in terracotta pot",
        approx_size: "12 in tall",
        transplant_urgency: "none"
      }
    },
    care_or_use_tip: "Water deeply only when soil is completely dry; loves bright light.",
    pickup: {
      neighborhood_zone: "Santa Clara-01",
      approx_zip: "95050",
      approx_city: "Santa Clara",
      pickup_mode: "porch_async",
      pickup_window_label: "Weekdays 5 PM – 8 PM",
      public_prep_notes: "Heavy terracotta pot — bring a sturdy tote or box.",
      private_pickup_instructions: "Heavy pot — bring a bag. It's right next to the door."
    },
    Specific_Pickup_Instructions: "Heavy pot — bring a bag. It's right next to the door.",
    Status: "Available",
    type: "Offer",
    created_at: "2026-12-12T13:00:00Z",
    published_at: "2026-12-12T13:00:00Z"
  },
  {
    ListingID: "l5-flowers-uuid-5",
    ListerID: "u1-alice-uuid-1111",
    Title: "Fresh Cut Marigold & Jasmine Blooms",
    variety: "French Marigold & Mogra",
    description: "Fragrant backyard marigolds and jasmine cut fresh this morning. Lovely for table vases, garlands, or edible garnish.",
    Photo_URL: "flowers",
    photos: [],
    category: "flowers",
    readiness_state: "cut_today",
    Tier_Level: 10,
    min_qty: 1,
    uom: "bunch",
    MOQ_Unit: "1 bunch",
    Total_MOQ_Available: 2,
    Remaining_MOQ: 2,
    total_lots: 2,
    remaining_lots: 2,
    growing: {
      chemical_free: true,
      chemical_free_source: "seller_profile_default",
      tags: ["compost_soil", "homegrown_backyard"],
      notes: "Pollinator-safe garden, completely spray-free."
    },
    category_details: {
      flowers: {
        bloom_format: "bouquet_stems",
        hydration_prep: "in_water_wrap",
        edible_safe: true,
        pet_safety_note: null
      }
    },
    care_or_use_tip: "Trim stems at an angle and place in cool water; refresh water every 2 days.",
    pickup: {
      neighborhood_zone: "Santa Clara-01",
      approx_zip: "95123",
      approx_city: "San Jose",
      fulfillment_mode: "scheduled_meetup",
      pickup_mode: "porch_window",
      pickup_window_label: "M, T, Th, F · 4–8 PM",
      public_prep_notes: "Stems wrapped in damp paper towel — keep upright.",
      private_pickup_instructions: "In the shaded basket on the porch bench."
    },
    Specific_Pickup_Instructions: "In the shaded basket on the porch bench.",
    Status: "Available",
    type: "Offer",
    created_at: "2026-12-12T16:30:00Z",
    published_at: "2026-12-12T16:30:00Z"
  },
  {
    ListingID: "l6-feijoa-uuid-6",
    ListerID: "u1-alice-uuid-1111",
    Title: "Fresh Backyard Pineapple Guava (Feijoas)",
    variety: "Coolidge Feijoa",
    description: "Fragrant, sweet-tart organic feijoas picked fresh the day of your meetup. Always packed with a little extra!",
    Photo_URL: "feijoa",
    photos: [],
    category: "produce",
    readiness_state: "picked_to_order",
    Tier_Level: 5,
    min_qty: 1,
    uom: "lb",
    MOQ_Unit: "1 lb",
    Total_MOQ_Available: 10,
    Remaining_MOQ: 10,
    total_lots: 10,
    remaining_lots: 10,
    growing: {
      chemical_free: true,
      chemical_free_source: "seller_profile_default",
      tags: ["compost_soil", "homegrown_backyard", "heirloom_non_gmo"],
      notes: "100% unsprayed backyard fruit trees — picked & sorted fresh same day."
    },
    category_details: {
      produce: {
        washed_status: "unwashed",
        packaging: "pre_bagged"
      }
    },
    care_or_use_tip: "Cut in half and scoop with a spoon like kiwi! Ripe ones are fragrant and slightly soft.",
    pickup: {
      neighborhood_zone: "Santa Clara-01",
      approx_zip: "95123",
      approx_city: "San Jose",
      approx_landmark: "Near Blossom Hill Park",
      fulfillment_mode: "scheduled_meetup",
      pickup_mode: "curbside_walkout",
      pickup_window_label: "M, T, Th, F · 4–8 PM",
      public_prep_notes: "Pickup only · Park roadside — tap 'I'm Here' with your car color & I'll walk out!",
      private_pickup_instructions: "Park roadside by the corner oak tree near 142 Blossom Hill Rd; tap 'I'm Here' in app."
    },
    Specific_Pickup_Instructions: "Park roadside by the corner oak tree near 142 Blossom Hill Rd; tap 'I'm Here' in app.",
    Status: "Available",
    type: "Offer",
    created_at: "2026-12-12T17:00:00Z",
    published_at: "2026-12-12T17:00:00Z"
  }
];

const PRESETS = {
  tomato: "🍅 Cherry Tomato",
  feijoa: "🍈 Pineapple Guava",
  flowers: "💐 Garden Flowers",
  monstera: "🌿 Monstera",
  basil: "🌱 Fresh Basil",
  aloe: "🪴 Aloe Vera",
  mint: "🍃 Peppermint Roots",
  chili: "🌶️ Thai Chili Start",
  succulent: "🌵 Zebra Succulent",
  sunflower: "🌻 Sunflower Sprouts",
  strawberry: "🍓 Sweet Strawberry Plant"
};

const PRESET_SVGS = {
  tomato: '<svg viewBox="0 0 100 100" width="100%" height="100%" fill="#e76f51"><rect width="100" height="100" fill="#1b2621"/><circle cx="50" cy="55" r="28" fill="#e76f51"/><path d="M50 25c0-5 3-10 10-10s-4 15-10 10zM50 25c0-5-3-10-10-10s4 15 10 10zM50 27v-8" stroke="#2a9d8f" stroke-width="4" fill="none"/></svg>',
  feijoa: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><ellipse cx="44" cy="56" rx="18" ry="25" transform="rotate(-18 44 56)" fill="#4d7c4a"/><ellipse cx="62" cy="54" rx="16" ry="22" transform="rotate(15 62 54)" fill="#65a34e"/><ellipse cx="62" cy="54" rx="10" ry="14" transform="rotate(15 62 54)" fill="#ecfccb"/><path d="M36 31 l-3 -6 M40 30 l2 -6" stroke="#2a9d8f" stroke-width="3" stroke-linecap="round"/></svg>',
  flowers: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><path d="M50 85 V52" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/><path d="M50 70 Q36 62 34 72 Q42 78 50 72" fill="#2a9d8f"/><circle cx="50" cy="30" r="11" fill="#f4a261"/><circle cx="64" cy="40" r="11" fill="#e76f51"/><circle cx="58" cy="55" r="11" fill="#f4a261"/><circle cx="42" cy="55" r="11" fill="#e76f51"/><circle cx="36" cy="40" r="11" fill="#f4a261"/><circle cx="50" cy="44" r="9" fill="#fef08a"/></svg>',
  monstera: '<svg viewBox="0 0 100 100" width="100%" height="100%" fill="#2a9d8f"><rect width="100" height="100" fill="#1b2621"/><path d="M50 15 C30 30, 20 60, 50 85 C80 60, 70 30, 50 15 Z" fill="#2a9d8f"/><path d="M50 15 v70" stroke="#0e1411" stroke-width="3"/><path d="M50 35 Q30 30 25 35" stroke="#0e1411" stroke-width="2" fill="none"/><path d="M50 50 Q30 45 20 53" stroke="#0e1411" stroke-width="2" fill="none"/><path d="M50 65 Q30 60 22 70" stroke="#0e1411" stroke-width="2" fill="none"/><path d="M50 35 Q70 30 75 35" stroke="#0e1411" stroke-width="2" fill="none"/><path d="M50 50 Q70 45 80 53" stroke="#0e1411" stroke-width="2" fill="none"/><path d="M50 65 Q70 60 78 70" stroke="#0e1411" stroke-width="2" fill="none"/></svg>',
  basil: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><path d="M50 80 C35 60, 35 45, 50 30 C65 45, 65 60, 50 80 Z" fill="#4ade80"/><path d="M50 50 C40 38, 40 28, 50 18 C60 28, 60 38, 50 50 Z" fill="#2a9d8f"/></svg>',
  aloe: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><path d="M35 75 L45 20 L50 75 L55 15 L60 75 L68 25 L73 75 L27 75 Z" fill="#2a9d8f"/><path d="M25 75 h50 v15 C75 95, 25 95, 25 90 Z" fill="#e76f51"/></svg>',
  mint: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><path d="M40 70 C30 55, 35 40, 50 45 C65 40, 70 55, 60 70 Z" fill="#4ade80"/><circle cx="50" cy="30" r="10" fill="#2a9d8f"/></svg>',
  chili: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><path d="M50 25 Q35 50 50 80 Q55 50 50 25 Z" fill="#e76f51"/><path d="M50 25 Q55 15 60 20" stroke="#4ade80" stroke-width="3" fill="none"/></svg>',
  succulent: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><circle cx="50" cy="50" r="30" fill="#2a9d8f"/><circle cx="50" cy="50" r="20" fill="#4ade80"/><circle cx="50" cy="50" r="10" fill="#f4a261"/></svg>',
  sunflower: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><circle cx="50" cy="50" r="25" fill="#f4a261"/><circle cx="50" cy="50" r="15" fill="#8b5a2b"/><path d="M50 10 L50 25 M50 75 L50 90 M10 50 L25 50 M75 50 L90 50" stroke="#f4a261" stroke-width="4"/></svg>',
  strawberry: '<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#1b2621"/><path d="M50 30 C30 30, 25 60, 50 80 C75 60, 70 30, 50 30 Z" fill="#e76f51"/><circle cx="42" cy="45" r="2" fill="#fff"/><circle cx="58" cy="45" r="2" fill="#fff"/><circle cx="50" cy="60" r="2" fill="#fff"/><path d="M50 30 Q50 15 40 20 Q50 30 50 30 Q50 15 60 20" fill="#2a9d8f"/></svg>'
};

// ── UI Theme Manager (Dark / Sunlit Light Mode) ──────────────────────────────
const THEME_STORAGE_KEY = 'myb_theme';

function getActiveTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) { }
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function syncThemeToggleControls(theme) {
  const isLight = theme === 'light';
  const consoleBtn = document.getElementById('console-theme-toggle');
  if (consoleBtn) {
    consoleBtn.classList.toggle('is-light', isLight);
    consoleBtn.setAttribute('aria-pressed', String(!isLight));
    consoleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    const txt = consoleBtn.querySelector('.theme-toggle-text');
    if (txt) txt.textContent = isLight ? '☀️ Light' : '🌙 Dark';
  }
  const appBtn = document.getElementById('app-theme-toggle');
  if (appBtn) {
    appBtn.textContent = isLight ? '☀️' : '🌙';
    appBtn.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
  }
  document.querySelectorAll('.theme-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeChoice === theme);
  });
}

function applyTheme(theme, persist = true) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', normalized);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', normalized === 'light' ? '#f2f6f2' : '#08100c');
  if (persist) {
    try { localStorage.setItem(THEME_STORAGE_KEY, normalized); } catch (e) { }
  }
  syncThemeToggleControls(normalized);
}

function setTheme(theme) {
  applyTheme(theme, true);
}

function toggleTheme() {
  const next = getActiveTheme() === 'light' ? 'dark' : 'light';
  applyTheme(next, true);
}

// ── Shared Formatting & Schema Normalization Helpers ─────────────────────────
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatQtyUom(qty, uom) {
  const num = Number(qty) || 1;
  const displayQty = Number.isInteger(num) ? String(num) : String(Math.round(num * 100) / 100);
  const entry = UOM_DISPLAY[uom];
  if (!entry) return `${displayQty} ${uom || 'unit'}`;
  return `${displayQty} ${num === 1 ? entry.singular : entry.plural}`;
}

function parseLegacyMoqUnit(moqUnitStr, fallbackUom = 'each') {
  if (!moqUnitStr || typeof moqUnitStr !== 'string') {
    return { min_qty: 1, uom: fallbackUom };
  }
  const m = moqUnitStr.trim().match(/^(\d+(?:\.\d+)?)\s*([a-zA-Z_-]+)?/);
  const qty = m && m[1] ? Math.max(0.25, parseFloat(m[1])) : 1;
  const rawUom = (m && m[2] ? m[2].toLowerCase() : fallbackUom).replace(/s$/, '');
  const uomMap = {
    lb: 'lb', pound: 'lb', oz: 'oz', ounce: 'oz',
    ea: 'each', unit: 'each', item: 'each', cup: 'cup',
    bunch: 'bunch', bouquet: 'bouquet', stem: 'stem',
    bag: 'bag', pot: 'pot', tray: 'tray', cutting: 'cutting',
    packet: 'packet', pack: 'packet', bulb: 'bulb'
  };
  return { min_qty: qty, uom: uomMap[rawUom] || fallbackUom };
}

function formatHour12(hour24) {
  const h = ((Number(hour24) % 24) + 24) % 24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12} ${suffix}`;
}

function formatHourRangeCompact(startH, endH) {
  const s = ((Number(startH) % 24) + 24) % 24;
  const e = ((Number(endH) % 24) + 24) % 24;
  const sSuf = s >= 12 ? 'PM' : 'AM';
  const eSuf = e >= 12 ? 'PM' : 'AM';
  const s12 = s % 12 === 0 ? 12 : s % 12;
  const e12 = e % 12 === 0 ? 12 : e % 12;
  if (sSuf === eSuf) return `${s12}–${e12} ${eSuf}`;
  return `${s12} ${sSuf}–${e12} ${eSuf}`;
}

function normalizeAvailabilityCalendar(user) {
  const raw = (user && user.availability_calendar) ? user.availability_calendar : {};
  const validDays = CALENDAR_DAYS.map(d => d.key);
  let activeDays = Array.isArray(raw.active_days)
    ? raw.active_days.filter(d => validDays.includes(d))
    : ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  if (activeDays.length === 0) activeDays = ['sat', 'sun'];
  let startHour = Number.isInteger(raw.start_hour) ? raw.start_hour : 16;
  let endHour = Number.isInteger(raw.end_hour) ? raw.end_hour : 20;
  startHour = Math.max(6, Math.min(21, startHour));
  endHour = Math.max(startHour + 1, Math.min(22, endHour));
  return {
    preset: raw.preset || 'custom',
    active_days: activeDays,
    start_hour: startHour,
    end_hour: endHour,
    slot_duration_mins: 60,
    blocked_dates: Array.isArray(raw.blocked_dates) ? raw.blocked_dates : []
  };
}

function formatAvailabilitySummary(calOrUser) {
  const cal = (calOrUser && calOrUser.active_days) ? calOrUser : normalizeAvailabilityCalendar(calOrUser);
  const ordered = CALENDAR_DAYS.filter(d => cal.active_days.includes(d.key));
  let dayStr = '';
  if (ordered.length === 7) {
    dayStr = 'Daily';
  } else if (ordered.length === 5 && !cal.active_days.includes('sat') && !cal.active_days.includes('sun')) {
    dayStr = 'Mon–Fri';
  } else if (ordered.length === 2 && cal.active_days.includes('sat') && cal.active_days.includes('sun')) {
    dayStr = 'Sat, Sun';
  } else {
    dayStr = ordered.map(d => d.short).join(', ');
  }
  return `${dayStr} · ${formatHourRangeCompact(cal.start_hour, cal.end_hour)}`;
}

function toLocalDateIso(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function projectUpcomingSlots(seller, buyer = null, daysAhead = 12, nowDate = new Date()) {
  const sellerCal = normalizeAvailabilityCalendar(seller);
  const buyerCal = buyer ? normalizeAvailabilityCalendar(buyer) : null;
  const blockedSet = new Set(sellerCal.blocked_dates || []);
  const buyerBlockedSet = new Set(buyerCal ? (buyerCal.blocked_dates || []) : []);
  const slots = [];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let offset = 0; offset < daysAhead; offset++) {
    const dayDate = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate() + offset, 0, 0, 0, 0);
    const dateIso = toLocalDateIso(dayDate);
    if (blockedSet.has(dateIso)) continue;
    const jsDay = dayDate.getDay();
    const dayMeta = CALENDAR_DAYS.find(d => d.jsDay === jsDay);
    if (!dayMeta || !sellerCal.active_days.includes(dayMeta.key)) continue;

    const dayHeader = offset === 0
      ? `Today (${dayMeta.label} ${monthNames[dayDate.getMonth()]} ${dayDate.getDate()})`
      : offset === 1
        ? `Tomorrow (${dayMeta.label} ${monthNames[dayDate.getMonth()]} ${dayDate.getDate()})`
        : `${dayMeta.label} ${monthNames[dayDate.getMonth()]} ${dayDate.getDate()}`;
    const shortDayPill = offset === 0
      ? 'Today'
      : offset === 1
        ? 'Tmrw'
        : `${dayMeta.label} ${dayDate.getDate()}`;

    for (let hr = sellerCal.start_hour; hr < sellerCal.end_hour; hr++) {
      const slotStart = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate(), hr, 0, 0, 0);
      const slotEnd = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate(), hr + 1, 0, 0, 0);
      // Skip slots that already started or are <15 mins away
      if (slotStart.getTime() <= nowDate.getTime() + 15 * 60 * 1000) continue;

      const timeLabel = `${formatHour12(hr).replace(' ', ':00 ')}–${formatHour12(hr + 1).replace(' ', ':00 ')}`;
      const compactTime = formatHourRangeCompact(hr, hr + 1);
      const isMutual = Boolean(
        buyerCal &&
        !buyerBlockedSet.has(dateIso) &&
        buyerCal.active_days.includes(dayMeta.key) &&
        hr >= buyerCal.start_hour &&
        hr < buyerCal.end_hour
      );

      slots.push({
        slot_id: `${dateIso}_${hr}`,
        date_iso: dateIso,
        day_key: dayMeta.key,
        day_offset: offset,
        day_pill: shortDayPill,
        day_header: dayHeader,
        hour: hr,
        time_label: compactTime,
        full_time_label: timeLabel,
        label: `${dayMeta.label} ${monthNames[dayDate.getMonth()]} ${dayDate.getDate()} · ${compactTime}`,
        start_iso: slotStart.toISOString(),
        end_iso: slotEnd.toISOString(),
        is_mutual_match: isMutual
      });
    }
  }
  return slots;
}

// Proportional Floor-Rounded Seed Settlement (Decided: floor rounding + floored burn)
function calculateFloorSettlement(actualQty, minQty, tierLevel) {
  const safeMin = (typeof minQty === 'number' && minQty > 0) ? minQty : 1;
  const safeActual = (typeof actualQty === 'number' && actualQty > 0) ? actualQty : safeMin;
  const safeTier = Number(tierLevel) || 5;
  const ratio = safeActual / safeMin;
  const finalSeeds = Math.max(1, Math.floor(ratio * safeTier + 1e-9));
  const unitBurn = calculateBurn(safeTier);
  const rawBurn = Math.floor(ratio * unitBurn + 1e-9);
  const finalBurn = finalSeeds <= 1
    ? 0
    : Math.min(finalSeeds - 1, Math.max(finalSeeds >= 5 ? 1 : 0, rawBurn));
  return {
    actualQty: Math.round(safeActual * 100) / 100,
    effectiveLots: Math.round(ratio * 100) / 100,
    finalSeeds,
    finalBurn,
    netToSeller: finalSeeds - finalBurn
  };
}

// Strict T-2h Address Privacy & Anti-Ghost Check-In Gate
function getMeetupAddressAccessState(tx, nowMs = Date.now()) {
  if (!tx) return { unlocked: false, reason: 'missing_tx', unlockAtMs: null };
  // Instant Porch Drop or legacy transactions without scheduled meetup flow unlock immediately
  if (tx.Fulfillment_Mode === 'porch_instant' || (!tx.Fulfillment_Mode && !tx.Confirmed_Slot && tx.Status === 'Pending_Pickup')) {
    return { unlocked: true, reason: 'instant_porch', unlockAtMs: nowMs };
  }
  if (tx.Status === 'Awaiting_Seller_Approval') {
    return { unlocked: false, reason: 'awaiting_seller_approval', unlockAtMs: null };
  }
  if (tx.Address_Unlocked_Override === true) {
    return { unlocked: true, reason: 'unlocked_override', unlockAtMs: nowMs };
  }
  const slotStartMs = tx.Confirmed_Slot && tx.Confirmed_Slot.start_iso
    ? new Date(tx.Confirmed_Slot.start_iso).getTime()
    : null;
  const unlockAtMs = tx.Address_Unlock_At
    ? new Date(tx.Address_Unlock_At).getTime()
    : (slotStartMs ? slotStartMs - 2 * 3600 * 1000 : nowMs);

  // Anti-ghost check-in gate for multi-day bookings (>24h between approval and meetup)
  if (tx.Requires_DayOf_Checkin && !tx.Buyer_DayOf_Checked_In) {
    return {
      unlocked: false,
      reason: 'awaiting_dayof_checkin',
      unlockAtMs,
      slotStartMs
    };
  }
  if (nowMs < unlockAtMs) {
    return {
      unlocked: false,
      reason: 'waiting_for_2h_window',
      unlockAtMs,
      slotStartMs,
      msRemaining: unlockAtMs - nowMs
    };
  }
  return { unlocked: true, reason: 'unlocked_2h_window', unlockAtMs, slotStartMs };
}

function normalizeUserGardenProfile(user) {
  const gp = (user && user.garden_profile) ? user.garden_profile : {};
  const cal = normalizeAvailabilityCalendar(user);
  return {
    default_chemical_free: Boolean(gp.default_chemical_free),
    default_growing_tags: Array.isArray(gp.default_growing_tags) ? gp.default_growing_tags : [],
    default_pickup_mode: gp.default_pickup_mode || (user && user.pickup_mode === 'meet_at_door' ? 'porch_window' : 'porch_async'),
    default_pickup_window: gp.default_pickup_window || formatAvailabilitySummary(cal)
  };
}

function normalizeListing(raw, lister = null) {
  if (!raw) return null;
  const cat = LISTING_CATEGORIES[raw.category] ? raw.category : (
    /flower|rose|marigold|jasmine|lavender|bouquet|bloom/i.test(raw.Title || '') ? 'flowers'
      : /cutting|prop/i.test(raw.Title || '') ? 'cutting'
        : /seedling|plant|pot|aloe|succulent/i.test(raw.Title || '') ? 'rooted_plant'
          : /seed|bulb/i.test(raw.Title || '') ? 'seeds'
            : 'produce'
  );
  const catDef = LISTING_CATEGORIES[cat];
  const readiness = READINESS_STATES[raw.readiness_state]
    ? raw.readiness_state
    : catDef.defaultReadiness;

  const parsedMoq = parseLegacyMoqUnit(raw.MOQ_Unit, catDef.defaultUom);
  const minQty = (typeof raw.min_qty === 'number' && raw.min_qty > 0) ? raw.min_qty : parsedMoq.min_qty;
  const uom = UOM_DISPLAY[raw.uom] ? raw.uom : parsedMoq.uom;
  const totalLots = (typeof raw.total_lots === 'number' && raw.total_lots >= 1)
    ? raw.total_lots
    : (typeof raw.Total_MOQ_Available === 'number' && raw.Total_MOQ_Available >= 1 ? raw.Total_MOQ_Available : 1);
  const remainingLots = (typeof raw.remaining_lots === 'number')
    ? Math.max(0, raw.remaining_lots)
    : (typeof raw.Remaining_MOQ === 'number' ? Math.max(0, raw.Remaining_MOQ) : (raw.Status === 'Available' ? totalLots : 0));

  const tierRaw = Number(raw.Tier_Level || raw.tier_level || 5);
  const tierLevel = tierRaw === 30 ? 15 : ([5, 10, 15].includes(tierRaw) ? tierRaw : 5);

  const growing = raw.growing || {
    chemical_free: /organic|chemical[\s-]?free|no[\s-]?spray/i.test(raw.Title || ''),
    chemical_free_source: 'unspecified',
    tags: [],
    notes: ''
  };

  const pickup = raw.pickup || {};
  const gp = lister ? normalizeUserGardenProfile(lister) : null;
  const approxZip = pickup.approx_zip || (lister ? (lister.Zip || lister.zip || '') : '');
  const approxCity = pickup.approx_city || (lister ? (lister.City || lister.city || '') : '');
  const photos = Array.isArray(raw.photos) ? raw.photos.filter(p => p && (p.thumb_url || p.full_url)) : [];

  return {
    ...raw,
    ListingID: raw.ListingID || raw.listing_id,
    ListerID: raw.ListerID || raw.lister_id,
    Title: raw.Title || raw.title || 'Backyard Listing',
    type: raw.type || 'Offer',
    Status: raw.Status || raw.status || 'Available',
    category: cat,
    readiness_state: readiness,
    variety: raw.variety || '',
    description: raw.description || '',
    photos,
    Photo_URL: raw.Photo_URL || catDef.fallbackPreset,
    Tier_Level: tierLevel,
    tier_level: tierLevel,
    min_qty: minQty,
    uom,
    MOQ_Unit: formatQtyUom(minQty, uom),
    total_lots: totalLots,
    remaining_lots: remainingLots,
    Total_MOQ_Available: totalLots,
    Remaining_MOQ: remainingLots,
    growing: {
      chemical_free: growing.chemical_free === true,
      chemical_free_source: growing.chemical_free_source || 'unspecified',
      tags: Array.isArray(growing.tags) ? growing.tags : [],
      notes: growing.notes || ''
    },
    category_details: raw.category_details || {},
    care_or_use_tip: raw.care_or_use_tip || '',
    pickup: {
      neighborhood_zone: pickup.neighborhood_zone || (lister ? lister.Neighborhood_Zone : ''),
      approx_zip: approxZip,
      approx_city: approxCity,
      approx_landmark: pickup.approx_landmark || '',
      fulfillment_mode: pickup.fulfillment_mode || (
        (readiness === 'picked_to_order' || readiness === 'cut_to_order' || pickup.pickup_mode === 'porch_window' || pickup.pickup_mode === 'curbside_walkout' || pickup.pickup_mode === 'pick_together')
          ? 'scheduled_meetup'
          : 'porch_instant'
      ),
      pickup_mode: pickup.pickup_mode || (gp ? gp.default_pickup_mode : 'porch_async'),
      pickup_window_label: pickup.pickup_window_label || (lister ? formatAvailabilitySummary(lister) : (gp ? gp.default_pickup_window : 'Anytime (Porch Drop)')),
      meetup_location_type: pickup.meetup_location_type || (pickup.custom_meetup_address ? 'custom' : 'home'),
      custom_meetup_address: pickup.custom_meetup_address || '',
      custom_meetup_parts: pickup.custom_meetup_parts || null,
      public_prep_notes: pickup.public_prep_notes || '',
      private_pickup_instructions: pickup.private_pickup_instructions || raw.Specific_Pickup_Instructions || ''
    },
    season_ended: Boolean(raw.season_ended),
    waitlist_emails: Array.isArray(raw.waitlist_emails) ? raw.waitlist_emails : [],
    Specific_Pickup_Instructions: raw.Specific_Pickup_Instructions || pickup.private_pickup_instructions || '',
    ai_draft_meta: raw.ai_draft_meta || null
  };
}

function renderListingMediaHTML(listing, size = 'thumb') {
  const nl = normalizeListing(listing);
  if (nl && nl.photos && nl.photos.length > 0) {
    const photo = nl.photos[0];
    const src = size === 'full' ? (photo.full_url || photo.thumb_url) : (photo.thumb_url || photo.full_url);
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(nl.Title)}" class="listing-real-photo" loading="lazy" decoding="async">`;
  }
  const key = (nl && nl.Photo_URL && PRESET_SVGS[nl.Photo_URL]) ? nl.Photo_URL : (nl && LISTING_CATEGORIES[nl.category] ? LISTING_CATEGORIES[nl.category].fallbackPreset : 'tomato');
  return PRESET_SVGS[key] || PRESET_SVGS.tomato;
}

// ── Client-Side Photo Compression, EXIF GPS Stripping & Cloudflare R2 Hook ──
const MEDIA_PIPELINE_CONFIG = {
  THUMB_MAX_PX: 480,
  THUMB_QUALITY: 0.78,
  FULL_MAX_PX: 1080,
  FULL_QUALITY: 0.82,
  AI_MAX_PX: 768,
  AI_QUALITY: 0.80,
  MAX_PHOTOS: 4,
  MAX_RAW_FILE_MB: 15
};

let _cachedWebpSupport = null;
function getPreferredImageMime() {
  if (_cachedWebpSupport !== null) return _cachedWebpSupport ? 'image/webp' : 'image/jpeg';
  try {
    const c = document.createElement('canvas');
    c.width = 2;
    c.height = 2;
    _cachedWebpSupport = c.toDataURL('image/webp').startsWith('data:image/webp');
  } catch (e) {
    _cachedWebpSupport = false;
  }
  return _cachedWebpSupport ? 'image/webp' : 'image/jpeg';
}

function estimateDataUrlKb(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return 0;
  const idx = dataUrl.indexOf(',');
  const b64 = idx >= 0 ? dataUrl.slice(idx + 1) : dataUrl;
  return Math.max(1, Math.round((b64.length * 0.75) / 1024));
}

function renderImageToCanvasDataUrl(img, maxDim, mimeType, quality) {
  const srcW = img.naturalWidth || img.width || 1;
  const srcH = img.naturalHeight || img.height || 1;
  const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
  const targetW = Math.max(1, Math.round(srcW * scale));
  const targetH = Math.max(1, Math.round(srcH * scale));
  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  // Re-encoding via Canvas automatically strips all EXIF metadata (including GPS coordinates)
  ctx.drawImage(img, 0, 0, targetW, targetH);
  return canvas.toDataURL(mimeType, quality);
}

function loadImageElementFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read photo file.'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Invalid or unsupported image format.'));
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function dataUrlToBlob(dataUrl) {
  const res = await fetch(dataUrl);
  return res.blob();
}

async function maybeUploadProcessedPhotoToR2(processedPhoto) {
  const uploadEndpoint = window.MYB_MEDIA_UPLOAD_URL || localStorage.getItem('myb_media_upload_url') || '';
  if (!uploadEndpoint) {
    return processedPhoto; // MVP/offline mode keeps compressed EXIF-stripped data URLs
  }
  try {
    const [thumbBlob, fullBlob] = await Promise.all([
      dataUrlToBlob(processedPhoto.thumb_url),
      dataUrlToBlob(processedPhoto.full_url)
    ]);
    const formData = new FormData();
    formData.append('thumb', thumbBlob, 'thumb.webp');
    formData.append('full', fullBlob, 'full.webp');
    const resp = await fetch(uploadEndpoint, { method: 'POST', body: formData });
    if (!resp.ok) throw new Error(`Media upload HTTP ${resp.status}`);
    const uploaded = await resp.json();
    return {
      ...processedPhoto,
      thumb_url: uploaded.thumb_url || processedPhoto.thumb_url,
      full_url: uploaded.full_url || processedPhoto.full_url,
      storage_provider: 'cloudflare_r2'
    };
  } catch (err) {
    console.warn('[MediaPipeline] R2 upload unavailable, keeping compressed local photo:', err.message);
    return processedPhoto;
  }
}

async function processListingPhotoFile(file) {
  if (!file || !file.type || !file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPEG, PNG, or WebP).');
  }
  if (file.size > MEDIA_PIPELINE_CONFIG.MAX_RAW_FILE_MB * 1024 * 1024) {
    throw new Error(`Photo exceeds ${MEDIA_PIPELINE_CONFIG.MAX_RAW_FILE_MB} MB limit.`);
  }
  const img = await loadImageElementFromFile(file);
  const mime = getPreferredImageMime();
  const thumbUrl = renderImageToCanvasDataUrl(img, MEDIA_PIPELINE_CONFIG.THUMB_MAX_PX, mime, MEDIA_PIPELINE_CONFIG.THUMB_QUALITY);
  const fullUrl = renderImageToCanvasDataUrl(img, MEDIA_PIPELINE_CONFIG.FULL_MAX_PX, mime, MEDIA_PIPELINE_CONFIG.FULL_QUALITY);
  // 768px JPEG fits cleanly inside 1 Gemini Flash-Lite 768x768 tile (258 tokens)
  const aiDataUrl = renderImageToCanvasDataUrl(img, MEDIA_PIPELINE_CONFIG.AI_MAX_PX, 'image/jpeg', MEDIA_PIPELINE_CONFIG.AI_QUALITY);

  const processed = {
    thumb_url: thumbUrl,
    full_url: fullUrl,
    captured_at: new Date().toISOString(),
    exif_stripped: true,
    thumb_kb: estimateDataUrlKb(thumbUrl),
    full_kb: estimateDataUrlKb(fullUrl),
    storage_provider: 'inline_compressed',
    _ai_b64: aiDataUrl.split(',')[1] || '',
    _ai_mime: 'image/jpeg',
    _filename: file.name || 'photo.jpg'
  };
  return maybeUploadProcessedPhotoToR2(processed);
}

function estimateInlinePhotoPayloadKb(photosArr) {
  return (photosArr || []).reduce((sum, p) => {
    if (!p || p.storage_provider === 'cloudflare_r2') return sum;
    return sum + estimateDataUrlKb(p.thumb_url) + estimateDataUrlKb(p.full_url);
  }, 0);
}

function sanitizePhotosForStorage(photosArr) {
  // Never persist transient _ai_b64 payloads into Firestore
  return (photosArr || []).map(p => ({
    thumb_url: p.thumb_url,
    full_url: p.full_url,
    captured_at: p.captured_at || new Date().toISOString(),
    exif_stripped: p.exif_stripped !== false,
    thumb_kb: p.thumb_kb || 0,
    full_kb: p.full_kb || 0,
    storage_provider: p.storage_provider || 'inline_compressed'
  }));
}

// ── Verification System Configuration ────────────────────────────────────────
const VERIFICATION_CONFIG = {
  MAX_REFERRAL_BYPASSES_PER_USER: 5,
  REFERRAL_BYPASS_DAYS: 45,
  EMAIL_OTP_DEV_CODE: '654321',     // Stub Email OTP code for demo — replace with Firebase Email Verification / SendGrid in production
  OTP_DEV_CODE: '123456',           // Stub Phone OTP code for demo — replace with Twilio Verify in production
  OTP_RESEND_COOLDOWN_SECONDS: 30,
  MAIL_VERIFICATION_DAYS: 15,       // US physical mail postcard delivery window
  MAIL_CODE_TTL_DAYS: 30,
  MAIL_DEV_CODE: 'MAIL8492',        // Stub mail code for demo — replace with Lob/PostGrid in production
  MAX_MEETUP_RADIUS_MILES: 25,      // Meetup address must be within 25 miles of mail-verified address
  REFERRED_CLAIM_SEED_CAP: 10       // Seed cap per claim before full Verified Neighbor step-up
};

// Firebase is initialized in firebase-config.js which creates a global `db`.
// All code below can safely use that `db` after `initializeFirebase()` runs.
function initializeFirebase() {
  try {
    if (typeof firebase === 'undefined') {
      console.error('❌ Firebase not loaded. Check script tags in HTML.');
      return false;
    }

    if (firebase.apps.length === 0) {
      console.error('❌ Firebase app not initialized. Check firebase-config.js.');
      return false;
    }

    // `db` is already defined by firebase-config.js
    console.log('✅ Firebase Firestore connected');
    return true;
  } catch (err) {
    console.error('❌ Firebase initialization error:', err);
    return false;
  }
}

// Duplicate initializeFirebase removed – use the version defined earlier that relies on global db from firebase-config.js

async function migrateUsersAddressFields() {
  try {
    console.log('  → Migrating user address fields...');
    const snap = await db.collection('users').get();
    const batch = db.batch();
    let needsMigration = false;

    snap.forEach(doc => {
      const data = doc.data();
      if (!data.Street_Address) {
        const defaultUser = DEFAULT_USERS.find(u => u.UserID === data.UserID);
        if (defaultUser) {
          batch.update(doc.ref, {
            Street_Address: defaultUser.Street_Address,
            City: defaultUser.City,
            State: defaultUser.State,
            Zip: defaultUser.Zip,
            Default_Pickup_Instructions: defaultUser.Default_Pickup_Instructions || data.Default_Pickup_Instructions || ""
          });
          needsMigration = true;
        }
      }
    });

    if (needsMigration) {
      await batch.commit();
      console.log('  ✅ User address migration complete');
    } else {
      console.log('  ℹ️ No address migration needed');
    }
  } catch (err) {
    console.error('  ❌ Address migration error:', err);
  }
}

async function migrateListingsPickupFields() {
  try {
    console.log('  → Migrating listing pickup fields...');
    const snap = await db.collection('listings').get();
    const batch = db.batch();
    let needsMigration = false;

    snap.forEach(doc => {
      const data = doc.data();
      if (data.Specific_Pickup_Instructions === undefined) {
        const defaultListing = DEFAULT_LISTINGS.find(l => l.ListingID === data.ListingID);
        batch.update(doc.ref, {
          Specific_Pickup_Instructions: defaultListing ? (defaultListing.Specific_Pickup_Instructions || "") : ""
        });
        needsMigration = true;
      }
    });

    if (needsMigration) {
      await batch.commit();
      console.log('  ✅ Listing pickup migration complete');
    } else {
      console.log('  ℹ️ No pickup instruction migration needed');
    }
  } catch (err) {
    console.error('  ❌ Pickup migration error:', err);
  }
}

async function migrateVerificationFields() {
  try {
    console.log('  → Migrating verification fields...');
    const snap = await db.collection('users').get();
    const batch = db.batch();
    let needsMigration = false;

    snap.forEach(doc => {
      const data = doc.data();
      const def = DEFAULT_USERS.find(u => u.UserID === data.UserID);
      if (data.verification_tier === undefined) {
        if (def) {
          batch.update(doc.ref, {
            email_verified: def.email_verified || false,
            email_verified_at: def.email_verified_at || null,
            phone_verified: def.phone_verified || false,
            phone_verified_at: def.phone_verified_at || null,
            identity_verified: def.identity_verified || false,
            identity_matched_name: def.identity_matched_name || null,
            address_verified: def.address_verified || false,
            address_verification_status: def.address_verification_status || 'none',
            address_mail_requested_at: def.address_mail_requested_at || null,
            address_mail_eta_at: def.address_mail_eta_at || null,
            address_mail_dev_code: def.address_mail_dev_code || null,
            verified_address: def.verified_address || null,
            verified_lat_lng: def.verified_lat_lng || null,
            verification_method: def.verification_method || null,
            verification_tier: def.verification_tier || 'unverified',
            bypass_expires_at: def.bypass_expires_at || null,
            referred_by_user_id: def.referred_by_user_id || null,
            referral_bypass_count: def.referral_bypass_count || 0,
            completed_pickups_count: def.completed_pickups_count || 0,
            average_rating: def.average_rating || null,
            no_show_count: def.no_show_count || 0,
            blocked_user_ids: def.blocked_user_ids || [],
            account_created_at: def.account_created_at || new Date().toISOString(),
            pickup_mode: def.pickup_mode || 'drop_point',
            pickup_spot_notes: def.pickup_spot_notes || ''
          });
          needsMigration = true;
        }
      } else {
        const patch = {};
        if (data.email_verified === undefined) patch.email_verified = def ? (def.email_verified || false) : Boolean(data.phone_verified);
        if (data.address_verified === undefined) patch.address_verified = def ? (def.address_verified || false) : false;
        if (data.address_verification_status === undefined) patch.address_verification_status = def ? (def.address_verification_status || 'none') : 'none';
        if (data.verification_method === undefined) patch.verification_method = data.identity_verified ? 'govt_id' : null;
        if (!Array.isArray(data.blocked_user_ids)) patch.blocked_user_ids = [];
        if (data.average_rating === 0) {
          patch.average_rating = null;
        } else if (typeof data.average_rating === 'number' && data.average_rating > 3) {
          patch.average_rating = Math.max(1, Math.min(3, Math.round((data.average_rating / 5) * 3 * 10) / 10));
        }
        if (Object.keys(patch).length > 0) {
          batch.update(doc.ref, patch);
          needsMigration = true;
        }
      }
    });

    if (needsMigration) {
      await batch.commit();
      console.log('  ✅ Verification fields migration complete');
    } else {
      console.log('  ℹ️ No verification migration needed');
    }
  } catch (err) {
    console.error('  ❌ Verification migration error:', err);
  }
}

async function migrateGardenProfileAndListingSchema() {
  try {
    console.log('  → Migrating garden profiles & canonical listing schema...');
    // 1. Users garden_profile migration
    const usersSnap = await db.collection('users').get();
    const userBatch = db.batch();
    let usersChanged = false;
    usersSnap.forEach(doc => {
      const data = doc.data();
      if (!data.garden_profile) {
        const def = DEFAULT_USERS.find(u => u.UserID === data.UserID);
        userBatch.update(doc.ref, {
          garden_profile: def ? def.garden_profile : normalizeUserGardenProfile(data)
        });
        usersChanged = true;
      }
    });
    if (usersChanged) await userBatch.commit();

    // 2. Listings canonical fields migration
    const usersList = [];
    usersSnap.forEach(doc => usersList.push(doc.data()));
    const listingsSnap = await db.collection('listings').get();
    const listingBatch = db.batch();
    let listingsChanged = false;
    const existingIds = new Set();

    listingsSnap.forEach(doc => {
      const data = doc.data();
      existingIds.add(data.ListingID || doc.id);
      if (!data.category || !data.readiness_state || !data.growing || typeof data.min_qty !== 'number' || data.Tier_Level === 30) {
        const def = DEFAULT_LISTINGS.find(l => l.ListingID === data.ListingID);
        const lister = usersList.find(u => u.UserID === data.ListerID);
        const merged = def
          ? { ...def, ...data, Tier_Level: data.Tier_Level === 30 ? 15 : (data.Tier_Level || def.Tier_Level) }
          : data;
        const normalized = normalizeListing(merged, lister);
        listingBatch.set(doc.ref, normalized);
        listingsChanged = true;
      }
    });

    // Seed the default Flowers listing once on upgraded databases so all 5 categories are testable
    // Seed the default Flowers & Feijoa listings once on upgraded databases so all flows are testable
    const flowerDefault = DEFAULT_LISTINGS.find(l => l.ListingID === 'l5-flowers-uuid-5');
    if (flowerDefault && !existingIds.has(flowerDefault.ListingID) && !localStorage.getItem('myb_flowers_seeded_v1')) {
      listingBatch.set(db.collection('listings').doc(flowerDefault.ListingID), flowerDefault);
      listingsChanged = true;
      localStorage.setItem('myb_flowers_seeded_v1', '1');
    }
    const feijoaDefault = DEFAULT_LISTINGS.find(l => l.ListingID === 'l6-feijoa-uuid-6');
    if (feijoaDefault && !existingIds.has(feijoaDefault.ListingID) && !localStorage.getItem('myb_feijoa_seeded_v1')) {
      listingBatch.set(db.collection('listings').doc(feijoaDefault.ListingID), feijoaDefault);
      listingsChanged = true;
      localStorage.setItem('myb_feijoa_seeded_v1', '1');
    }

    if (listingsChanged) {
      await listingBatch.commit();
      console.log('  ✅ Canonical listing schema migration complete');
    } else {
      console.log('  ℹ️ No listing schema migration needed');
    }
  } catch (err) {
    console.error('  ❌ Garden/listing schema migration error:', err);
  }
}

async function migrateMeetupCalendarFields() {
  try {
    const usersSnap = await db.collection('users').get();
    const batch = db.batch();
    let changed = false;
    usersSnap.forEach(doc => {
      const data = doc.data();
      if (!data.availability_calendar || !data.Email || data.default_vehicle_note === undefined || !data.default_fulfillment_mode) {
        const def = DEFAULT_USERS.find(u => u.UserID === data.UserID);
        batch.update(doc.ref, {
          Email: data.Email || (def ? def.Email : `${(data.Name || 'neighbor').toLowerCase().split(' ')[0]}@gardengate.local`),
          default_vehicle_note: data.default_vehicle_note !== undefined ? data.default_vehicle_note : (def ? def.default_vehicle_note : ''),
          default_fulfillment_mode: data.default_fulfillment_mode || (def ? def.default_fulfillment_mode : 'porch_instant'),
          auto_approve_small_orders: typeof data.auto_approve_small_orders === 'boolean' ? data.auto_approve_small_orders : (def ? def.auto_approve_small_orders : false),
          availability_calendar: data.availability_calendar || (def ? def.availability_calendar : normalizeAvailabilityCalendar(data))
        });
        changed = true;
      }
    });
    if (changed) {
      await batch.commit();
      console.log('  ✅ Profile availability mini-calendar migration complete');
    }
  } catch (err) {
    console.error('  ❌ Meetup calendar migration error:', err);
  }
}

async function initDatabase(isFallbackRetry = false) {
  console.log('\n🌱 MyYardBasket MVP - Initializing Database...');

  if (!db) {
    console.error('❌ Database not initialized. Call initializeFirebase() first.');
    return false;
  }

  try {
    // Initialize users collection
    console.log('📋 Checking users collection...');
    const usersSnap = await db.collection('users').get();

    if (usersSnap.empty) {
      console.log('  → Creating users collection with 3 default users...');
      const batch = db.batch();
      DEFAULT_USERS.forEach(u => {
        const ref = db.collection('users').doc(u.UserID);
        batch.set(ref, u);
      });
      await batch.commit();
      console.log('  ✅ Users collection created with 3 documents');
    } else {
      console.log(`  ✅ Users collection exists (${usersSnap.size} documents)`);
      await migrateUsersAddressFields();
    }

    // Initialize listings collection
    console.log('📋 Checking listings collection...');
    const listingsSnap = await db.collection('listings').get();

    if (listingsSnap.empty) {
      console.log(`  → Creating listings collection with ${DEFAULT_LISTINGS.length} default listings...`);
      const batch = db.batch();
      DEFAULT_LISTINGS.forEach(l => {
        const ref = db.collection('listings').doc(l.ListingID);
        batch.set(ref, l);
      });
      await batch.commit();
      localStorage.setItem('myb_flowers_seeded_v1', '1');
      console.log(`  ✅ Listings collection created with ${DEFAULT_LISTINGS.length} documents`);
    } else {
      console.log(`  ✅ Listings collection exists (${listingsSnap.size} documents)`);
      await migrateListingsPickupFields();
      await migrateVerificationFields();
      await migrateGardenProfileAndListingSchema();
      await migrateMeetupCalendarFields();
    }

    // Initialize ledger collection (empty by default)
    console.log('📋 Checking ledger collection...');
    const ledgerSnap = await db.collection('ledger').get();

    if (ledgerSnap.empty) {
      console.log('  ✅ Ledger collection ready (empty)');
    } else {
      console.log(`  ✅ Ledger collection exists (${ledgerSnap.size} transactions)`);
    }

    // Initialize active user index
    if (!localStorage.getItem('activeUserIdx')) {
      localStorage.setItem('activeUserIdx', '1');
      console.log('📝 Set default active user to index 1 (Bob)');
    }

    console.log('✅ Database initialization complete!\n');
    return true;
  } catch (err) {
    if (!isFallbackRetry && typeof window.createLocalDemoFirestore === 'function' && !db._isLocalDemo) {
      console.warn('⚠️ Live Firestore unavailable (' + err.message + ') — switching to Local Demo DB.');
      db = window.createLocalDemoFirestore();
      return initDatabase(true);
    }
    console.error('❌ Database initialization failed:', err);
    console.error('Error details:', err.message);
    return false;
  }
}

async function getUsers() {
  if (!db) throw new Error('Database not initialized. Call initializeFirebase() first.');
  const snap = await db.collection('users').get();
  const users = [];
  snap.forEach(doc => users.push(doc.data()));
  const order = DEFAULT_USERS.map(u => u.UserID);
  users.sort((a, b) => order.indexOf(a.UserID) - order.indexOf(b.UserID));
  return users;
}

async function saveUsers(arr) {
  if (!db) throw new Error('Database not initialized');
  const batch = db.batch();
  arr.forEach(u => {
    const ref = db.collection('users').doc(u.UserID);
    batch.set(ref, u);
  });
  await batch.commit();
}

async function getListingsByZone(zone) {
  if (!db) throw new Error('Database not initialized');
  try {
    const snap = await db.collection('listings').where('Status', '==', 'Available').get();
    const list = [];
    snap.forEach(doc => list.push(doc.data()));
    return zone ? list : list;
  } catch (err) {
    return getListings();
  }
}

// ── $0 Scalable Architecture Primitives (State Machine, Idempotency, Atomic Writes, PII Strip) ──
const VALID_MEETUP_TRANSITIONS = {
  Awaiting_Seller_Approval: ['Pending_Pickup', 'Cancelled'],
  Pending_Pickup: ['Success', 'Cancelled', 'Pending_Review'],
  Pending_Review: ['Success', 'Cancelled'],
  Success: [],
  Cancelled: []
};

function transitionMeetupState(tx, nextStatus, reason = '') {
  if (!tx) throw new Error('Cannot transition null transaction');
  const current = tx.Status || 'Pending_Pickup';
  if (current === nextStatus) return true;
  const allowed = VALID_MEETUP_TRANSITIONS[current] || [];
  if (!allowed.includes(nextStatus)) {
    console.error(`[MeetupFSM] Illegal transition blocked: ${current} -> ${nextStatus} (tx=${tx.TransactionID})`);
    return false;
  }
  tx.Status = nextStatus;
  if (reason) tx.Adjustment_Reason = reason;
  return true;
}

const _inFlightActionKeys = new Set();
async function withIdempotencyLock(actionKey, fn) {
  if (_inFlightActionKeys.has(actionKey)) {
    console.warn(`[Idempotency] Duplicate in-flight action ignored: ${actionKey}`);
    return null;
  }
  _inFlightActionKeys.add(actionKey);
  try {
    return await fn();
  } finally {
    _inFlightActionKeys.delete(actionKey);
  }
}

function sanitizePublicUser(user) {
  if (!user) return null;
  const {
    Street_Address, Email, address_mail_dev_code, verified_address, verified_lat_lng, blocked_user_ids,
    ...publicFields
  } = user;
  return publicFields;
}

async function saveSingleListingDoc(listing) {
  if (!db || !listing || !listing.ListingID) return;
  await db.collection('listings').doc(listing.ListingID).set(listing);
}

async function saveSingleLedgerDoc(tx) {
  if (!tx || !tx.TransactionID) return;
  try {
    const stored = JSON.parse(localStorage.getItem('ledger') || '[]');
    const idx = stored.findIndex(t => t.TransactionID === tx.TransactionID);
    if (idx >= 0) stored[idx] = tx;
    else stored.push(tx);
    localStorage.setItem('ledger', JSON.stringify(stored));
  } catch (e) { /* ignore localStorage sync warning */ }
  if (db) {
    await db.collection('ledger').doc(tx.TransactionID).set(tx);
  }
}

async function getListings() {
  if (!db) throw new Error('Database not initialized');
  const snap = await db.collection('listings').get();
  const listings = [];
  snap.forEach(doc => listings.push(doc.data()));
  return listings;
}

async function saveListings(arr) {
  if (!db) throw new Error('Database not initialized');
  const batch = db.batch();
  arr.forEach(l => {
    const ref = db.collection('listings').doc(l.ListingID);
    batch.set(ref, l);
  });
  await batch.commit();
}

async function getLedger() {
  // First try Firestore, fall back to localStorage for offline / refresh persistence
  try {
    if (!db) throw new Error('db not ready');
    const snap = await db.collection('ledger').get();
    const ledger = [];
    snap.forEach(doc => ledger.push(doc.data()));
    // Sync to localStorage so refresh keeps balances
    localStorage.setItem('ledger', JSON.stringify(ledger));
    return ledger;
  } catch (err) {
    console.warn('Firestore unavailable, falling back to localStorage ledger:', err.message);
    const stored = localStorage.getItem('ledger');
    return stored ? JSON.parse(stored) : [];
  }
}

async function saveLedger(arr) {
  // Always persist to localStorage immediately for refresh-safety
  localStorage.setItem('ledger', JSON.stringify(arr));
  try {
    if (!db) return;
    const batch = db.batch();
    arr.forEach(tx => {
      const ref = db.collection('ledger').doc(tx.TransactionID);
      batch.set(ref, tx);
    });
    await batch.commit();
  } catch (err) {
    console.warn('Firestore saveLedger failed (localStorage already updated):', err.message);
  }
}

let _isEmailSignUpMode = false;
let _liveAuthUser = null;

function getAuthMode() {
  if (window.SEEDS_ENV === 'prod') return 'live';
  return localStorage.getItem('myb_auth_mode') === 'live' ? 'live' : 'demo';
}

function syncAuthModeUI() {
  const mode = getAuthMode();
  const toggleBtn = document.getElementById('auth-mode-toggle-btn');
  if (toggleBtn) {
    toggleBtn.textContent = mode === 'live' ? '🔐 Auth: Live' : '🔐 Auth: Demo';
  }
  const demoFallback = document.getElementById('auth-demo-fallback-wrap');
  if (demoFallback) {
    demoFallback.style.display = window.SEEDS_ENV === 'prod' ? 'none' : 'block';
  }
}

function showAuthOverlay() {
  const overlay = document.getElementById('auth-screen-overlay');
  if (overlay) overlay.classList.add('active');
}

function hideAuthOverlay() {
  const overlay = document.getElementById('auth-screen-overlay');
  if (overlay) overlay.classList.remove('active');
}

async function ensureUserRecordForFirebaseUser(fbUser) {
  if (!fbUser) return null;
  const users = await getUsers();
  let existing = users.find(u => u.UserID === fbUser.uid || (fbUser.email && u.Email && u.Email.toLowerCase() === fbUser.email.toLowerCase()));
  if (!existing) {
    const displayName = fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'New Neighbor');
    existing = {
      UserID: fbUser.uid,
      Name: displayName,
      Email: fbUser.email || '',
      Neighborhood_Zone: 'Santa Clara-01',
      Street_Address: '',
      City: '',
      State: 'CA',
      Zip: '',
      Seed_Balance_Earned: 5,
      Seed_Balance_Purchased: 0,
      Default_Pickup_Instructions: '',
      email_verified: Boolean(fbUser.emailVerified),
      email_verified_at: fbUser.emailVerified ? new Date().toISOString() : null,
      phone_verified: Boolean(fbUser.phoneNumber),
      phone_verified_at: fbUser.phoneNumber ? new Date().toISOString() : null,
      identity_verified: false,
      identity_matched_name: null,
      address_verified: false,
      address_verification_status: 'none',
      address_mail_requested_at: null,
      address_mail_eta_at: null,
      address_mail_dev_code: null,
      verified_address: null,
      verified_lat_lng: null,
      verification_method: null,
      verification_tier: fbUser.phoneNumber ? 'phone_verified' : 'unverified',
      bypass_expires_at: null,
      referred_by_user_id: null,
      referral_bypass_count: 0,
      completed_pickups_count: 0,
      average_rating: null,
      no_show_count: 0,
      blocked_user_ids: [],
      account_created_at: new Date().toISOString(),
      pickup_mode: 'drop_point',
      pickup_spot_notes: '',
      default_vehicle_note: '',
      default_fulfillment_mode: 'porch_instant',
      auto_approve_small_orders: false,
      availability_calendar: normalizeAvailabilityCalendar({}),
      garden_profile: normalizeUserGardenProfile({})
    };
    users.push(existing);
    await saveUsers(users);
  }
  return existing;
}

async function toggleAuthMode(forceMode) {
  const next = forceMode || (getAuthMode() === 'demo' ? 'live' : 'demo');
  localStorage.setItem('myb_auth_mode', next);
  syncAuthModeUI();
  if (next === 'live') {
    const fbUser = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null;
    if (!fbUser) {
      showAuthOverlay();
    } else {
      _liveAuthUser = fbUser;
      await ensureUserRecordForFirebaseUser(fbUser);
      hideAuthOverlay();
      await updateUI();
    }
  } else {
    hideAuthOverlay();
    await setActiveUserIdx(parseInt(localStorage.getItem('activeUserIdx') || '1'));
  }
}

function toggleEmailSignUpMode() {
  _isEmailSignUpMode = !_isEmailSignUpMode;
  const nameInput = document.getElementById('auth-name-input');
  const submitBtn = document.getElementById('auth-submit-btn');
  const switchLink = document.getElementById('auth-mode-switch-link');
  if (nameInput) nameInput.style.display = _isEmailSignUpMode ? 'block' : 'none';
  if (submitBtn) submitBtn.textContent = _isEmailSignUpMode ? 'Create Account' : 'Sign In';
  if (switchLink) switchLink.textContent = _isEmailSignUpMode ? 'Already have an account? Sign in' : 'New neighbor? Create an account';
  const errEl = document.getElementById('auth-error-msg');
  if (errEl) errEl.textContent = '';
}

async function signInWithGoogle() {
  const errEl = document.getElementById('auth-error-msg');
  if (errEl) errEl.textContent = '';
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const res = await firebase.auth().signInWithPopup(provider);
    _liveAuthUser = res.user;
    await ensureUserRecordForFirebaseUser(res.user);
    hideAuthOverlay();
    await updateUI();
    showAppToast(`Welcome, ${res.user.displayName || 'Neighbor'}!`, 'success');
  } catch (err) {
    if (errEl) errEl.textContent = err.message || 'Google sign-in failed.';
  }
}

async function signInWithApple() {
  const errEl = document.getElementById('auth-error-msg');
  if (errEl) errEl.textContent = '';
  try {
    const provider = new firebase.auth.OAuthProvider('apple.com');
    const res = await firebase.auth().signInWithPopup(provider);
    _liveAuthUser = res.user;
    await ensureUserRecordForFirebaseUser(res.user);
    hideAuthOverlay();
    await updateUI();
    showAppToast('Signed in with Apple!', 'success');
  } catch (err) {
    if (errEl) errEl.textContent = err.message || 'Apple sign-in requires Apple OAuth configuration in Firebase Console.';
  }
}

async function submitEmailAuth(event) {
  if (event) event.preventDefault();
  const email = (document.getElementById('auth-email-input')?.value || '').trim();
  const password = document.getElementById('auth-password-input')?.value || '';
  const name = (document.getElementById('auth-name-input')?.value || '').trim();
  const errEl = document.getElementById('auth-error-msg');
  if (errEl) errEl.textContent = '';
  try {
    let cred;
    if (_isEmailSignUpMode) {
      cred = await firebase.auth().createUserWithEmailAndPassword(email, password);
      if (name && cred.user.updateProfile) {
        await cred.user.updateProfile({ displayName: name });
      }
    } else {
      cred = await firebase.auth().signInWithEmailAndPassword(email, password);
    }
    _liveAuthUser = cred.user;
    await ensureUserRecordForFirebaseUser(cred.user);
    hideAuthOverlay();
    await updateUI();
    showAppToast(`Welcome, ${name || cred.user.displayName || email.split('@')[0]}!`, 'success');
  } catch (err) {
    if (errEl) errEl.textContent = err.message || 'Authentication failed.';
  }
}

async function signOutUser() {
  try {
    if (typeof firebase !== 'undefined' && firebase.auth) {
      await firebase.auth().signOut();
    }
  } catch (e) { console.warn('Sign out warning:', e); }
  _liveAuthUser = null;
  if (getAuthMode() === 'live') showAuthOverlay();
}

async function getActiveUser() {
  const users = await getUsers();
  if (getAuthMode() === 'live') {
    const fbUser = _liveAuthUser || ((typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth().currentUser : null);
    if (fbUser) {
      const match = users.find(u => u.UserID === fbUser.uid || (fbUser.email && u.Email && u.Email.toLowerCase() === fbUser.email.toLowerCase()));
      if (match) return match;
    }
  }
  const idx = parseInt(localStorage.getItem('activeUserIdx') || '1');
  return users[idx] || users[0];
}

let activeChatId = null;
let conversationsUnsubscribe = null;
let messagesUnsubscribe = null;

function cleanupChatListeners() {
  if (conversationsUnsubscribe) {
    conversationsUnsubscribe();
    conversationsUnsubscribe = null;
  }
  if (messagesUnsubscribe) {
    messagesUnsubscribe();
    messagesUnsubscribe = null;
  }
  activeChatId = null;
}

async function setActiveUserIdx(idx) {
  localStorage.setItem('activeUserIdx', idx.toString());
  cleanupChatListeners();
  closeClaimModal();
  _editingListingMeta = null;
  if (document.getElementById('editing-listing-id')) {
    document.getElementById('editing-listing-id').value = '';
  }
  applyEditFormLockState(null);
  await updateUI();
  await syncListFormWithActiveUser(true);
  if (currentScreen === 'listing-detail' && activeListingDetailId) {
    await renderListingDetail(activeListingDetailId);
  }
  setupConversationsListener();
}

function generateUUID() {
  return 'uuid-' + Math.random().toString(36).substr(2, 9) + '-' + Date.now().toString(36);
}

function formatAddress(user) {
  if (!user.Street_Address) return 'Address not set';
  return `${user.Street_Address}, ${user.City || ''}, ${user.State || ''} ${user.Zip || ''}`.trim();
}

function resolveMeetupAddress(tx, listing, seller) {
  if (tx && tx.MeetupLocation) return tx.MeetupLocation;
  if (listing && listing.pickup && listing.pickup.custom_meetup_address) {
    return listing.pickup.custom_meetup_address;
  }
  return seller ? formatAddress(seller) : 'Address unavailable';
}

let currentScreen = 'feed';
let activeVerificationTxId = null;

// Trip Tracking State
let activeWatchId = null;
let activeLiveTripIntervals = {};

async function getLiveTrips() {
  return JSON.parse(localStorage.getItem('live_trips') || '[]');
}
async function saveLiveTrips(trips) {
  localStorage.setItem('live_trips', JSON.stringify(trips));
  try {
    if (db) {
      await Promise.all(
        (trips || []).map(tr => db.collection('live_trips').doc(tr.tripId).set(tr))
      );
    }
  } catch (err) {
    console.warn('[LiveTrips] Firestore sync fallback to localStorage:', err.message);
  }
}

async function startLiveTracking(txId) {
  const btn = document.getElementById('start-trip-btn');
  if (btn) btn.innerHTML = '🛡️ Sharing Safety Link...';

  const users = await getUsers();
  const ledger = await getLedger();
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) return;
  const seller = users.find(u => u.UserID === tx.SellerID);

  let trips = await getLiveTrips();
  let existingTrip = trips.find(t => t.txId === txId && t.status !== 'Completed');
  let tripId = existingTrip ? existingTrip.tripId : generateUUID();

  if (!existingTrip) {
    const sellerZip = seller ? (seller.Zip || seller.zip || '95050') : '95050';
    const destCoords = ZIP_COORDS[sellerZip] || ZIP_COORDS['95050'];
    const newTrip = {
      tripId,
      txId,
      buyerId: tx.BuyerID,
      destinationLat: destCoords.lat,
      destinationLng: destCoords.lng,
      currentLat: 37.3300,
      currentLng: -121.9000,
      status: 'In_Transit',
      geofence_entered_at: null,
      lastUpdated: new Date().toISOString()
    };
    trips.push(newTrip);
    await saveLiveTrips(trips);
  }

  const url = `${window.location.origin}/trip.html?id=${tripId}`;
  try {
    if (navigator.share) {
      await navigator.share({ title: 'MyYardBasket Live Pickup Trip', text: 'Track my neighborhood produce pickup:', url });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
      showAppToast('Live safety trip link copied to clipboard!', 'success');
    } else {
      showAppToast(`Live safety trip started: ${url}`, 'info');
    }
  } catch (e) {
    showAppToast('Live safety trip active — link ready to share.', 'info');
  }
  if (btn) btn.innerHTML = '🛡️ Safety Link Active (Tap to Copy)';

  if (navigator.geolocation && activeWatchId === null) {
    activeWatchId = navigator.geolocation.watchPosition(async (pos) => {
      let currentTrips = await getLiveTrips();
      let trip = currentTrips.find(t => t.tripId === tripId);
      if (!trip) return;

      trip.currentLat = pos.coords.latitude;
      trip.currentLng = pos.coords.longitude;
      trip.lastUpdated = new Date().toISOString();

      const distMiles = haversineDistance(trip.currentLat, trip.currentLng, trip.destinationLat, trip.destinationLng);
      if (distMiles < 0.155 && !trip.geofence_entered_at) {
        trip.geofence_entered_at = new Date().toISOString();
        console.log(`[Trip] Geofence entered for tx ${txId}`);
      }

      await saveLiveTrips(currentTrips);
    }, (err) => {
      console.warn('Geolocation error:', err);
    }, { enableHighAccuracy: true });
  }
}

async function stopLiveTracking(txId) {
  if (activeWatchId !== null) {
    navigator.geolocation.clearWatch(activeWatchId);
    activeWatchId = null;
  }
  let trips = await getLiveTrips();
  let trip = trips.find(t => t.txId === txId && t.status !== 'Completed');
  if (trip) {
    trip.status = 'Completed';
    trip.lastUpdated = new Date().toISOString();
    await saveLiveTrips(trips);
  }
}

// ── MOQ Claim & Calendar Meetup Proposal Modal (Dual-Mode + In-Sheet Top-Up) ─
let _claimModalState = null;

async function openClaimModal(listingId, initialBulks = 1, opts = {}) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const buyer = await getActiveUser();
  if (!opts.rescheduleTx && !requireVerificationForAction(buyer, 'claim', () => openClaimModal(listingId, initialBulks, opts))) {
    return;
  }
  const rawListing = listings.find(l => l.ListingID === listingId);
  if (!rawListing) {
    showAppToast('This listing is no longer available.', 'warn');
    return;
  }
  const seller = users.find(u => u.UserID === rawListing.ListerID);
  const nl = normalizeListing(rawListing, seller);
  const maxBulks = opts.rescheduleTx ? (opts.rescheduleTx.Reserved_MOQ_Count || opts.rescheduleTx.MOQ_Count || 1) : getListingRemainingMoq(nl);

  if (!opts.rescheduleTx && (nl.Status !== 'Available' || nl.season_ended || maxBulks <= 0)) {
    showAppToast('This listing is no longer available.', 'warn');
    return;
  }
  if (!seller) {
    showAppToast('Could not find seller information.', 'warn');
    return;
  }
  if (buyer.UserID === seller.UserID && !opts.rescheduleTx) {
    showAppToast("You can't claim your own listing.", 'warn');
    return;
  }

  const buyerSeeds = await computeUserAvailableSeeds(buyer.UserID);
  const clampedBulks = Math.max(1, Math.min(maxBulks, parseInt(initialBulks, 10) || 1));
  const isScheduled = opts.rescheduleTx
    ? true
    : (nl.pickup.fulfillment_mode === 'scheduled_meetup');

  // Direct 1-tap claim from Listing Detail for Instant Porch Drop when buyer already chose qty & has enough Seeds
  const totalsCheck = calculateMoqOrderTotals(nl.Tier_Level, clampedBulks);
  if (opts.directIfInstant && !isScheduled && buyerSeeds >= totalsCheck.totalCost) {
    await claimListing(nl.ListingID, clampedBulks, { fulfillmentMode: 'porch_instant' });
    return;
  }

  const upcomingSlots = isScheduled ? projectUpcomingSlots(seller, buyer, 12) : [];
  const dayKeys = [];
  upcomingSlots.forEach(s => {
    if (!dayKeys.includes(s.date_iso)) dayKeys.push(s.date_iso);
  });

  // Pre-select earliest mutual match (or earliest open slot) as Preferred Slot #1
  let preselectedIds = [];
  if (opts.rescheduleTx && Array.isArray(opts.rescheduleTx.Proposed_Slots) && opts.rescheduleTx.Proposed_Slots.length > 0) {
    const validSet = new Set(upcomingSlots.map(s => s.slot_id));
    preselectedIds = opts.rescheduleTx.Proposed_Slots.map(s => s.slot_id).filter(id => validSet.has(id)).slice(0, 3);
  }
  if (isScheduled && preselectedIds.length === 0 && upcomingSlots.length > 0) {
    const firstMutual = upcomingSlots.find(s => s.is_mutual_match);
    const chosen = firstMutual || upcomingSlots[0];
    preselectedIds = [chosen.slot_id];
  }
  const initialActiveDate = preselectedIds.length > 0
    ? (upcomingSlots.find(s => s.slot_id === preselectedIds[0])?.date_iso || dayKeys[0] || '')
    : (dayKeys[0] || '');

  _claimModalState = {
    listing: nl,
    seller,
    buyer,
    buyerSeeds,
    ledger,
    maxBulks,
    selectedBulks: clampedBulks,
    lockBulks: Boolean(opts.lockBulks || opts.rescheduleTx),
    isScheduled,
    upcomingSlots,
    selectedSlotIds: preselectedIds,
    activeDateIso: initialActiveDate,
    specialRequest: opts.rescheduleTx ? (opts.rescheduleTx.Buyer_Special_Request || '') : '',
    rescheduleTxId: opts.rescheduleTx ? opts.rescheduleTx.TransactionID : null,
    topUpBusy: false
  };

  const titleEl = document.querySelector('.claim-modal-title');
  if (titleEl) {
    titleEl.textContent = opts.rescheduleTx
      ? '📅 Reschedule Meetup Time'
      : (isScheduled ? '🗓️ Reserve & Propose Meetup' : '⚡ Instant Porch Claim');
  }

  renderClaimModalBody();
  const overlay = document.getElementById('claim-modal-overlay');
  if (overlay) overlay.classList.add('active');
}

function closeClaimModal() {
  const overlay = document.getElementById('claim-modal-overlay');
  if (overlay) overlay.classList.remove('active');
  _claimModalState = null;
}

function stepClaimModalLots(delta) {
  if (!_claimModalState || _claimModalState.lockBulks) return;
  syncClaimSpecialRequestDraft();
  const next = Math.max(1, Math.min(_claimModalState.maxBulks, _claimModalState.selectedBulks + delta));
  _claimModalState.selectedBulks = next;
  renderClaimModalBody();
}

function setClaimModalLots(count) {
  if (!_claimModalState || _claimModalState.lockBulks) return;
  syncClaimSpecialRequestDraft();
  const parsed = parseInt(count, 10);
  const next = Math.max(1, Math.min(_claimModalState.maxBulks, isNaN(parsed) ? 1 : parsed));
  _claimModalState.selectedBulks = next;
  renderClaimModalBody();
}

function syncClaimSpecialRequestDraft() {
  if (!_claimModalState) return;
  const noteEl = document.getElementById('claim-special-request-input');
  if (noteEl) _claimModalState.specialRequest = noteEl.value;
}

function selectClaimCalendarDate(dateIso) {
  if (!_claimModalState) return;
  syncClaimSpecialRequestDraft();
  _claimModalState.activeDateIso = dateIso;
  renderClaimModalBody();
}

function toggleClaimSlotSelection(slotId) {
  if (!_claimModalState) return;
  syncClaimSpecialRequestDraft();
  const arr = _claimModalState.selectedSlotIds;
  const idx = arr.indexOf(slotId);
  if (idx >= 0) {
    arr.splice(idx, 1);
  } else {
    if (arr.length >= 3) {
      showAppToast('Up to 3 slots (1 preferred + 2 backups). Tap a selected slot to swap.', 'info');
      return;
    }
    arr.push(slotId);
  }
  renderClaimModalBody();
}

function autoFillClaimBackupSlots() {
  if (!_claimModalState) return;
  syncClaimSpecialRequestDraft();
  const slots = _claimModalState.upcomingSlots || [];
  const current = [..._claimModalState.selectedSlotIds];
  const mutuals = slots.filter(s => s.is_mutual_match && !current.includes(s.slot_id));
  const others = slots.filter(s => !s.is_mutual_match && !current.includes(s.slot_id));
  const pool = [...mutuals, ...others];
  // Prefer spreading across distinct days first for genuine backup flexibility
  const usedDates = new Set(current.map(id => slots.find(s => s.slot_id === id)?.date_iso).filter(Boolean));
  for (const cand of pool) {
    if (current.length >= 3) break;
    if (!usedDates.has(cand.date_iso)) {
      current.push(cand.slot_id);
      usedDates.add(cand.date_iso);
    }
  }
  for (const cand of pool) {
    if (current.length >= 3) break;
    if (!current.includes(cand.slot_id)) current.push(cand.slot_id);
  }
  _claimModalState.selectedSlotIds = current;
  renderClaimModalBody();
}

function appendClaimSpecialChip(chipText) {
  if (!_claimModalState) return;
  syncClaimSpecialRequestDraft();
  const cur = (_claimModalState.specialRequest || '').trim();
  if (!cur) _claimModalState.specialRequest = chipText;
  else if (!cur.includes(chipText)) _claimModalState.specialRequest = `${cur}; ${chipText}`;
  renderClaimModalBody();
}

async function inlineTopUpSeeds(seedsToBuy, priceUsd, context = 'claim') {
  const activeUser = await getActiveUser();
  if (!activeUser) return;
  if (_claimModalState) {
    syncClaimSpecialRequestDraft();
    _claimModalState.topUpBusy = true;
    renderClaimModalBody();
  }
  const purchaseTx = {
    TransactionID: generateUUID(),
    ListingID: null,
    BuyerID: 'system',
    SellerID: activeUser.UserID,
    Token_Amount: seedsToBuy,
    Burn_Amount: 0,
    Verification_Code: '',
    Status: 'Success',
    created_at: new Date().toISOString()
  };
  const ledger = await getLedger();
  ledger.push(purchaseTx);
  await saveLedger(ledger);
  const newBalance = await computeUserAvailableSeeds(activeUser.UserID);

  if (_claimModalState) {
    _claimModalState.buyerSeeds = newBalance;
    _claimModalState.ledger = ledger;
    _claimModalState.topUpBusy = false;
    renderClaimModalBody();
  }
  await updateUI();
  showAppToast(`Added +${seedsToBuy} Seeds ($${priceUsd}) — stay right in flow!`, 'success');
}

function renderClaimModalBody() {
  const bodyEl = document.getElementById('claim-modal-body');
  if (!bodyEl || !_claimModalState) return;

  const {
    listing: nl, seller, buyerSeeds, ledger, maxBulks, selectedBulks,
    lockBulks, isScheduled, upcomingSlots, selectedSlotIds, activeDateIso,
    specialRequest, rescheduleTxId, topUpBusy
  } = _claimModalState;

  const readinessDef = READINESS_STATES[nl.readiness_state] || READINESS_STATES.picked_today;
  const totals = calculateMoqOrderTotals(nl.Tier_Level, selectedBulks);
  const orderedQtyLabel = formatQtyUom(Math.round(nl.min_qty * selectedBulks * 100) / 100, nl.uom);
  const remainingAfter = rescheduleTxId ? buyerSeeds : (buyerSeeds - totals.totalCost);
  const hasEnough = rescheduleTxId ? true : (remainingAfter >= 0);
  const shortage = rescheduleTxId ? 0 : Math.max(0, totals.totalCost - buyerSeeds);
  const handoffMode = nl.pickup.pickup_mode || 'porch_async';
  const policy = shouldRequirePickupCode(seller.UserID, totals.totalCost, ledger, null, _claimModalState.buyer?.UserID, handoffMode);
  const approxArea = [nl.pickup.approx_landmark, nl.pickup.approx_city, nl.pickup.approx_zip].filter(Boolean).join(', ') || seller.Neighborhood_Zone;

  // Hide stepper when maxBulks === 1 OR when quantity was already chosen on Listing Detail / Reschedule
  let qtySectionHTML = '';
  if (!lockBulks && maxBulks > 1) {
    const presets = Array.from(new Set([1, Math.min(2, maxBulks), Math.min(3, maxBulks), maxBulks])).sort((a, b) => a - b);
    const quickChipsHTML = `
      <div class="claim-quick-chips">
        ${presets.map(n => {
      const qtyLbl = formatQtyUom(Math.round(nl.min_qty * n * 100) / 100, nl.uom);
      const isAll = n === maxBulks && maxBulks > 2;
      return `<button type="button" class="claim-quick-chip ${selectedBulks === n ? 'active' : ''}" onclick="setClaimModalLots(${n})">
            ${isAll ? `All (${escapeHtml(qtyLbl)})` : escapeHtml(qtyLbl)}
          </button>`;
    }).join('')}
      </div>
    `;
    qtySectionHTML = `
      <div class="claim-bulk-box">
        <div class="claim-bulk-label">Estimated Quantity <span style="font-weight:400;color:var(--text-muted);">(final weight confirmed at pickup)</span></div>
        <div class="claim-bulk-stepper-row">
          <button type="button" class="qty-step-btn" onclick="stepClaimModalLots(-1)" ${selectedBulks <= 1 ? 'disabled' : ''}>−</button>
          <div class="claim-bulk-center">
            <div class="claim-bulk-count">${escapeHtml(orderedQtyLabel)}</div>
            <div class="claim-bulk-qty">${selectedBulks} × ${escapeHtml(nl.MOQ_Unit)} min unit</div>
          </div>
          <button type="button" class="qty-step-btn" onclick="stepClaimModalLots(1)" ${selectedBulks >= maxBulks ? 'disabled' : ''}>+</button>
        </div>
        ${quickChipsHTML}
      </div>
    `;
  }

  // Scheduled Meetup Slot Picker (1 required preferred + up to 2 optional backups)
  let calendarPickerHTML = '';
  if (isScheduled) {
    const sellerSummary = formatAvailabilitySummary(seller);
    const uniqueDates = [];
    upcomingSlots.forEach(s => {
      if (!uniqueDates.some(d => d.date_iso === s.date_iso)) {
        const hasMutualOnDay = upcomingSlots.some(x => x.date_iso === s.date_iso && x.is_mutual_match);
        const selectedOnDay = upcomingSlots.some(x => x.date_iso === s.date_iso && selectedSlotIds.includes(x.slot_id));
        uniqueDates.push({ date_iso: s.date_iso, day_pill: s.day_pill, day_header: s.day_header, hasMutualOnDay, selectedOnDay });
      }
    });

    const curDate = activeDateIso || (uniqueDates[0] ? uniqueDates[0].date_iso : '');
    const slotsForDay = upcomingSlots.filter(s => s.date_iso === curDate);
    const selectedSlotObjs = selectedSlotIds
      .map(id => upcomingSlots.find(s => s.slot_id === id))
      .filter(Boolean);

    calendarPickerHTML = `
      <div class="meetup-slot-picker-card">
        <div class="meetup-cal-header-row">
          <div>
            <div class="meetup-cal-title">🗓️ Pick 1 Preferred Time <span style="font-weight:400;color:var(--text-muted);">(+ up to 2 backups)</span></div>
            <div class="meetup-cal-sub">${escapeHtml(seller.Name.split(' ')[0])}'s baseline: <strong>${escapeHtml(sellerSummary)}</strong> · ✨ = fits your calendar</div>
          </div>
          ${upcomingSlots.length > 1 && selectedSlotIds.length < 3 ? `
            <button type="button" class="meetup-autofill-btn" onclick="autoFillClaimBackupSlots()">✨ +Backups</button>
          ` : ''}
        </div>

        ${uniqueDates.length === 0 ? `
          <div class="empty-state" style="padding:0.65rem;font-size:0.76rem;">No open slots in the next 12 days. Message ${escapeHtml(seller.Name.split(' ')[0])} to arrange a custom window.</div>
        ` : `
          <div class="meetup-date-strip">
            ${uniqueDates.slice(0, 7).map(d => `
              <button type="button" class="meetup-date-pill ${d.date_iso === curDate ? 'active' : ''} ${d.selectedOnDay ? 'has-pick' : ''}" onclick="selectClaimCalendarDate('${d.date_iso}')">
                <span>${escapeHtml(d.day_pill)}</span>
                ${d.hasMutualOnDay ? '<small>✨</small>' : ''}
              </button>
            `).join('')}
          </div>
          <div class="meetup-hour-grid">
            ${slotsForDay.map(s => {
      const rankIdx = selectedSlotIds.indexOf(s.slot_id);
      const rankBadge = rankIdx === 0 ? '★ #1' : rankIdx === 1 ? '#2' : rankIdx === 2 ? '#3' : '';
      return `
                <button type="button" class="meetup-hour-chip ${rankIdx >= 0 ? 'selected' : ''} ${s.is_mutual_match ? 'mutual' : ''}" onclick="toggleClaimSlotSelection('${s.slot_id}')">
                  <span>${escapeHtml(s.time_label)}${s.is_mutual_match ? ' ✨' : ''}</span>
                  ${rankBadge ? `<strong class="slot-rank-tag">${rankBadge}</strong>` : ''}
                </button>
              `;
    }).join('')}
          </div>
        `}

        ${selectedSlotObjs.length > 0 ? `
          <div class="meetup-selected-summary">
            ${selectedSlotObjs.map((s, i) => `
              <span class="selected-slot-pill ${i === 0 ? 'primary' : ''}">
                ${i === 0 ? '★ Preferred:' : `Backup #${i}:`} ${escapeHtml(s.label)}
              </span>
            `).join('')}
          </div>
        ` : `<div class="form-subhint" style="color:var(--accent-terracotta);margin-top:0.35rem;">Select at least 1 preferred pickup time above.</div>`}

        <div class="meetup-note-box">
          <input type="text" id="claim-special-request-input" class="form-input" style="font-size:0.78rem;padding:0.45rem 0.6rem;"
            value="${escapeHtml(specialRequest)}"
            oninput="_claimModalState && (_claimModalState.specialRequest=this.value)"
            placeholder="Optional request/note (e.g. slightly firm ones, bringing tote)">
          <div class="meetup-note-chips">
            <button type="button" class="mini-note-chip" onclick="appendClaimSpecialChip('Bringing my own tote')">🛍️ Bringing tote</button>
            <button type="button" class="mini-note-chip" onclick="appendClaimSpecialChip('Slightly firm ones please')">🍈 Firm ones</button>
            <button type="button" class="mini-note-chip" onclick="appendClaimSpecialChip('Curbside walk-out works great')">🚗 Curbside OK</button>
          </div>
        </div>
      </div>
    `;
  }

  const inlineTopUpHTML = !hasEnough ? `
    <div class="inline-topup-card">
      <div class="inline-topup-title">⚡ Instant In-Sheet Seed Top-Up (Need +${shortage} Seeds)</div>
      <div class="inline-topup-sub">Top up right here without losing your selected quantity or meetup slots:</div>
      <div class="inline-topup-btns">
        <button type="button" class="inline-topup-btn" ${topUpBusy ? 'disabled' : ''} onclick="inlineTopUpSeeds(10, '4.99', 'claim')">
          +10 Seeds · $4.99
        </button>
        <button type="button" class="inline-topup-btn highlight" ${topUpBusy ? 'disabled' : ''} onclick="inlineTopUpSeeds(40, '14.99', 'claim')">
          +40 Seeds · $14.99
        </button>
      </div>
    </div>
  ` : '';

  const canConfirm = hasEnough && (!isScheduled || selectedSlotIds.length >= 1 || upcomingSlots.length === 0);
  const autoApproveEligible = isScheduled && seller.auto_approve_small_orders && selectedBulks <= 2 && !(specialRequest || '').trim();

  bodyEl.innerHTML = `
    <div class="claim-item-summary">
      <div class="claim-item-thumb">${renderListingMediaHTML(nl, 'thumb')}</div>
      <div class="claim-item-info">
        <div class="claim-item-title">${escapeHtml(nl.Title)}</div>
        <div class="listing-pill-row" style="margin-top:0.2rem;">
          <span class="readiness-pill cat-${nl.category}">${readinessDef.pill}</span>
          ${nl.growing.chemical_free ? `<span class="chemfree-pill">🌿 Chemical-Free</span>` : ''}
        </div>
        <div class="claim-item-moq-meta">
          <strong>${nl.Tier_Level} Seeds / ${escapeHtml(nl.MOQ_Unit)}</strong> · Ordering <strong>${escapeHtml(orderedQtyLabel)}</strong> · 📍 ${escapeHtml(approxArea)} (Pickup Only)
        </div>
      </div>
    </div>

    ${qtySectionHTML}
    ${calendarPickerHTML}

    ${!rescheduleTxId ? `
    <div class="claim-cost-card ${hasEnough ? '' : 'insufficient'}">
      <div class="claim-cost-row main">
        <span>Pre-Auth Escrow (${escapeHtml(orderedQtyLabel)})</span>
        <strong class="claim-seeds-req">🌱 ${totals.totalCost} Seeds</strong>
      </div>
      <div class="claim-wallet-row">
        <span>Your Wallet: <strong>${buyerSeeds} Seeds</strong></span>
        ${hasEnough
        ? `<span style="color:var(--accent-green);">After hold: <strong>${remainingAfter} Seeds</strong></span>`
        : `<span style="color:var(--accent-terracotta);font-weight:700;">Short by ${shortage} Seeds</span>`}
      </div>
      <div style="font-size:0.68rem;color:var(--text-muted);margin-top:0.25rem;">⚖️ Rate grandfathered (${nl.Tier_Level} Seeds/${escapeHtml(nl.MOQ_Unit)}). Final weight &amp; floor-rounded Seeds settle at pickup.</div>
    </div>` : ''}

    ${inlineTopUpHTML}

    <div class="detail-policy-pill ${policy.required ? 'requires-code' : 'standard'}" style="margin-bottom:0.65rem;">
      ${isScheduled
      ? (autoApproveEligible
        ? `⚡ <strong>Instant Calendar Auto-Approve</strong> · Exact address unlocks automatically <strong>2 hours before</strong> meetup.`
        : `🔒 <strong>Privacy-Gated Meetup:</strong> ${escapeHtml(seller.Name.split(' ')[0])} approves 1 slot → exact address unlocks <strong>2 hours before</strong> meetup.`)
      : `${policy.required
        ? `🔒 <strong>4-Digit Bag Code Required</strong> (${policy.reason === 'high_value' ? '15+ Seeds' : 'Multiple active pickups'})`
        : `⚡ <strong>1-Tap Instant Porch Pickup</strong> (No bag code needed)`}
           <div style="font-size:0.68rem;opacity:0.85;margin-top:0.15rem;">📍 Exact porch address unlocks immediately after confirming.</div>`}
    </div>

    <div class="claim-modal-actions">
      ${hasEnough ? `
        <button type="button" class="submit-btn" style="width:100%;" ${canConfirm ? '' : 'disabled'} onclick="confirmClaimFromModal()">
          ${rescheduleTxId
        ? `📅 Send Updated Meetup Slot${selectedSlotIds.length > 1 ? 's' : ''}`
        : isScheduled
          ? `✅ Reserve ${escapeHtml(orderedQtyLabel)} &amp; Send ${selectedSlotIds.length || 1} Slot${selectedSlotIds.length > 1 ? 's' : ''} (${totals.totalCost} Seeds)`
          : `✅ Claim ${escapeHtml(orderedQtyLabel)} Now (${totals.totalCost} Seeds)`}
        </button>
      ` : ''}
      <button type="button" class="rating-skip-btn" onclick="closeClaimModal()">Cancel</button>
    </div>
  `;
}

async function confirmClaimFromModal() {
  if (!_claimModalState) return;
  syncClaimSpecialRequestDraft();
  const { listing, selectedBulks, isScheduled, upcomingSlots, selectedSlotIds, specialRequest, rescheduleTxId } = _claimModalState;

  if (isScheduled && upcomingSlots.length > 0 && selectedSlotIds.length === 0) {
    showAppToast('Please pick at least 1 preferred pickup time.', 'warn');
    return;
  }

  const chosenSlots = selectedSlotIds
    .map(id => upcomingSlots.find(s => s.slot_id === id))
    .filter(Boolean);

  closeClaimModal();

  if (rescheduleTxId) {
    await submitBuyerRescheduleSlots(rescheduleTxId, chosenSlots, specialRequest);
    return;
  }

  await claimListing(listing.ListingID, selectedBulks, {
    fulfillmentMode: isScheduled ? 'scheduled_meetup' : 'porch_instant',
    proposedSlots: chosenSlots,
    specialRequest: (specialRequest || '').trim()
  });
}

let activeListingDetailId = null;
let activeDetailLotQty = 1;
let activeDetailPhotoIdx = 0;
let activeFeedCategoryFilter = 'all';
let activeFeedRadiusMiles = parseInt(localStorage.getItem('myb_feed_radius_mi') || '10', 10);

function setFeedRadiusMiles(miles) {
  activeFeedRadiusMiles = miles;
  localStorage.setItem('myb_feed_radius_mi', String(miles));
  updateUI();
}

function setFeedCategoryFilter(cat) {
  activeFeedCategoryFilter = cat || 'all';
  updateUI();
}

async function openListingDetail(listingId) {
  activeListingDetailId = listingId;
  activeDetailLotQty = 1;
  activeDetailPhotoIdx = 0;
  await navigateTo('listing-detail');
}

function setDetailPhotoIndex(idx) {
  activeDetailPhotoIdx = Math.max(0, parseInt(idx, 10) || 0);
  if (activeListingDetailId) renderListingDetail(activeListingDetailId);
}

function stepDetailLotQty(delta, maxLots, tierLevel, minQty, uom, sellerId, ledgerSnapshot) {
  const next = Math.max(1, Math.min(maxLots, activeDetailLotQty + delta));
  activeDetailLotQty = next;
  const totals = calculateMoqOrderTotals(tierLevel, next);
  const totalQtyLabel = formatQtyUom(Math.round(minQty * next * 100) / 100, uom);

  const qtyValEl = document.getElementById('detail-lot-qty-val');
  const qtySubEl = document.getElementById('detail-lot-qty-sub');
  const breakdownEl = document.getElementById('detail-seed-breakdown');
  const stickyTotalEl = document.getElementById('detail-sticky-total');
  const stickyBtnEl = document.getElementById('detail-sticky-claim-btn');
  const policyEl = document.getElementById('detail-escrow-policy-pill');

  if (qtyValEl) qtyValEl.textContent = String(next);
  if (qtySubEl) qtySubEl.textContent = `${next} × ${formatQtyUom(minQty, uom)} = ${totalQtyLabel}`;
  if (breakdownEl) {
    breakdownEl.innerHTML = `
      <span>Total: <strong>${totals.totalCost} Seeds</strong></span>
      <span>Rate: <strong>${tierLevel} Seeds / ${escapeHtml(formatQtyUom(minQty, uom))}</strong></span>
    `;
  }
  if (stickyTotalEl) {
    stickyTotalEl.textContent = `${totalQtyLabel} · ${totals.totalCost} Seeds`;
  }
  if (stickyBtnEl) {
    const verb = stickyBtnEl.dataset.verb || 'Claim';
    stickyBtnEl.textContent = `${verb} · ${totals.totalCost} Seeds`;
  }
  if (policyEl) {
    const policy = shouldRequirePickupCode(sellerId, totals.totalCost, ledgerSnapshot || []);
    policyEl.innerHTML = policy.required
      ? `🔒 <strong>4-Digit Bag Code Required</strong> (${policy.reason === 'high_value' ? '15+ Seeds' : 'Multiple active pickups'})`
      : `⚡ <strong>1-Tap Standard Pickup</strong> (No bag code needed)`;
    policyEl.className = `detail-policy-pill ${policy.required ? 'requires-code' : 'standard'}`;
  }
}

function renderCategoryDetailsGridHTML(nl) {
  const details = nl.category_details || {};
  const rows = [];

  if (nl.category === 'produce') {
    const p = details.produce || {};
    const washLabels = { unwashed: 'Unwashed (rinse before eating)', rinsed: 'Rinsed & ready', unspecified: 'Not specified' };
    const packLabels = { pre_bagged: 'Pre-bagged for porch pickup', byo_bag: 'Bring your own bag/box' };
    rows.push({ icon: '🚿', label: 'Wash Status', value: washLabels[p.washed_status] || 'Not specified' });
    rows.push({ icon: '🛍️', label: 'Packaging', value: packLabels[p.packaging] || 'Pre-bagged' });
  } else if (nl.category === 'flowers') {
    const f = details.flowers || {};
    const fmtLabels = { bouquet_stems: 'Bouquet / Cut Stems', loose_blooms: 'Loose Blooms (garland / puja)', dried_bundle: 'Dried Bundle' };
    const hydLabels = { in_water_wrap: 'In water / damp stem wrap', loose_bag: 'Loose in paper bag', byo_container: 'Bring your own jar/vase' };
    rows.push({ icon: '💐', label: 'Bloom Format', value: fmtLabels[f.bloom_format] || 'Cut Stems' });
    rows.push({ icon: '💧', label: 'Hydration / Prep', value: hydLabels[f.hydration_prep] || 'Damp wrap' });
    if (f.edible_safe && nl.growing.chemical_free) {
      rows.push({ icon: '🍽️', label: 'Culinary Use', value: 'Edible · Chemical-Free' });
    }
    if (f.pet_safety_note) {
      rows.push({ icon: '🐾', label: 'Pet Safety', value: escapeHtml(f.pet_safety_note) });
    }
  } else if (nl.category === 'rooted_plant') {
    const rp = details.rooted_plant || {};
    rows.push({ icon: '🪴', label: 'Container / Pot', value: rp.pot_included === false ? 'Bare-root — bring your own pot/bag' : (rp.container_size ? `Pot included (${escapeHtml(rp.container_size)})` : 'Pot / starter cup included') });
    if (rp.approx_size) rows.push({ icon: '📏', label: 'Approx. Size', value: escapeHtml(rp.approx_size) });
    if (nl.readiness_state === 'rooted_bare_root' || rp.transplant_urgency === 'within_24h') {
      rows.push({ icon: '⏱️', label: 'Transplant Window', value: 'Plant within 24 hrs for best root health' });
    }
  } else if (nl.category === 'cutting') {
    const c = details.cutting || {};
    const medLabels = { water: 'Rooted in water', soil: 'Rooted in soil', moss: 'Rooted in sphagnum moss', fresh_snip: 'Fresh unrooted snip' };
    const packLabels = { damp_wrap: 'Wrapped in damp paper towel', jar: 'In water cup/jar', byo_bag: 'Bring a damp bag/container' };
    rows.push({ icon: '🌱', label: 'Rooting Medium', value: medLabels[c.propagation_medium] || (nl.readiness_state === 'rooted_cutting' ? 'Rooted' : 'Fresh snip') });
    if (c.node_count) rows.push({ icon: '🌿', label: 'Nodes', value: `${c.node_count} node${c.node_count > 1 ? 's' : ''}` });
    rows.push({ icon: '📦', label: 'Packaging', value: packLabels[c.packaging] || 'Damp wrap' });
  } else if (nl.category === 'seeds') {
    const s = details.seeds || {};
    rows.push({ icon: '📅', label: 'Harvest Year', value: s.harvest_year ? String(s.harvest_year) : '2026' });
    if (s.approx_count_per_lot) rows.push({ icon: '🌾', label: 'Est. Count / Lot', value: `~${s.approx_count_per_lot} seeds` });
    rows.push({ icon: '🧬', label: 'Seed Type', value: s.heirloom ? 'Heirloom / Open-pollinated' : 'Home-saved' });
  }

  if (rows.length === 0) return '';
  return `
    <div class="detail-attrs-grid">
      ${rows.map(r => `
        <div class="detail-attr-item">
          <div class="detail-attr-label">${r.icon} ${r.label}</div>
          <div class="detail-attr-val">${r.value}</div>
        </div>
      `).join('')}
    </div>
  `;
}

async function renderListingDetail(listingId) {
  const screen = document.getElementById('listing-detail-screen');
  if (!screen) return;

  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const activeUser = await getActiveUser();
  const rawListing = listings.find(l => l.ListingID === listingId);
  if (!rawListing) {
    screen.innerHTML = `
      <button class="pp-back-btn" onclick="navigateTo('feed')">← Back to Feed</button>
      <div class="empty-state">Listing not found.</div>
    `;
    return;
  }

  const lister = users.find(u => u.UserID === rawListing.ListerID);
  const nl = normalizeListing(rawListing, lister);
  const isOwnListing = nl.ListerID === activeUser.UserID;
  const catDef = LISTING_CATEGORIES[nl.category] || LISTING_CATEGORIES.produce;
  const readinessDef = READINESS_STATES[nl.readiness_state] || READINESS_STATES.picked_today;
  const remainingLots = getListingRemainingMoq(nl);
  const totalLots = nl.total_lots || 1;
  const maxLots = Math.max(1, remainingLots);
  if (activeDetailLotQty > maxLots) activeDetailLotQty = maxLots;

  const badgeClass = nl.Tier_Level === 15 ? 'tier-15' : nl.Tier_Level === 10 ? 'tier-10' : 'tier-5';

  // A. Gallery
  const hasRealPhotos = nl.photos && nl.photos.length > 0;
  const safePhotoIdx = hasRealPhotos ? Math.min(activeDetailPhotoIdx, nl.photos.length - 1) : 0;
  const activePhoto = hasRealPhotos ? nl.photos[safePhotoIdx] : null;
  const capturedLabel = activePhoto && activePhoto.captured_at
    ? `📷 Taken ${new Date(activePhoto.captured_at).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}`
    : '';

  const galleryMainHTML = hasRealPhotos
    ? `<img src="${escapeHtml(activePhoto.full_url || activePhoto.thumb_url)}" alt="${escapeHtml(nl.Title)}" class="detail-hero-img">`
    : `<div class="detail-hero-svg">${renderListingMediaHTML(nl, 'full')}</div>`;

  const galleryThumbsHTML = (hasRealPhotos && nl.photos.length > 1) ? `
    <div class="detail-photo-thumbs">
      ${nl.photos.map((p, i) => `
        <button type="button" class="detail-thumb-btn ${i === safePhotoIdx ? 'active' : ''}" onclick="setDetailPhotoIndex(${i})">
          <img src="${escapeHtml(p.thumb_url || p.full_url)}" alt="Photo ${i + 1}">
        </button>
      `).join('')}
    </div>` : '';

  // Proximity (Privacy-Safe: Zip/City ONLY — never Street_Address before escrow)
  const approxZip = nl.pickup.approx_zip || (lister ? (lister.Zip || '') : '');
  const approxCity = nl.pickup.approx_city || (lister ? (lister.City || '') : '');
  const buyerZip = activeUser.Zip || activeUser.zip || '';
  const approxDist = (buyerZip && approxZip)
    ? (buyerZip === approxZip ? '< 1 mi' : `~${Math.max(0.5, Math.round(getZipDistance(buyerZip, approxZip) * 10) / 10)} mi`)
    : '';
  const approxLocationLabel = [approxCity, approxZip].filter(Boolean).join(' ') || nl.pickup.neighborhood_zone || 'Local Zone';
  const safeMapsQ = encodeURIComponent(`${approxCity} ${lister && lister.State ? lister.State : 'CA'} ${approxZip}`.trim());

  // Totals & Escrow Policy
  const initialTotals = calculateMoqOrderTotals(nl.Tier_Level, activeDetailLotQty);
  const initialPolicy = lister ? shouldRequirePickupCode(lister.UserID, initialTotals.totalCost, ledger) : { required: false, reason: 'standard' };
  const totalAvailQtyLabel = formatQtyUom(Math.round(nl.min_qty * remainingLots * 100) / 100, nl.uom);
  const selectedQtyLabel = formatQtyUom(Math.round(nl.min_qty * activeDetailLotQty * 100) / 100, nl.uom);

  // Store ledger snapshot safely for stepper policy preview
  window._detailLedgerSnapshot = ledger;

  // Growing tags HTML
  const growingTagsHTML = (nl.growing.tags || [])
    .map(t => GROWING_TAGS[t] ? `<span class="detail-soft-chip">${escapeHtml(GROWING_TAGS[t])}</span>` : '')
    .join('');

  // Seller ratings & other active listings
  const sellerRatings = lister ? await getAllRatingsForUser(lister.UserID) : [];
  const otherListings = lister
    ? listings
      .map(x => normalizeListing(x, lister))
      .filter(x => x.ListerID === lister.UserID && x.ListingID !== nl.ListingID && x.Status === 'Available')
    : [];

  const moreFromSellerHTML = otherListings.length > 0 ? `
    <div class="detail-section">
      <div class="detail-section-title">More from ${escapeHtml(lister.Name.split(' ')[0])}</div>
      <div class="listing-rail">
        ${otherListings.map(ol => `
          <div class="listing-rail-card" style="cursor:pointer;" onclick="openListingDetail('${ol.ListingID}')">
            <div class="listing-rail-icon">${renderListingMediaHTML(ol, 'thumb')}</div>
            <div class="listing-rail-title">${escapeHtml(ol.Title)}</div>
            <div class="listing-rail-tier">${ol.Tier_Level} Seeds · ${escapeHtml(ol.MOQ_Unit)}</div>
          </div>
        `).join('')}
      </div>
    </div>` : '';

  // Sticky Footer Action Bar
  let stickyFooterHTML = '';
  if (nl.Status === 'Draft' && isOwnListing) {
    stickyFooterHTML = `
      <div class="detail-sticky-bar">
        <div class="detail-sticky-info">
          <div class="detail-sticky-label">Private Draft</div>
          <div class="detail-sticky-total">Not visible in feed yet</div>
        </div>
        <button class="claim-btn" style="flex:1;" onclick="loadDraftIntoForm('${nl.ListingID}')">✏️ Edit Draft</button>
        <button class="submit-btn" style="flex:1;padding:0.55rem;" onclick="publishDraftListing('${nl.ListingID}')">🚀 Publish</button>
      </div>`;
  } else if (nl.season_ended || nl.Status === 'Sold_Out') {
    const waitlisted = (nl.waitlist_emails || []).includes(activeUser.Email || activeUser.UserID);
    stickyFooterHTML = `
      <div class="detail-sticky-bar">
        <div class="detail-sticky-info">
          <div class="detail-sticky-label">🍂 Harvest Ended</div>
          <div class="detail-sticky-total">Picked clean for the season</div>
        </div>
        ${isOwnListing
        ? `<button class="claim-btn" disabled style="flex:1;">Season Closed</button>`
        : `<button class="claim-btn" style="flex:1;background:var(--accent-teal);color:#fff;" ${waitlisted ? 'disabled' : ''} onclick="joinNextSeasonWaitlist('${nl.ListingID}')">
              ${waitlisted ? '✓ On Next-Season Waitlist' : '🔔 Notify Next Season'}
            </button>`}
      </div>`;
  } else if (nl.Status === 'Available') {
    if (isOwnListing) {
      stickyFooterHTML = `
        <div class="detail-sticky-bar">
          <div class="detail-sticky-info">
            <div class="detail-sticky-label">Your Active Listing</div>
            <div class="detail-sticky-total">${remainingLots} of ${totalLots} lot${totalLots !== 1 ? 's' : ''} left</div>
          </div>
          <button class="claim-btn" style="padding:0.5rem 0.65rem;" onclick="openEditListing('${nl.ListingID}')">✏️ Edit</button>
          <button class="claim-btn" style="padding:0.5rem 0.65rem;background:rgba(244,162,97,0.18);color:var(--accent-yellow);border:1px solid rgba(244,162,97,0.35);" onclick="endListingHarvestSeason('${nl.ListingID}')" title="End season & auto-refund pending holds">🍂 Sold Out</button>
          <button class="detail-remove-btn" onclick="removeOwnListing('${nl.ListingID}')" title="Remove listing">🗑️</button>
        </div>`;
    } else if (nl.type === 'Need') {
      stickyFooterHTML = `
        <div class="detail-sticky-bar">
          <button class="inquire-btn detail-msg-btn" onclick="startInquiry('${nl.ListingID}')">💬 Ask</button>
          <button class="claim-btn" style="flex:1;" onclick="offerToNeed('${nl.ListingID}')">Make Offer</button>
        </div>`;
    } else {
      const isSchedDetail = nl.pickup.fulfillment_mode === 'scheduled_meetup';
      const ctaVerb = isSchedDetail ? 'Reserve' : 'Claim Now';
      stickyFooterHTML = `
        <div class="detail-sticky-bar">
          <button class="inquire-btn detail-msg-btn" onclick="startInquiry('${nl.ListingID}')">💬 Ask</button>
          <div class="detail-sticky-info">
            <div class="detail-sticky-label">${isSchedDetail ? 'Scheduled Meetup' : 'Instant Porch'}</div>
            <div class="detail-sticky-total" id="detail-sticky-total">${escapeHtml(selectedQtyLabel)} · ${initialTotals.totalCost} Seeds</div>
          </div>
          <button class="claim-btn detail-claim-cta" id="detail-sticky-claim-btn" data-verb="${ctaVerb}" onclick="openClaimModal('${nl.ListingID}', activeDetailLotQty, { lockBulks: true, directIfInstant: true })">
            ${ctaVerb} · ${initialTotals.totalCost} Seeds
          </button>
        </div>`;
    }
  } else if (nl.Status === 'In_Escrow') {
    const pendingTx = ledger.find(t => t.ListingID === nl.ListingID && (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval' || t.Status === 'Pending_Offer'));
    let escrowBtn = `<button class="claim-btn" disabled style="flex:1;">In Escrow</button>`;
    if (pendingTx) {
      if (pendingTx.Status === 'Pending_Offer' && isOwnListing) {
        escrowBtn = `<button class="claim-btn" style="flex:1;background:var(--accent-green);color:var(--bg-main);" onclick="acceptOffer('${pendingTx.TransactionID}')">Accept Offer</button>`;
      } else if (pendingTx.BuyerID === activeUser.UserID) {
        escrowBtn = `<button class="claim-btn" style="flex:1;background:var(--accent-yellow);color:var(--bg-main);" onclick="openActivePickup('${pendingTx.TransactionID}')">Open Meetup Plan</button>`;
      } else if (pendingTx.SellerID === activeUser.UserID) {
        escrowBtn = `<button class="claim-btn" style="flex:1;background:var(--accent-green);color:var(--bg-main);" onclick="openActivePickup('${pendingTx.TransactionID}')">${pendingTx.Status === 'Awaiting_Seller_Approval' ? 'Review Meetup Slots' : 'Manage Pickup'}</button>`;
      }
    }
    stickyFooterHTML = `<div class="detail-sticky-bar">${escrowBtn}</div>`;
  } else {
    stickyFooterHTML = `<div class="detail-sticky-bar"><button class="claim-btn" disabled style="flex:1;">${escapeHtml(nl.Status)}</button></div>`;
  }

  screen.innerHTML = `
    <div class="listing-detail-wrapper">
      <div class="detail-topbar">
        <button class="pp-back-btn" style="margin:0;" onclick="navigateTo('feed')">← Back</button>
        <span class="detail-cat-crumb">${catDef.icon} ${catDef.label}</span>
        <span class="badge-status ${nl.Status === 'Available' ? 'status-available' : nl.Status === 'Draft' ? 'status-pending' : nl.Status === 'In_Escrow' ? 'status-escrow' : 'status-completed'}">${escapeHtml(nl.Status)}</span>
      </div>

      <!-- A. Photo Gallery -->
      <div class="detail-hero-card">
        ${galleryMainHTML}
        ${nl.type !== 'Need' ? `
          <div class="tier-badge ${badgeClass}">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21h1.9l1-2.3A4.49 4.49 0 008 19c8 0 9-8 9-8-.9.4-2 .72-3 .8C18 9 17 8 17 8z"/></svg>
            ${nl.Tier_Level} Seeds · ${escapeHtml(nl.MOQ_Unit)}
          </div>` : `<div class="tier-badge tier-need">Need Request</div>`}
        ${hasRealPhotos ? `<div class="detail-photo-meta-bar"><span>${capturedLabel}</span><span>🔒 EXIF GPS stripped</span></div>` : ''}
      </div>
      ${galleryThumbsHTML}

      <!-- B. Core Title, Readiness & Quantity Stepper -->
      <div class="detail-header-block">
        <h2 class="detail-title">${escapeHtml(nl.Title)}</h2>
        ${nl.variety ? `<div class="detail-variety">Variety: <strong>${escapeHtml(nl.variety)}</strong></div>` : ''}
        <div class="listing-pill-row" style="margin-top:0.45rem;">
          <span class="readiness-pill cat-${nl.category}">${readinessDef.pill}</span>
          ${nl.growing.chemical_free ? `<span class="chemfree-pill">🌿 Chemical-Free</span>` : ''}
          ${nl.category === 'flowers' && nl.category_details?.flowers?.edible_safe && nl.growing.chemical_free ? `<span class="chemfree-pill">🍽️ Edible Safe</span>` : ''}
        </div>
        ${nl.type !== 'Need' ? `
          <div class="detail-stock-line">
            📦 Min order: <strong>${escapeHtml(nl.MOQ_Unit)}</strong> · <strong>${remainingLots}</strong> of ${totalLots} lot${totalLots !== 1 ? 's' : ''} left (${escapeHtml(totalAvailQtyLabel)} available)
          </div>` : ''}
      </div>

      ${nl.Status === 'Available' && nl.type !== 'Need' && !isOwnListing && maxLots > 1 ? `
      <div class="detail-section detail-qty-card">
        <div class="detail-section-title">Select Quantity (in ${escapeHtml(nl.MOQ_Unit)} lots)</div>
        <div class="detail-stepper-row">
          <div class="detail-stepper-controls">
            <button type="button" class="qty-step-btn" onclick="stepDetailLotQty(-1, ${maxLots}, ${nl.Tier_Level}, ${nl.min_qty}, '${nl.uom}', '${nl.ListerID}', window._detailLedgerSnapshot)">−</button>
            <span id="detail-lot-qty-val" class="detail-lot-val">${activeDetailLotQty}</span>
            <button type="button" class="qty-step-btn" onclick="stepDetailLotQty(1, ${maxLots}, ${nl.Tier_Level}, ${nl.min_qty}, '${nl.uom}', '${nl.ListerID}', window._detailLedgerSnapshot)">+</button>
          </div>
          <div id="detail-lot-qty-sub" class="detail-lot-sub">${activeDetailLotQty} × ${escapeHtml(nl.MOQ_Unit)} = ${escapeHtml(selectedQtyLabel)}</div>
        </div>
        <div class="detail-seed-breakdown" id="detail-seed-breakdown">
          <span>Total: <strong>${initialTotals.totalCost} Seeds</strong></span>
          <span>Rate: <strong>${nl.Tier_Level} Seeds / ${escapeHtml(nl.MOQ_Unit)}</strong></span>
        </div>
      </div>` : ''}

      <!-- C. Growing Practice & Category-Adaptive Details -->
      <div class="detail-section">
        <div class="detail-section-title">Growing & Item Details</div>
        <div class="detail-growing-banner ${nl.growing.chemical_free ? 'is-clean' : ''}">
          ${nl.growing.chemical_free
      ? `🌿 <strong>Chemical-Free / No Synthetic Pesticides</strong> <span class="detail-source-tag">${nl.growing.chemical_free_source === 'seller_profile_default' ? 'Garden Profile' : 'Seller Confirmed'}</span>`
      : `ℹ️ <strong>Growing method:</strong> Not specified as chemical-free`}
        </div>
        ${growingTagsHTML ? `<div class="detail-soft-chips">${growingTagsHTML}</div>` : ''}
        ${nl.growing.notes ? `<p class="detail-muted-note">"${escapeHtml(nl.growing.notes)}"</p>` : ''}
        ${renderCategoryDetailsGridHTML(nl)}
        ${nl.care_or_use_tip ? `
          <div class="detail-tip-box">
            <strong>💡 Care / Kitchen Tip:</strong> ${escapeHtml(nl.care_or_use_tip)}
          </div>` : ''}
      </div>

      <!-- D. Description -->
      ${nl.description ? `
      <div class="detail-section">
        <div class="detail-section-title">About This Listing</div>
        <p class="detail-description">${escapeHtml(nl.description)}</p>
      </div>` : ''}

      <!-- E. Privacy-Preserving Pickup & Escrow Preview -->
      <div class="detail-section">
        <div class="detail-section-title">Meetup Mode &amp; Address Privacy</div>
        <div class="detail-pickup-row">
          <div>
            <div style="font-weight:600;font-size:0.82rem;">📍 ${escapeHtml(nl.pickup.approx_landmark ? `${nl.pickup.approx_landmark} · ${approxLocationLabel}` : approxLocationLabel)} ${approxDist ? `· ${approxDist}` : ''} · Pickup Only</div>
            <div style="font-size:0.72rem;color:var(--accent-yellow);margin-top:0.2rem;">
              ${nl.pickup.fulfillment_mode === 'scheduled_meetup'
      ? '🔒 Exact pickup address unlocks automatically 2 hours before approved meetup'
      : '🔒 Exact porch address unlocks immediately after claiming'}
            </div>
          </div>
          ${safeMapsQ ? `<a href="https://maps.google.com/?q=${safeMapsQ}" target="_blank" rel="noopener" class="detail-map-chip">Approx. Area →</a>` : ''}
        </div>
        <div class="detail-attrs-grid" style="margin-top:0.55rem;">
          <div class="detail-attr-item">
            <div class="detail-attr-label">📦 Fulfillment</div>
            <div class="detail-attr-val">${escapeHtml(FULFILLMENT_MODE_LABELS[nl.pickup.fulfillment_mode] || 'Instant Porch Drop')}</div>
          </div>
          <div class="detail-attr-item">
            <div class="detail-attr-label">🗓️ Baseline Availability</div>
            <div class="detail-attr-val">${escapeHtml(nl.pickup.fulfillment_mode === 'scheduled_meetup' && lister ? formatAvailabilitySummary(lister) : (nl.pickup.pickup_window_label || 'Anytime (Porch Drop)'))}</div>
          </div>
        </div>
        <div id="detail-escrow-policy-pill" class="detail-policy-pill ${initialPolicy.required ? 'requires-code' : 'standard'}">
          ${initialPolicy.required
      ? `🔒 <strong>4-Digit Bag Code Required</strong> (${initialPolicy.reason === 'high_value' ? '15+ Seeds' : 'Multiple active pickups'})`
      : `⚡ <strong>1-Tap Standard Pickup</strong> (No bag code needed)`}
        </div>
        ${nl.pickup.public_prep_notes ? `
          <div class="detail-prep-note">📝 <strong>Prep note:</strong> ${escapeHtml(nl.pickup.public_prep_notes)}</div>` : ''}
      </div>

      <!-- F. Neighbor Trust Card -->
      ${lister ? `
      <div class="detail-section detail-seller-card" onclick="navigateToPublicProfile('${lister.UserID}')">
        <div class="detail-seller-avatar">${escapeHtml(lister.Name.split(' ').map(n => n[0]).join(''))}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
            <strong style="font-size:0.88rem;">${escapeHtml(lister.Name)}</strong>
            ${renderBadgeHTML(lister, true)}
          </div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.2rem;">
            ${hasNumericRating(lister.average_rating) ? `★ ${lister.average_rating.toFixed(1)}` : '★ NA'}
            · 📦 ${lister.completed_pickups_count || 0} pickups
            ${sellerRatings.length > 0 ? `· ${sellerRatings.length} review${sellerRatings.length !== 1 ? 's' : ''}` : ''}
          </div>
        </div>
        <span style="font-size:0.75rem;color:var(--accent-green);font-weight:600;">Profile →</span>
      </div>` : ''}

      ${moreFromSellerHTML}

      ${!isOwnListing && lister ? `
      <div style="text-align:center;margin:0.5rem 0 1rem;">
        <button type="button" class="detail-report-link" onclick="openReportModal('${lister.UserID}', '${escapeHtml(lister.Name)}')">
          🚩 Report this listing or neighbor
        </button>
      </div>` : ''}

      ${stickyFooterHTML}
    </div>
  `;
}

async function navigateTo(screenName) {
  currentScreen = screenName;
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.screen === screenName);
  });
  document.querySelectorAll('.app-screen').forEach(screen => {
    screen.classList.toggle('active', screen.id === `${screenName}-screen`);
  });

  if (screenName === 'messages') {
    setupConversationsListener();
    renderMessagesEmailInbox(activeMessagesSubTab === 'emails');
  } else if (screenName === 'verify-identity') {
    // Initialize the verification screen at the right step for the active user
    const user = await getActiveUser();
    if (getVerificationTier(user) === 'full') {
      // Already fully verified — redirect back to profile
      await navigateTo('profile');
      return;
    } else if (!user.email_verified) {
      renderVerifyScreen_EmailEntry();
    } else if (!user.phone_verified) {
      renderVerifyScreen_PhoneEntry();
    } else if (user.address_verification_status === 'pending_mail') {
      renderVerifyScreen_MailPending();
    } else {
      renderVerifyScreen_MethodChoice();
    }
    return; // skip updateUI for verify-identity — screens manage their own content
  } else if (screenName !== 'chat') {
    activeChatId = null;
    if (messagesUnsubscribe) {
      messagesUnsubscribe();
      messagesUnsubscribe = null;
    }
  }

  if (screenName === 'public-profile' && pendingPublicProfileUserId) {
    await renderPublicProfile(pendingPublicProfileUserId);
    return;
  }

  if (screenName === 'listing-detail' && activeListingDetailId) {
    await renderListingDetail(activeListingDetailId);
    return;
  }

  if (screenName === 'list-item') {
    await syncListFormWithActiveUser();
  }

  await updateUI();
}

async function computeUserAvailableSeeds(userId) {
  const ledger = await getLedger();
  const users = await getUsers();
  const user = users.find(u => u.UserID === userId);
  let received = 0;
  let spent = 0;

  ledger.forEach(entry => {
    if (entry.Type === 'Quality_Refund') {
      if (entry.Status === 'Success' && entry.BuyerID === userId) {
        received += entry.Token_Amount || 0;
      }
      if (entry.Status === 'Success' && entry.SellerID === userId) {
        spent += entry.Token_Amount || 0;
      }
      return;
    }
    if (entry.Status === 'Success' && entry.SellerID === userId && entry.BuyerID !== 'system') {
      received += entry.Token_Amount - (entry.Burn_Amount || 0);
    }
    if ((entry.Status === 'Success' || entry.Status === 'Pending_Pickup' || entry.Status === 'Awaiting_Seller_Approval') && entry.BuyerID === userId) {
      spent += entry.Token_Amount;
    }
    if (entry.Status === 'Success' && entry.BuyerID === 'system' && entry.SellerID === userId) {
      received += entry.Token_Amount;
    }
  });

  const staticEarned = user ? (user.Seed_Balance_Earned || 0) : 0;
  const staticPurchased = user ? (user.Seed_Balance_Purchased || 0) : 0;
  const net = staticEarned + staticPurchased + received - spent;
  return net < 0 ? 0 : net;
}

function calculateBurn(tierCost) {
  if (tierCost === 5) return 1;
  if (tierCost === 10) return 1;
  if (tierCost === 15) return 2;
  if (tierCost === 30) return 2;
  return 0;
}

async function renderWalletLedger(userId) {
  const ledger = await getLedger();
  const listings = await getListings();
  const userTransactions = ledger.filter(tx => tx.BuyerID === userId || tx.SellerID === userId);
  let html = '';
  if (userTransactions.length === 0) {
    html = '<div class="empty-state">No transaction history yet.</div>';
  } else {
    html = `<table class="ledger-table"><thead><tr>
      <th>Item</th><th>Role</th><th>Seeds</th><th>Status</th>
    </tr></thead><tbody>`;
    userTransactions.forEach(tx => {
      const listing = listings.find(l => l.ListingID === tx.ListingID) || {};
      const isBuyer = tx.BuyerID === userId;
      const isStripe = tx.BuyerID === 'system';
      const isQualityRefund = tx.Type === 'Quality_Refund';
      const isCancelled = tx.Status === 'Cancelled';

      let role = isStripe ? 'Purchased' : isBuyer ? 'Spent' : 'Earned';
      let seedsDisplay = isStripe ? `+${tx.Token_Amount}` : isBuyer ? `-${tx.Token_Amount}` : `+${tx.Token_Amount - (tx.Burn_Amount || 0)}`;
      let seedColor = isBuyer && !isStripe ? 'var(--accent-terracotta)' : 'var(--accent-green)';

      if (isQualityRefund) {
        role = isBuyer ? 'Quality Refund' : 'Refund Sent';
        seedsDisplay = isBuyer ? `+${tx.Token_Amount}` : `-${tx.Token_Amount}`;
        seedColor = isBuyer ? 'var(--accent-green)' : 'var(--accent-terracotta)';
      } else if (isCancelled) {
        role = isBuyer ? 'Escrow Refund' : 'Cancelled';
        seedsDisplay = '0';
        seedColor = 'var(--text-muted)';
      }

      const sellerBurnNote = (!isBuyer && !isStripe && !isQualityRefund && !isCancelled && tx.Burn_Amount > 0)
        ? `<div class="wallet-burn-sub">-${tx.Burn_Amount} burn</div>`
        : '';

      const completedAgoMs = tx.Completed_At ? (Date.now() - new Date(tx.Completed_At).getTime()) : 0;
      const canClaimQuality = isBuyer && !isStripe && !isQualityRefund && tx.Status === 'Success' && !tx.Quality_Claim && completedAgoMs <= 24 * 3600 * 1000;
      const qualityAction = canClaimQuality
        ? `<button type="button" class="ics-mini-link" style="margin-left:0.35rem;" onclick="openQualityClaimFromWallet('${tx.TransactionID}')" title="Report 24h post-pickup quality issue">🍋 Issue?</button>`
        : (tx.Quality_Claim ? `<span style="font-size:0.65rem;color:var(--accent-yellow);margin-left:0.3rem;">(${tx.Quality_Claim.status === 'refunded' ? `+${tx.Quality_Claim.refund_seeds} refunded` : 'claim sent'})</span>` : '');

      const statusBadgeClass = tx.Status === 'Success'
        ? 'status-success'
        : tx.Status === 'Cancelled'
          ? 'status-completed'
          : 'status-pending';

      html += `<tr>
        <td>${escapeHtml(listing.Title || (isStripe ? 'Seed Top-Up' : '—'))}${qualityAction}</td>
        <td>${role}</td>
        <td style="font-weight:600; color:${seedColor}">${seedsDisplay}${sellerBurnNote}</td>
        <td><span class="badge-status ${statusBadgeClass}">${escapeHtml(tx.Status.replace(/_/g, ' '))}</span></td>
      </tr>`;
    });
    html += `</tbody></table>`;
  }
  const container = document.getElementById('wallet-ledger-container');
  if (container) container.innerHTML = html;
}

async function openQualityClaimFromWallet(txId) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) return;
  const listing = listings.find(l => l.ListingID === tx.ListingID);
  showRatingModal(tx, users, listing, null, true);
}

function toggleWalletLedger() {
  const container = document.getElementById('wallet-ledger-container');
  const btn = document.querySelector('.toggle-ledger-btn');
  if (!container) return;
  const isHidden = container.style.display === 'none' || !container.style.display;
  container.style.display = isHidden ? 'block' : 'none';
  if (btn) btn.textContent = isHidden ? 'Hide History' : 'Show History';
}

function getListingRemainingMoq(listing) {
  if (!listing) return 0;
  if (typeof listing.remaining_lots === 'number') return Math.max(0, listing.remaining_lots);
  if (typeof listing.Remaining_MOQ === 'number') return Math.max(0, listing.Remaining_MOQ);
  return listing.Status === 'Available' ? 1 : 0;
}

function calculateMoqOrderTotals(tierPerMoq, moqCount = 1) {
  const count = Math.max(1, parseInt(moqCount, 10) || 1);
  const unitBurn = calculateBurn(tierPerMoq);
  const totalCost = tierPerMoq * count;
  const totalBurn = unitBurn * count;
  return {
    moqCount: count,
    unitCost: tierPerMoq,
    unitBurn,
    totalCost,
    totalBurn,
    netToSeller: totalCost - totalBurn
  };
}

function shouldRequirePickupCode(sellerId, totalCost, ledger, excludeTxId = null, buyerId = null, handoffMode = null) {
  if (handoffMode === 'curbside_walkout' || handoffMode === 'pick_together') {
    return { required: false, reason: 'live_handoff' };
  }
  if (totalCost >= 15) {
    return { required: true, reason: 'high_value' };
  }
  const activeSellerPickups = (ledger || []).filter(
    t => t.SellerID === sellerId &&
      (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval') &&
      t.TransactionID !== excludeTxId &&
      (!buyerId || t.BuyerID !== buyerId)
  );
  if (activeSellerPickups.length >= 1) {
    return { required: true, reason: 'multi_order' };
  }
  return { required: false, reason: 'standard' };
}

async function claimListing(listingId, requestedMoq = null, meetupOpts = null) {
  return withIdempotencyLock(`claim:${listingId}`, async () => _claimListingImpl(listingId, requestedMoq, meetupOpts));
}

async function _claimListingImpl(listingId, requestedMoq = null, meetupOpts = null) {
  const users = await getUsers();
  const listings = await getListings();
  const ledger = await getLedger();

  const buyer = await getActiveUser();
  if (!requireVerificationForAction(buyer, 'claim', () => openClaimModal(listingId, requestedMoq || 1, meetupOpts || {}))) {
    return null;
  }
  const listing = listings.find(l => l.ListingID === listingId);

  const remainingMoq = getListingRemainingMoq(listing);
  if (!listing || listing.Status !== 'Available' || listing.season_ended || remainingMoq <= 0) {
    showAppToast('This listing is no longer available.', 'warn');
    return null;
  }

  const seller = users.find(u => u.UserID === listing.ListerID);
  if (!seller) {
    showAppToast('Could not find seller information.', 'warn');
    return null;
  }

  if (buyer.UserID === seller.UserID) {
    showAppToast("You can't claim your own listing.", 'warn');
    return null;
  }

  const sellerBlocked = Array.isArray(seller.blocked_user_ids) && seller.blocked_user_ids.includes(buyer.UserID);
  const buyerBlocked = Array.isArray(buyer.blocked_user_ids) && buyer.blocked_user_ids.includes(seller.UserID);
  if (sellerBlocked || buyerBlocked) {
    showAppToast('Unable to claim from this neighbor due to a safety block.', 'warn');
    return null;
  }

  const nl = normalizeListing(listing, seller);
  let moqCount = requestedMoq;
  if (moqCount === null) {
    const qtyEl = document.getElementById(`claim-moq-${listingId}`);
    moqCount = qtyEl ? parseInt(qtyEl.value, 10) : 1;
  }
  if (!Number.isInteger(moqCount) || moqCount < 1 || moqCount > remainingMoq) {
    showAppToast(`Please choose between 1 and ${remainingMoq} lot${remainingMoq !== 1 ? 's' : ''}.`, 'warn');
    return null;
  }

  const totals = calculateMoqOrderTotals(nl.Tier_Level, moqCount);
  if (getVerificationTier(buyer) !== 'full' && totals.totalCost > VERIFICATION_CONFIG.REFERRED_CLAIM_SEED_CAP) {
    showAppToast(`Orders over ${VERIFICATION_CONFIG.REFERRED_CLAIM_SEED_CAP} Seeds require Verified Neighbor (ID or 15-day Mail).`, 'warn');
    navigateTo('verify-identity');
    return null;
  }
  const totalBuyerSeeds = await computeUserAvailableSeeds(buyer.UserID);

  if (totalBuyerSeeds < totals.totalCost) {
    await openClaimModal(listingId, moqCount);
    return null;
  }

  const fulfillmentMode = (meetupOpts && meetupOpts.fulfillmentMode)
    ? meetupOpts.fulfillmentMode
    : (nl.pickup.fulfillment_mode || 'porch_instant');
  const handoffMode = nl.pickup.pickup_mode || (fulfillmentMode === 'scheduled_meetup' ? 'porch_window' : 'porch_async');
  const policy = shouldRequirePickupCode(seller.UserID, totals.totalCost, ledger, null, buyer.UserID, handoffMode);
  const verificationCode = policy.required
    ? Math.floor(1000 + Math.random() * 9000).toString()
    : '';

  const proposedSlots = (meetupOpts && Array.isArray(meetupOpts.proposedSlots)) ? meetupOpts.proposedSlots : [];
  const specialRequest = (meetupOpts && meetupOpts.specialRequest) ? meetupOpts.specialRequest : '';
  const totalQty = Math.round(nl.min_qty * totals.moqCount * 100) / 100;
  const nowIso = new Date().toISOString();

  // Optional Seller Auto-Approve for small standard scheduled orders (<=2 lots, no special request)
  // Checks for slot collisions on curbside/meet-at-door orders and falls back to backup slots if taken
  let canAutoApprove = fulfillmentMode === 'scheduled_meetup' &&
    Boolean(seller.auto_approve_small_orders) &&
    totals.moqCount <= 2 &&
    !specialRequest &&
    proposedSlots.length > 0;

  let initialStatus = fulfillmentMode === 'scheduled_meetup' ? 'Awaiting_Seller_Approval' : 'Pending_Pickup';
  let confirmedSlot = null;
  let addressUnlockAt = null;
  let requiresDayOfCheckin = false;
  let buyerDayOfCheckedIn = true;
  const emailsSent = [];

  if (canAutoApprove) {
    const takenStarts = new Set(
      ledger
        .filter(t => t.SellerID === seller.UserID && t.Status === 'Pending_Pickup' && t.Confirmed_Slot && t.Confirmed_Slot.start_iso)
        .map(t => t.Confirmed_Slot.start_iso)
    );
    const isSingleSlotHandoff = seller.pickup_mode === 'meet_at_door' || handoffMode === 'curbside_walkout';
    const freeSlot = isSingleSlotHandoff
      ? proposedSlots.find(s => !takenStarts.has(s.start_iso))
      : proposedSlots[0];
    if (freeSlot) {
      initialStatus = 'Pending_Pickup';
      confirmedSlot = freeSlot;
      const startMs = new Date(confirmedSlot.start_iso).getTime();
      addressUnlockAt = new Date(startMs - 2 * 3600 * 1000).toISOString();
      requiresDayOfCheckin = (startMs - Date.now()) > 24 * 3600 * 1000;
      buyerDayOfCheckedIn = !requiresDayOfCheckin;
    } else {
      canAutoApprove = false;
    }
  }

  const tx = {
    TransactionID: generateUUID(),
    ListingID: listing.ListingID,
    BuyerID: buyer.UserID,
    SellerID: seller.UserID,
    Fulfillment_Mode: fulfillmentMode,
    Handoff_Mode: handoffMode,
    MeetupLocation: resolveMeetupAddress(null, nl, seller),
    Grandfathered_Tier_Level: nl.Tier_Level,
    MOQ_Count: totals.moqCount,
    Reserved_MOQ_Count: totals.moqCount,
    MOQ_Unit: nl.MOQ_Unit,
    min_qty: nl.min_qty,
    uom: nl.uom,
    total_qty: totalQty,
    Reserved_Qty: totalQty,
    Reserved_Token_Amount: totals.totalCost,
    Token_Amount: totals.totalCost,
    Burn_Amount: totals.totalBurn,
    Requires_Code: policy.required,
    Verification_Reason: policy.reason,
    Verification_Code: verificationCode,
    Buyer_Special_Request: specialRequest,
    Proposed_Slots: proposedSlots,
    Confirmed_Slot: confirmedSlot,
    Seller_Approval_Note: canAutoApprove ? 'Auto-approved from seller availability calendar' : '',
    Approved_At: canAutoApprove ? nowIso : null,
    Requires_DayOf_Checkin: requiresDayOfCheckin,
    Buyer_DayOf_Checked_In: buyerDayOfCheckedIn,
    Address_Unlock_At: addressUnlockAt,
    Address_Unlocked_Override: false,
    Buyer_Eta_Status: null,
    Buyer_Vehicle_Note: buyer.default_vehicle_note || '',
    Emails_Sent: emailsSent,
    Porch_Ready: fulfillmentMode === 'porch_instant',
    Porch_Photo_Data: null,
    Seller_Packed_Qty: null,
    Seller_Included_Extra: false,
    Actual_Qty: null,
    Actual_UOM: nl.uom,
    Adjustment_Delta_Seeds: 0,
    Adjustment_Reason: null,
    Quality_Claim: null,
    created_at: nowIso,
    Status: initialStatus
  };

  const newRemaining = remainingMoq - totals.moqCount;
  listing.Remaining_MOQ = newRemaining;
  listing.remaining_lots = newRemaining;
  if (typeof listing.Total_MOQ_Available !== 'number') {
    listing.Total_MOQ_Available = remainingMoq;
  }
  if (typeof listing.total_lots !== 'number') {
    listing.total_lots = listing.Total_MOQ_Available;
  }
  listing.Status = newRemaining > 0 ? 'Available' : 'In_Escrow';

  // Atomic transaction: verify fresh Remaining_MOQ >= moqCount before committing ledger + listing
  if (db && typeof db.runTransaction === 'function') {
    const listingRef = db.collection('listings').doc(listing.ListingID);
    const txRef = db.collection('ledger').doc(tx.TransactionID);
    await db.runTransaction(async (t) => {
      const snap = await t.get(listingRef);
      const fresh = snap.exists ? snap.data() : listing;
      const freshRem = getListingRemainingMoq(fresh);
      if (freshRem < totals.moqCount || fresh.Status !== 'Available') {
        throw new Error('Listing inventory changed concurrently. Please refresh and try again.');
      }
      t.set(listingRef, listing);
      t.set(txRef, tx);
    });
    // Sync localStorage ledger cache
    ledger.push(tx);
    localStorage.setItem('ledger', JSON.stringify(ledger));
  } else {
    ledger.push(tx);
    await saveLedger(ledger);
    await saveListings(listings);
  }

  if (fulfillmentMode === 'porch_instant') {
    await scheduleEscrowTimers(tx.TransactionID);
    dispatchAppEmail({
      toUser: seller,
      type: 'instant_claim',
      txId: tx.TransactionID,
      subject: `⚡ Instant Porch Claim: ${nl.Title} (${formatQtyUom(totalQty, nl.uom)})`,
      body: `${buyer.Name} claimed ${formatQtyUom(totalQty, nl.uom)} of ${nl.Title} (${totals.totalCost} Seeds locked in escrow).`
    });
    showAppToast(`Claimed ${formatQtyUom(totalQty, nl.uom)}! Porch pickup address unlocked.`, 'success');
  } else if (canAutoApprove) {
    dispatchAppEmail({
      toUser: buyer,
      type: 'meetup_approved',
      txId: tx.TransactionID,
      subject: `✅ Meetup Auto-Approved: ${nl.Title} · ${confirmedSlot.label}`,
      body: `Confirmed with ${seller.Name} for ${confirmedSlot.label}. Exact pickup address will unlock automatically 2 hours before your meetup.`
    });
    tx.Emails_Sent.push('approved_confirm');
    await saveLedger(ledger);
    showAppToast(`Meetup auto-confirmed for ${confirmedSlot.label}!`, 'success');
  } else {
    dispatchAppEmail({
      toUser: seller,
      type: 'proposal_received',
      txId: tx.TransactionID,
      subject: `🗓️ New Meetup Request: ${buyer.Name} · ${nl.Title} (${formatQtyUom(totalQty, nl.uom)})`,
      body: `${buyer.Name} reserved ${formatQtyUom(totalQty, nl.uom)} (${totals.totalCost} Seeds in escrow) and proposed ${proposedSlots.length} pickup time(s)${specialRequest ? ` — Note: "${specialRequest}"` : ''}. Review & approve 1 slot in your Pickup tab.`
    });
    showAppToast(`Meetup request sent to ${seller.Name.split(' ')[0]}! (${totals.totalCost} Seeds held in escrow)`, 'success');
  }

  activeVerificationTxId = tx.TransactionID;
  await updateUI();
  await navigateTo('verification');
  return tx;
}

// New function: Offer to fulfill a need listing
async function offerToNeed(listingId) {
  const users = await getUsers();
  const listings = await getListings();
  const ledger = await getLedger();

  const buyerIdx = parseInt(localStorage.getItem('activeUserIdx') || '1');
  const buyer = users[buyerIdx];
  const listing = listings.find(l => l.ListingID === listingId);

  if (!listing || listing.Status !== 'Available' || listing.type !== 'Need') {
    alert("This need is no longer available.");
    return;
  }

  const seller = users.find(u => u.UserID === listing.ListerID);
  if (!seller) {
    alert("Could not find the lister.");
    return;
  }

  if (buyer.UserID === seller.UserID) {
    alert("You can't offer to fulfill your own need.");
    return;
  }

  // No seed cost for offering (could be extended later)
  const tx = {
    TransactionID: generateUUID(),
    ListingID: listing.ListingID,
    BuyerID: buyer.UserID, // the offerer
    SellerID: seller.UserID, // the original lister who needs the item
    Token_Amount: 0,
    Burn_Amount: 0,
    Verification_Code: '',
    Status: 'Pending_Offer',
    MeetupLocation: '',
    MeetupNotes: ''
  };

  ledger.push(tx);
  await saveLedger(ledger);

  // Mark listing as pending offer
  listing.Status = 'In_Escrow';
  await saveListings(listings);

  await updateUI();
  alert('✅ Offer sent! Awaiting the lister to accept.');
}

// New function: Seller accepts an offer
async function acceptOffer(txId) {
  const users = await getUsers();
  const listings = await getListings();
  const ledger = await getLedger();

  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx || tx.Status !== 'Pending_Offer') {
    alert('No pending offer found.');
    return;
  }

  const seller = users.find(u => u.UserID === tx.SellerID);
  const buyer = users.find(u => u.UserID === tx.BuyerID);

  // Set meetup location to seller's address (option 2: location-first suggestion)
  tx.MeetupLocation = formatAddress(seller);
  tx.Status = 'Pending_Pickup';

  // Update listing status to In_Escrow (already set)
  await saveLedger(ledger);
  await updateUI();

  // Navigate both parties to verification screen (buyer will see meetup location)
  activeVerificationTxId = tx.TransactionID;
  await navigateTo('verification');
}

function isCodeRequiredForTx(tx) {
  if (!tx) return false;
  if (typeof tx.Requires_Code === 'boolean') return tx.Requires_Code;
  return Boolean(tx.Verification_Code);
}

// ── In-App Toast, Email Reminder Service & .ics Calendar Helper ──────────────
const APP_EMAILS_STORAGE_KEY = 'myb_emails_v1';

function showAppToast(message, variant = 'info') {
  console.log(`[Toast:${variant}] ${message}`);
  if (typeof document === 'undefined') return;
  let host = document.getElementById('app-toast-container');
  if (!host) {
    const phoneScreen = document.querySelector('.phone-screen') || document.body;
    host = document.createElement('div');
    host.id = 'app-toast-container';
    host.className = 'app-toast-container';
    phoneScreen.appendChild(host);
  }
  const el = document.createElement('div');
  el.className = `app-toast toast-${variant}`;
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.remove(), 280);
  }, 3400);
}

function getAppEmails() {
  try {
    return JSON.parse(localStorage.getItem(APP_EMAILS_STORAGE_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveAppEmails(arr) {
  try {
    localStorage.setItem(APP_EMAILS_STORAGE_KEY, JSON.stringify(arr.slice(0, 80)));
  } catch (e) { }
}

function dispatchAppEmail({ toUser, type, txId = null, subject, body }) {
  if (!toUser) return null;
  const emails = getAppEmails();
  const entry = {
    id: generateUUID(),
    toUserId: toUser.UserID,
    toName: toUser.Name,
    toEmail: toUser.Email || `${(toUser.Name || 'user').toLowerCase().split(' ')[0]}@gardengate.local`,
    type: type || 'notification',
    txId,
    subject,
    body,
    read: false,
    sentAt: new Date().toISOString()
  };
  emails.unshift(entry);
  saveAppEmails(emails);
  syncInboxBadgeDOM(toUser.UserID);
  return entry;
}

let activeMessagesSubTab = 'chats';
let lastUnreadChatCount = 0;

function syncMessagesNavBadge(unreadChats, unreadEmails) {
  if (typeof document === 'undefined') return;
  const badge = document.getElementById('nav-unread-badge');
  if (!badge) return;
  const total = (Number(unreadChats) || 0) + (Number(unreadEmails) || 0);
  if (total > 0) {
    badge.innerText = total > 9 ? '9+' : String(total);
    badge.style.display = 'flex';
    badge.className = 'badge-unread-dot';
    badge.style.width = '14px';
    badge.style.height = '14px';
    badge.style.borderRadius = '50%';
    badge.style.backgroundColor = 'var(--accent-terracotta)';
    badge.style.color = '#fff';
    badge.style.fontSize = '8px';
    badge.style.fontWeight = 'bold';
    badge.style.alignItems = 'center';
    badge.style.justifyContent = 'center';
  } else {
    badge.style.display = 'none';
  }
}

async function syncInboxBadgeDOM() {
  if (typeof document === 'undefined') return;
  const activeUser = await getActiveUser();
  if (!activeUser) return;
  const emails = getAppEmails();
  const unread = emails.filter(e => e.toUserId === activeUser.UserID && !e.read).length;
  const badgeEl = document.getElementById('app-inbox-badge');
  if (badgeEl) {
    if (unread > 0) {
      badgeEl.textContent = unread > 9 ? '9+' : String(unread);
      badgeEl.style.display = 'inline-flex';
    } else {
      badgeEl.style.display = 'none';
    }
  }
  const tabBadge = document.getElementById('msg-emails-tab-badge');
  if (tabBadge) {
    if (unread > 0) {
      tabBadge.textContent = unread > 9 ? '9+' : String(unread);
      tabBadge.style.display = 'inline-flex';
    } else {
      tabBadge.style.display = 'none';
    }
  }
  syncMessagesNavBadge(lastUnreadChatCount, unread);
}

async function renderMessagesEmailInbox(markAsRead = false) {
  if (typeof document === 'undefined') return;
  const panel = document.getElementById('messages-emails-panel');
  if (!panel) return;
  const activeUser = await getActiveUser();
  if (!activeUser) return;
  const emails = getAppEmails();
  let changed = false;
  const myEmails = emails.filter(e => e.toUserId === activeUser.UserID);
  if (markAsRead) {
    emails.forEach(e => {
      if (e.toUserId === activeUser.UserID && !e.read) {
        e.read = true;
        changed = true;
      }
    });
    if (changed) saveAppEmails(emails);
    await syncInboxBadgeDOM();
  }
  if (myEmails.length === 0) {
    panel.innerHTML = `<div class="empty-state" style="padding:1.5rem;">No meetup or reminder emails yet for <strong>${escapeHtml(activeUser.Email || activeUser.Name)}</strong>.</div>`;
    return;
  }
  panel.innerHTML = `
    <div class="inbox-account-line">Inbox for <strong>${escapeHtml(activeUser.Email || activeUser.Name)}</strong></div>
    <div class="inbox-list">
      ${myEmails.slice(0, 20).map(e => `
        <div class="inbox-item-card">
          <div class="inbox-item-top">
            <span class="inbox-type-tag">${escapeHtml(e.type.replace(/_/g, ' '))}</span>
            <span class="inbox-time">${new Date(e.sentAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
          </div>
          <div class="inbox-subject">${escapeHtml(e.subject)}</div>
          <div class="inbox-body">${escapeHtml(e.body)}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function switchMessagesSubTab(tab) {
  activeMessagesSubTab = tab === 'emails' ? 'emails' : 'chats';
  const chatsBtn = document.getElementById('msg-tab-chats');
  const emailsBtn = document.getElementById('msg-tab-emails');
  const chatsPanel = document.getElementById('conversations-list');
  const emailsPanel = document.getElementById('messages-emails-panel');
  if (chatsBtn) {
    chatsBtn.classList.toggle('active', activeMessagesSubTab === 'chats');
    chatsBtn.setAttribute('aria-selected', String(activeMessagesSubTab === 'chats'));
  }
  if (emailsBtn) {
    emailsBtn.classList.toggle('active', activeMessagesSubTab === 'emails');
    emailsBtn.setAttribute('aria-selected', String(activeMessagesSubTab === 'emails'));
  }
  if (chatsPanel) chatsPanel.style.display = activeMessagesSubTab === 'chats' ? 'flex' : 'none';
  if (emailsPanel) emailsPanel.style.display = activeMessagesSubTab === 'emails' ? 'flex' : 'none';
  if (activeMessagesSubTab === 'emails') {
    renderMessagesEmailInbox(true);
  }
}

async function openEmailInboxModal() {
  const overlay = document.getElementById('email-inbox-modal-overlay');
  const bodyEl = document.getElementById('email-inbox-modal-body');
  if (!overlay || !bodyEl) return;
  const activeUser = await getActiveUser();
  const emails = getAppEmails();
  let changed = false;
  const myEmails = emails.filter(e => e.toUserId === activeUser.UserID);
  emails.forEach(e => {
    if (e.toUserId === activeUser.UserID && !e.read) {
      e.read = true;
      changed = true;
    }
  });
  if (changed) saveAppEmails(emails);
  await syncInboxBadgeDOM();

  if (myEmails.length === 0) {
    bodyEl.innerHTML = `<div class="empty-state" style="padding:1.25rem;">No reminder emails yet for <strong>${escapeHtml(activeUser.Email || activeUser.Name)}</strong>.</div>`;
  } else {
    bodyEl.innerHTML = `
      <div class="inbox-account-line">📬 Inbox for <strong>${escapeHtml(activeUser.Email || activeUser.Name)}</strong></div>
      <div class="inbox-list">
        ${myEmails.slice(0, 20).map(e => `
          <div class="inbox-item-card">
            <div class="inbox-item-top">
              <span class="inbox-type-tag">${escapeHtml(e.type.replace(/_/g, ' '))}</span>
              <span class="inbox-time">${new Date(e.sentAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
            </div>
            <div class="inbox-subject">${escapeHtml(e.subject)}</div>
            <div class="inbox-body">${escapeHtml(e.body)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }
  overlay.classList.add('active');
}

function closeEmailInboxModal() {
  const overlay = document.getElementById('email-inbox-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

async function downloadMeetupIcs(txId) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx || !tx.Confirmed_Slot) {
    showAppToast('Meetup time is not confirmed yet.', 'warn');
    return;
  }
  const listing = listings.find(l => l.ListingID === tx.ListingID);
  const seller = users.find(u => u.UserID === tx.SellerID);
  const access = getMeetupAddressAccessState(tx);
  const loc = access.unlocked
    ? resolveMeetupAddress(tx, listing, seller)
    : `${(listing && listing.pickup && listing.pickup.approx_city) || (seller ? (seller.City || '') : '')} ${(listing && listing.pickup && listing.pickup.approx_zip) || (seller ? (seller.Zip || '') : '')} (Exact address unlocks 2h before meetup)`.trim();
  const toIcsUtc = iso => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MyYardBasket//MeetupPlan//EN',
    'BEGIN:VEVENT',
    `UID:${tx.TransactionID}@gardengate.local`,
    `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
    `DTSTART:${toIcsUtc(tx.Confirmed_Slot.start_iso)}`,
    `DTEND:${toIcsUtc(tx.Confirmed_Slot.end_iso)}`,
    `SUMMARY:Backyard Pickup: ${listing ? listing.Title : 'Produce'} (${seller ? seller.Name : 'Neighbor'})`,
    `LOCATION:${loc}`,
    `DESCRIPTION:Reserved ${tx.Reserved_Qty || 1} ${tx.uom || ''}. Exact address unlocks 2h before meetup.`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `meetup-${tx.TransactionID.slice(-6)}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showAppToast('Calendar invite (.ics) downloaded!', 'success');
}

// ── Scheduled Meetup Approval, Reschedule, Check-In, T-2h & Settlement State ─
const _pickupAdjustState = {}; // txId -> { expanded, actualQty, reason, topUpBusy }

function getOrInitPickupAdjustState(tx) {
  const baseQty = (typeof tx.Seller_Packed_Qty === 'number' && tx.Seller_Packed_Qty > 0 && !tx.Seller_Included_Extra)
    ? tx.Seller_Packed_Qty
    : (typeof tx.Reserved_Qty === 'number' && tx.Reserved_Qty > 0
      ? tx.Reserved_Qty
      : (typeof tx.total_qty === 'number' && tx.total_qty > 0 ? tx.total_qty : (tx.min_qty || 1)));
  if (!_pickupAdjustState[tx.TransactionID]) {
    _pickupAdjustState[tx.TransactionID] = {
      expanded: false,
      actualQty: baseQty,
      reason: 'Weighed less at pickup',
      qualityOpen: false,
      qualityQty: Math.max(0.25, Math.round((baseQty * 0.2) * 4) / 4)
    };
  }
  return _pickupAdjustState[tx.TransactionID];
}

function togglePickupQtyAdjuster(txId) {
  const st = _pickupAdjustState[txId];
  if (st) {
    st.expanded = !st.expanded;
    updateUI();
  }
}

function stepPickupActualQty(txId, delta, minStep = 0.25) {
  const st = _pickupAdjustState[txId];
  if (!st) return;
  const next = Math.max(minStep, Math.min(200, Math.round((st.actualQty + delta) * 100) / 100));
  st.actualQty = next;
  updateUI();
}

function setPickupAdjustReason(txId, reasonText) {
  const st = _pickupAdjustState[txId];
  if (!st) return;
  st.reason = reasonText;
  updateUI();
}

async function approveMeetupSlot(txId) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx || tx.Status !== 'Awaiting_Seller_Approval') {
    showAppToast('Meetup request is no longer awaiting approval.', 'warn');
    return;
  }
  const radioEl = document.querySelector(`input[name="seller-slot-${txId}"]:checked`);
  const slotIdx = radioEl ? parseInt(radioEl.value, 10) : 0;
  const slots = Array.isArray(tx.Proposed_Slots) ? tx.Proposed_Slots : [];
  const chosenSlot = slots[slotIdx] || slots[0] || {
    slot_id: 'flex_today',
    label: 'Flexible Today · Before Sunset',
    start_iso: new Date(Date.now() + 3 * 3600 * 1000).toISOString(),
    end_iso: new Date(Date.now() + 4 * 3600 * 1000).toISOString()
  };

  const noteEl = document.getElementById(`seller-approval-note-${txId}`);
  const sellerNote = noteEl ? noteEl.value.trim() : '';
  const counterEl = document.getElementById(`seller-counter-qty-${txId}`);
  const counterQty = counterEl ? parseFloat(counterEl.value) : NaN;
  const baseReservedQty = tx.Reserved_Qty || tx.total_qty || (tx.min_qty || 1);

  if (!isNaN(counterQty) && counterQty > 0 && Math.abs(counterQty - baseReservedQty) > 0.001 && counterQty <= baseReservedQty) {
    const tier = tx.Grandfathered_Tier_Level || 5;
    const minQ = tx.min_qty || 1;
    const settled = calculateFloorSettlement(counterQty, minQ, tier);
    tx.Reserved_Qty = settled.actualQty;
    tx.total_qty = settled.actualQty;
    tx.Seller_Packed_Qty = settled.actualQty;
    tx.Token_Amount = settled.finalSeeds;
    tx.Reserved_Token_Amount = settled.finalSeeds;
    tx.Burn_Amount = settled.finalBurn;
  }

  const startMs = new Date(chosenSlot.start_iso).getTime();
  const unlockMs = startMs - 2 * 3600 * 1000;
  const isMultiDay = (startMs - Date.now()) > 24 * 3600 * 1000;

  tx.Confirmed_Slot = chosenSlot;
  tx.Seller_Approval_Note = sellerNote;
  tx.Approved_At = new Date().toISOString();
  tx.Address_Unlock_At = new Date(unlockMs).toISOString();
  tx.Requires_DayOf_Checkin = isMultiDay;
  tx.Buyer_DayOf_Checked_In = !isMultiDay;
  if (!transitionMeetupState(tx, 'Pending_Pickup')) {
    showAppToast('Invalid meetup state transition.', 'error');
    return;
  }
  tx.Emails_Sent = Array.isArray(tx.Emails_Sent) ? tx.Emails_Sent : [];

  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const seller = users.find(u => u.UserID === tx.SellerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);

  if (seller && seller.address_verified) {
    const geoCheck = validateMeetupAddressWithinRadius(seller, {
      street: seller.Street_Address,
      city: seller.City,
      state: seller.State || 'CA',
      zip: seller.Zip
    });
    if (!geoCheck.valid) {
      showAppToast(`📍 ${geoCheck.error}`, 'error');
      return;
    }
  }

  dispatchAppEmail({
    toUser: buyer,
    type: 'meetup_approved',
    txId: tx.TransactionID,
    subject: `✅ Meetup Approved: ${listing ? listing.Title : 'Produce'} · ${chosenSlot.label}`,
    body: `${seller ? seller.Name : 'Seller'} approved ${chosenSlot.label} for ${formatQtyUom(tx.Reserved_Qty || 1, tx.uom)}${sellerNote ? ` ("${sellerNote}")` : ''}. Exact pickup address will unlock automatically 2 hours before meetup (${new Date(unlockMs).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}).`
  });
  tx.Emails_Sent.push('approved_confirm');

  // If approved within 2h of start time (and pre-armed), auto-send address unlock email immediately
  if (!isMultiDay && Date.now() >= unlockMs) {
    dispatchAppEmail({
      toUser: buyer,
      type: 'address_unlocked_2h',
      txId: tx.TransactionID,
      subject: `📍 Pickup Address Unlocked: ${listing ? listing.Title : 'Meetup'}`,
      body: `Your meetup is within 2 hours! Pickup address: ${resolveMeetupAddress(tx, listing, seller)}. Instructions: ${(listing && listing.Specific_Pickup_Instructions) || (seller && seller.Default_Pickup_Instructions) || 'See app.'}`
    });
    tx.Emails_Sent.push('address_unlocked_2h');
  }

  delete _pickupAdjustState[tx.TransactionID];
  await saveSingleLedgerDoc(tx);
  await updateUI();
  showAppToast(`Approved ${chosenSlot.label}! Confirmation email sent to ${buyer ? buyer.Name.split(' ')[0] : 'buyer'}.`, 'success');
}

async function declineOrCancelMeetup(txId, actorRole = 'buyer') {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx || (tx.Status !== 'Awaiting_Seller_Approval' && tx.Status !== 'Pending_Pickup' && tx.Status !== 'Pending_Review')) {
    showAppToast('This meetup can no longer be cancelled.', 'warn');
    return;
  }

  const refundSeeds = tx.Token_Amount || 0;
  tx.Status = 'Cancelled';
  tx.Cancelled_By = actorRole;
  tx.Cancelled_At = new Date().toISOString();

  const listing = listings.find(l => l.ListingID === tx.ListingID);
  if (listing && !listing.season_ended && listing.Status !== 'Sold_Out') {
    const restoreLots = tx.Reserved_MOQ_Count || tx.MOQ_Count || 1;
    const nextRem = Math.min(listing.total_lots || listing.Total_MOQ_Available || restoreLots, getListingRemainingMoq(listing) + restoreLots);
    listing.Remaining_MOQ = nextRem;
    listing.remaining_lots = nextRem;
    if (nextRem > 0) listing.Status = 'Available';
  }

  await stopLiveTracking(tx.TransactionID);
  await Promise.all([saveLedger(ledger), saveListings(listings)]);

  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const seller = users.find(u => u.UserID === tx.SellerID);
  const otherParty = actorRole === 'seller' ? buyer : seller;
  dispatchAppEmail({
    toUser: otherParty,
    type: 'meetup_cancelled',
    txId: tx.TransactionID,
    subject: `❌ Meetup Cancelled & Escrow Refunded: ${listing ? listing.Title : 'Order'}`,
    body: `${actorRole === 'seller' ? (seller ? seller.Name : 'Seller') : (buyer ? buyer.Name : 'Buyer')} cancelled this meetup. ${refundSeeds} escrowed Seeds were refunded in full.`
  });

  if (activeVerificationTxId === txId) activeVerificationTxId = null;
  delete _pickupAdjustState[txId];
  await updateUI();
  showAppToast(`Meetup cancelled — ${refundSeeds} Seeds refunded to buyer wallet.`, 'info');
}

async function declineOrCancelMeetupPrompt(txId) {
  return declineOrCancelMeetup(txId, 'seller');
}

async function openRescheduleModal(txId) {
  const ledger = await getLedger();
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) return;
  await openClaimModal(tx.ListingID, tx.Reserved_MOQ_Count || tx.MOQ_Count || 1, { rescheduleTx: tx, lockBulks: true });
}

async function submitBuyerRescheduleSlots(txId, newSlots, specialRequest = '') {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) return;
  const seller = users.find(u => u.UserID === tx.SellerID);
  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);

  tx.Proposed_Slots = newSlots;
  if (specialRequest !== undefined) tx.Buyer_Special_Request = (specialRequest || '').trim();
  tx.Confirmed_Slot = null;
  tx.Address_Unlock_At = null;
  tx.Address_Unlocked_Override = false;
  tx.Status = 'Awaiting_Seller_Approval';

  await saveLedger(ledger);
  dispatchAppEmail({
    toUser: seller,
    type: 'reschedule_requested',
    txId: tx.TransactionID,
    subject: `📅 Reschedule Proposed: ${buyer ? buyer.Name : 'Buyer'} · ${listing ? listing.Title : 'Meetup'}`,
    body: `${buyer ? buyer.Name : 'Buyer'} proposed ${newSlots.length} updated pickup slot(s). Review & approve 1 slot in your Pickup tab.`
  });
  await updateUI();
  showAppToast('Updated pickup slot(s) sent to seller for approval!', 'success');
}

async function confirmBuyerDayOfCheckIn(txId) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) return;
  tx.Buyer_DayOf_Checked_In = true;
  tx.Emails_Sent = Array.isArray(tx.Emails_Sent) ? tx.Emails_Sent : [];

  const seller = users.find(u => u.UserID === tx.SellerID);
  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);

  dispatchAppEmail({
    toUser: seller,
    type: 'buyer_checked_in',
    txId: tx.TransactionID,
    subject: `✅ Day-of Check-In Confirmed: ${buyer ? buyer.Name : 'Buyer'} is on track!`,
    body: `${buyer ? buyer.Name : 'Buyer'} confirmed they are coming today for ${listing ? listing.Title : 'pickup'}. Safe to pick/bag fresh!`
  });

  const access = getMeetupAddressAccessState(tx);
  if (access.unlocked && !tx.Emails_Sent.includes('address_unlocked_2h')) {
    dispatchAppEmail({
      toUser: buyer,
      type: 'address_unlocked_2h',
      txId: tx.TransactionID,
      subject: `📍 Pickup Address Released: ${listing ? listing.Title : 'Meetup'}`,
      body: `Exact address unlocked: ${resolveMeetupAddress(tx, listing, seller)}.`
    });
    tx.Emails_Sent.push('address_unlocked_2h');
  }

  await saveLedger(ledger);
  await updateUI();
  showAppToast('Checked in! Automatic T-2h address unlock is armed.', 'success');
}

async function simulateMeetupTimeTravel(txId, stage) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) return;
  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const seller = users.find(u => u.UserID === tx.SellerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);

  if (seller && seller.address_verified) {
    const geoCheck = validateMeetupAddressWithinRadius(seller, {
      street: seller.Street_Address,
      city: seller.City,
      state: seller.State || 'CA',
      zip: seller.Zip
    });
    if (!geoCheck.valid) {
      showAppToast(`📍 ${geoCheck.error}`, 'error');
      return;
    }
  }
  tx.Emails_Sent = Array.isArray(tx.Emails_Sent) ? tx.Emails_Sent : [];

  if (stage === '24h_reminder') {
    dispatchAppEmail({
      toUser: buyer,
      type: 'reminder_24h',
      txId: tx.TransactionID,
      subject: `⏰ 24h Reminder: Pickup Tomorrow (${tx.Confirmed_Slot ? tx.Confirmed_Slot.label : 'Scheduled'})`,
      body: `Friendly reminder: your pickup for ${listing ? listing.Title : 'produce'} with ${seller ? seller.Name : 'neighbor'} is tomorrow. Exact pickup address unlocks 2 hours before.`
    });
    if (!tx.Emails_Sent.includes('reminder_24h')) tx.Emails_Sent.push('reminder_24h');
    await saveLedger(ledger);
    await updateUI();
    showAppToast('Simulated 24h Reminder Email sent to buyer inbox!', 'info');
  } else if (stage === 'checkin_gate') {
    tx.Requires_DayOf_Checkin = true;
    tx.Buyer_DayOf_Checked_In = false;
    tx.Address_Unlocked_Override = false;
    await saveLedger(ledger);
    await updateUI();
    showAppToast('Simulated Day-of Anti-Ghost Gate: buyer must tap Check-In before address unlocks!', 'info');
  } else if (stage === 'unlock_2h') {
    if (tx.Requires_DayOf_Checkin && !tx.Buyer_DayOf_Checked_In) {
      showAppToast('Anti-Ghost Gate blocked unlock! Buyer must confirm Day-of Check-In first.', 'warn');
      return;
    }
    tx.Address_Unlocked_Override = true;
    if (!tx.Emails_Sent.includes('address_unlocked_2h')) {
      dispatchAppEmail({
        toUser: buyer,
        type: 'address_unlocked_2h',
        txId: tx.TransactionID,
        subject: `📍 Pickup Address Released (2h Before Meetup): ${listing ? listing.Title : ''}`,
        body: `Your meetup starts in 2 hours! Exact pickup address: ${resolveMeetupAddress(tx, listing, seller)}. Spot notes: ${(listing && listing.Specific_Pickup_Instructions) || (seller && seller.Default_Pickup_Instructions) || ''}`
      });
      tx.Emails_Sent.push('address_unlocked_2h');
    }
    await saveLedger(ledger);
    await updateUI();
    showAppToast('Fast-forwarded to T-2h! Exact pickup address unlocked & emailed.', 'success');
  }
}

async function updateBuyerEtaStatus(txId, etaStatus, openMapsUrl = null) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) return;
  const vehEl = document.getElementById(`pickup-vehicle-input-${txId}`);
  if (vehEl && vehEl.value.trim()) {
    tx.Buyer_Vehicle_Note = vehEl.value.trim();
    const bIdx = users.findIndex(u => u.UserID === tx.BuyerID);
    if (bIdx >= 0 && !users[bIdx].default_vehicle_note) {
      users[bIdx].default_vehicle_note = tx.Buyer_Vehicle_Note;
      await saveUsers(users);
    }
  }
  tx.Buyer_Eta_Status = etaStatus;
  await saveLedger(ledger);

  const seller = users.find(u => u.UserID === tx.SellerID);
  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);
  const statusCopy = etaStatus === 'arrived_curbside'
    ? `🚗 ${buyer ? buyer.Name : 'Buyer'} is HERE${tx.Buyer_Vehicle_Note ? ` (${tx.Buyer_Vehicle_Note})` : ''} for ${listing ? listing.Title : 'pickup'}!`
    : etaStatus === 'running_late'
      ? `⏱️ ${buyer ? buyer.Name : 'Buyer'} is running ~20 mins late for ${listing ? listing.Title : 'pickup'}.`
      : `🧭 ${buyer ? buyer.Name : 'Buyer'} is on the way for ${listing ? listing.Title : 'pickup'}!`;

  dispatchAppEmail({
    toUser: seller,
    type: 'eta_live_ping',
    txId: tx.TransactionID,
    subject: statusCopy,
    body: statusCopy
  });

  if (openMapsUrl && openMapsUrl !== '#') {
    window.open(openMapsUrl, '_blank', 'noopener');
  }
  await updateUI();
  showAppToast(
    etaStatus === 'arrived_curbside'
      ? `Pinged ${seller ? seller.Name.split(' ')[0] : 'seller'}: I'm here${tx.Buyer_Vehicle_Note ? ` (${tx.Buyer_Vehicle_Note})` : ''}!`
      : etaStatus === 'running_late'
        ? 'Notified seller you are running ~20 mins late.'
        : `Maps opened & notified ${seller ? seller.Name.split(' ')[0] : 'seller'} you're on the way!`,
    'success'
  );
}

async function copyPickupAddress(addrText) {
  try {
    await navigator.clipboard.writeText(addrText);
    showAppToast('Pickup address copied to clipboard!', 'success');
  } catch (e) {
    showAppToast(`Address: ${addrText}`, 'info');
  }
}

async function endListingHarvestSeason(listingId) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const listing = listings.find(l => l.ListingID === listingId);
  if (!listing) return;
  listing.season_ended = true;
  listing.Status = 'Sold_Out';
  listing.Remaining_MOQ = 0;
  listing.remaining_lots = 0;

  let refundedCount = 0;
  ledger.forEach(tx => {
    if (tx.ListingID === listingId && (tx.Status === 'Awaiting_Seller_Approval' || (tx.Status === 'Pending_Pickup' && !tx.Porch_Ready))) {
      tx.Status = 'Cancelled';
      tx.Cancelled_By = 'season_ended';
      tx.Cancelled_At = new Date().toISOString();
      refundedCount++;
      const buyer = users.find(u => u.UserID === tx.BuyerID);
      dispatchAppEmail({
        toUser: buyer,
        type: 'season_ended',
        txId: tx.TransactionID,
        subject: `🍂 Harvest Season Ended (Full Seed Refund): ${listing.Title}`,
        body: `Our trees/garden are picked clean for the season! Your ${tx.Token_Amount} reserved Seeds for ${listing.Title} have been refunded in full. Tap "Notify Next Season" on the listing for first dibs next harvest.`
      });
    }
  });

  await Promise.all([saveListings(listings), saveLedger(ledger)]);
  if (currentScreen === 'listing-detail' && activeListingDetailId === listingId) {
    await renderListingDetail(listingId);
  } else {
    await updateUI();
  }
  showAppToast(`Harvest marked Sold Out${refundedCount > 0 ? ` — ${refundedCount} open hold(s) refunded automatically` : ''}!`, 'success');
}

async function joinNextSeasonWaitlist(listingId) {
  const [listings, activeUser] = await Promise.all([getListings(), getActiveUser()]);
  const listing = listings.find(l => l.ListingID === listingId);
  if (!listing || !activeUser) return;
  listing.waitlist_emails = Array.isArray(listing.waitlist_emails) ? listing.waitlist_emails : [];
  const key = activeUser.Email || activeUser.UserID;
  if (!listing.waitlist_emails.includes(key)) {
    listing.waitlist_emails.push(key);
    await saveListings(listings);
  }
  if (currentScreen === 'listing-detail' && activeListingDetailId === listingId) {
    await renderListingDetail(listingId);
  } else {
    await updateUI();
  }
  showAppToast("You're on the Next-Season Waitlist! We'll email you when harvest returns.", 'success');
}

async function cleanupExpiredMeetupHolds() {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const nowMs = Date.now();
  let changed = false;

  ledger.forEach(tx => {
    if (tx.Status === 'Awaiting_Seller_Approval') {
      const slots = Array.isArray(tx.Proposed_Slots) ? tx.Proposed_Slots : [];
      const hasFutureSlot = slots.some(s => s && s.end_iso && new Date(s.end_iso).getTime() > nowMs);
      const createdMs = tx.created_at ? new Date(tx.created_at).getTime() : nowMs;
      if ((slots.length > 0 && !hasFutureSlot) || (slots.length === 0 && (nowMs - createdMs) > 48 * 3600 * 1000)) {
        tx.Status = 'Cancelled';
        tx.Cancelled_At = new Date().toISOString();
        tx.Adjustment_Reason = 'Auto-expired: proposed slots passed without seller approval';
        changed = true;
      }
    } else if (
      tx.Status === 'Pending_Pickup' &&
      tx.Fulfillment_Mode === 'scheduled_meetup' &&
      tx.Requires_DayOf_Checkin &&
      !tx.Buyer_DayOf_Checked_In &&
      !tx.Address_Unlocked_Override &&
      tx.Confirmed_Slot && tx.Confirmed_Slot.start_iso
    ) {
      const slotStartMs = new Date(tx.Confirmed_Slot.start_iso).getTime();
      const cutoffMs = slotStartMs - 2 * 3600 * 1000;
      if (nowMs >= cutoffMs) {
        tx.Status = 'Cancelled';
        tx.Cancelled_At = new Date().toISOString();
        tx.Adjustment_Reason = 'Auto-cancelled at T-2h: day-of check-in not confirmed (address protected)';
        const buyer = users.find(u => u.UserID === tx.BuyerID);
        dispatchAppEmail({
          toUser: buyer,
          type: 'antighost_expired',
          txId: tx.TransactionID,
          subject: '⏰ Meetup Released: Day-of Check-In Missed',
          body: 'Your scheduled meetup was released at T-2h because day-of check-in was not confirmed. Escrowed Seeds were refunded.'
        });
        changed = true;
      }
    }

    if (changed && tx.Status === 'Cancelled') {
      const l = listings.find(item => item.ListingID === tx.ListingID);
      if (l && l.Status === 'In_Escrow' && !l.season_ended) {
        l.Status = 'Available';
      }
    }
  });

  if (changed) {
    await saveLedger(ledger);
    await saveListings(listings);
    console.log('[MeetupSLA] Cleaned up expired approvals / unconfirmed T-2h holds.');
  }
}

async function submitQualityIssueClaim(txId, affectedQtyInputId, noteInputId) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx || tx.Status !== 'Success') return;
  if (tx.Quality_Claim) {
    showAppToast('A quality claim has already been submitted for this order.', 'warn');
    return;
  }
  const completedMs = tx.Completed_At ? new Date(tx.Completed_At).getTime() : Date.now();
  if ((Date.now() - completedMs) > 24 * 3600 * 1000) {
    showAppToast('Quality claims must be submitted within 24 hours of pickup.', 'warn');
    return;
  }
  const qEl = document.getElementById(affectedQtyInputId);
  const nEl = document.getElementById(noteInputId);
  const affectedQty = Math.max(0.25, parseFloat(qEl ? qEl.value : '0.5') || 0.5);
  const note = (nEl ? nEl.value : '').trim() || 'Overripe / damaged portion discovered at home';

  const tier = tx.Grandfathered_Tier_Level || 5;
  const minQ = tx.min_qty || 1;
  const netToSeller = Math.max(1, (tx.Token_Amount || 1) - (tx.Burn_Amount || 0));
  const refundSeeds = Math.min(
    netToSeller,
    Math.max(1, Math.floor((affectedQty / minQ) * tier + 1e-9))
  );

  tx.Quality_Claim = {
    affected_qty: affectedQty,
    uom: tx.Actual_UOM || tx.uom || 'lb',
    note,
    refund_seeds: Math.max(1, refundSeeds),
    status: 'pending_seller',
    created_at: new Date().toISOString()
  };

  await saveLedger(ledger);
  const seller = users.find(u => u.UserID === tx.SellerID);
  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);
  dispatchAppEmail({
    toUser: seller,
    type: 'quality_issue',
    txId: tx.TransactionID,
    subject: `🍋 Quality Note from ${buyer ? buyer.Name : 'Buyer'}: ${listing ? listing.Title : 'Order'}`,
    body: `${buyer ? buyer.Name : 'Buyer'} noted ${formatQtyUom(affectedQty, tx.Quality_Claim.uom)} affected ("${note}"). Approve a ${tx.Quality_Claim.refund_seeds}-Seed partial refund in 1 tap from your Pickup tab.`
  });
  closeRatingModal();
  await updateUI();
  showAppToast(`Quality issue sent (${tx.Quality_Claim.refund_seeds} Seed partial refund requested).`, 'info');
}

async function approveQualityPartialRefund(txId) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx || !tx.Quality_Claim || tx.Quality_Claim.status === 'refunded') return;

  const refundAmt = tx.Quality_Claim.refund_seeds || 1;
  tx.Quality_Claim.status = 'refunded';
  tx.Quality_Claim.resolved_at = new Date().toISOString();

  ledger.push({
    TransactionID: generateUUID(),
    Type: 'Quality_Refund',
    ParentTxID: tx.TransactionID,
    ListingID: tx.ListingID,
    BuyerID: tx.BuyerID,
    SellerID: tx.SellerID,
    Token_Amount: refundAmt,
    Burn_Amount: 0,
    Verification_Code: '',
    Status: 'Success',
    created_at: new Date().toISOString()
  });

  await saveLedger(ledger);
  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);
  dispatchAppEmail({
    toUser: buyer,
    type: 'quality_refund',
    txId: tx.TransactionID,
    subject: `💸 +${refundAmt} Seeds Partial Quality Refund: ${listing ? listing.Title : 'Order'}`,
    body: `Your neighbor sent a +${refundAmt} Seed partial refund for the affected ${formatQtyUom(tx.Quality_Claim.affected_qty, tx.Quality_Claim.uom)}. Seeds are back in your wallet!`
  });
  await updateUI();
  showAppToast(`Refunded +${refundAmt} Seeds to buyer wallet!`, 'success');
}

async function markPorchReady(txId, photoData = null) {
  const [users, listings, ledger] = await Promise.all([getUsers(), getListings(), getLedger()]);
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx || tx.Status !== 'Pending_Pickup') {
    showAppToast('No pending transaction found.', 'warn');
    return false;
  }
  const packedEl = document.getElementById(`seller-packed-qty-${txId}`);
  const extraEl = document.getElementById(`seller-extra-cushion-${txId}`);
  if (packedEl) {
    const pVal = parseFloat(packedEl.value);
    if (!isNaN(pVal) && pVal > 0) tx.Seller_Packed_Qty = Math.round(pVal * 100) / 100;
  }
  if (extraEl) {
    tx.Seller_Included_Extra = Boolean(extraEl.checked);
  }
  tx.Porch_Ready = true;
  tx.Porch_Ready_At = new Date().toISOString();
  if (photoData) {
    tx.Porch_Photo_Data = photoData;
  }
  delete _pickupAdjustState[tx.TransactionID];
  await saveLedger(ledger);

  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const listing = listings.find(l => l.ListingID === tx.ListingID);
  dispatchAppEmail({
    toUser: buyer,
    type: 'porch_ready',
    txId: tx.TransactionID,
    subject: `🧺 Picked & Ready: ${listing ? listing.Title : 'Your Order'}!`,
    body: `${listing ? listing.Title : 'Your order'} is packed${tx.Seller_Packed_Qty ? ` (${formatQtyUom(tx.Seller_Packed_Qty, tx.uom)}${tx.Seller_Included_Extra ? ' — includes a little extra!' : ''})` : ''} and ready for pickup.`
  });
  await updateUI();
  showAppToast('Marked Picked & Ready! Buyer notified.', 'success');
  return true;
}

async function handlePorchPhotoSelected(txId, inputEl) {
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return;
  try {
    // Compress + strip EXIF GPS metadata before saving porch photo to ledger
    const processed = await processListingPhotoFile(file);
    await markPorchReady(txId, processed.full_url || processed.thumb_url);
  } catch (err) {
    showAppToast(err.message || 'Could not process porch drop photo.', 'warn');
  } finally {
    if (inputEl) inputEl.value = '';
  }
}

function showInlineCodeError(msg) {
  const errEl = document.getElementById('code-inline-error');
  if (errEl) {
    errEl.textContent = msg;
    errEl.style.display = 'block';
  }
  document.querySelectorAll('.code-input').forEach(inp => {
    inp.classList.add('input-shake-err');
    inp.value = '';
  });
  setTimeout(() => {
    document.querySelectorAll('.code-input').forEach(inp => inp.classList.remove('input-shake-err'));
    document.getElementById('c1')?.focus();
  }, 450);
}

async function completePickupTransaction(typedCode = null) {
  return withIdempotencyLock(`complete:${activeVerificationTxId}`, async () => _completePickupTransactionImpl(typedCode));
}

async function _completePickupTransactionImpl(typedCode = null) {
  const users = await getUsers();
  const listings = await getListings();
  const ledger = await getLedger();

  const tx = ledger.find(t => t.TransactionID === activeVerificationTxId);
  if (!tx || tx.Status !== 'Pending_Pickup') {
    showAppToast('No pending pickup transaction found.', 'warn');
    return false;
  }

  if (isCodeRequiredForTx(tx) && typedCode !== tx.Verification_Code) {
    showInlineCodeError('Incorrect 4-digit code — check the label on the bag and try again.');
    return false;
  }

  const adj = getOrInitPickupAdjustState(tx);
  const agreedQty = tx.Reserved_Qty || tx.total_qty || (tx.min_qty || 1);
  const tier = tx.Grandfathered_Tier_Level || 5;
  const minQty = tx.min_qty || 1;
  const uom = tx.uom || 'lb';

  let confirmedQty = agreedQty;
  let finalSeeds = tx.Token_Amount;
  let finalBurn = tx.Burn_Amount || calculateBurn(tier);

  if (adj.expanded && Math.abs(adj.actualQty - agreedQty) > 0.001) {
    const settled = calculateFloorSettlement(adj.actualQty, minQty, tier);
    confirmedQty = settled.actualQty;
    finalSeeds = settled.finalSeeds;
    finalBurn = settled.finalBurn;
  } else if (typeof tx.Seller_Packed_Qty === 'number' && tx.Seller_Packed_Qty > 0 && !tx.Seller_Included_Extra && Math.abs(tx.Seller_Packed_Qty - agreedQty) > 0.001) {
    const settled = calculateFloorSettlement(tx.Seller_Packed_Qty, minQty, tier);
    confirmedQty = settled.actualQty;
    finalSeeds = settled.finalSeeds;
    finalBurn = settled.finalBurn;
  }

  const preAuthAmount = tx.Token_Amount;
  const deltaSeeds = finalSeeds - preAuthAmount;
  if (deltaSeeds > 0) {
    const buyerAvail = await computeUserAvailableSeeds(tx.BuyerID);
    if (buyerAvail < deltaSeeds) {
      showAppToast(`Need +${deltaSeeds} more Seeds for the extra ${formatQtyUom(confirmedQty - agreedQty, uom)}. Tap +10 Seeds right below!`, 'warn');
      return false;
    }
  }

  tx.Actual_Qty = confirmedQty;
  tx.Actual_UOM = uom;
  tx.Adjustment_Delta_Seeds = deltaSeeds;
  const adjReason = deltaSeeds < 0 ? (adj.reason || 'Adjusted to actual weight picked') : (deltaSeeds > 0 ? 'Picked extra paid quantity' : null);
  tx.Adjustment_Reason = adjReason;
  tx.Token_Amount = finalSeeds;
  tx.Burn_Amount = finalBurn;
  tx.Completed_At = new Date().toISOString();
  if (!transitionMeetupState(tx, 'Success', adjReason || '')) {
    showAppToast('Transaction could not transition to Success.', 'error');
    return false;
  }

  // Populate quantity_lbs accurately for produce impact stats without forcing an irrelevant lbs stepper
  if (uom === 'lb') tx.quantity_lbs = confirmedQty;
  else if (uom === 'oz') tx.quantity_lbs = Math.round((confirmedQty / 16) * 100) / 100;
  else if (uom === 'bunch' || uom === 'bag') tx.quantity_lbs = Math.round((confirmedQty * 0.5) * 100) / 100;
  else tx.quantity_lbs = null;

  const listing = listings.find(l => l.ListingID === tx.ListingID);
  if (listing) {
    const remaining = getListingRemainingMoq(listing);
    const otherPendingForListing = ledger.some(
      t => t.ListingID === listing.ListingID && t.TransactionID !== tx.TransactionID && (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval')
    );
    if (remaining <= 0 && !otherPendingForListing && !listing.season_ended) {
      listing.Status = 'Completed';
    }
  }

  await saveSingleLedgerDoc(tx);
  if (listing) await saveSingleListingDoc(listing);

  // Stop tracking if active
  await stopLiveTracking(tx.TransactionID);

  // Increment seller's completed_pickups_count
  const sellerIdx = users.findIndex(u => u.UserID === tx.SellerID);
  if (sellerIdx !== -1) {
    users[sellerIdx].completed_pickups_count = (users[sellerIdx].completed_pickups_count || 0) + 1;
    await saveUsers(users);
  }

  const buyer = users.find(u => u.UserID === tx.BuyerID);
  const seller = users.find(u => u.UserID === tx.SellerID);
  const deltaText = deltaSeeds < 0
    ? ` (${Math.abs(deltaSeeds)} unused Seeds refunded to your wallet)`
    : deltaSeeds > 0
      ? ` (+${deltaSeeds} extra Seeds settled)`
      : '';
  dispatchAppEmail({
    toUser: buyer,
    type: 'pickup_receipt',
    txId: tx.TransactionID,
    subject: `🧾 Pickup Receipt: ${formatQtyUom(confirmedQty, uom)} ${listing ? listing.Title : ''} · ${finalSeeds} Seeds`,
    body: `Confirmed ${formatQtyUom(confirmedQty, uom)} from ${seller ? seller.Name : 'neighbor'} for ${finalSeeds} Seeds${deltaText}. ${listing && listing.care_or_use_tip ? `Care tip: ${listing.care_or_use_tip}` : ''}`
  });
  dispatchAppEmail({
    toUser: seller,
    type: 'seller_payout',
    txId: tx.TransactionID,
    subject: `🌱 +${finalSeeds - finalBurn} Seeds Earned: ${buyer ? buyer.Name : 'Buyer'} completed pickup!`,
    body: `${buyer ? buyer.Name : 'Buyer'} confirmed ${formatQtyUom(confirmedQty, uom)} (${finalSeeds} Seeds total, -${finalBurn} burn = +${finalSeeds - finalBurn} net Seeds credited).`
  });

  delete _pickupAdjustState[tx.TransactionID];

  // Queue next active pickup automatically if buyer has a multi-stop harvest run!
  const nextActiveTx = ledger.find(
    t => t.TransactionID !== tx.TransactionID &&
      (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval') &&
      t.BuyerID === tx.BuyerID
  );
  activeVerificationTxId = nextActiveTx ? nextActiveTx.TransactionID : null;
  await updateUI();

  // Show enhanced Receipt + Care Tip + 1-Tap Rating modal
  showRatingModal(tx, users, listing, nextActiveTx || null);
  return true;
}

async function verifyPorchPickupCode(typedCode) {
  return completePickupTransaction(typedCode);
}

async function confirmStandardPickup() {
  return completePickupTransaction(null);
}

function buildMultiStopMapsUrl(unlockedAddresses) {
  if (!unlockedAddresses || unlockedAddresses.length === 0) return '#';
  if (unlockedAddresses.length === 1) {
    return `https://maps.google.com/?q=${encodeURIComponent(unlockedAddresses[0])}`;
  }
  const dest = encodeURIComponent(unlockedAddresses[unlockedAddresses.length - 1]);
  const waypoints = unlockedAddresses.slice(0, -1).map(a => encodeURIComponent(a)).join('|');
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}&waypoints=${waypoints}`;
}

async function updateUI() {
  const users = await getUsers();
  const ledger = await getLedger();
  const listings = await getListings();
  const activeUserIdx = parseInt(localStorage.getItem('activeUserIdx') || '1');
  const activeUser = users[activeUserIdx] || users[0];

  document.querySelectorAll('.user-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.idx) === activeUserIdx);
  });

  await syncInboxBadgeDOM();

  const totalSeeds = await computeUserAvailableSeeds(activeUser.UserID);
  const activeUserDisplayEl = document.getElementById('active-user-display');
  if (activeUserDisplayEl) {
    const firstName = escapeHtml((activeUser.Name || 'Neighbor').split(' ')[0]);
    const areaLabel = escapeHtml(activeUser.City || activeUser.Neighborhood_Zone);
    activeUserDisplayEl.innerHTML = `
      <div class="user-display-left">
        <div class="user-display-name">${firstName}</div>
        <div class="user-display-zone">${areaLabel} · ${activeFeedRadiusMiles} mi</div>
      </div>
      <div class="user-display-seeds" title="Available Seeds">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M17 8C8 10 5.9 16.17 3.82 21h1.9l1-2.3A4.49 4.49 0 008 19c8 0 9-8 9-8-.9.4-2 .72-3 .8C18 9 17 8 17 8z"/></svg>
        <span>${totalSeeds}</span>
      </div>
    `;
  }

  // Compute all active meetups/pickups for active user (both Buyer & Seller roles)
  const myActiveTxs = ledger.filter(
    t => (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval') &&
      (t.BuyerID === activeUser.UserID || t.SellerID === activeUser.UserID)
  );
  const myPendingQualityClaims = ledger.filter(
    t => t.Status === 'Success' &&
      t.SellerID === activeUser.UserID &&
      t.Quality_Claim &&
      t.Quality_Claim.status === 'pending_seller'
  );

  // Sync bottom-nav Pickup count badge
  const pickupBadgeEl = document.getElementById('nav-pickup-badge');
  const totalPickupAttention = myActiveTxs.length + myPendingQualityClaims.length;
  if (pickupBadgeEl) {
    if (totalPickupAttention > 0) {
      pickupBadgeEl.textContent = totalPickupAttention > 9 ? '9+' : String(totalPickupAttention);
      pickupBadgeEl.style.display = 'flex';
    } else {
      pickupBadgeEl.style.display = 'none';
    }
  }

  // Auto-dispatch T-2h Address Unlocked email whenever an armed scheduled meetup enters <= 2h window
  let emailsUpdated = false;
  myActiveTxs.forEach(t => {
    if (t.Status === 'Pending_Pickup' && t.Fulfillment_Mode === 'scheduled_meetup') {
      const acc = getMeetupAddressAccessState(t);
      t.Emails_Sent = Array.isArray(t.Emails_Sent) ? t.Emails_Sent : [];
      if (acc.unlocked && !t.Emails_Sent.includes('address_unlocked_2h')) {
        const buyerU = users.find(u => u.UserID === t.BuyerID);
        const sellerU = users.find(u => u.UserID === t.SellerID);
        const listU = listings.find(l => l.ListingID === t.ListingID);
        dispatchAppEmail({
          toUser: buyerU,
          type: 'address_unlocked_2h',
          txId: t.TransactionID,
          subject: `📍 Pickup Address Unlocked: ${listU ? listU.Title : 'Meetup'}`,
          body: `Exact pickup address unlocked (2h window): ${resolveMeetupAddress(t, listU, sellerU)}.`
        });
        t.Emails_Sent.push('address_unlocked_2h');
        emailsUpdated = true;
      }
    }
  });
  if (emailsUpdated) await saveLedger(ledger);

  const feedScreen = document.getElementById('feed-screen');
  if (!feedScreen) return;
  const blockedIds = Array.isArray(activeUser.blocked_user_ids) ? activeUser.blocked_user_ids : [];
  const buyerZip = activeUser.Zip || activeUser.zip || '';
  const zoneListings = listings
    .map(raw => {
      const lister = users.find(u => u.UserID === raw.ListerID);
      const nl = normalizeListing(raw, lister);
      const approxZip = nl.pickup.approx_zip || (lister ? (lister.Zip || lister.zip || '') : '');
      const distMi = (buyerZip && approxZip)
        ? (buyerZip === approxZip ? 0.5 : getZipDistance(buyerZip, approxZip))
        : 5;
      return { listing: nl, lister, distMi };
    })
    .filter(({ listing, lister, distMi }) =>
      lister &&
      !blockedIds.includes(lister.UserID) &&
      (listing.ListerID === activeUser.UserID || distMi <= activeFeedRadiusMiles) &&
      listing.Status !== 'Draft' &&
      listing.Status !== 'Cancelled' &&
      listing.Status !== 'Expired'
    )
    .sort((a, b) => a.distMi - b.distMi);

  const filteredListings = activeFeedCategoryFilter === 'all'
    ? zoneListings
    : zoneListings.filter(({ listing }) => listing.category === activeFeedCategoryFilter);

  // Persistent Active Meetups Banner at top of Feed + Multi-Stop Harvest Route button
  const unlockedAddressesForBuyer = myActiveTxs
    .filter(t => t.BuyerID === activeUser.UserID && t.Status === 'Pending_Pickup' && getMeetupAddressAccessState(t).unlocked)
    .map(t => {
      const s = users.find(u => u.UserID === t.SellerID);
      return t.MeetupLocation || (s ? formatAddress(s) : '');
    })
    .filter(a => a && a !== 'Address not set');
  const uniqueUnlockedAddrs = Array.from(new Set(unlockedAddressesForBuyer));

  const activeFeedBannerHTML = myActiveTxs.length > 0 ? `
    <div class="active-feed-pickup-banner" onclick="navigateTo('verification')">
      <div class="afpb-left">
        <span class="afpb-dot"></span>
        <div>
          <div class="afpb-title">📦 ${myActiveTxs.length} Active Meetup${myActiveTxs.length > 1 ? 's' : ''}</div>
          <div class="afpb-sub">
            ${uniqueUnlockedAddrs.length > 0
      ? `${uniqueUnlockedAddrs.length} pickup address${uniqueUnlockedAddrs.length > 1 ? 'es' : ''} unlocked`
      : 'Tap to review schedule or approve slots'}
          </div>
        </div>
      </div>
      <div class="afpb-actions">
        ${uniqueUnlockedAddrs.length > 1 ? `
          <a href="${buildMultiStopMapsUrl(uniqueUnlockedAddrs)}" target="_blank" rel="noopener" class="afpb-route-btn" onclick="event.stopPropagation()">🗺️ Route (${uniqueUnlockedAddrs.length})</a>
        ` : ''}
        <span class="afpb-arrow">Open →</span>
      </div>
    </div>
  ` : '';

  const categoryFilterHTML = `
    <div class="feed-category-bar" style="margin-bottom:0.35rem;">
      <span style="font-size:0.7rem;color:var(--text-muted);font-weight:600;align-self:center;margin-right:0.15rem;">📍 Radius:</span>
      ${[5, 10, 25].map(r => `
        <button type="button" class="feed-cat-pill ${activeFeedRadiusMiles === r ? 'active' : ''}" onclick="setFeedRadiusMiles(${r})">${r} mi</button>
      `).join('')}
    </div>
    <div class="feed-category-bar">
      <button type="button" class="feed-cat-pill ${activeFeedCategoryFilter === 'all' ? 'active' : ''}" onclick="setFeedCategoryFilter('all')">All (${zoneListings.length})</button>
      ${Object.values(LISTING_CATEGORIES).map(cat => `
        <button type="button" class="feed-cat-pill ${activeFeedCategoryFilter === cat.id ? 'active' : ''}" onclick="setFeedCategoryFilter('${cat.id}')">${cat.icon} ${cat.shortLabel}</button>
      `).join('')}
    </div>
  `;

  let listingsHTML = '';
  if (filteredListings.length === 0) {
    listingsHTML = `<div class="empty-state">${activeFeedCategoryFilter === 'all' ? `No listings within ${activeFeedRadiusMiles} miles. Try expanding your radius!` : 'No listings in this category yet.'}</div>`;
  } else {
    listingsHTML = '<div class="listings-grid">';
    filteredListings.forEach(({ listing: nl, lister }) => {
      const isOwnListing = nl.ListerID === activeUser.UserID;
      const badgeClass = nl.Tier_Level === 15 ? 'tier-15' : nl.Tier_Level === 10 ? 'tier-10' : 'tier-5';
      const readinessDef = READINESS_STATES[nl.readiness_state] || READINESS_STATES.picked_today;
      const remainingMoq = getListingRemainingMoq(nl);
      const totalMoq = nl.total_lots || 1;
      const totalAvailQty = formatQtyUom(Math.round(nl.min_qty * remainingMoq * 100) / 100, nl.uom);
      const isSchedCard = nl.pickup.fulfillment_mode === 'scheduled_meetup';
      const availSchedulePill = isSchedCard
        ? `<span class="schedule-mode-pill is-sched">🗓️ ${escapeHtml(lister ? formatAvailabilitySummary(lister) : nl.pickup.pickup_window_label)}</span>`
        : `<span class="schedule-mode-pill is-instant">⚡ Instant Porch</span>`;

      // Privacy-safe approximate proximity (NEVER embeds Street_Address before escrow / T-2h)
      let proximityHTML = '';
      if (lister) {
        const approxZip = nl.pickup.approx_zip || lister.Zip || lister.zip || '';
        const approxCity = nl.pickup.approx_city || lister.City || lister.city || '';
        const buyerZip = activeUser.Zip || activeUser.zip || '';
        const distLabel = (buyerZip && approxZip)
          ? (buyerZip === approxZip ? '< 1 mi' : `~${Math.max(0.5, Math.round(getZipDistance(buyerZip, approxZip) * 10) / 10)} mi`)
          : '';
        const areaText = [nl.pickup.approx_landmark, approxCity, approxZip].filter(Boolean).join(', ') || lister.Neighborhood_Zone;
        const safeMapsQ = encodeURIComponent(`${approxCity} ${lister.State || 'CA'} ${approxZip}`.trim());
        proximityHTML = `<a class="listing-address" href="https://maps.google.com/?q=${safeMapsQ}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="Approximate neighborhood area">📍 ${distLabel ? `${distLabel} · ` : ''}${escapeHtml(areaText)} · Pickup Only</a>`;
      }

      const myActiveOnThisListing = ledger.find(
        t => t.ListingID === nl.ListingID &&
          (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval') &&
          (t.BuyerID === activeUser.UserID || t.SellerID === activeUser.UserID)
      );

      let statusBadge = '';
      let actionBtn = '';

      if (nl.season_ended || nl.Status === 'Sold_Out') {
        statusBadge = `<span class="badge-status status-completed" style="position:absolute;bottom:8px;left:8px;">🍂 Sold Out</span>`;
        const waitlisted = (nl.waitlist_emails || []).includes(activeUser.Email || activeUser.UserID);
        actionBtn = isOwnListing
          ? `<button class="claim-btn" disabled onclick="event.stopPropagation()">Season Ended</button>`
          : `<button class="claim-btn" style="background:var(--accent-teal);color:#fff;" ${waitlisted ? 'disabled' : ''} onclick="event.stopPropagation();joinNextSeasonWaitlist('${nl.ListingID}')">${waitlisted ? '✓ On Waitlist' : '🔔 Notify Next Season'}</button>`;
      } else if (nl.Status === 'Available') {
        if (isOwnListing) {
          actionBtn = myActiveOnThisListing
            ? `<div style="display:flex;gap:0.35rem;">
                 <button class="claim-btn" style="flex:1;background:var(--accent-green);color:var(--bg-main);" onclick="event.stopPropagation();openActivePickup('${myActiveOnThisListing.TransactionID}')">${myActiveOnThisListing.Status === 'Awaiting_Seller_Approval' ? '🗓️ Approve Meetup' : '📦 Manage Pickup'}</button>
                 <button class="claim-btn own-edit-btn" style="width:auto;padding:0.5rem 0.65rem;" onclick="event.stopPropagation();openEditListing('${nl.ListingID}')">✏️</button>
               </div>`
            : `<button class="claim-btn own-edit-btn" onclick="event.stopPropagation();openEditListing('${nl.ListingID}')">✏️ Edit Listing</button>`;
        } else if (nl.type === 'Need') {
          actionBtn = `<button class="claim-btn" onclick="event.stopPropagation();offerToNeed('${nl.ListingID}')">Make Offer</button>`;
        } else if (myActiveOnThisListing && myActiveOnThisListing.BuyerID === activeUser.UserID) {
          actionBtn = `<div style="display:flex;gap:0.35rem;">
            <button class="claim-btn" style="flex:1;background:var(--accent-yellow);color:var(--bg-main);" onclick="event.stopPropagation();openActivePickup('${myActiveOnThisListing.TransactionID}')">📦 Open My Meetup</button>
            <button class="claim-btn" style="width:auto;padding:0.5rem 0.65rem;" onclick="event.stopPropagation();openClaimModal('${nl.ListingID}', 1)" title="Reserve more">+ More</button>
          </div>`;
        } else {
          const verb = isSchedCard ? 'Reserve' : 'Claim';
          const btnLabel = `${verb} · ${nl.Tier_Level} Seeds / ${escapeHtml(nl.MOQ_Unit)}`;
          actionBtn = `<button class="claim-btn" onclick="event.stopPropagation();openClaimModal('${nl.ListingID}', 1)">${btnLabel}</button>`;
        }
      } else if (nl.Status === 'In_Escrow') {
        statusBadge = `<span class="badge-status status-escrow" style="position:absolute;bottom:8px;left:8px;">In Escrow</span>`;
        const pendingTx = myActiveOnThisListing || ledger.find(t => t.ListingID === nl.ListingID && (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval' || t.Status === 'Pending_Offer'));
        if (pendingTx) {
          if (pendingTx.Status === 'Pending_Offer' && nl.ListerID === activeUser.UserID) {
            actionBtn = `<button class="claim-btn" onclick="event.stopPropagation();acceptOffer('${pendingTx.TransactionID}')" style="background:var(--accent-green);color:var(--bg-main);">Accept Offer</button>`;
          } else if (pendingTx.BuyerID === activeUser.UserID) {
            const label = pendingTx.Status === 'Awaiting_Seller_Approval'
              ? '⏳ Awaiting Approval'
              : (isCodeRequiredForTx(pendingTx) ? '🔒 Open Pickup & Code' : '📦 Open Meetup Plan');
            actionBtn = `<button class="claim-btn" onclick="event.stopPropagation();openActivePickup('${pendingTx.TransactionID}')" style="background:var(--accent-yellow);color:var(--bg-main);">${label}</button>`;
          } else if (pendingTx.SellerID === activeUser.UserID) {
            const label = pendingTx.Status === 'Awaiting_Seller_Approval' ? '🗓️ Review Meetup Request' : '📦 Manage Pickup';
            actionBtn = `<button class="claim-btn" onclick="event.stopPropagation();openActivePickup('${pendingTx.TransactionID}')" style="background:var(--accent-green);color:var(--bg-main);">${label}</button>`;
          } else {
            actionBtn = `<button class="claim-btn" disabled onclick="event.stopPropagation()">Reserved</button>`;
          }
        } else {
          actionBtn = `<button class="claim-btn" disabled onclick="event.stopPropagation()">In Escrow</button>`;
        }
      } else {
        statusBadge = `<span class="badge-status status-completed" style="position:absolute;bottom:8px;left:8px;">Claimed</span>`;
        actionBtn = `<button class="claim-btn" disabled onclick="event.stopPropagation()" style="background:rgba(255,255,255,0.03);">Completed</button>`;
      }

      const photoCountBadge = (nl.photos && nl.photos.length > 1)
        ? `<span class="photo-count-badge">📷 +${nl.photos.length - 1}</span>`
        : '';

      const ratingSnippet = lister
        ? `<span class="lister-rating-chip">★ ${hasNumericRating(lister.average_rating) ? lister.average_rating.toFixed(1) : 'NA'}</span>`
        : '';

      const availLineHTML = (nl.type !== 'Need' && nl.Status === 'Available')
        ? `<div class="listing-avail-line">📦 Min ${escapeHtml(nl.MOQ_Unit)} · ${remainingMoq} left (${escapeHtml(totalAvailQty)})</div>`
        : '';

      listingsHTML += `
        <div class="listing-card listing-card-clickable" onclick="openListingDetail('${nl.ListingID}')">
          <div class="listing-image-wrapper">
            ${renderListingMediaHTML(nl, 'thumb')}
            ${nl.type !== 'Need' ? `
              <div class="tier-badge ${badgeClass}">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21h1.9l1-2.3A4.49 4.49 0 008 19c8 0 9-8 9-8-.9.4-2 .72-3 .8C18 9 17 8 17 8z"/></svg>
                ${nl.Tier_Level} Seeds / ${escapeHtml(nl.MOQ_Unit)}
              </div>` : `<div class="tier-badge tier-need">Need</div>`}
            ${photoCountBadge}
            ${statusBadge}
          </div>
          <div class="listing-content">
            <h3 class="listing-title">${escapeHtml(nl.Title)}${nl.type === 'Need' ? ' (Need)' : ''}</h3>
            <div class="listing-pill-row">
              <span class="readiness-pill cat-${nl.category}">${readinessDef.pill}</span>
              ${nl.growing.chemical_free ? `<span class="chemfree-pill">🌿 Chemical-Free</span>` : ''}
              ${availSchedulePill}
            </div>
            ${availLineHTML}
            ${proximityHTML}
            <div class="listing-meta">
              <span class="lister-name">${isOwnListing ? 'By You' : (lister ? `By <a href="#" class="lister-profile-link" onclick="event.preventDefault();event.stopPropagation();navigateToPublicProfile('${lister.UserID}')">${escapeHtml(lister.Name)}</a>` : 'By Unknown')}</span>
              <span style="display:flex;align-items:center;gap:0.3rem;">
                ${!isOwnListing && lister ? renderBadgeHTML(lister, true) : ''}
                ${!isOwnListing ? ratingSnippet : ''}
              </span>
            </div>
            ${actionBtn}
          </div>
        </div>
      `;
    });
    listingsHTML += '</div>';
  }

  feedScreen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Neighborhood Produce Feed</h2>
    ${activeFeedBannerHTML}
    ${categoryFilterHTML}
    ${listingsHTML}
  `;

  // ── PICKUP & MEETUP PLAN SCREEN (#verification-screen) ──────────────────────
  const verificationScreen = document.getElementById('verification-screen');
  let activeTx = null;
  if (activeVerificationTxId) {
    // Strictly guard against stale Pending_Review / Cancelled / Completed IDs!
    activeTx = myActiveTxs.find(t => t.TransactionID === activeVerificationTxId) || null;
  }
  if (!activeTx && myActiveTxs.length > 0) {
    activeTx = myActiveTxs[0];
    activeVerificationTxId = activeTx.TransactionID;
  }

  const pendingReviewTxs = ledger.filter(
    t => t.Status === 'Pending_Review' && (t.BuyerID === activeUser.UserID || t.SellerID === activeUser.UserID)
  );

  const qualityClaimsBannerHTML = myPendingQualityClaims.length > 0 ? myPendingQualityClaims.map(qTx => {
    const qListing = listings.find(l => l.ListingID === qTx.ListingID);
    const qBuyer = users.find(u => u.UserID === qTx.BuyerID);
    return `
      <div class="quality-seller-card">
        <div class="quality-seller-title">🍋 Post-Pickup Quality Note · ${escapeHtml(qListing ? qListing.Title : 'Order')}</div>
        <div class="quality-seller-body">
          <strong>${escapeHtml(qBuyer ? qBuyer.Name : 'Buyer')}</strong> reported <strong>${formatQtyUom(qTx.Quality_Claim.affected_qty, qTx.Quality_Claim.uom)}</strong> affected:
          <em>"${escapeHtml(qTx.Quality_Claim.note)}"</em>
        </div>
        <button type="button" class="submit-btn" style="width:100%;margin-top:0.45rem;padding:0.5rem;" onclick="approveQualityPartialRefund('${qTx.TransactionID}')">
          💸 Send +${qTx.Quality_Claim.refund_seeds} Seeds Partial Refund
        </button>
      </div>
    `;
  }).join('') : '';

  const pendingReviewHTML = pendingReviewTxs.length > 0 ? pendingReviewTxs.map(prTx => {
    const prListing = listings.find(l => l.ListingID === prTx.ListingID);
    return `
      <div class="pickup-instructions-card" style="border-color:var(--accent-yellow);margin-bottom:0.75rem;">
        <div class="pickup-instructions-label" style="color:var(--accent-yellow);">⏳ Expired Hold Needs Review · ${escapeHtml(prListing ? prListing.Title : 'Order')}</div>
        <div class="pickup-instructions-value" style="margin-bottom:0.45rem;">Pickup window elapsed without confirmation (${prTx.Token_Amount} Seeds).</div>
        <div style="display:flex;gap:0.45rem;">
          <button type="button" class="claim-btn" style="flex:1;" onclick="declineOrCancelMeetupPrompt('${prTx.TransactionID}')">Refund Buyer</button>
        </div>
      </div>
    `;
  }).join('') : '';

  if (!activeTx) {
    verificationScreen.innerHTML = `
      <h2 style="font-family:var(--font-display);font-size:1.25rem;">Meetup &amp; Pickup</h2>
      ${qualityClaimsBannerHTML}
      ${pendingReviewHTML}
      <div class="empty-state">
        <div style="font-size:2.5rem;margin-bottom:0.75rem;">📦</div>
        <p>No active meetup or porch pickup.</p>
        <p style="font-size:0.75rem;margin-top:0.5rem;line-height:1.5;">Claim an Instant Porch item or Reserve a Scheduled Meetup from the Feed.</p>
      </div>
      ${renderPorchPickupExplainer()}
    `;
  } else {
    // Multi-Pickup Switcher Strip + Harvest Route Planner when 2+ active meetups exist
    const switcherHTML = myActiveTxs.length > 1 ? `
      <div class="multi-pickup-bar">
        <div class="multi-pickup-top">
          <span>Active Meetups (${myActiveTxs.length})</span>
          ${uniqueUnlockedAddrs.length > 1 ? `
            <a href="${buildMultiStopMapsUrl(uniqueUnlockedAddrs)}" target="_blank" rel="noopener" class="harvest-route-link">🗺️ Map All ${uniqueUnlockedAddrs.length} Stops →</a>
          ` : ''}
        </div>
        <div class="multi-pickup-pills">
          ${myActiveTxs.map(t => {
      const tList = listings.find(l => l.ListingID === t.ListingID);
      const isSel = t.TransactionID === activeTx.TransactionID;
      const dot = t.Status === 'Awaiting_Seller_Approval'
        ? '🟡'
        : (getMeetupAddressAccessState(t).unlocked ? '🟢' : '🔒');
      return `
              <button type="button" class="multi-pickup-pill ${isSel ? 'active' : ''}" onclick="openActivePickup('${t.TransactionID}')">
                ${dot} ${escapeHtml(tList ? tList.Title.slice(0, 18) : 'Order')}
              </button>
            `;
    }).join('')}
        </div>
      </div>
    ` : '';

    const rawListing = listings.find(l => l.ListingID === activeTx.ListingID);
    const buyer = users.find(u => u.UserID === activeTx.BuyerID);
    const seller = users.find(u => u.UserID === activeTx.SellerID);
    const nl = rawListing ? normalizeListing(rawListing, seller) : null;
    const isBuyer = activeUser.UserID === activeTx.BuyerID;

    const isScheduledTx = activeTx.Fulfillment_Mode === 'scheduled_meetup';
    const accessState = getMeetupAddressAccessState(activeTx);
    const agreedQty = activeTx.Reserved_Qty || activeTx.total_qty || (activeTx.min_qty || 1);
    const uom = activeTx.uom || (nl ? nl.uom : 'lb');
    const agreedQtyLabel = formatQtyUom(agreedQty, uom);
    const requiresCode = isCodeRequiredForTx(activeTx);
    const reasonLabel = activeTx.Verification_Reason === 'high_value'
      ? 'High-value order (15+ Seeds)'
      : activeTx.Verification_Reason === 'multi_order'
        ? 'Multi-buyer porch protection'
        : 'Standard pickup';

    // 4-Stage Progress Timeline
    const step2Done = activeTx.Status === 'Pending_Pickup' || activeTx.Status === 'Success';
    const step3Done = step2Done && accessState.unlocked;
    const timelineHTML = `
      <div class="meetup-stepper-bar">
        <div class="ms-step done"><span class="ms-dot">✓</span><small>Reserved</small></div>
        <div class="ms-line ${step2Done ? 'done' : ''}"></div>
        <div class="ms-step ${step2Done ? 'done' : 'current'}"><span class="ms-dot">${step2Done ? '✓' : '2'}</span><small>${isScheduledTx ? 'Approved' : 'Porch Drop'}</small></div>
        <div class="ms-line ${step3Done ? 'done' : ''}"></div>
        <div class="ms-step ${step3Done ? 'done' : (step2Done ? 'current' : '')}"><span class="ms-dot">${step3Done ? '✓' : '3'}</span><small>${isScheduledTx ? 'T-2h Spot' : 'Ready'}</small></div>
        <div class="ms-line"></div>
        <div class="ms-step ${step3Done ? 'current' : ''}"><span class="ms-dot">4</span><small>Settle</small></div>
      </div>
    `;

    const porchPhotoHTML = activeTx.Porch_Photo_Data ? `
      <div class="pickup-instructions-card" style="margin-bottom:0.65rem;">
        <div class="pickup-instructions-label">📸 Drop Spot Photo</div>
        <img src="${activeTx.Porch_Photo_Data}" alt="Drop location" style="width:100%;max-height:190px;object-fit:cover;border-radius:8px;margin-top:0.35rem;cursor:pointer;" onclick="window.open(this.src,'_blank')">
      </div>
    ` : '';

    let viewHTML = '';
    // CASE 1: AWAITING SELLER APPROVAL
    if (activeTx.Status === 'Awaiting_Seller_Approval') {
      const slots = Array.isArray(activeTx.Proposed_Slots) ? activeTx.Proposed_Slots : [];
      if (isBuyer) {
        const approxArea = [nl?.pickup?.approx_landmark, nl?.pickup?.approx_city || seller?.City, nl?.pickup?.approx_zip || seller?.Zip].filter(Boolean).join(', ') || seller?.Neighborhood_Zone || 'Local Area';
        viewHTML = `
          <div class="pickup-card">
            ${timelineHTML}
            <div class="pickup-title-row">
              <h3>Awaiting Seller Approval</h3>
              <span class="badge-status status-pending">Pending Review</span>
            </div>
            <div class="pickup-item-row">
              <div class="pickup-item-thumb">${nl ? renderListingMediaHTML(nl, 'thumb') : PRESET_SVGS.tomato}</div>
              <div style="flex:1;">
                <div style="font-weight:600;font-size:0.9rem;">${escapeHtml(nl ? nl.Title : '')}</div>
                <div style="font-size:0.75rem;color:var(--text-muted);">With ${escapeHtml(seller ? seller.Name : 'Seller')} · 📍 ${escapeHtml(approxArea)}</div>
                <div style="font-size:0.75rem;color:var(--accent-green);margin-top:0.15rem;">Reserved: <strong>${escapeHtml(agreedQtyLabel)}</strong> · ${activeTx.Token_Amount} Seeds held in escrow</div>
              </div>
            </div>

            <div class="pickup-instructions-card">
              <div class="pickup-instructions-label">🗓️ Your Proposed Meetup Time${slots.length !== 1 ? 's' : ''}</div>
              <div class="proposed-slots-read-list">
                ${slots.map((s, idx) => `
                  <div class="proposed-slot-read-item">
                    <strong>${idx === 0 ? '★ Preferred:' : `Backup #${idx}:`}</strong> ${escapeHtml(s.label)}
                  </div>
                `).join('') || '<div>Flexible window requested</div>'}
              </div>
              ${activeTx.Buyer_Special_Request ? `<div style="font-size:0.74rem;color:var(--text-muted);margin-top:0.4rem;">💬 Your note: "${escapeHtml(activeTx.Buyer_Special_Request)}"</div>` : ''}
            </div>

            <div class="address-locked-card">
              <div class="alc-icon">🔒</div>
              <div>
                <div class="alc-title">Exact Pickup Address Protected</div>
                <div class="alc-sub">Once ${escapeHtml(seller ? seller.Name.split(' ')[0] : 'seller')} approves 1 slot, you'll receive email reminders and the exact address unlocks <strong>2 hours before</strong> your meetup.</div>
              </div>
            </div>

            <div style="display:flex;gap:0.45rem;margin-top:0.65rem;">
              <button type="button" class="chat-coord-btn" style="flex:1;margin:0;" onclick="openChatFromTx('${activeTx.TransactionID}')">💬 Message</button>
              <button type="button" class="chat-coord-btn" style="flex:1;margin:0;" onclick="openRescheduleModal('${activeTx.TransactionID}')">📅 Edit Times</button>
              <button type="button" class="chat-coord-btn danger-outline" style="margin:0;" onclick="declineOrCancelMeetup('${activeTx.TransactionID}','buyer')">❌ Cancel (Refund)</button>
            </div>
          </div>
        `;
      } else {
        // Seller Review & Approve 1 of Proposed Slots Card
        const buyerName = buyer ? buyer.Name : 'Buyer';
        const netToSeller = activeTx.Token_Amount - (activeTx.Burn_Amount || 0);
        const isDecimalSellerUom = ['lb', 'oz'].includes(uom);
        viewHTML = `
          <div class="pickup-card">
            ${timelineHTML}
            <div class="pickup-title-row">
              <h3>Review Meetup Request</h3>
              <span class="badge-status status-escrow">Action Needed</span>
            </div>
            <div class="pickup-item-row">
              <div class="pickup-item-thumb">${nl ? renderListingMediaHTML(nl, 'thumb') : PRESET_SVGS.tomato}</div>
              <div style="flex:1;">
                <div style="font-weight:600;font-size:0.9rem;">${escapeHtml(nl ? nl.Title : '')}</div>
                <div style="font-size:0.75rem;color:var(--text-muted);display:flex;align-items:center;gap:0.3rem;flex-wrap:wrap;">
                  <span>From <strong>${escapeHtml(buyerName)}</strong></span>
                  ${buyer ? renderBadgeHTML(buyer, true) : ''}
                  ${buyer ? `<span>★ ${hasNumericRating(buyer.average_rating) ? buyer.average_rating.toFixed(1) : 'NA'}</span>` : ''}
                </div>
                <div style="font-size:0.75rem;color:var(--accent-green);margin-top:0.15rem;">
                  Requested: <strong>${escapeHtml(agreedQtyLabel)}</strong> · Escrow: ${activeTx.Token_Amount} Seeds (+${netToSeller} net to you)
                </div>
              </div>
            </div>

            ${activeTx.Buyer_Special_Request ? `
              <div class="buyer-note-callout">
                <strong>💬 Special Request from ${escapeHtml(buyerName.split(' ')[0])}:</strong>
                <div>"${escapeHtml(activeTx.Buyer_Special_Request)}"</div>
              </div>
            ` : ''}

            <div class="seller-slot-approval-box">
              <div class="pickup-instructions-label">1. Choose 1 Meetup Time to Approve</div>
              <div class="seller-slot-radios">
                ${slots.length > 0 ? slots.map((s, idx) => `
                  <label class="seller-slot-radio-card">
                    <input type="radio" name="seller-slot-${activeTx.TransactionID}" value="${idx}" ${idx === 0 ? 'checked' : ''}>
                    <div>
                      <div style="font-weight:600;font-size:0.8rem;">${escapeHtml(s.label)}</div>
                      <div style="font-size:0.68rem;color:var(--text-muted);">${idx === 0 ? '★ Buyer preferred time' : `Backup option #${idx}`}</div>
                    </div>
                  </label>
                `).join('') : `<div style="font-size:0.78rem;color:var(--text-muted);">Flexible pickup today</div>`}
              </div>

              <div style="display:grid;grid-template-columns:0.9fr 1.1fr;gap:0.45rem;margin-top:0.55rem;">
                <div>
                  <label style="font-size:0.68rem;color:var(--text-muted);">Confirm Available Qty (${escapeHtml(uom)})</label>
                  <input type="number" id="seller-counter-qty-${activeTx.TransactionID}" class="form-input" style="font-size:0.78rem;padding:0.4rem;"
                    value="${agreedQty}" min="${isDecimalSellerUom ? 0.25 : 1}" max="${agreedQty}" step="${isDecimalSellerUom ? 0.25 : 1}">
                </div>
                <div>
                  <label style="font-size:0.68rem;color:var(--text-muted);">Note to Buyer (opt)</label>
                  <input type="text" id="seller-approval-note-${activeTx.TransactionID}" class="form-input" style="font-size:0.78rem;padding:0.4rem;"
                    placeholder="e.g. Picking fresh at 3:30 PM!">
                </div>
              </div>
            </div>

            <button type="button" class="submit-btn" style="width:100%;margin-top:0.65rem;" onclick="approveMeetupSlot('${activeTx.TransactionID}')">
              ✅ Approve Meetup Plan &amp; Schedule T-2h Unlock
            </button>
            <div style="display:flex;gap:0.45rem;margin-top:0.45rem;">
              <button type="button" class="chat-coord-btn" style="flex:1;margin:0;" onclick="openChatFromTx('${activeTx.TransactionID}')">💬 Message ${escapeHtml(buyerName.split(' ')[0])}</button>
              <button type="button" class="chat-coord-btn danger-outline" style="margin:0;" onclick="declineOrCancelMeetup('${activeTx.TransactionID}','seller')">🍂 Decline / Refund</button>
            </div>
          </div>
        `;
      }
    } else {
      // CASE 2: PENDING_PICKUP (Approved Scheduled Meetup OR Instant Porch Drop)
      if (isBuyer) {
        const approxArea = [nl?.pickup?.approx_landmark, nl?.pickup?.approx_city || seller?.City, nl?.pickup?.approx_zip || seller?.Zip].filter(Boolean).join(', ') || seller?.Neighborhood_Zone || 'Local Area';
        const sellerAddress = activeTx.MeetupLocation || (seller ? formatAddress(seller) : 'Address unavailable');
        const pickupInstructions = (nl && nl.Specific_Pickup_Instructions) ||
          (seller && seller.Default_Pickup_Instructions) ||
          'No specific instructions provided.';
        const mapsUrl = (sellerAddress && sellerAddress !== 'Address unavailable')
          ? `https://maps.google.com/?q=${encodeURIComponent(sellerAddress)}`
          : '#';

        const demoControlsHTML = isScheduledTx && !accessState.unlocked ? `
          <div class="demo-sim-bar">
            <div class="demo-sim-title">🧪 Demo Simulator Controls (Test Multi-Day Clock Instantly):</div>
            <div class="demo-sim-btns">
              <button type="button" class="demo-sim-btn" onclick="simulateMeetupTimeTravel('${activeTx.TransactionID}','24h_reminder')">✉️ 24h Email</button>
              ${!activeTx.Requires_DayOf_Checkin ? `<button type="button" class="demo-sim-btn" onclick="simulateMeetupTimeTravel('${activeTx.TransactionID}','checkin_gate')">🛡️ Test Ghost Gate</button>` : ''}
              <button type="button" class="demo-sim-btn accent" onclick="simulateMeetupTimeTravel('${activeTx.TransactionID}','unlock_2h')">⚡ Fast-Forward to T-2h Unlock</button>
            </div>
          </div>
        ` : '';

        // Address Card: Strictly Locked until Armed & <= T-2h
        let addressSectionHTML = '';
        if (!accessState.unlocked) {
          const unlockTimeStr = accessState.unlockAtMs
            ? new Date(accessState.unlockAtMs).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
            : '2 hours before meetup';
          addressSectionHTML = `
            <div class="address-locked-card">
              <div class="alc-icon">🔒</div>
              <div style="flex:1;">
                <div class="alc-title">Pickup Address Unlocks 2h Before Meetup</div>
                <div class="alc-sub">Approx. Area: <strong>${escapeHtml(approxArea)}</strong> · Unlocks automatically at <strong>${escapeHtml(unlockTimeStr)}</strong> &amp; sent to <strong>${escapeHtml(activeUser.Email || 'your email')}</strong>.</div>
                ${accessState.reason === 'awaiting_dayof_checkin' ? `
                  <div class="checkin-gate-box">
                    <div style="font-size:0.75rem;font-weight:600;margin-bottom:0.35rem;">☀️ Day-of Anti-Ghost Check-In: Still coming for ${escapeHtml(activeTx.Confirmed_Slot ? activeTx.Confirmed_Slot.label : 'today')}?</div>
                    <button type="button" class="submit-btn" style="width:100%;padding:0.48rem;font-size:0.78rem;" onclick="confirmBuyerDayOfCheckIn('${activeTx.TransactionID}')">
                      ✅ Yes, I'm Coming (Arm T-2h Address Release)
                    </button>
                  </div>
                ` : ''}
              </div>
            </div>
            ${demoControlsHTML}
          `;
        } else {
          const activeTrips = JSON.parse(localStorage.getItem('live_trips') || '[]');
          const runningTrip = activeTrips.find(tr => tr.txId === activeTx.TransactionID && tr.status !== 'Completed');
          const isCurbside = activeTx.Handoff_Mode === 'curbside_walkout' || nl?.pickup?.pickup_mode === 'curbside_walkout';
          addressSectionHTML = `
            <div class="pickup-address-card unlocked">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                <div class="pickup-address-label">📍 Pickup Address Unlocked</div>
                <button type="button" class="mini-copy-btn" onclick="copyPickupAddress('${escapeHtml(sellerAddress).replace(/'/g, "\\'")}')">📋 Copy</button>
              </div>
              <div class="pickup-address-value">${escapeHtml(sellerAddress)}</div>
              <div class="pickup-instructions-value" style="margin-top:0.35rem;font-size:0.76rem;color:var(--text-muted);">📝 ${escapeHtml(pickupInstructions)}</div>
              ${nl?.pickup?.public_prep_notes ? `<div style="margin-top:0.25rem;font-size:0.73rem;color:var(--accent-yellow);">🎒 Prep: ${escapeHtml(nl.pickup.public_prep_notes)}</div>` : ''}

              <div class="day-of-action-grid">
                <button type="button" class="submit-btn" style="padding:0.55rem;font-size:0.8rem;" onclick="updateBuyerEtaStatus('${activeTx.TransactionID}','on_my_way','${mapsUrl}')">
                  🧭 Navigate &amp; "On My Way"
                </button>
                <button type="button" id="start-trip-btn" class="chat-coord-btn" style="margin:0;padding:0.5rem;font-size:0.76rem;" onclick="startLiveTracking('${activeTx.TransactionID}')">
                  ${runningTrip ? '🛡️ Safety Link Active' : '🛡️ Live Safety Link'}
                </button>
              </div>

              <div class="curbside-arrival-box ${isCurbside ? 'featured' : ''}">
                <input type="text" id="pickup-vehicle-input-${activeTx.TransactionID}" class="form-input" style="font-size:0.76rem;padding:0.38rem 0.55rem;flex:1;"
                  value="${escapeHtml(activeTx.Buyer_Vehicle_Note || activeUser.default_vehicle_note || '')}"
                  placeholder="Car color/model (e.g. Blue Subaru)">
                <button type="button" class="curbside-here-btn" onclick="updateBuyerEtaStatus('${activeTx.TransactionID}','arrived_curbside')">
                  🚗 I'm Here!
                </button>
                <button type="button" class="late-chip-btn" onclick="updateBuyerEtaStatus('${activeTx.TransactionID}','running_late')" title="Notify running ~20m late">
                  ⏱️ +20m
                </button>
              </div>
            </div>
            ${porchPhotoHTML}
          `;
        }

        // Settlement Section (Shown prominently when Address is Unlocked!)
        const adj = getOrInitPickupAdjustState(activeTx);
        const tier = activeTx.Grandfathered_Tier_Level || (nl ? nl.Tier_Level : 5);
        const minQ = activeTx.min_qty || (nl ? nl.min_qty : 1);
        const isDecimalUom = ['lb', 'oz'].includes(uom);
        const stepDelta = isDecimalUom ? 0.5 : 1;
        const previewQty = adj.expanded
          ? adj.actualQty
          : ((typeof activeTx.Seller_Packed_Qty === 'number' && activeTx.Seller_Packed_Qty > 0 && !activeTx.Seller_Included_Extra)
            ? activeTx.Seller_Packed_Qty
            : agreedQty);
        const previewSettled = (Math.abs(previewQty - agreedQty) > 0.001)
          ? calculateFloorSettlement(previewQty, minQ, tier)
          : {
            actualQty: agreedQty,
            finalSeeds: activeTx.Token_Amount,
            finalBurn: activeTx.Burn_Amount || calculateBurn(tier),
            netToSeller: activeTx.Token_Amount - (activeTx.Burn_Amount || calculateBurn(tier))
          };
        const deltaSeeds = previewSettled.finalSeeds - activeTx.Token_Amount;
        const needExtraTopUp = deltaSeeds > 0 && totalSeeds < deltaSeeds;

        const adjusterBodyHTML = adj.expanded ? `
          <div class="settlement-adjuster-panel">
            <div class="form-subhint" style="margin-bottom:0.35rem;">Adjust actual paid quantity picked (proportional floor-rounded Seeds):</div>
            <div class="claim-bulk-stepper-row">
              <button type="button" class="qty-step-btn" onclick="stepPickupActualQty('${activeTx.TransactionID}', -${stepDelta}, ${isDecimalUom ? 0.25 : 1})">−</button>
              <div class="claim-bulk-center">
                <div class="claim-bulk-count">${escapeHtml(formatQtyUom(previewSettled.actualQty, uom))}</div>
                <div class="claim-bulk-qty">🌱 ${previewSettled.finalSeeds} Seeds total</div>
              </div>
              <button type="button" class="qty-step-btn" onclick="stepPickupActualQty('${activeTx.TransactionID}', ${stepDelta}, ${isDecimalUom ? 0.25 : 1})">+</button>
            </div>
            <div class="settlement-delta-pill ${deltaSeeds < 0 ? 'is-refund' : deltaSeeds > 0 ? 'is-extra' : ''}">
              ${deltaSeeds === 0
            ? `✓ Matches pre-authorized ${activeTx.Token_Amount} Seeds`
            : deltaSeeds < 0
              ? `💸 ${Math.abs(deltaSeeds)} unused Seed${Math.abs(deltaSeeds) !== 1 ? 's' : ''} will refund immediately to your wallet`
              : `➕ +${deltaSeeds} extra Seed${deltaSeeds !== 1 ? 's' : ''} deducted from your wallet (${totalSeeds} available)`}
            </div>
            ${deltaSeeds < 0 ? `
              <div class="meetup-note-chips" style="margin-top:0.4rem;">
                ${['Weighed less at pickup', 'Fewer items available', 'Some overripe', 'Agreed with seller'].map(r => `
                  <button type="button" class="mini-note-chip ${adj.reason === r ? 'active' : ''}" onclick="setPickupAdjustReason('${activeTx.TransactionID}','${r}')">${r}</button>
                `).join('')}
              </div>
            ` : ''}
            ${needExtraTopUp ? `
              <div class="inline-topup-card" style="margin-top:0.45rem;">
                <div class="inline-topup-title">Need +${deltaSeeds - totalSeeds} more Seed(s) for extra weight</div>
                <div class="inline-topup-btns">
                  <button type="button" class="inline-topup-btn" onclick="inlineTopUpSeeds(10, '4.99', 'pickup')">⚡ +10 Seeds ($4.99) Inline</button>
                </div>
              </div>
            ` : ''}
          </div>
        ` : '';

        const keypadHTML = requiresCode ? `
          <div style="margin-bottom:0.65rem;">
            <label style="font-size:0.7rem;text-transform:uppercase;color:var(--text-muted);margin-bottom:0.25rem;display:block;">Enter 4-digit bag code (${reasonLabel})</label>
            <div class="code-input-wrapper">
              <input type="text" class="code-input" maxlength="1" id="c1" oninput="moveFocus(this,'c2')" onkeydown="handleCodeKeydown(event,'c1',null)" onpaste="handleCodePaste(event)" inputmode="numeric">
              <input type="text" class="code-input" maxlength="1" id="c2" oninput="moveFocus(this,'c3')" onkeydown="handleCodeKeydown(event,'c2','c1')" onpaste="handleCodePaste(event)" inputmode="numeric">
              <input type="text" class="code-input" maxlength="1" id="c3" oninput="moveFocus(this,'c4')" onkeydown="handleCodeKeydown(event,'c3','c2')" onpaste="handleCodePaste(event)" inputmode="numeric">
              <input type="text" class="code-input" maxlength="1" id="c4" oninput="autoSubmitIfFull()" onkeydown="handleCodeKeydown(event,'c4','c3')" onpaste="handleCodePaste(event)" inputmode="numeric">
            </div>
            <div id="code-inline-error" class="vn-error-msg" style="display:none;text-align:center;margin-top:0.35rem;"></div>
          </div>
        ` : '';

        const settlementCardHTML = accessState.unlocked ? `
          <div class="verification-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;flex-wrap:wrap;gap:0.3rem;">
              <span style="font-size:0.76rem;font-weight:700;color:var(--accent-green);">
                ⚖️ Confirm Qty &amp; Release Seeds
              </span>
              <button type="button" class="adjust-qty-toggle-btn" onclick="togglePickupQtyAdjuster('${activeTx.TransactionID}')">
                ${adj.expanded ? '▴ Keep Agreed Qty' : '⚖️ Weight Changed? Adjust'}
              </button>
            </div>
            ${activeTx.Seller_Included_Extra ? `<div class="cushion-gift-note">🎁 ${escapeHtml(seller ? seller.Name.split(' ')[0] : 'Seller')} packed a little extra at no extra Seed charge!</div>` : ''}
            ${adjusterBodyHTML}
            ${keypadHTML}
            <button type="button" class="submit-btn" style="width:100%;" ${needExtraTopUp ? 'disabled' : ''} onclick="${requiresCode ? 'submitEnteredCode()' : 'confirmStandardPickup()'}">
              ✅ Confirm ${escapeHtml(formatQtyUom(previewSettled.actualQty, uom))} &amp; Release ${previewSettled.finalSeeds} Seeds
            </button>
          </div>
        ` : '';

        viewHTML = `
          <div class="pickup-card">
            ${timelineHTML}
            <div class="pickup-title-row">
              <h3>${isScheduledTx ? 'Approved Meetup Plan' : 'Instant Porch Pickup'}</h3>
              <span class="badge-status ${accessState.unlocked ? 'status-available' : 'status-pending'}">
                ${accessState.unlocked ? (activeTx.Porch_Ready ? 'Ready Now' : 'Spot Unlocked') : 'Scheduled'}
              </span>
            </div>

            <div class="pickup-item-row">
              <div class="pickup-item-thumb">${nl ? renderListingMediaHTML(nl, 'thumb') : PRESET_SVGS.tomato}</div>
              <div style="flex:1;">
                <div style="font-weight:600;font-size:0.9rem;">${escapeHtml(nl ? nl.Title : '')}</div>
                <div style="font-size:0.75rem;color:var(--text-muted);">From ${escapeHtml(seller ? seller.Name : '')}</div>
                <div style="font-size:0.75rem;color:var(--accent-green);margin-top:0.1rem;">
                  Agreed: <strong>${escapeHtml(agreedQtyLabel)}</strong> · ${activeTx.Token_Amount} Seeds in escrow
                </div>
                ${activeTx.Confirmed_Slot ? `
                  <div style="font-size:0.74rem;color:var(--text-main);margin-top:0.15rem;">
                    🗓️ <strong>${escapeHtml(activeTx.Confirmed_Slot.label)}</strong>
                    <button type="button" class="ics-mini-link" onclick="downloadMeetupIcs('${activeTx.TransactionID}')">📅 .ics</button>
                  </div>
                ` : ''}
                ${activeTx.Seller_Approval_Note ? `<div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.1rem;">💬 "${escapeHtml(activeTx.Seller_Approval_Note)}"</div>` : ''}
              </div>
            </div>

            ${addressSectionHTML}
            ${settlementCardHTML}

            <div style="display:flex;gap:0.45rem;margin-top:0.65rem;flex-wrap:wrap;">
              <button type="button" class="chat-coord-btn" style="flex:1;margin:0;" onclick="openChatFromTx('${activeTx.TransactionID}')">💬 Message ${escapeHtml(seller ? seller.Name.split(' ')[0] : 'Seller')}</button>
              ${isScheduledTx ? `<button type="button" class="chat-coord-btn" style="margin:0;" onclick="openRescheduleModal('${activeTx.TransactionID}')">📅 Reschedule</button>` : ''}
              ${!activeTx.Porch_Ready || !accessState.unlocked ? `
                <button type="button" class="chat-coord-btn danger-outline" style="margin:0;" onclick="declineOrCancelMeetup('${activeTx.TransactionID}','buyer')">❌ Cancel</button>
              ` : `
                <button type="button" class="chat-coord-btn danger-outline" style="margin:0;" onclick="openReportModal('${seller ? seller.UserID : ''}','${escapeHtml(seller ? seller.Name : 'Seller')}')">⚠️ Bag Issue</button>
              `}
            </div>
          </div>
        `;
      } else {
        // Seller view of Pending_Pickup
        const buyerName = buyer ? buyer.Name : 'Buyer';
        const netToSeller = activeTx.Token_Amount - (activeTx.Burn_Amount || 0);
        const isDecimalSellerUom = ['lb', 'oz'].includes(uom);
        const etaBanner = activeTx.Buyer_Eta_Status === 'arrived_curbside'
          ? `<div class="live-arrival-alert">🚗 <strong>${escapeHtml(buyerName)} is HERE!</strong> ${activeTx.Buyer_Vehicle_Note ? `Vehicle: <strong>${escapeHtml(activeTx.Buyer_Vehicle_Note)}</strong>` : 'Waiting curbside / at spot'}</div>`
          : activeTx.Buyer_Eta_Status === 'running_late'
            ? `<div class="live-arrival-alert warn">⏱️ <strong>${escapeHtml(buyerName.split(' ')[0])}</strong> is running ~20 mins late.</div>`
            : activeTx.Buyer_Eta_Status === 'on_my_way'
              ? `<div class="live-arrival-alert info">🧭 <strong>${escapeHtml(buyerName.split(' ')[0])}</strong> tapped Navigate &amp; is on the way!</div>`
              : '';

        const sellerCodeHTML = requiresCode ? `
          <div class="verification-box">
            <span style="font-size:0.7rem;text-transform:uppercase;color:var(--text-muted);display:block;margin-bottom:0.25rem;">Write this 4-digit code on the bag</span>
            <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:0.45rem;">🔒 ${reasonLabel}</div>
            <div class="code-display">${activeTx.Verification_Code}</div>
          </div>
        ` : `
          <div class="verification-box">
            <div style="font-size:0.78rem;color:var(--accent-green);font-weight:600;margin-bottom:0.25rem;">⚡ 1-Tap Handoff — No Sharpie Code Needed</div>
            <p style="font-size:0.74rem;color:var(--text-muted);line-height:1.4;">
              ${escapeHtml(buyerName.split(' ')[0])} will confirm final quantity &amp; release Seeds right from their phone at handoff.
            </p>
          </div>
        `;

        const porchReadyControlsHTML = activeTx.Porch_Ready ? `
          <div class="pickup-instructions-card" style="border-color:rgba(74,222,128,0.35);margin-bottom:0.65rem;">
            <div class="pickup-instructions-label" style="color:var(--accent-green);">✅ Marked Picked &amp; Ready</div>
            <div class="pickup-instructions-value">
              Packed: <strong>${escapeHtml(formatQtyUom(activeTx.Seller_Packed_Qty || agreedQty, uom))}</strong>${activeTx.Seller_Included_Extra ? ' (includes free cushion 🎁)' : ''}.
            </div>
          </div>
          ${porchPhotoHTML}
        ` : `
          <div class="seller-pack-box">
            <div class="pickup-instructions-label">🧺 Harvest &amp; Pack Prep</div>
            <div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.35rem;">
              <div style="flex:1;">
                <label for="seller-packed-qty-${activeTx.TransactionID}" style="font-size:0.68rem;color:var(--text-muted);">Packed Qty (${escapeHtml(uom)})</label>
                <input type="number" id="seller-packed-qty-${activeTx.TransactionID}" class="form-input" style="font-size:0.78rem;padding:0.38rem;"
                  value="${activeTx.Seller_Packed_Qty || agreedQty}" min="${isDecimalSellerUom ? 0.25 : 1}" max="${Math.max(agreedQty * 2, agreedQty + 5)}" step="${isDecimalSellerUom ? 0.25 : 1}">
              </div>
              <label class="chemfree-toggle-row" style="flex:1.3;font-size:0.72rem;margin-top:0.9rem;">
                <input type="checkbox" id="seller-extra-cushion-${activeTx.TransactionID}" checked>
                <span>🎁 Added "little extra" (don't charge extra)</span>
              </label>
            </div>
            <div style="display:flex;gap:0.45rem;margin-top:0.5rem;">
              <button class="submit-btn" style="flex:1;padding:0.52rem;font-size:0.8rem;" onclick="markPorchReady('${activeTx.TransactionID}')">
                🧺 Mark Picked &amp; Ready
              </button>
              <label class="submit-btn porch-photo-btn" style="padding:0.52rem;font-size:0.8rem;">
                📸 Drop Photo
                <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="handlePorchPhotoSelected('${activeTx.TransactionID}', this)">
              </label>
            </div>
          </div>
        `;

        viewHTML = `
          <div class="pickup-card">
            ${timelineHTML}
            <div class="pickup-title-row">
              <h3>${isScheduledTx ? 'Confirmed Meetup' : 'Porch Escrow'}</h3>
              <span class="badge-status status-escrow">${activeTx.Porch_Ready ? 'Ready' : (accessState.unlocked ? 'Spot Shared' : 'Address Locked')}</span>
            </div>
            ${etaBanner}
            <div class="pickup-item-row">
              <div class="pickup-item-thumb">${nl ? renderListingMediaHTML(nl, 'thumb') : PRESET_SVGS.tomato}</div>
              <div style="flex:1;">
                <div style="font-weight:600;font-size:0.9rem;">${escapeHtml(nl ? nl.Title : '')}</div>
                <div style="font-size:0.75rem;color:var(--text-muted);">Buyer: <strong>${escapeHtml(buyerName)}</strong></div>
                <div style="font-size:0.75rem;color:var(--accent-green);margin-top:0.1rem;">Reserved: ${escapeHtml(agreedQtyLabel)} · Est. payout: +${netToSeller} Seeds</div>
                ${activeTx.Confirmed_Slot ? `<div style="font-size:0.74rem;margin-top:0.12rem;">🗓️ <strong>${escapeHtml(activeTx.Confirmed_Slot.label)}</strong></div>` : ''}
                ${isScheduledTx ? `<div style="font-size:0.7rem;color:var(--text-muted);margin-top:0.1rem;">${accessState.unlocked ? '🔓 Address unlocked to buyer (within 2h window)' : `🔒 Your address stays hidden until 2h before meetup${activeTx.Requires_DayOf_Checkin && !activeTx.Buyer_DayOf_Checked_In ? ' + buyer check-in' : ''}`}</div>` : ''}
              </div>
            </div>

            ${porchReadyControlsHTML}
            ${sellerCodeHTML}

            <div style="display:flex;gap:0.45rem;margin-top:0.55rem;">
              <button class="chat-coord-btn" style="flex:1;margin:0;" onclick="openChatFromTx('${activeTx.TransactionID}')">💬 Message ${escapeHtml(buyerName.split(' ')[0])}</button>
              <button class="chat-coord-btn danger-outline" style="margin:0;" onclick="declineOrCancelMeetup('${activeTx.TransactionID}','seller')">🍂 Cancel &amp; Refund</button>
            </div>
          </div>
        `;
      }
    }

    verificationScreen.innerHTML = `
      <h2 style="font-family:var(--font-display);font-size:1.25rem;">Meetup &amp; Pickup</h2>
      ${qualityClaimsBannerHTML}
      ${switcherHTML}
      ${viewHTML}
      ${pendingReviewHTML}
    `;
  }

  const total = await computeUserAvailableSeeds(activeUser.UserID);
  const allLedger = await getLedger();
  let earnedDisplay = activeUser.Seed_Balance_Earned || 0;
  let purchasedDisplay = activeUser.Seed_Balance_Purchased || 0;

  allLedger.forEach(entry => {
    if (entry.Status !== 'Success' || entry.Type === 'Quality_Refund') return;
    if (entry.SellerID === activeUser.UserID && entry.BuyerID !== 'system') {
      earnedDisplay += entry.Token_Amount - (entry.Burn_Amount || 0);
    }
    if (entry.SellerID === activeUser.UserID && entry.BuyerID === 'system') {
      purchasedDisplay += entry.Token_Amount;
    }
  });

  const walletTotalEls = document.querySelectorAll('#wallet-total-bal, #wallet-total-bal-screen');
  walletTotalEls.forEach(el => el.innerText = total);

  const earnedEl = document.getElementById('earned-bal');
  if (earnedEl) earnedEl.innerText = earnedDisplay + ' Seeds';

  const purchasedEl = document.getElementById('purchased-bal');
  if (purchasedEl) purchasedEl.innerText = purchasedDisplay + ' Seeds';

  await renderWalletLedger(activeUser.UserID);

  renderProfileScreen(activeUser);

  await renderConsoleData();
}

function renderPorchPickupExplainer() {
  return `
    <div class="explainer-card">
      <h3 style="font-family:var(--font-display);font-size:0.95rem;margin-bottom:0.75rem;">How Dual-Mode Pickup Works</h3>
      <div class="explainer-steps">
        <div class="explainer-step">
          <div class="step-num">1</div>
          <div>
            <strong>Instant Porch or Scheduled Meetup</strong>
            <p>Pre-bagged items unlock immediately. For fresh harvests, pick 1 preferred time (+ optional backups) from the seller's Profile Mini-Calendar.</p>
          </div>
        </div>
        <div class="explainer-step">
          <div class="step-num">2</div>
          <div>
            <strong>Seller Approval &amp; T-2h Privacy Unlock</strong>
            <p>Seller approves 1 slot. You receive email reminders, and the exact address unlocks automatically 2 hours before meetup (once checked in).</p>
          </div>
        </div>
        <div class="explainer-step">
          <div class="step-num">3</div>
          <div>
            <strong>Porch Grab or Curbside Walk-Out</strong>
            <p>Navigate in 1 tap or tap "🚗 I'm Here" with your saved vehicle tag for effortless roadside handoff.</p>
          </div>
        </div>
        <div class="explainer-step">
          <div class="step-num">4</div>
          <div>
            <strong>Confirm Actual Qty &amp; Floor-Rounded Seeds</strong>
            <p>Confirm agreed weight in 1 tap — or adjust actual picked weight with instant proportional floor-rounded Seed settlement &amp; refund.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ════════════════════════════════════════════════════════════════════════════
// VERIFIED NEIGHBOR BADGE & VERIFICATION SYSTEM
// Legal note: Words "safe", "trusted", "background checked" are banned from
// all user-facing copy. Use "verified" only, always with description of what
// was checked. BadgeTooltip must include the required liability disclosure.
// California ICRAA note: If criminal background checks are ever added, ICRAA
// requires separate written consent + dispute process. Get legal review first.
// ════════════════════════════════════════════════════════════════════════════

function getVerificationTier(user) {
  if (!user) return 'unverified';
  if (user.email_verified && user.phone_verified && (user.identity_verified || user.address_verified)) return 'full';
  if (user.email_verified && user.phone_verified && user.verification_tier === 'referred' &&
    user.bypass_expires_at && new Date(user.bypass_expires_at) > new Date()) {
    return 'referred';
  }
  if (user.email_verified && user.phone_verified) return 'phone_verified';
  return 'unverified';
}

function getBadgeStatus(user) {
  const tier = getVerificationTier(user);
  if (tier === 'full') return 'Verified Neighbor';
  // NOTE TO FUTURE DEVS: Do NOT shorten "Referred & Phone Verified" to "Verified"
  // in any redesign. The referred tier is a weaker claim — this is a liability
  // surface if copy drifts.
  if (tier === 'referred') return 'Referred & Phone Verified';
  if (tier === 'phone_verified') return 'Phone Verified';
  return 'unverified';
}

function renderBadgeHTML(user, compact = false) {
  const tier = getVerificationTier(user);
  if (tier === 'full') {
    const isMailMethod = user.verification_method === 'address_mail' || (user.address_verified && !user.identity_verified);
    const tooltipText = isMailMethod
      ? 'Phone number and US residential address verified via physical mail. Identity not independently confirmed via ID.<br><br><strong>This is not a criminal background check.</strong>'
      : 'Phone number verified. Identity confirmed via government ID.<br><br><strong>This is not a criminal background check.</strong>';
    const tooltip = compact ? '' : `<div class="vn-badge-tooltip">${tooltipText}</div>`;
    return `<span class="vn-badge vn-badge-full${compact ? ' vn-badge-compact' : ''}" tabindex="0" aria-label="Verified Neighbor">
      <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      ${compact ? 'Verified' : 'Verified Neighbor'}${tooltip}</span>`;
  }
  if (tier === 'referred') {
    const expiry = user.bypass_expires_at ? new Date(user.bypass_expires_at).toLocaleDateString() : '';
    const tooltip = compact ? '' : `<div class="vn-badge-tooltip">Phone number verified. Identity not independently confirmed — vouched for by a Verified Neighbor. Referral expires ${expiry}.<br><br><strong>This is not a criminal background check.</strong></div>`;
    return `<span class="vn-badge vn-badge-referred${compact ? ' vn-badge-compact' : ''}" tabindex="0" aria-label="Referred and Phone Verified">
      🤝 ${compact ? 'Referred' : 'Referred & Phone Verified'}${tooltip}</span>`;
  }
  if (tier === 'phone_verified') {
    const tooltip = compact ? '' : `<div class="vn-badge-tooltip">Mobile phone verified via carrier check. Complete Govt ID or 15-day US Mail verification for full Verified Neighbor status.</div>`;
    return `<span class="vn-badge vn-badge-phone${compact ? ' vn-badge-compact' : ''}" tabindex="0" aria-label="Phone Verified">
      📱 ${compact ? 'Phone' : 'Phone Verified'}${tooltip}</span>`;
  }
  return compact ? '' : `<span class="vn-badge vn-badge-unverified">🌱 New Neighbor</span>`;
}

function hasNumericRating(val) {
  return typeof val === 'number' && !isNaN(val) && val > 0;
}

function renderStars(rating) {
  if (!hasNumericRating(rating)) {
    return `<span class="profile-stars profile-stars-na"><span class="stars-icons">★</span> NA</span>`;
  }
  // Map 3-point average to display icon and label
  const POINT_ICONS = { 1: '😕', 2: '👍', 3: '🌟' };
  const POINT_NAMES = { 1: 'Needs Improvement', 2: 'Good', 3: 'Exceptional' };
  const rounded = Math.round(rating); // 1, 2, or 3
  const clamped = Math.max(1, Math.min(3, rounded));
  const icon = POINT_ICONS[clamped];
  const name = POINT_NAMES[clamped];
  return `<span class="profile-stars"><span class="stars-icons">${icon}</span> ${name}</span>`;
}

function renderTrustSignals(user) {
  const pickups = user.completed_pickups_count || 0;
  const rating = renderStars(user.average_rating);
  const memberSince = user.account_created_at
    ? new Date(user.account_created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : null;
  if (!memberSince && pickups === 0 && !hasNumericRating(user.average_rating)) {
    return `<div class="trust-signals-card"><span class="trust-signals-new">🌱 New neighbor — no completed pickups yet · ★ NA</span></div>`;
  }
  const parts = [];
  if (memberSince) parts.push(`🌱 Member since ${memberSince}`);
  if (pickups > 0) parts.push(`${pickups} pickup${pickups !== 1 ? 's' : ''} completed`);
  if (rating) parts.push(rating);
  return `<div class="trust-signals-card">${parts.join(' · ')}</div>`;
}

function renderVerificationProgress(user) {
  const step1Done = !!user.email_verified;
  const step2Done = !!user.phone_verified;
  const step3Done = !!(user.identity_verified || user.address_verified);
  const step3PendingMail = !step3Done && user.address_verification_status === 'pending_mail';
  const step3Title = user.address_verified
    ? 'US Mail Address'
    : (step3PendingMail ? 'Mail (In Transit)' : 'ID or US Mail');
  const step3Sub = step3Done
    ? 'Complete ✓'
    : step3PendingMail
      ? 'Est. ~15 days'
      : step2Done
        ? 'Choose path'
        : 'Optional / Step-up';
  return `
    <div class="vn-stepper">
      <div class="vn-stepper-step ${step1Done ? 'done' : 'active'}">
        <div class="vn-step-circle">${step1Done ? '✓' : '1'}</div>
        <div class="vn-step-label">
          <div class="vn-step-title">Email</div>
          <div class="vn-step-sub">${step1Done ? 'Complete ✓' : 'Required'}</div>
        </div>
      </div>
      <div class="vn-stepper-connector ${step1Done ? 'done' : ''}"></div>
      <div class="vn-stepper-step ${step2Done ? 'done' : step1Done ? 'active' : ''}">
        <div class="vn-step-circle">${step2Done ? '✓' : '2'}</div>
        <div class="vn-step-label">
          <div class="vn-step-title">Phone</div>
          <div class="vn-step-sub">${step2Done ? 'Complete ✓' : step1Done ? 'Required' : 'Step 1 first'}</div>
        </div>
      </div>
      <div class="vn-stepper-connector ${step2Done ? 'done' : ''}"></div>
      <div class="vn-stepper-step ${step3Done ? 'done' : step2Done ? 'active' : ''}">
        <div class="vn-step-circle">${step3Done ? '✓' : '3'}</div>
        <div class="vn-step-label">
          <div class="vn-step-title">${step3Title}</div>
          <div class="vn-step-sub">${step3Sub}</div>
        </div>
      </div>
    </div>`;
}

function getDaysUntilExpiry(user) {
  if (!user.bypass_expires_at) return null;
  const ms = new Date(user.bypass_expires_at) - new Date();
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

// ── Mock Email Verification Provider ─────────────────────────────────────────
// Replace sendCode/verifyCode with Firebase sendEmailVerification or SendGrid OTP in production.
const EmailOTPProvider = {
  _pending: {},
  async sendCode(email) {
    const clean = (email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    console.log(`[EmailOTPProvider] Sending verification code to ${clean} — demo code: ${VERIFICATION_CONFIG.EMAIL_OTP_DEV_CODE}`);
    this._pending[clean] = VERIFICATION_CONFIG.EMAIL_OTP_DEV_CODE;
    return { success: true, email: clean };
  },
  async verifyCode(email, code) {
    const clean = (email || '').trim().toLowerCase();
    const expected = this._pending[clean];
    if (!expected) return { success: false, error: 'No code sent for this email. Please request a new code.' };
    if (code !== expected) return { success: false, error: 'Incorrect email verification code.' };
    delete this._pending[clean];
    return { success: true };
  }
};

let _verifyEmail = '';
let _verifyEmailOTPSent = false;

async function startEmailVerification(email) {
  const result = await EmailOTPProvider.sendCode(email);
  if (!result.success) { showVerifyError(result.error); return; }
  _verifyEmail = result.email;
  _verifyEmailOTPSent = true;
  renderVerifyScreen_EmailOTPEntry();
}

async function confirmEmailOTP(code) {
  if (!_verifyEmail || !_verifyEmailOTPSent) { showVerifyError('Please request a code first.'); return; }
  const result = await EmailOTPProvider.verifyCode(_verifyEmail, code);
  if (!result.success) { showVerifyError(result.error || 'Incorrect code.'); highlightOTPError(); return; }
  const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
  const idx = users.findIndex(u => u.UserID === active.UserID);
  if (idx === -1) return;
  users[idx].email_verified = true;
  users[idx].email_verified_at = new Date().toISOString();
  users[idx].Email = _verifyEmail;
  await saveUsers(users);
  _verifyEmail = '';
  _verifyEmailOTPSent = false;
  await updateUI();
  if (!users[idx].phone_verified) {
    renderVerifyScreen_PhoneEntry();
  } else {
    renderVerifyScreen_MethodChoice();
  }
}

async function renderVerifyScreen_EmailEntry() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  const user = await getActiveUser();
  const pendingRef = sessionStorage.getItem('pendingReferrerId');
  const refBanner = pendingRef
    ? `<div class="vn-locked-address-card" style="margin-bottom:0.65rem;">🤝 <strong>Referral Link Active:</strong> Verify your email &amp; phone to unlock 45-day Referred Neighbor access.</div>`
    : '';
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Get Verified</h2>
    <div id="vn-stepper-area"></div>
    ${refBanner}
    <div class="vn-id-explainer">
      <div style="font-size:1.5rem;margin-bottom:0.4rem;">✉️</div>
      <div style="font-weight:600;margin-bottom:0.25rem;font-size:0.9rem;">Step 1: Verify your email address</div>
      <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;">Required for account recovery, meetup `.ics` calendar invites, and T-2h address unlock alerts.</div>
    </div>
    <div class="vn-phone-form">
      <label style="font-size:0.73rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.3rem;">Email Address</label>
      <input type="email" class="form-input" id="vn-email-input" value="${escapeHtml(user.Email || '')}" placeholder="you@example.com">
      <div id="vn-phone-error" class="vn-error-msg"></div>
      <button class="submit-btn" onclick="handleSendEmailOTP()" style="margin-top:0.65rem;">
        ✉️ Send Email Code
      </button>
    </div>
    <div style="margin-top:0.65rem;text-align:center;">
      <button onclick="navigateTo('profile')" style="background:none;border:none;color:var(--text-muted);font-size:0.78rem;cursor:pointer;">← Back to Profile</button>
    </div>`;
  fillStepperArea();
}

function renderVerifyScreen_EmailOTPEntry() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Verify Email</h2>
    <div id="vn-stepper-area"></div>
    <div class="vn-id-explainer">
      <div style="font-size:1.5rem;margin-bottom:0.4rem;">📩</div>
      <div style="font-weight:600;margin-bottom:0.25rem;font-size:0.9rem;">Enter the 6-digit email code</div>
      <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;">
        Sent to <strong>${escapeHtml(_verifyEmail)}</strong><br>
        <em style="color:var(--accent-green);font-size:0.73rem;">Demo: use code ${VERIFICATION_CONFIG.EMAIL_OTP_DEV_CODE}</em>
      </div>
    </div>
    <div class="vn-phone-form">
      <input type="text" class="form-input" id="vn-email-otp-input" maxlength="6" inputmode="numeric" placeholder="654321" style="text-align:center;letter-spacing:0.25em;font-weight:700;font-size:1.05rem;">
      <div id="vn-phone-error" class="vn-error-msg"></div>
      <button class="submit-btn" onclick="handleConfirmEmailOTP()" style="margin-top:0.5rem;">✅ Verify Email &amp; Continue</button>
    </div>
    <div style="margin-top:0.55rem;text-align:center;">
      <button onclick="renderVerifyScreen_EmailEntry()" style="background:none;border:none;color:var(--text-muted);font-size:0.78rem;cursor:pointer;">← Change Email</button>
    </div>`;
  fillStepperArea();
  setTimeout(() => document.getElementById('vn-email-otp-input')?.focus(), 50);
}

function handleSendEmailOTP() {
  const el = document.getElementById('vn-email-input');
  if (el) startEmailVerification(el.value.trim());
}

function handleConfirmEmailOTP() {
  const code = (document.getElementById('vn-email-otp-input')?.value || '').trim();
  if (code.length < 6) { showVerifyError('Please enter all 6 digits.'); return; }
  confirmEmailOTP(code);
}

// ── Mock Phone OTP + Carrier Line-Type Provider ──────────────────────────────
// Replace sendOTP/verifyOTP with Twilio Verify and checkCarrierLineType with Twilio Lookup in production.
const PhoneOTPProvider = {
  _pending: {},
  async checkCarrierLineType(phoneNumber) {
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 10) return { valid: false, error: 'Please enter a valid 10-digit US phone number.' };
    // Reject obvious toll-free / VoIP demo prefixes
    const area = digits.slice(-10, -7);
    if (['800', '888', '877', '866', '855', '844', '833', '000'].includes(area) || digits.endsWith('0199')) {
      return { valid: false, error: 'VoIP / virtual or toll-free numbers are not supported. Please use a mobile SIM number.' };
    }
    console.log(`[PhoneOTPProvider] Carrier lookup passed for ${phoneNumber} (lineType: mobile)`);
    return { valid: true, lineType: 'mobile' };
  },
  async sendOTP(phoneNumber) {
    console.log(`[PhoneOTPProvider] Sending OTP to ${phoneNumber} — demo code: ${VERIFICATION_CONFIG.OTP_DEV_CODE}`);
    this._pending[phoneNumber] = VERIFICATION_CONFIG.OTP_DEV_CODE;
    return { success: true };
  },
  async verifyOTP(phoneNumber, code) {
    const expected = this._pending[phoneNumber];
    if (!expected) return { success: false, error: 'No code sent for this number. Please request a new code.' };
    if (code !== expected) return { success: false, error: 'Incorrect code. Please try again.' };
    delete this._pending[phoneNumber];
    return { success: true };
  }
};

// ── US Address Geocoder & 25-Mile Haversine Geo-Fence ────────────────────────
const US_ZIP_COORDS_CACHE = {
  '95123': { lat: 37.2431, lng: -121.8350 }, // San Jose (Blossom Hill)
  '95050': { lat: 37.3541, lng: -121.9552 }, // Santa Clara
  '94086': { lat: 37.3688, lng: -122.0363 }, // Sunnyvale
  '95014': { lat: 37.3230, lng: -122.0322 }, // Cupertino
  '94040': { lat: 37.3861, lng: -122.0839 }, // Mountain View
  '94301': { lat: 37.4419, lng: -122.1430 }, // Palo Alto
  '94102': { lat: 37.7790, lng: -122.4194 }, // San Francisco (~45 mi from 95050)
  '94607': { lat: 37.8044, lng: -122.2712 }, // Oakland (~42 mi from 95050)
  '90001': { lat: 33.9731, lng: -118.2479 }, // Los Angeles (~300+ mi)
  '10001': { lat: 40.7506, lng: -73.9971 }   // New York (~2500+ mi)
};

function geocodeUSAddress({ zip, city }) {
  const cleanZip = String(zip || '').trim().slice(0, 5);
  if (US_ZIP_COORDS_CACHE[cleanZip]) return US_ZIP_COORDS_CACHE[cleanZip];
  // Deterministic fallback based on 3-digit US ZIP prefix so distant ZIPs accurately fail >25mi check
  const num = parseInt(cleanZip, 10);
  if (!isNaN(num)) {
    const prefix = Math.floor(num / 100);
    // Bay Area 940-951 cluster around 37.35, -121.95; other prefixes offset proportionally
    const lat = 37.35 + (950 - prefix) * 0.12;
    const lng = -121.95 + ((num % 100) - 50) * 0.015;
    return { lat, lng };
  }
  return { lat: 37.3541, lng: -121.9552 };
}

function haversineMiles(lat1, lng1, lat2, lng2) {
  const toRad = d => (d * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function validateMeetupAddressWithinRadius(user, candidateAddr) {
  if (!user || !user.address_verified || !user.verified_lat_lng) {
    return { valid: true, distanceMiles: 0 };
  }
  const candCoords = geocodeUSAddress(candidateAddr || {});
  const dist = haversineMiles(
    user.verified_lat_lng.lat,
    user.verified_lat_lng.lng,
    candCoords.lat,
    candCoords.lng
  );
  if (dist > VERIFICATION_CONFIG.MAX_MEETUP_RADIUS_MILES) {
    return {
      valid: false,
      distanceMiles: Math.round(dist * 10) / 10,
      error: `Meetup address is ~${Math.round(dist)} miles away — must be within ${VERIFICATION_CONFIG.MAX_MEETUP_RADIUS_MILES} miles of your verified address (${user.verified_address?.city || ''}, ${user.verified_address?.zip || ''}).`
    };
  }
  return { valid: true, distanceMiles: Math.round(dist * 10) / 10 };
}

// ── Mock Physical US Mail Address Verification Provider (Lob / PostGrid Adapter) ──
const AddressMailProvider = {
  async requestMailCode(userId, addr) {
    const street = (addr.street || '').trim();
    const city = (addr.city || '').trim();
    const state = (addr.state || 'CA').trim().toUpperCase();
    const zip = (addr.zip || '').trim();
    if (!street || !city || !/^\d{5}$/.test(zip)) {
      return { success: false, error: 'Please enter a valid US street address, city, and 5-digit ZIP code.' };
    }
    const now = new Date();
    const eta = new Date(now.getTime() + VERIFICATION_CONFIG.MAIL_VERIFICATION_DAYS * 86400 * 1000);
    const devCode = VERIFICATION_CONFIG.MAIL_DEV_CODE;
    const latLng = geocodeUSAddress({ street, city, state, zip });
    console.log(`[AddressMailProvider] Postcard queued for ${userId} -> ${street}, ${city}, ${state} ${zip} (ETA 15 days, demo code: ${devCode})`);
    return {
      success: true,
      devCode,
      requestedAt: now.toISOString(),
      etaAt: eta.toISOString(),
      normalizedAddress: { street, city, state, zip },
      latLng
    };
  }
};

// ── Mock Identity Verification Provider (KYC Adapter) ───────────────────────
// Swap IdentityVerificationProvider methods with real Persona / Stripe Identity SDK.
// PII NOTE: Raw ID images and selfies must NEVER be stored beyond the verification
// session. This adapter stores ONLY pass/fail result + matched first name/last-initial.
const IdentityVerificationProvider = {
  async startVerification(userId) {
    // Production: initialize Persona Inquiry or Stripe Identity VerificationSession here
    // PII — do not persist ID images or selfie captures beyond this session
    const sessionId = 'mock-kyc-' + generateUUID();
    console.log(`[IdentityVerificationProvider] Session ${sessionId} started for ${userId}`);
    return { sessionId };
  },
  async getResult(sessionId) {
    // STUB: Simulates KYC provider response. In production: poll Persona or Stripe.
    // Returns ONLY minimal data — NOT raw images (data minimization)
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ status: 'approved', matchedName: 'Demo User', ageOver18: true, confidence: 0.97 });
      }, 2500);
    });
  }
};

let _verifyPhone = '';
let _verifyOTPSent = false;
let _verifySessionId = '';
let _otpResendTimer = null;

async function startPhoneVerification(phone) {
  const carrierCheck = await PhoneOTPProvider.checkCarrierLineType(phone);
  if (!carrierCheck.valid) { showVerifyError(carrierCheck.error); return; }
  _verifyPhone = phone;
  const result = await PhoneOTPProvider.sendOTP(phone);
  if (!result.success) { showVerifyError('Could not send verification code. Please try again.'); return; }
  _verifyOTPSent = true;
  renderVerifyScreen_OTPEntry();
}

async function confirmPhoneOTP(code) {
  if (!_verifyPhone || !_verifyOTPSent) { showVerifyError('Please request a code first.'); return; }
  const result = await PhoneOTPProvider.verifyOTP(_verifyPhone, code);
  if (!result.success) { showVerifyError(result.error || 'Incorrect code.'); highlightOTPError(); return; }
  const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
  const idx = users.findIndex(u => u.UserID === active.UserID);
  if (idx === -1) return;
  users[idx].phone_verified = true;
  users[idx].phone_verified_at = new Date().toISOString();
  if (users[idx].verification_tier === 'unverified') {
    users[idx].verification_tier = 'phone_verified';
  }
  await saveUsers(users);

  // Wire pending ?ref= referral link automatically after phone verification
  const pendingRef = sessionStorage.getItem('pendingReferrerId');
  if (pendingRef && pendingRef !== users[idx].UserID) {
    const refRes = await applyReferralBypass(users[idx].UserID, pendingRef);
    if (refRes.success) {
      sessionStorage.removeItem('pendingReferrerId');
      showAppToast('🤝 Referral applied! 45-day Referred Neighbor status unlocked.', 'success');
    }
  }

  _verifyPhone = ''; _verifyOTPSent = false;
  await updateUI();
  renderVerifyScreen_MethodChoice();
}

async function startIDVerification() {
  const active = await getActiveUser();
  const { sessionId } = await IdentityVerificationProvider.startVerification(active.UserID);
  _verifySessionId = sessionId;
  renderVerifyScreen_IDCapture();
}

async function submitIDCapture() {
  if (!_verifySessionId) { showVerifyError('Session expired. Please start over.'); return; }
  renderVerifyScreen_IDProcessing();
  const result = await IdentityVerificationProvider.getResult(_verifySessionId);
  _verifySessionId = '';
  const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
  const idx = users.findIndex(u => u.UserID === active.UserID);
  if (idx === -1) return;
  if (result.status === 'approved') {
    // Store ONLY pass/fail + matched name (first + last-initial) — NOT raw images
    users[idx].identity_verified = true;
    users[idx].identity_verified_at = new Date().toISOString();
    users[idx].identity_matched_name = result.matchedName;
    users[idx].verification_method = 'govt_id';
    users[idx].verification_tier = 'full';
    await saveUsers(users);
    renderVerifyScreen_Success();
  } else if (result.status === 'review') {
    renderVerifyScreen_Review();
  } else {
    renderVerifyScreen_Rejected();
  }
}

function generateReferralLink(userId) {
  const base = window.location.origin + window.location.pathname;
  return `${base}?ref=${btoa(userId)}`;
}

async function applyReferralBypass(referredUserId, referrerUserId) {
  // NOTE: Only fully-verified (tier==='full') users can extend a bypass.
  // Bypass cannot cascade — referred users cannot refer others to bypass status.
  const users = await getUsers();
  const referrer = users.find(u => u.UserID === referrerUserId);
  const referred = users.find(u => u.UserID === referredUserId);
  if (!referrer || !referred) return { success: false, error: 'User not found.' };
  if (getVerificationTier(referrer) !== 'full') return { success: false, error: 'Only Verified Neighbors can extend a referral.' };
  if ((referrer.referral_bypass_count || 0) >= VERIFICATION_CONFIG.MAX_REFERRAL_BYPASSES_PER_USER) {
    return { success: false, error: 'No referral slots remaining.' };
  }
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + VERIFICATION_CONFIG.REFERRAL_BYPASS_DAYS);
  referred.verification_tier = 'referred';
  referred.bypass_expires_at = expiry.toISOString();
  referred.referred_by_user_id = referrerUserId;
  referrer.referral_bypass_count = (referrer.referral_bypass_count || 0) + 1;
  await saveUsers(users);
  scheduleBypassExpiryCheck(referred);
  return { success: true };
}

function scheduleBypassExpiryCheck(user) {
  // DEMO: simulates background daily cron. Production: replace with Cloud Function on schedule.
  if (!user.bypass_expires_at) return;
  const msUntilExpiry = new Date(user.bypass_expires_at) - new Date();
  if (msUntilExpiry <= 0) return;
  setTimeout(async () => {
    const users = await getUsers();
    const fresh = users.find(u => u.UserID === user.UserID);
    if (fresh && getVerificationTier(fresh) === 'referred') {
      fresh.verification_tier = 'unverified';
      fresh.bypass_expires_at = null;
      await saveUsers(users);
      console.log(`[BypassExpiry] ${fresh.Name} referral expired — downgraded to unverified.`);
      await updateUI();
    }
  }, Math.min(msUntilExpiry, 2147483647));
}

async function reportUser(reportedUserId, reason, freeText) {
  if (!db) return { success: false, error: 'Database not ready.' };
  const [activeUser, users] = await Promise.all([getActiveUser(), getUsers()]);
  const reported = users.find(u => u.UserID === reportedUserId);
  const report = {
    reportId: generateUUID(),
    reportedUserId,
    reportedUserName: reported ? reported.Name : 'Unknown',
    reportedUserTier: reported ? getVerificationTier(reported) : 'unverified',
    // If reported user is on the referred tier, log referrer ID for admin review
    // (surfaced to trust & safety admins only — NOT to the reported user)
    reportedUserReferrerId: reported ? (reported.referred_by_user_id || null) : null,
    reporterUserId: activeUser.UserID,
    reason, freeText: freeText || '',
    createdAt: new Date().toISOString(),
    status: 'pending_review'
  };
  try {
    await db.collection('reports').doc(report.reportId).set(report);
    console.log('[ReportUser] Filed:', report.reportId);
    return { success: true };
  } catch (err) {
    console.error('[ReportUser] Failed:', err);
    return { success: false, error: err.message };
  }
}

// ── Verification Screen Renderers ────────────────────────────────────────────

function renderVerifyScreen_PhoneEntry() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  const pendingRef = sessionStorage.getItem('pendingReferrerId');
  const refBanner = pendingRef
    ? `<div class="vn-locked-address-card" style="margin-bottom:0.65rem;">🤝 <strong>Referral Link Active:</strong> Verify your mobile phone to unlock 45-day Referred Neighbor access immediately.</div>`
    : '';
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Get Verified</h2>
    <div id="vn-stepper-area"></div>
    ${refBanner}
    <div class="vn-id-explainer">
      <div style="font-size:1.5rem;margin-bottom:0.4rem;">📱</div>
      <div style="font-weight:600;margin-bottom:0.25rem;font-size:0.9rem;">Step 2: Verify your mobile phone</div>
      <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;">We run a quick carrier check (no VoIP/burner numbers) and send a 6-digit code. Your number is never shared with neighbors.</div>
    </div>
    <div class="vn-phone-form">
      <label style="font-size:0.73rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.3rem;">Mobile Phone Number</label>
      <input type="tel" class="form-input vn-phone-input" id="vn-phone-input" placeholder="(415) 555-0123" inputmode="tel" maxlength="14">
      <div id="vn-phone-error" class="vn-error-msg"></div>
      <button class="submit-btn" onclick="handleSendOTP()" style="margin-top:0.65rem;">
        📲 Send Verification Code
      </button>
    </div>
    <div style="margin-top:0.65rem;text-align:center;">
      <button onclick="navigateTo('profile')" style="background:none;border:none;color:var(--text-muted);font-size:0.78rem;cursor:pointer;">← Back to Profile</button>
    </div>`;
  fillStepperArea();
}

function renderVerifyScreen_OTPEntry() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Get Verified</h2>
    <div id="vn-stepper-area"></div>
    <div class="vn-id-explainer">
      <div style="font-size:1.5rem;margin-bottom:0.4rem;">📲</div>
      <div style="font-weight:600;margin-bottom:0.25rem;font-size:0.9rem;">Enter the 6-digit code</div>
      <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;">
        Sent to <strong>${_verifyPhone}</strong><br>
        <em style="color:var(--accent-green);font-size:0.73rem;">Demo: use code ${VERIFICATION_CONFIG.OTP_DEV_CODE}</em>
      </div>
    </div>
    <div class="otp-input-row">
      <input class="otp-box" type="text" maxlength="1" inputmode="numeric" id="otp0" oninput="moveOTPFocus(0)">
      <input class="otp-box" type="text" maxlength="1" inputmode="numeric" id="otp1" oninput="moveOTPFocus(1)">
      <input class="otp-box" type="text" maxlength="1" inputmode="numeric" id="otp2" oninput="moveOTPFocus(2)">
      <input class="otp-box" type="text" maxlength="1" inputmode="numeric" id="otp3" oninput="moveOTPFocus(3)">
      <input class="otp-box" type="text" maxlength="1" inputmode="numeric" id="otp4" oninput="moveOTPFocus(4)">
      <input class="otp-box" type="text" maxlength="1" inputmode="numeric" id="otp5" oninput="moveOTPFocus(5, true)">
    </div>
    <div id="vn-phone-error" class="vn-error-msg"></div>
    <button class="submit-btn" onclick="handleConfirmOTP()" style="width:100%;margin-top:0.5rem;">✅ Verify Code</button>
    <div style="margin-top:0.5rem;text-align:center;">
      <span id="otp-resend-countdown" style="font-size:0.78rem;color:var(--text-muted);"></span>
      <button id="otp-resend-btn" onclick="handleResendOTP()" style="display:none;background:none;border:none;color:var(--accent-green);font-size:0.78rem;cursor:pointer;">Resend code</button>
    </div>`;
  fillStepperArea();
  startOTPResendTimer();
  setTimeout(() => document.getElementById('otp0')?.focus(), 50);
}

async function renderVerifyScreen_MethodChoice() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  const user = await getActiveUser();
  if (user.address_verification_status === 'pending_mail') {
    renderVerifyScreen_MailPending();
    return;
  }
  const hasJIT = Boolean(_jitReturnCallback);
  const jitButtonLabel = _jitActionType === 'list'
    ? '🚀 Publish My Listing Now →'
    : _jitActionType === 'claim'
      ? '🌾 Continue Claiming Item →'
      : _jitActionType === 'message'
        ? '💬 Continue to Messages →'
        : 'Continue to My Action →';
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Email &amp; Phone Verified! 🎉</h2>
    <div id="vn-stepper-area"></div>
    ${hasJIT ? `
      <div class="vn-locked-address-card" style="margin-bottom:0.65rem;">
        <div style="font-weight:700;margin-bottom:0.25rem;">✅ You're ready to trade!</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.5rem;">Your email and mobile phone are verified.</div>
        <button class="submit-btn" style="width:100%;" onclick="resumeJITActionAfterPhone()">${jitButtonLabel}</button>
      </div>` : ''}
    <div class="vn-id-explainer" style="margin-bottom:0.5rem;">
      <div style="font-weight:600;margin-bottom:0.25rem;font-size:0.88rem;">Optional Step 3: Become a Verified Neighbor</div>
      <div style="font-size:0.76rem;color:var(--text-muted);line-height:1.45;">Earn the <strong>Verified Neighbor</strong> badge &amp; unlock 5 referral slots via either path:</div>
    </div>
    <div class="vn-method-choice-grid">
      <button type="button" class="vn-method-card" onclick="renderVerifyScreen_IDExplainer()">
        <div class="vn-method-head">
          <span>🪪 Option A: Government ID + Selfie</span>
          <span class="vn-method-eta">Instant / &lt; 24h</span>
        </div>
        <div class="vn-method-desc">Fastest path. Uses a one-time ID &amp; selfie check. Raw images are never stored by MyYardBasket.</div>
      </button>
      <button type="button" class="vn-method-card" onclick="renderVerifyScreen_MailEntry()">
        <div class="vn-method-head">
          <span>📬 Option B: US Mail Address Code</span>
          <span class="vn-method-eta is-slow">~15 Days</span>
        </div>
        <div class="vn-method-desc">No ID upload needed. We mail a physical code to your US address. Locks your verified address &amp; limits meetups within 25 miles.</div>
      </button>
    </div>
    <div style="margin-top:0.85rem;display:flex;flex-direction:column;gap:0.45rem;">
      <button onclick="navigateTo('feed')" style="background:none;border:1px solid var(--border-color);border-radius:8px;padding:0.55rem;color:var(--text-muted);font-size:0.78rem;cursor:pointer;">Do Step 3 Later — Back to Feed</button>
    </div>`;
  fillStepperArea();
}

async function renderVerifyScreen_MailEntry() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  const user = await getActiveUser();
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">US Mail Verification</h2>
    <div id="vn-stepper-area"></div>
    <div class="vn-id-explainer">
      <div style="font-size:1.5rem;margin-bottom:0.35rem;">📬</div>
      <div style="font-weight:600;margin-bottom:0.3rem;font-size:0.9rem;">Verify your US home address (~15 days)</div>
      <div style="font-size:0.76rem;color:var(--text-muted);line-height:1.5;">
        We'll physically mail a postcard with a secret code to this address. Once verified:<br>
        • <strong>This address is permanently locked</strong> (cannot be modified).<br>
        • <strong>All meetup addresses must be within 25 miles</strong> of it.
      </div>
    </div>
    <div class="vn-phone-form" style="gap:0.55rem;">
      <div>
        <label style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">US Street Address</label>
        <input type="text" class="form-input" id="vn-mail-street" value="${escapeHtml(user.Street_Address || '')}" placeholder="e.g. 310 Sunflower Ave">
      </div>
      <div style="display:grid;grid-template-columns:1.2fr 0.6fr 0.8fr;gap:0.45rem;">
        <div>
          <label style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">City</label>
          <input type="text" class="form-input" id="vn-mail-city" value="${escapeHtml(user.City || '')}" placeholder="Sunnyvale">
        </div>
        <div>
          <label style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">State</label>
          <input type="text" class="form-input" id="vn-mail-state" value="${escapeHtml(user.State || 'CA')}" maxlength="2" placeholder="CA">
        </div>
        <div>
          <label style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;">ZIP</label>
          <input type="text" class="form-input" id="vn-mail-zip" value="${escapeHtml(user.Zip || '')}" maxlength="5" inputmode="numeric" placeholder="94086">
        </div>
      </div>
      <div id="vn-phone-error" class="vn-error-msg"></div>
      <button class="submit-btn" onclick="handleRequestMailCode()" style="margin-top:0.25rem;">✉️ Mail Verification Code (15 Days)</button>
    </div>
    <div style="margin-top:0.55rem;text-align:center;">
      <button onclick="renderVerifyScreen_MethodChoice()" style="background:none;border:none;color:var(--text-muted);font-size:0.78rem;cursor:pointer;">← Choose Another Method</button>
    </div>`;
  fillStepperArea();
}

async function handleRequestMailCode() {
  const street = document.getElementById('vn-mail-street')?.value || '';
  const city = document.getElementById('vn-mail-city')?.value || '';
  const state = document.getElementById('vn-mail-state')?.value || 'CA';
  const zip = document.getElementById('vn-mail-zip')?.value || '';
  const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
  const idx = users.findIndex(u => u.UserID === active.UserID);
  if (idx === -1) return;
  const res = await AddressMailProvider.requestMailCode(users[idx].UserID, { street, city, state, zip });
  if (!res.success) {
    showVerifyError(res.error);
    return;
  }
  users[idx].address_verification_status = 'pending_mail';
  users[idx].address_mail_requested_at = res.requestedAt;
  users[idx].address_mail_eta_at = res.etaAt;
  users[idx].address_mail_dev_code = res.devCode;
  users[idx].verified_address = res.normalizedAddress;
  users[idx].verified_lat_lng = res.latLng;
  await saveUsers(users);
  renderVerifyScreen_MailPending();
}

async function renderVerifyScreen_MailPending() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  const user = await getActiveUser();
  const addr = user.verified_address || { street: user.Street_Address, city: user.City, state: user.State || 'CA', zip: user.Zip };
  const etaStr = user.address_mail_eta_at ? new Date(user.address_mail_eta_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'in ~15 days';
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Postcard On The Way</h2>
    <div id="vn-stepper-area"></div>
    <div class="vn-mail-pending-card">
      <div style="font-weight:700;margin-bottom:0.25rem;">📬 Mailed to: ${escapeHtml(addr.street)}, ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} ${escapeHtml(addr.zip)}</div>
      <div style="font-size:0.75rem;color:var(--text-muted);">Estimated arrival: <strong>${etaStr}</strong> (~15 days). You can keep browsing &amp; trading with your Phone Verified access while you wait.</div>
      <button type="button" onclick="demoSimulateMailArrival()" style="margin-top:0.55rem;background:rgba(245,158,11,0.2);border:1px solid rgba(245,158,11,0.45);color:#fbbf24;border-radius:8px;padding:0.35rem 0.65rem;font-size:0.72rem;font-weight:600;cursor:pointer;">
        ⏩ Demo: Simulate Postcard Arrival (Reveal Code)
      </button>
    </div>
    <div class="vn-phone-form">
      <label style="font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;">Enter Code From Postcard</label>
      <input type="text" class="form-input" id="vn-mail-code-input" placeholder="e.g. MAIL8492" style="text-transform:uppercase;letter-spacing:0.1em;font-weight:700;text-align:center;">
      <div id="vn-phone-error" class="vn-error-msg"></div>
      <button class="submit-btn" onclick="handleVerifyMailCode()" style="margin-top:0.5rem;">✅ Confirm Address Code</button>
    </div>
    <div style="margin-top:0.65rem;text-align:center;">
      <button onclick="navigateTo('profile')" style="background:none;border:none;color:var(--text-muted);font-size:0.78rem;cursor:pointer;">← Back to Profile</button>
    </div>`;
  fillStepperArea();
}

async function demoSimulateMailArrival() {
  const user = await getActiveUser();
  const code = user.address_mail_dev_code || VERIFICATION_CONFIG.MAIL_DEV_CODE;
  const input = document.getElementById('vn-mail-code-input');
  if (input) input.value = code;
  showAppToast(`📬 Postcard delivered (Demo)! Code filled: ${code}`, 'success');
}

async function handleVerifyMailCode() {
  const entered = (document.getElementById('vn-mail-code-input')?.value || '').trim().toUpperCase();
  const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
  const idx = users.findIndex(u => u.UserID === active.UserID);
  if (idx === -1) return;
  const user = users[idx];
  const expected = (user.address_mail_dev_code || VERIFICATION_CONFIG.MAIL_DEV_CODE).toUpperCase();
  if (!entered || entered !== expected) {
    showVerifyError('Invalid postcard code. Check your letter and try again.');
    return;
  }
  user.address_verified = true;
  user.address_verified_at = new Date().toISOString();
  user.address_verification_status = 'verified';
  user.verification_method = 'address_mail';
  user.verification_tier = 'full';
  // Lock Street_Address / City / State / Zip to verified_address if not already set
  if (user.verified_address) {
    user.Street_Address = user.verified_address.street;
    user.City = user.verified_address.city;
    user.State = user.verified_address.state;
    user.Zip = user.verified_address.zip;
  }
  await saveUsers(users);
  renderVerifyScreen_Success();
}

function renderVerifyScreen_IDExplainer() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Get Verified</h2>
    <div id="vn-stepper-area"></div>
    <div class="vn-id-explainer">
      <div style="font-size:1.75rem;margin-bottom:0.5rem;">🪪</div>
      <div style="font-weight:600;margin-bottom:0.4rem;font-size:0.9rem;">Step 2: Confirm your identity</div>
      <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.6;">
        You'll photograph a government ID and take a quick selfie. This confirms you're a real person in this community.<br><br>
        <strong>We never see your ID after this check.</strong> Only a pass/fail result and your first name are stored — images are not retained.
        <br><br>
        <span style="font-size:0.7rem;opacity:0.7;">This is not a criminal background check.</span>
      </div>
    </div>
    <button class="submit-btn" onclick="startIDVerification()" style="margin-top:0.5rem;">📷 Start Identity Check</button>
    <div style="margin-top:0.5rem;text-align:center;">
      <button onclick="navigateTo('profile')" style="background:none;border:none;color:var(--text-muted);font-size:0.78rem;cursor:pointer;">← Do this later</button>
    </div>`;
  fillStepperArea();
}

function renderVerifyScreen_IDCapture() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Identity Check</h2>
    <div id="vn-stepper-area"></div>
    <div class="vn-id-camera">
      <div class="vn-camera-viewfinder">
        <div class="vn-camera-corner tl"></div><div class="vn-camera-corner tr"></div>
        <div class="vn-camera-corner bl"></div><div class="vn-camera-corner br"></div>
        <div style="text-align:center;color:rgba(255,255,255,0.65);font-size:0.82rem;padding:1rem;">
          <div style="font-size:2rem;margin-bottom:0.4rem;">🪪</div>
          Position your government ID<br>within the frame
        </div>
      </div>
      <!-- PII — do not persist ID images or selfie beyond the verification session -->
      <p style="font-size:0.72rem;color:var(--text-muted);text-align:center;margin-top:0.6rem;line-height:1.4;">Your ID is sent directly to our verification provider and is never stored by MyYardBasket.</p>
    </div>
    <button class="submit-btn" onclick="submitIDCapture()" style="width:100%;margin-top:0.5rem;">📷 Capture & Submit</button>`;
  fillStepperArea();
}

function renderVerifyScreen_IDProcessing() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  screen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">Identity Check</h2>
    <div class="vn-id-processing">
      <div class="vn-spinner"></div>
      <div style="margin-top:1rem;font-weight:600;">Checking your identity…</div>
      <div style="font-size:0.78rem;color:var(--text-muted);margin-top:0.4rem;">This usually takes a few seconds.</div>
    </div>`;
}

async function renderVerifyScreen_Success() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  const user = await getActiveUser();
  const isMail = user.verification_method === 'address_mail' || (user.address_verified && !user.identity_verified);
  const subText = isMail
    ? `Your phone and US residential address are verified via mail. Your verified address is now locked, and meetup addresses must stay within ${VERIFICATION_CONFIG.MAX_MEETUP_RADIUS_MILES} miles.`
    : 'Your phone and identity are verified. Your badge is now active on your profile and listings.';
  const disclosureText = isMail
    ? 'This confirms your phone and US residential address. This is not a criminal background check.'
    : 'This confirms your phone and that you\'re a real person. This is not a criminal background check.';
  screen.innerHTML = `
    <div class="vn-result-card vn-result-success">
      <div style="font-size:2.5rem;margin-bottom:0.65rem;">✅</div>
      <h3 style="font-family:var(--font-display);font-size:1.05rem;color:var(--text-main);margin-bottom:0.4rem;">You're a Verified Neighbor!</h3>
      <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;margin-bottom:0.75rem;">${subText}</p>
      <p style="font-size:0.68rem;color:var(--text-muted);opacity:0.8;margin-bottom:1rem;">${disclosureText}</p>
      <button onclick="navigateTo('profile')" style="background:var(--accent-green);color:var(--bg-main);border:none;padding:0.65rem 1.5rem;border-radius:8px;font-weight:700;font-size:0.88rem;cursor:pointer;width:100%;">← View My Profile</button>
    </div>`;
  updateUI();
}

function renderVerifyScreen_Review() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  screen.innerHTML = `
    <div class="vn-result-card vn-result-review">
      <div style="font-size:2.5rem;margin-bottom:0.65rem;">⏳</div>
      <h3 style="font-family:var(--font-display);font-size:1.05rem;color:var(--text-main);margin-bottom:0.4rem;">We're double-checking your info</h3>
      <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;margin-bottom:1rem;">This usually takes under 24 hours. You can keep browsing MyYardBasket while we review.</p>
      <button onclick="navigateTo('feed')" style="background:var(--primary);color:#fff;border:none;padding:0.65rem 1.5rem;border-radius:8px;font-weight:700;font-size:0.88rem;cursor:pointer;width:100%;">Continue Browsing →</button>
    </div>`;
}

function renderVerifyScreen_Rejected() {
  const screen = document.getElementById('verify-identity-screen');
  if (!screen) return;
  screen.innerHTML = `
    <div class="vn-result-card vn-result-rejected">
      <div style="font-size:2.5rem;margin-bottom:0.65rem;">❌</div>
      <h3 style="font-family:var(--font-display);font-size:1.05rem;color:var(--text-main);margin-bottom:0.4rem;">Couldn't verify your identity</h3>
      <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.5;margin-bottom:1rem;">Make sure your ID is well-lit and your selfie matches. You can try again.</p>
      <button onclick="renderVerifyScreen_IDExplainer()" style="background:var(--accent-terracotta);color:#fff;border:none;padding:0.65rem 1.5rem;border-radius:8px;font-weight:700;font-size:0.88rem;cursor:pointer;width:100%;">Try Again</button>
    </div>`;
}

async function fillStepperArea() {
  const user = await getActiveUser();
  const el = document.getElementById('vn-stepper-area');
  if (el) el.outerHTML = renderVerificationProgress(user);
}

function moveOTPFocus(index, isLast = false) {
  const box = document.getElementById(`otp${index}`);
  if (!box || box.value.length < 1) return;
  if (!isLast) { const next = document.getElementById(`otp${index + 1}`); if (next) next.focus(); }
  else handleConfirmOTP();
}

function handleSendOTP() {
  const el = document.getElementById('vn-phone-input');
  if (el) startPhoneVerification(el.value.trim());
}

function handleConfirmOTP() {
  const code = [0, 1, 2, 3, 4, 5].map(i => { const el = document.getElementById(`otp${i}`); return el ? el.value : ''; }).join('');
  if (code.length < 6) { showVerifyError('Please enter all 6 digits.'); return; }
  confirmPhoneOTP(code);
}

function handleResendOTP() {
  if (_verifyPhone) { PhoneOTPProvider.sendOTP(_verifyPhone); document.getElementById('otp-resend-btn').style.display = 'none'; startOTPResendTimer(); }
}

function startOTPResendTimer() {
  let secs = VERIFICATION_CONFIG.OTP_RESEND_COOLDOWN_SECONDS;
  if (_otpResendTimer) clearInterval(_otpResendTimer);
  _otpResendTimer = setInterval(() => {
    const cd = document.getElementById('otp-resend-countdown');
    const btn = document.getElementById('otp-resend-btn');
    if (!cd) { clearInterval(_otpResendTimer); return; }
    if (secs > 0) { cd.textContent = `Resend in ${secs}s`; secs--; }
    else { cd.textContent = ''; if (btn) btn.style.display = 'inline'; clearInterval(_otpResendTimer); }
  }, 1000);
}

function showVerifyError(msg) {
  const el = document.getElementById('vn-phone-error');
  if (el) { el.textContent = msg; }
}

function highlightOTPError() {
  document.querySelectorAll('.otp-box').forEach(b => b.classList.add('error'));
  setTimeout(() => document.querySelectorAll('.otp-box').forEach(b => b.classList.remove('error')), 1500);
}

function openReportModal(reportedUserId, reportedUserName) {
  const overlay = document.getElementById('report-modal-overlay');
  if (!overlay) return;
  overlay.dataset.reportedId = reportedUserId;
  const nameEl = overlay.querySelector('.report-target-name');
  if (nameEl) nameEl.textContent = reportedUserName;
  const submitted = overlay.querySelector('.report-submitted-state');
  const form = overlay.querySelector('.report-form-state');
  if (submitted) submitted.style.display = 'none';
  if (form) form.style.display = 'block';
  const reasonEl = overlay.querySelector('#report-reason');
  const textEl = overlay.querySelector('#report-freetext');
  if (reasonEl) reasonEl.value = '';
  if (textEl) textEl.value = '';
  overlay.classList.add('active');
}

function closeReportModal() {
  const overlay = document.getElementById('report-modal-overlay');
  if (overlay) overlay.classList.remove('active');
}

async function submitReport() {
  const overlay = document.getElementById('report-modal-overlay');
  if (!overlay) return;
  const reportedId = overlay.dataset.reportedId;
  const reason = overlay.querySelector('#report-reason')?.value;
  const freeText = overlay.querySelector('#report-freetext')?.value.trim();
  if (!reason) { alert('Please select a reason.'); return; }
  const result = await reportUser(reportedId, reason, freeText);
  if (result.success) {
    const blockCb = overlay.querySelector('#report-block-user');
    if (blockCb && blockCb.checked) {
      const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
      const idx = users.findIndex(u => u.UserID === active.UserID);
      if (idx !== -1) {
        const blocked = Array.isArray(users[idx].blocked_user_ids) ? users[idx].blocked_user_ids : [];
        if (!blocked.includes(reportedId)) {
          blocked.push(reportedId);
          users[idx].blocked_user_ids = blocked;
          await saveUsers(users);
          await updateUI();
        }
      }
    }
    const form = overlay.querySelector('.report-form-state');
    const submitted = overlay.querySelector('.report-submitted-state');
    if (form) form.style.display = 'none';
    if (submitted) submitted.style.display = 'flex';
    setTimeout(closeReportModal, 2500);
  } else {
    alert('Could not file report: ' + (result.error || 'Unknown error.'));
  }
}

// ── First-Run Trust Primer, JIT Verification Gate & Demo Reset ───────────────
let _jitReturnCallback = null;
let _jitActionType = null;

function maybeShowTrustPrimer() {
  if (localStorage.getItem('myb_onboarded_v1')) return;
  const overlay = document.getElementById('trust-primer-overlay');
  if (overlay) overlay.classList.add('active');
}

function dismissTrustPrimer() {
  localStorage.setItem('myb_onboarded_v1', '1');
  const overlay = document.getElementById('trust-primer-overlay');
  if (overlay) overlay.classList.remove('active');
}

function requireVerificationForAction(user, actionType, onResume) {
  const tier = getVerificationTier(user);
  if (tier !== 'unverified') return true;
  _jitReturnCallback = typeof onResume === 'function' ? onResume : null;
  _jitActionType = actionType || null;
  const overlay = document.getElementById('jit-verify-overlay');
  const titleEl = document.getElementById('jit-verify-title');
  const bodyEl = document.getElementById('jit-verify-body');
  const copyByAction = {
    claim: 'Before reserving a neighbor’s produce or unlocking their pickup address, please verify your email & mobile phone (~1 min). This keeps porch pickups safe and blocks burner accounts.',
    list: 'Before publishing a listing to your neighborhood zone, please verify your email & mobile phone (~1 min) so neighbors know they’re trading with a real person.',
    message: 'Before messaging a neighbor, please verify your email & mobile phone (~1 min) to prevent spam and anonymous accounts.'
  };
  if (titleEl) titleEl.textContent = '🛡️ Email & Phone Verification Needed';
  const ctaEl = document.getElementById('jit-verify-cta');
  if (ctaEl) ctaEl.textContent = user.email_verified ? 'Verify Phone (30 sec) →' : 'Verify Email & Phone (~1 min) →';
  if (bodyEl) bodyEl.textContent = copyByAction[actionType] || copyByAction.claim;
  if (overlay) overlay.classList.add('active');
  return false;
}

function closeJITVerifyModal() {
  const overlay = document.getElementById('jit-verify-overlay');
  if (overlay) overlay.classList.remove('active');
}

function proceedToJITVerification() {
  closeJITVerifyModal();
  navigateTo('verify-identity');
}

function resumeJITActionAfterPhone() {
  const cb = _jitReturnCallback;
  _jitReturnCallback = null;
  _jitActionType = null;
  if (cb) cb();
  else navigateTo('feed');
}

async function resetDemoOnboardingUser() {
  const users = await getUsers();
  const charlieIdx = users.findIndex(u => u.UserID === 'u3-charlie-uuid-3333');
  if (charlieIdx !== -1) {
    users[charlieIdx] = {
      ...users[charlieIdx],
      email_verified: false,
      email_verified_at: null,
      phone_verified: false,
      phone_verified_at: null,
      identity_verified: false,
      identity_matched_name: null,
      address_verified: false,
      address_verification_status: 'none',
      address_mail_requested_at: null,
      address_mail_eta_at: null,
      address_mail_dev_code: null,
      verified_address: null,
      verified_lat_lng: null,
      verification_method: null,
      verification_tier: 'unverified',
      bypass_expires_at: null,
      referred_by_user_id: null
    };
    await saveUsers(users);
  }
  localStorage.removeItem('myb_onboarded_v1');
  await setActiveUserIdx(2);
  showAppToast('↺ Charlie reset to Unverified! Try claiming an item or opening Profile → Get Verified.', 'info');
}

async function copyReferralLink() {
  const user = await getActiveUser();
  const link = generateReferralLink(user.UserID);
  const btn = document.getElementById('copy-referral-btn');
  try {
    await navigator.clipboard.writeText(link);
    if (btn) { btn.textContent = '✓ Copied!'; setTimeout(() => { btn.textContent = '🔗 Copy Referral Link'; }, 2000); }
  } catch { alert('Referral link: ' + link); }
}

async function setPickupMode(mode, btnEl) {
  document.querySelectorAll('.pickup-mode-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
  const idx = users.findIndex(u => u.UserID === active.UserID);
  if (idx === -1) return;
  users[idx].pickup_mode = mode;
  await saveUsers(users);
}

// Temporary draft state for Profile Availability Mini-Calendar edits
let _profileCalDraft = null;
let _profileCalDraftUserId = null;

function ensureProfileCalDraft(user) {
  if (!_profileCalDraft || _profileCalDraftUserId !== user.UserID) {
    const base = normalizeAvailabilityCalendar(user);
    _profileCalDraft = {
      preset: base.preset,
      active_days: [...base.active_days],
      start_hour: base.start_hour,
      end_hour: base.end_hour,
      blocked_dates: [...base.blocked_dates]
    };
    _profileCalDraftUserId = user.UserID;
  }
  return _profileCalDraft;
}

function toggleProfileCalDay(dayKey) {
  if (!_profileCalDraft) return;
  const idx = _profileCalDraft.active_days.indexOf(dayKey);
  if (idx >= 0) {
    if (_profileCalDraft.active_days.length <= 1) return; // Keep at least 1 active day
    _profileCalDraft.active_days.splice(idx, 1);
  } else {
    _profileCalDraft.active_days.push(dayKey);
  }
  _profileCalDraft.preset = 'custom';
  refreshProfileMiniCalendarDOM();
}

function applyProfileCalPreset(presetId) {
  if (!_profileCalDraft) return;
  _profileCalDraft.preset = presetId;
  if (presetId === 'after_work') {
    _profileCalDraft.active_days = ['mon', 'tue', 'thu', 'fri'];
    _profileCalDraft.start_hour = 16;
    _profileCalDraft.end_hour = 20;
  } else if (presetId === 'before_sunset') {
    _profileCalDraft.active_days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    _profileCalDraft.start_hour = 9;
    _profileCalDraft.end_hour = 18;
  } else if (presetId === 'after_work_weekends') {
    _profileCalDraft.active_days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    _profileCalDraft.start_hour = 16;
    _profileCalDraft.end_hour = 20;
  } else if (presetId === 'weekends') {
    _profileCalDraft.active_days = ['sat', 'sun'];
    _profileCalDraft.start_hour = 10;
    _profileCalDraft.end_hour = 18;
  }
  refreshProfileMiniCalendarDOM();
}

function onProfileCalHourChange() {
  if (!_profileCalDraft) return;
  const sEl = document.getElementById('profile-cal-start');
  const eEl = document.getElementById('profile-cal-end');
  let s = parseInt(sEl ? sEl.value : '16', 10);
  let e = parseInt(eEl ? eEl.value : '20', 10);
  if (isNaN(s)) s = 16;
  if (isNaN(e)) e = 20;
  if (e <= s) e = Math.min(22, s + 1);
  _profileCalDraft.start_hour = s;
  _profileCalDraft.end_hour = e;
  _profileCalDraft.preset = 'custom';
  refreshProfileMiniCalendarDOM();
}

function toggleProfileBlockedDate(dateIso) {
  if (!_profileCalDraft) return;
  const idx = _profileCalDraft.blocked_dates.indexOf(dateIso);
  if (idx >= 0) _profileCalDraft.blocked_dates.splice(idx, 1);
  else _profileCalDraft.blocked_dates.push(dateIso);
  refreshProfileMiniCalendarDOM();
}

function renderProfileMiniCalendarInnerHTML(cal) {
  const summary = formatAvailabilitySummary(cal);
  const hourOptsStart = [];
  const hourOptsEnd = [];
  for (let h = 7; h <= 20; h++) {
    hourOptsStart.push(`<option value="${h}" ${cal.start_hour === h ? 'selected' : ''}>${formatHour12(h)}</option>`);
  }
  for (let h = 8; h <= 21; h++) {
    hourOptsEnd.push(`<option value="${h}" ${cal.end_hour === h ? 'selected' : ''}>${formatHour12(h)}</option>`);
  }

  // Upcoming 7 days blackout pills
  const now = new Date();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const upcomingDaysHTML = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const iso = toLocalDateIso(d);
    const dayMeta = CALENDAR_DAYS.find(x => x.jsDay === d.getDay());
    const isBlocked = cal.blocked_dates.includes(iso);
    const isDayActive = dayMeta && cal.active_days.includes(dayMeta.key);
    const lbl = i === 0 ? 'Today' : `${dayMeta ? dayMeta.label : ''} ${monthNames[d.getMonth()]} ${d.getDate()}`;
    return `
      <button type="button" class="mini-cal-date-chip ${isBlocked ? 'is-blocked' : (isDayActive ? 'is-open' : 'is-off')}" onclick="toggleProfileBlockedDate('${iso}')" title="${isBlocked ? 'Tap to unblock date' : 'Tap to block date (out of town)'}">
        <span>${lbl}</span>
        <small>${isBlocked ? '🚫 Off' : (isDayActive ? '✓ Open' : '—')}</small>
      </button>
    `;
  }).join('');

  return `
    <div class="mini-cal-summary-row">
      <span class="mini-cal-summary-label">Baseline Schedule:</span>
      <span class="mini-cal-summary-pill">🗓️ ${escapeHtml(summary)}</span>
    </div>
    <div class="mini-cal-presets">
      <button type="button" class="mini-cal-preset-btn ${cal.preset === 'after_work' ? 'active' : ''}" onclick="applyProfileCalPreset('after_work')">🌆 M/T/Th/F 4–8 PM</button>
      <button type="button" class="mini-cal-preset-btn ${cal.preset === 'before_sunset' ? 'active' : ''}" onclick="applyProfileCalPreset('before_sunset')">🌅 Daily 9 AM–6 PM</button>
      <button type="button" class="mini-cal-preset-btn ${cal.preset === 'weekends' ? 'active' : ''}" onclick="applyProfileCalPreset('weekends')">🌞 Sat/Sun 10–6</button>
    </div>
    <div class="mini-cal-days-row" role="group" aria-label="Available days of week">
      ${CALENDAR_DAYS.map(d => {
    const on = cal.active_days.includes(d.key);
    return `<button type="button" class="mini-cal-day-btn ${on ? 'active' : ''}" onclick="toggleProfileCalDay('${d.key}')">${d.short}</button>`;
  }).join('')}
    </div>
    <div class="mini-cal-hours-row">
      <div>
        <label for="profile-cal-start">From</label>
        <select id="profile-cal-start" class="form-input" onchange="onProfileCalHourChange()">${hourOptsStart.join('')}</select>
      </div>
      <div>
        <label for="profile-cal-end">To</label>
        <select id="profile-cal-end" class="form-input" onchange="onProfileCalHourChange()">${hourOptsEnd.join('')}</select>
      </div>
    </div>
    <div class="mini-cal-blackout-block">
      <div class="form-subhint" style="margin-bottom:0.3rem;">Upcoming 7 Days (tap any day to block/unblock if away):</div>
      <div class="mini-cal-date-strip">${upcomingDaysHTML}</div>
    </div>
  `;
}

function refreshProfileMiniCalendarDOM() {
  const box = document.getElementById('profile-mini-calendar-box');
  if (box && _profileCalDraft) {
    box.innerHTML = renderProfileMiniCalendarInnerHTML(_profileCalDraft);
  }
  const winEl = document.getElementById('profile-default-window');
  if (winEl && _profileCalDraft) {
    winEl.value = formatAvailabilitySummary(_profileCalDraft);
  }
}

function renderProfileScreen(user) {
  const profileScreen = document.getElementById('profile-screen');
  if (!profileScreen) return;

  const tier = getVerificationTier(user);
  const daysLeft = getDaysUntilExpiry(user);
  const calDraft = ensureProfileCalDraft(user);

  const bypassBanner = (tier === 'referred' && daysLeft !== null) ? `
    <div class="bypass-expiry-banner" ${daysLeft <= 7 ? 'style="border-color:var(--accent-terracotta)"' : ''}>
      <span class="bypass-banner-text">
        ${daysLeft <= 7
      ? `⚠️ Your referral verification expires in ${daysLeft} day${daysLeft !== 1 ? 's' : ''} — complete ID verification to keep your badge.`
      : `🤝 Referral verification expires in ${daysLeft} days. Complete ID verification to become a Verified Neighbor.`}
      </span>
      <button class="submit-btn" onclick="navigateTo('verify-identity')" style="font-size:0.75rem;padding:0.4rem 0.8rem;margin-top:0.4rem;width:100%;">Complete Verification →</button>
    </div>` : '';

  const referralSection = tier === 'full' ? `
    <div class="profile-section-label">Referral Slots</div>
    <div class="referral-slots-card">
      <div class="referral-slots-indicator">
        <span>Slots used:</span>
        <div class="referral-slots-pips">${Array.from({ length: VERIFICATION_CONFIG.MAX_REFERRAL_BYPASSES_PER_USER }, (_, i) =>
    `<div class="referral-pip ${i < (user.referral_bypass_count || 0) ? 'used' : 'free'}"></div>`).join('')}</div>
        <span class="referral-slots-count">${user.referral_bypass_count || 0}/${VERIFICATION_CONFIG.MAX_REFERRAL_BYPASSES_PER_USER} used</span>
      </div>
      <button id="copy-referral-btn" class="referral-copy-btn" onclick="copyReferralLink()">🔗 Copy Referral Link</button>
      <p style="font-size:0.7rem;color:var(--text-muted);margin-top:0.45rem;line-height:1.4;">Invite a neighbor. They'll get 45-day referral verification while they complete the full check.</p>
    </div>` : '';

  const invitedByTag = user.referred_by_user_id ? `<div class="invited-by-tag">🤝 Joined via referral</div>` : '';
  const gp = normalizeUserGardenProfile(user);
  const defaultFulfillment = user.default_fulfillment_mode || 'porch_instant';

  const mailPendingBanner = (!user.address_verified && user.address_verification_status === 'pending_mail') ? `
    <div class="vn-mail-pending-card">
      <div style="font-weight:700;margin-bottom:0.2rem;">📬 US Mail Verification In Transit (~15 Days)</div>
      <div style="font-size:0.74rem;color:var(--text-muted);">Postcard mailed to ${escapeHtml(user.verified_address?.street || '')}, ${escapeHtml(user.verified_address?.city || '')} ${escapeHtml(user.verified_address?.zip || '')}.</div>
      <button class="submit-btn" onclick="navigateTo('verify-identity')" style="font-size:0.75rem;padding:0.4rem 0.8rem;margin-top:0.45rem;width:100%;">Enter Mail Code / Simulate Arrival →</button>
    </div>` : '';

  const lockedVerifiedAddressCard = (user.address_verified && user.verified_address) ? `
    <div class="vn-locked-address-card">
      <div style="font-weight:700;margin-bottom:0.2rem;">🔒 Verified Residential Address (Locked)</div>
      <div>${escapeHtml(user.verified_address.street)}, ${escapeHtml(user.verified_address.city)}, ${escapeHtml(user.verified_address.state)} ${escapeHtml(user.verified_address.zip)}</div>
      <div style="font-size:0.69rem;color:var(--text-muted);margin-top:0.25rem;">Cannot be modified. Any meetup/pickup address below must be within <strong>${VERIFICATION_CONFIG.MAX_MEETUP_RADIUS_MILES} miles</strong> of this address.</div>
    </div>` : '';

  profileScreen.innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:1.25rem;">My Profile</h2>
    ${bypassBanner}
    ${mailPendingBanner}
    <div class="profile-card">
      <div class="profile-avatar">${user.Name.split(' ').map(n => n[0]).join('')}</div>
      <div class="profile-name">${user.Name}</div>
      <div class="profile-zone">${user.Neighborhood_Zone}</div>
      <div style="margin-top:0.5rem;">${renderBadgeHTML(user, false)}</div>
      ${invitedByTag}
    </div>

    ${renderTrustSignals(user)}
    ${renderVerificationProgress(user)}
    ${tier !== 'full' ? `
      <button class="submit-btn vn-get-verified-btn" onclick="navigateTo('verify-identity')">
        🛡️ ${tier === 'referred' ? 'Complete ID Verification' : 'Get Verified'}
      </button>` : ''}

    ${referralSection}

    <div class="profile-section-label" style="margin-top:0.75rem;">🎨 Appearance</div>
    <div class="pickup-mode-toggle">
      <button type="button" class="pickup-mode-btn theme-mode-btn ${getActiveTheme() === 'light' ? 'active' : ''}" data-theme-choice="light" onclick="setTheme('light')">☀️ Light Mode</button>
      <button type="button" class="pickup-mode-btn theme-mode-btn ${getActiveTheme() === 'dark' ? 'active' : ''}" data-theme-choice="dark" onclick="setTheme('dark')">🌙 Dark Mode</button>
    </div>

    <div class="profile-section-label" style="margin-top:0.75rem;">📅 Default Time to Transact (Mini-Calendar)</div>
    <div class="profile-field-group">
      <div class="form-subhint" style="margin-bottom:0.45rem;">Sets your baseline meetup windows as Seller &amp; highlights matching slots as Buyer.</div>
      <div id="profile-mini-calendar-box" class="mini-cal-card">
        ${renderProfileMiniCalendarInnerHTML(calDraft)}
      </div>
      <input type="hidden" id="profile-default-window" value="${escapeHtml(formatAvailabilitySummary(calDraft))}">
      <div class="form-group" style="margin-top:0.6rem;">
        <label for="profile-default-fulfillment">Default Listing Fulfillment</label>
        <select id="profile-default-fulfillment" class="form-input">
          <option value="porch_instant" ${defaultFulfillment === 'porch_instant' ? 'selected' : ''}>⚡ Instant Porch Drop (Ready Now — No Slot Wait)</option>
          <option value="scheduled_meetup" ${defaultFulfillment === 'scheduled_meetup' ? 'selected' : ''}>🗓️ Scheduled Meetup (Buyer Proposes From Calendar + T-2h Unlock)</option>
        </select>
      </div>
      <label class="chemfree-toggle-row" style="margin-top:0.45rem;">
        <input type="checkbox" id="profile-auto-approve-small" ${user.auto_approve_small_orders ? 'checked' : ''}>
        <span><strong>⚡ Auto-approve small scheduled orders</strong> <span style="color:var(--text-muted);font-weight:400;">(≤ 2 lots, no special note)</span></span>
      </label>
    </div>

    <div class="profile-section-label" style="margin-top:0.75rem;">✉️ Reminders &amp; Curbside Handoff</div>
    <div class="profile-field-group">
      <div class="form-group">
        <label for="profile-email">Email for Meetup Reminders &amp; T-2h Address Unlock</label>
        <input type="email" class="form-input" id="profile-email" value="${escapeHtml(user.Email || '')}" placeholder="you@example.com">
      </div>
      <div class="form-group" style="margin-top:0.5rem;">
        <label for="profile-vehicle">Vehicle Tag for Curbside Walk-Outs <span style="color:var(--text-muted);font-weight:400;">(optional)</span></label>
        <input type="text" class="form-input" id="profile-vehicle" value="${escapeHtml(user.default_vehicle_note || '')}" placeholder="e.g. Blue Subaru or White SUV">
      </div>
    </div>

    <div class="profile-section-label" style="margin-top:0.75rem;">🌿 Garden Defaults (Auto-applied to Drafts)</div>
    <div class="profile-field-group">
      <label class="chemfree-toggle-row" style="margin-bottom:0.45rem;">
        <input type="checkbox" id="profile-default-chemfree" ${gp.default_chemical_free ? 'checked' : ''}>
        <span><strong>Chemical-Free / No Synthetic Pesticides</strong></span>
      </label>
      <div class="form-subhint" style="margin-bottom:0.5rem;">Pre-fills your listings &amp; AI drafts automatically (you can override per listing).</div>
      <div class="growing-tag-chips" style="margin-bottom:0.55rem;">
        ${Object.entries(GROWING_TAGS).map(([key, label]) => `
          <label class="profile-tag-check">
            <input type="checkbox" class="profile-growing-tag-cb" value="${key}" ${gp.default_growing_tags.includes(key) ? 'checked' : ''}>
            <span>${label}</span>
          </label>
        `).join('')}
      </div>
    </div>

    <div class="profile-section-label" style="margin-top:0.75rem;">Pickup / Meetup Address (Hidden Until Escrow / T-2h Unlock)</div>
    ${lockedVerifiedAddressCard}
    <div class="profile-field-group">
      <div class="form-group">
        <label>Street Address</label>
        <input type="text" class="form-input" id="profile-street" value="${escapeHtml(user.Street_Address || '')}" placeholder="e.g. 142 Blossom Hill Rd">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;">
        <div class="form-group">
          <label>City</label>
          <input type="text" class="form-input" id="profile-city" value="${escapeHtml(user.City || '')}" placeholder="San Jose">
        </div>
        <div class="form-group">
          <label>ZIP</label>
          <input type="text" class="form-input" id="profile-zip" value="${escapeHtml(user.Zip || '')}" placeholder="95123" inputmode="numeric">
        </div>
      </div>
    </div>

    <div class="profile-section-label">Pickup Mode</div>
    <div class="pickup-mode-toggle">
      <button class="pickup-mode-btn ${(user.pickup_mode || 'drop_point') === 'drop_point' ? 'active' : ''}" onclick="setPickupMode('drop_point', this)">📦 Leave at Drop Point</button>
      <button class="pickup-mode-btn ${user.pickup_mode === 'meet_at_door' ? 'active' : ''}" onclick="setPickupMode('meet_at_door', this)">🚗 Curbside / Walk-Out</button>
    </div>
    <div class="form-group" style="margin-top:0.65rem;">
      <label>Pickup Spot Notes <span style="color:var(--text-muted);font-weight:400;">(optional)</span></label>
      <input type="text" class="form-input" id="profile-spot-notes" value="${escapeHtml(user.pickup_spot_notes || '')}" placeholder="e.g. Park roadside near front gate planter">
    </div>

    <div class="profile-section-label" style="margin-top:0.5rem;">Default Pickup Instructions</div>
    <div class="form-group">
      <textarea class="form-input" id="profile-instructions" rows="3" placeholder="e.g. Bag is by the front gate. Ring bell if needed.">${escapeHtml(user.Default_Pickup_Instructions || '')}</textarea>
    </div>

    <button class="submit-btn" style="margin-top:0.5rem;" onclick="saveProfile()">Save Profile</button>
    ${getAuthMode() === 'live' ? `<button type="button" onclick="signOutUser()" style="margin-top:0.65rem;width:100%;background:none;border:1px solid var(--border-color);color:var(--text-muted);padding:0.55rem;border-radius:8px;font-size:0.8rem;cursor:pointer;">Sign Out</button>` : ''}
  `;
}


async function saveProfile() {
  const [users, active] = await Promise.all([getUsers(), getActiveUser()]);
  const idx = users.findIndex(u => u.UserID === active.UserID);
  if (idx === -1) return;
  const user = users[idx];

  const newStreet = document.getElementById('profile-street').value.trim();
  const newCity = document.getElementById('profile-city').value.trim();
  const newZip = document.getElementById('profile-zip').value.trim();

  if (user.address_verified) {
    const geoCheck = validateMeetupAddressWithinRadius(user, {
      street: newStreet,
      city: newCity,
      state: user.State || 'CA',
      zip: newZip
    });
    if (!geoCheck.valid) {
      showAppToast(`📍 ${geoCheck.error}`, 'error');
      return;
    }
  }

  user.Street_Address = newStreet;
  user.City = newCity;
  user.Zip = newZip;
  user.Default_Pickup_Instructions = document.getElementById('profile-instructions').value.trim();
  const spotNotes = document.getElementById('profile-spot-notes');
  if (spotNotes) user.pickup_spot_notes = spotNotes.value.trim();

  const emailEl = document.getElementById('profile-email');
  if (emailEl) user.Email = emailEl.value.trim();
  const vehicleEl = document.getElementById('profile-vehicle');
  if (vehicleEl) user.default_vehicle_note = vehicleEl.value.trim();
  const fulfillEl = document.getElementById('profile-default-fulfillment');
  if (fulfillEl) user.default_fulfillment_mode = fulfillEl.value;
  const autoApproveEl = document.getElementById('profile-auto-approve-small');
  if (autoApproveEl) user.auto_approve_small_orders = Boolean(autoApproveEl.checked);

  if (_profileCalDraft && _profileCalDraftUserId === user.UserID) {
    user.availability_calendar = {
      preset: _profileCalDraft.preset || 'custom',
      active_days: [..._profileCalDraft.active_days],
      start_hour: _profileCalDraft.start_hour,
      end_hour: _profileCalDraft.end_hour,
      slot_duration_mins: 60,
      blocked_dates: [..._profileCalDraft.blocked_dates]
    };
  }
  const calSummary = formatAvailabilitySummary(user);

  const defaultChemFreeEl = document.getElementById('profile-default-chemfree');
  const tagCbs = Array.from(document.querySelectorAll('.profile-growing-tag-cb:checked')).map(cb => cb.value);
  user.garden_profile = {
    default_chemical_free: defaultChemFreeEl ? defaultChemFreeEl.checked : false,
    default_growing_tags: tagCbs,
    default_pickup_mode: user.default_fulfillment_mode === 'scheduled_meetup'
      ? (user.pickup_mode === 'meet_at_door' ? 'curbside_walkout' : 'porch_window')
      : 'porch_async',
    default_pickup_window: calSummary
  };

  await saveUsers(users);
  await updateUI();
  showAppToast('Profile & Availability Mini-Calendar saved!', 'success');
}

function moveFocus(current, nextId) {
  const errEl = document.getElementById('code-inline-error');
  if (errEl) errEl.style.display = 'none';
  current.value = (current.value || '').replace(/\D/g, '').slice(-1);
  if (current.value.length === 1) {
    const next = document.getElementById(nextId);
    if (next) next.focus();
  }
}

function handleCodeKeydown(event, curId, prevId) {
  if (event.key === 'Backspace') {
    const cur = document.getElementById(curId);
    if (cur && !cur.value && prevId) {
      event.preventDefault();
      const prev = document.getElementById(prevId);
      if (prev) {
        prev.value = '';
        prev.focus();
      }
    }
  } else if (event.key === 'Enter') {
    submitEnteredCode();
  }
}

function handleCodePaste(event) {
  const pasted = (event.clipboardData || window.clipboardData)?.getData('text') || '';
  const digits = pasted.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 2) {
    event.preventDefault();
    ['c1', 'c2', 'c3', 'c4'].forEach((id, idx) => {
      const el = document.getElementById(id);
      if (el) el.value = digits[idx] || '';
    });
    if (digits.length === 4) {
      submitEnteredCode();
    } else {
      document.getElementById(`c${digits.length + 1}`)?.focus();
    }
  }
}

function stepQuantity(delta) {
  const input = document.getElementById('pickup-quantity-lbs');
  if (!input) return;
  let val = parseFloat(input.value) || 1;
  val = Math.max(0.25, Math.min(50, val + delta));
  // Round to nearest 0.25
  val = Math.round(val * 4) / 4;
  input.value = val;
}

// === ZIP Centroid Lookup & Food Miles Calculation ===
const ZIP_COORDS = {
  '95123': { lat: 37.2497, lng: -121.8269 }, // San Jose
  '95050': { lat: 37.3501, lng: -121.9555 }, // Santa Clara
  '94086': { lat: 37.3769, lng: -122.0301 }, // Sunnyvale
  '95051': { lat: 37.3497, lng: -121.9836 }, // Santa Clara alt
  '95054': { lat: 37.3926, lng: -121.9623 }, // Santa Clara north
  '95128': { lat: 37.3114, lng: -121.9405 }, // San Jose central
  '95125': { lat: 37.2955, lng: -121.8902 }, // San Jose south
};

function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 3959; // Earth radius in miles
  const toRad = deg => deg * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getZipDistance(zip1, zip2) {
  const c1 = ZIP_COORDS[zip1];
  const c2 = ZIP_COORDS[zip2];
  if (!c1 || !c2) return 5; // default ~5 miles if unknown ZIP
  return haversineDistance(c1.lat, c1.lng, c2.lat, c2.lng);
}

async function computeFoodMilesAvoided(userId) {
  const ledger = await getLedger();
  const users = await getUsers();
  const BASELINE_FOOD_MILES = 1500;

  const completedTxs = ledger.filter(tx =>
    tx.Status === 'Success' &&
    tx.BuyerID !== 'system' &&
    (tx.BuyerID === userId || tx.SellerID === userId)
  );

  let totalMilesAvoided = 0;
  let totalQuantityLbs = 0;

  completedTxs.forEach(tx => {
    const buyer = users.find(u => u.UserID === tx.BuyerID);
    const seller = users.find(u => u.UserID === tx.SellerID);
    const buyerZip = buyer ? (buyer.Zip || buyer.zip || '') : '';
    const sellerZip = seller ? (seller.Zip || seller.zip || '') : '';
    const localDistance = getZipDistance(buyerZip, sellerZip);
    totalMilesAvoided += Math.max(0, BASELINE_FOOD_MILES - localDistance);
    if (tx.quantity_lbs) totalQuantityLbs += tx.quantity_lbs;
  });

  const txCount = completedTxs.length;
  return {
    totalMilesAvoided: Math.round(totalMilesAvoided),
    perTxAverage: txCount > 0 ? Math.round(totalMilesAvoided / txCount) : 0,
    totalCO2Grams: Math.round(totalMilesAvoided * 390), // 390g CO2/mile for delivery van
    txCount,
    totalQuantitySold: 0, // computed separately per role
    totalQuantityReceived: 0,
    totalQuantityLbs
  };
}

async function computeProduceStats(userId) {
  const ledger = await getLedger();
  let sold = 0, received = 0, totalSeedValue = 0, sellerTxCount = 0;
  ledger.forEach(tx => {
    if (tx.Status !== 'Success' || tx.BuyerID === 'system') return;
    if (tx.SellerID === userId) {
      sold += tx.quantity_lbs || 0;
      totalSeedValue += tx.Token_Amount || 0;
      sellerTxCount++;
    }
    if (tx.BuyerID === userId) {
      received += tx.quantity_lbs || 0;
    }
  });
  return {
    produceSoldLbs: Math.round(sold * 100) / 100,
    produceReceivedLbs: Math.round(received * 100) / 100,
    avgSeedValue: sellerTxCount > 0 ? Math.round((totalSeedValue / sellerTxCount) * 10) / 10 : 0
  };
}

function autoSubmitIfFull() {
  const c4 = document.getElementById('c4');
  if (c4 && c4.value.length === 1) {
    submitEnteredCode();
  }
}

function submitEnteredCode() {
  const c1 = document.getElementById('c1')?.value || '';
  const c2 = document.getElementById('c2')?.value || '';
  const c3 = document.getElementById('c3')?.value || '';
  const c4 = document.getElementById('c4')?.value || '';
  const code = c1 + c2 + c3 + c4;
  if (code.length !== 4) {
    showInlineCodeError('Please enter all 4 digits from the bag label.');
    return;
  }
  verifyPorchPickupCode(code);
}

function openActivePickup(txId) {
  activeVerificationTxId = txId;
  navigateTo('verification');
}

async function renderConsoleData() {
  const users = await getUsers();
  const ledger = await getLedger();
  const listings = await getListings();

  let usersHTML = `
    <table class="ledger-table">
      <thead><tr>
        <th>Name</th><th>Zone</th><th>Baseline Calendar</th><th>Address</th><th>Email / Vehicle</th><th>Total</th>
      </tr></thead><tbody>
  `;
  const userBalances = await Promise.all(users.map(u => computeUserAvailableSeeds(u.UserID)));
  users.forEach((u, i) => {
    const total = userBalances[i];
    usersHTML += `<tr>
      <td style="color:var(--text-main);font-weight:600;">${escapeHtml(u.Name)}</td>
      <td>${escapeHtml(u.Neighborhood_Zone)}</td>
      <td style="font-size:0.72rem;color:var(--accent-green);">🗓️ ${escapeHtml(formatAvailabilitySummary(u))}</td>
      <td style="font-size:0.75rem;">${u.Street_Address ? `${escapeHtml(u.Street_Address)}, ${escapeHtml(u.City || '')} ${escapeHtml(u.Zip || '')}` : '<em style="color:var(--text-muted)">Not set</em>'}</td>
      <td style="font-size:0.72rem;">${escapeHtml(u.Email || '—')}${u.default_vehicle_note ? ` · 🚗 ${escapeHtml(u.default_vehicle_note)}` : ''}</td>
      <td style="color:var(--text-main);font-weight:600;">${total} Seeds</td>
    </tr>`;
  });
  usersHTML += `</tbody></table>`;
  const usersTableEl = document.getElementById('console-users-table');
  if (usersTableEl) usersTableEl.innerHTML = usersHTML;

  let listingsHTML = '';
  if (listings.length === 0) {
    listingsHTML = '<div class="empty-state" style="padding:1rem;">No listings yet.</div>';
  } else {
    listingsHTML = `<table class="ledger-table">
      <thead><tr>
        <th>Title</th><th>Category / Cue</th><th>Min Qty &amp; Lots</th><th>Clean</th><th>Lister</th><th>Tier</th><th>Status</th>
      </tr></thead><tbody>`;
    listings.forEach(raw => {
      const lister = users.find(u => u.UserID === raw.ListerID);
      const l = normalizeListing(raw, lister);
      const readinessDef = READINESS_STATES[l.readiness_state] || READINESS_STATES.picked_today;
      const statusClass = l.Status === 'Available' ? 'status-available' : l.Status === 'Draft' ? 'status-pending' : l.Status === 'In_Escrow' ? 'status-escrow' : 'status-completed';
      listingsHTML += `<tr>
        <td style="color:var(--text-main);">${escapeHtml(l.Title)}${l.photos.length > 0 ? ` <span title="Real photos attached">📷${l.photos.length}</span>` : ''}</td>
        <td style="font-size:0.72rem;">${readinessDef.pill}</td>
        <td style="font-size:0.72rem;">${escapeHtml(l.MOQ_Unit)} · ${l.remaining_lots}/${l.total_lots}</td>
        <td style="font-size:0.75rem;">${l.growing.chemical_free ? '🌿 Yes' : '—'}</td>
        <td>${lister ? escapeHtml(lister.Name.split(' ')[0]) : '—'}</td>
        <td>${l.Tier_Level} Seeds</td>
        <td><span class="badge-status ${statusClass}">${escapeHtml(l.Status)}</span></td>
      </tr>`;
    });
    listingsHTML += `</tbody></table>`;
  }
  const listingsTableEl = document.getElementById('console-listings-table');
  if (listingsTableEl) listingsTableEl.innerHTML = listingsHTML;

  let ledgerHTML = '';
  if (ledger.length === 0) {
    ledgerHTML = '<div class="empty-state" style="padding:1rem;">No transactions recorded yet.</div>';
  } else {
    ledgerHTML = `<table class="ledger-table">
      <thead><tr>
        <th>Tx ID</th><th>Item / Mode</th><th>Buyer</th><th>Seller</th><th>Qty</th><th>Seeds</th><th>Burn</th><th>Net</th><th>Status</th>
      </tr></thead><tbody>`;
    ledger.forEach(tx => {
      const listing = listings.find(l => l.ListingID === tx.ListingID);
      const buyer = users.find(u => u.UserID === tx.BuyerID);
      const seller = users.find(u => u.UserID === tx.SellerID);
      const statusClass = tx.Status === 'Success'
        ? 'status-success'
        : tx.Status === 'Cancelled'
          ? 'status-completed'
          : tx.Status === 'Pending_Pickup'
            ? 'status-pending'
            : 'status-escrow';
      const isQuality = tx.Type === 'Quality_Refund';
      const isCancelled = tx.Status === 'Cancelled';
      const netSeller = isCancelled ? 0 : (isQuality ? -tx.Token_Amount : (tx.Token_Amount - (tx.Burn_Amount || 0)));
      const qtySummary = tx.Actual_Qty
        ? formatQtyUom(tx.Actual_Qty, tx.Actual_UOM || tx.uom || 'lb')
        : (tx.Reserved_Qty ? formatQtyUom(tx.Reserved_Qty, tx.uom || 'lb') : '—');
      const modeTag = isQuality
        ? '🍋 Quality Refund'
        : (tx.Fulfillment_Mode === 'scheduled_meetup' ? `🗓️ ${tx.Confirmed_Slot ? tx.Confirmed_Slot.label : 'Slot Proposal'}` : (tx.BuyerID === 'system' ? '💳 Top-Up' : '⚡ Porch'));
      ledgerHTML += `<tr>
        <td style="font-family:monospace;font-size:0.72rem;">${tx.TransactionID.substr(5, 6)}...</td>
        <td style="color:var(--text-main);">${escapeHtml(listing ? listing.Title : (tx.BuyerID === 'system' ? 'Seed Purchase' : '—'))}<div style="font-size:0.68rem;color:var(--text-muted);">${escapeHtml(modeTag)}</div></td>
        <td>${buyer ? escapeHtml(buyer.Name.split(' ')[0]) : (tx.BuyerID === 'system' ? 'System' : '?')}</td>
        <td>${seller ? escapeHtml(seller.Name.split(' ')[0]) : '?'}</td>
        <td style="font-size:0.74rem;">${escapeHtml(qtySummary)}</td>
        <td style="font-weight:600;">${isCancelled ? '0' : tx.Token_Amount}</td>
        <td class="burn-highlight">${!isCancelled && tx.Burn_Amount > 0 ? `-${tx.Burn_Amount}` : '0'}</td>
        <td style="color:${netSeller >= 0 ? 'var(--accent-green)' : 'var(--accent-terracotta)'};font-weight:600;">${netSeller >= 0 ? `+${netSeller}` : netSeller}</td>
        <td><span class="badge-status ${statusClass}">${escapeHtml(tx.Status)}</span></td>
      </tr>`;
    });
    ledgerHTML += `</tbody></table>`;
  }
  const recentEmails = getAppEmails().slice(0, 6);
  if (recentEmails.length > 0) {
    ledgerHTML += `
      <div style="margin-top:0.85rem;font-size:0.74rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;">✉️ Recent Dispatched Meetup &amp; Reminder Emails (${getAppEmails().length})</div>
      <table class="ledger-table" style="margin-top:0.35rem;">
        <thead><tr><th>To</th><th>Type</th><th>Subject</th></tr></thead>
        <tbody>
          ${recentEmails.map(em => `<tr>
            <td>${escapeHtml(em.toEmail)}</td>
            <td style="font-size:0.7rem;">${escapeHtml(em.type)}</td>
            <td style="color:var(--text-main);font-size:0.75rem;">${escapeHtml(em.subject)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    `;
  }
  const ledgerTableEl = document.getElementById('console-ledger-table');
  if (ledgerTableEl) ledgerTableEl.innerHTML = ledgerHTML;
}

function sendNotification(user, message) {
  console.log(`[Notification → ${user ? user.Name : 'Unknown'}]: ${message}`);
  if (user) {
    dispatchAppEmail({
      toUser: user,
      type: 'escrow_notice',
      subject: '📦 MyYardBasket Escrow Update',
      body: message
    });
  }
  showAppToast(message, 'info');
}

async function scheduleEscrowTimers(txId) {
  // Only run instant-porch demo timers; scheduled multi-day meetups follow their confirmed calendar slot & T-2h clock!
  const initLedger = await getLedger();
  const initTx = initLedger.find(t => t.TransactionID === txId);
  if (!initTx || initTx.Fulfillment_Mode === 'scheduled_meetup') return;

  // Simulate 40-minute geofence timeout as 40 SECONDS for MVP testing
  // Simulate 24-hour overall timeout as 120 SECONDS for MVP testing
  const SIMULATED_GEOFENCE_TIMEOUT_MS = 40 * 1000;
  const SIMULATED_OVERALL_TIMEOUT_MS = 120 * 1000;
  const startTime = Date.now();

  if (activeLiveTripIntervals[txId]) {
    clearInterval(activeLiveTripIntervals[txId]);
  }

  activeLiveTripIntervals[txId] = setInterval(async () => {
    const ledgerNow = await getLedger();
    const currentTx = ledgerNow.find(t => t.TransactionID === txId);

    if (!currentTx || currentTx.Status !== 'Pending_Pickup' || currentTx.Fulfillment_Mode === 'scheduled_meetup') {
      clearInterval(activeLiveTripIntervals[txId]);
      delete activeLiveTripIntervals[txId];
      return;
    }

    // Check geofence status
    const trips = await getLiveTrips();
    const trip = trips.find(t => t.txId === txId && t.status !== 'Completed');

    if (trip && trip.geofence_entered_at) {
      const timeInGeofence = Date.now() - new Date(trip.geofence_entered_at).getTime();
      if (timeInGeofence > SIMULATED_GEOFENCE_TIMEOUT_MS) {
        // TRIGGER AUTO-RELEASE
        console.log(`[Escrow] Geofence auto-release triggered for tx ${txId}`);
        clearInterval(activeLiveTripIntervals[txId]);
        delete activeLiveTripIntervals[txId];

        currentTx.Status = 'Success';
        const listings = await getListings();
        const listing = listings.find(l => l.ListingID === currentTx.ListingID);
        if (listing) {
          const remaining = getListingRemainingMoq(listing);
          const otherPendingForListing = ledgerNow.some(
            t => t.ListingID === listing.ListingID && t.TransactionID !== currentTx.TransactionID && t.Status === 'Pending_Pickup'
          );
          if (remaining <= 0 && !otherPendingForListing) {
            listing.Status = 'Completed';
          }
        }

        await saveLedger(ledgerNow);
        await saveListings(listings);

        const users = await getUsers();
        const buyer = users.find(u => u.UserID === currentTx.BuyerID);

        const sellerIdx = users.findIndex(u => u.UserID === currentTx.SellerID);
        if (sellerIdx !== -1) {
          users[sellerIdx].completed_pickups_count = (users[sellerIdx].completed_pickups_count || 0) + 1;
          await saveUsers(users);
        }

        await stopLiveTracking(txId);
        sendNotification(buyer, `We noticed you arrived at the pickup but didn't enter the code. We have released the seeds to the seller. If you had issues, please contact support.`);
        await updateUI();
        return;
      }
    }

    // Check overall fallback timeout
    if (Date.now() - startTime > SIMULATED_OVERALL_TIMEOUT_MS) {
      console.log(`[Escrow] Overall timeout reached for tx ${txId} - moving to Pending_Review`);
      clearInterval(activeLiveTripIntervals[txId]);
      delete activeLiveTripIntervals[txId];

      currentTx.Status = 'Pending_Review';
      await saveLedger(ledgerNow);
      await updateUI();

      const users = await getUsers();
      const seller = users.find(u => u.UserID === currentTx.SellerID);
      sendNotification(seller, `Escrow expired. Did the buyer pick up the item? Please review the transaction.`);
      return;
    }

  }, 5000);
}

let selectedCategory = 'produce';
let selectedPresetKey = 'tomato';
let selectedTierCost = 5;
let draftFormPhotos = [];
let selectedGrowingTags = new Set();
let chemFreeSource = 'unspecified';
let activeAIDraftMeta = null;

function renderCategorySelector() {
  const container = document.getElementById('category-selector-grid');
  if (!container) return;
  container.innerHTML = Object.values(LISTING_CATEGORIES).map(cat => `
    <button type="button" class="category-chip-btn ${selectedCategory === cat.id ? 'selected' : ''}" onclick="selectCategory('${cat.id}')">
      <span class="cat-chip-icon">${cat.icon}</span>
      <span class="cat-chip-label">${cat.shortLabel}</span>
    </button>
  `).join('');
}

function selectCategory(catId, preserveSelections = false) {
  if (!LISTING_CATEGORIES[catId]) return;
  selectedCategory = catId;
  const catDef = LISTING_CATEGORIES[catId];
  renderCategorySelector();

  // Populate readiness states
  const readinessEl = document.getElementById('listing-readiness-select');
  if (readinessEl) {
    const prevVal = readinessEl.value;
    readinessEl.innerHTML = catDef.readinessOptions.map(rKey => {
      const r = READINESS_STATES[rKey];
      return `<option value="${rKey}">${r ? r.pill : rKey}</option>`;
    }).join('');
    readinessEl.value = (preserveSelections && catDef.readinessOptions.includes(prevVal))
      ? prevVal
      : catDef.defaultReadiness;
  }

  // Populate standardized UOM enum for category
  const uomEl = document.getElementById('listing-uom-select');
  if (uomEl) {
    const prevUom = uomEl.value;
    uomEl.innerHTML = catDef.uoms.map(u => {
      const disp = UOM_DISPLAY[u];
      return `<option value="${u}">${disp ? disp.singular : u}</option>`;
    }).join('');
    uomEl.value = (preserveSelections && catDef.uoms.includes(prevUom))
      ? prevUom
      : catDef.defaultUom;
  }

  if (!preserveSelections && catDef.fallbackPreset && PRESETS[catDef.fallbackPreset]) {
    selectedPresetKey = catDef.fallbackPreset;
    document.querySelectorAll('.preset-card').forEach(card => {
      card.classList.toggle('selected', card.dataset.key === selectedPresetKey);
    });
  }

  renderCategoryFormDetails();
  updateListingQtySummary();
}

function renderCategoryFormDetails(existing = null) {
  const container = document.getElementById('listing-category-details-container');
  if (!container) return;
  const details = existing || {};
  const chemFreeChecked = Boolean(document.getElementById('listing-chemical-free-toggle')?.checked);
  const readiness = document.getElementById('listing-readiness-select')?.value || '';

  if (selectedCategory === 'produce') {
    const p = details.produce || {};
    container.innerHTML = `
      <div class="cat-details-heading">🍅 Fresh Produce Details</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
        <div>
          <label for="cat-produce-washed">Wash Status</label>
          <select id="cat-produce-washed" class="form-input">
            <option value="unwashed" ${(p.washed_status || 'unwashed') === 'unwashed' ? 'selected' : ''}>Unwashed (rinse first)</option>
            <option value="rinsed" ${p.washed_status === 'rinsed' ? 'selected' : ''}>Rinsed &amp; ready</option>
            <option value="unspecified" ${p.washed_status === 'unspecified' ? 'selected' : ''}>Not specified</option>
          </select>
        </div>
        <div>
          <label for="cat-produce-packaging">Packaging</label>
          <select id="cat-produce-packaging" class="form-input">
            <option value="pre_bagged" ${(p.packaging || 'pre_bagged') === 'pre_bagged' ? 'selected' : ''}>Pre-bagged</option>
            <option value="byo_bag" ${p.packaging === 'byo_bag' ? 'selected' : ''}>Bring your own bag</option>
          </select>
        </div>
      </div>
    `;
  } else if (selectedCategory === 'flowers') {
    const f = details.flowers || {};
    const edibleAllowed = chemFreeChecked;
    const edibleChecked = edibleAllowed && Boolean(f.edible_safe);
    container.innerHTML = `
      <div class="cat-details-heading">💐 Flower Details</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
        <div>
          <label for="cat-flowers-format">Bloom Format</label>
          <select id="cat-flowers-format" class="form-input">
            <option value="bouquet_stems" ${(f.bloom_format || 'bouquet_stems') === 'bouquet_stems' ? 'selected' : ''}>Bouquet / Cut Stems</option>
            <option value="loose_blooms" ${f.bloom_format === 'loose_blooms' ? 'selected' : ''}>Loose Blooms</option>
            <option value="dried_bundle" ${f.bloom_format === 'dried_bundle' ? 'selected' : ''}>Dried Bundle</option>
          </select>
        </div>
        <div>
          <label for="cat-flowers-hydration">Hydration / Prep</label>
          <select id="cat-flowers-hydration" class="form-input">
            <option value="in_water_wrap" ${(f.hydration_prep || 'in_water_wrap') === 'in_water_wrap' ? 'selected' : ''}>In water / damp wrap</option>
            <option value="loose_bag" ${f.hydration_prep === 'loose_bag' ? 'selected' : ''}>Loose in paper bag</option>
            <option value="byo_container" ${f.hydration_prep === 'byo_container' ? 'selected' : ''}>Bring own jar/vase</option>
          </select>
        </div>
      </div>
      <label class="chemfree-toggle-row" style="margin-top:0.5rem;opacity:${edibleAllowed ? '1' : '0.55'};">
        <input type="checkbox" id="cat-flowers-edible" ${edibleChecked ? 'checked' : ''} ${edibleAllowed ? '' : 'disabled'}>
        <span>🍽️ Edible / Culinary Safe ${edibleAllowed ? '' : '(requires Chemical-Free enabled)'}</span>
      </label>
    `;
  } else if (selectedCategory === 'rooted_plant') {
    const rp = details.rooted_plant || {};
    const isBareRoot = readiness === 'rooted_bare_root';
    const potInc = rp.pot_included !== undefined ? rp.pot_included : !isBareRoot;
    container.innerHTML = `
      <div class="cat-details-heading">🪴 Rooted Plant Details</div>
      <label class="chemfree-toggle-row" style="margin-bottom:0.45rem;">
        <input type="checkbox" id="cat-rooted-pot-included" ${potInc ? 'checked' : ''}>
        <span>Pot / starter cup included (uncheck for bare-root BYO pot)</span>
      </label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
        <div>
          <label for="cat-rooted-container">Container / Pot Size</label>
          <input type="text" id="cat-rooted-container" class="form-input" value="${escapeHtml(rp.container_size || '')}" placeholder="e.g. 6-in terracotta pot">
        </div>
        <div>
          <label for="cat-rooted-size">Approx. Size</label>
          <input type="text" id="cat-rooted-size" class="form-input" value="${escapeHtml(rp.approx_size || '')}" placeholder="e.g. 10 in tall">
        </div>
      </div>
    `;
  } else if (selectedCategory === 'cutting') {
    const c = details.cutting || {};
    const defaultMed = readiness === 'unrooted_cutting' ? 'fresh_snip' : 'water';
    container.innerHTML = `
      <div class="cat-details-heading">🌿 Cutting Details</div>
      <div style="display:grid;grid-template-columns:1fr 0.7fr 1fr;gap:0.45rem;">
        <div>
          <label for="cat-cutting-medium">Medium</label>
          <select id="cat-cutting-medium" class="form-input">
            <option value="water" ${(c.propagation_medium || defaultMed) === 'water' ? 'selected' : ''}>Water-rooted</option>
            <option value="soil" ${c.propagation_medium === 'soil' ? 'selected' : ''}>Soil-rooted</option>
            <option value="moss" ${c.propagation_medium === 'moss' ? 'selected' : ''}>Moss-rooted</option>
            <option value="fresh_snip" ${(c.propagation_medium || defaultMed) === 'fresh_snip' ? 'selected' : ''}>Fresh snip</option>
          </select>
        </div>
        <div>
          <label for="cat-cutting-nodes">Nodes</label>
          <input type="number" id="cat-cutting-nodes" class="form-input" min="1" max="10" value="${c.node_count || 1}" inputmode="numeric">
        </div>
        <div>
          <label for="cat-cutting-pack">Wrap</label>
          <select id="cat-cutting-pack" class="form-input">
            <option value="damp_wrap" ${(c.packaging || 'damp_wrap') === 'damp_wrap' ? 'selected' : ''}>Damp wrap</option>
            <option value="jar" ${c.packaging === 'jar' ? 'selected' : ''}>Water cup</option>
            <option value="byo_bag" ${c.packaging === 'byo_bag' ? 'selected' : ''}>BYO bag</option>
          </select>
        </div>
      </div>
    `;
  } else if (selectedCategory === 'seeds') {
    const s = details.seeds || {};
    container.innerHTML = `
      <div class="cat-details-heading">🌾 Seeds &amp; Bulbs Details</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;">
        <div>
          <label for="cat-seeds-year">Harvest Year</label>
          <input type="number" id="cat-seeds-year" class="form-input" min="2020" max="2030" value="${s.harvest_year || 2026}" inputmode="numeric">
        </div>
        <div>
          <label for="cat-seeds-count">Approx. Seeds / Lot</label>
          <input type="number" id="cat-seeds-count" class="form-input" min="1" max="500" value="${s.approx_count_per_lot || 20}" inputmode="numeric">
        </div>
      </div>
      <label class="chemfree-toggle-row" style="margin-top:0.45rem;">
        <input type="checkbox" id="cat-seeds-heirloom" ${s.heirloom ? 'checked' : ''}>
        <span>🧬 Heirloom / Open-pollinated</span>
      </label>
    `;
  }
}

function collectCategoryFormDetails() {
  const chemFreeChecked = Boolean(document.getElementById('listing-chemical-free-toggle')?.checked);
  if (selectedCategory === 'produce') {
    return {
      produce: {
        washed_status: document.getElementById('cat-produce-washed')?.value || 'unwashed',
        packaging: document.getElementById('cat-produce-packaging')?.value || 'pre_bagged'
      }
    };
  }
  if (selectedCategory === 'flowers') {
    return {
      flowers: {
        bloom_format: document.getElementById('cat-flowers-format')?.value || 'bouquet_stems',
        hydration_prep: document.getElementById('cat-flowers-hydration')?.value || 'in_water_wrap',
        edible_safe: chemFreeChecked && Boolean(document.getElementById('cat-flowers-edible')?.checked),
        pet_safety_note: null
      }
    };
  }
  if (selectedCategory === 'rooted_plant') {
    const readiness = document.getElementById('listing-readiness-select')?.value || 'rooted_potted';
    return {
      rooted_plant: {
        pot_included: Boolean(document.getElementById('cat-rooted-pot-included')?.checked),
        container_size: (document.getElementById('cat-rooted-container')?.value || '').trim(),
        approx_size: (document.getElementById('cat-rooted-size')?.value || '').trim(),
        transplant_urgency: readiness === 'rooted_bare_root' ? 'within_24h' : 'none'
      }
    };
  }
  if (selectedCategory === 'cutting') {
    return {
      cutting: {
        propagation_medium: document.getElementById('cat-cutting-medium')?.value || 'water',
        node_count: Math.max(1, parseInt(document.getElementById('cat-cutting-nodes')?.value || '1', 10) || 1),
        packaging: document.getElementById('cat-cutting-pack')?.value || 'damp_wrap'
      }
    };
  }
  if (selectedCategory === 'seeds') {
    return {
      seeds: {
        harvest_year: parseInt(document.getElementById('cat-seeds-year')?.value || '2026', 10) || 2026,
        approx_count_per_lot: Math.max(1, parseInt(document.getElementById('cat-seeds-count')?.value || '20', 10) || 20),
        heirloom: Boolean(document.getElementById('cat-seeds-heirloom')?.checked)
      }
    };
  }
  return {};
}

function renderGrowingTagChips() {
  const container = document.getElementById('listing-growing-tags');
  if (!container) return;
  container.innerHTML = Object.entries(GROWING_TAGS).map(([key, label]) => `
    <button type="button" class="growing-tag-btn ${selectedGrowingTags.has(key) ? 'active' : ''}" onclick="toggleGrowingTag('${key}')">
      ${selectedGrowingTags.has(key) ? '✓ ' : ''}${label}
    </button>
  `).join('');
}

function toggleGrowingTag(tagKey) {
  if (selectedGrowingTags.has(tagKey)) selectedGrowingTags.delete(tagKey);
  else selectedGrowingTags.add(tagKey);
  renderGrowingTagChips();
}

function onChemicalFreeToggleChange() {
  const checked = Boolean(document.getElementById('listing-chemical-free-toggle')?.checked);
  chemFreeSource = checked ? 'seller_confirmed' : 'unspecified';
  const noteEl = document.getElementById('listing-chemfree-source-note');
  if (noteEl) {
    noteEl.textContent = checked
      ? '✓ Confirmed by you for this listing'
      : 'Not marked chemical-free for this listing';
  }
  if (selectedCategory === 'flowers') renderCategoryFormDetails();
}

function onListingTypeChange() {
  const type = document.getElementById('listing-type-select')?.value || 'Offer';
  const tierGroup = document.getElementById('listing-tier-group');
  if (tierGroup) tierGroup.style.display = type === 'Need' ? 'none' : 'block';
  updateListingQtySummary();
}

function updateListingQtySummary() {
  const summaryEl = document.getElementById('listing-qty-summary');
  if (!summaryEl) return;
  const type = document.getElementById('listing-type-select')?.value || 'Offer';
  const minQty = Math.max(0.25, parseFloat(document.getElementById('listing-min-qty')?.value || '1') || 1);
  const uom = document.getElementById('listing-uom-select')?.value || 'lb';
  const lots = Math.max(1, parseInt(document.getElementById('listing-moq-total')?.value || '1', 10) || 1);
  const minLabel = formatQtyUom(minQty, uom);
  const totalLabel = formatQtyUom(Math.round(minQty * lots * 100) / 100, uom);
  if (type === 'Need') {
    summaryEl.textContent = `Requesting ${minLabel} (up to ${totalLabel})`;
  } else {
    const unitBurn = calculateBurn(selectedTierCost);
    const netPerLot = Math.max(0, selectedTierCost - unitBurn);
    const totalBurn = unitBurn * lots;
    const totalNet = netPerLot * lots;
    summaryEl.innerHTML = `${selectedTierCost} Seeds / lot · <span class="burn-highlight">-${unitBurn} burn</span> · <strong>+${netPerLot} net</strong> · ${lots} lot${lots !== 1 ? 's' : ''} (${escapeHtml(totalLabel)} · +${totalNet} net, -${totalBurn} burn)`;
  }
}

async function handleListingPhotosSelected(inputEl) {
  const files = inputEl && inputEl.files ? Array.from(inputEl.files) : [];
  if (files.length === 0) return;
  const remainingSlots = MEDIA_PIPELINE_CONFIG.MAX_PHOTOS - draftFormPhotos.length;
  if (remainingSlots <= 0) {
    alert(`Maximum ${MEDIA_PIPELINE_CONFIG.MAX_PHOTOS} photos per listing.`);
    inputEl.value = '';
    return;
  }
  const toProcess = files.slice(0, remainingSlots);
  for (const file of toProcess) {
    try {
      const processed = await processListingPhotoFile(file);
      draftFormPhotos.push(processed);
    } catch (err) {
      alert(err.message || 'Could not process photo.');
    }
  }
  inputEl.value = '';
  renderPhotoUploadPreview();
}

function removeDraftPhoto(idx) {
  draftFormPhotos.splice(idx, 1);
  renderPhotoUploadPreview();
}

function renderPhotoUploadPreview() {
  const grid = document.getElementById('listing-photo-previews');
  if (!grid) return;
  if (draftFormPhotos.length === 0) {
    grid.innerHTML = `<div class="photo-empty-hint">No photos yet — real photos boost neighbor trust &amp; unlock AI auto-draft</div>`;
    return;
  }
  grid.innerHTML = draftFormPhotos.map((p, i) => `
    <div class="photo-thumb-item">
      <img src="${escapeHtml(p.thumb_url || p.full_url)}" alt="Photo ${i + 1}">
      ${i === 0 ? `<span class="photo-cover-tag">Cover</span>` : ''}
      <span class="photo-size-tag">${p.thumb_kb || 35}KB · ${p.storage_provider === 'cloudflare_r2' ? 'R2☁️' : 'Local💾'} · GPS✓</span>
      <button type="button" class="photo-remove-btn" onclick="removeDraftPhoto(${i})" title="Remove photo">&times;</button>
    </div>
  `).join('');
}

// ── Seller-Side AI Draft Generator (Live Flash-Lite Proxy + Local Contract Simulator) ──
function simulateLocalAIDraft(noteText, photos, gardenProfile) {
  const combined = `${noteText || ''} ${(photos || []).map(p => p._filename || '').join(' ')}`.toLowerCase();
  const hasExplicitQty = /\b(\d+(?:\.\d+)?)\s*(lb|lbs|pound|oz|bunch|bunches|bouquet|stem|pot|cutting|packet|cup|bag|ea|each)\b/i.exec(noteText || '');
  const hasExplicitChemFree = /\b(chemical[\s-]?free|no[\s-]?spray|no[\s-]?pesticide|pesticide[\s-]?free|organic)\b/i.test(noteText || '');

  let category = 'produce';
  let readiness = 'picked_today';
  let title = 'Fresh Backyard Produce';
  let variety = '';
  let uom = 'lb';
  let tier = 5;
  let description = 'Fresh backyard surplus ready for zero-contact porch pickup.';
  let careTip = 'Rinse before eating and enjoy fresh.';
  let catDetails = { produce: { washed_status: 'unwashed', packaging: 'pre_bagged' } };
  let disambiguation = null;
  const needsConfirmation = [];

  if (/flower|rose|marigold|jasmine|lavender|dahlia|sunflower|bouquet|bloom/i.test(combined)) {
    category = 'flowers';
    readiness = /dried|dry/i.test(combined) ? 'dried' : /order/i.test(combined) ? 'cut_to_order' : 'cut_today';
    title = /marigold/i.test(combined) ? 'Fresh Cut Backyard Marigolds' : /jasmine|mogra/i.test(combined) ? 'Fragrant Backyard Jasmine Blooms' : /rose/i.test(combined) ? 'Fresh Cut Garden Roses' : 'Fresh Cut Backyard Bouquet';
    uom = /loose|jasmine/i.test(combined) ? 'cup' : 'bunch';
    tier = 10;
    description = 'Freshly cut backyard flowers harvested from our garden for local neighbors.';
    careTip = 'Trim stems at an angle and place in fresh water; change water every 2 days.';
    catDetails = { flowers: { bloom_format: /loose/i.test(combined) ? 'loose_blooms' : 'bouquet_stems', hydration_prep: 'in_water_wrap', edible_safe: false, pet_safety_note: null } };
    if (/bush|plant|pot/i.test(combined) || photos.length > 0) {
      disambiguation = {
        question: 'Listing cut flowers or the whole rooted plant?',
        options: [
          { label: '💐 Cut Flowers', action: 'set_cat', category: 'flowers', readiness: 'cut_today' },
          { label: '🪴 Rooted Plant', action: 'set_cat', category: 'rooted_plant', readiness: 'rooted_potted' }
        ]
      };
    }
  } else if (/cutting|monstera|pothos|prop/i.test(combined)) {
    category = 'cutting';
    readiness = /unrooted|fresh snip/i.test(combined) ? 'unrooted_cutting' : 'rooted_cutting';
    title = /monstera/i.test(combined) ? 'Monstera Deliciosa Cutting' : 'Healthy Backyard Plant Cutting';
    uom = 'cutting';
    tier = 10;
    description = 'Healthy home-propagated cutting ready for a new neighbor home.';
    careTip = 'Keep in bright indirect light and pot once roots reach 2+ inches.';
    catDetails = { cutting: { propagation_medium: readiness === 'rooted_cutting' ? 'water' : 'fresh_snip', node_count: 1, packaging: 'damp_wrap' } };
    disambiguation = {
      question: 'Confirm root status for this cutting:',
      options: [
        { label: '🌿 Rooted Cutting', action: 'set_readiness', readiness: 'rooted_cutting' },
        { label: '✂️ Unrooted Cutting', action: 'set_readiness', readiness: 'unrooted_cutting' }
      ]
    };
  } else if (/seedling|plant|pot|aloe|succulent|rooted|bare[\s-]?root/i.test(combined)) {
    category = 'rooted_plant';
    readiness = /seedling|start|sprout/i.test(combined) ? 'rooted_seedling' : /bare/i.test(combined) ? 'rooted_bare_root' : 'rooted_potted';
    title = /tomato/i.test(combined) ? 'Backyard Tomato Seedlings' : /aloe/i.test(combined) ? 'Rooted Aloe Vera Plant' : 'Established Backyard Rooted Plant';
    uom = readiness === 'rooted_potted' ? 'pot' : 'each';
    tier = readiness === 'rooted_potted' ? 10 : 5;
    description = 'Healthy rooted backyard plant acclimated to local weather.';
    careTip = 'Water lightly after moving and give bright sun according to variety.';
    catDetails = { rooted_plant: { pot_included: readiness !== 'rooted_bare_root', container_size: readiness === 'rooted_potted' ? '6-in pot' : 'Starter cup', approx_size: '', transplant_urgency: readiness === 'rooted_bare_root' ? 'within_24h' : 'none' } };
    needsConfirmation.push('pot_included');
    disambiguation = {
      question: 'Confirm root status (cannot always tell through soil):',
      options: [
        { label: '🪴 Established Rooted', action: 'set_readiness', readiness: 'rooted_potted' },
        { label: '🌱 Rooted Seedling', action: 'set_readiness', readiness: 'rooted_seedling' },
        { label: '✂️ Unrooted Cutting', action: 'set_cat', category: 'cutting', readiness: 'unrooted_cutting' }
      ]
    };
  } else if (/seed|bulb|tuber/i.test(combined)) {
    category = 'seeds';
    readiness = /bulb|tuber/i.test(combined) ? 'bulbs_tubers' : 'saved_seeds';
    title = 'Home-Saved Heirloom Garden Seeds';
    uom = readiness === 'bulbs_tubers' ? 'bulb' : 'packet';
    tier = 5;
    description = 'Freshly saved backyard garden seeds from our best-performing plants.';
    careTip = 'Store in a cool, dry envelope until spring planting.';
    catDetails = { seeds: { harvest_year: 2026, approx_count_per_lot: 25, heirloom: true } };
  } else {
    // Produce
    if (/tomato/i.test(combined)) {
      title = /cherry|sungold/i.test(combined) ? 'Backyard Cherry Tomatoes' : 'Vine-Ripened Backyard Tomatoes';
      variety = /sungold/i.test(combined) ? 'Sungold' : '';
    } else if (/peach/i.test(combined)) {
      title = 'Fresh Picked Backyard Peaches';
    } else if (/squash|zucchini/i.test(combined)) {
      title = 'Fresh Backyard Squash';
    } else if (/basil|curry|mint|herb/i.test(combined)) {
      title = /curry/i.test(combined) ? 'Fresh Backyard Curry Leaves' : /mint/i.test(combined) ? 'Fresh Backyard Mint' : 'Fresh Backyard Basil';
      uom = 'bunch';
    } else if (/lemon|citrus|kumquat|orange/i.test(combined)) {
      title = /kumquat/i.test(combined) ? 'Fresh Backyard Kumquats' : 'Fresh Backyard Citrus';
    }
    readiness = /order/i.test(combined) ? 'picked_to_order' : /yesterday/i.test(combined) ? 'picked_yesterday' : 'picked_today';
  }

  // Parse explicit qty/lots if provided; otherwise flag needs_confirmation
  let minQty = 1;
  let totalLots = 1;
  if (hasExplicitQty) {
    const parsed = parseLegacyMoqUnit(`${hasExplicitQty[1]} ${hasExplicitQty[2]}`, uom);
    if (LISTING_CATEGORIES[category].uoms.includes(parsed.uom)) uom = parsed.uom;
    if (parsed.min_qty > 1 && /bag|lot|each/i.test(noteText || '')) {
      minQty = 1;
      totalLots = Math.min(20, Math.round(parsed.min_qty));
    } else {
      minQty = parsed.min_qty;
    }
  } else {
    needsConfirmation.push('min_qty', 'total_lots');
  }

  // GUARDRAIL 1: NEVER infer chemical_free from image alone!
  let chemFreeVal = null;
  let chemSource = 'unspecified';
  if (hasExplicitChemFree) {
    chemFreeVal = true;
    chemSource = 'seller_confirmed';
  } else if (gardenProfile && gardenProfile.default_chemical_free) {
    chemFreeVal = true;
    chemSource = 'seller_profile_default';
  } else {
    chemFreeVal = false;
    chemSource = 'unspecified';
    needsConfirmation.push('chemical_free');
  }

  return {
    simulated: true,
    model: 'gemini-2.5-flash-lite (simulated)',
    draft: {
      category,
      readiness_state: readiness,
      title,
      variety,
      description,
      suggested_tier_level: tier,
      min_qty: minQty,
      uom,
      total_lots: totalLots,
      growing: {
        chemical_free: chemFreeVal,
        chemical_free_source: chemSource,
        tags: gardenProfile ? (gardenProfile.default_growing_tags || []) : []
      },
      category_details: catDetails,
      care_or_use_tip: careTip
    },
    needs_confirmation: Array.from(new Set(needsConfirmation)),
    disambiguation_prompt: disambiguation,
    photo_quality_warning: photos.length === 0 ? 'Tip: Add a real item photo for accurate Gemini 2.5 Flash-Lite visual detection.' : null
  };
}

async function generateAIDraftFromForm() {
  const noteText = (document.getElementById('ai-draft-note-input')?.value || '').trim();
  if (draftFormPhotos.length === 0 && !noteText) {
    alert('Add at least 1 photo or a short note (e.g. "3 lbs cherry tomatoes picked today") so the AI Draft Assistant can pre-fill your listing.');
    return;
  }

  const btn = document.getElementById('ai-draft-generate-btn');
  if (btn) { btn.disabled = true; btn.textContent = '✨ Analyzing with Flash-Lite…'; }

  try {
    const activeUser = await getActiveUser();
    const gp = normalizeUserGardenProfile(activeUser);
    let result = null;

    if (window.MYB_AI_DRAFT_ENDPOINT) {
      const resp = await fetch(window.MYB_AI_DRAFT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photos: draftFormPhotos.slice(0, 2).map(p => ({ mimeType: p._ai_mime || 'image/jpeg', base64: p._ai_b64 })),
          seller_note: noteText,
          garden_profile: gp
        })
      });
      if (!resp.ok) throw new Error(`AI draft proxy HTTP ${resp.status}`);
      result = await resp.json();
      // Client-side hard anti-hallucination safety net
      if (!gp.default_chemical_free && !/\b(chemical[\s-]?free|no[\s-]?spray|no[\s-]?pesticide|pesticide[\s-]?free|organic)\b/i.test(noteText)) {
        if (result.draft && result.draft.growing) {
          result.draft.growing.chemical_free = false;
          result.draft.growing.chemical_free_source = 'unspecified';
        }
        result.needs_confirmation = Array.from(new Set([...(result.needs_confirmation || []), 'chemical_free']));
      }
    } else {
      result = simulateLocalAIDraft(noteText, draftFormPhotos, gp);
    }

    applyAIDraftToForm(result);
  } catch (err) {
    console.error('[AIDraft]', err);
    alert('Could not generate AI draft: ' + err.message);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✨ Auto-Draft from Photo + Note'; }
  }
}

function applyAIDraftToForm(result) {
  if (!result || !result.draft) return;
  const d = result.draft;
  activeAIDraftMeta = {
    generated_by_ai: true,
    model: result.model || 'gemini-2.5-flash-lite',
    needs_confirmation: result.needs_confirmation || [],
    disambiguation_prompt: result.disambiguation_prompt || null,
    simulated: Boolean(result.simulated),
    photo_quality_warning: result.photo_quality_warning || null
  };

  if (d.category && LISTING_CATEGORIES[d.category]) {
    selectCategory(d.category, false);
  }
  const readinessEl = document.getElementById('listing-readiness-select');
  if (readinessEl && d.readiness_state && READINESS_STATES[d.readiness_state]) {
    readinessEl.value = d.readiness_state;
  }
  if (d.title) document.getElementById('listing-title-input').value = d.title;
  const varEl = document.getElementById('listing-variety-input');
  if (varEl) varEl.value = d.variety || '';
  const descEl = document.getElementById('listing-description-input');
  if (descEl && d.description) descEl.value = d.description;
  const tipEl = document.getElementById('listing-care-tip-input');
  if (tipEl && d.care_or_use_tip) tipEl.value = d.care_or_use_tip;

  if ([5, 10, 15].includes(d.suggested_tier_level)) selectTier(d.suggested_tier_level);
  const minQtyEl = document.getElementById('listing-min-qty');
  if (minQtyEl && d.min_qty) minQtyEl.value = d.min_qty;
  const uomEl = document.getElementById('listing-uom-select');
  if (uomEl && d.uom) uomEl.value = d.uom;
  const lotsEl = document.getElementById('listing-moq-total');
  if (lotsEl && d.total_lots) lotsEl.value = d.total_lots;

  const chemEl = document.getElementById('listing-chemical-free-toggle');
  const chemNoteEl = document.getElementById('listing-chemfree-source-note');
  if (chemEl && d.growing) {
    chemEl.checked = d.growing.chemical_free === true;
    chemFreeSource = d.growing.chemical_free_source || 'unspecified';
    if (chemNoteEl) {
      chemNoteEl.textContent = chemFreeSource === 'seller_profile_default'
        ? '✓ Inherited from your Garden Profile (AI never guesses this)'
        : chemFreeSource === 'seller_confirmed'
          ? '✓ Detected from your note — tap to change'
          : '⚠️ Not specified — tap above if grown chemical-free';
    }
    selectedGrowingTags = new Set(d.growing.tags || []);
    renderGrowingTagChips();
  }

  renderCategoryFormDetails(d.category_details || {});
  updateListingQtySummary();
  renderAIConfirmChips();
}

function resolveAIConfirmChip(actionType, payload) {
  if (!activeAIDraftMeta) return;
  if (actionType === 'confirm_chemfree') {
    const el = document.getElementById('listing-chemical-free-toggle');
    if (el) { el.checked = payload === 'yes'; onChemicalFreeToggleChange(); }
    activeAIDraftMeta.needs_confirmation = activeAIDraftMeta.needs_confirmation.filter(k => k !== 'chemical_free');
  } else if (actionType === 'confirm_pot') {
    if (selectedCategory !== 'rooted_plant') {
      selectCategory('rooted_plant', false);
    }
    const el = document.getElementById('cat-rooted-pot-included');
    if (el) el.checked = payload === 'yes';
    if (payload === 'no') {
      const rEl = document.getElementById('listing-readiness-select');
      if (rEl) rEl.value = 'rooted_bare_root';
    }
    activeAIDraftMeta.needs_confirmation = activeAIDraftMeta.needs_confirmation.filter(k => k !== 'pot_included');
  } else if (actionType === 'confirm_qty') {
    activeAIDraftMeta.needs_confirmation = activeAIDraftMeta.needs_confirmation.filter(k => k !== 'min_qty' && k !== 'total_lots');
    document.getElementById('listing-min-qty')?.focus();
  } else if (actionType === 'set_readiness') {
    const rEl = document.getElementById('listing-readiness-select');
    if (rEl) rEl.value = payload;
    activeAIDraftMeta.disambiguation_prompt = null;
    renderCategoryFormDetails();
  } else if (actionType === 'set_cat') {
    const [cat, read] = String(payload).split('|');
    selectCategory(cat, false);
    const rEl = document.getElementById('listing-readiness-select');
    if (rEl && read) rEl.value = read;
    if (cat !== 'rooted_plant') {
      activeAIDraftMeta.needs_confirmation = (activeAIDraftMeta.needs_confirmation || []).filter(k => k !== 'pot_included');
    } else if (!(activeAIDraftMeta.needs_confirmation || []).includes('pot_included')) {
      activeAIDraftMeta.needs_confirmation = [...(activeAIDraftMeta.needs_confirmation || []), 'pot_included'];
    }
    activeAIDraftMeta.disambiguation_prompt = null;
    renderCategoryFormDetails();
  }
  renderAIConfirmChips();
}

function renderAIConfirmChips() {
  const container = document.getElementById('ai-confirm-chips-container');
  if (!container) return;
  if (!activeAIDraftMeta) {
    container.innerHTML = '';
    return;
  }

  const chips = [];
  if (activeAIDraftMeta.photo_quality_warning) {
    chips.push(`<div class="ai-warn-note">ℹ️ ${escapeHtml(activeAIDraftMeta.photo_quality_warning)}</div>`);
  }

  if (activeAIDraftMeta.disambiguation_prompt) {
    const dp = activeAIDraftMeta.disambiguation_prompt;
    chips.push(`
      <div class="ai-confirm-row">
        <div class="ai-confirm-q">❓ ${escapeHtml(dp.question)}</div>
        <div class="ai-confirm-btns">
          ${dp.options.map(opt => {
      const payload = opt.action === 'set_cat' ? `${opt.category}|${opt.readiness}` : opt.readiness;
      return `<button type="button" class="ai-chip-btn" onclick="resolveAIConfirmChip('${opt.action}', '${payload}')">${opt.label}</button>`;
    }).join('')}
        </div>
      </div>
    `);
  }

  const pending = activeAIDraftMeta.needs_confirmation || [];
  if (pending.includes('chemical_free')) {
    chips.push(`
      <div class="ai-confirm-row">
        <div class="ai-confirm-q">🌿 Confirm chemical-free? <span style="opacity:0.75;">(AI never guesses from photos)</span></div>
        <div class="ai-confirm-btns">
          <button type="button" class="ai-chip-btn" onclick="resolveAIConfirmChip('confirm_chemfree', 'yes')">✓ Yes, Chemical-Free</button>
          <button type="button" class="ai-chip-btn muted" onclick="resolveAIConfirmChip('confirm_chemfree', 'no')">Leave Unspecified</button>
        </div>
      </div>
    `);
  }
  if (pending.includes('pot_included') && selectedCategory === 'rooted_plant') {
    chips.push(`
      <div class="ai-confirm-row">
        <div class="ai-confirm-q">🪴 Is the pot included?</div>
        <div class="ai-confirm-btns">
          <button type="button" class="ai-chip-btn" onclick="resolveAIConfirmChip('confirm_pot', 'yes')">✓ Pot Included</button>
          <button type="button" class="ai-chip-btn muted" onclick="resolveAIConfirmChip('confirm_pot', 'no')">Bare-Root (BYO Pot)</button>
        </div>
      </div>
    `);
  }
  if (pending.includes('min_qty') || pending.includes('total_lots')) {
    chips.push(`
      <div class="ai-confirm-row">
        <div class="ai-confirm-q">⚖️ Confirm Min Qty &amp; Total Lots below</div>
        <div class="ai-confirm-btns">
          <button type="button" class="ai-chip-btn" onclick="resolveAIConfirmChip('confirm_qty', 'ok')">Looks Good ✓</button>
        </div>
      </div>
    `);
  }

  const statusLine = chips.length === 0
    ? `<div class="ai-ready-banner">✅ AI draft confirmed &amp; ready to Save Draft or Publish!</div>`
    : `<div class="ai-review-header">${activeAIDraftMeta.simulated ? '🧪 Local Draft Preview' : '✨ Flash-Lite Draft'} — quick 1-tap confirmations:</div>${chips.join('')}`;

  container.innerHTML = `<div class="ai-confirm-box">${statusLine}</div>`;
}

async function syncListFormWithActiveUser(forceWindowSync = false) {
  const activeUser = await getActiveUser();
  const listings = await getListings();
  renderSellerDraftsTray(activeUser, listings);

  const editingId = document.getElementById('editing-listing-id')?.value || '';
  if (editingId) return; // Don't clobber active draft being edited

  const gp = normalizeUserGardenProfile(activeUser);
  const chemEl = document.getElementById('listing-chemical-free-toggle');
  const chemNoteEl = document.getElementById('listing-chemfree-source-note');
  if (chemEl) {
    chemEl.checked = gp.default_chemical_free;
    chemFreeSource = gp.default_chemical_free ? 'seller_profile_default' : 'unspecified';
  }
  if (chemNoteEl) {
    chemNoteEl.textContent = gp.default_chemical_free
      ? '✓ Pre-filled from your Garden Profile — tap to change'
      : 'Not set in Garden Profile — tap if grown without synthetic pesticides';
  }
  selectedGrowingTags = new Set(gp.default_growing_tags || []);
  renderGrowingTagChips();

  const fulfillModeEl = document.getElementById('listing-fulfillment-mode');
  const defFulfill = activeUser.default_fulfillment_mode || 'porch_instant';
  if (fulfillModeEl) fulfillModeEl.value = defFulfill;

  const pickupModeEl = document.getElementById('listing-pickup-mode');
  if (pickupModeEl) {
    pickupModeEl.value = defFulfill === 'scheduled_meetup'
      ? (activeUser.pickup_mode === 'meet_at_door' ? 'curbside_walkout' : 'porch_window')
      : (gp.default_pickup_mode || 'porch_async');
  }
  const pickupWinEl = document.getElementById('listing-pickup-window');
  if (pickupWinEl && (forceWindowSync || !pickupWinEl.value)) {
    pickupWinEl.value = defFulfill === 'scheduled_meetup'
      ? formatAvailabilitySummary(activeUser)
      : (gp.default_pickup_window || 'Anytime (Porch Drop)');
  }
  renderCategoryFormDetails();
  renderPhotoUploadPreview();
  updateListingQtySummary();
}

function adaptDefaultDescriptionForFulfillment() {
  const descEl = document.getElementById('listing-description-input');
  if (!descEl) return;
  const porchDefault = 'Fresh backyard surplus ready for zero-contact porch pickup.';
  const meetupDefault = 'Fresh backyard surplus ready for scheduled local meetup.';
  const mode = document.getElementById('listing-fulfillment-mode')?.value || 'porch_instant';
  const locType = document.getElementById('listing-meetup-location-type')?.value || 'home';
  const current = descEl.value.trim();
  if ((mode === 'scheduled_meetup' || locType === 'custom') && current === porchDefault) {
    descEl.value = meetupDefault;
  } else if (mode === 'porch_instant' && locType === 'home' && current === meetupDefault) {
    descEl.value = porchDefault;
  }
}

async function onListingFulfillmentModeChange() {
  const mode = document.getElementById('listing-fulfillment-mode')?.value || 'porch_instant';
  const activeUser = await getActiveUser();
  const pickupModeEl = document.getElementById('listing-pickup-mode');
  const pickupWinEl = document.getElementById('listing-pickup-window');
  if (mode === 'scheduled_meetup') {
    if (pickupModeEl && pickupModeEl.value === 'porch_async') pickupModeEl.value = 'porch_window';
    if (pickupWinEl && activeUser) pickupWinEl.value = formatAvailabilitySummary(activeUser);
  } else {
    if (pickupModeEl) pickupModeEl.value = 'porch_async';
    if (pickupWinEl && (!pickupWinEl.value || pickupWinEl.value === formatAvailabilitySummary(activeUser))) {
      pickupWinEl.value = 'Anytime (Porch Drop)';
    }
  }
  adaptDefaultDescriptionForFulfillment();
}

function onListingMeetupLocationTypeChange() {
  const locType = document.getElementById('listing-meetup-location-type')?.value || 'home';
  const customBox = document.getElementById('listing-custom-meetup-box');
  if (customBox) customBox.style.display = locType === 'custom' ? 'block' : 'none';
  adaptDefaultDescriptionForFulfillment();
}

function renderSellerDraftsTray(activeUser, listings) {
  const container = document.getElementById('seller-drafts-container');
  if (!container) return;
  const myDrafts = (listings || [])
    .map(raw => normalizeListing(raw, activeUser))
    .filter(l => l.ListerID === activeUser.UserID && l.Status === 'Draft');

  if (myDrafts.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="drafts-tray">
      <div class="drafts-tray-header">📝 My Private Drafts (${myDrafts.length}) <span>Only visible to you</span></div>
      ${myDrafts.map(d => {
    const r = READINESS_STATES[d.readiness_state] || READINESS_STATES.picked_today;
    return `
          <div class="draft-row-card">
            <div class="draft-row-thumb" onclick="openListingDetail('${d.ListingID}')">${renderListingMediaHTML(d, 'thumb')}</div>
            <div class="draft-row-info" onclick="openListingDetail('${d.ListingID}')">
              <div class="draft-row-title">${escapeHtml(d.Title)}</div>
              <div class="draft-row-meta">${r.pill} · ${d.Tier_Level} Seeds / ${escapeHtml(d.MOQ_Unit)}</div>
            </div>
            <div class="draft-row-actions">
              <button type="button" class="draft-mini-btn" onclick="loadDraftIntoForm('${d.ListingID}')" title="Edit">✏️</button>
              <button type="button" class="draft-mini-btn publish" onclick="publishDraftListing('${d.ListingID}')" title="Publish">🚀</button>
              <button type="button" class="draft-mini-btn danger" onclick="discardDraftListing('${d.ListingID}')" title="Discard">🗑️</button>
            </div>
          </div>
        `;
  }).join('')}
    </div>
  `;
}

let _editingListingMeta = null; // { listingId, originalStatus, claimedLots, hasActivePickup }

function applyEditFormLockState(meta) {
  const banner = document.getElementById('edit-listing-lock-banner');
  const submitBtn = document.getElementById('listing-submit-btn');
  const draftBtn = document.getElementById('listing-draft-btn');
  const removeBtn = document.getElementById('listing-remove-btn');
  const minQtyEl = document.getElementById('listing-min-qty');
  const uomEl = document.getElementById('listing-uom-select');
  const typeEl = document.getElementById('listing-type-select');
  const lotsEl = document.getElementById('listing-moq-total');
  const tierBtns = document.querySelectorAll('#listing-tier-group .segmented-btn');

  const isPartialLocked = Boolean(meta && (meta.claimedLots > 0 || meta.hasActivePickup));
  const isActiveEdit = Boolean(meta && meta.originalStatus === 'Available');

  if (banner) {
    if (isPartialLocked) {
      banner.style.display = 'block';
      banner.innerHTML = `⚠️ <strong>${meta.claimedLots || 1} bulk${(meta.claimedLots || 1) > 1 ? 's' : ''} already claimed.</strong> Seed tier and MOQ unit are locked — updates apply to remaining available bulks only.`;
    } else {
      banner.style.display = 'none';
      banner.innerHTML = '';
    }
  }

  if (minQtyEl) minQtyEl.disabled = isPartialLocked;
  if (uomEl) uomEl.disabled = isPartialLocked;
  if (typeEl) typeEl.disabled = isPartialLocked;
  tierBtns.forEach(b => { b.disabled = isPartialLocked; });
  if (lotsEl) {
    lotsEl.min = isPartialLocked ? String(Math.max(1, meta.claimedLots)) : '1';
  }

  if (submitBtn) {
    submitBtn.innerHTML = isActiveEdit
      ? '✅ Update Listing'
      : `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg> Publish Listing`;
  }
  if (draftBtn) {
    if (isActiveEdit && isPartialLocked) {
      draftBtn.style.display = 'none';
    } else {
      draftBtn.style.display = '';
      draftBtn.textContent = isActiveEdit ? '📥 Move to Draft' : '💾 Save Draft';
    }
  }
  if (removeBtn) {
    removeBtn.style.display = isActiveEdit ? 'block' : 'none';
    removeBtn.textContent = isPartialLocked
      ? '⏹️ Stop New Claims (Keep Active Pickup)'
      : '🗑️ Remove Listing from Feed';
  }
}

async function openEditListing(listingId) {
  const [listings, ledger, activeUser] = await Promise.all([getListings(), getLedger(), getActiveUser()]);
  const raw = listings.find(l => l.ListingID === listingId);
  if (!raw) {
    alert('Listing not found.');
    return;
  }
  const nl = normalizeListing(raw, activeUser);
  if (nl.ListerID !== activeUser.UserID) {
    alert('You can only edit your own listings.');
    return;
  }
  if (nl.Status === 'In_Escrow' || nl.Status === 'Completed') {
    alert(`This listing is ${nl.Status.replace('_', ' ')} and cannot be edited to protect active escrow.`);
    return;
  }

  const remainingLots = getListingRemainingMoq(nl);
  const totalLots = nl.total_lots || Math.max(1, remainingLots);
  const claimedLots = Math.max(0, totalLots - remainingLots);
  const hasActivePickup = ledger.some(
    t => t.ListingID === nl.ListingID && (t.Status === 'Pending_Pickup' || t.Status === 'Pending_Offer')
  );

  _editingListingMeta = {
    listingId: nl.ListingID,
    originalStatus: nl.Status,
    claimedLots,
    hasActivePickup
  };

  // Pre-set editing ID before navigateTo so syncListFormWithActiveUser preserves edit mode
  const editEl = document.getElementById('editing-listing-id');
  if (editEl) editEl.value = nl.ListingID;
  await navigateTo('list-item');

  if (editEl) editEl.value = nl.ListingID;
  const headingEl = document.getElementById('list-form-heading');
  if (headingEl) {
    headingEl.textContent = nl.Status === 'Draft' ? 'Edit Private Draft' : 'Edit Active Listing';
  }
  const resetBtn = document.getElementById('cancel-draft-edit-btn');
  if (resetBtn) {
    resetBtn.style.display = 'inline-block';
    resetBtn.textContent = 'Cancel Edit';
  }

  document.getElementById('listing-type-select').value = nl.type || 'Offer';
  onListingTypeChange();
  selectCategory(nl.category, false);
  document.getElementById('listing-readiness-select').value = nl.readiness_state;
  document.getElementById('listing-title-input').value = nl.Title;
  document.getElementById('listing-variety-input').value = nl.variety || '';
  selectTier(nl.Tier_Level);
  document.getElementById('listing-min-qty').value = nl.min_qty;
  document.getElementById('listing-uom-select').value = nl.uom;
  document.getElementById('listing-moq-total').value = totalLots;

  const chemEl = document.getElementById('listing-chemical-free-toggle');
  if (chemEl) chemEl.checked = nl.growing.chemical_free === true;
  chemFreeSource = nl.growing.chemical_free_source || 'unspecified';
  const chemNoteEl = document.getElementById('listing-chemfree-source-note');
  if (chemNoteEl) {
    chemNoteEl.textContent = nl.growing.chemical_free
      ? '✓ Chemical-free enabled — tap to change'
      : 'Not marked chemical-free — tap if grown without synthetic pesticides';
  }
  selectedGrowingTags = new Set(nl.growing.tags || []);
  renderGrowingTagChips();
  document.getElementById('listing-growing-notes').value = nl.growing.notes || '';
  renderCategoryFormDetails(nl.category_details || {});

  document.getElementById('listing-description-input').value = nl.description || '';
  document.getElementById('listing-care-tip-input').value = nl.care_or_use_tip || '';
  const fulfillEl = document.getElementById('listing-fulfillment-mode');
  if (fulfillEl) fulfillEl.value = nl.pickup.fulfillment_mode || 'porch_instant';
  const locTypeEl = document.getElementById('listing-meetup-location-type');
  if (locTypeEl) locTypeEl.value = nl.pickup.meetup_location_type || 'home';
  const customParts = nl.pickup.custom_meetup_parts || {};
  if (document.getElementById('listing-custom-street')) document.getElementById('listing-custom-street').value = customParts.street || '';
  if (document.getElementById('listing-custom-city')) document.getElementById('listing-custom-city').value = customParts.city || '';
  if (document.getElementById('listing-custom-state')) document.getElementById('listing-custom-state').value = customParts.state || 'CA';
  if (document.getElementById('listing-custom-zip')) document.getElementById('listing-custom-zip').value = customParts.zip || '';
  onListingMeetupLocationTypeChange();
  document.getElementById('listing-pickup-mode').value = nl.pickup.pickup_mode || 'porch_async';
  document.getElementById('listing-pickup-window').value = nl.pickup.pickup_window_label || '';
  document.getElementById('listing-public-prep-notes').value = nl.pickup.public_prep_notes || '';
  document.getElementById('listing-pickup-instructions').value = nl.pickup.private_pickup_instructions || '';

  draftFormPhotos = (nl.photos || []).map(p => ({ ...p }));
  selectedPresetKey = nl.Photo_URL || LISTING_CATEGORIES[nl.category].fallbackPreset;
  activeAIDraftMeta = nl.ai_draft_meta ? { ...nl.ai_draft_meta } : null;
  renderPhotoUploadPreview();
  renderAIConfirmChips();
  applyEditFormLockState(_editingListingMeta);
  updateListingQtySummary();
}

async function loadDraftIntoForm(listingId) {
  return openEditListing(listingId);
}

async function removeOwnListing(listingId) {
  const [listings, ledger, activeUser] = await Promise.all([getListings(), getLedger(), getActiveUser()]);
  const item = listings.find(l => l.ListingID === listingId);
  if (!item) return;
  if (item.ListerID !== activeUser.UserID) {
    alert('You can only remove your own listings.');
    return;
  }

  const hasActivePickup = ledger.some(
    t => t.ListingID === listingId && (t.Status === 'Pending_Pickup' || t.Status === 'Pending_Offer')
  );
  const confirmMsg = hasActivePickup
    ? 'Stop new claims on this listing? Existing active porch pickups will continue safely.'
    : `Remove "${item.Title}" from your neighborhood feed?`;
  if (!confirm(confirmMsg)) return;

  if (hasActivePickup) {
    item.Remaining_MOQ = 0;
    item.remaining_lots = 0;
    item.Status = 'In_Escrow';
  } else {
    item.Status = 'Cancelled';
  }
  await saveListings(listings);

  if (document.getElementById('editing-listing-id')?.value === listingId) {
    resetListingForm(false);
  }
  await navigateTo('feed');
  alert(hasActivePickup ? '⏹️ Remaining bulks closed — existing pickup remains active.' : '🗑️ Listing removed from feed.');
}

async function removeCurrentEditingListing() {
  const editingId = document.getElementById('editing-listing-id')?.value || '';
  if (!editingId) return;
  await removeOwnListing(editingId);
}

async function publishDraftListing(listingId) {
  const listings = await getListings();
  const item = listings.find(l => l.ListingID === listingId);
  if (!item) return;
  item.Status = 'Available';
  item.published_at = new Date().toISOString();
  if (item.ai_draft_meta) {
    item.ai_draft_meta.seller_confirmed_at = item.published_at;
    item.ai_draft_meta.needs_confirmation = [];
  }
  await saveListings(listings);
  if (document.getElementById('editing-listing-id')?.value === listingId) {
    resetListingForm(false);
  }
  await navigateTo('feed');
  alert('✅ Draft published to your neighborhood feed!');
}

async function discardDraftListing(listingId) {
  const listings = await getListings();
  const item = listings.find(l => l.ListingID === listingId);
  if (!item) return;
  item.Status = 'Cancelled';
  await saveListings(listings);
  if (document.getElementById('editing-listing-id')?.value === listingId) {
    resetListingForm(false);
  }
  await syncListFormWithActiveUser();
  await renderConsoleData();
}

function resetListingForm(syncDefaults = true) {
  _editingListingMeta = null;
  const editEl = document.getElementById('editing-listing-id');
  if (editEl) editEl.value = '';
  const headingEl = document.getElementById('list-form-heading');
  if (headingEl) headingEl.textContent = 'List Backyard Item';
  const resetBtn = document.getElementById('cancel-draft-edit-btn');
  if (resetBtn) { resetBtn.style.display = 'none'; resetBtn.textContent = 'New Listing'; }
  applyEditFormLockState(null);

  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal('ai-draft-note-input', '');
  setVal('listing-type-select', 'Offer');
  setVal('listing-title-input', '');
  setVal('listing-variety-input', '');
  setVal('listing-min-qty', '1');
  setVal('listing-moq-total', '1');
  setVal('listing-growing-notes', '');
  setVal('listing-description-input', '');
  setVal('listing-care-tip-input', '');
  setVal('listing-public-prep-notes', '');
  setVal('listing-pickup-instructions', '');

  draftFormPhotos = [];
  activeAIDraftMeta = null;
  selectTier(5);
  selectCategory('produce', false);
  onListingTypeChange();
  renderPhotoUploadPreview();
  renderAIConfirmChips();
  if (syncDefaults) syncListFormWithActiveUser(true);
}

function selectPreset(presetKey) {
  selectedPresetKey = presetKey;
  document.querySelectorAll('.preset-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.key === presetKey);
  });
  const titleInput = document.getElementById('listing-title-input');
  if (titleInput && !titleInput.value.trim() && PRESETS[presetKey]) {
    titleInput.value = PRESETS[presetKey].replace(/^[^\w]+/, '').trim();
  }
}

function selectTier(tierCost) {
  selectedTierCost = [5, 10, 15].includes(tierCost) ? tierCost : 5;
  document.querySelectorAll('.segmented-btn').forEach(btn => {
    btn.classList.toggle('selected', parseInt(btn.dataset.tier) === selectedTierCost);
  });
  updateListingQtySummary();
}

async function submitNewListing(event, targetStatus = 'Available') {
  if (event && typeof event.preventDefault === 'function') event.preventDefault();
  const titleInput = document.getElementById('listing-title-input');
  const title = titleInput ? titleInput.value.trim() : '';
  if (!title) { alert('Please enter a listing title.'); return; }

  const activeUser = await getActiveUser();
  if (targetStatus === 'Available' && !requireVerificationForAction(activeUser, 'list', () => submitNewListing(null, 'Available'))) {
    return;
  }
  if (targetStatus === 'Available' && activeUser.address_verified && activeUser.Street_Address) {
    const geoCheck = validateMeetupAddressWithinRadius(activeUser, {
      street: activeUser.Street_Address,
      city: activeUser.City,
      state: activeUser.State || 'CA',
      zip: activeUser.Zip
    });
    if (!geoCheck.valid) {
      alert(`⚠️ ${geoCheck.error}\n\nPlease update your pickup address in Profile to be within ${VERIFICATION_CONFIG.MAX_MEETUP_RADIUS_MILES} miles of your verified address.`);
      navigateTo('profile');
      return;
    }
  }
  if (targetStatus === 'Available' && !activeUser.Street_Address) {
    const proceed = confirm("⚠️ You haven't set a pickup address on your profile. Buyers won't know where to go after claiming. Proceed anyway?\n\nTip: Set your address in the Profile tab.");
    if (!proceed) { navigateTo('profile'); return; }
  }

  const listings = await getListings();
  const editingId = document.getElementById('editing-listing-id')?.value || '';
  const existingIdx = editingId ? listings.findIndex(l => l.ListingID === editingId) : -1;
  const existingItem = existingIdx >= 0 ? normalizeListing(listings[existingIdx], activeUser) : null;
  const isUpdatingActive = Boolean(existingItem && existingItem.Status === 'Available');
  const claimedLots = (_editingListingMeta && _editingListingMeta.listingId === editingId)
    ? _editingListingMeta.claimedLots
    : (existingItem ? Math.max(0, (existingItem.total_lots || 1) - getListingRemainingMoq(existingItem)) : 0);
  const hasActivePickup = Boolean(_editingListingMeta && _editingListingMeta.listingId === editingId && _editingListingMeta.hasActivePickup);

  if (targetStatus === 'Draft' && (claimedLots > 0 || hasActivePickup)) {
    alert('Cannot move to Draft while bulks are already claimed. You can update details or stop new claims instead.');
    return;
  }

  const type = (claimedLots > 0 || hasActivePickup) && existingItem
    ? existingItem.type
    : (document.getElementById('listing-type-select')?.value || 'Offer');
  const readiness = document.getElementById('listing-readiness-select')?.value || LISTING_CATEGORIES[selectedCategory].defaultReadiness;
  const variety = (document.getElementById('listing-variety-input')?.value || '').trim();
  const minQty = (claimedLots > 0 || hasActivePickup) && existingItem
    ? existingItem.min_qty
    : Math.max(0.25, parseFloat(document.getElementById('listing-min-qty')?.value || '1') || 1);
  const uom = (claimedLots > 0 || hasActivePickup) && existingItem
    ? existingItem.uom
    : (document.getElementById('listing-uom-select')?.value || LISTING_CATEGORIES[selectedCategory].defaultUom);
  const tierCostFinal = (claimedLots > 0 || hasActivePickup) && existingItem
    ? existingItem.Tier_Level
    : selectedTierCost;
  const requestedTotalLots = Math.max(1, parseInt(document.getElementById('listing-moq-total')?.value || '1', 10) || 1);
  const totalLots = Math.max(requestedTotalLots, claimedLots);
  const remainingLots = targetStatus === 'Draft' ? totalLots : Math.max(0, totalLots - claimedLots);
  const finalStatus = targetStatus === 'Draft'
    ? 'Draft'
    : (remainingLots > 0 ? 'Available' : (hasActivePickup ? 'In_Escrow' : 'Completed'));
  const moqUnitFormatted = formatQtyUom(minQty, uom);

  const chemFree = Boolean(document.getElementById('listing-chemical-free-toggle')?.checked);
  const growingNotes = (document.getElementById('listing-growing-notes')?.value || '').trim();
  const description = (document.getElementById('listing-description-input')?.value || '').trim();
  const careTip = (document.getElementById('listing-care-tip-input')?.value || '').trim();
  const fulfillmentMode = document.getElementById('listing-fulfillment-mode')?.value || (
    (readiness === 'picked_to_order' || readiness === 'cut_to_order') ? 'scheduled_meetup' : (activeUser.default_fulfillment_mode || 'porch_instant')
  );
  const pickupMode = document.getElementById('listing-pickup-mode')?.value || (fulfillmentMode === 'scheduled_meetup' ? 'porch_window' : 'porch_async');
  const pickupWindow = (document.getElementById('listing-pickup-window')?.value || '').trim() || (
    fulfillmentMode === 'scheduled_meetup' ? formatAvailabilitySummary(activeUser) : 'Anytime (Porch Drop)'
  );
  const publicPrepNotes = (document.getElementById('listing-public-prep-notes')?.value || '').trim();
  const privatePickupInstructions = (document.getElementById('listing-pickup-instructions')?.value || '').trim();
  const meetupLocType = document.getElementById('listing-meetup-location-type')?.value || 'home';
  let customMeetupAddress = '';
  let customMeetupParts = null;
  let approxZip = activeUser.Zip || '';
  let approxCity = activeUser.City || '';

  if (meetupLocType === 'custom') {
    const cStreet = (document.getElementById('listing-custom-street')?.value || '').trim();
    const cCity = (document.getElementById('listing-custom-city')?.value || '').trim();
    const cState = (document.getElementById('listing-custom-state')?.value || 'CA').trim().toUpperCase();
    const cZip = (document.getElementById('listing-custom-zip')?.value || '').trim();
    if (!cStreet || !cCity || !/^\d{5}$/.test(cZip)) {
      alert('Please enter a valid custom meetup spot/street, city, and 5-digit US ZIP code.');
      return;
    }
    if (activeUser.address_verified) {
      const geoCheck = validateMeetupAddressWithinRadius(activeUser, { street: cStreet, city: cCity, state: cState, zip: cZip });
      if (!geoCheck.valid) {
        alert(`📍 ${geoCheck.error}`);
        return;
      }
    }
    customMeetupParts = { street: cStreet, city: cCity, state: cState, zip: cZip };
    customMeetupAddress = `${cStreet}, ${cCity}, ${cState} ${cZip}`;
    approxZip = cZip;
    approxCity = cCity;
  }

  const nowIso = new Date().toISOString();

  // Perishable default expiry (48h for produce/flowers, 14d for plants/cuttings/seeds)
  const expiryHours = (selectedCategory === 'produce' || selectedCategory === 'flowers') ? 48 : 336;
  const expiresIso = new Date(Date.now() + expiryHours * 3600 * 1000).toISOString();

  const sanitizedPhotos = sanitizePhotosForStorage(draftFormPhotos);
  const inlinePhotoKb = estimateInlinePhotoPayloadKb(sanitizedPhotos);
  if (inlinePhotoKb > 750) {
    alert(`⚠️ Total inline photo size (${inlinePhotoKb} KB) is too large for Firestore without Cloudflare R2 enabled (max 750 KB).\n\nPlease remove 1 photo or configure window.MYB_MEDIA_UPLOAD_URL for zero-egress R2 storage.`);
    return;
  }

  const payload = {
    ListingID: editingId || generateUUID(),
    ListerID: activeUser.UserID,
    Title: title,
    variety,
    description,
    Photo_URL: selectedPresetKey || LISTING_CATEGORIES[selectedCategory].fallbackPreset,
    photos: sanitizedPhotos,
    category: selectedCategory,
    readiness_state: readiness,
    Tier_Level: tierCostFinal,
    tier_level: tierCostFinal,
    min_qty: minQty,
    uom,
    MOQ_Unit: moqUnitFormatted,
    total_lots: totalLots,
    remaining_lots: remainingLots,
    Total_MOQ_Available: totalLots,
    Remaining_MOQ: remainingLots,
    growing: {
      chemical_free: chemFree,
      chemical_free_source: chemFree ? (chemFreeSource === 'seller_profile_default' ? 'seller_profile_default' : 'seller_confirmed') : 'unspecified',
      tags: Array.from(selectedGrowingTags),
      notes: growingNotes
    },
    category_details: collectCategoryFormDetails(),
    care_or_use_tip: careTip,
    pickup: {
      neighborhood_zone: activeUser.Neighborhood_Zone || '',
      approx_zip: approxZip,
      approx_city: approxCity,
      fulfillment_mode: fulfillmentMode,
      pickup_mode: pickupMode,
      pickup_window_label: pickupWindow,
      meetup_location_type: meetupLocType,
      custom_meetup_address: customMeetupAddress,
      custom_meetup_parts: customMeetupParts,
      public_prep_notes: publicPrepNotes,
      private_pickup_instructions: privatePickupInstructions
    },
    Specific_Pickup_Instructions: privatePickupInstructions,
    ai_draft_meta: activeAIDraftMeta ? {
      generated_by_ai: true,
      model: activeAIDraftMeta.model || 'gemini-2.5-flash-lite',
      needs_confirmation: finalStatus === 'Available' ? [] : (activeAIDraftMeta.needs_confirmation || []),
      seller_confirmed_at: finalStatus === 'Available' ? nowIso : null
    } : null,
    Status: finalStatus,
    type,
    created_at: existingItem ? (existingItem.created_at || nowIso) : nowIso,
    published_at: finalStatus === 'Available' ? (existingItem && existingItem.published_at ? existingItem.published_at : nowIso) : null,
    updated_at: nowIso,
    expires_at: existingItem && existingItem.expires_at ? existingItem.expires_at : expiresIso
  };

  if (existingIdx >= 0) {
    listings[existingIdx] = payload;
  } else {
    listings.unshift(payload);
  }
  await saveListings(listings);

  resetListingForm(true);

  if (finalStatus === 'Draft') {
    await syncListFormWithActiveUser();
    await renderConsoleData();
    alert(isUpdatingActive ? '📥 Listing moved back to Private Drafts.' : '💾 Private draft saved! Only you can see it until you publish.');
  } else {
    await navigateTo('feed');
    alert(isUpdatingActive ? '✅ Listing updated!' : '✅ Item published to your neighborhood feed!');
  }
}

let selectedPurchaseSeeds = 0;
let selectedPurchasePrice = 0;

function openStripeCheckout(seeds, price) {
  selectedPurchaseSeeds = seeds;
  selectedPurchasePrice = price;
  document.getElementById('stripe-summary-desc').innerText = `Seeds Top-Up: ${seeds} Seeds`;
  document.getElementById('stripe-summary-price').innerText = price;
  document.getElementById('stripe-overlay').classList.add('active');
  document.getElementById('stripe-card-screen').style.display = 'flex';
  document.getElementById('stripe-loading-screen').classList.remove('active');
  document.getElementById('stripe-success-screen').classList.remove('active');
}

function closeStripeCheckout() {
  document.getElementById('stripe-overlay').classList.remove('active');
  // Reset overlay screens so next open starts fresh
  document.getElementById('stripe-card-screen').style.display = 'flex';
  document.getElementById('stripe-loading-screen').classList.remove('active');
  document.getElementById('stripe-success-screen').classList.remove('active');
  updateUI();
  navigateTo('wallet');
}

function processMockStripePayment(event) {
  event.preventDefault();
  document.getElementById('stripe-card-screen').style.display = 'none';
  document.getElementById('stripe-loading-screen').classList.add('active');

  setTimeout(async () => {
    document.getElementById('stripe-loading-screen').classList.remove('active');
    document.getElementById('stripe-success-screen').classList.add('active');

    const users = await getUsers();
    const activeIdx = parseInt(localStorage.getItem('activeUserIdx') || '1');
    const buyer = users[activeIdx];

    const purchaseTx = {
      TransactionID: generateUUID(),
      ListingID: null,
      BuyerID: 'system',
      SellerID: buyer.UserID,
      Token_Amount: selectedPurchaseSeeds,
      Burn_Amount: 0,
      Verification_Code: '',
      Status: 'Success'
    };
    const ledger = await getLedger();
    ledger.push(purchaseTx);
    await saveLedger(ledger);
    await updateUI();

    // Auto-close the overlay after 2.5 seconds and return to Wallet
    setTimeout(() => {
      closeStripeCheckout();
    }, 2500);
  }, 1800);
}

// 💬 MESSAGING SYSTEM DATABASE & LISTENER ACTIONS

async function setupConversationsListener() {
  if (!db) return;
  const activeUser = await getActiveUser();
  if (!activeUser) return;

  if (conversationsUnsubscribe) return; // Already subscribed

  conversationsUnsubscribe = db.collection('conversations')
    .onSnapshot(async (snapshot) => {
      const conversations = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        if (data.BuyerID === activeUser.UserID || data.SellerID === activeUser.UserID) {
          conversations.push({ id: doc.id, ...data });
        }
      });

      conversations.sort((a, b) => {
        const t1 = a.LastMessageTimestamp ? (a.LastMessageTimestamp.seconds || 0) : 0;
        const t2 = b.LastMessageTimestamp ? (b.LastMessageTimestamp.seconds || 0) : 0;
        return t2 - t1;
      });

      let unreadTotal = 0;
      conversations.forEach(c => {
        if (c.UnreadCounts && c.UnreadCounts[activeUser.UserID]) {
          unreadTotal += c.UnreadCounts[activeUser.UserID];
        }
      });

      lastUnreadChatCount = unreadTotal;
      const emailUnread = activeUser ? getAppEmails().filter(e => e.toUserId === activeUser.UserID && !e.read).length : 0;
      syncMessagesNavBadge(unreadTotal, emailUnread);

      if (currentScreen === 'messages') {
        await renderConversationsList(conversations);
      }
    }, err => {
      console.error("Conversations snapshot listener error:", err);
    });
}

async function renderConversationsList(conversations) {
  const listContainer = document.getElementById('conversations-list');
  if (!listContainer) return;

  if (conversations.length === 0) {
    listContainer.innerHTML = '<div class="empty-state">No messages yet.</div>';
    return;
  }

  const activeUser = await getActiveUser();
  const users = await getUsers();
  const listings = await getListings();

  let html = '';
  conversations.forEach(c => {
    const otherUserId = c.BuyerID === activeUser.UserID ? c.SellerID : c.BuyerID;
    const otherUser = users.find(u => u.UserID === otherUserId);
    const otherUserName = otherUser ? otherUser.Name : 'Unknown User';

    const isUnread = c.UnreadCounts && c.UnreadCounts[activeUser.UserID] > 0;
    const unreadBadge = isUnread ? `<span class="unread-indicator-badge">${c.UnreadCounts[activeUser.UserID]}</span>` : '';

    const listing = listings.find(l => l.ListingID === c.ListingID);
    const svgIcon = listing ? renderListingMediaHTML(listing, 'thumb') : PRESET_SVGS.tomato;

    const lastMsg = c.LastMessageText || 'No messages yet';

    let timeStr = '';
    if (c.LastMessageTimestamp) {
      const date = c.LastMessageTimestamp.toDate ? c.LastMessageTimestamp.toDate() : new Date(c.LastMessageTimestamp.seconds * 1000);
      timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    html += `
      <div class="conversation-card ${isUnread ? 'unread' : ''}" onclick="openChat('${c.id}')">
        <div class="conversation-thumb">${svgIcon}</div>
        <div class="conversation-details">
          <div class="conversation-row1">
            <span class="conversation-name">${otherUserName}</span>
            <span class="conversation-time">${timeStr}</span>
          </div>
          <div class="conversation-title">${listing ? listing.Title : 'Inquiry'}</div>
          <div class="conversation-preview">${lastMsg}</div>
        </div>
        ${unreadBadge}
      </div>
    `;
  });

  listContainer.innerHTML = html;
}

let _chatReturnScreen = 'messages';

function goBackFromChat() {
  const dest = (_chatReturnScreen && _chatReturnScreen !== 'chat') ? _chatReturnScreen : 'messages';
  _chatReturnScreen = 'messages';
  navigateTo(dest);
}

async function openChat(conversationId) {
  activeChatId = conversationId;
  await navigateTo('chat');

  const activeUser = await getActiveUser();
  const users = await getUsers();
  const listings = await getListings();

  try {
    const updates = {};
    updates[`UnreadCounts.${activeUser.UserID}`] = 0;
    await db.collection('conversations').doc(conversationId).update(updates);
  } catch (err) {
    console.warn("Failed to mark chat as read:", err.message);
  }

  if (messagesUnsubscribe) {
    messagesUnsubscribe();
  }

  messagesUnsubscribe = db.collection('conversations').doc(conversationId).collection('messages')
    .orderBy('Timestamp', 'asc')
    .onSnapshot(async (snapshot) => {
      const messages = [];
      snapshot.forEach(doc => {
        messages.push({ id: doc.id, ...doc.data() });
      });

      const [convDoc, ledgerNow] = await Promise.all([
        db.collection('conversations').doc(conversationId).get(),
        getLedger()
      ]);
      if (convDoc.exists) {
        const cData = convDoc.data();
        const otherUserId = cData.BuyerID === activeUser.UserID ? cData.SellerID : cData.BuyerID;
        const otherUser = users.find(u => u.UserID === otherUserId);
        const listing = listings.find(l => l.ListingID === cData.ListingID);

        document.getElementById('chat-header-name').innerText = otherUser ? otherUser.Name : 'Chat';
        document.getElementById('chat-header-listing').innerText = listing ? listing.Title : 'Inquiry';

        renderQuickReplies(listing, cData.BuyerID === activeUser.UserID, ledgerNow, cData.BuyerID, cData.SellerID);
      }

      renderMessages(messages, activeUser.UserID);
    }, err => {
      console.error("Messages snapshot error:", err);
    });
}

function renderMessages(messages, currentUserId) {
  const msgContainer = document.getElementById('chat-messages-container');
  if (!msgContainer) return;

  if (messages.length === 0) {
    msgContainer.innerHTML = '<div class="empty-state">No messages yet. Send a message below!</div>';
    return;
  }

  let html = '';
  messages.forEach(m => {
    const isOutgoing = m.SenderID === currentUserId;
    const bubbleClass = isOutgoing ? 'outgoing' : 'incoming';

    let timeStr = '';
    if (m.Timestamp) {
      const date = m.Timestamp.toDate ? m.Timestamp.toDate() : new Date(m.Timestamp.seconds * 1000);
      timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    html += `
      <div class="message-bubble ${bubbleClass}">
        <div>${m.Text}</div>
        <div class="message-time">${timeStr}</div>
      </div>
    `;
  });

  msgContainer.innerHTML = html;
  msgContainer.scrollTop = msgContainer.scrollHeight;
}

function renderQuickReplies(listing, isBuyer, ledger = [], buyerId = null, sellerId = null) {
  const container = document.getElementById('chat-quick-replies');
  if (!container) return;

  if (!listing) {
    container.innerHTML = '';
    return;
  }

  // Check active transaction between participants even when partial lots keep listing.Status === 'Available'!
  const activeParticipantTx = (ledger || []).find(
    t => t.ListingID === listing.ListingID &&
      (!buyerId || t.BuyerID === buyerId) &&
      (!sellerId || t.SellerID === sellerId) &&
      (t.Status === 'Pending_Pickup' || t.Status === 'Awaiting_Seller_Approval')
  );
  const isEscrow = Boolean(activeParticipantTx) || listing.Status === 'In_Escrow';

  let replies = [];
  if (isEscrow) {
    if (activeParticipantTx && activeParticipantTx.Status === 'Awaiting_Seller_Approval') {
      replies = isBuyer
        ? ["Do any of my 3 proposed times work? 📅", "Happy to pick up slightly firm ones! 🍈", "Bringing my own bag/tote 🛍️"]
        : ["Approving your preferred slot now! ✅", "Picking fresh right before meetup 🌿", "Could we shift 30 mins later? 🕒"];
    } else if (isBuyer) {
      replies = ["On my way! 🧭", "I'm here parked curbside! 🚗", "At the porch now! 🏡", "Running ~15m late ⏱️"];
    } else {
      replies = ["Picked fresh & packed! 🧺", "Walking out to your car now! 🚗", "Placed on porch! ✅", "Added a little extra for you! 🎁"];
    }
  } else {
    if (isBuyer) {
      replies = ["Is this still available? 🌱", "Grown without pesticides? 🌿", "Does your calendar window work this week? 📅"];
    } else {
      replies = ["Yes, available — tap Reserve to pick a slot! ✅", "100% unsprayed backyard grown 🌿", "I always pack a little extra! 🎁"];
    }
  }

  let html = '';
  replies.forEach(r => {
    html += `<button class="quick-reply-pill" onclick="selectQuickReply('${r.replace(/'/g, "\\'")}')">${r}</button>`;
  });
  container.innerHTML = html;
}

async function selectQuickReply(text) {
  const input = document.getElementById('chat-message-input');
  if (input) {
    input.value = text;
    await sendChatMessage();
  }
}

async function sendChatMessage() {
  if (!db || !activeChatId) return;
  const input = document.getElementById('chat-message-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const activeUser = await getActiveUser();
  if (!requireVerificationForAction(activeUser, 'message', () => navigateTo('messages'))) {
    return;
  }

  const msgData = {
    SenderID: activeUser.UserID,
    Text: text,
    Timestamp: firebase.firestore.FieldValue.serverTimestamp(),
    Read: false
  };

  input.value = '';

  try {
    await db.collection('conversations').doc(activeChatId).collection('messages').add(msgData);

    const convRef = db.collection('conversations').doc(activeChatId);
    const convDoc = await convRef.get();
    if (convDoc.exists) {
      const cData = convDoc.data();
      const otherUserId = cData.BuyerID === activeUser.UserID ? cData.SellerID : cData.BuyerID;

      const recipientUnread = (cData.UnreadCounts && cData.UnreadCounts[otherUserId]) || 0;
      const newUnreadCounts = { ...cData.UnreadCounts };
      newUnreadCounts[otherUserId] = recipientUnread + 1;
      newUnreadCounts[activeUser.UserID] = 0;

      await convRef.update({
        LastMessageText: text,
        LastMessageSenderID: activeUser.UserID,
        LastMessageTimestamp: firebase.firestore.FieldValue.serverTimestamp(),
        UnreadCounts: newUnreadCounts
      });
    }
  } catch (err) {
    console.error("Error sending message:", err);
    alert("Failed to send message: " + err.message);
  }
}

function handleChatInputKey(event) {
  if (event.key === 'Enter') {
    sendChatMessage();
  }
}

async function startInquiry(listingId) {
  if (!db) return;
  const activeUser = await getActiveUser();
  const listings = await getListings();
  const listing = listings.find(l => l.ListingID === listingId);

  if (!listing) {
    alert("Listing not found.");
    return;
  }

  const sellerId = listing.ListerID;
  if (activeUser.UserID === sellerId) {
    alert("You cannot message yourself.");
    return;
  }

  const convId = `chat_${listingId}_${activeUser.UserID}`;

  try {
    const convRef = db.collection('conversations').doc(convId);
    const convDoc = await convRef.get();

    if (!convDoc.exists) {
      const initUnreadCounts = {};
      initUnreadCounts[activeUser.UserID] = 0;
      initUnreadCounts[sellerId] = 0;

      await convRef.set({
        ConversationID: convId,
        ListingID: listingId,
        ListingTitle: listing.Title,
        BuyerID: activeUser.UserID,
        SellerID: sellerId,
        LastMessageText: '',
        LastMessageSenderID: '',
        LastMessageTimestamp: firebase.firestore.FieldValue.serverTimestamp(),
        UnreadCounts: initUnreadCounts
      });
    }

    if (currentScreen && currentScreen !== 'chat') _chatReturnScreen = currentScreen;
    await openChat(convId);
  } catch (err) {
    console.error("Error starting inquiry:", err);
    alert("Could not open chat: " + err.message);
  }
}

async function openChatFromTx(txId) {
  if (!db) return;
  const ledger = await getLedger();
  const tx = ledger.find(t => t.TransactionID === txId);
  if (!tx) {
    alert("Transaction not found.");
    return;
  }

  const activeUser = await getActiveUser();
  const otherUserId = tx.BuyerID === activeUser.UserID ? tx.SellerID : tx.BuyerID;

  const convId = `chat_${tx.ListingID}_${tx.BuyerID}`;

  try {
    const convRef = db.collection('conversations').doc(convId);
    const convDoc = await convRef.get();

    if (!convDoc.exists) {
      const listings = await getListings();
      const listing = listings.find(l => l.ListingID === tx.ListingID);
      const listingTitle = listing ? listing.Title : 'Active Exchange';

      const initUnreadCounts = {};
      initUnreadCounts[tx.BuyerID] = 0;
      initUnreadCounts[tx.SellerID] = 0;

      await convRef.set({
        ConversationID: convId,
        ListingID: tx.ListingID,
        ListingTitle: listingTitle,
        BuyerID: tx.BuyerID,
        SellerID: tx.SellerID,
        LastMessageText: '',
        LastMessageSenderID: '',
        LastMessageTimestamp: firebase.firestore.FieldValue.serverTimestamp(),
        UnreadCounts: initUnreadCounts
      });
    }

    if (currentScreen && currentScreen !== 'chat') _chatReturnScreen = currentScreen;
    await openChat(convId);
  } catch (err) {
    console.error("Error opening chat from transaction:", err);
    alert("Could not open chat: " + err.message);
  }
}

// ════════════════════════════════════════════════════════════════════════════
// RATING SYSTEM
// ════════════════════════════════════════════════════════════════════════════

let _ratingTxId = null;
let _ratingRateeId = null;
let _selectedStars = 0;
let _selectedTags = [];
let _nextPickupAfterRatingTxId = null;

// 3-point rating scale
const STAR_LABELS = ['', 'Needs Improvement 😕', 'Good 👍', 'Exceptional 🌟'];

function toggleRatingQualityForm() {
  const box = document.getElementById('rating-quality-form-box');
  if (box) {
    box.style.display = (box.style.display === 'none' || !box.style.display) ? 'block' : 'none';
  }
}

const RUBRIC_RATING_KEYS = [
  'Items as Described ✅',
  'Great Quality 🌿',
  'Smooth Pickup 📦',
  'Would Trade Again 🔄'
];
let _rubricScores = {};

function showRatingModal(tx, users, listing, nextActiveTx = null, openQualityDirect = false) {
  _ratingTxId = tx.TransactionID;
  _ratingRateeId = tx.SellerID;
  _selectedStars = 0;
  _selectedTags = [];
  _rubricScores = {};
  RUBRIC_RATING_KEYS.forEach(k => { _rubricScores[k] = 0; });
  _nextPickupAfterRatingTxId = nextActiveTx ? nextActiveTx.TransactionID : null;

  const seller = users.find(u => u.UserID === tx.SellerID);
  const sellerName = seller ? seller.Name : 'Seller';
  const nl = listing ? normalizeListing(listing, seller) : null;

  const overlay = document.getElementById('rating-modal-overlay');
  const formState = document.getElementById('rating-form-state');
  const successState = document.getElementById('rating-success-state');
  if (!overlay) return;

  const nameEl = document.getElementById('rating-seller-name');
  if (nameEl) nameEl.textContent = `🌱 ${sellerName}`;

  // Populate Digital Receipt + Care Tip + 24h Partial Seed Quality Refund Drawer
  const receiptEl = document.getElementById('rating-receipt-box');
  if (receiptEl) {
    const qtySettled = tx.Actual_Qty || tx.Reserved_Qty || tx.total_qty || 1;
    const uom = tx.Actual_UOM || tx.uom || (nl ? nl.uom : 'lb');
    const delta = tx.Adjustment_Delta_Seeds || 0;
    const deltaBadge = delta < 0
      ? `<span class="receipt-delta-badge refund">💸 +${Math.abs(delta)} unused Seeds refunded</span>`
      : delta > 0
        ? `<span class="receipt-delta-badge extra">+${delta} extra Seeds settled</span>`
        : `<span class="receipt-delta-badge">✓ Exact escrow settled</span>`;
    const defaultAffected = Math.max(0.25, Math.round((qtySettled * 0.25) * 4) / 4);
    const hasClaim = Boolean(tx.Quality_Claim);

    receiptEl.innerHTML = `
      <div class="rating-receipt-card">
        <div class="rrc-top">
          <div>
            <div class="rrc-kicker">🧾 Pickup Complete · Digital Receipt</div>
            <div class="rrc-main">${escapeHtml(formatQtyUom(qtySettled, uom))} · ${escapeHtml(nl ? nl.Title : 'Backyard Item')}</div>
          </div>
          <div class="rrc-seeds">🌱 ${tx.Token_Amount} Seeds</div>
        </div>
        <div class="rrc-meta-row">
          ${deltaBadge}
          ${_nextPickupAfterRatingTxId ? `<span class="receipt-next-stop-tag">🗺️ Next stop queued!</span>` : ''}
        </div>
        ${nl && nl.care_or_use_tip ? `
          <div class="rrc-care-tip">💡 <strong>Kitchen / Care Tip:</strong> ${escapeHtml(nl.care_or_use_tip)}</div>
        ` : ''}
        ${!hasClaim ? `
          <div style="margin-top:0.4rem;">
            <button type="button" class="quality-link-btn" onclick="toggleRatingQualityForm()">
              🍋 Something overripe or damaged? Request 24h partial Seed refund
            </button>
            <div id="rating-quality-form-box" style="display:${openQualityDirect ? 'block' : 'none'};margin-top:0.45rem;">
              <div style="display:grid;grid-template-columns:0.8fr 1.2fr;gap:0.4rem;">
                <div>
                  <label style="font-size:0.66rem;color:var(--text-muted);">Affected (${escapeHtml(uom)})</label>
                  <input type="number" id="rating-quality-qty" class="form-input" style="font-size:0.76rem;padding:0.35rem;"
                    value="${defaultAffected}" min="0.25" max="${qtySettled}" step="0.25">
                </div>
                <div>
                  <label style="font-size:0.66rem;color:var(--text-muted);">Quick Note</label>
                  <input type="text" id="rating-quality-note" class="form-input" style="font-size:0.76rem;padding:0.35rem;"
                    placeholder="e.g. ~2 lb overripe inside bag">
                </div>
              </div>
              <button type="button" class="chat-coord-btn" style="width:100%;margin-top:0.4rem;font-size:0.76rem;"
                onclick="submitQualityIssueClaim('${tx.TransactionID}','rating-quality-qty','rating-quality-note')">
                💸 Request Partial Seed Refund
              </button>
            </div>
          </div>
        ` : `<div style="font-size:0.7rem;color:var(--accent-yellow);margin-top:0.35rem;">🍋 Quality claim (${tx.Quality_Claim.refund_seeds} Seeds): ${tx.Quality_Claim.status}</div>`}
      </div>
    `;
  }

  // Reset 4-rubric buttons + legacy .point-btn/.star-btn
  document.querySelectorAll('.rubric-pt-btn, .point-btn, .star-btn').forEach(btn => {
    btn.classList.remove('selected', 'hovered');
  });

  const label = document.getElementById('rating-label');
  if (label) label.textContent = 'Rate all 4 rubrics (0/4 rated)';

  document.querySelectorAll('.rating-tag-chip').forEach(chip => chip.classList.remove('selected'));

  const submitBtn = document.getElementById('rating-submit-btn');
  if (submitBtn) submitBtn.classList.remove('enabled');

  const skipBtn = overlay.querySelector('.rating-skip-btn');
  if (skipBtn) {
    skipBtn.textContent = _nextPickupAfterRatingTxId ? 'Skip & Open Next Stop →' : 'Skip for now';
  }

  if (formState) formState.style.display = 'block';
  if (successState) successState.classList.remove('active');

  overlay.classList.add('active');
}

function closeRatingModal() {
  const overlay = document.getElementById('rating-modal-overlay');
  if (overlay) overlay.classList.remove('active');
  if (_nextPickupAfterRatingTxId) {
    activeVerificationTxId = _nextPickupAfterRatingTxId;
    _nextPickupAfterRatingTxId = null;
    navigateTo('verification');
  } else {
    navigateTo('feed');
  }
}

function selectRubricScore(rubricKey, score) {
  _rubricScores[rubricKey] = score;
  const row = document.querySelector(`.rubric-rate-row[data-rubric="${rubricKey}"]`);
  if (row) {
    row.querySelectorAll('.rubric-pt-btn').forEach(btn => {
      btn.classList.toggle('selected', parseInt(btn.dataset.score, 10) === score);
    });
  }
  const vals = RUBRIC_RATING_KEYS.map(k => _rubricScores[k] || 0);
  const ratedCount = vals.filter(v => v > 0).length;
  const label = document.getElementById('rating-label');
  const submitBtn = document.getElementById('rating-submit-btn');

  if (ratedCount === RUBRIC_RATING_KEYS.length) {
    const avg = Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
    _selectedStars = avg;
    _selectedTags = [...RUBRIC_RATING_KEYS];
    const rounded = Math.max(1, Math.min(3, Math.round(avg)));
    if (label) label.textContent = `Overall: ${STAR_LABELS[rounded] || ''} (${avg}/3)`;
    if (submitBtn) submitBtn.classList.add('enabled');
  } else {
    _selectedStars = 0;
    if (label) label.textContent = `Rate all 4 rubrics (${ratedCount}/4 rated)`;
    if (submitBtn) submitBtn.classList.remove('enabled');
  }
}

function selectStar(stars) {
  _selectedStars = stars;
  const label = document.getElementById('rating-label');
  if (label) label.textContent = STAR_LABELS[stars] || '';

  // Highlight only the selected point-btn (single-select for 3-point system)
  document.querySelectorAll('.point-btn').forEach(btn => {
    btn.classList.toggle('selected', parseInt(btn.dataset.star) === stars);
  });

  const submitBtn = document.getElementById('rating-submit-btn');
  if (submitBtn) submitBtn.classList.add('enabled');
}

// hoverStars / unhoverStars are no-ops for the 3-point button layout
// (CSS :hover handles the visual; no cascade highlight needed)
function hoverStars() { }
function unhoverStars() { }

function toggleRatingTag(el, tag) {
  const isSelected = el.classList.contains('selected');
  if (isSelected) {
    el.classList.remove('selected');
    _selectedTags = _selectedTags.filter(t => t !== tag);
  } else {
    el.classList.add('selected');
    _selectedTags.push(tag);
  }
}

async function submitRatingFromModal() {
  const vals = RUBRIC_RATING_KEYS.map(k => _rubricScores[k] || 0);
  const allRubricsRated = vals.every(v => v >= 1 && v <= 3);
  if (!allRubricsRated && _selectedStars === 0) return;

  const overallStars = allRubricsRated
    ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10
    : _selectedStars;
  const tagsToSave = allRubricsRated ? [...RUBRIC_RATING_KEYS] : _selectedTags;
  const rubricScoresPayload = allRubricsRated ? { ..._rubricScores } : null;

  await submitRating(_ratingTxId, _ratingRateeId, overallStars, tagsToSave, rubricScoresPayload);

  // Show success state
  const formState = document.getElementById('rating-form-state');
  const successState = document.getElementById('rating-success-state');
  const successSub = document.getElementById('rating-success-sub');
  if (formState) formState.style.display = 'none';
  if (successState) successState.classList.add('active');

  const users = await getUsers();
  const ratee = users.find(u => u.UserID === _ratingRateeId);
  if (successSub && ratee) {
    const rounded = Math.max(1, Math.min(3, Math.round(overallStars)));
    const label = STAR_LABELS[rounded] || 'rated';
    successSub.textContent = `You gave ${ratee.Name.split(' ')[0]} ${overallStars}/3 (${label}) across all 4 rubrics — thank you for helping your community!`;
  }

  setTimeout(() => closeRatingModal(), 1100);
}

async function submitRating(txId, rateeId, stars, tags, rubricScores = null) {
  const users = await getUsers();
  const activeUser = await getActiveUser();

  const ratingDoc = {
    ratingId: generateUUID(),
    txId,
    raterId: activeUser.UserID,
    rateeId,
    stars,
    tags: tags || [],
    rubric_scores: rubricScores || null,
    createdAt: new Date().toISOString()
  };

  // Save to Firestore ratings collection
  try {
    if (db) {
      await db.collection('ratings').doc(ratingDoc.ratingId).set(ratingDoc);
    }
  } catch (err) {
    console.warn('[Rating] Firestore save failed, using localStorage fallback:', err.message);
  }

  // Also persist locally so we can recompute without Firestore
  const stored = JSON.parse(localStorage.getItem('ratings') || '[]');
  stored.push(ratingDoc);
  localStorage.setItem('ratings', JSON.stringify(stored));

  // Recompute average_rating for the ratee
  await recomputeAverageRating(rateeId);

  console.log(`[Rating] ★${stars} submitted for ${rateeId}`, tags);
}

async function recomputeAverageRating(userId) {
  // Gather all ratings for this user from Firestore + localStorage
  let allRatings = [];
  try {
    if (db) {
      const snap = await db.collection('ratings').where('rateeId', '==', userId).get();
      snap.forEach(doc => allRatings.push(doc.data()));
    }
  } catch (err) {
    console.warn('[Rating] Could not fetch from Firestore, using localStorage:', err.message);
  }

  if (allRatings.length === 0) {
    // Fall back to localStorage
    const stored = JSON.parse(localStorage.getItem('ratings') || '[]');
    allRatings = stored.filter(r => r.rateeId === userId);
  }

  if (allRatings.length === 0) return;

  const avg = allRatings.reduce((sum, r) => sum + r.stars, 0) / allRatings.length;
  const rounded = Math.max(1, Math.min(3, Math.round(avg * 10) / 10)); // Clamped to 1–3 scale, 1 decimal place

  // Update user record
  const users = await getUsers();
  const userIdx = users.findIndex(u => u.UserID === userId);
  if (userIdx !== -1) {
    users[userIdx].average_rating = rounded;
    await saveUsers(users);
    console.log(`[Rating] ${users[userIdx].Name} average_rating updated to ${rounded}`);
  }
}

window.initializeFirebase = initializeFirebase;
window.initDatabase = initDatabase;

// === PUBLIC PROFILE PAGE ===

let pendingPublicProfileUserId = null;

function navigateToPublicProfile(userId) {
  pendingPublicProfileUserId = userId;
  navigateTo('public-profile');
}

async function getAllRatingsForUser(userId) {
  let allRatings = [];
  try {
    if (db) {
      const snap = await db.collection('ratings').where('rateeId', '==', userId).get();
      snap.forEach(doc => allRatings.push(doc.data()));
    }
  } catch (err) {
    console.warn('[PublicProfile] Firestore ratings fetch failed:', err.message);
  }
  if (allRatings.length === 0) {
    const stored = JSON.parse(localStorage.getItem('ratings') || '[]');
    allRatings = stored.filter(r => r.rateeId === userId);
  }
  return allRatings;
}

function computeRubricAverages(ratings) {
  const RUBRIC_TAGS = [
    'Items as Described ✅',
    'Great Quality 🌿',
    'Smooth Pickup 📦',
    'Would Trade Again 🔄'
  ];

  return RUBRIC_TAGS.map(tag => {
    const scores = [];
    ratings.forEach(r => {
      if (r.rubric_scores && typeof r.rubric_scores[tag] === 'number' && r.rubric_scores[tag] > 0) {
        scores.push(r.rubric_scores[tag]);
      } else if (r.tags && r.tags.includes(tag) && typeof r.stars === 'number') {
        scores.push(r.stars);
      }
    });
    const count = scores.length;
    const avg = count > 0
      ? scores.reduce((sum, s) => sum + s, 0) / count
      : 0;
    const level = avg >= 2.5 ? 'Exceptional' : avg >= 1.5 ? 'Good' : avg > 0 ? 'Needs Improvement' : '—';
    const barColor = avg >= 2.5 ? 'var(--accent-green)' : avg >= 1.5 ? 'var(--accent-yellow)' : avg > 0 ? 'var(--accent-terracotta)' : 'rgba(255,255,255,0.1)';
    return { tag, count, avg: Math.round(avg * 10) / 10, level, barColor, barPct: (avg / 3) * 100 };
  });
}

// Badge definitions for earned badge grid
const BADGE_DEFS = [
  {
    id: 'phone_verified', icon: '📱', name: 'Phone Verified', color: '#2dd4a8',
    check: u => u.phone_verified === true,
    howEarned: 'Completed phone number verification via SMS code.',
    dateField: 'phone_verified_at',
    processingTime: '< 1 min'
  },
  {
    id: 'id_verified', icon: '🪪', name: 'ID Verified', color: '#60a5fa',
    check: u => u.identity_verified === true,
    howEarned: 'Submitted and passed government ID verification.',
    dateField: null,
    processingTime: '1 business day'
  },
  {
    id: 'community_referred', icon: '🤝', name: 'Community Referred', color: '#f59e0b',
    check: u => !!u.referred_by_user_id,
    howEarned: 'Joined via a referral from an existing Verified Neighbor.',
    dateField: 'account_created_at',
    processingTime: 'Instant'
  },
  {
    id: 'first_pickup', icon: '🌱', name: 'First Pickup', color: '#34d399',
    check: u => (u.completed_pickups_count || 0) >= 1,
    howEarned: 'Completed their first successful porch pickup.',
    dateField: null,
    processingTime: 'Instant'
  },
  {
    id: 'trusted_trader', icon: '⭐', name: 'Trusted Trader', color: '#fbbf24',
    check: u => (u.completed_pickups_count || 0) >= 5,
    howEarned: 'Completed 5+ successful pickups with no disputes.',
    dateField: null,
    processingTime: 'Instant'
  },
  {
    id: 'neighborhood_hero', icon: '🏆', name: 'Neighborhood Hero', color: '#a78bfa',
    check: u => (u.completed_pickups_count || 0) >= 10,
    howEarned: 'Completed 10+ successful pickups — a true community pillar.',
    dateField: null,
    processingTime: 'Instant'
  },
  {
    id: 'no_show_free', icon: '🎯', name: 'No-Show Free', color: '#fb923c',
    check: u => (u.no_show_count || 0) === 0 && (u.completed_pickups_count || 0) >= 5,
    howEarned: '0 no-shows after 5+ completed pickups.',
    dateField: null,
    processingTime: 'Instant'
  },
  {
    id: 'top_rated', icon: '💎', name: 'Top Rated', color: '#2dd4bf',
    check: u => hasNumericRating(u.average_rating) && u.average_rating >= 2.7,
    howEarned: 'Average rating of Exceptional (≥ 2.7 / 3) across all rubrics.',
    dateField: null,
    processingTime: 'After 3+ ratings'
  }
];

async function renderPublicProfile(userId) {
  const screen = document.getElementById('public-profile-screen');
  if (!screen) return;

  const users = await getUsers();
  const user = users.find(u => u.UserID === userId);
  if (!user) {
    screen.innerHTML = '<div class="empty-state">User not found.</div>';
    return;
  }

  const listings = await getListings();
  const activeListings = listings.filter(l => l.ListerID === userId && l.Status === 'Available');
  const ratings = await getAllRatingsForUser(userId);
  const rubricData = computeRubricAverages(ratings);
  const impact = await computeFoodMilesAvoided(userId);
  const produceStats = await computeProduceStats(userId);
  const tier = getVerificationTier(user);
  const memberSince = user.account_created_at ? new Date(user.account_created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Unknown';

  // Hero headline
  const pickupCount = user.completed_pickups_count || 0;
  const avgRating = user.average_rating;
  const hasRating = hasNumericRating(avgRating);
  const avgLabel = hasRating ? (avgRating >= 2.5 ? 'Exceptional' : avgRating >= 1.5 ? 'Good' : 'Needs Improvement') : 'NA';
  const headlineParts = [];
  if (pickupCount > 0) headlineParts.push(`📦 ${pickupCount} pickup${pickupCount !== 1 ? 's' : ''}`);
  headlineParts.push(hasRating ? `${avgRating >= 2.5 ? '🌟' : '👍'} ${avgLabel} avg` : '★ Rating: NA');
  if (tier === 'full') headlineParts.push('✅ ID Verified');
  else if (tier === 'referred') headlineParts.push('🤝 Referred');

  // Tier color
  const tierColor = tier === 'full' ? 'var(--accent-green)' : tier === 'referred' ? 'var(--accent-yellow)' : 'rgba(255,255,255,0.15)';

  // Rubric bars HTML
  let rubricHTML = '';
  rubricData.forEach(r => {
    rubricHTML += `
      <div class="rubric-bar-row">
        <div class="rubric-label">${r.tag}</div>
        <div class="rubric-bar-track">
          <div class="rubric-bar-fill" style="width:${r.barPct}%;background:${r.barColor};"></div>
        </div>
        <div class="rubric-level">${r.level}</div>
        <div class="rubric-count">(${r.count})</div>
      </div>`;
  });

  // Total ratings count
  const totalRatings = ratings.length;

  // Stats tiles
  const statsHTML = `
    <div class="stat-tile-grid">
      <div class="stat-tile">
        <div class="stat-icon">📦</div>
        <div class="stat-value">${pickupCount}</div>
        <div class="stat-label">Transactions Completed</div>
      </div>
      <div class="stat-tile">
        <div class="stat-icon">⚖️</div>
        <div class="stat-value">${produceStats.produceSoldLbs > 0 ? produceStats.produceSoldLbs + ' lbs' : '—'}</div>
        <div class="stat-label">Produce Sold</div>
      </div>
      <div class="stat-tile">
        <div class="stat-icon">🛒</div>
        <div class="stat-value">${produceStats.produceReceivedLbs > 0 ? produceStats.produceReceivedLbs + ' lbs' : '—'}</div>
        <div class="stat-label">Produce Received</div>
      </div>
      <div class="stat-tile">
        <div class="stat-icon">💸</div>
        <div class="stat-value">${produceStats.avgSeedValue > 0 ? produceStats.avgSeedValue + ' Seeds' : '—'}</div>
        <div class="stat-label">Avg Seed Value</div>
      </div>
    </div>`;

  // Impact row
  const co2Display = impact.totalCO2Grams >= 1000
    ? `~${(impact.totalCO2Grams / 1000).toFixed(1)} kg`
    : `~${impact.totalCO2Grams}g`;
  const impactHTML = impact.txCount > 0 ? `
    <div class="impact-row">
      <div class="impact-pill">
        <span class="impact-icon">🚗</span>
        <span class="impact-value">~${impact.totalMilesAvoided.toLocaleString()} miles</span>
        <span class="impact-sub">food miles saved</span>
      </div>
      <div class="impact-pill">
        <span class="impact-icon">🌿</span>
        <span class="impact-value">${co2Display}</span>
        <span class="impact-sub">CO₂ saved</span>
      </div>
    </div>
    <div class="impact-footnote">Based on 1,500-mile US avg food miles vs. local pickup distance</div>
  ` : '';

  // Active listings rail
  let listingsRailHTML = '';
  if (activeListings.length > 0) {
    let cardsHTML = '';
    const activeUser = await getActiveUser();
    activeListings.forEach(raw => {
      const l = normalizeListing(raw, user);
      const isOwn = l.ListerID === activeUser.UserID;
      cardsHTML += `
        <div class="listing-rail-card" style="cursor:pointer;" onclick="openListingDetail('${l.ListingID}')">
          <div class="listing-rail-icon">${renderListingMediaHTML(l, 'thumb')}</div>
          <div class="listing-rail-title">${escapeHtml(l.Title)}</div>
          <div class="listing-rail-tier">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21h1.9l1-2.3A4.49 4.49 0 008 19c8 0 9-8 9-8-.9.4-2 .72-3 .8C18 9 17 8 17 8z"/></svg>
            ${l.Tier_Level} Seeds · ${escapeHtml(l.MOQ_Unit)}
          </div>
          ${isOwn
          ? `<button class="listing-rail-claim" onclick="event.stopPropagation();openEditListing('${l.ListingID}')">✏️ Edit</button>`
          : `<button class="listing-rail-claim" onclick="event.stopPropagation();openClaimModal('${l.ListingID}', 1)">Claim</button>`}
        </div>`;
    });
    listingsRailHTML = `
      <div class="profile-section">
        <div class="profile-section-header">
          <span>Active Listings</span>
          <span class="section-count">${activeListings.length}</span>
        </div>
        <div class="listing-rail">${cardsHTML}</div>
      </div>`;
  } else {
    listingsRailHTML = `
      <div class="profile-section">
        <div class="profile-section-header">Active Listings</div>
        <div class="empty-state" style="padding:1rem;font-size:0.85rem;">
          ${user.Name.split(' ')[0]} has no active listings right now.
        </div>
      </div>`;
  }

  // Earned badges
  const earnedBadges = BADGE_DEFS.filter(b => b.check(user));
  let badgesHTML = '';
  if (earnedBadges.length > 0) {
    let tilesHTML = '';
    earnedBadges.forEach(b => {
      const earnedDate = b.dateField && user[b.dateField]
        ? new Date(user[b.dateField]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : 'Auto-awarded';
      tilesHTML += `
        <div class="badge-tile" style="--badge-color: ${b.color}">
          <div class="badge-tile-icon">${b.icon}</div>
          <div class="badge-tile-name">${b.name}</div>
          <div class="badge-tooltip">
            <div class="badge-tooltip-title">${b.icon} ${b.name}</div>
            <div class="badge-tooltip-row"><span class="badge-tt-label">How earned:</span> ${b.howEarned}</div>
            <div class="badge-tooltip-row"><span class="badge-tt-label">Earned:</span> ${earnedDate}</div>
            <div class="badge-tooltip-row"><span class="badge-tt-label">Processing:</span> ${b.processingTime}</div>
          </div>
        </div>`;
    });
    badgesHTML = `
      <div class="profile-section">
        <div class="profile-section-header">
          <span>Badges Earned</span>
          <span class="section-count">${earnedBadges.length}</span>
        </div>
        <div class="badge-grid">${tilesHTML}</div>
      </div>`;
  }

  // Assemble full profile
  screen.innerHTML = `
    <div class="public-profile-wrapper">
      <button class="pp-back-btn" onclick="navigateTo('feed')">← Back to Feed</button>

      <div class="public-profile-hero" style="--tier-color: ${tierColor}">
        <div class="pp-avatar">${user.Name.split(' ').map(n => n[0]).join('')}</div>
        <div class="pp-info">
          <div class="pp-name">${user.Name}</div>
          <div class="pp-zone">${user.Neighborhood_Zone} · Member since ${memberSince}</div>
          ${headlineParts.length > 0 ? `<div class="pp-headline">${headlineParts.join(' · ')}</div>` : ''}
        </div>
      </div>

      ${totalRatings > 0 ? `
      <div class="profile-section">
        <div class="profile-section-header">
          <span>Trust Scorecard</span>
          <span class="section-count">${totalRatings} rating${totalRatings !== 1 ? 's' : ''}</span>
        </div>
        <div class="rubric-bars">${rubricHTML}</div>
      </div>` : ''}

      <div class="profile-section">
        <div class="profile-section-header">Transaction Stats</div>
        ${statsHTML}
      </div>

      ${impactHTML ? `
      <div class="profile-section">
        <div class="profile-section-header">🌍 Community Impact</div>
        ${impactHTML}
      </div>` : ''}

      ${listingsRailHTML}
      ${badgesHTML}
    </div>
  `;
}

function updateClaimMoqPreview(listingId, tierPerMoq, maxMoq) {
  const input = document.getElementById(`claim-moq-${listingId}`);
  const preview = document.getElementById(`claim-moq-preview-${listingId}`);
  if (!input || !preview) return;
  let qty = parseInt(input.value, 10) || 1;
  if (qty < 1) qty = 1;
  if (qty > maxMoq) qty = maxMoq;
  const totals = calculateMoqOrderTotals(tierPerMoq, qty);
  preview.textContent = `${totals.totalCost} Seeds`;
}

window.switchMessagesSubTab = switchMessagesSubTab;
window.renderMessagesEmailInbox = renderMessagesEmailInbox;
window.toggleTheme = toggleTheme;
window.setTheme = setTheme;
window.toggleWalletLedger = toggleWalletLedger;
window.claimListing = claimListing;
window.calculateMoqOrderTotals = calculateMoqOrderTotals;
window.getListingRemainingMoq = getListingRemainingMoq;
window.updateClaimMoqPreview = updateClaimMoqPreview;
window.verifyPorchPickupCode = verifyPorchPickupCode;
window.confirmStandardPickup = confirmStandardPickup;
window.markPorchReady = markPorchReady;
window.handlePorchPhotoSelected = handlePorchPhotoSelected;
window.shouldRequirePickupCode = shouldRequirePickupCode;
window.submitEnteredCode = submitEnteredCode;
window.autoSubmitIfFull = autoSubmitIfFull;
window.moveFocus = moveFocus;
window.openActivePickup = openActivePickup;
window.selectPreset = selectPreset;
window.selectTier = selectTier;
window.selectCategory = selectCategory;
window.renderCategoryFormDetails = renderCategoryFormDetails;
window.toggleGrowingTag = toggleGrowingTag;
window.onChemicalFreeToggleChange = onChemicalFreeToggleChange;
window.onListingTypeChange = onListingTypeChange;
window.updateListingQtySummary = updateListingQtySummary;
window.handleListingPhotosSelected = handleListingPhotosSelected;
window.removeDraftPhoto = removeDraftPhoto;
window.generateAIDraftFromForm = generateAIDraftFromForm;
window.resolveAIConfirmChip = resolveAIConfirmChip;
window.openEditListing = openEditListing;
window.loadDraftIntoForm = loadDraftIntoForm;
window.removeOwnListing = removeOwnListing;
window.removeCurrentEditingListing = removeCurrentEditingListing;
window.publishDraftListing = publishDraftListing;
window.discardDraftListing = discardDraftListing;
window.resetListingForm = resetListingForm;
window.openClaimModal = openClaimModal;
window.closeClaimModal = closeClaimModal;
window.stepClaimModalLots = stepClaimModalLots;
window.setClaimModalLots = setClaimModalLots;
window.confirmClaimFromModal = confirmClaimFromModal;
window.openListingDetail = openListingDetail;
window.setDetailPhotoIndex = setDetailPhotoIndex;
window.stepDetailLotQty = stepDetailLotQty;
window.setFeedCategoryFilter = setFeedCategoryFilter;
window.setFeedRadiusMiles = setFeedRadiusMiles;
window.submitNewListing = submitNewListing;
window.openStripeCheckout = openStripeCheckout;
window.closeStripeCheckout = closeStripeCheckout;
window.processMockStripePayment = processMockStripePayment;
window.setActiveUserIdx = setActiveUserIdx;
window.navigateTo = navigateTo;
window.saveProfile = saveProfile;
window.startInquiry = startInquiry;
window.openChatFromTx = openChatFromTx;
window.sendChatMessage = sendChatMessage;
window.handleChatInputKey = handleChatInputKey;
window.selectQuickReply = selectQuickReply;
// Verification system exports
window.handleSendOTP = handleSendOTP;
window.handleConfirmOTP = handleConfirmOTP;
window.handleResendOTP = handleResendOTP;
window.moveOTPFocus = moveOTPFocus;
window.startIDVerification = startIDVerification;
window.submitIDCapture = submitIDCapture;
window.renderVerifyScreen_IDExplainer = renderVerifyScreen_IDExplainer;
window.openReportModal = openReportModal;
window.closeReportModal = closeReportModal;
window.submitReport = submitReport;
window.copyReferralLink = copyReferralLink;
window.setPickupMode = setPickupMode;
// Rating system exports
window.showRatingModal = showRatingModal;
window.closeRatingModal = closeRatingModal;
window.selectRubricScore = selectRubricScore;
window.selectStar = selectStar;
window.hoverStars = hoverStars;
window.unhoverStars = unhoverStars;
window.toggleRatingTag = toggleRatingTag;
window.submitRatingFromModal = submitRatingFromModal;
window.navigateToPublicProfile = navigateToPublicProfile;
window.stepQuantity = stepQuantity;
window.startLiveTracking = startLiveTracking;
// Dual-Mode Meetup Plan, Mini-Calendar, T-2h Privacy & Floor-Rounded Settlement exports
window.calculateFloorSettlement = calculateFloorSettlement;
window.getMeetupAddressAccessState = getMeetupAddressAccessState;
window.normalizeAvailabilityCalendar = normalizeAvailabilityCalendar;
window.formatAvailabilitySummary = formatAvailabilitySummary;
window.projectUpcomingSlots = projectUpcomingSlots;
window.toggleProfileCalDay = toggleProfileCalDay;
window.applyProfileCalPreset = applyProfileCalPreset;
window.onProfileCalHourChange = onProfileCalHourChange;
window.toggleProfileBlockedDate = toggleProfileBlockedDate;
window.selectClaimCalendarDate = selectClaimCalendarDate;
window.toggleClaimSlotSelection = toggleClaimSlotSelection;
window.autoFillClaimBackupSlots = autoFillClaimBackupSlots;
window.appendClaimSpecialChip = appendClaimSpecialChip;
window.inlineTopUpSeeds = inlineTopUpSeeds;
window.openEmailInboxModal = openEmailInboxModal;
window.closeEmailInboxModal = closeEmailInboxModal;
window.downloadMeetupIcs = downloadMeetupIcs;
window.togglePickupQtyAdjuster = togglePickupQtyAdjuster;
window.stepPickupActualQty = stepPickupActualQty;
window.setPickupAdjustReason = setPickupAdjustReason;
window.approveMeetupSlot = approveMeetupSlot;
window.declineOrCancelMeetup = declineOrCancelMeetup;
window.declineOrCancelMeetupPrompt = declineOrCancelMeetupPrompt;
window.openRescheduleModal = openRescheduleModal;
window.confirmBuyerDayOfCheckIn = confirmBuyerDayOfCheckIn;
window.simulateMeetupTimeTravel = simulateMeetupTimeTravel;
window.updateBuyerEtaStatus = updateBuyerEtaStatus;
window.copyPickupAddress = copyPickupAddress;
window.endListingHarvestSeason = endListingHarvestSeason;
window.joinNextSeasonWaitlist = joinNextSeasonWaitlist;
window.submitQualityIssueClaim = submitQualityIssueClaim;
window.approveQualityPartialRefund = approveQualityPartialRefund;
window.openQualityClaimFromWallet = openQualityClaimFromWallet;
window.handleCodeKeydown = handleCodeKeydown;
window.handleCodePaste = handleCodePaste;
window.goBackFromChat = goBackFromChat;
window.toggleRatingQualityForm = toggleRatingQualityForm;
window.onListingFulfillmentModeChange = onListingFulfillmentModeChange;
window.onListingMeetupLocationTypeChange = onListingMeetupLocationTypeChange;
window.resolveMeetupAddress = resolveMeetupAddress;
window.renderVerifyScreen_MethodChoice = renderVerifyScreen_MethodChoice;
window.renderVerifyScreen_MailEntry = renderVerifyScreen_MailEntry;
window.handleRequestMailCode = handleRequestMailCode;
window.renderVerifyScreen_MailPending = renderVerifyScreen_MailPending;
window.demoSimulateMailArrival = demoSimulateMailArrival;
window.handleVerifyMailCode = handleVerifyMailCode;
window.dismissTrustPrimer = dismissTrustPrimer;
window.closeJITVerifyModal = closeJITVerifyModal;
window.proceedToJITVerification = proceedToJITVerification;
window.resumeJITActionAfterPhone = resumeJITActionAfterPhone;
window.resetDemoOnboardingUser = resetDemoOnboardingUser;
window.validateMeetupAddressWithinRadius = validateMeetupAddressWithinRadius;
window.sanitizePublicUser = sanitizePublicUser;
window.transitionMeetupState = transitionMeetupState;
window.getListingsByZone = getListingsByZone;
window.toggleAuthMode = toggleAuthMode;
window.toggleEmailSignUpMode = toggleEmailSignUpMode;
window.signInWithGoogle = signInWithGoogle;
window.signInWithApple = signInWithApple;
window.submitEmailAuth = submitEmailAuth;
window.signOutUser = signOutUser;
window.renderVerifyScreen_EmailEntry = renderVerifyScreen_EmailEntry;
window.handleSendEmailOTP = handleSendEmailOTP;
window.handleConfirmEmailOTP = handleConfirmEmailOTP;


window.addEventListener('DOMContentLoaded', async () => {
  console.log('\n🌍 MyYardBasket MVP - Starting Application...');

  // Step 0: Sync UI theme toggle state with saved preference
  applyTheme(getActiveTheme(), false);

  // Step 1: Initialize Firebase
  const firebaseReady = initializeFirebase();
  if (!firebaseReady) {
    console.error('❌ Cannot start app - Firebase initialization failed');
    alert('❌ Firebase not configured. Please check firebase-config.js');
    return;
  }

  // Step 2: Initialize database
  const dbReady = await initDatabase();
  if (!dbReady) {
    console.error('❌ Cannot start app - Database initialization failed');
    alert('❌ Database initialization failed. Check browser console for details.');
    return;
  }

  // Step 3: Load presets & initialize 5-category listing form
  let presetsHTML = '';
  Object.keys(PRESETS).forEach(key => {
    presetsHTML += `
      <div class="preset-card ${key === 'tomato' ? 'selected' : ''}" data-key="${key}" onclick="selectPreset('${key}')">
        ${PRESET_SVGS[key]}
        <span>${PRESETS[key].split(' ').slice(1).join(' ')}</span>
      </div>
    `;
  });
  const presetEl = document.getElementById('preset-container');
  if (presetEl) presetEl.innerHTML = presetsHTML;
  selectCategory('produce', false);
  await syncListFormWithActiveUser();

  // Step 4: Check for referral link parameter (?ref=...)
  const urlParams = new URLSearchParams(window.location.search);
  const refParam = urlParams.get('ref');
  if (refParam) {
    try {
      const referrerId = atob(refParam);
      const users = await getUsers();
      const referrer = users.find(u => u.UserID === referrerId);
      if (referrer && getVerificationTier(referrer) === 'full') {
        console.log(`[Referral] Arrived via referral from ${referrer.Name}`);
        // Store referral context for after phone verification completes
        sessionStorage.setItem('pendingReferrerId', referrerId);
      }
    } catch (e) { console.warn('[Referral] Could not parse referral param.'); }
  }

  // Step 5: Persist any expired referral downgrades & schedule active expiry checks
  const allUsers = await getUsers();
  let expiredChanged = false;
  allUsers.forEach(u => {
    if (u.verification_tier === 'referred' && u.bypass_expires_at && new Date(u.bypass_expires_at) <= new Date()) {
      u.verification_tier = u.phone_verified ? 'phone_verified' : 'unverified';
      u.bypass_expires_at = null;
      expiredChanged = true;
    } else if (u.verification_tier === 'referred') {
      scheduleBypassExpiryCheck(u);
    }
  });
  if (expiredChanged) await saveUsers(allUsers);

  // Step 5b: Clean up any expired unapproved meetup proposals or missed T-2h anti-ghost check-ins
  await cleanupExpiredMeetupHolds();

  // Step 6: Sync auth mode (Demo vs Live Firebase Auth) & navigate to feed
  syncAuthModeUI();
  if (typeof firebase !== 'undefined' && firebase.auth) {
    firebase.auth().onAuthStateChanged(async (fbUser) => {
      _liveAuthUser = fbUser || null;
      if (getAuthMode() === 'live') {
        if (fbUser) {
          await ensureUserRecordForFirebaseUser(fbUser);
          hideAuthOverlay();
          await updateUI();
        } else {
          showAuthOverlay();
        }
      }
    });
  }
  await navigateTo('feed');
  if (getAuthMode() === 'live' && !(typeof firebase !== 'undefined' && firebase.auth && firebase.auth().currentUser)) {
    showAuthOverlay();
  } else {
    maybeShowTrustPrimer();
  }
  setupConversationsListener();
  console.log('✅ Application ready!\n');
});

if ('serviceWorker' in navigator) {
  const isLocalOrStaging =
    window.SEEDS_ENV === 'staging' ||
    window.location.port === '3000' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  if (isLocalOrStaging) {
    navigator.serviceWorker.getRegistrations().then(async registrations => {
      if (registrations.length > 0) {
        for (const registration of registrations) {
          await registration.unregister();
          console.log('SW unregistered for local/staging environment');
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map(k => caches.delete(k)));
        }
      }
    });
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js')
        .then(reg => console.log('SW registered:', reg.scope))
        .catch(err => console.log('SW registration failed:', err));
    });
  }
}
