export type QuestionType = "text" | "image" | "lyrics";

export interface GameQuestion {
  id: string;
  round: 1 | 2;
  category: string;
  value: 100 | 200 | 300 | 400 | 500;
  type: QuestionType;
  prompt: string;
  answer: string;
  image?: string;
}

export interface GameRound {
  round: 1 | 2;
  categories: string[];
}

export const GAME_ROUNDS: GameRound[] = [
  {
    round: 1,
    categories: ["Pinoy Core", "Disney", "Sari-Sari Store", "Movie Quotes", "Christian Kid Starter Pack"],
  },
  {
    round: 2,
    categories: ["Anime or Bible?", "Bible Lore", "OPM Lyrics", "Cebu Lore", "Kinsa Ka?"],
  },
];

export const GAME_QUESTIONS: GameQuestion[] = [
  // ROUND 1 - Pinoy Core (from Google Doc)
  {
    id: "round1-pinoycore-100",
    round: 1,
    category: "Pinoy Core",
    value: 100,
    type: "text",
    prompt:
      "This fast-food chain has the most branches in the Philippines. and was Founded in 1975 by Tony Tan Caktiong, the brand dominates the local quick-service market and continues to aggressively expand its global footprint across multiple continents",
    answer: "Jollibee",
  },
  {
    id: "round1-pinoycore-200",
    round: 1,
    category: "Pinoy Core",
    value: 200,
    type: "text",
    prompt:
      "This platform is often called the social media capital of the Philippines due to Filipino usage. it is a global social media platform that allows users to connect with family, friends, and communities. It is owned by its parent company, Meta Platforms.",
    answer: "Facebook",
  },
  {
    id: "round1-pinoycore-300",
    round: 1,
    category: "Pinoy Core",
    value: 300,
    type: "text",
    prompt:
      "This is the leading app-based motorcycle ride-hailing and delivery platform in the Philippines. It serves as a popular, fast, and affordable transportation option specifically designed to bypass heavy traffic in dense urban locations",
    answer: "Angkas",
  },
  {
    id: "round1-pinoycore-400",
    round: 1,
    category: "Pinoy Core",
    value: 400,
    type: "text",
    prompt:
      "This province is known as the Basketball Capital of the Philippines it serves as a major economic, commercial, and aviation hub through the Clark Freeport Zone",
    answer: "Pampanga",
  },
  {
    id: "round1-pinoycore-500",
    round: 1,
    category: "Pinoy Core",
    value: 500,
    type: "text",
    prompt:
      "This karaoke song became notorious in the Philippines due to multiple reported violent incidents. In the UK, it holds a massive historical record for spending 75 weeks in the Top 40.",
    answer: "My Way",
  },

  // ROUND 1 - Disney (from Google Doc)
  {
    id: "round1-disney-100",
    round: 1,
    category: "Disney",
    value: 100,
    type: "text",
    prompt:
      "This Disney villain scarred both physically and emotionally by his brother eventually attempts to take over an entire kingdom.",
    answer: "Scar",
  },
  {
    id: "round1-disney-200",
    round: 1,
    category: "Disney",
    value: 200,
    type: "text",
    prompt: "This princess, who spends most of her movie hiding her identity from a street thief, owns a tiger named Rajah.",
    answer: "Jasmine",
  },
  {
    id: "round1-disney-300",
    round: 1,
    category: "Disney",
    value: 300,
    type: "text",
    prompt:
      "This Disney character spends most of his movie trapped inside a giant beast-like body after being cursed for his arrogance.",
    answer: "Beast / Prince Adam",
  },
  {
    id: "round1-disney-400",
    round: 1,
    category: "Disney",
    value: 400,
    type: "text",
    prompt: "in the Toy Story movies, what phrase is written on the main character Woody's pull string?",
    answer: "There's a snake in my boot",
  },
  {
    id: "round1-disney-500",
    round: 1,
    category: "Disney",
    value: 500,
    type: "text",
    prompt:
      "This Disney character was originally introduced as Experiment 626 before eventually being adopted in Hawaii.",
    answer: "Stitch",
  },

  // ROUND 1 - Sari-Sari Store (from Google Doc)
  {
    id: "round1-sarisari-100",
    round: 1,
    category: "Sari-Sari Store",
    value: 100,
    type: "text",
    prompt:
      "This chocolate wafer snack, usually bought for under P10 in sari-sari stores, comes in red packaging and is associated with the slogan Sweet sarap. it is recognizable for its combination of rolled wafer, caramel, crunchy cereal crispies, and a thick chocolate coating.",
    answer: "Choco Mucho",
  },
  {
    id: "round1-sarisari-200",
    round: 1,
    category: "Sari-Sari Store",
    value: 200,
    type: "text",
    prompt:
      "This instant coffee brand became the first coffee product in the Philippines to introduce a commercially successful 3-in-1 format. It pioneered the widely successful White Coffee category in 2011",
    answer: "Great Taste",
  },
  {
    id: "round1-sarisari-300",
    round: 1,
    category: "Sari-Sari Store",
    value: 300,
    type: "text",
    prompt:
      "This cracker brand, often paired with coffee by older Filipinos, is known for its square shape and salt-dusted top. it is the number one undisputed cracker brand in the Philippines",
    answer: "SkyFlakes",
  },
  {
    id: "round1-sarisari-400",
    round: 1,
    category: "Sari-Sari Store",
    value: 400,
    type: "text",
    prompt:
      "This powdered juice brand, commonly sold in small sachets in sari-sari stores, uses a smiling orange mascot wearing sunglasses. it was selected by NASA for the Gemini 4 mission in 1965 to improve the taste of onboard life-support water.",
    answer: "Tang",
  },
  {
    id: "round1-sarisari-500",
    round: 1,
    category: "Sari-Sari Store",
    value: 500,
    type: "text",
    prompt:
      "This instant noodle brand dominates Philippine convenience stores and is known for flavors like Kalamansi, Chilimansi, and Beef Na Beef. it has grown into a major cultural staple, widely consumed for snacks (merienda) and quick meals across almost all Filipino households",
    answer: "Lucky Me",
  },

  // ROUND 1 - Movie Quotes (from Google Doc)
  {
    id: "round1-moviequotes-100",
    round: 1,
    category: "Movie Quotes",
    value: 100,
    type: "text",
    prompt: "This Marvel king and superhero popularized the salute Wakanda Forever.",
    answer: "Black Panther / T'Challa",
  },
  {
    id: "round1-moviequotes-200",
    round: 1,
    category: "Movie Quotes",
    value: 200,
    type: "text",
    prompt: "This masked Star Wars character reveals one of cinema's most famous family secrets with the line I am your father.",
    answer: "Darth Vader",
  },
  {
    id: "round1-moviequotes-300",
    round: 1,
    category: "Movie Quotes",
    value: 300,
    type: "text",
    prompt: "This superhero franchise repeatedly uses the line With great power comes great responsibility as its core philosophy.",
    answer: "Spider-Man",
  },
  {
    id: "round1-moviequotes-400",
    round: 1,
    category: "Movie Quotes",
    value: 400,
    type: "text",
    prompt: "This Batman villain turns a simple interrogation scene into internet meme history with the line Why so serious?",
    answer: "Joker",
  },
  {
    id: "round1-moviequotes-500",
    round: 1,
    category: "Movie Quotes",
    value: 500,
    type: "text",
    prompt:
      "This animated space ranger, despite being sold in toy stores, continues to insist he is an actual galactic hero with the phrase To infinity and beyond!",
    answer: "Buzz Lightyear",
  },

  // ROUND 1 - Christian Kid Starter Pack (from Google Doc)
  {
    id: "round1-christiankid-100",
    round: 1,
    category: "Christian Kid Starter Pack",
    value: 100,
    type: "text",
    prompt: "This worship song by Hillsong United includes the lyrics Spirit lead me where my trust is without borders.",
    answer: "Oceans",
  },
  {
    id: "round1-christiankid-200",
    round: 1,
    category: "Christian Kid Starter Pack",
    value: 200,
    type: "text",
    prompt: "This disciple became known for doubting Jesus' resurrection until seeing Him in person.",
    answer: "Thomas",
  },
  {
    id: "round1-christiankid-300",
    round: 1,
    category: "Christian Kid Starter Pack",
    value: 300,
    type: "text",
    prompt:
      "This Christian event usually includes team chants, colored shirts, icebreakers, and at least one emotional testimony session.",
    answer: "Youth Camp",
  },
  {
    id: "round1-christiankid-400",
    round: 1,
    category: "Christian Kid Starter Pack",
    value: 400,
    type: "text",
    prompt:
      "This Christian media franchise featuring apocalyptic disappearances and the Antichrist became one of the most commercially successful evangelical fiction series ever published.",
    answer: "Left Behind",
  },
  {
    id: "round1-christiankid-500",
    round: 1,
    category: "Christian Kid Starter Pack",
    value: 500,
    type: "text",
    prompt:
      "This Australian worship group, originally formed in Sydney in 1983, became globally influential through songs commonly sung in Filipino churches like Oceans and Hosanna.",
    answer: "Hillsong United / Hillsong Worship",
  },

  // ROUND 2 - Anime or Bible? (from Google Doc)
  {
    id: "round2-animeorbible-100",
    round: 2,
    category: "Anime or Bible?",
    value: 100,
    type: "text",
    prompt:
      "After refusing to follow through on what he was told to do, this figure ends up trapped inside a massive creature while crossing the sea before later being returned safely to shore.",
    answer: "Bible - Jonah",
  },
  {
    id: "round2-animeorbible-200",
    round: 2,
    category: "Anime or Bible?",
    value: 200,
    type: "text",
    prompt:
      "After losing someone important to him at a young age, this character eventually joins a highly specialized group and becomes closely associated with water-based techniques.",
    answer: "Anime - Tanjiro Kamado",
  },
  {
    id: "round2-animeorbible-300",
    round: 2,
    category: "Anime or Bible?",
    value: 300,
    type: "text",
    prompt:
      "What begins as tension over inheritance eventually escalates into deception, stolen blessings, and one sibling disappearing from home for years afterward.",
    answer: "Bible - Jacob and Esau",
  },
  {
    id: "round2-animeorbible-400",
    round: 2,
    category: "Anime or Bible?",
    value: 400,
    type: "text",
    prompt:
      "Originally introduced as one of the most gifted members of his group, this character later abandons nearly everyone around him in pursuit of a completely different path.",
    answer: "Anime - Sasuke Uchiha",
  },
  {
    id: "round2-animeorbible-500",
    round: 2,
    category: "Anime or Bible?",
    value: 500,
    type: "text",
    prompt:
      "After rising to immense power and wealth, this figure's downfall ultimately begins after ignoring repeated warnings tied to pride, excess, and forbidden desire.",
    answer: "Bible - Solomon",
  },

  // ROUND 2 - Bible Lore (from Google Doc)
  {
    id: "round2-biblelore-100",
    round: 2,
    category: "Bible Lore",
    value: 100,
    type: "text",
    prompt:
      "After surviving a massive flood that wiped out nearly all life on Earth, this figure eventually sends out birds to determine whether land has reappeared. He is also remembered for constructing an enormous ark before the disaster began.",
    answer: "Noah",
  },
  {
    id: "round2-biblelore-200",
    round: 2,
    category: "Bible Lore",
    value: 200,
    type: "text",
    prompt:
      "After a dispute involving neglected widows within the early church, this figure becomes the first Christian martyr recorded in the New Testament. His death occurs through stoning shortly after delivering a lengthy speech before religious authorities.",
    answer: "Stephen",
  },
  {
    id: "round2-biblelore-300",
    round: 2,
    category: "Bible Lore",
    value: 300,
    type: "text",
    prompt:
      "After secretly taking sacred objects from the city of Jericho despite explicit instructions not to, this figure brings disaster upon Israel during their next battle. His punishment later involves both execution and the destruction of everything connected to him.",
    answer: "Achan",
  },
  {
    id: "round2-biblelore-400",
    round: 2,
    category: "Bible Lore",
    value: 400,
    type: "text",
    prompt:
      "During a rebellion against Moses, this figure and his followers are swallowed by the earth after publicly challenging divinely appointed leadership. His story later becomes symbolic of rebellion and pride within biblical tradition.",
    answer: "Korah",
  },
  {
    id: "round2-biblelore-500",
    round: 2,
    category: "Bible Lore",
    value: 500,
    type: "text",
    prompt:
      "This king attempts to preserve his dynasty by killing nearly every potential heir connected to the royal bloodline of Judah. His plan ultimately fails after one surviving child is secretly hidden inside the Temple for years.",
    answer: "Athaliah",
  },

  // ROUND 2 - OPM Lyrics (from Google Doc)
  {
    id: "round2-opmlyrics-100",
    round: 2,
    category: "OPM Lyrics",
    value: 100,
    type: "lyrics",
    prompt: "O kay bilis namang maglaho ng pag-ibig mo sinta Daig mo pa ang isang (blank)",
    answer: "Kisapmata by Rivermaya",
  },
  {
    id: "round2-opmlyrics-200",
    round: 2,
    category: "OPM Lyrics",
    value: 200,
    type: "lyrics",
    prompt: "Nagdaan pa ang mga araw at ang landas mo'y naligaw Ikaw ay nalulong sa masamang bisyo",
    answer: "Anak by Freddie Aguilar",
  },
  {
    id: "round2-opmlyrics-300",
    round: 2,
    category: "OPM Lyrics",
    value: 300,
    type: "lyrics",
    prompt:
      "Cause in a world where everybody, Hates a happy ending story, It's a wonder love can make the world go round",
    answer: "With a Smile by Eraserheads",
  },
  {
    id: "round2-opmlyrics-400",
    round: 2,
    category: "OPM Lyrics",
    value: 400,
    type: "lyrics",
    prompt:
      "Mayron pang dalang mga rosas Suot nama'y maong na kupas At nariyan pa ang barkada Naka-porma, naka-barong",
    answer: "Harana by Parokya ni Edgar",
  },
  {
    id: "round2-opmlyrics-500",
    round: 2,
    category: "OPM Lyrics",
    value: 500,
    type: "lyrics",
    prompt: "Hika ang inabot ko Nang piliting sumabay sa'yo Hanggang kanto Nang isipan mong parang Sweepstakes",
    answer: "Huwag Mo Nang Itanong by Eraserheads",
  },

  // ROUND 2 - Cebu Lore (from Google Doc)
  {
    id: "round2-cebulore-100",
    round: 2,
    category: "Cebu Lore",
    value: 100,
    type: "text",
    prompt:
      "Often called the oldest street in the Philippines, this Cebu landmark continues to be associated with heavy traffic, cheap shopping, and chaotic downtown energy. It remains one of the most recognizable roads in Cebu City despite constant modernization elsewhere.",
    answer: "Colon Street",
  },
  {
    id: "round2-cebulore-200",
    round: 2,
    category: "Cebu Lore",
    value: 200,
    type: "text",
    prompt:
      "Originally developed as a business district filled with BPO offices and condos, this area has since become one of Cebu's most popular nightlife locations. It is also commonly associated with students, esports cafes, and 24-hour restaurants.",
    answer: "IT Park",
  },
  {
    id: "round2-cebulore-300",
    round: 2,
    category: "Cebu Lore",
    value: 300,
    type: "text",
    prompt:
      "This Cebu landmark, recognizable by its large white cross and historical significance, was planted to commemorate the arrival of Ferdinand Magellan in 1521. It remains one of the most visited historical sites in Cebu today.",
    answer: "Magellan's Cross",
  },
  {
    id: "round2-cebulore-400",
    round: 2,
    category: "Cebu Lore",
    value: 400,
    type: "text",
    prompt:
      "Known for both lechon and extreme traffic depending on the time of day, this Cebu city is also home to one of the province's largest outlet malls. It additionally serves as the location of Mactan-Cebu International Airport.",
    answer: "Lapu-Lapu City",
  },
  {
    id: "round2-cebulore-500",
    round: 2,
    category: "Cebu Lore",
    value: 500,
    type: "text",
    prompt:
      "This Cebu island municipality became nationally controversial after large-scale quarry operations were blamed for worsening the effects of Typhoon Odette in nearby areas. The controversy sparked nationwide discussions about environmental regulation and mining oversight.",
    answer: "Alcoy",
  },

  // ROUND 2 - Kinsa Ka? (Image)
  { id: "round2-kinsaka-100", round: 2, category: "Kinsa Ka?", value: 100, type: "image", prompt: "Kinsa ni? Who is this person?", image: "/kinsa-ka/alfred-pable.png", answer: "Alfred Pable" },
  { id: "round2-kinsaka-200", round: 2, category: "Kinsa Ka?", value: 200, type: "image", prompt: "Kinsa ni? Who is this person?", image: "/kinsa-ka/bishop-oriel.png", answer: "Bishop Oriel" },
  { id: "round2-kinsaka-300", round: 2, category: "Kinsa Ka?", value: 300, type: "image", prompt: "Kinsa ni? Who is this person?", image: "/kinsa-ka/daniel-padilla.png", answer: "Daniel Padilla" },
  { id: "round2-kinsaka-400", round: 2, category: "Kinsa Ka?", value: 400, type: "image", prompt: "Kinsa ni? Who is this person?", image: "/kinsa-ka/rodel-duyag.png", answer: "Rodel Duyag" },
  { id: "round2-kinsaka-500", round: 2, category: "Kinsa Ka?", value: 500, type: "image", prompt: "Kinsa ni? Who is this person?", image: "/kinsa-ka/daniel-padilla.png", answer: "Daniel Padilla (hard mode repeat image)" },
];
