"use strict";

// Seed catalog for the Wildlife Explorer database.
// Conservation statuses are illustrative for this demo project and should
// be refreshed from a live source (e.g. IUCN Red List API) for production use.
module.exports = [
  {
    name: "African Lion",
    scientific_name: "Panthera leo",
    category: "Mammal",
    habitat: "Savanna",
    conservation_status: "Vulnerable",
    icon: "🦁",
    diet: "Carnivore",
    lifespan: "10-14 years",
    population: "~20,000",
    description:
      "A highly social big cat that lives in prides and is one of the few cats to do so.",
    fun_fact: "A lion's roar can be heard from up to 8 kilometers away.",
  },
  {
    name: "Giant Panda",
    scientific_name: "Ailuropoda melanoleuca",
    category: "Mammal",
    habitat: "Forest",
    conservation_status: "Vulnerable",
    icon: "🐼",
    diet: "Herbivore",
    lifespan: "20 years",
    population: "~1,860",
    description:
      "A bear native to south central China, easily recognized by its bold black-and-white coat.",
    fun_fact: "Pandas spend up to 12 hours a day eating bamboo.",
  },
  {
    name: "Bengal Tiger",
    scientific_name: "Panthera tigris tigris",
    category: "Mammal",
    habitat: "Forest",
    conservation_status: "Endangered",
    icon: "🐯",
    diet: "Carnivore",
    lifespan: "10-15 years",
    population: "~2,500",
    description:
      "The most numerous tiger subspecies, known for its distinctive orange coat with black stripes.",
    fun_fact:
      "No two tigers have the same stripe pattern, much like human fingerprints.",
  },
  {
    name: "Snow Leopard",
    scientific_name: "Panthera uncia",
    category: "Mammal",
    habitat: "Mountain",
    conservation_status: "Vulnerable",
    icon: "🐆",
    diet: "Carnivore",
    lifespan: "15-18 years",
    population: "~4,000-6,500",
    description:
      "An elusive big cat adapted to the cold, rugged mountains of Central Asia.",
    fun_fact:
      "Its tail can be almost as long as its body and helps with balance on steep terrain.",
  },
  {
    name: "Bald Eagle",
    scientific_name: "Haliaeetus leucocephalus",
    category: "Bird",
    habitat: "Forest",
    conservation_status: "Least Concern",
    icon: "🦅",
    diet: "Carnivore",
    lifespan: "20-30 years",
    population: "~316,700",
    description:
      "A bird of prey and the national bird of the United States, found near large bodies of water.",
    fun_fact: "Bald eagles build the largest nests of any North American bird.",
  },
  {
    name: "Emperor Penguin",
    scientific_name: "Aptenodytes forsteri",
    category: "Bird",
    habitat: "Polar",
    conservation_status: "Near Threatened",
    icon: "🐧",
    diet: "Carnivore",
    lifespan: "15-20 years",
    population: "~595,000",
    description:
      "The tallest and heaviest penguin species, breeding in the coldest environment of any bird.",
    fun_fact:
      "Males incubate a single egg on their feet for about two months through the Antarctic winter.",
  },
  {
    name: "Scarlet Macaw",
    scientific_name: "Ara macao",
    category: "Bird",
    habitat: "Rainforest",
    conservation_status: "Least Concern",
    icon: "🦜",
    diet: "Herbivore",
    lifespan: "40-50 years",
    population: "Unknown",
    description:
      "A large, vividly colored parrot native to the tropical forests of Central and South America.",
    fun_fact:
      "Scarlet macaws mate for life and are often seen flying in pairs.",
  },
  {
    name: "Green Sea Turtle",
    scientific_name: "Chelonia mydas",
    category: "Reptile",
    habitat: "Ocean",
    conservation_status: "Endangered",
    icon: "🐢",
    diet: "Herbivore",
    lifespan: "60-70 years",
    population: "Unknown",
    description:
      "One of the largest sea turtles, named for the greenish color of its fat rather than its shell.",
    fun_fact:
      "Females return to the same beach where they hatched, decades later, to lay their own eggs.",
  },
  {
    name: "Komodo Dragon",
    scientific_name: "Varanus komodoensis",
    category: "Reptile",
    habitat: "Grassland",
    conservation_status: "Endangered",
    icon: "🦎",
    diet: "Carnivore",
    lifespan: "30 years",
    population: "~1,380",
    description:
      "The largest living lizard species, found only on a handful of Indonesian islands.",
    fun_fact:
      "Its saliva contains venom and dangerous bacteria that weaken prey after a single bite.",
  },
  {
    name: "American Alligator",
    scientific_name: "Alligator mississippiensis",
    category: "Reptile",
    habitat: "Wetland",
    conservation_status: "Least Concern",
    icon: "🐊",
    diet: "Carnivore",
    lifespan: "35-50 years",
    population: "~5 million",
    description:
      "A large reptile found in freshwater wetlands across the southeastern United States.",
    fun_fact:
      "A conservation success story: it was once endangered and fully recovered by the 1980s.",
  },
  {
    name: "Poison Dart Frog",
    scientific_name: "Dendrobatidae",
    category: "Amphibian",
    habitat: "Rainforest",
    conservation_status: "Least Concern",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "3-15 years",
    population: "Unknown",
    description:
      "A family of brightly colored frogs whose vivid skin warns predators of their toxicity.",
    fun_fact:
      "Their toxicity comes largely from their wild diet; captive-bred frogs are typically not toxic.",
  },
  {
    name: "Axolotl",
    scientific_name: "Ambystoma mexicanum",
    category: "Amphibian",
    habitat: "Wetland",
    conservation_status: "Critically Endangered",
    icon: "🦎",
    diet: "Carnivore",
    lifespan: "10-15 years",
    population: "<1,000",
    description:
      "A salamander that famously never undergoes full metamorphosis, retaining its larval features for life.",
    fun_fact:
      "It can regenerate entire limbs, its spinal cord, and even parts of its brain.",
  },
  {
    name: "Humpback Whale",
    scientific_name: "Megaptera novaeangliae",
    category: "Marine",
    habitat: "Ocean",
    conservation_status: "Least Concern",
    icon: "🐋",
    diet: "Carnivore",
    lifespan: "45-100 years",
    population: "~135,000",
    description:
      "A large baleen whale known for its complex, haunting songs and acrobatic breaches.",
    fun_fact:
      "Each whale's song within a population changes over time and spreads between groups.",
  },
  {
    name: "Great White Shark",
    scientific_name: "Carcharodon carcharias",
    category: "Marine",
    habitat: "Ocean",
    conservation_status: "Vulnerable",
    icon: "🦈",
    diet: "Carnivore",
    lifespan: "30-70 years",
    population: "Unknown",
    description:
      "The ocean's largest predatory fish, capable of detecting a single drop of blood from far away.",
    fun_fact:
      "Great whites can maintain a body temperature warmer than the surrounding water.",
  },
  {
    name: "Clownfish",
    scientific_name: "Amphiprioninae",
    category: "Marine",
    habitat: "Ocean",
    conservation_status: "Least Concern",
    icon: "🐠",
    diet: "Omnivore",
    lifespan: "6-10 years",
    population: "Unknown",
    description:
      "A small reef fish that lives in a mutually beneficial relationship with sea anemones.",
    fun_fact:
      "All clownfish are born male; the dominant fish in a group changes into a female.",
  },
  {
    name: "Monarch Butterfly",
    scientific_name: "Danaus plexippus",
    category: "Insect",
    habitat: "Grassland",
    conservation_status: "Endangered",
    icon: "🦋",
    diet: "Herbivore",
    lifespan: "2-6 weeks (up to 9 months for migrating generation)",
    population: "Declining",
    description:
      "Famous for its multi-generational migration of thousands of kilometers across North America.",
    fun_fact:
      "No single butterfly completes the full migration; it takes several generations.",
  },
  {
    name: "Honeybee",
    scientific_name: "Apis mellifera",
    category: "Insect",
    habitat: "Grassland",
    conservation_status: "Near Threatened",
    icon: "🐝",
    diet: "Herbivore",
    lifespan: "6 weeks (workers)",
    population: "Declining in the wild",
    description:
      "A eusocial insect essential for pollinating a huge share of the world's food crops.",
    fun_fact: "A single colony can visit millions of flowers in one day.",
  },
  {
    name: "Red Panda",
    scientific_name: "Ailurus fulgens",
    category: "Mammal",
    habitat: "Forest",
    conservation_status: "Endangered",
    icon: "🦊",
    diet: "Herbivore",
    lifespan: "8-10 years",
    population: "~10,000",
    description:
      "A small, arboreal mammal with rust-colored fur, unrelated to the giant panda despite the name.",
    fun_fact:
      "It uses its bushy tail as a blanket to stay warm in cold, high-altitude forests.",
  },
  {
    name: "Gray Wolf",
    scientific_name: "Canis lupus",
    category: "Mammal",
    habitat: "Forest",
    conservation_status: "Least Concern",
    icon: "🐺",
    diet: "Carnivore",
    lifespan: "6-8 years",
    population: "~300,000",
    description:
      "A highly adaptable pack hunter and the ancestor of the domestic dog.",
    fun_fact:
      "Wolf packs communicate through howls that can carry for several kilometers.",
  },
  {
    name: "Arctic Fox",
    scientific_name: "Vulpes lagopus",
    category: "Mammal",
    habitat: "Polar",
    conservation_status: "Least Concern",
    icon: "🦊",
    diet: "Omnivore",
    lifespan: "3-6 years",
    population: "Unknown",
    description:
      "A small fox superbly adapted to extreme cold, with a coat that changes color with the seasons.",
    fun_fact:
      "Its thick fur lets it withstand temperatures as low as -50°C without shivering.",
  },
  {
    name: "African Elephant",
    scientific_name: "Loxodonta africana",
    category: "Mammal",
    habitat: "Savanna",
    conservation_status: "Endangered",
    icon: "🐘",
    diet: "Herbivore",
    lifespan: "60-70 years",
    population: "~415,000",
    description:
      "The largest living land animal, known for its intelligence and tight-knit family groups.",
    fun_fact:
      "Elephants can recognize themselves in mirrors, a rare sign of self-awareness.",
  },
  {
    name: "Black Rhinoceros",
    scientific_name: "Diceros bicornis",
    category: "Mammal",
    habitat: "Savanna",
    conservation_status: "Critically Endangered",
    icon: "🦏",
    diet: "Herbivore",
    lifespan: "35-50 years",
    population: "~6,195",
    description:
      "A browsing rhino species distinguished from the white rhino by its pointed, prehensile lip.",
    fun_fact:
      "Despite its name, its skin is closer to gray; the name likely comes from local dialect terms.",
  },
  {
    name: "Koala",
    scientific_name: "Phascolarctos cinereus",
    category: "Mammal",
    habitat: "Forest",
    conservation_status: "Vulnerable",
    icon: "🐨",
    diet: "Herbivore",
    lifespan: "13-18 years",
    population: "~330,000",
    description:
      "An iconic Australian marsupial that feeds almost exclusively on eucalyptus leaves.",
    fun_fact:
      "Koalas sleep up to 20 hours a day to conserve energy from their low-nutrient diet.",
  },
  {
    name: "Orangutan",
    scientific_name: "Pongo",
    category: "Mammal",
    habitat: "Rainforest",
    conservation_status: "Critically Endangered",
    icon: "🦧",
    diet: "Herbivore",
    lifespan: "35-45 years",
    population: "~104,700",
    description:
      "A great ape and one of humanity's closest relatives, spending most of its life in the trees.",
    fun_fact:
      "Orangutans build a fresh sleeping nest of branches and leaves nearly every night.",
  },

  {
    name: "Vaquita",
    scientific_name: "Phocoena sinus",
    category: "Marine",
    habitat: "Ocean",
    conservation_status: "Critically Endangered",
    icon: "🐬",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "~9 observed; 2026 survey range 6–19",
    description:
      "The world's rarest marine mammal, a small porpoise found only in Mexico's northern Gulf of California.",
    fun_fact:
      "Vaquitas are naturally shy and are rarely seen at the ocean surface.",
  },
  {
    name: "Javan Rhinoceros",
    scientific_name: "Rhinoceros sondaicus",
    category: "Mammal",
    habitat: "Tropical Forest",
    conservation_status: "Critically Endangered",
    icon: "🦏",
    diet: "Herbivore",
    lifespan: "30–40 years (approx.)",
    population: "Fewer than 50; February 2026 estimate",
    description:
      "An extremely rare one-horned rhinoceros surviving in a single protected area on Java, Indonesia.",
    fun_fact:
      "Javan rhinos once ranged across much of Southeast Asia but now survive only in Ujung Kulon National Park.",
  },
  {
    name: "Sumatran Rhinoceros",
    scientific_name: "Dicerorhinus sumatrensis",
    category: "Mammal",
    habitat: "Tropical Forest",
    conservation_status: "Critically Endangered",
    icon: "🦏",
    diet: "Herbivore",
    lifespan: "30–45 years (approx.)",
    population: "34–47; February 2026 estimate",
    description:
      "The smallest living rhinoceros, recognised by its reddish-brown hair and two horns.",
    fun_fact:
      "It is the only surviving Asian rhinoceros species with two horns and a noticeably hairy coat.",
  },
  {
    name: "Saola",
    scientific_name: "Pseudoryx nghetinhensis",
    category: "Mammal",
    habitat: "Mountain Forest",
    conservation_status: "Critically Endangered",
    icon: "🦌",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown; possibly fewer than 100 (highly uncertain)",
    description:
      "A mysterious forest mammal discovered by science in 1992, found only in the Annamite Mountains of Laos and Vietnam.",
    fun_fact:
      "Its two long, nearly parallel horns have earned it the nickname Asian unicorn.",
  },
  {
    name: "Amur Leopard",
    scientific_name: "Panthera pardus orientalis",
    category: "Mammal",
    habitat: "Temperate Forest",
    conservation_status: "Critically Endangered",
    icon: "🐆",
    diet: "Carnivore",
    lifespan: "10–15 years in the wild (approx.)",
    population:
      "223 recorded across connected China–Russia protected areas in 2026",
    description:
      "A rare leopard adapted to the cold temperate forests of the Russian Far East and northeastern China.",
    fun_fact:
      "Its winter coat grows much longer than its summer coat, helping it withstand freezing conditions.",
  },
  {
    name: "Cross River Gorilla",
    scientific_name: "Gorilla gorilla diehli",
    category: "Mammal",
    habitat: "Rainforest",
    conservation_status: "Critically Endangered",
    icon: "🦍",
    diet: "Herbivore",
    lifespan: "35–40 years (approx.)",
    population: "~200–300 individuals",
    description:
      "A highly threatened western gorilla subspecies living in fragmented mountain and lowland forests along the Nigeria–Cameroon border.",
    fun_fact: "It is considered one of the rarest great apes in the world.",
  },
  {
    name: "Hainan Gibbon",
    scientific_name: "Nomascus hainanus",
    category: "Mammal",
    habitat: "Tropical Rainforest",
    conservation_status: "Critically Endangered",
    icon: "🐒",
    diet: "Omnivore",
    lifespan: "Unknown",
    population: "44 individuals in 7 groups at the end of 2025",
    description:
      "An exceptionally rare arboreal ape found in the tropical forests of Hainan Island, China.",
    fun_fact:
      "The Hainan gibbon is one of the rarest primates and has a distinctive loud territorial song.",
  },
  {
    name: "Hirola",
    scientific_name: "Beatragus hunteri",
    category: "Mammal",
    habitat: "Grassland",
    conservation_status: "Critically Endangered",
    icon: "🦌",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Fewer than 400 in the wild; 80 counted in Tsavo in 2025",
    description:
      "A rare East African antelope and the only living member of its genus, surviving mainly in Kenya and nearby Somalia.",
    fun_fact:
      "The loss of the hirola would mean the extinction of its entire genus.",
  },
  {
    name: "Addax",
    scientific_name: "Addax nasomaculatus",
    category: "Mammal",
    habitat: "Desert",
    conservation_status: "Critically Endangered",
    icon: "🐐",
    diet: "Herbivore",
    lifespan: "19–25 years (approx.)",
    population:
      "Extremely small wild population; reintroduced herds are monitored separately",
    description:
      "A desert antelope with spectacular spiral horns and pale colouring, adapted to the Sahara's extreme arid conditions.",
    fun_fact:
      "Its pale coat becomes almost white in summer and helps reflect intense desert sunlight.",
  },
  {
    name: "African Forest Elephant",
    scientific_name: "Loxodonta cyclotis",
    category: "Mammal",
    habitat: "Rainforest",
    conservation_status: "Critically Endangered",
    icon: "🐘",
    diet: "Herbivore",
    lifespan: "60–70 years (approx.)",
    population: "135,690 estimated in surveyed areas; 2016–2024 survey data",
    description:
      "A distinct African elephant species that inhabits Central and West African tropical forests and plays a major role in forest regeneration.",
    fun_fact:
      "It helps disperse large seeds across forests through its feeding and movement.",
  },

  {
    name: "Kakapo",
    scientific_name: "Strigops habroptilus",
    category: "Bird",
    habitat: "Island Forest",
    conservation_status: "Critically Endangered",
    icon: "🦜",
    diet: "Herbivore",
    lifespan: "60–90 years",
    population: "325 birds; September 2026 official count",
    description:
      "A nocturnal, flightless parrot from New Zealand, famous for its green plumage and remarkable longevity.",
    fun_fact:
      "The kakapo is the world's only flightless parrot and the only parrot known for lek breeding.",
  },
  {
    name: "Philippine Eagle",
    scientific_name: "Pithecophaga jefferyi",
    category: "Bird",
    habitat: "Tropical Rainforest",
    conservation_status: "Critically Endangered",
    icon: "🦅",
    diet: "Carnivore",
    lifespan: "30–40 years (approx.)",
    population: "Approximately 392 breeding pairs",
    description:
      "A gigantic forest eagle endemic to the Philippines, with a dramatic crest and powerful hunting abilities.",
    fun_fact:
      "A breeding pair may require thousands of hectares of forest to survive.",
  },
  {
    name: "Great Indian Bustard",
    scientific_name: "Ardeotis nigriceps",
    category: "Bird",
    habitat: "Grassland",
    conservation_status: "Critically Endangered",
    icon: "🦤",
    diet: "Omnivore",
    lifespan: "12–15 years (approx.)",
    population: "Approximately 110–150 wild birds; 2026 assessment",
    description:
      "One of India's rarest ground-dwelling birds, threatened by grassland loss, infrastructure and power-line collisions.",
    fun_fact:
      "This massive flying bird prefers walking through open grasslands rather than remaining in trees.",
  },
  {
    name: "Spoon-billed Sandpiper",
    scientific_name: "Calidris pygmaea",
    category: "Bird",
    habitat: "Coastal Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐦",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "330–550 mature individuals; 2024 estimate",
    description:
      "A tiny migratory shorebird recognised by its uniquely spoon-shaped bill and dependence on coastal mudflats.",
    fun_fact:
      "Its unusual bill helps it detect and capture tiny prey in shallow mud and water.",
  },
  {
    name: "White-rumped Vulture",
    scientific_name: "Gyps bengalensis",
    category: "Bird",
    habitat: "Open Woodland",
    conservation_status: "Critically Endangered",
    icon: "🦅",
    diet: "Scavenger",
    lifespan: "15–20 years (approx.)",
    population:
      "1,780–1,890 breeding adults estimated in India; 2023–2025 survey",
    description:
      "A once abundant South Asian vulture that suffered a catastrophic decline because of veterinary diclofenac poisoning.",
    fun_fact:
      "The veterinary drug diclofenac caused massive vulture deaths by damaging their kidneys.",
  },
  {
    name: "African Penguin",
    scientific_name: "Spheniscus demersus",
    category: "Bird",
    habitat: "Ocean",
    conservation_status: "Critically Endangered",
    icon: "🐧",
    diet: "Carnivore",
    lifespan: "10–20 years (approx.)",
    population: "Fewer than 10,000 breeding pairs; 2024 assessment",
    description:
      "A coastal penguin of southern Africa, recognised by its black facial markings and noisy donkey-like call.",
    fun_fact:
      "African penguins can sweat through specialised glands around their eyes to help regulate heat.",
  },
  {
    name: "Regent Honeyeater",
    scientific_name: "Anthochaera phrygia",
    category: "Bird",
    habitat: "Woodland",
    conservation_status: "Critically Endangered",
    icon: "🐦",
    diet: "Nectarivore",
    lifespan: "Unknown",
    population: "Approximately 200–400 birds in the wild",
    description:
      "A striking Australian woodland bird with black, yellow and white markings that feeds on nectar from flowering trees.",
    fun_fact:
      "Young regent honeyeaters can learn songs from other bird species when their own adults are scarce.",
  },
  {
    name: "California Condor",
    scientific_name: "Gymnogyps californianus",
    category: "Bird",
    habitat: "Mountain Forest",
    conservation_status: "Critically Endangered",
    icon: "🦅",
    diet: "Scavenger",
    lifespan: "50–60 years (approx.)",
    population:
      "607 worldwide, including wild and captive birds; December 2025",
    description:
      "North America's largest land bird, a massive scavenger with enormous wings and a remarkable conservation recovery story.",
    fun_fact: "Its wingspan can reach approximately 3 metres.",
  },
  {
    name: "Forest Owlet",
    scientific_name: "Athene blewitti",
    category: "Bird",
    habitat: "Dry Deciduous Forest",
    conservation_status: "Endangered",
    icon: "🦉",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown; restricted range in central India",
    description:
      "A rare Indian owl rediscovered in 1997 after being considered lost to science for more than a century.",
    fun_fact:
      "The forest owlet was originally described in 1873 and was not reliably recorded again until its rediscovery.",
  },
  {
    name: "Blue-throated Macaw",
    scientific_name: "Ara glaucogularis",
    category: "Bird",
    habitat: "Tropical Savanna",
    conservation_status: "Critically Endangered",
    icon: "🦜",
    diet: "Herbivore",
    lifespan: "30–50 years (approx.)",
    population: "208–303 mature individuals",
    description:
      "A rare Bolivian macaw with brilliant turquoise-blue plumage and a distinctive blue throat patch.",
    fun_fact:
      "It depends heavily on palm-fruit resources and nests in cavities of large trees.",
  },
  {
    name: "Gharial",
    scientific_name: "Gavialis gangeticus",
    category: "Reptile",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐊",
    diet: "Carnivore (mainly fish)",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A distinctive fish-eating crocodilian with an extremely long, narrow snout, native to the river systems of the Indian subcontinent.",
    fun_fact:
      "Adult males develop a bulbous growth on the tip of their snout called a ghara.",
  },

  {
    name: "Orinoco Crocodile",
    scientific_name: "Crocodylus intermedius",
    category: "Reptile",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐊",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A massive freshwater crocodile found in the Orinoco River basin of Venezuela and Colombia.",
    fun_fact: "It is one of the largest crocodilian species in the world.",
  },

  {
    name: "Philippine Crocodile",
    scientific_name: "Crocodylus mindorensis",
    category: "Reptile",
    habitat: "Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐊",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A rare freshwater crocodile endemic to the Philippines, surviving in a limited number of rivers, lakes and marshes.",
    fun_fact: "Unlike many crocodilians, it is relatively small in size.",
  },

  {
    name: "Siamese Crocodile",
    scientific_name: "Crocodylus siamensis",
    category: "Reptile",
    habitat: "Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐊",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A freshwater crocodile native to Southeast Asia that has suffered major declines due to habitat destruction and hunting.",
    fun_fact:
      "It can inhabit freshwater rivers, lakes and slow-moving swamp systems.",
  },

  {
    name: "Cuban Crocodile",
    scientific_name: "Crocodylus rhombifer",
    category: "Reptile",
    habitat: "Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐊",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A highly restricted crocodile species found naturally in freshwater wetlands of Cuba.",
    fun_fact:
      "It has unusually strong hind legs and can move surprisingly quickly on land.",
  },

  {
    name: "Chinese Alligator",
    scientific_name: "Alligator sinensis",
    category: "Reptile",
    habitat: "Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐊",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A small, rare alligator native to the lower Yangtze region of eastern China.",
    fun_fact: "It spends cold winter periods in underground burrows.",
  },

  {
    name: "West African Slender-snouted Crocodile",
    scientific_name: "Mecistops cataphractus",
    category: "Reptile",
    habitat: "Rainforest",
    conservation_status: "Critically Endangered",
    icon: "🐊",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A secretive forest crocodile with a long, slender snout, associated with freshwater rivers and wetlands in West Africa.",
    fun_fact: "Its narrow jaws are particularly suited to catching fish.",
  },

  {
    name: "Hawksbill Sea Turtle",
    scientific_name: "Eretmochelys imbricata",
    category: "Reptile",
    habitat: "Ocean",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A marine turtle recognised by its pointed beak and beautifully patterned shell, commonly associated with tropical coral reefs.",
    fun_fact:
      "Sponges form a major part of its diet, making it an important reef ecosystem species.",
  },

  {
    name: "Kemp's Ridley Sea Turtle",
    scientific_name: "Lepidochelys kempii",
    category: "Reptile",
    habitat: "Ocean",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Omnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "The world's smallest living sea turtle, found mainly in the Gulf of Mexico and western Atlantic Ocean.",
    fun_fact:
      "Females can gather in huge groups to nest together in an event known as an arribada.",
  },

  {
    name: "Yangtze Giant Softshell Turtle",
    scientific_name: "Rafetus swinhoei",
    category: "Reptile",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "An enormous freshwater softshell turtle historically found in China and Vietnam, now among the world's most threatened reptiles.",
    fun_fact: "It has a soft, leathery shell and a distinctive pig-like snout.",
  },

  {
    name: "Ploughshare Tortoise",
    scientific_name: "Astrochelys yniphora",
    category: "Reptile",
    habitat: "Dry Forest",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "An exceptionally rare tortoise found only in a small region of northwestern Madagascar.",
    fun_fact:
      "Males have a prominent plough-shaped projection on their shell that they use during fights.",
  },

  {
    name: "Burmese Star Tortoise",
    scientific_name: "Geochelone platynota",
    category: "Reptile",
    habitat: "Dry Forest",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A beautifully patterned tortoise endemic to Myanmar, recognised by the star-like yellow markings on its shell.",
    fun_fact:
      "Each shell plate displays radiating patterns that create a striking star appearance.",
  },

  {
    name: "Madagascar Big-headed Turtle",
    scientific_name: "Erymnochelys madagascariensis",
    category: "Reptile",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Omnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A large-headed freshwater turtle endemic to western Madagascar, living in rivers, lakes and floodplain wetlands.",
    fun_fact:
      "Its unusually large head and strong jaws help it handle a variety of aquatic food.",
  },

  {
    name: "Northern River Terrapin",
    scientific_name: "Batagur baska",
    category: "Reptile",
    habitat: "Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Omnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A highly threatened river turtle native to parts of South Asia, especially the river and estuary systems of India and Bangladesh.",
    fun_fact:
      "During breeding season, males can develop striking colour changes on their head and neck.",
  },

  {
    name: "Roti Island Snake-necked Turtle",
    scientific_name: "Chelodina mccordi",
    category: "Reptile",
    habitat: "Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐢",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A rare freshwater turtle native to Roti Island in Indonesia, recognised by its exceptionally long neck.",
    fun_fact:
      "Instead of pulling its long neck straight backwards, it folds it sideways beneath the shell.",
  },

  {
    name: "Galapagos Pink Land Iguana",
    scientific_name: "Conolophus marthae",
    category: "Reptile",
    habitat: "Volcanic Shrubland",
    conservation_status: "Critically Endangered",
    icon: "🦎",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A rare pink-bodied land iguana found only on the slopes of Wolf Volcano on Isabela Island in the Galapagos.",
    fun_fact:
      "Its unusual pink skin is marked with dark stripes along its body.",
  },

  {
    name: "Jamaican Rock Iguana",
    scientific_name: "Cyclura collei",
    category: "Reptile",
    habitat: "Dry Forest",
    conservation_status: "Critically Endangered",
    icon: "🦎",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A rare ground-dwelling iguana restricted to the Hellshire Hills of Jamaica.",
    fun_fact:
      "It was believed to be extinct before being rediscovered in 1990.",
  },

  {
    name: "Fiji Crested Iguana",
    scientific_name: "Brachylophus vitiensis",
    category: "Reptile",
    habitat: "Forest",
    conservation_status: "Critically Endangered",
    icon: "🦎",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A striking green iguana endemic to Fiji, recognised by the row of spiny crests running along its back.",
    fun_fact:
      "It can rapidly change its body colour when threatened or excited.",
  },

  {
    name: "Sister Islands Rock Iguana",
    scientific_name: "Cyclura nubila caymanensis",
    category: "Reptile",
    habitat: "Dry Scrubland",
    conservation_status: "Critically Endangered",
    icon: "🦎",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A threatened rock iguana subspecies found only on Little Cayman and Cayman Brac in the Cayman Islands.",
    fun_fact:
      "It is one of the largest native land reptiles of the Cayman Islands.",
  },

  {
    name: "Anegada Ground Iguana",
    scientific_name: "Cyclura pinguis",
    category: "Reptile",
    habitat: "Dry Scrubland",
    conservation_status: "Critically Endangered",
    icon: "🦎",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A large, rare Caribbean iguana native to Anegada in the British Virgin Islands.",
    fun_fact:
      "Introduced predators and habitat changes have made its survival especially challenging.",
  },

  {
    name: "Panamanian Golden Frog",
    scientific_name: "Atelopus zeteki",
    category: "Amphibian",
    habitat: "Mountain Stream",
    conservation_status: "Critically Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A brilliantly coloured golden frog endemic to the mountain streams and forests of central Panama.",
    fun_fact:
      "It communicates using distinctive waving movements of its limbs, known as semaphoring.",
  },

  {
    name: "Mountain Chicken Frog",
    scientific_name: "Leptodactylus fallax",
    category: "Amphibian",
    habitat: "Rainforest",
    conservation_status: "Critically Endangered",
    icon: "🐸",
    diet: "Carnivore",
    lifespan: "Up to 12 years",
    population: "Unknown",
    description:
      "One of the largest living frogs, native to the Caribbean islands of Dominica and Montserrat.",
    fun_fact:
      "Its enormous size and traditional use as food inspired the unusual name Mountain Chicken.",
  },

  {
    name: "Southern Darwin's Frog",
    scientific_name: "Rhinoderma darwinii",
    category: "Amphibian",
    habitat: "Temperate Forest",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A tiny forest frog from Chile and Argentina, famous for its extraordinary method of raising offspring.",
    fun_fact: "The male carries developing tadpoles inside his vocal sac.",
  },

  {
    name: "Purple Frog",
    scientific_name: "Nasikabatrachus sahyadrensis",
    category: "Amphibian",
    habitat: "Western Ghats Forest",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "An unusual burrowing frog endemic to India's Western Ghats, with a rounded body and distinctive pig-like snout.",
    fun_fact:
      "It spends most of its life underground and usually emerges during heavy monsoon rains.",
  },

  {
    name: "Baw Baw Frog",
    scientific_name: "Philoria frosti",
    category: "Amphibian",
    habitat: "Mountain Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A highly restricted Australian frog found in the alpine heathlands and moist forests of the Baw Baw Plateau in Victoria.",
    fun_fact: "Females create underground foam nests for their eggs.",
  },

  {
    name: "Southern Corroboree Frog",
    scientific_name: "Pseudophryne corroboree",
    category: "Amphibian",
    habitat: "Alpine Bog",
    conservation_status: "Critically Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Up to 9 years",
    population: "Unknown",
    description:
      "A tiny Australian frog recognised by its striking yellow and black striped pattern and its dependence on alpine bog habitats.",
    fun_fact:
      "Its skin contains unusual alkaloid compounds that help deter predators.",
  },

  {
    name: "Northern Corroboree Frog",
    scientific_name: "Pseudophryne pengilleyi",
    category: "Amphibian",
    habitat: "Alpine Bog",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A small striped frog found in the high country of Australia's Australian Capital Territory and nearby New South Wales.",
    fun_fact:
      "Its bright yellow-green and black stripes distinguish it from the Southern Corroboree Frog.",
  },

  {
    name: "Lemur Leaf Frog",
    scientific_name: "Agalychnis lemur",
    category: "Amphibian",
    habitat: "Cloud Forest",
    conservation_status: "Critically Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A slender tree frog found in parts of Central America, known for its large eyes and colour-changing skin.",
    fun_fact:
      "Its skin can change from green during the day to reddish or brownish tones at night.",
  },

  {
    name: "Goliath Frog",
    scientific_name: "Conraua goliath",
    category: "Amphibian",
    habitat: "Rainforest River",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "The world's largest living frog, native to fast-flowing rivers and rainforest streams of Cameroon and Equatorial Guinea.",
    fun_fact:
      "Adults can grow over 30 centimetres in body length and weigh several kilograms.",
  },

  {
    name: "Lake Titicaca Water Frog",
    scientific_name: "Telmatobius culeus",
    category: "Amphibian",
    habitat: "High-altitude Lake",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A large aquatic frog endemic to Lake Titicaca and nearby waters shared by Peru and Bolivia.",
    fun_fact:
      "Its loose, baggy skin provides a large surface area that helps it absorb oxygen underwater.",
  },

  {
    name: "Houston Toad",
    scientific_name: "Anaxyrus houstonensis",
    category: "Amphibian",
    habitat: "Pine Woodland",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "2-3 years",
    population: "Declining",
    description:
      "A rare toad found in scattered woodland and temporary pond habitats of Texas, United States.",
    fun_fact:
      "Males produce a distinctive high-pitched trilling call during the spring breeding season.",
  },

  {
    name: "Kadalar Swamp Tree Frog",
    scientific_name: "Beddomixalus bijui",
    category: "Amphibian",
    habitat: "Evergreen Forest",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A rare tree frog discovered in the high-elevation evergreen forests of Kerala and the Anamalai region of the Western Ghats in India.",
    fun_fact:
      "It is known for its unusual foam-nesting reproductive behaviour.",
  },

  {
    name: "Shola Night Frog",
    scientific_name: "Nyctibatrachus deccanensis",
    category: "Amphibian",
    habitat: "Shola Forest",
    conservation_status: "Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A specialised night frog endemic to the high-elevation forests and streams of India's Western Ghats.",
    fun_fact:
      "Its wrinkled skin and nocturnal habits help distinguish it from many other frogs.",
  },

  {
    name: "Anamalai Gliding Frog",
    scientific_name: "Rhacophorus pseudomalabaricus",
    category: "Amphibian",
    habitat: "Mountain Rainforest",
    conservation_status: "Vulnerable",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A tree frog associated with moist montane forests of the southern Western Ghats in India.",
    fun_fact:
      "Its expanded webbing between the toes helps it glide between vegetation.",
  },

  {
    name: "Montseny Brook Newt",
    scientific_name: "Calotriton arnoldi",
    category: "Amphibian",
    habitat: "Mountain Stream",
    conservation_status: "Critically Endangered",
    icon: "🦎",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Very small population",
    description:
      "A rare aquatic newt endemic to the Montseny mountain streams of northeastern Spain.",
    fun_fact:
      "Its entire natural distribution is restricted to a small network of mountain streams.",
  },

  {
    name: "Olm",
    scientific_name: "Proteus anguinus",
    category: "Amphibian",
    habitat: "Underground Cave",
    conservation_status: "Vulnerable",
    icon: "🦎",
    diet: "Carnivore",
    lifespan: "Up to 100 years",
    population: "Unknown",
    description:
      "A pale, cave-dwelling salamander native to underground freshwater systems of the Dinaric Alps in southeastern Europe.",
    fun_fact:
      "It can survive for extremely long periods without food and lives its entire life in darkness.",
  },

  {
    name: "Kihansi Spray Toad",
    scientific_name: "Nectophrynoides asperginis",
    category: "Amphibian",
    habitat: "Spray Wetland",
    conservation_status: "Extinct in the Wild",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Captive managed population",
    description:
      "A tiny Tanzanian toad historically restricted to the mist-sprayed vegetation around Kihansi Falls.",
    fun_fact:
      "Artificial spray systems and captive breeding have been essential to its survival after its original habitat was altered.",
  },

  {
    name: "Wyoming Toad",
    scientific_name: "Anaxyrus baxteri",
    category: "Amphibian",
    habitat: "Wetland",
    conservation_status: "Extinct in the Wild",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Captive managed population",
    description:
      "A highly threatened toad native to the Laramie Basin of Wyoming, United States, supported by intensive captive breeding and recovery programmes.",
    fun_fact:
      "Every surviving Wyoming toad descends from a small group rescued for captive breeding.",
  },

  {
    name: "Variable Harlequin Frog",
    scientific_name: "Atelopus varius",
    category: "Amphibian",
    habitat: "Rainforest Stream",
    conservation_status: "Critically Endangered",
    icon: "🐸",
    diet: "Insectivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A brightly patterned frog native to the mountainous forests and streams of Costa Rica and Panama.",
    fun_fact:
      "Its warning colours and toxic skin secretions help discourage predators.",
  },

  {
    name: "Dusky Gopher Frog",
    scientific_name: "Lithobates sevosus",
    category: "Amphibian",
    habitat: "Pine Forest Wetland",
    conservation_status: "Critically Endangered",
    icon: "🐸",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Very small population",
    description:
      "An extremely rare frog restricted to a small area of Mississippi in the southern United States.",
    fun_fact:
      "It depends on temporary ponds for breeding and underground animal burrows for shelter.",
  },

  // FISH & MARINE SPECIES — 20

  {
    name: "Whale Shark",
    scientific_name: "Rhincodon typus",
    category: "Marine",
    habitat: "Ocean",
    conservation_status: "Endangered",
    icon: "🦈",
    diet: "Filter feeder",
    lifespan: "70-100 years",
    population: "Unknown",
    description:
      "The world's largest living fish, a gentle filter-feeding shark found in warm tropical and subtropical oceans.",
    fun_fact:
      "Its unique pattern of spots and stripes is different for every individual.",
  },

  {
    name: "Smalltooth Sawfish",
    scientific_name: "Pristis pectinata",
    category: "Marine",
    habitat: "Coastal Ocean",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A rare ray-like fish with a long toothed rostrum, found in tropical and subtropical coastal waters.",
    fun_fact: "Its saw-like snout helps it detect and strike schooling fish.",
  },

  {
    name: "Oceanic Whitetip Shark",
    scientific_name: "Carcharhinus longimanus",
    category: "Marine",
    habitat: "Open Ocean",
    conservation_status: "Critically Endangered",
    icon: "🦈",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A large open-ocean shark recognised by its broad, rounded fins with conspicuous white tips.",
    fun_fact:
      "It is adapted to life in the open ocean and can travel vast distances.",
  },

  {
    name: "Scalloped Hammerhead",
    scientific_name: "Sphyrna lewini",
    category: "Marine",
    habitat: "Ocean",
    conservation_status: "Critically Endangered",
    icon: "🦈",
    diet: "Carnivore",
    lifespan: "20-30 years",
    population: "Declining",
    description:
      "A hammer-headed shark found in warm oceans, often forming large schools around seamounts and coastal areas.",
    fun_fact:
      "Its wide head contains specialised sensory organs that help detect electrical signals from prey.",
  },

  {
    name: "Giant Manta Ray",
    scientific_name: "Mobula birostris",
    category: "Marine",
    habitat: "Open Ocean",
    conservation_status: "Vulnerable",
    icon: "🐟",
    diet: "Filter feeder",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "An enormous oceanic ray with broad triangular fins and distinctive cephalic lobes used while feeding.",
    fun_fact: "It can have a wingspan of more than seven metres.",
  },

  {
    name: "Green Sawfish",
    scientific_name: "Pristis zijsron",
    category: "Marine",
    habitat: "Coastal Ocean",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A large Indo-West Pacific sawfish recognised by its exceptionally long, narrow toothed snout.",
    fun_fact:
      "It is among the largest sawfish species and can exceed six metres in length.",
  },

  {
    name: "Largetooth Sawfish",
    scientific_name: "Pristis pristis",
    category: "Marine",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A rare sawfish capable of moving between marine, estuarine and freshwater habitats in tropical regions.",
    fun_fact:
      "Individuals have been recorded travelling far upstream in major rivers.",
  },

  {
    name: "Devil's Hole Pupfish",
    scientific_name: "Cyprinodon diabolis",
    category: "Fish",
    habitat: "Desert Spring",
    conservation_status: "Critically Endangered",
    icon: "🐠",
    diet: "Omnivore",
    lifespan: "About 1 year",
    population: "Extremely small",
    description:
      "A tiny desert fish that lives naturally in a single isolated geothermal water-filled limestone cavern in Nevada, USA.",
    fun_fact:
      "Its entire natural range is restricted to an extremely small underwater shelf.",
  },

  {
    name: "Mekong Giant Catfish",
    scientific_name: "Pangasianodon gigas",
    category: "Fish",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A gigantic freshwater catfish native to the Mekong River system of Southeast Asia.",
    fun_fact:
      "It can grow to around three metres long and weigh hundreds of kilograms.",
  },

  {
    name: "Chinese Sturgeon",
    scientific_name: "Acipenser sinensis",
    category: "Fish",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "An ancient migratory fish that travels between marine feeding areas and freshwater spawning rivers in China.",
    fun_fact: "Its lineage dates back to the age of dinosaurs.",
  },

  {
    name: "European Eel",
    scientific_name: "Anguilla anguilla",
    category: "Fish",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Variable",
    population: "Declining",
    description:
      "A mysterious migratory fish that grows in European rivers and coastal waters before travelling to the Sargasso Sea to reproduce.",
    fun_fact:
      "Its life cycle includes an extraordinary ocean journey to its spawning grounds.",
  },

  {
    name: "West Indian Ocean Coelacanth",
    scientific_name: "Latimeria chalumnae",
    category: "Marine",
    habitat: "Deep Ocean",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A deep-water lobe-finned fish from the western Indian Ocean, representing an ancient lineage once known only from fossils.",
    fun_fact:
      "Its fleshy paired fins move in an alternating pattern similar to the limbs of some land vertebrates.",
  },

  {
    name: "Red Handfish",
    scientific_name: "Thymichthys politus",
    category: "Marine",
    habitat: "Coastal Reef",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Very small population",
    description:
      "A tiny marine fish endemic to Tasmania, recognised by its reddish colour and modified hand-like fins.",
    fun_fact:
      "It uses its pectoral fins to walk across the seabed instead of swimming continuously.",
  },

  {
    name: "Adriatic Sturgeon",
    scientific_name: "Acipenser naccarii",
    category: "Fish",
    habitat: "River",
    conservation_status: "Critically Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Very small population",
    description:
      "A rare sturgeon native to the Adriatic basin, historically occurring in Italian and nearby river systems.",
    fun_fact:
      "Like other sturgeons, it has rows of bony scutes instead of ordinary overlapping fish scales.",
  },

  {
    name: "Napoleon Wrasse",
    scientific_name: "Cheilinus undulatus",
    category: "Marine",
    habitat: "Coral Reef",
    conservation_status: "Endangered",
    icon: "🐠",
    diet: "Carnivore",
    lifespan: "Up to 30 years",
    population: "Declining",
    description:
      "A large reef fish of the Indo-Pacific, identified by its prominent forehead hump and thick lips.",
    fun_fact:
      "It can prey on crown-of-thorns starfish and other reef animals with hard or toxic defences.",
  },

  {
    name: "Banggai Cardinalfish",
    scientific_name: "Pterapogon kauderni",
    category: "Marine",
    habitat: "Coral Reef",
    conservation_status: "Endangered",
    icon: "🐠",
    diet: "Carnivore",
    lifespan: "Up to 5 years",
    population: "Declining",
    description:
      "A small, beautifully patterned reef fish endemic to Indonesia's Banggai Islands and nearby locations.",
    fun_fact:
      "The male carries fertilised eggs and developing young inside his mouth.",
  },

  {
    name: "Dwarf Sawfish",
    scientific_name: "Pristis clavata",
    category: "Marine",
    habitat: "Coastal Ocean",
    conservation_status: "Endangered",
    icon: "🐟",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A relatively small sawfish found in shallow tropical coastal and estuarine waters of northern Australia.",
    fun_fact:
      "Its toothed snout is used to detect and capture small fish and other prey.",
  },

  {
    name: "Angelshark",
    scientific_name: "Squatina squatina",
    category: "Marine",
    habitat: "Coastal Ocean",
    conservation_status: "Critically Endangered",
    icon: "🦈",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A flattened coastal shark that resembles a ray and spends much of the day buried in sandy or muddy seabeds.",
    fun_fact:
      "It ambushes prey by suddenly striking from beneath the sediment.",
  },

  {
    name: "Basking Shark",
    scientific_name: "Cetorhinus maximus",
    category: "Marine",
    habitat: "Open Ocean",
    conservation_status: "Endangered",
    icon: "🦈",
    diet: "Filter feeder",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "The second-largest living shark, a slow-moving filter feeder that swims through plankton-rich waters with its mouth open.",
    fun_fact: "It can grow to around 12 metres long.",
  },

  {
    name: "Daggernose Shark",
    scientific_name: "Isogomphodon oxyrhynchus",
    category: "Marine",
    habitat: "Coastal Ocean",
    conservation_status: "Critically Endangered",
    icon: "🦈",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A rare coastal shark from the tropical western Atlantic, recognised by its exceptionally long pointed snout.",
    fun_fact:
      "It has one of the most geographically restricted ranges among Atlantic coastal sharks.",
  },

  // INVERTEBRATES — 16

  {
    name: "Lord Howe Island Stick Insect",
    scientific_name: "Dryococelus australis",
    category: "Insect",
    habitat: "Forest",
    conservation_status: "Critically Endangered",
    icon: "🪲",
    diet: "Herbivore",
    lifespan: "Up to 18 months",
    population: "Unknown",
    description:
      "A large flightless stick insect once thought extinct, surviving naturally on the isolated volcanic outcrop known as Ball's Pyramid.",
    fun_fact:
      "It is also nicknamed the tree lobster because of its large body and dark glossy appearance.",
  },

  {
    name: "Giant Freshwater Crayfish",
    scientific_name: "Astacopsis gouldi",
    category: "Crustacean",
    habitat: "River",
    conservation_status: "Vulnerable",
    icon: "🦞",
    diet: "Omnivore",
    lifespan: "Up to 60 years",
    population: "Declining",
    description:
      "The world's largest freshwater crayfish, found only in cool forest streams of northern Tasmania.",
    fun_fact: "Large adults can weigh several kilograms and live for decades.",
  },

  {
    name: "Queen Alexandra's Birdwing",
    scientific_name: "Ornithoptera alexandrae",
    category: "Insect",
    habitat: "Rainforest",
    conservation_status: "Endangered",
    icon: "🦋",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "The world's largest butterfly by wingspan, endemic to lowland rainforests of Papua New Guinea.",
    fun_fact:
      "Females are generally larger than males and have different wing colours.",
  },

  {
    name: "Gooty Sapphire Tarantula",
    scientific_name: "Poecilotheria metallica",
    category: "Arachnid",
    habitat: "Dry Forest",
    conservation_status: "Critically Endangered",
    icon: "🕷️",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A brilliant blue arboreal tarantula endemic to a small region of India's Eastern Ghats.",
    fun_fact: "It is the only predominantly blue species in its genus.",
  },

  {
    name: "Hine's Emerald Dragonfly",
    scientific_name: "Somatochlora hineana",
    category: "Insect",
    habitat: "Wetland",
    conservation_status: "Endangered",
    icon: "🪰",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Fragmented",
    description:
      "A rare North American dragonfly associated with calcareous wetlands and groundwater-fed marshes.",
    fun_fact:
      "Its aquatic larvae can spend several years developing before becoming flying adults.",
  },

  {
    name: "Noble Pen Shell",
    scientific_name: "Pinna nobilis",
    category: "Mollusc",
    habitat: "Mediterranean Sea",
    conservation_status: "Critically Endangered",
    icon: "🐚",
    diet: "Filter feeder",
    lifespan: "Up to 45 years",
    population: "Severely declining",
    description:
      "A large fan-shaped bivalve endemic to the Mediterranean Sea, usually anchored upright in seagrass meadows.",
    fun_fact:
      "It can grow to more than a metre long and is among the largest shellfish in the Mediterranean.",
  },

  {
    name: "Giant Clam",
    scientific_name: "Tridacna gigas",
    category: "Mollusc",
    habitat: "Coral Reef",
    conservation_status: "Critically Endangered",
    icon: "🐚",
    diet: "Filter feeder and symbiotic algae",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "The largest living bivalve mollusc, found in tropical Indo-Pacific coral reef habitats.",
    fun_fact:
      "Microscopic algae living inside its tissues provide a major source of nutrition.",
  },

  {
    name: "Chambered Nautilus",
    scientific_name: "Nautilus pompilius",
    category: "Mollusc",
    habitat: "Deep Ocean",
    conservation_status: "Vulnerable",
    icon: "🐚",
    diet: "Carnivore and scavenger",
    lifespan: "Up to 20 years",
    population: "Declining",
    description:
      "An ancient marine cephalopod with a spiral chambered shell found in deep tropical Indo-Pacific waters.",
    fun_fact:
      "It adjusts its buoyancy by controlling the fluid and gas inside its shell chambers.",
  },

  {
    name: "European Freshwater Pearl Mussel",
    scientific_name: "Margaritifera margaritifera",
    category: "Mollusc",
    habitat: "River",
    conservation_status: "Endangered",
    icon: "🐚",
    diet: "Filter feeder",
    lifespan: "100+ years",
    population: "Declining",
    description:
      "A long-lived freshwater mussel that inhabits clean, nutrient-poor rivers across parts of Europe and North America.",
    fun_fact:
      "Its larvae attach to the gills of salmon or trout during an early stage of development.",
  },

  {
    name: "Golden Sandfish Sea Cucumber",
    scientific_name: "Holothuria scabra",
    category: "Echinoderm",
    habitat: "Coastal Ocean",
    conservation_status: "Vulnerable",
    icon: "🪸",
    diet: "Detritivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A commercially harvested tropical sea cucumber living in shallow sandy and muddy coastal habitats across the Indo-Pacific.",
    fun_fact:
      "It consumes organic material in sediment and helps recycle nutrients on the seafloor.",
  },

  {
    name: "Pillar Coral",
    scientific_name: "Dendrogyra cylindrus",
    category: "Coral",
    habitat: "Coral Reef",
    conservation_status: "Endangered",
    icon: "🪸",
    diet: "Filter feeder with symbiotic algae",
    lifespan: "Hundreds of years",
    population: "Declining",
    description:
      "A distinctive Caribbean reef-building coral that grows into upright, rounded columns resembling fingers or pillars.",
    fun_fact:
      "It is one of the few reef-building corals whose polyps are commonly visible during daytime.",
  },

  {
    name: "Elkhorn Coral",
    scientific_name: "Acropora palmata",
    category: "Coral",
    habitat: "Coral Reef",
    conservation_status: "Critically Endangered",
    icon: "🪸",
    diet: "Symbiotic algae and plankton",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A major Caribbean reef-building coral with thick branching structures resembling elk antlers.",
    fun_fact:
      "Its branching colonies create important shelter for reef fish and other marine animals.",
  },

  {
    name: "Staghorn Coral",
    scientific_name: "Acropora cervicornis",
    category: "Coral",
    habitat: "Coral Reef",
    conservation_status: "Critically Endangered",
    icon: "🪸",
    diet: "Symbiotic algae and plankton",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A branching Caribbean coral that forms dense underwater thickets and provides habitat for numerous reef species.",
    fun_fact:
      "Broken branches can sometimes reattach and grow into new colonies.",
  },

  {
    name: "Little Barrier Giant Weta",
    scientific_name: "Deinacrida heteracantha",
    category: "Insect",
    habitat: "Forest",
    conservation_status: "Vulnerable",
    icon: "🦗",
    diet: "Herbivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A very large flightless insect native to New Zealand's Little Barrier Island, where it lives among forest vegetation.",
    fun_fact:
      "Females can grow longer than eight centimetres and weigh more than 40 grams.",
  },

  {
    name: "Black Teatfish",
    scientific_name: "Holothuria nobilis",
    category: "Echinoderm",
    habitat: "Coral Reef",
    conservation_status: "Endangered",
    icon: "🪸",
    diet: "Detritivore",
    lifespan: "Unknown",
    population: "Declining",
    description:
      "A large tropical sea cucumber found in Indo-Pacific reef environments and heavily affected by harvesting pressure.",
    fun_fact: "Its underside has tube feet that help it move along the seabed.",
  },

  {
    name: "Rameshwaram Ornamental Spider",
    scientific_name: "Poecilotheria hanumavilasumica",
    category: "Arachnid",
    habitat: "Forest",
    conservation_status: "Critically Endangered",
    icon: "🕷️",
    diet: "Carnivore",
    lifespan: "Unknown",
    population: "Unknown",
    description:
      "A rare tree-dwelling tarantula discovered in the Rameshwaram region of Tamil Nadu, India.",
    fun_fact:
      "Its patterned legs and body help it camouflage against tree bark.",
  },
];
