// The Navi word bank: 8,000 different words, by sefer and perek, in the order of naviParts in tanach.js.
// Each word is Hebrew|meaning|sefer.perek.pasuk|kind (a: a verb, n: a noun, p: a name, o: anything else). A word is written as it
// looks on its own, and is listed in only one place, though it may come up in many.
// Each phrase is the words|which one is left out|the meaning of each word|sefer.perek.pasuk.
// Text, grammar and word meanings: Translators Amalgamated Hebrew OT, STEPBible.org, based on work at Tyndale House, Cambridge
// (https://STEPBible.github.io/STEPBible-Data), CC BY 4.0. Changes: the word meanings were joined into natural English, names were put
// into Hebrew, and words were chosen for students. The meanings are short study glosses and should be checked by a teacher.
const naviBank = [
`כֵּן|so|Jos.1.17|o
הַדָּבָר|the word|Jos.1.13|n
מֹשֶׁה|Moshe|Jos.1.1|p
אַמָּה|cubit|Jos.3.4|n
אָבִי|my father|Jos.2.12|n
שֵׁם|the name of|Jos.5.9|n
וַיַּחֲנוּ|and they encamped|Jos.4.19|a
בְּעֵבֶר|on the other side of|Jos.1.14|n
וַיַּעֲשׂוּ|and they did|Jos.4.8|a
אֵלַיִךְ|to you|Jos.2.3|o
שְׁתֵּים|two|Jos.4.3|o
עִמָּכֶם|with you|Jos.2.12|o
בְּנֵיכֶם|your children|Jos.4.6|n
הָרִאשׁוֹן|first|Jos.4.19|o
דַּעַת|to know|Jos.4.24|o
עִבְרוּ|pass over|Jos.4.5|a
גִּבּוֹרֵי|the mighty of|Jos.1.14|n
בַּמַּחֲנֶה|in the camp|Jos.5.8|n
אָנָה|where?|Jos.2.5|o
מִמָּחֳרָת|from next day|Jos.5.12|n
בְּקִרְבְּכֶם|in your midst|Jos.3.5|n
מֵתוּ|they had died|Jos.5.4|a
נְתַתִּיו|I have given it|Jos.1.3|a
בְּעוֹד|in yet|Jos.1.11|o
מִזְרַח|the rising of|Jos.1.15|n
וַעֲשִׂיתֶם|and you will do|Jos.2.12|a
לַעֲבֹר|to pass over|Jos.3.14|o
דָּמוֹ|his blood|Jos.2.19|n
הַשָּׁמֶשׁ|the sun|Jos.1.4|n
הוֹבִישׁ|he dried up|Jos.2.10|a
מֵעֲלֵיכֶם|from on you|Jos.5.9|o
הָעֵץ|the tree|Jos.2.6|n
עַמֵּי|the peoples of|Jos.4.24|n
שִׁלְשׁוֹם|three days ago|Jos.4.18|n
הָרֹדְפִים|the pursuers|Jos.2.7|o
תַּמּוּ|they had finished|Jos.3.17|a
טֶרֶם|not yet|Jos.2.8|o
וְשִׁמְעוּ|and hear|Jos.3.9|a
נֹשְׂאִים|carrying|Jos.3.3|o
יוּמָת|he will be put to death|Jos.1.18|a
זָבַת|flowing of|Jos.5.6|o
נְקִיִּם|free|Jos.2.17|o
בְּצֵאתָם|when they went out|Jos.5.4|o
בִּירִיחוֹ|at Yericho|Jos.5.13|p
מַהֵר|quickly|Jos.2.5|o
וּנְתַתֶּם|and you will give|Jos.2.12|a
וַיִּסְעוּ|and they set out|Jos.3.1|a
לְבֵיתֵךְ|to your house|Jos.2.3|n
וְשַׁבְתֶּם|and you will return|Jos.1.15|a
וּשְׁמָהּ|and her name|Jos.2.1|n
לַעֲבוֹר|to pass over|Jos.4.1|o
נִכְרְתוּ|they were cut off|Jos.4.7|a
צֻרִים|flint|Jos.5.2|n
נָמֹגוּ|they have melted away|Jos.2.9|a
יֵדְעוּן|they will know|Jos.3.7|a
אָבִיךְ|your father|Jos.2.18|n
כָּכֶם|like you|Jos.1.15|o
רַגְלֶךָ|your foot|Jos.5.15|n
חָסֶד|loyalty|Jos.2.12|n
לְמִסְפַּר|to the number of|Jos.4.5|n
בַּחַלּוֹן|in the window|Jos.2.18|n
וַיִּמַּס|and it melted|Jos.2.11|a
בֶּחָרָבָה|on the dry ground|Jos.3.17|n
גְּדוֹתָיו|its banks|Jos.3.15|n
נֵד|a heap|Jos.3.13|n
וְהַשַּׁעַר|and the gate|Jos.2.7|n
בֵּינֵיכֶם|between you|Jos.3.4|o
לְבָבָם|their heart|Jos.5.1|n
רִדְפוּ|pursue|Jos.2.5|a
בְּעֶצֶם|on the substance of|Jos.5.11|n
תֵּחָת|you be dismayed|Jos.1.9|a
מְרַגְּלִים|spies|Jos.2.1|o
כִּתְמוֹל|as yesterday|Jos.4.18|n
וּכְבוֹא|and just as came|Jos.3.15|o
דְּבָרֵנוּ|our business|Jos.2.14|n
הַיֹּצְאִים|which came out|Jos.5.5|o
בְּעָבְרוֹ|when it passed on|Jos.4.7|o
חַרְבוֹת|the knives of|Jos.5.2|n
וְצַוּוּ|and command|Jos.1.11|a
לַאֲחֵיכֶם|to your brothers|Jos.1.15|n
מִשָּׁבֶט|from a tribe|Jos.4.2|n
יִשְׁאָלוּן|they will ask|Jos.4.6|a
הִשְׁבַּעְתָּנוּ|you made swear us|Jos.2.17|a
וֶאֱמָץ|and be bold|Jos.1.6|a
מִשְּׁבֻעָתֵךְ|from your oath|Jos.2.17|n
הַמַּעְבְּרוֹת|the fords|Jos.2.7|n
כְּדִבְרֵיכֶם|according to your words|Jos.2.21|n
בְּצֵאתְכֶם|when you came out|Jos.2.10|o
נְשֵׁיכֶם|your wives|Jos.1.14|n
כְּאַלְפַּיִם|about two thousand|Jos.3.4|o
צַוֵּה|command|Jos.4.16|a
וְהַיַּרְדֵּן|and the Yarden|Jos.3.15|p
לַשָּׁבֶט|to the tribe|Jos.3.12|n
לְבָבֵנוּ|our heart|Jos.2.11|n
הִשָּׁבְעוּ|swear|Jos.2.12|a
וְאָז|and then|Jos.1.8|o
מִמָּוֶת|from death|Jos.2.13|n
הַגָּגָה|to the roof|Jos.2.6|n
נִפְלָאוֹת|wonders|Jos.3.5|o
וּמִקְנֵיכֶם|and your livestock|Jos.1.14|n`,
`וְאֶת|and|Jos.6.2|o
הָעִיר|the city|Jos.6.3|n
בְּתוֹךְ|in among|Jos.8.9|n
עַם|the people of|Jos.8.1|n
לַעֲשׂוֹת|to do|Jos.9.25|o
בָּאֵשׁ|with fire|Jos.6.24|n
וַיִּתֵּן|and he gave|Jos.10.30|a
וַיָּשָׁב|and he returned|Jos.10.15|a
לָבוֹא|to go|Jos.10.13|o
עָשָׂר|ten|Jos.8.25|o
הָעֵצִים|the trees|Jos.10.26|n
צִוִּיתִי|I commanded|Jos.7.11|a
אֶחָת|one|Jos.6.3|o
חֶבְרוֹן|Chevron|Jos.10.3|p
וַיָּנֻסוּ|and they fled|Jos.7.4|a
בְּיָדֶךָ|in your hand|Jos.9.25|n
נֹשְׂאֵי|bearers of|Jos.8.33|o
קְחוּ|take|Jos.9.11|a
עֹמְדִים|standing|Jos.8.33|o
שָׁמַעְנוּ|we have heard|Jos.9.9|a
וְאַחֲרָיו|and after it|Jos.10.14|o
הַתּוֹרָה|the law|Jos.8.34|n
בַּלַּיְלָה|in the night|Jos.8.9|n
בָּרִאשֹׁנָה|at the first|Jos.8.5|o
נִלְחָם|fighting|Jos.10.14|a
חֶשְׁבּוֹן|Cheshbon|Jos.9.10|p
לַעֲלוֹת|to go up|Jos.8.3|o
שְׁקָלִים|shekels|Jos.7.21|n
וַיַּעֲנוּ|and they answered|Jos.9.24|a
וּבְכֹל|and in all|Jos.9.1|n
וַיִּקְרַע|and he tore|Jos.7.6|a
נֹפֵל|falling|Jos.7.10|o
וָאֵרֶא|and I saw|Jos.7.21|a
קְהַל|the assembly of|Jos.8.35|n
וַיַּכּוּם|and they struck them down|Jos.7.5|a
הַחֵרֶם|the devoted thing|Jos.6.18|n
וּמִזֶּה|and from this|Jos.8.33|o
וְכָזֹאת|and like this|Jos.7.20|o
וַיִּירְאוּ|and they were afraid|Jos.10.2|a
רְחוֹקָה|distant|Jos.9.6|o
מַלְכֵיהֶם|their kings|Jos.10.40|n
וְהִנָּם|and they there|Jos.7.21|o
וּלְמַלְכָּהּ|and to its king|Jos.8.2|n
מֵאֲשֶׁר|more than whom|Jos.10.11|o
וְעָלוּ|and they will go up|Jos.6.5|a
חָי|alive|Jos.8.23|o
בְּסֵפֶר|in the book of|Jos.8.31|n
עֹרֶף|a neck|Jos.7.8|n
וְכַאֲשֶׁר|and just as|Jos.10.39|o
הַכָּתוּב|written|Jos.8.34|o
הָעִירָה|to the city|Jos.6.20|n
לָקוּם|to stand|Jos.7.12|o
הַשּׁוֹפָר|the trumpet|Jos.6.5|n
הַנְּשִׂיאִים|the leaders|Jos.9.18|n
חֵרֶם|devoted thing|Jos.7.13|n
מִמְּקוֹמוֹ|from its place|Jos.8.19|n
וּמָאתַיִם|and two hundred|Jos.7.21|o
שִׁמְרוּ|keep|Jos.6.18|a
נִקְבְּצוּ|they have gathered together|Jos.10.6|a
עֶצֶם|the substance of|Jos.10.27|n
תְּכַחֵד|you hide|Jos.7.19|a
וְהַנָּשִׁים|and the women|Jos.8.35|n
וַיָּשִׂמוּ|and they put|Jos.10.27|a
בָּאֲבָנִים|with stones|Jos.7.25|n
כְּתוּבָה|written|Jos.10.13|o
מַעֲלֵה|the ascent of|Jos.10.10|n
מֵחֲרוֹן|from the burning of|Jos.7.26|n
וַיִּשְׁלָחֵם|and he sent them out|Jos.8.3|a
כִּרְתוּ|make|Jos.9.6|a
שׁוֹפְרוֹת|the trumpets of|Jos.6.4|n
חֶצְיוֹ|half of it|Jos.8.33|n
נְבָלָה|disgraceful folly|Jos.7.15|n
לְפָנֵינוּ|before us|Jos.8.6|n
אִתָּהּ|with her|Jos.6.17|o
וַיַּכּוּהָ|and they struck it|Jos.10.35|a
שָׂרְפוּ|they burned|Jos.6.24|a
וּבַרְזֶל|and iron|Jos.6.19|n
כֻּלְּכֶם|all of you|Jos.8.4|n
הַשְּׁבִיעִית|seventh|Jos.6.16|o
וַיַּכֶּהָ|and he struck it|Jos.10.28|a
וַיִּלְכְּדוּהָ|and they captured it|Jos.8.19|a
לִירִיחוֹ|to Yericho|Jos.8.2|p
תֻּמָּם|they were finished|Jos.8.24|o
לַגְּבָרִים|to the men|Jos.7.14|n
וְהֶחָלוּץ|and the armed|Jos.6.7|o
וְשֹׁאֲבֵי|and drawers of|Jos.9.21|o
בַּכִּידוֹן|with the javelin|Jos.8.18|n
שָׁמְעוֹ|report of him|Jos.6.27|n
וַיָּקִימוּ|and they set up|Jos.7.26|a
כִּשְׁלֹשֶׁת|about three|Jos.7.3|o
כָּתַב|he had written|Jos.8.32|a
וְזִקְנֵי|and elders of|Jos.7.6|o
הִשְׁלִיךְ|he threw|Jos.10.11|a
אוֹצַר|the treasury of|Jos.6.19|n
בַּחֵרֶם|in the devoted thing|Jos.7.1|n
עֲלֵיהֶן|on them|Jos.8.31|o
וּבַיּוֹם|and on the day|Jos.6.4|n
לַעֲבָדֶיךָ|to your servants|Jos.9.24|n
וְקוּם|and arise|Jos.8.1|a
בַּתָּוֶךְ|in the middle|Jos.8.22|n
לִיהוֹשֻׁעַ|to Yehoshua|Jos.10.17|p
בְּקִרְבְּךָ|in your midst|Jos.7.13|n
קִרְבוּ|draw near|Jos.10.24|a
פִּתְחוּ|open|Jos.10.22|a
תֵּחָתּוּ|you be dismayed|Jos.10.25|a
הַמִּבְצָר|fortification|Jos.10.20|n
הַשַּׁחַר|the dawn|Jos.6.15|n
חוֹף|the coast of|Jos.9.1|n
בָּאנוּ|we have come|Jos.9.6|a
אֶתְּנֶנָּה|I will give it|Jos.8.18|a
כְּשָׁמְעֲכֶם|just as hear you|Jos.6.5|o
וְהוֹצִיאוּ|and bring out|Jos.6.22|a
וַיֹּצִיאוּ|and they brought out|Jos.6.23|a
הוֹצִיאוּ|they brought out|Jos.6.23|a
קֻם|stand up|Jos.7.10|a
הִכּוּם|they attacked them|Jos.9.18|a
וְשַׂמְתֶּם|and you will make|Jos.6.18|a
בְּרַגְלֵיהֶם|on their feet|Jos.9.5|n
לָאָרוֹן|of the holy ark|Jos.8.33|n
וְנַסְנוּ|and we will flee|Jos.8.5|a
מִקִּרְבְּכֶם|from your midst|Jos.7.12|n
וַיַּשְׁבַּע|and he administered an oath|Jos.6.26|a
יִלְכְּדֶנּוּ|he will take it|Jos.7.14|a
נוּכַל|we are able|Jos.9.19|a
וַיִּרְדְּפֵם|and he pursued them|Jos.10.10|a
יִקְרַב|it will draw near|Jos.7.14|a
וְתָקְעוּ|and they gave a blast|Jos.6.8|a
וּשְׁלַל|and the booty of|Jos.8.27|n
הִשְׁלִימָה|it has made peace|Jos.10.4|a
וַיָּלִינוּ|and they stayed|Jos.6.11|a
וַיָּלֶן|and he stayed|Jos.8.9|a
לְחֵרֶם|into a devoted thing|Jos.6.18|n
וַיָּרַע|and it shouted|Jos.6.20|a
וַיָּרִיעוּ|and they shouted|Jos.6.20|a
עֲשַׁן|the smoke of|Jos.8.20|n
הַמְרַגְּלִים|who had spied out|Jos.6.22|o
גָּנְבוּ|they have stolen|Jos.7.11|a
אַרְצֵנוּ|our land|Jos.9.11|n
וְעָרֵיהֶם|and their cities|Jos.9.17|n
וְיִשְׁמְעוּ|and they may hear|Jos.7.9|o
אַחֲרֵינוּ|after us|Jos.8.6|o
לְשִׁמְךָ|for your name|Jos.7.9|n
קוֹלְכֶם|your voice|Jos.6.10|n
כַּטּוֹב|according to the good|Jos.9.25|o
הַשָּׁמַיְמָה|to the heavens|Jos.8.20|n
חִזְקוּ|be strong|Jos.10.25|a
הַשֵּׁבֶט|the tribe|Jos.7.14|n
נָסִים|fleeing|Jos.8.6|o
בְּאָהֳלוֹ|in his tent|Jos.7.22|n
תִּקְרַב|it will draw near|Jos.7.14|a
דְּלָתֶיהָ|its gates|Jos.6.26|n
חֲמֹרוֹ|his donkey|Jos.7.24|n
מִירִיחוֹ|from Yericho|Jos.7.2|p
וְכַיָּשָׁר|and according to the right|Jos.9.25|o
קְרֹבִים|near|Jos.9.16|o
צַוְּארֵי|the necks of|Jos.10.24|n
אֲרוּרִים|cursed|Jos.9.23|o
הַשְּׁבוּעָה|the oath|Jos.9.20|n`,
`בְּנֵי|the people of|Jos.11.14|n
וַיִּשְׁלַח|and he sent|Jos.11.1|a
וַתֹּאמֶר|and she said|Jos.15.19|a
גְּבוּל|the border of|Jos.12.2|n
וּבְנֵי|and the people of|Jos.12.6|n
וְכֹל|and all|Jos.11.14|n
עֶשֶׂר|ten|Jos.15.57|n
וְיָצָא|and it goes out|Jos.15.3|a
לְפִי|to the mouth of|Jos.11.11|n
עַבְדּוֹ|his servant|Jos.11.15|n
בְּתוֹכָם|in midst of them|Jos.14.3|n
יְרִיחוֹ|Yericho|Jos.12.9|p
וְעָלָה|and it goes up|Jos.15.3|a
וְעָבַר|and it passes on|Jos.15.3|a
לְאִשָּׁה|to a wife|Jos.15.16|n
חֲלָלִים|slain|Jos.11.6|o
גִּבְעוֹן|Givon|Jos.11.19|p
בֶּחָרֶב|with the sword|Jos.11.10|n
חֲמֵשֶׁת|five|Jos.13.3|o
הַנֶּפֶשׁ|person|Jos.11.11|n
סִיחוֹן|Sichon|Jos.12.2|p
מִיָּם|from west|Jos.11.2|n
וְלִבְנֵי|and to the descendants of|Jos.17.2|n
נַחֲלָתָם|their inheritance|Jos.13.8|n
תֹּצְאֹתָיו|its extremities|Jos.15.7|n
אֲבִי|the father of|Jos.15.13|n
יָכְלוּ|they were able|Jos.15.63|a
הַיָּמָּה|to the sea|Jos.15.12|n
חָזָק|strong|Jos.14.11|o
עֹלֶה|going up|Jos.16.1|o
גּוֹרָל|a lot|Jos.17.14|n
וּבְנוֹתֶיהָ|and its daughters|Jos.17.11|n
לָכַד|he captured|Jos.11.12|a
עֵבֶר|the other side of|Jos.13.27|n
שִׁלֹה|Shiloh|Jos.16.6|p
הָרְגוּ|they killed|Jos.13.22|a
יִמָּצֵא|it will be found|Jos.17.16|a
וַיִּתְּנָהּ|and he gave it|Jos.11.23|a
וַיִּגְּשׁוּ|and they approached|Jos.14.6|a
וְנָסַב|and it turns|Jos.15.3|a
יַכֶּה|he will strike|Jos.15.16|a
הַמִּישֹׁר|the plain|Jos.13.9|n
הַשְּׁבָטִים|the tribes|Jos.13.7|n
וְסוּס|and horse|Jos.11.4|n
הַמַּטֶּה|the tribe|Jos.14.2|n
נוֹתַר|it was left|Jos.11.11|a
לְאֶפְרַיִם|to Efrayim|Jos.17.9|p
מִמִּזְרָח|from east|Jos.11.3|n
וְתָאַר|and it turns|Jos.15.9|a
וּמִכֹּל|and from all|Jos.11.21|n
וְאֶרֶץ|and the land of|Jos.17.6|n
אֲחֵי|the brothers of|Jos.17.4|n
הַמַּטּוֹת|the tribes|Jos.14.1|n
עֵמֶק|the valley of|Jos.15.8|n
עוֹג|Og|Jos.12.4|p
וּבְנֹתֶיהָ|and its daughters|Jos.15.45|n
הַפֹּנֶה|which faces|Jos.15.2|o
תֹּצְאוֹת|the extremities of|Jos.15.4|n
לַיַּרְדֵּן|of the Yarden|Jos.14.3|p
לְכָלֵב|to Kalev|Jos.14.13|p
עָתָּה|now|Jos.14.11|o
בְּנֹתָיו|his daughters|Jos.17.3|n
שְׁלוֹשָׁה|three|Jos.15.14|o
וַחֲצֵרֶיהָ|and its villages|Jos.15.45|n
מִיֶּתֶר|one of the remnant of|Jos.12.4|n
לִמְנַשֶּׁה|to Menashe|Jos.17.8|p
לַחֲצִי|to half of|Jos.13.29|n
שָׁקְטָה|it was at peace|Jos.11.23|a
נָחֲלוּ|they inherited|Jos.14.1|a
בְּבִקְעַת|in the valley of|Jos.11.17|n
אֲבוֹת|the fathers of|Jos.14.1|n
וַיְמִיתֵם|and he killed them|Jos.11.17|a
וְרָאשֵׁי|and the leaders of|Jos.14.1|n
לְשִׁבְטֵי|to the tribes of|Jos.12.7|n
וָרֶכֶב|and chariot|Jos.11.4|n
בָּזְזוּ|they plundered|Jos.11.14|a
וְעָרִים|and cities|Jos.14.12|n
בִּתִּי|my daughter|Jos.15.16|n
וְלַחֲצִי|and to half of|Jos.12.6|n
וְכֹחַ|and strength|Jos.17.17|n
נְסִיכֵי|the princes of|Jos.13.21|n
וְלָבוֹא|and to come|Jos.14.11|o
הָעֹלֶה|which goes up|Jos.12.7|o
וְאֶפְרָיִם|and Efrayim|Jos.14.4|p
מִלֵּאתָ|you filled|Jos.14.9|a
וְצָפוֹנָה|and north -ward|Jos.15.7|n
לַנַּחַל|to the wadi|Jos.17.9|n
מַרְכְּבֹתֵיהֶם|their chariots|Jos.11.6|n
לְתִשְׁעַת|to nine|Jos.13.7|o
תְּחִנָּה|favor|Jos.11.20|n
לְמַס|a slave gang of|Jos.16.10|n
בְּכוֹר|the firstborn of|Jos.17.1|n
וּמִיָּם|and from west|Jos.11.3|n
וָיָמָּה|and west -ward|Jos.15.46|n
וַיַּכְרֵת|and he cut off|Jos.11.21|a
לְיַרְדֵּן|of Yarden|Jos.13.32|p
וַיִּרְדְּפוּם|and they pursued them|Jos.11.8|a
חַלְלֵיהֶם|their slain|Jos.13.22|o
תֵּחָשֵׁב|it is reckoned|Jos.13.3|a
הַחֲרִימָם|to totally destroy them|Jos.11.20|o
נִחֲלוּ|they gave as a possession|Jos.14.1|a
בַּמִּישֹׁר|in the plain|Jos.13.17|n
בְּיִשָּׂשכָר|in Yissachar|Jos.17.11|p
הַזְּכָרִים|the males|Jos.17.2|o
תֵּימָן|south|Jos.15.1|n`,
`הַזֶּה|this|Jos.22.3|o
מֵעַל|from on|Jos.23.13|o
וַיָּבֹאוּ|and they came|Jos.18.9|a
גּוֹיִם|nations|Jos.23.9|n
צִוָּה|he had commanded|Jos.21.8|a
מִגְרָשֶׁהָ|its pasture lands|Jos.21.11|n
אוֹתָהּ|it|Jos.18.4|o
אֲחֵרִים|other|Jos.23.16|o
יָמָּה|west -ward|Jos.18.12|n
הַמַּחֲנֶה|the camp|Jos.18.9|n
אֲנַחְנוּ|we|Jos.24.18|o
מַטֵּה|the tribe of|Jos.18.11|n
פְּאַת|the side of|Jos.18.14|n
לְמִשְׁפְּחֹתָם|to their clans|Jos.18.11|n
וַיֵּשְׁבוּ|and they dwelt|Jos.19.47|a
אֹיְבֵיהֶם|their enemies|Jos.21.44|o
אֹתָהּ|it|Jos.18.5|o
נַפְתָּלִי|Naftali|Jos.19.32|p
וְחַצְרֵיהֶן|and their villages|Jos.18.24|n
וּמִמַּטֵּה|and from the tribe of|Jos.21.4|n
בָּהָר|in the hill country|Jos.18.12|n
מִזְרָחָה|east -ward|Jos.18.7|n
תּוֹרַת|the law of|Jos.23.6|n
נֶגֶב|south|Jos.18.19|n
נֶגְבָּה|to south|Jos.18.14|n
וְיָרַד|and it goes down|Jos.18.13|a
הַגּוֹרָל|the lot|Jos.19.1|n
חֵלֶק|a portion|Jos.18.7|n
בִּן|son of|Jos.19.49|n
הַשְּׁלִישִׁי|third|Jos.19.10|o
אֹהֶל|the tent of|Jos.18.1|n
כְּנַעַן|Kenaan|Jos.21.2|p
מִיָּדוֹ|from his hand|Jos.24.10|n
שִׁמְעוֹן|Shimon|Jos.19.1|p
עוֹלָה|a burnt offering|Jos.22.23|n
מִבְצָר|fortification|Jos.19.35|n
לִפְנֵיכֶם|before you|Jos.24.12|n
וַיַּשְׁלֵךְ|and he threw|Jos.18.10|a
מִמַּטֵּה|from the tribe of|Jos.20.8|n
תֵּדְעוּ|you will know|Jos.23.13|a
זְבוּלֻן|Zevulun|Jos.19.10|p
וָאֶתֵּן|and I gave|Jos.24.4|a
הָעֵדָה|the congregation|Jos.20.6|n
לַאֲבוֹתָם|to their ancestors|Jos.21.43|n
מִצְּפוֹן|from north|Jos.19.14|n
מִצְוַת|the commandment of|Jos.22.3|n
מִיָּמִים|from days|Jos.23.1|n
אָב|a father|Jos.22.14|n
וַעֲבַדְתֶּם|and you will serve|Jos.23.16|a
וַיִּבְנוּ|and they built|Jos.22.10|a
נַפְשְׁכֶם|your being|Jos.22.5|n
וּפְאַת|and the side of|Jos.18.15|n
וּפָגַע|and it touches|Jos.19.11|a
עֲדַת|the congregation of|Jos.18.1|n
סְבִיבוֹת|around|Jos.19.8|n
לַעֲבֹד|to serve|Jos.22.27|o
וּלְכוּ|and go|Jos.22.4|a
בְּקוֹלִי|to my voice|Jos.22.2|n
וָאֶשְׁלַח|and I sent|Jos.24.5|a
הָרֹצֵחַ|the killer|Jos.20.5|o
לְמִשְׁפְּחוֹתָם|to their clans|Jos.19.1|n
וַהֲבֵאתֶם|and you will bring|Jos.18.6|a
עֵדִים|witnesses|Jos.24.22|n
הוֹצֵאתִי|I brought out|Jos.24.5|a
וַיְבָרֶךְ|and he blessed|Jos.24.10|a
מִקְלַט|the refuge of|Jos.21.13|n
לִפְאַת|to the side of|Jos.18.14|n
וּבָאתֶם|and you will go|Jos.23.12|a
וְדִבֶּר|and he will speak|Jos.20.4|a
בַּגִּלְעָד|in Gilad|Jos.20.8|p
תֵּשַׁע|nine|Jos.21.16|o
וְעִבְדוּ|and serve|Jos.24.14|a
זַרְעוֹ|his offspring|Jos.24.3|n
הָרְבִיעִי|fourth|Jos.19.17|o
הַחֲמִישִׁי|fifth|Jos.19.24|o
אַלְפֵי|the families of|Jos.22.21|n
עָבְדוּ|they served|Jos.24.14|a
נַעֲבֹד|we will serve|Jos.24.15|a
מַכֵּה|strikes down|Jos.20.3|o
וּבֵינֵיכֶם|and between you|Jos.22.25|o
סוּר|to turn aside|Jos.23.6|o
הֵנִיחַ|he has given rest|Jos.22.4|a
חֲלָקִים|portions|Jos.18.5|n
אֲחֻזַּת|the possession of|Jos.21.41|n
וְעָרֵי|and the cities of|Jos.19.35|n
לְהַר|of the mountain of|Jos.24.30|n
וְלִשְׁמֹר|and to keep|Jos.22.5|o
מַעַל|unfaithfulness|Jos.22.20|n
וְשׁוּבוּ|and return|Jos.18.8|a
וּמִגְרְשֵׁיהֶן|and their pasture lands|Jos.21.2|n
גּוֹרָלָם|their lot|Jos.18.11|n
בַּגּוֹרָל|by the lot|Jos.21.4|n
וַנֹּאמֶר|and we said|Jos.22.26|a
יָבִיא|he will bring|Jos.23.15|a
לְשִׁבְעָה|into seven|Jos.18.9|o
אֲחֻזָּתָם|their possession|Jos.22.9|n
לָשָׁבֶת|to dwell in|Jos.21.2|o
שְׁתָּיִם|two|Jos.21.25|o
וְהַיָּם|and the sea|Jos.23.4|n
הִכְרַתִּי|I have cut off|Jos.23.4|a
וְיַעֲקֹב|and Yaakov|Jos.24.4|p
יִצְחָק|Yitzchak|Jos.24.3|p
לְבָנֵינוּ|to our descendants|Jos.22.24|n
וַתָּבֹאוּ|and you came|Jos.24.6|a
כְּשֵׁם|according to the name of|Jos.19.47|n
הַגְּדֹלוֹת|great|Jos.24.17|o
עָמְדוֹ|he stands|Jos.20.6|o
בֵּינֵינוּ|between us|Jos.22.27|o
וּשְׁמַרְתֶּם|and you have kept|Jos.22.3|a
שְׁבָטִים|tribes|Jos.18.2|n
הִצַּלְתֶּם|you have delivered|Jos.22.31|a
וַיּוֹרֶשׁ|and he has dispossessed|Jos.23.9|a
מִמִּשְׁפְּחֹת|from the clans of|Jos.21.5|n
וּלְמִשְׁפְּחוֹת|and to the clans of|Jos.21.20|n
וַיְכַלּוּ|and they finished|Jos.19.49|a
לְעוֹלָה|for burnt offering|Jos.22.26|n
יִרְדֹּף|he will pursue|Jos.20.5|a
מִגְרְשֵׁיהֶן|their pasture lands|Jos.21.3|n
וּמֵחֲצִי|and from half of|Jos.21.5|n
מֵחֶבֶל|from the portion of|Jos.19.9|n
פָּגַע|it touches|Jos.19.34|a
מִבְצַר|the fortification of|Jos.19.29|n
בִּבְלִי|with not|Jos.20.3|n
אֲחֻזַּתְכֶם|your possession|Jos.22.4|n
תִּמְרֹדוּ|you rebel|Jos.22.19|a
לְשִׁמְעוֹן|for Shimon|Jos.19.1|p
הַמַּעַל|the unfaithfulness|Jos.22.16|n
מְעַלְתֶּם|you have acted unfaithfully|Jos.22.16|a
וָאוֹלֵךְ|and I led|Jos.24.3|a
יָדַעְנוּ|we know|Jos.22.31|a
הָאָבוֹת|the fathers|Jos.19.51|n
הִפַּלְתִּי|I have made fall|Jos.23.4|a
תַּעַבְדוּם|you must serve them|Jos.23.7|a
מִדְבַּרָה|to the wilderness of|Jos.18.12|n
וּבְזָהָב|and with gold|Jos.22.8|n
פְּנוּ|turn|Jos.22.4|a
וַיְבָרֲכוּ|and they blessed|Jos.22.33|a
קְדֹשִׁים|holy|Jos.24.19|o
בְּגוֹרָל|by lot|Jos.19.51|n
וָאַשְׁמִידֵם|and I destroyed them|Jos.24.8|a
וּבְפָרָשִׁים|and with horsemen|Jos.24.6|n
שֹׂנֵא|hating|Jos.20.5|o
אָבִיתִי|I was willing|Jos.24.10|a
דָּעַת|knowledge|Jos.20.3|n
וְזֵיתִים|and olive trees|Jos.24.13|n
טְמֵאָה|impure|Jos.22.19|o
קָצֶף|anger|Jos.22.20|n
לְפַח|a trap|Jos.23.13|n`,
`וְהִנֵּה|and there|Jdg.3.24|o
מִצְרַיִם|Egypt|Jdg.2.12|p
אֲרָם|Aram|Jdg.3.10|p
הַר|the mountain of|Jdg.4.12|n
אֵלֶיהָ|to her|Jdg.4.5|o
לִקְרַאת|to meet|Jdg.4.18|o
וַיַּעֲלוּ|and they went up|Jdg.1.22|a
עֶבֶד|the servant of|Jdg.2.8|n
נַחַל|the wadi of|Jdg.4.7|n
יוֹסֵף|Yosef|Jdg.1.22|p
לְהִלָּחֵם|to fight|Jdg.1.9|o
וַיִּחַר|and it burned|Jdg.2.14|a
סִיסְרָא|Sisera|Jdg.4.2|p
וַיַּעַבְדוּ|and they served|Jdg.2.7|a
בָּרָק|Barak|Jdg.4.8|p
בְּיֶדְכֶם|in your hand|Jdg.3.28|n
נִשְׁבַּע|he had sworn|Jdg.2.15|a
וַיְשַׁלַּח|and he sent away|Jdg.2.6|a
וַיִּתֶּן|and he gave|Jdg.1.13|a
וַיָּקֶם|and he raised up|Jdg.2.16|a
מִפְּנֵיהֶם|from before them|Jdg.2.21|n
יָרְדוּ|they went down|Jdg.1.9|a
לְפָנִים|before|Jdg.1.10|n
בְּקִרְבּוֹ|in its midst|Jdg.1.29|n
אָבִיהָ|her father|Jdg.1.14|n
וַיִּלְכְּדָהּ|and he captured it|Jdg.1.13|a
גֻּלֹּת|springs|Jdg.1.15|n
הַיּוֹשֵׁב|who dwelt|Jdg.1.10|o
וַיַּעַזְבוּ|and they forsook|Jdg.2.12|a
אֶפֶס|nevertheless|Jdg.4.9|n
וַיִּזְעֲקוּ|and they cried out|Jdg.3.9|a
דּוֹר|a generation|Jdg.2.10|n
כְּנָעַן|Kenaan|Jdg.3.1|p
אֵלֵךְ|I will go|Jdg.4.8|a
בִּתּוֹ|his daughter|Jdg.1.13|n
הָעֵמֶק|the valley|Jdg.1.19|n
הַקָּטֹן|young|Jdg.1.13|o
יָשְׁבוּ|they dwelt|Jdg.3.5|a
יוֹצֵא|coming out|Jdg.1.24|o
וַיִּבְכּוּ|and they wept|Jdg.2.4|a
שֻׁלְחָנִי|my table|Jdg.1.7|n
בְּנוֹתֶיהָ|its daughters|Jdg.1.27|n
גְּבוּלָהּ|its territory|Jdg.1.18|n
דְּבוֹרָה|Devorah|Jdg.4.5|p
שָׁמְרוּ|they kept|Jdg.2.22|a
מִצְוֹת|the commandments of|Jdg.2.17|n
בִּגְבוּל|in the territory of|Jdg.2.9|n
לְעָבְדָם|to serve them|Jdg.2.19|o
וַיַּזְעֵק|and he summoned|Jdg.4.10|a
וַיּוֹאֶל|and it was determined|Jdg.1.27|a
יְדָעוּם|they had known them|Jdg.3.2|a
אֲדֹנֵיהֶם|their master|Jdg.3.25|n
וַיִּמְכְּרֵם|and he sold them|Jdg.2.14|a
וַתִּשְׁקֹט|and it was at peace|Jdg.3.11|a
בְּחָזְקָה|with force|Jdg.4.3|n
צְבָאוֹ|his army|Jdg.4.2|n
בְּנוֹתֵיהֶם|their daughters|Jdg.3.6|n
וְנִלָּחֲמָה|so let us fight|Jdg.1.3|o
הֲמוֹנוֹ|his multitude|Jdg.4.7|n
לָמַס|forced labor|Jdg.1.35|n
וָאָבִיא|and I brought|Jdg.2.1|a
בַּחֲדַר|in the chamber of|Jdg.3.24|n
הַלַּהַב|the blade|Jdg.3.22|n
הָהָרָה|to the hill country|Jdg.1.34|n
וַיְחַזֵּק|and he strengthened|Jdg.3.12|a
וַיֹּשַׁע|and he delivered|Jdg.3.31|a
הוֹרִישׁוּ|they dispossessed|Jdg.1.21|a
לְהוֹרִישׁ|to dispossess|Jdg.1.19|o
בַּעֲדוֹ|behind him|Jdg.3.23|o
אָרְכָּהּ|its length|Jdg.3.16|n
וַיַּחֲרִימוּ|and they totally destroyed|Jdg.1.17|a
וַיַּחְגֹּר|and he girded|Jdg.3.16|a
הָבָה|give|Jdg.1.15|a
וַתִּצְנַח|and she went down|Jdg.1.14|a
וְעָשִׂינוּ|and we will do|Jdg.1.24|a
וַיַּרְאֵם|and he showed them|Jdg.1.25|a
לַאֲבֹתֵיכֶם|to your ancestors|Jdg.2.1|n
וּלְהִשְׁתַּחֲוֹת|and to bow down|Jdg.2.19|o
זְבֻלוּן|Zevulun|Jdg.4.6|p
לְמוֹקֵשׁ|a snare|Jdg.2.3|n
תֵּלְכִי|you will go|Jdg.4.8|a
וְלָהּ|and to it|Jdg.3.16|o
בְּנֹתֶיהָ|its daughters|Jdg.1.27|n
סוּרָה|turn aside|Jdg.4.18|a
חָזַק|it became strong|Jdg.1.28|a
אוֹיְבֵיהֶם|their enemies|Jdg.2.14|o
יִנָּחֵם|he had compassion|Jdg.2.18|a
וַתְּכַסֵּהוּ|and she covered him|Jdg.4.18|a
וַתִּתְקַע|and she drove|Jdg.4.21|a
תְּשַׁע|nine|Jdg.4.3|n
לְסִיסְרָא|to Sisera|Jdg.4.12|p
שָׁלַף|he drew out|Jdg.3.22|a
הַפְּסִילִים|the idols|Jdg.3.19|n
חֹתֵן|father-in-law of|Jdg.1.16|o
וַתִּכָּנַע|and it was subdued|Jdg.3.30|a
בְּבוֹאָהּ|when she came|Jdg.1.14|o
נְתַתָּנִי|you have given to me|Jdg.1.15|a
מִזְבְּחוֹתֵיהֶם|their altars|Jdg.2.2|n
וְרַגְלֵיהֶם|and their feet|Jdg.1.7|n
וָעֶשֶׂר|and ten|Jdg.2.8|n
כַּעֲשֶׂרֶת|about ten|Jdg.3.29|n
הָאֹהֱלָה|to the tent|Jdg.4.18|n
אָהֳלוֹ|his tent|Jdg.4.11|n
לְהַקְרִיב|to bring near|Jdg.3.18|o
וַיִּשְׁכְּחוּ|and they forgot|Jdg.3.7|a
דֹּרוֹת|the generations of|Jdg.3.2|n
וַיִּצְעֲקוּ|and they cried out|Jdg.4.3|a
הֶחָלָב|milk|Jdg.4.19|n
שְׁמוֹנִים|eighty|Jdg.3.30|n
הֶאֱרִיכוּ|they made long|Jdg.2.7|a`,
`וְעַל|and on|Jdg.6.37|o
אֵלֶיךָ|to you|Jdg.6.18|o
וַיַּעַשׂ|and he did|Jdg.6.20|a
הַמִּזְבֵּחַ|the altar|Jdg.6.28|n
בָּנִים|sons|Jdg.8.30|n
וַיַּרְא|and he saw|Jdg.6.22|a
לְפָנֶיךָ|before you|Jdg.6.18|n
שָׁלַח|he sent|Jdg.6.35|a
גִּדְעוֹן|Gidon|Jdg.6.13|p
הָרִים|mountains|Jdg.5.5|n
שְׁמַעְתֶּם|you have listened|Jdg.6.10|a
מִכֶּם|from you|Jdg.8.24|o
מֵהַר|from the mountain of|Jdg.7.3|n
מֵעֵבֶר|from other side|Jdg.7.25|n
מָגֵן|a shield|Jdg.5.8|n
הַבֹּקֶר|the morning|Jdg.6.31|n
וּשְׁנַיִם|and two|Jdg.7.3|n
מִכַּף|from the hand of|Jdg.6.14|n
מִפְּנֵיכֶם|from before you|Jdg.6.9|n
עִמִּי|with me|Jdg.6.17|o
מִקֶּדֶם|from east|Jdg.8.11|n
בַּשּׁוֹפָרוֹת|on the trumpets|Jdg.7.18|n
וְרֹאשׁ|and the head of|Jdg.7.25|n
תִּרְאוּ|you will see|Jdg.7.17|a
נַעֲרוֹ|his servant|Jdg.7.11|n
לָמוּת|to die|Jdg.5.18|o
אֹמַר|I will say|Jdg.7.4|a
עָמְדוּ|they stood|Jdg.6.31|a
הָלַכְתָּ|you went|Jdg.8.1|a
וְשָׁמַעְתָּ|and you will hear|Jdg.7.11|a
גֶּבֶר|a man|Jdg.5.30|n
שְׁלַל|the plunder of|Jdg.5.30|n
נֶאֶסְפוּ|they gathered|Jdg.6.33|a
וַיִּלְכְּדוּ|and they captured|Jdg.7.24|a
וַיִּתְקְעוּ|and they gave a blast|Jdg.7.19|a
וּמַלְאַךְ|and the angel of|Jdg.6.21|n
אִמִּי|my mother|Jdg.8.19|n
וַיִּתְקַע|and he gave a blast|Jdg.6.34|a
כָּרַע|he bowed down|Jdg.5.27|a
הַגִּזָּה|the fleece|Jdg.6.37|n
לְמַעְלָה|upwards|Jdg.7.13|o
הֶעֱלֵיתִי|I brought up|Jdg.6.8|a
רָאשִׁים|companies|Jdg.7.16|n
בָּעֵמֶק|in the valley|Jdg.5.15|n
הָאֵלָה|the oak|Jdg.6.11|n
הַסֶּלַע|the rock|Jdg.6.20|n
הַאֲזִינוּ|give ear|Jdg.5.3|a
נָתַץ|he has torn down|Jdg.6.30|a
לְבַדָּהּ|to alone it|Jdg.6.37|n
הַפַּעַם|this time|Jdg.6.39|n
מִגְדַּל|the tower of|Jdg.8.17|n
גְּדִי|a kid of|Jdg.6.19|n
חֶמְאָה|curd|Jdg.5.25|n
תַּעֲשׂוּן|you will do|Jdg.7.17|a
וַיּוֹצֵא|and he brought out|Jdg.6.19|a
אַפְּךָ|your anger|Jdg.6.39|n
בָּאֳהָלִים|in tents|Jdg.8.11|n
וַיִּגַּע|and he touched|Jdg.6.21|a
בְּאַרְצָם|in their land|Jdg.6.10|n
שְׁעָרִים|gates|Jdg.5.8|n
יָסְפוּ|they repeated|Jdg.8.28|a
בִּנְיָמִין|Binyamin|Jdg.5.14|p
בֶּטַח|security|Jdg.8.11|n
מִנָּשִׁים|more than women|Jdg.5.24|n
וּמַלְאָכִים|and messengers|Jdg.6.35|n
חָדְלוּ|they ceased|Jdg.5.6|a
הַכַּדִּים|the jars|Jdg.7.16|n
הֶחָיִל|strength|Jdg.6.12|n
נִלְחֲמוּ|they fought|Jdg.5.19|a
הַשּׁוֹפָרוֹת|the trumpets|Jdg.7.20|n
וַיִּצָּעֵק|and it was summoned|Jdg.7.23|a
עֲדָרִים|flocks|Jdg.5.16|n
הַשּׁוֹר|the ox|Jdg.6.25|n
גְּמַלֵּיהֶם|their camels|Jdg.8.21|n
אַבִּירָיו|his mighty|Jdg.5.22|o
וְיָרַדְתָּ|and you will go down|Jdg.7.11|a
פִּיהֶם|their mouth|Jdg.7.6|n
וּשְׁלֹשׁ|and three|Jdg.8.4|n
אַחַי|my brothers|Jdg.8.19|n
צִדְקוֹת|the righteousness of|Jdg.5.11|n
וְיֵשׁ|and there|Jdg.6.13|o
וַיִּפְרְשׂוּ|and they spread out|Jdg.8.25|a
הַצּוּר|the rock|Jdg.6.21|n
וְאֵיפַת|and an ephah of|Jdg.6.19|n
שָׁרְשָׁם|their root|Jdg.5.14|n
נְתִיבוֹת|paths|Jdg.5.6|n
שֶׁעַל|that on|Jdg.7.12|o
וּלְבֵיתוֹ|and for his household|Jdg.8.27|n
לְאָבִיךָ|to your father|Jdg.6.25|n
מֵאַנְשֵׁי|one of the men of|Jdg.8.14|n
שַׁקַּמְתִּי|that I arose|Jdg.5.7|a
יְרַד|he went down|Jdg.5.13|a
תִּכְרֹת|you will cut down|Jdg.6.25|a
נָעַר|a young man|Jdg.8.20|n
נִלְחָמוּ|they fought|Jdg.5.19|a
הוֹשִׁיעָה|it has delivered|Jdg.7.2|a
וּמַחֲנֵה|and the camp of|Jdg.7.1|n
לַמַּחֲנֶה|the camp|Jdg.7.21|n
בָּרֲכוּ|bless|Jdg.5.2|a
וַיִזָּעֵק|and it was called together|Jdg.6.34|a
שְׁלָלוֹ|his plunder|Jdg.8.24|n
וְגִדְעוֹן|and Gidon|Jdg.6.11|p
וּלְגִדְעוֹן|and for Gidon|Jdg.7.20|p
יָרֶב|let him conduct a case|Jdg.6.31|a
יִמְשֹׁל|he will rule|Jdg.8.23|a
חָדֵלּוּ|they ceased|Jdg.5.7|a
בְּצַוְּארֵי|on the necks of|Jdg.8.21|n
בַּעֲמָלֵק|in Amalek|Jdg.5.14|p
אֹרוּ|curse|Jdg.5.23|a
בַּמַּעֲרָכָה|in the row|Jdg.6.26|n
וְלִגְמַלֵּיהֶם|and to their camels|Jdg.6.5|n
אֳרָחוֹת|roads|Jdg.5.6|n
וְהֹצֵאתִי|and I will bring out|Jdg.6.18|a
גְּדוֹלִים|great|Jdg.5.16|o
וּבָנִיתָ|and you will build|Jdg.6.26|a
בְּרַגְלָי|at my feet|Jdg.8.5|n
וָאַצִּל|and I delivered|Jdg.6.9|a
שָׁאָל|he asked for|Jdg.8.26|a
זָכְרוּ|they remembered|Jdg.8.34|a
הָרַגְתִּי|I killed|Jdg.8.19|a
בָּאֹהֶל|in the tent|Jdg.5.24|n
שָׁדוּד|destroyed|Jdg.5.27|o
מַרְכְּבוֹתָיו|his chariots|Jdg.5.28|n
בְּצוּר|at the rock of|Jdg.7.25|n
נָתָץ|he tore down|Jdg.8.17|a
וְשֶׂה|and a sheep|Jdg.6.4|n
נִפְלְאֹתָיו|his wonders|Jdg.6.13|o
וּבָרָק|and Barak|Jdg.5.1|p
עָבִים|clouds|Jdg.5.4|n
אֲתֹנוֹת|female donkeys|Jdg.5.10|n`,
`הָעָם|the people|Jdg.9.29|n
לָכֶם|to you|Jdg.11.7|o
הָאֲנָשִׁים|the men|Jdg.9.51|n
וַיֵּלְכוּ|and they went|Jdg.9.4|a
בָּאִים|coming|Jdg.9.31|o
אֲבִימֶלֶךְ|Avimelech|Jdg.9.1|p
אוֹתִי|me|Jdg.10.13|o
שִׁבְעִים|seventy|Jdg.9.2|n
אִתָּךְ|with you|Jdg.9.32|o
עֲשִׂיתֶם|you have done|Jdg.9.16|a
וַיַּגִּדוּ|and people told|Jdg.9.7|a
וַיָּשִׂימוּ|and they put|Jdg.9.49|a
הַלְּבָנוֹן|Levanon|Jdg.9.15|p
בְּנוֹת|the daughters of|Jdg.11.40|n
עֲשֵׂה|do|Jdg.10.15|a
בֹּאוּ|come|Jdg.9.15|a
וַיִּשְׁפֹּט|and he judged|Jdg.10.2|a
אָבָה|he was willing|Jdg.11.17|a
יֹצֵא|going out|Jdg.9.43|o
וַיָּנָס|and he fled|Jdg.9.21|a
הַמִּדְבָּר|the wilderness|Jdg.11.22|n
שֶׁמֶשׁ|sun|Jdg.11.18|n
כָּמוֹנִי|like me|Jdg.9.48|o
וַיִּקְבֹּץ|and he gathered|Jdg.12.4|a
וַיִּשָּׂא|and he lifted up|Jdg.9.7|a
בִּבְנֵי|against the people of|Jdg.10.18|n
לְרֹאשׁ|chief|Jdg.10.18|n
רָעַת|the evil of|Jdg.9.56|n
וּמַדּוּעַ|and why?|Jdg.9.28|o
אָבִינוּ|our father|Jdg.11.2|n
קָרָאתָ|you summoned|Jdg.12.1|a
וַיֶּאֱסֹף|and he gathered|Jdg.11.20|a
יִשָּׂשכָר|Yissachar|Jdg.10.1|p
סוּף|reed|Jdg.11.16|o
וְהָלַכְתִּי|and will I go|Jdg.9.9|a
וַיֵּאָסְפוּ|and they gathered|Jdg.9.6|a
בִּשְׁכֶם|at Shechem|Jdg.9.41|p
הֵבִיא|he brought|Jdg.12.9|a
תִּמְצָא|it will find|Jdg.9.33|a
וְאֵלְכָה|so let me go|Jdg.11.37|o
רְאִיתֶם|you have seen|Jdg.9.48|a
וַאֲנָשִׁים|and men|Jdg.9.9|n
לְבַת|for the daughter of|Jdg.11.40|n
וַיַּצֵּל|and he delivered|Jdg.9.17|a
מִמִּזְרַח|from the rising of|Jdg.11.18|n
וַעֲמָלֵק|and Amalek|Jdg.10.12|p
הַמִּגְדָּל|the tower|Jdg.9.51|n
בְּחֶשְׁבּוֹן|in Cheshbon|Jdg.11.26|p
מִדֶּרֶךְ|from the direction of|Jdg.9.37|n
בָּנוֹת|daughters|Jdg.12.9|n
לַהֲרֹג|to kill|Jdg.9.24|o
הַנֵּכָר|foreignness|Jdg.10.16|n
בּוֹאֲךָ|coming you|Jdg.11.33|o
וְעַמִּי|and my people|Jdg.12.2|n
פָּשְׁטוּ|they made a raid|Jdg.9.44|a
לָנוּעַ|to sway|Jdg.9.9|o
לְבָנָיו|for his sons|Jdg.12.9|n
לְאָבִיו|to his father|Jdg.9.56|n
עֲזַבְתֶּם|you have forsaken|Jdg.10.13|a
וַתֵּבְךְּ|and she wept|Jdg.11.38|a
צֵל|the shadow of|Jdg.9.36|n
אֵלוֹן|great tree|Jdg.9.6|n
יֹצְאִים|going out|Jdg.9.33|o
אֶתְהֶן|them|Jdg.11.13|o
מִפָּנֵינוּ|from before us|Jdg.11.24|n
שִׁלַּח|he sent away|Jdg.12.9|a
יַם|the sea of|Jdg.11.16|n
וְאֶחָיו|and his brothers|Jdg.9.26|n
נַעַבְדֶנּוּ|we will serve him|Jdg.9.28|a
לַאֲבִימֶלֶךְ|to Avimelech|Jdg.9.42|p
פְּלִיטֵי|the fugitives of|Jdg.12.4|n
הָאָטָד|the thorn bush|Jdg.9.14|n
יָמִימָה|to days|Jdg.11.40|n
עֲלִיתֶם|have you come up|Jdg.12.3|a
וַיָּמֻתוּ|and they died|Jdg.9.49|a
וְאָסִירָה|and I will remove|Jdg.9.29|o
שְׁכֶמָה|to Shechem|Jdg.9.1|p
מַעְבְּרוֹת|the fords of|Jdg.12.5|n
עֲיָרִים|donkeys|Jdg.10.4|n
וְלָמָה|and why?|Jdg.12.3|o
וָלָךְ|and to you|Jdg.11.12|o
מִפִּיךָ|from your mouth|Jdg.11.36|n
וַיָּסִירוּ|and they removed|Jdg.10.16|a
וּזְכַרְתֶּם|and you will remember|Jdg.9.2|a
וְזַעֲקוּ|and cry out|Jdg.10.14|a
אַרְזֵי|the cedars of|Jdg.9.15|n
וַיִּצָּעֲקוּ|and they were summoned|Jdg.10.17|a
וַתִּקְצַר|and it was short|Jdg.10.16|a
בְּתֻפִּים|with tambourines|Jdg.11.34|n
וּבְבֵית|and against the house of|Jdg.10.9|n
אֶעְבְּרָה|let me pass|Jdg.11.17|o
עָבַרְתָּ|did you pass over|Jdg.12.1|a
יוֹרְדִים|coming down|Jdg.9.37|o
וּבִבְנוֹתֶיהָ|and in its daughters|Jdg.11.26|n
מָלְכִי|reign|Jdg.9.10|a
וַתַּמְלִיכוּ|and you have made king|Jdg.9.16|a
וְלָנוּ|and us|Jdg.12.1|o
וְנִלְחַמְתָּ|and you will fight|Jdg.11.8|a
נִשְׂרֹף|we will burn|Jdg.12.1|a
מָאַסְתָּה|you rejected|Jdg.9.38|a
וַאֲבִימֶלֶךְ|and Avimelech|Jdg.9.44|p
לְיִפְתָּח|to Yiftach|Jdg.11.6|p
וַיִּתֹּץ|and he pulled down|Jdg.9.45|a
וּבְתָמִים|and in integrity|Jdg.9.16|o
שְׁלֹף|draw|Jdg.9.54|a
בַּעֲלוֹתָם|when they came up|Jdg.11.16|o
הָרָאשִׁים|the companies|Jdg.9.44|n
עִבְדוּ|serve|Jdg.9.28|a
לְאֶפְרָיִם|to Efrayim|Jdg.12.5|p
הַצִּילֵנוּ|deliver us|Jdg.10.15|a
יִשְׁפֹּט|may he judge|Jdg.11.27|a
בְּכַפִּי|in my palm|Jdg.12.3|n
יָחֵל|he will begin|Jdg.10.18|a
וְרַק|and only|Jdg.11.34|o
מִדַּלְתֵי|from the doors of|Jdg.11.31|n
שִׂמְחוּ|rejoice|Jdg.9.19|a
מַהֲרוּ|hurry|Jdg.9.48|a
חֲמַס|the violence of|Jdg.9.24|n
וַיַּצִּיתוּ|and they set on fire|Jdg.9.49|a
וַיֶּאֶרְבוּ|and they lay in wait|Jdg.9.34|a
וַיֹּאחֲזוּ|and they seized|Jdg.12.6|a
גַּג|the roof of|Jdg.9.51|n
וַיִּכָּנְעוּ|and they were subdued|Jdg.11.33|a`,
`יְהוּדָה|Yehudah|Jdg.15.10|p
אֵין|there not|Jdg.14.6|n
וְנָתַתִּי|and I will give|Jdg.14.12|a
אַךְ|only|Jdg.16.28|o
הַהִיא|that|Jdg.14.4|o
פֶּתַח|the entrance of|Jdg.18.16|n
נַפְשִׁי|my life|Jdg.16.30|n
שִׁמְשׁוֹן|Shimshon|Jdg.13.24|p
בְּקֶרֶב|in the midst of|Jdg.18.20|n
חָרֶב|sword|Jdg.18.27|n
וְהָאָרֶץ|and the land|Jdg.18.10|n
מִיכָה|Michah|Jdg.17.5|p
עֲשֶׂרֶת|ten|Jdg.17.10|n
בְּטֶרֶם|before|Jdg.14.18|o
שִׁבְעָה|seven|Jdg.16.8|n
יָדַע|he knew|Jdg.13.16|a
אִשְׁתּוֹ|his wife|Jdg.13.11|n
טוֹבָה|good|Jdg.15.2|o
מָנוֹחַ|Manoach|Jdg.13.2|p
לָשֶׁבֶת|to dwell|Jdg.17.11|o
וּמִנְחָה|and a flour offering|Jdg.13.23|n
אוֹתָךְ|you|Jdg.13.15|o
נַחֲלָה|an inheritance|Jdg.18.1|n
אַחַד|one|Jdg.17.5|n
הַשְּׁבִיעִי|seventh|Jdg.14.15|o
וַיִּלְכֹּד|and he captured|Jdg.15.4|a
לְהַגִּיד|to tell|Jdg.14.13|o
נֹכַח|before|Jdg.18.6|o
הוֹלֵךְ|going|Jdg.14.3|o
וַתֵּלֶד|and she bore|Jdg.13.24|a
אֲרָיוֹת|lions|Jdg.14.5|n
וְהָאִישׁ|and the man|Jdg.17.5|n
אֲבִיהֶם|their ancestor|Jdg.18.29|n
לַמָּקוֹם|the place|Jdg.15.17|n
אֲחֵיהֶם|their brothers|Jdg.18.8|n
אִישָׁהּ|her husband|Jdg.13.9|n
לְאָב|a father|Jdg.17.10|n
רֹאשִׁי|my head|Jdg.16.13|n
הִרְבָּה|he has multiplied|Jdg.16.24|a
וְאִמּוֹ|and his mother|Jdg.14.3|n
נִצָּב|standing|Jdg.18.17|o
וַיֵּרָא|and he appeared|Jdg.13.3|a
וַיֹּסִפוּ|and they repeated|Jdg.13.1|a
חֲדָשִׁים|new|Jdg.15.13|o
וַיִּיטַב|and it was good|Jdg.18.20|a
לְכֹהֵן|a kohen|Jdg.17.5|n
הַחִידָה|the riddle|Jdg.14.14|n
בַּצָּמָא|with thirst|Jdg.15.18|n
בַּעֲלוֹת|when went up|Jdg.13.20|o
לְאִמּוֹ|to his mother|Jdg.17.2|n
לְרַגֵּל|to spy out|Jdg.18.2|o
שָׁלַחְתָּ|you sent|Jdg.13.8|a
וְשָׁמָּה|and there|Jdg.16.27|o
הֲלֹם|here|Jdg.18.3|o
מִשְׁתֶּה|a feast|Jdg.14.10|n
לוּ|if|Jdg.13.23|o
תֹּאכְלִי|you eat|Jdg.13.4|a
וְחָלִיתִי|and I will be weak|Jdg.16.7|a
וּמַסֵּכָה|and a molten image|Jdg.17.3|n
מִבָּנָיו|from his sons|Jdg.17.5|n
הִגַּדְתִּי|I have told|Jdg.14.16|a
בְּאָזְנַי|in my ears|Jdg.17.2|n
בִּימִינוֹ|in his right|Jdg.16.29|n
וְאָבִיו|and his father|Jdg.14.4|n
אָבִיהוּ|his father|Jdg.14.10|n
וְלָךְ|and to you|Jdg.14.16|o
הָעַמֻּדִים|the pillars|Jdg.16.26|n
וְסַרְנֵי|and the rulers of|Jdg.16.23|n
וּרְאִי|and see|Jdg.16.5|a
וַיֵּשְׁתְּ|and he drank|Jdg.15.19|a
כְּכַלֹּתוֹ|when he finished|Jdg.15.17|o
עַמּוּדֵי|the pillars of|Jdg.16.29|n
וּדְבָשׁ|and honey|Jdg.14.8|n
וְדָבָר|and anything|Jdg.18.7|n
רָאִינוּ|we have seen|Jdg.13.22|a
רֹאִים|looking|Jdg.13.19|o
וְאִשְׁתּוֹ|and his wife|Jdg.13.2|n
מִבְּנוֹת|one of the daughters of|Jdg.14.1|n
תֵּאָסֵר|will you be bound|Jdg.16.6|a
וּמָנוֹחַ|and Manoach|Jdg.13.9|p
הֵתַלְתָּ|you have deceived|Jdg.16.10|a
עֲקָרָה|barren|Jdg.13.2|o
מַחְלְפוֹת|the plaits of|Jdg.16.13|n
וָאֱהִי|and I have become|Jdg.18.4|a
בַּבָּתִּים|in the houses|Jdg.18.14|n
כְּזָבִים|lies|Jdg.16.10|n
וַיַּעֲשֵׂהוּ|and he made it|Jdg.17.4|a
מֵהָעִיר|from the city|Jdg.17.8|n
קוּמָה|arise|Jdg.18.9|a
וַיֶּחִי|and he lived|Jdg.15.19|a
תּוּכְלוּ|you will be able|Jdg.14.13|a
וַיִּפְנוּ|and they turned|Jdg.18.21|a
וַיְבָרְכֵהוּ|and he blessed him|Jdg.13.24|a
בַּחֲצִי|in the middle of|Jdg.16.3|n
הַטַּף|the little one|Jdg.18.21|n
וֶהְיֵה|and become|Jdg.17.10|a
הֱיוֹתְךָ|being you|Jdg.18.19|o
הֱבִיאֲךָ|did he bring you|Jdg.18.3|a
וְנַעֲשֶׂה|so we may prepare|Jdg.13.15|o
לְתִתְּךָ|to give you|Jdg.15.12|o
נָתַתָּ|you have given|Jdg.15.18|a
וַיַּעֲלֵם|and he carried them up|Jdg.16.3|a
הִנָּךְ|here you|Jdg.13.5|o
לָאִשָּׁה|to the woman|Jdg.14.7|n
וּלְכֹהֵן|and a kohen|Jdg.17.10|n
מְצָאתֶם|you found out|Jdg.14.18|a
וַיָּסוּרוּ|and they turned aside|Jdg.18.3|a
תִּשְׁתִּי|you drink|Jdg.13.4|a
תֵּשְׁתְּ|she drink|Jdg.13.14|a
וּלְאִמּוֹ|and to his mother|Jdg.14.2|n
וַיַּסֵּבּוּ|and they turned round|Jdg.18.23|a
וּמַעֲשֵׂהוּ|and his work|Jdg.13.12|n
וַתָּחֶל|and it began|Jdg.13.25|a
יְתָרִים|cords|Jdg.16.7|n
כֹּחֲךָ|your strength|Jdg.16.6|n
וַתַּאַסְרֵהוּ|and she bound him|Jdg.16.8|a
הָאֲסוּרִים|those imprisoned|Jdg.16.21|o
חֹרָבוּ|they have been dried|Jdg.16.7|a
לְעַנּוֹתוֹ|to humble him|Jdg.16.19|o
אֶחְדָּל|I will cease|Jdg.15.7|a
וְהָאֹרֵב|and the ambusher|Jdg.16.9|o
וַיֶּאֱחֹז|and he took hold|Jdg.16.3|a
הַפָּסֶל|the carved image|Jdg.18.20|n
עַזָּתָה|to Azzah|Jdg.16.1|p
הַמַּסֵּכָה|the molten image|Jdg.18.17|n
פַּתִּי|entice|Jdg.14.15|a
טֻמְאָה|uncleanness|Jdg.13.7|n
הַמִּשְׁתֶּה|the feast|Jdg.14.12|n
בִּלְחִי|with the jawbone of|Jdg.15.16|n
הִכִּירוּ|they recognized|Jdg.18.3|a
מִקְצוֹתָם|from their ends|Jdg.18.2|n
לֻקַּח|it was taken|Jdg.17.2|a
הַתָּוֶךְ|the middle|Jdg.16.29|n
וְלִבְּךָ|and your heart|Jdg.16.15|n
מִלְחַמְתָּם|their war|Jdg.18.16|n
זָכְרֵנִי|remember me|Jdg.16.28|a
כַּרְמֵי|the vineyards of|Jdg.14.5|n
זְרֹעֹתָיו|his arms|Jdg.16.12|n
כֹּחִי|my strength|Jdg.16.17|n
הַסָּלַע|the rock|Jdg.15.13|n
וַיִּבְקַע|and he split open|Jdg.15.19|a
וְיוֹרֵנוּ|so he may teach us|Jdg.13.8|o
הַבַּחוּרִים|the young men|Jdg.14.10|n
חִידָה|a riddle|Jdg.14.12|n
עַז|strong|Jdg.14.18|o`,
`עוֹד|again|1Sa.3.6|o
מְאֹד|very|1Sa.2.17|o
אֲרוֹן|the holy ark of|1Sa.3.3|n
הַדְּבָרִים|the words|1Sa.3.18|n
רַק|only|1Sa.1.13|o
בַּשָּׂדֶה|in the field|1Sa.4.2|n
בְּעֵינֶיךָ|in your view|1Sa.1.18|n
עֵלִי|Eli|1Sa.1.3|p
וַיִּפֹּל|and he fell|1Sa.4.10|a
אַרְצָה|to ground|1Sa.5.3|n
מָוֶת|death|1Sa.5.11|n
יָבֹא|it will come|1Sa.2.34|a
מִמְּךָ|from you|1Sa.2.15|o
וְכֹה|and thus|1Sa.3.17|o
חָלִילָה|far be it|1Sa.2.30|o
בִּדְבַר|by the word of|1Sa.3.21|n
וּשְׁמוּאֵל|and Shmuel|1Sa.2.18|p
בָּעָם|among the people|1Sa.4.17|n
הַנָּשִׁים|the women|1Sa.2.22|n
לְכִי|go|1Sa.1.17|a
וַתִּקְרָא|and she called|1Sa.1.20|a
וַיָּרָץ|and he ran|1Sa.3.5|a
בָּנֶיךָ|your sons|1Sa.2.29|n
הַפָּר|the young bull|1Sa.1.25|n
וִהְיִיתֶם|and you will become|1Sa.4.9|a
חַנָּה|Channah|1Sa.1.2|p
בְּשִׁלֹה|at Shiloh|1Sa.1.3|p
תִּירְאִי|you be afraid|1Sa.4.20|a
מוֹעֵד|meeting|1Sa.2.22|n
מִדָּן|from Dan|1Sa.3.20|p
גָּלָה|it has gone into exile|1Sa.4.21|a
בְּבֵיתֶךָ|in your house|1Sa.2.31|n
הִנֵּנִי|here I am|1Sa.3.4|o
שֹׁכֵב|lying|1Sa.3.2|o
חַיָּיו|his life|1Sa.1.11|n
רָעִים|wicked|1Sa.2.23|o
וְהַנַּעַר|and the lad|1Sa.1.24|n
מִפְתַּן|the threshold of|1Sa.5.5|n
מִזְבְּחִי|my altar|1Sa.2.28|n
הָרָה|pregnant|1Sa.4.19|o
יָמוּתוּ|they will die|1Sa.2.33|a
לְהִתְפַּלֵּל|to pray|1Sa.1.12|o
לַאֲנָשִׁים|men|1Sa.4.9|n
וְעֵלִי|and Eli|1Sa.1.9|p
וַיְבִאֻהוּ|and they brought it|1Sa.5.1|a
נָפֶשׁ|soul|1Sa.1.10|n
יֶחֱטָא|he will sin|1Sa.2.25|a
וְאֵיפָה|and an ephah|1Sa.1.24|n
מְזוּזַת|the doorpost of|1Sa.1.9|n
וַיִּגְדַּל|and he grew up|1Sa.2.21|a
וַיַּשְׁכִּמוּ|and they rose early|1Sa.1.19|a
אֲמָתֶךָ|your maidservant|1Sa.1.11|n
וְלָכֵן|and therefore|1Sa.3.14|o
חָגוּר|girded|1Sa.2.18|o
אַפְסֵי|the ends of|1Sa.2.10|n
גְּבֹהָה|haughty|1Sa.2.3|o
וּפִינְחָס|and Pinchas|1Sa.2.34|p
וְשֵׁכָר|and strong drink|1Sa.1.15|n
גִּבֹּרִים|warriors|1Sa.2.4|n
בְּפַעַם|on time|1Sa.3.10|n
וַיִּשְׁחֲטוּ|and they slaughtered|1Sa.1.25|a
הַחֵלֶב|the fat|1Sa.2.15|n
וְיַיִן|and wine|1Sa.1.15|n
קְרֹא|to call|1Sa.3.6|o
שְׁכָב|lie down|1Sa.3.5|a
סָגַר|he had closed|1Sa.1.5|a
מְשָׁרֵת|serving|1Sa.2.11|o
לְאִישָׁהּ|to her husband|1Sa.1.22|n
וָאֶשְׁפֹּךְ|and I have poured out|1Sa.1.15|a
תְּרוּעָה|a shout|1Sa.4.5|n
וַיֵּדְעוּ|and they knew|1Sa.4.6|a
מִפִּיכֶם|from your mouth|1Sa.2.3|n
אַכְרִית|I will cut off|1Sa.2.33|a
גְּבוּלֶיהָ|its territories|1Sa.5.6|n
אֹיְבֵינוּ|our enemies|1Sa.4.3|o
וַאֲדָמָה|and earth|1Sa.4.12|n
וַתִּכְבַּד|and it was heavy|1Sa.5.6|a
כְּפַעַם|as time|1Sa.3.10|n
תִּשְׁעִים|ninety|1Sa.4.15|n
וַתֹּאמַר|and she said|1Sa.1.11|a
וַיָּבִיאוּ|and they brought|1Sa.1.25|a
בְּבֵיתְךָ|in your house|1Sa.2.32|n
וְלָמֶה|and why?|1Sa.1.8|o
יָשֵׂם|may he appoint|1Sa.2.20|a
לְנָבִיא|to a prophet|1Sa.3.20|n
לִבָּהּ|her heart|1Sa.1.13|n
בִּמְקוֹמוֹ|in his place|1Sa.3.9|n
לַנָּעַר|the lad|1Sa.3.8|n
וְיֹשִׁעֵנוּ|so it may deliver us|1Sa.4.3|o
יִסֹּב|let it go round|1Sa.5.8|a
הֵסַבּוּ|they had brought round|1Sa.5.9|a
וַתִּבְכֶּה|and she wept|1Sa.1.7|a
וַתִּתְפַּלֵּל|and she prayed|1Sa.1.10|a
בְּשִׁלוֹ|at Shiloh|1Sa.3.21|p
וְכִכַּר|and a round loaf of|1Sa.2.36|n
הַשְּׁמֻעָה|the report|1Sa.2.24|n
לַאֲמָתְךָ|to your maidservant of|1Sa.1.11|n
וַיָּשֶׁת|and he set|1Sa.2.8|a
בְּלִיָּעַל|worthlessness|1Sa.1.16|n
וּלְחַנָּה|and to Channah|1Sa.1.2|p
וְחַנָּה|and Channah|1Sa.1.13|p
הַתְּרוּעָה|the shout|1Sa.4.6|n
יָקֵם|may he carry out|1Sa.1.23|a
לַכֹּהֵן|to the kohen|1Sa.2.15|n
וַתַּעַן|and she answered|1Sa.1.15|a
לַאֲרוֹן|to the holy ark of|1Sa.5.8|n
לְבָבֵךְ|your heart|1Sa.1.8|n
וַתִּשָּׁבֵר|and it was broken|1Sa.4.18|a
לְהַקְטִיר|to make smoke|1Sa.2.28|o
חָנוּ|they encamped|1Sa.4.1|a
מֵעָפָר|from dust|1Sa.2.8|n
מִשִּׁלֹה|from Shiloh|1Sa.4.3|p
דָּל|poor|1Sa.2.8|o
וְנֵבֶל|and a skin of|1Sa.1.24|n
נֶדֶר|a vow|1Sa.1.11|n
נִדְרוֹ|his vow|1Sa.1.21|n`,
`לִפְנֵי|before|1Sa.6.20|n
עָלָיו|on him|1Sa.10.10|o
וּבֵין|and between|1Sa.7.12|o
וַיַּךְ|and he struck down|1Sa.6.19|a
בֵּן|a son|1Sa.9.2|n
בִּנְיָמִן|Binyamin|1Sa.9.16|p
הֶעָרִים|the cities|1Sa.7.14|n
מִמִּצְרַיִם|from Egypt|1Sa.8.8|p
עֲלֵה|go up|1Sa.9.19|a
עִמָּם|with them|1Sa.10.6|o
זָקֵן|he was old|1Sa.8.1|a
הַגִּלְגָּל|Gilgal|1Sa.10.8|p
וְלָמָּה|and why?|1Sa.6.6|o
לָקְחוּ|they had taken|1Sa.7.14|a
לָאִישׁ|to the man|1Sa.9.7|n
הַשֶּׁמֶן|oil|1Sa.10.1|n
חֲדָשָׁה|new|1Sa.6.7|o
סַרְנֵי|the rulers of|1Sa.6.4|n
עֹלוֹת|burnt offerings|1Sa.6.15|n
בַּמֶּה|how?|1Sa.6.2|o
כָּעֵת|about this time|1Sa.9.16|n
הָאֶבֶן|the stone|1Sa.6.15|n
תִּהְיוּ|you will become|1Sa.8.17|a
וְאַנְשֵׁי|and the people of|1Sa.6.15|n
אֶלְעָזָר|Elazar|1Sa.7.1|p
מִמִּצְרָיִם|from Egypt|1Sa.10.18|p
יְחִי|may he live|1Sa.10.24|a
וַיָּבִאוּ|and they brought|1Sa.7.1|a
לִקְרָאתָם|to meet them|1Sa.9.14|o
יִקָּח|he will take|1Sa.8.11|a
הָאֲתֹנוֹת|the she-asses|1Sa.9.3|n
וַיִּלָּכֵד|and he was taken by lot|1Sa.10.21|a
וָהָלְאָה|and beyond|1Sa.10.3|o
וַתִּצְלַח|and it rushed|1Sa.10.10|a
שִׁכְמוֹ|his shoulder|1Sa.10.9|n
אָשָׁם|a guilt offering|1Sa.6.3|n
מָאָסוּ|they have rejected|1Sa.8.7|a
לַמּוֹעֵד|to the appointed time|1Sa.9.24|n
לְנָגִיד|to ruler|1Sa.9.16|n
הָעֲגָלָה|the cart|1Sa.6.8|n
שֹׁחַד|a bribe|1Sa.8.3|n
שְׁמָהּ|its name|1Sa.7.12|n
לַעֲמֹד|to stand|1Sa.6.20|o
וַיִּזְבְּחוּ|and they sacrificed|1Sa.6.15|a
הָרֹאֶה|the seer|1Sa.9.9|n
בֹּאוֹ|he comes|1Sa.9.13|o
בִּשְׂדֵה|in the region of|1Sa.6.1|n
הַלֶּחֶם|the bread|1Sa.9.7|n
וָמָעְלָה|and up -wards|1Sa.10.23|o
וּמֵעַל|and from on|1Sa.6.5|o
אַגִּיד|I will tell|1Sa.9.19|a
וַאֲכַלְתֶּם|and you will eat|1Sa.9.19|a
הַחוּצָה|to the outside|1Sa.9.26|n
רֵיקָם|empty|1Sa.6.3|o
עֹלִים|going up|1Sa.9.11|o
הֶעֱלוּ|they offered up|1Sa.6.14|a
הֵבִיאוּ|they brought|1Sa.10.27|a
כַּעֲלוֹת|when came up|1Sa.9.26|o
רְדוּ|come down|1Sa.6.21|a
וַיִּתְנַבֵּא|and he prophesied|1Sa.10.10|a
לְכֻלָּם|to all of them|1Sa.6.4|n
בִּדְרָכָיו|in his ways|1Sa.8.3|n
מָצָאוּ|they found|1Sa.9.4|a
בְּלֶכְתּוֹ|when he went|1Sa.9.9|o
וּשְׂמֹאול|and left|1Sa.6.12|n
הַפָּרוֹת|the cows|1Sa.6.7|n
וְהָיִינוּ|and we will be|1Sa.8.20|a
לִבְנִי|for my son|1Sa.10.2|n
תָּבֹאנָה|they will come|1Sa.10.7|a
כְּבֹאֲכֶם|when you come|1Sa.9.13|o
הָלַכְנוּ|we have walked|1Sa.9.6|a
וְנוֹדַע|and it will be known|1Sa.6.3|a
דַּרְכֵּנוּ|our journey|1Sa.9.6|n
תָּשִׂימוּ|you will put|1Sa.6.8|a
לְשִׁבְטֵיכֶם|to your tribes|1Sa.10.19|n
הִתְקַבְּצוּ|they had gathered together|1Sa.7.7|a
הָאֹתוֹת|the signs|1Sa.10.7|n
וַיָּרִעוּ|and they shouted|1Sa.10.24|a
הִתְיַצְּבוּ|present yourselves|1Sa.10.19|a
דּוֹד|the uncle of|1Sa.10.14|n
עָלוֹת|nursing|1Sa.6.7|o
פַּךְ|the flask of|1Sa.10.1|n
מַלְכֵּנוּ|our king|1Sa.8.20|n
אַרְצְכֶם|your land|1Sa.6.5|n
לַעֲבָדָיו|to his servants|1Sa.8.14|n
מֵאַחֲרֵיהֶם|from after them|1Sa.6.7|o
וָאַיִן|and there not|1Sa.9.4|n
בִּדְרָכֶיךָ|in your ways|1Sa.8.5|n
וְנִלְחַם|and he will fight|1Sa.8.20|a
מִתְנַבְּאִים|prophesying|1Sa.10.5|o
הַמַּעֲשִׂים|the deeds|1Sa.8.8|n
זִבְחֵי|the sacrifices of|1Sa.10.8|n
מָאֲסוּ|they have rejected|1Sa.8.7|a
בַּחוּרֵיכֶם|your young men|1Sa.8.16|n
עֲגָלָה|a cart|1Sa.6.7|n
וְלָשׂוּם|and to appoint|1Sa.8.12|o
וְיַעֲבֹר|so he may pass on|1Sa.9.27|o
לַנָּבִיא|to the prophet|1Sa.9.9|n
וְהִגִּיד|and he will tell|1Sa.9.8|a
תִּמְצְאוּן|you will find|1Sa.9.13|a
וַתַּעֲנֶינָה|and they answered|1Sa.9.12|a
לְשָׁפְטֵנוּ|to judge us|1Sa.8.5|o
מֵהַבָּמָה|from the high place|1Sa.9.25|n
מְשָׁחֲךָ|he has anointed you|1Sa.10.1|a
נֶחְבָּא|hiding himself|1Sa.10.22|o
לְמָשָׁל|a proverb|1Sa.10.12|n
בָּעֲגָלָה|on the cart|1Sa.6.7|n
מִשִּׁכְמוֹ|from his shoulder|1Sa.9.2|n
כְּהַיּוֹם|as the day|1Sa.9.13|n
וְשִׁלַּחְתִּיךָ|and I will send you away|1Sa.9.19|a
וּלְקַחְתֶּם|and you will take|1Sa.6.8|a
עַבְדֵיכֶם|your servants|1Sa.8.16|n
הַמְּקוֹמוֹת|the places|1Sa.7.16|n
וַיַּעֲנֵהוּ|and he answered him|1Sa.7.9|a
צֹאנְכֶם|your flock|1Sa.8.17|n
קִבְצוּ|gather|1Sa.7.5|a
וַיִּשְׁפְּכוּ|and they poured out|1Sa.7.6|a
וַיָּרֻצוּ|and they ran|1Sa.10.23|a
הַזֶּבַח|the sacrifice|1Sa.9.13|n
כִּשְׁלֹשִׁים|about thirty|1Sa.9.22|n
בַּעַדְכֶם|for you|1Sa.7.5|o
הַקָּדוֹשׁ|holy|1Sa.6.20|o
וְכַרְמֵיכֶם|and your vineyards|1Sa.8.15|n
וְהַגִּלְגָּל|and Gilgal|1Sa.7.16|p
וַיִּנָּגְפוּ|and they were defeated|1Sa.7.10|a
כִּכְּרוֹת|the round loaves of|1Sa.10.3|n
וַיְמָאֲנוּ|and they refused|1Sa.8.19|a
הָאָשָׁם|the guilt offering|1Sa.6.4|n`,
`לוֹ|to him|1Sa.11.5|o
שָׁאוּל|Shaul|1Sa.11.4|p
קוֹל|the sound of|1Sa.15.14|n
טוֹב|good|1Sa.15.22|o
אֲלָפִים|thousand|1Sa.13.2|n
בְּיָדוֹ|in his hand|1Sa.14.27|n
לְמֶלֶךְ|to king|1Sa.15.1|n
פֶּן|lest|1Sa.13.19|o
יִפְתָּח|Yiftach|1Sa.12.11|p
וַיֵּרֶד|and he went down|1Sa.15.12|a
לָעָם|to the people|1Sa.11.5|n
לַיְלָה|night|1Sa.14.36|n
בְּמָלְכוֹ|when he became king|1Sa.13.1|o
עֵינַי|my eyes|1Sa.12.3|n
הִגִּיד|he told|1Sa.14.1|a
הַמְּלוּכָה|the kingship|1Sa.11.14|n
וַיִּשְׁאַל|and he enquired|1Sa.14.37|a
מְעַט|a little of|1Sa.14.29|n
מְאוּמָה|anything|1Sa.12.4|n
בַּעֲבוּר|for the sake of|1Sa.12.22|n
רְאוּ|see|1Sa.14.29|a
יֹאכַל|he will eat|1Sa.14.24|a
וַיַּגִּידוּ|and they told|1Sa.11.9|a
לְכָה|come|1Sa.14.1|a
פִּיו|his mouth|1Sa.14.26|n
חָטָאנוּ|we have sinned|1Sa.12.10|a
וְאַחַר|and after|1Sa.11.7|o
הַדָּם|the blood|1Sa.14.32|n
מוּל|opposite to|1Sa.14.5|n
בַּגִּלְגָּל|at Gilgal|1Sa.13.7|p
אַהֲרֹן|Aharon|1Sa.12.6|p
פַּחַד|the dread of|1Sa.11.7|n
לְהַעֲלוֹת|to offer up|1Sa.13.10|o
אֵפוֹד|an ephod|1Sa.14.3|n
הַגִּידָה|tell|1Sa.14.43|a
הַלָּיְלָה|the night|1Sa.15.11|n
יָמִין|right|1Sa.11.2|n
נְתָנָם|he has given them|1Sa.14.10|a
תֹּאמְרוּן|you will say|1Sa.11.9|a
יוּמַת|he will be put to death|1Sa.11.13|a
תִּירָאוּ|you be afraid|1Sa.12.20|a
פִּינְחָס|Pinchas|1Sa.14.3|p
אֵינֶנּוּ|he not|1Sa.11.7|n
לְאֹהָלָיו|to his tents|1Sa.13.2|n
גֵּי|the valley of|1Sa.13.18|n
מִיִּשְׂרָאֵל|from Yisrael|1Sa.13.2|p
לָקַחְתִּי|have I taken|1Sa.12.3|a
מַצַּב|the garrison of|1Sa.13.23|n
וּדְעוּ|and know|1Sa.12.17|a
וְנֹשֵׂא|and bearer of|1Sa.14.13|o
חֲנִית|a spear|1Sa.13.19|n
עֵד|a witness|1Sa.12.5|n
רֵאשִׁית|the choicest of|1Sa.15.21|n
מִהְיוֹת|from being|1Sa.15.26|o
בְּיָדֵנוּ|in our hand|1Sa.14.10|n
קְצִיר|the harvest of|1Sa.12.17|n
יִפְנֶה|it turned|1Sa.13.17|a
וְיוֹנָתָן|and Yonatan|1Sa.13.16|p
וַיִּשְׂמַח|and he rejoiced|1Sa.11.15|a
הֶחֱרִים|he totally destroyed|1Sa.15.8|a
אָמוּת|I will die|1Sa.14.43|a
אָבוּ|they were willing|1Sa.15.9|a
בְּחַרְתֶּם|you have chosen|1Sa.12.13|a
בְּקוֹלָם|to their voice|1Sa.15.24|n
יוֹסִף|may he add|1Sa.14.44|a
וְהַבָּקָר|and the cattle|1Sa.15.9|n
מְהוּמָה|panic|1Sa.14.20|n
מַלְכְּכֶם|your king|1Sa.12.12|n
הִתְהַלַּכְתִּי|I have walked about|1Sa.12.2|a
וָאֵלֵךְ|and I went|1Sa.15.20|a
מֵאַחֲרַי|from after me|1Sa.15.11|o
בְּזֹאת|by this|1Sa.11.2|o
וְשַׂמְתִּיהָ|and I will make it|1Sa.11.2|a
הַנִּמְצְאִים|who were found|1Sa.13.15|o
יָסַף|he repeated|1Sa.15.35|a
וַיִּתְפֹּשׂ|and he seized|1Sa.15.8|a
וַיַּחְמֹל|and he had compassion|1Sa.15.9|a
אַלְפַּיִם|two thousand|1Sa.13.2|n
וַיִּבְחַר|and he chose|1Sa.13.2|a
לְעֵבֶר|to a side|1Sa.14.40|n
וַתֹּאמְרוּ|and you said|1Sa.12.12|a
וַתֵּשְׁבוּ|and you dwelt|1Sa.12.11|a
וְשׁוּב|and return|1Sa.15.25|a
נַעֲלֶה|we will go up|1Sa.14.9|a
לְאַנְשֵׁי|to the men of|1Sa.11.9|n
וּבְהַר|and in the hill country of|1Sa.13.2|n
וְנַעַבְדֶךָּ|and we will serve you|1Sa.11.1|o
לִשְׁמוּאֵל|to Shmuel|1Sa.15.11|p
עָזַבְנוּ|we have forsaken|1Sa.12.10|a
מַמְלַכְתְּךָ|your kingdom|1Sa.13.13|n
הַגִּישׁוּ|bring near|1Sa.14.34|a
כְּשֵׁשׁ|about six|1Sa.13.15|n
מוֹתוֹ|his death|1Sa.15.35|n
בִּכְנַף|on the skirt of|1Sa.15.27|n
הַשָּׁלָל|the plunder|1Sa.14.32|n
הַמַּכָּה|the slaughter|1Sa.14.14|n
מֶרִי|rebellion|1Sa.15.23|n
שׁוֹרוֹ|his ox|1Sa.14.34|n
יוֹנֵק|a suckling-child|1Sa.15.3|n
וּתְרָפִים|and teraphim|1Sa.15.23|n
צִוְּךָ|he commanded you|1Sa.13.14|a
וְאֶלֶף|and one thousand|1Sa.13.2|n
וְשֵׁשֶׁת|and six|1Sa.13.5|n
וַיִּטְבֹּל|and he dipped|1Sa.14.27|a
מִתְהַלֵּךְ|walking about|1Sa.12.2|o
וְנִשְׁלְחָה|so let us send|1Sa.11.3|o
לָקַחְתָּ|you have taken|1Sa.12.4|a
וְהִכִּיתָה|and you will attack|1Sa.15.3|a
וְנַעְבְּרָה|so let us pass over|1Sa.14.1|o
וְהָרֹאשׁ|and the company|1Sa.13.18|n
תָּסוּרוּ|you turn aside|1Sa.12.20|a
וַיִּפְקְדֵם|and he mustered them|1Sa.11.8|a
וַיּוֹשַׁע|and he delivered|1Sa.14.23|a
אֹסִפְךָ|I should destroy you|1Sa.15.6|a
כַּלּוֹתָם|they destroy|1Sa.15.18|o
מֵהָעֵבֶר|from the other side|1Sa.14.4|n
וַיִּמְאָסְךָ|and he has rejected you|1Sa.15.23|a
מִשְּׁלַל|any of the plunder of|1Sa.14.30|n
בְּיוֹנָתָן|in Yonatan|1Sa.14.39|p
חָרְדוּ|they trembled|1Sa.13.7|a
נִהְיֶה|we will be|1Sa.14.40|a
וּנְתָנָהּ|and he will give it|1Sa.15.28|a
נֵצֵא|will we go out|1Sa.11.10|a
וַיּוֹצִיאוּ|and they brought out|1Sa.12.8|a
וַנַּעֲבֹד|and we have served|1Sa.12.10|a
יְראוּ|fear|1Sa.12.24|a
כְּעֶשְׂרִים|about twenty|1Sa.14.14|n
נֶאֱסָפִים|gathering|1Sa.13.11|o
חַטָּאתִי|my sin|1Sa.15.25|n
וְגִלְעָד|and Gilad|1Sa.13.7|p
וְהִשְׁתַּחֲוֵיתִי|and I will bow down|1Sa.15.30|a
גֹּשׁוּ|draw near|1Sa.14.38|a
וַיְסַפְּרוּ|and they recounted|1Sa.11.5|a
הִתְפַּלֵּל|pray|1Sa.12.19|a
וַיָּפֻצוּ|and they were scattered|1Sa.11.11|a
בַּיָּעַר|in the forest|1Sa.14.25|n
וַיִּשְׂמָחוּ|and they were glad|1Sa.11.9|a
לְמוֹעֵד|to the appointed time of|1Sa.13.11|n
הַדְּבָשׁ|the honey|1Sa.14.27|n
וַיַּדְבְּקוּ|and they pursued closely|1Sa.14.22|a
זָקַנְתִּי|I am old|1Sa.12.2|a
הוֹאִיל|he was determined|1Sa.12.22|a`,
`שָׁם|there|1Sa.19.3|o
בְּיַד|in the hand of|1Sa.17.50|n
שְׁמוּאֵל|Shmuel|1Sa.16.1|p
מִפְּנֵי|from before|1Sa.19.10|n
בְּרִית|a covenant|1Sa.18.3|n
הַשָּׂדֶה|the field|1Sa.20.11|n
וַיִּשְׁמַע|and he heard|1Sa.17.11|a
וַיָּשֶׂם|and he put|1Sa.17.40|a
וְאָנֹכִי|and I|1Sa.16.3|o
וְדָוִד|and David|1Sa.17.12|p
אֶבֶן|a stone|1Sa.17.49|n
וַיֵּצְאוּ|and they went out|1Sa.18.30|a
עִמָּךְ|with you|1Sa.17.37|o
אֲבָנִים|stones|1Sa.17.40|n
וְהִיא|and she|1Sa.18.19|o
וּשְׁמוֹ|and his name|1Sa.17.12|n
מִיכַל|Michal|1Sa.18.20|p
רַגְלָיו|his feet|1Sa.17.6|n
וַתִּקַּח|and she took|1Sa.19.13|a
הַמַּלְאָכִים|the messengers|1Sa.19.15|n
בַּקִּיר|in the wall|1Sa.19.10|n
וַיִּגַּשׁ|and he drew near|1Sa.17.16|a
וַיָּקֻמוּ|and they arose|1Sa.17.52|a
בָּאתִי|I have come|1Sa.16.2|a
וַיַּשְׁכֵּם|and he rose early|1Sa.17.20|a
בַּמֶּלֶךְ|to the king|1Sa.18.22|n
הַחֹדֶשׁ|the new moon|1Sa.20.24|n
כְּאַחַד|like one|1Sa.17.36|n
וְלֵךְ|and go|1Sa.16.1|a
הַחֲנִית|the spear|1Sa.18.11|n
יֵלֵךְ|he will go|1Sa.17.32|a
הַחִצִּים|the arrows|1Sa.20.20|n
אֶשְׁלַח|I will send|1Sa.20.21|a
קָם|he arose|1Sa.17.48|a
וְחֵי|and life of|1Sa.20.3|o
וְשָׁמַע|and he will hear|1Sa.16.2|a
רֹעַ|the wickedness of|1Sa.17.28|n
עֵינַיִם|eyes|1Sa.16.12|n
יֵדַע|he know|1Sa.20.3|a
שֶׂה|a sheep|1Sa.17.34|n
הַמִּטָּה|the bed|1Sa.19.13|n
וְאֶתְּנָה|so let me give|1Sa.17.44|o
וּלְבֶהֱמַת|and to the animal of|1Sa.17.44|n
יְפֵה|beautiful of|1Sa.16.12|o
וַיִּרָא|and he was afraid|1Sa.18.12|a
שַׁעֲרֵי|the gates of|1Sa.17.52|n
מֵהַנְּעָרִים|from the young men|1Sa.16.18|n
וַיַּאַסְפוּ|and they gathered|1Sa.17.1|a
אֵשֵׁב|I will sit|1Sa.20.5|a
הַמַּעֲרָכָה|the battle line|1Sa.17.20|n
אֶתֶּן|I will give|1Sa.18.17|a
אַכֶּה|I will strike|1Sa.18.11|a
בְּכַפּוֹ|in his palm|1Sa.19.5|n
יִשָׁי|Yishai|1Sa.16.19|p
תֹּאַר|form|1Sa.16.18|n
וַיְבִאֵהוּ|and he brought him|1Sa.17.57|a
וַיּוֹסֶף|and he repeated|1Sa.20.17|a
מִצַּד|from the side of|1Sa.20.25|n
וּמִיַּד|and from the hand of|1Sa.17.37|n
אֵיפֹה|where?|1Sa.19.22|o
וַיַּעֲבֵר|and he made pass by|1Sa.16.9|a
נְתָנוֹ|he permitted him|1Sa.18.2|a
כַּדְּבָרִים|according to the words|1Sa.17.23|n
מֵעִמּוֹ|from with him|1Sa.18.13|o
בְּשִׂמְחָה|with joy|1Sa.18.6|n
מַעַרְכוֹת|the battle lines of|1Sa.17.10|n
מִתַּעְרָהּ|from its sheath|1Sa.17.51|n
וַיִּרְאֶה|and he saw|1Sa.17.42|a
וְלִי|and to me|1Sa.18.8|o
וַתָּשֶׂם|and she put|1Sa.19.13|a
וַתַּגֵּד|and she told|1Sa.19.11|a
שָׁלֹם|peace|1Sa.16.4|n
מַרְאֵהוּ|his appearance|1Sa.16.7|n
בְּאַהֲבָתוֹ|in his love|1Sa.18.3|n
וַהֲסִרֹתִי|and I will remove|1Sa.17.46|a
וַיִּקְרַב|and he drew near|1Sa.17.48|a
הַשֻּׁלְחָן|the table|1Sa.20.34|n
מֵהַכּוֹת|from striking down|1Sa.17.57|o
בַּצֹּאן|the flock|1Sa.16.11|n
הַקָּטָן|the young|1Sa.16.11|o
וַיִּטֹּשׁ|and he left|1Sa.17.20|a
חֵרֵף|he has defied|1Sa.17.26|a
מְנַגֵּן|playing an instrument|1Sa.18.10|o
הָעִזִּים|goat hair|1Sa.19.13|n
הַעֲלוּ|bring up|1Sa.19.15|a
אָזְנֶךָ|your ear|1Sa.20.12|n
נִשְׁבַּעְנוּ|we have sworn an oath|1Sa.20.42|a
מְשִׁיחוֹ|his anointed|1Sa.16.6|n
גָּבְהוֹ|his height|1Sa.17.4|n
הַצִּנָּה|the body shield|1Sa.17.7|n
טָהוֹר|clean|1Sa.20.26|o
וְכוֹבַע|and a helmet of|1Sa.17.5|n
תָּבִיא|you will bring|1Sa.17.18|a
שְׁלַח|send|1Sa.20.31|a
מִמְּלֹךְ|from reigning|1Sa.16.1|o
בֵּינֵיהֶם|between them|1Sa.17.3|o
בְּמֵאָה|for a hundred|1Sa.18.25|n
בְּשָׂרְךָ|your flesh|1Sa.17.44|n
אֹהֵב|loving|1Sa.18.16|o
הַמָּוֶת|death|1Sa.20.3|n
קַשְׁתּוֹ|his bow|1Sa.18.4|n
נַגֵּן|to play|1Sa.16.18|o
וְהַדָּבָר|and the matter|1Sa.20.23|n
דִּבַּרְנוּ|we have spoken|1Sa.20.23|a
וְנֵצֵא|so we may go out|1Sa.20.11|o
יַכֶּנּוּ|he will strike him down|1Sa.17.25|a
וְהִכִּתִיו|and I struck it|1Sa.17.35|a
וַיַּעֲבִרֵהוּ|and he made pass by him|1Sa.16.8|a
בָּאֵלֶּה|these|1Sa.16.10|o
וַיִּכְרָת|and he cut off|1Sa.17.51|a
מְצָא|find|1Sa.20.21|a
לְאַחֶיךָ|to your brothers|1Sa.17.17|n
וַיִּפָּקֵד|and it was empty|1Sa.20.25|a
יַצִּילֵנִי|he will deliver me|1Sa.17.37|a
וְגָלִיתִי|and I will uncover|1Sa.20.12|a
בְּאֹיְבֵי|on enemies of|1Sa.18.25|o
נִשְׁאַל|he asked for himself|1Sa.20.6|a
וַיֶּאֱהָבֵהוּ|and he loved him|1Sa.16.21|a
לִיהוֹנָתָן|to Yonatan|1Sa.20.13|p
בַּזָּבַח|at the sacrifice|1Sa.16.3|n
וּבַקִּיר|and the wall|1Sa.18.11|n
חַסְדְּךָ|your covenant loyalty|1Sa.20.15|n
וַיַּלְבֵּשׁ|and he clothed|1Sa.17.38|a
וּבַחֲנִית|and with spear|1Sa.17.45|n
יָרָה|he shot|1Sa.20.36|a
מַעַרְכֹת|the battle lines of|1Sa.17.8|n
מַעֲרָכָה|battle line|1Sa.17.21|n
וַיִּשַׁר|and it was pleasing|1Sa.18.20|a
וְנִגֵּן|and he will play|1Sa.16.16|a
הִתְחַתֵּן|be son-in-law|1Sa.18.22|a
לְהִתְחַתֵּן|to be son-in-law|1Sa.18.26|o
וַיָּטֶל|and he threw|1Sa.18.11|a
וַיְשִׁבֻהוּ|and they brought him back|1Sa.17.30|a
וַתֵּצֶאנָה|and they came out|1Sa.18.6|a
אֶשְׁלָחֲךָ|I will send you|1Sa.16.1|a
שַׁלְּחֵנִי|let me go|1Sa.20.29|a
תִּקָּח|you will take|1Sa.17.18|a
בְּעַבְדּוֹ|against his servant|1Sa.19.4|n
עוֹדֶנִּי|I still|1Sa.20.14|o
רֹאשְׁךָ|your head|1Sa.17.46|n
וַיְסִרֵם|and he removed them|1Sa.17.39|a
עֲוֹנִי|my iniquity|1Sa.20.1|n
אָף|anger|1Sa.20.34|n
מַלֵּא|fill|1Sa.16.1|a
זַרְעִי|my offspring|1Sa.20.42|n
רֻץ|run|1Sa.20.36|a
הִתְקַדְּשׁוּ|consecrate yourselves|1Sa.16.5|a
פַּעֲמָיִם|two times|1Sa.18.11|n
וְהַשְּׁלִשִׁי|and the third|1Sa.17.13|o
שְׁלִשִׁים|third|1Sa.19.21|o
כְּתֵפָיו|his shoulders|1Sa.17.6|n
מֵאֵצֶל|from beside|1Sa.20.41|n
וַיֶּחֶרְדוּ|and they trembled|1Sa.16.4|a
לְהִנָּקֵם|to avenge himself|1Sa.18.25|o
מִמָּחֳרַת|from the next day of|1Sa.20.27|n
וּמִשְׁקַל|and the weight of|1Sa.17.5|n
הַמְּעִיל|the robe|1Sa.18.4|n
עֶגְלַת|a heifer of|1Sa.16.2|n`,
`הָאָרֶץ|the land|1Sa.21.12|n
לָךְ|to you|1Sa.24.12|o
חַי|life|1Sa.25.26|o
אֹתִי|me|1Sa.23.12|o
עָלַי|on me|1Sa.22.8|o
גָּד|Gad|1Sa.22.5|p
יָדַעְתִּי|I know|1Sa.24.21|a
מִזֶּה|from this|1Sa.23.26|o
הַצֹּאן|the flock|1Sa.25.16|n
בְּנִי|my son|1Sa.22.8|n
קוּם|arise|1Sa.23.4|a
וַאֲנָשָׁיו|and his men|1Sa.23.5|n
בְּיָדִי|in my hand|1Sa.21.4|n
וַיִּשְׁמְעוּ|and they heard|1Sa.22.1|a
בַּעֲלֵי|the citizens of|1Sa.23.11|n
וְשָׁאוּל|and Shaul|1Sa.22.6|p
וְעָשִׂיתָ|and you will do|1Sa.24.5|a
וַיִּלָּחֶם|and he fought|1Sa.23.5|a
בִּשְׁמִי|in my name|1Sa.25.5|n
מָאתַיִם|two hundred|1Sa.25.18|n
מַכָּה|a defeat|1Sa.23.5|n
הַמְּעָרָה|the cave|1Sa.24.4|n
וַתָּקָם|and she arose|1Sa.25.41|a
אֹתָךְ|you|1Sa.25.34|o
וַיִּמָּלֵט|and he escaped|1Sa.22.1|a
וַתֵּרֶא|and she saw|1Sa.25.23|a
מֵאִישׁ|from man|1Sa.22.19|n
יַגִּיד|he will tell|1Sa.22.22|a
בְּמִדְבַּר|in the wilderness of|1Sa.23.14|n
וְאַף|and indeed?|1Sa.21.6|o
נְעָרִים|young men|1Sa.25.5|n
בְּלִיַּעַל|worthlessness|1Sa.25.17|n
בָּזֶה|in this|1Sa.21.10|o
רֶשַׁע|wickedness|1Sa.24.14|n
וְאוּלָם|and but|1Sa.25.34|o
לְשַׁחֵת|to destroy|1Sa.23.10|o
כְּנַף|the skirt of|1Sa.24.5|n
וּבֶן|and son of|1Sa.22.13|n
הַחַיִּים|the living|1Sa.25.29|o
וַחֲמוֹר|and donkey|1Sa.22.19|n
אַחֶרֶת|another|1Sa.21.10|o
וַיִּרְדֹּף|and he pursued|1Sa.23.25|a
אֲבִיגַיִל|Avigayil|1Sa.25.18|p
בְּדָמִים|in blood|1Sa.25.26|n
צֹאנוֹ|his sheep|1Sa.25.2|n
עָלָי|on me|1Sa.21.16|o
יֹסִיף|may he add|1Sa.25.22|a
וַיִּסְפְּדוּ|and they mourned|1Sa.25.1|a
בַּמְּעָרָה|in the cave|1Sa.24.11|n
גָּלְיָת|Golyat|1Sa.21.10|p
וְשָׁפַט|and he will judge|1Sa.24.16|a
שְׁמֹנִים|eighty|1Sa.22.18|n
יְבַקֵּשׁ|he seeks|1Sa.22.23|a
בַּכַּרְמֶל|in Carmel|1Sa.25.2|p
מִבּוֹא|from coming|1Sa.25.26|o
לְקַחְתָּהּ|to take her|1Sa.25.39|o
אָזְנִי|my ear|1Sa.22.8|n
אֲמָתְךָ|your maidservant|1Sa.25.24|n
הָאֵפוֹד|the ephod|1Sa.21.10|n
וּשְׁמַע|and hear|1Sa.25.24|a
תִּקַּח|you will take|1Sa.21.10|a
מִמֶּךָּ|from you|1Sa.24.13|o
וְלֵב|and the heart of|1Sa.25.36|n
דְּלָתַיִם|doors|1Sa.23.7|n
בַּמְּצָדוֹת|in the strongholds|1Sa.23.14|n
דַּע|know|1Sa.24.12|a
בְּעֵינֵיהֶם|in their view|1Sa.21.14|n
שָׂדוֹת|fields|1Sa.22.7|n
רֹדֵף|pursuing|1Sa.24.15|o
חֹל|profaneness|1Sa.21.5|o
הַפָּנִים|the presence|1Sa.21.7|n
אֵדַע|I will know|1Sa.22.3|a
וְגָדוֹל|and great|1Sa.25.36|o
יֹרְדִים|going down|1Sa.25.20|o
וְיַגִּידוּ|so they may tell|1Sa.25.8|o
הִגַּדְתָּ|you have told|1Sa.24.19|a
מְקוֹמוֹ|his place|1Sa.23.22|n
כָּלְתָה|it has been determined|1Sa.25.17|a
בְּגִבְעַת|on the hill of|1Sa.23.19|n
נִצָּבִים|standing|1Sa.22.6|o
שִׁלְשֹׁם|three days ago|1Sa.21.6|n
וּבְרִיחַ|and bar|1Sa.23.7|n
לְדַרְכָּם|to their way|1Sa.25.12|n
מֵרָעָה|from evil|1Sa.25.39|n
לִקְרָאתָהּ|to meet her|1Sa.25.20|o
וּפְגַע|and fall|1Sa.22.18|a
וַחֲנִיתוֹ|and his spear|1Sa.22.6|n
בָּד|linen|1Sa.22.18|n
לוּלֵי|if not|1Sa.25.34|o
וַיַּנְחֵם|and he led them|1Sa.22.4|a
וְיָדִי|and my hand|1Sa.24.13|n
לָזֶה|of this|1Sa.21.12|o
רָאָהוּ|has he seen him|1Sa.23.22|a
לַאֲנָשָׁיו|to his men|1Sa.24.7|n
בַּכֹּהֲנִים|on the kohanim|1Sa.22.18|n
הִגִּידָה|she told|1Sa.25.19|a
אֲדֹנֵינוּ|our master|1Sa.25.14|n
לַנְּעָרִים|to the young men|1Sa.25.5|n
שָׁמַרְתִּי|I have guarded|1Sa.25.21|a
נִפְקַד|it has been missing|1Sa.25.7|a
לִשְׁאָל|to enquire|1Sa.22.15|o
הִשָּׁבְעָה|swear an oath|1Sa.24.22|a
מַהֲרָה|make haste|1Sa.23.27|a
וַיֶּחֱרַד|and he trembled|1Sa.21.2|a
וַיַּחְגְּרוּ|and they girded on|1Sa.25.13|a
לְאֹרֵב|to an ambusher|1Sa.22.8|o
לְאֶבְיָתָר|to Evyatar|1Sa.22.22|p
מֵהַמְּעָרָה|from the cave|1Sa.24.8|n
קְשַׁרְתֶּם|you have conspired|1Sa.22.8|a
מְעִילְךָ|your robe|1Sa.24.12|n
וַיֵּלַךְ|and he went|1Sa.21.1|a
וְנִתְּנָה|and it will be given|1Sa.25.27|a
שְׁבָה|remain|1Sa.22.23|a
וַיְשַׁמַּע|and he summoned|1Sa.23.8|a
אָתְּ|you|1Sa.25.33|o
קָח|take|1Sa.21.10|a
כֶּן|so|1Sa.25.25|o
יִמְצָא|he will find|1Sa.24.20|a
מֵהַמִּדְבָּר|from the wilderness|1Sa.25.14|n
וְהוֹשַׁעְתָּ|and you will deliver|1Sa.23.2|a
וּלְבַקֵּשׁ|and to seek|1Sa.25.29|o
בִּלְבָבוֹ|in his heart|1Sa.21.13|n
בְּאָזְנֶיךָ|in your ears|1Sa.25.24|n
לְבַדֶּךָ|to alone you|1Sa.21.2|n
מִסְתַּתֵּר|hiding himself|1Sa.23.19|o
בֹּרֵחַ|fleeing|1Sa.22.17|o
מִיִּזְרְעֶאל|from Yizre’el|1Sa.25.43|p
מְעָרַת|the cave of|1Sa.22.1|n
רִיבִי|my case|1Sa.24.16|n
הַכַּרְמֶלָה|to Carmel|1Sa.25.40|p
הַבְּרָכָה|the blessing|1Sa.25.27|n
וָשֶׂה|and sheep|1Sa.22.19|n
וַתָּחָס|and it looked with compassion|1Sa.24.11|a
הַגֳּרָנוֹת|the threshing floors|1Sa.23.1|n
מִקְנֵיהֶם|their livestock|1Sa.23.5|n
בַּמְּצוּדָה|in the stronghold|1Sa.22.5|n`,
`וַיָּבֹא|and he came|1Sa.30.3|a
וְגַם|and also|1Sa.28.23|o
לָנוּ|to us|1Sa.30.23|o
לָלֶכֶת|to go|1Sa.29.11|o
בְּכֹל|in all|1Sa.30.16|n
וַיַּעֲמֹד|and he stood|1Sa.26.13|a
אִתִּי|with me|1Sa.26.6|o
בָּנָיו|his sons|1Sa.30.6|n
כֵּלָיו|his armor|1Sa.31.4|n
הַחֶרֶב|the sword|1Sa.31.4|n
אֶבְיָתָר|Evyatar|1Sa.30.7|p
הַמַּמְלָכָה|the kingdom|1Sa.28.17|n
אֵי|where?|1Sa.26.16|o
וְלַאֲשֶׁר|and for who|1Sa.30.27|o
מָצָאתִי|I have found|1Sa.27.5|a
מִיּוֹם|from day|1Sa.29.3|n
אֲדֹנָיו|his master|1Sa.29.4|n
עֲמָלֵק|Amalek|1Sa.30.18|p
כֹּחַ|strength|1Sa.28.20|n
חֲרוֹן|the burning of|1Sa.28.18|n
דְּבָרֶיךָ|your words|1Sa.28.21|n
כָּלֵב|Kalev|1Sa.30.14|p
מֵעָלַי|from with me|1Sa.28.15|o
לִיהוּדָה|to Yehudah|1Sa.30.14|p
בְּדָוִד|in David|1Sa.27.12|p
וַיֹּאכַל|and he ate|1Sa.30.11|a
תֵּדַע|you will know|1Sa.28.1|a
אֲחִי|the brother of|1Sa.26.6|n
וַתָּשָׁב|and it returned|1Sa.30.12|a
אֲדֹנֵיכֶם|your master|1Sa.26.16|n
הָעֶרֶב|the evening|1Sa.30.17|n
וְלִפְנֵי|and before|1Sa.28.25|n
וּנְשֵׁיהֶם|and their wives|1Sa.30.3|n
בְּיִזְרְעֶאל|in Yizre’el|1Sa.29.1|p
שִׁפְחָתְךָ|your maidservant|1Sa.28.21|n
וּבָנוֹת|and daughters|1Sa.30.19|n
בְּחוֹמַת|on the wall of|1Sa.31.10|n
מְרַאֲשֹׁתָיו|his place of head|1Sa.26.7|n
פַּעַם|a time|1Sa.26.8|n
מַחֲנֵיהֶם|their armies|1Sa.28.1|n
הַגְּדוּד|the marauding band|1Sa.30.8|n
אָבוֹא|I will go|1Sa.29.8|a
אֹכְלִים|eating|1Sa.30.16|o
וַיִּכְרְתוּ|and they cut off|1Sa.31.9|a
נִמְלַט|he escaped|1Sa.30.17|a
וַתְּמַהֵר|and she made haste|1Sa.28.24|a
אֵלָיִךְ|to you|1Sa.28.8|o
וּמֵאֶרֶץ|and from the land of|1Sa.30.16|n
נְשֵׁי|the wives of|1Sa.30.5|n
וַיִּמְצְאוּ|and they found|1Sa.30.11|a
הָאֹבוֹת|the necromancers|1Sa.28.3|n
בְּעֵינָי|in my view|1Sa.26.24|n
נִתֵּן|we will give|1Sa.30.22|a
צֵאתְךָ|going you out|1Sa.29.6|o
בַּדָּרֶךְ|on the way|1Sa.28.22|n
בֶּהָרִים|in the mountains|1Sa.26.20|n
נֹפְלִים|fallen|1Sa.31.8|o
בַּקְּשׁוּ|seek|1Sa.28.7|a
וְיִתֵּן|so he may give|1Sa.28.19|o
וַיִּשְׂרְפוּ|and they burned|1Sa.31.12|a
וַיֹּאכֵלוּ|and they ate|1Sa.28.25|a
הַגִּישָׁה|bring near|1Sa.30.7|a
הַיִּדְּעֹנִים|the soothsayers|1Sa.28.3|n
בִּמְשִׁיחַ|on the anointed of|1Sa.26.9|n
אוֹב|necromancy|1Sa.28.7|n
צַפַּחַת|the jug of|1Sa.26.11|n
מֵהַיּוֹם|from the day|1Sa.30.25|n
נְתָנְךָ|he gave you|1Sa.26.23|a
וַיְשַׁלְּחוּ|and they sent|1Sa.31.9|a
לְדַרְכּוֹ|to his way|1Sa.26.25|n
הַדָּרֶךְ|the way|1Sa.26.3|n
וּבַמֶּה|and how?|1Sa.29.4|o
וָאָשִׂים|and I have put|1Sa.28.21|a
רוּחוֹ|his spirit|1Sa.30.12|n
לְזִקְנֵי|to elders of|1Sa.30.26|o
תּוּכָל|you will prevail|1Sa.26.25|a
וּבְגָדִים|and clothes|1Sa.27.9|n
וַיִּתְחַפֵּשׂ|and he disguised himself|1Sa.28.8|a
וּבָנָיו|and his sons|1Sa.31.7|n
וּבְעֵינֵי|and in the eyes of|1Sa.29.6|n
סְבִיבֹתָיו|around him|1Sa.26.5|n
עָנָהוּ|he answered him|1Sa.28.6|a
וַיִּקָּבְצוּ|and they gathered together|1Sa.28.4|a
וְאֵי|and where?|1Sa.30.13|o
הַסְּרָנִים|the rulers|1Sa.29.6|n
עֲצַבֵּיהֶם|their idols|1Sa.31.9|n
פַּת|a piece of|1Sa.28.22|n
וּבֹאֲךָ|and coming in you|1Sa.29.6|o
בֹּאֲךָ|coming in you|1Sa.29.6|o
הֵמִיתוּ|they had killed|1Sa.30.2|a
בְּרָאשֵׁי|by the heads of|1Sa.29.4|n
וַיֹּרִדֵהוּ|and he took him down|1Sa.30.16|a
הִכְרִית|he has cut off|1Sa.28.9|a
עָנָנִי|he has answered me|1Sa.28.15|a
וַיִּשְׁמֹר|and he has kept|1Sa.30.23|a
וַיִּקְבְּצוּ|and they gathered together|1Sa.28.1|a
בְּחוּרֵי|chosen of|1Sa.26.2|o
הָאֵפֹד|the ephod|1Sa.30.7|n
וּבְלִיַּעַל|and worthlessness|1Sa.30.22|n
בַּחֲלֹמוֹת|by dreams|1Sa.28.6|n
יוֹמוֹ|his day|1Sa.26.10|n
לַדָּבָר|to the matter|1Sa.30.24|n
מִיָּדֶךָ|from your hand|1Sa.28.17|n
וָמֵת|and he will die|1Sa.26.10|a
לַצָּבָא|for war|1Sa.28.1|n
חַרְבְּךָ|your sword|1Sa.31.4|n
בְּנַפְשִׁי|on my life|1Sa.28.9|n
בְּקוֹלֶךָ|to your voice|1Sa.28.21|n
וּבְנֹתֵיהֶם|and their daughters|1Sa.30.3|n
וְלַאֲלָפִים|and to thousands|1Sa.29.2|n
וּשְׁלֹשֶׁת|and three|1Sa.31.6|n
וְנִלְחַמְתִּי|and I will fight|1Sa.29.8|a
הַמִּדְבָּרָה|to the wilderness|1Sa.26.3|n
צִדְקָתוֹ|his righteousness|1Sa.26.23|n
לְרֵעֲךָ|to your neighbor|1Sa.28.17|n
עַצְמֹתֵיהֶם|their bones|1Sa.31.13|n
סִגַּר|he has delivered up|1Sa.26.8|a
אָרַע|I will do harm|1Sa.26.21|a
מֵרָחֹק|from a distance|1Sa.26.13|o
בַּחֲנִית|with the spear|1Sa.26.8|n
וּמָחָר|and tomorrow|1Sa.28.19|n
לְבַשֵּׂר|to bear news|1Sa.31.9|o
וַיִּקְצְפוּ|and they were angry|1Sa.29.4|a
הַמִּקְנֶה|the livestock|1Sa.30.20|n
וַיַּכֵּר|and he recognized|1Sa.26.17|a`,
`הִנֵּה|here|2Sa.1.18|o
אֶתְכֶם|you|2Sa.4.11|o
דִּבְרֵי|the words of|2Sa.3.8|n
הַבַּיִת|the house|2Sa.4.6|n
לָהּ|to her|2Sa.6.23|o
אַבְשָׁלוֹם|Avshalom|2Sa.3.3|p
הָאִשָּׁה|the woman|2Sa.3.8|n
וַתְּהִי|and it was|2Sa.2.17|a
הַמִּלְחָמָה|war|2Sa.3.6|n
אַבְנֵר|Avner|2Sa.2.12|p
בְּבֵית|in the house of|2Sa.3.6|n
אֵיךְ|how|2Sa.1.19|o
חַיִל|strength|2Sa.2.7|n
לְעֵינֵי|to the eyes of|2Sa.6.20|n
וַיַּכֵּהוּ|and he struck him down|2Sa.1.15|a
נַפְשֶׁךָ|your self|2Sa.3.21|n
חִירָם|Chiram|2Sa.5.11|p
שׁוּב|return|2Sa.3.16|a
תְּנָה|give|2Sa.3.14|a
שְׁלֹשׁ|three|2Sa.2.31|n
לְהָמִית|to kill|2Sa.3.37|o
וַיַּכֵּם|and he struck them down|2Sa.5.20|a
וִיהוֹנָתָן|and Yonatan|2Sa.1.4|p
אֶחָיו|his brothers|2Sa.3.8|n
נָפְלוּ|they have fallen|2Sa.1.19|a
הַנְּעָרִים|the young men|2Sa.2.14|n
וַיֹּסֶף|and he repeated|2Sa.2.22|a
וּדְבַר|and the word of|2Sa.3.17|n
וַיֵּדַע|and he knew|2Sa.5.12|a
בְּגִבְעוֹן|at Givon|2Sa.3.30|p
בְּרוֹשִׁים|fir trees|2Sa.6.5|n
הֹלְכִים|going|2Sa.3.1|o
הַבְּרֵכָה|the pool|2Sa.2.13|n
הָיִיתָ|you were|2Sa.5.2|a
לִשְׁלֹחַ|to stretch out|2Sa.1.14|o
מֵעַבְדֵי|from the servants of|2Sa.2.15|n
וֶאֱמֶת|and faithfulness|2Sa.2.6|n
נָשָׁיו|his wives|2Sa.2.2|n
וַיִּזְבַּח|and he sacrificed|2Sa.6.13|a
מְשִׁיחַ|the anointed of|2Sa.1.14|n
בְּקֶבֶר|in the tomb of|2Sa.2.32|n
וְקַח|and take|2Sa.2.21|a
יָדֶךָ|your hand|2Sa.3.34|n
וְאַבְנֵר|and Avner|2Sa.2.8|p
וְנָתָן|and Natan|2Sa.5.14|p
מִיֶּדְכֶם|from your hand|2Sa.4.11|n
מֵאַחֲרָיו|from after him|2Sa.2.21|o
וַיִּקְבְּרֻהוּ|and they buried him|2Sa.2.32|a
בְּאַחַת|in one of|2Sa.2.1|n
אָחִיךָ|your brother|2Sa.2.22|n
הַמַּגִּיד|who had told|2Sa.1.5|o
תֶּחֱזַקְנָה|let them be strong|2Sa.2.7|a
מָרָה|bitter|2Sa.2.26|o
לְמִי|to whom?|2Sa.3.12|o
קֶבֶר|the grave of|2Sa.3.32|n
לָקָחוּ|they took|2Sa.4.12|a
מְבַקְשִׁים|seeking|2Sa.3.17|o
אֱדֹם|Edom|2Sa.6.11|p
אַחֲרֶיהָ|her after|2Sa.3.16|o
מָלָךְ|he reigned|2Sa.2.10|a
בִּקֵּשׁ|he sought|2Sa.4.8|a
לְאַבְנֵר|to Avner|2Sa.3.8|p
וַיִּמְשְׁחוּ|and they anointed|2Sa.2.4|a
קָשָׁה|severe|2Sa.2.17|o
נִשְׁעָן|leaning|2Sa.1.6|o
וּשְׁלֹמֹה|and Shlomo|2Sa.5.14|p
לְיוֹאָב|to Yoav|2Sa.3.23|p
וַיְכַל|and he finished|2Sa.6.18|a
וְשִׁשָּׁה|and six|2Sa.2.11|n
הָעָרֶב|the evening|2Sa.1.12|n
צִוָּהוּ|he had commanded him|2Sa.5.25|a
וַיִּתְקַבְּצוּ|and they gathered together|2Sa.2.25|a
הֱיִיתֶם|you were|2Sa.3.17|a
וְלָדַעַת|and to know|2Sa.3.25|o
רֹאשֶׁךָ|your head|2Sa.1.16|n
מִדַּם|from the blood of|2Sa.1.22|n
מִדְּמֵי|from the blood of|2Sa.3.28|n
נְטֵה|turn aside|2Sa.2.21|a
קָבְרוּ|they buried|2Sa.2.4|a
בַּגִּבְעָה|on the hill|2Sa.6.3|n
הַיָּמִין|the right|2Sa.2.19|n
זְרֹעוֹ|his arm|2Sa.1.10|n
חֶבְרוֹנָה|to Chevron|2Sa.5.1|p
גָּרִים|sojourners|2Sa.4.3|o
מָשְׁחוּ|people had anointed|2Sa.5.17|a
בְּמִסְפָּר|by number|2Sa.2.15|n
וַיִּנָּטְשׁוּ|and they were spread out|2Sa.5.18|a
וַאֲבִיגַיִל|and Avigayil|2Sa.2.2|p
תְּאַוֶּה|it desires|2Sa.3.21|a
נִשְׁקְפָה|she looked down|2Sa.6.16|a
בְּשֹׂרָה|good news|2Sa.4.10|n
וּבֵיתוֹ|and his household|2Sa.2.3|n
וְאִתּוֹ|and with him|2Sa.3.20|o
אִשְׁתִּי|my wife|2Sa.3.14|n
אֶכְרֹת|I will make|2Sa.3.13|a
בֵּרַךְ|he has blessed|2Sa.6.12|a
וַיִּבְרְחוּ|and they fled|2Sa.4.3|a
וּשְׁלָמִים|and peace offerings|2Sa.6.17|n
כֶּלֶב|a dog|2Sa.3.8|n
נְקָמוֹת|vengeance|2Sa.4.8|n
וְהֵנָּה|and they|2Sa.4.6|o
מִמּוּל|from the in front of|2Sa.5.23|n
וַיָּשֹׁב|and he returned|2Sa.3.16|a
וַיְמִתֻהוּ|and they killed him|2Sa.4.7|a
וַיַּכֻּהוּ|and they struck him|2Sa.4.6|a
וַיִּשָּׂאֻהוּ|and they carried it|2Sa.6.3|a
וְיִכְרְתוּ|so they may make|2Sa.3.21|o
לָסוּר|to turn aside|2Sa.2.21|o
וַעֲצֵי|and the trees of|2Sa.5.11|n
רַגְלָיִם|feet|2Sa.4.4|n
וַיַּטֵּהוּ|and he turned aside him|2Sa.3.27|a
בִּבְגָדָיו|on his garments|2Sa.1.11|n
בָּמוֹתֶיךָ|your high places|2Sa.1.19|n
וְחָרָשֵׁי|and the craftsmen of|2Sa.5.11|n
הַעִוְרִים|the blind|2Sa.5.6|o
פָּרַץ|he has burst through|2Sa.5.20|a
וָאֲבִיאֵם|and I brought them|2Sa.1.10|a
וָבָיְתָה|and to inside|2Sa.5.9|n
וּלְשָׁאוּל|and to Shaul|2Sa.3.7|p
וְחַרְבּוֹ|and his sword|2Sa.2.16|n
וּמָלַכְתָּ|and you will reign|2Sa.3.21|a
הִנְנוּ|we here|2Sa.5.1|o
אֲחִיהֶם|their brother|2Sa.3.30|n
וַיַּחֲזִקוּ|and they took hold|2Sa.2.16|a
וַיִּוָּלְדוּ|and they were born|2Sa.3.2|a
יֻלְּדוּ|they were born|2Sa.3.5|a
אֹיְבַי|my enemies|2Sa.5.20|o
מִמַּחֲנֵה|from the camp of|2Sa.1.3|n
מִבִּנְיָמִן|of Binyamin|2Sa.2.31|p
בִּגְדֵיכֶם|your garments|2Sa.3.31|n
לִבְכּוֹת|to weep|2Sa.3.34|o
וְהַשֶּׁמֶשׁ|and the sun|2Sa.2.24|n
בַּשָּׁמֶן|with oil|2Sa.1.21|n
יְמִינְךָ|your right|2Sa.2.21|n
וַיִּקְרָעֵם|and he tore them|2Sa.1.11|a
פְּגַע|fall|2Sa.1.15|a
וְהַשְּׁלָמִים|and the peace offerings|2Sa.6.18|n
וְהָרְבִיעִי|and the fourth|2Sa.3.4|o
וּמִיכַל|and Michal|2Sa.6.16|p
וּמִשְׁנֵהוּ|and his second|2Sa.3.3|n
וַיָּצֻמוּ|and they fasted|2Sa.1.12|a
מִנְּשָׁרִים|more than eagles|2Sa.1.23|n
בְּכוֹרוֹ|his firstborn|2Sa.3.2|n
בְּרֵכַת|the pool of|2Sa.2.13|n`,
`דְּבַר|the word of|2Sa.7.4|n
יָדוֹ|his hand|2Sa.8.3|n
הָרַע|the evil|2Sa.12.9|o
שְׁמוֹ|his name|2Sa.12.24|n
הֹלֵךְ|going|2Sa.12.23|o
וְעָשָׂה|and he will do|2Sa.12.18|a
הַזָּהָב|gold|2Sa.8.7|n
עָשִׂיתָ|you have done|2Sa.7.21|a
לִבּוֹ|his heart|2Sa.7.27|n
מִסָּבִיב|from round about|2Sa.7.1|n
נֶגֶד|before|2Sa.12.12|o
אֲרָזִים|cedar|2Sa.7.2|n
וַיִּשְׁתַּחוּ|and he bowed down|2Sa.9.8|a
הַיֶּלֶד|the child|2Sa.12.15|n
לַעֲבָדִים|servants|2Sa.8.2|n
וְיוֹאָב|and Yoav|2Sa.8.16|p
וּלְכָל|and to all|2Sa.9.9|n
וְזֹאת|and this|2Sa.7.19|o
וּכְלֵי|and the articles of|2Sa.8.10|n
לְהוֹשִׁיעַ|to deliver|2Sa.10.11|o
יָחַד|together|2Sa.10.15|n
הָלָךְ|he went|2Sa.8.6|a
לִשְׁמִי|for my name|2Sa.7.13|n
לְעַמִּי|for my people|2Sa.7.10|n
וְאֶחָד|and one|2Sa.12.1|n
הַשָּׁעַר|the gate|2Sa.10.8|n
וַתְּדַבֵּר|and you have spoken|2Sa.7.19|a
הוֹצִיא|he brought out|2Sa.12.30|a
מָצָא|he has found|2Sa.7.27|a
הַגִּבֹּרִים|the warriors|2Sa.10.7|n
וּבְעַד|and for|2Sa.10.12|o
בֶּאֱדוֹם|in Edom|2Sa.8.14|p
נָגִיד|ruler|2Sa.7.8|n
בֵּיתְךָ|your house|2Sa.7.16|n
חֲזַק|be strong|2Sa.10.12|a
יְקָרָה|precious|2Sa.12.30|o
וּבָנֶיךָ|and your sons|2Sa.9.10|n
קְטַנָּה|small|2Sa.12.3|o
וּבְיָדוֹ|and in his hand|2Sa.8.10|n
וַיְבַקֵּשׁ|and he sought|2Sa.12.16|a
אֹיְבֵי|enemies of|2Sa.12.14|o
שֻׁלְחַן|the table of|2Sa.9.13|n
וַיְשַׁלְּחֵם|and he sent them away|2Sa.10.4|a
בַּאֲרָם|among Aram|2Sa.8.5|p
מֵהָאָרֶץ|from the ground|2Sa.12.20|n
עֲטֶרֶת|the crown of|2Sa.12.30|n
יוֹדֵעַ|knowing|2Sa.12.22|o
מֵקִים|about to raise up|2Sa.12.11|o
לְבַדָּם|to alone them|2Sa.10.8|n
עַוְלָה|injustice|2Sa.7.10|n
עִמָּדִי|with me|2Sa.10.2|o
מִפָּנֶיךָ|from before you|2Sa.7.9|n
הִכִּיתָ|you struck down|2Sa.12.9|a
הַגְּדֹלִים|the great|2Sa.7.9|o
מִלְחֲמוֹת|the wars of|2Sa.8.10|n
אֱסֹף|gather|2Sa.12.28|a
הַתְּפִלָּה|the prayer|2Sa.7.27|n
עֵקֶב|consequence|2Sa.12.6|n
אֲרַם|Aram|2Sa.8.5|p
וְלַעֲשׂוֹת|and to do|2Sa.7.23|o
וְאֶעֱשֶׂה|so I may do|2Sa.9.1|o
וָאֶתְּנָה|and I gave|2Sa.12.8|a
נָשֶׁיךָ|your wives|2Sa.12.11|n
וַאֲרוֹן|and the holy ark of|2Sa.7.2|n
וַיַּהֲרֹג|and he killed|2Sa.10.18|a
מַמְלַכְתּוֹ|his kingdom|2Sa.7.12|n
וְצָדוֹק|and Tzadok|2Sa.8.17|p
וַיַּעַרְכוּ|and they deployed|2Sa.10.8|a
מַלְכָּם|their king|2Sa.12.30|n
וַיְבִיאֵם|and he brought them|2Sa.8.7|a
וְהַזָּהָב|and the gold|2Sa.8.11|n
בִּלְבָבְךָ|in your heart|2Sa.7.3|n
וַיַּעֲרֹךְ|and he deployed|2Sa.10.9|a
נְצִבִים|garrisons|2Sa.8.6|n
וְאֹתוֹ|and him|2Sa.12.9|o
שְׁבוּ|remain|2Sa.10.5|a
אֹכֵל|eating|2Sa.9.11|o
וַהֲקִימֹתִי|and I will raise up|2Sa.7.12|a
הַנָּעַר|the lad|2Sa.12.16|n
וְשָׁכַן|and it will dwell|2Sa.7.10|a
בַּחֶבֶל|with measuring-line|2Sa.8.2|n
בְּבַיִת|in a house|2Sa.7.6|n
לְעַבְדִּי|to my servant|2Sa.7.8|n
לְמֵרָחוֹק|from distant|2Sa.7.19|o
וְהֶעֱבִיר|and he caused to pass|2Sa.12.31|a
תִּבְנֶה|will you build|2Sa.7.5|a
וְשָׁכַב|and he will lie|2Sa.12.11|a
מֵאֲרָם|from Aram|2Sa.8.12|p
וּכְכֹל|and according to all|2Sa.7.17|n
עַמֵּנוּ|our people|2Sa.10.12|n
כְּעַמְּךָ|like your people|2Sa.7.23|n
הַעֲלֹתִי|I brought up|2Sa.7.6|o
וַעֲבָדֶיךָ|and your servants|2Sa.9.10|n
מֵאַחַר|from after|2Sa.7.8|o
אֶבְנֶה|I will build|2Sa.7.27|a
וַיַּעַבְדוּם|and they served them|2Sa.10.19|a
לִרְעוֹת|to shepherd|2Sa.7.7|o
וּשְׁבַע|and seven|2Sa.8.4|n
וְשָׁכַבְתָּ|and you will lie down|2Sa.7.12|a
בָּרִאשׁוֹנָה|at the former|2Sa.7.10|o
לְנַחֲמוֹ|to comfort him|2Sa.10.2|o
קָטָן|young|2Sa.9.12|o
וְחַסְדִּי|and my covenant loyalty|2Sa.7.15|n
וַיָּבֶן|and he understood|2Sa.12.19|a
לַעְזֹר|to help|2Sa.8.5|o
וַיִּגֹּף|and he struck|2Sa.12.15|a
הוֹאֵל|be willing|2Sa.7.29|a
זוּלָתֶךָ|except you|2Sa.7.22|n`,
`גַּם|also|2Sa.14.7|o
וְאֵין|and there not|2Sa.14.6|n
הַכֹּהֵן|the kohen|2Sa.15.27|n
הַכֹּהֲנִים|the kohanim|2Sa.15.35|n
אֶלֶף|thousand|2Sa.17.1|n
שָׂרֵי|the commanders of|2Sa.18.1|n
לְבִלְתִּי|to not|2Sa.14.7|n
הָהָר|the mountain|2Sa.16.13|n
שֶׁקֶר|falsehood|2Sa.18.13|n
וַיִּקָּבֵר|and he was buried|2Sa.17.23|a
וְאָמַר|and he will say|2Sa.17.9|a
עַבְדֶּךָ|your servant|2Sa.14.22|n
יָדַעְתָּ|you know|2Sa.17.8|a
עֵינָיו|his eyes|2Sa.18.24|n
שְׁנֵיהֶם|two of them|2Sa.14.6|n
תִּשְׁמַע|you will hear|2Sa.15.35|a
וַיַּגֵּד|and he told|2Sa.17.18|a
עֲצַת|the counsel of|2Sa.15.31|n
אָרְצָה|to ground|2Sa.14.11|n
בְּנֵךְ|your son|2Sa.14.11|n
לָרֹב|for multitude|2Sa.17.11|n
הַנַּחַל|the wadi|2Sa.17.13|n
וְהִכָּה|and he will strike|2Sa.15.14|a
לַמִּשְׁפָּט|for judgment|2Sa.15.2|n
דְּבָרוֹ|his word|2Sa.17.6|n
יָשִׂימוּ|they will set|2Sa.18.3|a
בְּלֵב|in the heart of|2Sa.18.14|n
שֶׁמֶן|oil|2Sa.14.2|n
לָתֶת|to give|2Sa.18.11|o
עָשִׂיתָה|have you done|2Sa.16.10|a
בִּגְדֵי|the garments of|2Sa.14.2|n
בָּחַר|he has chosen|2Sa.16.18|a
מַמְלְכוּת|the kingdom of|2Sa.16.3|n
עָלָיִךְ|on you|2Sa.14.8|o
דְּמֵי|the blood of|2Sa.16.8|n
עוֹדֶנּוּ|he still|2Sa.18.14|o
לַנַּעַר|to the young man|2Sa.18.5|n
רָץ|running|2Sa.18.22|o
כָּבֵד|heavy|2Sa.14.26|o
יִשְׁמַע|he will hear|2Sa.14.16|a
יָדָם|their hand|2Sa.18.28|n
טוֹבִים|good|2Sa.15.3|o
לְאַבְשָׁלוֹם|to Avshalom|2Sa.14.27|p
בְּפִיו|in his mouth|2Sa.17.5|n
בְּפִי|in the mouth of|2Sa.14.19|n
אֶרְאֶה|let me see|2Sa.14.32|a
וְהַשְּׁלִשִׁית|and the third|2Sa.18.2|o
בִּמְקוֹם|in place|2Sa.15.21|n
יָמֻתוּ|they will die|2Sa.18.3|a
אַחֶיךָ|your brothers|2Sa.15.20|n
אֵבֶל|mourning|2Sa.14.2|n
כְּלֵב|like the heart of|2Sa.17.10|n
הַשְּׁעָרִים|the gates|2Sa.18.24|n
רֹכֵב|riding|2Sa.18.9|o
הַפַּחַת|the pit|2Sa.18.17|n
הָבִיא|to bring|2Sa.17.14|o
נָמוּת|we will die|2Sa.14.14|a
הַמִּשְׁפָּחָה|the clan|2Sa.14.7|n
הַגָּג|the roof|2Sa.16.22|n
הַבָּיְתָה|to the house|2Sa.14.31|n
וְאַבְשָׁלֹם|and Avshalom|2Sa.15.37|p
הַחֶלְקָה|the portion of land|2Sa.14.30|n
רָאִיתָ|you saw|2Sa.18.11|a
תַּגִּיד|you will tell|2Sa.15.35|a
מִמִּשְׁפַּחַת|from the clan of|2Sa.16.5|n
סֹב|go around|2Sa.18.30|a
גֹּאֵל|avenger of|2Sa.14.11|o
שִׁלְחוּ|send|2Sa.17.16|a
שְׁנָתַיִם|two years|2Sa.14.28|n
וְאֶבְיָתָר|and Evyatar|2Sa.15.29|p
נָוֵהוּ|his habitation|2Sa.15.25|n
חֵי|life of|2Sa.14.19|o
וַיַּשְׁלִיכוּ|and they threw|2Sa.18.17|a
בַּפַּעַם|at the time|2Sa.17.7|n
וְאַיֵּה|and where?|2Sa.16.3|o
בְּאַחַד|in one of|2Sa.17.9|n
לְצָדוֹק|to Tzadok|2Sa.15.25|p
אֲמָתוֹ|his maidservant|2Sa.14.15|n
בְּשׂוֹרָה|news|2Sa.18.25|n
וְעָלַי|and on me|2Sa.18.11|o
בּוֹאֶךָ|coming you|2Sa.15.20|o
לְהֵרָאוֹת|to be seen|2Sa.17.17|o
נוֹדַע|it was known|2Sa.17.19|a
וַיִּקָּרֵא|and it has been called|2Sa.18.18|a
הַמְּקוֹמֹת|the places|2Sa.17.9|n
אֶמְצָא|I will find|2Sa.15.25|a
בְּאָזְנֵינוּ|in our ears|2Sa.18.12|n
הָרָג|he killed|2Sa.14.7|a
וַעֲצַת|and the counsel of|2Sa.16.23|n
בַּיַּעַר|in the forest|2Sa.18.17|n
מֶרְכָּבָה|a chariot|2Sa.15.1|n
וּלְאֶבְיָתָר|and to Evyatar|2Sa.15.35|p
הַזֵּיתִים|the olive trees|2Sa.15.30|n
גַּל|a heap of|2Sa.18.17|n
בְּמַעֲלֵה|on the ascent of|2Sa.15.30|n
קַיִץ|summer fruit|2Sa.16.1|n
מַגֵּפָה|a slaughter|2Sa.17.9|n
רָעֵב|hungry|2Sa.17.29|o
הַפֶּרֶד|the mule|2Sa.18.9|n
עֲיֵפִים|exhausted|2Sa.16.14|o
הָבוּ|give|2Sa.16.20|a
בְּנֶךָ|your son|2Sa.16.8|n
לַיָּמִים|to the days|2Sa.14.26|n
יֹדֵעַ|knowing|2Sa.17.10|o
וַיָּמֶת|and he killed|2Sa.14.6|a
עֲצָתוֹ|his counsel|2Sa.17.23|n
לְהַשְׁמִיד|to destroy|2Sa.14.16|o
מַחֲשָׁבוֹת|plans|2Sa.14.14|n
וּשְׂעֹרִים|and barley|2Sa.17.28|n
תְּמוֹל|yesterday|2Sa.15.20|n
וְהִרְאַנִי|and he will show me|2Sa.15.25|a
לִשְׁמוֹר|to keep|2Sa.16.21|o
וּכְלִי|and a vessel of|2Sa.17.28|n
רֵעֶךָ|your friend|2Sa.16.17|n
אָרוּץ|I will run|2Sa.18.23|a
יְקַלֵּל|will he curse|2Sa.16.9|a
וַיַּצִּבוּ|and they set up|2Sa.18.17|a
תְּבַשֵּׂר|you will bear news|2Sa.18.20|a
בָּאֵלָה|in the oak|2Sa.18.9|n
וַיְסַקֵּל|and he stoned|2Sa.16.6|a
וְאָבוֹא|so I may come|2Sa.17.2|o
אִישִׁי|my husband|2Sa.14.5|n
מֵעִירוֹ|from his city|2Sa.15.12|n
וְאֶשְׁלְחָה|so let me send|2Sa.14.32|o
וְעִבְרוּ|and pass over|2Sa.17.21|a
וְלָכֶם|and to you|2Sa.16.10|o
בְּחַיָּיו|in his life|2Sa.18.18|n
צִוָּנִי|he commanded me|2Sa.14.19|a
לְמֵאוֹת|to hundreds|2Sa.18.4|n
לְאַפָּיו|to his face|2Sa.18.28|n
רַגְלוֹ|his foot|2Sa.14.25|n
נָנוּס|we will flee|2Sa.18.3|a
מִרְדֹף|from pursuing|2Sa.18.16|o
רוּץ|run|2Sa.18.23|a
וּשְׁאֵרִית|and a remnant|2Sa.14.7|n
בַּשֹּׁפָר|on the trumpet|2Sa.18.16|n
לִרְכֹּב|to ride|2Sa.16.2|o
וַיְקַלֵּל|and he cursed|2Sa.16.13|a
לְמַשָּׂא|a burden|2Sa.15.33|n
שִׁפְחָתֶךָ|your maidservant|2Sa.14.7|n
וּמִשְּׂמֹאלוֹ|and from his left|2Sa.16.6|n
וַיַּחֲבֹשׁ|and he saddled|2Sa.17.23|a
נֵדֶר|a vow|2Sa.15.8|n
בַּתְּחִלָּה|at the first|2Sa.17.9|n
וַיִּשַּׁק|and he kissed|2Sa.14.33|a`,
`אֶל|to|2Sa.19.6|o
בְּכָל|in all|2Sa.19.10|n
מַה|what?|2Sa.19.23|o
יְהוֹנָתָן|Yonatan|2Sa.21.7|p
עָרֵי|the cities of|2Sa.24.7|n
לְדָוִד|to David|2Sa.20.11|p
גִּלְעָד|Gilad|2Sa.21.12|p
וַיָּמָת|and he died|2Sa.24.15|a
זִקְנֵי|elders of|2Sa.19.12|o
תָּמוּת|you will die|2Sa.19.24|a
מִמֶּנָּה|from it|2Sa.22.23|o
כֹּהֵן|a kohen|2Sa.20.26|n
נָתָן|Natan|2Sa.23.36|p
צָדוֹק|Tzadok|2Sa.19.12|p
יָדָיו|his hands|2Sa.21.20|n
הַמַּלְאָךְ|the angel|2Sa.24.16|n
לְשָׁאוּל|to Shaul|2Sa.21.8|p
מֵאַחֲרֵי|from after|2Sa.20.2|o
נֹשֵׂא|bearer of|2Sa.23.37|o
הַגְּדוֹלָה|great|2Sa.20.8|o
וַיֻּגַּד|and it was told|2Sa.19.2|a
חֲמֵשׁ|five|2Sa.24.9|n
עַצְמוֹת|the bones of|2Sa.21.12|n
הַבָּקָר|the ox|2Sa.24.22|n
חָטָאתִי|I have sinned|2Sa.19.21|a
בְּעֵמֶק|in the valley of|2Sa.23.13|n
אֲבִישַׁי|Avishai|2Sa.19.22|p
וַיִּלָּחֲמוּ|and they fought|2Sa.21.15|a
וְלוֹ|and to him|2Sa.23.18|o
אַבְשָׁלֹם|Avshalom|2Sa.19.2|p
רָאָה|he saw|2Sa.20.12|a
הַחַיִל|the army|2Sa.24.2|n
כְּאִישׁ|like a man|2Sa.19.15|n
צֵא|go out|2Sa.19.8|a
אַרְבַּעַת|four|2Sa.21.22|n
שְׂעֹרִים|barley|2Sa.21.9|n
יָלְדָה|she had borne|2Sa.21.8|a
עָנִי|afflicted|2Sa.22.28|o
לִשְׁמֹר|to keep|2Sa.20.3|o
אֶעֱלֶה|I will go up|2Sa.19.35|a
תַּחְתֶּיךָ|in place of you|2Sa.19.1|n
וְשָׂרֵי|and the commanders of|2Sa.24.4|n
רִאשׁוֹן|first|2Sa.19.21|o
וְנֶפֶשׁ|and the life of|2Sa.19.6|n
מִפִּיו|from his mouth|2Sa.22.9|n
הָאֲרִי|the lion|2Sa.23.20|n
וַאֲבִישַׁי|and Avishai|2Sa.20.10|p
דֶּבֶר|pestilence|2Sa.24.13|n
לְמִן|from|2Sa.19.25|o
עֲמֹד|stand|2Sa.20.4|a
עָשָׁן|smoke|2Sa.22.9|n
וְעֵץ|and the wood of|2Sa.21.19|n
הִנִּיחַ|he had left|2Sa.20.3|a
הַמַּגֵּפָה|the plague|2Sa.24.21|n
הַגִּלְגָּלָה|to Gilgal|2Sa.19.16|p
חֲנִיתוֹ|his spear|2Sa.21.19|n
דֶּשֶׁא|vegetation|2Sa.23.4|n
הַדָּמִים|blood|2Sa.21.1|n
הַשְּׁלֹשָׁה|the three|2Sa.23.19|n
וָאֶהְיֶה|and I was|2Sa.22.24|a
עֲבֹר|pass over|2Sa.19.34|a
הִצִּיל|he delivered|2Sa.22.1|a
וַיְמַהֵר|and he hurried|2Sa.19.17|a
בַּצַּר|when it was distress|2Sa.22.7|o
הַמְסִלָּה|the highway|2Sa.20.12|n
וַיָּעַף|and he was weary|2Sa.21.15|a
הַחֹמֶשׁ|the belly|2Sa.20.10|n
וְעֵינֶיךָ|and your eyes|2Sa.22.28|n
חַיַּי|my life|2Sa.19.35|n
כְּמַלְאַךְ|like the angel of|2Sa.19.28|n
וַיִּרְכַּב|and he rode|2Sa.22.11|a
מַרְאֶה|appearance|2Sa.23.21|n
לִקְנוֹת|to buy|2Sa.24.21|o
הַמַּס|the forced labor|2Sa.20.24|n
וַיִּקָּהֲלוּ|and they assembled|2Sa.20.14|a
נְחוּשָׁה|bronze|2Sa.22.35|n
דַּרְכֵי|the ways of|2Sa.22.22|n
וּמִכַּף|and from the hand of|2Sa.22.1|n
וַיִּזְעַק|and he cried out|2Sa.19.5|a
תַּחְתֵּנִי|under me|2Sa.22.37|n
בָּעֲרוּ|they burned|2Sa.22.9|a
צוּרִי|my rock|2Sa.22.3|n
בְּאַרְצֶךָ|in your land|2Sa.24.13|n
וְאֵלֵךְ|so I may go|2Sa.19.27|o
לִשְׁמוֹעַ|to hear|2Sa.22.45|o
וַיְשִׂמֵהוּ|and he appointed him|2Sa.23.23|a
תּוֹשִׁיעַ|you save|2Sa.22.28|a
אֶשְׁתֶּה|I will drink|2Sa.19.36|a
וְאַבְשָׁלוֹם|and Avshalom|2Sa.19.11|p
נִשְׁבְּעוּ|they had sworn an oath|2Sa.21.2|a
לִרְדֹּף|to pursue|2Sa.20.7|o
וַיַּשְׁלִכוּ|and they threw|2Sa.20.22|a
וַיִּנָּחֶם|and he relented|2Sa.24.16|a
כְּרוּב|a cherub|2Sa.22.11|n
נִכְבָּד|honored|2Sa.23.19|o
הַשַּׂק|sackcloth|2Sa.21.10|n
הַגֶּבֶר|the man|2Sa.23.1|n
חֶלְקַת|the portion of|2Sa.23.11|n
וַיִּתְיַצֵּב|and he took his stand|2Sa.23.12|a
גֹּרֶן|the threshing floor of|2Sa.24.16|n
הַגֹּרֶן|the threshing floor|2Sa.24.21|n
אַחֲרֹנִים|last|2Sa.19.12|o
מִבַּלְעֲדֵי|except|2Sa.22.32|o
מַלְכּוֹ|his king|2Sa.22.51|n
אֵינְךָ|not you|2Sa.19.8|n
צָבָא|army|2Sa.19.14|n
לְהַפִּיל|to make fall|2Sa.20.15|o
מִמַּיִם|from waters|2Sa.22.17|n
וּבְנֹתֶיךָ|and your daughters|2Sa.19.6|n
אַפָּיו|his face|2Sa.24.20|n
מֵהַבֹּקֶר|from the morning|2Sa.24.15|n
נַחֲלֵי|the torrents of|2Sa.22.5|n
צָרֶיךָ|your opponents|2Sa.24.13|n
יִרְאַת|the fear of|2Sa.23.3|n
בִּתְחִלַּת|at the beginning of|2Sa.21.9|n
כְּטִיט|like the mud of|2Sa.22.43|n
וַתִּתֶּן|and you gave|2Sa.22.36|a
מִדְּבַר|more than the word of|2Sa.19.44|n
וַיֵּרָאוּ|and they appeared|2Sa.22.16|a
וַעֲבָדִים|and servants|2Sa.19.7|n
מִשְׁפָּטָיו|his judgments|2Sa.22.23|n
בִּשְׁלֹשָׁה|among three|2Sa.23.9|n
לִשְׁתּוֹתָם|to drink them|2Sa.23.16|o
כְּצִדְקָתִי|according to my righteousness|2Sa.22.21|n
וּבְשָׂרִי|and my flesh|2Sa.19.13|n
עַצְמִי|my bone|2Sa.19.13|n
יִגְמְלֵנִי|will he reward me|2Sa.19.37|a
מִנֹּגַהּ|from brightness|2Sa.22.13|n
בְּגֹרֶן|on the threshing floor of|2Sa.24.18|n
בְּבֶן|in son of|2Sa.20.1|n
וְיָדַעְתִּי|and I will know|2Sa.24.2|a
מֵעִמְּךָ|from with you|2Sa.24.21|o
וְעֵינֵי|and the eyes of|2Sa.24.3|n
דַּרְכִּי|my way|2Sa.22.33|n
לְרָע|and evil|2Sa.19.36|o
יְקוּמוּן|they will rise|2Sa.22.39|a
בֵּינֹתָם|between them|2Sa.21.7|o
לְשָׂר|a commander|2Sa.23.19|n
אַחֵינוּ|our brothers|2Sa.19.42|n
וַחֲמֵשֶׁת|and five|2Sa.19.18|n
וְאִמִּי|and my mother|2Sa.19.38|n
תִּזְכֹּר|you remember|2Sa.19.20|a
לְשַׁחֲתָהּ|to destroy it|2Sa.24.16|o
רָדַף|he pursued|2Sa.20.10|a
בָּמוֹתַי|my high places|2Sa.22.34|n
וּבָרוּךְ|and blessed|2Sa.22.47|o
קְרַב|draw near|2Sa.20.16|a
יִשָּׂרְפוּ|they will be burned|2Sa.23.7|a
וַיִּשְׁפֹּךְ|and he poured out|2Sa.20.10|a
לְנֶגְדִּי|to before me|2Sa.22.23|o
יִגַּע|he will touch|2Sa.23.7|a
חֲכָמָה|wise|2Sa.20.16|o
שֻׁלְחָנֶךָ|your table|2Sa.19.29|n
הַמּוֹעֵד|the appointed time|2Sa.20.5|n
וַתִּרְעַשׁ|and it quaked|2Sa.22.8|a
לִמְשִׁיחוֹ|to his anointed|2Sa.22.51|n
רַחֲמָיו|his compassion|2Sa.24.14|n
נִתַּךְ|it was poured out|2Sa.21.10|a
שָׁרִים|singers|2Sa.19.36|o
אוֹדְךָ|I will give thanks you|2Sa.22.50|a`,
`בֶּן|son of|1Ki.1.5|n
וְאִם|and if|1Ki.1.52|o
יוֹאָב|Yoav|1Ki.1.7|p
עָלֶיךָ|on you|1Ki.1.20|o
עֲבָדָיו|his servants|1Ki.1.2|n
אַחֲרָיו|after him|1Ki.1.20|o
שְׁלֹשִׁים|thirty|1Ki.2.11|n
שְׁתַּיִם|two|1Ki.3.16|n
עֲבָדֶיךָ|your servants|1Ki.2.39|n
יוֹנָתָן|Yonatan|1Ki.1.42|p
וְהַמֶּלֶךְ|and the king|1Ki.1.1|n
הַלַּיְלָה|the night|1Ki.3.20|n
רָב|numerous|1Ki.3.8|o
בְּחֶבְרוֹן|in Chevron|1Ki.2.11|p
לְשֵׁם|for the name of|1Ki.3.2|n
גְּדֹלוֹת|large|1Ki.4.13|o
כָּכָה|thus|1Ki.1.6|o
עֵצָה|counsel|1Ki.1.12|n
מִשְׁמֶרֶת|the charge of|1Ki.2.3|n
מִקֵּץ|from the end of|1Ki.2.39|n
עִמְּךָ|with you|1Ki.2.8|o
עֲבָדִים|servants|1Ki.2.39|n
בְּרַגְלָיו|on his feet|1Ki.2.5|n
פָּנָי|my face|1Ki.2.16|n
יִמְלֹךְ|he will reign|1Ki.1.13|a
חִנָּם|without cause|1Ki.2.31|o
תְּנוּ|give|1Ki.3.26|a
יִפֹּל|it will fall|1Ki.1.52|a
דָּוִיד|David|1Ki.3.14|p
אֹיְבֶיךָ|your enemies|1Ki.3.11|o
לִזְבֹּחַ|to sacrifice|1Ki.3.4|o
דְּבָרָיו|his words|1Ki.1.7|n
חֶבֶל|the region of|1Ki.4.13|n
אַפַּיִם|face|1Ki.1.31|n
בַּבָּשָׁן|in Bashan|1Ki.4.13|p
שׁוֹר|ox|1Ki.1.19|n
יָדָע|he knew|1Ki.2.32|a
הַמִּשְׁפָּט|the judgment|1Ki.3.28|n
חָכְמַת|the wisdom of|1Ki.3.28|n
הַחַי|the living one|1Ki.3.22|o
הָאַחַת|one|1Ki.3.17|n
וְטוֹב|and good|1Ki.1.42|o
שָׁאַלְתָּ|you asked|1Ki.3.11|a
וַיַּרְכִּבוּ|and they caused to ride|1Ki.1.38|a
זָר|a stranger|1Ki.3.18|o
וּמְרִיא|and fatling|1Ki.1.9|n
בַּבָּיִת|in the house|1Ki.3.17|n
יָדָעְתָּ|you know|1Ki.1.18|a
חֲלוֹם|a dream|1Ki.3.15|n
אָמֵן|amen|1Ki.1.36|o
רֹאוֹת|seeing|1Ki.1.48|o
וְצֹאן|and sheep|1Ki.1.19|n
אָבֵל|Hevel|1Ki.4.12|p
אֹמֶרֶת|saying|1Ki.3.22|o
וְהָלַכְתָּ|and you will go|1Ki.2.42|a
לִשְׁפֹּט|to judge|1Ki.3.9|o
בְּחֻקּוֹת|in the statutes of|1Ki.3.3|n
וַיִּפְגַּע|and he fell|1Ki.2.25|a
עֹשֶׁר|wealth|1Ki.3.11|n
פָּנָיִךְ|your face|1Ki.2.17|n
מֵאִתָּךְ|from with you|1Ki.2.16|o
לִקְרָאתִי|to meet me|1Ki.2.8|o
פָּדָה|he has ransomed|1Ki.1.29|a
יָמֶיךָ|your days|1Ki.3.13|n
כַּכָּתוּב|according to is written|1Ki.2.3|o
לְבָרֵךְ|to bless|1Ki.1.47|o
וּבְנִי|and my son|1Ki.1.21|n
בְּקַרְנוֹת|on the horns of|1Ki.1.50|n
נַעֲרָה|a young woman|1Ki.1.2|n
וַתְּדַבֵּרְנָה|and they spoke|1Ki.3.22|a
מְדַבֶּרֶת|speaking|1Ki.1.14|o
אַחֲרַיִךְ|after you|1Ki.1.14|o
הַקְּרֻאִים|those were invited|1Ki.1.41|o
לְעֹלָם|for ever|1Ki.2.33|n
וְשֹׁתִים|and drinking|1Ki.1.25|o
שָׁפַט|he had judged|1Ki.3.28|a
הַחֶסֶד|the covenant loyalty|1Ki.3.6|n
אָנֶה|where?|1Ki.2.36|o
וָאָנָה|and where?|1Ki.2.36|o
שְׁאֵלָה|a petition|1Ki.2.16|n
רֵעֶה|the friend of|1Ki.4.5|n
וְאָמַרְתְּ|and you will say|1Ki.1.13|a
יֻתַּן|let it be given|1Ki.2.21|a
תִּמָּצֵא|it will be found|1Ki.1.52|a
דָּמְךָ|your blood|1Ki.2.37|n
וּבִצְדָקָה|and in righteousness|1Ki.3.6|n
הָאַחֶרֶת|other|1Ki.3.22|o
וְהַמַּמְלָכָה|and the kingdom|1Ki.2.46|n
הָבִין|to understand|1Ki.3.11|o
וַיְגָרֶשׁ|and he drove out|1Ki.2.27|a
קְלָלָה|a curse|1Ki.2.8|n
וּבְנֵךְ|and your son|1Ki.3.22|n
וָבֹא|and to come|1Ki.3.7|o
תְּמִיתֻהוּ|you kill him|1Ki.3.26|a
וָאָקֻם|and I rose|1Ki.3.21|a
וּבְרֹאשׁ|and on the head of|1Ki.2.33|n
תַּחְתָּי|in place of me|1Ki.1.30|n
נִבְנָה|it had been built|1Ki.3.2|a
בְּשָׁלֹם|in peace|1Ki.2.5|n
שֹׁאֶלֶת|asking|1Ki.2.20|o
וַיַּהַרְגֵם|and he killed them|1Ki.2.5|a
שָׁפַךְ|he has shed|1Ki.2.31|a
הַחֲצִי|half|1Ki.3.25|n
וִיגַדֵּל|and may he make great|1Ki.1.37|o
הַקִּרְיָה|the town|1Ki.1.41|n
יָפָה|beautiful|1Ki.1.3|o
הַכָּבֵד|massive|1Ki.3.9|o
וּתְנוּ|and give|1Ki.3.25|a
וְיִתֶּן|so he may give|1Ki.2.17|o
וְנָתַתָּ|and you will give|1Ki.3.9|a
לְדַבֶּר|to speak|1Ki.2.19|o
וְעַבְדְּךָ|and your servant|1Ki.3.8|n
אֲמִיתֶךָ|I will put to death you|1Ki.2.26|a
וְהָאִשָּׁה|and the woman|1Ki.3.17|n
נַפְשֵׁךְ|your life|1Ki.1.12|n
וּמִשְׁפָּטָיו|and his judgments|1Ki.2.3|n
וְשָׁמַרְתָּ|and you will keep|1Ki.2.3|a
וַיֶּאֱהַב|and he loved|1Ki.3.3|a
וּלְזַרְעוֹ|and to his offspring|1Ki.2.33|n
וַיִּקְרְבוּ|and they drew near|1Ki.2.1|a
רָצִים|running|1Ki.1.5|o
בְּתוֹרַת|in the law of|1Ki.2.3|n
סֹפְרִים|scribes|1Ki.4.3|n
יִסָּפֵר|it will be counted|1Ki.3.8|a
וּתְקַעְתֶּם|and you will give a blast|1Ki.1.34|a
וַיִּמְשַׁח|and he anointed|1Ki.1.39|a
חֻקַּי|my statutes|1Ki.3.14|n
וְכִלְכְּלוּ|and they supplied|1Ki.4.7|a
בְּאָשֵׁר|in Asher|1Ki.4.16|p
שְׁבֻעַת|the oath of|1Ki.2.43|n`,
`אֲשֶׁר|which|1Ki.5.9|o
הַזֹּאת|this|1Ki.8.54|o
לְכָל|to all|1Ki.6.38|n
לֵב|heart|1Ki.5.9|n
הַגָּדוֹל|great|1Ki.8.42|o
שְׁנֵי|two|1Ki.6.23|n
הָאֲדָמָה|the ground|1Ki.7.46|n
מֵאָה|one hundred|1Ki.7.2|n
לַמִּלְחָמָה|for battle|1Ki.8.44|n
אֹרֶךְ|length|1Ki.6.20|n
רֹחַב|breadth|1Ki.6.20|n
הַדֶּרֶךְ|the way|1Ki.8.36|n
הַמִּנְחָה|the flour offering|1Ki.8.64|n
חֳדָשִׁים|months|1Ki.5.28|n
וַיְצַו|and he commanded|1Ki.5.31|a
הַפְּנִימִי|inner|1Ki.6.27|o
וַחֲצִי|and half of|1Ki.7.31|n
נָפַל|it has fallen|1Ki.8.56|a
דִּבֵּר|he has spoken|1Ki.8.56|a
הַנְּחֹשֶׁת|bronze|1Ki.8.64|n
הַכְּרוּבִים|the cherubim|1Ki.6.27|n
הָאָרוֹן|the holy ark|1Ki.8.3|n
תּוֹךְ|the middle of|1Ki.6.27|n
אַרְצָם|their land|1Ki.8.48|n
וַיָּבוֹא|and he came|1Ki.7.14|a
הַכְּרוּב|the cherub|1Ki.6.24|n
הַפְּנִימִית|inner|1Ki.6.36|o
וְנָתַתָּה|and you will give|1Ki.8.36|a
דַּלְתוֹת|the doors of|1Ki.6.31|n
הָאוֹפַנִּים|the wheels|1Ki.7.32|n
וּשְׁלֹשָׁה|and three|1Ki.7.25|n
שְׁנֵים|two|1Ki.7.44|n
עַזָּה|Azzah|1Ki.5.4|p
וּמֵאָה|and one hundred|1Ki.5.3|n
דְּבָרִי|my word|1Ki.6.12|n
כָּזֹאת|like this|1Ki.7.37|o
קוֹמָתוֹ|its height|1Ki.6.2|n
וְאַרְבַּעַת|and four|1Ki.7.32|n
אָרְכּוֹ|its length|1Ki.6.2|n
הַקֳּדָשִׁים|the holy places|1Ki.6.16|o
כְּרוּבִים|cherubim|1Ki.6.23|n
וּבָקָר|and cattle|1Ki.8.5|n
מְלָאכָה|work|1Ki.7.14|n
בִּנְךָ|your son|1Ki.5.19|n
הָאַמָּה|cubit|1Ki.7.31|n
כָּנָף|wing|1Ki.6.27|n
אֻלָם|the porch of|1Ki.7.7|n
יִבְנֶה|he will build|1Ki.5.19|a
כְּנָפַיִם|wings|1Ki.8.7|n
הַכִּסֵּא|the throne|1Ki.7.7|n
לְכַסּוֹת|to cover|1Ki.7.18|o
דְּרָכָיו|his ways|1Ki.8.39|n
דְּבָרְךָ|your word|1Ki.8.26|n
וְאַרְבָּעִים|and forty|1Ki.6.17|n
נָתַתָּה|you gave|1Ki.8.36|a
כָּרַת|he made|1Ki.8.9|a
וְהִתְפַּלְלוּ|and they will pray|1Ki.8.33|a
צִפָּה|he overlaid|1Ki.6.15|a
טוּרִים|rows|1Ki.7.4|n
הַדְּבִיר|the innermost room|1Ki.6.20|n
כְּנָפָיו|its wings|1Ki.6.24|n
וּמִשְׁפַּט|and the justice of|1Ki.8.59|n
הַנְּטוּיָה|outstretched|1Ki.8.42|o
הַשְּׂבָכָה|the network|1Ki.7.18|n
קְצוֹת|the ends of|1Ki.6.24|n
קָדְשֵׁי|the holy things of|1Ki.7.51|n
מִצְוֹתַי|my commandments|1Ki.6.12|n
פֹּנִים|turning|1Ki.7.25|o
רָחְבּוֹ|its breadth|1Ki.6.2|n
לַכֹּתֶרֶת|for the capital|1Ki.7.17|n
הַכֹּתָרֹת|the capitals|1Ki.7.18|n
הַמְּכוֹנָה|the stand|1Ki.7.27|n
וְסָלַחְתָּ|and you will forgive|1Ki.8.34|a
וַיְצַף|and he overlaid|1Ki.6.15|a
יְקָרוֹת|costly|1Ki.5.31|o
צִצִּים|flowers|1Ki.6.18|n
בְּיֶרַח|in the month of|1Ki.6.37|n
כֹּר|the cor of|1Ki.5.2|n
מוּצָק|cast|1Ki.7.23|o
שְׁמֹר|keep|1Ki.8.25|a
נִשְׁבּוּ|they have been taken captive|1Ki.8.47|a
לִפְנִימָה|to within|1Ki.6.30|o
מְכוֹן|the place of|1Ki.8.39|n
וְכַנְפֵיהֶם|and their wings|1Ki.6.27|n
לְשָׁרֵת|to serve|1Ki.8.11|o
אוּלָם|the porch of|1Ki.7.6|n
הַמִּזְרָקוֹת|the bowls|1Ki.7.40|n
הַיָּעִים|the shovels|1Ki.7.40|n
אַרְצְךָ|your land|1Ki.8.36|n
לְבָבֶךָ|your heart|1Ki.8.18|n
בִּרְכָּיו|his knees|1Ki.8.54|n
פִּנּוֹת|the corners of|1Ki.7.34|n
מִבַּיִת|from inside|1Ki.6.16|n
מִשְׁפָּטָם|their justice|1Ki.8.45|n
יֶחֶטְאוּ|they will sin|1Ki.8.33|a
חִירוֹם|Chiram|1Ki.5.24|p
הַמְּכֹנָה|the stand|1Ki.7.34|n
בְּצַלְעוֹת|with the boards of|1Ki.6.15|n
תְּחִנַּת|the supplication of|1Ki.8.30|n
וְטוּר|and a row of|1Ki.6.36|n
וּפְטוּרֵי|and spread out of|1Ki.6.18|o
מֶחֱזָה|window|1Ki.7.4|n
הַשְׁלַבִּים|the cross bars|1Ki.7.28|n
לְעַמּוֹ|to his people|1Ki.8.56|n
וְשִׁבְעַת|and seven|1Ki.8.65|n
הָאֶרֶז|the cedar|1Ki.5.13|n
צוֹר|Tzor|1Ki.5.15|p
חֶפְצִי|my desire|1Ki.5.23|n
הַצֵּלָע|the side-chamber|1Ki.6.8|n
הָרָב|great|1Ki.5.21|o
לְבַדְּךָ|to alone you|1Ki.8.39|n
הָאוֹפַן|the wheel|1Ki.7.32|n
יְדֹתֶיהָ|its hands|1Ki.7.35|n
שִׁבְתֶּךָ|your dwelling|1Ki.8.39|o
לִשְׁמֶךָ|for your name|1Ki.8.44|n
בְּהִבָּנֹתוֹ|when it was built|1Ki.6.7|o
וּבַעֲצֵי|and in the wood of|1Ki.5.22|n
לְקֹדֶשׁ|to holy place of|1Ki.6.16|o
בָּאָרוֹן|in the holy ark|1Ki.8.9|n
יָסֹב|it went round|1Ki.7.15|a
וַיְכַלֵּהוּ|and he finished it|1Ki.6.9|a
כְּמַעֲשֵׂה|like the work of|1Ki.7.26|n
בָּחַרְתָּ|you have chosen|1Ki.8.44|a
וּמִחוּץ|and from outside|1Ki.7.9|n
פְּתֻחוֹת|open|1Ki.8.29|o
בָּאֶרֶז|with cedar|1Ki.7.3|n
חֹרֵשׁ|a worker|1Ki.7.14|o
וְלַחִיצוֹן|and to the outer|1Ki.6.29|o
וְכֹתָרֹת|and capitals|1Ki.7.19|n
תְּפִלָּתָם|their prayer|1Ki.8.45|n
הֱטִיבֹתָ|you did well|1Ki.8.18|a
וְתִמֹרֹת|and palm trees|1Ki.6.29|n
וְתִמֹרוֹת|and palm trees|1Ki.6.32|n
וְהִתְחַנְּנוּ|and they will seek favor|1Ki.8.33|a
חֶלְבֵי|the fat of|1Ki.8.64|n
וְצִפָּה|and he overlaid|1Ki.6.32|a
הָרִנָּה|the cry of entreaty|1Ki.8.28|n
מְזוּזוֹת|the doorposts of|1Ki.6.31|n
טוּרֵי|the rows of|1Ki.6.36|n
וְהוֹדוּ|and they will praise|1Ki.8.33|a
הַנָּכְרִי|the foreigner|1Ki.8.41|o
הַכִּיּוֹר|the laver|1Ki.7.38|n
וָיוֹם|and day|1Ki.8.29|n
וַעֲבָדַי|and my servants|1Ki.5.20|n
וּמִתַּחַת|and from under|1Ki.7.29|n
בֹּנֶה|building|1Ki.6.12|o
הַקִּירוֹת|the walls|1Ki.6.16|n
וְהַשְּׁלִישִׁית|and third|1Ki.6.6|o
וּזְרֹעֲךָ|and your arm|1Ki.8.42|n
בְּחֻקֹּתַי|in my statutes|1Ki.6.12|n
קְרוֹבָה|near|1Ki.8.46|o
וּפָרַשׂ|and he will spread out|1Ki.8.38|a
הָעוֹף|the bird|1Ki.5.13|n
וְחֻקָּיו|and his statutes|1Ki.8.58|n
הֶחָג|the festival|1Ki.8.65|n
בֶּחָג|at the festival|1Ki.8.2|n
וְהֶעָנָן|and the cloud|1Ki.8.10|n
הֶעָנָן|the cloud|1Ki.8.11|n
צְלָעוֹת|side-chambers|1Ki.6.5|n
וּשְׂכַר|and the wage of|1Ki.5.20|n
מְנוּחָה|a resting place|1Ki.8.56|n
וּתְבוּנָה|and understanding|1Ki.5.9|n`,
`דָּוִד|David|1Ki.9.4|p
בֵּית|the house of|1Ki.9.1|n
אַחֲרֵי|after|1Ki.11.2|o
בָּאָרֶץ|in the land|1Ki.9.18|n
לֶחֶם|bread|1Ki.13.8|n
וַיִּקְחוּ|and they took|1Ki.9.28|a
שִׁבְטֵי|the tribes of|1Ki.11.32|n
שְׁכֶם|Shechem|1Ki.12.1|p
וַיִּבֶן|and he built|1Ki.12.25|a
דָּן|Dan|1Ki.12.30|p
יִשַׁי|Yishai|1Ki.12.16|p
בַּדֶּרֶךְ|by the way|1Ki.13.9|n
בַּיִת|a house|1Ki.11.18|n
לְבַבְכֶם|your heart|1Ki.11.2|n
וַיָּמֹת|and he died|1Ki.12.18|a
רְחַבְעָם|Rechavam|1Ki.11.43|p
אַחַר|after|1Ki.13.33|o
וַיְדַבְּרוּ|and they spoke|1Ki.12.3|a
וַיִּשְׁלְחוּ|and they sent|1Ki.12.20|a
לִשְׁלֹמֹה|to Shlomo|1Ki.9.19|p
לָשׂוּם|to put|1Ki.11.36|o
הַחֲמוֹר|the donkey|1Ki.13.13|n
וְזָהָב|and gold|1Ki.10.2|n
וְהָיִיתִי|and I will be|1Ki.11.38|a
כֹּהֲנֵי|the kohanim of|1Ki.12.32|n
מְבַקֵּשׁ|seeking|1Ki.11.22|o
חֲצִי|half of|1Ki.13.8|n
דִּבְּרוּ|they have spoken|1Ki.12.9|a
לְבָבוֹ|his heart|1Ki.11.4|n
וְהֵם|and they|1Ki.11.2|o
הָאֶחָת|one|1Ki.10.16|n
בָּחַרְתִּי|I have chosen|1Ki.11.32|a
דְּבָרִים|words|1Ki.12.7|n
וְאַרְבַּע|and four|1Ki.10.26|n
מֵאִתִּי|from with me|1Ki.12.24|o
מִלֵּא|he filled|1Ki.11.6|a
תָּבֹאוּ|you must go|1Ki.11.2|a
בָּאתָ|you came|1Ki.13.14|a
שָׁמַרְתָּ|you have kept|1Ki.13.21|a
רִכְבּוֹ|his chariotry|1Ki.9.22|n
חָכְמָה|wisdom|1Ki.10.7|n
לֵוִי|Levi|1Ki.12.31|p
וְאֶבֶן|and stone|1Ki.10.2|n
מִיהוּדָה|from Yehudah|1Ki.13.1|p
הֻגַּד|it was told|1Ki.10.7|a
הַנִּצָּבִים|the overseers|1Ki.9.23|o
בֵּיתֶךָ|your house|1Ki.13.18|n
חָיִל|strength|1Ki.11.28|n
שָׁלֵם|complete|1Ki.11.4|o
הַנְּבֵלָה|the corpse|1Ki.13.24|n
אֳנִי|the ship of|1Ki.10.11|n
נִהְיָה|it has occurred|1Ki.12.24|a
וַהֲלַכְתֶּם|and you will walk|1Ki.9.6|a
וּנְתַתִּיהָ|and I will give it|1Ki.11.11|a
בָּרַח|he had fled|1Ki.11.23|a
הַקָּשָׁה|hard|1Ki.12.4|o
מֵעָלֶיךָ|from with you|1Ki.11.11|o
וַיָּשִׁבוּ|and they brought back|1Ki.12.16|a
צִוִּיתִיךָ|I have commanded you|1Ki.9.4|a
יִשֹּׁם|he will be appalled|1Ki.9.8|a
אֲחוֹת|the sister of|1Ki.11.19|n
נִבְלָתוֹ|his corpse|1Ki.13.24|n
שֵׁן|ivory|1Ki.10.18|n
בִּמְחִיר|for a price|1Ki.10.28|n
אֹכַל|I will eat|1Ki.13.8|a
בְּמִצְרָיִם|in Egypt|1Ki.12.2|p
וַיַּמְלִיכוּ|and they made king|1Ki.12.20|a
וּמִשְׁפָּטַי|and my judgments|1Ki.9.4|n
גְּדוּד|a marauding band|1Ki.11.24|n
בְּשָׁנָה|in a year|1Ki.10.14|n
וּפָרָשִׁים|and horsemen|1Ki.10.26|n
מֻשְׁלֶכֶת|thrown down|1Ki.13.24|o
וַיַּטּוּ|and they turned aside|1Ki.11.3|a
לְאַהֲבָה|to love|1Ki.11.2|n
וַיִּוָּעַץ|and he consulted|1Ki.12.6|a
שָׂטָן|an adversary|1Ki.11.14|n
עָגֹל|round|1Ki.10.19|o
בִּדְרָכַי|in my ways|1Ki.11.33|n
וּשְׁנֵים|and two|1Ki.10.20|n
עֲזָבוּנִי|they have forsaken me|1Ki.11.33|a
כְּבָרִאשֹׁנָה|as at the former|1Ki.13.6|o
שֵׁשֶׁת|six|1Ki.11.16|n
מִצֹּר|from Tzor|1Ki.9.12|p
נִבְלַת|the corpse of|1Ki.13.29|n
חָג|a festival|1Ki.12.32|n
מִקְצוֹת|from the ends of|1Ki.12.31|n
אַשְׁרֵי|how blessed|1Ki.10.8|n
זְבָחִים|sacrifices|1Ki.12.27|n
מִשְׁקַל|the weight of|1Ki.10.14|n
הֱשִׁיבוֹ|he had brought him back|1Ki.13.20|a
הִקְדַּשְׁתִּי|I have consecrated|1Ki.9.3|a
הִכְבִּיד|he made heavy|1Ki.12.10|a
גָּדְלוּ|they had grown up|1Ki.12.8|a
הָקֵל|lighten|1Ki.12.4|a
הַיְלָדִים|the young men|1Ki.12.8|n
עֻלְּכֶם|your yoke|1Ki.12.11|n
הָעֹשִׂים|who were doing|1Ki.9.23|o
לֶכֶת|to walk|1Ki.11.10|o
אֶקַּח|I will take|1Ki.11.34|a
אֲבֹתָם|their ancestors|1Ki.9.9|n
בְּלִבּוֹ|in his heart|1Ki.10.24|n
וָטוֹב|and good|1Ki.10.7|o
וּבָנִיתִי|and I will build|1Ki.11.38|a
וַיִּמְצָאֵהוּ|and it met him|1Ki.13.24|a
וּמַלְאָךְ|and an angel|1Ki.13.18|n
וְהִתְפַּלֵּל|and pray|1Ki.13.6|a
וְחֻקֹּתַי|and my statutes|1Ki.11.11|n
חָכְמָתֶךָ|your wisdom|1Ki.10.6|n
בַּמֶּרְכָּבָה|in the chariot|1Ki.12.18|n
שָׁחוּט|beaten|1Ki.10.16|o
הַשְּׁמוּעָה|the report|1Ki.10.7|n
לְחִירָם|to Chiram|1Ki.9.11|p
חֶפְצוֹ|his desire|1Ki.9.11|n
וַיְצַפֵּהוּ|and he overlaid it|1Ki.10.18|a
מוֹפֵת|a sign|1Ki.13.3|n
צִנָּה|body shield|1Ki.10.16|n
קְרָעִים|pieces|1Ki.11.30|n
מֵעָלֵינוּ|from on us|1Ki.12.10|o
יְרוּשָׁלְַמָה|to Yerushalayim|1Ki.10.2|p
וָשֵׁשׁ|and six|1Ki.10.14|n
וְהַחֲמוֹר|and the donkey|1Ki.13.24|n
הַמַּעֲלוֹת|the steps|1Ki.10.20|n
וּשְׁמֹנִים|and eighty|1Ki.12.21|n
אֹסִיף|I will add|1Ki.12.14|a
הַזָּקֵן|old|1Ki.13.25|o
לַכִּסֵּה|to the throne|1Ki.10.19|n
הַנִּיחוּ|place|1Ki.13.31|a
וְהָאַרְיֵה|and the lion|1Ki.13.24|n
נִקְרָע|about to be torn apart|1Ki.13.3|a
נוֹעָצִים|counseling|1Ki.12.6|o
יְעָצֻהוּ|they had counseled him|1Ki.12.8|a
עֻלֵּנוּ|our yoke|1Ki.12.4|n
חִבְשׁוּ|saddle|1Ki.13.13|a
יִסַּר|he disciplined|1Ki.12.11|a
אֲיַסֵּר|I will discipline|1Ki.12.11|a
וְאֹתְךָ|and you|1Ki.11.37|o
בִּהְיֹתוֹ|when he was|1Ki.12.6|o
וַתִּרְאֶינָה|and they saw|1Ki.10.7|a
לְעַבְדֶּךָ|to your servant|1Ki.11.11|n
וֶאֱכֹל|and eat|1Ki.13.15|a
וְלִבִּי|and my heart|1Ki.9.3|n
תִּשְׁמְרוּ|you will keep|1Ki.9.6|a
וְהַמִּזְבֵּחַ|and the altar|1Ki.13.5|n
כְּתֻבִים|written|1Ki.11.41|o
כִּלְבַב|like the heart of|1Ki.11.4|n
וְהִשְׁתַּחֲוִיתֶם|and you will bow down|1Ki.9.6|a
בָּמָה|a high place|1Ki.11.7|n
בָּחָרְתִּי|I have chosen|1Ki.11.13|a
יִשְׂרְפוּ|people will burn|1Ki.13.2|a
הַחֲלָלִים|the slain|1Ki.11.15|o
חֻקֹּתַי|my statutes|1Ki.9.6|n
וּלְהַשְׁמִיד|and to destroy|1Ki.13.34|o
וּמִצְוֹתַי|and my commandments|1Ki.11.38|n
בְּדַמָּשֶׂק|in Damesek|1Ki.11.24|p
הַחֲדָשָׁה|new|1Ki.11.30|o
בַּמְּלָאכָה|the work|1Ki.9.23|n
עֶגְלֵי|the calves of|1Ki.12.28|n
סֹחֲרֵי|traders of|1Ki.10.28|o
הָרֹדִים|who ruled|1Ki.9.23|o
וּפְרָדִים|and mules|1Ki.10.25|n`,
`הַהוּא|that|1Ki.16.16|o
שְׁלֹמֹה|Shlomo|1Ki.14.21|p
בֵּין|between|1Ki.14.30|o
הַיָּמִים|the days|1Ki.14.19|n
לֵךְ|go|1Ki.17.3|a
מִכֹּל|from all|1Ki.14.21|n
בֵּיתוֹ|his house|1Ki.16.3|n
אֲבֹתָיו|his ancestors|1Ki.14.20|n
וַיִּשְׁכַּב|and he lay down|1Ki.14.20|a
בְּשֵׁם|in the name of|1Ki.18.32|n
בָּעֵת|at the time|1Ki.14.1|n
מִזְבֵּחַ|an altar|1Ki.16.32|n
יֹאכְלוּ|they will devour|1Ki.14.11|a
בָּנָה|he built|1Ki.15.23|a
הַכֹּל|everything|1Ki.14.26|n
לִקְרָאתוֹ|to meet him|1Ki.18.7|o
וַיִּקְרְאוּ|and they called out|1Ki.18.28|a
מָתַי|when?|1Ki.18.21|o
וַתֵּלֶךְ|and she went|1Ki.14.4|a
וַיִּפְּלוּ|and they fell|1Ki.18.39|a
וַיִּתְּנֵם|and he gave them|1Ki.15.18|a
וְאַחַת|and one|1Ki.14.21|n
בֵּינִי|between me|1Ki.15.19|o
הִנָּם|they there|1Ki.14.19|o
הַכַּרְמֶל|Carmel|1Ki.18.19|p
הָעֹלָה|the burnt offering|1Ki.18.34|n
קֵדְמָה|east -ward|1Ki.17.3|n
לְאָסָא|of Asa|1Ki.15.25|p
הָאֲבָנִים|the stones|1Ki.18.32|n
נִלְכְּדָה|it was captured|1Ki.16.18|a
וַיִּשְׂרֹף|and he burned|1Ki.15.13|a
בְּקִיר|on a wall|1Ki.14.10|n
וּשְׁמֹנֶה|and eight|1Ki.16.29|n
בְּנַחַל|at the wadi of|1Ki.17.3|n
יִזְרְעֶאלָה|to Yizre’el|1Ki.18.45|p
וּגְבוּרָתוֹ|and his might|1Ki.16.5|n
וְיֵדְעוּ|so they may know|1Ki.18.37|o
לַמִּזְבֵּחַ|the altar|1Ki.18.32|n
הַיָּלֶד|the child|1Ki.14.12|n
נְשָׁמָה|breath|1Ki.17.17|n
וְאֵשׁ|and fire|1Ki.18.23|n
בְּפִיךָ|in your mouth|1Ki.17.24|n
לְעֵת|to the time of|1Ki.15.23|n
טַל|dew|1Ki.17.1|n
לְבַדִּי|to alone me|1Ki.18.22|n
מָטָר|rain|1Ki.18.1|n
וּמִלְחָמָה|and war|1Ki.14.30|n
וּבְחַטָּאתוֹ|and in his sin|1Ki.15.26|n
עֲשִׂי|make|1Ki.17.13|a
תְּנִי|give|1Ki.17.19|a
וּבִשְׁנַת|and in year|1Ki.15.1|n
וּמֵת|and he will die|1Ki.14.12|a
וַיִּקָּחֵהוּ|and he took him|1Ki.17.19|a
נְבִאִים|prophets|1Ki.18.4|n
וַיָּצֻרוּ|and they laid siege|1Ki.16.17|a
אֲחֹרַנִּית|backwards|1Ki.18.37|o
עִמָּהּ|with her|1Ki.17.20|o
וְיָשַׁבְתָּ|and you will dwell|1Ki.17.9|a
יִוָּדַע|let it be known|1Ki.18.36|a
הָרַבִּים|the many|1Ki.18.25|o
רַגְלֶיהָ|her feet|1Ki.14.6|n
וַיִּתְנַבְּאוּ|and they prophesied|1Ki.18.29|a
דְּבַשׁ|honey|1Ki.14.3|n
אִמְרִי|say|1Ki.14.7|a
וַתַּעֲשֶׂה|and you have made|1Ki.14.9|a
לָקָח|he took|1Ki.14.26|a
וּבֵינֶךָ|and between you|1Ki.15.19|o
בְּמַעֲשֵׂה|by the work of|1Ki.16.7|n
הַקָּנֶה|reed|1Ki.14.15|n
גְּבוּרָתוֹ|his might|1Ki.15.23|n
אִיזָבֶל|Izevel|1Ki.18.19|p
עָב|a cloud|1Ki.18.44|n
וּבָאת|and you will go|1Ki.14.3|a
הַשְּׁלִישִׁית|third|1Ki.18.1|o
וַיַּעֲלֶה|and he went up|1Ki.16.17|a
לַאדֹנֶיךָ|to your master|1Ki.18.8|n
וּבָשָׂר|and meat|1Ki.17.6|n
וְצַפַּחַת|and the jug of|1Ki.17.14|n
וָאֶתֶּנְךָ|and I made you|1Ki.14.7|a
וְהַמֵּת|and the dies|1Ki.14.11|o
וּנְבִיאֵי|and the prophets of|1Ki.18.19|n
וָמָיִם|and water|1Ki.18.4|n
תַּחְתָּם|in place of them|1Ki.14.27|n
מִלְאוּ|fill|1Ki.18.34|a
הָרָכֶב|the chariotry|1Ki.16.9|n
וּבִעַרְתִּי|and I will sweep away|1Ki.14.10|a
חֹנִים|encamped|1Ki.16.15|o
לְהַכְעִיסֵנִי|to provoke to anger me|1Ki.14.9|o
וַיֶּחְדַּל|and he ceased|1Ki.15.21|a
הַגָּשֶׁם|rain|1Ki.18.41|n
וּמָטָר|and rain|1Ki.17.1|n
בַּצָּהֳרַיִם|at the noontide|1Ki.18.27|n
קָשֶׁב|attention|1Ki.18.29|n
וַיִּגְהַר|and he crouched|1Ki.18.42|a
וְיַד|and the hand of|1Ki.18.46|n
אֱכֹל|eat|1Ki.18.41|a
שֶׁם|the name of|1Ki.16.24|n
הַשָּׁנִים|the years|1Ki.17.1|n
וְלִשְׁתּוֹת|and to drink|1Ki.18.42|o
רַגְלַיִךְ|your feet|1Ki.14.12|n
חַטֹּאתָיו|his sins|1Ki.16.19|n
חָלְיוֹ|his sickness|1Ki.17.17|n
יָשֵׁן|sleeping|1Ki.18.27|o
בִּגְלַל|on the account of|1Ki.14.16|n
וּבָאתִי|and I will go|1Ki.17.12|a
וְיִתְּנוּ|and let people give|1Ki.18.23|o
בְּיָדֵךְ|in your hand|1Ki.14.3|n
עֹנֶה|answered|1Ki.18.26|o
עֲנֵנִי|answer me|1Ki.18.37|a
וְכֵלִים|and utensils|1Ki.15.15|n
בְּחַטֹּאתָם|by their sins|1Ki.14.22|n
בְּחַטֹּאות|in the sins of|1Ki.16.31|n
קִרְבּוֹ|his inward part|1Ki.17.21|n
הֲרִימֹתִיךָ|I raised you up|1Ki.14.7|a
הֶעָפָר|the dust|1Ki.16.2|n
מָגִנֵּי|the shields of|1Ki.14.26|n
בְּהַבְלֵיהֶם|with their vanities|1Ki.16.13|n
מִתְנַכֵּרָה|acted as a stranger|1Ki.14.5|o
הַקֶּמַח|flour|1Ki.17.14|n
הַתְּעָלָה|the trench|1Ki.18.35|n
וָבָא|and coming|1Ki.15.17|o
וּבֵיתָהּ|and her household|1Ki.17.15|n
וְכָזֶה|and like this|1Ki.14.5|o
רְאִי|see|1Ki.17.23|a
וְהֵקִים|and he will raise up|1Ki.14.14|a
לַעֲבָר|to pass|1Ki.18.6|o
וְהִנְנִי|and here I am|1Ki.17.12|o
כְּמִשְׁפָּטָם|according to their custom|1Ki.18.28|n
וַיִּבְנֶה|and he built|1Ki.18.32|a
וְהַשָּׁמַיִם|and the heavens|1Ki.18.45|n
וַתַּחֲטִא|and you have caused to sin|1Ki.16.2|a
לְהַזְכִּיר|to bring to remembrance|1Ki.17.18|o
וְהַבָּמוֹת|and the high places|1Ki.15.14|n
בַּחֲרוּ|choose|1Ki.18.25|a
וּפָנִיתָ|and you will turn|1Ki.17.3|a
רִאשֹׁנָה|first|1Ki.18.25|o
וְאֵלִיָּהוּ|and Eliyahu|1Ki.18.42|p
וַיַּשְׁמֵד|and he destroyed|1Ki.16.12|a
אֱסֹר|harness|1Ki.18.44|a
אֹצְרוֹת|the treasures of|1Ki.14.26|n
לְהַכְעִיסוֹ|to provoke to anger him|1Ki.16.7|o
הַבֵּט|look|1Ki.18.43|a
וַיִּקֶן|and he bought|1Ki.16.24|a
בָּעָרֶב|in the evening|1Ki.17.6|n
וְסָפְדוּ|and they will mourn|1Ki.14.13|a
וַיִּשְׁחָטֵם|and he slaughtered them|1Ki.18.40|a
קָשַׁר|he has conspired|1Ki.16.16|a
הַחֲמִישִׁית|fifth|1Ki.14.25|o`,
`לֵאמֹר|saying|1Ki.19.2|o
וַיֵּלֶךְ|and he went|1Ki.19.3|a
כֹּל|all|1Ki.20.9|n
הַנָּבִיא|the prophet|1Ki.20.22|n
בְּנוֹ|his son|1Ki.21.29|n
אָבִיךָ|your father|1Ki.20.34|n
וְעֶשְׂרִים|and twenty|1Ki.22.42|n
עַמּוֹ|his people|1Ki.20.42|n
כְּתוּבִים|written|1Ki.22.39|o
מַלְאַךְ|the angel of|1Ki.19.7|n
וִידַעְתֶּם|and you will know|1Ki.20.28|a
אָמְרוּ|they said|1Ki.20.23|a
וַיַּכּוּ|and they struck down|1Ki.20.20|a
הַמְּלָכִים|the kings|1Ki.20.24|n
שִׁבְעַת|seven|1Ki.19.18|n
בְּעִיר|in the city of|1Ki.22.51|n
בְּגָדִים|garments|1Ki.22.10|n
אָסָא|Asa|1Ki.22.41|p
וְנָתַן|and he will give|1Ki.22.12|a
קָטֹן|small|1Ki.22.31|o
וַיִּקְבְּרוּ|and people buried|1Ki.22.37|a
לָעִיר|of the city|1Ki.21.13|n
צוֹם|a fast|1Ki.21.9|n
כֶּרֶם|the vineyard of|1Ki.21.7|n
עוֹף|the bird of|1Ki.21.24|n
וַיַּכֶּה|and he struck|1Ki.22.24|a
הַשָּׁנָה|the year|1Ki.20.22|n
הָרוּחַ|the spirit|1Ki.22.21|n
וַתִּפֹּל|and it fell|1Ki.20.30|a
וַיָּסַר|and he removed|1Ki.20.41|a
בַּבָּמוֹת|at the high places|1Ki.22.44|n
נַעֲרֵי|the young men of|1Ki.20.15|n
וַיְבַקְשׁוּ|and they have sought|1Ki.19.10|a
יָצָאוּ|they have come out|1Ki.20.18|a
עָזְבוּ|they have forsaken|1Ki.19.10|a
וַיִּפְקֹד|and he mustered|1Ki.20.15|a
יִזְרְעֶאל|Yizre’el|1Ki.21.23|p
דַּבְּרוּ|speak|1Ki.20.11|a
לְאַחְאָב|to Achav|1Ki.21.21|p
נֶגְדּוֹ|before him|1Ki.21.10|o
אֳנִיּוֹת|the ships of|1Ki.22.49|n
בֹּאִי|I come|1Ki.22.27|o
מְזַבְּחִים|sacrificing|1Ki.22.44|o
בְּיָמָיו|in his days|1Ki.21.29|n
לָרֶדֶת|to go down|1Ki.21.16|o
הֶהָמוֹן|the multitude|1Ki.20.13|n
תָּשִׂים|you will make|1Ki.20.34|a
בַּמָּה|how?|1Ki.22.21|o
וַיַּעֲבֹד|and he served|1Ki.22.54|a
הַסּוּס|the horse|1Ki.20.21|n
וְלוֹא|and not|1Ki.20.8|o
עִירוֹ|his city|1Ki.21.11|n
רַגְלִי|foot soldier|1Ki.20.29|o
יִתְהַלֵּל|he boast|1Ki.20.11|a
וַיָּשׁוּבוּ|and they turned back|1Ki.22.33|a
וְעַבְדֵי|and the servants of|1Ki.20.23|n
יָמִית|he will put to death|1Ki.19.17|a
וַיַּנַּח|and he left|1Ki.19.3|a
וַעֲשֵׂה|and do|1Ki.22.22|a
וּמַיִם|and water|1Ki.22.27|n
יַעֲשׂוּן|may they do|1Ki.19.2|a
הַמְּדִינוֹת|the provinces|1Ki.20.14|n
נְבִיאֶיךָ|your prophets|1Ki.19.10|n
מַלְאָךְ|an angel|1Ki.19.5|n
כְּאַרְבַּע|about four|1Ki.22.6|n
וְעַמְּךָ|and your people|1Ki.20.42|n
מִפָּנַי|from before me|1Ki.21.29|n
וַתִּשְׁלַח|and she sent|1Ki.19.2|a
הַטּוֹבִים|good|1Ki.20.3|o
שֹׁתֶה|drinking|1Ki.20.12|o
שִׁכּוֹר|drunken|1Ki.20.16|o
אֵצֵא|I will go out|1Ki.22.22|a
וַיַּבֵּט|and he looked|1Ki.19.6|a
מִטָּתוֹ|his bed|1Ki.21.4|n
לַחַץ|oppression|1Ki.22.27|n
בְּעִירוֹ|in his city|1Ki.21.8|n
מִקַּחַת|from taking|1Ki.22.3|o
אֱכוֹל|eat|1Ki.19.5|a
כַּצֹּאן|like flock|1Ki.22.17|n
הָרַג|he had killed|1Ki.19.1|a
תִּפְשׂוּם|seize them|1Ki.20.18|a
כָּרְעוּ|they have bowed down|1Ki.19.18|a
הַשֵּׁן|ivory|1Ki.22.39|n
הַכֶּלֶא|imprisonment|1Ki.22.27|n
אָחִי|my brother|1Ki.20.32|n
כַּרְמִי|my vineyard|1Ki.21.6|n
עֲפַר|the dust of|1Ki.20.10|n
דַּמָּשֶׂק|Damesek|1Ki.19.15|p
שַׂק|sackcloth|1Ki.21.27|n
אַדַּרְתּוֹ|his cloak|1Ki.19.19|n
וְהַמְּלָכִים|and the kings|1Ki.20.12|n
וָמֶלֶךְ|and king|1Ki.21.10|n
אֶתְּנָה|I will give|1Ki.21.2|o
וְהוֹשִׁיבוּ|and make sit|1Ki.21.9|a
בְּכֹה|by thus|1Ki.22.20|o
שָׁלְחָה|she had sent|1Ki.21.11|a
וּבְדֶרֶךְ|and in the way of|1Ki.22.53|n
וְנָשֶׁיךָ|and your wives|1Ki.20.3|n
הַכֵּינִי|strike me|1Ki.20.35|a
מִזְבְּחֹתֶיךָ|your altars|1Ki.19.10|n
כַּסְפְּךָ|your silver|1Ki.20.3|n
נֶחֱזַק|we will be strong|1Ki.20.23|a
וּזְהָבְךָ|and your gold|1Ki.20.3|n
בַּסְּפָרִים|in the letters|1Ki.21.9|n
וַתִּכְתֹּב|and she wrote|1Ki.21.8|a
יִתְנַבֵּא|he prophesies|1Ki.22.8|a
וְנִדְרְשָׁה|so we may enquire|1Ki.22.7|o
וָאִוָּתֵר|and I am left|1Ki.19.10|a
וְיִטַב|so it may be good|1Ki.21.7|o
בִּעֵר|he destroyed|1Ki.22.47|a
כַּרְמְךָ|your vineyard|1Ki.21.2|n
בַּקֶּשֶׁת|on the bow|1Ki.22.34|n
תִּמְשַׁח|you will anoint|1Ki.19.16|a
וְהַצְלַח|and succeed|1Ki.22.12|a
הָרָסוּ|they have torn down|1Ki.19.10|a
לְאִיזֶבֶל|to Izevel|1Ki.19.1|p
בַּמִּישׁוֹר|on the level ground|1Ki.20.23|n
בַּסֻּכּוֹת|in the booths|1Ki.20.12|n
סֻקַּל|he has been stoned|1Ki.21.14|a
נִכְנַע|he has humbled himself|1Ki.21.29|a
וּכְבֵית|and like the house of|1Ki.21.22|n
כְּעַמִּי|as my people|1Ki.22.4|n
כְּעַמֶּךָ|as your people|1Ki.22.4|n
מִתִּתִּי|than I to give|1Ki.21.3|o
כִּדְבָרְךָ|according to your word|1Ki.20.4|n
וְיָמֹת|so may he die|1Ki.21.10|a
כַּמֶּה|how many?|1Ki.22.16|o
לְהַכֹּתוֹ|to strike him|1Ki.20.35|o
לְקֹלָם|to their voice|1Ki.20.25|n
בְּרֹאשֵׁנוּ|on our head|1Ki.20.31|n
וְעָמַדְתָּ|and you will stand|1Ki.19.11|a
מִמְּקֹמוֹ|from his place|1Ki.20.24|n
הָסֵר|remove|1Ki.20.24|a
וְהַחַיִל|and the army|1Ki.20.19|n
הֶעָשָׂר|the ten|1Ki.19.19|n
וְהִשְׁאַרְתִּי|and I will leave|1Ki.19.18|a
דְּרָשׁ|seek|1Ki.22.5|a
מִימִינוֹ|from his right|1Ki.22.19|n
נֹגֵעַ|touching|1Ki.19.5|o
לִיהוֹשָׁפָט|of Yehoshafat|1Ki.22.52|p
מֵאֶצְלוֹ|from beside him|1Ki.20.36|n
בְּדַמֶּשֶׂק|in Damesek|1Ki.20.34|p
וּמָשַׁחְתָּ|and you will anoint|1Ki.19.15|a
חֶרְמִי|my total destruction|1Ki.20.42|n
הַבְּלִיַּעַל|worthlessness|1Ki.21.13|n
בָּאֳנִיּוֹת|in ships|1Ki.22.50|n
פַּחוֹת|governors|1Ki.20.24|n
הָרַעַשׁ|the earthquake|1Ki.19.12|n
מָנַעְתִּי|I withheld|1Ki.20.7|a`,
`הַמֶּלֶךְ|the king|2Ki.1.6|n
כֹּה|thus|2Ki.1.4|o
יָרָבְעָם|Yeravam|2Ki.3.3|p
אֵלִיָּהוּ|Eliyahu|2Ki.1.10|p
עַבְדְּךָ|your servant|2Ki.4.1|n
יַד|the hand of|2Ki.3.15|n
הַנַּעַר|the lad|2Ki.4.30|n
אִשָּׁה|a woman|2Ki.4.8|n
וַיֹּאמַר|and he said|2Ki.1.8|a
מַדּוּעַ|why?|2Ki.4.23|o
וַיָּשֻׁבוּ|and they returned|2Ki.2.18|a
אַיֵּה|where?|2Ki.2.14|o
וְשָׁם|and there|2Ki.4.8|o
וַתָּבֹא|and she came|2Ki.4.7|a
דַּמֶּשֶׂק|Damesek|2Ki.5.12|p
בֹּא|go|2Ki.5.5|a
מֵרָחוֹק|from a distance|2Ki.2.7|o
מַחֲנֵה|the camp of|2Ki.3.24|n
וַיַּעַבְרוּ|and they passed over|2Ki.2.8|a
מֵעָלָיו|from on him|2Ki.2.13|o
לֶאֱכֹל|to eat|2Ki.4.40|o
הַצָּבָא|the army|2Ki.4.13|n
וּמֶלֶךְ|and the king of|2Ki.3.9|n
וַיֵּרְדוּ|and they went down|2Ki.2.2|a
יֶשׁ|there|2Ki.4.2|o
מִנֶּגֶד|from before|2Ki.2.7|o
וַתֹּאכַל|and it consumed|2Ki.1.10|a
אֵם|the mother of|2Ki.4.30|n
נַעֲמָן|Naaman|2Ki.5.2|p
בָּנַיִךְ|your children|2Ki.4.4|n
נָפְלָה|it had fallen|2Ki.2.13|a
גֶּשֶׁם|rain|2Ki.3.17|n
וַתֵּצֵא|and she went out|2Ki.4.21|a
וְאִשָּׁה|and a woman|2Ki.4.1|n
וְדַבֵּר|and speaking|2Ki.2.11|o
וּשְׁנֵי|and two|2Ki.2.24|n
תֵּרֵד|you will come down|2Ki.1.4|a
וַיָּסֹבּוּ|and they went around|2Ki.3.9|a
וֶאֱלִישָׁע|and Elisha|2Ki.2.1|p
הַמָּיִם|the waters|2Ki.3.20|n
כָּרִים|lambs|2Ki.3.4|n
שְׁאַל|ask|2Ki.2.9|a
וְתֹאכַל|and let it consume|2Ki.1.10|o
בְּבֹאוֹ|when he comes|2Ki.4.10|o
בַּיַּרְדֵּן|in the Yarden|2Ki.5.10|p
צֶמֶד|a pair of|2Ki.5.17|n
מְלֹא|the fullness of|2Ki.4.39|n
וַיֵּלֵכוּ|and they went|2Ki.5.24|a
וִיהוֹשָׁפָט|and Yehoshafat|2Ki.3.12|p
קֶמַח|flour|2Ki.4.41|n
גֵּבִים|ditches|2Ki.3.16|n
שִׁלְחָה|send|2Ki.4.22|a
וַתַּעֲמֹד|and she stood|2Ki.4.12|a
חַיָּה|living|2Ki.4.16|o
לְנַעֲרוֹ|to his servant|2Ki.4.38|n
לְהִלָּחֶם|to fight|2Ki.3.21|o
יִמָּלֵא|it will be filled|2Ki.3.17|a
אֶעֶזְבֶךָּ|I will leave you|2Ki.2.2|a
אֵלִיָּה|Eliyahu|2Ki.1.3|p
מוֹשַׁב|the location of|2Ki.2.19|n
הָעֲלִיָּה|the upper room|2Ki.4.11|n
בָּנֶיהָ|her children|2Ki.4.5|n
תֵּן|give|2Ki.4.42|a
לֹקֵחַ|about to take|2Ki.2.3|o
לְעַבְדְּךָ|to your servant|2Ki.5.17|n
וַתִּשְׁתַּחוּ|and she bowed down|2Ki.4.37|a
כַּפָּיו|his palms|2Ki.4.34|n
וָהֵנָּה|and hither|2Ki.2.8|o
הַסִּיר|the pot|2Ki.4.38|n
בְּמֶלֶךְ|against the king of|2Ki.3.5|n
וְעָמַד|and he will stand|2Ki.5.11|a
וַיַּחֲזֵק|and he took hold|2Ki.2.12|a
שֵׁב|remain|2Ki.2.2|a
מֵאִתּוֹ|from with him|2Ki.4.5|o
עָמַדְתִּי|I stand|2Ki.3.14|a
יְלָדִים|boys|2Ki.2.24|n
שַׁבָּת|Shabbat|2Ki.4.23|n
אַבִּיט|I will look|2Ki.3.14|a
אַדֶּרֶת|the cloak of|2Ki.2.13|n
חָשַׂךְ|he has restrained|2Ki.5.20|a
וּמִשָּׁם|and from there|2Ki.2.25|o
וְשַׂמְתָּ|and you will put|2Ki.4.29|a
לִשְׁאוֹל|to ask|2Ki.2.10|o
וּפָרָשָׁיו|and its horsemen|2Ki.2.12|n
מֶלַח|salt|2Ki.2.20|n
הַבְּכוֹר|the firstborn|2Ki.3.27|n
שְׁבַע|seven|2Ki.3.26|n
וַאֲרָם|and Aram|2Ki.5.2|p
וַיְמָאֵן|and he refused|2Ki.5.16|a
וָלֵךְ|and go|2Ki.4.24|a
עָלִיתָ|you have gone up|2Ki.1.4|a
וְיֹאכֵלוּ|so they may eat|2Ki.4.41|o
וַתֵּרֶד|and it came down|2Ki.1.10|a
כֵּלִים|vessels|2Ki.4.3|n
וַחֲמִשָּׁיו|and his fifty|2Ki.1.9|n
הַחֲמִשִּׁים|the fifty|2Ki.1.10|n
מִצָּרַעְתּוֹ|from his skin disease|2Ki.5.3|n
וַיְבִיאֵהוּ|and he brought him|2Ki.4.20|a
לֶךְ|come|2Ki.5.5|a
וְאִישָׁהּ|and her husband|2Ki.4.14|n
לֶאֱכָל|to eat|2Ki.4.8|o
בִּשְׁנֵי|in two|2Ki.5.23|n
וּשְׁתִיתֶם|and you will drink|2Ki.3.17|a
מַחֲנֵהוּ|his camp|2Ki.5.15|n
הַצָּהֳרַיִם|the noontide|2Ki.4.20|n
וַיִּפְקַח|and he opened|2Ki.4.35|a
חֲלִיפוֹת|the changes of|2Ki.5.5|n
אֲדֻמִּים|red|2Ki.3.22|o
שְׁפֹת|put on|2Ki.4.38|a
מֵאוֹתוֹ|from him|2Ki.3.11|o
הַיַּרְדֵּנָה|to the Yarden|2Ki.2.6|p
שַׁאֲלִי|ask|2Ki.4.3|a
אִמֶּךָ|your mother|2Ki.3.13|n
וָמַעְלָה|and up -wards|2Ki.3.21|o
הַגֵּאָיוֹת|the valleys|2Ki.2.16|n
גְּדוּדִים|marauding bands|2Ki.5.2|n
מַעְיַן|the spring of|2Ki.3.25|n
אֲבָל|indeed|2Ki.4.14|o
רֵדָה|come down|2Ki.1.9|a
תֵּרֶד|let it come down|2Ki.1.10|a
חֲמִשֶּׁיךָ|your fifty|2Ki.1.10|n
חֲמִשָּׁיו|his fifty|2Ki.1.10|n
וַתִּסְגֹּר|and she shut|2Ki.4.5|a
פָּשַׁע|he has rebelled|2Ki.3.7|a
וּטְהָר|and be clean|2Ki.5.10|a
וַיִּכְרַע|and he bowed down|2Ki.1.13|a
בַּסְעָרָה|by the whirlwind|2Ki.2.1|n
יִסְלַח|may he forgive|2Ki.5.18|a
הֶחֱשׁוּ|be silent|2Ki.2.3|a
וֶאֱמָר|and say|2Ki.4.26|a
מֵעִמָּךְ|from with you|2Ki.2.9|o
לִשְׁנַיִם|into two|2Ki.2.12|n
וּשְׁנֵיהֶם|and two of them|2Ki.2.7|n
תַּפִּילוּ|you will make fall|2Ki.3.19|a
וְהַמַּיִם|and the waters|2Ki.2.19|n
מֵימֵי|the waters of|2Ki.5.12|n
אֲבָנֶיהָ|its stones|2Ki.3.25|n
כְּסוּסַי|as my horses|2Ki.3.7|n
כְּסוּסֶיךָ|as your horses|2Ki.3.7|n
וְעֶשֶׂר|and ten|2Ki.5.5|n
לִקְרָאתֵנוּ|to meet us|2Ki.1.6|o
יָכֹלוּ|they were able|2Ki.3.26|a
וְכַפָּיו|and his palms|2Ki.4.34|n
מַגִּשִׁים|bringing|2Ki.4.5|o
לְנֶגֶד|to before|2Ki.1.13|o
מֶרְכַּבְתּוֹ|his chariot|2Ki.5.26|n
צָעֲקָה|she cried out|2Ki.4.1|a
וַיִּשְׁבּוּ|and they had taken captive|2Ki.5.2|a
בַּסִּיר|in the pot|2Ki.4.40|n
הַרְפֵּה|refrain|2Ki.4.27|a
מִטָּה|a bed|2Ki.4.10|n
בִּרְכֶּיהָ|her knees|2Ki.4.20|n`,
`עַד|until|2Ki.6.25|o
עָשָׂה|he did|2Ki.8.23|a
אֲלֵיהֶם|to them|2Ki.6.11|o
אִתּוֹ|with him|2Ki.6.32|o
עִיר|the city of|2Ki.10.25|n
רֹאשׁ|the head of|2Ki.6.25|n
וַיֵּצֵא|and he went out|2Ki.6.15|a
אֱלִישָׁע|Elisha|2Ki.6.1|p
וַיִּמְלֹךְ|and he became king|2Ki.8.15|a
יֵהוּא|Yehu|2Ki.9.2|p
בִּירוּשָׁלִָם|in Yerushalayim|2Ki.8.17|p
בְּשֹׁמְרוֹן|in Shomron|2Ki.6.25|p
תַּעֲשֶׂה|you will do|2Ki.8.12|a
וַיִּרְאוּ|and they saw|2Ki.6.20|a
רֹאֶה|seeing|2Ki.9.17|o
תֹּאמַר|you will say|2Ki.10.5|a
סָר|he turned aside|2Ki.10.29|a
שְׁלָחַנִי|he has sent me|2Ki.8.9|a
נַעֲשֶׂה|we will do|2Ki.10.5|a
אֹתְךָ|you|2Ki.8.13|o
הָרֶכֶב|the chariotry|2Ki.8.21|n
בְּעֵינַי|in my view|2Ki.10.30|n
אִיזֶבֶל|Izevel|2Ki.9.10|p
שָׂרִיד|a survivor|2Ki.10.11|n
וְאַרְבָּעָה|and four|2Ki.7.3|n
בַּשּׁוֹפָר|on the trumpet|2Ki.9.13|n
וַיַּגֶּד|and he told|2Ki.10.8|a
קִרְאוּ|summon|2Ki.10.19|a
הַזְּקֵנִים|the elders|2Ki.6.32|o
חַטֹּאות|the sins of|2Ki.10.31|n
הַכְּלָבִים|the dogs|2Ki.9.10|n
וְלָקַחְתָּ|and you will take|2Ki.9.3|a
וַיֹּאכְלוּ|and they ate|2Ki.6.23|a
בַּשַּׁעַר|in the gate|2Ki.7.17|n
תְּדַבֵּר|you speak|2Ki.6.12|a
הָרָצִים|the runners|2Ki.10.25|o
הַדֶּלֶת|the door|2Ki.6.32|n
וַיִּכְתֹּב|and he wrote|2Ki.10.1|a
אִתָּנוּ|with us|2Ki.6.16|o
וְיֵהוּא|and Yehu|2Ki.9.11|p
בַּאֲשֶׁר|in where|2Ki.8.1|o
יֵשְׁבוּ|they will sit|2Ki.10.30|a
כְּבֵית|like the house of|2Ki.8.27|n
אַחֲרַי|after me|2Ki.6.19|o
הַחַלּוֹן|the window|2Ki.9.30|n
הֶחֱיָה|he had restored to life|2Ki.8.1|a
בְּשֶׁקֶל|for a shekel|2Ki.7.1|n
שֹׁמְעִים|listening|2Ki.10.6|o
וַיָּצַר|and he laid siege|2Ki.6.24|a
תִּחְיֶה|you will live|2Ki.8.10|a
וְשִׁלַּמְתִּי|and I will repay|2Ki.9.26|a
הַמַּכִּים|the wounds|2Ki.8.29|n
וַתַּעַשׂ|and she did|2Ki.8.2|a
וַיַּעֲלֵהוּ|and he took him up|2Ki.10.15|a
תֹּאכֵל|you will eat|2Ki.7.19|a
נִשְׁאֲרוּ|they are left|2Ki.7.13|a
הַחֵצִי|the arrow|2Ki.9.24|n
וְיֹאמַר|and he may say|2Ki.9.17|o
דְּעוּ|know|2Ki.10.10|a
אַחֲרָי|after me|2Ki.9.18|o
הַחֹמָה|the wall|2Ki.6.26|n
וַיְמַהֲרוּ|and they hurried|2Ki.9.13|a
נִיר|a lamp|2Ki.8.19|n
טוּב|the good thing of|2Ki.8.9|n
וַיַּמְלִכוּ|and they made king|2Ki.8.20|a
וּרְאִיתֶם|and you will see|2Ki.10.3|a
הַגֶּד|tell|2Ki.9.12|a
אֵפוֹא|then|2Ki.10.10|o
מְשַׁחְתִּיךָ|I anoint you|2Ki.9.3|a
מֵעֲבָדָיו|from his servants|2Ki.6.12|n
עָבַד|he served|2Ki.10.18|a
יִפָּקֵד|he will be missing|2Ki.10.19|a
וַיִּשְׁתּוּ|and they drank|2Ki.6.23|a
וְרֶכֶב|and the chariotry of|2Ki.6.17|n
סֹלֶת|fine flour|2Ki.7.1|n
אֲרֻבּוֹת|windows|2Ki.7.2|n
וַיָּקוּמוּ|and they arose|2Ki.7.5|a
בַּשָּׁעַר|in the gate|2Ki.9.31|n
הַשָּׁלוֹם|peace|2Ki.9.22|n
אִמְּךָ|your mother|2Ki.9.22|n
וְהַבָּשָׁן|and Bashan|2Ki.10.33|p
פְּקַח|open|2Ki.6.17|a
הַבַּיְתָה|to the house|2Ki.9.6|n
וְהַיָּמִים|and the days|2Ki.10.36|n
הַךְ|strike|2Ki.6.18|a
בִּגְדוֹ|his garment|2Ki.9.13|n
הַכֶּלֶב|the dog|2Ki.8.13|n
בְּרִכְבּוֹ|in his chariot|2Ki.9.21|n
אָסוּר|tied up|2Ki.7.10|o
בְּחֵלֶק|in the territory of|2Ki.9.10|n
הַשָּׁלִישׁ|the officer|2Ki.7.2|n
בַּנֶּשֶׁף|at twilight|2Ki.7.5|n
אָמְרָה|she said|2Ki.6.28|a
בֵּיתָהּ|her house|2Ki.8.3|n
לֵכוּ|go|2Ki.6.2|a
וָמָתְנוּ|and we will die|2Ki.7.4|a
כֹּהֲנָיו|his kohanim|2Ki.10.19|n
הִנְּךָ|here you|2Ki.7.19|o
מָצְאוּ|they found|2Ki.9.35|a
וּלְשָׁלוֹם|and to peace|2Ki.9.18|n
וַיִּמָּלֵא|and it was filled|2Ki.10.21|a
וַיָּנוּסוּ|and they fled|2Ki.7.7|a
סוּסֵיהֶם|their horses|2Ki.7.7|n
זְכֹר|remember|2Ki.9.25|a
וַיִּפְתַּח|and he opened|2Ki.9.10|a
וְנִקַּמְתִּי|and I will avenge|2Ki.9.7|a
חֶדֶר|a room|2Ki.9.2|n
בְּחֶלְקַת|in the portion of|2Ki.9.25|n
מֵחֳלִי|from sickness|2Ki.8.8|n
עֲצָרָה|an assembly|2Ki.10.20|n
בַּפּוּךְ|with eye-paint|2Ki.9.30|n
מִבָּיִת|from inside|2Ki.6.30|n
וְעָזוּב|and freed|2Ki.9.8|o
וְהַגִּלְעָד|and Gilad|2Ki.10.33|p
לְהַשְׁחִית|to destroy|2Ki.8.19|o
אָהֳלֵיהֶם|their tents|2Ki.7.7|n
וַיִּפְרֹשׂ|and he spread out|2Ki.8.15|a
פָּלִיט|an escapee|2Ki.9.15|n
וְיֵלְכוּ|and they may go|2Ki.6.22|o
וְאִתְּכֶם|and with you|2Ki.10.2|o
וְנֹאכְלֶנּוּ|so we may eat him|2Ki.6.28|o
יַכֻּהוּ|they wounded him|2Ki.8.29|a
שָׂדָהּ|her field|2Ki.8.3|n
בְּהִלָּחֲמוֹ|when he fought|2Ki.8.29|o
וַיָּנֹס|and he fled|2Ki.9.10|a
וְהַזְּקֵנִים|and the elders|2Ki.6.32|o
הַשְׁלִכֵהוּ|throw him|2Ki.9.25|a
לְהִתְרַפֵּא|to get himself healed|2Ki.8.29|o
וַיִּתְּצוּ|and they pulled down|2Ki.10.27|a
בַּחֶלְקָה|on the portion of land|2Ki.9.26|n
וַיַּטְמִנוּ|and they hid|2Ki.7.8|a
וּבֹאוּ|and come|2Ki.10.6|a
הוֹצֵא|bring out|2Ki.10.22|a
בְּחַרְבְּךָ|by your sword|2Ki.6.22|n
מַפִּיל|making fall|2Ki.6.5|o
לָפֶה|to mouth|2Ki.10.21|n
וַיִּמְצָאֻהוּ|and they found him|2Ki.9.21|a
הִשָּׁמֶר|take care|2Ki.6.9|a
וְחַיִל|and an army|2Ki.6.14|n
בִּלְבָבִי|in my heart|2Ki.10.30|n
בֹּשׁ|was ashamed|2Ki.8.11|o
וָרָכֶב|and chariotry|2Ki.6.15|n
וָאֶהְרְגֵהוּ|and I killed him|2Ki.10.9|a
וַיַּשְׁלֶךְ|and he threw|2Ki.6.6|a
לָרָצִים|to the runners|2Ki.10.25|o
בֹּכֶה|weeping|2Ki.8.12|o
מְסַפֵּר|recounting|2Ki.8.5|o
וַיִּתְפְּשׂוּם|and they seized them|2Ki.10.14|a
צַדִּקִים|righteous|2Ki.10.9|o
חֲגֹר|gird up|2Ki.9.1|a
וְעָצוּר|and shut up|2Ki.9.8|o
וַיִּצֹק|and he poured|2Ki.9.6|a
מַצְּבוֹת|the sacred pillars of|2Ki.10.26|n
מַצְּבַת|the sacred pillar of|2Ki.10.27|n
צְמָדִים|pairs|2Ki.9.25|n
חֲתַן|the son-in-law of|2Ki.8.27|n
וְעֹלְלֵיהֶם|and their children|2Ki.8.12|n`,
`וַיְהִי|and it was|2Ki.12.7|a
אֹתָם|them|2Ki.11.4|o
בְּעֵינֵי|in the eyes of|2Ki.12.3|n
שָׁנִים|years|2Ki.11.3|n
פָּנָיו|his face|2Ki.12.18|n
לְמַלְכֵי|of the kings of|2Ki.12.20|n
אִמּוֹ|his mother|2Ki.12.2|n
יְהוֹשָׁפָט|Yehoshafat|2Ki.12.19|p
צָפוֹנָה|north -ward|2Ki.16.14|n
יְהוֹיָדָע|Yehoyada|2Ki.11.4|p
וּבֵית|and the house of|2Ki.12.19|n
רָאוּ|they saw|2Ki.13.21|a
פְּעָמִים|times|2Ki.13.18|n
וִיהוּדָה|and Yehudah|2Ki.14.10|p
הִשְׁאִיר|he left|2Ki.13.7|a
יוֹנָה|Yonah|2Ki.14.25|p
הַשַּׁבָּת|the Shabbat|2Ki.11.5|n
בְּשַׁעַר|at the gate of|2Ki.11.6|n
וּשְׁתַּיִם|and two|2Ki.15.2|n
בְּנָהּ|her son|2Ki.11.1|n
כִּכַּר|the talent of|2Ki.15.19|n
סָרוּ|they were removed|2Ki.12.4|a
הַחִיצוֹנָה|outer|2Ki.16.18|o
תַּחְתֶּיהָ|under it|2Ki.16.17|n
מוֹשִׁיעַ|a deliverer|2Ki.13.5|o
אַבְרָהָם|Avraham|2Ki.13.23|p
לַכֹּהֲנִים|to the kohanim|2Ki.12.17|n
הַנִּמְצָא|which was found|2Ki.12.11|o
אָבוֹת|fathers|2Ki.14.6|n
וַיְמִיתֵהוּ|and he killed him|2Ki.15.10|a
וַחֲמִשִּׁים|and fifty|2Ki.15.2|n
נִלְחַם|he waged war|2Ki.13.12|a
לְיָרָבְעָם|of Yeravam|2Ki.15.1|p
וַיַּקְרֵב|and he brought near|2Ki.16.14|a
וַיִּפֶן|and he turned|2Ki.13.23|a
וְשָׁלֹשׁ|and three|2Ki.12.7|n
קֶשֶׁר|a conspiracy|2Ki.14.19|n
מְבוֹא|the entrance of|2Ki.11.16|n
הָעַמּוּד|the pillar|2Ki.11.14|n
אֲנָשָׁיו|his men|2Ki.11.9|n
הַשְּׁלִשִׁית|the third|2Ki.11.5|o
מֵעֲלֵיהֶם|from on them|2Ki.16.17|o
הֵמִית|he put to death|2Ki.14.6|a
כְּדָוִד|like David|2Ki.14.3|p
וּבַשָּׁנָה|and in the year|2Ki.11.4|n
וּלְבִלְתִּי|and to not|2Ki.12.9|n
הַמֵּאוֹת|the hundreds|2Ki.11.4|n
וִהְיוּ|and be|2Ki.11.8|a
תִּקְחוּ|you take|2Ki.12.8|a
וַיְצַוֶּה|and he commanded|2Ki.16.15|a
וּמְקַטְּרִים|and making smoke|2Ki.12.4|o
הַמִּזְבְּחוֹת|the altars|2Ki.11.18|n
בְּרִיתוֹ|his covenant|2Ki.13.23|n
אַשּׁוּרָה|to Ashur|2Ki.15.29|p
הַשְּׁלָמִים|the peace offerings|2Ki.16.13|n
וָתֵשַׁע|and nine|2Ki.14.2|n
הַיְמָנִית|south|2Ki.11.11|o
יָמָיו|his days|2Ki.12.3|n
לְהַכּוֹת|to strike|2Ki.13.19|o
לְיוֹאָשׁ|of Yoash|2Ki.13.1|p
וּמִבֵּין|and from between|2Ki.16.14|o
וְכֵלָיו|and his weapons|2Ki.11.8|n
לְחַזֵּק|to repair|2Ki.12.13|o
וְיָרָבְעָם|and Yeravam|2Ki.13.13|p
עֹזֵר|a helper|2Ki.14.26|o
וַיִּנָּגֶף|and it was defeated|2Ki.14.12|a
וַיִּקְשֹׁר|and he conspired|2Ki.15.10|a
לָחַץ|he oppressed|2Ki.13.4|a
וַיַּעֲשֶׂה|and he did|2Ki.13.11|a
וְלָקַח|and he took|2Ki.14.14|a
אֵינְכֶם|not you|2Ki.12.8|n
שְׁנָתָיִם|two years|2Ki.15.23|n
וְהַכֶּסֶף|and the silver|2Ki.14.14|n
הַמּוּבָא|which was brought|2Ki.12.10|o
מֵחַטֹּאות|from the sins of|2Ki.13.6|n
עֹלַת|the burnt offering of|2Ki.16.15|n
מִנְחָתוֹ|his flour offering|2Ki.16.13|n
וּבָנִים|and sons|2Ki.14.6|n
וְשֵׁב|and remain|2Ki.14.10|a
וְהִכִּיתָ|and you will strike down|2Ki.13.17|a
וַיְחִי|and he lived|2Ki.13.21|a
כָּף|a palm|2Ki.11.12|n
וַיְחַל|and he entreated|2Ki.13.4|a
מִיָּמִין|from right|2Ki.12.10|n
הַקֶּשֶׁת|the bow|2Ki.13.16|n
מִדַּמֶּשֶׂק|from Damesek|2Ki.16.11|p
וְאֶפֶס|and there not|2Ki.14.26|n
פְּקֻדּוֹת|overseers|2Ki.11.18|n
מְצֹרָע|having a skin disease|2Ki.15.5|o
הִכֻּהוּ|they struck him down|2Ki.12.22|a
וְהַכֹּהֵן|and the kohen|2Ki.12.11|n
לִבֶּךָ|your heart|2Ki.14.10|n
חַטֹּאת|the sins of|2Ki.13.2|n
שִׁבְּרוּ|they broke|2Ki.11.18|a
מִכֶּתֶף|from the side of|2Ki.11.11|n
יוּמְתוּ|they will be put to death|2Ki.14.6|a
וַתִּקְרַע|and she tore|2Ki.11.14|a
וְחִצִּים|and arrows|2Ki.13.15|n
הַיָּדוֹת|the hands|2Ki.11.7|n
וַתִּשְׁמַע|and she heard|2Ki.11.13|a
כִּרְאוֹתָם|when they saw|2Ki.12.11|o
וַיֹּרִידוּ|and they took down|2Ki.11.19|a
לֶב|the heart of|2Ki.12.5|n
כַּמִּשְׁפָּט|according to the custom|2Ki.11.14|n
וַיְצַוֵּם|and he commanded them|2Ki.11.5|a
וְשָׁמְרוּ|and they will keep|2Ki.11.7|a
וַיּוֹשִׁיעֵם|and he delivered them|2Ki.14.27|a
שֹׁמְרוֹנָה|to Shomron|2Ki.14.14|p
לַאֲרָם|to Aram|2Ki.16.6|p
עֹלָתוֹ|his burnt offering|2Ki.16.13|n
הִשְׁלִיכָם|he threw them|2Ki.13.23|a
בְּאָהֳלֵיהֶם|in their tents|2Ki.13.5|n
פְּתַח|open|2Ki.13.17|a
וַיְקַטֵּר|and he made smoke|2Ki.16.4|a
בְּאֹצְרוֹת|in the treasuries of|2Ki.12.19|n
וְלִקְנוֹת|and to acquire|2Ki.12.13|o
קָשָׁר|he conspired|2Ki.15.15|a
וַיִּקְצֹף|and he was angry|2Ki.13.19|a
וַיַּסֵּךְ|and he poured out|2Ki.16.13|a
הַפִּנָּה|the corner|2Ki.14.13|n
וְקִשְׁרוֹ|and his conspiracy|2Ki.15.15|n
זְכַרְיָהוּ|Zecharyah|2Ki.15.8|p`,
`וְלֹא|and not|2Ki.17.4|o
וְעַתָּה|and now|2Ki.19.19|o
פְּנֵי|the face of|2Ki.18.24|n
מֵאוֹת|hundred|2Ki.18.14|n
סֵפֶר|the scroll of|2Ki.20.20|n
מֵאֵת|from with|2Ki.20.9|o
כְּכֹל|according to all|2Ki.18.3|n
הִכָּה|he struck down|2Ki.18.8|a
תַּחְתָּיו|in place of him|2Ki.21.24|n
אָחָז|Achaz|2Ki.18.1|p
סוּסִים|horses|2Ki.18.23|n
הַסֹּפֵר|the scribe|2Ki.18.18|n
וַיָּבֵא|and he brought|2Ki.17.24|a
וְזֶה|and this|2Ki.19.29|o
עֹשִׂים|doing|2Ki.17.34|o
וְאַחֲרֵי|and after|2Ki.17.15|o
עֲבָדַי|my servants|2Ki.17.13|n
יְדֵי|the hands of|2Ki.19.18|n
שָׁקֵה|commander|2Ki.18.17|o
מִתַּחַת|from under|2Ki.17.7|n
וַיַּעַמְדוּ|and they stood|2Ki.18.17|a
בְּרָכָה|a blessing|2Ki.18.31|n
מִפָּנָיו|from before him|2Ki.17.20|n
חָלָה|he became sick|2Ki.20.1|a
שְׂדֵה|the field of|2Ki.18.17|n
וַיִּשְׁתַּחֲווּ|and they bowed down|2Ki.17.16|a
בְּבֵיתוֹ|in his house|2Ki.20.13|n
בְּגָדָיו|his clothes|2Ki.19.1|n
הַכְּרֻבִים|the cherubim|2Ki.19.15|n
חִזְקִיָּה|Chizkiyahu|2Ki.18.1|p
מָרוֹם|height|2Ki.19.22|n
וְאִכְלוּ|and eat|2Ki.18.31|a
וּדְבַשׁ|and honey|2Ki.18.32|n
יְרֵאִים|fearing|2Ki.17.32|o
וּלְמַעַן|and for sake of|2Ki.19.34|o
שָׁלַחְתִּי|I sent|2Ki.17.13|a
אֲבֹתֵיכֶם|your ancestors|2Ki.17.13|n
פָּנֶיהָ|its face|2Ki.21.13|n
לְהַכְעִיס|to provoke to anger|2Ki.17.11|o
בְּגַן|in the garden of|2Ki.21.18|n
לְמַעֲנִי|my for own sake|2Ki.19.34|o
כָּרַתִּי|I made|2Ki.17.38|a
עָרֵיהֶם|their cities|2Ki.17.9|n
אֹיְבֵיכֶם|your enemies|2Ki.17.39|o
בְּכִי|weeping|2Ki.20.3|n
יַצִּילֵנוּ|he will deliver us|2Ki.18.30|a
הִצִּילוּ|they have delivered|2Ki.18.34|a
וַיַּעֲזֹב|and he forsook|2Ki.21.22|a
תִּשְׁתַּחֲווּ|you will bow down|2Ki.17.36|a
בְּכַף|with the sole of|2Ki.19.24|n
לְחָרֵף|to taunt|2Ki.19.4|o
חֵרַפְתָּ|have you taunted|2Ki.19.22|a
יָדָעְתִּי|I know|2Ki.19.27|a
וְנָשָׂאתָ|and you will lift up|2Ki.19.4|a
וּבִזְרוֹעַ|and by an arm|2Ki.17.36|n
קִנְאַת|the zeal of|2Ki.19.31|n
לְהַצִּיל|to deliver|2Ki.18.29|o
וּכְרָמִים|and vineyards|2Ki.18.32|n
בְּצֻרוֹת|fortified|2Ki.19.25|o
בַּדְּבָרִים|the words|2Ki.19.4|n
תָּשִׁיב|will you turn back|2Ki.18.24|a
עָלִיתִי|have I come up|2Ki.18.25|a
דַּבֶּר|speak|2Ki.18.26|a
חַתּוּ|they were dismayed|2Ki.19.26|a
בַּשָּׂק|with sackcloth|2Ki.19.1|n
הִתְרַגֶּזְךָ|raging you|2Ki.19.27|o
בָּזָה|she has despised|2Ki.19.21|a
שֹׁרֶשׁ|a root|2Ki.19.30|n
הַתִּיכֹנָה|middle|2Ki.20.4|o
וְגַנּוֹתִי|and I will defend|2Ki.19.34|a
מֶמְשַׁלְתּוֹ|his realm|2Ki.20.13|n
אֵינָם|they not|2Ki.17.26|n
וְנִטְעוּ|and plant|2Ki.19.29|a
וּגְבוּרָה|and strength|2Ki.18.20|n
מַסֵּכָה|a molten image|2Ki.17.16|n
הָעֶלְיוֹנָה|upper|2Ki.18.17|o
מִשֹּׁמְרוֹן|from Shomron|2Ki.17.28|p
זְכָר|remember|2Ki.20.3|a
וּמֵאַיִן|and from where?|2Ki.20.14|o
הִגְלוּ|they had taken into exile|2Ki.17.28|a
הַצֵּל|the shadow|2Ki.20.9|n
מִמִּגְדַּל|from a tower of|2Ki.17.9|n
לְבֵיתֶךָ|to your household|2Ki.20.1|n
שָׁמָעְתִּי|I have heard|2Ki.19.20|a
תָּמֻתוּ|you will die|2Ki.18.32|a
וְאֵינָם|and they not|2Ki.17.34|n
יָרְדָה|it had gone down|2Ki.20.11|a
מִזְבְּחֹתָיו|his altars|2Ki.18.22|n
מִזְבְּחֹת|altars|2Ki.21.3|n
הַסְּפָרִים|the letters|2Ki.19.14|n
וַיֶּגֶל|and he took into exile|2Ki.17.6|a
תּוֹלִיד|you will father|2Ki.20.18|a
וְשִׁבַּר|and he broke|2Ki.18.4|a
מַכְעִסִים|provoking to anger|2Ki.21.15|o
וּבְאֹצְרוֹת|and in the treasuries of|2Ki.18.15|n
לְהַחֲרִימָם|by totally destroying them|2Ki.19.11|o
בַּשַּׂקִּים|with sackcloth|2Ki.19.2|n
וְנָטַשְׁתִּי|and I will abandon|2Ki.21.14|a
וַיִּקְשְׁרוּ|and they conspired|2Ki.21.23|a
גַּגּוֹת|roofs|2Ki.19.26|n
נָסַע|he had departed|2Ki.19.8|a
גַּלִּים|heaps|2Ki.19.25|n
יַשְׂכִּיל|he prospered|2Ki.18.7|a
סָרִיסִים|eunuchs|2Ki.20.18|n
וּפְלֵיטָה|and an escaped remnant|2Ki.19.31|n
שֹׁסִים|plunderers|2Ki.17.20|o
מִשְׁעֶנֶת|the staff of|2Ki.18.21|n
גִּדְּפוּ|they have blasphemed|2Ki.19.6|a
פִּרְיָם|their fruit|2Ki.19.29|n
זִרְעוּ|sow|2Ki.19.29|a
הַבְּצֻרוֹת|fortified|2Ki.18.13|o
דִּמְעָתֶךָ|your tear|2Ki.20.5|n
לְמָטָּה|downwards|2Ki.19.30|o
חָרָן|Charan|2Ki.19.12|p
וַיֹּשֶׁב|and he caused to dwell|2Ki.17.6|a
מֵהַכֹּהֲנִים|from the kohanim|2Ki.17.27|n
עֹבְדִים|serving|2Ki.17.33|o
הָאֲרָיוֹת|lions|2Ki.17.25|n
נוֹצְרִים|watchmen|2Ki.17.9|o
וְאֵלֶיךָ|and to you|2Ki.18.27|o
מֶלֶך|the king of|2Ki.19.9|n
הֶרְאָם|he showed them|2Ki.20.13|a
וּצְאוּ|and come out|2Ki.18.31|a
וְצֵאתְךָ|and going you out|2Ki.19.27|o
כַּגּוֹיִם|like the nations|2Ki.17.11|n
וְהִפַּלְתִּיו|and I will make fall him|2Ki.19.7|a
סְבִיבֹתָם|around them|2Ki.17.15|n
כְּמִשְׁפַּט|according to the custom of|2Ki.17.33|n
וְהַטּוֹב|and the good|2Ki.20.3|o
וְאֶכְרֹת|so I may cut down|2Ki.19.23|o
הַנִּמְצָאָה|which is found|2Ki.19.4|o
תַּעֲנֻהוּ|you must answer him|2Ki.18.36|a
וָאֶבֶן|and stone|2Ki.19.18|n
בְּחֵיל|with an army|2Ki.18.17|n
וּשְׁתוּ|and drink|2Ki.18.31|a
הוֹשִׁיעֵנוּ|save us|2Ki.19.19|a
וְשָׁתִיתִי|and I have drunk|2Ki.19.24|a
לְהוֹשִׁיעָהּ|to deliver it|2Ki.19.34|o
בְּאַפֶּךָ|in your nose|2Ki.19.28|n
תִּנָּצֵל|will you be delivered?|2Ki.19.11|a
אַצִּילְךָ|I will deliver you|2Ki.20.6|a
לְלֵדָה|for giving birth|2Ki.19.3|n
מֵחַטָּאתוֹ|from his sin|2Ki.21.16|n
וְיָסְפָה|and it will add|2Ki.19.30|a
אָזְנְךָ|your ear|2Ki.19.16|n
מִשְׁתַּחֲוֶה|bowing down|2Ki.19.37|o
לְרֶכֶב|for chariotry|2Ki.18.24|n
וְהַשְׁחִיתָהּ|and destroy it|2Ki.18.25|a
בָּמֹתָיו|his high places|2Ki.18.22|n
נִמְלְטוּ|they escaped|2Ki.19.37|a
מִתְכַּסִּים|covered|2Ki.19.2|o
בָּטָחְנוּ|we trust|2Ki.18.22|a
יַבְטַח|he make trust|2Ki.18.30|a
וַיִּתְפְּשֵׂם|and he seized them|2Ki.18.13|a
וִיצַרְתִּיהָ|and I planned it|2Ki.19.25|a
אֲרָזָיו|its cedars|2Ki.19.23|n
בִּשְׂפָתֶיךָ|on your lips|2Ki.19.28|n
נָקֵל|it is trifling|2Ki.20.10|a
הֶחֱרִיבוּ|they have made desolate|2Ki.19.17|a
וַיִּפְרְשֵׂהוּ|and he spread it out|2Ki.19.14|a
קִצּוֹ|its end|2Ki.19.23|n
בְּמַעֲלוֹת|on the steps of|2Ki.20.11|n
בַּמַּעֲלוֹת|on the steps|2Ki.20.11|n
הֵנִיעָה|she has shaken|2Ki.19.21|a
וְקִצְרוּ|and reap|2Ki.19.29|a
אַיּוֹ|he where ?|2Ki.19.13|o
עֲגָלִים|calves|2Ki.17.16|n
בְּרֹשָׁיו|its pines|2Ki.19.23|n
מָרַדְתָּ|you have rebelled|2Ki.18.20|a
פְּגָרִים|corpses|2Ki.19.35|n
מַצֵּבוֹת|sacred pillars|2Ki.17.10|n
הָרָצוּץ|crushed|2Ki.18.21|o
יִסָּמֵךְ|he will support himself|2Ki.18.21|a
בִּתְעָלַת|at the conduit of|2Ki.18.17|n`,
`לִי|to me|2Ki.22.10|o
יְרוּשָׁלִַם|Yerushalayim|2Ki.23.2|p
אַנְשֵׁי|the men of|2Ki.24.16|n
רַב|the chief of|2Ki.25.8|n
וַאֲשֶׁר|and which|2Ki.25.15|o
בִּשְׁנַת|in year|2Ki.24.12|n
גְּדוֹלָה|great|2Ki.22.13|o
הַבָּיִת|the house|2Ki.22.5|n
יֹאשִׁיָּהוּ|Yoshiyahu|2Ki.22.1|p
מַעֲשֵׂה|the work of|2Ki.22.17|n
שָׁמַעְתִּי|I have heard|2Ki.22.19|a
בְּעָרֵי|in the cities of|2Ki.23.5|n
יִשְׁמָעֵאל|Yishmael|2Ki.25.25|p
הֶחֱטִיא|he caused to sin|2Ki.23.15|a
הַיָּשָׁר|the right|2Ki.22.2|o
עֵצִים|wood|2Ki.22.6|n
תֹּאמְרוּ|you will say|2Ki.22.18|a
וַיִּרְדְּפוּ|and they pursued|2Ki.25.5|a
הַמְּלָאכָה|the work|2Ki.22.5|n
עָלוּ|they went up|2Ki.24.10|a
נִמְצְאוּ|they were found|2Ki.25.19|a
שָׂרַף|he burned|2Ki.23.11|a
דַּם|the blood of|2Ki.24.4|n
שְׁמֹנֶה|eight|2Ki.22.1|n
וְהָאֲנָשִׁים|and the men|2Ki.25.23|n
לִירוּשָׁלִַם|of Yerushalayim|2Ki.23.4|p
קוֹמַת|the height of|2Ki.25.17|n
בְּעֶשְׂרִים|on twenty|2Ki.25.27|n
נְבוּכַדְנֶאצַּר|Nevuchadnetzar|2Ki.24.11|p
גּוֹלָה|exile|2Ki.24.15|n
וְלִקְלָלָה|and a curse|2Ki.22.19|n
הָרֹאשׁ|the head|2Ki.25.18|n
וַעֲבָדָיו|and his servants|2Ki.24.11|n
מִצְוֹתָיו|his commandments|2Ki.23.3|n
חֲמַת|the anger of|2Ki.22.13|n
נְבֻכַדְנֶאצַּר|Nevuchadnetzar|2Ki.24.1|p
בֶּדֶק|the damage of|2Ki.22.5|n
שֹׁמְרֵי|keepers of|2Ki.22.4|o
הַכֹּתֶרֶת|the capital|2Ki.25.17|n
וְשָׂרָיו|and his officials|2Ki.24.12|n
אַדְמָתוֹ|its land|2Ki.25.21|n
וַיִּחַן|and he encamped|2Ki.25.1|a
יָרְאוּ|they were afraid|2Ki.25.26|a
וַיְמַלֵּא|and he filled|2Ki.23.14|a
שִׁקֻּץ|the detestable thing of|2Ki.23.13|n
גְּדוּדֵי|the marauding bands of|2Ki.24.2|n
הַמַּשְׁחִית|destruction|2Ki.23.13|n
בִּשְׁתֵּי|in two|2Ki.23.12|n
בְּבָבֶל|in Bavel|2Ki.25.28|p
לְמָלְכוֹ|of his reigning|2Ki.24.12|o
הַגִּלֻּלִים|the idols|2Ki.23.24|n
לְהוֹצִיא|to bring out|2Ki.23.4|o
עֹשֵׂי|doers of|2Ki.22.5|o
בִּשְׁנֵים|in two|2Ki.25.27|n
הָעֲצָמוֹת|the bones|2Ki.23.16|n
מִימִין|from south|2Ki.23.13|n
אֵילֵי|the leaders of|2Ki.24.15|n
לִשְׁכַּת|the room of|2Ki.23.11|n
טֹבוֹת|good|2Ki.25.28|n
בְּשִׁבְעָה|on seven|2Ki.25.8|n
וַיְקַטְּרוּ|and they have made smoke|2Ki.22.17|a
הָעֲשִׂירִי|tenth|2Ki.25.1|o
גַּן|the garden of|2Ki.25.4|n
וְשִׁשִּׁים|and sixty|2Ki.25.19|n
לְעֹשֵׂי|to doers of|2Ki.22.5|o
לְעַם|to the people of|2Ki.25.3|n
וַיֹּלֶךְ|and he brought|2Ki.25.20|a
הַשֹּׁלֵחַ|who sent|2Ki.22.18|o
וַיִּקְרָאֵהוּ|and he read it|2Ki.22.8|a
וְאָכַל|and he ate|2Ki.25.29|a
הָקִים|to carry out|2Ki.23.24|o
וְהַנְּבִיאִים|and the prophets|2Ki.23.2|n
לְהָסִיר|to remove|2Ki.24.3|o
הֲסִרֹתִי|I removed|2Ki.23.27|a
הַמֻּפְקָדִים|who were appointed|2Ki.22.5|o
בַּבְּרִית|in the covenant|2Ki.23.3|n
הַכְּתֻבִים|which were written|2Ki.23.3|o
הַכַּפּוֹת|the pans|2Ki.25.14|n
עַצְמֹתָיו|his bones|2Ki.23.18|n
לַשֶּׁמֶשׁ|to the sun|2Ki.23.5|n
בַּעֲדִי|for me|2Ki.22.13|o
וַתִּבָּקַע|and it was broken into|2Ki.25.4|a
הַמִּשְׁנֶה|the second rank|2Ki.23.4|n
עֲלִיַּת|the upper room of|2Ki.23.12|n
וְהַמַּסְגֵּר|and the smith|2Ki.24.16|n
הַפֶּסַח|the Pesach|2Ki.23.23|o
וּמַלְכֵי|and the kings of|2Ki.23.22|n
בְּיוֹמוֹ|in its day|2Ki.25.30|n
וַיִּגֶל|and it went into exile|2Ki.25.21|a
הַחֹמֹתַיִם|the two walls|2Ki.25.4|n
בִּשְׁלֹשִׁים|in thirty|2Ki.25.27|n
וַיִּתְפְּשׂוּ|and they seized|2Ki.25.6|a
וְקוֹמַת|and the height of|2Ki.25.17|n
וְיִשְׁמָעֵאל|and Yishmael|2Ki.25.23|p
בְּתִשְׁעָה|on nine|2Ki.25.3|n
כֶּלֶא|imprisonment|2Ki.25.27|n
וַיַּמְלֵךְ|and he made king|2Ki.23.34|a
לְפַרְעֹה|to Pharaoh|2Ki.23.35|o
עֲפָרָם|their dust|2Ki.23.4|n
לְעָפָר|to dust|2Ki.23.6|n
הַקְּבָרִים|the graves|2Ki.23.16|n
מֵעַם|from the people of|2Ki.25.19|n
כִּרְאֹתוֹ|when he saw|2Ki.23.29|o
וּבִיהוּדָה|and in Yehudah|2Ki.24.20|p
מִירוּשָׂלִָם|from Yerushalayim|2Ki.24.8|p
וּלְאַנְשֵׁיהֶם|and to their men|2Ki.25.24|n
וְכָאֵלֶּה|and like these|2Ki.25.17|o
חַיָּו|his life|2Ki.25.30|n
מְקוֹמָם|their place|2Ki.23.14|n
וְלַבֹּנִים|and to the builders|2Ki.22.6|o
אָסִיר|I will remove|2Ki.23.27|a
וַיַּפְקֵד|and he appointed|2Ki.25.22|a
וּבַחֹדֶשׁ|and in the month|2Ki.25.8|n
חַצְרוֹת|the courtyards of|2Ki.23.12|n
בְּאָזְנֵיהֶם|in their ears|2Ki.23.2|n
בְּגָדֶיךָ|your clothes|2Ki.22.19|n
מִנַּחַל|from the wadi of|2Ki.24.7|n
חוֹמֹת|the walls of|2Ki.25.10|n
נְחֻשְׁתָּם|their bronze|2Ki.25.13|n
לְמִקָּטֹן|from small|2Ki.23.2|o
מֵהֵיכַל|from the temple of|2Ki.23.4|n
לַעַמּוּד|to the pillar|2Ki.25.17|n
עֲפָרָהּ|its dust|2Ki.23.6|n
הַכְעִיסֵנִי|to provoke to anger me|2Ki.22.17|o
מַרְכְּבוֹת|the chariots of|2Ki.23.11|n
נָתְצוּ|they broke down|2Ki.25.10|a
וְהֶחָרָשׁ|and the craftsman|2Ki.24.16|n
וְכֹתֶרֶת|and a capital|2Ki.25.17|n
הַנָּקִי|the innocent|2Ki.24.4|o
וַיַּשִּׂגוּ|and they overtook|2Ki.25.5|a
וַיִּמְרָד|and he rebelled|2Ki.24.1|a
וְלַיָּרֵחַ|and to the moon|2Ki.23.5|n
וּשְׂבָכָה|and a network|2Ki.25.17|n`,
`עַל|on|Isa.1.1|o
וְעַד|and to|Isa.1.6|o
זֹאת|this|Isa.1.12|o
אַשּׁוּר|Ashur|Isa.7.18|p
הַיָּם|the sea|Isa.8.23|n
אָבִיו|his father|Isa.3.6|n
מִלְחָמָה|war|Isa.3.2|n
גּוֹי|a nation|Isa.1.4|n
מֵי|the waters of|Isa.8.6|n
צֹאן|sheep|Isa.7.21|n
בִּירוּשָׁלִַם|in Yerushalayim|Isa.4.3|p
יְשַׁעְיָהוּ|Yeshayahu|Isa.1.1|p
שֵׁשׁ|six|Isa.6.2|o
בְּדֶרֶךְ|in the way of|Isa.8.11|n
וְחָמֵשׁ|and five|Isa.7.8|o
קְדוֹשׁ|holy of|Isa.1.4|o
לָאָרֶץ|to the ground|Isa.3.26|n
יָיִן|wine|Isa.5.22|n
שְׁאוֹל|the grave|Isa.5.14|n
וָאֶרְאֶה|and I saw|Isa.6.1|a
יֵבֹשׁוּ|they will be ashamed|Isa.1.29|a
וּשְׁתֵּי|and two|Isa.7.21|o
עָם|people|Isa.3.7|n
אַרְצוֹ|its land|Isa.2.7|n
מִמַּעַל|from above|Isa.6.2|o
הַהֵיכָל|the temple|Isa.6.1|n
פֶּה|mouth|Isa.9.11|n
כַּדָּבָר|according to the manner|Isa.8.20|n
הַבָּשָׁן|Bashan|Isa.2.13|p
תָּקוּם|it will stand|Isa.7.7|a
שָׁמֶן|oil|Isa.5.1|n
קִרְיָה|a town|Isa.1.21|n
נָכוֹן|established|Isa.2.2|o
דֹּבֵר|speaking|Isa.9.16|o
לְשׁוֹן|a tongue of|Isa.5.24|n
יָתוֹם|fatherless|Isa.1.17|n
וִירוּשָׁלִָם|and Yerushalayim|Isa.1.1|p
גְּדֹלִים|great|Isa.5.9|o
חֹמֶר|a homer|Isa.5.10|n
וְדֶרֶךְ|and the way of|Isa.3.12|n
בְּאָזְנָי|in my ears|Isa.5.9|n
נָפָל|it has fallen|Isa.3.8|a
בְּתוֹכוֹ|in middle of it|Isa.5.2|n
וְרָעוּ|and they will graze|Isa.5.17|a
יְכַסֶּה|he covered|Isa.6.2|a
תִּפְאֶרֶת|the splendor of|Isa.3.18|n
שֵׁכָר|strong drink|Isa.5.11|n
וּמַעֲשֵׂה|and the work of|Isa.5.12|n
יָכֹל|he was able|Isa.7.1|a
וְנָבִיא|and prophet|Isa.3.2|n
יוֹעֵץ|a counselor|Isa.9.5|o
וְאָבְלוּ|and they will mourn|Isa.3.26|a
אֵזוֹר|the waistband of|Isa.5.27|n
אֱלִילֵי|the idols of|Isa.2.20|n
מֵעַתָּה|from now|Isa.9.6|o
וּכְתֹב|and write|Isa.8.1|a
עֲמֹרָה|Amorah|Isa.1.10|p
בַּטּוֹב|the good|Isa.7.15|o
וָחֹתּוּ|and be shattered|Isa.8.9|a
טְמֵא|impure of|Isa.6.5|o
וּמֵהֲדַר|and from the splendor of|Isa.2.10|n
רוּם|the pride of|Isa.2.11|n
הָיִינוּ|we were|Isa.1.9|a
יֵחַת|it will be shattered|Isa.7.8|a
כִּנּוֹר|harp|Isa.5.12|n
נֶחְשָׁבוּ|they are regarded|Isa.5.28|a
וְכָשְׁלוּ|and they will stumble|Isa.8.15|a
כּוֹבֵס|washer|Isa.7.3|o
בְּעַמּוֹ|on his people|Isa.5.25|n
יֵלֶךְ|will he go|Isa.6.8|a
מִלֶּכֶת|from walking|Isa.8.11|o
וּשְׁמַעְתֶּם|and you will obey|Isa.1.19|a
עֵינָיִם|of eyes|Isa.3.16|n
וְקָרָא|and he called|Isa.6.3|a
וְקָרָאת|and she will call|Isa.7.14|a
לָרַע|of evil|Isa.5.20|o
בָּרָע|the evil|Isa.7.15|o
בְּקוּמוֹ|when he arises|Isa.2.19|o
וּנְשׂוּא|and uplifted of|Isa.3.3|o
בִּשְׁתַּיִם|with two|Isa.6.2|o
וּבִשְׁתַּיִם|and with two|Isa.6.2|o
וּבְתוֹךְ|and in among|Isa.6.5|n
הִגִּידוּ|they have declared|Isa.3.9|a
וּבְרוּחַ|and by a spirit of|Isa.4.4|n
כַּסְפּוֹ|its silver|Isa.2.20|n
בְּאַפּוֹ|in his nostril|Isa.2.22|n
זְהָבוֹ|its gold|Isa.2.20|n
וּלְבָבוֹ|and its heart|Isa.6.10|n
תּוֹסִיפוּ|will you increase?|Isa.1.5|a
וְזָקֵן|and elder|Isa.3.2|o
יִשְׁתַּחֲווּ|they bow down|Isa.2.8|a
וּכְבוֹדוֹ|and its honor|Isa.5.13|n
תַּרְבּוּ|you will multiply|Isa.1.15|a
הִרְבִּיתָ|you will multiply|Isa.9.2|a
יַקְרִיבוּ|they bring near|Isa.5.8|a
הָרָמִים|that are lofty|Isa.2.13|o
אֶנָּחֵם|I will ease myself|Isa.1.24|a
לְהָכִין|to establish|Isa.9.6|o
הוֹתִיר|he had left|Isa.1.9|a
לְרָשָׁע|to wicked|Isa.3.11|n
בְּעֶבְרֵי|on other sides|Isa.7.20|n
בְּאוֹר|in the light of|Isa.2.5|n
בִּעַרְתֶּם|you have consumed|Isa.3.14|a
לְכַרְמִי|for my vineyard|Isa.5.4|n
נֶחְשָׁב|to be accounted|Isa.2.22|o
וַיַּגַּע|and he made touch|Isa.6.7|a
שָׂמְחוּ|they will rejoice|Isa.9.2|a
יֶלֶד|a child|Isa.9.5|n
גְּאוֹנוֹ|his majesty|Isa.2.19|n
לְגָאוֹן|exaltation|Isa.4.2|n
וּנְבוֹן|and understanding of|Isa.3.3|o
יִמְשְׁלוּ|they will rule|Isa.3.4|a
יְמַהֵר|let it hurry|Isa.5.19|a
חָפָצְתִּי|I am pleased|Isa.1.11|a
מַתְעִים|misleading|Isa.3.12|o
חִדְלוּ|cease|Isa.1.16|a
בְּקֶרֶן|on a horn of|Isa.5.1|n
בַּחִצִּים|with arrows|Isa.7.24|n
עֲנִיִּים|poor|Isa.3.15|o
וְרִיב|and the lawsuit of|Isa.1.23|n
וְאִנָּקְמָה|and I will avenge myself|Isa.1.24|o
וַיְקַו|and he waited|Isa.5.2|a
וַיִּשְׁפַּל|and he has become low|Isa.2.9|a
וְשָׁפֵל|and low|Isa.2.12|o
מִגְדָּל|tower|Isa.2.15|n
וְאָעִידָה|and I will call as witness|Isa.8.2|o
בְּעֶבְרַת|by the wrath of|Isa.9.18|n
וּמְרִיתֶם|and you will rebel|Isa.1.20|a
בְּרַעַשׁ|with shaking|Isa.9.4|n
וּמְשׂוֹשׂ|and rejoicing|Isa.8.6|n
קָשֶׁר|conspiracy|Isa.8.12|n
וּפֹעֲלוֹ|and his work|Isa.1.31|n
אָשִׁירָה|let me sing|Isa.5.1|o
נִאֲצוּ|they have spurned|Isa.1.4|a
עָיֵף|a weary|Isa.5.27|o
בְּתַעַר|with a razor|Isa.7.20|n
וְרָעֵב|and hungry|Isa.8.21|o
וַיִּשַּׁח|and he has been humbled|Isa.2.9|a
וְשַׁח|and it will be humbled|Isa.2.11|a
צָמָא|thirst|Isa.5.13|n
יִשְׁרֹק|he will whistle|Isa.7.18|a
הַיָּד|the hand|Isa.8.11|n
וְשָׁבָה|and it will return|Isa.6.13|a
וּמִיהוּדָה|and from Yehudah|Isa.3.1|p
יָסִיר|he will remove|Isa.3.18|a
וְדַם|and the blood of|Isa.1.11|n
בְּיַעֲקֹב|in Yaakov|Isa.9.7|p
וְנִשְׁבָּרוּ|and they will be broken|Isa.8.15|a
כַּפֵּיכֶם|your hands|Isa.1.15|n
בָּעֵר|burning|Isa.4.4|o
גִּדַּלְתִּי|I have brought up|Isa.1.2|a
צַדִּיקִים|righteous|Isa.5.23|o
לְמִקְדָּשׁ|a sanctuary|Isa.8.14|n
הַצֶּדֶק|righteousness|Isa.1.26|n
כָּשְׁלָה|it has stumbled|Isa.3.8|a
נָזֹרוּ|they have become estranged|Isa.1.4|a
וְחֵלֶב|and the fat of|Isa.1.11|n
לִפְלֵיטַת|for the escaped remnant of|Isa.4.2|n
מֵחֹרֶב|from heat|Isa.4.6|n
שָׁחַר|dawn|Isa.8.20|n
וּכְגַנָּה|and like a garden|Isa.1.30|n`,
`הוּא|he|Isa.19.16|o
אֹתוֹ|him|Isa.20.1|o
אֵשׁ|fire|Isa.10.16|n
תַּחַת|under|Isa.10.4|n
עָרִים|cities|Isa.14.21|n
כֶּסֶף|silver|Isa.13.17|n
אֱדוֹם|Edom|Isa.11.14|p
לִהְיוֹת|to be|Isa.10.2|o
חֲמִשָּׁה|five|Isa.17.6|o
אֵלֵינוּ|to us|Isa.14.10|o
אָוֶן|wickedness|Isa.10.1|n
שְׁנַיִם|two|Isa.17.6|o
אֲבוֹתָם|their ancestors|Isa.14.21|n
מְקוֹם|the place of|Isa.18.7|n
הַבָּמוֹת|the high places|Isa.15.2|n
לוֹא|not|Isa.16.14|o
אַרְבָּעָה|four|Isa.17.6|o
אַפִּי|my anger|Isa.10.5|n
הֵילִילוּ|wail|Isa.13.6|a
בִּלְתִּי|not|Isa.14.6|n
נֵס|a standard|Isa.11.12|n
צְבִי|the beauty of|Isa.13.19|n
מֵאָז|from then|Isa.14.8|o
בְּמִצְרַיִם|in Egypt|Isa.19.23|p
יַמִּים|seas|Isa.17.12|n
קָמָה|standing grain|Isa.17.5|n
קוֹלָם|their voice|Isa.15.4|n
שָׁלָל|plunder|Isa.10.6|n
יָדַיִם|hands|Isa.13.7|n
רִנָּה|a shout of joy|Isa.14.7|n
חֲכָמִים|wise|Isa.19.11|o
בְּלִי|not|Isa.14.6|n
לְבַב|the heart of|Isa.10.12|n
וּשְׁאָר|and the remnant of|Isa.10.19|n
וְנִלְחֲמוּ|and they will fight|Isa.19.2|a
הַמַּשָּׂא|the oracle|Isa.14.28|n
מַלְאֲכֵי|the messengers of|Isa.14.32|n
קָו|strength|Isa.18.2|n
וּזְרֹעוֹ|and his arm|Isa.17.5|n
עָרִיצִים|ruthless|Isa.13.11|o
יַרְכְּתֵי|the remotest parts of|Isa.14.15|n
כְּמַהְפֵּכַת|like the overthrow of|Isa.13.19|n
יְיֵלִיל|it is wailing|Isa.15.2|a
נִדְמָה|it was destroyed|Isa.15.1|a
וְיֹאמְרוּ|and they may say|Isa.14.10|o
בַּשֵּׁבֶט|with the rod|Isa.10.24|n
צִירִים|pangs|Isa.13.8|n
מִזְעָר|a little|Isa.10.25|n
מָתְנָיו|his hips|Isa.11.5|n
זַעְמִי|my indignation|Isa.10.5|n
אָזְנָיו|his ears|Isa.11.3|n
גִּבְעַת|the hill of|Isa.10.32|n
יְאֹרֵי|the canals of|Isa.19.6|n
וְנַעַר|and a child|Isa.10.19|n
כִּשְׁנֵי|like the years of|Isa.16.14|n
מְסִלָּה|a highway|Isa.11.16|n
לִשְׁלֹל|to plunder|Isa.10.6|o
וּמְבוּסָה|and trampling|Isa.18.2|n
וְעָרָיו|and its cities|Isa.14.17|n
וְשָׁכְנוּ|and they will dwell|Isa.13.21|a
וְנִשְׁבַּת|and it will cease|Isa.17.3|a
צִיִּים|desert-dwellers|Isa.13.21|n
שָׂכִיר|a hired laborer|Isa.16.14|o
אַסִּיר|prisoner|Isa.10.4|n
כֻּלֵּךְ|all of you|Isa.14.29|n
הָיָתָה|it has happened|Isa.14.24|a
וְיָבֹאוּ|so they may go|Isa.13.2|o
בָּיְתָה|to home|Isa.14.17|n
בְּצֵאתוֹ|when it goes forth|Isa.13.10|o
יְשַׁלַּח|he will send|Isa.10.16|a
הוֹדִיעוּ|make known|Isa.12.4|a
עֵינָם|their eye|Isa.13.18|n
בִּשְׁמוֹ|on his name|Isa.12.4|n
וְקַמְתִּי|and I will rise up|Isa.14.22|a
יַכֶּכָּה|it will strike you|Isa.10.24|a
וּנְשָׂאוֹ|and he will raise it|Isa.10.26|a
יִשָּׂאוּם|they carry them off|Isa.15.7|a
וְאוֹרִיד|and I may bring down|Isa.10.13|o
לַיָּם|the sea|Isa.11.9|n
לְאֵשׁ|a fire|Isa.10.17|n
צִוֵּיתִי|I have commanded|Isa.13.3|a
וְכָרַת|and he will cut off|Isa.18.5|a
לְהִנָּצֵל|to be delivered|Isa.20.6|o
וְאָסַף|and he will gather|Isa.11.12|a
לְהַטּוֹת|to turn aside|Isa.10.2|o
וּמִשֹּׁמְרוֹן|and more than Shomron|Isa.10.10|p
תַּעַזְבוּ|will you leave|Isa.10.3|a
עֲזֻבוֹת|abandoned|Isa.10.14|o
הַזְכִּירוּ|bring to remembrance|Isa.12.4|a
בְּלֵיל|in a night|Isa.15.1|n
יִשָּׁאֵר|it will remain|Isa.11.11|a
יְקַבֵּץ|he will assemble|Isa.11.12|a
וּמַטֵּהוּ|and its staff|Isa.10.24|n
וָבֹשׁוּ|and they will be ashamed|Isa.20.5|a
שָׁבַר|he has broken|Isa.14.5|a
שִׁחַתָּ|you have ruined|Isa.14.20|a
וּמַמְלָכָה|and kingship|Isa.17.3|n
בְּאֹהֶל|in the tent of|Isa.16.5|n
פִּתְחֵי|the doors of|Isa.13.2|n
יִדְרֹשׁוּ|they will seek|Isa.11.10|a
אֶבְכֶּה|I weep|Isa.16.9|a
הָמוֹן|a tumult|Isa.13.4|n
וְהוּכַן|and it will be established|Isa.16.5|a
וְהַלְּבָנוֹן|and the Levanon|Isa.10.34|p
יַעְרוֹ|his forest|Isa.10.18|n
עוֹרֵר|it has roused|Isa.14.9|a
יָגוּרוּ|let them sojourn|Isa.16.4|a
הַדֹּרֵךְ|the treader|Isa.16.10|o
מַכַּת|a blow|Isa.14.6|n
תִּטְּעִי|you plant|Isa.17.10|a
תִּפְאַרְתָּם|their boasting|Isa.20.5|n
הָאִי|the coast|Isa.20.6|n
נִטְּשׁוּ|they were spread out|Isa.16.8|a
רָגְזָה|it is excited|Isa.14.9|a
כְּעוֹף|like a bird|Isa.16.2|n
יָבֹזּוּ|they will plunder|Isa.10.2|a
עֻלּוֹ|its yoke|Isa.14.25|n
הַיְשׁוּעָה|salvation|Isa.12.3|n
יָרִיעוּ|they are shouting|Isa.15.4|a
בַּבֶּכִי|in weeping|Isa.15.3|n
אָשִׁית|I will put|Isa.15.9|a
כְּשֹׁד|like devastation|Isa.13.6|n
יִסַּד|he has founded|Isa.14.32|a
וְעֶבְרָתוֹ|and its arrogance|Isa.16.6|n
כְּחֹמֶר|like the mud of|Isa.10.6|n
לְנֵס|for a standard of|Isa.11.10|n
אֻמְלָל|it has withered|Isa.16.8|a
אֻמְלָלוּ|they will languish|Isa.19.8|a
הָאֱלִיל|the idol|Isa.10.10|n
לִשְׁאָר|to the remnant of|Isa.11.16|n
יִמָּס|it will melt|Isa.13.7|a
כִּשְׁאוֹן|like the uproar of|Isa.17.12|n
נֹגֵשׂ|oppressor|Isa.14.4|o
וּפָחַד|and it will be in dread|Isa.19.16|a
רֹדֶה|ruled|Isa.14.6|o
כַּר|a lamb|Isa.16.1|n
סֵתֶר|a shelter|Isa.16.4|n
מְנֻחָתוֹ|his resting place|Isa.11.10|n
הוֹדוּ|give thanks|Isa.12.4|a
וְהֵנִיף|and he will brandish|Isa.11.15|a
זַעֲקַת|a cry of|Isa.15.5|n
וּמוֹרָט|and smooth skinned|Isa.18.2|o
מֵנִיף|brandishing|Isa.19.16|o
לְבוּשׁ|the clothing of|Isa.14.19|n
הָבִיאִי|bring|Isa.16.3|a
וְאָדָם|and humankind|Isa.13.12|n
אָרִים|I will raise|Isa.14.13|a
וְאַרְיֵה|and lion|Isa.11.7|n
כַּבָּקָר|like the ox|Isa.11.7|n
שְׂפָתָיו|his lips|Isa.11.4|n
נִדְחֵי|banished of|Isa.11.12|o
וְלָבֹז|and to take as spoil|Isa.10.6|o
יִשְׁפָּלוּ|they will become low|Isa.10.33|a
יִרְבָּץ|it will lie down|Isa.11.6|a
מְעוֹפֵף|flying|Isa.14.29|o`,
`כַּאֲשֶׁר|just as|Isa.25.11|o
עִם|with|Isa.25.11|o
מֵאֶרֶץ|from the land of|Isa.23.1|n
אַף|also|Isa.26.8|o
וַיַּעַן|and he answered|Isa.21.9|a
בַּבֹּקֶר|in the morning|Isa.28.19|n
בְּהַר|on the mountain of|Isa.24.23|n
בָּעִיר|in the city|Isa.24.12|n
מִמֶּנִּי|from me|Isa.29.13|o
מָחָר|tomorrow|Isa.22.13|n
תָּמִיד|continually|Isa.21.8|n
חַלְלֵי|slain of|Isa.22.2|o
מֵעִם|from with|Isa.28.29|o
אַפּוֹ|his anger|Isa.30.27|n
קֶשֶׁת|a bow|Isa.21.15|n
יָדְךָ|your hand|Isa.26.11|n
נָשִׁים|women|Isa.27.11|n
מַמְלְכוֹת|the kingdoms of|Isa.23.17|n
לָגוּר|to sojourn|Isa.23.7|o
תֵּבֵל|world|Isa.24.4|n
שְׁמֶךָ|your name|Isa.26.13|n
מָלְאוּ|they are full|Isa.21.3|a
קֹרֵא|calling|Isa.21.11|o
שִׁמְךָ|your name|Isa.25.1|n
מִדְבַּר|the wilderness of|Isa.21.1|n
מְרִי|rebellion|Isa.30.9|n
הַחוֹמָה|the city wall|Isa.22.10|n
תֹּהוּ|formlessness|Isa.24.10|n
הַיַּיִן|wine|Isa.24.11|n
שׁוֹטֵף|overflowing|Isa.28.15|o
יֹאכֵלוּ|they will eat|Isa.30.24|a
אֲמַרְתֶּם|you have said|Isa.28.15|a
קַו|line|Isa.28.10|n
הֶעָוֹן|the iniquity|Isa.22.14|n
קִיר|a wall|Isa.25.4|n
מְשׂוֹשׂ|the gaiety of|Isa.24.8|n
צַו|command|Isa.28.10|n
לֵבָב|heart|Isa.30.29|n
וְנֶגֶד|and before|Isa.24.23|o
עֵינֵיכֶם|your eyes|Isa.29.10|n
שְׁמָנִים|fat things|Isa.25.6|n
יוֹעִילוּ|they will confer profit|Isa.30.5|a
גֵּאוּת|the pride of|Isa.28.1|n
וּבַל|and not|Isa.26.10|o
מִמֶּרְחָק|from a distance|Isa.30.27|n
קוֹלֵךְ|your voice|Isa.29.4|n
קַל|swift|Isa.30.16|o
יִרְעֶה|it will graze|Isa.27.10|a
לָקָו|to line|Isa.28.10|n
לָצָו|to command|Isa.28.10|n
זְעֵיר|a little|Isa.28.10|n
מֵרְאוֹת|from seeing|Isa.21.3|o
עוֹלָמִים|everlastingness|Isa.26.4|n
בְּמוֹ|in|Isa.25.10|o
מִמָּרוֹם|from a high place|Isa.24.18|n
צָמֵא|thirsty|Isa.21.14|o
בָּגָדוּ|they act treacherously|Isa.24.16|a
תִּפְאַרְתּוֹ|its splendor|Isa.28.1|n
אִי|coastland|Isa.23.2|n
עֲבֹדָתוֹ|his work|Isa.28.21|n
כְּזֶרֶם|like a storm of|Isa.28.2|n
שׁוֹט|a scourge|Isa.28.15|n
שָׁגוּ|they reeled|Isa.28.7|a
גַּעֲרַת|the threat of|Isa.30.17|n
בָּרָד|hail|Isa.28.2|n
הַחַמָּה|the sun|Isa.24.23|n
קֶצַח|black cumin|Isa.28.25|n
וְיֵבֹשׁוּ|and they may be ashamed|Isa.26.11|o
וּסְעָרָה|and a tempest|Isa.29.6|n
צַוָּאר|neck|Isa.30.28|n
בָּצִיר|grape harvest|Isa.24.13|n
מוֹסְדֵי|the foundations of|Isa.24.18|n
בִּרְאֹתוֹ|when it sees|Isa.29.23|o
קְחִי|take|Isa.23.16|a
מִנֵּי|from|Isa.30.11|o
לַגּוֹי|to the nation|Isa.26.15|n
הִכָּהוּ|has he struck it|Isa.27.7|a
לָזֹאת|this|Isa.30.7|o
שָׂמָהּ|it made it|Isa.23.13|a
שַׂמְתָּ|you have made|Isa.25.2|a
יַעֲבָר|it has passed by|Isa.26.20|a
עָבְרוֹ|passes by it|Isa.28.19|o
וּבְמַיִם|and on waters|Isa.23.3|n
וְלִבּוֹ|and its heart|Isa.29.13|n
בְּרוּחוֹ|by his wind|Isa.27.8|n
וְרוּחוֹ|and his breath|Isa.30.28|n
מִשְׁפָּטֶיךָ|your judgments|Isa.26.8|n
בְּמָקוֹם|in a place|Isa.22.23|n
עָנָךְ|he will answer you|Isa.30.19|a
בְּלַחְמוֹ|with his bread|Isa.21.14|n
יִפָּקֵדוּ|they will be visited|Isa.24.22|a
לִפְקֹד|to visit|Isa.26.21|o
תִּפָּקֵד|you will be visited|Isa.29.6|a
בַּשָּׁבֶט|with rod|Isa.28.27|n
הַטּוּ|turn aside|Isa.30.11|a
יָסַפְתָּ|you have added|Isa.26.15|a
תִּזָּכֵרִי|you may be remembered|Isa.23.16|a
בְּרֶכֶב|with the chariotry of|Isa.22.6|n
רָכֶב|chariotry|Isa.22.7|n
וַתְּאַבֵּד|and you have destroyed|Isa.26.14|a
יָנִיחַ|he will place|Isa.30.32|a
נִגַּשׁ|it has drawn near|Isa.29.13|a
וּפָתַח|and he will open|Isa.22.22|a
בַּיַּיִן|with wine|Isa.28.7|n
יָרוּם|he is rising up|Isa.30.18|a
תְּכַסֶּה|it will cover|Isa.26.21|a
תִּזְעַק|she cries out|Isa.26.17|a
נִכְבַּדֵּי|honored of|Isa.23.8|o
פַּעֲמֵי|the footsteps of|Isa.26.6|n
כְּאוֹר|like the light of|Isa.30.26|n
וְסָגַר|and he will shut|Isa.22.22|a
יִתָּקַע|it will be blown|Isa.27.13|a
חָנָה|he camped|Isa.29.1|a
וְהֵפִיץ|and he will scatter|Isa.24.1|a
הִגִּיעַ|he will make touch|Isa.25.12|a
לְהָקֵל|to treat with contempt|Isa.23.9|o
וּמֵעָפָר|and from dust|Isa.29.4|n
וּלְשׁוֹנוֹ|and his tongue|Isa.30.27|n
קָבֶר|a tomb|Isa.22.16|n
קִבְרוֹ|his tomb|Isa.22.16|n
כִּמְעַט|like a little of|Isa.26.20|n
וְאוֹפַן|and a wheel of|Isa.28.27|n
תָּלִינוּ|you will lodge|Isa.21.13|a
תָּחִיל|she is in labor|Isa.26.17|a
מְלֻמָּדָה|has been taught|Isa.29.13|o
יַעְזֹרוּ|they will help|Isa.30.7|a
תִּזְרֵם|you will throw them away|Isa.30.22|a
אַרְמְנוֹתֶיהָ|its palaces|Isa.23.13|n
יָשִׁית|he sets|Isa.26.1|a
יְסָדָהּ|it allocated it|Isa.23.13|a
לְבֹשֶׁת|shame|Isa.30.3|n
נָבְלָה|it has withered|Isa.24.4|a
נֹבֵל|withering|Isa.28.1|o
לְהוֹעִיל|to confer profit|Isa.30.5|o
גָּמָל|a camel|Isa.21.7|n
נָדָדוּ|they have fled|Isa.21.15|a
הַנְּבָלִים|the jars|Isa.22.24|n
וַיֶּאְשְׁמוּ|and they have been held guilty|Isa.24.6|a
הַשִּׁיר|the song|Isa.26.1|n
נָסַךְ|he has poured out|Isa.29.10|a
דֹּמּוּ|be silent|Isa.23.2|a
וְהַמַּסֵּכָה|and the woven stuff|Isa.25.7|n
לְהַפְלִיא|to deal wonderfully with|Isa.29.14|o
יְכֻפַּר|it will be atoned for|Isa.22.14|a
וּפָרַח|and it will bud|Isa.27.6|a
הַיָּתֵד|the tent peg|Isa.22.25|n
מִשְׁתֵּה|a feast of|Isa.25.6|n
וְסֵתֶר|and shelter|Isa.28.17|n
הַמְּנוּחָה|the resting place|Isa.28.12|n
וְהֵקִיץ|and he awakes|Isa.29.8|a
וּבְכִנֹּרוֹת|and with harps|Isa.30.32|n
הַפַּחַד|the dread|Isa.24.18|n
וְלַהַב|and a flame of|Isa.29.6|n
כְּפֶרֶץ|like a breach|Isa.30.13|n
מַעֲבַר|the blow of|Isa.30.32|n
שֵׁמַע|a report|Isa.23.5|n
כְּשֵׁמַע|like the report of|Isa.23.5|n
בִּקְדוֹשׁ|in holy of|Isa.29.19|o
וְיֹצְרוֹ|and formed it|Isa.27.11|o`,
`כָּל|all|Isa.32.13|n
מֶלֶךְ|the king of|Isa.36.1|n
בָּבֶל|Bavel|Isa.39.1|p
וַיִּקַּח|and he took|Isa.37.14|a
הָיוּ|they were|Isa.37.27|a
שֹׁמְרוֹן|Shomron|Isa.36.19|p
אַחַת|one|Isa.34.16|o
עָלֵינוּ|on us|Isa.32.15|o
עַבְדֵי|the servants of|Isa.36.9|n
מָיִם|water|Isa.32.20|n
הַכֶּסֶף|the silver|Isa.39.2|n
הָאֲרָצוֹת|the lands|Isa.36.20|n
בַּל|not|Isa.33.20|o
לְדַבֵּר|to speak|Isa.32.4|o
בְּאָזְנֵי|in the ears of|Isa.36.11|n
אֲדֹנֶיךָ|your master|Isa.36.12|n
שׁוּבוּ|return|Isa.31.6|a
אָלֶף|thousand|Isa.37.36|o
שָׁמַעְתָּ|you have heard|Isa.37.6|a
שָׂדֶה|field|Isa.37.27|n
לָמוֹ|to them|Isa.35.8|o
וַיִּמְצָא|and he found|Isa.37.8|a
וּרְאֵה|and see|Isa.37.17|a
יוֹרְדֵי|go down of|Isa.38.18|o
הַשֵּׁנִית|second|Isa.37.30|o
מִיָּדִי|from my hand|Isa.36.19|n
וַיִּתְפַּלֵּל|and he prayed|Isa.37.15|a
פָּרָשִׁים|horsemen|Isa.31.1|n
וְאֵיךְ|and how?|Isa.36.9|o
הָאַרְיֵה|the lion|Isa.31.4|n
נָקָם|vengeance|Isa.34.8|n
לִבְּךָ|your heart|Isa.33.18|n
דָּגָן|grain|Isa.36.17|n
יְדֵיכֶם|your hands|Isa.31.7|n
אֱנוֹשׁ|humankind|Isa.33.8|n
שָׁמִיר|thorn|Isa.32.13|n
מִימֵי|from the days of|Isa.37.26|n
בֹּקֶר|morning|Isa.38.13|n
מִנִּי|from me|Isa.38.12|o
רֶגֶל|the foot of|Isa.32.20|n
תְּאֵנִים|figs|Isa.38.21|n
וַיֵּבְךְּ|and he wept|Isa.38.3|a
עֵשֶׂב|the vegetation of|Isa.37.27|n
הַמַּזְכִּיר|the recorder|Isa.36.3|o
תּוּכַל|you will be able|Isa.36.8|a
בַּז|spoil|Isa.33.23|n
וְתִירוֹשׁ|and new wine|Isa.36.17|n
בְּמַחֲנֵה|in the camp of|Isa.37.36|n
מֵחֵלֶב|from fat|Isa.34.6|n
לְמִשְׁפָּט|for justice|Isa.32.1|n
שׁוֹדֵד|destroyer|Isa.33.1|o
אֹרַח|a path|Isa.33.8|n
הֶעְמִיקוּ|they have made deep|Isa.31.6|a
יַצִּיל|he will deliver|Isa.36.20|a
שָׂפָה|lip|Isa.33.19|n
תִּכְבֶּה|it will be extinguished|Isa.34.10|a
וְיָרְדוּ|and they will go down|Isa.34.7|a
אֲבֹתֶיךָ|your ancestors|Isa.39.6|n
דָּמִים|blood|Isa.33.15|n
וַיַּשְׁכִּימוּ|and they rose early|Isa.37.36|a
רְעוּתָהּ|its companion|Isa.34.15|n
צְבָאָם|their host|Isa.34.4|n
וְנָס|and it will flee|Isa.31.8|a
יִשְׁכְּנוּ|they will dwell|Isa.34.11|a
יֵחָשֵׁב|it will be considered|Isa.32.15|a
שָׁבַת|he has ceased|Isa.33.8|a
לְדוֹר|to a generation|Isa.34.17|n
לָהֶן|for them|Isa.34.17|o
אֻמְלְלָה|it has languished|Isa.33.9|a
לְעֶזְרָה|for help|Isa.31.1|n
שְׂפָתַיִם|lips|Isa.36.5|n
וְשִׂמְחָה|and gladness|Isa.35.10|n
יָעָץ|he plans|Isa.32.7|a
הֱיֵה|be|Isa.33.2|a
יָדָיִם|both hands|Isa.33.21|n
אוֹכֵלָה|consuming|Isa.33.14|o
וְנָטָה|and he will stretch out|Isa.34.11|a
הִשְׁחִיתוּ|they destroyed|Isa.37.12|a
נְהָרִים|rivers|Isa.33.21|n
בּוֹטֵחַ|trusting|Isa.37.10|o
אָבַל|it has dried up|Isa.33.9|a
נָוֶה|a habitation|Isa.33.20|n
קִוִּינוּ|we have waited|Isa.33.2|a
אַדִּיר|majestic|Isa.33.21|o
חֵטְא|sin|Isa.31.7|n
לְחַבֵּל|to ruin|Isa.32.7|o
עַלִּיזָה|jubilant|Isa.32.13|o
מֵישָׁרִים|uprightness|Isa.33.15|n
וּמִצְרַיִם|and Egypt|Isa.31.3|p
וּלְבַב|and the heart of|Isa.32.4|n
וְשִׂמְחַת|and the gladness of|Isa.35.10|n
בְּרִנָּה|with a shout of joy|Isa.35.10|n
חֶמֶד|delight|Isa.32.12|n
עֶדֶן|Eden|Isa.37.12|p
לְבָנִים|to children|Isa.38.19|n
נִתָּן|given|Isa.33.16|o
וְשִׁבְתְּךָ|and your sitting down|Isa.37.28|o
אֲבוֹתַי|my ancestors|Isa.37.12|n
יִקְרָאוּ|people will call|Isa.34.12|a
יַעַבְרֶנּוּ|it will pass along it|Isa.33.21|a
הִפִּיל|he has cast|Isa.34.17|a
בְּרֶדֶת|when comes down|Isa.32.19|o
יְחַזְּקוּ|they make firm|Isa.33.23|a
יוֹשִׁיעֵנוּ|he will deliver us|Isa.33.22|a
וְאָזְנֵי|and the ears of|Isa.32.3|n
הַצְּדָקָה|righteousness|Isa.32.17|n
וַיְאַבְּדוּם|and they destroyed them|Isa.37.19|a
הִשְׁלַכְתָּ|you threw away|Isa.38.17|a
דָּרָשׁוּ|they seek|Isa.31.1|a
הַסּוֹפֵר|the scribe|Isa.36.22|n
וַיִּבְטְחוּ|and they have relied|Isa.31.1|a
יִוָּתֵר|it will remain|Isa.39.6|a
חָלִיתִי|I am sick|Isa.33.24|a
אֲמִתֶּךָ|your faithfulness|Isa.38.18|n
יִשְׁכֹּן|he will dwell|Isa.33.16|a
הִתְפַּלַּלְתָּ|you have prayed|Isa.37.21|a
תַּשְׁלִימֵנִי|you make an end of me|Isa.38.12|a
וּלְשׁוֹן|and the tongue of|Isa.32.4|n
מִגֶּפֶן|from a vine|Isa.34.4|n
וְנֶהֶפְכוּ|and they will be changed|Isa.34.9|a
וְכָשַׁל|and he will stumble|Isa.31.3|a
סְלָעִים|cliffs|Isa.33.16|n
הֶחֱרִימָם|he will totally destroy them|Isa.34.2|a
יִתְעוּ|they will wander about|Isa.35.8|a
אָפֶס|nothing|Isa.34.12|n
מֵהֵנָּה|of them|Isa.34.16|o
תֶּחֱזֶינָה|they will see|Isa.33.17|a
חֲזֵה|see|Isa.33.20|a
בִּנְוֵה|in a habitation of|Isa.32.18|n
הֵפֵר|someone has broken|Isa.33.8|a
לְרִיב|for the cause of|Isa.34.8|n
וְתָגֵל|and let it be glad|Isa.35.1|a
מַרְחַקִּים|distances|Isa.33.17|n
וְנָמַסּוּ|and they will melt away|Isa.34.3|a
כַּרְמִלּוֹ|its orchard|Isa.37.24|n
בְּיָפְיוֹ|in his beauty|Isa.33.17|n
שֹׁקֵל|weighed|Isa.33.18|o
הֲדַר|the splendor of|Isa.35.2|n
וְיָדוֹ|and his hand|Isa.34.17|n
מִשְּׁמֹעַ|from hearing|Isa.33.15|o
שְׁמַעְנָה|hear|Isa.32.9|a
עֵינֶךָ|your eyes|Isa.37.17|n
חַיּוֹת|living creatures|Isa.35.9|n
הַטֵּה|incline|Isa.37.17|a
אָזְנוֹ|his ear|Isa.33.15|n
הַנִּשְׁאָרָה|which remains|Isa.37.31|o
צְדָקוֹת|righteousness|Isa.33.15|n
רִכְבִּי|my chariotry|Isa.37.24|n
לְהַשְׁחִיתָהּ|to destroy it|Isa.36.10|o
יִשְׁפֹּךְ|he will pour out|Isa.37.33|a
וַיִּתְכַּס|and he covered himself|Isa.37.1|a
בָּטָחְתָּ|you trust|Isa.36.4|a
וַתִּבְטַח|and you have been relying|Isa.36.9|a
פְּעָמַי|my feet|Isa.37.25|n
בֹּעֵרָה|burning|Isa.34.9|o
שֹׁכֵן|dwelling|Isa.33.5|o
לַיַּעַר|to forest|Isa.32.15|n
הַיָּעַר|the forest|Isa.32.19|n
וּלְפָרָשִׁים|and for horsemen|Isa.36.9|n
וְאַחְרִב|so I may dry up|Isa.37.25|o
גְּאוּלִים|redeemed|Isa.35.9|o
יְאֹרִים|canals|Isa.33.21|n
בָּהֶן|in them|Isa.38.16|o
יְשׁוּעֹת|deliverance|Isa.33.6|n
סִירִים|thorns|Isa.34.13|n
בִּמְסִלַּת|on the highway of|Isa.36.2|n
תְּפִלָּתֶךָ|your prayer|Isa.38.5|n
יִבּוֹל|it will wither|Isa.34.4|a
וּפְדוּיֵי|and ransomed of|Isa.35.10|o
פְּלֵיטַת|the escaped remnant of|Isa.37.31|n
וְהַכַּרְמֶל|and the orchard|Isa.32.15|n
יִשָּׁעֵנוּ|they depend|Isa.31.1|a
יַשִּׁאֲךָ|he deceive you|Isa.37.10|a
חֲצִיר|the grass of|Isa.37.27|n`,
`אֵלַי|to me|Isa.41.1|o
מָה|what?|Isa.40.6|o
וְאַל|and may not|Isa.44.8|o
מִשְׁפָּט|justice|Isa.40.14|n
יִהְיוּ|they will be|Isa.41.11|a
הוֹי|woe to|Isa.45.9|o
רֵעֵהוּ|his neighbor|Isa.41.6|n
עַבְדִּי|my servant|Isa.41.8|n
תִּירָא|you be afraid|Isa.41.10|a
לְיִשְׂרָאֵל|to Yisrael|Isa.46.13|p
שָׁמַיִם|heavens|Isa.40.22|n
צֶדֶק|righteousness|Isa.41.2|n
יָצְאוּ|they went out|Isa.48.3|a
מְלָכִים|kings|Isa.45.1|n
נִשְׁבַּעְתִּי|I swear|Isa.45.23|a
יִכָּרֵת|it will be cut off|Isa.48.19|a
אָחוֹר|backwards|Isa.42.17|n
אַיִן|there not|Isa.45.21|n
אָכֵן|truly|Isa.40.7|o
אֹמֵר|saying|Isa.40.6|o
מֵעוֹלָם|from long ago|Isa.46.9|n
כֹּחוֹ|his strength|Isa.44.12|n
מִבָּבֶל|from Bavel|Isa.48.20|p
כַּחוֹל|like the sand|Isa.48.19|n
מֵרֹאשׁ|from beginning|Isa.40.21|n
בּוֹרֵא|created|Isa.40.28|o
צִיָּה|dry|Isa.41.18|n
בַּשְּׁבִי|in captivity|Isa.46.2|n
לָשׁוֹן|tongue|Isa.45.23|n
תַּנִּים|jackals|Isa.43.20|n
וַיִּשְׁתָּחוּ|and he bowed down|Isa.44.15|a
הָאֹמֵר|who says|Isa.41.13|o
חָדָשׁ|new|Isa.41.15|o
עֲלִי|go up|Isa.40.9|a
בְּשִׁמְךָ|by your name|Isa.43.1|n
יַעֲבֹרוּ|they will pass over|Isa.45.14|a
הִקָּבְצוּ|gather together|Isa.45.20|a
זַרְעֶךָ|your offspring|Isa.43.5|n
בְּחַרְתִּיךָ|I have chosen you|Isa.41.8|a
וּגְבָעוֹת|and hills|Isa.40.12|n
וְיֹצֶרְךָ|and formed you|Isa.43.1|o
אוֹבִישׁ|I will dry up|Isa.42.15|a
נָבֵל|it withers|Isa.40.7|a
אַחֲרוֹן|last|Isa.44.6|o
מִבַּלְעָדַי|except me|Isa.43.11|o
צִיץ|a flower|Isa.40.7|n
בְּחִירִי|my chosen one|Isa.42.1|o
וּבְיִשְׂרָאֵל|and by Yisrael|Isa.44.23|p
עֲשִׂיתִיו|I made him|Isa.43.7|a
עָשָׂהוּ|he makes it|Isa.44.15|a
וְהוֹלַכְתִּי|and I will lead|Isa.42.16|a
וְאֶתֶּנְךָ|and I may make you|Isa.42.6|o
וְאֶתֵּן|and I may give|Isa.43.4|o
תִּשְׁמָעוּ|do you hear|Isa.40.21|a
וְהִשְׁמַעְתִּי|and I have proclaimed|Isa.43.12|a
הָשַׁב|bring back|Isa.42.22|a
הָשִׁיבוּ|bring back|Isa.46.8|a
וּתְדַבֵּר|so you may declare?|Isa.40.27|o
יוֹצִיא|he will bring forth|Isa.42.1|a
לָקְחָה|it has received|Isa.40.2|a
יוֹדִיעֶנּוּ|will he inform? him|Isa.40.13|a
קְרָאתִיךָ|I called you|Isa.41.9|a
קֹרָא|it has been called|Isa.48.8|a
קְרָאתִיו|I have summoned him|Isa.48.15|a
צְבָאָהּ|its service|Isa.40.2|n
וְיָשִׂימוּ|so they may set|Isa.41.20|o
תַּעֲבֹר|you will pass|Isa.43.2|a
לְאָדָם|to anyone|Isa.44.15|n
יַגִּידוּ|let them declare|Isa.42.12|a
תִּבָּנֶה|let it be rebuilt|Isa.44.28|a
צִוָּם|it commanded them|Isa.48.5|a
לִכְרָת|to cut down|Isa.44.14|o
וְכֶסֶף|and silver|Isa.46.6|n
יוֹשִׁיעַ|it will save|Isa.45.20|a
יִשְׁכְּבוּ|they lay down|Isa.43.17|a
תִּזְכְּרוּ|you remember|Isa.43.18|a
יִשְׁתַּחֲוּוּ|they will bow down|Isa.45.14|a
וּכְבוֹדִי|and my glory|Isa.42.8|n
בּוֹשׁוּ|they will be ashamed|Isa.45.16|a
אֲהֵבוֹ|he loves him|Isa.48.14|a
לְאַחֵר|to another|Isa.42.8|o
רִאשֹׁנוֹת|former|Isa.43.18|o
הָרִימִי|lift up|Isa.40.9|a
נַחֲמוּ|comfort|Isa.40.1|a
מַלֵּט|to rescue|Isa.46.2|o
וְלַבְּהֵמָה|and to the cattle|Isa.46.1|n
תֵּיטִיבוּ|you will do good|Isa.41.23|a
חַסְדּוֹ|its loyalty|Isa.40.6|n
יָצַרְתִּי|I formed|Isa.43.21|a
יָצַר|has he formed|Isa.44.10|a
יֹצְרוֹ|formed him|Isa.45.9|o
עֲצָתִי|my purpose|Isa.46.10|n
יָעַר|forest|Isa.44.14|n
הֵעִיר|has he stirred up|Isa.41.2|a
פְּשָׁעֶיךָ|your transgressions|Isa.43.25|n
אַחֲרִיב|I will lay waste|Isa.42.15|a
יִכָּשֵׁלוּ|they stumble|Isa.40.30|a
בָּחֳרָבוֹת|in waste places|Isa.48.21|n
גְּאַלְתִּיךָ|I have redeemed you|Isa.43.1|a
לָאִיִּים|islands|Isa.42.15|n
אֹתוֹת|the signs of|Isa.44.25|n
וְהִצְלִיחַ|and he will make successful|Isa.48.15|a
קָנִיתָ|you have bought|Isa.43.24|a
וַיְלַמְּדֵהוּ|and did he teach? him|Isa.40.14|a
אַחֲרִישׁ|I have kept silent|Isa.42.14|a
מִצּוּר|from a rock|Isa.48.21|n
עֲזַרְתִּיךָ|I have helped you|Isa.41.10|a
יִצְעַק|he will cry out|Isa.42.2|a
עֵדַי|my witnesses|Isa.43.10|n
דֵּי|the sufficiency of|Isa.40.16|n
וְיִכָּלְמוּ|and they may be put to shame|Isa.41.11|o
חָרַשׁ|a craftsman of|Isa.44.12|n
נִכְלְמוּ|they will be put to shame|Isa.45.16|a
הַפֶּסֶל|the idol|Isa.40.19|n
וּפֶסֶל|and an idol|Isa.44.10|n
וּתְהִלָּתִי|and my praise|Isa.42.8|n
יָגַעְתָּ|you have grown weary|Isa.43.22|a
לְאָחוֹר|to afterwards|Isa.41.23|n
לְהַשְׁקוֹת|to give drink to|Isa.43.20|o
וְקֹסְמִים|and diviners|Isa.44.25|o
מֵרֵאשִׁית|from beginning|Isa.46.10|n
תִּצְמָח|it is springing up|Isa.43.19|a
תַּצְמִיחַ|let it cause to sprout|Isa.45.8|a
לְמִישׁוֹר|level ground|Isa.40.4|n
וְאֶצָּרְךָ|and I may watch you over|Isa.42.6|o
רִנָּתָם|their shout of joy|Isa.43.14|n
וָתֹהוּ|and emptiness|Isa.40.17|n
אֲיַשֵּׁר|I will make smooth|Isa.45.2|a
תִּכֵּן|has he marked off?|Isa.40.12|a
תָּדוּשׁ|you will thresh|Isa.41.15|a
הָאֹתִיּוֹת|the coming|Isa.41.23|o
כָּעָב|like dark cloud|Isa.44.22|n
וַיָּחָם|and he became warm|Isa.44.15|a
יַחֲלִיפוּ|they will renew|Isa.40.31|a
וְשָׁקַל|and has he weighed?|Isa.40.12|a`,
`הַיּוֹם|the day|Isa.51.13|n
תִּהְיֶה|it will be|Isa.51.6|a
הַשָּׁמַיִם|the heavens|Isa.55.10|n
צִיּוֹן|Tziyon|Isa.49.14|p
יָם|sea|Isa.50.2|n
צַדִּיק|righteous|Isa.49.24|o
פֹּה|here|Isa.52.5|o
עֲצֵי|the trees of|Isa.55.12|n
לְעוֹלָם|for ever|Isa.51.6|n
קָדְשִׁי|my holiness|Isa.56.7|n
חַיִּים|living|Isa.53.8|o
וְקוֹל|and the sound of|Isa.51.3|n
לְהָשִׁיב|to bring back|Isa.49.6|o
יִקָּרֵא|it will be called|Isa.56.7|a
בֵּיתִי|my house|Isa.56.7|n
לְאוֹר|a light of|Isa.49.6|n
חָצִיר|grass|Isa.51.12|n
כִּימֵי|like the days of|Isa.51.9|n
רְשָׁעִים|wicked|Isa.53.9|n
קוּמִי|arise|Isa.51.17|a
רֹאשָׁם|their head|Isa.51.11|n
כָּתֵף|a shoulder|Isa.49.22|n
מִרְמָה|deceit|Isa.53.9|n
יִרְעוּ|they will graze|Isa.49.9|a
נְהָרוֹת|rivers|Isa.50.2|n
וְהָרָעָב|and the famine|Isa.51.19|n
תְּהוֹם|deep|Isa.51.10|n
בְּצֵל|in the shadow of|Isa.49.2|n
תְּפִלָּה|prayer|Isa.56.7|n
לַחְמוֹ|his food|Isa.51.14|n
לְצִיּוֹן|to Tziyon|Isa.51.16|p
כְּגַן|like the garden of|Isa.51.3|n
עֲזוּבָה|abandoned|Isa.54.6|o
יֹאכְלֵם|it will eat them|Isa.50.9|a
לְהָקִים|to raise up|Isa.49.6|o
צְאוּ|go out|Isa.52.11|a
יִפּוֹל|he will fall|Isa.54.15|a
וְגֹאֲלֵךְ|and your redeemer|Isa.49.26|o
הָרַי|my mountains|Isa.49.11|n
עִוְרִים|blind|Isa.56.10|o
בְּלוֹא|for not|Isa.55.2|o
בָּנָיִךְ|your children|Isa.49.17|n
סוּרוּ|depart|Isa.52.11|a
וְצִדְקָתִי|and my righteousness|Isa.51.6|n
כַּבֶּגֶד|like garment|Isa.50.9|n
לִבְשִׁי|put on|Isa.51.9|a
יָעִיר|he awakens|Isa.50.4|a
הִסְתַּרְתִּי|I hid|Isa.50.6|a
גָּבְהוּ|they are high|Isa.55.9|a
מְקַבֵּץ|gathers|Isa.56.8|o
בָּרָאתִי|I created|Isa.54.16|a
גָּאַל|he has redeemed|Isa.52.9|a
הַבִּיטוּ|look|Isa.51.1|a
יְשׁוּעָתִי|my salvation|Isa.49.6|n
רָנּוּ|shout for joy|Isa.49.13|a
שְׁפָיִים|bare heights|Isa.49.9|n
אֲבִיר|mighty one of|Isa.49.26|o
בִּהְיוֹתוֹ|when he is|Isa.55.6|o
מִבָּנִים|more than sons|Isa.56.5|n
וְהֵבִיאוּ|and they will bring|Isa.49.22|a
מֵאָרֶץ|more than earth|Isa.55.9|n
יִנָּתֵן|he is made|Isa.51.12|a
בְּיָדָהּ|on her hand|Isa.51.18|n
לְשׁוֹבֵב|to bring back|Isa.49.5|o
תֵּצֵאוּ|you will go out|Isa.52.12|a
שְׁלַחְתִּיו|I sent it|Isa.55.11|a
לֻקָּח|he was taken away|Isa.53.8|a
כְּאִשָּׁה|like a wife|Isa.54.6|n
וְאֵשֶׁת|and a wife of|Isa.54.6|n
נָשְׂאוּ|they will lift up|Isa.52.8|a
כְּחֶרֶב|like a sword|Isa.49.2|n
בִּבְרִיתִי|on my covenant|Isa.56.4|n
וּתְחִי|so may it live|Isa.55.3|a
בַּעֲוֹנֹתֵיכֶם|for your iniquities|Isa.50.1|n
שָׁתִית|you have drunk|Isa.51.17|a
נוֹטֶה|stretched out|Isa.51.13|o
שֹׁכְבִים|lie down|Isa.56.10|o
יַעֲזֹב|let him forsake|Isa.55.7|a
תֵּבוֹשִׁי|you will be put to shame|Isa.54.4|a
כַּפַּיִם|palms of hands|Isa.49.16|n
חֲמָתוֹ|his anger|Isa.51.17|n
מֵחַלְּלוֹ|from profaning it|Isa.56.2|o
יִפְתַּח|he opened|Isa.53.7|a
מִקָּצֵהוּ|from his end|Isa.56.11|n
חֲשַׁבְנֻהוּ|we valued him|Isa.53.3|a
וְשִׂמַּחְתִּים|and I will make rejoice them|Isa.56.7|a
הִתְעוֹרְרִי|rouse yourself|Isa.51.17|a
רִחַמְתִּיךְ|I will have compassion on you|Isa.54.8|a
אָרִיב|I will oppose|Isa.49.25|a
מִהַר|he will hasten|Isa.51.14|a
יִצְלָח|it will prosper|Isa.53.10|a
נַעֲנֶה|afflicted|Isa.53.7|o
יִשְׂבָּע|he will be satisfied|Isa.53.11|a
נִמְכַּרְתֶּם|you were sold|Isa.50.1|a
יַעֲזָר|he helps|Isa.50.7|a
יְחַלֵּק|he will apportion|Isa.53.12|a
וִישׁוּעָתִי|and my salvation|Isa.51.6|n
קָצְרָה|was it short|Isa.50.2|a
יָגַעְתִּי|I have labored|Isa.49.4|a
הַסָּרִיס|the eunuch|Isa.56.3|n
יָמוּשׁוּ|they will be removed|Isa.54.10|a
יָמוּשׁ|it will be removed|Isa.54.10|a
אֵתָיוּ|come|Isa.56.9|a
בְּעוּלָה|a married|Isa.54.1|o
וְלֵאמֹר|and to say|Isa.51.16|o
עֹשֶׂךָ|made you|Isa.51.13|o
יֵצֵאוּ|they will go out|Isa.49.17|a
וּבְנֹתַיִךְ|and your daughters|Isa.49.22|n
וּשְׁעָרַיִךְ|and your gates|Isa.54.12|n
לִבְרִית|a covenant of|Isa.49.8|n
מוֹשִׁיעֵךְ|your deliverer|Isa.49.26|o
תּוֹסִיפִי|you will repeat|Isa.51.22|a
יָרוּצוּ|they will run|Isa.55.5|a
חַסְדֵי|the covenant loyalti of|Isa.55.3|n
זְרֹעִי|my arm|Isa.51.5|n
צִדְקִי|my righteousness|Isa.51.5|n`,
`וְכָל|and all|Isa.58.3|n
שָׁנָה|year|Isa.65.20|n
דָּבָר|a word|Isa.58.13|n
לָמָּה|why?|Isa.58.3|o
מִכָּל|from all|Isa.66.20|n
יְמֵי|the days of|Isa.60.20|n
פִּי|the mouth of|Isa.58.14|n
מִדְיָן|Midyan|Isa.60.6|p
זֶרַע|the offspring of|Isa.59.21|n
נַחֲלַת|the inheritance of|Isa.58.14|n
יוֹמָם|by day|Isa.60.11|o
וּצְדָקָה|and righteousness|Isa.59.14|n
הַשֶּׁמֶשׁ|the sun|Isa.60.19|n
בֶּאֱמֶת|in faithfulness|Isa.61.8|n
שָׁוְא|worthlessness|Isa.59.4|n
בְּאַפִּי|in my anger|Isa.63.3|n
אֹיְבָיו|his enemies|Isa.66.14|o
מְדַבֵּר|speaking|Isa.63.1|o
לְהִשְׁתַּחֲוֹת|to bow down|Isa.66.23|o
אִיִּים|islands|Isa.60.9|n
בְּעֵינָיו|in his view|Isa.59.15|n
עָפָר|dust|Isa.65.25|n
שָׁמֵעוּ|they listened|Isa.66.4|a
אוֹת|a sign|Isa.66.19|n
עֲשׂוֹת|to do|Isa.58.13|o
תִּרְאֶה|you will see|Isa.58.7|a
יַעֲנֶה|he will answer|Isa.58.9|a
יָדַי|my hands|Isa.60.21|n
וּבִירוּשָׁלִַם|and in Yerushalayim|Isa.66.13|p
יְדֵיהֶם|their hands|Isa.65.22|n
כֻּלָּנוּ|all of us|Isa.59.11|n
חָפַצְתִּי|I desired|Isa.65.12|a
וְאָכְלוּ|and they will eat|Isa.65.21|a
בִּצְדָקָה|in righteousness|Isa.63.1|n
מֵעֲשׂוֹת|from doing|Isa.58.13|o
שַׂמְתִּי|I have put|Isa.59.21|a
כְּבוֹדוֹ|his glory|Isa.59.19|n
כְּבוֹדִי|my glory|Isa.66.18|n
הָרִאשֹׁנוֹת|the former|Isa.65.17|o
רָצוֹן|favor|Isa.61.2|n
לְאֻמִּים|peoples|Isa.60.2|n
עָצוּם|mighty|Isa.60.22|o
כַּסְפָּם|their silver|Isa.60.9|n
רַבּוּ|they are many|Isa.59.12|a
וָלַיְלָה|and night|Isa.60.11|n
וְיוֹם|and a day of|Isa.58.5|n
וְיָצְאוּ|and they will go out|Isa.66.24|a
יֹאכֵל|he will eat|Isa.65.22|a
מֵימָיו|its waters|Isa.58.11|n
בְּצֶדֶק|in righteousness|Isa.59.4|n
קִנְאָה|zeal|Isa.59.17|n
יָרֹנּוּ|they will shout for joy|Isa.61.7|a
וַיֵּרַע|and it was displeasing|Isa.59.15|a
וְנָטְעוּ|and they will plant|Isa.65.21|a
גְּמַלִּים|camels|Isa.60.6|n
כְּעַל|as on|Isa.59.18|n
וְקֹרָא|and it will be called|Isa.58.12|a
יָרַדְתָּ|you came down|Isa.63.19|a
וּמִפִּי|and from the mouth of|Isa.59.21|n
וַיִּלְבַּשׁ|and he put on|Isa.59.17|a
נְקַוֶּה|we wait eagerly|Isa.59.9|a
תְּהִלָּה|praise|Isa.60.18|n
מוֹטָה|yoke-bar|Isa.58.6|n
תִּקְרָא|you will call|Isa.58.9|a
שְׂאִי|lift up|Isa.60.4|a
עָנְתָה|it has testified|Isa.59.12|a
חוֹמֹתַיִךְ|your walls|Isa.60.18|n
יָרֵעוּ|they will do harm|Isa.65.25|a
צָר|distress|Isa.63.9|o
בַּמָּרוֹם|in the height|Isa.58.4|n
בְּרוֹשׁ|cypress|Isa.60.13|n
צִמְחָהּ|its growth|Isa.61.11|n
זְרוֹעַ|the arm of|Isa.63.12|n
וּשְׂבַעְתֶּם|and you will be satisfied|Isa.66.11|a
וּלְבוֹנָה|and frankincense|Isa.60.6|n
עֲנָוִים|humble|Isa.61.1|o
וּבַאֲשֶׁר|and which|Isa.65.12|o
וּלְאַרְצֵךְ|and of your land|Isa.62.4|n
לְהוֹדִיעַ|to make known|Isa.64.1|o
הִכִּיתִיךְ|I struck you|Isa.60.10|a
נַפְשֵׁנוּ|our self|Isa.58.3|n
מִתּוֹכְךָ|from among you|Isa.58.9|n
וְהִגִּידוּ|and they will declare|Isa.66.19|a
תִּבְנוּ|you will build|Isa.66.1|a
תִּמְצְאוּ|you find|Isa.58.3|a
בַּדָּם|with blood|Isa.59.3|n
לְהַחֲזִיק|to take hold|Isa.64.6|o
קָדְשְׁךָ|your holiness|Isa.63.15|n
וַתּוֹשַׁע|and it gave victory|Isa.59.16|a
יְמַלֵּא|he will complete|Isa.65.20|a
כַּסּוּס|like horse|Isa.63.13|n
יִירְשׁוּ|they will possess|Isa.60.21|a
יִשָּׁבַע|he will swear an oath|Isa.65.16|a
תַּשְׁחִיתֵהוּ|you destroy it|Isa.65.8|a
וְאַחֵר|and another|Isa.65.22|o
בְּכַפֵּיהֶם|in their hands|Isa.59.6|n
אֶבְחָרֵהוּ|I choose it|Isa.58.5|a
וְהִנַּחְתֶּם|and you will leave|Isa.65.15|a
כָּבְדָה|it is heavy|Isa.59.1|a
אֲכַבֵּד|I will glorify|Isa.60.13|a
אוֹרֶךָ|your light|Isa.58.8|n
הָאֱמֶת|truth|Isa.59.15|n
קָרַעְתָּ|you tore|Isa.63.19|a
מְשַׁלֵּם|repaying|Isa.66.6|o
יְשָׁרְתוּנֶךְ|they will serve you|Isa.60.7|a
יֵהָפֵךְ|it will be turned over|Isa.60.5|a
יֶחֱרָבוּ|they will become desolate|Isa.60.12|a
דָּרַכְתִּי|I have trodden|Isa.63.3|a
חָרְבוֹת|the ruins of|Isa.58.12|n
נִסְתְּרוּ|they will be hidden|Isa.65.16|a
יֶחְפָּצוּן|they desire|Isa.58.2|a
פֵּרַשְׂתִּי|I spread out|Isa.65.2|a
יָלִינוּ|they spend night|Isa.65.4|a
יִרְגָּזוּ|they will quake|Isa.64.1|a
לִנְוֵה|a pasture of|Isa.65.10|n
חֶפְצְךָ|your pleasure|Isa.58.13|n
צַד|a hip|Isa.60.4|n
וְגִילוּ|and be glad|Isa.65.18|a
לְנֹגַהּ|to the brightness of|Isa.60.3|n
תָּצוּמוּ|you fast|Isa.58.4|a
יַצְמִיחַ|he will make grow|Isa.61.11|a
בֶּאֱמוּנָה|in truth|Isa.59.4|n
בַּבִּקְעָה|in the valley|Isa.63.14|n
שִׂישׂוּ|rejoice|Isa.65.18|a
מְעִיל|a robe of|Isa.61.10|n
לָרָעֵב|for the hungry|Isa.58.7|o
לְהִתְפָּאֵר|to glorify myself|Isa.60.21|o
כָּאָרֶץ|like the ground|Isa.61.11|n
בָּיִת|a house|Isa.58.7|n
עֲדֵי|until|Isa.65.18|o
עַיִן|eye|Isa.64.3|n
לִבֵּנוּ|our heart|Isa.63.17|n
עוֹנֶה|answered|Isa.66.4|o
מִשָּׁמַיִם|from heaven|Isa.63.15|n
תֵּבֹשׁוּ|you will be ashamed|Isa.65.13|a
יַשְׁחִיתוּ|they will destroy|Isa.65.25|a
פַּנּוּ|make clear|Isa.62.10|a
כַּנָּהָר|like river|Isa.59.19|n
וְלִקְדוֹשׁ|and to holy of|Isa.60.9|o
יִסָּגֵרוּ|they will be shut|Isa.60.11|a
וְשַׂק|and sackcloth|Isa.58.5|n
יְקַוּוּ|they will wait|Isa.60.9|a
מֵעֶיךָ|your inward parts|Isa.63.15|n
יִשְׁעֵךְ|your salvation|Isa.62.11|n
יֶשַׁע|salvation|Isa.61.10|n
שְׂכָרוֹ|his reward|Isa.62.11|n
לוּא|if|Isa.63.19|o`,
`בַּיּוֹם|on the day|Jer.4.9|n
לְמַעַן|so that|Jer.4.14|o
יִרְמְיָהוּ|Yirmiyahu|Jer.1.1|p
עַתָּה|now|Jer.4.12|o
זָהָב|gold|Jer.4.30|n
הָאָדָם|humankind|Jer.4.25|n
הַטּוֹב|the good|Jer.6.16|o
מֵבִיא|about to bring|Jer.4.6|o
לִפְנֵיהֶם|before them|Jer.1.17|n
וּרְאוּ|and see|Jer.5.1|a
אֲדַבֵּר|I will speak|Jer.4.12|a
פְּנֵיהֶם|their faces|Jer.5.3|n
תָּשׁוּב|you will return|Jer.4.1|a
עָבְרוּ|they have transgressed|Jer.5.28|a
אִתְּךָ|with you|Jer.1.8|o
דַּרְכָּם|their conduct|Jer.6.27|n
שָׁקֶר|falsehood|Jer.6.13|n
קַדְּשׁוּ|consecrate|Jer.6.4|a
דַּלִּים|poor|Jer.5.4|o
סוּסָיו|his horses|Jer.4.13|n
אָזְנָם|their ear|Jer.6.10|n
תֹּם|was finished|Jer.1.3|o
מִיַּרְכְּתֵי|from the remotest parts of|Jer.6.22|n
וְאַתְּ|and you|Jer.4.30|o
וְשֶׁבֶר|and destruction|Jer.4.6|n
נֵלֵךְ|we will walk|Jer.6.16|a
תִּקְעוּ|blow|Jer.4.5|a
הָסִירוּ|remove|Jer.5.10|a
שָׂק|sackcloth|Jer.6.26|n
בְּעַמִּי|among my people|Jer.5.26|n
קִירוֹת|the walls of|Jer.4.19|n
וְנָשַׁמּוּ|and they will be appalled|Jer.4.9|a
בַּחוּץ|in the street|Jer.6.11|n
לְחֶרְפָּה|a reproach|Jer.6.10|n
וְלִירוּשָׁלִַם|and to Yerushalayim|Jer.4.3|p
וְרָעָב|and famine|Jer.5.12|n
תֵּלֵכוּ|you walk|Jer.6.25|a
בּוֹשׁ|at all|Jer.6.15|o
לַשֶּׁקֶר|to falsehood|Jer.5.2|n
סִיר|a pot|Jer.1.13|n
יֶהֱמֶה|it roars|Jer.6.23|a
כָּזֶה|like this|Jer.5.9|o
עֹשֶׁק|oppression|Jer.6.6|n
הֵאָסְפוּ|gather yourselves|Jer.4.5|a
הַקְשִׁיבוּ|pay attention|Jer.6.17|a
חִיל|anguish|Jer.6.24|n
נִלְאֵיתִי|I am weary|Jer.6.11|a
רָכִיל|slander|Jer.6.28|n
עֵינַיִךְ|your eyes|Jer.4.30|n
דְּרָכִים|roads|Jer.6.16|n
לִבֵּךְ|your heart|Jer.4.14|n
בִּלְבָבָם|in their heart|Jer.5.24|n
אָזְנַיִם|ears|Jer.5.21|n
לִנְתוֹשׁ|to pluck up|Jer.1.10|o
מֶרְחָק|distance|Jer.6.20|n
אֵלֲכָה|I will go|Jer.5.5|o
וּבוֹ|and in him|Jer.4.2|o
יִשְׁמָעוּ|they hear|Jer.5.21|a
וְדִבַּרְתִּי|and I will speak|Jer.1.16|a
אֲדַבְּרָה|will I speak|Jer.6.10|o
תֵּצְאוּ|you go out|Jer.6.25|a
דַּרְכֵּךְ|your conduct|Jer.4.18|n
מֵימֶיהָ|its water|Jer.6.7|n
עִמְדוּ|stand|Jer.6.16|a
לְרוּחַ|wind|Jer.5.13|n
וַתַּעַבְדוּ|and you served|Jer.5.19|a
יְבַקֵּשׁוּ|they seek|Jer.4.30|a
נִבְּאוּ|they have prophesied|Jer.5.31|a
וַיִּשָּׁבְעוּ|and they have sworn|Jer.5.7|a
וְנָסַבּוּ|and they will be turned over|Jer.6.12|a
בַּשֶּׁקֶר|with falsehood|Jer.5.31|n
יִרְכָּבוּ|they ride|Jer.6.23|a
שֻׁדָּדְנוּ|we are devastated|Jer.4.13|a
מִמָּעַל|above|Jer.4.28|o
וַיִּמְאֲסוּ|and they have rejected|Jer.6.19|a
קַלּוּ|they are swift|Jer.4.13|a
לְשֹׁנוֹ|its language|Jer.5.15|n
וְהֵילִילוּ|and wail|Jer.4.8|a
נִתְּצוּ|they had been pulled down|Jer.4.26|a
תֶּאֱבַל|it will mourn|Jer.4.28|a
הִקְשִׁיבוּ|they have paid attention|Jer.6.19|a
נִתְּקוּ|they had torn off|Jer.5.5|a
נִתָּקוּ|they have been separated|Jer.6.29|a
וְהָמוּ|and they roar|Jer.5.22|a
נֹצְרִים|besiegers|Jer.4.16|o
הַמֶּרְחָק|distance|Jer.4.16|n
תְּרוּעַת|the shout of|Jer.4.19|n
חוֹל|sand|Jer.5.22|n
מִסְפַּד|the wailing of|Jer.6.26|n
חֳלִי|sickness|Jer.6.7|n
אוֹחִילָה|I am waiting|Jer.4.19|o
וּבָחַנְתָּ|and you will test|Jer.6.27|a
כִּחֲשׁוּ|they have denied|Jer.5.12|a
אַרְצֵךְ|your land|Jer.4.7|n
יָדֵינוּ|our hands|Jer.6.24|n
דַּבֶּרְכֶם|have spoken you|Jer.5.14|o
יְדַעְתִּיךָ|I knew you|Jer.1.5|a
כַּיָּם|like the sea|Jer.6.23|n
תָּסִיר|you will remove|Jer.4.1|a
עֲוֹנוֹתֵיכֶם|your iniquities|Jer.5.25|n
בְּעִתּוֹ|at its appropriate time|Jer.5.24|n
וְחַטֹּאותֵיכֶם|and your sins|Jer.5.25|n
אָהֲבוּ|they have loved|Jer.5.31|a
לַאֲחֵרִים|to others|Jer.6.12|o
אוֹרָם|their light|Jer.4.23|n
מִיַּעַר|from a forest|Jer.5.6|n
כַּגֶּפֶן|like vine|Jer.6.9|n
וּמַכָּה|and wound|Jer.6.7|n
יַחְפְּצוּ|they delight|Jer.6.10|a
אֱמוּנָה|faithfulness|Jer.5.1|n
לֶאֱמוּנָה|to faithfulness|Jer.5.3|n
עוֹלָל|child|Jer.6.11|n`,
`לֹא|not|Jer.7.6|o
צְבָאוֹת|of hosts|Jer.7.3|n
אוֹתָם|them|Jer.7.22|o
עֲלֵיהֶם|on them|Jer.11.8|o
הַיַּרְדֵּן|the Yarden|Jer.12.5|p
עַמּוֹן|Ammon|Jer.9.25|p
לַמֶּלֶךְ|to the king|Jer.13.18|n
לְכוּ|go|Jer.7.12|a
שֵׁבֶט|the tribe of|Jer.10.16|n
אָחִיו|his brother|Jer.13.14|n
אָמַרְתִּי|I said|Jer.10.19|a
יִרְאֶה|he will see|Jer.12.4|a
צָפוֹן|north|Jer.10.22|n
בְּעֵת|at the time of|Jer.8.12|n
בַּבַּיִת|in the house|Jer.7.10|n
יֹשְׁבִים|sitting|Jer.8.14|o
קְצֵה|the end of|Jer.12.12|n
מִדְבָּר|wilderness|Jer.9.9|n
לָשׁוּב|to return|Jer.8.5|o
תִּירְאוּ|you be afraid|Jer.10.5|a
בָּמוֹת|the high places of|Jer.7.31|n
שֵׁנִית|a second|Jer.13.3|o
שֹׁמֵעַ|hearing|Jer.7.16|o
נֵכָר|foreignness|Jer.8.19|n
שְׂאוּ|lift up|Jer.13.20|a
לַבַּיִת|to the house|Jer.7.14|n
גֵּיא|the valley of|Jer.7.32|n
הַנֶּגֶב|the Negev|Jer.13.19|p
הַסּוּסִים|the horses|Jer.12.5|n
הָרָע|evil|Jer.7.24|o
מַעַלְלֵיכֶם|your deeds|Jer.7.5|n
הַבַּרְזֶל|iron|Jer.11.4|n
מִבְּלִי|because not|Jer.9.9|n
חִטִּים|wheat|Jer.12.13|n
אֲחֵיכֶם|your relatives|Jer.7.15|n
הָלָכוּ|they have gone|Jer.9.9|a
דַּרְכּוֹ|his way|Jer.10.23|n
הָאֵזוֹר|the loincloth|Jer.13.2|n
פִּשְׁתִּים|linen|Jer.13.1|n
אֲצַוֶּה|I will command|Jer.7.23|a
דִּמְעָה|tear|Jer.8.23|n
הֶבֶל|futility|Jer.10.3|n
נֵבֶל|wineskin|Jer.13.12|n
אֶחְמוֹל|I will show pity|Jer.13.14|a
מִזְבְּחוֹת|altars|Jer.11.13|n
נַחֲלָתִי|my inheritance|Jer.12.7|n
זַיִת|an olive tree|Jer.11.16|n
חֵץ|an arrow|Jer.9.7|n
הַמְּקֹמוֹת|the places|Jer.8.3|n
הַבָּנִים|the children|Jer.7.18|n
לָצֵאת|to go out|Jer.11.11|o
וָאֶקְרָא|and I called|Jer.7.13|a
כַּמִּדְבָּר|like wilderness|Jer.9.11|n
וְקָבְרוּ|and people will bury|Jer.7.32|a
מָאַס|he has rejected|Jer.7.29|a
הִדַּחְתִּים|I have banished them|Jer.8.3|a
מְעוֹן|a habitation of|Jer.9.10|n
וָאֲדַבֵּר|and I spoke|Jer.7.13|a
בְּגוֹי|on a nation|Jer.9.8|n
יִקָּבֵרוּ|they will be buried|Jer.8.2|a
פֶּרִי|fruit|Jer.12.2|n
נָדְדוּ|they have fled|Jer.9.9|a
עָרֶיךָ|your cities|Jer.11.13|n
בְּנוֹתֵיכֶם|your daughters|Jer.9.19|n
שָׁמָיִם|heavens|Jer.10.12|n
מִצִּיּוֹן|from Tziyon|Jer.9.18|p
הַשְּׁאֵרִית|the remnant|Jer.8.3|n
וּמַעַלְלֵיכֶם|and your deeds|Jer.7.3|n
יָגוֹן|sorrow|Jer.8.18|n
הוֹצִיאִי|I brought out|Jer.7.22|o
בַּעֲדָם|for them|Jer.7.16|o
בָּנַי|my children|Jer.10.20|n
וִידֵי|and the hands of|Jer.10.9|n
שִׁבְתְּךָ|dwelling you|Jer.9.5|o
יְדַעְתָּנִי|you know me|Jer.12.3|a
לַאֲבוֹתֵיכֶם|to your ancestors|Jer.7.7|n
הָרֵעַ|to do evil|Jer.13.23|o
בָּגְדוּ|they have dealt treacherously|Jer.12.6|a
הֵפֵרוּ|they have broken|Jer.11.10|a
תִּתְנַקֵּם|will it avenge itself|Jer.9.8|a
מוּסַר|the correction of|Jer.10.8|n
מִקְנֶה|livestock|Jer.9.9|n
כְּקַשׁ|like chaff|Jer.13.24|n
עָשִׁיר|a rich|Jer.9.22|o
לִידִידִי|to my beloved|Jer.11.15|o
עֵינֵינוּ|our eyes|Jer.9.17|n
יֹאבֵדוּ|they will perish|Jer.10.15|a
פֵּאָה|corner|Jer.9.25|n
בְּגֵיא|in the valley of|Jer.7.31|n
שָׁכַחַתְּ|you have forgotten|Jer.13.25|a
יִלְמְדוּ|they will learn|Jer.12.16|a
וַיַּקְשׁוּ|and they stiffened|Jer.7.26|a
תֹּאמְרִי|will you say|Jer.13.21|a
וַיָּבוֹאוּ|and they have come|Jer.8.16|a
וְנִרְאָה|and it will be visible|Jer.13.26|a
יָדְעָה|it knows|Jer.8.7|a
וְהָאָבוֹת|and the fathers|Jer.7.18|n
מֵאֲבוֹתָם|more than their ancestors|Jer.7.26|n
קָרְאָם|they call out|Jer.11.14|o
אֹכְלָה|devouring|Jer.12.12|o
שַׂמְתֶּם|you have made|Jer.11.13|a
וָאָשִׂם|and I put|Jer.13.2|a
יַעַבְרוּ|they will pass away|Jer.11.15|a
בְּאֵלֶּה|in these things|Jer.9.23|o
לָאָדָם|to person|Jer.10.23|n
וְנִבְנוּ|and they will be built|Jer.12.16|a
וְנִכְרְתָה|and it has been cut off|Jer.7.28|a
יוֹשִׁיעוּ|they will deliver|Jer.11.12|a
לְמִדְבַּר|into a wilderness of|Jer.12.10|n
הָגְלָת|it has been taken into exile|Jer.13.19|a
וּבְקִרְבּוֹ|and in his inner being|Jer.9.7|n
לְהִשָּׁבֵעַ|to swear|Jer.12.16|o
בֹּשְׁנוּ|we have been put to shame|Jer.9.18|a
שִׁחֲתוּ|they have ruined|Jer.12.10|a
אַשְׁחִית|I will ruin|Jer.13.9|a
אָהֳלִי|my tent|Jer.10.20|n
מֵרֵעֵהוּ|from his neighbor|Jer.9.3|n
רֵעַ|neighbor|Jer.9.3|n
וְאֶבְכֶּה|so I may bewail|Jer.8.23|o
הַשָּׁקֶר|deception|Jer.7.8|n
וְהָכִין|to direct|Jer.10.23|o
בֹּטְחִים|relying|Jer.7.8|o
וְקַטֵּר|and will you make smoke?|Jer.7.9|o
נֶחְלוּ|they have wearied themselves|Jer.12.13|a
וְיָבֵן|and he may understand|Jer.9.11|a
לִמְּדוּ|they have taught|Jer.9.4|a
נִצְּתָה|has it become desolate?|Jer.9.11|a
רָעֲשָׁה|it has shaken|Jer.8.16|a
תִּטְהֲרִי|you are clean|Jer.13.27|a
יִדְבַּק|it clings|Jer.13.11|a
וּתְפִלָּה|and a prayer|Jer.7.16|n
עֶבְרָתוֹ|his fury|Jer.7.29|n
לְגַלִּים|into heaps of stones|Jer.9.10|n
הִשְׂכִּילוּ|they have prospered|Jer.10.21|a
לַבֹּשֶׁת|to the shameful thing|Jer.11.13|n
וְנִפַּצְתִּים|and I will smash them|Jer.13.14|a
תַּעֲשֹׁקוּ|you must oppress|Jer.7.6|a
בְּהַבְלֵי|by the vanities of|Jer.8.19|n
חָשַׂפְתִּי|I will strip off|Jer.13.26|a
וְהַבָּנִים|and the children|Jer.13.14|n
יִתְּנֵנִי|will he give me|Jer.9.1|a
תִּתּוֹ|he giving forth|Jer.10.13|o
יְדָעוּךָ|they have known you|Jer.10.25|a
וַאֲבוֹתָם|and their ancestors|Jer.9.15|n
קָרָאוּ|they have called|Jer.10.25|a
גְּדֹלָה|great|Jer.11.16|o
וּבְנוֹתֵיהֶם|and their daughters|Jer.11.22|n
עֲנִיתֶם|you answered|Jer.7.13|a
גִּלִּיתִי|I have made known|Jer.11.20|a
בִּלְבָבֵךְ|in your heart|Jer.13.22|n
סְפוּ|add|Jer.7.21|a
עֹלוֹתֵיכֶם|your burnt offerings|Jer.7.21|n
לִשְׂרֹף|to burn|Jer.7.31|o
שְׁפֹךְ|pour out|Jer.10.25|a
גְּבָעוֹת|hills|Jer.13.27|n
נְקַלָּה|a trifling|Jer.8.11|o
וְגֵיא|and the valley of|Jer.7.32|n
חַכְמֵי|wise of|Jer.10.7|o
תִּפְאַרְתֵּךְ|your beauty|Jer.13.20|n
וּבְטֶרֶם|and before|Jer.13.16|o
מִפָּסֶל|from idol|Jer.10.14|n
מִדַּעַת|from knowledge|Jer.10.14|n
וְלִתְהִלָּה|and praise|Jer.13.11|n
נִקְמָתְךָ|your vengeance|Jer.11.20|n
וְנָתַשְׁתִּי|and I will pluck up|Jer.12.17|a
הֵתָיוּ|bring|Jer.12.9|a
וּבִתְבוּנָתוֹ|and by his understanding|Jer.10.12|n
בְּרָקִים|lightning|Jer.10.13|n`,
`אַל|may not|Jer.14.9|o
וְאַתָּה|and you|Jer.14.9|o
עָלֶיהָ|on it|Jer.19.15|o
מַלְכֵי|the kings of|Jer.17.19|n
שַׁעַר|the gate of|Jer.19.2|n
מְנַשֶּׁה|Menashe|Jer.15.4|p
מֶה|what?|Jer.16.10|o
שָׁמְעוּ|they listened|Jer.17.23|a
אֲבוֹתֵיכֶם|your ancestors|Jer.16.11|n
אוּלַי|perhaps|Jer.20.10|o
אָתָּה|you|Jer.17.14|o
קָדִים|east|Jer.18.17|n
הַטּוֹבָה|the good|Jer.18.10|n
אוֹי|woe|Jer.15.10|o
וְשַׂמְתִּי|and I will make|Jer.19.8|a
לִרְאוֹת|to see|Jer.20.18|o
חָמָס|violence|Jer.20.8|n
כָּבוֹד|glory|Jer.17.12|n
בְּשַׂר|the flesh of|Jer.19.9|n
שִׂמְחָה|gladness|Jer.16.9|n
יֵאָמֵר|it will be said|Jer.16.14|a
לְבָנוֹן|Levanon|Jer.18.14|p
פִּתְאֹם|suddenly|Jer.15.8|o
גִּבְעָה|hill|Jer.16.16|n
הָרָעָב|the famine|Jer.14.16|n
נִבְּאִים|prophesying|Jer.14.14|o
אַחֲרֶיךָ|after you|Jer.17.16|o
תֵּלְכוּ|you will go|Jer.20.6|a
אַרְמְנוֹת|the fortresses of|Jer.17.27|n
אָרוּר|cursed|Jer.17.5|o
וַיֹּצֵא|and he brought out|Jer.20.3|a
שֹׁדֵד|a destroyer|Jer.15.8|o
בְּמִשְׁפָּט|with justice|Jer.17.11|n
וּנְתַתִּיךָ|and I will make you|Jer.15.20|a
לְטוֹבָה|for good|Jer.14.11|n
יִכָּשְׁלוּ|they will stumble|Jer.20.11|a
מַמְלָכָה|a kingdom|Jer.18.7|n
וַהֲשִׁבֹתִים|and I will bring them back|Jer.16.15|a
אֲבוֹתֵינוּ|our ancestors|Jer.14.20|n
צִוִּיתִים|I appointed them|Jer.14.14|a
וָשֹׁד|and havoc|Jer.20.8|n
מְשַׂחֲקִים|merry makers|Jer.15.17|o
שְׁלַחְתִּים|I sent them|Jer.14.14|a
זְעָקָה|a cry of distress|Jer.18.22|n
בְּרִיתְךָ|your covenant|Jer.14.21|n
אוֹצְרוֹת|the treasures of|Jer.20.5|n
בְּצוּרָה|fortified|Jer.15.20|o
כִּדְרָכָיו|according to his ways|Jer.17.10|n
יָשַׁבְתִּי|I sat|Jer.15.17|a
בֹּשׁוּ|they are ashamed|Jer.14.3|a
שְׁמוֹעַ|to listen|Jer.17.23|o
שְׁמֹעַ|to listen|Jer.16.12|o
יְדַעְתֶּם|you have known|Jer.16.13|a
כְּאֵשׁ|like a fire|Jer.20.9|n
מִזְבְּחוֹתֵיכֶם|your altars|Jer.17.1|n
מִזְבְּחוֹתָם|their altars|Jer.17.2|n
קִטְּרוּ|people made smoke|Jer.19.13|a
הַסְּלָעִים|the rocks|Jer.16.16|n
יִסְפְּדוּ|people will mourn|Jer.16.6|a
עָמָל|trouble|Jer.20.18|n
בָּעֲרָבָה|in the desert plain|Jer.17.6|n
בַּצָּהֳרָיִם|at noon|Jer.15.8|n
עָרְפָּם|their neck|Jer.17.23|n
לְבָבִי|my heart|Jer.15.16|n
בְּקִרְבֵּנוּ|in our midst|Jer.14.9|n
הָעֶלְיוֹן|upper|Jer.20.2|o
רֶגַע|a moment|Jer.18.7|n
וְנִחַמְתִּי|and I will relent|Jer.18.8|a
יִבְטַח|he trusts|Jer.17.5|a
מְבִאִים|bring|Jer.17.26|o
עֵינָי|my eyes|Jer.16.17|n
מִכֹּהֵן|from kohen|Jer.18.18|n
מִנָּבִיא|from prophet|Jer.18.18|n
שְׁלוֹמִי|my peace|Jer.16.5|n
שְׁלוֹם|the peace of|Jer.14.13|n
שָׂדַי|field|Jer.18.14|n
כְּלֵיהֶם|their vessels|Jer.14.3|n
וְחַטָּאתָם|and their sin|Jer.16.18|n
יִזְכֹּר|he will remember|Jer.14.10|a
תִּתְפַּלֵּל|you pray|Jer.14.11|a
וְיִשְׁרֹק|and he may hiss|Jer.19.8|o
שְׁפָיִם|bare heights|Jer.14.6|n
שְׁרִרוּת|the stubbornness of|Jer.16.12|n
אָנוּשׁ|incurable|Jer.17.16|o
וְקֶסֶם|and divination|Jer.14.14|n
כְּלָיוֹת|kidneys|Jer.17.10|n
פָּקִיד|an officer|Jer.20.1|n
חֹסֶן|the wealth of|Jer.20.5|n
וּבָתֵּי|and the houses of|Jer.19.13|n
כָּאֵלֶּה|like these|Jer.18.13|o
שַׁאֲלוּ|ask|Jer.18.13|a
לְהִנָּבֵא|to prophesy|Jer.19.14|o
יִכְלוּ|they will come to an end|Jer.16.4|a
יְחִזְקִיָּהוּ|Chizkiyahu|Jer.15.4|p
זַעַם|indignation|Jer.15.17|n
בָּדָד|alone|Jer.15.17|n
וְלָתֵת|to give|Jer.17.10|o
כֶּעָרִים|like the cities|Jer.20.16|n
עָלָתָה|it has gone up|Jer.14.2|a
יָצָאתִי|I went out|Jer.14.18|a
וְנִקְחָה|and we will take|Jer.20.10|o
וְהַעֲבַרְתִּי|and I will make to pass|Jer.15.14|a
גְּבוּלֶיךָ|your territories|Jer.15.13|n
שָׁמָרוּ|they kept|Jer.16.11|a
חֵילְךָ|your wealth|Jer.15.13|n
אָסַפְתִּי|I have withdrawn|Jer.16.5|a
נִבֵּאתָ|you prophesied|Jer.20.6|a
אֶזְכְּרֶנּוּ|I will remember him|Jer.20.9|a
וּמִזִּקְנֵי|and some of elders of|Jer.19.1|o
כָּלוּ|they have failed|Jer.14.6|a
רֹדְפַי|my pursuers|Jer.17.18|o
וּנְחֹשֶׁת|and bronze|Jer.15.12|n
לְקַדֵּשׁ|to set apart as holy|Jer.17.27|o
אֶזְעָק|I cry out|Jer.20.8|a
מָאַסְתָּ|have you rejected|Jer.14.19|a
מַחֲשָׁבָה|a plan|Jer.18.11|n
מֵאֲנָה|it has refused|Jer.15.18|a
יִנָּתְשׁוּ|are they plucked up|Jer.18.14|a
רָצָם|he has accepted them|Jer.14.10|a
מִשְׁנֵה|the double of|Jer.16.18|n
יָקָר|precious|Jer.15.19|o
יָשַׁר|it was pleasing|Jer.18.4|a
וּתְרוּעָה|and a shout of alarm|Jer.20.16|n
מוֹצָא|the utterance of|Jer.17.16|n
לֵאמוֹר|saying|Jer.18.5|o
וְאָמַרְתִּי|and I will say|Jer.20.9|a
וֶהֱבִיאוּם|and they will bring them|Jer.20.5|a
וּלְקָחוּם|and they will take them|Jer.20.5|a
קַחַת|to accept|Jer.17.23|o
וְהַחֶרֶב|and the sword|Jer.14.16|n
בְּנֹתֵיהֶם|their daughters|Jer.19.9|n
בְּלִבִּי|in my heart|Jer.20.9|n
וָלֵב|and heart|Jer.20.12|n
וְיִפְקֹד|so he may punish|Jer.14.10|o
עֲוֹנֵנוּ|our iniquity|Jer.16.10|n
חַטֹּאותֶיךָ|your sins|Jer.15.13|n
יִכָּתֵבוּ|they will be written down|Jer.17.13|a
עָזָבוּ|they forsook|Jer.16.11|a
תֹּאבַד|it will be lost|Jer.18.18|a
בֶּהֱמַת|the animal of|Jer.15.3|n
וְעֵצָה|and counsel|Jer.18.18|n
שְׂפָתַי|my lips|Jer.17.16|n
וְקָנִיתָ|and you will buy|Jer.19.1|a
אַלְמְנֹתָיו|its widows|Jer.15.8|n
עֻזִּי|my strength|Jer.16.19|n
הַגְּבֹהוֹת|high|Jer.17.2|o
בַּשֶּׁבִי|in captivity|Jer.20.6|n
וְיוֹמָם|and by day|Jer.14.17|o
תְּהִלָּתִי|my praise|Jer.17.14|n
שָׁרָשָׁיו|its roots|Jer.17.8|n
צָהֳרָיִם|noon|Jer.20.16|n
יְפֻתֶּה|he will be deceived|Jer.20.10|a
שִׁירוּ|sing|Jer.20.13|a`,
`כִּי|for|Jer.21.2|o
מִי|who?|Jer.21.13|o
יַעַן|because|Jer.23.38|o
הֵם|they|Jer.22.27|o
חִזְקִיָּהוּ|Chizkiyahu|Jer.26.18|p
עֲלֵיכֶם|on you|Jer.21.4|o
שָׁמָּה|to there|Jer.22.27|o
צִדְקִיָּהוּ|Tzidkiyahu|Jer.21.1|p
מִבֵּית|from the house of|Jer.26.10|n
קַח|take|Jer.25.15|a
מַלְאָכִים|messengers|Jer.27.3|n
הַכֵּלִים|the articles|Jer.27.18|n
הַגּוֹי|the nation|Jer.25.12|n
וּמַה|and what?|Jer.23.35|o
כִּסְאוֹ|his throne|Jer.22.4|n
יֵשׁ|there|Jer.27.18|o
אִתָּם|with them|Jer.27.18|o
צֹאנִי|my flock|Jer.23.2|n
תִּשְׁמְעוּ|you listen|Jer.23.16|a
וְדִבַּרְתָּ|and you will speak|Jer.22.1|a
הָאֵשׁ|the fire|Jer.22.7|n
לִבִּי|my heart|Jer.23.9|n
מְהֵרָה|quickly|Jer.27.16|o
נְבִיאֵי|the prophets of|Jer.23.15|n
יִשְׁמְעוּ|they will listen|Jer.26.3|a
בָּרָעָב|by famine|Jer.27.13|n
צִידוֹן|Tzidon|Jer.25.22|p
לְרָעָה|for harm|Jer.21.10|n
יִרְמְיָה|Yirmiyahu|Jer.27.1|p
כּוֹס|the cup of|Jer.25.15|n
לְחָרְבָּה|a desolation|Jer.25.11|n
חֵפֶץ|pleasure|Jer.22.28|n
נָקִי|innocent|Jer.22.3|o
לָדַעַת|to know|Jer.24.7|o
חֵמָה|rage|Jer.23.19|n
בְּיָד|by a hand|Jer.21.5|n
וַהֲשִׁבֹתִי|and I will bring back|Jer.23.3|a
בְּשַׁעֲרֵי|in the gates of|Jer.22.4|n
וָאֶקַּח|and I took|Jer.25.17|a
הִרְאַנִי|he showed me|Jer.24.1|a
חֲזָקָה|strong|Jer.21.5|o
נְאוֹת|the pastures of|Jer.23.10|n
רֵד|go down|Jer.22.1|a
קָדְשׁוֹ|his holiness|Jer.23.9|n
לְשׁוֹנָם|their tongue|Jer.23.31|n
חָתָן|a bridegroom|Jer.25.10|n
בְּבֵיתִי|in my house|Jer.23.11|n
שָׂרָיו|his officials|Jer.24.8|n
וּנְתַתִּים|and I will make them|Jer.24.9|a
תִּשְׁתּוּ|you will drink|Jer.25.28|a
פְּקֻדָּתָם|their punishment|Jer.23.12|n
מִבְחַר|the choicest of|Jer.22.7|n
מִשְׁפְּחוֹת|the clans of|Jer.25.9|n
יִצְלַח|he will prosper|Jer.22.30|a
חֲבָלִים|labor-pains|Jer.22.23|n
אָבְלָה|it has dried up|Jer.23.10|a
אָלָה|a curse|Jer.23.10|n
יָשֻׁבוּ|they will return|Jer.24.7|a
וְרָאָה|and he will see|Jer.22.10|a
וְדָם|and blood|Jer.22.3|n
וּבְחֵמָה|and in rage|Jer.21.5|n
לִנְבוּכַדְרֶאצַּר|of Nevuchadnetzar|Jer.25.1|p
וְאֶבְיוֹן|and needy|Jer.22.16|o
שָׁאוֹן|an uproar|Jer.25.31|n
וְאַלְמָנָה|and widow|Jer.22.3|n
כְּכַלּוֹת|when had finished|Jer.26.8|o
אָמַרְתְּ|you said|Jer.22.21|a
בְּלֹא|with not|Jer.22.13|o
וּנְתַתָּם|and you will put them|Jer.27.2|a
תֵּאָכַלְנָה|they will be eaten|Jer.24.2|a
תַּעַבְדוּ|you will serve|Jer.27.9|a
מַמְלֶכֶת|the reign of|Jer.27.1|n
וְאוֹר|and the light of|Jer.25.10|n
בְּרֵאשִׁית|in the beginning of|Jer.26.1|n
וְעַמּוֹ|and his people|Jer.22.4|n
דְּבָרָי|my words|Jer.25.8|n
מִיָּדְךָ|from your hand|Jer.25.28|n
מִזִּקְנֵי|from elders of|Jer.26.17|o
חָרְבָּה|a ruin|Jer.27.17|n
הַיּוֹנָה|the oppressor|Jer.25.38|o
בַּשְּׁעָרִים|in the gates|Jer.22.2|n
אָזְנְכֶם|your ear|Jer.25.4|n
וּבָעֲרָה|and it will burn|Jer.21.12|a
בְּעֹל|in the yoke of|Jer.27.8|n
הַצָּרִים|who are laying siege|Jer.21.4|o
גָּזוּל|has been robbed|Jer.21.12|o
וּשְׁבוּ|and dwell|Jer.25.5|a
וְלַאֲבוֹתֵיכֶם|and to your ancestors|Jer.23.39|n
פָּקְדִי|I give attention to|Jer.27.22|o
בְּקִרְבִּי|in my inner being|Jer.23.9|n
נִשְׁבַּר|it is broken|Jer.23.9|a
וְרָבוּ|and they will increase|Jer.23.3|a
וַאֲבַדְתֶּם|and you will perish|Jer.27.10|a
הֵיטִיבוּ|make good|Jer.26.13|a
וְהוֹי|and alas|Jer.22.18|o
יֵעוֹר|it will be roused|Jer.25.32|a
נִבְזֶה|despised|Jer.22.28|o
הַכּוֹס|the cup|Jer.25.17|n
יִשְׁאַג|he will roar|Jer.25.30|a
בִּשְׁרִרוּת|in the stubbornness of|Jer.23.17|n
מַרְעִיתָם|their pasture|Jer.25.36|n
בְּסוֹד|in the council of|Jer.23.18|n
דִּין|the cause of|Jer.22.16|n
וְהִכָּם|and he will strike them down|Jer.21.7|a
וְאָסַפְתִּי|and I will gather|Jer.21.4|a
מְרֵעִים|evil-doers|Jer.23.14|o
קְצוּצֵי|are cut off of|Jer.25.23|o
בִּינָה|understanding|Jer.23.20|n
יִתֶּן|he gives|Jer.22.13|a
וְיֵרֶא|so he may see|Jer.23.18|a
וְיַעֲלֶה|and he may go up|Jer.21.2|o
יֹצֵאת|about to go forth|Jer.25.32|o
וְשָׁלַח|and he sent|Jer.25.4|a
מִגּוֹי|from nation|Jer.25.32|n
מְנַשְּׂאִים|lifting|Jer.22.27|o
וְעָבְרוּ|and they will pass by|Jer.22.8|a
הַנְּבִיאִם|the prophets|Jer.23.31|n
הַטֹּבוֹת|good|Jer.24.3|o
יַעֲבֹד|he works|Jer.22.13|a
יַעַבְדוּ|they will serve|Jer.27.8|a
יִירְאוּ|they will be afraid|Jer.23.4|a
וְחִזְּקוּ|and they have strengthened|Jer.23.14|a
יִשְׁתֶּה|he will drink|Jer.25.26|a
תִּרְעֶה|it will shepherd|Jer.22.22|a
וְהַצִּילוּ|and deliver|Jer.21.12|a
יְסַפְּרוּ|they recount|Jer.23.27|a
וַיְסַפְּרוּם|and they have recounted them|Jer.23.32|a
וְקִדַּשְׁתִּי|and I will consecrate|Jer.22.7|a
בָּאָרֶז|with cedar|Jer.22.14|n
בָּאֲרָזִים|among the cedars|Jer.22.23|n
הִדַּחְתִּי|I have banished|Jer.23.3|a
בְּדֶבֶר|by a pestilence|Jer.21.6|n
הַדֶּבֶר|the pestilence|Jer.21.7|n
שָׁכְחוּ|they forgot|Jer.23.27|a
הַדָּבֶר|the pestilence|Jer.24.10|n
יִסָּתֵר|will he hide himself|Jer.23.24|a
כַּתְּאֵנִים|like the figs|Jer.24.5|n
וַיַּתְעוּ|and they caused to err|Jer.23.13|a
הֶחָרָשׁ|the craftsman|Jer.24.1|n
צַוָּארוֹ|its neck|Jer.27.8|n
וְסַעַר|and a storm|Jer.23.19|n
חֲלֹמוֹת|the dreams of|Jer.23.32|n
לִקְלָלָה|into a curse|Jer.26.6|n
וּמֵרֹעַ|and from the wickedness of|Jer.23.22|n
עֲשֹׂתוֹ|he has brought about|Jer.23.20|o
יְמֵיכֶם|your days|Jer.25.34|n
נוֹשָׁבוּ|they are inhabited|Jer.22.6|a
רָעָתֵךְ|your wickedness|Jer.22.22|n
לְרַע|for harm|Jer.25.7|o
הֲקִימוֹ|he has carried out|Jer.23.20|o
וְשַׂמְתִּים|and I will make them|Jer.25.9|a
וְהַנָּבִיא|and the prophet|Jer.23.34|n
לְעָבְדוֹ|to serve him|Jer.27.6|o
תִּוָּשַׁע|it will be saved|Jer.23.6|a
יֵאָסְפוּ|they will be gathered|Jer.25.33|a
וּבַסּוּסִים|and on horses|Jer.22.4|n
בָּרֶכֶב|in chariot|Jer.22.4|n
מִזַּרְעוֹ|any of his offspring|Jer.22.30|n
וּשְׂרָפָהּ|and he will burn it|Jer.21.10|a
תִּשְׁפְּכוּ|you shed|Jer.22.3|a
הָרְשָׁעִים|the wicked|Jer.25.31|n
הַחֹשְׁבִים|who plan|Jer.23.27|o
כִּפְרִי|according to the fruit of|Jer.21.14|n
אַדִּיחֵם|I will banish them|Jer.24.9|a
הַקְּרֹבִים|near|Jer.25.26|o
יָחוּל|it will whirl about|Jer.23.19|a
תֵּחָרֵשׁ|it will be plowed|Jer.26.18|a
יִסָּפְדוּ|they will be mourned|Jer.25.33|a
הַדַּעַת|the knowledge|Jer.22.16|n
סַעֲרַת|the storm of|Jer.23.19|n
חֲלֹמֹתֵיכֶם|your dreams|Jer.27.9|n
וּבְקֶצֶף|and in wrath|Jer.21.5|n
מֵרֹעַ|from badness|Jer.24.8|n
וְהֵטַלְתִּי|and I will throw out|Jer.22.26|a
מֵהָלְאָה|from beyond|Jer.22.19|o`,
`יִשְׂרָאֵל|Yisrael|Jer.28.2|p
יִהְיֶה|it will be|Jer.33.12|a
דִּבֶּר|he spoke|Jer.30.4|a
יָמִים|days|Jer.28.3|n
בָּאוּ|they have come|Jer.32.24|a
שְׁמִי|my name|Jer.32.34|n
וְהֵמָּה|and they|Jer.31.1|o
אַחֲרֵיהֶם|after them|Jer.29.18|o
נְבוּכַדְרֶאצַּר|Nevuchadnetzar|Jer.29.21|p
אֶפְרָיִם|Efrayim|Jer.31.6|p
דִּבַּרְתָּ|you have spoken|Jer.28.16|a
שְׁמַע|listen|Jer.28.15|a
בַּחֹדֶשׁ|in the month|Jer.28.1|n
לִבָּם|their heart|Jer.31.33|n
צְבָא|the host of|Jer.33.22|n
זָרִים|strangers|Jer.30.8|o
מִירוּשָׁלִַם|from Yerushalayim|Jer.29.1|p
נַפְשָׁם|their life|Jer.31.12|n
עֲוֹנָם|their iniquity|Jer.33.8|n
כַּיּוֹם|as the day|Jer.32.20|n
בְּרִיתִי|my covenant|Jer.31.32|n
וְיָשְׁבוּ|and they will dwell|Jer.31.24|a
שְׁבוּת|the captivity of|Jer.30.3|n
צְדָקָה|righteousness|Jer.33.15|n
בָּתִּים|houses|Jer.29.5|n
שָׂשׂוֹן|joy|Jer.33.9|n
עֹל|the yoke of|Jer.28.2|n
נִתְּנָה|it has been given|Jer.32.24|a
וּבָרָעָב|and by famine|Jer.32.36|n
הַמִּדָּה|measurement|Jer.31.39|n
עִוֵּר|blind|Jer.31.8|o
וְשָׁבוּ|and they will return|Jer.31.16|a
הָיִיתִי|I have become|Jer.31.9|a
עֹד|again|Jer.33.13|o
יִמָּלֵט|he will escape|Jer.32.4|a
תִּרְאֶינָה|they will see|Jer.32.4|a
כַּיּוֹלֵדָה|like giving birth|Jer.30.6|o
בְּאַחֲרִית|at the end of|Jer.30.24|n
הַנִּבְּאִים|who are prophesying|Jer.29.21|o
כָּמֹהוּ|like it|Jer.30.7|o
סָרָה|rebellion|Jer.28.16|n
וּבַדָּבֶר|and by pestilence|Jer.32.36|n
וּבְעָרֵי|and in the cities of|Jer.32.44|n
הֵבֵאתִי|I have brought|Jer.32.42|a
יָצְאָה|it has gone out|Jer.30.23|a
אָכְלוּ|they have eaten|Jer.31.29|a
וְעָבְדוּ|and they will serve|Jer.30.9|a
קָהָל|a company|Jer.31.8|n
וְאֶפְרַיִם|and Efrayim|Jer.31.9|p
זָכָר|a male|Jer.30.6|o
מִירוּשָׁלִָם|from Yerushalayim|Jer.29.1|p
סְפָרִים|letters|Jer.29.25|n
מַחֲרִיד|terrifies|Jer.30.10|o
כַּלָּה|a bride|Jer.33.11|n
קְנֵה|buy|Jer.32.7|a
הַמִּקְנָה|the purchase|Jer.32.11|n
הִכֵּיתִי|I struck down|Jer.33.5|a
בְּשׁוּבִי|when I turn back|Jer.31.23|o
אֶשְׁבֹּר|I will break|Jer.28.4|a
וּלְכָדָהּ|and he will capture it|Jer.32.3|a
צִדְקִיָּה|Tzidkiyahu|Jer.28.1|p
צָרִים|laying siege|Jer.32.2|o
עָצְמוּ|they are numerous|Jer.30.14|a
פֹּקֵד|about to visit|Jer.29.32|o
מֵשִׁיב|bring back|Jer.28.3|o
צַוַּאר|the neck of|Jer.28.10|n
וְהִנְּךָ|and there you|Jer.32.24|o
וְכָרַתִּי|and I will make|Jer.31.31|a
וְיִרְמְיָהוּ|and Yirmiyahu|Jer.32.2|p
בְּקִרְבָּם|in their inner being|Jer.31.33|n
אַרְבֶּה|I will increase|Jer.33.22|a
רֹב|the greatness of|Jer.30.14|n
אַכְזָרִי|a cruel|Jer.30.14|o
יִשְׂחָק|Yitzchak|Jer.33.26|p
וּמִכָּל|and from all|Jer.29.14|n
וּבַחֲמָתִי|and in my rage|Jer.32.37|n
בִּבְכִי|with weeping|Jer.31.9|n
מֵעַי|my inward parts|Jer.31.20|n
עֶדְרוֹ|his flock|Jer.31.10|n
וּמֵאֵין|and from not|Jer.33.10|n
הִגְלֵיתִי|I sent into exile|Jer.29.4|a
שְׁבוּתָם|their captivity|Jer.31.23|n
דֹּדִי|my uncle|Jer.32.8|n
הֶחָתוּם|the sealed|Jer.32.11|o
תִּקְהֶינָה|they will be blunt|Jer.31.29|a
עָרָיו|its cities|Jer.31.24|n
לְהוֹצִיאָם|to bring them out|Jer.31.32|o
וָאֵדַע|and I knew|Jer.32.8|a
עֲוֹנֵךְ|your iniquity|Jer.30.14|n
הַנִּלְחָמִים|who are fighting|Jer.32.24|o
וְזֶרַע|and the seed of|Jer.31.27|n
יִשְׂבָּעוּ|they will be satisfied|Jer.31.14|a
אֶסְלַח|I will forgive|Jer.31.34|a
פִּנַּת|the corner of|Jer.31.40|n
וְכוֹכָבִים|and stars|Jer.31.35|n
מֹטוֹת|the yoke-bars of|Jer.28.13|n
גַּנּוֹת|gardens|Jer.29.5|n
לִמְשִׁסָּה|plunder|Jer.30.16|n
לְטוֹב|for good|Jer.32.39|o
וּלְהַאֲבִיד|and to destroy|Jer.31.28|o
אָהֳלֵי|the tents of|Jer.30.18|n
וְלִנְתוֹץ|and to pull down|Jer.31.28|o
צַוָּארֶךָ|your neck|Jer.30.8|n
יִצְהָר|fresh oil|Jer.31.12|n
וְלִשְׁרֵקָה|and into a hissing|Jer.29.18|n
מֵעָלָי|from with me|Jer.32.40|o
לִבְנֵיכֶם|for your sons|Jer.29.6|n
תִּתִּי|I gave|Jer.32.16|o
וְשֵׁבוּ|and dwell|Jer.29.5|a
הֲשִׁיבֵנִי|restore me|Jer.31.18|a
שׁוּבִי|I turned away|Jer.31.19|o
דַּבְּרִי|I speak|Jer.31.20|o
צֵאת|went out|Jer.29.2|o
שְׁלָחֲךָ|he sent you|Jer.28.15|a
וּקְחוּ|and take|Jer.29.6|a
וּלְעֵינֵי|and to the eyes of|Jer.28.5|n
וּקְרָאתֶם|and you will call on|Jer.29.12|a
בְּהָרֵי|on the hills of|Jer.31.5|n
וְלַכֹּהֲנִים|and to the kohanim|Jer.33.18|n
וְהַגִּידוּ|and declare|Jer.31.10|a
וְאַגִּידָה|and I will tell|Jer.33.3|o
וּבִסְבִיבֵי|and in the surroundings of|Jer.32.44|n
לְמִלְחָמָה|of war|Jer.28.8|n
בְּנוּ|build|Jer.29.5|a
וְנִבְנְתָה|and it will be rebuilt|Jer.30.18|a
וּמְצָאתֶם|and you will find|Jer.29.13|a
שָׂדִי|my field|Jer.32.7|n
תִּלָּחֲמוּ|you will fight|Jer.32.5|a
וְעֵת|and a time of|Jer.30.7|n
הַגָּלוּי|the uncovered|Jer.32.11|o
וַיִּשְׁבְּרֵהוּ|and he broke it|Jer.28.10|a
אֲהַבְתִּיךְ|I have loved you|Jer.31.3|a
וְנִגַּשׁ|and he will draw near|Jer.30.21|a
יְבָרֶכְךָ|may he bless you|Jer.31.23|a
לְהִנָּחֵם|to be comforted|Jer.31.15|o
תִּכּוֹן|it will be established|Jer.30.20|a
בַּעֲדָהּ|for it|Jer.29.7|o
תִּשְׁכּוֹן|it will dwell|Jer.33.16|a
אֶמְאַס|I will reject|Jer.31.37|a
בְּכֹחֲךָ|by your strength|Jer.32.17|n
רַחֵם|surely|Jer.31.20|o
וְלַמֵּד|and I taught|Jer.32.33|o
הַחֻקִּים|the fixed order|Jer.31.36|n
הָמוּ|they are in a tumult|Jer.31.20|a
אַצְמִיחַ|I will cause to sprout|Jer.33.15|a
וְאַהֲבַת|and a love of|Jer.31.3|n
שָׂכָר|a reward|Jer.31.16|n
הַמּוֹטָה|the yoke-bar|Jer.28.10|n
וּפִסֵּחַ|and lame|Jer.31.8|o
הַסֹּלְלוֹת|the mounds|Jer.32.24|n
עָרַיִךְ|your cities|Jer.31.21|n
מְשַׁלֵּחַ|about to send|Jer.29.17|o
גְּדוֹלָם|their great|Jer.31.34|o
וּלְךָ|and to you|Jer.32.8|o
הָעוֹלָם|antiquity|Jer.28.8|n
לְיִרְאָה|to fear|Jer.32.39|o
כְּתָב|write|Jer.30.2|a
וָלָיְלָה|and night|Jer.33.25|n
וּזְקֵנִים|and old|Jer.31.13|o
וְקִבַּצְתִּים|and I will gather them|Jer.31.8|a
לְטַמְּאוֹ|to make impure it|Jer.32.34|o
תִּתְבּוֹנְנוּ|you will understand|Jer.30.24|a
הַכְעִסֵנִי|to provoke to anger me|Jer.32.29|o
אֲרַחֵם|I will have compassion|Jer.30.18|a
מַעֲלָלָיו|his deeds|Jer.32.19|n
וּלְתִפְאֶרֶת|and honor|Jer.33.9|n
בָּאִיִּים|in the islands|Jer.31.10|n
וָאֶקְנֶה|and I bought|Jer.32.9|a
הַלְלוּ|praise|Jer.31.7|a
שִׁבְיָם|their captivity|Jer.30.10|n
אֲנַתֵּק|I will tear apart|Jer.30.8|a
לִתְהִלָּה|praise|Jer.33.9|n
וְרִנְּנוּ|and they will cry out for joy|Jer.31.12|a
וַיֶּהֱמוּ|and they roared|Jer.31.35|a
וְשִׁנֵּי|and the teeth of|Jer.31.29|n
יָרֵחַ|moon|Jer.31.35|n
וְשַׂשְׂתִּי|and I will rejoice|Jer.32.41|a
עֲיֵפָה|weary|Jer.31.25|o`,
`מִן|from|Jer.37.21|o
הִנְנִי|here I am|Jer.34.2|o
עוֹלָם|perpetuity|Jer.35.6|n
הָאִישׁ|the man|Jer.38.4|n
וַיְדַבֵּר|and he spoke|Jer.34.6|a
אֶתֵּן|I will give|Jer.34.21|a
בָּרוּךְ|Baruch|Jer.36.4|p
לְכֹל|to all|Jer.34.17|n
כִּסֵּא|the throne of|Jer.36.30|n
וְהָעָם|and the people|Jer.35.16|n
שָׁמַע|he listened|Jer.36.25|a
יְהוֹיָקִים|Yehoyakim|Jer.35.1|p
גְּדַלְיָהוּ|Gedalyahu|Jer.39.14|p
נַפְשְׁךָ|your life|Jer.39.18|n
כְּכָל|according to all|Jer.38.27|n
הַשָּׂרִים|the officials|Jer.34.10|n
חֵיל|the army of|Jer.34.21|n
נֹתֵן|about to give|Jer.34.2|o
וְאָמְרוּ|and they will say|Jer.38.25|a
הַסֵּפֶר|the scroll|Jer.36.11|n
בְּשָׁלוֹם|in peace|Jer.34.5|n
הַנְּבִאִים|the prophets|Jer.35.15|n
בְּיָדָם|in their hand|Jer.38.19|n
וְהֵבֵאתִי|and I will bring|Jer.36.31|a
בְּיָדְךָ|in your hand|Jer.36.14|n
הַמְּגִלָּה|the scroll|Jer.36.14|n
וַיִּשָּׁבַע|and he swore an oath|Jer.40.9|a
בַּחֲצַר|in the courtyard of|Jer.37.21|n
חֵילוֹ|his army|Jer.34.1|n
הַמַּטָּרָה|the guard|Jer.37.21|n
אוּכַל|I am able|Jer.36.5|a
כְּרָמִים|vineyards|Jer.39.10|n
הַלְּשָׁכוֹת|the rooms|Jer.35.2|n
הִפְקִיד|he had appointed|Jer.40.7|a
לַיּוֹם|to the day|Jer.37.21|n
תִּנָּתֵן|it will be given|Jer.38.3|a
סָרִיס|a court-official|Jer.38.7|n
נִלְחָמִים|fighting|Jer.34.1|o
בַּסֵּפֶר|in the scroll|Jer.36.8|n
הֶגְלָה|he took into exile|Jer.39.9|a
לְשָׁלָל|to plunder|Jer.38.2|n
גָּלוּת|the exile of|Jer.40.1|n
הַסַּף|the threshold|Jer.35.4|n
בַּסֵּתֶר|in secrecy|Jer.37.17|n
לְעוֹף|for the bird of|Jer.34.20|n
וּלְבֵית|and to the house of|Jer.35.18|n
אֵינֶנִּי|I not|Jer.37.14|n
עָנוּ|they answered|Jer.35.17|a
לְרֵעֵהוּ|to his neighbor|Jer.34.15|n
חָפְשִׁים|free|Jer.34.9|o
דְּרוֹר|liberty|Jer.34.8|n
אִסְפוּ|gather|Jer.40.10|a
וַיַּאַסְרֵהוּ|and he bound him|Jer.39.7|a
לִיהוֹיָקִים|of Yehoyakim|Jer.36.1|p
גְּדַלְיָה|Gedalyahu|Jer.40.5|p
לְמַאֲכָל|food|Jer.34.20|n
עָצוּר|shut up|Jer.36.5|o
יָדֶיךָ|your hands|Jer.38.12|n
הֵקִימוּ|they have carried out|Jer.34.18|a
תִּמָּלֵט|you will escape|Jer.34.3|a
בַּחֲבָלִים|with ropes|Jer.38.6|n
וּבְנֵיכֶם|and your children|Jer.35.6|n
יוֹשְׁבִים|sitting|Jer.36.12|o
וַיִּשְׁאֲלוּ|and they asked|Jer.38.27|a
וְאַנְשֵׁיהֶם|and their men|Jer.40.7|n
נְבִיאֵיכֶם|your prophets|Jer.37.19|n
חֹמוֹת|the walls of|Jer.39.8|n
לְצִדְקִיָּהוּ|of Tzidkiyahu|Jer.39.1|p
בַּעֲדֵנוּ|for us|Jer.37.3|o
נִבְלָתָם|their corpse|Jer.34.20|n
מֵעָרֵי|from the cities of|Jer.36.9|n
בַּנְחֻשְׁתַּיִם|with bronze fetters|Jer.39.7|n
לְזַעֲוָה|into a terror|Jer.34.17|n
וַנֵּשֶׁב|and we have dwelt|Jer.35.10|a
לְשַׁלַּח|to let go|Jer.34.9|o
כָּתַבְתָּ|did you write|Jer.36.17|a
שִׁפְחָתוֹ|his female slave|Jer.34.9|n
הָאָח|the fire-pot|Jer.36.22|n
וַתַּעֲשׂוּ|and you did|Jer.34.15|a
וְלָעָם|and to the people|Jer.37.18|n
וּמִפְּנֵי|and from before|Jer.35.11|n
מְלֵאִים|full|Jer.35.5|o
מְגִלַּת|a scroll of|Jer.36.2|n
תְּחִנָּתָם|their supplication|Jer.36.7|n
אֲבִיכֶם|your ancestor|Jer.35.18|n
לְעֵינָיו|to his eyes|Jer.39.6|n
וּבַחֶרֶב|and by the sword|Jer.39.18|n
וּבָבֶל|and Bavel|Jer.34.3|p
וְחָיָה|and he will live|Jer.38.2|a
בִּגְדֵיהֶם|their clothes|Jer.36.24|n
יְרֵחוֹ|Yericho|Jer.39.5|p
בָּנֵינוּ|our sons|Jer.35.8|n
וּבִבְנֵי|and among the people of|Jer.40.11|n
תַּעֲשֵׂה|you do|Jer.40.16|a
אֵלְכָה|let me go|Jer.40.15|o
וַתָּשֻׁבוּ|and you turned back|Jer.34.15|a
וְהַעֲלִיתָ|and you will bring up|Jer.38.10|a
שִׁלְּחוּ|they had let go|Jer.34.11|a
תְּשַׁלְּחוּ|you will let go|Jer.34.14|a
וַיְשַׁלְּחֵהוּ|and he let him go|Jer.40.5|a
קָחֶנּוּ|take him|Jer.39.12|a
יֵדָע|he will know|Jer.40.15|a
הָעֲבָדִים|the slaves|Jer.34.11|n
תְּמִיתֵנִי|will you put to death me|Jer.38.15|a
נְמִיתֶךָ|we will put to death you|Jer.38.25|a
וַיִּקְרָאֶהָ|and he read it aloud|Jer.36.21|a
תִּפֹּל|it will fall|Jer.36.7|a
וּפִיהוּ|and his mouth|Jer.34.3|n
צִוָּנוּ|he commanded us|Jer.35.8|a
כְּרֹת|made|Jer.34.8|o
עֲבָד|to work|Jer.34.9|o
תִּחְיוּ|you may live|Jer.35.7|a
וְחֵיל|and the army of|Jer.34.7|n
שְׁתוֹת|to drink|Jer.35.8|o
בֶּחָצֵר|in the court|Jer.36.10|n
חֲטָאתֶם|you sinned|Jer.40.3|a
וַיִּשְׁאָלֵהוּ|and he asked him|Jer.37.17|a
וּשְׂרָפֻהָ|and they will burn it|Jer.34.22|a
שְׂרֹף|to burn|Jer.36.25|o
תִּשְׂרֹף|it will burn|Jer.38.23|a
וְיִיטַב|so it may go well|Jer.38.20|o
וּבֶאֱדוֹם|and in Edom|Jer.40.11|p
תִּתָּפֵשׂ|you will be captured|Jer.34.3|a
וְכֶרֶם|and a vineyard|Jer.35.7|n
רַע|displeasing|Jer.40.4|a
וְהִשְׁבִּית|and he will cause to cease|Jer.36.29|a
הָאוֹצָר|the storehouse|Jer.38.11|n
בְּלִשְׁכַּת|in the room of|Jer.36.10|n
הַשְּׁפָחוֹת|the female slaves|Jer.34.11|n
הָעֵגֶל|the calf|Jer.34.18|n
תְּחִנָּתִי|my supplication|Jer.37.20|n
וְנָבוֹא|so we may go|Jer.35.11|o
וּבַיִת|and a house|Jer.35.7|n
וְהִכּוּ|and they struck|Jer.37.15|a
אָחִיהוּ|his brother|Jer.34.9|n
שְׁתוּ|drink|Jer.35.5|a
וְהִצַּלְתִּיךָ|and I will deliver you|Jer.39.17|a
הִטִּיתֶם|you inclined|Jer.35.15|a
בַּלָּיְלָה|in the night|Jer.36.30|n
וּבְאָזְנֵי|and in the ears of|Jer.36.21|n
וּשְׂרָפוּהָ|and they will burn it|Jer.38.18|a
וְצִדְקִיָּהוּ|and Tzidkiyahu|Jer.36.12|p
וְהֵיטִיבוּ|and make good|Jer.35.15|a
וַיִּשְׁחַט|and he slaughtered|Jer.39.6|a
שָׁחַט|he slaughtered|Jer.39.6|a
וְסָלַחְתִּי|and I will forgive|Jer.36.3|a
הַתְּשִׁעִי|ninth|Jer.36.9|o
הַתְּשִׁעִית|ninth|Jer.39.1|o`,
`נָא|please|Jer.42.2|o
וַיֹּאמְרוּ|and they said|Jer.41.8|a
בַּת|the daughter of|Jer.46.11|n
שִׁמְעוּ|hear|Jer.42.15|a
בַּחֶרֶב|by the sword|Jer.42.17|n
שְׁאֵרִית|the remnant of|Jer.43.5|n
בַּשָּׁנָה|in the year|Jer.45.1|n
טַבָּחִים|bodyguards|Jer.41.10|n
וּבְיַד|and in the hand of|Jer.44.30|n
פָּנַי|my face|Jer.44.11|n
כָּלָה|complete destruction|Jer.46.28|n
בַּמָּקוֹם|in the place|Jer.42.22|n
אֱמֶת|truth|Jer.42.5|n
בָּתֵּי|the houses of|Jer.43.13|n
מִקּוֹל|from the sound of|Jer.47.3|n
עֲלוּ|go up|Jer.46.9|a
הַחֲיָלִים|the armies|Jer.41.11|n
רָעָתָם|their wickedness|Jer.44.3|n
הִטּוּ|they inclined|Jer.44.5|a
וּלְכֹל|and to all|Jer.42.21|n
הָאוֹת|the sign|Jer.44.29|n
בְּקִרְבָּהּ|in its midst|Jer.46.21|n
בָּנִיתִי|I have built|Jer.45.4|a
לְקַטֵּר|to make smoke|Jer.44.3|o
הַבּוֹר|the cistern|Jer.41.7|n
מִזֶּרַע|one of the offspring of|Jer.41.1|n
וּבְחֻצוֹת|and in the streets of|Jer.44.6|n
נְסָכִים|drink offerings|Jer.44.17|n
לְהַכְרִית|to cut off|Jer.44.7|o
זַרְעֲךָ|your offspring|Jer.46.27|n
לְהָבִיא|to bring|Jer.41.5|o
וַעֲשָׂרָה|and ten|Jer.41.1|n
קָרְחָה|baldness|Jer.47.5|n
רָעוֹת|the wicked deeds of|Jer.44.9|n
נָסוּ|they will flee|Jer.46.5|a
מִקָּטֹן|from small|Jer.42.1|o
וְהִצַּתִּי|and I will kindle|Jer.43.12|a
וּלְחֶרְפָּה|and a reproach|Jer.42.18|n
לִמְלֶכֶת|to the queen of|Jer.44.17|n
וַתִּהְיֶינָה|and they became|Jer.44.6|a
שָׂנֵאתִי|I hate|Jer.44.4|a
לָמָה|why?|Jer.44.7|o
וְהַסֵּךְ|and to pour out|Jer.44.18|o
עָשִׂינוּ|we have done|Jer.44.17|a
וְעַם|and the people of|Jer.44.21|n
נִשְׁמָע|we will listen|Jer.42.6|a
תָּמוּתוּ|you will die|Jer.42.22|a
פָּקַדְתִּי|I visited|Jer.44.13|a
בְּחַיִל|with an army|Jer.46.22|n
יַחְדָּיו|together|Jer.46.12|o
לַשָּׁוְא|for vanity|Jer.46.11|n
נְשֵׁיהֶם|their wives|Jer.44.15|n
יַעֲקוֹב|Yaakov|Jer.46.27|p
תֵּחַת|you be dismayed|Jer.46.27|a
לְהַכְעִסֵנִי|to provoke to anger me|Jer.44.3|o
וּבַדֶּבֶר|and by pestilence|Jer.42.22|n
הָרְבִיעִית|fourth|Jer.46.2|o
מְלָכֶיהָ|its kings|Jer.46.25|n
גּוֹיֵי|the nations of|Jer.44.8|n
אֵידָם|their disaster|Jer.46.21|n
לְאָלָה|an curse|Jer.42.18|n
וּבְאֶרֶץ|and in the land of|Jer.44.1|n
לְאֶרֶץ|to the land of|Jer.44.28|n
וְהַשְׁמִיעוּ|and make a proclamation|Jer.46.14|a
נִרְאֶה|we will see|Jer.42.14|a
אַדְמַתְכֶם|your land|Jer.42.12|n
הַגִּבּוֹרִים|the warriors|Jer.46.9|n
הֹבִישָׁה|it will be put to shame|Jer.46.24|a
וְזָעֲקוּ|and they will cry out|Jer.47.2|a
יִיטַב|it may go well|Jer.42.6|a
תְּעָלָה|healing|Jer.46.11|n
שֹׁקֵד|watching|Jer.44.27|o
וַחֲמָתִי|and my rage|Jer.42.18|n
בְּפֶתַח|at the entrance of|Jer.43.9|n
מְקַטְּרִים|making smoke|Jer.44.19|o
אֶתּוֹשׁ|I will pluck up|Jer.42.10|a
פִּגְרֵי|the corpses of|Jer.41.9|n
זָקָן|beard|Jer.41.5|n
נָבוֹא|we will go|Jer.42.14|a
נֵשֵׁב|we will remain|Jer.42.13|a
וְלָשׁוּב|and to return|Jer.44.14|o
וּמֵהֶם|and from them|Jer.44.28|o
שְׁלַחְתֶּם|you sent|Jer.42.9|a
אַחֲרֵיכֶם|behind you|Jer.42.16|o
וְיַגֶּד|so he may declare|Jer.42.3|a
הָעֹמְדוֹת|who were standing by|Jer.44.15|o
קַטֵּר|to make smoke|Jer.44.5|o
קִטַּרְתֶּם|you made smoke|Jer.44.21|a
מִתְפַּלֵּל|about to pray|Jer.42.4|o
וְתַמּוּ|and they will meet their end|Jer.44.12|a
עִרְכוּ|set in order|Jer.46.3|a
וְנִצְּתָה|and it will be made desolate|Jer.46.19|a
תִּשְׁקֹטִי|you will be inactive|Jer.47.6|a
לְעֵד|a witness of|Jer.42.5|n
וּפָלִיט|and an escapee|Jer.42.17|n
הַגְּבָרִים|the men|Jer.43.6|n
הִתְיַצֵּב|take your stand|Jer.46.14|a
וּלְהַסֵּךְ|and to pour out|Jer.44.19|o
לָבֹא|to go|Jer.42.15|o
בְּבָתֵּי|in the houses of|Jer.43.12|n
יְשֻׁבוּן|they will return|Jer.44.28|a
שֹׁלְחִים|sending|Jer.42.6|o
וַאֲבוֹתֵיכֶם|and your ancestors|Jer.44.21|n
קוֹלָהּ|its sound|Jer.46.22|n
תִּפָּל|may it fall|Jer.42.2|a
בְּפִיכֶם|with your mouth|Jer.44.25|n
וּלְהַכְרִית|and to cut off|Jer.44.11|o
מִדָּמָם|from their blood|Jer.46.10|n
וְאַפִּי|and my anger|Jer.44.6|n
בְּתוֹרָתִי|in my law|Jer.44.10|n
וְהָכֵן|and prepare|Jer.46.14|a
וַתִּבְעַר|and it burned|Jer.44.6|a
תִּשְׁכֹּן|it will settle|Jer.46.26|a
לְצֹר|to Tzor|Jer.47.4|p
נִדְּחוּ|they had been driven away|Jer.43.5|a
יִתַּמּוּ|they will meet their end|Jer.44.12|a
נָטַעְתִּי|I have planted|Jer.45.4|a
אֶהֱרֹס|I will tear down|Jer.42.10|a
מִגִּבְעוֹן|from Givon|Jer.41.16|p
וְשָׁקַט|and he will be undisturbed|Jer.46.27|a
לַשְּׁבִי|for captivity|Jer.43.11|n
לַשֶּׁבִי|to captivity|Jer.43.11|n
וּמְלוֹאָהּ|and what fills it|Jer.47.2|n
נְקָמָה|vengeance|Jer.46.10|n
וְיִסַּרְתִּיךָ|and I will discipline you|Jer.46.28|a
וְצִנָּה|and body shield|Jer.46.3|n
כַּנָּחָשׁ|like snake|Jer.46.22|n`,
`הָאֵלֶּה|these|Jer.49.36|o
דֶּרֶךְ|the way of|Jer.52.7|n
עַמִּי|my people|Jer.50.6|n
בְּאֶרֶץ|in the land of|Jer.50.25|n
מָלַךְ|he reigned|Jer.52.1|a
הָרָעָה|the calamity|Jer.51.60|n
אֲנָשִׁים|men|Jer.52.25|n
עָלַיִךְ|on you|Jer.49.5|o
שַׂר|the commander of|Jer.52.25|n
נַפְשׁוֹ|his life|Jer.51.6|n
אוֹתוֹ|him|Jer.52.31|o
שֶׁבַע|seven|Jer.52.28|o
שָׁלֹשׁ|three|Jer.52.30|o
בְּתוֹכָהּ|in midst of it|Jer.50.37|n
בָּבֶלָה|to Bavel|Jer.52.11|p
מִקְצֵה|from the end of|Jer.51.16|n
לָקַח|he took|Jer.52.25|a
הַשֵּׁנִי|second|Jer.52.22|o
וְשִׁלַּחְתִּי|and I will send|Jer.48.12|a
הָעַמּוּדִים|the pillars|Jer.52.20|n
קֶדֶם|east|Jer.49.28|n
כֻּלֹּה|all of it|Jer.48.31|n
אָשִׁיב|I will turn back|Jer.49.6|a
וַחֲמִשָּׁה|and five|Jer.52.30|o
מָלְאָה|it is full|Jer.51.5|a
הַמְּכֹנוֹת|the stands|Jer.52.17|n
מִדֵּי|as often as|Jer.48.27|n
שֻׁדַּד|it has been devastated|Jer.48.20|a
הַגִּידוּ|declare|Jer.48.20|a
בָּחוּר|chosen|Jer.49.19|o
כִּסְאִי|my throne|Jer.49.38|n
חַרְבּוֹ|his sword|Jer.48.10|n
מְרוֹם|the height of|Jer.49.16|n
וְנִפַּצְתִּי|and I smash|Jer.51.20|a
מַמְלָכוֹת|kingdoms|Jer.51.20|n
יָגוּר|he will sojourn|Jer.49.18|a
לְמוֹאָב|for Moav|Jer.48.36|p
וָדוֹר|and a generation|Jer.50.39|n
הָהֵמָּה|those|Jer.50.4|o
וְנָפְלוּ|and they will fall|Jer.51.4|a
וְנָפַל|and it will fall|Jer.50.32|a
חָטְאוּ|they have sinned|Jer.50.7|a
עָרֶיהָ|its cities|Jer.49.13|n
וִירוּשָׁלִַם|and Yerushalayim|Jer.51.50|p
וְהַאֲבַדְתִּי|and I will destroy|Jer.49.38|a
בֶּעָשׂוֹר|on the ten|Jer.52.4|n
אֲנָחְנוּ|we|Jer.48.14|o
עָשְׂתָה|it has done|Jer.50.15|a
גְּמוּל|recompense|Jer.51.6|n
הֵידָד|shouting|Jer.48.33|n
אַרְצָהּ|its land|Jer.50.3|n
יְשַׁלֵּם|he will repay|Jer.51.56|a
חוֹמַת|the wall of|Jer.51.44|n
קֶרֶן|the horn of|Jer.48.25|n
לָנוּס|to flee|Jer.49.24|o
נִקְמַת|the vengeance of|Jer.50.15|n
מַעֲלֶה|offers up|Jer.48.35|o
לְבָבֶל|to Bavel|Jer.51.2|p
פָּתַח|he has opened|Jer.50.25|a
מֵחֶרֶב|from sword|Jer.51.50|n
נָגַע|it has reached|Jer.51.9|a
וּמְלָכִים|and kings|Jer.50.41|n
וָאָרֶץ|and earth|Jer.51.48|n
סְדֹם|Sedom|Jer.49.18|p
מִשְׁפָּטִים|judgments|Jer.52.9|n
בְּעָרָיו|in its cities|Jer.49.1|n
לְנָשִׁים|women|Jer.50.37|n
נֻסוּ|flee|Jer.48.6|a
חָשַׁב|he has purposed|Jer.49.20|a
אֵיתָן|an ever-flowing|Jer.49.19|o
וְיָבֹא|so he may come|Jer.48.8|o
רוּחוֹת|winds|Jer.49.36|n
כֶּלִי|vessel|Jer.48.11|n
הֹבִישׁוּ|they will be put to shame|Jer.50.2|a
אֵיכָה|how|Jer.48.17|o
יְשָׁרְתוּ|they served|Jer.52.18|a
וַחֲבָלִים|and pains|Jer.49.24|n
הִשְׁבַּתִּי|I have made to cease|Jer.48.33|a
בָּהֵן|in them|Jer.48.9|o
שֹׁבֵיהֶם|their captors|Jer.50.33|o
שְׁאוֹן|the uproar of|Jer.51.55|n
וּלְאֻמִּים|and peoples|Jer.51.58|n
מִתּוֹכָהּ|from midst of it|Jer.51.45|n
כְּגִבּוֹר|like a warrior|Jer.50.9|n
מַשְׁחִית|a destroyer|Jer.51.1|o
הָכִינוּ|prepare|Jer.51.12|a
גַּלָּיו|its waves|Jer.51.42|n
מָגוֹר|terror|Jer.49.29|n
יוּכָל|it will be able|Jer.49.10|a
חַתָּה|it has been shattered|Jer.48.20|a
נֻדוּ|take flight|Jer.49.30|a
לַטָּבַח|to the slaughter|Jer.48.15|n
רִיק|emptiness|Jer.51.34|n
תֵּלֶךְ|it will go|Jer.48.2|a
צֵאוּ|go forth|Jer.50.8|a
וְאֵינֶנּוּ|and there not it|Jer.49.10|n
תַּעֲמֹדוּ|you stand still|Jer.51.50|a
שֹׁמְרִים|watchmen|Jer.51.12|o
כִּכְלִי|like a vessel|Jer.48.38|n
שָׁתוּ|they have drunk|Jer.51.7|a
אִמְּכֶם|your mother|Jer.50.12|n
יִפְנוּ|they will turn|Jer.50.16|a
שִׁמְמוֹת|the desolations of|Jer.51.62|n
נְשִׂאִים|clouds|Jer.51.16|n
וְנִשְׁמַד|and it will be destroyed|Jer.48.8|a
בְּחָכְמָתוֹ|by his wisdom|Jer.51.15|n
מְלֶאכֶת|the work of|Jer.48.10|n
וָשֶׁבֶר|and destruction|Jer.48.3|n
נִסְכּוֹ|his molten image|Jer.51.17|n
פְּסִילֵי|the images of|Jer.51.47|n
וְלֶהָבָה|and a flame|Jer.48.45|n
הָרִמֹּנִים|the pomegranates|Jer.52.23|n
וְיָשְׁנוּ|and they will sleep|Jer.51.39|a
רְמִיָּה|slackness|Jer.48.10|n
וְגוֹי|and a nation|Jer.50.41|n
מִדָּם|from blood|Jer.48.10|n
מֵאַרְבַּע|from four|Jer.49.36|o
שֻׁדְּדָה|it has been devastated|Jer.49.3|a
עָרוּךְ|arranged|Jer.50.42|o
הַסִּירוֹת|the pots|Jer.52.19|n
זַעְמוֹ|his indignation|Jer.50.25|n
וַיִּמְרֹד|and he rebelled|Jer.52.3|a
מִשְׁקָל|weight|Jer.52.20|n
לִטְבוֹחַ|to slaughter|Jer.51.40|o
וָגִיל|and rejoicing|Jer.48.33|n
מֵעָלֶיהָ|from on it|Jer.49.19|o
יָדָהּ|its hand|Jer.50.15|n
יָשָׁב|has it dwelt?|Jer.49.1|a
כְּמַיִם|like waters|Jer.51.55|n
יֵרְדוּ|let them go down|Jer.50.27|a
וְשֵׁבֶט|and the tribe of|Jer.51.19|n
עָזְבָה|leave|Jer.49.11|a
אַשְׁאִיר|I will leave as a remnant|Jer.50.20|a
גִּבּוֹרֶיהָ|its warriors|Jer.50.36|n
מִכָּבוֹד|from honor|Jer.48.18|n
וּמַלְּטוּ|and save|Jer.51.6|a
עֲבָרָיו|its sides|Jer.49.32|n
יַשִּׁים|he will devastate|Jer.49.20|a
וְשָׁדְדוּ|and devastate|Jer.49.28|a
וְחָשַׁב|and he has purposed|Jer.49.30|a
וְיָבֵשׁוּ|and they will dry up|Jer.50.38|a
מִגְּאוֹן|from the thicket of|Jer.49.19|n
וַעֲרָבָה|and a desert plain|Jer.50.12|n
בַּחוּרֶיהָ|its young men|Jer.49.26|n
תַּחְמְלוּ|you spare|Jer.50.14|a
וְזֵרִתִים|and I will scatter them|Jer.49.32|a
נֶהֶרְסוּ|they will be torn down|Jer.50.15|a
הִצִּיתוּ|they will be set on fire|Jer.51.30|a
וּמַחְשְׁבוֹתָיו|and his purposes|Jer.49.20|n
רָפְתָה|it will be disheartened|Jer.49.24|a
וְרָפוּ|and they hung limp|Jer.50.43|a
תְּהִלַּת|the praise of|Jer.48.2|n
בִּרְחֹבֹתֶיהָ|in its open places|Jer.49.26|n
יִדַּמּוּ|they will be silenced|Jer.49.26|a
פְּלֵטָה|escape|Jer.50.29|n
בִּצְעֵךְ|your cutting off|Jer.51.13|o
פַּחוֹתֶיהָ|its governors|Jer.51.28|n
וְרִמּוֹנִים|and pomegranates|Jer.52.22|n
עֲצַבֶּיהָ|its images|Jer.50.2|n
יָקִיצוּ|they will awake|Jer.51.39|a
אֵיד|the disaster of|Jer.48.16|n
צְעִירֵי|young of|Jer.49.20|o
בְּרִיחַ|a bar|Jer.49.31|n
מֵעָם|from a people|Jer.48.42|n
כְּאֵלֶּה|like these|Jer.51.19|o
בְּנַפְשׁוֹ|by his self|Jer.51.14|n
וּשְׁעָרֶיהָ|and its gates|Jer.51.58|n
הֶחֱזִיקוּ|they have kept hold|Jer.50.33|a
יִלָּכֵד|he will be caught|Jer.48.44|a
צִדְקֹתֵינוּ|our righteousness|Jer.51.10|n
שָׁבַרְתִּי|I will break|Jer.48.38|a
שֹׁבֵר|about to break|Jer.49.35|o
בְּחוּצוֹתֶיהָ|in its streets|Jer.51.4|n
מֵכִין|established|Jer.51.15|o
נִבְעַר|he is stupid|Jer.51.17|a
שֹׁדְדִים|destroyers|Jer.51.53|o
נָגָעוּ|they reached|Jer.48.32|a
בְּכֹחוֹ|by his power|Jer.51.15|n
וּגְאוֹנוֹ|and its pride|Jer.48.29|n
מֵאֹצְרֹתָיו|from his storehouses|Jer.51.16|n
לְחָרְבוֹת|the ruins of|Jer.49.13|n
וַחֲכָמֶיהָ|and its wise|Jer.51.57|o
תִּפְאָרָה|splendor|Jer.48.17|n
בַּחוּרָיו|its young men|Jer.48.15|n
הֵילִילִי|wail|Jer.49.3|a
וְחָמָס|and violence|Jer.51.46|n
חִצָּיו|its arrows|Jer.50.9|n
נְוֵהֶם|their pastureland|Jer.49.20|n
וּבִרְחֹבֹתֶיהָ|and in its open places|Jer.48.38|n
לַמָּטָר|for the rain|Jer.51.16|n
פְּסִילֶיהָ|its images|Jer.51.52|n
קֵיצֵךְ|your summer fruit|Jer.48.32|n
מִשְׁתֵּיהֶם|their feast|Jer.51.39|n
וָפָח|and snare|Jer.48.43|n
בַּפָּח|in snare|Jer.48.44|n
וָפַחַת|and pit|Jer.48.43|n`,
`אֶחָד|one|Ezk.1.15|o
אָדָם|humankind|Ezk.2.1|n
לָכֵן|therefore|Ezk.5.7|o
יָדִי|my hand|Ezk.6.14|n
מֵהֶם|from them|Ezk.2.6|o
יָמוּת|he will die|Ezk.3.18|a
אַרְבַּע|four|Ezk.1.5|o
לְפָנַי|before me|Ezk.2.10|n
רָשָׁע|wicked|Ezk.3.18|n
חֲמָתִי|my rage|Ezk.5.13|n
עֲוֹן|the iniquity of|Ezk.4.4|n
יֵלֵכוּ|they moved|Ezk.1.9|a
שִׂים|set|Ezk.6.2|a
נָבִיא|a prophet|Ezk.2.5|n
לָחֶם|bread|Ezk.5.16|n
אָבִיא|I will bring|Ezk.5.17|a
רָעָב|famine|Ezk.5.17|n
מִדַּרְכּוֹ|from his way|Ezk.3.18|n
חָלָל|slain|Ezk.6.7|o
יָד|a hand|Ezk.2.9|n
וּפְנֵי|and the face of|Ezk.1.10|n
מִסְפַּר|the number of|Ezk.4.4|n
הַגּוֹלָה|the exile|Ezk.1.1|n
לַגּוֹיִם|to the nations|Ezk.5.15|n
וְעוֹד|and still|Ezk.7.13|o
כַּנְפֵיהֶם|their wings|Ezk.1.8|n
בָּאֲרָצוֹת|among the lands|Ezk.6.8|n
תִּשְׁתֶּה|you will drink|Ezk.4.11|a
גִּלּוּלֵיהֶם|their idols|Ezk.6.5|n
מַר|bitter|Ezk.3.14|o
כְּקוֹל|like the sound of|Ezk.1.24|n
הַחַיּוֹת|the living creatures|Ezk.1.13|n
הַחַיָּה|the living creature|Ezk.1.20|n
אָח|alas|Ezk.6.11|o
טָמֵא|impure|Ezk.4.13|o
יִסַּבּוּ|they turned|Ezk.1.9|a
בְּחֻקּוֹתַי|in my statutes|Ezk.5.7|n
עָוֶל|injustice|Ezk.3.20|n
לְאַרְבַּעְתָּם|to four of them|Ezk.1.8|o
דָּיֵק|a siege-wall|Ezk.4.2|n
רַגְלֵיהֶם|their feet|Ezk.1.7|n
רַעַשׁ|rumbling|Ezk.3.12|n
קֵץ|an end|Ezk.7.2|n
וְזֵרִיתִי|and I will disperse|Ezk.5.10|a
בַּמָּצוֹר|in state of siege|Ezk.4.3|n
אֲרָצוֹת|lands|Ezk.5.5|n
וָאֶפֹּל|and I fell|Ezk.1.28|a
רַגְלָי|my feet|Ezk.2.2|n
כַּנְפֵי|the wings of|Ezk.3.13|n
תֹּאכֲלֶנּוּ|you will eat it|Ezk.4.9|a
לְאַרְבַּעְתָּן|to four of them|Ezk.1.10|o
הַבִּקְעָה|the plain|Ezk.3.22|n
תִּהְיֶיןָ|they will be|Ezk.7.4|a
בַּעֲשׂוֹתִי|when I bring about|Ezk.5.15|o
הֲלַכְתֶּם|you have walked|Ezk.5.7|a
וּבְשׁוּב|and when turns away|Ezk.3.20|o
יַעֲמֹדוּ|they stood still|Ezk.1.21|a
בִּכְלִי|in a vessel|Ezk.4.9|n
וְהָאוֹפַנִּים|and the wheels|Ezk.1.20|n
לָהֵנָּה|to them|Ezk.1.5|o
שֶׁקֶל|shekel|Ezk.4.10|n
עֵגֶל|a calf|Ezk.1.7|n
בְּלֶכְתָּן|when they moved|Ezk.1.9|o
וָאֵשֵׁב|and I sat|Ezk.3.15|a
יִנָּשְׂאוּ|they were lifted up|Ezk.1.19|a
סְבִיבוֹתָיִךְ|around you|Ezk.5.12|n
וְנִשְׁבְּרוּ|and they will be shattered|Ezk.6.4|a
מְכַסּוֹת|covering|Ezk.1.11|o
מַרְאֵה|the appearance of|Ezk.1.16|n
אֲחוֹתָהּ|its sister|Ezk.1.9|n
יֶחְדָּלוּ|they will refrain|Ezk.2.5|a
צִדְּךָ|your side|Ezk.4.4|n
הִזְהַרְתּוֹ|you have warned him|Ezk.3.18|a
עֲבוֹתִים|ropes|Ezk.3.25|n
עִמְקֵי|deep of|Ezk.3.5|o
וְשִׂים|and set|Ezk.4.2|a
מֵעֵת|from time|Ezk.4.10|n
וְכִלֵּיתִי|and I will complete|Ezk.6.12|a
חַלְלֵיכֶם|your slain|Ezk.6.4|o
וְלַגֵּאָיוֹת|and to the valleys|Ezk.6.3|n
בַּדֶּבֶר|by pestilence|Ezk.5.12|n
אוֹפַן|a wheel|Ezk.1.15|n
הָאוֹפָן|the wheel|Ezk.1.16|n
שִׁשִּׁית|sixth of|Ezk.4.11|o
לְגָלוּת|of the exile of|Ezk.1.2|n
סַפִּיר|sapphire|Ezk.1.26|n
וָאָבוֹא|and I came|Ezk.3.15|a
שׁוֹלֵחַ|sending|Ezk.2.3|o
שְׁלַחְתִּיךָ|I had sent you|Ezk.3.6|a
וּמִדַּרְכּוֹ|and from his way|Ezk.3.19|n
כִּדְרָכָיִךְ|according to your ways|Ezk.7.3|n
לַשָּׁנָה|for the year|Ezk.4.6|n
וּמִתּוֹכָהּ|and from middle of it|Ezk.1.4|n
וַתַּעֲמִדֵנִי|and it made stand me up|Ezk.2.2|a
סְבִיבוֹתֶיהָ|around it|Ezk.5.2|n
הָעֵת|the time|Ezk.7.7|n
כִּמְלֹאת|when are completed|Ezk.5.2|o
וּשְׁפַטְתִּיךְ|and I will judge you|Ezk.7.3|a
שְׁכַב|lie down|Ezk.4.4|a
וּמַעֲשֵׂיהֶם|and their construction|Ezk.1.16|n
כְּכַף|like the sole of|Ezk.1.7|n
יַשְׁלִיכוּ|they will throw|Ezk.7.19|a
כַּנְפֵיהֶן|their wings|Ezk.1.24|n
הָרְשָׁעָה|wicked|Ezk.3.18|n
וְנָשִׂיא|and prince|Ezk.7.27|n
בָּאוֹפַנִּים|in the wheels|Ezk.1.20|n
הֶחָמָס|violence|Ezk.7.11|n
חֲזָקִים|hard|Ezk.3.8|o
יִתְאַבָּל|he mourn|Ezk.7.12|a
וְצַרְתָּ|and you will lay siege|Ezk.4.3|a
תְּרַפֶּינָה|they let drop|Ezk.1.24|a
בֶּעָנָן|in the cloud|Ezk.1.28|n
וּצְבִי|and the beauty of|Ezk.7.20|n
וְכִבְדֵי|and heavy of|Ezk.3.5|o
וְנִגְדְּעוּ|and they will be cut down|Ezk.6.6|a
הֵקִיץ|it has awakened|Ezk.7.6|a
וּבְלֶכֶת|and when moved|Ezk.1.19|o
וַתִּשָּׂאֵנִי|and it lifted me up|Ezk.3.12|a
וְחַיָּה|and animal|Ezk.5.17|n
רַגְלֶיךָ|your feet|Ezk.2.1|n
תִּשְׁכַּב|you will lie|Ezk.4.4|a
וְחִלְּלוּ|and they will profane|Ezk.7.22|a
כַּנְפוֹת|the corners of|Ezk.7.2|n
מַרְאֵיהֶם|their appearance|Ezk.1.13|n
וּמַרְאֵיהֶם|and their appearance|Ezk.1.16|n
וְחֻקּוֹתַי|and my statutes|Ezk.5.6|n
אֶצְלָם|beside them|Ezk.1.19|n
וָדֶבֶר|and pestilence|Ezk.7.15|n
תִּרְפֶּינָה|they will drop|Ezk.7.17|a
לְהַזְהִיר|to warn|Ezk.3.18|o
מֵרִשְׁעוֹ|from his wickedness|Ezk.3.19|n
עַזִּים|mighty|Ezk.7.24|o`,
`לָהֶם|to them|Ezk.10.13|o
בָּהּ|in it|Ezk.12.19|o
בְּיוֹם|on day|Ezk.13.5|n
יְרוּשָׁלִָם|Yerushalayim|Ezk.9.4|p
בְּיִשְׂרָאֵל|in Yisrael|Ezk.12.23|p
עָשִׂיתִי|I have done|Ezk.9.11|a
אֲלֵיכֶם|to you|Ezk.13.12|o
שְׁמָמָה|a desolation|Ezk.12.20|n
אֱמֹר|say|Ezk.11.5|a
עַמְּךָ|your people|Ezk.13.17|n
כְּבוֹד|the glory of|Ezk.8.4|n
אֵצֶל|beside|Ezk.9.2|n
אֹמְרִים|saying|Ezk.8.12|o
לְעֵינֵיהֶם|to their eyes|Ezk.12.3|n
מִזְבַּח|the altar of|Ezk.9.2|n
אַחֵר|another|Ezk.12.3|o
כְּמַרְאֵה|like the appearance of|Ezk.8.2|n
נְהַר|the river of|Ezk.10.22|n
אַרְיֵה|a lion|Ezk.10.14|n
דְּמוּת|the likeness of|Ezk.10.1|n
יִשְׁתּוּ|they will drink|Ezk.12.19|a
יֵעָשֶׂה|it will be done|Ezk.12.11|a
אֹתָנוּ|us|Ezk.8.12|o
הַנָּשִׂיא|the prince|Ezk.12.10|n
נָשָׂאתִי|I lifted up|Ezk.12.7|a
וְחֶרֶב|and a sword|Ezk.11.8|n
וְהָעִיר|and the city|Ezk.9.9|n
הַבָּשָׂר|the meat|Ezk.11.3|n
וְהִנָּבֵא|and prophesy|Ezk.13.17|a
הַבַּדִּים|the linen|Ezk.9.3|n
שְׁפָטִים|judgments|Ezk.11.9|n
נִבָּא|prophesying|Ezk.12.27|o
כְּעֵין|like the appearance of|Ezk.8.2|n
בַּעֲצֵי|among the trees of|Ezk.15.2|n
הָאֹמְרִים|who say|Ezk.11.3|o
בַּחֹשֶׁךְ|in the darkness|Ezk.8.12|n
בְּלֶכְתָּם|when they moved|Ezk.10.11|o
וְנָשְׂאוּ|and they will bear|Ezk.14.10|a
וּדְמוּת|and the likeness of|Ezk.10.21|n
בַּחֲמִשָּׁה|on five|Ezk.8.1|o
וּכְבוֹד|and the glory of|Ezk.9.3|n
וְנָשִׁים|and women|Ezk.9.6|n
וְנָפְלָה|and it will fall|Ezk.13.14|a
הַיַּעַר|the forest|Ezk.15.6|n
נְפָשׁוֹת|persons|Ezk.13.18|n
יַצִּילוּ|they will deliver|Ezk.14.16|a
וַתִּמָּלֵא|and it has been filled|Ezk.9.9|a
בְּחֵמָה|in rage|Ezk.8.18|n
קָרְבוּ|they have drawn near|Ezk.9.1|a
גִּלּוּלֵי|the idols of|Ezk.8.10|n
הַמָּשָׁל|the proverb|Ezk.12.22|n
תָּחוֹס|it will look with compassion|Ezk.8.18|a
תָּפֵל|whitewash|Ezk.13.10|n
וְשָׁבַרְתִּי|and I will break|Ezk.14.13|a
וְהֶעָרִים|and the cities|Ezk.12.20|n
בָּעֶרֶב|in the evening|Ezk.12.4|n
מִבֵּינוֹת|from between|Ezk.10.2|o
עָזַב|he has forsaken|Ezk.8.12|a
לְבֻשׁ|clothed of|Ezk.9.11|o
תַּבְנִית|the form of|Ezk.8.3|n
וָאַעַשׂ|and I did|Ezk.12.7|a
לָאֵשׁ|to the fire|Ezk.15.4|n
כַּמַּרְאֶה|like the appearance|Ezk.8.4|n
גִּלּוּלָיו|his idols|Ezk.14.4|n
קוֹמָה|stature|Ezk.13.18|n
וּפְנֵיהֶם|and their faces|Ezk.8.16|n
סְבִיבוֹתֵיכֶם|around you|Ezk.11.12|n
הָאוּלָם|the porch|Ezk.8.16|n
אֲגַפָּיו|his troops|Ezk.12.14|n
שִׁשָּׁה|six|Ezk.9.2|o
פִּשְׁעֵיהֶם|their transgressions|Ezk.14.11|n
רִשְׁתִּי|my net|Ezk.12.13|n
הַנְּפָשׁוֹת|the persons|Ezk.13.20|n
וָאֶזְעַק|and I cried out|Ezk.9.8|a
לִמְלָאכָה|into a product|Ezk.15.3|n
וּמִכְשׁוֹל|and the stumbling block of|Ezk.14.3|n
בָּעֲלָטָה|in the darkness|Ezk.12.6|n
וְהָשִׁיבוּ|and turn away|Ezk.14.6|a
בְּעָמְדָם|when they stood still|Ezk.10.17|o
רוּחֲכֶם|your spirit|Ezk.11.5|n
אֶשְׁפֹּט|I will judge|Ezk.11.11|a
בַּחֲמָתִי|in my rage|Ezk.13.13|n
הַפּוֹנֶה|which faces|Ezk.8.3|o
הַמַּרְאֶה|the vision|Ezk.11.24|n
אָרִיק|I will draw|Ezk.12.14|a
נֹחַ|Noach|Ezk.14.14|p
אֶלְגָּבִישׁ|hail|Ezk.13.11|n
וּפָרַשְׂתִּי|and I will spread|Ezk.12.13|a
וַתָּבֵא|and it brought|Ezk.8.3|a
וְיֵעָשֶׂה|so it may be done|Ezk.12.25|o
בָּאִישׁ|on the person|Ezk.14.8|n
מִיֶּדְכֶן|from your hand|Ezk.13.21|n
יֹשְׁבוֹת|sitting|Ezk.8.14|o
נַעֲלָה|it was taken up|Ezk.9.3|a
וְהוֹצֵאתָ|and you will bring out|Ezk.12.4|a
וְיֵצֵא|so he may go out|Ezk.12.12|o
הַמּוּצָאִים|about to be led out|Ezk.14.22|o
וִידַעְתֶּן|and you will know|Ezk.13.21|a
תֹּאכְלֵם|it will consume them|Ezk.15.7|a
וּבִשְׂאֵת|and when lifted up|Ezk.10.16|o
אַעֲבִיר|I will cause to pass|Ezk.14.15|a
וְיִפֹּל|so it may fall|Ezk.13.11|o
תִּפֹּלְנָה|you will fall|Ezk.13.11|a
לִנְבִיאֵי|to prophets|Ezk.13.2|n
לְשַׁעַר|of the gate of|Ezk.8.5|n
בֵּינוֹת|between|Ezk.10.2|o
כִּכְלֵי|like the baggage of|Ezk.12.4|n
כֵּלַי|my baggage|Ezk.12.7|n
עֲוֹנוֹ|his iniquity|Ezk.14.4|n
כַּעֲוֹן|as the iniquity of|Ezk.14.10|n
הַצָּפוֹנָה|to the north|Ezk.8.14|n
יִנָּצֵלוּ|they will be delivered|Ezk.14.16|a
הַחֲצֵרוֹת|the courts|Ezk.9.7|n
תֶּחֱטָא|it will sin|Ezk.14.13|a
בְּצִדְקָתָם|by their righteousness|Ezk.14.14|n
וַיָּחֵלּוּ|and they began|Ezk.9.6|a
בִּנְהַר|at the river of|Ezk.10.15|n
וַיָּרָם|and it rose|Ezk.10.4|a
נוֹתְרָה|it will be left|Ezk.14.22|a
לַכְּרוּב|the cherub|Ezk.10.2|n
לַכְּרֻבִים|the cherubim|Ezk.10.2|n
לַכְּרוּבִים|the cherubim|Ezk.10.6|n
וְקָרַעְתִּי|and I will tear away|Ezk.13.20|a
בְּמָתְנָיו|at his hips|Ezk.9.2|n
תְּבַקֵּעַ|it will break through|Ezk.13.11|a
אֶחְמֹל|I will show pity|Ezk.8.18|a
חָזוּ|they have seen|Ezk.13.6|a
הַקִּנְאָה|jealousy|Ezk.8.3|n
תִּמָּשֵׁךְ|it will be postponed|Ezk.12.25|a
אֲחֹרֵיהֶם|their backs|Ezk.8.16|n
לְעֻמָּתָם|close by them|Ezk.10.19|n
סְעָרוֹת|tempests|Ezk.13.11|n
וְאוֹתָם|and them|Ezk.10.22|o
וַתְּבִיאֵנִי|and it brought me|Ezk.11.24|a
נְשָׂאַתְנִי|it lifted me up|Ezk.11.24|a
וּלְאֵלֶּה|and to these|Ezk.9.5|o
מִמְּקוֹמְךָ|from your place|Ezk.12.3|n
אֶשְׁפּוֹט|I will judge|Ezk.11.10|a
כְּהִנָּבְאִי|when I prophesied|Ezk.11.13|o
וְהוֹתַרְתִּי|and I will leave over|Ezk.12.16|a
וְהַנָּשִׂיא|and the prince|Ezk.12.12|n
וְנִתְפַּשׂ|and he will be caught|Ezk.12.13|a
מִמַּרְאֵה|from the appearance of|Ezk.8.2|n
וּלְמַעְלָה|and upwards|Ezk.8.2|o
תֶּחֱרַבְנָה|they will be waste|Ezk.12.20|a
אֱזָרֶה|I will disperse|Ezk.12.14|a
בִּמְצוּדָתִי|in my hunting net|Ezk.12.13|n`,
`נְאֻם|the utterance of|Ezk.17.16|n
אַתָּה|you|Ezk.21.12|o
מַיִם|water|Ezk.19.10|n
יַעֲקֹב|Yaakov|Ezk.20.5|p
פַּרְעֹה|Pharaoh|Ezk.17.17|n
וְאַתֶּם|and you|Ezk.20.39|o
בְּעַד|for|Ezk.22.30|o
בָּשָׂר|flesh|Ezk.21.4|n
פָּנִים|face|Ezk.20.35|n
וְהִכְרַתִּי|and I will cut off|Ezk.21.8|a
בַּמִּלְחָמָה|in battle|Ezk.17.17|n
לִשְׁמֹעַ|to listen|Ezk.20.8|o
הַבְּרִית|the covenant|Ezk.20.37|n
דָּם|blood|Ezk.18.10|n
וְאָכְלָה|and it will consume|Ezk.21.3|a
יִחְיֶה|he will live|Ezk.18.9|a
וַיִּכְרֹת|and he made|Ezk.17.13|a
קִינָה|a lamentation|Ezk.19.1|n
מִנֶּגֶב|from south|Ezk.21.3|n
מִשְׁפָּטַי|my judgments|Ezk.18.17|n
וְלָקַחְתִּי|and I will take|Ezk.17.22|a
שָׂא|take up|Ezk.19.1|a
כָּזָב|falsehood|Ezk.21.34|n
מוֹת|the death of|Ezk.18.23|n
וְעֵינָיו|and his eyes|Ezk.18.6|n
חָלָב|milk|Ezk.20.6|n
נְטוּיָה|outstretched|Ezk.20.33|o
לִדְרֹשׁ|to consult|Ezk.20.1|o
הַבָּמָה|the high place|Ezk.20.29|n
עֹז|strength|Ezk.19.11|n
שַׁבְּתוֹתַי|my Shabbatot|Ezk.20.12|n
כְּפִיר|a young lion|Ezk.19.3|n
תֵּלַכְנָה|they will go|Ezk.21.12|a
חֻקּוֹתַי|my statutes|Ezk.18.19|n
מֹשְׁלִים|rulers|Ezk.19.11|o
הֵחֵל|to be profaned|Ezk.20.9|o
יִחְיוּ|they will live|Ezk.20.25|a
בַּעֲוֹן|in the iniquity of|Ezk.18.19|n
דָּלִיּוֹתָיו|its branches|Ezk.17.6|n
גִּלּוּלֵיכֶם|your idols|Ezk.20.31|n
הַמֶּרִי|rebellion|Ezk.17.12|n
שִׁקּוּצֵיהֶם|their detestable things|Ezk.20.30|n
טִמֵּא|he has defiled|Ezk.18.6|a
יְחַיֶּה|he will preserve alive|Ezk.18.27|a
לְאוֹת|a sign|Ezk.20.12|n
וְהוֹצֵאתִי|and I will bring out|Ezk.20.34|a
גָּבֹהַ|high|Ezk.17.22|o
וְאֹתִי|and me|Ezk.22.12|o
וּמְלֹאָהּ|and what fills it|Ezk.19.7|n
הַבֵּן|the child|Ezk.18.4|n
אָכָל|he has eaten|Ezk.18.6|a
שְׁפָךְ|to shed|Ezk.22.6|o
אִדָּרֵשׁ|I will let myself be consulted|Ezk.20.3|a
מָעַל|he has acted unfaithfully|Ezk.17.20|a
כּוּר|a furnace|Ezk.22.18|n
וְתַרְבִּית|and interest|Ezk.18.8|n
נְשִׂיא|the prince of|Ezk.21.30|n
תֵּימָנָה|south -ward|Ezk.21.2|n
וְנִשְׁפַּטְתִּי|and I will enter into judgment|Ezk.17.20|a
תִּזָּכַרְנָה|they will be remembered|Ezk.18.24|a
וְנִקְדַּשְׁתִּי|and I will show myself holy|Ezk.20.41|a
הָאָב|the parent|Ezk.18.4|n
וָחָי|and will he live?|Ezk.18.13|a
וָחַי|and he will live|Ezk.20.11|a
לְכַלּוֹת|to complete|Ezk.20.8|o
בָּגֶד|clothing|Ezk.18.7|n
כַּפִּי|my palm|Ezk.21.22|n
חִלֵּלוּ|they had profaned|Ezk.20.16|a
לְגֶפֶן|a vine|Ezk.17.6|n
וַיַּמְרוּ|and they rebelled|Ezk.20.8|a
מְרוּטָה|polished|Ezk.21.14|o
הוּחַדָּה|it has been sharpened|Ezk.21.14|a
עַוָּה|a ruin|Ezk.21.32|n
קָדָשַׁי|my holy things|Ezk.22.8|n
כִּסָּה|he has covered|Ezk.18.16|a
זָעַם|indignation|Ezk.22.24|n
צִפּוֹר|bird|Ezk.17.23|n
בָּצַע|unjust gain|Ezk.22.27|n
וְנִהְיָתָה|and it will happen|Ezk.21.12|a
עָשִׂית|you have made|Ezk.22.4|a
וַיִּתְּנֻהוּ|and they put it|Ezk.19.9|a
וּנְתַתִּיךְ|and I will give you|Ezk.21.36|a
הוֹדַעְתִּי|I made known to|Ezk.20.11|a
מֵאַחַד|any one|Ezk.18.10|o
רָעוֹתֵיכֶם|your wicked deeds|Ezk.20.43|n
שָׂמוֹ|it placed it|Ezk.17.4|a
שָׂמָתְהוּ|she made it|Ezk.19.5|a
בְּהַעֲבִיר|when made pass through|Ezk.20.26|o
גְּדוֹל|great of|Ezk.17.3|o
כְּנֶפֶשׁ|as the life of|Ezk.18.4|n
דָּמָיו|his blood|Ezk.18.13|n
דָּמֵךְ|your blood|Ezk.21.37|n
יַעַבְדֻנִי|they will serve me|Ezk.20.40|a
הַחֹטֵאת|which sins|Ezk.18.4|o
בְּצִדְקָתוֹ|for his righteousness|Ezk.18.22|n
זָרַע|seed|Ezk.17.5|n
הַשְׁלִיכוּ|throw away|Ezk.18.31|a
חִלְּלוּ|they profaned|Ezk.20.13|a
וַיְחַלְּלוּ|and they have profaned|Ezk.22.26|a
שְׁפוּכָה|poured out|Ezk.20.33|o
פְּתוּחָה|drawn|Ezk.21.33|o
וְרָשָׁע|and wicked|Ezk.21.8|n
נִתְפָּשׂ|it was caught|Ezk.19.4|a
לִתְפֹּשׂ|to grasp|Ezk.21.16|o
מֹאֶסֶת|rejecting|Ezk.21.15|o
תִּטַּמָּאוּ|you make yourselves impure|Ezk.20.7|a
נִטְמְאִים|making yourselves impure|Ezk.20.30|o
פְּשָׁעָיו|his transgressions|Ezk.18.22|n
שַׁבְּתֹתַי|my Shabbatot|Ezk.20.13|n
הֶחֱרִיב|it laid waste|Ezk.19.7|a
בָּרֵא|make|Ezk.21.24|a
וַיִּלְמַד|and it learned|Ezk.19.3|a
לְהָכִיל|to contain|Ezk.21.33|o
שִׁקּוּצֵי|the detestable things of|Ezk.20.7|n
וְשָׁרָשָׁיו|and its roots|Ezk.17.6|n
עָשְׁקוּ|they have oppressed|Ezk.22.29|a
גָּזָל|he has robbed|Ezk.18.12|a
הוֹנָה|he has oppressed|Ezk.18.12|a
הוֹנוּ|they have maltreated|Ezk.22.7|a
לְמִכְשׁוֹל|a stumbling block|Ezk.18.30|n
עֲלִילוֹתֵיכֶם|your practices|Ezk.20.43|n
וְהַטֵּף|and prophesy|Ezk.21.2|a
טָרֶף|prey|Ezk.22.25|n
שָׁפָל|low|Ezk.17.24|o
מְשֹׁל|to speak a proverb|Ezk.18.3|o
לְרָעֵב|to hungry|Ezk.18.7|o
לִטְרָף|to tear|Ezk.19.3|o
בְּגָבְהוֹ|by its height|Ezk.19.11|n
מֹרָטָּה|it has been polished|Ezk.21.15|a
שַׁעֲרֵיהֶם|their gates|Ezk.21.20|n
וּבֵינֵיהֶם|and between them|Ezk.20.12|o
מַלְאָכָיו|his messengers|Ezk.17.15|n
עִתָּהּ|its time|Ezk.22.3|n
לְאַדְמַת|to the land of|Ezk.21.8|n
צִדְקַת|the righteousness of|Ezk.18.20|n
לְזֶרַע|to the offspring of|Ezk.20.5|n
בַּכַּף|by the hand|Ezk.21.29|n
לִפְתֹּחַ|to open|Ezk.21.27|o
שָׁפַכְתִּי|I have poured out|Ezk.22.22|a
וּבְגִלּוּלֵיהֶם|and by their idols|Ezk.20.18|n
לְטָמְאָה|to become impure|Ezk.22.3|o
חָרָשֵׁי|the craftsmen of|Ezk.21.36|n
נֶשֶׁר|an eagle|Ezk.17.7|n
וּמְשֹׁל|and speak a parable|Ezk.17.2|a
וְרִשְׁעַת|and the wickedness of|Ezk.18.20|n`,
`וְאֵת|and|Ezk.29.4|o
מוֹאָב|Moav|Ezk.25.8|p
אֵלֶּה|these|Ezk.24.19|o
דִּבַּרְתִּי|I have spoken|Ezk.24.14|a
אַרְבָּעִים|forty|Ezk.29.11|o
הָעַמִּים|the peoples|Ezk.25.7|n
בָּאָה|coming|Ezk.24.14|o
לָתֵת|to give|Ezk.30.21|o
מִצָּפוֹן|from north|Ezk.26.7|n
צֹר|Tzor|Ezk.26.2|p
דַּבֵּר|speak|Ezk.29.3|a
אַתְּ|you|Ezk.27.3|o
עֵינֶיךָ|your eyes|Ezk.24.16|n
בּוֹר|pit|Ezk.26.20|n
תַּעֲשׂוּ|you will do|Ezk.24.24|a
הַקָּדִים|the east|Ezk.27.26|n
וְעָשִׂיתִי|and I will bring about|Ezk.30.14|a
נִמְצָא|it was found|Ezk.28.15|a
מִמֵּךְ|from you|Ezk.29.8|o
אַבְנֵי|the stones of|Ezk.28.14|n
נְשִׂיאֵי|the princes of|Ezk.26.16|n
בְּהֵמָה|animal|Ezk.29.11|n
לְקוֹל|to the sound of|Ezk.27.28|n
חָכָם|wise|Ezk.28.3|o
פִּיךָ|your mouth|Ezk.24.27|n
עֵינֵיהֶם|their eyes|Ezk.24.25|n
וְהִשְׁבַּתִּי|and I will put an end to|Ezk.26.13|a
סֹלְלָה|a mound|Ezk.26.8|n
מַעֲרָבֵךְ|your merchandise|Ezk.27.9|n
עָנָן|cloud|Ezk.30.3|n
יִשָּׁמַע|it will be heard|Ezk.26.13|a
וָשֶׁבַע|and seven|Ezk.29.17|o
נָפֹצוּ|they were scattered|Ezk.29.13|a
לְבָבְךָ|your heart|Ezk.28.5|n
יְאֹרֶיךָ|your canals|Ezk.29.4|n
מַחְמַד|the desire of|Ezk.24.16|n
מָעוֹז|the stronghold of|Ezk.30.15|n
מָשָׁל|a parable|Ezk.24.3|n
בְּאֶחָד|on one|Ezk.26.1|o
מִסְפֵּד|wailing|Ezk.27.31|n
חוֹמוֹתַיִךְ|your walls|Ezk.26.10|n
לְמוֹרָשָׁה|to a possession|Ezk.25.4|n
בְּצֵאת|when went out|Ezk.27.33|o
תִּפּוֹל|you will fall|Ezk.29.5|a
הַפָּלִיט|the escapee|Ezk.24.26|n
עָרִיצֵי|ruthless of|Ezk.28.7|o
חִתִּיתָם|their terror|Ezk.26.17|n
לְבַז|spoil|Ezk.26.5|n
הֶאָח|aha|Ezk.25.3|o
וָכֶסֶף|and silver|Ezk.28.4|n
וְעַתּוּדִים|and goats|Ezk.27.21|n
מִיַּמִּים|from seas|Ezk.26.17|n
יַהֲרֹג|he will kill|Ezk.26.8|a
זְרֹעוֹת|the arms of|Ezk.30.24|n
נִקְמָתִי|my vengeance|Ezk.25.14|n
רֹכְלָיִךְ|your traders|Ezk.27.13|o
סֹחַרְתֵּךְ|your trader|Ezk.27.12|o
דְּגַת|the fish of|Ezk.29.4|n
מַפַּלְתֵּךְ|your downfall|Ezk.26.15|n
עִזְבוֹנָיִךְ|your wares|Ezk.27.12|n
חֶלְאָתָהּ|its rust|Ezk.24.11|n
תְּכֵלֶת|blue|Ezk.27.7|n
בַּלָּהוֹת|terrors|Ezk.26.21|n
פֹּתֵחַ|about to open|Ezk.25.9|o
שָׁמְמוּ|they were appalled|Ezk.28.19|a
הַחֲזָקָה|the strong|Ezk.30.22|o
זִמָּה|licentiousness|Ezk.24.13|n
יֹפִי|beauty|Ezk.27.3|n
שְׁפָלָה|lowly|Ezk.29.14|o
תַּחְתִּיּוֹת|lowest parts|Ezk.26.20|o
לְמַשְׁחִית|to destruction|Ezk.25.15|n
וְעוֹפֶרֶת|and lead|Ezk.27.12|n
חַלְחָלָה|anguish|Ezk.30.4|n
הַתְּשִׁיעִית|ninth|Ezk.24.1|o
הָיִית|you have become|Ezk.27.36|a
הֱיוֹתָם|they have been|Ezk.29.6|o
יָדֵךְ|your hand|Ezk.27.15|n
מֵהֶעָרִים|from the cities|Ezk.25.9|n
יֵשֵׁבוּ|they will sit|Ezk.26.16|a
הֵשִׁיבוּ|they brought|Ezk.27.15|a
בְּהַעֲלוֹת|when bring up|Ezk.26.19|o
וְאֵינֵךְ|and there not you|Ezk.26.21|n
וְאֵינְךָ|and there not you|Ezk.28.19|n
תַּעֲבָר|it will pass|Ezk.29.11|a
מִלְחַמְתֵּךְ|your war|Ezk.27.10|n
דָּמָהּ|its blood|Ezk.24.7|n
מַחֲזִיקֵי|repairers of|Ezk.27.9|o
חֵילֶךָ|your wealth|Ezk.28.5|n
בְּרַגְלֶיךָ|on your feet|Ezk.24.17|n
וְשָׁמְמוּ|and they will be appalled|Ezk.26.16|a
וַהֲשִׁמֹּתִי|and I will devastate|Ezk.30.12|a
וַהֲפִצוֹתִי|and I will scatter|Ezk.30.23|a
שְׁלָלָהּ|its plunder|Ezk.29.19|n
חָכְמָתְךָ|your skill|Ezk.28.5|n
סָלַע|rock|Ezk.24.8|n
קְהָלֵךְ|your company|Ezk.27.27|n
מֵאִיֵּי|from the islands of|Ezk.27.6|n
לְהַחֲרִיד|to make tremble|Ezk.30.9|o
חֲרָמִים|nets|Ezk.26.5|n
וְהָרְסוּ|and they will tear down|Ezk.26.4|a
וְנֶהֶרְסוּ|and they will be torn down|Ezk.30.4|a
יִרְעֲשׁוּ|will they quake|Ezk.26.15|a
עַוְלָתָה|unrighteousness|Ezk.28.15|n
גָּבַהּ|it has been haughty|Ezk.28.2|a
וַיִּגְבַּהּ|and it has been haughty|Ezk.28.5|a
לְמוֹפֵת|a sign|Ezk.24.24|n
יָפְיֵךְ|your beauty|Ezk.27.4|n
רֹכְלַיִךְ|your traders|Ezk.27.15|o
רֹכַלְתֵּךְ|your trader|Ezk.27.20|o
רֹכְלֵי|traders of|Ezk.27.22|o
וְהֵרִיקוּ|and they will draw|Ezk.28.7|a
וְרִקְמָה|and multicolored cloth|Ezk.27.16|n
וְהַעֲלִיתִיךָ|and I will bring you up|Ezk.29.4|a
כִּדְרָכַיִךְ|according to your ways|Ezk.24.14|n
וְהִפַּלְתִּי|and I will make fall|Ezk.30.22|a
רָאשֵׁיכֶם|your heads|Ezk.24.23|n
וְהֵסִירוּ|and they will remove|Ezk.26.16|a
בְּשִׁבְרִי|when I break|Ezk.30.18|o
גִּלּוּלִים|idols|Ezk.30.13|n
יִלְבָּשׁוּ|they will be clothed|Ezk.26.16|a
וְקָרוֹב|and near|Ezk.30.3|o
וְחָגְרוּ|and they will gird themselves|Ezk.27.31|a
וּנְטַשְׁתִּיךָ|and I will abandon you|Ezk.29.5|a
וּבָזְזוּ|and they will take as spoil|Ezk.26.12|a
וְשָׁלְלוּ|and they will plunder|Ezk.26.12|a
בָּעֲשִׂרִי|in the tenth|Ezk.29.1|o
הָעֲבֹדָה|the labor|Ezk.29.18|n`,
`וַיֹּאמֶר|and he said|Ezk.37.3|a
אֶרֶץ|the land of|Ezk.32.15|n
חֶרֶב|a sword|Ezk.31.18|n
שָׁלוֹם|peace|Ezk.34.25|n
כֻּלָּם|all of them|Ezk.31.14|n
הָיְתָה|it was|Ezk.31.3|a
אֶעֱשֶׂה|I will do|Ezk.35.15|a
עַמִּים|peoples|Ezk.32.3|n
אֵשֶׁת|the wife of|Ezk.33.26|n
אֲלֵהֶם|to them|Ezk.33.27|o
הֲמוֹן|the multitude of|Ezk.32.18|n
מִתּוֹךְ|from the midst of|Ezk.32.21|n
הִנָּבֵא|prophesy|Ezk.34.2|a
וְתַחַת|and under|Ezk.31.6|n
אוֹר|light|Ezk.32.8|n
חֹשֶׁךְ|darkness|Ezk.32.8|n
פְּרִי|the fruit of|Ezk.36.30|n
חַיַּת|the animal of|Ezk.31.6|n
וּבְהֵמָה|and animal|Ezk.36.11|n
בַּשָּׁמַיִם|in the heavens|Ezk.32.8|n
דַּרְכֵיכֶם|your ways|Ezk.36.31|n
לְפָנָי|before me|Ezk.36.17|n
וַאֲנַחְנוּ|and we|Ezk.33.24|o
חָטָא|he has sinned|Ezk.33.16|a
מִקְדָּשִׁי|my sanctuary|Ezk.37.26|n
הֲמוֹנָהּ|its multitude|Ezk.32.12|n
תִּהְיֶינָה|they will be|Ezk.36.38|a
חַרְבִּי|my sword|Ezk.32.10|n
כֻּלָּהּ|all of it|Ezk.35.15|n
אָמַרְתָּ|you have said|Ezk.35.12|a
בַּעֲוֹנוֹ|in his iniquity|Ezk.33.6|n
יִתָּכֵן|it is correct|Ezk.33.17|a
לַמָּוֶת|to death|Ezk.31.14|n
בַּלְּבָנוֹן|in Levanon|Ezk.31.3|p
מִיָּדָם|from their hand|Ezk.34.10|n
בְּתִתִּי|when I make|Ezk.32.15|o
אֲבַקֵּשׁ|I will require|Ezk.33.8|a
נָשִׂיא|prince|Ezk.34.24|n
וְעָשׂוּ|and they will do|Ezk.37.24|a
אַרְצִי|my land|Ezk.36.5|n
וְיָדַעְתָּ|and you will know|Ezk.35.4|a
רָאשֵׁיהֶם|their heads|Ezk.32.27|n
חֶרְפַּת|the reproach of|Ezk.36.30|n
וְהִרְבֵּיתִי|and I will increase|Ezk.36.29|a
נִזְהָר|he took warning|Ezk.33.4|a
וְהִצַּלְתִּי|and I will deliver|Ezk.34.10|a
עֲבֹתִים|branches|Ezk.31.3|n
וּמְשַׁמָּה|and a waste|Ezk.33.28|n
פִּרְיוֹ|its fruit|Ezk.34.27|n
רַגְלֵיכֶם|your feet|Ezk.34.19|n
עֻזָּהּ|its strength|Ezk.33.28|n
וְיָרֵחַ|and moon|Ezk.32.7|n
וַעֲרָפֶל|and thick darkness|Ezk.34.12|n
נִתְּנוּ|they have been given|Ezk.31.14|a
כְּלִמַּת|the insult of|Ezk.34.29|n
פֹּארֹתָיו|its branches|Ezk.31.5|n
חֲבֵרָיו|its associates|Ezk.37.16|n
וְחַיַּת|and the animal of|Ezk.34.28|n
וְדָמוֹ|and his blood|Ezk.33.6|n
הָרָשָׁע|the wicked|Ezk.33.11|n
בְּיַרְכְּתֵי|in the remotest parts of|Ezk.32.23|n
חַרְבוֹתָם|their swords|Ezk.32.27|n
הַגֶּשֶׁם|the rain|Ezk.34.26|n
וְחֶרְפַּת|and the reproach of|Ezk.36.15|n
וְשָׁמְעוּ|and they hear|Ezk.33.31|a
בְּשׁוּב|when turns back|Ezk.33.11|o
סְבִיבוֹתָיו|around it|Ezk.32.22|n
וִחְיִיתֶם|and you will live|Ezk.37.5|a
בְּרַגְלֵיכֶם|with your feet|Ezk.34.18|n
לָרָשָׁע|to the wicked|Ezk.33.8|n
הַנְּשַׁמָּה|desolated|Ezk.36.34|o
שְׁאוֹלָה|to the grave|Ezk.31.15|n
תַּחְתִּית|lowest|Ezk.31.14|o
עוֹר|skin|Ezk.37.6|n
בְּאָמְרִי|when I say|Ezk.33.8|o
וְרָאִיתִי|and I saw|Ezk.37.8|a
וְעַבְדִּי|and my servant|Ezk.34.24|n
לַחַיָּה|to the animal|Ezk.33.27|n
בְּרוּחַ|by the spirit of|Ezk.37.1|n
צֻוֵּיתִי|I was commanded|Ezk.37.7|a
לְמַעַנְכֶם|your for sake|Ezk.36.22|o
תִּרְעֶינָה|they will graze|Ezk.34.14|a
מִצִּדְקָתוֹ|from his righteousness|Ezk.33.18|n
וְהִנַּחְתִּי|and I will set down|Ezk.37.14|a
בְּמוֹת|in the death of|Ezk.33.11|n
לַצַּדִּיק|to the righteous|Ezk.33.13|o
פְּשָׁעֵינוּ|our transgressions|Ezk.33.10|n
אֶחְפֹּץ|I take pleasure|Ezk.33.11|a
בְּקִנְאָתִי|in my jealousy|Ezk.36.6|n
לָאֲפִיקִים|to the ravines|Ezk.36.4|n
עָנָף|branch|Ezk.31.3|n
חֲבֹל|a pledge|Ezk.33.15|n
שַׂעַר|shuddering|Ezk.32.10|n
צִדְקֹתָיו|his righteousness|Ezk.33.13|n
הַצַּדִּיק|the righteous|Ezk.33.12|o
לִרְגָעִים|to moments|Ezk.32.10|n
יְבוּלָהּ|its produce|Ezk.34.27|n
בָּאתֶם|you have gone|Ezk.36.22|a
וְיֵשְׁבוּ|so they may sit|Ezk.33.31|o
הֲשֵׁבֹתֶם|you have brought back|Ezk.34.4|a
נִלְקָח|he was taken|Ezk.33.6|a
וְגוֹיַיִךְ|and your nations|Ezk.36.14|n
הֻכְּתָה|it has been struck|Ezk.33.21|a
הָרָיו|its mountains|Ezk.35.8|n
לְעֵץ|into a piece of wood|Ezk.37.17|n
לְדָם|to blood|Ezk.35.6|n
נִחְיֶה|will we live|Ezk.33.10|a
תִּרְעוּ|you shepherd|Ezk.34.3|a
וְשָׁפַטְתִּי|and I will judge|Ezk.34.20|a
וַיִּשְׁכְּבוּ|and they lay|Ezk.32.30|a
וְלַנִּשְׁבֶּרֶת|and the broken|Ezk.34.4|o
הָאֹבֶדֶת|the lost|Ezk.34.4|o
יִרְדֲּפֶךָ|it will pursue you|Ezk.35.6|a
חִלַּלְתֶּם|you have profaned|Ezk.36.22|a
שָׁפְכוּ|they had poured out|Ezk.36.18|a
וְדָרַשְׁתִּי|and I will seek|Ezk.34.10|a
תִּזְבָּחוּ|you slaughter|Ezk.34.3|a
עֲצָמוֹת|bones|Ezk.37.1|n
הֲמונוֹ|his multitude|Ezk.31.18|n
תָּקַע|he will give a blast|Ezk.33.6|a
וְצַדִּיק|and a righteous|Ezk.33.12|o
וַתְּפוּצֶינָה|and they have been scattered|Ezk.34.5|a
פִּשְׁעוֹ|his transgression|Ezk.33.12|n
קִבְרוֹתֵיכֶם|your graves|Ezk.37.12|n
מִקִּבְרוֹתֵיכֶם|from your graves|Ezk.37.12|n
הַנִּדַּחַת|the strayed|Ezk.34.4|o
הֶחֳרָבוֹת|the waste places|Ezk.33.24|n
בִּקְהַל|by a company of|Ezk.32.3|n
קְהָלָהּ|its company|Ezk.32.22|n
וַיִּטְּשֻׁהוּ|and they abandoned it|Ezk.31.12|a
מִשְׁכָּב|a bed|Ezk.32.25|n
בְּצַד|with side|Ezk.34.21|n
לָשֶׂה|and a sheep|Ezk.34.17|n
דָּמִיתָ|are you like|Ezk.31.2|a
יָפֶה|beautiful|Ezk.31.9|o
טֻמְאוֹתֵיכֶם|your uncleanness|Ezk.36.25|n
וְאַתֵּנָה|and you|Ezk.34.17|o
יְדַעְתָּם|you have known them|Ezk.32.9|a
וְנוֹדַעְתִּי|and I will make myself known|Ezk.35.11|a
אַפִּיל|I will make fall|Ezk.32.12|a
וְהוֹרַדְתִּי|and I will bring down|Ezk.34.26|a
וּבְנוֹת|and the daughters of|Ezk.32.18|n
תִּבָּנֶינָה|they will be rebuilt|Ezk.36.10|a
בְּכָבוֹד|in splendor|Ezk.31.18|n
וַיְנִיחֵנִי|and he set me down|Ezk.37.1|a
בְּהִקָּדְשִׁי|when I show holy myself|Ezk.36.23|o
אוֹרוֹ|its light|Ezk.32.7|n
בְּגִלּוּלֵיהֶם|by their idols|Ezk.37.23|n
וְחָרְדוּ|and they will tremble|Ezk.32.10|a
בְּחֻקַּי|in my statutes|Ezk.36.27|n
מִמְּלֹאָהּ|from its fullness|Ezk.32.15|n
וְהִזְהַרְתָּ|and you will warn|Ezk.33.7|a
הִזְהַרְתָּ|you have warned|Ezk.33.9|a
מֵרִשְׁעָתוֹ|from his wickedness|Ezk.33.19|n`,
`אִם|if|Ezk.38.19|o
סָבִיב|all around|Ezk.40.5|n
וְהוּא|and he|Ezk.40.3|o
עֶשְׂרֵה|teen|Ezk.40.1|o
וַיַּעַל|and he went up|Ezk.40.6|a
אַמּוֹת|cubits|Ezk.40.5|n
וְיָדְעוּ|and they will know|Ezk.38.23|a
אֵלָי|to me|Ezk.40.45|o
בְּךָ|by you|Ezk.38.16|o
נְחֹשֶׁת|bronze|Ezk.40.3|n
וְרֹחַב|and breadth|Ezk.40.21|n
הַקֹּדֶשׁ|holiness|Ezk.42.13|n
חָמֵשׁ|five|Ezk.40.7|o
עֹמֵד|standing|Ezk.40.3|o
וַיָּמָד|and he measured|Ezk.40.5|a
הָהֵם|those|Ezk.38.17|o
מִפּוֹ|from here|Ezk.40.12|o
פָּנֶיךָ|your face|Ezk.38.2|n
רְאֵה|see|Ezk.40.4|a
הַצָּפוֹן|the north|Ezk.40.20|n
לָקַחַת|to take|Ezk.38.13|o
הָרֵי|the mountains of|Ezk.38.8|n
גִּבּוֹרִים|warriors|Ezk.39.18|n
כּוּשׁ|Cush|Ezk.38.5|p
רוּחִי|my spirit|Ezk.39.29|n
מִפֹּה|from here|Ezk.40.10|o
הַדָּרוֹם|the south|Ezk.40.24|n
קָנֶה|a reed|Ezk.40.5|n
מִחוּץ|from outside|Ezk.40.5|n
לֶחָצֵר|to the courtyard|Ezk.40.23|n
שֻׁלְחָנוֹת|tables|Ezk.40.39|n
מַעֲלוֹת|steps|Ezk.40.34|n
עֹלָה|a burnt offering|Ezk.43.24|n
הָאֹהֶל|the tent|Ezk.41.1|n
וְאֵלַמָּיו|and its porches|Ezk.40.21|n
וָאֶשְׁמַע|and I heard|Ezk.43.6|a
וְהָיִיתָ|and you will become|Ezk.38.7|a
וְרָאוּ|and they will see|Ezk.39.21|a
עִזִּים|goats|Ezk.43.22|n
וְתִמֹרִים|and palm trees|Ezk.40.26|n
גָּזִית|hewn|Ezk.40.42|n
וְשֵׁשׁ|and six|Ezk.40.12|o
הַפֶּתַח|the entrance|Ezk.41.2|n
כַּמִּדּוֹת|according to the measurements|Ezk.40.24|n
אוֹתְךָ|you|Ezk.38.4|o
עֶבְרָתִי|my wrath|Ezk.38.19|n
וְאַבְנֵי|and the stones of|Ezk.38.22|n
שִׁשִּׁים|sixty|Ezk.40.14|o
וּמִפּוֹ|and from here|Ezk.40.10|o
דְּלָתוֹת|leaves|Ezk.41.24|n
מָדַד|he measured|Ezk.40.20|a
בִּקְנֵה|by the reed of|Ezk.42.16|n
הַבִּנְיָן|the structure|Ezk.40.5|n
הַגִּזְרָה|the separate place|Ezk.41.12|n
הַתַּחְתּוֹנָה|lower|Ezk.40.18|o
הָאִיִּים|the islands|Ezk.39.6|n
פָּרִים|bulls|Ezk.39.18|n
וּמַלְכֵיהֶם|and their kings|Ezk.43.7|n
הָעוֹלָה|the burnt offering|Ezk.40.39|n
לְמָעְלָה|upwards|Ezk.41.7|o
בָּשָׁן|Bashan|Ezk.39.18|p
וְאֵילָיו|and its pillars|Ezk.40.9|n
אֵילָיו|its pillars|Ezk.40.24|n
וּמָדַד|and he measured|Ezk.40.24|a
חֻקֹּתָיו|its statutes|Ezk.43.11|n
מִדּוֹת|the measurements of|Ezk.42.15|n
לִשְׁכוֹת|the rooms of|Ezk.40.44|n
קָנִים|reeds|Ezk.42.16|n
וְחַלּוֹנוֹת|and windows|Ezk.40.16|n
קָדָשִׁים|holy places|Ezk.43.12|n
הָעֲזָרָה|the ledge|Ezk.43.14|n
עַשְׁתֵּי|one|Ezk.40.49|o
וְעַמִּים|and peoples|Ezk.38.9|n
וְשַׁעַר|and a gate|Ezk.40.23|n
מִשַּׁעַר|from gate|Ezk.40.23|n
לְחַטָּאת|to a sin offering|Ezk.43.19|n
תַּקְרִיב|you will bring near|Ezk.43.22|a
וְאָרְכּוֹ|and its length|Ezk.41.12|n
לְשָׁכוֹת|rooms|Ezk.40.17|n
וּמַעֲלוֹת|and steps|Ezk.40.26|n
גָּבֹהַּ|high|Ezk.40.2|o
הַחִצוֹנָה|outer|Ezk.40.31|o
מַעֲלָיו|its ascents|Ezk.40.31|n
וְתָאָיו|and its chambers|Ezk.40.21|n
לַצָּפוֹן|to the north|Ezk.40.23|n
וְהַחַטָּאת|and the sin offering|Ezk.40.39|n
הַכָּתֵף|the side|Ezk.40.40|n
לְשָׁרְתֵנִי|to serve me|Ezk.43.19|o
חֵלֶב|fat|Ezk.39.19|n
וְקָרָאתִי|and I will summon|Ezk.38.21|a
וּבְאָזְנֶיךָ|and with your ears|Ezk.40.4|n
וְגֶשֶׁם|and rain|Ezk.38.22|n
וְעָלָיו|and on it|Ezk.40.2|o
וַיְבִאֵנִי|and he brought me|Ezk.40.48|a
מֵהַבַּיִת|from the inside|Ezk.40.7|n
מֵהַבָּיִת|from the inside|Ezk.40.9|n
לַבָּיִת|to the house|Ezk.41.9|n
מֵעַמִּים|from peoples|Ezk.38.8|n
וְעָלִיתָ|and you will go up|Ezk.38.9|a
לַשַּׁעַר|to the gate|Ezk.40.16|n
לִשְׁלָשְׁתָּם|to three of them|Ezk.40.10|o
שָׁלוֹשׁ|three|Ezk.41.6|o
וְאַמָּה|and a cubit|Ezk.40.12|n
בַּעֲוֹנָם|for their iniquity|Ezk.39.23|n
יַנִּיחוּ|they will set down|Ezk.42.13|a
פֹּנֶה|facing|Ezk.43.1|o
פְּנוֹת|to face|Ezk.43.17|o
לְפֶתַח|to the entrance of|Ezk.40.40|n
וּפֶתַח|and the entrance of|Ezk.41.11|n
זֹבֵחַ|sacrificing|Ezk.39.17|o
וָחֵצִי|and a half|Ezk.40.42|n
וְקִיר|and the wall of|Ezk.41.12|n
וּבִעֲרוּ|and they will kindle|Ezk.39.9|a
וְהַהֵיכָל|and the temple|Ezk.41.15|n
הָאֵילִים|the pillars|Ezk.40.49|n
וְעַמֻּדִים|and columns|Ezk.40.49|n
לַמִּקְדָּשׁ|of the sanctuary|Ezk.43.21|n
חֳרָבוֹת|waste places|Ezk.38.12|n
וָאַסְתִּר|and I hid|Ezk.39.23|a
כְּמִדַּת|like the measurement of|Ezk.40.21|n
הַלִּשְׁכָּה|the room|Ezk.40.45|n
קְהָלֶךָ|your company|Ezk.38.7|n
וּפַר|and a young bull|Ezk.43.25|n
לְאֻלָם|to the porch of|Ezk.40.40|n
וְחַלּוֹנִים|and windows|Ezk.40.25|n
יִשְׁחֲטוּ|people slaughtered|Ezk.40.42|a
וּמָגֵן|and shield|Ezk.38.4|n
וְטִהֲרוּ|and they will cleanse|Ezk.39.16|a
כֶּעָנָן|like cloud|Ezk.38.9|n
צֵלָע|side-chamber|Ezk.41.6|n
לַצְּלָעוֹת|for the side-chambers|Ezk.41.6|n
הַתִּמֹרָה|the palm tree|Ezk.41.19|n
וְאֵילַמָּיו|and its porches|Ezk.40.22|n
וּלְאֵלַמָּיו|and to its porches|Ezk.40.29|n
וְהַתָּא|and the chamber|Ezk.40.7|n
הַתָּאִים|the chambers|Ezk.40.7|n
עָשׂוּי|made|Ezk.40.17|o
דָּרֶךְ|a way|Ezk.42.12|n
חֲרָבוֹת|swords|Ezk.38.4|n
תּוֹרֹתָיו|its laws|Ezk.43.11|n
לְשָׁרְתוֹ|to serve him|Ezk.40.46|o
לְגָלוּתֵנוּ|of our exile|Ezk.40.1|n
בִּלְחָיֶיךָ|in your jaws|Ezk.38.4|n
וְגֹבַהּ|and height|Ezk.40.42|n`,
`זֶה|this|Ezk.46.20|o
הִיא|it|Ezk.46.16|o
הַשַּׁעַר|the gate|Ezk.44.2|n
וְכִי|and if|Ezk.46.12|o
אוֹ|or|Ezk.46.12|o
וְשֵׁם|and the name of|Ezk.48.35|n
שְׁלֹשָׁה|three|Ezk.48.32|o
הֶחָצֵר|the courtyard|Ezk.44.17|n
יָשׁוּב|he will return|Ezk.46.9|a
וְאֵלֶּה|and these|Ezk.48.1|o
רְאוּבֵן|Reuven|Ezk.48.6|p
הַמַּיִם|the waters|Ezk.47.5|n
בָּאַמָּה|by the cubit|Ezk.47.3|n
כֶּתֶף|the side of|Ezk.46.19|n
מָקוֹם|a place|Ezk.45.4|n
וְכֵן|and thus|Ezk.45.20|o
מִפְּאַת|from the side of|Ezk.45.7|n
תָּמִים|unblemished|Ezk.45.18|o
וּשְׁלֹשִׁים|and thirty|Ezk.46.22|o
וַיָּשֶׁב|and he brought back|Ezk.44.1|a
עֲשׂוּ|do|Ezk.45.9|a
יִפְּלוּ|they will fall|Ezk.47.22|a
שְׁנַת|the year of|Ezk.46.17|n
אָשֵׁר|Asher|Ezk.48.2|p
סָגוּר|shut|Ezk.44.1|o
הַבְּהֵמָה|the animal|Ezk.44.31|n
וְהַכֹּהֲנִים|and the kohanim|Ezk.44.15|n
תְּרוּמַת|the contribution of|Ezk.44.30|n
לְנַחֲלָה|an inheritance|Ezk.44.28|n
אֵילִים|rams|Ezk.45.23|n
הַמִּקְדָּשׁ|the sanctuary|Ezk.44.1|n
וַיְבִיאֵנִי|and he brought me|Ezk.44.4|a
לִשְׁנֵי|to two|Ezk.47.13|o
וַעֲשֶׂרֶת|and ten|Ezk.45.5|n
וּבְיוֹם|and on the day of|Ezk.46.1|n
לַנָּשִׂיא|to the prince|Ezk.46.17|n
תָּעוּ|they went astray|Ezk.44.10|a
חָצֵר|a courtyard|Ezk.46.21|n
פַּר|a young bull|Ezk.45.18|n
כְּלִמָּתָם|their disgrace|Ezk.44.13|n
שְׁלָמִים|peace offerings|Ezk.46.12|n
בְּבוֹאָם|when they come|Ezk.44.17|o
תִּתְּנוּ|you will give|Ezk.44.28|a
תָּרִימוּ|you will offer up|Ezk.45.1|a
הַתְּרוּמָה|the contribution|Ezk.45.13|n
בַּמַּיִם|in the waters|Ezk.47.3|n
הַחַטָּאת|the sin offering|Ezk.45.17|n
מַצּוֹת|unleavened bread|Ezk.45.21|n
לָאַיִל|for the ram|Ezk.46.5|n
תְּמִימִם|unblemished|Ezk.45.23|o
הַחֹמֶר|the homer|Ezk.45.11|n
הִין|a hin|Ezk.45.24|n
וָדָם|and blood|Ezk.44.7|n
הַחוּץ|the outside|Ezk.47.2|n
וַיַּעֲבִרֵנִי|and he made pass me|Ezk.47.3|a
וְיָמָּה|and west -ward|Ezk.48.10|n
מִגְּבוּל|from border|Ezk.47.18|n
הַנָּחַל|the river|Ezk.47.6|n
יִפָּתֵחַ|it will be opened|Ezk.44.2|a
קָדִמָה|east -ward|Ezk.48.4|n
וְאֹרֶךְ|and length|Ezk.45.6|n
בְּמִקְדָּשִׁי|in my sanctuary|Ezk.44.7|n
בִּתְעוֹת|when went astray|Ezk.44.10|o
לַפָּר|for the young bull|Ezk.46.7|n
לָאֵיפָה|to the ephah|Ezk.45.24|n
וְלַכְּבָשִׂים|and for the lambs|Ezk.46.5|n
נְדָבָה|a freewill offering|Ezk.46.12|n
וַיּוֹלִכֵנִי|and he led me|Ezk.47.6|a
וּשְׁעָרִים|and gates|Ezk.48.32|n
וְאַיִל|and a ram|Ezk.46.4|n
תְּרוּמָה|a contribution|Ezk.45.1|n
וְהָאָשָׁם|and the guilt offering|Ezk.44.29|n
שְׂעִיר|a male goat of|Ezk.45.23|n
שְׁמָע|hear|Ezk.44.5|a
וַיּוֹצִאֵנִי|and he brought me out|Ezk.47.2|a
וְהִשְׁתַּחֲווּ|and they will bow down|Ezk.46.3|a
הַגֵּר|the stranger|Ezk.47.23|n
לְחֹל|and a profane thing|Ezk.44.23|o
וּבְבוֹא|and when comes|Ezk.46.8|o
יֵשֶׁב|he will sit|Ezk.44.3|a
וַיְשִׁבֵנִי|and he brought me back|Ezk.47.1|a
וּבְצֵאתָם|and when they go out|Ezk.44.19|o
וּמָאתָיִם|and two hundred|Ezk.48.17|o
לַחְמִי|my food|Ezk.44.7|n
וּבֶחֳדָשִׁים|and at the new moons|Ezk.45.17|n
מִנַּחֲלַת|any of the inheritance of|Ezk.46.18|n
לְמִנְחָה|to a flour offering|Ezk.45.15|n
וְנֶגְבָּה|and south -ward|Ezk.48.10|n
יִקְרְבוּ|they will draw near|Ezk.44.15|a
מִגְרָשׁ|open land|Ezk.45.2|n
וּמִפְּאַת|and from the side of|Ezk.45.7|n
וְקָדִימָה|and east -ward|Ezk.48.10|n
שְׂפָתוֹ|its bank|Ezk.47.12|n
מִקְדַּשׁ|the sanctuary of|Ezk.48.10|n
יוֹרוּ|they will instruct|Ezk.44.23|a
הַחֲלָקִים|the portions|Ezk.45.7|n
שְׁלָמָיו|his peace offerings|Ezk.46.2|n
לִתְרוּמַת|of the contribution of|Ezk.45.7|n
לַאֲחֻזָּה|to a possession|Ezk.45.5|n
וְלַאֲחֻזַּת|and of the possession of|Ezk.45.7|n
וּמֵאֲחֻזַּת|and from the possession of|Ezk.48.22|n
מֵחֹמֶר|from the homer of|Ezk.45.13|n
יִשָׂשכָר|Yissachar|Ezk.48.25|p
לְכַפֵּר|to make atonement|Ezk.45.15|o
יְבַשְּׁלוּ|they will boil|Ezk.46.20|a
וּבַת|and a bath of|Ezk.45.10|n
הַבַּת|the bath|Ezk.45.14|n
הַבַּתִּים|the baths|Ezk.45.14|n
וְחִטֵּאתָ|and you will cleanse from sin|Ezk.45.18|a
וְהַמִּנְחָה|and the flour offering|Ezk.45.17|n
וְלָבְשׁוּ|and they will put on|Ezk.44.19|a
הַחִיצֹנָה|outer|Ezk.46.21|o
כְּבָשִׂים|lambs|Ezk.46.4|n`,
`אֵלָיו|to him|Hos.11.4|o
אֶפְרַיִם|Efrayim|Hos.5.3|p
מִיַּד|from the hand of|Hos.13.14|n
לְבֵית|to the house of|Hos.5.12|n
וַיִּהְיוּ|and they were|Hos.9.10|a
חֶסֶד|covenant loyalty|Hos.6.6|n
יֹאמְרוּ|they will say|Hos.10.3|a
עִמָּנוּ|with us|Hos.12.5|o
יִפֹּלוּ|they will fall|Hos.14.1|a
אִמְרוּ|say|Hos.14.3|a
לְבַקֵּשׁ|to seek|Hos.5.6|o
יָדָעוּ|they know|Hos.5.4|a
הֶעֱלָה|he brought up|Hos.12.14|a
וַיִּבְרַח|and he fled|Hos.12.13|a
מַלְכָּהּ|its king|Hos.10.7|n
קָדוֹשׁ|holy|Hos.11.9|o
כֹּהֲנִים|kohanim|Hos.6.9|n
וְשֶׁמֶן|and oil|Hos.12.2|n
רַעֲנָן|luxuriant|Hos.14.9|o
מֵאֲנוּ|they have refused|Hos.11.5|a
יָשׁוּבוּ|they will return|Hos.8.13|a
חָרָשׁ|a craftsman|Hos.8.6|n
שֹׁד|devastation|Hos.7.13|n
תּוֹרָתִי|my law|Hos.8.1|n
לְמִצְרַיִם|to Egypt|Hos.12.2|p
זוּלָתִי|besides me|Hos.13.4|n
וּמִשְׁפָּט|and justice|Hos.12.7|n
שָׂרִים|princes|Hos.7.3|n
בָּתֵּיהֶם|their houses|Hos.11.11|n
מַעַלְלֵיהֶם|their deeds|Hos.5.4|n
חַטַּאת|the sin of|Hos.10.8|n
שְׁתוּלָה|planted|Hos.9.13|o
כְּאַרְיֵה|like a lion|Hos.11.10|n
שָׂרֵיהֶם|their leaders|Hos.7.16|n
מֹאזְנֵי|the scales of|Hos.12.8|n
לֶהָרִים|to the mountains|Hos.10.8|n
וּזְהָבָם|and their gold|Hos.8.4|n
אֶשְׁפּוֹךְ|I will pour out|Hos.5.10|a
וְלַגְּבָעוֹת|and to the hills|Hos.10.8|n
תַּמְרוּרִים|bitterness|Hos.12.15|n
וְעָנָה|and it testifies|Hos.5.5|a
שָׂדָי|a field|Hos.10.4|n
לַחֲטֹא|for sinning|Hos.8.11|o
כַּתַּנּוּר|like oven|Hos.7.6|n
אֱהִי|where?|Hos.13.10|o
עֹשֵׂהוּ|his maker|Hos.8.14|o
לַחְמָם|their bread|Hos.9.4|n
וּבִקְשׁוּ|and they will seek|Hos.5.15|a
יַרְבֶּה|he increases|Hos.12.2|a
לְצוֹר|to Tzor|Hos.9.13|p
נָפָלוּ|they have fallen|Hos.7.7|a
נֹאמַר|we will say|Hos.14.4|a
בְּפָנָיו|in its face|Hos.5.5|n
וְנָשׁוּבָה|so let us return|Hos.6.1|o
רָעַתְכֶם|your wickedness|Hos.10.15|n
אֲשִׂימְךָ|will I make? you|Hos.11.8|a
עָבַרְתִּי|I passed|Hos.10.11|a
בַּנְּבִיאִים|by the prophets|Hos.6.5|n
וּבְנָבִיא|and by a prophet|Hos.12.14|n
כְּטוֹב|according to good|Hos.10.1|o
יִמְצְאוּ|people will find|Hos.12.9|a
יוֹסִפוּ|they increase|Hos.13.2|a
זָכָרְתִּי|I remember|Hos.7.2|a
וְיֵבוֹשׁ|and it may be ashamed|Hos.10.6|o
שִׁחֵתוּ|they have dealt corruptly|Hos.9.9|a
לִדְרוֹשׁ|to seek|Hos.10.12|o
זָבַח|sacrifice|Hos.6.6|n
זָעֲקוּ|they have cried out|Hos.7.14|a
יְחַשְּׁבוּ|they plot|Hos.7.15|a
כַּלְּבָנוֹן|like Levanon|Hos.14.6|p
נִטְמָא|it has made itself impure|Hos.5.3|a
מַשְׁכִּים|rising early|Hos.6.4|o
חֶבְלֵי|the pains of|Hos.13.13|n
נֶהְפַּךְ|it has been changed|Hos.11.8|a
הִכְעִיס|he has provoked to anger|Hos.12.15|a
יַחֲרוֹשׁ|it will plow|Hos.10.11|a
חֲרַשְׁתֶּם|you have plowed|Hos.10.13|a
כַּעֲנַן|like a cloud of|Hos.6.4|n
מָשַׁךְ|he stretched out|Hos.7.5|a
וְכַטַּל|and like dew|Hos.6.4|n
אֶפְדֵּם|I will redeem them|Hos.7.13|a
עֲצַבִּים|idols|Hos.8.4|n
שׁוּבָה|return|Hos.14.2|a
וְהֵמַתִּי|and I will put to death|Hos.9.16|a
מֵעֵינָי|from my eyes|Hos.13.14|n
וּמִמִּצְרַיִם|and from Egypt|Hos.11.1|p
מְקוֹמִי|my place|Hos.5.15|n
מִמִּדְבָּר|from wilderness|Hos.13.15|n
וּמוֹשִׁיעַ|and a deliverer|Hos.13.4|o
וְאַשּׁוּר|and Ashur|Hos.11.5|p
וְאֻסְּפוּ|and they will be gathered|Hos.10.10|a
וְרֹדֵף|and pursuing|Hos.12.2|o
קֵרְבוּ|they have brought near|Hos.7.6|a
זִבְחֵיהֶם|their sacrifices|Hos.9.4|n
נִרְכָּב|we will ride|Hos.14.4|a
בְּחַבְלֵי|with the cords of|Hos.11.4|n
בְּצִלּוֹ|in its shade|Hos.14.8|n
בְּנָוֶה|in pastureland|Hos.9.13|n
וְהַקְשִׁיבוּ|and pay attention|Hos.5.1|a
וְדַעַת|and the knowledge of|Hos.6.6|n`,
`הַגּוֹיִם|the nations|Jol.4.2|n
וְהָיְתָה|and it will be|Jol.4.17|a
הַמָּקוֹם|the place|Jol.4.7|n
בִּימֵי|in the days of|Jol.1.2|n
בָּקָר|cattle|Jol.1.18|n
קָרוֹב|near|Jol.1.15|o
בְּצִיּוֹן|in Tziyon|Jol.2.1|p
אֲהָהּ|alas|Jol.1.15|o
קָצִיר|harvest|Jol.4.13|n
שֹׁלֵחַ|about to send|Jol.2.19|o
יִרְאוּ|they will see|Jol.3.1|a
רַבָּה|great|Jol.4.13|o
אָכְלָה|it has consumed|Jol.1.19|a
חוֹמָה|a wall|Jol.2.7|n
חֶרְפָּה|a reproach|Jol.2.19|n
מִסְפָּר|number|Jol.1.6|n
וְקִבַּצְתִּי|and I will gather|Jol.4.2|a
הִגְדִּיל|he has made great|Jol.2.20|a
עֵדֶן|Eden|Jol.2.3|p
וְרַב|and great of|Jol.2.13|o
וּבָעֵת|and at the time|Jol.4.1|n
בָּרִאשׁוֹן|in the first|Jol.2.23|o
שֻׁבוּ|return|Jol.2.12|a
וּשְׁמָמָה|and desolation|Jol.2.20|n
וְהַגְּבָעוֹת|and the hills|Jol.4.18|n
יִשְׁאָג|he will roar|Jol.4.16|a
זְקֵנִים|elders|Jol.1.14|o
הָאַרְבֶּה|the locust|Jol.1.4|n
שֹׁתֵי|drinkers of|Jol.1.5|o
יָבְשׁוּ|they have dried up|Jol.1.20|a
תִּירוֹשׁ|new wine|Jol.1.10|n
אֲפִיקֵי|the ravines of|Jol.4.18|n
וָבֹאוּ|and come|Jol.4.11|a
בִּימֵיכֶם|in your days|Jol.1.2|n
עַמֶּךָ|your people|Jol.2.17|n
וְהַאֲזִינוּ|and give ear|Jol.1.2|a
וַאֲפֵלָה|and gloom|Jol.2.2|n
לִבְנֵיהֶם|to their children|Jol.1.3|n
הֲבֵאתֶם|you took|Jol.4.5|a
וּבָאָרֶץ|and on the earth|Jol.3.3|n
יֵלֵכוּן|they go|Jol.2.7|a
לְקַחְתֶּם|you took|Jol.4.5|a
בְּרֹאשְׁכֶם|on your head|Jol.4.4|n
נִכְרָת|has it been cut off|Jol.1.16|a
חֵילִי|my army|Jol.2.25|n
קִבְּצוּ|they gather|Jol.2.6|a
וְהִשְׁלִיךְ|and it has thrown away|Jol.1.7|a
יְרֻצוּן|they run|Jol.2.7|a
יִבְכּוּ|let them weep|Jol.2.17|a
הֲמוֹנִים|multitudes|Jol.4.14|n
יִרְגְּזוּ|let them tremble|Jol.2.1|a
מְכַרְתֶּם|you sold|Jol.4.6|a
וְסִפְדוּ|and lament|Jol.1.13|a
רָעֲשׁוּ|they shake|Jol.2.10|a
נִקֵּיתִי|I left unpunished|Jol.4.21|a
וָנֶסֶךְ|and drink offering|Jol.1.9|n
עֶדְרֵי|the herds of|Jol.1.18|n
גִּילִי|be glad|Jol.2.21|a
נָגְהָם|their brightness|Jol.2.10|n
אֻמְלַל|it has dried out|Jol.1.10|a
אֻמְלָלָה|it has dried out|Jol.1.12|a
גְּמֻלְכֶם|your recompense|Jol.4.4|n
קָדָרוּ|they become dark|Jol.2.10|a
הַיְקָבִים|the wine-vats|Jol.2.24|n
וּבְנוֹתֵיכֶם|and your daughters|Jol.3.1|n
וְנַחֲלָתִי|and my inheritance|Jol.4.2|n
לִצְדָקָה|for righteousness|Jol.2.23|n
בַּהֲמוֹת|the animals of|Jol.1.20|n
לְחֹשֶׁךְ|into darkness|Jol.3.4|n
וּמָכַרְתִּי|and I will sell|Jol.4.8|a
וְרָעֲשׁוּ|and they will shake|Jol.4.16|a
חִטָּה|wheat|Jol.1.11|n
כְּשַׁחַר|like dawn|Jol.2.2|n
הָקִיצוּ|awake|Jol.1.5|a`,
`אָמַר|he says|Amo.1.3|a
מִשָּׁם|from there|Amo.6.2|o
עִמּוֹ|with him|Amo.2.3|o
יַחְדָּו|together|Amo.1.15|o
בַּמִּדְבָּר|in the wilderness|Amo.2.10|n
יוֹאָשׁ|Yoash|Amo.1.1|p
אִתְּכֶם|with you|Amo.5.14|o
גְּאוֹן|the pride of|Amo.6.8|n
וְיִשְׂרָאֵל|and Yisrael|Amo.7.11|p
יַיִן|wine|Amo.6.6|n
עֲשָׂרָה|ten|Amo.5.3|n
נִקְרָא|it is called|Amo.9.12|a
וּפָקַדְתִּי|and I will visit|Amo.3.14|a
שׁוֹפָר|a trumpet|Amo.2.2|n
עֵינֵי|the eyes of|Amo.9.8|n
קוֹלוֹ|his voice|Amo.1.2|n
הַקִּיר|the wall|Amo.5.19|n
וְהַבַּיִת|and the house|Amo.6.11|n
וּבָנוּ|and they will rebuild|Amo.9.14|a
עֵינִי|my eye|Amo.9.4|n
אֲשִׁיבֶנּוּ|I will revoke it|Amo.1.3|a
יַעֲמֹד|he will stand|Amo.2.15|a
אֶפְקֹד|I will visit|Amo.3.2|a
וְקָרְאוּ|and people will call|Amo.5.16|a
דִּרְשׁוּ|seek|Amo.5.6|a
לֶאֱכוֹל|to eat|Amo.7.2|o
חוּצוֹת|streets|Amo.5.16|n
לִשְׁתּוֹת|to drink|Amo.4.8|o
לָנֶצַח|to perpetuity|Amo.8.7|n
שַׁבְתֶּם|you returned|Amo.4.6|a
עָדַי|to me|Amo.4.6|o
וְהִכֵּיתִי|and I will strike|Amo.3.15|a
אֲדָמָה|ground|Amo.7.17|n
הַמַּמְלָכוֹת|the kingdoms|Amo.6.2|n
חָזָה|he saw|Amo.1.1|a
עָמוֹס|Amos|Amo.1.1|p
בַּכֶּסֶף|for silver|Amo.2.6|n
וְאִמְרוּ|and say|Amo.3.9|a
וִחְיוּ|and live|Amo.5.4|a
עֲנִיֵּי|afflicted of|Amo.8.4|o
וְשַׁבְתִּי|and I will turn back|Amo.9.14|a
יִגְלֶה|it will go into exile|Amo.5.5|a
יָנוּס|he will flee|Amo.2.16|a
בִּתְרוּעָה|with a shout of alarm|Amo.1.14|n
אֲנָךְ|tin|Amo.7.7|n
וְקִרְאוּ|and proclaim|Amo.4.5|a
אָקִים|I will raise up|Amo.9.11|a
הַצְּבָאוֹת|hosts|Amo.3.13|n
כַּמַּיִם|like water|Amo.5.24|n
תִּנָּבֵא|you must prophesy|Amo.7.16|a
נְשַׁמּוֹת|desolated|Amo.9.14|o
פִּשְׁעֵיכֶם|your transgressions|Amo.5.12|n
וְהָפַכְתִּי|and I will turn|Amo.8.10|a
אֵיפָה|an ephah|Amo.8.5|n
הַקֵּץ|the end|Amo.8.2|n
מָר|bitter|Amo.8.10|o
שִׁיר|song|Amo.6.5|n
עָז|strong|Amo.5.9|o
עֲוֹנֹתֵיכֶם|your iniquities|Amo.3.2|n
לַבֹּקֶר|to the morning|Amo.4.4|n
הַסִּפִּים|the thresholds|Amo.9.1|n
עֲנָבִים|grapes|Amo.9.13|n
וְשָׁתוּ|and they will drink|Amo.9.14|a
אֶבְיוֹן|needy|Amo.8.4|o
לָעַד|for ever|Amo.1.11|n
מַרְבֵּק|stall|Amo.6.4|n
יְמַלֵּט|he will save|Amo.2.14|a
חַגֵּיכֶם|your feasts|Amo.5.21|n
קָיִץ|summer fruit|Amo.8.1|n
שְׁלֵמָה|complete|Amo.1.6|o
וְיָשָׁבוּ|and they will dwell|Amo.9.14|a
תֵּשְׁבוּ|you will dwell|Amo.5.11|a
וְיָבֵשׁ|and it will wither|Amo.1.2|a
נֹגַהּ|brightness|Amo.5.20|n
וְרֵאשִׁית|and the best of|Amo.6.6|n
עָסִיס|sweet wine|Amo.9.13|n
וְהַעֲלֵיתִי|and I will bring up|Amo.8.10|a
אוֹרִידֵם|I will bring them down|Amo.9.2|a
זִבְחֵיכֶם|your sacrifices|Amo.4.4|n
וּפְרִי|and the fruit of|Amo.6.12|n
וּנְטַעְתִּים|and I will plant them|Amo.9.15|a
עֻזֵּךְ|your strength|Amo.3.11|n
סוּפָה|a storm-wind|Amo.1.14|n
וְעָם|and people|Amo.3.6|n
וָאַעֲלֶה|and I caused to go up|Amo.4.10|a
תַּעֲלוּ|you will offer up|Amo.5.22|a
הַקֹּרֵא|who summons|Amo.9.6|o
עֲבוֹר|to pass by|Amo.7.8|o
תַּחְתֵּיכֶם|under you|Amo.2.13|n
תּוֹסִיף|she will repeat|Amo.5.2|a
תַּשְׁאִיר|it will have left|Amo.5.3|a
כִּלָּה|it had finished|Amo.7.2|a
וְגִבּוֹר|and a mighty|Amo.2.14|n
וְאָבְדוּ|and they will perish|Amo.1.8|a
הִנִּיחוּ|they thrust down|Amo.5.7|a
וַיִּשְׁפְּכֵם|and he poured them out|Amo.5.8|a
וְרֹכֵב|and rider of|Amo.2.15|o
נְטַעְתֶּם|you have planted|Amo.5.11|a
וְחָזָק|and a strong|Amo.2.14|o
וְזֵיתֵיכֶם|and your olive trees|Amo.4.9|n
חֶלְקָה|a portion of ground|Amo.4.7|n
הַנַּעֲרָה|the young woman|Amo.2.7|n
לְאֵבֶל|into mourning|Amo.8.10|n
נַעֲלָיִם|a pair of sandals|Amo.2.6|n
הַנָּחָשׁ|the snake|Amo.5.19|n
אֲחַפֵּשׂ|I will search for|Amo.9.3|a
עָרֵיכֶם|your cities|Amo.4.6|n
וְהִשְׁלַחְתִּי|and I will send|Amo.8.11|a
וַיִּקָּחֵנִי|and he took me|Amo.7.15|a
וּמִירוּשָׁלִַם|and from Yerushalayim|Amo.1.2|p
יִמְצָאוּ|they will find|Amo.8.12|a
אַחִים|brothers|Amo.1.9|n
מִקִּרְבָּהּ|from its midst|Amo.2.3|n
עֲצָמִים|bones|Amo.6.10|n
אַשְׁמִיד|I will destroy|Amo.9.8|a
מִזְרָח|east|Amo.8.12|n
יֶחֱרָדוּ|they tremble|Amo.3.6|a
אַרְמְנֹתֶיהָ|its fortresses|Amo.1.7|n
וְאֶבְיוֹנִים|and needy|Amo.5.12|o
אֶבְיוֹנִים|needy|Amo.4.1|o
נְבָלֶיךָ|your lyres|Amo.5.23|n
נֶצַח|perpetuity|Amo.1.11|n`,
`וַאֲנִי|and I|Jon.2.5|o
וַיָּקָם|and he arose|Jon.1.3|a
הַגְּבוּל|the border|Oba.1.7|n
שְׁלֹשֶׁת|three|Jon.3.3|n
כִּדְבַר|according to the word of|Jon.3.3|n
וּמִן|and from|Jon.3.8|o
הַגִּלְעָד|Gilad|Oba.1.19|p
הֵיכַל|the temple of|Jon.2.5|n
וַתָּבוֹא|and it came|Jon.2.8|a
קוּמוּ|arise|Oba.1.1|a
שַׂקִּים|sackcloth|Jon.3.5|n
שְׁמוּעָה|a report|Oba.1.1|n
חֲזוֹן|the vision of|Oba.1.1|n
נִינְוֵה|Nineveh|Jon.1.2|p
תּוֹדָה|thanksgiving|Jon.2.10|n
אוֹסִיף|I will repeat|Jon.2.5|a
יְמִינוֹ|his right|Jon.4.11|n
סֶלַע|rock|Oba.1.3|n
כַּנֶּשֶׁר|like eagle|Oba.1.4|n
מַעֲשֵׂיהֶם|their deeds|Jon.3.10|n
וְנֵדְעָה|so we may know|Jon.1.7|o
לֶהָבָה|a flame|Oba.1.18|n
קוֹלִי|my voice|Jon.2.3|n
וַיְמַן|and he appointed|Jon.2.1|a
הַקִּיקָיוֹן|the plant|Jon.4.6|n
לֶאֱדוֹם|of Edom|Oba.1.1|p
אָנָּה|I beg you|Jon.4.2|o
אֶרֶךְ|long of|Jon.4.2|o
תֵּרֶא|you look|Oba.1.12|a
וְהַבְּהֵמָה|and the livestock|Jon.3.7|n
יִרְאָה|a fear|Jon.1.10|n
מַהֲלַךְ|a journey of|Jon.3.3|n
לַחְמְךָ|your food|Oba.1.7|n
קָדְשֶׁךָ|your holiness|Jon.2.5|n
תִּשְׂמַח|you rejoice|Oba.1.12|a
וְנִינְוֵה|and Nineveh|Jon.3.3|p
מִדַּרְכָּם|from their way|Jon.3.10|n
גִּבּוֹרֶיךָ|your warriors|Oba.1.9|n
וְחַתּוּ|and they will be dismayed|Oba.1.9|a
מֵחֲמַס|from the violence of|Oba.1.10|n
בְּנִינְוֵה|in Nineveh|Jon.3.7|p
גַּנָּבִים|thieves|Oba.1.5|n
תִּשְׁלַחְנָה|you stretch out|Oba.1.13|a
וַתַּךְ|and it attacked|Jon.4.7|a
לְרֹאשִׁי|to my head|Jon.2.6|n
שְׁעָרָיו|his gates|Oba.1.11|n
יַשְׁאִירוּ|will they leave|Oba.1.5|a
יְסֹבְבֵנִי|it surrounds me|Jon.2.4|a
נֹאבֵד|we will perish|Jon.1.6|a
אָבָד|it perished|Jon.4.10|a
מוֹתִי|my death|Jon.4.3|n
גּוֹרָלוֹת|lots|Jon.1.7|n
לִבְרֹחַ|to flee|Jon.1.3|o
וְגָלֻת|and the exile of|Oba.1.20|n
אֵידוֹ|his disaster|Oba.1.13|n
נָדַרְתִּי|I have vowed|Jon.2.10|a
אַרְצֶךָ|your land|Jon.1.8|n
אוֹרִידְךָ|I will bring you down|Oba.1.4|a
וַיַּעֲנֵנִי|and he answered me|Jon.2.3|a
שְׁלֹמֶךָ|your peace|Oba.1.7|n
בְּרִיתֶךָ|your covenant|Oba.1.7|n
וְנָהָר|and a river|Jon.2.4|n
מֵאֱדוֹם|from Edom|Oba.1.8|p
בָּזוּי|despised|Oba.1.2|o
דַּיָּם|their sufficiency|Oba.1.5|n
בֹּצְרִים|grape gatherers|Oba.1.5|o
תְּפִלָּתִי|my prayer|Jon.2.8|n
נָקִיא|innocent|Jon.1.14|o
סַעַר|a storm|Jon.1.4|n
מִמְּעֵי|from the inward parts of|Jon.2.2|n
תְּבוּנָה|understanding|Oba.1.7|n`,
`וְהָיָה|and it will be|Mic.4.1|a
אַחְאָב|Achav|Mic.6.16|p
רָעָה|evil|Mic.2.3|o
אָז|then|Mic.3.4|o
וָאֹמַר|and I said|Mic.3.1|a
וְיֶתֶר|and the rest of|Mic.5.2|n
הֶהָרִים|the mountains|Mic.1.4|n
בַּרְזֶל|iron|Mic.4.13|n
יָדְעוּ|they know|Mic.4.12|a
לִבְנוֹת|to build|Mic.7.11|o
עָוֹן|iniquity|Mic.7.18|n
כָּמוֹךָ|like you|Mic.7.18|o
וְעִם|and with|Mic.6.2|o
פִּשְׁעֵי|the transgressions of|Mic.1.13|n
וְהָלְכוּ|and they will come|Mic.4.2|a
מָצוֹר|Egypt|Mic.7.12|p
בְּכֶסֶף|for money|Mic.3.11|n
וּמֶה|and what?|Mic.6.5|o
אֶשָּׂא|I will bear|Mic.7.9|a
חֻקּוֹת|the statutes of|Mic.6.16|n
לַחֶרֶב|to the sword|Mic.6.14|n
הַמֶּרְכָּבָה|the chariot|Mic.1.13|n
מַצִּיל|a deliverer|Mic.5.7|o
מִשְׁפָּטִי|my justice|Mic.7.9|n
יִשְׁעִי|my salvation|Mic.7.7|n
וְנַעֲלֶה|so we may go up|Mic.4.2|o
יַחַד|together|Mic.2.12|n
הַגְּבָעוֹת|the hills|Mic.6.1|n
יִדְרֹךְ|it will tread|Mic.5.4|a
וְנֵלְכָה|so we may walk|Mic.4.2|o
יָלָדָה|she has given birth|Mic.5.2|a
כְּצֹאן|like sheep|Mic.2.12|n
חַטָּאת|sin|Mic.1.13|n
יָרִיב|he will conduct|Mic.7.9|a
מַחְשְׁבוֹת|the thoughts of|Mic.4.12|n
וְהוֹכִיחַ|and he will decide|Mic.4.3|a
שֹׁאֵל|asking|Mic.7.3|o
בְּפִיהֶם|in their mouth|Mic.6.12|n
יַעֲנָה|an ostrich|Mic.1.8|n
וּבָאָה|and it will come|Mic.4.8|a
בָּאָדָם|among humankind|Mic.7.2|n
מֵאַשּׁוּר|from Ashur|Mic.5.5|p
הָרִאשֹׁנָה|former|Mic.4.8|o
לָאוֹר|to the light|Mic.7.9|n
מֵאָדָם|from humankind|Mic.2.12|n
בָּמֳתֵי|the high places of|Mic.1.3|n
חֹשֵׁב|planning|Mic.2.3|o
מִקִּרְבֶּךָ|from your midst|Mic.5.9|n
עֲלֵי|on|Mic.5.6|o
יְשׁוּבוּן|they will return|Mic.5.2|a
מִדְּרָכָיו|from his ways|Mic.4.2|n
לְגוֹי|into a nation|Mic.4.7|n
עָנָה|did he answer|Mic.6.5|a
וּבֹשׁוּ|and they will be ashamed|Mic.3.7|a
תִּבְכּוּ|you weep|Mic.1.10|a
פֶּשַׁע|transgression|Mic.7.18|n
גְּבוּרָתָם|their strength|Mic.7.16|n
מִבְצָרֶיךָ|your fortresses|Mic.5.10|n
כַּתַּנִּים|like jackals|Mic.1.8|n
וְכִתְּתוּ|and they will beat|Mic.4.3|a
הַחֹזִים|the seers|Mic.3.7|n
וְנָהֲרוּ|and they will stream|Mic.4.1|a
שָׂפָם|a moustache|Mic.3.7|n
בְּאַף|in anger|Mic.5.14|n
לְמַעֲשֵׂה|to the work of|Mic.5.12|n
לְמִרְמָס|a trampling place|Mic.7.10|n
בּוּשָׁה|shame|Mic.7.10|n
הָאֹמְרָה|who says|Mic.7.10|o
בְּאַרְצֵנוּ|in our land|Mic.5.4|n
וַתֵּלְכוּ|and you have walked|Mic.6.16|a
לַאֲבֹתֵינוּ|to our fathers|Mic.7.20|n
וַיַּעֲבֹרוּ|and they have passed through|Mic.2.13|a
לָאֵלֶּה|of these|Mic.2.6|o
בְּאַלְפֵי|among the families of|Mic.5.1|n
וְיִרְאוּ|and they may be afraid|Mic.7.17|o
וְחֶבֶל|and destruction|Mic.2.10|n
תִּדְרֹךְ|you will tread|Mic.6.15|a
בְּעַוְלָה|with injustice|Mic.3.10|n
כַּרְמֶל|a garden-land|Mic.7.14|n
הַלְּחִי|the cheek|Mic.4.14|n
כֻּלָּךְ|all of you|Mic.2.12|n
וּלְיִשְׂרָאֵל|and to Yisrael|Mic.3.8|p
וּבָתִּים|and houses|Mic.2.2|n
קוֹלֶךָ|your voice|Mic.6.1|n
וּנְבִיאֶיהָ|and its prophets|Mic.3.11|n
וּמָלַךְ|and he will reign|Mic.4.7|a
מָלֵאתִי|I am full|Mic.3.8|a
נַחֲלָתֶךָ|your inheritance|Mic.7.14|n
חַטֹּאותָם|their sins|Mic.7.19|n
לְבָמוֹת|the high places of|Mic.3.12|n
עַצְמוֹתָם|their bones|Mic.3.2|n
תִּבְטְחוּ|you trust|Mic.7.5|a
מִגְּבָעוֹת|more than hills|Mic.4.1|n
תִּשְׂמְחִי|you rejoice|Mic.7.8|a
וְהַנִּדָּחָה|and the outcast|Mic.4.6|o
מַכּוֹתֶיהָ|its wounds|Mic.1.9|n
מַרְכְּבֹתֶיךָ|your chariots|Mic.5.9|n
וְהָרַסְתִּי|and I will tear down|Mic.5.10|a
תִּזְרַע|you will sow|Mic.6.15|a
הַקְשִׁיבִי|pay attention|Mic.1.2|a
בִּטְנִי|my belly|Mic.6.7|n
מִשְׁכְּבוֹתָם|their beds|Mic.2.1|n
בִּצְעָם|their unjust gain|Mic.4.13|n
בְּאֹרְחֹתָיו|in his paths|Mic.4.2|n`,
`אַתֶּם|you|Zep.2.12|o
גָּדוֹל|great|Zep.1.10|o
לְפָנָיו|before him|Hab.3.5|n
בַּגּוֹיִם|among the nations|Hab.1.5|n
בָּךְ|in you|Nam.2.1|o
אָרֶץ|earth|Hab.3.9|n
מֵאֵין|from not|Zep.2.5|n
לְשַׁמָּה|a waste|Zep.2.15|n
צָרָה|trouble|Nam.1.7|n
זֶבַח|a sacrifice|Zep.1.7|n
הַשָּׁמָיִם|the heavens|Zep.1.5|n
אָשִׂים|I will make|Nam.1.14|a
יֶתֶר|the rest of|Hab.2.8|n
כְּמוֹ|like|Hab.3.14|o
קָדִימָה|east -ward|Hab.1.9|n
כָּסֶף|silver|Zep.1.11|n
עוּרִי|awake|Hab.2.19|a
גְּבוּלָם|their territory|Zep.2.8|n
מוּסָר|correction|Zep.3.2|n
רַגְלֵי|the feet of|Nam.2.1|n
בְּאֵשׁ|in the fire of|Nam.2.4|n
שָׂרֶיהָ|its officials|Zep.3.3|n
לִשְׁמָמָה|a desolation|Zep.1.13|n
חָזוֹן|vision|Hab.2.2|n
וְנָטִיתִי|and I will stretch out|Zep.1.4|a
לִשְׁפֹּךְ|to pour out|Zep.3.8|o
הָרִיעוּ|shout|Zep.3.14|a
שְׁאָר|the remnant of|Zep.1.4|n
יְשׁוּעָה|salvation|Hab.3.8|n
כָּאֵשׁ|like fire|Nam.1.6|n
מִשְׁפָּטוֹ|his judgment|Zep.2.3|n
וְהוֹשַׁעְתִּי|and I will save|Zep.3.19|a
בְּדֵי|for the sufficiency of|Nam.2.13|n
וְנֹגַהּ|and brightness|Hab.3.4|n
אֲקַבֵּץ|I will gather|Zep.3.19|a
טֶרֶף|prey|Nam.2.13|n
לְעֵינֵיכֶם|to your eyes|Zep.3.20|n
יְדַבְּרוּ|they will speak|Zep.3.13|a
תַּאֲמִינוּ|you will believe|Hab.1.5|a
וְרָבְצוּ|and they will lie down|Zep.2.14|a
לָבִיא|lioness|Nam.2.12|n
כִּסְדֹם|like Sedom|Zep.2.9|p
רַגְלַי|my feet|Hab.3.19|n
חֲמָתְךָ|your rage|Hab.2.15|n
בִּרְכַּיִם|knees|Nam.2.11|n
אָסֵף|I will bring to an end|Zep.1.2|o
מֵעָלָיִךְ|from on you|Nam.1.13|o
חַיְתוֹ|the animal of|Zep.2.14|n
תִּירָאִי|you be afraid|Zep.3.16|a
לְאֹיְבָיו|to his enemies|Nam.1.2|o
סוּסֶיךָ|your horses|Hab.3.8|n
יֵינָם|their wine|Zep.1.13|n
קֵצֶה|an end|Nam.2.10|n
יֵיטִיב|he will do good|Zep.1.12|a
נָשַׁמּוּ|they are desolate|Zep.3.6|a
תְּאֵנָה|fig tree|Hab.3.17|n
וְכַרְמֶל|and Carmel|Nam.1.4|p
וְשֹׁד|and devastation|Hab.1.3|n
אֱלִילִים|idols|Hab.2.18|n
עֲלִילוֹתָם|their practices|Zep.3.7|n
צְעָקָה|a cry of distress|Zep.1.10|n
כְּמֹץ|like chaff|Zep.2.2|n
בַּחוּצוֹת|in the streets|Nam.2.5|n
בַּמְּלָכִים|kings|Hab.1.10|n
יְדַבֶּר|will he speak|Hab.2.1|a
וְצִוָּה|and he has commanded|Nam.1.14|a
יָרֵאתִי|I fear|Hab.3.2|a
חַזֵּק|strengthen|Nam.2.2|a
חָטָאוּ|they have sinned|Zep.1.17|a
לֶאֱסֹף|to gather|Zep.3.8|o
הַמִּשְׁתַּחֲוִים|those bow down|Zep.1.5|o
מִנְחָתִי|my offering|Zep.3.10|n
פִּנָּה|he has cleared away|Zep.3.15|a
הַנְּהָרוֹת|the rivers|Nam.1.4|n
תַּבִּיט|do you look at?|Hab.1.3|a
וַחֲמַס|and the violence of|Hab.2.8|n
וַתִּרְגַּז|and it trembled|Hab.3.16|a
בֹּזּוּ|plunder|Nam.2.10|a
נֹקֵם|avenging|Nam.1.2|o
חֵרְפוּ|they have reproached|Zep.2.8|a
יָשְׁרָה|it is upright|Hab.2.4|a
לְיֵשַׁע|for the salvation of|Hab.3.13|n
נָכְרִי|foreign|Zep.1.8|o
כִּחֵשׁ|it fails|Hab.3.17|a
פָּנַיִךְ|your face|Nam.2.2|n
וּלְשֵׁם|and a name|Zep.3.19|n
כֹּהֲנֶיהָ|its kohanim|Zep.3.4|n
נְבִיאֶיהָ|its prophets|Zep.3.4|n
דָּמָם|their blood|Zep.1.17|n
לְהַצִּילָם|to deliver them|Zep.1.18|o
לְנַהֲרֵי|of the rivers of|Zep.3.10|n
נִפְתָּחוּ|they have been opened|Nam.2.7|a
בְּהֵמוֹת|animals|Hab.2.17|n
בָּטַח|he relies|Hab.2.18|a
מַרְאֵיהֶן|their appearance|Nam.2.5|n
יֹצֵר|formed|Hab.2.18|o
יִשְׂמַח|he rejoices|Hab.1.15|a
לְצָרָיו|to his opponents|Nam.1.2|n
וְהַבִּיטוּ|and look|Hab.1.5|a
מְעַנַּיִךְ|afflicted you|Zep.3.19|o
וְתָמִיד|and continually|Hab.1.17|n
עֻזּוֹ|his strength|Hab.3.4|n
קִנְאָתִי|my jealousy|Zep.3.8|n
וּתְהִלָּתוֹ|and his praise|Hab.3.3|n
עֶבְרַת|the fury of|Zep.1.18|n
כַּעִוְרִים|like blind|Zep.1.17|o
יָשִׂישׂ|he will rejoice|Zep.3.17|a
טֹרֵף|tearing|Nam.2.13|o`,
`יְהוֹשֻׁעַ|Yehoshua|Hag.1.1|p
הֵמָּה|they|Mal.1.4|o
עֶשְׂרִים|twenty|Hag.1.15|o
בְּקוֹל|to the voice of|Hag.1.12|n
וּמִי|and who?|Mal.3.2|o
חֲמִשִּׁים|fifty|Hag.2.16|o
לַחֹדֶשׁ|of the month|Hag.1.1|n
מַשָּׂא|the oracle of|Mal.1.1|n
הָאֶחָד|the one|Mal.2.15|o
הֵן|there|Hag.2.12|o
רָע|evil|Mal.1.8|o
וַאֲמַרְתֶּם|and you say|Mal.1.2|a
עֵשָׂו|Esav|Mal.1.2|p
נַחֲלָתוֹ|his inheritance|Mal.1.3|n
שִׂימוּ|set|Hag.1.5|a
חַגַּי|Chaggai|Hag.1.1|p
תּוֹרָה|instruction|Hag.2.11|n
שִׁלַּחְתִּי|I have sent|Mal.2.4|a
הַגֶּפֶן|the vine|Hag.2.19|n
בְּעֵינֵיכֶם|in your view|Hag.2.3|n
אַלְמָנָה|a widow|Mal.3.5|n
שְׁלָחוֹ|he had sent him|Hag.1.12|a
אֲבֹתֵינוּ|our ancestors|Mal.2.10|n
לְיַעֲקֹב|to Yaakov|Mal.1.2|p
וּמָה|and what?|Hag.2.3|o
כַּפּוֹת|the soles of|Mal.3.21|n
אֱמָר|say|Hag.2.2|a
פַּחַת|the governor of|Hag.1.1|n
הַמִּצְוָה|the commandment|Mal.2.1|n
כֻּלּוֹ|all of it|Mal.3.9|n
מִנְחַת|the offering of|Mal.3.4|n
כְּאַיִן|as nothing|Hag.2.3|n
שְׁמַרְתֶּם|you have kept|Mal.3.7|a
וּמִלֵּאתִי|and I will fill|Hag.2.7|a
רִשְׁעָה|wickedness|Mal.1.4|n
פִּסֵּחַ|a lame|Mal.1.8|o
בְּתוֹכְכֶם|in midst of you|Hag.2.5|n
זִכְרוּ|remember|Mal.3.22|a
מַאֲכָל|food|Hag.2.12|n
לְשָׂבְעָה|to satiety|Hag.1.6|n
בֶּאֱמָרְכֶם|by saying you|Mal.1.7|o
מַרְעִישׁ|about to shake|Hag.2.6|o
דִּבְרֵיכֶם|your words|Mal.3.13|n
וְאָשׁוּבָה|so let me return|Mal.3.7|o
וְנִשְׁמַרְתֶּם|and you will take heed|Mal.2.15|a
נוֹרָא|feared|Mal.1.14|o
אָהֵב|he loves|Mal.2.11|a
הֵיכָלוֹ|his temple|Mal.3.1|n
הַדָּגָן|the grain|Hag.1.11|n
חָרֵב|desolate|Hag.1.4|o
זֵדִים|arrogant|Mal.3.15|o
פְּנֵיכֶם|your faces|Mal.2.3|n
דְּרָכַי|my ways|Mal.2.9|n
אֶפְתַּח|I will open|Mal.3.10|a
בֹּעֵר|burning|Mal.3.19|o
וְהִשְׁמַדְתִּי|and I will destroy|Hag.2.22|a
יֻסַּד|it was founded|Hag.2.18|a
אֶרְצֶה|I will accept|Mal.1.10|a
קַשׁ|stubble|Mal.3.19|n
אֵפֶר|ash|Mal.3.21|n
נֶעֶשְׂתָה|it has been done|Mal.2.11|a
וְלָקַחַת|and to take|Mal.2.13|o
בְּרוּחֲכֶם|in your spirit|Mal.2.15|n
סַרְתֶּם|you have turned aside|Mal.2.8|a
עֲבֹד|to serve|Mal.3.14|o
וַחֲזַק|and be strong|Hag.2.4|a
עֶת|a time|Hag.1.2|n
הַזֶּרַע|the seed|Hag.2.19|n
מְחַלְּלִים|profaning|Mal.1.12|o
נְעוּרֶיךָ|your youth|Mal.2.14|n
הַזַּיִת|the olive|Hag.2.19|n
הֵעִיד|he has testified|Mal.2.14|a
יִרְאֵי|fearing|Mal.3.16|o
לְתַנּוֹת|for the jackals of|Mal.1.3|n
חֶמְדַּת|the precious thing of|Hag.2.7|n
לַתְּשִׁיעִי|of the ninth|Hag.2.10|o
הָבִיאוּ|bring|Mal.3.10|a
בְּבָתֵּיכֶם|in your houses|Hag.1.4|n
וָאֶתְּנֵם|and I gave them|Mal.2.5|a
וּבִירוּשָׁלִָם|and in Yerushalayim|Mal.2.11|p
בֵּינְךָ|between you|Mal.2.14|o
וּמִשְׁפָּטִים|and judgments|Mal.3.22|n
יִבְנוּ|they will build|Mal.1.4|a
לְחַלֵּל|to profane|Mal.2.10|o
וְתוֹרָה|and instruction|Mal.2.7|n
וְהַתְּאֵנָה|and the fig tree|Hag.2.19|n
חֻקִּים|statutes|Mal.3.22|n
בַּשְּׁבִיעִי|in the seventh|Hag.2.1|o
וְאָרוּר|and cursed|Mal.1.14|o
הַתִּירוֹשׁ|the new wine|Hag.1.11|n
כְּעֶגְלֵי|like the calves of|Mal.3.20|n`,
`לְךָ|to you|Zec.3.7|o
וְאָמַרְתָּ|and you will say|Zec.1.3|a
וְהָיוּ|and they will be|Zec.2.13|a
רֹאשׁוֹ|his head|Zec.2.4|n
אֶהְיֶה|I will become|Zec.2.9|a
יָבֹאוּ|they will come|Zec.6.15|a
אַדְמַת|the land of|Zec.2.16|n
דְּבָרַי|my words|Zec.1.6|n
וַיִּתְּנוּ|and they gave|Zec.7.11|a
לְעָם|a people|Zec.2.15|n
שְׁתֵּי|two|Zec.4.12|n
בְּתוֹכֵךְ|in midst of you|Zec.2.14|n
הַדֹּבֵר|who was speaking|Zec.1.9|o
תֵּלֵךְ|you will walk|Zec.3.7|a
וּבָאתָ|and you will go|Zec.6.10|a
וְשִׁבְעָה|and seven|Zec.4.2|n
הָאֵיפָה|the ephah|Zec.5.6|n
וְיָשַׁב|and he will sit|Zec.6.13|a
וָאֶשָּׂא|and I lifted up|Zec.2.1|a
הָרָעִים|evil|Zec.1.4|o
הָרִאשֹׁנִים|former|Zec.1.4|o
מִדָּה|measurement|Zec.2.5|n
וִיהוֹשֻׁעַ|and Yehoshua|Zec.3.3|p
זְכַרְיָה|Zecharyah|Zec.1.1|p
בְּהֵיכַל|in the temple of|Zec.6.14|n
מִשְׁמַרְתִּי|my charge|Zec.3.7|n
הַשְּׁמִינִי|eighth|Zec.1.1|o
הַלָּז|this|Zec.2.8|o
מִשְּׁמוֹעַ|from hearing|Zec.7.11|o
וְהַנְּבִאִים|and the prophets|Zec.1.5|n
וָאַעַן|and I answered|Zec.4.4|a
רָחְבָּהּ|its breadth|Zec.2.6|n
מִדַּרְכֵיכֶם|from your ways|Zec.1.4|n
יְמִין|the right of|Zec.4.11|n
וְשָׁכַנְתִּי|and I will dwell|Zec.2.14|a
הָרְבִעִית|fourth|Zec.6.3|o
קֶצֶף|wrath|Zec.7.12|n
וּבָנָה|and he will build|Zec.6.12|a
מְגִלָּה|a scroll|Zec.5.1|n
גֵּר|stranger|Zec.7.10|n
חֶמְדָּה|desire|Zec.7.14|n
וְעָרֶיהָ|and its cities|Zec.7.7|n
וְיָדַעַתְּ|and you will know|Zec.2.15|a
רֹאשָׁהּ|its top|Zec.4.2|n
כָּמוֹהָ|according to it|Zec.5.3|o
וּבַמֶּרְכָּבָה|and with the chariot|Zec.6.2|n
וּמֵאֵת|and from with|Zec.6.10|o
סְבִיבֹתֶיהָ|around it|Zec.7.7|n
כְּפִי|according to the mouth of|Zec.2.4|n
וּבָחַר|and he will choose|Zec.1.17|a
הַקְּרָנוֹת|the horns|Zec.2.2|n
הַס|hush|Zec.2.17|a
מִשְּׁנָתוֹ|from his sleep|Zec.4.1|n
וְהַנֶּגֶב|and the Negev|Zec.7.7|p
לַשָּׁקֶר|to falsehood|Zec.5.4|n
קַרְנוֹת|the horns of|Zec.2.4|n
לְהַקְשִׁיב|to pay attention|Zec.7.11|o
רָנִּי|shout for joy|Zec.2.14|a
וְקָו|and a measuring-line|Zec.1.16|n
הִתְהַלַּכְנוּ|we have gone about|Zec.1.11|a
וַיַּרְאֵנִי|and he showed me|Zec.2.3|a
יוֹצְאוֹת|going forth|Zec.5.9|o
יֹצְאוֹת|coming forth|Zec.6.1|o
יִקְרְאוּ|they called|Zec.7.13|a
כַּמָּה|how much?|Zec.2.6|o
הָעֹמֵד|who was standing|Zec.1.10|o
הַבְּגָדִים|the garments|Zec.3.4|n
זֵרוּ|they scattered|Zec.2.2|a
נִקָּה|he will be purged|Zec.5.3|a
וַיָּעַד|and he admonished|Zec.3.6|a
מֵהִתְיַצֵּב|from when presented themselves|Zec.6.5|o
עָפָה|flying|Zec.5.1|o
וְיָתוֹם|and fatherless|Zec.7.10|n
תִּשְׁמְעוּן|you will listen|Zec.6.15|a
וְעֹמֵד|and standing|Zec.3.3|o
יִבָּנֶה|it will be rebuilt|Zec.1.16|a
עֲוֹנֶךָ|your iniquity|Zec.3.4|n
מֻצָּל|plucked out|Zec.3.2|o
חֲצֵרָי|my courts|Zec.3.7|n
וּלְכָבוֹד|and glory|Zec.2.9|n
תַּחְשְׁבוּ|you plan|Zec.7.10|a
לָבֻשׁ|clothed|Zec.3.3|o
מַרְכָּבוֹת|chariots|Zec.6.1|n
חֶלְקוֹ|his portion|Zec.2.16|n
וְעָנִי|and poor|Zec.7.10|o
חָרָשִׁים|craftsmen|Zec.2.3|n`,
`וְאֶל|and to|Zec.10.10|o
רַבִּים|many|Zec.8.22|o
מִצְרָיִם|Egypt|Zec.14.19|p
יָבוֹא|he will come|Zec.9.9|a
הַנְּבִיאִים|the prophets|Zec.8.9|n
בַּיָּמִים|in the days|Zec.8.6|n
בְּנֵיהֶם|their children|Zec.10.9|n
וּבָאוּ|and they will come|Zec.8.22|a
לָבֶטַח|to security|Zec.14.11|n
בִּיהוּדָה|in Yehudah|Zec.9.7|p
בַּיָּם|in the sea|Zec.9.4|n
חֵן|favor|Zec.12.10|n
קָרָאתִי|I called|Zec.11.7|a
מֵרֹב|from the abundance of|Zec.8.4|n
סוּס|horse|Zec.12.4|n
מִפִּי|from the mouth of|Zec.8.9|n
מִשְׁפַּחַת|the clan of|Zec.12.12|n
תֵּשֵׁב|it will remain|Zec.9.5|a
לָיְלָה|night|Zec.14.7|n
יֵצְאוּ|they will go out|Zec.14.8|a
הַיּוֹצֵר|the potter|Zec.11.13|n
רַבּוֹת|many|Zec.8.20|o
יְדַבֵּרוּ|they speak|Zec.10.2|a
וּמָלְאוּ|and they will be full|Zec.9.15|a
לִשְׁאֵרִית|to the remnant of|Zec.8.11|n
הַתְּרָפִים|the teraphim|Zec.10.2|n
בַּגּוֹלָה|in exile|Zec.14.2|n
חֲמוֹר|a donkey|Zec.9.9|n
יִפְקֹד|he will visit|Zec.11.16|a
בָּעַמִּים|among the peoples|Zec.10.9|n
שְׁמוֹת|the names of|Zec.13.2|n
הַבָּתִּים|the houses|Zec.14.2|n
מִבֵּין|from between|Zec.9.7|o
אוֹשִׁיעַ|I will save|Zec.8.13|a
בְּשָׂרוֹ|its flesh|Zec.14.12|n
קִנֵּאתִי|I am jealous|Zec.8.2|a
וּבְנֵיהֶם|and their children|Zec.10.7|n
מַגִּיד|declaring|Zec.9.12|o
בְּקִרְבֵּךְ|in your midst|Zec.14.1|n
אֶרֶז|a cedar|Zec.11.2|n
בַּחוּרִים|young men|Zec.9.17|n
וְשָׁפַכְתִּי|and I will pour out|Zec.12.10|a
וְיָשְׁבָה|and it will remain|Zec.12.6|a
בְּלִבָּם|in their heart|Zec.12.5|n
מִשְׁפָּחוֹת|clans|Zec.12.12|n
לְהֵיטִיב|to do good to|Zec.8.15|o
פִּרְיָהּ|its fruit|Zec.8.12|n
חַג|the festival of|Zec.14.16|n
מִשְׁנֶה|double|Zec.9.12|n
הָאַחֲרוֹן|western|Zec.14.8|o
וְהַר|and the mountain of|Zec.8.3|n
כֶּעָפָר|like dust|Zec.9.3|n
עֶרֶב|evening|Zec.14.7|n
הַקַּדְמוֹנִי|eastern|Zec.14.8|o
הַהֲרֵגָה|slaughter|Zec.11.4|n
וְצוֹם|and the fast of|Zec.8.19|n
נֵלְכָה|let us go|Zec.8.21|o
שַׁבְתִּי|I have returned|Zec.8.3|a
תֵּאָכֵל|it will be consumed|Zec.9.4|a
מֵאֶפְרַיִם|from Efrayim|Zec.9.10|p
אֶרְעֶה|I will shepherd|Zec.11.9|a
שִׁפְטוּ|judge|Zec.8.16|a
נֹטֶה|stretched out|Zec.12.1|o
וְרֹכְבוֹ|and its rider|Zec.12.4|o
לְהָרַע|to do harm|Zec.8.14|o
תִּיבָשׁ|it will wither|Zec.11.17|a
שְׂמֹאול|left|Zec.12.6|n
יָתֵד|a peg|Zec.10.4|n
יָגֵן|he will defend|Zec.9.15|a
וְעָמְדוּ|and they will stand|Zec.14.4|a
וְנִשְׁאַר|and it will be left|Zec.9.7|a
יִתְהַלָּכוּ|they will go about|Zec.10.12|a
וְהַשָּׁלוֹם|and peace|Zec.8.19|n
בְּדַם|by the blood of|Zec.9.11|n
וְהוֹשִׁיעָם|and he will deliver them|Zec.9.16|a
וְהוֹשִׁיעַ|and he will save|Zec.12.7|a
וָאֶרְעֶה|and I shepherded|Zec.11.7|a
וְנַסְתֶּם|and you will flee|Zec.14.5|a
מִשְׁפָּחֹת|clans|Zec.12.14|n
וְהֹבִישׁוּ|and they will put to shame|Zec.10.5|a
תִּגְדַּל|it will be great|Zec.12.7|a
וּלְשִׂמְחָה|and gladness|Zec.8.19|n
יִגֹּף|he will strike|Zec.14.12|a
וָאֶגְדַּע|and I cut up|Zec.11.10|a
שְׂכַר|the wage of|Zec.8.10|n
שְׂכָרִי|my wage|Zec.11.12|n
כְּדָוִיד|like David|Zec.12.8|p
וְשַׂמְתִּיךְ|and I will make you|Zec.9.13|a
אֶעֱנֶה|I will answer|Zec.13.9|a
וְהֶחֱזִיקוּ|and they will take hold|Zec.8.23|a
רְעֵה|shepherd|Zec.11.4|a
וְאֻסַּף|and it will be gathered|Zec.14.14|a
בִּלְבַבְכֶם|in your heart|Zec.8.17|n
יִזָּכְרוּ|they will be remembered|Zec.13.2|a
הַמִּשְׁפָּחוֹת|the clans|Zec.12.14|n
אֲקַבְּצֵם|I will gather them|Zec.10.10|a
וּבְשַׂר|and the flesh of|Zec.11.16|n
וְחֵמָה|and rage|Zec.8.2|n
לְחַלּוֹת|to entreat|Zec.8.21|o
רֹכְבֵי|riders of|Zec.10.5|o
וְחָנִיתִי|and I will encamp|Zec.9.8|a
זְרוֹעוֹ|his arm|Zec.11.17|n
יַגִּיעַ|it will reach|Zec.14.5|a
וּלְבָנוֹן|and Levanon|Zec.10.10|p
וְיֹסֵד|and founded|Zec.12.1|o
שִׁנָּיו|its teeth|Zec.9.7|n
וְצִידוֹן|and Tzidon|Zec.9.2|p
יֶאְשָׁמוּ|they will be held guilty|Zec.11.5|a
עֲצוּמִים|mighty|Zec.8.22|o
וּבְחַנְתִּים|and I will test them|Zec.13.9|a`
];
const naviPhrases = [
`לַחְפֹּר אֶת הָאָרֶץ|2|to spy out/·/the land|Jos.2.2
וַיְהִי כַּאֲשֶׁר תַּמּוּ כָל הַגּוֹי|4|and it was/just when/they had finished/all/the nation|Jos.5.8
נְשֵׁיכֶם טַפְּכֶם וּמִקְנֵיכֶם|1|your wives/your little one/and your livestock|Jos.1.14
לְבִלְתִּי הַרְאוֹתָם אֶת הָאָרֶץ|0|to not/to let to see them/·/the land|Jos.5.6
וְאֶל כָּל אֲשֶׁר תִּשְׁלָחֵנוּ|3|and to/every/where/you will send us|Jos.1.16
שִׁבְטֵי בְנֵי יִשְׂרָאֵל|1|the tribes of/the people of/Yisrael|Jos.4.8
וַיַּעֲבִרוּם עִמָּם אֶל הַמָּלוֹן|0|and they took them over/with them/to/the lodging place|Jos.4.8
וַתֹּאמֶר לָהֶם הָהָרָה לֵּכוּ|0|and she said/to them/to the hill country/go|Jos.2.16
הָלְכוּ בְנֵי יִשְׂרָאֵל בַּמִּדְבָּר|0|they had walked/the people of/Yisrael/in the wilderness|Jos.5.6
וְכֹל אֲשֶׁר יִהְיֶה אִתָּךְ בַּבַּיִת|2|and every/who/he will be/with you/in the house|Jos.2.19
תִּהְיֶה זֹאת אוֹת|0|it may be/this/a sign|Jos.4.6
כַּאֲשֶׁר יָרְאוּ אֶת מֹשֶׁה|1|just as/they had feared/·/Moshe|Jos.4.14
וְלֹא הָיָה בָם עוֹד רוּחַ|1|and not/it was/in them/still/spirit|Jos.5.1
כִּי לֹא עֲבַרְתֶּם בַּדֶּרֶךְ|2|for/not/you have passed/in the way|Jos.3.4
פֶּן יִפְגְּעוּ בָכֶם|1|lest/they should meet/you|Jos.2.16
וַיִּשְׂאוּ אֶת אֲרוֹן הַבְּרִית|0|and they lifted up/·/the holy ark of/the covenant|Jos.3.6
לְכוּ רְאוּ אֶת הָאָרֶץ|0|go/see/·/the land|Jos.2.1
שְׂאוּ אֶת אֲרוֹן הַבְּרִית|0|lift up/·/the holy ark of/the covenant|Jos.3.6
וְעַד הַיָּם הַגָּדוֹל|1|and to/the sea/great|Jos.1.4
וַיְצַוּוּ אֶת הָעָם לֵאמֹר|2|and they commanded/·/the people/saying|Jos.3.3`,
`לָתֵת לָכֶם אֶת כָּל הָאָרֶץ|4|to give/to you/·/all/the land|Jos.9.24
וְלֹא הָיָה בָהֶם יָדַיִם לָנוּס|1|and not/it was/in them/hands/to flee|Jos.8.20
וְתֶן לוֹ תוֹדָה|0|and give/to him/confession|Jos.7.19
אֵת אֲשֶׁר עָשָׂה יְהוֹשֻׁעַ לִירִיחוֹ|3|·/which/he had done/Yehoshua/to Yericho|Jos.9.3
לָבוֹא אֶל עָרֵיהֶם|2|to go/into/their cities|Jos.10.19
וְהַפְקִידוּ עָלֶיהָ אֲנָשִׁים|2|and appoint/it over/men|Jos.10.18
אַל תֶּרֶף יָדֶיךָ|1|may not/you let drop/your hands|Jos.10.6
וַיַּעֲלוּ מִן הָעָם שָׁמָּה|2|and they went up/some of/the people/there|Jos.7.4
וְלֹא יֻכְלוּ בְּנֵי יִשְׂרָאֵל|2|and not/they are able/the people of/Yisrael|Jos.7.12
אִם לֹא תַשְׁמִידוּ הַחֵרֶם|2|if/not/you will destroy/the devoted thing|Jos.7.12
וַיֵּלְכוּ אֶל הַמַּאְרָב|0|and they went/to/the ambush|Jos.8.9
רַק בַּיּוֹם הַהוּא|1|only/on the day/that|Jos.6.15
וְלֹא יִהְיֶה עָלֵינוּ קֶצֶף|1|and not/it will be/towards us/wrath|Jos.9.20
וַיִּהְיוּ תְּלוּיִם עַל הָעֵצִים|0|and they were/hanged/on/the trees|Jos.10.26
וַיְבִאוּם אֶל יְהוֹשֻׁעַ|0|and they brought them/to/Yehoshua|Jos.7.23
וְאֶת כָּל הַנֶּפֶשׁ אֲשֶׁר בָּהּ|2|·/every/person/who/in it|Jos.10.28
וְגַם לָקְחוּ מִן הַחֵרֶם|3|and also/they have taken/some of/the devoted thing|Jos.7.11
כַּאֲשֶׁר עָשָׂה לִירִיחוֹ וּלְמַלְכָּהּ|3|just as/he had done/to Yericho/and to its king|Jos.10.1
אֲנַחְנוּ נִשְׁבַּעְנוּ לָהֶם|1|we/we have sworn an oath/to them|Jos.9.19
וּנְעָלוֹת בָּלוֹת וּמְטֻלָּאוֹת בְּרַגְלֵיהֶם|0|and sandals/worn out/and patched/on their feet|Jos.9.5`,
`וְעָרִים גְּדֹלוֹת בְּצֻרוֹת|0|and cities/large/fortified|Jos.14.12
לֹא הָיוּ לוֹ בָּנִים|1|not/they belonged/to him/sons|Jos.17.3
לֹא הָיְתָה עִיר|2|not/it was/a city|Jos.11.19
מַדּוּעַ נָתַתָּה לִּי נַחֲלָה|1|why?/have you given/to me/an inheritance|Jos.17.14
זֶה גְּבוּל בְּנֵי יְהוּדָה סָבִיב|1|this/the border of/the descendants of/Yehudah/around|Jos.15.12
עָרֵי מַמְלְכוּת עוֹג|1|the cities of/the kingdom of/Og|Jos.13.31
וְלִפְנֵי הַנְּשִׂיאִים לֵאמֹר|0|and before/the leaders/saying|Jos.17.4
וּמִכֹּל הַר יְהוּדָה|2|and from all/the hill country of/Yehudah|Jos.11.21
כִּי אִם עָרִים לָשֶׁבֶת|2|that/except/cities/to dwell in|Jos.14.4
וְאֵת כָּל מַלְכֵיהֶם לָכַד|3|·/all/their kings/he captured|Jos.11.17
וְכֹל עָרֵי הַמִּישֹׁר|1|and all/the cities of/the plain|Jos.13.21
כִּי רֶכֶב בַּרְזֶל לוֹ|1|for/the chariotry of/iron/to him|Jos.17.18
וַיְדַבְּרוּ בְּנֵי יוֹסֵף|2|and they spoke/the descendants of/Yosef|Jos.17.14
אֲשֶׁר נָתַן לָהֶם מֹשֶׁה|3|which/he had given/to them/Moshe|Jos.13.8
וַיְהִי הַגּוֹרָל לְמַטֵּה מְנַשֶּׁה|0|and it belonged/the lot/to the tribe of/Menashe|Jos.17.1
וַיֹּאמֶר אֲלֵיהֶם יְהוֹשֻׁעַ|0|and he said/to them/Yehoshua|Jos.17.15
וַיַּעַשׂ לָהֶם יְהוֹשֻׁעַ|0|and he did/to them/Yehoshua|Jos.11.9
עֹלֶה מִירִיחוֹ בָּהָר|1|going up/from Yericho/in the hill country|Jos.16.1
אֵת גֻּלֹּת עִלִּיּוֹת|1|·/springs/upper|Jos.15.19
וְהָיוּ תֹּצְאוֹת הַגְּבוּל|1|and they are/the extremities of/the territory|Jos.15.11`,
`וּבֵין דֹּרוֹתֵינוּ אַחֲרֵינוּ|1|and between/our generations/after us|Jos.22.27
נַחֲלַת מַטֵּה בְנֵי שִׁמְעוֹן|3|the inheritance of/the tribe of/the descendants of/Shimon|Jos.19.8
וְלֹא יַסְגִּרוּ אֶת הָרֹצֵחַ|1|and not/they will deliver up/·/the killer|Jos.20.5
לְמַטֵּה בְנֵי שִׁמְעוֹן|2|for the tribe of/the descendants of/Shimon|Jos.19.1
וְהַטּוּ אֶת לְבַבְכֶם|0|and turn/·/your heart|Jos.24.23
תְּנוּ לָכֶם אֶת עָרֵי הַמִּקְלָט|4|assign/for yourselves/·/the cities of/refuge|Jos.20.2
לְהוֹרִישׁ אֶת הַגּוֹיִם הָאֵלֶּה|2|to dispossess/·/the nations/these|Jos.23.13
נַחֲלַת מַטֵּה בְנֵי יִשָּׂשכָר|0|the inheritance of/the tribe of/the descendants of/Yissachar|Jos.19.23
וְאֶלְעָזָר בֶּן אַהֲרֹן|0|and Elazar/son of/Aharon|Jos.24.33
אֶל אֶרֶץ הַגִּלְעָד|2|to/the land of/Gilad|Jos.22.13
וַיֹּאמֶר יְהוֹשֻׁעַ אֶל הָעָם|3|and he said/Yehoshua/to/the people|Jos.24.22
וַאֲשֶׁר עָשָׂה לְעֵינֵינוּ|2|and who/he did/to our eyes|Jos.24.17
מֵחֲצִי מַטֵּה מְנַשֶּׁה|2|from half of/the tribe of/Menashe|Jos.21.27
אֶת עִיר מִקְלַט הָרֹצֵחַ|1|·/the city of/the refuge of/the killer|Jos.21.38
אִישׁ אֶחָד מִכֶּם|0|a man/one/of you|Jos.23.10
וִידַעְתֶּם בְּכָל לְבַבְכֶם וּבְכָל נַפְשְׁכֶם|3|and you know/with all/your heart/and with all/your being|Jos.23.14
קֵדְמָה מִזְרַח הַשֶּׁמֶשׁ|1|east -ward/the rising of/the sun|Jos.19.12
וְאֶל רָאשֵׁי אֲבוֹת הַמַּטּוֹת|3|and to/the leaders of/the fathers of/the tribes|Jos.21.1
בִּבְנֹתְכֶם לָכֶם מִזְבֵּחַ|2|when you build/for yourselves/an altar|Jos.22.19
אֶת הָאֹתוֹת הַגְּדֹלוֹת הָאֵלֶּה|1|·/the signs/great/these|Jos.24.17`,
`וַיְהִי כַּאֲשֶׁר כִּלָּה|0|and it was/just when/he had finished|Jdg.3.18
וַתֹּאמֶר דְּבֹרָה אֶל בָּרָק קוּם|0|and she said/Devorah/to/Barak/arise|Jdg.4.14
וַיַּקְרֵב אֶת הַמִּנְחָה|2|and he brought near/·/the tribute|Jdg.3.17
וְאֶת כָּל הָעָם|2|·/all/the people|Jdg.4.13
וְלֹא שְׁמַעְתֶּם בְּקֹלִי|2|and not/you have listened/to my voice|Jdg.2.2
רָדַף אַחֲרֵי הָרֶכֶב וְאַחֲרֵי הַמַּחֲנֶה|2|he pursued/after/the chariotry/and after/the army|Jdg.4.16
וְהָיוּ לָכֶם לְצִדִּים|0|and they will become/for you/sides|Jdg.2.3
וַעֲשֶׂרֶת אֲלָפִים אִישׁ|1|and ten/thousand/man|Jdg.4.14
יַעַן אֲשֶׁר עָבְרוּ הַגּוֹי הַזֶּה|3|because/that/they have transgressed/the nation/this|Jdg.2.20
וַיִּתֶּן לָהּ כָּלֵב|2|and he gave/to her/Kalev|Jdg.1.15
אֵת גֻּלֹּת עִלִּית|1|·/springs/upper|Jdg.1.15
וְהִנֵּה אֵינֶנּוּ פֹתֵחַ|1|and there/he not/opening|Jdg.3.25
וְכֹל יְמֵי הַזְּקֵנִים|0|and all/the days of/the old|Jdg.2.7
וַיַּזְעֵק סִיסְרָא אֶת כָּל רִכְבּוֹ|0|and he summoned/Sisera/·/all/his chariotry|Jdg.4.13
וַיָּבֹא גַם הַנִּצָּב אַחַר הַלַּהַב|0|and it went/also/the hilt/after/the blade|Jdg.3.22
אֲשֶׁר נִשְׁבַּעְתִּי לַאֲבֹתֵיכֶם|2|which/I swore/to your ancestors|Jdg.2.1
וַיִּשְׁאֲלוּ בְּנֵי יִשְׂרָאֵל|2|and they enquired/the people of/Yisrael|Jdg.1.1
רַק אֲשֶׁר לְפָנִים|2|only/which/before|Jdg.3.2
מַה זֹּאת עֲשִׂיתֶם|2|what?/this/have you done|Jdg.2.2
וַיָּסַר אֵלֶיהָ הָאֹהֱלָה|0|and he turned aside/to her/to the tent|Jdg.4.18`,
`אָז יְרַד שָׂרִיד|2|then/he went down/survivor|Jdg.5.13
וְכֹל אֲשֶׁר יִכְרַע עַל בִּרְכָּיו|4|and every/who/he will bow down/on/his knees|Jdg.7.5
וַיִּתְקְעוּ שְׁלֹשׁ מֵאוֹת הַשּׁוֹפָרוֹת|2|and they gave a blast/three/hundred/the trumpets|Jdg.7.22
וּתְקַעְתֶּם בַּשּׁוֹפָרוֹת גַּם אַתֶּם|0|and you will give a blast/on the trumpets/also/you|Jdg.7.18
וְעַל כָּל הָאָרֶץ|2|and on/all/the ground|Jdg.6.40
כִּי תוֹשִׁיעַ בְּיָדִי אֶת יִשְׂרָאֵל|2|that/you will deliver/by my hand/·/Yisrael|Jdg.6.37
כִּי הֵם וּמִקְנֵיהֶם יַעֲלוּ וְאָהֳלֵיהֶם|4|for/they/and their livestock/they came up/and their tents|Jdg.6.5
וַיּוֹרֶד אֶת הָעָם|0|and he brought down/·/the people|Jdg.7.5
וְלֹא זָכְרוּ בְּנֵי יִשְׂרָאֵל|2|and not/they remembered/the people of/Yisrael|Jdg.8.34
לֵךְ בְּכֹחֲךָ זֶה|1|go/in your strength/this|Jdg.6.14
אֶל קְצֵה הַחֲמֻשִׁים|1|to/the edge of/those arrayed for battle|Jdg.7.11
כִּי נָשִׁים רַבּוֹת|1|for/wives/many|Jdg.8.30
וַיִּקְרָא לוֹ בַיּוֹם הַהוּא|0|and someone called/him/on the day/that|Jdg.6.32
וַיָּרָץ כָּל הַמַּחֲנֶה וַיָּרִיעוּ|2|and it ran/all/the army/and they shouted in distress|Jdg.7.21
וְלָקַחְתָּ אֶת הַפָּר הַשֵּׁנִי|0|and you will take/·/the young bull/second|Jdg.6.26
הוּא יֵלֵךְ אִתָּךְ|1|he/he will go/with you|Jdg.7.4
אֲשֶׁר יָרִיב לוֹ יוּמַת|3|who/he will conduct a case/for him/he will be put to death|Jdg.6.31
וַיִּזְעֲקוּ בְנֵי יִשְׂרָאֵל|0|and they cried out/the people of/Yisrael|Jdg.6.6
אֲנַסֶּה נָּא רַק הַפַּעַם בַּגִּזָּה|0|let me put to test/please/only/this time/by the fleece|Jdg.6.39
וַיָּשֶׂם אֶת שְׁמוֹ|2|and he made/·/his name|Jdg.8.31`,
`עַל שִׁבְעִים עֲיָרִם|2|on/seventy/donkeys|Jdg.12.14
וְלָמָה עֲלִיתֶם אֵלַי הַיּוֹם הַזֶּה|1|and why?/have you come up/against me/the day/this|Jdg.12.3
עַל רָאשֵׁי הֶהָרִים|1|on/the tops of/the mountains|Jdg.9.25
וּמַדּוּעַ לֹא הִצַּלְתֶּם|2|and why?/not/did you recover|Jdg.11.26
וַיִּתְּנוּ לוֹ שִׁבְעִים כֶּסֶף|0|and they gave/to him/seventy/silver|Jdg.9.4
וּמִן בְּנֵי עַמּוֹן|2|and from/the people of/Ammon|Jdg.10.11
אִם לֹא כִדְבָרְךָ|2|if/not/according to your word|Jdg.11.10
בְּאָזְנֵי כָּל בַּעֲלֵי שְׁכֶם|0|in the ears of/all/the citizens of/Shechem|Jdg.9.3
וְלֹא הוֹשַׁעְתֶּם אוֹתִי|1|and not/you delivered/me|Jdg.12.2
וַיֶּחֱצֵם לִשְׁלֹשָׁה רָאשִׁים|2|and he divided them/into three/companies|Jdg.9.43
וַיִּבְגְּדוּ בַעֲלֵי שְׁכֶם|2|and they dealt treacherously/the citizens of/Shechem|Jdg.9.23
וְלֹא שָׁמַע מֶלֶךְ אֱדוֹם|3|and not/he listened/the king of/Edom|Jdg.11.17
עַל גַּג הַמִּגְדָּל|2|on/the roof of/the tower|Jdg.9.51
וַיִּגַּשׁ עַד פֶּתַח הַמִּגְדָּל|2|and he drew near/to/the entrance of/the tower|Jdg.9.52
וַיִּתְלַקְּטוּ אֶל יִפְתָּח אֲנָשִׁים רֵיקִים|0|and they joined themselves/to/Yiftach/men/unprincipled|Jdg.11.3
וּשְׁלֹשִׁים בָּנוֹת שִׁלַּח הַחוּצָה|1|and thirty/daughters/he sent away/to the outside|Jdg.12.9
בֵּין בְּנֵי יִשְׂרָאֵל|2|between/the people of/Yisrael|Jdg.11.27
וַיֹּאמֶר הָאָטָד אֶל הָעֵצִים|1|and it said/the thorn bush/to/the trees|Jdg.9.15
וַיָּנֻסוּ שָׁמָּה כָּל הָאֲנָשִׁים וְהַנָּשִׁים|3|and they fled/to there/all/the men/and the women|Jdg.9.51
וַיֵּאָסְפוּ בְּנֵי יִשְׂרָאֵל|2|and they gathered/the people of/Yisrael|Jdg.10.17`,
`קוּמָה וְנַעֲלֶה עֲלֵיהֶם|0|arise/so we may go up/on them|Jdg.18.9
וַיִּקַּח אֶת הָאֵפוֹד|0|and he took/·/the ephod|Jdg.18.20
וַיֵּלֶךְ הָאִישׁ מֵהָעִיר|1|and he went/the man/from the city|Jdg.17.8
לֶאֱסוֹר אֶת שִׁמְשׁוֹן עָלִינוּ|3|to bind/·/Shimshon/we have come up|Jdg.15.10
וּמָנוֹחַ וְאִשְׁתּוֹ רֹאִים|1|and Manoach/and his wife/looking|Jdg.13.20
וַיּוֹרִידוּ אוֹתוֹ עַזָּתָה|2|and they brought down/him/to Azzah|Jdg.16.21
וַיָּבֹא אֶל הָאִישׁ|2|and he came/to/the man|Jdg.13.11
וַיַּבְעֶר אֵשׁ בַּלַּפִּידִים|0|and he kindled/fire/on the torches|Jdg.15.5
אֶת שֶׁבַע מַחְלְפוֹת רֹאשִׁי|3|·/seven/the plaits of/my head|Jdg.16.13
וַיֹּאמְרוּ אֶל אֲחֵיהֶם|2|and they said/to/their brothers|Jdg.18.14
וַיֹּאמְרוּ לוֹ לֶאֱסָרְךָ יָרַדְנוּ|3|and they said/to him/to bind you/we have come down|Jdg.15.12
וַיְהִי בַּיּוֹם הַשְּׁבִיעִי|1|and it was/on the day/seventh|Jdg.14.17
וַיַּגֵּד לְאָבִיו וּלְאִמּוֹ|0|and he told/to his father/and to his mother|Jdg.14.2
עַד בֵּית מִיכָה|2|to/the house of/Michah|Jdg.18.13
בִּשְׁנַיִם עֲבֹתִים חֲדָשִׁים|0|with two/ropes/new|Jdg.15.13
וַתְּיַשְּׁנֵהוּ עַל בִּרְכֶּיהָ|0|and she made sleep him/on/her knees|Jdg.16.19
וַיְהִי כְּכַלֹּתוֹ לְדַבֵּר|0|and it was/when he finished/to speak|Jdg.15.17
וַיָּקָם בַּחֲצִי הַלַּיְלָה|0|and he arose/in the middle of/the night|Jdg.16.3
וְשֵׁשׁ מֵאוֹת הָאִישׁ|0|and six/hundred/the man|Jdg.18.17
וַתִּקְרָא אֶת שְׁמוֹ|0|and she called/·/his name|Jdg.13.24`,
`וַיָּבִיאוּ אֶת הַנַּעַר|2|and they brought/·/the lad|1Sa.1.25
וַיַּךְ אֶת אַנְשֵׁי הָעִיר|0|and he struck/·/the men of/the city|1Sa.5.9
וְהִתְהַלֵּךְ לִפְנֵי מְשִׁיחִי|0|and he will walk about/before/my anointed|1Sa.2.35
אוֹ בַקַּלַּחַת אוֹ בַפָּרוּר|3|or/in the caldron/or/in the pot|1Sa.2.14
וַיַּכּוּ בַמַּעֲרָכָה בַּשָּׂדֶה|1|and they struck down/in the battle line/in the field|1Sa.4.2
וַיֹּאמֶר לֹא קָרָאתִי|2|and he said/not/I summoned|1Sa.3.5
וְהָיָה כִּי הִרְבְּתָה|2|and it was/that/she had increased|1Sa.1.12
וְאָמַר לֹא כִּי עַתָּה תִתֵּן|4|and he said/no/that/now/you will give|1Sa.2.16
יִתֵּן מָנָה אַחַת|1|he gave/a portion/one|1Sa.1.5
תִּמְצָא שִׁפְחָתְךָ חֵן|0|may she find/your maidservant/favor|1Sa.1.18
וְטֶרֶם יִגָּלֶה אֵלָיו|1|and not yet/it was revealed/to him|1Sa.3.7
מֶה קוֹל הֶהָמוֹן|2|what?/the sound of/the uproar|1Sa.4.14
וּמְעִיל קָטֹן תַּעֲשֶׂה לּוֹ אִמּוֹ|2|and a robe/small/she made/for him/his mother|1Sa.2.19
אִם תְּכַחֵד מִמֶּנִּי דָּבָר|3|if/you will hide/from me/a word|1Sa.3.17
לְכַלּוֹת אֶת עֵינֶיךָ|2|to cause to fail/·/your eyes|1Sa.2.33
שְׂבֵעִים בַּלֶּחֶם נִשְׂכָּרוּ|2|satisfied/for food/they hire themselves out|1Sa.2.5
וְזֶה לְּךָ הָאוֹת|2|and this/for you/the sign|1Sa.2.34
וּשְׁנֵי בְנֵי עֵלִי מֵתוּ|0|and two/sons of/Eli/they died|1Sa.4.11
כַּאֲשֶׁר בִּלְבָבִי וּבְנַפְשִׁי|2|according to which/in my heart/and in my soul|1Sa.2.35
וַיָּשֻׁבוּ וַיָּבֹאוּ אֶל בֵּיתָם|1|and they returned/and they went/to/their house|1Sa.1.19`,
`יָקֵל אֶת יָדוֹ מֵעֲלֵיכֶם|0|he will lighten/·/his hand/from with you|1Sa.6.5
וַיִּגְבַּהּ מִכָּל הָעָם|0|and he was tall/more than all/the people|1Sa.10.23
אֶל כָּל בֵּית יִשְׂרָאֵל לֵאמֹר|2|to/all/the house of/Yisrael/saying|1Sa.7.3
וַיַּעֲשׂוּ הָאֲנָשִׁים כֵּן|1|and they did/the men/thus|1Sa.6.10
אֵת מִשְׁפַּט הַמְּלֻכָה|1|·/the right of/the kingship|1Sa.10.25
אִם בְּכָל לְבַבְכֶם|2|if/with all/your heart|1Sa.7.3
וּנְתַתֶּם אֹתוֹ אֶל הָעֲגָלָה|3|and you will put/it/into/the cart|1Sa.6.8
כִּי מַגֵּפָה אַחַת לְכֻלָּם|2|for/a plague/one/to all of them|1Sa.6.4
בָּאִים בְּתוֹךְ הָעִיר|2|coming/in the midst of/the city|1Sa.9.14
וּזְעַקְתֶּם בַּיּוֹם הַהוּא|1|and you will cry out/in the day/that|1Sa.8.18
וְהִנֵּה חֶבֶל נְבִאִים|2|and there/a company of/prophets|1Sa.10.10
כְּכָל הַמַּעֲשִׂים אֲשֶׁר עָשׂוּ|1|according to all/the deeds/which/they have done|1Sa.8.8
וַיַּעַן שְׁמוּאֵל אֶת שָׁאוּל|0|and he answered/Shmuel/·/Shaul|1Sa.9.19
אֲשֶׁר הָלַכְנוּ עָלֶיהָ|1|which/we have walked/on it|1Sa.9.6
וְאֶת אֶלְעָזָר בְּנוֹ קִדְּשׁוּ|3|·/Elazar/his son/they consecrated|1Sa.7.1
מָה הָאָשָׁם אֲשֶׁר נָשִׁיב לוֹ|1|what?/the guilt offering/which/we will send back/to him|1Sa.6.4
כֹּל אֲשֶׁר יְדַבֵּר|2|all/that/he speaks|1Sa.9.6
הִנֵּה נִמְצָא בְיָדִי|1|here/found/in my hand|1Sa.9.8
וַיְשַׁלַּח שְׁמוּאֵל אֶת כָּל הָעָם|1|and he sent away/Shmuel/·/all/the people|1Sa.10.25
אוּלַי יַגִּיד לָנוּ|1|perhaps/he will tell/to us|1Sa.9.6`,
`הִנֵּה שָׁמַעְתִּי בְקֹלְכֶם|2|here/I have listened/to your voice|1Sa.12.1
הַצִּילֵנוּ מִיַּד אֹיְבֵינוּ|1|deliver us/from the hand of/our enemies|1Sa.12.10
וְאֶת כָּל הָעָם|2|·/all/the people|1Sa.15.8
וַאֲנִי וְיוֹנָתָן בְּנִי|2|and I/and Yonatan/my son|1Sa.14.40
אֲשֶׁר שָׂם לוֹ בַּדֶּרֶךְ|3|which/it set/to it/on the way|1Sa.15.2
הֶרֶף וְאַגִּידָה לְּךָ|0|be quiet/so let me tell/to you|1Sa.15.16
וַיַּעַט הָעָם אֶל הַשָּׁלָל|0|and it rushed/the people/to/the plunder|1Sa.14.32
מִשּׁוֹר וְעַד שֶׂה|0|from an ox/and unto/a sheep|1Sa.15.3
וְשָׁאוּל עוֹדֶנּוּ בַגִּלְגָּל|0|and Shaul/he still/at Gilgal|1Sa.13.7
בֶּן שְׁלֹשִׁים שָׁנָה|2|a son of/thirty/year|1Sa.13.1
כַּאֲשֶׁר בָּא יַעֲקֹב|2|just when/he went/Yaakov|1Sa.12.8
גַּם עַתָּה הִתְיַצְּבוּ וּרְאוּ|3|also/now/stand/and see|1Sa.12.16
וְכָל יִשְׂרָאֵל שָׁמְעוּ לֵאמֹר|0|and all/Yisrael/they heard/saying|1Sa.13.4
וְשֵׁם שְׁתֵּי בְנֹתָיו|1|and the name of/two/his daughters|1Sa.14.49
כְּכַלֹּתוֹ לְהַעֲלוֹת הָעֹלָה|2|when he finished/to offer up/the burnt offering|1Sa.13.10
וַיִּהְיוּ בְּנֵי שָׁאוּל|0|and they were/sons of/Shaul|1Sa.14.49
כִּי הִתְאַבֵּל שְׁמוּאֵל|2|for/he mourned/Shmuel|1Sa.15.35
כִּי לֹא שָׁמַרְתָּ|2|for/not/you have kept|1Sa.13.14
וְלָמָּה לֹא שָׁמַעְתָּ|2|and why?/not/did you listen|1Sa.15.19
וּמִיַּד מִי לָקַחְתִּי כֹפֶר|2|and from the hand of/whom?/have I taken/a ransom|1Sa.12.3`,
`וְאִם כֹּה אֹמַר לָעֶלֶם|3|and if/thus/I will say/to the young man|1Sa.20.22
וּבָא הָאֲרִי וְאֶת הַדּוֹב|1|and it came/the lion/and with/the bear|1Sa.17.34
וַיֹּאמֶר דָּוִד אֶל שָׁאוּל|0|and he said/David/to/Shaul|1Sa.18.18
כִּי לְחָרֵף אֶת יִשְׂרָאֵל|3|for/to defy/·/Yisrael|1Sa.17.25
אֵת כָּל הַדְּבָרִים|2|·/all/the words|1Sa.19.7
וַהֲסִרֹתִי אֶת רֹאשְׁךָ מֵעָלֶיךָ|2|and I will remove/·/your head/from on you|1Sa.17.46
וְרָוַח לְשָׁאוּל וְטוֹב לוֹ|1|and it was relief/to Shaul/and good/to him|1Sa.16.23
וַיָּטֶל שָׁאוּל אֶת הַחֲנִית עָלָיו|3|and he threw/Shaul/·/the spear/on him|1Sa.20.33
כִּי אֶהְיֶה חָתָן|2|that/I will be/a son-in-law|1Sa.18.18
מְצָא נָא אֶת הַחִצִּים|3|find/please/·/the arrows|1Sa.20.36
וַיָּבֹא דָוִד אֶל שָׁאוּל|3|and he came/David/to/Shaul|1Sa.16.21
וְיִשְׂרָאֵל עֹמְדִים אֶל הָהָר|3|and Yisrael/standing/to/the mountain|1Sa.17.3
וְלָמָּה תֶחֱטָא בְּדָם נָקִי|1|and why?/will you sin/against blood/innocent|1Sa.19.5
וְאֵת בֵּית אָבִיו|2|·/the house of/his father|1Sa.17.25
וְאֵת כְּבִיר הָעִזִּים|1|·/the quilt of/goat hair|1Sa.19.13
וְכִרְאוֹת שָׁאוּל אֶת דָּוִד|1|and just as saw/Shaul/·/David|1Sa.17.55
וְהִנֵּה אֶשְׁלַח אֶת הַנַּעַר|1|and there/I will send/·/the lad|1Sa.20.21
בְּרוּ לָכֶם אִישׁ|2|commission/for yourselves/a man|1Sa.17.8
אֶת לַהֲקַת הַנְּבִיאִים נִבְּאִים|2|·/the company of/the prophets/prophesying|1Sa.19.20
אֲשֶׁר יִרְאֶה הָאָדָם|1|which/he sees/man|1Sa.16.7`,
`חֲנִית אוֹ חָרֶב|0|a spear/or/a sword|1Sa.21.9
וְכֹל אֲשֶׁר לְךָ|0|and all/that/to you|1Sa.25.6
וַיְשַׁמַּע שָׁאוּל אֶת כָּל הָעָם|1|and he summoned/Shaul/·/all/the people|1Sa.23.8
וְאַתָּה הִגַּדְתָּ הַיּוֹם|2|and you/you have told/this day|1Sa.24.19
וְכָל בֵּית אָבִיךָ|0|and all/the house of/your father|1Sa.22.16
לֹא תִהְיֶה בָּךְ|1|not/it will be/on you|1Sa.24.13
וְלֹא הִגִּידָה לּוֹ|1|and not/she told/to him|1Sa.25.36
וַיֹּאמֶר דָּוִד לְאֶבְיָתָר|2|and he said/David/to Evyatar|1Sa.22.22
וְיִמְצְאוּ הַנְּעָרִים חֵן בְּעֵינֶיךָ|1|and let them find/the young men/favor/in your view|1Sa.25.8
כַּאֲשֶׁר שָׁב שָׁאוּל|2|just when/he returned/Shaul|1Sa.24.2
כָּל יְמֵי הִתְהַלַּכְנוּ אִתָּם|1|all/days/we went about/with them|1Sa.25.15
לְהָסֵךְ אֶת רַגְלָיו|2|to cover/·/his feet|1Sa.24.4
כִּי כָלְתָה הָרָעָה אֶל אֲדֹנֵינוּ|4|for/it has been determined/evil/against/our master|1Sa.25.17
לָמָּה תִשְׁמַע אֶת דִּבְרֵי אָדָם|3|why?/do you listen to/·/the words of/someone|1Sa.24.10
כִּי גַם יָדָם עִם דָּוִד|2|for/also/their hand/with/David|1Sa.22.17
וְאַתָּה שָׁלוֹם וּבֵיתְךָ שָׁלוֹם|2|and you/peace/and your house/peace|1Sa.25.6
וְלוֹ צֹאן שְׁלֹשֶׁת אֲלָפִים|2|and to him/sheep/three/thousand|1Sa.25.2
הַיּוֹם רַבּוּ עֲבָדִים|2|this day/they are many/servants|1Sa.25.10
וַיֵּלֶךְ דָּוִד מִשָּׁם|0|and he went/David/from there|1Sa.22.1
וְהוּא בֶּן בְּלִיַּעַל|2|and he/a son of/worthlessness|1Sa.25.17`,
`הִנֵּה הִסְכַּלְתִּי וָאֶשְׁגֶּה|2|here/I have behaved foolishly/and I have gone astray|1Sa.26.21
כִּי מָה רָאִית|2|for/what?/have you seen|1Sa.28.13
כִּי לֹא אָכַל לֶחֶם|2|for/not/he had eaten/food|1Sa.28.20
כִּי לֹא אָבוֹא וְנִלְחַמְתִּי|3|that/not/I will go/and I will fight|1Sa.29.8
גַּם בַּחֲלֹמוֹת גַּם בָּאוּרִים|1|neither/by dreams/nor/by Urim|1Sa.28.6
לְבַקֵּשׁ אֶת פַּרְעֹשׁ אֶחָד|3|to seek/·/a flea/one|1Sa.26.20
כִּי לֹא מָצָאתִי בְךָ רָעָה|2|for/not/I have found/in you/evil|1Sa.29.6
וְלֹא יִהְיֶה לָּנוּ לְשָׂטָן|1|and not/he will become/of us/an adversary|1Sa.29.4
כִּי בָא אַחַד הָעָם|3|if/he came/one of/the people|1Sa.26.15
גַּם כֹּחַ לֹא הָיָה בוֹ|3|also/strength/not/it was/in him|1Sa.28.20
כִּי מֶה עָשִׂיתִי|2|for/what?/have I done|1Sa.26.18
וּכְחֵלֶק הַיֹּשֵׁב עַל הַכֵּלִים|3|and like the share of/the remained/with/the baggage|1Sa.30.24
וַיַּגֵּשׁ אֶבְיָתָר אֶת הָאֵפֹד|0|and he brought near/Evyatar/·/the ephod|1Sa.30.7
כֹּה עָשָׂה דָוִד וְכֹה מִשְׁפָּטוֹ|4|thus/he has done/David/and thus/his practice|1Sa.27.11
מִיּוֹם אֲשֶׁר הָיִיתִי לְפָנֶיךָ|3|from day/when/I was/before you|1Sa.29.8
אִישׁ זָקֵן עֹלֶה|0|a man/old/coming up|1Sa.28.14
וַיִּלְבַּשׁ בְּגָדִים אֲחֵרִים|0|and he was clothed/garments/other|1Sa.28.8
כִּי כְּחֵלֶק הַיֹּרֵד בַּמִּלְחָמָה|3|for/like the share of/the went down/in the battle|1Sa.30.24
וָאֶשְׁמַע אֶת דְּבָרֶיךָ|0|and I have listened to/·/your words|1Sa.28.21
דָּוִד וּשְׁתֵּי נָשָׁיו|1|David/and two/his wives|1Sa.27.3`,
`וָאֶקַּח הַנֵּזֶר אֲשֶׁר עַל רֹאשׁוֹ|0|and I took/the crown/which/on/his head|2Sa.1.10
וַיֹּאמֶר אֵלָיו דָּוִד|0|and he said/to him/David|2Sa.1.16
וַיִּשְׁלַח מַלְאָכִים אַחֲרֵי אַבְנֵר|3|and he sent/messengers/after/Avner|2Sa.3.26
כִּי מֵת אַבְנֵר בְּחֶבְרוֹן|3|that/he had died/Avner/in Chevron|2Sa.4.1
וַיֵּלֶךְ אִתָּהּ אִישָׁהּ|2|and he went/with her/her husband|2Sa.3.16
וְדָוִד וְכָל בֵּית יִשְׂרָאֵל|2|and David/and all/the house of/Yisrael|2Sa.6.5
וַיִּקְחוּ אֶת רֹאשׁוֹ|2|and they took/·/his head|2Sa.4.7
וַיֹּאמֶר אֵלָיו אַבְנֵר לֵךְ שׁוּב|0|and he said/to him/Avner/go/return|2Sa.3.16
וַיֵּצֵא יוֹאָב מֵעִם דָּוִד|0|and he went out/Yoav/from with/David|2Sa.3.26
וְלֹא אָבָה דָוִד|1|and not/he was willing/David|2Sa.6.10
וַיִּשְׁלַח דָּוִד מַלְאָכִים|1|and he sent/David/messengers|2Sa.3.14
וַיִּקְרָא לַמָּקוֹם הַהוּא|1|and someone called/the place/that|2Sa.2.16
כִּי לֹא יִחְיֶה|2|that/not/he will live|2Sa.1.10
אַף כִּי אֲנָשִׁים רְשָׁעִים|2|indeed?/if/men/wicked|2Sa.4.11
וְאֶת כָּל בֵּיתוֹ|2|·/all/his household|2Sa.6.11
אֲשֶׁר נָטָה לוֹ|1|which/he had pitched/for it|2Sa.6.17
וַיִּשְׁלַח דָּוִד מַלְאָכִים|0|and he sent/David/messengers|2Sa.2.5
כִּי אִם הֱסִירְךָ|2|that/except/he will turn aside you|2Sa.5.6
כִּי מָרָה תִהְיֶה|2|that/bitter/it will be|2Sa.2.26
וְרַגְלֶיךָ לֹא לִנְחֻשְׁתַּיִם הֻגָּשׁוּ|0|and your feet/not/to bronze fetters/they were brought near|2Sa.3.34`,
`כִּי בֶן מָוֶת|2|for/a son of/death|2Sa.12.5
וַיַּעַרְכוּ אֲרָם לִקְרַאת דָּוִד|3|and they deployed/Aram/to meet/David|2Sa.10.17
וְשָׁכַב עִם נָשֶׁיךָ|2|and he will lie/with/your wives|2Sa.12.11
וַיָּשָׁב דָּוִד וְכָל הָעָם|1|and he returned/David/and all/the people|2Sa.12.31
וַיָּקֻמוּ זִקְנֵי בֵיתוֹ עָלָיו|2|and they stood/elders of/his house/with him|2Sa.12.17
וַיְהִי אַחֲרֵי כֵן|0|and it was/after/thus|2Sa.10.1
הוֹאֵל וּבָרֵךְ אֶת בֵּית עַבְדְּךָ|0|be willing/and bless/·/the house of/your servant|2Sa.7.29
וְהֶעֱבִיר אוֹתָם בַּמַּלְבֵּן|0|and he caused to pass/them/in the brick mold|2Sa.12.31
וְאַתָּה יָדַעְתָּ אֶת עַבְדְּךָ|3|and you/you know/·/your servant|2Sa.7.20
וְהֹכַחְתִּיו בְּשֵׁבֶט אֲנָשִׁים|1|and I will reprove him/with a rod of/men|2Sa.7.14
כֹּל אֲשֶׁר בִּלְבָבְךָ|2|all/that/in your heart|2Sa.7.3
וַיְגַלַּח אֶת חֲצִי זְקָנָם|0|and he shaved/·/half of/their beard|2Sa.10.4
כִּי הָיוּ הָאֲנָשִׁים|2|for/they were/the men|2Sa.10.5
כִּי מֵת הַיָּלֶד|2|that/he had died/the child|2Sa.12.19
הָיוּ כְּלֵי כֶסֶף וּכְלֵי זָהָב|1|they were/the articles of/silver/and the articles of/gold|2Sa.8.10
אֶלֶף וּשְׁבַע מֵאוֹת פָּרָשִׁים|1|one thousand/and seven/hundred/horsemen|2Sa.8.4
וְאִם בְּנֵי עַמּוֹן יֶחֱזְקוּ מִמְּךָ|3|and if/the people of/Ammon/they will be strong/for you|2Sa.10.11
וַתָּבֹא אֲרַם דַּמֶּשֶׂק|0|and it came/Aram/Damesek|2Sa.8.5
כִּי לֹא יָשַׁבְתִּי בְּבַיִת|2|for/not/I have dwelt/in a house|2Sa.7.6
אֲשֶׁר לֹא חָמָל|2|that/not/he showed pity|2Sa.12.6`,
`וְצֹאן וּשְׁפוֹת בָּקָר|0|and sheep/and the cheese of/herd|2Sa.17.29
אַל נָא תְכַחֲדִי מִמֶּנִּי דָּבָר|4|may not/please/you hide/from me/anything|2Sa.14.18
וַיִּתְקַע יוֹאָב בַּשֹּׁפָר|0|and he gave a blast/Yoav/on the trumpet|2Sa.18.16
לָאִישׁ הַמַּגִּיד לוֹ|0|to the man/who had told/to him|2Sa.18.11
וּמַדּוּעַ לֹא הִכִּיתוֹ שָׁם|2|and why?/not/did you strike him down/there|2Sa.18.11
חָפוּ אִישׁ רֹאשׁוֹ|2|they covered/each/his head|2Sa.15.30
וַיֹּאמֶר הַמֶּלֶךְ לְצָדוֹק|0|and he said/the king/to Tzadok|2Sa.15.25
מִכַּף רַגְלוֹ וְעַד קָדְקֳדוֹ|0|from the sole of/his foot/and to/his scalp|2Sa.14.25
שָׂם בְּפִי שִׁפְחָתְךָ|1|he put/in the mouth of/your maidservant|2Sa.14.19
הִנֵּה יוֹשֵׁב בִּירוּשָׁלִַם|2|there/dwelling/in Yerushalayim|2Sa.16.3
בּוֹכִים קוֹל גָּדוֹל|1|weeping/a voice/great|2Sa.15.23
וַיַּצִּבוּ עָלָיו גַּל אֲבָנִים|3|and they set up/him over/a heap of/stones|2Sa.18.17
וְעַל בֵּית אָבִי|2|and on/the house of/my father|2Sa.14.9
וְאַל תָּסוּכִי שֶׁמֶן|2|and may not/you anoint yourself/oil|2Sa.14.2
וַיֹּאמְרוּ תְּנִי אֶת מַכֵּה אָחִיו|1|and they have said/deliver up/·/struck down/his brother|2Sa.14.7
פֶּן יְבֻלַּע לַמֶּלֶךְ|2|lest/it should be swallowed up/to the king|2Sa.17.16
וַיֹּאמֶר לוֹ יוֹאָב|0|and he said/to him/Yoav|2Sa.18.20
וְשָׁקַל אֶת שְׂעַר רֹאשׁוֹ|2|and he weighed/·/the hair of/his head|2Sa.14.26
אֶת דְּבַר אֲמָתוֹ|2|·/the word of/his maidservant|2Sa.14.15
וַיִּשְׁלַח אַבְשָׁלוֹם אֶל יוֹאָב|3|and he sent/Avshalom/to/Yoav|2Sa.14.29`,
`וַחֲמֵשֶׁת עָשָׂר בָּנָיו וְעֶשְׂרִים עֲבָדָיו|3|and five/teen/his sons/and twenty/his servants|2Sa.19.18
וַתִּדְבַּק יָדוֹ אֶל הַחֶרֶב|3|and it cleaved/his hand/to/the sword|2Sa.23.10
וַיַּעַל דָּוִד כִּדְבַר גָּד|0|and he went up/David/according to the word of/Gad|2Sa.24.19
לְהַכּוֹת אֶת דָּוִד|2|to strike down/·/David|2Sa.21.16
כִּי קָרוֹב הַמֶּלֶךְ אֵלַי|2|for/close/the king/to me|2Sa.19.43
וַיַּעֲבֹר הַמֶּלֶךְ הַגִּלְגָּלָה|1|and he passed over/the king/to Gilgal|2Sa.19.41
וַיִּשְׁתַּחוּ לַמֶּלֶךְ אַפָּיו|1|and he bowed down/to the king/his face|2Sa.24.20
פֶּן מָצָא לוֹ עָרִים בְּצֻרוֹת|3|lest/he has found/for himself/cities/fortified|2Sa.20.6
וְנִחַת קֶשֶׁת נְחוּשָׁה|0|and it will stretch/a bow of/bronze|2Sa.22.35
לֹא תֵצֵא עוֹד אִתָּנוּ לַמִּלְחָמָה|1|not/you will go out/again/with us/for battle|2Sa.21.17
כִּי יָדַע עַבְדְּךָ|2|for/he knows/your servant|2Sa.19.21
וִיהוּדָה בָּא הַגִּלְגָּלָה|0|and Yehudah/it came/to Gilgal|2Sa.19.16
וַיַּעַל עַל עֲלִיַּת הַשַּׁעַר|3|and he went up/to/the upper room of/the gate|2Sa.19.1
כִּי אַתָּה נֵירִי|2|for/you/my lamp|2Sa.22.29
כִּי לֹא כֵן בֵּיתִי|3|for/not/thus/my house?|2Sa.23.5
לַעֲבִיר אֶת בֵּית הַמֶּלֶךְ|2|to bring over/·/the household of/the king|2Sa.19.19
עַל אֲשֶׁר הֵמִית|2|on/that/he put to death|2Sa.21.1
יוּמַת אִישׁ בְּיִשְׂרָאֵל|0|will he be put to death?/anyone/in Yisrael|2Sa.19.23
וּלְכָל הָעָם הִגִּידוּ לֵאמֹר|0|and to all/the people/people told/saying|2Sa.19.9
וַיֵּצְאוּ אַחֲרָיו אַנְשֵׁי יוֹאָב|0|and they went out/after him/the men of/Yoav|2Sa.20.7`,
`וַיַּעַן הַמֶּלֶךְ וַיֹּאמֶר|1|and he answered/the king/and he said|1Ki.3.27
וְהוּא יָרַד לִקְרָאתִי הַיַּרְדֵּן|1|and he/he came down/to meet me/the Yarden|1Ki.2.8
וְשַׁאֲלִי לוֹ אֶת הַמְּלוּכָה|0|and ask/for him/·/the kingship|1Ki.2.22
וַהֲסִירֹתָ דְּמֵי חִנָּם|0|and you will remove/the blood of/without cause|1Ki.2.31
יִהְיֶה עִם שְׁלֹמֹה|2|he will be/with/Shlomo|1Ki.1.37
כִּי לֹא יָשִׁיב|2|for/not/he will turn away|1Ki.2.17
לְכִי אִיעָצֵךְ נָא|0|come/let me counsel you/please|1Ki.1.12
וְעַתָּה אַל תְּנַקֵּהוּ|2|and therefore/may not/you leave unpunished him|1Ki.2.9
וַיְצַו אֶת שְׁלֹמֹה בְנוֹ|3|and he commanded/·/Shlomo/his son|1Ki.2.1
זוּלָתִי שְׁתַּיִם אֲנַחְנוּ|0|except/two/we|1Ki.3.18
אֶת הַחֶסֶד הַגָּדוֹל הַזֶּה|1|·/the covenant loyalty/great/this|1Ki.3.6
גִּזְרוּ אֶת הַיֶּלֶד הַחַי|0|cut/·/the child/living|1Ki.3.25
וַיֻּגַּד לַמֶּלֶךְ שְׁלֹמֹה|1|and it was told/to the king/Shlomo|1Ki.2.29
הִנֵּה נָתַתִּי לְךָ|1|here/I give/to you|1Ki.3.12
וְאִם רָעָה תִמָּצֵא בוֹ|1|and if/evil/it will be found/in him|1Ki.1.52
כִּי שְׁלֹמֹה בְנֵךְ יִמְלֹךְ אַחֲרַי|1|that/Shlomo/your son/he will reign/after me|1Ki.1.30
וּבַיּוֹם הַזֶּה לֹא אֲמִיתֶךָ|0|and on the day/this/not/I will put to death you|1Ki.2.26
וַיְגָרֶשׁ שְׁלֹמֹה אֶת אֶבְיָתָר|1|and he drove out/Shlomo/·/Evyatar|1Ki.2.27
אֵין זָר אִתָּנוּ בַּבַּיִת|3|there not/a stranger/with us/in the house|1Ki.3.18
לְכִי וּבֹאִי אֶל הַמֶּלֶךְ דָּוִד|3|come/and go/to/the king/David|1Ki.1.13`,
`וְשָׁמַעְתָּ הַשָּׁמַיִם מְכוֹן שִׁבְתְּךָ|0|and you will hear/the heavens/place/dwelling you|1Ki.8.49
וְיִהְיוּ דְבָרַי אֵלֶּה|1|and may they be/my words/these|1Ki.8.59
חֲצִי הָאַמָּה קוֹמָה|0|half of/cubit/height|1Ki.7.35
וְנָתַתָּ לָאִישׁ כְּכָל דְּרָכָיו|0|and you will give/to the person/according to all/his ways|1Ki.8.39
אֵת כָּל הַתְּפִלָּה וְהַתְּחִנָּה|2|·/all/the prayer/and the supplication|1Ki.8.54
וְכַנְפֵיהֶם אֶל תּוֹךְ הַבַּיִת|0|and their wings/to/the middle of/the house|1Ki.6.27
אֲשֶׁר לֹא מֵעַמְּךָ יִשְׂרָאֵל|3|who/not/one of your people/Yisrael|1Ki.8.41
אֶת שְׁתֵּי גֻּלֹּת הַכֹּתָרֹת|3|·/two/the bowls of/the capitals|1Ki.7.42
וַיֵּשֶׁב יְהוּדָה וְיִשְׂרָאֵל לָבֶטַח|1|and it dwelt/Yehudah/and Yisrael/to security|1Ki.5.5
וַיְהִי לֶחֶם שְׁלֹמֹה|2|and it was/the food of/Shlomo|1Ki.5.2
כִּי עָשָׂה שָׁם|1|for/he offered/there|1Ki.8.64
בַּיּוֹם הַשְּׁמִינִי שִׁלַּח אֶת הָעָם|4|on the day/eighth/he sent away/·/the people|1Ki.8.66
דְּבַר יוֹם בְּיוֹמוֹ|0|a matter of/a day/in its day|1Ki.8.59
שְׁנֵי טוּרִים רִמֹּנִים לַשְּׂבָכָה הָאֶחָת|0|two/rows/pomegranates/to the network/one|1Ki.7.42
וַיָּכִינוּ הָעֵצִים וְהָאֲבָנִים|2|and they prepared/the wood/and the stones|1Ki.5.32
אֶל דָּוִד אָבִיךָ|2|to/David/your father|1Ki.6.12
וַיְהִי כְּכַלּוֹת שְׁלֹמֹה|2|and it was/when had finished/Shlomo|1Ki.8.54
אֲשֶׁר עָלָיו לֶחֶם הַפָּנִים|2|which/on it/the bread of/the presence|1Ki.7.48
עַל כִּסֵּא יִשְׂרָאֵל|1|on/the throne of/Yisrael|1Ki.8.25
עַל רֹאשׁ הָעַמּוּדִים|1|on/the top of/the pillars|1Ki.7.17`,
`וַתָּשָׁב יַד הַמֶּלֶךְ אֵלָיו|2|and it came back/the hand of/the king/to him|1Ki.13.6
אָבִיךָ הִכְבִּיד אֶת עֻלֵּנוּ|3|your father/he made heavy/·/our yoke|1Ki.12.10
אֵת אֲשֶׁר צִוָּה|2|·/which/he had commanded|1Ki.11.10
בָּהֶם דָּבַק שְׁלֹמֹה|1|to them/he cleaved/Shlomo|1Ki.11.2
זוּלָתִי שֵׁבֶט יְהוּדָה|0|except/the tribe of/Yehudah|1Ki.12.20
כִּי כֵן צִוָּה אֹתִי|2|for/thus/he commanded/me|1Ki.13.9
רַב לָכֶם מֵעֲלוֹת יְרוּשָׁלִַם|3|much/for you/for going up/Yerushalayim|1Ki.12.28
עַל כִּסֵּא יִשְׂרָאֵל|2|on/the throne of/Yisrael|1Ki.10.9
אֲשֶׁר לֹא הִגִּיד|2|which/not/he told|1Ki.10.3
אֲשֶׁר נָתַן אָבִיךָ|1|which/he put/your father|1Ki.12.9
יַעַן אֲשֶׁר הָיְתָה זֹּאת עִמָּךְ|2|because/that/it has been/this/with you|1Ki.11.11
לֹא נֶחְשָׁב בִּימֵי שְׁלֹמֹה|3|not/reckoned/in the days of/Shlomo|1Ki.10.21
לִשְׁמֹעַ אֶת חָכְמָתוֹ|2|to hear/·/his wisdom|1Ki.10.24
פַּרְעֹה מֶלֶךְ מִצְרַיִם עָלָה|2|Pharaoh/the king of/Egypt/he had gone up|1Ki.9.16
וַאעַנֶּה אֶת זֶרַע דָּוִד|3|so I may afflicted/·/the offspring of/David|1Ki.11.39
וְלֹא הָיָה בָהּ עוֹד|1|and not/it was/in her/still|1Ki.10.5
אֲשֶׁר הֵרִים יָד|1|why/he raised/a hand|1Ki.11.27
וַיִּמְצָא אֶת נִבְלָתוֹ מֻשְׁלֶכֶת בַּדֶּרֶךְ|2|and he found/·/his corpse/thrown down/in the road|1Ki.13.28
אֶת כָּל חֶפְצָהּ אֲשֶׁר שָׁאָלָה|2|·/all/her desire/which/she asked|1Ki.10.13
לֹא יִכָּרֵת לְךָ אִישׁ|1|not/it will be cut off/to you/a man|1Ki.9.5`,
`וְנָדָב וְכָל יִשְׂרָאֵל|0|and Nadav/and all/Yisrael|1Ki.15.27
וְאַתָּה הֲסִבֹּתָ אֶת לִבָּם|3|and you/you have turned around/·/their heart|1Ki.18.37
וְלֹא עָנוּ הָעָם אֹתוֹ|2|and not/they answered/the people/him|1Ki.18.21
אַחַר הַדְּבָרִים הָאֵלֶּה|1|after/the things/these|1Ki.17.17
עַד אֲשֶׁר לֹא נוֹתְרָה בּוֹ|3|until/that/not/it was left/in him|1Ki.17.17
וַיִּמְלֹךְ אָסָא בְנוֹ|2|and he became king/Asa/his son|1Ki.15.8
שִׁבְטֵי בְנֵי יַעֲקֹב|0|the tribes of/sons of/Yaakov|1Ki.18.31
אֲשֶׁר עַל הַבַּיִת|2|who/over/the household|1Ki.16.9
אֲשֶׁר הָיוּ לְפָנֶיךָ|1|who/they were/before you|1Ki.14.9
הוּא דִבֶּר עָלַי לְמֶלֶךְ|3|he/he spoke/on me/to king|1Ki.14.2
וַיִּקָּבֵר עִם אֲבֹתָיו|2|and he was buried/with/his ancestors|1Ki.15.24
וְהִנֵּה שָׁם אִשָּׁה אַלְמָנָה|3|and there/there/a woman/a widow|1Ki.17.10
תָּשָׁב נָא נֶפֶשׁ הַיֶּלֶד הַזֶּה|0|let it return/please/the life of/the lad/this|1Ki.17.21
עַל כָּל גִּבְעָה גְבֹהָה|2|on/every/hill/high|1Ki.14.23
כִּי קָמוּ עֵינָיו|2|for/they were fixed/his eyes|1Ki.14.4
וַיָּבֹא אֶל פֶּתַח הָעִיר|0|and he came/to/the entrance of/the city|1Ki.17.10
וְאֶת הַמַּיִם אֲשֶׁר בַּתְּעָלָה|1|·/the water/which/in the trench|1Ki.18.38
וְכָל אֲשֶׁר עָשָׂה|2|and all/that/he did|1Ki.16.14
מָלַךְ עַל יִשְׂרָאֵל|2|he became king/over/Yisrael|1Ki.16.29
לְאָסָא מֶלֶךְ יְהוּדָה|1|of Asa/the king of/Yehudah|1Ki.16.15`,
`וַיִּמְלֹךְ עַל יִשְׂרָאֵל|2|and he reigned/over/Yisrael|1Ki.22.52
וְנִלָּחֲמָה אוֹתָם בַּמִּישׁוֹר|2|and let us fight/them/on the level ground|1Ki.20.25
וְכָל אֲשֶׁר לִי|0|and all/that/to me|1Ki.20.4
וַיִּשְׁאַל אֶת נַפְשׁוֹ לָמוּת|0|and he asked/·/his self/to die|1Ki.19.4
וַיָּסַר אֶת הָאֲפֵר|0|and he removed/·/the bandage|1Ki.20.41
אֲשֶׁר לֹא נָשַׁק|2|which/not/it has kissed|1Ki.19.18
וְכָל צְבָא הַשָּׁמַיִם עֹמֵד עָלָיו|2|and all/the host of/the heavens/standing/at him|1Ki.22.19
וַיֹּאמֶר לוֹ לֵךְ שׁוּב|3|and he said/to him/go/turn back|1Ki.19.20
וַיֹּאמֶר זֶה בְּכֹה|0|and it said/this/by thus|1Ki.22.20
כַּאֲשֶׁר שָׁלְחָה אֲלֵיהֶם|1|just as/she had sent/to them|1Ki.21.11
מִלְאוּ אֶת הָאָרֶץ|2|they filled/·/the land|1Ki.20.27
וַיֹּאמֶר אֶל עֲבָדָיו שִׂימוּ|3|and he said/to/his servants/set yourselves|1Ki.20.12
וַיַּכּוּ אִישׁ אִישׁוֹ|0|and they struck down/everyone/his man|1Ki.20.20
וַיִּקְבְּרוּ אֶת הַמֶּלֶךְ|2|and people buried/·/the king|1Ki.22.37
וְנָתַתִּי אֶת בֵּיתְךָ|2|and I will make/·/your house|1Ki.21.22
בְּכָל דֶּרֶךְ אָסָא אָבִיו|2|in all/the way of/Asa/his father|1Ki.22.43
וַיֹּאמֶר אֵלָיו עֲלֵה וְהַצְלַח|2|and he said/to him/go up/and succeed|1Ki.22.15
אִם לֹא נֶחֱזַק|2|if/not/we will be strong|1Ki.20.23
וַיַּךְ אֶת הַסּוּס|0|and he struck down/·/the horse|1Ki.20.21
כִּי עָזְבוּ בְרִיתְךָ בְּנֵי יִשְׂרָאֵל|1|for/they have forsaken/your covenant/the people of/Yisrael|1Ki.19.10`,
`וַיֵּצֵא אֶל מוֹצָא הַמַּיִם|3|and he went out/to/the outlet of/the waters|2Ki.2.21
וְהָיָה בְּבֹאוֹ אֵלֵינוּ|0|and it will be/when he comes/to us|2Ki.4.10
וַיִּרְאוּ מוֹאָב מִנֶּגֶד אֶת הַמַּיִם|4|and they saw/Moav/from before/·/the water|2Ki.3.22
וַיְהִי מִדֵּי עָבְרוֹ|1|and it was/as often as/he passed by|2Ki.4.8
כִּי עָלוּ הַמְּלָכִים|1|that/they had come up/the kings|2Ki.3.21
וַיִּפְצְרוּ בוֹ עַד בֹּשׁ|0|and they urged/him/until/was ashamed|2Ki.2.17
אִם אָמַרְתִּי לָךְ|1|except/I have said/to you|2Ki.4.24
אַחַת הֵנָּה וְאַחַת הֵנָּה|2|one/hither/and one/hither|2Ki.4.35
לַמּוֹעֵד הַזֶּה כָּעֵת חַיָּה|2|to the appointed time/this/about the time/living|2Ki.4.16
וַיָּשָׁב לִקְרָאתוֹ וַיַּגֶּד לוֹ לֵאמֹר|0|and he went back/to meet him/and he told/to him/saying|2Ki.4.31
מַדּוּעַ אַתְּ הֹלֶכֶת אֵלָיו הַיּוֹם|4|why?/you/going/to him/this day|2Ki.4.23
אֵין לְשִׁפְחָתְךָ כֹל בַּבַּיִת|3|not/to your maidservant/anything/in the house|2Ki.4.2
וַתֹּאמֶר אֶל נַעֲרָהּ|0|and she said/to/her servant|2Ki.4.24
אֶל מֶלֶךְ יִשְׂרָאֵל|2|to/the king of/Yisrael|2Ki.5.5
וַיֹּאמֶר אֲלֵהֶם לְכוּ דִרְשׁוּ|2|and he said/to them/go/consult|2Ki.1.2
וְנֶפֶשׁ עֲבָדֶיךָ אֵלֶּה חֲמִשִּׁים|0|and the life of/your servants/these/fifty|2Ki.1.13
אָז יֶאֱסֹף אֹתוֹ|1|then/he will deliver/him|2Ki.5.3
כִּי יֵשׁ נָבִיא|2|that/there/a prophet|2Ki.5.8
וְהִנֵּה רֶכֶב אֵשׁ וְסוּסֵי אֵשׁ|1|and there/a chariot of/fire/and the horses of/fire|2Ki.2.11
וַיָּצַר כִּכְּרַיִם כֶּסֶף בִּשְׁנֵי חֲרִטִים|0|and he secured/two talents/silver/in two/bags|2Ki.5.23`,
`עַל סֵפֶר דִּבְרֵי הַיָּמִים|1|on/the scroll of/matters of/the days|2Ki.10.34
וַיֻּגַּד לוֹ לֵאמֹר|0|and it was told/to him/saying|2Ki.6.13
וַיִּתְפַּלֵּל אֱלִישָׁע וַיֹּאמַר|2|and he prayed/Elisha/and he said|2Ki.6.17
וַיִּסָּעֵר לֵב מֶלֶךְ אֲרָם|2|and it was enraged/the heart of/the king of/Aram|2Ki.6.11
הִנֵּה שְׁנֵי הַמְּלָכִים|1|there/two/the kings|2Ki.10.4
וַיְהִי סְאָה סֹלֶת בְּשֶׁקֶל|0|and it was/a seah of/fine flour/for a shekel|2Ki.7.16
וֶאֱלִישָׁע יֹשֵׁב בְּבֵיתוֹ|2|and Elisha/sitting/in his house|2Ki.6.32
וַיִּכְתֹּב אֲלֵיהֶם סֵפֶר שֵׁנִית לֵאמֹר|0|and he wrote/to them/a letter/second/saying|2Ki.10.6
וְלֹא יָסְפוּ עוֹד גְּדוּדֵי אֲרָם|3|and not/they repeated/again/the marauding bands of/Aram|2Ki.6.23
וַיָּשִׂימוּ אֶת רָאשֵׁיהֶם בַּדּוּדִים|2|and they put/·/their heads/in baskets|2Ki.10.7
רָאשֵׁי בְנֵי הַמֶּלֶךְ|2|the heads of/sons of/the king|2Ki.10.8
צָעֲקָה אֵלָיו לֵאמֹר|0|she cried out/to him/saying|2Ki.6.26
כַּאֲשֶׁר אָמַר לוֹ|1|just as/he had said/to him|2Ki.8.19
עֹשֶׂה אֲרֻבּוֹת בַּשָּׁמַיִם|1|making/windows/in the heavens|2Ki.7.19
וַיְהִי כְּכַלֹּתוֹ לַעֲשׂוֹת הָעֹלָה|0|and it was/when he finished/to offer/the burnt offering|2Ki.10.25
וְלֹא נִשְׁאַר אִישׁ|2|and not/he was left/anyone|2Ki.10.21
וַיִּקְצָב עֵץ וַיַּשְׁלֶךְ שָׁמָּה|0|and he cut off/a piece of wood/and he threw/to there|2Ki.6.6
וַיֵּלֶךְ רֹכֵב הַסּוּס לִקְרָאתוֹ|2|and he went/rider of/the horse/to meet him|2Ki.9.18
וַיָּבֹא אֱלִישָׁע דַּמֶּשֶׂק|2|and he went/Elisha/Damesek|2Ki.8.7
לֹא סָר יֵהוּא|2|not/he turned aside/Yehu|2Ki.10.29`,
`עַל כִּסֵּא הַמְּלָכִים|2|on/the throne of/the kings|2Ki.11.19
בִּשְׁנַת עֶשְׂרִים וְשָׁלֹשׁ שָׁנָה|1|in year/twenty/and three/year|2Ki.13.1
אֶת דְּמוּת הַמִּזְבֵּחַ וְאֶת תַּבְנִיתוֹ|2|·/the likeness of/the altar/·/its pattern|2Ki.16.10
אֹתוֹ וְאֶת מֵינִקְתּוֹ|2|him/·/his suckling-nurse|2Ki.11.2
וְלֹא עָמַד שָׁם|1|and not/he remained/there|2Ki.15.20
וַיִּתֵּן אֹתוֹ עַל יֶרֶךְ הַמִּזְבֵּחַ|0|and he put/it/on/the side of/the altar|2Ki.16.14
וְעֶשְׂרִים וָתֵשַׁע שָׁנָה|1|and twenty/and nine/year|2Ki.14.2
וְאֵת כָּל הַזָּהָב|2|·/all/the gold|2Ki.12.19
יִקְחוּ לָהֶם הַכֹּהֲנִים|2|let them take/themselves/the kohanim|2Ki.12.6
סִפּוֹת כֶּסֶף מְזַמְּרוֹת מִזְרָקוֹת חֲצֹצְרוֹת|1|the basins of/silver/snuffers/bowls/trumpets|2Ki.12.14
עַל סֵפֶר דִּבְרֵי הַיָּמִים|1|on/the scroll of/matters of/the days|2Ki.15.6
וַיַּעֲשׂוּ שָׂרֵי הַמֵּאוֹת|0|and they did/the commanders of/the hundreds|2Ki.11.9
וַיִּקְשְׁרוּ עָלָיו קֶשֶׁר בִּירוּשָׁלִַם|2|and people conspired/on him/a conspiracy/in Yerushalayim|2Ki.14.19
אֶל יְהוֹיָדָע הַכֹּהֵן|2|to/Yehoyada/the kohen|2Ki.11.9
עֲלֵה וְהוֹשִׁעֵנִי מִכַּף מֶלֶךְ אֲרָם|2|come up/and deliver me/from the hand of/the king of/Aram|2Ki.16.7
יָשַׁב עַל כִּסְאוֹ|0|he sat/on/his throne|2Ki.13.13
אֶת כָּל הַכֶּסֶף|2|·/all/the money|2Ki.12.10
וִהְיוּ אֶת הַמֶּלֶךְ|2|and be/with/the king|2Ki.11.8
עַל סֵפֶר דִּבְרֵי הַיָּמִים|3|on/the scroll of/matters of/the days|2Ki.16.19
כִּי אָמַר הַכֹּהֵן|1|for/he had said/the kohen|2Ki.11.15`,
`וַאֲשֶׁר שָׁלַחְתִּי אֲלֵיכֶם|1|and which/I sent/to you|2Ki.17.13
בָּזָה לְךָ לָעֲגָה לְךָ|2|she has despised/you/she has mocked/you|2Ki.19.21
וַיִּמְלֹךְ יֹאשִׁיָּהוּ בְנוֹ|2|and he became king/Yoshiyahu/his son|2Ki.21.26
וַיַּעַמְדוּ בִּתְעָלַת הַבְּרֵכָה הָעֶלְיוֹנָה|0|and they stood/at the conduit of/the pool/upper|2Ki.18.17
וַיַּעֲשׂוּ דְּבָרִים רָעִים|0|and they did/things/evil|2Ki.17.11
בְּכֹל אֲשֶׁר יֵצֵא|0|in all/that/he went out|2Ki.18.7
אֶת הַבְּרֵכָה וְאֶת הַתְּעָלָה|1|·/the pool/·/the conduit|2Ki.20.20
וַיֵּלְכוּ בְּנֵי יִשְׂרָאֵל|0|and they walked/the people of/Yisrael|2Ki.17.22
וַיִּמְצָא אֶת מֶלֶךְ אַשּׁוּר|0|and he found/·/the king of/Ashur|2Ki.19.8
וְהֶעֱבִיר אֶת בְּנוֹ בָּאֵשׁ|0|and he made pass/·/his son/in the fire|2Ki.21.6
זִרְעוּ וְקִצְרוּ וְנִטְעוּ כְרָמִים|2|sow/and reap/and plant/vineyards|2Ki.19.29
הֶחֱרִיבוּ מַלְכֵי אַשּׁוּר אֶת הַגּוֹיִם|4|they have made desolate/the kings of/Ashur/·/the nations|2Ki.19.17
מִקְצֵה שָׁלֹשׁ שָׁנִים|1|from the end of/three/years|2Ki.18.10
שְׁלֹשׁ מֵאוֹת כִּכַּר כֶּסֶף|0|three/hundred/the talent of/silver|2Ki.18.14
וַיִּשְׁמַע עֲלֵיהֶם חִזְקִיָּהוּ|2|and he listened/to them/Chizkiyahu|2Ki.20.13
וְהֹסַפְתִּי עַל יָמֶיךָ|2|and I will add/to/your days|2Ki.20.6
לַהְשׁוֹת גַּלִּים נִצִּים|1|to make desolate/heaps/ruined|2Ki.19.25
וַיְצַו מֶלֶךְ אַשּׁוּר לֵאמֹר|2|and he commanded/the king of/Ashur/saying|2Ki.17.27
רַק אִם יִשְׁמְרוּ לַעֲשׂוֹת|2|only/if/they will take care/to do|2Ki.21.8
אָמַרְתָּ אַךְ דְּבַר שְׂפָתַיִם|0|you have said/only/a word of/lips|2Ki.18.20`,
`אֲשֶׁר הִיא נִצְּתָה בָנוּ|2|which/it/it has been kindled/in us|2Ki.22.13
אֲשֶׁר הָיוּ אִתּוֹ|1|who/they were/with him|2Ki.25.25
עַל יַד עֹשֵׂי הַמְּלָאכָה|3|on/the hand of/doers of/the work|2Ki.22.9
עַל הַמָּקוֹם הַזֶּה|1|on/the place/this|2Ki.22.20
וְאֶת הַמַּחְתּוֹת וְאֶת הַמִּזְרָקוֹת|1|·/the fire-pans/·/the bowls|2Ki.25.15
בַּחֹדֶשׁ הָעֲשִׂירִי בֶּעָשׂוֹר לַחֹדֶשׁ|0|in the month/tenth/on the ten/of the month|2Ki.25.1
מָה הַצִּיּוּן הַלָּז|1|what?/the monument/this|2Ki.23.17
עַל הַסֵּפֶר הַזֶּה|1|on/the scroll/this|2Ki.23.3
וּשְׁלֹשִׁים וְאַחַת שָׁנָה|0|and thirty/and one/year|2Ki.22.1
אַל יָנַע עַצְמֹתָיו|2|may not/he disturb/his bones|2Ki.23.18
עַל דִּבְרֵי הַסֵּפֶר הַנִּמְצָא|1|on/the words of/the scroll/which had been found|2Ki.22.13
עַל אֲשֶׁר לֹא שָׁמְעוּ אֲבֹתֵינוּ|3|on/that/not/they listened/our ancestors|2Ki.22.13
וְלֹא תִרְאֶינָה עֵינֶיךָ|2|and not/they will look/your eyes|2Ki.22.20
וְעִבְדוּ אֶת מֶלֶךְ בָּבֶל|3|and serve/·/the king of/Bavel|2Ki.25.24
וַיִּשְׂרֹף עַל הַמִּזְבֵּחַ|0|and he burned/on/the altar|2Ki.23.16
וַיְהִי בִשְׁנַת הַתְּשִׁיעִית לְמָלְכוֹ|1|and it was/in year/ninth/of his reigning|2Ki.25.1
עַבְדֵי נְבֻכַדְנֶאצַּר מֶלֶךְ בָּבֶל|1|the servants of/Nevuchadnetzar/the king of/Bavel|2Ki.24.10
וְיֶתֶר דִּבְרֵי יְהוֹיָקִים|1|and the rest of/the matters of/Yehoyakim|2Ki.24.5
וַיְמַלֵּא אֶת מְקוֹמָם|0|and he filled/·/their place|2Ki.23.14
וַיִּקַּח רַב טַבָּחִים|2|and he took/the chief of/bodyguards|2Ki.25.18`,
`כָּל שְׂכִיּוֹת הַחֶמְדָּה|2|all/the ships of/desire|Isa.2.16
וַיְהִי הָעָם כְּמַאֲכֹלֶת אֵשׁ|1|and it was/the people/like the fuel of/a fire|Isa.9.18
כִּי פְרִי מַעַלְלֵיהֶם|1|for/the fruit of/their deeds|Isa.3.10
מִשְּׁנֵי זַנְבוֹת הָאוּדִים הָעֲשֵׁנִים|1|from two/the stumps of/pieces of firewood/smoking|Isa.7.4
דֶּרֶךְ הַיָּם עֵבֶר הַיַּרְדֵּן|2|the way of/the sea/the other side of/the Yarden|Isa.8.23
וְהִנֵּה צָרָה וַחֲשֵׁכָה מְעוּף צוּקָה|4|and there/trouble/and darkness/the gloom of/distress|Isa.8.22
אֲשֶׁר בַּמַּעְדֵּר יֵעָדֵרוּן|2|which/with the hoe/they were hoed|Isa.7.25
וְדַם פָּרִים וּכְבָשִׂים וְעַתּוּדִים|2|and the blood of/bulls/and lambs/and goats|Isa.1.11
וְהָיָה מֻטּוֹת כְּנָפָיו|2|and it will be/the spreading of/its wings|Isa.8.8
הַשְׁמֵן לֵב הָעָם הַזֶּה|0|make fat/the heart of/the people/this|Isa.6.10
וְאֶת דְּמֵי יְרוּשָׁלִַם|1|·/the blood of/Yerushalayim|Isa.4.4
וְאָשִׁיבָה יָדִי עָלַיִךְ|1|and I will turn/my hand/on you|Isa.1.25
לְמַעֲשֵׂה יָדָיו יִשְׁתַּחֲווּ|1|to the work of/his hands/they bow down|Isa.2.8
כִּי גָמְלוּ לָהֶם|1|for/they have done/to themselves|Isa.3.9
בְּכָל זֹאת לֹא שָׁב אַפּוֹ|4|for all/this/not/it has turned back/his anger|Isa.9.20
יִשְׂרָאֵל לֹא יָדַע|0|Yisrael/not/it knows|Isa.1.3
לָכֵן גָּלָה עַמִּי|2|therefore/it will go into exile/my people|Isa.5.13
וְאֵת מַטֵּה שִׁכְמוֹ|2|·/the staff of/its shoulder|Isa.9.3
נַעֲלֶה בִיהוּדָה וּנְקִיצֶנָּה|0|let us go up/on Yehudah/and let us demolish it|Isa.7.6
וְהָיָה בַּיּוֹם הַהוּא|0|and it will be/in the day/that|Isa.7.18`,
`אֵיךְ נָפַלְתָּ מִשָּׁמַיִם|1|how/you have fallen/from heaven|Isa.14.12
זֶה חֵלֶק שׁוֹסֵינוּ|1|this/the portion of/plunder us|Isa.17.14
כִּנְשֹׂא נֵס הָרִים תִּרְאוּ|2|when lifts up/a standard/mountains/you will see|Isa.18.3
כִּי לִפְנֵי קָצִיר כְּתָם פֶּרַח|1|for/before/harvest/when is finished/bud|Isa.18.5
אִם לֹא כְדַמֶּשֶׂק|2|or?/not/like Damesek|Isa.10.9
לֹא פָתַח בָּיְתָה|1|not/he opened/to home|Isa.14.17
עַל כָּל הַגּוֹיִם|2|over/all/the nations|Isa.14.26
בְּיוֹם נִטְעֵךְ תְּשַׂגְשֵׂגִי|2|on the day of/your planting/you cause to grow|Isa.17.11
לִהְיוֹת אַלְמָנוֹת שְׁלָלָם|2|to be/widows/their prey|Isa.10.2
יוֹרְדֵי אֶל אַבְנֵי בוֹר|3|go down/to/the stones of/pit|Isa.14.19
לֹא תָחוּס עֵינָם|1|not/it will look with pity/their eye|Isa.13.18
עַל כָּל הָאָרֶץ|2|on/all/the earth|Isa.14.26
הִנֵּה דַמֶּשֶׂק מוּסָר מֵעִיר|3|there/Damesek/about to be removed/from a city|Isa.17.1
וְעַל מְאוּרַת צִפְעוֹנִי|2|and over/the nest of/a viper|Isa.11.8
לֹא כֵן יַחְשֹׁב|2|not/thus/it planned|Isa.10.7
כִּי עַל קֵיצֵךְ וְעַל קְצִירֵךְ|2|for/on/your summer fruit/and on/your harvest|Isa.16.9
וּמָלְאוּ פְנֵי תֵבֵל|0|and they will fill/the surface of/world|Isa.14.21
זֹאת הָעֵצָה הַיְּעוּצָה|1|this/the plan/which is planned|Isa.14.26
אֵיךְ תֹּאמְרוּ אֶל פַּרְעֹה|1|how?/will you say/to/Pharaoh|Isa.19.11
וְהִשְׁבַּתִּי גְּאוֹן זֵדִים|1|and I will put an end to/the pride of/arrogant|Isa.13.11`,
`וְנָדוֹשׁ מוֹאָב תַּחְתָּיו|1|and it will be trampled down/Moav/its in place|Isa.25.10
כָּל כְּלֵי הַנְּבָלִים|1|all/the vessels of/the jars|Isa.22.24
בְּשׂוּמוֹ כָּל אַבְנֵי מִזְבֵּחַ|3|when he makes/all/the stones of/altar|Isa.27.9
וְכָבַד עָלֶיהָ פִּשְׁעָהּ|0|and it will be heavy/on it/its transgression|Isa.24.20
אֶת הַדָּבָר הַזֶּה|1|·/the word/this|Isa.24.3
לֹא לְעֵזֶר וְלֹא לְהוֹעִיל|1|not/for help/and not/to confer profit|Isa.30.5
וְהֵקִיץ וְרֵיקָה נַפְשׁוֹ|2|and he awakes/and empty/his appetite|Isa.29.8
כֹּל מַעֲבַר מַטֵּה מוּסָדָה|3|every/the blow of/the staff of/appointment|Isa.30.32
וְגַם אֵלֶּה בַּיַּיִן שָׁגוּ|3|and also/these/with wine/they reeled|Isa.28.7
וְהָרַג אֶת הַתַּנִּין|2|and he will slay/·/the sea monster|Isa.27.1
וַתְּהִי יִרְאָתָם אֹתִי|1|and it has been/their fear/me|Isa.29.13
כָּרַתְנוּ בְרִית אֶת מָוֶת|1|we have made/a covenant/with/death|Isa.28.15
יְשׁוּעֹת בַּל נַעֲשֶׂה אֶרֶץ|3|deliverance/not/we accomplish/earth|Isa.26.18
וְהָיָה בַּיּוֹם הַהוּא|0|and it will be/in the day/that|Isa.23.15
לַעֲשׂוֹת עֵצָה וְלֹא מִנִּי|1|by making/a plan/and not/from me|Isa.30.1
וְלֶחֶם תְּבוּאַת הָאֲדָמָה|2|and food/the produce of/the ground|Isa.30.23
כִּי כֹה אָמַר אֵלַי|2|for/thus/he has said/to me|Isa.21.6
יַשְׁפִּילֶנָּה יַשְׁפִּילָהּ עַד אֶרֶץ|0|he will bring low it/he will bring low it/to/ground|Isa.26.5
מִי יִתְּנֵנִי שָׁמִיר שַׁיִת בַּמִּלְחָמָה|1|who?/will he give me/thorn/bush/in battle|Isa.27.4
וְהָיָה בַּיּוֹם הַהוּא|0|and it will be/in the day/that|Isa.27.12`,
`הֵפֵר בְּרִית מָאַס עָרִים|1|someone has broken/a covenant/someone has rejected/cities|Isa.33.8
וּלְכָל בָּהֶן חַיֵּי רוּחִי|0|and to all/in them/the life of/my spirit|Isa.38.16
וְגַם הוּא חָכָם וַיָּבֵא רָע|3|and also/he/wise/and he has brought/calamity|Isa.31.2
הִנֵּה אַתָּה שָׁמַעְתָּ|2|here/you/you have heard|Isa.37.11
וְעַתָּה הִתְעָרֶב נָא|1|and now/make a wager/please|Isa.36.8
וַיַּסֵּב חִזְקִיָּהוּ פָּנָיו|0|and he turned/Chizkiyahu/his face|Isa.38.2
אֲשֶׁר הִצִּילוּ אֶת אַרְצָם|3|which/they have delivered/·/their land|Isa.36.20
נִסַּע וְנִגְלָה מִנִּי|0|it has been pulled up/and it has been removed/from me|Isa.38.12
סֹפֵר אֶת הַמִּגְדָּלִים|2|counted/·/the towers|Isa.33.18
עַד יֵעָרֶה עָלֵינוּ רוּחַ|3|until/it will be poured out/on us/spirit|Isa.32.15
וְלֹא יוֹרֶה שָׁם|1|and not/he will shoot/there|Isa.37.33
לֹא תִנָּתֵן הָעִיר הַזֹּאת|2|not/it will be given/the city/this|Isa.36.15
לֹא יִוָּתֵר דָּבָר|2|not/it will remain/anything|Isa.39.6
וְאֵת כָּל בֵּית כֵּלָיו|2|·/all/the house of/his weapons|Isa.39.2
עַל אַדְמַת עַמִּי|1|on/the land of/my people|Isa.32.13
הִנֵּה יָמִים בָּאִים|1|here/days/coming|Isa.39.6
כִּי אַרְמוֹן נֻטָּשׁ|2|for/palace/it will be forsaken|Isa.32.14
וְשַׂמְתִּי חַחִי בְּאַפֶּךָ|1|and I will put/my hook/in your nose|Isa.37.29
מִי יָגוּר לָנוּ|1|who?/will he sojourn/of us|Isa.33.14
וַיֹּאמֶר אֲלֵיהֶם יְשַׁעְיָהוּ|2|and he said/to them/Yeshayahu|Isa.37.6`,
`בִּנְתִיבוֹת לֹא יָדְעוּ|2|by paths/not/they have known|Isa.42.16
יִקְרָא בְשֵׁם יַעֲקֹב|2|he will call out/with the name of/Yaakov|Isa.44.5
לֹא תִבְעַר בָּךְ|1|not/it will burn/you|Isa.43.2
לְמַעַנְכֶם שִׁלַּחְתִּי בָבֶלָה|1|your for sake/I have sent/to Bavel|Isa.43.14
יִתְקַבְּצוּ כֻלָּם יַעֲמֹדוּ|2|let them gather together/all of them/let them stand up|Isa.44.11
וּלְעָרֵי יְהוּדָה תִּבָּנֶינָה|0|and of the cities of/Yehudah/they will be rebuilt|Isa.44.26
לִפְתֹּחַ לְפָנָיו דְּלָתַיִם|1|to open/before him/doors|Isa.45.1
וָאֹמַר לְךָ עַבְדִּי אַתָּה|0|and I said/to you/my servant/you|Isa.41.9
וְשָׁקַל בַּפֶּלֶס הָרִים|1|and has he weighed?/with balance/mountains|Isa.40.12
הִגִּיד אֶת אֵלֶּה|0|has he declared/·/these|Isa.48.14
אַף יָחֹם וְיֹאמַר הֶאָח|1|also/he is warm/and he may say/aha|Isa.44.16
הָבִיאִי בָנַי מֵרָחוֹק|1|bring/my sons/from a distance|Isa.43.6
מִי עִוֵּר כִּי אִם עַבְדִּי|4|who?/blind/that/except/my servant|Isa.42.19
לֹא אָמַרְתִּי לְזֶרַע יַעֲקֹב|1|not/I said/to the offspring of/Yaakov|Isa.45.19
אַף תֵּיטִיבוּ וְתָרֵעוּ|1|also/you will do good/and you may do harm|Isa.41.23
עָלַיִךְ יַעֲבֹרוּ וְלָךְ יִהְיוּ|3|to you/they will pass over/and to you/they will belong|Isa.45.14
וָאֶקְרָא לְךָ בִּשְׁמֶךָ|2|and I summoned/you/by your name|Isa.45.4
דַּלְתוֹת נְחוּשָׁה אֲשַׁבֵּר|1|the doors of/bronze/I will break|Isa.45.2
לְמַעַן עַבְדִּי יַעֲקֹב|1|for sake of/my servant/Yaakov|Isa.45.4
תִּזְרֵם וְרוּחַ תִּשָּׂאֵם|2|you will winnow them/and a wind/it will carry them away|Isa.41.16`,
`וְעַל מַבּוּעֵי מַיִם|1|and to/the springs of/water|Isa.49.10
כִּי יָמִין וּשְׂמֹאול|2|for/right/and left|Isa.54.3
וְשַׂמְתִּי כָל הָרַי|0|and I will make/all/my mountains|Isa.49.11
וְאֵלֶּה מִי גִדֵּל|2|and these/who?/did he bring up|Isa.49.21
כֻּלָּנוּ כַּצֹּאן תָּעִינוּ|0|all of us/like sheep/we have gone astray|Isa.53.6
וְשָׁמָּה לֹא יָשׁוּב|2|and to there/not/it returns|Isa.55.10
וְהוּא חֵטְא רַבִּים נָשָׂא|1|and he/the sin of/many/he bore|Isa.53.12
לַסָּרִיסִים אֲשֶׁר יִשְׁמְרוּ אֶת שַׁבְּתוֹתַי|4|to the eunuchs/who/they keep/·/my Shabbatot|Isa.56.4
לָמָּה תִשְׁקְלוּ כֶסֶף בְּלוֹא לֶחֶם|1|why?/do you weigh out/money/for not/bread|Isa.55.2
מִיָּדִי הָיְתָה זֹּאת לָכֶם|1|from my hand/it will belong/this/to you|Isa.50.11
כִּי כַבֶּגֶד יֹאכְלֵם עָשׁ|2|for/like garment/it will eat them/moth|Isa.51.8
וַיִּתֵּן אֶת רְשָׁעִים קִבְרוֹ|0|and someone assigned/with/wicked/his grave|Isa.53.9
כִּי יַרְבֶּה לִסְלוֹחַ|1|for/he will increase/to forgive|Isa.55.7
אֵתָיוּ אֶקְחָה יַיִן|0|come/let me take/wine|Isa.56.12
עַל דְּרָכִים יִרְעוּ|1|on/roads/they will graze|Isa.49.9
וְכָל לָשׁוֹן תָּקוּם אִתָּךְ לַמִּשְׁפָּט|1|and every/tongue/it will arise/with you/to judgment|Isa.54.17
נִקְבְּצוּ בָאוּ לָךְ|1|they have gathered together/they have come/to you|Isa.49.18
וְהִנֵּה אֵלֶּה מִצָּפוֹן וּמִיָּם|3|and here/these/from north/and from west|Isa.49.12
כִּי בֹשֶׁת עֲלוּמַיִךְ תִּשְׁכָּחִי|2|for/the shame of/your youth/you will forget|Isa.54.4
אֲשֶׁר מָכַרְתִּי אֶתְכֶם|1|whom/I sold/you|Isa.50.1`,
`יוֹם עַנּוֹת אָדָם|2|a day/to humble/anyone|Isa.58.5
כָּל הַיּוֹם וְכָל הַלַּיְלָה תָּמִיד|1|all/the day/and all/the night/continually|Isa.62.6
וְשַׂמְתִּי בָהֶם אוֹת|2|and I will perform/among them/a sign|Isa.66.19
בֶּן מֵאָה שָׁנָה יָמוּת|3|a son of/one hundred/year/he will die|Isa.65.20
אֲשֶׁר שַׂמְתִּי בְּפִיךָ|2|which/I have put/in your mouth|Isa.59.21
בֵּית קָדְשֵׁנוּ וְתִפְאַרְתֵּנוּ|1|the house of/our holiness/and our splendor|Isa.64.10
וְתָפֵק לָרָעֵב נַפְשֶׁךָ|2|and you will offer/to the hungry/your self|Isa.58.10
כָּל יְמֵי עוֹלָם|2|all/the days of/antiquity|Isa.63.9
אִם תָּשִׁיב מִשַּׁבָּת רַגְלֶךָ|3|if/you will turn back/from Shabbat/your foot|Isa.58.13
וְהִנַּחְתֶּם שִׁמְכֶם לִשְׁבוּעָה לִבְחִירַי|0|and you will leave/your name/to a curse/to my chosen ones|Isa.65.15
שֶׁמֶן שָׂשׂוֹן תַּחַת אֵבֶל|3|the oil of/joy/the in place of/mourning|Isa.61.3
בְּטֶרֶם יָבוֹא חֵבֶל לָהּ|1|before/it came/labor-pain/to her|Isa.66.7
הַקָּטֹן יִהְיֶה לָאֶלֶף|2|the small/he will become/thousand|Isa.60.22
נַחֲלַת יַעֲקֹב אָבִיךָ|0|the inheritance of/Yaakov/your ancestor|Isa.58.14
וְאַרְיֵה כַּבָּקָר יֹאכַל תֶּבֶן|3|and lion/like the ox/it will eat/straw|Isa.65.25
וְאַתֶּם תִּצְעֲקוּ מִכְּאֵב לֵב|1|and you/you will cry out/from the pain of/heart|Isa.65.14
כִּי חָלָה גַּם יָלְדָה צִיּוֹן|1|for/she was in labor/also/she gave birth to/Tziyon|Isa.66.8
מִי רָאָה כָּאֵלֶּה|1|who?/has he seen/like these|Isa.66.8
כִּי הִלְבִּישַׁנִי בִּגְדֵי יֶשַׁע|3|for/he has clothed me/the garments of/salvation|Isa.61.10
כְּבוֹד הַלְּבָנוֹן אֵלַיִךְ יָבוֹא|0|the splendor of/Levanon/to you/it will come|Isa.60.13`,
`יֵאָמֵר לָעָם הַזֶּה וְלִירוּשָׁלִַם|3|it will be said/to the people/this/and to Yerushalayim|Jer.4.11
עַל הַגּוֹיִם וְעַל הַמַּמְלָכוֹת|1|over/the nations/and over/kingdoms|Jer.1.10
גּוֹי מֵעוֹלָם הוּא|0|a nation/from long ago/it|Jer.5.15
אוֹתִי לֹא יָדָעוּ|2|me/not/they know|Jer.4.22
יֹאכְלוּ בָּנֶיךָ וּבְנוֹתֶיךָ|0|they will devour/your sons/and your daughters|Jer.5.17
וְאָכַל קְצִירְךָ וְלַחְמֶךָ|2|and it will devour/your harvest/and your food|Jer.5.17
רְאֵה הִפְקַדְתִּיךָ הַיּוֹם הַזֶּה|1|see/I appoint you/the day/this|Jer.1.10
שְׁבֻעוֹת חֻקּוֹת קָצִיר|2|the weeks of/the appointments of/harvest|Jer.5.24
בָּחוֹן נְתַתִּיךָ בְעַמִּי|0|an assayer/I have made you/among my people|Jer.6.27
הִנֵּה לֹא יָדַעְתִּי|2|here/not/I know|Jer.1.6
שִׁמְעוּ נָא זֹאת|0|hear/please/this|Jer.5.21
הִכִּיתָה אֹתָם וְלֹא חָלוּ|3|you struck/them/and not/they writhed|Jer.5.3
כִּי אֱוִיל עַמִּי|2|for/a fool/my people|Jer.4.22
יְרֹשֵׁשׁ עָרֵי מִבְצָרֶיךָ|0|it will shatter/the cities of/your fortifications|Jer.5.17
וַיִּתְּנוּ עַל עָרֵי יְהוּדָה|0|and they have given forth/on/the cities of/Yehudah|Jer.4.16
וְאֵת כָּל אֲשֶׁר אֲצַוְּךָ|3|·/all/that/I will command you|Jer.1.7
עָלָה אַרְיֵה מִסֻּבְּכוֹ|2|it has gone up/a lion/from its thicket|Jer.4.7
וְהַנְּבִיאִים יִהְיוּ לְרוּחַ|1|and the prophets/they will become/wind|Jer.5.13
אֶל עָרֵי הַמִּבְצָר|2|to/the cities of/fortification|Jer.4.5
הִנֵּה הַשְׁמִיעוּ עַל יְרוּשָׁלִַם|3|here/proclaim/to/Yerushalayim|Jer.4.16`,
`אֶרְאֶה נִקְמָתְךָ מֵהֶם|0|let me see/your vengeance/from them|Jer.11.20
גַּם עָשׂוּ פֶרִי|2|also/they have produced/fruit|Jer.12.2
גֵּר יָתוֹם וְאַלְמָנָה לֹא תַעֲשֹׁקוּ|4|stranger/fatherless/and widow/not/you must oppress|Jer.7.6
אַל יִתְהַלֵּל עָשִׁיר|1|may not/he boast/a rich|Jer.9.22
כִּי בְאֵלֶּה חָפַצְתִּי|2|for/in these things/I delight|Jer.9.23
וְעַד קְצֵה הָאָרֶץ|2|and to/the end of/the land|Jer.12.12
וְעַל נְאוֹת מִדְבָּר קִינָה|2|and on/the pastures of/wilderness/lamentation|Jer.9.9
בְּמִסְתָּרִים תִּבְכֶּה נַפְשִׁי|1|in secret places/it will weep/my self|Jer.13.17
כִּי עָלָה מָוֶת בְּחַלּוֹנֵינוּ|2|for/it has come up/death/in our windows|Jer.9.20
מִן הַמִּשְׁפָּחָה הָרָעָה|1|from/the family/evil|Jer.8.3
אֲשֶׁר לֹא יוּכְלוּ|2|which/not/they will be able|Jer.11.11
כְּתֹמֶר מִקְשָׁה הֵמָּה וְלֹא יְדַבֵּרוּ|1|like a scarecrow of/a cucumber field/they/and not/they speak|Jer.10.5
כִּי מִסְפַּר עָרֶיךָ|1|for/the number of/your cities|Jer.11.13
אַךְ זֶה חֳלִי|2|surely/this/a sickness|Jer.10.19
לָכֵן אֶתֵּן אֶת נְשֵׁיהֶם לַאֲחֵרִים|1|therefore/I will give/·/their wives/to others|Jer.8.10
מִנָּבִיא וְעַד כֹּהֵן|0|from prophet/and unto/kohen|Jer.8.10
עַל פְּנֵי הַשָּׂדֶה|1|on/the surface of/the field|Jer.9.21
אִם גֵּיא הַהֲרֵגָה|1|except/the valley of/slaughter|Jer.7.32
מִקִּצְפּוֹ תִּרְעַשׁ הָאָרֶץ|2|from his wrath/it shakes/the earth|Jer.10.10
אַל תִּתְפַּלֵּל בְּעַד הָעָם הַזֶּה|1|may not/you pray/for/the people/this|Jer.11.14`,
`וְהִנֵּההוּא עֹשֶׂה מְלָאכָה|2|and there - he/doing/work|Jer.18.3
וְאֶת כָּל יְקָרָהּ|2|·/every/its precious thing|Jer.20.5
כִּי לֹא תֹאבַד תּוֹרָה מִכֹּהֵן|3|for/not/it will be lost/instruction/from kohen|Jer.18.18
לָשׂוּם אַרְצָם לְשַׁמָּה|1|to make/their land/into a waste|Jer.18.16
הֵבֵאתִי לָהֶם עַל אֵם בָּחוּר|4|I have brought/to them/on/a mother of/a young man|Jer.15.8
וְקִדַּשְׁתֶּם אֶת יוֹם הַשַּׁבָּת|3|and you will set apart as holy/·/the day of/the Shabbat|Jer.17.22
אַל תָּפֵר בְּרִיתְךָ|2|may not/you break/your covenant|Jer.14.21
לִשְׂרֹף אֶת בְּנֵיהֶם בָּאֵשׁ|3|to burn/·/their children/in the fire|Jer.19.5
כִּי שְׁכֵחֻנִי עַמִּי|2|for/they have forgotten me/my people|Jer.18.15
כִּי מִדֵּי אֲדַבֵּר אֶזְעָק|3|for/as often as/I speak/I cry out|Jer.20.8
הָיִיתִי לִשְׂחוֹק כָּל הַיּוֹם|3|I have become/a laughing stock/all/the day|Jer.20.7
לְבִלְתִּי הָבִיא מַשָּׂא|2|to not/to bring/a burden|Jer.17.24
לָמָּה הָיָה כְאֵבִי נֶצַח|3|why?/is it/my pain/perpetuity|Jer.15.18
וְשָׁכַן חֲרֵרִים בַּמִּדְבָּר|1|and he will dwell/parched places/in the wilderness|Jer.17.6
בַּחֶרֶב וּבָרָעָב יִתַּמּוּ|0|by the sword/and by famine/they will meet their end|Jer.14.15
וְאִישׁ בְּשַׂר רֵעֵהוּ|0|and everyone/the flesh of/his neighbor|Jer.19.9
עַל אֲשֶׁר עָשָׂה|2|on/which/he did|Jer.15.4
שִׁכַּלְתִּי אִבַּדְתִּי אֶת עַמִּי|3|I have made childless/I have destroyed/·/my people|Jer.15.7
כִּי כָרוּ שׁוּחָה|1|for/they have dug/a pit|Jer.18.20
וּלְקַדֵּשׁ אֶת יוֹם הַשַּׁבָּת|2|and to set apart as holy/·/the day of/the Shabbat|Jer.17.24`,
`זֶה דַרְכֵּךְ מִנְּעוּרַיִךְ|2|this/your way/since your youth|Jer.22.21
כִּי לֹא שָׁמַעַתְּ|2|that/not/you have listened|Jer.22.21
אֲשֶׁר הֶעֱלָה אֶת בְּנֵי יִשְׂרָאֵל|1|who/he brought up/·/the people of/Yisrael|Jer.23.7
עַד תֻּמָּם מֵעַל הָאֲדָמָה|3|until/they are finished/from on/the ground|Jer.24.10
וּבְנִיתִים וְלֹא אֶהֱרֹס|0|and I will build them up/and not/I will tear down|Jer.24.6
הָיִיתִי כְּאִישׁ שִׁכּוֹר|0|I have become/like a person/drunken|Jer.23.9
הִנֵּה רָעָה יֹצֵאת|1|there/calamity/about to go forth|Jer.25.32
אִם עַל בִּצְעֶךָ|2|except/on/your unjust gain|Jer.22.17
לָכֵן הִנֵּה יָמִים בָּאִים|2|therefore/here/days/coming|Jer.23.7
מַדּוּעַ הוּטֲלוּ הוּא וְזַרְעוֹ|1|why?/have they been thrown out/he/and his offspring|Jer.22.28
וַהֲשִׁבֹתִי אֶתְהֶן עַל נְוֵהֶן|3|and I will bring back/them/to/their pasture|Jer.23.3
הַדָּבָר אֲשֶׁר הָיָה אֶל יִרְמְיָהוּ|4|the word/which/it came/to/Yirmiyahu|Jer.21.1
לֹא יִסְפְּדוּ לוֹ|1|not/people will mourn/for him|Jer.22.18
אֲשֶׁר לֹא יָדָעוּ|2|which/not/they knew|Jer.22.28
אַתָּה וַעֲבָדֶיךָ וְעַמְּךָ|2|you/and your servants/and your people|Jer.22.2
לְמַעַן הַדִּיחִי אֶתְכֶם וַאֲבַדְתֶּם|3|so as/I to drive out/you/and you will perish|Jer.27.15
וּפָקַדְתִּי עֲלֵיכֶם כִּפְרִי מַעַלְלֵיכֶם|2|and I will visit/on you/according to the fruit of/your deeds|Jer.21.14
וַיַּתְעוּ אֶת עַמִּי|0|and they caused to err/·/my people|Jer.23.13
וְגַם אֶת חַיַּת הַשָּׂדֶה|3|and also/·/the animal of/the field|Jer.27.6
וְאָנֹכִי לֹא שְׁלַחְתִּים וְלֹא צִוִּיתִים|2|and I/not/I sent them/and not/I appointed them|Jer.23.32`,
`וְאֵת סֵפֶר הַגָּלוּי הַזֶּה|1|·/document/uncovered/this|Jer.32.14
עוֹד יִהְיֶה בַּמָּקוֹם הַזֶּה|1|again/it will be/in the place/this|Jer.33.12
אַחֲרֵי תִתִּי אֶת סֵפֶר הַמִּקְנָה|4|after/I gave/·/the document of/the purchase|Jer.32.16
אֲשֶׁר יִשְׁמְעוּ אֶת כָּל הַטּוֹבָה|4|who/they will hear/·/all/the good|Jer.33.9
כַּאֲשֶׁר הֵבֵאתִי אֶל הָעָם הַזֶּה|1|just as/I have brought/to/the people/this|Jer.32.42
וַהֲקִמֹתִי עֲלֵיכֶם אֶת דְּבָרִי הַטּוֹב|0|and I will carry out/on you/·/my word/good|Jer.29.10
וַתִּתֵּן לָהֶם אֶת הָאָרֶץ הַזֹּאת|3|and you gave/to them/·/the land/this|Jer.32.22
וַהֲשִׁבֹתִי אֶת שְׁבוּת יְהוּדָה|2|and I will turn back/·/the captivity of/Yehudah|Jer.33.7
וַיְהִי בַּשָּׁנָה הַהִיא|1|and it was/in the year/that|Jer.28.1
הָיְתָה לִּי הָעִיר הַזֹּאת|2|it has been/to me/the city/this|Jer.32.31
וְלֹא יַעַבְדוּ בוֹ עוֹד|1|and not/they will work/by him/again|Jer.30.8
וְאֵת דָּוִד מַלְכָּם|1|·/David/their king|Jer.30.9
בְּעוֹד שְׁנָתַיִם יָמִים|2|in yet/two years/days|Jer.28.11
עַל בָּתֵּי הָעִיר הַזֹּאת|2|on/the houses of/the city/this|Jer.33.4
יַעַן אֲשֶׁר עָשׂוּ נְבָלָה בְּיִשְׂרָאֵל|3|because/that/they did/folly/in Yisrael|Jer.29.23
וְנָתַתָּה אֹתוֹ אֶל הַמַּהְפֶּכֶת|3|and you will put/him/into/the stock|Jer.29.26
עַל רֹב עֲוֹנֵךְ|2|on/the greatness of/your iniquity|Jer.30.15
וְלֹא יְלַמְּדוּ עוֹד|1|and not/they will teach/again|Jer.31.34
קְנֵה לְךָ הַשָּׂדֶה בַּכֶּסֶף|0|buy/for yourself/the field/with silver|Jer.32.25
אֵת כָּל הָרָעָה הַגְּדוֹלָה|2|·/all/the calamity/great|Jer.32.42`,
`יַעַן דִּבַּרְתִּי אֲלֵיהֶם וְלֹא שָׁמֵעוּ|4|because/I spoke/to them/and not/they listened|Jer.35.17
כִּי אֹתוֹ עָשׂוּ|2|for/it/they had made|Jer.37.15
עַל הָעִיר הַזֹּאת|1|on/the city/this|Jer.37.8
כֹּה תֹאמְרוּ אֶל מֶלֶךְ יְהוּדָה|3|thus/you will say/to/the king of/Yehudah|Jer.37.7
כִּי אֵין הַלֶּחֶם עוֹד|1|for/there not/the food/yet|Jer.38.9
לֹא תִמָּלֵט מִיָּדוֹ|1|not/you will escape/from his hand|Jer.34.3
כָּתַבְתָּ אֶת כָּל הַדְּבָרִים הָאֵלֶּה|3|did you write/·/all/the words/these|Jer.36.17
כִּי נָתַן מֶלֶךְ בָּבֶל שְׁאֵרִית|2|that/he had given/the king of/Bavel/a remnant|Jer.40.11
וַיֹּאמְרוּ הַשָּׂרִים אֶל בָּרוּךְ|0|and they said/the officials/to/Baruch|Jer.36.19
הִנֵּה חֵיל פַּרְעֹה|1|there/the army of/Pharaoh|Jer.37.7
לָקַחַת אֶת בָּרוּךְ הַסֹּפֵר|2|to seize/·/Baruch/the scribe|Jer.36.26
וַתַּעֲשׂוּ אֶת הַיָּשָׁר בְּעֵינַי|0|and you did/·/the right/in my view|Jer.34.15
וַיִּקְחוּ אֶת יִרְמְיָהוּ|2|and they took/·/Yirmiyahu|Jer.38.6
וְכֶרֶם וְשָׂדֶה וָזֶרַע|0|and vineyard/and field/and seed|Jer.35.9
כְּשָׁמְעָם אֶת כָּל הַדְּבָרִים|3|when they heard/·/all/the words|Jer.36.16
הִנְנִי מֵבִיא אֶל יְהוּדָה|3|here I am/about to bring/to/Yehudah|Jer.35.17
וַיָּבֹאוּ אֶל הַמֶּלֶךְ חָצֵרָה|0|and they went/to/the king/to court|Jer.36.20
וַיֹּאמֶר צִדְקִיָּהוּ אֶל יִרְמְיָהוּ|1|and he said/Tzidkiyahu/to/Yirmiyahu|Jer.38.24
אַחֲרֵי כְּרֹת הַמֶּלֶךְ צִדְקִיָּהוּ בְּרִית|2|after/made/the king/Tzidkiyahu/a covenant|Jer.34.8
יוֹשֵׁב בֵּית הַחֹרֶף|2|sitting/the house of/the winter|Jer.36.22`,
`אֲשֶׁר דִּבֶּר יִרְמְיָהוּ הַנָּבִיא|3|which/he spoke/Yirmiyahu/the prophet|Jer.45.1
דְּבַר מִי יָקוּם|2|the word of/whom?/will it be established|Jer.44.28
וְהֵמָּה אָמְרוּ אֶל יִרְמְיָהוּ|1|and they/they said/to/Yirmiyahu|Jer.42.5
כִּי אָכְלָה חֶרֶב|2|for/it will devour/sword|Jer.46.14
כִּי הַעִידֹתִי בָכֶם|1|that/I have warned/you|Jer.42.19
וְאֵת יִרְמְיָהוּ הַנָּבִיא|2|·/Yirmiyahu/the prophet|Jer.43.6
בַּחֶרֶב בָּרָעָב וּבַדֶּבֶר|2|by the sword/by famine/and by pestilence|Jer.42.22
אֲשֶׁר עָשׂוּ לְהַכְעִסֵנִי|1|which/they did/to provoke to anger me|Jer.44.3
וּבְתֹרָתוֹ וּבְחֻקֹּתָיו וּבְעֵדְוֹתָיו|0|and in his law/and in his decrees/and in his testimonies|Jer.44.23
וְנָתַתִּי לְךָ אֶת נַפְשְׁךָ לְשָׁלָל|4|and I will give/to you/·/your life/to plunder|Jer.45.5
וּלְמַעַן הֱיוֹתְכֶם לִקְלָלָה וּלְחֶרְפָּה|2|and so as/to become you/a curse/and a reproach|Jer.44.8
וְהָיוּ לְאָלָה לְשַׁמָּה|1|and they will become/an curse/a horror|Jer.44.12
כָּל עָרֵי יְהוּדָה|2|all/the cities of/Yehudah|Jer.44.2
אֵת אַנְשֵׁי הַמִּלְחָמָה|2|·/the men of/war|Jer.41.3
אֲשֶׁר בְּפֶתַח בֵּית פַּרְעֹה|2|which/at the entrance of/the house of/Pharaoh|Jer.43.9
עַל כָּל הַמְּקֹמוֹת|2|at/all/the places|Jer.45.5
וְכָל הַנָּשִׁים הָעֹמְדוֹת|0|and all/the women/who were standing by|Jer.44.15
אֶת אֶרֶץ מִצְרָיִם|1|·/the land of/Egypt|Jer.46.13
וַתִּתַּךְ חֲמָתִי וְאַפִּי|1|and it poured forth/my rage/and my anger|Jer.44.6
מִפְּנֵי מֶלֶךְ בָּבֶל|2|of/the king of/Bavel|Jer.42.11`,
`גַּם חוֹמַת בָּבֶל|1|also/the wall of/Bavel|Jer.51.44
הָיְתָה בִּירוּשָׁלִַם וִיהוּדָה|0|it happened/in Yerushalayim/and Yehudah|Jer.52.3
עִזְבוּ עָרִים וְשִׁכְנוּ בַּסֶּלַע|1|abandon/cities/and dwell/among the rock|Jer.48.28
כִּי לְשַׁמָּה לְחֶרְפָּה לְחֹרֶב וְלִקְלָלָה|2|that/a waste/a reproach/a desolation/and a curse|Jer.49.13
וְיַיִן מִיקָבִים הִשְׁבַּתִּי|1|and wine/from wine-presses/I have made to cease|Jer.48.33
וְנִדַּחְתֶּם אִישׁ לְפָנָיו|2|and you will be driven away/everyone/before it|Jer.49.5
אַכְזָרִי הֵמָּה וְלֹא יְרַחֵמוּ|3|cruel/they/and not/they will have mercy|Jer.50.42
וַהֲמוֹן מִקְנֵיהֶם לְשָׁלָל|1|and the abundance of/their livestock/plunder|Jer.49.32
עַל קֵיצֵךְ וְעַל בְּצִירֵךְ|1|on/your summer fruit/and on/your grape harvest|Jer.48.32
וְכָל שֹׁבֵיהֶם הֶחֱזִיקוּ בָם|0|and all/their captors/they have kept hold/on them|Jer.50.33
עֹשֵׂה אֶרֶץ בְּכֹחוֹ|1|made/earth/by his power|Jer.51.15
חִרְבוּ כָּל פָּרֶיהָ|2|kill/all/its young bulls|Jer.50.27
וְיָשְׁנוּ שְׁנַת עוֹלָם|1|and they will sleep/a sleep of/perpetuity|Jer.51.57
לֹא יֵשֵׁב שָׁם אִישׁ|1|not/he will dwell/there/anyone|Jer.49.18
אֵיךְ הִפְנָה עֹרֶף מוֹאָב|1|how/it has turned/a neck/Moav|Jer.48.39
וְיָבֹא שֹׁדֵד אֶל כָּל עִיר|4|so he may come/a destroyer/to/every/city|Jer.48.8
וַיְהִי בַשָּׁנָה הַתְּשִׁעִית לְמָלְכוֹ|1|and it was/in the year/ninth/of his reigning|Jer.52.4
חֶרֶב אֶל גִּבּוֹרֶיהָ|2|a sword/against/its warriors|Jer.50.36
כִּי יַעַן בִּטְחֵךְ בְּמַעֲשַׂיִךְ וּבְאוֹצְרוֹתַיִךְ|4|for/because/trusting you/in your deeds/and in your treasures|Jer.48.7
נֻסוּ הָפְנוּ הֶעְמִיקוּ לָשֶׁבֶת|2|flee/be turned back/make deep/to dwell|Jer.49.8`,
`וְשִׁלַּחְתִּי אַפִּי בָּךְ|1|and I will send forth/my anger/on you|Ezk.7.3
וְהִשְׁלַכְתָּ אוֹתָם אֶל תּוֹךְ הָאֵשׁ|0|and you will throw/them/into/the middle of/the fire|Ezk.5.4
וּמֵהֶם עוֹד תִּקָּח|2|and some of them/again/you will take|Ezk.5.4
אִם לֹא אֲלֵיהֶם שְׁלַחְתִּיךָ|3|if/not/to them/I had sent you|Ezk.3.6
כִּי סָרָבִים וְסַלּוֹנִים אוֹתָךְ|2|for/nettles/and thorns/with you|Ezk.2.6
הִנֵּה נָתְנוּ עָלֶיךָ עֲבוֹתִים|3|there/people will put/on you/ropes|Ezk.3.25
כִּי בֵּית מְרִי|2|for/a house of/rebellion|Ezk.2.6
לֶךְ בֹּא אֶל בֵּית יִשְׂרָאֵל|4|go/go/to/the house of/Yisrael|Ezk.3.4
וְלֹא הֵד הָרִים|2|and not/a shout of joy/mountains|Ezk.7.7
וְנָשַׁמּוּ אִישׁ וְאָחִיו|1|and they will be appalled/everyone/and his brother|Ezk.4.17
וְאֶתְּנֵךְ לְחָרְבָּה וּלְחֶרְפָּה|1|and I will make you/into a ruin/and into a reproach|Ezk.5.14
וּנְתַתִּיו בְּיַד הַזָּרִים לָבַז|1|and I will give it/in the hand of/the strangers/to spoil|Ezk.7.21
וְהַשְּׁלִישִׁית לְכָל רוּחַ אֱזָרֶה|2|and third/to every/wind/I will disperse|Ezk.5.12
וְרָעָב אֹסֵף עֲלֵיכֶם|1|and famine/I will increase/on you|Ezk.5.16
וּמַיִם בִּמְשׂוּרָה תִשְׁתֶּה|2|and water/by measure/you will drink|Ezk.4.11
וְלֹא תָחוֹס עֵינִי|1|and not/it will look with compassion/my eye|Ezk.7.9
אָבוֹת יֹאכְלוּ בָנִים בְּתוֹכֵךְ|0|parents/they will eat/children/in midst of you|Ezk.5.10
וְהֵבֵאתִי רָעֵי גוֹיִם|2|and I will bring/evil of/nations|Ezk.7.24
רָאִיתִי כְּמַרְאֵה אֵשׁ|1|I saw/like the appearance of/fire|Ezk.1.27
וְאֶל מְצוֹר יְרוּשָׁלִַם תָּכִין פָּנֶיךָ|2|and to/the siege of/Yerushalayim/you will direct/your face|Ezk.4.7`,
`מִמַּרְאֵה מָתְנָיו וּלְמַטָּה|1|from the appearance of/his hips/and downwards|Ezk.8.2
לֹא תִמָּשֵׁךְ עוֹד|1|not/it will be postponed/again|Ezk.12.28
קַח אֵשׁ מִבֵּינוֹת לַגַּלְגַּל|3|take/fire/from between/the wheel|Ezk.10.6
כִּי הֵם לְבַדָּם|2|for/they/to alone them|Ezk.14.18
בָּעֲלָטָה הוֹצֵאתִי עַל כָּתֵף נָשָׂאתִי|4|in the darkness/I brought out/on/a shoulder/I lifted up|Ezk.12.7
וּרְאִיתֶם אֶת דַּרְכָּם|0|and you will see/·/their conduct|Ezk.14.22
וְהָיוּ לִי לְעָם|0|and they will become/for me/a people|Ezk.14.11
וַיִּמָּלֵא הַבַּיִת אֶת הֶעָנָן|1|and it was filled/the house/·/the cloud|Ezk.10.4
שָׁוְא לֹא תֶחֱזֶינָה|2|worthlessness/not/you will see|Ezk.13.23
כָּלָה אַתָּה עֹשֶׂה|0|complete destruction/you?/making|Ezk.11.13
וְלֹא יִמְשְׁלוּ אֹתוֹ עוֹד|1|and not/people will use as a proverb/it/again|Ezk.12.23
שִׂים פָּנֶיךָ אֶל בְּנוֹת עַמְּךָ|1|set/your face/against/the daughters of/your people|Ezk.13.17
וְהִנֵּה הָאִישׁ לְבֻשׁ הַבַּדִּים|3|and there/the man/clothed of/the linen|Ezk.9.11
לְמַעַן תְּפֹשׂ אֶת בֵּית יִשְׂרָאֵל|4|so as/to capture/·/the house of/Yisrael|Ezk.14.5
וַתִּשָּׂא אֹתִי רוּחַ|2|and it lifted up/me/a spirit|Ezk.11.1
כַּאֲשֶׁר עֵץ הַגֶּפֶן בְּעֵץ הַיַּעַר|2|just as/the wood of/the vine/among the tree of/the forest|Ezk.15.6
וְנָתַתִּי אֶת פָּנַי בָּהֶם|2|and I will set/·/my face/on them|Ezk.15.7
כִּי רוּחַ הַחַיָּה|1|for/the spirit of/the living creature|Ezk.10.17
וְאִישׁ כְּלִי מַשְׁחֵתוֹ|2|and everyone/the weapon of/his destruction|Ezk.9.1
וַתִּפֹּל עָלַי שָׁם|0|and it fell/on me/there|Ezk.8.1`,
`כִּי יִהְיֶה צַדִּיק|1|for/he will be/righteous|Ezk.18.5
אִם יִהְיֶה לָכֶם עוֹד|1|if/it will belong/to you/again|Ezk.18.3
חַי אָנִי אִם אִדָּרֵשׁ לָכֶם|3|life/of me/if/I will let myself be consulted/by you|Ezk.20.3
וַיָּבֵא אוֹתָם אֵלָיו|0|and he brought/them/to himself|Ezk.17.12
נִהְיֶה כַגּוֹיִם כְּמִשְׁפְּחוֹת הָאֲרָצוֹת|2|we will be/like the nations/like the clans of/the lands|Ezk.20.32
שֹׁחַד לָקְחוּ בָךְ|0|a bribe/they have taken/in you|Ezk.22.12
בְּחוּקֵּי אֲבוֹתֵיכֶם אַל תֵּלֵכוּ|0|in the statutes of/your ancestors/may not/you walk|Ezk.20.18
נֶשֶׁךְ וְתַרְבִּית לָקַחַתְּ|2|interest/and interest/you have taken|Ezk.22.12
לָשׂוּם כָּרִים עַל שְׁעָרִים|3|to set up/battering-rams/on/gates|Ezk.21.27
לֹא יָמוּת בַּעֲוֹן אָבִיו|2|not/he will die/for the iniquity of/his father|Ezk.18.17
וְאַחֲרֵי גִּלּוּלֵי אֲבוֹתָם|2|and after/the idols of/their parents|Ezk.20.24
יַעֲשֶׂה אוֹתוֹ פַרְעֹה בַּמִּלְחָמָה|3|he will do with/him/Pharaoh/in battle|Ezk.17.17
וְאֶת אֵילֵי הָאָרֶץ|2|·/the leaders of/the land|Ezk.17.13
וְאַתָּה שָׂא קִינָה|2|and you/take up/a lamentation|Ezk.19.1
וְאֶת אֵשֶׁת רֵעֵהוּ|1|·/the wife of/his neighbor|Ezk.18.11
בְּצִדְקָתוֹ אֲשֶׁר עָשָׂה|2|for his righteousness/which/he has done|Ezk.18.22
בְּדָמֵךְ אֲשֶׁר שָׁפַכְתְּ אָשַׁמְתְּ|0|by your blood/which/you have shed/you have become guilty|Ezk.22.4
מֵרִשְׁעָתוֹ אֲשֶׁר עָשָׂה|0|from his wickedness/which/he has done|Ezk.18.27
כִּי הִיא הָיתָה בְעַמִּי|3|for/it/it has come/on my people|Ezk.21.17
וְלֹא הָיָה בָהּ מַטֵּה עֹז|3|and not/it was/in it/a branch of/strength|Ezk.19.14`,
`וְשָׁפַךְ עָלַיִךְ סֹלְלָה|0|and he will pour out/on you/a mound|Ezk.26.8
כָּל רֹאשׁ מֻקְרָח|1|every/head/made bald|Ezk.29.18
מִשְׁטַח חֲרָמִים תִּהְיֶה|0|a spreading place of/nets/you will be|Ezk.26.14
נְבוּכַדְרֶאצַּר מֶלֶךְ בָּבֶל מִצָּפוֹן|2|Nevuchadnetzar/the king of/Bavel/from north|Ezk.26.7
הַרְבֵּה הָעֵצִים הַדְלֵק הָאֵשׁ|1|increase/the wood/kindle/the fire|Ezk.24.10
סָמַךְ מֶלֶךְ בָּבֶל אֶל יְרוּשָׁלִַם|2|he has leaned/the king of/Bavel/to/Yerushalayim|Ezk.24.2
אֶל בְּנֵי עַמּוֹן|1|to/the people of/Ammon|Ezk.25.2
יַעַן עֲשׂוֹת אֱדוֹם בִּנְקֹם נָקָם|2|because/acted/Edom/by avenging itself/vengeance|Ezk.25.12
הִנֵּה כְּכָל הַגּוֹיִם|1|there/like all/the nations|Ezk.25.8
מָלוּ תוֹכְךָ חָמָס|1|people filled/middle of you/violence|Ezk.28.16
עַל פְּנֵי הַשָּׂדֶה תִּפּוֹל|1|on/the surface of/the field/you will fall|Ezk.29.5
לֹא אֶפְרַע וְלֹא אָחוּס|3|not/I will refrain/and not/I will have compassion|Ezk.24.14
בְּתִתִּי חַרְבִּי בְּיַד מֶלֶךְ בָּבֶל|3|when I put/my sword/in the hand of/the king of/Bavel|Ezk.30.25
הִיא עָנָן יְכַסֶּנָּה|2|it/a cloud/it will cover it|Ezk.30.18
וְנִבְהֲלוּ הָאִיִּים אֲשֶׁר בַּיָּם|3|and they will be terrified/the islands/which/in the sea|Ezk.26.18
אֲשֶׁר לֹא נוֹשָׁבוּ|2|which/not/they are inhabited|Ezk.26.19
וְהַעֲמִידֶהָ עַל גֶּחָלֶיהָ|0|and set it/on/its burning coals|Ezk.24.11
וְשִׁלַּחְתִּי בָהּ דֶּבֶר וָדָם בְּחוּצוֹתֶיהָ|2|and I will send/on it/a pestilence/and blood/in its streets|Ezk.28.23
לֹא תַעֲבָר בָּהּ רֶגֶל אָדָם|4|not/it will pass/in it/the foot of/human|Ezk.29.11
וְאָמַרְתָּ לִבְנֵי עַמּוֹן|1|and you will say/to the people of/Ammon|Ezk.25.3`,
`וַיִּכְרְתֻהוּ זָרִים עָרִיצֵי גוֹיִם|3|and they cut it down/strangers/ruthless of/nations|Ezk.31.12
כִּי אִם בְּשׁוּב רָשָׁע מִדַּרְכּוֹ|3|that/except/when turns back/a wicked/from his way|Ezk.33.11
בָּא אֵלַי הַפָּלִיט מִירוּשָׁלִַם לֵאמֹר|3|he came/to me/the escapee/from Yerushalayim/saying|Ezk.33.21
וְאֶת הַנִּדַּחַת לֹא הֲשֵׁבֹתֶם|3|·/the strayed/not/you have brought back|Ezk.34.4
לֹא תַצִּילֶנּוּ בְּיוֹם פִּשְׁעוֹ|2|not/it will deliver him/on the day of/his transgression|Ezk.33.12
מִרְמַס רַגְלֵיכֶם תִּרְעֶינָה|0|the trampling place of/your feet/they will graze|Ezk.34.19
וְלָקַחְתִּי אֶתְכֶם מִן הַגּוֹיִם|3|and I will take/you/from/the nations|Ezk.36.24
וַתַּגֵּר אֶת בְּנֵי יִשְׂרָאֵל|3|and you poured/·/the people of/Yisrael|Ezk.35.5
וּפָרַשְׂתִּי עָלֶיךָ אֶת רִשְׁתִּי|3|and I will spread/you over/·/my net|Ezk.32.3
עַל יְדֵי חָרֶב|2|over/the hands of/sword|Ezk.35.5
וְלֹא יֵחָצוּ עוֹד לִשְׁתֵּי מַמְלָכוֹת|1|and not/they will be divided/again/into two/kingdoms|Ezk.37.22
וּבְהָרֵי מְרוֹם יִשְׂרָאֵל|0|and on the mountains of/the height of/Yisrael|Ezk.34.14
לֹא תְשַׁכְּלִי עוֹד|1|not/you will bereave/again|Ezk.36.14
הִנְנִי שֹׁפֵט בֵּין שֶׂה לָשֶׂה|4|here I am/about to judge/between/a sheep/and a sheep|Ezk.34.17
כֵּן אֶעֱשֶׂה לָּךְ|1|so/I will do/to you|Ezk.35.15
וְרָאָה אֶת הַחֶרֶב|0|and he will see/·/the sword|Ezk.33.3
וְקִבַּצְתִּי אֹתָם מִסָּבִיב|0|and I will gather/them/from round about|Ezk.37.21
וְשָׁמַעְתָּ מִפִּי דָּבָר|0|and you will hear/from my mouth/a word|Ezk.33.7
אוֹתָם יִרְאֶה פַרְעֹה|1|them/he will see/Pharaoh|Ezk.32.31
וְשָׁפַטְתִּי בֵּין שֶׂה בִרְיָה|0|and I will judge/between/a sheep/fat|Ezk.34.20`,
`אֲשֶׁר לֶחָצֵר הַחִצוֹנָה|1|which/to the courtyard/outer|Ezk.42.8
וְרֹחַב מֵאָה אַמָּה|0|and breadth/a hundred/cubit|Ezk.40.47
וְאֶל עַם מְאֻסָּף מִגּוֹיִם|3|and against/a people/gathered/from nations|Ezk.38.12
כְּקוֹל מַיִם רַבִּים|1|like the sound of/waters/many|Ezk.43.2
מִיָּמִים רַבִּים תִּפָּקֵד|2|from days/many/you will be mustered|Ezk.38.8
אַתָּה וְכָל אֲגַפֶּיךָ|1|you/and all/your troops|Ezk.39.4
אֶל פְּנֵי אֹרֶךְ אַמּוֹת הַמֵּאָה|2|to/the face of/length/cubits/the hundred|Ezk.42.2
בְּרֹחַב גֶּדֶר הֶחָצֵר|2|in the breadth of/the wall of/the courtyard|Ezk.42.10
בֶּחָצֵר הַפְּנִימִי אֲשֶׁר|0|in the courtyard/inner/which|Ezk.40.44
וְאֶל הַכָּתֵף הָאַחֶרֶת|1|and to/the side/other|Ezk.40.40
רֹחַב שִׁבְעִים אַמָּה|2|breadth/seventy/cubit|Ezk.41.12
וּפְנֵי אָדָם אֶל הַתִּמֹרָה מִפּוֹ|1|and the face of/a human/to/the palm tree/from here|Ezk.41.19
אֶת מִשְׁפָּטִי אֲשֶׁר עָשִׂיתִי|3|·/my judgment/which/I have done|Ezk.39.21
וְאֵילָיו וְאֵלַמָּיו הָיָה|2|and its pillars/and its porches/it was|Ezk.40.21
אֲשֶׁר שַׂמְתִּי בָהֶם|1|which/I have put/on them|Ezk.39.21
וְלֹא אַחֵל אֶת שֵׁם קָדְשִׁי|4|and not/I will let be profaned/·/the name of/my holiness|Ezk.39.7
וְאֵלֶּה מִדּוֹת הַמִּזְבֵּחַ בָּאַמּוֹת|3|and these/the measurements of/the altar/by cubits|Ezk.43.13
אֶל חָצֵר הַחִצוֹנָה|1|to/a courtyard/outer|Ezk.40.31
אֶל שַׁעַר הַצָּפוֹן|1|into/the gate of/the north|Ezk.40.35
וָאֶשְׁמַע מִדַּבֵּר אֵלַי|0|and I heard/spoke/to me|Ezk.43.6`,
`לְמִינָה תִּהְיֶה דְגָתָם|0|to its kind/it will be/their fish|Ezk.47.10
שַׁעַר בִּנְיָמִן אֶחָד|1|the gate of/Binyamin/one|Ezk.48.32
בְּתוֹךְ אֲשֶׁר לַנָּשִׂיא|2|in the middle of/which/to the prince|Ezk.48.22
בְּשַׁעֲרֵי הֶחָצֵר הַפְּנִימִית|0|at the gates of/the courtyard/inner|Ezk.44.17
דֶּרֶךְ שַׁעַר הַמִּקְדָּשׁ הַחִיצוֹן|1|the way of/the gate of/the sanctuary/outer|Ezk.44.1
כִּי עֲשֶׂרֶת הַבַּתִּים|2|for/ten/the baths|Ezk.45.14
לְכָל בֶּן נֵכָר|0|to every/son of/foreignness|Ezk.44.9
וַחֲמִשָּׁה וְעֶשְׂרִים אֶלֶף אֹרֶךְ|3|and five/and twenty/thousand/length|Ezk.45.5
וַיְסִבֵּנִי דֶּרֶךְ חוּץ|0|and he brought round me/the way of/outside|Ezk.47.2
תַּעֲשֶׂה עוֹלָה לַיּוֹם|2|you will offer/a burnt offering/to the day|Ezk.46.13
בְּאַרְבַּעַת מִקְצֹעוֹת הֶחָצֵר חֲצֵרוֹת קְטֻרוֹת|4|in four/the corners of/the courtyard/courtyards/enclosed|Ezk.46.22
וּפְאַת יָם הַיָּם הַגָּדוֹל|0|and the side of/west/the sea/great|Ezk.47.20
לְבִלְתִּי הוֹצִיא אֶל הֶחָצֵר הַחִיצוֹנָה|3|to not/to take out/into/the courtyard/outer|Ezk.46.20
בַּהֲבִיאֲכֶם בְּנֵי נֵכָר|1|when you brought/sons of/foreignness|Ezk.44.7
לְשֹׁמְרֵי מִשְׁמַרְתִּי בְּמִקְדָּשִׁי|2|to keepers of/my charge/in my sanctuary|Ezk.44.8
וְהָיוּ בְמִקְדָּשִׁי מְשָׁרְתִים|1|and they will be/in my sanctuary/serving|Ezk.44.11
עַל פְּנֵי חֲמִשָּׁה וְעֶשְׂרִים אֶלֶף|1|on/the face of/five/and twenty/thousand|Ezk.48.15
אֶל הֶחָצֵר הַפְּנִימִית|1|into/the courtyard/inner|Ezk.44.21
חֲמֵשׁ מֵאוֹת וְאַרְבַּעַת אֲלָפִים מִדָּה|4|five/hundred/and four/thousand/measurement|Ezk.48.33
חֲמִשָּׁה וְעֶשְׂרִים אֶלֶף אֹרֶךְ|3|five/and twenty/thousand/length|Ezk.45.1`,
`וְנִשְׁמְדוּ בָּמוֹת אָוֶן|0|and they will be destroyed/the high places of/wickedness|Hos.10.8
כֻּלָּם יֵחַמּוּ כַּתַּנּוּר|1|all of them/they are hot/like oven|Hos.7.7
גַּם שֵׂיבָה זָרְקָה בּוֹ|1|also/gray hair/it has sneaked in/on him|Hos.7.9
אֶפְרַיִם לְשַׁמָּה תִהְיֶה|2|Efrayim/a waste/it will become|Hos.5.9
כִּי רוּחַ יִזְרָעוּ|1|for/a wind/they sow|Hos.8.7
בָּשְׁנָה אֶפְרַיִם יִקָּח|0|shame/Efrayim/it will seize|Hos.10.6
וּבַל יֹאמְרוּ לִלְבָבָם|2|and not/they say/to their heart|Hos.7.2
קָמָה אֵין לוֹ|1|standing grain/not/to it|Hos.8.7
עַל בְּנֵי עַלְוָה|1|on/sons of/injustice|Hos.10.9
וְאֹכְלֵם שָׁם כְּלָבִיא|2|and I will devour them/there/like a lion|Hos.13.8
וַיֵּלֶךְ אֶפְרַיִם אֶל אַשּׁוּר|1|and he went/Efrayim/to/Ashur|Hos.5.13
אֶפְרַיִם רֹעֶה רוּחַ וְרֹדֵף קָדִים|4|Efrayim/feeding/wind/and pursuing/an east wind|Hos.12.2
וַיַּרְא אֶפְרַיִם אֶת חָלְיוֹ|3|and he saw/Efrayim/·/his sickness|Hos.5.13
בָּאוּ יְמֵי הַפְּקֻדָּה|0|they have come/the days of/punishment|Hos.9.7
כִּי הִנֵּה הָלְכוּ מִשֹּׁד|3|for/there/they have gone/from devastation|Hos.9.6
יִפְּלוּ בַחֶרֶב שָׂרֵיהֶם|0|they will fall/by the sword/their leaders|Hos.7.16
וּבְרִית עִם אַשּׁוּר יִכְרֹתוּ|2|and a covenant/with/Ashur/they are making|Hos.12.2
לֹא יִמְצְאוּ לִי|1|not/people will find/to me|Hos.12.9
מַה יַּעֲשֶׂה לָּנוּ|1|what?/will he do/for us|Hos.10.3
לֹא אוֹסֵף אַהֲבָתָם|1|not/I will repeat/to love them|Hos.9.15`,
`וּבְנֵי יְהוּדָה וּבְנֵי יְרוּשָׁלִַם|1|and the people of/Yehudah/and the people of/Yerushalayim|Jol.4.6
כְּקוֹל לַהַב אֵשׁ|1|like the sound of/a flame of/fire|Jol.2.5
וְהִדַּחְתִּיו אֶל אֶרֶץ צִיָּה וּשְׁמָמָה|0|and I will drive it away/into/a land/dry/and desolation|Jol.2.20
לָמָּה יֹאמְרוּ בָעַמִּים|2|why?/will people say/among the peoples|Jol.2.17
שֶׁמֶשׁ וְיָרֵחַ קָדָרוּ|0|sun/and moon/they become dark|Jol.2.10
מַה נֶּאֶנְחָה בְהֵמָה|2|how/it has groaned/livestock|Jol.1.18
תִּקְעוּ שׁוֹפָר בְּצִיּוֹן|2|give a blast on/a ram’s horn/in Tziyon|Jol.2.1
כִּי רַב מְאֹד מַחֲנֵהוּ|3|for/great/very/his camp|Jol.2.11
וְהִשְׁאִיר אַחֲרָיו בְּרָכָה|0|and he will leave/behind him/a blessing|Jol.2.14
שִׁנָּיו שִׁנֵּי אַרְיֵה|1|its teeth/the teeth of/a lion|Jol.1.6
כְּגַן עֵדֶן הָאָרֶץ לְפָנָיו|0|like the garden of/Eden/the land/before it|Jol.2.3
בְּצִיּוֹן הַר קָדְשִׁי|2|in Tziyon/the mountain of/my holiness|Jol.4.17
לְפָנָיו רָגְזָה אֶרֶץ|1|before it/it trembles/earth|Jol.2.10
מֵחֲמַס בְּנֵי יְהוּדָה|1|from the violence of/the people of/Yehudah|Jol.4.19
יֵעוֹרוּ וְיַעֲלוּ הַגּוֹיִם|2|let them be roused/and they may go up/the nations|Jol.4.12
וּבְעַד הַשֶּׁלַח יִפֹּלוּ|1|and through/the weapon/they fall|Jol.2.8
בֹּאוּ רְדוּ כִּי מָלְאָה גַּת|1|come/tread/for/it is full/winepress|Jol.4.13
יֵצֵא חָתָן מֵחֶדְרוֹ|2|let him go out/bridegroom/from his room|Jol.2.16
פָּרֻשׂ עַל הֶהָרִים|2|spread out/over/the mountains|Jol.2.2
וְקִרְעוּ לְבַבְכֶם וְאַל בִּגְדֵיכֶם|0|and tear/your heart/and may not/your garments|Jol.2.13`,
`אֶל אֶרֶץ יְהוּדָה|2|to/the land of/Yehudah|Amo.7.12
הוֹי הַשַּׁאֲנַנִּים בְּצִיּוֹן|2|woe to/the at ease/in Tziyon|Amo.6.1
מִי לֹא יִירָא|2|who?/not/will he be afraid|Amo.3.8
עַל מִבְצָר יָבוֹא|1|on/a fortress/it will come|Amo.5.9
וְלֹא יִנָּתְשׁוּ עוֹד|1|and not/they will be plucked up/again|Amo.9.15
כִּי אֶעֱבֹר בְּקִרְבְּךָ|2|for/I will pass/in your midst|Amo.5.17
הִכֵּיתִי אֶתְכֶם בַּשִּׁדָּפוֹן וּבַיֵּרָקוֹן|3|I struck/you/with blight/and with mildew|Amo.4.9
עַל שְׁלֹשָׁה פִּשְׁעֵי עַזָּה|2|on/three/the transgressions of/Azzah|Amo.1.6
לְהוֹצִיא עֲצָמִים מִן הַבַּיִת|3|to bring out/bones/from/the house|Amo.6.10
וְשַׁבְתִּי אֶת שְׁבוּת עַמִּי יִשְׂרָאֵל|3|and I will turn back/·/the captivity of/my people/Yisrael|Amo.9.14
וּמֵת בְּשָׁאוֹן מוֹאָב|1|and it will die/in uproar/Moav|Amo.2.2
אוֹ בְדַל אֹזֶן|1|or/a piece of/an ear|Amo.3.12
וְכָל שָׂרֶיהָ אֶהֱרוֹג עִמּוֹ|2|and all/its officials/I will kill/with him|Amo.2.3
מֵעַל אַדְמָתָם אֲשֶׁר נָתַתִּי לָהֶם|1|from on/their land/which/I have given/to them|Amo.9.15
עַל שְׁלֹשָׁה פִּשְׁעֵי יִשְׂרָאֵל|2|on/three/the transgressions of/Yisrael|Amo.2.6
כַּאֲשֶׁר תָּעִיק הָעֲגָלָה|1|just as/it totters/the cart|Amo.2.13
וְהִמְטַרְתִּי עַל עִיר אֶחָת|2|and I sent rain/on/a city/one|Amo.4.7
שִׁמְעוּ אֶת הַדָּבָר הַזֶּה|2|hear/·/the word/this|Amo.5.1
וְקַמְתִּי עַל בֵּית יָרָבְעָם|2|and I will arise/on/the house of/Yeravam|Amo.7.9
לֹא אוֹסִיף עוֹד|1|not/I will repeat/again|Amo.8.2`,
`וַתַּשְׁלִיכֵנִי מְצוּלָה בִּלְבַב יַמִּים|2|and you have thrown me/deep/in the heart of/seas|Jon.2.4
לְהָשִׁיב אֶל הַיַּבָּשָׁה|2|to return/to/the dry land|Jon.1.13
וְאַל תִּשְׁלַחְנָה בְחֵילוֹ|1|and may not/you stretch out/on his wealth|Oba.1.13
זְדוֹן לִבְּךָ הִשִּׁיאֶךָ|0|the presumption of/your heart/it has deceived you|Oba.1.3
וַיֹּאמְרוּ אִישׁ אֶל רֵעֵהוּ|1|and they said/each/to/his neighbor|Jon.1.7
עַד אֲשֶׁר יִרְאֶה|2|until/that/he will see|Jon.4.5
וַיִּשְׂאוּ אֶת יוֹנָה|2|and they picked up/·/Yonah|Jon.1.15
הָאָרֶץ בְּרִחֶיהָ בַעֲדִי|1|the earth/its bars/behind me|Jon.2.7
וַיֹּאמְרוּ אֵלָיו מַה נַּעֲשֶׂה לָּךְ|0|and they said/to him/what?/will we do/to you|Jon.1.11
וּבְהַר צִיּוֹן תִּהְיֶה פְלֵיטָה|3|and on the mountain of/Tziyon/it will be/deliverance|Oba.1.17
כַּאֲשֶׁר עָשִׂיתָ יֵעָשֶׂה לָּךְ|1|just as/you have done/it will be done/to you|Oba.1.15
יָרַד אֶל יַרְכְּתֵי הַסְּפִינָה|2|he had gone down/into/the innermost parts of/the ship|Jon.1.5
וְנָכְרִים בָּאוּ שְׁעָרָיו|1|and foreigners/they came/his gates|Oba.1.11
וַיִּקְרַב אֵלָיו רַב הַחֹבֵל|3|and he drew near/to him/the chief of/the sailor|Jon.1.6
לְקִצְבֵי הָרִים יָרַדְתִּי|0|to the extremities of/mountains/I went down|Jon.2.7
עַד הַגְּבוּל שִׁלְּחוּךָ|2|to/the border/they will send you away|Oba.1.7
אֵיךְ נֶחְפְּשׂוּ עֵשָׂו|2|how/they will be plundered/Esav|Oba.1.6
הַסַּעַר הַגָּדוֹל הַזֶּה|0|the storm/great/this|Jon.1.12
אִם תַּגְבִּיהַּ כַּנֶּשֶׁר|1|if/you will make high/like eagle|Oba.1.4
וְאַל תִּתֵּן עָלֵינוּ|1|and may not/you put/on us|Jon.1.14`,
`כְּאַרְיֵה בְּבַהֲמוֹת יַעַר|0|like a lion/among the animals of/forest|Mic.5.7
בְּקֶרֶב עַמִּים רַבִּים|1|in the midst of/peoples/many|Mic.5.7
בַּיּוֹם הַהוּא יִשָּׂא עֲלֵיכֶם מָשָׁל|4|on the day/that/someone will lift up/on you/a saying|Mic.2.4
וּמִי בָּמוֹת יְהוּדָה|2|and who?/the high places of/Yehudah|Mic.1.5
כִּי בָאָה עַד יְהוּדָה|3|for/it has come/to/Yehudah|Mic.1.9
וְלֹא תִשְׁתֶּה יָּיִן|1|and not/you will drink/wine|Mic.6.15
בְּפֶשַׁע יַעֲקֹב כָּל זֹאת|1|for the transgression of/Yaakov/all/this|Mic.1.5
לָכֵן תִּתְּנִי שִׁלּוּחִים|1|therefore/you will give/parting gifts|Mic.1.14
כִּי יָבוֹא בְאַרְצֵנוּ|2|if/it will come/in our land|Mic.5.5
וְעַתָּה נֶאֶסְפוּ עָלַיִךְ|1|and now/they have gathered/on you|Mic.4.11
עַל בָּמֳתֵי אָרֶץ|2|on/the high places of/earth|Mic.1.3
בְּאוֹר הַבֹּקֶר יַעֲשׂוּהָ|2|at light/the morning/they do it|Mic.2.1
כְּעֵדֶר בְּתוֹךְ הַדָּבְרוֹ|1|like a flock/in the midst of/its pasture|Mic.2.12
וְכִתְּתוּ חַרְבֹתֵיהֶם לְאִתִּים|0|and they will beat/their swords/into plowshares|Mic.4.3
צָעִיר לִהְיוֹת בְּאַלְפֵי יְהוּדָה|3|insignificant/to be/among the families of/Yehudah|Mic.5.1
כִּי אֵשֵׁב בַּחֹשֶׁךְ|1|for/I sit/in darkness|Mic.7.8
וְכָל פְּסִילֶיהָ יֻכַּתּוּ|2|and all/its images/they will be crushed|Mic.1.7
רֵאשִׁית חַטָּאת הִיא לְבַת צִיּוֹן|4|the beginning of/sin/it/for the daughter of/Tziyon|Mic.1.13
וְהָלְכוּ גּוֹיִם רַבִּים|0|and they will come/nations/many|Mic.4.2
כִּי מִצִּיּוֹן תֵּצֵא תוֹרָה|1|for/from Tziyon/it will go out/instruction|Mic.4.2`,
`כִּי עַד סִירִים סְבֻכִים|2|for/to/thorns/interwoven|Nam.1.10
וְעַל בְּנֵי הַמֶּלֶךְ|1|and on/sons of/the king|Zep.1.8
לֹא תָקוּם פַּעֲמַיִם|1|not/it will arise/two times|Nam.1.9
כִּי אֶתֵּן אֶתְכֶם לְשֵׁם וְלִתְהִלָּה|3|for/I will make/you/a name/and praise|Zep.3.20
וְנָטִיתִי יָדִי עַל יְהוּדָה|0|and I will stretch out/my hand/on/Yehudah|Zep.1.4
וְלֹא יִמָּצֵא בְּפִיהֶם|2|and not/it will be found/in their mouth|Zep.3.13
מִמְשַׁק חָרוּל וּמִכְרֵה מֶלַח וּשְׁמָמָה|2|a place possessed of/nettle/and a pit of/salt/and a waste|Zep.2.9
כֻּלֹּה בְּחַכָּה הֵעֲלָה|1|all of it/with a fish hook/he brings up|Hab.1.15
וַיְמַלֵּא טֶרֶף חֹרָיו|2|and it filled/prey/its hole|Nam.2.13
וְיֵט יָדוֹ עַל צָפוֹן|3|and he may stretch out/his hand/on/north|Zep.2.13
בְּסוּפָה וּבִשְׂעָרָה דַּרְכּוֹ|1|in storm-wind/and in storm/his way|Nam.1.3
כִּי רָשָׁע מַכְתִּיר אֶת הַצַּדִּיק|1|for/wicked/surrounding/·/the righteous|Hab.1.4
וְתָמִיד לַהֲרֹג גּוֹיִם|0|and continually/to kill/nations|Hab.1.17
אִם יִתְמַהְמָהּ חַכֵּה לוֹ|1|if/it will delay/wait/for it|Hab.2.3
מֵעַל פְּנֵי הָאֲדָמָה|1|from on/the surface of/the ground|Zep.1.2
וְלֵב נָמֵס וּפִק בִּרְכַּיִם|0|and heart/melting/and tottering/knees|Nam.2.11
שָׁמַעְתִּי וַתִּרְגַּז בִּטְנִי|1|I heard/and it trembled/my belly|Hab.3.16
וְלֹא יֵצֵא לָנֶצַח|2|and not/it comes forth/to perpetuity|Hab.1.4
לֹא עָשָׂה אֹכֶל|1|not/it produces/food|Hab.3.17
וְקַלּוּ מִנְּמֵרִים סוּסָיו|1|and they are swift/more than leopards/its horses|Hab.1.8`,
`בְּיוֹם עֶשְׂרִים וְאַרְבָּעָה לַחֹדֶשׁ|3|on day/twenty/and four/of the month|Hag.1.15
כַּאֲשֶׁר יַחְמֹל אִישׁ|2|just as/he has compassion/everyone|Mal.3.17
וְלֹא תְשַׁכֵּל לָכֶם הַגֶּפֶן בַּשָּׂדֶה|1|and not/it will prove barren/of you/the vine/in the field|Mal.3.11
שִׂימוּ נָא לְבַבְכֶם|0|set/please/your heart|Hag.2.18
וּמִלֵּאתִי אֶת הַבַּיִת הַזֶּה כָּבוֹד|2|and I will fill/·/the house/this/splendor|Hag.2.7
כִּי גָדוֹל שְׁמִי בַּגּוֹיִם|3|for/great/my name/among the nations|Mal.1.11
כִּי שָׁמַרְנוּ מִשְׁמַרְתּוֹ|2|that/we have kept/his charge|Mal.3.14
וִיהִי טֶרֶף בְּבֵיתִי|1|so it may be/food/in my house|Mal.3.10
מִיֶּדְכֶם הָיְתָה זֹּאת|1|from your hand/it was/this|Mal.1.9
מִן הַיּוֹם הַזֶּה|1|from/the day/this|Hag.2.18
וָאָשִׂים אֶת הָרָיו שְׁמָמָה|3|and I have made/·/his mountains/a waste|Mal.1.3
מִיּוֹם עֶשְׂרִים וְאַרְבָּעָה לַתְּשִׁיעִי|0|from day/twenty/and four/of the ninth|Hag.2.18
מִן הַיּוֹם הַזֶּה|1|from/the day/this|Hag.2.19
כִּי בְךָ בָחַרְתִּי|2|for/you/I have chosen|Hag.2.23
בְּיַד חַגַּי הַנָּבִיא|2|by the hand of/Chaggai/the prophet|Hag.1.3
תּוֹרַת אֱמֶת הָיְתָה בְּפִיהוּ|0|the instruction of/truth/it was/in his mouth|Mal.2.6
כִּי הוּא כְּאֵשׁ מְצָרֵף|2|for/he/like the fire of/a refiner|Mal.3.2
כָּל מַעֲשֵׂה יְדֵיהֶם|2|all/the work of/their hands|Hag.2.14
וּבְחָנוּנִי נָא בָּזֹאת|0|and test me/please/by this|Mal.3.10
אֲשֶׁר רָאָה אֶת הַבַּיִת הַזֶּה|1|who/he saw/·/the house/this|Hag.2.3`,
`הָסִירוּ הַבְּגָדִים הַצֹּאִים|1|remove/the garments/filthy|Zec.3.4
בְּאַרְבָּעָה לַחֹדֶשׁ הַתְּשִׁעִי|0|on four/of the month/ninth|Zec.7.1
וְגַם אַתָּה תָּדִין אֶת בֵּיתִי|4|and also/you/you will govern/·/my house|Zec.3.7
אֶת יְהוֹשֻׁעַ הַכֹּהֵן הַגָּדוֹל|1|·/Yehoshua/the kohen/great|Zec.3.1
שְׁנֵי צַנְתְּרוֹת הַזָּהָב|2|two/the pipes of/gold|Zec.4.12
עַל אֶבֶן אַחַת|2|on/a stone/one|Zec.3.9
אֲשֶׁר יֵעוֹר מִשְּׁנָתוֹ|1|who/he is roused/from his sleep|Zec.4.1
וְאָמַרְתָּ אֵלָיו לֵאמֹר|0|and you will say/to him/saying|Zec.6.12
רְאֵה הֶעֱבַרְתִּי מֵעָלֶיךָ עֲוֹנֶךָ|0|see/I have taken away/from on you/your iniquity|Zec.3.4
וְאַלְמָנָה וְיָתוֹם גֵּר וְעָנִי|1|and widow/and fatherless/stranger/and poor|Zec.7.10
וַיְהִי בִּשְׁנַת אַרְבַּע|2|and it was/in year/four|Zec.7.1
וְהִנֵּה אַרְבַּע מַרְכָּבוֹת יֹצְאוֹת|1|and there/four/chariots/coming forth|Zec.6.1
כִּי הִנֵּה הָאֶבֶן|2|for/there/the stone|Zec.3.9
וָאֶשָּׂא אֶת עֵינַי|2|and I lifted up/·/my eyes|Zec.2.1
כִּי הִנְנִי מֵבִיא אֶת עַבְדִּי|4|for/here I am/about to bring/·/my servant|Zec.3.8
לָמֹד אֶת יְרוּשָׁלִַם|2|to measure/·/Yerushalayim|Zec.2.6
וְלָנֶה בְּתוֹךְ בֵּיתוֹ|1|and it will lodge/in the midst of/his house|Zec.5.4
וָאֶשָּׂא עֵינַי וָאֵרֶא|0|and I lifted up/my eyes/and I saw|Zec.2.5
אֲשֶׁר בָּהּ הַסּוּסִים הַשְּׁחֹרִים|2|which/with it/the horses/black|Zec.6.6
בֵּיתִי יִבָּנֶה בָּהּ|0|my house/it will be rebuilt/in it|Zec.1.16`,
`וְכָבְשׁוּ אַבְנֵי קֶלַע|1|and they will subdue/the stones of/a sling|Zec.9.15
וְעֵינָיו תִּמַּקְנָה בְחֹרֵיהֶן|2|and its eyes/they will rot/in their sockets|Zec.14.12
יִהְיֶה לְבֵית יְהוּדָה לְשָׂשׂוֹן וּלְשִׂמְחָה|3|it will become/for the house of/Yehudah/joy/and gladness|Zec.8.19
וְנִשְׁאַר גַּם הוּא|0|and it will be left/also/it|Zec.9.7
וַיִּשְׁקְלוּ אֶת שְׂכָרִי|0|and they weighed out/·/my wage|Zec.11.12
דַּבְּרוּ אֱמֶת אִישׁ אֶת רֵעֵהוּ|2|speak/truth/each/with/his neighbor|Zec.8.16
אִישׁ בְּיַד רֵעֵהוּ וּבְיַד מַלְכּוֹ|0|each/in the hand of/his neighbor/and in the hand of/his king|Zec.11.6
לֹא יִהְיֶה עוֹד|1|not/it will be/again|Zec.14.11
הוּא יִקְרָא בִשְׁמִי|1|it/it will call/on my name|Zec.13.9
וְיֹצֵר רוּחַ אָדָם|2|and formed/the spirit of/a human|Zec.12.1
וְהִכָּה בַיָּם גַּלִּים|2|and he will strike/in the sea/waves|Zec.10.11
אַל תַּחְשְׁבוּ בִּלְבַבְכֶם|2|may not/you plan/in your heart|Zec.8.17
וַהֲסִרֹתִי דָמָיו מִפִּיו|2|and I will remove/its blood/from its mouth|Zec.9.7
וְהַקּוֹסְמִים חָזוּ שֶׁקֶר|2|and the diviners/they see/falsehood|Zec.10.2
וָאֶקְחָה שְׁלֹשִׁים הַכֶּסֶף|1|and I took/thirty/the silver|Zec.11.13
אֶת כָּל הָעַמִּים|2|with/all/the peoples|Zec.11.10
וְעָבַר בַּיָּם צָרָה|2|and he will pass/in the sea/trouble|Zec.10.11
וַאֲשַׁלַּח אֶת כָּל הָאָדָם|3|so I may send/·/every/person|Zec.8.10
הִנְנִי מוֹשִׁיעַ אֶת עַמִּי|3|here I am/about to save/·/my people|Zec.8.7
עַל כָּל הָאָרֶץ|2|over/all/the earth|Zec.14.9`
];
