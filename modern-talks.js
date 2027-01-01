/* ---------- Conversations where the learner can answer freely ---------- */
// A reply does not have to be the one in the plan. The learner can give another answer that fits, or a surprising one. The other person answers
// it as people do, and brings the conversation back to where it was. Then the learner gives the reply of the plan.
// lesson.part.conversation | another answer to its first line | meaning | what the other person says to that, which leads back | meaning
const otherAnswers = new Map(`0.0.0|שָׁלוֹם! מָה שְׁלוֹמְךָ?|Hello! How are you?|טוֹב, תּוֹדָה! מָה הַשֵּׁם שֶׁלְּךָ?|Good, thank you! What is your name?
0.0.1|אֲנִי עֲדַיִן עָיֵף|I am still tired|הַשֶּׁמֶשׁ כְּבָר פֹּה! בֹּקֶר טוֹב!|The sun is already here! Good morning!
0.0.2|וּמָה הַשֵּׁם שֶׁלָּךְ?|And what is your name?|קֹדֶם אַתְּ!|You first!
0.1.0|זֶה לֹא אַבָּא|This is not Father|נָכוֹן, אָז מִי זֶה?|Right, so who is this?
0.1.1|מִי, זֶה?|Who, this one?|כֵּן, זֶה. הוּא אָח שֶׁלְּךָ?|Yes, this one. Is he your brother?
0.1.2|אִמָּא לֹא פֹּה|Mother is not here|אָז אֵיפֹה הִיא?|So where is she?
0.2.0|זֶה לֹא תַּפּוּחַ|This is not an apple|נָכוֹן! אָז מָה זֶה?|Right! So what is this?
0.2.1|מָה, זֶה?|What, this?|כֵּן, זֶה! זֶה אָדֹם?|Yes, this! Is this red?
0.2.2|גַּם אַתְּ יָפָה, אִמָּא!|You are beautiful too, Mother!|תּוֹדָה! וְאֵיזֶה פֶּרַח זֶה?|Thank you! And which flower is this?
0.3.0|עוֹד פַּעַם בְּבַקָּשָׁה|Again please|בֶּטַח! כַּמָּה אֶצְבָּעוֹת?|Sure! How many fingers?
0.3.1|יֵשׁ לִי הַרְבֵּה אֶצְבָּעוֹת!|I have many fingers!|נָכוֹן! וְכַמָּה יָדַיִם?|True! And how many hands?
0.3.2|אֲנִי יוֹדַעַת!|I know!|יֹפִי! אָז מָה אַחֲרֵי שְׁתַּיִם?|Great! So what comes after two?
0.4.0|הוּא חָמוּד!|It is cute!|כֵּן! אֲבָל זֶה כֶּלֶב?|Yes! But is it a dog?
0.4.1|אֲנִי רוֹצֶה כֶּלֶב!|I want a dog!|גַּם אֲנִי! אָז אֵין לְךָ כֶּלֶב?|Me too! So you don’t have a dog?
0.4.2|אֵיפֹה, סַבְתָּא?|Where, Grandmother?|שָׁם, לְיַד הָעֵץ! מָה זֶה?|There, next to the tree! What is it?
1.0.0|אַתָּה צָרִיךְ עִפָּרוֹן?|Do you need a pencil?|כֵּן! יֵשׁ לְךָ?|Yes! Do you have one?
1.0.1|אֵיזֶה סֵפֶר?|Which book?|הַסֵּפֶר הַכָּחֹל. אֵיפֹה הוּא?|The blue book. Where is it?
1.0.2|רֶגַע, אֲנִי מְחַפֶּשֶׂת|One moment, I am looking|הִנֵּה הַתִּיק שֶׁלָּךְ. יֵשׁ מַחְבֶּרֶת?|Here is your bag. Is there a notebook?
1.1.0|אֲנִי לֹא מַרְגִּישָׁה טוֹב|I don’t feel well|אוֹי! אֵיפֹה כּוֹאֵב לָךְ?|Oh! Where does it hurt?
1.1.1|אֲנִי לֹא רוֹצֶה לָקוּם|I don’t want to get up|לָמָּה? מָה כּוֹאֵב לְךָ?|Why? What hurts you?
1.1.2|זֶה מִשְׂחָק?|Is this a game?|כֵּן! אָז אֵיפֹה הָאַף שֶׁלְּךָ?|Yes! So where is your nose?
1.2.0|אֲנִי רָעֵב מְאוֹד!|I am very hungry!|אָז מָה לָתֵת לְךָ?|So what should I give you?
1.2.1|אֲנִי לֹא צָמֵא|I am not thirsty|רַק קְצָת! חָלָב אוֹ מַיִם?|Only a little! Milk or water?
1.2.2|גַּם אַתְּ רוֹצָה?|Do you want one too?|כֵּן! הוּא טָעִים?|Yes! Is it tasty?
1.3.0|לָמָּה, סַבְתָּא?|Why, Grandmother?|יֵשׁ לִי עוּגָה בִּשְׁבִילָהּ. אֵיפֹה הִיא?|I have a cake for her. Where is she?
1.3.1|הַכֶּלֶב לֹא בַּבַּיִת|The dog is not in the house|אָז אֵיפֹה הוּא?|So where is he?
1.3.2|אֲנִי פֹּה, אִמָּא!|I am here, Mother!|אֵיפֹה פֹּה? בַּחֶדֶר?|Where is here? In the room?
1.4.0|טוֹב, וּמָה שְׁלוֹמְךָ?|Good, and how are you?|מְצֻיָּן! אֲבָל אַתָּה נִרְאֶה עָיֵף|Excellent! But you look tired
1.4.1|וּמָה שְׁלוֹמְךָ, סַבָּא?|And how are you, Grandfather?|בָּרוּךְ הַשֵּׁם! וְהַכֹּל טוֹב אֶצְלְךָ?|Thank God! And is all well with you?
1.4.2|הִיא לֹא בַּכִּתָּה|She is not in class|לָמָּה? מָה קָרָה לָהּ?|Why? What happened to her?
2.0.0|אֶתְמוֹל הָיָה שַׁבָּת|Yesterday was Shabbat|נָכוֹן! אָז אֵיזֶה יוֹם הַיּוֹם?|Right! So what day is today?
2.0.1|אֲנִי לֹא זוֹכֵר|I don’t remember|הַיּוֹם יוֹם שְׁלִישִׁי. אָז אֶתְמוֹל?|Today is Tuesday. So yesterday?
2.0.2|אֵיזֶה שִׁעוּר?|Which lesson?|שִׁעוּר צִיּוּר. מָתַי הוּא?|The drawing lesson. When is it?
2.1.0|לָמָּה, אַבָּא?|Why, Father?|אֲנַחְנוּ יוֹצְאִים. קַר בַּחוּץ?|We are going out. Is it cold outside?
2.1.1|אֲנִי לֹא יוֹדֵעַ|I don’t know|תִּפְתַּח אֶת הַחַלּוֹן. קַר?|Open the window. Is it cold?
2.1.2|אֵיפֹה? אֵיפֹה?|Where? Where?|בַּחוּץ, לְיַד הַחַלּוֹן!|Outside, by the window!
2.2.0|אֲנִי לֹא יוֹדַעַת מָה לִלְבֹּשׁ|I don’t know what to wear|קַר, אָז קְחִי מְעִיל. מָה עוֹד?|It is cold, so take a coat. What else?
2.2.1|מָה כְּדַאי לִלְבֹּשׁ?|What should I wear?|חַם הַיּוֹם. מָה אַתָּה אוֹהֵב?|It is hot today. What do you like?
2.2.2|אֵיךְ הוּא נִרְאֶה?|How does it look?|נֶהֱדָר! הוּא חָדָשׁ?|Wonderful! Is it new?
2.3.0|אֲנִי עָסוּק עַכְשָׁו|I am busy now|רַק עֶשֶׂר דַּקּוֹת! אַתָּה רוֹצֶה?|Only ten minutes! Do you want to?
2.3.1|קַר מִדַּי בַּחוּץ|It is too cold outside|אָז מָה נַעֲשֶׂה בַּבַּיִת?|So what will we do at home?
2.3.2|אַתְּ שׁוֹמַעַת אוֹתִי?|Do you hear me?|כֵּן! זֶה יָפֶה, מָה זֶה?|Yes! It is beautiful, what is it?
2.4.0|סַבְתָּא, הִגַּעְנוּ!|Grandmother, we are here!|בְּרוּכִים הַבָּאִים! שַׁבָּת שָׁלוֹם!|Welcome! Shabbat shalom!
2.4.1|אֲנִי שָׂם אוֹתָן עַכְשָׁו|I am putting them now|תּוֹדָה! אָז הַכֹּל עַל הַשֻּׁלְחָן?|Thank you! So is everything on the table?
2.4.2|קָשֶׁה לִבְחֹר!|It is hard to choose!|נָכוֹן, אֲבָל רַק אֶחָד!|True, but only one!
3.0.0|מְאֻחָר, אֲנִי אוֹהֵב לִישֹׁן!|Late, I love to sleep!|גַּם אֲנִי! אֲבָל בְּאֵיזוֹ שָׁעָה?|Me too! But at what time?
3.0.1|לִפְנֵי אַבָּא!|Before Father!|כָּל הַכָּבוֹד! בְּאֵיזוֹ שָׁעָה?|Well done! At what time?
3.0.2|זֶה תָּלוּי בַּיּוֹם|It depends on the day|וּבְדֶרֶךְ כְּלָל, מָה אַתְּ עוֹשָׂה?|And usually, what do you do?
3.1.0|סְלִיחָה, אֵין לִי שָׁעוֹן|Sorry, I have no watch|יֵשׁ שָׁעוֹן עַל הַקִּיר, שָׁם|There is a clock on the wall, there
3.1.1|אֲנִי חוֹשֵׁב שֶׁבְּקָרוֹב|I think soon|בְּאֵיזוֹ שָׁעָה בְּדִיּוּק?|At what time exactly?
3.1.2|אֲבָל אֲנִי לֹא עָיֵף!|But I am not tired!|מָחָר יֵשׁ בֵּית סֵפֶר. לְמִטָּה!|Tomorrow there is school. To bed!
3.2.0|אַתָּה חָדָשׁ בַּשְּׁכוּנָה?|Are you new in the neighborhood?|כֵּן! אָז אֵיךְ מַגִּיעִים לְבֵית הַכְּנֶסֶת?|Yes! So how do I get to the synagogue?
3.2.1|יֵשׁ פֹּה שְׁנַיִם|There are two here|אֲנִי מְחַפֵּשׂ אֶת הַגָּדוֹל|I am looking for the big one
3.2.2|קָרוֹב לְבֵית הַסֵּפֶר|Close to the school|לְיַד מָה בְּדִיּוּק?|Next to what exactly?
3.3.0|יֵשׁ לִי הַרְבֵּה חֲבֵרִים|I have many friends|וּמִי הַיֶּלֶד שָׁם?|And who is the boy there?
3.3.1|אֲנַחְנוּ בְּאוֹתָהּ כִּתָּה|We are in the same class|יָפֶה! וּמָה הַשֵּׁם שֶׁלּוֹ?|Nice! And what is his name?
3.3.2|רַק קְצָת, אָמַרְנוּ שָׁלוֹם|Only a little, we said hello|וְהִיא נֶחְמָדָה?|And is she nice?
3.4.0|אֲנִי רַק מִסְתַּכֶּלֶת|I am only looking|בְּבַקָּשָׁה! אַתְּ צְרִיכָה עֶזְרָה?|Please do! Do you need help?
3.4.1|אִמָּא כָּתְבָה לִי רְשִׁימָה|Mother wrote me a list|יֹפִי! מָה כָּתוּב שָׁם?|Great! What is written there?
3.4.2|בִּשְׁבִיל מָה, אִמָּא?|What for, Mother?|בִּשְׁבִיל סָלָט. אָז כַּמָּה?|For a salad. So how many?
4.0.0|זֶה תָּלוּי בְּמֶזֶג הָאֲוִיר|It depends on the weather|וּבְיוֹם חַם, מָה אַתָּה אוֹהֵב?|And on a hot day, what do you like?
4.0.1|אִמָּא שֶׁלִּי מְבַשֶּׁלֶת|My mother cooks|וְאַתָּה? גַּם אַתָּה יוֹדֵעַ?|And you? Do you know how too?
4.0.2|אֲנִי פָּחוֹת אוֹהֶבֶת לִקְרֹא|I don’t like reading so much|אוּלַי אֶמְצָא לָךְ סֵפֶר! מָה מְעַנְיֵן אוֹתָךְ?|Maybe I’ll find you a book! What interests you?
4.1.0|לָמָּה אַתְּ שׁוֹאֶלֶת?|Why do you ask?|כִּי אֲנִי רוֹצָה לָבוֹא! לְאָן?|Because I want to come! Where to?
4.1.1|אַתָּה מְחַפֵּשׂ לֶחֶם אוֹ עוּגָה?|Are you looking for bread or cake?|גַּם וְגַם! יֵשׁ מַאֲפִיָּה קְרוֹבָה?|Both! Is there a bakery nearby?
4.1.2|יֵשׁ לִי סִדּוּרִים|I have errands|אֵיזֶה סִדּוּרִים?|What errands?
4.2.0|כַּמָּה זֶה עוֹלֶה?|How much does it cost?|זֶה תָּלוּי. לְאָן אַתָּה נוֹסֵעַ?|It depends. Where are you going?
4.2.1|אֲנִי נוֹסֵעַ לְסַבָּא|I am going to Grandfather|יָפֶה! וְאֵיפֹה אַתָּה יוֹרֵד?|Nice! And where do you get off?
4.2.2|אוּלַי תָּבוֹאִי אַתְּ אֵלַי?|Maybe you’ll come to me?|בַּפַּעַם הַבָּאָה! הַיּוֹם אַתְּ בָּאָה. אֵיךְ?|Next time! Today you are coming. How?
4.3.0|אֲנִי לֹא מַרְגִּישׁ טוֹב|I don’t feel well|מָה כּוֹאֵב לְךָ?|What hurts you?
4.3.1|כְּבָר כַּמָּה יָמִים|For a few days now|מֵאֵיזֶה יוֹם בְּדִיּוּק?|Since which day exactly?
4.3.2|עֲדַיִן לֹא כָּל כָּךְ טוֹב|Still not so good|אֲבָל יוֹתֵר טוֹב מֵאֶתְמוֹל?|But better than yesterday?
4.4.0|אֲנִי חוֹשֶׁבֶת שֶׁכֵּן|I think so|אַתְּ בְּטוּחָה? זֹאת שְׁאֵלָה קָשָׁה|Are you sure? It is a hard question
4.4.1|הַכֶּלֶב אָכַל אוֹתָם!|The dog ate them!|בֶּאֱמֶת? אֵיפֹה הֵם, אֲרִי?|Really? Where are they, Ari?
4.4.2|אֵיזֶה מִבְחָן?|Which test?|הַמִּבְחָן בְּחֶשְׁבּוֹן! לָמַדְתְּ?|The math test! Did you study?
5.0.0|הָיָה לִי יוֹם אָרֹךְ|I had a long day|סַפֵּר לִי, מָה עָשִׂיתָ?|Tell me, what did you do?
5.0.1|הַיּוֹם הָיָה יוֹם קַל|Today was an easy day|יֹפִי! אָז מָה לְמַדְתֶּם?|Great! So what did you learn?
5.0.2|חִפַּשְׂתְּ אוֹתִי?|Were you looking for me?|כֵּן! אֵיפֹה הָיִית?|Yes! Where were you?
5.1.0|נַחֲשִׁי!|Guess!|לַיָּם? לַצָּפוֹן? נוּ, לְאָן?|To the sea? To the north? Well, where?
5.1.1|לֹא נִשְׁאַרְנוּ בַּבַּיִת!|We didn’t stay at home!|יֹפִי! אָז לְאָן נְסַעְתֶּם?|Great! So where did you go?
5.1.2|הַמַּפָּה בְּעִבְרִית?|Is the map in Hebrew?|כֵּן. מִי יָכוֹל לִקְרֹא אוֹתָהּ?|Yes. Who can read it?
5.2.0|אַתָּה לֹא תַּאֲמִין!|You won’t believe it!|נוּ, סַפֵּר! מָה קָרָה?|Well, tell me! What happened?
5.2.1|סַבָּא, סִפּוּר אָרֹךְ?|Grandfather, a long story?|סִפּוּר קָצָר. אַתָּה רוֹצֶה?|A short story. Do you want it?
5.2.2|הַכֹּל בְּסֵדֶר|Everything is fine|אַתְּ בְּטוּחָה? מָה קָרָה?|Are you sure? What happened?
5.3.0|הַטֶּלֶפוֹן שֶׁלִּי הָיָה סָגוּר|My phone was off|כָּתַבְתִּי לָךְ עַל הַמְּסִבָּה. רָאִית?|I wrote to you about the party. Did you see?
5.3.1|אֵיזוֹ הוֹדָעָה?|Which message?|הוֹדָעָה עַל הַמִּשְׂחָק. לֹא קִבַּלְתָּ?|A message about the game. Didn’t you get it?
5.3.2|אֲנִי כּוֹתֶבֶת עַכְשָׁו|I am writing now|יֹפִי! כְּבָר סִיַּמְתְּ?|Great! Did you finish already?
5.4.0|אֶפְשָׁר תַּפְרִיט בְּבַקָּשָׁה?|A menu, please?|הִנֵּה. מָה תִּרְצֶה לְהַזְמִין?|Here you are. What would you like to order?
5.4.1|מָה אַתָּה מַמְלִיץ?|What do you recommend?|הָעוֹף שֶׁלָּנוּ מְצֻיָּן!|Our chicken is excellent!
5.4.2|הָעוֹף טָעִים מְאוֹד|The chicken is very tasty|תּוֹדָה! וְהַמָּרָק?|Thank you! And the soup?
6.0.0|סְלִיחָה, מִי מְדַבֵּר?|Excuse me, who is speaking?|זֹאת אִמָּא שֶׁל אֲרִי. וּמִי אַתָּה?|This is Ari’s mother. And who are you?
6.0.1|מִי מְדַבֵּר, בְּבַקָּשָׁה?|Who is speaking, please?|מֹשֶׁה, חָבֵר שֶׁל אַבָּא. הוּא בַּבַּיִת?|Moshe, a friend of your father. Is he home?
6.0.2|לָמָּה, מָה תִּכְנַנְתְּ?|Why, what did you plan?|לִלְמֹד יַחַד. אַתְּ יְכוֹלָה מָחָר?|To study together. Can you tomorrow?
6.1.0|בְּעוֹד חָמֵשׁ דַּקּוֹת?|In five minutes?|בְּסֵדֶר. וְאָז תַּעַזְרִי לִי?|All right. And then will you help me?
6.1.1|הָרִצְפָּה נְקִיָּה, נָכוֹן?|The floor is clean, right?|מְאוֹד! מִי עָשָׂה אֶת זֶה?|Very! Who did it?
6.1.2|יֵשׁ הַרְבֵּה כְּבִיסָה?|Is there a lot of laundry?|לֹא, רַק סַל אֶחָד. תּוּכְלִי?|No, only one basket. Can you?
6.2.0|לָמָּה לֹא בָּאתָ?|Why didn’t you come?|הָיִיתִי אֵצֶל סַבָּא. מִי נִצַּח?|I was at Grandfather’s. Who won?
6.2.1|סְלִיחָה, הַמְּאַמֵּן|Sorry, Coach|אֲנִי לֹא כּוֹעֵס, רַק דּוֹאֵג. מָה קָרָה?|I’m not angry, just worried. What happened?
6.2.2|לֹא אָכַלְתִּי הַרְבֵּה|I didn’t eat much|אֲבָל רַצְתָּ כָּל כָּךְ מַהֵר! מָה אָכַלְתָּ?|But you ran so fast! What did you eat?
6.3.0|אֵיזֶה מָקוֹם יָפֶה!|What a beautiful place!|נָכוֹן! אֲבָל יֵשׁ פֹּה כְּלָלִים|True! But there are rules here
6.3.1|אֲנִי רוֹאֶה רַק עָנָן|I see only a cloud|חַכֵּה רֶגַע… וְעַכְשָׁו, מָה אַתָּה רוֹאֶה?|Wait a moment… and now, what do you see?
6.3.2|אֲנִי רוֹצֶה לִרְאוֹת דָּגִים|I want to see fish|אֶפְשָׁר מִפֹּה. לֹא קָרוֹב יוֹתֵר|You can from here. No closer
6.4.0|בְּמָקוֹם רָחוֹק מִכָּאן|In a place far from here|רָחוֹק? בְּאֵיזוֹ אֶרֶץ?|Far? In which country?
6.4.1|תְּנַחֵשׁ! שָׁם מְדַבְּרִים צָרְפָתִית|Guess! They speak French there|אֲנִי יוֹדֵעַ! אָז אֵיפֹה?|I know! So where?
6.4.2|כָּל שַׁבָּת הָיְתָה חֲגִיגָה|Every Shabbat was a celebration|אֵיזֶה יֹפִי! וּמָה עֲשִׂיתֶם בַּלַּיְלָה?|How lovely! And what did you do at night?
7.0.0|עֲדַיִן לֹא הֶחְלַטְנוּ|We haven’t decided yet|וְאֵיפֹה הָיִית רוֹצָה לִהְיוֹת?|And where would you like to be?
7.0.1|קֹדֶם כֹּל אֲנִי אָנוּחַ!|First of all I will rest!|מַגִּיעַ לְךָ! וְאַחַר כָּךְ?|You deserve it! And after that?
7.0.2|מַזָּל טוֹב! אֵיזוֹ שִׂמְחָה|Mazal tov! What joy|תּוֹדָה! אָז תָּבוֹאִי?|Thank you! So will you come?
7.1.0|הוּא עוֹבֵד לְאַט מְאוֹד|It works very slowly|וְזֶה הַכֹּל? אַתָּה נִרְאֶה לָחוּץ|And that’s all? You look stressed
7.1.1|נִסִּיתָ לְכַבּוֹת אוֹתוֹ?|Did you try turning it off?|כֵּן, וְהוּא עֲדַיִן אִטִּי|Yes, and it is still slow
7.1.2|אֲנִי אַדְפִּיס בִּשְׁבִילְךָ, אַבָּא|I will print for you, Father|תּוֹדָה, אֲבָל אֲנִי רוֹצֶה לִלְמֹד|Thank you, but I want to learn
7.2.0|אֲנִי רַק מִסְתַּכֵּל, תּוֹדָה|I’m only looking, thank you|בְּבַקָּשָׁה. אַתָּה מְחַפֵּשׂ מַשֶּׁהוּ מְיֻחָד?|Please do. Are you looking for something special?
7.2.1|אֲנִי לֹא בָּטוּחַ|I am not sure|מָה הַמִּדָּה שֶׁל הַנַּעַל הַזֹּאת?|What is the size of this shoe?
7.2.2|כַּמָּה הוּא עוֹלֶה?|How much does it cost?|אַרְבַּע מֵאוֹת שֶׁקֶל! זֶה הַרְבֵּה|Four hundred shekels! That’s a lot
7.3.0|לֹא, הַכֹּל בְּסֵדֶר|No, everything is fine|אַתָּה שָׁקֵט מְאוֹד. אַתָּה בָּטוּחַ?|You are very quiet. Are you sure?
7.3.1|הָיִיתִי עָסוּק|I was busy|כָּל הַיּוֹם? אוּלַי עָשִׂיתִי מַשֶּׁהוּ?|All day? Maybe I did something?
7.3.2|הוּא הִתְחִיל!|He started it!|וּמָה הוּא עָשָׂה?|And what did he do?
7.4.0|אֲנִי צְרִיכָה לִשְׁאֹל אֶת אִמָּא|I need to ask Mother|כְּבָר דִּבַּרְתִּי אִתָּהּ, הִיא מַסְכִּימָה!|I already spoke with her, she agrees!
7.4.1|מָתַי הִיא?|When is it?|בְּשַׁבָּת הַבָּאָה! תָּבוֹא?|Next Shabbat! Will you come?
7.4.2|תּוֹדָה, זֶה נֶחְמָד מְאוֹד!|Thank you, that’s very nice!|אָז אַתֶּם בָּאִים?|So are you coming?
8.0.0|בָּזֶה אֲנִי מַסְכִּים אִתְּךָ|I agree with you on that|בֶּאֱמֶת? אֲפִלּוּ בְּחֶשְׁבּוֹן?|Really? Even in math?
8.0.1|וְגַם הַפְסָקוֹת אֲרֻכּוֹת!|And long recesses too!|אָז אַתָּה בְּעַד! אוֹ שֶׁיֵּשׁ לְךָ שְׁאֵלָה?|So you are in favor! Or do you have a question?
8.0.2|זֹאת שְׁאֵלָה שֶׁל טַעַם|It’s a matter of taste|וּמָה הַטַּעַם שֶׁלָּךְ?|And what is your taste?
8.1.0|סוֹף סוֹף! אֲנִי עֲיֵפָה|Finally! I am tired|נָנוּחַ רֶגַע. יֵשׁ לָךְ שְׁאֵלוֹת?|We’ll rest a moment. Do you have questions?
8.1.1|הַתּוּרְקִים, נָכוֹן?|The Turks, right?|נָכוֹן! וּמִי הָיָה הַסֻּלְטָן?|Right! And who was the sultan?
8.1.2|אֲנִי קְצָת רָעֵב|I am a little hungry|אָז הַשּׁוּק קֹדֶם? כְּבָר כִּמְעַט מִנְחָה|So the market first? It’s almost Minchah
8.2.0|עֲדַיִן יֵשׁ לִי זְמַן!|I still have time!|נָכוֹן, אֲבָל עַל מָה אַתָּה חוֹלֵם?|True, but what do you dream about?
8.2.1|כָּמוֹךָ, סַבָּא!|Like you, Grandfather!|אֵיזֶה כָּבוֹד! וּבְאֵיזֶה מִקְצוֹעַ?|What an honor! And in which profession?
8.2.2|לָמָּה, אַתְּ רוֹצָה לִהְיוֹת אָחוֹת?|Why, do you want to be a nurse?|אוּלַי! זֶה קָשֶׁה?|Maybe! Is it hard?
8.3.0|עֲדַיִן לֹא סָפַרְתִּי|I haven’t counted yet|בּוֹא נִסְפֹּר! כַּמָּה יֵשׁ?|Let’s count! How much is there?
8.3.1|אֲנִי אֶחְשֹׁב עַל זֶה|I will think about it|טוֹב מְאוֹד. יֵשׁ לְךָ כְּבָר רַעְיוֹן?|Very good. Do you already have an idea?
8.3.2|בִּשְׁבִיל מָה אַתָּה צָרִיךְ?|What do you need it for?|לְכַרְטִיס לָאוֹטוֹבּוּס. תּוּכַל?|For a bus ticket. Can you?
8.4.0|הַכְּלָלִים טוֹבִים בְּעֵינַי|The rules are good in my eyes|כֻּלָּם? אֲפִלּוּ בַּהַפְסָקָה?|All of them? Even at recess?
8.4.1|קָשֶׁה לִבְחֹר רַק אֶחָד|It’s hard to choose just one|נָכוֹן. וּבְלִי מָה אִי אֶפְשָׁר?|True. And what can’t we do without?
8.4.2|אֶתְמוֹל הָיָה הַתּוֹר שֶׁל דָּנִי|Yesterday was Danny’s turn|אָז מִי הַיּוֹם?|So who is it today?
9.0.0|לֹא הָיָה לִי זְמַן|I didn’t have time|אֲבָל שָׁמַעְתָּ עַל הַגַּן, לֹא?|But you heard about the park, no?
9.0.1|הַרְבֵּה פִּרְסוֹמוֹת…|A lot of advertisements…|תָּמִיד! אֲבָל קָרָה מַשֶּׁהוּ בָּאָרֶץ?|Always! But did anything happen in the country?
9.0.2|קָרָאתָ אוֹתוֹ?|Have you read it?|רַק אֶת הַהַתְחָלָה. סַפֵּר לַקּוֹרְאִים!|Only the beginning. Tell the readers!
9.1.0|הַרְבֵּה אֲנָשִׁים מְדַבְּרִים עַל זֶה|Many people talk about it|נָכוֹן, אֲבָל מָה אֲנַחְנוּ יְכוֹלוֹת לַעֲשׂוֹת?|True, but what can we do?
9.1.1|לִשְׁתּוֹת פָּחוֹת?|Drink less?|לֹא! לִשְׁתּוֹת זֶה חָשׁוּב. אֲבָל בַּבַּיִת?|No! Drinking is important. But at home?
9.1.2|נַחֵשׁ!|Guess!|בִּשְׁבִיל מַיִם? לֹא… אָז לָמָּה?|For water? No… so why?
9.2.0|גַּם אֲנִי הָיִיתִי בְּלַחַץ|I was under pressure too|וּמָה עָזַר לְךָ?|And what helped you?
9.2.1|יֵשׁ לִי הַרְבֵּה עֲבוֹדָה|I have a lot of work|וּמָתַי הָלַכְתָּ לִישֹׁן?|And when did you go to sleep?
9.2.2|גַּם אֲנִי לֹא תָּמִיד נִרְגַּעַת|I don’t always calm down either|אֲבָל אַתְּ נִרְאֵית שְׁקֵטָה! מָה הַסּוֹד?|But you look calm! What is the secret?
9.3.0|עַל אָדָם מְיֻחָד מְאוֹד|About a very special person|מְסַקְרֵן! מִי זֶה?|Intriguing! Who is it?
9.3.1|עֲדַיִן לֹא סִיַּמְתִּי|I haven’t finished yet|אֵין דָּבָר. עַל מִי אַתָּה כּוֹתֵב?|No matter. Who are you writing about?
9.3.2|יֵשׁ הַמְצָאוֹת רַבּוֹת|There are many inventions|נָכוֹן, אֲבָל בְּחַר אַחַת!|True, but choose one!
9.4.0|בּוֹא נָכִין יַחַד!|Let’s make it together!|בְּשִׂמְחָה! בְּמָה מַתְחִילִים?|Gladly! What do we start with?
9.4.1|רָחַצְתָּ יָדַיִם?|Did you wash your hands?|כֵּן! עַכְשָׁו מָה עוֹשִׂים?|Yes! Now what do we do?
9.4.2|כַּמָּה מַיִם שַׂמְתְּ?|How much water did you put?|אוּלַי יוֹתֵר מִדַּי. מָה לַעֲשׂוֹת?|Maybe too much. What should I do?
10.0.0|רֶגַע, הֵם בַּתִּיק|One moment, they are in the bag|אֵין בְּעָיָה, קְחִי אֶת הַזְּמַן|No problem, take your time
10.0.1|אֶפְשָׁר לְהַעֲלוֹת תִּיק לַמָּטוֹס?|May we take a bag onto the plane?|כֵּן, תִּיק קָטָן. וְכַמָּה מִזְוָדוֹת?|Yes, a small bag. And how many suitcases?
10.0.2|אֲנִי שָׂמֵחַ לִהְיוֹת פֹּה!|I am happy to be here!|גַּם אֲנִי! הַדֶּרֶךְ הָיְתָה קָשָׁה?|Me too! Was the way hard?
10.1.0|סְלִיחָה, הִתְקַשַּׁרְתִּי בְּטָעוּת|Sorry, I called by mistake|יֵשׁ לִי דִּירָה עִם מִרְפֶּסֶת! זֶה מְעַנְיֵן אוֹתְךָ?|I have an apartment with a balcony! Does that interest you?
10.1.1|מֵאֵיפֹה שָׁמַעְתָּ עָלֶיהָ?|Where did you hear about it?|מֵחָבֵר. אֶפְשָׁר עוֹד לִרְאוֹת אוֹתָהּ?|From a friend. Can I still see it?
10.1.2|מָה הַהֶבְדֵּל בֵּינֵיהֶם?|What is the difference between them?|אֶחָד גָּדוֹל לְיַד הָרְחוֹב, וְאֶחָד קָטָן|One is big, by the street, and one is small
10.2.0|חֲבֵרָה סִפְּרָה לִי עֲלֵיכֶם|A friend told me about you|יָפֶה! וּמָה חָשׁוּב לָךְ בָּזֶה?|Nice! And what is important to you in it?
10.2.1|בּוֹא לִרְאוֹת בְּעַצְמְךָ!|Come and see for yourself!|אָבוֹא! אֲבָל סַפֵּר לִי קְצָת|I’ll come! But tell me a little
10.2.2|בַּהַתְחָלָה הָיָה קְצָת שָׁקֵט|At first it was a little quiet|וְאַחַר כָּךְ? עַל מָה דִּבַּרְתֶּן?|And then? What did you talk about?
10.3.0|הִגַּעְתִּי לַמָּקוֹם הַנָּכוֹן?|Did I reach the right place?|כֵּן, לְגַבֵּי מָה אַתָּה מִתְקַשֵּׁר?|Yes, what are you calling about?
10.3.1|זֹאת הַפַּעַם הַשְּׁנִיָּה שֶׁאֲנִי פּוֹנָה|This is the second time I’m contacting you|סְלִיחָה עַל הָעִכּוּב. מָה הַנּוֹשֵׂא?|Sorry for the delay. What is the subject?
10.3.2|לְמִי אַתָּה כּוֹתֵב?|Who are you writing to?|לַעִירִיָּה. אָז מָה כּוֹתְבִים קֹדֶם?|To the city hall. So what do you write first?
10.4.0|אֵיזֶה חֲלוֹם!|What a dream!|נָכוֹן! אָז מָה תִּקְנֶה קֹדֶם?|True! So what will you buy first?
10.4.1|טוֹב לִי בַּבַּיִת שֶׁלִּי|I’m happy in my own home|בָּרוּר! אֲבָל רַק בַּדִּמְיוֹן, אֵיפֹה?|Of course! But just in imagination, where?
10.4.2|לָמָּה נִזְכַּרְתְּ בָּזֶה עַכְשָׁו?|Why did you remember that now?|שָׁמַעְתִּי כִּנּוֹר וְחָשַׁבְתִּי עָלַיִךְ. אַתְּ מִתְגַּעְגַּעַת?|I heard a violin and thought of you. Do you miss it?
11.0.0|אֲפִלּוּ בַּהַפְסָקָה?|Even at recess?|בַּהַפְסָקָה אֶפְשָׁר. אֲבָל בַּשִּׁעוּר לֹא|At recess it’s possible. But not in class
11.0.1|יֵשׁ לִי שְׁתֵּי טְעָנוֹת|I have two claims|תַּתְחִיל בַּחֲשׁוּבָה מִבֵּינֵיהֶן|Start with the important one
11.0.2|אֲנַחְנוּ לֹא חַיָּבוֹת לְהַסְכִּים|We don’t have to agree|נָכוֹן, אֲבָל מַשֶּׁהוּ חָסֵר לִי|True, but something is missing for me
11.1.0|עֲדַיִן לֹא סִיַּמְתִּי אוֹתוֹ|I haven’t finished it yet|וּמָה דַּעְתֵּךְ עַד עַכְשָׁו?|And what do you think so far?
11.1.1|לָמָּה, אַתָּה רוֹצֶה אוֹתוֹ?|Why, do you want it?|כֵּן, אֲבָל אֵין לַחַץ. כַּמָּה נִשְׁאַר?|Yes, but no pressure. How much is left?
11.1.2|מָה אַתְּ מַמְלִיצָה?|What do you recommend?|זֶה תָּלוּי: מֶתַח, הִיסְטוֹרְיָה, שִׁירָה?|It depends: suspense, history, poetry?
11.2.0|אַל תִּשְׁאַל!|Don’t ask!|אוֹי… עַד כְּדֵי כָּךְ?|Oh… that bad?
11.2.1|לָמָּה לֹא בָּאתָ?|Why didn’t you come?|הָיִיתִי חוֹלֶה. נוּ, אֵיךְ הָיָה?|I was sick. So, how was it?
11.2.2|מָה הָיְתָה הַבְּעָיָה?|What was the problem?|הַגַּלְגַּל הָאֲחוֹרִי. עַכְשָׁו הֵם נוֹסְעִים!|The back wheel. Now it rides!
11.3.0|מָה תִּרְצֶה לָדַעַת?|What would you like to know?|בֶּן כַּמָּה אַתָּה, וְאֵיפֹה עָבַדְתָּ?|How old are you, and where have you worked?
11.3.1|אֲנִי קְצָת מִתְרַגֵּשׁ|I’m a little nervous|זֶה טִבְעִי. אֵיךְ חָבֵר הָיָה מְתָאֵר אוֹתְךָ?|That’s natural. How would a friend describe you?
11.3.2|זֶה אוֹמֵר שֶׁהִתְקַבַּלְתִּי?|Does that mean I was accepted?|כִּמְעַט! קֹדֶם אֲנִי בּוֹדֶקֶת תַּאֲרִיכִים|Almost! First I’m checking dates
11.4.0|שֶׁצָּרִיךְ סַבְלָנוּת!|That you need patience!|גַּם זֶה נָכוֹן! וּמָה עַל הַצֶּמַח?|That’s true too! And what about the plant?
11.4.1|הַשֻּׁלְחָן יִהְיֶה רָטֹב!|The table will be wet!|נָכוֹן! וְלָמָּה הוּא יִהְיֶה רָטֹב?|True! And why will it be wet?
11.4.2|לֹא נוֹרָא, כָּכָה לוֹמְדִים|Never mind, that’s how we learn|נָכוֹן. אֲבָל אֵיפֹה טָעִינוּ?|True. But where did we go wrong?
12.0.0|לֹא, אֶפְשָׁר בְּלִי תּוֹר?|No, is it possible without an appointment?|אֶפְשָׁר, יֵשׁ מָקוֹם. אַתָּה בָּא לִפְתֹּחַ חֶשְׁבּוֹן?|It is, there’s room. Have you come to open an account?
12.0.1|חִכִּיתִי פֹּה חֲצִי שָׁעָה|I waited here half an hour|אֲנִי מִתְנַצֵּל, יֵשׁ עֹמֶס. מָה הַבְּעָיָה?|I apologize, it’s busy. What is the problem?
12.0.2|אֵילוּ מִסְמָכִים צָרִיךְ?|Which documents are needed?|תְּעוּדַת זֶהוּת וְאִשּׁוּר לִמּוּדִים|An identity card and proof of studies
12.1.0|עֲדַיִן קָשֶׁה לִי לְדַמְיֵן|It’s still hard for me to imagine|בֶּאֱמֶת? חָשַׁבְתִּי שֶׁכְּבָר נִרְשַׁמְתְּ|Really? I thought you already registered
12.1.1|אֲנִי מִתְגַּעְגֵּעַ הַבַּיְתָה|I miss home|גַּם אֲנַחְנוּ מִתְגַּעְגְּעִים! אֲבָל טוֹב לְךָ שָׁם?|We miss you too! But is it good for you there?
12.1.2|כָּל יוֹם אֲנִי מְשַׁנָּה אֶת דַּעְתִּי|Every day I change my mind|מֻכָּר לִי! בֵּין מָה לְמָה?|I know the feeling! Between what and what?
12.2.0|הַמַּאֲמָר הָיָה קָשֶׁה לִי|The article was hard for me|נָכוֹן, הוּא לֹא פָּשׁוּט. מָה כֵּן הֵבַנְתָּ?|True, it isn’t simple. What did you understand?
12.2.1|אֲנִי לֹא בְּטוּחָה שֶׁהֵבַנְתִּי|I’m not sure I understood|נַסִּי בַּמִּלִּים שֶׁלָּךְ|Try in your own words
12.2.2|לֹא הָיִיתָ בַּהַרְצָאָה?|Weren’t you at the lecture?|הִגַּעְתִּי בְּאִחוּר. מָה הִפְסַדְתִּי?|I came late. What did I miss?
12.3.0|אוּלַי תִּנְאֲמִי בִּמְקוֹמִי?|Maybe you’ll speak in my place?|מָה פִּתְאוֹם! הִתְכּוֹנַנְתְּ כָּל הַשָּׁבוּעַ|No way! You prepared all week
12.3.1|אֵיזֶה נְאוּם?|Which speech?|יוֹסִי! הַנְּאוּם שֶׁל מָחָר!|Yossi! Tomorrow’s speech!
12.3.2|רָאוּ עָלַי?|Could people see it on me?|בִּכְלָל לֹא! אָז כֵּן פָּחַדְתָּ?|Not at all! So you were afraid?
12.4.0|אֲנִי זוֹכֵר אֶת הַמּוֹרֶה|I remember the teacher|גַּם אֲנִי! וּמָה הָיְתָה הַמִּלָּה?|Me too! And what was the word?
12.4.1|יֵשׁ לִי עוֹד הַרְבֵּה לִלְמֹד|I still have a lot to learn|כֻּלָּנוּ! אֲבָל הִשְׁתַּפַּרְתָּ מְאוֹד. אֵיךְ?|We all do! But you improved a lot. How?
12.4.2|אֲנִי עֲדַיִן טוֹעָה הַרְבֵּה|I still make many mistakes|כֻּלָּם טוֹעִים! אֲנִי גֵּאָה בָּךְ|Everyone makes mistakes! I am proud of you
13.0.0|עֲדַיִן לֹא הֶחְלַטְתִּי סוֹפִית|I haven’t finally decided yet|וּמָה הֲכִי מְעַנְיֵן אוֹתְךָ בֵּינְתַיִם?|And what interests you most in the meantime?
13.0.1|הַמּוֹעֵד כְּבָר עָבַר|The date has already passed|אֲנִי יוֹדֵעַ, וְיֵשׁ לִי סִבָּה טוֹבָה|I know, and I have a good reason
13.0.2|אַל תִּשְׁאֲלִי, אֲנִי בָּאֶמְצַע|Don’t ask, I’m in the middle|אָז רַק בְּמִשְׁפָּט אֶחָד: מָה הַנּוֹשֵׂא?|So just in one sentence: what is the topic?
13.1.0|זְכוּתְךָ לַחְשֹׁב אַחֶרֶת|It’s your right to think otherwise|תּוֹדָה, אֲבָל אֲנִי רוֹצֶה לְשַׁכְנֵעַ אוֹתְךָ|Thank you, but I want to convince you
13.1.1|דַּוְקָא שִׁכְנַע אוֹתִי|Actually it convinced me|תִּקְרָא שׁוּב: כַּמָּה הוֹכָחוֹת יֵשׁ?|Read again: how many proofs are there?
13.1.2|הִיא בְּרוּרָה מֵאֵלֶיהָ|It is self-evident|לֹא לְכָל קוֹרֵא. מָה תָּבִיאִי?|Not to every reader. What will you bring?
13.2.0|בַּהַתְחָלָה לֹא הָיְתָה לִי|At first I didn’t have one|וְאַחֲרֵי שֶׁקָּרָאתָ? מָה שִׁעַרְתָּ?|And after you read? What did you assume?
13.2.1|זֶה לָקַח הַרְבֵּה זְמַן|It took a lot of time|אֲנִי מְתָאֵר לְעַצְמִי. וּבְאֵיזוֹ שִׁיטָה?|I can imagine. And by what method?
13.2.2|אוּלַי טָעִינוּ בַּחִשּׁוּב?|Maybe we made a mistake in the calculation?|בָּדַקְתִּי פַּעֲמַיִם. מָה עַכְשָׁו?|I checked twice. What now?
13.3.0|זֶה מִסְמָךְ אָרֹךְ מְאוֹד|It’s a very long document|וּבְקִצּוּר, מָה הַשִּׁנּוּי הַגָּדוֹל?|And in short, what is the big change?
13.3.1|קָרָאתָ אֶת כָּל הַסְּעִיפִים?|Did you read all the clauses?|כֵּן, וְלֹא מָצָאתִי דֶּרֶךְ לָצֵאת|Yes, and I didn’t find a way out
13.3.2|אֲנִי לֹא כַּלְכְּלָן!|I’m not an economist!|גַּם אֲנִי לֹא, אֲבָל מָה דַּעְתְּךָ?|Me neither, but what do you think?
13.4.0|אוּלַי אֵין רַק מַשְׁמָעוּת אַחַת|Maybe there isn’t only one meaning|יָפֶה! אֵיזוֹ מַשְׁמָעוּת אַתָּה רוֹאֶה?|Nice! Which meaning do you see?
13.4.1|אֲנִי תָּמִיד מִתְבַּלְבֵּל בֵּינֵיהֶם|I always confuse them|חַפֵּשׂ אֶת הַמִּלָּה כְּמוֹ. מָה הִיא עוֹשָׂה?|Look for the word “like.” What does it do?
13.4.2|הוּא הִשְׁאִיר אוֹתִי עִם שְׁאֵלוֹת|It left me with questions|גַּם אוֹתִי! הִיא סָלְחָה לָהּ אוֹ לֹא?|Me too! Did she forgive her or not?`.split("\n").map((line) => { const [id, ...parts] = line.split("|"); return [id, parts]; }));

