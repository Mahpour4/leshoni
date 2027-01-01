// The Navi word bank: 8,000 different words, by sefer and perek, in the order of naviParts in tanach.js.
// Each word is Hebrew|meaning|sefer.perek.pasuk|kind (a: a verb, n: a noun, p: a name, o: anything else). A word is written as it
// looks on its own, and is listed in only one place, though it may come up in many.
// Each phrase is the words|which one is left out|the meaning of each word|sefer.perek.pasuk.
// Text, grammar and word meanings: Translators Amalgamated Hebrew OT, STEPBible.org, based on work at Tyndale House, Cambridge
// (https://STEPBible.github.io/STEPBible-Data), CC BY 4.0. Changes: the word meanings were joined into natural English, names were put
// into Hebrew, and words were chosen for students. Common words are left out: words that come up 60 times or more in Tanach,
// names that come up 25 times or more, and everyday words such as numbers. The meanings are short study glosses and should be checked by a teacher.
const naviBank = [
`קָצִיר|harvest|Jos.3.15|n
הוֹבִישׁ|he dried up|Jos.2.10|a
זָבַת|flowing of|Jos.5.6|o
מַצּוֹת|unleavened bread|Jos.5.11|n
נְקִיִּם|free|Jos.2.17|o
וּדְבָשׁ|and honey|Jos.5.6|n
נָמֹגוּ|they have melted away|Jos.2.9|a
בַּחַלּוֹן|in the window|Jos.2.18|n
וַיִּמַּס|and it melted|Jos.2.11|a
נֵד|a heap|Jos.3.13|n
גְּדוֹתָיו|its banks|Jos.3.15|n
תֵּחָת|you be dismayed|Jos.1.9|a
הַשָּׁנִי|the scarlet|Jos.2.18|n
וֶאֱמָץ|and be bold|Jos.1.6|a
תִּקְוַת|the cord of|Jos.2.18|n
מִשְּׁבֻעָתֵךְ|from your oath|Jos.2.17|n
לַחְפֹּר|to spy out|Jos.2.2|o
הַמַּעְבְּרוֹת|the fords|Jos.2.7|n
צֵידָה|food|Jos.1.11|n
הַיִּלֹּדִים|born|Jos.5.5|o
חֲמֻשִׁים|arrayed for battle|Jos.1.14|o
מֵעֲבוּר|some of the produce of|Jos.5.11|n
מִמָּחֳרַת|from the next day of|Jos.5.11|n
הַגָּגָה|to the roof|Jos.2.6|n
וּלְעוֹג|and to Og|Jos.2.10|p
הֶחָרָבָה|the dry ground|Jos.4.18|n
תַּנְחִיל|you will cause to inherit|Jos.1.6|a
בַּמִּדָּה|by measurement|Jos.3.4|n
הֶחֱרַמְתֶּם|you totally destroyed|Jos.2.10|a
תַּשִּׂיגוּם|you will overtake them|Jos.2.5|a
יִתְיַצֵּב|he will stand|Jos.1.5|a
אַרְפְּךָ|I will abandon you|Jos.1.5|a
יַמְרֶה|he will rebel toward|Jos.1.18|a
תִּקְשְׁרִי|you will bind|Jos.2.18|a
וַתִּקְשֹׁר|and she bound|Jos.2.21|a
חֲלוּצֵי|armed of|Jos.4.13|o
טַפְּכֶם|your little one|Jos.1.14|n
מִתְּבוּאַת|some of the produce of|Jos.5.12|n
וֶאֱמַץ|and be bold|Jos.1.7|a
וַתִּצְפְּנוֹ|and she hid him|Jos.2.4|a
וַתִּטְמְנֵם|and she had hidden them|Jos.2.6|a
וְהָגִיתָ|and you will meditate|Jos.1.8|a
שֹׁטְרֵי|officers of|Jos.1.10|o
הַשֹּׁטְרִים|the officers|Jos.3.2|o
שְׁלוּפָה|drawn|Jos.5.13|o
נַעַלְךָ|your sandal|Jos.5.15|n
גַּלּוֹתִי|I have rolled away|Jos.5.9|a
אֵימַתְכֶם|your dread|Jos.2.9|n
בְּפִשְׁתֵּי|among the flax of|Jos.2.6|n
נִטְבְּלוּ|they were dipped|Jos.3.15|a
תַּעֲרֹץ|you be terrified|Jos.1.9|a
יְרֻשַּׁתְכֶם|your possession|Jos.1.15|n
בַּיַּבָּשָׁה|on the dry ground|Jos.4.22|n
הַמָּן|the mon|Jos.5.12|n
מָן|mon|Jos.5.12|n
מִמַּצַּב|from the standing-place of|Jos.4.3|n
בַּמָּלוֹן|at the lodging place|Jos.4.3|n
הַמָּלוֹן|the lodging place|Jos.4.8|n
חוּט|the thread of|Jos.2.18|n
שַׁל|take off|Jos.5.15|a`,
`מְהֵרָה|quickly|Jos.8.19|o
מַכָּה|a defeat|Jos.10.10|n
הַחֵרֶם|the devoted thing|Jos.6.18|n
הָרִיעוּ|shout|Jos.6.10|a
עֹרֶף|a neck|Jos.7.8|n
מֵחֲרוֹן|from the burning of|Jos.7.26|n
קֶצֶף|wrath|Jos.9.20|n
נְבָלָה|disgraceful folly|Jos.7.15|n
וּמֵאַיִן|and from where|Jos.9.8|o
וְהֶחָלוּץ|and the armed|Jos.6.7|o
וְשֹׁאֲבֵי|and drawers of|Jos.9.21|o
בַּכִּידוֹן|with the javelin|Jos.8.18|n
שָׁמְעוֹ|report of him|Jos.6.27|n
חוֹף|the coast of|Jos.9.1|n
וַיָּרִיעוּ|and they shouted|Jos.6.20|a
גָּנְבוּ|they have stolen|Jos.7.11|a
לְחֵרֶם|into a devoted thing|Jos.6.18|n
שִׂמְלֹתָיו|his clothes|Jos.7.6|n
הַיּוֹבְלִים|rams’ horns|Jos.6.4|n
הַמְרַגְּלִים|who had spied out|Jos.6.22|o
עֲשַׁן|the smoke of|Jos.8.20|n
אָץ|it hastened|Jos.10.13|a
חֹטְבֵי|cutters of|Jos.9.21|o
בָּלִים|worn out|Jos.9.4|o
בָּלוֹת|worn out|Jos.9.5|o
נִקֻּדִים|crumbs|Jos.9.5|n
צַוְּארֵי|the necks of|Jos.10.24|n
וּשְׂלָמוֹת|and garments|Jos.9.5|n
תַּרְחִיקוּ|you go far away|Jos.8.4|a
וּמְצֹרָרִים|and tied up|Jos.9.4|o
תַּחֲרִימוּ|you should totally destroy|Jos.6.18|a
הֶחֱרִם|he totally destroyed|Jos.10.28|a
וַיַּחֲרֵם|and he totally destroyed|Jos.10.37|a
הִתְבַּקָּעוּ|they have split|Jos.9.13|a
וַיַּצִּקֻם|and they poured them out|Jos.7.23|a
מִשְׁקָלוֹ|its weight|Jos.7.21|n
תֶּרֶף|you let drop|Jos.10.6|a
תָּרִיעוּ|you must shout|Jos.6.10|a
וַהֲרִיעֹתֶם|and you will shout|Jos.6.10|a
יְיַסְּדֶנָּה|he will found it|Jos.6.26|a
תָּבֹזּוּ|you will plunder|Jos.8.2|a
וְהַטַּף|and the little one|Jos.8.35|n
צַוְּארֵיהֶם|their necks|Jos.10.24|n
אֹרְבִים|lying in wait|Jos.8.4|o
וְאִמְצוּ|and be bold|Jos.10.25|a
הֵנִיף|anyone has wielded|Jos.8.31|a
וַיִּמְעֲלוּ|and they acted unfaithfully|Jos.7.1|a
יִקֹּם|it avenged itself on|Jos.10.13|a
הֶחְבְּאַתָה|she hid|Jos.6.17|a
הֶחְבִּיאָה|she hid|Jos.6.25|a
וְהַקְּלָלָה|and the curse|Jos.8.34|n
וַיֵּחָבְאוּ|and they hid themselves|Jos.10.16|a
נֶחְבְּאִים|hidden|Jos.10.17|o
נֶחְבְּאוּ|they had hidden themselves|Jos.10.27|a
טְמוּנִים|hidden|Jos.7.21|o
טְמוּנָה|hidden|Jos.7.22|o
דּוֹם|be still|Jos.10.12|a
וַיִּדֹּם|and it was still|Jos.10.13|a
תַּצִּיתוּ|you will set on fire|Jos.8.8|a
הַבָּרָד|the hail|Jos.10.11|n
שְׁלֵמוֹת|complete|Jos.8.31|o
וְהַשְּׂרִידִים|and the survivors|Jos.10.20|n
הַיּוֹבֵל|ram’s horn|Jos.6.5|n
יוֹבְלִים|rams’ horns|Jos.6.6|n
הַיֹּבְלִים|rams’ horns|Jos.6.13|n
הַתִּיקֵנוּ|we have drawn out|Jos.8.6|o
וַיִּנָּתְקוּ|and they were drawn out|Jos.8.16|a
תָּלָה|he hanged|Jos.8.29|a
וַיִּתְלֵם|and he hanged them|Jos.10.26|a
תְּלוּיִם|hanged|Jos.10.26|o
תְּיַגַּע|you make go wearily|Jos.7.3|a
וְרַגְּלוּ|and spy out|Jos.7.2|a
וַיְרַגְּלוּ|and they spied out|Jos.7.2|a
וָאֶחְמְדֵם|and I desired them|Jos.7.21|a
הַנְּשָׁמָה|breathing thing|Jos.10.40|n
וּבִצְעִירוֹ|and with his young|Jos.6.26|o
וְלוּ|and if|Jos.7.7|o
וַיִּסְקְלוּ|and they stoned|Jos.7.25|a
וּנְעָלוֹת|and sandals|Jos.9.5|n
וּנְעָלֵינוּ|and our sandals|Jos.9.13|n
הוֹאַלְנוּ|we had been willing|Jos.7.7|a
צֵידָם|their provision|Jos.9.5|n
מִצֵּידָם|some of their provision|Jos.9.14|n
הִצְטַיַּדְנוּ|we took as our provisions|Jos.9.12|a
כָּאֶזְרָח|as the native|Jos.8.33|n
שַׂלְמוֹתֵינוּ|our garments|Jos.9.13|n
בָּלוּ|they have worn out|Jos.9.13|a
גֹּשֶׁן|Goshen|Jos.10.41|p
וַעֲכַרְתֶּם|and you will trouble|Jos.6.18|a
עֲכַרְתָּנוּ|you have brought trouble to us|Jos.7.25|a
יַעְכֳּרְךָ|he will bring trouble to you|Jos.7.25|a
עֲקֵבוֹ|its rearguard|Jos.8.13|n
הָאַדֶּרֶת|the cloak|Jos.7.24|n
רִמִּיתֶם|you did deceive|Jos.9.22|a
קְצִינֵי|the commanders of|Jos.10.24|n
חָרַץ|he sharpened|Jos.10.21|a
וְחֹטְבֵי|and cutters of|Jos.9.23|o
וּמְטֻלָּאוֹת|and patched|Jos.9.5|o
בַּמּוֹרָד|at the descent|Jos.7.5|n
וְנֹאדוֹת|and the skin-bottles of|Jos.9.4|n
נֹאדוֹת|the skin-bottles of|Jos.9.13|n`,
`שָׂרִיד|a survivor|Jos.11.8|n
סַרְנֵי|the rulers of|Jos.13.3|n
צִידוֹן|Tzidon|Jos.11.8|p
עַזָּה|Azzah|Jos.15.47|p
תֹּצְאֹתָיו|its extremities|Jos.15.7|n
פִּתְאֹם|suddenly|Jos.11.7|o
חָזָק|strong|Jos.14.11|o
גֻּלֹּת|springs|Jos.15.19|n
מַמְלְכוּת|the kingdom of|Jos.13.12|n
כַּחוֹל|like the sand|Jos.11.4|n
וּפָגַע|and it touches|Jos.16.7|a
הַמִּישֹׁר|the plain|Jos.13.9|n
וְתָאַר|and it turns|Jos.15.9|a
הֶחֱרִים|he totally destroyed|Jos.11.12|a
לְרַגֵּל|to spy out|Jos.14.7|o
מִצַּד|from the side of|Jos.12.9|n
בְּצֻרוֹת|fortified|Jos.14.12|o
עוֹג|Og|Jos.12.4|p
תֹּצְאוֹת|the extremities of|Jos.15.4|n
לָמַס|forced labor|Jos.17.13|n
נָחֲלוּ|they inherited|Jos.14.1|a
שָׁקְטָה|it was at peace|Jos.11.23|a
בְּבִקְעַת|in the valley of|Jos.11.17|n
בָּזְזוּ|they plundered|Jos.11.14|a
וַתִּצְנַח|and she went down|Jos.15.18|a
מַעְיַן|the spring of|Jos.15.9|n
נְסִיכֵי|the princes of|Jos.13.21|n
מַרְכְּבֹתֵיהֶם|their chariots|Jos.11.6|n
כְּמַחְלְקֹתָם|according to their divisions|Jos.11.23|n
תְּחִנָּה|favor|Jos.11.20|n
לְמַס|a slave gang of|Jos.16.10|n
יְרֻשָּׁה|a possession|Jos.12.6|n
נִחֲלוּ|they gave as a possession|Jos.14.1|a
הַחֲרִימָם|to totally destroy them|Jos.11.20|o
תֵּימָן|south|Jos.15.1|n
בַּמִּישֹׁר|in the plain|Jos.13.17|n
וַתְּסִיתֵהוּ|and she incited him|Jos.15.18|a
גְּלִילוֹת|the territories of|Jos.13.2|n
חַוֹּת|the villages of|Jos.13.30|n
נִחַל|he gave as a possession|Jos.13.32|a
הַיַּעְרָה|to the forest|Jos.17.15|n
וּבֵרֵאתָ|and you will cut down|Jos.17.15|a
וּבֵרֵאתוֹ|and you will cut it down|Jos.17.18|a
יִפְגְּעוּן|they touch|Jos.17.10|a
וַיִּוָּעֲדוּ|and they gathered|Jos.11.5|a
זָקַנְתָּה|you are old|Jos.13.1|a
וּמִתֵּימָן|and from south|Jos.12.3|n
בְּעַזָּה|in Azzah|Jos.11.22|p
בִּקְעַת|the valley of|Jos.11.8|n
הַקּוֹסֵם|the diviner|Jos.13.22|o
לְמַעֲלֵה|to the ascent of|Jos.15.7|n
הַגֹּשֶׁן|Goshen|Jos.11.16|p
וְגֹשֶׁן|and Goshen|Jos.15.51|p
יְלִידֵי|the those born of|Jos.15.14|n
אֹדוֹתַי|my causes|Jos.14.6|n
אֹדוֹתֶיךָ|your causes|Jos.14.6|n
וּלְקִנְיָנָם|and for their possession|Jos.14.4|n
תְּעַקֵּר|you will hamstring|Jos.11.6|a
עִקֵּר|he hamstrung|Jos.11.9|a`,
`נֵכָר|foreignness|Jos.24.20|n
מִבְצָר|fortification|Jos.19.35|n
מוּל|opposite to|Jos.18.18|n
סוּף|reed|Jos.24.6|o
הָרֹצֵחַ|the killer|Jos.20.5|o
מִקְלַט|the refuge of|Jos.21.13|n
הַנֵּכָר|foreignness|Jos.24.23|n
וַיִּקָּהֲלוּ|and they assembled|Jos.18.1|a
מַעַל|unfaithfulness|Jos.22.20|n
בַּחֵרֶם|in the devoted thing|Jos.22.20|n
בְּחֶלְקַת|in the portion of|Jos.24.32|n
מִבַּלְעֲדֵי|except|Jos.22.19|o
פָּגַע|it touches|Jos.19.34|a
מִבְצַר|the fortification of|Jos.19.29|n
מְעַלְתֶּם|you have acted unfaithfully|Jos.22.16|a
הַמַּעַל|the unfaithfulness|Jos.22.16|n
לְעֵדָה|a witness|Jos.24.27|n
בִּשְׁגָגָה|by inadvertence|Jos.20.3|n
לִגְבוּלֹתֶיהָ|to its borders|Jos.18.20|n
וּבְפָרָשִׁים|and with horsemen|Jos.24.6|n
וַיִּצְעֲקוּ|and they cried out|Jos.24.7|a
וְזֵיתִים|and olive trees|Jos.24.13|n
הֶאֱרִיכוּ|they made long|Jos.24.31|a
קָצֶף|anger|Jos.22.20|n
לְפַח|a trap|Jos.23.13|n
וּלְמוֹקֵשׁ|and a snare|Jos.23.13|n
מִתְּמוֹל|from yesterday|Jos.20.5|n
קַנּוֹא|jealous|Jos.24.19|o
לִנְחֹל|to divide for possession|Jos.19.49|o
וּלְדָבְקָה|and to cleave|Jos.22.5|o
תִּדְבָּקוּ|you will cling|Jos.23.8|a
וּדְבַקְתֶּם|and you will cling|Jos.23.12|a
וָאֶגֹּף|and I struck|Jos.24.5|a
אִמְרֵי|the words of|Jos.24.27|n
וַיִּתְיַצְּבוּ|and they presented themselves|Jos.24.1|a
רוֹצֵחַ|a killer|Jos.20.3|o
הָרוֹצֵחַ|the killer|Jos.20.6|o
וַתְּגָרֶשׁ|and it drove out|Jos.24.12|a
מִתְרַפִּים|showing yourself slack|Jos.18.3|o
יִקְצֹף|he will be angry|Jos.22.18|a
וְהִתְחַתַּנְתֶּם|and you will intermarry|Jos.23.12|a
בְּצִדֵּיכֶם|in your sides|Jos.23.13|n
וַעֲצוּמִים|and mighty|Jos.23.9|o
בְּמַעַל|in unfaithfulness|Jos.22.22|n
לִמְרָדְכֶם|by your rebelling|Jos.22.16|o
תִּמְרְדוּ|you are rebelling|Jos.22.18|a
תִּמְרֹדוּ|you rebel|Jos.22.19|a
לִמְרֹד|to rebel|Jos.22.29|o
גָּוַע|he did die|Jos.22.20|a
תְּכַחֲשׁוּן|you should deny|Jos.24.27|a
הַמִּקְלָט|refuge|Jos.20.2|n
לְמִקְלָט|a refuge|Jos.20.3|n
וּמִמַּחֲצִית|and from half of|Jos.21.25|n
וּבִשְׂלָמוֹת|and with garments|Jos.22.8|n
נִכְבְּשָׁה|it was subdued|Jos.18.1|a
כְּהֻנַּת|the priesthood of|Jos.18.7|n
יֶהְדֳּפֵם|he will drive them out|Jos.23.5|a
הַמְּתֹאָר|which is turned|Jos.19.13|o
הַנֶּגֶף|the plague|Jos.22.17|n
מִדְּאָגָה|from anxiety|Jos.22.24|n`,
`בָּרָק|Barak|Jdg.4.8|p
אֶפֶס|nevertheless|Jdg.4.9|n
הַמֶּרְכָּבָה|the chariot|Jdg.4.15|n
דְּבוֹרָה|Devorah|Jdg.4.5|p
וַיּוֹאֶל|and it was determined|Jdg.1.27|a
וַתִּשְׁקֹט|and it was at peace|Jdg.3.11|a
אֵלוֹן|great tree|Jdg.4.11|n
בְּחָזְקָה|with force|Jdg.4.3|n
בַּחֲדַר|in the chamber of|Jdg.3.24|n
הַלַּהַב|the blade|Jdg.3.22|n
וַיַּחֲרִימוּ|and they totally destroyed|Jdg.1.17|a
וַיַּחְגֹּר|and he girded|Jdg.3.16|a
מַעְבְּרוֹת|the fords of|Jdg.3.28|n
לְנַסּוֹת|to put to test|Jdg.3.1|o
וַתִּכָּנַע|and it was subdued|Jdg.3.30|a
חֹתֵן|father-in-law of|Jdg.1.16|o
שָׁלַף|he drew out|Jdg.3.22|a
הַפְּסִילִים|the idols|Jdg.3.19|n
לְסִיסְרָא|to Sisera|Jdg.4.12|p
בְּהֹנוֹת|the thumbs of|Jdg.1.6|n
הַתְּמָרִים|the palm trees|Jdg.1.16|n
בְּרַקָּתוֹ|in his temple|Jdg.4.21|n
הַמְּקֵרָה|the coolness|Jdg.3.20|n
בַּתְּחִלָּה|at the first|Jdg.1.1|n
וּבָרָק|and Barak|Jdg.4.16|p
דְּבֹרָה|Devorah|Jdg.4.14|p
וַיָּחִילוּ|and they writhed|Jdg.3.25|a
וַיַּכְעִסוּ|and they provoked to anger|Jdg.2.12|a
תִּפְאַרְתְּךָ|your honor|Jdg.4.9|n
אָפֵר|I will break|Jdg.2.1|a
אֲגָרֵשׁ|I will drive out|Jdg.2.3|a
תִּתֹּצוּן|you will pull down|Jdg.2.2|a
מִמַּעַלְלֵיהֶם|any of their deeds|Jdg.2.19|n
נַסּוֹת|to put to test|Jdg.2.22|o
וּמָשַׁכְתָּ|and you will march|Jdg.4.6|a
וּמָשַׁכְתִּי|and I will draw|Jdg.4.7|a
וַיַּכְנַע|and he subdued|Jdg.4.23|a
וְקָשָׁה|and hard|Jdg.4.24|o
לְצִדִּים|sides|Jdg.2.3|n
יְתַד|the peg of|Jdg.4.21|n
וְהַיָּתֵד|and the peg|Jdg.4.22|n
וַיָּתִירוּ|and they caused to spy out|Jdg.1.23|a
מֵסִיךְ|covering|Jdg.3.24|o
וְסִיסְרָא|and Sisera|Jdg.4.17|p
בַּעֲלִיַּת|in the roof chamber of|Jdg.3.20|n
הָעַלִיָּה|the roof chamber|Jdg.3.23|n
וַיִּלְחֲצוּ|and they pressed|Jdg.1.34|a
לֹחֲצֵיהֶם|oppressed them|Jdg.2.18|o
מְקֻצָּצִים|cut off|Jdg.1.7|o
וַיָּהָם|and he routed|Jdg.4.15|a
בָּרִיא|fat|Jdg.3.17|o
שֹׁסֵיהֶם|their plunderers|Jdg.2.16|o
לְמַדָּיו|to his garments|Jdg.3.16|n
וַיֵּצֶר|and it was distress|Jdg.2.15|a
וּדְבוֹרָה|and Devorah|Jdg.4.4|p
צָמֵאתִי|I am thirsty|Jdg.4.19|a
הִתְמַהְמְהָם|they delayed|Jdg.3.26|o
וְנָעָל|and he locked|Jdg.3.23|a
נְעֻלוֹת|locked|Jdg.3.24|o
נְבִיאָה|a prophetess|Jdg.4.4|n
נֹאוד|the skin-bottle of|Jdg.4.19|n`,
`הַלָּז|this|Jdg.6.20|o
כָּרַע|he bowed down|Jdg.5.27|a
הַגִּזָּה|the fleece|Jdg.6.37|n
הָאֵלָה|the oak|Jdg.6.11|n
לוּ|if|Jdg.8.19|o
אֵיפֹה|where|Jdg.8.18|o
נָתַץ|he has torn down|Jdg.6.30|a
גְּדִי|a kid of|Jdg.6.19|n
חֶמְאָה|curd|Jdg.5.25|n
מִשְׁקַל|the weight of|Jdg.8.26|n
וְאַיֵּה|and where|Jdg.6.13|o
בֶּטַח|security|Jdg.8.11|n
חָדְלוּ|they ceased|Jdg.5.6|a
הַכַּדִּים|the jars|Jdg.7.16|n
עֲיֵפִים|exhausted|Jdg.8.4|o
וְאֵיפַת|and an ephah of|Jdg.6.19|n
שָׁרְשָׁם|their root|Jdg.5.14|n
אֳרָחוֹת|roads|Jdg.5.6|n
חָדֵלּוּ|they ceased|Jdg.5.7|a
וְלִגְמַלֵּיהֶם|and to their camels|Jdg.6.5|n
הַמַּצּוֹת|the unleavened bread|Jdg.6.20|n
אֲזַמֵּר|I will sing praises|Jdg.5.3|a
בְּצַוְּארֵי|on the necks of|Jdg.8.21|n
לְעֶזְרַת|to the help of|Jdg.5.23|n
בַּמַּעֲרָכָה|in the row|Jdg.6.26|n
נֶזֶם|the earring of|Jdg.8.24|n
נִזְמֵי|the earrings of|Jdg.8.24|n
קוֹצֵי|the thorns of|Jdg.8.7|n
יָלֹק|he will lap up|Jdg.7.5|a
הַמֲלַקְקִים|those lapped|Jdg.7.6|o
צְבָעִים|colored cloth|Jdg.5.30|n
הַשַּׂהֲרֹנִים|the ornaments|Jdg.8.21|n
הַבַּרְקֳנִים|briers|Jdg.8.7|n
אֲתֹנוֹת|female donkeys|Jdg.5.10|n
הַמִּשְׁעֶנֶת|the staff|Jdg.6.21|n
וַתָּעָז|and it prevailed|Jdg.6.2|a
בַּפָּרוּר|in the pot|Jdg.6.19|n
מְרוֹמֵי|the heights of|Jdg.5.18|n
וּבַמַּצּוֹת|and the unleavened bread|Jdg.6.21|n
שֶׁבְיְךָ|your captive|Jdg.5.12|n
אֲמָרֶיהָ|her words|Jdg.5.29|n
לְאֵפוֹד|into an ephod|Jdg.8.27|n
וּשֲׁבֵה|and take captive|Jdg.5.12|a
וָאֲגָרֵשׁ|and I drove out|Jdg.6.9|a
הַדַּל|the weak|Jdg.6.15|o
רַחֲמָתַיִם|two wombs|Jdg.5.30|n
שִׁבְרוֹ|its interpretation|Jdg.7.15|n
וְהָרַסְתָּ|and you will tear down|Jdg.6.25|a
לְצַוְּארֵי|for the necks of|Jdg.5.30|n
נֻתַּץ|it was torn down|Jdg.6.28|a
אֶתֹּץ|I will tear down|Jdg.8.9|a
חֵרַפְתֶּם|you taunted|Jdg.8.15|a
נְטָשָׁנוּ|he has abandoned us|Jdg.6.13|a
הַמְּעָרוֹת|the caves|Jdg.6.2|n
הֶחֱרִיד|he routed|Jdg.8.12|a
כְּדֵי|according to the abundance of|Jdg.6.5|n
מְלוֹא|the fullness of|Jdg.6.38|n
הָאַרְגָּמָן|purple|Jdg.8.26|n
הַכּוֹכָבִים|the stars|Jdg.5.20|n
הַמָּעוֹז|the place of refuge|Jdg.6.26|n
בַּגֹּרֶן|on the threshing floor|Jdg.6.37|n
יִכְרַע|he will bow down|Jdg.7.5|a
וַיִּכָּנַע|and it was subdued|Jdg.8.28|a
וְאֶצְרְפֶנּוּ|so I may test it|Jdg.7.4|o
טָל|dew|Jdg.6.39|n
רָעָשָׁה|it shook|Jdg.5.4|a
הַשִּׂמְלָה|the garment|Jdg.8.25|n
וְחָלְפָה|and she pierced|Jdg.5.26|a
לְאַדִּירִים|of nobles|Jdg.5.13|o
מִמְּסִלּוֹתָם|from their highways|Jdg.5.20|n
אַדִּירִים|nobles|Jdg.5.25|o
לַיָּתֵד|to the peg|Jdg.5.26|n
בִּרְכֵיהֶם|their knees|Jdg.7.6|n
כָּאַרְבֶּה|like locust|Jdg.7.12|n
הַצָּעִיר|the insignificant|Jdg.6.15|o
שִׂיחוּ|tell out|Jdg.5.10|a
תָּמֻשׁ|you depart|Jdg.6.18|a
לְחוֹקְקֵי|for commanders of|Jdg.5.9|o
מְחֹקְקִים|commanders|Jdg.5.14|o
לֹחֲצֵיכֶם|oppressed you|Jdg.6.9|o
בְּשֵׂיבָה|in old age|Jdg.8.32|n
נָטָפוּ|they dropped|Jdg.5.4|a
נָטְפוּ|they dropped|Jdg.5.4|a
וְכַדִּים|and jars|Jdg.7.16|n
הַמִּתְנַדְּבִים|those volunteered|Jdg.5.9|o
אֶחֱרוּ|they have delayed|Jdg.5.28|a
בִּפְרֹעַ|when acted as leaders|Jdg.5.2|o
נָזְלוּ|they flowed|Jdg.5.5|a
מַצִּיג|placing|Jdg.6.37|o
תַּצִּיג|you will set|Jdg.7.5|a
בְּיֶקֶב|at the winepress of|Jdg.7.25|n
וְדַשְׁתִּי|and I will thresh|Jdg.8.7|a
וַיַּצֵּג|and he placed|Jdg.8.27|a
וָרֹמַח|and a spear|Jdg.5.8|n
בַּסַּל|in the basket|Jdg.6.19|n
וַיַּחַץ|and he divided|Jdg.7.16|a
כְּתֹאַר|like the appearance of|Jdg.8.18|n
עִקְּבֵי|the heels of|Jdg.5.22|n
וּמָחֲצָה|and she smashed|Jdg.5.26|a
יִתְפָּאֵר|it should glorify itself|Jdg.7.2|a
וְלַפִּדִים|and torches|Jdg.7.16|n
בַּלַּפִּדִים|on the torches|Jdg.7.20|n
חִקְרֵי|the searchings of|Jdg.5.16|n
רִקְמָה|embroidered material|Jdg.5.30|n
רִקְמָתַיִם|embroidered material|Jdg.5.30|n
הַמְּצָדוֹת|the strongholds|Jdg.6.2|n
אֹדוֹת|the causes of|Jdg.6.7|n
הַתִּיכוֹנָה|middle|Jdg.7.19|o
עֲמֵלִים|workmen|Jdg.5.26|o
וַיִּדַּל|and it became low|Jdg.6.6|a
צֵדָה|provision|Jdg.7.8|n
וְהָלְמָה|and she struck|Jdg.5.26|a
מִחְיָה|sustenance|Jdg.6.4|n
מִבְצִיר|more than the grape harvest of|Jdg.8.2|n
לְחוֹף|to the coast of|Jdg.5.17|n
גִּזַּת|the fleece of|Jdg.6.37|n
וַיִּמֶץ|and he drained|Jdg.6.38|a
בַּגִּזָּה|by the fleece|Jdg.6.39|n
הָאַשְׁמֹרֶת|the watch|Jdg.7.19|n
עֹלְלוֹת|the gleanings of|Jdg.8.2|n`,
`מִמָּחֳרָת|from next day|Jdg.9.42|n
הַגֶּפֶן|the vine|Jdg.9.13|n
שִׁכְמוֹ|his shoulder|Jdg.9.48|n
פָּשְׁטוּ|they made a raid|Jdg.9.44|a
לָנוּעַ|to sway|Jdg.9.9|o
מִגְדַּל|the tower of|Jdg.9.46|n
פְּלִיטֵי|the fugitives of|Jdg.12.4|n
הָאָטָד|the thorn bush|Jdg.9.14|n
וַיִּצָּעֵק|and it was summoned|Jdg.12.1|a
וַתִּקְצַר|and it was short|Jdg.10.16|a
וַיִּתֹּץ|and he pulled down|Jdg.9.45|a
שְׁלֹף|draw|Jdg.9.54|a
רֵיקִים|unprincipled|Jdg.9.4|o
פֶּלַח|a mill-stone of|Jdg.9.53|n
הַצְּרִיחַ|the underground chamber|Jdg.9.49|n
וַיֶּאֶרְבוּ|and they lay in wait|Jdg.9.34|a
וַיִּכָּנְעוּ|and they were subdued|Jdg.11.33|a
גַּג|the roof of|Jdg.9.51|n
וַיַּצִּיתוּ|and they set on fire|Jdg.9.49|a
הַמַּאְרָב|the ambush|Jdg.9.35|n
טַבּוּר|the center of|Jdg.9.37|n
תִּנְחַל|you will have an inheritance|Jdg.11.2|a
וַיִּזְרָעֶהָ|and he sowed it|Jdg.9.45|a
לַגָּפֶן|to the vine|Jdg.9.12|n
וַתִּצְעֲקוּ|and you cried out|Jdg.10.12|a
בַּעֲמַל|at the trouble of|Jdg.10.16|n
בְּצִלִּי|in my shade|Jdg.9.15|n
וַיִּבְגְּדוּ|and they dealt treacherously|Jdg.9.23|a
וַיְגָרְשׁוּ|and they drove out|Jdg.11.2|a
וַתְּגָרְשׁוּנִי|and you did drive me out|Jdg.11.7|a
וּפָשַׁטְתָּ|and you will make a raid|Jdg.9.33|a
מְאָרְבִים|ambushers|Jdg.9.25|o
וֶאֱרֹב|and lie in wait|Jdg.9.32|a
וַיֶּאֱרֹב|and he lay in wait|Jdg.9.43|a
לַתְּאֵנָה|to the fig tree|Jdg.9.10|n
הַתְּאֵנָה|the fig tree|Jdg.9.11|n
לַזַּיִת|to the olive tree|Jdg.9.8|n
תִּירוֹשִׁי|my new wine|Jdg.9.13|n
חֲסוּ|take refuge|Jdg.9.15|a
וַיִּבְצְרוּ|and they gathered grapes|Jdg.9.27|a
וַיִּתְלַקְּטוּ|and they joined themselves|Jdg.11.3|a
הִכְרַעְתִּנִי|you have brought low me|Jdg.11.35|a
קִלֲלַת|the curse of|Jdg.9.57|n
וַיִּדַּר|and he vowed|Jdg.11.30|a
נָדָר|he had vowed|Jdg.11.39|a
וַיִּגְזְלוּ|and they robbed|Jdg.9.25|a
וַיִּשְׂכֹּר|and he hired|Jdg.9.4|a
כִּגְמוּל|according to the dealing of|Jdg.9.16|n
וַתָּרִץ|and it crushed|Jdg.9.53|a
וַיְרֹצְצוּ|and they crushed|Jdg.10.8|a
לָחֲצוּ|they oppressed|Jdg.10.12|a
דִּשְׁנִי|my fatness|Jdg.9.9|n
וַיֶּחֱצֵם|and he divided them|Jdg.9.43|a
פָּצִיתִי|I have opened|Jdg.11.35|a
פָּצִיתָה|you have opened|Jdg.11.36|a
פְּקִידוֹ|his deputy|Jdg.9.28|n
גֻּלְגָּלְתּוֹ|his skull|Jdg.9.53|n
לְקָצִין|a commander|Jdg.11.6|n
וּלְקָצִין|and into commander|Jdg.11.11|n
יְחִידָה|an only|Jdg.11.34|o
מְעוֹנְנִים|soothsayer|Jdg.9.37|o
וַיִּדְקְרֵהוּ|and he pierced through him|Jdg.9.54|a
וּבִמְחֹלוֹת|and with dancing|Jdg.11.34|n
עֲיָרִם|donkeys|Jdg.12.14|n
בְּתָרְמָה|in treachery|Jdg.9.31|n`,
`מָנוֹחַ|Manoach|Jdg.13.2|p
חִטִּים|wheat|Jdg.15.1|n
קְצִיר|the harvest of|Jdg.15.1|n
הַחִידָה|the riddle|Jdg.14.14|n
בַּצָּמָא|with thirst|Jdg.15.18|n
וּמַסֵּכָה|and a molten image|Jdg.17.3|n
וּמָנוֹחַ|and Manoach|Jdg.13.9|p
עֲקָרָה|barren|Jdg.13.2|o
הֵתַלְתָּ|you have deceived|Jdg.16.10|a
מַחְלְפוֹת|the plaits of|Jdg.16.13|n
מִשְּׁנָתוֹ|from his sleep|Jdg.16.14|n
אֶחְדָּל|I will cease|Jdg.15.7|a
הִכִּירוּ|they recognized|Jdg.18.3|a
הַמִּשְׁתֶּה|the feast|Jdg.14.12|n
וְהָאֹרֵב|and the ambusher|Jdg.16.9|o
חֹרָבוּ|they have been dried|Jdg.16.7|a
טֻמְאָה|uncleanness|Jdg.13.7|n
מִקְצוֹתָם|from their ends|Jdg.18.2|n
הַפָּסֶל|the carved image|Jdg.18.20|n
פַּתִּי|entice|Jdg.14.15|a
הַמַּסֵּכָה|the molten image|Jdg.18.17|n
בִּלְחִי|with the jawbone of|Jdg.15.16|n
עַזָּתָה|to Azzah|Jdg.16.1|p
וַתְּיַשְּׁנֵהוּ|and she made sleep him|Jdg.16.14|a
מָתוֹק|a sweet|Jdg.14.14|o
זָנָב|tail|Jdg.15.4|n
לְמֵרֵעֵהוּ|to his companion|Jdg.14.20|n
לַחִים|fresh|Jdg.16.7|o
סְדִינִים|linen garments|Jdg.14.12|n
הַמַּסָּכֶת|the web|Jdg.16.13|n
וַיִּבְקַע|and he split open|Jdg.15.19|a
עַז|strong|Jdg.14.18|o
רַחֲבַת|broad of|Jdg.18.10|o
טְרִיָּה|fresh|Jdg.15.15|o
הִרְחִיקוּ|they had gone far away|Jdg.18.22|a
מִדְּבַשׁ|more than honey|Jdg.14.18|n
וַיַּדְבִּיקוּ|and they overtook|Jdg.18.22|a
וַיִּסָּמֵךְ|and he supported himself|Jdg.16.29|a
נַעְצְרָה|let us detain|Jdg.13.15|o
תַּעְצְרֵנִי|you will detain me|Jdg.13.16|a
תִּפְגְּעוּן|you should fall|Jdg.15.12|a
הֵרִיעוּ|they shouted|Jdg.15.14|a
חֲגוּרִים|girded|Jdg.18.16|o
הֶחָגוּר|girded|Jdg.18.17|o
הַבְּרִיחַ|the bar|Jdg.16.3|n
מַחֲרִיב|desolator of|Jdg.16.24|o
הֶחָדְרָה|to the chamber|Jdg.15.1|n
זָיִת|olive tree|Jdg.15.5|n
בַּחֶדֶר|in the chamber|Jdg.16.9|n
בֶּחָדֶר|in the chamber|Jdg.16.12|n
מַכְלִים|putting to shame|Jdg.18.7|o
מָרֵי|bitter of|Jdg.18.25|o
וִישַׂחֶק|so he may make sport|Jdg.16.25|o
נִקַּמְתִּי|I have avenged myself|Jdg.15.7|a
הַתְּשׁוּעָה|the victory|Jdg.15.18|n
לְצַמֵּחַ|to grow back|Jdg.16.22|o
וְעֵרֶךְ|and an order of|Jdg.17.10|n
וּמְאוּמָה|and anything|Jdg.14.6|n
וַיְנַתֵּק|and he tore apart|Jdg.16.9|a
יִנָּתֵק|it is torn apart|Jdg.16.9|a
וַיְנַתְּקֵם|and he tore them apart|Jdg.16.12|a
וּלְחָקְרָהּ|and to explore it|Jdg.18.2|o
חִקְרוּ|explore|Jdg.18.2|a
וַיִּרְדֵּהוּ|and he scraped it out|Jdg.14.9|a
רָדָה|he had scraped out|Jdg.14.9|a
וַתִּישַׁר|and she was pleasing|Jdg.14.7|a
בְּיָתֵד|with a pin|Jdg.16.13|n
בַּיָּתֵד|with the pin|Jdg.16.14|n
וּמֵעַז|and from a strong|Jdg.14.14|o
הָעֲבֹתִים|the ropes|Jdg.15.14|n
בַּעֲבֹתִים|with ropes|Jdg.16.11|n
גֻּלַּחְתִּי|I was shaved|Jdg.16.17|a
וַתְּגַלַּח|and she shaved off|Jdg.16.19|a
וְאֶשָּׁעֵן|so I may lean|Jdg.16.26|o
מִצִּידוֹן|from Tzidon|Jdg.18.28|p
וַיִּמַּסּוּ|and they dropped off|Jdg.15.14|a
לְחִי|a jawbone of|Jdg.15.15|n
וַיִּשְׂכְּרֵנִי|and he has hired me|Jdg.18.4|a
וַיֶּעְתַּר|and he prayed|Jdg.13.8|a
שֹׁאֵג|roaring|Jdg.14.5|o
שׁוֹק|leg|Jdg.15.8|n
הַמְּזוּזוֹת|the doorposts|Jdg.16.3|n
חִידָתְךָ|your riddle|Jdg.14.13|n
חִידָתִי|my riddle|Jdg.14.18|n
נְקַם|the vengeance of|Jdg.16.28|n
הַגְּדִי|kid|Jdg.14.6|n
בִּגְדִי|with a kid of|Jdg.15.1|n
כַּפִּשְׁתִּים|like flax|Jdg.15.14|n
בְּעֶגְלָתִי|with my heifer|Jdg.14.18|n
תַּאַרְגִי|you will weave|Jdg.16.13|a
וַתַּאֲרִיג|and she wove|Jdg.16.14|a
בִּגְוִיַּת|in the carcass of|Jdg.14.8|n
מִגְּוִיַּת|from the carcass of|Jdg.14.9|n
לַפִּדִים|torches|Jdg.15.4|n
לַפִּיד|a torch|Jdg.15.4|n
בַּלַּפִּידִים|on the torches|Jdg.15.5|n
וַיְצַחֵק|and he made sport|Jdg.16.25|a
מַחְסוֹר|the lack of|Jdg.18.10|n
בְּלַהַב|in the flame of|Jdg.13.20|n
חֲלִפֹת|the changes of|Jdg.14.12|n
הַחֲלִיפוֹת|the changes|Jdg.14.19|n
הֱצִיקַתְהוּ|she pressed him|Jdg.14.17|a
הַזְּנָבוֹת|the tails|Jdg.15.4|n
פְּתִיל|the thread of|Jdg.16.9|n
בַּהֲרִיחוֹ|when it smells|Jdg.16.9|o
וַיִּיקַץ|and he awoke|Jdg.16.14|a
הֵצִיקָה|she pressed|Jdg.16.16|a
וְאִנָּעֵר|so I may shake myself free|Jdg.16.20|o
בְּקָמוֹת|among the standing grain of|Jdg.15.5|n
וַיִּצְמָא|and he was thirsty|Jdg.15.18|a
וַיְשַׁסְּעֵהוּ|and he tore it apart|Jdg.14.6|a
כְּשַׁסַּע|as tears apart|Jdg.14.6|o
מַפֶּלֶת|the carcass of|Jdg.14.8|n
טוֹחֵן|grinding|Jdg.16.21|o
וּמִחְיָתֶךָ|and your sustenance|Jdg.17.10|n
מֵרֵעִים|companions|Jdg.14.11|n
לְמֵרֵעֶךָ|to your companion|Jdg.15.2|n
שׁוּעָלִים|foxes|Jdg.15.4|n
כַּחוּט|like thread|Jdg.16.12|n
אָלִית|you cursed|Jdg.17.2|a
בִּסְעִיף|in the cleft of|Jdg.15.8|n
סְעִיף|the cleft of|Jdg.15.11|n
וַיְנַקְּרוּ|and they gouged out|Jdg.16.21|a`,
`חַנָּה|Channah|1Sa.1.2|p
אֵפוֹד|an ephod|1Sa.2.28|n
מִפְתַּן|the threshold of|1Sa.5.5|n
הָרָה|pregnant|1Sa.4.19|o
רַגְלִי|foot soldier|1Sa.4.10|o
מְזוּזַת|the doorpost of|1Sa.1.9|n
חָגוּר|girded|1Sa.2.18|o
גְּבֹהָה|haughty|1Sa.2.3|o
וְשֵׁכָר|and strong drink|1Sa.1.15|n
תְּרוּעָה|a shout|1Sa.4.5|n
בָּד|linen|1Sa.2.18|n
לַאֲמָתְךָ|to your maidservant of|1Sa.1.11|n
הַתְּרוּעָה|the shout|1Sa.4.6|n
בְּלִיָּעַל|worthlessness|1Sa.1.16|n
הַשְּׁמֻעָה|the report|1Sa.2.24|n
וּלְחַנָּה|and to Channah|1Sa.1.2|p
וְחַנָּה|and Channah|1Sa.1.13|p
יַרְעֵם|he will thunder|1Sa.2.10|a
בַּטְּחֹרִים|with tumors|1Sa.5.6|n
וַתֵּהֹם|and it was stirred|1Sa.4.5|a
חָמִיהָ|her father-in-law|1Sa.4.19|n
נְדִיבִים|noble|1Sa.2.8|o
הַמִּפְתָּן|the threshold|1Sa.5.4|n
וּמוֹרָה|and a razor|1Sa.1.11|n
יַנְחִלֵם|he makes inherit them|1Sa.2.8|a
הַשִּׁנַּיִם|the prongs|1Sa.2.13|n
לְהַבְרִיאֲכֶם|by fattening yourselves|1Sa.2.29|o
וְכִעֲסַתָּה|and she provoked her|1Sa.1.6|a
תַּכְעִסֶנָּה|she provoked her|1Sa.1.7|a
וְנֵר|and the lamp of|1Sa.3.3|n
נְגָפָנוּ|he has defeated us|1Sa.4.3|a
וַיִּתְיַצַּב|and he stood|1Sa.3.10|a
וְכָבֵד|and heavy|1Sa.4.18|o
נָעוֹת|quivering|1Sa.1.13|o
וַתִּטֹּשׁ|and it spread out|1Sa.4.2|a
מְשִׁיחִי|my anointed|1Sa.2.35|n
מָרַת|bitter of|1Sa.1.10|o
יִגָּמֵל|he will be weaned|1Sa.1.22|a
גָּמְלֵךְ|wean you|1Sa.1.23|o
גָּמְלָהּ|she had weaned|1Sa.1.23|o
גְּמָלַתּוּ|she had weaned him|1Sa.1.24|a
בָּעֳנִי|on the affliction of|1Sa.1.11|n
קְשַׁת|hard of|1Sa.1.15|o
מְצַפֶּה|watching|1Sa.4.13|o
וַתִּכְרַע|and she bowed down|1Sa.4.19|a
וְכַלָּתוֹ|and his daughter-in-law|1Sa.4.19|n
וַתֵּינֶק|and she suckled|1Sa.1.23|a
חֲסִידָיו|his faithful|1Sa.2.9|o
כִּחֵד|he hid|1Sa.3.18|a
וַתִּדֹּר|and she vowed|1Sa.1.11|a
מַשְׁפִּיל|bringing low|1Sa.2.7|o
יִדָּמּוּ|they will be silenced|1Sa.2.9|a
מְבֻשָּׁל|boiled|1Sa.2.15|o
וּמְעִיל|and a robe|1Sa.2.19|n
קָשְׁתָה|it is hard|1Sa.5.7|a
הָאַדִּירִים|mighty|1Sa.4.8|o
וְכַעְסִי|and my provocation|1Sa.1.16|n
רָחַב|it has opened wide|1Sa.2.1|a
יִגְבַּר|he will prevail|1Sa.2.9|a
עֲלִלוֹת|deeds|1Sa.2.3|n
יָדִין|he will judge|1Sa.2.10|a
יִכְבֶּה|it was extinguished|1Sa.3.3|a
הַמְבַשֵּׂר|the bearer of news|1Sa.4.17|o
בַּכִּיּוֹר|in the pot|1Sa.2.14|n
וְגָדַעְתִּי|and I will cut off|1Sa.2.31|a
נִשְׂכָּרוּ|they hire themselves out|1Sa.2.5|a
הַצְּעָקָה|the outcry|1Sa.4.14|n
וּרְעֵבִים|and hungry|1Sa.2.5|o
תִּשְׁתַּכָּרִין|you will be drunk|1Sa.1.14|a
מֵהַמַּעֲרָכָה|from the battle line|1Sa.4.12|n
נִתְכְּנוּ|they are measured|1Sa.2.3|a
וּמַעֲשִׁיר|and making rich|1Sa.2.7|o
אָזְרוּ|they gird on|1Sa.2.4|a
וַיַּצִּיגוּ|and they placed|1Sa.5.2|a
שִׂיחִי|my complaint|1Sa.1.16|n
שֵׁלָתֵךְ|your petition|1Sa.1.17|n
שְׁאֵלָתִי|my petition|1Sa.1.27|n
הַשְּׁאֵלָה|the petition|1Sa.2.20|n
הַצֹּבְאוֹת|who were serving|1Sa.2.22|o
הַכְּהֻנּוֹת|the priesthoods|1Sa.2.36|n
מָנוֹת|portions|1Sa.1.4|n
מָנָה|a portion|1Sa.1.5|n
הַרְּעִמָהּ|to disconcert her|1Sa.1.6|o
לְשִׁכֹּרָה|to a drunken|1Sa.1.13|o
הַמַּרְאָה|the vision|1Sa.3.15|n
צִרֶיהָ|her pangs|1Sa.4.19|n
שְׂבֵעִים|satisfied|1Sa.2.5|o
כִּהָה|he rebuked|1Sa.3.13|a
עָלַץ|it rejoices|1Sa.2.1|a
בַּדּוּד|in the kettle|1Sa.2.14|n
טְחֹרִים|tumors|1Sa.5.9|n
מֵאַשְׁפֹּת|from ash heap|1Sa.2.8|n
וְהַמַּזְלֵג|and the fork|1Sa.2.13|n
הַמַּזְלֵג|the fork|1Sa.2.14|n
כֵּהוֹת|dim|1Sa.3.2|o
דֵּעוֹת|knowledge|1Sa.2.3|n
סְפָחֵנִי|attach me|1Sa.2.36|a
חָרֵד|trembling|1Sa.4.13|o`,
`חָלָב|milk|1Sa.7.9|n
הָאֲתֹנוֹת|the she-asses|1Sa.9.3|n
אָשָׁם|a guilt offering|1Sa.6.3|n
שֹׁחַד|a bribe|1Sa.8.3|n
שִׁלְשׁוֹם|three days ago|1Sa.10.11|n
רֵיקָם|empty|1Sa.6.3|o
הַפָּרוֹת|the cows|1Sa.6.7|n
וַיָּרִעוּ|and they shouted|1Sa.10.24|a
בְּמַעֲלֵה|on the ascent of|1Sa.9.11|n
עָלוֹת|nursing|1Sa.6.7|o
עֲגָלָה|a cart|1Sa.6.7|n
לְמָשָׁל|a proverb|1Sa.10.12|n
נֶחְבָּא|hiding himself|1Sa.10.22|o
פָּרוֹת|cows|1Sa.6.7|n
בָּעֲגָלָה|on the cart|1Sa.6.7|n
מִשִּׁכְמוֹ|from his shoulder|1Sa.9.2|n
צַלְמֵי|the images of|1Sa.6.5|n
מִקְרֶה|chance|1Sa.6.9|n
יַעְשֹׂר|he will take a tenth|1Sa.8.15|a
טְחֹרֵי|the tumors of|1Sa.6.4|n
וְדָאַג|and he will be anxious|1Sa.9.5|a
עַכְבְּרֵי|the mice of|1Sa.6.4|n
הָאַרְגַּז|the box|1Sa.6.11|n
וַיִּנָּגְפוּ|and they were defeated|1Sa.7.10|a
הָאָשָׁם|the guilt offering|1Sa.6.4|n
וַיְמָאֲנוּ|and they refused|1Sa.8.19|a
יוֹאֵל|Yoel|1Sa.8.2|p
וַיִּשְׁאֲבוּ|and they drew|1Sa.7.6|a
וְצַלְמֵי|and the images of|1Sa.6.5|n
וַיְהֻמֵּם|and he routed them|1Sa.7.10|a
וְחָלִיל|and flute|1Sa.10.5|n
יֶחְדַּל|he should cease|1Sa.9.5|a
וּבְפָרָשָׁיו|and among his horsemen|1Sa.8.11|n
וַיַּצְעֵק|and he called together|1Sa.10.17|a
קְצִירוֹ|his harvest|1Sa.8.12|n
וַיְבַקְּעוּ|and they split|1Sa.6.14|a
קֹצְרִים|harvesting|1Sa.6.13|o
וְלִקְצֹר|and to harvest|1Sa.8.12|o
יַעְצֹר|he will rule|1Sa.9.17|a
לִשְׁכָּתָה|to room|1Sa.9.22|n
תַּעְצֹר|she will retain|1Sa.10.1|a
וּפָגַעְתָּ|and you will meet|1Sa.10.5|a
תָּעִיד|you will warn|1Sa.8.9|a
בְּמֶרְכַּבְתּוֹ|in his chariot|1Sa.8.11|n
וַיִּבְזֻהוּ|and they despised him|1Sa.10.27|a
לְסָרִיסָיו|to his officials|1Sa.8.15|n
וְכִנּוֹר|and harp|1Sa.10.5|n
אָן|where|1Sa.10.14|o
נָטַשׁ|he has abandoned|1Sa.10.2|a
וַיִּתְאַבְּלוּ|and they mourned|1Sa.6.19|a
מִשְׁנֵהוּ|his second|1Sa.8.2|n
וַיִּשָּׁקֵהוּ|and he kissed him|1Sa.10.1|a
הָאֲתֹנֹת|the she-asses|1Sa.9.3|n
וְלָאֲתֹנוֹת|and to the she-asses|1Sa.9.20|n
מִצִּדּוֹ|from its side|1Sa.6.8|n
לַטַּבָּח|to the cook|1Sa.9.23|n
הַטַּבָּח|the cook|1Sa.9.24|n
וְחָלַפְתָּ|and you will pass on|1Sa.10.3|a
בִּמְסִלָּה|on a highway|1Sa.6.12|n
זָקַנְתָּ|you have become old|1Sa.8.5|a
וַיִשַּׁרְנָה|and they were straight|1Sa.6.12|a
וְהָעֲגָלָה|and the cart|1Sa.6.14|n
וּלְאֹפוֹת|and to bakers|1Sa.8.13|n
הַמְּלֻכָה|the kingship|1Sa.10.25|n
הַבָּצַע|unjust gain|1Sa.8.3|n
הַצְּעִרָה|the insignificant|1Sa.9.21|o
וּלְסַרְנֵיכֶם|and to your rulers|1Sa.6.4|n
לְעַזָּה|for Azzah|1Sa.6.17|p
וַיָּצוּמוּ|and they fasted|1Sa.7.6|a
צַעֲקָתוֹ|its cry of distress|1Sa.9.16|n
וְלַקֹּסְמִים|and the diviners|1Sa.6.2|o
לִשְׁאֹב|to draw|1Sa.9.11|o
הַלֹּחֲצִים|that were oppressing|1Sa.10.18|o
וְתֹף|and tambourine|1Sa.10.5|n
גְּדָיִים|kids|1Sa.10.3|n
קְבֻרַת|the tomb of|1Sa.10.2|n
וַיַּרְעֵם|and he thundered|1Sa.7.10|a
הַמָּנָה|the portion|1Sa.9.23|n
נְצִבֵי|the garrisons of|1Sa.10.5|n
טְחֹרֵיכֶם|your tumors|1Sa.6.5|n
טְחֹרֵיהֶם|their tumors|1Sa.6.11|n
וּתְשֻׁבָתוֹ|and his return|1Sa.7.17|n
מֵאִתְּמוֹל|from yesterday|1Sa.10.11|n
רֶבַע|a fourth part of|1Sa.9.8|n
עַכְבְּרֵיכֶם|your mice|1Sa.6.5|n
וְעַכְבְּרֵי|and the mice of|1Sa.6.18|n`,
`סִיסְרָא|Sisera|1Sa.12.9|p
מִיכַל|Michal|1Sa.14.49|p
בַּעֲבוּר|for the sake of|1Sa.12.22|n
פַּחַד|the dread of|1Sa.11.7|n
מַצַּב|the garrison of|1Sa.13.23|n
רֵאשִׁית|the choicest of|1Sa.15.21|n
הַסֶּלַע|the rock|1Sa.14.4|n
אָבוּ|they were willing|1Sa.15.9|a
מְהוּמָה|panic|1Sa.14.20|n
פִּנּוֹת|the corners of|1Sa.14.38|n
הַמַּכָּה|the slaughter|1Sa.14.14|n
הִתְיַצְּבוּ|present yourselves|1Sa.12.7|a
מְשִׁיחוֹ|his anointed|1Sa.12.3|n
הָבָה|give|1Sa.14.41|a
יוֹנֵק|a small child|1Sa.15.3|n
מֶרִי|rebellion|1Sa.15.23|n
וּתְרָפִים|and teraphim|1Sa.15.23|n
חָרְדוּ|they trembled|1Sa.13.7|a
נְצִיב|the garrison of|1Sa.13.3|n
טָעַמְתִּי|I tasted|1Sa.14.29|a
הַחֹרִים|the holes|1Sa.14.11|n
וַיֹּאֶל|and he had put under oath|1Sa.14.24|a
מֵיטַב|the best of|1Sa.15.9|n
הֵלֶךְ|a flowing of|1Sa.14.26|n
הַדְּבָשׁ|the honey|1Sa.14.27|n
זָקַנְתִּי|I am old|1Sa.12.2|a
הַכַּרְמֶלָה|to Carmel|1Sa.15.12|p
הוֹאִיל|he was determined|1Sa.12.22|a
גֹּלּוּ|roll|1Sa.14.33|a
כְּאֶתְמוֹל|as yesterday|1Sa.14.21|n
מִשַּׂעֲרַת|one of the hair of|1Sa.14.45|n
קִדְמַת|the east of|1Sa.13.5|n
וַיִּפְדּוּ|and they redeemed|1Sa.14.45|a
מֵחֲדֹל|from ceasing|1Sa.12.23|o
וּבַסְּלָעִים|and in cliffs|1Sa.13.6|n
וְשֵׁן|and the tooth of|1Sa.14.4|n
דְּבָשׁ|honey|1Sa.14.26|n
מִגָּמָל|from a camel|1Sa.15.3|n
וְהַחֲרַמְתֶּם|and you will totally destroy|1Sa.15.3|a
וְהַחֲרַמְתָּה|and you will totally destroy|1Sa.15.18|a
הֶחֱרַמְתִּי|I totally destroyed|1Sa.15.20|a
מַשִּׂיג|reached|1Sa.14.26|o
בְּגַדְתֶּם|you have acted treacherously|1Sa.14.33|a
מִנְּעֻרַי|since my youth|1Sa.12.2|n
וַחֲנִית|and a spear|1Sa.13.22|n
תַּמְרוּ|you will rebel against|1Sa.12.14|a
וַתָּאֹרְנָה|and they brightened|1Sa.14.27|a
וְנָבֹזָה|and let us plunder|1Sa.14.36|o
נֵצַח|the eminence of|1Sa.15.29|n
וַיּוֹחֶל|and he waited|1Sa.13.8|a
תַּחְמֹל|you must have compassion|1Sa.15.3|a
וַיָּרֶב|and he lay in wait|1Sa.15.5|a
חָמַל|it had compassion|1Sa.15.15|a
יִטֹּשׁ|he will abandon|1Sa.12.22|a
בַּמְּעָרוֹת|in caves|1Sa.13.6|n
הִתְאַבֵּל|he mourned|1Sa.15.35|a
וְחָרָשׁ|and a craftsman|1Sa.13.19|n
עָשַׁקְתִּי|I have oppressed|1Sa.12.3|a
עֲשַׁקְתָּנוּ|you have oppressed us|1Sa.12.4|a
הַצֹּפִים|the watchmen|1Sa.14.16|o
וְהַמִּשְׁנִים|and the second|1Sa.15.9|n
יַרְשִׁיעַ|he acted wickedly|1Sa.14.47|a
וַיִּתְחַבְּאוּ|and they hid themselves|1Sa.13.6|a
הִתְחַבְּאוּ|they have hidden themselves|1Sa.14.11|a
הַמִּתְחַבְּאִים|who had hidden themselves|1Sa.14.22|o
הָרִמּוֹן|pomegranate tree|1Sa.14.2|n
הַשְּׁבֻעָה|the oath|1Sa.14.26|n
וְאַעְלִים|so I may hide|1Sa.12.3|o
מְעִילוֹ|his robe|1Sa.15.27|n
שִׁכְּלָה|it has made childless|1Sa.15.33|a
תִּשְׁכַּל|she will become childless|1Sa.15.33|a
נָפַץ|it was scattered|1Sa.13.11|a
הַנִּשְׁקָף|which looks down|1Sa.13.18|o
הַתֹּהוּ|emptiness|1Sa.12.21|n
מֵעֹלֵל|from a child|1Sa.15.3|n
רַצּוֹתִי|I have crushed|1Sa.12.3|a
רַצּוֹתָנוּ|you have crushed us|1Sa.12.4|a
הַחַטָּאִים|the sinners|1Sa.15.18|o
נִבְאַשׁ|it has made itself odious|1Sa.13.4|a
הַכָּרִים|the lambs|1Sa.15.9|n
עָכַר|he has troubled|1Sa.14.29|a
וּבַחֲוָחִים|and in thickets|1Sa.13.6|n
טָעַם|it tasted|1Sa.14.24|a
קֶסֶם|divination|1Sa.15.23|n
וּנְחַדֵּשׁ|so we may renew|1Sa.11.14|o
הַמַּצָּב|the garrison|1Sa.14.15|n
וַיְנַתְּחֵהוּ|and he cut in pieces it|1Sa.11.7|a
לְחֶרְדַּת|a trembling of|1Sa.14.15|n
הַיּוֹתֵר|the rest|1Sa.15.15|n
נִסְכָּלְתָּ|you have acted foolishly|1Sa.13.13|a
אוּרִים|Urim|1Sa.14.41|n
בְּאַשְׁמֹרֶת|in the watch of|1Sa.11.11|n
וָאֶתְאַפַּק|and I forced myself|1Sa.13.12|a
הַפְצַר|presumption|1Sa.15.23|o
בִּנְקוֹר|by gouging out|1Sa.11.2|o
הַבְּכִירָה|the firstborn|1Sa.14.49|n
יְשַׁקֵּר|he will deal falsely|1Sa.15.29|a`,
`הַחֲנִית|the spear|1Sa.18.11|n
וָהָלְאָה|and beyond|1Sa.20.22|o
הַתְּרָפִים|the teraphim|1Sa.19.13|n
הַחַלּוֹן|the window|1Sa.19.12|n
הַמַּעֲרָכָה|the battle line|1Sa.17.20|n
מַעַרְכוֹת|the battle lines of|1Sa.17.10|n
מִתַּעְרָהּ|from its sheath|1Sa.17.51|n
בְּאַהֲבָתוֹ|in his love|1Sa.18.3|n
חֵרֵף|he has defied|1Sa.17.26|a
וַיִּטֹּשׁ|and he left|1Sa.17.20|a
מְנַגֵּן|playing an instrument|1Sa.18.10|o
וַיִּתְיַצֵּב|and he took his stand|1Sa.17.16|a
הַצִּנָּה|the body shield|1Sa.17.7|n
גָּבְהוֹ|his height|1Sa.17.4|n
וְכוֹבַע|and a helmet of|1Sa.17.5|n
לְמוֹקֵשׁ|a snare|1Sa.18.21|n
תְּמוֹל|yesterday|1Sa.20.27|n
בְּתֻפִּים|with tambourines|1Sa.18.6|n
נַגֵּן|to play|1Sa.16.18|o
וּבַחֲנִית|and with spear|1Sa.17.45|n
וַיְלַקֵּט|and he picked up|1Sa.20.38|a
הִתְחַתֵּן|be son-in-law|1Sa.18.22|a
לְהִתְחַתֵּן|to be son-in-law|1Sa.18.26|o
וַיִּשַׁר|and it was pleasing|1Sa.18.20|a
מַעַרְכֹת|the battle lines of|1Sa.17.8|n
מַעֲרָכָה|battle line|1Sa.17.21|n
וְנִגֵּן|and he will play|1Sa.16.16|a
וַיָּטֶל|and he threw|1Sa.18.11|a
הַדּוֹב|the bear|1Sa.17.34|n
הַבֵּנַיִם|the champions|1Sa.17.4|n
וּמִשְׁקַל|and the weight of|1Sa.17.5|n
הֶחָלָב|milk|1Sa.17.18|n
מֵעִמָּדִי|from with me|1Sa.20.28|o
עֶגְלַת|a heifer of|1Sa.16.2|n
הַדֹּב|the bear|1Sa.17.37|n
וְקָרֵב|and approaching|1Sa.17.41|o
וּמַדָּיו|and his garments|1Sa.18.4|n
וַיָּשֹׁסּוּ|and they plundered|1Sa.17.53|a
כִּמְנוֹר|like a beam of|1Sa.17.7|n
וַיֵּחַתּוּ|and they were dismayed|1Sa.17.11|a
וְהַחֲנִית|and the spear|1Sa.18.10|n
וְהֵרֵעוּ|and they shouted a war cry|1Sa.17.20|a
וַיִּבְזֵהוּ|and he despised him|1Sa.17.42|a
נִקְשְׁרָה|it was bound|1Sa.18.1|a
מוֹשָׁבֶךָ|your seat|1Sa.20.18|n
מוֹשָׁבוֹ|his seat|1Sa.20.25|n
בַּכִּנּוֹר|on the harp|1Sa.16.16|n
הַכִּנּוֹר|the harp|1Sa.16.23|n
גְּבֹהַּ|height of|1Sa.16.7|o
חֵרַפְתִּי|I defy|1Sa.17.10|a
אֵיפַת|the ephah of|1Sa.17.17|n
נָטַשְׁתָּ|you have left|1Sa.17.28|a
מִתְאַבֵּל|mourning|1Sa.16.1|o
מֵהָעֵדֶר|from the flock|1Sa.17.34|n
אַהֲבַת|the love of|1Sa.20.17|n
הִכְלִמוֹ|he had put him to shame|1Sa.20.34|a
נִסָּה|he had put to test|1Sa.17.39|a
נִסִּיתִי|I have put to test|1Sa.17.39|a
הַמְשַׂחֲקוֹת|who were playing|1Sa.18.7|o
וַיִּשְּׁקוּ|and they kissed|1Sa.20.41|a
תִּתְחַתֵּן|you will be a son-in-law|1Sa.18.21|a
וְנַחְבֵּאתָ|and you will hide yourself|1Sa.19.2|a
צִדָּה|side|1Sa.20.20|n
הָהֵנָּה|those|1Sa.17.28|o
וּלְבֹשֶׁת|and to the shame of|1Sa.20.30|n
בַּמִּטָּה|on the bed|1Sa.19.15|n
אֶחְקֹר|I will sound out|1Sa.20.12|a
וַיִּשְׁלְפָהּ|and he drew it out|1Sa.17.51|a
רָשׁ|poor|1Sa.18.23|o
וְקַלְּעוֹ|and his sling|1Sa.17.40|n
פֶּגֶר|the corpse of|1Sa.17.46|n
בַּקֶּלַע|with the sling|1Sa.17.50|n
חוּשָׁה|make haste|1Sa.20.38|a
וְלַהֶבֶת|and the blade of|1Sa.17.7|n
מִמַּעַרְכוֹת|from the battle lines of|1Sa.17.23|n
בִּזְקָנוֹ|on its beard|1Sa.17.35|n
מַקְלוֹ|his stick|1Sa.17.40|n
בַּמַּקְלוֹת|with sticks|1Sa.17.43|n
יַעְשְׁרֶנּוּ|he will make him rich|1Sa.17.25|a
יֵעָצֵב|he should be grieved|1Sa.20.3|a
נֶעְצַב|he was grieved|1Sa.20.34|a
וּבִעֲתַתּוּ|and it terrified him|1Sa.16.14|a
מְבַעִתֶּךָ|terrifying you|1Sa.16.15|o
וּגְדִי|and a kid of|1Sa.16.20|n
הַמַּעְגָּלָה|to the camp|1Sa.17.20|n
רְבָבוֹת|ten thousands|1Sa.18.8|n
לְמַטָּרָה|to a target|1Sa.20.20|n
לְנַגֵּן|to play|1Sa.16.17|o
אֹרְגִים|weavers|1Sa.17.7|o
מִצְחוֹ|his forehead|1Sa.17.49|n
בְּמִצְחוֹ|in his forehead|1Sa.17.49|n
רִמִּיתִנִי|you have deceived me|1Sa.19.17|a
זְדֹנְךָ|your arrogance|1Sa.17.28|n
מַדָּיו|his garments|1Sa.17.38|n
וַיִּיקַר|and it was esteemed|1Sa.18.30|a
וַתִּטְבַּע|and it sank|1Sa.17.49|a
וְשִׁרְיוֹן|and the body armor of|1Sa.17.5|n
הַשִּׁרְיוֹן|the body armor|1Sa.17.5|n
שִׁרְיוֹן|body armor|1Sa.17.38|n
וּבְכִידוֹן|and with javelin|1Sa.17.45|n
מִדְּלֹק|from hotly pursuing|1Sa.17.53|o
וַיִּפְטַר|and he escaped|1Sa.19.10|a
וְשִׁלַּשְׁתָּ|and you will do three times|1Sa.20.19|a
קַשְׂקַשִּׂים|scales|1Sa.17.5|n
חֲגֹרוֹ|his belt|1Sa.18.4|n
וְהַמְּחֹלוֹת|and the dancing|1Sa.18.6|n
וָזָרֶת|and a span|1Sa.17.4|n
וַיְקַלַּע|and he slung|1Sa.17.49|a
וְנֹאד|and a skin-bottle of|1Sa.16.20|n
בְּרוּ|commission|1Sa.17.8|a
הַקָּלִיא|roasted grain|1Sa.17.17|n
וְנִקְלֶה|and lightly esteemed|1Sa.18.23|o`,
`חָלִילָה|far be it|1Sa.22.15|o
לְנָגִיד|to ruler|1Sa.25.30|n
אֲבִיגַיִל|Avigayil|1Sa.25.18|p
אֲמָתֶךָ|your maidservant|1Sa.25.24|n
גָּלְיָת|Golyat|1Sa.21.10|p
וַיִּסְפְּדוּ|and they mourned|1Sa.25.1|a
עִמָּדִי|with me|1Sa.22.23|o
בַּכַּרְמֶל|in Carmel|1Sa.25.2|p
אֲמָתְךָ|your maidservant|1Sa.25.24|n
הָאֵפוֹד|the ephod|1Sa.21.10|n
בַּמְּצָדוֹת|in the strongholds|1Sa.23.14|n
חֹל|profaneness|1Sa.21.5|o
וּבְרִיחַ|and bar|1Sa.23.7|n
שִׁלְשֹׁם|three days ago|1Sa.21.6|n
לוּלֵי|if not|1Sa.25.34|o
קְשַׁרְתֶּם|you have conspired|1Sa.22.8|a
וַיַּחְגְּרוּ|and they girded on|1Sa.25.13|a
לְאֹרֵב|to an ambusher|1Sa.22.8|o
וַיֶּחֱרַד|and he trembled|1Sa.21.2|a
מֵהַמְּעָרָה|from the cave|1Sa.24.8|n
מְעִילְךָ|your robe|1Sa.24.12|n
בַּמְּחֹלוֹת|with dances|1Sa.21.12|n
וַיִּגֹּף|and he struck|1Sa.25.38|a
מְעָרַת|the cave of|1Sa.22.1|n
הַגֳּרָנוֹת|the threshing floors|1Sa.23.1|n
הַמְּעִיל|the robe|1Sa.24.5|n
הַבְּלִיַּעַל|worthlessness|1Sa.25.25|n
וַתָּחָס|and it looked with compassion|1Sa.24.11|a
בַּמְּצוּדָה|in the stronghold|1Sa.22.5|n
בַּלָּט|in secrecy|1Sa.24.5|n
נֹשֶׁא|a creditor|1Sa.22.2|o
פְּלֹנִי|a certain one|1Sa.21.3|n
פַּרְעֹשׁ|a flea|1Sa.24.15|n
נִכַּר|he has alienated|1Sa.23.7|a
בַּעֲבוּרִי|because of me|1Sa.23.10|n
הַמִּתְפָּרְצִים|who break away|1Sa.25.10|o
נֶעְצָר|detained|1Sa.21.8|o
לִפְגֹעַ|to fall|1Sa.22.17|o
כְּמִשְׁתֵּה|like the feast of|1Sa.25.36|n
וִיפַת|and beautiful of|1Sa.25.3|o
חֲמַלְתֶּם|you have had compassion|1Sa.23.21|a
מַעֲלָלִים|deeds|1Sa.25.3|n
מְעָרָה|a cave|1Sa.24.4|n
מְשַׁל|the proverb of|1Sa.24.14|n
לָצוּר|to lay siege|1Sa.23.8|o
הֶכְלַמְנוּם|we have humiliated them|1Sa.25.7|a
הָכְלַמְנוּ|we were humiliated|1Sa.25.15|a
נִבְלֵי|the jars of|1Sa.25.18|n
גְּמַלְתַּנִי|you have dealt out to me|1Sa.24.18|a
גְּמַלְתִּיךָ|I have dealt out to you|1Sa.24.18|a
בְּסֵתֶר|in the cover of|1Sa.25.20|n
לְמִשְׁנֶה|second in rank|1Sa.23.17|n
וּנְקָמַנִי|and he will avenge me|1Sa.24.13|a
יִתְחַבֵּא|he hides himself|1Sa.23.23|a
וַיִּנְהַג|and he drove away|1Sa.23.5|a
בַּשִּׂמְלָה|in the cloak|1Sa.21.10|n
מְנָעֲךָ|he has restrained you|1Sa.25.26|a
מְנָעַנִי|he has restrained me|1Sa.25.34|a
לְהָסֵךְ|to cover|1Sa.24.4|o
וְחִפַּשְׂתִּי|and I will search out|1Sa.23.23|a
וַיְשַׁנּוֹ|and he changed it|1Sa.21.14|a
כַּרְמֶלָה|to Carmel|1Sa.25.5|p
הַקָּלַע|sling|1Sa.25.29|n
וַחֲתַן|and the son-in-law of|1Sa.22.14|n
מֵעוֹלֵל|from child|1Sa.22.19|n
זְקָנוֹ|his beard|1Sa.21.14|n
אַבִּיר|mighty of|1Sa.21.8|o
חֲסַר|lacking of|1Sa.21.16|o
אֲבִגָיִל|Avigayil|1Sa.25.3|p
וְלַאֲבִיגַיִל|and to Avigayil|1Sa.25.14|p
לַאֲבִיגַל|to Avigayil|1Sa.25.32|p
כְּלִתִנִי|you have restrained me|1Sa.25.33|a
בַּאֲבִיגַיִל|with Avigayil|1Sa.25.39|p
זוּלָתָהּ|except it|1Sa.21.10|n
שֶׂכֶל|insight|1Sa.25.3|n
גֹּזֵז|shearing|1Sa.25.4|o
גֹּזְזִים|shearers|1Sa.25.7|o
לְגֹזְזָי|for my shearers|1Sa.25.11|o
וַתִּפְגֹּשׁ|and she met|1Sa.25.20|a
וּלְמִכְשׁוֹל|and the stumbling of|1Sa.25.31|n
וּנְבָלָה|and disgraceful folly|1Sa.25.25|n
טַעְמֵךְ|your discernment|1Sa.25.33|n
שִׁכֹּר|drunk|1Sa.25.36|o
בִּמְצָדוֹת|in the strongholds of|1Sa.24.1|n
טָבַחְתִּי|I have slaughtered|1Sa.25.11|a
בִּצְרוֹר|in the bundle of|1Sa.25.29|n
וְצֵידָה|and food|1Sa.22.10|n
נֶחְפָּז|hurrying away|1Sa.23.26|o
גִּדְרוֹת|the folds of|1Sa.24.4|n
וַיְשַׁסַּע|and he reprimanded|1Sa.24.8|a
סְאִים|seahs of|1Sa.25.18|n
מִשְׁתַּגֵּעַ|behaving like a madman|1Sa.21.15|o
מְשֻׁגָּעִים|madmen|1Sa.21.16|o
לְהִשְׁתַּגֵּעַ|to behave like a madman|1Sa.21.16|o
אַוַּת|the desire of|1Sa.23.20|n
עֹטְרִים|surrounding|1Sa.23.26|o
יְקַלְּעֶנָּה|he will sling it out|1Sa.25.29|a
מָצוֹק|distress|1Sa.22.2|n
יַעְרִם|he is crafty|1Sa.23.22|a
קָלִי|roasted grain|1Sa.25.18|n`,
`חֲרוֹן|the burning of|1Sa.28.18|n
מְרַאֲשֹׁתָיו|his place of head|1Sa.26.7|n
הַגְּדוּד|the marauding band|1Sa.30.8|n
וְסַרְנֵי|and the rulers of|1Sa.29.2|n
הַיִּדְּעֹנִים|the soothsayers|1Sa.28.3|n
אוֹב|necromancy|1Sa.28.7|n
צַפַּחַת|the jug of|1Sa.26.11|n
וַיִּתְחַפֵּשׂ|and he disguised himself|1Sa.28.8|a
וַחֲנִיתוֹ|and his spear|1Sa.26.7|n
וְאֵי|and where|1Sa.30.13|o
מְרַגְּלִים|spies|1Sa.26.4|o
הַסְּרָנִים|the rulers|1Sa.29.6|n
הָאֵפֹד|the ephod|1Sa.30.7|n
וּבְלִיַּעַל|and worthlessness|1Sa.30.22|n
בַּמַּעְגָּל|in the camp|1Sa.26.5|n
פִּגְּרוּ|they were exhausted|1Sa.30.10|a
אָבִיתִי|I was willing|1Sa.26.23|a
וַיַּדְבְּקוּ|and they pursued closely|1Sa.31.2|a
וַיַּכֵּר|and he recognized|1Sa.26.17|a
בַּחֲנִית|with the spear|1Sa.26.8|n
לְשָׂטָן|an adversary|1Sa.29.4|n
לְבַשֵּׂר|to bear news|1Sa.31.9|o
וַיִּקֹּד|and he bowed low|1Sa.28.14|a
וַתֵּצֶר|and it was distress|1Sa.30.6|a
צִמֻּקִים|bunches of raisins|1Sa.30.12|n
הָאֶשֶׁל|the tamarisk tree|1Sa.31.13|n
וּגְמַלִּים|and camels|1Sa.27.9|n
הַגְּמַלִּים|the camels|1Sa.30.17|n
בָּאַחֲרֹנָה|at the last|1Sa.29.2|o
יִגָּפֶנּוּ|he will strike him|1Sa.26.10|a
אֱמֻנָתוֹ|his faithfulness|1Sa.26.23|n
וַיִּפְרְצוּ|and they urged|1Sa.28.23|a
גֵּרְשׁוּנִי|they have driven me out|1Sa.26.19|a
וַיִּפְשְׁטוּ|and they made raids|1Sa.27.8|a
פְּשַׁטְתֶּם|you did make a raid|1Sa.27.10|a
פָּשַׁטְנוּ|we had made a raid|1Sa.30.14|a
הִרְגַּזְתַּנִי|you have disturbed me|1Sa.28.15|a
נְטֻשִׁים|spread out|1Sa.30.16|o
נִבְהַל|he was terrified|1Sa.28.21|a
לְמָחֳרָתָם|of their next day|1Sa.30.17|n
וַיִּנְהֲגוּ|and they had driven them away|1Sa.30.2|a
נָהֲגוּ|they drove|1Sa.30.20|a
וְיִנְהֲגוּ|so they may lead away|1Sa.30.22|o
יִקְּרֵךְ|it will happen to you|1Sa.28.10|a
וַתֹּפֵהוּ|and she baked it|1Sa.28.24|a
אֶשְׁנֶה|I will repeat|1Sa.26.8|a
לְסָקְלוֹ|to stone him|1Sa.30.6|o
וָאֶשְׁגֶּה|and I have gone astray|1Sa.26.21|a
קָסֳמִי|divine|1Sa.28.8|a
וְנִסְפָּה|and he will be carried away|1Sa.26.10|a
אֶסָּפֶה|I will be swept away|1Sa.27.1|a
הֱסִיתְךָ|he has incited you|1Sa.26.19|a
הִבְאִישׁ|he has become odious|1Sa.27.12|a
בָּאוֹב|by necromancy|1Sa.28.8|n
עֹטֶה|wrapped|1Sa.28.14|o
וְחֹגְגִים|and celebrating|1Sa.30.16|o
תָּאֳרוֹ|his appearance|1Sa.28.14|n
גְּוִיָּתוֹ|his corpse|1Sa.31.10|n
גְּוִיַּת|the corpse of|1Sa.31.12|n
גְּוִיֹּת|the corpses of|1Sa.31.12|n
רִמִּיתָנִי|you have deceived me|1Sa.28.12|a
מֵהַנֶּשֶׁף|from the twilight|1Sa.30.17|n
יָקְרָה|it was precious|1Sa.26.21|a
הַיִּדְּעֹנִי|the soothsayer|1Sa.28.9|n
נֶעְדַּר|it was missing|1Sa.30.19|a
וְדָקְרֵנִי|and pierce through me|1Sa.31.4|a
יְשֵׁנִים|sleeping|1Sa.26.12|o
הִסְכַּלְתִּי|I have behaved foolishly|1Sa.26.21|a
בָּאוּרִים|by Urim|1Sa.28.6|o
תַּרְדֵּמַת|the deep sleep of|1Sa.26.12|n
מֵהִסְתַּפֵּחַ|from having a share|1Sa.26.19|o
וְנוֹאַשׁ|and he will desist|1Sa.27.1|a`,
`חִירָם|Chiram|2Sa.5.11|p
בְּרוֹשִׁים|fir trees|2Sa.6.5|n
הַבְּרֵכָה|the pool|2Sa.2.13|n
הָעֲגָלָה|the cart|2Sa.6.3|n
מָרָה|bitter|2Sa.2.26|o
חֲנִיתוֹ|his spear|2Sa.1.6|n
קָשָׁה|severe|2Sa.2.17|o
הַחֹמֶשׁ|the belly|2Sa.2.23|n
וַיִּנָּטְשׁוּ|and they were spread out|2Sa.5.18|a
גֹּרֶן|the threshing floor of|2Sa.6.6|n
תְּאַוֶּה|it desires|2Sa.3.21|a
נִשְׁקְפָה|she looked down|2Sa.6.16|a
נִשְׁעָן|leaning|2Sa.1.6|o
וַאֲבִיגַיִל|and Avigayil|2Sa.2.2|p
בְּשֹׂרָה|good news|2Sa.4.10|n
מִמּוּל|from the in front of|2Sa.5.23|n
גְּדוּדִים|marauding bands|2Sa.4.2|n
כֶּלֶב|a dog|2Sa.3.8|n
נְקָמוֹת|vengeance|2Sa.4.8|n
עֲצַבֵּיהֶם|their idols|2Sa.5.21|n
פָּרַץ|he has burst through|2Sa.5.20|a
וְחָרָשֵׁי|and the craftsmen of|2Sa.5.11|n
הַעִוְרִים|the blind|2Sa.5.6|o
וַיְקֹנֵן|and he lamented|2Sa.1.17|a
שָׁנִי|scarlet|2Sa.1.24|n
וּמִשְׁנֵהוּ|and his second|2Sa.3.3|n
מִנְּשָׁרִים|more than eagles|2Sa.1.23|n
הַנֵּזֶר|the crown|2Sa.1.10|n
וַיָּצֻמוּ|and they fasted|2Sa.1.12|a
וּמִיכַל|and Michal|2Sa.6.16|p
בְּרֵכַת|the pool of|2Sa.2.13|n
עֲדִי|the ornament of|2Sa.1.24|n
וַיְקַצְּצוּ|and they cut off|2Sa.4.12|a
לוּלֵא|if not|2Sa.2.27|o
אֶתְמוֹל|yesterday|2Sa.5.2|n
נְכֵה|stricken of|2Sa.4.4|o
יָחֻלוּ|let them whirl|2Sa.3.29|a
אַמְהוֹת|the maidservants of|2Sa.6.20|n
הָאֲמָהוֹת|the maidservants|2Sa.6.22|n
הִדְבִּקֻהוּ|they overtook him|2Sa.1.6|a
בָּאַחֲרוֹנָה|at the last|2Sa.2.26|o
וַיִּרְפּוּ|and they dropped|2Sa.4.1|a
מִשְׁכַּב|the lying of|2Sa.4.5|n
מִשְׁכָּבוֹ|his lying down|2Sa.4.7|n
וְחִגְרוּ|and gird yourselves|2Sa.3.31|a
וַתִּבֶז|and she despised|2Sa.6.16|a
וַיֵּאֹר|and it became light|2Sa.2.32|a
מָשִׁיחַ|anointed|2Sa.1.21|n
נִבְהָלוּ|they were terrified|2Sa.4.1|a
אַהֲבָתְךָ|your love|2Sa.1.26|n
מֵאַהֲבַת|more than the love of|2Sa.1.26|n
וּבִנְבָלִים|and on lyres|2Sa.6.5|n
וִישַׂחֲקוּ|and let them play|2Sa.2.14|o
קָשִׁים|hard|2Sa.3.39|o
וְשִׂחַקְתִּי|and I will play|2Sa.6.21|a
הַצְּבִי|the beauty|2Sa.1.19|n
לְבוּשְׁכֶן|your clothing|2Sa.1.24|n
הַצְּבָיִם|the gazelles|2Sa.2.18|n
מֵהַגְּדוּד|from the raid|2Sa.3.22|n
נֹהֲגִים|leading|2Sa.6.3|o
לְפַתֹּתְךָ|to deceive you|2Sa.3.25|o
נִקְרֵיתִי|I found myself|2Sa.1.6|a
מוֹצָאֲךָ|your exit|2Sa.3.25|n
שְׁמֻעַת|the report of|2Sa.4.4|n
וַיִּתְלוּ|and they hanged|2Sa.4.12|a
נִפְרָדוּ|they were separated|2Sa.1.23|a
גָּבֵרוּ|they were strong|2Sa.1.23|a
תְּבַשְּׂרוּ|you bear news|2Sa.1.20|a
הַצָּהֳרָיִם|noon|2Sa.4.5|n
כִּמְבַשֵּׂר|like a bearer of news|2Sa.4.10|o
מְצֻדַת|the stronghold of|2Sa.5.7|n
בַּמְּצֻדָה|in the stronghold|2Sa.5.9|n
הַמְּצוּדָה|the stronghold|2Sa.5.17|n
הַקִּינָה|the lamentation|2Sa.1.17|n
וּלְמִיכַל|and to Michal|2Sa.6.23|p
לַאֲבִיגַיִל|of Avigayil|2Sa.3.3|p
וַחֲסַר|and lacking of|2Sa.3.29|o
וּבְתֻפִּים|and on tambourines|2Sa.6.5|n
תַּעֲלֹזְנָה|they should exult|2Sa.1.20|a
וַיַּצִּגוּ|and they set|2Sa.6.17|a
וַיִּפְגְּשׁוּם|and they met them|2Sa.2.13|a
וְהַפִּסְחִים|and the lame|2Sa.5.6|o
הַפִּסְחִים|the lame|2Sa.5.8|o
צְעָדִים|steps|2Sa.6.13|n
חַלַּת|a cake of|2Sa.6.19|n
הָרֵקִים|the worthless|2Sa.6.20|o
וְהַנְּעִימִם|and pleasant|2Sa.1.23|o
אֵרַשְׂתִּי|I betrothed|2Sa.3.14|a
אֶטְעַם|I will taste|2Sa.3.35|a
תֶּחֱרָץ|you will act decisively|2Sa.5.24|a
נִגְעַל|it was defiled|2Sa.1.21|a
בַּפֶּלֶךְ|on the spindle|2Sa.3.29|n
בְּחָפְזָהּ|when she hurried|2Sa.4.4|o
שָׁמְטוּ|they had stumbled|2Sa.6.6|a
נָעַמְתָּ|you were pleasant|2Sa.1.26|a
צָעֲדוּ|they had stepped|2Sa.6.13|a
וַיִּפָּסֵחַ|and he became lame|2Sa.4.4|a
לְהַבְרוֹת|to make to eat|2Sa.3.35|o
וּבְצֶלְצֶלִים|and on cymbals|2Sa.6.5|n`,
`צוֹם|a fast|2Sa.12.16|n
עַוְלָה|injustice|2Sa.7.10|n
הֲלֹם|here|2Sa.7.18|o
נְצִבִים|garrisons|2Sa.8.6|n
הַגְּדוּלָּה|the greatness|2Sa.7.21|n
בַּמְּגֵרָה|at the saws|2Sa.12.31|n
זוּלָתֶךָ|except you|2Sa.7.22|n
וְהֹכַחְתִּיו|and I will reprove him|2Sa.7.14|a
לִפְדּוֹת|to redeem|2Sa.7.23|o
פָּדִיתָ|you redeemed|2Sa.7.23|a
וּנְטַעְתִּיו|and I will plant it|2Sa.7.10|a
הַיְרִיעָה|the tent curtain|2Sa.7.2|n
וַיְמַדְּדֵם|and he measured them off|2Sa.8.2|a
וַיְמַדֵּד|and he measured off|2Sa.8.2|a
נִגַּף|it was defeated|2Sa.10.15|a
נִגְּפוּ|they were defeated|2Sa.10.19|a
וּמִשְׁקָלָהּ|and its weight|2Sa.12.30|n
בָּזִיתָ|you have despised|2Sa.12.9|a
בְּזִתָנִי|you despised me|2Sa.12.10|a
יִרְגַּז|it will be agitated|2Sa.7.10|a
וּמֵאָחוֹר|and from behind|2Sa.10.9|n
חָמָל|he showed pity|2Sa.12.6|a
וּמְלֹא|and the fullness of|2Sa.8.2|n
נִכְלָמִים|humiliated|2Sa.10.5|o
וַיַּכְנִיעֵם|and he subdued them|2Sa.8.1|a
בַּסָּתֶר|in secret|2Sa.12.12|n
הַנָּוֶה|the pasture|2Sa.7.8|n
וּמִכֹּסוֹ|and from his cup|2Sa.12.3|n
יְצַמַּח|it will grow back|2Sa.10.5|a
מִמֵּעֶיךָ|from your inward parts|2Sa.7.12|n
וַיְחַלֵּף|and he changed|2Sa.12.20|a
חֲקוֹר|to explore|2Sa.10.3|o
וּלְרַגְּלָהּ|and to spy on it|2Sa.10.3|o
נִאֵץ|indeed|2Sa.12.14|o
נִאַצְתָּ|you have declared contemptible|2Sa.12.14|a
רָאשׁ|poor|2Sa.12.1|o
וְלָרָשׁ|and to the poor|2Sa.12.3|o
הָרָאשׁ|poor|2Sa.12.4|o
וַיְגַלַּח|and he shaved|2Sa.10.4|a
לְעָשִׁיר|to rich|2Sa.12.2|o
הֶעָשִׁיר|rich|2Sa.12.4|o
וַיִּשְׂכְּרוּ|and they hired|2Sa.10.6|a
וַיָּצָם|and he fasted|2Sa.12.16|a
צַמְתָּ|you fasted|2Sa.12.21|a
צַמְתִּי|I fasted|2Sa.12.22|a
צָם|fasting|2Sa.12.23|o
זְקָנָם|their beard|2Sa.10.4|n
זְקַנְכֶם|your beard|2Sa.10.5|n
בְּהַעֲוֹתוֹ|when he does wrong|2Sa.7.14|o
מִפִּתּוֹ|from his morsel|2Sa.12.3|n
כִּבֵּשׁ|he had subdued|2Sa.8.11|a
הַחִזָּיוֹן|the vision|2Sa.7.17|n
וַיֵּאָנַשׁ|and he was sick|2Sa.12.15|a
וַיָּסֶךְ|and he anointed himself|2Sa.12.20|a
כִּבְשָׂה|a ewe-lamb|2Sa.12.3|n
כִּבְשַׂת|the ewe-lamb of|2Sa.12.4|n
הַכִּבְשָׂה|the ewe-lamb|2Sa.12.6|n
וַיְעַקֵּר|and he hamstrung|2Sa.8.4|a
שִׁלְטֵי|the shields of|2Sa.8.7|n
לָאֹרֵחַ|for the traveler|2Sa.12.4|o`,
`אֵבֶל|mourning|2Sa.14.2|n
הַיַּעַר|the forest|2Sa.18.8|n
הַגָּג|the roof|2Sa.16.22|n
הַחֶלְקָה|the portion of land|2Sa.14.30|n
הַכֶּלֶב|the dog|2Sa.16.9|n
אֲמָתוֹ|his maidservant|2Sa.14.15|n
בְּשׂוֹרָה|news|2Sa.18.25|n
בַּיַּעַר|in the forest|2Sa.18.17|n
הַזֵּיתִים|the olive trees|2Sa.15.30|n
הָבוּ|give|2Sa.16.20|a
גַּל|a heap of|2Sa.18.17|n
מַגֵּפָה|a slaughter|2Sa.17.9|n
קַיִץ|summer fruit|2Sa.16.1|n
הַפֶּרֶד|the mule|2Sa.18.9|n
תְּבַשֵּׂר|you will bear news|2Sa.18.20|a
וַיְסַקֵּל|and he stoned|2Sa.16.6|a
בָּאֵלָה|in the oak|2Sa.18.9|n
וְקָלִי|and roasted grain|2Sa.17.28|n
וְנֵבֶל|and a skin of|2Sa.16.1|n
וַיִּשַּׁק|and he kissed|2Sa.14.33|a
שְׂעַר|the hair of|2Sa.14.26|n
כְּדֹב|like a bear|2Sa.17.8|n
שַׁכּוּל|robbed of cubs|2Sa.17.8|o
לְאַט|to gentleness|2Sa.18.5|n
וַעֲדָשִׁים|and lentils|2Sa.17.28|n
וּפוֹל|and bean|2Sa.17.28|n
בְּיַעַר|in the forest of|2Sa.18.6|n
נִדְּחוֹ|his banished|2Sa.14.13|o
יִדַּח|he will be cast out|2Sa.14.14|a
נִדָּח|a banished|2Sa.14.14|o
וְהִדִּיחַ|and he will thrust|2Sa.15.14|a
וְהִשִּׂגָנוּ|and he will overtake us|2Sa.15.14|a
וַיַּצִּקוּ|and they set down|2Sa.15.24|a
וְהֵפַרְתָּה|and you will frustrate|2Sa.15.34|a
יְבֻלַּע|it should be swallowed up|2Sa.17.16|a
תִּתְיַצֵּב|you will stand|2Sa.18.13|a
בַּקֹּשְׁרִים|among the conspirators|2Sa.15.31|o
יְפַת|beautiful of|2Sa.14.27|o
וְהִצְדַּקְתִּיו|and I will do justice him|2Sa.15.4|a
אֹחִילָה|I will wait|2Sa.18.14|o
וַיְגַנֵּב|and he stole|2Sa.15.6|a
אֲנִיעֲךָ|I will make you wander|2Sa.15.20|a
בְּצֵלַע|on the side of|2Sa.16.13|n
הִתְאַבְּלִי|play mourner|2Sa.14.2|a
מִתְאַבֶּלֶת|mourning|2Sa.14.2|o
וְהַחֲרַדְתִּי|and I will terrify|2Sa.17.2|a
הַבְּאֵר|the well|2Sa.17.19|n
מֵהַבְּאֵר|from the well|2Sa.17.21|n
וּמָרֵי|and bitter of|2Sa.17.8|o
הַשֹּׁעֵר|the gatekeeper|2Sa.18.26|n
וְנָשַׁק|and he kissed|2Sa.15.5|a
חֲבֻשִׁים|saddled|2Sa.16.1|o
קִלְלָתוֹ|his curse|2Sa.16.12|n
תְּכַחֲדִי|you hide|2Sa.14.18|a
מִמֵּעַי|from my inward parts|2Sa.16.11|n
וְסַפּוֹת|and basins|2Sa.17.28|n
יִכָּחֵד|it is hidden|2Sa.18.13|a
נָדַר|he vowed|2Sa.15.8|a
הַטַּל|the dew|2Sa.17.12|n
וְחִטִּים|and wheat|2Sa.17.28|n
וְהַצִּיתוּהָ|and set on fire it|2Sa.14.30|a
וַיַּצִּתוּ|and they set on fire|2Sa.14.30|a
כֻּתָּנְתּוֹ|his tunic|2Sa.15.32|n
הַבְּלִיָּעַל|worthlessness|2Sa.16.7|n
וַיִּישַׁר|and it was pleasing|2Sa.17.4|a
הַמָּסָךְ|the covering|2Sa.17.19|n
וְכִבּוּ|and they will extinguish|2Sa.14.7|a
וַאֲבַשְּׂרָה|and let me bear news to|2Sa.18.19|o
וּבִשַּׂרְתָּ|and you will bear news|2Sa.18.20|a
יִתְבַּשֵּׂר|let him receive news|2Sa.18.31|a
וּבְגַלְּחוֹ|and when he shaved|2Sa.14.26|o
יְגַלֵּחַ|he shaved|2Sa.14.26|a
וְגִלְּחוֹ|and he shaved it|2Sa.14.26|a
לְתֻמָּם|to their innocence|2Sa.15.11|n
לִמְנוּחָה|rest|2Sa.14.17|n
וְלוּא|and if|2Sa.18.12|o
מוּם|a blemish|2Sa.14.25|n
הִמֵּס|surely|2Sa.17.10|o
וְהַקַּיִץ|and the summer fruit|2Sa.16.2|n
גַּחַלְתִּי|my coal|2Sa.14.7|n
נִבְאַשְׁתָּ|you have made yourself odious|2Sa.16.21|a
אֲבִיגַל|Avigayil|2Sa.17.25|p
וְעָיֵף|and weary|2Sa.17.29|o
הַקֶּשֶׁר|the conspiracy|2Sa.15.12|n
וְצֶמֶד|and a pair of|2Sa.16.1|n
וְהַפֶּרֶד|and the mule|2Sa.18.9|n
וְקֶמַח|and flour|2Sa.17.28|n
חָפוּי|covered|2Sa.15.30|o
וַיִּנָּצוּ|and they struggled together|2Sa.14.6|a
קָדְקֳדוֹ|his scalp|2Sa.14.25|n
נֶעְדָּר|missing|2Sa.17.22|o
הַנִּגָּרִים|which are spilled|2Sa.14.14|o
הַפְּחָתִים|the ravines|2Sa.17.9|n
וְחֶמְאָה|and curd|2Sa.17.29|n
תָּסוּכִי|you anoint yourself|2Sa.14.2|a
בַּקְרָב|in the battle|2Sa.17.11|n
וְצָמֵא|and thirsty|2Sa.17.29|o
סַכֶּל|make foolish|2Sa.15.31|a
וַחֲגֹרָה|and a belt|2Sa.18.11|n
אַמִּץ|strong|2Sa.15.12|o
וַתִּשְׁטַח|and she spread|2Sa.17.19|a
לַמַּצֶּבֶת|the pillar|2Sa.18.18|n`,
`שְׂעֹרִים|barley|2Sa.21.9|n
חֲנִית|a spear|2Sa.23.7|n
דֶּבֶר|pestilence|2Sa.24.13|n
יִשְׁעִי|my salvation|2Sa.22.3|n
עָשָׁן|smoke|2Sa.22.9|n
הַמַּגֵּפָה|the plague|2Sa.24.21|n
בִּמְחִיר|for a price|2Sa.24.24|n
גְּדוּד|a marauding band|2Sa.22.30|n
וַעֲרָפֶל|and thick darkness|2Sa.22.10|n
הַמְסִלָּה|the highway|2Sa.20.12|n
וַיָּעַף|and he was weary|2Sa.21.15|a
וַיַּחְמֹל|and he had compassion|2Sa.21.7|a
הַמַּס|the forced labor|2Sa.20.24|n
נְחוּשָׁה|bronze|2Sa.22.35|n
אַחֲרֹנִים|last|2Sa.19.12|o
כְּטִיט|like the mud of|2Sa.22.43|n
יִגְמְלֵנִי|he will reward me|2Sa.19.37|a
בְּגֹרֶן|on the threshing floor of|2Sa.24.18|n
וְאֶצְבְּעֹת|and the fingers of|2Sa.21.20|n
וַיֵּעָתֵר|and he was entreated|2Sa.21.14|a
מִנֹּגַהּ|from brightness|2Sa.22.13|n
מִבֹּאר|from the well of|2Sa.23.15|n
לִמְשִׁיחוֹ|to his anointed|2Sa.22.51|n
אִמְרַת|the word of|2Sa.22.31|n
יַצְמִיחַ|he will make grow|2Sa.23.5|a
נִתַּךְ|it was poured out|2Sa.21.10|a
כָּאַיָּלוֹת|like does|2Sa.22.34|n
מוֹסְדוֹת|the foundations of|2Sa.22.8|n
עָל|height|2Sa.23.1|n
סַלְעִי|my rock|2Sa.22.2|n
דָּבְקוּ|they clung|2Sa.20.2|a
צְרֻרוֹת|locked up|2Sa.20.3|o
וַתִּדְבַּק|and it cleaved|2Sa.23.10|a
חִצִּים|arrows|2Sa.22.15|n
כִּבֵּס|he had washed|2Sa.19.25|a
הָאַחֲרֹנִים|last|2Sa.23.1|o
וַיִּבְקְעוּ|and they broke through|2Sa.23.16|a
תְּבַלַּע|you will swallow up|2Sa.20.19|a
אֲבַלַּע|I will swallow up|2Sa.20.20|a
נֵירִי|my lamp|2Sa.22.29|n
מִנְּעֻרֶיךָ|since your youth|2Sa.19.8|n
וְתֵעָצַר|so it may be restrained|2Sa.24.21|o
וַתֵּעָצַר|and it was restrained|2Sa.24.25|a
יְחַלְּצֵנִי|he rescued me|2Sa.22.20|a
וְיַחְגְּרוּ|and they may girdethemselves|2Sa.22.46|o
מֵרְחֹב|from the open square of|2Sa.21.12|n
וַיִּרְגַּז|and he was agitated|2Sa.19.1|a
וַיְחָרֵף|and he taunted|2Sa.21.21|a
אָמְצוּ|they were strong|2Sa.22.18|a
בְּחָרְפָם|when they defied|2Sa.23.9|o
וַיִּתְגַּנֵּב|and it acted stealthily|2Sa.19.4|a
יִתְגַּנֵּב|it acts stealthily|2Sa.19.4|a
גְּנָבוּךָ|they did steal you|2Sa.19.42|a
וַיִּתְאַבֵּל|and he mourned|2Sa.19.2|a
הַנִּכְלָמִים|who are ashamed|2Sa.19.4|o
כִּלְכַּל|he had supplied|2Sa.19.33|a
וְכִלְכַּלְתִּי|and I will supply|2Sa.19.34|a
וַיְכַלְכְּלֵם|and he sustained them|2Sa.20.3|a
וּמִלָּתוֹ|and his speech|2Sa.23.2|n
מִמָּטָר|from rain|2Sa.23.4|n
אֶחֱסֶה|I take refuge|2Sa.22.3|a
פְּעָלִים|deeds|2Sa.23.20|n
מָעוּזִּי|my place of refuge|2Sa.22.33|n
יִשְׁעֶךָ|your salvation|2Sa.22.36|n
תַּכְרִיעַ|you make bow down|2Sa.22.40|a
לִנְשָׁק|to kiss|2Sa.20.9|o
הַתְּשֻׁעָה|the deliverance|2Sa.19.3|n
בְּקַנֹּאתוֹ|because he was zealous|2Sa.21.2|o
רָשַׁעְתִּי|I have acted wickedly|2Sa.22.22|a
אֶחְבְּשָׁה|let me saddle|2Sa.19.27|o
לְבֻשׁוּ|his clothing|2Sa.20.8|n
צְרוּפָה|refined|2Sa.22.31|o
מֵעָיו|his bowels|2Sa.20.10|n
עָבֵי|the dark clouds of|2Sa.22.12|n
תַּשְׁפִּיל|you bring low|2Sa.22.28|a
עָבוֹת|clouds|2Sa.23.4|n
דִּמָּה|he planned|2Sa.21.5|a
וַיִּגְזֹל|and he seized|2Sa.23.21|a
וַיִּקֶשׁ|and it was hard|2Sa.19.44|a
מֻנָד|chased away|2Sa.23.6|o
מְנֵה|count|2Sa.24.1|a
מֹקְשֵׁי|the snares of|2Sa.22.6|n
נְקָמֹת|vengeance|2Sa.22.48|n
וּמְפַלְטִי|and my deliverer|2Sa.22.2|o
קִדְּמֻנִי|they confronted me|2Sa.22.6|a
וַיָּעֹף|and he flew|2Sa.22.11|a
יְקַדְּמֻנִי|they confronted me|2Sa.22.19|a
וַתְּפַלְּטֵנִי|and you rescued me|2Sa.22.44|a
יָגְעָה|it was weary|2Sa.23.10|a
וַיִּתְאַוֶּה|and he desired|2Sa.23.15|a
וַיְרַגֵּל|and he has slandered|2Sa.19.28|a
תַּרְחִיב|you enlarge|2Sa.22.37|a
יִבֹּלוּ|they withered|2Sa.22.46|a
נָדוֹן|quarrelling|2Sa.19.10|o
תְּכַבֶּה|you will extinguish|2Sa.21.17|a
מִנִּשְׁמַת|from the breathing of|2Sa.22.16|n
אֵידִי|my calamity|2Sa.22.19|n
מִתְּחִלַּת|from the beginning of|2Sa.21.10|n
יִתְכַּחֲשׁוּ|they cringed|2Sa.22.45|a
וַיַּשְׁקֵף|and he looked down|2Sa.24.20|a
וּמְצֻדָתִי|and my stronghold|2Sa.22.2|n
מְשַׁוֶּה|making|2Sa.22.34|o
הַשָּׁלִשִׁי|the three|2Sa.23.8|o
הַשָּׁלֶג|the snow|2Sa.23.20|n
בִּזְקַן|on the beard of|2Sa.20.9|n
אֲפִקֵי|the channels of|2Sa.22.16|n
מִתְגֹּלֵל|wallowing|2Sa.20.12|o
גֶּחָלִים|coals|2Sa.22.9|n
נָבָר|purifies himself|2Sa.22.27|o
תִּתָּבָר|you show yourself pure|2Sa.22.27|a
וַיָּסֶת|and he incited|2Sa.24.1|a
נֶעֱצַב|he is grieved|2Sa.19.3|a
הֶעֱוָה|he did perversely|2Sa.19.20|a
וַיּוֹחֶר|and he was delayed|2Sa.20.5|a
מִשְׂגַּבִּי|my refuge|2Sa.22.3|n
מִמִּסְגְּרוֹתָם|from their strongholds|2Sa.22.46|n
חֹזֵה|the seer of|2Sa.24.11|n
הֶעֱוֵיתִי|I have done wrong|2Sa.24.17|a
יְבַעֲתֻנִי|they overwhelmed me|2Sa.22.5|a
וַתַּזְרֵנִי|and you have girded me|2Sa.22.40|a
בְּגַעֲרַת|at the rebuke of|2Sa.22.16|n
וָאַצְמִיתֵם|and I destroyed them|2Sa.22.41|a
יִשְׁעוּ|they looked|2Sa.22.42|a
וַיָּהֹם|and he routed|2Sa.22.15|a
צַעֲדִי|my step|2Sa.22.37|n
וָאֶמְחָצֵם|and I shattered them|2Sa.22.39|a
בְּתַעְרָהּ|in its sheath|2Sa.20.8|n
בְּחִיר|chosen one of|2Sa.21.6|o
בִּילִידֵי|among the those born of|2Sa.21.16|n
בִּילִדֵי|among the those born of|2Sa.21.18|n
אֲדִקֵּם|I pulverized them|2Sa.22.43|a
וּנְעִים|and pleasant of|2Sa.23.1|o
שׁוּט|go about|2Sa.24.2|a
וַיָּשֻׁטוּ|and they went about|2Sa.24.8|a
רִמָּנִי|he betrayed me|2Sa.19.27|a
אָבֵלָה|to Avel|2Sa.20.14|p
בְּאָבֵלָה|in Avel|2Sa.20.15|p
כְּקוֹץ|like thorn|2Sa.23.6|n
יִטְעַם|he will taste|2Sa.19.36|a
מִדּוֹ|his robe|2Sa.20.8|n
וְשַׁוְעָתִי|and my cry for help|2Sa.22.7|n
עִקֵּשׁ|a perverse|2Sa.22.27|o
וְנִחַת|and it will stretch|2Sa.22.35|a
אֶרְקָעֵם|I beat them out|2Sa.22.43|a
וּמַצַּב|and a garrison of|2Sa.23.14|n
וַיִּתְגָּעַשׁ|and it shook back and forth|2Sa.22.8|a
חֲגוֹר|a belt of|2Sa.20.8|n
אֱמוּנֵי|faithful of|2Sa.20.19|o
נִסְכַּלְתִּי|I have acted foolishly|2Sa.24.10|a
בַּחֵל|by the rampart|2Sa.20.15|n
מָעֲדוּ|they slip|2Sa.22.37|a
מִגְדּוֹל|tower|2Sa.22.51|n
לַמֶּרְחָב|to roomy place|2Sa.22.20|n
יַגִּיהַּ|he lightens|2Sa.22.29|a
זְמִרוֹת|the songs of|2Sa.23.1|n`,
`הַמְּלוּכָה|the kingship|1Ki.2.15|n
כָּכָה|thus|1Ki.1.6|o
חִנָּם|without cause|1Ki.2.31|o
נָגִיד|ruler|1Ki.1.35|n
וּמְרִיא|and fatling|1Ki.1.9|n
אָמֵן|amen|1Ki.1.36|o
וּפָרָשִׁים|and horsemen|1Ki.1.5|n
מִשְׁתֶּה|a feast|1Ki.3.15|n
אָבֵל|Avel|1Ki.4.12|p
וַיִּפְגַּע|and he fell|1Ki.2.25|a
עֹשֶׁר|wealth|1Ki.3.11|n
פָּדָה|he has ransomed|1Ki.1.29|a
אָנֶה|where|1Ki.2.36|o
וָאָנָה|and where|1Ki.2.36|o
שְׁאֵלָה|a petition|1Ki.2.16|n
רֵעֶה|the friend of|1Ki.4.5|n
וַיְגָרֶשׁ|and he drove out|1Ki.2.27|a
וּפְגַע|and fall|1Ki.2.31|a
קְלָלָה|a curse|1Ki.2.8|n
אֲבָל|indeed|1Ki.1.43|o
יָפָה|beautiful|1Ki.1.3|o
הַכָּבֵד|massive|1Ki.3.9|o
הַקִּרְיָה|the town|1Ki.1.41|n
שֵׂיבָתוֹ|his grey hair|1Ki.2.6|n
וַתִּקֹּד|and she bowed low|1Ki.1.16|a
פִּרְדַּת|the mule of|1Ki.1.38|n
פְּגַע|fall|1Ki.2.29|a
וַיֶּחֶרְדוּ|and they trembled|1Ki.1.49|a
וְכִלְכְּלוּ|and they supplied|1Ki.4.7|a
וַיַּחֲבֹשׁ|and he saddled|1Ki.2.40|a
שְׁבֻעַת|the oath of|1Ki.2.43|n
שְׂמֵחִים|joyful|1Ki.1.45|o
חַטָּאִים|sinners|1Ki.1.21|o
וַיִּקַץ|and he awoke|1Ki.3.15|a
לַאֲמָתֶךָ|to your maidservant|1Ki.1.17|n
וַאֲמָתְךָ|and your maidservant|1Ki.3.20|n
הַמִּשְׁכָּב|the bed|1Ki.1.47|n
רַחֲמֶיהָ|her compassion|1Ki.3.26|n
תְּנַקֵּהוּ|you leave unpunished him|1Ki.2.9|a
וָאָעִד|and I did warn|1Ki.2.42|a
הַחַדְרָה|to the room|1Ki.1.15|n
וְהַאַרַכְתִּי|and I will make long|1Ki.3.14|a
וַיִּתְחַתֵּן|and he became son-in-law|1Ki.3.1|a
לְהֵינִיק|to suckle|1Ki.3.21|o
יִמָּנֶה|it will be numbered|1Ki.3.8|a
וְהַשְּׁמֻעָה|and the report|1Ki.2.28|n
וּבְנַעֲלוֹ|and on his sandal|1Ki.2.5|n
וְעֹג|and Og|1Ki.4.19|p
יִחַם|it was warm|1Ki.1.1|a
וְחַם|and it will be warm|1Ki.1.2|a
וּשְׂמֵחִים|and joyful|1Ki.4.20|o
עֲצָבוֹ|he had rebuked him|1Ki.1.6|a
גִּזְרוּ|cut|1Ki.3.25|a
גְּזֹרוּ|cut|1Ki.3.26|a
וּנְצִיב|and an overseer|1Ki.4.19|n
יְשֵׁנָה|sleeping|1Ki.3.20|o
בַּחֲגֹרָתוֹ|on his belt|1Ki.2.5|n
מִשַּׂעֲרָתוֹ|one of his hair|1Ki.1.52|n
בַּחֲלִלִים|with flutes|1Ki.1.40|n`,
`הַפְּנִימִי|inner|1Ki.6.27|o
הַמְּכֹנוֹת|the stands|1Ki.7.27|n
פָּרָשִׁים|horsemen|1Ki.5.6|n
קוֹמָתוֹ|its height|1Ki.6.2|n
קוֹמַת|the height of|1Ki.6.26|n
צִפָּה|he overlaid|1Ki.6.15|a
טוּרִים|rows|1Ki.7.4|n
הַדְּבִיר|the innermost room|1Ki.6.20|n
וַיְצַף|and he overlaid|1Ki.6.15|a
וְסָלַחְתָּ|and you will forgive|1Ki.8.34|a
יְקָרוֹת|costly|1Ki.5.31|o
לַכֹּתֶרֶת|for the capital|1Ki.7.17|n
הַכֹּתָרֹת|the capitals|1Ki.7.18|n
הַמְּכוֹנָה|the stand|1Ki.7.27|n
צִצִּים|flowers|1Ki.6.18|n
בְּיֶרַח|in the month of|1Ki.6.37|n
כֹּר|the cor of|1Ki.5.2|n
מוּצָק|cast|1Ki.7.23|o
לִפְנִימָה|to within|1Ki.6.30|o
בְּצַלְעוֹת|with the boards of|1Ki.6.15|n
וְטוּר|and a row of|1Ki.6.36|n
תְּחִנַּת|the supplication of|1Ki.8.30|n
הַמְּכֹנָה|the stand|1Ki.7.34|n
חִירוֹם|Chiram|1Ki.5.24|p
וּפְטוּרֵי|and spread out of|1Ki.6.18|o
מֶחֱזָה|window|1Ki.7.4|n
הַשְׁלַבִּים|the cross bars|1Ki.7.28|n
הַצֵּלָע|the side-chamber|1Ki.6.8|n
חֶפְצִי|my desire|1Ki.5.23|n
יֻסַּד|it was founded|1Ki.6.37|a
וְצִפָּה|and he overlaid|1Ki.6.32|a
הַנָּכְרִי|the foreigner|1Ki.8.41|o
הָרִנָּה|the cry of entreaty|1Ki.8.28|n
טוּרֵי|the rows of|1Ki.6.36|n
וְלַחִיצוֹן|and to the outer|1Ki.6.29|o
וְכֹתָרֹת|and capitals|1Ki.7.19|n
הַכִּיּוֹר|the laver|1Ki.7.38|n
וְתִמֹרֹת|and palm trees|1Ki.6.29|n
מְזוּזוֹת|the doorposts of|1Ki.6.31|n
וְתִמֹרוֹת|and palm trees|1Ki.6.32|n
שׁוֹשָׁן|lili|1Ki.7.22|n
מִפְּנִימָה|from within|1Ki.6.19|o
הַיָּצִיעַ|the extension|1Ki.6.6|n
קַרְקַע|the floor of|1Ki.6.15|n
וְקָלַע|and he carved|1Ki.6.32|a
מִקְלְעוֹת|the carvings of|1Ki.6.29|n
גְּלִילִים|revolving|1Ki.6.34|n
כְּרֻתֹת|the beams of|1Ki.6.36|n
לֹיוֹת|garlands|1Ki.7.29|n
הַדָּגִים|the fish|1Ki.5.13|n
יְצֻקִים|cast|1Ki.7.24|o
יְצָקָם|he cast them|1Ki.7.46|a
וְהַנֵּרֹת|and the lamps|1Ki.7.49|n
בְּהֵעָצֵר|when are shut up|1Ki.8.35|o
וְסָלָחְתָּ|and you will forgive|1Ki.8.30|a
קוֹמָתָהּ|its height|1Ki.7.27|n
לְרַחֲמִים|into compassion|1Ki.8.50|n
לְיַסֵּד|to found|1Ki.5.31|o
וּמְיֻסָּד|and founded|1Ki.7.10|o
לֻחוֹת|the tablets of|1Ki.8.9|n
הַתְּבוּנָה|the skill|1Ki.7.14|n
הִבְדַּלְתָּם|you have separated them|1Ki.8.53|a
וּלְהַצְדִּיק|and to declare righteous|1Ki.8.32|o
צְלָעִים|sides|1Ki.6.34|n
הַצְּלָעֹת|the side-chambers|1Ki.7.3|n
יִטְּשֵׁנוּ|he abandon us|1Ki.8.57|a
יַקְהֵל|he called together|1Ki.8.1|a
יָכִיל|it contained|1Ki.7.38|a
יְכַלְכְּלוּךָ|they contain you|1Ki.8.27|a
מֵהָכִיל|for containing|1Ki.8.64|o
וּמוּל|and front|1Ki.7.5|n
יְקָרֹת|costly|1Ki.7.9|o
מִכְּרֹעַ|from bowing down|1Ki.8.54|o
אוֹפַנֵּי|the wheels of|1Ki.7.30|n
וְהַשְּׂעֹרִים|and the barley|1Ki.5.8|n
וְהָאוּלָם|and the porch|1Ki.6.3|n
לָאוּלָם|to the porch|1Ki.7.8|n
כָּאוּלָם|like the porch|1Ki.7.8|n
וּלְאֻלָם|and to the porch of|1Ki.7.12|n
בָּאוּלָם|in the porch|1Ki.7.19|n
וַיַּאֲרִכוּ|and they were long|1Ki.8.8|a
לְהַרְשִׁיעַ|to condemn as guilty|1Ki.8.32|o
רָשָׁעְנוּ|we have acted wickedly|1Ki.8.47|a
וְהָרִמּוֹנִים|and the pomegranates|1Ki.7.20|n
רִמֹּנִים|pomegranates|1Ki.7.42|n
וְהַסִּפּוֹת|and the basins|1Ki.7.50|n
וְהַמִּזְרָקוֹת|and the bowls|1Ki.7.50|n
חַלּוֹנֵי|the windows of|1Ki.6.4|n
הַנּוֹעָדִים|who were gathered|1Ki.8.5|o
יִמָּנוּ|they were numbered|1Ki.8.5|a
וַיֶּחְכַּם|and he was wise|1Ki.5.11|a
נֶחְקַר|it was ascertained|1Ki.7.47|a
הַטּוּר|the row|1Ki.7.3|n
טֻרִים|rows|1Ki.7.20|n
חֹצֵב|stone-cutter|1Ki.5.29|o
מְיֻשָּׁר|made smooth|1Ki.6.35|o
תְּחִנָּתוֹ|his supplication|1Ki.8.28|n
וְהַתְּחִנָּה|and the supplication|1Ki.8.54|n
כֹּתָרֹת|capitals|1Ki.7.16|n
לַכֹּתָרֹת|to the capitals|1Ki.7.17|n
לַמְּכוֹנָה|to the stand|1Ki.7.30|n
בַּמְּכוֹנָה|on the stand|1Ki.7.32|n
וַיָּסֹכּוּ|and they covered|1Ki.8.7|a
מַס|forced labor|1Ki.5.27|n
לַכִּיֹּר|to the laver|1Ki.7.30|n
כִּיֹּרוֹת|lavers|1Ki.7.38|n
כִּיּוֹר|a laver|1Ki.7.38|n
הַכִּיֹּרוֹת|the lavers|1Ki.7.40|n
הַכִּיֹּרֹת|the lavers|1Ki.7.43|n
קְלָעִים|curtains|1Ki.6.34|n
וְהַמַּחְתּוֹת|and the fire pans|1Ki.7.50|n
הַתִּמֹרוֹת|the palm trees|1Ki.6.32|n
וְהַמְּזוּזוֹת|and the doorposts|1Ki.7.5|n
מַקִּפִים|surrounding|1Ki.7.24|o
וְהַתֶּבֶן|and the straw|1Ki.5.8|n
שׁוּשַׁן|lili|1Ki.7.19|n
מִסְגְּרֹת|rims|1Ki.7.28|n
וּמִסְגְּרֹת|and rims|1Ki.7.28|n
הַמִּסְגְּרוֹת|the rims|1Ki.7.29|n
וּמִסְגְּרֹתֵיהֶם|and their rims|1Ki.7.31|n
לַמִּסְגְּרוֹת|to the rims|1Ki.7.32|n
וּמִסְגְּרֹתֶיהָ|and its rims|1Ki.7.35|n
מִסְגְּרֹתֶיהָ|its rims|1Ki.7.36|n
וְהַפֶּרַח|and the blossom|1Ki.7.49|n
מָכוֹן|a place|1Ki.8.13|n
וְהֶעֱוִינוּ|and we have done wrong|1Ki.8.47|a
וְלַדְּבִיר|and the innermost room|1Ki.6.5|n
לִדְבִיר|to an innermost room|1Ki.6.16|n
וּדְבִיר|and an innermost room|1Ki.6.19|n
לַדְּבִיר|to the innermost room|1Ki.6.22|n
בַּדְּבִיר|in the innermost room|1Ki.6.23|n
שְׂבָכִים|networks|1Ki.7.17|n
שְׂבָכָה|a network|1Ki.7.17|n
וְהַשְּׂבָכוֹת|and the networks|1Ki.7.41|n
הַשְּׂבָכוֹת|the networks|1Ki.7.42|n
לַשְּׂבָכָה|to the network|1Ki.7.42|n
וְגֻלֹּת|and the bowls of|1Ki.7.41|n
בָּעֲרָפֶל|in thick darkness|1Ki.8.12|n
קָמַח|flour|1Ki.5.2|n
מְמֹרָט|polished|1Ki.7.45|o
וְאָנַפְתָּ|and you will be angry|1Ki.8.46|a
בְּרִאִים|fat|1Ki.5.3|o
הַתַּחְתֹּנָה|lower|1Ki.6.6|o
וְגַבֵּיהֶם|and their rims|1Ki.7.33|n
הַקָּרֵב|approaching|1Ki.5.7|o
מֵאַיָּל|from deer|1Ki.5.3|n
יְעַדְּרוּ|they left lacking|1Ki.5.7|a
וְהַתִּיכֹנָה|and the middle|1Ki.6.6|o
פִּתּוּחֵי|the engravings of|1Ki.6.29|n
הָאֵזוֹב|the hyssop|1Ki.5.13|n
וּפְטֻרֵי|and spread out of|1Ki.6.35|o
אֲטֻמִים|shut|1Ki.6.4|o
יָצִיעַ|an extension|1Ki.6.5|n
מִקַּרְקַע|from the floor of|1Ki.6.15|n
הַקַּרְקַע|the floor|1Ki.6.16|n
מֵהַקַּרְקַע|from the floor|1Ki.7.7|n
הַקַּרְקָע|the floor|1Ki.7.7|n
קָלַע|he carved|1Ki.6.29|a
שַׁרְשְׁרוֹת|chains|1Ki.7.17|n
לְהַאֲלֹתוֹ|to put under an oath him|1Ki.8.31|o
וַיִּפְסְלוּ|and they cut to shape|1Ki.5.32|a
וַיִּסְפֹּן|and he covered|1Ki.6.9|a
וְסָפֻן|and paneled|1Ki.7.3|o
מְגֹרָרוֹת|sawn|1Ki.7.9|o
מוֹרָד|hanging|1Ki.7.29|n
עֲגֻלּוֹת|round|1Ki.7.31|o
וְהַמֶּלְקַחַיִם|and the tongs|1Ki.7.49|n
שִׁדָּפוֹן|blight|1Ki.8.37|n
יֵרָקוֹן|mildew|1Ki.8.37|n
חָסִיל|locust|1Ki.8.37|n
מַחֲלָה|sickness|1Ki.8.37|n`,
`אֵי|where|1Ki.13.12|o
אָכֵן|truly|1Ki.11.2|o
יְקָרָה|precious|1Ki.10.2|o
שָׁלֵם|complete|1Ki.11.4|o
הַנְּבֵלָה|the corpse|1Ki.13.24|n
אֳנִי|the ship of|1Ki.10.11|n
הַקָּשָׁה|hard|1Ki.12.4|o
שָׂטָן|an adversary|1Ki.11.14|n
עָגֹל|round|1Ki.10.19|o
אַשְׁרֵי|how blessed|1Ki.10.8|n
מִקְצוֹת|from the ends of|1Ki.12.31|n
גְּמַלִּים|camels|1Ki.10.2|n
עֻלְּכֶם|your yoke|1Ki.12.11|n
וַיְצַפֵּהוּ|and he overlaid it|1Ki.10.18|a
מֶרְכָּבָה|a chariot|1Ki.10.29|n
חֶפְצוֹ|his desire|1Ki.9.11|n
צִנָּה|body shield|1Ki.10.16|n
לְחִירָם|to Chiram|1Ki.9.11|p
יִסַּר|he disciplined|1Ki.12.11|a
אֲיַסֵּר|I will discipline|1Ki.12.11|a
עֻלֵּנוּ|our yoke|1Ki.12.4|n
מַלְכַּת|queen of|1Ki.10.4|o
חִבְשׁוּ|saddle|1Ki.13.13|a
וּבְשָׂמִים|and spices|1Ki.10.10|n
חָסֵר|lacking|1Ki.11.22|o
הַדֶּשֶׁן|the fatty ash|1Ki.13.3|n
בַּשּׁוֹטִים|with whips|1Ki.12.11|n
הַגְּבִירָה|the queen|1Ki.11.19|n
בָּעַקְרַבִּים|with scorpions|1Ki.12.11|n
חֵשֶׁק|the desire of|1Ki.9.1|n
אַלְמֻגִּים|almug|1Ki.10.11|n
הָרֹדִים|who ruled|1Ki.9.23|o
סֹחֲרֵי|traders of|1Ki.10.28|o
וַיִּרְגְּמוּ|and they stoned|1Ki.12.18|a
וּפְרָדִים|and mules|1Ki.10.25|n
וַתִּיבַשׁ|and it dried up|1Ki.13.4|a
דָּבַק|he cleaved|1Ki.11.2|a
נִבְלָתְךָ|your corpse|1Ki.13.22|n
נָכְרִיּוֹת|foreign|1Ki.11.1|o
הַנָּכְרִיּוֹת|foreign|1Ki.11.8|o
מָרִיתָ|you have been disobedient to|1Ki.13.21|a
וּמוֹשַׁב|and the seating of|1Ki.10.5|n
וְכִנֹּרוֹת|and harps|1Ki.10.12|n
הִתְאַמֵּץ|he proved himself strong|1Ki.12.18|a
וַיִּפְשְׁעוּ|and they have rebelled|1Ki.12.19|a
וּמֵעֻלּוֹ|and some of his yoke|1Ki.12.4|n
הָעֹל|the yoke|1Ki.12.9|n
חֶפְצָהּ|her desire|1Ki.10.13|n
וַיַּקְהֵל|and he called together|1Ki.12.21|a
וּנְבָלִים|and lyres|1Ki.10.12|n
לְעֹשֶׁר|to wealth|1Ki.10.23|n
וַתִּגְמְלֵהוּ|and she weaned him|1Ki.11.20|a
לְנַסֹּתוֹ|to put him to test|1Ki.10.1|o
הַמּוֹפֵת|the sign|1Ki.13.3|n
כַּמּוֹפֵת|according to the sign|1Ki.13.5|n
וּמַלְכַּת|and queen of|1Ki.10.1|o
לְמַלְכַּת|to queen of|1Ki.10.13|o
לָעֲגָלִים|to the calves|1Ki.12.32|n
וַיַּחְבְּשׁוּ|and they saddled|1Ki.13.13|a
וַיַּחֲבָשׁ|and he saddled|1Ki.13.23|a
וַיַּחֲבֹשׁוּ|and they saddled|1Ki.13.27|a
לִמְאוּמָה|to anything|1Ki.10.21|n
וּלְהַכְחִיד|and to annihilate|1Ki.13.34|o
וּמַאֲכַל|and the food of|1Ki.10.5|n
לִסְפֹּד|to mourn|1Ki.13.29|o
בְּשָׂמִים|spices|1Ki.10.2|n
כַּבֹּשֶׂם|like the spice|1Ki.10.10|n
נֶעְלָם|hidden|1Ki.10.3|o
וּפַחוֹת|and the governors of|1Ki.10.15|n
הִקְשָׁה|he made hard|1Ki.12.4|a
וּמוֹצָא|and the export of|1Ki.10.28|n
תְּחִנָּתְךָ|your supplication|1Ki.9.3|n
יָשְׁרוּ|they were pleasing|1Ki.9.12|a
בְּתָם|in the integrity of|1Ki.9.4|n
וְשָׁלִשָׁיו|and his officers|1Ki.9.22|n
וּמַשְׁקָיו|and his cup-bearers|1Ki.10.5|n
בְּחִידוֹת|by difficult matters|1Ki.10.1|n
הָרֹכְלִים|the traders|1Ki.10.15|o
בְּשַׂלְמָה|with a cloak|1Ki.11.29|n
בַּשַּׂלְמָה|the cloak|1Ki.11.30|n
וּבְיֹשֶׁר|and in uprightness|1Ki.9.4|n
וְשָׁרָק|and he will hiss|1Ki.9.8|a
וּסְעָדָה|and sustain|1Ki.13.7|a
הֶחָפֵץ|the desiring|1Ki.13.33|o
חָשַׁק|he desired|1Ki.9.19|a
וְנֵשֶׁק|and weaponry|1Ki.10.25|n
וַיָּקָץ|and he loathed|1Ki.11.25|a
הֶעְמִיס|he loaded|1Ki.12.11|a
וּמַלְבֻּשֵׁיהֶם|and their clothes|1Ki.10.5|n
הַמִּסְכְּנוֹת|storage|1Ki.9.19|n
וָאֳנִי|and ship|1Ki.9.26|n
בָּאֳנִי|in the ship|1Ki.9.27|n
כַּשִּׁקְמִים|like the sycamores|1Ki.10.27|n
הַשָּׁבֶת|the sitting|1Ki.10.19|n
זִקְנַת|the old age of|1Ki.11.4|n
מַתָּת|a gift|1Ki.13.7|n`,
`מִדֵּי|as often as|1Ki.14.28|n
הַכַּרְמֶל|Carmel|1Ki.18.19|p
נְשָׁמָה|breath|1Ki.17.17|n
טַל|dew|1Ki.17.1|n
מָטָר|rain|1Ki.18.1|n
נִיר|a lamp|1Ki.15.4|n
בַּמְּעָרָה|in the cave|1Ki.18.4|n
דְּבַשׁ|honey|1Ki.14.3|n
וַיִּקְשֹׁר|and he conspired|1Ki.15.27|a
עָב|a cloud|1Ki.18.44|n
אִיזָבֶל|Izevel|1Ki.18.19|p
וְצַפַּחַת|and the jug of|1Ki.17.14|n
וַיֶּחְדַּל|and he ceased|1Ki.15.21|a
וּמָטָר|and rain|1Ki.17.1|n
הַגָּשֶׁם|rain|1Ki.18.41|n
בַּצָּהֳרַיִם|at the noontide|1Ki.18.27|n
קָשֶׁב|attention|1Ki.18.29|n
וַיִּגְהַר|and he crouched|1Ki.18.42|a
חָלְיוֹ|his sickness|1Ki.17.17|n
פַּת|a piece of|1Ki.17.11|n
בִּגְלַל|on the account of|1Ki.14.16|n
מִתְנַכֵּרָה|acted as a stranger|1Ki.14.5|o
נָדָב|Nadav|1Ki.14.20|p
וְנָדָב|and Nadav|1Ki.15.25|p
כַּד|the jar of|1Ki.17.14|n
הַקֶּמַח|flour|1Ki.17.14|n
הַתְּעָלָה|the trench|1Ki.18.35|n
מְקֹשֶׁשֶׁת|gathering|1Ki.17.10|o
קָשַׁר|he has conspired|1Ki.16.16|a
עָבִים|clouds|1Ki.18.45|n
וְסָפְדוּ|and they will mourn|1Ki.14.13|a
מַעְיְנֵי|the springs of|1Ki.18.5|n
וְקִשְׁרוֹ|and his conspiracy|1Ki.16.20|n
כָּזֹה|like this|1Ki.14.5|o
סָאתַיִם|two seahs|1Ki.18.32|n
עֻגָה|a bread cake|1Ki.17.13|n
וַיִּיבַשׁ|and it dried up|1Ki.17.7|a
הָאַלְמָנָה|the widow|1Ki.17.20|n
מַכְעִיסִים|provoking to anger|1Ki.14.15|o
וַיִּתְמֹדֵד|and he stretched himself|1Ki.17.21|a
הָפֵרָה|break|1Ki.15.19|a
וְיִצְקוּ|and pour|1Ki.18.34|a
וַיַּכִּרֵהוּ|and he recognized him|1Ki.18.7|a
מִנְּעֻרָי|since my youth|1Ki.18.12|n
יַעַצָרְכָה|it will hold you back|1Ki.18.44|a
יִסְּדָהּ|he founded it|1Ki.16.34|a
הֶהָרוּס|that was torn down|1Ki.18.30|o
וְזֵרָם|and he will scatter them|1Ki.14.15|a
לְכַלְכֶּלְךָ|to supply you|1Ki.17.4|o
לְכַלְכְּלֶךָ|to supply you|1Ki.17.9|o
וְכִלְכְּלָם|and he supplied them|1Ki.18.4|a
וָאֲכַלְכְּלֵם|and I supplied them|1Ki.18.13|a
וַיְקַנְאוּ|and they made jealous|1Ki.14.22|a
וַיַּחְבִּיאֵם|and he hid them|1Ki.18.4|a
וָאַחְבִּא|and I hid|1Ki.18.13|a
בְּסַף|at the threshold of|1Ki.14.17|n
וּמַצֵּבוֹת|and sacred pillars|1Ki.14.23|n
וּמַסֵּכוֹת|and molten images|1Ki.14.9|n
בְּכַעְסוֹ|by his provocation|1Ki.15.30|n
צְעִירוֹ|his young|1Ki.16.34|o
תֶּחְסָר|it will be lacking|1Ki.17.14|a
וְהִשְׁתַּנִּית|and you will disguise yourself|1Ki.14.2|a
לְצִידוֹן|to Tzidon|1Ki.17.9|p
שְׁנוּ|do again|1Ki.18.34|a
וַיִּשְׁנוּ|and they did again|1Ki.18.34|a
וְנָתַשׁ|and he will pluck up|1Ki.14.15|a
בַּכַּד|in jar|1Ki.17.12|n
כַּדִּים|jars|1Ki.18.34|n
הִתְקַדְּרוּ|they grew dark|1Ki.18.45|a
מַחֲצִית|half of|1Ki.16.9|n
וָפֶרֶד|and mule|1Ki.18.5|n
וּבָרְמָחִים|and with lances|1Ki.18.28|n
מִתֹּשָׁבֵי|one of the resident aliens of|1Ki.17.1|n
עָכַרְתִּי|I have troubled|1Ki.18.18|a
שִׂיחַ|musing|1Ki.18.27|n
תָּא|the guardroom of|1Ki.14.28|n
וְיִקָץ|so he may awake|1Ki.18.27|o
בַּתְּעָלָה|in the trench|1Ki.18.38|n
הָעֹרְבִים|the ravens|1Ki.17.4|n
וְהָעֹרְבִים|and the ravens|1Ki.17.6|n
וַיְהַתֵּל|and he mocked|1Ki.18.27|a
וִינַתְּחֻהוּ|and let them cut in pieces it|1Ki.18.23|o
וַיְנַתַּח|and he cut it in pieces|1Ki.18.33|a
שַׁלֵּשׁוּ|do a third time|1Ki.18.34|a
וַיְשַׁלֵּשׁוּ|and they did a third time|1Ki.18.34|a
וַיִּתְגֹּדְדוּ|and they cut themselves|1Ki.18.28|a
בַּצַּפָּחַת|in jug|1Ki.17.12|n
פֹּסְחִים|limping|1Ki.18.21|o
וַיְפַסְּחוּ|and they limped around|1Ki.18.26|a
מִגְּבִירָה|from queen-mother|1Ki.15.13|n
זִקְנָתוֹ|his old age|1Ki.15.23|n
לִחֵכָה|it licked up|1Ki.18.38|a`,
`אִיזֶבֶל|Izevel|1Ki.19.2|p
אָבָה|he was willing|1Ki.22.50|a
הַמְּעָרָה|the cave|1Ki.19.9|n
אֳנִיּוֹת|the ships of|1Ki.22.49|n
בְּלִיַּעַל|worthlessness|1Ki.21.10|n
וְאוּלָם|and but|1Ki.20.23|o
הַמְּדִינוֹת|the provinces|1Ki.20.14|n
שִׁכּוֹר|drunken|1Ki.20.16|o
מִטָּתוֹ|his bed|1Ki.21.4|n
לַחַץ|oppression|1Ki.22.27|n
בַּמֶּרְכָּבָה|in the chariot|1Ki.22.35|n
כָּרְעוּ|they have bowed down|1Ki.19.18|a
שַׂק|sackcloth|1Ki.21.27|n
אַדַּרְתּוֹ|his cloak|1Ki.19.19|n
הָרָסוּ|they have torn down|1Ki.19.10|a
נִכְנַע|he has humbled himself|1Ki.21.29|a
בַּסֻּכּוֹת|in the booths|1Ki.20.12|n
בַּמִּישׁוֹר|on the level ground|1Ki.20.23|n
לְאִיזֶבֶל|to Izevel|1Ki.19.1|p
סֻקַּל|he has been stoned|1Ki.21.14|a
לִתְשׁוּבַת|to the return of|1Ki.20.22|n
לְהֵחָבֵה|to hide yourself|1Ki.22.25|o
רֹתֶם|a broom plant|1Ki.19.4|n
סַר|sullen|1Ki.20.43|o
וְזָעֵף|and furious|1Ki.20.43|o
בָּאֳנִיּוֹת|in ships|1Ki.22.50|n
מָנַעְתִּי|I withheld|1Ki.20.7|a
הָרַעַשׁ|the earthquake|1Ki.19.12|n
נֶחְדָּל|we will refrain|1Ki.22.15|a
צָעַק|he cried out|1Ki.20.39|a
תֹּאבֶה|you must be willing|1Ki.20.8|a
הִכְעַסְתָּ|you have provoked to anger|1Ki.21.22|a
וַיַּכְעֵס|and he provoked to anger|1Ki.22.54|a
וַיִּצֶק|and it flowed|1Ki.22.35|a
וַיְעִדֻהוּ|and they testified against him|1Ki.21.13|a
לְגַן|to a garden of|1Ki.21.2|n
מֵאֵן|he refused|1Ki.21.15|a
וְכָלְכְּלוּ|and they were supplied|1Ki.20.27|a
בְּחֶדֶר|in a room|1Ki.22.25|n
חֵיק|the bottom of|1Ki.22.35|n
נָשַׁק|it has kissed|1Ki.19.18|a
אֶשְּׁקָה|I want to kiss|1Ki.19.20|o
וַיִּשְׁטֹף|and someone washed off|1Ki.22.38|a
בִּשְּׁלָם|he cooked them|1Ki.19.21|a
תִּמְנֶה|you will muster|1Ki.20.25|a
יְפַתֶּה|he will deceive|1Ki.22.20|a
אֲפַתֶּנּוּ|I will deceive him|1Ki.22.21|a
תְּפַתֶּה|you will deceive|1Ki.22.22|a
וַתַּחְתֹּם|and she sealed|1Ki.21.8|a
הַבִּרְכַּיִם|the knees|1Ki.19.18|n
הַכַּעַס|the provocation|1Ki.21.22|n
וְחִפְּשׂוּ|and they will search|1Ki.20.6|a
הִתְחַפֵּשׂ|I will disguise myself|1Ki.22.30|o
לְתֻמּוֹ|to his innocence|1Ki.22.34|n
תִּשְׁקוֹל|you will weigh out|1Ki.20.39|a
וְסִקְלֻהוּ|and stone him|1Ki.21.10|a
וַיִּסְקְלֻהוּ|and they stoned him|1Ki.21.13|a
וַיַּתְעֵב|and he acted abominably|1Ki.21.26|a
וַיָּצוֹם|and he fasted|1Ki.21.27|a
הַלֶּחִי|the cheek|1Ki.22.24|n
וַיִּישַׁן|and he slept|1Ki.19.5|a
הֵסַתָּה|she incited|1Ki.21.25|a
חֹרֵב|Chorev|1Ki.19.8|p
בָּרַעַשׁ|in the earthquake|1Ki.19.11|n
דַּקָּה|soft|1Ki.19.12|o
בְּחֹתָמוֹ|with his seal|1Ki.21.8|n
וְהַחֹרִים|and the nobles|1Ki.21.11|n
בְּאַדַּרְתּוֹ|in his cloak|1Ki.19.13|n
יְנַחֲשׁוּ|they observed signs|1Ki.20.33|a
חָרָצְתָּ|you have decided|1Ki.20.40|a
תְּנַגַּח|you will gore|1Ki.22.11|a
מְפָרֵק|tearing|1Ki.19.11|o
יִשְׂפֹּק|it will suffice|1Ki.20.10|a
הַשִּׁרְיָן|the body armor|1Ki.22.34|n
עֻגַת|a bread cake of|1Ki.19.6|n
לָקְקוּ|they licked up|1Ki.21.19|a
יָלֹקּוּ|they will lick up|1Ki.21.19|a
בְּחֵל|in the rampart of|1Ki.21.23|n
וַיָּלֹקּוּ|and they licked up|1Ki.22.38|a
מֵאָבֵל|from Avel|1Ki.19.16|p`,
`נַעֲמָן|Naaman|2Ki.5.2|p
הַמִּטָּה|the bed|2Ki.1.4|n
כָּרִים|lambs|2Ki.3.4|n
צֶמֶד|a pair of|2Ki.5.17|n
מְלֹא|the fullness of|2Ki.4.39|n
קֶמַח|flour|2Ki.4.41|n
גֵּבִים|ditches|2Ki.3.16|n
מוֹשַׁב|the location of|2Ki.2.19|n
הָעֲלִיָּה|the upper room|2Ki.4.11|n
הַסִּיר|the pot|2Ki.4.38|n
חָשַׂךְ|he has restrained|2Ki.5.20|a
אַדֶּרֶת|the cloak of|2Ki.2.13|n
וַיְמָאֵן|and he refused|2Ki.5.16|a
בִּרְכָּיו|his knees|2Ki.1.13|n
מִצָּרַעְתּוֹ|from his skin disease|2Ki.5.3|n
הַצָּהֳרַיִם|the noontide|2Ki.4.20|n
מֵחֳלִי|from sickness|2Ki.1.2|n
וַיִּפְקַח|and he opened|2Ki.4.35|a
מְצֹרָע|having a skin disease|2Ki.5.1|o
חֲלִיפוֹת|the changes of|2Ki.5.5|n
אֲדֻמִּים|red|2Ki.3.22|o
בֶּחָרָבָה|on the dry ground|2Ki.2.8|n
שְׁפֹת|put on|2Ki.4.38|a
קְרָעִים|pieces|2Ki.2.12|n
וַיִּצָּעֲקוּ|and they were summoned|2Ki.3.21|a
פָּשַׁע|he has rebelled|2Ki.3.7|a
וַיִּכְרַע|and he bowed down|2Ki.1.13|a
בַּסְעָרָה|by the whirlwind|2Ki.2.1|n
הֶחֱשׁוּ|be silent|2Ki.2.3|a
וַיֵּחָצוּ|and they were divided|2Ki.2.8|a
מִשְׁעַנְתִּי|my staff|2Ki.4.29|n
חֲלִפוֹת|the changes of|2Ki.5.22|n
תִּיקַר|let it be precious|2Ki.1.13|a
מִבְחוֹר|choice|2Ki.3.19|n
וַיִּשְׁבּוּ|and they had taken captive|2Ki.5.2|a
הַרְפֵּה|refrain|2Ki.4.27|a
מֶרְכַּבְתּוֹ|his chariot|2Ki.5.26|n
בַּסִּיר|in the pot|2Ki.4.40|n
מַצְּבַת|the sacred pillar of|2Ki.3.2|n
מִטָּה|a bed|2Ki.4.10|n
שֵׂעָר|hair|2Ki.1.8|n
בִּרְכֶּיהָ|her knees|2Ki.4.20|n
הוֹאֵל|be willing|2Ki.5.23|a
רֵקִים|empty|2Ki.4.3|o
מְצַעֵק|crying out|2Ki.2.12|o
צָעָקוּ|they cried out|2Ki.4.40|a
דָּבֵק|he clung|2Ki.3.3|a
תִּדְבַּק|it will cling|2Ki.5.27|a
וַתְּבַקַּעְנָה|and they tore in pieces|2Ki.2.24|a
לְהַבְקִיעַ|to break through|2Ki.3.26|o
יָצַק|he poured|2Ki.3.11|a
וְיָצַקְתְּ|and you will pour out|2Ki.4.4|a
מוֹצָקֶת|pouring out|2Ki.4.5|o
וַיִּצְקוּ|and they poured out|2Ki.4.40|a
צַק|pour out|2Ki.4.41|a
הַקֹּצְרִים|the harvesters|2Ki.4.18|o
וַיִּפְרָץ|and he urged|2Ki.5.23|a
תַּעֲצָר|you hold back|2Ki.4.24|a
יַהֲרֹסוּ|they tore down|2Ki.3.25|a
וּמְנוֹרָה|and a lampstand|2Ki.4.10|n
נֶחֶרְבוּ|they have fought one another|2Ki.3.23|a
חָרַדְתְּ|you have taken care|2Ki.4.13|a
לְלַקֵּט|to gather|2Ki.4.39|o
וְצָרַעַת|and the skin disease of|2Ki.5.27|n
הָאָתוֹן|the donkey|2Ki.4.24|n
וַתַּחֲבֹשׁ|and she saddled|2Ki.4.24|a
נְהַג|lead on|2Ki.4.24|a
הִקְשִׁיתָ|you have made difficult|2Ki.2.10|a
הֶעְלִים|he has hidden|2Ki.4.27|a
וּבַשֵּׁל|and cook|2Ki.4.38|a
וַיַּפְרִדוּ|and they separated|2Ki.2.11|a
מְשַׁכָּלֶת|causing abortions|2Ki.2.19|o
תַּמְעִיטִי|you make few|2Ki.4.3|a
בַּעֲלִיָּתוֹ|in his upper room|2Ki.1.2|n
שְׁכֵנָיִךְ|your neighbors|2Ki.4.3|n
הַמְּצֹרָע|the having a skin disease|2Ki.5.11|o
זָרְחָה|it shone|2Ki.3.22|a
בִּכּוּרִים|bikkurim|2Ki.4.42|n
אָזוּר|girded|2Ki.1.8|o
צָמֶר|wool|2Ki.3.4|n
תְּכַזֵּב|you tell a lie|2Ki.4.16|a
וְנַעֲמָן|and Naaman|2Ki.5.1|p
פְּרָדִים|mules|2Ki.5.17|n
וְאֵזוֹר|and a loincloth of|2Ki.1.8|n
תִּסְתֹּמוּ|you will stop up|2Ki.3.19|a
יִסְתֹּמוּ|they stopped up|2Ki.3.25|a
חֹבֶקֶת|embracing|2Ki.4.16|o
דֻּבִּים|bears|2Ki.2.24|n
וְהַנֹּשֶׁה|and the creditor|2Ki.4.1|o
לְהָדְפָהּ|to drive her away|2Ki.4.27|o
הַחֲרָדָה|the care|2Ki.4.13|n
גְּבִרְתָּהּ|her mistress|2Ki.5.3|n
תַּכְאִבוּ|you will spoil|2Ki.3.19|a
חֲגֹרָה|a belt|2Ki.3.21|n
וַיִּפְצְרוּ|and they urged|2Ki.2.17|a
וַיִּפְצַר|and he urged|2Ki.5.16|a
נָזִיד|cooked food|2Ki.4.38|n
מֵהַנָּזִיד|some of the cooked food|2Ki.4.40|n`,
`אֲהָהּ|alas|2Ki.6.5|o
הַכְּלָבִים|the dogs|2Ki.9.10|n
אָנָה|where|2Ki.6.6|o
סָרִיס|a court-official|2Ki.8.6|n
הַמִּגְדָּל|the tower|2Ki.9.17|n
צָרִים|laying siege|2Ki.6.25|o
אֵפוֹא|then|2Ki.10.10|o
סֹלֶת|fine flour|2Ki.7.1|n
אֲרֻבּוֹת|windows|2Ki.7.2|n
הַשָּׁלִישׁ|the officer|2Ki.7.2|n
בַּנֶּשֶׁף|at twilight|2Ki.7.5|n
הַשַּׂק|sackcloth|2Ki.6.30|n
חֶדֶר|a room|2Ki.9.2|n
הַגֹּרֶן|the threshing floor|2Ki.6.27|n
וְנִקַּמְתִּי|and I will avenge|2Ki.9.7|a
עֲצָרָה|an assembly|2Ki.10.20|n
פַּךְ|the flask of|2Ki.9.1|n
פָּלִיט|an escapee|2Ki.9.15|n
וַיִּטְבֹּל|and he dipped|2Ki.8.15|a
וַיִּתְּצוּ|and they pulled down|2Ki.10.27|a
וַיַּטְמִנוּ|and they hid|2Ki.7.8|a
בַּחֶלְקָה|on the portion of land|2Ki.9.26|n
סְאָה|a seah of|2Ki.7.1|n
וְסָאתַיִם|and two seahs|2Ki.7.1|n
בַּסַּנְוֵרִים|with sudden blindness|2Ki.6.18|n
צָעֲקָה|she cried out|2Ki.6.26|a
וַיִּצֹק|and he poured|2Ki.9.6|a
וְעָצוּר|and shut up|2Ki.9.8|o
חֲגֹר|gird up|2Ki.9.1|a
עֶגְלֵי|the calves of|2Ki.10.29|n
וְעֹלְלֵיהֶם|and their children|2Ki.8.12|n
חֲתַן|the son-in-law of|2Ki.8.27|n
צְמָדִים|pairs|2Ki.9.25|n
פְּנִימָה|within|2Ki.7.11|o
זֹה|this|2Ki.6.19|o
וַיִּצְעַק|and he cried out|2Ki.6.5|a
לִצְעֹק|to cry out|2Ki.8.3|o
צֹעֶקֶת|crying out for help|2Ki.8.5|o
וְיָצַקְתָּ|and you will pour|2Ki.9.3|a
שָׁבִיתָ|you have taken captive|2Ki.6.22|a
הַמְרַצֵּחַ|the murderer|2Ki.6.32|o
מִשְׁכָּבֶךָ|your lying down|2Ki.6.12|n
וּבַחֻרֵיהֶם|and their young men|2Ki.8.12|n
וַיִּתְקַשֵּׁר|and he conspired|2Ki.9.14|a
קָשַׁרְתִּי|I conspired|2Ki.10.9|a
וַיָּבֹזּוּ|and they plundered|2Ki.7.16|a
תְּבוּאֹת|the produce of|2Ki.8.6|n
אוֹחִיל|I will wait|2Ki.6.33|a
תִּפְשַׁע|it rebelled|2Ki.8.22|a
בְּחָדֶר|in a room|2Ki.9.2|n
שֹׁעֵר|the gatekeeper of|2Ki.7.10|n
הַשֹּׁעֲרִים|the gatekeepers|2Ki.7.11|n
מִבְצְרֵיהֶם|their fortifications|2Ki.8.12|n
וַתַּחְבִּא|and she had hidden|2Ki.6.29|a
חֲטָאֵי|the sins of|2Ki.10.29|n
יִנְהָג|he drives|2Ki.9.20|a
וַנְּבַשֵּׁל|and we cooked|2Ki.6.29|a
וַיִּז|and it spattered|2Ki.9.33|a
חַפְּשׂוּ|search|2Ki.10.23|a
וְהִזְהִירוֹ|and he warned him|2Ki.6.10|a
וְאִיזֶבֶל|and Izevel|2Ki.9.30|p
וַתַּשְׁקֵף|and she looked down|2Ki.9.30|a
וַיַּשְׁקִיפוּ|and they looked down|2Ki.9.32|a
שָׂכַר|he has hired|2Ki.7.6|a
מְצֹרָעִים|having a skin disease|2Ki.7.3|o
הַמְצֹרָעִים|the having a skin disease|2Ki.7.8|o
רְעֵבִים|hungry|2Ki.7.12|o
שָׁלִשׁוֹ|his officer|2Ki.9.25|n
וְלַשָּׁלִשִׁים|and to the officers|2Ki.10.25|n
וְהַשָּׁלִשִׁים|and the officers|2Ki.10.25|n
הוֹאֶל|be willing|2Ki.6.3|a
וַיַּקִּפוּ|and they surrounded|2Ki.6.14|a
וּלְחַצְתֶּם|and you will push|2Ki.6.32|a
וַיִּרְמְסֻהוּ|and they trampled him|2Ki.7.17|a
וַיִּרְמְסוּ|and they trampled|2Ki.7.20|a
וַיִּרְמְסֶנָּה|and he trampled her|2Ki.9.33|a
הַיָּקֶב|the wine press|2Ki.6.27|n
וְהָרֹתֵיהֶם|and their pregnant|2Ki.8.12|o
וְחִכִּינוּ|and we will delay|2Ki.7.9|a
תְּחַכֶּה|you must delay|2Ki.9.3|a
שִׂיחוֹ|his talk|2Ki.9.11|n
וַיִּגְזְרוּ|and they cut down|2Ki.6.4|a
הַגֻּלְגֹּלֶת|the skull|2Ki.9.35|n
וְהַנָּשֶׁק|and weaponry|2Ki.10.2|n
בְּחָפְזָם|in hurrying of them|2Ki.7.15|o
וּסְאָה|and a seah of|2Ki.7.18|n
שִׁמְטוּהָ|let fall her|2Ki.9.33|a
וַיִּשְׁמְטוּהָ|and they let fall her|2Ki.9.33|a
בַּדּוּדִים|in baskets|2Ki.10.7|n
הַמַּלְבּוּשׁ|the clothing|2Ki.10.22|n
וַיִּסָּעֵר|and it was enraged|2Ki.6.11|a
תְּרַטֵּשׁ|you will dash in pieces|2Ki.8.12|a
וּכְשָׁפֶיהָ|and her sorceries|2Ki.9.22|n`,
`יוֹנָה|Yonah|2Ki.14.25|p
דְּמוּת|the likeness of|2Ki.16.10|n
הַחִיצוֹנָה|outer|2Ki.16.18|o
הַחִצִּים|the arrows|2Ki.13.18|n
רַעֲנָן|luxuriant|2Ki.16.4|o
מְבוֹא|the entrance of|2Ki.11.16|n
עָצוּר|shut up|2Ki.14.26|o
וַיָּצֻרוּ|and they laid siege|2Ki.16.5|a
וַיִּנָּגֶף|and it was defeated|2Ki.14.12|a
לָחַץ|he oppressed|2Ki.13.4|a
וּפָרָשָׁיו|and its horsemen|2Ki.13.14|n
וְאֶפֶס|and there not|2Ki.14.26|n
פְּקֻדּוֹת|overseers|2Ki.11.18|n
כִּתְמוֹל|as yesterday|2Ki.13.5|n
וְחִצִּים|and arrows|2Ki.13.15|n
וַיְקַצֵּץ|and he cut off|2Ki.16.17|a
הַחוֹחַ|thornbush|2Ki.14.9|n
קָשָׁר|he conspired|2Ki.15.15|a
וַיִּקְצֹף|and he was angry|2Ki.13.19|a
הַפִּנָּה|the corner|2Ki.14.13|n
וַיַּסֵּךְ|and he poured out|2Ki.16.13|a
הַשְּׁלָטִים|the shields|2Ki.11.10|n
חֹר|a hole|2Ki.12.10|n
וְחֵץ|and an arrow of|2Ki.13.17|n
בֶּאֱמֻנָה|in faithfulness|2Ki.12.16|n
וַיִּפְרֹץ|and he made a breach|2Ki.14.13|a
וַיְרַחֲמֵם|and he had compassion on them|2Ki.13.23|a
וַיִּקְשָׁר|and he conspired|2Ki.15.30|a
וַיִּתְּצֻהוּ|and they pulled it down|2Ki.11.18|a
שָׁקָטָה|it was at peace|2Ki.11.20|a
וַתִּגְנֹב|and she stole|2Ki.11.2|a
לְחָרָשֵׁי|to the craftsmen of|2Ki.12.12|n
עֳנִי|the affliction of|2Ki.14.26|n
לִמְחוֹת|to wipe out|2Ki.14.27|o
וַיִּזְרֹק|and he sprinkled|2Ki.16.13|a
תִּזְרֹק|you will sprinkle|2Ki.16.15|a
מֵינִקְתּוֹ|his suckling-nurse|2Ki.11.2|n
מִתְחַבֵּא|hiding himself|2Ki.11.3|o
עֶרְכּוֹ|his valuation|2Ki.12.5|n
וּגְדוּדֵי|and the marauding bands of|2Ki.13.20|n
סִפּוֹת|the basins of|2Ki.12.14|n
מִזְרָקוֹת|bowls|2Ki.12.14|n
בְּאַרְמוֹן|in the fortress of|2Ki.15.25|n
הַמִּטּוֹת|the beds|2Ki.11.2|n
וְהַחֲצֹצְרוֹת|and the trumpets|2Ki.11.14|n
בַּחֲצֹצְרוֹת|on trumpets|2Ki.11.14|n
חֲצֹצְרוֹת|trumpets|2Ki.12.14|n
וַיִּמְנוּ|and they counted|2Ki.12.11|a
וּלְחֹצְבֵי|and to cutters of|2Ki.12.13|o
הַכִּיֹּר|the laver|2Ki.16.17|n
שָׂמֵחַ|joyful|2Ki.11.14|o
שָׁלִישׁוֹ|his officer|2Ki.15.25|n
תַּבְנִיתוֹ|its pattern|2Ki.16.10|n
וְהִקַּפְתֶּם|and you will surround|2Ki.11.8|a
וַיִּקֹּב|and he bored|2Ki.12.10|a
וַתִּרְמֹס|and it trampled|2Ki.14.9|a
הַמְתֻכָּן|weighed out|2Ki.12.12|o
צְלָמָיו|its images|2Ki.11.18|n
לָדֻשׁ|to trample|2Ki.13.7|o
הֶהָרוֹתֶיהָ|its pregnant|2Ki.15.16|o
תִּתְגָּרֶה|you will engage in strife|2Ki.14.10|a
יֶרַח|a month of|2Ki.15.13|n
לְבֶדֶק|for the damage of|2Ki.12.8|n
הַשְּׂמָאלִית|north|2Ki.11.11|o
וַיְנַשֵּׁל|and he cleared out|2Ki.16.6|a
לְבַקֵּר|to consult|2Ki.16.15|o`,
`שָׁקֵה|commander|2Ki.18.17|o
מָצוֹר|Egypt|2Ki.19.24|p
וּדְבַשׁ|and honey|2Ki.18.32|n
לְהַכְעִיס|to provoke to anger|2Ki.17.11|o
בְּגַן|in the garden of|2Ki.21.18|n
וַיָּצַר|and he laid siege|2Ki.17.5|a
עֵשֶׂב|the vegetation of|2Ki.19.26|n
וְתִירוֹשׁ|and new wine|2Ki.18.32|n
לְחָרֵף|to taunt|2Ki.19.4|o
חֵרַפְתָּ|you have taunted|2Ki.19.22|a
הַגִּלֻּלִים|the idols|2Ki.17.12|n
יַרְכְּתֵי|the remotest parts of|2Ki.19.23|n
אֲחֹרַנִּית|backwards|2Ki.20.10|o
חַתּוּ|they were dismayed|2Ki.19.26|a
בַּשָּׂק|with sackcloth|2Ki.19.1|n
בָּזָה|she has despised|2Ki.19.21|a
הִתְרַגֶּזְךָ|raging you|2Ki.19.27|o
שֹׁרֶשׁ|a root|2Ki.19.30|n
מֶמְשַׁלְתּוֹ|his realm|2Ki.20.13|n
הַתִּיכֹנָה|middle|2Ki.20.4|o
וְגַנּוֹתִי|and I will defend|2Ki.19.34|a
הָעֶלְיוֹנָה|upper|2Ki.18.17|o
עָרְפָּם|their neck|2Ki.17.14|n
מַסֵּכָה|a molten image|2Ki.17.16|n
לְבַז|spoil|2Ki.21.14|n
מִמִּגְדַּל|from a tower of|2Ki.17.9|n
מַכְעִסִים|provoking to anger|2Ki.21.15|o
לְהַחֲרִימָם|by totally destroying them|2Ki.19.11|o
בַּשַּׂקִּים|with sackcloth|2Ki.19.2|n
וַיִּקְשְׁרוּ|and they conspired|2Ki.21.23|a
וְנָטַשְׁתִּי|and I will abandon|2Ki.21.14|a
גַּלִּים|heaps|2Ki.19.25|n
גַּגּוֹת|roofs|2Ki.19.26|n
וּפְלֵיטָה|and an escaped remnant|2Ki.19.31|n
מִשְׁעֶנֶת|the staff of|2Ki.18.21|n
שֹׁסִים|plunderers|2Ki.17.20|o
גִּדְּפוּ|they have blasphemed|2Ki.19.6|a
וַיַּנְחֵם|and he led them|2Ki.18.11|a
וַיַּקְשׁוּ|and they stiffened|2Ki.17.14|a
וַיִּמְרֹד|and he rebelled|2Ki.18.7|a
יִצְהָר|fresh oil|2Ki.18.32|n
בִּתְחִלַּת|at the beginning of|2Ki.17.25|n
הַתְּשִׁיעִית|ninth|2Ki.17.6|o
כֶּלֶא|imprisonment|2Ki.17.4|n
וּלְפָרָשִׁים|and for horsemen|2Ki.18.24|n
לְהַכְעִיסוֹ|to provoke to anger him|2Ki.17.17|o
וְקִצְרוּ|and reap|2Ki.19.29|a
יִסָּמֵךְ|he will support himself|2Ki.18.21|a
בְּמַעֲלוֹת|on the steps of|2Ki.20.11|n
בַּמַּעֲלוֹת|on the steps|2Ki.20.11|n
הֶחֱרִיבוּ|they have made desolate|2Ki.19.17|a
הֵנִיעָה|she has shaken|2Ki.19.21|a
וְאַחְרִב|so I may dry up|2Ki.19.24|o
אַיּוֹ|he where|2Ki.19.13|o
עֲגָלִים|calves|2Ki.17.16|n
מַצֵּבוֹת|sacred pillars|2Ki.17.10|n
הַבְּשָׂמִים|the spices|2Ki.20.13|n
וְתוֹכֵחָה|and rebuke|2Ki.19.3|n
פְּלֵיטַת|the escaped remnant of|2Ki.19.30|n
בִּמְסִלַּת|on the highway of|2Ki.18.17|n
יְקַדְּמֶנָּה|he will confront it|2Ki.19.32|a
מָרַדְתָּ|you have rebelled|2Ki.18.20|a
הִתְעָרֶב|make a wager|2Ki.18.23|a
פְּגָרִים|corpses|2Ki.19.35|n
חֲצִיר|the grass of|2Ki.19.26|n
בְּרֹשָׁיו|its pines|2Ki.19.23|n
הָרָצוּץ|crushed|2Ki.18.21|o
וּנְקָבָהּ|and it will pierce it|2Ki.18.21|a
לָעֲגָה|she has mocked|2Ki.19.21|a
יַשִּׁאֲךָ|he deceive you|2Ki.19.10|a
וַיִּתְאַנַּף|and he was angry|2Ki.17.18|a
בִּקְבֻרָתוֹ|in his grave|2Ki.21.26|n
הַשְּׁחִין|the boil|2Ki.20.7|n
בִּתְעָלַת|at the conduit of|2Ki.18.17|n
נִצִּים|ruined|2Ki.19.25|o
וְשַׁאֲנַנְךָ|and your arrogance|2Ki.19.28|o
אָמְנָם|truly|2Ki.19.17|o
וְגִדַּפְתָּ|and you have blasphemed|2Ki.19.22|a
חַחִי|my hook|2Ki.19.28|n
קַרְתִּי|I have dug|2Ki.19.24|a
וּנְאָצָה|and insult|2Ki.19.3|n
וִירַק|and the greenery of|2Ki.19.26|n
אֲרָרָט|Ararat|2Ki.19.37|p
תִּצַּלְנָה|they will tingle|2Ki.21.12|a
נְכֹתוֹ|his treasure|2Ki.20.13|n
וַיַּדַּח|and he enticed away|2Ki.17.21|a
וַיִּדְבַּק|and he clung|2Ki.18.6|a
וַיַּתְעֵם|and he misled them|2Ki.21.9|a
לַצֵּל|to the shadow|2Ki.20.10|n
וַיַּעַצְרֵהוּ|and he arrested him|2Ki.17.4|a
נְגִיד|the ruler of|2Ki.20.5|n
הַקֹּשְׁרִים|those had conspired|2Ki.21.24|o
זֵית|the olive tree of|2Ki.18.32|n
וּמָחִיתִי|and I will wipe clean|2Ki.21.13|a
יִמְחֶה|someone wipes clean|2Ki.21.13|a
מָחָה|he wipes clean|2Ki.21.13|a
כְּעֹרֶף|like the neck of|2Ki.17.14|n
הַמַּצֵּבֹת|the sacred pillars|2Ki.18.4|n
נְחַשׁ|the snake of|2Ki.18.4|n
לְהָנִיד|to make wander|2Ki.21.8|o
פְּסִילֵיהֶם|their idols|2Ki.17.41|n
וַיִּקְסְמוּ|and they divined|2Ki.17.17|a
וְכִתַּת|and he crushed to pieces|2Ki.18.4|a
יַשִּׁיא|he deceive|2Ki.18.29|a
קִצַּץ|he cut off|2Ki.18.16|a
קְסָמִים|divinations|2Ki.17.17|n
וַיְנַחֵשׁוּ|and they practiced divination|2Ki.17.17|a
וְעוֹנֵן|and he practiced soothsaying|2Ki.21.6|a
וְנִחֵשׁ|and he practiced divination|2Ki.21.6|a
וְיִדְּעֹנִים|and soothsayers|2Ki.21.6|n
חֲטָאָה|a sin|2Ki.17.21|n
לַהְשׁוֹת|to make desolate|2Ki.19.25|o
וּשְׁדֵפָה|and scorching|2Ki.19.26|n
וְלִמְשִׁסָּה|and plunder|2Ki.21.14|n`,
`טַבָּחִים|bodyguards|2Ki.25.8|n
נָקִי|innocent|2Ki.24.4|o
גּוֹלָה|exile|2Ki.24.15|n
וְלִקְלָלָה|and a curse|2Ki.22.19|n
בֶּדֶק|the damage of|2Ki.22.5|n
הַכֹּתֶרֶת|the capital|2Ki.25.17|n
גְּדוּדֵי|the marauding bands of|2Ki.24.2|n
שִׁקֻּץ|the detestable thing of|2Ki.23.13|n
בַּמָּצוֹר|in state of siege|2Ki.24.10|n
הַשְּׂבָכָה|the network|2Ki.25.17|n
הָאֹבוֹת|the necromancers|2Ki.23.24|n
לִשְׁכַּת|the room of|2Ki.23.11|n
הַמִּזְרָקוֹת|the bowls|2Ki.25.15|n
וַתִּבָּקַע|and it was broken into|2Ki.25.4|a
הַפֶּסַח|the Pesach|2Ki.23.23|o
הַמִּשְׁנֶה|the second rank|2Ki.23.4|n
עֲלִיַּת|the upper room of|2Ki.23.12|n
וְהַמַּסְגֵּר|and the smith|2Ki.24.16|n
מִשְׁקָל|weight|2Ki.25.16|n
וְקוֹמַת|and the height of|2Ki.25.17|n
הַכְעִיסֵנִי|to provoke to anger me|2Ki.22.17|o
וַיַּשִּׂגוּ|and they overtook|2Ki.25.5|a
מַרְכְּבוֹת|the chariots of|2Ki.23.11|n
הַנָּקִי|the innocent|2Ki.24.4|o
נָתְצוּ|they broke down|2Ki.25.10|a
נָתָץ|he tore down|2Ki.23.15|a
וְהֶחָרָשׁ|and the craftsman|2Ki.24.16|n
וַיִּמְרָד|and he rebelled|2Ki.24.1|a
וְכֹתֶרֶת|and a capital|2Ki.25.17|n
הַמַּחְתּוֹת|the fire pans|2Ki.25.15|n
וּשְׂבָכָה|and a network|2Ki.25.17|n
הַמַּצְבִּא|who mustered|2Ki.25.19|o
כִּלְאוֹ|his imprisonment|2Ki.25.29|n
וּמִדַּלַּת|and some of the poor people of|2Ki.25.12|n
הַנְּבִיאָה|the prophetess|2Ki.22.14|n
וַאֲרֻחָתוֹ|and his allowance|2Ki.25.30|n
אֲרֻחַת|an allowance of|2Ki.25.30|n
לְכֹרְמִים|to vinedressers|2Ki.25.12|n
הַמְזַמְּרוֹת|the snuffers|2Ki.25.14|n
הַכְּמָרִים|the pagan kohanim|2Ki.23.5|n
מַחְצֵב|hewing|2Ki.22.6|n
וּלְיֹגְבִים|and to ploughmen|2Ki.25.12|o
הִכְעִיסוֹ|he had provoked to anger him|2Ki.23.26|a
פֶּסַח|a Pesach|2Ki.23.21|o
כַּפֶּסַח|like the Pesach|2Ki.23.22|o
לִסְלֹחַ|to forgive|2Ki.24.4|o
וְנָתַץ|and he broke down|2Ki.23.8|a
הַסָּרִיס|the court-official|2Ki.23.11|n
וְסָרִיסָיו|and his court-officials|2Ki.24.12|n
סָרִיסָיו|his court-officials|2Ki.24.15|n
יָנַע|he disturb|2Ki.23.18|a
לֶחָרָשִׁים|to the craftsmen|2Ki.22.6|n
בַּמִּשְׁנֶה|in the second district|2Ki.22.14|n
הַסִּירֹת|the pots|2Ki.25.14|n
כְּעֶרְכּוֹ|according to his valuation|2Ki.23.35|n
הַמַּצֵּבוֹת|the sacred pillars|2Ki.23.14|n
וְרִמֹּנִים|and pomegranates|2Ki.25.17|n
הַשִּׁקֻּצִים|the detestable things|2Ki.23.24|n
הַכְּעָסִים|the provocations|2Ki.23.26|n
וְהַמְּכֹנוֹת|and the stands|2Ki.25.16|n
נָגַשׂ|he exacted|2Ki.23.35|a
הִתִּיכוּ|they have poured out|2Ki.22.9|a
זוּלַת|except|2Ki.24.14|n
אֹרְגוֹת|weaving|2Ki.23.7|o
וַיָּדֶק|and he crushed|2Ki.23.6|a
הֵדַק|he crushed|2Ki.23.15|a
דַּלַּת|the poor people of|2Ki.24.14|n
בְּשַׁדְמוֹת|in the fields of|2Ki.23.4|n`,
`שְׁמָמָה|a desolation|Isa.1.7|n
נֵס|a standard|Isa.5.26|n
שֵׁכָר|strong drink|Isa.5.11|n
קַל|swift|Isa.5.26|o
וְאָבְלוּ|and they will mourn|Isa.3.26|a
מְכוֹן|the place of|Isa.4.5|n
רִשְׁעָה|wickedness|Isa.9.17|n
אֵזוֹר|the waistband of|Isa.5.27|n
וָחֹתּוּ|and be shattered|Isa.8.9|a
וּמֵהֲדַר|and from the splendor of|Isa.2.10|n
רוּם|the pride of|Isa.2.11|n
יֵחַת|it will be shattered|Isa.7.8|a
כִּנּוֹר|harp|Isa.5.12|n
אֱלִילִים|idols|Isa.2.8|n
צַוָּאר|neck|Isa.8.8|n
אֲבִיר|mighty one of|Isa.1.24|o
חִדְלוּ|cease|Isa.1.16|a
בַּחִצִּים|with arrows|Isa.7.24|n
מַתְעִים|misleading|Isa.3.12|o
גְּאוֹנוֹ|his majesty|Isa.2.19|n
לְגָאוֹן|exaltation|Isa.4.2|n
וַיְקַו|and he waited|Isa.5.2|a
מִגְדָּל|tower|Isa.2.15|n
וּמְרִיתֶם|and you will rebel|Isa.1.20|a
וְאָעִידָה|and I will call as witness|Isa.8.2|o
וּפֹעֲלוֹ|and his work|Isa.1.31|n
אֲנַסֶּה|I will put to test|Isa.7.12|a
וְאִנָּקְמָה|and I will avenge myself|Isa.1.24|o
בְּעֶבְרַת|by the wrath of|Isa.9.18|n
וַיִּשְׁפַּל|and he has become low|Isa.2.9|a
וְשָׁפֵל|and low|Isa.2.12|o
שִׂמְלָה|a cloak|Isa.3.6|n
בֹּשֶׂם|perfume|Isa.3.24|n
נִאֲצוּ|they have spurned|Isa.1.4|a
וַיִּשַּׁח|and he has been humbled|Isa.2.9|a
וְשַׁח|and it will be humbled|Isa.2.11|a
וְנִשְׂגַּב|and he will be exalted|Isa.2.11|a
וְרָעֵב|and hungry|Isa.8.21|o
צָמָא|thirst|Isa.5.13|n
עָיֵף|a weary|Isa.5.27|o
חָשַׁךְ|it has become dark|Isa.5.30|a
וּמְשׂוֹשׂ|and rejoicing|Isa.8.6|n
בְּרַעַשׁ|with shaking|Isa.9.4|n
הִתְאַזְּרוּ|gird yourselves|Isa.8.9|a
קָשֶׁר|conspiracy|Isa.8.12|n
כָּלִיל|completely|Isa.2.18|o
לַעֲרֹץ|to terrify|Isa.2.19|o
בְּתַעַר|with a razor|Isa.7.20|n
פֶּלֶא|a wonder|Isa.9.5|n
וּבְגֹדֶל|and with the greatness of|Isa.9.8|n
יִשְׁרֹק|he will whistle|Isa.7.18|a
מִזֶּרֶם|from storm|Isa.4.6|n
יֵרַךְ|it be weak|Isa.7.4|a
וָשָׁיִת|and bush|Isa.5.6|n
וָשַׁיִת|and bush|Isa.7.24|n
מַצֶּבֶת|a stump|Isa.6.13|n
לְאִתִּים|plowshares|Isa.2.4|n
מִשְׁעַן|the support of|Isa.3.1|n
לָחַשׁ|charming|Isa.3.3|n
וְיִנְהֹם|so it may growl|Isa.5.29|o
לְמַזְמֵרוֹת|pruning knives|Isa.2.4|n
גַּבְהוּת|the haughtiness of|Isa.2.11|n
בְּאֻשִׁים|wild grapes|Isa.5.2|n
הַמִּשְׂרָה|the dominion|Isa.9.5|n
בְּאֹרְחֹתָיו|in his paths|Isa.2.3|n
אֶצְבְּעֹתָיו|his fingers|Isa.2.8|n
לִפְלֵיטַת|for the escaped remnant of|Isa.4.2|n
שָׁחַר|dawn|Isa.8.20|n
מֵחֹרֶב|from heat|Isa.4.6|n
חָנֵף|godless|Isa.9.16|o
וּכְגַנָּה|and like a garden|Isa.1.30|n
וְזָנָב|and tail|Isa.9.13|n
וְנוֹקְשׁוּ|and they will be ensnared|Isa.8.15|a
סֻבֳּלוֹ|its burden|Isa.9.3|n
כִּפָּה|palm branch|Isa.9.13|n
וְאָנוּ|and they will lament|Isa.3.26|a
תִּפָּדֶה|it will be redeemed|Isa.1.27|a
אֹרְחֹתֶיךָ|your paths|Isa.3.12|n
וַיִּטָּעֵהוּ|and he planted it|Isa.5.2|a
וְרִחַק|and he will send far away|Isa.6.12|a
וּבָרָא|and he will create|Isa.4.5|a
מְנֻדָּח|thrust out|Isa.8.22|o
תֹּאבוּ|you will be willing|Isa.1.19|a
בַּקָּצִיר|at the harvest|Isa.9.2|n
הַשָּׁוְא|emptiness|Isa.5.18|n
הַחִתֹּתָ|you will shatter|Isa.9.3|a
וְנַבְקִעֶנָּה|and let us break into it|Isa.7.6|o
וְהָאַחֲרוֹן|and the latter|Isa.8.23|o
וְתֻפָר|so it may be frustrated|Isa.8.10|o
גְּאֹנוֹ|his majesty|Isa.2.10|n
הַטַּבָּעוֹת|the signet rings|Isa.3.21|n
לְצֵל|for shade|Isa.4.6|n
קִוֵּיתִי|I did wait|Isa.5.4|a
וְקִוֵּיתִי|and I will wait eagerly|Isa.8.17|a
מְבֻלָּעִים|confused|Isa.9.15|o
מְרַצְּחִים|murderers|Isa.1.21|o
וַחֲנִיתוֹתֵיהֶם|and their spears|Isa.2.4|n
יִרְפֶּה|it sinks down|Isa.5.24|a
נָכְרִים|foreigners|Isa.2.6|o
לַמְרוֹת|to rebel toward|Isa.3.8|o
לְמַרְכְּבֹתָיו|to its chariots|Isa.2.7|n
וְנִקָּתָה|and it will be emptied|Isa.3.26|a
כַּתּוֹלָע|like crimson|Isa.1.18|n
וְיִסְּרֵנִי|and he will instruct me|Isa.8.11|a
כַּשָּׁנִים|like scarlet|Isa.1.18|n
וְחָרְבוֹת|and the ruins of|Isa.5.17|n
יְתֹמָיו|its fatherless ones|Isa.9.16|n
וְהַאֲזִינִי|and give ear|Isa.1.2|a
כֶּבֶד|heavy of|Isa.1.4|o
תְּמָאֲנוּ|you will refuse|Isa.1.20|a
וּמַעַלְלֵיהֶם|and their deeds|Isa.3.8|n
גְּבֹהִים|proud|Isa.5.15|o
וַיִּרְגְּזוּ|and they have quaked|Isa.5.25|a
וְהַשְׁקֵט|and show quietness|Isa.7.4|a
מֵאָחוֹר|from west|Isa.9.11|n
יַחְמֹלוּ|they spared|Isa.9.18|a
נָטַשְׁתָּה|you have abandoned|Isa.2.6|a
וַיָּנֻעוּ|and they shook|Isa.6.4|a
וַיָּנַע|and it shook|Isa.7.2|a
בִּמְעָרוֹת|in the caves of|Isa.2.19|n
וָנֶבֶל|and lyre|Isa.5.12|n
גָּמְלוּ|they have done|Isa.3.9|a
וּלְמוֹפְתִים|and for portents|Isa.8.18|n
וַיִּגְבַּה|and he was exalted|Isa.5.16|a
וְהִתְקַצַּף|and it will be enraged|Isa.8.21|a
חֻבָּשׁוּ|they have been bound up|Isa.1.6|a
חֲטָאֵיכֶם|your sins|Isa.1.18|n
וְאֶצְרֹף|so I may refine|Isa.1.25|o
חֹבֵשׁ|a wrapper|Isa.3.7|o
לִצְבִי|beauty|Isa.4.2|n
כִּחֵדוּ|they have hidden|Isa.3.9|a
כַּכְּפִירִים|like young lions|Isa.5.29|n
כְּסֻכָּה|like a shelter|Isa.1.8|n
וְהִטָּמֵן|and hide yourself|Isa.2.10|a
שָׁפֵל|it will become low|Isa.2.11|a
וְסֻכָּה|and a shelter|Isa.4.6|n
הֶעָבִים|the clouds|Isa.5.6|n
תִּשְׁפַּלְנָה|they will become low|Isa.5.15|a
הָעֲצוּמִים|mighty|Isa.8.7|o
שָׁטַף|it will overflow|Isa.8.8|a
הֲדָרָהּ|its splendor|Isa.5.14|n
וְשִׂמְלָה|and cloak|Isa.9.4|n
וַתִּצַּת|and it has kindled|Isa.9.17|a
אַעְלִים|I will hide|Isa.1.15|a
יַחֲלֹף|it will pass away|Isa.2.18|a
וְשַׂעַר|and the hair of|Isa.7.20|n
וְחָלַף|and it will pass on|Isa.8.8|a
נִקְשֶׁה|hard pressed|Isa.8.21|o
נַחֲלִיף|we will substitute|Isa.9.9|a
נִתַּק|it has been torn apart|Isa.5.27|a
מְסִלַּת|the highway of|Isa.7.3|n
וְיַפְלִיט|so it may carry off|Isa.5.29|o
יְעוֹפֵף|he flew|Isa.6.2|a
וַיָּעָף|and he flew|Isa.6.6|a
חֲתוֹם|seal up|Isa.8.16|a
חֲמַדְתֶּם|you have desired|Isa.1.29|a
נֹבֶלֶת|withering|Isa.1.30|o
חָצֵב|he dug out|Isa.5.2|a
הִרְחִיבָה|it will enlarge|Isa.5.14|a
נִאֵצוּ|they have spurned|Isa.5.24|a
וְהַמַּהְגִּים|and who mutter|Isa.8.19|o
לָחֳלִי|for sickness|Isa.1.5|n
לָדִין|to judge|Isa.3.13|o
וְכַעֲבוֹת|and like the rope of|Isa.5.18|n
יְסַכְסֵךְ|he provoked|Isa.9.10|a
מִקְרָא|convocation|Isa.1.13|n
וְנִגַּשׂ|and it will oppress|Isa.3.5|a
נֹגְשָׂיו|its oppressors|Isa.3.12|o
מִקְרָאֶהָ|its convocations|Isa.4.5|n
יְגַלַּח|he will shave|Isa.7.20|a
כְּבַתְּחִלָּה|as at the beginning|Isa.1.26|n
מְתַיִךְ|your men|Isa.3.25|n
וַיְסַקְּלֵהוּ|and he cleared of stones it|Isa.5.2|a
נְעָלָיו|its sandals|Isa.5.27|n
גֻּדָּעוּ|they have been cut down|Isa.9.9|a
הַחֶמְדָּה|desire|Isa.2.16|n
כַּשֶּׁלֶג|like snow|Isa.1.18|n
וְהָאֱלִילִים|and the idols|Isa.2.18|n
וְקֹסֵם|and diviner|Isa.3.2|o
מְעוֹלֵל|acting like children|Isa.3.12|o
וּלְמַחְסֶה|and for refuge|Isa.4.6|n
יָחִישָׁה|let it make haste|Isa.5.19|a
יִישָׁן|anyone will sleep|Isa.5.27|a
וַיְשַׂגֵּב|and he set on high|Isa.9.10|a
רְמֹס|to trample|Isa.1.12|o
וְחַטָּאִים|and sinners|Isa.1.28|o
הַלְאוֹת|to make weary|Isa.7.13|o
תַּלְאוּ|you will make weary|Isa.7.13|a
הַזָּקָן|the beard|Isa.7.20|n
אֲפִיקָיו|its channels|Isa.8.7|n
בְּגַאֲוָה|with pride|Isa.9.8|n
עָלֶהָ|its leafage|Isa.1.30|n
תְּדַכְּאוּ|you crush|Isa.3.15|a
וּשְׁאוֹנָהּ|and its uproar|Isa.5.14|n
מֶרְחַקֵּי|the distant places of|Isa.8.9|n
מְגוֹלָלָה|rolled|Isa.9.4|o
וְתַחְפְּרוּ|and you may be abashed|Isa.1.29|o
וְנִזְמֵי|and the rings of|Isa.3.21|n
מֵהַמְטִיר|from raining|Isa.5.6|o
תֹּף|tambourine|Isa.5.12|n
וּפִרְחָם|and their blossom|Isa.5.24|n
אַשְּׁרוּ|set right|Isa.1.17|a
כַּצֶּמֶר|like wool|Isa.1.18|n
יֶקֶב|a wine vat|Isa.5.2|n
כַּסּוּפָה|like storm-wind|Isa.5.28|n
צִמְדֵּי|the acres of|Isa.5.10|n
נִדְמֵיתִי|I am destroyed|Isa.6.5|a
תַּעֲרִיצוּ|you must regard with awe|Isa.8.12|a
כַּלָּבִיא|like lion|Isa.5.29|n
וְחִכִּיתִי|and I will wait|Isa.8.17|a
כְּאֵלָה|like an oak|Isa.1.30|n
כָּאֵלָה|like terebinth|Isa.6.13|n
יִרְעַב|it will be hungry|Isa.8.21|a
לִשְׂרֵפָה|for burning|Isa.9.4|n
וַיִּגְזֹר|and it devoured|Isa.9.19|a
וְחַבְרֵי|and the companions of|Isa.1.23|n
מֵהַגַּנּוֹת|from the gardens|Isa.1.29|n
וּמַשְׁעֵנָה|and support|Isa.3.1|n
קָצִין|a ruler|Isa.3.6|n
קְצִין|a ruler of|Isa.3.7|n
גְּדֵרוֹ|its wall|Isa.5.5|n
לְמָתוֹק|into sweet|Isa.5.20|o
וּמָתוֹק|and sweet|Isa.5.20|o
וְשָׁרַק|and he will whistle|Isa.5.26|a
מוֹרָאוֹ|its fear|Isa.8.12|n
מוֹרַאֲכֶם|your fear|Isa.8.13|n
וּלְסַעֲדָהּ|and to sustain it|Isa.9.6|o
לְבֵנִים|bricks|Isa.9.9|n
וַעֲצָרָה|and solemn assembli|Isa.1.13|n
וְעֹנְנִים|and soothsayers|Isa.2.6|o
קָדְקֹד|the scalp of|Isa.3.17|n
יֵעָדֵר|it will be hoed|Isa.5.6|a
וְגַלְגִּלָּיו|and its wheels|Isa.5.28|n
תְּעָלַת|the conduit of|Isa.7.3|n
זַנְבוֹת|the stumps of|Isa.7.4|n
לַשָּׁמִיר|the thorn|Isa.7.23|n
יֵעָדֵרוּן|they were hoed|Isa.7.25|a
וְגָזִית|and hewn|Isa.9.9|n
הַזָּנָב|the tail|Isa.9.14|n
יַאְדִּימוּ|they are red|Isa.1.18|a
יַשְׂפִּיקוּ|they clap hands|Isa.2.6|a
לְמִשְׁלַח|the pastureland of|Isa.7.25|n
שַׁעֲשׁוּעָיו|his delight|Isa.5.7|n
יַדְלִיקֵם|it inflames them|Isa.5.11|a
שְׁנוּנִים|sharpened|Isa.5.28|o
הָשַׁע|seal over|Isa.6.10|a
וּנְקִיצֶנָּה|and let us demolish it|Isa.7.6|o
קָץ|feeling dread|Isa.7.16|o
פֶּצַע|bruise|Isa.1.6|n
רֻכְּכָה|it has been softened|Isa.1.6|a
מְרִיאִים|fatlings|Isa.1.11|n
הִזַּכּוּ|cleanse yourselves|Isa.1.16|a
יַלְבִּינוּ|they will become white|Isa.1.18|a
לְסִיגִים|dross|Isa.1.22|n
סִיגָיִךְ|your dross|Isa.1.25|n
אַלּוֹנֵי|the oaks of|Isa.2.13|n
תִּטְחָנוּ|you grind|Isa.3.15|a
גָּרוֹן|of neck|Isa.3.16|n
חֲגוֹרָה|a belt|Isa.3.24|n
וְכָאַלּוֹן|and like oak|Isa.6.13|n
וְחַבּוּרָה|and welt|Isa.1.6|n
הַפְּאֵרִים|the head-dresses|Isa.3.20|n
שְׁאָגָה|roaring|Isa.5.29|n
שְׂרָפִים|seraphim|Isa.6.2|o
הַשְּׂרָפִים|the seraphim|Isa.6.6|o
הָעַלְמָה|the young woman|Isa.7.14|n
וּלְמִרְמַס|and a trampling place of|Isa.7.25|n
נֶגֶף|striking|Isa.8.14|n
בְּדִילָיִךְ|your slag|Isa.1.25|n
וּבִסְעִפֵי|and in the clefts of|Isa.2.21|n
וְהַנִּקְלֶה|and the lightly esteemed|Isa.3.5|o
גְּזֵלַת|the plunder of|Isa.3.14|n
וְשִׂפַּח|and he will make scabby|Isa.3.17|a
כָּאָבָק|like dust|Isa.5.24|n
יָנוּם|anyone will slumber|Isa.5.27|a
בְּמֶלְקַחַיִם|with tongs|Isa.6.6|n
תִּשָּׁאֶה|it will be devastated|Isa.6.11|a
בְּלִמֻּדָי|among my disciples|Isa.8.16|n
נָגַהּ|it will shine|Isa.9.1|a
מַשְׁעֵן|support|Isa.3.1|n
וְהַלְּחָשִׁים|and the amulets|Isa.3.20|n`,
`רִנָּה|a shout of joy|Isa.14.7|n
וּשְׁאָר|and the remnant of|Isa.10.19|n
שְׁאָר|the remnant of|Isa.10.20|n
קָו|strength|Isa.18.2|n
עָרִיצִים|ruthless|Isa.13.11|o
יְיֵלִיל|it is wailing|Isa.15.2|a
נִדְמָה|it was destroyed|Isa.15.1|a
וְרָבְצוּ|and they will lie down|Isa.13.21|a
צִירִים|pangs|Isa.13.8|n
מִזְעָר|a little|Isa.10.25|n
מְסִלָּה|a highway|Isa.11.16|n
לִשְׁלֹל|to plunder|Isa.10.6|o
זֵדִים|arrogant|Isa.13.11|o
וּמְבוּסָה|and trampling|Isa.18.2|n
יַעְרוֹ|his forest|Isa.10.18|n
תִּטְּעִי|you plant|Isa.17.10|a
תִּפְאַרְתָּם|their boasting|Isa.20.5|n
מַכַּת|a blow|Isa.14.6|n
יָרִיעוּ|they are shouting|Isa.15.4|a
יָבֹזּוּ|they will plunder|Isa.10.2|a
יִסַּד|he has founded|Isa.14.32|a
רָגְזָה|it is excited|Isa.14.9|a
עֻלּוֹ|its yoke|Isa.14.25|n
נִטְּשׁוּ|they were spread out|Isa.16.8|a
וְהֵנִיף|and he will brandish|Isa.11.15|a
מֵנִיף|brandishing|Isa.19.16|o
סֵתֶר|a shelter|Isa.16.4|n
הָאִי|the coast|Isa.20.6|n
וְעֶבְרָתוֹ|and its arrogance|Isa.16.6|n
לְבוּשׁ|the clothing of|Isa.14.19|n
כְּחֹמֶר|like the mud of|Isa.10.6|n
בַּבֶּכִי|in weeping|Isa.15.3|n
לִשְׁאָר|to the remnant of|Isa.11.16|n
רֹדֶה|ruled|Isa.14.6|o
כְּשֹׁד|like devastation|Isa.13.6|n
וּפָחַד|and it will be in dread|Isa.19.16|a
נֹגֵשׂ|oppressor|Isa.14.4|o
מְנֻחָתוֹ|his resting place|Isa.11.10|n
לְנֵס|for a standard of|Isa.11.10|n
יִמָּס|it will melt|Isa.13.7|a
הָאֱלִיל|the idol|Isa.10.10|n
שִׁבֳּלִים|ears of grain|Isa.17.5|n
זַעֲקַת|a cry of|Isa.15.5|n
כִּשְׁאוֹן|like the uproar of|Isa.17.12|n
פֶּרַח|bud|Isa.18.5|n
כַּר|a lamb|Isa.16.1|n
אֻמְלָל|it has withered|Isa.16.8|a
אֻמְלָלוּ|they will languish|Isa.19.8|a
יִשְׁעֶה|he will look|Isa.17.7|a
וּמוֹרָט|and smooth skinned|Isa.18.2|o
צַהֲלִי|cry aloud|Isa.10.30|a
יִתְמָהוּ|they will look in astonishment|Isa.13.8|a
הָלְמוּ|they have struck down|Isa.16.8|a
וְנָמֵר|and leopard|Isa.11.6|n
יִשָּׁאוּן|they are in an uproar|Isa.17.12|a
יִלְלָתָהּ|its wailing|Isa.15.8|n
מָסַךְ|he has mixed|Isa.19.14|a
וְיָחֵף|and barefoot|Isa.20.3|o
צַח|dazzling|Isa.18.4|o
נוֹאֲלוּ|they have become fools|Isa.19.13|a
בְּקִיאוֹ|in his vomit|Isa.19.14|n
רָזוֹן|leanness|Isa.10.16|n
בּוֹדֵד|an isolated|Isa.14.31|o
חִקְקֵי|the decrees of|Isa.10.1|n
עֹנֶג|delight|Isa.13.22|n
בָּזְאוּ|they divide|Isa.18.2|a
תַּרְתָּן|supreme commander|Isa.20.1|n
נִדְחֵי|banished of|Isa.11.12|o
וְלָבֹז|and to take as spoil|Isa.10.6|o
יִשְׁעֵךְ|your salvation|Isa.17.10|n
יִשְׁפָּלוּ|they will become low|Isa.10.33|a
יִרְבָּץ|it will lie down|Isa.11.6|a
מְעוֹפֵף|flying|Isa.14.29|o
גַּאֲוָתוֹ|its haughtiness|Isa.16.6|n
תֶּבֶן|straw|Isa.11.7|n
דֵּעָה|knowledge|Isa.11.9|n
צִפְעוֹנִי|a viper|Isa.11.8|n
יוֹכִיחַ|he will decide|Isa.11.3|a
וּשְׂעִירִים|and goats|Isa.13.21|n
יִיבַשׁ|it will be dry|Isa.19.7|a
יְחִילוּן|they will be in anguish|Isa.13.8|a
אַלְמָנוֹת|widows|Isa.10.2|n
בְּאַלְמנוֹתָיו|in its palaces|Isa.13.22|n
תִּזְרָעֶנּוּ|you sow it|Isa.17.10|a
מֻדָּח|hunted|Isa.13.14|o
יִצְעֲקוּ|they will cry out|Isa.19.20|a
וְצֹרְרֵי|and opposing of|Isa.11.13|o
יָצֹר|it will be opposed to|Isa.11.13|a
וָרֹנִּי|and cry out|Isa.12.6|a
קְצִירֵךְ|your harvest|Isa.16.9|n
יְרֻנָּן|anything will be sung|Isa.16.10|a
וְהֶחֱרִים|and he will divide|Isa.11.15|a
יָפֵר|he will frustrate|Isa.14.27|a
הִתְעוּ|they have misled|Isa.19.13|a
וְהִתְעוּ|and they have misled|Isa.19.14|a
כְּהִתָּעוֹת|as is made to stagger|Isa.19.14|o
וְהָאֱמוּנָה|and faithfulness|Isa.11.5|n
גְּאוֹנֶךָ|your pride|Isa.14.11|n
צִלֵּךְ|your shade|Isa.16.3|n
יִקְצוֹר|someone will reap|Isa.17.5|a
אֲבַלֵּעַ|I will confuse|Isa.19.3|a
וְנָגַף|and he will strike|Isa.19.22|a
כְּמַכַּת|like the defeat of|Isa.10.26|n
שֹׁבִים|taking captive|Isa.14.2|o
לְשֹׁבֵיהֶם|their captors|Isa.14.2|o
הַקּוֹמָה|height|Isa.10.33|n
וְיִרְאַת|and the fear of|Isa.11.2|n
בְּיִרְאַת|in the fear of|Isa.11.3|n
זַמְּרוּ|sing praises to|Isa.12.5|a
חָגְרוּ|they have girded on|Isa.15.3|a
חֲלֻצֵי|armed of|Isa.15.4|o
יְרֹעָע|anything will be shouted|Isa.16.10|a
תַּחֲלֹץ|you will take off|Isa.20.2|a
תּוֹלֵעָה|worm|Isa.14.11|n
הָרָס|he tore down|Isa.14.17|a
יְתוֹמִים|fatherless ones|Isa.10.2|n
כַּכִּנּוֹר|like harp|Isa.16.11|n
וְאָנָה|and where|Isa.10.3|o
וְהַגְּבֹהִים|and the tall|Isa.10.33|o
וַחֲרוֹן|and the burning of|Isa.13.9|n
אַרְגִּיז|I will make tremble|Isa.13.13|a
מַרְגִּיז|made tremble|Isa.14.16|o
אֶשְׁקֳטָה|I will remain quiet|Isa.18.4|o
תֶּחֱרָף|it will pass winter|Isa.18.6|a
וְעֻלּוֹ|and its yoke|Isa.10.27|n
יֶחֱרַב|it will become dry|Isa.19.5|a
וְחָרְבוּ|and they will become dry|Isa.19.6|a
חָרְדָה|it has trembled|Isa.10.29|a
וְנִבְהָלוּ|and they will be terrified|Isa.13.8|a
אַיָּם|they where|Isa.19.12|o
וְחָרַד|and it will tremble|Isa.19.16|a
וּבִינָה|and understanding|Isa.11.2|n
לַעֲדָרִים|for flocks|Isa.17.2|n
יְנֹפֵף|he will shake|Isa.10.32|a
גָּמוּל|a weaned|Isa.11.8|o
הָנִיפוּ|wave|Isa.13.2|a
כּוֹכְבֵי|the stars of|Isa.13.10|n
יֶחֱסוּ|they will take refuge|Isa.14.32|a
כִּמְלַקֵּט|like gathers|Isa.17.5|o
גֹּמֵל|ripening|Isa.18.5|o
וּמֵאִיֵּי|and from the islands of|Isa.11.11|n
יִמָּשֵׁכוּ|they will be prolonged|Isa.13.22|a
מָעֻזּוֹ|his refuge|Isa.17.9|n
מָעֻזֵּךְ|your refuge|Isa.17.10|n
תַּפְרִיחִי|you cause to sprout|Isa.17.11|a
וּמוֹפֵת|and a portent|Isa.20.3|n
וְעֵגֶל|and calf|Isa.11.6|n
וְעֶבְרָה|and wrath|Isa.13.9|n
בְּעֶבְרָה|in wrath|Isa.14.6|n
יֶהֱמוּ|they make a sound|Isa.16.11|a
יֶהֱמָיוּן|they roar|Isa.17.12|a
מִשָּׁרָשָׁיו|from his roots|Isa.11.1|n
כִּצְבִי|like a gazelle|Isa.13.14|n
מִשֹּׁרֶשׁ|from the root of|Isa.14.29|n
שָׁרְשֵׁךְ|your root|Isa.14.30|n
פְּקֻדָּה|punishment|Isa.10.3|n
וּכְפִיר|and young lion|Isa.11.6|n
וּפְקֻדָּתָם|and their store|Isa.15.7|n
וּמַצֵּבָה|and a pillar|Isa.19.19|n
נֹהֵג|leading|Isa.11.6|o
אַשְׁפִּיל|I will bring low|Isa.13.11|a
כְּעָב|like a cloud of|Isa.18.4|n
וְנָדְרוּ|and they will vow|Isa.19.21|a
יִנְהַג|he will lead away|Isa.20.4|a
וְלִגְזֹל|and to take away|Isa.10.2|o
יְדַמֶּה|he intended|Isa.10.7|a
יִרְבְּצוּ|they will lie down|Isa.11.7|a
וְתִרְעַשׁ|and it may shake|Isa.13.13|o
יַרְבִּצוּ|they will make lie down|Isa.13.20|a
אֶדַּמֶּה|I will make myself like|Isa.14.14|a
דִּמִּיתִי|I have intended|Isa.14.24|a
יִרְבָּצוּ|they will lie down|Isa.14.30|a
לְבֶכִי|for weeping|Isa.15.2|n
גַּגּוֹתֶיהָ|its roofs|Isa.15.3|n
תְּנוּפַת|the brandishing of|Isa.19.16|n
יִפְרֶה|it will bear fruit|Isa.11.1|a
עַתּוּדֵי|the leaders of|Isa.14.9|n
וּפְלֵיטַת|and the escaped remnant of|Isa.10.20|n
נָדְדָה|it has fled|Isa.10.31|a
וְתַנִּים|and jackals|Isa.13.22|n
חָשָׂךְ|anyone restrained|Isa.14.6|a
נוֹדֵד|fluttering|Isa.16.2|o
וָסוּף|and rush|Isa.19.6|n
וְחֻבַּל|and it will be broken|Isa.10.27|a
בְּאַדִּיר|by a mighty|Isa.10.34|o
וּפָרָה|and cow|Isa.11.7|n
וְעָפוּ|and they will fly|Isa.11.14|a
וְנִלְוָה|and he will join himself|Isa.14.1|a
וְרָדוּ|and they will rule|Isa.14.2|a
אֱוִלִים|fools|Isa.19.11|o
אֶפְחָד|I will be in dread|Isa.12.2|a
תֶּהְגּוּ|you will groan|Isa.16.7|a
יִפְחָד|he will be in dread|Isa.19.17|a
עֲלִילֹתָיו|his deeds|Isa.12.4|n
תָּחוּס|it will look with pity|Isa.13.18|a
וְסִכְסַכְתִּי|and I will provoke|Isa.19.2|a
וּפְסִילֵיהֶם|and their images|Isa.10.10|n
כְּחוֹל|like the sand of|Isa.10.22|n
בְּמִישׁוֹר|with uprightness|Isa.11.4|n
מִמַּעַיְנֵי|from the springs of|Isa.12.3|n
דִּמְעָתִי|my tear|Isa.16.9|n
לְהִשָּׁעֵן|to depend|Isa.10.20|o
וְנִשְׁעַן|and it will depend|Isa.10.20|a
גְּדוּעִים|cut down|Isa.10.33|o
לְעַנְוֵי|for humble of|Isa.11.4|o
וּנְפֻצוֹת|and scattered of|Isa.11.12|o
בַּנְּעָלִים|in sandals|Isa.11.15|n
בְּשָׂשׂוֹן|with joy|Isa.12.3|n
נִגְדַּעְתָּ|you have been cut down|Isa.14.12|a
נִתְעָב|abhorred|Isa.14.19|o
כְּפֶגֶר|like a corpse|Isa.14.19|n
גְּרוּעָה|diminished|Isa.15.2|o
וְנַעַלְךָ|and your sandal|Isa.20.2|n
כִּמְסֹס|as wastes away|Isa.10.18|o
שִׁכְמֶךָ|your shoulder|Isa.10.27|n
יִמַּס|it will melt|Isa.19.1|a
וְלֶאֱלִילֶיהָ|and to its idols|Isa.10.11|n
הָאֱלִילִים|the idols|Isa.19.3|n
וְהֶאֶזְנִיחוּ|and they will stink|Isa.19.6|a
וְנֶעְתַּר|and he will be entreated|Isa.19.22|a
לְלֶהָבָה|a flame|Isa.10.17|n
וְנִקַּף|and he will cut down|Isa.10.34|a
וּשְׁאַבְתֶּם|and you will draw|Isa.12.3|a
גַּאֲוָתִי|my pride|Isa.13.3|n
וְחַטָּאֶיהָ|and its sinners|Isa.13.9|o
וְגַאֲוַת|and the haughtiness of|Isa.13.11|n
הִקִּיפָה|it has gone around|Isa.15.8|a
רֹמֵס|trampler|Isa.16.4|o
נִלְאָה|it has wearied itself|Isa.16.12|a
לֹחֲצִים|oppressors|Isa.19.20|o
הַזְּעָקָה|the cry|Isa.15.8|n
וּשְׁאוֹן|and the uproar of|Isa.17.12|n
מְדֻכָּאִים|crushed|Isa.19.10|o
כַּאבִּיר|like a mighty|Isa.10.13|o
וְכַרְמִלּוֹ|and his orchard|Isa.10.18|n
בִּמְכוֹנִי|in my place|Isa.18.4|n
יְבַצַּע|he will finish|Isa.10.12|a
נִמְשָׁלְתָּ|you have become like|Isa.14.10|a
בַּיְקָבִים|in the wine presses|Isa.16.10|n
נִשְּׁאוּ|they have been deceived|Isa.19.13|a
וּפֹצֶה|and opening|Isa.10.14|o
אָנַפְתָּ|you were angry|Isa.12.1|a
בִּקְבוּרָה|in burial|Isa.14.20|n
אֲרַיָּוֶךְ|I water abundantly you|Isa.16.9|a
וְגָעַר|and he will rebuke|Isa.17.13|a
וּלְשׁוֹאָה|and to devastation|Isa.10.3|n
גֹּדֶל|the greatness of|Isa.10.12|n
כַּקֵּן|like nest|Isa.10.14|n
קֵן|a nest|Isa.16.2|n
קַלִּים|swift|Isa.18.2|o
וָדֹב|and bear|Isa.11.7|n
לְהָבִים|flames|Isa.13.8|n
מוּבָס|trodden down|Isa.14.19|o
אֲבוּסֶנּוּ|I will tread it down|Isa.14.25|a
שׁוֹשֵׂתִי|I have plundered|Isa.10.13|a
וּשְׁמִירוֹ|and his thorn|Isa.10.17|n
מַעְבָּרָה|pass|Isa.10.29|n
וַהֲרִיחוֹ|and he delighting|Isa.11.3|o
אוֹקִיר|I will make precious|Isa.13.12|a
יִדָּקֵר|he will be pierced through|Isa.13.15|a
אֲסִירָיו|his prisoners|Isa.14.17|n
מַעְבָּרֹת|fords|Isa.16.2|n
וּכְגַלְגַּל|and like whirling dust|Isa.17.13|n
שׁוֹסֵינוּ|plunder us|Isa.17.14|o
גְּבוּלֹת|the boundaries of|Isa.10.13|n
מִשְׁלוֹח|the stretching out of|Isa.11.14|n
בַּלָּהָה|sudden terror|Isa.17.14|n
יֵקַד|it will burn|Isa.10.16|a
וְשִׁעֲשַׁע|and he will play|Isa.11.8|a
מִפָּז|more than pure gold|Isa.13.12|n
מִכֶּתֶם|more than the gold of|Isa.13.12|n
יְרַקְּדוּ|they will leap about|Isa.13.21|a
וְאַגְמֵי|and the reed-pools of|Isa.14.23|n
יִדַּל|it will become low|Isa.17.4|a
וְנָבְקָה|and it will be disturbed|Isa.19.3|a
דָּלֲלוּ|they will be low|Isa.19.6|a
נִדַּף|it will be driven about|Isa.19.7|a
מָלוֹן|a lodging place|Isa.10.29|n
פָּצְחוּ|they have broken forth|Isa.14.7|a
וְהָחַמָּנִים|and the incense altars|Isa.17.8|n
הָעַיִט|the bird of prey|Isa.18.6|n
מִרְמָס|a trampling place|Isa.10.6|n
בְּמִשְׁמַנָּיו|on his fat ones|Isa.10.16|n
שִׁיתוֹ|his bush|Isa.10.17|n
פֻּארָה|bough|Isa.10.33|n
וּמֵרָגְזֶךָ|and from your turmoil|Isa.14.3|n
רִמָּה|maggot|Isa.14.11|n
שָׂרָף|a serpent|Isa.14.29|n
מְשַׁמּוֹת|wastes|Isa.15.6|n
וּמִשְׁמַן|and the fatness of|Isa.17.4|n
הַחֹרֶשׁ|the forest|Isa.17.9|n
בֵּיצִים|eggs|Isa.10.14|n
פָּתֶן|a cobra|Isa.11.8|n
יַגִּיהַ|it will make shine|Isa.13.10|a
יְרֻטְּשׁוּ|they will be dashed in pieces|Isa.13.16|a
יִשַּׁסּוּ|they will be plundered|Isa.13.16|a
תְּרַטַּשְׁנָה|they will dash in pieces|Isa.13.18|a
יֶרֶק|greenery|Isa.15.6|n
הֱוִי|be|Isa.16.4|a
שַׁדְמוֹת|the fields of|Isa.16.8|n
עוֹלֵלֹת|gleanings|Isa.17.6|n
בִּסְעִפֶיהָ|on its branches|Isa.17.6|n
וּכְאֵב|and pain|Isa.17.11|n
צִלְצַל|the whirring of|Isa.18.1|n
הָאִטִּים|the mutterer|Isa.19.3|n`,
`קַו|line|Isa.28.10|n
מְשׂוֹשׂ|the gaiety of|Isa.24.8|n
יוֹעִילוּ|they will confer profit|Isa.30.5|a
גֵּאוּת|the pride of|Isa.28.1|n
לָקָו|to line|Isa.28.10|n
לָצָו|to command|Isa.28.10|n
זְעֵיר|a little|Isa.28.10|n
יָרֹנּוּ|they will shout for joy|Isa.24.14|a
תִּפְאַרְתּוֹ|its splendor|Isa.28.1|n
בָּגָדוּ|they act treacherously|Isa.24.16|a
אִי|coastland|Isa.23.2|n
בָּרָד|hail|Isa.28.2|n
שָׁגוּ|they reeled|Isa.28.7|a
גַּעֲרַת|the threat of|Isa.30.17|n
שׁוֹט|a scourge|Isa.28.15|n
כְּזֶרֶם|like a storm of|Isa.28.2|n
הַחַמָּה|the sun|Isa.24.23|n
קֶצַח|black cumin|Isa.28.25|n
בַּמָּרוֹם|in the height|Isa.24.21|n
וּסְעָרָה|and a tempest|Isa.29.6|n
אַסִּיר|prisoner|Isa.24.22|n
גָּמָל|a camel|Isa.21.7|n
הַפַּחַד|the dread|Isa.24.18|n
מִשְׁתֵּה|a feast of|Isa.25.6|n
יְסָדָהּ|it allocated it|Isa.23.13|a
לוּחַ|a tablet|Isa.30.8|n
וּבְכִנֹּרוֹת|and with harps|Isa.30.32|n
תִּזְרֵם|you will throw them away|Isa.30.22|a
הַנְּבָלִים|the jars|Isa.22.24|n
אִמְרָתֵךְ|your utterance|Isa.29.4|n
וּפָרַח|and it will bud|Isa.27.6|a
וְסֵתֶר|and shelter|Isa.28.17|n
וַיֶּאְשְׁמוּ|and they have been held guilty|Isa.24.6|a
וְאוֹפַן|and a wheel of|Isa.28.27|n
אַרְמְנוֹתֶיהָ|its palaces|Isa.23.13|n
דֹּמּוּ|be silent|Isa.23.2|a
לְבֹשֶׁת|shame|Isa.30.3|n
יַחֲלֹם|he dreams|Isa.29.8|a
נָדָדוּ|they have fled|Isa.21.15|a
וְהַמַּסֵּכָה|and the woven stuff|Isa.25.7|n
הַיָּתֵד|the tent peg|Isa.22.25|n
נָבְלָה|it has withered|Isa.24.4|a
נֹבֵל|withering|Isa.28.1|o
נָסַךְ|he has poured out|Isa.29.10|a
הוֹד|the majesty of|Isa.30.30|n
לְהוֹעִיל|to confer profit|Isa.30.5|o
יִמְעָטוּ|they will be few|Isa.21.17|a
הַמְּנוּחָה|the resting place|Isa.28.12|n
וְהֵקִיץ|and he awakes|Isa.29.8|a
הֵשַׁח|he will lay low|Isa.25.12|a
כְּפֶרֶץ|like a breach|Isa.30.13|n
שֵׁמַע|a report|Isa.23.5|n
כְּשֵׁמַע|like the report of|Isa.23.5|n
הַצֹּבְאִים|which wage war|Isa.29.7|o
וְלַהַב|and a flame of|Isa.29.6|n
מַעֲבַר|the blow of|Isa.30.32|n
חִזָּיוֹן|vision|Isa.22.1|n
סַחְרָהּ|its profit|Isa.23.18|n
לְפֶתַע|to suddenness|Isa.29.5|n
מוֹרֶיךָ|your teachers|Isa.30.20|n
חָזוּת|a vision|Isa.21.2|n
שְׁמָרִים|old wine|Isa.25.6|n
הֶרֶג|slaughter|Isa.30.25|n
תְּשֻׁאוֹת|noises|Isa.22.2|n
נְכֹחוֹת|straightforwardness|Isa.26.10|o
לְמַפֵּלָה|a ruin|Isa.23.13|n
עָרְבָה|it has become evening|Isa.24.11|a
הַלְּבָנָה|the moon|Isa.24.23|n
וְכַמֹּן|and cumin|Isa.28.25|n
כַּדּוּר|a ball|Isa.22.18|n
רָזִי|leanness|Isa.24.16|n
הַלּוֹט|the covering|Isa.25.7|n
בֹּחַן|testing|Isa.28.16|n
חֶרֶשׂ|a potsherd|Isa.30.14|n
כַּבִּירִים|mighty|Isa.28.2|o
אָפֵס|he will come to an end|Isa.29.20|a
כְּנֹקֶף|like the beating of|Isa.24.13|n
יִבְלֵי|the watercourses of|Isa.30.25|n
וְלַמּוֹכִיחַ|and for the adjudicates|Isa.29.21|o
חָדַל|it has stopped|Isa.24.8|a
וְהַשּׁוֹדֵד|and the destroyer|Isa.21.2|o
וְהַפָּרָשִׁים|and the horsemen|Isa.22.7|n
פָּעַלְתָּ|you have done|Isa.26.12|a
רִחַקְתָּ|you have extended|Isa.26.15|a
רִחַק|it has made far away|Isa.29.13|a
וְהַחֲזָקָה|and mighty|Isa.27.1|o
לִזְרֹעַ|to sow|Isa.28.24|o
גָּפֶן|vine|Isa.24.7|n
יֶחֱזָיוּן|they behold|Isa.26.11|a
יֶחֱזוּ|they will behold|Isa.26.11|a
תֶּחֱזוּ|you must see|Isa.30.10|a
חֲזוּ|see|Isa.30.10|a
הַמָּרוֹם|the height|Isa.24.21|n
וְרַנְּנוּ|and shout for joy|Isa.26.19|a
קְצִירָהּ|its branch|Isa.27.11|n
אָבוּא|they were willing|Isa.28.12|a
אֲבִיתֶם|you were willing|Isa.30.15|a
תָּעָה|it has wandered|Isa.21.4|a
בְּתוּלוֹת|young women|Isa.23.4|n
פּוֹר|utterly|Isa.24.19|o
הִתְפּוֹרְרָה|it has been split through|Isa.24.19|a
מוּסָרְךָ|your chastening|Isa.26.16|n
הַבּוֹגֵד|the traitor|Isa.21.2|o
בּוֹגֵד|acting treacherously|Isa.21.2|o
וּבִלַּע|and he will swallow up|Isa.25.7|a
בִּלַּע|he will swallow up|Isa.25.8|a
קִוִּינוּךָ|we have waited for you|Isa.26.8|a
נִבְלְעוּ|they were confused|Isa.28.7|a
קָצַר|it is short|Isa.28.20|a
נְבֵלָתִי|my corpse|Isa.26.19|n
מִגְדָּלִים|towers|Isa.30.25|n
מַכָּתוֹ|his blow|Isa.30.26|n
לַדָּל|for the poor|Isa.25.4|o
יְרַחֲמֶנּוּ|he will have compassion on it|Isa.27.11|a
לְרַחֶמְכֶם|to have compassion on you|Isa.30.18|o
וְהִקְשִׁיב|and he will pay attention|Isa.21.7|a
נָגִילָה|let us be glad|Isa.25.9|o
נָכְרִיָּה|alien|Isa.28.21|o
יִרְאָתָם|their fear|Isa.29.13|n
שִׁבְרָהּ|its breaking|Isa.30.13|n
כְּשֵׁבֶר|like the breaking of|Isa.30.14|n
מֵחָלָב|from milk|Isa.28.9|n
יֶהֶרְסֶךָ|he will tear you down|Isa.22.19|a
תִּבּוֹז|it will be plundered|Isa.24.3|a
הָרִינוּ|we were pregnant|Isa.26.18|a
מְאִירוֹת|setting light to|Isa.27.11|o
מוּסָּד|founded|Isa.28.16|o
וְיִסְּרוֹ|and he instructs him|Isa.28.26|a
וַתִּתְצוּ|and you pulled down|Isa.22.10|a
תְּבוּאָתָהּ|her revenue|Isa.23.3|n
תְּבוּאַת|the produce of|Isa.30.23|n
הִרְגִּיז|he has made tremble|Isa.23.11|a
יִרְגָּז|he will rage|Isa.28.21|a
נְטוּשָׁה|drawn|Isa.21.15|o
נוֹעַ|wildly|Isa.24.20|o
תָּנוּעַ|it will stagger|Isa.24.20|a
נָעוּ|they have staggered|Isa.29.9|a
נִבְהַלְתִּי|I am terrified|Isa.21.3|a
זֹרֶה|winnowing|Isa.30.24|o
הִתְמוֹטְטָה|it has been shaken|Isa.24.19|a
בַּחֲדָרֶיךָ|in your rooms|Isa.26.20|n
בִּינוֹת|understanding|Isa.27.11|n
וְצַרְתִּי|and I will lay siege|Isa.29.3|a
וּבִינַת|and the understanding of|Isa.29.14|n
מְטַר|the rain of|Isa.30.23|n
לְבַצֵּר|to fortify|Isa.22.10|o
וּמִבְצַר|and the fortification of|Isa.25.12|n
תְּלֻקְּטוּ|you will be gathered|Isa.27.12|a
גְּמוּלֵי|weaned|Isa.28.9|o
וְלַחְסוֹת|and to seek refuge|Isa.30.2|o
לַהֲנָפָה|for shaking|Isa.30.28|n
גָּרְנִי|my threshing floor|Isa.21.10|n
מָעֻזְנֶיהָ|its strongholds|Isa.23.11|n
בְּאִיֵּי|in the islands of|Isa.24.15|n
תַּכְנִיעַ|you will subdue|Isa.25.5|a
וּמָחָה|and he will wipe away|Isa.25.8|a
בְּמָעוּזִּי|on my protection|Isa.27.5|n
יִקְרַת|the preciousness of|Isa.28.16|n
בְּמָעוֹז|in the refuge of|Isa.30.2|n
יִזְרֹק|he does sprinkle|Isa.28.25|a
לַגָּל|into heap|Isa.25.2|n
וּשְׂעֹרָה|and barley|Isa.28.25|n
חֲבֹשׁ|binds up|Isa.30.26|o
וְהִשְׁפִּיל|and he will bring low|Isa.25.11|a
הִשְׁפִּיל|he will bring low|Isa.25.12|a
יַשְׁפִּילֶנָּה|he will bring low it|Isa.26.5|a
יַשְׁפִּילָהּ|he will bring low it|Isa.26.5|a
טַלֶּךָ|your dew|Isa.26.19|n
שֹׁטְפִים|overflowing|Isa.28.2|o
יִשְׁטֹפוּ|they will overflow|Isa.28.17|a
וְשָׁפַלְתְּ|and you will become low|Isa.29.4|a
לַגַּגּוֹת|to the roofs|Isa.22.1|n
לִבְכִי|for weeping|Isa.22.12|n
וַיִּרְעֲשׁוּ|and they have shaken|Isa.24.18|a
לִכְלִמָּה|ignominy|Isa.30.3|n
תְּנוּפָה|brandishing|Isa.30.32|n
כֻּתָּנְתֶּךָ|your tunic|Isa.22.21|n
חֲלָקוֹת|flattering|Isa.30.10|o
לַחֲלֹף|to sweep on|Isa.21.1|o
חָלְפוּ|they have overstepped|Isa.24.5|a
הַתַּנִּין|the sea monster|Isa.27.1|n
תִּתְלוֹצָצוּ|you show yourself a mocker|Isa.28.22|a
לֵץ|mocker|Isa.29.20|o
מַסֵּכַת|the molten image of|Isa.30.22|n
וְתָלוּ|and they will hang|Isa.22.24|a
קִדְּמוּ|they met|Isa.21.14|a
כַּמַּלְוֶה|as the lender|Isa.24.2|o
כַּלֹּוֶה|as the borrower|Isa.24.2|o
אִוִּיתִיךָ|I have desired you|Isa.26.9|a
חָתוּם|sealed|Isa.29.11|o
חָצַבְתָּ|you have dug out|Isa.22.16|a
חֹצְבִי|digging out|Isa.22.16|o
עֶגְלָתוֹ|his cart|Isa.28.28|n
וְלִנְסֹךְ|and by pouring out|Isa.30.1|o
הִרְחִב|someone has made large|Isa.30.33|a
וְהִתְנוֹדְדָה|and it will sway|Isa.24.20|a
נִשְׁמַת|the breath of|Isa.30.33|n
וּלְזִכְרְךָ|and for your memory|Isa.26.8|n
זֵכֶר|remembrance|Isa.26.14|n
לַעֲטֶרֶת|a crown of|Isa.28.5|n
וּבַשֵּׁכָר|and with strong drink|Isa.28.7|n
בַּשֵּׁכָר|with strong drink|Isa.28.7|n
הַשֵּׁכָר|strong drink|Isa.28.7|n
וְנִגְדְּעָה|and it will be cut down|Isa.22.25|a
מְנֻפָּצוֹת|pulverized|Isa.27.9|o
וַתִּשָּׁעֲנוּ|and you have depended|Isa.30.12|a
אָתָה|it will come|Isa.21.12|a
רָבּוּ|they were many|Isa.22.9|a
סֹחֵר|trader of|Isa.23.2|o
סֹחֲרֶיה|its traders|Isa.23.8|o
שִׂמְחֵי|joyful of|Isa.24.7|o
לְקָו|a measuring-line|Isa.28.17|n
שִׁוָּה|he has leveled|Isa.28.25|a
תִּשַּׁח|it will be humbled|Isa.29.4|a
לְעֵזֶר|for help|Isa.30.5|n
וְכַנֵּס|and like standard|Isa.30.17|n
לְחָיֵי|the jaws of|Isa.30.28|n
תָּמוּשׁ|it will be removed|Isa.22.25|a
מַחְסֶה|a shelter|Isa.25.4|n
תַּאֲוַת|the desire of|Isa.26.8|n
מַחְסֵנוּ|our refuge|Isa.28.15|n
יָחִישׁ|he will make haste|Isa.28.16|a
מַחְסֵה|the refuge of|Isa.28.17|n
הָרָעֵב|the hungry|Isa.29.8|o
וַיְעַצֵּם|and he has shut|Isa.29.10|a
בַּתֹּהוּ|with emptiness|Isa.29.21|n
חֹקְקִי|cutting|Isa.22.16|o
תִּרְמְסֶנָּה|it will trample it|Isa.26.6|a
מִשִּׁבֹּלֶת|from the flowing stream of|Isa.27.12|n
תֵּרָמַסְנָה|they will be trampled|Isa.28.3|a
בֶּחָרוּץ|with threshing sledge|Isa.28.27|n
יִנְקֹפוּ|let them go around|Isa.29.1|a
שָׁכְרוּ|they have become drunk|Isa.29.9|a
סְפוֹת|to add|Isa.30.1|o
חֻקָּהּ|inscribe it|Isa.30.8|a
יֹבִלוּהָ|they have carried it|Isa.23.7|a
נַעֲוֵיתִי|I am bent over|Isa.21.3|a
וְעֹטְךָ|and about to grasp you|Isa.22.17|o
קְלוֹן|the disgrace of|Isa.22.18|n
וּמֶמְשֶׁלְתְּךָ|and your authority|Isa.22.21|n
תֻּפִּים|tambourines|Isa.24.8|n
יֻכַּת|it will be crushed|Isa.24.12|a
וְחָפְרָה|and it will be abashed|Isa.24.23|a
מִשְׂגַּב|the refuge of|Isa.25.12|n
לֶעָיֵף|to the weary|Isa.28.12|o
כְּאוֹב|like a necromancer|Isa.29.4|n
וּבְרַעַשׁ|and with earthquake|Isa.29.6|n
וְלַחֹזִים|and to the seers|Isa.30.10|n
כָּתוּת|crushed|Isa.30.14|o
כְּסוּפוֹת|like storm-winds|Isa.21.1|n
בִּעֲתָתְנִי|it has overwhelmed me|Isa.21.4|a
אֲמָרֵר|I will show bitterness|Isa.22.4|a
וּלְמִסְפֵּד|and for wailing|Isa.22.12|n
לַעְלוֹז|to exult|Isa.23.12|o
יֵמַר|it will be bitter|Isa.24.9|a
כְּחֹרֶב|like heat|Isa.25.5|n
וְנָדוֹשׁ|and it will be trampled down|Isa.25.10|a
כְּהִדּוּשׁ|as is trampled down|Isa.25.10|o
מַעְגַּל|the track of|Isa.26.7|n
יוּדַשׁ|it is threshed|Isa.28.27|a
יְדוּשֶׁנּוּ|anyone threshes it|Isa.28.28|a
שְׁעוּ|look away|Isa.22.4|a
בְּעָלוּנוּ|they have ruled us over|Isa.26.13|a
וְצִיץ|and a flower|Isa.28.1|n
יַעֲרִיצוּ|they will regard with awe|Isa.29.23|a
בְּעֹשֶׁק|in oppression|Isa.30.12|n
יֶחֱצֶה|it reaches|Isa.30.28|a
מְטַלְטֶלְךָ|about to hurl you away|Isa.22.17|o
וְהָמַם|and he sets in motion|Isa.28.28|a
דַּק|fine|Isa.29.5|o
צֹבֶיהָ|wage war against it|Isa.29.7|o
וְרֵיקָה|and empty|Isa.29.8|o
יְחַכֶּה|he is waiting|Isa.30.18|a
נֶאֶנְחוּ|they have groaned|Isa.24.7|a
כַּשִּׁכּוֹר|like drunkard|Isa.24.20|o
שִׁכֹּרֵי|drunkards of|Isa.28.1|o
שִׁכּוֹרֵי|drunkards of|Isa.28.3|o
יוּדָק|it is crushed|Isa.28.28|a
יְדֻקֶּנּוּ|he crushes it|Isa.28.28|a
וָפֶלֶא|and a wonder|Isa.29.14|n
כְּצִירֵי|like the pangs of|Isa.21.3|n
נֶשֶׁף|the twilight of|Isa.21.4|n
קְצִינַיִךְ|your rulers|Isa.22.3|n
כַּנֹּשֶׁה|as the creditor|Isa.24.2|o
אֲשַׁחֲרֶךָּ|I will seek you|Isa.26.9|a
בָּרֹאֶה|in the vision|Isa.28.7|n
וָרִיק|and vanity|Isa.30.7|n
לָרֹאִים|to the seers|Isa.30.10|n
אַנְחָתָה|its groaning|Isa.21.2|n
וּלְקָרְחָה|and for baldness|Isa.22.12|n
וַהֲדַפְתִּיךָ|and I will push you|Isa.22.19|a
הַצֶּאֱצָאִים|the descendants|Isa.22.24|n
לְאֶתְנַנָּה|to its hire|Isa.23.17|n
וְאֶתְנַנָּהּ|and its hire|Isa.23.18|n
חָנְפָה|it has been polluted|Isa.24.5|a
כְּהִתְכַּנֵּס|when wraps oneself up|Isa.28.20|o
מוֹסְרֵיכֶם|your fetters|Isa.28.22|n
וַהֲצִיקוֹתִי|and I will bring distress|Isa.29.2|a
וְהַמְּצִיקִים|and those bring distress|Isa.29.7|o
וְלַחְשֹׂף|and to scoop|Isa.30.14|o
תָּאִיצוּ|you insist|Isa.22.4|a
נֶשֶׁק|the weaponry of|Isa.22.8|n
מִמַּצָּבֶךָ|from your office|Isa.22.19|n
חָרוּ|they have diminished|Isa.24.6|a
גְּבֻלָתוֹ|its territory|Isa.28.25|n
וְשָׁמֵן|and fat|Isa.30.23|o
פְּלָגִים|streams|Isa.30.25|n
לַחֲרָדָה|trembling|Isa.21.4|n
וְאַבְנֵטְךָ|and your sash|Isa.22.21|n
בּוֹקֵק|about to lay waste|Isa.24.1|o
כַּגְּבִרְתָּהּ|as her mistress|Isa.24.2|n
תִּבּוֹק|it will be laid waste|Isa.24.3|a
צָהֲלוּ|they will cry aloud|Isa.24.14|a
יֵצֶר|an inclination|Isa.26.3|n
יָצִיץ|it will blossom|Isa.27.6|a
הַצָּמֵא|the thirsty|Isa.29.8|o
הִתְמַהְמְהוּ|delay|Isa.29.9|a
וּתְמָהוּ|and be astounded|Isa.29.9|a
הִשְׁתַּעַשְׁעוּ|blind yourselves|Isa.29.9|a
וָשֹׁעוּ|and be blind|Isa.29.9|a
וְיֵצֶר|and a pot|Isa.29.16|n
הַחֵרְשִׁים|the deaf|Isa.29.18|o
וּמֵאֹפֶל|and from gloom|Isa.29.18|n
לֶקַח|instruction|Isa.29.24|n
מִיָּקוּד|from a fireplace|Isa.30.14|n
וָזֶרֶם|and a rainstorm|Isa.30.30|n
הֶעְמִיק|someone has made deep|Isa.30.33|a
אֱמֻנִים|faithfulness|Isa.26.2|o
יַשְׁרֵשׁ|it will take root|Isa.27.6|a
וְחַמָּנִים|and incense altars|Isa.27.9|n
הֲלוּמֵי|struck down of|Isa.28.1|o
מְצֻרֹת|fortifications|Isa.29.3|n
וּכְמֹץ|and like chaff|Isa.29.5|n
וְהָעֲיָרִים|and the donkeys|Isa.30.24|n
מֵאֶתְמוּל|from yesterday|Isa.30.33|n
הַיְשָׁנָה|old|Isa.22.11|o
סְחַר|the traffic of|Isa.23.3|n
הַמַּעֲטִירָה|which bestows crowns|Isa.23.8|o
עַלִּיזִים|jubilant|Isa.24.8|o
מַסְגֵּר|a prison|Isa.24.22|n
מְזֻקָּקִים|refined|Isa.25.6|o
וָחֵל|and a rampart|Isa.26.1|n
שַׁיִת|bush|Isa.27.4|n
וּמְצֹדָתָהּ|and its stronghold|Isa.29.7|n
תַּרְדֵּמָה|deep sleep|Isa.29.10|n
בְּמַחְשָׁךְ|in a dark place|Isa.29.15|n
וְרוֹגְנִים|and murmurers|Isa.29.24|o
וְשָׂרָף|and serpent|Isa.30.6|n
וָנַחַת|and rest|Isa.30.15|n
וְהָאֲלָפִים|and the cattle|Isa.30.24|n
וְנַחַת|and the lowering of|Isa.30.30|n
גָּפְרִית|sulfur|Isa.30.33|n
מְקַרְקַר|a breaking down of|Isa.22.5|o
אַשְׁפָּה|a quiver|Isa.22.6|n
קַדְמָתָהּ|its beginning|Isa.23.7|n
לְצִיִּים|to desert-dwellers|Isa.23.13|n
כְּעוֹלֵלֹת|like gleanings|Isa.24.13|n
בָּאֻרִים|in the east|Isa.24.15|n
זְמִרֹת|songs|Isa.24.16|n
זְמִיר|the song of|Isa.25.5|n
תְּפַלֵּס|you make level|Isa.26.7|a
סְעִפֶיהָ|its branches|Isa.27.10|n
וְאַמִּץ|and a strong|Isa.28.2|o
כְּאָבָק|like dust|Isa.29.5|n
בְּרַעַם|with thunder|Isa.29.6|n
שׁוֹקֵקָה|longing|Isa.29.8|o
וְנָלוֹז|and a crooked|Isa.30.12|o
שִׁבְעָתַיִם|sevenfold|Isa.30.26|o
בֶּחָלִיל|with flute|Isa.30.29|n
בְּזַעַף|with the rage of|Isa.30.30|n`,
`הוֹי|woe to|Isa.31.1|o
חָצִיר|grass|Isa.34.13|n
מַעֲלוֹת|steps|Isa.38.8|n
נָקָם|vengeance|Isa.34.8|n
שְׁמוּעָה|a report|Isa.37.7|n
תֹּהוּ|formlessness|Isa.34.11|n
שָׁמִיר|thorn|Isa.32.13|n
מָרוֹם|height|Isa.37.23|n
מַר|bitter|Isa.33.7|o
קִרְיָה|a town|Isa.32.13|n
כָּבֵד|heavy|Isa.32.2|o
תְּאֵנִים|figs|Isa.38.21|n
תַּנִּים|jackals|Isa.34.13|n
בַּז|spoil|Isa.33.23|n
אֹרַח|a path|Isa.33.8|n
שׁוֹדֵד|destroyer|Isa.33.1|o
הֶעְמִיקוּ|they have made deep|Isa.31.6|a
תִּכְבֶּה|it will be extinguished|Isa.34.10|a
דֶּשֶׁא|vegetation|Isa.37.27|n
חֵץ|an arrow|Isa.37.33|n
קִנְאַת|the zeal of|Isa.37.32|n
רְעוּתָהּ|its companion|Isa.34.15|n
צֵל|the shadow of|Isa.38.8|n
לְעֶזְרָה|for help|Isa.31.1|n
אֻמְלְלָה|it has languished|Isa.33.9|a
פִּסֵּחַ|a lame|Isa.35.6|o
וְנִטְעוּ|and plant|Isa.37.30|a
אֱלִילֵי|the idols of|Isa.31.7|n
פְּקַח|open|Isa.37.17|a
אָנָּה|I beg you|Isa.38.3|o
מִמָּרוֹם|from a high place|Isa.32.15|n
הַקְשִׁיבוּ|pay attention|Isa.34.1|a
וְעַתּוּדִים|and goats|Isa.34.6|n
עִוְרִים|blind|Isa.35.5|o
צָמֵא|thirsty|Isa.32.6|o
קִוִּינוּ|we have waited|Isa.33.2|a
אָבַל|it has dried up|Isa.33.9|a
עֲדָרִים|flocks|Isa.32.14|n
נָוֶה|a habitation|Isa.33.20|n
חֵטְא|sin|Isa.31.7|n
לְחַבֵּל|to ruin|Isa.32.7|o
אַדִּיר|majestic|Isa.33.21|o
וְכַרְמֶל|and Carmel|Isa.33.9|p
רָעֵב|hungry|Isa.32.6|o
מֵישָׁרִים|uprightness|Isa.33.15|n
יָגֵן|he will defend|Isa.31.5|a
עַלִּיזָה|jubilant|Isa.32.13|o
חֹסֶן|the wealth of|Isa.33.6|n
זִרְעוּ|sow|Isa.37.30|a
וְחַתּוּ|and they will be dismayed|Isa.31.9|a
כּוֹבֵס|washer|Isa.36.2|o
הַמַּעֲלוֹת|the steps|Isa.38.8|n
יִרְאַת|the fear of|Isa.33.6|n
בִּינָה|understanding|Isa.33.19|n
הַבְּצֻרוֹת|fortified|Isa.36.1|o
בְּרִנָּה|with a shout of joy|Isa.35.10|n
דִּמְעָתֶךָ|your tear|Isa.38.5|n
לְמָטָּה|downwards|Isa.37.31|o
בְּנִינְוֵה|in Nineveh|Isa.37.37|p
קַשׁ|stubble|Isa.33.11|n
חָרָן|Charan|Isa.37.12|p
בָּצִיר|grape harvest|Isa.32.10|n
צִיִּים|desert-dwellers|Isa.34.14|n
חֶמֶד|delight|Isa.32.12|n
עֶדֶן|Eden|Isa.37.12|p
סְלָעִים|cliffs|Isa.33.16|n
תֶּחֱזֶינָה|they will see|Isa.33.17|a
חֲזֵה|see|Isa.33.20|a
מִגֶּפֶן|from a vine|Isa.34.4|n
הֶחֱרִימָם|he will totally destroy them|Isa.34.2|a
הֵפֵר|someone has broken|Isa.33.8|a
יִתְעוּ|they will wander about|Isa.35.8|a
בְּאִמְרֵי|with the words of|Isa.32.7|n
וְתָגֵל|and let it be glad|Isa.35.1|a
אָפֶס|nothing|Isa.34.12|n
בִּנְוֵה|in a habitation of|Isa.32.18|n
הֲדַר|the splendor of|Isa.35.2|n
נְדִיבוֹת|noble deeds|Isa.32.8|n
מִשַּׁחַת|from the pit of|Isa.38.17|n
שֹׁקֵל|weighed|Isa.33.18|o
וְנָמַסּוּ|and they will melt away|Isa.34.3|a
בְּיָפְיוֹ|in his beauty|Isa.33.17|n
מַרְחַקִּים|distances|Isa.33.17|n
יַסִּית|he should mislead|Isa.36.18|a
כַּרְמִלּוֹ|its orchard|Isa.37.24|n
קוֹץ|thornbush|Isa.32.13|n
קוֹצִים|thornbushes|Isa.33.12|n
וְנָמַקּוּ|and they will rot away|Isa.34.4|a
לַאֲגַם|a pool|Isa.35.7|n
אוּר|fire|Isa.31.9|n
הֶחָסִיל|locust|Isa.33.4|n
אָצְרוּ|they stored up|Isa.39.6|a
אֹסֶף|gathering|Isa.32.10|n
לְזֶפֶת|into pitch|Isa.34.9|n
לַיַּעַר|to forest|Isa.32.15|n
הַיָּעַר|the forest|Isa.32.19|n
וּפְדוּיֵי|and ransomed of|Isa.35.10|o
שָׁדוּד|destroyed|Isa.33.1|o
וְיוֹמָם|and by day|Isa.34.10|o
חֶרְמִי|my total destruction|Isa.34.5|n
אִמְרָתִי|my utterance|Isa.32.9|n
סִירִים|thorns|Isa.34.13|n
אַרְמְנֹתֶיהָ|its fortresses|Isa.34.13|n
יִבּוֹל|it will wither|Isa.34.4|a
יִשָּׁעֵנוּ|they depend|Isa.31.1|a
נִשְׂגָּב|exalted|Isa.33.5|o
וְהַכַּרְמֶל|and the orchard|Isa.32.15|n
עֲיֵפָה|weary|Isa.32.2|o
קָאַת|desert owl|Isa.34.11|n
קִצְרֵי|short of|Isa.37.27|o
סָפִיחַ|self-sown grain|Isa.37.30|n
דְּבֶלֶת|a cake of|Isa.38.21|n
וּמִתְגִּי|and my bridle|Isa.37.29|n
הַבִּטָּחוֹן|the trust|Isa.36.4|n
מַשְׁבֵּר|birth|Isa.37.3|n
בְּצָיוֹן|in a dry land|Isa.32.2|n
קִמּוֹשׂ|nettle|Isa.34.13|n
וְשָׂעִיר|and goat|Isa.34.14|n
וְסַלְעוֹ|and its rock|Isa.31.9|n
תּוּשַּׁד|you will be destroyed|Isa.33.1|a
צָעֲקוּ|they have cried out|Isa.33.7|a
מְרוֹמִים|high places|Isa.33.16|n
וְרַנֵּן|and shouting for joy|Isa.35.2|o
וְתָרֹן|so it may shout for joy|Isa.35.6|o
לַמָּרוֹם|to the height|Isa.38.14|n
יֵחָת|it is dismayed|Isa.31.4|a
וּבָקְעָה|and it will hatch|Isa.34.15|a
נִבְקְעוּ|they will burst forth|Isa.35.6|a
יַשִּׂיגוּ|they will overtake|Isa.35.10|a
כְּצֵל|like the shadow of|Isa.32.2|n
וּבוֹגֵד|and traitor|Isa.33.1|o
לִבְגֹּד|to deal treacherously|Isa.33.1|o
יִבְגְּדוּ|they will deal treacherously|Isa.33.1|a
אֱמוּנַת|the steadiness of|Isa.33.6|n
בְּצִלָּהּ|in its shadow|Isa.34.15|n
הַמִּגְדָּלִים|the towers|Isa.33.18|n
תִּקְשַׁבְנָה|they will pay attention|Isa.32.3|a
אַשְׁרֵיכֶם|how blessed you|Isa.32.20|n
וּבַחוּרָיו|and its young men|Isa.31.8|n
וַחֲגוֹרָה|and gird|Isa.32.11|a
לְנֵצַח|to the perpetuity of|Isa.34.10|n
נְצָחִים|perpetuities|Isa.34.10|n
וָבֶטַח|and security|Isa.32.17|n
הַאְזֵנָּה|give ear to|Isa.32.9|a
תִּרְגַּזְנָה|you will be agitated|Isa.32.10|a
רְגָזָה|be agitated|Isa.32.11|a
אַמֵּצוּ|make firm|Isa.35.3|a
כְּצִפֳּרִים|like birds|Isa.31.5|n
נֻטָּשׁ|it will be forsaken|Isa.32.14|a
תֶּחֱרָב|it will be desolate|Isa.34.10|a
חִרְדוּ|tremble|Isa.32.11|a
מְעָרוֹת|caves|Isa.32.14|n
מִתְּאֵנָה|from a fig tree|Isa.34.4|n
בְּמִבְצָרֶיהָ|on its fortifications|Isa.34.13|n
וְתִפְרַח|so it may bud|Isa.35.1|o
תִּפְרַח|it will bud|Isa.35.2|a
חֲטָאָי|my sins|Isa.38.17|n
וְהַכְּפִיר|and the young lion|Isa.31.4|n
תִּשְׁפַּל|it will become low|Isa.32.19|a
כִּלְיוֹת|the kidneys of|Isa.34.6|n
כַּיּוֹנָה|like dove|Isa.38.14|n
סֹפְדִים|mourning|Isa.32.12|o
זִמּוֹת|evil purposes|Isa.32.7|n
נָדִיב|noble|Isa.32.5|n
וְנָדִיב|and a noble|Isa.32.8|n
מְסִלּוֹת|highways|Isa.33.8|n
יִנָּתֵקוּ|they will be torn apart|Isa.33.20|a
יְשֻׂשׂוּם|they will rejoice|Isa.35.1|a
עֶזְרַת|the help of|Isa.31.2|n
עָפוֹת|flying|Isa.31.5|o
וֶאֱוִילִים|and fools|Isa.35.8|o
יְתֵדֹתָיו|its tent pegs|Isa.33.20|n
וּכְנֹבֶלֶת|and like withered fruit|Isa.34.4|o
עֲשָׁנָהּ|its smoke|Isa.34.10|n
וּבִרְכַּיִם|and knees|Isa.35.3|n
אֶהְגֶּה|I moan|Isa.38.14|a
מֵחָלְיוֹ|from his sickness|Isa.38.9|n
יַחְסִיר|he deprives|Isa.32.6|a
בַּשֹּׁחַד|on bribe|Isa.33.15|n
טַרְפּוֹ|its prey|Isa.31.4|n
וּבִמְנוּחֹת|and in resting places|Isa.32.18|n
נָפְצוּ|they scatter|Isa.33.3|a
וּפִגְרֵיהֶם|and their corpses|Isa.34.3|n
עָרְבֵנִי|stand surety for me|Isa.38.14|a
מִנֵּס|from a standard|Isa.31.9|n
מִתְּמֹךְ|from taking hold|Isa.33.15|o
רַחֲבֵי|broad of|Isa.33.21|o
בַּקָּו|by the measuring-line|Isa.34.17|n
וֶאֱלִילֵי|and the idols of|Isa.31.7|n
תִּפָּקַחְנָה|they will be opened|Isa.35.5|a
לְהָרִיק|by keeping empty|Isa.32.6|o
וּמַשְׁקֶה|and drink|Isa.32.6|n
מְחֹקְקֵנוּ|our commander|Isa.33.22|o
לְנָבָל|to a fool|Isa.32.5|o
נִלְעַג|stammering of|Isa.33.19|o
וְנָגֹלּוּ|and they will be rolled up|Isa.34.4|a
עָלֶה|leafage|Isa.34.4|n
הֶחְפִּיר|it has displayed shame|Isa.33.9|a
מִשְׂגַּבּוֹ|his refuge|Isa.33.16|n
אֵימָה|terror|Isa.33.18|n
אַבִּירִים|mighty|Isa.34.7|o
וְצִיָּה|and dry region|Isa.35.1|n
יַשִּׁא|he deceive|Isa.36.14|a
יְבַצְּעֵנִי|he cuts me off|Isa.38.12|a
שָׁעוּ|they look|Isa.31.1|a
וְתַנּוּר|and an oven|Isa.31.9|n
תִּשְׁעֶינָה|they will gaze|Isa.32.3|a
יֵעָרֶה|it will be poured out|Isa.32.15|a
מִבְטַחִים|security|Isa.32.18|n
נְנַגֵּן|we will play|Isa.38.20|a
לִצְבֹּא|to wage war|Isa.31.4|o
פִּסְחִים|lame|Isa.33.23|o
רִוְּתָה|it has drunk its fill|Isa.34.5|a
וְרִוְּתָה|and it will drink its fill|Isa.34.7|a
וּפָגְשׁוּ|and they will meet|Isa.34.14|a
כָּאֹרֵג|like weaver|Isa.38.12|o
וּנְגִנוֹתַי|and my songs|Isa.38.20|n
מִרְעֵה|a pasture of|Isa.32.14|n
חֲנֵפִים|godless|Isa.33.14|o
חֹרֶיהָ|its nobles|Isa.34.12|n
הִרְגִּיעָה|it will rest|Isa.34.14|a
וְטֶבַח|and a slaughter|Isa.34.6|n
וָחוֹחַ|and thornbush|Isa.34.13|n
וְנֹעֵר|and shaking off|Isa.33.9|o
נֹעֵר|shakes out|Isa.33.15|o
מְצָדוֹת|the strongholds of|Isa.33.16|n
צֶאֱצָאֶיהָ|its produce|Isa.34.1|n
הֻדַּשְׁנָה|it has fattened itself|Isa.34.6|a
יְדֻשָּׁן|it will be fattened|Isa.34.7|a
נֶעְדָּרָה|it will be missing|Isa.34.16|a
כָּאַיָּל|like deer|Isa.35.6|n
חָשַׁקְתָּ|you loved|Isa.38.17|a
כְּפַלְגֵי|like the streams of|Isa.32.2|n
פְּרָאִים|wild donkeys|Isa.32.14|n
שַׁאֲנָן|undisturbed|Isa.33.20|o
וְעֹרֵב|and raven|Isa.34.11|n
זָרֶם|a rainstorm|Isa.32.2|n
רְאֵמִים|wild oxen|Isa.34.7|n
חֵרְשִׁים|deaf|Isa.35.5|o
מִכְתָּב|a writing|Isa.38.9|n
דַּלּוּ|they are cast down|Isa.38.14|a
מִמָּגוֹר|from terror|Isa.31.9|n
מִדַּלָּה|from loom|Isa.38.12|n
יְשַׂבְּרוּ|they hope|Isa.38.18|a
לְגָפְרִית|into sulfur|Isa.34.9|n
גֵּוְךָ|your back|Isa.38.17|n
שׁוֹקֵק|rushing|Isa.33.4|o
רְעָדָה|trembling|Isa.33.14|n
אִלֵּם|a dumb|Isa.35.6|o
וּפְרִיץ|and a violent one of|Isa.35.9|n
לְהַשְׁאוֹת|to make desolate|Isa.37.26|o
וּשְׁדֵמָה|and a field|Isa.37.27|n`,
`בּוֹרֵא|created|Isa.40.28|o
אוֹבִישׁ|I will dry up|Isa.42.15|a
אַחֲרוֹן|last|Isa.44.6|o
נָבֵל|it withers|Isa.40.7|a
מִבַּלְעָדַי|except me|Isa.43.11|o
צִיץ|a flower|Isa.40.7|n
בְּחִירִי|my chosen one|Isa.42.1|o
יָעַר|forest|Isa.44.14|n
וּתְהִלָּתִי|and my praise|Isa.42.8|n
יִצְעַק|he will cry out|Isa.42.2|a
מֵרֵאשִׁית|from beginning|Isa.46.10|n
בָּחֳרָבוֹת|in waste places|Isa.48.21|n
לְאָחוֹר|to afterwards|Isa.41.23|n
אַחֲרִיב|I will lay waste|Isa.42.15|a
דֵּי|the sufficiency of|Isa.40.16|n
וְיִכָּלְמוּ|and they may be put to shame|Isa.41.11|o
נִכְלְמוּ|they will be put to shame|Isa.45.16|a
חָרַשׁ|a craftsman of|Isa.44.12|n
לָאִיִּים|islands|Isa.42.15|n
רִנָּתָם|their shout of joy|Isa.43.14|n
תִּצְמָח|it is springing up|Isa.43.19|a
תַּצְמִיחַ|let it cause to sprout|Isa.45.8|a
הַפֶּסֶל|the idol|Isa.40.19|n
וּפֶסֶל|and an idol|Isa.44.10|n
כָּעָב|like dark cloud|Isa.44.22|n
יַחֲלִיפוּ|they will renew|Isa.40.31|a
יָגַעְתָּ|you have grown weary|Isa.43.22|a
אֲיַשֵּׁר|I will make smooth|Isa.45.2|a
לְמִישׁוֹר|level ground|Isa.40.4|n
וְשָׁקַל|and he has weighed|Isa.40.12|a
הָאֹתִיּוֹת|the coming|Isa.41.23|o
וַיָּחָם|and he became warm|Isa.44.15|a
וָתֹהוּ|and emptiness|Isa.40.17|n
וְקֹסְמִים|and diviners|Isa.44.25|o
תִּכֵּן|he has marked off|Isa.40.12|a
תָּדוּשׁ|you will thresh|Isa.41.15|a
יִזְּלוּ|let them flow|Isa.45.8|a
יְגִיעַ|the produce of|Isa.45.14|n
בְּמֹאזְנָיִם|with scales|Isa.40.12|n
נָסֹגוּ|they will be turned back|Isa.42.17|a
טִיט|clay|Isa.41.25|n
רֹקַע|spread out|Isa.42.5|o
אֶסְבֹּל|I will carry|Isa.46.4|a
כֵּהָה|dim|Isa.42.3|o
וְאַמִּיץ|and a strong of|Isa.40.26|o
פַּטִּישׁ|a hammer|Isa.41.7|n
וּתְאַשּׁוּר|and box tree|Isa.41.19|n
וַיִּבָשׁוּ|and they have dried up|Isa.40.24|a
נִטָּעוּ|they have been planted|Isa.40.24|a
נָטַע|he plants|Isa.44.14|a
פָּעַל|he has done|Isa.41.4|a
תְּהִלָּתוֹ|his praise|Isa.42.10|n
אֶפְעַל|I act|Isa.43.13|a
וּפָעַל|and he works|Isa.44.12|a
וַיִּפְעָלֵהוּ|and he worked it|Isa.44.12|a
יִפְעַל|he makes|Isa.44.15|a
תִּרְחָק|it is far away|Isa.46.13|a
נִרְצָה|it has been accepted|Isa.40.2|a
בְּחָזָק|a strong|Isa.40.10|o
זֹרָעוּ|they have been sown|Isa.40.24|a
רָצְתָה|it is pleased with|Isa.42.1|a
בֹּרַאֲךָ|created you|Isa.43.1|o
בְּרָאתִיו|I created him|Isa.43.7|a
בְּרָאָהּ|he created it|Isa.45.18|a
נִבְרְאוּ|they have been created|Isa.48.7|a
כְּתִפְאֶרֶת|like the beauty of|Isa.44.13|n
אֶצָּק|I will pour out|Isa.44.3|a
אֶצֹּק|I will pour out|Isa.44.3|a
וְקוֹיֵ|and wait for|Isa.40.31|o
אִמְרֵיכֶם|your words|Isa.41.26|n
תִּבְגּוֹד|you will act treacherously|Isa.48.8|a
נִסְמָכוּ|they have supported themselves|Isa.48.2|a
יַקְשִׁב|he will pay attention|Isa.42.23|a
הִקְשַׁבְתָּ|you had paid attention|Isa.48.18|a
תָּגִיל|you will be glad|Isa.41.16|a
מֵאֶפֶס|from nothingness|Isa.40.17|n
וּבַחוּרִים|and young men|Isa.40.30|n
וּכְאֶפֶס|and as nothing|Isa.41.12|n
יָרִיעַ|he will raise a war-cry|Isa.42.13|a
בָּזוּז|despoiled|Isa.42.22|o
לְבֹזְזִים|to despoilers|Isa.42.24|o
יָסְדָה|it founded|Isa.48.13|a
תְּבוּנוֹת|understanding|Isa.40.14|n
לִתְבוּנָתוֹ|to his understanding|Isa.40.28|n
וְחָרְבוֹתֶיהָ|and its ruins|Isa.44.26|n
וַיָּזֻבוּ|and they flowed out|Isa.48.21|a
אִמַּצְתִּיךָ|I have strengthened you|Isa.41.10|a
יַאֲזִין|he will give ear to|Isa.42.23|a
וְיִצְדָּקוּ|so they may be justified|Isa.43.9|o
תִּצְדָּק|you may be justified|Isa.43.26|a
וַיְאַמֶּץ|and he strengthened|Isa.44.14|a
יִצְדְּקוּ|they will be justified|Isa.45.25|a
חֳרָבִי|be dried up|Isa.44.27|a
וּבְרִיחֵי|and the bars of|Isa.45.2|n
יִמּוֹט|it will be shaken|Isa.40.20|a
וּמְלֹאוֹ|and what fills it|Isa.42.10|n
לַחֵרֶם|to total destruction|Isa.43.28|n
תִּכָּלְמוּ|you will be put to shame|Isa.45.17|a
וּפָעָלְכֶם|and your work|Isa.41.24|n
וְחָרָשִׁים|and craftsmen|Isa.44.11|n
וּפָעָלְךָ|and your work|Isa.45.9|n
מֹחֶה|wiping out|Isa.43.25|o
מָחִיתִי|I have wiped out|Isa.44.22|a
תִּכְרַע|it will bow down|Isa.45.23|a
עֹנִי|affliction|Isa.48.10|n
תְּשׁוּעַת|a salvation of|Isa.45.17|n
וּתְשׁוּעָתִי|and my salvation|Isa.46.13|n
אַאֲרִיךְ|I will make long|Isa.48.9|a
כְּגַלֵּי|like the waves of|Isa.48.18|n
תִּצְמַחְנָה|they will spring up|Isa.42.9|a
עֶשְׂבָּם|their vegetation|Isa.42.15|n
הָחְבָּאוּ|they are hidden|Isa.42.22|a
וְצָמְחוּ|and they will spring up|Isa.44.4|a
עָרְפֶּךָ|your neck|Isa.48.4|n
צְרַפְתִּיךָ|I have refined you|Isa.48.10|a
בַּפָּסֶל|in idol|Isa.42.17|n
יִשְׁטְפוּךָ|they will overflow you|Isa.43.2|a
לְפִסְלוֹ|his idol|Isa.44.17|n
פִּסְלָם|their idol|Isa.45.20|n
וּפִסְלִי|and my carved image|Isa.48.5|n
תְּדַמְּיוּן|you will liken|Isa.40.18|a
תְּדַמְּיוּנִי|you will liken me|Isa.40.25|a
בַּכְּלִמָּה|in ignominy|Isa.45.16|n
תְּדַמְיוּנִי|you will liken me|Isa.46.5|a
וְנִדְמֶה|and we may be alike|Isa.46.5|o
וְיִפְרוּ|so they may bear fruit|Isa.45.8|o
שִׁטָּה|acacia tree|Isa.41.19|n
לְמַסֵּכָה|to a molten image|Isa.42.17|n
וּמְלִיצֶיךָ|and your spokesmen|Isa.43.27|o
לְמוֹצָאֵי|the springs of|Isa.41.18|n
תִּקְרֶינָה|they will happen|Isa.41.22|a
יִיגָע|he becomes weary|Isa.40.28|a
וְיִגָעוּ|so they may become weary|Isa.40.30|o
כַּנְּשָׁרִים|like eagles|Isa.40.31|n
יִיגָעוּ|they will become weary|Isa.40.31|a
יַרְדְּ|he subdues|Isa.41.2|a
עִוְרוֹת|blind|Isa.42.7|o
בִּנְתִיבוֹת|by paths|Isa.42.16|n
וְעִוֵּר|and blind|Isa.42.19|o
נְתִיבָה|a path|Isa.43.16|n
הוֹגַעְתִּיךָ|I have made weary you|Isa.43.23|a
הוֹגַעְתַּנִי|you have made weary me|Isa.43.24|a
יַשְּׁרוּ|make straight|Isa.40.3|a
תִּפְחֲדוּ|you be in dread|Isa.44.8|a
וַחֲמוּדֵיהֶם|and their desired|Isa.44.9|o
נָסָךְ|he has cast|Isa.44.10|a
יִפְחֲדוּ|let them be in dread|Isa.44.11|a
וְאָפָה|and he bakes|Isa.44.15|a
אָפִיתִי|I baked|Isa.44.19|a
בֶּרֶךְ|knee|Isa.45.23|n
יְכַבֶּנָּה|he will extinguish it|Isa.42.3|a
כָּבוּ|they were quenched|Isa.43.17|a
מַעְיָנוֹת|springs|Isa.41.18|n
לַפְּסִילִים|to images|Isa.42.8|n
וּלְתֵימָן|and to south|Isa.43.6|n
אֲגַדֵּעַ|I will cut through|Isa.45.2|a
יִשְׁקֹלוּ|they weigh out|Isa.46.6|a
וּכְשַׁחַק|and like the dust of|Isa.40.15|n
וְאֶשְׁוֶה|and I may be equal|Isa.40.25|o
וַיֶּאֱתָיוּן|and they have come|Isa.41.5|a
תְּמַכְתִּיךָ|I have supported you|Isa.41.10|a
וַיַּאת|and he has come|Isa.41.25|a
אֶתְמָךְ|I support|Isa.42.1|a
בִּלְבוֹנָה|with frankincense|Isa.43.23|n
וְאֹתִיּוֹת|and coming|Isa.44.7|o
יָחֹם|he is warm|Isa.44.16|a
חַמּוֹתִי|I am warm|Isa.44.16|a
וּשְׁחָקִים|and clouds|Isa.45.8|n
וְתַשְׁווּ|and you may make equal|Isa.46.5|o
יִשְׂכְּרוּ|they hire|Isa.46.6|a
לְבִקְעָה|a plain|Isa.40.4|n
בַּשָּׁלִשׁ|in third of a measure|Isa.40.12|n
כַּתֹּהוּ|like nothingness|Isa.40.23|n
בְּקָעוֹת|valleys|Isa.41.18|n
לִפְקֹחַ|to open|Isa.42.7|o
כְּתַבְנִית|like the form of|Isa.44.13|n
יִרְמָס|he tramples|Isa.41.25|a
רָצוּץ|crushed|Isa.42.3|o
שֵיבָה|gray hair|Isa.46.4|n
גֶּחָלָיו|its coals|Isa.44.19|n
סְגָנִים|officials|Isa.41.25|n
כָּפְרְךָ|your ransom|Isa.43.3|n
תִּכְלָאִי|you withhold|Isa.43.6|a
וּמִבַּלְעָדַי|and except me|Isa.44.6|o
בִּלְעָדָי|apart from me|Isa.45.6|o
חַרְשֵׂי|the potsherds of|Isa.45.9|n
לַעֲיֵפָה|for a weary|Isa.46.1|o
תְּאַחֵר|it will delay|Isa.46.13|a
כַּקַּשׁ|like chaff|Isa.40.24|n
הֶחֱשֵׁיתִי|I have been silent|Isa.42.14|a
אֲאַזֶּרְךָ|I will gird you|Isa.45.5|a
וְתַמְשִׁלוּנִי|and you will compare me|Isa.46.5|o
הִזִּיל|he caused to flow|Isa.48.21|a
כְּצִיץ|like the flower of|Isa.40.6|n
מֹאזְנַיִם|scales|Isa.40.15|n
תִּשְׁתָּע|you fear|Isa.41.10|a
וְנִשְׁתָּעָה|and let us fear|Isa.41.23|o
וְגָלוּתִי|and my exile|Isa.45.13|n
כַּדַּק|like fine|Isa.40.15|o
וְאֶשְׁאַף|and I may pant|Isa.42.14|o
וּמִמַּעֲרָב|and from west|Isa.43.5|n
הִרְוִיתָנִי|you have satisfied me|Isa.43.24|a
יַבָּשָׁה|dry ground|Isa.44.3|n
וּמִמַּעֲרָבָה|and from its setting place|Isa.45.6|n
וְתָדֹק|so you may crush|Isa.41.15|o
בִּישִׁמוֹן|in a desolate place|Isa.43.19|n
בִּישִׁימֹן|in a desolate place|Isa.43.20|n
וּמִצְחֲךָ|and your forehead|Isa.48.4|n
חֵקֶר|inquiry|Isa.40.28|n
טַח|it is besmeared|Isa.44.18|a
יְרַקְּעֶנּוּ|he will overlay it|Isa.40.19|a
וְצֶאֱצָאֶיהָ|and its produce|Isa.42.5|n
וְשָׁסוּי|and plundered|Isa.42.22|o
וַתְּלַהֲטֵהוּ|and it set ablaze it|Isa.42.25|a
יָקַרְתָּ|you are precious|Isa.43.4|a
צֶאֱצָאֶיךָ|your descendants|Isa.44.3|n
וְצֶאֱצָאֵי|and the descendants of|Isa.48.19|n
יִכְהֶה|he will grow dim|Isa.42.4|a
כְּלָאִים|imprisonment|Isa.42.22|n
וְקַדְמֹנִיּוֹת|and ancient|Isa.43.18|o
הוּתַל|it is deceived|Isa.44.20|a
מִסְתָּרִים|secret places|Isa.45.3|n
צָמְאוּ|they were thirsty|Isa.48.21|a
יִיעַף|he grows weary|Isa.40.28|a
וְיִעֲפוּ|and they may grow weary|Isa.40.30|o
נִדָּף|driven about|Isa.41.2|o
וַאֲגַמִּים|and pools|Isa.42.15|n
וְחֵרֵשׁ|and deaf|Isa.42.19|o
וְחֵרְשִׁים|and deaf|Isa.43.8|o
דָּעֲכוּ|they were extinguished|Isa.43.17|a
וַיִּיעָף|and he grew weary|Isa.44.12|a
עֲמוּסוֹת|carried|Isa.46.1|o
הַעֲמֻסִים|who have been carried|Isa.46.3|o
יִסְבְּלֻהוּ|they carry it|Isa.46.7|a
בְּכוּר|in a furnace of|Isa.48.10|n
שֹׁרֵשׁ|it has taken root|Isa.40.24|a
הוֹלֶם|a striker of|Isa.41.7|o
כַּמֹּץ|like chaff|Isa.41.15|n
יְתָאֲרֵהוּ|he outlines it|Isa.44.13|a
יְתָאֳרֵהוּ|he outlines it|Isa.44.13|a
וְאַלּוֹן|and an oak|Isa.44.14|n
יְשַׂכֵּל|he makes foolish|Isa.44.25|a
עַיִט|a bird of prey|Isa.46.11|n
בַּזֶּרֶת|with span|Isa.40.12|n
מִמַּסְגֵּר|from prison|Isa.42.7|n
אֶתְאַפָּק|I have restrained myself|Isa.42.14|a
מַחְשָׁךְ|dark place|Isa.42.16|n
וַהֲדוּרִים|and mountainous land|Isa.45.2|n
וּסְחַר|and the traffic of|Isa.45.14|n
בַּזִּקִּים|in fetters|Isa.45.14|n
וְגִיד|and a sinew of|Isa.48.4|n
רוֹזְנִים|rulers|Isa.40.23|o
וַהֲדַס|and myrtle tree|Isa.41.19|n
מְשִׁסָּה|plunder|Isa.42.22|n
תִּנָּשֵׁנִי|you will be forgotten by me|Isa.44.21|a
זִקְנָה|old age|Isa.46.4|n`,
`לְאֻמִּים|peoples|Isa.55.4|n
גָּבְהוּ|they are high|Isa.55.9|a
בָּרָאתִי|I created|Isa.54.16|a
רָנּוּ|shout for joy|Isa.49.13|a
רִחַמְתִּיךְ|I will have compassion on you|Isa.54.8|a
יָגַעְתִּי|I have labored|Isa.49.4|a
שִׁבְרוּ|buy grain|Isa.55.1|a
אֵתָיוּ|come|Isa.56.9|a
יָמוּשׁוּ|they will be removed|Isa.54.10|a
יָמוּשׁ|it will be removed|Isa.54.10|a
מְחִיר|price|Isa.55.1|n
עָשׁ|moth|Isa.50.9|n
הַמֵּצִיק|the oppressor|Isa.51.13|o
הַתַּרְעֵלָה|staggering|Isa.51.17|n
קֻבַּעַת|the bowl of|Isa.51.17|n
לַטֶּבַח|to the slaughter|Isa.53.7|n
פִּצְחוּ|break forth|Isa.52.9|a
לְהַנְחִיל|to give as inheritance|Isa.49.8|o
לִנְטֹעַ|to plant|Isa.51.16|o
וְרָחֲקוּ|and they will be far away|Isa.49.19|a
רַחֲקִי|be distant|Isa.54.14|a
מַחְשְׁבֹתָיו|his thoughts|Isa.55.7|n
מַחְשְׁבוֹתַי|my thoughts|Isa.55.8|n
מַחְשְׁבוֹתֵיכֶם|your thoughts|Isa.55.8|n
וּמַחְשְׁבֹתַי|and my thoughts|Isa.55.9|n
מִמַּחְשְׁבֹתֵיכֶם|more than your thoughts|Isa.55.9|n
לַזֹּרֵעַ|to the sower|Isa.55.10|o
מֵעֲמַל|from the labor of|Isa.53.11|n
יְרַנֵּנוּ|they will shout for joy|Isa.52.8|a
רַנְּנוּ|shout for joy|Isa.52.9|a
וִירִיעוֹת|and the tent curtains of|Isa.54.2|n
לְחֵץ|an arrow|Isa.49.2|n
יַשִּׂיגוּן|they will overtake|Isa.51.11|a
תָּעִינוּ|we have gone astray|Isa.53.6|a
מְבַלְּעָיִךְ|swallowed you up|Isa.49.19|o
וּבְצֵל|and with the shadow of|Isa.51.16|n
תִּפְרֹצִי|you will spread out|Isa.54.3|a
מֵרַחֵם|from having compassion on|Isa.49.15|o
נְעוּרִים|youth|Isa.54.6|n
הִפְגִּיעַ|he has caused to touch|Isa.53.6|a
לִסְלוֹחַ|to forgive|Isa.55.7|o
וְגִילִי|and be glad|Isa.49.13|a
מָרִיתִי|I have been rebellious|Isa.50.5|a
וְהַשֶּׁבֶר|and the destruction|Isa.51.19|n
וּבְרַחֲמִים|and in compassion|Isa.54.7|n
לִבְזֹה|to despise|Isa.49.7|o
וּתְקַשְּׁרִים|and you will tie on them|Isa.49.18|o
בְּאֶפֶס|for nothing|Isa.52.4|n
וְחָלָב|and milk|Isa.55.1|n
מְהָרְסַיִךְ|tear you down|Isa.49.17|o
וְלִיסֹד|and to found|Isa.51.16|o
וִיסַדְתִּיךְ|and I will refound you|Isa.54.11|a
חָרְבֹתַיִךְ|your waste places|Isa.49.19|n
חָרְבֹתֶיהָ|its waste places|Isa.51.3|n
צַוָּארֵךְ|your neck|Isa.52.2|n
יַבְדִּילַנִי|he will separate me|Isa.56.3|a
מַצְדִּיקִי|justifies me|Isa.50.8|o
יְיַחֵלוּן|they will hope|Isa.51.5|a
יַצְדִּיק|he will justify|Isa.53.11|a
פֹּשְׁעִים|transgressors|Isa.53.12|o
וְלַפֹּשְׁעִים|and for the transgressors|Isa.53.12|o
הַמַּחֲרֶבֶת|who dried up|Isa.51.10|o
וְחֵפֶץ|and the pleasure of|Isa.53.10|n
נִכְלָמְתִּי|I have been humiliated|Isa.50.7|a
תִּכָּלְמִי|you be ashamed|Isa.54.4|a
תְּמוּטֶנָה|they will shake|Isa.54.10|a
תָּמוּט|it will shake|Isa.54.10|a
עֲשָׁקוֹ|it oppressed it|Isa.52.4|a
צֹפַיִךְ|your watchmen|Isa.52.8|o
צֹפָיו|its watchmen|Isa.56.10|o
לְאוּמִּים|peoples|Isa.55.4|n
כַּכַּלָּה|like bride|Isa.49.18|n
יַרְשִׁיעֵנִי|he will condemn as guilty me|Isa.50.9|a
וְגָבַהּ|and he will be exalted|Isa.52.13|a
יַאֲרִיךְ|he will prolong|Isa.53.10|a
הַאֲרִיכִי|make long|Isa.54.2|a
מִקְּצֹף|from being angry|Isa.54.9|o
תַּרְשִׁיעִי|you will condemn as guilty|Isa.54.17|a
הֶחְבִּיאָנִי|he hid me|Isa.49.2|a
מֵינִיקֹתַיִךְ|your suckling-nurses|Isa.49.23|n
וְכַשֹּׁרֶשׁ|and like root|Isa.53.2|n
וְהִצְמִיחָהּ|and it has made sprout it|Isa.55.10|a
כְּלָבִים|dogs|Isa.56.10|n
וְהַכְּלָבִים|and the dogs|Isa.56.11|n
יְנַהֲגֵם|he will guide them|Isa.49.10|a
מִכְּלִמּוֹת|from insults|Isa.50.6|n
יְהֵילִילוּ|they wail|Isa.52.5|a
הָדָר|splendor|Isa.53.2|n
מַרְבִּיץ|about to set|Isa.54.11|o
תַּנִּין|sea monster|Isa.51.9|n
נִמְנָה|he was numbered|Isa.53.12|a
תַּחְשֹׂכִי|you refrain|Isa.54.2|a
וּמְסִלֹּתַי|and my highways|Isa.49.11|n
הַנִּלְוָה|who has joined himself|Isa.56.3|a
הַנִּלְוִים|who join themselves|Isa.56.6|o
חֻצַּבְתֶּם|you were dug|Isa.51.1|a
כֶּעָשָׁן|like smoke|Isa.51.6|n
הַמַּחְצֶבֶת|who cut in pieces|Isa.51.9|o
וַתְּפַחֵד|and you have been in dread|Isa.51.13|a
הַשֹּׁד|the devastation|Isa.51.19|n
מִנֹּאָץ|reviled|Isa.52.5|o
וְנֶחְמְדֵהוּ|and we will desire him|Isa.53.2|o
הַרְחִיבִי|enlarge|Isa.54.2|a
וִיתֵדֹתַיִךְ|and your tent pegs|Isa.54.2|n
יַזֶּה|he will startle|Isa.52.15|a
חֹלִי|sickness|Isa.53.3|n
חֳלָיֵנוּ|our sicknesses|Isa.53.4|n
עַזֵּי|mighty of|Isa.56.11|o
יֶחְסַר|he will lack|Isa.51.14|a
לִמְתָעֵב|to abhors|Isa.49.7|o
וְיִשָּׁעֵן|and let him depend|Isa.50.10|o
בְּרֶגַע|for a moment|Isa.54.7|n
תִּשְׁקְלוּ|you do weigh out|Isa.55.2|a
נִסִּי|my standard|Isa.49.22|n
וּלְחָיַי|and my cheeks|Isa.50.6|n
לְתֹהוּ|to nothingness|Isa.49.4|n
יְשׂוֹחֵחַ|he will consider|Isa.53.8|a
וְהַשֶּׁלֶג|and the snow|Isa.55.10|n
חַקֹּתִיךְ|I have inscribed you|Isa.49.16|a
יִשְׁכָּרוּן|they will become drunk|Isa.49.26|a
בָּרוּר|polished|Isa.49.2|o
הִבָּרוּ|purify yourselves|Isa.52.11|a
מְדֻכָּא|crushed|Isa.53.5|o
דַּכְּאוֹ|to crush him|Isa.53.10|o
תּוּבָלוּן|you will be led|Isa.55.12|a
תִּבְאַשׁ|it will stink|Isa.50.2|a
תַּחְפִּירִי|you will display shame|Isa.54.4|a
וַעֲצוּבַת|and grieved of|Isa.54.6|o
כְּעֵדֶן|like Eden|Isa.51.3|p
וְכַצֶּמֶר|and like wool|Isa.51.8|n
מַכְאֹבוֹת|pains|Isa.53.3|n
וּמַכְאֹבֵינוּ|and our pains|Isa.53.4|n
וִיגִיעֲכֶם|and your toil|Isa.55.2|n
בְּגַעֲרָתִי|by my rebuke|Isa.50.2|n
יִבְלוּ|they will wear out|Isa.50.9|a
תִּבְלֶה|it will wear out|Isa.51.6|a
וְתֹאֲרוֹ|and his form|Isa.52.14|n
גֹּזְזֶיהָ|its shearers|Isa.53.7|o
הֶעֱרָה|he poured out|Isa.53.12|a
מֵעֹשֶׁק|from oppression|Isa.54.14|n
בַּדֶּשֶׁן|in fatness|Isa.55.2|n
אֶתְפָּאָר|I will get glory for myself|Isa.49.3|a
וּפְעֻלָּתִי|and my recompense|Isa.49.4|n
כָּעֲדִי|like ornament|Isa.49.18|n
נְסוּגֹתִי|I have turned back|Isa.50.5|a
וּמִגְּעָר|and from rebuking|Isa.54.9|o
הִרְוָה|it has given water to|Isa.55.10|a
יִרְעָבוּ|they will be hungry|Isa.49.10|a
אַרְגִּיעַ|I will make suddenly|Isa.51.4|a
נִגְזַר|he was cut off|Isa.53.8|a
לְרִיק|to emptiness|Isa.49.4|n
מִנּוֹשַׁי|of my creditors|Isa.50.1|o
הִתְנַעֲרִי|shake yourself free|Isa.52.2|a
מוֹסְרֵי|the fetters of|Isa.52.2|n
בַּסַּפִּירִים|with sapphires|Isa.54.11|n
וּמִמְּחִתָּה|and from terror|Isa.54.14|n
יִצְמָאוּ|they will be thirsty|Isa.49.10|a
יְנַהֲלֵם|he will lead them|Isa.49.10|a
תֵּצְרִי|you will be cramped|Isa.49.19|a
וְתִתְעַנַּג|so it may take delight|Isa.55.2|o
סְבָלָם|he carried them|Isa.53.4|a
נֶאֱלָמָה|it is dumb|Isa.53.7|a
יִסְבֹּל|he will bear|Isa.53.11|a
וְצַהֲלִי|and cry aloud|Isa.54.1|a
מֵיתָרַיִךְ|your tent cords|Isa.54.2|n
וּפִצְחוּ|and break forth|Isa.49.13|a
מַלְקוֹחַ|booty|Isa.49.24|n
וּמַלְקוֹחַ|and the booty of|Isa.49.25|n
פִּצְחִי|break forth|Isa.54.1|a
יִפְצְחוּ|they will break forth|Isa.55.12|a
שְׁכוּלָה|bereaved|Isa.49.21|o
גֵּוִי|my back|Isa.50.6|n
זִיקוֹת|firebrands|Isa.50.11|n
וּבְזִיקוֹת|and with firebrands|Isa.50.11|n
מָצִית|you have drained|Isa.51.17|a
גֵּוֵךְ|your back|Isa.51.23|n
יִקְפְּצוּ|they will shut|Isa.52.15|a
וּבַחֲבֻרָתוֹ|and by his wound|Isa.53.5|n
סֹעֲרָה|it is storm tossed|Isa.54.11|a
בְּאַשְׁפָּתוֹ|in his quiver|Isa.49.2|n
יְלַחֵכוּ|they will lick up|Isa.49.23|a
לִמּוּדִים|disciples|Isa.50.4|n
כַּלִּמּוּדִים|like disciples|Isa.50.4|n
בְּאוּר|by the light of|Isa.50.11|n
נֻקַּרְתֶּם|you were dug out|Isa.51.1|a
לִמּוּדֵי|the taught of|Isa.54.13|n
הֲדַס|a myrtle tree|Isa.55.13|n
אִלְּמִים|dumb|Isa.56.10|o
לָנוּם|to slumber|Isa.56.10|o
שָׂבְעָה|satiety|Isa.56.11|n`,
`רָצוֹן|favor|Isa.61.2|n
קִנְאָה|zeal|Isa.59.17|n
תְּהִלָּה|praise|Isa.60.18|n
נְקַוֶּה|we wait eagerly|Isa.59.9|a
מוֹטָה|yoke-bar|Isa.58.6|n
בְּרוֹשׁ|cypress|Isa.60.13|n
בֶּאֱמוּנָה|in truth|Isa.59.4|n
וְגִילוּ|and be glad|Isa.65.18|a
חָרְבוֹת|the ruins of|Isa.58.12|n
יִרְגָּזוּ|they will quake|Isa.64.1|a
יֶחֱרָבוּ|they will become desolate|Isa.60.12|a
חֶפְצְךָ|your pleasure|Isa.58.13|n
לִנְוֵה|a pasture of|Isa.65.10|n
צַד|a hip|Isa.60.4|n
וְכַיּוֹנִים|and like doves|Isa.59.11|n
מְעִיל|a robe of|Isa.61.10|n
שִׂישׂוּ|rejoice|Isa.65.18|a
תָּצוּמוּ|you fast|Isa.58.4|a
לָרָעֵב|for the hungry|Isa.58.7|o
בַּבִּקְעָה|in the valley|Isa.63.14|n
לְנֹגַהּ|to the brightness of|Isa.60.3|n
יִזְרַח|he will dawn|Isa.60.2|a
וַיַּעַט|and he wrapped himself|Isa.59.17|a
לְהִתְפָּאֵר|to glorify myself|Isa.60.21|o
פְּעֻלָּתָם|their recompense|Isa.61.8|n
סֹלּוּ|build up|Isa.62.10|a
וְצֶאֱצָאֵיהֶם|and their descendants|Isa.61.9|n
אָדֹם|redness|Isa.63.2|o
נָזֹלּוּ|they shook|Isa.63.19|a
פְּאֵר|a turban|Isa.61.3|n
הַחֲזִיר|the pig|Isa.65.4|n
וְחָרֵד|and a trembling|Isa.66.2|o
דֳּמִי|rest|Isa.62.6|n
גְּמֻלוֹת|deeds|Isa.59.18|n
פּוּרָה|winepress|Isa.63.3|n
וְשַׂק|and sackcloth|Isa.58.5|n
יְקַוּוּ|they will wait|Isa.60.9|a
יֶשַׁע|salvation|Isa.61.10|n
מֵעֶיךָ|your inward parts|Isa.63.15|n
שְׂכָרוֹ|his reward|Isa.62.11|n
לוּא|if|Isa.63.19|o
וּפְעֻלָּתוֹ|and his recompense|Isa.62.11|n
תִּדְהָר|elm|Isa.60.13|n
יִטְּעוּ|they will plant|Isa.65.22|a
רָחַק|it is far|Isa.59.9|a
רָחֲקָה|it is far|Isa.59.11|a
וּתְהִלֹּת|and the praises of|Isa.60.6|n
וּתְהִלָּה|and praise|Isa.61.11|n
תְּהִלֹּת|the praises of|Isa.63.7|n
מַחְשְׁבוֹתֵיהֶם|their thoughts|Isa.59.7|n
וּבִרְצוֹנִי|and in my favor|Isa.60.10|n
וּמַחְשְׁבֹתֵיהֶם|and their thoughts|Isa.66.18|n
תִּצְעֲקוּ|you will cry out|Isa.65.14|a
בְּעוֹלָה|with injustice|Isa.61.8|n
הַמַּכְעִיסִים|who provoke to anger|Isa.65.3|o
יִבָּקַע|it will break forth|Isa.58.8|a
בִּקֵּעוּ|they have hatched|Isa.59.5|a
תִּבָּקַע|it is hatched|Isa.59.5|a
תִּפְאַרְתִּי|my splendor|Isa.60.7|n
לְתִפְאַרְתֵּךְ|your splendor|Isa.60.19|n
בּוֹקֵעַ|split open|Isa.63.12|o
תִּפְאָרֶת|splendor|Isa.63.14|n
וְתִפְאַרְתֶּךָ|and your splendor|Isa.63.15|n
וְתִפְאַרְתֵּנוּ|and our splendor|Isa.64.10|n
וּמַדֹּתִי|and I will measure|Isa.65.7|a
תַּשִּׂיגֵנוּ|it reaches us|Isa.59.9|a
תַּתְעֵנוּ|you do make us wander|Isa.63.17|a
קָצְרָה|it is short|Isa.59.1|a
לִגְאוֹן|an exaltation of|Isa.60.15|n
יַכִּירוּם|they will recognize them|Isa.61.9|a
יַכִּירָנוּ|he acknowledges us|Isa.63.16|a
סְמָכָתְהוּ|it sustained him|Isa.59.16|a
סוֹמֵךְ|a sustainer|Isa.63.5|o
סְמָכָתְנִי|it sustained me|Isa.63.5|a
וְעָצַרְתִּי|and I do restrain|Isa.66.9|a
מַפְגִּיעַ|interposed|Isa.59.16|o
פָּגַעְתָּ|you meet|Isa.64.4|a
תָּגֵל|it may be glad|Isa.61.10|a
כְּרַחֲמָיו|according to his compassion|Isa.63.7|n
מָרוּ|they rebelled|Isa.63.10|a
וְרַחֲמֶיךָ|and your compassion|Isa.63.15|n
מִיִּרְאָתֶךָ|from fear of you|Isa.63.17|n
וּמִשֵּׁבֶר|and from the brokenness of|Isa.65.14|n
וְגַלְתִּי|and I will be glad|Isa.65.19|a
יַחֲלִיץ|he will strengthen|Isa.58.11|a
חֲלֵב|the milk of|Isa.60.16|n
מַרְכְּבֹתָיו|his chariots|Isa.66.15|n
בָּרְחוֹב|in the open place|Isa.59.14|n
אוֹרִי|shine|Isa.60.1|a
קִנְאָתְךָ|your zeal|Isa.63.15|n
תּוֹלַעְתָּם|their worm|Isa.66.24|n
מַבְדִּלִים|separating|Isa.59.2|o
אֶשְׁקוֹט|I will remain quiet|Isa.62.1|a
הֶאֱזִינוּ|they have given ear|Isa.64.3|a
חֵרְפוּנִי|they taunted me|Isa.65.7|a
הַפֹּשְׁעִים|who rebelled|Isa.66.24|o
דְּגָנֵךְ|your grain|Isa.62.8|n
וְנָחֲךָ|and he will lead you|Isa.58.11|a
חֲפָצֶיךָ|your pleasures|Isa.58.13|n
תִּירוֹשֵׁךְ|your new wine|Isa.62.8|n
וּמִדֵּי|and as often as|Isa.66.23|n
גְּמָלָנוּ|he has dealt out to us|Isa.63.7|a
גְּמָלָם|he has dealt out to them|Isa.63.7|a
בַּתְּהֹמוֹת|in the deeps|Isa.63.13|n
תִּכְרָעוּ|you will bow down|Isa.65.12|a
תִּפְרַחְנָה|they will sprout|Isa.66.14|a
נֶהֱמֶה|we growl|Isa.59.11|a
וְכַכַּלָּה|and like bride|Isa.61.10|n
קָצַפְתָּ|you were angry|Isa.64.4|a
תִּקְצֹף|you be angry|Isa.64.8|a
וְיָנַקְתְּ|and you will suck|Isa.60.16|a
תִּינָקִי|you will suck|Isa.60.16|a
לַחֲבֹשׁ|to bind up|Isa.61.1|o
בִּלְבוּשׁוֹ|in his clothing|Isa.63.1|n
לִלְבוּשֶׁךָ|to your clothing|Isa.63.2|n
תִּינְקוּ|you may suck|Isa.66.11|a
וִינַקְתֶּם|and you will suck|Isa.66.12|a
פְּקֻדָּתֵךְ|your overseer|Isa.60.17|n
מִטּוּב|from the goodness of|Isa.65.14|n
אֶצְבַּע|a finger|Isa.58.9|n
וְאֶצְבְּעוֹתֵיכֶם|and your fingers|Isa.59.3|n
וָאֳנִיּוֹת|and the ships of|Isa.60.9|n
נְהוּגִים|led|Isa.60.11|o
נִהַגְתָּ|you led|Isa.63.14|a
וְנָחָשׁ|and a snake|Isa.65.25|n
בָּשְׁתְּכֶם|your shame|Isa.61.7|n
וּכְלִמָּה|and ignominy|Isa.61.7|n
תְּיֵלִילוּ|you will wail|Isa.65.14|a
לִשְׁבוּעָה|to a curse|Isa.65.15|n
בְּקִצְפִּי|in my wrath|Isa.60.10|n
תַּחְשֹׂךְ|you refrain|Isa.58.1|a
תִּתְעַלָּם|you will hide yourself|Isa.58.7|a
כַּמְעִיל|like robe|Isa.59.17|n
וּמָנִיתִי|and I will appoint|Isa.65.12|a
תְּנַתֵּקוּ|you will tear apart|Isa.58.6|a
וּכְמוֹצָא|and like a spring of|Isa.58.11|n
בִּמְסִלּוֹתָם|on their highways|Isa.59.7|n
אָשִׂישׂ|I will rejoice|Isa.61.10|a
וְשָׂשׂ|and it will exult|Isa.66.14|a
צֹמְכֶם|your fasting|Isa.58.3|n
נְתִיבוֹתֵיהֶם|their paths|Isa.59.8|n
תְּעוּפֶינָה|they fly|Isa.60.8|a
יָגַעַתְּ|you have labored|Isa.62.8|a
יִיגְעוּ|they will labor|Isa.65.23|a
תֶּהְגֶּה|it mutters|Isa.59.3|a
נֶהְגֶּה|we moan|Isa.59.11|a
וְרָחַב|and it will be enlarged|Isa.60.5|a
מְנַאֲצָיִךְ|despised you|Isa.60.14|o
וַנָּבֶל|and we have withered|Isa.64.5|a
כַּשַּׁחַר|like the dawn|Isa.58.8|n
כַּצָּהֳרָיִם|like the noon|Isa.58.10|n
יְבַשֵּׂרוּ|they will bear news|Isa.60.6|a
אֶבְלֵךְ|your mourning|Isa.60.20|n
וְיֵז|and it spattered|Isa.63.3|a
פְּלֵיטִים|survivors|Isa.66.19|n
תִּנְגֹּשׂוּ|you drive hard|Isa.58.3|a
וְנֹגְשַׂיִךְ|and your taskmasters|Isa.60.17|o
וְהַצָּעִיר|and the little|Isa.60.22|o
יְכַהֵן|he acts like a kohen|Isa.61.10|a
וָאֵפֶר|and ash|Isa.58.5|n
וְכַחֵשׁ|and we have denied|Isa.59.13|o
סַקְּלוּ|clear|Isa.62.10|a
מְנוּחָתִי|my rest|Isa.66.1|n
בְּפִגְרֵי|on the corpses of|Isa.66.24|n
צַמְנוּ|we have fasted|Isa.58.3|a
תְּשַׁוַּע|you will cry for help|Isa.58.9|a
שְׁחוֹחַ|by bowing down|Isa.60.14|o
לְבֹנָה|frankincense|Isa.66.3|n
וְרַבּוּ|and they will be many|Isa.66.16|a
כֶּחָתָן|like bridegroom|Isa.61.10|n
רְצוּצִים|crushed|Isa.58.6|o
וּלְנֹגַהּ|and for brightness|Isa.60.19|n
כַּנֹּגַהּ|like brightness|Isa.62.1|n
יִקֳּבֶנּוּ|it will designate it|Isa.62.2|a
וְאֶרְמְסֵם|and I trampled them|Isa.63.3|o
וַאֲשַׁכְּרֵם|and I made them drunk|Isa.63.6|o
וְזָרַח|and it will rise|Isa.58.10|a
זָרָח|it has dawned|Isa.60.1|a
כֶּעָלֶה|like leafage|Isa.64.5|n
וְעִצְּבוּ|and they grieved|Isa.63.10|a
וַתְּמוּגֵנוּ|and you have melted us|Isa.64.6|a
יְכַזְּבוּ|they will fail|Isa.58.11|a
בְּמַעְגְּלוֹתָם|on their tracks|Isa.59.8|n
מִשְׁתּוֹלֵל|plundered|Isa.59.15|o
אֶחֱשֶׁה|I will be silent|Isa.62.1|a
יֶחֱשׁוּ|they will be silent|Isa.62.6|a
זוּלָתְךָ|besides you|Isa.64.3|n
תֶּחֱשֶׁה|you will be silent|Isa.64.11|a
אֶחֱשֶׂה|I will be silent|Isa.65.6|a
יְבַלּוּ|they will use to full|Isa.65.22|a
וְגַעֲרָתוֹ|and his rebuke|Isa.66.15|n
וּבַפְּרָדִים|and on mules|Isa.66.20|n
יֶאֱרֹגוּ|they weave|Isa.59.5|a
מִמַּעֲרָב|from setting place|Isa.59.19|n
אֲפָאֵר|I will beautify|Isa.60.7|a
פֵּאֲרָךְ|he has glorified you|Isa.60.9|a
לְפָאֵר|to beautify|Isa.60.13|o
לִמְחַכֵּה|for waits|Isa.64.3|o
כַּדֶּשֶׁא|like grass|Isa.66.14|n
כְּלַפִּיד|like a torch|Isa.62.1|n
לִשְׂרֵפַת|a burning of|Isa.64.10|n
מַחֲמַדֵּינוּ|our pleasant things|Isa.64.10|n
בְּחִירַי|my chosen ones|Isa.65.9|o
תִּרְעָבוּ|you will be hungry|Isa.65.13|a
לִבְחִירַי|to my chosen ones|Isa.65.15|o
בְּחִירָי|my chosen ones|Isa.65.22|o
כַּנֶּשֶׁף|like the twilight|Isa.59.10|n
כַּדֻּבִּים|like bears|Isa.59.11|n
וְאָבוּס|and I may tread down|Isa.63.6|o
בּוֹסְסוּ|they have trodden down|Isa.63.18|a
בַּגַּנּוֹת|in gardens|Isa.65.3|n
הַלְּבֵנִים|the bricks|Isa.65.3|n
לָרִיק|to emptiness|Isa.65.23|n
וְזָעַם|and he will be indignant|Isa.66.14|a
בְּלַהֲבֵי|with the flames of|Isa.66.15|n
הַגַּנּוֹת|the gardens|Isa.66.17|n
נְגֹאֲלוּ|they are defiled|Isa.59.3|a
נֶעְדֶּרֶת|lacking|Isa.59.15|o
אֶגְאָלְתִּי|I have defiled|Isa.63.3|a
וְהַשֶּׁקֶץ|and the detestable thing|Isa.66.17|n
וַאֲפֵלָתְךָ|and your gloom|Isa.58.10|n
תִּתְעַנַּג|you will take delight|Isa.58.14|a
בָּאֲפֵלוֹת|in gloom|Isa.59.9|n
וְחִדְּשׁוּ|and they will renew|Isa.61.4|a
תַּעְדֶּה|she adorns herself|Isa.61.10|a
תִּצְמָאוּ|you will be thirsty|Isa.65.13|a
וְהִתְעַנַּגְתֶּם|and you will take delight|Isa.66.11|a
וְהֻסַּג|and it has been driven back|Isa.59.14|a
כַּשִּׁרְיָן|like body armor|Isa.59.17|n
אֲרֻבֹּתֵיהֶם|their openings|Isa.60.8|n
בָּאֶשְׁכּוֹל|in the cluster of grapes|Isa.65.8|n
תְּשָׁעֳשָׁעוּ|you will be fondled|Isa.66.12|a
בְּגָרוֹן|with a throat|Isa.58.1|n
אֲבֵלִים|mourners|Isa.61.2|o
לַאֲבֵלֵי|to mourners of|Isa.61.3|o
חֲמוּץ|red of|Isa.63.1|o
מַלְבּוּשַׁי|my clothes|Isa.63.3|n
וְתָפֵק|and you will offer|Isa.58.10|a
אִכָּרֵיכֶם|your farmers|Isa.61.5|n
הָדוּר|adorned|Isa.63.1|o
תִּתְאַפַּק|you will restrain yourself|Isa.64.11|a
חֲזִיר|a pig|Isa.66.3|n
יָסֻפוּ|they will come to an end|Isa.66.17|a
וַאֲרֻכָתְךָ|and your healing|Isa.58.8|n
בֵּיצֵי|the eggs of|Isa.59.5|n
מִבֵּיצֵיהֶם|any of their eggs|Isa.59.5|n
וְנָהַרְתְּ|and you will be radiant|Isa.60.5|a
מַטָּעַי|my planting|Isa.60.21|n
מַטַּע|the planting of|Isa.61.3|n
יְשַׁקֵּרוּ|they will deal falsely|Isa.63.8|a
מִכְּאֵב|from the pain of|Isa.65.14|n
הֲדֹם|the footstool of|Isa.66.1|n
וְהָעַכְבָּר|and the mouse|Isa.66.17|n`,
`דַּלִּים|poor|Jer.5.4|o
מִיַּרְכְּתֵי|from the remotest parts of|Jer.6.22|n
וְשֶׁבֶר|and destruction|Jer.4.6|n
שָׂק|sackcloth|Jer.6.26|n
וָשֹׁד|and havoc|Jer.6.7|n
מַחְשְׁבוֹת|the thoughts of|Jer.4.14|n
סִיר|a pot|Jer.1.13|n
יֶהֱמֶה|it roars|Jer.6.23|a
עֹשֶׁק|oppression|Jer.6.6|n
תַּמְרוּרִים|bitterness|Jer.6.26|n
רֶגַע|a moment|Jer.4.20|n
עַשְׁתֵּי|one|Jer.1.3|o
בָּגְדוּ|they have dealt treacherously|Jer.5.11|a
תִּתְנַקֵּם|it will avenge itself|Jer.5.9|a
נִלְאֵיתִי|I am weary|Jer.6.11|a
רָכִיל|slander|Jer.6.28|n
בַּפּוּךְ|with eye-paint|Jer.4.30|n
שֻׁדְּדָה|it has been devastated|Jer.4.20|a
לְהַקְשִׁיב|to pay attention|Jer.6.10|o
הַמִּבְצָר|fortification|Jer.4.5|n
בָּצַע|unjust gain|Jer.6.13|n
מֶרְחָק|distance|Jer.6.20|n
שֻׁדָּדְנוּ|we are devastated|Jer.4.13|a
הִקְשִׁיבוּ|they have paid attention|Jer.6.19|a
נִתְּצוּ|they had been pulled down|Jer.4.26|a
אוֹחִילָה|I am waiting|Jer.4.19|o
תֶּאֱבַל|it will mourn|Jer.4.28|a
תְּרוּעַת|the shout of|Jer.4.19|n
וְהָמוּ|and they roar|Jer.5.22|a
וְהֵילִילוּ|and wail|Jer.4.8|a
וּבָחַנְתָּ|and you will test|Jer.6.27|a
נִתְּקוּ|they had torn off|Jer.5.5|a
נִתָּקוּ|they have been separated|Jer.6.29|a
חֳלִי|sickness|Jer.6.7|n
חוֹל|sand|Jer.5.22|n
כִּחֲשׁוּ|they have denied|Jer.5.12|a
עוֹלֵל|thoroughly|Jer.6.9|o
מַקֵּל|a branch of|Jer.1.11|n
הַמֶּרְחָק|distance|Jer.4.16|n
מִסְפַּד|the wailing of|Jer.6.26|n
מַשְׂאֵת|a signal|Jer.6.1|n
תַּעְדִּי|you ornament yourself|Jer.4.30|a
וְכִידוֹן|and javelin|Jer.6.23|n
לְרָצוֹן|for acceptance|Jer.6.20|n
כַּגֶּפֶן|like vine|Jer.6.9|n
אֱמוּנָה|faithfulness|Jer.5.1|n
לֶאֱמוּנָה|to faithfulness|Jer.5.3|n
וּמַכָּה|and wound|Jer.6.7|n
מַרְכְּבוֹתָיו|his chariots|Jer.4.13|n
אֱוִיל|a fool|Jer.4.22|o
בָּאֵפֶר|in ash|Jer.6.26|n
עוֹלָל|child|Jer.6.11|n
וְכַסּוּפָה|and like the storm-wind|Jer.4.13|n
יָחִיד|an only|Jer.6.26|o
וַיִּתְגָּעֲשׁוּ|and they shook back and forth|Jer.5.22|a
וּמַלְקוֹשׁ|and spring rain|Jer.5.24|n
נִירוּ|plow|Jer.4.3|a
חָלוּ|they writhed|Jer.5.3|a
מִסֶּלַע|more than rock|Jer.5.3|n
תָּחִילוּ|you do tremble|Jer.5.22|a
שֻׁדְּדוּ|they have been devastated|Jer.4.20|a
פָּרָשׁ|a horseman|Jer.4.29|n
יְשָׁדְדֵם|it will devastate them|Jer.5.6|a
הַשֹּׁדֵד|the destroyer|Jer.6.26|o
תִּזְרְעוּ|you sow|Jer.4.3|a
גַּפְנְךָ|your vine|Jer.5.17|n
יְרִיעֹתָי|my tent curtains|Jer.4.20|n
קְצִירְךָ|your harvest|Jer.5.17|n
אֲחִתְּךָ|I should make dismayed you|Jer.1.17|a
כַּבְּסִי|wash|Jer.4.14|a
וְאֶסְלַח|so I may forgive|Jer.5.1|o
נַקְשִׁיב|we will pay attention|Jer.6.17|a
רָפוּ|they hung limp|Jer.6.24|a
מָרָתָה|it has been rebellious against|Jer.4.17|a
חִגְרִי|gird yourself|Jer.6.26|a
וְלַהֲרוֹס|and to tear down|Jer.1.10|o
בִּרְחוֹבוֹתֶיהָ|in its open places|Jer.5.1|n
הִוָּסְרִי|let yourself be instructed|Jer.6.8|a
וּמַעֲלָלַיִךְ|and your deeds|Jer.4.18|n
לִזְרוֹת|to winnow|Jer.4.11|o
וּתְאֵנָתֶךָ|and your fig tree|Jer.5.17|n
וְעֶדְרֵיהֶם|and their flocks|Jer.6.3|n
בַּיִר|a well|Jer.6.7|n
הָכִיל|to hold in|Jer.6.11|o
הַכְלִים|to exhibit shame|Jer.6.15|o
כְּבוֹצֵר|like a grape gatherer|Jer.6.9|o
צֹפִים|watchmen|Jer.6.17|o
צָרַף|someone has refined|Jer.6.29|a
בֶּעָבִים|in the thickets|Jer.4.29|n
סִפְדוּ|mourn|Jer.4.8|a
רֹעֲשִׁים|quaking|Jer.4.24|o
דָּמִיתִי|I resemble|Jer.6.2|a
מָנְעוּ|they have withheld|Jer.5.25|a
שִׁקּוּצֶיךָ|your detestable things|Jer.4.1|n
יִרְדּוּ|they are ruling|Jer.5.31|a
לִנְתִבוֹת|of the paths of|Jer.6.16|n
יִטָּרֵף|he will be torn in pieces|Jer.5.6|a
תָּנוּד|you will waver|Jer.4.1|a
דָּנוּ|they have pleaded|Jer.5.28|a
סוֹד|the gathering of|Jer.6.11|n
לְבוֹנָה|frankincense|Jer.6.20|n
יְעוֹלְלוּ|they will glean|Jer.6.9|a
לְהָבַר|to cleanse|Jer.4.11|o
וְקָדְרוּ|and they will be dark|Jer.4.28|a
וַיַּעֲשִׁירוּ|and they have gained riches|Jer.5.27|a
תֶּאְזֹר|you will gird|Jer.1.17|a
הִשֵּׁאתָ|you have deceived|Jer.4.10|a
בּוֹצֵעַ|gaining|Jer.6.13|o
יָשׁוּר|he watches|Jer.5.26|a
מִכְשֹׁלִים|stumbling blocks|Jer.6.21|n
זַמֹּתִי|I have resolved|Jer.4.28|a
שׁוֹטְטוּ|rove about|Jer.5.1|a
נָפוּחַ|blown upon|Jer.1.13|o
וְרֹמֵה|and a shooter of|Jer.4.29|o
מְשׁוּבוֹתֵיהֶם|their apostasies|Jer.5.6|n
תִּצֶּינָה|they will fall in ruins|Jer.4.7|a
הַנָּוָה|the beautiful|Jer.6.2|o
נָחַר|it puffs|Jer.6.29|a
יִצְהָלוּ|they neigh|Jer.5.8|a
עֹפָרֶת|lead|Jer.6.29|n
תִּתְיַפִּי|you beautify yourself|Jer.4.30|a
יִתְגֹּדָדוּ|they cut themselves|Jer.5.7|a
תֵּקַע|it should be alienated|Jer.6.8|a
עָרְבוּ|they are pleasing|Jer.6.20|a
סְכָלִים|fools|Jer.4.22|o
סָכָל|fool|Jer.5.21|o
נָמֵר|a leopard|Jer.5.6|n
אַשְׁפָּתוֹ|its quiver|Jer.5.16|n
כְּהָקִיר|as keeps cool|Jer.6.7|o
הֵקֵרָה|it has kept cool|Jer.6.7|a`,
`מָתַי|when|Jer.12.4|o
מַעַלְלֵיכֶם|your deeds|Jer.7.5|n
קֶשֶׁר|a conspiracy|Jer.11.9|n
יָתוֹם|fatherless|Jer.7.6|n
הָאֵזוֹר|the loincloth|Jer.13.2|n
יְפֵה|beautiful of|Jer.11.16|o
פִּשְׁתִּים|linen|Jer.13.1|n
דָּלִיּוֹתָיו|its branches|Jer.11.16|n
דִּמְעָה|tear|Jer.8.23|n
בְּכִי|weeping|Jer.9.9|n
נֵבֶל|wineskin|Jer.13.12|n
אֶחְמוֹל|I will show pity|Jer.13.14|a
זַיִת|an olive tree|Jer.11.16|n
עֲטֶרֶת|the crown of|Jer.13.18|n
תֹּאַר|form|Jer.11.16|n
וְאַלְמָנָה|and widow|Jer.7.6|n
בַּחוּרִים|young men|Jer.9.20|n
מְעוֹן|a habitation of|Jer.9.10|n
נִבְלַת|the corpse of|Jer.7.33|n
נָדְדוּ|they have fled|Jer.9.9|a
עֲנָבִים|grapes|Jer.8.13|n
יָגוֹן|sorrow|Jer.8.18|n
הֵפֵרוּ|they have broken|Jer.11.10|a
כְּלָיוֹת|kidneys|Jer.11.20|n
חֶלְקַת|the portion of|Jer.12.10|n
עָשִׁיר|a rich|Jer.9.22|o
אַבִּירָיו|his mighty|Jer.8.16|o
כְּקַשׁ|like chaff|Jer.13.24|n
שְׁרִרוּת|the stubbornness of|Jer.9.13|n
לִידִידִי|to my beloved|Jer.11.15|o
תֵּחָתּוּ|you be dismayed|Jer.10.2|a
וְהַאֲזִינוּ|and give ear|Jer.13.15|a
יִדְבַּק|it clings|Jer.13.11|a
שְׁמַיָּא|the heavens|Jer.10.11|n
מְלַקְּטִים|gathering|Jer.7.18|o
תַּעֲשֹׁקוּ|you must oppress|Jer.7.6|a
עֶבְרָתוֹ|his fury|Jer.7.29|n
לְגַלִּים|into heaps of stones|Jer.9.10|n
רָעֲשָׁה|it has shaken|Jer.8.16|a
לַבֹּשֶׁת|to the shameful thing|Jer.11.13|n
נִצְּתָה|it has become desolate|Jer.9.11|a
וְנִפַּצְתִּים|and I will smash them|Jer.13.14|a
מְקוֹר|a fountain of|Jer.8.23|n
מְלוֹן|a lodging place of|Jer.9.1|n
מִיַּעַר|from a forest|Jer.10.3|n
בַּיָּעַר|in the forest|Jer.12.8|n
הַסָּלַע|the rock|Jer.13.4|n
שֹׁדְדִים|destroyers|Jer.12.12|o
וְלִתְהִלָּה|and praise|Jer.13.11|n
תִּפְאַרְתֵּךְ|your beauty|Jer.13.20|n
הַבַּחוּרִים|the young men|Jer.11.22|n
וּבִתְבוּנָתוֹ|and by his understanding|Jer.10.12|n
וְאַרְגָּמָן|and purple|Jer.10.9|n
לַמָּטָר|for the rain|Jer.10.13|n
מִפָּסֶל|from idol|Jer.10.14|n
הַשְּׁבוּעָה|the oath|Jer.11.5|n
וּבְחַנְתִּים|and I will test them|Jer.9.6|a
הֵתָיוּ|bring|Jer.12.9|a
בְּרָקִים|lightning|Jer.10.13|n
וְנָתַשְׁתִּי|and I will pluck up|Jer.12.17|a
קְלוֹנֵךְ|your shame|Jer.13.26|n
שַׁוְעַת|the cry for help of|Jer.8.19|n
בָּצֵק|dough|Jer.7.18|n
דַּוָּי|faint|Jer.8.18|o
כַּוָּנִים|cakes|Jer.7.18|n
תַּעְתֻּעִים|mockery|Jer.10.15|n
יִיבָשׁ|it will be dried up|Jer.12.4|a
הִנְחַלְתִּי|I gave as an inheritance|Jer.12.14|a
כִּדְנָה|like this|Jer.10.11|o
הַנּוֹטֵעַ|who planted|Jer.11.17|o
נְטַעְתָּם|you have planted them|Jer.12.2|a
שֻׁדָּד|it has been devastated|Jer.10.20|a
שְׁמֵמָה|desolate|Jer.12.11|o
זָרְעוּ|they have sown|Jer.12.13|a
בַּגֶּפֶן|on the vine|Jer.8.13|n
הִכְעִסוּנִי|they have provoked to anger me|Jer.8.19|a
וַהֲצֵרוֹתִי|and I will cause distress|Jer.10.18|a
יְרִיעוֹתָי|my tent curtains|Jer.10.20|n
הִדְבַּקְתִּי|I have made cling|Jer.13.11|a
וּלְתִפְאָרֶת|and honor|Jer.13.11|n
תִּפְאַרְתְּכֶם|your splendor|Jer.13.18|n
הָאֱמוּנָה|faithfulness|Jer.7.28|n
קַוֵּה|we waited eagerly|Jer.8.15|a
הַקֹּצֵר|the reaper|Jer.9.21|o
קָצָרוּ|they have reaped|Jer.12.13|a
יִתְנַגְּפוּ|they will stumble|Jer.13.16|a
וְקִוִּיתֶם|and you will wait|Jer.13.16|a
מַכָּתִי|my wound|Jer.10.19|n
נִשְׁבָּה|it has been taken captive|Jer.13.17|a
תִּפְגַּע|you entreat|Jer.7.16|a
הִקְשַׁבְתִּי|I have paid attention|Jer.8.6|a
שִׁבְרִי|my fracture|Jer.10.19|n
הַעִדֹתִי|I warned|Jer.11.7|a
מֵרְחֹבוֹת|from open places|Jer.9.20|n
יַסְּרֵנִי|correct me|Jer.10.24|a
מִתְּבוּאֹתֵיכֶם|from your produce|Jer.12.13|n
נָטַשְׁתִּי|I have abandoned|Jer.12.7|a
בַּתְּאֵנָה|on the fig tree|Jer.8.13|n
בְּמִרְמָה|on deceit|Jer.9.5|n
וְהִכָּלֵם|and to be ashamed|Jer.8.12|o
יָכִלוּ|they will endure|Jer.10.10|a
עֵדֶר|the flock of|Jer.13.17|n
הָעֵדֶר|the flock|Jer.13.20|n
בְּעָשְׁרוֹ|in his rich|Jer.9.22|n
תִּגְבָּהוּ|you be haughty|Jer.13.15|a
צוֹרְפָם|about to refine them|Jer.9.6|o
לְבוּשָׁם|their clothing|Jer.10.9|n
וְעֵשֶׂב|and the vegetation of|Jer.12.4|n
בְּאַרְמְנוֹתֵינוּ|in our fortresses|Jer.9.20|n
נְחָשִׁים|snakes|Jer.8.17|n
בְּחַלּוֹנֵינוּ|in our windows|Jer.9.20|n
מִכִּלְיוֹתֵיהֶם|from their kidneys|Jer.12.2|n
וְטָמְנֵהוּ|and hide it|Jer.13.4|a
וָאֶטְמְנֵהוּ|and I hid it|Jer.13.5|a
לְטָמְנוֹ|to hide it|Jer.13.6|o
טְמַנְתִּיו|I had hidden it|Jer.13.7|a
הַשְׁפִּילוּ|make low|Jer.13.18|a
וְנִדְּמָה|so we may perish|Jer.8.14|o
הֲדִמָּנוּ|he has silenced us|Jer.8.14|a
תִּרְעַשׁ|it shakes|Jer.10.10|a
נִצְּתוּ|they are left desolate|Jer.9.9|a
מִקִּצְפּוֹ|from his wrath|Jer.10.10|n
הִצִּית|he has kindled|Jer.11.16|a
חֶלְקָתִי|my portion|Jer.12.10|n
זִמַּת|the wickedness of|Jer.13.27|n
עֲבַדוּ|they made|Jer.10.11|a
שִׁקּוּצָיִךְ|your detestable things|Jer.13.27|n
הַתִּקֵם|drag them away|Jer.12.3|a
נִזְרֵךְ|your hair|Jer.7.29|n
גָּבְרוּ|they are strong|Jer.9.2|a
בִּפְסִלֵיהֶם|by their idols|Jer.8.19|n
יוֹעִלוּ|they have profited|Jer.12.13|a
תַּמְעִטֵנִי|you should diminish me|Jer.10.24|a
וָאֶחְפֹּר|and I dug|Jer.13.7|a
נִתֶּכֶת|about to be poured out|Jer.7.20|o
מֵאַרְעָא|from the earth|Jer.10.11|n
חֶמְדָּתִי|my desire|Jer.12.10|n
נֹתְשָׁם|about to pluck them up|Jer.12.14|o
נָתְשִׁי|I have plucked up|Jer.12.15|o
שְׁכֵנַי|my neighbors|Jer.12.14|n
נִלְאוּ|they are weary|Jer.9.4|a
הַמְזִמָּתָה|plan|Jer.11.15|n
סָפְתָה|it has dwindled away|Jer.12.4|a
וַיַּלְאוּךָ|and they have made weary you|Jer.12.5|a
וְהֶעָלֶה|and the leafage|Jer.8.13|n
לְצַלְמָוֶת|into deep darkness|Jer.13.16|n
קָדַרְתִּי|I am in mourning|Jer.8.21|a
וְרַעַשׁ|and a din|Jer.10.22|n
יַחְשִׁךְ|he will bring darkness|Jer.13.16|a
בֹּצֵעַ|gaining|Jer.8.10|o
מַרְפֵּה|healing|Jer.8.15|n
וְנִשְּׁכוּ|and they will bite|Jer.8.17|a
תַּעֲלֹזִי|you will rejoice|Jer.11.15|a
גָּזִּי|cut off|Jer.7.29|a
לַעֲרָפֶל|into thick darkness|Jer.13.16|n
וְתֹר|and a turtle dove|Jer.8.7|n
צַעֲדוֹ|his step|Jer.10.23|n
כָּאֵזוֹר|like the loincloth|Jer.13.10|n
עֲקֵבָיִךְ|your heels|Jer.13.22|n
מְשֻׁבָה|apostasy|Jer.8.5|n
רַגְלִים|foot soldiers|Jer.12.5|o
בֹּסְסוּ|they have trodden down|Jer.12.10|a
וְקֹצִים|and thorns|Jer.12.13|n
נָשֶׁף|twilight|Jer.13.16|n
עֲצֶרֶת|an assembly of|Jer.9.1|n
מְרֻקָּע|beaten|Jer.10.9|o
מִדַּיִךְ|your measure|Jer.13.25|n
יְהָתֵלּוּ|they deceive|Jer.9.4|a
וְעַפְעַפֵּינוּ|and our eyelids|Jer.9.17|n
בִּשְׁרִירוּת|in the stubbornness of|Jer.11.8|n
בְּמִסְתָּרִים|in secret places|Jer.13.17|n
מֵיתָרַי|my tent cords|Jer.10.20|n
מִכּוּר|from the furnace of|Jer.11.4|n
לַמְקוֹנְנוֹת|the wailing|Jer.9.16|o
יְיַפֵּהוּ|he beautifies it|Jer.10.4|a
יִצְעָדוּ|they walk|Jer.10.5|a
שֹׁרָשׁוּ|they have taken root|Jer.12.2|a
הַעַיִט|that bird of prey|Jer.12.9|n
נֶחְמְסוּ|they have suffered violence|Jer.13.22|a
מְנָת|the portion of|Jer.13.25|n
בְּמֹעֵצוֹת|in counsels|Jer.7.24|n
אֲסִיפֵם|I will make an end of them|Jer.8.13|a
וָנֶהִי|and wailing|Jer.9.9|n
קוֹלֵעַ|about to hurl forth|Jer.10.18|o
פָּרִצִים|robbers|Jer.7.11|n
וּשְׁטָחוּם|and they will spread them out|Jer.8.2|a
בַּתַּרְמִית|on deceitfulness|Jer.8.5|n
חֲסִידָה|a stork|Jer.8.7|n
אֲרֻכַת|the healing of|Jer.8.22|n
אֹרְחִים|travelers|Jer.9.1|o
וְלַגְּבִירָה|and to the queen-mother|Jer.13.18|n`,
`שָׂשׂוֹן|joy|Jer.16.9|n
אַרְמְנוֹת|the fortresses of|Jer.17.27|n
חָתָן|a bridegroom|Jer.16.9|n
זְעָקָה|a cry of distress|Jer.18.22|n
בְּצוּרָה|fortified|Jer.15.20|o
רַבּוּ|they are many|Jer.14.7|a
הַסְּלָעִים|the rocks|Jer.16.16|n
עָמָל|trouble|Jer.20.18|n
וּבַדֶּבֶר|and by pestilence|Jer.14.12|n
נִבְלָתָם|their corpse|Jer.16.4|n
יִסְפְּדוּ|they will mourn|Jer.16.6|a
בַּצָּהֳרָיִם|at noon|Jer.15.8|n
הַהֲרֵגָה|slaughter|Jer.19.6|n
וּמַעַלְלֵיכֶם|and your deeds|Jer.18.11|n
לְזַעֲוָה|into a terror|Jer.15.4|n
כַּתַּנִּים|like jackals|Jer.14.6|n
פָּקִיד|an officer|Jer.20.1|n
וְיִשְׁרֹק|and he may hiss|Jer.19.8|o
וְקֶסֶם|and divination|Jer.14.14|n
מַחֲשָׁבוֹת|plans|Jer.18.18|n
וְלִנְתוֹץ|and to pull down|Jer.18.7|o
נְתִיבוֹת|paths|Jer.18.15|n
זַעַם|indignation|Jer.15.17|n
בָּדָד|alone|Jer.15.17|n
רָצָם|he has accepted them|Jer.14.10|a
מַחֲשָׁבָה|a plan|Jer.18.11|n
מֵאֲנָה|it has refused|Jer.15.18|a
יָקָר|precious|Jer.15.19|o
וּתְרוּעָה|and a shout of alarm|Jer.20.16|n
מִשְׁנֵה|the double of|Jer.16.18|n
מוֹצָא|the utterance of|Jer.17.16|n
יָשַׁר|it was pleasing|Jer.18.4|a
יִנָּתְשׁוּ|they are plucked up|Jer.18.14|a
מַרְפֵּא|healing|Jer.14.19|n
כָּרוּ|they have dug|Jer.18.20|a
חָפוּ|they have covered|Jer.14.4|a
שׁוּחָה|a pit|Jer.18.20|n
מְמוֹתֵי|the deaths of|Jer.16.4|n
תְּהִלָּתִי|my praise|Jer.17.14|n
אַלְמְנֹתָיו|its widows|Jer.15.8|n
בַּשֶּׁבִי|in captivity|Jer.20.6|n
נֶצַח|perpetuity|Jer.15.18|n
הַגְּבֹהוֹת|high|Jer.17.2|o
שָׁרָשָׁיו|its roots|Jer.17.8|n
יְפֻתֶּה|he will be deceived|Jer.20.10|a
נִקְמָתְךָ|your vengeance|Jer.20.12|n
צָהֳרָיִם|noon|Jer.20.16|n
עָלֵהוּ|its leafage|Jer.17.8|n
חֹם|heat|Jer.17.8|n
וּמְנוּסִי|and my place of escape|Jer.16.19|n
בְּעָתָה|terror|Jer.14.19|n
וּפְדִתִיךָ|and I will ransom you|Jer.15.21|a
וְלִנְטֹעַ|and to plant|Jer.18.9|o
רֹצָם|accepting them|Jer.14.12|o
וְאַלְמָנוֹת|and widows|Jer.18.21|n
הִדִּיחָם|he had banished them|Jer.16.15|a
אֵחַתָּה|I be dismayed|Jer.17.18|o
תָּפֵר|you break|Jer.14.21|a
וּנְקַוֶּה|so we may wait eagerly|Jer.14.22|o
וּמַכָּתִי|and my wound|Jer.15.18|n
בְּנִבְלַת|with the corpse of|Jer.16.18|n
מַכֹּתֶהָ|its wounds|Jer.19.8|n
עָצֻר|shut up|Jer.20.9|o
הִפְגַּעְתִּי|I will cause to plead|Jer.15.11|a
נַקְשִׁיבָה|we pay attention|Jer.18.18|o
הַקְשִׁיבָה|be attentive|Jer.18.19|a
הָרַחֲמִים|compassion|Jer.16.5|n
מֵאַפְסֵי|from the ends of|Jer.16.19|n
בַּחוּרֵיהֶם|their young men|Jer.18.21|n
וּבְזָזוּם|and they will plunder them|Jer.20.5|a
נָטַשְׁתְּ|you abandoned|Jer.15.6|a
וָאֶזְרֵם|and I have winnowed them|Jer.15.7|a
וְהָכְלְמוּ|and they are humiliated|Jer.14.3|a
כַּלְכֵל|to hold in|Jer.20.9|o
וּמָעֻזִּי|and my stronghold|Jer.16.19|n
תֶּמְחִי|you wipe out|Jer.18.23|a
וְהִנָּקֶם|and avenge yourself|Jer.15.15|a
וּמִשְׁנֶה|and double|Jer.17.18|n
נִצְפַּן|it has been concealed|Jer.16.17|a
בַּחֹמֶר|with the clay|Jer.18.4|n
כַּחֹמֶר|like the clay|Jer.18.6|n
טָמְנוּ|they have hidden|Jer.18.22|a
רִשְׁעֵנוּ|our wickedness|Jer.14.20|n
לִסְפּוֹד|to lament|Jer.16.5|o
גַּגֹּתֵיהֶם|their roofs|Jer.19.13|n
בְּבֹשֶׁת|in shame|Jer.20.18|n
חָשָׂכוּ|they have restrained|Jer.14.10|a
הִקְשׁוּ|they have stiffened|Jer.19.15|a
פִּתִּיתַנִי|you deceived me|Jer.20.7|a
וָאֶפָּת|and I was deceived|Jer.20.7|a
וְאַדִּרֵיהֶם|and their noble|Jer.14.3|o
חֹקֵר|searching|Jer.17.10|o
וּפַחִים|and snares|Jer.18.22|n
נִקְמָתֵנוּ|our vengeance|Jer.20.10|n
הִתְאַוֵּיתִי|I have desired|Jer.17.16|a
תִּנְאַץ|you spurn|Jer.14.21|a
תְּנַבֵּל|you treat with contempt|Jer.14.21|a
בְּמָצוֹר|in siege|Jer.19.9|n
תָּנֹד|you show sympathy|Jer.16.5|a
וְיָנִיד|and he may wag|Jer.18.16|o
בִּשַּׂר|he bore news|Jer.20.15|a
צְעִירֵיהֶם|their servants|Jer.14.3|o
שִׁכַּלְתִּי|I have made childless|Jer.15.7|a
מֵחוֹל|more than the sand of|Jer.15.8|n
וְרֶגַע|and a moment|Jer.18.9|n
יָצֻמוּ|they will fast|Jer.14.12|a
סָחֲרוּ|they have gone about|Jer.14.18|a
וֶאֱלִיל|and an idol|Jer.14.14|n
מַחֲסִי|my refuge|Jer.17.17|n
שֶׁלֶג|the snow of|Jer.18.14|n
וְנִלְאֵיתִי|and I will be weary|Jer.20.9|a
וְצָדוּם|and they will hunt them|Jer.16.16|a
לֹעֵג|mocking|Jer.20.7|o
קָדְרוּ|they are in mourning|Jer.14.2|a
וְחָפֵרָה|and she is abashed|Jer.15.9|a
יְקָרָהּ|its precious thing|Jer.20.5|n
אֻמְלְלוּ|they are languishing|Jer.14.2|a
וָאֶעְלֹז|and I rejoiced|Jer.15.17|a
נוֹזְלִים|flowing|Jer.18.14|o
יְגִיעָהּ|its property|Jer.20.5|n
הֲרַת|pregnant of|Jer.20.17|o
תִּדְמֶינָה|they cease|Jer.14.17|a
לְאֶרֶךְ|to length of|Jer.15.15|o
מִבְטַחוֹ|his trust|Jer.17.7|n
לִשְׂחוֹק|a laughing stock|Jer.20.7|n
שָׁאֲפוּ|they have panted for|Jer.14.6|a
יִפְרְסוּ|they will break|Jer.16.7|a
וְיָגוֹן|and sorrow|Jer.20.18|n
וְחָפוּ|and they have covered|Jer.14.3|a
מְשׁוּבֹתֵינוּ|our apostasies|Jer.14.7|n
נָפְחָה|it has panted|Jer.15.9|a
נָשִׁיתִי|I have lent|Jer.15.10|a
נָשׁוּ|they have lent|Jer.15.10|a
הֲרָרִי|my mountain|Jer.17.3|n
אַיֶּלֶת|a doe|Jer.14.5|n
לִמְחִתָּה|an object of terror|Jer.17.17|n
יָצִיקוּ|they will press|Jer.19.9|a
וּפְרָאִים|and wild donkeys|Jer.14.6|n
גָּעֲלָה|it does abhor|Jer.14.19|a
שָׁתוּל|planted|Jer.17.8|o
אַצְתִּי|I have hastened|Jer.17.16|a
וְהַגִּרֵם|and pour them|Jer.18.21|a
וְשָׁמַטְתָּה|and you will let fall|Jer.17.4|a
וְאָנֻשׁ|and incurable|Jer.17.9|o
וּבַקֹּתִי|and I will make void|Jer.19.7|a
דִּבַּת|the whispering of|Jer.20.10|n
יִתְגֹּדַד|anyone will cut himself|Jer.16.6|a
לְמָגוֹר|into a terror|Jer.20.4|n
יִדְאָג|it will be anxious|Jer.17.8|a
שַׁכֻּלוֹת|childless|Jer.18.21|o
וּכְאֹרֵחַ|and like a traveler|Jer.14.8|o
וְתַרְמִית|and the deceitfulness of|Jer.14.14|n
רְבִבִים|copious showers|Jer.14.22|n
כְּאֵבִי|my pain|Jer.15.18|n
נוֹאָשׁ|despairing|Jer.18.12|o
וּבְמָצוֹק|and in distress|Jer.19.9|n`,
`כּוֹס|the cup of|Jer.25.15|n
חֵפֶץ|pleasure|Jer.22.28|n
רֹעַ|the wickedness of|Jer.21.12|n
חֲזָקָה|strong|Jer.21.5|o
מַעַלְלֵיהֶם|their deeds|Jer.26.3|n
מִבְחַר|the choicest of|Jer.22.7|n
אָבְלָה|it has dried up|Jer.23.10|a
אָלָה|a curse|Jer.23.10|n
נִבְלָתוֹ|his corpse|Jer.26.23|n
שָׁאוֹן|an uproar|Jer.25.31|n
בְּרֵאשִׁית|in the beginning of|Jer.26.1|n
חֶמְדָּה|desire|Jer.25.34|n
חָרְבָּה|a ruin|Jer.27.17|n
נָוֵהוּ|his habitation|Jer.25.30|n
הַיּוֹנָה|the oppressor|Jer.25.38|o
יִשְׁאָג|he will roar|Jer.25.30|a
בְּעֹל|in the yoke of|Jer.27.8|n
הַצָּרִים|who are laying siege|Jer.21.4|o
נִבְזֶה|despised|Jer.22.28|o
הַכּוֹס|the cup|Jer.25.17|n
בְּסוֹד|in the council of|Jer.23.18|n
יִשְׁאַג|he will roar|Jer.25.30|a
דִּין|the cause of|Jer.22.16|n
מַרְעִיתָם|their pasture|Jer.25.36|n
בִּשְׁרִרוּת|in the stubbornness of|Jer.23.17|n
וּנְטַעְתִּים|and I will plant them|Jer.24.6|a
צַוָּארֶךָ|your neck|Jer.27.2|n
אֶתּוֹשׁ|I will pluck up|Jer.24.6|a
לִטְבוֹחַ|to slaughter|Jer.25.34|o
הִדַּחְתִּי|I have banished|Jer.23.3|a
וַיַּתְעוּ|and they caused to err|Jer.23.13|a
בְּדֶבֶר|by a pestilence|Jer.21.6|n
הַדֶּבֶר|the pestilence|Jer.21.7|n
הַדָּבֶר|the pestilence|Jer.24.10|n
צַוָּארוֹ|its neck|Jer.27.8|n
כַּתְּאֵנִים|like the figs|Jer.24.5|n
הֶחָרָשׁ|the craftsman|Jer.24.1|n
לִקְלָלָה|into a curse|Jer.26.6|n
וְסַעַר|and a storm|Jer.23.19|n
צַעֲקַת|the cry of distress of|Jer.25.36|n
וּמֵרֹעַ|and from the wickedness of|Jer.23.22|n
לִשְׁרֵקָה|into a hissing|Jer.25.18|n
יָחוּל|it will whirl about|Jer.23.19|a
אַדִּיחֵם|I will banish them|Jer.24.9|a
אֶהֱרֹס|I will tear down|Jer.24.6|a
יִסָּפְדוּ|they will be mourned|Jer.25.33|a
וּבְקֶצֶף|and in wrath|Jer.21.5|n
וּפָרוּ|and they will be fruitful|Jer.23.3|a
חָלַמְתִּי|I have dreamed|Jer.23.25|a
סַעֲרַת|the storm of|Jer.23.19|n
מְזִמּוֹת|the purposes of|Jer.23.20|n
מֵרֹעַ|from badness|Jer.24.8|n
מֵהָלְאָה|from beyond|Jer.22.19|o
וְהֵטַלְתִּי|and I will throw out|Jer.22.26|a
חֹרֵי|the nobles of|Jer.27.20|n
מוֹסֵרוֹת|fetters|Jer.27.2|n
מַרְעִיתִי|my pasture|Jer.23.1|n
לַעֲנָה|wormwood|Jer.23.15|n
מָנוֹס|a place of escape|Jer.25.35|n
וְסָפוּן|and paneled|Jer.22.14|o
יָגוֹר|fearful|Jer.22.25|o
בְּיַעְרָהּ|in its forest|Jer.21.14|n
מִתְחוֹלֵל|whirling|Jer.23.19|o
לְשִׁמְמוֹת|into the desolations of|Jer.25.12|n
הַרְחִיק|to remove far away|Jer.27.10|o
וּצְעָקִי|and cry out|Jer.22.20|a
וְצַעֲקִי|and cry out|Jer.22.20|a
וַתַּדִּחוּם|and you have driven them away|Jer.23.2|a
וְהִדַּחְתִּי|and I will drive out|Jer.27.10|a
הַדִּיחִי|I to drive out|Jer.27.15|o
תַּכְעִיסוּ|you must provoke to anger|Jer.25.6|a
אַכִּיר|I will regard|Jer.24.5|a
מִנְּעוּרַיִךְ|since your youth|Jer.22.21|n
הִקְשִׁיב|he has paid attention to|Jer.23.18|a
וּלְחָרְבוֹת|and into the ruins of|Jer.25.9|n
צַוְּארֵיכֶם|your necks|Jer.27.12|n
יְמָאֲנוּ|they will refuse|Jer.25.28|a
תֶּחֱרַב|it will be desolate|Jer.26.9|a
כִּתְאֵנֵי|like the figs of|Jer.24.2|n
הַתְּאֵנִים|the figs|Jer.24.3|n
וְכַתְּאֵנִים|and like the figs|Jer.24.8|n
וּלְמָשָׁל|and into a byword|Jer.24.9|n
וַיִּקָּהֵל|and it assembled|Jer.26.9|a
וְנִכְלַמְתְּ|and you will be humiliated|Jer.22.22|a
כְּפָעֳלָם|according to their deed|Jer.25.14|n
עוֹשֵׁק|an oppressor|Jer.21.12|o
נְוֵהֶן|their pasture|Jer.23.3|n
כַּכְּפִיר|like young lion|Jer.25.38|n
חַלּוֹנָי|my windows|Jer.22.14|n
וְנָדַמּוּ|and they will be devastated|Jer.25.37|a
חָלָמְתִּי|I have dreamed|Jer.23.25|a
אֶתְּקֶנְךָּ|I will pull you off|Jer.22.24|a
מֵאַדִּירֵי|from noble of|Jer.25.35|o
אַדִּירֵי|noble of|Jer.25.36|o
יָחוּס|he will have mercy|Jer.21.7|a
דִּינוּ|judge|Jer.21.12|a
תָּנֻדוּ|you show sympathy|Jer.22.10|a
הֹדוֹ|his splendor|Jer.22.18|n
בִּצְעֶךָ|your unjust gain|Jer.22.17|n
נָפוּץ|smashed|Jer.22.28|o
תִּגְרַע|you hold back|Jer.26.2|a
בְּסוֹדִי|in my council|Jer.23.22|n
וַעֲלִיּוֹתָיו|and his upper rooms|Jer.22.13|n
וַעֲלִיּוֹת|and upper rooms|Jer.22.14|n
קֹסְמֵיכֶם|your diviners|Jer.27.9|o
תֹּנוּ|you maltreat|Jer.22.3|a
וְשִׁכְרוּ|and become drunk|Jer.25.27|a
וּמִמְּעוֹן|and from the dwelling of|Jer.25.30|n
לַתֶּבֶן|to the straw|Jer.23.28|n
הָעֹשֶׁק|oppression|Jer.22.17|n
קְבוּרַת|the burial of|Jer.22.19|n
חוֹתָם|a signet ring|Jer.22.24|n
הוּטֲלוּ|they have been thrown out|Jer.22.28|a
הַבָּר|the grain|Jer.23.28|n
נֵחַנְתְּ|you will groan|Jer.22.23|a
וּמֹטוֹת|and yoke-bars|Jer.27.2|n
חָנֵפוּ|they are polluted|Jer.23.11|a
עֹנְנֵיכֶם|your soothsayers|Jer.27.9|o
בָּאֲפֵלָה|in the darkness|Jer.23.12|n
בַּמִּסְתָּרִים|in hiding places|Jer.23.24|n
בִּמְעוֹנוֹתֵינוּ|in our hiding places|Jer.21.13|n
תַּחְמֹסוּ|you treat violently|Jer.22.3|a
בְּשַׁלְוֹתַיִךְ|in your prosperity|Jer.22.21|n
יִדַּחוּ|they will be pushed down|Jer.23.12|a
דּוּדָאֵי|the baskets of|Jer.24.1|n
הַדּוּד|the basket|Jer.24.2|n
וְהַדּוּד|and the basket|Jer.24.2|n
הַמַּסְגֵּר|the smith|Jer.24.1|n
תַּרְמִת|the deceitfulness of|Jer.23.26|n
וְנָשִׁיתִי|and I will surely|Jer.23.39|a`,
`לָבֶטַח|to security|Jer.32.37|n
הַגּוֹלָה|the exile|Jer.28.6|n
עֹל|the yoke of|Jer.28.2|n
הַמִּדָּה|measurement|Jer.31.39|n
עִוֵּר|blind|Jer.31.8|o
בַּשְּׁבִי|in captivity|Jer.30.16|n
כַּלָּה|a bride|Jer.33.11|n
הַמִּקְנָה|the purchase|Jer.32.11|n
מְשַׂחֲקִים|merry makers|Jer.30.19|o
טוּב|the good thing of|Jer.31.12|n
עָצְמוּ|they are numerous|Jer.30.14|a
מִמֶּרְחָק|from a distance|Jer.31.10|n
צַוַּאר|the neck of|Jer.28.10|n
הִדַּחְתִּים|I have banished them|Jer.29.18|a
אַכְזָרִי|a cruel|Jer.30.14|o
יִשְׂחָק|Yitzchak|Jer.33.26|p
לְהַכְעִסֵנִי|to provoke to anger me|Jer.32.32|o
תֵּחַת|you be dismayed|Jer.30.10|a
מֵעַי|my inward parts|Jer.31.20|n
עֶדְרוֹ|his flock|Jer.31.10|n
גַּלָּיו|its waves|Jer.31.35|n
שְׁבוּתָם|their captivity|Jer.31.23|n
הֶחָתוּם|the sealed|Jer.32.11|o
תִּקְהֶינָה|they will be blunt|Jer.31.29|a
מוּסַר|the correction of|Jer.30.14|n
וְכוֹכָבִים|and stars|Jer.31.35|n
פִּנַּת|the corner of|Jer.31.40|n
מֹטוֹת|the yoke-bars of|Jer.28.13|n
גַּנּוֹת|gardens|Jer.29.5|n
חָרֵב|desolate|Jer.33.10|o
אָנוּשׁ|incurable|Jer.30.12|o
לִמְשִׁסָּה|plunder|Jer.30.16|n
אֶסְלַח|I will forgive|Jer.31.34|a
פִּגְרֵי|the corpses of|Jer.33.5|n
לִנְתוֹשׁ|to pluck up|Jer.31.28|o
מוֹסְדֵי|the foundations of|Jer.31.37|n
וְלִשְׁרֵקָה|and into a hissing|Jer.29.18|n
רַחֵם|surely|Jer.31.20|o
הָמוּ|they are in a tumult|Jer.31.20|a
אַצְמִיחַ|I will cause to sprout|Jer.33.15|a
שָׂכָר|a reward|Jer.31.16|n
וּפִסֵּחַ|and lame|Jer.31.8|o
הַגְּאֻלָּה|redemption|Jer.32.7|n
הַמּוֹטָה|the yoke-bar|Jer.28.10|n
הַסֹּלְלוֹת|the mounds|Jer.32.24|n
חֲרָדָה|fear|Jer.30.5|n
אֲרֻכָה|healing|Jer.30.17|n
אֲרֻכָּה|a long|Jer.29.28|o
לִתְהִלָּה|praise|Jer.33.9|n
וְשִׁנֵּי|and the teeth of|Jer.31.29|n
הַכְעִסֵנִי|to provoke to anger me|Jer.32.29|o
וּלְתִפְאֶרֶת|and honor|Jer.33.9|n
אֲרַחֵם|I will have compassion|Jer.30.18|a
מַעֲלָלָיו|his deeds|Jer.32.19|n
בָּאִיִּים|in the islands|Jer.31.10|n
וַיֶּהֱמוּ|and they roared|Jer.31.35|a
וְשַׂשְׂתִּי|and I will rejoice|Jer.32.41|a
אֲנַתֵּק|I will tear apart|Jer.30.8|a
סַעַר|a storm|Jer.30.23|n
חָרֶשׂ|earthenware|Jer.32.14|n
וּמַרְפֵּא|and healing|Jer.33.6|n
אִכָּרִים|farmers|Jer.31.24|n
וְשַׁאֲנַן|and he will be at ease|Jer.30.10|a
הַמַּהְפֶּכֶת|the stock|Jer.29.26|n
בֹּסֶר|sour grape|Jer.31.29|n
רָוֶה|watered|Jer.31.12|o
הַשּׁוֹבֵבָה|apostate|Jer.31.22|o
נָטְעוּ|they will plant|Jer.31.5|a
נֹטְעִים|planters|Jer.31.5|o
וְלִנְטוֹעַ|and to plant|Jer.31.28|o
הַמַּחֲשָׁבֹת|the plans|Jer.29.11|n
וְזָרַעְתִּי|and I will sow|Jer.31.27|a
נִדָּחָה|an outcast|Jer.30.17|o
בִּמְרוֹם|on the height of|Jer.31.12|n
יִמַּדּוּ|they will be measured|Jer.31.37|a
יִמַּד|it will be measured|Jer.33.22|a
תָּפֵרוּ|you will break|Jer.33.20|a
תֻּפַר|it will be broken|Jer.33.21|a
וּלְדָבֶר|and of pestilence|Jer.28.8|n
וְהַדָּבֶר|and the pestilence|Jer.32.24|n
מַכָּתֵךְ|your wound|Jer.30.12|n
וּמִמַּכּוֹתַיִךְ|and from your wounds|Jer.30.17|n
נְעוּרָי|my youth|Jer.31.19|n
אֲרַחֲמֶנּוּ|I will have compassion on him|Jer.31.20|a
מִנְּעֻרֹתֵיהֶם|since their youth|Jer.32.30|n
שִׁבְרֵךְ|your fracture|Jer.30.15|n
יִרְאָתִי|my fear|Jer.32.40|n
וּבַחֻרִים|and young men|Jer.31.13|n
וָאָעֵד|and I caused to witness|Jer.32.10|a
יִסַּרְתַּנִי|you have disciplined me|Jer.31.18|a
וָאִוָּסֵר|and I was disciplined|Jer.31.18|a
וְלַהֲרֹס|and to tear down|Jer.31.28|o
יֵהָרֵס|it will be torn down|Jer.31.40|a
וְהַסָּרִיסִים|and the court-officials|Jer.29.2|n
הַנְּתֻצִים|which have been pulled down|Jer.33.4|o
וְרָגְזוּ|and they will tremble|Jer.33.9|a
מְזָרֵה|scattered of|Jer.31.10|o
תִּירֹשׁ|new wine|Jer.31.12|n
נִכְלַמְתִּי|I was humiliated|Jer.31.19|a
בַּעֵדֶר|with flock|Jer.31.24|n
וּבְצֻרוֹת|and incomprehensible|Jer.33.3|o
מְשַׁכְתִּיךְ|I have prolonged to you|Jer.31.3|a
וּמֹפְתִים|and wonders|Jer.32.20|n
וּבְמוֹפְתִים|and by wonders|Jer.32.21|n
כְּעֵגֶל|like a calf|Jer.31.18|n
וְתִקְוָה|and a hope|Jer.29.11|n
תִּקְוָה|hope|Jer.31.17|n
שְׁבוּתְכֶם|your captivity|Jer.29.14|n
וְאַרְמוֹן|and a fortress|Jer.30.18|n
טוּבִי|my good thing|Jer.31.14|n
מִבֶּכִי|from weeping|Jer.31.16|n
גַּגּוֹתֵיהֶם|their roofs|Jer.32.29|n
מַחְלְמִים|dreaming|Jer.29.8|o
מִנְעִי|restrain|Jer.31.16|a
וְהִצִּיתוּ|and they will set on fire|Jer.32.29|a
שְׂרִידֵי|the survivors of|Jer.31.2|n
אַדִּירוֹ|its noble|Jer.30.21|o
לַמְסִלָּה|to the highway|Jer.31.21|n
וְיֵחָקְרוּ|so they may be explored|Jer.31.37|o
וָאֶחְתֹּם|and I sealed|Jer.32.10|a
וְהִסִּכוּ|and they poured out|Jer.32.29|a
וּפָחֲדוּ|and they will be in awe|Jer.33.9|a
יִנְאָצוּן|they spurn|Jer.33.24|a
אֶבְלָם|their mourning|Jer.31.13|n
מִתְנוֹדֵד|bemoaning itself|Jer.31.18|o
מִדִּמְעָה|from tear|Jer.31.16|n
וּשְׁנָתִי|and my sleep|Jer.31.26|n
תִּמְעָטוּ|you diminish|Jer.29.6|a
עָרַב|he has pledged|Jer.30.21|a
נְקֵבָה|a female|Jer.31.22|o
הֱקִיצֹתִי|I awoke|Jer.31.26|a
הַפְּגָרִים|the corpses|Jer.31.40|n
וָאֶשְׁקֲלָה|and I weighed out|Jer.32.9|a
וָאֶשְׁקֹל|and I weighed out|Jer.32.10|a
יִנָּתֵשׁ|it will be plucked up|Jer.31.40|a
וְקֹסְמֵיכֶם|and your diviners|Jer.29.8|o
דִּינֵךְ|your cause|Jer.30.13|n
יָמֻשׁוּ|they will depart|Jer.31.36|a
פְּקֻחוֹת|opened|Jer.32.19|o
וּבְתַחֲנוּנִים|and with supplications|Jer.31.9|n
אוֹבִילֵם|I will bring them|Jer.31.9|a
תֻּפַּיִךְ|your tambourines|Jer.31.4|n
כָּלוּא|shut up|Jer.32.2|o
כְּלָאוֹ|he had shut him up|Jer.32.3|a
יַשִּׁיאוּ|they deceive|Jer.29.8|a
מַכְאֹבֵךְ|your pain|Jer.30.15|n
דָּשֶׁן|fatness|Jer.31.14|n
וְהַדֶּשֶׁן|and the fatty ash|Jer.31.40|n
גָּעַרְתָּ|you have rebuked|Jer.29.27|a
מִיגוֹנָם|from their sorrow|Jer.31.13|n
וְרִוֵּיתִי|and I will satisfy|Jer.31.14|a
לִפְעֻלָּתֵךְ|for your work|Jer.31.16|n
הִרְוֵיתִי|I give water to|Jer.31.25|a
הַיְרֻשָּׁה|possession|Jer.32.8|n
פְּקִדִים|overseers|Jer.29.26|n
לְהַרְגִּיעוֹ|to give rest it|Jer.31.2|o
מוֹטֹת|the yoke-bars of|Jer.28.13|n
שָׁקַדְתִּי|I kept watch|Jer.31.28|a
אֶשְׁקֹד|I will keep watch|Jer.31.28|a
וּבְמוֹרָא|and with terror|Jer.32.21|n
וּמוֹסְרוֹתֶיךָ|and your fetters|Jer.30.8|n
סָפַקְתִּי|I slapped|Jer.31.19|a
הֶחָרֵב|desolate|Jer.33.12|o
וְצַהֲלוּ|and shout for joy|Jer.31.7|a
שַׁעֲשֻׁעִים|delight|Jer.31.20|n
וְהַגְּבִירָה|and the queen-mother|Jer.29.2|n
לְיֵרָקוֹן|into paleness|Jer.30.6|n
שֹׁאסַיִךְ|plunder you|Jer.30.16|o
בִּמְחוֹל|in the dancing of|Jer.31.4|n
בְּמָחוֹל|with dancing|Jer.31.13|n
הַשְּׁדֵמוֹת|the terraced fields|Jer.31.40|n`,
`הַמְּגִלָּה|the scroll|Jer.36.14|n
הַמַּטָּרָה|the guard|Jer.37.21|n
אָחוֹר|backwards|Jer.38.22|n
הַלְּשָׁכוֹת|the rooms|Jer.35.2|n
גָּלוּת|the exile of|Jer.40.1|n
בַּסֵּתֶר|in secrecy|Jer.37.17|n
חָפְשִׁים|free|Jer.34.9|o
דְּרוֹר|liberty|Jer.34.8|n
תְּכַחֵד|you hide|Jer.38.14|a
לְמַאֲכָל|food|Jer.34.20|n
מְגִלָּה|a scroll|Jer.36.28|n
הָעֶלְיוֹן|upper|Jer.36.10|o
גַּן|the garden of|Jer.39.4|n
הָאָח|the fire pot|Jer.36.22|n
וְהוֹי|and alas|Jer.34.5|o
תְּחִנָּתָם|their supplication|Jer.36.7|n
מְגִלַּת|a scroll of|Jer.36.2|n
הַכֶּלֶא|imprisonment|Jer.37.15|n
וְהֵנָּה|and they|Jer.38.22|o
בְּלִשְׁכַּת|in the room of|Jer.36.10|n
הָעֵגֶל|the calf|Jer.34.18|n
תְּחִנָּתִי|my supplication|Jer.37.20|n
חָפְשִׁי|a free|Jer.34.14|o
מָג|mag|Jer.39.3|n
וְסָלַחְתִּי|and I will forgive|Jer.36.3|a
וַיִּקְצְפוּ|and they were angry|Jer.37.15|a
בְּעַשְׁתֵּי|in one|Jer.39.2|o
הַתְּשִׁעִי|ninth|Jer.36.9|o
שִׁמְעָם|their report|Jer.37.5|n
הַתְּשִׁעִית|ninth|Jer.39.1|o
הַחֹרֶף|the winter|Jer.36.22|n
הַכְּלוּא|imprisonment|Jer.37.4|n
תִּטָּעוּ|you must plant|Jer.35.7|a
חֲדָל|refrain|Jer.40.4|a
תִּזְרָעוּ|you must sow|Jer.35.7|a
הָבְקְעָה|it was broken into|Jer.39.2|a
וְנִבְלָתוֹ|and his corpse|Jer.36.30|n
מִלִּשְׁכַּת|from the room of|Jer.36.21|n
הַדַּלִּים|poor|Jer.39.10|o
הִפְגִּעוּ|they had made entreaty|Jer.36.25|a
מְרַפֵּא|making drop|Jer.38.4|o
הַסָּרִסִים|the court-officials|Jer.34.19|n
נָתָצוּ|they broke down|Jer.39.8|a
וָטָף|and little one|Jer.40.7|n
וַיִּמְשְׁכוּ|and they drew out|Jer.38.13|a
וְכֹסוֹת|and cups|Jer.35.5|n
הָאֹפִים|the bakers|Jer.37.21|n
מָבוֹא|an entrance|Jer.38.14|n
בַּמְּגִלָּה|in the scroll|Jer.36.6|n
וְקַיִץ|and summer fruit|Jer.40.10|n
וָקַיִץ|and summer fruit|Jer.40.12|n
הַתְּשִׁיעִי|ninth|Jer.36.22|o
הִסִּיתוּךָ|they misled you|Jer.38.22|a
מֶמְשֶׁלֶת|the rule of|Jer.34.1|n
לַחֹרֶב|to the heat|Jer.36.30|n
תַּשִּׁאוּ|you deceive|Jer.37.9|a
וּמַשְׂאֵת|and a present|Jer.40.5|n
וַיִּכְבְּשׁוּם|and they subjugated them|Jer.34.11|a
וַתִּכְבְּשׁוּ|and you subjugated|Jer.34.16|a
גְּבִעִים|bowls|Jer.35.5|n
מְדֻקָּרִים|pierced through|Jer.37.10|o
וַיִּטְבַּע|and he sank|Jer.38.6|a
הָטְבְּעוּ|they are sunk|Jer.38.22|a
וְלַקֶּרַח|and to the frost|Jer.36.30|n
אֲרֻחָה|a food allowance|Jer.40.5|n`,
`לְחָרְבָּה|a desolation|Jer.44.22|n
שׁוֹטֵף|overflowing|Jer.47.2|o
וּבַדָּבֶר|and by pestilence|Jer.42.17|n
לִמְלֶכֶת|to the queen of|Jer.44.17|n
וְהַסֵּךְ|and to pour out|Jer.44.18|o
לַשָּׁוְא|for vanity|Jer.46.11|n
אֵידָם|their disaster|Jer.46.21|n
מַרְבֵּק|stall|Jer.46.21|n
לְאָלָה|an curse|Jer.42.18|n
שֹׁקֵד|watching|Jer.44.27|o
תְּעָלָה|healing|Jer.46.11|n
הַטַּף|the little one|Jer.43.6|n
וּשְׂעֹרִים|and barley|Jer.41.8|n
וּלְבוֹנָה|and frankincense|Jer.41.5|n
הִתְיַצֵּב|take your stand|Jer.46.14|a
תִּשְׁקֹטִי|you will be inactive|Jer.47.6|a
וְנִצְּתָה|and it will be made desolate|Jer.46.19|a
וּלְהַסֵּךְ|and to pour out|Jer.44.19|o
וּפָלִיט|and an escapee|Jer.42.17|n
חַתִּים|terrified|Jer.46.5|o
בַּמַּלְבֵּן|in the brick-terrace|Jer.43.9|n
נָטַעְתִּי|I have planted|Jer.45.4|a
נִדְּחוּ|they had been driven away|Jer.43.5|a
לַשְּׁבִי|for captivity|Jer.43.11|n
לַשֶּׁבִי|to captivity|Jer.43.11|n
שִׁבְיָם|their captivity|Jer.46.27|n
וְיִסַּרְתִּיךָ|and I will discipline you|Jer.46.28|a
וְטַף|and little one|Jer.41.16|n
וְשָׁקַט|and he will be undisturbed|Jer.46.27|a
וּמְלוֹאָהּ|and what fills it|Jer.47.2|n
לְהִנָּקֵם|to avenge himself|Jer.46.10|o
כְּעֶגְלֵי|like the calves of|Jer.46.21|n
מַצְּבוֹת|the sacred pillars of|Jer.43.13|n
כַּנָּחָשׁ|like snake|Jer.46.22|n
נְקָמָה|vengeance|Jer.46.10|n
מְתֵי|the men of|Jer.44.28|n
וְצִנָּה|and body shield|Jer.46.3|n
פַּרְסוֹת|the hooves of|Jer.47.3|n
יֻכַּתּוּ|they will be crushed|Jer.46.5|a
עֶגְלָה|a heifer|Jer.46.20|n
יַעְרָהּ|its forest|Jer.46.23|n
וְנָטַעְתִּי|and I will plant|Jer.42.10|a
חָדַלְנוּ|we ceased|Jer.44.18|a
לִשְׁדוֹד|to devastate|Jer.47.4|o
הִדַּחְתִּיךָ|I have driven you away|Jer.46.28|a
הִתְעֵיתֶם|you caused to err|Jer.42.20|a
וְהִתְיַצְּבוּ|and take your stand|Jer.46.4|a
וַיִּשְׁבְּ|and he took captive|Jer.41.10|a
וַיִּשְׁבֵּם|and he took them captive|Jer.41.10|a
שָׁבָה|he had taken captive|Jer.41.14|a
וְרִחַם|and he will have compassion on|Jer.42.12|a
וְשָׁבָם|and he will take them captive|Jer.43.12|a
רַחֲמִים|compassion|Jer.42.12|n
הַעִידֹתִי|I have warned|Jer.42.19|a
הֹרֵס|about to tear down|Jer.45.4|o
וְסָרִסִים|and court-officials|Jer.41.16|n
וְיוֹנֵק|and small child|Jer.44.7|n
וּטְמַנְתָּם|and you will hide them|Jer.43.9|a
טָמָנְתִּי|I have hidden|Jer.43.10|a
נָדַרְנוּ|we have vowed|Jer.44.25|a
וְיִשְׁטְפוּ|and they may overflow|Jer.47.2|o
וְהֵילִל|and he will wail|Jer.47.2|a
וָדֹמִּי|and be still|Jer.47.6|a
אֶמְנַע|I will withhold|Jer.42.4|a
וְשָׂרִיד|and a survivor|Jer.44.14|n
יֵחָקֵר|it will be searched|Jer.46.23|a
תְּחִנָּתֵנוּ|our supplication|Jer.42.2|n
תְּחִנַּתְכֶם|your supplication|Jer.42.9|n
וְהַסֵּיךְ|and to pour out|Jer.44.17|o
וּפְלִיטֵי|and the escapees of|Jer.44.28|n
מֵאַרְבֶּה|more than locust|Jer.46.23|n
מְגֻלְּחֵי|shaven of|Jer.41.5|o
חָסַרְנוּ|we have lacked|Jer.44.18|a
וּמְנוּחָה|and rest|Jer.45.3|n
מוֹלַדְתֵּנוּ|our kindred|Jer.46.16|n
וּכְכַרְמֶל|and like Carmel|Jer.46.18|p
וּלְצִידוֹן|and to Tzidon|Jer.47.4|p
תִּתַּךְ|it will pour out|Jer.42.18|a
וַתִּתַּךְ|and it poured forth|Jer.44.6|a
נֹתֵשׁ|about to pluck up|Jer.45.4|o
מַסִּית|inciting|Jer.43.3|o
דֻּכְּאוּ|they have been made contrite|Jer.44.10|a
וְעָטָה|and he will delouse|Jer.43.12|a
יַעְטֶה|he delouses|Jer.43.12|a
לְהַעֲצִבָה|to form image her|Jer.44.19|o
אַבִּירֶיךָ|your mighty|Jer.46.15|o
שְׂכִרֶיהָ|its hired soldiers|Jer.46.21|o
מֵרַעַשׁ|from rattling|Jer.47.3|n
מַכְאֹבִי|my pain|Jer.45.3|n
הָרְמָחִים|the spears|Jer.46.4|n
נִדְמְתָה|it will be silent|Jer.47.5|a
נְסֹגִים|turned back|Jer.46.5|o
וְרָוְתָה|and it will take its fill|Jer.46.10|a
נִרְעָב|we will be hungry|Jer.42.14|a
הַזֵּדִים|arrogant|Jer.43.2|o
הַקַּל|the swift|Jer.46.6|o
תַּעְרֵךְ|your sheath|Jer.47.6|n
הֵרָגְעִי|rest|Jer.47.6|a
בְּאַנְחָתִי|with my groaning|Jer.45.3|n
הֲדָפוֹ|he will push him|Jer.46.15|a
גַּלְגִּלָּיו|its wheels|Jer.47.3|n
יִתְגָּעֲשׁוּ|they surge|Jer.46.7|a
יִתְגֹּעֲשׁוּ|they surge|Jer.46.8|a
כְּחֹטְבֵי|like cutters of|Jer.46.22|o
וּמִתְגֹּדְדִים|and having cut themselves|Jer.41.5|o
וּמָנוֹס|and flight|Jer.46.5|n
בְּכוֹבָעִים|with helmets|Jer.46.4|n`,
`תֵּבֵל|world|Jer.51.15|n
הֵילִילוּ|wail|Jer.48.20|a
שֻׁדַּד|it has been devastated|Jer.48.20|a
וְנִפַּצְתִּי|and I smash|Jer.51.20|a
שֹׁדֵד|a destroyer|Jer.48.8|o
מֵאֲנוּ|they have refused|Jer.50.33|a
גְּמוּל|recompense|Jer.51.6|n
הֵידָד|shouting|Jer.48.33|n
בְּצֵל|in the shadow of|Jer.48.45|n
פְּקֻדָּתָם|their punishment|Jer.48.44|n
כַּנֶּשֶׁר|like eagle|Jer.48.40|n
וְהִצַּתִּי|and I will kindle|Jer.49.27|a
נִקְמַת|the vengeance of|Jer.50.15|n
בְּדֵי|for the sufficiency of|Jer.51.58|n
קְצוֹת|the ends of|Jer.49.36|n
מִסְפֵּד|wailing|Jer.48.38|n
הַפַּחַת|the pit|Jer.48.44|n
כְּמַהְפֵּכַת|like the overthrow of|Jer.49.18|n
יַעֲנָה|an ostrich|Jer.50.39|n
אֵיתָן|an ever-flowing|Jer.49.19|o
שֹׁבֵיהֶם|their captors|Jer.50.33|o
וּלְאֻמִּים|and peoples|Jer.51.58|n
שְׁאוֹן|the uproar of|Jer.51.55|n
בִּבְכִי|with weeping|Jer.48.5|n
הַיָּעִים|the shovels|Jer.52.18|n
עֲמֹרָה|Amorah|Jer.50.40|p
מָגוֹר|terror|Jer.49.29|n
חִיל|anguish|Jer.50.43|n
חַתָּה|it has been shattered|Jer.48.20|a
נֻדוּ|take flight|Jer.49.30|a
לַטָּבַח|to the slaughter|Jer.48.15|n
רִיק|emptiness|Jer.51.34|n
שִׁמְמוֹת|the desolations of|Jer.51.62|n
גְּמַלֵּיהֶם|their camels|Jer.49.32|n
וָשֶׁבֶר|and destruction|Jer.48.3|n
הָרִמֹּנִים|the pomegranates|Jer.52.23|n
הַשְּׁמוּעָה|the report|Jer.51.46|n
פְּסִילֵי|the images of|Jer.51.47|n
צְעָקָה|a cry of distress|Jer.48.3|n
וְיָשְׁנוּ|and they will sleep|Jer.51.39|a
וְלֶהָבָה|and a flame|Jer.48.45|n
רְמִיָּה|slackness|Jer.48.10|n
הַסִּירוֹת|the pots|Jer.52.19|n
זַעְמוֹ|his indignation|Jer.50.25|n
תִּשְׁעִים|ninety|Jer.52.23|o
זָקָן|beard|Jer.48.37|n
גַּנָּבִים|thieves|Jer.49.9|n
לְגָלוּת|of the exile of|Jer.52.31|n
וָגִיל|and rejoicing|Jer.48.33|n
וְיָבֵשׁוּ|and they will dry up|Jer.50.38|a
תְּהִלַּת|the praise of|Jer.48.2|n
וְשָׁדְדוּ|and devastate|Jer.49.28|a
וּמַחְשְׁבוֹתָיו|and his purposes|Jer.49.20|n
מִגְּאוֹן|from the thicket of|Jer.49.19|n
רָפְתָה|it will be disheartened|Jer.49.24|a
וְרָפוּ|and they hung limp|Jer.50.43|a
בַּחוּרֶיהָ|its young men|Jer.49.26|n
בִּרְחֹבֹתֶיהָ|in its open places|Jer.49.26|n
נֶהֶרְסוּ|they will be torn down|Jer.50.15|a
זָב|flowing|Jer.49.4|a
תַּחְמְלוּ|you spare|Jer.50.14|a
בְּרִיחַ|a bar|Jer.49.31|n
וְזֵרִתִים|and I will scatter them|Jer.49.32|a
וְרִמּוֹנִים|and pomegranates|Jer.52.22|n
יִדַּמּוּ|they will be silenced|Jer.49.26|a
הִצִּיתוּ|they will be set on fire|Jer.51.30|a
פְּלֵטָה|escape|Jer.50.29|n
פַּחוֹתֶיהָ|its governors|Jer.51.28|n
אֵיד|the disaster of|Jer.48.16|n
צְעִירֵי|young of|Jer.49.20|o
בִּצְעֵךְ|your cutting off|Jer.51.13|o
יָקִיצוּ|they will awake|Jer.51.39|a
עֲצַבֶּיהָ|its images|Jer.50.2|n
לִשְׂחֹק|a laughing stock|Jer.48.26|n
טַעְמוֹ|its taste|Jer.48.11|n
זָמַם|he has purposed|Jer.51.12|a
זְדוֹן|the arrogance of|Jer.49.16|n
וּמִדַּלּוֹת|and some of the poor people of|Jer.52.15|n
בְּמוֹרַד|on the descent of|Jer.48.5|n
יִסְחָבוּם|they will drag them away|Jer.49.20|a
מַגָּל|a sickle|Jer.50.16|n
וְרִנְּנוּ|and they will cry out for joy|Jer.51.48|a
חִצָּיו|its arrows|Jer.50.9|n
תִּפְאָרָה|splendor|Jer.48.17|n
וּגְאוֹנוֹ|and its pride|Jer.48.29|n
מַכּוֹתֶיהָ|its wounds|Jer.50.13|n
מִשְׁתֵּיהֶם|their feast|Jer.51.39|n
בַּחוּרָיו|its young men|Jer.48.15|n
בָּזוּי|despised|Jer.49.15|o
וּבִרְחֹבֹתֶיהָ|and in its open places|Jer.48.38|n
לְחָרְבוֹת|the ruins of|Jer.49.13|n
הַמְּנֹרוֹת|the lampstands|Jer.52.19|n
דַּיָּם|their sufficiency|Jer.49.9|n
בֹּצְרִים|grape gatherers|Jer.49.9|o
נְוֵהֶם|their pastureland|Jer.49.20|n
כְּיוֹנָה|like a dove|Jer.48.28|n
הֵילִילִי|wail|Jer.49.3|a
וַתִּרְעַשׁ|and it quaked|Jer.51.29|a
פַּחוֹת|governors|Jer.51.23|n
וָפָח|and snare|Jer.48.43|n
בַּפָּח|in snare|Jer.48.44|n
וְנִלְווּ|and they will join themselves|Jer.50.5|a
פְּסִילֶיהָ|its images|Jer.51.52|n
מְנוּחָה|a resting place|Jer.51.59|n
שְׁחָקִים|clouds|Jer.51.9|n
קֵיצֵךְ|your summer fruit|Jer.48.32|n
קִנֶּךָ|your nest|Jer.49.16|n
וְצִיר|and an envoy|Jer.49.14|n
וָפַחַת|and pit|Jer.48.43|n
גֵּאֶה|proud|Jer.48.29|o
אִכָּר|a farmer|Jer.51.23|n
וְחוּט|and a line of|Jer.52.21|n
צֳרִי|balm|Jer.51.8|n
וְעָבְיוֹ|and its thickness|Jer.52.21|n
בְּחַגְוֵי|in the clefts of|Jer.49.16|n
וְהֹבַשְׁתִּי|and I will make dry|Jer.51.36|a
וְרֵיחוֹ|and its aroma|Jer.48.11|n
וַתָּחֹל|and it writhed|Jer.51.29|a
שֻׁדָּדָה|it will be devastated|Jer.48.1|a
תְּהִלָּת|praise|Jer.49.25|n
הַשּׁוֹדְדִים|the destroyers|Jer.51.48|o
וְאַלְמְנֹתֶיךָ|and your widows|Jer.49.11|n
זוֹרֵעַ|sower|Jer.50.16|o
צְעַקְנָה|cry out|Jer.49.3|a
וְנִדַּחְתֶּם|and you will be driven away|Jer.49.5|a
הִדִּיחוּ|they have driven away|Jer.50.17|a
יְרִיעוֹתֵיהֶם|their tent curtains|Jer.49.29|n
וּגְמַלֵּיהֶם|and their camels|Jer.49.29|n
הַקָּצִיר|the harvest|Jer.51.33|n
וָחָתָּה|and it will be shattered|Jer.48.1|a
וְהַחְתַּתִּי|and I will shatter|Jer.49.37|a
חַת|it will be shattered|Jer.50.2|a
וְהַחֲרִימוּהָ|and totally destroy it|Jer.50.26|a
וָחָתּוּ|and they will be shattered|Jer.50.36|a
הַחֲרִימוּ|totally destroy|Jer.51.3|a
חִתְּתָה|it will be shattered|Jer.51.56|a
וּבְתוּלָה|and young woman|Jer.51.22|n
וַיַּשִּׂיגוּ|and they overtook|Jer.52.8|a
בְּלָעַנִי|he swallowed me|Jer.51.34|a
מַכּוֹתֶהָ|its wounds|Jer.49.17|n
גִּלּוּלֶיהָ|its idols|Jer.50.2|n
מִנְּעוּרָיו|since its youth|Jer.48.11|n
חֲגֹרְנָה|gird yourselves|Jer.49.3|a
בַּחֻרֶיהָ|its young men|Jer.51.3|n
תִּקְשֹׁר|you will tie|Jer.51.63|a
וּבַגּוֹלָה|and in exile|Jer.48.11|n
וּבֻזָּזוּ|and they will be plundered|Jer.50.37|a
יְתֹמֶיךָ|your fatherless|Jer.49.11|n
וְשֹׁקֵט|and undisturbed|Jer.48.11|o
וְהִרְגִּיז|and to cause disquiet|Jer.50.34|a
הָאֹרְבִים|the ambushers|Jer.51.12|o
הַגְּבֹהִים|high|Jer.51.58|o
חֲרֹב|kill|Jer.50.21|o
חִרְבוּ|kill|Jer.50.27|a
בְּרִיחֶיהָ|its bars|Jer.51.30|n
וְהַחֲרַבְתִּי|and I will dry up|Jer.51.36|a
וְזֵרוּהָ|and they will winnow it|Jer.51.2|a
וְנִבְלֵיהֶם|and their jars|Jer.48.12|n
וְעֶדְרוֹ|and his flock|Jer.51.23|n
מִבְצָרָיִךְ|your strongholds|Jer.48.18|n
כְּפָעֳלָהּ|according to its deed|Jer.50.29|n
תְּבַצֵּר|it will fortify|Jer.51.53|a
וְצַפִּי|and watch|Jer.48.19|a
עֲשׁוּקִים|oppressed|Jer.50.33|o
כְּגֹרֶן|like a threshing floor|Jer.51.33|n
נֶאְשָׁם|we are guilty|Jer.50.7|a
הִנָּקְמוּ|avenge yourself|Jer.50.15|a
תַּגְבִּיהַ|you will make high|Jer.49.16|a
גַּלֵּיהֶם|their waves|Jer.51.55|n
הַסִּרוֹת|the pots|Jer.52.18|n
תְּכַחֵדוּ|you hide|Jer.50.2|a
כַּכְּפִרִים|like young lions|Jer.51.38|n
הַפְּקֻדֹּת|punishment|Jer.52.11|n
הַמִּזְרָקֹת|the bowls|Jer.52.18|n
הָרִמּוֹנִים|the pomegranates|Jer.52.23|n
אַצְבָּעוֹת|fingers|Jer.52.21|n
תִּדֹּמִּי|you will be silent|Jer.48.2|a
בֶּכִי|weeping|Jer.48.5|n
אֲיֵלִיל|I will wail|Jer.48.31|a
מִבְּכִי|more than the weeping of|Jer.48.32|n
סְפֹדְנָה|mourn|Jer.49.3|a
נִרְעֲשָׁה|it will quake|Jer.50.46|a
תִּדַּמּוּ|you be destroyed|Jer.51.6|a
כְּלִמָּה|ignominy|Jer.51.51|n
תִּצַּתְנָה|they will be kindled|Jer.49.2|a
יֹעִידֶנִּי|he will summon me|Jer.49.19|a
כְּעַתּוּדִים|like male goats|Jer.50.8|n
מִקֶּצֶף|from the wrath of|Jer.50.13|n
יוֹעִדֶנִּי|he will summon me|Jer.50.44|a
לְפִנָּה|for a corner|Jer.51.26|n
עַתּוּדִים|goats|Jer.51.40|n
יִצַּתּוּ|they will be kindled|Jer.51.58|a
כַּתַּנִּין|like sea monster|Jer.51.34|n
שְׁמֻעָה|new|Jer.49.23|n
נִקְמָתֵךְ|your vengeance|Jer.51.36|n
בַּשְּׁמוּעָה|at the report|Jer.51.46|n
וְיִגְעוּ|and they may labor|Jer.51.58|o
תִּתְנוֹדָד|you shook yourself|Jer.48.27|a
נָדוּ|they will take flight|Jer.50.3|a
וּפְלֵטִים|and escapees|Jer.50.28|n
הַכּוֹתֶרֶת|the capital|Jer.52.22|n
צְעִירֶיהָ|its servants|Jer.48.4|o
פְּסִלִים|idols|Jer.50.38|n
יְנַפֵּצוּ|they will smash|Jer.48.12|a
נִגְדְּעָה|it will be cut off|Jer.48.25|a
גְּרֻעָה|clipped|Jer.48.37|o
נִגְדַּע|it has been cut off|Jer.50.23|a
הַמִּשְׁמָר|the watch|Jer.51.12|n
וְשִׁנָּה|and he changed|Jer.52.33|a
בְּחֻמָּם|when they getting heated|Jer.51.39|o
הָרְחָבָה|broad|Jer.51.58|o
וּשְׁכֵנָיו|and its neighbors|Jer.49.10|n
וּשְׁכֵנֶיהָ|and its neighbors|Jer.49.18|n
עִצְּמוֹ|its he gnawed bones|Jer.50.17|a
שְׁכֵנֶיהָ|its neighbors|Jer.50.40|n
יִשְׁאָגוּ|they roar|Jer.51.38|a
הוּרַק|it has been poured|Jer.48.11|a
יָרִיקוּ|they will empty out|Jer.48.12|a
הַשְׁכִּירֻהוּ|make it drunk|Jer.48.26|a
וְגַאֲוָתוֹ|and its boastfulness|Jer.48.29|n
וַעֲמֹרָה|and Amorah|Jer.49.18|p
מְשַׁכֶּרֶת|making drunk|Jer.51.7|o
מְזִמָּתוֹ|his purpose|Jer.51.11|n
וְהִשְׁכַּרְתִּים|and I will make them drunk|Jer.51.39|a
וְהִשְׁכַּרְתִּי|and I will make drunk|Jer.51.57|a
מִזַּעֲקַת|from the cry of distress of|Jer.48.34|n
לִמְעוֹן|a habitation of|Jer.49.33|n
וּזְעָקָה|and a cry of distress|Jer.50.46|n
הָבֵרוּ|sharpen|Jer.51.11|a
וְגִלְגַּלְתִּיךָ|and I will roll you|Jer.51.25|a
מְקוֹרָהּ|its spring|Jer.51.36|n
הַמִּשְׂגָּב|the stronghold|Jer.48.1|n
בְּגַנָּבִים|among thieves|Jer.48.27|n
מִכַּרְמֶל|from garden-land|Jer.48.33|n
מְשׂוֹשִׂי|my joy|Jer.49.25|n
כָּאֲבִּרִים|like mighty|Jer.50.11|o
חָפְרָה|she will be abashed|Jer.50.12|a
וּבָאֵימִים|and in terrors|Jer.50.38|n
וּסְגָנִים|and officials|Jer.51.23|n
סְגָנֶיהָ|its officials|Jer.51.28|n
וּסְגָנֶיהָ|and its officials|Jer.51.57|n
מִיקָבִים|from wine presses|Jer.48.33|n
לְחֹרֶב|a desolation|Jer.49.13|n
הִשִּׁיא|it has deceived|Jer.49.16|a
שֹׁלְלֶיהָ|plunder it|Jer.50.10|o
תַּעֲלְזוּ|you are gloating|Jer.50.11|a
דָּשָׁה|threshing|Jer.50.11|o
לְמַכְאוֹבָהּ|for its pain|Jer.51.8|n
הִצִּיגַנִי|he set me down|Jer.51.34|a
וּשְׁאֵרִי|and my flesh|Jer.51.35|n
יַעֲלֹזוּ|they may celebrate|Jer.51.39|a
כְּכָרִים|like lambs|Jer.51.40|n
מִבְטֶחָם|their trust|Jer.48.13|n
הַשְּׂחֹק|the laughing stock|Jer.48.27|n
וְצִמְדּוֹ|and his team|Jer.51.23|n
כְּעֶגְלָה|like a heifer|Jer.50.11|n
הִתְגָּרִית|you engaged in strife|Jer.50.24|a
הֲמָמַנִי|he confused me|Jer.51.34|a
וְהִתְשׁוֹטַטְנָה|and run to and fro|Jer.49.3|a
אַרְגִּיעָה|I will act in a moment|Jer.49.19|o
הִרְגִּיעַ|to give rest to|Jer.50.34|a
אַרְגִּעָה|I will act in a moment|Jer.50.44|o
שְׂרֵפָה|burning|Jer.51.25|n
וּמִבְחַר|and the choicest of|Jer.48.15|n
וּמִקְוֵה|and the hope of|Jer.50.7|n
סָלּוּהָ|pile it up|Jer.50.26|a
וְלִמְחִתָּה|and an object of terror|Jer.48.39|n
וְהַמְּצָדוֹת|and the strongholds|Jer.48.41|n
וְקָדְקֹד|and the scalp of|Jer.48.45|n
עֲרֵמִים|heaps|Jer.50.26|n
זָדוֹן|arrogance|Jer.50.32|n
וּמְדֻקָּרִים|and pierced through|Jer.51.4|o
וְהַמַּעְבָּרוֹת|and the fords|Jer.51.32|n
וְסָפַק|and it will splash|Jer.48.26|a
פָּחַת|a ravine|Jer.48.28|n
מִסְתָּרָיו|its hiding places|Jer.49.10|n
פְּזוּרָה|scattered|Jer.50.17|o
זָדָה|it has defied proudly|Jer.50.29|a
בַּשִּׁבְיָה|in captivity|Jer.48.46|n
בַּגְּדֵרוֹת|among the walls|Jer.49.3|n
וְתִצְהֲלוּ|so you may neigh|Jer.50.11|o
וְכִידֹן|and javelin|Jer.50.42|n
וִיבֹקְקוּ|and they may lay waste|Jer.51.2|o
כַּיֶּלֶק|like locust|Jer.51.14|n
כְּיֶלֶק|like a locust|Jer.51.27|n
הָאֲגַמִּים|the reed-marshes|Jer.51.32|n
וְיָעֵפוּ|and they will grow weary|Jer.51.64|a
בְּצִירֵךְ|your grape harvest|Jer.48.32|n
שְׁלֵיו|at ease|Jer.49.31|o
יָקֹשְׁתִּי|I set a trap|Jer.50.24|a
לִמְשַׁמּוֹת|wastes|Jer.48.34|n
נִסְרְחָה|it has been corrupted|Jer.49.7|a
וּשְׁרֵקָה|and a hissing|Jer.51.37|n
וְרֻם|and the loftiness of|Jer.48.29|n
כַּחֲלִלִים|like flutes|Jer.48.36|n
כַּחֲלִילִים|like flutes|Jer.48.36|n
עוֹלֵלוֹת|gleanings|Jer.49.9|n
דְּאָגָה|anxiety|Jer.49.23|n
יִנְהֲרוּ|they will stream|Jer.51.44|a
תִּשְׁקַע|it will sink|Jer.51.64|a`,
`הָאוֹפַנִּים|the wheels|Ezk.1.16|n
שַׂקִּים|sackcloth|Ezk.7.18|n
מְרִי|rebellion|Ezk.2.5|n
שְׁפָטִים|judgments|Ezk.5.10|n
גִּלּוּלֵיהֶם|their idols|Ezk.6.5|n
רֶשַׁע|wickedness|Ezk.7.11|n
עָוֶל|injustice|Ezk.3.20|n
גִּלּוּלֵיכֶם|your idols|Ezk.6.4|n
רַעַשׁ|rumbling|Ezk.3.12|n
וְנֹגַהּ|and brightness|Ezk.1.4|n
וּמְשַׁמָּה|and a waste|Ezk.6.14|n
הַבִּקְעָה|the plain|Ezk.3.22|n
נִשְׁבּוּ|they have been taken captive|Ezk.6.9|a
עֵגֶל|a calf|Ezk.1.7|n
מֹאזְנֵי|the scales of|Ezk.5.1|n
יֶחְדָּלוּ|they will refrain|Ezk.2.5|a
צִדְּךָ|your side|Ezk.4.4|n
עֲבוֹתִים|ropes|Ezk.3.25|n
הִזְהַרְתּוֹ|you have warned him|Ezk.3.18|a
עִמְקֵי|deep of|Ezk.3.5|o
בַּדֶּבֶר|by pestilence|Ezk.5.12|n
בְּקִנְאָתִי|in my jealousy|Ezk.5.13|n
לָאֲפִיקִים|to the ravines|Ezk.6.3|n
רֵיחַ|an odor of|Ezk.6.13|n
חֲזָקִים|hard|Ezk.3.8|o
תְּרַפֶּינָה|they let drop|Ezk.1.24|a
וְכִבְדֵי|and heavy of|Ezk.3.5|o
יִתְאַבָּל|he mourn|Ezk.7.12|a
וְצַרְתָּ|and you will lay siege|Ezk.4.3|a
בָּאוֹפַנִּים|in the wheels|Ezk.1.20|n
וּצְבִי|and the beauty of|Ezk.7.20|n
פְּרֻדוֹת|spread out|Ezk.1.11|o
וְנִגְדְּעוּ|and they will be cut down|Ezk.6.6|a
הֵקִיץ|it has awakened|Ezk.7.6|a
וְתִשְׁעִים|and ninety|Ezk.4.5|o
לָרָקִיעַ|the expanse|Ezk.1.25|n
הַשְּׂמָאלִי|left|Ezk.4.4|o
וּטְרֵפָה|and a torn animal|Ezk.4.14|n
חַמָּנֵיכֶם|your incense altars|Ezk.6.4|n
בִּמְשׂוּרָה|by measure|Ezk.4.11|n
הֹוָה|disaster|Ezk.7.26|n
תִּרְפֶּינָה|they will drop|Ezk.7.17|a
וְחָגְרוּ|and they will gird themselves|Ezk.7.18|a
נִיחֹחַ|soothing|Ezk.6.13|n
אֱזָרֶה|I will disperse|Ezk.5.12|a
עֶבְרַת|the fury of|Ezk.7.19|n
מֵרִשְׁעוֹ|from his wickedness|Ezk.3.19|n
נֶשֶׁר|an eagle|Ezk.1.10|n
עַזִּים|mighty|Ezk.7.24|o
וְהִזְהַרְתָּ|and you will warn|Ezk.3.17|a
לְהַזְהִיר|to warn|Ezk.3.18|o
הִזְהַרְתָּ|you have warned|Ezk.3.19|a
הַהִין|hin|Ezk.4.11|n
וְגֹבַהּ|and height|Ezk.1.18|n
וּבִדְאָגָה|and in anxiety|Ezk.4.16|n
פַּלָּצוּת|shuddering|Ezk.7.18|n
חַדָּה|sharp|Ezk.5.1|o
יְחֶזְקֵאל|Yechezkel|Ezk.1.3|p
יֶחְדָּל|let him refrain|Ezk.3.27|a
וְחִזְקֵי|and hard of|Ezk.2.4|o
חִזְקֵי|hard of|Ezk.3.7|o
כִּדְבַשׁ|like honey|Ezk.3.3|n
יֹאבוּ|they will be willing|Ezk.3.7|a
אֹבִים|willing|Ezk.3.7|o
אַדְבִּיק|I will make stick|Ezk.3.26|a
חִצֵּי|the arrows of|Ezk.5.16|n
בְּמִשְׁקָל|by weight|Ezk.4.16|n
וְדֶבֶר|and pestilence|Ezk.5.17|n
וְהַדֶּבֶר|and pestilence|Ezk.7.15|n
וּנְבֵלָה|and a carcass|Ezk.4.14|n
מִנְּעוּרַי|since my youth|Ezk.4.14|n
וְיִרְאָה|and fear|Ezk.1.18|n
וַתֶּמֶר|and it has rebelled against|Ezk.5.6|a
מוֹשְׁבוֹתֵיכֶם|your dwelling places|Ezk.6.6|n
מוֹשְׁבוֹתֵיהֶם|their dwelling places|Ezk.6.14|n
וְאָחוֹר|and back|Ezk.2.10|n
חָרוֹן|anger|Ezk.7.12|n
חֲרוֹנִי|my anger|Ezk.7.14|n
יֶחֶרְבוּ|they may be waste|Ezk.6.6|a
תִּזְרֶה|you will disperse|Ezk.5.2|a
בְּהִזָּרוֹתֵיכֶם|when you are dispersed|Ezk.6.8|o
תִּבָּהַלְנָה|they will be terrified|Ezk.7.27|a
קְשֵׁי|stern of|Ezk.2.4|o
וּקְשֵׁי|and stern of|Ezk.3.7|o
וְנִמְחוּ|and they will be wiped out|Ezk.6.6|a
פָּרַח|it has budded|Ezk.7.10|a
מַשִּׁיקוֹת|touching closely|Ezk.3.13|o
וְיֶאְשְׁמוּ|and they may be held guilty|Ezk.6.6|o
הֹמוֹת|moaning|Ezk.7.16|o
מִצִּדְּךָ|from your side|Ezk.4.8|n
צִדֶּךָ|your side|Ezk.4.8|n
וּמֵעֶיךָ|and your inward parts|Ezk.3.3|n
וּמֵעֵיהֶם|and their inward parts|Ezk.7.19|n
צְפוּנִי|my treasured|Ezk.7.22|o
כְּיוֹנֵי|like the doves of|Ezk.7.16|n
חִטִּין|wheat|Ezk.4.9|n
וּמַאֲכָלְךָ|and your food|Ezk.4.10|n
חֹבְרֹת|touching|Ezk.1.9|o
חֹבְרוֹת|touching|Ezk.1.11|o
שִׁקּוּצַיִךְ|your detestable things|Ezk.5.11|n
וּבְתֹכְחוֹת|and with the rebukes of|Ezk.5.15|n
וּשְׁמֻעָה|and report|Ezk.7.26|n
וּפָלְטוּ|and they will escape|Ezk.7.16|a
מָרְדוּ|they have rebelled|Ezk.2.3|a
מְצוֹר|the siege of|Ezk.4.7|n
מְצוּרֶךָ|your siege|Ezk.4.8|n
הַמָּצוֹר|the siege|Ezk.5.2|n
סְעָרָה|storm|Ezk.1.4|n
פְּלִיטֵיכֶם|your escapees|Ezk.6.9|n
פְּלִיטֵיהֶם|their escapees|Ezk.7.16|n
יַחְסְרוּ|they may lack|Ezk.4.17|a
אֶגְרַע|I will shave|Ezk.5.11|a
הַנֹּגַהּ|the brightness|Ezk.1.28|n
וְחַקּוֹתָ|and you will inscribe|Ezk.4.1|a
זְקָנֶךָ|your beard|Ezk.5.1|n
כְּגַחֲלֵי|like the coals of|Ezk.1.13|n
קִנִים|lamentations|Ezk.2.10|n
חִכֶּךָ|your palate|Ezk.3.26|n
רָקִיעַ|an expanse|Ezk.1.22|n
פְּצֵה|open|Ezk.2.8|a
לְרִשְׁעָה|to wickedness|Ezk.5.6|n
עֶדְיוֹ|its ornament|Ezk.7.20|n
גְּוִיֹתֵיהֶנָה|their bodies|Ezk.1.11|n
הַלַּפִּדִים|torches|Ezk.1.13|n
וְגַבֵּיהֶן|and their rims|Ezk.1.18|n
וְגַבֹּתָם|and their rims|Ezk.1.18|n
גְּוִיֹּתֵיהֶם|their bodies|Ezk.1.23|n
מֵצַח|forehead|Ezk.3.7|n
מִצְחֲךָ|your forehead|Ezk.3.8|n
מִצְחָם|their forehead|Ezk.3.8|n
מִצְחֶךָ|your forehead|Ezk.3.9|n
תַּעַר|the razor of|Ezk.5.1|n
מַרְאוֹת|the visions of|Ezk.1.1|n
לְבֵנָה|a brick|Ezk.4.1|n
כְּשָׁמִיר|like diamond|Ezk.3.9|n
וּרְקַע|and stamp|Ezk.6.11|a
הַזָּדוֹן|arrogance|Ezk.7.10|n
הַמִּמְכָּר|the thing sold|Ezk.7.13|n
וְנֶאֱלַמְתָּ|and you will be dumb|Ezk.3.26|a
צָץ|it has blossomed|Ezk.7.10|a
רִבְעֵיהֶן|their sides|Ezk.1.17|n
הַקֶּרַח|frost|Ezk.1.22|n
וְעֻגַת|and a bread cake of|Ezk.4.12|n
בָּאוּר|in the fire|Ezk.5.2|n
וְנָקֹטּוּ|and they will loathe|Ezk.6.9|a
פָּרִיצִים|robbers|Ezk.7.22|n`,
`הַפְּנִימִית|inner|Ezk.8.16|o
חָזוֹן|vision|Ezk.12.22|n
וּדְמוּת|and the likeness of|Ezk.10.21|n
שִׁקּוּצֵיהֶם|their detestable things|Ezk.11.21|n
גִּלּוּלֵי|the idols of|Ezk.8.10|n
הַמָּשָׁל|the proverb|Ezk.12.22|n
תָּחוֹס|it will look with compassion|Ezk.8.18|a
תָּפֵל|whitewash|Ezk.13.10|n
וְזֵרִיתִי|and I will disperse|Ezk.12.15|a
תַּבְנִית|the form of|Ezk.8.3|n
גִּלּוּלָיו|his idols|Ezk.14.4|n
קוֹמָה|stature|Ezk.13.18|n
וְהָאוֹפַנִּים|and the wheels|Ezk.10.12|n
מָתְנָיו|his hips|Ezk.8.2|n
הַקַּדְמוֹנִי|eastern|Ezk.10.19|o
וּמִכְשׁוֹל|and the stumbling block of|Ezk.14.3|n
בָּעֲלָטָה|in the darkness|Ezk.12.6|n
לְהַכְעִיסֵנִי|to provoke to anger me|Ezk.8.17|o
מוֹפֵת|a sign|Ezk.12.6|n
אוֹפַן|a wheel|Ezk.10.9|n
הָאוֹפָן|the wheel|Ezk.10.6|n
יָתֵד|a peg|Ezk.15.3|n
עֲלִילוֹתָם|their practices|Ezk.14.22|n
אָרִיק|I will draw|Ezk.12.14|a
לְמַשְׁחִית|to destruction|Ezk.9.6|n
אֶלְגָּבִישׁ|hail|Ezk.13.11|n
וְגֶשֶׁם|and rain|Ezk.13.13|n
הָאוֹפַן|the wheel|Ezk.10.10|n
סַפִּיר|sapphire|Ezk.10.1|n
חָזוּ|they have seen|Ezk.13.6|a
תְּבַקֵּעַ|it will break through|Ezk.13.11|a
בְּמָתְנָיו|at his hips|Ezk.9.2|n
הַקִּנְאָה|jealousy|Ezk.8.3|n
אֲחֹרֵיהֶם|their backs|Ezk.8.16|n
אֶחְמֹל|I will show pity|Ezk.8.18|a
תִּמָּשֵׁךְ|it will be postponed|Ezk.12.25|a
לְעֻמָּתָם|close by them|Ezk.10.19|n
סְעָרוֹת|tempests|Ezk.13.11|n
מְצֹדְדוֹת|hunting|Ezk.13.20|o
לַגַּלְגַּל|the wheel|Ezk.10.2|n
חֲתָר|dig|Ezk.8.8|a
סֵמֶל|the idol of|Ezk.8.3|n
הַזְּמוֹרָה|the branch|Ezk.8.17|n
וּמִקְסַם|and the divination of|Ezk.12.24|n
וָדֶבֶר|and pestilence|Ezk.14.21|n
בְּגִלּוּלֵיהֶם|by their idols|Ezk.14.5|n
וְהָרַסְתִּי|and I will tear down|Ezk.13.14|a
תֶּחֱרַבְנָה|they will be waste|Ezk.12.20|a
מִמְּלֹאָהּ|from its fullness|Ezk.12.19|n
הַחִיצֹנָה|outer|Ezk.10.5|o
בִּמְצוּדָתִי|in my hunting net|Ezk.12.13|n
וּלְמַטָּה|and downwards|Ezk.8.2|o
גַּחֲלֵי|the coals of|Ezk.10.2|n
הָרָקִיעַ|the expanse|Ezk.10.1|n
בְּמַרְאוֹת|in the visions of|Ezk.8.3|n
גָּדֵר|a wall|Ezk.13.5|n
רִבְעֵיהֶם|their sides|Ezk.10.11|n
לְרָחֳקָה|to be far|Ezk.8.6|o
רַחֲקוּ|be distant|Ezk.11.15|a
הִרְחַקְתִּים|I have removed far them away|Ezk.11.16|a
חֲזִיתֶם|you have seen|Ezk.13.7|a
וַחֲזִיתֶם|and you have seen|Ezk.13.8|a
וְהַחֹזִים|and who saw|Ezk.13.16|o
וּבִקַּעְתִּי|and I will make break out|Ezk.13.13|a
וּמִדָּבֶר|and from pestilence|Ezk.12.16|n
וּמִמָּתְנָיו|and from his hips|Ezk.8.2|n
תַּחְמֹלוּ|you show pity|Ezk.9.5|a
וְיִחֲלוּ|and they have waited|Ezk.13.6|a
וְלִמְשָׁלִים|and into bywords|Ezk.14.8|n
בְּחַדְרֵי|in the rooms of|Ezk.8.12|n
מוֹפֶתְכֶם|your sign|Ezk.12.11|n
לְפֹרְחוֹת|for birds|Ezk.13.20|o
לְפֹרְחֹת|for birds|Ezk.13.20|o
לִמְעָל|by acting unfaithfully|Ezk.14.13|o
וּזְרֹק|and sprinkle|Ezk.10.2|a
אוֹפַנִּים|wheels|Ezk.10.9|n
אוֹפַנֵּיהֶם|their wheels|Ezk.10.12|n
לָאוֹפַנִּים|to the wheels|Ezk.10.13|n
הֶחָזוֹן|the vision|Ezk.12.27|n
קְצוֹתָיו|its ends|Ezk.15.4|n
הַמַּקְנֶה|which provokes to jealousy|Ezk.8.3|o
לְסִיר|a pot|Ezk.11.11|n
יַאַרְכוּ|they are long|Ezk.12.22|a
שֹׁטֵף|overflowing|Ezk.13.13|o
שִׁקּוּצֶיהָ|its detestable things|Ezk.11.18|n
פִּתֵּיתִי|I have deceived|Ezk.14.9|a
כְּמוֹצָאֵי|like the goings out of|Ezk.12.4|n
לִתְלוֹת|to hang|Ezk.15.3|o
נָשֶׁר|an eagle|Ezk.10.14|n
תָּחֹס|let it look with compassion|Ezk.9.5|a
וְשִׁכְּלָתָּה|and it will make it childless|Ezk.14.15|a
עֶזְרוֹ|his help|Ezk.12.14|n
לְכָלָה|for complete destruction|Ezk.13.13|n
לִמְצוּדָה|prey|Ezk.13.21|n
וְהַקֹּסְמִים|and who divine|Ezk.13.9|o
תִּקְסַמְנָה|you will divine|Ezk.13.23|a
בַּפְּרָצוֹת|in the breaches|Ezk.13.5|n
יְסֹדוֹ|its foundation|Ezk.13.14|n
לְצוֹדֵד|to hunt|Ezk.13.18|o
תְּצוֹדֵדְנָה|you will hunt|Ezk.13.18|a
רֶמֶשׂ|creeping thing|Ezk.8.10|n
וּבִכְתָב|and in the register of|Ezk.13.9|n
בְּכַזֶּבְכֶם|when you speak falsehood|Ezk.13.19|o
שְׁפָטַי|my judgments|Ezk.14.21|n
וּבִפְתוֹתֵי|and for the fragments of|Ezk.13.19|n
גְּאֻלָּתֶךָ|your redemption|Ezk.11.15|n
מִצְחוֹת|the foreheads of|Ezk.9.4|n
הַנֶּאֱנָחִים|who sigh|Ezk.9.4|o
וְגַבֵּהֶם|and their backs|Ezk.10.12|n
טָחִים|plastering|Ezk.13.10|o
טָחֵי|plasterers of|Ezk.13.11|o
טַחְתֶּם|you plastered|Ezk.13.14|a
וּבַטָּחִים|and on plastered|Ezk.13.15|o
הַטָּחִים|those plastered|Ezk.13.15|o
שֶׁקֶץ|detestable thing|Ezk.8.10|n
הַגַּלְגַּל|the wheel|Ezk.10.13|n
וַתִּגְדְּרוּ|and you have walled up|Ezk.13.5|a
וְיִנָּזֵר|so he may separate himself|Ezk.14.7|o
נָחָר|it is charred|Ezk.15.4|a
וַיֵּחָר|and it has been charred|Ezk.15.5|a
וָאֶחְתֹּר|and I dug|Ezk.8.8|a
חָתַרְתִּי|I dug|Ezk.12.7|a
הִכְאַבְתִּיו|I caused pain him|Ezk.13.22|a
כְּשֻׁעָלִים|like foxes|Ezk.13.4|n
מַשְׂכִּיתוֹ|his carved image|Ezk.8.12|n
חָפְנֶיךָ|your cupped hands|Ezk.10.2|n
חָפְנֵי|the cupped hands of|Ezk.10.7|n
וַיֵּרֹמּוּ|and they rose|Ezk.10.15|a
יֵרוֹמּוּ|they rose|Ezk.10.17|a
וַיֵּרוֹמּוּ|and they rose|Ezk.10.19|a
בִּדְאָגָה|in anxiety|Ezk.12.19|n`,
`קִינָה|a lamentation|Ezk.19.1|n
סֹלְלָה|a mound|Ezk.17.17|n
שְׁתוּלָה|planted|Ezk.17.8|o
טֶרֶף|prey|Ezk.19.3|n
גָּבֹהַ|high|Ezk.17.22|o
מָעַל|he has acted unfaithfully|Ezk.17.20|a
כּוּר|a furnace|Ezk.22.18|n
וְתַרְבִּית|and interest|Ezk.18.8|n
תֵּימָנָה|to the south|Ezk.21.2|n
זַעְמִי|my indignation|Ezk.21.36|n
אֲגַפָּיו|his troops|Ezk.17.21|n
לְגֶפֶן|a vine|Ezk.17.6|n
וַיַּמְרוּ|and they rebelled|Ezk.20.8|a
הוּחַדָּה|it has been sharpened|Ezk.21.14|a
עַוָּה|a ruin|Ezk.21.32|n
תִּיבָשׁ|it will wither|Ezk.17.9|a
צִפּוֹר|bird|Ezk.17.23|n
זִמָּה|licentiousness|Ezk.22.9|n
זָעַם|indignation|Ezk.22.24|n
צִמְחָהּ|its growth|Ezk.17.9|n
לְחֹל|and a profane thing|Ezk.22.26|o
בָּרֵא|make|Ezk.21.24|a
הֶחֱרִיב|it laid waste|Ezk.19.7|a
לְהָכִיל|to contain|Ezk.21.33|o
עָשְׁקוּ|they have oppressed|Ezk.22.29|a
וְשָׁרָשָׁיו|and its roots|Ezk.17.6|n
גָּזָל|he has robbed|Ezk.18.12|a
שִׁקּוּצֵי|the detestable things of|Ezk.20.7|n
לִטְרָף|to tear|Ezk.19.3|o
כַּעַס|the provocation of|Ezk.20.28|n
עֲלִילוֹתֵיכֶם|your practices|Ezk.20.43|n
בְּשַׁחְתָּם|in their pit|Ezk.19.4|n
טָרֶף|prey|Ezk.22.25|n
לְרָעֵב|to hungry|Ezk.18.7|o
הוֹנָה|he has oppressed|Ezk.18.12|a
הוֹנוּ|they have maltreated|Ezk.22.7|a
וְהַטֵּף|and prophesy|Ezk.21.2|a
שָׁפָל|low|Ezk.17.24|o
בְּגָבְהוֹ|by its height|Ezk.19.11|n
בַּעֹשֶׁק|with oppression|Ezk.22.7|n
לְמִכְשׁוֹל|a stumbling block|Ezk.18.30|n
מְרוּטָה|polished|Ezk.21.14|o
מֹרָטָּה|it has been polished|Ezk.21.15|a
בַּנֶּשֶׁךְ|for interest|Ezk.18.8|n
נֶשֶׁךְ|interest|Ezk.18.17|n
וְנָפַחְתִּי|and I will blow|Ezk.22.21|a
חָמְסוּ|they have done violence to|Ezk.22.26|a
מִגֻּרֶיהָ|of her cubs|Ezk.19.3|n
בַּחַחִים|with hooks|Ezk.19.4|n
מַטָּעָהּ|its planting|Ezk.17.7|n
וּבְדִיל|and tin|Ezk.22.18|n
וּבְגִלּוּלֵיהֶם|and by their idols|Ezk.20.18|n
חָרָשֵׁי|the craftsmen of|Ezk.21.36|n
טֹרֵף|tearing|Ezk.22.25|o
חִידָה|a riddle|Ezk.17.2|n
וּמְשֹׁל|and speak a parable|Ezk.17.2|a
וְרִשְׁעַת|and the wickedness of|Ezk.18.20|n
גָּזֵל|robbery|Ezk.22.29|n
גְּזֵלָה|robbery|Ezk.18.7|n
וּנְקֹטֹתֶם|and you will loathe|Ezk.20.43|a
תִּיבַשׁ|it will wither|Ezk.17.10|a
הוֹבַשְׁתִּי|I make dry|Ezk.17.24|a
לְיַעַר|to the forest of|Ezk.21.3|n
אַלְמְנוֹתָיו|its widows|Ezk.19.7|n
אֶרְצֵם|I will accept them|Ezk.20.40|a
אַלְמְנוֹתֶיהָ|its widows|Ezk.22.25|n
נִבְרֵאת|you were created|Ezk.21.35|a
חֹזִים|seeing|Ezk.22.28|o
מֵעָוֶל|from injustice|Ezk.18.8|n
בְּעַוְלוֹ|for his injustice|Ezk.18.26|n
מִמְּדִינוֹת|from provinces|Ezk.19.8|n
וְהֵפֵר|and he will break|Ezk.17.15|a
הַגִּלּוּלִים|the idols|Ezk.18.12|n
וּבְגִלּוּלֵי|and by the idols of|Ezk.20.7|n
וּבְגִלּוּלֵיכֶם|and by your idols|Ezk.20.39|n
וּבְגִלּוּלַיִךְ|and by your idols|Ezk.22.4|n
וּבָזָה|and he despised|Ezk.17.18|a
בָּזִית|you have despised|Ezk.22.8|a
נִיחוֹחֵיהֶם|their soothing|Ezk.20.28|n
הִבְדִּילוּ|they have made a distinction|Ezk.22.26|a
פְּשַׁעְתֶּם|you have transgressed|Ezk.18.31|a
נוֹחֲלָה|she waited|Ezk.19.5|a
וְהַגָּבֹהַ|and the exalted|Ezk.21.31|o
וּלְזָרוֹת|and to disperse|Ezk.20.23|o
מְשָׁלִים|parables|Ezk.21.5|n
וְזֵרִיתִיךְ|and I will disperse you|Ezk.22.15|a
וְהִפְרַחְתִּי|and I make sprout|Ezk.17.24|a
עָשַׁק|he has extorted|Ezk.18.18|a
בְּמַעֲלָם|when they acted unfaithfully|Ezk.20.27|o
טֻמְאָתֵךְ|your uncleanness|Ezk.22.15|n
בְּאָלָה|in an oath|Ezk.17.13|n
אָלָתוֹ|his oath|Ezk.17.16|n
אָלָתִי|my oath|Ezk.17.19|n
אָשַׁמְתְּ|you have become guilty|Ezk.22.4|a
הִגְבַּהְתִּי|I raise up|Ezk.17.24|a
תִּקְוָתָהּ|her hope|Ezk.19.5|n
וַתִּגְבַּהּ|and it was lofty|Ezk.19.11|a
כַּלָּתוֹ|his daughter-in-law|Ezk.22.11|n
וַיִּצְמַח|and it sprouted|Ezk.17.6|a
שָׁרֳשֶׁיהָ|its roots|Ezk.17.7|n
שָׁרָשֶׁיהָ|its roots|Ezk.17.9|n
מִשָּׁרָשֶׁיהָ|from its roots|Ezk.17.9|n
כְּפִרִים|young lions|Ezk.19.2|n
הִשְׁפַּלְתִּי|I bring low|Ezk.17.24|a
הַשְׁפִּיל|to bring low|Ezk.21.31|o
יִגְזֹל|he robbed|Ezk.18.7|a
גָּזַל|he has robbed|Ezk.18.18|a
רָבָצָה|she lay down|Ezk.19.2|a
וְהֵילֵל|and wail|Ezk.21.17|a
וְגָזְלוּ|and they have robbed|Ezk.22.29|a
מַצִּית|about to kindle|Ezk.21.3|o
בְּזִמָּה|in wickedness|Ezk.22.11|n
מַעֲלוֹ|his unfaithfulness|Ezk.17.20|n
בְּמַעֲלוֹ|for his unfaithfulness|Ezk.18.24|n
הֶעְלִימוּ|they have hidden|Ezk.22.26|a
יְנַתֵּק|it will pull up|Ezk.17.9|a
חָבָל|he has taken as pledge|Ezk.18.16|a
נָשִׂישׂ|we will rejoice|Ezk.21.15|a
הַנֶּשֶׁר|the eagle|Ezk.17.3|n
וַיַּסִּיכוּ|and they poured out|Ezk.20.28|a
טֹרְפֵי|tearing|Ezk.22.27|o
תַּרְתִּי|I had selected|Ezk.20.6|a
הָעֲטָרָה|the crown|Ezk.21.31|n
רִשְׁתָּם|their net|Ezk.19.8|n
וַתֻּתַּשׁ|and it was plucked up|Ezk.19.12|a
וְנָמֵס|and it will melt|Ezk.21.12|a
לְבָרָק|for lightning|Ezk.21.20|n
לְהַנְתִּיךְ|to melt|Ezk.22.20|o
וְהִתַּכְתִּי|and I will melt|Ezk.22.20|a
וְנִתַּכְתֶּם|and you will be melted|Ezk.22.21|a
תֻּתְּכוּ|you will be melted|Ezk.22.22|a
לִקְסָם|to divine|Ezk.21.26|o
שׁוֹאֵג|roaring|Ezk.22.25|o
יוֹנֶה|he oppressed|Ezk.18.7|a
לַהֶבֶת|the flame of|Ezk.21.3|n
בַּפֶּרֶץ|in the breach|Ezk.22.30|n
יִתָּכֵנוּ|they are correct|Ezk.18.25|a
יִתָּכְנּוּ|they are correct|Ezk.18.29|a
וּבָרוֹתִי|and I will purge|Ezk.20.38|a
רֹכְלִים|traders|Ezk.17.4|o
שִׁפְלַת|low of|Ezk.17.6|o
וְצָמָא|and thirst|Ezk.19.13|n
בְּמַתְּנוֹתָם|by their gifts|Ezk.20.26|n
מַתְּנֹתֵיכֶם|your gifts|Ezk.20.31|n
בְּמַתְּנוֹתֵיכֶם|by your gifts|Ezk.20.39|n
דָּרוֹם|south|Ezk.21.2|n
לָמוּג|to melt|Ezk.21.20|o
הַשָּׁפָלָה|the lowly|Ezk.21.31|o
וִיקָר|and precious thing|Ezk.22.25|n
מְמַשֵּׁל|making a parable|Ezk.21.5|o
וַתְּבַצְּעִי|and you have made unjust gain|Ezk.22.12|a
בְּצֹעַ|to make unjust gain|Ezk.22.27|o
מַשְׂאוֹתֵיכֶם|your gifts|Ezk.20.40|n
בַּתְּרָפִים|by the teraphim|Ezk.21.26|o
לְבִיָּא|a lioness|Ezk.19.2|n
לְמָרְטָה|to polish|Ezk.21.16|o
הַמִּכְשֹׁלִים|the stumblings|Ezk.21.20|n
בַּכָּבֵד|at the liver|Ezk.21.26|n
אָפִיחַ|I will blow|Ezk.21.36|a
הֵאָנַח|groan|Ezk.21.11|a
תֵּאָנַח|you will groan|Ezk.21.11|a
נֶאֱנָח|groaning|Ezk.21.12|o
תַּעְרָהּ|its sheath|Ezk.21.35|n
הָרִקְמָה|variegated plumage|Ezk.17.3|n
פֶּטֶר|the firstborn of|Ezk.20.26|n
טֶבַח|a slaughter|Ezk.21.15|n
לְטָבַח|for slaughtering|Ezk.21.20|n
הַמִּצְנֶפֶת|the turban|Ezk.21.31|n
לְטֶבַח|for slaughter|Ezk.21.33|n
הַמְּהוּמָה|turmoil|Ezk.22.5|n
לָפַחַת|to blow|Ezk.22.20|o
טָחוּ|they have plastered|Ezk.22.28|a
מְגוּרֵיהֶם|their sojournings|Ezk.20.38|n
טְבֹחַ|to slaughter|Ezk.21.15|o
קָסֶם|divination|Ezk.21.26|n
הַקֶּסֶם|the divination|Ezk.21.27|n
וְכִנַּסְתִּי|and I will gather|Ezk.22.21|a
וְשָׁתַלְתִּי|and I will plant|Ezk.17.22|a
אֶשְׁתֳּלֶנּוּ|I will plant it|Ezk.17.23|a
הִתְפָּרְקוּ|they were torn off|Ezk.19.12|a
וְכִהֲתָה|and it will grow faint|Ezk.21.12|a
סְפֹק|slap|Ezk.21.17|a
וְדָלִיּוֹתָיו|and its branches|Ezk.17.7|n
דָּלִיֹּתָיו|its branches|Ezk.19.11|n
לְסִיג|dross|Ezk.22.18|n
סִגִים|dross|Ezk.22.18|n
לְסִגִים|dross|Ezk.22.19|n
סֹרַחַת|spreading|Ezk.17.6|o
פֹּארוֹת|boughs|Ezk.17.6|n
גּוּרֶיהָ|her cubs|Ezk.19.2|n
שַׁאֲגָתוֹ|its roaring|Ezk.19.7|n
בַּמְּצֹדוֹת|in strongholds|Ezk.19.9|n
כִּזְאֵבִים|like wolves|Ezk.22.27|n
לָח|moist|Ezk.17.24|o
פָּרִיץ|violent|Ezk.18.10|n
גְּזֵלוֹת|robberies|Ezk.18.12|n
וּגְזֵלָה|and robbery|Ezk.18.16|n
גֵּזֶל|the robbery of|Ezk.18.18|n
לַח|moist|Ezk.21.3|o`,
`צְבִי|the beauty of|Ezk.25.9|n
אִיִּים|islands|Ezk.27.3|n
לִשְׁמָמָה|a desolation|Ezk.29.9|n
מַעֲרָבֵךְ|your merchandise|Ezk.27.9|n
תְּהוֹם|deep|Ezk.26.19|n
הַמֶּרִי|rebellion|Ezk.24.3|n
דָּיֵק|a siege-wall|Ezk.26.8|n
מַחְמַד|the desire of|Ezk.24.16|n
מָשָׁל|a parable|Ezk.24.3|n
מָעוֹז|the stronghold of|Ezk.30.15|n
הָאִיִּים|the islands|Ezk.26.15|n
לְמוֹרָשָׁה|to a possession|Ezk.25.4|n
הֶאָח|aha|Ezk.25.3|o
תְּכֵלֶת|blue|Ezk.27.7|n
נִקְמָתִי|my vengeance|Ezk.25.14|n
סֹחַרְתֵּךְ|your trader|Ezk.27.12|o
רֹכְלָיִךְ|your traders|Ezk.27.13|o
דְּגַת|the fish of|Ezk.29.4|n
בַּלָּהוֹת|terrors|Ezk.26.21|n
מַפַּלְתֵּךְ|your downfall|Ezk.26.15|n
עִזְבוֹנָיִךְ|your wares|Ezk.27.12|n
חֶלְאָתָהּ|its rust|Ezk.24.11|n
יֹפִי|beauty|Ezk.27.3|n
שְׁפָלָה|lowly|Ezk.29.14|o
וְעוֹפֶרֶת|and lead|Ezk.27.12|n
שָׂפָם|a moustache|Ezk.24.17|n
חַלְחָלָה|anguish|Ezk.30.4|n
לִרְגָעִים|to moments|Ezk.26.16|n
סָלַע|rock|Ezk.24.8|n
עַוְלָתָה|unrighteousness|Ezk.28.15|n
וְהָרְסוּ|and they will tear down|Ezk.26.4|a
וְנֶהֶרְסוּ|and they will be torn down|Ezk.30.4|a
לְהַחֲרִיד|to make tremble|Ezk.30.9|o
חֲרָמִים|nets|Ezk.26.5|n
לְמוֹפֵת|a sign|Ezk.24.24|n
מֵאִיֵּי|from the islands of|Ezk.27.6|n
גָּבַהּ|it has been haughty|Ezk.28.2|a
וַיִּגְבַּהּ|and it has been haughty|Ezk.28.5|a
יִרְעֲשׁוּ|they will quake|Ezk.26.15|a
תִּלּוּ|they hung up|Ezk.27.10|a
הוֹן|wealth|Ezk.27.12|n
הַסֹּכֵךְ|covers|Ezk.28.16|o
יָפְיֵךְ|your beauty|Ezk.27.4|n
וְהֵרִיקוּ|and they will draw|Ezk.28.7|a
רֹכְלַיִךְ|your traders|Ezk.27.15|o
רֹכַלְתֵּךְ|your trader|Ezk.27.20|o
רֹכְלֵי|traders of|Ezk.27.22|o
לִנְתָחֶיהָ|to its piece of meat|Ezk.24.6|n
וְרִקְמָה|and multicolored cloth|Ezk.27.16|n
בְּקַשְׂקְשֹׂתֶיךָ|to your scales|Ezk.29.4|n
חֹבְלָיִךְ|your sailors|Ezk.27.8|n
רְכֻלָּתְךָ|your trading|Ezk.28.16|n
בִּשְׁאָט|with scorn|Ezk.25.15|n
מִשְׁטַח|a spreading place of|Ezk.26.5|n
כָּלְלוּ|they perfected|Ezk.27.4|a
יִפְעָתֶךָ|your splendor|Ezk.28.7|n
תָּכְנִית|an example|Ezk.28.12|n
גִּלּוּלִים|idols|Ezk.30.13|n
וּבָזְזוּ|and they will take as spoil|Ezk.26.12|a
וּנְטַשְׁתִּיךָ|and I will abandon you|Ezk.29.5|a
לַשַּׁחַת|to the pit|Ezk.28.8|n
בִּלְחָיֶיךָ|in your jaws|Ezk.29.4|n
וְשָׁלְלוּ|and they will plunder|Ezk.26.12|a
חַחִים|hooks|Ezk.29.4|n
אֵיבַת|the enmity of|Ezk.25.15|n
חוּל|surely|Ezk.30.16|o
תָּחוּל|it will writhe in agony|Ezk.30.16|a
פָּרַשׁ|a horseman|Ezk.26.10|n
בְּעֶוֶל|by the unrighteousness of|Ezk.28.18|n
וְהִדְבַּקְתִּי|and I will make cling|Ezk.29.4|a
תִּדְבָּק|it will cling|Ezk.29.4|a
מְבֻקָּעָה|broken into|Ezk.26.10|o
קַרְשֵׁךְ|your boards|Ezk.27.6|n
וּבָקַעְתָּ|and you broke|Ezk.29.7|a
לְהִבָּקֵעַ|to be broken into|Ezk.30.16|o
יְצֹק|pour|Ezk.24.3|a
סָמַךְ|he has leaned|Ezk.24.2|a
מִגְדָּלֶיהָ|its towers|Ezk.26.4|n
וּמִגְדְּלֹתַיִךְ|and your towers|Ezk.26.9|n
בְּמִגְדְּלוֹתַיִךְ|in your towers|Ezk.27.11|n
סֹמְכֵי|supporters of|Ezk.30.6|o
לִנְגִיד|to the ruler of|Ezk.28.2|n
חֲלָבֵךְ|your milk|Ezk.25.4|n
בַּחוּרֵי|the young men of|Ezk.30.17|n
לֻחֹתָיִם|planks|Ezk.27.5|n
וּבָזַז|and he will take as spoil|Ezk.29.19|a
יִתֹּץ|he will break down|Ezk.26.9|a
יִתֹּצוּ|they will pull down|Ezk.26.12|a
כִּנּוֹרַיִךְ|your harps|Ezk.26.13|n
כָּחֳרָבוֹת|like waste places|Ezk.26.20|n
וּבִתְבוּנָתְךָ|and by your understanding|Ezk.28.4|n
וְחָרְבָּה|and a ruin|Ezk.29.9|n
הָחֳרָבָה|it has been laid waste|Ezk.26.2|a
מָחֳרָבוֹת|laid waste|Ezk.29.12|o
נַחֲרָבוֹת|made waste|Ezk.30.7|o
יֶחְרְדוּ|they will tremble|Ezk.26.18|a
וְנִבְהֲלוּ|and they will be terrified|Ezk.26.18|a
וְזֵרִיתִים|and I will disperse them|Ezk.29.12|a
וְזֵרִיתִם|and I will disperse them|Ezk.30.23|a
אַרְגָּמָן|purple|Ezk.27.16|n
בְּמַר|with bitterness of|Ezk.27.31|o
טֻמְאָתָהּ|its uncleanness|Ezk.24.11|n
בְּטֻמְאָתֵךְ|in your uncleanness|Ezk.24.13|n
מִטֻּמְאָתֵךְ|from your uncleanness|Ezk.24.13|n
מָעוּזָּם|their stronghold|Ezk.24.25|n
הָאִיִּן|the islands|Ezk.26.18|n
לִנְקֹם|to avenge|Ezk.24.8|o
בִּנְקֹם|by avenging itself|Ezk.25.12|o
וַיִּנָּקְמוּ|and they avenged themselves|Ezk.25.15|a
חֲבוֹשׁ|bind|Ezk.24.17|a
חֻבְּשָׁה|it has been bound up|Ezk.30.21|a
לְחָבְשָׁהּ|to bind it up|Ezk.30.21|o
וּמַצְּבוֹת|and the pillars of|Ezk.26.11|n
מֵאָנִיּוֹתֵיהֶם|from their ships|Ezk.27.29|n
תִּסְפֹּד|you must lament|Ezk.24.16|a
דֹּם|be silent|Ezk.24.17|a
תִּסְפְּדוּ|you must lament|Ezk.24.23|a
תִּרְעַשְׁנָה|they will shake|Ezk.26.10|a
הֲדָרֵךְ|your splendor|Ezk.27.10|n
בְּחִטֵּי|for the wheat of|Ezk.27.17|n
הָרֹבֵץ|which lies|Ezk.29.3|o
בָּשְׁלוּ|they have cooked|Ezk.24.5|a
בְּתוֹכְחוֹת|with the rebukes of|Ezk.25.17|n
מְעִילֵיהֶם|their robes|Ezk.26.16|n
הַתַּנִּים|the sea monster|Ezk.29.3|n
וְשָׂכָר|and wage|Ezk.29.18|n
בִּנְקָמָה|in vengeance|Ezk.25.15|n
בְּמַגֵּפָה|with a blow|Ezk.24.16|n
הוֹנֵךְ|your wealth|Ezk.27.27|n
הוֹנַיִךְ|your wealth|Ezk.27.33|n
רְדוֹת|to rule|Ezk.29.15|o
בִּזָּהּ|its spoil|Ezk.29.19|n
הַסּוֹכֵךְ|covers|Ezk.28.14|o
וּנְעָלֶיךָ|and your sandals|Ezk.24.17|n
וְנַעֲלֵיכֶם|and your sandals|Ezk.24.23|n
כִּמְבוֹאֵי|like the entering of|Ezk.26.10|n
לַעֲרֹב|to trade|Ezk.27.9|o
וְעֹרְבֵי|and traders of|Ezk.27.27|o
לְאֵפֶר|into ash|Ezk.28.18|n
וּבְהִשָּׁעֲנָם|and when they leaned|Ezk.29.7|o
וְהִמְעַטְתִּים|and I will make them small|Ezk.29.15|a
תֵּחַם|it may grow warm|Ezk.24.11|a
וְנִתְּכָה|and it will be melted|Ezk.24.11|a
בְּפַרְסוֹת|with the hooves of|Ezk.26.11|n
חֶמְדָּתֵךְ|your desire|Ezk.26.12|n
סֹחֲרָיִךְ|your traders|Ezk.27.21|o
סֹחֲרִים|traders|Ezk.27.36|o
הֶלְאָת|it has made weary|Ezk.24.12|a
יִרְמֹס|he will trample|Ezk.26.11|a
יְפִי|the beauty of|Ezk.28.7|n
בְּיָפְיֶךָ|in your beauty|Ezk.28.17|n
תֵּרוֹץ|you were crushed|Ezk.29.7|a
יְסוֹדֹתֶיהָ|its foundations|Ezk.30.4|n
גֶּחָלֶיהָ|its burning coals|Ezk.24.11|n
תַּעְטֶה|you must cover|Ezk.24.17|a
תַּעְטוּ|you must cover|Ezk.24.22|a
רֹכֶלֶת|trader|Ezk.27.3|o
הֶעֱשַׁרְתְּ|you made rich|Ezk.27.33|a
תֻּפֶּיךָ|your tambourines|Ezk.28.13|n
אֶפְרַע|I will refrain|Ezk.24.14|a
וְצֶמֶר|and the wool of|Ezk.27.18|n
בְּכָרִים|for lambs|Ezk.27.21|n
בְּעֵדֶן|in Eden|Ezk.28.13|p
וְשָׁלַל|and he will plunder|Ezk.29.19|a
כְּלִילַת|perfect of|Ezk.27.3|o
וּכְלִיל|and perfect of|Ezk.28.12|o
לְמִבְטָח|a confidence|Ezk.29.16|n
רֵקָה|empty|Ezk.24.11|o
פְּעֻלָּתוֹ|his recompense|Ezk.29.20|n
נְתָחֶיהָ|its pieces of meat|Ezk.24.4|n
נֵתַח|piece of meat|Ezk.24.4|n
שָׁטִים|rowers|Ezk.27.8|o
הַשָּׁטִים|the rowers|Ezk.27.26|o
רָעֲמוּ|they have been disconcerted|Ezk.27.35|a
רִקְמָתָם|their multicolored cloth|Ezk.26.16|n
בְּרִקְמָה|with colorful weaving|Ezk.27.7|n
שָׁרְקוּ|they have hissed|Ezk.27.36|a
וְקוֹץ|and a thorn|Ezk.28.24|n
וְרַקְעֲךָ|and stamping you|Ezk.25.6|o
וְגַלְגַּל|and wheel|Ezk.26.10|n
שֹׁהַם|onyx|Ezk.28.13|n
יֵחָרוּ|let them be charred|Ezk.24.10|a
וּנְמַקֹּתֶם|and you will waste away|Ezk.24.23|a
בִּדְקֵךְ|your leaks|Ezk.27.9|n
בִּדְקֵך|your leaks|Ezk.27.27|n
הַדְלֵק|kindle|Ezk.24.10|a
תֵּאָלֵם|you will be dumb|Ezk.24.27|a
חֲרָדוֹת|trembling|Ezk.26.16|n
בְּמַעֲרָבֵךְ|for your merchandise|Ezk.27.19|n
וּמַעֲרָבַיִךְ|and your merchandise|Ezk.27.33|n
וְהַרְקַח|and mix|Ezk.24.10|a
אַלּוֹנִים|oaks|Ezk.27.6|n
וּבוּץ|and fine linen|Ezk.27.16|n
וְקוֹנְנוּ|and they will lament|Ezk.27.32|a
שָׂעֲרוּ|they have shuddered|Ezk.27.35|a
חָרָבָה|dry ground|Ezk.30.12|n
פְּאֵרְךָ|your turban|Ezk.24.17|n
וּפְאֵרֵכֶם|and your turbans|Ezk.24.23|n
טִירוֹתֵיהֶם|their encampments|Ezk.25.4|n
שִׁלְטֵיהֶם|their shields|Ezk.27.11|n
בְּעִזְבוֹנָיִךְ|for your wares|Ezk.27.16|n
בְּעִזְבוֹנַיִךְ|for your wares|Ezk.27.19|n
וְעִזְבוֹנַיִךְ|and your wares|Ezk.27.27|n
עִזְבוֹנַיִךְ|your wares|Ezk.27.33|n
מִשִּׁפְעַת|from the abundance of|Ezk.26.10|n
אֲבָקָם|their dust|Ezk.26.10|n
בְּדִיל|tin|Ezk.27.12|n
וָצֹרִי|and balm|Ezk.27.17|n`,
`גְּאוֹן|the pride of|Ezk.32.12|n
מְרוֹם|the height of|Ezk.34.14|n
כְּלִמָּתָם|their disgrace|Ezk.32.24|n
מַחֲרִיד|terrifies|Ezk.34.28|o
נִזְהָר|he took warning|Ezk.33.4|a
עֲבֹתִים|branches|Ezk.31.3|n
יִתָּכֵן|it is correct|Ezk.33.17|a
כְּלִמַּת|the insult of|Ezk.34.29|n
חֲבֵרָיו|its associates|Ezk.37.16|n
פֹּארֹתָיו|its branches|Ezk.31.5|n
בְּיַרְכְּתֵי|in the remotest parts of|Ezk.32.23|n
הַפָּלִיט|the escapee|Ezk.33.21|n
עָרִיצֵי|ruthless of|Ezk.31.12|o
חִתִּיתָם|their terror|Ezk.32.24|n
רִשְׁתִּי|my net|Ezk.32.3|n
תַּחְתִּית|lowest|Ezk.31.14|o
הַחֲזָקָה|the strong|Ezk.34.16|o
הַדָּגָן|the grain|Ezk.36.29|n
תַּחְתִּיּוֹת|lowest parts|Ezk.32.18|o
עָנָף|branch|Ezk.31.3|n
שַׂעַר|shuddering|Ezk.32.10|n
חֲבֹל|a pledge|Ezk.33.15|n
הַנִּדַּחַת|the strayed|Ezk.34.4|o
מִשְׁכָּב|a bed|Ezk.32.25|n
יָפֶה|beautiful|Ezk.31.9|o
הֶחֳרָבוֹת|the waste places|Ezk.33.24|n
וַיִּטְּשֻׁהוּ|and they abandoned it|Ezk.31.12|a
טֻמְאוֹתֵיכֶם|your uncleanness|Ezk.36.25|n
בְּצַד|with side|Ezk.34.21|n
דָּמִיתָ|you are like|Ezk.31.2|a
הַצֶּמֶר|the wool|Ezk.34.3|n
קְבֻרָתָהּ|its grave|Ezk.32.23|n
הֶחֳרֵבוֹת|wasted|Ezk.36.35|o
מַפַּלְתּוֹ|its fallen trunk|Ezk.31.13|n
תְּקוֹנֵנָּה|they will chant|Ezk.32.16|a
חִתִּית|terror|Ezk.32.23|n
גִּדִים|sinews|Ezk.37.6|n
צַמַּרְתּוֹ|its treetop|Ezk.31.3|n
תִּדְלָחֵם|it will make turbid them|Ezk.32.13|a
רָזָה|lean|Ezk.34.20|o
בְּצִלּוֹ|in its shade|Ezk.31.17|n
קִנְאָתִי|my jealousy|Ezk.36.5|n
וְחָרְדוּ|and they will tremble|Ezk.32.10|a
בְּנָוֶה|in pastureland|Ezk.34.14|n
בִּצְעָם|their unjust gain|Ezk.33.31|n
מֵרִשְׁעָתוֹ|from his wickedness|Ezk.33.19|n
לְגָלוּתֵנוּ|of our exile|Ezk.33.21|n
הַבְּרִיאָה|the fat|Ezk.34.3|o
וּמִרְעֶה|and pasture|Ezk.34.14|n
בַּיְּעָרִים|in the forests|Ezk.34.25|n
לְשִׁמְמָה|into a desolation|Ezk.35.7|n
וְנִזְרַעְתֶּם|and you will be sown|Ezk.36.9|a
וְהִכְעַסְתִּי|and I will disturb|Ezk.32.9|a
וּבְעַוְלוֹ|and in his unrighteousness|Ezk.33.13|n
וּבְצִלּוֹ|and in its shade|Ezk.31.6|n
מִצִּלּוֹ|from its shade|Ezk.31.12|n
גֵּרַשְׁתִּהוּ|I drove it out|Ezk.31.11|a
קֹמָתוֹ|its height|Ezk.31.5|n
בְּקוֹמָה|in height|Ezk.31.10|n
בְּקוֹמָתָם|in their height|Ezk.31.14|n
שִׁבְרְךָ|your breaking|Ezk.32.9|n
מוֹשְׁבֵי|the habitable places of|Ezk.34.13|n
מוֹשְׁבֹתֵיהֶם|their dwelling places|Ezk.37.23|n
וּכְקִנְאָתְךָ|and according to your jealousy|Ezk.35.11|n
וְהַנֶּהֱרָסוֹת|and broken down|Ezk.36.35|o
הַנֶּהֱרָסוֹת|the broken down|Ezk.36.36|o
בֶּחֳרָבוֹת|in the waste places|Ezk.33.27|n
וְלֶחֳרָבוֹת|and to the waste places|Ezk.36.4|n
וְהֶחֳרָבוֹת|and the waste places|Ezk.36.10|n
וּגְבַהּ|and tall of|Ezk.31.3|o
וָאֶחְמֹל|and I showed pity|Ezk.36.21|a
עֻלָּם|their yoke|Ezk.34.27|n
הֶאֱבַלְתִּי|I caused mourning|Ezk.31.15|a
וּבַמְּעָרוֹת|and in the caves|Ezk.33.27|n
וַיִּזָּרוּ|and they were dispersed|Ezk.36.19|a
בְּחֶרְמִי|in my net|Ezk.32.3|n
וְהִכָּלְמוּ|and be humiliated|Ezk.36.32|a
כֹּכְבֵיהֶם|their stars|Ezk.32.7|n
בְּצוּרוֹת|fortified|Ezk.36.35|o
מָשְׁכוּ|they have drawn down|Ezk.32.20|a
כְּטֻמְאַת|like the uncleanness of|Ezk.36.17|n
גִּשְׁמֵי|the rains of|Ezk.34.26|n
וְזָרַקְתִּי|and I will sprinkle|Ezk.36.25|a
גָּבְהָא|it was tall|Ezk.31.5|a
וַתֶּאֱרַכְנָה|and they became long|Ezk.31.5|a
וַיְקַנְאֻהוּ|and they envied it|Ezk.31.9|a
גָּבַהְתָּ|you were tall|Ezk.31.10|a
יִגְבְּהוּ|they may be lifted up|Ezk.31.14|a
תִּקְוָתֵנוּ|our hope|Ezk.37.11|n
שָׁרְשׁוֹ|its root|Ezk.31.7|n
חֲבַשְׁתֶּם|you have bound up|Ezk.34.4|a
אֶחֱבֹשׁ|I will bind up|Ezk.34.16|a
דָּמוּ|they were like|Ezk.31.8|a
דָּמָה|it was like|Ezk.31.8|a
כְּרִשְׁעוֹ|according to its wickedness|Ezk.31.11|n
הִרְעַשְׁתִּי|I caused to tremble|Ezk.31.16|a
נִדְמֵיתָ|you became like|Ezk.32.2|a
תִּרְבַּצְנָה|they will lie down|Ezk.34.14|a
אַרְבִּיצֵם|I will make lie them down|Ezk.34.15|a
וָאֶמְנַע|and I withheld|Ezk.31.15|a
וְלָעַתּוּדִים|and male goats|Ezk.34.17|n
אַדִּרִם|mighty|Ezk.32.18|o
בְּעוֹפְפִי|when I brandish|Ezk.32.10|o
רְדִיתֶם|you have ruled|Ezk.34.4|a
וּבַעֲלִילוֹתָם|and by their practices|Ezk.36.17|n
וּמְשַׁכֶּלֶת|and bereaving|Ezk.36.13|o
תְּשַׁכְּלִי|you will bereave|Ezk.36.14|a
וְהִזְהִיר|and he will warn|Ezk.33.3|a
כִּמְבוֹא|like the coming of|Ezk.33.31|n
וּפַרְסוֹת|and the hooves of|Ezk.32.13|n
יִשְׁגּוּ|they wander|Ezk.34.6|a
וַאֲפִקִים|and ravines|Ezk.32.6|n
מְאוֹרֵי|the luminaries of|Ezk.32.8|n
בָּאֲפִיקִים|in the ravines|Ezk.34.13|n
תִּרְמְסוּ|you are trampling|Ezk.34.18|a
אֲפִיקֶיךָ|your ravines|Ezk.35.8|n
בְּגָבְהָם|by their height|Ezk.31.14|n
וַיִּכָּלְאוּ|and they were restrained|Ezk.31.15|a
וָאַקְדִּר|and I made mourn|Ezk.31.15|a
וְהִקְדַּרְתִּי|and I will darken|Ezk.32.7|a
אַקְדִּירֵם|I will darken them|Ezk.32.8|a
מִשִּׂנְאָתֶיךָ|from your hatred|Ezk.35.11|n
יֵחָצוּ|they will be divided|Ezk.37.22|a
אֲטִילֶךָ|I will throw you|Ezk.32.4|a
בְּגָדְלֶךָ|in your greatness|Ezk.31.2|n
בְּגָדְלוֹ|in its greatness|Ezk.31.7|n
בְּמִרְעֶה|in pasture|Ezk.34.14|n
הַמִּרְעֶה|the pasture|Ezk.34.18|n
מִרְעֵיכֶם|your pasture|Ezk.34.18|n
נִגְזַרְנוּ|we have been cut off|Ezk.37.11|a
וּפְחִי|and blow|Ezk.37.9|a
תְּעָלֹתֶיהָ|its channels|Ezk.31.4|n
תֶּהְדֹּפוּ|you push|Ezk.34.21|a
תְּנַגְּחוּ|you thrust at|Ezk.34.21|a
נְמַקִּים|wasting away|Ezk.33.10|o
הַשְּׁמֵנָה|the fat|Ezk.34.16|o
וַתַּגֵּר|and you poured|Ezk.35.5|a
יְבֵשׁוֹת|dry|Ezk.37.2|o
הַיְבֵשׁוֹת|dry|Ezk.37.4|o
נֶאֱלַמְתִּי|I was dumb|Ezk.33.22|a
מוֹרָשָׁה|a possession|Ezk.36.3|n
וְדִבַּת|and the whispering of|Ezk.36.3|n
וַיְּיִף|and it was beautiful|Ezk.31.7|a
יִשְׂעֲרוּ|they will shudder|Ezk.32.10|a
וְקוֹנְנוּהָ|and they will chant it|Ezk.32.16|a
נָעָמְתָּ|you are lovely|Ezk.32.19|a
בְּחִתִּיתָם|in their terror|Ezk.32.30|n
חִתִּיתִי|my terror|Ezk.32.32|n
וְחֹרֶשׁ|and forest|Ezk.31.3|n
כְּפֹארֹתָיו|like its branches|Ezk.31.8|n
וּבִקַּרְתִּים|and I will seek them|Ezk.34.11|a
אֲבַקֵּר|I will seek|Ezk.34.12|a
מִרְמַס|the trampling place of|Ezk.34.19|n
וּלְלַעַג|and mockery|Ezk.36.4|n
עַנְפְּכֶם|your branch|Ezk.36.8|n
וַתָּגַח|and you burst forth|Ezk.32.2|a
אַשְׁקִיעַ|I will make settle|Ezk.32.14|a
וּבְפָרֶךְ|and with harshness|Ezk.34.4|n
מַטָּע|a planting place|Ezk.34.29|n
כְּקַדְמוֹתֵיכֶם|like your former state|Ezk.36.11|n`,
`וַיָּמָד|and he measured|Ezk.40.5|a
שְׁבוּת|the captivity of|Ezk.39.25|n
הַדָּרוֹם|the south|Ezk.40.24|n
וְאֵלַמָּיו|and its porches|Ezk.40.21|n
וְתִמֹרִים|and palm trees|Ezk.40.26|n
הַסַּף|the threshold|Ezk.41.16|n
בֶּעָשׂוֹר|on the ten|Ezk.40.1|n
כַּמִּדּוֹת|according to the measurements|Ezk.40.24|n
מָדַד|he measured|Ezk.40.20|a
הַגִּזְרָה|the separate place|Ezk.41.12|n
הַבִּנְיָן|the structure|Ezk.40.5|n
הַתַּחְתּוֹנָה|lower|Ezk.40.18|o
מִדּוֹת|the measurements of|Ezk.42.15|n
וּמָדַד|and he measured|Ezk.40.24|a
לִשְׁכוֹת|the rooms of|Ezk.40.44|n
וְחַלּוֹנוֹת|and windows|Ezk.40.16|n
לְשָׂבְעָה|to satiety|Ezk.39.19|n
וּמַעֲלוֹת|and steps|Ezk.40.26|n
לְשָׁכוֹת|rooms|Ezk.40.17|n
גָּבֹהַּ|high|Ezk.40.2|o
הַחִצוֹנָה|outer|Ezk.40.31|o
מַעֲלָיו|its ascents|Ezk.40.31|n
וְתָאָיו|and its chambers|Ezk.40.21|n
כְּמִדַּת|like the measurement of|Ezk.40.21|n
הַלִּשְׁכָּה|the room|Ezk.40.45|n
חֳרָבוֹת|waste places|Ezk.38.12|n
צֵלָע|side-chamber|Ezk.41.6|n
לַצְּלָעוֹת|for the side-chambers|Ezk.41.6|n
לְאֻלָם|to the porch of|Ezk.40.40|n
וְחַלּוֹנִים|and windows|Ezk.40.25|n
הַתִּמֹרָה|the palm tree|Ezk.41.19|n
הָרֶמֶשׂ|creeping thing|Ezk.38.20|n
אַמְטִיר|I will rain down|Ezk.38.22|a
וְאֵילַמָּיו|and its porches|Ezk.40.22|n
וּלְאֵלַמָּיו|and to its porches|Ezk.40.29|n
וְהַתָּא|and the chamber|Ezk.40.7|n
הַתָּאִים|the chambers|Ezk.40.7|n
וְקִנְיָן|and possession|Ezk.38.12|n
אֲטֻמוֹת|closed|Ezk.40.16|o
הָרִצְפָה|the pavement|Ezk.40.17|n
וְהַגִּזְרָה|and the separate place|Ezk.41.13|n
אֲגַפֶּיךָ|your troops|Ezk.38.9|n
וָטֹפַח|and a hand breadth|Ezk.40.5|n
אַתִּיק|a gallery|Ezk.42.3|n
צוּרֹתָיו|its designs|Ezk.43.11|n
פְּרָזוֹת|villages|Ezk.38.11|n
וְעָב|and a threshold of|Ezk.41.25|n
צְלָעוֹת|side-chambers|Ezk.41.9|n
לְעֵיט|to the bird of prey of|Ezk.39.4|n
יְרַחֲקוּ|let them put far away|Ezk.43.9|a
מַחֲשֶׁבֶת|a plan|Ezk.38.10|n
וְרָצִאתִי|and I will accept|Ezk.43.27|a
וּמִדָּה|and a measurement|Ezk.40.10|n
וְחִצֶּיךָ|and your arrows|Ezk.39.3|n
וּבְחִצִּים|and with arrows|Ezk.39.9|n
הָעֶלְיוֹנֹת|upper|Ezk.42.5|o
וּמְדָדוֹ|and he measured it|Ezk.42.15|a
מָדָד|he measured|Ezk.42.18|a
מְדָדוֹ|he measured it|Ezk.42.20|a
וּמָדְדוּ|and they will measure|Ezk.43.10|a
קְצֻרוֹת|short|Ezk.42.5|o
וְרִחַמְתִּי|and I will have compassion on|Ezk.39.25|a
בְּמַעֲלוֹתָיו|on its steps|Ezk.40.6|n
וּבְמַעֲלוֹת|and by steps|Ezk.40.22|n
וְלִשְׁכָּה|and a room|Ezk.40.38|n
וְהַלִּשְׁכָּה|and the room|Ezk.40.46|n
וּבַמַּעֲלוֹת|and on the steps|Ezk.40.49|n
וְהַלְּשָׁכוֹת|and the rooms|Ezk.42.5|n
וּמַעֲלֹתֵהוּ|and its steps|Ezk.43.17|n
וְקוֹמָה|and height|Ezk.40.5|n
וּבְקִנְאָתִי|and in my jealousy|Ezk.38.19|n
הֵאִירָה|it gave light|Ezk.43.2|a
יַבְדִּילוּ|they will set apart|Ezk.39.14|a
לְהַבְדִּיל|to make a distinction|Ezk.42.20|o
לְצִפּוֹר|to the bird of|Ezk.39.17|n
וְהַצְּלָעוֹת|and the side-chambers|Ezk.41.6|n
הַצְּלָעוֹת|the side-chambers|Ezk.41.8|n
לַצֵּלָע|to the side-chamber|Ezk.41.9|n
וְצַלְעוֹת|and the side-chambers of|Ezk.41.26|n
הַנִּקְהָלִים|that have assembled|Ezk.38.7|o
הִקְהַלְתָּ|you have assembled|Ezk.38.13|a
מְלוֹ|the fullness of|Ezk.41.8|n
וְחֵיק|and a gutter|Ezk.43.13|n
וּמֵחֵיק|and from the gutter of|Ezk.43.14|n
וְהַחֵיק|and the gutter|Ezk.43.17|n
כְּטֻמְאָתָם|according to their uncleanness|Ezk.39.24|n
וְלִזְרֹק|and to sprinkle|Ezk.43.18|o
וְקִנֵּאתִי|and I will be zealous|Ezk.39.25|a
וְאֻלָם|and the porch of|Ezk.40.9|n
וּבְאֻלָם|and in the porch of|Ezk.40.39|n
הָאֻלָם|the porch|Ezk.40.49|n
וְאֻלַמֵּי|and the porches of|Ezk.41.15|n
כְּפִרֶיהָ|its young lions|Ezk.38.13|n
וְסַף|and the threshold of|Ezk.40.7|n
בַּפְּנִימִי|in the inner|Ezk.41.17|o
סִפָּם|their threshold|Ezk.43.8|n
סִפִּי|my threshold|Ezk.43.8|n
וְחַלֹּנוֹת|and windows|Ezk.40.16|n
וְחַלּוֹנָיו|and its windows|Ezk.40.22|n
כְּהַחֲלֹּנוֹת|like the windows|Ezk.40.25|n
וְהַחַלּוֹנִים|and the windows|Ezk.41.16|n
הַחַלֹּנוֹת|the windows|Ezk.41.16|n
וְהַחַלֹּנוֹת|and the windows|Ezk.41.16|n
מִגַּג|from the roof of|Ezk.40.13|n
לְגַגּוֹ|to its roof|Ezk.40.13|n
מַעֲלָם|their unfaithfulness|Ezk.39.26|n
יַחְקֹרוּ|they will make a search|Ezk.39.14|a
מוֹצָאֵיהֶן|their exits|Ezk.42.11|n
וּמוֹצָאָיו|and its exits|Ezk.43.11|n
וְרָחֲבָה|and it was broad|Ezk.41.7|a
וּבַחִיצוֹן|and in the outer|Ezk.41.17|o
הַחִצֹנָה|outer|Ezk.42.9|o
לְמִשְׁמָר|a guard|Ezk.38.7|n
וּבְפִגְרֵי|and by the corpses of|Ezk.43.7|n
וּפִגְרֵי|and the corpses of|Ezk.43.9|n
וְסֹחֲרֵי|and traders of|Ezk.38.13|o
דְּגֵי|the fish of|Ezk.38.20|n
תִּמֹרִים|palm trees|Ezk.40.16|n
וְתִמֹרָיו|and its palm trees|Ezk.40.22|n
וְתִמֹרָה|and a palm tree|Ezk.41.18|n
וְהַתִּמֹרִים|and the palm trees|Ezk.41.20|n
וּמְזוּזָתָם|and their doorpost|Ezk.43.8|n
מְזוּזָתִי|my doorpost|Ezk.43.8|n
וּבְמַקֵּל|and with the staff of|Ezk.39.9|n
הָרֹמֵשׂ|which creeps|Ezk.38.20|o
גֹּבַהּ|a height|Ezk.41.8|n
לַדָּרוֹם|to the south|Ezk.41.11|n
שֹׁלְלֵיהֶם|plundered them|Ezk.39.10|o
וּבְרֹמַח|and with spear|Ezk.39.9|n
לָאֵלַמּוֹת|to the porches|Ezk.40.16|n
וּלְאֵילַמָּיו|and to its porches|Ezk.40.25|n
וְאֵלַמּוֹת|and porches|Ezk.40.30|n
כַּשֹּׁאָה|like storm|Ezk.38.9|n
וְתָאֵי|and the chambers of|Ezk.40.10|n
הַתָּאוֹת|the chambers|Ezk.40.12|n
הַתָּא|the chamber|Ezk.40.13|n
תָּאָיו|its chambers|Ezk.40.36|n
מֵהַתַּחְתֹּנוֹת|more than the lower|Ezk.42.5|o
מֵהַתַּחְתּוֹנוֹת|more than the lower|Ezk.42.6|o
גַּב|the mound of|Ezk.43.13|n
וּמִקְצֹעוֹתָיו|and its corners|Ezk.41.22|n
וְגָדֵר|and wall|Ezk.42.7|n
וּמַרְאוֹת|and visions|Ezk.43.3|n
וְכִנַּסְתִּים|and I will gather them|Ezk.39.28|a
וּפְתִיל|and a cord of|Ezk.40.3|n
לַתִּיכוֹנָה|to the middle|Ezk.41.7|o
וּמֵהַתִּכֹנוֹת|and more than the middle|Ezk.42.5|o
וּמֵהַתִּיכֹנוֹת|and more than the middle|Ezk.42.6|o
קַדְמוֹנִים|former|Ezk.38.17|o
בְּנֶשֶׁק|with weapon|Ezk.39.9|n
בַּנֶּשֶׁק|with the weapon|Ezk.39.10|n
יַחְטְבוּ|they will cut|Ezk.39.10|a
מְשֻׁלָּשׁוֹת|divided into three parts|Ezk.42.6|o
הַגְּדֶרֶת|the wall|Ezk.42.12|n
וּמֵהֳעֲזָרָה|and from the ledge|Ezk.43.14|n
וְהָעֲזָרָה|and the ledge|Ezk.43.17|n
מְרִיאֵי|the fatlings of|Ezk.39.18|n
וְרִצְפָה|and a pavement|Ezk.40.17|n
וְהָרִצְפָה|and the pavement|Ezk.40.18|n
הָאֲטֻמוֹת|closed|Ezk.41.16|o
רִצְפָה|pavement|Ezk.42.3|n
אֲגַפֶּיהָ|its troops|Ezk.38.6|n
וְגָפְרִית|and sulfur|Ezk.38.22|n
וְהַבִּנְיָן|and the structure|Ezk.41.12|n
בִּנְיָן|structure|Ezk.42.5|n
זֶרֶת|a span|Ezk.43.13|n
רְבָעָיו|its sides|Ezk.43.16|n
רְבָעֶיהָ|its sides|Ezk.43.17|n
וְכוֹבָע|and helmet|Ezk.38.5|n`,
`הָאֵיפָה|the ephah|Ezk.45.11|n
מִדָּה|measurement|Ezk.46.22|n
אַלְמָנָה|a widow|Ezk.44.22|n
אֻלָם|the porch of|Ezk.44.3|n
תָּעוּ|they went astray|Ezk.44.10|a
חֹמֶר|a homer|Ezk.45.14|n
וְאֵיפָה|and an ephah|Ezk.45.24|n
חֵרֶם|devoted thing|Ezk.44.29|n
הַחֹמֶר|the homer|Ezk.45.11|n
הִין|a hin|Ezk.45.24|n
הָעֲזָרָה|the ledge|Ezk.45.19|n
אוּלָם|the porch of|Ezk.46.2|n
מַאֲכָל|food|Ezk.47.12|n
לָאֵיפָה|to the ephah|Ezk.45.24|n
נְדָבָה|a freewill offering|Ezk.46.12|n
שְׂעִיר|a male goat of|Ezk.45.23|n
וְהָאָשָׁם|and the guilt offering|Ezk.44.29|n
וְקָו|and a measuring-line|Ezk.47.3|n
מַעְשַׂר|the tenth part of|Ezk.45.11|n
מֵחֹמֶר|from the homer of|Ezk.45.13|n
יְבַשְּׁלוּ|they will boil|Ezk.46.20|a
מַתָּנָה|a gift|Ezk.46.16|n
הַבַּתִּים|the baths|Ezk.45.14|n
בְּמִקְצֹעַ|in the corner of|Ezk.46.21|n
מַתַּת|the gift of|Ezk.46.5|n
דְּגָתָם|their fish|Ezk.47.10|n
הַקְּרֵבִים|approaching|Ezk.45.4|o
יַנְחִל|he will cause to inherit|Ezk.46.18|a
תִּתְנַחֲלוּ|you will give as possession|Ezk.47.13|a
רָחֲקוּ|they became distant|Ezk.44.10|a
וְהָאַלְמָנָה|and the widow|Ezk.44.22|n
מִדּוֹתֶיהָ|its measurements|Ezk.48.16|n
הַסֹּלֶת|the fine flour|Ezk.46.14|n
תָּמוֹד|you will measure|Ezk.45.3|a
וַיָּפֵרוּ|and they broke|Ezk.44.7|a
הַפָּסַח|the Pesach|Ezk.45.21|o
נְבֵלָה|carcass|Ezk.44.31|n
בְּלִשְׁכֹת|in the rooms of|Ezk.44.19|n
וּגְרוּשָׁה|and a divorced|Ezk.44.22|o
לְשָׁכֹת|rooms|Ezk.45.5|n
יַחְגְּרוּ|they will gird themselves|Ezk.44.18|a
אָפְסָיִם|ankles|Ezk.47.3|n
לְמוֹשָׁב|for dwelling place|Ezk.48.15|n
יִפְשְׁטוּ|they will take off|Ezk.44.19|a
תְּבוּאָתוֹ|its produce|Ezk.48.18|n
מַחְלְקוֹתָם|their portions|Ezk.48.29|n
לַחֲרָמִים|for nets|Ezk.47.10|n
הַשְּׂעֹרִים|the barley|Ezk.45.13|n
לְמִינָה|to its kind|Ezk.47.10|n
הַחִטִּים|the wheat|Ezk.45.13|n
בַּיַּרְכָתַיִם|in the remotest parts|Ezk.46.19|n
לְמֶלַח|to salt|Ezk.47.11|n
מוֹצָאֵי|the exits of|Ezk.44.5|n
הַחִיצוֹן|outer|Ezk.44.1|o
יֹאפוּ|they will bake|Ezk.46.20|a
בִּרְכָּיִם|knees|Ezk.47.4|n
לְכַהֵן|to serve as kohanim|Ezk.44.13|o
יְגַלֵּחוּ|they will shave|Ezk.44.20|a
תּוֹצְאֹת|the exits of|Ezk.48.30|n
לִמְבוֹא|to the entrance of|Ezk.44.5|n
בַּמָּבוֹא|in the entrance|Ezk.46.19|n
יוֹנוּ|they will oppress|Ezk.45.8|a
מִמַּשְׁקֵה|from the well-watered land of|Ezk.45.15|n
וּמִפֶּתִי|and from a simple person|Ezk.45.20|n
לְהוֹנֹתָם|to oppress them|Ezk.46.18|o
וְעָלֵהוּ|and its leafage|Ezk.47.12|n
בִּכּוּרֵי|the bikkurim of|Ezk.44.30|n
כְּאֶזְרָח|like native-born|Ezk.47.22|n
צֶמֶר|wool|Ezk.44.17|n
כִּדְגַת|like the fish of|Ezk.47.10|n
יִשְׁרֹץ|it swarms|Ezk.47.9|a
יָמֵר|anyone will exchange|Ezk.48.14|a
וְהַבַּת|and the bath|Ezk.45.11|n
הַבָּת|the bath|Ezk.45.11|n
מִקְצוֹעֵי|the corners of|Ezk.46.21|n
מִקְצֹעוֹת|the corners of|Ezk.46.22|n
טָהֳרָתוֹ|his purification|Ezk.44.26|n
הַכֹּר|the cor|Ezk.45.14|n
הַדְּרוֹר|liberty|Ezk.46.17|n
פַּאֲרֵי|the head-dresses of|Ezk.44.18|n
הַטִּירוֹת|the rows of stones|Ezk.46.23|n
גָּאוּ|they had risen|Ezk.47.5|a`,
`אוֹי|woe|Hos.7.13|o
שָׁוְא|worthlessness|Hos.12.12|n
כָּזָב|falsehood|Hos.12.2|n
דָּגָן|grain|Hos.7.14|n
חָרָשׁ|a craftsman|Hos.8.6|n
זוּלָתִי|besides me|Hos.13.4|n
עֶבְרָתִי|my wrath|Hos.5.10|n
הַאֲזִינוּ|give ear|Hos.5.1|a
כַּתַּנּוּר|like oven|Hos.7.6|n
אֱהִי|where|Hos.13.10|o
כְּזָבִים|lies|Hos.7.13|n
כְּמֹץ|like chaff|Hos.13.3|n
יָשֵׁן|sleeping|Hos.7.6|o
אֶפְדֵּם|I will redeem them|Hos.7.13|a
הִכְעִיס|he has provoked to anger|Hos.12.15|a
מָשַׁךְ|he stretched out|Hos.7.5|a
וְכַטַּל|and like dew|Hos.6.4|n
זִכְרוֹ|his memorial|Hos.12.6|n
זָנַח|it has rejected|Hos.8.3|a
עֲצַבִּים|idols|Hos.8.4|n
תַּלְמֵי|the furrows of|Hos.10.4|n
נִכְמְרוּ|they have grown warm|Hos.11.8|a
מָזוֹר|wound|Hos.5.13|n
מַשְׂטֵמָה|animosity|Hos.9.7|n
וְהַקְשִׁיבוּ|and pay attention|Hos.5.1|a
מִשְׁכְּבוֹתָם|their beds|Hos.7.14|n
חָרָשִׁים|craftsmen|Hos.13.2|n
יֹנְקוֹתָיו|its young shoots|Hos.14.7|n
וְחָלָה|and it will whirl|Hos.11.6|a
וְרֵיחַ|and fragrance|Hos.14.7|n
פֹּעֲלֵי|doers of|Hos.6.8|o
פָּעֲלוּ|they do|Hos.7.1|a
יְשֹׁדֵד|he will destroy|Hos.10.2|a
יוּשַּׁד|it will be devastated|Hos.10.14|a
יִזְרָעוּ|they sow|Hos.8.7|a
כַּגָּפֶן|like vine|Hos.14.8|n
בְּרֵאשִׁיתָהּ|at its beginning|Hos.9.10|n
תְּבַקְּעֵם|it will tear to pieces them|Hos.13.8|a
תַּשִּׂיגֵם|it will overtake them|Hos.10.9|a
יִקְצֹרוּ|they will reap|Hos.8.7|a
יִבְלָעֻהוּ|they will swallow it|Hos.8.7|a
נִבְלַע|it will be swallowed|Hos.8.8|a
קִצְרוּ|reap|Hos.10.12|a
קְצַרְתֶּם|you have reaped|Hos.10.13|a
וְקַוֵּה|and wait|Hos.12.7|a
יְרַצְּחוּ|they murder|Hos.6.9|a
אֲגָרְשֵׁם|I will drive them out|Hos.9.15|a
יְרֻחַם|he is shown compassion|Hos.14.4|a
מָרְתָה|it has rebelled|Hos.14.1|a
חָלַץ|he has withdrawn|Hos.5.6|a
פָּשַׁט|it attacks|Hos.7.1|a
יִתְבּוֹלָל|he mixes himself|Hos.7.8|a
אַיְסִרֵם|I will chasten them|Hos.7.12|a
יִסַּרְתִּי|I instructed|Hos.7.15|a
וְאֶסֳּרֵם|and I will discipline them|Hos.10.10|o
צַוָּארָהּ|its neck|Hos.10.11|n
כִּתְבוּנָם|according to their skill|Hos.13.2|n
פָּשָׁעוּ|they have rebelled|Hos.8.1|a
כְּמַעֲלָלָיו|according to his deeds|Hos.12.3|n
וּפֹשְׁעִים|and transgressors|Hos.14.10|o
כְּצִפּוֹר|like a bird|Hos.11.11|n
יִטּוֹשׁ|he will leave|Hos.12.15|a
וְיֶחֱרַב|so it may be dried up|Hos.13.15|o
בִּתְאֵנָה|on a fig tree|Hos.9.10|n
וְיֶחֶרְדוּ|and they may tremble|Hos.11.10|o
יֶחֶרְדוּ|they will tremble|Hos.11.11|a
וּבְמִרְמָה|and with deceit|Hos.12.1|n
אַהֲבָתָם|to love them|Hos.9.15|o
אַהֲבָה|love|Hos.11.4|n
כַּזַּיִת|like olive tree|Hos.14.7|n
עָשׁוּק|oppressed|Hos.5.11|o
גָּרְנוֹת|the threshing floors of|Hos.9.1|n
אֶמְשְׁכֵם|I drew them|Hos.11.4|a
לַעֲשֹׁק|to defraud|Hos.12.8|o
מִגֹּרֶן|from a threshing floor|Hos.13.3|n
יִפְרַח|it will blossom|Hos.14.6|a
וְיִפְרְחוּ|so they may blossom|Hos.14.8|o
יֶאְשְׁמוּ|they will be held guilty|Hos.5.15|a
כַּגֶּשֶׁם|like the rain|Hos.6.3|n
זָרְקָה|it has sneaked in|Hos.7.9|a
עֶגְלֵךְ|your calf|Hos.8.5|n
וַיֶּאְשַׁם|and he became guilty|Hos.13.1|a
יִשָּׁקוּן|they will kiss|Hos.13.2|a
תֶּאְשַׁם|it will be held guilty|Hos.14.1|a
כְּגַלִּים|like heaps of stones|Hos.12.12|n
וְיַחְבְּשֵׁנוּ|and he will bind us up|Hos.6.1|o
נִכְחַד|it is hidden|Hos.5.3|a
וְכַכְּפִיר|and like young lion|Hos.5.14|n
הַפְּקֻדָּה|punishment|Hos.9.7|n
מַצֵּבוֹתָם|their sacred pillars|Hos.10.2|n
צְפוּנָה|stored up|Hos.13.12|o
וּכְיוֹנָה|and like a dove|Hos.11.11|n
כַּטַּל|like the dew|Hos.14.6|n
יְיֵלִילוּ|they wail|Hos.7.14|a
אֲדַמֶּה|I gave parables|Hos.12.11|a
חֲצֹצְרָה|a trumpet|Hos.5.8|n
כְּקֶצֶף|like a twig|Hos.10.7|n
תּוֹכֵחָה|rebuke|Hos.5.9|n
לֹצְצִים|scorners|Hos.7.5|o
שִׁקּוּצִים|detestable things|Hos.9.10|n
נֹדְדִים|wanderers|Hos.9.17|o
מוֹצָאוֹ|his going forth|Hos.6.3|n
יִתְעוֹפֵף|it will fly away|Hos.9.11|a
אֶטְרֹף|I will tear to pieces|Hos.5.14|a
טָרָף|he has torn to pieces|Hos.6.1|a
חָצַבְתִּי|I will cut in pieces|Hos.6.5|a
מֵאֹפֶה|from a baker|Hos.7.4|n
אֹפֵהֶם|their baker|Hos.7.6|n
יִסְּכוּ|they will pour out|Hos.9.4|a
מִשֹּׁד|from devastation|Hos.9.6|n
וּכְעָשָׁן|and like smoke|Hos.13.3|n
בַּשַּׁחַר|at dawn|Hos.10.15|n
בַּעֲבֹתוֹת|with the ropes of|Hos.11.4|n
וְשִׁכַּלְתִּים|and I will bereave them|Hos.9.12|a
וְלַפְּסִלִים|and to the idols|Hos.11.2|n
מַעְיָנוֹ|his spring|Hos.13.15|n
וְרֶשֶׁת|and a net|Hos.5.1|n
מִזַּעַם|from the indignation of|Hos.7.16|n
יְכַחֶשׁ|it will fail|Hos.9.2|a
יֵחַמּוּ|they are hot|Hos.7.7|a
יְשַׁוֶּה|he made|Hos.10.1|a
לְחֵיהֶם|their jaws|Hos.11.4|n
בְּעֶזְרֶךָ|in your helper|Hos.13.9|n
שְׁכַן|the inhabitant of|Hos.10.5|n
עֹלְלֵיהֶם|their children|Hos.14.1|n
כִּבְרוֹשׁ|like a cypress tree|Hos.14.9|n
רְצוּץ|crushed of|Hos.5.11|o
שֵׂיבָה|gray hair|Hos.7.9|n
כַּעֲנָבִים|like grapes|Hos.9.10|n
חִכְּךָ|your mouth|Hos.8.1|n
מְקוֹרוֹ|his spring|Hos.13.15|n
וְגַנָּב|and a thief|Hos.7.1|n
עָשַׁרְתִּי|I have become rich|Hos.12.9|a
כַּשּׁוֹשַׁנָּה|like lily|Hos.14.6|n
לָעֲצַבִּים|to idols|Hos.14.9|n
וְסוּפָתָה|and a storm-wind|Hos.8.7|n
וָיֶקֶב|and wine press|Hos.9.2|n
לָדוּשׁ|to thresh|Hos.10.11|o
יְגִיעַי|my toil|Hos.12.9|n
וְהָרִיּוֹתָיו|and its pregnant|Hos.14.1|o
תַּנּוּר|an oven|Hos.7.4|n
נִדְמֶה|be destroyed|Hos.10.7|o
אָשׁוּר|I will watch|Hos.13.7|a
וַאֲשׁוּרֶנּוּ|and I will watch it over|Hos.14.9|o
וּכְחַכֵּי|and as wait for|Hos.6.9|o
לְעֶגְלוֹת|for the heifers of|Hos.10.5|n
אֶפְגְּשֵׁם|I will meet them|Hos.13.8|a
כְּלָבִיא|like a lion|Hos.13.8|n
מַחֲמַדֵּי|the precious things of|Hos.9.16|n
וּבְאוֹנוֹ|and in his manly vigor|Hos.12.4|n
אוֹן|wealth|Hos.12.9|n
כָּעָשׁ|like moth|Hos.5.12|n
יְשַׁחֲרֻנְנִי|they will seek earnestly me|Hos.5.15|a
חוֹחַ|thorn|Hos.9.6|n
כָּרֹאשׁ|like poisonous plant|Hos.10.4|n
לִמְשׁוּבָתִי|to my apostasy|Hos.11.7|n
מְשׁוּבָתָם|their apostasy|Hos.14.5|n
יִשְׁסֶה|it will plunder|Hos.13.15|a
פֶּרֶא|a wild donkey|Hos.8.9|n
וַיִּנָּזְרוּ|and they devoted themselves|Hos.9.10|a
כְּמַרְעִיתָם|according to their pasture|Hos.13.6|n
צָו|a command|Hos.5.11|n
גִּיל|rejoicing|Hos.9.1|n
מֵאֲרֻבָּה|from a window|Hos.13.3|n
כְּמַלְקוֹשׁ|like spring rain|Hos.6.3|n
יֶעֶרְבוּ|they will be pleasing|Hos.9.4|a
כַּשַּׁחַל|like lion|Hos.5.14|n
לַעְגָּם|their mockery|Hos.7.16|n
בְּאַוָּתִי|at my desire|Hos.10.10|n
מִמֹּעֲצוֹתֵיהֶם|from their schemes|Hos.11.6|n
יְסֹעֵר|it is storm-driven|Hos.13.3|a
שָׁחַל|a lion|Hos.13.7|n
וּבְכַחֲשֵׁיהֶם|and by their lies|Hos.7.3|n
יִתְגּוֹרָרוּ|they assemble themselves|Hos.7.14|a
יַעֲרֹף|he will break|Hos.10.2|a
כָּחַשׁ|lying|Hos.10.13|n
רֻטָּשָׁה|she was dashed in pieces|Hos.10.14|a
בְּכַחַשׁ|with lying|Hos.12.1|n
כְּנָמֵר|like a leopard|Hos.13.7|n
יְרֻטָּשׁוּ|they will be dashed in pieces|Hos.14.1|a`,
`נְאוֹת|the pastures of|Jol.1.19|n
צִיָּה|dry|Jol.2.20|n
עֵדֶן|Eden|Jol.2.3|p
כְּגַן|like the garden of|Jol.2.3|n
עָצוּם|mighty|Jol.1.6|o
וּשְׁמָמָה|and desolation|Jol.2.20|n
הָאַחֲרוֹן|western|Jol.2.20|o
הָאוּלָם|the porch|Jol.2.17|n
הָאַרְבֶּה|the locust|Jol.1.4|n
יָבְשׁוּ|they have dried up|Jol.1.20|a
תְּאֵנָה|fig tree|Jol.2.22|n
תִּירוֹשׁ|new wine|Jol.1.10|n
אֲפִיקֵי|the ravines of|Jol.4.18|n
עָסִיס|sweet wine|Jol.1.5|n
בַּחוּרֵיכֶם|your young men|Jol.3.1|n
וַאֲפֵלָה|and gloom|Jol.2.2|n
גִּילִי|be glad|Jol.2.21|a
נִקֵּיתִי|I left unpunished|Jol.4.21|a
יִרְגְּזוּ|let them tremble|Jol.2.1|a
עֶדְרֵי|the herds of|Jol.1.18|n
וְסִפְדוּ|and lament|Jol.1.13|a
רָעֲשׁוּ|they shake|Jol.2.10|a
נָגְהָם|their brightness|Jol.2.10|n
גְּמֻלְכֶם|your recompense|Jol.4.4|n
קָדָרוּ|they become dark|Jol.2.10|a
אֻמְלַל|it has dried out|Jol.1.10|a
אֻמְלָלָה|it has dried out|Jol.1.12|a
הַיְקָבִים|the wine vats|Jol.2.24|n
הַקַּדְמֹנִי|eastern|Jol.2.20|o
הַיֶּלֶק|the locust|Jol.1.4|n
יַדּוּ|they have cast|Jol.4.3|a
שִׁנָּיו|its teeth|Jol.1.6|n
מַרְכָּבוֹת|chariots|Jol.2.5|n
אֹכֶל|food|Jol.1.16|n
וְהַתְּאֵנָה|and the fig tree|Jol.1.12|n
חִטָּה|wheat|Jol.1.11|n
וְרָעֲשׁוּ|and they will shake|Jol.4.16|a
כְּשַׁחַר|like dawn|Jol.2.2|n
הָקִיצוּ|awake|Jol.1.5|a
וְצִידוֹן|and Tzidon|Jol.4.4|p
הַגָּזָם|the locust|Jol.1.4|n
פָּארוּר|a glow|Jol.2.6|n
יָבֵשׁוּ|they have dried up|Jol.1.12|a
אֹרְחוֹתָם|their paths|Jol.2.7|n
וּכְפָרָשִׁים|and like horsemen|Jol.2.4|n
אַרְחִיק|I will remove far away|Jol.2.20|a
הַרְחִיקָם|to remove far them away|Jol.4.6|o
שִׁנֵּי|the teeth of|Jol.1.6|n
גַּפְנִי|my vine|Jol.1.7|n
וְהִדַּחְתִּיו|and I will drive it away|Jol.2.20|a
וָגֶפֶן|and vine|Jol.2.22|n
נְעוּרֶיהָ|her youth|Jol.1.8|n
גִּילוּ|be glad|Jol.2.23|a
חֲגֻרַת|girded of|Jol.1.8|o
וְהָרִיעוּ|and sound a battle signal|Jol.2.1|a
וְנִקֵּיתִי|and I will leave unpunished|Jol.4.21|a
וּתְאֵנָתִי|and my fig tree|Jol.1.7|n
אָבְלוּ|they are in mourning|Jol.1.9|a
יְכִילֶנּוּ|he will endure it|Jol.2.11|a
מֵחֶדְרוֹ|from his room|Jol.2.16|n
וְהַתִּירוֹשׁ|and new wine|Jol.2.19|n
גֹּמְלִים|making recompense|Jol.4.4|o
מוֹפְתִים|wonders|Jol.3.3|n
וּמָעוֹז|and a stronghold|Jol.4.16|n
נֶאְשָׁמוּ|they have suffered|Jol.1.18|a
שְׂעֹרָה|barley|Jol.1.11|n
וְכַלָּה|and bride|Jol.2.16|n
וַיְקַנֵּא|and he became jealous|Jol.2.18|a
וְיֹנְקֵי|and the suckling-children of|Jol.2.16|n
וְעָצוּם|and mighty|Jol.2.2|o
הַחַלּוֹנִים|the windows|Jol.2.9|n
וְהֵילִלוּ|and wail|Jol.1.5|a
וּבְבְכִי|and with weeping|Jol.2.12|n
נִמְנַע|it has been withheld|Jol.1.13|a
יַחֲלֹמוּן|they will dream|Jol.3.1|a
וּבַשְּׂרִידִים|and among the survivors|Jol.3.5|n
בָּשַׁל|it has grown ripe|Jol.4.13|a
בִּמְסִלָּתוֹ|on its track|Jol.2.8|n
וּבְצוֹם|and with fasting|Jol.2.12|n
וּכְשֹׁד|and like devastation|Jol.1.15|n
וְהַיִּצְהָר|and fresh oil|Jol.2.19|n
וְיִצְהָר|and fresh oil|Jol.2.24|n
וּמַעְיָן|and a spring|Jol.4.18|n
עוֹלָלִים|children|Jol.2.16|n
מַחֲסֶה|a refuge|Jol.4.16|n
יִטְּפוּ|they will drip|Jol.4.18|a
כַּגַּנָּב|like thief|Jol.2.9|n
כֹּתּוּ|beat|Jol.4.10|a
קָשׁ|stubble|Jol.2.5|n
יִבְצָעוּ|they stop|Jol.2.8|a
וּבְמִסְפֵּד|and with wailing|Jol.2.12|n
לִרְמָחִים|into spears|Jol.4.10|n
נֶאֶנְחָה|it has groaned|Jol.1.18|a
מִרְעֶה|pasture|Jol.1.18|n
וּמַחֲמַדַּי|and my desirable things|Jol.4.5|n
לַהַב|a flame of|Jol.2.5|n
לִהֲטָה|it has set ablaze|Jol.1.19|a
תְּלַהֵט|it sets ablaze|Jol.2.3|a
הַנְחַת|bring down|Jol.4.11|a
פִּזְּרוּ|they have scattered|Jol.4.2|a
הַיָּלֶק|the locust|Jol.1.4|n
יְרַקֵּדוּן|they leap|Jol.2.5|a
חֶזְיֹנוֹת|visions|Jol.3.1|n
הִלְבִּינוּ|they have become white|Jol.1.7|a
הַשֶּׁלַח|the weapon|Jol.2.8|n
הַמּוֹרֶה|the early rain|Jol.2.23|n
וְתַפּוּחַ|and apple tree|Jol.1.12|n
יְעַבְּטוּן|they exchange|Jol.2.7|a
יָשֹׁקּוּ|they rush|Jol.2.9|a
וְהֶחָסִיל|and the locust|Jol.2.25|n`,
`כְּפִיר|a young lion|Amo.3.4|n
גָּזִית|hewn|Amo.5.11|n
בַּגּוֹלָה|in exile|Amo.1.15|n
שֹׁד|devastation|Amo.5.9|n
קָרְחָה|baldness|Amo.8.10|n
עָמוֹס|Amos|Amo.1.1|p
שֵׁן|ivory|Amo.6.4|n
בִּתְרוּעָה|with a shout of alarm|Amo.1.14|n
אֲנָךְ|tin|Amo.7.7|n
אֵיפָה|an ephah|Amo.8.5|n
מָר|bitter|Amo.8.10|o
עָז|strong|Amo.5.9|o
עֵקֶב|consequence|Amo.4.12|n
הַגֶּשֶׁם|the rain|Amo.4.7|n
הַסִּפִּים|the thresholds|Amo.9.1|n
וְנָטְעוּ|and they will plant|Amo.9.14|a
לָעַד|for ever|Amo.1.11|n
שְׁלֵמָה|complete|Amo.1.6|o
קָיִץ|summer fruit|Amo.8.1|n
וְיָבֵשׁ|and it will wither|Amo.1.2|a
הַשֵּׁן|ivory|Amo.3.15|n
וְרֵאשִׁית|and the best of|Amo.6.6|n
וְשֹׁד|and devastation|Amo.5.9|n
נֹגַהּ|brightness|Amo.5.20|n
אֶרְצֶה|I will accept|Amo.5.22|a
עֲנָוִים|humble|Amo.2.7|o
סוּפָה|a storm-wind|Amo.1.14|n
נְטַעְתֶּם|you have planted|Amo.5.11|a
וְחָזָק|and a strong|Amo.2.14|o
וְזֵיתֵיכֶם|and your olive trees|Amo.4.9|n
הַנָּחָשׁ|the snake|Amo.5.19|n
חֶלְקָה|a portion of ground|Amo.4.7|n
לְאֵבֶל|into mourning|Amo.8.10|n
אֲחַפֵּשׂ|I will search for|Amo.9.3|a
נַעֲלָיִם|a pair of sandals|Amo.2.6|n
וְתוֹמֵךְ|and a holder of|Amo.1.5|o
בַּר|grain|Amo.5.11|n
הַשַּׁאֲנַנִּים|the at ease|Amo.6.1|o
לְלַעֲנָה|into wormwood|Amo.5.7|n
כְּלוּב|a basket of|Amo.8.1|n
הוֹ|alas|Amo.5.16|o
דָּל|poor|Amo.5.11|o
רַחֲמָיו|his compassion|Amo.1.11|n
יֶחֱרָדוּ|they tremble|Amo.3.6|a
נְבָלֶיךָ|your lyres|Amo.5.23|n
צַלְמָוֶת|deep darkness|Amo.5.8|n
בָּר|grain|Amo.8.5|n
יַחְתְּרוּ|they will dig|Amo.9.2|a
הָס|hush|Amo.6.10|a
שִׁקְמִים|sycamores|Amo.7.14|n
בַּשִּׁדָּפוֹן|with blight|Amo.4.9|n
וּבַיֵּרָקוֹן|and with mildew|Amo.4.9|n
חֲדַל|cease|Amo.7.5|a
שִׁנַּיִם|teeth|Amo.4.6|n
וּבֹרֵא|and created|Amo.4.13|o
לַקָּצִיר|to the harvest|Amo.4.7|n
בִּקְעָם|they ripped open|Amo.1.13|o
וַיַּתְעוּם|and they have misled them|Amo.2.4|a
בַּקֹּצֵר|the reaper|Amo.9.13|o
וְסָמַךְ|and he leans|Amo.5.19|a
וְנִגְרְשָׁה|and it will be tossed|Amo.8.8|a
מַעֲלוֹתָיו|his stairs|Amo.9.6|n
וּפְגָעוֹ|and it meets him|Amo.5.19|a
סְלַח|forgive|Amo.7.2|a
שֵׁבֶר|the ruin of|Amo.6.6|n
וּמִבַּחוּרֵיכֶם|and some of your young men|Amo.2.11|n
וְהָעִידוּ|and warn|Amo.3.13|a
וְהַבַּחוּרִים|and the young men|Amo.8.13|n
וְנָבֹזּוּ|and they will be plundered|Amo.3.11|a
רְחֹבוֹת|open places|Amo.5.16|n
הַיָּפוֹת|beautiful|Amo.8.13|o
יְאַמֵּץ|he will make firm|Amo.2.14|a
וּפִשְׁעוּ|and transgress|Amo.4.4|a
לִפְשֹׁעַ|to transgress|Amo.4.4|o
תִּרְגַּז|it will tremble|Amo.8.8|a
נִטְּשָׁה|she has been abandoned|Amo.5.2|a
וַהֲנִעוֹתִי|and I will shake|Amo.9.9|a
יִנּוֹעַ|it is shaken|Amo.9.9|a
וּתְאֵנֵיכֶם|and your fig trees|Amo.4.9|n
וְאָבַל|and he will mourn|Amo.8.8|a
הַנָּבֶל|the lyre|Amo.6.5|n
כּוֹכַב|the star of|Amo.5.26|n
הָעֹשְׁקוֹת|who oppress|Amo.4.1|o
בְּמֹשֵׁךְ|sower of|Amo.9.13|o
וַעֲגָלִים|and calves|Amo.6.4|n
בְּסִירוֹת|with the hooks of|Amo.4.2|n
יֵחָבְאוּ|they will hide themselves|Amo.9.3|a
אַרְמְנוֹתָיִךְ|your fortresses|Amo.3.11|n
מַעְשְׂרֹתֵיכֶם|your tithes|Amo.4.4|n
בְּמִזְרְקֵי|in the bowls of|Amo.6.6|n
וְאַרְמְנֹתָיו|and his fortresses|Amo.6.8|n
כִּזְבֵיהֶם|their lies|Amo.2.4|n
וַעֲצֻמִים|and numerous|Amo.5.12|o
סֻכַּת|the booth of|Amo.9.11|n
יִדֹּם|he will be silent|Amo.5.13|a
וְיִרְעֲשׁוּ|so they may shake|Amo.9.1|o
נוֹעָדוּ|they have met by appointment|Amo.3.3|a
וְחֶלְקָה|and a portion of ground|Amo.4.7|n
מִטּוֹת|the beds of|Amo.6.4|n
חֲבֻלִים|taken in pledge|Amo.2.8|o
וּמוֹקֵשׁ|and a snare|Amo.3.5|n
נְדָבוֹת|freewill offerings|Amo.4.5|n
וְתַקְדִּים|and it may meet|Amo.9.10|o
וַיִּטְרֹף|and it tore|Amo.1.11|a
הַרְחִיב|to enlarge|Amo.1.13|o
בְּסַעַר|with a storm|Amo.1.14|n
שַׁחַר|dawn|Amo.4.13|n
כְּאֵבֶל|like the mourning of|Amo.8.10|n
וְטֶרֶף|and prey|Amo.3.4|n
בְּצִנּוֹת|with barbs|Amo.4.2|n
יְתָעֵבוּ|they abhor|Amo.5.10|a
הַפֶּגֶר|the corpse|Amo.8.3|n
סוֹדוֹ|his secret counsel|Amo.3.7|n
הַשְּׂמֵחִים|the joyful|Amo.6.13|o
וְנַשְׁבִּירָה|so we may sell grain|Amo.8.5|o
נַשְׁבִּיר|we will sell grain|Amo.8.6|a
שָׁאָג|it has roared|Amo.3.8|a
הַקָּיִץ|the summer|Amo.3.15|n
בַּחֲרֻצוֹת|with the threshing sledges of|Amo.1.3|n
וְסָפוּ|and they will snatch away|Amo.3.15|a
הָרֹצְצוֹת|who crush|Amo.4.1|o
וּפְרָצִים|and breaches|Amo.4.3|n
נְקֻבֵי|distinguished of|Amo.6.1|o
וְלָחֲצוּ|and they will oppress|Amo.6.14|a
בְּאַשְׁמַת|by the guilt of|Amo.8.14|n
הַחַטָּאָה|sinful|Amo.9.8|o
חַטָּאֵי|sinners of|Amo.9.10|o
פִּרְצֵיהֶן|their breaches|Amo.9.11|n
בְּשָׁאוֹן|in uproar|Amo.2.2|n
וְיִגַּל|and it may roll on|Amo.5.24|o
תַּטִּיף|you must prophesy|Amo.7.16|a
לְקִינָה|into lamentation|Amo.8.10|n
הַכַּפְתּוֹר|the capital|Amo.9.1|n
וְהִטִּיפוּ|and they will drip|Amo.9.13|a
הָרָעַשׁ|the earthquake|Amo.1.1|n
כְּגֹבַהּ|like the height of|Amo.2.9|n
וְהִמְטַרְתִּי|and I sent rain|Amo.4.7|a
תִּמָּטֵר|it was rained on|Amo.4.7|a
תַּמְטִיר|it sent rain|Amo.4.7|a
הֶחְשִׁיךְ|he makes dark|Amo.5.8|a
צַלְמֵיכֶם|your images|Amo.5.26|n
וְהַחֲשַׁכְתִּי|and I will make dark|Amo.8.9|a
וַתָּמוֹג|and it melted|Amo.9.5|a
תִּתְמוֹגַגְנָה|they will flow with|Amo.9.13|a
דּוּשָׁם|they threshed|Amo.1.3|o
הָרוֹת|pregnant of|Amo.1.13|o
וְהַצִּיגוּ|and set up|Amo.5.15|a
וּמִסְפֵּד|and wailing|Amo.5.16|n
וּנְשָׁכוֹ|and it bites him|Amo.5.19|a
וּבְצַעַם|and break them off|Amo.9.1|o
וּנְשָׁכָם|and it will bite them|Amo.9.3|a
וּמַשְׂאַת|and a portion of|Amo.5.11|n
מִקָּל|from a swift|Amo.2.14|o
וְקַל|and a swift|Amo.2.15|o
מִשְׂרֵפָה|from burning|Amo.4.11|n
יְשׁוֹטְטוּ|they will rove about|Amo.8.12|a
מְהוּמֹת|disturbances|Amo.3.9|n
גַּנּוֹתֵיכֶם|your gardens|Amo.4.9|n
מֵחָמֵץ|from a thing leavened|Amo.4.5|o
אָרִיחַ|I delight|Amo.5.21|a
בְּעַצְּרֹתֵיכֶם|in your assemblies|Amo.5.21|n
וּלְעַוֵּת|and to falsify|Amo.8.5|o
עָרֶשׂ|a couch|Amo.3.12|n
עַרְשׂוֹתָם|their couches|Amo.6.4|n
וְגָדַרְתִּי|and I will wall up|Amo.9.11|a
עֲנוּשִׁים|fines|Amo.2.8|n
מִמְּעֹנָתוֹ|from its den|Amo.3.4|n
כְּרָעַיִם|legs|Amo.3.12|n
כָּאַלּוֹנִים|like oaks|Amo.2.9|n
מְרִיאֵיכֶם|your fatlings|Amo.5.22|n
בְּקַרְקַע|at the bottom of|Amo.9.3|n
וּסְרֻחִים|and sprawled out|Amo.6.4|o
וְנִשְׁקְעָה|and it will sink|Amo.8.8|a
וְשָׁקְעָה|and it sinks|Amo.9.5|a`,
`מְאוּמָה|anything|Jon.3.7|n
חֲזוֹן|the vision of|Oba.1.1|n
נִינְוֵה|Nineveh|Jon.1.2|p
תּוֹדָה|thanksgiving|Jon.2.10|n
סֶלַע|rock|Oba.1.3|n
לֶהָבָה|a flame|Oba.1.18|n
וַיְמַן|and he appointed|Jon.2.1|a
הַקִּיקָיוֹן|the plant|Jon.4.6|n
אֶרֶךְ|long of|Jon.4.2|o
יִרְאָה|a fear|Jon.1.10|n
מַהֲלַךְ|a journey of|Jon.3.3|n
אָחוּס|I will have compassion|Jon.4.11|a
וְנִינְוֵה|and Nineveh|Jon.3.3|p
הַשַּׁחַר|the dawn|Jon.4.7|n
בּוּשָׁה|shame|Oba.1.10|n
נָדַרְתִּי|I have vowed|Jon.2.10|a
אֵידוֹ|his disaster|Oba.1.13|n
שִׁוַּעְתִּי|I cried for help|Jon.2.3|a
וְגָלֻת|and the exile of|Oba.1.20|n
הַיַּבָּשָׁה|the dry land|Jon.1.9|n
וְסֹעֵר|and storming|Jon.1.11|o
וְיִשְׁתֹּק|so it may be calm|Jon.1.11|o
נָקִיא|innocent|Jon.1.14|o
תְּבוּנָה|understanding|Oba.1.7|n
וּתְבוּנָה|and understanding|Oba.1.8|n
מִמְּעֵי|from the inward parts of|Jon.2.2|n
הַדָּגָה|the fish|Jon.2.2|n
חַנּוּן|gracious|Jon.4.2|o
וְרַחוּם|and compassionate|Jon.4.2|o
נִרְדָּם|sleeping|Jon.1.6|o
וַיִּיבָשׁ|and it withered|Jon.4.7|a
שׁוֹדְדֵי|destroyers of|Oba.1.5|o
לִבְלֹעַ|to swallow|Jon.2.1|o
בַּצֵּל|in the shade|Jon.4.5|n
שְׁבוֹת|took captive|Oba.1.11|o
נִגְרַשְׁתִּי|I have been driven away|Jon.2.5|a
וְנָכְרִים|and foreigners|Oba.1.11|o
תּוֹלַעַת|a worm|Jon.4.7|n
יִגְנְבוּ|they will steal|Oba.1.5|a
בְּרִחֶיהָ|its bars|Jon.2.7|n
כּוֹכָבִים|stars|Oba.1.4|n
תַּגְבִּיהַּ|you will make high|Oba.1.4|a
וְגַלֶּיךָ|and your waves|Jon.2.4|n
חָבוּשׁ|wrapped round|Jon.2.6|o
בִּמְעֵי|in the inward parts of|Jon.2.1|n
לַמָּחֳרָת|to the next day|Jon.4.7|n
אָנִיָּה|a ship|Jon.1.3|n
וְהָאֳנִיָּה|and the ship|Jon.1.4|n
בָּאֳנִיָּה|in the ship|Jon.1.5|n
וַיִּדְּרוּ|and they vowed|Jon.1.16|a
סֻכָּה|a shelter|Jon.4.5|n
שְׂרִידָיו|his survivors|Oba.1.14|n
שְׂכָרָהּ|its fare|Jon.1.3|n
קִדַּמְתִּי|I did first time|Jon.4.2|a
פְּלִיטָיו|his fugitives|Oba.1.14|n
הַסַּעַר|the storm|Jon.1.12|n
חַסְתָּ|you had compassion|Jon.4.10|a
נֶחְפְּשׂוּ|they will be plundered|Oba.1.6|a
הָאֵפֶר|ash|Jon.3.6|n
גְּמֻלְךָ|your recompense|Oba.1.15|n
וְיוֹנָה|and Yonah|Jon.1.5|p
דָּג|a fish|Jon.2.1|n
הַדָּג|the fish|Jon.2.1|n
לַדָּג|to the fish|Jon.2.11|n
נִינְוֶה|Nineveh|Jon.3.3|p
הִשִּׁיאֶךָ|it has deceived you|Oba.1.3|a
הִשִּׁיאוּךָ|they will deceive you|Oba.1.7|a
לְקַשׁ|stubble|Oba.1.18|n
נִדְמֵיתָה|you will be destroyed|Oba.1.5|a
הֵטִיל|he threw|Jon.1.4|a
וַיָּטִלוּ|and they threw|Jon.1.5|a
וַהֲטִילֻנִי|and throw me|Jon.1.12|a
וַיְטִלֻהוּ|and they threw him|Jon.1.15|a
מִטַּעַם|from the decree of|Jon.3.7|n
מְצוּלָה|deep|Jon.2.4|n
יִטְעֲמוּ|they taste|Jon.3.7|a
עָמַלְתָּ|you had toiled|Jon.4.10|a
רִבּוֹ|ten thousand|Jon.4.11|n
וְדָלְקוּ|and they will burn|Oba.1.18|a
וַיַּחְתְּרוּ|and they rowed|Jon.1.13|a
וַיָּקֵא|and it vomited up|Jon.2.11|a
הַחֵל|the fortress|Oba.1.20|n
וַיֵּרָדַם|and he had fallen fast asleep|Jon.1.5|a
שִׁבְתּוֹ|his dwelling|Oba.1.3|o
עֹלֵלוֹת|gleanings|Oba.1.5|n
מִזַּעְפּוֹ|from its storming|Jon.1.15|n`,
`מִרְמָה|deceit|Mic.6.11|n
וְהוֹכִיחַ|and he will decide|Mic.4.3|a
וּמְלֹאָהּ|and what fills it|Mic.1.2|n
מִבְצָרֶיךָ|your fortresses|Mic.5.10|n
וְכִתְּתוּ|and they will beat|Mic.4.3|a
הַחֹזִים|the seers|Mic.3.7|n
וְנָהֲרוּ|and they will stream|Mic.4.1|a
לְמִרְמָס|a trampling place|Mic.7.10|n
בְּעַוְלָה|with injustice|Mic.3.10|n
חָסִיד|faithful|Mic.7.2|o
הַלְּחִי|the cheek|Mic.4.14|n
כַּרְמֶל|a garden-land|Mic.7.14|n
אֶדֶר|a mantle|Mic.2.8|n
תִּזְרַע|you will sow|Mic.6.15|a
וְהַנִּדָּחָה|and the outcast|Mic.4.6|o
הַקְשִׁיבִי|pay attention|Mic.1.2|a
מַרְכְּבֹתֶיךָ|your chariots|Mic.5.9|n
בְּשֹׁחַד|for a bribe|Mic.3.11|n
יִתְוַכָּח|he will argue|Mic.6.2|a
פְּדִיתִיךָ|I ransomed you|Mic.6.4|a
חוּלִי|writhe in pain|Mic.4.10|a
נְשַׁדֻּנוּ|we are devastated|Mic.2.4|a
יִרְחַק|it will be far|Mic.7.11|a
בְּשִׁנֵּיהֶם|with their teeth|Mic.3.5|n
וְתַחַז|and let it look|Mic.4.11|a
יִתְבַּקָּעוּ|they will be cleft|Mic.1.4|a
הַמַּתְעִים|who mislead|Mic.3.5|o
יְקַוֶּה|it waits|Mic.5.6|a
תִּקְצוֹר|you will reap|Mic.6.15|a
פָּרְצוּ|they will break through|Mic.2.13|a
תְּגָרְשׁוּן|you drive out|Mic.2.9|a
וַחֲנִיתֹתֵיהֶם|and their spears|Mic.4.3|n
יְרַחֲמֵנוּ|he will have compassion on us|Mic.7.19|a
תָּרִיעִי|you do shout|Mic.4.9|a
צַוְּארֹתֵיכֶם|your necks|Mic.2.3|n
יְיַחֵל|it waits|Mic.5.6|a
יֶאֱרֹבוּ|they lie in wait|Mic.7.2|a
כְּעֵדֶר|like a flock|Mic.2.12|n
בְּעֶדְרֵי|among the flocks of|Mic.5.7|n
וְעָשְׁקוּ|and they oppress|Mic.2.2|a
גֹּרְנָה|to threshing floor|Mic.4.12|n
מְצַפֶּיךָ|your watchmen|Mic.7.4|o
אֲצַפֶּה|I will watch|Mic.7.7|a
מֵחָזוֹן|from vision|Mic.3.6|n
בַּעֲגָלִים|with calves|Mic.6.6|n
בְּאַרְמְנֹתֵינוּ|on our fortresses|Mic.5.4|n
כִּכְפִיר|like a young lion|Mic.5.7|n
וּמַצֵּבוֹתֶיךָ|and your sacred pillars|Mic.5.12|n
פְּקֻדָּתְךָ|your punishment|Mic.7.4|n
עֲצֻמִים|mighty|Mic.4.3|o
כְּטַל|like dew|Mic.5.6|n
אֶסְפְּדָה|I will lament|Mic.1.8|o
וְאֵילִילָה|and I will wail|Mic.1.8|o
וְגָזָלוּ|and they seize|Mic.2.2|a
כְּלִמּוֹת|ignomini|Mic.2.6|n
הֲדָרִי|my glory|Mic.2.9|n
גֹּזְלֵי|tearers away of|Mic.3.2|o
יְעָדָהּ|he appointed it|Mic.6.9|a
תְּחַבֵּל|it will destroy|Mic.2.10|a
אֲקַדֵּם|I will come to meet|Mic.6.6|a
תַּפְלִיט|you will bring to safety|Mic.6.14|a
תְּפַלֵּט|you will bring to safety|Mic.6.14|a
אִוְּתָה|it craves|Mic.7.1|a
הַרְחִבִי|make large|Mic.1.16|a
וְחָמְדוּ|and they desire|Mic.2.2|a
וְטָרַף|and it tears|Mic.5.7|a
מְנַבֵּל|treating with contempt|Mic.7.6|o
יִפְחָדוּ|they will be in dread|Mic.7.17|a
וְאֵבֶל|and a mourning|Mic.1.8|n
וְלַשֵּׁכָר|and of strong drink|Mic.2.11|n
צָעִיר|insignificant|Mic.5.1|o
פְּסִילֶיךָ|your images|Mic.5.12|n
עֲשִׁירֶיהָ|its rich|Mic.6.12|o
הַמֲתַעֲבִים|who loathe|Mic.3.9|o
תֵּאתֶה|it will come|Mic.4.8|a
וּפַרְסֹתַיִךְ|and your hooves|Mic.4.13|n
תָּמִישׁוּ|you will remove|Mic.2.3|a
עֹלָלֶיהָ|her children|Mic.2.9|n
מִקְּסֹם|from divining|Mic.3.6|o
יִקְסֹמוּ|they divine|Mic.3.11|a
וִיסֹדֶיהָ|and its foundations|Mic.1.6|n
וְרָמַס|and it tramples|Mic.5.7|a
הֶלְאֵתִיךָ|I have made weary you|Mic.6.3|a
תַּטִּפוּ|you prophesy|Mic.2.6|a
יַטִּיפוּן|they prophesy|Mic.2.6|a
יַטִּפוּ|they will prophesy|Mic.2.6|a
אַטִּף|I will prophesy|Mic.2.11|a
מַטִּיף|prophesier of|Mic.2.11|o
יָצוּדוּ|they hunt|Mic.7.2|a
וְחָשְׁכָה|and it will grow dark|Mic.3.6|a
וְקָדַר|and it will be dark|Mic.3.6|a
וְחָפְרוּ|and they will be abashed|Mic.3.7|a
וְעָטוּ|and they will cover|Mic.3.7|a
הַמֶּמְשָׁלָה|the dominion|Mic.4.8|n
מִמִּסְגְּרֹתֵיהֶם|from their strongholds|Mic.7.17|n
שַׂלְמָה|a garment|Mic.2.8|n
כִּזֵּב|he told a lie|Mic.2.11|a
וּשְׁאֵרָם|and their flesh|Mic.3.2|n
שְׁאֵר|the flesh of|Mic.3.3|n
הַנֹּשְׁכִים|who bite|Mic.3.5|o
וָדוֹשִׁי|and thresh|Mic.4.13|a
בְּרִבְבוֹת|in the tens of thousands of|Mic.6.7|n
הַוַּת|the craving of|Mic.7.3|n
וָגֹזִּי|and shear|Mic.1.16|a
וּמִרְיָם|and Miriam|Mic.6.4|p
בְּמֹאזְנֵי|with the balances of|Mic.6.11|n
יָמִיר|he exchanges|Mic.2.4|a
יִכְבֹּשׁ|he will subdue|Mic.7.19|a
וַהֲדִקּוֹת|and you will crush|Mic.4.13|a
וְתוּשִׁיָּה|and success|Mic.6.9|n
זְעוּמָה|accursed|Mic.6.10|o
גְּדֵרָיִךְ|your walls|Mic.7.11|n
אֶתְנַנֶּיהָ|its hire|Mic.1.7|n
מֵאֶתְנַן|from the hire of|Mic.1.7|n
אֶתְנַן|the hire of|Mic.1.7|n
קָרְחָתֵךְ|your baldness|Mic.1.16|n
תֶּחֱנָף|let her be polluted|Mic.4.11|a
וּמְעוֹנְנִים|and soothsayers|Mic.5.11|o
בַּחֲמֹתָהּ|on her mother-in-law|Mic.7.6|n
בִּמְצֻלוֹת|in the depths of|Mic.7.19|n
מֻגָּרִים|poured out|Mic.1.4|o
וְהִגַּרְתִּי|and I will pour down|Mic.1.6|a
בִּגְלַלְכֶם|on account of you|Mic.3.12|n
יִסַּג|it will be turned back|Mic.2.6|a
וְתַסֵּג|and you will carry away|Mic.6.14|a
תָּסוּךְ|you will anoint yourself|Mic.6.15|a
אֶשְׁכּוֹל|a cluster of grapes|Mic.7.1|n
וְאֶתְמוּל|and yesterday|Mic.2.8|n
פִּצֵּחוּ|they have broken in pieces|Mic.3.3|a
תִּתְגֹּדְדִי|you will cut yourself|Mic.4.14|a
מֹסְדֵי|the foundations of|Mic.6.2|n
מַעֲנֵה|an answer of|Mic.3.7|n
בְּמֹעֲצוֹתָם|in their schemes|Mic.6.16|n
בְּמוֹרָד|on a slope|Mic.1.4|n
לְמַטָּעֵי|into a planting place of|Mic.1.6|n
וָגֹחִי|and burst forth|Mic.4.10|a
כִּרְבִיבִים|like copious showers|Mic.5.6|n
כְּשָׁפִים|sorceries|Mic.5.11|n
כְּעֹלְלֹת|like the gleanings of|Mic.7.1|n
זַעַף|the indignation of|Mic.7.9|n
יְלַחֲכוּ|they will lick up|Mic.7.17|a`,
`לְשַׁמָּה|a waste|Zep.2.15|n
לָנֶצַח|to perpetuity|Hab.1.4|n
חָזָה|he saw|Hab.1.1|a
בִּרְכַּיִם|knees|Nam.2.11|n
אָסֵף|I will bring to an end|Zep.1.2|o
נָכְרִי|foreign|Zep.1.8|o
בֹּזּוּ|plunder|Nam.2.10|a
וַתִּרְגַּז|and it trembled|Hab.3.16|a
חֵרְפוּ|they have reproached|Zep.2.8|a
לְיֵשַׁע|for the salvation of|Hab.3.13|n
נֹקֵם|avenging|Nam.1.2|o
יָשְׁרָה|it is upright|Hab.2.4|a
כִּחֵשׁ|it fails|Hab.3.17|a
יְבוּל|produce|Hab.3.17|n
וַיַּתֵּר|and he has made jump|Hab.3.6|a
וּתְהִלָּתוֹ|and his praise|Hab.3.3|n
יָשִׂישׂ|he will rejoice|Zep.3.17|a
כַּעִוְרִים|like blind|Zep.1.17|o
עַלִּיזֵי|exultant of|Zep.3.11|o
קִפֹּד|hedgehog|Zep.2.14|n
וַיַּבְּשֵׁהוּ|and he made dry it|Nam.1.4|a
לְהוֹכִיחַ|to reprove|Hab.1.12|o
פֹּעֵל|about to do|Hab.1.5|o
פָּרָשָׁיו|its warhorses|Hab.1.8|n
פָּעָלוּ|they have done|Zep.2.3|a
יִזָּרַע|it will be sown|Nam.1.14|a
וְאַמְהֹתֶיהָ|and its maidservants|Nam.2.8|n
וְעָמָל|and mischief|Hab.1.3|n
בַּגְּפָנִים|on the vines|Hab.3.17|n
יְרִיעוֹת|the tent curtains of|Hab.3.7|n
וַהֲצֵרֹתִי|and I will cause distress|Zep.1.17|a
חִצֶּיךָ|your arrows|Hab.3.11|n
יְחִיתַן|it will terrify them|Hab.2.17|a
תְּבַקַּע|you split open|Hab.3.9|a
כִּגְאוֹן|like the majesty of|Nam.2.3|n
שֶׁבִי|captive|Hab.1.9|n
בֶּאֱמוּנָתוֹ|by his faithfulness|Hab.2.4|n
דָּבֶר|pestilence|Hab.3.5|n
בַּנֵּרוֹת|with lamps|Zep.1.12|n
גְּאוֹנָם|their pride|Zep.2.10|n
וְאֶתְיַצְּבָה|and I will take my stand|Hab.2.1|o
חֲנִיתֶךָ|your spear|Hab.3.11|n
יְגָרְשׁוּהָ|they will drive it out|Zep.2.4|a
וָדָל|and poor|Zep.3.12|o
יִרְפּוּ|they drop|Zep.3.16|a
וְיָגִיל|and he may be glad|Hab.1.15|o
אָגִילָה|I will rejoice|Hab.3.18|o
יָגִיל|he will be glad|Zep.3.17|a
יְנַקֶּה|he will leave unpunished|Nam.1.3|a
וְאַפְסִי|and I only|Zep.2.15|n
בָּרְחֹבוֹת|in the open places|Nam.2.5|n
יְסַדְתּוֹ|you have established it|Hab.1.12|a
הַלֻּחוֹת|the tablets|Hab.2.2|n
קִנְאָתוֹ|his jealousy|Zep.1.18|n
יְבָזּוּם|they will plunder them|Zep.2.9|a
בַּחֲרוֹן|at the burning of|Nam.1.6|n
אַמֵּץ|make strong|Nam.2.2|a
יִרְגְּזוּן|they tremble|Hab.3.7|a
אֶרְגָּז|I trembled|Hab.3.16|a
פָּשַׁעַתְּ|you have transgressed|Zep.3.11|a
יָנִיעַ|he will shake|Zep.2.15|a
הֶחֱרַבְתִּי|I have made desolate|Zep.3.6|a
מְשִׁיחֶךָ|your anointed|Hab.3.13|n
בְּחֶרְמוֹ|in his net|Hab.1.15|n
לְחֶרְמוֹ|to his net|Hab.1.16|n
חֶרְמוֹ|his net|Hab.1.17|n
הַמַּר|bitter|Hab.1.6|o
פָּעָלְךָ|your work|Hab.3.2|n
וְחָסוּ|and they will take refuge|Zep.3.12|a
וְתֵבֵל|and world|Nam.1.5|n
לְמָעוֹז|a refuge|Nam.1.7|n
צַפֵּה|watch|Nam.2.2|a
וַאֲצַפֶּה|so I may watch|Hab.2.1|o
תִּפְרָח|it buds|Hab.3.17|a
אִיֵּי|the islands of|Zep.2.11|n
וְנֹקֵם|and avenging|Nam.1.2|o
וְאָשֵׁם|and he is guilty|Hab.1.11|a
נְוֹת|the pastures of|Zep.2.6|n
עֶבְרָתֶךָ|your fury|Hab.3.8|n
עֶבְרָה|fury|Zep.1.15|n
לְגָבְהָה|to be haughty|Zep.3.11|o
לַכְּפִרִים|for young lions|Nam.2.12|n
וּכְפִירַיִךְ|and your young lions|Nam.2.14|n
שְׁבִיתָם|their captivity|Zep.2.7|n
בַּסַּף|on the threshold|Zep.2.14|n
שְׁבוּתֵיכֶם|your captiviti|Zep.3.20|n
מְנַהֲגוֹת|moaning|Nam.2.8|o
יוֹנִים|doves|Nam.2.8|n
וּמַאֲכָלוֹ|and his food|Hab.1.16|n
הַגַּגּוֹת|the roofs|Zep.1.5|n
יִרְבָּצוּן|they will lie down|Zep.2.7|a
בָּשְׁתָּם|their shame|Zep.3.19|n
הַפִּנּוֹת|the corners|Zep.1.16|n
פִּנּוֹתָם|their corners|Zep.3.6|n
שְׁלֵמִים|complete|Nam.1.12|o
חָלַף|it swept on|Hab.1.11|a
תּוֹכַחְתִּי|my complaint|Hab.2.1|n
אַדִּירָיו|his nobles|Nam.2.6|o
יָעֻפוּ|they fly|Hab.1.8|a
כְּנֶשֶׁר|like an eagle|Hab.1.8|n
וְיִיגְעוּ|so they may labor|Hab.2.13|o
בֶּעָשָׁן|in smoke|Nam.2.14|n
הִרְחִיב|he has made large|Hab.2.5|a
עֲלִילֹתַיִךְ|your practices|Zep.3.11|n
טַרְפֵּךְ|your prey|Nam.2.14|n
הָקִיצָה|wake up|Hab.2.19|a
בְּזַעַם|in indignation|Hab.3.12|n
עַנְוֵי|humble of|Zep.2.3|o
נִתְּכָה|it is poured out|Nam.1.6|a
כַּבְּרָקִים|like lightning flashes|Nam.2.5|n
נָמֵס|melting|Nam.2.11|a
שַׁחוּ|they have bowed down|Hab.3.6|a
בְּרַק|the lightning flash of|Hab.3.11|n
וְהַבְּרֹשִׁים|and the cypresses|Nam.2.4|n
שֹׁאֲגִים|roaring|Zep.3.3|o
כִּדְגֵי|like the fish of|Hab.1.14|n
יָרִיק|he will empty|Hab.1.17|a
שַׁכֵּר|you make drunk|Hab.2.15|o
יְסוֹד|foundation|Hab.3.13|n
נָקַבְתָּ|you pierced|Hab.3.14|a
וּדְגֵי|and the fish of|Zep.1.3|n
כַּעֲמֹרָה|like Amorah|Zep.2.9|p
גַּאֲוָתֵךְ|your pride|Zep.3.11|n
שִׁמְעֲךָ|your report|Hab.3.2|n
בְּכַפְתֹּרֶיהָ|on its capitals|Zep.2.14|n
מְעוֹנָהּ|its dwelling|Zep.3.7|n
בְּרוּרָה|purified|Zep.3.9|o
יוֹבִלוּן|they will bring|Zep.3.10|a
וּפֶרַח|and the blossom of|Nam.1.4|n
הִתְמֹגָגוּ|they melt|Nam.1.5|a
כִּבְרֵכַת|like a pool of|Nam.2.9|n
כְּרֶמֶשׂ|like creeping thing|Hab.1.14|n
יְאַחֵר|it will delay|Hab.2.3|a
חִידוֹת|riddles|Hab.2.6|n
קָלוֹן|shame|Hab.2.16|n
בְּסוּפָה|in storm-wind|Nam.1.3|n
חָגִּי|celebrate a festival|Nam.2.1|a
יְכַזֵּב|it will lie|Hab.2.3|a
נֹשְׁכֶיךָ|pay interest to you|Hab.2.7|o
שַׁלּוֹתָ|you have plundered|Hab.2.8|a
יְשָׁלּוּךָ|they will plunder you|Hab.2.8|a
אֶעְלוֹזָה|I will exult|Hab.3.18|o
וְעָלְזִי|and exult|Zep.3.14|a
נָגֹזּוּ|they will be cut down|Nam.1.12|a
גּוֹעֵר|rebuking|Nam.1.4|o
לְלִבְאֹתָיו|for its lionesses|Nam.2.13|n
וּשְׂאֵתוֹ|and its dignity|Hab.1.7|n
וְיָפֵחַ|and it will pant|Hab.2.3|a
חַכֵּה|wait|Hab.2.3|a
מָחַצְתָּ|you have shattered|Hab.3.13|a
בִּנְגִינוֹתָי|with my stringed instruments|Hab.3.19|n
הַנְּסוֹגִים|those have turned back|Zep.1.6|o
וּמַהֵר|and hurrying|Zep.1.14|o
חַכּוּ|wait|Zep.3.8|a
כַּלַּפִּידִם|like torches|Nam.2.5|n
בְּרִאָה|fat|Hab.1.16|o
קִנּוֹ|his nest|Hab.2.9|n
גָּזַר|someone cuts off|Hab.3.17|a
שֹׁאָה|devastation|Zep.1.15|n
הַרְרֵי|the mountains of|Hab.3.6|n
וּמוֹסְרֹתַיִךְ|and your fetters|Nam.1.13|n
וְנִגְאָלָה|and defiled|Zep.3.1|o
מְאָדָּם|dyed red|Nam.2.4|o
וּמָדוֹן|and contention|Hab.1.3|n
בַּמִּסְתָּר|in the secret place|Hab.3.14|n
וְנוֹטֵר|and maintaining|Nam.1.2|o
בְּקָקוּם|they have laid waste to them|Nam.2.3|a
וּמְעֹנֹתָיו|and its dens|Nam.2.13|n
טְרֵפָה|torn flesh|Nam.2.13|n
וְהִתַּמְּהוּ|and be astounded|Hab.1.5|a
תְּמָהוּ|be astonished|Hab.1.5|a
יִתְמַהְמָהּ|it will delay|Hab.2.3|a
יִעָפוּ|they grow weary|Hab.2.13|a
יִצְרוֹ|his form|Hab.2.18|n
זֶרֶם|a downpour of|Hab.3.10|n
וְגִדְרוֹת|and the folds of|Zep.2.6|n
מְצֻרָה|fortification|Nam.2.2|n
תִּצְעַד|you march|Hab.3.12|a
מַלְבּוּשׁ|clothing|Zep.1.8|n
הִתְקוֹשְׁשׁוּ|gather yourselves together|Zep.2.1|a
וָקוֹשּׁוּ|and gather together|Zep.2.1|a
נוּגֵי|grieved|Zep.3.18|o
גּוּר|the cub of|Nam.2.12|n
חֹרָיו|its hole|Nam.2.13|n
מִזְּאֵבֵי|more than the wolves of|Hab.1.8|n
וַיִּצְבֹּר|and it heaped up|Hab.1.10|a
פֶּתַע|suddenly|Hab.2.7|n
בְּרֹגֶז|in wrath|Hab.3.2|n
רֶשֶׁף|lightning|Hab.3.5|n
יִסְעֲרוּ|they storm|Hab.3.14|a
וּמְצוּקָה|and distress|Zep.1.15|n
הָעַלִּיזָה|jubilant|Zep.2.15|o
זְאֵבֵי|the wolves of|Zep.3.3|n
אֲבַק|the dust of|Nam.1.3|n
וּבְשֶׁטֶף|and with a flood|Nam.1.8|n
מֹטֵהוּ|his yoke-bar|Nam.1.13|n
יִשְׁתַּקְשְׁקוּן|they rush around|Nam.2.5|a
בַּהֲלִיכָתָם|on their journey|Nam.2.6|n
מַכְתִּיר|surrounding|Hab.1.4|o
לְמֶרְחֲבֵי|to the expanses of|Hab.1.6|n
מִנְּמֵרִים|more than leopards|Hab.1.8|n
וְחַדּוּ|and they are keen|Hab.1.8|a
וְרֹזְנִים|and rulers|Hab.1.10|o
יְגֹרֵהוּ|he drags it away|Hab.1.15|a
לִמְשִׁסּוֹת|plunder|Hab.2.7|n
מְסַפֵּחַ|pouring out|Hab.2.15|o
פְּסָלוֹ|he has carved it|Hab.2.18|a
הֲלִיכוֹת|the ways of|Hab.3.6|n
אֹמֶר|a word|Hab.3.9|n
וּשְׁדֵמוֹת|and fields|Hab.3.17|n
נִכְסָף|ashamed|Zep.2.1|o
תַּרְמִית|deceitfulness|Zep.3.13|n`,
`חַגַּי|Chaggai|Hag.1.1|p
פַּחַת|the governor of|Hag.1.1|n
מַרְעִישׁ|about to shake|Hag.2.6|o
אֵפֶר|ash|Mal.3.21|n
שָׂכִיר|a hired laborer|Mal.3.5|o
נְעוּרֶיךָ|your youth|Mal.2.14|n
הֵעִיד|he has testified|Mal.2.14|a
הַזַּיִת|the olive|Hag.2.19|n
הַמַּעֲשֵׂר|the tithe|Mal.3.8|n
לְתַנּוֹת|for the jackals of|Mal.1.3|n
חֶמְדַּת|the precious thing of|Hag.2.7|n
לַתְּשִׁיעִי|of the ninth|Hag.2.10|o
מְגֹאָל|defiled|Mal.1.7|o
הַנָּזִיד|cooked food|Hag.2.12|n
קֹבְעִים|robbing|Mal.3.8|o
הַתִּירוֹשׁ|the new wine|Hag.1.11|n
בְּחֹרֵב|at Chorev|Mal.3.22|p
זְרַעְתֶּם|you have sown|Hag.1.6|a
וְאֶרְצֶה|so I may take pleasure|Hag.1.8|o
בְּרָאָנוּ|he did create us|Mal.2.10|a
וְעַוְלָה|and unrighteousness|Mal.2.6|n
נִחַת|he was in awe|Mal.2.5|a
מְכַבְּסִים|washers|Mal.3.2|o
נִבְגַּד|we do deal treacherously|Mal.2.10|a
בָּגְדָה|it has acted treacherously|Mal.2.11|a
בָּגַדְתָּה|you have dealt treacherously|Mal.2.14|a
יִבְגֹּד|anyone deal treacherously|Mal.2.15|a
וַיַּקְשֵׁב|and he paid attention|Mal.3.16|a
בָּזִינוּ|we have despised|Mal.1.6|a
נִבְזִים|despised|Mal.2.9|o
אֶהֱרוֹס|I will tear down|Mal.1.4|a
תָּאִירוּ|you will set light to|Mal.1.10|a
וְחָמַלְתִּי|and I will have compassion|Mal.3.17|a
בְּעֶדְרוֹ|among his flock|Mal.1.14|n
דָּי|sufficiency|Mal.3.10|n
לְבוּשׁוֹ|his clothing|Mal.2.16|n
מְצָרֵף|a refiner|Mal.3.2|o
וְהָרִמּוֹן|and the pomegranate|Hag.2.19|n
מִטָּל|from dew|Hag.1.10|n
וְהִרְעַשְׁתִּי|and I will shake|Hag.2.7|a
וּבַבָּרָד|and with hail|Hag.2.17|n
וּבְחָנוּנִי|and test me|Mal.3.10|a
בָּחֲנוּ|they have tested|Mal.3.15|a
לְפֶחָתֶךָ|to your governor|Mal.1.8|n
הוֹגַעְתֶּם|you have wearied|Mal.2.17|a
הוֹגָעְנוּ|we did weary|Mal.2.17|a
וּפִתְאֹם|and suddenly|Mal.3.1|o
זִכָּרוֹן|remembrance|Mal.3.16|n
וּבְמִישׁוֹר|and in uprightness|Mal.2.6|n
תְּשַׁכֵּל|it will prove barren|Mal.3.11|a
מְבוֹאוֹ|its setting|Mal.1.11|n
שָׁנִיתִי|I change|Mal.3.6|a
לְחֹם|to be warm|Hag.1.6|o
מִשְׂתַּכֵּר|earning wages|Hag.1.6|o
לְשָׁכְרָה|to become drunk|Hag.1.6|o
וַהֲרִיקֹתִי|and I will pour out|Mal.3.10|a
וְזָרְחָה|and it will rise|Mal.3.20|a
כָּלְאוּ|they have withheld|Hag.1.10|a
כָּלְאָה|it has withheld|Hag.1.10|a
וּשְׁפָלִים|and lowly|Mal.2.9|o
הַיֶּקֶב|the wine vat|Hag.2.16|n
וְאִשְּׁרוּ|and they will call blessed|Mal.3.12|a
מְאַשְּׁרִים|calling blessed|Mal.3.15|o
כַּחוֹתָם|like signet ring|Hag.2.23|n
הַפִּסֵּחַ|the lame|Mal.1.13|o
גֹּעֵר|about to rebuke|Mal.2.3|o
וְגָעַרְתִּי|and I will rebuke|Mal.3.11|a
מוֹרָאִי|my fear|Mal.1.6|n
וְהִפַּחְתֶּם|and you sniff at|Mal.1.13|a
מוֹרָא|fear|Mal.2.5|n
חֲפֵצִים|delighting|Mal.3.1|o
עֲרֵמַת|a heap of|Hag.2.16|n
לַחְשֹׂף|to draw|Hag.2.16|o
גֵּאַלְנוּךָ|we have defiled you|Mal.1.7|a
וְלִהַט|and it will set ablaze|Mal.3.19|a
קַדְמֹנִיּוֹת|former|Mal.3.4|o
וְעָרְבָה|and it will be pleasing|Mal.3.4|a
סְגֻלָּה|a possession|Mal.3.17|n
וְזִקַּק|and he will refine|Mal.3.3|a
וְעָנָף|and branch|Mal.3.19|n
סְפוּנִים|covered|Hag.1.4|o
בַּמְכַשְּׁפִים|on the sorcerers|Mal.3.5|o
קְבַעֲנוּךָ|we have robbed you|Mal.3.8|a`,
`אַיֵּה|where|Zec.1.5|o
קִנֵּאתִי|I am jealous|Zec.1.14|a
וּבַמֶּרְכָּבָה|and with the chariot|Zec.6.2|n
הַס|hush|Zec.2.17|a
רָנִּי|shout for joy|Zec.2.14|a
מֵהִתְיַצֵּב|from when presented themselves|Zec.6.5|o
וַיָּעַד|and he admonished|Zec.3.6|a
נִקָּה|he will be purged|Zec.5.3|a
וְיָתוֹם|and fatherless|Zec.7.10|n
זֵרוּ|they scattered|Zec.2.2|a
עָפָה|flying|Zec.5.1|o
לְזִכָּרוֹן|to a memorial|Zec.6.14|n
הַהֲדַסִּים|the myrtle trees|Zec.1.8|n
הַיִּצְהָר|the fresh oil|Zec.4.14|n
וְנָחַל|and he will inherit|Zec.2.16|a
הִשִּׂיגוּ|they did overtake|Zec.1.6|a
נֵרֹתֶיהָ|its lamps|Zec.4.2|n
לַנֵּרוֹת|to the lamps|Zec.4.2|n
תְּרַחֵם|you will have compassion on|Zec.1.12|a
בְּרַחֲמִים|with compassion|Zec.1.16|n
וְרַחֲמִים|and compassion|Zec.7.9|n
יִסְּדוּ|they have founded|Zec.4.9|a
מְנוֹרַת|a lampstand of|Zec.4.2|n
הַמְּנוֹרָה|the lampstand|Zec.4.11|n
וּמַעֲלְלֵיכֶם|and your deeds|Zec.1.4|n
וּכְמַעֲלָלֵינוּ|and according to our deeds|Zec.1.6|n
וְשֹׁקָטֶת|and undisturbed|Zec.1.11|o
זֵיתִים|olive trees|Zec.4.3|n
הָאָלָה|the curse|Zec.5.3|n
קָצַף|he was angry|Zec.1.2|a
קָצַפְתִּי|I was angry|Zec.1.15|a
יִצְמָח|he will sprout|Zec.6.12|a
וּלְבָנִים|and white|Zec.1.8|o
וְקֶצֶף|and anger|Zec.1.15|n
וְהַלְּבָנִים|and the white|Zec.6.6|o
וְהַשָּׂטָן|and the accuser|Zec.3.1|o
הַשָּׂטָן|the accuser|Zec.3.2|o
תָּדִין|you will govern|Zec.3.7|a
לְמִישֹׁר|level ground|Zec.4.7|n
הַתֵּימָן|the south|Zec.6.6|n
וְהָעֲטָרֹת|and the crown|Zec.6.14|n
צַמְתֶּם|you fasted|Zec.7.5|a
צַמְתֻּנִי|you did fast for me|Zec.7.5|a
וּמַשְׁתִּי|and I will remove|Zec.3.9|a
לְעַשְׁתֵּי|of one|Zec.1.7|n
שִׁבֲּלֵי|the clusters of|Zec.4.12|n
הַמְרִיקִים|which are pouring out|Zec.4.12|o
מִמְּעוֹן|from the dwelling place of|Zec.2.17|n
הַגַּנָּב|the thief|Zec.5.4|n
הַשֹּׁלְלִים|who plundered|Zec.2.12|o
תְּבַצַּעְנָה|they will finish|Zec.4.9|a
וְגֻלָּהּ|and a bowl|Zec.4.2|n
הַגֻּלָּה|the bowl|Zec.4.3|n
הָרִשְׁעָה|wickedness|Zec.5.8|n
מְשׁוֹטְטִים|roving about|Zec.4.10|o
זָעַמְתָּה|you have been indignant|Zec.1.12|a
פִּתֻּחָהּ|its engraving|Zec.3.9|n
הִנָּזֵר|I will consecrate myself|Zec.7.3|o
עֹפֶרֶת|lead|Zec.5.7|n
הָעֹפֶרֶת|lead|Zec.5.8|n
וּשְׁלֵוָה|and at ease|Zec.7.7|o
וְאֵסָעֲרֵם|and I will storm them away|Zec.7.14|o
הַהַדַסִּים|the myrtle trees|Zec.1.10|n
לְשִׂטְנוֹ|to accuse him|Zec.3.1|o
הַבְּדִיל|tin|Zec.4.10|n
הַחֲסִידָה|stork|Zec.5.9|n
שְׁחֹרִים|black|Zec.6.2|o
הַשְּׁחֹרִים|black|Zec.6.6|o`,
`גֶּשֶׁם|rain|Zec.10.1|n
תִּפְאֶרֶת|the splendor of|Zec.12.7|n
אַפְסֵי|the ends of|Zec.9.10|n
מִשְׁנֶה|double|Zec.9.12|n
וְצוֹם|and the fast of|Zec.8.19|n
יְבוּלָהּ|its produce|Zec.8.12|n
יִגֹּף|he will strike|Zec.14.12|a
שְׂכַר|the wage of|Zec.8.10|n
שְׂכָרִי|my wage|Zec.11.12|n
וָאֶגְדַּע|and I cut up|Zec.11.10|a
מַקְלִי|my staff|Zec.11.10|n
לָחֹג|to celebrate a festival|Zec.14.18|o
זָמַמְתִּי|I planned|Zec.8.14|a
מְהוּמַת|a panic of|Zec.14.13|n
וְיֹסֵד|and founded|Zec.12.1|o
יֶאְשָׁמוּ|they will be held guilty|Zec.11.5|a
עֲצוּמִים|mighty|Zec.8.22|o
וּשְׂכַר|and the wage of|Zec.8.10|n
פְּדִיתִים|I have redeemed them|Zec.10.8|a
וְתָחִיל|so it may be in anguish|Zec.9.5|o
חֲדָלוּ|refrain|Zec.11.12|a
שֻׁדָּדוּ|they have been devastated|Zec.11.2|a
וְאֶזְרָעֵם|and I will sow them|Zec.10.9|o
הַגָּמָל|the camel|Zec.14.15|n
חִצּוֹ|his arrow|Zec.9.14|n
הַשָּׁוא|worthlessness|Zec.10.2|n
וְתִפְאֶרֶת|and the splendor of|Zec.12.7|n
וְנִבְקַע|and it will be split open|Zec.14.4|a
בְּתֻלוֹת|young women|Zec.9.17|n
לְהָפֵיר|to break|Zec.11.10|o
וַתֻּפַר|and it was broken|Zec.11.11|a
הַמַּכּוֹת|the wounds|Zec.13.6|n
רִחַמְתִּים|I have compassion on them|Zec.10.6|a
מִנְּעוּרָי|since my youth|Zec.13.5|n
יָגֵל|it may rejoice|Zec.10.7|a
הָרִיעִי|shout for joy|Zec.9.9|a
בִּרְחֹבוֹת|in the open places of|Zec.8.4|n
וּרְחֹבוֹת|and the open places of|Zec.8.5|n
יַחְמוֹל|he will have compassion|Zec.11.5|a
וּמְטַר|and the rain of|Zec.10.1|n
יְכַלְכֵּל|he will sustain|Zec.11.16|a
וְחֵרֶם|and total destruction|Zec.14.11|n
הַטֻּמְאָה|uncleanness|Zec.13.2|n
בְּהַקְצִיף|when provoked to anger|Zec.8.14|o
הַתִּקְוָה|hope|Zec.9.12|n
וּצְרַפְתִּים|and I will refine them|Zec.13.9|a
כַּמִּזְרָק|like bowl|Zec.9.15|n
טוּבוֹ|its goodness|Zec.9.17|n
כְּפִירִים|young lions|Zec.11.3|n
וָאַכְחִד|and I annihilated|Zec.11.8|a
וְהַנִּכְחֶדֶת|and the is being destroyed|Zec.11.9|o
תִּכָּחֵד|let it be destroyed|Zec.11.9|a
הַנִּכְחָדוֹת|those are being destroyed|Zec.11.16|o
כַּמִּזְרָקִים|like the bowls|Zec.14.20|n
טַלָּם|their dew|Zec.8.12|n
וּשְׁבֻעַת|and an oath of|Zec.8.17|n
הֵילֵל|wail|Zec.11.2|a
וְסָפְדָה|and it will mourn|Zec.12.12|a
הָעַתּוּדִים|the leaders|Zec.10.3|n
וּלְנִדָּה|and for impurity|Zec.13.1|n
וְשִׁקֻּצָיו|and its detestable things|Zec.9.7|n
וּבִשְּׁלוּ|and they will boil|Zec.14.21|a
אַדִּרִים|majestic|Zec.11.2|o
מַגֵּפַת|the plague of|Zec.14.15|n
כַּמַּגֵּפָה|like the plague|Zec.14.15|n
נֵזֶר|a crown|Zec.9.16|n
וְגִבַּרְתִּי|and I will make strong|Zec.10.6|a
וְגִבַּרְתִּים|and I will make them strong|Zec.10.12|a
בְּסַעֲרוֹת|in the storm winds of|Zec.9.14|n
יִגְוָעוּ|they will perish|Zec.13.8|a
נוֹגֵשׂ|ruler|Zec.10.4|o
כְּכִיּוֹר|like a pot of|Zec.12.6|n
קֶלַע|a sling|Zec.9.15|n
וַיִּשְׁקְלוּ|and they weighed out|Zec.11.12|a
כַּחֵשׁ|to deceive|Zec.13.4|o
וְעַזָּה|and Azzah|Zec.9.5|p
מֵעַזָּה|from Azzah|Zec.9.5|p
כַּבָּרָק|like lightning|Zec.9.14|n
וּפַרְסֵיהֶן|and their hooves|Zec.11.16|n
וְהַקּוֹסְמִים|and the diviners|Zec.10.2|o
זְנַחְתִּים|I had rejected them|Zec.10.6|a
אֶפְקַח|I will open|Zec.12.4|a
וּמָשׁ|and it will depart|Zec.14.4|a
בַּקַּיִץ|in the summer|Zec.14.8|n
וְחָרוּץ|and gold|Zec.9.3|n
יָפְיוֹ|its beauty|Zec.9.17|n
וּבַמֶּרְחַקִּים|and in the distant places|Zec.10.9|n
מַקְלוֹת|staffs|Zec.11.7|n
וְתַחֲנוּנִים|and supplications|Zec.12.10|n
מָקוֹר|a fountain|Zec.13.1|n
וַאעְשִׁר|so I may gain riches|Zec.11.5|o
הַיְקָר|the value|Zec.11.13|n
הָעֲצַבִּים|the idols|Zec.13.2|n
כְּמִסְפֵּד|like mourning|Zec.12.10|n
וְהָמֵר|and they will show bitterness|Zec.12.10|o
כְּהָמֵר|as shows bitterness|Zec.12.10|o
הַמִּסְפֵּד|the mourning|Zec.12.11|n
כְּמִסְפַּד|like the mourning of|Zec.12.11|n
יִקְבֵי|the wine presses of|Zec.14.10|n
וְלָחֹג|and to celebrate a festival|Zec.14.16|o
וְכָבְשׁוּ|and they will subdue|Zec.9.15|a
צָבְאוּ|they have waged war|Zec.14.12|a
בְּטִיט|in the mud of|Zec.10.5|n
וּכְלַפִּיד|and like a torch of|Zec.12.6|n
מִשְׁעַנְתּוֹ|his staff|Zec.8.4|n
בּוֹסִים|treading down|Zec.10.5|o
אֶשְׁרְקָה|I will whistle|Zec.10.8|o
אַדַּרְתָּם|their splendor|Zec.11.3|n
הַיָּחִיד|only|Zec.12.10|o
עֲמִיתִי|my community|Zec.13.7|n
אֲסִירַיִךְ|your prisoners|Zec.9.11|n
מְצוּלוֹת|the depths of|Zec.10.11|n
יָקַרְתִּי|I was valued|Zec.11.13|a
דָּקָרוּ|they have pierced through|Zec.12.10|a
הָמֵק|he will cause to rot|Zec.14.12|o
תִּמַּקְנָה|they will rot|Zec.14.12|a
תִּמַּק|it will rot|Zec.14.12|a
מֵחֶזְיֹנוֹ|from his vision|Zec.13.4|n
קְרָב|battle|Zec.14.3|n
עַיִר|a male donkey|Zec.9.9|n
מַלְקוֹשׁ|spring rain|Zec.10.1|n
הַבָּצִיר|of the vintage|Zec.11.2|n
וַתִּצְבָּר|and it heaped up|Zec.9.3|a
שַׁאֲגַת|the roaring of|Zec.11.3|n
וּבָחֹרֶף|and in the winter|Zec.14.8|n
בְּחֹרֵיהֶן|in their sockets|Zec.14.12|n
וְנָשַׁסּוּ|and they will be plundered|Zec.14.2|a`
];
const naviPhrases = [
`וַנִּשְׁמַע וַיִּמַּס לְבָבֵנוּ|1|and we heard/and it melted/our heart|Jos.2.11
לֹא יִתְיַצֵּב אִישׁ לְפָנֶיךָ|1|not/he will stand/anyone/before you|Jos.1.5
מָלֵא עַל כָּל גְּדוֹתָיו|3|it is full/over/all/its banks|Jos.3.15
וַתִּטְמְנֵם בְּפִשְׁתֵּי הָעֵץ|1|and she had hidden them/among the flax of/the tree|Jos.2.6
בַּיַּבָּשָׁה עָבַר יִשְׂרָאֵל|0|on the dry ground/it passed over/Yisrael|Jos.4.22
שַׁל נַעַלְךָ מֵעַל רַגְלֶךָ|1|take off/your sandal/from on/your foot|Jos.5.15
נְשֵׁיכֶם טַפְּכֶם וּמִקְנֵיכֶם|1|your wives/your little one/and your livestock|Jos.1.14
פֶּן יִפְגְּעוּ בָכֶם|1|lest/they should meet/you|Jos.2.16
וַיֵּלְכוּ כִתְמוֹל שִׁלְשׁוֹם|2|and they went/as yesterday/three days ago|Jos.4.18
בְּאָכְלָם מֵעֲבוּר הָאָרֶץ|1|when they ate/some of the produce of/the land|Jos.5.12
מַצַּב רַגְלֵי הַכֹּהֲנִים|0|the standing-place of/the feet of/the kohanim|Jos.4.9
וַיִּשְׁבֹּת הַמָּן מִמָּחֳרָת|2|and it ceased/the mon/from next day|Jos.5.12
וְנַחְבֵּתֶם שָׁמָּה שְׁלֹשֶׁת יָמִים|0|and you will hide yourselves/there/three/days|Jos.2.16
מִמַּצַּב רַגְלֵי הַכֹּהֲנִים|0|from the standing-place of/the feet of/the kohanim|Jos.4.3
מִתְּבוּאַת אֶרֶץ כְּנַעַן|0|some of the produce of/the land of/Kenaan|Jos.5.12
גַּלּוֹתִי אֶת חֶרְפַּת מִצְרַיִם|0|I have rolled away/·/the reproach of/Egypt|Jos.5.9
רַק חֲזַק וֶאֱמַץ מְאֹד|2|only/be strong/and be bold/exceedingly|Jos.1.7
תַּנְחִיל אֶת הָעָם הַזֶּה|0|you will cause to inherit/·/the people/this|Jos.1.6
בַּחַלּוֹן אֲשֶׁר הוֹרַדְתֵּנוּ בוֹ|0|in the window/which/you let us down/in it|Jos.2.18
וַתִּקְשֹׁר אֶת תִּקְוַת הַשָּׁנִי|3|and she bound/·/the cord of/the scarlet|Jos.2.21`,
`עַד יִקֹּם גּוֹי אֹיְבָיו|1|until/it avenged itself on/nation/its enemies|Jos.10.13
וּלְעוֹג מֶלֶךְ הַבָּשָׁן|0|and to Og/the king of/Bashan|Jos.9.10
וְהִנֵּה עָלָה עֲשַׁן הָעִיר הַשָּׁמַיְמָה|2|and there/it went up/the smoke of/the city/to the heavens|Jos.8.20
תַּצִּיתוּ אֶת הָעִיר בָּאֵשׁ|0|you will set on fire/·/the city/with fire|Jos.8.8
וְאֵת כָּל אֶרֶץ גֹּשֶׁן|3|·/all/the land of/Goshen|Jos.10.41
יָרִיעוּ כָל הָעָם|0|they will shout/all/the people|Jos.6.5
עַד הֲסִירְכֶם הַחֵרֶם|2|until/remove you/the devoted thing|Jos.7.13
וַיִּדֹּם הַשֶּׁמֶשׁ וְיָרֵחַ עָמָד|0|and it was still/the sun/and moon/it stood still|Jos.10.13
יִשְׂאוּ שִׁבְעָה שׁוֹפְרוֹת יוֹבְלִים|3|they will carry/seven/the trumpets of/rams’ horns|Jos.6.6
וַיַּצִּיתוּ אֶת הָעִיר|0|and they set on fire/·/the city|Jos.8.19
לָמָּה רִמִּיתֶם אֹתָנוּ לֵאמֹר|1|why/you did deceive/us/saying|Jos.9.22
אֲשֶׁר נֶחְבְּאוּ שָׁם|1|where/they had hidden themselves/there|Jos.10.27
וּבְכֹל חוֹף הַיָּם הַגָּדוֹל|1|and in all/the coast of/the sea/great|Jos.9.1
וְהָיָה הַנִּלְכָּד בַּחֵרֶם|2|and it will be/the is taken by lot/with the devoted thing|Jos.7.15
אֶת פִּי הַמְּעָרָה|2|·/the mouth of/the cave|Jos.10.22
אֶל עָרֵי הַמִּבְצָר|2|into/the cities of/fortification|Jos.10.20
גֹּלּוּ אֲבָנִים גְּדֹלוֹת|0|roll/stones/large|Jos.10.18
עַד יוֹם אָמְרִי אֲלֵיכֶם הָרִיעוּ|4|until/day/I say/to you/shout|Jos.6.10
אֲשֶׁר לֹא הֵנִיף עֲלֵיהֶן|2|which/not/anyone has wielded/on them|Jos.8.31
וְלוּ הוֹאַלְנוּ וַנֵּשֶׁב|1|and if/we had been willing/and we had remained|Jos.7.7`,
`אֶת סוּסֵיהֶם עִקֵּר|2|·/their horses/he hamstrung|Jos.11.9
וְהָיוּ תֹּצְאוֹת הַגְּבוּל|1|and they are/the extremities of/the territory|Jos.15.4
עַזָּה בְּנוֹתֶיהָ וַחֲצֵרֶיהָ|0|Azzah/its daughters/and its villages|Jos.15.47
אֵת גֻּלֹּת עִלִּיּוֹת|1|·/springs/upper|Jos.15.19
כַּחוֹל אֲשֶׁר עַל שְׂפַת הַיָּם|0|like the sand/which/on/the shore of/the sea|Jos.11.4
הַמִּבְדָּלוֹת לִבְנֵי אֶפְרַיִם|0|the separate places/for the descendants of/Efrayim|Jos.16.9
וְכֹל עָרֵי הַמִּישֹׁר|2|and all/the cities of/the plain|Jos.13.21
וְתָאַר הַגְּבוּל מֵרֹאשׁ הָהָר|0|and it turns/the border/from the top of/the mountain|Jos.15.9
עָרֵי מַמְלְכוּת עוֹג|1|the cities of/the kingdom of/Og|Jos.13.31
אֶת סוּסֵיהֶם תְּעַקֵּר|2|·/their horses/you will hamstring|Jos.11.6
אֲשֶׁר נִחַל מֹשֶׁה|1|which/he gave as a possession/Moshe|Jos.13.32
אֲשֶׁר נִחֲלוּ אוֹתָם|1|which/they gave as a possession/them|Jos.14.1
וְהָיוּ תֹּצְאוֹת הַגְּבוּל|1|and they are/the extremities of/the territory|Jos.15.11
וְאֵלֶּה אֲשֶׁר נָחֲלוּ בְנֵי יִשְׂרָאֵל|2|and these/which/they inherited/the people of/Yisrael|Jos.14.1
עַל אֹדוֹתַי וְעַל אֹדוֹתֶיךָ|3|on/my causes/and on/your causes|Jos.14.6
כָּל מַמְלְכוּת עוֹג בַּבָּשָׁן|2|all/the kingdom of/Og/in Bashan|Jos.13.12
אַתָּה זָקַנְתָּה בָּאתָ בַיָּמִים|1|you/you are old/you have come/in days|Jos.13.1
וַתְּסִיתֵהוּ לִשְׁאוֹל מֵאֵת אָבִיהָ שָׂדֶה|0|and she incited him/to ask/from with/her father/a field|Jos.15.18
וּבֵרֵאתָ לְךָ שָׁם|0|and you will cut down/for yourself/there|Jos.17.15
עוֹג מֶלֶךְ הַבָּשָׁן|0|Og/the king of/Bashan|Jos.12.4`,
`וְהָיוּ תֹצְאֹתָיו הַיָּמָּה|1|and they are/its extremities/to the sea|Jos.19.29
הוּא יֶהְדֳּפֵם מִפְּנֵיכֶם|1|he/he will drive them out/from before you|Jos.23.5
הָבוּ לָכֶם שְׁלֹשָׁה אֲנָשִׁים|0|provide/for yourselves/three/men|Jos.18.4
אֶת עִיר מִקְלַט הָרֹצֵחַ|2|·/the city of/the refuge of/the killer|Jos.21.38
וָאֶשְׁלַח לִפְנֵיכֶם אֶת הַצִּרְעָה|3|and I sent/before you/·/the hornet|Jos.24.12
אֶת עִיר מִקְלַט הָרֹצֵחַ|2|·/the city of/the refuge of/the killer|Jos.21.27
וְהָיוּ תֹּצְאוֹת הַגְּבוּל|1|and they are/the extremities of/the territory|Jos.18.19
וּדְבַקְתֶּם בְּיֶתֶר הַגּוֹיִם הָאֵלֶּה|0|and you will cling/to the remainder of/the nations/these|Jos.23.12
וְהָיְתָה בָכֶם לְעֵדָה|2|and it will become/on you/a witness|Jos.24.27
וְהַיַּרְדֵּן יִגְבֹּל אֹתוֹ|1|and the Yarden/it borders/it|Jos.18.20
וַתְּגָרֶשׁ אוֹתָם מִפְּנֵיכֶם|0|and it drove out/them/from before you|Jos.24.12
תְּנוּ לָכֶם אֶת עָרֵי הַמִּקְלָט|4|assign/for yourselves/·/the cities of/refuge|Jos.20.2
כְּרָמִים וְזֵיתִים אֲשֶׁר לֹא נְטַעְתֶּם|1|vineyards/and olive trees/which/not/you had planted|Jos.24.13
וְהָיוּ תֹּצְאוֹת גְּבוּלָם|1|and they are/the extremities of/their territory|Jos.19.22
וְהִתְחַתַּנְתֶּם בָּהֶם וּבָאתֶם בָּהֶם|0|and you will intermarry/with them/and you will go/among them|Jos.23.12
וְהָיוּ לָכֶם לְפַח וּלְמוֹקֵשׁ|3|and they will become/for you/a trap/and a snare|Jos.23.13
מַכֵּה נֶפֶשׁ בִּשְׁגָגָה|2|strikes down/a person/by inadvertence|Jos.20.3
מָעַל מַעַל בַּחֵרֶם|0|he did act unfaithfully/unfaithfulness/in the devoted thing|Jos.22.20
וּמִמַּחֲצִית מַטֵּה מְנַשֶּׁה|0|and from half of/the tribe of/Menashe|Jos.21.25
וּלְשֹׁטֵט בְּצִדֵּיכֶם וְלִצְנִנִים בְּעֵינֵיכֶם|2|and a scourge/in your sides/and thorns/in your view|Jos.23.13`,
`וַתֹּאמֶר לוֹ הָבָה לִּי בְרָכָה|2|and she said/to him/give/to me/a blessing|Jdg.1.15
כִּי לֹא שָׁלַף הַחֶרֶב|2|that/not/he drew out/the sword|Jdg.3.22
מִן הַפְּסִילִים אֲשֶׁר אֶת הַגִּלְגָּל|1|from/the idols/which/with/Gilgal|Jdg.3.19
וַיָּבֹא גַם הַנִּצָּב אַחַר הַלַּהַב|2|and it went/also/the hilt/after/the blade|Jdg.3.22
וְהוּא עָבַר אֶת הַפְּסִילִים|3|and he/he passed by/·/the idols|Jdg.3.26
דְּבַר סֵתֶר לִי אֵלֶיךָ|1|a word of/secrecy/to me/to you|Jdg.3.19
וְהִנֵּה בָרָק רֹדֵף אֶת סִיסְרָא|1|and there/Barak/pursuing/·/Sisera|Jdg.4.22
לֹא אָפֵר בְּרִיתִי אִתְּכֶם|1|not/I will break/my covenant/with you|Jdg.2.1
וְהִיא יוֹשֶׁבֶת תַּחַת תֹּמֶר דְּבוֹרָה|4|and she/dwelling/under/the palm tree of/Devorah|Jdg.4.5
וַתִּתְקַע אֶת הַיָּתֵד בְּרַקָּתוֹ|2|and she drove/·/the peg/in his temple|Jdg.4.21
אֶת עִיר הַתְּמָרִים|1|·/the city of/the palm trees|Jdg.3.13
וַתָּבוֹא אֵלָיו בַּלָּאט|2|and she went/to him/in secrecy|Jdg.4.21
הַרְאֵנוּ נָא אֶת מְבוֹא הָעִיר|3|show us/please/·/the entrance of/the city|Jdg.1.24
וְהִנֵּה דַּלְתוֹת הָעֲלִיָּה|2|and there/the doors of/the roof chamber|Jdg.3.24
וַיֵּרֶד סִיסְרָא מֵעַל הַמֶּרְכָּבָה|1|and he went down/Sisera/from on/the chariot|Jdg.4.15
וְשַׂר צְבָאוֹ סִיסְרָא|2|and the commander of/his army/Sisera|Jdg.4.2
וַיִּסְגֹּר הַחֵלֶב בְּעַד הַלַּהַב|3|and it closed up/the fat/behind/the blade|Jdg.3.22
וַיַּרְאֵם אֶת מְבוֹא הָעִיר|2|and he showed them/·/the entrance of/the city|Jdg.1.25
אֵת גֻּלֹּת עִלִּית|1|·/springs/upper|Jdg.1.15
וַיַּזְעֵק סִיסְרָא אֶת כָּל רִכְבּוֹ|1|and he summoned/Sisera/·/all/his chariotry|Jdg.4.13`,
`אֶת קוֹצֵי הַמִּדְבָּר|1|with/the thorns of/the wilderness|Jdg.8.7
אָז יְרַד שָׂרִיד|2|then/he went down/survivor|Jdg.5.13
אֶת קְצֵה הַמִּשְׁעֶנֶת אֲשֶׁר בְּיָדוֹ|2|·/the end of/the staff/which/in his hand|Jdg.6.21
הַבָּשָׂר שָׂם בַּסַּל|2|the meat/he put/in the basket|Jdg.6.19
וְכֹל אֲשֶׁר יִכְרַע עַל בִּרְכָּיו|2|and every/who/he will bow down/on/his knees|Jdg.7.5
וְעַל כָּל הָאָרֶץ חֹרֶב|3|and on/all/the ground/dryness|Jdg.6.37
וַיַּחַץ אֶת שְׁלֹשׁ מֵאוֹת הָאִישׁ|0|and he divided/·/three/hundred/the man|Jdg.7.16
אֶת הַמִּנְהָרוֹת אֲשֶׁר בֶּהָרִים|1|·/the dens/which/in the mountains|Jdg.6.2
וָאֲגָרֵשׁ אוֹתָם מִפְּנֵיכֶם|0|and I drove out/them/from before you|Jdg.6.9
וְיִשָּׂשכָר כֵּן בָּרָק|2|and Yissachar/so/Barak|Jdg.5.15
וַיִּקַּח אֶת הַשַּׂהֲרֹנִים|2|and he took/·/the ornaments|Jdg.8.21
וְהָלְמָה סִיסְרָא מָחֲקָה רֹאשׁוֹ|2|and she struck/Sisera/she shattered/his head|Jdg.5.26
רֹאשׁ הָאַשְׁמֹרֶת הַתִּיכוֹנָה|1|the beginning of/the watch/middle|Jdg.7.19
שְׁלַל צְבָעִים לְסִיסְרָא|1|the plunder of/colored cloth/for Sisera|Jdg.5.30
וַתִּשְׁקֹט הָאָרֶץ אַרְבָּעִים שָׁנָה|0|and it was at peace/the land/forty/year|Jdg.8.28
כָּרְעוּ עַל בִּרְכֵיהֶם|2|they bowed down/on/their knees|Jdg.7.6
אִם זָרַע יִשְׂרָאֵל|1|if/it sowed/Yisrael|Jdg.6.3
עַד שַׁקַּמְתִּי דְּבוֹרָה|2|until/that I arose/Devorah|Jdg.5.7
וַיֹּאמֶר הִנֵּה חֲלוֹם חָלַמְתִּי|3|and he said/here/a dream/I have dreamed|Jdg.7.13
וַתָּעָז יַד מִדְיָן|0|and it prevailed/the hand of/Midyan|Jdg.6.2`,
`וַיָּבֹאוּ אֶל צְרִיחַ|2|and they went/into/the underground chamber of|Jdg.9.46
וַיִּצָּעֵק אִישׁ אֶפְרַיִם|0|and it was summoned/the man of/Efrayim|Jdg.12.1
וַיֶּאֶרְבוּ עַל שְׁכֶם|0|and they lay in wait/on/Shechem|Jdg.9.34
וַיַּצִּיתוּ עֲלֵיהֶם אֶת הַצְּרִיחַ|0|and they set on fire/them over/·/the underground chamber|Jdg.9.49
תֵּצֵא אֵשׁ מִן הָאָטָד|3|let it go out/a fire/from/the thorn bush|Jdg.9.15
וְאִם כִּגְמוּל יָדָיו|1|and if/according to the dealing of/his hands|Jdg.9.16
עַל גַּג הַמִּגְדָּל|2|on/the roof of/the tower|Jdg.9.51
וַיִּכְרֹת שׂוֹכַת עֵצִים|1|and he cut off/a branch of/wood|Jdg.9.48
וַיִּתֹּץ אֶת הָעִיר|0|and he pulled down/·/the city|Jdg.9.45
וַיִּקַּח אֲבִימֶלֶךְ אֶת הַקַּרְדֻּמּוֹת בְּיָדוֹ|3|and he took/Avimelech/·/the axes/in his hand|Jdg.9.48
וַיֹּאמֶר לוֹ שְׁלֹף חַרְבְּךָ וּמוֹתְתֵנִי|2|and he said/to him/draw/your sword/and kill me|Jdg.9.54
וַיִּכָּנְעוּ בְּנֵי עַמּוֹן|0|and they were subdued/the people of/Ammon|Jdg.11.33
הַרְפֵּה מִמֶּנִּי שְׁנַיִם חֳדָשִׁים|0|refrain/from me/two/months|Jdg.11.37
פָּשְׁטוּ עַל כָּל אֲשֶׁר בַּשָּׂדֶה|0|they made a raid/on/all/who/in the field|Jdg.9.44
וַיִּרְעֲצוּ וַיְרֹצְצוּ אֶת בְּנֵי יִשְׂרָאֵל|0|and they shattered/and they crushed/·/the people of/Yisrael|Jdg.10.8
וַיֶּחֱצֵם לִשְׁלֹשָׁה רָאשִׁים|0|and he divided them/into three/companies|Jdg.9.43
וּמִגְדַּל עֹז הָיָה בְתוֹךְ הָעִיר|0|and a tower of/strength/it was/in the middle of/the city|Jdg.9.51
עַל שִׁבְעִים עֲיָרִם|2|on/seventy/donkeys|Jdg.12.14
וּפָשַׁטְתָּ עַל הָעִיר|0|and you will make a raid/on/the city|Jdg.9.33
עִם אֵלוֹן מֻצָּב|1|near/great tree/set up|Jdg.9.6`,
`אֶת פֶּסֶל מִיכָה|1|·/the carved image of/Michah|Jdg.18.31
אֲשֶׁר לֹא חֹרָבוּ|2|which/not/they had been dried|Jdg.16.8
לוּלֵא חֲרַשְׁתֶּם בְּעֶגְלָתִי|2|if not/you had plowed/with my heifer|Jdg.14.18
וַתְּיַשְּׁנֵהוּ עַל בִּרְכֶּיהָ|2|and she made sleep him/on/her knees|Jdg.16.19
הַחִידָה חַדְתָּ לִבְנֵי עַמִּי|1|the riddle/you have asked riddle/to sons of/my people|Jdg.14.16
וּמָנוֹחַ וְאִשְׁתּוֹ רֹאִים|0|and Manoach/and his wife/looking|Jdg.13.20
בִּשְׁנַיִם עֲבֹתִים חֲדָשִׁים|1|with two/ropes/new|Jdg.15.13
וַיְהִי מִיָּמִים בִּימֵי קְצִיר חִטִּים|4|and it was/from days/in the days of/the harvest of/wheat|Jdg.15.1
וַיָּחֶל שְׂעַר רֹאשׁוֹ לְצַמֵּחַ|1|and it began/the hair of/his head/to grow back|Jdg.16.22
אִם תַּעְצְרֵנִי לֹא אֹכַל בְּלַחְמֶךָ|1|if/you will detain me/not/I will eat/in your food|Jdg.13.16
אֶת הַתְּשׁוּעָה הַגְּדֹלָה|1|·/the victory/great|Jdg.15.18
וַיַּעַשׂ אֵפוֹד וּתְרָפִים|2|and he made/an ephod/and teraphim|Jdg.17.5
וְנָתַתִּי לָכֶם שְׁלֹשִׁים סְדִינִים|3|and I will give/to you/thirty/linen garments|Jdg.14.12
מָקוֹם אֲשֶׁר אֵין שָׁם מַחְסוֹר|4|a place/where/there not/there/the lack of|Jdg.18.10
וַיִּקְחוּ שְׁלֹשִׁים מֵרֵעִים|2|and they took/thirty/companions|Jdg.14.11
וְעַתָּה אָמוּת בַּצָּמָא|2|and now/I die/with thirst|Jdg.15.18
וְהִנֵּה עֲדַת דְּבוֹרִים בִּגְוִיַּת הָאַרְיֵה|3|and there/a swarm of/bees/in the carcass of/the lion|Jdg.14.8
שְׁלֹשׁ מֵאוֹת שׁוּעָלִים|2|three/hundred/foxes|Jdg.15.4
וַיְשַׁסְּעֵהוּ כְּשַׁסַּע הַגְּדִי|2|and he tore it apart/as tears apart/kid|Jdg.14.6
זֶה שָׁלֹשׁ פְּעָמִים הֵתַלְתָּ בִּי|3|this/three/times/you have deceived/me|Jdg.16.15`,
`וַיַּשְׁכִּמוּ בַבֹּקֶר מִמָּחֳרָת|2|and they rose early/in the morning/from next day|1Sa.5.4
רָחַב פִּי עַל אוֹיְבַי|0|it has opened wide/my mouth/on/my enemies|1Sa.2.1
וְכִעֲסַתָּה צָרָתָהּ גַּם כַּעַס|3|and she provoked her/her rival/also/provocation|1Sa.1.6
מֶה קוֹל הַתְּרוּעָה הַגְּדוֹלָה הַזֹּאת|2|what/the sound of/the shout/great/this|1Sa.4.6
עַד יִגָּמֵל הַנַּעַר וַהֲבִאֹתִיו|1|until/he will be weaned/the lad/and I will take him|1Sa.1.22
וַתַּעֲלֵהוּ עִמָּהּ כַּאֲשֶׁר גְּמָלַתּוּ|3|and she brought him up/with her/just when/she had weaned him|1Sa.1.24
וְגַם מַגֵּפָה גְדוֹלָה|1|and also/a slaughter/great|1Sa.4.17
וְכָל מַרְבִּית בֵּיתְךָ|1|and all/the increase of/your house|1Sa.2.33
וַיְהִי לִתְקֻפוֹת הַיָּמִים|1|and it was/to the circuit of/the days|1Sa.1.20
וַיַּכּוּ בַמַּעֲרָכָה בַּשָּׂדֶה|1|and they struck down/in the battle line/in the field|1Sa.4.2
הַמַּכִּים אֶת מִצְרַיִם בְּכָל מַכָּה|4|who struck/·/Egypt/with every/plague|1Sa.4.8
לְהַקְטִיר קְטֹרֶת לָשֵׂאת אֵפוֹד|3|to make smoke/incense/to bear/an ephod|1Sa.2.28
עָלָיו בַּשָּׁמַיִם יַרְעֵם|2|on him/in the heavens/he will thunder|1Sa.2.10
אִם תְּכַחֵד מִמֶּנִּי דָּבָר|1|if/you will hide/from me/a word|1Sa.3.17
וַתִּתְפַּלֵּל חַנָּה וַתֹּאמַר|1|and she prayed/Channah/and she said|1Sa.2.1
יִתֵּן מָנָה אַחַת|1|he gave/a portion/one|1Sa.1.5
וְהִכָּה בַכִּיּוֹר אוֹ בַדּוּד|3|and he thrust/in the pot/or/in the kettle|1Sa.2.14
שְׂבֵעִים בַּלֶּחֶם נִשְׂכָּרוּ|2|satisfied/for food/they hire themselves out|1Sa.2.5
וַיָּרִעוּ כָל יִשְׂרָאֵל|0|and they shouted/all/Yisrael|1Sa.4.5
וּמְעִיל קָטֹן תַּעֲשֶׂה לּוֹ אִמּוֹ|0|and a robe/small/she made/for him/his mother|1Sa.2.19`,
`וַיִּנָּהוּ כָּל בֵּית יִשְׂרָאֵל|0|and they mourned/all/the house of/Yisrael|1Sa.7.2
וּמְשַׁחְתּוֹ לְנָגִיד עַל עַמִּי יִשְׂרָאֵל|1|and you will anoint him/to ruler/over/my people/Yisrael|1Sa.9.16
אֲשֶׁר הֲשֵׁבֹתֶם לוֹ אָשָׁם|3|which/you have sent back/to him/a guilt offering|1Sa.6.8
וְדָאַג לָכֶם לֵאמֹר|0|and he is anxious/to you/saying|1Sa.10.2
טְלֵה חָלָב אֶחָד|0|a lamb of/milk/one|1Sa.7.9
אֵת מִשְׁפַּט הַמְּלֻכָה|2|·/the right of/the kingship|1Sa.10.25
וַאֲסַרְתֶּם אֶת הַפָּרוֹת בָּעֲגָלָה|2|and you will harness/·/the cows/on the cart|1Sa.6.7
קֹצְרִים קְצִיר חִטִּים|2|harvesting/the harvest of/wheat|1Sa.6.13
וְלִפְנֵיהֶם נֵבֶל וְתֹף וְחָלִיל וְכִנּוֹר|4|and before them/lyre/and tambourine/and flute/and harp|1Sa.10.5
וַיָּרִעוּ כָל הָעָם וַיֹּאמְרוּ|0|and they shouted/all/the people/and they said|1Sa.10.24
חֲמִשָּׁה טְחֹרֵי זָהָב|1|five/the tumors of/gold|1Sa.6.4
כְּהַפְנֹתוֹ שִׁכְמוֹ לָלֶכֶת מֵעִם שְׁמוּאֵל|1|when he turned/his shoulder/to go/from with/Shmuel|1Sa.10.9
נִמְצְאוּ הָאֲתֹנוֹת אֲשֶׁר הָלַכְתָּ לְבַקֵּשׁ|1|they have been found/the she-asses/which/you went/to seek|1Sa.10.2
לְבַקֵּשׁ אֶת הָאֲתֹנוֹת|2|to seek/·/the she-asses|1Sa.10.14
וּתְשׁוּרָה אֵין לְהָבִיא|0|and a gift/there not/to bring|1Sa.9.7
שְׁתֵּי פָרוֹת עָלוֹת|1|two/cows/nursing|1Sa.6.10
וַיְהִי שֶׁם בְּנוֹ הַבְּכוֹר יוֹאֵל|4|and it was/the name of/his son/the firstborn/Yoel|1Sa.8.2
וַיִשַּׁרְנָה הַפָּרוֹת בַּדֶּרֶךְ|0|and they were straight/the cows/in the road|1Sa.6.12
עֹלִים בְּמַעֲלֵה הָעִיר|1|going up/on the ascent of/the city|1Sa.9.11
וְחָלַפְתָּ מִשָּׁם וָהָלְאָה|0|and you will pass on/from there/and beyond|1Sa.10.3`,
`וַיָּבֹא הָעָם אֶל הַיַּעַר|3|and it came/the people/into/the forest|1Sa.14.26
וַיִּצָּעֲקוּ הָעָם אַחֲרֵי שָׁאוּל|0|and they were summoned/the people/after/Shaul|1Sa.13.4
וַיֹּאֶל שָׁאוּל אֶת הָעָם לֵאמֹר|0|and he had put under oath/Shaul/·/the people/saying|1Sa.14.24
הִתְיַצְּבוּ וְאִשָּׁפְטָה אִתְּכֶם|0|present yourselves/so let me enter into judgment/with you|1Sa.12.7
וְהַחֲרַמְתֶּם אֶת כָּל אֲשֶׁר לוֹ|0|and you will totally destroy/·/all/that/to it|1Sa.15.3
רְאוּ נָא כִּי אֹרוּ עֵינַי|3|see/please/that/they brightened/my eyes|1Sa.14.29
כַּחוֹל אֲשֶׁר עַל שְׂפַת הַיָּם|0|like the sand/which/on/the shore of/the sea|1Sa.13.5
וַיִּקַּח צֶמֶד בָּקָר וַיְנַתְּחֵהוּ|1|and he took/a pair of/ox/and he cut in pieces it|1Sa.11.7
וַאֲנִי זָקַנְתִּי וָשַׂבְתִּי|1|and I/I am old/and I am gray haired|1Sa.12.2
וְהִנֵּה הֶהָמוֹן נָמוֹג|2|and there/the multitude/it melted away|1Sa.14.16
וּמִיַּד מִי לָקַחְתִּי כֹפֶר|3|and from the hand of/whom/I have taken/a ransom|1Sa.12.3
אֲשֶׁר לֹא יוֹעִילוּ וְלֹא יַצִּילוּ|2|which/not/they will benefit/and not/they will rescue|1Sa.12.21
וְגַם נֵצַח יִשְׂרָאֵל|1|and also/the eminence of/Yisrael|1Sa.15.29
וְשָׁאוּל לָכַד הַמְּלוּכָה|2|and Shaul/he had taken/the kingship|1Sa.14.47
וְעֵד מְשִׁיחוֹ הַיּוֹם הַזֶּה|1|and a witness/his anointed/the day/this|1Sa.12.5
כֵּן תִּשְׁכַּל מִנָּשִׁים|1|so/she will become childless/from women|1Sa.15.33
גֹּלּוּ אֵלַי הַיּוֹם|0|roll/to me/this day|1Sa.14.33
וַיִּפְדּוּ הָעָם אֶת יוֹנָתָן|0|and they redeemed/the people/·/Yonatan|1Sa.14.45
וְשֵׁן הַסֶּלַע מֵהָעֵבֶר|0|and the tooth of/the rock/from the other side|1Sa.14.4
וְהָיְתָה הַפְּצִירָה פִים|1|and it was/the charge/two thirds of a shekel|1Sa.13.21`,
`לֹא יָדַע מְאוּמָה|2|not/he knew/anything|1Sa.20.39
נָתְנוּ לְדָוִד רְבָבוֹת|2|they have ascribed/to David/ten thousands|1Sa.18.8
וַיִּטֹּשׁ דָּוִד אֶת הַכֵּלִים מֵעָלָיו|0|and he left/David/·/the baggage/from with him|1Sa.17.22
וְהָאִישׁ נֹשֵׂא הַצִּנָּה|2|and the man/bearer/of the body shield|1Sa.17.41
וְלָקַח דָּוִד אֶת הַכִּנּוֹר|3|and he took/David/·/the harp|1Sa.16.23
וַיַּךְ אֶת הַחֲנִית|2|and he struck/·/the spear|1Sa.19.10
מִיכַל אִשְׁתּוֹ לֵאמֹר|0|Michal/his wife/saying|1Sa.19.11
מְצָא נָא אֶת הַחִצִּים|3|find/please/·/the arrows|1Sa.20.36
וַיָּטֶל שָׁאוּל אֶת הַחֲנִית|0|and he threw/Shaul/·/the spear|1Sa.18.11
וְאֵת כְּבִיר הָעִזִּים|1|·/the quilt of/goat hair|1Sa.19.13
חֵרַפְתִּי אֶת מַעַרְכוֹת יִשְׂרָאֵל|2|I defy/·/the battle lines of/Yisrael|1Sa.17.10
וַיַּךְ בָּהֶם מַכָּה גְדוֹלָה|2|and he defeated/them/a defeat/great|1Sa.19.8
וְשִׁלַּשְׁתָּ תֵּרֵד מְאֹד|0|and you will do three times/you will come down/exceedingly|1Sa.20.19
וְהוּא יָרָה הַחֵצִי|2|and he/he shot/the arrow|1Sa.20.36
כִּי לֹא בְּחֶרֶב וּבַחֲנִית|3|that/not/by sword/and by spear|1Sa.17.47
וַיַּלְבֵּשׁ שָׁאוּל אֶת דָּוִד מַדָּיו|4|and he clothed/Shaul/·/David/his garments|1Sa.17.38
וַיִּקַּח מִשָּׁם אֶבֶן וַיְקַלַּע|3|and he took/from there/a stone/and he slung|1Sa.17.49
הַעֲלוּ אֹתוֹ בַמִּטָּה אֵלַי|2|bring up/him/on the bed/to me|1Sa.19.15
וְכוֹבַע נְחֹשֶׁת עַל רֹאשׁוֹ|0|and a helmet of/bronze/on/his head|1Sa.17.5
גַּם אֶת הָאֲרִי גַּם הַדּוֹב|4|both/·/the lion/as well as/the bear|1Sa.17.36`,
`וְלֹא נִפְקַד לָהֶם מְאוּמָה|3|and not/it has been missing/to them/anything|1Sa.25.7
נָתַן אֶת מִיכַל בִּתּוֹ|2|he had given/·/Michal/his daughter|1Sa.25.44
שֹׁסִים אֶת הַגֳּרָנוֹת|2|plundering/·/the threshing floors|1Sa.23.1
הַיּוֹם רַבּוּ עֲבָדִים|1|this day/they are many/servants|1Sa.25.10
הִנֵּה אֲמָתְךָ לְשִׁפְחָה|1|here/your maidservant/to a maid|1Sa.25.41
וַיַּחְגְּרוּ אִישׁ אֶת חַרְבּוֹ|0|and they girded on/everyone/·/his sword|1Sa.25.13
אֶהְיֶה לְּךָ לְמִשְׁנֶה|2|I will become/to you/second in rank|1Sa.23.17
וַיִּשְׁלַח דָּוִד וַיְדַבֵּר בַּאֲבִיגַיִל|3|and he sent/David/and he spoke/with Avigayil|1Sa.25.39
וְיֹרֶדֶת בְּסֵתֶר הָהָר|1|and going down/in the cover of/the mountain|1Sa.25.20
וַיְתָיו עַל דַּלְתוֹת הַשַּׁעַר|0|and he made marks/on/the doors of/the gate|1Sa.21.14
וְהוּא בֶּן בְּלִיַּעַל|2|and he/a son of/worthlessness|1Sa.25.17
לֹא תֵשֵׁב בַּמְּצוּדָה|2|not/you must remain/in the stronghold|1Sa.22.5
וַיֵּשֶׁב דָּוִד בַּמִּדְבָּר בַּמְּצָדוֹת|3|and he dwelt/David/in the wilderness/in the strongholds|1Sa.23.14
וַיְשַׁסַּע דָּוִד אֶת אֲנָשָׁיו בַּדְּבָרִים|0|and he reprimanded/David/·/his men/by the words|1Sa.24.8
וַיְשַׁנּוֹ אֶת טַעְמוֹ בְּעֵינֵיהֶם|2|and he changed it/·/his sense/in their view|1Sa.21.14
וְהָאִישׁ קָשֶׁה וְרַע מַעֲלָלִים|3|and the man/hard/and evil of/deeds|1Sa.25.3
וַיִּפְגַּע הוּא בַּכֹּהֲנִים|0|and he fell/he/on the kohanim|1Sa.22.18
חֲנִית אוֹ חָרֶב|0|a spear/or/a sword|1Sa.21.9
וַיִּקֹּד דָּוִד אַפַּיִם אַרְצָה|0|and he bowed low/David/face/to ground|1Sa.24.9
וְאֶת עַבְדּוֹ חָשַׂךְ מֵרָעָה|2|·/his servant/he has restrained/from evil|1Sa.25.39`,
`וַיִּקֹּד אַפַּיִם אַרְצָה|0|and he bowed low/face/to ground|1Sa.28.14
וַיַּגֵּשׁ אֶבְיָתָר אֶת הָאֵפֹד|3|and he brought near/Evyatar/·/the ephod|1Sa.30.7
כַּאֲשֶׁר יִרְדֹּף הַקֹּרֵא|2|just as/someone pursues/the partridge|1Sa.26.20
וַיִּפֹּל מְלֹא קוֹמָתוֹ אַרְצָה|1|and he fell/the fullness of/his stature/to ground|1Sa.28.20
תַּחַת אֲשֶׁר יָקְרָה נַפְשִׁי בְּעֵינֶיךָ|2|because/that/it was precious/my life/in your view|1Sa.26.21
עַתָּה אֶסָּפֶה יוֹם אֶחָד|1|now/I will be swept away/a day/one|1Sa.27.1
כִּי נִבְהַל מְאֹד|1|that/he was terrified/exceedingly|1Sa.28.21
הִנֵּה הִסְכַּלְתִּי וָאֶשְׁגֶּה|1|here/I have behaved foolishly/and I have gone astray|1Sa.26.21
וְלֹא אָבָה נֹשֵׂא כֵלָיו|1|and not/he was willing/bearer of/his armor|1Sa.31.4
וַתֵּצֶר לְדָוִד מְאֹד|0|and it was distress/to David/exceedingly|1Sa.30.6
אִם יִקְּרֵךְ עָוֹן|1|if/it will happen to you/punishment|1Sa.28.10
וְלֹא יִהְיֶה לָּנוּ לְשָׂטָן|3|and not/he will become/of us/an adversary|1Sa.29.4
אֶת הַגְּדוּד הַבָּא עָלֵינוּ|1|·/the marauding band/which came/on us|1Sa.30.23
וַיַּכֵּר שָׁאוּל אֶת קוֹל דָּוִד|0|and he recognized/Shaul/·/the voice of/David|1Sa.26.17
הֵסִיר הָאֹבוֹת וְאֶת הַיִּדְּעֹנִים|3|he had removed/the necromancers/·/the soothsayers|1Sa.28.3
לְבַקֵּשׁ אֶת פַּרְעֹשׁ אֶחָד|2|to seek/·/a flea/one|1Sa.26.20
וַיִּקְבְּרוּ תַחַת הָאֶשֶׁל|2|and they buried/under/the tamarisk tree|1Sa.31.13
וַיַּעַן כָּל אִישׁ רָע וּבְלִיַּעַל|4|and he answered/every/man/evil/and worthlessness|1Sa.30.22
אֶרְדֹּף אַחֲרֵי הַגְּדוּד הַזֶּה|2|I will pursue/after/the marauding band/this|1Sa.30.8
וַיִּקְחוּ אֶת גְּוִיַּת שָׁאוּל|2|and they took/·/the corpse of/Shaul|1Sa.31.12`,
`יָחֻלוּ עַל רֹאשׁ יוֹאָב|0|let them whirl/over/the head of/Yoav|2Sa.3.29
נִשְׁעָן עַל חֲנִיתוֹ|2|leaning/on/his spear|2Sa.1.6
חַלַּת לֶחֶם אַחַת|0|a cake of/bread/one|2Sa.6.19
אוֹ כָל מְאוּמָה|2|or/all/anything|2Sa.3.35
וַיִּפְגְּשׁוּם עַל בְּרֵכַת גִּבְעוֹן|0|and they met them/at/the pool of/Givon|2Sa.2.13
וְהִנֵּה הָרֶכֶב וּבַעֲלֵי הַפָּרָשִׁים|3|and there/the chariotry/and the owners of/the horses|2Sa.1.6
וּלְמִיכַל בַּת שָׁאוּל|0|and to Michal/the daughter of/Shaul|2Sa.6.23
בְּכֹל אֲשֶׁר תְּאַוֶּה|2|over all/that/it desires|2Sa.3.21
גַּם אֶתְמוֹל גַּם שִׁלְשׁוֹם|1|both/yesterday/as well as/three days ago|2Sa.5.2
וְחַרְבּוֹ בְּצַד רֵעֵהוּ|1|and his sword/in the side of/his neighbor|2Sa.2.16
וְלָדַעַת אֶת מוֹצָאֲךָ וְאֶת מוֹבָאֶךָ|2|and to know/·/your exit/·/your entrance|2Sa.3.25
וּבְכִנֹּרוֹת וּבִנְבָלִים וּבְתֻפִּים|0|and on harps/and on lyres/and on tambourines|2Sa.6.5
וְכָל הָעָם הִכִּירוּ|2|and all/the people/they paid regard|2Sa.3.36
אֲשֶׁר אֵרַשְׂתִּי לִי|1|whom/I betrothed/to myself|2Sa.3.14
וְאֶצְעָדָה אֲשֶׁר עַל זְרֹעוֹ|0|and an armlet/which/on/his arm|2Sa.1.10
וַיַּצִּגוּ אֹתוֹ בִּמְקוֹמוֹ|0|and they set/it/in its place|2Sa.6.17
הַמַּעֲלֶה עֲדִי זָהָב|1|who brought up/the ornament of/gold|2Sa.1.24
וַיַּכֵּהוּ שָׁם הַחֹמֶשׁ|2|and he struck him/there/the belly|2Sa.3.27
וַיְקַצְּצוּ אֶת יְדֵיהֶם וְאֶת רַגְלֵיהֶם|0|and they cut off/·/their hands/·/their feet|2Sa.4.12
גַּשׁ פְּגַע בּוֹ|1|draw near/fall/on him|2Sa.1.15`,
`עַד יְצַמַּח זְקַנְכֶם|2|until/it will grow back/your beard|2Sa.10.5
אֵת שִׁלְטֵי הַזָּהָב|1|·/the shields of/gold|2Sa.8.7
בְּכָל אֱדוֹם שָׂם נְצִבִים|3|in all/Edom/he put/garrisons|2Sa.8.14
בַּעֲבוּר הַיֶּלֶד חַי צַמְתָּ וַתֵּבְךְּ|3|for the sake of/the child/alive/you fasted/and you wept|2Sa.12.21
וְלֹא יֹסִיפוּ בְנֵי עַוְלָה לְעַנּוֹתוֹ|3|and not/they will repeat/sons of/injustice/to afflict it|2Sa.7.10
אֵת כָּל הַגְּדוּלָּה|2|·/all/the greatness|2Sa.7.21
וַיָּצָם דָּוִד צוֹם|2|and he fasted/David/a fast|2Sa.12.16
אֶלֶף וּשְׁבַע מֵאוֹת פָּרָשִׁים|3|one thousand/and seven/hundred/horsemen|2Sa.8.4
וַיִּכְרֹת אֶת מַדְוֵיהֶם בַּחֵצִי|2|and he cut off/·/their robes/at the middle|2Sa.10.4
אֶת כִּבְשַׂת הָאִישׁ הָרָאשׁ|1|·/the ewe-lamb of/the man/poor|2Sa.12.4
הוֹאֵל וּבָרֵךְ אֶת בֵּית עַבְדְּךָ|0|be willing/and bless/·/the house of/your servant|2Sa.7.29
וַיְגַלַּח אֶת חֲצִי זְקָנָם|0|and he shaved/·/half of/their beard|2Sa.10.4
וְהֶעֱבִיר אוֹתָם בַּמַּלְבֵּן|2|and he caused to pass/them/in the brick mold|2Sa.12.31
וַיְעַקֵּר דָּוִד אֶת כָּל הָרֶכֶב|0|and he hamstrung/David/·/all/the chariotry|2Sa.8.4
אֶת עִיר הַמְּלוּכָה|2|·/the city of/royalty|2Sa.12.26
וְלֹא בָרָא אִתָּם|1|and not/he ate/with them|2Sa.12.17
כִּי נִגְּפוּ לִפְנֵי יִשְׂרָאֵל|1|that/they were defeated/before/Yisrael|2Sa.10.19
אֲשֶׁר פָּדִיתָ לְּךָ מִמִּצְרַיִם|1|which/you redeemed/for yourself/from Egypt|2Sa.7.23
וַיָּבֹא הֵלֶךְ לְאִישׁ הֶעָשִׁיר|1|and he came/a traveler/to man/rich|2Sa.12.4
וַיָּשֶׂם בֶּאֱדוֹם נְצִבִים|2|and he put/in Edom/garrisons|2Sa.8.14`,
`וַיִּנָּצוּ שְׁנֵיהֶם בַּשָּׂדֶה|0|and they struggled together/two of them/in the field|2Sa.14.6
וַיְהִי הַקֶּשֶׁר אַמִּץ|1|and it was/the conspiracy/strong|2Sa.15.12
אֶת דְּבַר אֲמָתוֹ|2|·/the word of/his maidservant|2Sa.14.15
וְלוֹ בְאֵר בַּחֲצֵרוֹ|1|and to him/a well/in his courtyard|2Sa.17.18
אֵין בְּשׂוֹרָה מֹצֵאת|1|not/good news/finding|2Sa.18.22
לְבִלְתִּי יִדַּח מִמֶּנּוּ|1|to not/he will be cast out/from him|2Sa.14.14
לֹא יִכָּחֵד מִן הַמֶּלֶךְ|1|not/it is hidden/from/the king|2Sa.18.13
וְאֶל בְּשׂוֹרָה טוֹבָה|1|and with/news/good|2Sa.18.27
וְהַלֶּחֶם וְהַקַּיִץ לֶאֱכוֹל הַנְּעָרִים|1|and the bread/and the summer fruit/to eat/the young men|2Sa.16.2
וַיִּנָּגְפוּ שָׁם עַם יִשְׂרָאֵל|0|and they were defeated/there/the people of/Yisrael|2Sa.18.7
וְאַבְשָׁלוֹם רֹכֵב עַל הַפֶּרֶד|3|and Avshalom/riding/on/the mule|2Sa.18.9
וַיַּחֲבֹשׁ אֶת הַחֲמוֹר|0|and he saddled/·/the donkey|2Sa.17.23
פֶּן יְבֻלַּע לַמֶּלֶךְ|1|lest/it should be swallowed up/to the king|2Sa.17.16
וַיֶּרֶב הַיַּעַר לֶאֱכֹל בָּעָם|1|and it increased/the forest/to consume/among the people|2Sa.18.8
לְהַצִּיל אֶת אֲמָתוֹ|2|to deliver/·/his maidservant|2Sa.14.16
וְהַפֶּרֶד אֲשֶׁר תַּחְתָּיו|0|and the mule/which/under him|2Sa.18.9
אֶת גַּחַלְתִּי אֲשֶׁר נִשְׁאָרָה|1|·/my coal/which/it is left|2Sa.14.7
הָבוּ לָכֶם עֵצָה|0|give/for yourselves/counsel|2Sa.16.20
וְהַיּוֹם אֲנִיעֲךָ עִמָּנוּ לָלֶכֶת|1|and this day/I will make you wander/with us/to go|2Sa.15.20
הִנֵּה בְנִי אֲשֶׁר יָצָא מִמֵּעַי|4|here/my son/who/he went out/from my inward parts|2Sa.16.11`,
`וְלֹא אָבָה לִשְׁתּוֹתָם|1|and not/he was willing/to drink them|2Sa.23.16
הִנֵּה הַמֶּלֶךְ בֹּכֶה וַיִּתְאַבֵּל|3|here/the king/weeping/and he mourned|2Sa.19.2
וַיָּבֹאוּ מִבְצַר צֹר|1|and they came/the fortress of/Tzor|2Sa.24.7
וַיָּסֶת אֶת דָּוִד בָּהֶם לֵאמֹר|0|and he incited/·/David/against them/saying|2Sa.24.1
וְהַמֹּרִגִּים וּכְלֵי הַבָּקָר|0|and the threshing-sledges/and the equipment of/the ox|2Sa.24.22
בֹּקֶר לֹא עָבוֹת|2|morning/not/clouds|2Sa.23.4
וַיִּשְׁפְּכוּ סֹלְלָה אֶל הָעִיר|1|and they poured out/a mound/against/the city|2Sa.20.15
וַיָּבֹאוּ וַיָּצֻרוּ עָלָיו|1|and they came/and they laid siege/on him|2Sa.20.15
לֵךְ מְנֵה אֶת יִשְׂרָאֵל|1|go/count/·/Yisrael|2Sa.24.1
וְיוֹאָב חָגוּר מִדּוֹ לְבֻשׁוּ|3|and Yoav/girded/his robe/his clothing|2Sa.20.8
וַתְּהִי הַתְּשֻׁעָה בַּיּוֹם הַהוּא לְאֵבֶל|1|and it became/the deliverance/on the day/that/mourning|2Sa.19.3
וְהוּא עוֹרֵר אֶת חֲנִיתוֹ|3|and he/he wielded/·/his spear|2Sa.23.18
וְאִישׁ יְהוּדָה דָּבְקוּ בְמַלְכָּם|2|and the man of/Yehudah/they clung/to their king|2Sa.20.2
מָגִנִּי וְקֶרֶן יִשְׁעִי|2|my shield/and the horn of/my salvation|2Sa.22.3
וַיִּתְגַּנֵּב הָעָם בַּיּוֹם הַהוּא|0|and it acted stealthily/the people/on the day/that|2Sa.19.4
בְּנֵי מִיכַל בַּת שָׁאוּל|1|sons of/Michal/the daughter of/Shaul|2Sa.21.8
וְאֶת בְּגָדָיו לֹא כִבֵּס|3|·/his clothes/not/he had washed|2Sa.19.25
וְכִלְכַּלְתִּי אֹתְךָ עִמָּדִי|0|and I will supply/you/with me|2Sa.19.34
וַיִּתְגָּעַשׁ וַתִּרְעַשׁ הָאָרֶץ|0|and it shook back and forth/and it quaked/the earth|2Sa.22.8
וְנִחַת קֶשֶׁת נְחוּשָׁה|0|and it will stretch/a bow of/bronze|2Sa.22.35`,
`אֲשֶׁר פָּדָה אֶת נַפְשִׁי|1|who/he has ransomed/·/my life|1Ki.1.29
וְגַם הוּא טוֹב תֹּאַר מְאֹד|3|and also/he/good of/appearance/very|1Ki.1.6
וַיְגָרֶשׁ שְׁלֹמֹה אֶת אֶבְיָתָר|0|and he drove out/Shlomo/·/Evyatar|1Ki.2.27
וַיַּחֲבֹשׁ אֶת חֲמֹרוֹ|0|and he saddled/·/his donkey|1Ki.2.40
אֲשֶׁר לֹא יִמָּנֶה וְלֹא יִסָּפֵר|2|which/not/it will be numbered/and not/it will be counted|1Ki.3.8
וַיִּזְבַּח שׁוֹר וּמְרִיא וְצֹאן לָרֹב|2|and he has sacrificed/ox/and fatling/and sheep/to abundance|1Ki.1.19
וָאָעִד בְּךָ לֵאמֹר|0|and I did warn/you/saying|1Ki.2.42
וַיִּזְבַּח שׁוֹר וּמְרִיא וְצֹאן לָרֹב|2|and he has sacrificed/ox/and fatling/and sheep/to abundance|1Ki.1.25
זוּלָתִי שְׁתַּיִם אֲנַחְנוּ|0|except/two/we|1Ki.3.18
לֹא יִפֹּל מִשַּׂעֲרָתוֹ|2|not/it will fall/one of his hair|1Ki.1.52
לֵךְ פְּגַע בּוֹ|1|go/fall/on him|1Ki.2.29
נִשְׁבַּעְתָּ לַאֲמָתְךָ לֵאמֹר|1|you did swear an oath/to your maidservant/saying|1Ki.1.13
וְהַמֶּלֶךְ דָּוִד זָקֵן|2|and the king/David/he was old|1Ki.1.1
כַּחוֹל אֲשֶׁר עַל הַיָּם|0|like the sand/which/at/the sea|1Ki.4.20
וְעֹג מֶלֶךְ הַבָּשָׁן|0|and Og/the king of/Bashan|1Ki.4.19
וְשַׁאֲלִי לוֹ אֶת הַמְּלוּכָה|3|and ask/for him/·/the kingship|1Ki.2.22
וְלֹא שָׁאַלְתָּ לְּךָ עֹשֶׁר|3|and not/you asked/for yourself/wealth|1Ki.3.11
וְכִלְכְּלוּ אֶת הַמֶּלֶךְ|0|and they supplied/·/the king|1Ki.4.7
וְלֹא תוֹרֵד שֵׂיבָתוֹ בְּשָׁלֹם|2|and not/you must bring down/his grey hair/in peace|1Ki.2.6
וְאֹתוֹ צִוִּיתִי לִהְיוֹת נָגִיד|3|and him/I have appointed/to be/ruler|1Ki.1.35`,
`מִתַּחַת לַכִּיֹּר הַכְּתֵפֹת יְצֻקוֹת|1|from under/to the laver/the supports/cast|1Ki.7.30
אַתָּה תִּשְׁמַע הַשָּׁמַיִם מְכוֹן שִׁבְתֶּךָ|3|you/you will hear/the heavens/place/dwelling you|1Ki.8.43
וְנָתַתָּה מָטָר עַל אַרְצְךָ|1|and you will give/rain/on/your land|1Ki.8.36
אֲשֶׁר שָׁבוּ אֹתָם|1|who/they have taken captive/them|1Ki.8.48
וְאֶת הַכִּיֹּרֹת עֲשָׂרָה|1|·/the lavers/ten|1Ki.7.43
וְנָשָׁא בוֹ אָלָה|2|and he will impose/on him/an oath|1Ki.8.31
שְׁלֹשִׁים כֹּר סֹלֶת|2|thirty/the cor of/fine flour|1Ki.5.2
וְכָל הַפְּתָחִים וְהַמְּזוּזוֹת|2|and all/the openings/and the doorposts|1Ki.7.5
וַיִּבֶן לוֹ מִבַּיִת לִדְבִיר|3|and he built/for it/from inside/to an innermost room|1Ki.6.16
אַרְבַּע בָּאַמָּה הַכִּיּוֹר הָאֶחָד|2|four/by the cubit/the laver/one|1Ki.7.38
אֵת כָּל הַתְּפִלָּה וְהַתְּחִנָּה|3|·/all/the prayer/and the supplication|1Ki.8.54
אֶבֶן שְׁלֵמָה מַסָּע|2|stone/perfect/quarry|1Ki.6.7
וַיָּצַר אֶת שְׁנֵי הָעַמּוּדִים|0|and he fashioned/·/two/the pillars|1Ki.7.15
וְעֶשְׂרִים אַמָּה קוֹמָתוֹ|2|and twenty/cubit/its height|1Ki.6.20
אַרְבָּעִים אֶלֶף אֻרְוֹת סוּסִים|2|forty/thousand/the stalls of/horses|1Ki.5.6
וְעַל רֹאשׁ הַמְּכֹנָה יְדֹתֶיהָ|2|and on/the top of/the stand/its hands|1Ki.7.35
אָלָה לִפְנֵי מִזְבַּחֲךָ|0|he will swear an oath/before/your altar|1Ki.8.31
וּשְׂכַר עֲבָדֶיךָ אֶתֵּן לְךָ|0|and the wage of/your servants/I will give/to you|1Ki.5.20
וְאֵת אוּלָם הָעַמּוּדִים עָשָׂה|1|·/the porch of/the pillars/he made|1Ki.7.6
וַיַּעַשׂ אֶת הַמְּכֹנוֹת עֶשֶׂר|2|and he made/·/the stands/ten|1Ki.7.27`,
`וַיַּעַשׂ כֹּהֲנִים מִקְצוֹת הָעָם|2|and he appointed/kohanim/from the ends of/the people|1Ki.12.31
וַיַּחְבְּשׁוּ לוֹ הַחֲמוֹר|0|and they saddled/for him/the donkey|1Ki.13.13
בָּהֶם דָּבַק שְׁלֹמֹה|1|to them/he cleaved/Shlomo|1Ki.11.2
וַיֵּצֵא חִירָם מִצֹּר|1|and he came out/Chiram/from Tzor|1Ki.9.12
וְאֵת חֵשֶׁק שְׁלֹמֹה|1|·/the desire of/Shlomo|1Ki.9.19
וּמֵעֻלּוֹ הַכָּבֵד אֲשֶׁר נָתַן עָלֵינוּ|0|and some of his yoke/heavy/which/he put/on us|1Ki.12.4
וַיִּפְשְׁעוּ יִשְׂרָאֵל בְּבֵית דָּוִד|0|and they have rebelled/Yisrael/against the house of/David|1Ki.12.19
וַיַּנַּח אֶת נִבְלָתוֹ|2|and he placed/·/his corpse|1Ki.13.30
שֹׁמַעַת אֶת שֵׁמַע שְׁלֹמֹה|2|hearing/·/the report of/Shlomo|1Ki.10.1
שָׂרוֹת שְׁבַע מֵאוֹת|0|noble ladies/seven/hundred|1Ki.11.3
וְהָיָה יִשְׂרָאֵל לְמָשָׁל וְלִשְׁנִינָה|2|and it will become/Yisrael/a byword/and a taunt|1Ki.9.7
לֹא אָכַל הָאַרְיֵה אֶת הַנְּבֵלָה|4|not/it had eaten/the lion/·/the corpse|1Ki.13.28
זוּלָתִי שֵׁבֶט יְהוּדָה|0|except/the tribe of/Yehudah|1Ki.12.20
וְהוּא מִתְכַּסֶּה בְּשַׂלְמָה חֲדָשָׁה|2|and he/covering himself/with a cloak/new|1Ki.11.29
וְאֵת כָּל חֵשֶׁק שְׁלֹמֹה|2|·/all/the desire of/Shlomo|1Ki.9.1
וַיַּחֲבָשׁ לוֹ הַחֲמוֹר|0|and he saddled/for him/the donkey|1Ki.13.23
וַיַּנְחֵם בְּעָרֵי הָרֶכֶב|0|and he led them/in the cities of/chariotry|1Ki.10.26
בְּכֹל אֲשֶׁר תְּאַוֶּה|2|over all/that/it will desire|1Ki.11.37
לְעֵת זִקְנַת שְׁלֹמֹה|1|to the time of/the old age of/Shlomo|1Ki.11.4
וַיֶּאֱסֹף שְׁלֹמֹה רֶכֶב וּפָרָשִׁים|3|and he gathered/Shlomo/chariotry/and horsemen|1Ki.10.26`,
`וְהִנֵּה שָׁם אִשָּׁה אַלְמָנָה|3|and there/there/a woman/a widow|1Ki.17.10
וְנָדָב וְכָל יִשְׂרָאֵל|0|and Nadav/and all/Yisrael|1Ki.15.27
לֹא עָכַרְתִּי אֶת יִשְׂרָאֵל|1|not/I have troubled/·/Yisrael|1Ki.18.18
וַיְהִי חָלְיוֹ חָזָק מְאֹד|1|and it was/his sickness/severe/very|1Ki.17.17
בִּגְלַל חַטֹּאות יָרָבְעָם אֲשֶׁר חָטָא|0|on the account of/the sins of/Yeravam/which/he has sinned|1Ki.14.16
וְיִצְקוּ עַל הָעֹלָה|0|and pour/on/the burnt offering|1Ki.18.34
וַיַּחְבִּיאֵם חֲמִשִּׁים אִישׁ בַּמְּעָרָה|3|and he hid them/fifty/man/in the cave|1Ki.18.4
וַיָּסַר אֶת כָּל הַגִּלֻּלִים|3|and he removed/·/all/the idols|1Ki.15.12
וְנָתַשׁ אֶת יִשְׂרָאֵל|0|and he will pluck up/·/Yisrael|1Ki.14.15
אֶל אַרְמוֹן בֵּית הַמֶּלֶךְ|1|into/the fortress of/the house of/the king|1Ki.16.18
וַיְנַתַּח אֶת הַפָּר|0|and he cut it in pieces/·/the young bull|1Ki.18.33
וַיִּתְמֹדֵד עַל הַיֶּלֶד שָׁלֹשׁ פְּעָמִים|0|and he stretched himself/over/the lad/three/times|1Ki.17.21
אוּלַי נִמְצָא חָצִיר|2|perhaps/we will find/grass|1Ki.18.5
קוּמִי נָא וְהִשְׁתַּנִּית|2|arise/please/and you will disguise yourself|1Ki.14.2
וַיֹּרִדֵהוּ מִן הָעֲלִיָּה הַבַּיְתָה|2|and he brought him down/from/the upper room/to the house|1Ki.17.23
רַק לְעֵת זִקְנָתוֹ|2|only/to the time of/his old age|1Ki.15.23
לֹא הִשְׁאִיר כָּל נְשָׁמָה לְיָרָבְעָם|3|not/he left/any/breathing thing/of Yeravam|1Ki.15.29
וְאֶת הַמַּיִם אֲשֶׁר בַּתְּעָלָה|3|·/the water/which/in the trench|1Ki.18.38
וַיִּקַּח אִשָּׁה אֶת אִיזֶבֶל|3|and he took/a wife/·/Izevel|1Ki.16.31
חֲמִשִּׁים חֲמִשִּׁים אִישׁ בַּמְּעָרָה|3|fifty/fifty/man/in the cave|1Ki.18.13`,
`אֲשֶׁר הֵסַתָּה אֹתוֹ|1|whom/she incited/him|1Ki.21.25
וַיִּצֶק דַּם הַמַּכָּה|2|and it flowed/the blood of/the wound|1Ki.22.35
וַיַּכֵּר אֹתוֹ מֶלֶךְ יִשְׂרָאֵל|0|and he recognized/him/the king of/Yisrael|1Ki.20.41
וַיָּבֹא שָׁם אֶל הַמְּעָרָה|3|and he went/there/into/the cave|1Ki.19.9
וַיָּלֹקּוּ הַכְּלָבִים אֶת דָּמוֹ|1|and they licked up/the dogs/·/his blood|1Ki.22.38
וַיָּסַר אֶת הָאֲפֵר|2|and he removed/·/the bandage|1Ki.20.41
אֶת מִזְבְּחֹתֶיךָ הָרָסוּ|2|·/your altars/they have torn down|1Ki.19.10
מִי יְפַתֶּה אֶת אַחְאָב|1|who/he will deceive/·/Achav|1Ki.22.20
אֶת מִזְבְּחֹתֶיךָ הָרָסוּ|2|·/your altars/they have torn down|1Ki.19.14
וְהָיָה כָּל מַחְמַד עֵינֶיךָ|2|and it will be/every/the desirable thing of/your eyes|1Ki.20.6
יַעַן שִׁלַּחְתָּ אֶת אִישׁ חֶרְמִי|4|because/you have let go/·/the man of/my total destruction|1Ki.20.42
וּבֵית הַשֵּׁן אֲשֶׁר בָּנָה|1|and the house of/ivory/which/he built|1Ki.22.39
וַיְהִי לִתְשׁוּבַת הַשָּׁנָה|1|and it was/to the return of/the year|1Ki.20.26
וַיִּשְׁכַּב עַל מִטָּתוֹ|2|and he lay down/on/his bed|1Ki.21.4
הָיָה מָעֳמָד בַּמֶּרְכָּבָה|2|he was/placed/in the chariot|1Ki.22.35
מָשַׁךְ בַּקֶּשֶׁת לְתֻמּוֹ|2|he drew/on the bow/to his innocence|1Ki.22.34
וַתִּשְׁלַח אִיזֶבֶל מַלְאָךְ|1|and she sent/Izevel/a messenger|1Ki.19.2
נַעֲרֵי שָׂרֵי הַמְּדִינוֹת|2|the young men of/the officials of/the provinces|1Ki.20.17
וַיֵּלֶךְ בְּכֹחַ הָאֲכִילָה הַהִיא|2|and he went/in the strength of/the food/that|1Ki.19.8
וַיִּתְחַפֵּשׂ מֶלֶךְ יִשְׂרָאֵל|0|and he disguised himself/the king of/Yisrael|1Ki.22.30`,
`וַיִּתְקַלְּסוּ בוֹ וַיֹּאמְרוּ לוֹ|0|and they derided/him/and they said/to him|2Ki.2.23
וַיָּצַר כִּכְּרַיִם כֶּסֶף בִּשְׁנֵי חֲרִטִים|4|and he secured/two talents/silver/in two/bags|2Ki.5.23
וְנָשִׂים לוֹ שָׁם מִטָּה וְשֻׁלְחָן|3|and let us put/for him/there/a bed/and a table|2Ki.4.10
וַיְפַלַּח אֶל סִיר הַנָּזִיד|3|and he sliced/into/the pot of/the cooked food|2Ki.4.39
וַיְהִי קֶצֶף גָּדוֹל|1|and it was/wrath/great|2Ki.3.27
מֶלֶךְ מוֹאָב פָּשַׁע בִּי|2|the king of/Moav/he has rebelled/against me|2Ki.3.7
וְכָל מַעְיְנֵי מַיִם|1|and all/the springs of/water|2Ki.3.19
וְזֵיתִים וּכְרָמִים וְצֹאן וּבָקָר|0|and olive trees/and vineyards/and sheep/and cattle|2Ki.5.26
נַעֲשֶׂה נָּא עֲלִיַּת קִיר קְטַנָּה|2|let us make/please/an upper room of/a wall/small|2Ki.4.10
אֲשֶׁר יָצַק מַיִם|1|who/he poured/water|2Ki.3.11
מַשָּׂא צֶמֶד פְּרָדִים|2|the load of/a pair of/mules|2Ki.5.17
קְחוּ לִי צְלֹחִית חֲדָשָׁה|2|fetch/for me/a jar/new|2Ki.2.20
כַּאֲשֶׁר הָפַךְ אִישׁ מֵעַל מֶרְכַּבְתּוֹ|4|just when/he turned/a man/from on/his chariot|2Ki.5.26
וַיִּפְצַר בּוֹ לָקַחַת|0|and he urged/him/to accept|2Ki.5.16
הִנֵּה חָשַׂךְ אֲדֹנִי|1|here/he has restrained/my master|2Ki.5.20
וְכֹל הַחֶלְקָה הַטּוֹבָה|1|and every/portion of land/good|2Ki.3.19
וַיְזוֹרֵר הַנַּעַר עַד שֶׁבַע פְּעָמִים|0|and he sneezed/the lad/until/seven/times|2Ki.4.35
וְקַח מִשְׁעַנְתִּי בְיָדְךָ וָלֵךְ|1|and take/my staff/in your hand/and go|2Ki.4.29
רֶכֶב יִשְׂרָאֵל וּפָרָשָׁיו|2|the chariotry of/Yisrael/and its horsemen|2Ki.2.12
וַיִּפֹּל מֵעַל הַמֶּרְכָּבָה לִקְרָאתוֹ|2|and he fell/from on/the chariot/to meet him|2Ki.5.21`,
`כִּי אִם הַגֻּלְגֹּלֶת וְהָרַגְלַיִם|2|that/except/the skull/and the feet|2Ki.9.35
וַיְהִי הָאֶחָד מַפִּיל הַקּוֹרָה|3|and it was/the one/making fall/the beam|2Ki.6.5
וַיִּקַּח הַמַּכְבֵּר וַיִּטְבֹּל בַּמַּיִם|2|and he took/the coverlet/and he dipped/in water|2Ki.8.15
וְסָאתַיִם שְׂעֹרִים בְּשֶׁקֶל|1|and two seahs/barley/for a shekel|2Ki.7.16
וְרֹבַע הַקַּב דִּבְיוֹנִים|0|and the fourth part of/the kab/quano|2Ki.6.25
עֹשֶׂה אֲרֻבּוֹת בַּשָּׁמַיִם|1|making/windows/in the heavens|2Ki.7.2
וְלֹא יָסְפוּ עוֹד גְּדוּדֵי אֲרָם|3|and not/they repeated/again/the marauding bands of/Aram|2Ki.6.23
וַיִּקְבְּרוּ אֹתוֹ בִקְבֻרָתוֹ עִם אֲבֹתָיו|2|and they buried/him/in his grave/with/his ancestors|2Ki.9.28
לַאֲשֶׁר עַל הַמֶּלְתָּחָה|2|to who/over/the wardrobe|2Ki.10.22
אֶת בְּשַׂר אִיזָבֶל|2|·/the flesh of/Izevel|2Ki.9.36
וְהִנֵּה הַשַּׂק עַל בְּשָׂרוֹ|1|and there/sackcloth/on/his flesh|2Ki.6.30
וַיָּשִׂימוּ אֶת רָאשֵׁיהֶם בַּדּוּדִים|3|and they put/·/their heads/in baskets|2Ki.10.7
וְיֵהוּא עָשָׂה בְעָקְבָּה|2|and Yehu/he acted/with guile|2Ki.10.19
כִּי מָה עַבְדְּךָ הַכֶּלֶב|3|that/what/your servant/the dog|2Ki.8.13
הַיּוֹם הַזֶּה יוֹם בְּשֹׂרָה הוּא|3|the day/this/a day of/good news/it|2Ki.7.9
וַיִּסָּעֵר לֵב מֶלֶךְ אֲרָם|0|and it was enraged/the heart of/the king of/Aram|2Ki.6.11
לָתֵת לוֹ נִיר לְבָנָיו|2|to give/to him/a lamp/to his sons|2Ki.8.19
וַיַּרְא אֶת שִׁפְעַת יֵהוּא בְּבֹאוֹ|2|and he saw/·/the crowd of/Yehu/when he came|2Ki.9.17
וְסָאתַיִם שְׂעֹרִים בְּשֶׁקֶל|1|and two seahs/barley/for a shekel|2Ki.7.1
וְהָיְתָה נִבְלַת אִיזֶבֶל|1|and it will be/the corpse of/Izevel|2Ki.9.37`,
`אֶת בֶּדֶק הַבָּיִת|1|·/the damage of/the house|2Ki.12.9
וְהִנֵּה רָאוּ אֶת הַגְּדוּד|3|and there/they saw/·/marauding band|2Ki.13.21
כֶּסֶף אָשָׁם וְכֶסֶף חַטָּאוֹת|1|the money of/guilt offering/and the money of/sin offerings|2Ki.12.17
וְלִקְנוֹת עֵצִים וְאַבְנֵי מַחְצֵב|3|and to acquire/wood/and the stones of/hewing|2Ki.12.13
וַיִּמְלֹךְ יֶרַח יָמִים|1|and he reigned/a month of/days|2Ki.15.13
וְלָמָּה תִתְגָּרֶה בְּרָעָה|1|and why/you will engage in strife/with harm|2Ki.14.10
וֶאֱלִישָׁע חָלָה אֶת חָלְיוֹ|3|and Elisha/he became sick/·/his sickness|2Ki.13.14
וַיֹּאמֶר קַח הַחִצִּים|2|and he said/take/the arrows|2Ki.13.18
אֶת הַחֲנִית וְאֶת הַשְּׁלָטִים|1|·/the spear/·/the shields|2Ki.11.10
אֶת בֶּדֶק הַבָּיִת|1|·/the damage of/the house|2Ki.12.7
יְחַזְּקוּ אֶת בֶּדֶק הַבַּיִת|2|they will repair/·/the damage of/the house|2Ki.12.6
וְלֹא אָבָה הַשְׁחִיתָם|1|and not/he was willing/to destroy them|2Ki.13.23
אֹתוֹ וְאֶת מֵינִקְתּוֹ|2|him/·/his suckling-nurse|2Ki.11.2
אֶת בֶּדֶק הַבָּיִת|1|·/the damage of/the house|2Ki.12.8
וְאֶת מְבוֹא הַמֶּלֶךְ הַחִיצוֹנָה|1|·/the entrance of/the king/outer|2Ki.16.18
כִּי לָחַץ אֹתָם|1|that/he oppressed/them|2Ki.13.4
וַיִּקְשְׁרוּ עָלָיו קֶשֶׁר בִּירוּשָׁלִַם|2|and they conspired/on him/a conspiracy/in Yerushalayim|2Ki.14.19
אֶת דְּמוּת הַמִּזְבֵּחַ וְאֶת תַּבְנִיתוֹ|1|·/the likeness of/the altar/·/its pattern|2Ki.16.10
וּגְדוּדֵי מוֹאָב יָבֹאוּ בָאָרֶץ|0|and the marauding bands of/Moav/they came/in the land|2Ki.13.20
סִפּוֹת כֶּסֶף מְזַמְּרוֹת מִזְרָקוֹת חֲצֹצְרוֹת|2|the basins of/silver/snuffers/bowls/trumpets|2Ki.12.14`,
`לַהְשׁוֹת גַּלִּים נִצִּים|1|to make desolate/heaps/ruined|2Ki.19.25
אֶת הַגִּלֻּלִים אֲשֶׁר עָבַד אָבִיו|1|·/the idols/which/he had served/his father|2Ki.21.21
וַיַּצִּבוּ לָהֶם מַצֵּבוֹת|2|and they erected/for themselves/sacred pillars|2Ki.17.10
וְעַתָּה הִתְעָרֶב נָא|1|and therefore/make a wager/please|2Ki.18.23
בָּזָה לְךָ לָעֲגָה לְךָ|0|she has despised/you/she has mocked/you|2Ki.19.21
הֶחֱרִיבוּ מַלְכֵי אַשּׁוּר אֶת הַגּוֹיִם|0|they have made desolate/the kings of/Ashur/·/the nations|2Ki.19.17
יָשׁוּב הַצֵּל אֲחֹרַנִּית|1|let it go back/the shadow/backwards|2Ki.20.10
וַיֵּלְכוּ אַחֲרֵי הַהֶבֶל וַיֶּהְבָּלוּ|3|and they walked/after/vanity/and they became vain|2Ki.17.15
וַיַּעַמְדוּ בִּתְעָלַת הַבְּרֵכָה הָעֶלְיוֹנָה|2|and they stood/at the conduit of/the pool/upper|2Ki.18.17
אֶרֶץ זֵית יִצְהָר וּדְבַשׁ|2|a land of/the olive tree of/fresh oil/and honey|2Ki.18.32
וַיִּקָּבֵר בְּגַן בֵּיתוֹ|1|and he was buried/in the garden of/his house|2Ki.21.18
וְהָיוּ לְבַז וְלִמְשִׁסָּה|1|and they will become/spoil/and plunder|2Ki.21.14
וַיִּקְחוּ וַיָּשִׂימוּ עַל הַשְּׁחִין|3|and they took/and they put/on/the boil|2Ki.20.7
וַיָּשֶׁב אֶת הַצֵּל|2|and he turned back/·/the shadow|2Ki.20.11
וַיִּקְבְֹּר אֹתוֹ בִּקְבֻרָתוֹ|2|and someone buried/him/in his grave|2Ki.21.26
וַיַּתְעֵם מְנַשֶּׁה לַעֲשׂוֹת אֶת הָרָע|0|and he misled them/Menashe/to do/·/evil|2Ki.21.9
וְלֹא יְקַדְּמֶנָּה מָגֵן|1|and not/he will confront it/a shield|2Ki.19.32
אַחֲרֶיךָ רֹאשׁ הֵנִיעָה|2|behind you/a head/she has shaken|2Ki.19.21
וְאָבוֹאָה מְלוֹן קִצּוֹ|1|and I went/the lodging place of/its end|2Ki.19.23
אֲשֶׁר גִּדְּפוּ נַעֲרֵי מֶלֶךְ אַשּׁוּר|1|which/they have blasphemed/the servants of/the king of/Ashur|2Ki.19.6`,
`וַיִּשְׂרֹף אֶת הַבָּמָה הֵדַק לְעָפָר|3|and he burned/·/the high place/he crushed/to dust|2Ki.23.15
וַיִּקַּח רַב טַבָּחִים|2|and he took/the chief of/bodyguards|2Ki.25.18
דַּלַּת עַם הָאָרֶץ|0|the poor people of/the people of/the land|2Ki.24.14
וַיִּתֶּן עֹנֶשׁ עַל הָאָרֶץ|1|and he put/a fine/on/the land|2Ki.23.33
הַיָּם הָאֶחָד וְהַמְּכֹנוֹת|2|the sea/one/and the stands|2Ki.25.16
מָה הַצִּיּוּן הַלָּז|1|what/the monument/this|2Ki.23.17
וְנָתַץ אֶת בָּמוֹת הַשְּׁעָרִים|0|and he broke down/·/the high places of/the gates|2Ki.23.8
וְלִקְנוֹת עֵצִים וְאַבְנֵי מַחְצֵב|3|and to acquire/wood/and the stones of/hewing|2Ki.22.6
לֹא הָיָה מִשְׁקָל|2|not/it belonged/weight|2Ki.25.16
וְהִשְׁבִּית אֶת הַכְּמָרִים|2|and he removed/·/the pagan kohanim|2Ki.23.5
וּשְׂבָכָה וְרִמֹּנִים עַל הַכֹּתֶרֶת סָבִיב|1|and a network/and pomegranates/on/the capital/all around|2Ki.25.17
כִּי אִם אָכְלוּ מַצּוֹת|3|that/except/they ate/unleavened bread|2Ki.23.9
אֲשֶׁר אָסְפוּ שֹׁמְרֵי הַסַּף|3|which/they have gathered/keepers of/the threshold|2Ki.22.4
וַיְבִיאֵם מֶלֶךְ בָּבֶל גּוֹלָה|3|and he brought them/the king of/Bavel/exile|2Ki.24.16
לַשֶּׁמֶשׁ וְלַיָּרֵחַ וְלַמַּזָּלוֹת|2|to the sun/and to the moon/and to the constellations|2Ki.23.5
וְאֶת מַרְכְּבוֹת הַשֶּׁמֶשׁ|1|·/the chariots of/the sun|2Ki.23.11
וְשִׁבַּר אֶת הַמַּצֵּבוֹת|2|and he broke/·/the sacred pillars|2Ki.23.14
מֵחֲרוֹן אַפּוֹ הַגָּדוֹל|0|from the burning of/his anger/great|2Ki.23.26
וְאֶת הַמַּחְתּוֹת וְאֶת הַמִּזְרָקוֹת|1|·/the fire pans/·/the bowls|2Ki.25.15
לִהְיוֹת לְשַׁמָּה וְלִקְלָלָה|1|to become/a horror/and a curse|2Ki.22.19`,
`וְהָיָה תַחַת בֹּשֶׂם מַק יִהְיֶה|2|and it will be/the in place of/perfume/rottenness/it will be|Isa.3.24
וְכִתְּתוּ חַרְבוֹתָם לְאִתִּים|0|and they will beat/their swords/plowshares|Isa.2.4
יְמַהֵר יָחִישָׁה מַעֲשֵׂהוּ|1|let it hurry/let it make haste/his work|Isa.5.19
מְלֹא רֹחַב אַרְצְךָ|0|the fullness of/the breadth of/your land|Isa.8.8
וְנֹגַהּ אֵשׁ לֶהָבָה|2|and the brightness of/fire/a flame|Isa.4.5
הָסִירוּ רֹעַ מַעַלְלֵיכֶם|2|remove/the wickedness of/your deeds|Isa.1.16
תֹּף וְחָלִיל וָיַיִן|1|tambourine/and flute/and wine|Isa.5.12
בְּגַאֲוָה וּבְגֹדֶל לֵבָב|0|with pride/and with the greatness of/heart|Isa.9.8
הַכָּרַת פְּנֵיהֶם עָנְתָה בָּם|0|the expression of/their faces/it has testified/against them|Isa.3.9
תְּעָלַת הַבְּרֵכָה הָעֶלְיוֹנָה|1|the conduit of/the pool/upper|Isa.7.3
וְאֵת מַטֵּה שִׁכְמוֹ|2|·/the staff of/its shoulder|Isa.9.3
רֹאשׁ וְזָנָב כִּפָּה וְאַגְמוֹן|2|head/and tail/palm branch/and bulrush|Isa.9.13
הַפְּאֵרִים וְהַצְּעָדוֹת וְהַקִּשֻּׁרִים|0|the head-dresses/and the ankle chains/and the sashes|Isa.3.20
יַעַן כִּי גָבְהוּ בְּנוֹת צִיּוֹן|2|because/that/they are haughty/the daughters of/Tziyon|Isa.3.16
וְשַׁח גַּבְהוּת הָאָדָם|0|and it will be humbled/the haughtiness of/humankind|Isa.2.17
וְהָיָה כִנּוֹר וָנֶבֶל|1|and it will be/harp/and lyre|Isa.5.12
אֲשֶׁר חִצָּיו שְׁנוּנִים|1|which/its arrows/sharpened|Isa.5.28
כָּל מִגְדָּל גָּבֹהַ|1|every/tower/high|Isa.2.15
מַהלָּכֶם תְּדַכְּאוּ עַמִּי|1|what - to you/you crush/my people|Isa.3.15
יְחַיֶּה אִישׁ עֶגְלַת בָּקָר|2|he will preserve alive/a person/a heifer of/herd|Isa.7.21`,
`וְגָר זְאֵב עִם כֶּבֶשׂ|1|and it will sojourn/wolf/with/lamb|Isa.11.6
וּמָלְאוּ פְנֵי תֵבֵל|2|and they will fill/the surface of/world|Isa.14.21
לָשׂוּם הָאָרֶץ לְשַׁמָּה|2|to make/the land/a waste|Isa.13.9
וְעֵגֶל וּכְפִיר וּמְרִיא יַחְדָּו|0|and calf/and young lion/and fatling/together|Isa.11.6
וּמַה תַּעֲשׂוּ לְיוֹם פְּקֻדָּה|3|and what/you will do/to the day of/punishment|Isa.10.3
בִּבְכִי יַעֲלֶה בּוֹ|0|with weeping/it is going up/on it|Isa.15.5
וְסִכַּרְתִּי אֶת מִצְרַיִם|0|and I will hand over/·/Egypt|Isa.19.4
כִּשְׁאוֹן מַיִם כַּבִּירִים|0|like the uproar of/waters/mighty|Isa.17.12
הָבִיאִי עֵצָה עֲשׂוּ פְלִילָה|3|bring/counsel/make/a decision|Isa.16.3
לִהְיוֹת אַלְמָנוֹת שְׁלָלָם|1|to be/widows/their prey|Isa.10.2
חֲלֻצֵי מוֹאָב יָרִיעוּ|2|armed of/Moav/they are shouting|Isa.15.4
וּמַצֵּבָה אֵצֶל גְּבוּלָהּ|0|and a pillar/beside/its border|Isa.19.19
הָכִינוּ לְבָנָיו מַטְבֵּחַ|2|prepare/for his sons/a place of slaughter|Isa.14.21
לֹא תֵשֵׁב לָנֶצַח|2|not/it will remain/to perpetuity|Isa.13.20
וְעַל מְאוּרַת צִפְעוֹנִי|2|and over/the nest of/a viper|Isa.11.8
וּפִתַּחְתָּ הַשַּׂק מֵעַל מָתְנֶיךָ|1|and you will loosen/the sackcloth/from on/your hips|Isa.20.2
גּוֹי קַו קָו וּמְבוּסָה|3|a nation of/the strength of/strength/and trampling|Isa.18.7
יָסוּר סֻבֳּלוֹ מֵעַל שִׁכְמֶךָ|3|it will be removed/its burden/from on/your shoulder|Isa.10.27
לֹא יַרְבִּצוּ שָׁם|1|not/they will make lie down/there|Isa.13.20
וְסִכְסַכְתִּי מִצְרַיִם בְּמִצְרַיִם|0|and I will provoke/Egypt/against Egypt|Isa.19.2`,
`וְיֵצֶר אָמַר לְיוֹצְרוֹ|0|and a pot/it said/to its potter|Isa.29.16
וְהָמַם גִּלְגַּל עֶגְלָתוֹ וּפָרָשָׁיו|0|and he sets in motion/the wheel of/his cart/and his horses|Isa.28.28
כָּל כְּלֵי הַנְּבָלִים|2|all/the vessels of/the jars|Isa.22.24
שָׁבַת מְשׂוֹשׂ תֻּפִּים|1|it has ceased/the gaiety of/tambourines|Isa.24.8
וְשָׂם חִטָּה שׂוֹרָה וּשְׂעֹרָה נִסְמָן|2|and he does put/wheat/a row/and barley/an appointed|Isa.28.25
כִּי לֹא בֶחָרוּץ יוּדַשׁ קֶצַח|2|that/not/with threshing sledge/it is threshed/black cumin|Isa.28.27
וַתְּאַבֵּד כָּל זֵכֶר|2|and you have destroyed/all/remembrance|Isa.26.14
וְאוֹר הַחַמָּה יִהְיֶה שִׁבְעָתַיִם|1|and the light of/the sun/it will be/sevenfold|Isa.30.26
צְוָחָה עַל הַיַּיִן|0|an outcry/on/wine|Isa.24.11
רֹאוֹת אֶת מוֹרֶיךָ|2|seeing/·/your teachers|Isa.30.20
אֵת נֶשֶׁף חִשְׁקִי|1|·/the twilight of/my desire|Isa.21.4
וְהֵקִיץ וְהִנֵּה עָיֵף|0|and he awakes/and there/faint|Isa.29.8
וְיָעָה בָרָד מַחְסֵה כָזָב|2|and it will sweep away/hail/the refuge of/falsehood|Isa.28.17
אֶפְעֶה וְשָׂרָף מְעוֹפֵף|1|viper/and serpent/flying|Isa.30.6
וְלֹא יִמָּצֵא בִמְכִתָּתוֹ חֶרֶשׂ|3|and not/it will be found/among its fragment/a potsherd|Isa.30.14
לֹא תֶחֱזוּ לָנוּ|1|not/you must see/for us|Isa.30.10
יִשְׂאוּ עַל כֶּתֶף עֲיָרִים חֵילֵהֶם|3|they carry/on/the shoulder of/donkeys/their wealth|Isa.30.6
הִנְנִי יִסַּד בְּצִיּוֹן|1|here I am/he has laid/in Tziyon|Isa.28.16
כִּי חָצַבְתָּ לְּךָ פֹּה|1|that/you have dug out/for yourself/here|Isa.22.16
פּוֹר הִתְפּוֹרְרָה אֶרֶץ|1|utterly/it has been split through/earth|Isa.24.19`,
`תִּשְׁמַע הָאָרֶץ וּמְלֹאָהּ|2|let it hear/the earth/and what fills it|Isa.34.1
אָז חֻלַּק עַד שָׁלָל מַרְבֶּה|4|then/it will be divided/the booty of/plunder/in abundance|Isa.33.23
עָשְׁקָה לִּי עָרְבֵנִי|0|oppression/to me/stand surety for me|Isa.38.14
וְלֹא שָׁעוּ עַל קְדוֹשׁ יִשְׂרָאֵל|1|and not/they look/on/holy of/Yisrael|Isa.31.1
וְעַתָּה הִתְעָרֶב נָא|1|and now/make a wager/please|Isa.36.8
וּנְגִנוֹתַי נְנַגֵּן כָּל יְמֵי חַיֵּינוּ|0|and my songs/we will play/all/the days of/our lives|Isa.38.20
וְאָבוֹא מְרוֹם קִצּוֹ|1|so I may come/the height of/its end|Isa.37.24
כְּסוּס עָגוּר כֵּן אֲצַפְצֵף|1|like a swallow/a crane/so/I chirp|Isa.38.14
אַחֲרֶיךָ רֹאשׁ הֵנִיעָה|2|behind you/a head/she has shaken|Isa.37.22
וַתִּשָּׂא מָרוֹם עֵינֶיךָ|1|and you have lifted up/height/your eyes|Isa.37.23
חֹרֶיהָ וְאֵין שָׁם|0|its nobles/and there not/there|Isa.34.12
וְעַל עַם חֶרְמִי|2|and on/the people of/my total destruction|Isa.34.5
דַּלּוּ עֵינַי לַמָּרוֹם|2|they are cast down/my eyes/to the height|Isa.38.14
יוֹם צָרָה וְתוֹכֵחָה וּנְאָצָה|3|a day of/distress/and rebuke/and insult|Isa.37.3
שָׂשׂוֹן וְשִׂמְחָה יַשִּׂיגוּ|0|joy/and gladness/they will overtake|Isa.35.10
וְהָיְתָה נְוֵה תַנִּים|2|and it will be/a habitation of/jackals|Isa.34.13
לְחַבֵּל עֲנִיִּים בְּאִמְרֵי שֶׁקֶר|2|to ruin/afflicted/with the words of/falsehood|Isa.32.7
וְהָיָה מִדְבָּר לַכַּרְמֶל|2|and it will become/wilderness/orchard|Isa.32.15
וּבַל יֹאמַר שָׁכֵן|2|and not/he will say/an inhabitant|Isa.33.24
אֶדַּדֶּה כָל שְׁנוֹתַי|0|I will walk deliberately/all/my years|Isa.38.15`,
`בְּרוֹשׁ תִּדְהָר וּתְאַשּׁוּר|0|cypress/elm/and box tree|Isa.41.19
אַף יָחֹם וְיֹאמַר הֶאָח|1|also/he is warm/and he may say/aha|Isa.44.16
הַעִירוֹתִי מִצָּפוֹן וַיַּאת|2|I have stirred up/from north/and he has come|Isa.41.25
לֹא בִמְחִיר וְלֹא בְשֹׁחַד|1|not/for hire/and not/for a bribe|Isa.45.13
קָרְסוּ כָרְעוּ יַחְדָּו|1|they have stooped low/they have bowed down/together|Isa.46.2
הַנּוֹטֶה כַדֹּק שָׁמַיִם|1|the stretched out/like curtain/heavens|Isa.40.22
וְגַם נָשַׁף בָּהֶם וַיִּבָשׁוּ|3|and also/he blows/on them/and they have dried up|Isa.40.24
יַחְדָּו הָלְכוּ בַכְּלִמָּה|2|alike/they will walk/in ignominy|Isa.45.16
הִנְנִי עֹשֶׂה חֲדָשָׁה עַתָּה תִצְמָח|4|here I am/about to do/a new/now/it is springing up|Isa.43.19
וַיַּעֲשֵׂהוּ כְּתַבְנִית אִישׁ|1|and he made it/like the form of/a man|Isa.44.13
מִי תִכֵּן אֶת רוּחַ|1|who/he has directed/·/the spirit of|Isa.40.13
עַל בָּנַי וְעַל פֹּעַל יָדַי|3|on/my children/and on/the work of/my hands|Isa.45.11
מִמִּזְרַח שֶׁמֶשׁ וּמִמַּעֲרָבָה|2|from the rising of/sun/and from its setting place|Isa.45.6
תִּפְתַּח אֶרֶץ וְיִפְרוּ יֶשַׁע|3|let it open up/earth/so they may bear fruit/salvation|Isa.45.8
שָׁמַעְתָּ חֲזֵה כֻּלָּהּ|1|you have heard/look at/all of it|Isa.48.6
אַף בַּל זֹרָעוּ|2|even/not/they have been sown|Isa.40.24
כָּל הַבָּשָׂר חָצִיר|2|all/flesh/grass|Isa.40.6
וַיִּקַּח תִּרְזָה וְאַלּוֹן|1|and he took/a cypress/and an oak|Isa.44.14
רָאוּ אִיִּים וְיִירָאוּ|1|they have seen/islands/so they may be afraid|Isa.41.5
יָבֵשׁ חָצִיר נָבֵל צִיץ|1|it dries up/grass/it withers/a flower|Isa.40.7`,
`וְאָנֹכִי בָּרָאתִי מַשְׁחִית|1|and I/I created/a destroyer|Isa.54.16
תִּבְאַשׁ דְּגָתָם מֵאֵין מַיִם|0|it will stink/their fish/from not/water|Isa.50.2
וַתְּפַחֵד תָּמִיד כָּל הַיּוֹם|0|and you have been in dread/continually/all/the day|Isa.51.13
יַצְדִּיק צַדִּיק עַבְדִּי|0|he will justify/righteous/my servant|Isa.53.11
אַשְׁרֵי אֱנוֹשׁ יַעֲשֶׂה זֹּאת|0|how blessed/person/he does/this|Isa.56.2
וְרָאוּ כָּל אַפְסֵי אָרֶץ|2|and they will see/all/the ends of/earth|Isa.52.10
כִּי אִם הִרְוָה אֶת הָאָרֶץ|2|that/except/it has given water to/·/the earth|Isa.55.10
הִתְנַעֲרִי מֵעָפָר קוּמִי שְּׁבִי|0|shake yourself free/from dust/arise/sit|Isa.52.2
לֹא יִרְעָבוּ וְלֹא יִצְמָאוּ|3|not/they will be hungry/and not/they will be thirsty|Isa.49.10
וּבְרִית שְׁלוֹמִי לֹא תָמוּט|3|and the covenant of/my peace/not/it will shake|Isa.54.10
אֲשֶׁר הֶעֱרָה לַמָּוֶת נַפְשׁוֹ|1|that/he poured out/to death/his life|Isa.53.12
גַּם שְׁבִי גִבּוֹר יֻקָּח|1|also/a captive of/a warrior/he will be taken|Isa.49.25
הִסְתַּרְתִּי פָנַי רֶגַע מִמֵּךְ|2|I hid/my face/a moment/from you|Isa.54.8
מוּסַר שְׁלוֹמֵנוּ עָלָיו|0|the chastening of/our peace/on him|Isa.53.5
נָתַן לִי לְשׁוֹן לִמּוּדִים|3|he has given/to me/a tongue of/disciples|Isa.50.4
וְלֹא יָמוּת לַשַּׁחַת|2|and not/he will die/to the pit|Isa.51.14
וְאִם שְׁבִי צַדִּיק|1|and or/the captive of/righteous|Isa.49.24
אֶת קֻבַּעַת כּוֹס חֲמָתִי|2|·/the bowl of/the cup of/my anger|Isa.51.22
וְחַסְדִּי מֵאִתֵּךְ לֹא יָמוּשׁ|3|and my kindness/from with you/not/it will be removed|Isa.54.10
בְּלוֹא כֶסֶף וּבְלוֹא מְחִיר|3|with not/money/and with not/price|Isa.55.1`,
`הֵן בְּיוֹם צֹמְכֶם תִּמְצְאוּ חֵפֶץ|4|there/on the day of/your fasting/you find/pleasure|Isa.58.3
וַנָּבֶל כֶּעָלֶה כֻּלָּנוּ|1|and we have withered/like leafage/all of us|Isa.64.5
לֹא תָצוּמוּ כַיּוֹם|1|not/you fast/like this day|Isa.58.4
קוֹל שָׁאוֹן מֵעִיר|1|a sound of/an uproar/from city|Isa.66.6
וְיָנַקְתְּ חֲלֵב גּוֹיִם|1|and you will suck/the milk of/nations|Isa.60.16
הֵן אַתָּה קָצַפְתָּ וַנֶּחֱטָא|2|there/you/you were angry/and we sinned|Isa.64.4
וְהֵמָּה מָרוּ וְעִצְּבוּ|2|and they/they rebelled/and they grieved|Isa.63.10
בֵּיצֵי צִפְעוֹנִי בִּקֵּעוּ|2|the eggs of/a viper/they have hatched|Isa.59.5
לֹא אֶחֱשֶׂה כִּי אִם שִׁלַּמְתִּי|1|not/I will be silent/that/except/I will repay|Isa.65.6
דַּבֶּר עֹשֶׁק וְסָרָה|1|we have spoken/oppression/and rebellion|Isa.59.13
הָאֹכְלִים בְּשַׂר הַחֲזִיר|2|who eat/the flesh of/the pig|Isa.65.4
אָז יִבָּקַע כַּשַּׁחַר אוֹרֶךָ|2|then/it will break forth/like the dawn/your light|Isa.58.8
וְשַׂק וָאֵפֶר יַצִּיעַ|1|and sackcloth/and ash/he spreads as a bed|Isa.58.5
וְהֻסַּג אָחוֹר מִשְׁפָּט|1|and it has been driven back/backwards/justice|Isa.59.14
וְיֵז נִצְחָם עַל בְּגָדַי|1|and it spattered/their blood/on/my garments|Isa.63.3
פּוּרָה דָּרַכְתִּי לְבַדִּי|0|winepress/I have trodden/me alone|Isa.63.3
זֶה הָדוּר בִּלְבוּשׁוֹ|2|this one/adorned/in his clothing|Isa.63.1
יַעֲלוּ עַל רָצוֹן מִזְבְּחִי|2|they will go up/on/acceptance/my altar|Isa.60.7
שֶׁמֶן שָׂשׂוֹן תַּחַת אֵבֶל|1|the oil of/joy/the in place of/mourning|Isa.61.3
מַחְשְׁבוֹתֵיהֶם מַחְשְׁבוֹת אָוֶן|0|their thoughts/the thoughts of/wickedness|Isa.59.7`,
`שׁוֹטְטוּ בְּחוּצוֹת יְרוּשָׁלִַם|0|rove about/in the streets of/Yerushalayim|Jer.5.1
אֵבֶל יָחִיד עֲשִׂי לָךְ|0|the mourning of/an only/observe/for yourself|Jer.6.26
בָּחוֹן נְתַתִּיךָ בְעַמִּי|0|an assayer/I have made you/among my people|Jer.6.27
הִכִּיתָה אֹתָם וְלֹא חָלוּ|3|you struck/them/and not/they writhed|Jer.5.3
עֲלוּ בְשָׁרוֹתֶיהָ וְשַׁחֵתוּ|1|go up/among its vine rows/and destroy|Jer.5.10
שָׁמַעְנוּ אֶת שָׁמְעוֹ|2|we heard/·/report of it|Jer.6.24
אֵי לָזֹאת אֶסְלַח לָךְ|2|where/for this/I will forgive/you|Jer.5.7
עַל זֹאת חִגְרוּ שַׂקִּים|3|on/this/gird yourself/sackcloth|Jer.4.8
דִּין לֹא דָנוּ|2|a cause/not/they have pleaded|Jer.5.28
אִם מִפָּנַי לֹא תָחִילוּ|3|or/from before me/not/you do tremble|Jer.5.22
וּרְאוּ נָא וּדְעוּ וּבַקְשׁוּ בִרְחוֹבוֹתֶיהָ|4|and see/please/and observe/and search/in its open places|Jer.5.1
וְהַכֹּהֲנִים יִרְדּוּ עַל יְדֵיהֶם|1|and the kohanim/they are ruling/on/their hands|Jer.5.31
גֶּשֶׁם יוֹרֶה וּמַלְקוֹשׁ|0|rain/autumn rain/and spring rain|Jer.5.24
שְׁבֻעוֹת חֻקּוֹת קָצִיר|2|the weeks of/the appointments of/harvest|Jer.5.24
כְּהָקִיר בַּיִר מֵימֶיהָ|1|as keeps cool/a well/its water|Jer.6.7
וְאִם תָּסִיר שִׁקּוּצֶיךָ מִפָּנַי|2|and if/you will remove/your detestable things/from before me|Jer.4.1
פֶּן אֲשִׂימֵךְ שְׁמָמָה|2|lest/I should make you/a desolation|Jer.6.8
אַכְזָרִי הוּא וְלֹא יְרַחֵמוּ|3|cruel/it/and not/they have mercy|Jer.6.23
חִזְּקוּ פְנֵיהֶם מִסֶּלַע|2|they made strong/their faces/more than rock|Jer.5.3
פֶּן תֵּקַע נַפְשִׁי|1|lest/it should be alienated/my self|Jer.6.8`,
`הָעֵדֶר נִתַּן לָךְ|0|the flock/it was given/to you|Jer.13.20
הִקְשַׁבְתִּי וָאֶשְׁמָע לוֹא כֵן יְדַבֵּרוּ|0|I have paid attention/and I have heard/not/right/they speak|Jer.8.6
מִקִּצְפּוֹ תִּרְעַשׁ הָאָרֶץ|0|from his wrath/it shakes/the earth|Jer.10.10
נְטַעְתָּם גַּם שֹׁרָשׁוּ|0|you have planted them/also/they have taken root|Jer.12.2
גָּזִּי נִזְרֵךְ וְהַשְׁלִיכִי|0|cut off/your hair/and throw away|Jer.7.29
אֶרְאֶה נִקְמָתְךָ מֵהֶם|1|let me see/your vengeance/from them|Jer.11.20
לָשׂוּם אֶת עָרֵי יְהוּדָה שְׁמָמָה|4|to make/·/the cities of/Yehudah/a desolation|Jer.10.22
בְּעֵת פְּקֻדָּתָם יִכָּשְׁלוּ|1|at the time of/their punishment/they will stumble|Jer.8.12
סָפְתָה בְהֵמוֹת וָעוֹף|0|it has dwindled away/animals/and bird|Jer.12.4
וְנָפְלָה נִבְלַת הָאָדָם|1|and it will fall/the corpse of/people|Jer.9.21
וְעֵשֶׂב כָּל הַשָּׂדֶה|0|and the vegetation of/every/field|Jer.12.4
עֲשׂוֹתָהּ הַמְזִמָּתָה הָרַבִּים|1|doing it/plan/the many|Jer.11.15
נָתַתִּי אֶת יְדִדוּת נַפְשִׁי|2|I have given/·/the beloved one of/my self|Jer.12.7
וַיֹּאכְלוּ אֶרֶץ וּמְלוֹאָהּ|2|and they have consumed/land/and what fills it|Jer.8.16
עַל הֶהָרִים אֶשָּׂא בְכִי וָנֶהִי|4|on/the mountains/I will take up/weeping/and wailing|Jer.9.9
קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה|1|the sound of/joy/and the sound of/gladness|Jer.7.34
כְּתֹמֶר מִקְשָׁה הֵמָּה וְלֹא יְדַבֵּרוּ|1|like a scarecrow of/a cucumber field/they/and not/they speak|Jer.10.5
וְאֶת עָרֵי יְהוּדָה אֶתֵּן שְׁמָמָה|4|·/the cities of/Yehudah/I will make/a waste|Jer.9.10
וְתֹר וְסִיס וְעָגוּר|0|and a turtle dove/and a swift/and a crane|Jer.8.7
בְּמִסְתָּרִים תִּבְכֶּה נַפְשִׁי|0|in secret places/it will weep/my self|Jer.13.17`,
`וְהָיָה כְּעַרְעָר בָּעֲרָבָה|1|and he will be/like a bush/in the desert plain|Jer.17.6
כִּי תָבִיא עֲלֵיהֶם גְּדוּד|3|if/you will bring/on them/a marauding band|Jer.18.22
מִשְׁנֵה עֲוֹנָם וְחַטָּאתָם|0|the double of/their iniquity/and their sin|Jer.16.18
וְיוֹם אָנוּשׁ לֹא הִתְאַוֵּיתִי|3|and a day/incurable/not/I have desired|Jer.17.16
וְלֹא יִסְפְּדוּ לָהֶם|1|and not/they will mourn/for them|Jer.16.6
וְאָכְלָה אַרְמְנוֹת יְרוּשָׁלִַם|1|and it will consume/the fortresses of/Yerushalayim|Jer.17.27
אִם גֵּיא הַהֲרֵגָה|2|except/the valley of/slaughter|Jer.19.6
אֲשֶׁר הוּא עֹשֶׂה בַּחֹמֶר|3|which/he/making/with the clay|Jer.18.4
אִם לֹא שֵׁרִיתִיךָ|2|if/not/I will set you free|Jer.15.11
גּוֹיִם יָבֹאוּ מֵאַפְסֵי אָרֶץ|2|nations/they will come/from the ends of/earth|Jer.16.19
וַיִּתֵּן אֹתוֹ עַל הַמַּהְפֶּכֶת|3|and he put/him/on/the stock|Jer.20.2
הָיִיתִי לִשְׂחוֹק כָּל הַיּוֹם|1|I have become/a laughing stock/all/the day|Jer.20.7
חֲרוּשָׁה עַל לוּחַ לִבָּם|2|engraved/on/the tablet of/their heart|Jer.17.1
חֵילְךָ וְאוֹצְרוֹתֶיךָ לָבַז אֶתֵּן|2|your wealth/and your treasures/to plunder/I will give|Jer.15.13
לְכוּ וְנַחְשְׁבָה עַל יִרְמְיָהוּ מַחֲשָׁבוֹת|4|come/so let us plan/on/Yirmiyahu/plans|Jer.18.18
וְלֹא יַשְׁקוּ אוֹתָם כּוֹס תַּנְחוּמִים|4|and not/they will give to drink/them/a cup of/consolations|Jer.16.7
הֵבֵאתִי לָהֶם עַל אֵם בָּחוּר|4|I have brought/to them/on/a mother of/a young man|Jer.15.8
וְאֶת כָּל יְקָרָהּ|2|·/every/its precious thing|Jer.20.5
וְעַל יוּבַל יְשַׁלַּח שָׁרָשָׁיו|1|and at/a stream/it sends out/its roots|Jer.17.8
אֶרְאֶה נִקְמָתְךָ מֵהֶם|1|let me see/your vengeance/from them|Jer.20.12`,
`וּנְתַתִּים לְזַעֲוָה לְרָעָה|1|and I will make them/into a terror/into an evil|Jer.24.9
וּבְנִיתִים וְלֹא אֶהֱרֹס|2|and I will build them up/and not/I will tear down|Jer.24.6
הִנְנִי מַאֲכִיל אוֹתָם לַעֲנָה|3|here I am/about to make eat/them/wormwood|Jer.23.15
אֶת הָרָעָב וְאֶת הַדָּבֶר|3|·/the famine/·/the pestilence|Jer.24.10
שְׁתוּ וְשִׁכְרוּ וּקְיוּ|1|drink/and become drunk/and vomit|Jer.25.27
אֶבְנֶה לִּי בֵּית מִדּוֹת|3|I will build/for myself/a house of/size|Jer.22.14
תְּאֵנִים רָעוֹת מְאֹד|0|figs/bad/very|Jer.24.2
וְאֵת כָּל הָעֶרֶב|2|·/every/foreigner|Jer.25.20
וְאֵת מַלְכֵי הָאִי|2|·/the kings of/the coastland|Jer.25.22
רָחֲפוּ כָּל עַצְמוֹתַי|0|they have become weak/all/my bones|Jer.23.9
שְׁנֵי דּוּדָאֵי תְאֵנִים|2|two/the baskets of/figs|Jer.24.1
אִם עַל בִּצְעֶךָ|2|except/on/your unjust gain|Jer.22.17
קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה|1|the sound of/joy/and the sound of/gladness|Jer.25.10
כֵּן אַכִּיר אֶת גָּלוּת יְהוּדָה|3|so/I will regard/·/the exile of/Yehudah|Jer.24.5
לֹא יָחוּס עֲלֵיהֶם|1|not/he will have mercy/on them|Jer.21.7
מַדּוּעַ הוּטֲלוּ הוּא וְזַרְעוֹ|1|why/they have been thrown out/he/and his offspring|Jer.22.28
דִּבַּרְתִּי אֵלַיִךְ בְּשַׁלְוֹתַיִךְ|2|I spoke/to you/in your prosperity|Jer.22.21
זֶה דַרְכֵּךְ מִנְּעוּרַיִךְ|2|this/your way/since your youth|Jer.22.21
דִּינוּ לַבֹּקֶר מִשְׁפָּט|0|judge/to the morning/justice|Jer.21.12
כִּי לְחָרְבָּה יִהְיֶה|1|that/a ruin/it will become|Jer.22.5`,
`הָמוּ מֵעַי לוֹ|1|they are in a tumult/my inward parts/for him|Jer.31.20
חֻקֹּת יָרֵחַ וְכוֹכָבִים|2|the fixed order of/moon/and stars|Jer.31.35
וְיֵחָקְרוּ מוֹסְדֵי אֶרֶץ|1|so they may be explored/the foundations of/earth|Jer.31.37
וְאֶת עַמִּי יִנְאָצוּן|2|·/my people/they spurn|Jer.33.24
עוֹד תַּעְדִּי תֻפַּיִךְ|1|again/you will ornament yourself/your tambourines|Jer.31.4
וְנָתַתָּה אֹתוֹ אֶל הַמַּהְפֶּכֶת|3|and you will put/him/into/the stock|Jer.29.26
מַה תִּזְעַק עַל שִׁבְרֵךְ|3|why/you do cry out/on/your fracture|Jer.30.15
וְיָצָא מֵהֶם תּוֹדָה|2|and it will go out/from them/thanksgiving|Jer.30.19
וְשַׁבְתִּי אֶת שְׁבוּתְכֶם|2|and I will turn back/·/your captivity|Jer.29.14
אֲשֶׁר הִדַּחְתִּים שָׁם|1|where/I have banished them/there|Jer.29.18
וָאֶשְׁקֲלָה לּוֹ אֶת הַכֶּסֶף|0|and I weighed out/for him/·/the silver|Jer.32.9
וַהֲשִׁבֹתִי אֶת שְׁבוּת יְהוּדָה|2|and I will turn back/·/the captivity of/Yehudah|Jer.33.7
אֲשֶׁר הִדַּחְתִּי אֶתְכֶם שָׁם|1|where/I banished/you/there|Jer.29.14
וְהָיוּ שֹׁאסַיִךְ לִמְשִׁסָּה|2|and they will become/plunder you/plunder|Jer.30.16
הַצִּיבִי לָךְ צִיֻּנִים|2|set up/for yourself/signposts|Jer.31.21
עַד מָתַי תִּתְחַמָּקִין|2|until/when/you will vacillate|Jer.31.22
וְהָיְתָה נַפְשָׁם כְּגַן רָוֶה|2|and it will be/their life/like a garden/watered|Jer.31.12
לְכֹל גָּלוּת יְהוּדָה|1|by all/the exile of/Yehudah|Jer.29.22
אַחֲרֵי תִתִּי אֶת סֵפֶר הַמִּקְנָה|4|after/I gave/·/the document of/the purchase|Jer.32.16
קוֹל חָתָן וְקוֹל כַּלָּה|3|the sound of/a bridegroom/and the sound of/a bride|Jer.33.11`,
`אֲשֶׁר בַּחֲצַר הַמַּטָּרָה|2|which/in the courtyard of/the guard|Jer.38.6
וְהָיְתָה נִבְלָתָם לְמַאֲכָל|1|and it will become/their corpse/food|Jer.34.20
וְשָׁם בַּעַל פְּקִדֻת|2|and there/a captain of/guard|Jer.37.13
וַיַּאַסְפוּ יַיִן וָקַיִץ|2|and they gathered/wine/and summer fruit|Jer.40.12
וְאֶת הַמְּגִלָּה הִפְקִדוּ|1|·/the scroll/they had deposited|Jer.36.20
לָקַחַת אֶת הַמְּגִלָּה|2|to fetch/·/the scroll|Jer.36.21
וַיַּפְקִדוּ אֶת יִרְמְיָהוּ בַּחֲצַר הַמַּטָּרָה|4|and they deposited/·/Yirmiyahu/in the courtyard of/the guard|Jer.37.21
אֲשֶׁר אֵצֶל לִשְׁכַּת הַשָּׂרִים|2|which/beside/the room of/the officials|Jer.35.4
וַיַּשִּׂגוּ אֶת צִדְקִיָּהוּ בְּעַרְבוֹת יְרֵחוֹ|0|and they overtook/·/Tzidkiyahu/in the plains of/Yericho|Jer.39.5
וַיִּשְׁאָלֵהוּ הַמֶּלֶךְ בְּבֵיתוֹ בַּסֵּתֶר|3|and he asked him/the king/in his house/in secrecy|Jer.37.17
הָטְבְּעוּ בַבֹּץ רַגְלֶךָ|1|they are sunk/in the mire/your feet|Jer.38.22
אֲשֶׁר עַל הָאָח|2|which/on/the fire pot|Jer.36.23
וְאֶת עָרֵי יְהוּדָה אֶתֵּן שְׁמָמָה|4|·/the cities of/Yehudah/I will make/a waste|Jer.34.22
וַיִּקַּח רַב טַבָּחִים|2|and he took/the chief of/bodyguards|Jer.40.2
וַיֵּשֶׁב יִרְמְיָהוּ בַּחֲצַר הַמַּטָּרָה|3|and he remained/Yirmiyahu/in the courtyard of/the guard|Jer.38.28
אֲנָשִׁים וְנָשִׁים וָטָף|2|men/and women/and little one|Jer.40.7
וַיִּמְשְׁכוּ אֶת יִרְמְיָהוּ בַּחֲבָלִים|0|and they drew out/·/Yirmiyahu/with ropes|Jer.38.13
וְאַתֶּם אִסְפוּ יַיִן וְקַיִץ וְשֶׁמֶן|3|and you/gather/wine/and summer fruit/and oil|Jer.40.10
וְיִרְמְיָהוּ לָקַח מְגִלָּה אַחֶרֶת|2|and Yirmiyahu/he took/a scroll/another|Jer.36.32
הָעֵגֶל אֲשֶׁר כָּרְתוּ לִשְׁנַיִם|0|the calf/which/they cut/into two|Jer.34.18`,
`וּבְקַרְדֻּמּוֹת בָּאוּ לָהּ|0|and with axes/they will come/to it|Jer.46.22
שַׁעֲטַת פַּרְסוֹת אַבִּירָיו|0|the stamping of/the hooves of/its mighty|Jer.47.3
וְלֹא יִהְיֶה לָהֶם שָׂרִיד וּפָלִיט|3|and not/he will belong/to them/a survivor/and an escapee|Jer.42.17
וַתִּהְיֶינָה לְחָרְבָּה לִשְׁמָמָה|2|and they became/a ruin/a desolation|Jer.44.6
כַּאֲשֶׁר נִתַּךְ אַפִּי וַחֲמָתִי|1|just as/it was poured out/my anger/and my rage|Jer.42.18
פַּרְעֹה מֶלֶךְ מִצְרַיִם שָׁאוֹן|3|Pharaoh/the king of/Egypt/a noise|Jer.46.17
וּבָנִיתִי אֶתְכֶם וְלֹא אֶהֱרֹס|3|and I will build up/you/and not/I will tear down|Jer.42.10
כֵּן תִּתַּךְ חֲמָתִי עֲלֵיכֶם|1|so/it will pour out/my rage/on you|Jer.42.18
וְהִנָּם חָרְבָּה הַיּוֹם הַזֶּה|1|and they there/a ruin/the day/this|Jer.44.2
וּטְמַנְתָּם בַּמֶּלֶט בַּמַּלְבֵּן|0|and you will hide them/in the mortar/in the brick-terrace|Jer.43.9
יוֹם נְקָמָה לְהִנָּקֵם מִצָּרָיו|1|a day of/vengeance/to avenge himself/from his opponents|Jer.46.10
וְנָשִׁים וְטַף וְסָרִסִים|2|and women/and little one/and court-officials|Jer.41.16
אֲשֶׁר שָׁבָה יִשְׁמָעֵאל|1|which/he had taken captive/Yishmael|Jer.41.14
וּמִנְחָה וּלְבוֹנָה בְּיָדָם|1|and an offering/and frankincense/in their hand|Jer.41.5
וְאֵת אֲשֶׁר נָטַעְתִּי|2|·/which/I have planted|Jer.45.4
שָׁם יִדְבַּק אַחֲרֵיכֶם מִצְרַיִם|1|there/it will pursue closely/behind you/Egypt|Jer.42.16
לֹא אֶמְנַע מִכֶּם|1|not/I will withhold/from you|Jer.42.4
וְלַלֶּחֶם לֹא נִרְעָב|2|and for bread/not/we will be hungry|Jer.42.14
וְאֶתֵּן לָכֶם רַחֲמִים|2|so I may give/to you/compassion|Jer.42.12
עָשִׂינוּ לָהּ כַּוָּנִים לְהַעֲצִבָה|2|we did make/for her/cakes/to form image her|Jer.44.19`,
`אֵיךְ הָיְתָה לְשַׁמָּה בָּבֶל|2|how/it will become/a horror/Bavel|Jer.51.41
כִּי תָפוּשׁוּ כְּעֶגְלָה דָשָׁה|2|that/you are skipping about/like a heifer/threshing|Jer.50.11
נֻסוּ הָפְנוּ הֶעְמִיקוּ לָשֶׁבֶת|2|flee/be turned back/make deep/to dwell|Jer.49.8
וְגִלְגַּלְתִּיךָ מִן הַסְּלָעִים|0|and I will roll you/from/the crags|Jer.51.25
וְלֹא יִקְחוּ מִמְּךָ אֶבֶן לְפִנָּה|4|and not/they will take/from you/stone/for a corner|Jer.51.26
אֵיךְ נִגְדַּע וַיִּשָּׁבֵר|1|how/it has been cut off/and it has been broken|Jer.50.23
וְנִפַּצְתִּי בְךָ גּוֹיִם|0|and I smash/by you/nations|Jer.51.20
וְהַחֲרַבְתִּי אֶת יַמָּהּ|0|and I will dry up/·/its sea|Jer.51.36
צָרֵי צַעֲקַת שֶׁבֶר|2|the distresses of/the crys of/destruction|Jer.48.5
חֲמָסִי וּשְׁאֵרִי עַל בָּבֶל|1|my violence/and my flesh/on/Bavel|Jer.51.35
לָשׂוּם אֶת אֶרֶץ בָּבֶל לְשַׁמָּה|4|to make/·/the land of/Bavel/into a waste|Jer.51.29
וְקָרְאוּ עֲלֵיהֶם מָגוֹר|2|and they will call out/to them/terror|Jer.49.29
וְסָפַק מוֹאָב בְּקִיאוֹ|2|and it will splash/Moav/in its vomit|Jer.48.26
קָרוֹב אֵיד מוֹאָב|1|near/the disaster of/Moav|Jer.48.16
כִּי אִם מִלֵּאתִיךְ אָדָם כַּיֶּלֶק|4|that/except/I will fill you/person/like locust|Jer.51.14
עַל כָּל יָדַיִם גְּדֻדֹת|3|on/all/hands/cuts|Jer.48.37
חֶרֶב אֶל הַבַּדִּים|2|a sword/against/the empty talkers|Jer.50.36
וְלֹא תֵשֵׁב עוֹד לָנֶצַח|3|and not/it will remain/again/to perpetuity|Jer.50.39
אֵין עוֹד תְּהִלַּת מוֹאָב|2|there not/again/the praise of/Moav|Jer.48.2
בֹּאוּ לָהּ מִקֵּץ פִּתְחוּ מַאֲבֻסֶיהָ|4|come/to it/from end/open/its granaries|Jer.50.26`,
`וְאַתָּה שְׁכַב עַל צִדְּךָ הַשְּׂמָאלִי|3|and you/lie down/on/your side/left|Ezk.4.4
וּמַאֲכָלְךָ אֲשֶׁר תֹּאכֲלֶנּוּ|0|and your food/which/you will eat it|Ezk.4.10
וְנָתַתָּה עָלֶיהָ מָצוֹר|2|and you will make/on it/a siege|Ezk.4.2
וְנָשִׂיא יִלְבַּשׁ שְׁמָמָה|2|and prince/he will wear/desolation|Ezk.7.27
וְלֹא תָחוֹס עֵינִי|1|and not/it will look with compassion/my eye|Ezk.7.9
וְעַל דְּמוּת הַכִּסֵּא|1|and on/the likeness of/the throne|Ezk.1.26
אֱכוֹל אֶת הַמְּגִלָּה הַזֹּאת|2|eat/·/the scroll/this|Ezk.3.1
עַל אַרְבַּעַת רִבְעֵיהֶן|2|on/four/their sides|Ezk.1.17
שְׁלִשִׁתֵיךְ בַּדֶּבֶר יָמוּתוּ|1|third of you/by pestilence/they will die|Ezk.5.12
וְנָתַתִּי מִכְשׁוֹל לְפָנָיו|1|and I will put/an obstacle/before him|Ezk.3.20
בֹּעֲרוֹת כְּמַרְאֵה הַלַּפִּדִים|2|burning/like the appearance of/torches|Ezk.1.13
כֵּן מַרְאֵה הַנֹּגַהּ סָבִיב|2|so/the appearance of/the brightness/all around|Ezk.1.28
וְלָקַחְתָּ לְךָ מֹאזְנֵי מִשְׁקָל|2|and you will take/yourself/the scales of/weight|Ezk.5.1
וּנְתַתִּיו בְּיַד הַזָּרִים לָבַז|3|and I will give it/in the hand of/the strangers/to spoil|Ezk.7.21
וְאָכְלוּ לֶחֶם בְּמִשְׁקָל|2|and they will eat/bread/by weight|Ezk.4.16
לָרָקִיעַ אֲשֶׁר עַל רֹאשָׁם|0|the expanse/which/above/their head|Ezk.1.26
וּבָאוּ בָהּ פָּרִיצִים|2|and they will go/in it/robbers|Ezk.7.22
וְאֶת מִצְחֲךָ חָזָק|1|·/your forehead/hard|Ezk.3.8
וּדְמוּת פְּנֵיהֶם פְּנֵי אָדָם|0|and the likeness of/their faces/the face of/a human|Ezk.1.10
וְזָכְרוּ פְלִיטֵיכֶם אוֹתִי|1|and they will remember/your escapees/me|Ezk.6.9`,
`מִמַּרְאֵה מָתְנָיו וּלְמַטָּה|1|from the appearance of/his hips/and downwards|Ezk.8.2
וְאִישׁ כְּלִי מַפָּצוֹ בְּיָדוֹ|2|and everyone/the weapon of/his shattering/in his hand|Ezk.9.2
בָּעֲלָטָה הוֹצֵאתִי עַל כָּתֵף נָשָׂאתִי|0|in the darkness/I brought out/on/a shoulder/I lifted up|Ezk.12.7
אֲשֶׁר שָׁם מוֹשַׁב|2|where/there/the location of|Ezk.8.3
בְּסוֹד עַמִּי לֹא יִהְיוּ|0|in the council of/my people/not/they will be|Ezk.13.9
לֹא תָחוֹס עֵינִי|1|not/it will look with compassion/my eye|Ezk.8.18
וּפָרַשְׂתִּי אֶת רִשְׁתִּי עָלָיו|2|and I will spread/·/my net/him over|Ezk.12.13
וְלֹא יִמְשְׁלוּ אֹתוֹ עוֹד|1|and not/they will use as a proverb/it/again|Ezk.12.23
לַחְמָם בִּדְאָגָה יֹאכֵלוּ|1|their food/in anxiety/they will eat|Ezk.12.19
וּדְמוּת יְדֵי אָדָם|0|and the likeness of/the hands of/a human|Ezk.10.21
לֹא יִסַּבּוּ הָאוֹפַנִּים גַּם הֵם|2|not/they turned/the wheels/also/they|Ezk.10.16
כֵּלַי הוֹצֵאתִי כִּכְלֵי גוֹלָה יוֹמָם|3|my baggage/I brought out/like the baggage of/exile/by day|Ezk.12.7
וַעֲתַר עֲנַן הַקְּטֹרֶת|0|and the fragrance of/the cloud of/incense|Ezk.8.11
וְקָרַעְתִּי אֶת מִסְפְּחֹתֵיכֶם|2|and I will tear away/·/your long veils|Ezk.13.21
וְגֶשֶׁם שֹׁטֵף בְּאַפִּי יִהְיֶה|0|and rain/overflowing/in my anger/it will come|Ezk.13.13
בֵּין הָאוּלָם וּבֵין הַמִּזְבֵּחַ|1|between/the porch/and between/the altar|Ezk.8.16
יַעַן מָעֲלוּ מַעַל|1|because/they have acted unfaithfully/unfaithfulness|Ezk.15.8
וַהֲשִׂמֹתִיהוּ לְאוֹת וְלִמְשָׁלִים|2|and I will make him/into a sign/and into bywords|Ezk.14.8
סֵמֶל הַקִּנְאָה הַזֶּה|1|the idol of/jealousy/this|Ezk.8.5
וְאִישׁ כְּלִי מַשְׁחֵתוֹ|2|and everyone/the weapon of/his destruction|Ezk.9.1`,
`וְתַרְבִּית לֹא יִקָּח|0|and interest/not/he took|Ezk.18.8
זָבַת חָלָב וּדְבַשׁ|1|flowing of/milk/and honey|Ezk.20.15
קֶשֶׁר נְבִיאֶיהָ בְּתוֹכָהּ|0|a conspiracy of/its prophets/in midst of it|Ezk.22.25
בִּמְקוֹם אֲשֶׁר נִבְרֵאת בְּאֶרֶץ מְכֻרוֹתַיִךְ|4|in place/where/you were created/in the land of/your origins|Ezk.21.35
וַיָּבֵא אֹתוֹ בְּאָלָה|2|and he made go/him/in an oath|Ezk.17.13
לָשׂוּם כָּרִים עַל שְׁעָרִים|1|to set up/battering-rams/on/gates|Ezk.21.27
וַיְהִי נֶשֶׁר אֶחָד גָּדוֹל|1|and it was/an eagle/one/great|Ezk.17.7
וְעָנִי וְאֶבְיוֹן הוֹנוּ|2|and poor/and needy/they have maltreated|Ezk.22.29
עַם הָאָרֶץ עָשְׁקוּ עֹשֶׁק|2|the people of/the land/they have oppressed/oppression|Ezk.22.29
וְנָשָׂא עָנָף וְעָשָׂה פֶרִי|1|and it will bear/branch/and it will produce/fruit|Ezk.17.23
מֵרִשְׁעָתוֹ אֲשֶׁר עָשָׂה|0|from his wickedness/which/he has done|Ezk.18.27
לַגֵּר עָשׂוּ בַעֹשֶׁק|2|to the stranger/they have acted/with oppression|Ezk.22.7
טָחוּ לָהֶם תָּפֵל|2|they have plastered/for them/whitewash|Ezk.22.28
כָּל טַרְפֵּי צִמְחָהּ תִּיבָשׁ|3|all/fresh of/its growth/it will wither|Ezk.17.9
לָשׂוּם כָּרִים לִפְתֹּחַ פֶּה בְּרֶצַח|1|to set up/battering-rams/to open/a mouth/for shattering|Ezk.21.27
זֹאת גִּדְּפוּ אוֹתִי אֲבוֹתֵיכֶם|1|this/they blasphemed/me/your ancestors|Ezk.20.27
שִׂים פָּנֶיךָ דֶּרֶךְ תֵּימָנָה|3|set/your face/direction/to the south|Ezk.21.2
וַיִּתְּנֻהוּ בַסּוּגַר בַּחַחִים|2|and they put it/in cage/with hooks|Ezk.19.9
אַנְשֵׁי רָכִיל הָיוּ בָךְ|1|the people of/slander/they have been/in you|Ezk.22.9
וַתָּחָס עֵינִי עֲלֵיהֶם|0|and it looked with compassion/my eye/on them|Ezk.20.17`,
`וּבָנוּ בָתִּים וְנָטְעוּ כְרָמִים|2|and they will build/houses/and they will plant/vineyards|Ezk.28.26
אֱסֹף נְתָחֶיהָ אֵלֶיהָ|1|gather/its pieces of meat/into it|Ezk.24.4
בְּכָרִים וְאֵילִים וְעַתּוּדִים|2|for lambs/and rams/and goats|Ezk.27.21
מֵרֹב כָּל הוֹן|2|from the abundance of/all/wealth|Ezk.27.18
וְהָיִיתָ לָהֶם לְמוֹפֵת|2|and you will become/for them/a sign|Ezk.24.27
בְּכֶסֶף בַּרְזֶל בְּדִיל וְעוֹפֶרֶת|2|for silver/iron/tin/and lead|Ezk.27.12
בַּעֲשׂוֹתִי בָהּ שְׁפָטִים|2|when I bring about/on it/judgments|Ezk.28.22
וְהֵסִירוּ אֶת מְעִילֵיהֶם|2|and they will remove/·/their robes|Ezk.26.16
מַעֲרָבֵךְ וְכָל קְהָלֵךְ|0|your merchandise/and all/your company|Ezk.27.34
שֵׁשׁ בְּרִקְמָה מִמִּצְרַיִם הָיָה מִפְרָשֵׂךְ|1|fine linen/with colorful weaving/from Egypt/it was/your sail|Ezk.27.7
לְחָרְבוֹת חֹרֶב שְׁמָמָה|1|the ruins of/destruction/a desolation|Ezk.29.10
וְגַם דּוּר הָעֲצָמִים|1|and also/pile up/the bones|Ezk.24.5
וְנִתְּכָה בְתוֹכָהּ טֻמְאָתָהּ|0|and it will be melted/in midst of it/its uncleanness|Ezk.24.11
בְּשִׁבְרִי שָׁם אֶת מֹטוֹת מִצְרַיִם|3|when I break/there/·/the yoke-bars of/Egypt|Ezk.30.18
עַתָּה יֶחְרְדוּ הָאִיִּן|1|now/they will tremble/the islands|Ezk.26.18
שִׁלְטֵיהֶם תִּלּוּ עַל חוֹמוֹתַיִךְ סָבִיב|1|their shields/they hung up/on/your walls/all around|Ezk.27.11
שְׁפֹת הַסִּיר שְׁפֹת|1|put on/the pot/put on|Ezk.24.3
בְּסוּס וּבְרֶכֶב וּבְפָרָשִׁים|2|with horse/and with chariotry/and with horsemen|Ezk.26.7
וָאֶתֶּנְךָ לְאֵפֶר עַל הָאָרֶץ|1|and I made you/into ash/on/the ground|Ezk.28.18
אֶת כּוּשׁ בֶּטַח|2|·/Cush/security|Ezk.30.9`,
`מִכֹּל טֻמְאוֹתֵיכֶם וּמִכָּל גִּלּוּלֵיכֶם|3|from all/your uncleanness/and from all/your idols|Ezk.36.25
וַתַּגֵּר אֶת בְּנֵי יִשְׂרָאֵל|0|and you poured/·/the people of/Yisrael|Ezk.35.5
וַיִּשְׂאוּ כְלִמָּתָם אֶת יוֹרְדֵי בוֹר|1|and they have borne/their disgrace/with/go down of/pit|Ezk.32.25
וּמַלְכֵיהֶם יִשְׂעֲרוּ עָלֶיךָ שַׂעַר|1|and their kings/they will shudder/on you/shuddering|Ezk.32.10
וְחָרְדוּ לִרְגָעִים אִישׁ לְנַפְשׁוֹ|0|and they will tremble/to moments/everyone/for his life|Ezk.32.10
וְלֹא יֵחָצוּ עוֹד לִשְׁתֵּי מַמְלָכוֹת|1|and not/they will be divided/again/into two/kingdoms|Ezk.37.22
וְעַרְמֹנִים לֹא הָיוּ|0|and plane trees/not/they were|Ezk.31.8
כִּי נָתַתִּי אֶת חִתִּיתִי|3|that/I had put/·/my terror|Ezk.32.32
לֹא תְשַׁכְּלִי עוֹד|1|not/you will bereave/again|Ezk.36.14
תַּחַת אֲשֶׁר הָיְתָה שְׁמָמָה|3|the in place of/that/it was/a desolation|Ezk.36.34
וְקָרַמְתִּי עֲלֵיכֶם עוֹר|0|and I will cover/you over/skin|Ezk.37.6
חֲבֹל יָשִׁיב רָשָׁע גְּזֵלָה יְשַׁלֵּם|0|a pledge/he will return/a wicked/robbery/he will repay|Ezk.33.15
וּבְהָרֵי מְרוֹם יִשְׂרָאֵל|1|and on the mountains of/the height of/Yisrael|Ezk.34.14
וַהֲקִמֹתִי לָהֶם מַטָּע|2|and I will establish/for them/a planting place|Ezk.34.29
אֲשֶׁר הָיוּ לְבַז וּלְלַעַג|2|which/they have become/spoil/and mockery|Ezk.36.4
וַיְהִי קוֹל כְּהִנָּבְאִי וְהִנֵּה רַעַשׁ|4|and it came/a sound/when I prophesied/and there/a rattling|Ezk.37.7
וַיְקַנְאֻהוּ כָּל עֲצֵי עֵדֶן|0|and they envied it/all/the trees of/Eden|Ezk.31.9
וַיִּקְרַם עֲלֵיהֶם עוֹר|0|and it covered/them over/skin|Ezk.37.8
שִׁמְמוֹת עוֹלָם אֶתֶּנְךָ|0|the desolations of/perpetuity/I will make you|Ezk.35.9
אֲשֶׁר נָתְנוּ חִתִּיתָם בְּאֶרֶץ חַיִּים|2|who/they had put/their terror/in the land of/living|Ezk.32.24`,
`וַיָּמָד אֶת אָרְכּוֹ עֶשְׂרִים אַמָּה|0|and he measured/·/its length/twenty/cubit|Ezk.41.4
וְחַלּוֹנוֹת לוֹ וּלְאֵלַמָּיו|0|and windows/to it/and to its porches|Ezk.40.29
וּמִחוּצָה לַשַּׁעַר הַפְּנִימִי לִשְׁכוֹת שָׁרִים|3|and from outside/of the gate/inner/the rooms of/singers|Ezk.40.44
וּבְמַעֲלוֹת שֶׁבַע יַעֲלוּ בוֹ|0|and by steps/seven/people go up/in it|Ezk.40.22
וְאַרְבָּעָה שֻׁלְחָנוֹת לָעוֹלָה אַבְנֵי גָזִית|4|and four/tables/for the burnt offering/the stones of/hewn|Ezk.40.42
אַתָּה וְכָל אֲגַפֶּיךָ|2|you/and all/your troops|Ezk.39.4
וּבְקִנְאָתִי בְאֵשׁ עֶבְרָתִי|0|and in my jealousy/in the fire of/my wrath|Ezk.38.19
וְחֵיק הָאַמָּה וְאַמָּה רֹחַב|0|and a gutter/the cubit/and a cubit/breadth|Ezk.43.13
תַּעֲשֶׂה שְׂעִיר חַטָּאת|1|you will offer/a male goat of/a sin offering|Ezk.43.25
וְחַלּוֹנוֹת סָבִיב סָבִיב לִפְנִימָה|0|and windows/all around/all around/to within|Ezk.40.16
וְעָלָיו כְּמִבְנֵה עִיר|1|and on it/like the structure of/a city|Ezk.40.2
וְהִנֵּה לְשָׁכוֹת וְרִצְפָה|1|and there/rooms/and a pavement|Ezk.40.17
וְאֵילָיו וְאֵלַמָּיו הָיָה|1|and its pillars/and its porches/it was|Ezk.40.21
וְאֶת כָּל אֲגַפָּיו|2|·/all/its troops|Ezk.38.6
וְחַלּוֹנוֹת לוֹ וּלְאֵלַמָּיו|2|and windows/to it/and to its porches|Ezk.40.33
אֲשֶׁר לְאֻלָם הַשַּׁעַר|1|which/to the porch of/the gate|Ezk.40.40
וְלֹא יַחְטְבוּ מִן הַיְּעָרִים|3|and not/they will cut/from/the forests|Ezk.39.10
יָדִיחוּ אֶת הָעֹלָה|0|people rinse/·/the burnt offering|Ezk.40.38
אֲשֶׁר פָּנֶיהָ דֶּרֶךְ הַדָּרוֹם|3|which/its face/direction/the south|Ezk.40.45
קָהָל רָב צִנָּה וּמָגֵן|2|a company/great/body shield/and shield|Ezk.38.4`,
`לְכָל בֶּן נֵכָר|2|to every/son of/foreignness|Ezk.44.9
אֲשֶׁר יְבַשְּׁלוּ שָׁם הַכֹּהֲנִים|1|where/they will boil/there/the kohanim|Ezk.46.20
וְכִי יִתֵּן מַתָּנָה מִנַּחֲלָתוֹ|2|and if/he will give/a gift/from his inheritance|Ezk.46.17
וּמִנְחָה אֵיפָה לָאַיִל|1|and a flour offering/an ephah/for the ram|Ezk.46.5
וְלֹא יָמֵר וְלֹא יַעֲבִיר|1|and not/anyone will exchange/and not/one will make pass over|Ezk.48.14
בִּצֹּאתָיו וּגְבָאָיו וְלֹא יֵרָפְאוּ|1|its swamps/and its marshes/and not/they will be healed|Ezk.47.11
דֶּרֶךְ אוּלָם הַשַּׁעַר יָבוֹא|1|the way of/the porch of/the gate/he will come|Ezk.46.8
וְהָאַלְמָנָה אֲשֶׁר תִּהְיֶה אַלְמָנָה|3|and the widow/who/she will be/a widow|Ezk.44.22
מַעְשַׂר הַבַּת מִן הַכֹּר|3|the tenth part of/the bath/from/the cor|Ezk.45.14
יִפְשְׁטוּ אֶת בִּגְדֵיהֶם|0|they will take off/·/their clothes|Ezk.44.19
הָרִימוּ גְרֻשֹׁתֵיכֶם מֵעַל עַמִּי|1|remove/your eviction/from on/my people|Ezk.45.9
כָּל נְבֵלָה וּטְרֵפָה|1|any/carcass/and torn flesh|Ezk.44.31
לָרֹס אֶת הַסֹּלֶת|2|to moisten/·/the fine flour|Ezk.46.14
אֲשֶׁר לֹא תָעוּ|2|who/not/they went astray|Ezk.48.11
אֲשֶׁר רָחֲקוּ מֵעָלַי|1|who/they became distant/from with me|Ezk.44.10
וְהִנֵּה חָצֵר בְּמִקְצֹעַ הֶחָצֵר|2|and there/a courtyard/in the corner of/the courtyard|Ezk.46.21
כִּדְגַת הַיָּם הַגָּדוֹל|0|like the fish of/the sea/great|Ezk.47.10
פַּאֲרֵי פִשְׁתִּים יִהְיוּ עַל רֹאשָׁם|1|the head-dresses of/linen/they will be/on/their head|Ezk.44.18
מִדֶּרֶךְ אֻלָם הַשַּׁעַר יָבוֹא|1|from the way of/the porch of/the gate/he will come|Ezk.44.3
וְטוּר סָבִיב בָּהֶם סָבִיב|0|and a row of stones/all around/in them/around|Ezk.46.23`,
`וְאֶפְרַיִם עֶגְלָה מְלֻמָּדָה אֹהַבְתִּי לָדוּשׁ|1|and Efrayim/a heifer/trained/loved/to thresh|Hos.10.11
כָּל גָּרְנוֹת דָּגָן|2|all/the threshing floors of/grain|Hos.9.1
וּכְחַכֵּי אִישׁ גְּדוּדִים|2|and as wait for/a person/marauding bands|Hos.6.9
אֶהְיֶה כַטַּל לְיִשְׂרָאֵל|1|I will be/like the dew/to Yisrael|Hos.14.6
בָּאוּ יְמֵי הַפְּקֻדָּה|2|they have come/the days of/punishment|Hos.9.7
וְנִשְׁמְדוּ בָּמוֹת אָוֶן|2|and they will be destroyed/the high places of/wickedness|Hos.10.8
הוּא יַעֲרֹף מִזְבְּחוֹתָם|1|he/he will break/their altars|Hos.10.2
בָּאוּ יְמֵי הַשִׁלֻּם|2|they have come/the days of/retribution|Hos.9.7
כָּל כְּלִי חֶמְדָּה|2|every/the article of/preciousness|Hos.13.15
הָיוּ כְּקֶשֶׁת רְמִיָּה|2|they have become/like a bow of/slackness|Hos.7.16
חֲרַשְׁתֶּם רֶשַׁע עַוְלָתָה קְצַרְתֶּם|1|you have plowed/wickedness/injustice/you have reaped|Hos.10.13
כְּבִכּוּרָה בִתְאֵנָה בְּרֵאשִׁיתָהּ|0|like early fig/on a fig tree/at its beginning|Hos.9.10
עָשׂוּ לָהֶם עֲצַבִּים|2|they have made/for themselves/idols|Hos.8.4
וְכָל מִבְצָרֶיךָ יוּשַּׁד|1|and all/your fortresses/it will be devastated|Hos.10.14
וְאֹכְלֵם שָׁם כְּלָבִיא|2|and I will devour them/there/like a lion|Hos.13.8
גַּם מִזְבְּחוֹתָם כְּגַלִּים|2|also/their altars/like heaps of stones|Hos.12.12
גַּם אוֹתוֹ לְאַשּׁוּר יוּבָל|3|also/it/to Ashur/it will be carried|Hos.10.6
לֹא נִכְחַד מִמֶּנִּי|1|not/it is hidden/from me|Hos.5.3
כְּמֹץ יְסֹעֵר מִגֹּרֶן|0|like chaff/it is storm-driven/from a threshing floor|Hos.13.3
וְעָנָה גְאוֹן יִשְׂרָאֵל|1|and it testifies/the pride of/Yisrael|Hos.7.10`,
`יֵצֵא חָתָן מֵחֶדְרוֹ|1|let him go out/bridegroom/from his room|Jol.2.16
וְהָרִיעוּ בְּהַר קָדְשִׁי|0|and sound a battle signal/on the mountain of/my holiness|Jol.2.1
בְּעַד הַחַלּוֹנִים יָבֹאוּ|1|through/the windows/they go|Jol.2.9
כֹּתּוּ אִתֵּיכֶם לַחֲרָבוֹת|0|beat/your plowshares/into swords|Jol.4.10
וְאֶת הַצְּפוֹנִי אַרְחִיק מֵעֲלֵיכֶם|2|·/the northerner/I will remove far away/from with you|Jol.2.20
אֲשֶׁר אָכַל הָאַרְבֶּה|2|which/it has eaten/the locust|Jol.2.25
לְפָנָיו רָגְזָה אֶרֶץ|1|before it/it trembles/earth|Jol.2.10
יוֹם חֹשֶׁךְ וַאֲפֵלָה|2|a day of/darkness/and gloom|Jol.2.2
וְהַיַּלְדָּה מָכְרוּ בַיַּיִן|0|and the girl/they have sold/for wine|Jol.4.3
שֶׁמֶשׁ וְיָרֵחַ קָדָרוּ|2|sun/and moon/they become dark|Jol.2.10
דָּמָם לֹא נִקֵּיתִי|2|their blood/not/I left unpunished|Jol.4.21
עַל בַּעַל נְעוּרֶיהָ|2|on/the husband of/her youth|Jol.1.8
שִׁנָּיו שִׁנֵּי אַרְיֵה|0|its teeth/the teeth of/a lion|Jol.1.6
זִקְנֵיכֶם חֲלֹמוֹת יַחֲלֹמוּן|2|your old/dreams/they will dream|Jol.3.1
אֲשֶׁר אָשִׁיב אֶת שְׁבוּת יְהוּדָה|3|when/I will cause to turn back/·/the captivity of/Yehudah|Jol.4.1
מַה נֶּאֶנְחָה בְהֵמָה|1|how/it has groaned/livestock|Jol.1.18
בֹּאוּ לִינוּ בַשַּׂקִּים|2|come/spend night/in sackcloth|Jol.1.13
כְּגַן עֵדֶן הָאָרֶץ לְפָנָיו|1|like the garden of/Eden/the land/before it|Jol.2.3
יֶתֶר הַגָּזָם אָכַל הָאַרְבֶּה|1|the remainder of/the locust/it has eaten/the locust|Jol.1.4
וּבְעַד הַשֶּׁלַח יִפֹּלוּ|1|and through/the weapon/they fall|Jol.2.8`,
`וְסָמַךְ יָדוֹ עַל הַקִּיר|0|and he leans/his hand/on/the wall|Amo.5.19
עַל מִבְצָר יָבוֹא|1|on/a fortress/it will come|Amo.5.9
קָשַׁר עָלֶיךָ עָמוֹס|0|he has conspired/on you/Amos|Amo.7.10
וְהִכֵּיתִי בֵית הַחֹרֶף|2|and I will strike/the house of/the winter|Amo.3.15
כַּרְמֵי חֶמֶד נְטַעְתֶּם|1|the vineyards of/delight/you have planted|Amo.5.11
בְּעוֹד שְׁלֹשָׁה חֳדָשִׁים לַקָּצִיר|3|in yet/three/months/to the harvest|Amo.4.7
עַל הַגְלוֹתָם גָּלוּת שְׁלֵמָה|2|because/they carried away into exile/exile/complete|Amo.1.6
וְהִמְטַרְתִּי עַל עִיר אֶחָת|0|and I sent rain/on/a city/one|Amo.4.7
כַּאֲשֶׁר תָּעִיק הָעֲגָלָה|1|just as/it totters/the cart|Amo.2.13
בְּכָל רְחֹבוֹת מִסְפֵּד|1|in all/open places/wailing|Amo.5.16
וְיֵין עֲנוּשִׁים יִשְׁתּוּ|1|and the wine of/fines/they drink|Amo.2.8
עַל שְׁלֹשָׁה פִּשְׁעֵי עַזָּה|3|on/three/the transgressions of/Azzah|Amo.1.6
וְאִם יֵלְכוּ בַשְּׁבִי לִפְנֵי אֹיבֵיהֶם|2|and if/they will go/in captivity/before/their enemies|Amo.9.4
וַהֲנִעוֹתִי בְכָל הַגּוֹיִם|0|and I will shake/among all/the nations|Amo.9.9
מִשָּׁם אֲצַוֶּה אֶת הַנָּחָשׁ|3|from there/I will command/·/the snake|Amo.9.3
בָּתֵּי גָזִית בְּנִיתֶם|1|the houses of/hewn/you have built|Amo.5.11
הַנּוֹגֵעַ בָּאָרֶץ וַתָּמוֹג|2|who touches/the earth/and it melted|Amo.9.5
וַתֹּאכַל אֶת תְּהוֹם רַבָּה|2|and it consumed/·/deep/great|Amo.7.4
חֶלְקָה אַחַת תִּמָּטֵר|0|a portion of ground/one/it was rained on|Amo.4.7
וְשַׂמְתִּיהָ כְּאֵבֶל יָחִיד|1|and I will make it/like the mourning of/an only|Amo.8.10`,
`וְשָׁב מֵחֲרוֹן אַפּוֹ|1|and he will turn back/from the burning of/his anger|Jon.3.9
יָשִׂימוּ מָזוֹר תַּחְתֶּיךָ|1|they will set/a trap/under you|Oba.1.7
וַיִּשְׂמַח יוֹנָה עַל הַקִּיקָיוֹן|1|and he rejoiced/Yonah/on/the plant|Jon.4.6
וַיִּקְרְאוּ צוֹם וַיִּלְבְּשׁוּ שַׂקִּים|1|and they proclaimed/a fast/and they wore/sackcloth|Jon.3.5
מִטַּעַם הַמֶּלֶךְ וּגְדֹלָיו|0|from the decree of/the king/and his great|Jon.3.7
וּבְהַר צִיּוֹן תִּהְיֶה פְלֵיטָה|3|and on the mountain of/Tziyon/it will be/deliverance|Oba.1.17
אֵיךְ נֶחְפְּשׂוּ עֵשָׂו|1|how/they will be plundered/Esav|Oba.1.6
יָרַד אֶל יַרְכְּתֵי הַסְּפִינָה|3|he had gone down/into/the innermost parts of/the ship|Jon.1.5
מִבֶּטֶן שְׁאוֹל שִׁוַּעְתִּי|2|from the belly of/the grave/I cried for help|Jon.2.3
וְלֹא יִהְיֶה שָׂרִיד לְבֵית עֵשָׂו|2|and not/he will belong/a survivor/to the house of/Esav|Oba.1.18
וַיָּחֶל יוֹנָה לָבוֹא בָעִיר|1|and he began/Yonah/to go/in the city|Jon.3.4
וִּקְרָא אֵלֶיהָ אֶת הַקְּרִיאָה|3|and call out/against it/·/the proclamation|Jon.3.2
וַיַּעַשׂ לוֹ שָׁם סֻכָּה|3|and he made/for himself/there/a shelter|Jon.4.5
וְעַל יְרוּשָׁלִַם יַדּוּ גוֹרָל|2|and on/Yerushalayim/they cast/a lot|Oba.1.11
וַתַּךְ הַשֶּׁמֶשׁ עַל רֹאשׁ יוֹנָה|4|and it struck/the sun/on/the head of/Yonah|Jon.4.8
וַיִּירְאוּ הָאֲנָשִׁים יִרְאָה גְדוֹלָה|2|and they feared/the men/a fear/great|Jon.1.10
וַתַּךְ אֶת הַקִּיקָיוֹן|2|and it attacked/·/the plant|Jon.4.7
לְקִצְבֵי הָרִים יָרַדְתִּי|0|to the extremities of/mountains/I went down|Jon.2.7
וַאֲנִי לֹא אָחוּס|2|and I/not/I will have compassion|Jon.4.11
אַתָּה חַסְתָּ עַל הַקִּיקָיוֹן|1|you/you had compassion/on/the plant|Jon.4.10`,
`הַנֹּשְׁכִים בְּשִׁנֵּיהֶם וְקָרְאוּ שָׁלוֹם|1|who bite/with their teeth/and they proclaim/peace|Mic.3.5
וִירוּשָׁלִַם עִיִּין תִּהְיֶה|1|and Yerushalayim/heaps of ruins/it will be|Mic.3.12
רְתֹם הַמֶּרְכָּבָה לָרֶכֶשׁ|0|harness/the chariot/to the steed|Mic.1.13
אֲשֶׁר חָזָה עַל שֹׁמְרוֹן|1|which/he saw/on/Shomron|Mic.1.1
וְעָשִׂיתִי בְּאַף וּבְחֵמָה נָקָם|3|and I will do/in anger/and in rage/vengeance|Mic.5.14
וְהוֹכִיחַ לְגוֹיִם עֲצֻמִים|0|and he will decide/for nations/mighty|Mic.4.3
כֻּלָּם לְדָמִים יֶאֱרֹבוּ|2|all of them/for blood/they lie in wait|Mic.7.2
וְכֹהֲנֶיהָ בִּמְחִיר יוֹרוּ|1|and its kohanim/for a price/they teach|Mic.3.11
בַּשֵּׁבֶט יַכּוּ עַל הַלְּחִי|3|with rod/they will strike/on/the cheek|Mic.4.14
אֵין אֶשְׁכּוֹל לֶאֱכוֹל|1|there not/a cluster of grapes/to eat|Mic.7.1
לָכֵן לַיְלָה לָכֶם מֵחָזוֹן|3|therefore/night/to you/from vision|Mic.3.6
לְמַעַן תִּתִּי אֹתְךָ לְשַׁמָּה|3|so as/I to make/you/into a horror|Mic.6.16
וְהִגַּרְתִּי לַגַּי אֲבָנֶיהָ|0|and I will pour down/to the valley/its stones|Mic.1.6
וְהִכְרַתִּי פְסִילֶיךָ וּמַצֵּבוֹתֶיךָ|1|and I will cut off/your images/and your sacred pillars|Mic.5.12
אֵיךְ יָמִישׁ לִי|1|how/he removes/for me|Mic.2.4
כִּי הֶחֱזִיקֵךְ חִיל|2|that/it has taken hold of you/anguish|Mic.4.9
אֶעֱשֶׂה מִסְפֵּד כַּתַּנִּים|1|I will make/a lament/like jackals|Mic.1.8
דֹּבֵר הַוַּת נַפְשׁוֹ הוּא|1|speaking/the craving of/his self/he|Mic.7.3
וְעָטוּ עַל שָׂפָם|2|and they will cover/over/a moustache|Mic.3.7
וְהָיְתָה הָאָרֶץ לִשְׁמָמָה|2|and it will become/the earth/a desolation|Mic.7.13`,
`וְהוּא בַּמְּלָכִים יִתְקַלָּס|2|and it/kings/it derides|Hab.1.10
גּוֹעֵר בַּיָּם וַיַּבְּשֵׁהוּ|2|rebuking/the sea/and he made dry it|Nam.1.4
שָׁמַעְתִּי וַתִּרְגַּז בִּטְנִי|1|I heard/and it trembled/my belly|Hab.3.16
וַיְמַלֵּא טֶרֶף חֹרָיו|1|and it filled/prey/its hole|Nam.2.13
וַיָּשֶׂם רַגְלַי כָּאַיָּלוֹת|2|and he makes/my feet/like does|Hab.3.19
יוֹם חֹשֶׁךְ וַאֲפֵלָה|2|a day of/darkness/and gloom|Zep.1.15
רָאָה וַיַּתֵּר גּוֹיִם|1|he has seen/and he has made jump/nations|Hab.3.6
נָתַן תְּהוֹם קוֹלוֹ|1|it has given forth/deep/its voice|Hab.3.10
מָחַצְתָּ רֹּאשׁ מִבֵּית רָשָׁע|0|you have shattered/chief/from the house of/wicked|Hab.3.13
לָשׂוּם בַּמָּרוֹם קִנּוֹ|2|to set/on the high places/his nest|Hab.2.9
וְלֵב נָמֵס וּפִק בִּרְכַּיִם|2|and heart/melting/and tottering/knees|Nam.2.11
בְּשׁוּבִי אֶת שְׁבוּתֵיכֶם לְעֵינֵיכֶם|2|when I turn back/·/your captiviti/to your eyes|Zep.3.20
הַמַּשָּׂא אֲשֶׁר חָזָה|2|the oracle/which/he saw|Hab.1.1
וְנֹגַהּ כָּאוֹר תִּהְיֶה|0|and brightness/like the light/it is|Hab.3.4
שְׁאֵרִית עַמִּי יְבָזּוּם|2|the remnant of/my people/they will plunder them|Zep.2.9
וְיָשֵׂם אֶת נִינְוֵה לִשְׁמָמָה|3|and he may make/·/Nineveh/a waste|Zep.2.13
חֲמָתוֹ נִתְּכָה כָאֵשׁ|1|his rage/it is poured out/like fire|Nam.1.6
אֲשֶׁר חֵרְפוּ אֶת עַמִּי|1|who/they have reproached/·/my people|Zep.2.8
קוֹל צְעָקָה מִשַּׁעַר הַדָּגִים|1|the sound of/a cry of distress/from the gate of/the fish|Zep.1.10
לִפְנֵי זַעְמוֹ מִי יַעֲמוֹד|1|before/his indignation/who/he will stand|Nam.1.6`,
`וַיַּעַן חַגַּי וַיֹּאמֶר|1|and he answered/Chaggai/and he said|Hag.2.14
אֵין לִי חֵפֶץ בָּכֶם|2|not/to me/pleasure/in you|Mal.1.10
לֹא אֶרְצֶה מִיֶּדְכֶם|1|not/I will accept/from your hand|Mal.1.10
נִבְגַּד אִישׁ בְּאָחִיו|0|we do deal treacherously/each/with his brother|Mal.2.10
וְיֵשׁ בְּעֶדְרוֹ זָכָר|1|and there/among his flock/a male|Mal.1.14
וָאֶתְּנֵם לוֹ מוֹרָא|2|and I gave them/to him/fear|Mal.2.5
וִיהִי טֶרֶף בְּבֵיתִי|1|so it may be/food/in my house|Mal.3.10
הִכֵּיתִי אֶתְכֶם בַּשִּׁדָּפוֹן וּבַיֵּרָקוֹן וּבַבָּרָד|2|I struck/you/with blight/and with mildew/and with hail|Hag.2.17
לַחְשֹׂף חֲמִשִּׁים פּוּרָה|2|to draw/fifty/a winepress|Hag.2.16
כַּאֲשֶׁר יַחְמֹל אִישׁ|1|just as/he has compassion/everyone|Mal.3.17
וָאָשִׂים אֶת הָרָיו שְׁמָמָה|3|and I have made/·/his mountains/a waste|Mal.1.3
וַהֲרִיקֹתִי לָכֶם בְּרָכָה|0|and I will pour out/for you/blessing|Mal.3.10
וְהִרְעַשְׁתִּי אֶת כָּל הַגּוֹיִם|0|and I will shake/·/all/the nations|Hag.2.7
וַאֲמַרְתֶּם הִנֵּה מַתְּלָאָה וְהִפַּחְתֶּם אוֹתוֹ|3|and you say/there/what weariness/and you sniff at/it|Mal.1.13
אֲשֶׁר אַתָּה בָּגַדְתָּה בָּהּ|2|whom/you/you have dealt treacherously/with her|Mal.2.14
וְלֹא תְשַׁכֵּל לָכֶם הַגֶּפֶן בַּשָּׂדֶה|1|and not/it will prove barren/of you/the vine/in the field|Mal.3.11
וְקָרְאוּ לָהֶם גְּבוּל רִשְׁעָה|3|and they will call/them/a territory of/wickedness|Mal.1.4
בַּמְּאֵרָה אַתֶּם נֵאָרִים|0|with curse/you/cursed|Mal.3.9
וְלֹא תָאִירוּ מִזְבְּחִי|1|and not/you will set light to/my altar|Mal.1.10
וְשִׁלַּחְתִּי בָכֶם אֶת הַמְּאֵרָה|3|and I will send/on you/·/the curse|Mal.2.2`,
`עַל יְמִין הַמְּנוֹרָה|2|at/the right of/the lampstand|Zec.4.11
שִׁבְעָה וְשִׁבְעָה מוּצָקוֹת|2|seven/and seven/pipes|Zec.4.2
מַה שְּׁנֵי הַזֵּיתִים הָאֵלֶה|2|what/two/the olive trees/these|Zec.4.11
מִזֶּה כָּמוֹהָ נִקָּה|2|from this/according to it/he will be purged|Zec.5.3
וּבָאָה אֶל בֵּית הַגַּנָּב|3|and it will go/into/the house of/the thief|Zec.5.4
זֹאת הָאֵיפָה הַיּוֹצֵאת|1|this/the ephah/which is going forth|Zec.5.6
וַיֹּאמֶר זֹאת הָרִשְׁעָה|2|and he said/this/wickedness|Zec.5.8
אֶחָד מִימִין הַגֻּלָּה|2|one/from the right of/the bowl|Zec.4.3
וְהִנֵּה כִּכַּר עֹפֶרֶת|2|and there/a round cover of/lead|Zec.5.7
אֲשֶׁר יֵעוֹר מִשְּׁנָתוֹ|2|who/he is roused/from his sleep|Zec.4.1
קִנֵּאתִי לִירוּשָׁלִַם וּלְצִיּוֹן|0|I am jealous/for Yerushalayim/and for Tziyon|Zec.1.14
פְּרָזוֹת תֵּשֵׁב יְרוּשָׁלִַם|0|open regions/it will remain/Yerushalayim|Zec.2.8
וַתִּשֶּׂאנָה אֶת הָאֵיפָה|2|and they lifted up/·/the ephah|Zec.5.9
וְנָתַתִּי לְךָ מַהְלְכִים|2|and I will give/to you/goings|Zec.3.7
וְגַם אַתָּה תָּדִין אֶת בֵּיתִי|2|and also/you/you will govern/·/my house|Zec.3.7
שַׁבְתִּי לִירוּשָׁלִַם בְּרַחֲמִים|2|I have returned/to Yerushalayim/with compassion|Zec.1.16
אֶל תּוֹךְ הָאֵיפָה|2|into/the midst of/the ephah|Zec.5.8
וְאַלְמָנָה וְיָתוֹם גֵּר וְעָנִי|0|and widow/and fatherless/stranger/and poor|Zec.7.10
שְׁנֵי בְנֵי הַיִּצְהָר|2|two/sons of/the fresh oil|Zec.4.14
וַיְהִי קֶצֶף גָּדוֹל|1|and it was/wrath/great|Zec.7.12`,
`וְכֵן תִּהְיֶה מַגֵּפַת הַסּוּס|2|and thus/it will be/the plague of/the horse|Zec.14.15
אִם טוֹב בְּעֵינֵיכֶם הָבוּ שְׂכָרִי|3|if/it is good/in your view/give/my wage|Zec.11.12
כְּמִסְפֵּד עַל הַיָּחִיד|0|like mourning/on/only|Zec.12.10
וַיִּשְׁקְלוּ אֶת שְׂכָרִי|0|and they weighed out/·/my wage|Zec.11.12
וְגִבַּרְתִּי אֶת בֵּית יְהוּדָה|0|and I will make strong/·/the house of/Yehudah|Zec.10.6
וְיָצָא חֲצִי הָעִיר בַּגּוֹלָה|3|and it will go out/half of/the city/in exile|Zec.14.2
וְזֹאת תִּהְיֶה הַמַּגֵּפָה|2|and this/it will be/the plague|Zec.14.12
וַחֲלֹמוֹת הַשָּׁוא יְדַבֵּרוּ|1|and the dreams of/worthlessness/they speak|Zec.10.2
וָאֶקַּח לִי שְׁנֵי מַקְלוֹת|3|and I took/for myself/two/staffs|Zec.11.7
וְהַקּוֹסְמִים חָזוּ שֶׁקֶר|1|and the diviners/they see/falsehood|Zec.10.2
וְכִתְּתוּ אֶת הָאָרֶץ|0|and they will crush/·/the land|Zec.11.6
לְהָפֵר אֶת הָאַחֲוָה|2|to break/·/the brotherhood|Zec.11.14
יִהְיֶה עַל מְצִלּוֹת הַסּוּס|2|it will be/on/the bells of/the horse|Zec.14.20
רוּחַ חֵן וְתַחֲנוּנִים|2|a spirit of/favor/and supplications|Zec.12.10
וָאֶגְדַּע אֶת מַקְלִי הַשֵּׁנִי|0|and I cut up/·/my staff/second|Zec.11.14
וְהָיָה כָּל סִיר בִּירוּשָׁלִַם וּבִיהוּדָה|2|and it will be/every/pot/in Yerushalayim/and in Yehudah|Zec.14.21
וָאֶרְעֶה אֶת צֹאן הַהֲרֵגָה|3|and I shepherded/·/the flock of/slaughter|Zec.11.7
וַתִּבֶן צֹר מָצוֹר|2|and it built/Tzor/a fortification|Zec.9.3
וְכָבְשׁוּ אַבְנֵי קֶלַע|2|and they will subdue/the stones of/a sling|Zec.9.15
אַכֶּה כָל סוּס בַּתִּמָּהוֹן|3|I will strike/every/horse/with bewilderment|Zec.12.4`
];
