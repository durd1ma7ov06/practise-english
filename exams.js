"use strict";
// Reading, Listening va Writing materiallari (Mocklife bankidan, tuzatilgan va to'ldirilgan)
const EXAMS = {
 "reading": [
  {
   "id": "e-bakery",
   "level": "A2",
   "min": 8,
   "title": "Dilnoza's Bakery",
   "paras": [
    "Dilnoza has a small bakery in Khiva. She opens it at six o'clock every morning, but she starts work at four. First she makes the dough, and then she puts the bread in a hot clay oven.",
    "Five years ago Dilnoza worked in a bank. She had a good salary, but she was not happy. Her grandmother taught her to bake bread, and one day Dilnoza decided to leave her job.",
    "At first it was difficult. In the first month she sold only twenty loaves a day. Then a tourist wrote about her bread on the internet, and more people began to visit. Now she sells three hundred loaves a day.",
    "Her brother helps her on Saturdays because the shop is very busy. Next year Dilnoza is going to open a second bakery in Urgench. She wants to teach young people how to bake."
   ],
   "qs": [
    {
     "q": "The bakery opens at four in the morning.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "A abzas: to'rtda ish boshlaydi, oltida ochadi.",
     "para": "A"
    },
    {
     "q": "Dilnoza bakes the bread in a hot ___ oven.",
     "ans": [
      "clay"
     ],
     "why": "A abzas: \"a hot clay oven\".",
     "para": "A"
    },
    {
     "q": "Dilnoza earned very little money at the bank.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "B abzas: \"She had a good salary\".",
     "para": "B"
    },
    {
     "q": "Who taught Dilnoza to bake?",
     "o": [
      "A tourist",
      "Her mother",
      "Her grandmother",
      "Her brother"
     ],
     "a": "Her grandmother",
     "why": "B abzas: \"Her grandmother taught her to bake bread\".",
     "para": "B"
    },
    {
     "q": "Why did more people start to visit the bakery?",
     "o": [
      "A tourist wrote about it online",
      "The bread became cheaper",
      "It moved to a bigger street",
      "It was on television"
     ],
     "a": "A tourist wrote about it online",
     "why": "C abzas: \"a tourist wrote about her bread on the internet\".",
     "para": "C"
    },
    {
     "q": "Now she sells ___ loaves a day.",
     "ans": [
      "300",
      "three hundred"
     ],
     "why": "C abzas: \"Now she sells three hundred loaves a day\".",
     "para": "C"
    },
    {
     "q": "Her brother is older than she is.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Matnda akasi yoki ukasining yoshi aytilmagan.",
     "para": "D"
    },
    {
     "q": "Her second bakery will be in ___.",
     "ans": [
      "urgench"
     ],
     "why": "D abzas: \"a second bakery in Urgench\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "e-things",
   "level": "B1",
   "min": 12,
   "title": "The Library of Things",
   "paras": [
    "When people hear the word library, they usually think of books. But in many cities you can now find a different kind of library, where visitors borrow drills, tents, sewing machines and even cake tins. These places are called libraries of things.",
    "The idea is simple. Most people need a drill only once or twice a year, yet millions of homes own one. For the rest of the time it sits in a cupboard. By sharing, a street can use one drill instead of thirty, which saves money and reduces waste.",
    "Members normally pay a small fee for each item, and some libraries ask volunteers to repair broken objects. Repair evenings have become popular because people learn new skills and meet their neighbours. For some older members, these evenings are more important than the borrowing itself.",
    "There are problems too. Items are sometimes returned late or damaged, and it can be hard to find enough space to store everything. Even so, organisers believe that the number of libraries will continue to grow, as long as people trust each other."
   ],
   "qs": [
    {
     "q": "Libraries of things lend only tools for building work.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "A abzas: chodir, tikuv mashinasi va tort qoliplari ham bor.",
     "para": "A"
    },
    {
     "q": "Why does it make sense to share a drill?",
     "o": [
      "Drills are difficult to use",
      "People use one very rarely",
      "New drills break quickly",
      "Shops no longer sell them"
     ],
     "a": "People use one very rarely",
     "why": "B abzas: \"Most people need a drill only once or twice a year\".",
     "para": "B"
    },
    {
     "q": "Most of the time, a drill stays in a ___.",
     "ans": [
      "cupboard"
     ],
     "why": "B abzas: \"it sits in a cupboard\".",
     "para": "B"
    },
    {
     "q": "Borrowing an item is usually free for members.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "C abzas: \"Members normally pay a small fee for each item\".",
     "para": "C"
    },
    {
     "q": "What matters most to some older members?",
     "o": [
      "The low prices",
      "The cake tins",
      "The repair evenings",
      "The long opening hours"
     ],
     "a": "The repair evenings",
     "why": "C abzas: \"these evenings are more important than the borrowing itself\".",
     "para": "C"
    },
    {
     "q": "The first library of things opened in Canada.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Matnda birinchisi qayerda ochilgani aytilmagan.",
     "para": "A"
    },
    {
     "q": "It can be difficult to find enough ___ to keep all the items.",
     "ans": [
      "space"
     ],
     "why": "D abzas: \"hard to find enough space to store everything\".",
     "para": "D"
    },
    {
     "q": "These libraries will keep growing if people ___ each other.",
     "ans": [
      "trust"
     ],
     "why": "D abzas: \"as long as people trust each other\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "p1-urban-biodiversity",
   "level": "B2",
   "part": 1,
   "min": 20,
   "title": "The Evolutionary Architecture of Urban Biodiversity",
   "paras": [
    "As metropolitan areas worldwide expand exponentially, urban ecologists have uncovered an unexpected biological phenomenon: cities are rapidly becoming evolutionary hotspots. Far from being ecological wastelands devoid of adaptive diversity, high-density concrete ecosystems exert fierce selective pressures on wildlife, accelerating phenotypic divergence at rates seldom recorded in untouched wilderness.",
    "A pivotal study conducted by the Global Urban Biome Initiative tracked White-footed mice (Peromyscus leucopus) inhabiting isolated public parks across New York City. Genetic sequencing revealed that city mice have developed distinct adaptations in metabolic and heavy-metal tolerance genes compared to their rural counterparts. These physiological mutations allow them to process carbohydrate-dense anthropogenic food waste without exacerbating systemic inflammation, and detoxify airborne lead particles embedded in park foliage.",
    "Furthermore, behavioral alterations in urban avian species highlight the ubiquitous nature of adaptation. In European metropolitan hubs, European blackbirds (Turdus merula) have modulated both the pitch and the circadian timing of their territorial songs. By shifting peak vocalization to pre-dawn intervals, avian populations circumvent acoustic interference generated by morning vehicular traffic. Urban noise pollution therefore acts as an immediate selective filter, rewarding specimens with elevated auditory frequencies.",
    "Critics often argue that urban evolution merely represents localized survivorship rather than authentic speciation. However, longitudinal genomic data demonstrates unambiguous reproductive isolation in multiple arthropod species trapped in subterranean transit networks, indicating that anthropogenic terrain is actively shaping new phylogenetic branches."
   ],
   "qs": [
    {
     "q": "Wildlife adaptation occurs at a slower pace in urban centers than in untouched natural wilderness.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "Paragraph A explicitly states that concrete ecosystems accelerate phenotypic divergence at rates seldom recorded in untouched wilderness.",
     "para": "A"
    },
    {
     "q": "Metabolic mutations in New York City mice assist in metabolizing discarded anthropogenic food waste.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "Paragraph B notes that these physiological mutations allow them to process carbohydrate-dense anthropogenic food waste.",
     "para": "B"
    },
    {
     "q": "Why have European blackbirds shifted the timing of their vocalization to pre-dawn hours?",
     "o": [
      "To avoid the acoustic interference created by heavy morning traffic",
      "Because nighttime artificial illumination confuses their natural circadian rhythm",
      "To attract female mates before foraging begins",
      "To conserve metabolic energy during colder morning hours"
     ],
     "a": "To avoid the acoustic interference created by heavy morning traffic",
     "why": "Paragraph C states: \"By shifting peak vocalization to pre-dawn intervals, avian populations circumvent acoustic interference generated by morning vehicular traffic.\"",
     "para": "C"
    },
    {
     "q": "All arthropod populations in underground rail networks have completely lost the ability to fly.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Paragraph D mentions reproductive isolation in subterranean transit networks, but says nothing about whether they have lost the ability to fly.",
     "para": "D"
    },
    {
     "q": "Cities speed up change in animals at rates rarely seen in untouched ___.",
     "ans": [
      "wilderness"
     ],
     "why": "A abzas: \"rates seldom recorded in untouched wilderness\".",
     "para": "A"
    },
    {
     "q": "City mice can deal with ___ particles from the air that settle on park plants.",
     "ans": [
      "lead"
     ],
     "why": "B abzas: \"detoxify airborne lead particles\".",
     "para": "B"
    },
    {
     "q": "City blackbirds in Europe have changed the pitch of their songs.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "C abzas: \"modulated both the pitch and the circadian timing\".",
     "para": "C"
    },
    {
     "q": "Which evidence suggests that new species may be forming in cities?",
     "o": [
      "Blackbirds that no longer sing in the morning",
      "A rise in the number of mice in city parks",
      "Animals returning to the countryside to breed",
      "Reproductive isolation in arthropods living in underground transit networks"
     ],
     "a": "Reproductive isolation in arthropods living in underground transit networks",
     "why": "D abzas: \"reproductive isolation in multiple arthropod species trapped in subterranean transit networks\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "p1-indus-civilization",
   "level": "B2",
   "part": 1,
   "min": 20,
   "title": "Urban Engineering & Hydrology in the Ancient Indus Valley",
   "paras": [
    "Flourishing along the alluvial plains of the Indus River between 2600 and 1900 BCE, the Harappan civilization was distinguished by astonishing metropolitan sanitary infrastructure. In major centers such as Mohenjo-Daro and Harappa, civic engineers constructed orthogonal grid city layouts that surpassed contemporary Mesopotamian and Egyptian municipal planning in hygiene and consistency.",
    "Standardization was the cornerstone of Harappan architectural mastery. Fired mud bricks throughout the vast geographic territory maintained an exact dimensional ratio of 4:2:1, reflecting centralized regulatory authority. Furthermore, individual households were equipped with private bathing chambers connected via terracotta conduits to covered subterranean municipal drainage trenches beneath paved avenues.",
    "Remarkably, archaeological excavations have unearthed minimal evidence of royal palaces, militaristic fortifications, or monuments celebrating martial conquests. This distinctive absence suggests a social paradigm oriented towards civic commerce, public sanitation, and collective mercantile trade rather than theocratic despotism or militarism.",
    "The abrupt de-urbanization of Harappan metropolises around 1800 BCE was historically attributed to violent invasions. However, recent paleoclimatic sediments from dried lake beds demonstrate severe reductions in summer monsoon rainfall, leading to the desiccation of the Sarasvati river basin. As perennial rivers dwindled, municipal agriculture collapsed, prompting populations to migrate eastward."
   ],
   "qs": [
    {
     "q": "Harappan city layouts were less organized and hygienic than contemporary Mesopotamian cities.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "Paragraph A states Harappan orthogonal grid layouts \"surpassed contemporary Mesopotamian and Egyptian municipal planning in hygiene and consistency.\"",
     "para": "A"
    },
    {
     "q": "Fired mud bricks across different Harappan settlements followed a standardized mathematical proportion.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "Paragraph B notes that bricks maintained an exact dimensional ratio of 4:2:1 throughout the vast territory.",
     "para": "B"
    },
    {
     "q": "Archaeological findings in Harappan cities suggest a society predominantly driven by:",
     "o": [
      "Royal palaces and imperial conquest",
      "Civic commerce, sanitation, and mercantile trade",
      "Rigid theocratic despotism and standing armies",
      "Agrarian feudalism devoid of urban centers"
     ],
     "a": "Civic commerce, sanitation, and mercantile trade",
     "why": "Paragraph C highlights that the evidence suggests a paradigm oriented towards civic commerce, public sanitation, and collective mercantile trade.",
     "para": "C"
    },
    {
     "q": "Severe reductions in monsoon precipitation contributed significantly to Harappan de-urbanization.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "Paragraph D notes paleoclimatic data demonstrates severe reductions in summer monsoon rainfall that prompted eastward migration.",
     "para": "D"
    },
    {
     "q": "Household bathing chambers were linked to the city drains by ___ conduits.",
     "ans": [
      "terracotta"
     ],
     "why": "B abzas: \"connected via terracotta conduits\".",
     "para": "B"
    },
    {
     "q": "Archaeologists have uncovered many large royal palaces in Harappan cities.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "C abzas: \"minimal evidence of royal palaces\".",
     "para": "C"
    },
    {
     "q": "Harappan engineers used iron tools to build the city grid.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Matnda qurilish asboblari haqida hech narsa aytilmagan.",
     "para": "A"
    },
    {
     "q": "What was the decline of the Harappan cities originally blamed on?",
     "o": [
      "Diseases spread by dirty water",
      "A collapse in trade with Egypt",
      "A series of earthquakes",
      "Violent invasions"
     ],
     "a": "Violent invasions",
     "why": "D abzas: \"historically attributed to violent invasions\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "p1-early-paper",
   "level": "B2",
   "part": 1,
   "min": 20,
   "title": "The Inception of Cellulosic Paper & Early Information Networks",
   "paras": [
    "Prior to the official codification of papermaking attributed to court eunuch Cai Lun in 105 CE, recorded Chinese administrative records were transcribed upon cumbersome bamboo slips joined by hemp cords or exorbitant rolls of pure silk. Bamboo was inconveniently heavy to transport, while silk was restricted to elite imperial decrees due to prohibitive economic expense.",
    "Cai Lun synthesized a revolutionary cellulosic pulp using macerated mulberry bark, discarded fishing nets, and old textile rags. By boiling this fibrous slurry, suspending it across fine woven bamboo sieves, and pressing the dried sheets under stone weights, artisans generated a pliable, durable, and remarkably inexpensive writing surface.",
    "The geopolitical expansion of papermaking occurred via Central Asian trade networks. In 751 CE, following the Battle of Talas River between the Tang Empire and the Abbasid Caliphate, captured Chinese artisans transmitted the secrets of cellulosic manufacturing to the Islamic world. Samarkand swiftly transformed into a preeminent global papermaking capital, leveraging its abundant mountain runoff water and high-grade flax.",
    "The accessibility of paper precipitated an exponential expansion in bureaucratic documentation, botanical encyclopedias, and personal correspondence. By displacing expensive animal parchment, paper democratized literacy and laid the intellectual substrate for the European Renaissance centuries later."
   ],
   "qs": [
    {
     "q": "What was the primary drawback of using bamboo slips for administrative record keeping?",
     "o": [
      "They were inconveniently heavy to transport and archive",
      "Ink failed to adhere to the bamboo fibers",
      "Artisans were unable to bind them with textile threads",
      "They disintegrated rapidly in humid climate conditions"
     ],
     "a": "They were inconveniently heavy to transport and archive",
     "why": "Paragraph A indicates bamboo was \"inconveniently heavy to transport,\" creating substantial administrative friction.",
     "para": "A"
    },
    {
     "q": "Which Central Asian oasis became a world-renowned center of paper manufacturing after the Battle of Talas?",
     "o": [
      "Samarkand",
      "Baghdad",
      "Bukhara",
      "Chang'an"
     ],
     "a": "Samarkand",
     "why": "Paragraph C states: \"Samarkand swiftly transformed into a preeminent global papermaking capital, leveraging abundant mountain runoff and flax.\"",
     "para": "C"
    },
    {
     "q": "How did paper democratize literacy compared to animal parchment?",
     "o": [
      "By providing a far more economical and plentiful medium for written texts",
      "By eliminating the need for calligraphic pens and ink formulations",
      "By restricting text duplication to monastic scriptoriums",
      "By requiring government certification for private ownership"
     ],
     "a": "By providing a far more economical and plentiful medium for written texts",
     "why": "Paragraph D notes that by displacing expensive animal parchment, inexpensive paper democratized literacy and facilitated knowledge circulation.",
     "para": "D"
    },
    {
     "q": "Before paper, officials wrote on bamboo slips tied together with ___ cords.",
     "ans": [
      "hemp"
     ],
     "why": "A abzas: \"joined by hemp cords\".",
     "para": "A"
    },
    {
     "q": "Old textile rags were one of the ingredients of Cai Lun's pulp.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "B abzas: \"mulberry bark, discarded fishing nets, and old textile rags\".",
     "para": "B"
    },
    {
     "q": "Samarkand had plenty of mountain water and high-grade ___.",
     "ans": [
      "flax"
     ],
     "why": "C abzas: \"abundant mountain runoff water and high-grade flax\".",
     "para": "C"
    },
    {
     "q": "The artisans who brought papermaking to the Islamic world had been captured.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "C abzas: \"captured Chinese artisans transmitted the secrets\".",
     "para": "C"
    },
    {
     "q": "The first paper mill in Europe was built in Italy.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Matnda Yevropadagi birinchi qog'oz ustaxonasi haqida gap yo'q.",
     "para": "D"
    }
   ]
  },
  {
   "id": "p2-artificial-photosynthesis",
   "level": "C1",
   "part": 2,
   "min": 20,
   "title": "Artificial Photosynthesis & The Hydrogen Energy Frontier",
   "paras": [
    "For decades, chemical engineers and molecular biologists have endeavored to mimic nature's most sophisticated bio-energetic mechanism: oxygenic photosynthesis. While conventional photovoltaic solar arrays convert sunlight into electrical current, artificial photosynthesis systems synthesize chemical fuels directly, offering high-density, storable energy without producing greenhouse emissions.",
    "The fundamental obstacle in developing artificial leaves has long been the catalyst efficiency for the oxygen-evolving reaction. Splitting water molecules (H2O) into elemental oxygen and hydrogen protons requires four distinct proton-coupled electron transfer steps—a kinetically sluggish sequence that necessitates resilient semiconductor anodes. Early laboratory prototypes relied on platinum and iridium oxides; however, their scarcity and exorbitant cost prevented industrial scalability.",
    "Recent breakthroughs from the Zurich Institute of Nanotechnology circumvented this barrier by fabricating porous cobalt-oxide nanostructures embedded within synthetic lipid bilayers. These bio-inspired arrays achieve a solar-to-hydrogen conversion efficiency exceeding 18%, surpassing the theoretical yield of natural terrestrial plants. Furthermore, these synthetic catalysts demonstrate extraordinary resilience against photochemical degradation, maintaining peak catalytic turnover across thousands of operational hours.",
    "Despite these milestones, engineering an economical commercial device requires addressing product separation. When hydrogen and oxygen gases are co-generated in open aqueous electrolytes, flammable stoichiometric mixtures can form, posing severe explosion risks. Implementing ion-selective polymeric membranes that isolate gas streams while permitting proton diffusion remains the paramount engineering challenge before grid-scale deployment."
   ],
   "qs": [
    {
     "q": "Artificial photosynthesis produces storable chemical fuels rather than direct electrical current.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "Paragraph A specifies that artificial photosynthesis systems synthesize chemical fuels directly, offering high-density, storable energy.",
     "para": "A"
    },
    {
     "q": "Terrestrial plants have a higher theoretical solar-to-hydrogen conversion efficiency than cobalt-oxide nanostructures.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "Paragraph C states that cobalt-oxide nanostructures achieve an efficiency exceeding 18%, \"surpassing the theoretical yield of natural terrestrial plants.\"",
     "para": "C"
    },
    {
     "q": "Why were platinum and iridium catalysts considered impractical for mass commercialization?",
     "o": [
      "They corroded instantly when exposed to saline water",
      "Their scarcity and exorbitant financial cost prevented industrial scalability",
      "They generated toxic chemical byproducts during hydrogen synthesis",
      "Their operational lifespan was limited to under fifty hours"
     ],
     "a": "Their scarcity and exorbitant financial cost prevented industrial scalability",
     "why": "Paragraph B explicitly highlights: \"however, their scarcity and exorbitant cost prevented industrial scalability.\"",
     "para": "B"
    },
    {
     "q": "Polymeric membranes for gas separation have already eliminated all explosion risks in commercial utility power grids.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "Paragraph D notes that implementing ion-selective membranes \"remains the paramount engineering challenge before grid-scale deployment,\" meaning it is not yet resolved.",
     "para": "D"
    },
    {
     "q": "Artificial photosynthesis stores energy without producing greenhouse ___.",
     "ans": [
      "emissions"
     ],
     "why": "A abzas: \"without producing greenhouse emissions\".",
     "para": "A"
    },
    {
     "q": "Splitting water requires four separate electron transfer ___.",
     "ans": [
      "steps"
     ],
     "why": "B abzas: \"four distinct proton-coupled electron transfer steps\".",
     "para": "B"
    },
    {
     "q": "The new synthetic catalysts stop working after a few hours in sunlight.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "C abzas: \"maintaining peak catalytic turnover across thousands of operational hours\".",
     "para": "C"
    },
    {
     "q": "Why must hydrogen and oxygen be kept apart?",
     "o": [
      "Oxygen makes the membranes too heavy",
      "Hydrogen changes the colour of the anodes",
      "Together they turn back into salt water",
      "Together they can form a mixture that may explode"
     ],
     "a": "Together they can form a mixture that may explode",
     "why": "D abzas: \"flammable stoichiometric mixtures can form, posing severe explosion risks\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "p2-bioluminescence",
   "level": "C1",
   "part": 2,
   "min": 20,
   "title": "Bioluminescence & Luciferin Chemistry in Abyssal Ocean Trenches",
   "paras": [
    "Beneath the epipelagic photic zone, where solar irradiance is extinguished entirely at depths surpassing 1,000 meters, organisms navigate perpetual absolute darkness using cold chemical luminescence. In the bathypelagic abyss, over 75% of macroscopic organisms produce their own biological light via enzymatic oxidation.",
    "The biochemical mechanics of oceanic bioluminescence rely on a substrate known generically as luciferin and its catalytic enzyme luciferase. When catalyzed in the presence of molecular oxygen and magnesium ions, the reaction yields oxyluciferin in an electronically excited state. As this molecule relaxes to its ground state, it releases photons primarily in blue and cyan wavelengths (470–490 nm)—the exact spectral spectrum that penetrates water with minimal optical attenuation.",
    "Crucially, abyssal organisms harness biological photons for divergent evolutionary functions: counter-illumination camouflage against ventral predators, predatory lures (as epitomized by the esca organ in deep-sea anglerfish), and intraspecific recognition for reproductive synchrony.",
    "In medical biotechnology, bacterial and marine luciferases have been repurposed as ultra-sensitive real-time optical biosensors. By tagging oncological cellular proteins with luciferase genes, oncologists can monitor tumor angiogenesis and pharmacological drug response in living tissue without radioactive tracer isotopes."
   ],
   "qs": [
    {
     "q": "Which paragraph explains the chemical substrate and wavelength physics of photon generation?",
     "o": [
      "Paragraph A",
      "Paragraph B",
      "Paragraph C",
      "Paragraph D"
     ],
     "a": "Paragraph B",
     "why": "Paragraph B details the enzymatic interaction between luciferin and luciferase, and blue-cyan wavelength transmission.",
     "para": "B"
    },
    {
     "q": "Why do deep-sea creatures primarily emit blue-green photons rather than red wavelengths?",
     "o": [
      "Due to the high concentration of sodium chloride in bathypelagic water",
      "Because blue wavelengths suffer the least optical attenuation through dense water",
      "Because deep-sea enzymes lack the capability to synthesize red pigments",
      "To intentionally dazzle and blind approaching larger predators"
     ],
     "a": "Because blue wavelengths suffer the least optical attenuation through dense water",
     "why": "Paragraph B notes that blue-cyan wavelengths penetrate water with minimal optical attenuation.",
     "para": "B"
    },
    {
     "q": "Which paragraph describes clinical pharmaceutical and oncology applications of marine enzymes?",
     "o": [
      "Paragraph A",
      "Paragraph B",
      "Paragraph C",
      "Paragraph D"
     ],
     "a": "Paragraph D",
     "why": "Paragraph D details how medical biotechnology harnesses luciferases as optical biosensors for tumor tracking.",
     "para": "D"
    },
    {
     "q": "The enzyme that drives the light-producing reaction is called ___.",
     "ans": [
      "luciferase"
     ],
     "why": "B abzas: \"its catalytic enzyme luciferase\".",
     "para": "B"
    },
    {
     "q": "Most large organisms in the bathypelagic zone can produce their own light.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "TRUE",
     "why": "A abzas: \"over 75% of macroscopic organisms produce their own biological light\".",
     "para": "A"
    },
    {
     "q": "What does the deep-sea anglerfish use its light organ for?",
     "o": [
      "Finding its way to the surface",
      "Warning other anglerfish",
      "Attracting prey",
      "Keeping its body warm"
     ],
     "a": "Attracting prey",
     "why": "C abzas: \"predatory lures (as epitomized by the esca organ in deep-sea anglerfish)\".",
     "para": "C"
    },
    {
     "q": "Biosensors made with luciferase need radioactive isotopes to work.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "D abzas: \"without radioactive tracer isotopes\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "p2-decision-fatigue",
   "level": "C1",
   "part": 2,
   "min": 20,
   "title": "The Neurological Mechanics of Executive Decision Fatigue",
   "paras": [
    "Every deliberate choice made throughout waking hours—from arbitrating intricate commercial contracts to trivial consumer purchases—draws upon a unified, finite cognitive pool of executive willpower. Psychologists term the progressive deterioration in decision quality following prolonged sessions of judgment \"ego depletion\" or decision fatigue.",
    "A landmark sociological investigation analyzed over 1,100 judicial rulings rendered by Israeli parole boards over a ten-month timeframe. The data demonstrated that prisoners appearing before judges early in the morning session were granted parole in approximately 65% of cases. Conversely, by late morning or immediately preceding lunch recesses, the rate of favorable rulings plummeted to near zero, before rebounding sharply following dietary replenishment.",
    "When the dorsolateral prefrontal cortex suffers from glucose and metabolic depletion, the cognitive system instinctively defaults to behavioral shortcuts (heuristics). In high-stakes legal or clinical settings, this default manifested as preserving the status quo—denying parole or ordering conservative, redundant diagnostic imaging.",
    "To mitigate executive exhaustion, elite organizations enforce structural decision hygiene: streamlining wardrobe and meals (as famously practiced by tech executives), scheduling critical analytical deliberation solely during morning chronotype peaks, and implementing mandatory cognitive rest protocols."
   ],
   "qs": [
    {
     "q": "Decision fatigue exclusively impacts individuals with pre-existing clinical attention deficits.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "Paragraph A explains that decision fatigue draws upon a universal, finite cognitive pool affecting all individuals.",
     "para": "A"
    },
    {
     "q": "Which paragraph presents real-world statistical evidence from legal parole adjudications?",
     "o": [
      "Paragraph A",
      "Paragraph B",
      "Paragraph C",
      "Paragraph D"
     ],
     "a": "Paragraph B",
     "why": "Paragraph B details the 1,100 judicial rulings in Israeli parole boards across morning and afternoon sessions.",
     "para": "B"
    },
    {
     "q": "When fatigued, human decision-makers consistently default to riskier, unconventional choices.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "Paragraph C explicitly states that fatigued brains default to behavioral shortcuts that preserve the status quo.",
     "para": "C"
    },
    {
     "q": "Psychologists also call decision fatigue \"ego ___\".",
     "ans": [
      "depletion"
     ],
     "why": "A abzas: \"ego depletion or decision fatigue\".",
     "para": "A"
    },
    {
     "q": "Prisoners seen just before lunch had a better chance of parole than those seen early in the morning.",
     "o": [
      "TRUE",
      "FALSE",
      "NOT GIVEN"
     ],
     "a": "FALSE",
     "why": "B abzas: ertalab taxminan 65%, tushlikdan oldin deyarli nol.",
     "para": "B"
    },
    {
     "q": "When it is tired, the brain relies on shortcuts known as ___.",
     "ans": [
      "heuristics"
     ],
     "why": "C abzas: \"behavioral shortcuts (heuristics)\".",
     "para": "C"
    },
    {
     "q": "Which method do elite organisations use against decision fatigue?",
     "o": [
      "Asking judges to work longer hours",
      "Making all decisions in large groups",
      "Doing important analysis at the time of day when people are most alert",
      "Giving every employee the same salary"
     ],
     "a": "Doing important analysis at the time of day when people are most alert",
     "why": "D abzas: \"scheduling critical analytical deliberation solely during morning chronotype peaks\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "p3-memory-consolidation",
   "level": "C1",
   "part": 3,
   "min": 20,
   "title": "The Neurobiology of Human Memory Consolidation & Cognitive Retrieval",
   "paras": [
    "Cognitive neuroscientists have long debated the precise biochemical choreography by which ephemeral sensory impressions are transformed into enduring episodic memories. According to the two-stage memory consolidation framework, the mammalian brain bifurcates storage into a rapid-acquisition temporary buffer located in the hippocampus, and an expansive, resilient repository situated throughout the cerebral neocortex.",
    "During wakefulness, the hippocampus rapidly encodes multi-sensory experiences through long-term potentiation (LTP)—a process whereby synaptic junctions between pyramidal neurons are electrochemically fortified. However, hippocampal storage capacity is inherently finite; without systematic offloading, neural networks would inevitably succumb to catastrophic retroactive interference, wherein novel learning erases antecedent memories.",
    "The consolidation transfer occurs primarily during non-rapid eye movement (NREM) slow-wave sleep. High-density electroencephalography (EEG) recordings demonstrate that synchronized slow oscillations in the prefrontal cortex trigger sharp-wave ripple complexes in the hippocampus. These ripples effectively 'replay' daytime neural firing sequences at compressed temporal speeds. This iterative reactivation gradually remodels neocortical synaptic connectivity, entrenching memories into stable semantic networks independent of hippocampal integrity.",
    "Intriguingly, contemporary research challenges the dogma that consolidated memories remain immutable once established. Under the paradigm of memory reconsolidation, whenever an established memory is consciously retrieved into working memory, it temporarily reverts to an unstable, labile state. During this critical window, targeted pharmacological agents or behavioral interference can selectively attenuate or rewrite traumatic emotional valences, presenting novel therapeutic avenues for post-traumatic stress disorders."
   ],
   "qs": [
    {
     "q": "The hippocampus is capable of retaining an infinite volume of episodic memories without transferring data to the neocortex.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NO",
     "why": "Paragraph B explicitly states that hippocampal storage capacity is inherently finite and necessitates systematic offloading.",
     "para": "B"
    },
    {
     "q": "What happens during the critical window of memory reconsolidation when an existing memory is retrieved?",
     "o": [
      "The synaptic connections undergo irrevocable calcification",
      "The memory is immediately mirrored across both cerebral hemispheres",
      "It temporarily reverts to an unstable, labile state that can be attenuated or altered",
      "All associated sensory details are permanently expunged from the neocortex"
     ],
     "a": "It temporarily reverts to an unstable, labile state that can be attenuated or altered",
     "why": "Paragraph D notes that whenever retrieved, a memory \"temporarily reverts to an unstable, labile state. During this critical window... interference can selectively attenuate or rewrite traumatic emotional valences.\"",
     "para": "D"
    },
    {
     "q": "Hippocampal sharp-wave ripples replay daytime neural firing sequences at accelerated temporal speeds during NREM sleep.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "YES",
     "why": "Paragraph C states: \"These ripples effectively 'replay' daytime neural firing sequences at compressed temporal speeds.\"",
     "para": "C"
    },
    {
     "q": "Pharmacological reconsolidation protocols have already successfully eliminated all traumatic memories in human clinical trials.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Paragraph D mentions presenting novel therapeutic avenues, but makes no claim that all traumatic memories have been eliminated in human trials.",
     "para": "D"
    },
    {
     "q": "The temporary memory buffer is located in the ___.",
     "ans": [
      "hippocampus"
     ],
     "why": "A abzas: \"temporary buffer located in the hippocampus\".",
     "para": "A"
    },
    {
     "q": "Memories are transferred mainly during non-REM ___-wave sleep.",
     "ans": [
      "slow"
     ],
     "why": "C abzas: \"non-rapid eye movement (NREM) slow-wave sleep\".",
     "para": "C"
    },
    {
     "q": "What would happen if the hippocampus never passed its memories on?",
     "o": [
      "The neocortex would grow too quickly",
      "New learning would wipe out older memories",
      "People would be unable to fall asleep",
      "Memories would become more emotional"
     ],
     "a": "New learning would wipe out older memories",
     "why": "B abzas: \"novel learning erases antecedent memories\".",
     "para": "B"
    },
    {
     "q": "According to recent research, a consolidated memory can never be changed.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NO",
     "why": "D abzas: \"challenges the dogma that consolidated memories remain immutable\".",
     "para": "D"
    }
   ]
  },
  {
   "id": "p3-linguistic-relativity",
   "level": "C1",
   "part": 3,
   "min": 20,
   "title": "Linguistic Relativity & The Architecture of Conceptual Thought",
   "paras": [
    "The proposition that language determines or significantly steers human perception of physical reality—conventionally known as the principle of linguistic relativity or the Sapir-Whorf hypothesis—has occupied a polarizing position in cognitive anthropology for over a century. Extreme linguistic determinism claims thought is imprisoned by language; weak relativity suggests language merely directs habitual cognitive focus.",
    "Empirical substantiation has emerged from cross-linguistic studies examining spatial orientation. In the indigenous Australian language Guugu Yimithirr, egocentric spatial coordinates (such as \"left\", \"right\", \"ahead\") are entirely absent. Speakers utilize absolute cardinal coordinates (\"north\", \"south-southwest\", \"east\") for all positional descriptions, whether identifying distant geography or referring to an ant on their own foot. Neurological evaluations confirm that Guugu Yimithirr speakers possess an internal dead-reckoning navigational compass far superior to Western subjects.",
    "Similarly, chromo-linguistic research across languages with differing lexical boundaries for color (such as Russian distinguishing light blue \"goluboy\" from dark blue \"siniy\") demonstrates that distinct grammatical categories accelerate neural perceptual discrimination at subconscious sensory thresholds.",
    "Consequently, while modern neurobiologists reject dogmatic determinism—affirming that all humans share identical neural visual apparatus—linguistic frameworks unmistakably train our cognitive attention, subtly sculpting our mental map of the universe."
   ],
   "qs": [
    {
     "q": "Guugu Yimithirr speakers routinely employ relative directional words like \"left\" and \"right\" when giving directions.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NO",
     "why": "Paragraph B explicitly notes that egocentric terms like \"left\" and \"right\" are entirely absent in Guugu Yimithirr.",
     "para": "B"
    },
    {
     "q": "Contemporary cognitive linguists largely agree that linguistic differences:",
     "o": [
      "Only alter conscious writing styles rather than mental representations",
      "Completely prevent speakers from understanding universal physical laws",
      "Habitually guide attention and modulate perceptual discrimination speed",
      "Have zero measurable influence on human spatial orientation"
     ],
     "a": "Habitually guide attention and modulate perceptual discrimination speed",
     "why": "Paragraphs C and D conclude that linguistic frameworks train cognitive attention and accelerate perceptual discrimination without completely imprisoning thought."
    },
    {
     "q": "Russian speakers possess a biologically distinct ocular retina that perceives photons differently from English speakers.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NO",
     "why": "Paragraph D clarifies that all humans share identical neural visual apparatus; the difference is in lexical categorization.",
     "para": "D"
    },
    {
     "q": "Guugu Yimithirr speakers describe every position with absolute ___ coordinates.",
     "ans": [
      "cardinal"
     ],
     "why": "B abzas: \"absolute cardinal coordinates\".",
     "para": "B"
    },
    {
     "q": "The weak form of the theory says that thought is imprisoned by language.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NO",
     "why": "A abzas: buni kuchli shakl (extreme determinism) aytadi, zaif shakl emas.",
     "para": "A"
    },
    {
     "q": "Russian has two different words for light blue and dark blue.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "YES",
     "why": "C abzas: \"light blue goluboy ... dark blue siniy\".",
     "para": "C"
    },
    {
     "q": "Guugu Yimithirr is spoken by fewer than one thousand people today.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Matnda so'zlashuvchilar soni aytilmagan.",
     "para": "B"
    }
   ]
  },
  {
   "id": "p3-quantum-cryptography",
   "level": "C1",
   "part": 3,
   "min": 20,
   "title": "Quantum Key Distribution & The Cryptographic Paradigm Shift",
   "paras": [
    "Contemporary global telecommunications, encrypted financial transfers, and national state secrets depend upon asymmetric public-key cryptosystems, most notably RSA and elliptic-curve cryptography. The security of these mathematical protocols is predicated on computational intractability: prime factorizing a 4,096-bit integer would demand millennia from conventional supercomputers. However, the advent of fault-tolerant quantum computing running Shor's algorithm threatens to nullify this mathematical foundation within seconds.",
    "In response, cryptographers have pioneered Quantum Key Distribution (QKD), an encryption methodology grounded in the fundamental laws of quantum physics rather than mathematical complexity. In protocols such as BB84, secret cryptographic keys are encoded within quantum states of individual photons (polarization angles or phase shifts) transmitted through optical fiber networks.",
    "The inviolability of QKD stems from the Heisenberg Uncertainty Principle and the Quantum No-Cloning Theorem. An eavesdropper (conventionally designated as Eve) attempting to intercept or copy a stream of polarized photons inevitably perturbs their delicate superposition states. This perturbation introduces an immediate, statistically detectable increase in the Quantum Bit Error Rate (QBER). Legitimate communicators (Alice and Bob) instantly identify the espionage attempt and abort the key generation protocol.",
    "While theoretically impenetrable, commercial QKD deployment encounters formidable engineering constraints. Photonic attenuation in standard silica fibers restricts terrestrial quantum transmission to approximately 100 kilometers without trusted relay nodes. Developing orbital satellite laser transceivers and quantum repeaters remains the decisive frontier for constructing a truly global quantum internet."
   ],
   "qs": [
    {
     "q": "Shor's algorithm executed on quantum computers poses an existential threat to conventional RSA mathematical encryption.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "YES",
     "why": "Paragraph A affirms that Shor's algorithm on fault-tolerant quantum hardware threatens to nullify conventional asymmetric cryptography within seconds.",
     "para": "A"
    },
    {
     "q": "Why is it physically impossible for an eavesdropper to surreptitiously intercept QKD photons without detection?",
     "o": [
      "Because fiber optic cables are shielded by impenetrable radioactive casings",
      "Because quantum keys are stored exclusively in offline mechanical vaults",
      "Because any quantum measurement perturbs the photon state and creates a detectable error rate",
      "Because photons disintegrate into heat energy immediately upon leaving the transmitter"
     ],
     "a": "Because any quantum measurement perturbs the photon state and creates a detectable error rate",
     "why": "Paragraph C states that attempting to intercept or copy polarized photons inevitably perturbs their superposition states, introducing an immediate detectable increase in QBER.",
     "para": "C"
    },
    {
     "q": "Terrestrial fiber optic cables can currently transmit quantum keys over distances exceeding 5,000 kilometers without any intermediate relay stations.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NO",
     "why": "Paragraph D notes that photonic attenuation in silica fibers restricts transmission to approximately 100 kilometers without trusted relay nodes.",
     "para": "D"
    },
    {
     "q": "In BB84, secret keys are encoded in the states of individual ___.",
     "ans": [
      "photons"
     ],
     "why": "B abzas: \"quantum states of individual photons\".",
     "para": "B"
    },
    {
     "q": "Without relay nodes, quantum transmission through fibre is limited to about ___ kilometres.",
     "ans": [
      "100",
      "one hundred",
      "a hundred"
     ],
     "why": "D abzas: \"approximately 100 kilometers without trusted relay nodes\".",
     "para": "D"
    },
    {
     "q": "If Alice and Bob notice an eavesdropper, they stop generating the key.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "YES",
     "why": "C abzas: \"instantly identify the espionage attempt and abort the key generation protocol\".",
     "para": "C"
    },
    {
     "q": "Several large banks already own fault-tolerant quantum computers.",
     "o": [
      "YES",
      "NO",
      "NOT GIVEN"
     ],
     "a": "NOT GIVEN",
     "why": "Matnda bank egaligi haqida hech narsa yo'q.",
     "para": "A"
    }
   ]
  }
 ],
 "listening": [
  {
   "id": "e-cafe",
   "level": "A2",
   "title": "At the Blue Door Café",
   "about": "Mijoz kafeda buyurtma beradi.",
   "limit": "Bitta so'z va/yoki son yozing",
   "turns": [
    [
     "EMMA",
     "Good morning! Welcome to the Blue Door Café. How many people?"
    ],
    [
     "TOM",
     "Good morning. A table for three, please. Near the window, if possible."
    ],
    [
     "EMMA",
     "Of course. Here is the menu. Would you like something to drink?"
    ],
    [
     "TOM",
     "Yes, two coffees and one apple juice, please."
    ],
    [
     "EMMA",
     "Would you like milk in the coffee?"
    ],
    [
     "TOM",
     "Milk in one, please, but no sugar."
    ],
    [
     "EMMA",
     "And to eat? The soup today is tomato soup. It is four pounds fifty."
    ],
    [
     "TOM",
     "That sounds good. Three soups, please. Oh, sorry, my daughter doesn't like tomatoes. Two soups and one cheese sandwich."
    ],
    [
     "EMMA",
     "No problem. The sandwich takes about ten minutes."
    ],
    [
     "TOM",
     "That's fine. Do you take cards?"
    ],
    [
     "EMMA",
     "Yes, we do. And the wifi password is bluedoor, all one word."
    ],
    [
     "TOM",
     "Great. What time do you close today?"
    ],
    [
     "EMMA",
     "We usually close at six, but today we close at five."
    ]
   ],
   "qs": [
    {
     "q": "A table for ___ people",
     "ans": [
      "3",
      "three"
     ],
     "why": "A table for three, please."
    },
    {
     "q": "Drinks: two coffees and one apple ___",
     "ans": [
      "juice"
     ],
     "why": "two coffees and one apple juice"
    },
    {
     "q": "Soup of the day: ___",
     "ans": [
      "tomato",
      "tomato soup"
     ],
     "why": "The soup today is tomato soup."
    },
    {
     "q": "Price of one soup: £___",
     "ans": [
      "4.50",
      "4.5",
      "four pounds fifty",
      "four fifty"
     ],
     "why": "It is four pounds fifty."
    },
    {
     "q": "Number of soups in the final order: ___",
     "ans": [
      "2",
      "two"
     ],
     "why": "Avval uchta deydi, keyin o'zgartiradi: Two soups and one cheese sandwich."
    },
    {
     "q": "One ___ sandwich",
     "ans": [
      "cheese"
     ],
     "why": "one cheese sandwich"
    },
    {
     "q": "The sandwich will be ready in about ___ minutes",
     "ans": [
      "10",
      "ten"
     ],
     "why": "The sandwich takes about ten minutes."
    },
    {
     "q": "The café closes today at ___",
     "ans": [
      "5",
      "five",
      "5:00",
      "5 pm"
     ],
     "why": "We usually close at six, but today we close at five."
    }
   ]
  },
  {
   "id": "e-river",
   "level": "B1",
   "title": "A Weekend by the River",
   "about": "Radio boshlovchisi ko'ngillilarni chaqiradi.",
   "limit": "Bitta so'z va/yoki son yozing",
   "turns": [
    [
     "HOST",
     "Hello, and welcome to City Radio. Are you free this weekend? The River Group needs volunteers to clean the path by the old bridge. We meet on Sunday, not Saturday, because of the football match. Please come to the car park behind the library at half past nine. You don't need to bring gloves, because we will give you some, but please wear strong boots. The ground is very wet after the rain. We will work until one o'clock, and then there will be a free lunch in the school. Last year we collected forty bags of rubbish. This year we also want to plant sixty small trees. Children can join us, but children under twelve must come with an adult. To join, send us an email before Friday. We hope to see you there!"
    ]
   ],
   "qs": [
    {
     "q": "The volunteers will meet on ___",
     "ans": [
      "sunday"
     ],
     "why": "We meet on Sunday, not Saturday"
    },
    {
     "q": "Meeting place: the car park behind the ___",
     "ans": [
      "library"
     ],
     "why": "the car park behind the library"
    },
    {
     "q": "Starting time: ___",
     "ans": [
      "9:30",
      "9.30",
      "half past nine",
      "nine thirty",
      "0930"
     ],
     "why": "at half past nine"
    },
    {
     "q": "Volunteers should wear strong ___",
     "ans": [
      "boots"
     ],
     "why": "please wear strong boots"
    },
    {
     "q": "Lunch will be served in the ___",
     "ans": [
      "school"
     ],
     "why": "a free lunch in the school"
    },
    {
     "q": "Bags of rubbish collected last year: ___",
     "ans": [
      "40",
      "forty"
     ],
     "why": "Last year we collected forty bags of rubbish."
    },
    {
     "q": "Number of trees to plant: ___",
     "ans": [
      "60",
      "sixty"
     ],
     "why": "plant sixty small trees"
    },
    {
     "q": "Children under ___ must come with an adult",
     "ans": [
      "12",
      "twelve"
     ],
     "why": "children under twelve must come with an adult"
    },
    {
     "q": "Send an email before ___",
     "ans": [
      "friday"
     ],
     "why": "send us an email before Friday"
    }
   ]
  },
  {
   "id": "l1-eco-housing",
   "part": 1,
   "level": "B1",
   "title": "Eco-Community Tenancy & Studio Rental Inquiry",
   "about": "Talaba kvartira ijarasi haqida menejer bilan telefonda gaplashadi.",
   "limit": "Bitta so'z va/yoki son yozing",
   "turns": [
    [
     "MARCUS",
     "Good morning, Meadowlands Eco-Housing Community. Marcus speaking, how can I assist you today?"
    ],
    [
     "SARAH",
     "Oh hello Marcus! My name is Sarah Jenkins. I saw your advertisement regarding the sustainable studio apartments available for autumn term, and I'd like to ask a few questions."
    ],
    [
     "MARCUS",
     "Wonderful Sarah! Let me pull up our tenancy inquiry form. First of all, could you confirm your preferred move-in date?"
    ],
    [
     "SARAH",
     "Yes, my semester starts on the twenty-fourth, so ideally I would like to move in on the 18th of September."
    ],
    [
     "MARCUS",
     "Perfect, the 18th of September is when our post-summer refurbishments conclude. And what is your contact telephone number?"
    ],
    [
     "SARAH",
     "It is 07700 900452."
    ],
    [
     "MARCUS",
     "07700 900452, excellent. Now regarding the apartment specifications: all our units have double glazing and solar water heating. Which apartment category are you interested in?"
    ],
    [
     "SARAH",
     "I am looking for the Studio Plus with a private balcony facing the botanical garden."
    ],
    [
     "MARCUS",
     "Studio Plus, got it. The weekly rental fee for that unit is £185, which includes high-speed fiber internet and geothermal heating."
    ],
    [
     "SARAH",
     "That fits my budget nicely! And what about the security deposit?"
    ],
    [
     "MARCUS",
     "The refundable deposit is £450, payable upon signing the tenancy agreement."
    ],
    [
     "SARAH",
     "Understood. Are there laundry facilities on-site?"
    ],
    [
     "MARCUS",
     "Yes, every floor has a shared eco-laundry room equipped with washing machines and a solar dryer. You don't need coins; it is activated via a digital keycard."
    ],
    [
     "SARAH",
     "Oh, that's so convenient! And what about transport? Is there secure storage for a bicycle?"
    ],
    [
     "MARCUS",
     "Absolutely. We have a sheltered, CCTV-monitored bicycle shed next to the main entrance. Car parking is limited to electric vehicles only."
    ],
    [
     "SARAH",
     "That is fantastic because I cycle everywhere. Lastly, is there a quiet study room or communal workspace?"
    ],
    [
     "MARCUS",
     "Yes, our Pavilion Lounge on the top floor is open 24/7 for quiet study."
    ],
    [
     "SARAH",
     "Splendid! I will email you the formal reservation packet right away."
    ]
   ],
   "qs": [
    {
     "q": "Preferred move-in date ___",
     "ans": [
      "18th September",
      "18 September",
      "18th of September",
      "September 18th",
      "September 18"
     ],
     "why": "Marcus confirms the date when refurbishments conclude: \"the 18th of September\"."
    },
    {
     "q": "Contact telephone number: 07700 ___",
     "ans": [
      "900452",
      "900 452"
     ],
     "why": "Sarah gives her contact phone number as: 07700 900452."
    },
    {
     "q": "Weekly rental price (inclusive of utilities): £___",
     "ans": [
      "185",
      "185 pounds"
     ],
     "why": "Marcus states: \"The weekly rental fee for that unit is £185\"."
    },
    {
     "q": "Refundable security deposit amount: £___",
     "ans": [
      "450"
     ],
     "why": "Marcus mentions: \"The refundable deposit is £450, payable upon signing\"."
    },
    {
     "q": "Shared laundry machines operate using a digital ___",
     "ans": [
      "keycard",
      "key card"
     ],
     "why": "Marcus explains: \"it is activated via a digital keycard\"."
    },
    {
     "q": "Sheltered CCTV-monitored storage is provided for a ___",
     "ans": [
      "bicycle",
      "bike"
     ],
     "why": "Marcus points out: \"sheltered, CCTV-monitored bicycle shed next to the main entrance\"."
    },
    {
     "q": "Communal 24/7 top-floor study workspace is called the ___ Lounge",
     "ans": [
      "Pavilion",
      "pavilion lounge",
      "Pavilion Lounge"
     ],
     "why": "Marcus says: \"our Pavilion Lounge on the top floor is open 24/7\"."
    },
    {
     "q": "Car parking permits are strictly reserved for ___ vehicles only",
     "ans": [
      "electric",
      "electric vehicles"
     ],
     "why": "Marcus explains parking is limited to electric vehicles only."
    },
    {
     "q": "Apartment windows are equipped with energy-saving double ___",
     "ans": [
      "glazing",
      "glazed windows"
     ],
     "why": "Marcus confirms: \"all our units have double glazing\"."
    },
    {
     "q": "Formal reservation packet will be transmitted via ___",
     "ans": [
      "email",
      "e-mail"
     ],
     "why": "Marcus concludes: \"I will email you the formal reservation packet right away\"."
    }
   ]
  },
  {
   "id": "l1-sports-complex",
   "part": 1,
   "level": "B1",
   "title": "University Sports Center Membership & Equipment",
   "about": "Talaba sport majmuasiga a'zo bo'ladi.",
   "limit": "Bitta so'z va/yoki son yozing",
   "turns": [
    [
     "RECEPTIONIST",
     "Welcome to Oxford Riverside Sports Complex. How can I help you?"
    ],
    [
     "STUDENT",
     "Hi! I'm starting my postgraduate course this semester and I'd like to join the gym and swimming pool."
    ],
    [
     "RECEPTIONIST",
     "Brilliant. Let's get you registered. May I have your full name and student ID?"
    ],
    [
     "STUDENT",
     "David Chen, ID number S-94821."
    ],
    [
     "RECEPTIONIST",
     "And your contact email address?"
    ],
    [
     "STUDENT",
     "david.chen98@campus.ac.uk."
    ],
    [
     "RECEPTIONIST",
     "Excellent. We offer three tiers: Bronze, Silver, and Gold. The Gold tier includes unlimited Olympic pool access, all group fitness classes, and free use of the steam room and sauna. It costs £32 per month."
    ],
    [
     "STUDENT",
     "That sounds ideal. Does that include personal locker rental?"
    ],
    [
     "RECEPTIONIST",
     "Locker rental is an additional £5 per month, or £45 for the entire annual academic year."
    ],
    [
     "STUDENT",
     "I'll take the annual option. When can I complete my compulsory safety induction?"
    ],
    [
     "RECEPTIONIST",
     "We have slots tomorrow at 10:30 AM or Thursday at 4:00 PM."
    ],
    [
     "STUDENT",
     "Thursday at 4:00 PM works best with my lecture schedule."
    ],
    [
     "RECEPTIONIST",
     "Perfect. Please remember to wear proper indoor trainers and bring your student pass. You can also keep the pass on your phone, in our mobile app."
    ],
    [
     "STUDENT",
     "Great. Do I need to bring a towel?"
    ],
    [
     "RECEPTIONIST",
     "Not for the pool. Clean towels are free for all registered swimmers. One last thing: we need an emergency contact number."
    ],
    [
     "STUDENT",
     "It's an international number. The code is +44, then 7911, and I'll write down the rest."
    ],
    [
     "RECEPTIONIST",
     "Thank you. Your first monthly payment will be taken on the 1st of October."
    ]
   ],
   "qs": [
    {
     "q": "Student ID Number: S-___",
     "ans": [
      "94821"
     ],
     "why": "David confirms his student ID as S-94821."
    },
    {
     "q": "Monthly membership fee for Gold tier: £___",
     "ans": [
      "32",
      "32 pounds"
     ],
     "why": "The receptionist states: \"It costs £32 per month\"."
    },
    {
     "q": "Discounted annual rental fee for a personal locker: £___",
     "ans": [
      "45"
     ],
     "why": "Receptionist confirms £45 for the entire annual academic year."
    },
    {
     "q": "Selected compulsory safety induction day and time: Thursday at ___",
     "ans": [
      "4:00 PM",
      "4 PM",
      "4:00",
      "4",
      "16:00",
      "four"
     ],
     "why": "David selects Thursday at 4:00 PM."
    },
    {
     "q": "Compulsory footwear required inside gym: indoor ___",
     "ans": [
      "trainers"
     ],
     "why": "Receptionist says: \"Please remember to wear proper indoor trainers\"."
    },
    {
     "q": "Gold membership includes free access to the steam room and ___",
     "ans": [
      "sauna"
     ],
     "why": "free use of the steam room and sauna"
    },
    {
     "q": "Membership pass can also be stored digitally on a mobile ___",
     "ans": [
      "app"
     ],
     "why": "You can also keep the pass on your phone, in our mobile app."
    },
    {
     "q": "International emergency contact dial code: +44 ___",
     "ans": [
      "7911"
     ],
     "why": "The code is +44, then 7911"
    },
    {
     "q": "Clean towels are supplied free of charge for registered ___",
     "ans": [
      "swimmers"
     ],
     "why": "Clean towels are free for all registered swimmers."
    },
    {
     "q": "First monthly debit payment processed on the 1st of ___",
     "ans": [
      "October",
      "Oct"
     ],
     "why": "Your first monthly payment will be taken on the 1st of October."
    }
   ]
  },
  {
   "id": "l2-nature-reserve",
   "part": 2,
   "level": "B2",
   "title": "Green Valley Nature Reserve & Trail Layout",
   "about": "Bosh qorovul sayyohlarga qo'riqxona xaritasini tushuntiradi.",
   "limit": "To'g'ri javobni tanlang",
   "turns": [
    [
     "GUIDE",
     "Welcome everyone to Green Valley Nature Reserve! If you would like a printed guide to the plants on the trail, you can pick one up here at the South Gate Visitor Entrance. Before we set off on our afternoon exploration, please look at the orientation map displayed on the board. We are currently standing right here at the South Gate Visitor Entrance, just beside the main ticket pavilion. If you walk straight ahead along the main central walkway, you will reach the Central Fountain in about two hundred meters. Now, if you turn left immediately after the entrance and follow the willow path westward, you will find the Heritage Herb Garden in the southwestern corner. Continuing past the herb garden along the perimeter fence, you will come to our Solar Energy Pavilion, where all the park's electricity is generated. It was built recently as part of our new clean energy initiative. Now, looking back toward the Central Fountain: if you take the northern path crossing over the wooden bridge, right in the center of the lake is our famous Bird Observatory. To the east of the bridge, tucked behind the pine grove, is the Children's Adventure Playground, which has treehouses and wooden obstacle courses. For those looking for refreshments, follow the eastern path straight from the South Gate along the rose hedge: you will arrive at the Dragonfly Cafe & Terrace. Directly behind the cafe, in the northeastern zone, is the Wildflower Meadow & Bee Sanctuary. Please remember: stay on the designated boardwalks to protect fragile alpine mosses, and dispose of all trash in the bear-proof recycling bins. Mountain biking off the paths and open fires are strictly forbidden. Enjoy your visit!"
    ]
   ],
   "map": [
    [
     "A",
     18,
     78
    ],
    [
     "B",
     15,
     38
    ],
    [
     "C",
     42,
     58
    ],
    [
     "D",
     50,
     28
    ],
    [
     "E",
     72,
     34
    ],
    [
     "F",
     82,
     72
    ],
    [
     "G",
     86,
     22
    ]
   ],
   "qs": [
    {
     "q": "Heritage Herb Garden",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G"
     ],
     "a": "A",
     "why": "Guide states: \"turn left immediately after the entrance... find the Heritage Herb Garden in the southwestern corner (Location A)\"."
    },
    {
     "q": "Solar Energy Pavilion",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G"
     ],
     "a": "B",
     "why": "Guide states: \"Continuing past the herb garden along the perimeter fence, you will come to our Solar Energy Pavilion (Location B)\"."
    },
    {
     "q": "Bird Observatory",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G"
     ],
     "a": "D",
     "why": "Guide states: \"taking the northern path crossing over the wooden bridge, right in the center of the lake is our famous Bird Observatory (Location D)\"."
    },
    {
     "q": "Children's Adventure Playground",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G"
     ],
     "a": "E",
     "why": "Guide states: \"To the east of the bridge, tucked behind the pine grove, is the Children's Adventure Playground (Location E)\"."
    },
    {
     "q": "Dragonfly Cafe & Terrace",
     "o": [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G"
     ],
     "a": "F",
     "why": "Guide states: \"follow the eastern path straight from the South Gate... arrive at the Dragonfly Cafe & Terrace (Location F)\"."
    },
    {
     "q": "According to the ranger, how must visitors protect fragile alpine mosses?",
     "o": [
      "Visit only during morning sunshine hours",
      "Avoid taking photographs near the water",
      "Remain strictly on designated boardwalks",
      "Wear specialized rubber safety footwear"
     ],
     "a": "Remain strictly on designated boardwalks",
     "why": "The guide explicitly says: \"Please remember: stay on the designated boardwalks to protect fragile alpine mosses\"."
    },
    {
     "q": "What special waste disposal feature is installed across the reserve?",
     "o": [
      "Bear-proof recycling bins",
      "Solar-powered thermal incinerators",
      "Daily manual collection bags",
      "Underground pneumatic vacuum tubes"
     ],
     "a": "Bear-proof recycling bins",
     "why": "Guide mentions: \"dispose of all trash in the bear-proof recycling bins\"."
    },
    {
     "q": "When was the clean Solar Energy Pavilion constructed?",
     "o": [
      "Over ten years ago",
      "When the reserve first opened in 1995",
      "During last winter's overhaul",
      "As part of the recent clean energy initiative"
     ],
     "a": "As part of the recent clean energy initiative",
     "why": "It was built recently as part of our new clean energy initiative."
    },
    {
     "q": "What activity is strictly prohibited inside the nature reserve?",
     "o": [
      "Bringing personal reusable water bottles",
      "Birdwatching with optical binoculars",
      "Off-path mountain biking and open fires",
      "Walking dogs on short leashes"
     ],
     "a": "Off-path mountain biking and open fires",
     "why": "Mountain biking off the paths and open fires are strictly forbidden."
    },
    {
     "q": "Where can visitors collect printed botanical trail guides?",
     "o": [
      "Inside the Bird Observatory",
      "At the South Gate Visitor Entrance",
      "At the Dragonfly Cafe",
      "Near the Wildflower Meadow"
     ],
     "a": "At the South Gate Visitor Entrance",
     "why": "you can pick one up here at the South Gate Visitor Entrance"
    }
   ]
  },
  {
   "id": "l2-art-gallery",
   "part": 2,
   "level": "B2",
   "title": "Metropolitan Art Museum: Victorian Wing Restoration",
   "about": "Muzey kuratori yangilangan zallar haqida gapiradi.",
   "limit": "To'g'ri javobni tanlang",
   "turns": [
    [
     "CURATOR",
     "Good morning art lovers. Welcome to the newly restored Grand Wing of the Metropolitan Art Museum, a fine example of Victorian architecture. Our major renovation was completed after three years of meticulous acoustic and architectural preservation. The central atrium now features triple-glazed acoustic skylights that filter out 99% of harmful ultraviolet radiation while flooding the sculpture garden with natural illumination. On your left is the 19th Century Impressionist salon, showcasing masterpieces by Monet, Renoir, and Degas. Please do not use a camera flash in this room, because strong light speeds up the oxidation of the pigments, and that damage cannot be reversed. On your right, you will find the Contemporary Interactive Media Room, where tactile sensory installations allow visually impaired visitors to experience 3D relief sculptures. Audio guides are available in nine languages from the information desk right next to the gift shop. If you get hungry, visit our cafe. All its milk, cheese and cakes come from certified organic farms in the local area. And finally, tell your friends that general admission is completely free every Friday evening. Enjoy your visit!"
    ]
   ],
   "qs": [
    {
     "q": "How long did the comprehensive gallery restoration project take?",
     "o": [
      "One year",
      "Five years",
      "Three years"
     ],
     "a": "Three years",
     "why": "Curator states: \"completed after three years of meticulous acoustic and architectural preservation\"."
    },
    {
     "q": "What primary preservation benefit is provided by the new triple-glazed skylights?",
     "o": [
      "Filtering out 99% of harmful UV rays while admitting natural light",
      "Generating solar electricity for the cafe",
      "Opening automatically during heavy rainfall"
     ],
     "a": "Filtering out 99% of harmful UV rays while admitting natural light",
     "why": "Curator notes: \"filter out 99% of harmful ultraviolet radiation while flooding the sculpture garden\"."
    },
    {
     "q": "How does the Contemporary Media Room cater to visually impaired visitors?",
     "o": [
      "Offering real-time sign language translators",
      "Providing tactile 3D relief sculptures and sensory installations",
      "Using scented atmospheric diffusers"
     ],
     "a": "Providing tactile 3D relief sculptures and sensory installations",
     "why": "Curator explains: \"tactile sensory installations allow visually impaired visitors to experience 3D relief sculptures\"."
    },
    {
     "q": "In how many languages are the digital handheld audio guides available?",
     "o": [
      "Nine",
      "Twelve",
      "Five"
     ],
     "a": "Nine",
     "why": "Curator states audio guides are available in nine languages."
    },
    {
     "q": "Where is the main visitor information desk situated?",
     "o": [
      "Directly inside the cafe",
      "Next to the gift shop",
      "On the upper mezzanine"
     ],
     "a": "Next to the gift shop",
     "why": "Curator states it is \"right next to the gift shop\"."
    },
    {
     "q": "Camera flash photography is banned in the Impressionist salon because it:",
     "o": [
      "Triggers infrared motion sensors",
      "Disturbs other patrons",
      "Accelerates irreversible pigment oxidation"
     ],
     "a": "Accelerates irreversible pigment oxidation",
     "why": "strong light speeds up the oxidation of the pigments"
    },
    {
     "q": "Which famous painter has original canvases in the salon?",
     "o": [
      "Leonardo da Vinci",
      "Monet and Renoir",
      "Picasso and Dali"
     ],
     "a": "Monet and Renoir",
     "why": "Curator cites Monet, Renoir, and Degas."
    },
    {
     "q": "The museum cafe sources all its dairy and bakery items from:",
     "o": [
      "Direct rooftop hydroponic gardens",
      "International catering suppliers",
      "Local certified organic farms"
     ],
     "a": "Local certified organic farms",
     "why": "certified organic farms in the local area"
    },
    {
     "q": "General admission is completely free of charge on which evening each week?",
     "o": [
      "Friday",
      "Thursday",
      "Tuesday"
     ],
     "a": "Friday",
     "why": "general admission is completely free every Friday evening"
    },
    {
     "q": "What historical architectural style does the restored Grand Wing exhibit?",
     "o": [
      "Brutalist",
      "Victorian",
      "Neoclassical"
     ],
     "a": "Victorian",
     "why": "a fine example of Victorian architecture"
    }
   ]
  },
  {
   "id": "l3-ocean-enzymes",
   "part": 3,
   "level": "C1",
   "title": "Ocean Plastic Biodegradation & Bacterial Enzymes",
   "about": "Ikki tadqiqotchi professor bilan okeandagi plastik haqida suhbatlashadi.",
   "limit": "To'g'ri javobni tanlang",
   "turns": [
    [
     "DR. HOWARD",
     "Good afternoon Liam, Chloe. Let's examine your research proposal on synthetic plastic degradation in benthic ocean sediments. Liam, what prompted you to focus on bacterial PETase enzymes?"
    ],
    [
     "LIAM",
     "Well, Dr. Howard, standard mechanical recycling loses polymer integrity after just two cycles. When we discovered the bacterium Ideonella sakaiensis in 2016, it demonstrated that engineered biological catalysts could break down polyethylene terephthalate into harmless organic monomers within hours, rather than centuries."
    ],
    [
     "CHLOE",
     "However, our main challenge during marine application is the ambient ocean temperature. Natural PETase operates optimally at 30 to 40 degrees Celsius, but benthic ocean temperatures average just 4 degrees Celsius."
    ],
    [
     "DR. HOWARD",
     "Exactly Chloe. How do you propose overcoming this thermodynamic barrier?"
    ],
    [
     "LIAM",
     "We are exploring dual-enzyme synergistic cocktails combining engineered cold-adapted esterases with thermophilic variants that have undergone computational rational mutagenesis."
    ],
    [
     "CHLOE",
     "In preliminary trials, mutating the residue position 233 from alanine to tryptophan enhanced catalytic efficiency at low temperatures by nearly 300 percent."
    ],
    [
     "DR. HOWARD",
     "That is a remarkable increase. But what about potential ecological toxicity to phytoplankton and benthic crustaceans?"
    ],
    [
     "CHLOE",
     "We conducted 72-hour bioassays on Daphnia magna and marine microalgae. The byproduct terephthalic acid showed negligible cellular cytotoxicity at concentrations up to 50 milligrams per liter."
    ],
    [
     "DR. HOWARD",
     "Good. Now let us review the methodology for your deep-sea simulation chamber. How will you replicate hydrothermal pressure?"
    ],
    [
     "LIAM",
     "We've acquired a titanium hyperbaric vessel capable of sustaining hydrostatic pressures up to 60 Megapascals, equivalent to a depth of six thousand meters."
    ],
    [
     "DR. HOWARD",
     "Excellent preparation. For next week, please finalize your spectrophotometric calibration curves and ensure your control samples exclude ultraviolet exposure."
    ]
   ],
   "qs": [
    {
     "q": "Why did Liam decide to investigate biological PETase enzymes rather than mechanical recycling?",
     "o": [
      "Mechanical recycling is banned in high-seas international waters",
      "Mechanical recycling loses polymer integrity after two cycles",
      "Biological enzymes are cheaper to manufacture in standard chemical plants"
     ],
     "a": "Mechanical recycling loses polymer integrity after two cycles",
     "why": "Liam points out: \"standard mechanical recycling loses polymer integrity after just two cycles\"."
    },
    {
     "q": "What is the primary thermodynamic obstacle when deploying enzymes in deep ocean benthic sediments?",
     "o": [
      "High dissolved oxygen concentrations accelerating oxidative decay",
      "Cold ambient water temperatures averaging around 4°C compared to enzyme optimums of 30-40°C",
      "Excessive salinity degrading tertiary protein folds"
     ],
     "a": "Cold ambient water temperatures averaging around 4°C compared to enzyme optimums of 30-40°C",
     "why": "Chloe explains: \"Natural PETase operates optimally at 30 to 40 degrees Celsius, but benthic ocean temperatures average just 4 degrees Celsius\"."
    },
    {
     "q": "How did the researchers boost catalytic efficiency at lower temperatures by nearly 300%?",
     "o": [
      "By mutating residue alanine 233 to tryptophan via rational computational design",
      "By adding heavy metal cofactors like zinc and copper",
      "By increasing substrate pressure to 100 atmospheres"
     ],
     "a": "By mutating residue alanine 233 to tryptophan via rational computational design",
     "why": "Chloe states: \"mutating the residue position 233 from alanine to tryptophan enhanced catalytic efficiency... by nearly 300 percent\"."
    },
    {
     "q": "What did the 72-hour toxicity bioassays on Daphnia magna reveal regarding terephthalic acid?",
     "o": [
      "Severe toxicity requiring immediate chemical neutralization",
      "Irreversible mutations in microalgae chloroplast DNA",
      "Negligible cellular cytotoxicity at concentrations up to 50 mg/L"
     ],
     "a": "Negligible cellular cytotoxicity at concentrations up to 50 mg/L",
     "why": "Chloe notes: \"The byproduct terephthalic acid showed negligible cellular cytotoxicity at concentrations up to 50 milligrams per liter\"."
    },
    {
     "q": "What material is the hyperbaric testing vessel constructed from?",
     "o": [
      "High-grade titanium capable of sustaining 60 MPa",
      "Carbon-fiber reinforced resin",
      "Borosilicate tempered quartz glass"
     ],
     "a": "High-grade titanium capable of sustaining 60 MPa",
     "why": "Liam confirms: \"We've acquired a titanium hyperbaric vessel capable of sustaining hydrostatic pressures up to 60 Megapascals\"."
    },
    {
     "q": "Dr. Howard instructs that the laboratory control samples must strictly exclude:",
     "o": [
      "Dissolved nitrogen",
      "Bacterial spores",
      "Ultraviolet exposure",
      "Ambient oxygen"
     ],
     "a": "Ultraviolet exposure",
     "why": "Dr. Howard advises: \"ensure your control samples exclude ultraviolet exposure\"."
    },
    {
     "q": "The year in which the plastic-degrading bacterium was first identified:",
     "o": [
      "2012",
      "2020",
      "2023",
      "2016"
     ],
     "a": "2016",
     "why": "Liam explicitly mentions 2016 as the discovery year."
    },
    {
     "q": "Simulated ocean depth represented by 60 Megapascals of hydrostatic pressure:",
     "o": [
      "2,000 meters",
      "4,000 meters",
      "6,000 meters",
      "10,000 meters"
     ],
     "a": "6,000 meters",
     "why": "Liam notes it is \"equivalent to a depth of six thousand meters\"."
    },
    {
     "q": "Primary harmless organic byproduct resulting from PET enzymatic breakdown:",
     "o": [
      "Nitric oxide",
      "Hydrochloric acid",
      "Terephthalic acid",
      "Acetic acid"
     ],
     "a": "Terephthalic acid",
     "why": "Chloe identifies the byproduct as terephthalic acid."
    },
    {
     "q": "Action item milestone assigned for the students' next meeting:",
     "o": [
      "Finalizing spectrophotometric calibration curves",
      "Field testing in the Mariana Trench",
      "Applying for patent licensing",
      "Publishing a draft in Nature Biotechnology"
     ],
     "a": "Finalizing spectrophotometric calibration curves",
     "why": "Dr. Howard directs them to \"finalize your spectrophotometric calibration curves\"."
    }
   ]
  },
  {
   "id": "l3-agro-voltaics",
   "part": 3,
   "level": "C1",
   "title": "Agro-voltaics & Dual-Use Solar Farm Feasibility",
   "about": "Muhandislik talabalari quyosh panellari ostidagi ekinlar haqida hisobot beradi.",
   "limit": "To'g'ri javobni tanlang",
   "turns": [
    [
     "AISHA",
     "Professor Lin, Tom and I have evaluated the agricultural yield data under elevated bifacial photovoltaic panels. The panels stand 4.2 meters above the ground, which is the minimum height for a tractor to pass underneath."
    ],
    [
     "TOM",
     "What surprised us most was the moisture retention. In arid zones, the shading cast by the elevated solar panels reduced soil water evaporation by nearly 35 percent."
    ],
    [
     "PROFESSOR LIN",
     "That is a substantial water conservation metric. How did cool-season leafy crops like spinach and lettuce respond to the diffused solar spectra?"
    ],
    [
     "AISHA",
     "Surprisingly, spinach yields increased by 18% compared to unshaded open-field controls, primarily because the panels shielded the plants from thermal heat stress during peak noon hours."
    ],
    [
     "TOM",
     "Furthermore, because crops transpire moisture beneath the panels, the localized ambient temperature dropped by 5 degrees Celsius, which actually boosted the photovoltaic efficiency of the solar cells by 3.2 percent!"
    ],
    [
     "PROFESSOR LIN",
     "A mutually beneficial symbiotic loop: crops cool the panels, and panels conserve water for the crops! But is it affordable?"
    ],
    [
     "TOM",
     "The main cost is the structural steel framing, much more than the batteries or the sensors."
    ],
    [
     "AISHA",
     "Even so, we expect a commercial farm to get its money back in six and a half years."
    ],
    [
     "PROFESSOR LIN",
     "Impressive. And where will you run the second stage of field tests?"
    ],
    [
     "AISHA",
     "In southern Spain, because the summers there are long and very dry."
    ]
   ],
   "qs": [
    {
     "q": "By what percentage did panel shading reduce soil water evaporation in arid conditions?",
     "o": [
      "15 percent",
      "35 percent",
      "50 percent"
     ],
     "a": "35 percent",
     "why": "Tom states: \"reduced soil water evaporation by nearly 35 percent\"."
    },
    {
     "q": "Why did spinach crop yields increase under the shaded solar arrays?",
     "o": [
      "Panels attracted pollinating honeybees",
      "Fertilizer absorption doubled under blue wavelengths",
      "Plants were shielded from thermal heat stress during peak noon hours"
     ],
     "a": "Plants were shielded from thermal heat stress during peak noon hours",
     "why": "Aisha notes: \"shielded the plants from thermal heat stress during peak noon hours\"."
    },
    {
     "q": "How did plant transpiration underneath the panels positively impact the solar cells?",
     "o": [
      "It lowered local ambient temperatures by 5°C, improving solar cell efficiency by 3.2%",
      "It prevented dust build-up completely",
      "It formed a reflective mist layer"
     ],
     "a": "It lowered local ambient temperatures by 5°C, improving solar cell efficiency by 3.2%",
     "why": "Tom states: \"ambient temperature dropped by 5 degrees... boosted photovoltaic efficiency by 3.2 percent\"."
    },
    {
     "q": "What panel technology was utilized in this agro-voltaic trial?",
     "o": [
      "Elevated bifacial photovoltaic arrays",
      "Monofacial silicon",
      "Thin-film perovskite sheets"
     ],
     "a": "Elevated bifacial photovoltaic arrays",
     "why": "Aisha mentions elevated bifacial photovoltaic panels."
    },
    {
     "q": "Professor Lin summarizes the mutual relationship as a:",
     "o": [
      "High-risk economic venture",
      "Temporary transition methodology",
      "Mutually beneficial symbiotic loop"
     ],
     "a": "Mutually beneficial symbiotic loop",
     "why": "Prof. Lin terms it a \"mutually beneficial symbiotic loop\"."
    },
    {
     "q": "Minimum vertical clearance required beneath panel structures for tractor passage:",
     "o": [
      "4.2 meters",
      "2.5 meters",
      "6.0 meters",
      "8.0 meters"
     ],
     "a": "4.2 meters",
     "why": "The panels stand 4.2 meters above the ground"
    },
    {
     "q": "Crop type showing greatest positive biomass response:",
     "o": [
      "Sugarcane",
      "Sunflowers",
      "Maize",
      "Spinach"
     ],
     "a": "Spinach",
     "why": "Spinach demonstrated an 18% yield improvement."
    },
    {
     "q": "Primary capital cost driver identified by the engineers:",
     "o": [
      "Sensor cabling",
      "Water drip pipes",
      "Battery storage cells",
      "Structural steel framing"
     ],
     "a": "Structural steel framing",
     "why": "The main cost is the structural steel framing"
    },
    {
     "q": "Forecasted investment payback timeline for commercial adoption:",
     "o": [
      "12 years",
      "20 years",
      "6.5 years",
      "3 years"
     ],
     "a": "6.5 years",
     "why": "get its money back in six and a half years"
    },
    {
     "q": "Target geographic region selected for second-stage field testing:",
     "o": [
      "Central Greece",
      "Western Australia",
      "Northern Scotland",
      "Southern Spain"
     ],
     "a": "Southern Spain",
     "why": "In southern Spain"
    }
   ]
  },
  {
   "id": "l4-sleep-neuroscience",
   "part": 4,
   "level": "C1",
   "title": "Sleep Architecture & Synaptic Memory Consolidation",
   "about": "Uyqu va xotira haqida ma'ruza.",
   "limit": "Ko'pi bilan ikki so'z yozing",
   "turns": [
    [
     "PROFESSOR ROSTOVA",
     "Welcome back colleagues. In today's cognitive neuroscience lecture, we are exploring the precise neurobiological mechanisms underpinning sleep-dependent memory consolidation. For decades, scientists viewed sleep as a passive state of physiological quiescence. However, modern electroencephalography has revealed that during non-REM Slow-Wave Sleep, the brain engages in an exquisitely orchestrated two-stage memory transfer. Initially, new episodic experiences are encoded temporarily in the hippocampus, which serves as a rapid-learning buffer with limited capacity. During deep slow-wave sleep, characterized by cortical delta waves below one Hertz, the hippocampus generates bursts of high-frequency electrical activity known as sharp-wave ripples. These ripples represent a compressed replay of the neural firing sequences that occurred during daytime learning, running up to twenty times faster than real-time waking experience. Simultaneously, thalamocortical spindles coordinate with slow oscillations to create a synchronized temporal window. This precise phase-locking facilitates the long-term transfer of information from the temporary hippocampal store into the permanent neocortex. Furthermore, according to the Synaptic Homeostasis Hypothesis, sleep performs a crucial downscaling function. During wakefulness, learning causes a net increase in synaptic strength across the brain. If left unchecked, this saturation would cause cognitive overload and catastrophic energy consumption. Slow-wave sleep selectively prunes weaker, insignificant synaptic connections while preserving and stabilizing vital memory traces. Recent clinical trials also demonstrate the therapeutic potential of Targeted Memory Reactivation, where subtle auditory cues or olfactory scents presented during slow oscillations can trigger targeted consolidation of specific foreign vocabulary or motor skills without waking the subject. In conclusion, far from being downtime, sleep is an active, vital architect of human cognition and intellectual adaptability."
    ]
   ],
   "qs": [
    {
     "q": "Historically, sleep was mischaracterized as a state of physiological ___",
     "ans": [
      "quiescence"
     ],
     "why": "Prof. Rostova notes: \"scientists viewed sleep as a passive state of physiological quiescence\"."
    },
    {
     "q": "The temporary storage buffer for newly acquired episodic experiences is the ___",
     "ans": [
      "hippocampus"
     ],
     "why": "Prof. Rostova confirms experiences are encoded temporarily in the hippocampus."
    },
    {
     "q": "High-frequency bursts of hippocampal activity during deep sleep are termed sharp-wave ___",
     "ans": [
      "ripples",
      "ripple waves"
     ],
     "why": "Prof. Rostova describes \"bursts of high-frequency electrical activity known as sharp-wave ripples\"."
    },
    {
     "q": "Replay of daytime neural sequences during slow oscillations occurs up to ___ faster than waking reality",
     "ans": [
      "twenty times",
      "20 times",
      "20x"
     ],
     "why": "Prof. Rostova states: \"running up to twenty times faster than real-time waking experience\"."
    },
    {
     "q": "Long-term memories are permanently consolidated and stored within the ___",
     "ans": [
      "neocortex",
      "permanent neocortex"
     ],
     "why": "Prof. Rostova states memories move into the permanent neocortex."
    },
    {
     "q": "Without sleep downscaling, excessive synaptic saturation would trigger cognitive ___",
     "ans": [
      "overload",
      "cognitive overload"
     ],
     "why": "Prof. Rostova notes: \"this saturation would cause cognitive overload\"."
    },
    {
     "q": "Slow-wave sleep selectively prunes weaker, insignificant synaptic ___",
     "ans": [
      "connections",
      "synaptic connections"
     ],
     "why": "Prof. Rostova explains it prunes weaker synaptic connections."
    },
    {
     "q": "Targeted Memory Reactivation can be triggered during sleep using subtle auditory cues or olfactory ___",
     "ans": [
      "scents"
     ],
     "why": "Prof. Rostova specifies: \"subtle auditory cues or olfactory scents presented during slow oscillations\"."
    },
    {
     "q": "Reactivation has proven effective for consolidating motor skills and foreign ___",
     "ans": [
      "vocabulary"
     ],
     "why": "Prof. Rostova highlights foreign vocabulary learning."
    },
    {
     "q": "Sleep functions as an active, vital architect of human ___",
     "ans": [
      "cognition"
     ],
     "why": "Prof. Rostova concludes: \"sleep is an active, vital architect of human cognition\"."
    }
   ]
  },
  {
   "id": "l4-silk-road",
   "part": 4,
   "level": "C1",
   "title": "The Maritime Silk Road & Indian Ocean Monsoon Navigation",
   "about": "Dengiz ipak yo'li haqida ma'ruza.",
   "limit": "Ko'pi bilan ikki so'z yozing",
   "turns": [
    [
     "LECTURER",
     "Today we turn our attention from overland caravan routes to the Maritime Silk Road. Dating back over two millennia, this oceanic network linked the South China Sea through the Strait of Malacca across the Arabian Sea to the Persian Gulf and Red Sea ports. Central to the viability of long-distance navigation were the predictable Indian Ocean monsoon winds. Nautical merchants mastered seasonal shifts: sailing southwest between November and March on the winter monsoon, and returning northeast during the summer monsoon months. Dhows and Chinese junks relied on triangular lateen sails and innovative watertight compartments to safeguard fragile commodities such as glazed celadon porcelain, raw silk bolts, and valuable spices like cloves and nutmeg. The port of Quanzhou in southeastern China flourished as an international cosmopolitan hub, home to diverse communities of Arab, Persian, Indian, and Italian merchants. Beyond material commodities, the Maritime Silk Road served as a profound conduit for the cross-pollination of astronomy, medical treatises, and nautical chartography."
    ]
   ],
   "qs": [
    {
     "q": "Oceanic navigation was critically reliant upon seasonal Indian Ocean ___",
     "ans": [
      "monsoon winds",
      "monsoons",
      "monsoon"
     ],
     "why": "Lecturer states: \"Central to the viability... were the predictable Indian Ocean monsoon winds\"."
    },
    {
     "q": "Merchant vessels sailed southwest during winter between November and ___",
     "ans": [
      "March"
     ],
     "why": "Lecturer says: \"sailing southwest between November and March\"."
    },
    {
     "q": "Ship hulls were equipped with protective watertight ___",
     "ans": [
      "compartments"
     ],
     "why": "Lecturer mentions \"innovative watertight compartments to safeguard fragile commodities\"."
    },
    {
     "q": "Fragile exported goods included raw silk bolts and glazed celadon ___",
     "ans": [
      "porcelain"
     ],
     "why": "Lecturer refers to \"glazed celadon porcelain\"."
    },
    {
     "q": "The southeastern Chinese cosmopolitan hub port was called: port of ___",
     "ans": [
      "Quanzhou"
     ],
     "why": "Lecturer notes: \"The port of Quanzhou in southeastern China flourished\"."
    },
    {
     "q": "High-value traded spices included nutmeg and ___",
     "ans": [
      "cloves"
     ],
     "why": "Lecturer cites \"valuable spices like cloves and nutmeg\"."
    },
    {
     "q": "The strategic choke point connecting the South China Sea to the Indian Ocean: Strait of ___",
     "ans": [
      "Malacca",
      "Melaka"
     ],
     "why": "Lecturer refers to \"through the Strait of Malacca\"."
    },
    {
     "q": "Vessels included traditional Arab dhows and Chinese ___",
     "ans": [
      "junks"
     ],
     "why": "Lecturer notes \"Dhows and Chinese junks\"."
    },
    {
     "q": "Intellectual exchange included astronomy, nautical charts, and medical ___",
     "ans": [
      "treatises"
     ],
     "why": "Lecturer lists \"astronomy, medical treatises, and nautical chartography\"."
    },
    {
     "q": "The Maritime Silk Road was a vital conduit for cultural ___",
     "ans": [
      "cross-pollination",
      "cross pollination"
     ],
     "why": "Lecturer concludes it was a conduit for \"cross-pollination\"."
    }
   ]
  }
 ],
 "writing": [
  {
   "id": "e-letter",
   "level": "A2",
   "kind": "Xat",
   "min": 10,
   "words": 50,
   "title": "An invitation to a friend",
   "prompt": "Write a short message to your friend Sam. Invite him to your birthday party. Say when and where it is, and what you are going to do there.",
   "plan": [
    [
     "Salom",
     "Hi Sam, How are you?"
    ],
    [
     "Taklif",
     "Qachon va qayerda ekanini yozing."
    ],
    [
     "Reja",
     "Nima qilmoqchisiz? \"We are going to...\" dan foydalaning."
    ],
    [
     "Xayrlashuv",
     "I hope you can come!"
    ]
   ],
   "vocab": [
    "birthday",
    "party",
    "at my house",
    "going to"
   ],
   "model": "Hi Sam,\n\nHow are you? It is my birthday next Saturday, and I am having a party at my house. It starts at five o'clock in the evening.\n\nWe are going to eat plov, listen to music and play games in the garden. My cousins are coming too, and they really want to meet you.\n\nPlease tell me if you can come. You don't need to bring anything!\n\nBest wishes,\nAziza"
  },
  {
   "id": "e-email",
   "level": "B1",
   "kind": "Rasmiy xat",
   "min": 20,
   "words": 100,
   "title": "A problem with an online order",
   "prompt": "You bought a pair of headphones online, but there is a problem with them. Write an email to the shop. Explain what you bought, describe the problem, and say what you would like the shop to do.",
   "plan": [
    [
     "Murojaat",
     "Dear Sir or Madam,"
    ],
    [
     "Sabab",
     "I am writing about... Nima, qachon sotib olganingizni yozing."
    ],
    [
     "Muammo",
     "Nima noto'g'ri ekanini aniq ayting."
    ],
    [
     "So'rov",
     "I would like... / Could you please...?"
    ]
   ],
   "vocab": [
    "I am writing about",
    "unfortunately",
    "refund",
    "could you please",
    "look forward to"
   ],
   "model": "Dear Sir or Madam,\n\nI am writing about a pair of headphones that I bought from your website on 3 May. The order number is 4815.\n\nThe headphones arrived on time, but unfortunately the left side does not work. I have tried them with my phone and with two different computers, and the problem is always the same. The box was also damaged when I received it.\n\nI would like to exchange them for a new pair. If this is not possible, I would prefer a full refund. Could you please tell me how to return the headphones and who will pay for the postage?\n\nI look forward to hearing from you.\n\nYours faithfully,\nJasur Karimov"
  },
  {
   "id": "e-city",
   "level": "B1",
   "kind": "Insho",
   "min": 25,
   "words": 120,
   "title": "City or village?",
   "prompt": "Some people prefer to live in a big city, while others prefer a small village. Which is better, in your opinion? Give reasons and examples.",
   "plan": [
    [
     "Kirish",
     "Mavzuni ayting va o'z fikringizni bildiring."
    ],
    [
     "1-sabab",
     "Birinchi sabab va misol."
    ],
    [
     "Boshqa tomon",
     "However, ... Boshqalar nima deydi?"
    ],
    [
     "Xulosa",
     "In conclusion, ..."
    ]
   ],
   "vocab": [
    "in my opinion",
    "first of all",
    "for example",
    "however",
    "in conclusion"
   ],
   "model": "Some people love the energy of a big city, but others would rather live in a quiet village. In my opinion, a village is a better place to live, especially for families.\n\nFirst of all, village life is healthier. The air is cleaner, there is less traffic, and people often grow their own vegetables. For example, my grandparents live in a small village near Khiva, and at seventy they still work in their garden every day.\n\nHowever, cities have important advantages too. It is easier to find a good job, and there are more hospitals and universities. This is why many young people move away after school.\n\nIn conclusion, although cities offer more opportunities, I believe that clean air and friendly neighbours make a village a happier place to live."
  },
  {
   "id": "t2-university-tuition",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Free Tertiary Education for All Citizens",
   "prompt": "Some people argue that tertiary education should be entirely free for all university students, funded completely by the state. To what extent do you agree or disagree with this statement?",
   "plan": [
    [
     "Introduction",
     "Paraphrase the prompt and state unequivocal agreement: Free tuition fosters meritocracy and national economic dividend."
    ],
    [
     "Body Paragraph 1",
     "Discuss democratizing opportunities and breaking intergenerational poverty cycles."
    ],
    [
     "Body Paragraph 2",
     "Explain long-term fiscal returns: high-skill jobs return greater progressive income taxes."
    ],
    [
     "Conclusion",
     "Reiterate that state-funded university education is an indispensable investment, not an expense."
    ]
   ],
   "vocab": [
    "tertiary education",
    "socio-economic mobility",
    "human capital accumulation",
    "fiscal returns"
   ],
   "model": "The proposition that tertiary education should be fully financed by governments without imposing tuition burdens on students has generated intense debate. I completely agree with this assertion, as eliminating financial barriers fosters genuine meritocracy and generates substantial long-term economic returns for society.\n\nPrimarily, free university tuition democratizes social mobility. When higher education requires exorbitant tuition fees, students from economically disadvantaged backgrounds are frequently deterred from pursuing professional careers in medicine, engineering, or law, irrespective of their innate intellectual capability. By eliminating these monetary constraints, universities can admit candidates purely on academic merit, thereby cultivating an equitable talent pool and eradicating intergenerational poverty cycles.\n\nFurthermore, state-funded higher education yields immense fiscal dividends through human capital accumulation. A highly educated workforce inherently drives technological innovation, attracts multinational investment, and elevates national productivity. Although subsidizing tertiary education requires significant initial budgetary expenditures, college graduates consistently secure higher-paying positions and subsequently return far greater sums to national treasuries through progressive income tax and commercial enterprise over their careers.\n\nIn conclusion, I firmly maintain that university education should be universally free of charge. Far from being a fiscal burden, funding tertiary education represents an indispensable investment that democratizes opportunity and secures sustainable national economic prosperity."
  },
  {
   "id": "t2-space-exploration",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Space Exploration Funding vs Terrestrial Needs",
   "prompt": "Governments should allocate billions of dollars towards exploring outer space rather than spending on basic problems on Earth like poverty, disease, and global warming. To what extent do you agree or disagree?",
   "plan": [
    [
     "Introduction",
     "Paraphrase prompt and state qualified disagreement: space investment produces secondary tech spin-offs, yet urgent terrestrial welfare takes priority."
    ],
    [
     "Body Paragraph 1",
     "Detail why immediate existential crises like poverty and famine demand urgent national funding."
    ],
    [
     "Body Paragraph 2",
     "Acknowledge scientific spin-offs (satellite weather forecasting, solar cells) but argue for a balanced budget."
    ],
    [
     "Conclusion",
     "Summarize that governments must prioritize Earth stability before extensive interstellar expansion."
    ]
   ],
   "vocab": [
    "interplanetary exploration",
    "existential dilemma",
    "terrestrial welfare",
    "technological spin-offs"
   ],
   "model": "In an era of rapid technological progress, the question of whether billions of taxpayer dollars should be directed towards interplanetary space research rather than alleviating urgent terrestrial problems has become fiercely contested. I largely disagree with prioritizing space exploration over foundational planetary issues, as human survival on Earth must take precedence over extraterrestrial ambitions.\n\nTo begin with, our planet faces immediate and severe existential crises that demand immediate fiscal intervention. Millions of individuals across both developing and developed nations continue to suffer from extreme poverty, preventable malnutrition, and inadequate access to clean potable water. Furthermore, accelerating climate breakdown threatens agricultural food security and coastal ecosystems. Diverting astronomical sums toward sending probes to Mars while hundreds of millions lack basic healthcare represents a severe moral misalignment in global governance priorities.\n\nNonetheless, it cannot be denied that space research yields consequential technological spin-offs that assist Earth. Advanced satellite constellations have revolutionized meteorological forecasting, GPS logistical tracking, and environmental monitoring of deforestation. Furthermore, materials science developed for spacecraft has enhanced terrestrial renewable energy equipment. However, these discoveries can be achieved through targeted Earth-focused research without spending monumental sums on distant interplanetary colonization.\n\nIn conclusion, while cosmic exploration satisfies human scientific curiosity, the immediate preservation of human dignity and ecological stability on Earth must remain the preeminent objective for public funding. Interstellar ambition should only be pursued once terrestrial emergencies are adequately resolved."
  },
  {
   "id": "t2-digital-nomads",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Complete Transition to Remote Digital Work",
   "prompt": "Within the next two decades, traditional physical offices will completely disappear, as all white-collar employment will be conducted remotely through digital platforms. To what extent do you agree or disagree?",
   "plan": [
    [
     "Introduction",
     "Paraphrase prompt and take a clear stance: Disagree that offices will vanish completely; hybrid models will dominate."
    ],
    [
     "Body Paragraph 1",
     "Explain why remote work is widespread (cost efficiency, flexible hours, no commuting)."
    ],
    [
     "Body Paragraph 2",
     "Explain the irreplaceable value of physical co-location for creative ideation, corporate culture, and security."
    ],
    [
     "Conclusion",
     "Reiterate that offices will be redesigned rather than extinguished."
    ]
   ],
   "vocab": [
    "white-collar workforce",
    "telecommuting saturation",
    "spontaneous collaboration",
    "hybrid equilibrium"
   ],
   "model": "The proliferation of high-speed telecommunications and collaborative software has precipitated widespread speculation regarding the complete extinction of physical corporate workplaces. Although remote employment has proven both viable and productive, I disagree with the projection that traditional offices will vanish entirely; rather, a resilient hybrid paradigm will endure.\n\nUndeniably, telecommuting offers undeniable logistical and economic dividends that will permanently reshape the modern corporate landscape. By enabling employees to work from home, companies have dramatically reduced commercial real estate overheads, while workers have eliminated stressful daily commutes, yielding superior work-life balance. For routine cognitive tasks such as software development, data analysis, and copywriting, physical proximity is no longer a prerequisite for high productivity.\n\nHowever, physical workspaces fulfill essential organizational functions that digital platforms cannot replicate. Spontaneous creative synergy, informal hallway brainstorming, and empathetic team building are inherently compromised over virtual videoconferencing. Furthermore, high-stakes industries such as international diplomacy, enterprise legal negotiation, and sensitive cybersecurity require secure physical enclaves to prevent digital espionage and preserve client confidentiality. Physical offices also serve as the cultural anchor of an institution, providing junior employees with hands-on mentorship.\n\nIn conclusion, while the conventional five-day office week has become an anachronism, physical workplaces will not become extinct. Instead, corporate offices will evolve into collaborative hubs for strategic planning and interpersonal connection within a prevailing hybrid framework."
  },
  {
   "id": "t2-ai-education",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Artificial Intelligence in Education",
   "prompt": "Some people believe that artificial intelligence will soon revolutionize education and render traditional classrooms obsolete. Others contend that human teachers remain indispensable for emotional and social growth. Discuss both views and give your own opinion.",
   "plan": [
    [
     "Introduction",
     "Paraphrase prompt, introduce both perspectives, and state your thesis: AI augments learning, but teachers remain irreplaceable."
    ],
    [
     "Body Paragraph 1",
     "Discuss benefits of AI: hyper-personalized learning trajectories, 24/7 diagnostic support, and scalability."
    ],
    [
     "Body Paragraph 2",
     "Argue why human mentorship, empathy, ethical arbitration, and social development cannot be automated."
    ],
    [
     "Conclusion",
     "Summarize both views and recommend harmonizing AI instructional tools with human educators."
    ]
   ],
   "vocab": [
    "pedagogical transformation",
    "cognitive prosthetic",
    "curriculum adaptation",
    "emotional intelligence"
   ],
   "model": "In contemporary society, artificial intelligence has emerged as a transformative catalyst across global educational systems. While some analysts assert that intelligent algorithms will inevitably render physical classrooms obsolete, others argue that human teachers remain fundamental to social and moral development. In my perspective, while digital technologies dramatically improve instructional efficiency, human educators provide irreplaceable mentorship that no machine can replicate.\n\nOn the one hand, proponents of automated learning emphasize unmatched precision and scalability. AI-powered platforms can diagnose individual learner deficits instantaneously, dynamically tailoring curricular materials to each student's cognitive pace. Consequently, students in remote or underprivileged communities can circumvent geographical disparities and master advanced academic competencies without paying exorbitant tuition fees.\n\nOn the other hand, traditional pedagogy cultivates essential interpersonal capabilities. Human teachers foster emotional resilience, ethical judgment, and collaborative empathy—qualities that automated models inherently lack. In classroom discourse, an algorithm may detect grammatical discordance, but it cannot inspire intellectual courage or arbitrate moral ambiguities.\n\nIn conclusion, although artificial intelligence will substantially modernize academic workflows, it should serve as an empowering supplement rather than an outright replacement for educators. Harmonizing computational scalability with empathetic human mentorship offers the ultimate blueprint for future learning."
  },
  {
   "id": "t2-stem-vs-humanities",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Specialized STEM Education vs Arts & Humanities",
   "prompt": "Some believe universities should focus exclusively on subjects that produce direct economic value like science, technology, and engineering. Others argue that arts, history, and philosophy are equally essential for a thriving society. Discuss both views and give your opinion.",
   "plan": [
    [
     "Introduction",
     "Introduce the debate between pragmatic technical training and holistic liberal arts. State your thesis."
    ],
    [
     "Body Paragraph 1",
     "Analyze the economic imperative of STEM: industrial competitiveness, medical innovation, and direct employment."
    ],
    [
     "Body Paragraph 2",
     "Examine the societal value of humanities: critical thinking, ethical frameworks, and cultural preservation."
    ],
    [
     "Conclusion",
     "Reiterate that a balanced synthesis of technical proficiency and humanistic discernment is vital."
    ]
   ],
   "vocab": [
    "technological supremacy",
    "humanistic inquiry",
    "utilitarian education",
    "ethical scaffolding"
   ],
   "model": "The debate over whether higher education should prioritize STEM fields that yield direct economic prosperity or preserve arts and humanities has gained heightened relevance in the modern knowledge economy. While technical disciplines undoubtedly drive industrial growth, I believe that humanistic inquiry remains indispensable for cultivating thoughtful, ethical societies.\n\nAdvocates of a strictly utilitarian educational curriculum point to immediate economic and technological demands. In an era dominated by artificial intelligence, green biotechnology, and aerospace engineering, graduates equipped with scientific and computational expertise directly bolster national competitiveness. Furthermore, STEM graduates frequently command higher initial starting salaries and experience lower unemployment rates, justifying state investment in high-tech university laboratories and research faculties.\n\nConversely, proponents of liberal arts emphasize that technological capability without ethical wisdom can be profoundly perilous. Disciplines such as philosophy, literature, and history cultivate critical thinking, rhetoric, and moral reasoning. They compel individuals to interrogate the societal ramifications of scientific breakthroughs, arbitrating questions surrounding genetic engineering or algorithmic bias. Furthermore, the creative arts enrich the human condition and preserve cultural heritage, preventing societies from degenerating into purely technocratic machines.\n\nIn conclusion, while science and technology furnish the tools for material progress, the humanities provide the ethical and intellectual direction to utilize those tools responsibly. Therefore, modern universities must foster an interdisciplinary balance rather than marginalizing either domain."
  },
  {
   "id": "t2-tourism-impact",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "International Tourism: Economic Blessing vs Ecological Curse",
   "prompt": "Some argue that international tourism brings vital economic prosperity and employment to developing regions. Others contend that it causes irreparable damage to local cultures and ecosystems. Discuss both views and give your opinion.",
   "plan": [
    [
     "Introduction",
     "Acknowledge the dual nature of tourism and state your position: benefits outweigh harm if strictly regulated."
    ],
    [
     "Body Paragraph 1",
     "Explore economic gains: foreign exchange inflow, hotel and transport employment, infrastructural upgrades."
    ],
    [
     "Body Paragraph 2",
     "Analyze ecological and cultural costs: carbon footprint, waste accumulation, cultural commodification."
    ],
    [
     "Conclusion",
     "Call for sustainable ecotourism frameworks that channel revenue directly into conservation."
    ]
   ],
   "vocab": [
    "foreign capital injection",
    "cultural commercialization",
    "ecological degradation",
    "sustainable ecotourism"
   ],
   "model": "The exponential expansion of the global travel industry has triggered intense controversy regarding its holistic impact on host communities. While some commentators argue that international tourism is an essential engine of economic rejuvenation, others warn that it precipitates irreversible environmental and cultural deterioration. In my view, while the environmental hazards are undeniable, tourism is predominantly advantageous when governed by stringent ecological safeguards.\n\nOn the one hand, international travel provides an immediate economic lifeline to developing regions. Foreign tourists inject substantial foreign exchange directly into local economies, stimulating sectors such as hospitality, culinary arts, handicrafts, and regional transit. In many island nations and rural enclaves devoid of manufacturing bases, tourism constitutes the primary source of employment and government revenue. Furthermore, the necessity of accommodating international travelers frequently compels municipal authorities to modernize roads, water treatment facilities, and regional airports, benefiting local populations permanently.\n\nOn the other hand, mass tourism can inflict catastrophic ecological and sociological tolls. The influx of seasonal visitors often generates unmanageable quantities of plastic waste, strains freshwater aquifers, and accelerates coastal degradation. Sociologically, traditional communities risk cultural commodification, where sacred rituals are transformed into superficial entertainment for foreign spectators. Additionally, the proliferation of vacation rentals can inflate local housing costs, pricing native residents out of their ancestral hometowns.\n\nIn conclusion, although unconstrained mass tourism undeniably degrades natural ecosystems and distorts local traditions, its immense capacity to alleviate poverty cannot be discounted. By transitioning toward regulated ecotourism frameworks that reinvest visitor fees into environmental preservation, nations can harness tourism sustainably."
  },
  {
   "id": "t2-remote-work",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Remote Work vs Traditional Office",
   "prompt": "In many countries, an increasing number of people are choosing to work remotely from home rather than in a physical workplace. Do the advantages of this trend outweigh the disadvantages?",
   "plan": [
    [
     "Introduction",
     "Introduce the telecommuting shift and state that advantages clearly outweigh disadvantages."
    ],
    [
     "Body Paragraph 1",
     "Examine drawbacks: social isolation, lack of spontaneous team cohesion, and blurred work-life boundaries."
    ],
    [
     "Body Paragraph 2",
     "Detail advantages: commute elimination, heightened schedule autonomy, corporate overhead reductions, and reduced vehicular emissions."
    ],
    [
     "Conclusion",
     "Reiterate that productivity and lifestyle benefits surpass logistical hurdles."
    ]
   ],
   "vocab": [
    "telecommuting infrastructure",
    "work-life equilibrium",
    "mitigating transit congestion",
    "corporate overheads"
   ],
   "model": "Over the past decade, rapid advancements in telecommunications have facilitated a worldwide shift toward remote employment. While telecommuting introduces notable hurdles regarding social isolation and team coherence, I strongly believe that the merits—specifically enhanced personal productivity and reduced urban congestion—substantially outweigh the drawbacks.\n\nAdmittedly, working exclusively from home carries distinct disadvantages. The absence of physical workplace interaction can diminish camaraderie, occasionally precipitating feelings of professional alienation. Furthermore, without strict separation between domestic and professional domains, some employees struggle with blurred boundaries, which may lead to occupational burnout.\n\nNevertheless, the advantages of telecommuting are profoundly transformative. Foremost among these is the eradication of daily commuting. By eliminating hours wasted in transit, professionals reclaim valuable time for physical wellness and familial engagement, which directly correlates with heightened job satisfaction. From an economic and environmental standpoint, remote work decreases corporate overhead expenses for office space while noticeably reducing vehicular greenhouse emissions in metropolitan centers.\n\nIn conclusion, despite logistical concerns surrounding employee isolation, the profound benefits of schedule autonomy, time preservation, and environmental relief affirm that remote employment is overwhelmingly advantageous for modern society."
  },
  {
   "id": "t2-cashless-society",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Cashless Society & Digital Payments",
   "prompt": "In many nations, paper banknotes and physical coins are being replaced entirely by digital and contactless payment systems. Do the advantages of a cashless society outweigh the disadvantages?",
   "plan": [
    [
     "Introduction",
     "Paraphrase the transition from cash to digital banking and state that advantages decisively outweigh risks."
    ],
    [
     "Body Paragraph 1",
     "Address risks: vulnerability to cybercrime, tech outages, and financial exclusion of older citizens."
    ],
    [
     "Body Paragraph 2",
     "Elaborate on advantages: convenience, transparency, curtailment of black market tax evasion, and transactional speed."
    ],
    [
     "Conclusion",
     "Summarize that digital financial infrastructure is superior when backed by cybersecurity and accessibility."
    ]
   ],
   "vocab": [
    "contactless transactions",
    "illicit shadow economy",
    "digital fiscal transparency",
    "cyber vulnerability"
   ],
   "model": "The rapid digitization of global financial infrastructure has accelerated the transition toward completely cashless economies, with physical currency increasingly superseded by contactless cards and mobile wallets. Despite legitimate concerns regarding cyber vulnerabilities and financial disenfranchisement, I am convinced that the benefits of convenience and fiscal transparency decisively surpass the drawbacks.\n\nOn the one hand, a cashless ecosystem introduces notable risks that cannot be overlooked. Complete reliance on digital banking leaves individuals vulnerable to cyber fraud, identity theft, and technical system crashes. In the event of prolonged electrical grid failures or severe network disruptions, commerce can grind to an abrupt halt. Furthermore, vulnerable segments of society, particularly impoverished individuals without formal banking access and the elderly who lack digital literacy, face marginalization in an exclusively digital marketplace.\n\nOn the other hand, the advantages of electronic transactions are comprehensive and indispensable for modern commerce. Foremost among these is unprecedented consumer convenience, as digital payments eliminate the need to carry physical currency and facilitate instantaneous cross-border transactions. More critically, digital financial trails dramatically curb the illicit shadow economy. Because every transaction produces a verifiable ledger entry, tax evasion, money laundering, and illegal contraband trading become infinitely harder to execute, significantly bolstering government revenue collections.\n\nIn conclusion, while governments must invest heavily in cybersecurity resilience and inclusive financial education to protect vulnerable demographics, the overwhelming advantages of operational efficiency, security against armed robbery, and systemic fiscal transparency prove that a cashless society is deeply advantageous."
  },
  {
   "id": "t2-fast-food-culture",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Global Fast Food Chains Replacing Local Cuisine",
   "prompt": "International fast-food franchises are proliferating across almost every country, replacing local restaurants and traditional cuisine. Do the advantages of this trend outweigh its disadvantages?",
   "plan": [
    [
     "Introduction",
     "Introduce fast food expansion and state that disadvantages heavily outweigh benefits."
    ],
    [
     "Body Paragraph 1",
     "Acknowledge benefits: affordability, speed, consistent hygiene, and youth employment."
    ],
    [
     "Body Paragraph 2",
     "Argue severe drawbacks: chronic cardiovascular diseases, obesity epidemics, and erosion of cultural culinary identity."
    ],
    [
     "Conclusion",
     "Conclude that health and cultural devastation surpass transient commercial convenience."
    ]
   ],
   "vocab": [
    "culinary homogenization",
    "dietary epidemics",
    "nutritional degradation",
    "multinational conglomerates"
   ],
   "model": "In recent decades, multinational fast-food corporations have established an omnipresent footprint across the globe, frequently supplanting family-owned diners and indigenous culinary traditions. While these establishments offer affordability and quick service, I firmly believe that the disadvantages—specifically severe public health crises and cultural homogenization—substantially outweigh the advantages.\n\nCertainly, the ascendancy of international fast-food chains delivers practical merits tailored to fast-paced modern urban lifestyles. In dense metropolitan centers, these franchises provide remarkably swift, standardized, and economical meals for busy students and professionals. Furthermore, multinational food brands introduce standardized sanitary regulations and supply chain efficiencies, while generating thousands of entry-level employment opportunities for young people and contributing substantial tax revenues to municipal budgets.\n\nNevertheless, the repercussions of this nutritional transition are profoundly deleterious. Medically, fast food is notoriously saturated with refined sugars, trans-fats, and excessive sodium. The displacement of nutritious, home-cooked regional diets by processed fast foods has directly precipitated worldwide epidemics of childhood obesity, type-2 diabetes, and cardiovascular diseases, placing immense financial strain on national healthcare infrastructures. Culturally, the demise of independent regional eateries erodes intangible cultural heritage, homogenizing diverse culinary customs into repetitive corporate menus.\n\nIn conclusion, despite the obvious convenience and commercial affordability provided by international fast-food conglomerates, the devastating public health consequences and irreversible loss of gastronomic heritage demonstrate that the disadvantages of this phenomenon decisively outweigh its benefits."
  },
  {
   "id": "t2-global-energy",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Rising Global Energy Consumption",
   "prompt": "Global energy consumption is rising at an unprecedented rate, placing significant pressure on environmental ecosystems. What are the primary causes of this phenomenon, and what measures can governments implement to tackle it?",
   "plan": [
    [
     "Introduction",
     "Introduce surging energy consumption, outline causes and policy remedies."
    ],
    [
     "Body Paragraph 1",
     "Identify key causes: industrial expansion, population growth, and high-tech consumer computing."
    ],
    [
     "Body Paragraph 2",
     "Propose effective government solutions: clean energy subsidies and carbon taxation."
    ],
    [
     "Conclusion",
     "Summarize the necessity of decoupling economic growth from ecological harm."
    ]
   ],
   "vocab": [
    "ecological degradation",
    "fossil fuel dependency",
    "renewable infrastructure",
    "carbon taxation"
   ],
   "model": "In recent decades, industrial expansion and demographic surges have driven global energy demands to unprecedented peaks, triggering severe environmental repercussions. This essay examines industrialization and consumerism as primary catalysts before proposing state subsidies for renewable infrastructure and stringent carbon policies as effective solutions.\n\nThe primary impetus behind escalating energy use is rapid economic development across emerging economies. As manufacturing hubs expand and urbanization accelerates, power grids must supply staggering quantities of electricity to maintain factories, logistical networks, and data centers. Moreover, modern lifestyles have become intrinsically energy-intensive, with household air conditioning and smart appliances consuming vast reserves of coal and natural gas.\n\nTo alleviate this crisis, national administrations must implement targeted interventions. First and foremost, governments should reallocate subsidies from fossil fuels directly into solar, wind, and hydroelectric generation. By reducing capital expenditure barriers, clean energy becomes commercially competitive. Additionally, authorities must enact rigorous energy-efficiency building codes and impose carbon taxation on heavy industrial polluters, compelling corporate conglomerates to invest in green technologies.\n\nIn conclusion, surging power consumption stems primarily from unrestrained industrialization and contemporary living standards. However, through aggressive clean energy subsidies and robust carbon regulation, policymakers can successfully decouple economic prosperity from ecological degradation."
  },
  {
   "id": "t2-youth-mental-health",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Adolescent Screen Addiction & Mental Wellbeing",
   "prompt": "A concerning number of teenagers and young adults are experiencing depression, anxiety, and social isolation linked to excessive screen time and social media use. What are the underlying causes of this problem, and what practical solutions can be adopted?",
   "plan": [
    [
     "Introduction",
     "Highlight the adolescent mental health crisis linked to digital devices and preview causes and remedies."
    ],
    [
     "Body Paragraph 1",
     "Analyze root causes: algorithmic dopamine loops, unrealistic beauty/lifestyle comparison, and cyberbullying."
    ],
    [
     "Body Paragraph 2",
     "Detail pragmatic solutions: digital literacy curricula, age verification, and parental screen quotas."
    ],
    [
     "Conclusion",
     "Reiterate that combining institutional regulation with domestic guidance can restore youth wellbeing."
    ]
   ],
   "vocab": [
    "algorithmic dopamine reinforcement",
    "compulsive screen consumption",
    "psychological resilience",
    "pedagogical interventions"
   ],
   "model": "Across the globe, an alarming proportion of adolescents are grappling with clinical depression, chronic anxiety, and social alienation—a crisis widely attributed to excessive immersion in digital screens and algorithmic social media. This essay will examine addictive interface design and superficial social comparison as primary root causes before proposing pedagogical interventions and parental regulatory frameworks as effective solutions.\n\nThe primary driver of youth psychological distress is the sophisticated architecture of modern digital platforms. Tech corporations engineer algorithmic feedback mechanisms—such as algorithmic notifications, endless scrolling, and dopamine-driven 'likes'—designed to foster compulsive device engagement. Consequently, teenagers frequently sacrifice restorative sleep and physical exercise to remain connected. Furthermore, continuous exposure to idealized, digitally altered depictions of peer lifestyles exacerbates feelings of inadequacy and low self-esteem, while unchecked cyberbullying inflicts profound emotional trauma.\n\nTo mitigate this burgeoning psychological epidemic, multi-tiered interventions are imperative. Educational institutions must incorporate comprehensive digital wellbeing modules into their mandatory curricula, instructing adolescents on algorithmic manipulation, critical media evaluation, and the cognitive hazards of excessive screen time. Concurrently, parents and guardians should establish domestic 'tech-free zones' and enforce nocturnal device curfews, ensuring that mobile phones are excluded from bedrooms to safeguard sleep hygiene. Furthermore, policymakers must mandate stringent age verification and hold social media platforms accountable for predatory engagement mechanics targeting minors.\n\nIn conclusion, adolescent mental deterioration stems fundamentally from addictive algorithmic design and unrealistic peer comparisons. Nevertheless, through proactive school-based digital literacy, domestic boundary enforcement, and statutory corporate regulation, society can protect the psychological equilibrium of future generations."
  },
  {
   "id": "t2-urban-traffic",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Metropolitan Traffic Congestion & Urban Sprawl",
   "prompt": "Severe traffic congestion in major metropolitan cities has become a critical crisis, causing air pollution and reducing economic productivity. What are the main factors causing this problem, and what effective measures can municipal authorities implement?",
   "plan": [
    [
     "Introduction",
     "Introduce metropolitan gridlock and outline causes (deficient transit, cheap private car reliance) and solutions."
    ],
    [
     "Body Paragraph 1",
     "Explain causes: inadequate mass transit infrastructure, rapid suburbanization, and automobile subsidies."
    ],
    [
     "Body Paragraph 2",
     "Provide concrete urban planning solutions: congestion pricing, bus rapid transit (BRT), and dedicated cycling corridors."
    ],
    [
     "Conclusion",
     "Summarize that modernizing public transportation is key to livable green cities."
    ]
   ],
   "vocab": [
    "vehicular gridlock",
    "suburban sprawl",
    "congestion pricing zones",
    "high-capacity transit"
   ],
   "model": "In virtually every major metropolis, vehicular gridlock has escalated into an acute socio-economic crisis, causing severe atmospheric contamination and diminishing workforce productivity. This essay will diagnose deficient public transit infrastructure and suburban sprawl as key contributors before recommending urban congestion pricing and mass transit expansion as transformative countermeasures.\n\nThe primary impetus behind paralyzing urban traffic is the inadequacy of public transportation networks paired with rapid suburban expansion. When subway systems and bus networks are overcrowded, unreliable, or geographically sparse, commuters are practically coerced into relying on private automobiles for daily travel. Furthermore, contemporary urban planning has historically prioritized expansive highway networks over pedestrian infrastructure, encouraging suburban sprawl where citizens reside miles away from commercial city centers, thereby generating monumental volumes of daily vehicular trips.\n\nTo resolve this chronic dilemma, municipal authorities must execute bold infrastructure and regulatory reforms. Foremost among these is the implementation of metropolitan congestion pricing zones, wherein private motorists are levied automated charges during peak hours to enter central districts. This fiscal disincentive successfully discourages discretionary driving, as demonstrated in London and Singapore. Crucially, the revenues generated from these tariffs should be earmarked directly to finance high-frequency Bus Rapid Transit (BRT) fleets, expand underground metro lines, and construct protected cycling superhighways, making clean public transit the fastest and most economical option.\n\nIn conclusion, metropolitan congestion is generated by urban sprawl and an over-reliance on private automobiles driven by inadequate mass transit alternatives. By introducing peak-hour congestion charges and massively funding electrified public transit, municipal governments can resolve urban paralysis and restore environmental health."
  },
  {
   "id": "t2-aging-population",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Demographic Aging and Society",
   "prompt": "In many developed nations, life expectancy is increasing rapidly. Why is this occurring? What socio-economic challenges does an ageing population pose for society?",
   "plan": [
    [
     "Introduction",
     "Acknowledge rising life expectancy and state the causes and challenges directly."
    ],
    [
     "Body Paragraph 1",
     "Address why: medical advancements, public sanitation, and nutritional awareness."
    ],
    [
     "Body Paragraph 2",
     "Address challenges: pension budget deficits, declining workforce tax base, and geriatric healthcare strain."
    ],
    [
     "Conclusion",
     "Summarize causes and call for structural pension and healthcare reforms."
    ]
   ],
   "vocab": [
    "demographic transition",
    "geriatric healthcare",
    "actuarial deficit",
    "pension sustainability"
   ],
   "model": "Across numerous developed countries, enhancements in modern healthcare have dramatically prolonged human life expectancy. This essay will examine medical innovation and improved living standards as the root causes of longevity, followed by an analysis of the consequent strains on pension budgets and healthcare infrastructure.\n\nThe principal driver of prolonged life expectancy is revolutionary progress in pharmaceuticals and preventive medicine. Widespread access to advanced diagnostics, cardiovascular treatments, and vaccines has mitigated illnesses that were once fatal. Concurrently, public health campaigns and improved sanitation have fostered greater societal awareness regarding dietary nutrition and active lifestyle choices, enabling citizens to maintain vitality into late adulthood.\n\nHowever, an aging populace poses formidable socio-economic challenges. Economically, a shrinking working-age demographic results in a diminished tax base alongside skyrocketing pension expenditures, placing severe fiscal strain on public reserves. Furthermore, the demand for specialized geriatric care and long-term nursing facilities frequently overwhelms national healthcare systems, generating critical staffing shortages in public hospitals.\n\nIn conclusion, increased longevity is the direct product of modern medical achievement and elevated sanitary conditions. Nevertheless, governments must urgently restructure statutory retirement ages and modernize healthcare funding to ensure long-term socio-economic stability."
  },
  {
   "id": "t2-material-wealth",
   "level": "C1",
   "kind": "Task 2",
   "min": 40,
   "words": 250,
   "title": "Material Wealth vs Personal Happiness",
   "prompt": "In modern consumerist societies, individuals possess far more material wealth and luxury goods than previous generations, yet many report feeling less happy. Why is this the case? What does genuine happiness require?",
   "plan": [
    [
     "Introduction",
     "Acknowledge the paradox of material affluence and reduced subjective wellbeing. Outline answers to both questions."
    ],
    [
     "Body Paragraph 1",
     "Address why: the hedonic treadmill, hyper-consumerist anxiety, and weakened community bonds."
    ],
    [
     "Body Paragraph 2",
     "Address what genuine happiness requires: meaningful social connections, purposeful work, and physical health."
    ],
    [
     "Conclusion",
     "Synthesize that enduring satisfaction stems from internal harmony and social bonds rather than material possessions."
    ]
   ],
   "vocab": [
    "hedonic treadmill",
    "material consumerism",
    "existential fulfillment",
    "social cohesion"
   ],
   "model": "In contemporary consumer societies, unprecedented material abundance and technological convenience coexist with soaring rates of chronic anxiety and perceived unhappiness. This essay will attribute this paradox to the phenomenon of the hedonic treadmill and social fragmentation, before arguing that authentic happiness is predicated upon meaningful human relationships and intrinsic life purpose.\n\nThe primary explanation for why heightened affluence fails to engender emotional contentment lies in the psychological mechanism known as the hedonic treadmill. Human beings rapidly adapt to acquired luxuries, converting yesterday's luxuries into today's baseline expectations. Consequently, the relentless pursuit of status symbols generates an insatiable cycle of consumerist desire. Moreover, modern capitalist society often prioritizes intense careerism over family life, leading to profound isolation, loneliness, and psychological burnout despite soaring bank balances.\n\nTrue happiness, conversely, necessitates non-material foundations that cannot be purchased. Psychologically, human wellbeing is fundamentally anchored in strong social connections, reciprocal familial love, and trusted friendships. In addition, individuals require a sense of intrinsic purpose—achieved through meaningful occupations, intellectual growth, and contribution to the wider community. Without fulfilling work and physical wellness, material opulence remains an empty veneer devoid of subjective peace.\n\nIn conclusion, widespread unhappiness amidst material affluence stems from the superficial nature of consumerism and relational alienation. Enduring human happiness requires nurturing genuine human connections, prioritizing mental wellness, and pursuing purposeful endeavors beyond the acquisition of material wealth."
  },
  {
   "id": "t1-renewable-energy-bar",
   "level": "B2",
   "kind": "Task 1",
   "min": 20,
   "words": 150,
   "title": "Renewable Energy Adoption across 4 Nations (2010–2025)",
   "prompt": "The bar chart illustrates the proportion of total electricity generated from renewable sources across four countries between 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
   "plan": [
    [
     "Introduction",
     "Paraphrase the prompt, chart title, and chronological time span."
    ],
    [
     "Overview",
     "Highlight the universal upward trend and identify the leading nations without numbers."
    ],
    [
     "Body Paragraph 1",
     "Detail the figures for Germany and Uzbekistan with percentage points."
    ],
    [
     "Body Paragraph 2",
     "Compare the trajectories for the United Kingdom and Japan."
    ]
   ],
   "vocab": [
    "upward trajectory",
    "marked acceleration",
    "predominant producer",
    "registered a leap"
   ],
   "model": "The bar chart compares the percentage of gross electrical power generated from renewable sources across Germany, Uzbekistan, the United Kingdom, and Japan between 2010 and 2025.\n\nOverall, it is immediately apparent that all four jurisdictions experienced significant upward trajectories over the fifteen-year period. Germany consistently generated the highest proportion throughout, while Uzbekistan recorded the most pronounced relative expansion.\n\nIn 2010, Germany initiated the period as the leader with 25% clean energy reliance, followed by the United Kingdom at 14% and Japan at 11%. By contrast, Uzbekistan held the lowest initial share at a modest 8%, predominantly driven by legacy hydroelectric facilities.\n\nBy 2025, Germany's renewable share had climbed substantially to 60%, reflecting a 35% net increase. Concurrently, Uzbekistan experienced an extraordinary rise to 50%, surpassing both the UK and Japan due to aggressive solar investments. Meanwhile, the UK and Japan reached 42% and 26% respectively, solidifying an international transition toward clean power.",
   "chart": {
    "k": "bar",
    "unit": "%",
    "series": [
     "2010",
     "2025"
    ],
    "rows": [
     [
      "Germany",
      25,
      60
     ],
     [
      "Uzbekistan",
      8,
      50
     ],
     [
      "United Kingdom",
      14,
      42
     ],
     [
      "Japan",
      11,
      26
     ]
    ]
   }
  },
  {
   "id": "t1-smartphone-line",
   "level": "B2",
   "kind": "Task 1",
   "min": 20,
   "words": 150,
   "title": "Global Smartphone Market Share Trends (2016–2024)",
   "prompt": "The line graph details the percentage of global market share captured by three leading smartphone manufacturers between 2016 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
   "plan": [
    [
     "Introduction",
     "Paraphrase the prompt describing the three brands and 8-year span."
    ],
    [
     "Overview",
     "Summarize the decline of Brand A versus the strong growth of Brands B and C."
    ],
    [
     "Body Paragraph 1",
     "Report the shifting dynamic between Brand A and Brand B."
    ],
    [
     "Body Paragraph 2",
     "Analyze Brand C rapid ascendancy and market closing margin."
    ]
   ],
   "vocab": [
    "fluctuated moderately",
    "steady ascent",
    "exponential surge",
    "overtaken by"
   ],
   "model": "The line graph illustrates changes in global market share among three major smartphone manufacturers over an eight-year period from 2016 to 2024.\n\nOverall, Brand B and Brand C exhibited positive growth over the timeframe, with Brand C experiencing the most rapid acceleration. Conversely, Brand A underwent a gradual decline, forfeiting its dominant market leadership.\n\nIn 2016, Brand A commanded the marketplace with a decisive 28% share, comfortably ahead of Brand B at 20%, while Brand C held a modest 6%. Over the following four years, Brand A fluctuated before dipping to 24% by 2020. Simultaneously, Brand B maintained a steady upward path, reaching parity with Brand A at 23% in 2022.\n\nBy 2024, Brand B had overtaken Brand A to secure the leading position at 25%, whereas Brand A concluded at 22%. Meanwhile, Brand C tripled its initial footprint, concluding at 18% and significantly narrowing the competitive margin.",
   "chart": {
    "k": "line",
    "unit": "%",
    "x": [
     "2016",
     "2018",
     "2020",
     "2022",
     "2024"
    ],
    "rows": [
     [
      "Brand A",
      28,
      26,
      24,
      23,
      22
     ],
     [
      "Brand B",
      20,
      21,
      22,
      23,
      25
     ],
     [
      "Brand C",
      6,
      8,
      11,
      15,
      18
     ]
    ]
   }
  },
  {
   "id": "t1-water-usage-pie",
   "level": "B2",
   "kind": "Task 1",
   "min": 20,
   "words": 150,
   "title": "Global Water Consumption by Sector in 2000 vs 2024",
   "prompt": "The bar chart compares the proportion of fresh water consumed by agriculture, industry, and domestic households globally in 2000 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
   "plan": [
    [
     "Introduction",
     "State what the two pie charts compare across sectors and years."
    ],
    [
     "Overview",
     "Note agriculture remained predominant while industrial and domestic rose."
    ],
    [
     "Body Paragraph 1",
     "Report agricultural shift from 70% to 58%."
    ],
    [
     "Body Paragraph 2",
     "Detail growth in industrial (27%) and domestic (15%) water usage."
    ]
   ],
   "vocab": [
    "lion’s share",
    "diminished substantially",
    "concomitant rise",
    "household consumption"
   ],
   "model": "The bar chart compares global freshwater usage allocated across agriculture, industry, and domestic residences between 2000 and 2024.\n\nOverall, agriculture accounted for the overwhelming majority of water expenditure in both benchmark years, despite exhibiting a moderate downward shift. Conversely, both industrial and domestic consumption underwent notable expansions over the twenty-four-year timeframe.\n\nIn 2000, the agricultural sector constituted the lion’s share of global water consumption at exactly 70%. By 2024, although it preserved its status as the predominant consumer, its relative proportion had decreased by 12 percentage points to 58%, primarily due to modern drip irrigation efficiencies.\n\nIn sharp contrast, industrial operations represented one-fifth (20%) of global water demand in 2000, before climbing to 27% by 2024. Similarly, domestic household consumption experienced steady growth from 10% to 15%, reflecting global demographic expansion and heightened urbanization standards.",
   "chart": {
    "k": "bar",
    "unit": "%",
    "series": [
     "2000",
     "2024"
    ],
    "rows": [
     [
      "Agriculture",
      70,
      58
     ],
     [
      "Industry",
      20,
      27
     ],
     [
      "Households",
      10,
      15
     ]
    ]
   }
  },
  {
   "id": "t1-coffee-production-process",
   "level": "B2",
   "kind": "Task 1",
   "min": 20,
   "words": 150,
   "title": "The Industrial Production of Roasted Coffee Beans",
   "prompt": "The diagram illustrates the sequential stages involved in the commercial production of roasted coffee beans from harvesting to export packaging. Summarise the information by selecting and reporting the main features.",
   "plan": [
    [
     "Introduction",
     "Introduce the diagram and state the initial and final stages."
    ],
    [
     "Overview",
     "Summarize the 6 distinct stages divided between field and factory."
    ],
    [
     "Body Paragraph 1",
     "Detail harvesting, wet depulping, and solar drying."
    ],
    [
     "Body Paragraph 2",
     "Describe industrial hulling, high-heat roasting, and vacuum packaging."
    ]
   ],
   "vocab": [
    "sequential procedure",
    "manually harvested",
    "thermal roasting",
    "vacuum-sealed"
   ],
   "model": "The flow chart illustrates the sequential stages required to produce roasted coffee beans commercially, progressing from agricultural harvesting to export-ready packaging.\n\nOverall, the manufacturing process encompasses six distinct phases, which can be broadly bifurcated into initial biological preparation and subsequent industrial processing.\n\nThe procedure commences with the manual collection of mature red coffee cherries from highland shrubs. Once gathered, the fruits undergo intensive washing and mechanical depulping to remove outer skins and extract the enclosed green seeds. These extracted seeds are subsequently spread across elevated mesh patios to dry under natural sunlight for approximately fourteen days until moisture levels decline to safe storage thresholds.\n\nIn the second half of the cycle, the dried beans pass through industrial hulling machines to strip away parchment husks. The sorted raw beans are then conveyed into high-temperature drum roasters operating at 220°C, a process that imparts their characteristic dark color and aromatic oils. Finally, the freshly roasted beans are cooled and vacuum-sealed into airtight burlap sacks, ready for international distribution.",
   "chart": {
    "k": "steps",
    "rows": [
     "Harvesting ripe cherries",
     "Washing and depulping",
     "Sun drying on patios (14 days)",
     "Mechanical hulling",
     "Roasting at 220°C",
     "Airtight vacuum packaging"
    ]
   }
  },
  {
   "id": "t1-town-center-map",
   "level": "B2",
   "kind": "Task 1",
   "min": 20,
   "words": 150,
   "title": "Redevelopment of Greenfield Town Center (1995 vs 2025)",
   "prompt": "The table details the architectural transformations and infrastructure alterations undertaken in the town center of Greenfield between 1995 and 2025. Summarise the information by selecting and reporting the main features.",
   "plan": [
    [
     "Introduction",
     "State what the two cartographic layouts depict between 1995 and 2025."
    ],
    [
     "Overview",
     "Note the radical shift from an industrial vehicular district to a pedestrianized civic center."
    ],
    [
     "Body Paragraph 1",
     "Detail northern factory removal and central pedestrian boulevard."
    ],
    [
     "Body Paragraph 2",
     "Describe eastern commercial modernization and southern transit connections."
    ]
   ],
   "vocab": [
    "demolished and supplanted",
    "pedestrianized thoroughfare",
    "extensive modernization",
    "subterranean transit hub"
   ],
   "model": "The table illustrates the urban redevelopment and structural modifications executed in the central district of Greenfield from 1995 to 2025.\n\nOverall, the town center underwent a comprehensive transformation from a vehicle-dominated, semi-industrial zone into a modern, pedestrian-oriented commercial and civic quarter. The most salient adjustments include the total elimination of manufacturing facilities and the pedestrianization of central roadways.\n\nIn 1995, the northern territory was dominated by a large manufacturing factory adjacent to an open industrial warehouse. By 2025, these industrial structures had been completely demolished and supplanted by an expansive public civic park featuring recreational gardens and artificial ponds. Directly to the south, the vehicular thoroughfare with its circular roundabout was completely pedestrianized, barring private automobiles and introducing designated bicycle corridors.\n\nIn the eastern sector, the traditional single-storey open-air market was dismantled to make way for a modern, multi-tier commercial shopping complex equipped with multi-level parking. Finally, the southern perimeter witnessed major transit upgrades: a new dual-lane bypass was constructed to divert through-traffic around the center, alongside a newly inaugurated subterranean metro station, providing seamless regional connectivity.",
   "chart": {
    "k": "table",
    "head": [
     "Zone",
     "1995",
     "2025"
    ],
    "rows": [
     [
      "North",
      "Factory and warehouse",
      "Civic park"
     ],
     [
      "Centre",
      "Main road with a roundabout",
      "Pedestrian street with bicycle lanes"
     ],
     [
      "East",
      "Single-storey market",
      "Multi-level shopping mall"
     ],
     [
      "South",
      "No fast transport link",
      "Bypass and metro station"
     ]
    ]
   }
  }
 ]
};