const womenInTalks = ["נוֹעָה", "מִרְיָם", "רִבְקָה", "חַנָּה", "שָׂרָה", "רוּת", "אִמָּא", "סַבְתָּא", "הַמּוֹרָה", "הַפְּקִידָה", "הַפָּקִידָה", "הַמַּדְרִיכָה", "הַסַּפְרָנִית", "הַמּוֹכֶרֶת", "הַמֶּלְצָרִית", "הָרַכֶּזֶת", "הַמְּנַהֶלֶת", "הַשְּׁכֵנָה", "דִּינָה", "לֵאָה", "אֶסְתֵּר", "תָּמָר", "הַמַּרְצָה", "הַמְּרַאֲיֶנֶת", "הַמּוֹקְדָנִית", "הָאִשָּׁה", "אִמָּא שֶׁל אֲרִי"];
const isWoman = (name) => womenInTalks.includes(name);
// Answers that fit anywhere, each with what the other person says: to a question, and to something that is not a question.
function anyAnswer([them, you], said) {
  const she = isWoman(you), other = isWoman(them), again = [`בֶּטַח: ${said.he}`, `Sure: ${said.en}`];
  const toQuestion = [
    ["שְׁאֵלָה טוֹבָה!", "Good question!", "תּוֹדָה! אָז מָה הַתְּשׁוּבָה?", "Thank you! So what is the answer?"],
    ["אֶפְשָׁר עוֹד פַּעַם, לְאַט?", "Once more, slowly?", ...again],
    [she ? "רֶגַע, אֲנִי חוֹשֶׁבֶת" : "רֶגַע, אֲנִי חוֹשֵׁב", "One moment, I am thinking", "אֵין בְּעָיָה, יֵשׁ לָנוּ זְמַן", "No problem, we have time"],
    [other ? "לָמָּה אַתְּ שׁוֹאֶלֶת?" : "לָמָּה אַתָּה שׁוֹאֵל?", "Why do you ask?", "כִּי זֶה מְעַנְיֵן אוֹתִי!", "Because it interests me!"]
  ];
  const toOther = [
    ["בֶּאֱמֶת?", "Really?", "כֵּן, בֶּאֱמֶת!", "Yes, really!"],
    ["לֹא שָׁמַעְתִּי, אֶפְשָׁר עוֹד פַּעַם?", "I didn’t hear, once more?", ...again],
    [other ? "רֶגַע, תְּנִי לִי לַחְשֹׁב" : "רֶגַע, תֵּן לִי לַחְשֹׁב", "Wait, let me think", other ? "בְּבַקָּשָׁה, אֲנִי מַקְשִׁיבָה" : "בְּבַקָּשָׁה, אֲנִי מַקְשִׁיב", "Please do, I am listening"]
  ];
  return shuffled(said.he.includes("?") ? toQuestion : toOther)[0];
}
// What people say to an answer that seems to be about something else. They go along with what was said, as people do: to “maybe another day,”
// that another day is fine, and to “my stomach hurts,” feel better. When nothing fits, maybe it is a hint. Then they come back to the matter.
function toSurprise([them, you], grade, said) {
  const she = isWoman(you), other = isWoman(them), about = (words) => new RegExp(`\\b(${words})`, "i").test(said);
  const you_ = (her, him) => (she ? her : him), I = (her, him) => (other ? her : him);
  const answers = [
    [/\?$/.test(said), `${I("אֲנִי לֹא יוֹדַעַת", "אֲנִי לֹא יוֹדֵעַ")}. ${you_("וּמָה הַתְּשׁוּבָה שֶׁלָּךְ?", "וּמָה הַתְּשׁוּבָה שֶׁלְּךָ?")}`, "I don’t know. And what is your answer?"],
    [about("another day|other day|tomorrow|next (week|time|shabb?at|year)|later|meet|vacation|sunday|monday|tuesday|wednesday|thursday"), "אֵין בְּעָיָה, גַּם מָחָר טוֹב! אֲבָל בֵּינְתַיִם?", "No problem, tomorrow is good too! But meanwhile?"],
    [about("sick|hurts?|fever|cough|medicine|doctor|throat|headache|cold\\b.*nose"), you_("אוֹי, תַּרְגִּישִׁי טוֹב! אַתְּ יְכוֹלָה לְדַבֵּר?", "אוֹי, תַּרְגִּישׁ טוֹב! אַתָּה יָכוֹל לְדַבֵּר?"), "Oh, feel better! Can you talk?"],
    [about("danger|careful|not allowed|forbidden|afraid|scar|worr|lost|sad|angry|cry"), "לֹא, אֲנִי בְּסֵדֶר, הַכֹּל טוֹב! וּמָה בֶּאֱמֶת?", "No, I’m fine, I’m doing OK! And what is it really?"],
    [about("thank"), "בְּבַקָּשָׁה! אֲבָל עַל מָה?", "You’re welcome! But for what?"],
    [about("good (morning|evening|night)|hello|goodbye|shalom"), you_("שָׁלוֹם גַּם לָךְ! נוּ, מָה אַתְּ אוֹמֶרֶת?", "שָׁלוֹם גַּם לְךָ! נוּ, מָה אַתָּה אוֹמֵר?"), "Hello to you too! Well, what do you say?"],
    [about("shekel|money|price|cost|expensive|cheap|sale|ticket|buy|bought"), I("אֲנִי לֹא מוֹכֶרֶת כְּלוּם! נַחְזֹר לָעִנְיָן?", "אֲנִי לֹא מוֹכֵר כְּלוּם! נַחְזֹר לָעִנְיָן?"), "I’m not selling anything! Shall we get back to the matter?"],
    [about("eat|ate|bread|cake|soup|salad|apple|challah|tasty|hungry|cheese|eggs?|chicken|pizza|cook|bak(e|ing)|drink|lemon|coffee|tea\\b"), I("עַכְשָׁו אֲנִי רְעֵבָה! אֲבָל קֹדֶם תַּעֲנֶה לִי", "עַכְשָׁו אֲנִי רָעֵב! אֲבָל קֹדֶם תַּעֲנֶה לִי").replace("תַּעֲנֶה", you_("תַּעֲנִי", "תַּעֲנֶה")), "Now I’m hungry! But first answer me"],
    [about("rain|snow|sun\\b|wind|hot\\b|weather|cloud|umbrella|coat"), "נָכוֹן, אֵיזֶה מֶזֶג אֲוִיר! וּמָה עִם הַשְּׁאֵלָה?", "True, what weather! And what about the question?"],
    [about("dog|cat|bird|fish|horse|animal|rabbit|turtle"), I("אֲנִי אוֹהֶבֶת חַיּוֹת! אֲבָל דִּבַּרְנוּ עַל מַשֶּׁהוּ אַחֵר", "אֲנִי אוֹהֵב חַיּוֹת! אֲבָל דִּבַּרְנוּ עַל מַשֶּׁהוּ אַחֵר"), "I love animals! But we were talking about something else"],
    [about("grandfather|grandmother|mother|father|brother|sister|uncle|neighbor"), you_("דְּרִישַׁת שָׁלוֹם לַמִּשְׁפָּחָה! וּמָה אִתָּךְ?", "דְּרִישַׁת שָׁלוֹם לַמִּשְׁפָּחָה! וּמָה אִתְּךָ?"), "Regards to the family! And what about you?"],
    [about("book|read|lesson|test|homework|class|school|teacher|study|learn"), you_("אַתְּ חוֹשֶׁבֶת עַל הַלִּמּוּדִים! בּוֹאִי נַחְזֹר לָעִנְיָן", "אַתָּה חוֹשֵׁב עַל הַלִּמּוּדִים! בּוֹא נַחְזֹר לָעִנְיָן"), "You’re thinking about school! Let’s get back to the matter"],
    [about("yes|sure|of course|gladly|right\\b|excellent"), you_("אֲנִי שְׂמֵחָה! אֲבָל כֵּן מָה?", "אֲנִי שָׂמֵחַ! אֲבָל כֵּן מָה?").replace(/אֲנִי שְׂמֵחָה|אֲנִי שָׂמֵחַ/, I("אֲנִי שְׂמֵחָה", "אֲנִי שָׂמֵחַ")), "I’m glad! But yes to what?"],
    [about("no,|not |never"), "לֹא? וְלָמָּה לֹא?", "No? And why not?"]
  ];
  const fits = answers.find(([test]) => test);
  if (fits) return fits.slice(1);
  return shuffled(grade < 3 ? [
    [I("מָה? אֲנִי לֹא מְבִינָה", "מָה? אֲנִי לֹא מֵבִין"), "What? I don’t understand"],
    ["זֶה מַצְחִיק! וּבֶאֱמֶת?", "That’s funny! And really?"]
  ] : [
    [you_("זֶה מָשָׁל? לְמָה אַתְּ מִתְכַּוֶּנֶת?", "זֶה מָשָׁל? לְמָה אַתָּה מִתְכַּוֵּן?"), "Is that a mashal (a parable)? What do you mean?"],
    [you_("אַתְּ רוֹמֶזֶת לִי מַשֶּׁהוּ?", "אַתָּה רוֹמֵז לִי מַשֶּׁהוּ?"), "Are you hinting something to me?"],
    [you_("תְּשׁוּבָה מְעַנְיֶנֶת! תַּסְבִּירִי לִי", "תְּשׁוּבָה מְעַנְיֶנֶת! תַּסְבִּיר לִי"), "An interesting answer! Explain it to me"],
    [you_("הִפְתַּעַתְּ אוֹתִי! מָה זֶה אוֹמֵר?", "הִפְתַּעְתָּ אוֹתִי! מָה זֶה אוֹמֵר?"), "You surprised me! What does that mean?"]
  ])[0];
}

