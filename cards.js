// Add new cards here. Each card needs a 'book' field.
// Optional "image": "images/example.jpg". Add a photo only when it clearly helps a concrete word;
// leave abstract words and phrases text-only. Omit the field, or leave it empty, for no image.
const CARDS = [
 {
  "book": "A Short Stay in Hell",
  "word": "sported",
  "pos": "verb",
  "meaning": "to have or wear something on show, usually something striking",
  "quote": "His large goat legs sported coarse, thick hair, giving him a satyr-like aspect.",
  "example": "He sported a moustache he clearly thought was a personality.",
  "page": "p. 5",
  "collocations": [
   "sport a beard / moustache",
   "sport a tattoo",
   "sport a scar",
   "sport a (new) look"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "brooked",
  "pos": "verb",
  "meaning": "tolerated or allowed; almost always negative (brooks no argument)",
  "quote": "…an actuality that brooked no argument.",
  "example": "Her tone brooked no argument, so we got in the car.",
  "page": "p. 41",
  "collocations": [
   "brook no argument",
   "brook no dissent",
   "brook no delay",
   "brook no opposition"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "sloshing",
  "pos": "verb / adj.",
  "meaning": "liquid splashing around; “sloshing drunk” = very drunk",
  "quote": "I'd entertained a fear they would still be sloshing drunk.",
  "example": "By ten, Uncle Ray was sloshing drunk and explaining the tides to a lamp.",
  "page": "p. 45",
  "collocations": [
   "sloshing drunk",
   "water sloshing around",
   "slosh through puddles",
   "slosh coffee"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "modicum",
  "pos": "noun",
  "meaning": "a small amount of something good (a modicum of)",
  "quote": "It does bring a modicum of hope.",
  "example": "If he'd had a modicum of shame, he'd have left the cake alone.",
  "page": "p. 58",
  "collocations": [
   "a modicum of truth",
   "a modicum of decency",
   "a modicum of success",
   "a modicum of respect"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "spearheaded",
  "pos": "verb",
  "meaning": "led or drove an effort from the front",
  "quote": "Dr. Cummings spearheaded the whole thing.",
  "example": "Linda spearheaded the campaign to ban fish in the office microwave.",
  "page": "p. 60",
  "collocations": [
   "spearhead a campaign",
   "spearhead an effort",
   "spearhead a project",
   "spearhead reform"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "charge",
  "pos": "noun",
  "meaning": "a duty or mission you've been given",
  "quote": "But we had our charge, and on and on we walked.",
  "example": "Her charge was simple: keep the twins alive until Sunday.",
  "page": "p. 61",
  "collocations": [
   "be in charge of",
   "take charge",
   "in someone's charge",
   "charged with a task"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "off our rocker",
  "pos": "idiom",
  "meaning": "crazy, or acting crazy (informal)",
  "quote": "…thought we were off our rocker.",
  "example": "You'd have to be off your rocker to swim there in July.",
  "page": "p. 61",
  "collocations": [
   "go off your rocker",
   "be off your rocker",
   "completely off his rocker"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "fawning",
  "pos": "verb",
  "meaning": "flattering or fussing over someone too much",
  "quote": "…with all of us fawning over him.",
  "example": "The waiters fawned over the senator and ignored the rest of us.",
  "page": "p. 61",
  "collocations": [
   "fawn over someone",
   "fawning praise",
   "fawning admirers",
   "fawning coverage"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "tithing",
  "pos": "noun",
  "meaning": "giving a fixed share of income, traditionally a tenth, to a church",
  "quote": "I paid my tithing.",
  "example": "He tithed ten percent of every paycheck to his ex-wife's lawyer.",
  "page": "p. 64",
  "collocations": [
   "pay tithing",
   "pay a tithe",
   "tithe ten percent",
   "tithe to the church"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "droned on",
  "pos": "phrasal verb",
  "meaning": "kept talking at length in a dull, flat way",
  "quote": "He droned on, but behind him the two guards… left for a moment.",
  "example": "The pastor droned on about gutters while the casserole went cold.",
  "page": "p. 75",
  "collocations": [
   "drone on about",
   "drone on and on",
   "drone on for hours",
   "a monotonous drone"
  ]
 },
 {
  "book": "A Short Stay in Hell",
  "word": "slake",
  "pos": "verb",
  "meaning": "to satisfy a thirst or strong craving",
  "quote": "…the water did not seem to slake my thirst.",
  "example": "No amount of applause could slake his need to be liked.",
  "page": "",
  "collocations": [
   "slake your thirst",
   "slake a craving",
   "slake your curiosity",
   "slake a desire"
  ]
 },
 {
  "book": "Annihilation",
  "word": "gnarled",
  "pos": "adj.",
  "meaning": "twisted, knotted, and rough, usually from age or harsh weather",
  "quote": "…the reeds and wind-gnarled trees of the marsh flats.",
  "example": "His gnarled hands could still string a bow.",
  "page": "p. 3",
  "image": "images/gnarled.jpg",
  "collocations": [
   "gnarled trees",
   "gnarled roots",
   "gnarled hands / fingers",
   "wind-gnarled"
  ]
 },
 {
  "book": "Annihilation",
  "word": "bogs",
  "pos": "noun",
  "meaning": "wet, spongy ground, often peat-rich; a soft wetland you can sink into",
  "quote": "Bogs and streams hid huge aquatic reptiles…",
  "example": "We skirted the bogs rather than risk sinking to the knee.",
  "page": "p. 5",
  "image": "images/bogs.jpg",
  "collocations": [
   "peat bogs",
   "sink into a bog",
   "boggy ground",
   "across the bogs"
  ]
 },
 {
  "book": "Annihilation",
  "word": "loam",
  "pos": "noun",
  "meaning": "rich, soft soil; fertile earth, here layered with pine needles",
  "quote": "…now mere ornament for layers of pine-needle loam.",
  "example": "The shovel sank easily into the dark loam.",
  "page": "p. 5",
  "image": "images/loam.jpg",
  "collocations": [
   "pine-needle loam",
   "rich loam",
   "layers of loam",
   "clay loam"
  ]
 },
 {
  "book": "Annihilation",
  "word": "gauge",
  "pos": "verb",
  "meaning": "to judge or estimate something, often by feel or incomplete clues",
  "quote": "The wind off the sea and the odd interior stillness dulled our ability to gauge direction…",
  "example": "From his silence she tried to gauge how angry he still was.",
  "page": "p. 5",
  "collocations": [
   "gauge direction",
   "gauge someone's reaction",
   "hard to gauge",
   "gauge the distance"
  ]
 },
 {
  "book": "Annihilation",
  "word": "a prickle of",
  "pos": "noun phrase",
  "meaning": "a sudden small rush of a feeling (fear, unease, excitement), like a sting under the skin",
  "quote": "…the implications of this raised a prickle of alarm…",
  "example": "A prickle of unease ran up her neck when the door clicked shut.",
  "page": "p. 9",
  "collocations": [
   "a prickle of alarm",
   "a prickle of fear",
   "a prickle of unease",
   "a prickle of excitement"
  ]
 },
 {
  "book": "Annihilation",
  "word": "strewn",
  "pos": "verb / adj.",
  "meaning": "scattered untidily over a surface",
  "quote": "We were on a dirt trail strewn with pebbles, dead leaves, and pine needles…",
  "example": "The floor was strewn with open books and empty cups.",
  "page": "p. 11",
  "image": "images/strewn.jpg",
  "collocations": [
   "strewn with",
   "strewn across",
   "strewn about",
   "litter-strewn"
  ]
 },
 {
  "book": "Annihilation",
  "word": "scaly",
  "pos": "adj.",
  "meaning": "covered with or resembling scales; flaky and overlapping",
  "quote": "The tall pines, with their scaly ridges of bark, rose on both sides…",
  "example": "The lizard's scaly hide caught the sun.",
  "page": "p. 11",
  "image": "images/scaly.jpg",
  "collocations": [
   "scaly skin",
   "scaly bark",
   "scaly ridges",
   "scaly surface"
  ]
 },
 {
  "book": "Annihilation",
  "word": "ridges",
  "pos": "noun",
  "meaning": "raised lines or strips along a surface",
  "quote": "The tall pines, with their scaly ridges of bark, rose on both sides…",
  "example": "Ridges of mud dried hard along the path.",
  "page": "p. 11",
  "collocations": [
   "ridges of bark",
   "mountain ridges",
   "ridges along",
   "raised ridges"
  ]
 },
 {
  "book": "Annihilation",
  "word": "bark",
  "pos": "noun",
  "meaning": "the tough outer covering of a tree trunk or branch",
  "quote": "The tall pines, with their scaly ridges of bark, rose on both sides…",
  "example": "Moss clung to the damp bark.",
  "page": "p. 11",
  "image": "images/bark.jpg",
  "collocations": [
   "tree bark",
   "ridges of bark",
   "peel the bark",
   "rough bark"
  ]
 },
 {
  "book": "Annihilation",
  "word": "buffeted",
  "pos": "verb",
  "meaning": "struck or knocked about repeatedly by wind, waves, or force",
  "quote": "The air was so fresh it buffeted the lungs and we strained to breathe…",
  "example": "The little boat was buffeted by the swell all night.",
  "page": "p. 11",
  "collocations": [
   "buffeted by the wind",
   "buffeted by waves",
   "buffet the lungs",
   "buffeted about"
  ]
 },
 {
  "book": "Annihilation",
  "word": "fizzing",
  "pos": "verb / adj.",
  "meaning": "giving off a soft hissing or sparkling quality, as if charged with energy",
  "quote": "Just a sudden impression of a fizzing block of light, fast fading.",
  "example": "A fizzing light hung over the marsh, then snuffed out.",
  "page": "p. 11",
  "collocations": [
   "fizzing light",
   "fizzing with energy",
   "fizzing sound",
   "fizzing out"
  ]
 },
 {
  "book": "Annihilation",
  "word": "doused",
  "pos": "verb",
  "meaning": "put out a fire by soaking or smothering it; also to soak thoroughly",
  "quote": "The morning after we discovered the tower we rose early, ate our breakfast, and doused our fire.",
  "example": "She doused the campfire before they left the clearing.",
  "page": "p. 17",
  "image": "images/doused.jpg",
  "collocations": [
   "douse a fire",
   "douse the flames",
   "douse with water",
   "doused in"
  ]
 },
 {
  "book": "Annihilation",
  "word": "brackishness",
  "pos": "noun",
  "meaning": "a slightly salty, stale quality of air or water; the feel of a place that is neither fresh nor fully salt",
  "quote": "…into the cool brackishness of that place…",
  "example": "A cool brackishness rose from the stairwell.",
  "page": "",
  "image": "images/brackishness.jpg",
  "collocations": [
   "cool brackishness",
   "brackish water",
   "brackish air",
   "taste of brackishness"
  ]
 },
 {
  "book": "Annihilation",
  "word": "train on",
  "pos": "phrasal verb",
  "meaning": "to aim or point a light, camera, or weapon at something",
  "quote": "“Look!” the surveyor said, training her flashlight down into the archway.",
  "example": "He trained the flashlight on the lock.",
  "page": "",
  "collocations": [
   "train a light on",
   "train a flashlight on",
   "train a gun on",
   "training down into"
  ]
 },
 {
  "book": "Annihilation",
  "word": "parse",
  "pos": "verb",
  "meaning": "to break something down into parts so you can understand it, especially language or meaning",
  "quote": "I was still trying to parse the lingual meaning…",
  "example": "She paused, trying to parse what he meant by that.",
  "page": "",
  "collocations": [
   "parse the meaning",
   "parse a sentence",
   "hard to parse",
   "parse what someone said"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "shrink back",
  "pos": "phrasal verb",
  "meaning": "to pull your body away quickly and instinctively, out of fear, disgust or shyness",
  "quote": "When the stranger stepped into the lamplight, she shrank back against the doorframe, one hand still tight on the latch.",
  "example": "Instead of: She was afraid of the stranger at the door.",
  "page": "",
  "collocations": [
   "shrink back from",
   "shrink back against",
   "not shrink back from the truth"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "set one's teeth on edge",
  "pos": "idiom",
  "meaning": "to grate on someone's nerves, causing a sharp, almost physical irritation",
  "quote": "Every morning the neighbour's laugh rang out over the hedge, high and brittle as a fork dragged across porcelain, and it set Margaret's teeth on edge.",
  "example": "Instead of: Margaret found her new neighbour deeply irritating.",
  "page": "",
  "collocations": [
   "a sound sets your teeth on edge",
   "a voice that sets your teeth on edge"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "drink in",
  "pos": "phrasal verb",
  "meaning": "to take something in eagerly and deeply through the senses",
  "quote": "She stood at the edge of the terrace, palms flat on the warm stone, and drank in the bay.",
  "example": "Instead of: She was moved by the view and wanted to remember it.",
  "page": "",
  "collocations": [
   "drink in the view",
   "drink in the scene",
   "drink in every word"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "bite one's lip",
  "pos": "idiom",
  "meaning": "to hold back words, laughter or tears, so the restraint shows on the body",
  "quote": "She bit her lip until she tasted copper, and let him finish his sentence.",
  "example": "Instead of: She wanted to argue but decided to stay silent.",
  "page": "",
  "collocations": [
   "bite your lip to keep from laughing",
   "bite back a reply"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "hang on someone's every word",
  "pos": "idiom",
  "meaning": "to listen with rapt, almost breathless attention",
  "quote": "The old professor paused to polish his spectacles, and forty students hung on his every word, pens frozen above their notebooks.",
  "example": "Instead of: The students were very interested in what he said.",
  "page": "",
  "collocations": [
   "hang on his every word",
   "hang on her every word"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "prick up one's ears",
  "pos": "idiom",
  "meaning": "to start listening closely all of a sudden",
  "quote": "At the sound of her own name drifting across the crowded room, Leo pricked up his ears and lost the thread of his conversation.",
  "example": "Instead of: Leo got interested when he heard his name.",
  "page": "",
  "collocations": [
   "prick up your ears at",
   "ears pricked up"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "square one's shoulders",
  "pos": "idiom",
  "meaning": "to straighten up and set the shoulders firm, gathering resolve before something hard",
  "quote": "She squared her shoulders and walked into the meeting.",
  "example": "Instead of: She felt determined as she walked into the meeting.",
  "page": "",
  "collocations": [
   "square your shoulders and",
   "squared his shoulders against"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "draw oneself up",
  "pos": "phrasal verb",
  "meaning": "to straighten into a stiff, dignified posture, often before speaking or confronting someone",
  "quote": "He drew himself up and answered in a calm, measured voice.",
  "example": "Instead of: He answered with dignity when they mocked his idea.",
  "page": "",
  "collocations": [
   "draw oneself up to full height"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "wring one's hands",
  "pos": "idiom",
  "meaning": "to twist and squeeze one's hands in anxiety; figuratively, to fret without acting",
  "quote": "Marguerite stood at the window, wringing her hands until the knuckles blanched.",
  "example": "Instead of: Marguerite was terribly worried about her son.",
  "page": "",
  "collocations": [
   "wring one's hands over",
   "hand-wringing"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "look askance",
  "pos": "phrasal verb",
  "meaning": "to glance sideways with doubt, suspicion or quiet disapproval",
  "quote": "He looked askance at the paper she slid across the table.",
  "example": "Instead of: He disapproved of her suggestion at once.",
  "page": "",
  "collocations": [
   "look askance at",
   "eye someone askance"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "hang one's head",
  "pos": "idiom",
  "meaning": "to let the head drop out of shame, guilt or defeat",
  "quote": "Tomás hung his head as she counted the empty envelope twice.",
  "example": "Instead of: Tomás felt ashamed after losing his sister's savings.",
  "page": "",
  "collocations": [
   "hang your head in shame"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "break out in a cold sweat",
  "pos": "idiom",
  "meaning": "to suddenly sweat, cold and clammy, from fear or dread",
  "quote": "At the first creak on the stairs, Marta broke out in a cold sweat.",
  "example": "Instead of: Marta was terrified when she heard footsteps.",
  "page": "",
  "collocations": [
   "break out in a cold sweat at the thought of"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "drum one's fingers",
  "pos": "idiom",
  "meaning": "to tap the fingertips over and over, out of impatience, boredom or nerves",
  "quote": "Marguerite drummed her fingers on the walnut table, a soft gallop that quickened with every clause.",
  "example": "Instead of: Marguerite was growing impatient.",
  "page": "",
  "collocations": [
   "drum one's fingers on the table",
   "drum on the steering wheel"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "steal a glance",
  "pos": "idiom",
  "meaning": "to look quickly and secretly, hoping nobody notices",
  "quote": "All through dinner, Clara stole glances at her sister's fiancé over the rim of her wineglass.",
  "example": "Instead of: Clara was in love with her sister's fiancé.",
  "page": "",
  "collocations": [
   "steal a glance at",
   "steal a look"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "the hairs on the back of one's neck stand up",
  "pos": "idiom",
  "meaning": "a prickling sense of dread or alertness, felt before you know why",
  "quote": "Marguerite stepped into the empty chapel, and the hairs on the back of her neck stood up as the door sighed shut behind her.",
  "example": "Instead of: Marguerite felt afraid when she entered the empty chapel.",
  "page": "",
  "collocations": [
   "make the hairs on your neck stand up",
   "the hairs on my arms stood up"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "a lump in one's throat",
  "pos": "idiom",
  "meaning": "a tight feeling in the throat from strong emotion, just before tears",
  "quote": "When her father pressed the bundle of yellowed letters into her palm, Marta felt a lump rise in her throat.",
  "example": "Instead of: Marta was deeply moved when her father handed her the old letters.",
  "page": "",
  "collocations": [
   "a lump rose in her throat",
   "swallow the lump in one's throat"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "knit one's brows",
  "pos": "idiom",
  "meaning": "to draw the eyebrows together in concentration, puzzlement, or quiet displeasure",
  "quote": "Elena knit her brows over the ledger, tracing the same column of figures a third time with the tip of her pen.",
  "example": "Instead of: Elena was confused by the numbers in the ledger.",
  "page": "",
  "collocations": [
   "knit her brows in concentration",
   "with knitted brows"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "shuffle one's feet",
  "pos": "idiom",
  "meaning": "to shift one's feet restlessly from awkwardness, embarrassment, or reluctance",
  "quote": "Tomás shuffled his feet on the worn doormat, turning his cap round and round in his hands before he finally knocked.",
  "example": "Instead of: Tomás was nervous about apologizing to his neighbor.",
  "page": "",
  "collocations": [
   "shuffle his feet awkwardly",
   "stand shuffling one's feet"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "grit one's teeth",
  "pos": "idiom",
  "meaning": "to clench the jaw and press on through pain, anger, or an ordeal by sheer will",
  "quote": "Inês gritted her teeth as the iodine met the cut, her knuckles whitening around the edge of the kitchen table.",
  "example": "Instead of: Inês was in pain but tried to be brave while her wound was cleaned.",
  "page": "",
  "collocations": [
   "grit her teeth and bear it",
   "through gritted teeth"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "go weak at the knees",
  "pos": "idiom",
  "meaning": "to feel one's legs falter under a rush of emotion, whether desire, relief, fear, or awe",
  "quote": "When the surgeon stepped through the double doors and smiled, Beatriz went weak at the knees and caught the back of a plastic chair.",
  "example": "Instead of: Beatriz was overwhelmed with relief when she heard the surgery had gone well.",
  "page": "",
  "collocations": [
   "go weak at the knees with relief",
   "make someone weak at the knees"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "pace up and down",
  "pos": "phrasal verb",
  "meaning": "to walk back and forth in a small space, restless or anxious",
  "quote": "Rafael paced up and down the narrow hallway, pausing each time at the window to scan the dark street before turning on his heel again.",
  "example": "Instead of: Rafael was worried because his daughter was late coming home.",
  "page": "",
  "collocations": [
   "pace up and down the room",
   "pace anxiously up and down"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "the color drains from one's face",
  "pos": "idiom",
  "meaning": "to turn suddenly pale from shock, fear, or dreadful realization",
  "quote": "Clara unfolded the telegram, and the color drained from her face; the cup in her other hand began to rattle against its saucer.",
  "example": "Instead of: Clara was shocked by the bad news in the telegram.",
  "page": "",
  "collocations": [
   "the color drained from her cheeks",
   "watch the color drain from his face"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "hold one's breath",
  "pos": "idiom",
  "meaning": "to stop breathing for a moment in suspense, fear, or anticipation",
  "quote": "As the auctioneer raised his gavel, Helena held her breath, her gloved fingers frozen around the paddle in her lap.",
  "example": "Instead of: Helena was anxious to know whether she had won the painting.",
  "page": "",
  "collocations": [
   "hold your breath and wait",
   "the whole room held its breath"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "avert one's eyes",
  "pos": "idiom",
  "meaning": "to turn one's gaze away out of shame, guilt, pity, or discomfort",
  "quote": "When his mother asked who had broken the vase, Duarte averted his eyes and studied the pattern of the rug as if it held the answer.",
  "example": "Instead of: Duarte felt guilty about breaking the vase.",
  "page": "",
  "collocations": [
   "avert your eyes from the scene",
   "quickly averted her eyes"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "clench one's fists",
  "pos": "idiom",
  "meaning": "to curl the fingers tightly into the palms, holding anger or emotion in check",
  "quote": "Sofia said nothing as the landlord read out the new rent, but beneath the table she clenched her fists until her nails left crescents in her palms.",
  "example": "Instead of: Sofia was furious about the rent increase but kept quiet.",
  "page": "",
  "collocations": [
   "clenched his fists in anger",
   "clench your fists at your sides"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "throw up one's hands",
  "pos": "idiom",
  "meaning": "to raise both hands in exasperation or surrender, conceding nothing more can be done",
  "quote": "When the third tenant arrived to complain about the boiler, Marcelo threw up his hands and let the clipboard clatter onto the counter.",
  "example": "Instead of: Marcelo was exasperated and gave up trying to fix the problem.",
  "page": "",
  "collocations": [
   "threw up her hands in despair",
   "throw up your hands and walk away"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "a shiver runs down one's spine",
  "pos": "idiom",
  "meaning": "a sudden cold tremor along the back from fear, dread, awe, or a thrill",
  "quote": "When the voice on the line spoke her childhood nickname, a shiver ran down her spine, and she pressed the receiver harder against her ear.",
  "example": "Instead of: She was frightened when the caller knew her childhood nickname.",
  "page": "",
  "collocations": [
   "sent a shiver down my spine",
   "a shiver of dread ran down his spine"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "raise an eyebrow",
  "pos": "idiom",
  "meaning": "to lift one eyebrow in silent doubt, surprise, or wry disapproval",
  "quote": "When Paulo announced he had finished the novel in a single afternoon, his sister raised an eyebrow and let her gaze drift to the uncut pages.",
  "example": "Instead of: Paulo's sister did not believe he had read the whole novel.",
  "page": "",
  "collocations": [
   "raised a skeptical eyebrow",
   "the news raised a few eyebrows"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "dig one's heels in",
  "pos": "idiom",
  "meaning": "to plant oneself firmly and refuse to yield",
  "quote": "When her father reached for the car keys, Marta dug her heels in, folded her arms, and stood squarely in the doorway.",
  "example": "Instead of: Marta was very stubborn and would not let her father leave.",
  "page": "",
  "collocations": [
   "dug his heels in and refused to budge",
   "dig your heels in over the deal"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "purse one's lips",
  "pos": "idiom",
  "meaning": "to press the lips together into a tight line, signaling disapproval, reluctance, concentration, or a reply held back",
  "quote": "When he offered to rewrite the ending for her, Isabel pursed her lips and turned the manuscript facedown on the desk.",
  "example": "Instead of: Isabel disliked his suggestion and did not want him to change her ending.",
  "page": "",
  "collocations": [
   "pursed her lips in disapproval",
   "purse your lips and say nothing"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "set one's jaw",
  "pos": "idiom",
  "meaning": "to tighten and firm the jaw, signaling resolve, stubborn determination, or emotion held under tight control",
  "quote": "When the editor asked for another rewrite by Friday, Lucia set her jaw and opened a clean page without looking up.",
  "example": "Instead of: Lucia was determined and refused to show how frustrated she felt.",
  "page": "",
  "collocations": [
   "set her jaw and refused to yield",
   "set his jaw against the news"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "stare into space",
  "pos": "idiom",
  "meaning": "to gaze blankly at nothing in particular, the mind elsewhere, lost in thought, shock, or grief",
  "quote": "She sat at the kitchen table long after the call ended, staring into space while her tea went cold beside her.",
  "example": "Instead of: She was devastated by the news.",
  "page": "",
  "collocations": [
   "sat staring into space",
   "stare into space for hours"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "swallow hard",
  "pos": "idiom",
  "meaning": "to force a visible gulp of the throat, usually to suppress fear, grief, or emotion before speaking",
  "quote": "Elena swallowed hard, the letter trembling between her fingers, and read the first line aloud in a voice not quite her own.",
  "example": "Instead of: Elena was nervous and upset about reading the letter.",
  "page": "",
  "collocations": [
   "swallow hard and nod",
   "swallowed hard before speaking"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "tap one's foot",
  "pos": "idiom",
  "meaning": "to strike the floor lightly and repeatedly with the foot, usually from impatience or restless energy",
  "quote": "Marta glanced at the clock, then tapped her foot against the table leg, quick and sharp, until the waiter finally looked her way.",
  "example": "Instead of: Marta was impatient waiting for the waiter.",
  "page": "",
  "collocations": [
   "tap her foot impatiently",
   "tapped his foot against the floor"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "bite back a smile",
  "pos": "idiom",
  "meaning": "to suppress a smile by pressing the lips together, hiding amusement or pleasure that one would rather not reveal",
  "quote": "Inês bit back a smile as the old professor mispronounced her name again, pressing her lips flat until the corner of her mouth stopped twitching.",
  "example": "Instead of: Inês was amused but did not want to show it.",
  "page": "",
  "collocations": [
   "bite back a smile at the joke",
   "bit back a grin"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "let out a breath one did not know one was holding",
  "pos": "idiom",
  "meaning": "to exhale audibly as tension releases, revealing relief the person had not realized they were suppressing",
  "quote": "When the doctor smiled and closed the folder, Tomás let out a breath he had not known he was holding, and his shoulders dropped an inch.",
  "example": "Instead of: Tomás was relieved when the doctor gave him good news.",
  "page": "",
  "collocations": [
   "let out a breath he didn't know he was holding",
   "finally let out a long breath"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "one's knuckles whiten",
  "pos": "idiom",
  "meaning": "to grip something so tightly that the skin over the knuckles turns pale, betraying fear, anger, or strain",
  "quote": "Helena's knuckles whitened around the steering wheel as the headlights behind her swelled and the road narrowed to a single dark ribbon.",
  "example": "Instead of: Helena was frightened by the car following her.",
  "page": "",
  "collocations": [
   "knuckles whitened on the wheel",
   "her knuckles went white"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "shift in one's seat",
  "pos": "idiom",
  "meaning": "to move one's weight restlessly while seated, betraying discomfort, impatience, or unease",
  "quote": "Marta shifted in her seat as the verdict was read, crossing and uncrossing her ankles.",
  "example": "Instead of: Marta felt deeply uneasy as the verdict was read.",
  "page": "",
  "collocations": [
   "shift uncomfortably in one's seat",
   "shift in one's seat impatiently"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "blink back tears",
  "pos": "idiom",
  "meaning": "to blink rapidly in order to keep tears from falling, a sign of suppressed grief or emotion",
  "quote": "She stared hard at the ceiling and blinked back tears, her voice steady only because she kept it short.",
  "example": "Instead of: She was heartbroken by the news but tried not to cry.",
  "page": "",
  "collocations": [
   "blink back tears of grief",
   "fight to blink back tears"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "rub the back of one's neck",
  "pos": "idiom",
  "meaning": "to knead or stroke the nape with one hand, a gesture of embarrassment, unease, or weary reluctance",
  "quote": "Daniel rubbed the back of his neck and studied the carpet, as though the answer might be woven into its pattern.",
  "example": "Instead of: Daniel felt embarrassed and did not know how to answer.",
  "page": "",
  "collocations": [
   "rub the back of one's neck sheepishly",
   "rub the back of one's neck nervously"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "fidget with one's cuff",
  "pos": "idiom",
  "meaning": "to pluck or twist at the edge of one's sleeve, a small nervous gesture that betrays unease or impatience",
  "quote": "Marguerite fidgeted with her cuff, twisting the button until the thread began to loosen, while the notary read out the will.",
  "example": "Instead of: Marguerite was nervous while the notary read out the will.",
  "page": "",
  "collocations": [
   "fidget with one's cuff nervously",
   "fidget with one's cuff impatiently"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "tug at one's collar",
  "pos": "idiom",
  "meaning": "to pull at the neckband of one's shirt as though it had grown tight, betraying nerves, guilt, or heat under scrutiny",
  "quote": "Henrique tugged at his collar as the inspector turned another page of the ledger, and a bead of sweat slid down behind his ear.",
  "example": "Instead of: Henrique was nervous and afraid the inspector would discover his mistakes.",
  "page": "",
  "collocations": [
   "tug at one's collar nervously",
   "tug at one's collar under questioning"
  ]
 },
 {
  "book": "Aleksei's phrases",
  "word": "clear one's throat",
  "pos": "idiom",
  "meaning": "to cough lightly to gain attention, mask hesitation, or steady oneself before speaking",
  "quote": "He cleared his throat twice, studying the grain of the table before he finally said her name.",
  "example": "Instead of: He was nervous about admitting the mistake.",
  "page": "",
  "collocations": [
   "clear one's throat nervously",
   "clear one's throat before speaking"
  ]
 },{
  "book": "Aleksei's phrases",
  "word": "twist one's ring",
  "pos": "idiom",
  "meaning": "to turn a ring round and round on the finger, a small private gesture of nerves, doubt, or buried feeling",
  "quote": "Marta turned her ring a slow half-circle, then another, while the judge shuffled his papers.",
  "example": "Instead of: Marta was anxious about the verdict.",
  "page": "",
  "collocations": [
   "twist one's ring nervously",
   "twist one's ring while waiting"
  ]
 },
{
 "book": "Aleksei's phrases",
 "word": "chew the inside of one's cheek",
 "pos": "idiom",
 "meaning": "to worry the soft flesh of the inner cheek between the teeth, a private sign of nerves, anxiety, or held-back words",
 "quote": "Marta chewed the inside of her cheek while the doctor turned the page, tasting a faint copper of her own making.",
 "example": "Instead of: Marta was anxious while the doctor read her results.",
 "page": "",
 "collocations": [
  "chew the inside of one's cheek nervously",
  "chew the inside of one's cheek while waiting"
 ]
},
{
 "book": "Aleksei's phrases",
 "word": "avert one's gaze",
 "pos": "idiom",
 "meaning": "to turn one's eyes away deliberately, often to avoid contact or conceal feeling",
 "quote": "She averted her gaze and studied the grain of the table, as though the wood might absolve her.",
 "example": "Instead of: She was ashamed of what she had said.",
 "page": "",
 "collocations": [
  "avert one's gaze in shame",
  "avert one's gaze from someone"
 ]
},
{
 "book": "Aleksei's phrases",
 "word": "pinch the bridge of one's nose",
 "pos": "idiom",
 "meaning": "to squeeze the top of the nose between thumb and forefinger, usually with eyes closed, to signal fatigue, strain or suppressed exasperation",
 "quote": "He closed his eyes and pinched the bridge of his nose, holding the pose until the ringing in his ears subsided.",
 "example": "Instead of: He was exhausted and exasperated.",
 "page": "",
 "collocations": [
  "pinch the bridge of one's nose in frustration",
  "pinch the bridge of one's nose and sigh"
 ]
},
{
 "book": "Aleksei's phrases",
 "word": "run a hand through one's hair",
 "pos": "idiom",
 "meaning": "to drag the fingers back through the hair, a gesture of frustration, fatigue, or nervous uncertainty",
 "quote": "He ran a hand through his hair, then did it again, as though the verdict might be combed out of him.",
 "example": "Instead of: He was anxious about the verdict.",
 "page": "",
 "collocations": [
  "run a hand through one's hair nervously",
  "run a hand through one's hair in frustration"
 ]
},
{
 "book": "Aleksei's phrases",
 "word": "dig one's nails into one's palms",
 "pos": "idiom",
 "meaning": "to press the fingernails hard into the palms, usually while clenching the fists, to hold back anger, fear or emotion",
 "quote": "Marta dug her nails into her palms and smiled at the auditor, though the half-moons they left stayed red long after he had gone.",
 "example": "Instead of: Marta was furious but tried to hide it from the auditor.",
 "page": "",
 "collocations": [
  "dig one's nails into one's palms to stay calm",
  "dig one's nails into one's palms until it hurts"
 ]
},
{
 "book": "Aleksei's phrases",
 "word": "wipe one's palms on one's trousers",
 "pos": "idiom",
 "meaning": "to drag damp hands down the fabric of one's clothes, a small betrayal of nerves or anticipation",
 "quote": "Tomas wiped his palms on his trousers, then reached for the door handle and wiped them again.",
 "example": "Instead of: Tomas was nervous before the interview.",
 "page": "",
 "collocations": [
  "wipe one's palms on one's trousers nervously",
  "wipe one's palms on one's trousers before a handshake"
 ]
},
{
 "book": "Aleksei's phrases",
 "word": "draw a shaky breath",
 "pos": "idiom",
 "meaning": "to inhale unsteadily, the air catching or trembling, as the body tries to steady itself against fear, grief or strong emotion",
 "quote": "Ines drew a shaky breath, smoothed the folded page against the lectern, and began again, her voice thinner than she had intended.",
 "example": "Instead of: Ines was overwhelmed with grief as she began to read the eulogy.",
 "page": "",
 "collocations": [
  "draw a shaky breath before speaking",
  "draw a shaky breath and steady oneself"
 ]
},
{
 "book": "Aleksei's phrases",
 "word": "pace the floor",
 "pos": "idiom",
 "meaning": "to walk back and forth restlessly, the body spending the energy that worry cannot",
 "quote": "By midnight she was pacing the floor, one hand pressed to her mouth, the boards creaking out each lap of her fear.",
 "example": "Instead of: She was very anxious about the results.",
 "page": "",
 "collocations": [
  "pace the floor all night",
  "pace the floor waiting for news"
 ]
}
];
