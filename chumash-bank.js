// The Chumash word bank: 8,000 different words, by parasha, in the order of chumashParts in tanach.js.
// Each word is Hebrew|meaning|sefer.perek.pasuk|kind (a: a verb, n: a noun, p: a name, o: anything else). A word is written as it
// looks on its own, and is listed in only one place, though it may come up in many.
// Each phrase is the words|which one is left out|the meaning of each word|sefer.perek.pasuk.
// Text, grammar and word meanings: Translators Amalgamated Hebrew OT, STEPBible.org, based on work at Tyndale House, Cambridge
// (https://STEPBible.github.io/STEPBible-Data), CC BY 4.0. Changes: the word meanings were joined into natural English, names were put
// into Hebrew, and words were chosen for students. The meanings are short study glosses and should be checked by a teacher.
const chumashBank = [
`הוּא|he|Gen.3.15|o
מֵאוֹת|hundred|Gen.5.5|o
הֵם|they|Gen.3.7|o
וְכֹל|and all|Gen.2.19|n
בָּנִים|sons|Gen.5.4|n
אָחִיךָ|your brother|Gen.4.9|n
פָּנָיו|his face|Gen.4.5|n
אָדָם|humankind|Gen.1.26|n
וַחֲמֵשׁ|and five|Gen.5.30|o
וַיְבָרֶךְ|and he blessed|Gen.1.22|a
אִמּוֹ|his mother|Gen.2.24|n
עֵשֶׂב|the vegetation of|Gen.2.5|n
לְמִינֵהוּ|to its kind|Gen.1.12|n
וּמְאַת|and one hundred|Gen.5.3|o
פְּרִי|the fruit of|Gen.1.29|n
קַיִן|Kayin|Gen.4.1|p
לָקַח|he took|Gen.5.24|a
יְהִי|let it be|Gen.1.3|a
שֵׁמוֹת|names|Gen.2.20|n
וַתִּקַּח|and she took|Gen.3.6|a
לְעֹלָם|for ever|Gen.3.22|n
מִקֵּץ|from the end of|Gen.4.3|n
חֲנוֹךְ|Chanoch|Gen.4.17|p
נֵלְכָה|let us go|Gen.4.8|a
הַכְּרֻבִים|the cherubim|Gen.3.24|n
נָשִׁים|wives|Gen.4.19|n
הַגָּן|the garden|Gen.2.9|n
לְאָכְלָה|to food|Gen.1.29|n
הַלָּיְלָה|the night|Gen.1.14|n
הֶבֶל|Hevel|Gen.4.2|p
וּשְׁלֹשׁ|and three|Gen.5.23|o
הַפַּעַם|this time|Gen.2.23|n
תֵּשַׁע|nine|Gen.5.27|o
וּתְשַׁע|and nine|Gen.5.8|o
וְשִׁבְעָה|and seven|Gen.4.24|o
עֵינֵי|the eyes of|Gen.3.7|n
עֵדֶן|Eden|Gen.2.15|p
שְׁמֹנֶה|eight|Gen.5.4|o
וּמִשָּׁם|and from there|Gen.2.10|o
מִנְחָתוֹ|his offering|Gen.4.4|n
מְלַאכְתּוֹ|his work|Gen.2.2|n
קָיִן|Kayin|Gen.4.6|p
הָרֹמֶשֶׂת|which creeps|Gen.1.21|o
לָרָקִיעַ|the firmament|Gen.1.7|n
בִּרְקִיעַ|in the firmament of|Gen.1.14|n
הָאוֹר|the light|Gen.1.4|n
לְמַאֲכָל|for food|Gen.2.9|n
דֶּשֶׁא|vegetation|Gen.1.11|n
בִּהְיוֹתָם|when they were|Gen.4.8|o
עֲשׂוֹת|made|Gen.2.4|o
כְּאַחַד|like one|Gen.3.22|o
וָאֹכֵל|and I ate|Gen.3.12|a
וַיִּתְהַלֵּךְ|and he walked about|Gen.5.22|a
תְּמֻתוּן|you should die|Gen.3.3|a
צִוִּיתִיךָ|I commanded you|Gen.3.11|a
לָלֶדֶת|to give birth to|Gen.4.2|o
דְּמֵי|the blood of|Gen.4.10|n
אֲדָמָה|ground|Gen.4.2|n
וְאֶבֶן|and the stone of|Gen.2.12|n
תֹּסֵף|will repeat|Gen.4.12|a
תִּגְּעוּ|you will touch|Gen.3.3|a
בְּאַפָּיו|in his nostrils|Gen.2.7|n
אַפֶּיךָ|your face|Gen.3.19|n
הָרַגְתִּי|I have killed|Gen.4.23|a
תֵּיטִיב|you will do well|Gen.4.7|a
וּבְעוֹף|and over the bird of|Gen.1.26|n
חָרָה|does it burn|Gen.4.6|a
וְיֶלֶד|and a young man|Gen.4.23|n
קָנִיתִי|I have acquired|Gen.4.1|a
עֶצֶם|bone|Gen.2.23|n
מַזְרִיעַ|bears seed|Gen.1.11|o
זֹרֵעַ|bears seed|Gen.1.29|o
וַיַּבְדֵּל|and he separated|Gen.1.4|a
וַיִּסְגֹּר|and he closed up|Gen.2.21|a
שָׁת|he has appointed|Gen.4.25|a
כְּנֶגְדּוֹ|like before him|Gen.2.18|o
לְקַיִן|to Kayin|Gen.4.5|p
בַּגָּן|in the garden|Gen.3.8|n
וַיִּבְרָא|and he created|Gen.1.21|a
וַיִּנָּחֶם|and he regretted|Gen.6.6|a
אֶמְחֶה|I will wipe|Gen.6.7|a
הַדַּעַת|the knowledge|Gen.2.9|n
בִּדְגַת|over the fish of|Gen.1.26|n
הִמְטִיר|he had caused rain|Gen.2.5|a
עֵזֶר|a helper|Gen.2.18|n
וְתִשְׁעִים|and ninety|Gen.5.17|o
וַיִּישָׁן|and he fell asleep|Gen.2.21|a
נָע|a wanderer|Gen.4.12|o
פָּצְתָה|has opened|Gen.4.11|a
לְמֶמְשֶׁלֶת|for the dominion of|Gen.1.16|n
קִדְמַת|the east of|Gen.2.14|n
תַּאֲוָה|a delight|Gen.3.6|n
חַוָּה|Chavah|Gen.3.20|p
שִׁבְעָתַיִם|sevenfold|Gen.4.15|o
וְאֵלֶיךָ|and to you|Gen.4.7|o
אֶעֱשֶׂהּ|I will make|Gen.2.18|a
עָשִׂית|have you done|Gen.3.13|a
עֲשִׂיתִם|I have made them|Gen.6.7|a
וּלְיָמִים|and days|Gen.1.14|n
יָמָיו|his days|Gen.6.3|n
נָתְנָה|she gave|Gen.3.12|a
וּמִפָּנֶיךָ|and from before you|Gen.4.14|n
מֵאִישׁ|from a man|Gen.2.23|n
לְאִישָׁהּ|to her husband|Gen.3.6|n
אִישֵׁךְ|your husband|Gen.3.16|n
וְתֵרָאֶה|and let it appear|Gen.1.9|o
לֻקֳחָה|she was taken|Gen.2.23|a
לֻקָּחְתָּ|you were taken|Gen.3.19|a
לֻקַּח|he was taken|Gen.3.23|a
וְשָׁנִים|and years|Gen.1.14|n
וַתּוֹצֵא|and brought forth|Gen.1.12|a
תּוֹצֵא|let it produce|Gen.1.24|a
אֲכָלְךָ|eating you|Gen.2.17|o
נֹאכֵל|we will eat|Gen.3.2|a
אֲכָלְכֶם|eat you|Gen.3.5|o
אֲכָל|to eat|Gen.3.11|o
אָכָלְתָּ|have you eaten|Gen.3.11|a
תֹּאכֲלֶנָּה|you will eat it|Gen.3.17|a
מִתְהַלֵּךְ|walking about|Gen.3.8|o
בְּאִשְׁתּוֹ|to his wife|Gen.2.24|n
לָאִשָּׁה|to the woman|Gen.3.13|n
וּלְאִשְׁתּוֹ|and for his wife|Gen.3.21|n
לְנָשָׁיו|to his wives|Gen.4.23|n
כְּשֵׁם|according to the name of|Gen.4.17|n
שְׁמַעַן|listen to|Gen.4.23|a
לָעֵינַיִם|to the eyes|Gen.3.6|n
לָמָיִם|to waters|Gen.1.6|n
תֵּלְדִי|you will bear|Gen.3.16|a
וַיְשַׁלְּחֵהוּ|and he sent him out|Gen.3.23|a
שׁוּבְךָ|return you|Gen.3.19|o
לְזֹאת|to this|Gen.2.23|o
בְּשַׁגַּם|in that also|Gen.6.3|o
וַיֵּדְעוּ|and they knew|Gen.3.7|a
מִנְּשֹׂא|for bearing|Gen.4.13|o
בֵּינְךָ|between you|Gen.3.15|o
וּלְמוֹעֲדִים|and appointed times|Gen.1.14|n
וּלְשָׁמְרָהּ|and to keep it|Gen.2.15|o
וּזֲהַב|and the gold of|Gen.2.12|n
מִבְּשָׂרִי|from my flesh|Gen.2.23|n
לְבָשָׂר|flesh|Gen.2.24|n
תַּחְתֶּנָּה|in place of it|Gen.2.21|n
וְחַיְתוֹ|and the animal of|Gen.1.24|n
וְאֵינֶנּוּ|and he not|Gen.5.24|n
לְעָבְדָהּ|to till it|Gen.2.15|o
עֹבֵד|a tiller of|Gen.4.2|o
זַרְעָהּ|her offspring|Gen.3.15|n
וּמֵעֵץ|and from the tree of|Gen.2.17|n
מֵעֵץ|from the tree of|Gen.3.22|n
וְאָדָם|and a human|Gen.2.5|n
וְהָאָדָם|and the man|Gen.4.1|n
קֹלְךָ|your sound|Gen.3.10|n
קוֹלִי|my voice|Gen.4.23|n
שָׁמָיִם|heaven|Gen.1.8|n
וְשָׁמָיִם|and heaven|Gen.2.4|n
לְאַרְבָּעָה|four|Gen.2.10|o
רָעַת|the evil of|Gen.6.5|n
צְבָאָם|their host|Gen.2.1|n
וָאִירָא|and I was afraid|Gen.3.10|a
טֹבֹת|good|Gen.6.2|o
לַפֶּתַח|to the door|Gen.4.7|n
מִבְּכֹרוֹת|some of the firstborn of|Gen.4.4|n
מֵעוֹלָם|from long ago|Gen.6.4|n
יִרֶב|let it multiply|Gen.1.22|a
וּמֵחֶלְבֵהֶן|and some of their fat|Gen.4.4|n
מִמַּעֲשֵׂנוּ|from our work|Gen.5.29|n
וּבַלַּיְלָה|and over the night|Gen.1.18|n
וַתֹּסֶף|and she repeated|Gen.4.2|a
נָפְלוּ|have they fallen|Gen.4.6|a
וַיְכֻלּוּ|and they were completed|Gen.2.1|a`,
`וְאֵת|and|Gen.8.1|o
וְהִנֵּה|and there|Gen.6.12|o
אַחַת|one|Gen.11.6|o
הָאֲדָמָה|the ground|Gen.6.20|n
לְמִשְׁפְּחֹתָם|to their clans|Gen.10.5|n
וַיּוֹלֶד|and he fathered|Gen.6.10|a
בְּנוֹ|his son|Gen.11.31|n
אַרְבָּעִים|forty|Gen.7.4|o
עַם|a people|Gen.11.6|n
נֹחַ|Noach|Gen.6.9|p
וַאֲשֶׁר|and which|Gen.7.23|o
אַרְבַּע|four|Gen.11.16|o
הַתֵּבָה|the ark|Gen.6.14|n
הוֹלִידוֹ|he fathered|Gen.11.11|o
חַיָּה|living|Gen.9.12|o
וְעֶשְׂרִים|and twenty|Gen.8.14|o
אַמָּה|cubit|Gen.6.15|n
מִזְבֵּחַ|an altar|Gen.8.20|n
לִרְאוֹת|to see|Gen.8.8|o
אֹרֶךְ|the length of|Gen.6.15|n
וּבָנֶיךָ|and your sons|Gen.6.18|n
יָבֹאוּ|they will come|Gen.6.20|a
לְמִינָהּ|to its kind|Gen.6.20|n
בְּעֶצֶם|on the substance of|Gen.7.13|n
בָּנֶיךָ|your sons|Gen.6.18|n
יָצְאוּ|they went out|Gen.8.19|a
יִשְׁמְעוּ|they will hear|Gen.11.7|a
עוֹף|the bird of|Gen.7.23|n
לְפָנַי|before me|Gen.6.13|n
וַיְשַׁלַּח|and he sent out|Gen.8.7|a
הַמַּבּוּל|the flood|Gen.6.17|n
בַּמִּזְבֵּחַ|on the altar|Gen.8.20|n
וּנְקֵבָה|and female|Gen.6.19|o
צַדִּיק|righteous|Gen.6.9|o
בֶּעָנָן|in the cloud|Gen.9.13|n
וַעֲמֹרָה|and Amorah|Gen.10.19|p
תָּבִיא|you will bring|Gen.6.19|a
וַיֹּסֶף|and he repeated|Gen.8.10|a
עָנָן|cloud|Gen.9.14|n
וּרְבוּ|and multiply|Gen.9.1|a
הֵחֵל|he began|Gen.10.8|a
רֶמֶשׂ|creeping thing|Gen.7.23|n
חָם|Cham|Gen.6.10|p
וַהֲקִמֹתִי|and I will establish|Gen.6.18|a
וּנְשֵׁי|and the wives of|Gen.6.18|n
וְהַמַּיִם|and the waters|Gen.7.19|n
וַיִּרְבּוּ|and they increased|Gen.7.17|a
בַּבְּהֵמָה|among the livestock|Gen.9.10|n
לְעֵת|to the time of|Gen.8.11|n
פְּרוּ|be fruitful|Gen.9.1|a
הָרֶמֶשׂ|creeping thing|Gen.7.14|n
תְּהוֹם|deep|Gen.7.11|n
אַחֲרֵיכֶם|after you|Gen.9.9|o
הַטְּהוֹרָה|clean|Gen.7.2|o
בָּעוֹף|among the bird|Gen.7.21|n
לְשַׁחֵת|to destroy|Gen.6.17|o
אֶדְרֹשׁ|I will seek|Gen.9.5|a
וְחָם|and Cham|Gen.7.13|p
גָּבְרוּ|they increased|Gen.7.19|a
הַיְקוּם|the existence|Gen.7.4|n
וְרֹאשׁוֹ|and its top|Gen.11.4|n
וּמִלְאוּ|and fill|Gen.9.1|a
סְדֹמָה|to Sedom|Gen.10.19|p
כּוּשׁ|Cush|Gen.10.6|p
כָּנָף|wing|Gen.7.14|n
וּמִכָּל|and of every|Gen.6.19|n
בְּאַרְצֹתָם|in their lands|Gen.10.20|n
מֵתוּ|they died|Gen.7.22|a
וּמֵאֵלֶּה|and from these|Gen.9.19|o
לְנַפְשֹׁתֵיכֶם|of lives you|Gen.9.5|n
הֲקִמֹתִי|I have established|Gen.9.17|a
וַיַּעֲבֵר|and he made to pass|Gen.8.1|a
מָצְאָה|found|Gen.8.9|a
דַּרְכּוֹ|its way|Gen.6.12|n
לְהַחֲיוֹת|to preserve alive|Gen.6.20|o
עֹד|again|Gen.8.22|o
בְּגוֹיֵהֶם|in their nations|Gen.10.5|n
נֵרְדָה|let us go down|Gen.11.7|o
לְכַף|for the sole of|Gen.8.9|n
וַתִּמָּלֵא|and was filled|Gen.6.11|a
וַיְכֻסּוּ|and they were covered|Gen.7.19|a
וְאַךְ|and nevertheless|Gen.9.5|o
לְנֹחַ|to Noach|Gen.6.13|p
נִבְנֶה|let us build|Gen.11.4|a
תֵּבַת|an ark of|Gen.6.14|n
בַּתֵּבָה|in the ark|Gen.7.23|n
וּלְשֵׁם|and to Shem|Gen.10.21|p
וַיָּפֶץ|and he scattered|Gen.11.8|a
וָיָפֶת|and Yefet|Gen.9.18|p
יֶפֶת|Yefet|Gen.10.2|p
נִפְרְדוּ|they separated|Gen.10.5|a
וַיִּגְבְּרוּ|and they increased|Gen.7.18|a
הַקֶּשֶׁת|the bow|Gen.9.14|n
לִלְשֹׁנֹתָם|to their languages|Gen.10.20|n
גִּבֹּר|a mighty|Gen.10.8|n
מַעְיְנֹת|the springs of|Gen.7.11|n
הַגֶּשֶׁם|the rain|Gen.7.12|n
וַאֲרֻבֹּת|and the floodgates of|Gen.7.11|n
חָרְבוּ|they were dried up|Gen.8.13|a
נִינְוֵה|Nineveh|Gen.10.11|p
לְכֻלָּם|to all of them|Gen.11.6|n
בְּכֹרוֹ|his firstborn|Gen.10.15|n
וְנֹחַ|and Noach|Gen.7.6|p
לְתוֹלְדֹתָם|to their descendants|Gen.10.32|n
רוֹמֵשׂ|creeping|Gen.8.19|o
וַיַּחְדְּלוּ|and they ceased|Gen.11.8|a
יָפֶת|Yefet|Gen.6.10|p
בְּצֶלֶם|in the image of|Gen.9.6|n
אַשּׁוּר|Ashur|Gen.10.11|p
וַיָּרַח|and he smelled|Gen.8.21|a
נִשְׁמַת|the breath of|Gen.7.22|n
יֵצֶר|the inclination of|Gen.8.21|n
תַּעֲשֶׂהָ|you will make it|Gen.6.16|a
וְנַעֲשֶׂה|and we may make|Gen.11.4|o
בְּיָמָיו|in his days|Gen.10.25|n
נִתָּנוּ|they are given|Gen.9.2|a
וַתָּבֹא|and it came|Gen.8.11|a
וַאֲבִי|and the father of|Gen.11.29|n
נִרְאוּ|they were seen|Gen.8.5|a
וְנִרְאֲתָה|and it will be seen|Gen.9.14|a
וּרְאִיתִיהָ|and I will see it|Gen.9.16|a
וַיִּקָּחֶהָ|and he took it|Gen.8.9|a
הַיְצֵא|bring out|Gen.8.17|a
הִתְהַלֶּךְ|he walked about|Gen.6.9|a
וְאֵשֶׁת|and the wife of|Gen.7.13|n
וּדְבָרִים|and words|Gen.11.1|n
וּמֵי|and the waters of|Gen.7.10|n
מִמֵּי|from the waters of|Gen.9.11|n
וַיִּוָּלְדוּ|and they were born|Gen.10.1|a
לְמִשְׁפְּחֹתֵיהֶם|to their families|Gen.8.19|n
מִשְׁפְּחוֹת|the clans of|Gen.10.18|n
וַתָּשָׁב|and it returned|Gen.8.9|a
דִּמְכֶם|your blood of|Gen.9.5|n
הָרֵי|the mountains of|Gen.8.4|n
מֵקִים|about to establish|Gen.9.9|o
הָחַי|living|Gen.6.19|o
לְחַיֵּי|of the life of|Gen.7.11|n
וּבַחַיָּה|and among the animal|Gen.7.21|n
בְּפִיהָ|in its mouth|Gen.8.11|n
לְחַיּוֹת|to preserve alive|Gen.7.3|o
לְגוֹיֵהֶם|to their nations|Gen.10.31|n
לְאָבֶן|to stone|Gen.11.3|n
וְכָפַרְתָּ|and you will cover|Gen.6.14|a
וְרָבוּ|and they will multiply|Gen.8.17|a
וּכְנָעַן|and Kenaan|Gen.10.6|p
וּכְנַעַן|and Kenaan|Gen.10.15|p
שְׁנִיִּם|second|Gen.6.16|o
בְּדֹרֹתָיו|in his generations|Gen.6.9|n
בַּדּוֹר|in the generation|Gen.7.1|n
לְדֹרֹת|for the generations of|Gen.9.12|n
רַגְלָהּ|its foot|Gen.8.9|n
יָסְפָה|it repeated|Gen.8.12|a
מָלְאָה|is full|Gen.6.13|a
וַתָּרָם|and it rose|Gen.7.17|a
תְּכַלֶנָּה|you will finish it|Gen.6.16|a
וְהִנְנִי|and here I am|Gen.6.13|o`,
`אֶל|to|Gen.12.1|o
אַחֲרֵי|after|Gen.13.14|o
וּבֵין|and between|Gen.13.3|o
הַמָּקוֹם|the place|Gen.13.3|n
שָׁנִים|years|Gen.12.4|n
אַבְרָם|Avram|Gen.12.1|p
הָאֲנָשִׁים|the men|Gen.14.24|n
וַתֹּאמֶר|and she said|Gen.16.2|a
אָבִיךָ|your father|Gen.12.1|n
לוֹט|Lot|Gen.12.4|p
עָשִׂיתָ|have you done|Gen.12.18|a
אַרְבָּעָה|four|Gen.14.9|o
אַרְצָה|to the land of|Gen.12.5|n
וַיִּקְחוּ|and they took|Gen.14.11|a
וַיִּרְאוּ|and they saw|Gen.12.14|a
אַחֲרֶיךָ|after you|Gen.17.7|o
בָּרוּךְ|blessed|Gen.14.19|o
מֵאָה|one hundred|Gen.17.17|o
שָׂרַי|Sarai|Gen.12.5|p
וַיֵּרָא|and he appeared|Gen.12.7|a
אֵלֶיהָ|to her|Gen.16.13|o
מִלְחָמָה|war|Gen.14.2|n
וַיִּפֹּל|and he fell|Gen.17.3|a
אִישָׁהּ|her husband|Gen.16.3|n
אַחֲרָיו|after him|Gen.17.19|o
הַכִּכָּר|the valley|Gen.13.12|n
וּבֵינֶךָ|and between you|Gen.17.2|o
יוּכַל|he will be able|Gen.13.16|a
אֲחֹתִי|my sister|Gen.12.13|n
הוֹצִיא|he brought out|Gen.14.18|a
תִּשְׁמְרוּ|you will keep|Gen.17.10|a
כַּסְפּוֹ|his silver|Gen.17.23|n
וְהָיִיתִי|and I will become|Gen.17.8|a
וּבֵינֵיכֶם|and between you|Gen.17.10|o
וַחֲמֹרִים|and donkeys|Gen.12.16|n
מֵעַמֶּיהָ|from its kinspeople|Gen.17.14|n
הוֹלֵךְ|going|Gen.15.2|o
מַלְכֵי|the kings of|Gen.17.16|n
צָפֹנָה|north -ward|Gen.13.14|n
וּמֶלֶךְ|and the king of|Gen.14.2|n
בֹּאֲכָה|going you|Gen.13.10|o
שְׁמֹנַת|eight|Gen.17.12|o
נֵכָר|foreignness|Gen.17.12|n
בֵּיתִי|my household|Gen.15.2|n
לְאַבְרָם|to Avram|Gen.14.13|p
בִּמְאֹד|with muchness|Gen.17.2|o
וְלוֹט|and Lot|Gen.13.1|p
תִּשְׁעִים|ninety|Gen.17.1|o
בַּתְּחִלָּה|at the beginning|Gen.13.3|n
הַשָּׁמַיְמָה|to the heavens|Gen.15.5|n
בָּיִת|household|Gen.17.12|n
יָשַׁב|he dwelt|Gen.13.12|a
וַיַּכּוּ|and they defeated|Gen.14.5|a
לִבְרִית|to a covenant of|Gen.17.7|n
וְאַבְרָם|and Avram|Gen.12.4|p
כִּכַּר|the valley of|Gen.13.10|n
וּמִקְנַת|and a purchase of|Gen.17.12|n
יְלִיד|one born of|Gen.17.12|n
עֵמֶק|the valley of|Gen.14.3|n
וַתִּתֵּן|and she gave|Gen.16.3|a
יָדֶיהָ|her hands|Gen.16.9|n
וַיֵּלֵכוּ|and they went|Gen.14.11|a
תֵּלֵד|she will bear|Gen.17.21|a
בְּעָרֵי|in the cities of|Gen.13.12|n
וְאַנְשֵׁי|and the people of|Gen.13.13|n
שִׁפְחָה|a maidservant|Gen.16.1|n
שִׁפְחָתִי|my maidservant|Gen.16.2|n
וְעִנּוּ|and they will afflict|Gen.15.13|a
שָׂרָי|Sarai|Gen.16.2|p
וְיִשְׁמָעֵאל|and Yishmael|Gen.17.25|p
בְּאֵלֹנֵי|at the great trees of|Gen.13.18|n
כֻּלָּהּ|all of it|Gen.13.10|n
וּשְׁמָהּ|and her name|Gen.16.1|n
וּשְׁפָחֹת|and female servants|Gen.12.16|n
אֲנָחְנוּ|we|Gen.13.8|o
נְהַר|the river of|Gen.15.18|n
הַכּוֹכָבִים|the stars|Gen.15.5|n
אֵי|where?|Gen.16.8|o
בַּכֹּל|on everyone|Gen.16.12|n
וָאָרֶץ|and earth|Gen.14.19|n
הַנִּרְאֶה|who had appeared|Gen.12.7|o
יִקְחוּ|let them take|Gen.14.24|a
הִתְהַלֵּךְ|walk about|Gen.13.17|a
אָתְּ|you|Gen.12.11|o
בְּעֵינֶיהָ|in her view|Gen.16.4|n
וְקָרָאת|and you will call|Gen.16.11|a
תִּקְרָא|you will call|Gen.17.15|a
וְקָרָאתָ|and you will call|Gen.17.19|a
אָקִים|I will establish|Gen.17.21|a
מִזַּרְעֲךָ|one of your offspring|Gen.17.12|n
יוֹרֵשׁ|inheriting|Gen.15.3|o
לְגוֹיִם|into nations|Gen.17.6|n
בֶּאֱרֹת|pits|Gen.14.10|n
קֹנֵה|creator of|Gen.14.19|o
מִשְּׂמֹאל|from north|Gen.14.15|n
וְחֵלֶק|and the share of|Gen.14.24|n
מַשְׁקֶה|well-watered|Gen.13.10|n
שְׂכָרְךָ|your reward|Gen.15.1|n
הִפָּרֶד|separate|Gen.13.9|a
נִשְׁבָּה|he had been taken captive|Gen.14.14|a
אֵימָה|dread|Gen.15.12|n
וַיֶּאֱהַל|and he moved tent|Gen.13.12|a
מָגֵן|a shield|Gen.15.1|n
הֲמוֹן|a multitude of|Gen.17.4|n
אֲבָל|but|Gen.17.19|o
אִמְרִי|say|Gen.12.13|a
בֵּיתְךָ|your household|Gen.17.13|n
וּמִבֵּית|and from the household of|Gen.12.1|n
וָלֵךְ|and go|Gen.12.19|a
שֶׁם|the name of|Gen.16.15|n
מִלֶּדֶת|from bearing children|Gen.16.2|o
וְנִבְרְכוּ|and they will be blessed|Gen.12.3|a
זַרְעֵךְ|your offspring|Gen.16.10|n
נְשִׂיאִם|princes|Gen.17.20|n
לָגוּר|to sojourn|Gen.12.10|o
וָקֵדְמָה|and east -ward|Gen.13.14|n
וָנֶגְבָּה|and south -ward|Gen.13.14|n
כַּעֲפַר|like the dust of|Gen.13.16|n
רְכֻשׁוֹ|his possession|Gen.14.12|n
וַיַּעְתֵּק|and he moved on|Gen.12.8|a
וְאֹתָךְ|and you|Gen.12.12|o
וְאֶעֶשְׂךָ|so I may make you|Gen.12.2|o
עֲשִׂי|do|Gen.16.6|a
תֶּן|give|Gen.14.21|a
וּנְתַתִּיו|and I will make him|Gen.17.20|a
מִפָּנֶיהָ|from her before|Gen.16.6|n
בָּאת|have you come|Gen.16.8|a
הַדֹּבֵר|who spoke|Gen.16.13|o
לְאַב|a father of|Gen.17.4|n
אַב|a father of|Gen.17.5|n
אַרְאֶךָּ|I will show you|Gen.12.1|a
וַתֻּקַּח|and she was taken|Gen.12.15|a
אֶקַּח|I will take|Gen.14.23|a
קְחָה|bring|Gen.15.9|a
בְּיָדֵךְ|in your hand|Gen.16.6|n
מִמֵּנָּה|from her|Gen.16.2|o
תֵּלֵכִי|are you going|Gen.16.8|a
וַאֲחִי|and the brother of|Gen.14.13|n
שְׁמַעְתִּיךָ|I have heard you|Gen.17.20|a
בְּעֵינָיִךְ|in your view|Gen.16.6|n
הָעַיִן|the spring|Gen.16.7|n
אָהְָלוֹ|his tent|Gen.12.8|n
וְאֹהָלִים|and tents|Gen.13.5|n
הִנָּךְ|here you|Gen.16.11|o
יֹלֶדֶת|about to bear|Gen.17.19|o
יוֹלִיד|he will father|Gen.17.20|a
שׁוּבוֹ|he returned|Gen.14.17|o
יָשׁוּבוּ|they will return|Gen.15.16|a
שׁוּבִי|return|Gen.16.9|a
וּבֵינֶיךָ|and between you|Gen.13.8|o
בְּהַרְרָם|in their hill country of|Gen.14.6|n
הֶרָה|to hill country|Gen.14.10|n
כַּסְפֶּךָ|your silver|Gen.17.13|n
וּבַזָּהָב|and in gold|Gen.13.2|n
הַחֲמִשָּׁה|the five|Gen.14.9|o
וַאֲבָרֶכְךָ|and I will bless you|Gen.12.2|o
וַאֲבָרֲכָה|so let me bless|Gen.12.3|o
וּבֵרַכְתִּי|and I will bless|Gen.17.16|a
וּבֵרַכְתִּיהָ|and I will bless her|Gen.17.16|a
בֵּרַכְתִּי|I will bless|Gen.17.20|a
בַּמָּה|how?|Gen.15.8|o
וְלָהּ|and to her|Gen.16.1|o
וַיִּמְצָאָהּ|and he found her|Gen.16.7|a
יַעֲבֹדוּ|they will serve|Gen.15.14|a
בְּאַנְשֵׁי|among the men of|Gen.17.23|n
וְזַרְעֲךָ|and your offspring|Gen.17.9|n
לְזַרְעוֹ|for his offspring|Gen.17.19|n
וְהַמְּלָכִים|and the kings|Gen.14.5|n
מְלָכִים|kings|Gen.14.9|n
יִירָשְׁךָ|he will inherit you|Gen.15.4|a
יִירָשֶׁךָ|he will inherit you|Gen.15.4|a
אִירָשֶׁנָּה|I will take possession of it|Gen.15.8|a
וַיַּכֵּם|and he attacked them|Gen.14.15|a
מֵהַכּוֹת|from defeating|Gen.14.17|o
יְחַיּוּ|they will let live|Gen.12.12|a
וְחָיְתָה|and it will live|Gen.12.13|a
מִיָּם|from west|Gen.12.8|n
וָיָמָּה|and west -ward|Gen.13.14|n
נְגָעִים|plagues|Gen.12.17|n
וְאַרְבֶּה|so I may increase|Gen.17.2|o
וְדוֹר|and generation|Gen.15.16|n
וּלְאַבְרָם|and to Avram|Gen.12.16|p
נָפְלָה|it fell|Gen.15.12|a
נֹפֶלֶת|falling|Gen.15.12|o
וְעֵז|and a goat|Gen.15.9|n
וַיְנַגַּע|and he struck|Gen.12.17|a
הָאַחֶרֶת|following|Gen.17.21|o
בַּמִּקְנֶה|in livestock|Gen.13.2|n
הֲרִימֹתִי|I raise|Gen.14.22|a`,
`אִם|if|Gen.18.3|o
נָא|please|Gen.18.3|o
פֶּן|lest|Gen.19.15|o
הַדְּבָרִים|the words|Gen.20.8|n
הַיָּם|the sea|Gen.22.17|n
וַיִּשָּׂא|and he lifted up|Gen.18.2|a
הֶעָרִים|the cities|Gen.19.25|n
הַבַּיִת|the house|Gen.19.4|n
קָרָא|he called|Gen.21.31|a
אֲלֵיכֶם|to you|Gen.22.5|o
אַחַר|after|Gen.18.5|o
בָּעֵת|at the time|Gen.21.22|n
אוּלַי|perhaps|Gen.18.24|o
הָאַיִל|the ram|Gen.22.13|n
בַּעֲבוּר|for the sake of|Gen.18.29|n
לְבָבְךָ|your heart|Gen.20.6|n
אֲלֵיהֶם|to them|Gen.19.10|o
הַשֶּׁמֶשׁ|the sun|Gen.19.23|n
הַנַּעַר|the lad|Gen.21.12|n
מְעַט|a little of|Gen.18.4|n
אֲחִי|the brother of|Gen.22.23|n
שַׁעַר|the gate of|Gen.22.17|n
שְׁמַע|listen|Gen.21.12|a
יַחְדָּו|together|Gen.22.6|o
וּבָקָר|and cattle|Gen.20.14|n
עַבְדֵי|the servants of|Gen.21.25|n
שֵׁנִית|a second|Gen.22.15|o
אוֹתְךָ|you|Gen.20.6|o
בְּנָהּ|her son|Gen.21.10|n
וְאַבְרָהָם|and Avraham|Gen.18.11|p
יָדָם|their hand|Gen.19.10|n
דִּבַּרְתָּ|you have spoken|Gen.19.21|a
וַתֵּלֶךְ|and she went|Gen.21.14|a
לָעִיר|of the city|Gen.19.16|n
מִמַּעַל|from above|Gen.22.9|o
הִנֵּנִי|here I am|Gen.22.1|o
כַּדָּבָר|according to the manner|Gen.18.25|n
עָפָר|dust|Gen.18.27|n
יִרְאֶה|he will see|Gen.22.8|a
אֶמְצָא|I will find|Gen.18.26|a
רָשָׁע|wicked|Gen.18.23|n
וְהִיא|and it|Gen.19.20|o
בְּאָזְנֵיהֶם|in their ears|Gen.20.8|n
עֲמֹרָה|Amorah|Gen.19.24|p
הַחוּצָה|to the outside|Gen.19.17|n
עֵקֶב|consequence|Gen.22.18|n
יִמָּצְאוּן|they will be found|Gen.18.29|a
לְשָׂרָה|to Sarah|Gen.18.10|p
כָּעֵת|about the time|Gen.18.10|n
דִּבֵּר|he had spoken|Gen.21.1|a
וַתֵּשֶׁב|and she sat|Gen.21.16|a
אַפַּיִם|face|Gen.19.1|n
בַּחֲלוֹם|in a dream|Gen.20.3|n
נְעָרָיו|his servants|Gen.22.3|n
וְהַנַּעַר|and the lad|Gen.22.5|n
אִשְׁתֶּךָ|your wife|Gen.18.9|n
לָנוּס|to flee|Gen.19.20|o
צַדִּיקִם|righteous|Gen.18.24|o
עֵינַיִם|eyes|Gen.20.16|n
שְׁמֹנָה|eight|Gen.22.23|o
לַמּוֹעֵד|to the appointed time|Gen.18.14|n
וַיִּכְרְתוּ|and they made|Gen.21.27|a
הַמַּלְאָכִים|the angels|Gen.19.1|n
אַשְׁחִית|I will destroy|Gen.18.28|a
הָאָמָה|the slave woman|Gen.21.10|n
הִמָּלֵט|escape|Gen.19.17|a
הַבָּיְתָה|to the house|Gen.19.10|n
לְהָמִית|to put to death|Gen.18.25|o
יָלַדְתִּי|I have borne|Gen.21.7|a
אֹיְבָיו|its enemies|Gen.22.17|o
חָדַל|it had ceased|Gen.18.11|a
וַיַּחֲבֹשׁ|and he saddled|Gen.22.3|a
וַעֲבָדִים|and servants|Gen.20.14|n
צְדָקָה|righteousness|Gen.18.19|n
וַיִּתְפַּלֵּל|and he prayed|Gen.20.17|a
בַּאֲשֶׁר|at where|Gen.21.17|o
מֵעֲשֹׂת|from doing|Gen.18.25|o
הָבִיא|will bring|Gen.18.19|o
נָבוֹא|we will go|Gen.20.13|a
וַאֲדַבֵּרָה|and let me speak|Gen.18.30|o
רָאִיתָ|did you see|Gen.20.10|a
וּבְיַד|and on the hand of|Gen.19.16|n
וַיֹּאכֵלוּ|and they ate|Gen.18.8|a
כַּנָּשִׁים|like women|Gen.18.11|n
יְצַוֶּה|he may command|Gen.18.19|a
תִּשְׁלַח|you stretch out|Gen.22.12|a
וַיַּעֲלֵהוּ|and he offered it up|Gen.22.13|a
מֵאַחֲרָיו|from behind him|Gen.19.26|o
עַבְדְּכֶם|your servant|Gen.18.5|n
אָשׁוּב|I will return|Gen.18.10|a
וְנָשׁוּבָה|and we will return|Gen.22.5|o
אֲשִׂימֶנּוּ|I will make him|Gen.21.13|a
עֲבַרְתֶּם|you have passed by|Gen.18.5|a
מִפֶּתַח|from the opening of|Gen.18.2|n
הָאַרְבָּעִים|the forty|Gen.18.29|o
רַגְלֵיכֶם|your feet|Gen.18.4|n
בְּשַׁעַר|in the gate of|Gen.19.1|n
סוּרוּ|turn aside|Gen.19.2|a
וְרַחֲצוּ|and wash|Gen.18.4|a
תַּהֲרֹג|will you kill|Gen.20.4|a
בַּחֲלֹם|in a dream|Gen.20.6|n
וּלְשָׂרָה|and to Sarah|Gen.18.14|p
יֵרַע|it be displeasing|Gen.21.12|a
גָּרֵשׁ|drive out|Gen.21.10|a
וַיַּהֲפֹךְ|and he overthrew|Gen.19.25|a
בַּעַדְךָ|for you|Gen.20.7|o
וַיִּגְדָּל|and he grew up|Gen.21.20|a
הַצַּדִּיקִם|the righteous|Gen.18.24|o
מְצַחֵק|mocking|Gen.21.9|o
תִּסְפֶּה|will you sweep away|Gen.18.23|a
צַעֲקָתָם|their outcry|Gen.19.13|n
תִּסָּפֶה|you should be swept away|Gen.19.15|a
חֲתָנָיו|his sons-in-law|Gen.19.14|n
כְּבָשֹׂת|ewe-lambs|Gen.21.29|n
חָלִלָה|far be it|Gen.18.25|o
הוֹאַלְתִּי|I have undertaken|Gen.18.27|a
לִזְקֻנָיו|of his old age|Gen.21.2|n
חָשַׂכְתָּ|you have withheld|Gen.22.12|a
הַחֵמֶת|the skin|Gen.21.15|n
יְחִידְךָ|your only|Gen.22.2|o
אֹרַח|a way|Gen.18.11|n
כָּלָה|completion|Gen.18.21|n
מִצְעָר|a small place|Gen.19.20|n
בְּתָם|in the integrity of|Gen.20.5|n
הַמַּאֲכֶלֶת|the knife|Gen.22.6|n
עֵינֶיהָ|her eyes|Gen.21.19|n
בְּנֹתֶיךָ|your daughters|Gen.19.15|n
לִמְקֹמוֹ|to his place|Gen.18.33|n
וַתְּמַלֵּא|and she filled|Gen.21.19|a
לְבָבִי|my heart|Gen.20.5|n
בִּסְדֹם|in Sedom|Gen.18.26|p
וַיִּטַּע|and he planted|Gen.21.33|a
זָקַנְתִּי|I am old|Gen.18.13|a
וַיִּפְצַר|and he urged|Gen.19.3|a
וַעֲשִׂי|and make|Gen.18.6|a
יֵעָשׂוּ|they will be done|Gen.20.9|a
תַּעֲשִׂי|you will do|Gen.20.13|a
תַּעַשׂ|you do|Gen.22.12|a
בֹּאֲךָ|going you|Gen.19.22|o
יֻקַּח|let it be brought|Gen.18.4|a
וְאֶקְחָה|so let me bring|Gen.18.5|o
לֹקְחֵי|about to take|Gen.19.14|o
לָקַחְתָּ|you have taken|Gen.20.3|a
יָדֵךְ|your hand|Gen.21.18|n
וַיֹּצִאֻהוּ|and they brought him out|Gen.19.16|a
כְּהוֹצִיאָם|when they brought out|Gen.19.17|o
וְלֶךְ|and go|Gen.22.2|a
וָמַתִּי|and I will die|Gen.19.19|a
לְאָחִיךְ|to your brother|Gen.20.16|n
לַדָּבָר|to the matter|Gen.19.21|n
הַשֹּׁמֵעַ|who hears|Gen.21.6|o
הִנֶּה|here|Gen.19.2|o
אֵלֵד|will I bear a child|Gen.18.13|a
וַיֵּלֵדוּ|and they bore children|Gen.20.17|a
הַנּוֹלַד|who had been born|Gen.21.3|a
בְּהִוָּלֶד|when was born|Gen.21.5|o
וַיִּשְׁלְחוּ|and they stretched out|Gen.19.10|a
וַיְשַׁלְּחֵנוּ|and he has sent us|Gen.19.13|a
וַיְשַׁלְּחֶהָ|and he sent her away|Gen.21.14|a
וְהַעֲלֵהוּ|and offer him up|Gen.22.2|a
שֵׁב|dwell|Gen.20.15|a
שָׁב|he returned|Gen.18.33|a
מֵשִׁיב|returning|Gen.20.7|o
יְדַעְתִּיו|I have known him|Gen.18.19|a
אֵדָעָה|I will know|Gen.18.21|o
דַּע|know|Gen.20.7|a
וְנָשָׂאתִי|and I will forgive|Gen.18.26|a
שְׂאִי|lift up|Gen.21.18|a
מֵאַבְרָהָם|from Avraham|Gen.18.17|p
קוּמִי|arise|Gen.21.18|a
אֲבָרֶכְךָ|I will bless you|Gen.22.17|a
וּמֶה|and what?|Gen.20.9|o
תַּעֲבֹרוּ|you will pass on|Gen.18.5|a
הַנִּמְצָאֹת|who are found|Gen.19.15|o
לְדַרְכְּכֶם|to your way|Gen.19.2|n
וְהָעֵצִים|and the wood|Gen.22.7|n
לָעֵצִים|the wood|Gen.22.9|n
וָאֵשׁ|and fire|Gen.19.24|n
בְּקֹלָהּ|to her voice|Gen.21.12|n
קֹלָהּ|her voice|Gen.21.16|n
יִירַשׁ|he will inherit|Gen.21.10|a
הִכּוּ|they struck|Gen.19.11|a
בְּיִצְחָק|in Yitzchak|Gen.21.12|p
וּתְחִי|so it may live|Gen.19.20|a
וֶחְיֵה|and live|Gen.20.7|a
לְבַדְּהֶן|to alone them|Gen.21.28|n
לְבַדָּנָה|to alone them|Gen.21.29|n
אֵרֲדָה|I will go down|Gen.18.21|o
יָרֵאָה|she was afraid|Gen.18.15|a
וָטוֹב|and good|Gen.18.7|o
בַּטּוֹב|in the good|Gen.20.15|o
הַפָּתַח|the entrance|Gen.19.11|n
הָעֶשְׂרִים|the twenty|Gen.18.31|o
מֵחֲטוֹ|from sinning|Gen.20.6|o
אִשָּׁבֵעַ|I will swear|Gen.21.24|a
נִשְׁבְּעוּ|they swore an oath|Gen.21.31|a
לִבְּכֶם|your heart|Gen.18.5|n
רֹבֶה|a shooter|Gen.21.20|o
מַעֲשִׂים|deeds|Gen.20.9|n
אִמִּי|my mother|Gen.20.12|n
יִשְׁכָּבוּ|they lay down|Gen.19.4|a
וַיָּסֻרוּ|and they turned aside|Gen.19.3|a
זְקֵנִים|old|Gen.18.11|o
לִנְגֹּעַ|to touch|Gen.20.6|o
הָעֲשָׂרָה|the ten|Gen.18.32|n
לִשְׁחֹט|to slaughter|Gen.22.10|o
וַיִּכְלוּ|and they were finished|Gen.21.15|a
וְנִשְׁתַּחֲוֶה|so we may bow down|Gen.22.5|o`,
`לִפְנֵי|before|Gen.23.12|n
לְךָ|to you|Gen.23.11|o
לָבָן|Lavan|Gen.24.29|p
אֵלַי|to me|Gen.24.30|o
בַּת|the daughter of|Gen.24.23|n
וַיִּהְיוּ|and they were|Gen.23.1|a
וַיָּשֶׂם|and he put|Gen.24.9|a
שָׂרָה|Sarah|Gen.23.1|p
אֵשֶׁת|the wife of|Gen.24.15|n
וַיֵּשֶׁב|and he dwelt|Gen.25.11|a
בֵּינִי|between me|Gen.23.15|o
אִתָּךְ|with you|Gen.24.40|o
וַיַּעַן|and he answered|Gen.23.10|a
וָאֹמַר|and I said|Gen.24.39|a
וְהָיִיתָ|and you will be|Gen.24.41|a
בְּנִי|my son|Gen.24.6|n
וַיִּשְׁתַּחוּ|and he bowed down|Gen.23.7|a
יָלַד|he fathered|Gen.25.3|a
הָעֶבֶד|the servant|Gen.24.5|n
הָגָר|Hagar|Gen.25.12|p
אִתָּנוּ|with us|Gen.24.55|o
דִּבַּרְתִּי|I have spoken|Gen.24.33|a
חַיֵּי|the life of|Gen.23.1|n
טֶרֶם|not yet|Gen.24.15|o
לָדַעַת|to know|Gen.24.21|o
לוּ|if|Gen.23.13|o
הַגְּמַלִּים|the camels|Gen.24.11|n
תֶּבֶן|straw|Gen.24.25|n
רַע|evil|Gen.24.50|o
אֵלֵךְ|I will go|Gen.24.58|a
בְּתוֹכְכֶם|in midst of you|Gen.23.9|n
לִבְנִי|for my son|Gen.24.3|n
נוּכַל|we are able|Gen.24.50|a
יֵשׁ|there|Gen.23.8|o
חֶבְרוֹן|Chevron|Gen.23.2|p
הָעָיִן|the spring|Gen.24.29|n
וְשֶׁבַע|and seven|Gen.23.1|o
וַיּוֹצֵא|and he brought out|Gen.24.53|a
קֶדֶם|east|Gen.25.6|n
עֹשִׂים|doing|Gen.24.49|o
שְׁתֵה|drink|Gen.24.14|a
כַּדָּהּ|her jar|Gen.24.16|n
וְאָמְרָה|and she will say|Gen.24.14|a
טוּב|the good thing of|Gen.24.10|n
וְאֵלְכָה|so let me go|Gen.24.56|o
כִּלָּה|he had finished|Gen.24.15|a
שִׁפְחַת|the maidservant of|Gen.25.12|n
וַיִּקֹּד|and he bowed low|Gen.24.26|a
נְתַתִּיהָ|I give it|Gen.23.11|a
שְׁמָעֵנִי|listen to me|Gen.23.11|a
יִשְׁלַח|he will send|Gen.24.7|a
וְאֶקְבְּרָה|so let me bury|Gen.23.4|o
קְבֹר|bury|Gen.23.6|a
הַנַּעֲרָ|the young woman|Gen.24.14|n
וַתְּמַהֵר|and she hurried|Gen.24.18|a
מְעָרַת|the cave of|Gen.23.9|n
תֹּאבֶה|she will be willing|Gen.24.5|a
לִשְׁאֹב|to draw water|Gen.24.20|o
כַּדְּבָרִים|according to the things|Gen.24.28|n
מֵאֹת|hundred|Gen.23.15|o
אֵדַע|I will know|Gen.24.14|a
וַתִּשָּׂא|and she lifted up|Gen.24.64|a
וְשָׂרָה|and Sarah|Gen.25.10|p
וַתָּרָץ|and she ran|Gen.24.20|a
שִׁכְמָהּ|her shoulder|Gen.24.15|n
מִסְפּוֹא|fodder|Gen.24.25|n
וֶאֱמֶת|and faithfulness|Gen.24.49|n
לְבֶן|for son of|Gen.24.44|n
וּתְהִי|so may she be|Gen.24.51|a
בָּאֵי|entering|Gen.23.10|o
יֹצֵאת|coming out|Gen.24.15|o
הָעַיְנָה|to the spring|Gen.24.16|n
וַיְשַׁלְּחֵם|and he sent them away|Gen.25.6|a
תֵּשֵׁב|let her remain|Gen.24.55|a
מִשְׁפַּחְתִּי|my family|Gen.24.38|n
אָשִׁיב|will I take back|Gen.24.5|a
תָּשִׁיב|you should take back|Gen.24.6|a
לְאַלְפֵי|thousands of|Gen.24.60|o
דַּרְכִּי|my journey|Gen.24.42|n
הַגִּידוּ|tell|Gen.24.49|a
לִרְחֹץ|to wash|Gen.24.32|o
אֲכַלֶּה|I had finished|Gen.24.45|a
מַלְאָכוֹ|his angel|Gen.24.7|n
גְּמַלֶּיךָ|your camels|Gen.24.14|n
אַשְׁקֶה|I will give a drink to|Gen.24.14|a
לִגְמַלֶּיךָ|for your camels|Gen.24.19|n
לַגְּמַלִּים|for the camels|Gen.24.31|n
הַשְׁקִינִי|give to drink me|Gen.24.43|a
וְנַעֲרֹתֶיהָ|and her maids|Gen.24.61|n
מֵאָלָתִי|from my oath|Gen.24.41|n
וְכַדָּהּ|and her jar|Gen.24.15|n
מִכַּדֵּךְ|from your jar|Gen.24.17|n
אֶשְׁאָב|I will draw water|Gen.24.19|a
הַנֶּזֶם|the ring|Gen.24.30|n
אַרְצִי|my land|Gen.24.4|n
וַיְבִאֶהָ|and he brought her|Gen.24.67|a
וּבְנוֹת|and the daughters of|Gen.24.13|n
וּבֵינְךָ|and between you|Gen.23.15|o
וַיָּקוּמוּ|and they arose|Gen.24.54|a
וַתַּגֵּד|and she told|Gen.24.28|a
יֶשְׁךָ|there you|Gen.24.42|o
וַיָּלִינוּ|and they stayed night|Gen.24.54|a
מַצְלִיחַ|making successful|Gen.24.42|o
בְּשֵׂיבָה|in old age|Gen.25.8|n
הָעַלְמָה|the young woman|Gen.24.43|n
הַלָּזֶה|this|Gen.24.65|o
הֲיִי|become|Gen.24.60|a
בְּאַרְצוֹ|in its land|Gen.24.37|n
יִתְּנֶנָּה|let him give it|Gen.23.9|a
וָאָבֹא|and I came|Gen.24.42|a
מִבּוֹא|from going|Gen.24.62|o
אָבִיךְ|your father|Gen.24.23|n
לְקָחַנִי|he took me|Gen.24.7|a
יָדָהּ|her hand|Gen.24.18|n
יֹצְאֹת|coming out|Gen.24.13|o
הַיֹּצֵאת|who will come out|Gen.24.43|o
אֹכַל|I will eat|Gen.24.33|a
הִתְהַלַּכְתִּי|I have walked about|Gen.24.40|a
וַתֵּלַכְנָה|and they went|Gen.24.61|a
לְאָחִיהָ|to her brother|Gen.24.53|n
אָחִיהָ|her brother|Gen.24.55|n
דִּבְרֵיהֶם|their words|Gen.24.52|n
וּשְׁמוֹ|and his name|Gen.24.29|n
שְׁמָעֵנוּ|listen to us|Gen.23.6|a
שְׁמָעוּנִי|listen to me|Gen.23.8|a
וּכְשָׁמְעוֹ|and just as he heard|Gen.24.30|o
יֻלְּדָה|she had been born|Gen.24.15|a
וַתָּעַל|and she came up|Gen.24.16|a
שַׁלְּחֻנִי|send me away|Gen.24.54|a
שַׁלְּחוּנִי|send me away|Gen.24.56|a
אַחֲרַי|after me|Gen.24.5|o
מִמִּשְׁפַּחְתִּי|from my family|Gen.24.40|n
תָּשֵׁב|you must take back|Gen.24.8|a
וַעֲבָדִם|and servants|Gen.24.35|n
יְדָעָהּ|he had known her|Gen.24.16|a
וַיּוּשַׂם|and it was put|Gen.24.33|a
בְּכֶסֶף|for silver|Gen.23.9|n
וַתָּקָם|and she arose|Gen.24.61|a
וַיַּבְרֵךְ|and he made kneel|Gen.24.11|a
וָאֲבָרֵךְ|and I blessed|Gen.24.48|a
בְּתוֹכֵנוּ|in midst of us|Gen.23.6|n
וּמָקוֹם|and a place|Gen.24.31|n
וּבָהּ|and by it|Gen.24.14|o
דַּרְכֶּךָ|your journey|Gen.24.40|n
וּבְגָדִים|and garments|Gen.24.53|n
אֲנָשָׁיו|his men|Gen.24.59|n
בְּעוֹדֶנּוּ|while he still|Gen.25.6|o
וַתֹּרֶד|and she put down|Gen.24.18|a
וַתּוֹרֶד|and she put down|Gen.24.46|a
טֹבַת|good of|Gen.24.16|o
וְאַשְׁבִּיעֲךָ|so I may make swear you|Gen.24.3|o
וַיַּשְׁבִּעֵנִי|and he made swear an oath me|Gen.24.37|a
וּלְאִמָּהּ|and to her mother|Gen.24.53|n
וְאִמָּהּ|and her mother|Gen.24.55|n
וְרַגְלֵי|and the feet of|Gen.24.32|n
וַתִּפֹּל|and she fell|Gen.24.64|a
הַגִּידִי|tell|Gen.24.23|a
זְקַן|old of|Gen.24.2|o
גְּבֻלוֹ|its border|Gen.23.17|n
אַפָּהּ|her nose|Gen.24.47|n
הַטִּי|bend down|Gen.24.14|a
וְאֶשְׁתֶּה|so I may drink|Gen.24.14|o
וָאֵשְׁתְּ|and I drank|Gen.24.46|a
וַתִּתְכָּס|and she covered herself|Gen.24.65|a
וַתְּכַל|and she finished|Gen.24.19|a
וָאֶשְׁתַּחֲוֶה|and I bowed down|Gen.24.48|a`,
`עַד|until|Gen.26.13|o
כֹּל|all|Gen.26.4|n
מִי|who?|Gen.27.18|o
וַיֹּאמַר|and he said|Gen.27.36|a
אָחִיו|his brother|Gen.25.26|n
הָעִיר|the city|Gen.26.33|n
וַיַּעַל|and he went up|Gen.26.23|a
אַנְשֵׁי|the men of|Gen.26.7|n
אֲבִימֶלֶךְ|Avimelech|Gen.26.8|p
וְנָתַתִּי|and I will give|Gen.26.4|a
עָשִׂיתִי|I have done|Gen.27.19|a
אֲרָם|Aram|Gen.25.20|p
תַּעֲבֹד|you will serve|Gen.27.40|a
קוּם|arise|Gen.27.19|a
נַפְשִׁי|my self|Gen.27.4|n
שָׁמַעְתִּי|I have heard|Gen.27.6|a
לָמוּת|to die|Gen.25.32|o
מִבְּנוֹת|from the daughters of|Gen.27.46|n
בְּנוֹת|the daughters of|Gen.27.46|n
וְהֵבֵאתָ|and you will bring|Gen.26.10|a
הַלֶּחֶם|the bread|Gen.27.17|n
לְעֵשָׂו|to Esav|Gen.25.34|p
צַיִד|wild game|Gen.25.28|n
תּוֹלְדֹת|the accounts of|Gen.25.19|n
שֵׂעָר|hair|Gen.25.25|n
הַבְּרָכָה|the blessing|Gen.27.41|n
לָמָה|why?|Gen.27.45|o
וַיֹּאכַל|and he ate|Gen.25.34|a
אִשְׁתְּךָ|your wife|Gen.26.9|n
לָקַחַת|to take|Gen.28.6|o
כְּכוֹכְבֵי|like the stars of|Gen.26.4|n
מַטְעַמִּים|savory food|Gen.27.4|n
וַנֹּאמֶר|and we said|Gen.26.28|a
וַיֹּאכְלוּ|and they ate|Gen.26.30|a
וְיִצְחָק|and Yitzchak|Gen.25.26|p
וַיִּגַּשׁ|and he drew near|Gen.27.22|a
בְּרָכָה|a blessing|Gen.27.12|n
כֻּלּוֹ|all of him|Gen.25.25|n
אֹמַר|I will say|Gen.26.2|a
שָׂדֶה|a field|Gen.27.27|n
רֹעֵי|herdsmen of|Gen.26.20|o
וְאֵיךְ|and how?|Gen.26.9|o
בְּפִיו|in his mouth|Gen.25.28|n
אֹדוֹת|the causes of|Gen.26.32|n
וְיִתֶּן|and may he give|Gen.27.28|o
וְרִבְקָה|and Rivkah|Gen.25.28|p
הִשָּׁבְעָה|swear|Gen.25.33|a
לְאִמּוֹ|to his mother|Gen.27.14|n
וַיֶּאֱהַב|and he loved|Gen.25.28|a
הַנְּעָרִים|the lads|Gen.25.27|n
וַיַּחְפְּרוּ|and they dug|Gen.26.19|a
צְעָקָה|a cry|Gen.27.34|n
עָיֵף|exhausted|Gen.25.29|o
וַיִּשְׁתּוּ|and they drank|Gen.26.30|a
בִּרְכָתִי|my blessing|Gen.27.36|n
בִּרְכַּת|the blessing of|Gen.28.4|n
דָּגָן|grain|Gen.27.28|n
וַיַּשְׁקֵף|and he looked down|Gen.26.8|a
וַתַּעַשׂ|and she prepared|Gen.27.14|a
הָאֲרָצֹת|the lands|Gen.26.3|n
בָּאִישׁ|the man|Gen.26.11|n
לְאָבִיךָ|for your father|Gen.27.9|n
וְאֹכֵלָה|so let me eat|Gen.27.4|o
וְאָכְלָה|and eat|Gen.27.19|a
לְאִשְׁתּוֹ|of his wife|Gen.26.7|n
וַיְצַוֵּהוּ|and he commanded him|Gen.28.1|a
שְׁבָה|sit|Gen.27.19|a
וַיְבָרֲכֵהוּ|and he blessed him|Gen.26.12|a
תְּבָרֶכְךָ|it may bless you|Gen.27.4|a
תְּבָרֲכַנִּי|may bless me|Gen.27.19|a
בֵּרֲכוֹ|he has blessed it|Gen.27.27|a
בָּרֲכֵנִי|bless me|Gen.27.34|a
תֵּרֵד|you go down|Gen.26.2|a
וְעֵשָׂו|and Esav|Gen.27.30|p
וַיֵּשְׁתְּ|and he drank|Gen.25.34|a
גְּשָׁה|draw near|Gen.27.21|a
אָהֵב|he loves|Gen.27.9|a
חַרְבְּךָ|your sword|Gen.27.40|n
הַקָּטָן|young|Gen.27.15|o
מִצֵּיד|some of the wild game of|Gen.27.25|n
וַיְקַנְאוּ|and they envied|Gen.26.14|a
חָפְרוּ|they had dug|Gen.26.15|a
וַיַּחְפֹּר|and he dug|Gen.26.18|a
וַיָּרִיבוּ|and they disputed|Gen.26.20|a
רָבוּ|they disputed|Gen.26.22|a
וְתִירֹשׁ|and new wine|Gen.27.28|n
גְּדָיֵי|the kids of|Gen.27.9|n
לְאֻמִּים|peoples|Gen.25.23|n
הָאָדֹם|the red|Gen.25.30|o
מֵרֵעֵהוּ|his close friend|Gen.26.26|n
וְאֶהְיֶה|so I may be|Gen.26.3|o
וְצֵא|and go out|Gen.27.3|a
שֹׁמַעַת|listening|Gen.27.5|o
הִנֶּנִּי|here I am|Gen.27.18|o
וַתִּשְׁלַח|and she sent|Gen.27.42|a
בֵּינֵינוּ|between us|Gen.26.28|o
וַיְבָרְכֵהוּ|and he blessed him|Gen.27.23|a
וְהִתְבָּרֲכוּ|and they will bless themselves|Gen.26.4|a
וַיִּמְצָא|and he found|Gen.26.12|a
בְּזַרְעֲךָ|by your offspring|Gen.26.4|n
וְתוֹרֹתָי|and my laws|Gen.26.5|n
וַיַּגִּדוּ|and they told|Gen.26.32|a
וּמִקְנֵה|and the livestock of|Gen.26.14|n
לְרִבְקָה|to Rivkah|Gen.27.42|p
וַאֲבִימֶלֶךְ|and Avimelech|Gen.26.26|p
מוֹשָׁבֶךָ|your dwelling|Gen.27.39|n
בְּרַח|flee|Gen.27.43|a
מְגֻרֶיךָ|your sojournings|Gen.28.4|n
חָרָנָה|to Charan|Gen.27.43|p
לְנֹכַח|to before|Gen.25.21|o
וַתִּהְיֶיןָ|and they were|Gen.26.35|a
תַּעֲשֵׂה|you will do|Gen.26.29|a
עָשָׂתָה|she had prepared|Gen.27.17|a
יָמֶיהָ|her days|Gen.25.24|n
וְהָבִיאָה|and bring|Gen.27.4|a
הָבִיאָה|bring|Gen.27.7|a
מֵרְאֹת|for seeing|Gen.27.1|o
בְּקַחְתּוֹ|when he took|Gen.25.20|o
וּלְקַחְתִּיךָ|and I will fetch you|Gen.27.45|a
לֹקֵחַ|taking|Gen.27.46|o
וְיָדוֹ|and his hand|Gen.25.26|n
וְהַיָּדַיִם|and the hands|Gen.27.22|n
כִּידֵי|like the hands of|Gen.27.23|n
שְׁנֵיכֶם|both of you|Gen.27.45|o
וְאָכָל|and he will eat|Gen.27.10|a
וְאֹכְלָה|so let me eat|Gen.27.25|o
וָאֹכַל|and I ate|Gen.27.33|a
וְלֵךְ|and go|Gen.27.13|a
אִתָּהּ|with her|Gen.27.15|o
לְאַחֶיךָ|to your brothers|Gen.27.29|n
כַּשֵּׁמֹת|like the names|Gen.26.18|n
מְצַוָּה|commanding|Gen.27.8|o
מֵעִמָּנוּ|from with us|Gen.26.16|o
אֹהָלִים|tents|Gen.25.27|n
וַתְּשַׁלְּחוּנִי|and you sent me away|Gen.26.27|a
וַנְּשַׁלֵּחֲךָ|and we sent you away|Gen.26.29|a
בֵּינוֹתֵינוּ|between us|Gen.26.28|o
שַׂמְתִּיו|I have appointed him|Gen.27.37|a
וַיִּשְׁמֹר|and he kept|Gen.26.5|a
יָקֻם|let him arise|Gen.27.31|a
וְקוּם|and arise|Gen.27.43|a
וַאֲבָרְכֶךָּ|and I will bless you|Gen.26.3|o
בְּרוּךְ|blessed of|Gen.26.29|o
וַאֲבָרֶכְכָה|so I may bless you|Gen.27.7|o
וָאֲבָרֲכֵהוּ|and I blessed him|Gen.27.33|a
בְּבָרֲכוֹ|when he blessed|Gen.28.6|o
יַעַבְדוּךָ|may they serve you|Gen.27.29|a
הַקֹּל|the voice|Gen.27.22|n
לְרִשְׁתְּךָ|to take possession of you|Gen.28.4|o
כֵּלֶיךָ|your weapons|Gen.27.3|n
טוֹבַת|good of|Gen.26.7|o
טֹבִים|good|Gen.27.9|o
בְּכֹרְךָ|your firstborn|Gen.27.32|n
וַיִּשָּׁבְעוּ|and they swore an oath|Gen.26.31|a
וְיַרְבֶּךָ|and may he multiply you|Gen.28.3|o
וַיְמַלְאוּם|and they filled them|Gen.26.15|a
חֻקּוֹתַי|my statutes|Gen.26.5|n
נְגַעֲנוּךָ|we have touched you|Gen.26.29|a
שָׂעִר|hairy|Gen.27.11|o
שְׂעִרֹת|hairy|Gen.27.23|o
וַיֶּט|and he pitched|Gen.26.25|a
הַגִּשָׁה|bring near|Gen.27.25|a
וַיַּגֶּשׁ|and he brought near|Gen.27.25|a
וְיִשְׁתַּחֲווּ|and may they bow down|Gen.27.29|o
וְיִשְׁתַּחֲוּוּ|so may they bow down|Gen.27.29|o`,
`יַעֲקֹב|Yaakov|Gen.28.10|p
זֶה|this|Gen.28.17|o
אֵין|there not|Gen.31.50|n
הָאִישׁ|the man|Gen.30.43|n
עֶשְׂרִים|twenty|Gen.31.38|o
הַהִוא|that|Gen.29.2|o
בֵּן|a son|Gen.29.32|n
חֵן|favor|Gen.30.27|n
רָחֵל|Rachel|Gen.29.6|p
אֵינֶנּוּ|he not|Gen.31.2|n
אֲבִיהֶם|their father|Gen.31.53|n
וַיָּשָׁב|and he returned|Gen.32.1|a
תִּקַּח|you will take|Gen.31.50|a
מַחֲנֵה|the camp of|Gen.32.3|n
אֲבָנִים|stones|Gen.31.46|n
זַרְעֲךָ|your offspring|Gen.28.14|n
הִשָּׁמֶר|take heed|Gen.31.24|a
יָדִי|my hand|Gen.31.29|n
לְאִישׁ|to a man|Gen.29.19|n
הַבְּאֵר|the well|Gen.29.2|n
בְּאֵר|a well|Gen.29.2|n
אָמַרְתִּי|I said|Gen.31.31|a
יִשָּׂשכָר|Yissachar|Gen.30.18|p
אִתִּי|with me|Gen.30.29|o
וַיִּתֶּן|and he gave|Gen.29.28|a
בִּתּוֹ|his daughter|Gen.29.6|n
תֵּלֵךְ|you will go|Gen.28.15|a
וַיֵּבְךְּ|and he wept|Gen.29.11|a
שִׁשָּׁה|six|Gen.30.20|o
שׁוּב|return|Gen.31.3|a
לִשְׁתּוֹת|to drink|Gen.30.38|o
לְלָבָן|to Lavan|Gen.29.13|p
רָאָה|he has seen|Gen.31.42|a
וְנַחֲלָה|and an inheritance|Gen.31.14|n
אֶתְּנֶנָּה|I will give it|Gen.28.13|a
וַיִּפְתַּח|and he opened|Gen.29.31|a
נְקֻדִּים|speckled|Gen.30.39|o
עֲקֻדִּים|striped|Gen.30.39|o
הַגַּל|the heap|Gen.31.48|n
וַיָּסַר|and he removed|Gen.30.35|a
בָּנוֹת|daughters|Gen.29.16|n
וְיָלְדוּ|and they bore|Gen.31.8|a
בְּנֹתַי|my daughters|Gen.31.26|n
בַּכְּשָׂבִים|among the lambs|Gen.30.32|n
הָעֲדָרִים|the flocks|Gen.29.2|n
הַמַּקְלוֹת|the branches|Gen.30.37|n
רֹאֶה|seeing|Gen.31.5|o
כֹּחִי|my strength|Gen.31.6|n
עִמָּם|with them|Gen.29.9|o
הַגָּמָל|the camel|Gen.31.34|n
אִישִׁי|my husband|Gen.29.32|n
לְאָבִיהָ|to her father|Gen.29.9|n
וַיַּעֲבֹד|and he served|Gen.29.20|a
עָבַדְתִּי|I have served|Gen.30.26|a
עֲבַדְתִּיךָ|I have served you|Gen.30.26|a
בָּעִזִּים|among the goats|Gen.30.32|n
בְּרָחֵל|for Rachel|Gen.29.18|p
שְׂכָרִי|my wage|Gen.30.32|n
וְטָלוּא|and spotted|Gen.30.32|o
חוּם|dark|Gen.30.32|o
הַתְּרָפִים|the teraphim|Gen.31.19|n
צֹאנוֹ|his flock|Gen.31.4|n
אֲחָדִים|one|Gen.29.20|o
וַיִּירָא|and he was afraid|Gen.28.17|a
וּגְמַלִּים|and camels|Gen.30.43|n
וַיִּרְדֹּף|and he pursued|Gen.31.23|a
יְפַת|beautiful of|Gen.29.17|o
עֲקָרָה|barren|Gen.29.31|o
טְרֵפָה|a torn animal|Gen.31.39|n
וּמֵאֲשֶׁר|and from which|Gen.31.1|o
הֵבֵאתִי|I brought|Gen.31.39|a
אֲבִיכֶן|your father|Gen.31.5|n
הָלַכְתָּ|you have gone|Gen.31.30|a
לָאֵלֶּה|for these|Gen.31.43|o
וּבְאֹהֶל|and in the tent of|Gen.31.33|n
הַבָּנוֹת|the daughters|Gen.31.43|n
שַׁלְּחֵנִי|send me off|Gen.30.25|a
אָשׁוּבָה|I will return|Gen.30.31|o
וָאֶשָּׂא|and I lifted up|Gen.31.10|a
וְשָׂם|and he put out|Gen.30.41|a
אֶשְׁמֹר|I will protect|Gen.30.31|a
רֹאשָׁהּ|its top|Gen.28.18|n
וְהַצֹּאן|and the flock|Gen.31.43|n
וְהָאֶבֶן|and the stone|Gen.28.22|n
בַּעֲבֹדָה|for service|Gen.29.27|n
מִטּוֹב|from good|Gen.31.24|o
מַלֵּא|complete|Gen.29.27|a
אָסַף|he has removed|Gen.30.23|a
וַתַּעַן|and she answered|Gen.31.14|a
מַלְאֲכֵי|the angels of|Gen.28.12|n
הַנּוֹתָרֹת|which remained|Gen.30.36|o
שִׁפְחָתוֹ|his maidservant|Gen.29.24|n
תְּעַנֶּה|you will mistreat|Gen.31.50|a
יִשְׁפְּטוּ|may they judge|Gen.31.53|a
הַקְּטַנָּה|the young|Gen.29.16|o
לְהָרַע|to do harm|Gen.31.7|o
הָעַתֻּדִים|the male goats|Gen.31.10|n
הַמַּצֵּבָה|the pillar|Gen.31.52|n
וַיִּדַּר|and he vowed|Gen.28.20|a
נָדַרְתָּ|you vowed|Gen.31.13|a
בָּרַח|he had fled|Gen.31.22|a
לִבְרֹחַ|to flee|Gen.31.27|o
שְׂכָרֶךָ|your wage|Gen.31.8|n
תָּקַע|he had pitched|Gen.31.25|a
שְׁבֻעַ|the week of|Gen.29.27|n
נָקֹד|speckled|Gen.30.32|o
וַיִּפְרֹץ|and it has increased|Gen.30.30|a
תִּגְזֹל|you should tear away|Gen.31.31|a
וְגָלֲלוּ|and they rolled|Gen.29.3|a
שֵׁמַע|the report of|Gen.29.13|n
קִנְיָנוֹ|his acquisition|Gen.31.18|n
בָּרֳהָטִים|in the drinking troughs|Gen.30.38|n
מַשְׂכֻּרְתִּי|my wage|Gen.31.7|n
בְּשִׂמְחָה|with gladness|Gen.31.27|n
מְרַאֲשֹׁתָיו|his place of head|Gen.28.11|n
מֹנִים|times|Gen.31.7|n
וּבְרֻדִּים|and mottled|Gen.31.10|o
מֵחָרָן|from Charan|Gen.29.4|p
אָכֵן|truly|Gen.28.16|o
וּלְבָנֵינוּ|and to our children|Gen.31.16|n
וְהַבָּנִים|and the children|Gen.31.43|n
לִבְנֵיהֶן|for their children|Gen.31.43|n
וַתֹּאמַרְנָה|and they said|Gen.31.14|a
עֲשׂוֹ|to do|Gen.31.28|o
וּלְאַרְצִי|and to my land|Gen.30.25|n
כְּיָמִים|like days|Gen.29.20|n
יָמָי|my days|Gen.29.21|n
תִּתִּי|I to give|Gen.29.19|o
מִתִּתִּי|more than I to give|Gen.29.19|o
וְנִתְּנָה|so let us give|Gen.29.27|o
וְאֶתֵּנָה|so let me give|Gen.30.28|o
אֶתֶּן|will I give|Gen.30.31|a
נְתָנוֹ|he has permitted him|Gen.31.7|a
וַיְבִיאֵהוּ|and he brought him|Gen.29.13|a
וְאָבוֹאָה|so I may go|Gen.29.21|o
תָּבֹאןָ|they came|Gen.30.38|a
בְּבֹאָן|when they came|Gen.30.38|o
לְאִישִׁי|to my husband|Gen.30.18|n
אֲבוֹתֶיךָ|your fathers|Gen.31.3|n
וַאֲבִיכֶן|and your father|Gen.31.7|n
מֵאָבִינוּ|from our father|Gen.31.16|n
רָאָם|he saw them|Gen.32.3|a
לָקְחָה|she had taken|Gen.31.34|a
שְׁנֵינוּ|two of us|Gen.31.37|o
בִּשְׁתֵּי|for two|Gen.31.41|o
אָכָלְתִּי|I have eaten|Gen.31.38|a
אֲכָלַנִי|it consumed me|Gen.31.40|a
וְאֵלֵכָה|so I may go|Gen.30.26|o
נָשַׁי|my wives|Gen.30.26|n
וְאַתֵּנָה|and you|Gen.31.6|o
וָאָתָּה|and you|Gen.31.44|o
מֵעִמִּי|from with me|Gen.31.31|o
עֵינַי|my eyes|Gen.31.10|n
מֵעֵינָי|from my eyes|Gen.31.40|n
וַתֵּלַדְןָ|and they bore|Gen.30.39|a
יָלָדוּ|they have borne|Gen.31.43|a
בְּנוֹתֶיךָ|your daughters|Gen.31.31|n
וְלִבְנֹתַי|and for my daughters|Gen.31.43|n
וָאֲשַׁלֵּחֲךָ|and I sent you away|Gen.31.27|a
שִׁלַּחְתָּנִי|you sent me away|Gen.31.42|a
קָרְאָה|she called|Gen.29.35|a
וַהֲשִׁבֹתִיךָ|and I will bring you back|Gen.28.15|a
וְשַׁבְתִּי|and I will return|Gen.28.21|a
וְשׁוּב|and return|Gen.31.13|a
יָדָעְתִּי|I realized|Gen.28.16|a
יָדָעְנוּ|we know|Gen.29.5|a
יְדַעְתֶּן|you know|Gen.31.6|a
וַתְּשִׂמֵם|and she had put them|Gen.31.34|a
וּשְׁמַרְתִּיךָ|and I will protect you|Gen.28.15|a
וּשְׁמָרַנִי|and he will protect me|Gen.28.20|a
לָקוּם|to rise|Gen.31.35|o
וּבְשָׂרִי|and my flesh|Gen.29.14|n
וְנִבְרֲכוּ|and they will be blessed|Gen.28.14|a
וַיְבָרֲכֵנִי|and he has blessed me|Gen.30.27|a
לִמְקֹמָהּ|to its place|Gen.29.3|n
בִּמְקוֹמֵנוּ|in our place|Gen.29.26|n
מְקוֹמִי|my place|Gen.30.25|n
וְאֵילֵי|and the rams of|Gen.31.38|n
בְּצֹאן|among the flock of|Gen.30.40|n
בְּצֹאנֶךָ|for your flock|Gen.31.41|n
צֹאנִי|my flock|Gen.31.43|n
וַעֲבַדְתַּנִי|and you will serve me|Gen.29.15|a
אֶעֱבָדְךָ|I will serve you|Gen.29.18|a
וּלְזַרְעֶךָ|and to your offspring|Gen.28.13|n
וּבְזַרְעֶךָ|and by your offspring|Gen.28.14|n
כֵּלַי|my things|Gen.31.37|n
מֵאַבְנֵי|one of the stones of|Gen.28.11|n
וְיֹרְדִים|and going down|Gen.28.12|o
וַתַּעֲמֹד|and she stopped|Gen.29.35|a
עֲבֹדָתִי|my service|Gen.30.26|n
יָרֵאתִי|I was afraid|Gen.31.31|a
אֲחַטֶּנָּה|I bore loss of it|Gen.31.39|a
נִכְרְתָה|let us make|Gen.31.44|o
בַּלָּיְלָה|in the night|Gen.31.40|n
וַיִּשְׁכַּב|and he lay down|Gen.28.11|a
לְרַגְלִי|to my foot|Gen.30.30|n
מָלְאוּ|they have been completed|Gen.29.21|a
וְעִזֶּיךָ|and your female goats|Gen.31.38|n
לָרִאשֹׁנָה|to the former|Gen.28.19|o
וּלְלָבָן|and to Lavan|Gen.29.16|p
בְּלָבָן|with Lavan|Gen.31.36|p
מַגִּיעַ|reaching|Gen.28.12|o
הַמִּקְנֶה|the livestock|Gen.29.7|n
וְנֶאֶסְפוּ|and they were gathered|Gen.29.3|a
יֵאָסְפוּ|they will be gathered|Gen.29.8|a
וַיְרִימֶהָ|and he raised it up|Gen.31.45|a`,
`אֶרֶץ|the land of|Gen.36.7|n
יָמִים|days|Gen.35.29|n
יִצְחָק|Yitzchak|Gen.32.10|p
שְׁמוֹ|his name|Gen.35.10|n
מַה|what?|Gen.32.28|o
בְּכוֹר|the firstborn of|Gen.35.23|n
אַלּוּף|chief|Gen.36.15|n
גָּד|Gad|Gen.35.26|p
רִבְקָה|Rivkah|Gen.35.8|p
הֵנָּה|they|Gen.33.6|o
לֵאָה|Leah|Gen.33.1|p
לְיַעֲקֹב|to Yaakov|Gen.32.19|p
הַבָּקָר|the herd|Gen.32.8|n
מִדְיָן|Midyan|Gen.36.35|p
מִפְּנֵי|from before|Gen.35.1|n
יִשְׁמָעֵאל|Yishmael|Gen.36.3|p
פָּנִים|face|Gen.32.31|n
וַתִּקְרָא|and she called|Gen.35.18|a
עִירוֹ|his city|Gen.36.32|n
עֲמָלֵק|Amalek|Gen.36.12|p
עִמְּךָ|with you|Gen.33.15|o
אַלּוּפֵי|the chiefs of|Gen.36.15|n
וַעֲשֵׂה|and make|Gen.35.1|a
אָחִי|my brother|Gen.32.12|n
אֲבִי|the father of|Gen.33.19|n
וַיִּמְלֹךְ|and he reigned|Gen.36.32|a
רָב|much|Gen.33.9|o
מַצֵּבָה|a pillar|Gen.35.14|n
הַנָּשִׁים|the women|Gen.33.5|n
הַיְלָדִים|the children|Gen.33.1|n
יֻלַּד|it was born|Gen.35.26|a
לָבוֹא|to go|Gen.35.16|o
וּלְזַרְעֲךָ|and to your offspring|Gen.35.12|n
וַיִּבְכּוּ|and they wept|Gen.33.4|a
שִׁמְךָ|your name|Gen.32.29|n
וַיִּשְׁתַּחֲווּ|and they bowed down|Gen.33.7|a
וְרָחֵל|and Rachel|Gen.33.7|p
שְׁכֶם|Shechem|Gen.33.18|p
פָּרוֹת|cows|Gen.32.16|n
נָשָׁיו|his wives|Gen.32.23|n
וַיִּגְוַע|and he expired|Gen.35.29|a
וַאֲמַרְתֶּם|and you will say|Gen.32.21|a
וַיֵּאָסֶף|and he was gathered|Gen.35.29|a
עֵדֶר|herd|Gen.32.17|n
שְׁמֶךָ|your name|Gen.32.28|n
וַיַּעֲבֹר|and he passed over|Gen.32.23|a
לִמְצֹא|to find|Gen.32.6|o
מִקְנֵהוּ|his livestock|Gen.36.6|n
הַשְּׁפָחוֹת|the maidservants|Gen.33.1|n
וַיַּצֵּב|and he set up|Gen.35.14|a
מֵתָה|she died|Gen.35.18|a
מָאתַיִם|two hundred|Gen.32.15|o
לְעַבְדְּךָ|to your servant|Gen.32.19|n
מִקְנֵיהֶם|their livestock|Gen.36.7|n
הַחֲמֹרִים|the donkeys|Gen.36.24|n
וִילָדֶיהָ|and her children|Gen.33.2|n
תֹּלְדוֹת|the accounts of|Gen.36.1|n
גְּמַלִּים|camels|Gen.32.16|n
וַיָּלֶן|and he stayed night|Gen.32.14|a
מֵרֹב|from multitude|Gen.32.13|n
לְפָנָי|before me|Gen.32.21|n
וַיִּקְבְּרוּ|and they buried|Gen.35.29|a
וְשִׁמְעוֹן|and Shimon|Gen.35.23|p
בְּצֵאת|when went out|Gen.35.18|o
הַהֹלֶכֶת|that is going|Gen.32.21|o
וְנֵלֵכָה|and let us go|Gen.33.12|o
בְּלִדְתָּהּ|when she gave birth|Gen.35.16|o
עֲלוֹת|came up|Gen.32.25|o
אַחֲרֵינוּ|behind us|Gen.32.19|o
עָבַרְתִּי|I passed over|Gen.32.11|a
עִבְרוּ|pass over|Gen.32.17|a
יַעֲבָר|let him pass on|Gen.33.14|a
מַחֲנוֹת|camps|Gen.32.8|n
אֲכַפְּרָה|I will cover|Gen.32.21|o
יָכְלָה|it was able|Gen.36.7|a
נָטָה|he had pitched|Gen.33.19|a
נִגַּשׁ|he approached|Gen.33.7|a
נֶסֶךְ|a drink offering|Gen.35.14|n
גָּר|he had sojourned|Gen.35.27|a
וַיִּוָּתֵר|and he remained|Gen.32.25|a
מֵינֶקֶת|the suckling-nurse of|Gen.35.8|n
אַחֲרֹנִים|behind|Gen.33.2|o
הַנֵּכָר|foreignness|Gen.35.2|n
וַיַּחַץ|and he divided|Gen.32.8|a
הַשָּׁחַר|the dawn|Gen.32.25|n
הַנָּשֶׁה|the tendon|Gen.32.33|n
מַצֶּבֶת|a pillar of|Gen.35.14|n
כִּבְרַת|the distance of|Gen.35.16|n
יֵצֵאוּ|they will come out|Gen.35.11|a
יֹדֵעַ|knowing|Gen.33.13|o
וְנָקוּמָה|so let us arise|Gen.35.3|o
לְדַרְכּוֹ|to his way|Gen.33.16|n
וּמְלָכִים|and kings|Gen.35.11|n
תִּירְאִי|you be afraid|Gen.35.17|a
וַאֲחוֹת|and the sister of|Gen.36.22|n
וַתִּשְׁתַּחֲוֶיןָ|and they bowed down|Gen.33.6|a
יִסָּפֵר|it will be counted|Gen.32.13|a
וַיִּקֶן|and he bought|Gen.33.19|a
אֲתֹנֹת|female donkeys|Gen.32.16|n
וְאָנָה|and where?|Gen.32.18|o
מְגוּרֵיהֶם|their sojournings|Gen.36.7|n
רָכַשׁ|he had accumulated|Gen.36.6|a
מֵעָלָיו|from with him|Gen.35.13|o
תֹּאמְרוּן|you will say|Gen.32.5|a
לְאַרְצְךָ|to your land|Gen.32.10|n
הֻבָאת|it was brought|Gen.33.11|a
אָבֹא|I will come|Gen.33.14|a
תְּדַבְּרוּן|you will speak|Gen.32.20|a
כִּרְאֹת|like seeing|Gen.33.10|o
וַיִּקָּחֵם|and he took them|Gen.32.24|a
וַיִּקָּח|and he took|Gen.33.11|a
הָלָכְתִּי|I have gone|Gen.35.3|a
לִשְׁמִי|to my name|Gen.32.30|n
וְעִמּוֹ|and with him|Gen.33.1|o
נַפְשׁוֹת|the people of|Gen.36.6|n
וָאֶשְׁלְחָה|and I have sent|Gen.32.6|a
שְׁלוּחָה|been sent|Gen.32.19|o
אֲשַׁלֵּחֲךָ|I will let you go|Gen.32.27|a
וְנַעֲלֶה|and we may go up|Gen.35.3|o
וְשֶׁב|and dwell|Gen.35.1|a
מִשֶּׁבֶת|for dwelling|Gen.36.7|o
בְּמֵאָה|for a hundred|Gen.33.19|o
וְעֶבֶד|and servant|Gen.32.6|n
בֵּרַכְתָּנִי|you have blessed me|Gen.32.27|a
לִמְקֹמֹתָם|to their places|Gen.36.40|n
וַתַּעֲבֹר|and it passed on|Gen.32.22|a
וַיַּעֲבִרֵם|and he sent them over|Gen.32.24|a
בְּמֹצַאֲכֶם|when you find|Gen.32.20|o
נִסְעָה|let us set out|Gen.33.12|o
וַיִּסָּעוּ|and they set out|Gen.35.5|a
בַּמִּנְחָה|by the gift|Gen.32.21|n
מִנְחָתִי|my gift|Gen.33.10|n
בְּהֶמְתּוֹ|his animal|Gen.36.6|n
וְהִכַּנִי|and he will attack me|Gen.32.12|a
וּלְיִצְחָק|and to Yitzchak|Gen.35.12|p
וּפָרִים|and bulls|Gen.32.16|n
וּרְבֵה|and multiply|Gen.35.11|a
וַתּוּכָל|and you have prevailed|Gen.32.29|a
לְרֶגֶל|to the foot of|Gen.33.14|n
וּלְרֶגֶל|and to the foot of|Gen.33.14|n
וּלְמִי|and to whom?|Gen.32.18|o
הָסִרוּ|remove|Gen.35.2|a
וַיִּגַּע|and he touched|Gen.32.26|a
וְהִטַּהֲרוּ|and purify yourselves|Gen.35.2|a
וּלְמִקְנֵהוּ|and for his livestock|Gen.33.17|n
הָעֹנֶה|who answered|Gen.35.3|o
גִּשְׁתּוֹ|he drew near|Gen.33.3|o
וַתִּגַּשְׁןָ|and they approached|Gen.33.6|a
וַתִּגַּשׁ|and she approached|Gen.33.7|a`,
`בְּאֶרֶץ|in the land of|Gen.37.1|n
בֵּית|the house of|Gen.39.20|n
וַיֵּלֶךְ|and he went|Gen.37.17|a
יְהוּדָה|Yehudah|Gen.37.26|p
שַׂר|the commander of|Gen.37.36|n
עִמָּדִי|with me|Gen.40.14|o
וַיָּבֵא|and he brought|Gen.37.2|a
בִּנְךָ|your son|Gen.37.32|n
מָיִם|water|Gen.37.24|n
חֲלוֹם|a dream|Gen.37.5|n
אַחֶיךָ|your brothers|Gen.37.13|n
הָעוֹף|the bird|Gen.40.19|n
יָדַע|he knew|Gen.39.6|a
אָרְצָה|to ground|Gen.37.10|n
וַיַּגֵּד|and he told|Gen.37.5|a
הַסֹּהַר|the prison|Gen.39.20|n
וַיְסַפֵּר|and he recounted|Gen.37.9|a
כְּתֹנֶת|the long garment of|Gen.37.23|n
הַמַּשְׁקִים|the cup bearers|Gen.40.2|o
הַבּוֹר|the pit|Gen.37.22|n
הָיִיתָ|you were|Gen.40.13|a
מֵרָחֹק|from a distance|Gen.37.18|o
מִשְׁתֶּה|a feast|Gen.40.20|n
לֶךְ|go|Gen.37.14|a
וַיִּקְצֹף|and he was angry|Gen.40.2|a
הַכּוֹס|the cup|Gen.40.11|n
לְמֶלֶךְ|to the king of|Gen.40.1|n
חֲלֹמוֹ|his dream|Gen.40.5|n
הָאֹפִים|the bakers|Gen.40.16|n
הַטַּבָּחִים|the bodyguards|Gen.39.1|n
נְשֵׁי|the wives of|Gen.37.2|n
וְאָבִיו|and his father|Gen.37.11|n
בְּעוֹד|in again|Gen.40.13|o
וְאַחֶיךָ|and your brothers|Gen.37.10|n
מָכְרוּ|they sold|Gen.37.36|a
שְׁלוֹם|the welfare of|Gen.37.14|n
הַגִּידָה|tell|Gen.37.16|a
וְהָעוֹף|and the bird|Gen.40.17|n
וַיִּתְּנֵהוּ|and he put him|Gen.39.20|a
אֲכָלָתְהוּ|it has eaten him|Gen.37.20|a
תִּשְׁלְחוּ|you stretch out|Gen.37.22|a
שָׂמוּ|they have put|Gen.40.15|a
רֹאשִׁי|my head|Gen.40.16|n
בַּצֹּאן|the flock|Gen.37.2|n
הוֹרִדֻהוּ|they had brought him down|Gen.39.1|a
בְּעֶשְׂרִים|for twenty|Gen.37.28|o
חָטְאוּ|they sinned|Gen.40.1|a
וַיּוֹסִפוּ|and they increased|Gen.37.5|a
וְהִנָּם|they and|Gen.40.6|o
חֲלֹמֹתָיו|his dreams|Gen.37.8|n
הַחֲלֹמוֹת|dreams|Gen.37.19|n
בַּחֲלוֹמִי|in my dream|Gen.40.9|n
שְׂנֹא|to hate|Gen.37.5|o
רֹעִים|pasturing|Gen.37.13|o
וַיְשָׁרֶת|and he served|Gen.39.4|a
חָסֶד|covenant loyalty|Gen.39.21|n
אֲסוּרִים|imprisoned|Gen.39.20|o
אָסוּר|imprisoned|Gen.40.3|o
בִּשְׁכֶם|at Shechem|Gen.37.12|p
וְהָאֹפֶה|and the baker|Gen.40.1|n
בַּבּוֹר|in the pit|Gen.37.29|n
מַשְׁקֵהוּ|his cup bearer|Gen.40.13|n
פָּתָר|he had interpreted|Gen.40.16|a
פָּתַר|he had interpreted|Gen.40.22|a
וַיִּקְרַע|and he tore|Gen.37.29|a
כּוֹס|the cup of|Gen.40.11|n
פִּתְרֹנוֹ|its interpretation|Gen.40.12|n
תֹּעֶה|wandering|Gen.37.15|o
סְרִיס|an official of|Gen.37.36|n
הַפַּסִּים|the palms and soles|Gen.37.23|n
וְיִשְׂרָאֵל|and Yisrael|Gen.37.3|p
אֵרֵד|I will go down|Gen.37.35|a
וַיַּעֲזֹב|and he left|Gen.39.6|a
חָלַמְתִּי|I have dreamed|Gen.37.9|a
הַכֶּר|investigate|Gen.37.32|a
רֵק|empty|Gen.37.24|o
וָלֹט|and myrrh|Gen.37.25|n
וְאָמַרְנוּ|and we will say|Gen.37.20|a
עָשָׂהּ|he did|Gen.39.19|a
דַּבְּרוֹ|to speak to him|Gen.37.4|o
דִּבְּרָה|she spoke|Gen.39.19|a
וְאַחַד|and one|Gen.37.9|o
וְנִרְאֶה|and we may see|Gen.37.20|o
וַיִּקָּחֻהוּ|and they took him|Gen.37.24|a
וְיָד|and a hand|Gen.37.22|n
וְיָדֵנוּ|and our hand|Gen.37.27|n
וְהוֹצֵאתַנִי|and you will bring me out|Gen.40.14|a
אוֹכֵל|eating|Gen.39.6|o
בְּבֵיתוֹ|in his household|Gen.39.5|n
הוֹלְכִים|traveling|Gen.37.25|o
דְּבָרָיו|his words|Gen.37.8|n
הֻלֶּדֶת|being born|Gen.40.20|o
וַיִּשְׁלָחֵהוּ|and he sent him|Gen.37.14|a
עָלְתָה|it went up|Gen.40.10|a
וַהֲשִׁבֵנִי|and bring to me|Gen.37.14|a
לַהֲשִׁיבוֹ|to restore him|Gen.37.22|o
וַהֲשִׁיבְךָ|and he will restore you|Gen.40.13|a
שָׁמַר|he kept|Gen.37.11|a
קָמָה|it arose|Gen.37.7|a
רֹאשֶׁךָ|your head|Gen.40.13|n
בְּשָׂרֵנוּ|our flesh|Gen.37.27|n
בְּשָׂרְךָ|your flesh|Gen.40.19|n
וַיַּפְקִדֵהוּ|and he appointed him|Gen.39.4|a
הִפְקִיד|he appointed|Gen.39.5|a
וַיִּמְצָאֵהוּ|and he found him|Gen.37.15|a
וַיִּמְצָאֵם|and he found them|Gen.37.17|a
וּבַשָּׂדֶה|and in the field|Gen.39.5|n
נַכֶּנּוּ|let us strike him|Gen.37.21|a
לַאֲדֹנֵיהֶם|to their master|Gen.40.1|n
לְהוֹרִיד|to take down|Gen.37.25|o
הוּרַד|he had been brought down|Gen.39.1|a
וְאִמְּךָ|and your mother|Gen.37.10|n
וְכִסִּינוּ|and we will conceal|Gen.37.26|a
וַיִּשְׁחֲטוּ|and they slaughtered|Gen.37.31|a
מִשְׁתַּחֲוִים|bowing down|Gen.37.9|o`,
`אַל|may not|Gen.42.22|o
הַזֹּאת|this|Gen.42.21|o
מֶלֶךְ|the king of|Gen.41.46|n
לֶחֶם|food|Gen.43.32|n
אָבִי|my father|Gen.41.51|n
בְּעֵינֵי|in the eyes of|Gen.41.37|n
עָלֶיךָ|on you|Gen.41.15|o
עֲבָדָיו|his servants|Gen.41.10|n
הֵן|here|Gen.44.8|o
אֲדֹנִי|my master|Gen.44.5|n
יָלְדָה|she bore|Gen.41.50|a
שְׁלֹשֶׁת|three|Gen.42.17|o
אִתָּם|with them|Gen.42.7|o
הָרָעָב|the famine|Gen.41.30|n
שְׁנַת|the year of|Gen.41.50|n
מֵעִם|from with|Gen.41.32|o
בְּמִצְרָיִם|in Egypt|Gen.42.1|p
הַבֹּקֶר|the morning|Gen.44.3|n
עָלֵינוּ|on us|Gen.43.18|o
וָמֵת|and he will die|Gen.44.9|a
אֵלֵינוּ|to us|Gen.42.21|o
בְּפִי|in the mouth of|Gen.42.27|n
אָבִינוּ|our father|Gen.42.13|n
בְּבֵית|in the house of|Gen.42.19|n
וְשִׁלַּח|and he will let go|Gen.43.14|a
מַרְאֶה|appearance|Gen.41.2|n
וַיִּפְּלוּ|and they fell|Gen.44.14|a
בִּנְיָמִין|Binyamin|Gen.42.4|p
הַפָּרוֹת|the cows|Gen.41.3|n
מְרַגְּלִים|spies|Gen.42.9|o
יֹאכְלוּ|they will eat|Gen.43.16|a
אֶפְרָיִם|Efrayim|Gen.41.52|p
אֵצֶל|beside|Gen.41.3|n
אַחֲרֵיהֶן|after them|Gen.41.3|o
כֵּנִים|honest|Gen.42.11|o
אַמְתַּחְתּוֹ|his sack|Gen.42.27|n
הַשָּׂבָע|plenty|Gen.41.34|n
אֲחֵרוֹת|another|Gen.41.3|o
עוֹדֶנּוּ|he still|Gen.43.28|o
הַחֲלוֹם|the dream|Gen.41.32|n
תֹּאַר|form|Gen.41.18|n
לַעֲבָדֶיךָ|to your servants|Gen.44.7|n
וַיִּירְאוּ|and they were afraid|Gen.43.18|a
מִיָּדִי|from my hand|Gen.43.9|n
וַיַּעַמְדוּ|and they stood|Gen.43.15|a
וַיִּזְכֹּר|and he remembered|Gen.42.9|a
אֲמַרְתֶּם|you spoke|Gen.43.27|a
עֲשִׂיתֶם|you have done|Gen.44.5|a
עָבֶד|slave|Gen.44.10|n
לִשְׁבָּר|to buy|Gen.42.7|o
שִׁבֳּלִים|ears of grain|Gen.41.5|n
קָדִים|an east wind|Gen.41.6|n
אָח|a brother|Gen.43.6|n
וַיַּחֲלֹם|and he dreamed|Gen.41.5|a
מִשְׁנֶה|double|Gen.43.12|n
אֵפוֹא|then|Gen.43.11|o
וַיִּשְׁתַּחֲוּוּ|and they bowed down|Gen.43.28|a
רוּחוֹ|his spirit|Gen.41.8|n
עֹלוֹת|coming up|Gen.41.3|o
מְשַׁלֵּחַ|sending|Gen.43.4|o
כַּסְפֵּנוּ|our silver|Gen.43.21|n
הַטֹּבֹת|good|Gen.41.26|o
הַמַּרְאֶה|appearance|Gen.41.4|n
בְּקָנֶה|on a stalk|Gen.41.5|n
לִשְׁבֹּר|to buy grain|Gen.41.57|o
הַגָּבִיעַ|the cup|Gen.44.12|n
הַשִּׁבֳּלִים|the ears of grain|Gen.41.7|n
לְאָבִינוּ|to our father|Gen.43.28|n
וְאֵדְעָה|so let me know|Gen.42.34|o
לְבַדָּם|to alone them|Gen.43.32|n
וְהָכֵן|and prepare|Gen.43.16|a
בְּמִשְׁמַר|in the custody of|Gen.41.10|n
וַיִּיקַץ|and he awoke|Gen.41.4|a
שְׁנָתַיִם|two years|Gen.41.1|n
חֲמֹרוֹ|his donkey|Gen.44.13|n
וַיִּשְׁאַל|and he asked|Gen.43.27|a
כָּמֹנִי|like me|Gen.44.15|o
מֵאַיִן|from where?|Gen.42.7|o
מֵעֲלֵיהֶם|from with them|Gen.42.24|o
לַעֲשֹׂתוֹ|to do it|Gen.41.32|o
מֵעֲשׂוֹת|from doing|Gen.44.7|o
וְלָתֵת|and to give|Gen.42.25|o
הָבֵא|bring|Gen.43.16|a
יֵרֶא|let him see|Gen.41.33|a
תִּרְאוּ|you will see|Gen.43.3|a
וַתֹּאכַלְנָה|and they ate|Gen.41.4|a
בְּשֶׁבַע|in seven|Gen.41.34|o
הַמּוּשָׁב|that was returned|Gen.43.12|o
שׁוּבוּ|go back|Gen.43.13|a
וּלְיוֹסֵף|and to Yosef|Gen.41.50|p
יִוָּדַע|it will be known|Gen.41.31|a
בֶּעָרִים|in the cities|Gen.41.35|n
כַּסְפֵּיהֶם|their silver|Gen.42.25|n
חֵי|life of|Gen.42.15|o
קִרְבֶּנָה|their inward part|Gen.41.21|n
כְּלֵיהֶם|their vessels|Gen.42.25|n
וְהוֹרִידוּ|and take down|Gen.43.11|a
וַתַּעֲמֹדְנָה|and they stood|Gen.41.3|a
וְטֹבוֹת|and good|Gen.41.5|o
הַמַּעֲשֶׂה|the deed|Gen.44.15|n
יוּכְלוּן|they were able|Gen.43.32|a
וַיְמַלְאוּ|and people filled|Gen.42.25|a
יַעֲנֶה|he will answer|Gen.41.16|a
וַיִּגְּשׁוּ|and they approached|Gen.43.19|a
לַחֲמֹרוֹ|to his donkey|Gen.42.27|n
בַּחֲלֹמִי|in my dream|Gen.41.17|n
וַתִּרְעֶינָה|and they grazed|Gen.41.2|a
וּמְעַט|and a little of|Gen.43.11|n
וְהָרָעָב|and the famine|Gen.41.56|n
הֲרֵעֹתֶם|did you do harm|Gen.43.6|a
וְחָכָם|and wise|Gen.41.33|o
בְּאַמְתְּחֹתֵינוּ|in our sacks|Gen.43.18|n
אַמְתְּחֹתֵינוּ|our sacks|Gen.43.21|n
קָשׁוֹת|harsh|Gen.42.7|o
דַּקּוֹת|thin|Gen.41.6|o
הַשִׁבֳּלִים|the ears of grain|Gen.41.24|n
צֹמְחוֹת|springing up|Gen.41.6|o
נָבוֹן|discerning|Gen.41.33|o
נַחֵשׁ|indeed|Gen.44.5|o
יְנַחֵשׁ|he practices divination|Gen.44.5|a
בְּרִיאוֹת|fat|Gen.41.5|o
הַקָּדִים|the east wind|Gen.41.27|n
שַׂקּוֹ|his sack|Gen.42.25|n
בַּצָּהֳרָיִם|at noon|Gen.43.16|n
חָלִילָה|far be it|Gen.44.7|o
הָרַקּוֹת|thin|Gen.41.20|o
שְׁדֻפוֹת|scorched of|Gen.41.23|o
בָּאָחוּ|among the reed|Gen.41.2|n
רַעֲבוֹן|the hunger of|Gen.42.19|n
וּפַרְעֹה|and Pharaoh|Gen.41.1|o
אֲדֹנֶיךָ|your master|Gen.44.8|n
וְחָטָאתִי|and I will be culpable|Gen.43.9|a
בְּלַיְלָה|in a night|Gen.41.11|n
חָזַק|it was severe|Gen.41.57|a
שִׂמְלֹתָיו|his clothes|Gen.41.14|n
עָנְיִי|my affliction|Gen.41.52|n
שֵׂיבָתִי|my gray hair|Gen.42.38|n
כְּחוֹל|like the sand of|Gen.41.49|n
תָּלָה|he hanged|Gen.41.13|a
וַיְחַפֵּשׂ|and he searched|Gen.44.12|a
נְכֹאת|spice|Gen.43.11|n
כֻּלָּנָה|all of them|Gen.42.36|n
נֹאמַר|will we say|Gen.44.16|a
נִהְיֶה|we will be|Gen.44.9|a
הָאֲרָצוֹת|the lands|Gen.41.54|n
וָהוּא|and he|Gen.41.11|o
בָּאוֹת|about to come|Gen.41.29|o
הַבָּאֹת|that are coming|Gen.41.35|o
הָבִיאוּ|take|Gen.42.19|a
הֲבִיאֹתִיו|I have brought him|Gen.43.9|a
הוּבְאוּ|they were brought|Gen.43.18|a
מוּבָאִים|being brought|Gen.43.18|o
וַיָּבִיאּוּ|and they brought|Gen.43.26|a
נְדַבֵּר|will we speak|Gen.44.16|a
וַאֲבִיהֶם|and their father|Gen.42.35|n
תִּתְרָאוּ|are you looking at one another|Gen.42.1|a
וְיִקַּח|so he may fetch|Gen.42.16|o
קָחוּ|take|Gen.43.13|a
וְלָקַחַת|and to take|Gen.43.18|o
כָּזֶה|like this one|Gen.41.38|o
הָאֹכְלִים|who were eating|Gen.43.32|o
לְמִצְרַיִם|to Egypt|Gen.41.56|p
תָּמִית|you will kill|Gen.42.37|a
כְּדִבְרֵיכֶם|according to your words|Gen.44.10|n
שָׁמָעְנוּ|we listened|Gen.42.21|a
הָעֹלֹת|that were coming up|Gen.41.27|o
שִׁלְחוּ|send|Gen.42.16|a
שִׁלְחָה|send|Gen.43.8|a
שֻׁלְּחוּ|they were sent off|Gen.44.3|a
לְשֶׁבַע|for seven|Gen.41.36|o
כֶּן|so|Gen.44.10|o
וּלְהָשִׁיב|and to return|Gen.42.25|o
הוּשַׁב|it has been returned|Gen.42.28|a
אֲשִׁיבֶנּוּ|I will bring him back|Gen.42.37|a
שַׁבְנוּ|we have returned|Gen.43.10|a
תָּשִׁיבוּ|you will take back|Gen.43.12|a
הַשָּׁב|which returned|Gen.43.18|o
וַנָּשֶׁב|and we have brought back|Gen.43.21|a
הֱשִׁיבֹנוּ|we brought back|Gen.44.8|a
מֵעֲבָדֶיךָ|of your servants|Gen.44.9|n
הוֹדִיעַ|has made know|Gen.41.39|o
הָעִירָה|to the city|Gen.44.13|n
בֵּינֹתָם|between them|Gen.42.23|o
וְשָׁמָרוּ|and they will keep|Gen.41.35|a
כַּסְפִּי|my silver|Gen.42.28|n
כַּסְפְּכֶם|your silver|Gen.43.23|n
וְקוּמוּ|and arise|Gen.43.13|a
וְיַפְקֵד|and let him appoint|Gen.41.34|a
וּמַה|and what?|Gen.44.16|o
וַיַּעְבֹר|and he passed|Gen.41.46|a
וַיִּמָּצֵא|and it was found|Gen.44.12|a
בַּגָּדוֹל|with the old|Gen.44.12|o
בִּכְלֵיכֶם|in your vessels|Gen.43.11|n
וְרָעוֹת|and displeasing of|Gen.41.19|o
וְהָרָעוֹת|and displeasing|Gen.41.20|o
וְהָרָעֹת|and displeasing|Gen.41.27|o
וִחְיוּ|and live|Gen.42.18|a
רְדוּ|go down|Gen.42.2|a
נֵרֵד|we will go down|Gen.43.5|a
הוֹרִידוּ|bring down|Gen.43.7|a
יָרַדְנוּ|we came down|Gen.43.20|a
הוֹרַדְנוּ|we have brought down|Gen.43.22|a
בְּעָמְדוֹ|when he stood|Gen.41.46|o
לַלָּחֶם|for food|Gen.41.55|n
וַיִּירָאוּ|and they were afraid|Gen.42.35|a
הַטֹּבוֹת|good|Gen.41.24|o
סְבִיבֹתֶיהָ|around it|Gen.41.48|n
תֶּחֶטְאוּ|you sin|Gen.42.22|a
וַתֵּרֶב|and it was great|Gen.43.34|a
וּלְהִתְנַפֵּל|and to throw himself|Gen.43.18|o
לְשַׂר|of the commander of|Gen.41.12|n
הָרִאשֹׁנוֹת|former|Gen.41.20|o
וַנַגֶּד|and we told|Gen.43.7|a
הַזָּקֵן|old|Gen.43.27|o
וַיִּרְחֲצוּ|and they washed|Gen.43.24|a
וַתִּכְלֶינָה|and they came to an end|Gen.41.53|a`,
`עַל|on|Gen.45.14|o
פְּנֵי|the face of|Gen.44.26|n
וַיַּרְא|and he saw|Gen.45.27|a
בָּהּ|in it|Gen.47.27|o
וַיָּבֹא|and he went|Gen.47.1|a
אֶחָיו|his brothers|Gen.44.33|n
בֵּיתוֹ|his household|Gen.45.8|n
צֹאן|sheep|Gen.46.32|n
אֵלָי|to me|Gen.44.21|o
הַשֵּׁנִית|second|Gen.47.18|o
שִׁמְעוֹן|Shimon|Gen.46.10|p
אֲחִיכֶם|your brother|Gen.44.23|n
בָּאוּ|they have come|Gen.45.16|a
עֲבָדִים|slaves|Gen.47.19|n
הַקָּטֹן|young|Gen.44.23|o
עַבְדְּךָ|your servant|Gen.44.18|n
אָשֵׁר|Asher|Gen.46.17|p
מִצְרָיְמָה|to Egypt|Gen.45.4|p
גְּדֹלָה|great|Gen.45.7|o
יֶשׁ|there|Gen.44.20|o
יָכְלוּ|they were able|Gen.45.3|a
וַיָּבִיאוּ|and they brought|Gen.47.17|a
זָקֵן|old|Gen.44.20|o
וּנְתַתֶּם|and you will give|Gen.47.24|a
נָמוּת|we will die|Gen.47.19|a
חָי|alive|Gen.45.28|o
בְּכֹר|the firstborn of|Gen.46.8|n
מִקְנֶה|livestock|Gen.46.32|n
מִקְצֵה|from the end of|Gen.47.21|n
פָּנֶיךָ|your face|Gen.46.30|n
בֵּיתָה|to the house of|Gen.47.14|n
אָחִינוּ|our brother|Gen.44.26|n
הָבָה|give|Gen.47.15|a
שָׂדֵהוּ|his field|Gen.47.20|n
אַדְמַת|the land of|Gen.47.20|n
בָּר|grain|Gen.45.23|n
בִּימֵי|in the days of|Gen.47.9|n
וַיִּשְׁמְעוּ|and they heard|Gen.45.2|a
צַוָּארָיו|his neck|Gen.45.14|n
אָסוֹן|harm|Gen.44.29|n
קֹלוֹ|his voice|Gen.45.2|n
אִשְׁתִּי|my wife|Gen.44.27|n
אֲבִיאֶנּוּ|I will bring him|Gen.44.32|a
בָּתֵּיכֶם|your households|Gen.45.18|n
וּבִנְיָמִן|and Binyamin|Gen.45.14|p
רְכוּשָׁם|their possession|Gen.46.6|n
וַיִּיטַב|and it was good|Gen.45.16|a
וְצֹאנָם|and their flock|Gen.46.32|n
וּבְקָרָם|and their herd|Gen.46.32|n
לַדָּרֶךְ|for the journey|Gen.45.21|n
וְנִחְיֶה|so we may live|Gen.47.19|o
וְהוֹרַדְתֶּם|and you will cause to go down|Gen.44.29|a
לְרָחֵל|to Rachel|Gen.46.25|p
זְבָחִים|sacrifices|Gen.46.1|n
וַיִּזְבַּח|and he sacrificed|Gen.46.1|a
צֵדָה|provision|Gen.45.21|n
וּבֹאוּ|and come|Gen.45.18|a
לְאָבִי|to my father|Gen.44.32|n
וּלְאָבִיו|and to his father|Gen.45.23|n
רְאִיתִיו|I have seen him|Gen.44.28|a
רֹאוֹת|seeing|Gen.45.12|o
בְּבָתֵּיכֶם|in your households|Gen.47.24|n
אֵלְכָה|I will go|Gen.45.28|o
לֶעָרִים|to the cities|Gen.47.21|n
וְשַׂמְתָּם|and you will appoint them|Gen.47.6|a
הַנִּמְצָא|which was found|Gen.47.14|o
וְצֹאנְךָ|and your sheep|Gen.45.10|n
וּבְקָרְךָ|and your cattle|Gen.45.10|n
וְאַדְמָתֵנוּ|and our land|Gen.47.18|n
אַדְמָתֵנוּ|our land|Gen.47.19|n
וְהָאֲדָמָה|and the land|Gen.47.19|n
בְּרָעָה|in calamity|Gen.44.29|n
וְרָעִים|and displeasing|Gen.47.9|o
לָרֶדֶת|to go down|Gen.44.26|o
בַּלֶּחֶם|with food|Gen.47.17|n
וְאַגִּידָה|and I will tell|Gen.46.31|o
וּבְמִקְנֵה|and for the livestock of|Gen.47.17|n
לַעֲנוֹת|to answer|Gen.45.3|o
חֹק|an allowance|Gen.47.22|n
מְכַרְתֶּם|you sold|Gen.45.4|a
קָצֵהוּ|its end|Gen.47.21|n
שְׂמָלֹת|clothes|Gen.45.22|n
לְהוֹרֹת|to show|Gen.46.28|o
חֲמִישִׁית|a fifth|Gen.47.24|o
גֹּשְׁנָה|to Goshen|Gen.46.28|p
בַּסּוּסִים|for the horses|Gen.47.17|n
עֲגָלוֹת|carts|Gen.45.19|n
תָּחֹס|it look with regret|Gen.45.20|a
בְּמֵיטַב|in the best of|Gen.47.6|n
בְּמַרְאֹת|in the visions of|Gen.46.2|n
נִבְהֲלוּ|they were terrified|Gen.45.3|a
אָפֵס|it has come to an end|Gen.47.15|a
וּמֵאֶרֶץ|and from the land of|Gen.47.15|n
הֵבִיא|he brought|Gen.46.7|a
שֻׁבוּ|go back|Gen.44.25|a
נֹשְׂאִים|carrying|Gen.45.23|o
הַפָּעַם|this time|Gen.46.30|n
לְלֵאָה|to Leah|Gen.46.18|p
שָׁאַל|he asked|Gen.44.19|a
שִׁבְרוּ|buy|Gen.44.25|a
וַיְנַשֵּׁק|and he kissed|Gen.45.15|a
זְקֻנִים|old age|Gen.44.20|n
בְּיָגוֹן|in sorrow|Gen.44.31|n
וְלַאֲשֶׁר|and for who|Gen.47.24|o
וְאֹמְרָה|and I will say|Gen.46.31|o
וְנִהְיֶה|so we may be|Gen.47.19|o
וְהָיִינוּ|and we will be|Gen.47.25|a
וְאֶרֶץ|and the land of|Gen.47.13|n
וּבְאֶרֶץ|and in the land of|Gen.47.14|n
כְּבֹאִי|when I come|Gen.44.30|o
יְדַבֶּר|may he speak|Gen.44.18|a
לְאָב|to a father|Gen.45.8|n
אֲבוֹתֵינוּ|our fathers|Gen.47.3|n
כִּרְאוֹתוֹ|when he sees|Gen.44.31|o
וְאֶרְאֶנּוּ|so I may see him|Gen.45.28|o
רְאוֹתִי|I have seen|Gen.46.30|o
הַיָּדֹת|the hands|Gen.47.24|n
וְאִכְלוּ|and eat|Gen.45.18|a
וְלֶאֱכֹל|and to eat|Gen.47.24|o
וּבֵיתְךָ|and your household|Gen.45.11|n
וְלִנְשֵׁיכֶם|and for your wives|Gen.45.19|n
נְשֵׁיהֶם|their wives|Gen.46.5|n
אָמוּתָה|let me die|Gen.46.30|o
מֵאִתִּי|from with me|Gen.44.28|o
וְאָחִיו|and his brother|Gen.44.20|n
וְאָחִינוּ|and our brother|Gen.44.26|n
וְאַחַי|and my brothers|Gen.47.1|n
צֻוֵּיתָה|you are commanded|Gen.45.19|a
נִשְׁמַע|it was heard|Gen.45.16|a
עֵינִי|my eye|Gen.44.21|n
וְעֵינְכֶם|and your eye|Gen.45.20|n
כְּפַרְעֹה|as Pharaoh|Gen.44.18|o
וְנַפְשׁוֹ|and his life|Gen.44.30|n
וּבְנוֹתָיו|and his daughters|Gen.46.15|n
עָלִינוּ|we went up|Gen.44.24|a
יַעַל|let him go up|Gen.44.33|a
וַיִּשְׁלָחֵנִי|and he sent me|Gen.45.7|a
שְׁלַחְתֶּם|you sent|Gen.45.8|a
וַעֲלוּ|and go up|Gen.45.9|a
אַעַלְךָ|I will bring you up|Gen.46.4|a
יֵשֶׁב|let him remain|Gen.44.33|a
הוֹשֵׁב|cause to dwell|Gen.47.6|a
וַיּוֹשֵׁב|and he caused to dwell|Gen.47.11|a
בְּעַבְדֶּךָ|on your servant|Gen.44.18|n
כְּזֹאת|according to this|Gen.45.23|o
בְּהִתְוַדַּע|when made himself known|Gen.45.1|o
וּנְשָׂאתֶם|and you will carry|Gen.45.19|a
נֹשְׂאֹת|carrying|Gen.45.23|o
וְאָשִׂימָה|so let me set|Gen.44.21|o
וַיְשִׂימֵנִי|and he has appointed me|Gen.45.8|a
שָׂמַנִי|he has appointed me|Gen.45.9|a
אֲשִׂימְךָ|I will make you|Gen.46.3|a
חַיַּי|my life|Gen.47.9|n
כַּמָּה|how many?|Gen.47.8|o
הֶעֱבִיר|he brought in|Gen.47.21|a
יִמְצָא|it will find|Gen.44.34|a
לַצֹּאן|for the sheep|Gen.47.4|n
לְזֶרַע|to the seed of|Gen.47.24|n
וְהַקֹּל|and the sound|Gen.45.16|n
תִּוָּרֵשׁ|you should become impoverished|Gen.45.11|a
כְּלֵיכֶם|your things|Gen.45.20|n
אַדְמַתְכֶם|your land|Gen.47.23|n
בָּרָע|on the calamity|Gen.44.34|o
וְעוֹד|and still|Gen.45.6|o
וּלְהַחֲיוֹת|and to preserve alive|Gen.45.7|o
וַתְּחִי|and it lived|Gen.45.27|a
הֶחֱיִתָנוּ|you have preserved alive us|Gen.47.25|a
וְיָרַדְנוּ|and we will go down|Gen.44.26|a
רְדָה|come down|Gen.45.9|a
מֵרְדָה|from going down|Gen.46.3|o
וָלֶחֶם|and food|Gen.45.23|n
בַּלָּחֶם|for food|Gen.47.19|n
וָשֵׁשׁ|and six|Gen.46.26|o
וַנַּגֶּד|and we told|Gen.44.24|a
וְהִגַּדְתֶּם|and you will tell|Gen.45.13|a
מִקְנֵיכֶם|your livestock|Gen.47.16|n
בְּמִקְנֵיכֶם|for your livestock|Gen.47.16|n
וְעֶשֶׂר|and ten|Gen.45.23|n
חֻקָּם|their allowance|Gen.47.22|n
לְחֹק|to a statute|Gen.47.26|n
גְּשׁוּ|draw near|Gen.45.4|a
וַיִּגָּשׁוּ|and they drew near|Gen.45.4|a`,
`הַזֶּה|this|Gen.48.15|o
וַיֹּאמְרוּ|and they said|Gen.50.11|a
אָבִיו|his father|Gen.48.9|n
רַק|only|Gen.50.8|o
וַיְחִי|and he lived|Gen.47.28|a
הַגּוֹיִם|the nations|Gen.48.19|n
רֹאשׁוֹ|his head|Gen.48.18|n
וְשֵׁם|and the name of|Gen.48.16|n
שְׁנֵים|two|Gen.49.28|o
יַד|the hand of|Gen.48.17|n
מִצְרַיְמָה|to Egypt|Gen.48.5|p
עָלַי|on me|Gen.48.7|o
בְּקֶרֶב|in the midst of|Gen.48.16|n
גֹּשֶׁן|Goshen|Gen.50.8|p
נִרְאָה|he appeared|Gen.48.3|a
מִקְנֵה|the livestock of|Gen.49.32|n
אַחַד|one|Gen.48.22|o
עֲלֵי|on|Gen.49.17|o
אֲבִיכֶם|your father|Gen.49.2|n
רַגְלָיו|his feet|Gen.49.10|n
אֲחֵי|the brothers of|Gen.50.15|n
אַחִים|brothers|Gen.49.5|n
לְזַרְעֲךָ|to your offspring|Gen.48.4|n
שָׁמַיִם|heaven|Gen.49.25|n
וַיִּשַּׁק|and he kissed|Gen.48.10|a
בִּרְכֹת|the blessings of|Gen.49.25|n
וּבֵית|and the household of|Gen.50.8|n
בִּשְׂדֵה|in the field of|Gen.49.29|n
יִשְׁכֹּן|he will dwell|Gen.49.13|a
לַאֲחֻזַּת|to a possession of|Gen.49.30|n
זַרְעֶךָ|your offspring|Gen.48.11|n
וַיֶּאֱסֹף|and he gathered|Gen.49.33|a
אֲבֹתַי|my ancestors|Gen.47.30|n
הֶרְאָה|he has shown|Gen.48.11|a
יִפְקֹד|he will visit|Gen.50.24|a
יְמִינְךָ|your right|Gen.48.18|n
קָנָה|he bought|Gen.49.30|a
וְהַמְּעָרָה|and the cave|Gen.49.32|n
חָמָס|violence|Gen.49.5|n
לְיוֹסֵף|to Yosef|Gen.48.1|p
שִׂים|put|Gen.47.29|a
אִמְרֵי|the words of|Gen.49.21|n
בְּאַחֲרִית|at the end of|Gen.49.1|n
וְאוּלָם|and but|Gen.48.19|o
קָבְרוּ|people buried|Gen.49.31|a
וְאֶחָיו|and his brothers|Gen.50.8|n
בְּיַעֲקֹב|in Yaakov|Gen.49.7|p
וְחַטָּאתָם|and their sin|Gen.50.17|n
יְבָרֵךְ|may he bless|Gen.48.16|a
וַיַּעַבְרוּ|and they passed|Gen.50.4|a
לִקְבֹּר|to bury|Gen.50.7|o
יָשִׁית|he will put|Gen.48.17|a
אֲתֹנוֹ|his donkey|Gen.49.11|n
וַיְמָאֵן|and he refused|Gen.48.19|a
קָבֶר|a burial site|Gen.49.30|n
רֹבֵץ|lying down|Gen.49.14|o
וְעֵינֵי|and the eyes of|Gen.48.10|n
יֻלְּדוּ|they were born|Gen.50.23|a
הִנֶּנּוּ|we here|Gen.50.18|o
וְלֵוִי|and Levi|Gen.49.5|p
מוֹתוֹ|his death|Gen.50.16|n
אֲחֵיהֶם|their brothers|Gen.48.6|n
וְשִׁמְעוּ|and listen|Gen.49.2|a
עָלִיתָ|you went up|Gen.49.4|a
וְאָשׁוּבָה|and I will return|Gen.50.5|o
יָסוּר|it will depart|Gen.49.10|a
וָעֶשֶׂר|and ten|Gen.50.22|n
חֲמֹר|a donkey of|Gen.49.14|n
תִּקְבְּרֵנִי|you bury me|Gen.47.29|a
עָזְבוּ|they left|Gen.50.8|a
יְמִינוֹ|his right|Gen.48.14|n
לְאֶפְרַיִם|of Efrayim|Gen.50.23|p
פֹּרָת|a fruit-bearer|Gen.49.22|o
יִגְדַּל|he will become great|Gen.48.19|a
וְרֵאשִׁית|and the beginning of|Gen.49.3|n
נָחָשׁ|a snake|Gen.49.17|n
נְזִיר|the prince of|Gen.49.26|n
וְיֶתֶר|and the excellence of|Gen.49.3|n
פֶּשַׁע|the transgression of|Gen.50.17|n
עָז|power|Gen.49.3|n
הַמִּטָּה|the bed|Gen.48.2|n
וּלְקָדְקֹד|and to the scalp|Gen.49.26|n
וַיַּחַנְטוּ|and they embalmed|Gen.50.2|a
לְחוֹף|to the coast of|Gen.49.13|n
כָּרַע|he bows down|Gen.49.9|a
אָנָּא|we beg you|Gen.50.17|o
תֹּאמְרוּ|you will say|Gen.50.17|a
וּנְתַתִּיךָ|and I will make you|Gen.48.4|a
בְּדַבְּרָם|when they spoke|Gen.50.17|o
לְהַחֲיֹת|to preserve alive|Gen.50.20|o
בְּכֹרִי|my firstborn|Gen.49.3|n
וַיִּמְלְאוּ|and they were completed|Gen.50.3|a
לְאַפָּיו|to his face|Gen.48.12|n
לִקְהַל|a company of|Gen.48.4|n
עַצְמֹתַי|my bones|Gen.50.25|n
וַיֵּרַע|and it was displeasing|Gen.48.17|a
קֶבֶר|a burial site|Gen.50.13|n
שָׁלָל|plunder|Gen.49.27|n
וּכְלָבִיא|and like a lion|Gen.49.9|n
לֵאמוֹר|saying|Gen.48.20|o
תִּהְיֶין|may they be|Gen.49.26|a
עֲשֹׂה|to act|Gen.50.20|o
הַנֹּתֵן|the utters|Gen.49.21|o
בֹּאִי|I came|Gen.48.5|o
בְּבֹאִי|when I came|Gen.48.7|o
אֲבֹתָי|my fathers|Gen.49.29|n
רְאֹה|to see|Gen.48.11|o
קָחֶם|fetch them|Gen.48.9|a
מִידֵי|from the hands of|Gen.49.24|n
הִתְהַלְּכוּ|they walked about|Gen.48.15|a
לְצַוֹּת|to command|Gen.49.33|o
צִוָּם|he had commanded them|Gen.50.12|a
וַיְצַוּוּ|and they commanded|Gen.50.16|a
עָיִן|a spring|Gen.49.22|n
כַּמַּיִם|like water|Gen.49.4|n
הַנּוֹלָדִים|who were born|Gen.48.5|o
הוֹלַדְתָּ|you have fathered|Gen.48.6|a
וְהַעֲלִתֶם|and you will bring up|Gen.50.25|a
יִקָּרְאוּ|they will be called|Gen.48.6|a
וְיִקָּרֵא|and may it be called|Gen.48.16|o
וּנְשָׂאתַנִי|and you will carry me|Gen.47.30|a
וּבְדַם|and in the blood of|Gen.49.11|n
יְשִׂמְךָ|may he make you|Gen.48.20|a
וַאֲבָרֲכֵם|so I may bless them|Gen.48.9|o
וַיְבָרֲכֵם|and he blessed them|Gen.48.20|a
וִיבָרְכֶךָּ|and he will bless you|Gen.49.25|o
מֵעוֹדִי|from my duration|Gen.48.15|o
לְטֹבָה|for good|Gen.50.20|n
וְלָעֶרֶב|and to the evening|Gen.49.27|n
בְּנַחֲלָתָם|in their inheritance|Gen.48.6|n
הִשְׁבִּיעַנִי|he made swear an oath me|Gen.50.5|a
הִשְׁבִּיעֶךָ|he made swear you|Gen.50.6|a
וַיַּשְׁבַּע|and he made to swear an oath|Gen.50.25|a
וְהִרְבִּיתִךָ|and I will multiply you|Gen.48.4|a
וְשָׁכַבְתִּי|and I will lie down|Gen.47.30|a
יִמְלְאוּ|they were completed|Gen.50.3|a
לְהָסִיר|to remove|Gen.48.17|o
בְּאַפָּם|in their anger|Gen.49.6|n
אַפָּם|their anger|Gen.49.7|n
הֵאָסְפוּ|gather yourselves|Gen.49.1|a
נֶאֱסָף|about to be gathered|Gen.49.29|o
מִיהוּדָה|from Yehudah|Gen.49.10|p
יִשְׁתַּחֲוּוּ|they will bow down|Gen.49.8|a`,
`כָּל|all|Exo.1.14|n
לָכֶם|to you|Exo.3.16|o
אַבְרָהָם|Avraham|Exo.2.24|p
זָהָב|gold|Exo.3.22|n
הָהָר|the mountain|Exo.3.12|n
וְאָמַרְתָּ|and you will say|Exo.3.16|a
בָּאֵשׁ|with fire|Exo.3.2|n
שְׁלֹשָׁה|three|Exo.2.2|o
רְאוּבֵן|Reuven|Exo.1.2|p
הַמַּיִם|the waters|Exo.4.9|n
מִתּוֹךְ|from the middle of|Exo.3.2|n
וְלָקַחְתָּ|and you will take|Exo.4.9|a
שִׁבְעִים|seventy|Exo.1.5|o
עַמִּי|my people|Exo.3.7|n
עֲלֵיכֶם|on you|Exo.5.21|o
עֲבָדֶיךָ|your servants|Exo.5.16|n
הַגָּדֹל|great|Exo.3.3|o
חָלָב|milk|Exo.3.8|n
וַתֵּרֶא|and she saw|Exo.2.2|a
הַיֶּלֶד|the child|Exo.2.3|n
וְיַעֲקֹב|and Yaakov|Exo.3.16|p
מְקוֹם|the place of|Exo.3.8|n
בַּיָּמִים|in the days|Exo.2.11|n
מַדּוּעַ|why?|Exo.1.18|o
בְּקֹלוֹ|to his voice|Exo.5.2|n
וּבָאתָ|and you will go|Exo.3.18|a
לִקְרַאת|to meet|Exo.4.27|o
יַאֲמִינוּ|they will believe|Exo.4.1|a
לָחֶם|food|Exo.2.20|n
רֵיקָם|empty|Exo.3.21|o
אָמְרָה|she said|Exo.4.26|a
לְשָׁלוֹם|to peace|Exo.4.18|n
לָהֶן|to them|Exo.1.18|o
עִוֵּר|blind|Exo.4.11|o
עַמֶּךָ|your people|Exo.5.16|n
עַבְדֶּךָ|your servant|Exo.4.10|n
בְּלִבּוֹ|in his heart|Exo.4.14|n
לִקְרָאתָם|to meet them|Exo.5.20|o
וַיִּפֶן|and he turned|Exo.2.12|a
הַסְּנֶה|the bush|Exo.3.2|n
אַחַי|my relatives|Exo.4.18|n
וַיַּשְׁקְ|and he watered|Exo.2.17|a
וַיֵּדַע|and he knew|Exo.2.25|a
אֵם|the mother of|Exo.2.8|n
בֹּעֵר|burning|Exo.3.2|o
נִצָּבִים|standing|Exo.5.20|o
הַיָּלֶד|the child|Exo.2.7|n
שֹׁטְרֵי|foremen of|Exo.5.14|o
תִּגְרְעוּ|you will diminish|Exo.5.8|a
אֹמְרִים|saying|Exo.5.16|o
וַתָּבֹאנָה|and they went|Exo.2.18|a
וַתֵּרֶד|and she went down|Exo.2.5|a
מַעֲשֵׂיכֶם|your work|Exo.5.13|n
הָאֹת|the sign|Exo.4.8|n
רֹעֶה|pasturing|Exo.3.1|o
וַיִּגְדַּל|and he grew up|Exo.2.11|a
וַיְבַקֵּשׁ|and he sought|Exo.2.15|a
כִּתְמוֹל|as yesterday|Exo.5.7|n
וְאָמַרְתִּי|and I will say|Exo.3.13|a
יֹצְאֵי|came out of|Exo.1.5|o
וְעִם|and with|Exo.4.15|o
וִיהוּדָה|and Yehudah|Exo.1.2|p
וְאָשֵׁר|and Asher|Exo.1.4|p
הַבֵּן|son|Exo.1.22|n
וַתֹּאמַרְןָ|and they said|Exo.1.19|a
וַיּוֹצִאָהּ|and he brought it out|Exo.4.6|a
נֵלֲכָה|let us go|Exo.3.18|o
וְשָׁמְעוּ|and they will listen|Exo.3.18|a
אֶשְׁמַע|I will listen|Exo.5.2|a
מִמֵּימֵי|some of the water of|Exo.4.9|n
שְׁלָחוֹ|he had sent him|Exo.4.28|a
תִּקְרַב|you draw near|Exo.3.5|a
וְקָרָאתִי|and will I call?|Exo.2.7|a
וַתָּשֶׂם|and she put|Exo.2.3|a
שָׂמְךָ|did he appoint you|Exo.2.14|a
לְמַטֶּה|a staff|Exo.4.4|n
לְקֹלֶךָ|to your voice|Exo.3.18|n
מַכֶּה|striking|Exo.2.11|o
תַּכֶּה|are you striking|Exo.2.13|a
וַתְּחַיֶּיןָ|and they let live|Exo.1.17|a
וְנִזְבְּחָה|and let us sacrifice|Exo.3.18|o
נִזְבְּחָה|let us sacrifice|Exo.5.8|o
בֹּכֶה|crying|Exo.2.6|o
לְנָחָשׁ|a snake|Exo.4.3|n
תְּמוֹל|yesterday|Exo.5.8|n
הַלְּבֵנִים|the bricks|Exo.5.7|n
יִפְרֹץ|it spread|Exo.1.12|a
נֹגְשֵׂי|taskmasters of|Exo.5.10|o
בְּסִבְלֹתָם|with their forced labor|Exo.1.11|n
חֲתַן|a bridegroom of|Exo.4.25|n
וַיִּפְגְּשֵׁהוּ|and he met him|Exo.4.24|a
וַיַּעַצְמוּ|and they became mighty|Exo.1.7|a
לִלְבֹּן|to make bricks|Exo.5.7|o
חֵרֵשׁ|deaf|Exo.4.11|o
לַהֲלֹךְ|to go|Exo.3.19|o
וְאֶשְׁלָחֲךָ|and I will send you|Exo.3.10|o
בְּכֹרֶךָ|your firstborn|Exo.4.23|n
לְהַשְׁקוֹת|to water|Exo.2.16|o
צֹעֲקִים|crying out|Exo.5.8|o
וַיִּצְעֲקוּ|and they cried out|Exo.5.15|a
וַיִּבְרַח|and he fled|Exo.2.15|a
לְבֵנִים|bricks|Exo.5.18|n
וַיִּפְגְּעוּ|and they met|Exo.5.20|a
הַיַּבָּשָׁה|the dry ground|Exo.4.9|n
וַיִּנְהַג|and he drove|Exo.3.1|a
וַיִּקְּדוּ|and they bowed low|Exo.4.31|a
בַּמָּלוֹן|at the lodging place|Exo.4.24|n
הֲלֹם|here|Exo.3.5|o
אֲלֵהֶן|to them|Exo.1.19|o
לְבֵן|a son|Exo.2.10|n
עֲשִׂיתֶן|have you done|Exo.1.18|a
וַעֲשִׂיתָם|and you will do them|Exo.4.21|a
נִתָּן|given|Exo.5.16|o
יִנָּתֵן|it will be given|Exo.5.18|a
תִּתֵּנּוּ|you will give|Exo.5.18|a
וַתְּבִאֵהוּ|and she took him|Exo.2.10|a
דַּבֶּרְךָ|speaking you|Exo.4.10|o
אֲבוֹתֵיכֶם|your ancestors|Exo.3.13|n
וּרְאִיתֶן|and you will look|Exo.1.16|a
וַתִּרְאֵהוּ|and she saw him|Exo.2.6|a
וְרָאֲךָ|and he will see you|Exo.4.14|a
וַתִּקָּחֶהָ|and she fetched it|Exo.2.5|a
וְהוֹצֵא|and bring out|Exo.3.10|a
אוֹצִיא|I will bring out|Exo.3.11|a
בְּהוֹצִיאֲךָ|when you bringing out|Exo.3.12|o
אֻכָּל|consumed|Exo.3.2|o
וּבֵיתוֹ|and his household|Exo.1.1|n
בֵּיתָהּ|her house|Exo.3.22|n
הֹלְכֹת|walking|Exo.2.5|o
לֵכִי|go|Exo.2.8|a
הֵילִיכִי|take|Exo.2.9|a
תֵּלֵכוּן|you will go|Exo.3.21|a
וַהֲמִתֶּן|and you will kill|Exo.1.16|a
הֲמִיתוֹ|to kill him|Exo.4.24|o
וּלְכֹהֵן|and to the kohen of|Exo.2.16|n
בְּדִבְרֵי|to the words of|Exo.5.9|n
בִּשְׁמֶךָ|in your name|Exo.5.23|n
בְּיַלֶּדְכֶן|when you assist as midwife|Exo.1.16|o
וְיָלָדוּ|and they give birth|Exo.1.19|a
הַבַּת|daughter|Exo.1.22|n
לְבַת|to the daughter of|Exo.2.10|n
וְעָלָה|and it will go up|Exo.1.10|a
וּלְהַעֲלֹתוֹ|and to bring it up|Exo.3.8|o
שְׁלַחְתִּיךָ|I sent you|Exo.3.12|a
אַעֲלֶה|I will bring up|Exo.3.17|a
תִּשְׁלָח|you will send|Exo.4.13|a
לְשַׁלְּחוֹ|to let him go|Exo.4.23|o
אֲשַׁלֵּחַ|I will let go|Exo.5.2|a
שְׁלַחְתָּנִי|did you send me|Exo.5.22|a
יְשַׁלְּחֵם|he will let them go|Exo.6.1|a
קִרְאֶן|invite|Exo.2.20|a
שָׁבָה|it had turned back|Exo.4.7|a
שֻׁב|return|Exo.4.19|a
לְדֵעָה|to know|Exo.2.4|o
יָשׂוּם|does he make|Exo.4.11|a
כִּבְשָׂרוֹ|like his flesh|Exo.4.7|n
חַיֵּיהֶם|their lives|Exo.1.14|n
פָּקַדְתִּי|I have observed|Exo.3.16|a
פִּיהוּ|his mouth|Exo.4.15|n
לְפֶה|a mouth|Exo.4.16|n
תִּמְצָאוּ|you will find|Exo.5.11|a
צֹאנָם|their flock|Exo.2.17|n
וַיַּעֲבִדוּ|and they compelled to labor|Exo.1.13|a
תַּעַבְדוּן|you will serve|Exo.3.12|a
וְיַעַבְדֵנִי|so he may serve me|Exo.4.23|o
לָאָדָם|of person|Exo.4.11|n
לְקֹל|to the voice of|Exo.4.8|n
וַיֻּכּוּ|and they were struck|Exo.5.14|a
מֻכִּים|being struck|Exo.5.16|o
וָחָיָה|and she will live|Exo.1.16|a
עוֹמֵד|standing|Exo.3.5|o
מֵעֲבֹדַתְכֶם|from your labor|Exo.5.11|n
וַתִּירֶאןָ|and they feared|Exo.1.17|a
יָרְאוּ|they feared|Exo.1.21|a
וְחָטָאת|and you have sinned|Exo.5.16|n
וַתִּכְרֹת|and she cut off|Exo.4.25|a
וַיִּרֶב|and it increased|Exo.1.20|a
מִמַּעֲשָׂיו|from its work|Exo.5.4|n
הָרַבִּים|many|Exo.2.23|o
לְדֹר|to a generation|Exo.3.15|n
דֹּר|generation|Exo.3.15|n
רַגְלֶיךָ|your feet|Exo.3.5|n
בְּכַפּוֹ|in his hand|Exo.4.4|n
תֹּאסִפוּן|you will repeat|Exo.5.7|a
וַתְּמַלֶּאנָה|and they filled|Exo.2.16|a
אָסֻרָה|I will turn aside|Exo.3.3|o
וַתַּגַּע|and she made touch|Exo.4.25|a
חָקְכֶם|your prescribed portion|Exo.5.14|n
כַּלּוּ|complete|Exo.5.13|a
כִּלִּיתֶם|have you completed|Exo.5.14|a
וְהֵן|and here|Exo.4.1|o`,
`מִן|from|Exo.7.18|o
וַיִּקַּח|and he took|Exo.6.20|a
דִּבֶּר|he spoke|Exo.6.28|a
שֶׁבַע|seven|Exo.6.16|o
מִשְׁפְּחֹת|the clans of|Exo.6.14|n
וַתֵּלֶד|and she bore|Exo.6.20|a
יָדְךָ|your hand|Exo.7.19|n
לְפַרְעֹה|to Pharaoh|Exo.7.1|o
קַח|take|Exo.7.9|a
בְּהֵמָה|livestock|Exo.9.25|n
בְּךָ|on you|Exo.8.17|o
יָדַעְתִּי|I know|Exo.9.30|a
כָּבֵד|heavy|Exo.7.14|o
לָלֶכֶת|to go|Exo.8.24|o
מָחָר|tomorrow|Exo.8.25|n
לְכוּ|go|Exo.8.21|a
שַׁלַּח|let go|Exo.7.16|a
עֹמֵד|standing|Exo.8.18|o
עֲלֵהֶם|on them|Exo.9.19|o
וְאֶלְעָזָר|and Elazar|Exo.6.25|p
כָּמֹהוּ|like it|Exo.9.18|o
נָדָב|Nadav|Exo.6.23|p
תֵּדַע|you may know|Exo.8.6|a
גְּדֹלִים|great|Exo.6.6|o
מְלֹא|the fullness of|Exo.9.8|n
הַצְפַרְדְּעִים|the frogs|Exo.7.29|n
מִמֶּנִּי|from me|Exo.8.4|o
נִשְׁאַר|it remained|Exo.8.27|a
עֲפַר|the dust of|Exo.8.12|n
מִמָּחֳרָת|from next day|Exo.9.6|n
וּשְׁמֹנִים|and eighty|Exo.7.7|o
וַיֶּחֱזַק|and it was strong|Exo.7.13|a
בָּרָד|hail|Exo.9.18|n
הֶעָרֹב|the swarm|Exo.8.17|n
וְשַׂמְתִּי|and I will make|Exo.8.19|a
וְיָדְעוּ|and they will know|Exo.7.5|a
וְהִרְבֵּיתִי|and I will multiply|Exo.7.3|a
לְהוֹצִיא|to bring out|Exo.6.13|o
לְדָם|into blood|Exo.7.17|n
הַחַרְטֻמִּים|the magicians|Exo.8.14|n
מַטְּךָ|your staff|Exo.7.9|n
הַשְּׁחִין|the boil|Exo.9.11|n
לִשְׁתֹּת|to drink|Exo.7.24|o
אֹתֹתַי|my signs|Exo.7.3|n
מֵאַרְצוֹ|from his land|Exo.6.11|n
וְהוֹצֵאתִי|and I will bring out|Exo.6.6|a
לְמָחָר|to tomorrow|Exo.8.6|n
וְהַבָּרָד|and the hail|Exo.9.29|n
הַעְתִּירוּ|pray|Exo.8.4|a
חַרְטֻמֵּי|the magicians of|Exo.7.11|n
בְּלָטֵיהֶם|by their enchantments|Exo.7.22|n
כַּפָּיו|his hands|Exo.9.33|n
מֵאֵן|he has refused|Exo.7.14|a
הַבַּיְתָה|to the house|Exo.9.19|n
וַעֲבָדֶיךָ|and your servants|Exo.9.30|n
אֵינְךָ|not you|Exo.8.17|n
כַּפַּי|my hands|Exo.9.29|n
מֵאָז|from then|Exo.9.24|o
וַיֶּעְתַּר|and he prayed|Exo.8.26|a
פִּינְחָס|Pinchas|Exo.6.25|p
וּבְעַמֶּךָ|and on your people|Exo.7.28|n
וּבְעַמְּךָ|and on your people|Exo.7.29|n
וּמֵעַמּוֹ|and from his people|Exo.8.25|n
וּמִבָּתֶּיךָ|and from your houses|Exo.8.5|n
מִפַּרְעֹה|from Pharaoh|Exo.8.25|o
מֵימֵי|the waters of|Exo.7.19|n
וַאֲשַׁלְּחָה|and I will let go|Exo.8.4|o
שָׁלַחְתִּי|I stretched out|Exo.9.15|a
וְלַעֲבָדֶיךָ|and for your servants|Exo.8.5|n
וּבַעֲבָדֶיךָ|and on your servants|Exo.8.17|n
מֵעֲבָדָיו|from his servants|Exo.8.25|n
בַּמַּטֶּה|with the staff|Exo.7.17|n
בְּמַטֵּהוּ|with his staff|Exo.8.13|n
וּבַצֹּאן|and on the sheep|Exo.9.3|n
הַקֹּלוֹת|the thunder claps|Exo.9.29|n
תִּירְאוּן|you fear|Exo.9.30|a
וְסָר|and he will turn aside|Exo.8.25|a
נִזְבַּח|we will sacrifice|Exo.8.22|a
לְתֹלְדֹתָם|to their descendants|Exo.6.16|n
תִּשָּׁאַרְנָה|they will remain|Exo.8.5|a
וַיַּכְבֵּד|and he made heavy|Exo.8.28|a
וּבָרָד|and hail|Exo.9.23|n
וְהִתְיַצֵּב|and present yourself|Exo.8.16|a
הַשְׁכֵּם|rise early|Exo.8.16|a
פֹּרֵחַ|breaking out|Exo.9.9|o
הָרְשָׁעִים|the guilty|Exo.9.27|n
שְׁחִין|boil|Exo.9.10|n
עָרֹב|a swarm|Exo.8.18|n
הַיָּרֵא|the fearing|Exo.9.20|o
וְהַדָּגָה|and the fish|Exo.7.18|n
חֳמָרִם|heaps|Exo.8.10|n
לְתַנִּין|a serpent|Exo.7.9|n
הַכִּנָּם|the gnat|Exo.8.13|n
מִקְוֵה|the reservoir of|Exo.7.19|n
פִּיחַ|the soot of|Exo.9.8|n
אֲבַעְבֻּעֹת|blisters|Exo.9.9|n
וְהַפִּשְׁתָּה|and the flax|Exo.9.31|n
הֱיוֹת|to be|Exo.8.18|o
הַשָּׁמָיְמָה|to the heavens|Exo.9.10|n
עוֹדְךָ|still you|Exo.9.17|o
וּנְטֵה|and stretch out|Exo.7.19|a
שְׁמֹנִים|eighty|Exo.7.7|o
וַיִּבְאַשׁ|and it stank|Exo.7.21|a
מוֹרָשָׁה|a possession|Exo.6.8|n
הוֹיָה|about to be|Exo.9.3|o
וַיַּעַשׂוּ|and they did|Exo.7.10|a
וּמֵעַמִּי|and from my people|Exo.8.4|n
וּלְעַמְּךָ|and for your people|Exo.8.5|n
וּמֵעַמֶּךָ|and from your people|Exo.8.7|n
בְּעַמִּי|on my people|Exo.9.17|n
וְעַמִּי|and my people|Exo.9.27|n
הַמְדַבְּרִים|the were speaking|Exo.6.27|o
וָאֵרָא|and I appeared|Exo.6.3|a
הַרְאֹתְךָ|to see you|Exo.9.16|o
וְלָקַחְתִּי|and I will take|Exo.6.7|a
מִתְלַקַּחַת|flashing|Exo.9.24|o
כְּצֵאתִי|when I have gone out|Exo.9.29|o
וּבְבֵית|and in the house of|Exo.7.28|n
וּבְבָתֶּיךָ|and on your houses|Exo.8.17|n
וַתִּהֲלַךְ|and it went|Exo.9.23|a
וּבְכָה|and on you|Exo.7.29|o
כִּדְבָרְךָ|according to your word|Exo.8.6|n
וּשְׁמִי|and my name|Exo.6.3|n
אֲצַוֶּךָּ|I will command you|Exo.7.2|a
יִשְׁמָעֵנִי|will he listen to me|Exo.6.12|a
וּלְעֵינֵי|and to the eyes of|Exo.7.20|n
הַמַּיְמָה|to the water|Exo.7.15|n
מֵימֵיהֶם|their water|Exo.7.19|n
הַמָּיְמָה|to the water|Exo.8.16|n
וִישַׁלַּח|so he may let go|Exo.6.11|o
וְעָלוּ|and they will go up|Exo.7.28|a
מַשְׁלִיחַ|about to send|Exo.8.17|o
שַׁלְּחָם|to let them go|Exo.9.17|o
וּמֵעֲבָדֶיךָ|and from your servants|Exo.8.7|n
מֵעַבְדֵי|of the servants of|Exo.9.20|n
לָזֹאת|to this|Exo.7.23|o
נוֹדַעְתִּי|I made myself known|Exo.6.3|a
מַטֹּתָם|their staffs|Exo.7.12|n
וְהַמַּטֶּה|and the staff|Exo.7.15|n
בְּמַטֶּךָ|with your staff|Exo.8.1|n
מִתּוֹכָם|from among them|Exo.7.5|n
הַשָּׂדֹת|the fields|Exo.8.9|n
מַעֲבִדִים|compelling to labor|Exo.6.5|o
וּבָעֵצִים|and in the wood|Exo.7.19|n
וְהַקֹּלֹת|and the thunder claps|Exo.9.34|n
וְהַךְ|and strike|Exo.8.12|a
וָאַךְ|and I struck|Exo.9.15|a
נֻכָּתָה|it was struck|Exo.9.31|a
נֻכּוּ|they were struck|Exo.9.32|a
וְעוֹדְךָ|and still you|Exo.9.2|o
צִבְאֹתָם|their hosts|Exo.6.26|n
צִבְאֹתַי|my hosts|Exo.7.4|n
וּבָאֲבָנִים|and in the stone|Exo.7.19|n
הֶעֱמַדְתִּיךָ|I have caused to stand you|Exo.9.16|a
מֵעֲבֹדָתָם|from their labor|Exo.6.6|n
וּמֵעֲבֹדָה|and from labor|Exo.6.9|n
לְהַכְרִית|to cut off|Exo.8.5|o
לִבְּךָ|your heart|Exo.9.14|n
יָכֹלוּ|they were able|Exo.8.14|a
וַיִּמָּלֵא|and it was completed|Exo.7.25|a
וְסָרוּ|and they will depart|Exo.8.7|a
בְּמִקְנְךָ|on your livestock|Exo.9.3|n
וּמִמִּקְנֵה|and of the livestock of|Exo.9.6|n
מִמִּקְנֵה|any of the livestock of|Exo.9.7|n
בִּנְטֹתִי|when I stretch out|Exo.7.5|o`,
`אֲשֶׁר|which|Exo.10.2|o
שָׁנָה|year|Exo.12.40|n
פַּרְעֹה|Pharaoh|Exo.10.1|o
וְגַם|and also|Exo.10.26|o
הַשָּׁמַיִם|the heavens|Exo.10.21|n
נָתַן|he gave|Exo.12.36|a
וַיָּקָם|and he arose|Exo.12.30|a
יֵאָכֵל|it will be eaten|Exo.12.16|a
עִמָּכֶם|with you|Exo.10.10|o
תָּמִים|unblemished|Exo.12.5|o
מִקְרָא|a convocation of|Exo.12.16|n
אִתְּךָ|with you|Exo.12.48|o
זָבַת|flowing of|Exo.13.5|o
הִנְנִי|here I am|Exo.10.4|o
בֹּא|go|Exo.10.1|a
בְּיָד|by a hand|Exo.13.9|n
וּבַבְּהֵמָה|and among the livestock|Exo.13.2|n
וְלַגֵּר|and to the stranger|Exo.12.49|n
לָתֶת|to give|Exo.13.5|o
הַגָּר|who sojourns|Exo.12.49|o
חָמֵץ|leaven|Exo.12.15|o
וְשָׁמַרְתָּ|and you will keep|Exo.13.10|a
הַלַּיְלָה|the night|Exo.11.4|n
יֵרָאֶה|it will be seen|Exo.13.7|a
הַשָּׁנָה|the year|Exo.12.2|n
הַבָּרָד|the hail|Exo.10.5|n
וִידַעְתֶּם|and you will know|Exo.10.2|a
בָּעֶרֶב|in the evening|Exo.12.18|n
וּדְבָשׁ|and honey|Exo.13.5|n
מַטֵּהוּ|his staff|Exo.10.13|n
וְיַעַבְדֻנִי|so they may serve me|Exo.10.3|o
וּכְלֵי|and the articles of|Exo.11.2|n
בַּדָּם|in the blood|Exo.12.22|n
נֶגֶד|before|Exo.10.10|o
יְשַׁלַּח|he will let go|Exo.11.1|a
שִׁלַּח|he let go|Exo.10.20|a
בָּנַי|my sons|Exo.13.15|n
הָאַרְבֶּה|the locust|Exo.10.13|n
שְׂאֹר|leaven|Exo.12.15|n
בַּיִת|a house|Exo.12.30|n
יָגוּר|he will sojourn|Exo.12.48|a
עִבְדוּ|serve|Exo.10.8|a
תֵּצְאוּ|you will go out|Exo.12.22|a
הַבָּתִּים|the houses|Exo.12.7|n
אֲשַׁלַּח|I will let go|Exo.10.10|a
אָכְלוֹ|his food|Exo.12.4|n
יֶתֶר|the remainder of|Exo.10.5|n
אוֹר|light|Exo.10.23|n
מָאֵן|refusing|Exo.10.4|o
רְאוּ|see|Exo.10.10|a
תָּמוּת|you will die|Exo.10.28|a
חָטָאתִי|I have sinned|Exo.10.16|a
וַיְכַס|and it covered|Exo.10.15|a
טַפְּכֶם|your little one|Exo.10.10|n
מָתַי|when?|Exo.10.3|o
הַקָּרֹב|near|Exo.12.4|o
אָבָה|he was willing|Exo.10.27|a
רְאוֹת|to see|Exo.10.28|o
הַמְּזוּזֹת|the doorposts|Exo.12.7|n
הַמַּשְׁקוֹף|the lintels|Exo.12.7|n
בְּחֹזֶק|with the strength of|Exo.13.3|n
מִהְיֹת|for being|Exo.12.4|o
צְאוּ|go out|Exo.12.31|a
יוֹצֵא|about to go out|Exo.11.4|o
הוֹצִיאָנוּ|he brought us out|Exo.13.14|a
לְשַׁלֵּחַ|to let go|Exo.10.4|o
וְהִכֵּיתִי|and I will strike|Exo.12.12|a
אֹסִף|I will repeat|Exo.10.29|a
מֵעָלָי|from with me|Exo.10.28|o
פְּנֵיכֶם|your faces|Exo.10.10|n
דַּבְּרוּ|speak|Exo.12.3|a
צֵא|go out|Exo.11.8|a
וּלְכוּ|and go|Exo.12.31|a
בְּחֹדֶשׁ|in the month of|Exo.13.4|n
וְיָסֵר|so may he remove|Exo.10.17|a
וַיִּשְׁאֲלוּ|and they asked|Exo.12.35|a
וְעָשִׂינוּ|and we will offer|Exo.10.25|a
דִּבַּרְתֶּם|you said|Exo.12.32|a
יְצָאתֶם|you went out|Exo.13.3|a
נְפָשֹׁת|people|Exo.12.4|n
תֵּדְעוּן|you may know|Exo.11.7|a
צֹאנְכֶם|your flock|Exo.10.24|n
וְיָרְדוּ|and they will come down|Exo.11.8|a
לְחָדְשֵׁי|of the months of|Exo.12.2|n
מִבְּכוֹר|from the firstborn of|Exo.11.5|n
מִבְּכֹר|from the firstborn of|Exo.12.29|n
הַזְּכָרִים|the males|Exo.13.12|o
וְהִשְׁתַּחֲוּוּ|and they will bow down|Exo.11.8|a
וַיָּנַח|and it settled down|Exo.10.14|a
נוֹתַר|it was left behind|Exo.10.15|a
הַמָּוֶת|the death|Exo.10.17|n
תִּשְׁבְּרוּ|you will break|Exo.12.46|a
לִנְגֹּף|to strike|Exo.12.23|o
הִקְשָׁה|he made stubborn|Exo.13.15|a
הַגְּבָרִים|the men|Exo.10.11|n
לְשֹׁנוֹ|its tongue|Exo.11.7|n
כִּסְאוֹ|his throne|Exo.11.5|n
מַחְמֶצֶת|a thing leavened|Exo.12.19|o
צְלִי|the roasted of|Exo.12.8|n
שִׁמֻּרִים|vigil|Exo.12.42|n
בָּתֵּינוּ|our houses|Exo.12.27|n
וָלֵכוּ|and go|Exo.12.32|a
חַטָּאתִי|my sin|Exo.10.17|n
וּמָלְאוּ|and they will be full|Exo.10.6|a
מִקְנֵנוּ|our livestock|Exo.10.26|n
וּמַצּוֹת|and unleavened bread|Exo.12.8|n
יִשְׁאָלְךָ|he will ask you|Exo.13.14|a
וְאָז|and then|Exo.12.48|o
בְּמוֹשְׁבֹתָם|in their dwelling places|Exo.10.23|n
וּשְׂמָלֹת|and clothes|Exo.12.35|n
הַמֹּפְתִים|the wonders|Exo.11.10|n
מוֹפְתַי|my wonders|Exo.11.9|n
תּוֹשָׁב|a resident alien|Exo.12.45|n
מִקְנַת|the purchase of|Exo.12.44|n
בְּחִפָּזוֹן|in haste|Exo.12.11|n
עֲלֵכֶם|you over|Exo.12.13|o
בְּבָנֵינוּ|with our sons|Exo.10.9|n
בְּבָנֶיךָ|among your sons|Exo.13.13|n
הֱיוֹתָם|they were|Exo.10.6|o
נִהְיָתָה|it has occurred|Exo.11.6|a
מִיָּמִים|from days|Exo.13.10|n
מִפָּנָי|from before me|Exo.10.3|n
בֹּאֵנוּ|we go|Exo.10.26|o
אָבִיא|I will bring|Exo.11.1|a
יְבִאֲךָ|he will bring you|Exo.13.11|a
לְמֵאִישׁ|to from a human|Exo.11.7|n
דַּבֶּר|speak|Exo.11.2|a
כְּדַבֶּרְכֶם|as you said|Exo.12.31|o
וַאֲבוֹת|and the ancestors of|Exo.10.6|n
וְלַאֲבֹתֶיךָ|and to your ancestors|Exo.13.11|n
רְאֹתְךָ|seeing you|Exo.10.28|o
וְרָאִיתִי|and I will see|Exo.12.13|a
נִקַּח|we will take|Exo.10.26|a
יָדְכָה|your hand|Exo.13.16|n
לְהוֹצִיאָם|to bring them out|Exo.12.42|o
בְּצֵאתִי|when I came out|Exo.13.8|o
בָּתֶּיךָ|your houses|Exo.10.6|n
לַבָּיִת|for the household|Exo.12.3|n
מִבָּתֵּיכֶם|from your houses|Exo.12.15|n
בְּבַיִת|in a house|Exo.12.46|n
מֵתִים|about to die|Exo.12.33|o
וְלָכֶם|and to you|Exo.10.16|o
וּבִבְנוֹתֵנוּ|and with our daughters|Exo.10.9|n
וְיַעַל|so may it come up|Exo.10.12|a
כְּשַׁלְּחוֹ|when he lets go|Exo.11.1|o
לְשַׁלְּחֵנוּ|to let us go|Exo.13.15|o
וְאַחֲרָיו|and after it|Exo.10.14|o
וַיּוּשַׁב|and he was brought back|Exo.10.8|a
לְמוֹעֲדָהּ|to its appointed time|Exo.13.10|n
וְעֹלוֹת|and burnt offerings|Exo.10.25|n
קָמוּ|they rose|Exo.10.23|a
מִתַּחְתָּיו|from under him|Exo.10.23|n
וּבֵרַכְתֶּם|and you will bless|Exo.12.32|a
וְעָבַרְתִּי|and I will pass|Exo.12.12|a
בְּצֹאנֵנוּ|with our flock|Exo.10.9|n
וְצֹאן|and flock|Exo.12.38|n
וְיַעַבְדוּ|so they may serve|Exo.10.7|o
וְעִבְדוּ|and serve|Exo.10.11|a
נַעֲבֹד|will we serve|Exo.10.26|a
בָּעֵץ|on the tree|Exo.10.15|n
בְּהַכֹּתִי|when I strike|Exo.12.13|o
וּבִבְקָרֵנוּ|and with our herds|Exo.10.9|n
וּבְקַרְכֶם|and your herd|Exo.10.24|n
צִבְאוֹתֵיכֶם|your hosts|Exo.12.17|n
צִבְאוֹת|the hosts of|Exo.12.41|n
חֳדָשִׁים|months|Exo.12.2|n
קַדֶּשׁ|consecrate|Exo.13.2|a
כְּשֵׁשׁ|about six|Exo.12.37|o
בַּגֵּר|in the stranger|Exo.12.19|n
רְבוֹת|to be many|Exo.11.9|o
לֵיל|a night of|Exo.12.42|n
חוּצָה|to outside|Exo.12.46|n
בְּרַגְלֶיךָ|at your feet|Exo.11.8|n
בְּרַגְלֵיכֶם|on your feet|Exo.12.11|n
תֹּסֶף|may you repeat|Exo.10.28|a
תֹּסִף|it will repeat|Exo.11.6|a
הַחֻקָּה|the statute|Exo.13.10|n
וָמִי|and who?|Exo.10.8|o
רִאשׁוֹן|first|Exo.12.2|o
הָרִאשֹׁן|first|Exo.12.15|o
בָּרִאשֹׁן|in the first|Exo.12.18|o
וְהִגַּדְתָּ|and you will tell|Exo.13.8|a
וּבִזְקֵנֵינוּ|and with our old|Exo.10.9|o
וְהִגַּעְתֶּם|and you will make touch|Exo.12.22|a
בִּגְבֻלֶךָ|in your territory|Exo.10.4|n
וְשָׁחֲטוּ|and they will slaughter|Exo.12.6|a
וְשַׁחֲטוּ|and slaughter|Exo.12.21|a`,
`וְלֹא|and not|Exo.13.17|o
יוֹסֵף|Yosef|Exo.13.19|p
וְעַל|and on|Exo.16.2|o
כְּנָעַן|Kenaan|Exo.15.15|p
אוֹתָם|them|Exo.14.9|o
לֵב|the heart of|Exo.14.4|n
הֶעָנָן|the cloud|Exo.14.20|n
זִקְנֵי|elders of|Exo.17.6|o
בַּשָּׂדֶה|in the field|Exo.16.25|n
וְשִׁבְעִים|and seventy|Exo.15.27|o
תִּשְׁמַע|you will listen|Exo.15.26|a
וַיִּבֶן|and he built|Exo.17.15|a
הַמָּיִם|the waters|Exo.14.21|n
וּמֹשֶׁה|and Moshe|Exo.17.10|p
וַיֵּט|and he stretched out|Exo.14.21|a
עֶרֶב|evening|Exo.16.6|n
מִרְיָם|Miriam|Exo.15.20|p
נִצָּב|standing|Exo.17.9|o
עַמִּים|peoples|Exo.15.14|n
וַיָּשֻׁבוּ|and they returned|Exo.14.28|a
כְּבוֹד|the glory of|Exo.16.7|n
כְּפִי|according to the mouth of|Exo.16.21|n
נְשִׂיאֵי|the leaders of|Exo.16.22|n
לִפְנֵיהֶם|before them|Exo.13.21|n
שְׁמָהּ|its name|Exo.15.23|n
וְשָׁם|and there|Exo.15.25|o
וַיִּסַּע|and he set out|Exo.14.19|a
בְּעֵינָיו|in his view|Exo.15.26|n
וַיִּצְעַק|and he cried out|Exo.15.25|a
נְטֵה|stretch out|Exo.14.26|a
הָעֹמֶר|the omer|Exo.16.32|n
וַיְחַזֵּק|and he made strong|Exo.14.8|a
הַמָּן|the manna|Exo.16.35|n
יָבִיאוּ|they will bring|Exo.16.5|a
אֲחוֹת|the sister of|Exo.15.20|n
וַיִּפְנוּ|and they turned|Exo.16.10|a
בְּפַרְעֹה|by Pharaoh|Exo.14.4|o
בַּיָּם|in the sea|Exo.14.28|n
רֶכֶב|the chariotry of|Exo.14.7|n
דַּק|thin|Exo.16.14|o
שִׁכְבַת|the layer of|Exo.16.13|n
תְּלֻנֹּתֵיכֶם|your grumblings|Exo.16.7|n
בַּיַּבָּשָׁה|on the dry ground|Exo.14.16|n
וַתַּעַל|and it went up|Exo.16.14|a
לְקוֹל|to the voice of|Exo.15.26|n
הַצּוּר|the rock|Exo.17.6|n
תִּקָּחוּ|you will take|Exo.16.16|a
וַיֻּגַּד|and it was told|Exo.14.5|a
אָכְלוּ|they ate|Exo.16.35|a
עָלוּ|they went up|Exo.13.18|a
חֵילוֹ|his army|Exo.14.4|n
בְּרִכְבּוֹ|by his chariot|Exo.14.17|n
בַּעֲמָלֵק|against Amalek|Exo.17.9|p
וּבְפָרָשָׁיו|and by his horsemen|Exo.14.17|n
לְהָאִיר|to give light|Exo.13.21|o
מַמְטִיר|about to rain down|Exo.16.4|o
תְּנוּ|give|Exo.17.2|a
וַעֲבָדָיו|and his servants|Exo.14.5|n
הַשְּׁבִעִי|seventh|Exo.16.30|o
לְבַב|the heart of|Exo.14.5|n
לָשֹׂבַע|to abundance|Exo.16.3|n
וּבְמֹשֶׁה|and in Moshe|Exo.14.31|p
בֹּאָם|they came|Exo.16.35|o
דִּבַּרְנוּ|we spoke|Exo.14.12|a
בְּשָׁמְעוֹ|because he has heard|Exo.16.7|o
תְּשַׁלַּח|you sent forth|Exo.15.7|a
הֶעֱלִיתָנוּ|did you bring us up|Exo.17.3|a
מֵאַחֲרֵיהֶם|behind them|Exo.14.19|o
וְיָשֻׁבוּ|so they may turn back|Exo.14.2|o
נֹסֵעַ|marching|Exo.14.10|o
הִכִּיתָ|you struck|Exo.17.5|a
וְהִכִּיתָ|and you will strike|Exo.17.6|a
וּבַבֹּקֶר|and in the morning|Exo.16.12|n
הַמַּרְבֶּה|the made much|Exo.16.17|o
תִּפֹּל|it has fallen|Exo.15.16|a
וְעָנָן|and cloud|Exo.14.24|n
בָּחוּר|chosen|Exo.14.7|o
יָנִיחַ|he gave rest|Exo.17.11|a
כְּמוֹ|like|Exo.15.5|o
כָּמֹכָה|like you|Exo.15.11|o
מִימִינָם|from their right|Exo.14.22|n
וְרָדַף|and he will pursue|Exo.14.4|a
וְאִכָּבְדָה|and I will gain honor|Exo.14.4|o
וְחֵילוֹ|and his army|Exo.14.9|n
וּמִשְּׂמֹאלָם|and from their left|Exo.14.22|n
וְלָקְטוּ|and they will gather|Exo.16.4|a
וַיִּלְקְטוּ|and they gathered|Exo.16.17|a
וְרֹכְבוֹ|and its rider|Exo.15.1|o
וְהַמַּמְעִיט|and the made little|Exo.16.17|o
הָאֵיפָה|the ephah|Exo.16.36|n
וּפָרָשָׁיו|and his horsemen|Exo.14.9|n
תְּהֹמֹת|deeps|Exo.15.5|n
וְגָבַר|and it prevailed|Exo.17.11|a
הַגִּבְעָה|the hill|Exo.17.9|n
יָשִׁיר|he sang|Exo.15.1|a
גָּאָה|he is exalted|Exo.15.1|a
וְנַחְנוּ|and we|Exo.16.7|o
יָמִישׁ|it departed|Exo.13.22|a
זוּ|which|Exo.15.13|o
אֱמוּנָה|steadiness|Exo.17.12|n
עֵינֵיהֶם|their eyes|Exo.14.10|n
בְּמַיִם|in waters|Exo.15.10|n
וַיַּגִּידוּ|and they told|Exo.16.22|a
הַנִּיחוּ|leave|Exo.16.23|a
וַיֶּאְסֹר|and he harnessed|Exo.14.6|a
לִקְטוּ|gather|Exo.16.16|a
וַיֹּאמרוּ|and they said|Exo.14.5|a
תְּבִאֵמוֹ|you will bring them|Exo.15.17|a
בִּרְאֹתָם|when they see|Exo.13.17|o
וּרְאוּ|and see|Exo.14.13|a
לִרְאֹתָם|to see them|Exo.14.13|o
לְקַחְתָּנוּ|you brought us|Exo.14.11|a
וִידֵי|and the hands of|Exo.17.12|n
לְהוֹצִיאָנוּ|by bringing us out|Exo.14.11|o
וַתֵּצֶאןָ|and they went out|Exo.15.20|a
הוֹצֵאתֶם|you have brought out|Exo.16.3|a
יֹאכְלֵמוֹ|it consumed them|Exo.15.7|a
בְּאָכְלֵנוּ|when we ate|Exo.16.3|o
אִכְלֻהוּ|eat it|Exo.16.25|a
הֶאֱכַלְתִּי|I caused to eat|Exo.16.32|a
וַיּוֹלֶךְ|and he drove|Exo.14.21|a
וְהָלָכְתָּ|and you will go|Exo.17.5|a
מִמֻּתֵנוּ|than to die us|Exo.14.12|o
מוּתֵנוּ|we died|Exo.16.3|o
בִּשְׁמֹעַ|because has heard|Exo.16.8|o
קָדְשֶׁךָ|your holiness|Exo.15.13|n
בְּאָהֳלוֹ|in his tent|Exo.16.16|n
לַמַּיִם|for water|Exo.17.3|n
בְּשַׁלַּח|when let go|Exo.13.17|o
וְהַעֲלִיתֶם|and you will take up|Exo.13.19|a
שִׁלַּחְנוּ|we have let go|Exo.14.5|a
לְשִׁבְתְּךָ|to dwell you|Exo.15.17|o
בְּשִׁבְתֵּנוּ|when we sat|Exo.16.3|o
נוֹשָׁבֶת|inhabited|Exo.16.35|o
אַחֲרֶיהָ|her behind|Exo.15.20|o
וְשָׁבוּ|and they will return|Exo.13.17|a
אָשִׂים|I will put|Exo.15.26|a
קָמֶיךָ|rose against you|Exo.15.7|o
וּמַטְּךָ|and your staff|Exo.17.5|n
מִמְּקֹמוֹ|from his place|Exo.16.29|n
מָצְאוּ|they found|Exo.15.22|a
תִּמְצָאֻהוּ|you will find it|Exo.16.25|a
וְיִסָּעוּ|so they may set out|Exo.14.15|o
וַיַּסַּע|and he led out|Exo.15.22|a
אֵילֵי|the leaders of|Exo.15.15|n
מֵעָבְדֵנוּ|from serving us|Exo.14.5|o
עֲבֹד|serving|Exo.14.12|o
כְּזֶרַע|like the seed of|Exo.16.31|n
בִּגְדֹל|on greatness of|Exo.15.16|o
תּוֹרִישֵׁמוֹ|it will dispossess them|Exo.15.9|a
כָּאָבֶן|like stone|Exo.15.16|n
בְּיַם|in the sea of|Exo.15.4|n
וְיַחֲנוּ|and they may encamp|Exo.14.2|o
תַּחֲנוּ|you will encamp|Exo.14.2|a
חֹנִים|encamped|Exo.14.9|o
וּבֹקֶר|and morning|Exo.16.7|n
נַחֲלָתְךָ|your inheritance|Exo.15.17|n
הִשְׁבִּיעַ|he had made swear|Exo.13.19|a
בְּלֶב|in the heart of|Exo.15.8|n
לְמִצְוֹתָיו|to his commandments|Exo.15.26|n
וְלַיְלָה|and night|Exo.13.21|n
וָלָיְלָה|and night|Exo.13.21|n
מִדֹּר|from generation|Exo.17.16|n
תֹּסִיפוּ|you will repeat|Exo.14.13|a
תִּמְלָאֵמוֹ|it will be full of them|Exo.15.9|a
בְּתוֹרָתִי|in my law|Exo.16.4|n
מִקְנַי|my livestock|Exo.17.3|n
נָטִיתָ|you stretched out|Exo.15.12|a
וְנִשְׁתֶּה|so we may drink|Exo.17.2|o
וְשָׁתָה|and it will drink|Exo.17.6|a
וְעַמּוּד|and the pillar of|Exo.13.22|n
הָרֵם|raise|Exo.14.16|a
וַיְכַסּוּ|and they covered|Exo.14.28|a
וַאֲרֹמְמֶנְהוּ|and I will exalt him|Exo.15.2|o
יְכַסְיֻמוּ|they have covered them|Exo.15.5|a
כִּסָּמוֹ|it covered them|Exo.15.10|a
וַיָּרֻם|and it became rotten|Exo.16.20|a`,
`וְאִם|and if|Exo.20.25|o
תַּעֲשֶׂה|you will make|Exo.20.24|a
עִם|with|Exo.18.12|o
וַיִּסְעוּ|and they set out|Exo.19.2|a
וַיַּחֲנוּ|and they encamped|Exo.19.2|a
וְהָיוּ|and they will be|Exo.19.11|a
וַיָּבֹאוּ|and they came|Exo.19.2|a
מִבֵּית|from a house of|Exo.20.2|n
בַּחֹדֶשׁ|in the month|Exo.19.1|n
הַדֶּרֶךְ|the way|Exo.18.20|n
לְבִלְתִּי|to not|Exo.20.20|n
וַיֵּרֶד|and he came down|Exo.19.20|a
קָדוֹשׁ|holy|Exo.19.6|o
יִתְרוֹ|Yisro|Exo.18.1|p
וְאִשְׁתּוֹ|and his wife|Exo.18.5|n
בְּקֹלִי|to my voice|Exo.18.19|n
יָמֶיךָ|your days|Exo.20.12|n
לָאָרֶץ|to the earth|Exo.20.4|n
תִּשְׁמְעוּ|you will listen|Exo.19.5|a
שַׁבָּת|a Shabbat|Exo.20.10|n
וּבִנְךָ|and your son|Exo.20.10|n
וַיָּשֶׁב|and he brought back|Exo.19.8|a
פֶּסֶל|an image|Exo.20.4|n
בַּשָּׁמַיִם|in the heavens|Exo.20.4|n
אִמֶּךָ|your mother|Exo.20.12|n
לְקַדְּשׁוֹ|to set apart as holy it|Exo.20.8|o
חֹתְנוֹ|his father-in-law|Exo.18.7|o
בְּשָׁלוֹם|in peace|Exo.18.23|n
שִׁלֵּשִׁים|a third generation|Exo.20.5|n
הִצִּיל|he has delivered|Exo.18.10|a
לַעֲלֹת|to go up|Exo.19.23|o
עֹלֹתֶיךָ|your burnt offerings|Exo.20.24|n
הָיִיתִי|I have become|Exo.18.3|a
וְנָפַל|and it will fall|Exo.19.21|a
וְשָׁפְטוּ|and they will judge|Exo.18.22|a
אֶתְהֶן|them|Exo.20.25|o
רִבֵּעִים|a fourth generation|Exo.20.5|n
וַיֶּחֱרַד|and it trembled|Exo.19.16|a
אָמָר|he had said|Exo.18.24|a
וְאִשְׁתְּךָ|and your wife|Exo.18.6|n
רָאשִׁים|chiefs|Exo.18.25|n
קֹלֹת|thunder claps|Exo.19.16|n
לְבַדֶּךָ|to alone you|Exo.18.14|n
לְמִצְרָיִם|to Egypt|Exo.19.4|p
בְּרֵעֲךָ|against your neighbor|Exo.20.16|n
עֲשָׂרֹת|tens|Exo.18.21|n
וַאֲמָתְךָ|and your female servant|Exo.20.10|n
שִׂמְלֹתָם|their clothes|Exo.19.10|n
חַיִל|ability|Exo.18.21|n
תְּמוּנָה|form|Exo.20.4|n
הַכִּבְשָׁן|furnace|Exo.19.18|n
אֶתְהֶם|them|Exo.18.20|o
לְיִשְׂרָאֵל|to Yisrael|Exo.18.9|p
וּמִיַּד|and from the hand of|Exo.18.10|n
הוֹצֵאתִיךָ|I brought you out|Exo.20.2|a
לֶאֱכָל|to eat|Exo.18.12|o
וַיַּעֲנוּ|and they answered|Exo.19.8|a
תַּעֲנֶה|you must testify|Exo.20.16|a
חָזָק|strong|Exo.19.16|o
בָּנֶיהָ|her sons|Exo.18.3|n
מְקֹמוֹ|its place|Exo.18.23|n
עֲמֹד|to endure|Exo.18.23|o
לְחֹתְנוֹ|to his father-in-law|Exo.18.8|o
נְכֹנִים|prepared|Exo.19.11|o
כַּנְפֵי|the wings of|Exo.19.4|n
וַיִּתְיַצְּבוּ|and they stood|Exo.19.17|a
הַקָּשֶׁה|difficult|Exo.18.26|o
יֶהֶרְסוּ|they should break through|Exo.19.21|a
אִיעָצְךָ|let me advise you|Exo.18.19|a
פָּנָיַ|my face|Exo.20.3|n
אָבֹת|fathers|Exo.20.5|n
רֹאִים|seeing|Exo.20.18|o
וְהַכֹּהֲנִים|and the kohanim|Exo.19.24|n
מִזְבְּחִי|my altar|Exo.20.26|n
וְעַבְדּוֹ|and his servant|Exo.20.17|n
וּבֵרַכְתִּיךָ|and I will bless you|Exo.20.24|a
לַאֲלָפִים|to thousands|Exo.20.6|o
עָרֶב|evening|Exo.18.14|n
וַחֲמֹרוֹ|and his donkey|Exo.20.17|n
וַאֲמָתוֹ|and his female servant|Exo.20.17|n
לִדְרֹשׁ|to consult|Exo.18.15|o
אוֹדֹת|the causes of|Exo.18.8|n
לַשָּׁוְא|for emptiness|Exo.20.7|n
הַתְּלָאָה|the hardship|Exo.18.8|n
הֱיֵה|be|Exo.18.19|a
עֲשֹׂהוּ|to do it|Exo.18.18|o
יַעֲשׂוּן|they will do|Exo.18.20|a
וְעֹשֶׂה|and doing|Exo.20.6|o
יְבִיאוּן|they brought|Exo.18.26|a
וָאָבִא|and I brought|Exo.19.4|a
אָבוֹא|I will come|Exo.20.24|a
בְּדַבְּרִי|when I speak|Exo.19.9|o
וּלְמִצְרַיִם|and to Egypt|Exo.18.8|p
כֹּהֲנִים|kohanim|Exo.19.6|n
וְצִוְּךָ|and he will command you|Exo.18.23|a
וְנִשְׁמָעָה|so let us listen|Exo.20.19|o
וְהוֹדַעְתִּי|and I make known|Exo.18.16|a
וְהוֹדַעְתָּ|and you will make known|Exo.18.20|a
וְהַר|and the mountain of|Exo.19.18|n
מְצָאָתַם|it had come upon them|Exo.18.8|a
לִשְׁלֹשֶׁת|to three|Exo.19.15|o
וּבְהֶמְתֶּךָ|and your livestock|Exo.20.10|n
וְקֹל|and the sound of|Exo.19.16|n
הַקּוֹלֹת|the thunder claps|Exo.20.18|n
בְּקָרֶךָ|your cattle|Exo.20.24|n
וְגוֹי|and a nation|Exo.19.6|n
יָרַד|he had come down|Exo.19.18|a
חֹנֶה|encamped|Exo.18.5|o
וְקִדַּשְׁתָּם|and you will consecrate them|Exo.19.10|a
יִתְקַדָּשׁוּ|they will make themselves holy|Exo.19.22|a
וְקִדַּשְׁתּוֹ|and you will consecrate it|Exo.19.23|a
לְעוֹלָם|for ever|Exo.19.9|n
וּזְבָחִים|and sacrifices|Exo.18.12|n
תֶּחֱטָאוּ|you will sin|Exo.20.20|a
וְיָכָלְתָּ|and you will be able|Exo.18.23|a
תּוֹרֹתָיו|his laws|Exo.18.16|n
הַתּוֹרֹת|the laws|Exo.18.20|n
וְתַגֵּיד|so you may tell|Exo.19.3|o
לְזִקְנֵי|elders of|Exo.19.7|o
וּנְגֹעַ|and to touch|Exo.19.12|o
שְׁלָמֶיךָ|your peace offerings|Exo.20.24|n
לְרֵעֵהוּ|of his neighbor|Exo.18.7|n
וְשׁוֹרוֹ|and his ox|Exo.20.17|n
יַעֲנֶנּוּ|he answered him|Exo.19.19|a
חֻקֵּי|the statutes of|Exo.18.16|n
תִּגְּשׁוּ|you draw near|Exo.19.15|a
הַנִּגָּשִׁים|who draw near|Exo.19.22|o
תִּשְׁתַּחְוֶה|you must bow down|Exo.20.5|a`,
`כַּאֲשֶׁר|just as|Exo.21.22|o
אֶתְכֶם|you|Exo.22.23|o
וְהוּא|and he|Exo.21.4|o
לָהּ|to her|Exo.21.9|o
עִמָּךְ|with you|Exo.22.24|o
לְפָנֶיךָ|before you|Exo.23.20|n
עֶשְׂרֵה|ten|Exo.24.4|o
יֵעָשֶׂה|it will be done|Exo.21.31|a
שָׁלֹשׁ|three|Exo.23.14|o
הַבְּרִית|the covenant|Exo.24.7|n
לֻחֹת|the tablets of|Exo.24.12|n
מָקוֹם|a place|Exo.21.13|n
בְּאָזְנֵי|in the ears of|Exo.24.7|n
יְשַׁלֵּם|he will make restitution|Exo.22.2|a
תִּרְאֶה|you will see|Exo.23.5|a
סוּף|reed|Exo.23.31|o
עֵין|the eye of|Exo.21.26|n
אֲדֹנָיו|his master|Exo.21.4|n
שְׁקָלִים|shekels|Exo.21.32|n
הַמִּשְׁפָּטִים|the judgments|Exo.21.1|n
תִּתֶּן|you will give|Exo.22.28|a
בָּזֶה|in this|Exo.24.14|o
שִׁלְשֹׁם|three days ago|Exo.21.29|n
עֹרֶף|neck|Exo.23.27|n
אֶחָת|one|Exo.23.29|o
אַדְמָתְךָ|your ground|Exo.23.19|n
תִּשְׁמֹר|you will keep|Exo.23.15|a
חֲצִי|half of|Exo.24.6|n
וַאֲבִיהוּא|and Avihu|Exo.24.1|p
לִהְיֹת|to be|Exo.23.1|o
תִּזְרַע|you will sow|Exo.23.10|a
שְׁמִי|my name|Exo.23.21|n
עַבְדּוֹ|his slave|Exo.21.20|n
מִזִּקְנֵי|of elders of|Exo.24.1|o
בְּעָלָיו|its owner|Exo.21.29|n
תְּבוּאָתָהּ|its produce|Exo.23.10|n
צִוִּיתִךָ|I commanded you|Exo.23.15|a
בְּיֶדְכֶם|in your hand|Exo.23.31|n
אַחֶרֶת|another|Exo.21.10|o
יָצָאתָ|you came out|Exo.23.15|a
שַׁלֵּם|certainly|Exo.21.36|o
רְגָלִים|feet|Exo.23.14|n
הַשֶּׂה|the sheep|Exo.21.37|n
הַגַּנָּב|the thief|Exo.22.1|n
אֵצֵא|I will go out|Exo.21.5|a
פִּיךָ|your mouth|Exo.23.13|n
הַזְּקֵנִים|the elders|Exo.24.14|o
וַיִּזְרֹק|and he sprinkled|Exo.24.8|a
וַעֲבַדְתֶּם|and you will serve|Exo.23.25|a
יְשַׁלְּחֶנּוּ|he will set free him|Exo.21.26|a
מַעֲשֶׂיךָ|your work|Exo.23.12|n
אֲמָתוֹ|his female slave|Exo.21.20|n
יִסָּקֵל|it will be stoned to death|Exo.21.28|a
לַחָפְשִׁי|to free|Exo.21.2|o
בְּגַפּוֹ|with his body|Exo.21.3|n
לִבְנוֹ|for his son|Exo.21.9|n
יִתֶּן|he will give|Exo.21.4|a
וְיָצְאוּ|and they will come out|Exo.21.22|a
וְיָצְאָה|and she will go out|Exo.21.3|a
בְּאַרְצְךָ|in your land|Exo.23.33|n
עִמָּהּ|with her|Exo.22.15|o
וּבָשָׂר|and flesh|Exo.22.30|n
תִּשְׁתַּחֲוֶה|you must bow down|Exo.23.24|a
יָלִין|it will remain overnight|Exo.23.18|a
זְכוּרְךָ|your male|Exo.23.17|n
יֵרָאוּ|they will present themselves|Exo.23.15|a
כְּצֵאת|when go out|Exo.21.7|o
תְּשִׁיבֶנּוּ|you will return it|Exo.22.25|a
יִשְׁמְרֶנּוּ|he will guard it|Exo.21.29|a
בְּאֶבֶן|with a stone|Exo.21.18|n
יַעֲמֹד|he will remain|Exo.21.21|a
וְגֵר|and a stranger|Exo.22.20|n
בִּמְלֶאכֶת|on the property of|Exo.22.7|n
וְשָׁכַב|and he will lie|Exo.22.15|a
מִשּׁוֹר|from an ox|Exo.22.3|n
יְכַסֶּנּוּ|he will cover it|Exo.21.33|a
וְהִגִּישׁוֹ|and he will bring him near|Exo.21.6|a
וְנִגַּשׁ|and he will draw near|Exo.24.2|a
וַיִּזְבְּחוּ|and they sacrificed|Exo.24.5|a
יָנוּחַ|it may rest|Exo.23.12|a
וּבִעֵר|and it will graze|Exo.22.4|a
לִבְעָלָיו|to its owner|Exo.21.34|n
אֲגָרְשֶׁנּוּ|I will drive it out|Exo.23.29|a
יִצְעַק|he will cry out|Exo.22.22|a
יוּשַׁת|it will be imposed|Exo.21.30|a
תְּקַלֵּל|you must curse|Exo.22.27|a
תְּאַחֵר|you must delay|Exo.22.28|a
הַשֹּׁחַד|bribe|Exo.23.8|n
וַעֲקָרָה|and barren|Exo.23.26|o
יִגַּח|it will gore|Exo.21.28|a
יִגָּח|it will gore|Exo.21.31|a
אֲבֵדָה|thing lost|Exo.22.8|n
תֶּהְדַּר|you must show partiality|Exo.23.3|a
כְּוִיָּה|burning|Exo.21.25|n
נַגָּח|prone to gore|Exo.21.29|o
שְׁמָמָה|a waste|Exo.23.29|n
שֹׁלֵחַ|about to send|Exo.23.20|o
שׁוֹרְךָ|your ox|Exo.23.12|n
וְהִשְׁתַּחֲוִיתֶם|and you will bow down|Exo.24.1|a
אָהַבְתִּי|I love|Exo.21.5|a
יִמְכֹּר|he will sell|Exo.21.7|a
תִּקְנֶה|you will buy|Exo.21.2|a
מִתְּמֹל|from yesterday|Exo.21.29|n
יֻקַּם|he will be avenged|Exo.21.21|a
נָכְרִי|foreign|Exo.21.8|o
הַדֶּלֶת|the door|Exo.21.6|n
הָרָה|pregnant|Exo.21.22|o
הַצִּרְעָה|the hornet|Exo.23.28|n
בָּנָי|my children|Exo.21.5|n
תִּהְיוּן|you will be|Exo.22.30|a
יוֹמַיִם|two days|Exo.21.21|n
לְתִתָּהּ|to give her|Exo.22.16|o
תִּתְּנוֹ|you will give it|Exo.22.29|a
יְבִאֵהוּ|he will bring it|Exo.22.12|a
וְלַהֲבִיאֲךָ|and to bring you|Exo.23.20|o
בְּעַמְּךָ|among your people|Exo.22.27|n
תִּקָּחֶנּוּ|you will take him|Exo.21.14|a
לְיָדוֹ|to his hand|Exo.21.13|n
וּשְׁתֵּים|and two|Exo.24.4|o
וְנֶאֱכַל|and it will be consumed|Exo.22.5|a
אֹכֶלֶת|consuming|Exo.24.17|o
וְהִתְהַלֵּךְ|and he will walk about|Exo.21.19|a
וְהֵמִית|and it will kill|Exo.21.29|a
מִדְּבַר|from a word of|Exo.23.7|n
וְשָׁמַעְתִּי|and I will hear|Exo.22.26|a
יִשָּׁמַע|it will be heard|Exo.23.13|a
וְנִשְׁמָע|and we may obey|Exo.24.7|o
וְיָלְדָה|and she will bear|Exo.21.4|a
וְנִקְרַב|and he will be brought near|Exo.22.7|a
הָעֲבָדִים|the slaves|Exo.21.7|n
תְּשִׂימוּן|you must put|Exo.22.24|a
תִּשָּׁמֵרוּ|you will take heed|Exo.23.13|a
לִשְׁמָרְךָ|to guard you|Exo.23.20|o
בַּמֶּה|in what?|Exo.22.26|o
וְנִמְצָא|and he will be found|Exo.21.16|a
הִמָּצֵא|actually|Exo.22.3|o
תִּמָּצֵא|it will be found|Exo.22.3|a
וּמָצְאָה|and it will find|Exo.22.5|a
לְצֹאנֶךָ|to your sheep|Exo.22.29|n
שְׁלָשׁ|three|Exo.21.11|o
וַעֲבָדוֹ|and he will serve him|Exo.21.6|a
כְּאֵשׁ|like a fire|Exo.24.17|n
וְהִכָּה|and he will strike|Exo.21.18|a
וְהֻכָּה|and he will be struck|Exo.22.1|a
כֵּלִים|articles|Exo.22.6|n
לְרָעֹת|to wicked deeds|Exo.23.2|n
לַאדֹנֶיהָ|to her master|Exo.21.4|n
אֲדֹנֶיהָ|her master|Exo.21.8|n
לַאדֹנָיו|to his master|Exo.21.32|n
לְבַדָּהּ|to alone it|Exo.22.26|n
כְּמִשְׁפַּט|according to the custom of|Exo.21.9|n
לַחְמְךָ|your food|Exo.23.25|n
לְעֹרוֹ|for his skin|Exo.22.26|n
יַחֲטִיאוּ|they should cause to sin|Exo.23.33|a
כְּמַעֲשֵׂיהֶם|like their works|Exo.23.24|n
וְהַמִּצְוָה|and the commandment|Exo.24.12|n
יִשְׁכָּב|will he lie down|Exo.22.26|a
יַפִּיל|he will knock out|Exo.21.27|a
וּבַשְּׁבִעִת|and in the seventh|Exo.21.2|o
וְהַשְּׁבִיעִת|and the seventh|Exo.23.11|o
אֲמַלֵּא|I will complete|Exo.23.26|a
וְהַתּוֹרָה|and the law|Exo.24.12|n
וְהַשּׁוֹר|and the ox|Exo.21.32|n
לְשֹׁרְךָ|to your ox|Exo.22.29|n
לִנְטֹת|by turning aside|Exo.23.2|o
לְהַטֹּת|to thrust aside|Exo.23.2|o
וַיְכַסֵּהוּ|and it covered it|Exo.24.16|a
יִגָּשׁוּ|they will draw near|Exo.24.2|a`,
`אֹתוֹ|it|Exo.25.11|o
תַּחַת|under|Exo.25.35|n
הַקֹּדֶשׁ|the holy place|Exo.26.33|o
מֵאֵת|from with|Exo.25.2|o
חֲמִשִּׁים|fifty|Exo.26.5|o
וְנָתַתָּה|and you will put|Exo.25.12|a
הַכַּפֹּרֶת|the atonement cover|Exo.25.18|n
וְאַרְבָּעִים|and forty|Exo.26.19|o
וְאַרְגָּמָן|and purple|Exo.25.4|n
וְתוֹלַעַת|and the scarlet stuff of|Exo.25.4|n
אֶתֵּן|I will give|Exo.25.16|a
לָשֵׂאת|to carry|Exo.25.14|o
מוּל|the front of|Exo.26.9|n
קֵדְמָה|east -ward|Exo.27.13|n
יְרִיעֹת|curtains|Exo.26.1|n
וָחֵצִי|and a half|Exo.25.10|n
וְצִפִּיתָ|and you will overlay|Exo.25.11|a
לַמִּשְׁכָּן|for the Mishkan|Exo.26.15|n
הַיְרִיעֹת|the curtains|Exo.26.2|n
לִפְאַת|for the side of|Exo.26.18|n
יָמָּה|west -ward|Exo.26.22|n
קְרָשִׁים|frames|Exo.26.22|n
קְלָעִים|curtains|Exo.27.9|n
קֹמָתוֹ|its height|Exo.25.10|n
זֵר|a molding of|Exo.25.24|n
עֶשֶׂר|ten|Exo.26.1|n
צֶלַע|the side of|Exo.26.26|n
וְעֹרֹת|and the hides of|Exo.25.5|n
אַמָּתַיִם|two cubits|Exo.25.10|n
וְכַפְתֹּר|and a bulb|Exo.25.35|n
וָוֵיהֶם|their hooks|Exo.26.32|n
נֶגֶב|south|Exo.27.9|n
וְחָמֵשׁ|and five|Exo.26.3|o
וּשְׁלֹשָׁה|and three|Exo.25.32|o
רֹקֵם|a worker in colors|Exo.26.36|o
אֲחֹתָהּ|its sister|Exo.26.3|n
לִשְׁתֵּי|for two|Exo.26.19|o
בָּתִּים|holders|Exo.26.29|n
בְּרִיחִם|bars|Exo.26.26|n
תְּחָשִׁים|dolphins|Exo.25.5|n
מְאָדָּמִים|dyed red|Exo.25.5|o
וּתְכֵלֶת|and violet stuff|Exo.25.4|n
אֲרֹן|the holy ark of|Exo.25.22|n
וְיָצַקְתָּ|and you will cast|Exo.25.12|a
וְיִהְיוּ|so they may be|Exo.26.24|o
יְדֹתָיו|its hands|Exo.26.19|n
הַכֵּלִים|the articles|Exo.25.39|n
לְפֶתַח|for the entrance of|Exo.26.36|n
עַמּוּדֵי|the pillars of|Exo.26.32|n
הָעַמֻּדִים|the pillars|Exo.27.10|n
טַבָּעֹת|rings|Exo.25.12|n
מְנֹרָה|lampstand|Exo.25.32|n
רֹחַב|the breadth of|Exo.26.16|n
צַלְעֹת|the sides of|Exo.25.14|n
כַּפְתֹּרֶיהָ|its bulbs|Exo.25.31|n
מִצִּדָּהּ|from its side|Exo.25.32|n
קַרְסֵי|the hooks of|Exo.26.6|n
בַּמַּחְבֶּרֶת|in the joined set|Exo.26.4|n
מִדָּה|size|Exo.26.2|n
חֹבְרֹת|joined|Exo.26.3|o
וּמִזֶּה|and from this|Exo.26.13|o
קַרְשֵׁי|the frames of|Exo.26.17|n
וְחִבַּרְתָּ|and you will join|Exo.26.6|a
לְבָתִּים|holders|Exo.25.27|n
בַּדֵּי|the poles of|Exo.25.13|n
וְאַבְנֵי|and the stones of|Exo.25.7|n
וְעִזִּים|and goat hair|Exo.25.4|n
הַקָּרֶשׁ|the frame|Exo.26.16|n
הַמְּנוֹרָה|the lampstand|Exo.25.31|n
וְשָׁלֹשׁ|and three|Exo.27.1|o
וּמִחוּץ|and from outside|Exo.25.11|n
לִשְׁנֵיהֶם|for both of them|Exo.26.24|o
וְהָאַמָּה|and the cubit|Exo.26.13|n
הָאַמָּה|the cubit|Exo.26.16|n
בַּחֲמִשִּׁים|on fifty|Exo.27.18|o
כַּפֹּרֶת|an atonement cover|Exo.25.17|n
הַקְּרָסִים|the hooks|Exo.26.11|n
יֻסַּךְ|it will be poured out|Exo.25.29|a
בַּחֹבָרֶת|in the joined set|Exo.26.4|n
הָרֶשֶׁת|the net|Exo.27.4|n
וּפְנֵיהֶם|and their faces|Exo.25.20|n
וְדִבַּרְתִּי|and I will speak|Exo.25.22|a
יָדוֹת|hands|Exo.26.17|n
וַהֲקֵמֹתָ|and you will set up|Exo.26.30|a
וַעֲצֵי|and the wood of|Exo.25.5|n
לְאַרְבַּע|to four|Exo.25.26|o
וְשִׁשָּׁה|and six|Exo.25.32|o
אַדְנֵיהֶם|their bases|Exo.26.21|n
לַקֶּרֶשׁ|to the frame|Exo.26.17|n
וְעַמּוּדָיו|and its pillars|Exo.27.11|n
הַטַּבַּעַת|the ring|Exo.26.24|n
פַּעֲמֹתָיו|its feet|Exo.25.12|n
וְשָׁכַנְתִּי|and I will dwell|Exo.25.8|a
הַפֵּאֹת|the corners|Exo.25.26|n
קָנִים|branches|Exo.25.32|n
וּקְנֹתָם|and their branches|Exo.25.36|n
וּלְצֶלַע|and for the side of|Exo.26.20|n
כְּרוּב|a cherub|Exo.25.19|n
וּמַחְתֹּתֶיהָ|and its fire-pans|Exo.25.38|n
הַבְּרִיחִם|the bars|Exo.26.29|n
כַּפְתֹּרֵיהֶם|their bulbs|Exo.25.36|n
מִכְסֶה|a covering|Exo.26.14|n
כְּנָפַיִם|wings|Exo.25.20|n
גְּבִיעֶיהָ|its cups|Exo.25.31|n
הַלֻּלָאֹת|the loops|Exo.26.5|n
וָפֶרַח|and a blossom|Exo.25.33|n
הַשִּׁשִּׁית|sixth|Exo.26.9|o
בַּיַּרְכָתָיִם|in the innermost parts|Exo.26.23|n
מְחֻשָּׁקִים|furnished with bands|Exo.27.17|o
לְמִסְגַּרְתּוֹ|for its rim|Exo.25.25|n
סֹכְכִים|covering|Exo.25.20|o
הַקִּיצוֹנָה|outermost|Exo.26.4|o
הַחֹבֶרֶת|the joined set|Exo.26.10|n
תַּמִּים|complete|Exo.26.24|o
מְשֻׁלָּבֹת|joined|Exo.26.17|o
הַמִּקְצֹעֹת|the corners|Exo.26.24|n
פָּנֶיהָ|its face|Exo.25.37|n
מָרְאֶה|being shown|Exo.25.40|o
הָרְאֵיתָ|you have been shown|Exo.26.30|a
אֲצַוֶּה|I will command|Exo.25.22|a
וְנִשָּׂא|and it will be carried|Exo.25.28|a
בַּדִּים|poles|Exo.27.6|n
כְּמִשְׁפָּטוֹ|according to its plan|Exo.26.30|n
וְכַפֹּתָיו|and its pans|Exo.25.29|n
וּלְשַׁעַר|and for the gate of|Exo.27.16|n
יָסֻרוּ|they will be removed|Exo.25.15|a
קֶרֶשׁ|frame|Exo.26.18|n
קָרֶשׁ|frame|Exo.26.20|n
לְכַסֹּתוֹ|to cover it|Exo.26.13|o
בִּירִיעֹת|in the curtains of|Exo.26.12|n`,
`אֹתָם|them|Exo.28.11|o
הַמִּזְבֵּחַ|the altar|Exo.28.43|n
שְׁנֵי|two|Exo.28.7|o
קֹדֶשׁ|holiness|Exo.28.2|n
שִׁבְעַת|seven|Exo.29.30|o
אִשֶּׁה|a fire offering|Exo.29.18|n
אֶלְעָזָר|Elazar|Exo.28.1|p
וְשֵׁשׁ|and fine linen|Exo.28.6|n
בְּגָדָיו|his garments|Exo.29.21|n
הַחֵלֶב|the fat|Exo.29.13|n
רֵיחַ|an odor of|Exo.29.18|n
עֲצֵי|the wood of|Exo.30.1|n
הַשֵּׁנִי|second|Exo.28.18|o
יֹאכַל|he will eat|Exo.29.33|a
לְדַבֵּר|to speak|Exo.29.42|o
וְנָתַתָּ|and you will put|Exo.28.23|a
הַחֹשֶׁן|the breastpiece|Exo.28.22|n
וְהִקְטִיר|and he will make smoke|Exo.30.7|a
לִבּוֹ|his heart|Exo.28.29|n
הַקֶּרֶב|the entrails|Exo.29.13|n
וְאַמָּה|and a cubit|Exo.30.2|n
יְדֵיהֶם|their hands|Exo.29.10|n
תַּחְתָּיו|in place of him|Exo.29.30|n
וְנָשָׂא|and he will bear|Exo.28.12|a
וְקִדַּשְׁתָּ|and you will consecrate|Exo.28.41|a
רָחְבּוֹ|its breadth|Exo.28.16|n
הָאֶבֶן|the stone|Exo.28.10|n
הַכֶּבֶשׂ|the lamb|Exo.29.39|n
הַמִּלֻּאִים|installation offering|Exo.29.26|n
אַבְנֵי|the stones of|Exo.28.9|n
תִּהְיֶיןָ|they will be|Exo.28.21|a
הַמְכַסֶּה|which covers|Exo.29.13|o
אֹזֶן|the ear of|Exo.29.20|n
הַמִּצְנֶפֶת|the turban|Exo.28.37|n
הָאֵפוֹד|the ephod|Exo.28.27|n
הָאָיִל|the ram|Exo.29.15|n
כַּפֵּי|the hands of|Exo.29.24|n
קַרְנֹת|the horns of|Exo.29.12|n
קְצוֹתָיו|its ends|Exo.28.7|n
הָרְבִיעִי|fourth|Exo.28.20|o
וְרִמּוֹן|and a pomegranate|Exo.28.34|n
פַּעֲמֹן|a bell of|Exo.28.34|n
מֵאֲשֶׁר|from which|Exo.29.27|o
עֲלֵהֶן|on them|Exo.29.22|o
תִּקָּח|you will take|Exo.29.15|a
וְהֵנַפְתָּ|and you will wave|Exo.29.24|a
וְסָמְכוּ|and they will lay|Exo.29.15|a
אִוָּעֵד|I will meet|Exo.29.42|a
וּרְקִיקֵי|and the wafers of|Exo.29.2|n
הַתְּכֵלֶת|the violet stuff|Exo.28.5|n
שְׁמֹתָם|their names|Exo.28.21|n
וּמִלֵּאתָ|and you will fill|Exo.28.17|a
וְשָׁחַטְתָּ|and you will slaughter|Exo.29.11|a
וְהִקְטַרְתָּ|and you will make smoke|Exo.29.13|a
טַבְּעוֹת|the rings of|Exo.28.23|n
לְכַהֲנוֹ|to he serve as kohen|Exo.28.1|o
וּלְתִפְאָרֶת|and for beauty|Exo.28.2|n
לְבָנָיו|to his sons|Exo.29.27|n
מִבָּנָיו|one of his sons|Exo.29.30|n
בְּבֹאָם|when they go|Exo.28.43|o
מֵאֵיל|from the ram of|Exo.29.26|n
וּלְזַרְעוֹ|and for his offspring|Exo.28.43|n
בְּשֶׁמֶן|with oil|Exo.29.40|n
נִיחוֹחַ|soothing|Exo.29.18|n
הַכֻּתֹּנֶת|the tunic|Exo.29.5|n
יַעֲרֹךְ|he will arrange|Exo.27.21|a
וְאִיתָמָר|and Itamar|Exo.28.1|p
לְרָצוֹן|for acceptance|Exo.28.38|n
יֹתֶרֶת|the lobe of|Exo.29.22|n
לְמָנָה|to a portion|Exo.29.26|n
לְבַדִּים|for poles|Exo.30.4|n
מִמּוּל|from the in front of|Exo.28.27|n
לַמָּאוֹר|for the light|Exo.27.20|n
לִנְתָחָיו|into its pieces|Exo.29.17|n
בָּהֵמָּה|by them|Exo.30.4|o
קָדְשֵׁיהֶם|their holiness|Exo.28.38|n
וּבִגְדֵי|and the garments of|Exo.29.21|n
יַקְדִּישׁוּ|they will consecrate|Exo.28.38|a
לְקַדֵּשׁ|to consecrate|Exo.29.1|o
יַקְטִירֶנָּה|he will make smoke it|Exo.30.7|a
וְנֵסֶךְ|and a drink offering|Exo.29.40|n
הַנּוֹתָרִים|which remain over|Exo.28.10|o
וְעִשָּׂרֹן|and a tenth of|Exo.29.40|n
וְהִלְבַּשְׁתָּם|and you will clothe them|Exo.29.8|a
לְמָשְׁחָה|for anointing|Exo.29.29|n
וּפִתַּחְתָּ|and you will engrave|Exo.28.9|a
לְכָבוֹד|for glory|Exo.28.2|n
וְזָרַקְתָּ|and you will sprinkle|Exo.29.16|a
כִּתְפוֹת|the shoulder-pieces of|Exo.28.25|n
בַּסָּל|in the basket|Exo.29.3|n
וּבִשַּׁלְתָּ|and you will boil|Exo.29.31|a
מִצְנֶפֶת|a turban|Exo.28.4|n
הַמִּצְנָפֶת|the turban|Exo.28.37|n
וְאַבְנֵט|and a sash|Exo.28.4|n
יִקָּרֵעַ|it will be torn|Exo.28.32|a
וְרָקִיק|and a wafer|Exo.29.23|n
שׁוּלָיו|its skirt|Exo.28.33|n
יִזַּח|it will be displaced|Exo.28.28|a
שְׁמוֹתָם|their names|Exo.28.12|n
לְהַעֲלֹת|to lift up|Exo.27.20|o
מִדָּמוֹ|some of its blood|Exo.29.20|n
וְאֵילִם|and rams|Exo.29.1|n
וּבְגָדָיו|and his garments|Exo.29.21|n
כְּמִנְחַת|like the flour offering of|Exo.29.41|n
קִרְבּוֹ|its entrails|Exo.29.17|n
עֹרוֹ|its hide|Exo.29.14|n
הָעֲרְבַּיִם|the evenings|Exo.30.8|n
שַׁלְמֵיהֶם|their peace offerings|Exo.29.28|n
וְשָׂרַפְתָּ|and you will burn|Exo.29.34|a
שְׂפָתוֹ|its edge|Exo.28.26|n
צַלְעֹתָיו|its sides|Exo.30.4|n
מֻסַבֹּת|surrounded|Exo.28.11|o
נֵר|a lamp|Exo.27.20|n
וְכִהֲנוּ|and they will serve as kohanim|Exo.28.41|a
וְזָר|and a stranger|Exo.29.33|o
כְּתֵפֹת|shoulder-pieces|Exo.28.7|n
טוּר|a row of|Exo.28.17|n
צִדָּיו|its sides|Exo.30.4|n
קִירֹתָיו|its sides|Exo.30.3|n
לְזֵרוֹ|to its molding|Exo.30.4|n
וְחֵשֶׁב|and the girdle of|Exo.28.8|n
מֶחְבַּרְתּוֹ|its joining|Exo.28.27|n
כְּהֻנָּה|priesthood|Exo.29.9|n
וּכְרָעָיו|and its legs|Exo.29.17|n
פִּרְשׁוֹ|its offal|Exo.29.14|n
וְזֶרֶת|and a span|Exo.28.16|n
סַפִּיר|a sapphire|Exo.28.18|n
גַּגּוֹ|its top|Exo.30.3|n
אֹדֶם|a ruby|Exo.28.17|n
פִּטְדָה|a topaz|Exo.28.17|n
נֹפֶךְ|a turquoise|Exo.28.18|n
לֶשֶׁם|a jacinth|Exo.28.19|n
וְאַחְלָמָה|and an amethyst|Exo.28.19|n
וְיָשְׁפֵה|and a jasper|Exo.28.20|n
גַּבְלֻת|twisting|Exo.28.22|n
אֹתָכָה|you|Exo.29.35|o
תַּעֲשֶׂנּוּ|you will make it|Exo.28.15|a
לְקַח|take|Exo.29.1|a
וּבְצֵאתוֹ|and when he comes out|Exo.28.35|o
תְּצַוֶּה|you will command|Exo.27.20|a
מִשְּׁמֹתָם|of their names|Exo.28.10|n
וְנִשְׁמַע|and it will be heard|Exo.28.35|a
וּבְהַעֲלֹת|and when lifts up|Exo.30.8|o
וְעֹלָה|and a burnt offering|Exo.30.9|n
בְּמָקֹם|in a place|Exo.29.31|n
וּמִשֶּׁמֶן|and some of the oil of|Exo.29.21|n
קוֹלוֹ|its sound|Exo.28.35|n
כֻּפַּר|it was atoned|Exo.29.33|a
בְּכַפֶּרְךָ|when you making atonement|Exo.29.36|o
תְּכַפֵּר|you will make atonement|Exo.29.37|a
וְקָדַשׁ|and he will be holy|Exo.29.21|a
וְנִקְדַּשׁ|and it will be shown as holy|Exo.29.43|a
וְקִדַּשְׁתִּי|and I will consecrate|Exo.29.44|a
אֲקַדֵּשׁ|I will consecrate|Exo.29.44|a
הַשִּׁשָּׁה|the six|Exo.28.10|o
מִלֵּאתִיו|I have filled it|Exo.28.3|a
וּלְמַלֵּא|and to fill|Exo.29.29|o
לְמַלֵּא|to fill|Exo.29.33|o
תְּמַלֵּא|you will fill|Exo.29.35|a
לְכַסּוֹת|to cover|Exo.28.42|o
הוּרָם|it was raised|Exo.29.27|a`,
`אוֹ|or|Exo.30.20|o
הַהוּא|that|Exo.32.28|o
מֵעַל|from on|Exo.32.12|o
וַיִּשְׁמַע|and he heard|Exo.32.17|a
קְטֹרֶת|incense|Exo.30.35|n
קוֹל|the sound of|Exo.32.17|n
לֵוִי|Levi|Exo.32.26|p
עֲבֹדַת|the service of|Exo.30.16|n
וַאֲנִי|and I|Exo.31.6|o
מְצַוְּךָ|commanding you|Exo.34.11|o
הַשָּׁמָיִם|the heavens|Exo.32.13|n
תֹּאכַל|you will eat|Exo.34.18|a
לְאַבְרָהָם|to Avraham|Exo.33.1|p
אַחֵר|another|Exo.34.14|o
הַשֻּׁלְחָן|the table|Exo.30.27|n
יוּמָת|he will be put to death|Exo.31.14|a
לֵךְ|go|Exo.32.34|a
יְהוֹשֻׁעַ|Yehoshua|Exo.32.17|p
הַשַּׁבָּת|the Shabbat|Exo.31.14|n
וְעָשׂוּ|and they will make|Exo.31.6|a
הַלֻּחֹת|the tablets|Exo.32.16|n
תּוּכַל|you will be able|Exo.33.20|a
וּמָשַׁחְתָּ|and you will anoint|Exo.30.26|a
לְשָׁרֵת|to serve|Exo.30.20|o
אָהֳלוֹ|his tent|Exo.33.8|n
מָצָאתִי|I have found|Exo.33.13|a
לְכַהֵן|to serve as kohanim|Exo.30.30|o
הָרָעָה|the harm|Exo.32.12|n
וָמָעְלָה|and up -wards|Exo.30.14|o
וַיַּשְׁכֵּם|and he rose early|Exo.34.4|a
אַרְצְךָ|your land|Exo.34.24|n
אַרְבֶּה|I will increase|Exo.32.13|a
הַכִּיֹּר|the laver|Exo.30.28|n
אֶעֱלֶה|I will go up|Exo.32.30|a
קְשֵׁה|stiff of|Exo.32.9|o
עֹלֹת|burnt offerings|Exo.32.6|n
עֲשֵׂה|make|Exo.32.1|a
יֶדְכֶם|your hand|Exo.32.29|n
הָאֹהֱלָה|to the tent|Exo.33.8|n
וַיָּקֻמוּ|and they arose|Exo.32.6|a
יִחַר|it burn|Exo.32.22|a
כִּדְבַר|according to the word of|Exo.32.28|n
בְּקִרְבֶּךָ|in your midst|Exo.34.12|n
תִּכְרֹת|you should make|Exo.34.12|a
לְפָנֵינוּ|before us|Exo.32.1|n
יֵלְכוּ|they will go|Exo.32.1|a
עֵגֶל|a calf of|Exo.32.4|n
הָעֵגֶל|the calf|Exo.32.19|n
אָמַרְתָּ|you have said|Exo.33.12|a
עַמּוּד|the pillar of|Exo.33.9|n
בְּקִרְבְּךָ|in your midst|Exo.33.3|n
וַיְמַהֵר|and he hurried|Exo.34.8|a
הָעֹבֵר|passes over|Exo.30.13|o
כְּתֻבִים|written|Exo.31.18|o
הוֹצֵאתָ|you brought out|Exo.32.11|a
חֲטָאתֶם|you have sinned|Exo.32.30|a
כָּרִאשֹׁנִים|like the former|Exo.34.1|o
נַעַר|a young man|Exo.33.11|n
וְחַג|and the festival of|Exo.34.22|n
תִּשְׁבֹּת|you will rest|Exo.34.21|a
חֲטָאָה|a sin|Exo.32.21|n
וֶהְיֵה|and be|Exo.34.2|a
מִיָּדָם|from their hand|Exo.32.4|n
וּבְיָד|and by a hand|Exo.32.11|n
מִשְּׁנֵי|from two|Exo.32.15|o
וְשָׁלַחְתִּי|and I will send|Exo.33.2|a
חַטַּאתְכֶם|your sin|Exo.32.30|n
זַרְעֲכֶם|your offspring|Exo.32.13|n
גְּבוּלֶךָ|your territory|Exo.34.24|n
זַיִת|olive|Exo.30.24|n
מָצָאתָ|you have found|Exo.33.12|a
וְרָחֲצוּ|and they will wash|Exo.30.19|a
קָרַן|it shone|Exo.34.29|a
מִדַּבֵּר|from speaking|Exo.34.33|o
וְעָלִיתָ|and you will go up|Exo.34.2|a
יָדַעְנוּ|we know|Exo.32.1|a
לַבֹּקֶר|to the morning|Exo.34.2|n
וְנִצַּבְתָּ|and you will stand|Exo.33.21|a
כְּבֹדִי|my glory|Exo.33.22|n
וַיַּשְׁלֵךְ|and he threw down|Exo.32.19|a
תְּבַשֵּׁל|you will boil|Exo.34.26|a
פָּנָי|my face|Exo.33.20|n
לִרְאֹת|to see|Exo.33.20|o
וְהַבָּקָר|and the cattle|Exo.34.3|n
הַגּוֹי|the nation|Exo.33.13|n
רַגְלֵיהֶם|their feet|Exo.30.19|n
מִקְנְךָ|your livestock|Exo.34.19|n
אַפִּי|my anger|Exo.32.10|n
בַּחֲלֵב|in the milk of|Exo.34.26|n
לְזִכָּרוֹן|a memorial|Exo.30.16|n
קְצִיר|the harvest of|Exo.34.22|n
גְּדִי|a kid|Exo.34.26|n
בֹּאוֹ|he went|Exo.33.8|o
וַתְּדַבֵּר|and you said|Exo.32.13|a
לֵרָאוֹת|to present yourself|Exo.34.24|o
הוֹצִיאָם|he brought them out|Exo.32.12|a
צֵאתוֹ|he came out|Exo.34.34|o
הֶעֱלָנוּ|he brought us up|Exo.32.1|a
הֶעֱלוּךָ|they brought you up|Exo.32.4|a
הֶעֱלִיתָ|you have brought up|Exo.33.1|a
עָבְרִי|I have passed by|Exo.33.22|o
וְעָמַד|and it stood|Exo.33.9|a
כָּרַתִּי|I have made|Exo.34.27|a
כַּפִּי|my palm|Exo.33.22|n
יֶחֱרֶה|does it burn|Exo.32.11|a
נִזְמֵי|the rings of|Exo.32.2|n
מִכְתַּב|the writing of|Exo.32.16|n
דָּק|it was fine|Exo.32.20|a
הַמַּסְוֶה|the veil|Exo.34.34|n
דְּרוֹר|flowing|Exo.30.23|n
רֹקַח|the perfume of|Exo.30.25|n
אֹמֵר|saying|Exo.33.12|o
הֵבֵאתָ|you have brought|Exo.32.21|a
וְהָבִיאוּ|and bring|Exo.32.2|a
וּבְבֹא|and when went|Exo.34.34|o
וַיְצַוֵּם|and he commanded them|Exo.34.32|a
בְּעֵינַי|in my view|Exo.33.17|n
וּבְנֹתֵיכֶם|and your daughters|Exo.32.2|n
לְמוֹעֵד|to the appointed time of|Exo.34.18|n
בְּקִרְבֵּנוּ|in our midst|Exo.34.9|n
יִקְדָּשׁ|it will be holy|Exo.30.29|a
זִבְחִי|my sacrifice|Exo.34.25|n
הַשָּׁקֶל|the shekel|Exo.30.15|n
לְמִי|to whom?|Exo.32.24|o
וַהֲסִרֹתִי|and I will remove|Exo.33.23|a
סָרוּ|they have turned aside|Exo.32.8|a
אַפְּךָ|your anger|Exo.32.11|n
יִרְחֲצוּ|they will wash|Exo.30.20|a
כְּכַלֹּתוֹ|when he finished|Exo.31.18|o
לַהֲרֹג|to kill|Exo.32.12|o
מַלְאָכִי|my angel|Exo.32.34|n
בְּשֶׂה|with a sheep|Exo.34.20|n
שִׁבַּרְתָּ|you shattered|Exo.34.1|a
שָׁבַת|he rested|Exo.31.17|a
בְּאֶצְבַּע|by the finger of|Exo.31.18|n
מַצֵּבֹתָם|their sacred pillars|Exo.34.13|n
וַיִּתְיַצֵּב|and he stood|Exo.34.5|a
וַיַּשְׁכִּימוּ|and they rose early|Exo.32.6|a
הַכִּיּוֹר|the laver|Exo.31.9|n
שָׁבֻעֹת|weeks|Exo.34.22|o
וּבְדַעַת|and with knowledge|Exo.31.3|n
בְּשָׂמִים|spices|Exo.30.23|n
חִטִּים|wheat|Exo.34.22|n
מַחֲשָׁבֹת|designs|Exo.31.4|n
מֵחֲרוֹן|from the burning of|Exo.32.12|n
לְמוֹקֵשׁ|a snare|Exo.34.12|n
וַעֲרַפְתּוֹ|and its you will break neck|Exo.34.20|a
פְּסָל|cut out|Exo.34.1|a
רַחוּם|compassionate|Exo.34.6|o
בִּבְנוֹ|on his son|Exo.32.29|n
וַיַּעֲשֵׂהוּ|and he made it|Exo.32.4|a
וּפָנַי|and my face|Exo.33.23|n
עַמֶּיהָ|its kinspeople|Exo.31.14|n
בְּעַמֶּךָ|on your people|Exo.32.11|n
לְעַמֶּךָ|to your people|Exo.32.12|n
וְעַמֶּךָ|and your people|Exo.33.16|n
וְעַמְּךָ|and your people|Exo.33.16|n
בְּדַבְּרוֹ|because he had spoken|Exo.34.29|o
הַרְאֵנִי|show me|Exo.33.18|a
יִרְאַנִי|he will see me|Exo.33.20|a
יֵרָא|he be seen|Exo.34.3|a
מִיָּדָיו|from his hands|Exo.32.19|n
אָכַל|he ate|Exo.34.28|a
יֵלֵכוּ|they will go|Exo.33.14|a
הֹלְכִים|going|Exo.33.15|o
בְּלֶכְתְּךָ|by going you|Exo.33.16|o
יֵלֶךְ|let him go|Exo.34.9|a
וּבְאָחִיו|and on his brother|Exo.32.29|n
יְצֻוֶּה|he was commanded|Exo.34.34|a
בְּעֵינָי|in my view|Exo.33.12|n
לַקֹּדֶשׁ|for the holy place|Exo.31.11|o
מִבְּנֹתָיו|some of his daughters|Exo.34.16|n
הֶעֱלֵיתָ|you brought up|Exo.32.7|a
הַעַל|bring up|Exo.33.12|a
תַּעֲלֵנוּ|you bring us up|Exo.33.15|a
בַּעֲלֹתְךָ|when you going up|Exo.34.24|o
מִזְבְּחֹתָם|their altars|Exo.34.13|n
קָרָאתִי|I have called|Exo.31.2|a
וָשׁוּבוּ|and return|Exo.32.27|a
הוֹדַעְתַּנִי|you have made know me|Exo.33.12|a
יְדַעְתִּיךָ|I know you|Exo.33.12|a
הוֹדִעֵנִי|show me|Exo.33.13|a
וְאֵדָעֲךָ|so I may know you|Exo.33.13|o
וָאֵדָעֲךָ|and I have known you|Exo.33.17|a
וְשַׂמְתִּיךָ|and I will put you|Exo.33.22|a
בֶּהָרִים|in the mountains|Exo.32.12|n
שְׁמָר|observe|Exo.34.11|a
בְּקָמֵיהֶם|among rise against them|Exo.32.25|o
וְחַטָּאָה|and sin|Exo.34.7|n
פָּקְדִי|I visit|Exo.32.34|o
וּפָקַדְתִּי|and I will visit|Exo.32.34|a
וּבַמֶּה|and how?|Exo.33.16|o
אַעֲבִיר|I will cause to pass by|Exo.33.19|a
בַּעֲבֹר|when passes by|Exo.33.22|o
לָאֲלָפִים|to thousands|Exo.34.7|o
דְּרָכֶךָ|your ways|Exo.33.13|n
כִּשְׁלֹשֶׁת|about three|Exo.32.28|o
לְזַרְעֲכֶם|to your offspring|Exo.32.13|n
בָּעֵדָה|among the congregation|Exo.34.31|n
אוֹרִישׁ|I will dispossess|Exo.34.24|a
בְּבַד|in a part|Exo.30.34|n
הוֹרֵד|take down|Exo.33.5|a
בְּרֶדֶת|when came down|Exo.34.29|o
בְּרִדְתּוֹ|when he came down|Exo.34.29|o
מִזִּבְחוֹ|some of his sacrifice|Exo.34.15|n
תִּכְרֹתוּן|you will cut down|Exo.34.13|a
וּבְלֵב|and in the heart of|Exo.31.6|n
וְרַגְלֵיהֶם|and their feet|Exo.30.21|n
וָאֲמַלֵּא|and I have filled|Exo.31.3|a
מִשַּׁעַר|from gate|Exo.32.27|n
לָשַׁעַר|to gate|Exo.32.27|n
אַפֶּךָ|your anger|Exo.32.12|n
וַיֵּאָסְפוּ|and they gathered themselves|Exo.32.26|a
וְנָטָה|and he pitched|Exo.33.7|a
שָׁתָה|he drank|Exo.34.28|a
עַנּוֹת|singing|Exo.32.18|o
תִּשְׁחַט|you must slaughter|Exo.34.25|a
וַאֲכַלֵּם|so I may make an end of them|Exo.32.10|o
וּלְכַלֹּתָם|and to make an end of them|Exo.32.12|o
אֲכֶלְךָ|I should make an end of you|Exo.33.3|a
וְכִלִּיתִיךָ|and I will make an end of you|Exo.33.5|a
וְהַקְּטֹרֶת|and the incense|Exo.30.37|n
וַיַּגִּשׁוּ|and they brought near|Exo.32.6|a
וַיִּשְׁתָּחוּ|and he bowed down|Exo.34.8|a`,
`לֵאמֹר|saying|Exo.35.4|o
בֶּן|son of|Exo.35.30|n
לַעֲשׂוֹת|to do|Exo.35.29|o
הָאֶחָד|one|Exo.36.21|o
טָהוֹר|pure|Exo.37.2|o
לְמַטֵּה|of the tribe of|Exo.35.30|n
אֵשׁ|fire|Exo.35.3|n
עֲשָׂרָה|ten|Exo.38.12|n
עֲדַת|the congregation of|Exo.35.1|n
הָאֹהֶל|the tent|Exo.36.18|n
שֶׁמֶן|the oil of|Exo.35.14|n
אֵילִם|rams|Exo.35.7|n
בִּגְדֵי|the garments of|Exo.35.19|n
מִזֶּה|from this|Exo.37.8|o
שָׁנִי|scarlet|Exo.35.6|n
הַיְרִיעָה|the curtain|Exo.36.9|n
הֵמָּה|they|Exo.36.4|o
וְאַדְנֵיהֶם|and their bases|Exo.36.30|n
כָּסֶף|silver|Exo.36.26|n
תְּרוּמַת|the contribution of|Exo.35.5|n
הַקֶּרֶשׁ|the frame|Exo.36.21|n
הֵבִיאוּ|they brought|Exo.35.21|a
טַבְּעֹת|the rings of|Exo.37.3|n
בַּדָּיו|its poles|Exo.35.12|n
קְחוּ|take|Exo.35.5|a
תְּרוּמָה|a contribution|Exo.35.5|n
הַקָּנִים|the branches|Exo.37.19|n
קְצוֹת|the ends of|Exo.37.7|n
לַעֲשֹׂת|to do|Exo.35.1|o
הַקְּרָשִׁים|the frames|Exo.36.20|n
קַרְנֹתָיו|its horns|Exo.37.25|n
הָאַחַת|one|Exo.36.9|o
שַׁבַּת|a Shabbat of|Exo.35.2|n
וַיְצַף|and he overlaid|Exo.36.34|a
לֻלָאֹת|loops|Exo.36.12|n
חֹשֵׁב|a skillful worker|Exo.36.8|o
וַיִּצֹק|and he cast|Exo.36.36|a
הַקְּטֹרֶת|incense|Exo.35.15|n
הַמָּאוֹר|the light|Exo.35.14|n
וַחֲמִשָּׁה|and five|Exo.36.32|o
כַּנּוֹ|its base|Exo.35.16|n
לְקַרְשֵׁי|for the frames of|Exo.36.31|n
וְרֹחַב|and breadth|Exo.36.9|n
מִקָּצָה|from an end|Exo.36.11|n
כְּרֻבִים|cherubim|Exo.36.8|n
גְּבִעִים|cups|Exo.37.19|n
וָוֵי|the hooks of|Exo.38.10|n
וַחֲשֻׁקֵיהֶם|and their bands|Exo.36.38|n
מְשֻׁקָּדִים|shaped like almond blossoms|Exo.37.19|o
הַשָּׁנִי|the scarlet|Exo.35.25|n
נִמְצָא|it was found|Exo.35.23|a
עַמֻּדֵיהֶם|their pillars|Exo.38.15|n
חֲכַם|skillful of|Exo.35.10|o
חָכְמָה|skill|Exo.36.1|n
בְּצַלְאֵל|Betzalel|Exo.35.30|p
יִתְדֹת|the tent pegs of|Exo.35.18|n
עַמּוּדֵיהֶם|their pillars|Exo.38.10|n
יֹצְאִים|going out|Exo.37.18|o
לְשֵׁשֶׁת|for six|Exo.37.19|o
וַיְמַלֵּא|and he has filled|Exo.35.31|a
בַּטַּבָּעֹת|in the rings|Exo.37.5|n
הַקָּצֶה|the end|Exo.36.33|n
קְנֵי|the branches of|Exo.37.18|n
צַלְעוֹ|its side|Exo.37.3|n
כַּפְתֹּר|a bulb|Exo.37.19|n
מִלֻּאִים|setting|Exo.35.9|n
וּפְרָחֶיהָ|and its blossoms|Exo.37.17|n
וּבַחֲרֹשֶׁת|and in the carving of|Exo.35.33|n
שֹׁהַם|onyx|Exo.35.9|n
וְלִפְאַת|and for the side of|Exo.38.11|n
וַיְחַבֵּר|and he joined|Exo.36.10|a
קְרָשָׁיו|its frames|Exo.35.11|n
וְלִקְטֹרֶת|and for the incense of|Exo.35.8|n
מְנֹרַת|the lampstand of|Exo.35.14|n
בַּקָּנֶה|on the branch|Exo.37.19|n
וְלַחֹשֶׁן|and for the breastpiece|Exo.35.9|n
מָסָךְ|a screen|Exo.36.37|n
הַמַּחְתֹּת|the fire-pans|Exo.38.3|n
וּמִכְסֵה|and a covering of|Exo.36.19|n
בְּחָכְמָה|with skill|Exo.35.26|n
חָרָשׁ|an engraver|Exo.35.35|n
לִבָּם|their heart|Exo.35.29|n
לְמַעְלָה|upwards|Exo.37.9|o
הָאַרְגָּמָן|the purple|Exo.35.25|n
נְשָׂאוֹ|it lifted him|Exo.35.21|a
לַבַּדִּים|for the poles|Exo.37.14|n
לִמְלֶאכֶת|for the work of|Exo.35.21|n
לְשַׁעַר|to the gate of|Exo.38.15|n
עַמֻּדָיו|its pillars|Exo.35.11|n
הָעַמּוּדִים|the pillars|Exo.38.11|n
לָאֵפוֹד|for the ephod|Exo.35.9|n
וַיַּקְהֵל|and he assembled|Exo.35.1|a
בַּמַּחְבָּרֶת|in the joined set|Exo.36.11|n
וַחֲשׁוּקֵיהֶם|and their bands|Exo.38.12|n
וְצִפּוּי|and the overlay of|Exo.38.17|n
נְדִיב|the willing of|Exo.35.5|n
וְכוּמָז|and ornament|Exo.35.22|n
טָווּ|they spun|Exo.35.25|a
לָאֹהֶל|for the tent|Exo.36.19|n
וָכֶסֶף|and silver|Exo.35.5|n
וּבַכֶּסֶף|and in silver|Exo.35.32|n
בַּזָּהָב|in gold|Exo.35.32|n
לְשֶׁמֶן|for the oil of|Exo.35.8|n
עֹמְדִים|standing upright|Exo.36.20|o
וְאַמָּתַיִם|and two cubits|Exo.37.25|n
לַמְּלָאכָה|for the work|Exo.36.5|n
לְמַלֹּאת|to fill|Exo.35.33|o
אֲדָנֶיהָ|its bases|Exo.35.17|n
וּבַנְּחֹשֶׁת|and in bronze|Exo.35.32|n
בַּיְרִיעָה|on the curtain|Exo.36.12|n
בַּתְּכֵלֶת|in the violet stuff|Exo.35.35|n
הַשֵּׁשׁ|the fine linen|Exo.35.25|n
בִּשְׂפַת|on the edge of|Exo.36.11|n
וְחֹשֵׁב|and a skillful worker|Exo.35.35|o
וְקָנָהּ|and its shaft|Exo.37.17|n
וּבַמְּנֹרָה|and on the lampstand|Exo.37.20|n
וְצִפָּה|and he overlaid|Exo.36.38|a
הֵנִיף|he waved|Exo.35.22|a
מֹשְׁבֹתֵיכֶם|your dwelling places|Exo.35.3|n
וּכְרוּב|and a cherub|Exo.37.8|n
לַבְּרִיחִם|for the bars|Exo.36.34|n
קְעָרֹתָיו|its dishes|Exo.37.16|n
וְיַחְדָּו|and together|Exo.36.29|o
וּלְהוֹרֹת|and to teach|Exo.35.34|o
וְלַכָּתֵף|and for the side|Exo.38.15|n
בְּכַנְפֵיהֶם|with their wings|Exo.37.9|n
פֹּרְשֵׂי|spreading out|Exo.37.9|o
לֻלְאֹת|the loops of|Exo.36.11|n
מִצִּדֶּיהָ|from its sides|Exo.37.18|n
וָפָרַח|and a blossom|Exo.37.19|n
בַּקְּרָסִים|with the hooks|Exo.36.13|n
וּלְיַרְכְּתֵי|and for the innermost parts of|Exo.36.27|n
לַיַּרְכָתַיִם|for the innermost parts|Exo.36.32|n
מִסְגֶּרֶת|a rim of|Exo.37.12|n
הַמִּסְגֶּרֶת|the rim|Exo.37.14|n
מִכְבָּר|a grating|Exo.38.4|n
וַיִּכָּלֵא|and it was restrained|Exo.36.6|a
הַקִּיצֹנָה|outermost|Exo.36.17|o
רֶשֶׁת|a net of|Exo.38.4|n
וּמַלְקָחֶיהָ|and its tongs|Exo.37.23|n
טֹפַח|a hand breadth|Exo.37.12|n
לִמְקֻצְעֹת|for corners of|Exo.36.28|o
הַתִּיכֹן|middle|Exo.36.33|o
פִּנֹּתָיו|its corners|Exo.38.2|n
אֹתָנָה|them|Exo.35.26|o
עֹשֵׂי|doers of|Exo.35.35|o
הָעֹשִׂים|who were doing|Exo.36.4|o
בְּעֹשֵׂי|among did|Exo.36.8|o
יְבִיאֶהָ|let him bring it|Exo.35.5|a
מֵהָבִיא|from bringing|Exo.36.6|o
בְּיָדֶיהָ|with her hands|Exo.35.25|n
יָדֹת|hands|Exo.36.22|n
לְקָרְבָה|to draw near|Exo.36.2|o
וַיַּעֲבִירוּ|and they caused to pass|Exo.36.6|a
אֵלִים|rams|Exo.36.19|n
וּלְבִגְדֵי|and for the garments of|Exo.35.21|n
וּלְשֶׁמֶן|and for the oil of|Exo.35.28|n
בְּאַרְבַּע|on four|Exo.38.5|o
אַמֹּות|cubits|Exo.36.21|n
וְהַנְּשִׂאִם|and the leaders|Exo.35.27|n
לִבָּן|their heart|Exo.35.26|n
מַרְבִּים|multiplying|Exo.36.5|o
מִמְּלַאכְתּוֹ|from his work|Exo.36.4|n
וְהַמְּלָאכָה|and the work|Exo.36.7|n
כַּפֹּתָיו|its pans|Exo.37.16|n
וְהָאֲדָנִים|and the bases|Exo.38.17|n
לָעַמֻּדִים|for the pillars|Exo.38.17|n
עַמֻּדֵי|the pillars of|Exo.38.17|n
וְעַמֻּדֵיהֶם|and their pillars|Exo.38.19|n
מֵרִים|contributed|Exo.35.24|o`,
`שָׁם|there|Exo.40.3|o
אֹהֶל|the tent of|Exo.38.30|n
וַיַּעַשׂ|and he made|Exo.38.30|a
מִמֶּנּוּ|from it|Exo.39.5|o
בָּנָיו|his sons|Exo.39.41|n
וַיַּעֲשׂוּ|and they did|Exo.39.32|a
הָרִאשׁוֹן|first|Exo.40.2|o
מָשְׁזָר|twisted|Exo.39.2|o
כֵּלָיו|its articles|Exo.39.33|n
הָאֵפֹד|the ephod|Exo.39.2|n
כְּלֵי|the articles of|Exo.38.30|n
הָאָרֹן|the holy ark|Exo.40.3|n
שֶׁקֶל|shekel|Exo.38.24|n
הַזָּהָב|gold|Exo.39.3|n
אֲלָפִים|thousand|Exo.38.26|o
אֲדָנִים|bases|Exo.38.27|n
וְשַׂמְתָּ|and you will put|Exo.40.3|a
אֲרוֹן|the holy ark of|Exo.40.3|n
הַמְּנֹרָה|the lampstand|Exo.39.37|n
וַיִּתְּנוּ|and they put|Exo.39.16|a
הַבַּדִּים|the poles|Exo.40.20|n
תַּקְרִיב|you will bring near|Exo.40.14|a
אַדְנֵי|the bases of|Exo.38.27|n
לַיְלָה|night|Exo.40.38|n
אָרְכּוֹ|its length|Exo.39.9|n
הַטַּבָּעֹת|the rings|Exo.39.16|n
כִּכָּר|talent|Exo.38.24|n
הַמְּלָאכָה|the work|Exo.39.43|n
וְהַטּוּר|and the row|Exo.39.11|n
פִּתּוּחֵי|the engravings of|Exo.39.6|n
קַלְעֵי|the curtains of|Exo.39.40|n
עֹרֹת|the skins of|Exo.39.34|n
יִסְעוּ|they set out|Exo.40.36|a
מִכְסֵה|the covering of|Exo.39.34|n
תָּקִים|you will set up|Exo.40.2|a
רָאשֵׁיהֶם|their tops|Exo.38.28|n
וּבְתוֹךְ|and in among|Exo.39.3|n
הַפֶּתַח|the entrance|Exo.40.5|n
הַשֶּׁקֶל|the shekel|Exo.38.26|n
וְהִלְבַּשְׁתָּ|and you will clothe|Exo.40.13|a
כִּתְפֹת|the shoulder-pieces of|Exo.39.7|n
הָעֲבֹתֹת|the cords|Exo.39.17|n
שׁוּלֵי|the skirts of|Exo.39.24|n
צִיץ|the plate of|Exo.39.30|n
הַחֹדֶשׁ|the month|Exo.40.2|n
כֻּתֳּנֹת|tunics|Exo.40.14|n
וַיָּקֶם|and he set up|Exo.40.18|a
מַסְעֵיהֶם|their journeyings|Exo.40.36|n
שְׁמֹת|the names of|Exo.39.14|n
בְּתוֹכוֹ|in middle of it|Exo.39.23|n
כְּמַעֲשֵׂה|like the work of|Exo.39.8|n
יָכֹל|he was able|Exo.40.35|a
וְרָחַצְתָּ|and you will wash|Exo.40.12|a
שָׂפָה|an edge|Exo.39.23|n
וּכְבוֹד|and the glory of|Exo.40.34|n
בְּרִיחָיו|its bars|Exo.39.33|n
מַחֲצִית|half of|Exo.38.26|n
הָרִמֹּנִים|the pomegranates|Exo.39.25|n
מְעִיל|the robe of|Exo.39.22|n
הַבָּד|linen|Exo.39.28|n
הַשֹּׁהַם|the onyx|Exo.39.6|n
מִשְׁבְּצֹת|the filigree settings of|Exo.39.6|n
עֲבֹת|cordage|Exo.39.15|n
חֹתָם|a seal|Exo.39.14|n
חוֹתָם|a seal|Exo.39.6|n
נֹכַח|opposite to|Exo.40.24|o
מִכְבַּר|the grating of|Exo.38.30|n
כָּפוּל|folded double|Exo.39.9|o
אֹרֵג|a weaver|Exo.39.22|o
שַׁרְשְׁרֹת|the chains of|Exo.39.15|n
הַשְּׂרָד|the woven material|Exo.39.41|n
וַיִּתְּנֻם|and they put them|Exo.39.18|a
מָשְׁחָתָם|their anointing|Exo.40.15|n
מוּסַבֹּת|surrounded|Exo.39.13|o
וְרִמֹּן|and a pomegranate|Exo.39.26|n
לִשְׁנֵים|for two|Exo.39.14|o
בָּיְתָה|to inside|Exo.39.19|n
לְפִיו|to its opening|Exo.39.23|n
וְהָאֲבָנִים|and the stones|Exo.39.14|n
כְּמַעֲשֵׂהוּ|like its workmanship|Exo.39.5|n
אֲדָנָיו|its bases|Exo.40.18|n
עַמּוּדָיו|its pillars|Exo.40.18|n
לְרָחְצָה|for washing|Exo.40.30|o
מִטַּבְּעֹתָיו|from its rings|Exo.39.21|n
שָׁבֶט|tribe|Exo.39.14|n
אֵפֹד|ephod|Exo.39.8|n
מָשַׁחְתָּ|you anointed|Exo.40.15|a
וּבָאַרְגָּמָן|and in the purple|Exo.38.23|n
נֶגְבָּה|south -ward|Exo.40.24|n
וַיַּעֲרֹךְ|and he arranged|Exo.40.23|a
וַיִּפְרֹשׂ|and he spread out|Exo.40.19|a
הַטּוּר|the row|Exo.39.10|n
קְרָסָיו|its hooks|Exo.39.33|n
בִּפְתִיל|with a cord of|Exo.39.21|n
מִשְׁבְּצוֹת|the filigree settings of|Exo.39.13|n
חֵשֶׁב|the girdle of|Exo.39.21|n
וְרֹקֵם|and a worker in colors|Exo.38.23|o
זֶרֶת|a span|Exo.39.9|n
מִכְנְסֵי|the undergarments of|Exo.39.28|n
בֶּקַע|a beka|Exo.38.26|n
אֲפֻדָּתוֹ|its ephod|Exo.39.5|n
וּבָרֶקֶת|and a beryl|Exo.39.10|n
וְיָהֲלֹם|and an emerald|Exo.39.11|n
שְׁבוֹ|an agate|Exo.39.12|n
תַּרְשִׁישׁ|a chrysolite|Exo.39.13|n
תַּחְרָא|a collar|Exo.39.23|n
הֶעָשׂוּי|that was used|Exo.38.24|o
נָתְנוּ|they put|Exo.39.18|a
וְאִתּוֹ|and with him|Exo.38.23|o
וְהַעֲלֵיתָ|and you will lift up|Exo.40.4|a
וּבְהֵעָלוֹת|and when was taken up|Exo.40.36|o
יֵעָלֶה|it was taken up|Exo.40.37|a
הֵעָלֹתוֹ|was taken it up|Exo.40.37|o
וְלַמִּזְבֵּחַ|and the altar|Exo.40.33|n
לִמְאַת|for one hundred|Exo.38.27|o
וּבְקָרְבָתָם|and when they drew near|Exo.40.32|o
הוּקַם|it was set up|Exo.40.17|a
פֻּקַּד|it was recorded|Exo.38.21|a
וּפִי|and the opening of|Exo.39.23|n
וְאֶלֶף|and one thousand|Exo.38.25|o
הָאֶלֶף|the one thousand|Exo.38.28|o
וְאַלְפַּיִם|and two thousand|Exo.38.29|o
עוֹרֹת|the skins of|Exo.39.34|n
לְשֵׁשׁ|to six|Exo.38.26|o
לָאָדֶן|for base|Exo.38.27|n
לָעַמּוּדִים|for the pillars|Exo.38.28|n
עַמֻּדֶיהָ|its pillars|Exo.39.40|n
יִרְחָצוּ|they washed|Exo.40.32|a
וַתֵּכֶל|and it was finished|Exo.39.32|a`,
`הַכֹּהֵן|the kohen|Lev.1.7|n
אֶחָד|one|Lev.5.7|o
תִּהְיֶה|it will be|Lev.2.5|a
אִתּוֹ|with him|Lev.5.23|o
עִזִּים|goats|Lev.4.23|n
בַּשֶּׁמֶן|with oil|Lev.2.4|n
בְּכֹל|in all|Lev.3.17|n
הַבְּהֵמָה|the livestock|Lev.1.2|n
לְאַהֲרֹן|to Aharon|Lev.2.3|p
וְהֵבִיא|and he will bring|Lev.4.4|a
חָטָא|he has sinned|Lev.4.23|a
חֵלֶב|the fat of|Lev.4.8|n
אִשֵּׁה|a fire offering of|Lev.1.9|n
לְרֵיחַ|to an odor of|Lev.2.12|n
וְנָתְנוּ|and they will put|Lev.1.7|a
עֵד|a witness|Lev.5.1|n
מִדַּם|some of the blood of|Lev.4.5|n
מָצָא|he found|Lev.5.23|a
נְקֵבָה|a female|Lev.3.1|o
יַקְרִיב|he will present|Lev.1.2|a
הַפָּרֹכֶת|the curtain|Lev.4.17|n
תַּשִּׂיג|it will reach|Lev.5.11|a
וְאָשֵׁם|and he will be guilty|Lev.4.22|a
יֹסֵף|let him add|Lev.5.24|a
הַיּוֹנָה|the dove|Lev.1.14|n
הַיֹּתֶרֶת|the lobe|Lev.3.4|n
מֵאֵלֶּה|of these|Lev.5.4|o
יְסִירֶנָּה|he will remove it|Lev.3.4|a
תֵּעָשֶׂה|it will be made|Lev.2.7|a
פָּרֹכֶת|the curtain of|Lev.4.6|n
תֵּעָשֶׂינָה|they will be done|Lev.4.2|a
וְזָרְקוּ|and they will sprinkle|Lev.1.5|a
יִשְׁפֹּךְ|he will pour out|Lev.4.7|a
הָעֵצִים|the wood|Lev.1.8|n
יֶחֱטָא|he will sin|Lev.4.3|a
בְּעֶרְכְּךָ|by your valuation|Lev.5.15|n
הַכֹּל|everything|Lev.1.9|n
קָרְבָּן|a present|Lev.1.2|n
הָעִזִּים|the goats|Lev.1.10|n
שָׁמֶן|oil|Lev.2.6|n
בְּלוּלֹת|mixed|Lev.2.4|o
יָסִיר|he will remove|Lev.4.31|a
וְנֶעְלַם|and it will be hidden|Lev.4.13|a
יָרִים|he will lift up|Lev.4.8|a
לְבֹנָה|frankincense|Lev.2.1|n
וְהַכֹּהֵן|and the kohen|Lev.5.16|n
יַעֲלוּ|they will go up|Lev.2.12|a
דָּמָהּ|its blood|Lev.4.30|n
מַצֹּת|unleavened bread|Lev.2.4|n
כֶּשֶׂב|a young ram|Lev.3.7|n
יַבְדִּיל|he will separate|Lev.1.17|a
וְהַנּוֹתֶרֶת|and the remainder|Lev.2.3|o
מֶלַח|the salt of|Lev.2.13|n
דֵּי|the sufficiency of|Lev.5.7|n
תַּנּוּר|an oven|Lev.2.4|n
דְּבַשׁ|honey|Lev.2.11|n
וֶהֱבִיאָהּ|and he will bring it|Lev.2.2|a
מֵאַחַת|any one|Lev.4.2|o
מֵעֵינֵי|from the eyes of|Lev.4.13|n
וְהִקְרִיבוּ|and they will present|Lev.1.5|a
וְהִקְרִיבוֹ|and he will present it|Lev.1.15|a
הוֹדַע|it has been made known|Lev.4.23|a
יָדָע|he knew|Lev.5.1|a
וְקִרְבּוֹ|and its entrails|Lev.1.9|n
קָרְבָּנֶךָ|your present|Lev.2.5|n
יִרְחַץ|he will wash|Lev.1.9|a
וְהִקְטִירָם|and he will make smoke them|Lev.3.16|a
לְהֵיטִיב|to do good|Lev.5.4|o
בָּהֵנָּה|by them|Lev.5.22|o
וְעָרְכוּ|and they will arrange|Lev.1.7|a
הַכְּלָיוֹת|the kidneys|Lev.3.4|n
קִיר|the side of|Lev.1.15|n
בִּשְׁבֻעָה|in an oath|Lev.5.4|n
לְבֹנָתָהּ|its frankincense|Lev.2.2|n
לִנְתָחֶיהָ|into its pieces|Lev.1.6|n
וְנִתַּח|and he will cut in pieces|Lev.1.6|a
קֻמְצוֹ|his handful|Lev.2.2|n
וְקָמַץ|and he will take a handful|Lev.2.2|a
וּמָלַק|and he will nip off|Lev.1.15|a
שֶׁפֶךְ|the pouring out of|Lev.4.12|n
שְׂעִירַת|a female goat of|Lev.4.28|n
לוֹא|not|Lev.5.1|o
וְהֵבִיאוּ|and they will bring|Lev.4.14|a
מֵאֹהֶל|from the tent of|Lev.1.1|n
לַחֲטֹא|to sin|Lev.5.22|o
לְזֶבַח|to a sacrifice of|Lev.3.6|n
וְהֵסִיר|and he will remove|Lev.1.16|a
וְהִשְׁלִיךְ|and he will throw|Lev.1.16|a
וְיָצַק|and he will pour|Lev.2.1|a
וְעָרַךְ|and he will arrange|Lev.1.12|a
חֲמִישִׁתוֹ|its fifth|Lev.5.16|o
אָלָה|an oath|Lev.5.1|n
הַתֹּרִים|the turtle-doves|Lev.1.14|n
עֲמִיתוֹ|his fellow citizen|Lev.5.21|n
שָׁקֶר|falsehood|Lev.5.22|n
אָבִיב|young barley ear|Lev.2.14|n
כְּרָעָיו|its legs|Lev.4.11|n
בַּעֲשֹׂתָהּ|when it does|Lev.4.27|o
יִתְּנֶנּוּ|he will give it|Lev.5.24|a
יְבִיאֶנָּה|he will bring it|Lev.4.32|a
מֵעַם|one of the people of|Lev.4.27|n
וְשָׁמְעָה|and it will hear|Lev.5.1|a
תַּקְרִב|you will present|Lev.2.4|a
וְהִקְרִיבָהּ|and he will present it|Lev.2.8|a
וְנוֹדְעָה|and it will be made known|Lev.4.14|a
לַחַטָּאת|for the sin offering|Lev.5.8|n
הָפְקַד|it was entrusted|Lev.5.23|a
מִנְחָתְךָ|your flour offering|Lev.2.13|n
מִנְחָתֶךָ|your flour offering|Lev.2.13|n
וְהַקֶּרֶב|and the entrails|Lev.1.13|n
לְפַר|to the bull of|Lev.4.20|n
קָרְבַּנְכֶם|your present|Lev.1.2|n
קָרְבָּנְךָ|your present|Lev.2.13|n
וְחָטְאָה|and it will sin|Lev.5.15|a
תִּשָּׁבַע|it will swear an oath|Lev.5.4|a
וְנִשְׁבַּע|and he will swear an oath|Lev.5.22|a
יִשָּׁבַע|he will swear an oath|Lev.5.24|a
כְּחֵלֶב|like the fat of|Lev.4.26|n
חֶלְבָּהּ|its fat|Lev.4.31|n
חֶלְבָּה|its fat|Lev.4.35|n
מִמִּצְוֹת|of the commandments of|Lev.4.27|n
הוּסַר|it was removed|Lev.4.31|a
יוּסַר|it is removed|Lev.4.35|a
יַגִּיד|he will tell|Lev.5.1|a
רִאשׁוֹנָה|first|Lev.5.8|o
תַּגִּיע|it will reach|Lev.5.7|a
וּשְׁחָטוֹ|and its he will cut throat|Lev.3.2|a
יוּרַם|it is lifted up|Lev.4.10|a`,
`מֹשֶׁה|Moshe|Lev.6.1|p
יָדוֹ|his hand|Lev.8.23|n
פֶּתַח|the entrance of|Lev.8.3|n
הַדָּם|the blood|Lev.8.15|n
קָרְבָּנוֹ|his present|Lev.7.13|n
לַמַּחֲנֶה|of the camp|Lev.6.4|n
הַנֶּפֶשׁ|the person|Lev.7.20|n
שׁוֹר|an ox|Lev.7.23|n
בֹּקֶר|morning|Lev.7.15|n
הַיְמָנִית|right|Lev.8.23|o
בְּשָׂרוֹ|his body|Lev.6.3|n
מִמֶּנָּה|from it|Lev.7.25|o
וְהִקְרִיב|and he will present|Lev.7.12|a
בַּמָּיִם|with water|Lev.6.21|n
וּלְזֶבַח|and to the sacrifice of|Lev.7.37|n
הָאָשָׁם|the guilt offering|Lev.7.1|n
בַּקֹּדֶשׁ|in the holy place|Lev.6.23|o
כֹּהֵן|a kohen|Lev.6.16|n
הַכָּבֵד|the liver|Lev.7.4|n
וַיַּקְרֵב|and he presented|Lev.8.6|a
בְּמָקוֹם|in a place|Lev.6.9|n
וַיַּקְטֵר|and he made smoke|Lev.8.16|a
לְדֹרֹתָם|to their generations|Lev.7.36|n
תְּנוּךְ|the lobe of|Lev.8.23|n
הַיָּמִין|the right|Lev.7.32|n
חֶלְבּוֹ|its fat|Lev.7.3|n
וְנֶפֶשׁ|and anyone|Lev.7.21|n
וַיְקַדֵּשׁ|and he set apart as holy|Lev.8.10|a
הַחֲלָבִים|the fat|Lev.8.26|n
הַמְּעִיל|the robe|Lev.8.7|n
עֵצִים|wood|Lev.6.5|n
מוֹשְׁבֹתֵיכֶם|your dwelling places|Lev.7.26|n
שְׁלָמָיו|his peace offering|Lev.7.13|n
יַקְרִיבֶנּוּ|he will present it|Lev.7.12|a
מִנְחַת|a flour offering of|Lev.6.14|n
מִזֶּבַח|from the sacrifice of|Lev.7.20|n
וְהַנּוֹתָר|and the remainder|Lev.7.16|o
וְהוֹצִיא|and he will take out|Lev.6.4|a
נֵזֶר|the crown of|Lev.8.9|n
מִבְּשַׂר|any of the meat of|Lev.7.18|n
יָבִיא|he will bring|Lev.7.29|a
הַבֶּגֶד|the garment|Lev.6.20|n
מְלֹאת|are completed|Lev.8.33|o
אַזְכָּרָתָהּ|its memorial offering|Lev.6.8|n
הַדֶּשֶׁן|the fatty ash|Lev.6.3|n
הַמָּשִׁיחַ|anointed|Lev.6.15|n
וְהַנֶּפֶשׁ|and the person|Lev.7.18|n
הַבְּגָדִים|the garments|Lev.8.2|n
מִזִּבְחֵי|from the sacrifices of|Lev.7.32|n
בָּעָרֶב|in the evening|Lev.6.13|n
תִּגַּע|it will touch|Lev.7.21|a
קַרְנוֹת|the horns of|Lev.8.15|n
תֵּאָכֵל|it will be eaten|Lev.6.9|a
וְהַבָּשָׂר|and the meat|Lev.7.19|n
חַלֹּת|round perforated breads|Lev.7.12|n
וַיַּחְגֹּר|and he girded|Lev.8.7|a
תּוּקַד|it will burn|Lev.6.2|a
יֹאכְלֶנּוּ|he will eat it|Lev.7.6|a
כַּחַטָּאת|like the sin offering|Lev.6.10|n
וּמִשַּׁמְנָהּ|and some of its oil|Lev.6.8|n
וְהֵרִים|and he will lift up|Lev.6.3|a
וַיַּגֵּשׁ|and he brought near|Lev.8.14|a
סַל|the basket of|Lev.8.2|n
חַלּוֹת|the round perforated breads of|Lev.7.12|n
כָּלִיל|a whole offering|Lev.6.15|o
צִוֵּיתִי|I commanded|Lev.8.31|a
וָלַיְלָה|and night|Lev.8.35|n
רַגְלָם|their foot|Lev.8.24|n
וַיִּרְחַץ|and he washed|Lev.8.6|a
וַיַּלְבֵּשׁ|and he clothed|Lev.8.7|a
יוּבָא|it will be brought in|Lev.6.23|a
יֹאכֲלֶנָּה|he will eat it|Lev.6.11|a
בַּכֹּהֲנִים|among the kohanim|Lev.6.22|n
לָעֹלָה|to the burnt offering|Lev.7.37|n
וּבְשַׂר|and the meat of|Lev.7.15|n
מִשֶּׁמֶן|some of the oil of|Lev.8.12|n
וְחֵלֶב|and the fat of|Lev.7.24|n
חֶלְבְּהֶן|their fat|Lev.8.16|n
יְמַלֵּא|he will fill|Lev.8.33|a
תִּשָּׁחֵט|it has its throat cut|Lev.6.18|a
רָחַץ|he washed|Lev.8.21|a
עֲוֹנָהּ|its iniquity|Lev.7.18|n
בַּחֲצַר|in the courtyard of|Lev.6.9|n
יִלְבַּשׁ|he will put on|Lev.6.3|a
וַיִּסְמֹךְ|and he leaned|Lev.8.14|a
וַיִּסְמְכוּ|and they leaned|Lev.8.18|a
יִזֶּה|he will spatter|Lev.6.20|a
וַיַּז|and he spattered|Lev.8.11|a
תֵּאָפֶה|it will be baked|Lev.6.10|a
תּוֹדַת|the thanksgiving of|Lev.7.13|n
מַחֲבַת|a baking tray|Lev.6.14|n
מֻרְבֶּכֶת|mixed|Lev.6.14|o
תָּמוּתוּ|you will die|Lev.8.35|a
צֻוֵּיתִי|I have been commanded|Lev.8.35|a
וּפֶתַח|and the entrance of|Lev.8.35|n
וּמִפֶּתַח|and from the entrance of|Lev.8.33|n
שַׁלְמֵיכֶם|your peace offerings|Lev.7.32|n
תְּכַבֵּס|you will wash|Lev.6.20|a
תִּשְׂרֹפוּ|you will burn|Lev.8.32|a
לְהָנִיף|to wave|Lev.7.30|o
וַיָּנֶף|and he waved|Lev.8.27|a
יָצַק|he poured|Lev.8.15|a
עֲשִׂירִת|tenth of|Lev.6.13|o
הָאֵפָה|ephah|Lev.6.13|n
בְּחֵשֶׁב|with the girdle of|Lev.8.7|n
אַבְנֵט|a sash|Lev.8.13|n
הַנְּתָחִים|the pieces|Lev.8.20|n
הַתֻּמִּים|the Thummim|Lev.8.8|o
הַפָּדֶר|the suet|Lev.8.20|n
פִּתִּים|crumbs|Lev.6.14|n
פִּגּוּל|impure meat|Lev.7.18|n
נַעֲשָׂה|it has been made|Lev.7.9|o
תְּבִיאֶנָּה|you will bring it|Lev.6.14|a
תְּבִיאֶינָה|they will bring|Lev.7.30|a
יֹאכְלוּהָ|they will eat it|Lev.6.9|a
תֹּאכְלֻהוּ|you must eat it|Lev.7.24|a
צַוֹּתוֹ|he commanded|Lev.7.38|o
הַקְרִיבוֹ|he presents|Lev.7.16|o
וְשָׂמוֹ|and he will place it|Lev.6.3|a
וְלַחַטָּאת|and to the sin offering|Lev.7.37|n
בַּבָּשָׂר|in the meat|Lev.8.32|n
הָאֵילִים|the rams|Lev.8.2|n
בְּגָדִים|garments|Lev.6.4|n
לַמִּנְחָה|to the flour offering|Lev.7.37|n
וְהָאֵשׁ|and the fire|Lev.6.5|n
וְלַבְּהֵמָה|and of livestock|Lev.7.26|n
וּכְלִי|and a vessel of|Lev.6.21|n
וּבַלָּחֶם|and in the bread|Lev.8.32|n
קָרְבְּנֵיהֶם|their presents|Lev.7.38|n
לְקַדְּשָׁם|to set apart as holy them|Lev.8.11|o
וַיְקַדְּשֵׁהוּ|and he set apart as holy it|Lev.8.15|a
הַמְחַטֵּא|who makes a sin offering|Lev.6.19|o
זִבְחוֹ|his sacrifice|Lev.7.16|n
הַזָּבַח|the sacrifice|Lev.7.17|n
וַיְחַטֵּא|and he cleansed from sin|Lev.8.15|a
חֶלְבֵי|the fat of|Lev.6.5|n
מֵאִשָּׁי|from my fire offerings|Lev.6.10|n
כַּפֵּיהֶם|their palms|Lev.8.28|n
וָעֵז|and a goat|Lev.7.23|n`,
`בַּיּוֹם|on the day|Lev.9.1|n
וְכִי|and if|Lev.11.37|o
וְאַהֲרֹן|and Aharon|Lev.9.23|p
הָעֹלָה|the burnt offering|Lev.9.12|n
מִחוּץ|from outside|Lev.9.11|n
הַחַטָּאת|the sin offering|Lev.9.8|n
בְּלוּלָה|mixed|Lev.9.4|o
עֲלֵיהֶם|on them|Lev.10.17|o
הַשְּׁלָמִים|the peace offerings|Lev.9.18|n
חַטָּאת|a sin offering|Lev.10.19|n
לְעֹלָה|to a burnt offering|Lev.9.2|n
שְׂעִיר|a male goat of|Lev.9.3|n
הַמִּנְחָה|the flour offering|Lev.9.17|n
הַכְּלָיֹת|the kidneys|Lev.9.10|n
גֵּרָה|cud|Lev.11.3|n
הַשּׁוֹר|the ox|Lev.9.18|n
יְסוֹד|the base of|Lev.9.9|n
הַתְּנוּפָה|the wave-offering|Lev.10.14|n
שֶׁקֶץ|a detestable thing|Lev.11.12|n
שֶׁרֶץ|the swarming thing of|Lev.11.10|n
טְמֵאִים|impure|Lev.11.8|o
אִיתָמָר|Itamar|Lev.10.12|p
לְחָק|to a prescribed portion of|Lev.10.15|n
יִפֹּל|it will fall|Lev.11.32|a
אֲחֵיכֶם|your relatives|Lev.10.4|n
וָאַיִל|and a ram|Lev.9.4|n
מַחְתָּתוֹ|his censer|Lev.10.1|n
הַשֶּׁרֶץ|swarming thing|Lev.11.41|n
הַשֹּׁרֵץ|which swarms|Lev.11.29|o
סְנַפִּיר|fin|Lev.11.9|n
אֵינֶנָּה|not it|Lev.11.26|n
הָרֹמֵשׂ|which creeps|Lev.11.44|o
טְמֵאָה|impure|Lev.11.6|o
מִנִּבְלָתָם|any of their carcass|Lev.11.25|n
שָׂרַף|he burned|Lev.9.11|a
לְמִינוֹ|to its kind|Lev.11.15|n
חֶרֶשׂ|earthenware|Lev.11.33|n
הָאַלְיָה|the fat tail|Lev.9.19|n
וַיָּמֻתוּ|and they died|Lev.10.2|a
הָרֹאשׁ|the head|Lev.9.13|n
יַיִן|wine|Lev.10.9|n
תָּמֻתוּ|you will die|Lev.10.6|a
בְּמֹתָם|in their death|Lev.11.31|n
מַפְרִיס|dividing in two|Lev.11.4|o
עֹלָתֶךָ|your burnt offering|Lev.9.7|n
בַּיַּמִּים|in the seas|Lev.11.9|n
שֶׁסַע|a cleft of|Lev.11.3|n
וּבְנֹתֶיךָ|and your daughters|Lev.10.14|n
וּמִנְחָה|and a flour offering|Lev.9.4|n
בְּבֹאֲכֶם|when you go|Lev.10.9|o
וַתֵּצֵא|and it went out|Lev.9.24|a
אֲכַלְתֶּם|did you eat|Lev.10.17|a
מִמַּעֲלֵי|from bring up|Lev.11.4|o
וַיַּקְרִבוּ|and they presented|Lev.9.9|a
הִקְרִיבוּ|they have presented|Lev.10.19|a
וְהַנֹּשֵׂא|and who carries|Lev.11.28|o
רָאשֵׁיכֶם|your heads|Lev.10.6|n
וַיַּמְצִאוּ|and they brought forward|Lev.9.12|a
לִשְׁלָמִים|to peace offerings|Lev.9.4|n
חָקְךָ|your prescribed portion|Lev.10.13|n
וְחָק|and the prescribed portion of|Lev.10.13|n
וּבַנְּחָלִים|and in the wadis|Lev.11.9|n
יִבְכּוּ|they will weep for|Lev.10.6|a
נִבְלָתָם|their carcass|Lev.11.11|n
יִזָּרֵעַ|it will be sown|Lev.11.37|a
וַיִּזְרְקֵהוּ|and he sprinkled it|Lev.9.12|a
תְּשַׁקְּצוּ|you will consider detestable|Lev.11.13|a
וְהַתִּנְשָׁמֶת|and the chameleon|Lev.11.30|n
וְאָכַלְתִּי|and I will eat|Lev.10.19|a
קִרְבוּ|draw near|Lev.10.4|a
קְרַב|draw near|Lev.9.7|a
וַיְבָרֲכוּ|and they blessed|Lev.9.23|a
הָאֹכֶל|the food|Lev.11.34|n
לְהַבְדִּיל|to separate|Lev.11.47|o
וּלֲהַבְדִּיל|and to separate|Lev.10.10|o
הַפַּרְסָה|the hoof|Lev.11.4|n
הַגֵּרָה|the cud|Lev.11.4|n
הַנֶּשֶׁר|the eagle|Lev.11.13|n
עֹרֵב|raven|Lev.11.15|n
הַנֵּץ|the falcon|Lev.11.16|n
הַשָּׁפָן|the rock badger|Lev.11.5|n
הָאַרְנֶבֶת|the hare|Lev.11.6|n
הַחֲזִיר|the pig|Lev.11.7|n
הַיַּעֲנָה|the ostrich|Lev.11.16|n
הַשָּׁלָךְ|the cormorant|Lev.11.17|n
וְאֹתָהּ|and it|Lev.10.17|o
וַיַּעֲשֶׂהָ|and he offered it|Lev.9.16|a
נִתְּנוּ|they have been given|Lev.10.14|a
וְיֵרָא|and it may appear|Lev.9.6|a
וְאִכְלוּהָ|and eat it|Lev.10.12|a
יֵאָכְלוּ|they will be eaten|Lev.11.13|a
תֹּאכְלוּם|you must eat them|Lev.11.42|a
הַנֶּאֱכֶלֶת|which is eaten|Lev.11.47|o
וַאֲחֵיכֶם|and your relatives|Lev.10.6|n
וּלְאֵלֶּה|and to these|Lev.11.24|o
מַעֲלָה|bringing up|Lev.11.26|o
הַמַּעֲלֶה|who brought up|Lev.11.45|o
וְהַקְרֵב|and present|Lev.9.2|a
וַיִּקְרַב|and he drew near|Lev.9.8|a
וַיִּשָּׂאֻם|and they carried them|Lev.10.5|a
הַנֹּשֵׂא|carries|Lev.11.25|o
וְהָעֹלָה|and the burnt offering|Lev.9.22|n
עֹלָתָם|their burnt offering|Lev.10.19|n
חַטָּאתְךָ|your sin offering|Lev.9.7|n
וַיְבָרְכֵם|and he blessed them|Lev.9.22|a
תּוֹכוֹ|middle of it|Lev.11.33|n
הִמְצִיאוּ|they brought forward|Lev.9.13|a
תְּטַמְּאוּ|you must make impure|Lev.11.44|a
וּבִגְדֵיכֶם|and your garments|Lev.10.6|n
וָכֶבֶשׂ|and a male lamb|Lev.9.3|n
אֶקָּדֵשׁ|I will show myself holy|Lev.10.3|a
וַיְחַטְּאֵהוּ|and he made a sin offering it|Lev.9.15|a
הַטָּהוֹר|the clean|Lev.10.10|o
הַטְּמֵאִים|the impure|Lev.11.31|o
וּטְמֵאִים|and impure|Lev.11.35|o
מַרְבֵּה|multiplies|Lev.11.42|o
רַגְלָיִם|feet|Lev.11.23|n
רַגְלַיִם|feet|Lev.11.42|n
כָּרִאשׁוֹן|like the first|Lev.9.15|o
וּלְזִקְנֵי|and elders of|Lev.9.1|o
וְהַשְּׁלָמִים|and the peace offerings|Lev.9.22|n
שַׁלְמֵי|the peace offerings of|Lev.10.14|n
תִּגָּעוּ|you will touch|Lev.11.8|a
תֵּשְׁתְּ|you drink|Lev.10.9|a
יִשָּׁתֶה|it is drunk|Lev.11.34|a
וַיִּשְׁחָטֵהוּ|and its he cut throat|Lev.9.15|a`,
`צָרַעַת|a serious skin disease|Lev.13.3|n
בָּעוֹר|in the skin|Lev.13.5|n
הָעוֹר|the skin|Lev.13.4|n
הַנֶּתֶק|the scall|Lev.13.31|n
בְּעוֹר|on the skin of|Lev.13.2|n
לְבָנָה|white|Lev.13.4|o
וְטִמֵּא|and he will declare impure|Lev.13.3|a
הָפַךְ|it has turned|Lev.13.3|a
עָמֹק|deep|Lev.13.3|o
וְרָאָהוּ|and he will see it|Lev.13.3|a
כֵּהָה|dull|Lev.13.21|o
וְטִמְּאוֹ|and he will declare impure him|Lev.13.8|a
בַּבֶּגֶד|in the clothing|Lev.13.49|n
עָמַד|it has stayed|Lev.13.5|a
וְהִסְגִּירוֹ|and he will shut him up|Lev.13.5|a
בַּהֶרֶת|a bright spot|Lev.13.2|n
בָּעֵרֶב|in the woof|Lev.13.49|n
הָעֵרֶב|the woof|Lev.13.52|n
בַּשְּׁתִי|in the warp|Lev.13.49|n
הַשְּׁתִי|the warp|Lev.13.52|n
תִּפְשֶׂה|it will spread|Lev.13.7|a
נֶהְפַּךְ|it has been turned|Lev.13.17|a
וְשֵׂעָר|and hair|Lev.13.3|n
בֶּהָרֹת|bright spots|Lev.13.38|n
הַמִּכְוָה|the burn|Lev.13.24|n
בְּקָרַחְתּוֹ|on his bald spot|Lev.13.42|n
בְּגַבַּחְתּוֹ|on his bald forehead|Lev.13.42|n
וְנִרְאָה|and he will present himself|Lev.13.7|a
יֵשֵׁב|he will dwell|Lev.13.46|a
תַּחְתֶּיהָ|its in place|Lev.13.23|n
וְהַבֶּגֶד|and the clothing|Lev.13.47|n
בְּבֶגֶד|in the clothing of|Lev.13.47|n
בְּעֹרוֹ|on its skin|Lev.13.18|n
הֻכַּבֵּס|was washed out|Lev.13.55|o
תִּשְׂרְפֶנּוּ|you will burn it|Lev.13.55|a
מַרְאֶהָ|its appearance|Lev.13.4|n
מַרְאֵהוּ|its appearance|Lev.13.30|n
לְבָנֹת|white|Lev.13.38|o
פָּשְׂתָה|it has spread|Lev.13.8|a
פָּרָחָה|it has broken out|Lev.13.20|a
פָּרַח|it has broken out|Lev.13.39|a
פֹּרַחַת|breaking out|Lev.13.42|o
הַבַּהֶרֶת|the bright spot|Lev.13.23|n
אֲדַמְדֶּמֶת|reddish|Lev.13.24|o
אֲדַמְדָּם|reddish|Lev.13.42|o
וּשְׁפָלָה|and deep|Lev.13.21|o
הַמִּסְפַּחַת|the skin rash|Lev.13.7|n
צָהֹב|yellow|Lev.13.30|o
צָרֶבֶת|the scar of|Lev.13.23|n
שָׁחֹר|black|Lev.13.31|o
יְבַקֵּר|he will seek|Lev.13.36|a
יִמָּרֵט|it will become bare|Lev.13.40|a
הֵרָאֹתוֹ|he has presented himself|Lev.13.7|o
הֵרָאוֹת|appears|Lev.13.14|o
וְהָרְאָה|and it will be shown to|Lev.13.49|a
תֵּרָאֶה|it will appear|Lev.13.57|a
מֵרֹאשׁוֹ|from his head|Lev.13.12|n
טַמֵּא|surely|Lev.13.44|o
יְטַמְּאֶנּוּ|he will declare impure him|Lev.13.44|a
בְּאָדָם|on anyone|Lev.13.9|n
מֵעוֹר|more than the skin of|Lev.13.3|n
לְנֶגַע|a plague of|Lev.13.2|n
בַּנֶּגַע|in the plague|Lev.13.3|n
נִגְעוֹ|his plague|Lev.13.44|n
וְהַנֶּגַע|and the plague|Lev.13.55|n
לִמְלָאכָה|into a product|Lev.13.51|n
לְטַהֲרוֹ|to declare it pure|Lev.13.59|o
וְכִסְּתָה|and it will cover|Lev.13.12|a
כִּסְּתָה|it has covered|Lev.13.13|a`,
`הִוא|it|Lev.14.44|o
רֹאשׁ|the head of|Lev.14.18|n
מַיִם|water|Lev.14.5|n
הַנֶּגַע|the plague|Lev.14.36|n
טָמֵא|impure|Lev.14.40|o
הַמִּזְבֵּחָה|to the altar|Lev.14.20|n
עֹלָה|a burnt offering|Lev.14.22|n
יָבֹא|he will go|Lev.14.36|a
נֶגַע|a plague of|Lev.14.32|n
הַחַיָּה|living|Lev.14.6|o
תְּנוּפָה|a wave-offering|Lev.14.12|n
לְמִנְחָה|to a flour offering|Lev.14.21|n
בֹּהֶן|the thumb of|Lev.14.14|n
תּוֹרַת|the legal of|Lev.14.2|n
וְהִזָּה|and he will spatter|Lev.14.7|a
הַמִּטַּהֵר|the purifying himself|Lev.14.7|o
פָּשָׂה|it has spread|Lev.14.39|a
בָּהֵן|in them|Lev.14.40|o
הָאֲבָנִים|the stones|Lev.14.40|n
וְרָחַץ|and he will wash|Lev.14.8|a
בִּמְקוֹם|in place|Lev.14.13|n
וּשְׁתֵּי|and two|Lev.14.22|o
הַצִּפֹּר|the bird|Lev.14.6|n
הַנָּגַע|the plague|Lev.14.40|n
הַשֶּׁמֶן|the oil|Lev.14.16|n
הַבָּיִת|the house|Lev.14.36|n
הַצָּרַעַת|the serious skin disease|Lev.14.3|n
בַּבַּיִת|in the house|Lev.14.43|n
וְטִהֲרוֹ|and he will declare him pure|Lev.14.7|a
וְצִוָּה|and he will command|Lev.14.4|a
הַשָּׁמֶן|oil|Lev.14.12|n
הַטָּהֹר|the pure|Lev.14.57|o
כַּפּוֹ|his palm|Lev.14.16|n
וְהִסְגִּיר|and he will shut up|Lev.14.38|a
לְאָשָׁם|to a guilt offering|Lev.14.12|n
בְּדַם|in the blood of|Lev.14.6|n
הַשְּׂמָאלִית|left|Lev.14.15|o
וְהוּבָא|and he will be brought|Lev.14.2|a
בַּבָּיִת|in the house|Lev.14.35|n
וְטִהַר|and he will declare pure|Lev.14.48|a
בָּלוּל|mixed|Lev.14.21|o
אֶצְבָּעוֹ|his finger|Lev.14.16|n
מִבַּיִת|from inside|Lev.14.41|n
שְׂעָרוֹ|his hair|Lev.14.8|n
הָאֶרֶז|cedar|Lev.14.6|n
צָרָעַת|a serious skin disease|Lev.14.32|n
נִרְפָּא|it has been healed|Lev.14.3|a
הַקִּיר|the wall|Lev.14.37|n
וְעָפָר|and dust|Lev.14.42|n
וּבַמַּיִם|and in the water|Lev.14.51|n
שְׁנִי|the scarlet of|Lev.14.6|n
הַתּוֹלַעַת|the worm|Lev.14.6|n
וְעִשָּׂרוֹן|and a tenth of|Lev.14.21|n
צִפֳּרִים|birds|Lev.14.4|n
הַצִּפּוֹר|the bird|Lev.14.5|n
בְּקִירֹת|in the walls of|Lev.14.37|n
וְאֵזֹב|and hyssop|Lev.14.4|n
הָאֵזֹב|the hyssop|Lev.14.6|n
וְלֹג|and a log|Lev.14.10|n
לֹג|the log of|Lev.14.12|n
וְהָאֶחָד|and the one|Lev.14.22|o
אֲחֻזַּתְכֶם|your possession|Lev.14.34|n
וּמַרְאֵיהֶן|and their appearance|Lev.14.37|n
יְגַלֵּחַ|he will shave|Lev.14.9|a
לְטָהֳרָתוֹ|for his purification|Lev.14.23|n
שָׁפָל|deep|Lev.14.37|o
וְלַבָּיִת|and to house|Lev.14.55|n
וְאֹתָם|and with them|Lev.14.11|o
לְאָהֳלוֹ|of his tent|Lev.14.8|n
חַיּוֹת|living|Lev.14.4|o
עֵצָיו|its wood|Lev.14.45|n
וּבְעֵץ|and with the wood of|Lev.14.52|n
אֲבָנָיו|its stones|Lev.14.45|n
לְחַטֵּא|to cleanse from sin|Lev.14.49|o
וְחִטֵּא|and he will cleanse from sin|Lev.14.52|a
טְהֹרוֹת|pure|Lev.14.4|o
כְּנֶגַע|like a plague|Lev.14.35|n
וְהִגִּיד|and he will tell|Lev.14.35|a
לַמִּטַּהֵר|for the purifying himself|Lev.14.4|o
הַמְטַהֵר|who declares pure|Lev.14.11|o
הַשְּׁחֻטָה|had the throat cut|Lev.14.6|o
תְּמִימִים|unblemished|Lev.14.10|o
הַשְּׁחוּטָה|had the throat cut|Lev.14.51|o`,
`כֵּן|thus|Lev.16.26|o
לְכָל|to all|Lev.16.16|n
וְכִפֶּר|and he will make atonement|Lev.16.6|a
הַמַּחֲנֶה|the camp|Lev.16.26|n
הַפָּר|the bull|Lev.16.14|n
עַמּוֹ|his people|Lev.17.4|n
עֹלַת|the burnt offering of|Lev.16.24|n
חֻקַּת|a statute of|Lev.16.31|n
דָּמוֹ|its blood|Lev.16.15|n
וְאַל|and may not|Lev.16.2|o
בַּמַּיִם|with water|Lev.16.4|n
וְלִפְנֵי|and before|Lev.16.14|n
וְסָמַךְ|and he will lean|Lev.16.21|a
וְטָמֵא|and he will be impure|Lev.17.15|a
וְטָהֵר|and he will be pure|Lev.17.15|a
יְכַבֵּס|he will wash|Lev.16.26|a
יִקַּח|he will take|Lev.16.5|a
יָדָיו|his hands|Lev.16.21|n
הַשָּׂעִיר|the male goat|Lev.16.9|n
לְהַקְרִיב|to present|Lev.17.4|o
עָלָה|it came up|Lev.16.9|a
לַפָּרֹכֶת|to the curtain|Lev.16.2|n
מִבְּנֵי|from the people of|Lev.17.13|n
הִיא|it|Lev.16.31|o
בְּבֹאוֹ|when he goes|Lev.16.17|o
בַּד|linen|Lev.16.4|n
וְהַגֵּר|and the stranger|Lev.16.29|n
הַמִּדְבָּרָה|to the wilderness|Lev.16.10|n
וּבְעַד|and for|Lev.16.6|o
יְכַפֵּר|he will make atonement|Lev.16.30|a
בַּעֲדוֹ|for himself|Lev.16.6|o
הָאֶזְרָח|the native-born|Lev.16.29|n
הַחַי|living|Lev.16.21|o
סַמִּים|perfume|Lev.16.12|n
חַטֹּאתָם|their sins|Lev.16.16|n
חַטֹּאתֵיכֶם|your sins|Lev.16.30|n
בְּשָׂרָם|their flesh|Lev.16.27|n
וְנִכְרַת|and he will be cut off|Lev.17.4|a
עֵת|time|Lev.16.2|n
וְלָבַשׁ|and he will put on|Lev.16.24|a
וְעִנִּיתֶם|and you will afflict|Lev.16.31|a
עֹלָתוֹ|his burnt offering|Lev.16.24|n
נְבֵלָה|a carcass|Lev.17.15|n
הָאֹכֶלֶת|who eats|Lev.17.10|o
וְכִלָּה|and he will finish|Lev.16.20|a
יִזְבְּחוּ|they will sacrifice|Lev.17.7|a
עַמָּהּ|its people|Lev.17.10|n
וּמֵאֵת|and from with|Lev.16.5|o
וְהֶעֱמִיד|and he will station|Lev.16.7|a
זִבְחֵי|the sacrifices of|Lev.17.5|n
יֵחָשֵׁב|it will be reckoned|Lev.17.4|a
מִקְדַּשׁ|the sanctuary of|Lev.16.33|n
יוֹצִיא|someone will bring out|Lev.16.27|a
בַּנֶּפֶשׁ|on the person|Lev.17.10|n
זִבְחֵיהֶם|their sacrifices|Lev.17.5|n
וְהִכְרַתִּי|and I will cut off|Lev.17.10|a
הַשְּׂעִירִם|the male goats|Lev.16.7|n
מִטֻּמְאֹת|from the uncleanness of|Lev.16.16|n
הַמַּחְתָּה|censer|Lev.16.12|n
נְתַתִּיו|I have given it|Lev.17.11|a
יְבִיאֶנּוּ|he will bring it|Lev.17.9|a
הוּבָא|it was brought|Lev.16.27|a
מֵעַמָּיו|from his kinspeople|Lev.17.9|n
דָּמָם|their blood|Lev.16.27|n
הָעֶרֶב|the evening|Lev.17.15|n
זָבַח|a sacrifice|Lev.17.8|n
עֲנַן|the cloud of|Lev.16.13|n
וְכִסָּה|and it will cover|Lev.16.13|a
יַקְטִיר|he will make smoke|Lev.16.25|a
וְזָבְחוּ|and they will sacrifice|Lev.17.5|a
וְהִתְוַדָּה|and he will confess|Lev.16.21|a
וּפָשַׁט|and he will strip off|Lev.16.23|a
וּטְרֵפָה|and a torn animal|Lev.17.15|n
וּמִכְנְסֵי|and the undergarments of|Lev.16.4|n
וַאֲלֵהֶם|and to them|Lev.17.8|o
וְעָשָׂהוּ|and he will offer it|Lev.16.9|a
הֱבִיאוֹ|he has brought it|Lev.17.4|a
וֶהֱבִיאֻם|and they will bring them|Lev.17.5|a
אֵרָאֶה|I will appear|Lev.16.2|a
בְּקָרְבָתָם|when they drew near|Lev.16.1|o
לְדַם|to the blood of|Lev.16.15|n
וּמִדַּם|and some of the blood of|Lev.16.18|n
וּבְשָׂרוֹ|and his body|Lev.17.16|n
הֶחָי|living|Lev.16.20|o
בְּפַר|with a bull|Lev.16.3|n
יָעֳמַד|it will be stationed|Lev.16.10|a
עֹרֹתָם|their hides|Lev.16.27|n
מִכַּפֵּר|from making atonement for|Lev.16.20|o
וּבַגֵּר|and among the stranger|Lev.17.15|n
לְטַהֵר|to purify|Lev.16.30|o
תִּטְהָרוּ|you will be pure|Lev.16.30|a
שְׂעִירֵי|the male goats of|Lev.16.5|n
וְהַשָּׂעִיר|and the male goat|Lev.16.10|n
לַשְּׂעִירִם|to the goat idols|Lev.17.7|n
וְכִסָּהוּ|and he will cover it|Lev.17.13|a
יִרְחָץ|he will wash|Lev.17.16|a`,
`מוֹעֵד|meeting|Lev.19.21|n
אִשָּׁה|a woman|Lev.19.20|n
בָּהֶם|by them|Lev.19.31|o
וְנִסְלַח|and it will be forgiven|Lev.19.22|a
דַּם|the blood of|Lev.19.16|n
חַטָּאתוֹ|his sin|Lev.19.22|n
צֶדֶק|righteousness|Lev.19.36|n
תָּבֹאוּ|you will go|Lev.19.23|a
חֵטְא|sin|Lev.19.17|n
הֱיִיתֶם|you were|Lev.19.34|a
רֵעֶךָ|your neighbor|Lev.19.16|n
אֲשָׁמוֹ|his guilt offering|Lev.19.21|n
תִּשְׁמֹרוּ|you will keep|Lev.19.3|a
וְיָרֵאתָ|and you will fear|Lev.19.14|a
פִּרְיוֹ|its fruit|Lev.19.23|n
תַּעֲזֹב|you will leave|Lev.19.10|a
אָשָׁם|a guilt offering|Lev.19.21|n
מֵחַטָּאתוֹ|from his sin|Lev.19.22|n
יֵרָצֶה|it will be accepted|Lev.19.7|a
לִרְצֹנְכֶם|for your acceptance|Lev.19.5|n
עֲמִיתֶךָ|your fellow citizen|Lev.19.15|n
תִּהְיוּ|you will be|Lev.19.2|a
חֻקֹּתַי|my statutes|Lev.19.19|n
בִּתְּךָ|your daughter|Lev.19.29|n
יוּמְתוּ|they will be put to death|Lev.19.20|a
בַּמִּשְׁפָּט|in judgment|Lev.19.15|n
רֵעֲךָ|your neighbor|Lev.19.13|n
עֲוֹנוֹ|his iniquity|Lev.19.8|n
יִשָּׂרֵף|it will be burned|Lev.19.6|a
כַּרְמְךָ|your vineyard|Lev.19.10|n
תְּלַקֵּט|you will gather|Lev.19.9|a
תּוֹנוּ|you will maltreat|Lev.19.33|a
עָוֶל|injustice|Lev.19.15|n
מִשְׁפָּטַי|my judgments|Lev.19.37|n
נִתַּן|it had been given|Lev.19.20|a
לָנֶפֶשׁ|for a corpse|Lev.19.28|n
תִּפְנוּ|you turn|Lev.19.4|a
בַּמִּשְׁקָל|in weight|Lev.19.35|n
תַּעֲשֹׁק|you will oppress|Lev.19.13|a
כִּלְאַיִם|two kinds|Lev.19.19|n
בִּבְשַׂרְכֶם|in your flesh|Lev.19.28|n
בְּאֵיל|by the ram of|Lev.19.22|n
לְטָמְאָה|to become impure|Lev.19.31|o
וּבֶגֶד|and clothing|Lev.19.19|n
תִּזְבְּחוּ|you will sacrifice|Lev.19.5|a
תָּלִין|it will remain overnight|Lev.19.13|a
וְכַרְמְךָ|and your vineyard|Lev.19.10|n
וּמִקְדָּשִׁי|and my sanctuary|Lev.19.30|n
וּמִמָּחֳרָת|and from next day|Lev.19.6|n
וּבְקֻצְרְכֶם|and when harvest you|Lev.19.9|o
שֵׂיבָה|gray hair|Lev.19.32|n
תְּעוֹלֵל|you will glean|Lev.19.10|a
כִּלְאָיִם|two kinds|Lev.19.19|n
בְּעַמֶּיךָ|among your kinspeople|Lev.19.16|n
תָּקוּם|you will arise|Lev.19.32|a
רֹאשְׁכֶם|your head|Lev.19.27|n
זִבְחֲכֶם|your sacrifice|Lev.19.6|n
תִּשָּׁבְעוּ|you will swear an oath|Lev.19.12|a
לְהוֹסִיף|to add|Lev.19.25|o
וּמָלְאָה|and it will be full|Lev.19.29|a`,
`וַיֹּאמֶר|and he said|Lev.21.1|a
מֵאֶרֶץ|from the land of|Lev.22.33|n
בְּיוֹם|on day|Lev.23.12|n
הַשְּׁבִיעִי|seventh|Lev.23.3|o
מִכָּל|from all|Lev.22.3|n
וַיֵּצֵא|and he went out|Lev.24.10|a
עָשׂוּ|they did|Lev.24.23|a
הָעֵדֻת|the testimony|Lev.24.3|n
הָאֶחָת|one|Lev.24.5|o
תִּתְּנוּ|you will give|Lev.23.38|a
וּשְׁמַרְתֶּם|and you will keep|Lev.22.31|a
הַמִּשְׁחָה|anointing|Lev.21.10|n
הָעָרֶב|the evening|Lev.22.6|n
הַקֳּדָשִׁים|the holy things|Lev.21.22|n
וּלְבָנָיו|and to his sons|Lev.24.9|n
שֶׂה|a sheep|Lev.22.28|n
שֵׁשֶׁת|six|Lev.23.3|o
וְהִקְרַבְתֶּם|and you will present|Lev.23.8|a
וְשָׁמְרוּ|and they will keep|Lev.22.9|a
תִּהְיֶינָה|they will be|Lev.23.15|a
תַּקְרִיבוּ|you will present|Lev.22.20|a
בִּשְׁגָגָה|by inadvertence|Lev.22.14|n
בַּמַּחֲנֶה|in the camp|Lev.24.10|n
אַרְצְכֶם|your land|Lev.23.22|n
שֵׁן|a tooth|Lev.24.20|n
שְׁתַּיִם|two|Lev.23.17|o
מֵאִשֵּׁי|from the fire offerings of|Lev.24.9|n
צַו|command|Lev.24.2|a
מִצְוֹתַי|my commandments|Lev.22.31|n
עַיִן|an eye|Lev.24.20|n
וְיָסַף|and he will add|Lev.22.14|a
יֵשְׁבוּ|they will dwell|Lev.23.42|a
מִשְׁחַת|the anointing of|Lev.21.12|n
אָבֶן|stone|Lev.24.23|n
קְדֹשִׁים|holy|Lev.21.6|o
יִטַּמָּא|he will make himself impure|Lev.21.1|a
וְלֶחֶם|and bread|Lev.23.14|n
בְּיוֹמוֹ|in its day|Lev.23.37|n
וְיִקְחוּ|so they may bring|Lev.24.2|o
נְדָבָה|a freewill offering|Lev.22.23|n
מִזֶּרַע|from the offspring of|Lev.21.21|n
עֹמֶר|the sheaf of|Lev.23.10|n
חָק|a prescribed portion of|Lev.24.9|n
יִגַּשׁ|he will draw near|Lev.21.21|a
מִמָּחֳרַת|from the next day of|Lev.23.11|n
הַמּוֹצִיא|who brought out|Lev.22.33|o
שָׂדְךָ|your field|Lev.23.22|n
הַשְּׁבִיעִת|seventh|Lev.23.16|o
וּלְקַחְתֶּם|and you will take|Lev.23.40|a
בְּעַמָּיו|among his kinspeople|Lev.21.1|n
וּבַת|and a daughter of|Lev.21.9|n
תִּקְרְאוּ|you will proclaim|Lev.23.2|a
מוֹעֲדֵי|the appointed feasts of|Lev.23.2|n
וּמַכֵּה|and strikes down|Lev.24.18|o
יְחַלְּלוּ|they will profane|Lev.21.6|a
יְחַלֵּל|he will profane|Lev.21.12|a
מִקְרָאֵי|the convocations of|Lev.23.2|n
מִקָּדְשֵׁי|from the holy things of|Lev.21.22|n
יִוָּלֵד|it will be born|Lev.22.27|a
מַקְרִיב|presenting|Lev.21.8|o
כַּגֵּר|as the stranger|Lev.24.16|n
וּלְאִמּוֹ|and for his mother|Lev.21.11|n
שַׁבְּתֹת|the Shabbatot of|Lev.23.38|n
תּוֹתִירוּ|you will leave over|Lev.22.30|a
וּגְרוּשָׁה|and a divorced|Lev.21.14|o
וּשְׂמַחְתֶּם|and you will rejoice|Lev.23.40|a
הַטְּהֹרָה|pure|Lev.24.4|o
רָגֶל|a foot|Lev.21.19|n
תְּכַלֶּה|you will finish|Lev.23.22|a
וָשֶׂה|and a sheep|Lev.22.23|n
טֻמְאָתוֹ|his uncleanness|Lev.22.5|n
בֶּעָשׂוֹר|on the ten|Lev.23.27|n
הֲבִיאֲכֶם|bring you|Lev.23.14|o
יִקָּחוּ|they will take|Lev.21.7|a
יִקָּח|he will take|Lev.21.13|a
קָדְשִׁי|my holiness|Lev.22.2|n
מִלֶּחֶם|any of the food of|Lev.22.13|n
נִדְרֵיכֶם|your vows|Lev.23.38|n
יְשַׁלְּמֶנָּה|he will repay it|Lev.24.18|a
הַמְקַלֵּל|the cursed|Lev.24.14|o
כָּאֶזְרָח|as the native-born|Lev.24.16|n
וַחֲלָלָה|and a profaned|Lev.21.7|o
לִשְׁאֵרוֹ|for his relative|Lev.21.2|n
בַּסֻּכֹּת|in booths|Lev.23.42|n
גָּרָב|eczema|Lev.21.20|n
שָׂרוּעַ|something enlarged|Lev.21.18|o
יַלֶּפֶת|scabs|Lev.21.20|n
וַהֲבֵאתֶם|and you will bring|Lev.23.10|a
הוֹצֵא|bring out|Lev.24.14|a
בְּהוֹצִיאִי|when I brought out|Lev.23.43|o
וַיּוֹצִיאוּ|and they brought out|Lev.24.23|a
וַאֲכָלֻהוּ|and they will eat it|Lev.24.9|a
הַשֵּׁם|the name|Lev.24.11|n
וּקְרָאתֶם|and you will proclaim|Lev.23.21|a
לַחְמוֹ|his food|Lev.22.7|n
תְּחַלְּלוּ|you will profane|Lev.22.32|a
מִשְׁמַרְתִּי|my duty|Lev.22.9|n
לִלְבֹּשׁ|to wear|Lev.21.10|o
תְּבוּאַת|the produce of|Lev.23.39|n
וְטֻמְאָתוֹ|and his uncleanness|Lev.22.3|n
הַנֵּרוֹת|the lamps|Lev.24.4|n
חֶטְאוֹ|his sin|Lev.24.15|n
חֲמִשִׁיתוֹ|its fifth|Lev.22.14|o
בִּכּוּרִים|first-fruits|Lev.23.17|n
וְשָׂכִיר|and a hired laborer|Lev.22.10|o
לֶעָנִי|for the poor|Lev.23.22|o
תּוֹדָה|thanksgiving|Lev.22.29|n
זָךְ|pure|Lev.24.2|o
זַכָּה|pure|Lev.24.7|o
וְלֶקֶט|and the remnant of|Lev.23.22|n
קָרְחָה|baldness|Lev.21.5|n
פִּסֵּחַ|lame|Lev.21.18|o
הָדָר|splendor|Lev.23.40|n
וְלִבְנוֹ|and for his son|Lev.21.2|n
וּבְאַרְצְכֶם|and in your land|Lev.22.24|n
וּמִיּוֹם|and from day|Lev.22.27|n
יִנָּתֶן|it will be made|Lev.24.20|a
תָּבִיאּוּ|you will bring|Lev.23.17|a
מֵאִישָׁהּ|from her husband|Lev.21.7|n
בְּאָכְלָם|when they eat|Lev.22.16|o
וּמֵתוּ|and they will die|Lev.22.9|a
וְכֹהֵן|and a kohen|Lev.22.11|n
וּלְאָחִיו|and for his brother|Lev.21.2|n
בְּעֵינוֹ|in his eye|Lev.21.20|n
בַּקֳּדָשִׁים|in the holy things|Lev.22.4|n
נַפְשֹׁת|the corpses of|Lev.21.11|n
וּלְבִתּוֹ|and for his daughter|Lev.21.2|n
הוֹשַׁבְתִּי|I caused to dwell|Lev.23.43|a
מַקְרִיבִם|presenting|Lev.21.6|o
יִקְרָב|he will draw near|Lev.21.18|a
וְשָׁבָה|and she will return|Lev.22.13|a
יֵדְעוּ|may know|Lev.23.43|a
וְהִשִּׂיאוּ|and they will cause to bear|Lev.22.16|a
מוֹעֲדָי|my appointed feasts|Lev.23.2|n
בְּמוֹעֲדָם|at their appointed time|Lev.23.4|n
מֹעֲדֵי|the appointed feasts of|Lev.23.44|n
בְּרֹאשָׁם|on their head|Lev.21.5|n
וּבִבְשָׂרָם|and in their flesh|Lev.21.5|n
וְטָמְאָה|and it will be impure|Lev.22.6|a
וְזֶרַע|and offspring|Lev.22.13|n
בְּלַחְמוֹ|in his food|Lev.22.11|n
לַלֶּחֶם|to the bread|Lev.24.7|n
לְקָרְבַּן|to a present of|Lev.22.27|n
מַקְדִּשִׁים|setting apart as holy|Lev.22.2|o
וְנִקְדַּשְׁתִּי|and I will show myself holy|Lev.22.32|a
וְכָרוּת|and is cut|Lev.22.24|o
טְמֵא|impure of|Lev.22.4|o
וְאִשֶּׁה|and a fire offering|Lev.22.22|n
דֹּרֹתֵיכֶם|your generations|Lev.23.43|n
כַּפֹּת|the fronds of|Lev.23.40|n
וּמִלֵּא|and he has filled|Lev.21.10|a
וּבָעִזִּים|and among the goats|Lev.22.19|n
וְהַנֹּגֵעַ|and who touches|Lev.22.4|o
בְּאָסְפְּכֶם|when you have gathered|Lev.23.39|o
וְלַאֲחֹתוֹ|and for his sister|Lev.21.3|n
שַׁבָּתוֹת|Shabbatot|Lev.23.15|n
תְּמִימֹת|complete|Lev.23.15|o`,
`לִי|to me|Lev.25.23|o
עָלֶיהָ|on it|Lev.25.19|o
וּבָנָיו|and his sons|Lev.25.41|n
פְּעָמִים|times|Lev.25.8|n
מִיַּד|from the hand of|Lev.25.14|n
סִינַי|Sinai|Lev.25.1|p
לִהְיוֹת|to become|Lev.25.38|o
שַׁבָּתוֹן|Shabbat observance|Lev.25.4|n
הַיֹּבֵל|the jubilee|Lev.25.40|n
שְׂדֵה|the field of|Lev.25.31|n
תִּירָאוּ|you will fear|Lev.26.2|a
מֵעִמָּךְ|from with you|Lev.25.41|o
הַכִּפֻּרִים|atonement|Lev.25.9|n
יִגָּאֵל|it will be redeemed|Lev.25.30|a
הַשָּׁנִים|the years|Lev.25.16|n
יָשִׁיב|he will repay|Lev.25.51|a
לַאֲחֻזָּה|to a possession|Lev.25.45|n
גְּאֻלָּתוֹ|its right of redemption|Lev.25.29|n
בִּשְׁנַת|in the year of|Lev.25.13|n
יִגְאַל|he will redeem|Lev.25.33|a
וְחִשַּׁב|and he will calculate|Lev.25.27|a
הַחֲמִשִּׁים|the fifty|Lev.25.10|o
בְּאַרְצֶךָ|in your land|Lev.25.7|n
גֵּרִים|sojourners|Lev.25.23|n
וְאָסַפְתָּ|and you will gather|Lev.25.3|a
וְנִמְכַּר|and he will sell himself|Lev.25.39|a
מִקְנָתוֹ|its purchase price|Lev.25.16|n
מִמְכָּרוֹ|its sale|Lev.25.27|n
הַיּוֹבֵל|the jubilee|Lev.25.13|n
חֹמָה|a wall|Lev.25.30|n
וּבַשָּׁנָה|and in the year|Lev.25.4|n
בָּתֵּי|the houses of|Lev.25.32|n
עָרֵיהֶם|their cities|Lev.25.34|n
שַׁבְּתֹתַי|my Shabbatot|Lev.26.2|n
מֵאִתּוֹ|from with him|Lev.25.36|o
קְצִירְךָ|your harvest|Lev.25.5|n
יִגְאָלֶנּוּ|he will redeem him|Lev.25.48|a
יוֹבֵל|a jubilee|Lev.25.10|n
תְּבוּאֹת|produce|Lev.25.15|n
גְּאֻלָּה|a right of redemption|Lev.25.31|n
יָמוּךְ|he will become impoverished|Lev.25.25|a
וּבָתֵּי|and the houses of|Lev.25.31|n
בְּאָחִיו|over his brother|Lev.25.46|n
תָּשֻׁבוּ|you will return|Lev.25.10|a
יִמָּכֵר|it will be sold|Lev.25.34|a
וְתוֹשָׁב|and a resident alien|Lev.25.35|n
בְּפָרֶךְ|with harshness|Lev.25.43|n
בְּשָׁנָה|in a year|Lev.25.53|n
תַּמְעִיט|you will make small|Lev.25.16|a
כִּימֵי|according to the days of|Lev.25.50|n
מִשְּׁנַת|from year|Lev.25.50|n
בַּשָּׁנִים|in the years|Lev.25.51|n
נֹאכַל|will we eat|Lev.25.20|a
בְּאֵלֶּה|in these|Lev.25.54|o
עֲבָדַי|my servants|Lev.25.42|n
תָּקִימוּ|you must set up|Lev.26.1|a
תַּעֲבֹדוּ|you will labor|Lev.25.46|a
תַּרְבֶּה|you will increase|Lev.25.16|a
מָכַר|he sold|Lev.25.27|a
לַאֲחֻזָּתוֹ|to his possession|Lev.25.27|n
הַגָּרִים|who are sojourning|Lev.25.6|o
תִּקְנוּ|you will buy|Lev.25.44|a
הַתְּבוּאָה|the produce|Lev.25.21|n
עִנְּבֵי|grapes|Lev.25.5|n
מִמְכַּר|the thing sold of|Lev.25.25|n
חוֹמָה|a wall|Lev.25.29|n
תִּרְדֶּה|you will rule|Lev.25.43|a
דֹּדוֹ|his uncle|Lev.25.49|n
תִּזְמֹר|you will prune|Lev.25.3|a
וָחַי|and he will live|Lev.25.35|a
לְהִשְׁתַּחֲוֹת|to bow down|Lev.26.1|o
תִּזְרָע|you will sow|Lev.25.4|a
לִבְנֵיכֶם|to your sons|Lev.25.46|n
וְעָשָׂת|and it will make|Lev.25.21|a
שָׁנָיו|his years|Lev.25.52|n
וּבְאַחֵיכֶם|and over your brothers|Lev.25.46|n
וְצִוִּיתִי|and I will command|Lev.25.21|a
הוֹלִידוּ|they have fathered|Lev.25.45|a
וּמִמִּשְׁפַּחְתָּם|and from their clan|Lev.25.45|n
מִמִּשְׁפַּחְתּוֹ|from his clan|Lev.25.49|n
וּלְעַבְדְּךָ|and to your slave|Lev.25.6|n
הָשִׁיב|to repay|Lev.25.28|o
וְעִיר|and the city of|Lev.25.33|n
כַּסְפְּךָ|your silver|Lev.25.37|n
מִכֶּסֶף|some of the silver of|Lev.25.51|n
וְלַחַיָּה|and to the animal|Lev.25.7|n
לְפִיהֶן|to their mouth|Lev.25.51|n
שָׂדֶךָ|your field|Lev.25.3|n
וּשְׂדֵה|and the field of|Lev.25.34|n
לִשְׁלֹשׁ|for three|Lev.25.21|o
וְלִבְהֶמְתְּךָ|and to your livestock|Lev.25.7|n
וְחֵי|and he will live|Lev.25.36|a
וְקִדַּשְׁתֶּם|and you will set apart as holy|Lev.25.10|a
לְגֵר|to a stranger|Lev.25.47|n
לְדֹרֹתָיו|to his generations|Lev.25.30|n
נֶאֱסֹף|we will gather|Lev.25.20|a`,
`אֲלֵהֶם|to them|Lev.27.2|o
עָשָׂר|teen|Lev.27.7|o
דַּבֵּר|speak|Lev.27.2|a
תַּעֲשׂוּ|you will do|Lev.26.14|a
בְּרִית|a covenant|Lev.26.25|n
וְאִישׁ|and anyone|Lev.27.14|n
בְּרִיתִי|my covenant|Lev.26.9|n
בָּכֶם|among you|Lev.26.22|o
בְּהַר|on the mountain of|Lev.26.46|n
לַכֹּהֵן|to the kohen|Lev.27.21|n
וְהֵם|and they|Lev.26.43|o
יָקוּם|it will stand|Lev.27.14|a
הַכֶּסֶף|the money|Lev.27.18|n
עֶרְכְּךָ|your valuation|Lev.27.3|n
בְּשַׂר|the flesh of|Lev.26.29|n
וְהָאָרֶץ|and the land|Lev.26.42|n
אֲחֻזָּתוֹ|his possession|Lev.27.16|n
חֶרֶב|a sword|Lev.26.25|n
זַרְעוֹ|its seed|Lev.27.16|n
וְעֵץ|and the tree of|Lev.26.4|n
וְהַמִּשְׁפָּטִים|and the judgments|Lev.26.46|n
אֲחֻזַּת|the possession of|Lev.27.24|n
עִמִּי|with me|Lev.26.21|o
בְּאַרְצְכֶם|in your land|Lev.26.5|n
מֵאָדָם|from humankind|Lev.27.28|n
יַקְדִּישׁ|he will set apart as holy|Lev.27.16|a
וְהֵבֵאתִי|and I will bring|Lev.26.25|a
לְעָם|a people|Lev.26.12|n
זָרַע|seed|Lev.26.5|n
יַעַן|because|Lev.26.43|o
בְּקֶרִי|in contrariness|Lev.26.24|n
הָלְכוּ|they walked|Lev.26.40|a
בַּיֹּבֵל|in the jubilee|Lev.27.21|n
שָׁקֶל|shekel|Lev.27.4|n
לָבֶטַח|to security|Lev.26.5|n
חָדָשׁ|new|Lev.26.10|o
וַהֲלַכְתֶּם|and you will walk|Lev.26.23|a
לַחְמְכֶם|your bread|Lev.26.5|n
וְנָפְלוּ|and they will fall|Lev.26.7|a
אֹיְבֵיהֶם|their enemies|Lev.26.36|o
שַׁבְּתֹתֶיהָ|its Shabbatot|Lev.26.34|n
וְלַנְּקֵבָה|and of the female|Lev.27.5|o
קֶרִי|contrariness|Lev.26.21|n
וְזָכַרְתִּי|and I will remember|Lev.26.42|a
יָשָׁן|old harvest|Lev.26.10|o
תֵּלֵכוּ|you will walk|Lev.26.3|a
וּזְרַעְתֶּם|and you will sow|Lev.26.16|a
רְבָבָה|ten thousand|Lev.26.8|n
בְּאַרְצֹת|in the land of|Lev.26.36|n
וָאוֹלֵךְ|and I made walk|Lev.26.13|a
וְהָלַכְתִּי|and I will walk|Lev.26.24|a
עָרֵיכֶם|your cities|Lev.26.25|n
מִשְּׂדֵה|some of the field of|Lev.27.16|n
וָצֹאן|and flock|Lev.27.32|n
וְיָסַפְתִּי|and I will repeat|Lev.26.18|a
אֶזְכֹּר|I will remember|Lev.26.42|a
לֶחָרֶב|to the sword|Lev.26.7|n
מֵעֶרְכֶּךָ|for your valuation|Lev.27.8|n
כְּעֶרְכְּךָ|according to your valuation of|Lev.27.12|n
הָעֶרְכְּךָ|your valuation|Lev.27.23|n
בְּעֶרְכֶּךָ|by your valuation|Lev.27.27|n
וְהֶעֱרִיךְ|and he will evaluate|Lev.27.8|a
תִּרְצֶה|it will accept|Lev.26.34|a
יִרְצוּ|they will accept|Lev.26.41|a
הַחֵרֶם|total destruction|Lev.27.21|n
יָמִיר|he will exchange|Lev.27.10|a
יְמִירֶנּוּ|he will exchange it|Lev.27.33|a
תִּגְעַל|it will abhor|Lev.26.11|a
לָרִיק|to emptiness|Lev.26.16|n
חָרְבָּה|a waste place|Lev.26.31|n
וּתְמוּרָתוֹ|and its substitute|Lev.27.10|n
וְנָתְנָה|and it will give|Lev.26.4|a
בְּנֹתֵיכֶם|your daughters|Lev.26.29|n
בֵּינוֹ|between himself|Lev.26.46|o
וְהִפְרֵיתִי|and I will make fruitful|Lev.26.9|a
דֶּבֶר|a pestilence|Lev.26.25|n
וְנִתַּתֶּם|and you will be given|Lev.26.25|a
כְּמִפְּנֵי|as from before|Lev.26.37|n
תּוֹצִיאוּ|you will bring out|Lev.26.10|a
וְהִתְהַלַּכְתִּי|and I will walk about|Lev.26.12|a
יַעֲקוֹב|Yaakov|Lev.26.42|p
נַפְשָׁם|their self|Lev.26.43|n
וְהִשְׁלַחְתִּי|and I will send|Lev.26.22|a
וְשִׁלַּחְתִּי|and I will send|Lev.26.25|a
בְּשִׁבְתְּכֶם|when you dwelt|Lev.26.35|o
וְעָרֵיכֶם|and your cities|Lev.26.33|n
וַהֲקִימֹתִי|and I will establish|Lev.26.9|a
כְּחַטֹּאתֵיכֶם|according to your sins|Lev.26.21|n
וְהִפְקַדְתִּי|and I will appoint|Lev.26.16|a
אָיִן|there not|Lev.26.37|n
כִּשְׂדֵה|like the field of|Lev.27.21|n
וּמִשְּׂדֵה|and from the field of|Lev.27.28|n
דַּרְכֵיכֶם|your roads|Lev.26.22|n
מִשְׁכָּנִי|my dwelling place|Lev.26.11|n
בְּהֶמְתְּכֶם|your livestock|Lev.26.22|n
וּבְהֵמָה|and livestock|Lev.27.28|n
שְׁמֵיכֶם|your heavens|Lev.26.19|n
לָרַע|and the bad|Lev.27.33|o
וְהֶעֱמִידוֹ|and he will station him|Lev.27.8|a
בְּטוֹב|for good|Lev.27.10|o
יַקְדִּשׁ|he will set apart as holy|Lev.27.14|a
וְהִכְרִיתָה|and it will cut off|Lev.26.22|a
וּשְׁכַבְתֶּם|and you will lie down|Lev.26.6|a
בְּחֻקֹּתַי|in my statutes|Lev.26.3|n
וְהַתּוֹרֹת|and the legal|Lev.26.46|n
בִּלְבָבָם|in their heart|Lev.26.36|n
וְנֶאֱסַפְתֶּם|and you will gather|Lev.26.25|a
בְּשַׁבְּתֹתֵיכֶם|in your Shabbatot|Lev.26.35|n
לְכַלֹּתָם|to make an end of them|Lev.26.44|o`,
`בְּנֵי|the people of|Num.1.2|n
מִצְרַיִם|Egypt|Num.1.1|p
מִשְׁפַּחַת|the clan of|Num.3.21|n
אֶלֶף|thousand|Num.1.21|o
חֲמִשָּׁה|five|Num.1.25|o
תְּכֵלֶת|violet stuff|Num.4.6|n
וְאַרְבַּע|and four|Num.1.29|o
דָּן|Dan|Num.1.38|p
שִׁבְעָה|seven|Num.1.31|o
בְּמִסְפַּר|by the number of|Num.1.2|n
עוֹר|the skin of|Num.4.6|n
פְּקֻדֵיהֶם|their enrolled|Num.1.21|o
שְׁמוֹת|the names of|Num.1.5|n
וְאַחֲרֵי|and after|Num.4.15|o
בְּיִשְׂרָאֵל|in Yisrael|Num.1.3|p
וּמֵאָה|and one hundred|Num.2.24|o
בִּנְיָמִן|Binyamin|Num.1.36|p
יַחֲנוּ|they will encamp|Num.1.50|a
וְנָשִׂיא|and leader|Num.2.3|n
וּצְבָאוֹ|and his military group|Num.2.4|n
תּוֹלְדֹתָם|their genealogies|Num.1.20|n
פְּקוּדֵי|enrolled of|Num.1.45|o
מְאַת|one hundred|Num.2.9|o
בֶּגֶד|a covering of|Num.4.6|n
מָסַךְ|the screen of|Num.3.26|n
וּשְׁבַע|and seven|Num.1.39|o
הַסַּמִּים|the perfume|Num.4.16|n
שֵׁמֹת|names|Num.1.26|n
דֶּגֶל|the standard of|Num.2.3|n
עֲבֹדָתוֹ|its service|Num.3.26|n
הָעֵדוּת|the testimony|Num.1.53|n
עֲשׂוּ|do|Num.4.19|a
אֲבֹתָיו|his ancestors|Num.1.4|n
תּוֹלַעַת|the scarlet stuff of|Num.4.8|n
וְשָׂמוּ|and they will put in|Num.4.6|a
הַקָּרֵב|approaching|Num.1.51|o
הַבְּכוֹר|the firstborn|Num.3.2|n
וּמִשְׁפַּחַת|and the clan of|Num.3.21|n
וְכִסּוּ|and they will cover|Num.4.5|a
וּמַטֵּה|and the tribe of|Num.2.22|n
לַמַּטֶּה|to the tribe|Num.1.4|n
אַלְפֵי|the families of|Num.1.16|n
כֵּלֶיהָ|its articles|Num.4.10|n
יֶרֶךְ|the side of|Num.3.29|n
הַמָּסָךְ|the screen|Num.4.5|n
וָמֵתוּ|and they will die|Num.4.15|a
מִסְפַּר|the number of|Num.3.40|n
לְמַחֲנֵה|of the camp of|Num.2.9|n
וּנְשִׂיא|and the leader of|Num.3.24|n
יְשָׁרְתוּ|they will serve|Num.3.31|a
וּפָרְשׂוּ|and they will spread out|Num.4.6|a
תָּחַשׁ|dolphin|Num.4.8|n
לְגֻלְגְּלֹתָם|to their heads|Num.1.2|n
וְהַזָּר|and the stranger|Num.1.51|o
חֲמֵשֶׁת|five|Num.3.47|o
וּשְׁלֹשֶׁת|and three|Num.1.46|o
בִּנְסֹעַ|when sets out|Num.4.5|o
בְּמִכְסֵה|with a covering of|Num.4.8|n
פְּדוּיֵי|the ransom of|Num.3.46|n
יַעַמְדוּ|they will stand|Num.1.5|a
מִלֵּא|he filled|Num.3.3|a
הַפָּנִים|the presence|Num.4.7|n
וְאֶחָד|and one|Num.2.16|o
לְצֵאתָם|of their going out|Num.1.1|o
בִּשְׁמֹתָם|by their names|Num.3.17|n
הַקְרֵב|bring near|Num.3.6|a
וַאֲדָנָיו|and its bases|Num.3.36|n
וְעַמֻּדָיו|and its pillars|Num.3.36|n
בְּגִשְׁתָּם|when they draw near|Num.4.19|o
מִכְסֵהוּ|its covering|Num.3.25|n
לַגֻּלְגֹּלֶת|for the head|Num.3.47|n
כְּלִיל|an entirety of|Num.4.6|o
נְתוּנִם|assigned|Num.3.9|o
צֻוָּה|he had been commanded|Num.3.16|a
לְמִשְׁפְּחֹתָיו|to his clans|Num.2.34|n
וְשָׂא|and take|Num.3.40|a
שֹׁמְרֵי|keepers of|Num.3.28|o
הַכָּסֶף|the money|Num.3.50|n
תִּפְקְדוּ|you will enroll|Num.1.3|a
פְּקֻדָיו|its enrolled|Num.1.22|o
פְּקֹד|enroll|Num.3.15|a
בֶּהֱמַת|the livestock of|Num.3.41|n
בְּהֶמְתָּם|their livestock|Num.3.45|n
וְהוֹרִדוּ|and they will take down|Num.4.5|a
לִיהוּדָה|for Yehudah|Num.1.7|p
בְּאֹתֹת|with signs|Num.2.2|n
מִשְׁמַרְתּוֹ|his duty|Num.3.7|n
וּמִשְׁמֶרֶת|and the duty of|Num.3.25|n
לְבִנְיָמִן|for Binyamin|Num.1.11|p
דִּגְלוֹ|his standard|Num.1.52|n
תַּחַשׁ|dolphin|Num.4.6|n
יִפְרְשׂוּ|they will spread out|Num.4.7|a
פְּקֻדַּת|the oversight of|Num.3.32|n
הַמּוֹט|the carrying frame|Num.4.10|n
כְּסוּי|a covering of|Num.4.6|n
אֲבוֹתָם|their ancestors|Num.1.16|n
הַכֹּתִי|I struck|Num.3.13|o
הִקְדַּשְׁתִּי|I set apart|Num.3.13|a
רִאשֹׁנָה|first|Num.2.9|o
וּשְׁלִשִׁים|and third|Num.2.24|o
וּמָסַךְ|and the screen of|Num.3.25|n
וְהַשֻּׁלְחָן|and the table|Num.3.31|n
הַמִּזְרָקֹת|the bowls|Num.4.14|n
וַיְכַהֵן|and he served as kohen|Num.3.4|a
מֵיתָרָיו|its ropes|Num.3.26|n
וּמֵיתְרֵיהֶם|and their ropes|Num.3.37|n
קֶצֶף|wrath|Num.1.53|n
הַיָּעִים|the shovels|Num.4.14|n
הַמִּזְלָגֹת|the forks|Num.4.14|n
וְעָלָיו|and on him|Num.2.20|o
וְאִתְּכֶם|and with you|Num.1.4|o
בְּשֵׁמוֹת|by names|Num.1.17|n
וְהָאֹהֶל|and the tent|Num.3.25|n
וְהַמִּזְבְּחֹת|and the altars|Num.3.31|n
בְּהַקְרִבָם|when they brought near|Num.3.4|o
וְהַמָּאתָיִם|and the two hundred|Num.3.46|o
קְרוּאֵי|called|Num.1.16|o
מִשְׁפְּחֹתָם|their clans|Num.1.18|n
שֹׁמְרִים|keeping|Num.3.38|o
יָקִימוּ|they will raise up|Num.1.51|a
רֹאשָׁם|their head|Num.1.49|n
וְמַטֵּה|and the tribe of|Num.2.14|n
וַיִּפְקְדֵם|and he enrolled them|Num.1.19|a
הַפְקֵד|appoint|Num.1.50|a
וָאֶלֶף|and one thousand|Num.3.50|o
וּבִנְסֹעַ|and when sets out|Num.1.51|o
הַשְּׁלֹשָׁה|the three|Num.3.46|o
וּמִנְחַת|and the flour offering of|Num.4.16|n
שַׁמְנָהּ|its oil|Num.4.9|n
מַחֲנֵהוּ|his camp|Num.1.52|n
בְּבֶהֱמַת|among the livestock of|Num.3.41|n
וְחָיוּ|and they will live|Num.4.19|a
יוֹרִידוּ|they will take down|Num.1.51|a
וּבַחֲנֹת|and when encamps|Num.1.51|o
וְחָנוּ|and they will encamp|Num.1.52|a
חָנוּ|they camped|Num.2.34|a
וְסָבִיב|and around|Num.1.50|n
וְשֵׁשֶׁת|and six|Num.2.9|o
תַּכְרִיתוּ|you cut off|Num.4.18|a
וּשְׁנִיִּם|and second|Num.2.16|o
הַכַּפֹּת|the pans|Num.4.7|n
יִגְּעוּ|they will touch|Num.4.15|a
וְעַמֻּדֵי|and the pillars of|Num.3.37|n
לְכַסֹּת|to cover|Num.4.15|o`,
`וְאֶל|and to|Num.6.23|o
אֵלֶיךָ|to you|Num.6.25|o
סָבִיב|all around|Num.4.26|n
שְׁלֹשִׁים|thirty|Num.4.23|o
לְבֵית|to the house of|Num.4.22|n
בְּאֹהֶל|in the tent of|Num.4.23|n
שֵׁשׁ|six|Num.7.3|o
הֶחָצֵר|the courtyard|Num.4.26|n
לְחַטָּאת|to a sin offering|Num.6.11|n
זֶבַח|the sacrifice of|Num.6.18|n
קָרְבַּן|the offering of|Num.7.17|n
שְׁנֵיהֶם|both of them|Num.7.13|o
כַּף|a pan|Num.7.14|n
נָשִׂיא|a leader|Num.7.11|n
אַיִל|a ram|Num.7.15|n
כֶּבֶשׂ|a lamb|Num.6.12|n
שְׁנָתוֹ|its year|Num.6.12|n
מְלֵאִים|full|Num.7.13|o
בְּתוֹכָם|in midst of them|Num.5.3|n
מְלֵאָה|full|Num.7.14|o
קַעֲרַת|a dish of|Num.7.13|n
מִשְׁקָלָהּ|its weight|Num.7.13|n
מִזְרָק|a bowl|Num.7.13|n
הַפְּקֻדִים|those enrolled|Num.4.46|o
וְזֹאת|and this|Num.4.31|o
זְבוּלֻן|Zevulun|Num.7.24|p
נִזְרוֹ|his nazir vow|Num.6.4|n
עַתֻּדִים|goats|Num.7.29|n
לַצָּבָא|for the service|Num.4.30|n
בַּשָּׁמֶן|with oil|Num.6.15|n
עֲבֹדָתָם|their service|Num.4.26|n
וְנִסְכֵּיהֶם|and their drink offerings|Num.6.15|n
פָּקַד|he enrolled|Num.4.37|a
שִׁשִּׁים|sixty|Num.7.88|o
לַאֲשֶׁר|to whom|Num.5.7|o
וּלְכֹל|and to all|Num.4.32|n
הַתְּרוּמָה|the contribution|Num.6.20|n
יַקְרִיבוּ|they will bring near|Num.5.9|a
אַלְפַּיִם|two thousand|Num.4.36|o
תְּמִימָה|unblemished|Num.6.14|o
וְאַיִל|and a ram|Num.6.14|n
אֵיל|the ram of|Num.5.8|n
וּמָאתָיִם|and two hundred|Num.4.44|o
יִשְׁתֶּה|he will drink|Num.6.3|a
וַיַּקְרִיבוּ|and they brought near|Num.7.2|a
חַטָּאתָם|their sin|Num.5.7|n
קָרְבָּנָם|their offering|Num.7.3|n
הִמָּשַׁח|was anointed|Num.7.10|o
מַשָּׂאָם|their carrying|Num.4.27|n
לְאָחִיו|for his brother|Num.6.7|n
קָדְשֵׁי|the holy things of|Num.5.9|n
וַיִּפְקֹד|and he enrolled|Num.4.34|a
תִּפְקֹד|you will enroll|Num.4.23|a
וּפְקֻדָיו|and his enrolled|Num.4.49|o
הָרִאשֹׁנִים|former|Num.6.12|o
וַיִּמְשַׁח|and he anointed|Num.7.1|a
וַיְשַׁלְּחוּ|and they sent away|Num.5.4|a
הַנְּשִׂאִים|the leaders|Num.7.3|n
וְשׁוֹר|and an ox|Num.7.3|n
מַצָּה|unleavened bread|Num.6.19|n
יוֹנָה|a dove|Num.6.10|n
תֹּרִים|turtle-doves|Num.6.10|n
מְשֻׁחִים|smeared|Num.6.15|o
וּלְבֵית|and to the house of|Num.4.34|n
לַעֲבֹדָה|for service|Num.4.35|n
הָעֲגָלֹת|the carts|Num.7.6|n
חֲנֻכַּת|the dedication of|Num.7.10|n
יֹאכֵל|he will eat|Num.6.3|a
בְּרֹאשׁוֹ|in its sum|Num.5.7|n
וּנְשִׂיאֵי|and the leaders of|Num.4.34|n
יִפְּלוּ|they will fall|Num.6.12|a
יִדֹּר|he will vow|Num.6.21|a
מַשָּׂאוֹ|his burden|Num.4.49|n
וְגִלַּח|and he will shave|Num.6.9|a
הָעֲשִׂירִי|tenth|Num.7.66|o
שְׁנָתָהּ|its year|Num.6.14|n
שְׁבַע|seven|Num.4.36|o
זְהַב|the gold of|Num.7.86|n
יָיִן|wine|Num.6.20|n
הַחֲמִישִׁי|fifth|Num.7.36|o
טָהֳרָתוֹ|his purification|Num.6.9|n
הַנָּפֶשׁ|the corpse|Num.6.11|n
לְהָקִים|to set up|Num.7.1|o
וּפְקוּדֵי|and enrolled of|Num.4.38|o
כַּפּוֹת|the pans of|Num.7.84|n
שְׂעַר|the hair of|Num.6.5|n
עַתּוּדִים|goats|Num.7.17|n
לִנְדֹּר|to vow|Num.6.2|o
תִּפְקְדֵם|you will enroll them|Num.4.30|a
הַקּוֹל|the voice|Num.7.89|n
יְכַפֶּר|he will make atonement|Num.5.8|a
וּמִשְׁמַרְתָּם|and their duty|Num.4.28|n
מְלֵאֹת|full|Num.7.86|o
וּבְרִיחָיו|and its bars|Num.4.31|n
הַסַּל|the basket|Num.6.19|n
אָשַׁם|he was guilty|Num.5.7|a
הַזְּרֹעַ|the arm|Num.6.19|n
יַפְלִא|he will make hard|Num.6.2|a
וִיתֵדֹתָם|and their tent pegs|Num.4.32|n
מִגֶּפֶן|from the vine of|Num.6.4|n
מֵיתְרֵיהֶם|their ropes|Num.4.26|n
וְהִתְוַדּוּ|and they will confess|Num.5.7|a
לִצְבֹא|to serve|Num.4.23|o
וְכַבְשָׂה|and a ewe-lamb|Num.6.14|n
תַּעַר|a razor|Num.6.5|n
בְּפֶתַע|in an instant|Num.6.9|n
פִּתְאֹם|suddenly|Num.6.9|o
הַיָּמִם|the days|Num.6.5|n
נָתָן|he gave|Num.7.9|a
יָבִא|he will bring|Num.6.10|a
וּבְשֵׁמֹת|and by names|Num.4.32|n
קֳדָשָׁיו|his holy things|Num.5.10|n
לָנָפֶשׁ|to a corpse|Num.5.2|n
וִישַׁלְּחוּ|so they may send away|Num.5.2|o
תְּשַׁלֵּחוּ|you will send away|Num.5.3|a
תְּשַׁלְּחוּם|you will send them away|Num.5.3|a
הִקְרִב|he brought near|Num.7.19|a
לְמִשְׁפְּחוֹתָם|to their clans|Num.4.38|n
לְהָשִׁיב|to repay|Num.5.8|o
יִשָּׂאוּ|they carried|Num.7.9|a
וְיָשֵׂם|and may he appoint|Num.6.26|o
חַטֹּאת|the sins of|Num.5.6|n
תְּבָרֲכוּ|you will bless|Num.6.23|a
וּפְקַדְתֶּם|and you will assign|Num.4.27|a
יְטַמְּאוּ|they will make impure|Num.5.3|a
וְעָבָדוּ|and they will serve|Num.4.26|a
מַחֲנֵיהֶם|their camps|Num.5.3|n
אַרְבַּעַת|four of|Num.7.7|o
בְּקַר|the cattle of|Num.7.88|n
וְאַרְבָּעָה|and four|Num.7.88|o
וַעֲבֹדַת|and a service of|Num.4.47|n
וְקָרְבָּנוֹ|and his offering|Num.7.13|n
וְקִדַּשׁ|and he will consecrate|Num.6.11|a
הַכַּף|the pan|Num.7.86|n
הַכַּפּוֹת|the pans|Num.7.86|n
מִזָּכָר|from male|Num.5.3|o
וּשְׂעִירֵי|and the male goats of|Num.7.87|n
וְעַמּוּדֵי|and the pillars of|Num.4.32|n
וּלְאַחֹתוֹ|and for his sister|Num.6.7|n
כַּלּוֹת|finished|Num.7.1|o`,
`וַיְהִי|and it was|Num.9.6|a
כֶּסֶף|silver|Num.10.2|n
הַמִּשְׁכָּן|the Mishkan|Num.9.15|n
מְאֹד|very|Num.11.33|o
עוֹלָם|perpetuity|Num.10.8|n
וּבְנֵי|and sons of|Num.10.8|n
בָּקָר|cattle|Num.8.8|n
מִבֶּן|from a son of|Num.8.24|n
סֹלֶת|fine flour|Num.8.8|n
לַחֹדֶשׁ|of the month|Num.9.5|n
מַטֵּה|the tribe of|Num.10.15|n
מְנַשֶּׁה|Menashe|Num.10.23|p
אַף|the anger of|Num.11.10|n
פַּר|a young bull|Num.8.8|n
בַּשָּׁנָה|in the year|Num.9.1|n
לְפָנָיו|before him|Num.11.20|n
הַבָּשָׂר|the meat|Num.11.33|n
בְּעֵינֶיךָ|in your view|Num.11.11|n
רָאשֵׁי|the heads of|Num.10.4|n
מֵי|the water of|Num.8.7|n
צְבָא|the military group of|Num.10.15|n
הָעֲבֹדָה|the service|Num.8.25|n
וַיֵּצְאוּ|and they went out|Num.12.4|a
מִקְשָׁה|hammered work|Num.8.4|n
וַיַּעֲמֹד|and he stood|Num.12.5|a
חֹתֵן|father-in-law of|Num.10.29|o
תֵּימָנָה|south -ward|Num.10.6|n
לְחֻקַּת|a statute of|Num.10.8|n
נֵרֹתֶיהָ|its lamps|Num.8.3|n
צְבָאוֹ|its military group|Num.10.14|n
וְאָכְלוּ|and they will eat|Num.11.21|a
וַיָּרָץ|and he ran|Num.11.27|a
יִסָּעוּ|they set out|Num.9.19|a
תְּרוּעָה|an alarm|Num.10.5|n
לָקַחְתִּי|I have taken|Num.8.16|a
וְהֵנִיף|and he will wave|Num.8.11|a
הַפָּסַח|the Pesach|Num.9.2|o
לְנֶפֶשׁ|to a corpse of|Num.9.6|n
וְהָאִישׁ|and the person|Num.9.13|n
וְהִקְרַבְתָּ|and you will bring near|Num.8.9|a
יַעֲבֹד|he will serve|Num.8.25|a
רַבָּה|great|Num.11.33|o
בְּעַמּוּד|in a pillar of|Num.12.5|n
וּבְעֵינֵי|and in the eyes of|Num.11.10|n
בְּמֹשֶׁה|against Moshe|Num.12.1|p
וְנָסַע|and it set out|Num.10.18|a
וְנָסְעוּ|and they will set out|Num.10.5|a
הָרוּחַ|the spirit|Num.11.17|n
אַתְּ|you|Num.11.15|o
שִׁמְעוּ|hear|Num.12.6|a
פֶּה|mouth|Num.12.8|n
לְמַסְעֵיהֶם|to their journeyings|Num.10.12|n
חִנָּם|for nothing|Num.11.5|o
מֵעֶרֶב|from evening|Num.9.21|n
וּמַרְאֵה|and the appearance of|Num.9.16|n
הַנֵּרֹת|the lamps|Num.8.2|n
וְהָעָם|and the people|Num.12.15|n
וּמִנְחָתוֹ|and its flour offering|Num.8.8|n
וְזִקְנֵי|and elders of|Num.11.30|o
הַמִּקְדָּשׁ|the sanctuary|Num.10.21|n
לָקָח|he had taken|Num.12.1|a
נָסַע|it set out|Num.11.31|a
הַמַּחֲנוֹת|the camps|Num.10.2|n
הָעַרְבַּיִם|the evenings|Num.9.5|n
וּתְקַעְתֶּם|and you will give a blast|Num.10.5|a
הַמַּחֲנֹת|the camps|Num.10.25|n
לְבַדִּי|to alone me|Num.11.14|n
וְכֹה|and thus|Num.8.7|o
וַיִּשְׁכֹּן|and it settled down|Num.10.12|a
מוֹלַדְתִּי|my kindred|Num.10.30|n
מַשָּׂא|the burden of|Num.11.11|n
יֹאכְלֻהוּ|they will eat it|Num.9.11|a
וַיֵּלַךְ|and he went|Num.12.9|a
דְּבָרָי|my words|Num.12.6|n
בְּקִרְבְּכֶם|in your midst|Num.11.20|n
וְהַעֲמַדְתָּ|and you will make stand|Num.8.13|a
סְבִיבֹת|around|Num.11.24|n
נִשְׁבַּעְתָּ|you swore|Num.11.12|a
וְכִבְּסוּ|and they will wash|Num.8.7|a
יְרֵכָהּ|its base|Num.8.4|n
יִשָׂשכָר|Yissachar|Num.10.15|p
נֶגֶף|a plague|Num.8.19|n
אֲדַבֶּר|I speak|Num.12.6|a
יַאֲכִלֵנוּ|will he cause to eat us|Num.11.4|a
וְנַעֲלָה|and it was taken up|Num.9.21|a
נֹשְׂאֵי|bearers of|Num.10.17|o
בְּמֹעֲדוֹ|at its appointed time|Num.9.7|n
וְנָסָעוּ|and they set out|Num.9.21|a
מִצְּבָא|from the service of|Num.8.25|n
הַחֹנִים|which encamp|Num.10.5|o
יְרֵאתֶם|were you afraid|Num.12.8|a
סְבִיבוֹת|around|Num.11.31|n
וְטִהַרְתָּ|and you will purify|Num.8.6|a
לְטַהֲרָם|to purify them|Num.8.7|o
תֵּאָסֵף|she will be received|Num.12.14|a
כִּסָּה|it covered|Num.9.15|a
וְהֵטַבְנוּ|and we will do good|Num.10.29|a
וְיֵשׁ|and there|Num.9.20|o
וַתִּבְכּוּ|and you have wept|Num.11.20|a
וְנוֹעֲדוּ|and they will gather together|Num.10.3|a
יִתְקְעוּ|they will give a blast|Num.10.6|a
בַּחֲצֹצְרוֹת|on trumpets|Num.10.8|n
וַיִּטֹּשׁ|and it left|Num.11.31|a
וַיִּתְנַבְּאוּ|and they prophesied|Num.11.25|a
יוֹמָיִם|two days|Num.11.19|n
עַבְדִּי|my servant|Num.12.7|n
עֹלֹתֵיכֶם|your burnt offerings|Num.10.10|n
וּלְפִי|and to the mouth of|Num.9.17|n
בְּנָסְעָם|when they set out|Num.10.34|o
וּבָעֶרֶב|and in the evening|Num.9.15|n
חֻקָּה|a statute|Num.9.14|n
בָּרִאשׁוֹן|in the first|Num.9.5|o
וַיַּאַסְפוּ|and they gathered|Num.11.32|a
וַיְכַבְּסוּ|and they washed|Num.8.21|a
וַתָּנַח|and it rested|Num.11.26|a
כְּמַרְאֵה|like the appearance of|Num.9.15|n
וְשֵׁרֵת|and he will serve|Num.8.26|a
וְעֶצֶם|and a bone|Num.9.12|n
מַסְעֵי|the settings out of|Num.10.28|n
וּמַדּוּעַ|and why?|Num.12.8|o
הַטַּל|the dew|Num.11.9|n
רִבְבוֹת|ten thousands of|Num.10.36|n
מְאַסְתֶּם|you have rejected|Num.11.20|a
עֻגוֹת|bread cakes|Num.11.8|n
הַשְּׂלָו|the quail|Num.11.32|n
הַבְּדֹלַח|bdellium|Num.11.7|n
דְּגֵי|the fish of|Num.11.22|n
כַּשָּׁלֶג|like snow|Num.12.10|n
רַגְלִי|foot soldier|Num.11.21|o
גַּד|coriander|Num.11.7|n
וּכְכָל|and according to all|Num.9.3|n
וּמִבֶּן|and from a son of|Num.8.25|n
יֹמַיִם|two days|Num.9.22|n
וָאֶתְּנָה|and I have given|Num.8.19|a
בְּפָנֶיהָ|in her face|Num.12.14|n
וְאָבִיהָ|and her father|Num.12.14|n
יָצָאנוּ|did we come out|Num.11.20|a
וְנֹאכֵלָה|so let us eat|Num.11.13|o
תֹּאכְלוּן|you will eat|Num.11.19|a
וַיֵּאָכֵל|and it was eaten|Num.12.12|a
דְּבָרִי|my word|Num.11.23|n
וְאֶשְׁמְעָה|so let me hear|Num.9.8|o
לְעֵינָיִם|eyes|Num.10.31|n
עֵינֵינוּ|our eyes|Num.11.6|n
וְעֵינוֹ|and its appearance|Num.11.7|n
כְּעֵין|like the appearance of|Num.11.7|n
נַפְשֵׁנוּ|our appetite|Num.11.6|n
יְלִדְתִּיהוּ|did I give birth to it|Num.11.12|a
בְּהַעֲלֹתְךָ|when you lifting up|Num.8.2|o
הֶעֱלָה|he lifted up|Num.8.3|a
וּבְהֵעָלֹתוֹ|and when was taken it up|Num.9.22|o
נַעֲלָה|it was taken up|Num.10.11|a
הַקְרִב|to bring near|Num.9.7|o
שׁוּבָה|return|Num.10.36|a
לְעַבְדֶּךָ|to your servant|Num.11.11|n
בְּעַבְדִּי|against my servant|Num.12.8|n
אֶתְוַדָּע|I make myself known|Num.12.6|a
שָׂאֵהוּ|carry it|Num.11.12|a
וּבְמוֹעֲדֵיכֶם|and at your appointed feasts|Num.10.10|n
שָׁמָרוּ|they kept|Num.9.23|a
וְהֵקִימוּ|and people set up|Num.10.21|a
קוּמָה|rise up|Num.10.35|a
וּבִמְקוֹם|and in place|Num.9.17|n
וְהֶעֱבִירוּ|and they will cause to pass|Num.8.7|a
מָצָתִי|have I found|Num.11.11|a
נֹסְעִים|about to set out|Num.10.29|o
הָהֵמָּה|those|Num.9.7|o
וְהֵמָּה|and they|Num.11.26|o
וּבְדֶרֶךְ|and on a journey|Num.9.13|n
כְּדֶרֶךְ|about a journey of|Num.11.31|n
וּכְדֶרֶךְ|and about a journey of|Num.11.31|n
שְׁלָשְׁתָּם|three of them|Num.12.4|o
כִּזְרַע|like the seed of|Num.11.7|n
הַפָּרִים|the young bulls|Num.8.12|n
וְהוּרַד|and it was taken down|Num.10.17|a
וּבְרֶדֶת|and when came down|Num.11.9|o
וְיָרַדְתִּי|and I will come down|Num.11.17|a
חֲנֹתֵנוּ|we encamping|Num.10.31|o
מִשְׁפָּטָיו|its judgments|Num.9.3|n
עִמְדוּ|stand|Num.9.8|a
וּכְמִשְׁפָּטוֹ|and according to its judgment|Num.9.14|n
וַיַּעֲמֵד|and he stationed|Num.11.24|a
בַּעֲבֹדַת|in the service of|Num.8.24|n
וַעֲבֹדָה|and service|Num.8.26|n
וּלְכַפֵּר|and to make atonement|Num.8.19|o
הִתְקַדְּשׁוּ|sanctify yourselves|Num.11.18|a
וּכְאַמָּתַיִם|and about two cubits|Num.11.31|n
וַיִּתְחַטְּאוּ|and they purified themselves|Num.8.21|a
הַנְּשִׂיאִים|the leaders|Num.10.4|n
שֵׁנִי|second|Num.8.8|o
יָסָפוּ|they repeated|Num.11.25|a
כְּחֻקַּת|according to the statute of|Num.9.14|n
מֵאֹיְבֵיכֶם|from your enemies|Num.10.9|o
וַעֲנַן|and the cloud of|Num.10.34|n
מֵאַפְּכֶם|from your nose|Num.11.20|n
וְהֶעָנָן|and the cloud|Num.12.10|n
אֶסְפָה|gather|Num.11.16|a
וַיֵּאָסֵף|and he gathered himself|Num.11.30|a
הֵאָסֵף|was received|Num.12.15|o
יִשָּׁחֵט|will it be slaughtered|Num.11.22|a`,
`וְאֶת|and|Num.13.18|o
יִהְיֶה|it will be|Num.15.15|a
אָמַר|he said|Num.14.40|a
הַצֹּאן|the flock|Num.15.3|n
בַּבֹּקֶר|in the morning|Num.14.40|n
טוֹב|good|Num.14.3|o
אֹתִי|me|Num.14.22|o
דֶּרֶךְ|the way of|Num.14.25|n
מִנְחָה|a flour offering|Num.15.4|n
אִתְּכֶם|with you|Num.15.14|o
עֶשְׂרֹנִים|tenths|Num.15.6|n
וְעָשָׂה|and he will offer|Num.15.14|a
בִּן|son of|Num.13.8|n
וְזֶה|and this|Num.13.27|o
הַהִין|hin|Num.15.4|n
אֹיְבֵיכֶם|your enemies|Num.14.42|o
אַחֲרֵיהֶם|after them|Num.15.39|o
עֲוֹן|the iniquity of|Num.14.18|n
שָׁלַח|he sent|Num.13.16|a
שְׁלָמִים|peace offerings|Num.15.8|n
בִּבְנֵי|among the people of|Num.15.29|n
הוֹצֵאתִי|I brought out|Num.15.41|a
בְּקִרְבּוֹ|in its midst|Num.14.11|n
יוֹמָם|by day|Num.14.14|o
הַגֵּר|the stranger|Num.15.30|n
לָתוּר|to spy out|Num.13.16|o
שָׁמְעוּ|they have heard|Num.14.14|a
מִמִּדְבַּר|from the wilderness of|Num.13.3|n
וַיָּמֹת|and he died|Num.15.36|a
רָאִינוּ|we saw|Num.13.28|a
בַּלַּיְלָה|in the night|Num.14.1|n
תֶּחֱטָא|it will sin|Num.15.27|a
נַעֲלֶה|we will go up|Num.13.30|a
רָמָה|raised|Num.15.30|o
בָּאֲבָנִים|with stones|Num.14.10|n
בִּכּוּרֵי|the first-fruits of|Num.13.20|n
וִהְיִיתֶם|and you will be|Num.15.40|a
עֲנָבִים|grapes|Num.13.20|n
עָלָי|on me|Num.14.27|o
וְהִוא|and it|Num.14.41|o
תּוֹרָה|a law|Num.15.16|n
תָּרִימוּ|you will offer up|Num.15.19|a
וְיַיִן|and wine|Num.15.5|n
אָנָה|when?|Num.14.11|o
הֹלֵךְ|going|Num.14.14|o
מִפְּרִי|some of the fruit of|Num.13.20|n
וְהָאֲנָשִׁים|and the men|Num.13.31|n
בָּאנוּ|we went|Num.13.27|a
נָשָׂאתִי|I lifted up|Num.14.30|a
וְנָשְׂאוּ|and they will bear|Num.14.33|a
תִּשְׂאוּ|you will bear|Num.14.34|a
וּמָה|and what?|Num.13.19|o
בִּגְדֵיהֶם|their clothes|Num.14.6|n
פְּנוּ|turn|Num.14.25|a
וּבְנֵיכֶם|and your children|Num.14.33|n
מֵבִיא|about to bring|Num.15.18|o
שְׁלַח|send|Num.13.2|a
לַמָּקוֹם|the place|Num.13.24|n
עָוֹן|iniquity|Num.14.18|n
יְנַקֶּה|he will leave unpunished|Num.14.18|a
לַנֶּסֶךְ|for the drink offering|Num.15.5|n
הָיִינוּ|we were|Num.13.33|a
וּרְאִיתֶם|and you will see|Num.13.18|a
וְהֶעָרִים|and the cities|Num.13.28|n
נֹשֵׂא|forgiving|Num.14.18|o
וְלָמָה|and why?|Num.14.3|o
וּסְעוּ|and set out|Num.14.25|a
וְזַרְעוֹ|and his offspring|Num.14.24|n
וְטַפְּכֶם|and your little one|Num.14.31|n
בַּנֶּגֶב|in the Negev|Num.13.17|p
לְפַלֵּא|to fulfill|Num.15.3|o
יְלִידֵי|the those born of|Num.13.22|n
וָהָלְאָה|and onwards|Num.15.23|o
פִּגְרֵיכֶם|your corpses|Num.14.29|n
אֶפֶס|nevertheless|Num.13.28|n
עַז|strong|Num.13.28|o
לָבַז|plunder|Num.14.3|n
וְהַיָּמִים|and the days|Num.13.20|n
וּנְתָנָהּ|and he will give it|Num.14.8|a
לַאֲבֹתָם|to their ancestors|Num.14.23|n
כִּדְבָרֶךָ|according to your word|Num.14.20|n
עֲלוּ|go up|Num.13.17|a
פֹּקֵד|visiting|Num.14.18|o
וַיִּמְצְאוּ|and they found|Num.15.32|a
הָאֹתוֹת|the signs|Num.14.11|n
וַיִּלֹּנוּ|and they grumbled|Num.14.2|a
וְעָצוּם|and mighty|Num.14.12|o
פְּתִיל|a cord of|Num.15.38|n
לַשָּׁנָה|for the year|Num.14.34|n
בְּעַיִן|in eye|Num.14.14|n
לַעֲלוֹת|to go up|Num.13.31|o
בַּחֶרֶב|by the sword|Num.14.3|n
שְׁלִשִׁית|third of|Num.15.6|o
מַלִּינִים|grumbling|Num.14.27|o
כֹּחַ|the power of|Num.14.17|n
הַנּוֹעָדִים|which has gathered|Num.14.35|o
וְכָלֵב|and Kalev|Num.14.6|p
בַּמַּגֵּפָה|by plague|Num.14.37|n
דִּבַּת|the bad report of|Num.13.32|n
מְקֹשֵׁשׁ|gathering|Num.15.32|o
צִיצִת|tassel|Num.15.38|n
לָאֶחָד|for the one|Num.15.12|o
נָשֵׁינוּ|our wives|Num.14.3|n
בְּעֵינֵיהֶם|in their view|Num.13.33|n
לָעֵדָה|to the congregation|Num.14.27|n
וּבַמִּדְבָּר|and in the wilderness|Num.14.22|n
תִּכָּרֵת|it will be cut off|Num.15.31|a
יְכֹלֶת|was able|Num.14.16|o
פִּרְיָהּ|its fruit|Num.13.27|n
וַאֲרוֹן|and the holy ark of|Num.14.44|n
וַיַּנִּיחוּ|and they left|Num.15.34|a
מֵרֵאשִׁית|some of the first of|Num.15.21|n
בְּכֹחֲךָ|by your strength|Num.14.13|n
תִּנָּגְפוּ|you will be defeated|Num.14.42|a
וַיִּרְגְּמוּ|and they stoned|Num.15.36|a
וְחֶבְרוֹן|and Chevron|Num.13.22|p
בְּצֻרוֹת|fortified|Num.13.28|o
בַּמִּשְׁמָר|in custody|Num.15.34|n
תְּלֻנּוֹת|the grumblings of|Num.14.27|n
בַּדֶּבֶר|with pestilence|Num.14.12|n
שִׁמְעֲךָ|your report|Num.14.15|n
אֶרֶךְ|long of|Num.14.18|o
וַנְּהִי|and we were|Num.13.33|a
לָעֹשֶׂה|for the acts|Num.15.29|o
נִתְּנָה|let us appoint|Num.14.4|o
וַהֲבִיאֹתִיו|and I will bring him|Num.14.24|a
וְהֵבֵיאתִי|and I will bring|Num.14.31|a
כְּאִישׁ|like a person|Num.14.15|n
וַיַּרְאוּם|and they showed them|Num.13.26|a
הָרֹאִים|who saw|Num.14.22|o
יִרְאוּהָ|they will see it|Num.14.23|a
מוֹצִאֵי|brought out|Num.14.37|o
וַיֹּצִיאוּ|and they brought out|Num.15.36|a
בִּשְׁנָיִם|two|Num.13.23|o
בַּאֲכָלְכֶם|when you eat|Num.15.19|o
מַתְנוּ|we had died|Num.14.2|a
מָתְנוּ|we had died|Num.14.2|a
וְהֵמַתָּה|and you will put to death|Num.14.15|a
שָׁמָעְתִּי|I have heard|Num.14.27|a
תִּשְׁלָחוּ|you will send|Num.13.2|a
וַעֲלִיתֶם|and you will go up|Num.13.17|a
שְׁלַחְתָּנוּ|you sent us|Num.13.27|a
וְעָלִינוּ|and we will go up|Num.14.40|a
מֵאַחֲרֵי|from after|Num.14.43|o
וְהִקְרִיבָה|and it will bring near|Num.15.27|a
וַיָּשִׁיבוּ|and they brought back|Num.13.26|a
וְעַבְדִּי|and my servant|Num.14.24|n
שַׁבְתֶּם|you have turned back|Num.14.43|a
וַיִּשָּׂאֻהוּ|and they carried it|Num.13.23|a
נָשָׂאתָה|you have forgiven|Num.14.19|a
בְּמֹעֲדֵיכֶם|at your appointed feasts|Num.15.3|n
לְחַטָּת|to a sin offering|Num.15.24|n
פְּקֻדֵיכֶם|your enrolled|Num.14.29|o
קוֹלָם|their voice|Num.14.1|n
בְּקוֹלִי|to my voice|Num.14.22|n
וְאוֹרִשֶׁנּוּ|and I will dispossess it|Num.14.12|o
יוֹרִשֶׁנָּה|it will take possession of it|Num.14.24|a
אַכֶּנּוּ|I will strike it|Num.14.12|a
מִקִּרְבּוֹ|from its midst|Num.14.13|n
וַיַּכּוּם|and they struck them|Num.14.45|a
חָיוּ|they lived|Num.14.38|a
בַּכְּבָשִׂים|among the lambs|Num.15.11|n
לַחְמֵנוּ|our bread|Num.14.9|n
תִּירָאֻם|you fear them|Num.14.9|a
לַזָּבַח|for the sacrifice|Num.15.5|n
בְּחֶטְאָה|by sin|Num.15.28|n
כָּרְתוּ|they cut down|Num.13.24|a
הִכָּרֵת|certainly|Num.15.31|o
מִצְוָתוֹ|his commandment|Num.15.31|n
מִצְוֹתָי|my commandments|Num.15.40|n
לִנְפֹּל|to fall|Num.14.3|o
וּנְפַלְתֶּם|and you will fall|Num.14.43|a
וְיִמָּלֵא|so may be filled|Num.14.21|o
לַשּׁוֹר|for the bull|Num.15.11|n
וַעֲנָנְךָ|and your cloud|Num.14.14|n
וּבְעַמֻּד|and in a pillar of|Num.14.14|n
וּבְעַמּוּד|and in a pillar of|Num.14.14|n
וַיִּשְׁחָטֵם|and he has slaughtered them|Num.14.16|a
מִסְפַּרְכֶם|your number|Num.14.29|n
כַּמִּסְפָּר|according to the number|Num.15.12|n
כְּמִסְפָּרָם|according to their number|Num.15.12|n`,
`וְהָיָה|and it will be|Num.16.7|a
גַּם|also|Num.16.10|o
הִנֵּה|here|Num.18.6|o
הָאָדָם|humankind|Num.18.15|n
נִיחֹחַ|soothing|Num.18.17|n
בְּיַד|by the hand of|Num.17.5|n
לְדֹרֹתֵיכֶם|to your generations|Num.18.23|n
בְּשֶׁקֶל|by the shekel of|Num.18.16|n
חֹדֶשׁ|a month|Num.18.16|n
מִשְׁמֶרֶת|the duty of|Num.18.4|n
קָדָשִׁים|holy things|Num.18.9|n
קֹרַח|Korach|Num.16.1|p
מִשְׁכַּן|the Mishkan of|Num.16.9|n
וַיִּחַר|and it burned|Num.16.15|a
אֹתְךָ|you|Num.16.10|o
וַאֲכַלְתֶּם|and you will eat|Num.18.31|a
תִּפְדֶּה|you will redeem|Num.18.15|a
לְאוֹת|a sign|Num.17.3|n
הַנְּחֹשֶׁת|bronze|Num.17.4|n
פֶּטֶר|the firstborn of|Num.18.15|n
חֲמוֹר|a donkey|Num.16.15|n
לְמֹשֶׁה|to Moshe|Num.16.15|p
מַטֶּה|a rod|Num.17.17|n
לְמִשְׁמֶרֶת|for keeping|Num.17.25|n
וַתֹּאכַל|and it consumed|Num.16.35|a
יָמֻתוּ|they will die|Num.17.25|a
חֵרֶם|devoted thing|Num.18.14|n
שְׁלָחַנִי|he has sent me|Num.16.28|a
וּמָאתַיִם|and two hundred|Num.16.17|o
יִקְרַב|he will draw near|Num.18.4|a
לִקְרֹא|to summon|Num.16.12|o
בְּזֹאת|by this|Num.16.28|o
זָר|strange|Num.17.5|o
פִּיהָ|its mouth|Num.16.30|n
קְהַל|the assembly of|Num.16.3|n
נְתֻנִים|assigned|Num.18.6|o
שְׁאֹלָה|to the grave|Num.16.30|n
וְקַח|and take|Num.17.17|a
עֵז|a goat|Num.18.17|n
עֲוֹנָם|their iniquity|Num.18.23|n
לַמִּזְבֵּחַ|for the altar|Num.17.3|n
יִשְׂאוּ|they will bear|Num.18.23|a
וְאֵשׁ|and fire|Num.16.35|n
וַיֵּרְדוּ|and they went down|Num.16.33|a
מִסָּבִיב|from round about|Num.16.24|n
כֻּלָּנוּ|all of us|Num.17.27|n
מִבֵּין|from between|Num.17.2|o
נְתַתִּים|I give them|Num.18.8|a
בְּבֵיתְךָ|among your household|Num.18.11|n
הַמַּטֹּת|the rods|Num.17.22|n
יָרִימוּ|they will offer up|Num.18.19|a
יִנְחֲלוּ|they will inherit|Num.18.23|a
מַחְתּוֹת|the censers of|Num.17.3|n
כְּהֻנַּתְכֶם|your priesthood|Num.18.1|n
מֵעָלַי|from on me|Num.17.20|o
יִתְּנוּ|they will give|Num.18.12|a
וְתֶן|and put|Num.17.11|a
וּקְחוּ|and take|Num.16.17|a
וְכַפֵּר|and make atonement|Num.17.11|a
לְנַחֲלָה|for an inheritance|Num.18.21|n
הַמַּעֲשֵׂר|the tithe|Num.18.26|n
כֻּלָּם|all of them|Num.16.3|n
אָמְרוּ|they said|Num.16.34|a
וַתְּכַס|and it covered|Num.16.33|a
יָצְאָה|it came forth|Num.16.35|a
וַיֹּצֵא|and it had put forth|Num.17.23|a
וְלִבְנֹתֶיךָ|and to your daughters|Num.18.11|n
עֲדָתוֹ|his company|Num.16.5|n
עֲדָתְךָ|your company|Num.16.11|n
לְנָשִׂיא|for a leader|Num.17.21|n
בַּהֲרִימְכֶם|when you offer up|Num.18.30|o
תִּכְתֹּב|you will write|Num.17.17|a
הַקָּדוֹשׁ|the holy|Num.16.5|o
וְנֶחְשַׁב|and it will be reckoned|Num.18.27|a
הִבְדִּיל|he has set apart|Num.16.9|a
וּבִקַּשְׁתֶּם|but you seek|Num.16.10|a
גָּוַעְנוּ|we will die|Num.17.27|a
מַתָּנָה|a gift|Num.18.6|n
צִפּוּי|overlay|Num.17.3|n
כְּרָגַע|like a moment|Num.16.21|n
חֵלֶף|in return for|Num.18.21|n
הֱיוּ|be|Num.16.16|a
בָּתֵּיהֶם|their households|Num.16.32|n
אָהֳלֵיהֶם|their tents|Num.16.27|n
יִקְרְבוּ|they will draw near|Num.18.22|a
מֵעֲדַת|from the congregation of|Num.16.9|n
וְנַחֲלָתְךָ|and your inheritance|Num.18.20|n
הַטְּמֵאָה|impure|Num.18.15|o
לְהַקְטִיר|to make smoke|Num.17.5|o
תֵּפֶן|you turn|Num.16.15|a
נָסוּ|they fled|Num.16.34|a
תַּלִּינוּ|you will cause to grumble|Num.16.11|a
מַלִּינִם|grumbling|Num.17.20|o
וַיִּקָּהֲלוּ|and they assembled|Num.16.3|a
וְדָגָן|and grain|Num.18.12|n
תִּירוֹשׁ|new wine|Num.18.12|n
הַשְּׂרֵפָה|the burning|Num.17.2|n
מְהֵרָה|quickly|Num.17.11|o
וּתְנוּ|and put|Num.16.7|a
וַתִּתֶּן|and you have given|Num.16.14|a
הֲבִיאֹתָנוּ|you have brought us|Num.16.14|a
יֹאכֲלֶנּוּ|he will eat it|Num.18.13|a
וּלְמִבֵּית|and to from inside|Num.18.7|n
וּבֵיתְכֶם|and your household|Num.18.31|n
וְהוֹלֵךְ|and take|Num.17.11|a
וּנְשֵׁיהֶם|and their wives|Num.16.27|n
לַהֲמִיתֵנוּ|to kill us|Num.16.13|o
יְמֻתוּן|they will die|Num.16.29|a
הֲמִתֶּם|you have killed|Num.17.6|a
מִקֹּדֶשׁ|from the holy thing of|Num.18.9|n
אָהֳלֵי|the tents of|Num.16.26|n
בְּנַפְשֹׁתָם|by their lives|Num.17.3|n
הֵעָלוּ|take yourselves up|Num.16.24|a
וַיֵּעָלוּ|and they took themselves up|Num.16.27|a
שְׁלָחָנִי|he has sent me|Num.16.29|a
מַקְרִיבֵי|were bringing near|Num.16.35|o
הִקְרִיבֻם|they brought them near|Num.17.3|a
יִקְרָבוּ|they will draw near|Num.18.3|a
יָשִׁיבוּ|they will give back|Num.18.9|a
וְיֹדַע|and he will make known|Num.16.5|a
תִּתְנַשְּׂאוּ|do you exalt yourselves|Num.16.3|a
וְשִׂימוּ|and set|Num.16.7|a
מַטּוֹתָם|their rods|Num.17.21|n
וּבְשָׂרָם|and their meat|Num.18.18|n
תַּחְתֵּיהֶם|under them|Num.16.31|n
יִפָּקֵד|it will be visited|Num.16.29|a
תּוֹך|the middle of|Num.17.12|n
וָהֵם|and they|Num.16.16|o
וַאֲנָשִׁים|and men|Num.16.2|n
עֹבְדִים|serving|Num.18.21|o
וְעָבַד|and he will serve|Num.18.23|a
עֵדָה|congregation|Num.16.2|n
וְכַעֲדָתוֹ|and like his company|Num.17.5|n
לְקֹלָם|to their voice|Num.16.34|n
וְלַעֲמֹד|and to stand|Num.16.9|o
עֲבֹדַתְכֶם|your service|Num.18.31|n
קָדֵשׁוּ|they are holy|Num.17.2|a
וַיִּקְדָּשׁוּ|and they became holy|Num.17.3|a
נְשִׂיאֵהֶם|their leaders|Num.17.17|n
נְשִׂיאֵיהֶם|their leaders|Num.17.21|n
הַמַּעֲשִׂים|the works|Num.16.28|n
חֶלְבָּם|their fat|Num.18.17|n
וְיָרֵם|so may he take up|Num.17.2|a
כִּסָּהוּ|it covered it|Num.17.7|a
וַהֲרֵמֹתֶם|and you will offer up|Num.18.26|a
וַאַכַלֶּה|so I may consume|Num.16.21|o
וּתְכַל|and may you put an end to|Num.17.25|a`,
`עָלָיו|on him|Num.19.13|o
אַתָּה|you|Num.20.8|o
כֹּה|thus|Num.20.14|o
וְנָתַן|and he will put|Num.19.17|a
וְלָקַח|and he will take|Num.19.4|a
וְרָאָה|and he will see|Num.21.8|a
וַיָּמָת|and he died|Num.20.28|a
יִטְמָא|he will be impure|Num.19.14|a
הַשְּׁלִישִׁי|third|Num.19.12|o
מִמִּצְרַיִם|from Egypt|Num.20.5|p
וְאֵין|and there not|Num.21.5|n
הַקָּהָל|the assembly|Num.19.20|n
וְנִכְרְתָה|and it will be cut off|Num.19.13|a
וְאַחַר|and after|Num.19.7|o
בְּאֶצְבָּעוֹ|with his finger|Num.19.4|n
יָבוֹא|he will come|Num.19.7|a
הַטָּמֵא|the impure|Num.19.19|o
בְּדֶרֶךְ|on the way of|Num.21.22|n
וַיַּךְ|and he struck|Num.20.11|a
וְכִבֶּס|and he will wash|Num.19.7|a
עַמּוֹן|Ammon|Num.21.24|p
וָחָי|and he will live|Num.21.8|a
יִגַּע|he will touch|Num.19.16|a
לִקְרָאתוֹ|to meet him|Num.20.20|o
הַנָּחָשׁ|the snake|Num.21.7|n
עַמָּיו|his people|Num.20.24|n
וְטָבַל|and he will dip|Num.19.18|a
בְּיָדִי|in my hand|Num.21.2|n
יִתְחַטָּא|he will purify himself|Num.19.12|a
מִדָּמָהּ|some of its blood|Num.19.4|n
וְאֶתְּנָה|so let me give|Num.21.16|o
נֵלֵךְ|we will go|Num.20.17|a
בְּעַד|for|Num.21.7|o
לָכֵן|therefore|Num.20.12|o
הַנֶּגֶב|the Negev|Num.21.1|p
נַעֲבֹר|we will pass through|Num.20.17|a
יֵאָסֵף|he will be gathered|Num.20.24|a
נִשְׁתֶּה|we will drink|Num.20.17|a
הַפָּרָה|the heifer|Num.19.5|n
הַסֶּלַע|the rock|Num.20.8|n
אֶעְבְּרָה|let me pass|Num.21.22|o
אַיִן|there not|Num.20.5|n
נִדָּה|impurity|Num.19.9|n
שָׂרִיד|a survivor|Num.21.35|n
וַתָּמָת|and she died|Num.20.1|a
צִוָּהוּ|he had commanded him|Num.20.9|a
וְשִׂים|and put|Num.21.8|a
הַמֶּלֶךְ|the king|Num.20.17|n
וְשָׂרַף|and he will burn|Num.19.5|a
בְּסֵפֶר|in the book of|Num.21.14|n
עֲבֹר|to pass|Num.20.21|o
וַיִּלָּחֶם|and he engaged in battle|Num.21.1|a
בָּאֹהֶל|in the tent|Num.19.14|n
בְּנֹתֶיהָ|its daughters|Num.21.25|n
נָסָעוּ|they set out|Num.21.12|a
יִטְהָר|he will be pure|Num.19.12|a
פַּעֲמָיִם|two times|Num.20.11|n
וַתִּקָּבֵר|and she was buried|Num.20.1|a
וּשְׁנִי|and the scarlet of|Num.19.6|n
הִשְׁאִיר|he had left|Num.21.35|a
סִיחוֹן|Sichon|Num.21.27|p
לְסִיחֹן|to Sichon|Num.21.34|p
וַיָּרֶב|and it quarreled|Num.20.3|a
אֶרֶז|cedar|Num.19.6|n
תָּבִיאוּ|you will bring|Num.20.12|a
מַלְאָךְ|an angel|Num.20.16|n
לְמֵי|to the water of|Num.19.9|n
הֶעֱלִיתֻנוּ|have you brought us up|Num.20.5|a
וַנֵּשֶׁב|and we dwelt|Num.20.15|a
בְּשָׂדֶה|in a field|Num.20.17|n
טִמֵּא|he has made impure|Num.19.13|a
וַיּוֹרֶשׁ|and it dispossessed|Num.21.32|a
בִּגְבֻלוֹ|in its territory|Num.20.21|n
נִטֶּה|we will turn aside|Num.20.17|a
תִּבָּנֶה|let it be rebuilt|Num.21.27|a
הַנְּחָלִים|the wadis|Num.21.14|n
וְהִשְׁקִיתָ|and you will give drink to|Num.20.8|a
וַיָּרֵעוּ|and they did harm|Num.20.15|a
זֹרַק|it was sprinkled|Num.19.13|a
וּבְכֶרֶם|and in a vineyard|Num.20.17|n
הַנִּדָּה|impurity|Num.19.21|n
נְחַשׁ|a snake of|Num.21.9|n
שְׂרֵפַת|the burning of|Num.19.6|n
עֹל|a yoke|Num.19.2|n
אֵפֶר|the ash of|Num.19.9|n
שָׂרָף|a saraph|Num.21.8|n
יֵאָמַר|it is said|Num.21.14|a
וְהוֹצֵאתָ|and you will bring out|Num.20.8|a
וּבְנֹתָיו|and his daughters|Num.21.29|n
וְהַעַל|and bring up|Num.20.25|a
וּמִמִּדְבָּר|and from wilderness|Num.21.18|n
קֹלֵנוּ|our voice|Num.20.16|n
שָׂרִים|leaders|Num.21.18|n
גְּבֻלֶךָ|your territory|Num.21.22|n
לְיַרְדֵּן|of Yarden|Num.22.1|p
וַיָּרֶם|and he raised|Num.20.11|a
לִקְרָאתֶךָ|to meet you|Num.20.18|o
בְּנַחַל|in the wadi of|Num.21.12|n
הַשָּׁמֶשׁ|the sun|Num.21.11|n
וַנִּצְעַק|and we cried out|Num.20.16|a
אֵזוֹב|hyssop|Num.19.18|n
וְגֶפֶן|and vine|Num.20.5|n
וּתְאֵנָה|and fig tree|Num.20.5|n
אוֹי|woe|Num.21.29|o
מֵעָלֵינוּ|from on us|Num.21.7|o
נְתֹן|to permit|Num.20.21|o
הֲבֵאתֶם|have you brought|Num.20.4|a
בְּעַם|with a people|Num.20.20|n
וְדִבַּרְתֶּם|and you will speak|Num.20.8|a
וְלַאֲבֹתֵינוּ|and to our ancestors|Num.20.15|n
מִיָּדוֹ|from his hand|Num.21.26|n
נוֹצִיא|will we bring out|Num.20.10|a
וַיֹּצִאֵנוּ|and he brought us out|Num.20.16|a
אָכְלָה|it consumed|Num.21.28|a
וָבָךְ|and against you|Num.21.7|o
לְעֵינָיו|to his eyes|Num.19.5|n
מֵימָיו|its water|Num.20.8|n
הַנְּפָשׁוֹת|the people|Num.19.18|n
וְנַפְשֵׁנוּ|and our self|Num.21.5|n
עֲלִי|spring up|Num.21.17|a
וַיְשִׂמֵהוּ|and he put it|Num.21.9|a
בְּשָׂרָהּ|its flesh|Num.19.5|n
נַעְבְּרָה|let us pass|Num.20.17|o
אֶעֱבֹרָה|let me pass through|Num.20.19|o
מְצָאָתְנוּ|it has come upon us|Num.20.14|a
תִּטְמָא|it will be impure|Num.19.22|a
לַעֲדַת|for the congregation of|Num.19.9|n
בְּמֶלֶךְ|against the king of|Num.21.26|n
כֶּלִי|a vessel|Num.19.17|n
וַיַּכֵּהוּ|and it struck him|Num.21.24|a
עֹרָהּ|its skin|Num.19.5|n
וַיִּקָּדֵשׁ|and he showed himself holy|Num.20.13|a
לַטָּמֵא|for the impure|Num.19.17|o
בְּרַגְלַי|on my feet|Num.20.19|n
הַנֹּגַעַת|who touches|Num.19.22|o
מִגְּבוּל|from the border of|Num.21.13|n
וּמִקְנַי|and my livestock|Num.20.19|n
וְאָסַף|and he will gather|Num.19.9|a
הָאֹסֵף|the gathers|Num.19.10|o
וַתֵּשְׁתְּ|and it drank|Num.20.11|a
אֱסֹף|gather|Num.21.16|a
עֱנוּ|sing|Num.21.17|a`,
`אֵלָיו|to him|Num.22.7|o
אַתֶּם|you|Num.22.19|o
בָּלָק|Balak|Num.22.2|p
לָמָּה|why?|Num.22.37|o
עַתָּה|now|Num.22.4|o
וַיִּשְׁלַח|and he sent|Num.22.5|a
עִיר|the city of|Num.22.36|n
מָה|what?|Num.22.32|o
מַלְאַךְ|the angel of|Num.22.22|n
גְּבוּל|the border of|Num.22.36|n
אֶעֱשֶׂה|I will do|Num.22.17|a
בְּיָדוֹ|in his hand|Num.22.23|n
עֹשֶׂה|doing|Num.24.18|o
פָּרִים|young bulls|Num.23.1|n
עֵינָיו|his eyes|Num.24.2|n
לְכָה|come|Num.22.6|a
מֶה|what?|Num.22.28|o
הָאָתוֹן|the donkey|Num.22.23|n
בִּקְצֵה|at the end of|Num.22.36|n
יָמִין|right|Num.22.26|n
מְשָׁלוֹ|his oracle|Num.23.7|n
וְזָהָב|and gold|Num.22.18|n
נְאֻם|the utterance of|Num.24.3|n
בְּיָדָם|in their hand|Num.22.7|n
אֲדַבֵּר|I will speak|Num.22.20|a
מַלְאָכִים|messengers|Num.22.5|n
הַנָּהָר|the river|Num.22.5|n
יָשִׂים|he will put|Num.22.38|a
פָּר|a young bull|Num.23.2|n
עָצוּם|mighty|Num.22.6|o
וַיְדַבְּרוּ|and they spoke|Num.22.7|a
שְׁבוּ|remain|Num.22.19|a
וּלְכָה|and come|Num.22.17|a
מִזְבְּחֹת|altars|Num.23.1|n
לַעֲבֹר|to transgress|Num.22.18|o
נֹפֵל|falls down|Num.24.4|o
יֶרֶק|the greenery of|Num.22.4|n
לְעַמְּךָ|to your people|Num.24.14|n
אֶרְאֶנּוּ|I see him|Num.23.9|a
עֲדֵי|to|Num.24.20|o
עֵינָיִם|eyes|Num.24.4|n
מִיַּעֲקֹב|from Yaakov|Num.24.17|p
וָאַעַל|and I have offered up|Num.23.4|a
מֵרֹאשׁ|from the top of|Num.23.9|n
בֵּרַכְתָּ|you have blessed|Num.23.11|a
אֵילִים|rams|Num.23.1|n
לְבִלְעָם|to Bilam|Num.22.28|p
אֹיְבַי|my enemies|Num.23.11|o
וַתֵּט|and it turned aside|Num.22.23|a
הֶן|there|Num.23.9|o
אָרָה|curse|Num.22.6|a
בְּנֵה|build|Num.23.1|a
לִקְרָאתִי|to meet me|Num.22.34|o
וְחַרְבּוֹ|and his sword|Num.22.23|n
וּגְלוּי|and is uncovered of|Num.24.4|o
אֲכַבֶּדְךָ|I will honor you|Num.22.17|a
אֲתֹנְךָ|your donkey|Num.22.30|n
הִתְיַצֵּב|take your stand|Num.23.3|a
וַיִּקָּר|and he met|Num.23.4|a
קָבָה|curse|Num.22.11|a
לָקֹב|to curse|Num.23.11|o
וּנְאֻם|and the utterance of|Num.24.3|n
וְאֶפֶס|and only|Num.22.35|n
הַגֶּבֶר|the man|Num.24.3|n
דָּרַךְ|it will march forth|Num.24.17|a
יֶחֱזֶה|he sees|Num.24.4|a
אֵיתָן|enduring|Num.24.21|o
פָּעַל|has he done|Num.23.23|a
מַחֲזֵה|the vision of|Num.24.4|n
לְשָׂטָן|to an adversary|Num.22.22|n
אֲשׁוּרֶנּוּ|I observe him|Num.23.9|a
כְּתוֹעֲפֹת|like the horns of|Num.23.22|n
שְׁתֻם|the opened of|Num.24.3|n
יְרֵשָׁה|a possession|Num.24.18|n
אֹתְכָה|you|Num.22.33|o
וְאוֹתָהּ|and it|Num.22.33|o
וְכֻלּוֹ|and all of it|Num.23.13|n
לְתִתִּי|to permit me|Num.22.13|o
מִפָּנַי|from before me|Num.22.33|n
לְעַמִּי|to my people|Num.24.14|n
וַתִּרְאַנִי|and it saw me|Num.22.33|a
יַרְאֵנִי|he will show me|Num.23.3|a
תִּרְאֶנּוּ|you will see it|Num.23.13|a
לְקַחְתִּיךָ|I took you|Num.23.11|a
וַיִּקָּחֵהוּ|and he took him|Num.23.14|a
לָקָחְתִּי|I have received|Num.23.20|a
אֶקָּחֲךָ|let me take you|Num.23.27|a
יָצָאתִי|I came out|Num.22.32|a
מוֹצִיאָם|bringing them out|Num.23.22|o
מוֹצִיאוֹ|bringing it out|Num.24.8|o
הֲלֹךְ|to come|Num.22.14|o
מֵהֲלֹךְ|from coming|Num.22.16|o
עָדַי|to me|Num.23.18|o
תָּמֹת|let it die|Num.23.10|a
וּדְבַר|and the word of|Num.23.3|n
אֹהָלֶיךָ|your tents|Num.24.5|n
וְהִנּוֹ|and he there|Num.23.17|o
שְׁלֹחַ|to send|Num.22.15|o
שָׁלַחְתָּ|you sent|Num.24.12|a
הַמִּזְבְּחֹת|the altars|Num.23.4|n
קְרָאתִיךָ|I summoned you|Num.24.10|a
וַהֲשִׁבֹתִי|and I will bring back|Num.22.8|a
אֲשִׁיבֶנָּה|I will turn it back|Num.23.20|a
מֵעִיר|from a city|Num.24.19|n
יִתְנַשָּׂא|it lifts itself up|Num.23.24|a
וְתִנַּשֵּׂא|so it may be exalted|Num.24.7|o
מִשֻּׂמוֹ|from when ordains it|Num.24.23|o
יְקִימֶנָּה|will he fulfill? it|Num.23.19|a
תְּבָרֵךְ|you bless|Num.22.6|a
מְבֹרָךְ|blessed|Num.22.6|o
וּבֵרֵךְ|and he has blessed|Num.23.20|a
תְּבָרֲכֶנּוּ|you will bless it|Num.23.25|a
מְקוֹמֶךָ|your place|Num.24.11|n
עֲבוֹר|to pass on|Num.22.26|o
הַדָּרֶךְ|the road|Num.22.23|n
מִשְׁכְּנֹתֶיךָ|your dwelling places|Num.24.5|n
מַלְכּוֹ|its king|Num.24.7|n
נַכֶּה|to strike|Num.22.6|a
לְהַכֹּתָהּ|to strike it|Num.22.25|o
הִכִּיתַנִי|you have struck me|Num.22.28|a
מֵעוֹדְךָ|from your duration|Num.22.30|o
הֶחֱיֵיתִי|I preserved alive|Num.22.33|a
סְבִיבֹתֵינוּ|around us|Num.22.4|n
יִשְׁכַּב|it will lie down|Num.23.24|a
שָׁכַב|it lay down|Num.24.9|a
וַיּוֹסֶף|and he increased|Num.22.26|a
וְלַשָּׂרִים|and to the leaders|Num.22.40|n
וּבִלְעָם|and Bilam|Num.23.2|p
וְהִגַּדְתִּי|and I will tell|Num.23.3|a
לְהַטֹּתָהּ|to turn it|Num.22.23|o
לִנְטוֹת|to turn aside|Num.22.26|o
נָטְתָה|it had turned aside|Num.22.33|a
נִטָּיוּ|they are stretched out|Num.24.6|a
לְמוֹאָב|of Moav|Num.22.4|p
וְיָרֹם|and he may be high|Num.24.7|a
וּמִסְפָּר|and a number|Num.23.10|n`,
`אַהֲרֹן|Aharon|Num.25.11|p
וַיְדַבֵּר|and he spoke|Num.25.10|a
לִבְנֵי|of the descendants of|Num.26.45|n
הָעֵדָה|the congregation|Num.26.9|n
לָנוּ|to us|Num.27.4|o
זָכָר|male|Num.26.62|o
כְּבָשִׂים|lambs|Num.28.3|n
וָמַעְלָה|and up -wards|Num.26.2|o
וּבַיּוֹם|and on the day|Num.28.25|n
צָבָא|warfare|Num.26.2|n
תְּמִימִם|unblemished|Num.28.3|o
מְלֶאכֶת|the work of|Num.28.18|n
מַצּוֹת|unleavened bread|Num.28.17|n
יָמוּת|he will die|Num.27.8|a
הַתָּמִיד|continuity|Num.28.10|n
תִּתֵּן|you will give|Num.27.7|a
בְּמִדְבַּר|in the wilderness of|Num.26.64|n
עֲבֹדָה|servitude|Num.28.18|n
יֵצֵא|he will go out|Num.27.17|a
אֱמֹר|say|Num.25.12|a
נַפְתָּלִי|Naftali|Num.26.48|p
וּפְקֻדֵיהֶם|and their enrolled|Num.26.34|o
וּמִנְחָתָם|and their flour offering|Num.28.20|n
וְשִׁשִּׁים|and sixty|Num.26.25|o
וּשְׂעִיר|and a male goat of|Num.28.15|n
כַּמִּשְׁפָּט|according to the ordinance|Num.29.18|n
שְׁנָיִם|two|Num.29.13|o
לַכֶּבֶשׂ|for the lamb|Num.28.7|n
נַפְשֹׁתֵיכֶם|your selves|Num.29.7|n
הַשְּׁמִינִי|eighth|Num.29.35|o
לַפָּר|for the young bull|Num.28.12|n
עִשָּׂרוֹן|a tenth|Num.28.13|n
לְאָבִיו|to his father|Num.27.11|n
לִפְקֻדֵיהֶם|to their enrolled|Num.26.18|o
לָאַיִל|for the ram|Num.28.12|n
פֶּסַח|a Pesach|Num.28.16|o
בְּנֹתָיו|his daughters|Num.27.1|n
וּמִנְחָתָהּ|and its flour offering|Num.29.6|n
וְלַכְּבָשִׂים|and for the lambs|Num.29.18|n
בְּמִסְפָּרָם|by their number|Num.29.18|n
לַיּוֹם|for the day|Num.28.3|n
וּבְיוֹם|and on the day of|Num.28.9|n
יַרְדֵּן|Yarden|Num.26.3|p
לָאֵילִם|for the rams|Num.29.18|n
לַפָּרִים|for the young bulls|Num.29.18|n
נַחֲלַת|the inheritance of|Num.27.7|n
הָעַרְבָּיִם|the evenings|Num.28.4|n
מַטּוֹת|the tribes of|Num.26.55|n
לְשִׁבְעַת|for seven|Num.28.21|o
הַכְּבָשִׂים|the lambs|Num.28.21|n
וְנִסְכּוֹ|and its drink offering|Num.28.7|n
גִּלְעָד|Gilad|Num.26.29|p
הַשִּׁשִּׁי|sixth|Num.29.29|o
לְעֵינֵיהֶם|to their eyes|Num.27.14|n
מִנְחָתָהּ|its flour offering|Num.29.16|n
לְאֶחָיו|to his brothers|Num.27.9|n
מִנְחָתָם|their flour offering|Num.29.24|n
נְשִׂיא|the leader of|Num.25.18|n
בְּגוֹרָל|by lot|Num.26.55|n
תְּנָה|give|Num.27.4|a
אֲבִיהֶן|their father|Num.27.7|n
הוֹלִיד|he fathered|Num.26.29|a
אֲחֹתָם|their sister|Num.25.18|n
הַגּוֹרָל|the lot|Num.26.56|n
כָּתִית|pressed|Num.28.5|o
עַשְׁתֵּי|one|Num.29.20|o
בַּעֲדַת|in the company of|Num.26.9|n
וּבָנִים|and sons|Num.27.3|n
וַיִּוָּלֵד|and it was born|Num.26.60|a
מִשְׁפַּחְתּוֹ|his clan|Num.27.4|n
לְמִשְׁפְּחֹת|of the clans of|Num.27.1|n
שְׂאוּ|lift up|Num.26.2|a
בְּמוֹעֲדוֹ|at its appointed time|Num.28.2|n
הָתְפָּקְדוּ|they were enrolled|Num.26.62|a
וּבַחֹדֶשׁ|and in the month|Num.28.16|n
וַתִּפְתַּח|and it opened|Num.26.10|a
תִּשְׁעָה|nine|Num.29.26|o
בְּמִדְיָן|in Midyan|Num.25.15|p
רְבִיעִת|fourth of|Num.28.5|o
עֲצֶרֶת|an assembly|Num.29.35|n
עַמֶּיךָ|your people|Num.27.13|n
כָּאֵלֶּה|like these|Num.28.24|o
חַטַּאת|the sin offering of|Num.29.11|n
הָאֵילִם|the rams|Num.29.14|n
וַיְכַפֵּר|and he made atonement|Num.25.13|a
אֲחֻזָּה|a possession|Num.27.4|n
הָאוּרִים|the Urim|Num.27.21|o
לְבִתּוֹ|to his daughter|Num.27.8|n
וְעֹלַת|and the burnt offering of|Num.29.6|n
פָּקְדוּ|they enrolled|Num.26.63|a
פִּיו|his mouth|Num.27.21|n
הַמֻּכָּה|who was struck down|Num.25.15|o
כְּמִשְׁפָּטָם|according to their ordinance|Num.29.6|n
יִגָּרַע|will it be withdrawn|Num.27.4|a
תֵּחָלֵק|it will be divided|Num.26.53|a
וּבֵן|and a son|Num.27.8|n
וּבְרָאשֵׁי|and at the beginnings of|Num.28.11|n
חָדְשֵׁיכֶם|your months|Num.28.11|n
וַיַּעֲמִדֵהוּ|and he made stand him|Num.27.22|a
לְהַקְדִּישֵׁנִי|to treat as holy me|Num.27.14|o
הַנְּשִׂיאִם|the leaders|Num.27.2|n
לָרַב|for the many|Num.26.54|o
הָרוּחֹת|the spirits|Num.27.16|n
לְלֵוִי|to Levi|Num.26.59|p
וְלַמְעַט|and for the few|Num.26.54|n
יִנְחָלוּ|they will inherit|Num.26.55|a
וְנִדְבֹתֵיכֶם|and your freewill offerings|Num.29.39|n
הַבִּכּוּרִים|the first-fruits|Num.28.26|n
מְרִיתֶם|you rebelled against|Num.27.14|a
וַתִּבְלַע|and it swallowed|Num.26.10|a
אֲבִיהוּא|Avihu|Num.26.60|p
שֵׁכָר|strong drink|Num.28.7|n
וְנַעֲמָן|and Naaman|Num.26.40|p
וְנֹעָה|and Noach|Num.26.33|p
הָעֲשֻׂיָה|which was instituted|Num.28.6|o
יְבִיאֵם|he will bring them|Num.27.17|a
דֹּבְרֹת|speaking|Num.27.7|o
וְרָאִיתָה|and you will see|Num.27.13|a
יוֹצִיאֵם|he will lead them out|Num.27.17|a
לַאֲחֵי|to the brothers of|Num.27.10|n
וּבְאֵלֶּה|and among these|Num.26.64|o
לִשְׁמוֹת|to the names of|Num.26.55|n
וְצִוִּיתָה|and you will commission|Num.27.19|a
הוֹלִד|he fathered|Num.26.58|a
בְּהַקְרִיבָם|when they brought near|Num.26.61|o
וַתִּקְרַבְנָה|and they drew near|Num.27.1|a
בְּהַקְרִיבְכֶם|when you bring near|Num.28.26|o
בְּמוֹעֲדֵיכֶם|at your appointed feasts|Num.29.39|n
לְעֹלַת|for the burnt offering of|Num.28.23|n
עוֹלַת|the burnt offering of|Num.28.24|n
עוֹלָה|a burnt offering|Num.28.27|n
לְעֹלֹתֵיכֶם|to your burnt offerings|Num.29.39|n
מִפְּקוּדֵי|from enrolled of|Num.26.64|o
וְהַעֲבַרְתֶּם|and you will make pass over|Num.27.8|a
וָאָלֶף|and one thousand|Num.26.51|o
לָאָיִל|for the ram|Num.29.3|n
כַּצֹּאן|like sheep|Num.27.17|n
וּלְמִנְחֹתֵיכֶם|and to your flour offerings|Num.29.39|n
הַמֻּכֶּה|who was struck down|Num.25.14|o
הֻכָּה|he was struck down|Num.25.14|a
וְהִכִּיתֶם|and you will strike down|Num.25.17|a
בְּחָדְשׁוֹ|in its month|Num.28.14|n
מִשְׁפָּטָן|their case|Num.27.5|n
בְּמִשְׁפַּט|by the judgment of|Num.27.21|n
לַחְמִי|my food|Num.28.2|n
קָרְבָּנִי|my offering|Num.28.2|n
לְאִשַּׁי|for my fire offerings|Num.28.2|n
הָאִשֶּׁה|the fire offering|Num.28.3|n
וּלְשַׁלְמֵיכֶם|and to your peace offerings|Num.29.39|n
וְנֶאֱסַפְתָּ|and you will be gathered|Num.27.13|a
נֶאֱסַף|he was gathered|Num.27.13|a
בְּשַׁבַּתּוֹ|on its Shabbat|Num.28.10|n`,
`הָאָרֶץ|the land|Num.32.4|n
צִוָּה|he had commanded|Num.31.7|a
וְעַתָּה|and therefore|Num.31.17|o
בִּלְעָם|Bilam|Num.31.8|p
אַךְ|only|Num.31.22|o
וּמִן|and from|Num.31.28|o
דְּבַר|the matter of|Num.31.16|n
לָתֵת|to give|Num.31.3|o
וַחֲמִשִּׁים|and fifty|Num.31.52|o
וּשְׁלֹשִׁים|and thirty|Num.31.35|o
חָמֵשׁ|five|Num.31.37|o
לְכַפֵּר|to make atonement|Num.31.50|o
כְּלִי|the article of|Num.31.20|n
הַגִּלְעָד|Gilad|Num.32.26|p
סִיחֹן|Sichon|Num.32.33|p
נַחַל|the wadi of|Num.32.9|n
לַמִּלְחָמָה|for battle|Num.32.20|n
נַפְשָׁהּ|her self|Num.30.5|n
בָּאָדָם|among humankind|Num.31.11|n
עוֹג|Og|Num.32.33|p
נִשְׁבַּעְתִּי|I swore|Num.32.11|a
אָסְרָה|she has bound|Num.30.5|a
אָב|a father|Num.30.17|n
מֵאִתָּם|from with them|Num.31.51|o
בִּלְתִּי|except|Num.32.12|n
וְלִבְנֵי|and to the descendants of|Num.32.1|n
הָלַךְ|he went|Num.32.41|a
כָּלֵב|Kalev|Num.32.12|p
אָלֶף|thousand|Num.31.33|o
יַעֲשׂוּ|they will do|Num.32.25|a
בָּאָה|it has come|Num.32.19|a
שָׂא|lift up|Num.31.26|a
וַיִּשָּׁבַע|and he swore an oath|Num.32.10|a
אִסָּר|an obligation|Num.30.3|n
הָרָן|Charan|Num.32.36|p
נַפְשׁוֹ|his self|Num.30.3|n
וַיִּקְרְבוּ|and they drew near|Num.31.48|a
וְלָמָּה|and why?|Num.32.7|o
שָׁמְעוֹ|he heard|Num.30.6|o
הַמֵּאוֹת|the hundreds|Num.31.14|o
נְדָרֶיהָ|her vows|Num.30.5|n
נַעֲשֶׂה|we will do|Num.32.31|a
וְאִשָּׁה|and a woman|Num.30.4|n
וַיִּקְרְאוּ|and they called|Num.32.38|a
אַלְמָנָה|a widow|Num.30.10|n
וְקָמוּ|and they will stand|Num.30.5|a
הָאֲלָפִים|the thousands|Num.31.14|o
הַצָּבָא|the army|Num.31.21|n
הַמַּלְקוֹחַ|the booty|Num.31.11|n
מִפָּנָיו|from before him|Num.32.21|n
יִרְאוּ|they will see|Num.32.11|a
מָצָאנוּ|we have found|Num.32.5|a
בֶּחָרֶב|with the sword|Num.31.8|n
מַעַל|unfaithfulness|Num.31.16|n
אַחֲרָי|after me|Num.32.11|o
אֲבוֹת|the fathers of|Num.31.26|n
וְשָׁמַע|and he will hear|Num.30.5|a
תַּעֲבִירוּ|you will make pass|Num.31.23|a
יַעַבְרוּ|they will pass over|Num.32.27|a
מִלְאוּ|they have filled|Num.32.11|a
הָרְגוּ|they killed|Num.31.8|a
שְׂפָתֶיהָ|her lips|Num.30.7|n
יִסְלַח|he will forgive|Num.30.6|a
הֵנִיא|he forbade|Num.30.6|a
וּמִכְסָם|and their tax|Num.31.38|n
טַפֵּנוּ|our little one|Num.32.17|n
לְטַפְּכֶם|for your little one|Num.32.24|n
חֲלוּצִים|equipped|Num.32.30|o
מֵאִתְּכֶם|from with you|Num.31.3|o
טַפָּם|their little one|Num.31.9|n
הַמַּגֵּפָה|the plague|Num.31.16|n
וַיָּבִאוּ|and they brought|Num.31.12|a
שְׁמֹעַ|hears|Num.30.9|o
בַּצָּבָא|in the army|Num.31.36|n
לְאֶלְעָזָר|to Elazar|Num.31.29|p
נִדְרָהּ|her vow|Num.30.5|n
מִשְׁכַּב|the lying of|Num.31.18|n
חָלוּץ|equipped|Num.32.21|o
חֲלוּץ|equipped of|Num.32.27|o
הָפֵר|actually|Num.30.13|o
יָפֵר|he will break|Num.30.13|a
וְהֶחֱרִישׁ|and he will keep silent|Num.30.5|a
הַשָּׁלָל|the plunder|Num.31.11|n
בָּזְזוּ|they had plundered|Num.31.32|a
וַיִּלְכֹּד|and he captured|Num.32.41|a
מֶכֶס|a tax|Num.31.28|n
בִּנְעֻרֶיהָ|in her youth|Num.30.4|n
וְנִכְבְּשָׁה|and it will be subdued|Num.32.22|a
מִבְטָא|the rash utterance of|Num.30.7|n
נִקְמַת|the vengeance of|Num.31.2|n
נָשׁוּב|we will return|Num.32.18|a
בְּתֹכְכֶם|in midst of you|Num.32.30|n
וּמִקְנֶה|and livestock|Num.32.1|n
מִקְנֵהֶם|their livestock|Num.31.9|n
וַאֲנַחְנוּ|and we|Num.32.17|o
בֶּחָלָל|the slain|Num.31.19|o
שְׁבֻעַת|the oath of|Num.30.14|n
אוֹתָהּ|her|Num.30.9|o
הֲבִיאֹנֻם|we have brought them|Num.32.17|a
וּמִיִּשְׂרָאֵל|and from Yisrael|Num.32.22|p
וְאִישָׁהּ|and her husband|Num.30.14|n
וְהַיֹּצֵא|and the has gone out|Num.32.24|o
בַּנָּשִׁים|among the women|Num.31.18|n
וְאִתָּנוּ|and with us|Num.32.32|o
דְּבָרוֹ|his word|Num.30.3|n
בִּדְבַר|by the word of|Num.31.16|n
בְּשֵׁמֹת|by names|Num.32.38|n
נַפְשֹׁתֵינוּ|our selves|Num.31.50|n
בְּשָׁלְחִי|when I sent|Num.32.8|o
וַנַּקְרֵב|and we have brought near|Num.31.50|a
וְהַמֵּאוֹת|and the hundreds|Num.31.54|o
וְשִׁבְעַת|and seven|Num.31.36|o
תְּשׁוּבֻן|you will turn back|Num.32.15|a
יֹדַעַת|known|Num.31.17|o
וּדְעוּ|and know|Num.32.23|a
וְעָרִים|and cities|Num.32.16|n
לְעָרֶיהָ|to its cities|Num.32.33|n
נָשְׂאוּ|they have lifted up|Num.31.49|a
יָקֻמוּ|they will stand|Num.30.8|a
וְהֵקִים|and he will confirm|Num.30.15|a
הֵקִים|he has confirmed|Num.30.15|a
קַמְתֶּם|you have risen up|Num.32.14|a
וְרָאשֵׁי|and the leaders of|Num.31.26|n
מֵחֲמֵשׁ|from five|Num.31.28|o
וַחֲמֵשֶׁת|and five|Num.31.32|o
נִפְקַד|he is missing|Num.31.49|a
מְקוֹמָם|their place|Num.32.17|n
תַּעֲבִרֵנוּ|you make pass us over|Num.32.5|a
מֵעֲבֹר|from passing over|Num.32.7|o
לָה|it|Num.32.42|o
מִפִּיו|from his mouth|Num.30.3|n
מִפִּיכֶם|from your mouth|Num.32.24|n
מֵאַלְפֵי|from the thousands of|Num.31.5|n
בִּגְדֵיכֶם|your clothes|Num.31.24|n
בְּהֶמְתֵּנוּ|our cattle|Num.32.26|n
הוֹרִישׁוֹ|he has dispossessed|Num.32.21|o
הַחֲיוּ|preserve alive|Num.31.18|a
חֲנוּ|encamp|Num.31.19|a
תִּתְחַטְּאוּ|you will purify yourselves|Num.31.19|a
הִשָּׁבַע|he will swear|Num.30.3|o
מַעֲשֶׂה|work|Num.31.51|n
נֹגֵעַ|has touched|Num.31.19|o
וּטְהַרְתֶּם|and you will be pure|Num.31.24|a
לְמִקְנֵנוּ|for our livestock|Num.32.16|n
וַהֲרֵמֹתָ|and you will raise|Num.31.28|a
הֵרִימוּ|they raised|Num.31.52|a`,
`אֵלֶּה|these|Num.33.1|o
יוֹם|day|Num.33.3|n
בְּתוֹךְ|in among|Num.35.34|n
וְאֵלֶּה|and these|Num.33.2|o
וַיְצַו|and he commanded|Num.34.13|a
אֱדוֹם|Edom|Num.33.37|p
לְצִבְאֹתָם|to their military groups|Num.33.1|n
בָּאַמָּה|by the cubit|Num.35.5|n
וַתְּהִי|and it was|Num.36.12|a
נַחֲלָה|an inheritance|Num.36.7|n
לָעָם|to the people|Num.33.14|n
אָבִיהָ|her father|Num.36.8|n
עֹבְרִים|about to pass over|Num.33.51|o
עָרֵי|the cities of|Num.35.6|n
סִינָי|Sinai|Num.33.15|p
לְפִי|to the mouth of|Num.35.30|n
וְיָצָא|and it will go out|Num.34.4|a
יֹשֵׁב|dwelling|Num.33.40|o
אֶבֶן|stone|Num.35.23|n
שְׁתֵּים|two|Num.33.9|o
פְּאַת|the side of|Num.34.3|n
אֲבֹתֵיכֶם|your fathers|Num.33.54|n
צָפוֹן|north|Num.34.7|n
שְׁלֹשׁ|three|Num.35.14|o
הַמַּטֶּה|the tribe|Num.34.13|n
וּלְמַטֵּה|and of the tribe of|Num.34.20|n
רֹצֵחַ|a killer|Num.35.11|o
תִּקְחוּ|you will take|Num.34.18|a
יוּמַת|he will be put to death|Num.35.16|a
וִישַׁבְתֶּם|and you will dwell|Num.33.53|a
מִקֶּדֶם|from east|Num.34.11|n
אֲבֹתֵינוּ|our ancestors|Num.36.3|n
שִׁבְטֵי|the tribes of|Num.36.3|n
בְּלֹא|with not|Num.35.22|o
לְנָשִׁים|to wives|Num.36.3|n
הִכָּהוּ|he struck him down|Num.35.16|a
הַגְּבוּל|the border|Num.34.4|n
מִקְלָטוֹ|his refuge|Num.35.25|n
וּמָצָא|and he will find|Num.35.27|a
שֹׁכֵן|dwelling|Num.35.34|o
לָקְחוּ|they have taken|Num.34.14|a
וְעָבַר|and it will pass on|Num.34.4|a
וְיָרַד|and it will go down|Num.34.11|a
נַחֲלָתָן|their inheritance|Num.36.3|n
תּוֹצְאֹתָיו|its extremities|Num.34.4|n
הַמַּטּוֹת|the tribes|Num.34.13|n
כֹּפֶר|a ransom|Num.35.31|n
הַמִּצְוֹת|the commandments|Num.36.13|n
אֲחֻזָּתָם|their possession|Num.35.2|n
יָנוּס|he will flee|Num.35.26|a
מִמַּטֶּה|from tribe|Num.36.7|n
בִּכְלִי|with an instrument of|Num.35.16|n
מַכֵּה|strikes down|Num.35.15|o
הַגְּבֻל|the border|Num.34.8|n
מִנֶּגֶב|from south|Num.34.4|n
מִקְלָט|refuge|Num.35.11|n
נַחֲלָתֵנוּ|our inheritance|Num.36.3|n
לַיַּרְדֵּן|of the Yarden|Num.35.14|p
מְבַקֵּשׁ|seeking|Num.35.23|o
בְּעֵינֵיכֶם|in your view|Num.33.55|n
בְּתוֹכָהּ|in midst of it|Num.35.34|n
מִיַּם|from the sea of|Num.33.11|n
סְבִיבֹתֵיהֶם|around them|Num.35.2|n
תְּמָרִים|palm trees|Num.33.9|n
וַעֲלֵיהֶם|and to them|Num.35.6|o
יָמִית|he will put to death|Num.35.19|a
יֹשְׁבִים|dwelling|Num.33.55|o
לָשָׁבֶת|to dwell in|Num.35.2|o
לְמִשְׁפַּחַת|of the clan of|Num.36.1|n
מִמִּשְׁפְּחֹת|from the clans of|Num.36.1|n
נַחֲלָתָם|their inheritance|Num.34.14|n
מִנַּחֲלַת|some of the inheritance of|Num.35.2|n
תַּרְבּוּ|you will make great|Num.33.54|a
בִּגְבוּל|on the border of|Num.33.44|n
וּגְבוּל|and the border of|Num.34.6|n
נָס|he had fled|Num.35.25|a
יִרְצַח|someone will kill|Num.35.30|a
הִשְׁלִיךְ|he threw|Num.35.20|a
וְנָסַב|and it will turn|Num.34.4|a
תִּסֹּב|it will go about|Num.36.7|a
וּמָחָה|and it will reach|Num.34.11|a
יִדְבְּקוּ|they will hold|Num.36.7|a
לְמִקְלָט|a refuge|Num.35.12|n
בְּפִגְעוֹ|when he meets|Num.35.19|o
לִגְבֻלֹתֶיהָ|to its borders|Num.34.2|n
תְּתָאוּ|you will mark out|Num.34.7|a
וּמִצְרַיִם|and Egypt|Num.33.4|p
עֵינֹת|the springs of|Num.33.9|n
לְמִשְׁפְּחֹתֵיכֶם|to your clans|Num.33.54|n
וְהָעִיר|and the city|Num.35.5|n
בַּתָּוֶךְ|in the middle|Num.35.5|n
תְּטַמֵּא|you will make impure|Num.35.34|a
וַיַּפֵּל|and he made fall|Num.35.23|a
וְנוֹסַף|and it will be added|Num.36.3|a
הַמְעַט|the few|Num.35.8|n
שְׁפָטִים|acts of judgment|Num.33.4|n
וַתִּהְיֶינָה|and they belonged|Num.36.11|a
וְלָאָרֶץ|and for the land|Num.35.33|n
תִּתֵּנוּ|you will give|Num.35.13|a
דֹּבְרִים|speaking|Num.36.5|o
הָאָבוֹת|the fathers|Num.36.1|n
וּשְׁתַּיִם|and two|Num.35.6|o
יְמִיתֶנּוּ|he will put to death him|Num.35.19|a
לִבְנֹתָיו|to his daughters|Num.36.2|n
לִבְנוֹת|of the daughters of|Num.36.6|n
מִמִּשְׁפַּחַת|of the clan of|Num.36.8|n
מֵעָרָיו|some of its cities|Num.35.8|n
בְּעִיר|in the city of|Num.35.28|n
לַדָּם|to the blood|Num.35.33|n
בְּהָרֵי|in the mountains of|Num.33.47|n
מֵהָרֵי|from the mountains of|Num.33.48|n
לְמַטּוֹת|to the tribes of|Num.33.54|n
מִמַּטּוֹת|from the tribes of|Num.36.8|n
חַיָּתָם|their animal|Num.35.3|n
לִבְהֶמְתָּם|for their cattle|Num.35.3|n
וְהוֹרַשְׁתֶּם|and you will dispossess|Num.33.52|a
תּוֹרִישׁוּ|you will dispossess|Num.33.55|a
יִירְשׁוּ|they may possess|Num.36.8|a
רָעָתוֹ|his harm|Num.35.23|n
הַיָּמָּה|to the sea|Num.34.5|n
עָמְדוֹ|he stands|Num.35.12|o
יְכֻפַּר|it will be atoned|Num.35.33|a
לַטּוֹב|to the good|Num.36.6|o
וּמִנַּחֲלַת|and from the inheritance of|Num.36.4|n
בְּנַחֲלַת|on the inheritance of|Num.36.7|n
וָחוּצָה|and to outside|Num.35.4|n
הָרַב|the many|Num.35.8|o
וְנוֹסְפָה|and it will be added|Num.36.4|a
הַיַּרְדֵּנָה|to the Yarden|Num.34.12|p`,
`יִשְׂרָאֵל|Yisrael|Deu.1.1|p
וַיִּקְרָא|and he called|Deu.3.14|a
אֹתָהּ|it|Deu.1.24|o
עֵשָׂו|Esav|Deu.2.4|p
הַדָּבָר|the thing|Deu.1.23|n
בַּמִּדְבָּר|in the wilderness|Deu.1.1|n
מוֹאָב|Moav|Deu.1.5|p
בַּדֶּרֶךְ|on the journey|Deu.1.33|n
אֲנַחְנוּ|we|Deu.1.28|o
בְּמִצְרַיִם|in Egypt|Deu.1.30|p
הָיְתָה|it was|Deu.2.15|a
שְׂפַת|the edge of|Deu.2.36|n
הַמִּדְבָּר|the wilderness|Deu.1.19|n
אֲבֹתֶיךָ|your ancestors|Deu.1.21|n
אוּכַל|I am able|Deu.1.9|a
וַיַּעֲלוּ|and they went up|Deu.1.24|a
לִפְנֵיכֶם|before you|Deu.1.8|n
אַמּוֹת|cubits|Deu.3.11|n
הָהָרָה|to the hill country|Deu.1.24|n
בְּאֶחָד|on one|Deu.1.3|n
וַיֵּשְׁבוּ|and they dwelt|Deu.2.12|a
כַּיּוֹם|as the day|Deu.2.30|n
מִדְבַּר|the wilderness of|Deu.2.8|n
וְשָׂרֵי|and the leaders of|Deu.1.15|n
תָּבֹא|you will go|Deu.1.37|a
עֹבֵר|about to pass over|Deu.2.18|o
שָׁלוֹם|peace|Deu.2.26|n
הַיֹּשְׁבִים|who dwell|Deu.2.4|o
הַמִּלְחָמָה|war|Deu.2.14|n
וּשְׁמֹנֶה|and eight|Deu.2.14|n
תַּעֲשׂוּן|you will do|Deu.1.18|a
וַחֲצִי|and half of|Deu.3.12|n
מַמְלֶכֶת|the kingdom of|Deu.3.4|n
אֲלֵכֶם|to you|Deu.1.9|o
בָּאתֶם|you have come|Deu.1.20|a
מִזְרָחָה|east -ward|Deu.3.17|n
וּמַיִם|and water|Deu.2.28|n
בַּכֶּסֶף|for silver|Deu.2.6|n
יְרֻשָּׁה|a possession|Deu.2.5|n
וָרָע|and evil|Deu.1.39|o
וָאֶקַּח|and I took|Deu.1.15|a
לְבָבוֹ|his heart|Deu.2.30|n
בְּיָדֵנוּ|in our hand|Deu.3.3|n
הַדּוֹר|the generation|Deu.1.35|n
יִקְרְאוּ|they called|Deu.2.11|a
תַּחְתָּם|in place of them|Deu.2.12|n
חֶבֶל|the region of|Deu.3.4|n
אַחֵינוּ|our relatives|Deu.2.8|n
יָשְׁבוּ|they dwelt|Deu.2.10|a
תֹּם|was finished|Deu.2.14|o
תֵּלְכוּ|you will go|Deu.1.33|a
לִקְרָאתֵנוּ|to meet us|Deu.2.32|o
נְשֵׁיכֶם|your wives|Deu.3.19|n
גְּדֹלֹת|large|Deu.1.28|o
חָטָאנוּ|we have sinned|Deu.1.41|a
רָחְבָּהּ|its breadth|Deu.3.11|n
לְפָנִים|before|Deu.2.10|n
כָּכֶם|like you|Deu.1.11|o
וַנֵּפֶן|and we turned|Deu.2.1|a
בֹּאוּ|go|Deu.1.8|a
יִרְאֶנָּה|he will see it|Deu.1.36|a
וְלָהֶם|and to them|Deu.1.39|o
וְלָבָן|and Lavan|Deu.1.1|p
וַיִּרְדְּפוּ|and they pursued|Deu.1.44|a
חָיִל|strength|Deu.3.18|n
עַזָּה|Azzah|Deu.2.23|p
וְלוֹ|and to him|Deu.1.36|o
שְׁמַעְתֶּם|you listened|Deu.1.43|a
קוּמוּ|arise|Deu.2.24|a
הַמְּלָכִים|the kings|Deu.3.21|n
אָרְכָּהּ|its length|Deu.3.11|n
וְהַלְּבָנוֹן|and Levanon|Deu.1.7|p
וּבַדָּבָר|and in the thing|Deu.1.32|n
וָאֲצַוֶּה|and I commanded|Deu.1.16|a
וִידֻעִים|and known|Deu.1.13|o
עָרָיו|his cities|Deu.2.34|n
אֶשָּׂא|will I bear|Deu.1.12|a
וְעִבְרוּ|and pass over|Deu.2.13|a
וַנִּסַּע|and we set out|Deu.1.19|a
וַיִּירָשֻׁם|and they dispossessed them|Deu.2.21|a
וּגְבֻל|and a border|Deu.3.16|n
וַתַּעֲנוּ|and you answered|Deu.1.14|a
הָחֵל|begin|Deu.2.24|a
לְשִׁבְטֵיכֶם|to your tribes|Deu.1.13|n
וְהַטָּף|and the little one|Deu.2.34|n
תֻּמָּם|they were finished|Deu.2.15|o
וַנַּחֲרֵם|and we totally destroyed|Deu.2.34|a
מֵחֹרֵב|from Chorev|Deu.1.2|p
וּשְׁלַל|and the booty of|Deu.2.35|n
וַנִּלְכֹּד|and we captured|Deu.2.34|a
מְתִם|men|Deu.2.34|n
תִּתְגָּר|you engage in strife|Deu.2.9|a
קִרְיָה|a town|Deu.2.36|n
תֵּחָת|you be dismayed|Deu.1.21|a
אֲלֵיהֶן|to them|Deu.1.22|o
עֹלִים|going up|Deu.1.28|o
וְשַׁבְתֶּם|and you will return|Deu.3.20|a
וְעָרֵי|and the cities of|Deu.2.37|n
וַיּוֹרִדוּ|and they brought down|Deu.1.25|a
יִלָּחֵם|he will fight|Deu.1.30|a
יִקְשֶׁה|it will be hard|Deu.1.17|a
הִתְאַנַּף|he was angry|Deu.1.37|a
זוּלָתִי|except|Deu.1.36|n
הַמִּישֹׁר|the plain|Deu.3.10|n
אַשְׁדֹּת|the slopes of|Deu.3.17|n
תַּעֲשֶׂינָה|they do|Deu.1.44|a
מֵאַרְצָם|any of their land|Deu.2.5|n
לְאֶרֶץ|to the land of|Deu.2.12|n
תִּתּוֹ|to give him|Deu.2.30|o
וַנָּבֹא|and we came|Deu.1.19|a
נָבֹא|we will go|Deu.1.22|a
וָאֲדַבֵּר|and I spoke|Deu.1.43|a
אֲבוֹתֵכֶם|your ancestors|Deu.1.11|n
לַרְאֹתְכֶם|to show you|Deu.1.33|o
לָקַחְנוּ|we took|Deu.3.4|a
וַנֵּלֶךְ|and we walked|Deu.1.19|a
הֲלַכְתֶּם|you walked|Deu.1.31|a
לֶכְתְּךָ|walking you|Deu.2.7|o
הָלַכְנוּ|we walked|Deu.2.14|a
לַאֲחֵיכֶם|to your countrymen|Deu.3.20|n
וְהַדָּבָר|and the matter|Deu.1.17|n
צִוָּנוּ|he has commanded us|Deu.1.41|a
וָאֲצַו|and I commanded|Deu.3.18|a
וּשְׁמַעְתִּיו|and I will hear it|Deu.1.17|a
בְּאָהֳלֵיכֶם|in your tents|Deu.1.27|n
וְהִנְּכֶם|and here you|Deu.1.10|o
נִשְׁלְחָה|let us send out|Deu.1.22|o
וַתַּעֲלוּ|and you went up|Deu.1.43|a
וָאֶשְׁלַח|and I sent|Deu.2.26|a
וַנַּעַל|and we went up|Deu.3.1|a
שֶׁבֶת|remaining|Deu.1.6|o
וַתֵּשְׁבוּ|and you remained|Deu.1.46|a
יְשַׁבְתֶּם|you remained|Deu.1.46|a
תַּקְרִבוּן|you will bring near|Deu.1.17|a
וְקָרַבְתָּ|and you will draw near|Deu.2.19|a
קָרָבְתָּ|you drew near|Deu.2.37|a
וְיָשִׁבוּ|so they may bring back|Deu.1.22|o
וַיָּשִׁבוּ|and they brought back|Deu.1.25|a
וַתָּשֻׁבוּ|and you returned|Deu.1.45|a
וְעָרָיו|and its cities|Deu.3.12|n
בְּעָרֵיכֶם|in your cities|Deu.3.19|n
נְשָׂאֲךָ|he carried you|Deu.1.31|a
וַאֲשִׂימֵם|so I may appoint them|Deu.1.13|o
קֻמוּ|arise|Deu.2.13|a
וִיבָרֵךְ|and may he bless|Deu.1.11|o
הַעֲבִרֵנוּ|to let pass us|Deu.2.30|o
סְעוּ|set out|Deu.2.24|a
מִדֶּרֶךְ|from the way of|Deu.2.8|n
בָּאֲנָשִׁים|among the men|Deu.1.35|n
כַּגָּדֹל|as the great|Deu.1.17|o
בְּקֹלְכֶם|to your voice|Deu.1.45|n
יִירָשׁוּם|they dispossessed them|Deu.2.12|a
רָשׁ|take possession|Deu.2.31|a
הַכֹּתוֹ|he had defeated|Deu.1.4|o
וַנַּךְ|and we struck down|Deu.2.33|a
וַנַּכֵּהוּ|and we struck him down|Deu.3.3|a
לַחֲנֹתְכֶם|to camp you|Deu.1.33|o
וְיִירְאוּ|so they may be afraid|Deu.2.4|o
תְִּירָאוּם|you must fear them|Deu.3.22|a
בְּאַמַּת|by a cubit of|Deu.3.11|n
גֵּרוֹ|his stranger|Deu.1.16|n
הִרְבָּה|he has increased|Deu.1.10|a
בְּאַרְבָּעִים|in forty|Deu.1.3|n
בְּרַגְלָי|on my feet|Deu.2.28|n
לְבָבֵנוּ|our heart|Deu.1.28|n
וְהַיַּרְדֵּן|and the Yarden|Deu.3.17|p
וּבֶעָנָן|and in the cloud|Deu.1.33|n
וּמִקְנֵכֶם|and your livestock|Deu.3.19|n
וּשְׁתִיתֶם|and you will drink|Deu.2.6|a
וְשָׁתִיתִי|and I will drink|Deu.2.28|a`,
`לָהֶם|to them|Deu.4.19|o
מִצְרָיִם|Egypt|Deu.7.8|p
מַעֲשֵׂה|the work of|Deu.4.28|n
דִּבְרֵי|the words of|Deu.5.28|n
הָאֵשׁ|the fire|Deu.4.12|n
גָּדוֹל|great|Deu.4.7|o
רֵעֵהוּ|his neighbor|Deu.4.42|n
מְלָאכָה|work|Deu.5.14|n
חַיִּים|alive|Deu.4.4|o
וְאַתֶּם|and you|Deu.4.4|o
לִשְׁמֹר|to keep|Deu.4.2|o
יְדַבֵּר|he will speak|Deu.5.27|a
רַב|enough|Deu.3.26|o
הַבָּשָׁן|Bashan|Deu.4.47|p
אָז|then|Deu.4.41|o
שָׁמַע|he listened|Deu.3.26|a
וְאָכַלְתָּ|and you will eat|Deu.6.11|a
תְּדַבֵּר|you will speak|Deu.5.27|a
הַמִּצְוָה|the commandment|Deu.5.31|n
עִמָּנוּ|with us|Deu.5.2|o
יוֹשֵׁב|dwelling|Deu.4.46|o
חֲזָקָה|strong|Deu.4.34|o
בְּעֵבֶר|on the other side of|Deu.3.25|n
יָדֶךָ|your hand|Deu.6.8|n
עָרִים|cities|Deu.4.41|n
וּלְבָנֶיךָ|and for your children|Deu.4.40|n
חֶסֶד|covenant loyalty|Deu.5.10|n
לְיִרְאָה|to fear|Deu.4.10|o
תַּבְנִית|a likeness of|Deu.4.16|n
וּרְאֵה|and see|Deu.3.27|a
וְאֹתוֹ|and him|Deu.6.13|o
עָם|a people|Deu.4.33|n
הַטּוֹבָה|good|Deu.3.25|o
בְּחֹרֵב|at Chorev|Deu.4.10|p
עֲשֶׂרֶת|ten|Deu.4.13|n
הָאֵל|these|Deu.4.42|o
וַתֹּאמְרוּ|and you said|Deu.5.24|a
וְעַבְדְּךָ|and your servant|Deu.5.14|n
תִּשְׁכַּח|you should forget|Deu.4.9|a
בָּרָא|he created|Deu.4.32|a
דִּבְרֵיכֶם|your words|Deu.4.21|n
לִשְׁמֹעַ|to hear|Deu.5.25|o
בְּחֶשְׁבּוֹן|in Cheshbon|Deu.4.46|p
הַיָּשָׁר|the right|Deu.6.18|o
קַנָּא|jealous|Deu.5.9|o
הַגְּדֹלָה|great|Deu.5.25|o
וּבָאתֶם|and you will go|Deu.4.1|a
יִשְׁמְעוּן|they will hear|Deu.4.6|a
חֻקָּיו|his statutes|Deu.4.40|n
שֹׂנֵא|hating|Deu.4.42|o
כַּבֵּד|honor|Deu.5.16|a
חֹשֶׁךְ|darkness|Deu.4.11|n
תַּחְמֹד|you must covet|Deu.5.21|a
יְבִיאֲךָ|he will bring you|Deu.6.10|a
מְדַבֵּר|speaking|Deu.4.33|o
וְאֶרְאֶה|so I may see|Deu.3.25|o
וּמִי|and who?|Deu.4.8|o
וְאָהַבְתָּ|and you will love|Deu.6.5|a
סְגֻלָּה|possession|Deu.7.6|n
וְרָאִיתָ|and you will see|Deu.4.19|a
לְעֵינֶיךָ|to your eyes|Deu.4.34|n
וְהִשְׁתַּחֲוִיתָ|and you will bow down|Deu.4.19|a
מִתְּמוֹל|from yesterday|Deu.4.42|n
לְבָנֶיךָ|to your children|Deu.4.9|n
וּמִשְׁפָּטִים|and judgments|Deu.4.5|n
חֻקִּים|statutes|Deu.4.5|n
וְהַחֻקִּים|and the statutes|Deu.4.45|n
תְּמוּנַת|a form of|Deu.4.16|n
בָּאִים|about to go|Deu.4.5|o
וְדִבַּרְתָּ|and you will speak|Deu.6.7|a
דֹּבֵר|speaking|Deu.5.1|o
לַאֲבֹתֵינוּ|to our ancestors|Deu.6.23|n
בְּצֵאתָם|when they came out|Deu.4.45|o
אֹכְלָה|consuming|Deu.4.24|o
דְּבָרִים|words|Deu.4.12|n
וַתִּקְרְבוּן|and you drew near|Deu.4.11|a
בַּגּוֹיִם|among the nations|Deu.4.27|n
הַטֹּבָה|good|Deu.6.18|o
וּפֶן|and lest|Deu.4.9|o
חֻקֹּתָיו|his statutes|Deu.6.2|n
מִסְפָּר|number|Deu.4.27|n
אָהַב|he loved|Deu.4.37|a
בַּבָּשָׁן|in Bashan|Deu.4.43|p
וְטוֹב|and it will be good|Deu.5.33|a
שִׁלְשׁוֹם|third day|Deu.4.42|n
הַחֹשֶׁךְ|the darkness|Deu.5.23|n
דַּעַת|knowledge|Deu.4.42|n
וְיוֹם|and day|Deu.5.14|n
הִשָּׁמְרוּ|take heed|Deu.4.23|a
אֵינֶנִּי|I not|Deu.4.22|n
בַּשָּׁמָיִם|in the heavens|Deu.4.17|n
וּמִצְוֹתָיו|and his commandments|Deu.6.2|n
שׁוֹרוֹ|his ox|Deu.5.21|n
תִּשְׂרְפוּן|you will burn|Deu.7.5|a
וַיִּפְדְּךָ|and he redeemed you|Deu.7.8|a
בְּנֵיהֶם|their children|Deu.4.10|n
לַעֲשֹׂתָם|to observe them|Deu.5.1|o
וְשַׁבְתָּ|and you will return|Deu.4.30|a
בָּאֲדָמָה|on the ground|Deu.4.18|n
וַיֶּחִי|and has it lived?|Deu.4.33|a
וַיִּכְתְּבֵם|and he inscribed them|Deu.4.13|a
תַּשְׁחִתוּן|you should act corruptly|Deu.4.16|a
הִשְׁמִידוֹ|he destroyed him|Deu.4.3|a
וְהִשְׁמִידְךָ|and he will destroy you|Deu.6.15|a
לְלַמֵּד|to teach|Deu.4.14|o
חָלַק|he has assigned|Deu.4.19|a
בִּבְלִי|with no|Deu.4.42|n
הָעֵדֹת|the testimonies|Deu.4.45|n
וְאֶתְכֶם|and you|Deu.4.20|o
לְבִנְךָ|to your child|Deu.6.21|n
לְיָמִים|to days|Deu.4.32|n
וַיִּתְּנֵם|and he gave them|Deu.5.22|a
דִּבְּרוּ|they spoke|Deu.5.28|a
וּבָתִּים|and houses|Deu.6.11|n
וּבְלֶכְתְּךָ|and when walking you|Deu.6.7|o
בַּדָּבָר|in the matter|Deu.3.26|n
צִוָּךְ|he has commanded you|Deu.6.17|a
וּשֲׁמָע|and hear|Deu.5.27|a
וּבִתּוֹ|and his daughter|Deu.7.3|n
וְנִשְׁמַרְתֶּם|and you will take heed|Deu.4.15|a
אֵינְכֶם|not you|Deu.4.12|n
בְּהֶמְתֶּךָ|your livestock|Deu.5.14|n
תִּשָּׁבֵעַ|you will swear oaths|Deu.6.13|a
מְלַאכְתֶּךָ|your work|Deu.5.13|n
לְבָבָם|their heart|Deu.5.29|n
הֵיטִיבוּ|they have done well|Deu.5.28|a
לֻחוֹת|the tablets of|Deu.4.13|n
לָנֻס|to flee|Deu.4.42|o
כְּרָמִים|vineyards|Deu.6.11|n
וְצָפֹנָה|and north -ward|Deu.3.27|n
רֹמֵשׂ|creeping|Deu.4.18|o
וּבִזְרֹעַ|and by an arm|Deu.5.15|n
הַשְּׁבֻעָה|the oath|Deu.7.8|n
חָשַׁק|he loved|Deu.7.7|a
תְּגַדֵּעוּן|you will cut down|Deu.7.5|a
וְאֹתִי|and me|Deu.4.14|o
וְאוֹתָנוּ|and us|Deu.6.23|o
וְלִבְנֵיהֶם|and for their children|Deu.5.29|n
לִבְנֶךָ|for your son|Deu.7.3|n
לַעֲשֹׂתְכֶם|to observe you|Deu.4.14|o
וּבָאָרֶץ|and on the earth|Deu.3.24|n
כְּהַיּוֹם|as the day|Deu.6.24|n
בְּפָנִים|on face|Deu.5.4|n
לַהֲבִיאֲךָ|to bring in you|Deu.4.38|o
בָּעַמִּים|among the peoples|Deu.4.27|n
בְּדַבֶּרְכֶם|when you spoke|Deu.5.28|o
לְהַרְאוֹת|to show|Deu.3.24|o
יִרְאוּן|they see|Deu.4.28|a
הָרְאֵתָ|you were shown|Deu.4.35|a
הֶרְאֲךָ|he showed you|Deu.4.36|a
הֶרְאָנוּ|he has shown us|Deu.5.24|a
וַיּוֹצִא|and he brought out|Deu.4.20|a
וַיּוֹצִאֲךָ|and he brought you out|Deu.4.37|a
וַיֹּצִאֲךָ|and he brought you out|Deu.5.15|a
וַיּוֹצִיאֵנוּ|and he brought us out|Deu.6.21|a
יֹאכְלוּן|they eat|Deu.4.28|a
תֹּאכְלֵנוּ|it will consume us|Deu.5.25|a
תֵּלְכוּן|you will walk|Deu.6.14|a
וָמָתְנוּ|and we will die|Deu.5.25|a
וְאַתְּ|and you|Deu.5.27|o
וּדְבָרָיו|and his words|Deu.4.36|n
וְצַו|and commission|Deu.3.28|a
מְצַוֶּךָ|commanding you|Deu.6.2|o
וַיְצַוֵּנוּ|and he commanded us|Deu.6.24|a
וְאַשְׁמִעֵם|so I may make hear them|Deu.4.10|o
שֹׁמְעִים|hearing|Deu.4.12|o
הִשְׁמִיעֲךָ|he caused to hear you|Deu.4.36|a
כְּשָׁמְעֲכֶם|when you heard|Deu.5.23|o
שָׁמַעְנוּ|we have heard|Deu.5.24|a
וְשָׁמַעְנוּ|and we will listen|Deu.5.27|a
לְעֵינֵינוּ|to our eyes|Deu.6.22|n
לְאָהֳלֵיכֶם|to your tents|Deu.5.30|n
עֲלִיתֶם|you went up|Deu.5.5|a
מֵאַחֲרַי|from after me|Deu.7.4|o
מִזְבְּחֹתֵיהֶם|their altars|Deu.7.5|n
קָרְאֵנוּ|we calling|Deu.4.7|o
וְהוֹדַעְתָּם|and you will make them known|Deu.4.9|a
וּשְׁמֹר|and guard|Deu.4.9|a
נִשְׁמֹר|we will take care|Deu.6.25|a
וּמִשָּׁמְרוּ|and he because kept|Deu.7.8|o
וַיִּתְעַבֵּר|and he was furious|Deu.3.26|a
לְאֶלֶף|to a thousand|Deu.7.9|n
וּמָצָאתָ|and you will find|Deu.4.29|a
וּמְצָאוּךָ|and they will come upon you|Deu.4.30|a
וְעָבְדוּ|and they will serve|Deu.7.4|a
אִשּׁוֹ|his fire|Deu.4.36|n
הַגְּדוֹלָה|great|Deu.4.36|o
לְהוֹרִישׁ|to dispossess|Deu.4.38|o
וְהִכִּיתָם|and you will strike them down|Deu.7.2|a
הַאֲדָמָה|the land|Deu.4.40|n
תִּחְיוּ|you may live|Deu.4.1|a
לְחַיֹּתֵנוּ|to preserve alive us|Deu.6.24|o
עָמַדְתָּ|you stood|Deu.4.10|a
וַתַּעַמְדוּן|and you stood|Deu.4.11|a
לְמַעַנְכֶם|on account of you|Deu.3.26|o
וְטֹבֹת|and good|Deu.6.10|o
וְהַטּוֹב|and the good|Deu.6.18|o
מְאֹדֶךָ|your strength|Deu.6.5|o
סְבִיבוֹתֵיכֶם|around you|Deu.6.14|n
תִּרְבּוּן|you will increase|Deu.6.3|a
כְּמַעֲשֶׂיךָ|like your works|Deu.3.24|n
תּוֹסֶף|you repeat|Deu.3.26|a
תֹּסִפוּ|you must add|Deu.4.2|a
יָסָף|he added|Deu.5.22|a
יֹסְפִים|repeating|Deu.5.25|o
מִלֵּאתָ|you filled|Deu.6.11|a
יָסוּרוּ|they should depart|Deu.4.9|a
מִלְּבָבְךָ|from your heart|Deu.4.9|n
תָּסֻרוּ|you must turn aside|Deu.5.32|a
וְזִקְנֵיכֶם|and your elders|Deu.5.23|o
וְשׁוֹרְךָ|and your ox|Deu.5.14|n
וְחֻקָּיו|and his statutes|Deu.6.17|n`,
`הַיּוֹם|this day|Deu.8.1|n
וְעָשִׂיתָ|and you will make|Deu.10.1|a
בֵּין|between|Deu.11.18|o
וַיִּתֵּן|and he gave|Deu.9.10|a
מִשָּׁם|from there|Deu.9.28|o
הָיוּ|they were|Deu.10.2|a
שִׁטִּים|acacia|Deu.10.3|n
וּשְׁנֵי|and two|Deu.9.15|n
אֲחֵרִים|other|Deu.8.19|o
מִתַּחַת|from under|Deu.7.24|n
תָּמִיד|continually|Deu.11.12|n
עֵינֶיךָ|your eyes|Deu.7.19|n
תֹּאמַר|you will say|Deu.7.17|a
חַיַּת|the animal of|Deu.7.22|n
יָדַעְתָּ|you know|Deu.9.2|a
וְאָנֹכִי|and I|Deu.10.10|o
לְגוֹי|into a nation|Deu.9.14|n
מַהֵר|quickly|Deu.7.22|o
רָאִיתִי|I have seen|Deu.9.13|a
שֵׁבֶט|the tribe of|Deu.10.8|n
וּלְיַעֲקֹב|and to Yaakov|Deu.9.5|p
חֵלֶק|a portion|Deu.10.9|n
טוֹבָה|good|Deu.8.7|o
בֵּיתֶךָ|your house|Deu.7.26|n
לְבַבְכֶם|your heart|Deu.10.16|n
בַּרְזֶל|iron|Deu.8.9|n
יַם|the sea of|Deu.11.4|n
וּפְרִי|and the fruit of|Deu.7.13|n
לַאֲבֹתֵיכֶם|to your ancestors|Deu.8.1|n
וְחֻקֹּתָיו|and his statutes|Deu.8.11|n
וַיִּכְתֹּב|and he wrote|Deu.10.4|a
לָרֹב|for multitude|Deu.10.22|n
מַסֵּכָה|molten metal|Deu.9.16|n
בְּבֵיתֶךָ|in your house|Deu.11.19|n
וְכֶסֶף|and silver|Deu.8.13|n
פְּנֵיהֶם|their faces|Deu.11.4|n
אָתָּה|you|Deu.9.6|o
מֵעָלֶיךָ|from on you|Deu.8.4|o
וְיָדַעְתָּ|and you will know|Deu.8.5|a
נָסְעוּ|they set out|Deu.10.6|a
בָּךְ|on you|Deu.7.15|o
לְבָבֶךָ|your heart|Deu.8.5|n
מִיּוֹם|from day|Deu.9.24|n
עֵינֵיכֶם|your eyes|Deu.11.7|n
וּמִשְׁפָּטָיו|and his judgments|Deu.8.11|n
וַיִּבְחַר|and he chose|Deu.10.15|a
הָקִים|to carry out|Deu.8.18|o
תִּשְׁמְרוּן|you will keep|Deu.11.22|a
אַדְמָתֶךָ|your ground|Deu.7.13|n
בַּפַּעַם|at the time|Deu.9.19|n
הַחֲזָקָה|mighty|Deu.7.19|o
מָן|manna|Deu.8.16|n
וְשָׂבָעְתָּ|and you will be satisfied|Deu.8.10|a
שְׁגַר|the young of|Deu.7.13|n
שְׁמָם|their name|Deu.7.24|n
רֵד|go down|Deu.9.12|a
לַעֲמֹד|to stand|Deu.10.8|o
זְכֹר|remember|Deu.9.7|a
תֹּאבֵדוּן|you will perish|Deu.8.19|a
אָכַלְתִּי|I ate|Deu.9.9|a
בִּלְבָבְךָ|in your heart|Deu.7.17|n
בָּאָרוֹן|in the holy ark|Deu.10.2|n
לוּחֹת|the tablets of|Deu.9.9|n
לְהַשְׁמִיד|to destroy|Deu.9.8|o
יִתְיַצֵּב|he will stand|Deu.7.24|a
מִפְּנֵיכֶם|from before you|Deu.8.20|n
וְיָבֹאוּ|so they may go|Deu.10.11|o
בֹּאֲכֶם|came you|Deu.9.7|o
דְּבָרַי|my words|Deu.11.18|n
וְהָהָר|and the mountain|Deu.9.15|n
דְּרָכָיו|his ways|Deu.10.12|n
הַגְּדֹלֹת|great|Deu.7.19|o
שִׁחֵת|it has acted corruptly|Deu.9.12|a
הַנַּחַל|the wadi|Deu.9.21|n
וַתַּמְרוּ|and you rebelled against|Deu.9.23|a
וַעֲצֻמִים|and mighty|Deu.9.1|o
וְתִירֹשְׁךָ|and your new wine|Deu.7.13|n
מְטַר|the rain of|Deu.11.14|n
וְנָשַׁל|and he will clear away|Deu.7.22|a
יְבוּלָהּ|its produce|Deu.11.17|n
וָאֵרֶא|and I saw|Deu.9.16|a
לְמִן|from|Deu.9.7|o
לְעֵינֵיכֶם|to your eyes|Deu.9.17|n
וְשַׂמְתֶּם|and you will put|Deu.11.18|a
וּלְבָרֵךְ|and to bless|Deu.10.8|o
מוֹצָא|the utterance of|Deu.8.3|n
יָדָי|my hands|Deu.9.15|n
תִּשְׁמְעוּן|you will hear|Deu.7.12|a
יָדְעוּן|they had known|Deu.8.3|a
שְׁמֹר|to keep|Deu.8.11|o
מוֹרִישָׁם|dispossessing them|Deu.9.4|o
וָרָב|and great|Deu.9.14|o
וָאֶתְנַפַּל|and I prostrated myself|Deu.9.18|a
הַנְּטוּיָה|outstretched|Deu.7.19|o
שָׁתִיתִי|I drank|Deu.9.9|a
תִּזְכֹּר|you will remember|Deu.7.18|a
וָאֵפֶן|and I turned|Deu.9.15|a
נַחֲלֵי|the torrents of|Deu.8.7|n
הִשָּׁמְדָם|they are destroyed|Deu.7.23|o
עַנֹּתְךָ|to humble you|Deu.8.2|o
פָּדִיתָ|you redeemed|Deu.9.26|a
תַּאֲרִיכוּ|you may prolong|Deu.11.9|a
וּלְדָבְקָה|and to cleave|Deu.11.22|o
מַמְרִים|rebelling|Deu.9.7|o
בְּצִדְקָתְךָ|in your righteousness|Deu.9.5|n
וָאֶתְפַּלֵּל|and I prayed|Deu.9.20|a
לַעֲשֹׂתָהּ|to do it|Deu.11.22|o
כְּאֶרֶץ|like the land of|Deu.11.10|n
כַּיָּמִים|like the days|Deu.10.10|n
הוֹצִאֲךָ|he brought you out|Deu.7.19|a
צִוַּנִי|he commanded me|Deu.10.5|a
וּבִשְׁמוֹ|and in his name|Deu.10.20|n
וָאָשִׂם|and I put|Deu.10.5|a
וּבְקוּמֶךָ|and when rising you up|Deu.11.19|o
וּבֵרַךְ|and he will bless|Deu.7.13|a
וּלְזַרְעָם|and to their offspring|Deu.11.9|n
תִּחְיוּן|you may live|Deu.8.1|a
יָרְדוּ|they went down|Deu.10.22|a
וּבְשָׁכְבְּךָ|and when lying you down|Deu.11.19|o
וּכְתַבְתָּם|and you will write them|Deu.11.20|a
בְּעִתּוֹ|at its appropriate time|Deu.11.14|n
וַאֲבַדְתֶּם|and you will perish|Deu.11.17|a
לְשָׁרְתוֹ|to serve him|Deu.10.8|o
הֶאֱמַנְתֶּם|you believed|Deu.9.23|a
וְשָׁכַחְתָּ|and you will forget|Deu.8.14|a
כְּגַן|like the garden of|Deu.11.10|n
קָצַף|he was angry|Deu.9.19|a
גָּדְלוֹ|his greatness|Deu.11.2|n
וּמוֹרַאֲכֶם|and your fear|Deu.11.25|n
וְעַשְׁתְּרֹת|and the young ones of|Deu.7.13|n
וָאַעַשׂ|and I made|Deu.10.3|a
יְמֵיכֶם|your days|Deu.11.21|n
וִימֵי|and the days of|Deu.11.21|n
בְּפָנֶיךָ|in your face|Deu.7.24|n
בִּפְנֵיכֶם|in your faces|Deu.11.25|n
מְבִיאֲךָ|bring you|Deu.8.7|o
הֱבִיאַנִי|he has brought me|Deu.9.4|a
לַהֲבִיאָם|to bring them|Deu.9.28|o
וְהַיָּד|and the hand|Deu.7.19|n
הוֹצֵאתָנוּ|you brought us out|Deu.9.28|a
וַיַּאֲכִלְךָ|and he caused to eat you|Deu.8.3|a
הַמַּאֲכִלְךָ|who caused to eat you|Deu.8.16|o
מִצְרָיְמָהּ|to Egypt|Deu.10.22|p
הֹלִיכֲךָ|he led you|Deu.8.2|a
הַמּוֹלִיכֲךָ|who led you|Deu.8.15|o
לַהֲמִתָם|to put to death them|Deu.9.28|o
וּבְאַהֲרֹן|and with Aharon|Deu.9.20|p
בִּשְׁמוֹ|in his name|Deu.10.8|n
עֲיָנֹת|springs|Deu.8.7|n
בַּעֲלֹתִי|when I went up|Deu.9.9|o
וּבִשְׁלֹחַ|and when sent|Deu.9.23|o
וַעֲלֵה|and come up|Deu.10.1|a
וְיָשָׁבְתָּ|and you will dwell|Deu.8.12|a
וָאֵשֵׁב|and I remained|Deu.9.9|a
הוֹדִעֲךָ|to make know you|Deu.8.3|o
דַּעְתִּי|I knew|Deu.9.24|o
יְשִׂימָם|he will put them|Deu.7.15|a
וּבָהָר|and on the mountain|Deu.8.7|n
וְשָׁמַר|and he will keep|Deu.7.12|a
וּבֵרַכְתָּ|and you will bless|Deu.8.10|a
בְּשָׂדְךָ|in your field|Deu.11.15|n
וְלַעֲבֹד|and to serve|Deu.10.12|o
וּלְעָבְדוֹ|and to serve him|Deu.11.13|o
וּבִבְהֶמְתֶּךָ|and among your livestock|Deu.7.14|n
לִבְהֶמְתֶּךָ|for your cattle|Deu.11.15|n
לְהוֹרִישָׁם|to dispossess them|Deu.7.17|o
מַלְכֵיהֶם|their kings|Deu.7.24|n
וְהוֹרַשְׁתָּם|and you will dispossess them|Deu.9.3|a
וְהוֹרִישׁ|and he will dispossess|Deu.11.23|a
וּשְׁמֵי|and the heavens of|Deu.10.14|n
הָרָעִים|harmful|Deu.7.15|o
הָאֲדֹנִים|the lords|Deu.10.17|n
כַּגּוֹיִם|like the nations|Deu.8.20|n
אֲבָנֶיהָ|its stones|Deu.8.9|n
הַיֹּרֵד|which was coming down|Deu.9.21|o
עָמַדְתִּי|I remained|Deu.10.10|a
וּלְיִרְאָה|and by fearing|Deu.8.6|o
טוֹבִים|good|Deu.8.12|o
וְנַחֲלָתֶךָ|and your inheritance|Deu.9.29|n
תִּרְבֶּה|it should increase|Deu.7.22|a
וּרְבִיתֶם|and you will increase|Deu.8.1|a
יִרְבְּיֻן|they will increase|Deu.8.13|a
יִרְבּוּ|they may increase|Deu.11.21|a
מַעֲשָׂיו|his deeds|Deu.11.3|n
וְרַגְלְךָ|and your foot|Deu.8.4|n
בְּרַגְלֵיהֶם|at their feet|Deu.11.6|n
בְּרַגְלְךָ|with your foot|Deu.11.10|n
רַגְלְכֶם|your foot|Deu.11.24|n
הִתְנַפָּלְתִּי|I prostrated myself|Deu.9.25|a
וּבִשְׁעָרֶיךָ|and on your gates|Deu.11.20|n
סַרְתֶּם|you had turned aside|Deu.9.16|a
כָּרִאשֹׁנָה|like the former|Deu.9.18|o
גְּבֻלְכֶם|your territory|Deu.11.24|n
וְרָם|and it will be lifted up|Deu.8.14|a
כַּלֹּתָם|to make an end of them|Deu.7.22|o`,
`לֹא|not|Deu.11.28|o
זֹאת|this|Deu.14.4|o
שְׁתֵּי|two|Deu.14.6|n
הַשָּׂדֶה|the field|Deu.14.22|n
יְמֵי|the days of|Deu.16.3|n
מִזְבַּח|the altar of|Deu.12.27|n
וּבְכָל|and with all|Deu.13.4|n
וְהָיְתָה|and it will be|Deu.13.17|a
תֹּאכְלוּ|you will eat|Deu.14.7|a
אֲנָשִׁים|men|Deu.13.14|n
תֹּאכֵלוּ|you will eat|Deu.14.4|a
הַיָּמִים|the days|Deu.12.1|n
רַבִּים|many|Deu.15.6|o
בְּקוֹל|to the voice of|Deu.13.19|n
רְאֵה|see|Deu.11.26|a
מִצְוֹתָיו|his commandments|Deu.13.5|n
חַג|the festival of|Deu.16.13|n
מִצְוֹת|the commandments of|Deu.11.27|n
פֹּה|here|Deu.12.8|o
לָיְלָה|night|Deu.16.1|n
יְבָרֶכְךָ|he will bless you|Deu.14.24|a
יֹאמַר|he will say|Deu.15.16|a
יִיטַב|it may go well|Deu.12.25|a
לֶאֱכֹל|to eat|Deu.12.17|o
הַמַּצּוֹת|the unleavened bread|Deu.16.16|n
וְאַף|and also|Deu.15.17|o
נַפְשְׁךָ|your appetite|Deu.12.20|n
הַפֶּסַח|the Pesach|Deu.16.6|o
פַּרְסָה|a hoof|Deu.14.6|n
בְּיָדְךָ|in your hand|Deu.14.25|n
הַטּוֹב|the good|Deu.12.28|o
מַעְשַׂר|the tithe of|Deu.12.17|n
וְשָׂמַחְתָּ|and you will rejoice|Deu.12.18|a
תֹּאכֵל|you will eat|Deu.12.27|a
אוֹת|a sign|Deu.13.2|n
לָבֹא|to go|Deu.11.31|o
לָשֶׁבֶת|to dwell|Deu.13.13|o
תֹּאכְלֶנּוּ|you will eat it|Deu.12.18|a
וְהָלַכְתָּ|and you will go|Deu.14.25|a
נַפְשְׁכֶם|your being|Deu.13.4|n
לָשׂוּם|to put|Deu.12.5|o
צֹאנֶךָ|your sheep|Deu.15.19|n
הַנָּבִיא|the prophet|Deu.13.4|n
וְקַשְׂקֶשֶׂת|and scale|Deu.14.9|n
וּבִתֶּךָ|and your daughter|Deu.12.18|n
הֶהָרִים|the mountains|Deu.12.2|n
וְיִצְהָרֶךָ|and your fresh oil|Deu.12.17|n
וְיָשַׁבְתָּ|and you will dwell|Deu.12.29|a
שָׂכִיר|a hired laborer|Deu.15.18|o
שִׁבְטֵיכֶם|your tribes|Deu.12.5|n
בֵּרַכְךָ|he has blessed you|Deu.12.7|a
הַזָּכָר|the male|Deu.15.19|o
וַאֲמָתֶךָ|and your female servant|Deu.12.18|n
וּפַרְסָה|and a hoof|Deu.14.7|n
חָפְשִׁי|a free|Deu.15.12|o
עֵינְךָ|your eye|Deu.13.9|n
וְזָבַחְתָּ|and you will sacrifice|Deu.16.2|a
דְּגָנְךָ|your grain|Deu.12.17|n
וְיַד|and the hand of|Deu.13.10|n
וּבֵרַכְךָ|and he will bless you|Deu.15.18|a
תְּשַׁלְּחֶנּוּ|you will let him go|Deu.15.12|a
וְנַעַבְדָה|and let us serve|Deu.13.7|o
וּבְכֹרֹת|and the firstborn of|Deu.12.6|n
וְהַטָּהוֹר|and the clean|Deu.12.15|o
תִּשְׁפְּכֶנּוּ|you will pour it out|Deu.12.16|a
וְהָאַלְמָנָה|and the widow|Deu.14.29|n
וְהַיָּתוֹם|and the fatherless one|Deu.14.29|n
שְׁלָלָהּ|its plunder|Deu.13.17|n
אֶבְיוֹן|a needy|Deu.15.4|o
נֶעֶשְׂתָה|it has been done|Deu.13.15|a
בְּאַרְצָם|in their land|Deu.12.29|n
וּבוֹ|and to him|Deu.13.5|o
וַאֲבֹתֶיךָ|and your ancestors|Deu.13.7|n
תּוֹצִיא|you will bring out|Deu.14.28|a
תֹּאכֲלֶנּוּ|you will eat it|Deu.15.20|a
לַהֲמִיתוֹ|to put to death him|Deu.13.10|o
לְאָחִיךָ|to your countryman|Deu.15.11|n
מַעֲלֵה|bringing up|Deu.14.7|o
מִבְּשָׂרָם|any of their meat|Deu.14.8|n
וְתַחַת|and under|Deu.12.2|n
טְהֹרָה|clean|Deu.14.11|o
לִסְפֹּר|to count|Deu.16.9|o
וְדָרַשְׁתָּ|and you will investigate|Deu.13.15|a
תְּבוּאָתְךָ|your produce|Deu.14.28|n
מַעְשְׂרֹתֵיכֶם|your tithes|Deu.12.6|n
תִּדֹּר|you will vow|Deu.12.17|a
תָּחוֹס|it will look with pity|Deu.13.9|a
וְדַם|and the blood of|Deu.12.27|n
שָׁלוֹשׁ|three|Deu.16.16|n
עָתָּה|now|Deu.12.9|o
אַפּוֹ|his anger|Deu.13.18|n
לִזְבֹּחַ|to sacrifice|Deu.16.5|o
מֵאַחַד|any one of|Deu.15.7|n
צֵאתְךָ|coming you out|Deu.16.3|o
וּבֵיתֶךָ|and your household|Deu.14.26|n
וּבְךָ|and you|Deu.14.2|o
מְצַוֶּךָּ|commanding you|Deu.12.14|o
כַּמָּיִם|like water|Deu.12.16|n
כְּנַפְשְׁךָ|like your self|Deu.13.7|n
וְצֹאנֶךָ|and your flock|Deu.12.17|n
בְּקָרְךָ|your herd|Deu.12.17|n
וְזִבְחֵיכֶם|and your sacrifices|Deu.12.6|n
כְּבִרְכַּת|according to the blessing of|Deu.12.15|n
תִּפְתַּח|you will open|Deu.15.8|a
וּבְחַג|and at the festival of|Deu.16.16|n
תִּלְמַד|you may learn|Deu.14.23|a
לְהַדִּיחֲךָ|to thrust aside you|Deu.13.6|o
הָאֶבְיוֹן|needy|Deu.15.7|o
שָׁבֻעוֹת|weeks|Deu.16.9|n
יִרְחַק|it will be far|Deu.12.21|a
וְצַרְתָּ|and you will secure|Deu.14.25|a
תְּאַוֶּה|it will desire|Deu.12.20|a
שְׁמִטָּה|a remission|Deu.15.1|n
כַּצְּבִי|like gazelle|Deu.12.15|n
וְכָאַיָּל|and like deer|Deu.12.15|n
וּמִיִּקְבֶךָ|and from your wine-press|Deu.15.14|n
בְּלִיַּעַל|worthlessness|Deu.13.14|n
הוֹצִיאֲךָ|he brought you out|Deu.16.1|a
הַמּוֹצִיאֲךָ|who brought you out|Deu.13.11|o
בַּכָּסֶף|for money|Deu.14.25|n
בְּקַרְכֶם|your herd|Deu.12.6|n
סְבִיבֹתֵיכֶם|around you|Deu.13.8|n
יַכְרִית|he will cut off|Deu.12.29|a
וְהִרְבֶּךָ|and he will increase you|Deu.13.18|a
גְּבוּלְךָ|your territory|Deu.12.20|n
תְּכַסֶּה|you will cover|Deu.13.9|a
הָאוֹת|the sign|Deu.13.3|n
וְאִבַּדְתֶּם|and you will destroy|Deu.12.3|a
שָׂנֵא|he hates|Deu.12.31|a
שְׁבָטֶיךָ|your tribes|Deu.12.14|n
הַקְּרֹבִים|near|Deu.13.8|o
מוֹפֵת|a wonder|Deu.13.2|n
בָּאַחֲרֹנָה|at the last|Deu.13.10|o
תִּירֹשְׁךָ|your new wine|Deu.14.23|n
וְשָׂבֵעוּ|and they will be satisfied|Deu.14.29|a
וְהַיָּשָׁר|and the right|Deu.12.28|o
תָּחֹג|you will celebrate a festival|Deu.16.15|a
בִּגְלַל|on the account of|Deu.15.10|n
עַשֵּׂר|fully|Deu.14.22|o
רַחֲמִים|compassion|Deu.13.18|n
הָאַיָּה|the hawk|Deu.14.13|n
הַתַּחְמָס|the screech owl|Deu.14.15|n
הַשָּׁחַף|the gull|Deu.14.15|n
הַיַּנְשׁוּף|the great owl|Deu.14.16|n
תִּתְּנֶנָּה|you will give it|Deu.14.21|a
הַהִיא|that|Deu.13.16|o
אֲכֹל|to eat|Deu.12.23|o
יֵאָכֵלוּ|they will be eaten|Deu.14.19|a
וַאֲכָלָהּ|and he will eat it|Deu.14.21|a
וּבָתֵּיכֶם|and your households|Deu.12.7|n
מֵאָחִיךָ|from your countryman|Deu.15.7|n
בְּאָחִיךָ|on your countryman|Deu.15.9|n
תִּשְׁמָעוּ|you will listen|Deu.13.5|a
בְּעֵינֶךָ|in your view|Deu.15.18|n
קָדָשֶׁיךָ|your holy things|Deu.12.26|n
לְאֹהָלֶיךָ|to your tents|Deu.16.7|n
בְּנֹתֵיהֶם|their daughters|Deu.12.31|n
בְּשַׁלֵּחֲךָ|when you letting go|Deu.15.18|o
מִזְבּחֹתָם|their altars|Deu.12.3|n
קָרְבָה|it has drawn near|Deu.15.9|a
הַשֶּׁבַע|the seven|Deu.15.9|n
וְעַבְדֵיכֶם|and your servants|Deu.12.12|n
יְדַעְתָּם|you have known them|Deu.13.3|a
עָרֶיךָ|your cities|Deu.13.13|n
עִירָם|their city|Deu.13.14|n
שְׂאֵתוֹ|to carry it|Deu.14.24|o
וְהַדָּם|and the blood|Deu.12.27|n
עוֹלֹתֵיכֶם|your burnt offerings|Deu.12.11|n
הַמְּקֹמוֹת|the places|Deu.12.2|n
וַעֲבַרְתֶּם|and you will pass over|Deu.12.10|a
וְצֹאנְכֶם|and your flock|Deu.12.6|n
וּמִצֹּאנְךָ|and some of your flock|Deu.12.21|n
מִצֹּאנְךָ|from your flock|Deu.15.14|n
וּבְצֹאנְךָ|and in your flock|Deu.15.19|n
יַעַבְדוּ|do they serve|Deu.12.30|a
וַעֲבָדְךָ|and he will serve you|Deu.15.12|a
עֲבָדְךָ|he has served you|Deu.15.18|a
בְּהֶמְתָּהּ|its livestock|Deu.13.16|n
וּבְקֹלוֹ|and to his voice|Deu.13.5|n
יֹרְשִׁים|about to dispossess|Deu.12.2|o
מִבְּקָרְךָ|some of your herd|Deu.12.21|n
בִּבְקָרְךָ|in your herd|Deu.15.19|n
בְּגוֹיִם|over nations|Deu.15.6|n
וְיִרָאוּן|and they will fear|Deu.13.12|o
תַּקְדִּישׁ|you will consecrate|Deu.15.19|a
הַנַּחֲלָה|the inheritance|Deu.12.9|n
בִּבְכֹר|by the firstborn of|Deu.15.19|n
זְבָחֶיךָ|your sacrifices|Deu.12.27|n
מַעֲשֶׂךָ|your work|Deu.15.10|n
יוֹסִפוּ|they will repeat|Deu.13.12|a
בְּשַׁעֲרֵיכֶם|in your gates|Deu.12.12|n
בָּרִאשׁוֹנָה|at the first|Deu.13.10|o
בְּרֵעֵהוּ|to his neighbor|Deu.15.2|n
שׁוֹרֶךָ|your ox|Deu.15.19|n`,
`לוֹ|to him|Deu.18.2|o
עוֹד|again|Deu.17.16|o
פִּי|the mouth of|Deu.17.6|n
נֹתֵן|about to give|Deu.16.18|o
יִהְיוּ|they will be|Deu.19.17|a
יַעֲשֶׂה|he will do|Deu.17.2|a
הָאִשָּׁה|the woman|Deu.17.5|n
מֵהֶם|from them|Deu.20.1|o
יִבְחַר|he will choose|Deu.17.8|a
לְרִשְׁתָּהּ|to take possession of it|Deu.19.2|o
הָעַמִּים|the peoples|Deu.20.16|n
בִּשְׁעָרֶיךָ|in your gates|Deu.17.8|n
מִמְּךָ|from you|Deu.20.15|o
הַחֻקִּים|the statutes|Deu.17.19|n
הָרֹצֵחַ|the killer|Deu.19.4|o
מוּם|a blemish|Deu.17.1|n
מִקֶּרֶב|from the midst of|Deu.17.15|n
יִמָּצֵא|he will be found|Deu.17.2|a
רֵאשִׁית|the first of|Deu.18.4|n
גֹּאֵל|avenger of|Deu.19.6|o
וּבָא|and he will come|Deu.18.6|a
בְּיָדֶךָ|in your hand|Deu.20.13|n
שְׁעָרֶיךָ|your gates|Deu.16.18|n
יֵלֵךְ|let him go|Deu.20.5|a
סוּס|horse|Deu.17.16|n
וְלָקְחוּ|and they will take|Deu.19.12|a
וּמֵת|and he will die|Deu.17.12|a
מִקִּרְבֶּךָ|from your midst|Deu.19.19|n
וְדִבֶּר|and he will speak|Deu.18.18|a
יֹאמְרוּ|they will say|Deu.17.11|a
אִשֵּׁי|the fire offerings of|Deu.18.1|n
צִוְּךָ|he commanded you|Deu.20.17|a
תֵּצֵא|you will go out|Deu.20.1|a
יִשְׁמַע|he will listen|Deu.18.19|a
חָרֶב|sword|Deu.20.13|n
לְבֵיתוֹ|to his house|Deu.20.5|n
תִּזְבַּח|you will sacrifice|Deu.17.1|a
עֵדִים|witnesses|Deu.17.6|n
בְּאַחַד|in one of|Deu.17.2|n
אֵיכָה|how?|Deu.18.21|o
וְיָשֹׁב|and let him return|Deu.20.5|a
וְהִכָּהוּ|and he will strike him|Deu.19.6|a
יַרְבֶּה|he will increase|Deu.17.16|a
לְהִלָּחֵם|to fight|Deu.20.4|o
יַכֶּה|he will strike|Deu.19.4|a
בָּרִאשֹׁנָה|at the first|Deu.17.7|o
אַוַּת|the desire of|Deu.18.6|n
אָמוּת|I will die|Deu.18.16|a
נוֹדַע|it is known|Deu.21.1|a
בָּחַר|he has chosen|Deu.18.5|a
אֱמֶת|truth|Deu.17.4|n
אַרְצָם|their land|Deu.19.1|n
לָשׁוּב|to return|Deu.17.16|o
בְּרִיתוֹ|his covenant|Deu.17.2|n
דִּבְּרוֹ|he has spoken it|Deu.18.21|a
בִּשְׁמִי|in my name|Deu.18.19|n
בַּמִּלְחָמָה|in the battle|Deu.20.5|n
תַּשְׁחִית|you will destroy|Deu.20.19|a
הֶחָלָל|the slain|Deu.21.2|o
הָעֶגְלָה|the heifer|Deu.21.4|n
בְּאִישׁ|in anyone|Deu.19.15|n
מֵעָרֵי|from the cities of|Deu.20.16|n
תֹּסִפוּן|you will repeat|Deu.17.16|a
גְּבֻלְךָ|your territory|Deu.19.8|n
תַּטֶּה|you will turn aside|Deu.16.19|a
וְעָנוּ|and they will answer|Deu.21.7|a
וְכָתַב|and he will write|Deu.17.18|a
בַּנָּחַל|in the wadi|Deu.21.4|n
חֲכָמִים|wise|Deu.16.19|o
מַמְלַכְתּוֹ|his kingdom|Deu.17.18|n
הַבַּרְזֶל|the iron|Deu.19.5|n
שֶׁקֶר|falsehood|Deu.19.18|n
יָדֵינוּ|our hands|Deu.21.7|n
מֵעִמּוֹ|from with him|Deu.18.19|o
בִּלְבָבֶךָ|in your heart|Deu.18.21|n
וְנָס|and he will flee|Deu.19.11|a
כֶּרֶם|a vineyard|Deu.20.6|n
מַאֲכָל|food|Deu.20.20|n
וְדִבְּרוּ|and they will say|Deu.20.5|a
יֹאכֵלוּ|they will eat|Deu.18.8|a
יָקִים|he will raise up|Deu.18.15|a
וְיִרָאוּ|and they may fear|Deu.17.13|o
לִכְרֹת|to cut down|Deu.19.5|o
יַגִּידוּ|they will tell|Deu.17.10|a
זְקֵנֶיךָ|your elders|Deu.21.2|o
יִרְדֹּף|he should pursue|Deu.19.6|a
תַּבְדִּיל|you will set apart|Deu.19.2|a
יוֹרוּךָ|they will instruct you|Deu.17.10|a
הַנָּקִי|the innocent|Deu.19.13|o
בְּזָדוֹן|with presumption|Deu.17.12|n
דִּבֵּרוּ|they have spoken|Deu.18.17|a
לְקָחָהּ|he has taken her|Deu.20.7|a
וְלָלֶכֶת|and to walk|Deu.19.9|o
לַכֹּהֲנִים|to the kohanim|Deu.18.1|n
מֵאַחֶיךָ|one of your countrymen|Deu.18.15|n
תִּשְׁמָעוּן|you will listen|Deu.18.15|a
חַיָּיו|his life|Deu.17.19|n
וְהַבְּהֵמָה|and the livestock|Deu.20.14|n
לַמִּשְׁפָּט|for judgment|Deu.17.8|n
הָעֹמֵד|who stands|Deu.17.12|o
וְנִגְּשׁוּ|and they will draw near|Deu.21.5|a
וּלְבִלְתִּי|and to not|Deu.17.20|n
מָוֶת|death|Deu.19.6|n
וּשְׂמֹאל|and left|Deu.17.11|n
נָטַע|he has planted|Deu.20.6|a
יַרְחִיב|he will enlarge|Deu.19.8|a
יְעַוֵּר|it makes blind|Deu.16.19|a
וִיסַלֵּף|so it may pervert|Deu.16.19|o
סָרָה|rebellion|Deu.19.16|n
עֹשָׂה|making|Deu.20.20|o
יִקָּחֶנָּה|he will take her|Deu.20.7|a
יֹאכֵלוּן|they will eat|Deu.18.1|a
וּבְבָתֵּיהֶם|and in their houses|Deu.19.1|n
אֲצַוֶּנּוּ|I will command him|Deu.18.18|a
צִוִּיתִיו|I commanded him|Deu.18.20|a
וְשָׁמָעְתָּ|and you will hear|Deu.17.4|a
יִשְׁמָעוּ|they listen|Deu.18.14|a
עֵינֶךָ|your eye|Deu.19.21|n
וְעֵינֵינוּ|and our eyes|Deu.21.7|n
וְשָׁלְחוּ|and they will send|Deu.19.12|a
הַמַּעַלְךָ|who brought you up|Deu.20.1|o
וְיָשַׁבְתָּה|and you will dwell|Deu.17.14|a
כְּשִׁבְתּוֹ|when he sits|Deu.17.18|o
כְּקָרָבְכֶם|when you draw near|Deu.20.2|o
בְּעָרֵיהֶם|in their cities|Deu.19.1|n
אָשִׂימָה|let me appoint|Deu.17.14|o
שׂוֹם|indeed|Deu.17.15|o
וְקַמְתָּ|and you will arise|Deu.17.8|a
וּפָקְדוּ|and they will appoint|Deu.20.9|a
פִּיהֶם|their mouth|Deu.21.5|n
הַשָּׁלֹשׁ|the three|Deu.19.9|n
וַעֲבָדוּךָ|and they will serve you|Deu.20.11|a
עֻבַּד|it has been worked|Deu.21.3|a
יֵעָבֵד|it is tilled|Deu.21.4|a
עֵצָהּ|its tree|Deu.20.19|n
מוֹרִישׁ|about to dispossess|Deu.18.12|o
מִקִּרְבְּךָ|from your midst|Deu.18.15|n
תְּחַיֶּה|you will let live|Deu.20.16|a
צְבָאוֹת|armies|Deu.20.9|n
הָעֹמְדִים|who stand|Deu.18.7|o
וְעָמְדוּ|and they will stand|Deu.19.17|a
כַּפֵּר|make atonement|Deu.21.8|a
וְנִכַּפֵּר|and it will be atoned for|Deu.21.8|a
וְנַחֲלָתוֹ|and his inheritance|Deu.18.1|n
בְּנַחֲלָתְךָ|in your inheritance|Deu.19.14|n
סְבִיבֹתָי|around me|Deu.17.14|n
הַזֶּבַח|the sacrifice|Deu.18.3|n
וַחֲטָאתֶם|and you will sin|Deu.20.18|a
וְכָרָתָּ|and you will cut down|Deu.20.20|a
לָנֶגַע|and wound|Deu.17.8|n
הַרְבּוֹת|to increase|Deu.17.16|o
אֹסֵף|me repeat|Deu.18.16|a
וְיָסַפְתָּ|and you will add|Deu.19.9|a
יֹסִפוּ|they will repeat|Deu.19.20|a
וְיָסְפוּ|and they will repeat|Deu.20.8|a
וְהֻגַּד|and it will be told|Deu.17.4|a
וְהִגִּידוּ|and they will tell|Deu.17.9|a
סוּר|to turn aside|Deu.17.20|o
הַלֵּבָב|heart|Deu.20.8|n
כִּלְבָבוֹ|like his heart|Deu.20.8|n
עָנָה|he has testified|Deu.19.18|a
תַּעַנְךָ|it will answer you|Deu.20.11|a
רוּם|to be high|Deu.17.20|o`,
`וְכָל|and all|Deu.21.21|n
שֵׁם|the name of|Deu.25.6|n
שְׁנַיִם|two|Deu.21.17|n
אִשְׁתּוֹ|his wife|Deu.24.5|n
מִמִּצְרָיִם|from Egypt|Deu.25.17|p
לְאִשָּׁה|to a wife|Deu.21.11|n
אֹכֶל|food|Deu.23.20|n
הָעֵץ|the tree|Deu.21.23|n
עֶבֶד|a slave|Deu.24.18|n
גֵּר|a stranger|Deu.24.17|n
הָרָע|the evil|Deu.21.21|o
נֶדֶר|a vow|Deu.23.22|n
וְכֵן|and thus|Deu.22.3|o
רַגְלוֹ|his foot|Deu.25.9|n
לָאִישׁ|to the man|Deu.25.9|n
וּבִעַרְתָּ|and you will remove|Deu.21.21|a
וְזָכַרְתָּ|and you will remember|Deu.24.18|a
מִיִּשְׂרָאֵל|from Yisrael|Deu.25.6|p
מְאוּמָה|anything|Deu.24.10|n
הָאַחֲרוֹן|latter|Deu.24.3|o
תָּשִׂים|you will put|Deu.22.8|a
אָבוֹת|parents|Deu.24.16|n
תּוֹךְ|the middle of|Deu.21.12|n
קָרוֹב|near|Deu.22.2|o
נֶשֶׁךְ|the interest of|Deu.23.20|n
דָּמִים|blood|Deu.22.8|n
תִּבְנֶה|you will build|Deu.22.8|a
הַבְּכֹר|the firstborn|Deu.21.16|n
הַבָּנִים|the young ones|Deu.22.6|n
מִבֵּיתוֹ|from his house|Deu.24.1|n
גְּדוֹלָה|large|Deu.25.13|o
תַּשִּׁיךְ|you will charge interest|Deu.23.20|a
עָנִי|poor|Deu.24.12|o
יְבִמְתּוֹ|his brother’s wife|Deu.25.7|n
בְּיָדָהּ|in her hand|Deu.24.1|n
שְׂנוּאָה|hated|Deu.21.15|o
יָדֶיךָ|your hands|Deu.24.19|n
צִוִּיתִם|I commanded them|Deu.24.8|a
בַּחוּץ|on the outside|Deu.24.11|n
יָתוֹם|a fatherless one|Deu.24.17|n
חֲדָשָׁה|new|Deu.24.5|o
לְקַחְתָּהּ|to take her|Deu.24.4|o
בְּצֵאתְכֶם|when you came out|Deu.24.9|o
וְשִׁלְּחָהּ|and he will send her away|Deu.24.1|a
הָאֵם|the mother|Deu.22.6|n
יֹסִיף|he will increase|Deu.25.3|a
הָאֲהוּבָה|the loved|Deu.21.15|o
הַשְּׂנוּאָה|the hated|Deu.21.16|o
שִׂמְלַת|the clothing of|Deu.21.13|n
יוֹרוּ|they will instruct|Deu.24.8|a
וָצֶדֶק|and righteousness|Deu.25.15|n
הָרָשָׁע|the guilty|Deu.25.1|n
וְהִתְעַלַּמְתָּ|and you will hide yourself|Deu.22.1|a
אֵיפָה|a measure|Deu.25.14|n
גֶּבֶר|a man|Deu.22.5|n
שְׁלֵמָה|full|Deu.25.15|o
הַעֲבוֹט|the pledge|Deu.24.11|n
כְּרִיתֻת|divorce|Deu.24.1|n
מֵעָלֶיהָ|from on her|Deu.21.13|o
אִמָּהּ|her mother|Deu.21.13|n
וּמְכָרוֹ|and he will sell him|Deu.24.7|a
תָּנִיף|you will wield|Deu.23.26|a
הַצַּדִּיק|the righteous|Deu.25.1|o
תִּבְצֹר|you will gather grapes|Deu.24.21|a
צֶמֶר|wool|Deu.22.11|n
זֵכֶר|the remembrance of|Deu.25.19|n
שַׁעַטְנֵז|mixed stuff|Deu.22.11|n
וְאֵלָיו|and to it|Deu.24.15|o
בְּנֵנוּ|our son|Deu.21.20|n
וּנְתָנוֹ|and he will give him|Deu.21.10|a
בְּפָנָיו|in his face|Deu.25.9|n
וַהֲבֵאתָהּ|and you will bring her|Deu.21.12|a
אִיש|anyone|Deu.24.16|n
וְהָאַחַת|and the one|Deu.21.15|n
לְקַחְתּוֹ|to fetch it|Deu.24.19|o
וּלְקָחָהּ|and he will take her|Deu.25.5|a
וְהוֹצִיאוּ|and they will bring out|Deu.21.19|a
וְהָלְכָה|and she will go|Deu.24.2|a
וְהוּמָת|and he will be put to death|Deu.21.22|a
וּלְךָ|and to you|Deu.24.13|o
וּלְאָחִיךָ|and to your countryman|Deu.23.21|n
לְנַפְשָׁהּ|for her self|Deu.21.14|n
וְשִׁלַּחְתָּהּ|and you will let her go|Deu.21.14|a
שַׁלֵּחַ|certainly|Deu.22.7|o
שִׁלְּחָהּ|he sent her away|Deu.24.4|a
וְעָלְתָה|and she will go up|Deu.25.7|a
וְיָשְׁבָה|and she will dwell|Deu.21.13|a
אַחַרֶיךָ|behind you|Deu.25.18|o
וְקָרְאוּ|and they will summon|Deu.25.8|a
וְנִקְרָא|and it will be called|Deu.25.10|a
תְּשִׁיבֵם|you will return them|Deu.22.1|a
וַהֲשֵׁבֹתוֹ|and you will return it|Deu.22.2|a
יְדַעְתּוֹ|you know him|Deu.22.2|a
וּבֵרֲכֶךָּ|and he will bless you|Deu.24.13|a
וּמְצָאתָהּ|and you will find it|Deu.22.3|a
בְּשָׂדֶךָ|in your field|Deu.24.19|n
הֻטַּמָּאָה|she has been declared impure|Deu.24.4|a
הַזֶּרַע|the seed|Deu.22.9|n
וּבְקוֹל|and to the voice of|Deu.21.18|n
בְּקֹלֵנוּ|to our voice|Deu.21.20|n
כֶּלְיְךָ|your vessel|Deu.23.25|n
יַכֶּנּוּ|he will strike him|Deu.25.3|a
לְהַכֹּתוֹ|to strike him|Deu.25.3|o
תִּקְדַּשׁ|it should be set apart|Deu.22.9|a
תַּחֲטִיא|you will cause to sin|Deu.24.4|a
מִגֵּרְךָ|one of your stranger|Deu.24.14|n
בְּנֶגַע|to the plague of|Deu.24.8|n
וְהָאֵם|and the mother|Deu.22.6|n
תִּשְׁכַּב|you will lie down|Deu.24.12|a
נֹפְלִים|falling|Deu.22.4|o
וְהִפִּילוֹ|and he will make lie him down|Deu.25.2|a
הַשַּׁעְרָה|to the gate|Deu.25.7|n
וְהֵסִירָה|and she will remove|Deu.21.13|a
בְּשׁוֹר|with an ox|Deu.22.10|n
וַאֲסַפְתּוֹ|and you will gather it|Deu.22.2|a
בְּמִסְפָּר|by number|Deu.25.2|n`,
`כִּי|for|Deu.27.20|o
הָעָם|the people|Deu.27.1|n
בְּכָל|in all|Deu.26.11|n
שָׁמָּה|to there|Deu.28.21|o
וְעַד|and to|Deu.28.35|o
נְחֹשֶׁת|bronze|Deu.28.23|n
נִשְׁבַּע|he swore|Deu.26.3|a
כְּכֹל|according to all|Deu.26.14|n
אָרוּר|cursed|Deu.27.15|o
לְכֹל|to all|Deu.28.25|n
דָּם|blood|Deu.27.25|n
אֹתָנוּ|us|Deu.26.6|o
גּוֹיִם|nations|Deu.28.12|n
זֶרַע|seed|Deu.28.38|n
אֹיְבֶיךָ|your enemies|Deu.28.7|o
לַאֲבֹתֶיךָ|to your ancestors|Deu.28.11|n
מְצַוֶּה|commanding|Deu.27.1|o
וּבָנוֹת|and daughters|Deu.28.41|n
קָדֹשׁ|holy|Deu.26.19|o
רָע|bad|Deu.28.35|o
עַמְּךָ|your people|Deu.26.15|n
חֶשְׁבּוֹן|Cheshbon|Deu.29.6|p
חַיֶּיךָ|your life|Deu.28.66|n
לְעַם|a people of|Deu.26.18|n
שָׁמַעְתָּ|you have listened|Deu.28.62|a
רָאוּ|they saw|Deu.29.2|a
שֹׁכֵב|lies|Deu.27.20|o
רְאִיתֶם|you have seen|Deu.29.1|a
לְשַׁכֵּן|to cause to dwell|Deu.26.2|o
וְיוֹסֵף|and Yosef|Deu.27.12|p
צֹאנְךָ|your flock|Deu.28.31|n
נָקִי|innocent|Deu.27.25|o
מִמֶּךָּ|from you|Deu.28.10|o
בַּדָּרֶךְ|on the way|Deu.27.18|n
קְצֵה|the end of|Deu.28.64|n
מִשְׁלַח|the undertaking of|Deu.28.8|n
אֲחֹתוֹ|his sister|Deu.27.22|n
וְלָאַלְמָנָה|and to the widow|Deu.26.12|n
לַיָּתוֹם|to the fatherless one|Deu.26.12|n
לַעֲבָדִים|to slaves|Deu.28.68|n
לַגֵּר|to the stranger|Deu.26.12|n
בָּעִיר|in the city|Deu.28.3|n
בִּדְרָכָיו|in his ways|Deu.26.17|n
וּדְבַשׁ|and honey|Deu.27.3|n
עֲלֵיהֶן|on them|Deu.27.3|o
יְדֵי|the hands of|Deu.27.15|n
וּשְׂמֹאול|and left|Deu.28.14|n
וּבָאוּ|and they will come|Deu.28.2|a
יַכְּכָה|he will strike you|Deu.28.22|a
הִשָּׁמְדָךְ|being destroyed you|Deu.28.24|o
נָתַתָּה|you have given|Deu.26.10|a
וְעָבַדְתָּ|and you will serve|Deu.28.36|a
וַיָּגָר|and he sojourned|Deu.26.5|a
אֲלָפֶיךָ|your cattle|Deu.28.4|n
אֹתָךְ|you|Deu.28.48|o
גּוֹיֵי|the nations of|Deu.28.1|n
וְאִמּוֹ|and his mother|Deu.27.16|n
נְטוּיָה|outstretched|Deu.26.8|o
וָאָבֶן|and stone|Deu.28.36|n
מְעָט|fewness|Deu.26.5|n
בָּאתִי|I have come|Deu.26.3|a
יֵצְאוּ|they will come out|Deu.28.7|a
וּבָרוּךְ|and blessed|Deu.28.3|o
הַגְּדֹלִים|great|Deu.29.2|o
הָאֹתֹת|the signs|Deu.29.2|n
הַקְּלָלָה|the curse|Deu.27.13|n
תִּטַּע|you will plant|Deu.28.30|a
לְבָרֵךְ|to bless|Deu.27.12|o
וְנַפְתָּלִי|and Naftali|Deu.27.13|p
וְשֵׁכָר|and strong drink|Deu.29.5|n
שֹׁחַד|a bribe|Deu.27.25|n
וּנְתָנְךָ|and he will set you|Deu.28.1|a
צִוִּיתָנִי|you have commanded me|Deu.26.13|a
וּבְשִׁבְעָה|and in seven|Deu.28.7|n
בְּעָבְרְכֶם|when you have passed over|Deu.27.4|o
דְּרָכִים|directions|Deu.28.7|n
גְּדֹלוֹת|large|Deu.27.2|o
וְיָרְאוּ|and they will be afraid|Deu.28.10|a
רַגְלֶךָ|your foot|Deu.28.65|n
הִגַּדְתִּי|I declare|Deu.26.3|a
לֵבָב|heart|Deu.28.28|n
לְאֹיְבֶיךָ|to your enemies|Deu.28.31|o
וְאָרוּר|and cursed|Deu.28.16|o
וְכָתַבְתָּ|and you will write|Deu.27.3|a
בִּעַרְתִּי|I have removed|Deu.26.13|a
וּרְדָפוּךָ|and they will pursue you|Deu.28.22|a
וְהִשִּׂיגוּךָ|and they will overtake you|Deu.28.15|a
לְהֵרָפֵא|to be healed|Deu.28.27|o
הַקְּלָלוֹת|the curses|Deu.28.15|n
בִּשְׁחִין|with the boil of|Deu.28.27|n
וְהֵצַר|and it will lay siege|Deu.28.52|a
מוֹשִׁיעַ|a deliverer|Deu.28.29|o
עָשׁוּק|oppressed|Deu.28.29|o
בַּסָּתֶר|in secrecy|Deu.27.15|n
וְעַשְׁתְּרוֹת|and the young ones of|Deu.28.4|n
טַנְאֲךָ|your basket|Deu.28.5|n
וּמִשְׁאַרְתֶּךָ|and your kneading trough|Deu.28.5|n
לְזָנָב|into tail|Deu.28.13|n
וְשַׂדְתָּ|and you will whitewash|Deu.27.2|a
בַּשִּׂיד|with lime|Deu.27.2|n
וְלַעֲשׂוֹת|and to do|Deu.28.13|o
מֵאַרְצְךָ|from your land|Deu.26.2|n
אַרְצֶךָ|your land|Deu.28.52|n
וַנִּקַּח|and we took|Deu.29.7|a
מִיָּדֶךָ|from your hand|Deu.26.4|n
וּשְׁמַע|and listen|Deu.27.9|a
תּוֹלִיד|you will father|Deu.28.41|a
רֹאשְׁךָ|your head|Deu.28.23|n
תַּעַבְרוּ|you will pass over|Deu.27.2|a
לְהַכּוֹת|to strike down|Deu.27.25|o
וּבַגּוֹיִם|and among the nations|Deu.28.65|n
תָּסוּר|you will turn aside|Deu.28.14|a
וּבָנִיתָ|and you will build|Deu.27.5|a
וְלַחֲצִי|and to half of|Deu.29.7|n
וְנִשְׁאַרְתֶּם|and you will be left|Deu.28.62|a
יִפְתַּח|he will open|Deu.28.12|a
וּזְבוּלֻן|and Zevulun|Deu.27.13|p
וְאַלְמָנָה|and a widow|Deu.27.19|n
וְהַמֹּפְתִים|and the wonders|Deu.29.2|n
קָשָׁה|hard|Deu.26.6|o
צַוָּארֶךָ|your neck|Deu.28.48|n
בָּלְתָה|it wore out|Deu.29.4|a
מָנוֹחַ|a resting place|Deu.28.65|n
מֵעֲלֵיכֶם|from on you|Deu.29.4|o
הֶאֱמַרְתָּ|you have declared|Deu.26.17|a
הֶאֱמִירְךָ|he has declared you|Deu.26.18|a
וְלִהְיֹתְךָ|and to be you|Deu.26.19|o
נִהְיֵיתָ|you have become|Deu.27.9|a
וּלְתִתְּךָ|and to set you|Deu.26.19|o
יִתֶּנְךָ|he will make you|Deu.28.25|a
נְתֻנוֹת|given|Deu.28.31|o
וַנִּתְּנָהּ|and we gave it|Deu.29.7|a
וַיְבִאֵנוּ|and he brought us|Deu.26.9|a
וַתָּבֹאוּ|and you came|Deu.29.6|a
עַמֵּי|the peoples of|Deu.28.10|n
לִרְאֹתָהּ|to see it|Deu.28.68|o
וַיּוֹצִאֵנוּ|and he brought us out|Deu.26.8|a
וּלְבֵיתֶךָ|and to your household|Deu.26.11|n
יוֹלֵךְ|he will lead|Deu.28.36|a
יְצַו|he will command|Deu.28.8|a
וְלִשְׁמֹעַ|and to listen|Deu.26.17|o
וְעֵינֶיךָ|and your eyes|Deu.28.32|n
וְעֵינַיִם|and eyes|Deu.29.3|n
קָדְשְׁךָ|your holiness|Deu.26.15|n
וְהַעֲלִיתָ|and you will offer up|Deu.27.6|a
יַעְלֵם|he will bring them up|Deu.28.61|a
וֶהֱשִׁיבְךָ|and he will make return you|Deu.28.68|a
יָדָעְתָּ|you have known|Deu.28.33|a
תֵּדְעוּ|you may know|Deu.29.5|a
עוֹלֹת|burnt offerings|Deu.27.6|n
הַקָּמִים|who will arise|Deu.28.7|o
יְקִימְךָ|he will establish you|Deu.28.9|a
וּבָרֵךְ|and bless|Deu.26.15|a
תַּחְתֶּיךָ|under you|Deu.28.23|n
בְּחַיֶּיךָ|in your life|Deu.28.66|n
בְּעָבְרֶךָ|when you passing over|Deu.27.3|o
דְּרָכֶיךָ|your ways|Deu.28.29|n
וְעָבָדְתָּ|and you will labor|Deu.28.39|a
עָבַדְתָּ|you have served|Deu.28.47|a
וּבְזַרְעֲךָ|and among your offspring|Deu.28.46|n
עֵצְךָ|your tree|Deu.28.42|n
בְּהַמְתְּךָ|your livestock|Deu.28.11|n
וּלְבֶהֱמַת|and for the animal of|Deu.28.26|n
גָּדֹל|great|Deu.26.8|o
מַלְכְּךָ|your king|Deu.28.36|n
שָׁמֶיךָ|your heavens|Deu.28.23|n
וַנַּכֵּם|and we defeated them|Deu.29.6|a
רֶדֶת|come down|Deu.28.52|o
בְּטָמֵא|impure|Deu.26.14|o
וּלְהַרְבּוֹת|and to increase|Deu.28.63|o
מִצְוָתְךָ|your commandment|Deu.26.13|n
מִמִּצְוֹתֶיךָ|any of your commandments|Deu.26.13|n
רַגְלְךָ|your foot|Deu.28.35|n
מַעְלָה|up -wards|Deu.28.43|o
מָעְלָה|up -wards|Deu.28.43|o
מִכַּף|from the sole of|Deu.28.35|n
תֹּסִיף|you will repeat|Deu.28.68|a
לְזָקֵן|for an old|Deu.28.50|o
תֶּאֱסֹף|you will gather|Deu.28.38|a
שְׁתִיתֶם|you drank|Deu.29.5|a
וְעָנִיתָ|and you will answer|Deu.26.5|a
כַּלֹּתוֹ|he has destroyed|Deu.28.21|o`,
`הָאֵלֶּה|these|Deu.30.1|o
בָּאָרֶץ|in the land|Deu.30.16|n
אֲבֹתָם|their ancestors|Deu.29.24|n
לַעֲבֹד|to serve|Deu.29.17|o
וַיֵּלְכוּ|and they went|Deu.29.25|a
לְיִצְחָק|to Yitzchak|Deu.29.12|p
הָהֵם|those|Deu.29.17|o
וְאָמְרוּ|and they will say|Deu.29.23|a
נַפְשֶׁךָ|your being|Deu.30.2|n
בְּנֵיכֶם|your children|Deu.29.21|n
הַחַיִּים|life|Deu.30.15|n
כָּרַת|he made|Deu.29.24|a
מֵעֵבֶר|from other side|Deu.30.13|n
כָּכָה|thus|Deu.29.23|o
הַגָּדוֹל|great|Deu.29.23|o
וְשָׁב|and he will return|Deu.30.3|a
לְאַהֲבָה|to love|Deu.30.6|o
וְשָׁמַעְתָּ|and you will listen|Deu.30.2|a
לְהָבִיא|to bring|Deu.29.26|o
יְדַעְתֶּם|you know|Deu.29.15|a
תָּשׁוּב|you will return|Deu.30.10|a
וְכַאֲשֶׁר|and just as|Deu.29.12|o
הַכְּתוּבָה|that is written|Deu.29.19|o
עָבַרְנוּ|we passed|Deu.29.15|a
וּבִפְרִי|and in the fruit of|Deu.30.9|n
וְלִשְׁמֹר|and to keep|Deu.30.16|o
בַּסֵּפֶר|in the book|Deu.29.19|n
וְגֵרְךָ|and your stranger|Deu.29.10|n
כֹּרֵת|making|Deu.29.11|o
הָאָלָה|the oath|Deu.29.13|n
וְרָאוּ|and they will see|Deu.29.21|a
מֵימֶיךָ|your water|Deu.29.10|n
תִּחְיֶה|you may live|Deu.30.19|a
וְהַקְּלָלָה|and the curse|Deu.30.1|n
מַכּוֹת|the plagues of|Deu.29.21|n
כֻּלְּכֶם|all of you|Deu.29.9|n
וַעֲבַדְתָּם|and you will serve them|Deu.30.17|a
בְּהֶמְתְּךָ|your livestock|Deu.30.9|n
לְטוֹב|for good|Deu.30.9|o
וְנַעֲשֶׂנָּה|so we may do it|Deu.30.12|o
וְיִקָּחֶהָ|so he may fetch it|Deu.30.12|o
וְיַשְׁמִעֵנוּ|so he may make hear us|Deu.30.12|o
וֶהֱבִיאֲךָ|and he will bring you|Deu.30.5|a
עִמָּהֶם|with them|Deu.29.16|o
וַהֲשֵׁבֹתָ|and you will bring back|Deu.30.1|a
יְדָעוּם|they had known them|Deu.29.25|a
בְּפִיךָ|in your mouth|Deu.30.14|n
אַדְמָתָם|their land|Deu.29.27|n
לְרָעָה|for harm|Deu.29.20|n
וָאֶבֶן|and stone|Deu.29.16|n
לְטוֹבָה|to good|Deu.30.9|n
לִבִּי|my heart|Deu.29.18|n
הָאַף|the anger|Deu.29.23|n
בִּפְרִי|in the fruit of|Deu.30.9|n
תַּאֲרִיכֻן|you will prolong|Deu.30.18|a
וְנִדַּחְתָּ|and you will be drawn aside|Deu.30.17|a
הַעִידֹתִי|I call as witnesses|Deu.30.19|a
שָׂשׂ|he rejoiced|Deu.30.9|a
גָּפְרִית|sulfur|Deu.29.22|n
אַרְצָהּ|its land|Deu.29.22|n
מֵאֲבֹתֶיךָ|more than your ancestors|Deu.30.5|n
וַתִּרְאוּ|and you saw|Deu.29.16|a
יִקָּחֶךָ|he will bring you|Deu.30.4|a
בְּהוֹצִיאוֹ|when he brought out|Deu.29.24|o
תִּשְׁמָע|you will listen|Deu.30.17|a
יָשַׁבְנוּ|we dwelt|Deu.29.15|a
מֵאַחֲרֵיכֶם|from after you|Deu.29.21|o
מִשְׁפָּחָה|a clan|Deu.29.17|n
וְהִתְבָּרֵךְ|and he will bless himself|Deu.29.18|a
בַּחַיִּים|life|Deu.30.19|n
לְעָבְרְךָ|to pass on you|Deu.29.11|o
וַיַּעַבְדוּ|and they served|Deu.29.25|a
וְזַרְעֶךָ|and your offspring|Deu.30.19|n
עֵצֶיךָ|your wood|Deu.29.10|n
מַחֲנֶיךָ|your camps|Deu.29.10|n
וְחָיִיתָ|and you will live|Deu.30.16|a
לְבַדְּכֶם|to alone you|Deu.29.13|n
לַיָּם|of the sea|Deu.30.13|n
בִּבְרִית|in the covenant of|Deu.29.11|n
וְהִרְבְּךָ|and he will make you great|Deu.30.5|a
וְרָבִיתָ|and you will increase|Deu.30.16|a
בִּלְבָבוֹ|in his heart|Deu.29.18|n
וּבִלְבָבְךָ|and in your heart|Deu.30.14|n
זִקְנֵיכֶם|your elders|Deu.29.9|o
בְּאַפּוֹ|in his anger|Deu.29.22|n
בְּאַף|in anger|Deu.29.27|n`,
`לְמַעַן|so that|Deu.31.12|o
הַיַּרְדֵּן|the Yarden|Deu.31.2|p
הַתּוֹרָה|the law|Deu.31.9|n
וַעֲשִׂיתֶם|and you will do|Deu.31.5|a
הַכֹּהֲנִים|the kohanim|Deu.31.9|n
וְאָמַר|and it will say|Deu.31.17|a
בַּמָּקוֹם|in the place|Deu.31.11|n
תָּבוֹא|you will go|Deu.31.7|a
מִפְּנֵיהֶם|of them|Deu.31.6|n
וּלְמַעַן|and so that|Deu.31.12|o
כְּכָל|according to all|Deu.31.5|n
וְאָכַל|and it will eat|Deu.31.20|a
הַשִּׁירָה|the song|Deu.31.19|n
אֶהְיֶה|I will be|Deu.31.23|a
יָדְעוּ|they have known|Deu.31.13|a
בְּטֶרֶם|before|Deu.31.21|o
רָעוֹת|calamities|Deu.31.17|n
הָרַע|the evil|Deu.31.29|o
מוֹתִי|my death|Deu.31.27|n
לְעֵד|a witness|Deu.31.19|n
וּנְתָנָם|and he will deliver them up|Deu.31.5|a
צִוִּיתִי|I have commanded|Deu.31.5|a
רַבּוֹת|many|Deu.31.17|o
וְחָרָה|and it will burn|Deu.31.17|a
וְהֵפֵר|and it will break|Deu.31.16|a
וַאֲדַבְּרָה|and let me speak|Deu.31.28|o
תִּירְאוּ|you be afraid|Deu.31.6|a
וְעָנְתָה|and it will testify|Deu.31.21|a
חֲזַק|be strong|Deu.31.7|a
הַסֻּכּוֹת|the booths|Deu.31.10|n
יַרְפְּךָ|he will abandon you|Deu.31.6|a
הַשְּׁמִטָּה|the remission|Deu.31.10|n
וְסַרְתֶּם|and you will turn aside|Deu.31.29|a
לְהַכְעִיסוֹ|to provoke to anger him|Deu.31.29|o
וֶאֱמָץ|and be bold|Deu.31.7|a
וְצָרוֹת|and troubles|Deu.31.17|n
לַאֲבֹתָיו|to its ancestors|Deu.31.20|n
וְהַנָּשִׁים|and the women|Deu.31.12|n
הִנְּךָ|here you|Deu.31.16|o
וַעֲבָדוּם|and they will serve them|Deu.31.20|a
וִירִשְׁתָּם|and you will dispossess them|Deu.31.3|a
יִבְחָר|he will choose|Deu.31.11|a
הִשְׁמִיד|he destroyed|Deu.31.4|a
וְהַטַּף|and the little one|Deu.31.12|n
בְּחַג|at the festival of|Deu.31.10|n
הַקְהֵל|assemble|Deu.31.12|a
תַּעַרְצוּ|you be terrified|Deu.31.6|a
הֱיִתֶם|you have been|Deu.31.27|a
וּלְאַרְצָם|and to their land|Deu.31.4|n
וַיִּתְּנָהּ|and he gave it|Deu.31.9|a
וְלָבוֹא|and to come|Deu.31.2|o
יְדֵיכֶם|your hands|Deu.31.29|n
לָצֵאת|to go out|Deu.31.2|o
וַאֲצַוֶּנּוּ|so I may commission him|Deu.31.14|o
קָרְבוּ|they have drawn near|Deu.31.14|a
קְרָא|summon|Deu.31.14|a
הַנֹּשְׂאִים|who carry|Deu.31.9|o
בְּמֹעֵד|at the appointed time of|Deu.31.10|n
שִׂימָהּ|put it|Deu.31.19|a
בְּפִיהֶם|in their mouth|Deu.31.19|n
מִפִּי|from the mouth of|Deu.31.21|n
וּמְצָאֻהוּ|and they will come upon it|Deu.31.17|a
מְצָאוּנִי|have they come upon me|Deu.31.17|a
תִּמְצֶאןָ|they will come upon|Deu.31.21|a
בְּקִרְבִּי|in my midst|Deu.31.17|n
הָרָעוֹת|the calamities|Deu.31.17|n
בְּעוֹדֶנִּי|when I still|Deu.31.27|o
נִשְׁבָּעְתִּי|I swore|Deu.31.21|a
בְּמַעֲשֵׂה|by the work of|Deu.31.29|n`,
`לָךְ|to you|Deu.32.7|o
בָּשָׂר|flesh|Deu.32.42|n
עִמּוֹ|with him|Deu.32.12|o
בָּהָר|on the mountain|Deu.32.50|n
כְּנַעַן|Kenaan|Deu.32.49|p
סְדֹם|Sedom|Deu.32.32|p
נַחֲלָתוֹ|his inheritance|Deu.32.9|n
יָד|hand|Deu.32.36|n
פָּנַי|my face|Deu.32.20|n
עֲלֵה|go up|Deu.32.49|a
גּוֹי|a nation|Deu.32.28|n
רָעָב|famine|Deu.32.24|n
מִשְׁפָּט|justice|Deu.32.4|n
וַיְכַל|and he finished|Deu.32.45|a
וְשֶׁמֶן|and oil|Deu.32.13|n
מִנֶּגֶד|from before|Deu.32.52|o
דּוֹר|a generation|Deu.32.5|n
צוּר|rock|Deu.32.13|n
חֲמַת|the venom of|Deu.32.24|n
שִׂימוּ|set|Deu.32.46|a
בָּדָד|alone|Deu.32.12|n
צוּרָם|their rock|Deu.32.30|n
חִצַּי|my arrows|Deu.32.23|n
נָקָם|vengeance|Deu.32.35|n
נָבָל|foolish|Deu.32.6|o
הָרִים|mountains|Deu.32.22|n
וְאֵילִים|and rams|Deu.32.14|n
חַרְבִּי|my sword|Deu.32.41|n
שְׁאַל|ask|Deu.32.7|a
חָכָם|wise|Deu.32.6|o
חָלָל|slain|Deu.32.42|o
חִטָּה|wheat|Deu.32.14|n
יָדִין|he will judge|Deu.32.36|a
אִמְרָתִי|my speech|Deu.32.2|n
לוּלֵי|if not|Deu.32.27|o
אוֹתִי|me|Deu.32.51|o
עָלֵימוֹ|on them|Deu.32.23|o
וְיֹאמְרוּ|so they may say|Deu.32.7|o
עָשְׂךָ|he made you|Deu.32.6|a
עָשָׂהוּ|he made him|Deu.32.15|a
יְמוֹת|the days of|Deu.32.7|n
יִקָּחֵהוּ|it takes it|Deu.32.11|a
שְׁנוֹת|the years of|Deu.32.7|n
וּשְׁנַיִם|and two|Deu.32.30|n
אָמִית|I put to death|Deu.32.39|a
וּמֻת|and die|Deu.32.50|a
תְּצַוֻּם|you will command them|Deu.32.46|a
וְתִשְׁמַע|and it may hear|Deu.32.1|o
יְלָדְךָ|he fathered you|Deu.32.18|a
עֹלֶה|about to go up|Deu.32.50|o
אֶקְרָא|I will proclaim|Deu.32.3|a
יִשָּׂאֵהוּ|it carries it|Deu.32.11|a
מִדָּם|from blood|Deu.32.42|n
חַיֵּיכֶם|your lives|Deu.32.47|n
יִמְצָאֵהוּ|he found it|Deu.32.10|a
שָׂדָי|field|Deu.32.13|n
מֵאֱנוֹשׁ|from humankind|Deu.32.26|n
מִדְבָּר|wilderness|Deu.32.10|n
בְּהֵמוֹת|animals|Deu.32.24|n
אַדְמָתוֹ|his land|Deu.32.43|n
וַאֲחַיֶּה|and I may restore to life|Deu.32.39|o
בְּגוֹי|by a nation|Deu.32.21|n
בְּמִשְׁפָּט|on judgment|Deu.32.41|n
קִדַּשְׁתֶּם|you honored as holy|Deu.32.51|a
זְבָחֵימוֹ|their sacrifices|Deu.32.38|n
וָדוֹר|and a generation|Deu.32.7|n
וְיַגֵּדְךָ|so he will tell you|Deu.32.7|o
וְאֹיְבֵינוּ|and our enemies|Deu.32.31|o
בְּאַפִּי|by my anger|Deu.32.22|n
יִשְׁתּוּ|they drank|Deu.32.38|a
וְהֵאָסֵף|and be gathered|Deu.32.50|a
לְמִסְפַּר|to the number of|Deu.32.8|n`,
`וְאַתָּה|and you|Deu.33.29|o
הַר|the mountain of|Deu.34.1|n
מִפָּנֶיךָ|from before you|Deu.33.27|n
לְעֵינֵי|to the eyes of|Deu.34.12|n
אֶפְרַיִם|Efrayim|Deu.33.17|p
וּלְכָל|and to all|Deu.34.11|n
יָם|west|Deu.33.23|n
אַרְצוֹ|his land|Deu.33.13|n
וִיהוֹשֻׁעַ|and Yehoshua|Deu.34.9|p
תַּעֲבֹר|you will pass over|Deu.34.4|a
כָּמוֹךָ|like you|Deu.33.29|o
בֵּרַךְ|he blessed|Deu.33.1|a
וִיהִי|and let it be|Deu.33.6|a
לְרֹאשׁ|to the head of|Deu.33.16|n
וּנְחֹשֶׁת|and bronze|Deu.33.25|n
מֵהַר|from the mountain of|Deu.33.2|n
נָבִיא|a prophet|Deu.34.10|n
וּמִמֶּגֶד|and from the excellent gift of|Deu.33.14|n
לָמוֹ|to them|Deu.33.2|o
אֵבֶל|the mourning of|Deu.34.8|n
אָרֶץ|earth|Deu.33.17|n
בְּצֵאתֶךָ|when you going out|Deu.33.18|o
וְשָׁמָּה|and to there|Deu.34.4|o
עֵינוֹ|his eye|Deu.34.7|n
שָׁמֶשׁ|sun|Deu.33.14|n
רֹבֶצֶת|lies|Deu.33.13|o
חֶלְקַת|the portion of|Deu.33.21|n
רְאֵם|a wild ox|Deu.33.17|n
גּוּר|a cub of|Deu.33.22|n
יַמִּים|seas|Deu.33.19|n
וְיִשָּׂשכָר|and Yissachar|Deu.33.18|p
הָאֹמֵר|who said|Deu.33.9|o
הַיָּד|the hand|Deu.34.12|n
תָּחַת|beneath|Deu.33.13|n
וּמְנַשֶּׁה|and Menashe|Deu.34.2|p
בֶּטַח|security|Deu.33.28|n
אַרְיֵה|a lion|Deu.33.22|n
כְּלָבִיא|like a lion|Deu.33.20|n
יְרָחִים|months|Deu.33.14|n
מִבָּנִים|more than sons|Deu.33.24|n
וּכְיָמֶיךָ|and like your days|Deu.33.25|n
כְּמֹשֶׁה|like Moshe|Deu.34.10|p
תְּבִיאֶנּוּ|you will bring him|Deu.33.7|a
תָּבוֹאתָה|may it come|Deu.33.16|a
וַיַּרְאֵהוּ|and he showed him|Deu.34.1|a
הֶרְאִיתִיךָ|I have let see you|Deu.34.4|a
יָמֹת|he die|Deu.33.6|a
בְּאֹהָלֶיךָ|in your tents|Deu.33.18|n
מִזְבְּחֶךָ|your altar|Deu.33.10|n
יִקְרָאוּ|they will summon|Deu.33.19|a
יְדָעוֹ|he knew him|Deu.34.10|a
יָשִׂימוּ|they will put|Deu.33.10|a
שָׁמְרוּ|they kept|Deu.33.9|a
קָמָיו|rise against him|Deu.33.11|o
קָם|he has arisen|Deu.34.10|a
וּמֵרֹאשׁ|and from the top of|Deu.33.15|n
מְבֹרֶכֶת|blessed of|Deu.33.13|o
וּמִתַּחַת|and beneath|Deu.33.27|n
אֵשׁדָּת|the fire of law|Deu.33.2|n
שָׁמָיו|his heavens|Deu.33.28|n
יְחִי|let him live|Deu.33.6|a
מִשְׁפָּטֶיךָ|your judgments|Deu.33.10|n
וּבְרִיתְךָ|and your covenant|Deu.33.9|n
לְרַגְלֶךָ|to your foot|Deu.33.3|n
וְתוֹרָתְךָ|and your law|Deu.33.10|n
בְּאַפֶּךָ|in your nose|Deu.33.10|n
בְּהִתְאַסֵּף|when gathered themselves|Deu.33.5|o`
];
const chumashPhrases = [
`אָרוּר אַתָּה מִכָּל הַבְּהֵמָה|3|cursed/you/more than all/livestock|Gen.3.14
עֵשֶׂב מַזְרִיעַ זֶרַע|2|plant/bears seed/seed|Gen.1.11
אֶת חַוָּה אִשְׁתּוֹ|2|·/Chavah/his wife|Gen.4.1
כִּי הִוא הָיְתָה|2|for/she/she was|Gen.3.20
וּבַבְּהֵמָה וּבְכָל הָאָרֶץ|0|and over the livestock/and over all/the earth|Gen.1.26
הָאִשָּׁה אֲשֶׁר נָתַתָּה עִמָּדִי|2|the woman/whom/you put/with me|Gen.3.12
כִּי תַעֲבֹד אֶת הָאֲדָמָה|1|for/you will till/·/the ground|Gen.4.12
מֵאָדָם עַד בְּהֵמָה|2|from humankind/unto/animal|Gen.6.7
בְּהֵמָה וָרֶמֶשׂ וְחַיְתוֹ אֶרֶץ|2|livestock/and creeping thing/and the animal of/earth|Gen.1.24
וְכָל עֵשֶׂב הַשָּׂדֶה|1|and any/the vegetation of/the field|Gen.2.5
אֶעֱשֶׂהּ לּוֹ עֵזֶר|2|I will make/for him/a helper|Gen.2.18
לְבִלְתִּי הַכּוֹת אֹתוֹ|0|to not/to strike/him|Gen.4.15
אֲשֶׁר בּוֹ נֶפֶשׁ חַיָּה|2|which/in it/life/living|Gen.1.30
וְעוֹף יְעוֹפֵף עַל הָאָרֶץ|3|and bird/let it fly/above/the earth|Gen.1.20
בְּיוֹם אֲכָלְךָ מִמֶּנּוּ|0|on day/eating you/from it|Gen.2.17
וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי|0|and he rested/on the day/seventh|Gen.2.2
וְכָל יֵצֶר מַחְשְׁבֹת לִבּוֹ|0|and every/the inclination of/the thoughts of/his heart|Gen.6.5
כָּל תֹּפֵשׂ כִּנּוֹר|2|every/player of/harp|Gen.4.21
שֶׁבַע וְשִׁבְעִים שָׁנָה|2|seven/and seventy/year|Gen.5.31
וְעֵץ הַחַיִּים בְּתוֹךְ הַגָּן|0|and the tree of/life/in the middle of/the garden|Gen.2.9`,
`מִיַּד כָּל חַיָּה|2|from the hand of/every/animal|Gen.9.5
כַּאֲשֶׁר צִוָּה אֹתוֹ|1|just as/he had commanded/him|Gen.7.16
עַד יְבֹשֶׁת הַמַּיִם|2|until/dried up/the waters|Gen.8.7
וּמִכֹּל הָעוֹף הַטָּהֹר|1|and some of every/bird/clean|Gen.8.20
נִבְקְעוּ כָּל מַעְיְנֹת תְּהוֹם רַבָּה|2|they were split open/all/the springs of/deep/great|Gen.7.11
אֶת חָם וְאֶת יָפֶת|3|·/Cham/·/Yefet|Gen.6.10
וַתָּבֹא אֵלָיו הַיּוֹנָה לְעֵת עֶרֶב|2|and it came/to him/the dove/to the time of/evening|Gen.8.11
כִּי בְיָמָיו נִפְלְגָה הָאָרֶץ|1|for/in his days/was divided/the earth|Gen.10.25
לְשַׁחֵת כָּל בָּשָׂר|2|to destroy/all/flesh|Gen.6.17
וַהֲקִמֹתִי אֶת בְּרִיתִי|2|and I will establish/·/my covenant|Gen.6.18
הוֹלִיד אֶת לוֹט|2|he fathered/·/Lot|Gen.11.27
מִכֹּל הַבְּהֵמָה הַטְּהוֹרָה|1|of all/the livestock/clean|Gen.7.2
וַיְהִי בְּאַחַת וְשֵׁשׁ מֵאוֹת שָׁנָה|4|and it was/in one/and six/hundred/year|Gen.8.13
וַיּוֹלֶד אֶת אַבְרָם|0|and he fathered/·/Avram|Gen.11.26
עַל פְּנֵי כָל הָאָרֶץ|1|over/the surface of/all/the earth|Gen.11.8
וַיִּהְיוּ בְנֵי נֹחַ|1|and they were/sons of/Noach|Gen.9.18
הַשֹּׁרֵץ עַל הָאָרֶץ|2|which swarms/on/the earth|Gen.7.21
וּבָנָיו וְאִשְׁתּוֹ וּנְשֵׁי בָנָיו|2|and his sons/and his wife/and the wives of/his sons|Gen.8.18
כֹּל אֲשֶׁר יָזְמוּ|2|all/that/they will plan|Gen.11.6
עַל פְּנֵי כָל הָאָרֶץ|3|on/the surface of/all/the earth|Gen.7.3`,
`וַתֵּלֶד הָגָר לְאַבְרָם|2|and she bore/Hagar/to Avram|Gen.16.15
הִנֵּה שִׁפְחָתֵךְ בְּיָדֵךְ|1|there/your maidservant/in your hand|Gen.16.6
לָמָה אָמַרְתָּ אֲחֹתִי הִוא|2|why?/did you say/my sister/she|Gen.12.19
וַיַּרְא אֶת כָּל כִּכַּר הַיַּרְדֵּן|4|and he saw/·/all/the valley of/the Yarden|Gen.13.10
וְהִנֵּה תַנּוּר עָשָׁן וְלַפִּיד אֵשׁ|2|and there/a fire pot of/smoke/and a torch of/fire|Gen.15.17
רַק אֲשֶׁר אָכְלוּ הַנְּעָרִים|3|only/which/they have eaten/the young men|Gen.14.24
וַיֵּרֶד אַבְרָם מִצְרַיְמָה לָגוּר שָׁם|2|and he went down/Avram/to Egypt/to sojourn/there|Gen.12.10
וַיִּתֶּן לוֹ מַעֲשֵׂר|2|and he gave/to him/a tenth|Gen.14.20
וְקָרָאתָ אֶת שְׁמוֹ|2|and you will call/·/his name|Gen.17.19
אִם מִחוּט וְעַד שְׂרוֹךְ נַעַל|3|if/from a thread/and unto/a thong of/a sandal|Gen.14.23
כִּי אִם אֲשֶׁר יֵצֵא מִמֵּעֶיךָ|3|that/except/who/he will come out/from your inward parts|Gen.15.4
לֶךְ לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ|2|go/for yourself/from your land/and from your kindred|Gen.12.1
וְשַׂמְתִּי אֶת זַרְעֲךָ|0|and I will make/·/your offspring|Gen.13.16
וּמִקְנַת כֶּסֶף מִכֹּל בֶּן נֵכָר|4|and a purchase of/silver/from every/son of/foreignness|Gen.17.12
אֶת סְדֹם וְאֶת עֲמֹרָה|1|·/Sedom/·/Amorah|Gen.13.10
וּבֵין זַרְעֲךָ אַחֲרֶיךָ לְדֹרֹתָם|1|and between/your offspring/after you/for their generations|Gen.17.7
וַיַּעְתֵּק מִשָּׁם הָהָרָה|2|and he moved on/from there/to the hill country|Gen.12.8
אֲשֶׁר עָשׂוּ בְחָרָן|1|whom/they had acquired/in Charan|Gen.12.5
וְאֶת כָּל רְכוּשָׁם אֲשֶׁר רָכָשׁוּ|4|·/all/their possession/which/they had accumulated|Gen.12.5
וְהִנֵּה אֵימָה חֲשֵׁכָה גְדֹלָה|1|and there/dread/darkness/great|Gen.15.12`,
`וַיָּרָץ לִקְרָאתָם מִפֶּתַח הָאֹהֶל|0|and he ran/to meet them/from the opening of/the tent|Gen.18.2
כַּאֲשֶׁר צִוָּה אֹתוֹ|1|just as/he had commanded/him|Gen.21.4
וְשָׂרָה שֹׁמַעַת פֶּתַח הָאֹהֶל|0|and Sarah/listening/the opening of/the tent|Gen.18.10
כִּי יָלַדְתִּי בֵן|1|for/I have borne/a son|Gen.21.7
וַיֵּלֶךְ אַבְרָהָם וַיִּקַּח אֶת הָאַיִל|1|and he went/Avraham/and he took/·/the ram|Gen.22.13
יֻקַּח נָא מְעַט מַיִם|0|let it be brought/please/a little of/water|Gen.18.4
וּבֶן הַבָּקָר אֲשֶׁר עָשָׂה|0|and the young one of/the herd/which/he had prepared|Gen.18.8
בְּכֹל אֲשֶׁר אַתָּה|0|in all/that/you|Gen.21.22
אִם תִּשְׁקֹר לִי|1|if/you will deal falsely/to me|Gen.21.23
וְהַעֲלֵהוּ שָׁם לְעֹלָה|0|and offer him up/there/to a burnt offering|Gen.22.2
אֶת הַבְּאֵר הַזֹּאת|1|·/the well/this|Gen.21.30
כִּי לְגוֹי גָּדוֹל|1|for/into a nation/great|Gen.21.18
כִּי עַתָּה יָדַעְתִּי|2|for/now/I know|Gen.22.12
וַיְהִי בָּעֵת הַהִוא|1|and it was/at the time/that|Gen.21.22
וַיְמַהֵר אַבְרָהָם הָאֹהֱלָה|1|and he hurried/Avraham/to the tent|Gen.18.6
וַיֹּאמְרוּ הָאֲנָשִׁים אֶל לוֹט|0|and they said/the men/to/Lot|Gen.19.12
לָמָּה זֶּה צָחֲקָה שָׂרָה לֵאמֹר|3|why?/this/did she laugh/Sarah/saying|Gen.18.13
כִּי שָׁם נִשְׁבְּעוּ|2|for/there/they swore an oath|Gen.21.31
אַחֲרֵי בְלֹתִי הָיְתָה לִּי עֶדְנָה|4|after/I am worn out/has it be?/to me/pleasure|Gen.18.12
חָלִלָה לְּךָ מֵעֲשֹׂת כַּדָּבָר הַזֶּה|3|far be it/to you/from doing/according to the manner/this|Gen.18.25`,
`וְאֵלֶּה תֹּלְדֹת יִשְׁמָעֵאל|2|and these/the accounts of/Yishmael|Gen.25.12
וְאֶת הַצְּמִדִים עַל יְדֵי אֲחֹתוֹ|3|·/the bracelets/on/the hands of/his sister|Gen.24.30
וַיֹּאמֶר לֹא אֹכַל|2|and he said/not/I will eat|Gen.24.33
שָׁמָּה קֻבַּר אַבְרָהָם|1|there/he was buried/Avraham|Gen.25.10
הוּא וְהָאֲנָשִׁים אֲשֶׁר עִמּוֹ|1|he/and the men/who/with him|Gen.24.54
כִּי אֶל אַרְצִי וְאֶל מוֹלַדְתִּי|2|for/to/my land/and to/my kindred|Gen.24.4
יִשְׁלַח מַלְאָכוֹ לְפָנֶיךָ|0|he will send/his angel/before you|Gen.24.7
לֹא תִקַּח אִשָּׁה לִבְנִי|1|not/you must take/a wife/for my son|Gen.24.37
כֹּה דִבֶּר אֵלַי|1|thus/he spoke/to me|Gen.24.30
אִם יֶשְׁךָ נָּא מַצְלִיחַ דַּרְכִּי|4|if/there you/please/making successful/my journey|Gen.24.42
לְעֵינֵי בְנֵי עַמִּי נְתַתִּיהָ לָּךְ|3|to the eyes of/sons of/my people/I give it/to you|Gen.23.11
וַיִּקַּח הָאִישׁ נֶזֶם זָהָב|2|and he took/the man/a ring of/gold|Gen.24.22
וַיֹּאמֶר אֲלֵהֶם אַל תְּאַחֲרוּ אֹתִי|0|and he said/to them/may not/you delay/me|Gen.24.56
גַּם תֶּבֶן גַּם מִסְפּוֹא|1|both/straw/as well as/fodder|Gen.24.25
וְאִם לֹא יִתְּנוּ לָךְ|2|and if/not/they will give/to you|Gen.24.41
אוּלַי לֹא תֹאבֶה הָאִשָּׁה|2|perhaps/not/she will be willing/the woman|Gen.24.5
שְׁנֵי חַיֵּי יִשְׁמָעֵאל|0|the years of/the life of/Yishmael|Gen.25.17
וְאֶת עֶבֶד אַבְרָהָם|2|·/the servant of/Avraham|Gen.24.59
שְׁנֵים עָשָׂר נְשִׂיאִם|2|two/ten/princes|Gen.25.16
לָמָּה תַעֲמֹד בַּחוּץ|2|why?/are you standing/on the outside|Gen.24.31`,
`הֵן עֵשָׂו אָחִי אִישׁ שָׂעִר|2|here/Esav/my brother/a man/hairy|Gen.27.11
עַד אֲשֶׁר תָּשׁוּב|2|until/that/it will turn back|Gen.27.44
וַיִּגַּשׁ יַעֲקֹב אֶל יִצְחָק אָבִיו|3|and he drew near/Yaakov/to/Yitzchak/his father|Gen.27.22
וַיָּבֵא לוֹ יַיִן|2|and he brought/to him/wine|Gen.27.25
וְאֶעֱשֶׂה אֹתָם מַטְעַמִּים לְאָבִיךָ|2|so I may prepare/them/savory food/for your father|Gen.27.9
וְאַחֲרֵי כֵן יָצָא אָחִיו|2|and after/thus/he came out/his brother|Gen.25.26
אֵת כָּל הָאֲרָצֹת|2|·/all/the lands|Gen.26.4
וְעַתָּה שָׂא נָא כֵלֶיךָ|3|and therefore/take up/please/your weapons|Gen.27.3
וַיָּבֹא אֶל אָבִיו|0|and he went/to/his father|Gen.27.18
אֲשֶׁר שָׁמַע אַבְרָהָם|2|that/he listened/Avraham|Gen.26.5
בַּעֲבֻר אֲשֶׁר יְבָרֶכְךָ|0|in order that/this/he may bless you|Gen.27.10
כִּי עָצַמְתָּ מִמֶּנּוּ|1|for/you have become powerful/for us|Gen.26.16
לְרִשְׁתְּךָ אֶת אֶרֶץ מְגֻרֶיךָ|2|to take possession of you/·/the land of/your sojournings|Gen.28.4
וַתֹּאמֶר אִם כֵּן|0|and she said/if/thus|Gen.25.22
וַיַּעַן יִצְחָק אָבִיו|0|and he answered/Yitzchak/his father|Gen.27.39
הִנֵּה שָׁמַעְתִּי אֶת אָבִיךָ|1|here/I have heard/·/your father|Gen.27.6
אַךְ שְׁמַע בְּקֹלִי|2|only/listen/to my voice|Gen.27.13
הוֹלִיד אֶת יִצְחָק|2|he fathered/·/Yitzchak|Gen.25.19
וַיַּעַשׂ לָהֶם מִשְׁתֶּה|2|and he prepared/for them/a feast|Gen.26.30
אַל תֵּרֵד מִצְרָיְמָה|2|may not/you go down/to Egypt|Gen.26.2`,
`וַאֲבִיכֶן הֵתֶל בִּי|1|and your father/he has deceived/me|Gen.31.7
וְאִם כֹּה יֹאמַר|2|and if/thus/he said|Gen.31.8
אֶת פְּנֵי לָבָן|1|·/the face of/Lavan|Gen.31.2
וַיֵּצֵא מֵאֹהֶל לֵאָה|0|and he came out/from the tent of/Leah|Gen.31.33
וְכָל שֶׂה חוּם בַּכְּשָׂבִים|3|and every/sheep/dark/among the lambs|Gen.30.32
הִנֵּה הַגַּל הַזֶּה|1|here/the heap/this|Gen.31.51
עַד אֲשֶׁר יֵאָסְפוּ כָּל הָעֲדָרִים|2|until/that/they will be gathered/all/the flocks|Gen.29.8
וְאִם תִּקַּח נָשִׁים עַל בְּנֹתַי|2|and if/you will take/wives/to/my daughters|Gen.31.50
כִּי מִשַּׁשְׁתָּ אֶת כָּל כֵּלַי|1|that/you have searched/·/all/my things|Gen.31.37
וְהִנֵּה אֵינֶנּוּ עִמּוֹ|1|and there/he not/with him|Gen.31.2
וַתֹּאמֶר אֶל אָבִיהָ|2|and she said/to/her father|Gen.31.35
בְּעֵת יַחֵם הַצֹּאן|2|at time/mated/the flock|Gen.31.10
וַיִּקְרָא לוֹ לָבָן|2|and he called/it/Lavan|Gen.31.47
מָה אֶתֶּן לָךְ|1|what?/will I give/to you|Gen.30.31
וְהִנֵּה רָחֵל בִּתּוֹ|2|and there/Rachel/his daughter|Gen.29.6
בַּת לָבָן אֲחִי אִמּוֹ|1|the daughter of/Lavan/the brother of/his mother|Gen.29.10
לֹא יֵעָשֶׂה כֵן|1|not/it is done/thus|Gen.29.26
וַיֹּאמֶר לָהֶם יַעֲקֹב|0|and he said/to them/Yaakov|Gen.29.4
וַיַּשְׁכֵּם לָבָן בַּבֹּקֶר|2|and he rose early/Lavan/in the morning|Gen.32.1
אֶת צֹאן לָבָן|1|·/the sheep of/Lavan|Gen.29.10`,
`הִנֵּה עַבְדְּךָ יַעֲקֹב|2|there/your servant/Yaakov|Gen.32.21
וַיֵּאָבֵק אִישׁ עִמּוֹ|0|and he wrestled/a man/with him|Gen.32.25
אֶת פְּנֵי הָעִיר|2|with/the face of/the city|Gen.33.18
אֲשֶׁר נָתַתִּי לְאַבְרָהָם וּלְיִצְחָק|2|which/I gave/to Avraham/and to Yitzchak|Gen.35.12
וְאֶת רָחֵל וְאֶת יוֹסֵף|1|·/Rachel/·/Yosef|Gen.33.2
וְהָיָה הַמַּחֲנֶה הַנִּשְׁאָר|0|and it will become/the camp/which remains|Gen.32.9
וַיַּחַץ אֶת הָעָם אֲשֶׁר אִתּוֹ|0|and he divided/·/the people/which/with him|Gen.32.8
שְׁמוֹת בְּנֵי עֵשָׂו|0|the names of/sons of/Esav|Gen.36.10
אֲשֶׁר גָּר שָׁם אַבְרָהָם|3|where/he had sojourned/there/Avraham|Gen.35.27
וַיִּשָּׂא יַעֲקֹב עֵינָיו|1|and he lifted up/Yaakov/his eyes|Gen.33.1
הִוא מַצֶּבֶת קְבֻרַת רָחֵל|1|it/the pillar of/the grave of/Rachel|Gen.35.20
כִּי אִם יִשְׂרָאֵל יִהְיֶה שְׁמֶךָ|3|that/except/Yisrael/it will be/your name|Gen.35.10
וַיִּקְרָא אֶת שְׁמוֹ|0|and he called/·/his name|Gen.35.10
וְאַרְבַּע מֵאוֹת אִישׁ|2|and four/hundred/man|Gen.32.7
וַיָּרָץ עֵשָׂו לִקְרָאתוֹ וַיְחַבְּקֵהוּ|3|and he ran/Esav/to meet him/and he embraced him|Gen.33.4
וַיִּטְמֹן אֹתָם יַעֲקֹב|0|and he hid/them/Yaakov|Gen.35.4
אֲשֶׁר בְּאֶרֶץ כְּנַעַן|2|which/in the land of/Kenaan|Gen.35.6
וַיָּשָׁב בַּיּוֹם הַהוּא עֵשָׂו לְדַרְכּוֹ|3|and he returned/on the day/that/Esav/to his way|Gen.33.16
וַתָּמָת דְּבֹרָה מֵינֶקֶת רִבְקָה|0|and she died/Devorah/the suckling-nurse of/Rivkah|Gen.35.8
וַיְצַו אֹתָם לֵאמֹר|0|and he commanded/them/saying|Gen.32.5`,
`וַיַּפְשִׁיטוּ אֶת יוֹסֵף אֶת כֻּתָּנְתּוֹ|2|and they stripped/·/Yosef/·/his long garment|Gen.37.23
וָאֶתֵּן אֶת הַכּוֹס|0|and I put/·/the cup|Gen.40.11
לְפוֹטִיפַר סְרִיס פַּרְעֹה|0|to Potifar/an official of/Pharaoh|Gen.37.36
כִּי שָׁמַעְתִּי אֹמְרִים|1|for/I heard/saying|Gen.37.17
בְּעוֹד שְׁלֹשֶׁת יָמִים|2|in again/three/days|Gen.40.13
וַיִּתְאַבֵּל עַל בְּנוֹ|2|and he mourned/on/his son|Gen.37.34
כִּי אִם זְכַרְתַּנִי אִתְּךָ|2|that/except/you have remembered me/with you|Gen.40.14
אֵלֶּה תֹּלְדוֹת יַעֲקֹב|1|these/the accounts of/Yaakov|Gen.37.2
וְכֹל אֲשֶׁר הוּא עֹשֶׂה|0|and all/that/he/doing|Gen.39.3
וַיָּשֶׁב אֶת שַׂר הַמַּשְׁקִים|0|and he restored/·/the chief of/the cup bearers|Gen.40.21
אָהַב אֶת יוֹסֵף מִכָּל בָּנָיו|3|he loved/·/Yosef/more than all/his sons|Gen.37.3
אֹכֵל אֹתָם מִן הַסַּל|3|eating/them/from/the basket|Gen.40.17
וַיֹּאמֶר לוֹ יוֹסֵף|2|and he said/to him/Yosef|Gen.40.12
וְאַחַד עָשָׂר כּוֹכָבִים|2|and one/ten/stars|Gen.37.9
כִּי אִם הַלֶּחֶם|2|that/except/the food|Gen.39.6
וַיַּפְקִדֵהוּ עַל בֵּיתוֹ|2|and he appointed him/over/his household|Gen.39.4
כִּי בֶן זְקֻנִים הוּא|2|for/a son of/old age/he|Gen.37.3
כַּאֲשֶׁר בָּא יוֹסֵף|2|just when/he came/Yosef|Gen.37.23
וַיָּשָׁב רְאוּבֵן אֶל הַבּוֹר|1|and he returned/Reuven/to/the pit|Gen.37.29
וְהִנֵּה קָמָה אֲלֻמָּתִי|2|and there/it arose/my sheaf|Gen.37.7`,
`וּלְיוֹסֵף יֻלַּד שְׁנֵי בָנִים|1|and to Yosef/it was born/two/sons|Gen.41.50
אֶת שְׁלוֹם פַּרְעֹה|1|·/the welfare of/Pharaoh|Gen.41.16
וְהִשַּׂגְתָּם וְאָמַרְתָּ אֲלֵהֶם|1|and you will overtake them/and you will say/to them|Gen.44.4
דַּלּוֹת וְרָעוֹת תֹּאַר מְאֹד|2|weak/and displeasing of/form/very|Gen.41.19
וַיִּשְׁלַח פַּרְעֹה וַיִּקְרָא אֶת יוֹסֵף|0|and he sent/Pharaoh/and he summoned/·/Yosef|Gen.41.14
אֹכֶל שְׂדֵה הָעִיר אֲשֶׁר סְבִיבֹתֶיהָ|4|the food of/the field of/the city/which/around it|Gen.41.48
וְלָקַחַת אֹתָנוּ לַעֲבָדִים|2|and to take/us/to slaves|Gen.43.18
וַיֹּאמֶר רְאוּבֵן אֶל אָבִיו לֵאמֹר|3|and he said/Reuven/to/his father/saying|Gen.42.37
עֹלֹת שֶׁבַע פָּרוֹת|2|coming up/seven/cows|Gen.41.18
אֲשֶׁר יִמָּצֵא אִתּוֹ מֵעֲבָדֶיךָ|3|whom/it is found/with him/of your servants|Gen.44.9
וַיִּפְתַּח הָאֶחָד אֶת שַׂקּוֹ|3|and he opened/the one/·/his sack|Gen.42.27
שׁוּבוּ אֶל הָאִישׁ|0|go back/to/the man|Gen.43.13
וַתִּרְעַב כָּל אֶרֶץ מִצְרַיִם|2|and it was hungry/all/the land of/Egypt|Gen.41.55
וַיַּעֲמֹס אִישׁ עַל חֲמֹרוֹ|0|and he loaded/each man/on/his donkey|Gen.44.13
וַיְהִי כַּאֲשֶׁר פָּתַר לָנוּ|0|and it was/just as/he interpreted/for us|Gen.41.13
וּלְהָשִׁיב כַּסְפֵּיהֶם אִישׁ אֶל שַׂקּוֹ|4|and to return/their silver/each/to/his sack|Gen.42.25
עֹלֹת בְּקָנֶה אֶחָד|1|coming up/on a stalk/one|Gen.41.22
וְאַתֶּם לְכוּ הָבִיאוּ|1|and you/go/take|Gen.42.19
רְדוּ שָׁמָּה וְשִׁבְרוּ לָנוּ מִשָּׁם|2|go down/to there/and buy grain/for us/from there|Gen.42.2
וְהַקָּטֹן הַיּוֹם אֶת אָבִינוּ|1|and the young/this day/with/our father|Gen.42.32`,
`כִּי עַבְדְּךָ עָרַב אֶת הַנַּעַר|2|for/your servant/he stood surety for/·/the young man|Gen.44.32
אֲשֶׁר שָׁלַח פַּרְעֹה|1|which/he had sent/Pharaoh|Gen.46.5
לְכֹל הַנִּצָּבִים עָלָיו|0|to all/those standing/with him|Gen.45.1
כִּי מָכְרוּ מִצְרַיִם אִישׁ שָׂדֵהוּ|2|for/they sold/Egypt/everyone/his field|Gen.47.20
בֵּית פַּרְעֹה לֵאמֹר|0|the house of/Pharaoh/saying|Gen.45.16
יֵשְׁבוּ בְּאֶרֶץ גֹּשֶׁן|1|let them dwell/in the land of/Goshen|Gen.47.6
לֹא אַתֶּם שְׁלַחְתֶּם אֹתִי הֵנָּה|2|not/you/you sent/me/hither|Gen.45.8
וַיַּעַל לִקְרַאת יִשְׂרָאֵל אָבִיו|3|and he went up/to meet/Yisrael/his father|Gen.46.29
וְעָזַב אֶת אָבִיו|0|and he will leave/·/his father|Gen.44.22
וְכָל זַרְעוֹ אִתּוֹ|0|and all/his offspring/with him|Gen.46.6
וַתֵּלֶד אֶת אֵלֶּה לְיַעֲקֹב|3|and she bore/·/these/to Yaakov|Gen.46.18
כִּי אֵיךְ אֶעֱלֶה אֶל אָבִי|4|for/how?/will I go up/to/my father|Gen.44.34
אֶת יְמֵי שְׁנֵי חַיֵּי אֲבֹתַי|4|·/the days of/the years of/the lives of/my ancestors|Gen.47.9
כִּי לֹא הֶאֱמִין|2|for/not/he believed|Gen.45.26
וְיֶשׁ בָּם אַנְשֵׁי חַיִל|3|and there/among them/the men of/ability|Gen.47.6
כִּי אַנְשֵׁי מִקְנֶה|1|for/the men of/livestock|Gen.46.32
בְּכָל אֶרֶץ מִצְרָיִם|1|over all/the land of/Egypt|Gen.45.8
אֵלֶּה בְּנֵי לֵאָה|1|these/sons of/Leah|Gen.46.15
וַיִּתֵּן לָהֶם צֵדָה|2|and he gave/to them/provision|Gen.45.21
קְחוּ לָכֶם מֵאֶרֶץ מִצְרַיִם עֲגָלוֹת|2|take/for yourselves/from the land of/Egypt/carts|Gen.45.19`,
`קָבְרוֹ אֶת אָבִיו|2|he had buried/·/his father|Gen.50.14
עַל רֹאשׁ מְנַשֶּׁה|1|on/the head of/Menashe|Gen.48.17
וַיַּעַבְרוּ יְמֵי בְכִיתוֹ|1|and they passed/the days of/his weeping|Gen.50.4
וְהֶעֱלָה אֶתְכֶם מִן הָאָרֶץ הַזֹּאת|0|and he will bring up/you/from/the land/this|Gen.50.24
אֵבֶל כָּבֵד זֶה|0|mourning/heavy/this|Gen.50.11
אָרוּר אַפָּם כִּי עָז|1|cursed/their anger/for/fierce|Gen.49.7
וַיִּבְכּוּ אֹתוֹ מִצְרַיִם|0|and they wept for/him/Egypt|Gen.50.3
אָחִיו הַקָּטֹן יִגְדַּל מִמֶּנּוּ|0|his brother/young/he will become great/more than him|Gen.48.19
שָׁמָּה קָבְרוּ אֶת יִצְחָק|1|there/people buried/·/Yitzchak|Gen.49.31
וְכֹל בֵּית יוֹסֵף|2|and all/the household of/Yosef|Gen.50.8
טַפָּם וְצֹאנָם וּבְקָרָם|1|their little one/and their sheep/and their cattle|Gen.50.8
אֶל בֵּית פַּרְעֹה|1|to/the household of/Pharaoh|Gen.50.4
וַיָּשָׁב יוֹסֵף מִצְרַיְמָה הוּא וְאֶחָיו|4|and he went back/Yosef/to Egypt/he/and his brothers|Gen.50.14
בְּסֹדָם אַל תָּבֹא נַפְשִׁי|2|in their council/may not/it enter/my self|Gen.49.6
עֲלֵה וּקְבֹר אֶת אָבִיךָ|3|go up/and bury/·/your father|Gen.50.6
וַיֹּאמֶר אֲלֵהֶם יוֹסֵף|0|and he said/to them/Yosef|Gen.50.19
אַתָּה יוֹדוּךָ אַחֶיךָ|1|you/they will praise you/your brothers|Gen.49.8
וַיֹּאמֶר יַעֲקֹב אֶל יוֹסֵף|3|and he said/Yaakov/to/Yosef|Gen.48.3
אֶת אֶפְרַיִם בִּימִינוֹ מִשְּׂמֹאל יִשְׂרָאֵל|2|·/Efrayim/at his right/from the left of/Yisrael|Gen.48.13
וַתֵּשֶׁב בְּאֵיתָן קַשְׁתּוֹ|0|and it remained/in permanence/his bow|Gen.49.24`,
`אוֹ מִי יָשׂוּם אִלֵּם|2|or/who?/does he make/dumb|Exo.4.11
אֶת אֵם הַיָּלֶד|2|·/the mother of/the child|Exo.2.8
אֵת כָּל הַדְּבָרִים|2|·/all/the words|Exo.4.30
מַדּוּעַ מִהַרְתֶּן בֹּא|1|why?/did you hurry/to come|Exo.2.18
כֹּה תֹאמַר אֶל בְּנֵי יִשְׂרָאֵל|1|thus/you will say/to/the people of/Yisrael|Exo.3.15
וַיַּסְתֵּר מֹשֶׁה פָּנָיו|1|and he hid/Moshe/his face|Exo.3.6
וְאָנֹכִי אֶהְיֶה עִם פִּיךָ|3|and I/I will be/with/your mouth|Exo.4.12
אֲשֶׁר לֹא יָדַע|2|who/not/he knew|Exo.1.8
וַיֹּאמְרוּ אֶל הָעָם|2|and they said/to/the people|Exo.5.10
גַּם מֵאָז דַּבֶּרְךָ אֶל עַבְדֶּךָ|4|nor/from then/speaking you/to/your servant|Exo.4.10
עַל בְּנֵיכֶם וְעַל בְּנֹתֵיכֶם|1|on/your sons/and on/your daughters|Exo.3.22
בְּעֵינֵי פַרְעֹה וּבְעֵינֵי עֲבָדָיו|3|in the eyes of/Pharaoh/and in the eyes of/his servants|Exo.5.21
לֹא יִנָּתֵן לָכֶם|1|not/it will be given/to you|Exo.5.18
וְזֶה לְּךָ הָאוֹת|2|and this/for you/the sign|Exo.3.12
שֹׁטְרֵי בְּנֵי יִשְׂרָאֵל|2|foremen of/the people of/Yisrael|Exo.5.15
לָמָּה זֶּה עֲזַבְתֶּן אֶת הָאִישׁ|2|why?/this/have you left/·/the man|Exo.2.20
לַהֲרֹג אֶת מֹשֶׁה|2|to kill/·/Moshe|Exo.2.15
בְּהוֹצִיאֲךָ אֶת הָעָם מִמִּצְרַיִם|3|when you bringing out/·/the people/from Egypt|Exo.3.12
וְאֶת הַמַּטֶּה הַזֶּה|1|·/the staff/this|Exo.4.17
שַׁל נְעָלֶיךָ מֵעַל רַגְלֶיךָ|1|take off/your sandals/from on/your feet|Exo.3.5`,
`בֵּין מִקְנֵה יִשְׂרָאֵל|1|between/the livestock of/Yisrael|Exo.9.4
אֶל מֹשֶׁה וְאֶל אַהֲרֹן|1|to/Moshe/and to/Aharon|Exo.7.8
הִנֵּה יֹצֵא הַמַּיְמָה|2|there/going out/to the water|Exo.7.15
וְעַל כָּל עֵשֶׂב הַשָּׂדֶה|3|and on/all/the vegetation of/the field|Exo.9.22
וַיַּעַמְדוּ לִפְנֵי פַרְעֹה|1|and they stood/before/Pharaoh|Exo.9.10
נָתַן קֹלֹת וּבָרָד|0|he gave/thunder claps/and hail|Exo.9.23
בְּכָל אֶרֶץ מִצְרָיִם|0|in all/the land of/Egypt|Exo.7.21
וְנָתַתִּי אֶת יָדִי|2|and I will put/·/my hand|Exo.7.4
וִישַׁלַּח אֶת בְּנֵי יִשְׂרָאֵל|3|so he may let go/·/the people of/Yisrael|Exo.6.11
לְהוֹצִיא אֶת בְּנֵי יִשְׂרָאֵל|3|to bring out/·/the people of/Yisrael|Exo.6.13
בְּכָל אֶרֶץ מִצְרָיִם|2|in all/the land of/Egypt|Exo.8.12
מִן הַבָּתִּים מִן הַחֲצֵרֹת|3|from/the houses/from/the villages|Exo.8.9
וְלָקַחְתִּי אֶתְכֶם לִי לְעָם|0|and I will take/you/for myself/to a people|Exo.6.7
וְהַעַל אֶת הַצְפַרְדְּעִים|0|and bring up/·/the frogs|Exo.8.1
כָּל אֶרֶץ מִצְרָיִם|2|all/the land of/Egypt|Exo.9.9
כִּי הָיָה הַשְּׁחִין|1|for/it was/the boil|Exo.9.11
אֲשֶׁר לֹא הָיָה כָמֹהוּ בְּמִצְרַיִם|2|which/not/it has been/like it/in Egypt|Exo.9.18
וַיַּכְבֵּד פַּרְעֹה אֶת לִבּוֹ|3|and he made heavy/Pharaoh/·/his heart|Exo.8.28
וַיֹּאמֶר אֵלָיו מֹשֶׁה|0|and he said/to him/Moshe|Exo.9.29
הַמְדַבְּרִים אֶל פַּרְעֹה מֶלֶךְ מִצְרַיִם|4|the were speaking/to/Pharaoh/the king of/Egypt|Exo.6.27`,
`וְהָיָה לְךָ לְאוֹת עַל יָדְךָ|0|and it will become/for you/a sign/on/your hand|Exo.13.9
כִּי בְּחֹזֶק יָד|1|for/with the strength of/hand|Exo.13.3
וַיְהִי בַּחֲצִי הַלַּיְלָה|0|and it was/in the middle of/the night|Exo.12.29
וְכָל בְּכוֹר בָּנַי|1|and every/the firstborn of/my sons|Exo.13.15
אֶרֶץ זָבַת חָלָב|2|a land/flowing of/milk|Exo.13.5
כִּי הִקְשָׁה פַרְעֹה לְשַׁלְּחֵנוּ|1|that/he made stubborn/Pharaoh/to let us go|Exo.13.15
גַּם אַתָּה תִּתֵּן בְּיָדֵנוּ|3|also/you/you will give/in our hand|Exo.10.25
וְלֹא יִהְיֶה בָכֶם נֶגֶף לְמַשְׁחִית|1|and not/it will be/among you/a plague/for destruction|Exo.12.13
וְשָׁמַרְתָּ אֶת הַחֻקָּה הַזֹּאת|2|and you will keep/·/the statute/this|Exo.13.10
לֹא יִהְיֶה כֵּן|1|not/it will be/thus|Exo.10.14
וְנִכְרְתָה הַנֶּפֶשׁ הַהִוא מִיִּשְׂרָאֵל|0|and he will be cut off/the person/that/from Yisrael|Exo.12.15
אֶת הַדָּבָר הַזֶּה|1|·/the word/this|Exo.12.24
אִישׁ שֶׂה לְבֵית אָבֹת|2|everyone/a lamb/for a household of/fathers|Exo.12.3
וְהָיָה הַדָּם לָכֶם לְאֹת|1|and it will become/the blood/for you/a sign|Exo.12.13
עָשׂוּ אֶת כָּל הַמֹּפְתִים הָאֵלֶּה|3|they did/·/all/the wonders/these|Exo.11.10
וְלֹא יָכְלוּ לְהִתְמַהְמֵהַּ|1|and not/they had been able/to delay|Exo.12.39
בְּכָל אֶרֶץ מִצְרָיִם|0|in all/the land of/Egypt|Exo.11.6
הוּא וְכָל עֲבָדָיו וְכָל מִצְרַיִם|2|he/and all/his servants/and all/Egypt|Exo.12.30
וְאִם יִמְעַט הַבַּיִת מִהְיֹת מִשֶּׂה|2|and if/it will be small/the household/for being/for a lamb|Exo.12.4
כִּי לֹא חָמֵץ|2|for/not/it was leavened|Exo.12.39`,
`וְאִכָּבְדָה בְּפַרְעֹה וּבְכָל חֵילוֹ|2|and I will gain honor/by Pharaoh/and by all/his army|Exo.14.17
כַּאֲשֶׁר יָרִים מֹשֶׁה יָדוֹ|1|just when/he lifted up/Moshe/his hand|Exo.17.11
וְתִטָּעֵמוֹ בְּהַר נַחֲלָתְךָ|1|and you will plant them/on the mountain of/your inheritance|Exo.15.17
וַיִּצְמָא שָׁם הָעָם לַמַּיִם|0|and it was thirsty/there/the people/for water|Exo.17.3
וְנַעַבְדָה אֶת מִצְרָיִם|2|so let us serve/·/Egypt|Exo.14.12
אֶל כָּל בְּנֵי|2|to/all/the people of|Exo.16.6
הָיְתָה שִׁכְבַת הַטַּל|1|it was/the layer of/the dew|Exo.16.13
הַנִּיחוּ לָכֶם לְמִשְׁמֶרֶת|2|leave/for yourselves/for keeping|Exo.16.23
וְהַיָּשָׁר בְּעֵינָיו תַּעֲשֶׂה|1|and the right/in his view/you will do|Exo.15.26
בְּשִׁבְתֵּנוּ עַל סִיר הַבָּשָׂר|2|when we sat/at/the pot of/the meat|Exo.16.3
דַּבֵּר אֶל בְּנֵי יִשְׂרָאֵל|2|speak/to/the people of/Yisrael|Exo.14.2
וַיְהִי בַּיּוֹם הַשְּׁבִיעִי|1|and it was/on the day/seventh|Exo.16.27
לָקְטוּ לֶחֶם מִשְׁנֶה|2|they gathered/the bread of/double|Exo.16.22
אַל יֵצֵא אִישׁ מִמְּקֹמוֹ|1|may not/him go out/anyone/from his place|Exo.16.29
וּבְנֵי יִשְׂרָאֵל הָלְכוּ בַיַּבָּשָׁה|3|and the people of/Yisrael/they walked/on the dry ground|Exo.14.29
וַיֹּאמרוּ מַה זֹּאת עָשִׂינוּ|0|and they said/what?/this/have we done|Exo.14.5
וְלֹא הֶעְדִּיף הַמַּרְבֶּה|1|and not/he had a surplus/the made much|Exo.16.18
וְהָיָה בַּיּוֹם הַשִּׁשִּׁי|0|and it will be/on the day/sixth|Exo.16.5
וַיִּרְדְּפוּ מִצְרַיִם וַיָּבֹאוּ אַחֲרֵיהֶם|1|and they pursued/Egypt/and they went/after them|Exo.14.23
וְאֵת אֲשֶׁר תְּבַשְּׁלוּ בַּשֵּׁלוּ|3|·/which/you will boil/boil|Exo.16.23`,
`עַל כָּל הַטּוֹבָה|2|on/all/the good|Exo.18.9
וַיֹּאמֶר אֶל מֹשֶׁה|0|and he said/to/Moshe|Exo.18.6
אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם|3|who/I brought you out/from the land of/Egypt|Exo.20.2
תִּהְיֶה יִרְאָתוֹ עַל פְּנֵיכֶם|0|may be/his fear/on/your faces|Exo.20.20
וְגַם כָּל הָעָם הַזֶּה|2|and also/all/the people/this|Exo.18.23
לֹא תוּכַל עֲשֹׂהוּ|1|not/you are able/to do it|Exo.18.18
עַתָּה שְׁמַע בְּקֹלִי אִיעָצְךָ|3|now/listen/to my voice/let me advise you|Exo.18.19
וַיִּחַן שָׁם יִשְׂרָאֵל|2|and it encamped/there/Yisrael|Exo.19.2
הַגְבֵּל אֶת הָהָר|0|set a boundary for/·/the mountain|Exo.19.23
אֶל בְּנֵי יִשְׂרָאֵל|2|to/the people of/Yisrael|Exo.19.6
וַיֵּצֵא מֹשֶׁה לִקְרַאת חֹתְנוֹ|1|and he went out/Moshe/to meet/his father-in-law|Exo.18.7
אֶל רֹאשׁ הָהָר|2|to/the top of/the mountain|Exo.19.20
וַיִּשְׁתַּחוּ וַיִּשַּׁק לוֹ|1|and he bowed down/and he kissed/him|Exo.18.7
לְמַעַן יַאֲרִכוּן יָמֶיךָ|2|so that/they may be long/your days|Exo.20.12
וַיָּבֹאוּ מִדְבַּר סִינַי|0|and they came/the wilderness of/Sinai|Exo.19.2
וַיֶּחֱרַד כָּל הָהָר|2|and it trembled/all/the mountain|Exo.19.18
וַיֶּחֱרַד כָּל הָעָם|0|and it trembled/all/the people|Exo.19.16
וַיִּתֵּן אֹתָם רָאשִׁים|2|and he appointed/them/chiefs|Exo.18.25
וְלֹא תַעֲלֶה בְמַעֲלֹת|1|and not/you must go up/on steps|Exo.20.26
כִּי מִן הַשָּׁמַיִם|2|that/from/the heavens|Exo.20.22`,
`וּשְׁתֵּים עֶשְׂרֵה מַצֵּבָה|2|and two/ten/pillar|Exo.24.4
וַיָּבֹא מֹשֶׁה בְּתוֹךְ הֶעָנָן|2|and he went/Moshe/in the midst of/the cloud|Exo.24.18
אִם בַּמַּחְתֶּרֶת יִמָּצֵא הַגַּנָּב|3|if/in breaking in/he will be found/the thief|Exo.22.1
כָּל שֹׁכֵב עִם בְּהֵמָה|3|any/lies/with/an animal|Exo.22.18
כִּי לֹא יִשָּׂא לְפִשְׁעֲכֶם|3|for/not/he will forgive/to your transgression|Exo.23.21
וְהִכָּה אִישׁ אֶת רֵעֵהוּ|1|and he will strike/anyone/·/his neighbor|Exo.21.18
אַל תַּמֵּר בּוֹ|1|may not/you cause bitterness/in him|Exo.23.21
וְכִי יִמְכֹּר אִישׁ אֶת בִּתּוֹ|2|and if/he will sell/a man/·/his daughter|Exo.21.7
עַיִן תַּחַת עַיִן|1|an eye/the in place of/an eye|Exo.21.24
וְכִי יִשְׁאַל אִישׁ מֵעִם רֵעֵהוּ|1|and if/he will ask/anyone/from with/his neighbor|Exo.22.13
עַד אֲשֶׁר תִּפְרֶה|2|until/that/you will be fruitful|Exo.23.30
אִם מָאֵן יְמָאֵן אָבִיהָ|3|if/absolutely/he will refuse/her father|Exo.22.16
וּמֵת אוֹ נִשְׁבַּר אוֹ נִשְׁבָּה|4|and it will die/or/it was maimed/or/it was captured|Exo.22.9
לֹא יֵשְׁבוּ בְּאַרְצְךָ|1|not/they will dwell/in your land|Exo.23.33
כִּי לֹא אַצְדִּיק|2|for/not/I will declare righteous|Exo.23.7
אוֹ בֵן יִגָּח|2|or/a son/it will gore|Exo.21.31
כִּי גֵרִים הֱיִיתֶם|2|for/sojourners/you were|Exo.22.20
כְּוִיָּה תַּחַת כְּוִיָּה|1|burning/the in place of/burning|Exo.21.25
לֹא אֲגָרְשֶׁנּוּ מִפָּנֶיךָ|1|not/I will drive it out/from before you|Exo.23.29
אֶת אֵימָתִי אֲשַׁלַּח לְפָנֶיךָ|1|·/my terror/I will send/before you|Exo.23.27`,
`וְחָמֵשׁ יְרִיעֹת חֹבְרֹת|1|and five/curtains/joined|Exo.26.3
עַל צֶלַע צָפוֹן|2|on/the side of/north|Exo.26.35
וְכַפְתֹּר תַּחַת שְׁנֵי הַקָּנִים מִמֶּנָּה|1|and a bulb/under/two/the branches/from it|Exo.25.35
שְׁמֹנֶה וְעֶשְׂרִים בָּאַמָּה|2|eight/and twenty/by the cubit|Exo.26.2
וּתְכֵלֶת וְאַרְגָּמָן וְתוֹלַעַת שָׁנִי|1|and violet stuff/and purple/and the scarlet stuff of/scarlet|Exo.25.4
וְהוּבָא אֶת בַּדָּיו|2|and it will be put/·/its poles|Exo.27.7
עַל צֶלַע הַמִּשְׁכָּן|1|on/the side of/the Mishkan|Exo.26.35
דַּבֵּר אֶל בְּנֵי יִשְׂרָאֵל|2|speak/to/the people of/Yisrael|Exo.25.2
מֵאָה בָאַמָּה אֹרֶךְ|2|one hundred/by the cubit/length|Exo.27.9
תַּחַת הַקֶּרֶשׁ הָאֶחָד|0|under/the frame/one|Exo.26.21
אַרְבַּע טַבְּעֹת נְחֹשֶׁת|2|four/the rings of/bronze|Exo.27.4
וְעָשִׂיתָ חֲמִשִּׁים לֻלָאֹת|0|and you will make/fifty/loops|Exo.26.10
אֵת כָּל הַכֵּלִים|2|·/all/the articles|Exo.25.39
וְהָיוּ הַכְּרֻבִים פֹּרְשֵׂי כְנָפַיִם לְמַעְלָה|0|and they will be/the cherubim/spreading out/wings/upwards|Exo.25.20
וְצִפִּיתָ אֹתוֹ זָהָב טָהוֹר|2|and you will overlay/it/gold/pure|Exo.25.11
וְנָתַתָּ אֶת הַכַּפֹּרֶת|0|and you will put/·/the atonement cover|Exo.26.34
אַמָּתַיִם אָרְכּוֹ וְאַמָּה רָחְבּוֹ|3|two cubits/its length/and a cubit/its breadth|Exo.25.23
גְּבִיעֶיהָ כַּפְתֹּרֶיהָ וּפְרָחֶיהָ|0|its cups/its bulbs/and its blossoms|Exo.25.31
וְעָשִׂיתָ לֻלְאֹת תְּכֵלֶת|0|and you will make/the loops of/violet stuff|Exo.26.4
וּכְרוּב אֶחָד מִקָּצָה|2|and a cherub/one/from an end|Exo.25.19`,
`וְהִלְבַּשְׁתָּ אֶת אַהֲרֹן אֶת הַכֻּתֹּנֶת|0|and you will clothe/·/Aharon/·/the tunic|Exo.29.5
וּבִגְדֵי הַקֹּדֶשׁ אֲשֶׁר לְאַהֲרֹן|3|and the garments of/holiness/which/to Aharon|Exo.29.29
וְנָתַתָּ עַל נְתָחָיו|0|and you will put/with/its pieces|Exo.29.17
וְאֶת אַהֲרֹן וְאֶת בָּנָיו אֲקַדֵּשׁ|3|·/Aharon/·/his sons/I will consecrate|Exo.29.44
וְצִפִּיתָ אֹתוֹ זָהָב טָהוֹר|2|and you will overlay/it/gold/pure|Exo.30.3
אֲשֶׁר אֶל עֵבֶר הָאֵפֹד|3|which/to/the side of/the ephod|Exo.28.26
וְאֵת הַכֶּבֶשׂ הַשֵּׁנִי|1|·/the lamb/second|Exo.29.39
וְעָשִׂיתָ אֶת מְעִיל הָאֵפוֹד|3|and you will make/·/the robe of/the ephod|Exo.28.31
וְהִקְטִיר עָלָיו אַהֲרֹן|2|and he will make smoke/on it/Aharon|Exo.30.7
וְאֵת אֵיל הַמִּלֻּאִים|1|·/the ram of/installation offering|Exo.29.31
וְעָשִׂיתָ עַל הַחֹשֶׁן|2|and you will make/on/the breastpiece|Exo.28.23
אֲשֶׁר אִוָּעֵד לְךָ|1|where/I will meet/you|Exo.30.6
וְהָיָה עַל מֵצַח אַהֲרֹן|0|and it will be/on/the forehead of/Aharon|Exo.28.38
וְאֵלֶּה הַבְּגָדִים אֲשֶׁר יַעֲשׂוּ|1|and these/the garments/which/they will make|Exo.28.4
מֵאֵיל הַמִּלֻּאִים אֲשֶׁר לְאַהֲרֹן|3|from the ram of/installation offering/which/to Aharon|Exo.29.26
עַל שְׁתֵּי צַלְעֹתָיו|2|on/two/its sides|Exo.30.4
וְהָיָה עַל מִצְחוֹ תָּמִיד|3|and it will be/on/his forehead/continually|Exo.28.38
כְּכֹל אֲשֶׁר צִוִּיתִי|2|according to all/that/I have commanded|Exo.29.35
וְלִבְנֵי אַהֲרֹן תַּעֲשֶׂה כֻתֳּנֹת|1|and for sons of/Aharon/you will make/tunics|Exo.28.40
וּבִשַּׁלְתָּ אֶת בְּשָׂרוֹ|2|and you will boil/·/its meat|Exo.29.31`,
`כִּי זֶה מֹשֶׁה הָאִישׁ|2|for/this/Moshe/the man|Exo.32.23
וַיָּשֻׁבוּ אֵלָיו אַהֲרֹן וְכָל הַנְּשִׂאִים|0|and they returned/to him/Aharon/and all/the leaders|Exo.34.31
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Exo.30.22
וַיִּקָּהֵל הָעָם עַל אַהֲרֹן|0|and it assembled/the people/to/Aharon|Exo.32.1
וְאֶת אַהֲרֹן וְאֶת בָּנָיו|1|·/Aharon/·/his sons|Exo.30.30
וְלֹא יַחְמֹד אִישׁ אֶת אַרְצְךָ|2|and not/he will covet/anyone/·/your land|Exo.34.24
אִישׁ אֲשֶׁר יַעֲשֶׂה כָמוֹהָ|2|anyone/who/he will make/like it|Exo.30.38
וְאֶל בְּנֵי יִשְׂרָאֵל|2|and to/the people of/Yisrael|Exo.30.31
הוֹרֵד עֶדְיְךָ מֵעָלֶיךָ|0|take down/your ornament/from on yourself|Exo.33.5
מֶה עָשָׂה לְךָ|1|what?/did it do/to you|Exo.32.21
נָטָף וּשְׁחֵלֶת וְחֶלְבְּנָה|1|stacte/and onycha/and galbanum|Exo.30.34
בֵּין אֹהֶל מוֹעֵד וּבֵין הַמִּזְבֵּחַ|2|between/the tent of/meeting/and between/the altar|Exo.30.18
וְעַתָּה לֵךְ נְחֵה אֶת הָעָם|2|and now/go/lead/·/the people|Exo.32.34
יָקוּמוּ כָּל הָעָם|2|they arose/all/the people|Exo.33.8
אֵת אֹהֶל מוֹעֵד|1|·/the tent of/meeting|Exo.31.7
כָּרַתִּי אִתְּךָ בְּרִית|2|I have made/with you/a covenant|Exo.34.27
לָמָּה יֹאמְרוּ מִצְרַיִם לֵאמֹר|2|why?/will they say/Egypt/saying|Exo.32.12
וְהַדַּל לֹא יַמְעִיט|2|and the poor/not/he will make little|Exo.30.15
הוֹדִעֵנִי נָא אֶת דְּרָכֶךָ|0|show me/please/·/your ways|Exo.33.13
רָאִיתִי אֶת הָעָם הַזֶּה|2|I have seen/·/the people/this|Exo.32.9`,
`כִּכָּר זָהָב טָהוֹר|0|a talent of/gold/pure|Exo.37.24
וְאַמָּה וָחֵצִי רָחְבּוֹ|1|and a cubit/and a half/its breadth|Exo.37.1
וַיַּעַשׂ לַמִּזְבֵּחַ מִכְבָּר|0|and he made/for the altar/a grating|Exo.38.4
קַלְעֵי הֶחָצֵר שֵׁשׁ מָשְׁזָר|1|the curtains of/the courtyard/fine linen/twisted|Exo.38.9
לִפְאַת נֶגֶב תֵּימָנָה|2|for the side of/south/south -ward|Exo.38.9
וַיַּעַשׂ לוֹ זֵר זָהָב|0|and he made/for it/a molding of/gold|Exo.37.26
עַל אַרְבַּע הַפֵּאֹת|2|on/four/the corners|Exo.37.13
וְאֶת מָסַךְ הַפֶּתַח|1|·/the screen of/the entrance|Exo.35.15
לְקַרְשֵׁי צֶלַע הַמִּשְׁכָּן|1|for the frames of/the side of/the Mishkan|Exo.36.32
בְּחָכְמָה בִּתְבוּנָה וּבְדַעַת|1|with skill/with understanding/and with knowledge|Exo.35.31
וַיַּעַשׂ מָסָךְ לְפֶתַח הָאֹהֶל|2|and he made/a screen/for the entrance of/the tent|Exo.36.37
מִקְשָׁה עָשָׂה אֹתָם|0|hammered work/he made/them|Exo.37.7
עַל צַלְעוֹ הָאֶחָת|1|on/its side/one|Exo.37.3
אַמָּתַיִם וָחֵצִי אָרְכּוֹ|0|two cubits/and a half/its length|Exo.37.1
וְצִפָּה רָאשֵׁיהֶם וַחֲשֻׁקֵיהֶם|1|and he overlaid/their tops/and their bands|Exo.36.38
וַיַּעַשׂ אֶת מִזְבַּח הָעֹלָה|0|and he made/·/the altar of/the burnt offering|Exo.38.1
וְאֶת כָּל כֵּלָיו|2|·/all/its articles|Exo.35.13
בְּתוֹלַעַת הַשָּׁנִי וּבַשֵּׁשׁ|1|in the scarlet stuff of/the scarlet/and in the fine linen|Exo.35.35
שְׁמֹנֶה וְעֶשְׂרִים בָּאַמָּה|2|eight/and twenty/by the cubit|Exo.36.9
אַרְבָּעָה עַמּוּדֵי שִׁטִּים|1|four/the pillars of/acacia|Exo.36.36`,
`וַיָּקֶם אֶת הֶחָצֵר|2|and he set up/·/the courtyard|Exo.40.33
וְאֶת מִכְבַּר הַנְּחֹשֶׁת|1|·/the grating of/bronze|Exo.38.30
וַיִּתְּנֻם עַל כִּתְפֹת הָאֵפֹד|0|and they put them/on/the shoulder-pieces of/the ephod|Exo.39.18
אֶל מוּל פָּנָיו|1|to/the front of/its face|Exo.39.18
וּשְׁבַע מֵאוֹת וּשְׁלֹשִׁים שֶׁקֶל|3|and seven/hundred/and thirty/shekel|Exo.38.24
וְהִנֵּה עָשׂוּ אֹתָהּ|1|and there/they had done/it|Exo.39.43
מְפֻתָּחֹת פִּתּוּחֵי חוֹתָם|2|engraved/the engravings of/a seal|Exo.39.6
וַיָּשֶׂם אֶת הַמְּנֹרָה בְּאֹהֶל מוֹעֵד|2|and he put/·/the lampstand/in the tent of/meeting|Exo.40.24
אֶת אַדְנֵי פֶּתַח אֹהֶל מוֹעֵד|2|·/the bases of/the entrance of/the tent of/meeting|Exo.38.30
וְאֶת כָּל כֵּלָיו|2|·/all/its articles|Exo.40.10
תֵּשַׁע וְעֶשְׂרִים כִּכָּר|2|nine/and twenty/talent|Exo.38.24
וְאֶת הָאַבְנֵט שֵׁשׁ מָשְׁזָר|1|·/the sash/fine linen/twisted|Exo.39.29
וְאֶת מִכְבַּר הַנְּחֹשֶׁת אֲשֶׁר לוֹ|2|·/the grating of/bronze/which/to it|Exo.39.39
לְעֵינֵי כָל בֵּית יִשְׂרָאֵל|3|to the eyes of/all/the house of/Yisrael|Exo.40.38
לָתֵת עַל הַמִּצְנֶפֶת|2|to put/on/the turban|Exo.39.31
וְחֵשֶׁב אֲפֻדָּתוֹ אֲשֶׁר עָלָיו|1|and the girdle of/its ephod/which/on it|Exo.39.5
וּפִי הַמְּעִיל בְּתוֹכוֹ|1|and the opening of/the robe/in middle of it|Exo.39.23
אֶת הַמְּנֹרָה הַטְּהֹרָה אֶת נֵרֹתֶיהָ|1|·/the lampstand/pure/·/its lamps|Exo.39.37
וַיַּעֲשׂוּ בְּנֵי יִשְׂרָאֵל|0|and they did/the people of/Yisrael|Exo.39.32
מִבֶּן עֶשְׂרִים שָׁנָה וָמַעְלָה|2|from a son of/twenty/year/and up -wards|Exo.38.26`,
`אוֹ הוֹדַע אֵלָיו חַטָּאתוֹ|3|or/it has been made known/to him/his sin|Lev.4.23
וְשָׁמְעָה קוֹל אָלָה|1|and it will hear/the sound of/an oath|Lev.5.1
וְהִקְרִיב אֶת אֲשֶׁר לַחַטָּאת|3|and he will present/·/which/for the sin offering|Lev.5.8
וְאִם זֶבַח שְׁלָמִים|1|and if/a sacrifice of/peace offering|Lev.3.1
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Lev.5.14
וְאִם נֶפֶשׁ כִּי תֶחֱטָא|3|and if/anyone/that/it will sin|Lev.5.17
כִּי כָל שְׂאֹר וְכָל דְּבַשׁ|4|for/any/leaven/and any/honey|Lev.2.11
נֶפֶשׁ כִּי תִמְעֹל מַעַל|3|anyone/if/it will act unfaithfully/unfaithfulness|Lev.5.15
וְשָׂרַף אֹתוֹ עַל עֵצִים|3|and he will burn/it/on/wood|Lev.4.12
וְאֶת הַחֵלֶב אֲשֶׁר עֲלֵהֶן|1|·/the fat/which/on them|Lev.3.4
וְהִקְטִיר אֹתוֹ הַכֹּהֵן הַמִּזְבֵּחָה|3|and he will make smoke/it/the kohen/to the altar|Lev.1.17
וְאִם מִנְחָה עַל הַמַּחֲבַת|3|and if/a flour offering/on/the baking tray|Lev.2.5
אִם הַכֹּהֵן הַמָּשִׁיחַ יֶחֱטָא|3|if/the kohen/anointed/he will sin|Lev.4.3
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Lev.4.1
אֲשֶׁר יֵעָשֶׂה מֵאֵלֶּה|1|which/it will be made/from these|Lev.2.8
וְאֵת כָּל הַדָּם|2|·/all/the blood|Lev.4.18
אָבִיב קָלוּי בָּאֵשׁ גֶּרֶשׂ כַּרְמֶל|0|young barley ear/roasted/in the fire/the groats of/new corn|Lev.2.14
וְאִם כֶּבֶשׂ יָבִיא קָרְבָּנוֹ|2|and if/a male lamb/he will bring/his present|Lev.4.32
וְאֵת כָּל הַחֵלֶב|2|·/all/the fat|Lev.3.9
אֶת הַחֵלֶב הַמְכַסֶּה אֶת הַקֶּרֶב|1|·/the fat/which covers/·/the entrails|Lev.3.14`,
`וְכָל דָּם לֹא תֹאכְלוּ|3|and any/blood/not/you must eat|Lev.7.26
וַיַּז מִמֶּנּוּ עַל הַמִּזְבֵּחַ|3|and he spattered/some of it/on/the altar|Lev.8.11
וְאֶת בָּנָיו וְאֶת בִּגְדֵי בָנָיו|3|·/his sons/·/the garments of/his sons|Lev.8.30
אֵת צִיץ הַזָּהָב נֵזֶר הַקֹּדֶשׁ|4|·/the plate of/gold/the crown of/holiness|Lev.8.9
לְכָל בְּנֵי אַהֲרֹן תִּהְיֶה|3|to all/sons of/Aharon/it will belong|Lev.7.10
בְּיוֹם הִקְרִיב אֹתָם|0|on day/he presented/them|Lev.7.35
וַיַּז עַל אַהֲרֹן עַל בְּגָדָיו|2|and he spattered/on/Aharon/on/his garments|Lev.8.30
לֹא יַנִּיחַ מִמֶּנּוּ|1|not/he will leave/any of it|Lev.7.15
וַיִּתֵּן אֶל הַחֹשֶׁן|0|and he put/into/the breastpiece|Lev.8.8
וַיִּמְשַׁח אֶת הַמִּשְׁכָּן|0|and he anointed/·/the Mishkan|Lev.8.10
וְאֵת יֹתֶרֶת הַכָּבֵד|2|·/the lobe of/the liver|Lev.8.25
וְאֵת כָּל הָעֵדָה|2|·/all/the congregation|Lev.8.3
וּפָשַׁט אֶת בְּגָדָיו|2|and he will strip off/·/his garments|Lev.6.4
וְעַל בֹּהֶן יָדוֹ הַיְמָנִית|1|and on/the thumb of/his hand/right|Lev.8.23
וַיְקַדֵּשׁ אֶת אַהֲרֹן אֶת בְּגָדָיו|4|and he set apart as holy/·/Aharon/·/his garments|Lev.8.30
וְנִכְרְתָה הַנֶּפֶשׁ הַהִוא|0|and it will be cut off/the person/that|Lev.7.20
וְהַכֹּהֵן הַמָּשִׁיחַ תַּחְתָּיו מִבָּנָיו|1|and the kohen/anointed/in place of him/one of his sons|Lev.6.15
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Lev.8.1
אִם עַל תּוֹדָה יַקְרִיבֶנּוּ|2|if/on/thanksgiving/he will present it|Lev.7.12
כֹּל אֲשֶׁר יִגַּע בָּהֶם|2|every/who/he will touch/them|Lev.6.11`,
`וְכֹל נֶפֶשׁ הַחַיָּה|0|and every/creature/living|Lev.11.46
אֵת כָּל עֹרֵב|2|·/every/raven|Lev.11.15
הַשֹּׁרֶצֶת עַל הָאָרֶץ|2|which swarms/on/the earth|Lev.11.46
אֶת אֵלֶּה מֵהֶם תֹּאכֵלוּ|3|·/these/any of them/you will eat|Lev.11.22
אַךְ אֶת זֶה לֹא תֹאכְלוּ|4|nevertheless/·/this/not/you must eat|Lev.11.4
וְכִי יֻתַּן מַיִם עַל זֶרַע|4|and if/it will be put/water/on/seed|Lev.11.38
מִבְּשָׂרָם לֹא תֹאכֵלוּ|2|any of their meat/not/you must eat|Lev.11.8
מִכֹּל שֶׁרֶץ הָעוֹף|1|from every/the swarming thing of/wing|Lev.11.21
אַל תְּשַׁקְּצוּ אֶת נַפְשֹׁתֵיכֶם|3|may not/you make detestable/·/your selves|Lev.11.43
אֶת זֶה תֹּאכְלוּ|2|·/this/you will eat|Lev.11.9
וְהַנֹּשֵׂא אֶת נִבְלָתָהּ|2|and who carries/·/its carcass|Lev.11.40
וְכָל מַשְׁקֶה אֲשֶׁר יִשָּׁתֶה|3|and any/drink/which/it is drunk|Lev.11.34
הָרֹמֵשׂ עַל הָאָרֶץ|2|which creeps/on/the earth|Lev.11.44
וְכָל כְּלִי חֶרֶשׂ|1|and every/the vessel of/earthenware|Lev.11.33
אֲשֶׁר יֵעָשֶׂה מְלָאכָה|2|which/it will be done/a work|Lev.11.32
וַאֲחֵיכֶם כָּל בֵּית יִשְׂרָאֵל|3|and your relatives/all/the house of/Yisrael|Lev.10.6
וְכִי יִפֹּל מִנִּבְלָתָם|2|and if/it will fall/any of their carcass|Lev.11.37
כִּי שֶׁקֶץ הֵם|1|for/a detestable thing/they|Lev.11.42
וַיְמַלֵּא כַפּוֹ מִמֶּנָּה|0|and he filled/his palm/some of it|Lev.9.17
וַיְדַבֵּר אַהֲרֹן אֶל מֹשֶׁה|3|and he spoke/Aharon/to/Moshe|Lev.10.19`,
`וְאִישׁ אוֹ אִשָּׁה|2|and a man/or/a woman|Lev.13.38
וְהָיְתָה מִחְיַת הַמִּכְוָה|1|and it will be/the raw spot of/the burn|Lev.13.24
וְכִי יִהְיֶה בַקָּרַחַת אוֹ בַגַּבַּחַת|2|and if/it will be/on the bald spot/or/on the bald forehead|Lev.13.42
וְאִם רָאָה הַכֹּהֵן|1|and if/he has seen/the kohen|Lev.13.56
בְּכָל מְלֶאכֶת עוֹר|2|in every/the work of/hide|Lev.13.48
וְרָאָה הַכֹּהֵן אֶת הַבָּשָׂר הַחַי|3|and he will see/the kohen/·/the flesh/living|Lev.13.15
וְהִנֵּה הַנֶּגַע עָמַד בְּעֵינָיו|2|and there/the plague/it has stayed/in his view|Lev.13.5
וְלֹא הָיָה בוֹ|1|and not/it was/in it|Lev.13.32
וְאִם יִרְאֶנָּה הַכֹּהֵן|1|and if/he will see it/the kohen|Lev.13.26
וְרָאָה אֹתוֹ הַכֹּהֵן|2|and he will see/it/the kohen|Lev.13.43
וְהִסְגִּיר הַכֹּהֵן אֶת נֶגַע הַנֶּתֶק|1|and he will shut up/the kohen/·/the plagued of/the scall|Lev.13.31
מִן הַבֶּגֶד אוֹ מִן הָעוֹר|4|from/the clothing/or/from/the hide|Lev.13.56
וְהִנֵּה כֵּהָה הַנֶּגַע|1|and there/it has become dull/the plague|Lev.13.6
אֲשֶׁר יִהְיֶה בוֹ|1|which/it will be/in it|Lev.13.52
וְהִנֵּה אֵין בָּהּ שֵׂעָר לָבָן|3|and there/there not/in it/hair/white|Lev.13.21
בַּצֶּמֶר אוֹ בַפִּשְׁתִּים|2|in the wool/or/in the linen|Lev.13.52
וּמַרְאֶהָ עָמֹק מִן הָעוֹר|0|and its appearance/deep/more than/the skin|Lev.13.25
וְהִנֵּה לֹא פָשָׂה הַנֶּתֶק|3|and there/not/it has spread/the scall|Lev.13.32
וְטִהֲרוֹ הַכֹּהֵן מִסְפַּחַת הִיא|2|and he will declare him pure/the kohen/a skin rash/it|Lev.13.6
בַּהֶרֶת לְבָנָה אֲדַמְדֶּמֶת|0|a bright spot/white/reddish|Lev.13.24`,
`וּבְעֵץ הָאֶרֶז וּבָאֵזֹב|2|and with the wood of/cedar/and with the hyssop|Lev.14.52
וְכִפֶּר עַל הַבַּיִת|0|and he will make atonement/on/the house|Lev.14.53
וְחִלְּצוּ אֶת הָאֲבָנִים|2|and people will tear out/·/the stones|Lev.14.40
בַּשֶּׁמֶן אֲשֶׁר עַל כַּף הַכֹּהֵן|0|in the oil/which/on/the palm of/the kohen|Lev.14.18
אֶל מִחוּץ לָעִיר|1|to/from outside/of the city|Lev.14.41
עַל תְּנוּךְ אֹזֶן הַמִּטַּהֵר|1|on/the lobe of/the ear of/the purifying himself|Lev.14.14
אֶת הֶעָפָר אֲשֶׁר הִקְצוּ|1|·/the dust/which/they have scraped off|Lev.14.41
אֵת אֲשֶׁר תַּשִּׂיג יָדוֹ|3|·/which/it will reach/his hand|Lev.14.31
אֶל פְּנֵי הַשָּׂדֶה|2|to/the surface of/the field|Lev.14.53
אֲשֶׁר לֹא תַשִּׂיג יָדוֹ|2|who/not/it will reach/his hand|Lev.14.32
אֶל כְּלִי חֶרֶשׂ|1|into/a vessel of/earthenware|Lev.14.5
וְהֶעֱמִיד הַכֹּהֵן הַמְטַהֵר|1|and he will station/the kohen/who declares pure|Lev.14.11
וְאֶת לֹג הַשָּׁמֶן|2|·/the log of/oil|Lev.14.24
עַל כַּף הַכֹּהֵן|2|on/the palm of/the kohen|Lev.14.26
מִן בְּנֵי הַיּוֹנָה|2|of/the young ones of/the dove|Lev.14.30
וְהִזָּה הַכֹּהֵן בְּאֶצְבָּעוֹ הַיְמָנִית|2|and he will spatter/the kohen/with his finger/right|Lev.14.27
וְאֵין יָדוֹ מַשֶּׂגֶת|1|and not/his hand/reaching|Lev.14.21
וְעַל בֹּהֶן רַגְלוֹ|2|and on/the big toe of/his foot|Lev.14.25
וְהִקְרִיב אֹתוֹ לְאָשָׁם|0|and he will present/it/to a guilt offering|Lev.14.12
וְעַל בֹּהֶן יָדוֹ הַיְמָנִית|2|and on/the thumb of/his hand/right|Lev.14.25`,
`וָאֹמַר לִבְנֵי יִשְׂרָאֵל|0|and I have said/to the people of/Yisrael|Lev.17.14
וְשִׁלַּח אֶת הַשָּׂעִיר|0|and he will let go/·/the male goat|Lev.16.22
וְאֶל כָּל בְּנֵי יִשְׂרָאֵל|3|and to/all/the people of/Yisrael|Lev.17.2
וְהִזָּה עָלָיו מִן הַדָּם בְּאֶצְבָּעוֹ|4|and he will spatter/on it/some of/the blood/with his finger|Lev.16.19
וְהֵבִיא אֶת דָּמוֹ|0|and he will bring/·/its blood|Lev.16.15
אֶת הַכַּפֹּרֶת אֲשֶׁר עַל הָעֵדוּת|1|·/the atonement cover/which/on/the testimony|Lev.16.13
חֻקַּת עוֹלָם תִּהְיֶה זֹּאת לָהֶם|2|a statute of/perpetuity/it will be/this/for them|Lev.17.7
כְּתֹנֶת בַּד קֹדֶשׁ יִלְבָּשׁ|2|a tunic of/the linen of/holiness/he will wear|Lev.16.4
עֲדַת בְּנֵי יִשְׂרָאֵל|2|the congregation of/the people of/Yisrael|Lev.16.5
וְשִׁלַּח בְּיַד אִישׁ עִתִּי|1|and he will send away/by the hand of/a man/ready|Lev.16.21
וְכֵן יַעֲשֶׂה לְאֹהֶל מוֹעֵד|2|and thus/he will do/to the tent of/meeting|Lev.16.16
עַל רֹאשׁ הַשָּׂעִיר הַחַי|1|on/the head of/the male goat/living|Lev.16.21
וְלָבַשׁ אֶת בִּגְדֵי הַבָּד|2|and he will wear/·/the garments of/linen|Lev.16.32
כַּאֲשֶׁר עָשָׂה לְדַם הַפָּר|3|just as/he did/to the blood of/the bull|Lev.16.15
וְאֶת אֹהֶל מוֹעֵד|1|·/the tent of/meeting|Lev.16.20
וְנָתַן אַהֲרֹן עַל שְׁנֵי הַשְּׂעִירִם|0|and he will put/Aharon/on/two/the male goats|Lev.16.8
וּמִכְנְסֵי בַד יִהְיוּ עַל בְּשָׂרוֹ|0|and the undergarments of/linen/they will be/on/his flesh|Lev.16.4
וְלָקַח מִדַּם הַפָּר|2|and he will take/some of the blood of/the bull|Lev.16.14
דָּמוֹ בְנַפְשׁוֹ הוּא|0|its blood/its life/it|Lev.17.14
וְרָחַץ אֶת בְּשָׂרוֹ|0|and he will wash/·/his body|Lev.16.26`,
`לֹא תִשָּׂא פְנֵי דָל|1|not/you will lift up/the face of/a poor|Lev.19.15
כִּי גֵרִים הֱיִיתֶם|2|for/sojourners/you were|Lev.19.34
לֹא תִשְׂנָא אֶת אָחִיךָ|1|not/you will hate/·/your brother|Lev.19.17
אִישׁ אִמּוֹ וְאָבִיו תִּירָאוּ|3|anyone/his mother/and his father/you will fear|Lev.19.3
לֹא נִתַּן לָהּ|1|not/it had been given/to her|Lev.19.20
תֹּאכְלוּ אֶת פִּרְיוֹ|0|you will eat/·/its fruit|Lev.19.25
בְּיוֹם זִבְחֲכֶם יֵאָכֵל|1|on the day of/your sacrifice/it will be eaten|Lev.19.6
כִּי לֹא חֻפָּשָׁה|2|for/not/she had been given freedom|Lev.19.20
לֹא תִזְרַע כִּלְאָיִם|1|not/you will sow/two kinds|Lev.19.19
לֹא תְקַלֵּל חֵרֵשׁ|1|not/you will curse/a deaf|Lev.19.14
וְלֹא תִשָּׁבְעוּ בִשְׁמִי|2|and not/you will swear an oath/by my name|Lev.19.12
לֹא תַעֲשֹׁק אֶת רֵעֲךָ|1|not/you will oppress/·/your neighbor|Lev.19.13
מִפְּנֵי שֵׂיבָה תָּקוּם|2|from before/gray hair/you will arise|Lev.19.32
אַל תְּחַלֵּל אֶת בִּתְּךָ|3|may not/you profane/·/your daughter|Lev.19.29
וּבְקֻצְרְכֶם אֶת קְצִיר אַרְצְכֶם|2|and when harvest you/·/the harvest of/your land|Lev.19.9
וְאָהַבְתָּ לוֹ כָּמוֹךָ|0|and you will love/him/like yourself|Lev.19.34
לֹא תֵלֵךְ רָכִיל בְּעַמֶּיךָ|1|not/you will go about/a slanderer/among your kinspeople|Lev.19.16
אֶת חֻקֹּתַי תִּשְׁמֹרוּ|2|·/my statutes/you will keep|Lev.19.19
וּבֶגֶד כִּלְאַיִם שַׁעַטְנֵז|2|and clothing/two kinds/mixed stuff|Lev.19.19
וְכִי תָבֹאוּ אֶל הָאָרֶץ|1|and if/you will go/into/the land|Lev.19.23`,
`כִּי אִם לִשְׁאֵרוֹ|2|that/except/for his relative|Lev.21.2
וַעֲנַף עֵץ עָבֹת|0|and the branch of/tree/leafy|Lev.23.40
עַד מִמָּחֳרַת הַשַּׁבָּת הַשְּׁבִיעִת|2|until/from the next day of/the Shabbat/seventh|Lev.23.16
עַד עֶצֶם הַיּוֹם הַזֶּה|2|until/the substance of/the day/this|Lev.23.14
וַהֲבֵאתֶם אֶת עֹמֶר רֵאשִׁית קְצִירְכֶם|4|and you will bring/·/the sheaf of/the first of/your harvest|Lev.23.10
וּמַכֵּה נֶפֶשׁ בְּהֵמָה|1|and strikes down/the life of/an animal|Lev.24.18
לֹא תוֹתִירוּ מִמֶּנּוּ|1|not/you will leave over/any of it|Lev.22.30
כָּל מְלֶאכֶת עֲבֹדָה|2|any/the work of/servitude|Lev.23.21
וְלֹא תְחַלְּלוּ אֶת שֵׁם קָדְשִׁי|1|and not/you will profane/·/the name of/my holiness|Lev.22.32
וּבַת אִישׁ כֹּהֵן|0|and a daughter of/a man/a kohen|Lev.21.9
בְּתִשְׁעָה לַחֹדֶשׁ בָּעֶרֶב|1|on nine/of the month/in the evening|Lev.23.32
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Lev.23.23
בַּיּוֹם הַשְּׁבִיעִי מִקְרָא קֹדֶשׁ|0|on the day/seventh/a convocation of/holiness|Lev.23.8
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Lev.23.1
דַּבֵּר אֶל אַהֲרֹן וְאֶל בָּנָיו|0|speak/to/Aharon/and to/his sons|Lev.22.2
שַׁבַּת שַׁבָּתוֹן מִקְרָא קֹדֶשׁ|3|a Shabbat of/Shabbat observance/a convocation of/holiness|Lev.23.3
אֲשֶׁר תִּקְרְאוּ אֹתָם|1|which/you will proclaim/them|Lev.23.2
בְּאָסְפְּכֶם אֶת תְּבוּאַת הָאָרֶץ|2|when you have gathered/·/the produce of/the land|Lev.23.39
וְשָׁמְרוּ אֶת מִשְׁמַרְתִּי|2|and they will keep/·/my duty|Lev.22.9
הַמּוֹצִיא אֶתְכֶם מֵאֶרֶץ מִצְרַיִם|2|who brought out/you/from the land of/Egypt|Lev.22.33`,
`וְשָׁב אֶל מִשְׁפַּחְתּוֹ|2|and he will return/to/his clan|Lev.25.41
וְכִי יָמוּךְ אָחִיךָ עִמָּךְ|1|and if/he will become impoverished/your brother/with you|Lev.25.39
יַד גֵּר וְתוֹשָׁב עִמָּךְ|2|the hand of/a stranger/and a resident alien/with you|Lev.25.47
וְאֶת מִשְׁפָּטַי תִּשְׁמְרוּ|1|·/my judgments/you will keep|Lev.25.18
אֲשֶׁר הוֹצֵאתִי אֶתְכֶם|1|who/I brought out/you|Lev.25.38
יוֹבֵל הִוא תִּהְיֶה לָכֶם|0|a jubilee/it/it will be/to you|Lev.25.10
לַצְּמִיתֻת לַקֹּנֶה אֹתוֹ|0|to perpetuity/to the bought/it|Lev.25.30
עַל שְׂדֵה הָאָרֶץ|1|to/the field of/the land|Lev.25.31
וַעֲשִׂיתֶם אֶת חֻקֹּתַי|2|and you will do/·/my statutes|Lev.25.18
וְחִשַּׁב עִם קֹנֵהוּ|0|and he will calculate/with/bought him|Lev.25.50
אִישׁ אֶת אָחִיו|2|each/·/his brother|Lev.25.14
כִּי עֲבָדַי הֵם|1|for/my servants/they|Lev.25.42
וּקְרָאתֶם דְּרוֹר בָּאָרֶץ|0|and you will proclaim/liberty/in the land|Lev.25.10
אֲשֶׁר יִהְיוּ לָךְ|1|who/they will belong/to you|Lev.25.44
אֲשֶׁר מָכַר לוֹ|1|whom/he sold/to him|Lev.25.27
וְנָתְנָה הָאָרֶץ פִּרְיָהּ|1|and it will give/the land/its fruit|Lev.25.19
שְׁנַת הַחֲמִשִּׁים שָׁנָה|2|the year of/the fifty/year|Lev.25.11
כִּי לֹא יִהְיֶה לּוֹ|2|if/not/he will belong/to him|Lev.25.26
לֹא תִרְדֶּה בוֹ|1|not/you will rule/him over|Lev.25.43
כִּי לִי בְנֵי יִשְׂרָאֵל עֲבָדִים|3|for/of me/the people of/Yisrael/servants|Lev.25.55`,
`וַהֲקִימֹתִי אֶת בְּרִיתִי|0|and I will establish/·/my covenant|Lev.26.9
לֹא יַקְדִּישׁ אִישׁ|2|not/he will set apart as holy/anyone|Lev.27.26
אֵת אֲשֶׁר לֹא שָׁבְתָה בְּשַׁבְּתֹתֵיכֶם|3|·/which/not/it ceased/in your Shabbatot|Lev.26.35
וְהִשִּׂיג לָכֶם דַּיִשׁ אֶת בָּצִיר|0|and it will reach/of you/threshing/·/grape harvest|Lev.26.5
חֲמִשִּׁים שֶׁקֶל כֶּסֶף|2|fifty/shekel/silver|Lev.27.3
וְנָתַתִּי אֶת עָרֵיכֶם חָרְבָּה|3|and I will make/·/your cities/a waste place|Lev.26.31
עַל פִּי הַשָּׁנִים הַנּוֹתָרֹת|2|on/the mouth of/the years/which remain|Lev.27.18
וְכָל מַעְשַׂר בָּקָר וָצֹאן|3|and all/the tithe of/herd/and flock|Lev.27.32
וְאִם מִבֶּן חֹדֶשׁ|1|and if/from a son of/a month|Lev.27.6
וְאִם לֹא יִגָּאֵל|2|and if/not/it will be redeemed|Lev.27.27
אוֹ אָז יִכָּנַע|2|or/then/it will humble itself|Lev.26.41
וְאִם אֶת שְׂדֵה מִקְנָתוֹ|3|and if/·/the field of/his purchase|Lev.27.22
זֶרַע חֹמֶר שְׂעֹרִים|1|the seed of/a homer of/barley|Lev.27.16
לֹא תַעֲבֹר בְּאַרְצְכֶם|1|not/it will pass/in your land|Lev.26.6
אֵת כָּל הַמִּצְוֹת|2|·/all/the commandments|Lev.26.14
אֵלֶּה הַחֻקִּים וְהַמִּשְׁפָּטִים וְהַתּוֹרֹת|1|these/the statutes/and the judgments/and the legal|Lev.26.46
וְנָתַתִּי אֶת פִּגְרֵיכֶם|2|and I will put/·/your corpses|Lev.26.30
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Lev.27.1
וְאַף בַּעֲוֹנֹת אֲבֹתָם|2|and also/in the iniquities of/their ancestors|Lev.26.39
וְאִם תֵּלְכוּ עִמִּי קֶרִי|3|and if/you will walk/with me/contrariness|Lev.26.21`,
`חֲמֵשֶׁת חֲמֵשֶׁת שְׁקָלִים|2|five/five/shekels|Num.3.47
כָּל הַמִּשְׁכָּן וְכָל אֲשֶׁר בּוֹ|1|all/the Mishkan/and all/that/in it|Num.4.16
כָּל הַפְּקֻדִים לְמַחֲנֵה רְאוּבֵן|3|all/those enrolled/of the camp of/Reuven|Num.2.16
אֶל מֹשֶׁה וְאֶל אַהֲרֹן|3|to/Moshe/and to/Aharon|Num.4.1
וּנְשִׂיא בֵית אָב|0|and the leader of/the house of/a father|Num.3.30
וְלָקְחוּ בֶּגֶד תְּכֵלֶת|2|and they will take/a covering of/violet stuff|Num.4.9
וְנָשִׂיא לִבְנֵי בִנְיָמִן|1|and leader/of descendants/Binyamin|Num.2.22
אֵלֶּה קְרוּאֵי הָעֵדָה|2|these/called/the congregation|Num.1.16
אֶת כָּל בְּכֹר|2|·/every/firstborn|Num.3.42
אֲשֶׁר עַל הַמִּשְׁכָּן וְעַל הַמִּזְבֵּחַ|4|which/at/the Mishkan/and at/the altar|Num.3.26
כִּי לִי כָּל בְּכוֹר|3|for/to me/every/firstborn|Num.3.13
לִבְנֵי יוֹסֵף לִבְנֵי אֶפְרַיִם|1|of the descendants of/Yosef/of the descendants of/Efrayim|Num.1.32
דֶּגֶל מַחֲנֵה אֶפְרַיִם לְצִבְאֹתָם|0|the standard of/the camp of/Efrayim/to their military groups|Num.2.18
עַל בֵּית אֲבֹתָיו|1|on/the house of/his ancestors|Num.2.34
מִבֶּן עֶשְׂרִים שָׁנָה וָמַעְלָה|0|from a son of/twenty/year/and up -wards|Num.1.26
פְּקֻדֵיהֶם בְּמִסְפַּר כָּל זָכָר|1|their enrolled/by the number of/every/male|Num.3.22
עַל יֶרֶךְ הַמִּשְׁכָּן יַחֲנוּ|1|at/the side of/the Mishkan/they will encamp|Num.3.35
יִפְרְשׂוּ בֶּגֶד תְּכֵלֶת|2|they will spread out/a covering of/violet stuff|Num.4.11
עַל יֶרֶךְ הַמִּשְׁכָּן|2|at/the side of/the Mishkan|Num.3.29
אַהֲרֹן וּבָנָיו יָבֹאוּ|0|Aharon/and his sons/they will go|Num.4.19`,
`פֶּתַח אֹהֶל מוֹעֵד|1|the entrance of/the tent of/meeting|Num.6.18
וִישַׁלְּחוּ מִן הַמַּחֲנֶה|2|so they may send away/from/the camp|Num.5.2
זֹאת חֲנֻכַּת הַמִּזְבֵּחַ|1|this/the dedication of/the altar|Num.7.88
מִכֹּל אֲשֶׁר יֵעָשֶׂה מִגֶּפֶן הַיַּיִן|2|any of all/that/it is made/from the vine of/the wine|Num.6.4
מִזְרָק אֶחָד כֶּסֶף|0|a bowl/one/silver|Num.7.79
כְּבָשִׂים בְּנֵי שָׁנָה|2|lambs/sons of/a year|Num.7.29
צַו אֶת בְּנֵי יִשְׂרָאֵל|2|command/·/the people of/Yisrael|Num.5.2
קָרְבָּנוֹ קַעֲרַת כֶּסֶף אַחַת|0|his offering/a dish of/silver/one|Num.7.73
וְקָרְבָּנוֹ קַעֲרַת כֶּסֶף אַחַת|1|and his offering/a dish of/silver/one|Num.7.13
קָרְבָּנוֹ קַעֲרַת כֶּסֶף אַחַת|0|his offering/a dish of/silver/one|Num.7.79
וְהֵבִיא כֶּבֶשׂ בֶּן שְׁנָתוֹ|3|and he will bring/a lamb/son of/its year|Num.6.12
נָשִׂיא אֶחָד לַיּוֹם|2|a leader/one/for the day|Num.7.11
עַל בְּנֵי יִשְׂרָאֵל|2|on/the people of/Yisrael|Num.6.27
מִבֶּן שְׁלֹשִׁים שָׁנָה וָמַעְלָה|2|from a son of/thirty/year/and up -wards|Num.4.47
מִזְרָק אֶחָד כֶּסֶף|2|a bowl/one/silver|Num.7.31
אֵילִם שִׁשִּׁים עַתֻּדִים שִׁשִּׁים|2|rams/sixty/goats/sixty|Num.7.88
אֵילִם חֲמִשָּׁה עַתֻּדִים חֲמִשָּׁה|0|rams/five/goats/five|Num.7.47
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.5.1
אֶחָד לְחַטָּאת וְאֶחָד לְעֹלָה|1|one/to a sin offering/and one/to a burnt offering|Num.6.11
קָרְבָּנוֹ קַעֲרַת כֶּסֶף אַחַת|0|his offering/a dish of/silver/one|Num.7.55`,
`וְהֶעֱבִירוּ תַעַר עַל כָּל בְּשָׂרָם|4|and they will cause to pass/a razor/over/all/their body|Num.8.7
אֶל אֹהֶל מוֹעֵד|1|to/the tent of/meeting|Num.12.4
וּבְנֵי אַהֲרֹן הַכֹּהֲנִים|2|and sons of/Aharon/the kohanim|Num.10.8
אֲשֶׁר הָיוּ טְמֵאִים לְנֶפֶשׁ אָדָם|4|who/they were/impure/to a corpse of/a person|Num.9.6
וְכִי תָבֹאוּ מִלְחָמָה בְּאַרְצְכֶם|1|and if/you will go/war/in your land|Num.10.9
לֹא יוֹם אֶחָד תֹּאכְלוּן|3|not/a day/one/you will eat|Num.11.19
וַיַּאַסְפוּ אֶת הַשְּׂלָו|0|and they gathered/·/the quail|Num.11.32
לָמָה הֲרֵעֹתָ לְעַבְדֶּךָ|2|why?/have you done harm/to your servant|Num.11.11
אֶל מוּל פְּנֵי הַמְּנוֹרָה|2|to/the front of/the face of/the lampstand|Num.8.3
וְנוֹעֲדוּ אֵלֶיךָ הַנְּשִׂיאִים|0|and they will gather together/to you/the leaders|Num.10.4
וְאַחַר נָסְעוּ הָעָם|2|and after/they set out/the people|Num.12.16
לְכָה אִתָּנוּ וְהֵטַבְנוּ לָךְ|0|come/with us/and we will do good/to you|Num.10.29
וּבְיוֹם הָקִים אֶת הַמִּשְׁכָּן|0|and on day/set up/·/the Mishkan|Num.9.15
יִסְעוּ בְּנֵי יִשְׂרָאֵל|1|they set out/the people of/Yisrael|Num.9.18
וּמַרְאֶה וְלֹא בְחִידֹת|2|and a vision/and not/by riddles|Num.12.8
וְהָאסַפְסֻף אֲשֶׁר בְּקִרְבּוֹ|2|and the rabble/which/in its midst|Num.11.4
לֹא יַשְׁאִירוּ מִמֶּנּוּ עַד בֹּקֶר|4|not/they will leave over/any of it/until/morning|Num.9.12
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.8.1
וְחָדַל לַעֲשׂוֹת הַפֶּסַח|0|and he failed/to observe/the Pesach|Num.9.13
לֹא יִשְׁבְּרוּ בוֹ|1|not/they will break/in it|Num.9.12`,
`אֶת כָּל הָאָרֶץ|2|·/all/the earth|Num.14.21
וַיֹּאמְרוּ אֲלֵהֶם כָּל הָעֵדָה|3|and they said/to them/all/the congregation|Num.14.2
לְפַלֵּא נֶדֶר אוֹ שְׁלָמִים|3|to fulfill/a vow/or/peace offerings|Num.15.8
לַעֲלוֹת אֶל הָעָם|2|to go up/against/the people|Num.13.31
וַיִּשְׁלַח אֹתָם מֹשֶׁה|2|and he sent/them/Moshe|Num.13.17
דַּבֵּר אֶל בְּנֵי יִשְׂרָאֵל|3|speak/to/the people of/Yisrael|Num.15.2
אִם אַתֶּם תָּבֹאוּ אֶל הָאָרֶץ|2|if/you/you will go/into/the land|Num.14.30
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.13.1
אַל תִּירְאוּ אֶת עַם הָאָרֶץ|1|may not/you fear/·/the people of/the land|Num.14.9
וְיָתֻרוּ אֶת אֶרֶץ כְּנַעַן|2|so they may spy out/·/the land of/Kenaan|Num.13.2
אֲשֶׁר הוֹצֵאתִי אֶתְכֶם מֵאֶרֶץ מִצְרַיִם|3|who/I brought out/you/from the land of/Egypt|Num.15.41
חָיוּ מִן הָאֲנָשִׁים הָהֵם|0|they lived/of/the men/those|Num.14.38
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.15.1
וְיַיִן תַּקְרִיב לַנֶּסֶךְ|0|and wine/you will bring near/for the drink offering|Num.15.10
אֶל אֶרֶץ מוֹשְׁבֹתֵיכֶם|2|into/the land of/your dwelling places|Num.15.2
מִבֶּן עֶשְׂרִים שָׁנָה|2|from a son of/twenty/year|Num.14.29
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.15.37
אֵת כָּל הַמִּצְוֹת|2|·/all/the commandments|Num.15.22
וַיַּלִּינוּ עָלָיו אֶת כָּל הָעֵדָה|4|and they caused to grumble/on him/·/all/the congregation|Num.14.36
עַל אֹדוֹת הָאֶשְׁכּוֹל|1|on/the causes of/the cluster|Num.13.24`,
`דַּבֵּר אֶל בְּנֵי יִשְׂרָאֵל|2|speak/to/the people of/Yisrael|Num.17.17
וַיִּתְּנוּ עֲלֵיהֶם אֵשׁ|0|and they put/on them/fire|Num.16.18
אֵת כָּל הַדְּבָרִים|2|·/all/the words|Num.16.31
וַיִּקַּח אַהֲרֹן כַּאֲשֶׁר דִּבֶּר מֹשֶׁה|0|and he took/Aharon/just as/he had said/Moshe|Num.17.12
וַיָּבֹא מֹשֶׁה אֶל אֹהֶל הָעֵדוּת|3|and he went/Moshe/into/the tent of/the testimony|Num.17.23
וְאֶת כָּל אַחֶיךָ בְנֵי לֵוִי|4|·/all/your brothers/the descendants of/Levi|Num.16.10
וַיְדַבֵּר מֹשֶׁה אֶל בְּנֵי יִשְׂרָאֵל|1|and he spoke/Moshe/to/the people of/Yisrael|Num.17.21
וְאַהֲרֹן מַה הוּא|0|and Aharon/what?/he|Num.16.11
עַל דְּבַר קֹרַח|2|on/the matter of/Korach|Num.17.14
וּבְתוֹךְ בְּנֵי יִשְׂרָאֵל|2|and in among/the people of/Yisrael|Num.18.23
אִישׁ אֶת שְׁמוֹ|2|each/·/his name|Num.17.17
אֲשֶׁר אִוָּעֵד לָכֶם|1|where/I meet/you|Num.17.19
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.17.9
אֶת עֲבֹדַת אֹהֶל מוֹעֵד|3|·/the service of/the tent of/meeting|Num.18.23
אֶל מֹשֶׁה וְאֶל אַהֲרֹן|1|to/Moshe/and to/Aharon|Num.16.20
אֶתֵּן אֶת כְּהֻנַּתְכֶם|0|I give/·/your priesthood|Num.18.7
וְלֹא תִשְׂאוּ עָלָיו חֵטְא|3|and not/you will bear/on it/sin|Num.18.32
וַיִּקָּהֲלוּ עַל מֹשֶׁה וְעַל אַהֲרֹן|4|and they assembled/on/Moshe/and on/Aharon|Num.16.3
וַיָּשָׁב אַהֲרֹן אֶל מֹשֶׁה|1|and he returned/Aharon/to/Moshe|Num.17.15
אֲשֶׁר נָתַתִּי לָכֶם מֵאִתָּם|1|which/I give/to you/from with them|Num.18.26`,
`עֲשֵׂה לְךָ שָׂרָף|2|make/for yourself/a saraph|Num.21.8
וַיָּבֹאוּ בְנֵי יִשְׂרָאֵל כָּל הָעֵדָה|4|and they came/the people of/Yisrael/all/the congregation|Num.20.22
אֶל מֶלֶךְ אֱדוֹם|1|to/the king of/Edom|Num.20.14
הַגַּיְא אֲשֶׁר בִּשְׂדֵה מוֹאָב|2|the valley/which/in the region of/Moav|Num.21.20
וַיֵּצֵא לִקְרַאת יִשְׂרָאֵל הַמִּדְבָּרָה|2|and he went out/to meet/Yisrael/to the wilderness|Num.21.23
כִּי לֹא יָבֹא אֶל הָאָרֶץ|4|for/not/he will go/into/the land|Num.20.24
וַיָּמָת עַם רָב|0|and it died/a people/numerous|Num.21.6
וַיֶּאֱסֹף סִיחֹן אֶת כָּל עַמּוֹ|0|and he gathered/Sichon/·/all/his people|Num.21.23
מֵי נִדָּה לֹא זֹרַק עָלָיו|3|the water of/impurity/not/it has been sprinkled/on him|Num.19.20
אֵת כָּל הֶעָרִים|2|·/all/the cities|Num.21.25
וַיַּקְהִלוּ מֹשֶׁה וְאַהֲרֹן אֶת הַקָּהָל|1|and they made assemble/Moshe/and Aharon/·/the assembly|Num.20.10
בַּמִּדְבָּר אֲשֶׁר עַל פְּנֵי מוֹאָב|0|in the wilderness/which/on/the face of/Moav|Num.21.11
וְהִזָּה הַטָּהֹר עַל הַטָּמֵא|0|and he will spatter/the clean/on/the impure|Num.19.19
אֲשֶׁר הָיוּ שָׁם|1|who/they were/there|Num.19.18
בְּאֵר חֲפָרוּהָ שָׂרִים|2|a well/they dug it/leaders|Num.21.18
וְהוֹצִיא אֹתָהּ אֶל מִחוּץ לַמַּחֲנֶה|0|and he will take out/it/to/from outside/of the camp|Num.19.3
לֹא מְקוֹם זֶרַע|1|not/a place of/seed|Num.20.5
וְלֹא הָיָה מַיִם|1|and not/it belonged/water|Num.20.2
אֲשֶׁר אֵין צָמִיד פָּתִיל|3|which/there not/a cover of/a cord|Num.19.15
אֲשֶׁר רָבוּ בְנֵי יִשְׂרָאֵל|1|where/they quarreled/the people of/Yisrael|Num.20.13`,
`כִּי לֹא יָדַעְתִּי|2|for/not/I knew|Num.22.34
לוּ יֶשׁ חֶרֶב בְּיָדִי|3|if/there/a sword/in my hand|Num.22.29
הֶן עָם כְּלָבִיא יָקוּם|2|there/a people/like a lion/it rises|Num.23.24
אֶפֶס קָצֵהוּ תִרְאֶה|2|only/its outskirt/you will see|Num.23.13
אִם לִקְרֹא לְךָ בָּאוּ הָאֲנָשִׁים|4|if/to summon/you/they have come/the men|Num.22.20
לֹא תָאֹר אֶת הָעָם|3|not/you will curse/·/the people|Num.22.12
וְחַרְבּוֹ שְׁלוּפָה בְּיָדוֹ|2|and his sword/drawn/in his hand|Num.22.23
עַל פְּנֵי הַיְשִׁימֹן|2|over/the face of/the desolate place|Num.23.28
וַיַּעַל פָּר וָאַיִל|2|and he offered up/a young bull/and a ram|Num.23.14
אֶרְאֶנּוּ וְלֹא עַתָּה|0|I see him/and not/now|Num.24.17
וַיֹּאמֶר אֶל בָּלָק|0|and he said/to/Balak|Num.23.15
וְהָיָה אֱדוֹם יְרֵשָׁה|1|and it will be/Edom/a possession|Num.24.18
וַיָּקוּמוּ שָׂרֵי מוֹאָב|0|and they arose/the leaders of/Moav|Num.22.14
וַיַּעַל פָּר וָאַיִל|2|and he offered up/a young bull/and a ram|Num.23.30
וַתֹּאמֶר לְבִלְעָם מֶה עָשִׂיתִי לְךָ|1|and it said/to Bilam/what?/have I done/to you|Num.22.28
וְלֹא הָלַךְ כְּפַעַם בְּפַעַם|1|and not/he went/as time/on time|Num.24.1
אֶת שִׁבְעַת הַמִּזְבְּחֹת עָרַכְתִּי|3|·/seven/the altars/I have arranged|Num.23.4
לֹא הִבִּיט אָוֶן בְּיַעֲקֹב|3|not/he has looked at/disaster/in Yaakov|Num.23.21
לַעֲשׂוֹת טוֹבָה אוֹ רָעָה|3|by doing/a good thing/or/a bad thing|Num.24.13
וְכֹל אֲשֶׁר תֹּאמַר אֵלַי|2|and all/that/you will say/to me|Num.22.17`,
`אָבִינוּ מֵת בַּמִּדְבָּר|0|our father/he died/in the wilderness|Num.27.3
וּבַיּוֹם הַחֲמִישִׁי פָּרִים תִּשְׁעָה|2|and on the day/fifth/young bulls/nine|Num.29.26
וְלֹא נוֹתַר מֵהֶם אִישׁ|3|and not/he was left/of them/anyone|Num.26.65
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/say|Num.25.16
הִנְנִי נֹתֵן לוֹ אֶת בְּרִיתִי|4|here I am/about to give/to him/·/my covenant|Num.25.12
אֲשֶׁר יֵצֵא לִפְנֵיהֶם|2|who/he will go out/before them|Num.27.17
מְנַשֶּׁה בֶן יוֹסֵף|0|Menashe/son of/Yosef|Num.27.1
וְאֶל אֶלְעָזָר בֶּן אַהֲרֹן הַכֹּהֵן|1|and to/Elazar/son of/Aharon/the kohen|Num.26.1
אֵלֶּה בְנֵי אֶפְרַיִם לְמִשְׁפְּחֹתָם|2|these/the descendants of/Efrayim/to their clans|Num.26.35
לִשְׁמוֹת מַטּוֹת אֲבֹתָם|0|to the names of/the tribes of/their ancestors|Num.26.55
סֹלֶת מִנְחָה בְּלוּלָה בַשֶּׁמֶן|0|fine flour/a flour offering/mixed/with oil|Num.28.12
וַיַּעֲמִדֵהוּ לִפְנֵי אֶלְעָזָר הַכֹּהֵן|0|and he made stand him/before/Elazar/the kohen|Num.27.22
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.25.10
פַּר בֶּן בָּקָר אֶחָד|2|a young bull/a young one of/cattle/one|Num.29.2
זֹאת עֹלַת חֹדֶשׁ בְּחָדְשׁוֹ|1|this/the burnt offering of/a month/in its month|Num.28.14
מִבֶּן חֹדֶשׁ וָמָעְלָה|0|from a son of/a month/and up -wards|Num.26.62
וַיִּהְיוּ בְנֵי יְהוּדָה לְמִשְׁפְּחֹתָם|0|and they were/the descendants of/Yehudah/to their clans|Num.26.20
בְּנֵי שִׁמְעוֹן לְמִשְׁפְּחֹתָם|2|the descendants of/Shimon/to their clans|Num.26.12
וּבַיּוֹם הָרְבִיעִי פָּרִים עֲשָׂרָה|2|and on the day/fourth/young bulls/ten|Num.29.23
שְׁנֵי עֶשְׂרֹנִים לָאַיִל הָאֶחָד|1|two/tenths/for the ram/one|Num.29.14`,
`וְכִבַּסְתֶּם בִּגְדֵיכֶם בַּיּוֹם הַשְּׁבִיעִי|0|and you will wash/your clothes/on the day/seventh|Num.31.24
לְבִלְתִּי בֹא אֶל הָאָרֶץ|3|to not/to go/into/the land|Num.32.9
וְאֶת רָאשֵׁי אֲבוֹת הַמַּטּוֹת|2|·/the leaders of/the fathers of/the tribes|Num.32.28
אֲשֶׁר לֹא יָדְעוּ|2|who/not/they have known|Num.31.18
תֵּאָסֵף אֶל עַמֶּיךָ|2|you will be gathered/to/your people|Num.31.2
כְּכָל הַיֹּצֵא מִפִּיו|0|according to every/has gone out/from his mouth|Num.30.3
וַיִּמָּסְרוּ מֵאַלְפֵי יִשְׂרָאֵל|2|and they were selected/from the thousands of/Yisrael|Num.31.5
אֵת אֶלְעָזָר הַכֹּהֵן|2|·/Elazar/the kohen|Num.32.28
וַיִּבְנוּ בְנֵי גָד|0|and they built/the descendants of/Gad|Num.32.34
וְאִם לֹא תַעֲשׂוּן כֵּן|2|and if/not/you will do/thus|Num.32.23
וְאֶל נְשִׂיאֵי הָעֵדָה|2|and to/the leaders of/the congregation|Num.32.2
וְאָסְרָה אִסָּר בְּבֵית אָבִיהָ|3|and she will bind/an obligation/in the house of/her father|Num.30.4
אֶת שְׁמוֹת הֶעָרִים|1|·/the names of/the cities|Num.32.38
וְלֹא נִפְקַד מִמֶּנּוּ|1|and not/he is missing/from us|Num.31.49
וֶאֱסָרֶהָ אֲשֶׁר אָסְרָה עַל נַפְשָׁהּ|2|and her obligations/which/she has bound/on/her self|Num.30.8
לִרְאוֹת אֶת הָאָרֶץ|2|to see/·/the land|Num.32.8
אֶת רֹאשׁ אַנְשֵׁי הַמִּלְחָמָה|1|·/the head of/the men of/war|Num.31.49
וַיִּצְבְּאוּ עַל מִדְיָן|0|and they waged war/on/Midyan|Num.31.7
וְקָמוּ כָּל נְדָרֶיהָ|2|and they will stand/all/her vows|Num.30.5
לְכַפֵּר עַל נַפְשֹׁתֵינוּ|2|to make atonement/on/our selves|Num.31.50`,
`וְלֹא תַחֲנִיפוּ אֶת הָאָרֶץ|3|and not/you will pollute/·/the land|Num.35.33
וְאִם בְּפֶתַע בְּלֹא אֵיבָה|1|and if/in an instant/with not/enmity|Num.35.22
וְאֵת כָּל בָּמֹתָם|2|·/all/their high places|Num.33.52
וּלְמַטֵּה בְנֵי דָן|1|and of the tribe of/the descendants of/Dan|Num.34.22
אֶל מֹשֶׁה לֵּאמֹר|1|to/Moshe/saying|Num.35.9
וְאֵת שְׁלֹשׁ הֶעָרִים|2|·/three/cities|Num.35.14
וּלְמַטֵּה בְנֵי נַפְתָּלִי|2|and of the tribe of/the descendants of/Naftali|Num.34.28
וְהָיוּ לָכֶם הֶעָרִים לְמִקְלָט|3|and they will become/for you/the cities/a refuge|Num.35.12
אֲשֶׁר הוּא רָשָׁע|2|who/he/guilty|Num.35.31
וּלְמַטֵּה בְנֵי יִשָׂשכָר|0|and of the tribe of/the descendants of/Yissachar|Num.34.26
וְזֶה יִהְיֶה לָכֶם|1|and this/it will be/of you|Num.34.7
וּמִנַּחֲלַת מַטֵּה אֲבֹתֵינוּ|2|and from the inheritance of/the tribe of/our ancestors|Num.36.4
מִיַּד גֹּאֵל הַדָּם|2|from the hand of/avenger of/blood|Num.35.25
אֲשֶׁר יִנְחֲלוּ לָכֶם|1|who/they will give as inheritance/to you|Num.34.17
זֹאת תִּהְיֶה לָכֶם הָאָרֶץ לִגְבֻלֹתֶיהָ|3|this/it will be/of you/the land/to its borders|Num.34.12
כַּאֲשֶׁר דִּמִּיתִי לַעֲשׂוֹת לָהֶם|1|just as/I intended/to do/to them|Num.33.56
וְאַחֲרֵי מוֹת הַכֹּהֵן הַגָּדֹל|2|and after/the death of/the kohen/great|Num.35.28
דַּבֵּר אֶל בְּנֵי יִשְׂרָאֵל|0|speak/to/the people of/Yisrael|Num.33.51
אֵת שְׁלֹשׁ הֶעָרִים|2|·/three/cities|Num.35.14
וְהָיָה אֲשֶׁר תּוֹתִירוּ מֵהֶם|0|and he will become/whom/you will leave/any of them|Num.33.55`,
`וּמַיִם בַּכֶּסֶף תִּתֶּן לִי|2|and water/for silver/you will give/to me|Deu.2.28
אֹכֶל בַּכֶּסֶף תַּשְׁבִּרֵנִי וְאָכַלְתִּי|0|food/for silver/you will sell me/and I will eat|Deu.2.28
עַל פְּנֵי הָעַמִּים|2|on/the face of/the peoples|Deu.2.25
כַּאֲשֶׁר עָשׂוּ לִי בְּנֵי עֵשָׂו|1|just as/they did/for me/the descendants of/Esav|Deu.2.29
וָאֶקַּח מִכֶּם שְׁנֵים עָשָׂר אֲנָשִׁים|3|and I took/from you/two/ten/men|Deu.1.23
מִדְרַךְ כַּף רָגֶל|0|a treading place of/the sole of/a foot|Deu.2.5
וַיִּפְנוּ וַיַּעֲלוּ הָהָרָה|2|and they turned/and they went up/to the hill country|Deu.1.24
וְאַל תִּתְגָּר בָּם|1|and may not/you engage in strife/with them|Deu.2.19
בְּכָל הַדֶּרֶךְ אֲשֶׁר הֲלַכְתֶּם|1|on all/the journey/which/you walked|Deu.1.31
עַד הַמָּקוֹם הַזֶּה|1|to/the place/this|Deu.1.31
וְאֶת כָּל עַמּוֹ|2|·/all/his people|Deu.2.33
אֲשֶׁר יִשְׁמְעוּן שִׁמְעֲךָ|2|who/they will hear/your report|Deu.2.25
גַּם אֶת עוֹג מֶלֶךְ הַבָּשָׁן|4|also/·/Og/the king of/Bashan|Deu.3.3
אֶת הַדֶּרֶךְ אֲשֶׁר נַעֲלֶה בָּהּ|1|·/the way/which/we will go up/on it|Deu.1.22
אֲנַחְנוּ נַעֲלֶה וְנִלְחַמְנוּ|2|we/we will go up/and we will fight|Deu.1.41
בְּכֹל מַעֲשֵׂה יָדֶךָ|2|in all/the work of/your hand|Deu.2.7
בֵּין אִישׁ וּבֵין אָחִיו|1|between/anyone/and between/his countryman|Deu.1.16
לֹא תָגוּרוּ מִפְּנֵי אִישׁ|1|not/you will be afraid/of/anyone|Deu.1.17
וּבַמִּדְבָּר אֲשֶׁר רָאִיתָ|2|and in the wilderness/where/you saw|Deu.1.31
וְאַל תִּתְגָּר בָּם|1|and may not/you engage in strife/with them|Deu.2.9`,
`לָתֶת לְךָ אֶת אַרְצָם נַחֲלָה|4|to give/to you/·/their land/an inheritance|Deu.4.38
וּלְמַעַן תַּאֲרִיךְ יָמִים עַל הַאֲדָמָה|2|and so that/you may prolong/days/on/the land|Deu.4.40
וּלְבִלְתִּי בֹא אֶל הָאָרֶץ הַטּוֹבָה|0|and to not/to go/into/the land/good|Deu.4.21
לְבִלְתִּי עָבְרִי אֶת הַיַּרְדֵּן|3|to not/I to pass over/·/the Yarden|Deu.4.21
קוֹל דְּבָרִים אַתֶּם שֹׁמְעִים|1|a sound of/words/you/hearing|Deu.4.12
כִּי אָהַב אֶת אֲבֹתֶיךָ|1|that/he loved/·/your ancestors|Deu.4.37
וְלֹא עֲלִיתֶם בָּהָר|2|and not/you went up/on the mountain|Deu.5.5
פַּרְעֹה מֶלֶךְ מִצְרָיִם|2|Pharaoh/the king of/Egypt|Deu.7.8
אֶל אַחַת מִן הֶעָרִים הָאֵל|1|to/one/of/the cities/these|Deu.4.42
לֹא תִשְׁתַּחֲוֶה לָהֶם|1|not/you must bow down/to them|Deu.5.9
אֲשֶׁר הוֹצִיאֲךָ מֵאֶרֶץ מִצְרַיִם|2|who/he brought you out/from the land of/Egypt|Deu.6.12
אַתָּה הַחִלּוֹתָ לְהַרְאוֹת אֶת עַבְדְּךָ|1|you/you have begun/to show/·/your servant|Deu.3.24
לֹא תִקַּח לִבְנֶךָ|1|not/you will take/for your son|Deu.7.3
מִן הַשָּׁמַיִם הִשְׁמִיעֲךָ אֶת קֹלוֹ|1|from/the heavens/he caused to hear you/·/his voice|Deu.4.36
אֶת הַיַּרְדֵּן הַזֶּה|1|·/the Yarden/this|Deu.3.27
אֲשֶׁר לֹא יִרְאוּן וְלֹא יִשְׁמְעוּן|2|which/not/they see/and not/they hear|Deu.4.28
כָּרַת עִמָּנוּ בְּרִית|0|he made/with us/a covenant|Deu.5.2
לִהְיוֹת לוֹ לְעַם סְגֻלָּה|2|to become/for him/a people of/possession|Deu.7.6
וַיִּפְדְּךָ מִבֵּית עֲבָדִים|1|and he redeemed you/from a house of/slaves|Deu.7.8
אֲשֶׁר לוֹ חֻקִּים וּמִשְׁפָּטִים|3|which/to it/statutes/and judgments|Deu.4.8`,
`לָקַחְתִּי וָאֶשְׂרֹף אֹתוֹ בָּאֵשׁ|0|I took/and I burned/it/with fire|Deu.9.21
וּבָתִּים טוֹבִים תִּבְנֶה|2|and houses/good/you will build|Deu.8.12
עָרִים גְּדֹלֹת וּבְצֻרֹת|0|cities/large/and fortified|Deu.9.1
וָאֵרֵד מִן הָהָר|2|and I came down/from/the mountain|Deu.10.5
אַל תַּשְׁחֵת עַמְּךָ וְנַחֲלָתְךָ|1|may not/you destroy/your people/and your inheritance|Deu.9.26
אֲשֶׁר הוֹצֵאתָ בְּכֹחֲךָ הַגָּדֹל|2|which/you brought out/by your strength/great|Deu.9.29
לֹא יִהְיֶה בְךָ עָקָר וַעֲקָרָה|1|not/he will be/among you/a sterile/and a barren|Deu.7.14
אֶרֶץ זָבַת חָלָב|2|a land/flowing of/milk|Deu.11.9
כִּי גֵרִים הֱיִיתֶם|1|for/sojourners/you were|Deu.10.19
וְלֹא הֶאֱמַנְתֶּם לוֹ|1|and not/you believed/him|Deu.9.23
אֶת הַחַיִל הַזֶּה|1|·/the wealth/this|Deu.8.17
לֹא תוּכַל כַּלֹּתָם מַהֵר|1|not/you will be able/to make an end of them/quickly|Deu.7.22
אֶת הָאָרֶץ הַזֹּאת|1|·/the land/this|Deu.9.4
נָחָשׁ שָׂרָף וְעַקְרָב|0|snake/fiery/and scorpion|Deu.8.15
וְאֶת אֹתֹתָיו וְאֶת מַעֲשָׂיו|3|·/his signs/·/his deeds|Deu.11.3
גַּם בַּפַּעַם הַהִוא|1|also/at the time/that|Deu.10.10
וְעַד הַיָּם הָאַחֲרוֹן|1|and to/the sea/western|Deu.11.24
אֲשֶׁר נִשְׁבַּעְתִּי לַאֲבֹתָם|1|which/I swore/to their ancestors|Deu.10.11
וּלְמַעַן הָקִים אֶת הַדָּבָר|3|and so as/to carry out/·/the word|Deu.9.5
וַאֲשֶׁר עָשָׂה לָכֶם|1|and which/he did/to you|Deu.11.5`,
`שָׁם תִּזְבַּח אֶת הַפֶּסַח|1|there/you will sacrifice/·/the Pesach|Deu.16.6
וְאֵת בַּת הַיַּעֲנָה|2|·/the daughter of/the ostrich|Deu.14.15
כִּי אֵין לוֹ חֵלֶק וְנַחֲלָה|1|for/not/to him/a portion/and an inheritance|Deu.12.12
אֲשֶׁר תִּזְבַּח בָּעֶרֶב בַּיּוֹם הָרִאשׁוֹן|2|which/you will sacrifice/in the evening/on the day/first|Deu.16.4
כִּי תְאַוֶּה נַפְשְׁךָ|2|for/it will desire/your appetite|Deu.12.20
וְכֹל שֶׁרֶץ הָעוֹף|1|and every/the swarming thing of/the insect|Deu.14.19
מִסַּת נִדְבַת יָדְךָ|0|a sufficiency of/a freewill offering of/your hand|Deu.16.10
לֹא תֹאבֶה לוֹ|1|not/you will yield/to him|Deu.13.9
בְּכָל אַוַּת נַפְשְׁךָ|2|in all/desire/your appetite|Deu.12.20
שִׁבְעַת יָמִים תֹּאכַל עָלָיו מַצּוֹת|0|seven/days/you will eat/with it/unleavened bread|Deu.16.3
לֹא תְבַשֵּׁל גְּדִי|2|not/you will boil/a kid|Deu.14.21
נֹתֵן לְךָ נַחֲלָה|2|about to give/to you/an inheritance|Deu.15.4
וְלֹא תִקְפֹּץ אֶת יָדְךָ|3|and not/you will shut/·/your hand|Deu.15.7
כִּי אֵין לוֹ חֵלֶק וְנַחֲלָה|3|for/not/to him/a portion/and an inheritance|Deu.14.27
עַל הָאָרֶץ תִּשְׁפְּכֶנּוּ|2|on/the ground/you will pour it out|Deu.15.23
כִּי לֹא תוּכַל שְׂאֵתוֹ|2|for/not/you will be able/to carry it|Deu.14.24
כִּי תִשְׁמַע בְּאַחַת עָרֶיךָ|2|if/you will hear/in one of/your cities|Deu.13.13
כֹּל אֲשֶׁר לוֹ סְנַפִּיר וְקַשְׂקֶשֶׂת|3|all/that/to it/fin/and scale|Deu.14.9
כְּכֹל אֲשֶׁר אֲנַחְנוּ עֹשִׂים פֹּה|0|according to all/that/we/doing/here|Deu.12.8
וְלָקַחְתָּ אֶת הַמַּרְצֵעַ|0|and you will take/·/the awl|Deu.15.17`,
`וּלְבִלְתִּי סוּר מִן הַמִּצְוָה|3|and to not/to turn aside/from/the commandment|Deu.17.20
וְלֹא יִמַּס אֶת לְבַב אֶחָיו|4|and not/it will be melted/·/the heart of/his countrymen|Deu.20.8
אוֹ עַל פִּי שְׁלֹשָׁה עֵדִים|3|or/on/the mouth of/three/witnesses|Deu.19.15
וְלֹא תָקִים לְךָ|1|and not/you will set up/for yourself|Deu.16.22
וְעַל הַמִּשְׁפָּט אֲשֶׁר יֹאמְרוּ לְךָ|3|and on/the verdict/which/they will say/to you|Deu.17.11
וּמָדְדוּ אֶל הֶעָרִים|2|and they will measure/to/the cities|Deu.21.2
לְבִלְתִּי רוּם לְבָבוֹ מֵאֶחָיו|2|to not/to be high/his heart/more than his countrymen|Deu.17.20
וְהָיָה כָּל הָעָם הַנִּמְצָא בָהּ|0|and it will be/all/the people/which is found/in it|Deu.20.11
כִּי תַעֲשֶׂה הַיָּשָׁר|1|for/you will do/the right|Deu.21.9
וּבֵין נֶגַע לָנֶגַע|2|and between/wound/and wound|Deu.17.8
יִרְחֲצוּ אֶת יְדֵיהֶם|2|they will wash/·/their hands|Deu.21.6
וּבִעַרְתָּ דַם הַנָּקִי מִיִּשְׂרָאֵל|3|and you will remove/the blood of/the innocent/from Yisrael|Deu.19.13
וְנָתַתִּי דְבָרַי בְּפִיו|1|and I will put/my words/in his mouth|Deu.18.18
וְהִכִּיתָ אֶת כָּל זְכוּרָהּ|0|and you will strike down/·/every/its male|Deu.20.13
לֹא תִלְמַד לַעֲשׂוֹת|1|not/you will learn/to do|Deu.18.9
יִהְיוּ לְךָ לָמַס|2|they will become/for you/forced labor|Deu.20.11
לֹא יָקוּם עֵד אֶחָד בְּאִישׁ|4|not/he will stand/a witness/one/in anyone|Deu.19.15
כָּל רִיב וְכָל נָגַע|3|every/dispute/and every/wound|Deu.21.5
וְיָסַפְתָּ לְךָ עוֹד שָׁלֹשׁ עָרִים|0|and you will add/for yourself/again/three/cities|Deu.19.9
מִן הַמָּקוֹם הַהוּא|1|from/the place/that|Deu.17.10`,
`לַגֵּר לַיָּתוֹם וְלָאַלְמָנָה|1|to the stranger/to the fatherless one/and to the widow|Deu.24.20
עַל פְּנֵי בֶן הַשְּׂנוּאָה|1|on/the face of/son of/the hated|Deu.21.16
וְקָרְאוּ לוֹ זִקְנֵי עִירוֹ|0|and they will summon/him/elders of/his city|Deu.25.8
לְמַעַן יִיטַב לָךְ|1|so that/it may go well/for you|Deu.22.7
כִּי תָבֹא בְּקָמַת רֵעֶךָ|2|if/you will go/in the standing grain of/your neighbor|Deu.23.26
וְהָיְתָה לְאִישׁ אַחֵר|1|and she will belong/to a man/another|Deu.24.2
עַד דְּרֹשׁ אָחִיךָ אֹתוֹ|2|until/seeks/your countryman/it|Deu.22.2
לַגֵּר לַיָּתוֹם וְלָאַלְמָנָה|0|to the stranger/to the fatherless one/and to the widow|Deu.24.21
וְאָכַלְתָּ עֲנָבִים כְּנַפְשְׁךָ|0|and you will eat/grapes/according to your appetite|Deu.23.25
וְלֹא יַעֲבֹר עָלָיו|1|and not/it will pass/on him|Deu.24.5
כִּי תַשֶּׁה בְרֵעֲךָ מַשַּׁאת מְאוּמָה|1|if/you will lend/to your neighbor/a loan of/anything|Deu.24.10
אֶל תּוֹךְ בֵּיתֶךָ|1|into/the middle of/your house|Deu.21.12
בְּיוֹם הַנְחִילוֹ אֶת בָּנָיו|0|on day/he causes to inherit/·/his sons|Deu.21.16
לֹא תָבֹא אֶל בֵּיתוֹ|3|not/you will go/into/his house|Deu.24.10
כִּי עֶבֶד הָיִיתָ|1|that/a slave/you were|Deu.24.22
וְכִי יִהְיֶה בְאִישׁ|2|and if/it will be/in anyone|Deu.21.22
כִּי יִהְיֶה לְאִישׁ|1|if/he will belong/to anyone|Deu.21.18
וְהָיָה אִם לֹא חָפַצְתָּ בָּהּ|0|and it will be/if/not/you delight/in her|Deu.21.14
לָתֶת לוֹ פִּי שְׁנַיִם|3|by giving/to him/a mouth of/two|Deu.21.17
הַמְלֵאָה הַזֶּרַע אֲשֶׁר תִּזְרָע|0|the full produce/the seed/which/you will sow|Deu.22.9`,
`וַהֲקֵמֹתָ לְךָ אֲבָנִים גְּדֹלוֹת|2|and you will set up/for yourself/stones/large|Deu.27.2
כַּאֲשֶׁר נִשְׁבַּעְתָּ לַאֲבֹתֵינוּ|1|just as/you swore/to our ancestors|Deu.26.15
פְּרִי אַדְמָתְךָ וְכָל יְגִיעֲךָ|1|the fruit of/your ground/and all/your result of toil|Deu.28.33
וּבַגּוֹיִם הָהֵם לֹא תַרְגִּיעַ|0|and among the nations/those/not/you will rest|Deu.28.65
לְפַרְעֹה וּלְכָל עֲבָדָיו|1|to Pharaoh/and to all/his servants|Deu.29.1
וְהֵצַר לְךָ בְּכָל שְׁעָרֶיךָ|0|and it will lay siege/to you/in all/your gates|Deu.28.52
כָּל גּוֹיֵי הָאָרֶץ|2|all/the nations of/the earth|Deu.28.1
אֶת דִּבְרֵי הַבְּרִית הַזֹּאת|1|·/the words of/the covenant/this|Deu.29.8
הוּא יִהְיֶה לְרֹאשׁ|2|he/he will become/head|Deu.28.44
וְאָמַר כָּל הָעָם|2|and it will say/all/the people|Deu.27.17
לֹא תָנִיף עֲלֵיהֶם|1|not/you will wield/on them|Deu.27.5
שׁוֹרְךָ טָבוּחַ לְעֵינֶיךָ|2|your ox/slaughtered/to your eyes|Deu.28.31
מַעֲשֵׂה יְדֵי חָרָשׁ|2|the work of/the hands of/a craftsman|Deu.27.15
וְהָיִיתָ רַק לְמַעְלָה|0|and you will be/only/upwards|Deu.28.13
וְהָיָה כִּי תָבוֹא אֶל הָאָרֶץ|0|and it will be/that/you will go/into/the land|Deu.26.1
וְרָאוּ כָּל עַמֵּי הָאָרֶץ|3|and they will see/all/the peoples of/the earth|Deu.28.10
וְכָתַבְתָּ עַל הָאֲבָנִים|2|and you will write/on/the stones|Deu.27.8
אֶרֶץ זָבַת חָלָב|0|a land/flowing of/milk|Deu.26.15
עַד רֶדֶת חֹמֹתֶיךָ הַגְּבֹהוֹת וְהַבְּצֻרוֹת|2|until/come down/your walls/high/and fortified|Deu.28.52
וּבָאוּ עָלֶיךָ כָּל הַקְּלָלוֹת הָאֵלֶּה|3|and they will come/on you/all/the curses/these|Deu.28.15`,
`אֶת כָּל דִּבְרֵי|2|·/all/the words of|Deu.29.28
כֹּרֵת אֶת הַבְּרִית הַזֹּאת|2|making/·/the covenant/this|Deu.29.13
כִּי הַמִּצְוָה הַזֹּאת|1|for/the commandment/this|Deu.30.11
כִּי אַתֶּם יְדַעְתֶּם|2|for/you/you know|Deu.29.15
אֵת כָּל הָאָלוֹת|2|·/all/the oaths|Deu.30.7
כִּי קָרוֹב אֵלֶיךָ הַדָּבָר|3|for/near/to you/the word|Deu.30.14
בְּנֵיכֶם אֲשֶׁר יָקוּמוּ מֵאַחֲרֵיכֶם|2|your children/who/they will arise/from after you|Deu.29.21
עַל אֲשֶׁר עָזְבוּ|2|on/that/they forsook|Deu.29.24
וַיַּשְׁלִכֵם אֶל אֶרֶץ אַחֶרֶת|2|and he threw them out/to/a land/another|Deu.29.27
כִּי בִּשְׁרִרוּת לִבִּי|2|for/in the stubbornness of/my heart|Deu.29.18
לִשְׁמֹר מִצְוֹתָיו וְחֻקֹּתָיו|1|to keep/his commandments/and his statutes|Deu.30.10
לְהָבִיא עָלֶיהָ אֶת כָּל הַקְּלָלָה|4|to bring/on it/·/every/curse|Deu.29.26
אֵת אֲשֶׁר יָשַׁבְנוּ|2|·/this/we dwelt|Deu.29.15
לֹא תִזָּרַע וְלֹא תַצְמִחַ|3|not/it is sown/and not/it causes to grow|Deu.29.22
מֶה חֳרִי הָאַף הַגָּדוֹל|1|why?/the heat of/the anger/great|Deu.29.23
עִמָּנוּ עֹמֵד הַיּוֹם|2|with us/standing/this day|Deu.29.14
וְקִבֶּצְךָ מִכָּל הָעַמִּים|0|and he will gather you/from all/the peoples|Deu.30.3
וְכַאֲשֶׁר נִשְׁבַּע לַאֲבֹתֶיךָ|1|and just as/he swore/to your ancestors|Deu.29.12
כִּי הוּא חַיֶּיךָ וְאֹרֶךְ יָמֶיךָ|2|for/he/your life/and the length of/your days|Deu.30.20
הִגַּדְתִּי לָכֶם הַיּוֹם|2|I tell/to you/this day|Deu.30.18`,
`עַל כָּל הָרָעָה|2|on/all/the evil|Deu.31.18
וַיַּעֲמֹד עַמּוּד הֶעָנָן|0|and it stood/the pillar of/cloud|Deu.31.15
וְקָרָאת אֶתְכֶם הָרָעָה בְּאַחֲרִית הַיָּמִים|3|and it will happen to/you/evil/at the end of/the days|Deu.31.29
תָּבוֹא אֶת הָעָם הַזֶּה|0|you will go/with/the people/this|Deu.31.7
הָאֲנָשִׁים וְהַנָּשִׁים וְהַטַּף|0|the men/and the women/and the little one|Deu.31.12
בְּאָזְנֵי כָּל קְהַל יִשְׂרָאֵל|3|in the ears of/all/the assembly of/Yisrael|Deu.31.30
אֶת הַיַּרְדֵּן הַזֶּה|1|·/the Yarden/this|Deu.31.2
וַיֹּאמֶר חֲזַק וֶאֱמָץ|0|and he said/be strong/and be bold|Deu.31.23
הוּא יִהְיֶה עִמָּךְ|1|he/he will be/with you|Deu.31.8
וַיֵּלֶךְ מֹשֶׁה וִיהוֹשֻׁעַ|2|and he went/Moshe/and Yehoshua|Deu.31.14
אֶל כָּל יִשְׂרָאֵל|2|to/all/Yisrael|Deu.31.1
אֶת דִּבְרֵי הַשִּׁירָה|2|·/the words of/the song|Deu.31.30
זָבַת חָלָב וּדְבַשׁ|1|flowing of/milk/and honey|Deu.31.20
וּמְצָאֻהוּ רָעוֹת רַבּוֹת|1|and they will come upon it/calamities/many|Deu.31.17
אַל תִּירְאוּ וְאַל תַּעַרְצוּ|1|may not/you be afraid/and may not/you be terrified|Deu.31.6
בְּמֹעֵד שְׁנַת הַשְּׁמִטָּה|0|at the appointed time of/the year of/the remission|Deu.31.10
כִּי לֹא תִשָּׁכַח|2|for/not/it will be forgotten|Deu.31.21
וְהֵפֵר אֶת בְּרִיתִי|2|and it will break/·/my covenant|Deu.31.16
אֵת סֵפֶר הַתּוֹרָה הַזֶּה|2|·/the book of/the law/this|Deu.31.26
כִּי אַחֲרֵי מוֹתִי|2|for/after/my death|Deu.31.27`,
`זְכֹר יְמוֹת עוֹלָם|1|remember/the days of/antiquity|Deu.32.7
הַצּוּר תָּמִים פָּעֳלוֹ|0|the rock/perfect/his work|Deu.32.4
כִּי לֹא כְצוּרֵנוּ|2|for/not/like our rock|Deu.32.31
כְּנֶשֶׁר יָעִיר קִנּוֹ|0|like an eagle/it stirs up/its nest|Deu.32.11
שְׁאַל אָבִיךָ וְיַגֵּדְךָ|0|ask/your father/so he will tell you|Deu.32.7
אֲשֶׁר תְּצַוֻּם אֶת בְּנֵיכֶם|3|that/you will command them/·/your children|Deu.32.46
וְנָקָם יָשִׁיב לְצָרָיו|0|and vengeance/he will return/to his foes|Deu.32.43
אִם שַׁנּוֹתִי בְּרַק חַרְבִּי|1|if/I sharpen/the lightning of/my sword|Deu.32.41
פֶּן יֹאמְרוּ יָדֵינוּ רָמָה|2|lest/they should say/our hands/it was raised|Deu.32.27
עֲנָבֵמוֹ עִנְּבֵי רוֹשׁ|0|their grapes/the grapes of/poison|Deu.32.32
כִּי מִגֶּפֶן סְדֹם גַּפְנָם|3|for/from the vine of/Sedom/their vine|Deu.32.32
כִּשְׂעִירִם עֲלֵי דֶשֶׁא|0|like showers of rain/on/grass|Deu.32.2
שְׁנוֹת דּוֹר וָדוֹר|0|the years of/a generation/and a generation|Deu.32.7
יִמְצָאֵהוּ בְּאֶרֶץ מִדְבָּר|0|he found it/in a land of/wilderness|Deu.32.10
אַשְׁכִּיר חִצַּי מִדָּם|1|I will make drunk/my arrows/from blood|Deu.32.42
תַּאֲרִיכוּ יָמִים עַל הָאֲדָמָה|1|you will prolong/days/on/the land|Deu.32.47
אֲשֶׁר בְּאֶרֶץ מוֹאָב|2|which/in the land of/Moav|Deu.32.49
לְדַבֵּר אֶת כָּל הַדְּבָרִים הָאֵלֶּה|3|to speak/·/all/the words/these|Deu.32.45
וַיֹּאמֶר אֲלֵהֶם שִׂימוּ לְבַבְכֶם|2|and he said/to them/set/your heart|Deu.32.46
עַל פְּנֵי יְרֵחוֹ|1|on/the face of/Yericho|Deu.32.49`,
`וַיַּרְא רֵאשִׁית לוֹ|0|and he saw/choicest/for himself|Deu.33.21
וְאֶת אֶחָיו לֹא הִכִּיר|3|·/his brothers/not/he recognized|Deu.33.9
אֲשֶׁר עָשָׂה מֹשֶׁה|1|which/he did/Moshe|Deu.34.12
וְלֹא יָדַע אִישׁ אֶת קְבֻרָתוֹ|1|and not/he knows/anyone/·/his burial place|Deu.34.6
מִמֶּגֶד שָׁמַיִם מִטָּל|0|from the excellent gift of/heaven/from dew|Deu.33.13
וְאֵת כָּל נַפְתָּלִי|2|·/all/Naftali|Deu.34.2
בְּכוֹר שׁוֹרוֹ הָדָר לוֹ|0|the firstborn of/his ox/splendor/to him|Deu.33.17
וַיִּשְׁמְעוּ אֵלָיו בְּנֵי יִשְׂרָאֵל וַיַּעֲשׂוּ|0|and they listened/to him/the people of/Yisrael/and they did|Deu.34.9
חֹפֵף עָלָיו כָּל הַיּוֹם|3|covers/him over/all/the day|Deu.33.12
וַיִּקְבֹּר אֹתוֹ בַגַּיְ בְּאֶרֶץ מוֹאָב|0|and he buried/him/in the valley/in the land of/Moav|Deu.34.6
וְאֵת כָּל אֶרֶץ יְהוּדָה|3|·/all/the land of/Yehudah|Deu.34.2
כִּי שֶׁפַע יַמִּים יִינָקוּ|1|for/the abundance of/seas/they will suck|Deu.33.19
כִּי סָמַךְ מֹשֶׁה אֶת יָדָיו|4|for/he had laid/Moshe/·/his hands|Deu.34.9
יְהִי רְצוּי אֶחָיו|0|may he be/favored of/his brothers|Deu.33.24
וְזֹאת לִיהוּדָה וַיֹּאמַר|1|and this/of Yehudah/and he said|Deu.33.7
בְּהִתְאַסֵּף רָאשֵׁי עָם|1|when gathered themselves/the chiefs of/people|Deu.33.5
וְהֵם רִבְבוֹת אֶפְרַיִם|2|and they/ten thousands of/Efrayim|Deu.33.17
עַמִּים יְנַגַּח יַחְדָּו|0|peoples/he will gore/together|Deu.33.17
כִּי שָׁם חֶלְקַת מְחֹקֵק|2|for/there/the portion of/a commander|Deu.33.21
וְאֶת אֶרֶץ אֶפְרַיִם|2|·/the land of/Efrayim|Deu.34.2`
];