/* Questions */
// Every reply of a conversation, in order. Free answers and replies to put in order take turns. A reply that is too short or too long to put in
// order is a free one too, so choosing an answer is never wrong.
function talkQuestions(people, talk, id, grade, pool) {
  const log = []; // what was really said, which all the questions of this conversation share
  let lead = [], turn = 0;
  return talk.flatMap((line) => {
    if (line.who === "A") { lead.push(line); return []; }
    const chat = { people, log, lead, line };
    const said = lead[lead.length - 1];
    lead = [];
    turn += 1;
    const sorts = inOrder(line) && typeOn("order");
    if (!said || (sorts && (turn % 2 === 0 || !typeOn("reply")))) return [replyQuestion(chat, pool)];
    const main = [line.he, line.en], [he, en, ...back] = (turn === 1 && otherAnswers.get(id)) || anyAnswer(people, said);
    const odd = unlike(pool, main, 6).filter((item) => item[0] !== he && !talk.some((other) => other.he === item[0])).slice(0, 2);
    const picks = [{ said: main }, { said: [he, en], back }, ...odd.map((item) => ({ said: item, back: toSurprise(people, grade, item[1]), odd: true }))];
    return [{ correct: 0, free: true, cue: "Your choice. There is no wrong answer.", prompt: `What do you answer ${people[0]}?`, term: "", options: picks.map((pick) => pick.said[0]), letters: true, small: true, picks, chat, follow: inOrder(line) ? replyQuestion({ people, log, lead: [], line }, pool) : null, note: "" }];
  });
}
const inOrder = (line) => { const words = tokensOf(line.he).length; return words >= 2 && words <= 9; };
function replyQuestion(chat, pool) {
  const line = [chat.line.he, chat.line.en], order = inOrder(chat.line);
  const made = order ? sentenceTypes.order(line, pool) : { options: [line, ...unlike(pool, line, 3)].map((item) => item[0]), letters: true, small: true };
  return { correct: 0, ...made, cue: order ? "Put your answer in order" : "Choose your answer", prompt: `Tell ${chat.people[0]}: “${line[1]}”`, term: "", chat, note: `${sentenceNote(line)}<br>Now say it out loud!` };
}
// Called when a question of a conversation is answered: what was said goes into the conversation. After a detour comes the reply of the plan.
function sayInTalk(question) {
  const { chat } = question, [them] = chat.people;
  chat.before ||= [...chat.log, ...chat.lead];
  const pick = question.free ? question.picks[selectedAnswer] : { said: [freeOrder(question) ? game.built.map((i) => question.tiles[i]).join(" ") : chat.line.he, chat.line.en] };
  const spoken = (who, [he, en]) => ({ who, he, en });
  // A reply of one word has nothing to put in order. The learner’s person says it, and the conversation goes on.
  chat.said = [spoken("B", pick.said), ...(pick.back ? [spoken("A", pick.back)] : []), ...(pick.back && !question.follow ? [spoken("B", [chat.line.he, chat.line.en])] : [])];
  if (question.free) {
    question.correct = selectedAnswer;
    question.praise = pick.odd ? "What a surprising answer! " : pick.back ? "That works too! " : "Good answer! ";
    question.note = pick.back ? `See what ${them} says to that. Now the conversation comes back.` : sentenceNote(pick.said);
  }
  if (chat.done) return;
  chat.done = true;
  chat.log.push(...chat.lead, ...chat.said);
  if (pick.back && question.follow) { lesson.push(question.follow); queue.splice(1, 0, lesson.length - 1); }
}

