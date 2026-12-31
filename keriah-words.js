// The Keriah words, ten levels for each grade range. Each word is [Hebrew, meaning, category, parasha where it appears].
// The Torah words were checked letter for letter and vowel for vowel against the Westminster Leningrad Codex
// (openscriptures/morphhb, CC BY 4.0), some as the word behind a prefix such as "the" or "and".
// The Gemara words were written by hand and should be checked by a teacher.
const keriahSets = {
 "k": [
  {
   "title": "Lip sounds",
   "focus": "Warm up the mouth, one sound at a time",
   "words": [
    ["בָּ", "", "Sounds", ""],
    ["מָ", "", "Sounds", ""],
    ["פָּ", "", "Sounds", ""],
    ["בַּ", "", "Sounds", ""],
    ["מַ", "", "Sounds", ""],
    ["פַּ", "", "Sounds", ""],
    ["בֶּ", "", "Sounds", ""],
    ["מֶ", "", "Sounds", ""],
    ["פֶּ", "", "Sounds", ""],
    ["בִּ", "", "Sounds", ""],
    ["מִ", "", "Sounds", ""],
    ["פִּ", "", "Sounds", ""],
    ["בֹּ", "", "Sounds", ""],
    ["מֹ", "", "Sounds", ""],
    ["פֹּ", "", "Sounds", ""]
   ]
  },
  {
   "title": "Tongue sounds",
   "focus": "Warm up the mouth, one sound at a time",
   "words": [
    ["דָ", "", "Sounds", ""],
    ["טָ", "", "Sounds", ""],
    ["לָ", "", "Sounds", ""],
    ["נַ", "", "Sounds", ""],
    ["תַּ", "", "Sounds", ""],
    ["דַ", "", "Sounds", ""],
    ["טֶ", "", "Sounds", ""],
    ["לֶ", "", "Sounds", ""],
    ["נֶ", "", "Sounds", ""],
    ["תִּ", "", "Sounds", ""],
    ["דִ", "", "Sounds", ""],
    ["טִ", "", "Sounds", ""],
    ["לֹ", "", "Sounds", ""],
    ["נֹ", "", "Sounds", ""],
    ["תֹּ", "", "Sounds", ""]
   ]
  },
  {
   "title": "Back sounds",
   "focus": "Warm up the mouth, one sound at a time",
   "words": [
    ["גָ", "", "Sounds", ""],
    ["כָּ", "", "Sounds", ""],
    ["קָ", "", "Sounds", ""],
    ["גַ", "", "Sounds", ""],
    ["כַּ", "", "Sounds", ""],
    ["קַ", "", "Sounds", ""],
    ["גֶ", "", "Sounds", ""],
    ["כֶּ", "", "Sounds", ""],
    ["קֶ", "", "Sounds", ""],
    ["גִ", "", "Sounds", ""],
    ["כִּ", "", "Sounds", ""],
    ["קִ", "", "Sounds", ""],
    ["גֹ", "", "Sounds", ""],
    ["כֹּ", "", "Sounds", ""],
    ["קֹ", "", "Sounds", ""]
   ]
  },
  {
   "title": "Teeth sounds",
   "focus": "Warm up the mouth, one sound at a time",
   "words": [
    ["זָ", "", "Sounds", ""],
    ["סָ", "", "Sounds", ""],
    ["שָׁ", "", "Sounds", ""],
    ["צַ", "", "Sounds", ""],
    ["זַ", "", "Sounds", ""],
    ["סַ", "", "Sounds", ""],
    ["שֶׁ", "", "Sounds", ""],
    ["צֶ", "", "Sounds", ""],
    ["זֶ", "", "Sounds", ""],
    ["סִ", "", "Sounds", ""],
    ["שִׁ", "", "Sounds", ""],
    ["צִ", "", "Sounds", ""],
    ["זֹ", "", "Sounds", ""],
    ["סֹ", "", "Sounds", ""],
    ["שֹׁ", "", "Sounds", ""]
   ]
  },
  {
   "title": "Throat sounds",
   "focus": "Warm up the mouth, one sound at a time",
   "words": [
    ["אָ", "", "Sounds", ""],
    ["הָ", "", "Sounds", ""],
    ["חָ", "", "Sounds", ""],
    ["עַ", "", "Sounds", ""],
    ["אַ", "", "Sounds", ""],
    ["הַ", "", "Sounds", ""],
    ["חֶ", "", "Sounds", ""],
    ["עֶ", "", "Sounds", ""],
    ["אֶ", "", "Sounds", ""],
    ["הִ", "", "Sounds", ""],
    ["חִ", "", "Sounds", ""],
    ["עִ", "", "Sounds", ""],
    ["אֹ", "", "Sounds", ""],
    ["הֹ", "", "Sounds", ""],
    ["חֹ", "", "Sounds", ""]
   ]
  },
  {
   "title": "First lip words",
   "focus": "Short words for the lips",
   "words": [
    ["אָב", "father", "Family", "Vayigash"],
    ["אֵם", "mother", "Family", "{Bereishit|Bereishis||}"],
    ["בֵּן", "son", "Family", "{Bereishit|Bereishis||}"],
    ["בַּת", "daughter", "Family", "Noach"],
    ["פֶּה", "mouth", "Body", "{Shemot|Shemos||}"],
    ["מַה", "what", "Little words", "{Bereishit|Bereishis||}"],
    ["מִי", "who", "Little words", "{Bereishit|Bereishis||}"],
    ["בָּא", "came", "Actions", "Noach"],
    ["מִן", "from", "Little words", "{Bereishit|Bereishis||}"],
    ["יָם", "sea", "Nature", "{Bereishit|Bereishis||}"],
    ["עַם", "people", "People", "Noach"],
    ["לֵב", "heart", "Body", "Noach"],
    ["טוֹב", "good", "Describing", "{Bereishit|Bereishis||}"],
    ["פֹּה", "here", "Little words", "Vayera"],
    ["בֵּין", "between", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "First tongue words",
   "focus": "Short words for the tongue",
   "words": [
    ["יָד", "hand", "Body", "Vayeshev"],
    ["לֹא", "no", "Little words", "{Bereishit|Bereishis||}"],
    ["לוֹ", "to him", "Little words", "{Bereishit|Bereishis||}"],
    ["עַל", "on", "Little words", "{Bereishit|Bereishis||}"],
    ["אֶל", "to", "Little words", "{Bereishit|Bereishis||}"],
    ["עֵת", "time", "Time and numbers", "Noach"],
    ["עוֹד", "again", "Little words", "{Bereishit|Bereishis||}"],
    ["חֵן", "favor", "Describing", "{Bereishit|Bereishis||}"],
    ["תָּם", "simple", "Describing", "Vayera"],
    ["אַתְּ", "you", "Little words", "Chayei Sarah"],
    ["נָא", "please", "Little words", "Lech Lecha"],
    ["קוֹל", "voice", "Body", "{Bereishit|Bereishis||}"],
    ["גַּן", "garden", "Nature", "{Bereishit|Bereishis||}"],
    ["דָּם", "blood", "Body", "Vayeshev"],
    ["לִי", "to me", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Two claps",
   "focus": "Words with two beats",
   "words": [
    ["מַיִם", "water", "Nature", "{Bereishit|Bereishis||}"],
    ["לֶחֶם", "bread", "Food", "{Bereishit|Bereishis||}"],
    ["בַּיִת", "house", "Home", "Noach"],
    ["מֶלֶךְ", "king", "People", "Lech Lecha"],
    ["אָדָם", "man", "People", "{Bereishit|Bereishis||}"],
    ["אֶבֶן", "stone", "Nature", "{Bereishit|Bereishis||}"],
    ["לַיְלָה", "night", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אִמּוֹ", "his mother", "Family", "{Bereishit|Bereishis||}"],
    ["אָבִיו", "his father", "Family", "{Bereishit|Bereishis||}"],
    ["גָּדוֹל", "big", "Describing", "{Bereishit|Bereishis||}"],
    ["בֹּקֶר", "morning", "Time and numbers", "Vayera"],
    ["שֶׁמֶשׁ", "sun", "Nature", "Lech Lecha"],
    ["זָהָב", "gold", "Things", "{Bereishit|Bereishis||}"],
    ["חָלָב", "milk", "Food", "Vayera"],
    ["אַרְיֵה", "lion", "Animals", "Vayechi"]
   ]
  },
  {
   "title": "Family and friends",
   "focus": "People to say out loud",
   "words": [
    ["אָב", "father", "Family", "Vayigash"],
    ["אֵם", "mother", "Family", "{Bereishit|Bereishis||}"],
    ["בֵּן", "son", "Family", "{Bereishit|Bereishis||}"],
    ["בַּת", "daughter", "Family", "Noach"],
    ["אִמּוֹ", "his mother", "Family", "{Bereishit|Bereishis||}"],
    ["אָבִיו", "his father", "Family", "{Bereishit|Bereishis||}"],
    ["בָּנִים", "sons", "Family", "{Bereishit|Bereishis||}"],
    ["אָחִיו", "his brother", "Family", "{Bereishit|Bereishis||}"],
    ["רָחֵל", "Rachel", "People", "Vayetzei"],
    ["שָׂרָה", "Sarah", "People", "Lech Lecha"],
    ["אִשָּׁה", "woman", "People", "{Bereishit|Bereishis||}"],
    ["נַעַר", "youth", "People", "Vayera"],
    ["יִצְחָק", "Yitzchak", "People", "Lech Lecha"],
    ["עֵשָׂו", "Esav", "People", "{Toldot|Toldos||}"],
    ["כֹּהֵן", "kohen", "People", "Miketz"]
   ]
  },
  {
   "title": "Out in the world",
   "focus": "Animals, sky and land",
   "words": [
    ["אַרְיֵה", "lion", "Animals", "Vayechi"],
    ["צִפּוֹר", "bird", "Animals", "Noach"],
    ["גְּדִי", "young goat", "Animals", "Vayeshev"],
    ["גַּן", "garden", "Nature", "{Bereishit|Bereishis||}"],
    ["שֶׁמֶשׁ", "sun", "Nature", "Lech Lecha"],
    ["קֶשֶׁת", "rainbow", "Nature", "Noach"],
    ["רוּחַ", "wind", "Nature", "{Bereishit|Bereishis||}"],
    ["עָנָן", "cloud", "Nature", "Noach"],
    ["שָׂדֶה", "field", "Nature", "{Bereishit|Bereishis||}"],
    ["זַיִת", "olive", "Food", "Noach"],
    ["אֶרֶץ", "land", "Places", "{Bereishit|Bereishis||}"],
    ["עָפָר", "dust", "Nature", "{Bereishit|Bereishis||}"],
    ["אֶבֶן", "stone", "Nature", "{Bereishit|Bereishis||}"],
    ["יָם", "sea", "Nature", "{Bereishit|Bereishis||}"],
    ["הָהָר", "the mountain", "Nature", "{Shemot|Shemos||}"]
   ]
  }
 ],
 "first": [
  {
   "title": "Lip sounds",
   "focus": "One beat with ב ו מ פ",
   "words": [
    ["בֵּן", "son", "Family", "{Bereishit|Bereishis||}"],
    ["מִן", "from", "Little words", "{Bereishit|Bereishis||}"],
    ["מַה", "what", "Little words", "{Bereishit|Bereishis||}"],
    ["מִי", "who", "Little words", "{Bereishit|Bereishis||}"],
    ["בָּא", "came", "Actions", "Noach"],
    ["טוֹב", "good", "Describing", "{Bereishit|Bereishis||}"],
    ["יוֹם", "day", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אֵם", "mother", "Family", "{Bereishit|Bereishis||}"],
    ["עַם", "people", "People", "Noach"],
    ["אִם", "if", "Little words", "{Bereishit|Bereishis||}"],
    ["גַּם", "also", "Little words", "{Bereishit|Bereishis||}"],
    ["שֵׁם", "name", "People", "{Bereishit|Bereishis||}"],
    ["יָם", "sea", "Nature", "{Bereishit|Bereishis||}"],
    ["בּוֹ", "in it", "Little words", "{Bereishit|Bereishis||}"],
    ["בֵּין", "between", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Tongue tip",
   "focus": "One beat with ד ט ל נ ת",
   "words": [
    ["לֹא", "no", "Little words", "{Bereishit|Bereishis||}"],
    ["לוֹ", "to him", "Little words", "{Bereishit|Bereishis||}"],
    ["עַל", "on", "Little words", "{Bereishit|Bereishis||}"],
    ["אֶל", "to", "Little words", "{Bereishit|Bereishis||}"],
    ["עוֹד", "again", "Little words", "{Bereishit|Bereishis||}"],
    ["עֵת", "time", "Time and numbers", "Noach"],
    ["קוֹל", "voice", "Body", "{Bereishit|Bereishis||}"],
    ["גַּן", "garden", "Nature", "{Bereishit|Bereishis||}"],
    ["אֵין", "there is not", "Little words", "Noach"],
    ["לָךְ", "to you", "Little words", "{Bereishit|Bereishis||}"],
    ["לִי", "to me", "Little words", "{Bereishit|Bereishis||}"],
    ["עַד", "until", "Little words", "{Bereishit|Bereishis||}"],
    ["אֶת", "(points to what comes next)", "Little words", "{Bereishit|Bereishis||}"],
    ["הֵן", "look", "Little words", "{Bereishit|Bereishis||}"],
    ["אוֹת", "sign", "Describing", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Two beats",
   "focus": "Two syllables with lip and tongue sounds",
   "words": [
    ["תֵּבָה", "ark", "Things", "Noach"],
    ["אָדָם", "man", "People", "{Bereishit|Bereishis||}"],
    ["מַיִם", "water", "Nature", "{Bereishit|Bereishis||}"],
    ["לֶחֶם", "bread", "Food", "{Bereishit|Bereishis||}"],
    ["אֶבֶן", "stone", "Nature", "{Bereishit|Bereishis||}"],
    ["אָמַר", "said", "Actions", "{Bereishit|Bereishis||}"],
    ["לַיְלָה", "night", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אַתָּה", "you", "Little words", "{Bereishit|Bereishis||}"],
    ["בָּנִים", "sons", "Family", "{Bereishit|Bereishis||}"],
    ["אָבִיו", "his father", "Family", "{Bereishit|Bereishis||}"],
    ["אַמָּה", "cubit", "Time and numbers", "Noach"],
    ["בַּיִת", "house", "Home", "Noach"],
    ["מָקוֹם", "place", "Places", "{Bereishit|Bereishis||}"],
    ["פַּעַם", "time, once", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["נָהָר", "river", "Nature", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Back of the mouth",
   "focus": "Two syllables with ג י כ ק",
   "words": [
    ["גָּדוֹל", "big", "Describing", "{Bereishit|Bereishis||}"],
    ["קָטָן", "small", "Describing", "Noach"],
    ["קֶשֶׁת", "rainbow", "Nature", "Noach"],
    ["כָּנָף", "wing", "Body", "{Bereishit|Bereishis||}"],
    ["גִּבּוֹר", "strong one", "People", "Noach"],
    ["קַיִן", "Kayin", "People", "{Bereishit|Bereishis||}"],
    ["גֶּשֶׁם", "rain", "Nature", "Noach"],
    ["קִנִּים", "compartments", "Home", "Noach"],
    ["כֹּפֶר", "pitch", "Things", "Noach"],
    ["קָצִיר", "harvest", "Nature", "Noach"],
    ["קַיִץ", "summer", "Time and numbers", "Noach"],
    ["גָּבְרוּ", "grew strong", "Actions", "Noach"],
    ["עָקֵב", "heel", "Body", "{Bereishit|Bereishis||}"],
    ["כִּנּוֹר", "harp", "Things", "{Bereishit|Bereishis||}"],
    ["עוּגָב", "flute", "Things", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Teeth sounds",
   "focus": "Two syllables with ז ס ש צ",
   "words": [
    ["עֵשֶׂב", "grass", "Nature", "{Bereishit|Bereishis||}"],
    ["זֶרַע", "seed", "Nature", "{Bereishit|Bereishis||}"],
    ["זָהָב", "gold", "Things", "{Bereishit|Bereishis||}"],
    ["זַיִת", "olive", "Food", "Noach"],
    ["שָׂדֶה", "field", "Nature", "{Bereishit|Bereishis||}"],
    ["שִׁשִּׁי", "sixth", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["חָמֵשׁ", "five", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אִשָּׁה", "woman", "People", "{Bereishit|Bereishis||}"],
    ["שָׁנָה", "year", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["צִפּוֹר", "bird", "Animals", "Noach"],
    ["עָשָׂה", "made", "Actions", "{Bereishit|Bereishis||}"],
    ["יָצָא", "went out", "Actions", "Noach"],
    ["שָׁנִים", "years", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["צֹהַר", "window, light", "Home", "Noach"],
    ["שֵׁנִי", "second", "Time and numbers", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Throat and resh",
   "focus": "Two syllables with א ה ח ע ר",
   "words": [
    ["אָרֶץ", "land", "Places", "{Bereishit|Bereishis||}"],
    ["עֶרֶב", "evening", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["רוּחַ", "wind", "Nature", "{Bereishit|Bereishis||}"],
    ["אָחִיו", "his brother", "Family", "{Bereishit|Bereishis||}"],
    ["עָפָר", "dust", "Nature", "{Bereishit|Bereishis||}"],
    ["אַחַר", "after", "Little words", "Noach"],
    ["עָנָן", "cloud", "Nature", "Noach"],
    ["חֹשֶׁךְ", "darkness", "Nature", "{Bereishit|Bereishis||}"],
    ["הֶבֶל", "Hevel", "People", "{Bereishit|Bereishis||}"],
    ["חַוָּה", "Chavah", "People", "{Bereishit|Bereishis||}"],
    ["הָרִים", "mountains", "Nature", "Noach"],
    ["אַחַת", "one", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אֶחָד", "one", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["חַיָּה", "animal", "Animals", "{Bereishit|Bereishis||}"],
    ["עֵדֶן", "Eden", "Places", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Quick starts",
   "focus": "A sheva or chataf, then the word",
   "words": [
    ["שְׁנֵי", "two of", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["בְּנֵי", "sons of", "Family", "{Bereishit|Bereishis||}"],
    ["שְׁתֵּי", "two of", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אֲנִי", "I", "Little words", "Noach"],
    ["מְאֹד", "very", "Little words", "{Bereishit|Bereishis||}"],
    ["שְׁלֹשָׁה", "three", "Time and numbers", "Noach"],
    ["שְׁלֹשֶׁת", "three of", "Time and numbers", "Noach"],
    ["בְּהֵמָה", "animal", "Animals", "{Bereishit|Bereishis||}"],
    ["נְקֵבָה", "female", "People", "{Bereishit|Bereishis||}"],
    ["שְׁמוֹ", "his name", "People", "{Bereishit|Bereishis||}"],
    ["בְּנוֹ", "his son", "Family", "{Bereishit|Bereishis||}"],
    ["פְּרוּ", "be fruitful", "Actions", "{Bereishit|Bereishis||}"],
    ["רְבוּ", "multiply", "Actions", "{Bereishit|Bereishis||}"],
    ["עֲשֵׂה", "make", "Actions", "Noach"],
    ["אֲשֶׁר", "that, which", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Three beats",
   "focus": "Three syllables",
   "words": [
    ["אֲדָמָה", "earth", "Nature", "{Bereishit|Bereishis||}"],
    ["מִזְבֵּחַ", "altar", "Things", "Noach"],
    ["הַמַּבּוּל", "the flood", "Nature", "Noach"],
    ["הַתֵּבָה", "the ark", "Things", "Noach"],
    ["אֲרָרָט", "Ararat", "Places", "Noach"],
    ["הָאָדָם", "the man", "People", "{Bereishit|Bereishis||}"],
    ["אַרְבָּעִים", "forty", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["הָאִשָּׁה", "the woman", "People", "{Bereishit|Bereishis||}"],
    ["וַיֹּאמֶר", "and he said", "Actions", "{Bereishit|Bereishis||}"],
    ["וַיַּעַשׂ", "and he made", "Actions", "{Bereishit|Bereishis||}"],
    ["הַיּוֹנָה", "the dove", "Animals", "Noach"],
    ["לְמִינוֹ", "of its kind", "Little words", "{Bereishit|Bereishis||}"],
    ["לְמִינָהּ", "of its kind", "Little words", "{Bereishit|Bereishis||}"],
    ["חֲמִשִּׁים", "fifty", "Time and numbers", "Noach"],
    ["שְׁלֹשִׁים", "thirty", "Time and numbers", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Long words",
   "focus": "Four syllables or more",
   "words": [
    ["הַשָּׁמַיִם", "the heavens", "Nature", "{Bereishit|Bereishis||}"],
    ["וַיִּתְהַלֵּךְ", "and he walked", "Actions", "{Bereishit|Bereishis||}"],
    ["וַיִּתְעַצֵּב", "and He was saddened", "Actions", "{Bereishit|Bereishis||}"],
    ["וַיִּתְחַבֵּא", "and he hid", "Actions", "{Bereishit|Bereishis||}"],
    ["לְמִשְׁפְּחֹתֵיהֶם", "by their families", "Family", "Noach"],
    ["הַבְּהֵמָה", "the animals", "Animals", "{Bereishit|Bereishis||}"],
    ["הָאֲדָמָה", "the earth", "Nature", "{Bereishit|Bereishis||}"],
    ["לְמִינֵהֶם", "of their kinds", "Little words", "{Bereishit|Bereishis||}"],
    ["וַיִּתְפְּרוּ", "and they sewed", "Actions", "{Bereishit|Bereishis||}"],
    ["וּלְמוֹעֲדִים", "and for set times", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["לְמֶמְשֶׁלֶת", "to rule", "Actions", "{Bereishit|Bereishis||}"],
    ["מִמַּעֲשֵׂנוּ", "from our work", "Actions", "{Bereishit|Bereishis||}"],
    ["לְמִשְׁפְּחֹתָם", "by their families", "Family", "Noach"],
    ["תְּשׁוּקָתֵךְ", "your longing", "Actions", "{Bereishit|Bereishis||}"],
    ["הִשִּׁיאַנִי", "fooled me", "Actions", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Review mix",
   "focus": "Words from all nine levels",
   "words": [
    ["אֶבֶן", "stone", "Nature", "{Bereishit|Bereishis||}"],
    ["לוֹ", "to him", "Little words", "{Bereishit|Bereishis||}"],
    ["שִׁשִּׁי", "sixth", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["תֵּבָה", "ark", "Things", "Noach"],
    ["הָאֲדָמָה", "the earth", "Nature", "{Bereishit|Bereishis||}"],
    ["הַיּוֹנָה", "the dove", "Animals", "Noach"],
    ["הַשָּׁמַיִם", "the heavens", "Nature", "{Bereishit|Bereishis||}"],
    ["בְּהֵמָה", "animal", "Animals", "{Bereishit|Bereishis||}"],
    ["כֹּפֶר", "pitch", "Things", "Noach"],
    ["לָךְ", "to you", "Little words", "{Bereishit|Bereishis||}"],
    ["לְמִשְׁפְּחֹתֵיהֶם", "by their families", "Family", "Noach"],
    ["אֵם", "mother", "Family", "{Bereishit|Bereishis||}"],
    ["שְׁמוֹ", "his name", "People", "{Bereishit|Bereishis||}"],
    ["הָאָדָם", "the man", "People", "{Bereishit|Bereishis||}"],
    ["בֵּן", "son", "Family", "{Bereishit|Bereishis||}"]
   ]
  }
 ],
 "early": [
  {
   "title": "Lip sounds",
   "focus": "One beat with ב ו מ פ",
   "words": [
    ["אָב", "father", "Family", "Vayigash"],
    ["אֵם", "mother", "Family", "{Bereishit|Bereishis||}"],
    ["בֵּן", "son", "Family", "{Bereishit|Bereishis||}"],
    ["בַּת", "daughter", "Family", "Noach"],
    ["פֶּה", "mouth", "Body", "{Shemot|Shemos||}"],
    ["מַה", "what", "Little words", "{Bereishit|Bereishis||}"],
    ["מִי", "who", "Little words", "{Bereishit|Bereishis||}"],
    ["בָּא", "came", "Actions", "Noach"],
    ["מִן", "from", "Little words", "{Bereishit|Bereishis||}"],
    ["יָם", "sea", "Nature", "{Bereishit|Bereishis||}"],
    ["עַם", "people", "People", "Noach"],
    ["לֵב", "heart", "Body", "Noach"],
    ["טוֹב", "good", "Describing", "{Bereishit|Bereishis||}"],
    ["פֹּה", "here", "Little words", "Vayera"],
    ["בֵּין", "between", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Tongue tip",
   "focus": "One beat with ד ט ל נ ת",
   "words": [
    ["יָד", "hand", "Body", "Vayeshev"],
    ["לֹא", "no", "Little words", "{Bereishit|Bereishis||}"],
    ["לוֹ", "to him", "Little words", "{Bereishit|Bereishis||}"],
    ["עַל", "on", "Little words", "{Bereishit|Bereishis||}"],
    ["אֶל", "to", "Little words", "{Bereishit|Bereishis||}"],
    ["עֵת", "time", "Time and numbers", "Noach"],
    ["עוֹד", "again", "Little words", "{Bereishit|Bereishis||}"],
    ["חֵן", "favor", "Describing", "{Bereishit|Bereishis||}"],
    ["תָּם", "simple", "Describing", "Vayera"],
    ["אַתְּ", "you", "Little words", "Chayei Sarah"],
    ["נָא", "please", "Little words", "Lech Lecha"],
    ["קוֹל", "voice", "Body", "{Bereishit|Bereishis||}"],
    ["גַּן", "garden", "Nature", "{Bereishit|Bereishis||}"],
    ["דָּם", "blood", "Body", "Vayeshev"],
    ["לִי", "to me", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Two beats",
   "focus": "Two syllables with lip and tongue sounds",
   "words": [
    ["מַיִם", "water", "Nature", "{Bereishit|Bereishis||}"],
    ["לֶחֶם", "bread", "Food", "{Bereishit|Bereishis||}"],
    ["בַּיִת", "house", "Home", "Noach"],
    ["מֶלֶךְ", "king", "People", "Lech Lecha"],
    ["אָדָם", "man", "People", "{Bereishit|Bereishis||}"],
    ["אֶבֶן", "stone", "Nature", "{Bereishit|Bereishis||}"],
    ["לָבָן", "white", "Describing", "Chayei Sarah"],
    ["דָּבָר", "word, thing", "Little words", "Vayera"],
    ["מָקוֹם", "place", "Places", "{Bereishit|Bereishis||}"],
    ["בָּנִים", "sons", "Family", "{Bereishit|Bereishis||}"],
    ["אִמּוֹ", "his mother", "Family", "{Bereishit|Bereishis||}"],
    ["אָבִיו", "his father", "Family", "{Bereishit|Bereishis||}"],
    ["תָּמִים", "whole", "Describing", "Noach"],
    ["נָתַן", "gave", "Actions", "Chayei Sarah"],
    ["לַיְלָה", "night", "Time and numbers", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Back of the mouth",
   "focus": "Two syllables with ג י כ ק",
   "words": [
    ["גָּדוֹל", "big", "Describing", "{Bereishit|Bereishis||}"],
    ["קֶשֶׁת", "rainbow", "Nature", "Noach"],
    ["כֹּהֵן", "kohen", "People", "Miketz"],
    ["גִּבּוֹר", "strong one", "People", "Noach"],
    ["קָדוֹשׁ", "holy", "Describing", "Yitro"],
    ["דָּגָן", "grain", "Food", "{Toldot|Toldos||}"],
    ["כָּנָף", "wing", "Body", "{Bereishit|Bereishis||}"],
    ["בֹּקֶר", "morning", "Time and numbers", "Vayera"],
    ["כֶּסֶף", "silver", "Things", "Lech Lecha"],
    ["גְּדִי", "young goat", "Animals", "Vayeshev"],
    ["רֶגֶל", "foot", "Body", "Vayishlach"],
    ["קָנֶה", "reed, branch", "Things", "Miketz"],
    ["כָּבֵד", "heavy", "Describing", "Lech Lecha"],
    ["קָרוֹב", "close", "Describing", "Vayigash"],
    ["גַּנָּב", "thief", "People", "Mishpatim"]
   ]
  },
  {
   "title": "Teeth sounds",
   "focus": "Two syllables with ז ס ש צ",
   "words": [
    ["שֶׁמֶשׁ", "sun", "Nature", "Lech Lecha"],
    ["זָהָב", "gold", "Things", "{Bereishit|Bereishis||}"],
    ["סֻלָּם", "ladder", "Things", "Vayetzei"],
    ["שָׂדֶה", "field", "Nature", "{Bereishit|Bereishis||}"],
    ["זַיִת", "olive", "Food", "Noach"],
    ["סֵפֶר", "book", "Things", "{Bereishit|Bereishis||}"],
    ["עֵשָׂו", "Esav", "People", "{Toldot|Toldos||}"],
    ["שָׁלוֹם", "peace", "Describing", "Lech Lecha"],
    ["צִפּוֹר", "bird", "Animals", "Noach"],
    ["זָקֵן", "old man", "People", "Vayera"],
    ["שֵׁשֶׁת", "six of", "Time and numbers", "Beshalach"],
    ["אִשָּׁה", "woman", "People", "{Bereishit|Bereishis||}"],
    ["שָׁנָה", "year", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["חָמֵשׁ", "five", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["יִצְחָק", "Yitzchak", "People", "Lech Lecha"]
   ]
  },
  {
   "title": "Throat and resh",
   "focus": "Two syllables with א ה ח ע ר",
   "words": [
    ["אַרְיֵה", "lion", "Animals", "Vayechi"],
    ["חָלָב", "milk", "Food", "Vayera"],
    ["הָהָר", "the mountain", "Nature", "{Shemot|Shemos||}"],
    ["רוּחַ", "wind", "Nature", "{Bereishit|Bereishis||}"],
    ["אָחִיו", "his brother", "Family", "{Bereishit|Bereishis||}"],
    ["רָחֵל", "Rachel", "People", "Vayetzei"],
    ["שָׂרָה", "Sarah", "People", "Lech Lecha"],
    ["עֶרֶב", "evening", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אֶרֶץ", "land", "Places", "{Bereishit|Bereishis||}"],
    ["עָפָר", "dust", "Nature", "{Bereishit|Bereishis||}"],
    ["אַחַר", "after", "Little words", "Noach"],
    ["נַעַר", "youth", "People", "Vayera"],
    ["אֹהֶל", "tent", "Home", "{Bereishit|Bereishis||}"],
    ["עָנָן", "cloud", "Nature", "Noach"],
    ["חֹשֶׁךְ", "darkness", "Nature", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Quick starts",
   "focus": "A sheva or chataf, then the word",
   "words": [
    ["שְׁמַע", "hear", "Actions", "Vayera"],
    ["זְקַן", "elder of", "People", "Chayei Sarah"],
    ["בְּנֵי", "sons of", "Family", "{Bereishit|Bereishis||}"],
    ["שְׁתֵּי", "two of", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["דְּבַשׁ", "honey", "Food", "Miketz"],
    ["בְּכוֹר", "firstborn", "Family", "Vayishlach"],
    ["חֲלוֹם", "dream", "Describing", "Vayera"],
    ["אֲנִי", "I", "Little words", "Noach"],
    ["חֲמוֹר", "donkey", "Animals", "Vayera"],
    ["שְׁלֹשָׁה", "three", "Time and numbers", "Noach"],
    ["בְּרָכָה", "blessing", "Describing", "Lech Lecha"],
    ["מְאֹד", "very", "Little words", "{Bereishit|Bereishis||}"],
    ["צְדָקָה", "righteousness", "Actions", "Lech Lecha"],
    ["אֱמֶת", "truth", "Describing", "Chayei Sarah"],
    ["זְאֵב", "wolf", "Animals", "Vayechi"]
   ]
  },
  {
   "title": "Three beats",
   "focus": "Three syllables",
   "words": [
    ["אַבְרָהָם", "Avraham", "People", "Lech Lecha"],
    ["יִשְׂרָאֵל", "Yisrael", "People", "Vayishlach"],
    ["מִצְרַיִם", "Egypt", "Places", "Noach"],
    ["שָׁמַיִם", "heavens", "Nature", "{Bereishit|Bereishis||}"],
    ["מִזְבֵּחַ", "altar", "Things", "Noach"],
    ["אֲדָמָה", "earth", "Nature", "{Bereishit|Bereishis||}"],
    ["בְּהֵמָה", "animal", "Animals", "{Bereishit|Bereishis||}"],
    ["עֲבֹדָה", "work", "Actions", "Vayetzei"],
    ["אֶפְרַיִם", "Efrayim", "People", "Vayechi"],
    ["מְנַשֶּׁה", "Menashe", "People", "Miketz"],
    ["יְהוּדָה", "Yehudah", "People", "Vayetzei"],
    ["רְאוּבֵן", "Reuven", "People", "Vayetzei"],
    ["בִּנְיָמִן", "Binyamin", "People", "Vayishlach"],
    ["נַפְתָּלִי", "Naftali", "People", "Vayetzei"],
    ["זְבוּלֻן", "Zevulun", "People", "Vayishlach"]
   ]
  },
  {
   "title": "Long words",
   "focus": "Four syllables or more",
   "words": [
    ["הַשָּׁמַיִם", "the heavens", "Nature", "{Bereishit|Bereishis||}"],
    ["הַמִּזְבֵּחַ", "the altar", "Things", "Lech Lecha"],
    ["וַיִּשְׁתַּחֲווּ", "and they bowed", "Actions", "Vayishlach"],
    ["מִמִּצְרַיִם", "from Egypt", "Places", "Lech Lecha"],
    ["אֲבֹתֵיכֶם", "your fathers", "Family", "Vayechi"],
    ["וַיִּתְיַצְּבוּ", "and they stood ready", "Actions", "Yitro"],
    ["הָאֲנָשִׁים", "the men", "People", "Lech Lecha"],
    ["וַאֲבָרֲכָה", "and I will bless", "Actions", "Lech Lecha"],
    ["הַמְיַלְּדֹת", "the midwives", "People", "{Shemot|Shemos||}"],
    ["הָעִבְרִיֹּת", "the Hebrew women", "People", "{Shemot|Shemos||}"],
    ["בְּסִבְלֹתָם", "in their burdens", "Actions", "{Shemot|Shemos||}"],
    ["וַיִּתְמַהְמָהּ", "and he lingered", "Actions", "Vayera"],
    ["וְהוֹצֵאתִי", "and I will take out", "Actions", "Va’eira"],
    ["וּבִשְׁפָטִים", "and with judgments", "Actions", "Va’eira"],
    ["לְדֹרֹתֵיכֶם", "for your generations", "Time and numbers", "Lech Lecha"]
   ]
  },
  {
   "title": "Review mix",
   "focus": "Words from all nine levels",
   "words": [
    ["בֵּין", "between", "Little words", "{Bereishit|Bereishis||}"],
    ["תָּם", "simple", "Describing", "Vayera"],
    ["עוֹד", "again", "Little words", "{Bereishit|Bereishis||}"],
    ["בְּנֵי", "sons of", "Family", "{Bereishit|Bereishis||}"],
    ["נָתַן", "gave", "Actions", "Chayei Sarah"],
    ["רוּחַ", "wind", "Nature", "{Bereishit|Bereishis||}"],
    ["זַיִת", "olive", "Food", "Noach"],
    ["גְּדִי", "young goat", "Animals", "Vayeshev"],
    ["יָם", "sea", "Nature", "{Bereishit|Bereishis||}"],
    ["אִמּוֹ", "his mother", "Family", "{Bereishit|Bereishis||}"],
    ["אֲדָמָה", "earth", "Nature", "{Bereishit|Bereishis||}"],
    ["בְּרָכָה", "blessing", "Describing", "Lech Lecha"],
    ["בְּסִבְלֹתָם", "in their burdens", "Actions", "{Shemot|Shemos||}"],
    ["בְּכוֹר", "firstborn", "Family", "Vayishlach"],
    ["אֶפְרַיִם", "Efrayim", "People", "Vayechi"]
   ]
  }
 ],
 "fifth": [
  {
   "title": "Lip sounds",
   "focus": "One beat with ב ו מ פ",
   "words": [
    ["אָב", "father", "Family", "Vayigash"],
    ["אֵם", "mother", "Family", "{Bereishit|Bereishis||}"],
    ["בֵּן", "son", "Family", "{Bereishit|Bereishis||}"],
    ["בַּת", "daughter", "Family", "Noach"],
    ["פֶּה", "mouth", "Body", "{Shemot|Shemos||}"],
    ["מַה", "what", "Little words", "{Bereishit|Bereishis||}"],
    ["מִי", "who", "Little words", "{Bereishit|Bereishis||}"],
    ["בָּא", "came", "Actions", "Noach"],
    ["מִן", "from", "Little words", "{Bereishit|Bereishis||}"],
    ["יָם", "sea", "Nature", "{Bereishit|Bereishis||}"],
    ["עַם", "people", "People", "Noach"],
    ["לֵב", "heart", "Body", "Noach"],
    ["טוֹב", "good", "Describing", "{Bereishit|Bereishis||}"],
    ["פֹּה", "here", "Little words", "Vayera"],
    ["בֵּין", "between", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Tongue tip",
   "focus": "One beat with ד ט ל נ ת",
   "words": [
    ["יָד", "hand", "Body", "Vayeshev"],
    ["לֹא", "no", "Little words", "{Bereishit|Bereishis||}"],
    ["לוֹ", "to him", "Little words", "{Bereishit|Bereishis||}"],
    ["עַל", "on", "Little words", "{Bereishit|Bereishis||}"],
    ["אֶל", "to", "Little words", "{Bereishit|Bereishis||}"],
    ["עֵת", "time", "Time and numbers", "Noach"],
    ["עוֹד", "again", "Little words", "{Bereishit|Bereishis||}"],
    ["חֵן", "favor", "Describing", "{Bereishit|Bereishis||}"],
    ["תָּם", "simple", "Describing", "Vayera"],
    ["אַתְּ", "you", "Little words", "Chayei Sarah"],
    ["נָא", "please", "Little words", "Lech Lecha"],
    ["קוֹל", "voice", "Body", "{Bereishit|Bereishis||}"],
    ["גַּן", "garden", "Nature", "{Bereishit|Bereishis||}"],
    ["דָּם", "blood", "Body", "Vayeshev"],
    ["לִי", "to me", "Little words", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Two beats",
   "focus": "Two syllables with lip and tongue sounds",
   "words": [
    ["מַיִם", "water", "Nature", "{Bereishit|Bereishis||}"],
    ["לֶחֶם", "bread", "Food", "{Bereishit|Bereishis||}"],
    ["בַּיִת", "house", "Home", "Noach"],
    ["מֶלֶךְ", "king", "People", "Lech Lecha"],
    ["אָדָם", "man", "People", "{Bereishit|Bereishis||}"],
    ["אֶבֶן", "stone", "Nature", "{Bereishit|Bereishis||}"],
    ["לָבָן", "white", "Describing", "Chayei Sarah"],
    ["דָּבָר", "word, thing", "Little words", "Vayera"],
    ["מָקוֹם", "place", "Places", "{Bereishit|Bereishis||}"],
    ["בָּנִים", "sons", "Family", "{Bereishit|Bereishis||}"],
    ["אִמּוֹ", "his mother", "Family", "{Bereishit|Bereishis||}"],
    ["אָבִיו", "his father", "Family", "{Bereishit|Bereishis||}"],
    ["תָּמִים", "whole", "Describing", "Noach"],
    ["נָתַן", "gave", "Actions", "Chayei Sarah"],
    ["לַיְלָה", "night", "Time and numbers", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Back of the mouth",
   "focus": "Two syllables with ג י כ ק",
   "words": [
    ["גָּדוֹל", "big", "Describing", "{Bereishit|Bereishis||}"],
    ["קֶשֶׁת", "rainbow", "Nature", "Noach"],
    ["כֹּהֵן", "kohen", "People", "Miketz"],
    ["גִּבּוֹר", "strong one", "People", "Noach"],
    ["קָדוֹשׁ", "holy", "Describing", "Yitro"],
    ["דָּגָן", "grain", "Food", "{Toldot|Toldos||}"],
    ["כָּנָף", "wing", "Body", "{Bereishit|Bereishis||}"],
    ["בֹּקֶר", "morning", "Time and numbers", "Vayera"],
    ["כֶּסֶף", "silver", "Things", "Lech Lecha"],
    ["גְּדִי", "young goat", "Animals", "Vayeshev"],
    ["רֶגֶל", "foot", "Body", "Vayishlach"],
    ["קָנֶה", "reed, branch", "Things", "Miketz"],
    ["כָּבֵד", "heavy", "Describing", "Lech Lecha"],
    ["קָרוֹב", "close", "Describing", "Vayigash"],
    ["גַּנָּב", "thief", "People", "Mishpatim"]
   ]
  },
  {
   "title": "Teeth sounds",
   "focus": "Two syllables with ז ס ש צ",
   "words": [
    ["שֶׁמֶשׁ", "sun", "Nature", "Lech Lecha"],
    ["זָהָב", "gold", "Things", "{Bereishit|Bereishis||}"],
    ["סֻלָּם", "ladder", "Things", "Vayetzei"],
    ["שָׂדֶה", "field", "Nature", "{Bereishit|Bereishis||}"],
    ["זַיִת", "olive", "Food", "Noach"],
    ["סֵפֶר", "book", "Things", "{Bereishit|Bereishis||}"],
    ["עֵשָׂו", "Esav", "People", "{Toldot|Toldos||}"],
    ["שָׁלוֹם", "peace", "Describing", "Lech Lecha"],
    ["צִפּוֹר", "bird", "Animals", "Noach"],
    ["זָקֵן", "old man", "People", "Vayera"],
    ["שֵׁשֶׁת", "six of", "Time and numbers", "Beshalach"],
    ["אִשָּׁה", "woman", "People", "{Bereishit|Bereishis||}"],
    ["שָׁנָה", "year", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["חָמֵשׁ", "five", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["יִצְחָק", "Yitzchak", "People", "Lech Lecha"]
   ]
  },
  {
   "title": "Throat and resh",
   "focus": "Two syllables with א ה ח ע ר",
   "words": [
    ["אַרְיֵה", "lion", "Animals", "Vayechi"],
    ["חָלָב", "milk", "Food", "Vayera"],
    ["הָהָר", "the mountain", "Nature", "{Shemot|Shemos||}"],
    ["רוּחַ", "wind", "Nature", "{Bereishit|Bereishis||}"],
    ["אָחִיו", "his brother", "Family", "{Bereishit|Bereishis||}"],
    ["רָחֵל", "Rachel", "People", "Vayetzei"],
    ["שָׂרָה", "Sarah", "People", "Lech Lecha"],
    ["עֶרֶב", "evening", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["אֶרֶץ", "land", "Places", "{Bereishit|Bereishis||}"],
    ["עָפָר", "dust", "Nature", "{Bereishit|Bereishis||}"],
    ["אַחַר", "after", "Little words", "Noach"],
    ["נַעַר", "youth", "People", "Vayera"],
    ["אֹהֶל", "tent", "Home", "{Bereishit|Bereishis||}"],
    ["עָנָן", "cloud", "Nature", "Noach"],
    ["חֹשֶׁךְ", "darkness", "Nature", "{Bereishit|Bereishis||}"]
   ]
  },
  {
   "title": "Quick starts",
   "focus": "A sheva or chataf, then the word",
   "words": [
    ["שְׁמַע", "hear", "Actions", "Vayera"],
    ["זְקַן", "elder of", "People", "Chayei Sarah"],
    ["בְּנֵי", "sons of", "Family", "{Bereishit|Bereishis||}"],
    ["שְׁתֵּי", "two of", "Time and numbers", "{Bereishit|Bereishis||}"],
    ["דְּבַשׁ", "honey", "Food", "Miketz"],
    ["בְּכוֹר", "firstborn", "Family", "Vayishlach"],
    ["חֲלוֹם", "dream", "Describing", "Vayera"],
    ["אֲנִי", "I", "Little words", "Noach"],
    ["חֲמוֹר", "donkey", "Animals", "Vayera"],
    ["שְׁלֹשָׁה", "three", "Time and numbers", "Noach"],
    ["בְּרָכָה", "blessing", "Describing", "Lech Lecha"],
    ["מְאֹד", "very", "Little words", "{Bereishit|Bereishis||}"],
    ["צְדָקָה", "righteousness", "Actions", "Lech Lecha"],
    ["אֱמֶת", "truth", "Describing", "Chayei Sarah"],
    ["זְאֵב", "wolf", "Animals", "Vayechi"]
   ]
  },
  {
   "title": "Three beats",
   "focus": "Three syllables",
   "words": [
    ["אַבְרָהָם", "Avraham", "People", "Lech Lecha"],
    ["יִשְׂרָאֵל", "Yisrael", "People", "Vayishlach"],
    ["מִצְרַיִם", "Egypt", "Places", "Noach"],
    ["שָׁמַיִם", "heavens", "Nature", "{Bereishit|Bereishis||}"],
    ["מִזְבֵּחַ", "altar", "Things", "Noach"],
    ["אֲדָמָה", "earth", "Nature", "{Bereishit|Bereishis||}"],
    ["בְּהֵמָה", "animal", "Animals", "{Bereishit|Bereishis||}"],
    ["עֲבֹדָה", "work", "Actions", "Vayetzei"],
    ["אֶפְרַיִם", "Efrayim", "People", "Vayechi"],
    ["מְנַשֶּׁה", "Menashe", "People", "Miketz"],
    ["יְהוּדָה", "Yehudah", "People", "Vayetzei"],
    ["רְאוּבֵן", "Reuven", "People", "Vayetzei"],
    ["בִּנְיָמִן", "Binyamin", "People", "Vayishlach"],
    ["נַפְתָּלִי", "Naftali", "People", "Vayetzei"],
    ["זְבוּלֻן", "Zevulun", "People", "Vayishlach"]
   ]
  },
  {
   "title": "Long words",
   "focus": "Four syllables or more",
   "words": [
    ["הַשָּׁמַיִם", "the heavens", "Nature", "{Bereishit|Bereishis||}"],
    ["הַמִּזְבֵּחַ", "the altar", "Things", "Lech Lecha"],
    ["וַיִּשְׁתַּחֲווּ", "and they bowed", "Actions", "Vayishlach"],
    ["מִמִּצְרַיִם", "from Egypt", "Places", "Lech Lecha"],
    ["אֲבֹתֵיכֶם", "your fathers", "Family", "Vayechi"],
    ["וַיִּתְיַצְּבוּ", "and they stood ready", "Actions", "Yitro"],
    ["הָאֲנָשִׁים", "the men", "People", "Lech Lecha"],
    ["וַאֲבָרֲכָה", "and I will bless", "Actions", "Lech Lecha"],
    ["הַמְיַלְּדֹת", "the midwives", "People", "{Shemot|Shemos||}"],
    ["הָעִבְרִיֹּת", "the Hebrew women", "People", "{Shemot|Shemos||}"],
    ["בְּסִבְלֹתָם", "in their burdens", "Actions", "{Shemot|Shemos||}"],
    ["וַיִּתְמַהְמָהּ", "and he lingered", "Actions", "Vayera"],
    ["וְהוֹצֵאתִי", "and I will take out", "Actions", "Va’eira"],
    ["וּבִשְׁפָטִים", "and with judgments", "Actions", "Va’eira"],
    ["לְדֹרֹתֵיכֶם", "for your generations", "Time and numbers", "Lech Lecha"]
   ]
  },
  {
   "title": "Gemara words",
   "focus": "Aramaic, the language of the Gemara",
   "words": [
    ["גְּמָרָא", "learning, Gemara", "Little words", "Gemara"],
    ["סוּגְיָא", "topic of discussion", "Little words", "Gemara"],
    ["תַּנָּא", "a teacher of the Mishnah", "Little words", "Gemara"],
    ["אָמַר", "said", "Little words", "Gemara"],
    ["מָר", "master, sir", "Little words", "Gemara"],
    ["הָכָא", "here", "Little words", "Gemara"],
    ["הָתָם", "there", "Little words", "Gemara"],
    ["הָכִי", "so, thus", "Little words", "Gemara"],
    ["מַאי", "what", "Little words", "Gemara"],
    ["מְנָלַן", "from where do we know", "Little words", "Gemara"],
    ["קָשְׁיָא", "a difficulty", "Little words", "Gemara"],
    ["תֵּיקוּ", "let it stand", "Little words", "Gemara"],
    ["פְּשִׁיטָא", "it is obvious", "Little words", "Gemara"],
    ["מִילְּתָא", "a matter", "Little words", "Gemara"],
    ["תָּא שְׁמַע", "come and hear", "Phrases", "Gemara"]
   ]
  }
 ],
 "middle": [
  {
   "title": "Lip sounds",
   "focus": "One beat with ב ו מ פ",
   "words": [
    ["אָב", "father", "Family", "Bamidbar"],
    ["בֵּן", "son", "Family", "Tazria"],
    ["בַּת", "daughter", "Family", "Shemini"],
    ["מַה", "what", "Little words", "Behar"],
    ["מִי", "who", "Little words", "Ki Tisa"],
    ["מִן", "from", "Little words", "Terumah"],
    ["יָם", "sea", "Nature", "Terumah"],
    ["עַם", "people", "People", "Ki Tisa"],
    ["טוֹב", "good", "Describing", "{Bechukotai|Bechukosai||}"],
    ["שֵׁם", "name", "People", "Ki Tisa"],
    ["יוֹם", "day", "Time and numbers", "Tetzaveh"],
    ["פֶּה", "mouth", "Body", "Beha’alotcha"],
    ["מוֹת", "death", "Time and numbers", "Ki Tisa"],
    ["בּוֹ", "in it", "Little words", "Pekudei"],
    ["אִם", "if", "Little words", "Tetzaveh"]
   ]
  },
  {
   "title": "Tongue tip",
   "focus": "One beat with ד ט ל נ ת",
   "words": [
    ["נֵר", "lamp", "Things", "Tetzaveh"],
    ["יָד", "hand", "Body", "Ki Tisa"],
    ["דָּם", "blood", "Body", "Tetzaveh"],
    ["דָּן", "Dan", "People", "Bamidbar"],
    ["טַל", "dew", "Nature", "Beha’alotcha"],
    ["אֵל", "these", "Little words", "Ki Tisa"],
    ["עַל", "on", "Little words", "Terumah"],
    ["לֹא", "no", "Little words", "Terumah"],
    ["דַּל", "poor", "Describing", "Ki Tisa"],
    ["עֵת", "time", "Time and numbers", "{Acharei Mot|Acharei Mos||}"],
    ["דּוֹר", "generation", "Time and numbers", "{Matot|Matos||}"],
    ["הִין", "a liquid measure", "Time and numbers", "Tetzaveh"],
    ["נָא", "please", "Little words", "Ki Tisa"],
    ["אֵין", "there is not", "Little words", "Ki Tisa"],
    ["אַל", "do not", "Little words", "Ki Tisa"]
   ]
  },
  {
   "title": "Two beats",
   "focus": "Two syllables with lip and tongue sounds",
   "words": [
    ["תָּמִיד", "always", "Time and numbers", "Terumah"],
    ["מִנְחָה", "flour offering", "Food", "Tetzaveh"],
    ["דֶּגֶל", "flag", "Things", "Bamidbar"],
    ["מַטֶּה", "staff, tribe", "Things", "Bamidbar"],
    ["לֵוִי", "Levi", "People", "Ki Tisa"],
    ["נָזִיר", "nazir", "People", "Naso"],
    ["תּוֹדָה", "thanks", "Actions", "Tzav"],
    ["אָשָׁם", "guilt offering", "Things", "Vayikra"],
    ["עוֹלָה", "rising offering", "Things", "Pinchas"],
    ["מוֹעֵד", "meeting, festival", "Time and numbers", "Tetzaveh"],
    ["פָּנָיו", "his face", "Body", "Tetzaveh"],
    ["אֵפוֹד", "apron", "Things", "Tetzaveh"],
    ["דָּבָר", "word, thing", "Little words", "Tetzaveh"],
    ["אַמָּה", "cubit", "Time and numbers", "Terumah"],
    ["מַיִם", "water", "Nature", "Ki Tisa"]
   ]
  },
  {
   "title": "Back of the mouth",
   "focus": "Two syllables with ג י כ ק",
   "words": [
    ["כֹּהֵן", "kohen", "People", "Tetzaveh"],
    ["קָדוֹשׁ", "holy", "Describing", "Tzav"],
    ["כִּיּוֹר", "washbasin", "Things", "Ki Tisa"],
    ["קָרְבָּן", "offering", "Things", "Vayikra"],
    ["כְּלִי", "vessel", "Things", "Vayakhel"],
    ["קֶרֶשׁ", "board", "Things", "Terumah"],
    ["שֶׁקֶל", "shekel", "Time and numbers", "Ki Tisa"],
    ["כִּכָּר", "talent", "Time and numbers", "Terumah"],
    ["כָּלֵב", "Kalev", "People", "Shelach"],
    ["קֹרַח", "Korach", "People", "Korach"],
    ["בָּלָק", "Balak", "People", "Balak"],
    ["קָהָל", "assembly", "People", "Vayikra"],
    ["אֶשְׁכֹּל", "cluster", "Food", "Shelach"],
    ["כֶּבֶשׂ", "lamb", "Animals", "Tetzaveh"],
    ["כָּנָף", "corner", "Body", "Shelach"]
   ]
  },
  {
   "title": "Teeth sounds",
   "focus": "Two syllables with ז ס ש צ",
   "words": [
    ["מִשְׁכָּן", "Mishkan", "Home", "Terumah"],
    ["סִינַי", "Sinai", "Places", "Ki Tisa"],
    ["צִיצִת", "tzitzit", "Things", "Shelach"],
    ["שׁוֹפָר", "shofar", "Things", "Behar"],
    ["שָׂעִיר", "goat", "Animals", "Vayikra"],
    ["שַׁבָּת", "Shabbat", "Time and numbers", "Ki Tisa"],
    ["שִׁטִּים", "acacia wood", "Things", "Terumah"],
    ["מָסָךְ", "screen", "Home", "Terumah"],
    ["כֶּסֶף", "silver", "Things", "Terumah"],
    ["נָשִׂיא", "leader", "People", "Vayikra"],
    ["צָפוֹן", "north", "Places", "Terumah"],
    ["שְׂלָו", "quail", "Animals", "Beha’alotcha"],
    ["שֶׁמֶן", "oil", "Food", "Terumah"],
    ["בָּשָׂר", "meat", "Food", "Tzav"],
    ["סֹלֶת", "fine flour", "Food", "Tetzaveh"]
   ]
  },
  {
   "title": "Throat and resh",
   "focus": "Two syllables with א ה ח ע ר",
   "words": [
    ["חֹשֶׁן", "breastplate", "Things", "Terumah"],
    ["הָעָם", "the people", "People", "Ki Tisa"],
    ["עֵדָה", "community", "People", "Ki Tisa"],
    ["חַטָּאת", "sin offering", "Things", "Tetzaveh"],
    ["עֶרֶב", "evening", "Time and numbers", "Tetzaveh"],
    ["חָדָשׁ", "new", "Describing", "{Bechukotai|Bechukosai||}"],
    ["עִזִּים", "goats", "Animals", "Terumah"],
    ["אַרְצוֹ", "his land", "Places", "{Chukat|Chukas||}"],
    ["רֵיחַ", "smell", "Nature", "Tetzaveh"],
    ["אַחַת", "one", "Time and numbers", "Terumah"],
    ["עָנָן", "cloud", "Nature", "Ki Tisa"],
    ["חֹדֶשׁ", "month", "Time and numbers", "Ki Tisa"],
    ["עֵרֶךְ", "value", "Time and numbers", "Pekudei"],
    ["אֵזוֹב", "hyssop", "Nature", "{Chukat|Chukas||}"],
    ["חָזֶה", "chest", "Body", "Tetzaveh"]
   ]
  },
  {
   "title": "Quick starts",
   "focus": "A sheva or chataf, then the word",
   "words": [
    ["מְעִיל", "robe", "Things", "Tetzaveh"],
    ["בְּגָדִים", "clothes", "Things", "Tetzaveh"],
    ["שְׁנַיִם", "two", "Time and numbers", "Terumah"],
    ["לְוִיִּם", "Leviim", "People", "Pekudei"],
    ["תְּכֵלֶת", "blue wool", "Things", "Terumah"],
    ["תְּרוּמָה", "gift", "Things", "Terumah"],
    ["בְּשָׂמִים", "spices", "Things", "Terumah"],
    ["קְטֹרֶת", "incense", "Things", "Terumah"],
    ["יְרִיעָה", "curtain", "Home", "Terumah"],
    ["בְּכוֹר", "firstborn", "Family", "Ki Tisa"],
    ["בְּרִית", "covenant", "Describing", "Ki Tisa"],
    ["מְאֹד", "very", "Little words", "Beha’alotcha"],
    ["חֲצֹצְרֹת", "trumpets", "Things", "Beha’alotcha"],
    ["אֲדָנִים", "sockets", "Things", "Terumah"],
    ["אֱמֹר", "say", "Actions", "Ki Tisa"]
   ]
  },
  {
   "title": "Three beats",
   "focus": "Three syllables",
   "words": [
    ["מִדְבָּרָה", "to the desert", "Places", "{Acharei Mot|Acharei Mos||}"],
    ["אִיתָמָר", "Itamar", "People", "Tetzaveh"],
    ["מִלֻּאִים", "inauguration", "Actions", "Terumah"],
    ["כֹּהֲנִים", "kohanim", "People", "Vayikra"],
    ["הַשֻּׁלְחָן", "the table", "Home", "Terumah"],
    ["הַמִּשְׁכָּן", "the Mishkan", "Home", "Terumah"],
    ["מִשְׁמֶרֶת", "watch, duty", "Actions", "Tzav"],
    ["קָרְבָּנוֹ", "his offering", "Things", "Vayikra"],
    ["אֲבִיהוּא", "Avihu", "People", "Tetzaveh"],
    ["נְתַנְאֵל", "Netanel", "People", "Bamidbar"],
    ["מִסְפָּרָם", "their number", "Time and numbers", "Shelach"],
    ["שְׁבִיעִי", "seventh", "Time and numbers", "Ki Tisa"],
    ["שְׁמִינִי", "eighth", "Time and numbers", "Shemini"],
    ["עֲשִׂירִי", "tenth", "Time and numbers", "{Bechukotai|Bechukosai||}"],
    ["תְּמִימִים", "without blemish", "Describing", "Metzora"]
   ]
  },
  {
   "title": "Long words",
   "focus": "Four syllables or more",
   "words": [
    ["לְמִשְׁפְּחֹתָם", "by their families", "Family", "Bamidbar"],
    ["בְּהַעֲלֹתְךָ", "when you light", "Actions", "Beha’alotcha"],
    ["וְהִקְרִיבוֹ", "and he shall offer it", "Actions", "Vayikra"],
    ["מִזְבַּח הָעֹלָה", "altar of rising offerings", "Things", "Ki Tisa"],
    ["לְדֹרֹתֵיכֶם", "for your generations", "Time and numbers", "Tetzaveh"],
    ["וְהִתְוַדָּה", "and he shall confess", "Actions", "Vayikra"],
    ["וּבְנֵי יִשְׂרָאֵל", "and the children of Israel", "People", "Emor"],
    ["וְהִתְקַדִּשְׁתֶּם", "and you shall make yourselves holy", "Actions", "Shemini"],
    ["וּבְהַעֲלֹת", "and when he lights", "Actions", "Tetzaveh"],
    ["וַיַּעֲבִירוּ", "and they passed", "Actions", "Vayakhel"],
    ["הַמִּזְבֵּחָה", "to the altar", "Things", "Tetzaveh"],
    ["וְהִקְטִירוֹ", "and he shall burn it", "Actions", "Vayikra"],
    ["אֲחֻזַּתְכֶם", "your holding", "Places", "Metzora"],
    ["בְּחֻקֹּתַי", "in My laws", "Actions", "{Bechukotai|Bechukosai||}"],
    ["הָאֱמֹרִי", "the Emorite", "People", "Ki Tisa"]
   ]
  },
  {
   "title": "Gemara words",
   "focus": "Aramaic, the language of the Gemara",
   "words": [
    ["גְּמָרָא", "learning, Gemara", "Little words", "Gemara"],
    ["סוּגְיָא", "topic of discussion", "Little words", "Gemara"],
    ["תַּנָּא", "a teacher of the Mishnah", "Little words", "Gemara"],
    ["אָמַר", "said", "Little words", "Gemara"],
    ["מָר", "master, sir", "Little words", "Gemara"],
    ["הָכָא", "here", "Little words", "Gemara"],
    ["הָתָם", "there", "Little words", "Gemara"],
    ["הָכִי", "so, thus", "Little words", "Gemara"],
    ["מַאי", "what", "Little words", "Gemara"],
    ["מְנָלַן", "from where do we know", "Little words", "Gemara"],
    ["קָשְׁיָא", "a difficulty", "Little words", "Gemara"],
    ["תֵּיקוּ", "let it stand", "Little words", "Gemara"],
    ["פְּשִׁיטָא", "it is obvious", "Little words", "Gemara"],
    ["מִילְּתָא", "a matter", "Little words", "Gemara"],
    ["תָּא שְׁמַע", "come and hear", "Phrases", "Gemara"]
   ]
  }
 ],
 "high": [
  {
   "title": "Lip sounds",
   "focus": "One beat with ב ו מ פ",
   "words": [
    ["בֵּן", "son", "Family", "Ki Teitzei"],
    ["בַּת", "daughter", "Family", "Re’eh"],
    ["מִי", "who", "Little words", "Va’etchanan"],
    ["מִן", "from", "Little words", "Devarim"],
    ["יָם", "sea", "Nature", "Devarim"],
    ["עַם", "people", "People", "Devarim"],
    ["טוֹב", "good", "Describing", "Devarim"],
    ["שֵׁם", "name", "People", "Va’etchanan"],
    ["יוֹם", "day", "Time and numbers", "Devarim"],
    ["לֵב", "heart", "Body", "Va’etchanan"],
    ["בּוֹ", "in it", "Little words", "Devarim"],
    ["אִם", "if", "Little words", "Devarim"],
    ["גַּם", "also", "Little words", "Devarim"],
    ["פֶּן", "lest", "Little words", "Va’etchanan"],
    ["בָּם", "in them", "Little words", "Devarim"]
   ]
  },
  {
   "title": "Tongue tip",
   "focus": "One beat with ד ט ל נ ת",
   "words": [
    ["טַל", "dew", "Nature", "Ha’azinu"],
    ["דָּם", "blood", "Body", "Re’eh"],
    ["עַד", "witness, until", "Little words", "Devarim"],
    ["עַל", "on", "Little words", "Devarim"],
    ["לֹא", "no", "Little words", "Devarim"],
    ["הֵן", "behold", "Little words", "Va’etchanan"],
    ["יָד", "hand", "Body", "Va’etchanan"],
    ["עֵת", "time", "Time and numbers", "Devarim"],
    ["נָא", "please", "Little words", "Va’etchanan"],
    ["דָּן", "Dan", "People", "Ki Tavo"],
    ["לִי", "to me", "Little words", "Devarim"],
    ["דּוֹר", "generation", "Time and numbers", "Devarim"],
    ["אֵין", "there is not", "Little words", "Va’etchanan"],
    ["קוֹל", "voice", "Body", "Devarim"],
    ["לֵךְ", "go", "Actions", "Va’etchanan"]
   ]
  },
  {
   "title": "Two beats",
   "focus": "Two syllables with lip and tongue sounds",
   "words": [
    ["מָטָר", "rain", "Nature", "Eikev"],
    ["תָּמִים", "whole", "Describing", "Shoftim"],
    ["נַחַל", "stream", "Nature", "Devarim"],
    ["דָּגָן", "grain", "Food", "Ki Tavo"],
    ["אָלָה", "oath", "Describing", "Nitzavim"],
    ["דָּבָר", "word", "Little words", "Devarim"],
    ["נֶדֶר", "vow", "Actions", "Ki Teitzei"],
    ["אָדָם", "man", "People", "Va’etchanan"],
    ["לֵוִי", "Levi", "People", "Eikev"],
    ["מוֹאָב", "Moav", "Places", "Devarim"],
    ["נָבִיא", "prophet", "People", "Re’eh"],
    ["אַתָּה", "you", "Little words", "Devarim"],
    ["בָּתִּים", "houses", "Home", "Va’etchanan"],
    ["מָוֶת", "death", "Time and numbers", "Shoftim"],
    ["דֶּלֶת", "door", "Home", "Re’eh"]
   ]
  },
  {
   "title": "Back of the mouth",
   "focus": "Two syllables with ג י כ ק",
   "words": [
    ["גָּדוֹל", "big", "Describing", "Devarim"],
    ["קָדוֹשׁ", "holy", "Describing", "Va’etchanan"],
    ["כָּנָף", "corner", "Body", "Va’etchanan"],
    ["כֹּהֵן", "kohen", "People", "Shoftim"],
    ["קָהָל", "assembly", "People", "Eikev"],
    ["גִּלְעָד", "Gilad", "Places", "Devarim"],
    ["בִּקְעָה", "valley", "Places", "Eikev"],
    ["כָּלֵב", "Kalev", "People", "Devarim"],
    ["קָרוֹב", "close", "Describing", "Ki Teitzei"],
    ["כִּכָּר", "loaf, plain", "Places", "{Vezot Haberachah|Vezos Haberachah||}"],
    ["כֶּרֶם", "vineyard", "Nature", "Shoftim"],
    ["כֶּסֶף", "silver", "Things", "Devarim"],
    ["קָמָה", "standing grain", "Nature", "Re’eh"],
    ["מַכּוֹת", "blows", "Describing", "Ki Tavo"],
    ["גְּבוּל", "border", "Places", "Devarim"]
   ]
  },
  {
   "title": "Teeth sounds",
   "focus": "Two syllables with ז ס ש צ",
   "words": [
    ["שֹׁחַד", "bribe", "Things", "Eikev"],
    ["שָׁלוֹם", "peace", "Describing", "Devarim"],
    ["שִׁירָה", "song", "Actions", "Vayeilech"],
    ["זָקֵן", "old man", "People", "Ki Tavo"],
    ["צְבִי", "deer", "Animals", "Re’eh"],
    ["שֵׂעִיר", "Seir", "Places", "Devarim"],
    ["שָׂדֶה", "field", "Nature", "Eikev"],
    ["מִשְׁנֶה", "a copy", "Things", "Re’eh"],
    ["סִינַי", "Sinai", "Places", "{Vezot Haberachah|Vezos Haberachah||}"],
    ["שֹׁפְטִים", "judges", "People", "Shoftim"],
    ["שֹׁטְרִים", "officers", "People", "Devarim"],
    ["זִקְנֵי", "elders of", "People", "Shoftim"],
    ["שָׁנִים", "years", "Time and numbers", "Re’eh"],
    ["אִשָּׁה", "woman", "People", "Shoftim"],
    ["שֶׁמֶשׁ", "sun", "Nature", "Va’etchanan"]
   ]
  },
  {
   "title": "Throat and resh",
   "focus": "Two syllables with א ה ח ע ר",
   "words": [
    ["עֶרֶב", "evening", "Time and numbers", "Re’eh"],
    ["אַיָּל", "deer", "Animals", "Re’eh"],
    ["עָנִי", "poor person", "People", "Ki Teitzei"],
    ["חָדָשׁ", "new", "Describing", "Shoftim"],
    ["אַרְצוֹ", "his land", "Places", "Devarim"],
    ["עֵדִים", "witnesses", "People", "Shoftim"],
    ["הָעָם", "the people", "People", "Devarim"],
    ["חַיִּים", "life", "Describing", "Va’etchanan"],
    ["עָרִים", "cities", "Places", "Devarim"],
    ["חָרְמָה", "Chormah", "Places", "Devarim"],
    ["חֵלֶב", "fat", "Food", "Ha’azinu"],
    ["רֵאשִׁית", "first fruit", "Food", "Shoftim"],
    ["עֶבֶד", "servant", "People", "Va’etchanan"],
    ["אֵיפָה", "a measure", "Time and numbers", "Ki Teitzei"],
    ["עֹלֶה", "going up", "Actions", "Ha’azinu"]
   ]
  },
  {
   "title": "Quick starts",
   "focus": "A sheva or chataf, then the word",
   "words": [
    ["בְּרָכָה", "blessing", "Describing", "Re’eh"],
    ["קְלָלָה", "curse", "Describing", "Re’eh"],
    ["שְׁמַע", "hear", "Actions", "Va’etchanan"],
    ["בְּכוֹר", "firstborn", "Family", "Re’eh"],
    ["שְׁנַת", "year of", "Time and numbers", "Re’eh"],
    ["צְדָקָה", "righteousness", "Actions", "Va’etchanan"],
    ["חֲלוֹם", "dream", "Describing", "Re’eh"],
    ["אֱמֶת", "truth", "Describing", "Re’eh"],
    ["שְׁמִטָּה", "release", "Time and numbers", "Re’eh"],
    ["דְּבָרִים", "words", "Little words", "Devarim"],
    ["נְבֵלָה", "carcass", "Things", "Re’eh"],
    ["לְבָבְךָ", "your heart", "Body", "Va’etchanan"],
    ["זְקֵנִים", "elders", "People", "Ki Teitzei"],
    ["מְאֹדֶךָ", "your might", "Describing", "Va’etchanan"],
    ["אֲבָנִים", "stones", "Nature", "Va’etchanan"]
   ]
  },
  {
   "title": "Three beats",
   "focus": "Three syllables",
   "words": [
    ["מִלְחָמָה", "war", "Actions", "Devarim"],
    ["מִשְׁפָּטִים", "laws", "Actions", "Va’etchanan"],
    ["הַנּוֹרָא", "the awesome", "Describing", "Devarim"],
    ["אַלְמָנָה", "widow", "People", "Eikev"],
    ["יִשְׂרָאֵל", "Yisrael", "People", "Devarim"],
    ["הַיַּרְדֵּן", "the Jordan", "Places", "Devarim"],
    ["עֲשִׂירִי", "tenth", "Time and numbers", "Ki Teitzei"],
    ["מַעֲשֵׂר", "tithe", "Time and numbers", "Ki Tavo"],
    ["אֲדָמָה", "earth", "Nature", "Va’etchanan"],
    ["בְּנֵיכֶם", "your children", "Family", "Devarim"],
    ["יָמֶיךָ", "your days", "Time and numbers", "Va’etchanan"],
    ["מִשְׁפָּחָה", "family", "Family", "Nitzavim"],
    ["מְנוּחָה", "rest", "Describing", "Re’eh"],
    ["נַחֲלָה", "inheritance", "Places", "Va’etchanan"],
    ["הַמָּקוֹם", "the place", "Places", "Devarim"]
   ]
  },
  {
   "title": "Long words",
   "focus": "Four syllables or more",
   "words": [
    ["וָאֶתְחַנַּן", "and I pleaded", "Actions", "Va’etchanan"],
    ["אֲבֹתֵינוּ", "our fathers", "Family", "Va’etchanan"],
    ["וּבְשָׁכְבְּךָ", "and when you lie down", "Actions", "Va’etchanan"],
    ["וּבְקוּמֶךָ", "and when you rise", "Actions", "Va’etchanan"],
    ["וּבְלֶכְתְּךָ", "and when you walk", "Actions", "Va’etchanan"],
    ["בְּשִׁבְתְּךָ", "when you sit", "Actions", "Va’etchanan"],
    ["וְשִׁנַּנְתָּם", "and you shall teach them", "Actions", "Va’etchanan"],
    ["וְדִבַּרְתָּ", "and you shall speak", "Actions", "Va’etchanan"],
    ["וְאָהַבְתָּ", "and you shall love", "Actions", "Va’etchanan"],
    ["וְזָכַרְתָּ", "and you shall remember", "Actions", "Va’etchanan"],
    ["וְשָׂמַחְתָּ", "and you shall be happy", "Actions", "Re’eh"],
    ["וּבֵרַכְתָּ", "and you shall bless", "Actions", "Eikev"],
    ["הַשָּׁמַיִם", "the heavens", "Nature", "Devarim"],
    ["לְטוֹטָפֹת", "as tefillin", "Things", "Eikev"],
    ["וּבִשְׁעָרֶיךָ", "and on your gates", "Home", "Va’etchanan"]
   ]
  },
  {
   "title": "Gemara words",
   "focus": "Aramaic, the language of the Gemara",
   "words": [
    ["גְּמָרָא", "learning, Gemara", "Little words", "Gemara"],
    ["סוּגְיָא", "topic of discussion", "Little words", "Gemara"],
    ["תַּנָּא", "a teacher of the Mishnah", "Little words", "Gemara"],
    ["אָמַר", "said", "Little words", "Gemara"],
    ["מָר", "master, sir", "Little words", "Gemara"],
    ["הָכָא", "here", "Little words", "Gemara"],
    ["הָתָם", "there", "Little words", "Gemara"],
    ["הָכִי", "so, thus", "Little words", "Gemara"],
    ["מַאי", "what", "Little words", "Gemara"],
    ["מְנָלַן", "from where do we know", "Little words", "Gemara"],
    ["קָשְׁיָא", "a difficulty", "Little words", "Gemara"],
    ["תֵּיקוּ", "let it stand", "Little words", "Gemara"],
    ["פְּשִׁיטָא", "it is obvious", "Little words", "Gemara"],
    ["מִילְּתָא", "a matter", "Little words", "Gemara"],
    ["תָּא שְׁמַע", "come and hear", "Phrases", "Gemara"]
   ]
  }
 ]
};
