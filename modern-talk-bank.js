// The conversation bank: 798 conversations of six or eight lines, made from 121 scripts. modern-talks.js reads it, and it is loaded when it is needed.
// # topic (its place in talkTopics) | level, 1 to 14 | title. = the two people; the learner is the second. A and B are their lines, O another answer
// that the learner can give first, and R what the other person says to it. Every * line is one conversation: its words go in {0}, {1} and so on.
// Progress is saved by the place of a script and of its * line, so add new ones at the end.
const talkTopics = [
  ["👋", "First words", "מִלִּים רִאשׁוֹנוֹת"],
  ["🏠", "Home and family", "בַּיִת וּמִשְׁפָּחָה"],
  ["🍎", "Food and cooking", "אֹכֶל וּבִשּׁוּל"],
  ["📚", "School and books", "בֵּית סֵפֶר וּסְפָרִים"],
  ["🛒", "Shopping and money", "קְנִיּוֹת וְכֶסֶף"],
  ["🚌", "In the city", "בָּעִיר"],
  ["✈️", "Trips and Israel", "טִיּוּלִים בָּאָרֶץ"],
  ["🤝", "Friends and feelings", "חֲבֵרִים וּרְגָשׁוֹת"],
  ["🩺", "Health and safety", "בְּרִיאוּת"],
  ["🕯️", "Shabbat, holidays, Torah", "שַׁבָּת, חַגִּים וְתוֹרָה"],
  ["💛", "Helping others", "עֶזְרָה לַזּוּלַת"],
  ["🐾", "Animals and nature", "חַיּוֹת וָטֶבַע"],
  ["🎨", "Sports, music and art", "סְפּוֹרְט, מוּזִיקָה וְאָמָּנוּת"],
  ["⏰", "Time and plans", "זְמַן וְתָכְנִיּוֹת"],
  ["🔎", "Lost things and puzzles", "אֲבֵדוֹת וְחִידוֹת"],
  ["💼", "Work", "עֲבוֹדָה"],
  ["💡", "Science and technology", "מַדָּע וְטֶכְנוֹלוֹגְיָה"],
  ["💭", "Opinions and news", "דֵּעוֹת וַחֲדָשׁוֹת"]
];
const talkBankText = `#2|2|Food and eating
= אַבָּא|דָּנִי
A מָה אַתָּה רוֹצֶה לֶאֱכֹל?|What do you want to eat?
B אֲנִי רוֹצֶה {0}|I want {1}
A עִם מָה?|With what?
B עִם {2}, בְּבַקָּשָׁה|With {3}, please
A בְּסֵדֶר. אַתָּה עוֹזֵר לִי?|All right. Will you help me?
B כֵּן, אֲנִי אָבִיא אֶת הַצַּלַּחַת|Yes, I’ll bring the plate
O מָה יֵשׁ בַּבַּיִת?|What is there at home?
R כִּמְעַט הַכֹּל! מָה בָּא לְךָ?|Almost everything! What do you feel like?
*לֶחֶם|bread|גְּבִינָה|cheese
*בֵּיצָה|an egg|סָלָט|salad
*אֹרֶז|rice|עוֹף|chicken
*פִּיתָה|a pita|חוּמוּס|hummus
*מָרָק|soup|לֶחֶם|bread
*פַּסְטָה|pasta|רֹטֶב עַגְבָנִיּוֹת|tomato sauce
*דָּג|fish|תַּפּוּחֵי אֲדָמָה|potatoes
*פַּנְקֵייק|a pancake|דְּבַשׁ|honey
#2|4|Food and eating
= הַמּוֹכֵר|נוֹעָה
A שָׁלוֹם, מָה לָתֵת לָךְ?|Hello, what can I give you?
B אֶפְשָׁר קִילוֹ {0}?|May I have a kilo of {1}?
A בְּבַקָּשָׁה. הַיּוֹם הֵם בְּמִבְצָע|Here you are. Today they are on sale
B יֹפִי! כַּמָּה זֶה עוֹלֶה?|Great! How much does it cost?
A {2} שְׁקָלִים. עוֹד מַשֶּׁהוּ?|It is {3} shekels. Anything else?
B לֹא תּוֹדָה, זֶה הַכֹּל|No thank you, that’s all
A שָׁבוּעַ טוֹב, וּבְתֵאָבוֹן!|Have a good week, and enjoy!
B תּוֹדָה רַבָּה, לְהִתְרָאוֹת|Thank you very much, goodbye
O מָה טָרִי הַיּוֹם?|What is fresh today?
R הַכֹּל הִגִּיעַ הַבֹּקֶר! מָה אַתְּ מְחַפֶּשֶׂת?|Everything came this morning! What are you looking for?
*תַּפּוּחִים|apples|שִׁבְעָה|seven
*תַּפּוּזִים|oranges|חֲמִשָּׁה|five
*עֲנָבִים|grapes|שְׁנֵים עָשָׂר|twelve
*מְלָפְפוֹנִים|cucumbers|שִׁשָּׁה|six
*אֲגָסִים|pears|תִּשְׁעָה|nine
*בְּצָלִים|onions|אַרְבָּעָה|four
*אֲפַרְסְקִים|peaches|עֲשָׂרָה|ten
*תְּמָרִים|dates|עֶשְׂרִים|twenty
#2|6|Food and eating
= הַמֶּלְצַר|יוֹסִי
A עֶרֶב טוֹב, הֶחְלַטְתָּ מָה לְהַזְמִין?|Good evening, have you decided what to order?
B כֵּן, אֲנִי אֶקַּח {0}|Yes, I’ll take {1}
A מְצֻיָּן. וּמָה בַּצַּד?|Excellent. And what on the side?
B {2}, בְּבַקָּשָׁה, וּמַיִם קָרִים|{3}, please, and cold water
A זֶה יִהְיֶה מוּכָן בְּעוֹד רֶבַע שָׁעָה|It will be ready in a quarter of an hour
B אֵין בְּעָיָה, אֲנִי לֹא מְמַהֵר|No problem, I’m not in a hurry
A רוֹצֶה קִנּוּחַ אַחַר כָּךְ?|Do you want dessert afterwards?
B בֶּטַח! {4}, אִם יֵשׁ|Sure! {5}, if there is any
O עֲדַיִן לֹא, הַכֹּל נִרְאֶה טוֹב|Not yet, everything looks good
R אֲנִי מֵבִין אוֹתְךָ! אֶפְשָׁר לְהַמְלִיץ?|I understand you! May I recommend something?
*שְׁנִיצֶל|schnitzel|פִּירֶה|Mashed potatoes|עוּגַת תַּפּוּחִים|Apple cake
*סְטֵייק|a steak|סָלָט יָרֹק|Green salad|סוֹרְבֶּה לִימוֹן|Lemon sorbet
*דָּג אָפוּי|baked fish|אֹרֶז לָבָן|White rice|פֵּרוֹת טְרִיִּים|Fresh fruit
*הַמְבּוּרְגֶּר|a hamburger|צִ׳יפְּס|French fries|עוּגַת שׁוֹקוֹלָד|Chocolate cake
*קְצִיצוֹת בְּרֹטֶב|meatballs in sauce|קוּסְקוּס|Couscous|אֲבַטִּיחַ|Watermelon
*חֲצִי עוֹף|half a chicken|תַּפּוּחֵי אֲדָמָה|Potatoes|עוּגַת גֶּזֶר|Carrot cake
#2|5|Food and eating
= אִמָּא|שָׂרָה
A בּוֹאִי נָכִין יַחַד {0}|Let’s make {1} together
B בְּשִׂמְחָה! מָה צָרִיךְ?|Gladly! What do we need?
A צָרִיךְ {2}|We need {3}
B מָצָאתִי הַכֹּל בַּמִּטְבָּח|I found everything in the kitchen
A עַכְשָׁו תְּעַרְבְּבִי לְאַט|Now mix slowly
B כָּכָה? זֶה נִרְאֶה טוֹב|Like this? It looks good
A מְצֻיָּן! וּמִי יִטְעַם רִאשׁוֹן?|Excellent! And who will taste first?
B אֲנִי! אֲנִי עָזַרְתִּי הֲכִי הַרְבֵּה|Me! I helped the most
O יֵשׁ לִי שִׁעוּרִים, אִמָּא|I have homework, Mother
R זֶה לוֹקֵחַ רַק חֲצִי שָׁעָה. תָּבוֹאִי?|It only takes half an hour. Will you come?
*עוּגִיּוֹת|cookies|קֶמַח, סֻכָּר וּבֵיצִים|flour, sugar and eggs
*סָלָט פֵּרוֹת|fruit salad|תַּפּוּחִים, בָּנָנוֹת וְתַפּוּז|apples, bananas and an orange
*מְרַק יְרָקוֹת|vegetable soup|גֶּזֶר, בָּצָל וְקִשּׁוּא|carrots, onion and zucchini
*חַלָּה|challah|קֶמַח, שְׁמָרִים וּמַיִם|flour, yeast and water
*לִימוֹנָדָה|lemonade|לִימוֹנִים, סֻכָּר וּמַיִם|lemons, sugar and water
*פַּשְׁטִידָה|a quiche|בֵּיצִים, גְּבִינָה וּבְּרוֹקוֹלִי|eggs, cheese and broccoli
*לְבִיבוֹת|latkes|תַּפּוּחֵי אֲדָמָה וּבֵיצִים|potatoes and eggs
#4|5|Clothes and shopping
= הַמּוֹכֶרֶת|חַנָּה
A שָׁלוֹם, אֶפְשָׁר לַעֲזֹר לָךְ?|Hello, may I help you?
B כֵּן, אֲנִי מְחַפֶּשֶׂת {0}|Yes, I’m looking for {1}
A בְּאֵיזֶה צֶבַע?|In what color?
B {2}, אִם אֶפְשָׁר|{3}, if possible
A הִנֵּה, תִּמְדְּדִי אֶת זֶה|Here, try this on
B זֶה מַתְאִים לִי בְּדִיּוּק!|It fits me exactly!
A לָשִׂים לָךְ בְּשַׂקִּית?|Should I put it in a bag for you?
B כֵּן, תּוֹדָה. זֹאת מַתָּנָה לֶחָג|Yes, thank you. It’s a present for the holiday
O אֲנִי רַק מִסְתַּכֶּלֶת|I’m only looking
R בְּבַקָּשָׁה! יֵשׁ מַשֶּׁהוּ מְיֻחָד שֶׁאַתְּ מְחַפֶּשֶׂת?|Please do! Is there something special you’re looking for?
*חֲצָאִית|a skirt|כָּחֹל|Blue
*סְוֶדֶר חַם|a warm sweater|אָפֹר|Gray
*נַעֲלַיִם לְשַׁבָּת|Shabbat shoes|שָׁחֹר|Black
*מְעִיל גֶּשֶׁם|a raincoat|יָרֹק|Green
*תִּיק לְבֵית הַסֵּפֶר|a school bag|סָגֹל|Purple
*חֻלְצָה לְבָנָה|a white shirt|לָבָן וְלֹא צָהֹב|White and not yellow
*צָעִיף|a scarf|אָדֹם|Red
*כּוֹבַע לַחֹרֶף|a winter hat|חוּם|Brown
#4|6|Clothes and shopping
= יוֹסִי|הַמּוֹכֵר
A קָנִיתִי פֹּה {0} וְיֵשׁ בְּעָיָה|I bought {1} here and there’s a problem
B אֲנִי מִצְטַעֵר. מָה הַבְּעָיָה?|I’m sorry. What is the problem?
A {2}|{3}
B יֵשׁ לְךָ קַבָּלָה?|Do you have a receipt?
A כֵּן, הִנֵּה הִיא|Yes, here it is
B אֶפְשָׁר לְהַחְלִיף אוֹ לְקַבֵּל כֶּסֶף|You can exchange it or get your money back
A אֲנִי מַעֲדִיף לְהַחְלִיף|I prefer to exchange
B בְּסֵדֶר, אֲנִי מֵבִיא חָדָשׁ|All right, I’m bringing a new one
O מָתַי קָנִיתָ אוֹתוֹ?|When did you buy it?
R לִפְנֵי שָׁלֹשׁ יָמִים. הוּא לֹא בְּסֵדֶר|Three days ago. It isn’t right
*שָׁעוֹן|a watch|הוּא לֹא עוֹבֵד|It doesn’t work
*מְעִיל|a coat|הוּא קָטָן עָלַי|It’s too small for me
*סֵפֶר|a book|חֲסֵרִים בּוֹ דַּפִּים|It has missing pages
*פָּנָס|a flashlight|הָאוֹר חַלָּשׁ מְאוֹד|The light is very weak
*תִּיק|a bag|הָרוֹכְסָן נִתְקַע|The zipper got stuck
*כִּסֵּא|a chair|הָרֶגֶל שֶׁלּוֹ שְׁבוּרָה|Its leg is broken
#5|3|Getting around
= אִישׁ|נֹעַם
A סְלִיחָה, אֵיךְ מַגִּיעִים {0}?|Excuse me, how do you get {1}?
B לֵךְ יָשָׁר, וְאָז {2}|Go straight, and then {3}
A זֶה רָחוֹק מִפֹּה?|Is it far from here?
B לֹא, {4} דַּקּוֹת בָּרֶגֶל|No, {5} minutes on foot
A יֵשׁ גַּם אוֹטוֹבּוּס?|Is there a bus too?
B כֵּן, הַתַּחֲנָה מִמּוּל|Yes, the stop is across the street
A תּוֹדָה רַבָּה לְךָ!|Thank you very much!
B בְּבַקָּשָׁה, דֶּרֶךְ צְלֵחָה|You’re welcome, have a good trip
O גַּם אֲנִי הוֹלֵךְ לְשָׁם!|I’m going there too!
R נֶהֱדָר! אָז מָה הַדֶּרֶךְ?|Wonderful! So what is the way?
*לַדֹּאַר|to the post office|יָמִינָה|right|חָמֵשׁ|five
*לַסִּפְרִיָּה|to the library|שְׂמֹאלָה|left|עֶשֶׂר|ten
*לַשּׁוּק|to the market|יָמִינָה בָּרַמְזוֹר|right at the traffic light|שֶׁבַע|seven
*לְבֵית הַחוֹלִים|to the hospital|שְׂמֹאלָה בַּכִּכָּר|left at the traffic circle|שְׁמוֹנֶה|eight
*לַבְּרֵכָה|to the pool|יָמִינָה אַחֲרֵי הַגַּן|right after the park|אַרְבַּע|four
*לַמּוּזֵאוֹן|to the museum|שְׂמֹאלָה לְיַד הַבַּנְק|left by the bank|שֵׁשׁ|six
*לְתַחֲנַת הָרַכֶּבֶת|to the train station|יָמִינָה בָּרְחוֹב הַשֵּׁנִי|right at the second street|תֵּשַׁע|nine
*לַכֹּתֶל|to the Western Wall|שְׂמֹאלָה בַּשַּׁעַר|left at the gate|שָׁלֹשׁ|three
#5|5|Getting around
= הַפְּקִידָה|אֵלִי
A תַּחֲנַת הָרַכֶּבֶת, שָׁלוֹם|Train station, hello
B שָׁלוֹם, מָתַי הָרַכֶּבֶת {0}?|Hello, when is the train {1}?
A הָרַכֶּבֶת הַבָּאָה יוֹצֵאת {6}|The next train leaves at {3}
B מֵאֵיזֶה רָצִיף?|From which platform?
A מֵרָצִיף {4}. אַתָּה צָרִיךְ כַּרְטִיס?|From platform {5}. Do you need a ticket?
B כֵּן, כַּרְטִיס הָלוֹךְ וָשׁוּב|Yes, a round-trip ticket
A הִנֵּה הַכַּרְטִיס. נְסִיעָה טוֹבָה!|Here is the ticket. Have a good trip!
B תּוֹדָה, אֲנִי כְּבָר רָץ!|Thank you, I’m already running!
O הִגַּעְתִּי בַּזְּמַן?|Did I arrive on time?
R זֶה תָּלוּי. לְאָן אַתָּה נוֹסֵעַ?|It depends. Where are you going?
*לְחֵיפָה|to Haifa|שֶׁבַע וָחֵצִי|seven thirty|שְׁתַּיִם|two|בְּשֶׁבַע וָחֵצִי
*לִירוּשָׁלַיִם|to Jerusalem|שְׁמוֹנֶה וָרֶבַע|eight fifteen|אַחַת|one|בִּשְׁמוֹנֶה וָרֶבַע
*לְעַכּוֹ|to Akko|עֶשֶׂר|ten|שָׁלֹשׁ|three|בְּעֶשֶׂר
*לִבְאֵר שֶׁבַע|to Be’er Sheva|תֵּשַׁע וָחֵצִי|nine thirty|אַרְבַּע|four|בְּתֵשַׁע וָחֵצִי
*לִנְתַנְיָה|to Netanya|שֵׁשׁ|six|חָמֵשׁ|five|בְּשֵׁשׁ
*לְאַשְׁדּוֹד|to Ashdod|אַחַת וָרֶבַע|one fifteen|שֵׁשׁ|six|בְּאַחַת וָרֶבַע
#5|7|Getting around
= אִמָּא|דָּוִד
A אֵיפֹה אַתָּה? כְּבָר מְאֻחָר|Where are you? It’s already late
B אֲנִי תָּקוּעַ {0}|I’m stuck {1}
A מָה קָרָה?|What happened?
B {2}|{3}
A אַתָּה צָרִיךְ שֶׁאָבוֹא לָקַחַת אוֹתְךָ?|Do you need me to come and pick you up?
B לֹא, אֲנִי אַגִּיעַ בְּעוֹד חֲצִי שָׁעָה|No, I’ll arrive in half an hour
A טוֹב, הָאֹכֶל מְחַכֶּה לְךָ|Good, the food is waiting for you
B תּוֹדָה, אִמָּא, שִׁמְרִי לִי מָנָה גְּדוֹלָה!|Thank you, Mother, save me a big portion!
O אַל תִּדְאֲגִי, אִמָּא|Don’t worry, Mother
R אֲנִי קְצָת דּוֹאֶגֶת. אֵיפֹה אַתָּה?|I’m a little worried. Where are you?
*בַּתַּחֲנָה|at the station|הָאוֹטוֹבּוּס לֹא הִגִּיעַ|The bus didn’t come
*בָּרַכֶּבֶת|on the train|הָרַכֶּבֶת עָצְרָה בַּדֶּרֶךְ|The train stopped on the way
*בַּכְּבִישׁ|on the road|יֵשׁ פְּקָק אָרֹךְ|There is a long traffic jam
*בָּעִיר|in the city|יוֹרֵד גֶּשֶׁם חָזָק|It’s raining hard
*אֵצֶל אֲרִי|at Ari’s|יֵשׁ לִי תֶּקֶר בָּאוֹפַנַּיִם|I have a flat tire on my bicycle
*בַּסִּפְרִיָּה|at the library|שָׁכַחְתִּי לְהִסְתַּכֵּל בַּשָּׁעוֹן|I forgot to look at the clock
#1|2|Home and family
= סַבְתָּא|מִרְיָם
A מִי עוֹשֶׂה אֶת הָרַעַשׁ?|Who is making the noise?
B זֶה {0}, סַבְתָּא|It’s {1}, Grandmother
A מָה הוּא עוֹשֶׂה?|What is he doing?
B הוּא {2}|He is {3}
A אֵיזֶה יֶלֶד!|What a boy!
B כֵּן, וְהוּא שָׂמֵחַ מְאוֹד|Yes, and he is very happy
O אֵיזֶה רַעַשׁ?|What noise?
R מֵהַחֶדֶר! אַתְּ לֹא שׁוֹמַעַת?|From the room! Don’t you hear?
*הַתִּינוֹק|the baby|מְשַׂחֵק עִם הַסִּיר|playing with the pot
*יוֹסִי|Yossi|קוֹפֵץ עַל הַמִּטָּה|jumping on the bed
*אֲרִי|Ari|שָׁר בְּקוֹל גָּדוֹל|singing in a loud voice
*דָּנִי|Danny|בּוֹנֶה מִגְדָּל|building a tower
*אַבָּא|Father|מְתַקֵּן אֶת הַדֶּלֶת|fixing the door
*דָּוִד|David|מְחַפֵּשׂ אֶת הַנַּעַל|looking for his shoe
*נֹעַם|Noam|רָץ בַּמַּדְרֵגוֹת|running on the stairs
*הָאָח שֶׁלִּי|my brother|מְנַגֵּן בְּתֹף|playing a drum
#1|4|Home and family
= אִמָּא|יוֹסִי
A הַחֶדֶר שֶׁלְּךָ לֹא מְסֻדָּר|Your room isn’t tidy
B אֲנִי יוֹדֵעַ, אֲנִי מְסַדֵּר עַכְשָׁו|I know, I’m tidying now
A מָה {0} עוֹשֶׂה עַל הָרִצְפָּה?|What is {1} doing on the floor?
B סְלִיחָה, הוּא צָרִיךְ לִהְיוֹת {2}|Sorry, it should be {3}
A וּמָה יֵשׁ מִתַּחַת לַמִּטָּה?|And what is under the bed?
B אוֹי! מָצָאתִי {4}|Oh! I found {5}
A אֵיזֶה מַזָּל שֶׁסִּדַּרְתָּ!|How lucky that you tidied up!
B נָכוֹן, חִפַּשְׂתִּי אוֹתוֹ שָׁבוּעַ!|True, I looked for it for a week!
O אֲבָל אֲנִי אוֹהֵב אוֹתוֹ כָּכָה!|But I like it this way!
R וְאֵיפֹה תֵּשֵׁב? אֵין מָקוֹם!|And where will you sit? There’s no room!
*הַמְּעִיל|the coat|בָּאָרוֹן|in the closet|אֶת הַשָּׁעוֹן|the watch
*הַסֵּפֶר|the book|עַל הַמַּדָּף|on the shelf|אֶת הָעִפָּרוֹן שֶׁלִּי|my pencil
*הַכַּדּוּר|the ball|בֶּחָצֵר|in the yard|אֶת הַמַּפְתֵּחַ|the key
*הַתִּיק|the bag|לְיַד הַדֶּלֶת|by the door|אֶת הָאַרְנָק|the wallet
*הַכּוֹבַע|the hat|עַל הַוָּו|on the hook|אֶת הַגֶּרֶב הַשֵּׁנִי|the other sock
*הַצַּלַּחַת|the plate|בַּמִּטְבָּח|in the kitchen|אֶת הַפָּנָס|the flashlight
*הָאֲפוּדָה|the sweater|בַּמְּגֵרָה|in the drawer|אֶת הַסַּרְגֵּל|the ruler
#1|5|Home and family
= אַבָּא|רִבְקָה
A מָחָר {0} בָּאִים אֵלֵינוּ|Tomorrow {1} are coming to us
B אֵיזֶה יֹפִי! מָתַי הֵם מַגִּיעִים?|How lovely! When do they arrive?
A {2}. צָרִיךְ לְהָכִין הַכֹּל|{3}. We need to prepare everything
B אֲנִי יְכוֹלָה {4}|I can {5}
A תּוֹדָה, זֹאת עֶזְרָה גְּדוֹלָה|Thank you, that’s a big help
B וְאֵיפֹה הֵם יִישְׁנוּ?|And where will they sleep?
A בַּחֶדֶר שֶׁלָּךְ, אִם זֶה בְּסֵדֶר|In your room, if that’s all right
B בֶּטַח! אֲנִי אִישַׁן בַּסָּלוֹן|Sure! I’ll sleep in the living room
O כַּמָּה אֲנָשִׁים?|How many people?
R אַרְבָּעָה. יִהְיֶה שָׂמֵחַ! מָה אַתְּ אוֹמֶרֶת?|Four. It will be fun! What do you say?
*סַבָּא וְסַבְתָּא|Grandfather and Grandmother|בַּצָּהֳרַיִם|At noon|לֶאֱפוֹת עוּגָה|bake a cake
*הַדּוֹדִים מֵחֵיפָה|the uncle and aunt from Haifa|בָּעֶרֶב|In the evening|לִשְׁטֹף אֶת הַכֵּלִים|wash the dishes
*הָאַחִים שֶׁל אִמָּא|Mother’s brothers|לִפְנֵי שַׁבָּת|Before Shabbat|לְסַדֵּר אֶת הַסָּלוֹן|tidy the living room
*חֲבֵרִים מֵחוּץ לָאָרֶץ|friends from abroad|בַּבֹּקֶר|In the morning|לְהָכִין סָלָט|make a salad
*הַשְּׁכֵנִים הַחֲדָשִׁים|the new neighbors|בְּשֵׁשׁ|At six|לַעֲרֹךְ אֶת הַשֻּׁלְחָן|set the table
*בְּנֵי הַדּוֹדִים|the cousins|אַחֲרֵי הַצָּהֳרַיִם|In the afternoon|לִקְנוֹת שְׁתִיָּה|buy drinks
#1|7|Home and family
= רוּת|חַנָּה
A מָה קָרָה בַּמִּטְבָּח?|What happened in the kitchen?
B {0}|{1}
A אוֹי לֹא! הִתְקַשַּׁרְתְּ לְמִישֶׁהוּ?|Oh no! Did you call someone?
B כֵּן, {2} בָּא בְּעוֹד שָׁעָה|Yes, {3} is coming in an hour
A וּבֵינְתַיִם, מָה עוֹשִׂים?|And meanwhile, what do we do?
B {4}|{5}
A אֲנִי אֶעֱזֹר לָךְ. אֵיפֹה הַמַּגֶּבֶת?|I’ll help you. Where is the towel?
B תּוֹדָה, הִיא לְיַד הַכִּיּוֹר|Thank you, it’s next to the sink
O כְּלוּם, הַכֹּל בִּשְׁלִיטָה|Nothing, everything is under control
R אֲנִי רוֹאָה מַיִם עַל הָרִצְפָּה! מָה קָרָה?|I see water on the floor! What happened?
*הַצִּנּוֹר דּוֹלֵף|The pipe is leaking|הַשְּׁרַבְרָב|the plumber|סוֹגְרִים אֶת הַבֶּרֶז הָרָאשִׁי|We close the main tap
*הַמְּקָרֵר הִתְקַלְקֵל|The refrigerator broke|הַטֶּכְנַאי|the technician|שָׂמִים אֶת הָאֹכֶל אֵצֶל הַשְּׁכֵנָה|We put the food at the neighbor’s
*הַכִּיּוֹר סָתוּם|The sink is blocked|הַשָּׁכֵן|the neighbor|לֹא פּוֹתְחִים אֶת הַמַּיִם|We don’t open the water
*הַמַּדִּיחַ הִצִּיף אֶת הָרִצְפָּה|The dishwasher flooded the floor|אַבָּא|Father|מְנַגְּבִים לִפְנֵי שֶׁמִּישֶׁהוּ מַחֲלִיק|We wipe before someone slips
*הַחַלּוֹן נִשְׁבַּר|The window broke|בַּעַל הַבַּיִת|the landlord|מַרְחִיקִים אֶת הַיְלָדִים|We keep the children away
#3|2|School
= הַמּוֹרָה|נוֹעָה
A מִי לֹא בָּא הַיּוֹם?|Who didn’t come today?
B {0} לֹא פֹּה, הַמּוֹרָה|{1} isn’t here, teacher
A אַתְּ יוֹדַעַת לָמָּה?|Do you know why?
B כֵּן, {2}|Yes, {3}
A אוֹי! אַתְּ יְכוֹלָה לְהָבִיא לָהּ אֶת הַדַּף?|Oh! Can you bring her the page?
B כֵּן, אֲנִי גָּרָה לְיָדָהּ|Yes, I live next to her
O כֻּלָּן פֹּה, נִרְאֶה לִי|Everyone is here, I think
R אֲנִי רוֹאָה כִּסֵּא רֵיק. שֶׁל מִי הוּא?|I see an empty chair. Whose is it?
*מִרְיָם|Miriam|הִיא חוֹלָה|she is sick
*שָׂרָה|Sarah|כּוֹאֶבֶת לָהּ הַבֶּטֶן|her stomach hurts
*חַנָּה|Chana|הִיא אֵצֶל סַבְתָּא|she is at Grandmother’s
*רִבְקָה|Rivka|הִיא אֵצֶל הָרוֹפֵא|she is at the doctor
*רוּת|Ruth|יֵשׁ לָהּ חֹם|she has a fever
*דִּינָה|Dina|הִיא נָסְעָה עִם אִמָּא|she traveled with her mother
*לֵאָה|Leah|כּוֹאֵב לָהּ הַגָּרוֹן|her throat hurts
*אֶסְתֵּר|Esther|יֵשׁ לָהּ אָח חָדָשׁ!|she has a new brother!
#3|4|School
= אֲרִי|דָּנִי
A שָׁכַחְתִּי {0}. יֵשׁ לְךָ?|I forgot {1}. Do you have one?
B כֵּן, הִנֵּה. בִּשְׁבִיל אֵיזֶה שִׁעוּר?|Yes, here. For which lesson?
A בִּשְׁבִיל {2}|For {3}
B אֲנִי אוֹהֵב אֶת הַשִּׁעוּר הַזֶּה|I like that lesson
A גַּם אֲנִי. אַחְזִיר לְךָ בַּהַפְסָקָה|Me too. I’ll return it to you at recess
B אֵין בְּעָיָה, יֵשׁ לִי עוֹד אֶחָד|No problem, I have another one
O שׁוּב? גַּם אֶתְמוֹל!|Again? Yesterday too!
R אֲנִי יוֹדֵעַ… בֶּאֱמֶת, יֵשׁ לְךָ עוֹד?|I know… really, do you have another?
*עִפָּרוֹן|a pencil|חֶשְׁבּוֹן|math
*מַחַק|an eraser|כְּתִיבָה|writing
*סַרְגֵּל|a ruler|הַנְדָּסָה|geometry
*עֵט|a pen|אַנְגְּלִית|English
*סִדּוּר|a siddur|תְּפִלָּה|prayer
*חֻמָּשׁ|a Chumash|פָּרָשַׁת הַשָּׁבוּעַ|the weekly parsha
*צֶבַע כָּחֹל|a blue crayon|צִיּוּר|drawing
*דֶּבֶק|glue|מְלָאכָה|crafts
#3|6|School
= דָּוִד|אֵלִי
A הֵבַנְתָּ אֶת הַשִּׁעוּר {6}?|Did you understand the lesson in {1}?
B אֶת רֹב הַשִּׁעוּר. {2} הָיָה קָשֶׁה|Most of it. {3} was hard
A גַּם לִי! נִלְמַד יַחַד?|For me too! Shall we study together?
B בְּשִׂמְחָה. מָתַי נוֹחַ לְךָ?|Gladly. When is it convenient for you?
A {4}, אַחֲרֵי אֲרוּחַת הַצָּהֳרַיִם|{5}, after lunch
B מְצֻיָּן, אֲנִי אָבִיא אֶת הַמַּחְבֶּרֶת|Excellent, I’ll bring the notebook
A וַאֲנִי אָבִיא עוּגִיּוֹת!|And I’ll bring cookies!
B אָז בָּטוּחַ שֶׁנַּצְלִיחַ!|Then we’ll surely succeed!
O הָיִיתִי קְצָת עָיֵף בַּשִּׁעוּר|I was a little tired in the lesson
R גַּם אֲנִי! אֲבָל מַשֶּׁהוּ הֵבַנְתָּ?|Me too! But did you understand something?
*הִיסְטוֹרְיָה|history|הַחֵלֶק עַל בַּיִת שֵׁנִי|The part about the Second Temple|מָחָר|Tomorrow|בְּהִיסְטוֹרְיָה
*מַדָּעִים|science|הַנִּסּוּי עִם הַמַּיִם|The experiment with the water|בְּיוֹם שְׁלִישִׁי|On Tuesday|בְּמַדָּעִים
*דִּקְדּוּק|grammar|הַבִּנְיָן הָאַחֲרוֹן|The last binyan|הַיּוֹם|Today|בְּדִקְדּוּק
*חֶשְׁבּוֹן|math|הַתַּרְגִּיל הָאַחֲרוֹן|The last exercise|בְּיוֹם רְבִיעִי|On Wednesday|בְּחֶשְׁבּוֹן
*גֵּאוֹגְרַפְיָה|geography|הַשֵּׁם שֶׁל הַנַּחַל|The name of the stream|בְּיוֹם רִאשׁוֹן|On Sunday|בְּגֵאוֹגְרַפְיָה
*מִשְׁנָה|Mishnah|הַמִּקְרֶה הַשֵּׁנִי|The second case|מָחָר|Tomorrow|בְּמִשְׁנָה
#3|8|School
= הַמּוֹרֶה|שִׁמְעוֹן
A עַל אֵיזֶה נוֹשֵׂא תִּכְתֹּב אֶת הָעֲבוֹדָה?|On what topic will you write the paper?
B הֶחְלַטְתִּי לִכְתֹּב עַל {0}|I decided to write about {1}
A נוֹשֵׂא מְעַנְיֵן. לָמָּה בָּחַרְתָּ בּוֹ?|An interesting topic. Why did you choose it?
B כִּי {2}|Because {3}
A אֵיפֹה תְּחַפֵּשׂ מֵידָע?|Where will you look for information?
B בַּסִּפְרִיָּה, וְגַם {4}|At the library, and also {5}
A מְצֻיָּן. תָּבִיא לִי טְיוּטָה בְּיוֹם חֲמִישִׁי|Excellent. Bring me a draft on Thursday
B בְּסֵדֶר, הִיא תִּהְיֶה מוּכָנָה|All right, it will be ready
O אֲנִי מִתְלַבֵּט בֵּין שְׁנַיִם|I’m torn between two
R אָז בְּחַר אֶת מָה שֶׁמְּסַקְרֵן אוֹתְךָ|Then choose what makes you curious
*הַכֹּתֶל הַמַּעֲרָבִי|the Western Wall|בִּקַּרְתִּי שָׁם בַּקַּיִץ|I visited there in the summer|אֲדַבֵּר עִם מַדְרִיךְ|I’ll speak with a guide
*דְּבוֹרִים|bees|סַבָּא שֶׁלִּי מְגַדֵּל אוֹתָן|my grandfather raises them|אֶשְׁאַל אֶת סַבָּא|I’ll ask Grandfather
*הָרַכֶּבֶת הָרִאשׁוֹנָה בָּאָרֶץ|the first train in Israel|אֲנִי אוֹהֵב רַכָּבוֹת|I love trains|בַּמּוּזֵאוֹן|at the museum
*יָם הַמֶּלַח|the Dead Sea|הוּא הוֹלֵךְ וְקָטֵן|it is getting smaller|בְּעִתּוֹנִים יְשָׁנִים|in old newspapers
*הָרַמְבַּ״ם|the Rambam|הוּא הָיָה גַּם רוֹפֵא|he was also a doctor|אֵצֶל הָרַב שֶׁלִּי|with my rabbi
*מַפּוֹת עַתִּיקוֹת|ancient maps|מָצָאתִי אַחַת בַּעֲלִיַּת הַגַּג|I found one in the attic|בָּאַרְכִיּוֹן שֶׁל הָעִיר|at the city archive
*הָעִבְרִית הַחֲדָשָׁה|modern Hebrew|מְעַנְיֵן אוֹתִי אֵיךְ נוֹצָרוֹת מִלִּים|it interests me how words are made|בָּאֲתָר שֶׁל הָאָקָדֶמְיָה|on the Academy’s site
#8|3|Health
= אִמָּא|אֲרִי
A לָמָּה אַתָּה לֹא אוֹכֵל?|Why aren’t you eating?
B {0}|{1}
A מִמָּתַי?|Since when?
B מֵאֶתְמוֹל בָּעֶרֶב|Since yesterday evening
A אֲנִי אֶתֵּן לְךָ {2}|I’ll give you {3}
B תּוֹדָה, אִמָּא. אֲנִי צָרִיךְ לִישֹׁן?|Thank you, Mother. Do I need to sleep?
A כֵּן, תָּנוּחַ קְצָת וְתַרְגִּישׁ טוֹב|Yes, rest a little and feel well
B בְּסֵדֶר, לַיְלָה טוֹב|All right, good night
O אֲנִי לֹא רָעֵב|I’m not hungry
R אַתָּה תָּמִיד רָעֵב! כּוֹאֵב לְךָ מַשֶּׁהוּ?|You’re always hungry! Does something hurt you?
*כּוֹאֵב לִי הַגָּרוֹן|My throat hurts|תֵּה עִם דְּבַשׁ|tea with honey
*כּוֹאֵב לִי הָרֹאשׁ|My head hurts|כּוֹס מַיִם|a glass of water
*כּוֹאֶבֶת לִי הַבֶּטֶן|My stomach hurts|תֵּה חַם|hot tea
*כּוֹאֶבֶת לִי הַשֵּׁן|My tooth hurts|מָרָק רַךְ|soft soup
*אֲנִי מְצֻנָּן|I have a cold|מָרָק עוֹף|chicken soup
*קַר לִי מְאוֹד|I’m very cold|שְׂמִיכָה חַמָּה|a warm blanket
#8|6|Health
= הָרוֹפֵא|מִרְיָם
A שָׁלוֹם, מָה מֵבִיא אוֹתָךְ אֵלַי?|Hello, what brings you to me?
B {0}|{1}
A מָתַי זֶה הִתְחִיל?|When did it start?
B {2}|{3}
A אֲנִי אֶבְדֹּק… זֶה לֹא רְצִינִי|I’ll check… it isn’t serious
B בָּרוּךְ הַשֵּׁם! אָז מָה לַעֲשׂוֹת?|Thank God! So what should I do?
A {4}|{5}
B תּוֹדָה רַבָּה, דּוֹקְטוֹר|Thank you very much, Doctor
O אִמָּא שָׁלְחָה אוֹתִי|Mother sent me
R אִמָּא חֲכָמָה! וּמָה כּוֹאֵב לָךְ?|A wise mother! And what hurts you?
*נָפַלְתִּי וְהַיָּד כּוֹאֶבֶת|I fell and my hand hurts|אֶתְמוֹל בַּהַפְסָקָה|Yesterday at recess|תָּנִיחִי קֶרַח וְאַל תָּרִימִי דְּבָרִים|Put ice on it and don’t lift things
*יֵשׁ לִי פְּרִיחָה עַל הַיָּד|I have a rash on my hand|לִפְנֵי יוֹמַיִם|Two days ago|תִּמְרְחִי אֶת הַמִּשְׁחָה הַזֹּאת|Spread this cream
*הָעֵינַיִם שֶׁלִּי אֲדֻמּוֹת|My eyes are red|הַבֹּקֶר|This morning|תִּשְׁטְפִי אוֹתָן בְּמַיִם נְקִיִּים|Wash them with clean water
*אֲנִי לֹא שׁוֹמַעַת טוֹב|I can’t hear well|אַחֲרֵי הַבְּרֵכָה|After the pool|טִפּוֹת אָזְנַיִם, וְזֶה יַעֲבֹר|Ear drops, and it will pass
*נַקַּעְתִּי אֶת הָרֶגֶל|I sprained my foot|בַּטִּיּוּל|On the trip|תָּנוּחִי שָׁבוּעַ עִם הָרֶגֶל לְמַעְלָה|Rest for a week with your foot up
*יֵשׁ לִי שִׁעוּל בַּלַּיְלָה|I have a cough at night|לִפְנֵי שָׁבוּעַ|A week ago|תִּשְׁתִּי הַרְבֵּה וְתָנוּחִי|Drink a lot and rest
#8|5|Health
= הַמְּאַמֵּן|דָּוִד
A מָה אַתָּה עוֹשֶׂה כְּדֵי לִהְיוֹת בָּרִיא?|What do you do to be healthy?
B אֲנִי {0}|I {1}
A יָפֶה מְאוֹד! כַּמָּה פְּעָמִים בְּשָׁבוּעַ?|Very nice! How many times a week?
B {2} פְּעָמִים|{3} times
A וּמָה עִם הָאֹכֶל?|And what about food?
B אֲנִי אוֹכֵל פָּחוֹת {4}|I eat fewer {5}
A זֹאת הַתְחָלָה מְצֻיֶּנֶת|That’s an excellent start
B תּוֹדָה, אֲנִי מַרְגִּישׁ חָזָק יוֹתֵר|Thank you, I feel stronger
O אֲנִי יָשֵׁן טוֹב!|I sleep well!
R גַּם זֶה חָשׁוּב! וּמָה עוֹד?|That’s important too! And what else?
*רוֹכֵב עַל אוֹפַנַּיִם|ride a bicycle|שָׁלֹשׁ|Three|מַמְתַּקִּים|sweets
*שׂוֹחֶה בַּבְּרֵכָה|swim in the pool|אַרְבַּע|Four|חֲטִיפִים|snacks
*רָץ בַּפָּארְק|run in the park|חָמֵשׁ|Five|עוּגוֹת|cakes
*הוֹלֵךְ בָּרֶגֶל לְבֵית הַסֵּפֶר|walk to school|שֵׁשׁ|Six|סֻכָּרִיּוֹת|candies
*מְשַׂחֵק כַּדּוּרְסַל|play basketball|שָׁלֹשׁ|Three|צִ׳יפְּסִים|chips
#11|2|Weather and seasons
= יוֹסִי|אֲרִי
A אֵיךְ מֶזֶג הָאֲוִיר הַיּוֹם?|How is the weather today?
B הַיּוֹם {0}|Today {1}
A אָז מָה לוֹבְשִׁים?|So what do we wear?
B אֲנִי לוֹבֵשׁ {2}|I’m wearing {3}
A וּמָה נַעֲשֶׂה הַיּוֹם?|And what will we do today?
B בּוֹא {4}!|Let’s {5}!
O רֶגַע, אֲנִי פּוֹתֵחַ חַלּוֹן|One moment, I’m opening a window
R נוּ, מָה אַתָּה רוֹאֶה בַּחוּץ?|Well, what do you see outside?
*חַם מְאוֹד|it’s very hot|חֻלְצָה קְצָרָה|a short shirt|נֵלֵךְ לַבְּרֵכָה|go to the pool
*יוֹרֵד גֶּשֶׁם|it’s raining|מְעִיל וּמַגָּפַיִם|a coat and boots|נְשַׂחֵק בַּבַּיִת|play at home
*יֵשׁ רוּחַ חֲזָקָה|there’s a strong wind|סְוֶדֶר חַם|a warm sweater|נָעִיף עֲפִיפוֹן|fly a kite
*יוֹרֵד שֶׁלֶג|it’s snowing|מְעִיל, כּוֹבַע וּכְפָפוֹת|a coat, a hat and gloves|נִבְנֶה אִישׁ שֶׁלֶג|build a snowman
*יֵשׁ שֶׁמֶשׁ יָפָה|there’s beautiful sunshine|כּוֹבַע וּמִשְׁקְפֵי שֶׁמֶשׁ|a hat and sunglasses|נֵצֵא לַגַּן|go out to the park
*קְצָת קָרִיר|it’s a little cool|חֻלְצָה אֲרֻכָּה|a long shirt|נִרְכַּב עַל אוֹפַנַּיִם|ride bicycles
#11|4|Weather and seasons
= שָׂרָה|רִבְקָה
A אֵיזוֹ עוֹנָה אַתְּ אוֹהֶבֶת?|Which season do you like?
B אֲנִי אוֹהֶבֶת אֶת {0}|I like {1}
A לָמָּה דַּוְקָא?|Why that one?
B כִּי {2}|Because {3}
A אֲנִי לֹא אוֹהֶבֶת {4}|I don’t like {5}
B אָז בּוֹאִי אֵלַי וְנֵהָנֶה יַחַד|So come to me and we’ll enjoy it together
O קָשֶׁה לִי לִבְחֹר|It’s hard for me to choose
R רַק אַחַת! מָה הַכִי כֵּיף לָךְ?|Only one! What is the most fun for you?
*הַקַּיִץ|the summer|אֶפְשָׁר לִשְׂחוֹת וְלֶאֱכֹל גְּלִידָה|we can swim and eat ice cream|אֶת הַחֹם|the heat
*הַחֹרֶף|the winter|יֵשׁ גֶּשֶׁם וְשׁוֹתִים שׁוֹקוֹ חַם|there is rain and we drink hot cocoa|אֶת הַקֹּר|the cold
*הָאָבִיב|the spring|הַכֹּל פּוֹרֵחַ וּבָא פֶּסַח|everything blooms and Pesach comes|אֶת הָאָבָק|the dust
*הַסְּתָו|the autumn|יֵשׁ חַגִּים וְעָלִים צִבְעוֹנִיִּים|there are holidays and colorful leaves|אֶת הָרוּחַ|the wind
#7|3|Friends and feelings
= נוֹעָה|חַנָּה
A לָמָּה אַתְּ {0}?|Why are you {1}?
B כִּי {2}|Because {3}
A סַפְּרִי לִי עוֹד|Tell me more
B זֶה קָרָה הַבֹּקֶר בַּכִּתָּה|It happened this morning in class
A {4}|{5}
B תּוֹדָה, אַתְּ חֲבֵרָה אֲמִתִּית|Thank you, you’re a true friend
O בֶּאֱמֶת? רוֹאִים עָלַי?|Really? Can you see it on me?
R כֵּן, עַל הַפָּנִים! מָה קָרָה?|Yes, on your face! What happened?
*שְׂמֵחָה|happy|קִבַּלְתִּי מֵאָה בַּמִּבְחָן|I got a hundred on the test|כָּל הַכָּבוֹד לָךְ!|Well done!
*עֲצוּבָה|sad|הַחֲבֵרָה שֶׁלִּי עוֹבֶרֶת דִּירָה|my friend is moving away|אֲנִי פֹּה בִּשְׁבִילֵךְ|I’m here for you
*כּוֹעֶסֶת|angry|מִישֶׁהִי שָׁבְרָה לִי אֶת הָעִפָּרוֹן|someone broke my pencil|אוּלַי זֶה הָיָה בְּטָעוּת|Maybe it was by mistake
*מִתְרַגֶּשֶׁת|excited|בָּחֲרוּ בִּי לַהַצָּגָה|they chose me for the play|אֵיזֶה יֹפִי! אֲנִי אָבוֹא לִרְאוֹת|How lovely! I’ll come to see
*דּוֹאֶגֶת|worried|אִבַּדְתִּי אֶת הַסֵּפֶר שֶׁל הַסִּפְרִיָּה|I lost the library book|בּוֹאִי נְחַפֵּשׂ יַחַד|Let’s look together
*עֲיֵפָה|tired|קָרָאתִי עַד מְאֻחָר|I read until late|הַיּוֹם לְכִי לִישֹׁן מֻקְדָּם|Today go to sleep early
#7|5|Friends and feelings
= דָּנִי|נֹעַם
A יֵשׁ לְךָ זְמַן {0}?|Do you have time {1}?
B אֲנִי חוֹשֵׁב שֶׁכֵּן. לָמָּה?|I think so. Why?
A אֲנִי רוֹצֶה {2}|I want {3}
B רַעְיוֹן נֶהֱדָר! מִי עוֹד בָּא?|Wonderful idea! Who else is coming?
A גַּם אֲרִי וְיוֹסִי|Ari and Yossi too
B מָה אֲנִי צָרִיךְ לְהָבִיא?|What do I need to bring?
A {4}, וּמַצַּב רוּחַ טוֹב|{5}, and a good mood
B אֶת שְׁנֵיהֶם יֵשׁ לִי!|I have both!
O אֲנִי צָרִיךְ לִשְׁאֹל אֶת אִמָּא|I need to ask Mother
R בָּרוּר! אֲבָל אַתָּה רוֹצֶה?|Of course! But do you want to?
*מָחָר בָּעֶרֶב|tomorrow evening|לַעֲשׂוֹת מְדוּרָה|to make a campfire|תַּפּוּחֵי אֲדָמָה|Potatoes
*בְּיוֹם שִׁשִּׁי|on Friday|לִנְסֹעַ לַיָּם|to go to the sea|מַגֶּבֶת|A towel
*אַחֲרֵי הַלִּמּוּדִים|after school|לְשַׂחֵק כַּדּוּרֶגֶל|to play soccer|נַעֲלֵי סְפּוֹרְט|Sports shoes
*בְּמוֹצָאֵי שַׁבָּת|on Saturday night|לְהָכִין פִּיצָה|to make pizza|גְּבִינָה|Cheese
*בַּחֻפְשָׁה|on vacation|לִישֹׁן בְּאֹהֶל|to sleep in a tent|שַׂק שֵׁנָה|A sleeping bag
*הַיּוֹם בְּחָמֵשׁ|today at five|לְבַקֵּר אֶת דָּוִד, הוּא חוֹלֶה|to visit David, he’s sick|סֵפֶר טוֹב|A good book
#7|8|Friends and feelings
= רִבְקָה|שָׂרָה
A אֲנִי מַרְגִּישָׁה שֶׁמַּשֶּׁהוּ מַפְרִיעַ לָךְ|I feel that something is bothering you
B נָכוֹן. {0}|True. {1}
A וְאֵיךְ זֶה גּוֹרֵם לָךְ לְהַרְגִּישׁ?|And how does that make you feel?
B {2}|{3}
A דִּבַּרְתְּ עַל זֶה עִם מִישֶׁהוּ?|Did you talk about it with someone?
B עֲדַיִן לֹא, קָשֶׁה לִי לְהַתְחִיל|Not yet, it’s hard for me to start
A לִפְעָמִים מִשְׁפָּט אֶחָד מַסְפִּיק|Sometimes one sentence is enough
B אַתְּ צוֹדֶקֶת. אֲנַסֶּה מָחָר|You’re right. I’ll try tomorrow
O אֲנִי מַעֲדִיפָה לֹא לְדַבֵּר עַל זֶה|I prefer not to talk about it
R בְּסֵדֶר גָּמוּר. אֲנִי פֹּה אִם תִּרְצִי|Perfectly fine. I’m here if you want
*הַחֲבֵרוֹת שֶׁלִּי יָצְאוּ בִּלְעָדַי|My friends went out without me|בּוֹדֵדָה וּקְצָת פְּגוּעָה|Lonely and a little hurt
*הַמּוֹרָה לֹא הֶאֱמִינָה לִי|The teacher didn’t believe me|מְאֻכְזֶבֶת|Disappointed
*אָחוֹתִי לָקְחָה דָּבָר שֶׁלִּי|My sister took something of mine|כּוֹעֶסֶת, אֲבָל גַּם אוֹהֶבֶת אוֹתָהּ|Angry, but I love her too
*אָמַרְתִּי מַשֶּׁהוּ לֹא יָפֶה|I said something not nice|אֲנִי מִתְחָרֶטֶת מְאוֹד|I regret it very much
*לֹא הִתְקַבַּלְתִּי לַמַּקְהֵלָה|I wasn’t accepted to the choir|כְּאִלּוּ הַמַּאֲמָץ הָיָה לְחִנָּם|As if the effort was for nothing
#11|2|Animals
= אַבָּא|דָּנִי
A תִּרְאֶה, יֵשׁ פֹּה {0}!|Look, there is {1} here!
B אֵיפֹה? אֲנִי לֹא רוֹאֶה|Where? I don’t see
A שָׁם, {2}|There, {3}
B עַכְשָׁו אֲנִי רוֹאֶה! מָה הוּא אוֹכֵל?|Now I see! What does it eat?
A הוּא אוֹכֵל {4}|It eats {5}
B אֶפְשָׁר לִקְנוֹת אֶחָד, אַבָּא?|Can we buy one, Father?
O אֲנִי קְצָת מְפַחֵד|I’m a little afraid
R אַל תְּפַחֵד, הוּא לֹא עוֹשֶׂה כְּלוּם|Don’t be afraid, it doesn’t do anything
*צָב|a turtle|מִתַּחַת לָעֵץ|under the tree|חַסָּה|lettuce
*אַרְנָב|a rabbit|בְּתוֹךְ הַכְּלוּב|inside the cage|גֶּזֶר|carrots
*בַּרְוָז|a duck|עַל הַמַּיִם|on the water|לֶחֶם וְעֵשֶׂב|bread and grass
*תֻּכִּי|a parrot|עַל הֶעָנָף|on the branch|גַּרְעִינִים|seeds
*קִפּוֹד|a hedgehog|לְיַד הָאֶבֶן|by the stone|חֲרָקִים|insects
*סְנָאִי|a squirrel|בְּרֹאשׁ הָעֵץ|at the top of the tree|אֱגוֹזִים|nuts
*קוֹף|a monkey|עַל הַחֶבֶל|on the rope|בָּנָנוֹת|bananas
#11|5|Animals
= נוֹעָה|רוּת
A שָׁמַעְתִּי שֶׁיֵּשׁ לָכֶם {0}!|I heard that you have {1}!
B כֵּן, קוֹרְאִים לוֹ {2}|Yes, his name is {3}
A מִי מְטַפֵּל בּוֹ?|Who takes care of him?
B כָּל יוֹם מִישֶׁהוּ אַחֵר|Every day someone else
A הוּא עוֹשֶׂה דְּבָרִים מַצְחִיקִים?|Does he do funny things?
B {4}|{5}
A אֲנִי חַיֶּבֶת לִרְאוֹת אֶת זֶה!|I must see that!
B בּוֹאִי הַיּוֹם, הוּא אוֹהֵב אוֹרְחִים|Come today, he likes guests
O מִי סִפֵּר לָךְ?|Who told you?
R אָח שֶׁלָּךְ, בָּאוֹטוֹבּוּס. זֶה נָכוֹן?|Your brother, on the bus. Is it true?
*כֶּלֶב|a dog|שׁוֹקוֹ|Shoko|הוּא מֵבִיא לִי נַעַל אַחַת כָּל בֹּקֶר|He brings me one shoe every morning
*חָתוּל|a cat|מִיצִי|Mitzi|הוּא יָשֵׁן בְּתוֹךְ הַכִּיּוֹר|He sleeps inside the sink
*תֻּכִּי|a parrot|כָּחֹל|Kachol|הוּא אוֹמֵר שָׁלוֹם בַּטֶּלֶפוֹן|He says hello on the phone
*אוֹגֵר|a hamster|אֱגוֹז|Egoz|הוּא רָץ כָּל הַלַּיְלָה בַּגַּלְגַּל|He runs all night in the wheel
*צָב|a turtle|בָּרָק|Barak|הוּא בּוֹרֵחַ, אֲבָל לְאַט|He runs away, but slowly
*דָּג זָהָב|a goldfish|זָהָבִי|Zehavi|הוּא בָּא כְּשֶׁאֲנִי שָׁרָה|He comes when I sing
#9|3|Shabbat and holidays
= סַבָּא|אֲרִי
A מָה עָשִׂיתָ לִכְבוֹד {0}?|What did you do for {1}?
B אֲנִי {2}|I {3}
A כָּל הַכָּבוֹד! לְבַד?|Well done! By yourself?
B לֹא, עִם {4}|No, with {5}
A וּמָה אַתָּה הֲכִי אוֹהֵב בַּחַג?|And what do you love most about it?
B כְּשֶׁכָּל הַמִּשְׁפָּחָה יַחַד|When the whole family is together
O עֲדַיִן יֵשׁ זְמַן, סַבָּא!|There is still time, Grandfather!
R הַזְּמַן רָץ! כְּבָר הִתְחַלְתָּ מַשֶּׁהוּ?|Time flies! Have you already started something?
*פֶּסַח|Pesach|נִקִּיתִי אֶת הַחֶדֶר|cleaned my room|יוֹסִי|Yossi
*סֻכּוֹת|Sukkot|קִשַּׁטְתִּי אֶת הַסֻּכָּה|decorated the sukkah|אַבָּא|Father
*חֲנֻכָּה|Chanukah|הֵכַנְתִּי חֲנֻכִּיָּה|made a menorah|הַכִּתָּה|the class
*פּוּרִים|Purim|אָרַזְתִּי מִשְׁלוֹחֵי מָנוֹת|packed mishloach manot|אִמָּא|Mother
*שָׁבוּעוֹת|Shavuot|קָטַפְתִּי פְּרָחִים|picked flowers|דָּוִד|David
*רֹאשׁ הַשָּׁנָה|Rosh Hashanah|כָּתַבְתִּי בְּרָכוֹת|wrote greeting cards|הָאָח שֶׁלִּי|my brother
*שַׁבָּת|Shabbat|עָרַכְתִּי אֶת הַשֻּׁלְחָן|set the table|הָאָחוֹת שֶׁלִּי|my sister
*ט״וּ בִּשְׁבָט|Tu BiShvat|נָטַעְתִּי עֵץ|planted a tree|סַבְתָּא|Grandmother
#9|5|Shabbat and holidays
= הַשְּׁכֵנָה|אִמָּא
A חַג שָׂמֵחַ! אַתֶּם מוּכָנִים {6}?|Happy holiday! Are you ready for {1}?
B כִּמְעַט. עוֹד צָרִיךְ {2}|Almost. We still need {3}
A אֲנִי יְכוֹלָה לַעֲזֹר לָכֶם|I can help you
B תּוֹדָה! אוּלַי תָּבוֹאוּ אֵלֵינוּ?|Thank you! Maybe you’ll come to us?
A בְּשִׂמְחָה, מָה לְהָבִיא?|Gladly, what should I bring?
B {4}, אִם לֹא קָשֶׁה לָךְ|{5}, if it isn’t hard for you
A בִּכְלָל לֹא. נִתְרָאֶה בָּעֶרֶב!|Not at all. See you in the evening!
B תּוֹדָה, נְחַכֶּה לָכֶם!|Thank you, we’ll be waiting for you!
O חַג שָׂמֵחַ! אֵיךְ הַיְלָדִים?|Happy holiday! How are the children?
R מִתְרַגְּשִׁים! וְאֶצְלֵךְ הַכֹּל מוּכָן?|Excited! And is everything ready with you?
*פֶּסַח|Pesach|לְהַחְלִיף אֶת הַכֵּלִים|to change the dishes|חֲרוֹסֶת|Charoset|לְפֶסַח
*סֻכּוֹת|Sukkot|לָשִׂים אֶת הַסְּכָךְ|to put up the roof of the sukkah|מָרָק חַם|Hot soup|לְסֻכּוֹת
*חֲנֻכָּה|Chanukah|לִקְנוֹת נֵרוֹת|to buy candles|סֻפְגָּנִיּוֹת|Doughnuts|לַחֲנֻכָּה
*פּוּרִים|Purim|לִתְפֹּר תַּחְפֹּשֶׂת|to sew a costume|אָזְנֵי הָמָן|Hamantaschen|לְפוּרִים
*שָׁבוּעוֹת|Shavuot|לֶאֱפוֹת עוּגַת גְּבִינָה|to bake a cheesecake|פְּרָחִים לְבָנִים|White flowers|לְשָׁבוּעוֹת
*רֹאשׁ הַשָּׁנָה|Rosh Hashanah|לִקְנוֹת רִמּוֹנִים|to buy pomegranates|דְּבַשׁ טוֹב|Good honey|לְרֹאשׁ הַשָּׁנָה
#9|7|Shabbat and holidays
= חַנָּה|סַבְתָּא
A סַבְתָּא, אֵיךְ חֲגַגְתֶּם אֶת {0} כְּשֶׁהָיִית קְטַנָּה?|Grandmother, how did you celebrate {1} when you were little?
B בִּפְשָׁטוּת. {2}|Simply. {3}
A זֶה נִשְׁמָע יָפֶה. מָה אַתְּ זוֹכֶרֶת בִּמְיֻחָד?|That sounds beautiful. What do you remember especially?
B אֶת {4}|{5}
A גַּם אֲנַחְנוּ נַעֲשֶׂה כָּכָה הַשָּׁנָה|We’ll do it that way this year too
B אֲנִי אֲלַמֵּד אוֹתָךְ, זֶה סוֹד שֶׁל הַמִּשְׁפָּחָה|I’ll teach you, it’s a family secret
A אֲנִי אֶכְתֹּב הַכֹּל בְּמַחְבֶּרֶת|I’ll write everything in a notebook
B וְיוֹם אֶחָד תְּלַמְּדִי אֶת הַנְּכָדוֹת שֶׁלָּךְ|And one day you’ll teach your granddaughters
O אוֹי, זֶה הָיָה מִזְּמַן!|Oh, that was long ago!
R אֲבָל אַתְּ זוֹכֶרֶת הַכֹּל! סַפְּרִי לִי|But you remember everything! Tell me
*פֶּסַח|Pesach|אָפִינוּ מַצּוֹת בְּיַחַד|We baked matzot together|הַקּוֹל שֶׁל אַבָּא בַּקִּדּוּשׁ|Father’s voice in Kiddush
*חֲנֻכָּה|Chanukah|הִדְלַקְנוּ בְּשֶׁמֶן זַיִת|We lit with olive oil|הָאוֹר בְּכָל הַחַלּוֹנוֹת|The light in all the windows
*פּוּרִים|Purim|תָּפַרְנוּ תַּחְפּוֹשׂוֹת מִבְּגָדִים יְשָׁנִים|We sewed costumes from old clothes|הַצְּחוֹק שֶׁל הַשְּׁכֵנִים|The neighbors’ laughter
*שַׁבָּת|Shabbat|כָּל הָרְחוֹב שָׁר זְמִירוֹת|The whole street sang zemirot|הָרֵיחַ שֶׁל הַחַמִּין|The smell of the cholent
*סֻכּוֹת|Sukkot|בָּנִינוּ סֻכָּה עַל הַגַּג|We built a sukkah on the roof|הַכּוֹכָבִים מִבַּעַד לַסְּכָךְ|The stars through the roof
*הַמִּימוּנָה|the Mimouna|הַדֶּלֶת הָיְתָה פְּתוּחָה לְכֻלָּם|The door was open to everyone|הַמּוּפְלֶטוֹת הַחַמּוֹת|The hot moufletot
#6|6|Travel
= דָּוִד|אֲרִי
A אֵיפֹה הָיִיתָ בַּחֻפְשָׁה?|Where were you on vacation?
B נָסַעְנוּ {0}|We went {1}
A מָה הָיָה הֲכִי יָפֶה?|What was the most beautiful?
B {2}|{3}
A הָיוּ גַּם הַפְתָּעוֹת?|Were there surprises too?
B כֵּן! {4}|Yes! {5}
A אֲנִי רוֹצֶה לִרְאוֹת תְּמוּנוֹת|I want to see pictures
B בּוֹא אֵלַי, יֵשׁ לִי מֵאָה!|Come to me, I have a hundred!
O לֹא סִפַּרְתִּי לְךָ?|Didn’t I tell you?
R לֹא! אֲנִי סַקְרָן. אֵיפֹה?|No! I’m curious. Where?
*לְאֵילַת|to Eilat|הַדָּגִים הַצִּבְעוֹנִיִּים בַּיָּם|The colorful fish in the sea|רָאִינוּ דּוֹלְפִין|We saw a dolphin
*לַחֶרְמוֹן|to Mount Hermon|הַשֶּׁלֶג עַל הָהָר|The snow on the mountain|אַבָּא נָפַל וְצָחַק|Father fell and laughed
*לְיָם הַמֶּלַח|to the Dead Sea|לִצּוּף בְּלִי לִשְׂחוֹת|To float without swimming|פָּגַשְׁנוּ אֶת הַמּוֹרֶה שֶׁלִּי|We met my teacher
*לַכִּנֶּרֶת|to the Kinneret|הַשְּׁקִיעָה עַל הַמַּיִם|The sunset on the water|הַסִּירָה נִתְקְעָה לְשָׁעָה|The boat got stuck for an hour
*לִמְצָדָה|to Masada|הַזְּרִיחָה מִלְמַעְלָה|The sunrise from above|עָלִינוּ בָּרֶגֶל בַּחֹשֶׁךְ|We climbed on foot in the dark
*לִצְפַת|to Tzfat|הָרְחוֹבוֹת הַכְּחֻלִּים|The blue streets|אָמָּן נָתַן לָנוּ צִיּוּר|An artist gave us a painting
#6|9|Travel
= נוֹעָה|רוּת
A אֲנִי מְתַכְנֶנֶת טִיּוּל {0}. יֵשׁ לָךְ עֵצָה?|I’m planning a trip {1}. Do you have advice?
B בֶּטַח. אַל תִּשְׁכְּחִי {2}|Sure. Don’t forget {3}
A טוֹב שֶׁאָמַרְתְּ! וְכַמָּה יָמִים כְּדַאי?|Good that you said so! And how many days is worthwhile?
B לְפָחוֹת {4}, כְּדֵי לֹא לְמַהֵר|At least {5}, so as not to rush
A וּמָה אִם יִהְיֶה מֶזֶג אֲוִיר רַע?|And what if the weather is bad?
B אָז {6}|Then {7}
A אַתְּ צְרִיכָה לִהְיוֹת מַדְרִיכָה!|You should be a guide!
B אוּלַי אֶצְטָרֵף אֵלַיִךְ בִּמְקוֹם זֶה|Maybe I’ll join you instead
O לְבַד אוֹ עִם הַמִּשְׁפָּחָה?|Alone or with the family?
R עִם אַחְיוֹתַי. מָה הֲכִי חָשׁוּב לָדַעַת?|With my sisters. What is the most important thing to know?
*לַגָּלִיל|to the Galilee|נַעֲלֵי הֲלִיכָה|walking shoes|שְׁלֹשָׁה יָמִים|three days|תְּבַקְּרוּ בִּצְפַת|visit Tzfat
*לַנֶּגֶב|to the Negev|הַרְבֵּה מַיִם וְכוֹבַע|a lot of water and a hat|יוֹמַיִם|two days|תִּבְדְּקוּ אִם יֵשׁ שִׁטְפוֹנוֹת|check if there are floods
*לִירוּשָׁלַיִם|to Jerusalem|לְהַזְמִין מָקוֹם מֵרֹאשׁ|to reserve a place in advance|אַרְבָּעָה יָמִים|four days|תֵּלְכוּ לְמוּזֵאוֹן יִשְׂרָאֵל|go to the Israel Museum
*לָעֲרָבָה|to the Arava|מְעִיל לַלַּיְלָה|a coat for the night|שְׁלֹשָׁה יָמִים|three days|תִּשָּׁאֲרוּ בָּאַכְסַנְיָה|stay in the hostel
*לַגּוֹלָן|to the Golan|מַפָּה מֻדְפֶּסֶת|a printed map|שָׁבוּעַ|a week|תִּטְעֲמוּ גְּבִינוֹת אֵצֶל הָאִכָּרִים|taste cheeses at the farmers’
#12|3|Sports and games
= יוֹסִי|נֹעַם
A אַתָּה יוֹדֵעַ {0}?|Do you know how {1}?
B קְצָת. {2} לִמֵּד אוֹתִי|A little. {3} taught me
A בּוֹא נְשַׂחֵק אַחֲרֵי הַלִּמּוּדִים|Let’s play after school
B טוֹב, אֲבָל אֲנִי לֹא מַהֵר|Good, but I’m not fast
A זֶה לֹא חָשׁוּב, הָעִקָּר לֵיהָנוֹת|It doesn’t matter, the main thing is to have fun
B אָז אֲנִי בָּא בְּאַרְבַּע!|Then I’m coming at four!
O אֲנִי מַעֲדִיף לִרְאוֹת|I prefer to watch
R גַּם זֶה כֵּיף! אֲבָל נִסִּיתָ פַּעַם?|That’s fun too! But have you ever tried?
*לְשַׂחֵק כַּדּוּרְסַל|to play basketball|אַבָּא|Father
*לְשַׂחֵק שַׁחְמָט|to play chess|סַבָּא|Grandfather
*לִשְׂחוֹת|to swim|הָאָח הַגָּדוֹל|My big brother
*לְשַׂחֵק טֶנִיס|to play tennis|הַשָּׁכֵן|The neighbor
*לִרְכַּב עַל אוֹפַנַּיִם|to ride a bicycle|אַבָּא|Father
*לְשַׂחֵק פִּינְג פּוֹנְג|to play ping-pong|חָבֵר|A friend
*לִקְפֹּץ בְּחֶבֶל|to jump rope|הַמּוֹרֶה לִסְפּוֹרְט|The gym teacher
#12|6|Sports and games
= הַמְּאַמֵּן|יוֹנָתָן
A כָּל הַכָּבוֹד עַל {0}!|Well done on {1}!
B תּוֹדָה, אֲבָל {2}|Thank you, but {3}
A זֶה קוֹרֶה לְכֻלָּם, גַּם לַטּוֹבִים|It happens to everyone, even the good ones
B אֵיךְ אֲנִי יָכוֹל לְהִשְׁתַּפֵּר?|How can I improve?
A {4}|{5}
B אֲנִי מוּכָן לַעֲבֹד קָשֶׁה|I’m ready to work hard
A זֹאת הַגִּישָׁה הַנְּכוֹנָה!|That’s the right attitude!
B אָז נַתְחִיל מָחָר בַּבֹּקֶר?|So shall we start tomorrow morning?
O זֶה בִּזְכוּת הַקְּבוּצָה|It’s thanks to the team
R יָפֶה אָמַרְתָּ! וּמָה אַתָּה מַרְגִּישׁ?|Well said! And how do you feel?
*הַמִּשְׂחָק|the game|הֶחְמַצְתִּי סַל בַּסּוֹף|I missed a basket at the end|תִּתְאַמֵּן עַל זְרִיקוֹת כָּל יוֹם|Practice shots every day
*הָרִיצָה|the run|הִתְעַיַּפְתִּי מַהֵר|I got tired quickly|תַּתְחִיל לְאַט וּתְגַבֵּר|Start slowly and speed up
*הַשְּׂחִיָּה|the swim|בָּלַעְתִּי מַיִם|I swallowed water|נַעֲבֹד עַל הַנְּשִׁימָה|We’ll work on breathing
*הַשַּׁעַר הַיָּפֶה|the beautiful goal|הַשַּׁעַר הַשֵּׁנִי הָיָה טָעוּת שֶׁלִּי|the second goal was my mistake|תִּסְתַּכֵּל סְבִיבְךָ לִפְנֵי הַמְּסִירָה|Look around before you pass
*הַקְּפִיצָה|the jump|נָפַלְתִּי פַּעֲמַיִם|I fell twice|נְחַזֵּק אֶת הָרַגְלַיִם|We’ll strengthen your legs
#12|4|Hobbies
= רִבְקָה|חַנָּה
A מָה אַתְּ עוֹשָׂה בַּזְּמַן הַפָּנוּי?|What do you do in your free time?
B אֲנִי {0}|I {1}
A מָתַי הִתְחַלְתְּ?|When did you start?
B {2}|{3}
A זֶה קָשֶׁה לִלְמֹד?|Is it hard to learn?
B בַּהַתְחָלָה כֵּן, וְעַכְשָׁו זֶה כֵּיף|At first yes, and now it’s fun
A תְּלַמְּדִי אוֹתִי?|Will you teach me?
B בְּשִׂמְחָה! בּוֹאִי בְּיוֹם שְׁלִישִׁי|Gladly! Come on Tuesday
O אֵין לִי הַרְבֵּה זְמַן פָּנוּי|I don’t have much free time
R גַּם לִי לֹא! אֲבָל כְּשֶׁיֵּשׁ?|Me neither! But when there is?
*סוֹרֶגֶת כּוֹבָעִים|knit hats|לִפְנֵי שָׁנָה|A year ago
*מְצַיֶּרֶת בְּצִבְעֵי מַיִם|paint with watercolors|בַּקַּיִץ|In the summer
*אוֹפָה עוּגוֹת|bake cakes|כְּשֶׁסַּבְתָּא לִמְּדָה אוֹתִי|When Grandmother taught me
*אוֹסֶפֶת בּוּלִים|collect stamps|בְּכִתָּה ב׳|In second grade
*מְגַדֶּלֶת פְּרָחִים|grow flowers|בָּאָבִיב|In the spring
*כּוֹתֶבֶת סִפּוּרִים|write stories|כְּשֶׁהָיִיתִי חוֹלָה בַּבַּיִת|When I was sick at home
*תּוֹפֶרֶת בֻּבּוֹת|sew dolls|לִפְנֵי פּוּרִים|Before Purim
*מְצַלֶּמֶת צִפֳּרִים|photograph birds|בַּטִּיּוּל לַחוּלָה|On the trip to the Hula
#12|7|Hobbies
= אַהֲרֹן|שְׁמוּאֵל
A שָׁמַעְתִּי שֶׁאַתָּה {0}|I heard that you {1}
B נָכוֹן, כְּבָר {2}|True, for {3} now
A מָה הַחֵלֶק הֲכִי מְעַנְיֵן?|What is the most interesting part?
B {4}|{5}
A זֶה תַּחְבִּיב יָקָר?|Is it an expensive hobby?
B לֹא כָּל כָּךְ, צָרִיךְ בְּעִקָּר סַבְלָנוּת|Not so much, you mainly need patience
A אֶפְשָׁר לָבוֹא לִרְאוֹת פַּעַם?|May I come and see sometime?
B בָּרוּר, אֲבָל תִּזָּהֵר, זֶה מִדַּבֵּק!|Of course, but be careful, it’s contagious!
O מִי גִּלָּה לְךָ?|Who told you?
R כָּל הַשְּׁכוּנָה מְדַבֶּרֶת! סַפֵּר לִי|The whole neighborhood is talking! Tell me
*מְתַקֵּן שְׁעוֹנִים יְשָׁנִים|fix old clocks|שָׁלֹשׁ שָׁנִים|three years|לִשְׁמֹעַ אוֹתָם מְתַקְתְּקִים שׁוּב|To hear them tick again
*בּוֹנֶה דְּגָמִים שֶׁל אֳנִיּוֹת|build model ships|שָׁנָה|a year|לְהַרְכִּיב אֶת הַמִּפְרָשִׂים|To put together the sails
*מִסְתַּכֵּל בְּכוֹכָבִים|watch the stars|חֲצִי שָׁנָה|half a year|לִמְצֹא כּוֹכַב לֶכֶת|To find a planet
*אוֹסֵף מַטְבְּעוֹת עַתִּיקִים|collect ancient coins|עֶשֶׂר שָׁנִים|ten years|לְנַחֵשׁ מִי הֶחְזִיק אוֹתָם|To guess who held them
*מְנַגֵּן בְּעוּד|play the oud|שְׁנָתַיִם|two years|לְנַגֵּן נִגּוּנִים שֶׁל סַבָּא|To play Grandfather’s tunes
#15|4|Work and jobs
= דָּנִי|הַדּוֹד
A בְּמָה אַתָּה עוֹבֵד, דּוֹד?|What is your job, Uncle?
B אֲנִי {0}|I’m {1}
A מָה אַתָּה עוֹשֶׂה כָּל הַיּוֹם?|What do you do all day?
B אֲנִי {2}|I {3}
A זֹאת עֲבוֹדָה קָשָׁה?|Is it hard work?
B לִפְעָמִים, אֲבָל אֲנִי אוֹהֵב אוֹתָהּ|Sometimes, but I love it
A גַּם אֲנִי רוֹצֶה לִהְיוֹת {0}!|I want to be {1} too!
B אָז בּוֹא אִתִּי יוֹם אֶחָד לָעֲבוֹדָה|Then come with me to work one day
O תְּנַחֵשׁ!|Guess!
R טַיָּס? טַבָּח? אֲנִי לֹא יוֹדֵעַ!|A pilot? A cook? I don’t know!
*כַּבַּאי|a firefighter|מְכַבֶּה שְׂרֵפוֹת וְעוֹזֵר לַאֲנָשִׁים|put out fires and help people
*נַגָּר|a carpenter|בּוֹנֶה שֻׁלְחָנוֹת וּמַדָּפִים|build tables and shelves
*נֶהַג אוֹטוֹבּוּס|a bus driver|מַסִּיעַ אֲנָשִׁים לָעֲבוֹדָה|drive people to work
*טַבָּח|a cook|מְבַשֵּׁל לְמֵאָה אֲנָשִׁים|cook for a hundred people
*סוֹפֵר סְתָ״ם|a Torah scribe|כּוֹתֵב מְזוּזוֹת וּתְפִלִּין|write mezuzot and tefillin
*חַקְלַאי|a farmer|מְגַדֵּל עַגְבָנִיּוֹת וּמְלָפְפוֹנִים|grow tomatoes and cucumbers
*טַיָּס|a pilot|מֵטִיס אֲנָשִׁים לְכָל הָעוֹלָם|fly people all over the world
*חַשְׁמַלַּאי|an electrician|מְתַקֵּן אוֹרוֹת וּמַכְשִׁירִים|fix lights and devices
#15|9|Work and jobs
= הַמְּנַהֶלֶת|רוּת
A לָמָּה אַתְּ רוֹצָה לַעֲבֹד {0}?|Why do you want to work {1}?
B כִּי {2}|Because {3}
A יֵשׁ לָךְ נִסָּיוֹן?|Do you have experience?
B כֵּן, {4}|Yes, {5}
A מָה תַּעֲשִׂי אִם יִהְיֶה עֹמֶס?|What will you do if it gets very busy?
B אֶעֱבֹד לְפִי הַסֵּדֶר וְאֶשָּׁאֵר רְגוּעָה|I’ll work in order and stay calm
A מָתַי תּוּכְלִי לְהַתְחִיל?|When can you start?
B בְּיוֹם רִאשׁוֹן, אִם זֶה מַתְאִים לָכֶם|On Sunday, if it suits you
O אֶפְשָׁר לִשְׁאֹל קֹדֶם עַל הַשָּׁעוֹת?|May I first ask about the hours?
R אַרְבַּע שָׁעוֹת בְּיוֹם. וְלָמָּה דַּוְקָא אֶצְלֵנוּ?|Four hours a day. And why with us?
*בַּגַּן|in the kindergarten|אֲנִי אוֹהֶבֶת יְלָדִים|I love children|שָׁמַרְתִּי עַל הָאַחִים שֶׁלִּי|I looked after my brothers
*בַּמַּאֲפִיָּה|in the bakery|אֲנִי קָמָה מֻקְדָּם מִמֵּילָא|I get up early anyway|אָפִיתִי לְאֵרוּעִים|I baked for events
*בַּסִּפְרִיָּה|in the library|אֲנִי חַיָּה בֵּין סְפָרִים|I live among books|סִדַּרְתִּי אֶת סִפְרִיַּת הַשְּׁכוּנָה|I organized the neighborhood library
*בַּחֲנוּת הַפְּרָחִים|in the flower shop|פְּרָחִים מְשַׂמְּחִים אֲנָשִׁים|flowers make people happy|שָׁזַרְתִּי זֵרִים לַחֲתֻנּוֹת|I arranged bouquets for weddings
*בַּמִּשְׂרָד|in the office|אֲנִי מְסֻדֶּרֶת וּמְדֻיֶּקֶת|I’m organized and accurate|עָזַרְתִּי לְרוֹאֵת חֶשְׁבּוֹן|I helped an accountant
#16|5|Technology
= סַבָּא|דָּוִד
A {0}|{1}
B מָה קוֹרֶה כְּשֶׁאַתָּה לוֹחֵץ?|What happens when you press?
A {2}|{3}
B {4}|{5}
A רֶגַע… וָאו, זֶה עוֹבֵד!|One moment… wow, it’s working!
B רוֹאֶה? זֶה לֹא מְסֻבָּךְ|See? It isn’t complicated
A בִּשְׁבִילְךָ! אֲנִי אֶכְתֹּב לִי פֶּתֶק|For you! I’ll write myself a note
B וְאִם תִּשְׁכַּח, תִּתְקַשֵּׁר אֵלַי|And if you forget, call me
O אַתָּה בָּטוּחַ שֶׁהוּא דּוֹלֵק?|Are you sure it’s on?
R כֵּן, יֵשׁ אוֹר קָטָן. אָז מָה עוֹשִׂים?|Yes, there’s a little light. So what do we do?
*הַטֶּלֶפוֹן שֶׁלִּי לֹא עוֹבֵד|My phone isn’t working|הַמָּסָךְ נִשְׁאָר שָׁחֹר|The screen stays black|תַּטְעִין אוֹתוֹ כַּמָּה דַּקּוֹת|Charge it a few minutes
*הַמַּחְשֵׁב שֶׁלִּי לֹא עוֹבֵד|My computer isn’t working|הוּא תָּקוּעַ עַל אוֹתוֹ דַּף|It’s stuck on the same page|תְּכַבֶּה וְתַדְלִיק שׁוּב|Turn it off and on again
*הַמַּדְפֶּסֶת שֶׁלִּי לֹא עוֹבֶדֶת|My printer isn’t working|הִיא עוֹשָׂה רַעַשׁ וְזֶהוּ|It makes noise and that’s it|תּוֹצִיא אֶת הַנְּיָר שֶׁנִּתְקַע|Take out the paper that got stuck
*הָרַדְיוֹ שֶׁלִּי לֹא עוֹבֵד|My radio isn’t working|שׁוֹמְעִים רַק רַעַשׁ|You only hear noise|תַּחְלִיף תַּחֲנָה|Change the station
*הַשָּׁעוֹן הֶחָכָם שֶׁלִּי לֹא עוֹבֵד|My smart watch isn’t working|הוּא לֹא מַרְאֶה אֶת הַשָּׁעָה|It doesn’t show the time|תְּחַבֵּר אוֹתוֹ לַטֶּלֶפוֹן|Connect it to the phone
#16|8|Technology
= אִמָּא|נוֹעָה
A כַּמָּה זְמַן אַתְּ כְּבָר מוּל הַמָּסָךְ?|How long have you been in front of the screen?
B {0}. אֲנִי {1}|{2}. I’m {3}
A זֶה חָשׁוּב, אֲבָל צָרִיךְ גַּם הַפְסָקָה|That’s important, but you need a break too
B רַק עוֹד עֶשֶׂר דַּקּוֹת, בְּבַקָּשָׁה|Only ten more minutes, please
A וְאַחַר כָּךְ?|And after that?
B אַחַר כָּךְ אֲנִי {4}|After that I’ll {5}
A עָשִׂינוּ עֵסֶק. אֲנִי שָׂמָה שָׁעוֹן|We have a deal. I’m setting a timer
B אַתְּ לֹא סוֹמֶכֶת עָלַי, אִמָּא?|Don’t you trust me, Mother?
O בְּדִיּוּק סִיַּמְתִּי!|I just finished!
R מְצֻיָּן! אָז כַּמָּה זְמַן זֶה לָקַח?|Excellent! So how long did it take?
*שָׁעָה|כּוֹתֶבֶת עֲבוֹדָה|An hour|writing a paper|אֵצֵא לָרוּץ|go out to run
*חֲצִי שָׁעָה|מְדַבֶּרֶת עִם סַבְתָּא|Half an hour|talking with Grandmother|אֶעֱזֹר בַּמִּטְבָּח|help in the kitchen
*שְׁעָתַיִם|עוֹרֶכֶת סֶרֶט לַכִּתָּה|Two hours|editing a film for the class|אֶקְרָא סֵפֶר|read a book
*אַרְבָּעִים דַּקּוֹת|לוֹמֶדֶת לְתַכְנֵת|Forty minutes|learning to program|אֲנַגֵּן קְצָת|play some music
#11|4|Nature
= הַמַּדְרִיכָה|שָׂרָה
A מִי יוֹדַעַת מָה זֶה?|Who knows what this is?
B אֲנִי! זֶה {0}|Me! It’s {1}
A נָכוֹן מְאוֹד. וּמָה מְיֻחָד בּוֹ?|Very true. And what’s special about it?
B {2}|{3}
A יָפֶה! מֻתָּר לִקְטֹף אוֹתוֹ?|Nice! May we pick it?
B לֹא, רַק לְהִסְתַּכֵּל וּלְצַלֵּם|No, only look and take pictures
O אֶפְשָׁר רֶמֶז?|May I have a hint?
R תִּסְתַּכְּלִי עַל הַצּוּרָה. מָה זֶה מַזְכִּיר לָךְ?|Look at the shape. What does it remind you of?
*כַּלָּנִית|an anemone|הִיא פּוֹרַחַת בַּחֹרֶף|It blooms in winter
*רַקֶּפֶת|a cyclamen|הִיא גְּדֵלָה בֵּין סְלָעִים|It grows among rocks
*עֵץ זַיִת|an olive tree|הוּא חַי מֵאוֹת שָׁנִים|It lives hundreds of years
*אַלּוֹן|an oak|יֵשׁ לוֹ בַּלּוּטִים|It has acorns
*חֲצָב|a squill|הוּא אוֹמֵר שֶׁהַסְּתָו בָּא|It says that autumn is coming
*גֶּפֶן|a grapevine|הָעֲנָבִים שֶׁלָּהּ מְתוּקִים|Its grapes are sweet
*תְּאֵנָה|a fig tree|הֶעָלִים שֶׁלָּהּ גְּדוֹלִים|Its leaves are big
#13|3|Time and plans
= אַבָּא|מִרְיָם
A מָתַי {0}?|When is {1}?
B {2}|{3}
A אָז יֵשׁ לָנוּ עוֹד זְמַן|So we still have time
B כֵּן, אֲבָל צָרִיךְ {4}|Yes, but we need {5}
A מָתַי נַעֲשֶׂה אֶת זֶה?|When will we do that?
B אֶפְשָׁר הַיּוֹם בָּעֶרֶב|We can this evening
O אֵיפֹה לוּחַ הַשָּׁנָה?|Where is the calendar?
R עַל הַמְּקָרֵר. מָה כָּתוּב שָׁם?|On the refrigerator. What is written there?
*הַטִּיּוּל|the trip|בְּיוֹם חֲמִישִׁי|On Thursday|לֶאֱרֹז תִּיק|to pack a bag
*יוֹם הַהֻלֶּדֶת שֶׁל סַבָּא|Grandfather’s birthday|בְּעוֹד שָׁבוּעַ|In a week|לִקְנוֹת מַתָּנָה|to buy a present
*הַמִּבְחָן|the test|בְּיוֹם שֵׁנִי|On Monday|לִלְמֹד|to study
*הַחֲתֻנָּה|the wedding|בְּעוֹד חֹדֶשׁ|In a month|לִקְנוֹת שִׂמְלָה|to buy a dress
*הַתּוֹר לָרוֹפֵא|the doctor’s appointment|מָחָר בְּעֶשֶׂר|Tomorrow at ten|לִמְצֹא אֶת הַכַּרְטִיס|to find the card
*הַהַצָּגָה|the play|בְּיוֹם רְבִיעִי|On Wednesday|לִתְפֹּר כּוֹבַע|to sew a hat
#13|7|Time and plans
= אֵלִי|אַהֲרֹן
A בּוֹא נִקְבַּע פְּגִישָׁה עַל {0}|Let’s set a meeting about {1}
B מְצֻיָּן. {2} מַתְאִים לְךָ?|Excellent. Does {3} suit you?
A לֹא, יֵשׁ לִי {4}. אוּלַי לְמָחֳרָת?|No, I have {5}. Maybe the day after?
B גַּם טוֹב. בְּאֵיזוֹ שָׁעָה?|Good too. At what time?
A בְּתֵשַׁע בַּבֹּקֶר, לִפְנֵי שֶׁכֻּלָּם מַגִּיעִים|At nine in the morning, before everyone arrives
B רָשַׁמְתִּי. אֲנִי אָבִיא קָפֶה|I wrote it down. I’ll bring coffee
A וַאֲנִי אָכִין רְשִׁימָה שֶׁל נוֹשְׂאִים|And I’ll prepare a list of topics
B נִשְׁמָע כְּמוֹ תָּכְנִית!|Sounds like a plan!
O אֶפְשָׁר בְּטֶלֶפוֹן בִּמְקוֹם?|Can it be by phone instead?
R עָדִיף פָּנִים אֶל פָּנִים, זֶה חָשׁוּב|Better face to face, it’s important
*הָאֵרוּעַ|the event|יוֹם שֵׁנִי|Monday|תּוֹר לָרוֹפֵא|a doctor’s appointment
*הַתַּקְצִיב|the budget|יוֹם רִאשׁוֹן|Sunday|יְשִׁיבָה אַחֶרֶת|another meeting
*הַשִּׁפּוּץ|the renovation|יוֹם רְבִיעִי|Wednesday|נְסִיעָה לְחֵיפָה|a trip to Haifa
*הָעִתּוֹן שֶׁל הַקְּהִלָּה|the community newspaper|יוֹם שְׁלִישִׁי|Tuesday|שִׁעוּר נְהִיגָה|a driving lesson
*מַחֲנֵה הַקַּיִץ|the summer camp|יוֹם חֲמִישִׁי|Thursday|מִבְחָן|a test
#14|3|Lost and found
= נֹעַם|דָּנִי
A אַתָּה מְחַפֵּשׂ מַשֶּׁהוּ?|Are you looking for something?
B כֵּן, אֲנִי לֹא מוֹצֵא אֶת {0}|Yes, I can’t find {1}
A בָּדַקְתָּ {2}?|Did you check {3}?
B עוֹד לֹא. רֶגַע… מָצָאתִי!|Not yet. One moment… found it!
A אֵיךְ זֶה הִגִּיעַ לְשָׁם?|How did it get there?
B אֵין לִי מֻשָּׂג! תּוֹדָה, נֹעַם|I have no idea! Thank you, Noam
O לֹא, אֲנִי רַק חוֹשֵׁב|No, I’m only thinking
R אֲבָל אַתָּה מִסְתַּכֵּל מִתַּחַת לַשֻּׁלְחָן! מָה חָסֵר?|But you’re looking under the table! What is missing?
*הַמַּפְתֵּחַ|the key|בַּכִּיס|in the pocket
*הַכּוֹבַע|the hat|עַל הָרֹאשׁ|on your head
*הַמַּחְבֶּרֶת|the notebook|מִתַּחַת לַכִּסֵּא|under the chair
*הַמִּשְׁקָפַיִם|the glasses|עַל הַמַּדָּף|on the shelf
*הַטֶּלֶפוֹן|the phone|בֵּין הַכָּרִיּוֹת|between the cushions
*הַשָּׁעוֹן|the watch|לְיַד הַכִּיּוֹר|by the sink
*הַסִּדּוּר|the siddur|בְּבֵית הַכְּנֶסֶת|in the synagogue
*הַמִּטְרִיָּה|the umbrella|מֵאֲחוֹרֵי הַדֶּלֶת|behind the door
*הַנַּעַל הַשְּׁנִיָּה|the other shoe|אֵצֶל הַכֶּלֶב|with the dog
*הַכַּדּוּר|the ball|עַל הָעֵץ|up in the tree
*הַכַּרְטִיס|the ticket|בְּתוֹךְ הַסֵּפֶר|inside the book
*הַגֶּרֶב|the sock|בַּמְּכוֹנָה|in the machine
#14|6|Lost and found
= הַשּׁוֹמֵר|רִבְקָה
A שָׁלוֹם, אִבַּדְתְּ מַשֶּׁהוּ?|Hello, did you lose something?
B כֵּן, שָׁכַחְתִּי פֹּה {0} אֶתְמוֹל|Yes, I forgot {1} here yesterday
A אֵיךְ זֶה נִרְאֶה?|What does it look like?
B {2}|{3}
A וּמָה עוֹד אַתְּ יְכוֹלָה לְסַפֵּר?|And what else can you tell me?
B כָּתוּב עָלָיו הַשֵּׁם שֶׁלִּי, רִבְקָה|My name, Rivka, is written on it
A אָז הִנֵּה! מִישֶׁהִי הֵבִיאָה אוֹתוֹ|Then here! Someone brought it
B אֵיזוֹ הֲשָׁבַת אֲבֵדָה! תּוֹדָה|What a mitzvah of returning it! Thank you
O יֵשׁ פֹּה אֲרוֹן אֲבֵדוֹת?|Is there a lost and found here?
R יֵשׁ, מָלֵא דְּבָרִים! מָה אַתְּ מְחַפֶּשֶׂת?|There is, full of things! What are you looking for?
*תִּיק|a bag|הוּא כָּחֹל עִם כִּיס קָטָן|It’s blue with a little pocket
*מְעִיל|a coat|הוּא אָפֹר וְאָרֹךְ|It’s gray and long
*סֵפֶר|a book|יֵשׁ צִיּוּר שֶׁל אֳנִיָּה עַל הַכְּרִיכָה|There’s a picture of a ship on the cover
*אַרְנָק|a wallet|הוּא חוּם וְיָשָׁן|It’s brown and old
*קַלְמָר|a pencil case|הוּא סָגֹל עִם כּוֹכָבִים|It’s purple with stars
*צָמִיד|a bracelet|הוּא שֶׁל כֶּסֶף, דַּק מְאוֹד|It’s silver, very thin
*בַּקְבּוּק מַיִם|a water bottle|הוּא יָרֹק עִם מַדְבֵּקָה|It’s green with a sticker
*צָעִיף|a scarf|הוּא אָדֹם, סַבְתָּא סָרְגָה אוֹתוֹ|It’s red, Grandmother knitted it
#7|4|On the phone
= רוּת|מִרְיָם
A הָלוֹ, מִרְיָם? זֹאת רוּת|Hello, Miriam? This is Ruth
B הַי רוּת! אֲנִי בְּדִיּוּק {0}|Hi Ruth! I’m just {1}
A אָז אֲנִי מַפְרִיעָה?|So am I disturbing?
B לֹא, יֵשׁ לִי חָמֵשׁ דַּקּוֹת|No, I have five minutes
A רָצִיתִי לִשְׁאֹל {2}|I wanted to ask {3}
B {4}|{5}
A תּוֹדָה! נְדַבֵּר בָּעֶרֶב|Thank you! We’ll talk in the evening
B בְּסֵדֶר, בַּיי!|All right, bye!
O אֲנִי לֹא שׁוֹמַעַת אוֹתָךְ טוֹב|I don’t hear you well
R וְעַכְשָׁו? עָבַרְתִּי לַמִּרְפֶּסֶת|And now? I moved to the balcony
*אוֹכֶלֶת אֲרוּחַת צָהֳרַיִם|eating lunch|מָה שִׁעוּרֵי הַבַּיִת|what the homework is|עַמּוּד שְׁלֹשִׁים, שְׁאֵלוֹת אַחַת עַד חָמֵשׁ|Page thirty, questions one to five
*יוֹצֵאת מֵהַבַּיִת|leaving the house|אִם אַתְּ בָּאָה לַמְּסִבָּה|if you’re coming to the party|בֶּטַח, אֲנִי כְּבָר קָנִיתִי מַתָּנָה|Sure, I already bought a present
*מְסַדֶּרֶת אֶת הַחֶדֶר|tidying the room|אֵיפֹה קָנִית אֶת הַשִּׂמְלָה|where you bought the dress|בַּחֲנוּת הַקְּטַנָּה לְיַד הַדֹּאַר|In the little shop by the post office
*קוֹרֵאת סֵפֶר|reading a book|מָתַי הַחֲזָרָה לַמַּקְהֵלָה|when the choir rehearsal is|מָחָר בְּחָמֵשׁ, וְאַל תְּאַחֲרִי|Tomorrow at five, and don’t be late
*אוֹפָה עוּגָה|baking a cake|אֵיךְ עוֹשִׂים אֶת הַקְּרֶם|how to make the cream|שַׁמֶּנֶת, סֻכָּר וּקְצָת וָנִיל|Cream, sugar and a little vanilla
*מְחַכָּה לָאוֹטוֹבּוּס|waiting for the bus|אֵיזֶה קַו נוֹסֵעַ אֵלַיִךְ|which line goes to you|קַו שֶׁבַע, עַד הַתַּחֲנָה הָאַחֲרוֹנָה|Line seven, to the last stop
#10|5|Neighbors
= הַשָּׁכֵן|יוֹנָתָן
A סְלִיחָה עַל הַהַפְרָעָה, {0}|Sorry to disturb you, {1}
B אֵין בְּעָיָה. {2}|No problem. {3}
A אַתָּה שָׁכֵן מְצֻיָּן!|You’re an excellent neighbor!
B גַּם אַתָּה עָזַרְתָּ לִי פַּעַם|You helped me once too
A אַגַּב, שָׁמַעְתָּ עַל אֲסֵפַת הַדַּיָּרִים?|By the way, did you hear about the tenants’ meeting?
B לֹא, מָתַי הִיא?|No, when is it?
A {4}, אֵצֶל מִשְׁפַּחַת לֵוִי|{5}, at the Levi family’s
B תּוֹדָה, אֲנִי אָבוֹא|Thank you, I’ll come
O רֶגַע, אֲנִי רַק סוֹגֵר אֶת הַדֶּלֶת|One moment, I’m just closing the door
R קַח אֶת הַזְּמַן. תּוּכַל לַעֲזֹר לִי?|Take your time. Can you help me?
*יֵשׁ לְךָ קְצָת סֻכָּר?|do you have a little sugar?|כַּמָּה אַתָּה צָרִיךְ?|How much do you need?|מָחָר בִּשְׁמוֹנֶה|Tomorrow at eight
*יֵשׁ לְךָ סֻלָּם?|do you have a ladder?|הוּא בַּמַּחְסָן, קַח אוֹתוֹ|It’s in the storeroom, take it|בְּיוֹם רִאשׁוֹן בָּעֶרֶב|Sunday evening
*קִבַּלְתָּ חֲבִילָה בִּשְׁבִילִי?|did you receive a package for me?|כֵּן, הִיא אֶצְלִי בַּכְּנִיסָה|Yes, it’s in my entrance|בְּיוֹם שְׁלִישִׁי|On Tuesday
*הַמּוּזִיקָה קְצָת חֲזָקָה|the music is a little loud|אֲנִי מַנְמִיךְ מִיָּד|I’m turning it down right away|הַיּוֹם בְּתֵשַׁע|Today at nine
*הַמַּעֲלִית תְּקוּעָה|the elevator is stuck|אֲנִי אֶתְקַשֵּׁר לַחֶבְרָה|I’ll call the company|מָחָר אַחֲרֵי מִנְחָה|Tomorrow after Minchah
*אֶפְשָׁר לְהַשְׁאִיר אֶצְלְךָ מַפְתֵּחַ?|can I leave a key with you?|בְּשִׂמְחָה, אֲנִי אֶשְׁמֹר עָלָיו|Gladly, I’ll take care of it|בְּיוֹם רְבִיעִי|On Wednesday
#3|5|Books and stories
= הַסַּפְרָנִית|דִּינָה
A מָה דַּעְתֵּךְ עַל הַסֵּפֶר שֶׁל {0}?|What do you think of the book about {1}?
B {2}|{3}
A וּמִי הָיָה הַגִּבּוֹר הָאָהוּב עָלַיִךְ?|And who was your favorite hero?
B {4}|{5}
A יֵשׁ גַּם חֵלֶק שֵׁנִי|There is also a second part
B בֶּאֱמֶת? אֶפְשָׁר לִקַּח אוֹתוֹ?|Really? May I take it?
A בֶּטַח, הוּא בַּמַּדָּף הָעֶלְיוֹן|Sure, it’s on the top shelf
B אֲנִי אַגִּיעַ אֵלָיו לְבַד!|I’ll reach it by myself!
O קָרָאתִי רַק חֲצִי|I read only half
R אַל תְּגַלִּי לִי אֶת הַסּוֹף! אֵיךְ עַד עַכְשָׁו?|Don’t tell me the ending! How is it so far?
*הַבַּלָּשׁ|the detective|לֹא נִחַשְׁתִּי אֶת הַסּוֹף!|I didn’t guess the ending!|הַסַּבְתָּא, כִּי הִיא פָּתְרָה הַכֹּל|The grandmother, because she solved everything
*הַסַּפָּן|the sailor|הַסְּעָרָה הָיְתָה מַפְחִידָה|The storm was scary|הַיֶּלֶד עַל הָאֳנִיָּה|The boy on the ship
*חַכְמֵי חֶלֶם|the wise men of Chelm|צָחַקְתִּי בְּקוֹל רָם|I laughed out loud|הָאִישׁ שֶׁחִפֵּשׂ אֶת הַיָּרֵחַ|The man who looked for the moon
*הַמַּלְכָּה אֶסְתֵּר|Queen Esther|לָמַדְתִּי דְּבָרִים חֲדָשִׁים|I learned new things|מָרְדֳּכַי, כִּי הוּא לֹא וִתֵּר|Mordechai, because he didn’t give up
*הַיַּלְדָּה וְהַסּוּס|the girl and the horse|בָּכִיתִי קְצָת בַּסּוֹף|I cried a little at the end|הַסּוּס הַלָּבָן|The white horse
*הַנָּסִיךְ וְהָרוֹעֶה|the prince and the shepherd|הוּא אָרֹךְ, אֲבָל יָפֶה|It’s long, but beautiful|הָרוֹעֶה הֶחָכָם|The wise shepherd
#10|5|Helping others
= הַמּוֹרָה|לֵאָה
A מִי רוֹצָה לַעֲזֹר {0}?|Who wants to help {1}?
B אֲנִי! מָה צָרִיךְ לַעֲשׂוֹת?|Me! What needs to be done?
A צָרִיךְ {2}|We need {3}
B אֲנִי יְכוֹלָה {4}|I can {5}
A תּוֹדָה, לֵאָה. אַתְּ לֹא עֲסוּקָה?|Thank you, Leah. Aren’t you busy?
B לָזֶה תָּמִיד יֵשׁ לִי זְמַן|For this I always have time
O גַּם הַחֲבֵרָה שֶׁלִּי רוֹצָה|My friend wants to too
R נֶהֱדָר! אָז אַתֶּן בָּאוֹת?|Wonderful! So are you coming?
*לַשְּׁכֵנָה הַזְּקֵנָה|the elderly neighbor|לְהָבִיא לָהּ קְנִיּוֹת|to bring her groceries|בְּיוֹם רִאשׁוֹן וּבְיוֹם רְבִיעִי|on Sunday and Wednesday
*לַתַּלְמִידָה הַחֲדָשָׁה|the new student|לְהַסְבִּיר לָהּ אֵיפֹה הַכֹּל|to explain to her where everything is|לָשֶׁבֶת לְיָדָהּ|sit next to her
*לַחוֹלִים בְּבֵית הַחוֹלִים|the patients in the hospital|לָשִׁיר וּלְשַׂמֵּחַ אוֹתָם|to sing and make them happy|לְנַגֵּן בֶּחָלִיל|play the flute
*לַמִּשְׁפָּחָה שֶׁעָבְרָה דִּירָה|the family that moved|לִפְתֹּחַ אַרְגָּזִים|to open boxes|לְהָבִיא לָהֶם עוּגָה|bring them a cake
*בָּאֵרוּעַ שֶׁל בֵּית הַסֵּפֶר|at the school event|לְסַדֵּר כִּסְאוֹת|to arrange chairs|לָבוֹא שָׁעָה קֹדֶם|come an hour early
*לֶאֱסֹף בְּגָדִים לַחֹרֶף|collect clothes for the winter|לְמַיֵּן לְפִי גֹּדֶל|to sort by size|לְהָבִיא שַׂקִּיּוֹת|bring bags
#1|3|Choices
= אִמָּא|נוֹעָה
A מָה אַתְּ מַעֲדִיפָה, {0} אוֹ {1}?|What do you prefer, {2} or {3}?
B קָשֶׁה לִבְחֹר! אֲנִי בּוֹחֶרֶת {0}|It’s hard to choose! I choose {2}
A לָמָּה?|Why?
B כִּי {4}|Because {5}
A טוֹב, הַיּוֹם {0}|Good, today {2}
B וּמָחָר {1}!|And tomorrow {3}!
O אֶפְשָׁר גַּם וְגַם?|Can I have both?
R לֹא הַיּוֹם! רַק אֶחָד. מָה תִּבְחֲרִי?|Not today! Only one. What will you choose?
*גְּלִידָה|עוּגָה|ice cream|cake|חַם הַיּוֹם|it’s hot today
*תֵּה|שׁוֹקוֹ|tea|cocoa|כּוֹאֵב לִי הַגָּרוֹן|my throat hurts
*יָם|הָרִים|the sea|the mountains|אֲנִי אוֹהֶבֶת גַּלִּים|I love waves
*אוֹפַנַּיִם|הֲלִיכָה|a bicycle|walking|זֶה מַהֵר יוֹתֵר|it’s faster
*סִפּוּר|מִשְׂחָק|a story|a game|אֲנִי כְּבָר עֲיֵפָה|I’m already tired
*תַּפּוּחַ|אֲגָס|an apple|a pear|הוּא יוֹתֵר מָתוֹק|it’s sweeter
*כָּחֹל|יָרֹק|blue|green|זֶה הַצֶּבַע שֶׁל הַשָּׁמַיִם|it’s the color of the sky
*פַּסְטָה|אֹרֶז|pasta|rice|אָכַלְנוּ אֹרֶז אֶתְמוֹל|we ate rice yesterday
*גַּן חַיּוֹת|מוּזֵאוֹן|the zoo|the museum|יֵשׁ שָׁם גּוּר שֶׁל נָמֵר|there’s a tiger cub there
*צִיּוּר|שִׁירָה|drawing|singing|יֵשׁ לִי צְבָעִים חֲדָשִׁים|I have new colors
*מִיץ תַּפּוּזִים|לִימוֹנָדָה|orange juice|lemonade|אַבָּא סוֹחֵט אוֹתוֹ טָרִי|Father squeezes it fresh
*חָתוּל|כֶּלֶב|a cat|a dog|הוּא שָׁקֵט יוֹתֵר|it’s quieter
#17|8|Opinions
= אֵלִי|שִׁמְעוֹן
A מָה דַּעְתְּךָ עַל {0}?|What do you think about {1}?
B אֲנִי {2}|I’m {3}
A אֵיךְ אַתָּה מַסְבִּיר אֶת זֶה?|How do you explain that?
B {4}|{5}
A יֵשׁ גַּם צַד שֵׁנִי: {6}|There is another side too: {7}
B נָכוֹן, צָרִיךְ לִמְצֹא אֶת הָאִזּוּן|True, one has to find the balance
A בָּזֶה אֲנַחְנוּ מַסְכִּימִים!|On that we agree!
B אֲפִלּוּ אֲנַחְנוּ, סוֹף סוֹף|Even we do, at last
O עוֹד לֹא חָשַׁבְתִּי עַל זֶה לָעֹמֶק|I haven’t thought about it deeply yet
R אָז מָה אַתָּה אוֹמֵר מֵהַבֶּטֶן?|So what does your gut say?
*שִׁעוּרֵי בַּיִת|homework|בְּעַד, בִּתְנַאי שֶׁזֶּה מְעַט|in favor, if it’s a little|חֲזָרָה עוֹזֶרֶת לִזְכֹּר|Review helps you remember|הַיְלָדִים צְרִיכִים גַּם לָנוּחַ|children also need to rest
*חַיִּים בַּכְּפָר|life in a village|בְּעַד|in favor|הָאֲוִיר נָקִי וְהָאֲנָשִׁים קְרוֹבִים|The air is clean and people are close|הַכֹּל רָחוֹק, גַּם הָרוֹפֵא|everything is far, even the doctor
*עֲבוֹדָה מֵהַבַּיִת|working from home|מְהַסֵּס|hesitant|חוֹסְכִים נְסִיעוֹת, אֲבָל בּוֹדֵד|You save travel, but it’s lonely|יֵשׁ יוֹתֵר זְמַן לַמִּשְׁפָּחָה|there’s more time for family
*בִּנְיָנִים גְּבוֹהִים בָּעִיר|tall buildings in the city|נֶגֶד|against|הֵם מַסְתִּירִים אֶת הַשָּׁמַיִם|They hide the sky|אֲנָשִׁים צְרִיכִים מָקוֹם לָגוּר|people need a place to live
*קְרִיאָה עַל מָסָךְ|reading on a screen|מַעֲדִיף נְיָר|for paper|אֲנִי זוֹכֵר טוֹב יוֹתֵר מִסֵּפֶר|I remember better from a book|הַמָּסָךְ קַל יוֹתֵר לָקַחַת|a screen is easier to carry
*תַּחְבּוּרָה צִבּוּרִית חִנָּם|free public transport|בְּעַד|in favor|יִהְיוּ פָּחוֹת פְּקָקִים|There will be fewer traffic jams|מִישֶׁהוּ צָרִיךְ לְשַׁלֵּם עַל זֶה|someone has to pay for it
*לִלְמֹד מוּזִיקָה בְּבֵית הַסֵּפֶר|learning music in school|מְאוֹד בְּעַד|very much in favor|מוּזִיקָה מְלַמֶּדֶת לְהַקְשִׁיב|Music teaches you to listen|אֵין מַסְפִּיק שָׁעוֹת בַּיּוֹם|there aren’t enough hours in the day
#17|11|Opinions
= הַמּוֹרָה|רוּת
A הַאִם {0}?|{1}?
B לְדַעְתִּי {2}|In my opinion, {3}
A עַל מָה אַתְּ מִתְבַּסֶּסֶת?|What do you base that on?
B {4}|{5}
A וּמָה תַּגִּידִי לְמִי שֶׁחוֹשֵׁב אַחֶרֶת?|And what will you say to someone who thinks otherwise?
B שֶׁאֲנִי מוּכָנָה לְהַקְשִׁיב וְלִבְדֹּק שׁוּב|That I’m ready to listen and check again
A זֹאת תְּשׁוּבָה שֶׁל אָדָם חוֹשֵׁב|That’s the answer of a thinking person
B תּוֹדָה, כָּכָה לִמְּדוּ אוֹתִי בַּבַּיִת|Thank you, that’s how I was taught at home
O זֹאת שְׁאֵלָה מֻרְכֶּבֶת|That’s a complex question
R נָכוֹן, וְאֵין תְּשׁוּבָה אַחַת. מָה נוֹטֶה לִבֵּךְ?|True, and there’s no single answer. Which way do you lean?
*כֶּסֶף עוֹשֶׂה אֲנָשִׁים מְאֻשָּׁרִים|Does money make people happy|רַק עַד גְּבוּל מְסֻיָּם|only up to a certain limit|הַסִּפּוּק בָּא מִקְּשָׁרִים וּמִמַּשְׁמָעוּת|Satisfaction comes from relationships and meaning
*אֶפְשָׁר לְלַמֵּד סַבְלָנוּת|Can patience be taught|כֵּן, עִם דֻּגְמָה אִישִׁית|yes, by personal example|רָאִיתִי אֶת זֶה אֵצֶל סַבָּא|I saw it with my grandfather
*הָאֱמֶת תָּמִיד עֲדִיפָה|Is the truth always better|כֵּן, אֲבָל צָרִיךְ לוֹמַר אוֹתָהּ בְּרֹךְ|yes, but it should be said gently|מִלִּים קָשׁוֹת נִזְכָּרוֹת שָׁנִים|Harsh words are remembered for years
*הַמַּזָּל חָשׁוּב יוֹתֵר מִמַּאֲמָץ|Is luck more important than effort|לֹא, הַמַּאֲמָץ מֵכִין אֶת הַמַּזָּל|no, effort prepares the luck|מִי שֶׁמִּתְאַמֵּן מוּכָן לַהִזְדַּמְּנוּת|Whoever practices is ready for the chance
*הַמַּכְשִׁירִים קֵרְבוּ בֵּינֵינוּ|Have devices brought us closer|בַּמֶּרְחָק כֵּן, בַּשֻּׁלְחָן לֹא|at a distance yes, at the table no|בַּבַּיִת שֶׁלָּנוּ יֵשׁ שָׁעָה בְּלִי טֶלֶפוֹנִים|In our home there’s an hour without phones
#4|4|Money
= סַבָּא|דָּנִי
A מָה תַּעֲשֶׂה עִם הַכֶּסֶף?|What will you do with the money?
B אֲנִי חוֹסֵךְ בִּשְׁבִיל {0}|I’m saving for {1}
A כַּמָּה זֶה עוֹלֶה?|How much does it cost?
B {2} שֶׁקֶל. יֵשׁ לִי כְּבָר חֲצִי|{3} shekels. I already have half
A וְאֵיךְ תַּשִּׂיג אֶת הַשְּׁאָר?|And how will you get the rest?
B {4}|{5}
A חָכָם! הִנֵּה עוֹד קְצָת מִמֶּנִּי|Smart! Here’s a little more from me
B תּוֹדָה, סַבָּא! קֹדֶם אֶתֵּן מַעֲשֵׂר|Thank you, Grandfather! First I’ll give a tenth to charity
O אוּלַי כְּלוּם, אֲנִי אֶשְׁמֹר אוֹתוֹ|Maybe nothing, I’ll keep it
R לָמָּה, לְמָה אַתָּה שׁוֹמֵר?|Why, what are you keeping it for?
*אוֹפַנַּיִם|a bicycle|שְׁמוֹנֶה מֵאוֹת|Eight hundred|אֲנִי רוֹחֵץ מְכוֹנִיּוֹת לַשְּׁכֵנִים|I wash cars for the neighbors
*גִּיטָרָה|a guitar|אַרְבַּע מֵאוֹת|Four hundred|אֲנִי עוֹזֵר בַּמַּכֹּלֶת|I help in the grocery store
*מַצְלֵמָה|a camera|שֵׁשׁ מֵאוֹת|Six hundred|אֲנִי מוֹכֵר לִימוֹנָדָה בַּקַּיִץ|I sell lemonade in the summer
*מַתָּנָה לְאִמָּא|a present for Mother|מֵאָה|A hundred|אֲנִי מְטַיֵּל עִם הַכֶּלֶב שֶׁל הַשְּׁכֵנָה|I walk the neighbor’s dog
*שַׁחְמָט מֵעֵץ|a wooden chess set|מָאתַיִם|Two hundred|אֲנִי מְלַמֵּד יְלָדִים לְשַׂחֵק|I teach children to play
*טֶלֶסְקוֹפּ|a telescope|אֶלֶף|A thousand|אֲנִי עוֹבֵד אֵצֶל הַדּוֹד בַּחֻפְשָׁה|I work for my uncle on vacation
#4|10|Money
= הַיּוֹעֵץ|אַהֲרֹן
A מָה הַמַּטָּרָה שֶׁלְּךָ?|What is your goal?
B אֲנִי רוֹצֶה {0}|I want {1}
A וּמָה הַהוֹצָאָה הַגְּדוֹלָה שֶׁלְּךָ הַיּוֹם?|And what is your big expense today?
B {2}|{3}
A אֶפְשָׁר לְהַקְטִין אוֹתָהּ?|Can it be reduced?
B {4}|{5}
A יָפֶה. תִּכְתֹּב כָּל הוֹצָאָה בְּמֶשֶׁךְ חֹדֶשׁ|Good. Write down every expense for a month
B וְאָז נִפָּגֵשׁ וְנִרְאֶה תּוֹצָאוֹת|And then we’ll meet and see results
O אֲנִי עוֹד לֹא יוֹדֵעַ בְּדִיּוּק|I don’t know exactly yet
R אָז אֵיפֹה תִּרְצֶה לִהְיוֹת בְּעוֹד חָמֵשׁ שָׁנִים?|Then where would you like to be in five years?
*לִקְנוֹת דִּירָה|to buy an apartment|שְׂכַר הַדִּירָה|The rent|אוּלַי אֶעֱבֹר לִשְׁכוּנָה זוֹלָה יוֹתֵר|Maybe I’ll move to a cheaper neighborhood
*לִפְתֹּחַ עֵסֶק קָטָן|to open a small business|הַמְּכוֹנִית|The car|אֲנִי יָכוֹל לִנְסֹעַ בָּרַכֶּבֶת|I can take the train
*לִלְמֹד בָּאוּנִיבֶרְסִיטָה|to study at the university|אֲרוּחוֹת בַּחוּץ|Meals out|אֲנִי אֲבַשֵּׁל בַּבַּיִת|I’ll cook at home
*לָצֵאת מֵהַחוֹבוֹת|to get out of debt|כַּרְטִיס הָאַשְׁרַאי|The credit card|אֲנִי אֲשַׁלֵּם רַק בִּמְזֻמָּן|I’ll pay only in cash
*לַחְסֹךְ לַחֲתֻנָּה|to save for a wedding|קְנִיּוֹת בָּאִינְטֶרְנֶט|Online shopping|אֲחַכֶּה יוֹמַיִם לִפְנֵי כָּל קְנִיָּה|I’ll wait two days before every purchase
#5|6|City life
= הַשּׁוֹטֵר|יוֹסִי
A שָׁלוֹם, {0}|Hello, {1}
B סְלִיחָה, {2}|Sorry, {3}
A זֶה יָכוֹל לִהְיוֹת מְסֻכָּן|It can be dangerous
B אֲנִי מֵבִין. {4}|I understand. {5}
A יָפֶה. הַפַּעַם זֹאת רַק אַזְהָרָה|Good. This time it’s only a warning
B תּוֹדָה, אֲנִי אֶזָּהֵר|Thank you, I’ll be careful
O עָשִׂיתִי מַשֶּׁהוּ לֹא בְּסֵדֶר?|Did I do something wrong?
R כֵּן, אֲבָל אֶפְשָׁר לְתַקֵּן. לֹא שַׂמְתָּ לֵב?|Yes, but it can be fixed. Didn’t you notice?
*אַתָּה רוֹכֵב בְּלִי קַסְדָּה|you’re riding without a helmet|שָׁכַחְתִּי אוֹתָהּ בַּבַּיִת|I forgot it at home|אֵלֵךְ בָּרֶגֶל עַד הַבַּיִת|I’ll walk home
*חָצִיתָ בְּאוֹר אָדֹם|you crossed on a red light|הָיִיתִי עָסוּק בַּמַּחְשָׁבוֹת|I was busy with my thoughts|בַּפַּעַם הַבָּאָה אֲחַכֶּה לַיָּרֹק|Next time I’ll wait for the green
*אָסוּר לְשַׂחֵק פֹּה בְּכַדּוּר|you may not play ball here|לֹא רָאִיתִי אֶת הַשֶּׁלֶט|I didn’t see the sign|נַעֲבֹר לַמִּגְרָשׁ|We’ll move to the field
*אַתָּה עוֹמֵד עַל הַכְּבִישׁ|you’re standing in the road|חִכִּיתִי לָאוֹטוֹבּוּס|I was waiting for the bus|אֶעֱמֹד עַל הַמִּדְרָכָה|I’ll stand on the sidewalk
*הָאוֹפַנַּיִם חוֹסְמִים אֶת הַכְּנִיסָה|the bicycle is blocking the entrance|זֶה רַק לְרֶגַע|it’s only for a moment|אֲנִי מֵזִיז אוֹתָם עַכְשָׁו|I’m moving it now
#5|7|City life
= הַפְּקִידָה|הַתַּיָּר
A בָּרוּךְ הַבָּא לַמָּלוֹן!|Welcome to the hotel!
B תּוֹדָה. הִזְמַנְתִּי {0}|Thank you. I booked {1}
A כֵּן, אֲנִי רוֹאָה. לְכַמָּה לֵילוֹת?|Yes, I see. For how many nights?
B {2}. יֵשׁ {4}?|{3}. Is there {5}?
A יֵשׁ, בְּקוֹמָה שֵׁשׁ|There is, on the sixth floor
B מְצֻיָּן. וּמָתַי אֲרוּחַת הַבֹּקֶר?|Excellent. And when is breakfast?
A מִשֶּׁבַע עַד עֶשֶׂר. הִנֵּה הַמַּפְתֵּחַ|From seven to ten. Here is the key
B תּוֹדָה רַבָּה, לַיְלָה טוֹב|Thank you very much, good night
O אֵיזֶה מָקוֹם יָפֶה!|What a beautiful place!
R תּוֹדָה! יֵשׁ לְךָ הַזְמָנָה?|Thank you! Do you have a reservation?
*חֶדֶר עִם נוֹף לַיָּם|a room with a sea view|שְׁנֵי לֵילוֹת|Two nights|בְּרֵכָה|a pool
*חֶדֶר מִשְׁפָּחָה|a family room|שָׁבוּעַ|A week|חֲדַר מִשְׂחָקִים|a playroom
*חֶדֶר שָׁקֵט|a quiet room|לַיְלָה אֶחָד|One night|חֲדַר לִמּוּד|a study room
*חֶדֶר עִם מִרְפֶּסֶת|a room with a balcony|שְׁלֹשָׁה לֵילוֹת|Three nights|חֲדַר כֹּשֶׁר|a gym
*שְׁנֵי חֲדָרִים סְמוּכִים|two adjoining rooms|חֲמִשָּׁה לֵילוֹת|Five nights|בֵּית כְּנֶסֶת|a synagogue
#12|5|Music and art
= שָׂרָה|חַנָּה
A אֵיזֶה קוֹל יָפֶה! מָה זֶה?|What a beautiful sound! What is it?
B זֶה {0}. אֲנִי מְנַגֶּנֶת {1} שָׁנִים|It’s {2}. I’ve been playing for {3} years
A כַּמָּה זְמַן אַתְּ מִתְאַמֶּנֶת בְּיוֹם?|How long do you practice a day?
B {4}, חוּץ מִשַּׁבָּת|{5}, except Shabbat
A תְּנַגְּנִי לִי מַשֶּׁהוּ?|Will you play me something?
B בֶּטַח, נִגּוּן שֶׁלָּמַדְתִּי מִסַּבָּא|Sure, a tune I learned from Grandfather
O אוֹי, שָׁמַעְתְּ אוֹתִי?|Oh, you heard me?
R כֵּן, דֶּרֶךְ הַחַלּוֹן! בְּמָה אַתְּ מְנַגֶּנֶת?|Yes, through the window! What are you playing?
*כִּנּוֹר|שָׁלֹשׁ|a violin|three|חֲצִי שָׁעָה|Half an hour
*פְּסַנְתֵּר|חָמֵשׁ|a piano|five|שָׁעָה|An hour
*חָלִיל|שְׁתֵּי|a flute|two|עֶשְׂרִים דַּקּוֹת|Twenty minutes
*גִּיטָרָה|אַרְבַּע|a guitar|four|אַרְבָּעִים דַּקּוֹת|Forty minutes
*נֵבֶל|שֵׁשׁ|a harp|six|שָׁעָה וָחֵצִי|An hour and a half
*אָקוֹרְדְּיוֹן|שֶׁבַע|an accordion|seven|חֲצִי שָׁעָה|Half an hour
#12|8|Music and art
= הָאָמָּן|דָּוִד
A מָה אַתָּה רוֹאֶה בַּצִּיּוּר הַזֶּה?|What do you see in this painting?
B {0}|{1}
A מְעַנְיֵן! רֹב הָאֲנָשִׁים לֹא שָׂמִים לֵב|Interesting! Most people don’t notice
B וּלְמָה הִתְכַּוַּנְתָּ?|And what did you mean?
A {2}|{3}
B עַכְשָׁו אֲנִי רוֹאֶה אוֹתוֹ אַחֶרֶת|Now I see it differently
A זֶה הַיֹּפִי: כָּל אֶחָד מוֹצֵא מַשֶּׁהוּ אַחֵר|That’s the beauty: everyone finds something else
B אֶפְשָׁר לְצַיֵּר כָּכָה בְּכָל גִּיל?|Can one paint like that at any age?
O כַּמָּה זְמַן צִיַּרְתָּ אוֹתוֹ?|How long did you paint it?
R כִּמְעַט שָׁנָה. תִּסְתַּכֵּל שׁוּב, מָה יֵשׁ בּוֹ?|Almost a year. Look again, what is in it?
*אִישׁ לְבַד בְּתוֹךְ הָמוֹן|A man alone in a crowd|עַל הַבְּדִידוּת שֶׁל הָעִיר|About the loneliness of the city
*אוֹר קָטָן בְּתוֹךְ הַחֹשֶׁךְ|A little light in the darkness|עַל תִּקְוָה בִּזְמַנִּים קָשִׁים|About hope in hard times
*דֶּלֶת פְּתוּחָה וְאֵין אַף אֶחָד|An open door and nobody there|עַל הַכְנָסַת אוֹרְחִים|About welcoming guests
*עֵץ עִם שָׁרָשִׁים אֲרֻכִּים|A tree with long roots|עַל הַמִּשְׁפָּחָה שֶׁלִּי|About my family
*יָם שָׁקֵט וְסִירָה רֵיקָה|A quiet sea and an empty boat|עַל פְּרֵדָה מֵחָבֵר|About parting from a friend
#2|2|At the table
= אִמָּא|אֲרִי
A מִי מֵבִיא אֶת {0}?|Who will bring {1}?
B אֲנִי! אֵיפֹה זֶה?|Me! Where is it?
A {2}|{3}
B מָצָאתִי! לָשִׂים עַל הַשֻּׁלְחָן?|Found it! Should I put it on the table?
A כֵּן, לְיַד {4}|Yes, next to {5}
B הִנֵּה. עַכְשָׁו אֶפְשָׁר לֶאֱכֹל?|Here. Now can we eat?
O אֲנִי כְּבָר יוֹשֵׁב!|I’m already sitting!
R אָז רַק רֶגַע אֶחָד. תַּעֲזֹר לִי?|Then just one moment. Will you help me?
*הַמֶּלַח|the salt|בָּאָרוֹן|In the cupboard|הַסָּלָט|the salad
*הַמַּיִם|the water|בַּמְּקָרֵר|In the refrigerator|הַכּוֹסוֹת|the cups
*הַכַּפִּיּוֹת|the teaspoons|בַּמְּגֵרָה|In the drawer|הַקְּעָרוֹת|the bowls
*הַלֶּחֶם|the bread|עַל הַשַּׁיִשׁ|On the counter|הַגְּבִינָה|the cheese
*הַמַּפִּיּוֹת|the napkins|עַל הַמַּדָּף|On the shelf|הַצַּלָּחוֹת|the plates
*הַחַלָּה|the challah|בַּתַּנּוּר|In the oven|הַיַּיִן|the wine
*הַדְּבַשׁ|the honey|לְיַד הַחַלּוֹן|By the window|הַתַּפּוּחִים|the apples
*הַסִּיר|the pot|עַל הַכִּירַיִם|On the stove|הָאֹרֶז|the rice
*הַפֵּרוֹת|the fruit|בַּסַּל|In the basket|הָעוּגָה|the cake
*הַמִּיץ|the juice|בַּשַּׂקִּית|In the bag|הַמַּיִם|the water
#0|1|Colors and shapes
= הַמּוֹרָה|שָׂרָה
A מָה זֶה, שָׂרָה?|What is this, Sarah?
B זֶה {0}|This is {1}
A בְּאֵיזֶה צֶבַע?|In what color?
B {2}|{3}
A יָפֶה! וּמָה זֶה שָׁם?|Nice! And what is that there?
B זֶה {4}|That is {5}
O אֲנִי לֹא רוֹאָה טוֹב|I don’t see well
R בּוֹאִי קָרוֹב. מָה זֶה?|Come close. What is it?
*כַּדּוּר|a ball|אָדֹם|Red|סֵפֶר|a book
*בַּלּוֹן|a balloon|כָּחֹל|Blue|כִּסֵּא|a chair
*עִפָּרוֹן|a pencil|צָהֹב|Yellow|שֻׁלְחָן|a table
*תַּפּוּחַ|an apple|יָרֹק|Green|לֶחֶם|bread
*כּוֹבַע|a hat|לָבָן|White|מְעִיל|a coat
*פֶּרַח|a flower|סָגֹל|Purple|עֵץ|a tree
*חָתוּל|a cat|שָׁחֹר|Black|כֶּלֶב|a dog
*תִּיק|a bag|כָּתֹם|Orange|עֵט|a pen
*בַּיִת|a house|לָבָן וְכָחֹל|White and blue|גַּן|a garden
*דָּג|a fish|זָהָב|Gold|צָב|a turtle
#0|1|Numbers and counting
= אַבָּא|דָּנִי
A כַּמָּה {0} יֵשׁ פֹּה?|How many {1} are there here?
B {2}!|{3}!
A סָפַרְתָּ טוֹב?|Did you count well?
B כֵּן, אַבָּא. סָפַרְתִּי פַּעֲמַיִם|Yes, Father. I counted twice
A וְאִם נִקַּח אֶחָד?|And if we take one?
B אָז יֵשׁ {4}|Then there are {5}
O הַרְבֵּה!|A lot!
R כֵּן, אֲבָל כַּמָּה בְּדִיּוּק?|Yes, but how many exactly?
*תַּפּוּחִים|apples|חֲמִשָּׁה|Five|אַרְבָּעָה|four
*סְפָרִים|books|שִׁשָּׁה|Six|חֲמִשָּׁה|five
*כַּדּוּרִים|balls|שְׁלֹשָׁה|Three|שְׁנַיִם|two
*יְלָדִים|children|שְׁמוֹנָה|Eight|שִׁבְעָה|seven
*חֲתוּלִים|cats|אַרְבָּעָה|Four|שְׁלֹשָׁה|three
*פְּרָחִים|flowers|עֲשָׂרָה|Ten|תִּשְׁעָה|nine
*עֵצִים|trees|שִׁבְעָה|Seven|שִׁשָּׁה|six
*בַּלּוֹנִים|balloons|תִּשְׁעָה|Nine|שְׁמוֹנָה|eight
*כִּסְאוֹת|chairs|שִׁשָּׁה|Six|חֲמִשָּׁה|five
*עֶפְרוֹנוֹת|pencils|חֲמִשָּׁה|Five|אַרְבָּעָה|four
#0|1|Meeting people
= {0}|{1}
A שָׁלוֹם! אֲנִי {0}|Hello! I am {2}
B שָׁלוֹם {0}, אֲנִי {1}|Hello {2}, I am {3}
A מֵאַיִן אַתָּה?|Where are you from?
B אֲנִי {8}. וְאַתָּה?|I am from {5}. And you?
A אֲנִי {9}|I am from {7}
B נָעִים מְאוֹד!|Nice to meet you!
O שָׁלוֹם! אַתָּה חָדָשׁ פֹּה?|Hello! Are you new here?
R כֵּן! מָה הַשֵּׁם שֶׁלְּךָ?|Yes! What is your name?
*דָּנִי|אֲרִי|Danny|Ari|חֵיפָה|Haifa|צְפַת|Tzfat|מֵחֵיפָה|מִצְּפַת
*יוֹסִי|נֹעַם|Yossi|Noam|נְתַנְיָה|Netanya|אֵילַת|Eilat|מִנְּתַנְיָה|מֵאֵילַת
*דָּוִד|אֵלִי|David|Eli|לוֹנְדּוֹן|London|חֵיפָה|Haifa|מִלּוֹנְדּוֹן|מֵחֵיפָה
*יוֹנָתָן|שְׁמוּאֵל|Yonatan|Shmuel|טְבֶרְיָה|Tiberias|פָּרִיז|Paris|מִטְּבֶרְיָה|מִפָּרִיז
*אַהֲרֹן|יוֹסִי|Aharon|Yossi|נְיוּ יוֹרְק|New York|עַכּוֹ|Akko|מִנְּיוּ יוֹרְק|מֵעַכּוֹ
*אֲרִי|שִׁמְעוֹן|Ari|Shimon|צְפַת|Tzfat|טוֹרוֹנְטוֹ|Toronto|מִצְּפַת|מִטּוֹרוֹנְטוֹ
*נֹעַם|דָּוִד|Noam|David|אַשְׁדּוֹד|Ashdod|נְתַנְיָה|Netanya|מֵאַשְׁדּוֹד|מִנְּתַנְיָה
*אֵלִי|יוֹנָתָן|Eli|Yonatan|מֶלְבּוּרְן|Melbourne|טְבֶרְיָה|Tiberias|מִמֶּלְבּוּרְן|מִטְּבֶרְיָה
#0|4|Meeting people
= הַשְּׁכֵנָה|מִרְיָם
A אַתְּ חֲדָשָׁה בַּבִּנְיָן?|Are you new in the building?
B כֵּן, עָבַרְנוּ {0}|Yes, we moved {1}
A בְּרוּכָה הַבָּאָה! מֵאַיִן בָּאתֶם?|Welcome! Where did you come from?
B {8}. {4}|From {3}. {5}
A אַתְּ תִּתְרַגְּלִי מַהֵר|You’ll get used to it quickly
B יֵשׁ פֹּה יְלָדוֹת בַּגִּיל שֶׁלִּי?|Are there girls my age here?
A כֵּן! {6} גָּרָה בַּקּוֹמָה הַשְּׁנִיָּה|Yes! {7} lives on the second floor
B יֹפִי, אֲנִי אֵלֵךְ לְהַכִּיר אוֹתָהּ|Great, I’ll go and meet her
O לֹא, אֲנִי מְבַקֶּרֶת אֶת סַבְתָּא|No, I’m visiting Grandmother
R אָה, אַתְּ הַנֶּכְדָּה! אָז גַּם אַתֶּם עֲבַרְתֶּם לְפֹה?|Ah, you’re the granddaughter! So you moved here too?
*לִפְנֵי שָׁבוּעַ|a week ago|חֵיפָה|Haifa|שָׁם הָיָה יָם|There was sea there|דִּינָה|Dina|מֵחֵיפָה
*אֶתְמוֹל|yesterday|יְרוּשָׁלַיִם|Jerusalem|פֹּה חַם יוֹתֵר|It’s hotter here|לֵאָה|Leah|מִירוּשָׁלַיִם
*בַּקַּיִץ|in the summer|צָרְפַת|France|אֲנִי עוֹד לוֹמֶדֶת עִבְרִית|I’m still learning Hebrew|נוֹעָה|Noa|מִצָּרְפַת
*לִפְנֵי חֹדֶשׁ|a month ago|הַצָּפוֹן|the north|שָׁם הָיָה שָׁקֵט יוֹתֵר|It was quieter there|חַנָּה|Chana|מֵהַצָּפוֹן
*הַשָּׁבוּעַ|this week|אַנְגְלִיָּה|England|שָׁם תָּמִיד יוֹרֵד גֶּשֶׁם|It always rains there|רוּת|Ruth|מֵאַנְגְלִיָּה
*אַחֲרֵי פֶּסַח|after Pesach|אַשְׁדּוֹד|Ashdod|הַחֶדֶר הֶחָדָשׁ גָּדוֹל|The new room is big|אֶסְתֵּר|Esther|מֵאַשְׁדּוֹד
#1|3|My day
= סַבְתָּא|יוֹסִי
A מָה עָשִׂיתָ הַיּוֹם, יוֹסִי?|What did you do today, Yossi?
B בַּבֹּקֶר {0}|In the morning {1}
A וְאַחַר כָּךְ?|And afterwards?
B אַחַר כָּךְ {2}|Afterwards {3}
A יוֹם מָלֵא! מָה הָיָה הֲכִי טוֹב?|A full day! What was best?
B {4}, סַבְתָּא|{5}, Grandmother
O כְּלוּם מְיֻחָד|Nothing special
R אֲנִי לֹא מַאֲמִינָה! מָה הָיָה בַּבֹּקֶר?|I don’t believe it! What was in the morning?
*לָמַדְתִּי|I studied|שִׂחַקְתִּי בַּגַּן|I played in the park|הַמִּשְׂחָק|The game
*הָיָה לִי מִבְחָן|I had a test|הָלַכְתִּי לַסִּפְרִיָּה|I went to the library|הַסֵּפֶר הֶחָדָשׁ|The new book
*עָזַרְתִּי לְאַבָּא|I helped Father|אָכַלְנוּ פָלָאפֶל|we ate falafel|הַפָלָאפֶל|The falafel
*נָסַעְנוּ לַשּׁוּק|we went to the market|בִּשַּׁלְנוּ יַחַד|we cooked together|הַבִּשּׁוּל|The cooking
*הָיָה שִׁעוּר צִיּוּר|there was an art lesson|צִיַּרְתִּי סוּס|I drew a horse|הַסּוּס שֶׁלִּי|My horse
*נִקִּיתִי אֶת הַחֶדֶר|I cleaned my room|דָּוִד בָּא אֵלַי|David came to me|הַבִּקּוּר שֶׁל דָּוִד|David’s visit
*שָׂחִיתִי בַּבְּרֵכָה|I swam in the pool|יָשַׁנְתִּי שָׁעָה|I slept an hour|הַבְּרֵכָה|The pool
*הָיִיתִי אֵצֶל הָרוֹפֵא|I was at the doctor|קִבַּלְתִּי גְּלִידָה|I got ice cream|הַגְּלִידָה|The ice cream
*נָטַעְנוּ עֵץ בַּחֲצַר בֵּית הַסֵּפֶר|we planted a tree in the school yard|הִשְׁקֵינוּ אוֹתוֹ|we watered it|הָעֵץ שֶׁלָּנוּ|Our tree
*לָמַדְנוּ שִׁיר חָדָשׁ|we learned a new song|שַׁרְנוּ לְכָל בֵּית הַסֵּפֶר|we sang for the whole school|הַשִּׁיר|The song
#2|4|In the kitchen garden
= רוּת|סַבְתָּא
A מָה אַתְּ מְגַדֶּלֶת פֹּה, סַבְתָּא?|What are you growing here, Grandmother?
B זֶה {0}|This is {1}
A מָתַי אֶפְשָׁר לֶאֱכֹל אוֹתוֹ?|When can we eat it?
B {2}|{3}
A כַּמָּה מַיִם הוּא צָרִיךְ?|How much water does it need?
B {4}|{5}
A אֲנִי אֶשְׁמֹר עָלָיו כְּשֶׁתִּסְעִי|I’ll watch over it when you travel
B תּוֹדָה, יֵשׁ לָךְ יָדַיִם טוֹבוֹת|Thank you, you have good hands
O תָּרִיחִי וְתַגִּידִי לִי!|Smell it and tell me!
R אָה, זֶה מֻכָּר לִי! מָה זֶה?|Ah, it’s familiar! What is it?
*בָּזִילִיקוּם|basil|עוֹד שָׁבוּעַ|In another week|קְצָת כָּל בֹּקֶר|A little every morning
*מְלָפְפוֹן|a cucumber|כְּשֶׁהוּא כָּזֶה, כְּמוֹ הַיָּד שֶׁלָּךְ|When it’s this big, like your hand|הַרְבֵּה, הוּא כִּמְעַט כֻּלּוֹ מַיִם|A lot, it’s almost all water
*לִימוֹן|a lemon|בַּחֹרֶף, כְּשֶׁיִּהְיֶה צָהֹב|In winter, when it’s yellow|פַּעֲמַיִם בְּשָׁבוּעַ|Twice a week
*תִּירָס|corn|בְּסוֹף הַקַּיִץ|At the end of the summer|כָּל יוֹם, כְּשֶׁחַם|Every day, when it’s hot
*תּוּת|a strawberry|עַכְשָׁו! קְחִי אֶחָד|Now! Take one|רַק לַשָּׁרָשִׁים, לֹא לֶעָלִים|Only to the roots, not the leaves
*שׁוּם|garlic|בָּאָבִיב|In the spring|מְעַט מְאוֹד|Very little
*גֶּזֶר|a carrot|עוֹד חֹדֶשׁ, הוּא עֲדַיִן קָטָן|In another month, it’s still small|כָּל יוֹמַיִם|Every two days
#14|6|Problems and solutions
= חַנָּה|רִבְקָה
A יֵשׁ לִי בְּעָיָה. {0}|I have a problem. {1}
B אַל תִּדְאֲגִי. נִסִּית {2}?|Don’t worry. Did you try {3}?
A נִסִּיתִי, וְזֶה לֹא עָזַר|I tried, and it didn’t help
B אָז אוּלַי {4}|Then maybe {5}
A לֹא חָשַׁבְתִּי עַל זֶה!|I didn’t think of that!
B שְׁתַּיִם חוֹשְׁבוֹת טוֹב יוֹתֵר מֵאַחַת|Two think better than one
O בֶּאֱמֶת? סַפְּרִי לִי הַכֹּל|Really? Tell me everything
R זֶה סִפּוּר אָרֹךְ. מָה הָיִית עוֹשָׂה בִּמְקוֹמִי?|It’s a long story. What would you do in my place?
*הַחֻלְצָה שֶׁלִּי הִתְלַכְלְכָה בְּיַיִן|My shirt got stained with wine|לְכַבֵּס אוֹתָהּ|washing it|תָּשִׂימִי מֶלַח וּמַיִם קָרִים|put salt and cold water on it
*הַדֶּלֶת נִנְעֲלָה וְהַמַּפְתֵּחַ בִּפְנִים|The door locked with the key inside|לְהִתְקַשֵּׁר לְאִמָּא|calling Mother|יֵשׁ מַפְתֵּחַ אֵצֶל הַשְּׁכֵנָה|the neighbor has a key
*אֲנִי לֹא מַצְלִיחָה לִישֹׁן|I can’t sleep|לִשְׁתּוֹת חָלָב חַם|drinking warm milk|תִּקְרְאִי סֵפֶר מְשַׁעֲמֵם|read a boring book
*הָעוּגָה נִשְׂרְפָה וְהָאוֹרְחִים בַּדֶּרֶךְ|The cake burned and the guests are on the way|לַחְתֹּךְ אֶת הַשָּׂרוּף|cutting off the burnt part|נָכִין סָלָט פֵּרוֹת|we’ll make a fruit salad
*אָחִי מְנַגֵּן בְּתֹף כְּשֶׁאֲנִי לוֹמֶדֶת|My brother drums while I study|לְבַקֵּשׁ מִמֶּנּוּ יָפֶה|asking him nicely|תִּקְבְּעוּ שָׁעוֹת לָרַעַשׁ|set hours for noise
*שָׁכַחְתִּי אֶת הַנְּאוּם שֶׁלִּי|I forgot my speech|לִקְרֹא אוֹתוֹ שׁוּב|reading it again|תִּכְתְּבִי רַק שָׁלֹשׁ מִלִּים עַל כַּרְטִיס|write just three words on a card
*יֵשׁ נְמָלִים בַּמִּטְבָּח|There are ants in the kitchen|לְנַקּוֹת אֶת הָרִצְפָּה|cleaning the floor|תִּסְגְּרִי אֶת צִנְצֶנֶת הַדְּבַשׁ|close the honey jar
#14|10|Problems and solutions
= הַמְּנַהֵל|אַהֲרֹן
A הַפְּרוֹיֶקְט מִתְעַכֵּב. מָה הַסִּבָּה?|The project is delayed. What is the reason?
B {0}|{1}
A וּמָה אַתָּה מַצִּיעַ?|And what do you suggest?
B {2}|{3}
A זֶה יַעֲלֶה לָנוּ יוֹתֵר?|Will it cost us more?
B {4}|{5}
A בְּסֵדֶר. תְּעַדְכֵּן אוֹתִי כָּל יוֹם|All right. Update me every day
B אֶשְׁלַח סִכּוּם קָצָר כָּל עֶרֶב|I’ll send a short summary every evening
O אֲנִי לוֹקֵחַ אַחְרָיוּת עַל זֶה|I take responsibility for it
R אֲנִי מַעֲרִיךְ אֶת זֶה. אֲבָל מָה בְּדִיּוּק קָרָה?|I appreciate that. But what exactly happened?
*הַסַּפָּק לֹא שָׁלַח אֶת הַחֲלָקִים|The supplier didn’t send the parts|לְהַזְמִין מִסַּפָּק אַחֵר|To order from another supplier|קְצָת, אֲבָל נַחְסֹךְ זְמַן|A little, but we’ll save time
*שְׁנֵי עוֹבְדִים חוֹלִים|Two workers are sick|לְחַלֵּק מֵחָדָשׁ אֶת הַמְּשִׂימוֹת|To divide the tasks again|לֹא, זֶה רַק עִנְיָן שֶׁל סֵדֶר|No, it’s only a matter of order
*הַתָּכְנִית הִשְׁתַּנְּתָה בָּאֶמְצַע|The plan changed in the middle|לְאַשֵּׁר גִּרְסָה סוֹפִית הַיּוֹם|To approve a final version today|לֶהֶפֶךְ, זֶה יוֹזִיל|The opposite, it will make it cheaper
*הַתָּכְנָה קוֹרֶסֶת שׁוּב וָשׁוּב|The software crashes again and again|לַחְזֹר לַגִּרְסָה הַקּוֹדֶמֶת|To go back to the previous version|לֹא, הִיא כְּבָר שֶׁלָּנוּ|No, it’s already ours
*לֹא הֵבַנּוּ מָה הַלָּקוֹחַ רוֹצֶה|We didn’t understand what the customer wants|לִקְבֹּעַ אִתּוֹ פְּגִישָׁה מָחָר|To set a meeting with him tomorrow|רַק כּוֹס קָפֶה|Only a cup of coffee
#17|9|News and the world
= אַבָּא|דָּוִד
A שָׁמַעְתָּ מָה קָרָה בָּעִיר?|Did you hear what happened in the city?
B כֵּן, {0}|Yes, {1}
A זֶה טוֹב אוֹ רַע, לְדַעְתְּךָ?|Is it good or bad, in your opinion?
B {2}|{3}
A וּמָה אוֹמְרִים הַשְּׁכֵנִים?|And what do the neighbors say?
B {4}|{5}
A אֲנִי אֶבְדֹּק בָּעִתּוֹן לִפְנֵי שֶׁאַחְלִיט|I’ll check in the newspaper before I decide
B גַּם אֲנִי לֹא מַאֲמִין לְכָל שְׁמוּעָה|I don’t believe every rumor either
O לֹא, הָיִיתִי עָסוּק כָּל הַיּוֹם|No, I was busy all day
R מְדַבְּרִים עַל זֶה בְּכָל מָקוֹם! לֹא שָׁמַעְתָּ כְּלוּם?|They’re talking about it everywhere! You heard nothing?
*סָגְרוּ אֶת הַכְּבִישׁ הָרָאשִׁי לְשָׁנָה|they closed the main road for a year|קָשֶׁה עַכְשָׁו, טוֹב בֶּעָתִיד|Hard now, good in the future|הֵם מִתְלוֹנְנִים עַל הָרַעַשׁ|They complain about the noise
*בּוֹנִים סִפְרִיָּה חֲדָשָׁה|they’re building a new library|מְצֻיָּן, חִכִּינוּ לָזֶה|Excellent, we waited for it|הֵם רוֹצִים גַּם מִגְרָשׁ מִשְׂחָקִים|They want a playground too
*הַמַּאֲפִיָּה הַיְשָׁנָה נִסְגֶּרֶת|the old bakery is closing|עָצוּב מְאוֹד|Very sad|הֵם אוֹסְפִים כֶּסֶף לְהַצִּיל אוֹתָהּ|They’re collecting money to save it
*מָצְאוּ פְּסֵיפָס עַתִּיק מִתַּחַת לַחֲנָיָה|they found an ancient mosaic under the parking lot|מְרַגֵּשׁ! זֶה חֵלֶק מֵהַהִיסְטוֹרְיָה שֶׁלָּנוּ|Exciting! It’s part of our history|הֵם שׁוֹאֲלִים אֵיפֹה יַחְנוּ|They ask where they’ll park
*הַמְּחִירִים בַּשּׁוּק עָלוּ|the prices in the market went up|רַע לַמִּשְׁפָּחוֹת|Bad for families|הֵם קוֹנִים פָּחוֹת פֵּרוֹת|They buy less fruit
#9|6|Torah and learning
= הָרַב|אֲרִי
A עַל מָה לְמַדְתֶּם הַשָּׁבוּעַ?|What did you learn about this week?
B לָמַדְנוּ עַל {0}|We learned about {1}
A וּמָה הִפְתִּיעַ אוֹתְךָ?|And what surprised you?
B {2}|{3}
A יָפֶה! מָה אֶפְשָׁר לִלְמֹד מִזֶּה?|Nice! What can we learn from it?
B {4}|{5}
A תַּגִּיד אֶת זֶה בְּשֻׁלְחַן הַשַּׁבָּת|Say it at the Shabbat table
B אַבָּא יִשְׂמַח לִשְׁמֹעַ|Father will be happy to hear
O אֶפְשָׁר לִשְׁאֹל שְׁאֵלָה קֹדֶם?|May I ask a question first?
R תָּמִיד! שְׁאֵלָה טוֹבָה הִיא חֲצִי תְּשׁוּבָה. עַל מָה?|Always! A good question is half an answer. About what?
*אַבְרָהָם וְהָאוֹרְחִים|Avraham and the guests|הוּא רָץ אֲלֵיהֶם בְּיוֹם חַם|He ran to them on a hot day|לְקַבֵּל אוֹרְחִים בְּשִׂמְחָה|To welcome guests with joy
*רִבְקָה וְהַגְּמַלִּים|Rivka and the camels|הִיא הִשְׁקְתָה אֶת כֻּלָּם לְבַד|She watered them all alone|לַעֲזֹר בְּלִי שֶׁמְּבַקְּשִׁים|To help without being asked
*יוֹסֵף וְאֶחָיו|Yosef and his brothers|הוּא סָלַח לָהֶם|He forgave them|שֶׁאֶפְשָׁר לְהַתְחִיל מֵחָדָשׁ|That one can start anew
*מֹשֶׁה וְהַסְּנֶה|Moshe and the burning bush|הוּא סָר לִרְאוֹת|He turned aside to look|לָשִׂים לֵב לְמָה שֶׁסְּבִיבֵנוּ|To notice what is around us
*נֹחַ וְהַתֵּבָה|Noach and the ark|הוּא בָּנָה אוֹתָהּ שָׁנִים רַבּוֹת|He built it for many years|לֹא לְוַתֵּר גַּם כְּשֶׁצּוֹחֲקִים|Not to give up even when people laugh
*הַמְּרַגְּלִים|the spies|רַק שְׁנַיִם אָמְרוּ דָּבָר טוֹב|Only two said something good|לָעֲמֹד עַל הָאֱמֶת|To stand by the truth
*מִרְיָם וְהַתֵּבָה בַּיְאוֹר|Miriam and the basket in the Nile|הִיא לֹא עָזְבָה אֶת אָחִיהָ|She didn’t leave her brother|לִשְׁמֹר עַל הַמִּשְׁפָּחָה|To watch over the family
*בְּצַלְאֵל|Betzalel|הוּא הָיָה צָעִיר מְאוֹד|He was very young|שֶׁכָּל אֶחָד יָכוֹל לִתְרֹם|That everyone can contribute
*הַלֵּל וְהַשֶּׁלֶג|Hillel and the snow|הוּא שָׁמַע תּוֹרָה מֵהַגַּג|He listened to Torah from the roof|שֶׁלּוֹמְדִים גַּם כְּשֶׁקָּשֶׁה|That we learn even when it’s hard
*רַבִּי עֲקִיבָא|Rabbi Akiva|הוּא הִתְחִיל לִלְמֹד בְּגִיל אַרְבָּעִים|He started learning at the age of forty|שֶׁאַף פַּעַם לֹא מְאֻחָר|That it’s never too late
#9|3|Torah and learning
= אַבָּא|יוֹסִי
A עַל מִי לְמַדְתֶּם הַיּוֹם?|Who did you learn about today?
B עַל {0}|About {1}
A וּמָה הוּא עָשָׂה?|And what did he do?
B הוּא {2}|He {3}
A יָפֶה מְאוֹד! אָהַבְתָּ אֶת הַסִּפּוּר?|Very nice! Did you like the story?
B כֵּן! סַפֵּר לִי אוֹתוֹ שׁוּב|Yes! Tell it to me again
O זֶה סוֹד, תְּנַחֵשׁ|It’s a secret, guess
R אָדָם? דָּוִד? אֲנִי מְוַתֵּר! עַל מִי?|Adam? David? I give up! About whom?
*נֹחַ|Noach|בָּנָה תֵּבָה גְּדוֹלָה|built a big ark
*אַבְרָהָם|Avraham|הָלַךְ לְאֶרֶץ חֲדָשָׁה|went to a new land
*יַעֲקֹב|Yaakov|חָלַם עַל סֻלָּם|dreamed of a ladder
*יוֹסֵף|Yosef|לָבַשׁ כֻּתֹּנֶת פַּסִּים|wore a striped coat
*מֹשֶׁה|Moshe|הוֹצִיא אוֹתָנוּ מִמִּצְרַיִם|took us out of Egypt
*דָּוִד|David|נִגֵּן בְּכִנּוֹר|played a harp
*שְׁלֹמֹה|Shlomo|בָּנָה אֶת בֵּית הַמִּקְדָּשׁ|built the Temple
*יוֹנָה|Yonah|הָיָה בְּתוֹךְ דָּג גָּדוֹל|was inside a big fish
*יְהוֹשֻׁעַ|Yehoshua|הִקִּיף אֶת יְרִיחוֹ|went around Jericho
*אַהֲרֹן|Aharon|הִדְלִיק אֶת הַמְּנוֹרָה|lit the Menorah
#7|7|Giving advice
= יוֹסִי|אַהֲרֹן
A אֲנִי צָרִיךְ עֵצָה. {0}|I need advice. {1}
B {2}?|{3}?
A כֵּן, וַאֲנִי לֹא יוֹדֵעַ מָה לַעֲשׂוֹת|Yes, and I don’t know what to do
B כְּדַאי לְךָ {4}|You should {5}
A וְאִם זֶה לֹא יִצְלַח?|And if that doesn’t work?
B אָז תִּתְקַשֵּׁר אֵלַי, וְנַחְשֹׁב יַחַד|Then call me, and we’ll think together
O אֲנִי? אֲנִי הָאַחֲרוֹן לָתֵת עֵצוֹת!|Me? I’m the last one to give advice!
R דַּוְקָא אַתָּה! אַתָּה מֵבִין אוֹתִי. אָז מָה דַּעְתְּךָ?|You of all people! You understand me. So what do you think?
*רַבְתִּי עִם חָבֵר טוֹב|I fought with a good friend|הוּא עֲדַיִן כּוֹעֵס|Is he still angry|לְהִתְקַשֵּׁר אֵלָיו רִאשׁוֹן|be the first to call him
*הִזְמִינוּ אוֹתִי לִשְׁתֵּי מְסִבּוֹת|I was invited to two parties|בְּאוֹתוֹ עֶרֶב|On the same evening|לָלֶכֶת לְכָל אַחַת לְשָׁעָה|go to each one for an hour
*אֲנִי מְאַחֵר כָּל בֹּקֶר|I’m late every morning|אַתָּה הוֹלֵךְ לִישֹׁן מְאֻחָר|Do you go to sleep late|לְהָכִין אֶת הַתִּיק בָּעֶרֶב|prepare your bag in the evening
*אֲנִי מִתְבַּיֵּשׁ לְדַבֵּר בַּכִּתָּה|I’m shy to speak in class|גַּם כְּשֶׁאַתָּה יוֹדֵעַ אֶת הַתְּשׁוּבָה|Even when you know the answer|לְהַתְחִיל בִּשְׁאֵלָה אַחַת בְּיוֹם|start with one question a day
*שָׁבַרְתִּי אֶת הָאֲגַרְטָל שֶׁל סַבְתָּא|I broke Grandmother’s vase|הִיא כְּבָר יוֹדַעַת|Does she already know|לְסַפֵּר לָהּ אֶת הָאֱמֶת הַיּוֹם|tell her the truth today
*הֶחָבֵר שֶׁלִּי עָצוּב וְלֹא אוֹמֵר לָמָּה|My friend is sad and doesn’t say why|שָׁאַלְתָּ אוֹתוֹ בְּשֶׁקֶט|Did you ask him quietly|פָּשׁוּט לָשֶׁבֶת אִתּוֹ|simply sit with him
*הִצִּיעוּ לִי לִהְיוֹת רֹאשׁ הַקְּבוּצָה|They offered me to be team captain|וְאַתָּה חוֹשֵׁשׁ|And you’re worried|לְנַסּוֹת חֹדֶשׁ אֶחָד|try it for one month
#16|9|Science and ideas
= הַמּוֹרֶה|יוֹנָתָן
A לָמָּה, לְדַעְתְּךָ, {0}?|Why, in your opinion, {1}?
B אוּלַי כִּי {2}|Maybe because {3}
A אֵיךְ אֶפְשָׁר לִבְדֹּק אֶת זֶה?|How can we check that?
B {4}|{5}
A רַעְיוֹן טוֹב! מָה נִצְטָרֵךְ?|A good idea! What will we need?
B רַק סַבְלָנוּת וּמַחְבֶּרֶת|Only patience and a notebook
A אָז נַתְחִיל בְּיוֹם רִאשׁוֹן|Then we’ll start on Sunday
B אֲנִי כְּבָר סַקְרָן לָדַעַת|I’m already curious to know
O אַף פַּעַם לֹא שַׂמְתִּי לֵב לָזֶה|I never noticed that
R רֹב הָאֲנָשִׁים לֹא! נְסֵה לְנַחֵשׁ|Most people don’t! Try to guess
*הַשָּׁמַיִם כְּחֻלִּים|the sky is blue|הָאוֹר מִתְפַּזֵּר בָּאֲוִיר|the light scatters in the air|נָאִיר פָּנָס דֶּרֶךְ מַיִם עִם חָלָב|We’ll shine a flashlight through water with milk
*הָעֵצִים מַשִּׁירִים עָלִים|the trees shed leaves|הֵם חוֹסְכִים מַיִם בַּחֹרֶף|they save water in winter|נַשְׁוֶה שְׁנֵי עֲצִיצִים|We’ll compare two plants
*קֶרַח צָף עַל הַמַּיִם|ice floats on water|הוּא קַל יוֹתֵר מֵהַמַּיִם|it’s lighter than water|נִשְׁקֹל כּוֹס מַיִם וְכוֹס קֶרַח|We’ll weigh a cup of water and a cup of ice
*הַיָּרֵחַ מְשַׁנֶּה צוּרָה|the moon changes shape|הַשֶּׁמֶשׁ מְאִירָה כָּל פַּעַם צַד אַחֵר|the sun lights a different side each time|נְצַיֵּר אוֹתוֹ כָּל לַיְלָה|We’ll draw it every night
*הַנְּמָלִים הוֹלְכוֹת בְּשׁוּרָה|ants walk in a line|הֵן מַשְׁאִירוֹת רֵיחַ|they leave a scent|נָשִׂים דַּף עַל הַשְּׁבִיל שֶׁלָּהֶן|We’ll put a page on their path
*אֲנַחְנוּ שׁוֹמְעִים הֵד|we hear an echo|הַקּוֹל חוֹזֵר מֵהַקִּיר|the sound returns from the wall|נִצְעַק בְּחֶדֶר רֵיק וּבְחֶדֶר מָלֵא|We’ll shout in an empty room and a full one
#16|13|Science and ideas
= הַמַּרְצֶה|שְׁמוּאֵל
A מָה שְׁאֵלַת הַמֶּחְקָר שֶׁלְּךָ?|What is your research question?
B {0}|{1}
A וּמָה הַהַשְׁעָרָה?|And what is the hypothesis?
B {2}|{3}
A אֵיךְ תֶּאֱסֹף אֶת הַנְּתוּנִים?|How will you collect the data?
B {4}|{5}
A קַח בְּחֶשְׁבּוֹן שֶׁיֵּשׁ גּוֹרְמִים נוֹסָפִים|Take into account that there are other factors
B נָכוֹן, אַצִּיג גַּם אֶת הַמִּגְבָּלוֹת|True, I’ll present the limitations too
O אֲנִי עֲדַיִן מְצַמְצֵם אֶת הַנּוֹשֵׂא|I’m still narrowing the topic
R זֶה שָׁלָב חָשׁוּב. וּמָה נִשְׁאַר בֵּינְתַיִם?|That’s an important stage. And what is left for now?
*אֵיךְ שֵׁנָה מַשְׁפִּיעָה עַל זִכָּרוֹן|How sleep affects memory|שֶׁשֵּׁנָה קְצָרָה פּוֹגַעַת בּוֹ|That short sleep harms it|בְּיוֹמָנֵי שֵׁנָה וּמִבְחָנִים|With sleep diaries and tests
*הַאִם מוּזִיקָה מְשַׁפֶּרֶת רִכּוּז|Does music improve concentration|שֶׁרַק מוּזִיקָה בְּלִי מִלִּים|That only music without words|בְּנִסּוּי עִם שָׁלֹשׁ קְבוּצוֹת|In an experiment with three groups
*לָמָּה צְעִירִים עוֹזְבִים אֶת הַכְּפָרִים|Why young people leave the villages|שֶׁהַסִּבָּה הָעִקָּרִית הִיא תַּעֲסוּקָה|That the main reason is employment|בְּרַאֲיוֹנוֹת וּבִסְקָרִים|With interviews and surveys
*אֵיךְ יְלָדִים רוֹכְשִׁים שָׂפָה שְׁנִיָּה|How children acquire a second language|שֶׁהַמִּשְׂחָק חָשׁוּב מֵהַשִּׁנּוּן|That play matters more than memorizing|בְּתַצְפִּיּוֹת בַּגַּן|With observations in the kindergarten
*מָה גּוֹרֵם לַאֲנָשִׁים לִתְרֹם|What makes people donate|שֶׁסִּפּוּר אִישִׁי מַשְׁפִּיעַ יוֹתֵר מִמִּסְפָּרִים|That a personal story has more effect than numbers|בְּהַשְׁוָאָה בֵּין שְׁתֵּי פְּנִיּוֹת|By comparing two appeals
#0|1|Where is it?
= אִמָּא|נוֹעָה
A אֵיפֹה {0}?|Where is {1}?
B {0} {2}|{3}
A אַתְּ רוֹאָה?|Do you see?
B כֵּן, אִמָּא, הִנֵּה!|Yes, Mother, here!
A יֹפִי! תּוֹדָה, נוֹעָה|Great! Thank you, Noa
B בְּבַקָּשָׁה, אִמָּא|You’re welcome, Mother
O אֲנִי לֹא יוֹדַעַת|I don’t know
R בּוֹאִי נְחַפֵּשׂ! אָז אֵיפֹה?|Let’s look! So where?
*הַסֵּפֶר|the book|עַל הַשֻּׁלְחָן|The book is on the table
*הַכַּדּוּר|the ball|בַּגַּן|The ball is in the garden
*הֶחָתוּל|the cat|עַל הַכִּסֵּא|The cat is on the chair
*הַתִּיק|the bag|לְיַד הַדֶּלֶת|The bag is by the door
*הַכּוֹבַע|the hat|עַל הַמִּטָּה|The hat is on the bed
*הַתַּפּוּחַ|the apple|בַּסַּל|The apple is in the basket
*הַמַּיִם|the water|בַּכּוֹס|The water is in the cup
*אַבָּא|Father|בַּמִּטְבָּח|Father is in the kitchen
*הָעִפָּרוֹן|the pencil|בַּקַּלְמָר|The pencil is in the pencil case
*הַתִּינוֹק|the baby|בַּחֶדֶר|The baby is in the room
*הַכֶּלֶב|the dog|מִתַּחַת לָעֵץ|The dog is under the tree
*הַמְּעִיל|the coat|בָּאָרוֹן|The coat is in the closet
#2|1|Do you like it?
= סַבָּא|אֲרִי
A אַתָּה אוֹהֵב {0}?|Do you like {1}?
B כֵּן, אֲנִי אוֹהֵב מְאוֹד!|Yes, I like it a lot!
A וּמָה עִם {2}?|And what about {3}?
B לֹא, אֲנִי לֹא אוֹהֵב {2}|No, I don’t like {3}
A אָז הִנֵּה {0}|So here is {1}
B תּוֹדָה, סַבָּא! טָעִים|Thank you, Grandfather! Tasty
O וְאַתָּה, סַבָּא?|And you, Grandfather?
R אֲנִי אוֹהֵב הַכֹּל! וְאַתָּה?|I like everything! And you?
*תַּפּוּחַ|an apple|בָּצָל|onion
*שׁוֹקוֹלָד|chocolate|זֵיתִים|olives
*לֶחֶם עִם דְּבַשׁ|bread with honey|דָּג|fish
*בָּנָנָה|a banana|גֶּזֶר|carrots
*עוּגָה|cake|סָלָט|salad
*גְּלִידָה|ice cream|מָרָק|soup
*עֲנָבִים|grapes|לִימוֹן|lemon
*בֵּיצָה|an egg|גְּבִינָה|cheese
*תָּמָר|a date|חֲצִיל|eggplant
*אֲבַטִּיחַ|watermelon|מְלָפְפוֹן|cucumber
*חַלָּה|challah|פִּלְפֵּל|pepper
*תַּפּוּז|an orange|חַסָּה|lettuce
#0|2|What are you doing?
= אַבָּא|מִרְיָם
A מָה אַתְּ עוֹשָׂה עַכְשָׁו?|What are you doing now?
B אֲנִי {0}|I am {1}
A לְבַד?|Alone?
B לֹא, עִם {2}|No, with {3}
A אֶפְשָׁר לְהִצְטָרֵף?|May I join?
B בֶּטַח, אַבָּא! שֵׁב פֹּה|Sure, Father! Sit here
O מָה, אַבָּא?|What, Father?
R אֲנִי רוֹאֶה שֶׁאַתְּ עֲסוּקָה. בְּמָה?|I see that you’re busy. With what?
*מְצַיֶּרֶת|drawing|נוֹעָה|Noa
*קוֹרֵאת סֵפֶר|reading a book|סַבְתָּא|Grandmother
*בּוֹנָה מִגְדָּל|building a tower|דָּנִי|Danny
*שָׁרָה|singing|אִמָּא|Mother
*מְשַׂחֶקֶת בְּקֻבִּיּוֹת|playing with blocks|יוֹסִי|Yossi
*לוֹמֶדֶת חֶשְׁבּוֹן|studying math|חַנָּה|Chana
*מְחַפֶּשֶׂת אֶת הֶחָתוּל|looking for the cat|אֲרִי|Ari
*אוֹכֶלֶת תַּפּוּחַ|eating an apple|שָׂרָה|Sarah
*כּוֹתֶבֶת מִכְתָּב|writing a letter|רִבְקָה|Rivka
*מְסַדֶּרֶת צַעֲצוּעִים|arranging toys|הָאָח הַקָּטָן|my little brother
*גּוֹזֶרֶת נְיָר|cutting paper|לֵאָה|Leah
*מַשְׁקָה פְּרָחִים|watering flowers|סַבָּא|Grandfather
#1|2|I can help
= שָׂרָה|יוֹסִי
A יוֹסִי, זֶה {0} מִדַּי בִּשְׁבִילִי!|Yossi, this is too {1} for me!
B מָה זֶה?|What is it?
A זֶה {2}|It’s {3}
B אֲנִי אֶעֱזֹר לָךְ. יַחַד!|I’ll help you. Together!
A אַחַת, שְׁתַּיִם, שָׁלֹשׁ…|One, two, three…
B הִצְלַחְנוּ!|We did it!
O רֶגַע, אֲנִי אוֹכֵל|One moment, I’m eating
R אֲנִי מְחַכָּה… נוּ, תָּבוֹא?|I’m waiting… well, will you come?
*כָּבֵד|heavy|הַתִּיק שֶׁל אַבָּא|Father’s bag
*גָּבוֹהַּ|high|הַמַּדָּף שֶׁל הַסְּפָרִים|the bookshelf
*קָשֶׁה|hard|פָּאזֶל שֶׁל מֵאָה חֲלָקִים|a puzzle with a hundred pieces
*גָּדוֹל|big|אַרְגָּז הַמִּשְׂחָקִים|the toy box
*חָזָק|strong|הַמִּכְסֶה שֶׁל הַצִּנְצֶנֶת|the lid of the jar
*רָחוֹק|far|הַכַּדּוּר מִתַּחַת לַמִּטָּה|the ball under the bed
*כָּבֵד|heavy|הַשֻּׁלְחָן הַקָּטָן|the little table
*קָשֶׁה|hard|הַקֶּשֶׁר בַּנַּעַל|the knot in my shoe
*חַם|hot|הַסִּיר שֶׁל הַמָּרָק|the soup pot
*גָּבוֹהַּ|high|הַמֶּתֶג שֶׁל הָאוֹר|the light switch
#1|2|Before bed
= אִמָּא|דָּנִי
A דָּנִי, {0}?|Danny, {1}?
B כֵּן, אִמָּא|Yes, Mother
A אָז לְמִטָּה, כְּבָר מְאֻחָר|Then to bed, it’s already late
B אֶפְשָׁר {2}?|May I have {3}?
A רַק אֶחָד, וְאָז לִישֹׁן|Only one, and then sleep
B תּוֹדָה, אִמָּא. לַיְלָה טוֹב|Thank you, Mother. Good night
O אֲנִי עוֹד מְשַׂחֵק!|I’m still playing!
R אֲבָל כְּבָר שְׁמוֹנֶה! נוּ?|But it’s already eight! Well?
*צִחְצַחְתָּ שִׁנַּיִם|did you brush your teeth|סִפּוּר קָצָר|a short story
*שָׁתִיתָ מַיִם|did you drink water|חִבּוּק|a hug
*לָבַשְׁתָּ פִּיגָ׳מָה|did you put on pajamas|שִׁיר אֶחָד|one song
*סִדַּרְתָּ אֶת הַמִּשְׂחָקִים|did you tidy the toys|עוֹד כָּרִית|another pillow
*רָחַצְתָּ יָדַיִם|did you wash your hands|נְשִׁיקָה|a kiss
*אָמַרְתָּ לַיְלָה טוֹב לְאַבָּא|did you say good night to Father|אוֹר קָטָן|a little light
*הֵכַנְתָּ אֶת הַתִּיק|did you get your bag ready|סֵפֶר לַמִּטָּה|a book for bed
*אָמַרְתָּ שְׁמַע|did you say Shema|נִגּוּן שָׁקֵט|a quiet tune
#13|3|What time is it?
= רִבְקָה|נוֹעָה
A מָה הַשָּׁעָה עַכְשָׁו?|What time is it now?
B {0}|{1}
A אוֹי, {2}!|Oh, {3}!
B מָתַי זֶה מַתְחִיל?|When does it start?
A {4}. בּוֹאִי נָרוּץ|{5}. Let’s run
B חַכִּי, אֲנִי לוֹקַחַת תִּיק|Wait, I’m taking a bag
O יֵשׁ שָׁעוֹן בַּכִּתָּה|There’s a clock in the classroom
R הוּא לֹא עוֹבֵד! תִּסְתַּכְּלִי בַּשָּׁעוֹן שֶׁלָּךְ|It’s not working! Look at your watch
*שְׁמוֹנֶה וָחֵצִי|Eight thirty|הַשִּׁעוּר|the lesson|בְּרֶבַע לְתֵשַׁע|At a quarter to nine
*שָׁלֹשׁ וָרֶבַע|Three fifteen|הַחוּג שֶׁלִּי|my club|בְּשָׁלֹשׁ וָחֵצִי|At three thirty
*אַרְבַּע|Four o’clock|הַחֲזָרָה לַהַצָּגָה|the play rehearsal|בְּאַרְבַּע וָרֶבַע|At four fifteen
*שֵׁשׁ וָחֵצִי|Six thirty|הַמְּסִבָּה שֶׁל חַנָּה|Chana’s party|בְּשֶׁבַע|At seven
*אַחַת עֶשְׂרֵה|Eleven o’clock|הָאוֹטוֹבּוּס|the bus|בְּעוֹד עֶשֶׂר דַּקּוֹת|In ten minutes
*חָמֵשׁ|Five o’clock|הַמַּקְהֵלָה|the choir|בְּחָמֵשׁ וָרֶבַע|At five fifteen
*שֶׁבַע|Seven o’clock|אֲרוּחַת הָעֶרֶב אֵצֶל סַבְתָּא|dinner at Grandmother’s|בְּשֶׁבַע וָחֵצִי|At seven thirty
*שְׁתֵּים עֶשְׂרֵה|Twelve o’clock|הַהַפְסָקָה|recess|עַכְשָׁו|Now
#7|3|A birthday
= דָּוִד|אֵלִי
A יוֹם הֻלֶּדֶת שָׂמֵחַ! בֶּן כַּמָּה אַתָּה?|Happy birthday! How old are you?
B אֲנִי בֶּן {0} הַיּוֹם!|I’m {1} today!
A הִנֵּה מַתָּנָה בִּשְׁבִילְךָ|Here is a present for you
B תּוֹדָה! אֶפְשָׁר לִפְתֹּחַ?|Thank you! May I open it?
A כֵּן, תִּפְתַּח!|Yes, open it!
B וָאו, {2}! בְּדִיּוּק מָה שֶׁרָצִיתִי|Wow, {3}! Exactly what I wanted
O אַתָּה זָכַרְתָּ!|You remembered!
R בָּרוּר שֶׁזָּכַרְתִּי! אָז בֶּן כַּמָּה אַתָּה?|Of course I remembered! So how old are you?
*שֵׁשׁ|six|כַּדּוּר חָדָשׁ|a new ball
*שֶׁבַע|seven|מִשְׂחַק קְלָפִים|a card game
*שְׁמוֹנֶה|eight|פָּנָס|a flashlight
*תֵּשַׁע|nine|סֵפֶר עַל חָלָל|a book about space
*עֶשֶׂר|ten|שַׁחְמָט|a chess set
*אַחַת עֶשְׂרֵה|eleven|כַּדּוּרְסַל|a basketball
*שְׁתֵּים עֶשְׂרֵה|twelve|שָׁעוֹן|a watch
*שְׁלֹשׁ עֶשְׂרֵה|thirteen|סִדּוּר עִם הַשֵּׁם שֶׁלִּי|a siddur with my name
#7|4|Describing people
= שָׂרָה|רוּת
A מִי זֹאת {0}?|Who is the one {3}?
B זֹאת {1}, {2}|That’s {4}, {5}
A אֵיךְ הִיא?|What is she like?
B הִיא {6}|She’s {7}
A אֲנִי רוֹצָה לְהַכִּיר אוֹתָהּ|I want to meet her
B בּוֹאִי, אֲנִי אַצִּיג אֶתְכֶן|Come, I’ll introduce you
O אֵיפֹה? יֵשׁ פֹּה הַרְבֵּה אֲנָשִׁים|Where? There are many people here
R שָׁם, לְיַד הַשֻּׁלְחָן! אַתְּ רוֹאָה?|There, by the table! Do you see?
*עִם הַשֵּׂעָר הָאָרֹךְ|לֵאָה|הַבַּת דּוֹדָה שֶׁלִּי|with the long hair|Leah|my cousin|מַצְחִיקָה וְטוֹבַת לֵב|funny and kind
*בַּשִּׂמְלָה הַכְּחֻלָּה|דִּינָה|הַשְּׁכֵנָה|in the blue dress|Dina|the neighbor|שְׁקֵטָה וַחֲכָמָה|quiet and smart
*עִם הַמִּשְׁקָפַיִם|אֶסְתֵּר|חֲבֵרָה מֵהַכִּתָּה|with the glasses|Esther|a friend from class|הֲכִי חֲרוּצָה בַּכִּתָּה|the hardest worker in class
*שֶׁמַּחְזִיקָה כִּנּוֹר|תָּמָר|הָאָחוֹת שֶׁל דָּוִד|holding a violin|Tamar|David’s sister|קְצָת בַּיְשָׁנִית|a little shy
*שֶׁצּוֹחֶקֶת|נָעֳמִי|הַמַּדְרִיכָה|who is laughing|Naomi|the counselor|תָּמִיד שְׂמֵחָה|always happy
*עִם הַכּוֹבַע הָאָדֹם|חַוָּה|הַמּוֹרָה לְצִיּוּר|with the red hat|Chava|the art teacher|סַבְלָנִית מְאוֹד|very patient
#11|3|Animals at the zoo
= דָּנִי|סַבָּא
A סַבָּא, לְאָן הוֹלְכִים קֹדֶם?|Grandfather, where do we go first?
B בּוֹא נִרְאֶה אֶת {0}|Let’s see {1}
A וָאו! הוּא {2}!|Wow! He is {3}!
B נָכוֹן. אַתָּה יוֹדֵעַ מָה הוּא אוֹכֵל?|True. Do you know what he eats?
A אֲנִי חוֹשֵׁב שֶׁהוּא אוֹכֵל {4}|I think he eats {5}
B כָּל הַכָּבוֹד! אַתָּה יוֹדֵעַ הַרְבֵּה|Well done! You know a lot
O אֲנִי רוֹצֶה לָשֶׁבֶת רֶגַע|I want to sit a moment
R אֲבָל סַבָּא, יֵשׁ כָּל כָּךְ הַרְבֵּה חַיּוֹת!|But Grandfather, there are so many animals!
*הָאַרְיֵה|the lion|חָזָק|strong|בָּשָׂר|meat
*הַפִּיל|the elephant|עֲנָקִי|huge|עָלִים וּפֵרוֹת|leaves and fruit
*הַדֹּב|the bear|גָּדוֹל|big|דָּגִים וּדְבַשׁ|fish and honey
*הַזֶּבְּרָה|the zebra|עִם פַּסִּים|striped|עֵשֶׂב|grass
*הַקּוֹף|the monkey|מַצְחִיק|funny|בָּנָנוֹת|bananas
*הַתַּנִּין|the crocodile|מַפְחִיד|scary|דָּגִים|fish
*הַשּׁוּעָל|the fox|יָפֶה|beautiful|עַכְבָּרִים|mice
*הַיַּנְשׁוּף|the owl|שָׁקֵט|quiet|חֲרָקִים|insects
*הַנָּמֵר|the tiger|מָהִיר|fast|בָּשָׂר|meat
*הַטַּוָּס|the peacock|צִבְעוֹנִי|colorful|זְרָעִים|seeds
#4|7|Ordering by phone
= הַמּוֹכֵר|חַנָּה
A שָׁלוֹם, {0}|Hello, {1}
B שָׁלוֹם, אֲנִי רוֹצָה לְהַזְמִין {2}|Hello, I want to order {3}
A בְּשִׂמְחָה. לְאֵיזוֹ כְּתֹבֶת?|Gladly. To which address?
B רְחוֹב הַזַּיִת שָׁלֹשׁ, קוֹמָה שְׁנִיָּה|3 Olive Street, second floor
A זֶה יַגִּיעַ {4}|It will arrive {5}
B מְצֻיָּן. אֶפְשָׁר לְשַׁלֵּם בִּמְזֻמָּן?|Excellent. May I pay in cash?
A כֵּן, לַשָּׁלִיחַ. תּוֹדָה עַל הַהַזְמָנָה|Yes, to the courier. Thank you for your order
B תּוֹדָה, וְשֶׁיִּלְחַץ עַל הַפַּעֲמוֹן|Thank you, and he should ring the bell
O אַתֶּם פְּתוּחִים עַכְשָׁו?|Are you open now?
R כֵּן, עַד תֵּשַׁע בָּעֶרֶב. מָה לְהַזְמִין לָךְ?|Yes, until nine in the evening. What shall I order for you?
*פִּיצֶרְיָה, מְדַבֵּר מֹשֶׁה|pizzeria, Moshe speaking|שְׁתֵּי פִּיצוֹת גְּדוֹלוֹת|two large pizzas|בְּעוֹד אַרְבָּעִים דַּקּוֹת|in forty minutes
*חֲנוּת הַפְּרָחִים|the flower shop|זֵר לַשַּׁבָּת|a bouquet for Shabbat|בְּיוֹם שִׁשִּׁי עַד שְׁתֵּים עֶשְׂרֵה|on Friday by twelve
*הַמַּכֹּלֶת שֶׁל יַעֲקֹב|Yaakov’s grocery|חָלָב, בֵּיצִים וְלֶחֶם|milk, eggs and bread|תּוֹךְ שָׁעָה|within an hour
*חֲנוּת הַסְּפָרִים|the bookstore|אֶת הַסֵּפֶר הֶחָדָשׁ לִילָדִים|the new children’s book|מָחָר בַּבֹּקֶר|tomorrow morning
*הַמַּאֲפִיָּה|the bakery|עוּגַת יוֹם הֻלֶּדֶת|a birthday cake|בְּיוֹם שְׁלִישִׁי בְּאַרְבַּע|on Tuesday at four
*חֲנוּת הָרָהִיטִים|the furniture store|כִּסֵּא לְשֻׁלְחַן הַכְּתִיבָה|a desk chair|בְּעוֹד שְׁבוּעַיִם|in two weeks
#3|5|Learning Hebrew
= הַמּוֹרָה|הַתַּלְמִיד
A מָה קָשֶׁה לְךָ בָּעִבְרִית?|What is hard for you in Hebrew?
B {0}|{1}
A זֶה קָשֶׁה לְכֻלָּם בַּהַתְחָלָה|That’s hard for everyone at first
B מָה כְּדַאי לַעֲשׂוֹת?|What should I do?
A {2}|{3}
B אֲנַסֶּה כָּל יוֹם|I’ll try every day
A וְאַל תִּתְבַּיֵּשׁ לִטְעוֹת!|And don’t be shy to make mistakes!
B זֶה הַחֵלֶק הַקַּל!|That’s the easy part!
O הַכֹּל!|Everything!
R לֹא הַכֹּל, עַכְשָׁו דִּבַּרְתָּ מְצֻיָּן! מָה בְּעִקָּר?|Not everything, you just spoke excellently! What mainly?
*הַפְּעָלִים|The verbs|תִּלְמַד פֹּעַל אֶחָד בְּיוֹם|Learn one verb a day
*לִקְרֹא בְּלִי נְקֻדּוֹת|Reading without vowels|תַּתְחִיל בְּכוֹתָרוֹת קְצָרוֹת|Start with short headlines
*זָכָר וּנְקֵבָה|Masculine and feminine|תִּלְמַד כָּל מִלָּה עִם צֶבַע|Learn each word with a color
*אֲנָשִׁים מְדַבְּרִים מַהֵר|People talk fast|תַּקְשִׁיב לְשִׁירִים וּלְסִפּוּרִים|Listen to songs and stories
*הָאוֹת רֵי״שׁ|The letter reish|תַּגִּיד אוֹתָהּ מִתּוֹךְ הַגָּרוֹן|Say it from the throat
*אֲנִי שׁוֹכֵחַ מִלִּים|I forget words|תִּכְתֹּב אוֹתָן עַל כַּרְטִיסִים|Write them on cards
*לְהַתְחִיל שִׂיחָה|Starting a conversation|תִּשְׁאַל מָה הַשָּׁעָה, וְתַמְשִׁיךְ|Ask what time it is, and continue
#1|7|Moving and furniture
= אַבָּא|אִמָּא
A אֵיפֹה נָשִׂים אֶת {0}?|Where shall we put {1}?
B אוּלַי {2}|Maybe {3}
A שָׁם {4}|There {5}
B צוֹדֵק. אָז לְיַד הַחַלּוֹן?|You’re right. So by the window?
A נְנַסֶּה. אַחַת, שְׁתַּיִם… לְאַט!|We’ll try. One, two… slowly!
B זֶה נִרְאֶה נֶהֱדָר כָּאן|It looks wonderful here
A אֲנִי לֹא מֵזִיז כְּלוּם יוֹתֵר!|I’m not moving anything again!
B חוּץ מֵאוּלַי קְצָת שְׂמֹאלָה…|Except maybe a little to the left…
O קֹדֶם נָנוּחַ עִם כּוֹס תֵּה|First let’s rest with a cup of tea
R רַק הַפְּרִיט הָאַחֲרוֹן! מָה דַּעְתֵּךְ?|Only the last item! What do you think?
*הַסַּפָּה|the sofa|מוּל הַדֶּלֶת|facing the door|הִיא תַּחְסֹם אֶת הַמַּעֲבָר|it will block the way
*אֲרוֹן הַסְּפָרִים|the bookcase|בַּפִּנָּה|in the corner|חָשׁוּךְ מִדַּי לִקְרֹא|it’s too dark to read
*הַשֻּׁלְחָן|the table|בְּאֶמְצַע הַסָּלוֹן|in the middle of the living room|לֹא יִהְיֶה מָקוֹם לַיְלָדִים|there’ll be no room for the children
*הַפְּסַנְתֵּר|the piano|לְיַד הַקִּיר שֶׁל הַשְּׁכֵנִים|by the neighbors’ wall|נַפְרִיעַ לָהֶם|we’ll disturb them
*הַכֻּרְסָה שֶׁל סַבָּא|Grandfather’s armchair|בְּחֶדֶר הַשֵּׁנָה|in the bedroom|אַף אֶחָד לֹא יֵשֵׁב בָּהּ|nobody will sit in it
#7|6|A funny mistake
= אֲרִי|נֹעַם
A לָמָּה אַתָּה צוֹחֵק?|Why are you laughing?
B כִּי {0}|Because {1}
A בֶּאֱמֶת? וּמָה קָרָה אָז?|Really? And what happened then?
B {2}|{3}
A זֶה יָכוֹל לִקְרוֹת רַק לְךָ!|That can happen only to you!
B אֲנִי יוֹדֵעַ. מָחָר כֻּלָּם יְסַפְּרוּ עַל זֶה|I know. Tomorrow everyone will talk about it
O אֲנִי לֹא יָכוֹל לְהַפְסִיק!|I can’t stop!
R תִּנְשֹׁם! וְעַכְשָׁו סַפֵּר|Breathe! And now tell me
*בָּאתִי לְבֵית הַסֵּפֶר עִם שְׁתֵּי נַעֲלַיִם שׁוֹנוֹת|I came to school with two different shoes|הַמּוֹרֶה חָשַׁב שֶׁזֹּאת אָפְנָה|The teacher thought it was fashion
*שַׂמְתִּי מֶלַח בִּמְקוֹם סֻכָּר בַּתֵּה|I put salt instead of sugar in the tea|סַבָּא שָׁתָה וְאָמַר: מְעַנְיֵן|Grandfather drank it and said: interesting
*אָמַרְתִּי שָׁלוֹם לְפֶסֶל|I said hello to a statue|חִכִּיתִי שֶׁהוּא יַעֲנֶה לִי|I waited for it to answer me
*הִתְקַשַּׁרְתִּי לַמּוֹרָה וְאָמַרְתִּי: אִמָּא|I called the teacher and said: Mother|הִיא שָׁאֲלָה אִם אָכַלְתִּי צָהֳרַיִם|She asked if I had eaten lunch
*חִפַּשְׂתִּי אֶת הַמִּשְׁקָפַיִם שָׁעָה|I looked for my glasses for an hour|הֵם הָיוּ עַל הָאַף שֶׁלִּי|They were on my nose
*עָלִיתִי עַל הָאוֹטוֹבּוּס הַלֹּא נָכוֹן|I got on the wrong bus|הִגַּעְתִּי לְבֵית קָפֶה נֶהֱדָר בְּעִיר אַחֶרֶת|I got to a wonderful café in another city
*לָבַשְׁתִּי תַּחְפֹּשֶׂת בַּיּוֹם הַלֹּא נָכוֹן|I wore a costume on the wrong day|כָּל הַכִּתָּה רָצְתָה גַּם|The whole class wanted one too
#1|8|Memories
= יוֹנָתָן|סַבָּא
A סַבָּא, מָה הַזִּכָּרוֹן הָרִאשׁוֹן שֶׁלְּךָ?|Grandfather, what is your first memory?
B {0}|{1}
A בֶּן כַּמָּה הָיִיתָ?|How old were you?
B אוּלַי בֶּן אַרְבַּע. {2}|Maybe four. {3}
A וּמָה הִרְגַּשְׁתָּ?|And what did you feel?
B {4}|{5}
A תּוֹדָה שֶׁסִּפַּרְתָּ לִי|Thank you for telling me
B עַכְשָׁו זֶה גַּם הַזִּכָּרוֹן שֶׁלְּךָ|Now it’s your memory too
O אוֹי, אֲנִי שׁוֹכֵחַ גַּם מָה אָכַלְתִּי הַבֹּקֶר|Oh, I even forget what I ate this morning
R אֲבָל דְּבָרִים יְשָׁנִים אַתָּה זוֹכֵר מְצֻיָּן!|But old things you remember excellently!
*אֲנִי יוֹשֵׁב עַל הַכְּתֵפַיִם שֶׁל אַבָּא|I’m sitting on Father’s shoulders|הָלַכְנוּ לְבֵית הַכְּנֶסֶת בַּשֶּׁלֶג|We walked to the synagogue in the snow|שֶׁאֲנִי הֲכִי גָּבוֹהַּ בָּעוֹלָם|That I was the tallest in the world
*הָרֵיחַ שֶׁל לֶחֶם בָּרְחוֹב שֶׁלָּנוּ|The smell of bread in our street|הָאוֹפֶה נָתַן לִי לַחְמָנִיָּה חַמָּה|The baker gave me a warm roll|שֶׁכָּל הָעוֹלָם טוֹב|That the whole world is good
*הָאֳנִיָּה שֶׁהֵבִיאָה אוֹתָנוּ לָאָרֶץ|The ship that brought us to Israel|אִמָּא הֶחְזִיקָה לִי אֶת הַיָּד חָזָק|Mother held my hand tight|קְצָת פַּחַד וְהַרְבֵּה תִּקְוָה|A little fear and a lot of hope
*סַבְתָּא שֶׁלִּי שָׁרָה לִי|My grandmother singing to me|הִיא שָׁרָה בִּשְׂפָה שֶׁשָּׁכַחְתִּי|She sang in a language I forgot|בָּטוּחַ וְרָגוּעַ|Safe and calm
*הַיּוֹם שֶׁקִּבַּלְתִּי נַעֲלַיִם חֲדָשׁוֹת|The day I got new shoes|יָשַׁנְתִּי אִתָּן בַּמִּטָּה|I slept with them in bed|עָשִׁיר כְּמוֹ מֶלֶךְ|Rich as a king
#1|6|Repairing things
= דָּנִי|אַבָּא
A אַבָּא, {0}. אֶפְשָׁר לְתַקֵּן?|Father, {1}. Can it be fixed?
B בּוֹא נִבְדֹּק. תָּבִיא לִי {2}|Let’s check. Bring me {3}
A הִנֵּה. מָה עַכְשָׁו?|Here. What now?
B תַּחְזִיק פֹּה, חָזָק|Hold here, tight
A כָּכָה?|Like this?
B מְצֻיָּן. {4}|Excellent. {5}
A זֶה כְּמוֹ חָדָשׁ!|It’s like new!
B כְּמוֹ חָדָשׁ, וְעִם סִפּוּר|Like new, and with a story
O אוּלַי נִקְנֶה מַשֶּׁהוּ חָדָשׁ?|Maybe we’ll buy something new?
R אֲבָל אֲנִי אוֹהֵב אֶת זֶה! בְּבַקָּשָׁה, אַבָּא|But I love this! Please, Father
*הַכִּסֵּא שֶׁלִּי מִתְנַדְנֵד|my chair wobbles|פַּטִּישׁ וּמַסְמֵר|a hammer and a nail|עוֹד מַכָּה אַחַת, וְזֶהוּ|One more tap, and that’s it
*הָאוֹפַנַּיִם עוֹשִׂים רַעַשׁ|the bicycle makes noise|שֶׁמֶן וּסְמַרְטוּט|oil and a rag|טִפָּה פֹּה וְטִפָּה שָׁם|A drop here and a drop there
*הַסֵּפֶר נִקְרַע|the book tore|דֶּבֶק וּנְיָר|glue and paper|עַכְשָׁו נְחַכֶּה שֶׁיִּתְיַבֵּשׁ|Now we’ll wait for it to dry
*הָעֲפִיפוֹן נִשְׁבַּר|the kite broke|מַקֵּל וְחוּט|a stick and string|נִקְשֹׁר פַּעֲמַיִם|We’ll tie it twice
*הַמְּגֵרָה תְּקוּעָה|the drawer is stuck|מַבְרֵג|a screwdriver|הָיָה שָׁם עִפָּרוֹן!|There was a pencil in there!
*הַמְּנוֹרָה לֹא נִדְלֶקֶת|the lamp won’t light|נוּרָה חֲדָשָׁה|a new bulb|קֹדֶם מְכַבִּים אֶת הַחַשְׁמַל|First we turn off the electricity
#10|8|Community
= הַגַּבַּאי|שְׁמוּאֵל
A אֲנַחְנוּ מְחַפְּשִׂים מִתְנַדְּבִים {0}|We’re looking for volunteers {1}
B מָה הַתַּפְקִיד כּוֹלֵל?|What does the job include?
A {2}|{3}
B כַּמָּה זְמַן זֶה לוֹקֵחַ?|How much time does it take?
A בְּעֵרֶךְ {4} בְּשָׁבוּעַ|About {5} a week
B אֲנִי יָכוֹל, וְגַם הַבֵּן שֶׁלִּי|I can, and so can my son
A יִישַׁר כֹּחַ! הַקְּהִלָּה צְרִיכָה אֲנָשִׁים כָּמוֹכֶם|Well done! The community needs people like you
B אֲנַחְנוּ רַק מַחְזִירִים טוֹבָה|We’re only returning a favor
O אוּלַי תִּשְׁאַל אֶת הַצְּעִירִים?|Maybe you’ll ask the young people?
R שָׁאַלְתִּי! שְׁנַיִם כְּבָר בָּאִים. וְאַתָּה?|I asked! Two are already coming. And you?
*לְחַלֵּק אֲרוּחוֹת|to hand out meals|אוֹרְזִים בָּעֶרֶב וּמְחַלְּקִים בַּבֹּקֶר|Packing in the evening and handing out in the morning|שְׁלֹשׁ שָׁעוֹת|three hours
*לְסַדֵּר אֶת סִפְרֵי הַקֹּדֶשׁ|to arrange the holy books|לְהַחְזִיר סְפָרִים וּלְתַקֵּן כְּרִיכוֹת|Returning books and fixing bindings|שָׁעָה|an hour
*לְבַקֵּר קְשִׁישִׁים|to visit the elderly|לָשֶׁבֶת, לְהַקְשִׁיב וְלִשְׁתּוֹת תֵּה|Sitting, listening and drinking tea|שְׁעָתַיִם|two hours
*לִלְמֹד עִם נְעָרִים|to study with teenagers|שִׁעוּר קָצָר וְשִׂיחָה|A short lesson and a talk|שָׁעָה וָחֵצִי|an hour and a half
*לִבְנוֹת אֶת הַסֻּכָּה הַגְּדוֹלָה|to build the big sukkah|לְהָרִים קְרָשִׁים וּלְקַשֵּׁט|Lifting boards and decorating|אַרְבַּע שָׁעוֹת|four hours
#7|12|Patience and hope
= רוּת|סַבְתָּא
A סַבְתָּא, {0}|Grandmother, {1}
B {2}|{3}
A וְאֵיךְ הִמְשַׁכְתְּ בְּכָל זֹאת?|And how did you carry on anyway?
B {4}|{5}
A אֲנִי לֹא בְּטוּחָה שֶׁיֵּשׁ לִי כֹּחַ כָּזֶה|I’m not sure I have such strength
B יֵשׁ לָךְ. הוּא מְחַכֶּה לָרֶגַע שֶׁתִּצְטָרְכִי אוֹתוֹ|You do. It waits for the moment you need it
O שְׁבִי רֶגַע, אָכִין לָךְ תֵּה|Sit a moment, I’ll make you tea
R תּוֹדָה. אֲבָל תַּעֲנִי לִי בֶּאֱמֶת|Thank you. But answer me truly
*נִכְשַׁלְתִּי וַאֲנִי רוֹצָה לְוַתֵּר|I failed and I want to give up|גַּם אֲנִי נִכְשַׁלְתִּי, יוֹתֵר מִפַּעַם אַחַת|I failed too, more than once|קַמְתִּי לְמָחֳרָת וְנִסִּיתִי דֶּרֶךְ אַחֶרֶת|I got up the next day and tried another way
*הַהַמְתָּנָה לַתְּשׁוּבָה קָשָׁה לִי|waiting for the answer is hard for me|חִכִּיתִי פַּעַם חֲצִי שָׁנָה לְמִכְתָּב אֶחָד|I once waited half a year for one letter|מָצָאתִי דָּבָר קָטָן לַעֲשׂוֹת כָּל יוֹם|I found one small thing to do every day
*אֲנִי מַרְגִּישָׁה לְבַד בָּעִיר הַחֲדָשָׁה|I feel alone in the new city|כְּשֶׁעָלִיתִי לָאָרֶץ לֹא הִכַּרְתִּי אִישׁ|When I came to Israel I knew no one|דָּפַקְתִּי עַל דֶּלֶת אַחַת עִם עוּגָה|I knocked on one door with a cake
*אֲנִי חוֹשֶׁשֶׁת לְהַחְלִיט לֹא נָכוֹן|I’m afraid to decide wrongly|אֵין הַחְלָטָה בְּלִי סִיכּוּן|There’s no decision without risk|בָּחַרְתִּי, וְאָז עָשִׂיתִי אֶת הַבְּחִירָה לִנְכוֹנָה|I chose, and then made the choice the right one
*כֻּלָּם מִתְקַדְּמִים חוּץ מִמֶּנִּי|everyone is moving forward except me|כָּל עֵץ פּוֹרֵחַ בִּזְמַנּוֹ|Every tree blooms in its time|הִפְסַקְתִּי לְהַשְׁווֹת וְהִתְחַלְתִּי לִסְפֹּר מָה יֵשׁ לִי|I stopped comparing and started counting what I have
#5|4|Lost in the city
= הָאִישׁ|דָּוִד
A סְלִיחָה, אֵיפֹה {0}?|Excuse me, where is {1}?
B {2}|{3}
A זֶה רָחוֹק?|Is it far?
B לֹא, {4} בָּרֶגֶל|No, {5} on foot
A תּוֹדָה רַבָּה לְךָ!|Thank you very much!
B בְּבַקָּשָׁה, יוֹם טוֹב|You’re welcome, have a good day
O גַּם אֲנִי לֹא מִפֹּה|I’m not from here either
R אוּלַי יֵשׁ לְךָ מַפָּה בַּטֶּלֶפוֹן?|Maybe you have a map on your phone?
*תַּחֲנַת הָרַכֶּבֶת|the train station|יָשָׁר, וְאָז יָמִינָה|Straight, and then right|חָמֵשׁ דַּקּוֹת|five minutes
*הַדֹּאַר|the post office|מֵאֲחוֹרֵי הַבַּנְק|Behind the bank|שְׁתֵּי דַּקּוֹת|two minutes
*בֵּית הַחוֹלִים|the hospital|שְׂמֹאלָה אַחֲרֵי הָרַמְזוֹר|Left after the traffic light|עֶשֶׂר דַּקּוֹת|ten minutes
*הַשּׁוּק|the market|עַד סוֹף הָרְחוֹב|To the end of the street|שֶׁבַע דַּקּוֹת|seven minutes
*הַסִּפְרִיָּה|the library|לְיַד בֵּית הַסֵּפֶר|Next to the school|שָׁלֹשׁ דַּקּוֹת|three minutes
*בֵּית הַכְּנֶסֶת הַגָּדוֹל|the big synagogue|בַּכִּכָּר הַשְּׁנִיָּה|At the second square|רֶבַע שָׁעָה|a quarter of an hour
*הַמּוּזֵאוֹן|the museum|מוּל הַגַּן הַגָּדוֹל|Opposite the big park|שְׁמוֹנֶה דַּקּוֹת|eight minutes
*הַחוֹף|the beach|רֵד בַּמַּדְרֵגוֹת|Go down the steps|דַּקָּה אַחַת|one minute
#4|5|At the bank and post office
= הַפָּקִיד|חַנָּה
A שָׁלוֹם, אֵיךְ אֶפְשָׁר לַעֲזֹר?|Hello, how can I help?
B אֲנִי רוֹצָה {0}|I want {1}
A בְּבַקָּשָׁה, {2}|Please, {3}
B הִנֵּה. זֶה הַכֹּל?|Here. Is that all?
A עוֹד חֲתִימָה אַחַת פֹּה לְמַטָּה|One more signature here at the bottom
B מְצֻיָּן, תּוֹדָה עַל הָעֶזְרָה|Excellent, thank you for the help
O אֲנִי חוֹשֶׁבֶת שֶׁהוּא הָיָה לְפָנַי|I think he was before me
R הַכֹּל בְּסֵדֶר, הוּא כְּבָר קִבֵּל עֶזְרָה. מָה אַתְּ צְרִיכָה?|It’s all right, he has already been helped. What do you need?
*לִשְׁלֹחַ חֲבִילָה|to send a package|תִּכְתְּבִי אֶת הַכְּתֹבֶת|write the address
*לִפְתֹּחַ חֶשְׁבּוֹן|to open an account|תְּעוּדַת זֶהוּת|an identity card
*לִקְנוֹת בּוּלִים|to buy stamps|תִּבְחֲרִי מֵהַדַּף הַזֶּה|choose from this sheet
*לְקַבֵּל מִכְתָּב רָשׁוּם|to pick up a registered letter|הַפֶּתֶק שֶׁקִּבַּלְתְּ|the slip you received
*לְהַחְלִיף דּוֹלָרִים|to change dollars|תִּסְפְּרִי אֶת הַשְּׁטָרוֹת|count the bills
*לְהַפְקִיד כֶּסֶף|to deposit money|תְּמַלְּאִי אֶת הַטֹּפֶס|fill in the form
#7|4|Saying sorry
= שָׂרָה|רִבְקָה
A אַתְּ כּוֹעֶסֶת עָלַי?|Are you angry with me?
B קְצָת. {0}|A little. {1}
A אֲנִי מִצְטַעֶרֶת. {2}|I’m sorry. {3}
B אֲנִי מְבִינָה. זֶה בְּסֵדֶר|I understand. It’s all right
A אָז אֲנַחְנוּ שׁוּב חֲבֵרוֹת?|So we’re friends again?
B תָּמִיד הָיִינוּ! בּוֹאִי לֶאֱכֹל|We always were! Come and eat
O לֹא, אֲנִי פָּשׁוּט עֲיֵפָה|No, I’m simply tired
R אֲבָל אַתְּ לֹא מִסְתַּכֶּלֶת עָלַי. בֶּאֱמֶת?|But you’re not looking at me. Really?
*לֹא חִכִּית לִי אַחֲרֵי בֵּית הַסֵּפֶר|You didn’t wait for me after school|חָשַׁבְתִּי שֶׁכְּבָר הָלַכְתְּ|I thought you had already gone
*סִפַּרְתְּ לְכֻלָּן אֶת הַסּוֹד שֶׁלִּי|You told everyone my secret|לֹא יָדַעְתִּי שֶׁזֶּה סוֹד|I didn’t know it was a secret
*שָׁכַחְתְּ אֶת יוֹם הַהֻלֶּדֶת שֶׁלִּי|You forgot my birthday|הִתְבַּלְבַּלְתִּי בַּתַּאֲרִיךְ|I mixed up the date
*לָקַחְתְּ אֶת הָעֵט בְּלִי לִשְׁאֹל|You took the pen without asking|הֵבֵאתִי אוֹתוֹ בַּחֲזָרָה|I brought it back
*צָחַקְתְּ כְּשֶׁנָּפַלְתִּי|You laughed when I fell|הָיִיתִי צְרִיכָה לַעֲזֹר לָךְ|I should have helped you
*לֹא הִזְמַנְתְּ אוֹתִי לַמִּשְׂחָק|You didn’t invite me to the game|בַּפַּעַם הַבָּאָה אֲנִי אֶקְרָא לָךְ|Next time I’ll call you
#6|5|Camp
= הַמַּדְרִיךְ|אֵלִי
A אֵיךְ הַיּוֹם הָרִאשׁוֹן בַּמַּחֲנֶה?|How is the first day at camp?
B {0}|{1}
A יֹפִי! וְעִם מִי אַתָּה בַּחֶדֶר?|Great! And who are you in the room with?
B עִם {2}|With {3}
A הָעֶרֶב יֵשׁ {4}|This evening there is {5}
B אֲנִי כְּבָר לֹא יָכוֹל לְחַכּוֹת!|I can’t wait already!
O אֲנִי קְצָת מִתְגַּעְגֵּעַ הַבַּיְתָה|I miss home a little
R זֶה טִבְעִי. גַּם אֲנִי הָיִיתִי כָּכָה. מָה כֵּן אָהַבְתָּ?|That’s natural. I was like that too. What did you like?
*הַבְּרֵכָה הָיְתָה נֶהֱדֶרֶת|The pool was wonderful|נֹעַם וְיוֹסִי|Noam and Yossi|מְדוּרָה|a campfire
*טִפַּסְתִּי עַל קִיר גָּבוֹהַּ|I climbed a high wall|יֶלֶד מִקָּנָדָה|a boy from Canada|מִשְׂחַק לַיְלָה|a night game
*הָאֹכֶל טוֹב מֵהַצָּפוּי|The food is better than expected|שְׁנֵי אַחִים|two brothers|תַּחֲרוּת שִׁירָה|a singing contest
*לָמַדְנוּ לִקְשֹׁר קְשָׁרִים|We learned to tie knots|דָּוִד מֵהַכִּתָּה שֶׁלִּי|David from my class|סִפּוּרִים מִתַּחַת לַכּוֹכָבִים|stories under the stars
*הָלַכְנוּ עַד הַנַּחַל|We walked to the stream|שְׁלֹשָׁה יְלָדִים חֲדָשִׁים|three new boys|הַצָּגָה מַצְחִיקָה|a funny play
*חָתַרְנוּ בְּסִירָה|We rowed a boat|אֲרִי|Ari|סֶרֶט בַּדֶּשֶׁא|a movie on the lawn
#6|6|A place in Israel
= הַמַּדְרִיכָה|יוֹנָתָן
A בְּרוּכִים הַבָּאִים {0}!|Welcome {1}!
B אֵיזֶה מָקוֹם! {2}?|What a place! {3}?
A {4}|{5}
B וְאֶפְשָׁר {6}?|And may we {7}?
A כֵּן, אֲבָל קֹדֶם נִשְׁתֶּה מַיִם|Yes, but first we’ll drink water
B רַעְיוֹן טוֹב, חַם הַיּוֹם!|A good idea, it’s hot today!
O אֲנִי רוֹצֶה לְצַלֵּם קֹדֶם!|I want to take a picture first!
R בְּבַקָּשָׁה, אֲנַחְנוּ מְחַכִּים. יֵשׁ שְׁאֵלוֹת?|Please, we’re waiting. Are there questions?
*לִמְצָדָה|to Masada|מִי בָּנָה אֶת זֶה|Who built this|הַמֶּלֶךְ הוֹרְדוֹס, לִפְנֵי אַלְפַּיִם שָׁנָה|King Herod, two thousand years ago|לָרֶדֶת בָּרֶגֶל|go down on foot
*לְיָם הַמֶּלַח|to the Dead Sea|לָמָּה צָפִים פֹּה|Why does one float here|כִּי יֵשׁ בַּמַּיִם הַרְבֵּה מֶלַח|Because there’s a lot of salt in the water|לְהִכָּנֵס עַכְשָׁו|go in now
*לַכִּנֶּרֶת|to the Kinneret|זֶה יָם אוֹ אֲגַם|Is it a sea or a lake|אֲגַם, וְהַמַּיִם מְתוּקִים|A lake, and the water is fresh|לָשׁוּט בְּסִירָה|sail in a boat
*לְעִיר דָּוִד|to the City of David|מָה הַמִּנְהָרָה הַזֹּאת|What is this tunnel|חָפְרוּ אוֹתָהּ בִּימֵי חִזְקִיָּהוּ|It was dug in the days of Chizkiyahu|לָלֶכֶת בְּתוֹךְ הַמַּיִם|walk through the water
*לָעִיר הָעַתִּיקָה בִּצְפַת|to the old city of Tzfat|לָמָּה הַדְּלָתוֹת כְּחֻלּוֹת|Why are the doors blue|כְּמוֹ הַשָּׁמַיִם, כָּכָה מְסַפְּרִים|Like the sky, so they say|לִרְאוֹת אֶת הָאֳמָנִים|see the artists
*לְמַכְתֵּשׁ רָמוֹן|to the Ramon Crater|מְטֵאוֹר נָפַל פֹּה|Did a meteor fall here|לֹא! הַמַּיִם וְהָרוּחַ עָשׂוּ אֶת זֶה|No! Water and wind did it|לָלוּן פֹּה בָּאֹהֶל|sleep here in a tent
#6|4|The Kotel
= אַבָּא|אֲרִי
A הִגַּעְנוּ לַכֹּתֶל. {0}|We’ve arrived at the Kotel. {1}
B אַבָּא, {2}?|Father, {3}?
A {4}|{5}
B אֲנִי רוֹצֶה לְהִתְפַּלֵּל עַל {6}|I want to pray for {7}
A בּוֹא, נַעֲמֹד יַחַד|Come, we’ll stand together
B אֲנִי אֶזְכֹּר אֶת הַיּוֹם הַזֶּה|I’ll remember this day
O יֵשׁ פֹּה כָּל כָּךְ הַרְבֵּה אֲנָשִׁים|There are so many people here
R כֵּן, מִכָּל הָעוֹלָם! אַתָּה רוֹצֶה לִשְׁאֹל מַשֶּׁהוּ?|Yes, from all over the world! Do you want to ask something?
*תִּסְתַּכֵּל לְמַעְלָה|Look up|בֶּן כַּמָּה הַקִּיר|how old is the wall|כִּמְעַט אַלְפַּיִם שָׁנָה|Almost two thousand years|סַבְתָּא|Grandmother
*תֵּן לִי יָד|Give me your hand|לָמָּה יֵשׁ פְּתָקִים|why are there notes|אֲנָשִׁים כּוֹתְבִים תְּפִלּוֹת|People write prayers|שָׁלוֹם|peace
*תִּשְׁמַע אֶת הַשִּׁירָה|Listen to the singing|מִי שָׁר שָׁם|who is singing there|חָתָן בַּר מִצְוָה|A bar mitzvah boy|הַמִּשְׁפָּחָה שֶׁלָּנוּ|our family
*תִּגַּע בָּאֶבֶן|Touch the stone|לָמָּה הִיא חֲלָקָה|why is it smooth|מִלְיוֹנִים נָגְעוּ בָּהּ|Millions have touched it|חָבֵר חוֹלֶה|a sick friend
#8|6|Emergencies
= הַמּוֹקְדָנִית|יוֹסִי
A מוֹקֵד חֵרוּם, מָה קָרָה?|Emergency center, what happened?
B {0}|{1}
A אֵיפֹה אַתָּה נִמְצָא?|Where are you?
B {2}|{3}
A הֵם בַּדֶּרֶךְ. {4}|They’re on the way. {5}
B בְּסֵדֶר, אֲנִי מְחַכֶּה פֹּה|All right, I’m waiting here
A אַתָּה עוֹשֶׂה עֲבוֹדָה טוֹבָה|You’re doing a good job
B תּוֹדָה, אֲנִי שׁוֹמֵעַ אוֹתָם!|Thank you, I hear them!
O אֲנִי צָרִיךְ עֶזְרָה, מַהֵר!|I need help, quickly!
R אֲנִי פֹּה אִתְּךָ. תִּנְשֹׁם וּתְסַפֵּר לִי|I’m here with you. Breathe and tell me
*יֵשׁ עָשָׁן בַּבִּנְיָן|There’s smoke in the building|רְחוֹב הָאֹרֶן שֶׁבַע|7 Pine Street|תִּתְרַחֵק מֵהַבִּנְיָן|Move away from the building
*אִישׁ נָפַל בָּרְחוֹב|A man fell in the street|לְיַד הַשּׁוּק|By the market|אַל תָּזִיז אוֹתוֹ|Don’t move him
*סַבְתָּא לֹא מַרְגִּישָׁה טוֹב|Grandmother doesn’t feel well|בַּבַּיִת, רְחוֹב הַגֶּפֶן שְׁתַּיִם|At home, 2 Vine Street|תֵּשֵׁב לְיָדָהּ|Sit beside her
*יֵשׁ רֵיחַ שֶׁל גַּז|There’s a smell of gas|בַּקּוֹמָה הַשְּׁלִישִׁית|On the third floor|צְאוּ הַחוּצָה וְאַל תַּדְלִיקוּ אוֹר|Go outside and don’t turn on a light
*שְׁתֵּי מְכוֹנִיּוֹת הִתְנַגְּשׁוּ|Two cars crashed|בַּכְּנִיסָה לָעִיר|At the entrance to the city|תַּעֲמֹד עַל הַמִּדְרָכָה|Stand on the sidewalk
#0|2|Manners
= אַבָּא|נוֹעָה
A נוֹעָה, מָה אוֹמְרִים {0}?|Noa, what do we say {1}?
B אוֹמְרִים {2}|We say {3}
A נָכוֹן! וּמָה הֵם עוֹנִים?|Right! And what do they answer?
B {4}|{5}
A אַתְּ יַלְדָּה מְנֻמֶּסֶת|You’re a polite girl
B תּוֹדָה, אַבָּא!|Thank you, Father!
O כְּלוּם?|Nothing?
R לֹא, יֵשׁ מִלָּה יָפָה! אַתְּ זוֹכֶרֶת?|No, there’s a nice word! Do you remember?
*כְּשֶׁמְּקַבְּלִים מַתָּנָה|when we get a present|תּוֹדָה|thank you|בְּבַקָּשָׁה|You’re welcome
*בַּבֹּקֶר|in the morning|בֹּקֶר טוֹב|good morning|בֹּקֶר אוֹר|A bright morning
*בְּיוֹם שִׁשִּׁי|on Friday|שַׁבַּת שָׁלוֹם|Shabbat shalom|שַׁבַּת שָׁלוֹם וּמְבֹרָךְ|A peaceful and blessed Shabbat
*כְּשֶׁמִּישֶׁהוּ חוֹלֶה|when someone is sick|תַּרְגִּישׁ טוֹב|feel better|תּוֹדָה רַבָּה|Thank you very much
*לִפְנֵי הָאֹכֶל|before eating|בְּתֵאָבוֹן|enjoy your meal|גַּם לָכֶם|To you too
*כְּשֶׁדּוֹרְכִים עַל מִישֶׁהוּ|when we step on someone|סְלִיחָה|sorry|לֹא נוֹרָא|Never mind
*בַּלַּיְלָה|at night|לַיְלָה טוֹב|good night|חֲלוֹמוֹת מְתוּקִים|Sweet dreams
*בְּיוֹם הֻלֶּדֶת|on a birthday|מַזָּל טוֹב|mazal tov|תּוֹדָה, אֲנִי שָׂמֵחַ|Thank you, I’m happy
*בְּרֹאשׁ הַשָּׁנָה|on Rosh Hashanah|שָׁנָה טוֹבָה|a good year|טוֹבָה וּמְתוּקָה|Good and sweet
#0|1|Clothes for the day
= אִמָּא|שָׂרָה
A מָה אַתְּ לוֹבֶשֶׁת הַיּוֹם?|What are you wearing today?
B אֲנִי לוֹבֶשֶׁת {0}|I am wearing {1}
A בְּאֵיזֶה צֶבַע?|In what color?
B {2}|{3}
A קַר בַּחוּץ. גַּם {4}?|It’s cold outside. {5} too?
B כֵּן, אִמָּא, טוֹב|Yes, Mother, fine
O אֲנִי לֹא יוֹדַעַת מָה לִלְבֹּשׁ|I don’t know what to wear
R בּוֹאִי לָאָרוֹן. מָה אַתְּ אוֹהֶבֶת?|Come to the closet. What do you like?
*שִׂמְלָה|a dress|כָּחֹל|Blue|מְעִיל|A coat
*חֲצָאִית|a skirt|שָׁחֹר|Black|סְוֶדֶר|A sweater
*חֻלְצָה|a shirt|לָבָן|White|צָעִיף|A scarf
*סְוֶדֶר|a sweater|אָדֹם|Red|כּוֹבַע|A hat
*שִׂמְלָה חֲדָשָׁה|a new dress|סָגֹל|Purple|גַּרְבַּיִם|Socks
*חֻלְצַת בֵּית סֵפֶר|a school shirt|יָרֹק|Green|מְעִיל|A coat
*חֲצָאִית אֲרֻכָּה|a long skirt|אָפֹר|Gray|כְּפָפוֹת|Gloves
*נַעֲלַיִם חֲדָשׁוֹת|new shoes|חוּם|Brown|גַּרְבַּיִם|Socks
#0|1|How are you?
= {0}|{1}
A בֹּקֶר טוֹב, {1}!|Good morning, {3}!
B בֹּקֶר טוֹב, {0}!|Good morning, {2}!
A מָה שְׁלוֹמְךָ?|How are you?
B אֲנִי {4}, תּוֹדָה|I’m {5}, thank you
A לָמָּה?|Why?
B כִּי {6}|Because {7}
O שָׁלוֹם! מָה הַשָּׁעָה?|Hello! What time is it?
R שְׁמוֹנֶה. בֹּקֶר טוֹב!|Eight. Good morning!
*דָּנִי|יוֹסִי|Danny|Yossi|שָׂמֵחַ|happy|יֵשׁ לִי כֶּלֶב חָדָשׁ|I have a new dog
*אֲרִי|דָּוִד|Ari|David|עָיֵף|tired|לֹא יָשַׁנְתִּי|I didn’t sleep
*נֹעַם|אֵלִי|Noam|Eli|מְצֻיָּן|excellent|הַיּוֹם יֵשׁ טִיּוּל|there’s a trip today
*יוֹסִי|נֹעַם|Yossi|Noam|רָעֵב|hungry|לֹא אָכַלְתִּי|I didn’t eat
*דָּוִד|שְׁמוּאֵל|David|Shmuel|טוֹב מְאוֹד|very good|סַבָּא בָּא הַיּוֹם|Grandfather is coming today
*אֵלִי|אֲרִי|Eli|Ari|קְצָת עָצוּב|a little sad|הֶחָבֵר שֶׁלִּי חוֹלֶה|my friend is sick
*שְׁמוּאֵל|דָּנִי|Shmuel|Danny|בְּסֵדֶר|all right|יֵשׁ חֻפְשָׁה מָחָר|there’s vacation tomorrow
*יוֹנָתָן|אַהֲרֹן|Yonatan|Aharon|שָׂמֵחַ|happy|הַשֶּׁמֶשׁ בַּחוּץ|the sun is out
#9|5|Family simchas
= רוּת|חַנָּה
A שָׁמַעְתִּי שֶׁיֵּשׁ לָכֶם {0}!|I heard you have {1}!
B כֵּן! {2}|Yes! {3}
A מַזָּל טוֹב! מָתַי?|Mazal tov! When?
B {4}|{5}
A מָה אֶפְשָׁר לְהָבִיא?|What can I bring?
B רַק אוֹתָךְ! וְאוּלַי עוּגָה|Only yourself! And maybe a cake
O מֵאֵיפֹה אַתְּ יוֹדַעַת?|How do you know?
R אִמָּא שֶׁלָּךְ סִפְּרָה לְכָל הַשּׁוּק! נוּ, סַפְּרִי|Your mother told the whole market! Well, tell me
*חֲתֻנָּה|a wedding|הָאָחוֹת הַגְּדוֹלָה שֶׁלִּי מִתְחַתֶּנֶת|My big sister is getting married|בְּעוֹד חֹדֶשׁ|In a month
*תִּינוֹק חָדָשׁ|a new baby|נוֹלַד לִי אָח|I have a new brother|הַבְּרִית בְּיוֹם רְבִיעִי|The brit is on Wednesday
*בַּר מִצְוָה|a bar mitzvah|אָחִי כְּבָר לוֹמֵד לִקְרֹא בַּתּוֹרָה|My brother is already learning to read from the Torah|בְּשַׁבָּת אַחֲרֵי הֶחָג|On Shabbat after the holiday
*אֵרוּסִין|an engagement|בֶּן הַדּוֹד שֶׁלִּי הִתְאָרֵס אֶתְמוֹל|My cousin got engaged yesterday|הַמְּסִבָּה הָעֶרֶב|The party is this evening
*בַּת מִצְוָה|a bat mitzvah|אֲנִי כּוֹתֶבֶת דְּבַר תּוֹרָה|I’m writing a Torah talk|בְּיוֹם חֲמִישִׁי בָּעֶרֶב|Thursday evening
*חֲנֻכַּת בַּיִת|a housewarming|סוֹף סוֹף עָבַרְנוּ דִּירָה|At last we moved|בְּיוֹם רִאשׁוֹן בְּשֵׁשׁ|On Sunday at six
#2|5|Cooking together
= סַבְתָּא|לֵאָה
A הַיּוֹם נָכִין {0}. מוּכָנָה?|Today we’ll make {1}. Ready?
B מוּכָנָה! בְּמָה מַתְחִילִים?|Ready! What do we start with?
A קֹדֶם {2}|First {3}
B וְאַחַר כָּךְ?|And afterwards?
A {4}. זֶה הַסּוֹד שֶׁלִּי|{5}. That’s my secret
B אֲנִי לֹא אֲגַלֶּה לְאַף אֶחָד|I won’t tell anyone
O קֹדֶם אֲנִי רוֹחֶצֶת יָדַיִם|First I’m washing my hands
R כָּל הַכָּבוֹד! עַכְשָׁו אַתְּ מוּכָנָה?|Well done! Now are you ready?
*מָרָק עוֹף|chicken soup|חוֹתְכִים יְרָקוֹת|we cut vegetables|מְבַשְּׁלִים לְאַט, שָׁלֹשׁ שָׁעוֹת|We cook slowly, three hours
*קוּגֶל|kugel|מְגָרְרִים תַּפּוּחֵי אֲדָמָה|we grate potatoes|מוֹסִיפִים בָּצָל מְטֻגָּן|We add fried onion
*חַלּוֹת|challah loaves|לָשִׁים אֶת הַבָּצֵק|we knead the dough|מוֹסִיפִים קְצָת דְּבַשׁ|We add a little honey
*אֹרֶז עִם עֲדָשִׁים|rice with lentils|שׁוֹטְפִים אֶת הָאֹרֶז|we rinse the rice|מוֹסִיפִים כַּמּוּן|We add cumin
*חֲרִימֶה|spicy fish|מְטַגְּנִים שׁוּם|we fry garlic|מוֹסִיפִים לִימוֹן בַּסּוֹף|We add lemon at the end
*עוּגִיּוֹת|cookies|מְעַרְבְּבִים קֶמַח וְסֻכָּר|we mix flour and sugar|מוֹסִיפִים קְלִפַּת תַּפּוּז|We add orange peel
#3|3|School subjects
= אַבָּא|מִרְיָם
A אֵיזֶה שִׁעוּר אַתְּ הֲכִי אוֹהֶבֶת?|Which lesson do you like most?
B אֲנִי אוֹהֶבֶת {0}|I like {1}
A מָה טוֹב בַּשִּׁעוּר הַזֶּה?|What is good about that lesson?
B {2}|{3}
A וּמָה קָשֶׁה לָךְ?|And what is hard for you?
B {4}, אֲבָל אֲנִי מְנַסָּה|{5}, but I’m trying
O הַהַפְסָקָה!|Recess!
R כֻּלָּם אוֹהֲבִים הַפְסָקָה! אֲבָל אֵיזֶה שִׁעוּר?|Everyone likes recess! But which lesson?
*חֶשְׁבּוֹן|math|הַמּוֹרָה מַסְבִּירָה טוֹב|The teacher explains well|הִיסְטוֹרְיָה|History
*תּוֹרָה|Torah|הַסִּפּוּרִים|The stories|חֶשְׁבּוֹן|Math
*אָמָּנוּת|art|מְצַיְּרִים עִם צְבָעִים|We paint with colors|אַנְגְּלִית|English
*מַדָּעִים|science|עוֹשִׂים נִסּוּיִים|We do experiments|דִּקְדּוּק|Grammar
*מוּזִיקָה|music|שָׁרִים יַחַד|We sing together|מַדָּעִים|Science
*סְפּוֹרְט|sports|אֲנַחְנוּ בַּחוּץ|We’re outside|לָשֶׁבֶת בְּשֶׁקֶט|Sitting quietly
*אַנְגְּלִית|English|אֲנִי לוֹמֶדֶת מִלִּים חֲדָשׁוֹת|I learn new words|סְפּוֹרְט|Sports
#15|10|Work interviews
= הַמְּרַאֲיֶנֶת|יוֹנָתָן
A סַפֵּר לִי עַל {0}|Tell me about {1}
B {2}|{3}
A וּמָה לָמַדְתָּ מִזֶּה?|And what did you learn from it?
B {4}|{5}
A אֵיךְ זֶה יַעֲזֹר לְךָ אֶצְלֵנוּ?|How will it help you with us?
B אֲנִי אָבִיא אִתִּי סַבְלָנוּת וְסַקְרָנוּת|I’ll bring patience and curiosity with me
A נִתֵּן לְךָ תְּשׁוּבָה עַד סוֹף הַשָּׁבוּעַ|We’ll give you an answer by the end of the week
B תּוֹדָה עַל הַהִזְדַּמְּנוּת|Thank you for the opportunity
O אֶפְשָׁר כּוֹס מַיִם קֹדֶם?|May I have a glass of water first?
R כַּמּוּבָן. אֵין לָחַץ, קַח אֶת הַזְּמַן|Of course. No pressure, take your time
*קֹשִׁי שֶׁהִתְגַּבַּרְתָּ עָלָיו|a difficulty you overcame|בְּקַיִץ אֶחָד נִהַלְתִּי לְבַד צֶוֶת שָׁלֵם|One summer I managed a whole team alone|שֶׁאֶפְשָׁר וּמֻתָּר לְבַקֵּשׁ עֶזְרָה|That one can and may ask for help
*טָעוּת שֶׁעָשִׂיתָ|a mistake you made|שָׁלַחְתִּי מִכְתָּב לָאִישׁ הַלֹּא נָכוֹן|I sent a letter to the wrong person|לִקְרֹא הַכֹּל פַּעֲמַיִם|To read everything twice
*הַהִתְנַדְּבוּת שֶׁלְּךָ|your volunteering|עָזַרְתִּי לְעוֹלִים חֲדָשִׁים לְמַלֵּא טְפָסִים|I helped new immigrants fill in forms|לְהַסְבִּיר בְּמִלִּים פְּשׁוּטוֹת|To explain in simple words
*עֲבוֹדַת צֶוֶת|teamwork|בָּנִינוּ אֲתָר בְּשָׁבוּעַ אֶחָד|We built a website in one week|שֶׁכָּל אֶחָד חָזָק בְּמַשֶּׁהוּ אַחֵר|That everyone is strong at something else
*הַלִּמּוּדִים שֶׁלְּךָ|your studies|לָמַדְתִּי הִיסְטוֹרְיָה וּמַחְשְׁבִים יַחַד|I studied history and computers together|לִרְאוֹת אֶת הַתְּמוּנָה הַגְּדוֹלָה|To see the big picture
#9|7|Customs of different communities
= אֲרִי|יוֹסֵף
A מָה הַמִּנְהָג שֶׁלָּכֶם {0}?|What is your custom {1}?
B אֲנַחְנוּ {2}|We {3}
A מְעַנְיֵן! אֶצְלֵנוּ {4}|Interesting! With us, {5}
B יָפֶה! וּמֵאֵיפֹה זֶה בָּא?|Nice! And where does that come from?
A סַבָּא הֵבִיא אֶת זֶה מִשָּׁם|Grandfather brought it from there
B כָּל מִנְהָג הוּא סִפּוּר שֶׁל מִשְׁפָּחָה|Every custom is a family’s story
O אֲנִי צָרִיךְ לִשְׁאֹל אֶת אַבָּא|I have to ask my father
R תִּשְׁאַל! אֲבָל מָה רָאִיתָ בַּבַּיִת?|Ask! But what did you see at home?
*בְּפֶסַח|on Pesach|אוֹכְלִים אֹרֶז|eat rice|לֹא אוֹכְלִים קִטְנִיּוֹת|we don’t eat legumes
*בְּרֹאשׁ הַשָּׁנָה|on Rosh Hashanah|עוֹרְכִים סֵדֶר שֶׁל סִימָנִים|have a seder of symbolic foods|טוֹבְלִים תַּפּוּחַ בִּדְבַשׁ|we dip an apple in honey
*אַחֲרֵי פֶּסַח|after Pesach|חוֹגְגִים מִימוּנָה עִם מֻפְלֶטָה|celebrate Mimouna with mufleta|אוֹכְלִים פִּיצָה!|we eat pizza!
*בַּחֲנֻכָּה|on Chanukah|אוֹכְלִים סְפִינְג׳|eat sfinj|אוֹכְלִים לְבִיבוֹת|we eat latkes
*בְּשָׁבוּעוֹת|on Shavuot|קוֹרְאִים אֶת הַכְּתֻבָּה|read the Ketubah|לוֹמְדִים כָּל הַלַּיְלָה|we learn all night
*בְּשַׁבָּת בַּבֹּקֶר|on Shabbat morning|אוֹכְלִים גַּ׳חְנוּן|eat jachnun|אוֹכְלִים צ׳וֹלֶנְט|we eat cholent
#11|8|The environment
= הַמּוֹרָה|שִׁמְעוֹן
A אֵיךְ אֶפְשָׁר {0}?|How can we {1}?
B {2}|{3}
A וְזֶה מַסְפִּיק?|And is that enough?
B לֹא, אֲבָל {4}|No, but {5}
A מִי יַתְחִיל?|Who will start?
B אֲנִי אַתְחִיל בַּבַּיִת, וְאָז בַּכִּתָּה|I’ll start at home, and then in class
A תְּסַפֵּר לָנוּ בְּעוֹד שָׁבוּעַ?|Will you tell us in a week?
B כֵּן, עִם מִסְפָּרִים מְדֻיָּקִים|Yes, with exact numbers
O זֹאת בְּעָיָה גְּדוֹלָה מִדַּי בִּשְׁבִילֵנוּ|That’s too big a problem for us
R גַּם בְּעָיָה גְּדוֹלָה מַתְחִילָה בְּצַעַד קָטָן. רַעְיוֹנוֹת?|Even a big problem starts with a small step. Ideas?
*לַחְסֹךְ בְּמַיִם|save water|לִסְגֹּר אֶת הַבֶּרֶז כְּשֶׁמְּצַחְצְחִים שִׁנַּיִם|Turn off the tap when brushing teeth|כָּל טִפָּה חֲשׁוּבָה|every drop matters
*לְהַשְׁלִיךְ פָּחוֹת אֹכֶל|throw away less food|לְבַשֵּׁל רַק מָה שֶׁצָּרִיךְ|Cook only what is needed|זֹאת הַתְחָלָה טוֹבָה|it’s a good start
*לְהַפְחִית פְּלַסְטִיק|reduce plastic|לָבוֹא לַחֲנוּת עִם סַל מֵהַבַּיִת|Come to the store with a basket from home|אֲנָשִׁים יִרְאוּ וְיַחְקוּ|people will see and copy
*לִשְׁמֹר עַל הַחוֹף|protect the beach|לֶאֱסֹף אֶת הָאַשְׁפָּה אַחֲרֵינוּ|Collect the trash after ourselves|הַצַּבִּים יוֹדוּ לָנוּ|the turtles will thank us
*לַחְסֹךְ בְּחַשְׁמַל|save electricity|לְכַבּוֹת אוֹר בְּחֶדֶר רֵיק|Turn off the light in an empty room|זֶה מִצְטַבֵּר|it adds up
#14|9|A mystery
= הַבַּלָּשׁ|אֵלִי
A מִי {0}?|Who {1}?
B {2}|{3}
A אֵיךְ אַתָּה יָכוֹל לִהְיוֹת בָּטוּחַ?|How can you be sure?
B {4}|{5}
A יֵשׁ לְךָ עַיִן חַדָּה|You have a sharp eye
B אָז הַתַּעֲלוּמָה נִפְתְּרָה?|So is the mystery solved?
A כִּמְעַט. נִשְׁאַר רַק לִשְׁאֹל לָמָּה|Almost. It only remains to ask why
B לִפְעָמִים ״לָמָּה״ הִיא הַשְּׁאֵלָה הָאֲמִתִּית|Sometimes “why” is the real question
O לָמָּה אַתָּה מִסְתַּכֵּל עָלַי?|Why are you looking at me?
R אֲנִי מִסְתַּכֵּל עַל כֻּלָּם. זֹאת הָעֲבוֹדָה. מָה אַתָּה חוֹשֵׁב?|I look at everyone. That’s the job. What do you think?
*אָכַל אֶת הָעוּגָה|ate the cake|הַכֶּלֶב|The dog|יֵשׁ קְרֶם עַל הָאַף שֶׁלּוֹ|There’s cream on his nose
*הִשְׁאִיר אֶת הַמִּכְתָּב|left the letter|הַשָּׁכֵן מִלְמַעְלָה|The neighbor from upstairs|זֶה אוֹתוֹ כְּתַב יָד כְּמוֹ עַל תֵּבַת הַדֹּאַר|It’s the same handwriting as on the mailbox
*פָּתַח אֶת הַחַלּוֹן|opened the window|הָרוּחַ|The wind|הַוִּילוֹן קָרוּעַ וְאֵין עֲקֵבוֹת|The curtain is torn and there are no footprints
*לָקַח אֶת הַמַּפְתֵּחַ|took the key|הָעוֹרֵב מֵהָעֵץ|The crow from the tree|עוֹרְבִים אוֹהֲבִים דְּבָרִים נוֹצְצִים|Crows love shiny things
*הֵזִיז אֶת הַשָּׁעוֹן|moved the clock|סַבָּא|Grandfather|הַיּוֹם עָבְרוּ לִשְׁעוֹן הַקַּיִץ|Today we changed to summer time
#3|11|Language and words
= הַמַּרְצָה|אַהֲרֹן
A מֵאַיִן בָּאָה הַמִּלָּה ״{0}״?|Where does the word “{1}” come from?
B {2}|{3}
A וּמִי הִכְנִיס אוֹתָהּ לַשִּׁמּוּשׁ?|And who brought it into use?
B אֲנִי לֹא בָּטוּחַ, אֶבְדֹּק בַּמִּלּוֹן|I’m not sure, I’ll check in the dictionary
A יָפֶה. חוֹקֵר טוֹב יוֹדֵעַ מָה הוּא לֹא יוֹדֵעַ|Good. A good researcher knows what he doesn’t know
B וְזֶה מָה שֶׁעוֹשֶׂה אֶת הַשָּׂפָה מְרַתֶּקֶת|And that is what makes the language fascinating
O אַף פַּעַם לֹא שָׁאַלְתִּי אֶת עַצְמִי|I never asked myself
R אָז הִגִּיעַ הַזְּמַן! נַסֵּה לְנַחֵשׁ לְפִי הַשֹּׁרֶשׁ|Then it’s about time! Try to guess by the root
*מַחְשֵׁב|computer|מֵהַשֹּׁרֶשׁ ח־שׁ־ב, כְּמוֹ מַחְשָׁבָה|From the root ch-sh-v, like “thought”
*עִתּוֹן|newspaper|מֵהַמִּלָּה עֵת, כְּלוֹמַר זְמַן|From the word “et”, that is, time
*רַכֶּבֶת|train|מֵהַשֹּׁרֶשׁ ר־כ־ב, כְּמוֹ מֶרְכָּבָה|From the root r-ch-v, like “chariot”
*מִלּוֹן|dictionary|מֵהַמִּלָּה מִלָּה, פָּשׁוּט וְיָפֶה|From the word “word”, simple and nice
*גְּלִידָה|ice cream|מֵהַשֹּׁרֶשׁ ג־ל־ד, קָפָא|From the root g-l-d, to freeze
*מָטוֹס|airplane|מֵהַשֹּׁרֶשׁ ט־ו־ס, לָטוּס|From the root t-v-s, to fly
#15|14|Leadership and society
= הָעִתּוֹנַאי|הַנָּשִׂיא
A מָה הָאֶתְגָּר הַגָּדוֹל שֶׁל {0}?|What is the great challenge of {1}?
B {2}|{3}
A יֵשׁ הַטּוֹעֲנִים שֶׁזֶּה אֵינוֹ רֵאָלִי|There are those who claim that this isn’t realistic
B {4}|{5}
A וּמָה תַּעֲשׂוּ בַּשָּׁנָה הַקְּרוֹבָה?|And what will you do in the coming year?
B נַתְחִיל בְּצַעַד אֶחָד שֶׁאֶפְשָׁר לִמְדֹּד|We’ll start with one step that can be measured
A תּוֹדָה עַל הַכֵּנוּת|Thank you for the candor
B תּוֹדָה עַל הַשְּׁאֵלוֹת הַנּוֹקְבוֹת|Thank you for the penetrating questions
O לִפְנֵי שֶׁאֶעֱנֶה, תֵּן לִי לְהַגְדִּיר מֻשָּׂגִים|Before I answer, let me define terms
R בְּבַקָּשָׁה, הַקּוֹרְאִים יוֹדוּ לְךָ. וּבְכֵן?|Please, the readers will thank you. Well then?
*הָאוּנִיבֶרְסִיטָה|the university|לִשְׁמֹר עַל אֵיכוּת וְעַל נְגִישׁוּת יַחַד|To keep quality and accessibility together|כָּךְ אָמְרוּ גַּם עַל חִנּוּךְ חִנָּם|They said the same about free education
*הַחֶבְרָה|the company|לְהִתְחַדֵּשׁ בְּלִי לְאַבֵּד אֶת הַזֶּהוּת|To renew without losing our identity|אֲנַחְנוּ כְּבָר עוֹשִׂים זֹאת בְּקָטָן|We’re already doing it on a small scale
*הָאִרְגּוּן|the organization|לְהַגִּיעַ לְמִי שֶׁאֵינוֹ מְבַקֵּשׁ עֶזְרָה|To reach those who don’t ask for help|הַמִּתְנַדְּבִים שֶׁלָּנוּ מוֹכִיחִים אַחֶרֶת|Our volunteers prove otherwise
*הַקְּהִלָּה|the community|לְגַשֵּׁר בֵּין הַדּוֹרוֹת|To bridge the generations|כָּל גֶּשֶׁר נִרְאֶה בִּלְתִּי אֶפְשָׁרִי לִפְנֵי שֶׁבּוֹנִים אוֹתוֹ|Every bridge looks impossible before it is built
#3|12|Literature
= הַמּוֹרָה|תָּמָר
A מָה לְדַעְתֵּךְ הַמַּשְׁמָעוּת שֶׁל {0} בַּסִּפּוּר?|What, in your opinion, is the meaning of {1} in the story?
B {2}|{3}
A אֵיפֹה רוֹאִים אֶת זֶה בַּטֶּקְסְט?|Where do we see that in the text?
B {4}|{5}
A פַּרְשָׁנוּת מְשַׁכְנַעַת|A convincing interpretation
B אֲבָל אֶפְשָׁר לִקְרֹא אוֹתוֹ גַּם אַחֶרֶת|But it can also be read differently
O לִי זֶה נִרְאָה סְתָם פְּרָט קָטָן|To me it seemed just a small detail
R סוֹפֵר טוֹב לֹא כּוֹתֵב סְתָם! קִרְאִי שׁוּב|A good writer doesn’t write for nothing! Read again
*הַגֶּשֶׁר|the bridge|הַמַּעֲבָר מִיַּלְדוּת לְבַגְרוּת|The passage from childhood to adulthood|הַגִּבּוֹר חוֹצֶה אוֹתוֹ רַק בַּסּוֹף|The hero crosses it only at the end
*הַשָּׁעוֹן הַשָּׁבוּר|the broken clock|זִכָּרוֹן שֶׁאֵינוֹ מִתְקַדֵּם|A memory that doesn’t move on|הוּא נֶעֱצַר בַּשָּׁעָה שֶׁל הַפְּרֵדָה|It stopped at the hour of the parting
*הַגַּן הַנָּעוּל|the locked garden|סוֹד שֶׁל הַמִּשְׁפָּחָה|A family secret|אַף אֶחָד לֹא מֵעֵז לִשְׁאֹל עָלָיו|No one dares to ask about it
*הַגֶּשֶׁם|the rain|סְלִיחָה וְהִתְחַדְּשׁוּת|Forgiveness and renewal|הוּא יוֹרֵד מִיָּד אַחֲרֵי הַפִּיּוּס|It falls right after the reconciliation
*הַמַּרְאָה|the mirror|הַפַּחַד לְהַכִּיר אֶת עַצְמֵנוּ|The fear of knowing ourselves|הַגִּבּוֹרָה מְכַסָּה אוֹתָהּ בַּפֶּרֶק הָרִאשׁוֹן|The heroine covers it in the first chapter
#10|3|Kindness in small things
= הַזָּקֵן|דָּנִי
A אוֹי, {0}|Oh, {1}
B אֲנִי אֶעֱזֹר לְךָ! {2}|I’ll help you! {3}
A אַתָּה יֶלֶד טוֹב. מָה שִׁמְךָ?|You’re a good boy. What is your name?
B קוֹרְאִים לִי דָּנִי|My name is Danny
A תּוֹדָה, דָּנִי. תִּהְיֶה בָּרִיא!|Thank you, Danny. Be well!
B בְּשִׂמְחָה! יוֹם טוֹב|Gladly! Have a good day
O לִקְרֹא לְמִישֶׁהוּ?|Should I call someone?
R לֹא, לֹא, זֶה דָּבָר קָטָן. אוּלַי אַתָּה תַּעֲזֹר?|No, no, it’s a small thing. Maybe you’ll help?
*הַתַּפּוּחִים נָפְלוּ!|the apples fell!|אֲנִי אוֹסֵף אוֹתָם|I’m collecting them
*הַשַּׂקִּיּוֹת כְּבֵדוֹת|the bags are heavy|תֵּן לִי שְׁתַּיִם|Give me two
*אֲנִי לֹא רוֹאֶה מָה כָּתוּב|I can’t see what is written|כָּתוּב: קַו חָמֵשׁ|It says: line five
*הַכְּבִישׁ רָחָב|the road is wide|נַעֲבֹר יַחַד|We’ll cross together
*הַדֶּלֶת כְּבֵדָה|the door is heavy|אֲנִי מַחְזִיק אוֹתָהּ|I’m holding it
*אֵין מָקוֹם לָשֶׁבֶת|there’s no place to sit|שֵׁב בַּמָּקוֹם שֶׁלִּי|Sit in my place
*הַכּוֹבַע עָף!|my hat flew off!|אֲנִי רָץ לְהָבִיא אוֹתוֹ|I’m running to bring it
#16|6|Space
= יוֹסִי|נֹעַם
A אִם הָיִיתָ טָס {6}, מָה הָיִיתָ לוֹקֵחַ?|If you flew to {1}, what would you take?
B {2}|{3}
A וּמָה הָיִיתָ עוֹשֶׂה שָׁם?|And what would you do there?
B {4}|{5}
A וְלֹא הָיִיתָ מִתְגַּעְגֵּעַ?|And wouldn’t you be homesick?
B בֶּטַח! הָיִיתִי חוֹזֵר לְשַׁבָּת|Sure! I’d come back for Shabbat
O אֲנִי? אֲנִי מְפַחֵד מִגְּבָהִים|Me? I’m afraid of heights
R אֲבָל בֶּחָלָל אֵין לְמַעְלָה וּלְמַטָּה! נוּ, תְּדַמְיֵן|But in space there’s no up or down! Come on, imagine
*יָרֵחַ|the moon|כַּדּוּר|A ball|קוֹפֵץ גָּבוֹהַּ מְאוֹד|Jump very high|לַיָּרֵחַ
*מַאְדִּים|Mars|זְרָעִים|Seeds|שׁוֹתֵל גִּנָּה רִאשׁוֹנָה|Plant a first garden|לְמַאְדִּים
*תַּחֲנַת הֶחָלָל|the space station|מַצְלֵמָה|A camera|מְצַלֵּם אֶת יִשְׂרָאֵל מִלְמַעְלָה|Photograph Israel from above|לְתַחֲנַת הֶחָלָל
*כּוֹכָב רָחוֹק|a distant star|אֶת כָּל הַחֲבֵרִים|All my friends|מְחַפֵּשׂ חַיִּים|Look for life|לְכוֹכָב רָחוֹק
#8|3|Being sick at home
= אִמָּא|דָּוִד
A אֵיךְ אַתָּה מַרְגִּישׁ, חָמוּד?|How do you feel, sweetie?
B {0}|{1}
A אֲנִי מְבִיאָה לְךָ {2}|I’m bringing you {3}
B תּוֹדָה. אֲנִי הוֹלֵךְ לְבֵית הַסֵּפֶר?|Thank you. Am I going to school?
A לֹא הַיּוֹם. הַיּוֹם נָחִים|Not today. Today we rest
B אָז אֶפְשָׁר {4}?|Then may I have {5}?
O אֶפְשָׁר לִישֹׁן עוֹד קְצָת?|Can I sleep a little more?
R בֶּטַח. רַק תַּגִּיד לִי קֹדֶם מָה כּוֹאֵב|Sure. Only tell me first what hurts
*כּוֹאֵב לִי הָרֹאשׁ|My head hurts|תֵּה עִם דְּבַשׁ|tea with honey|סִפּוּר|a story
*קַר לִי|I’m cold|שְׂמִיכָה|a blanket|מָרָק חַם|hot soup
*כּוֹאֵב לִי הַגָּרוֹן|My throat hurts|מָרָק|soup|גְּלִידָה|ice cream
*חַם לִי מְאוֹד|I’m very hot|מַיִם קָרִים|cold water|סֵפֶר|a book
*כּוֹאֶבֶת לִי הַבֶּטֶן|My stomach hurts|תֵּה וְלֶחֶם|tea and bread|אֶת הֶחָתוּל אֶצְלִי|the cat with me
*אֲנִי עָיֵף|I’m tired|עוֹד כָּרִית|another pillow|מוּזִיקָה שְׁקֵטָה|quiet music
#4|4|At the barber
= הַסַּפָּר|נֹעַם
A שֵׁב, בְּבַקָּשָׁה. אֵיךְ לְסַפֵּר?|Sit down, please. How shall I cut it?
B {0}|{1}
A וּמִלְּפָנִים?|And in front?
B {2}|{3}
A מוּכָן. תִּסְתַּכֵּל בַּמַּרְאָה|Ready. Look in the mirror
B יָפֶה! {4}|Nice! {5}
O אֲנִי רַק מְחַכֶּה לְאַבָּא|I’m only waiting for Father
R אַבָּא אָמַר שֶׁגַּם אַתָּה! אָז אֵיךְ?|Father said you too! So how?
*קָצָר, בְּבַקָּשָׁה|Short, please|קְצָת יוֹתֵר אָרֹךְ|A little longer|אִמָּא תִּשְׂמַח|Mother will be happy
*לֹא קָצָר מִדַּי|Not too short|אוֹתוֹ דָּבָר|The same|בְּדִיּוּק כְּמוֹ שֶׁרָצִיתִי|Exactly as I wanted
*כְּמוֹ בַּפַּעַם הַקּוֹדֶמֶת|Like last time|שֶׁלֹּא יִכָּנֵס לָעֵינַיִם|So that it doesn’t get in my eyes|עַכְשָׁו אֲנִי רוֹאֶה!|Now I can see!
*לִכְבוֹד הֶחָג|In honor of the holiday|קָצָר וּמְסֻדָּר|Short and neat|עַכְשָׁו אֲנִי מוּכָן לֶחָג|Now I’m ready for the holiday
*קָצָר מְאוֹד, חַם בַּחוּץ|Very short, it’s hot out|גַּם קָצָר|Short too|קַל לִי עַל הָרֹאשׁ|My head feels light
#4|4|At the shoe store
= הַמּוֹכֵר|מִרְיָם
A אֵיזוֹ מִדָּה אַתְּ צְרִיכָה?|What size do you need?
B שְׁלֹשִׁים {6}|Thirty-{1}
A הִנֵּה. אֵיךְ הַנַּעַל?|Here. How is the shoe?
B {2}|{3}
A אָז נְנַסֶּה מִדָּה אַחֶרֶת|Then we’ll try another size
B זֹאת טוֹבָה! {4}|This one is good! {5}
O אֲנִי לֹא זוֹכֶרֶת אֶת הַמִּדָּה|I don’t remember the size
R אֵין בְּעָיָה, נִמְדֹּד. שִׂימִי פֹּה אֶת הָרֶגֶל|No problem, we’ll measure. Put your foot here
*שֵׁשׁ|six|הִיא לוֹחֶצֶת לִי|It pinches me|אֶפְשָׁר לָרוּץ בָּהּ|One can run in it|וְשֵׁשׁ
*חָמֵשׁ|five|הִיא גְּדוֹלָה מִדַּי|It’s too big|אֲנִי לוֹקַחַת אוֹתָהּ|I’m taking it|וְחָמֵשׁ
*שֶׁבַע|seven|הִיא קְטַנָּה|It’s small|כַּמָּה הִיא עוֹלָה?|How much does it cost?|וְשֶׁבַע
*אַרְבַּע|four|הִיא נוֹפֶלֶת לִי|It falls off me|יֵשׁ אוֹתָהּ בְּשָׁחֹר?|Do you have it in black?|וְאַרְבַּע
*שְׁמוֹנֶה|eight|קָשָׁה לִי לָלֶכֶת|It’s hard for me to walk|הִיא רַכָּה וּנְעִימָה|It’s soft and pleasant|וּשְׁמוֹנֶה
#4|5|Waiting in line
= הָאִשָּׁה|יוֹסִי
A סְלִיחָה, אַתָּה בַּתּוֹר {0}?|Excuse me, are you in line {1}?
B כֵּן, {2}|Yes, {3}
A כַּמָּה זְמַן אַתָּה מְחַכֶּה?|How long have you been waiting?
B {4}, אֲבָל זֶה מִתְקַדֵּם|{5}, but it’s moving
A אֶפְשָׁר לְבַקֵּשׁ מַשֶּׁהוּ? יֵשׁ לִי רַק שְׁאֵלָה אַחַת|May I ask something? I have only one question
B בְּבַקָּשָׁה, תַּעַבְרִי לְפָנַי|Please, go ahead of me
O אֵין פֹּה תּוֹר, רַק הָמוֹן|There’s no line here, only a crowd
R אֲנִי רוֹאָה! אֲבָל גַּם אַתָּה מְחַכֶּה, נָכוֹן?|So I see! But you’re waiting too, right?
*לַפְּקִידָה|for the clerk|אַחֲרֵי הָאִישׁ עִם הַכּוֹבַע|after the man with the hat|חֲצִי שָׁעָה|Half an hour
*לָרוֹפֵא|for the doctor|אֲנִי הָאַחֲרוֹן|I’m the last one|עֶשְׂרִים דַּקּוֹת|Twenty minutes
*לַמַּאֲפִיָּה|for the bakery|הַלַּחְמָנִיּוֹת פֹּה שָׁווֹת אֶת זֶה|the rolls here are worth it|עֶשֶׂר דַּקּוֹת|Ten minutes
*לַכַּרְטִיסִים|for the tickets|יֵשׁ שִׁשָּׁה לְפָנַי|there are six before me|שָׁעָה|An hour
*לָאוֹטוֹבּוּס|for the bus|כֻּלָּם מְחַכִּים לְקַו תֵּשַׁע|everyone is waiting for line nine|רֶבַע שָׁעָה|A quarter of an hour
#5|8|Learning to drive
= הַמּוֹרֶה|שְׁמוּאֵל
A לְאַט! מָה כָּתוּב עַל הַשֶּׁלֶט?|Slowly! What does the sign say?
B {0}|{1}
A וּמָה צָרִיךְ לַעֲשׂוֹת?|And what must you do?
B {2}|{3}
A מְצֻיָּן. עַכְשָׁו תַּחְנֶה לְיַד הַמִּדְרָכָה|Excellent. Now park by the sidewalk
B אֲנִי מַעֲדִיף לָטוּס לַיָּרֵחַ|I’d rather fly to the moon
A תִּנְשֹׁם. גַּם אֲנִי נִכְשַׁלְתִּי פַּעַם|Breathe. I failed once too
B בֶּאֱמֶת? עַכְשָׁו אֲנִי רָגוּעַ יוֹתֵר|Really? Now I’m calmer
O אֵיזֶה שֶׁלֶט?|What sign?
R הַשֶּׁלֶט הַגָּדוֹל שֶׁמּוּלְךָ! מָה הוּא אוֹמֵר?|The big sign in front of you! What does it say?
*עֲצֹר|Stop|לַעֲצֹר לְגַמְרֵי וּלְהִסְתַּכֵּל לִשְׁנֵי הַצְּדָדִים|Stop completely and look both ways
*תֵּן זְכוּת קְדִימָה|Give way|לָתֵת לָאֲחֵרִים לַעֲבֹר|Let the others pass
*בֵּית סֵפֶר לְפָנֶיךָ|School ahead|לְהָאֵט וּלְהִזָּהֵר מִיְּלָדִים|Slow down and watch out for children
*אֵין כְּנִיסָה|No entry|לִפְנוֹת יָמִינָה|Turn right
*כְּבִישׁ חָלָק|Slippery road|לִשְׁמֹר מֶרְחָק|Keep a distance
#16|6|Technology at home
= סַבָּא|אֵלִי
A אֵלִי, {0}. אַתָּה מֵבִין בָּזֶה?|Eli, {1}. Do you understand these things?
B קְצָת. {2}?|A little. {3}?
A כֵּן. וְעַכְשָׁו?|Yes. And now?
B {4}|{5}
A זֶה עוֹבֵד! אַתָּה גָּאוֹן|It works! You’re a genius
B לֹא גָּאוֹן, סַבָּא, רַק בֶּן עֶשֶׂר|Not a genius, Grandfather, just ten years old
O אוּלַי נְשַׂחֵק שַׁחְמָט בִּמְקוֹם?|Maybe we’ll play chess instead?
R אַחַר כָּךְ, בְּשִׂמְחָה! קֹדֶם תַּצִּיל אוֹתִי|Afterwards, gladly! First save me
*הַטֶּלֶפוֹן לֹא עוֹשֶׂה צְלִיל|the phone doesn’t make a sound|הוּא עַל שָׁקֵט|Is it on silent|תִּלְחַץ עַל הַכַּפְתּוֹר בַּצַּד|Press the button on the side
*הָאוֹתִיּוֹת קְטַנּוֹת מִדַּי|the letters are too small|פָּתַחְתָּ אֶת הַהַגְדָּרוֹת|Did you open the settings|תִּבְחַר ״גָּדוֹל מְאוֹד״|Choose “very large”
*הַמַּחְשֵׁב נִתְקַע|the computer froze|הוּא מְחֻבָּר לַחַשְׁמַל|Is it plugged in|נְכַבֶּה וְנַדְלִיק שׁוּב|We’ll turn it off and on again
*הַתְּמוּנָה הֲפוּכָה|the picture is upside down|אַתָּה מַחְזִיק אוֹתוֹ הָפוּךְ|Are you holding it upside down|תְּסוֹבֵב אוֹתוֹ לְאַט|Turn it slowly
*אֲנִי לֹא מוֹצֵא אֶת הַמִּכְתָּב מִדּוֹדָה שָׂרָה|I can’t find the letter from Aunt Sarah|בָּדַקְתָּ בַּדֹּאַר|Did you check the mail|הִנֵּה הוּא, הָרִאשׁוֹן בָּרְשִׁימָה|Here it is, first on the list
#7|3|Time with a friend
= אֲרִי|דָּנִי
A מָה נַעֲשֶׂה הַיּוֹם?|What shall we do today?
B אוּלַי {0}?|Maybe {1}?
A רַעְיוֹן טוֹב! מָה צָרִיךְ?|A good idea! What do we need?
B צָרִיךְ {2}|We need {3}
A יֵשׁ לִי! מָתַי מַתְחִילִים?|I have that! When do we start?
B עַכְשָׁו! {4}|Now! {5}
O אֲנִי לֹא יוֹדֵעַ. מָה אַתָּה רוֹצֶה?|I don’t know. What do you want?
R אֲנִי שָׁאַלְתִּי רִאשׁוֹן! תַּגִּיד אַתָּה|I asked first! You say
*נִבְנֶה מִגְדָּל|we’ll build a tower|קֻבִּיּוֹת|blocks|עַד הַתִּקְרָה!|Up to the ceiling!
*נְשַׂחֵק בְּכַדּוּר|we’ll play ball|כַּדּוּר וּמִגְרָשׁ|a ball and a field|בּוֹא נָרוּץ|Let’s run
*נְצַיֵּר מַפָּה|we’ll draw a map|נְיָר גָּדוֹל|a big paper|מַפָּה שֶׁל אוֹצָר!|A treasure map!
*נֹאפֶה עוּגִיּוֹת|we’ll bake cookies|קֶמַח וְשׁוֹקוֹלָד|flour and chocolate|אִמָּא מַרְשָׁה|Mother allows it
*נִרְכַּב עַל אוֹפַנַּיִם|we’ll ride bicycles|קַסְדּוֹת|helmets|עַד הַגַּן וּבַחֲזָרָה|To the park and back
*נַעֲשֶׂה הַצָּגָה|we’ll put on a play|בְּגָדִים מַצְחִיקִים|funny clothes|אַתָּה הַמֶּלֶךְ!|You’re the king!
#0|2|Looking at the sky
= אַבָּא|נוֹעָה
A תִּסְתַּכְּלִי לְמַעְלָה! מָה אַתְּ רוֹאָה?|Look up! What do you see?
B אֲנִי רוֹאָה {0}|I see {1}
A יָפֶה! וּמָה עוֹד?|Nice! And what else?
B גַּם {2}|Also {3}
A מִי עָשָׂה אֶת כָּל זֶה?|Who made all this?
B הַשֵּׁם!|Hashem!
O אֲנִי לֹא רוֹאָה כְּלוּם|I don’t see anything
R תְּחַכִּי רֶגַע, לְאַט. וְעַכְשָׁו?|Wait a moment, slowly. And now?
*עָנָן לָבָן|a white cloud|צִפּוֹר קְטַנָּה|a little bird
*אֶת הַיָּרֵחַ|the moon|כּוֹכָב אֶחָד|one star
*שֶׁמֶשׁ גְּדוֹלָה|a big sun|מָטוֹס|an airplane
*קֶשֶׁת|a rainbow|טִפּוֹת גֶּשֶׁם|raindrops
*הַרְבֵּה כּוֹכָבִים|many stars|אֶת הַיָּרֵחַ|the moon
*עָנָן כְּמוֹ כֶּלֶב|a cloud like a dog|עָנָן כְּמוֹ סִירָה|a cloud like a boat
#7|9|Making peace
= הַמְּגַשֵּׁר|אַהֲרֹן
A מָה חָשׁוּב לְךָ יוֹתֵר מִכֹּל {0}?|What is most important to you {1}?
B {2}|{3}
A וּמָה, לְדַעְתְּךָ, חָשׁוּב לַצַּד הַשֵּׁנִי?|And what, in your opinion, is important to the other side?
B {4}|{5}
A אַתָּה שָׂם לֵב שֶׁאַתֶּם רוֹצִים דָּבָר דּוֹמֶה?|Do you notice that you want something similar?
B עַכְשָׁו כְּשֶׁאַתָּה אוֹמֵר אֶת זֶה, כֵּן|Now that you say it, yes
A אָז נַתְחִיל מֵהַמָּקוֹם הַזֶּה|Then we’ll start from this place
B אֲנִי מוּכָן לָשֶׁבֶת אִתּוֹ|I’m ready to sit down with him
O הוּא הִתְחִיל!|He started it!
R אֲנִי שׁוֹמֵעַ שֶׁאַתָּה כּוֹעֵס. וּמִתַּחַת לַכַּעַס?|I hear that you’re angry. And beneath the anger?
*בַּוִּכּוּחַ עִם הַשָּׁכֵן|in the argument with the neighbor|שֶׁקֶט אַחֲרֵי עֶשֶׂר בַּלַּיְלָה|Quiet after ten at night|שֶׁהַיְלָדִים שֶׁלּוֹ יוּכְלוּ לְנַגֵּן|That his children be able to play music
*בַּעֲבוֹדָה עִם הַשֻּׁתָּף|in the work with your partner|שֶׁיִּתְיָעֲצוּ אִתִּי|To be consulted|לְהַחְלִיט מַהֵר|To decide quickly
*בַּמַּחֲלֹקֶת עִם אָחִיךָ|in the dispute with your brother|שֶׁאִמָּא לֹא תִּהְיֶה עֲצוּבָה|That Mother not be sad|גַּם הוּא דּוֹאֵג לָהּ|He worries about her too
*בַּחֲלֻקַּת הַגִּנָּה|in dividing the garden|מָקוֹם לָעֵץ שֶׁל סַבָּא|Room for Grandfather’s tree|חֲנָיָה לַמְּכוֹנִית|A parking place for the car`;