/* Drawing */
// The whole conversation up to the question, and the place of the learner's own line, which is filled in when it is answered. On a phone
// the lines before the last one are in Hebrew only, and a tap shows the English and says the line.
function talkSoFar(chat) {
  const { people } = chat;
  chat.before ||= [...chat.log, ...chat.lead];
  const bubble = ({ who, he, en }, past) => `<li class="${who === "B" ? "mine" : ""} ${past ? "past" : ""}"><button class="talk-line" data-talk-line="${escapeText(he)}"><small>${people[who === "B" ? 1 : 0]}${who === "B" ? " (you)" : ""}</small><b lang="he" dir="rtl">${he}</b><span>${en}</span></button>${sayButton(he)}</li>`;
  const now = answered ? chat.said : [], last = chat.before.length - 1;
  return `<ol class="talk chat fit-box">${chat.before.map((line, i) => bubble(line, answered || i < last)).join("")}${now.map((line) => bubble(line, false)).join("")}${answered ? "" : `<li class="mine waiting"><small>${people[1]} (you)</small><span aria-label="Your answer goes here">…</span></li>`}</ol>`;
}

/* ---------- The Conversations page: the whole bank (modern-talk-bank.js) and the conversations of the lessons ---------- */
const talkBands = [["Easy", 3], ["Middle", 6], ["Hard", 14]]; // the name, and the last level of it
const bandOf = (level) => talkBands.findIndex(([, last]) => level <= last);
const LESSON_TALKS = "lessons", TALKS_IN_ALL = 1008;
let talkBank = null; // scripts: { id, topic, level, title, talks: [{ id, people, talk }] }
let talkAt = { band: -1, topic: "", now: null };
function loadTalks(then) {
  if (talkBank) { then(); return; }
  const script = document.createElement("script");
  script.src = `modern-talk-bank.js?v=${APP_VERSION}`;
  script.onload = () => { talkBank ||= readTalks(); then(); };
  script.onerror = () => showToast("The conversations did not load. Check the internet connection and try again.");
  document.head.append(script);
}
function readTalks() {
  const scripts = talkBankText.split(/^#/m).filter(Boolean).map((block, s) => {
    const [head, ...lines] = block.trim().split("\n"), [topic, level, title] = head.split("|");
    const body = lines.filter((line) => line[0] !== "*");
    const talks = lines.filter((line) => line[0] === "*").map((line, v) => {
      const words = line.slice(1).split("|");
      const [people, ...said] = body.map((item) => [item[0], item.slice(2).replace(/\{(\d+)\}/g, (_, i) => words[i]).split("|")]);
      const id = `b${s}.${v}`, line_ = (who) => said.find((item) => item[0] === who)[1];
      otherAnswers.set(id, [...line_("O"), ...line_("R")]);
      return { id, people: people[1], talk: said.filter(([who]) => who === "A" || who === "B").map(([who, [he, en]]) => ({ who, he, en })) };
    });
    return { id: `b${s}`, topic, level: Number(level), title, talks };
  });
  modernCourses.forEach((course, g) => course.units.forEach((unit, n) => scripts.push({ id: `${g}.${n}`, topic: LESSON_TALKS, level: g + 1, title: unit.title, talks: unit.talks.map(({ people, talk }, k) => ({ id: `${g}.${n}.${k}`, people, talk })) })));
  return scripts;
}
const talkHeard = (id) => state.talksDone.includes(id);
const talkScripts = (topic = "") => talkBank.filter((script) => bandOf(script.level) === talkAt.band && (!topic || script.topic === topic));
// The next conversation: a script that did not come up lately and still has something new in it, and the next conversation of that script.
function nextTalk(topic) {
  const scripts = talkScripts(topic), fresh = scripts.filter((script) => script.talks.some(({ id }) => !talkHeard(id)));
  const from = fresh.length ? fresh : scripts, turns = state.linesSeen.talks || [];
  const script = shuffled(from).sort((a, b) => turns.indexOf(a.id) - turns.indexOf(b.id))[0];
  state.linesSeen = { ...state.linesSeen, talks: [...turns.filter((id) => id !== script.id), script.id] };
  const talks = script.talks.filter(({ id }) => !talkHeard(id));
  return { script, talk: shuffled(talks.length ? talks : script.talks)[0] };
}
const talkCourse = {
  id: "talks", modern: true, title: "Conversations", icon: "💬", units: [], get gradeIndex() { return modernCurrent(); },
  levels: [{ get title() { return talkAt.now?.script.title || ""; } }],
  makeLesson() {
    talkAt.now = nextTalk(talkAt.topic);
    const { script, talk } = talkAt.now, asked = new Set();
    const pool = talkBank.filter((other) => Math.abs(other.level - script.level) < 2).flatMap((other) => other.talks.slice(0, 2).flatMap((item) => item.talk.map(({ he, en }) => [he, en])));
    return talkRound(talk, talk.id, script.level - 1, pool, ([he]) => { const plain = plainHebrew(he); return !asked.has(plain) && asked.add(plain); });
  }
};
function finishTalk() { const { id } = talkAt.now.talk; if (!talkHeard(id)) state.talksDone = [...state.talksDone, id]; }
// On the map page.
function talksCard() { return `<button class="simple-card college-card talks-card" data-talks="open"><span aria-hidden="true">💬</span><span><strong>Conversations</strong><small>${TALKS_IN_ALL.toLocaleString("en-US")} to choose from${state.talksDone.length ? ` · ${state.talksDone.length} done` : ", on every subject"}</small></span><b lang="he" dir="rtl">שִׂיחוֹת</b></button>`; }
function renderTalks() {
  document.getElementById("app-view").className = "view-wrap talks-view";
  const head = (body) => `<section class="talks-head"><div><p class="eyebrow">CONVERSATIONS · שִׂיחוֹת</p><h1>What shall we talk about?</h1></div><button class="guide-button" data-view="home">Map</button></section>${body}`;
  if (!talkBank) { loadTalks(() => { if (activeView === "talks" && !activeCourse) render(); }); return head("<p>Opening…</p>"); }
  if (talkAt.band < 0) talkAt.band = bandOf(modernCurrent() + 1);
  const card = (topic, picture, name, he) => {
    const ids = talkScripts(topic).flatMap(({ talks }) => talks.map(({ id }) => id)), heard = ids.filter(talkHeard).length;
    return ids.length ? `<button class="tanach-card talk-card ${heard === ids.length ? "done" : ""}" data-talk-topic="${topic}"><i aria-hidden="true">${picture}</i><strong>${name}</strong><em lang="he" dir="rtl">${he}</em><span>${heard ? `${heard} of ${ids.length} done${heard === ids.length ? " ✓" : ""}` : `${ids.length} conversations`}</span></button>` : "";
  };
  return head(`<div class="talk-bands" role="group" aria-label="How hard">${talkBands.map(([name], i) => `<button class="teacher-button ${i === talkAt.band ? "selected" : ""}" data-talk-band="${i}" aria-pressed="${i === talkAt.band}">${name}</button>`).join("")}</div>
    <div class="tanach-cards"><button class="tanach-card mix talk-any" data-talk-topic=""><strong>🎲 Surprise me</strong><span>A conversation about anything</span></button>${talkTopics.map(([picture, name, he], i) => card(String(i), picture, name, he)).join("")}${card(LESSON_TALKS, "🗺️", "From the lessons", "מֵהַשִּׁעוּרִים")}</div>`);
}
function handleTalksClick(target) {
  const { talks, talkTopic, talkBand } = target.dataset;
  if (talks === "open") { activeCourse = null; setActiveView("talks"); window.scrollTo(0, 0); return true; }
  if (talkBand !== undefined) { talkAt.band = Number(talkBand); render(); document.querySelector(`[data-talk-band="${talkBand}"]`).focus({ preventScroll: true }); return true; }
  if (talkTopic !== undefined) { talkAt.topic = talkTopic; startLesson("talks", 0); window.scrollTo(0, 0); return true; }
  return false;
}
