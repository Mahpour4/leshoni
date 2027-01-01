// The Ketuvim word bank: 8,000 different words, by sefer and perek, in the order of ketuvimParts in tanach.js.
// Each word is Hebrew|meaning|sefer.perek.pasuk|kind (a: a verb, n: a noun, p: a name, o: anything else). A word is written as it
// looks on its own, and is listed in only one place, though it may come up in many.
// Each phrase is the words|which one is left out|the meaning of each word|sefer.perek.pasuk.
// Text, grammar and word meanings: Translators Amalgamated Hebrew OT, STEPBible.org, based on work at Tyndale House, Cambridge
// (https://STEPBible.github.io/STEPBible-Data), CC BY 4.0. Changes: the word meanings were joined into natural English, names were put
// into Hebrew, and words were chosen for students. Common words are left out: words that come up 60 times or more in Tanach,
// names that come up 25 times or more, and everyday words such as numbers. The meanings are short study glosses and should be checked by a teacher.
const ketuvimBank = [
`שָׁוְא|falsehood|Psa.12.3|n
עֲנָוִים|humble|Psa.9.13|o
אָנָה|when|Psa.13.2|o
נֵכָר|foreignness|Psa.18.45|n
נָקִי|innocent|Psa.10.8|o
מֵישָׁרִים|uprightness|Psa.17.2|n
הַקְשִׁיבָה|pay attention|Psa.5.3|a
חָסִיד|faithful|Psa.4.4|o
חַטָּאִים|sinners|Psa.1.1|o
עָוֶל|unrighteousness|Psa.7.4|n
בְּצֵל|in the shadow of|Psa.17.8|n
רָגַע|a moment|Psa.6.11|n
נְחוּשָׁה|bronze|Psa.18.35|n
אֶחֱזֶה|I will see|Psa.17.15|a
גֶּחָלִים|coals|Psa.18.9|n
צוֹרְרָי|my opposers|Psa.6.8|o
נֶצַח|perpetuity|Psa.13.2|n
בָּרָד|hail|Psa.18.13|n
סַלְעִי|my rock|Psa.18.3|n
וּמְפַלְטִי|and my deliverer|Psa.18.3|o
זִכְרָם|their memory|Psa.9.7|n
מְזֻקָּק|purified|Psa.12.7|o
לַמָּרוֹם|to the height|Psa.7.8|n
אֲזַמֵּרָה|I will sing praises|Psa.18.50|o
וְכוֹכָבִים|and stars|Psa.8.4|n
שְׁבוּת|the captivity of|Psa.14.7|n
תְּחִנָּתִי|my supplication|Psa.6.10|n
גְּבַר|a man|Psa.18.26|n
וַעֲרָפֶל|and thick darkness|Psa.18.10|n
וְשַׁוְעָתִי|and my cry for help|Psa.18.7|n
יָחִילוּ|they endure|Psa.10.5|a
יִפְעָל|he will make|Psa.7.14|a
יֶחֱזוּ|they see|Psa.11.4|a
יִתְיַצְּבוּ|they take their stand|Psa.2.2|a
וְגִילוּ|and rejoice|Psa.2.11|a
מָרוּ|they have rebelled|Psa.5.11|a
הָאִירָה|give light to|Psa.13.4|a
תָּאִיר|you light|Psa.18.29|a
יֶאֱרֹב|he lies in wait|Psa.10.9|a
אָמְצוּ|they were strong|Psa.18.18|a
נִבְהֲלוּ|they are disturbed|Psa.6.3|a
וְיִבָּהֲלוּ|and they may be disturbed|Psa.6.11|o
אֶחֱסֶה|I take refuge|Psa.18.3|a
בְּיֵשַׁע|in safety|Psa.12.6|n
וַתִּרְעַשׁ|and it quaked|Psa.18.8|a
חֲלָקוֹת|flatteri|Psa.12.3|o
תְּפַלְּטֵנִי|you delivered me|Psa.18.44|a
נִאֵץ|he spurns|Psa.10.3|a
פָּחֲדוּ|they fear|Psa.14.5|a
תַּרְחִיב|you have enlarged|Psa.18.37|a
בְּשַׁחַת|in pit|Psa.7.16|n
מִמְתִים|from men|Psa.17.14|n
רָבּוּ|they abound|Psa.4.8|a
וְגַחֲלֵי|and the coals of|Psa.18.13|n
בִּנְגִינוֹת|with stringed instruments|Psa.4.1|n
כָּרָה|he digs|Psa.7.16|a
גָּעַרְתָּ|you have rebuked|Psa.9.6|a
בְּנֶשֶׁךְ|for interest|Psa.15.5|n
יָעֹז|it prevail|Psa.9.20|a
בַּמִּסְתָּרִים|in hiding places|Psa.10.8|n
בְּגֵאוּת|with pride|Psa.17.10|n
גָּמַר|he has come to an end|Psa.12.2|a
אֲפָפוּנִי|they encompassed me|Psa.18.5|a
כְּבֹר|according to the cleanness of|Psa.18.21|n
בְּסֻכֹּה|in its lair|Psa.10.9|n
אֲמָרַי|my words|Psa.5.2|n
יָגַעְתִּי|I have become weary|Psa.6.7|a
וָכַעַס|and vexation|Psa.10.14|n
הוֹדְךָ|your splendor|Psa.8.2|n
עֲלִילָה|deed|Psa.14.1|n
וְחַטָּאִים|and sinners|Psa.1.5|o
יִלְעַג|he mocks|Psa.2.4|a
לְשֵׁמַע|to the hearing of|Psa.18.45|n
וַתְּאַזְּרֵנִי|and you girded me|Psa.18.40|a
מִגַּעֲרָתְךָ|from your rebuke|Psa.18.16|n
קָדְקֳדוֹ|his scalp|Psa.7.17|n
טָבְעוּ|they have sunk|Psa.9.16|a
בְּמִסְתָּרִים|in hiding places|Psa.17.12|n
עַרְשִׂי|my couch|Psa.6.7|n
וְרוֹזְנִים|and rulers|Psa.2.2|o
שׁוֹרְרָי|my enemies|Psa.5.9|n
עָשְׁשָׁה|it has wasted away|Psa.6.8|a
נֶאֱלָחוּ|they are corrupt|Psa.14.3|a
תְּהִלָּתֶיךָ|your praises|Psa.9.15|n
פָּעָל|he does do|Psa.11.3|a
שַׁדּוּנִי|they have assailed me|Psa.17.9|a
שִׁנֵּי|the teeth of|Psa.3.8|n
הַדִּיחֵמוֹ|banish them|Psa.5.11|a
צוֹרְרִי|my opposer|Psa.7.5|o
צוֹרְרֶיךָ|your opposers|Psa.8.3|o
צוֹרְרָיו|his opposers|Psa.10.5|o
וְאַשִּׂיגֵם|and I overtook them|Psa.18.38|o
נֵרִי|my lamp|Psa.18.29|n
יִסְמְכֵנִי|he sustains me|Psa.3.6|a
אֶרְחָמְךָ|I love you|Psa.18.2|a
מִשְׁכַּבְכֶם|your bed|Psa.4.5|n
תַּקְשִׁיב|you cause to pay attention|Psa.10.17|a
בְּיִרְאָה|with fear|Psa.2.11|n
בְּיִרְאָתֶךָ|in your fear|Psa.5.8|n
וַיָּגֶל|and it rejoiced|Psa.16.9|a
חַלְּצָה|rescue|Psa.6.5|a
וָאֲחַלְּצָה|and I have rescued|Psa.7.5|a
נִבְזֶה|despised|Psa.15.4|o
יְחַלְּצֵנִי|he rescued me|Psa.18.20|a
נוֹסְדוּ|they seat themselves|Psa.2.2|a
הִוָּסְרוּ|let yourselves be instructed|Psa.2.10|a
תְּיַסְּרֵנִי|you discipline me|Psa.6.2|a
יִסַּדְתָּ|you have established|Psa.8.3|a
יֵהָרֵסוּן|they will be torn down|Psa.11.3|a
יִסְּרוּנִי|they have instructed me|Psa.16.7|a
וּבַחֲרוֹנוֹ|and in his fury|Psa.2.5|n
רִגְזוּ|tremble|Psa.4.5|a
יִרְגָּזוּ|they trembled|Psa.18.8|a
יְבַהֲלֵמוֹ|he terrifies them|Psa.2.5|a
נְחֵנִי|lead me|Psa.5.9|a
נִבְהֲלָה|it is disturbed|Psa.6.4|a
חֶפְצִי|my delight|Psa.16.3|n
לִמְשִׁיחוֹ|to his anointed|Psa.18.51|n
וְתִירוֹשָׁם|and their new wine|Psa.4.8|n
נָמוֹטּוּ|they have been shaken|Psa.17.5|a
גָּמַלְתִּי|I have repaid|Psa.7.5|a
בְּפֹעַל|by the work of|Psa.9.17|n
אִמֲרוֹת|the words of|Psa.12.7|n
אֲמָרוֹת|words|Psa.12.7|n
אִמְרָתִי|my utterance|Psa.17.6|n
יִגְמְלֵנִי|he has dealt with me|Psa.18.21|a
יִשְׂחָק|he laughs|Psa.2.4|a
וַאֲצַפֶּה|so I may watch|Psa.5.4|o
מָחִיתָ|you have wiped out|Psa.9.6|a
בְּמָשְׁכוֹ|when he drags away|Psa.10.9|o
הַכְרִיעֵהוּ|make bow him down|Psa.17.13|a
סִתְרוֹ|his covering|Psa.18.12|n
תַּכְרִיעַ|you made bow down|Psa.18.40|a
נַשְּׁקוּ|kiss|Psa.2.12|a
הַאֲשִׁימֵם|hold guilty them|Psa.5.11|a
בְּעַבְרוֹת|on the furi of|Psa.7.7|n
כּוֹסָם|their cup|Psa.11.6|n
וְכוֹסִי|and my cup|Psa.16.5|n
רָשַׁעְתִּי|I have acted wickedly|Psa.18.22|a
וְיֹנְקִים|and suckling-children|Psa.8.3|n
צָרוּף|refined|Psa.12.7|o
חֲסִידְךָ|your faithful|Psa.16.10|o
צְרַפְתַּנִי|you have tested me|Psa.17.3|a
גְּדוּד|a marauding band|Psa.18.30|n
יִצְפֹּנוּ|they lie hidden|Psa.10.8|a
וְכִכְפִיר|and like a young lion|Psa.17.12|n
וּצְפוּנְךָ|and your treasured|Psa.17.14|o
וּכְלָיוֹת|and kidneys|Psa.7.10|n
אֶצְבְּעֹתֶיךָ|your fingers|Psa.8.4|n
טָמָנוּ|they had hidden|Psa.9.16|a
בַּעֲצוּמָיו|among his mighty|Psa.10.10|o
עָבֵי|the dark clouds of|Psa.18.12|n
עָבָיו|his dark clouds|Psa.18.13|n
תַּשְׁפִּיל|you bring low|Psa.18.28|a
לִכְלִמָּה|ignominy|Psa.4.3|n
וְדֹמּוּ|and be silent|Psa.4.5|a
בִּכְיִי|my weeping|Psa.6.9|n
רִשְׁעוֹ|his wickedness|Psa.10.15|n
מִטָּתִי|my bed|Psa.6.7|n
יִבְחֲנוּ|they test|Psa.11.4|a
יִבְחָן|he tests|Psa.11.5|a
בָּחַנְתָּ|you have tested|Psa.17.3|a
לֵצִים|mockers|Psa.1.1|o
תַּעְלִים|you do hide|Psa.10.1|a
נְנַתְּקָה|let us tear off|Psa.2.3|o
וְאַדִּירֵי|and majestic|Psa.16.3|o
מוֹקְשֵׁי|the snares of|Psa.18.6|n
קַדְּמָה|confront|Psa.17.13|a
פַּלְּטָה|deliver|Psa.17.13|a
קִדְּמוּנִי|they confronted me|Psa.18.6|a
וַיָּעֹף|and he flew|Psa.18.11|a
יְקַדְּמוּנִי|they confronted me|Psa.18.19|a
מְפַלְּטִי|delivered me|Psa.18.49|o
נָסַכְתִּי|I have installed|Psa.2.6|a
הִרְחַבְתָּ|you have made wide|Psa.4.2|a
הַיְשַׁר|make straight|Psa.5.9|a
מִכַּעַס|from grief|Psa.6.8|n
יִטְרֹף|he should tear to pieces|Psa.7.3|a
נַגְבִּיר|we will make strong|Psa.12.5|a
רָגַל|he takes slander|Psa.15.3|a
אַסִּיךְ|I will pour out|Psa.16.4|a
לִטְרוֹף|to tear to pieces|Psa.17.12|o
יִבֹּלוּ|they wither|Psa.18.46|a
עֲבֹתֵימוֹ|their ropes|Psa.2.3|n
וְתָסֵךְ|and you may cover|Psa.5.12|o
נוּדִי|take flight|Psa.11.1|a
אֵידִי|my calamity|Psa.18.19|n
זִכְרֶךָ|remembrance of you|Psa.6.6|n
בְּדִמְעָתִי|with my tear|Psa.6.7|n
וּכְתֻמִּי|and according to my integrity|Psa.7.9|n
וַתְּחַסְּרֵהוּ|and you have made lack him|Psa.8.6|a
תְּנַפְּצֵם|you will smash them|Psa.2.9|a
הֱקִיצוֹתִי|I awoke|Psa.3.6|a
יְתָעֵב|he abhors|Psa.5.7|a
כַּצִּנָּה|like shield|Psa.5.13|n
וַיַּחְפְּרֵהוּ|and he has dug it|Psa.7.16|a
בְּרִשְׁתּוֹ|in his net|Psa.10.9|n
הִתְעִיבוּ|they do abominably|Psa.14.1|a
נָתַשְׁתָּ|you have plucked up|Psa.9.7|a
יָשֹׁחַ|he is bowed down|Psa.10.10|a
תּוֹמִיךְ|holding|Psa.16.5|o
וּבְרָקִים|and lightning flashes|Psa.18.15|n
מְשַׁוֶּה|made|Psa.18.34|o
וָאִישָׁנָה|and I slept|Psa.3.6|a
וְאִישָׁן|and I may sleep|Psa.4.9|o
עוֹלְלִים|children|Psa.8.3|n
וְדִינִי|and my cause|Psa.9.5|n
אִישַׁן|I should sleep|Psa.13.4|a
מַחְסֵהוּ|his refuge|Psa.14.6|n
לְעוֹלְלֵיהֶם|to their children|Psa.17.14|n
וְיִרְמֹס|and he may trample|Psa.7.6|o
וּדְגֵי|and the fish of|Psa.8.9|n
בְּגַאֲוַת|in the pride of|Psa.10.2|n
בִּמְזִמּוֹת|by schemes|Psa.10.2|n
מְזִמּוֹתָיו|his thoughts|Psa.10.4|n
יַקִּיפוּ|they surround|Psa.17.9|a
מִנֹּגַהּ|from brightness|Psa.18.13|n
אֲרִיקֵם|I poured them out|Psa.18.43|a
וְעָלֵהוּ|and its leafage|Psa.1.3|n
נָבָר|purifies himself|Psa.18.27|o
תִּתְבָּרָר|you show yourself pure|Psa.18.27|a
יַמְטֵר|he will rain down|Psa.11.6|a
מִבַּלְעֲדֵי|except|Psa.18.32|o
מִמִּסְגְּרוֹתֵיהֶם|from their strongholds|Psa.18.46|n
מֵרִבְבוֹת|from ten thousands of|Psa.3.7|n
וּבֹצֵעַ|and greedy for unjust gain|Psa.10.3|o
בְּמַעְגְּלוֹתֶיךָ|in your tracks|Psa.17.5|n
יְבַעֲתוּנִי|they overwhelmed me|Psa.18.5|a
זוּלָתִי|except|Psa.18.32|n
הַמְאַזְּרֵנִי|the has girded me|Psa.18.33|o
לַעֲרֹץ|to terrify|Psa.10.18|o
אַצְמִיתֵם|I destroyed them|Psa.18.41|a
יֶאֱנַף|he should be angry|Psa.2.12|a
יָגוֹן|sorrow|Psa.13.3|n
יָמִר|he changes|Psa.15.4|a
לִפְעֻלּוֹת|to the deeds of|Psa.17.4|n
וַיְהֻמֵּם|and he routed them|Psa.18.15|a
צַעֲדִי|my step|Psa.18.37|n
אֶמְחָצֵם|I shattered them|Psa.18.39|a
בַּנְּעִמִים|in pleasant|Psa.16.6|o
נְעִמוֹת|pleasant|Psa.16.11|o
זַמֹּתִי|I have resolved|Psa.17.3|a
וַיַּרְעֵם|and he thundered|Psa.18.14|a
כְּטִיט|like the mud of|Psa.18.43|n
מוֹרָה|terror|Psa.9.21|n
תִּסְעָדֵנִי|it has supported me|Psa.18.36|a
מוֹסְרוֹתֵימוֹ|their fetters|Psa.2.3|n
בְּאַנְחָתִי|by my groaning|Psa.6.7|n
כָּאַיָּלוֹת|like does|Psa.18.34|n
וְנִחֲתָה|and it will stretch|Psa.18.35|a
שָׁתוּל|planted|Psa.1.3|o
פֹּרֵק|tearing|Psa.7.3|o
בַּמִּסְתָּר|in hiding place|Psa.10.9|n
עַפְעַפָּיו|his eyelids|Psa.11.4|n
תְּמוּנָתֶךָ|your likeness|Psa.17.15|n
תִּדְּפֶנּוּ|it drives about it|Psa.1.4|a
עָתְקָה|it has grown weak|Psa.6.8|a
לְדֹלְקִים|into burning|Psa.7.14|o
יִדְלַק|he hotly pursues|Psa.10.2|a
אֲשֻׁרַי|my steps|Psa.17.5|n
אַשֻּׁרֵינוּ|our steps|Psa.17.11|n
וַתִּגְעַשׁ|and it shook|Psa.18.8|a
וַיִּתְגָּעֲשׁוּ|and they shook back and forth|Psa.18.8|a
כַּמֹּץ|like the chaff|Psa.1.4|n
גְּרוֹנָם|their throat|Psa.5.10|n
וְיַעְלְצוּ|and let them exult|Psa.5.12|o
וְאֶעֶלְצָה|and I will exult|Psa.9.3|o
שֹׂבַע|the abundance of|Psa.16.11|n
וּמוֹסְדֵי|and the foundations of|Psa.18.8|n
הִפְלָה|he has set apart|Psa.4.4|a
תַּעְטְרֶנּוּ|you surround him|Psa.5.13|a
תְּעַטְּרֵהוּ|you crown him|Psa.8.6|a
וַאֲלָפִים|and cattle|Psa.8.8|n
וְגָפְרִית|and sulfur|Psa.11.6|n
הַפְלֵה|make wonderful|Psa.17.7|a
מָעֲדוּ|they have slipped|Psa.18.37|a
בִּרְעָדָה|with trembling|Psa.2.11|n
שִׁבְעָתָיִם|sevenfold|Psa.12.7|n
פָּרִיץ|violent person|Psa.17.4|n
יִכְסוֹף|it longs|Psa.17.12|a
לַמֶּרְחָב|to roomy place|Psa.18.20|n
יַגִּיהַּ|he lightens|Psa.18.29|a
נוֹקֵשׁ|striking down|Psa.9.17|o
בְּמַאְרַב|in an ambush of|Psa.10.8|n
יִדְכֶּה|he is crushed|Psa.10.10|a
עַצְּבוֹתָם|their sorrows|Psa.16.4|n
כְּאִישׁוֹן|like the pupil of|Psa.17.8|n
מֵחֶלֶד|from world|Psa.17.14|n
מוֹסְדוֹת|the foundations of|Psa.18.16|n
לְמִשְׁעָן|a support|Psa.18.19|n
תִּתְפַּתָּל|you show yourself twisted|Psa.18.27|a
אֲדַלֶּג|I leap over|Psa.18.30|a
אַמְסֶה|I melt|Psa.6.7|a
לַדָּךְ|for the oppressed|Psa.9.10|o
וָתֹךְ|and oppression|Psa.10.7|n
וָדָךְ|and oppressed|Psa.10.18|o
מֵאַנְקַת|from the groaning of|Psa.12.6|n
וַיֵּדֶא|and he soared|Psa.18.11|a
שׁוּר|a wall|Psa.18.30|n
וְאֶשְׁחָקֵם|and I crushed them|Psa.18.43|o
אַשְׂחֶה|I make swim|Psa.6.7|a
עַלְמוּת|alumoth|Psa.9.1|o
לַחֲטוֹף|to seize|Psa.10.9|o
יַחְטֹף|he seizes|Psa.10.9|a`,
`מִרְמָה|deceit|Psa.34.14|n
אָרְחוֹת|the paths of|Psa.25.10|n
הָבוּ|ascribe|Psa.29.1|a
זוּ|which|Psa.31.5|o
הוֹד|splendor|Psa.21.6|n
חָסִיתִי|I have taken refuge|Psa.25.20|a
בֶּאֱמוּנָה|in faithfulness|Psa.33.4|n
תְּהִלָּתוֹ|his praise|Psa.34.2|n
רַחֲמֶיךָ|your compassion|Psa.25.6|n
בְּסֵתֶר|in the hiding place of|Psa.27.5|n
אֶמּוֹט|I will be shaken|Psa.30.7|a
שָׁחַת|pit|Psa.30.10|n
תְּרוּעָה|a shout of joy|Psa.27.6|n
רִנָּה|a shout of joy|Psa.30.6|n
קֹדֵר|mourning|Psa.35.14|o
יִשְׁעִי|my salvation|Psa.25.5|n
בֹּשֶׁת|shame|Psa.35.26|n
אֹמֶר|speech|Psa.19.3|n
פָּעַלְתָּ|you have done|Psa.31.20|a
תִּרְחַק|you be far|Psa.22.12|a
תַּנְחֵנִי|you guide me|Psa.31.4|a
טָמְנוּ|they have hidden|Psa.31.5|a
פָּצוּ|they have opened|Psa.22.14|a
לְבוּשִׁי|my clothing|Psa.22.19|n
שֹׁחַד|a bribe|Psa.26.10|n
פְּדֵנִי|redeem me|Psa.26.11|a
בָּזָה|he has despised|Psa.22.25|a
מְשִׁיחוֹ|his anointed|Psa.20.7|n
עֵגֶל|a calf|Psa.29.6|n
טוּבְךָ|your goodness|Psa.25.7|n
בֶּצַע|profit|Psa.30.10|n
בְּתֻמִּי|in my integrity|Psa.26.1|n
מִישׁוֹר|level ground|Psa.27.11|n
לְזֵכֶר|to the remembrance of|Psa.30.5|n
תַּחֲנוּנַי|my supplications|Psa.28.2|n
מִמְּכוֹן|from the place of|Psa.33.14|n
עָשׂוֹר|ten|Psa.33.2|n
נָאוָה|fitting|Psa.33.1|o
קַוֵּה|wait|Psa.27.14|a
הַשַּׁחַר|the dawn|Psa.22.1|n
וְיַחְפְּרוּ|and they may be abashed|Psa.35.26|o
חֲנֻכַּת|the dedication of|Psa.30.1|n
בְּהַדְרַת|in the adornment of|Psa.29.2|n
נְרַנְּנָה|we will shout for joy|Psa.20.6|o
וְיַאֲמֵץ|so may it show strength|Psa.27.14|a
כָּרְעוּ|they bow down|Psa.20.9|a
מָעוּזִּי|my place of refuge|Psa.31.5|n
יֶאְשְׁמוּ|they will be held guilty|Psa.34.23|a
עָצוּם|numerous|Psa.35.18|o
מָנַעְתָּ|you have withheld|Psa.21.3|a
מֵרֶשֶׁת|from net|Psa.25.15|n
חָפְרוּ|they have dug|Psa.35.7|a
בְּשַׁוְּעִי|when I cry for help|Psa.28.2|o
שִׁוַּעְתִּי|I cried for help|Psa.30.3|a
בָּלוּ|they became worn out|Psa.32.3|a
יְחִידָתִי|my only|Psa.22.21|o
הֶחָפֵץ|desiring|Psa.34.13|o
וְנֹפֶת|and the honey of|Psa.19.11|n
שִׁנֵּימוֹ|their teeth|Psa.35.16|n
מִדְּבַשׁ|more than honey|Psa.19.11|n
לַשָּׁוְא|to falsehood|Psa.24.4|n
אָגִילָה|I will rejoice|Psa.31.8|o
וּנְחֵנִי|and lead me|Psa.27.11|a
סֵתֶר|a hiding place|Psa.32.7|n
יִשְׁעוֹ|his salvation|Psa.24.5|n
כִּלְיוֹתַי|my kidneys|Psa.26.2|n
בֶּכִי|weeping|Psa.30.6|n
בְּחָנֵנִי|test me|Psa.26.2|a
פִּקּוּדֵי|the precepts of|Psa.19.9|n
תֹּם|integrity|Psa.25.21|n
רֶגַע|a moment|Psa.30.6|n
וְצִנָּה|and body shield|Psa.35.2|n
עֶזְרֵנוּ|our help|Psa.33.20|n
הָרָקִיעַ|the firmament|Psa.19.2|n
בְּמַעְגְּלֵי|in the tracks of|Psa.23.3|n
וְנִמְשַׁלְתִּי|and I will be equal|Psa.28.1|a
דְּבִיר|the innermost room of|Psa.28.2|n
אַיָּלוֹת|does|Psa.29.9|n
וָבוּז|and contempt|Psa.31.19|n
פָּז|pure gold|Psa.21.4|n
בַּמֶּרְחָב|in roomy place|Psa.31.9|n
פְּדֵה|redeem|Psa.25.22|a
יְעָרוֹת|forests|Psa.29.9|n
פָּדִיתָה|you have redeemed|Psa.31.6|a
פּוֹדֶה|redeeming|Psa.34.23|o
אֹרְחוֹתֶיךָ|your paths|Psa.25.4|n
תִּרְחָק|you be distant|Psa.22.20|a
לְרָצוֹן|for acceptance|Psa.19.15|n
בִּרְצוֹנוֹ|in his favor|Psa.30.6|n
מֵחָזָק|from a person strong|Psa.35.10|o
וַעֲמָלִי|and my trouble|Psa.25.18|n
לַחֲזוֹת|to look|Psa.27.4|o
צָעֲקוּ|they cry out|Psa.34.18|a
מֻדְבָּק|made to cling to|Psa.22.16|o
צֹרְרָי|my opposers|Psa.23.5|o
צֹרְרַי|my opposers|Psa.31.12|o
וְהַרְנִינוּ|and shout for joy|Psa.32.11|a
רַנְּנוּ|shout for joy|Psa.33.1|a
יְבַלְּעֵם|he will swallow them up|Psa.21.10|a
קִוִּיתִיךָ|I have waited for you|Psa.25.21|a
וְקַוֵּה|and wait|Psa.27.14|a
שַׂקִּי|my sackcloth|Psa.30.12|n
וּפַחַד|and a dread|Psa.31.12|n
בִּלַּעֲנוּהוּ|we have swallowed him|Psa.35.25|a
נְעוּרַי|my youth|Psa.25.7|n
וַיְגָרֲשֵׁהוּ|and he drove him away|Psa.34.1|a
יָגֶל|he exults|Psa.21.2|a
וּנְזַמְּרָה|and we will sing praises|Psa.21.14|o
יְזַמֶּרְךָ|it may sing praises to you|Psa.30.13|a
תָּגִיל|it will rejoice|Psa.35.9|a
נַקֵּנִי|acquit me|Psa.19.13|a
וְנִקֵּיתִי|and I will be acquitted|Psa.19.14|a
וַנִּתְעוֹדָד|and we have kept upright|Psa.20.9|a
וּבְזוּי|and despised of|Psa.22.7|o
וַיְחַלְּצֵם|and he rescued them|Psa.34.8|a
מְאִירַת|enlightening|Psa.19.9|o
תּוֹלַעַת|a worm|Psa.22.7|n
נְקִי|a innocent of|Psa.24.4|o
יֶהֶרְסֵם|he will tear them down|Psa.28.5|a
בְּהִוָּסְדָם|when they seated themselves|Psa.31.14|o
צָדְקוּ|they are righteous|Psa.19.10|a
מַעַלְלֵיהֶם|their deeds|Psa.28.4|n
יִחַלְנוּ|we hope|Psa.33.22|a
יָנִיעוּ|they shake|Psa.22.8|a
תִּטְּשֵׁנִי|you abandon me|Psa.27.9|a
יַנְחֵנִי|he guides me|Psa.23.3|a
לְמִרְמָה|to deceit|Psa.24.4|n
נִבְהָל|disturbed|Psa.30.8|o
מִרְמוֹת|deceit|Psa.35.20|n
מִלֵּיהֶם|their words|Psa.19.5|n
וּמְלוֹאָהּ|and what fills it|Psa.24.1|n
כְּפָעֳלָם|according to their work|Psa.28.4|n
יֶחֱסֶה|he takes refuge|Psa.34.9|a
יֵשַׁע|the salvation of|Psa.20.7|n
וְנַסֵּנִי|and put me to test|Psa.26.2|a
וְיִשְׁעִי|and my salvation|Psa.27.1|n
תִּמְשְׁכֵנִי|you drag me away|Psa.28.3|a
וּמָעוֹז|and the refuge of|Psa.28.8|n
קְצוֹתָם|their ends|Psa.19.7|n
יֶאְשָׁמוּ|they will be held guilty|Psa.34.22|a
כּוֹסִי|my cup|Psa.23.5|n
לִתְשׁוּעָה|for victory|Psa.33.17|n
צָרְפָה|test|Psa.26.2|a
כְּלָבִים|dogs|Psa.22.17|n
כֶּלֶב|a dog|Psa.22.21|n
יִצְפְּנֵנִי|he will conceal me|Psa.27.5|a
תִּצְפְּנֵם|you hide them|Psa.31.21|a
מִכְּפִירִים|from young lions|Psa.35.17|n
בְּסֻכָּה|in a shelter|Psa.31.21|n
יַרְבִּיצֵנִי|he makes lie me down|Psa.23.2|a
בֶּהָדָר|with majesty|Psa.29.4|n
יִדֹּם|it may be silent|Psa.30.13|a
חֲשֹׂךְ|keep back|Psa.19.14|a
נָדְדוּ|they flee|Psa.31.12|a
יָשִׂישׂ|it rejoices|Psa.19.6|a
מוֹצָאוֹ|its going forth|Psa.19.7|n
מַחְכִּימַת|making wise|Psa.19.8|o
תָּשִׂישׂ|it will exult|Psa.35.9|a
תְּקַדְּמֶנּוּ|you meet him|Psa.21.4|a
וַתְּפַלְּטֵמוֹ|and you delivered them|Psa.22.5|a
יְפַלְּטֵהוּ|let him rescue him|Psa.22.9|a
וְעֵדֹתָיו|and his testimonies|Psa.25.10|n
טֹרֵף|tearing|Psa.22.14|o
הִרְחִיבוּ|they have made wide|Psa.25.17|a
אֶפְחָד|I will be in dread|Psa.27.1|a
בְּכַעַס|with grief|Psa.31.10|n
וַיַּרְחִיבוּ|and they have opened wide|Psa.35.21|a
רָשׁוּ|they are in want|Psa.34.11|a
אֶחְסָר|I lack|Psa.23.1|a
בְּמִישׁוֹר|on level ground|Psa.26.12|n
יַחְסְרוּ|they lack|Psa.34.11|a
נִזְהָר|warned|Psa.19.12|o
מְנֻחוֹת|rest|Psa.23.2|n
בְּשַׁנּוֹתוֹ|when he changed|Psa.34.1|o
רִשְׁתָּם|their net|Psa.35.7|n
וְרִשְׁתּוֹ|and his net|Psa.35.8|n
וְהָקִיצָה|and awake|Psa.35.23|a
קַוָּם|their line|Psa.19.5|n
עֶזְרְךָ|your help|Psa.20.3|n
תְּשַׁוֶּה|you place|Psa.21.6|a
שֶׁכֶם|a shoulder|Psa.21.13|n
נָמֵס|it has melted|Psa.22.15|a
וּבְשַׁוְּעוֹ|and when he cried for help|Psa.22.25|o
מְצוּדוֹת|strongholds|Psa.31.3|n
שַׁחוֹתִי|I bowed|Psa.35.14|a
שְׂמֵחֵי|joyful of|Psa.35.26|o
כְּחָתָן|like a bridegroom|Psa.19.6|n
וְשֹׁאֵג|and roaring|Psa.22.14|o
וְלִשֲׁכֵנַי|and to my neighbors|Psa.31.12|n
הִקִּיפוּנִי|they have encircled me|Psa.22.17|a
גְּמוּלָם|their recompense|Psa.28.4|n
לַהֲבוֹת|the flames of|Psa.29.7|n
בְּגַאֲוָה|with pride|Psa.31.19|n
וְהָרֵק|and draw out|Psa.35.3|a
יַלְעִגוּ|they mock|Psa.22.8|a
מְעוֹן|the habitation of|Psa.26.8|n
כַּחֶרֶשׂ|like earthenware|Psa.22.16|n
יֶחְפָּרוּ|they be abashed|Psa.34.6|a
תֶּחֱשֶׁה|you should be silent|Psa.28.1|a
וַיַּעֲלֹז|and it exulted|Psa.28.7|a
מִסְפְּדִי|my wailing|Psa.30.12|n
מַכְאוֹבִים|pains|Psa.32.10|n
כְּפֶרֶד|like a mule|Psa.32.9|n
נַגֵּן|to play|Psa.33.3|o
וָיֹשֶׁר|and uprightness|Psa.25.21|n
פְּעֻלֹּת|the deeds of|Psa.28.5|n
בְּיָגוֹן|in sorrow|Psa.31.11|n
עֶדְיוֹ|its trapping|Psa.32.9|n
חִכְּתָה|it waits|Psa.33.20|a
מִזֵּדִים|from presumptuous|Psa.19.14|o
הִרְעִים|he thunders|Psa.29.3|a
לַמַּבּוּל|to the flood|Psa.29.10|n
זָמָמוּ|they plotted|Psa.31.14|a
טַעְמוֹ|his sense|Psa.34.1|n
וְרָעֵבוּ|and they are hungry|Psa.34.11|a
בְּשׁוֹאָה|in destruction|Psa.35.8|n
בְּחַנְפֵי|godless of|Psa.35.16|o
מִשֹּׁאֵיהֶם|from their ravages|Psa.35.17|n
וּמְתוּקִים|and sweet|Psa.19.11|o
בִּנְאוֹת|in the pastures of|Psa.23.2|n
וּמִשְׁעַנְתֶּךָ|and your staff|Psa.23.4|n
יָחִיד|solitary|Psa.25.16|o
לְהַרְרִי|to my mountain|Psa.30.8|n
אַיֶּלֶת|the doe of|Psa.22.1|n
דִּשַּׁנְתָּ|you have refreshed|Psa.23.5|a
בַּאֲנָחָה|with groaning|Psa.31.11|n
כֹּנֵס|gathering|Psa.33.7|o
טַעֲמוּ|taste|Psa.34.9|a
יְנַהֲלֵנִי|he leads me|Psa.23.2|a
וּתְנַהֲלֵנִי|and you lead me|Psa.31.4|o
וּמִפַּז|and more than pure gold|Psa.19.11|n
בְּמֵיתָרֶיךָ|on your bowstrings|Psa.21.13|n
יַפְטִירוּ|they make a separation|Psa.22.8|a
רֵמִים|wild oxen|Psa.22.22|n
וַיַּרְקִידֵם|and he made skip them|Psa.29.6|a
רְאֵמִים|wild oxen|Psa.29.6|n
דִּבַּת|the slander of|Psa.31.14|n
מַלְקוֹחָי|my jaws|Psa.22.16|n
יַעַלְצוּ|they exult|Psa.25.2|a
מָגוֹר|terror|Psa.31.14|n
חֲטָאָה|sin|Psa.32.1|n
הֵנִיא|he frustrates|Psa.33.10|a
כְּמֹץ|like chaff|Psa.35.5|n
דּוֹחֶה|pushing|Psa.35.5|o
כַּאֲבֶל|like a mourner of|Psa.35.14|o
בָּרָה|clean|Psa.19.9|o
שַׁאֲגָתִי|my cry of distress|Psa.22.2|n
שִׁקַּץ|he has detested|Psa.22.25|a
מִמְּצוּקוֹתַי|from my distresses|Psa.25.17|n
אֶמְעָד|I will slip|Psa.26.1|a
בְּנֹעַם|on the kindness of|Psa.27.4|n
וּלְבַקֵּר|and to inquire|Psa.27.4|o
בְּשַׁאֲגָתִי|in my cry of distress|Psa.32.3|n
יְחַוֶּה|it shows forth|Psa.19.3|a
מֵחַמָּתוֹ|from its heat|Psa.19.7|n
גֹּחִי|drawing me forth|Psa.22.10|o
כִּתְּרוּנִי|they have encircled me|Psa.22.13|a
לְמָחוֹל|into dancing|Psa.30.12|n
לְשֵׁטֶף|to a flood of|Psa.32.6|n
כַּנֵּד|like heap|Psa.33.7|n
וְנָהָרוּ|and they are radiant|Psa.34.6|a
תִּשְׁפְּתֵנִי|you put me|Psa.22.16|a
דִּלִּיתָנִי|you have drawn me up|Psa.30.2|a
יִקְרְצוּ|let them wink|Psa.35.19|a
וּתְקוּפָתוֹ|and its circuit|Psa.19.7|n
וְהֶגְיוֹן|and the meditation of|Psa.19.15|n
נִדְגֹּל|we will raise a banner|Psa.20.6|a
כַּדּוֹנָג|like wax|Psa.22.15|n
בְּמֶתֶג|with bridle|Psa.32.9|n
וָרֶסֶן|and halter|Psa.32.9|n
וַחֲלַקְלַקּוֹת|and slippery places|Psa.35.6|n
וּבְצַלְעִי|and at my stumbling|Psa.35.15|n`,
`מִזְמוֹר|a psalm|Psa.38.1|n
אָחוֹר|backwards|Psa.40.15|n
הַוּוֹת|destruction|Psa.38.13|n
חוּשָׁה|make haste|Psa.38.23|a
אֱמוּנָתְךָ|your faithfulness|Psa.36.6|n
בְּלִיַּעַל|worthlessness|Psa.41.9|n
קִוִּיתִי|I waited for|Psa.40.2|a
תִּמּוֹט|it will be shaken|Psa.46.6|a
לְעֶזְרָתִי|to my help|Psa.38.23|n
בִּתְרוּעָה|with a shout of joy|Psa.47.6|n
לִשְׁכֵנֵינוּ|to our neighbors|Psa.44.14|n
אֲפִיקֵי|the channels of|Psa.42.2|n
סֶלַע|a rock|Psa.40.3|n
וּמִרְמָה|and deceit|Psa.36.4|n
עַתּוּדִים|goats|Psa.50.9|n
רַעֲנָן|luxuriant|Psa.37.35|o
עֶזְרָתִי|my help|Psa.40.18|n
מְהֵרָה|quickly|Psa.37.2|o
הוֹחִילִי|wait|Psa.42.6|a
תִּשְׁתּוֹחֲחִי|you are bowed down|Psa.42.6|a
יִפְדֶּה|he will redeem|Psa.49.16|a
חִצֶּיךָ|your arrows|Psa.38.3|n
מִשְׁכָּבוֹ|his bed|Psa.36.5|n
וּלְאֻמִּים|and peoples|Psa.47.4|n
תּוֹכָחוֹת|arguments|Psa.38.15|n
זָנַחְתָּ|you have rejected|Psa.44.10|a
דּוּמִיָּה|silence|Psa.39.3|n
בָּשְׁתָּם|their shame|Psa.40.16|n
כֶּחָצִיר|like grass|Psa.37.2|n
מִבְטַחוֹ|his trust|Psa.40.5|n
חֲפֵצֵי|desirous of|Psa.40.15|o
לַעַג|mockery|Psa.44.14|n
מָהִיר|skilled|Psa.45.2|o
רְצֵה|be pleased|Psa.40.14|a
יִרְצוּ|they take delight|Psa.49.14|a
סוֹמֵךְ|supporting|Psa.37.24|o
הֶרֶף|refrain|Psa.37.8|a
זַמֵּרוּ|sing praises|Psa.47.7|a
תָּגֵלְנָה|they will be glad|Psa.48.12|a
וְאָעִידָה|and I will warn|Psa.50.7|o
הוֹחָלְתִּי|I have waited|Psa.38.16|a
עָשְׁרָם|their rich|Psa.49.7|n
יֶהֱמָיוּן|people are in turmoil|Psa.39.7|a
תֶּהֱמִי|you are in turmoil|Psa.42.12|a
לֹוֶה|borrowing|Psa.37.21|o
לָדִין|to judge|Psa.50.4|o
תִּזְנַח|you reject|Psa.44.24|a
לְמִשְׂגָּב|to a refuge|Psa.48.4|n
בִּיקָר|in honor|Psa.49.13|n
נִמְשַׁל|he is like|Psa.49.13|a
נִדְמוּ|they are destroyed|Psa.49.13|a
נָסוֹג|it had turned back|Psa.44.19|a
מִטִּיט|from the mud of|Psa.40.3|n
בְּלַחַץ|in the oppression of|Psa.42.10|n
בְּהַרְרֵי|on the hills of|Psa.50.10|n
עֶרֶשׂ|a couch of|Psa.41.4|n
צָמְאָה|it thirsts|Psa.42.3|a
נֶאֱלַמְתִּי|I was dumb|Psa.39.3|a
מְתֹם|soundness|Psa.38.4|n
נִקְלֶה|burning|Psa.38.8|o
תַּעֲרֹג|it pants|Psa.42.2|a
שַׁתּוּ|they have been appointed|Psa.49.15|a
תּוֹכִיחֵנִי|you rebuke me|Psa.38.2|a
גְּאוֹן|the pride of|Psa.47.5|n
הַאֲזִינוּ|give ear|Psa.49.2|a
וּמִרְמוֹת|and deceit|Psa.38.13|n
וּמְלֹאָהּ|and what fills it|Psa.50.12|n
וּמִתְנַקֵּם|and an avenger|Psa.44.17|o
תְּשׁוּעָתִי|my salvation|Psa.38.23|n
תְּשׁוּעָתֶךָ|your salvation|Psa.40.17|n
כִּחַדְתִּי|I have hidden|Psa.40.11|a
מֵעָי|my inward parts|Psa.40.9|n
וְתוֹדָה|and thanksgiving|Psa.42.5|n
וַהֲדָרְךָ|and your majesty|Psa.45.5|n
זָקַנְתִּי|I am old|Psa.37.25|a
וַיִּרְדּוּ|and they ruled|Psa.49.15|a
בְּחָלְיוֹ|in his sickness|Psa.41.4|n
מַחֲסֶה|a refuge|Psa.46.2|n
יֹפִי|beauty|Psa.50.2|n
כָּרִים|pastures|Psa.37.20|n
עֲקֵבַי|my heels|Psa.49.6|n
כָּעָשׁ|like moth|Psa.39.12|n
אֲשֻׁרָי|my steps|Psa.40.3|n
שְׁנוּנִים|sharpened|Psa.45.6|o
יִשְׂטְנוּנִי|they accuse me|Psa.38.21|a
תַּעֲלֻמוֹת|the secrets of|Psa.44.22|n
וָקֶלֶס|and derision|Psa.44.14|n
מִפְעֲלוֹת|the works of|Psa.46.9|n
קַצְוֵי|the ends of|Psa.48.11|n
וּפְדֵנוּ|and redeem us|Psa.44.27|a
אוֹכִיחֶךָ|I rebuke you|Psa.50.8|a
אוֹכִיחֲךָ|I will rebuke you|Psa.50.21|a
חָדַל|he has ceased|Psa.36.4|a
וְהִתְחוֹלֵל|and wait longingly|Psa.37.7|a
וַתִּטָּעֵם|and you planted them|Psa.44.3|a
אָרְחֶךָ|your path|Psa.44.19|n
וְחָדַל|and he will cease|Psa.49.9|a
תְּהִלָּתְךָ|your praise|Psa.48.11|n
וּמַחְשְׁבֹתֶיךָ|and your plans|Psa.40.6|n
רְצוֹנְךָ|your will|Psa.40.9|n
רְצִיתָם|you took pleasure in them|Psa.44.4|a
וּמִדַּת|and the measure of|Psa.39.5|n
חֲזוּ|see|Psa.46.9|a
וְעַוְלָה|and injustice|Psa.43.1|n
הִשִּׂיגוּנִי|they have overtaken me|Psa.40.13|a
הוּצַק|it has been poured|Psa.45.3|a
וְקֹוֵי|and wait for|Psa.37.9|o
וְסוֹמֵךְ|and sustaining|Psa.37.17|o
מִגְדָּלֶיהָ|its towers|Psa.48.13|n
הַרְפּוּ|be quiet|Psa.46.11|a
יָרִיעַ|he shouts in triumph|Psa.41.12|a
חֲגוֹר|gird|Psa.45.4|a
אֲחַלֶּצְךָ|I will rescue you|Psa.50.15|a
נֵצַח|perpetuity|Psa.49.20|n
יְפֵה|beautiful of|Psa.48.3|o
וּפֹשְׁעִים|and transgressors|Psa.37.38|o
זֵרִיתָנוּ|you have scattered us|Psa.44.12|a
שַׁמּוֹת|desolations|Psa.46.9|n
וַתַּכְלִימֵנוּ|and you have humiliated us|Psa.44.10|a
מָטוּ|they shook|Psa.46.7|a
יֶחֱסָיוּן|they take refuge|Psa.36.8|a
חָסוּ|they have taken refuge|Psa.37.40|a
מְשֹׁךְ|prolong|Psa.36.11|a
כִּיקַר|like a splendid of|Psa.37.20|o
צוֹפֶה|watching|Psa.37.32|o
מָעוּזָּם|their place of refuge|Psa.37.39|n
עָנְיֵנוּ|our affliction|Psa.44.25|n
יַרְשִׁיעֶנּוּ|he will condemn as guilty him|Psa.37.33|a
וּתְשׁוּעַת|and the salvation of|Psa.37.39|n
וּתְשׁוּעָתְךָ|and your salvation|Psa.40.11|n
וְגַלֶּיךָ|and your waves|Psa.42.8|n
הָמוּ|they were in a tumult|Psa.46.7|a
בְּאַרְמְנוֹתֶיהָ|in its fortresses|Psa.48.4|n
יְנַהֲגֵנוּ|he will guide us|Psa.48.15|a
דּוֹם|be still|Psa.37.7|a
וּבֹשֶׁת|and the shame of|Psa.44.16|n
וַהֲדָרֶךָ|and your majesty|Psa.45.4|n
יִרְעֲשׁוּ|they will shake|Psa.46.4|a
דִּמִּינוּ|we have reflected on|Psa.48.10|a
דִּמִּיתָ|you imagined|Psa.50.21|a
בְּקֶצְפְּךָ|in your anger|Psa.38.2|n
נוֹעֲדוּ|they assembled|Psa.48.5|a
בְּתוֹכָחוֹת|with rebukes|Psa.39.12|n
תַּנִּים|jackals|Psa.44.20|n
יַרְכְּתֵי|the remotest parts of|Psa.48.3|n
יַחֲקָר|he will search out|Psa.44.22|a
וּמַלְוֶה|and lending|Psa.37.26|o
וַיְפַלְּטֵם|and he delivered them|Psa.37.40|a
יְפַלְּטֵם|he delivers them|Psa.37.40|a
עֶזְרָה|a help|Psa.46.2|n
יִבּוֹלוּן|they will fade|Psa.37.2|a
בֶּעָשָׁן|in smoke|Psa.37.20|n
אִוַּלְתִּי|my folly|Psa.38.6|n
חֲמוּדוֹ|his desired|Psa.39.12|o
עֲגָלוֹת|carts|Psa.46.10|n
אֶטְרֹף|I should tear to pieces|Psa.50.22|a
תְּנִדֵנִי|it make me wander|Psa.36.12|a
כַּצָּהֳרָיִם|like the noontide|Psa.37.6|n
בִּשַּׂרְתִּי|I have borne news|Psa.40.10|a
מִישֹׁר|uprightness|Psa.45.7|n
הַשָּׁחַת|the pit|Psa.49.10|n
וַעֲנָוִים|and humble|Psa.37.11|o
מְבֹאוֹ|its setting|Psa.50.1|n
שַׁחֹתִי|I am bent over|Psa.38.7|a
סְחַרְחַר|it palpitates|Psa.38.11|a
חַם|it became hot|Psa.39.4|a
בִּמְגִלַּת|in the scroll of|Psa.40.8|n
תָּמַכְתָּ|you have supported|Psa.41.13|a
תִּשְׁתּוֹחָח|it is bowed down|Psa.42.7|a
עָרִיץ|ruthless|Psa.37.35|o
שָׁאַגְתִּי|I roar|Psa.38.9|a
תַּאֲוָתִי|my desire|Psa.38.10|n
עָצֵמוּ|they are numerous|Psa.38.20|a
זְנַחְתָּנִי|you have rejected me|Psa.43.2|a
תִּישַׁן|you do sleep|Psa.44.24|a
לִסְפּוֹתָהּ|to snatch it away|Psa.40.15|o
בְּגַאֲוָתוֹ|at its swelling|Psa.46.4|n
וְהַקִּיפוּהָ|and go round it|Psa.48.13|a
גּוֹל|roll|Psa.37.5|a
שָׁאוֹן|roaring|Psa.40.3|n
בְּצַלְמָוֶת|with deep darkness|Psa.44.20|n
כְּאֶזְרָח|like a native tree|Psa.37.35|n
הִבְאִישׁוּ|they stink|Psa.38.6|a
נַעֲוֵיתִי|I am bent down|Psa.38.7|a
אֶכְלָא|I restrain|Psa.40.10|a
תִּכְלָא|you will withhold|Psa.40.12|a
תָּמוּג|it melted|Psa.46.7|a
חִידָתִי|my riddle|Psa.49.5|n
כָּפְרוֹ|his ransom|Psa.49.8|n
יַעֲשִׁר|he will become rich|Psa.49.17|a
וּמַכְאוֹבִי|and my pain|Psa.38.18|n
הֶחֱשֵׁיתִי|I was silent|Psa.39.3|a
וְאֻשַּׁר|and he will be called blessed|Psa.41.3|a
חוֹגֵג|celebrating a festival|Psa.42.5|o
מִדֶּשֶׁן|from the fatness of|Psa.36.9|n
וּמִתְעָרֶה|and spreading himself|Psa.37.35|o
הָשַׁע|smear|Psa.39.14|a
בִּמְחִירֵיהֶם|by their price|Psa.44.13|n
יִרְוְיֻן|they take their fill|Psa.36.9|a
יוּטָל|he will be thrown down|Psa.37.24|a
נֶעְכָּר|it was stirred up|Psa.39.3|a
תּוֹשָׁב|a resident alien|Psa.39.13|n
כָּרִיתָ|you dug|Psa.40.7|a
עָקֵב|a heel|Psa.41.10|n
וְקִצֵּץ|and he cuts in two|Psa.46.10|a
זֹמֵם|plotting|Psa.37.12|o
כֵּסֶל|stupidity|Psa.49.14|n
אֶרְעַב|I will be hungry|Psa.50.12|a
כְּהַרְרֵי|like the mountains of|Psa.36.7|n
יִסְעָדֶנּוּ|he will sustain him|Psa.41.4|a
נָבוּס|we tread down|Psa.44.6|a
וְלַחֲצֵנוּ|and our oppression|Psa.44.25|n
מֵחֲבֵרֶיךָ|more than your companions|Psa.45.8|n
מֹר|myrrh|Psa.45.9|n
לִטְבוֹחַ|to slaughter|Psa.37.14|o
נִחֲתוּ|they have penetrated|Psa.38.3|a
וַתִּנְחַת|and it has come down|Psa.38.3|a
וְאַנְחָתִי|and my sighing|Psa.38.10|n
שַׁוְעָתִי|my cry for help|Psa.40.2|n
כְּאַיָּל|like a deer|Psa.42.2|n
נְנַגֵּחַ|we gore|Psa.44.6|a
שָׁסוּ|they have plundered|Psa.44.11|a
וְיֵקַר|so it may be costly|Psa.49.9|o
וְהִתְעַנַּג|and take delight|Psa.37.4|a
וְהִתְעַנְּגוּ|and they will take delight|Psa.37.11|a
נָמַקּוּ|they fester|Psa.38.6|a
פְּלָגָיו|its streams|Psa.46.5|n
אֲשֻׁרָיו|his steps|Psa.37.31|n
כְּחֵרֵשׁ|like a deaf|Psa.38.14|o
גִּילִי|my rejoicing|Psa.43.4|n
אֲשֻׁרֵינוּ|our steps|Psa.44.19|n
יְדִידֹת|love|Psa.45.1|n
תָּמָהוּ|they were astonished|Psa.48.6|a
נֶחְפָּזוּ|they hurried away|Psa.48.6|a
דֹּחוּ|they were pushed down|Psa.36.13|a
וַחֲטָאָה|and sin offering|Psa.40.7|n
יָפְיָפִיתָ|you are handsome|Psa.45.3|a
הוֹפִיעַ|he has shone forth|Psa.50.2|a
נִשְׂעֲרָה|it is tempestuous|Psa.50.3|a
תִּמְעַד|it slips|Psa.37.31|a
חַבּוּרֹתָי|my wounds|Psa.38.6|n
אֶדְאַג|I am anxious|Psa.38.19|a
חִיל|anguish|Psa.48.7|n
וּכְיֶרֶק|and like the greenery of|Psa.37.2|n
וּכְאִלֵּם|and like a dumb|Psa.38.14|o
וּכְאֵבִי|and my pain|Psa.39.3|n
תּוֹחַלְתִּי|my hope|Psa.39.8|n
שִׁקַּרְנוּ|we had dealt falsely|Psa.44.18|a
יֶחְמְרוּ|they will foam|Psa.46.4|a
רְעָדָה|trembling|Psa.48.7|n
וְחֹרֵק|and gnashing|Psa.37.12|o
וְנִדְכֵּיתִי|and I am crushed|Psa.38.9|a
וַיְנַקְשׁוּ|and they set traps|Psa.38.13|a
וְחֶלְדִּי|and my lifespan|Psa.39.6|n
אָפְפוּ|they have surrounded|Psa.40.13|a
דִּכִּיתָנוּ|you have crushed us|Psa.44.20|a
וָבַעַר|and a stupid|Psa.49.11|o
מִזְּבֻל|from lofty abode|Psa.49.15|n
תַּצְמִיד|it harnesses|Psa.50.19|a
עֲדָנֶיךָ|your delights|Psa.36.9|n
נְפוּגוֹתִי|I am numb|Psa.38.9|a
לְצֶלַע|for stumbling|Psa.38.18|n
טְפָחוֹת|handbreadths|Psa.39.6|n
וַתֶּמֶס|and you have melted|Psa.39.12|a
עֵט|a stylus of|Psa.45.2|n
וַאֲהָלוֹת|and aloes|Psa.45.9|n`,
`כָּזָב|falsehood|Psa.58.4|n
פִּתְאֹם|suddenly|Psa.64.5|o
אָשִׂיחָה|I will complain|Psa.55.18|o
נָבָל|a fool|Psa.53.2|o
מִכְתָּם|a miktam|Psa.56.1|o
מִשְׂגַּבִּי|my refuge|Psa.59.10|n
חֲנִית|a spear|Psa.57.5|n
מִשְׂגָּב|a refuge|Psa.59.17|n
תְּהִלָּתֶךָ|your praise|Psa.51.17|n
יִשְׁעֵנוּ|our salvation|Psa.65.6|n
שָׁחַר|dawn|Psa.57.9|n
יְתוֹמִים|fatherless ones|Psa.68.6|n
פָּחַד|fear|Psa.53.6|n
תַּשְׁחֵת|tashcheth|Psa.57.1|a
תִּקְוָתִי|my hope|Psa.62.6|n
נָחָשׁ|a snake|Psa.58.5|n
מְנָת|the portion of|Psa.63.11|n
אָכֵן|nevertheless|Psa.66.19|o
יֶהֱמוּ|they growl|Psa.59.7|a
מַחְשְׁבֹתָם|their plans|Psa.56.6|n
חִצָּיו|his arrows|Psa.58.8|n
מָצוֹר|fortification|Psa.60.11|n
צָעִיר|insignificant|Psa.68.28|o
דִּמְעָתִי|my tear|Psa.56.9|n
הִשְׁקִיף|he looks down|Psa.53.3|a
יְכַחֲשׁוּ|they cringe|Psa.66.3|a
יֶאֱתָיוּ|they will come|Psa.68.32|a
שְׁאוֹן|the uproar of|Psa.65.8|n
בְּשִׂיחִי|in my complaint|Psa.55.3|n
יִרְעֲפוּ|they drip|Psa.65.13|a
יִשְׁעֶךָ|your salvation|Psa.51.14|n
עָשָׁן|smoke|Psa.68.3|n
יְצוּעָי|my beds|Psa.63.7|n
עוֹלֹת|injustice|Psa.58.3|n
אֲרַנֵּן|I shout for joy|Psa.63.8|a
תָּעוּ|they go astray|Psa.58.4|a
וּבְצֵל|and in the shadow of|Psa.57.2|n
יְזַמְּרוּ|they sing praises to|Psa.66.4|a
תִּבְזֶה|you despise|Psa.51.19|a
חָרוֹן|burning|Psa.58.10|n
יְנִיעוּן|they make wander about|Psa.59.16|a
נָחַנִי|he has led me|Psa.60.11|a
מָטָה|it is shaking|Psa.60.4|a
קָשָׁה|a hard|Psa.60.5|o
גֶּשֶׁם|the rain of|Psa.68.10|n
תּוֹדֹת|thank-offerings|Psa.56.13|n
כַּכָּלֶב|like dog|Psa.59.7|n
יִדֹּדוּן|they flee|Psa.68.13|a
חָמַד|he desired|Psa.68.17|a
בַּמְּצוּדָה|in the net|Psa.66.11|n
תִּלְעַג|you mock|Psa.59.9|a
יוֹבִילוּ|they will bring|Psa.68.30|a
אֶעְלֹזָה|I will exult|Psa.60.8|o
כָּרוּ|they dug|Psa.57.7|a
פִּזַּר|he has scattered|Psa.53.6|a
הֲלִיכוֹת|the processions of|Psa.68.25|n
גַּבְנֻנִּים|peaks|Psa.68.16|n
אַלְמָנוֹת|widows|Psa.68.6|n
בִּרְצוֹנְךָ|in your favor|Psa.51.20|n
תִּרְצֶה|you are pleased with|Psa.51.18|a
חִצָּם|their arrow|Psa.64.4|n
שֶׁבִי|captive|Psa.68.19|n
יִרְאָה|fear|Psa.55.6|n
דְּגָנָם|their grain|Psa.65.10|n
בַּמְּעָרָה|in the cave|Psa.57.1|n
חֲסִידֶיךָ|your faithful|Psa.52.11|o
עֶזְרָת|help|Psa.60.13|n
כִּדְמוּת|like the likeness of|Psa.58.5|n
הָקִיצָה|awake|Psa.59.6|a
שָׂשׂוֹן|joy|Psa.51.10|n
שְׂשׂוֹן|the joy of|Psa.51.14|n
נַעֲלִי|my sandal|Psa.60.10|n
בַּשְּׁחָקִים|in the clouds|Psa.68.35|n
מְחֹקְקִי|my commander’s staff|Psa.60.9|o
בְּתַחְתִּיּוֹת|in lower parts of|Psa.63.10|o
יֹבִלֵנִי|he will bring me|Psa.60.11|a
עָמֹק|deep|Psa.64.7|o
מַתָּנוֹת|gifts|Psa.68.19|n
בְּמֹאזְנַיִם|in balances|Psa.62.10|n
דָּשֶׁן|fatness|Psa.65.12|n
אֲסִירִים|prisoners|Psa.68.7|n
חַדֵּשׁ|renew|Psa.51.12|a
יְדִידֶיךָ|your beloved|Psa.60.7|o
וּמָנוֹס|and a place of escape|Psa.59.17|n
תְּלָמֶיהָ|its furrows|Psa.65.11|n
פַּלָּצוּת|shuddering|Psa.55.6|n
מִדֶּחִי|from stumbling|Psa.56.14|n
רַחְצִי|my washing|Psa.60.10|n
אַרְחִיק|I want to be far away|Psa.55.8|a
תִּפְעָלוּן|you do|Psa.58.3|a
בְּרָא|create|Psa.51.12|a
שִׁנֵּיהֶם|their teeth|Psa.57.5|n
חָזָה|he has seen|Psa.58.11|a
לְהַדִּיחַ|to thrust down|Psa.62.5|o
חֲזִיתִיךָ|I have seen you|Psa.63.3|a
תְּרַנֵּן|it will shout for joy|Psa.51.16|a
וַאֲרַנֵּן|so I may sing for joy|Psa.59.17|o
תַּרְנִין|you make shout for joy|Psa.65.9|a
וִירַנְּנוּ|and they may sing for joy|Psa.67.5|o
וְחִצִּים|and arrows|Psa.57.5|n
חֵץ|an arrow|Psa.64.8|n
תְּכַבְּסֵנִי|you will wash me|Psa.51.9|a
וַאֲקַוֶּה|and I may wait for|Psa.52.11|o
בַּלַּע|confuse|Psa.55.10|a
בִּגְאוֹנָם|in their pride|Psa.59.13|n
תִּסְמְכֵנִי|you will sustain me|Psa.51.14|a
פְּרַצְתָּנוּ|you have broken out against us|Psa.60.3|a
מַכּוֹתָם|their wounds|Psa.64.8|n
תְּרָצְּחוּ|you will be murdered|Psa.62.4|a
בְּמָתְנֵינוּ|on our hips|Psa.66.11|n
שָׁבִיתָ|you took captive|Psa.68.19|a
הִקְשִׁיב|he has paid attention|Psa.66.19|a
בַּאֲשָׁמָיו|in his guilt|Psa.68.22|n
וַאֲזַמֵּרָה|and I will sing praises|Psa.57.8|o
אֲזַמֶּרְךָ|I will sing praises to you|Psa.57.10|a
שְׁבָרֶיהָ|its fractures|Psa.60.4|n
וִיזַמְּרוּ|so they may sing praises|Psa.66.4|o
לְאַפְסֵי|to the ends of|Psa.59.14|n
הִתְרֹעָעִי|shout|Psa.60.10|a
תַּחְגֹּרְנָה|they gird on|Psa.65.13|a
יִתְרוֹעֲעוּ|they shout for joy|Psa.65.14|a
מֵרְחֹבָהּ|from its public square|Psa.55.12|n
הֲרָס|break away|Psa.58.7|a
יִתָּצְךָ|he will tear you down|Psa.52.7|a
נְתֹץ|break off|Psa.58.7|a
פֹּשְׁעִים|transgressors|Psa.51.15|o
יְחָרְפֵנִי|he taunts me|Psa.55.13|a
הֲנִיעֵמוֹ|make wander about them|Psa.59.12|a
כְּזַיִת|like an olive tree|Psa.52.10|n
יָמִיטוּ|they drop|Psa.55.4|a
יְכַלְכְּלֶךָ|he will sustain you|Psa.55.23|a
לִבְאֵר|to the pit of|Psa.55.24|n
חָסָיָה|it takes refuge|Psa.57.2|a
אֶחְסֶה|I take refuge|Psa.57.2|a
יִתְמֹלָלוּ|let them be cut off|Psa.58.8|a
מָר|bitter|Psa.64.4|o
וְחָסָה|and he will take refuge|Psa.64.11|a
תָּנִיף|you spread abroad|Psa.68.10|a
מְחֵה|wipe out|Psa.51.11|a
יִשְׂחָקוּ|they will laugh|Psa.52.8|a
מָעוּזּוֹ|his refuge|Psa.52.9|n
תִּצְפֶּינָה|they keep watch|Psa.66.7|a
וּמֵאָלָה|and from a curse|Psa.59.13|n
בְּעֶגְלֵי|with the calves of|Psa.68.31|n
וְאֶהֱמֶה|and I may murmur|Psa.55.18|o
סִירֹתֵיכֶם|your pots|Psa.58.10|n
מֵחֲטָאָי|from my sins|Psa.51.11|n
כְּעֶרְכִּי|according to my value|Psa.55.14|n
צְרַפְתָּנוּ|you have refined us|Psa.66.10|a
יִצְפּוֹנוּ|they lie hidden|Psa.56.7|a
כְּלָבֶיךָ|your dogs|Psa.68.24|n
כַּיּוֹנָה|like dove|Psa.55.7|n
יוֹנָה|a dove|Psa.68.14|n
הִרְעַשְׁתָּה|you have made quake|Psa.60.4|a
דּוֹמִּי|be silent|Psa.62.6|a
רָעָשָׁה|it quaked|Psa.68.9|a
בְּחַנְתָּנוּ|you have tested us|Psa.66.10|a
נְדִיבָה|willing|Psa.51.14|o
תִּתְעַלַּם|you hide yourself|Psa.55.2|a
נְדֹד|to flee|Psa.55.8|o
יִתְנֹדֲדוּ|they will shudder|Psa.64.9|a
שֵׂעָר|hair|Psa.68.22|n
מוֹקְשִׁים|snares|Psa.64.6|n
מוֹצָאֵי|the going out of|Psa.65.9|n
בִּנְדָבָה|in voluntariness|Psa.54.8|n
אָעוּפָה|I want to fly away|Psa.55.7|o
פַּלֶּט|deliver|Psa.56.8|o
יְקַדְּמֵנִי|he will meet me|Psa.59.11|a
נְדָבוֹת|voluntariness|Psa.68.10|n
רֹדֵם|ruling them|Psa.68.28|o
מִתְּחִנָּתִי|from my supplication|Psa.55.2|n
אֶהְגֶּה|I meditate|Psa.63.7|a
פִּתְאוֹם|suddenly|Psa.64.8|o
תְּדִינֵנִי|you will vindicate me|Psa.54.3|a
מִסָּעַר|from a storm|Psa.55.9|n
וְצָהֳרַיִם|and noon|Psa.55.18|n
עַזִים|fierce|Psa.59.4|o
יַחְפְּשׂוּ|they plot|Psa.64.7|a
מְחֻפָּשׂ|plotted|Psa.64.7|o
תּוֹצָאוֹת|escapes|Psa.68.21|n
וְהִתְעִיבוּ|and they act abominably|Psa.53.2|a
נֵס|a standard|Psa.60.6|n
תָּמְכָה|it supports|Psa.63.9|a
מִסּוֹד|from the secret counsel of|Psa.64.3|n
וּמִשֶּׁלֶג|and more than snow|Psa.51.9|n
אָחִישָׁה|I want to make haste|Psa.55.9|o
יָמִישׁ|it departs|Psa.55.12|a
יִלְחָצֵנִי|he oppresses me|Psa.56.2|a
גַּאֲוָתוֹ|his majesty|Psa.68.35|n
בִּמְעוֹן|in the dwelling place of|Psa.68.6|n
נָטְפוּ|they dropped|Psa.68.9|a
מִמְּקוֹר|from the fountain of|Psa.68.27|n
וְאֵימוֹת|and the terrors of|Psa.55.5|n
יְעַצֵּבוּ|they twist|Psa.56.6|a
נָקָם|vengeance|Psa.58.11|n
וְעָיֵף|and weary|Psa.63.2|o
תַּעְשְׁרֶנָּה|you make it rich|Psa.65.10|a
תְּמֹגְגֶנָּה|you soften it|Psa.65.11|a
בְּהַוָּתוֹ|in his destruction|Psa.52.9|n
וּמַעְגָּלֶיךָ|and your tracks|Psa.65.12|n
יַעַטְפוּ|they cover themselves|Psa.65.14|a
וְעִלְזוּ|and exult|Psa.68.5|a
וְכָלִיל|and whole offering|Psa.51.21|o
הַצְמִיתֵם|destroy them|Psa.54.7|a
יֶחֱצוּ|they will divide in half|Psa.55.24|a
בְּעֹשֶׁק|in extortion|Psa.62.11|n
וָדֶשֶׁן|and fatness|Psa.63.6|n
סָג|he turns back|Psa.53.4|a
שְׁאָפַנִי|he has crushed me|Psa.56.2|a
שָׁאֲפוּ|they have crushed|Psa.56.3|a
לְבָאִם|lions|Psa.57.5|n
אָנַפְתָּ|you have been angry|Psa.60.3|a
נְגִינַת|a stringed instrument|Psa.61.1|n
יְרֻשַּׁת|the possession of|Psa.61.6|n
מִשְּׂאֵתוֹ|from his loftiness|Psa.62.5|n
לְיַבָּשָׁה|into dry land|Psa.66.6|n
תִּמְחַץ|it may smash|Psa.68.24|a
גְּעַר|rebuke|Psa.68.31|a
כְּתַעַר|like a razor|Psa.52.4|n
לְשׁוֹאָה|to destruction|Psa.63.10|n
חֲלִיפוֹת|changes|Psa.55.20|n
אֲשַׁחֲרֶךָּ|I am seeking earnestly you|Psa.63.2|a
צִמְחָהּ|its growth|Psa.65.11|n
סֹלּוּ|lift up|Psa.68.5|a
יְחִידִים|solitary|Psa.68.7|o
נֶחְפָּה|covered|Psa.68.14|o
בִּמְגוּרָם|in their sojourning-place|Psa.55.16|n
יַבִּיעוּן|they pour forth|Psa.59.8|a
בְּהַצּוֹתוֹ|when he struggled with|Psa.60.2|o
יְשַׁבְּחוּנְךָ|they will extol you|Psa.63.4|a
נַחֵת|you press down|Psa.65.11|o
קָדְקֹד|the scalp of|Psa.68.22|n
מִמְּצֻלוֹת|from the depths of|Psa.68.23|n
עוּזָּה|be strong|Psa.68.29|a
בְּאֵזוֹב|with hyssop|Psa.51.9|n
יַגִּירֻהוּ|they will pour him|Psa.63.11|a
רִבֹּתַיִם|twice ten thousand|Psa.68.18|n
מִקֲּרָב|from battle|Psa.55.19|n
וּקֲרָב|and war|Psa.55.22|n
חֵרֵשׁ|deaf|Psa.58.5|o
שָׁנְנוּ|they sharpen|Psa.64.4|a
וְגִיל|and rejoicing|Psa.65.13|n
כְּהִנְדֹּף|as is driven about|Psa.68.3|o
יַעֲמָס|he carries a load|Psa.68.20|a
קְרָבוֹת|wars|Psa.68.31|n
אַלְבִּין|I will become white|Psa.51.9|a
וְשֵׁרֶשְׁךָ|and he will root you up|Psa.52.7|a
רַכּוּ|they were soft|Psa.55.22|a
יַאְטֵם|it shuts|Psa.58.5|a
יִשְׂעָרֶנּוּ|he will blow it away|Psa.58.10|a
הַדְּחוּיָה|pushed down|Psa.62.4|o
בְּאַשְׁמֻרוֹת|in night-watches|Psa.63.7|n
שֻׁעָלִים|foxes|Psa.63.11|n
קְצָוֹת|ends|Psa.65.9|n
עִטַּרְתָּ|you crown|Psa.65.12|a
יִשְׂטְמוּנִי|they are hostile to me|Psa.55.4|a
וָרַעַד|and trembling|Psa.55.6|n
נַמְתִּיק|we made sweet|Psa.55.15|a
בְּנֹאדֶךָ|in your skin-bottle|Psa.56.9|n
תְּפַלֵּסוּן|you weigh out|Psa.58.3|a
פֶּתֶן|a cobra|Psa.58.5|n
אָטָד|a thorn bush|Psa.58.10|n
וּמִכַּחַשׁ|and from lying|Psa.59.13|n
וּבְגָזֵל|and in robbery|Psa.62.11|n
בִּרְבִיבִים|with copious showers|Psa.65.11|n
הֲלִיכוֹתֶיךָ|your processions|Psa.68.25|n
דִּכִּיתָ|you have crushed|Psa.51.10|a
וְנִדְכֶּה|and crushed|Psa.51.19|o
מְלֻטָּשׁ|sharpened|Psa.52.4|o
לְשֹׁרְרָי|to my enemies|Psa.54.7|n
וְאָהִימָה|and I am distraught|Psa.55.3|o
שׁוֹרְרַי|my enemies|Psa.56.3|n
כָּפַף|it bent down|Psa.57.7|a
בְּשֹׁרְרָי|on my enemies|Psa.59.11|n
יִרְעֲפוּן|they drip|Psa.65.12|a
יַחְתְּךָ|he will snatch you up|Psa.52.7|a
וְיִסָּחֲךָ|and he will tear you away|Psa.52.7|o
אָרִיד|I am restless|Psa.55.3|a
פַּלַּג|divide|Psa.55.10|a
תֹּךְ|oppression|Psa.55.12|n
חַדָּה|sharp|Psa.57.5|o
חֲבָרִים|spells|Psa.58.6|n
רְנָנוֹת|cries of joy|Psa.63.6|n
דֻּמִיָּה|silence|Psa.65.2|n
דּוֹנַג|wax|Psa.68.3|n
וְאֶבְרוֹתֶיהָ|and its pinions|Psa.68.14|n`,
`לָנֶצַח|to perpetuity|Psa.74.1|n
הַאֲזִינָה|give ear to|Psa.78.1|a
אֲזַמְּרָה|I will make music|Psa.71.22|o
הֶאָח|aha|Psa.70.4|o
יָדִין|he will judge|Psa.72.2|a
חָם|Cham|Psa.78.51|p
חֲרוֹן|the burning of|Psa.78.49|n
אַחֲרוֹן|later|Psa.78.4|o
בַּלָּהוֹת|sudden terror|Psa.73.19|n
וּמְצוּדָתִי|and my stronghold|Psa.71.3|n
גַּאֲוָה|pride|Psa.73.6|n
עָצְמוּ|they are numerous|Psa.69.5|a
בִּנְגִינֹת|with stringed instruments|Psa.76.1|n
נְאוֹת|the settlements of|Psa.74.20|n
אָכְלָם|their food|Psa.78.30|n
אֲיַחֵל|I will wait|Psa.71.14|a
כּוֹס|a cup|Psa.75.9|n
אַדִּיר|majestic|Psa.76.5|o
עֲלִילוֹתָיו|his deeds|Psa.78.11|n
מָרוֹם|height|Psa.71.19|n
טָרֶף|prey|Psa.76.5|n
אַבִּירִים|mighty|Psa.78.25|o
מִנְּעוּרָי|since my youth|Psa.71.5|n
לָנוּד|to show sympathy|Psa.69.21|o
עֶזְרִי|my help|Psa.70.6|n
פֶּלֶא|wonder|Psa.77.15|n
רִיק|vanity|Psa.73.13|n
מְצוּלָה|deep|Psa.69.16|n
תְּהִלָּתִי|my praise|Psa.71.6|n
שָׂק|sackcloth|Psa.69.12|n
רַחֲמָיו|his compassion|Psa.77.10|n
תְּאַחַר|you delay|Psa.70.6|a
הֲלֹם|here|Psa.73.10|o
צֹרְרֶיךָ|your opposers|Psa.74.4|o
בָּקַעְתָּ|you broke open|Psa.74.15|a
קִנְאַת|the zeal of|Psa.69.10|n
הֵאִירוּ|they lit up|Psa.77.19|a
מַעַלְלֵי|the deeds of|Psa.77.12|n
יִרְגְּזוּ|they trembled|Psa.77.17|a
רָגְזָה|it trembled|Psa.77.19|a
וַיַּמְטֵר|and he rained down|Psa.78.24|a
שְׁאֵר|meat|Psa.78.20|n
עֹשֶׁק|oppression|Psa.73.8|n
וּמִמַּעֲרָב|and from setting place|Psa.75.7|n
אוֹנִים|manly vigor|Psa.78.51|n
אַבִּיעָה|I will pour forth|Psa.78.2|o
זִקְנָה|old age|Psa.71.9|n
מִשְׁלַחַת|a band of|Psa.78.49|n
תְּהִלּוֹת|the praises of|Psa.78.4|n
תִּפְאַרְתֶּךָ|your splendor|Psa.71.8|n
קֹוֶיךָ|wait for you|Psa.69.7|o
יְסָדָהּ|he founded it|Psa.78.69|a
בְּצַוָּאר|with a neck|Psa.75.6|n
וַחֲרוֹן|and the burning of|Psa.69.25|n
יִכְרְעוּ|they will bow down|Psa.72.9|a
כְּעֵשֶׂב|like the vegetation of|Psa.72.16|n
וְתוֹכַחְתִּי|and my rebuke|Psa.73.14|n
פַּלְּטֵנִי|deliver me|Psa.71.4|a
בַּצּוֹם|with fasting|Psa.69.11|n
תֶּהְגֶּה|it will utter|Psa.71.24|a
שְׁנָתָם|their sleep|Psa.76.6|n
זַעְמֶךָ|your indignation|Psa.69.25|n
יִזְנַח|he will reject|Psa.77.8|a
קַיִץ|summer|Psa.74.17|n
אַבִּירֵי|mighty of|Psa.76.6|o
פִּלְאֶךָ|your wonder|Psa.77.12|n
מַרְעִיתֶךָ|your pasture|Psa.74.1|n
עָרֹב|a swarm of flies|Psa.78.45|n
מִשַּׂעֲרוֹת|more than the hairs of|Psa.69.5|n
רַעַמְךָ|your thunder|Psa.77.19|n
בְּנִקָּיוֹן|in innocence|Psa.73.13|n
יִנְחָלוּהָ|they will inherit it|Psa.69.37|a
הוֹבַשְׁתָּ|you dried up|Psa.74.15|a
פָּדָם|he ransomed them|Psa.78.42|a
מִסָּלַע|from a rock|Psa.78.16|n
לִרְצוֹת|to show favor|Psa.77.8|o
בַּעֲמַל|in the trouble of|Psa.73.5|n
וְאֶצְעָקָה|and I will cry out|Psa.77.2|o
תְּרַנֵּנָּה|they will sing for joy|Psa.71.23|a
וַיַּכְעִיסוּהוּ|and they provoked to anger him|Psa.78.58|a
חֲצָצֶיךָ|your arrows|Psa.77.18|n
בָּקַע|he split open|Psa.78.13|a
יְבַקַּע|he split open|Psa.78.15|a
וְתִפְאַרְתּוֹ|and his splendor|Psa.78.61|n
פּוֹרַרְתָּ|you divided|Psa.74.13|a
וּבְתוּלֹתָיו|and its young women|Psa.78.63|n
תִּבְלָעֵנִי|it swallow me up|Psa.69.16|a
וָאֲקַוֶּה|and I waited|Psa.69.21|a
בָּגָדְתִּי|I dealt treacherously with|Psa.73.15|a
לַדֶּבֶר|to the pestilence|Psa.78.50|n
וַיִּבְגְּדוּ|and they acted treacherously|Psa.78.57|a
לַשְּׁבִי|to captivity|Psa.78.61|n
נִסְמַכְתִּי|I have supported myself|Psa.71.6|a
וַיְגָרֶשׁ|and he drove out|Psa.78.55|a
וְנָכְרִי|and a foreigner|Psa.69.9|o
לַמְרוֹת|by rebelling against|Psa.78.17|o
יַמְרוּהוּ|they rebelled against him|Psa.78.40|a
תַּחְגֹּר|you will gird on|Psa.76.11|a
וּבַחוּרֵי|and the young men of|Psa.78.31|n
בַּחוּרָיו|its young men|Psa.78.63|n
נָאוֹר|lighted up|Psa.76.5|o
וּבִתְבוּנוֹת|and with the skill of|Psa.78.72|n
מְיַחֵל|waiting|Psa.69.4|o
יְחָרֶף|he will taunt|Psa.74.10|a
וְשָׁקָטָה|and it was quiet|Psa.76.9|a
וְהַאֲזִין|and he will give ear|Psa.77.2|a
וּדְגַן|and the grain of|Psa.78.24|n
וַיִּטֹּשׁ|and he abandoned|Psa.78.60|a
נָחִיתָ|you led|Psa.77.21|a
בְּמָשָׁל|in a parable|Psa.78.2|n
יַנְחֵם|he led them|Psa.78.72|a
יִכָּלְמוּ|they be humiliated|Psa.69.7|a
בְּאֵר|pit|Psa.69.16|n
נֶבֶל|a lyre|Psa.71.22|n
כְּמָטָר|like rain|Psa.72.6|n
נִכְלָם|humiliated|Psa.74.21|o
כַּעֵדֶר|like flock|Psa.78.52|n
יִבְצֹר|he humbles|Psa.76.13|a
כְּמוֹפֵת|like a portent|Psa.71.7|n
וּמִתְּהֹמוֹת|and from the depths of|Psa.71.20|n
עוֹשֵׁק|oppressor|Psa.72.4|o
יִפְרַח|he will flourish|Psa.72.7|a
וְאִיִּים|and islands|Psa.72.10|n
כִּתְהֹמוֹת|like deeps|Psa.78.15|n
הִכְרִיעַ|he made bow down|Psa.78.31|a
וּמוֹפְתָיו|and his wonders|Psa.78.43|n
נוֹשְׁקֵי|equipped of|Psa.78.9|o
קִנֵּאתִי|I was jealous|Psa.73.3|a
וְאֶהֱמָיָה|so I may murmur|Psa.77.4|o
יַקְנִיאוּהוּ|they made jealous him|Psa.78.58|a
נִכְחָדוּ|they are hidden|Psa.69.6|a
מִמְּעֵי|from the inward parts of|Psa.71.6|n
נְכַחֵד|we will hide|Psa.78.4|a
שְׁטָפָתְנִי|it has overflowed me|Psa.69.3|a
תִּשְׁטְפֵנִי|it overflow me|Psa.69.16|a
וְכִלְיוֹתַי|and my kidneys|Psa.73.21|n
יַשְׁפִּיל|he brings low|Psa.75.8|a
נִדֲרוּ|make vows|Psa.76.12|a
עָבוֹת|clouds|Psa.77.18|n
יִשְׁטֹפוּ|they overflowed|Psa.78.20|a
וַיְנַהֵג|and he led forth|Psa.78.26|a
וַיְנַהֲגֵם|and he led them|Psa.78.52|a
גָּזַלְתִּי|I stole|Psa.69.5|a
וּבָשְׁתִּי|and my shame|Psa.69.20|n
וּכְלִמָּתִי|and my ignominy|Psa.69.20|n
בַּחֲלָקוֹת|on slippery|Psa.73.18|o
בַּבָּרָד|with hail|Psa.78.47|n
לַבָּרָד|to hail|Psa.78.48|n
תַּנִּינִים|sea monsters|Psa.74.13|n
וַיְפַתּוּהוּ|and they deceived him|Psa.78.36|a
חָשַׂךְ|he kept back|Psa.78.50|a
לְפָח|a trap|Psa.69.23|n
לְמוֹקֵשׁ|a snare|Psa.69.23|n
מִמּוֹצָא|from going out|Psa.75.7|n
וּתְפַלְּטֵנִי|and you will deliver me|Psa.71.2|o
וְעֵדוֹתָיו|and his testimonies|Psa.78.56|n
יְנָאֵץ|he will spurn|Psa.74.10|a
נִאֲצוּ|they spurned|Psa.74.18|a
וְהָגִיתִי|and I will meditate|Psa.77.13|a
פָּחָדוּ|they were afraid|Psa.78.53|a
יָחֹס|he will have compassion|Psa.72.13|a
וּבַעֲלִילוֹתֶיךָ|and on your deeds|Psa.77.13|n
וַיְחַפֵּשׂ|and it searched|Psa.77.7|a
וּכְחוֹל|and like the sand of|Psa.78.27|n
וּבִפְסִילֵיהֶם|and by their idols|Psa.78.58|n
כְּתֹם|according to the integrity of|Psa.78.72|n
כְּרָגַע|like a moment|Psa.73.19|n
מֵהָקִיץ|from when awakes|Psa.73.20|o
אֲגַדֵּעַ|I will cut off|Psa.75.11|a
עַנְוֵי|humble of|Psa.76.10|o
וָזַעַם|and indignation|Psa.78.49|n
יָשִׂיחוּ|they speak|Psa.69.13|a
מַחֲסִי|my refuge of|Psa.71.7|n
שָׁאֲגוּ|they roared|Psa.74.4|a
וְתַאֲוָתָם|and their desire|Psa.78.29|n
מִתַּאֲוָתָם|from their desire|Psa.78.30|n
וְשִׁבֹּלֶת|and a flood|Psa.69.3|n
וְאַשְׁמוֹתַי|and my guilt|Psa.69.6|n
וְשֵׂיבָה|and grey hair|Psa.71.18|n
נִינָם|let us oppress them|Psa.74.8|a
רִצַּצְתָּ|you crushed|Psa.74.14|a
מָאוֹר|a luminary|Psa.74.16|n
וִידַכֵּא|so he may crush|Psa.72.4|o
תִּכַּנְתִּי|I put in order|Psa.75.4|a
וְלִצְמָאִי|and for my thirst|Psa.69.22|n
צַלְמָם|their image|Psa.73.20|n
נְמֹגִים|melting away|Psa.75.4|o
יַעֲצִיבוּהוּ|they grieved him|Psa.78.40|a
יַעֲטָף|it covers|Psa.73.6|a
שְׁאֵרִי|my flesh|Psa.73.26|n
אֶשְׁתּוֹלְלוּ|they were plundered|Psa.76.6|a
וְתִתְעַטֵּף|for it may faint away|Psa.77.4|o
בַּצִּיָּה|in the dry region|Psa.78.17|n
יְכַזְּבוּ|they lied|Psa.78.36|a
וִיגִיעָם|and their result of toil|Psa.78.46|n
הִצְמַתָּה|you destroy|Psa.73.27|a
וּנְגִינוֹת|and the taunt songs of|Psa.69.13|n
מַפְרִיס|having hooves|Psa.69.32|o
תּוֹרֶךָ|your turtle dove|Psa.74.19|n
נְגִינָתִי|my song|Psa.77.7|n
וְעִקְּבוֹתֶיךָ|and your footprints|Psa.77.20|n
מָן|mon|Psa.78.24|n
וַיִּסֹּגוּ|and they turned back|Psa.78.57|a
וּבָרִיא|and fat|Psa.73.4|o
כִּסְלָם|their confidence|Psa.78.7|n
וּצְפַרְדֵּעַ|and frog|Psa.78.45|n
יְבוּלָם|their produce|Psa.78.46|n
גְּדֻלָּתִי|my greatness|Psa.71.21|n
מֵהַרְרֵי|more than the mountains of|Psa.76.5|n
לַמּוֹרָא|to the awesome one|Psa.76.12|n
רוֹמֵי|shooters of|Psa.78.9|o
וְשִׁחֲרוּ|and they sought earnestly|Psa.78.34|a
אֲסִירָיו|his prisoners|Psa.69.34|n
פִּתּוּחֶיהָ|its engravings|Psa.74.6|n
בַּגַּלְגַּל|in the whirlwind|Psa.77.19|n
וַיִּקַץ|and he awoke|Psa.78.65|a
טָבַעְתִּי|I have sunk|Psa.69.3|a
נִחַר|it has become parched|Psa.69.4|a
אֶטְבָּעָה|I sink|Psa.69.15|o
גְּבוּלוֹת|the boundaries of|Psa.74.17|n
וַיַּגֵּר|and he has poured out|Psa.75.9|a
אֶשְׁתּוֹנָן|I was pierced|Psa.73.21|a
וּמְעוֹנָתוֹ|and his den|Psa.76.3|n
צֵידָה|food|Psa.78.25|n
כְּיָשֵׁן|like a sleeper|Psa.78.65|o
גְּרוֹנִי|my throat|Psa.69.4|n
וְשַׁלְוֵי|and at ease of|Psa.73.12|o
יִתְחַמֵּץ|it was embittered|Psa.73.21|a
יַהֲלֹמוּן|they struck|Psa.74.6|a
לָשֹׂבַע|to satiety|Psa.78.25|n
הַמְעַד|make to shake|Psa.69.24|a
טִירָתָם|their encampment|Psa.69.26|n
לְבָרֵי|to pure of|Psa.73.1|o
יִמָּצוּ|they are drained|Psa.73.10|a
סָפוּ|they come to an end|Psa.73.19|a
וָחֹרֶף|and winter|Psa.74.17|n
מַחֲשַׁכֵּי|the dark places of|Psa.74.20|n
יִמְצוּ|they will drain|Psa.75.9|a
רִשְׁפֵי|the flames of|Psa.76.4|n
קָפַץ|he has shut off|Psa.77.10|a
בְּמִשְׁמַנֵּיהֶם|among their vigorous ones|Psa.78.31|n
וְשִׁקְמוֹתָם|and their sycamore-fig trees|Psa.78.47|n
לָרְשָׁפִים|to lightning bolts|Psa.78.48|n
שֹׂטְנֵי|accusers of|Psa.71.13|o
כִּרְבִיבִים|like copious showers|Psa.72.6|n
יְלַחֵכוּ|they will lick up|Psa.72.9|a
מַשְׂכִּיּוֹת|the imaginations of|Psa.73.7|n
דֵּעָה|knowledge|Psa.73.11|n
יֶעְשַׁן|it does smoke|Psa.74.1|a
לְצִיִּים|to desert-dwellers|Psa.74.14|n
חָמַר|it is foaming|Psa.75.9|a
נָמוּ|they slumbered|Psa.76.6|a
נֵד|a heap|Psa.78.13|n
לֶחָסִיל|to the locust|Psa.78.46|n
בְּעִירָם|their cattle|Psa.78.48|n
יְפַלֵּס|he made level|Psa.78.50|a
בְּמַעֲמַקֵּי|in the depths of|Psa.69.3|n
וּמִמַּעֲמַקֵּי|and from the depths of|Psa.69.15|n
קַרְדֻּמּוֹת|axes|Psa.74.5|n
שְׁמָרֶיהָ|its dregs|Psa.75.9|n
נִפְעַמְתִּי|I was troubled|Psa.77.5|a
עָלוֹת|nursing|Psa.78.71|o
מַקְרִן|having horns|Psa.69.32|o
גֵּז|mown grass|Psa.72.6|n
הִשְׂגּוּ|they increase|Psa.73.12|a
בִּסֲבָךְ|in a thicket of|Psa.74.5|n
דַּךְ|oppressed|Psa.74.21|o
סֻכּוֹ|his lair|Psa.76.3|n
תָּפוּג|it grew numb|Psa.77.3|a
בַּבֶּהָלָה|in sudden terror|Psa.78.33|n`,
`מָתַי|when|Psa.80.5|o
אַיֵּה|where|Psa.79.10|o
בְּכִנּוֹר|with a harp|Psa.92.4|n
זֵדִים|arrogant|Psa.86.14|o
הָרִיעוּ|shout for joy|Psa.81.2|a
מַחְסִי|my refuge|Psa.91.2|n
מַאֲכָל|food|Psa.79.2|n
עֹנִי|affliction|Psa.88.10|n
לִמְנוֹת|to count|Psa.90.12|o
שִׁוִּיתִי|I have placed|Psa.89.20|a
וְהָאֵר|and make shine|Psa.80.4|a
צִפּוֹר|a bird|Psa.84.4|n
חָלֶד|lifespan|Psa.89.48|n
עֲלוּמָיו|his youth|Psa.89.46|n
וְאָמֵן|and amen|Psa.89.53|o
דִּמְעָה|tear|Psa.80.6|n
מַעְיָן|a spring|Psa.84.7|n
עָרִיצִים|ruthless|Psa.86.14|o
נִפְגָּשׁוּ|they meet together|Psa.85.11|a
רַחוּם|compassionate|Psa.86.15|o
בְּמַחֲשַׁכִּים|in dark places|Psa.88.7|n
נָטְעָה|it planted|Psa.80.16|a
הִרְחַקְתָּ|you have removed far away|Psa.88.9|a
מַחְשְׁבֹתֶיךָ|your thoughts|Psa.92.6|n
גֶּפֶן|a vine|Psa.80.9|n
וֶאֱמוּנָתְךָ|and your faithfulness|Psa.89.9|n
מִדֶּבֶר|from a plague of|Psa.91.3|n
פָּרַצְתָּ|you have broken down|Psa.80.13|a
יְסַדְתָּם|you founded them|Psa.89.12|a
חֵרְפוּ|they have reproached|Psa.89.52|a
נָבֶל|a lyre|Psa.81.3|n
עֶבְרָתֶךָ|your fury|Psa.85.4|n
מְסִלּוֹת|highways|Psa.84.6|n
מִפַּח|from the snare of|Psa.91.3|n
בַּשַּׁחַק|in the cloud|Psa.89.7|n
יַעְטֶה|it covers|Psa.84.7|a
תֶּאֱנַף|you will be angry|Psa.79.5|a
תָּעֹז|it is strong|Psa.89.14|a
חָשַׁק|he loves|Psa.91.14|a
חֲזִיר|wild boar|Psa.80.14|n
מָתָי|when|Psa.90.13|o
הָאֵר|make shine|Psa.80.20|a
וְיָתוֹם|and fatherless|Psa.82.3|n
חִטָּה|wheat|Psa.81.17|n
נִזְרוֹ|his crown|Psa.89.40|n
לוּ|if|Psa.81.14|o
עֵזֶר|help|Psa.89.20|n
תַּחְתִּיּוֹת|lowest parts|Psa.88.7|o
בְּשֵׂיבָה|in old age|Psa.92.15|n
מָעוֹן|a dwelling place|Psa.90.1|n
כְּקַשׁ|like chaff|Psa.83.14|n
יְבוּלָהּ|its produce|Psa.85.13|n
מוֹסְדֵי|the foundations of|Psa.82.5|n
מִשְׁבָּרֶיךָ|your breakers|Psa.88.8|n
אֶנְקַת|the groaning of|Psa.79.11|n
זִמְרָה|music|Psa.81.3|n
וְזִיז|and the moving creature of|Psa.80.14|n
מִיָּעַר|from forest|Psa.80.14|n
תִּנְחַל|you have an inheritance|Psa.82.8|a
וַתִּטָּעֶהָ|and you planted it|Psa.80.9|a
וַתְּחוֹלֵל|and you brought forth|Psa.90.2|a
רָצִיתָ|you showed favor to|Psa.85.2|a
וּבִרְצֹנְךָ|and in your favor|Psa.89.18|n
צָעַקְתִּי|I have cried out|Psa.88.2|a
בְּרָאתָם|you created them|Psa.89.13|a
בָּרָאתָ|you have created|Psa.89.48|a
קְצִירֶהָ|its branch|Psa.80.12|n
הַרְנִינוּ|sing for joy|Psa.81.2|a
וּנְרַנְּנָה|so let us shout for joy|Psa.90.14|o
עַוְלָתָה|injustice|Psa.92.16|n
מֵחֵץ|from an arrow|Psa.91.5|n
וְהָפֵר|and break|Psa.85.5|a
צִלָּהּ|its shade|Psa.80.11|n
אֶגּוֹף|I will strike down|Psa.89.24|a
וֶאֶמוּנָתִי|and my faithfulness|Psa.89.25|n
בֶּאֱמוּנָתִי|with my faithfulness|Psa.89.34|n
הִקְצַרְתָּ|you have made short|Psa.89.46|a
בֶּאֱמוּנָתֶךָ|in your faithfulness|Psa.89.50|n
תִּגֹּף|you should strike|Psa.91.12|a
נִבְלַת|the corpse of|Psa.79.2|n
תְּגָרֵשׁ|you drove out|Psa.80.9|a
וְהַקְשִׁיבָה|and pay attention|Psa.86.6|a
יְגִילוּן|they rejoice|Psa.89.17|a
וּכְיִרְאָתְךָ|and like your fear|Psa.90.11|n
וּלְזַמֵּר|and to sing praises|Psa.92.2|o
וָאֲחַלְּצֶךָּ|and I rescued you|Psa.81.8|a
אֲחַלְּצֵהוּ|I will rescue him|Psa.91.15|a
קִנְאָתֶךָ|your jealousy|Psa.79.5|n
בַּלֹּתִי|I have been anointed|Psa.92.11|a
כִּנּוֹר|a harp|Psa.81.3|n
חֵרְפוּךָ|they reproached you|Psa.79.12|a
אִמַּצְתָּה|you made strong|Psa.80.16|a
אִמַּצְתָּ|you have made strong|Psa.80.18|a
הַצְדִּיקוּ|vindicate|Psa.82.3|a
תִּשְׁקֹט|you be inactive|Psa.83.2|a
מֵחֲרוֹן|from the burning of|Psa.85.4|n
חֲרוֹנֶיךָ|your anger|Psa.88.17|n
תְּאַמְּצֶנּוּ|it will strengthen him|Psa.89.22|a
תְּבַהֲלֵם|you will terrify them|Psa.83.16|a
נִבְהָלְנוּ|we are terrified|Psa.90.7|a
יִמּוֹטוּ|they are shaken|Psa.82.5|a
יְמוֹלֵל|it withers|Psa.90.6|a
תֶּחְסֶה|you will take refuge|Psa.91.4|a
בְּפָעֳלֶךָ|by your deed|Psa.92.5|n
אַכְנִיעַ|I will subdue|Psa.81.15|a
וְיֶשְׁעֲךָ|and your salvation|Psa.85.8|n
וְתֵבֵל|and world|Psa.90.2|n
יִפְרָח|he will flourish|Psa.92.13|a
יַפְרִיחוּ|they will flourish|Psa.92.14|a
נָשָׁקוּ|they kiss|Psa.85.11|a
בְּחָזוֹן|in a vision|Psa.89.20|n
בְּעֶבְרָתֶךָ|in your fury|Psa.90.9|n
תִּצְמָח|it springs up|Psa.85.12|a
לְרִנָּתִי|to my cry of entreaty|Psa.88.3|n
לַחֲסִידֶיךָ|to your faithful|Psa.89.20|o
מִצִּדְּךָ|from your side|Psa.91.7|n
צְפוּנֶיךָ|your treasured|Psa.83.4|o
וְנַכְחִידֵם|and let us annihilate them|Psa.83.5|o
שְׁבִית|the captivity of|Psa.85.2|n
כְּפִיר|a young lion|Psa.91.13|n
אֶבְחָנְךָ|I tested you|Psa.81.8|a
יִמְנַע|he withholds|Psa.84.12|a
נְדִיבֵמוֹ|their noble|Psa.83.12|o
וְחָלָף|and it sprouts up|Psa.90.6|a
עֲלֻמֵנוּ|our concealed|Psa.90.8|o
וְתַנִּין|and a serpent|Psa.91.13|n
נִקְמַת|the vengeance of|Psa.79.10|n
פַּלְּטוּ|deliver|Psa.82.4|a
נִלְוָה|it has joined itself|Psa.83.9|a
תְּקַדְּמֶךָּ|it comes to meet you|Psa.88.14|a
יְקַדְּמוּ|they come to meet|Psa.89.15|a
וַנָּעֻפָה|and we flew away|Psa.90.10|a
וַאֲפַלְּטֵהוּ|and I will deliver him|Psa.91.14|o
יִתְפָּרְדוּ|they will be scattered|Psa.92.10|a
הַרְחֶב|make large|Psa.81.11|a
כַּעַסְךָ|your anger|Psa.85.5|n
בְּסַעֲרֶךָ|with your storm|Psa.83.16|n
וְגֹוֵעַ|and about to die|Psa.88.16|o
יָסֶךְ|he will cover|Psa.91.4|a
צָהֳרָיִם|noon|Psa.91.6|n
מַעְיָנַי|my springs|Psa.87.7|n
נִשְׁקָף|it looks down|Psa.85.12|a
אֲשַׁנֶּה|I will change|Psa.89.35|a
שִׁכְמוֹ|his shoulder|Psa.81.7|n
כְּסִיסְרָא|like Sisera|Psa.83.10|p
שָׁלִישׁ|a third of a measure|Psa.80.6|n
לִשְׁכֵנָיו|to his neighbors|Psa.89.42|n
אֲשַׂגְּבֵהוּ|I will set on high him|Psa.91.14|a
וְרַעֲנַנִּים|and fresh|Psa.92.15|o
וּכְלֶהָבָה|and like a flame|Psa.83.15|n
תַּחְתִּיָּה|lowest|Psa.86.13|o
לִמְאוֹר|to the light of|Psa.90.8|n
תִּרְמֹס|you will trample|Psa.91.13|a
יִלְעֲגוּ|they mock|Psa.80.7|a
תַּחֲנוּנוֹתָי|my supplications|Psa.86.6|n
דִּכִּאתָ|you crushed|Psa.89.11|a
מְעוֹנֶךָ|your dwelling place|Psa.91.9|n
תֹּף|a tambourine|Psa.81.3|n
כָּלֻא|shut up|Psa.88.9|o
אֵמֶיךָ|your terrors|Psa.88.16|n
וְכַתּוֹתִי|and I will crush|Psa.89.24|a
הֶעֱטִיתָ|you have wrapped|Psa.89.46|a
וּבְסוּפָתְךָ|and with your storm-wind|Psa.83.16|n
יַשִּׁא|he will deceive|Psa.89.23|a
וּרְבָבָה|and ten thousand|Psa.91.7|n
מִגַּעֲרַת|from the rebuke of|Psa.80.17|n
צִמְּתוּתֻנִי|they have destroyed me|Psa.88.17|a
עִקְּבוֹת|the footprints of|Psa.89.52|n
כְּגֹדֶל|according to the greatness of|Psa.79.11|n
קֵן|a nest|Psa.84.4|n
נִגְזָרוּ|they are cut off|Psa.88.6|a
לִבְחִירִי|to my chosen one|Psa.89.4|o
פִּלְאֲךָ|your wonder|Psa.89.6|n
גְּדֵרֶיהָ|its walls|Psa.80.13|n
כַּגַּלְגַּל|like whirling dust|Psa.83.14|n
בִּמְצֹלוֹת|in depths|Psa.88.7|n
תְּשַׁבְּחֵם|you calm them|Psa.89.10|a
בִּשְׁרִירוּת|in the stubbornness of|Psa.81.13|n
פִּזַּרְתָּ|you scattered|Psa.89.11|a
שְׁתוּלִים|planted|Psa.92.14|o
דַּלּוֹנוּ|we have become low|Psa.79.8|a
יְדִידוֹת|lovely|Psa.84.2|o
גְּדֵרֹתָיו|his walls|Psa.89.41|n
בָּאֹפֶל|in the darkness|Psa.91.6|n
עָמְקוּ|they are deep|Psa.92.6|a
וַיָּצִיצוּ|and they blossomed|Psa.92.8|a
כִּרְאֵים|like a wild ox|Psa.92.11|n
הוֹפִיעָה|shine forth|Psa.80.2|a
וַתַּשְׁרֵשׁ|and it took root|Psa.80.10|a
מִדּוּד|from a basket|Psa.81.7|n
אֶתְמוֹל|yesterday|Psa.90.4|n
כַּתָּמָר|like palm tree|Psa.92.13|n
וַעֲנָפֶיהָ|and its branches|Psa.80.11|n
מַחְשָׁךְ|darkness|Psa.88.19|n
וְאַשְׁמוּרָה|and a watch|Psa.90.4|n
שִׁבְעָתַיִם|sevenfold|Psa.79.12|n
עָשַׁנְתָּ|you have smoked|Psa.80.5|a
יוֹנְקוֹתֶיהָ|its young shoots|Psa.80.12|n
יַעֲרִימוּ|they make crafty|Psa.83.4|a
נְסִיכֵמוֹ|their princes|Psa.83.12|n
נִכְסְפָה|it has longed|Psa.84.3|a
שִׁטַּחְתִּי|I have spread out|Psa.88.10|a
אֲשַׁקֵּר|I will deal falsely|Psa.89.34|a
שַׁסֻּהוּ|they have plundered him|Psa.89.42|a
וָפֶתֶן|and a cobra|Psa.91.13|n
לְעִיִּים|into heaps of ruins|Psa.79.1|n
בַּחֲשֵׁכָה|in darkness|Psa.82.5|n
דֳּמִי|silence|Psa.83.2|n
אֶפְרֹחֶיהָ|its young ones|Psa.84.4|n
בּוּשָׁה|shame|Psa.89.46|n
בְּאֶבְרָתוֹ|with his pinion|Psa.91.4|n
תְּאֻנֶּה|it will happen|Psa.91.10|a
הִגָּיוֹן|a melody|Psa.92.4|n
יְנוּבוּן|they will bear fruit|Psa.92.15|a`,
`עֵדֹתֶיךָ|your testimonies|Psa.93.5|n
אֳנִיּוֹת|ships|Psa.104.26|n
וְהָדָר|and majesty|Psa.96.6|n
אָמֵן|amen|Psa.106.48|o
אֶרֶךְ|long of|Psa.103.8|o
אַפְסֵי|the ends of|Psa.98.3|n
בַּסֵּתֶר|in secrecy|Psa.101.5|n
בְּרִנָּה|with a shout of joy|Psa.105.43|n
חָצִיר|grass|Psa.104.14|n
וַיְנַסּוּ|and they put to test|Psa.106.14|a
עֵשֶׂב|vegetation|Psa.105.35|n
בְּמֵישָׁרִים|with uprightness|Psa.96.10|n
רַבּוּ|they are many|Psa.104.24|a
מֶמְשַׁלְתּוֹ|his dominion|Psa.103.22|n
בִּישִׁימוֹן|in a desolate place|Psa.106.14|n
וּרְחַב|and wide of|Psa.101.5|o
וַיִּכָּנְעוּ|and they were humbled|Psa.106.42|a
נְקָמוֹת|vengeance|Psa.94.1|n
חֶמְדָּה|desire|Psa.106.24|n
שׁוֹבֵיהֶם|their captors|Psa.106.46|o
אִמְרַת|the word of|Psa.105.19|n
וּמֹפְתִים|and wonders|Psa.105.27|n
עֶזְרָתָה|a help|Psa.94.17|n
אַנְחָתִי|my groaning|Psa.102.6|n
עָתָק|arrogance|Psa.94.4|o
וְתִפְאֶרֶת|and splendor|Psa.96.6|n
יָסַדְתָּ|you founded|Psa.102.26|a
יָסַד|he established|Psa.104.5|a
וּמְלֹאוֹ|and what fills it|Psa.96.11|n
מֹפְתָיו|his signs|Psa.105.5|n
כָּעֵשֶׂב|like vegetation|Psa.102.5|n
כַּלְּבוּשׁ|like clothing|Psa.102.27|n
פֶּסֶל|an image|Psa.97.7|n
אַדִּירִים|majestic|Psa.93.4|o
מְנוּחָתִי|my rest|Psa.95.11|n
רֶמֶשׂ|moving thing|Psa.104.25|n
יַצְמִיתֵם|he will destroy them|Psa.94.23|a
אַצְמִית|I will destroy|Psa.101.5|a
יַבִּיעוּ|they pour forth|Psa.94.4|a
מַרְעִיתוֹ|his pasture|Psa.95.7|n
רָזוֹן|a wasting disease|Psa.106.15|n
גַּפְנָם|their vine|Psa.105.33|n
פַּחְדָּם|dread of them|Psa.105.38|n
וַיָּזוּבוּ|and they flowed out|Psa.105.41|a
חֵרְפוּנִי|they have taunted me|Psa.102.9|a
לְעָשְׁקָם|to oppress them|Psa.105.14|o
הִרְשָׁעְנוּ|we have acted wickedly|Psa.106.6|a
עָבִים|clouds|Psa.104.3|n
וּשְׁבוּעָתוֹ|and his oath|Psa.105.9|n
תַּקְשׁוּ|you harden|Psa.95.8|a
עֵדֹתָיו|his testimonies|Psa.99.7|n
בַּשְּׂרוּ|bear news|Psa.96.2|a
אֵפֶר|ash|Psa.102.10|n
מְבוֹאוֹ|its setting|Psa.104.19|n
אֱלִילִים|worthless idols|Psa.96.5|n
שִׂיחוּ|tell|Psa.105.2|a
לֶהָבָה|flame|Psa.106.18|n
גְּמוּל|recompense|Psa.94.2|n
הֶעֱוִינוּ|we have done wrong|Psa.106.6|a
בְּחֹרֵב|at Chorev|Psa.106.19|p
וְחַנּוּן|and gracious|Psa.103.8|o
לְהִשְׁתַּבֵּחַ|to boast|Psa.106.47|o
פְּרָאִים|wild donkeys|Psa.104.11|n
לַהֲדֹם|to the footstool of|Psa.99.5|n
וְיֶעֱשָׁנוּ|so they may smoke|Psa.104.32|o
תְּמוּתָה|death|Psa.102.21|n
דּוּמָה|silence|Psa.94.17|n
וַיִּבַשׁ|and it has withered|Psa.102.5|a
אִיבָשׁ|I am withering|Psa.102.12|a
וַתָּחֵל|and it trembled|Psa.97.4|a
נָטָע|he planted|Psa.104.16|a
סְלָעִים|crags|Psa.104.18|n
בִּתְהִלָּה|with praise|Psa.100.4|n
וּתְהִלָּתוֹ|and his praise|Psa.102.22|n
כִּרְחֹק|as is far away|Psa.103.12|o
זָרֻעַ|sown|Psa.97.11|o
רָצוּ|they take pleasure in|Psa.102.15|a
בִּרְצוֹן|with the favor of|Psa.106.4|n
נִבְרָא|be created|Psa.102.19|o
יִבָּרֵאוּן|they are created|Psa.104.30|a
וַעֲמַל|and the labor of|Psa.105.44|n
וְרַנְּנוּ|and sing for joy|Psa.98.4|a
יִדְבַּק|it will cling|Psa.101.3|a
מִמְּרוֹם|from the height of|Psa.102.20|n
כַּיְרִיעָה|like tent curtain|Psa.104.2|n
בֶּאֱמוּנָתוֹ|in his faithfulness|Psa.96.13|n
וֶאֱמוּנָתוֹ|and his faithfulness|Psa.98.3|n
אֱמוּנָתוֹ|his faithfulness|Psa.100.5|n
קִצַּר|he has cut short|Psa.102.24|a
וַתִּבְלַע|and it swallowed up|Psa.106.17|a
יְרַצֵּחוּ|they murder|Psa.94.6|a
תְּרַחֵם|you will have compassion on|Psa.102.14|a
נְעוּרָיְכִי|your youth|Psa.103.5|n
כְּרַחֵם|as has compassion|Psa.103.13|o
רִחַם|he has compassion|Psa.103.13|a
הַסֹּלֵחַ|who forgives|Psa.103.3|o
תָּגֵל|let it be glad|Psa.97.1|a
וַתָּגֵלְנָה|and they were glad|Psa.97.8|a
וְזַמֵּרוּ|and make music|Psa.98.4|a
וְרַחֲמִים|and compassion|Psa.103.4|n
יַמְרוּ|they rebelled|Psa.106.43|a
נָרִיעָה|let us shout for joy|Psa.95.1|o
נָרִיעַ|let us shout for joy|Psa.95.2|a
תְּיַסְּרֶנּוּ|you discipline him|Psa.94.12|a
וִיתוֹמִים|and fatherless ones|Psa.94.6|n
לְהַשְׁקִיט|to give quiet|Psa.94.13|o
הַגְּבֹהִים|high|Psa.104.18|o
יִטֹּשׁ|he will abandon|Psa.94.14|a
צִפֳּרִים|birds|Psa.104.17|n
וַיֶּחֱרָב|and it dried up|Psa.106.9|a
יִבָּהֵלוּן|they are terrified|Psa.104.29|a
וּתְאֵנָתָם|and their fig tree|Psa.105.33|n
וּלְזָרוֹתָם|and to scatter them|Psa.106.27|o
בְּחַדְרֵי|in the rooms of|Psa.105.30|n
פָּעֳלִי|my work|Psa.95.9|n
לְפָעֳלוֹ|to his work|Psa.104.23|n
יִלְקֹטוּן|they gather|Psa.104.28|a
וְנִכְרָעָה|and let us kneel down|Psa.95.6|o
נִסּוּנִי|they put me to test|Psa.95.9|a
אִיִּים|islands|Psa.97.1|n
לְשַׂחֶק|to play|Psa.104.26|o
בַּתְּהֹמוֹת|in the deeps|Psa.106.9|n
וְנֹקֵם|and avenging yourself|Psa.99.8|o
גִּשְׁמֵיהֶם|their rains|Psa.105.32|n
יַרְשִׁיעוּ|they condemn as guilty|Psa.94.21|a
כְּכוֹס|like an owl of|Psa.102.7|n
כִּגְבֹהַּ|as is high|Psa.103.11|o
לַשְׁפַנִּים|for the rock badgers|Psa.104.18|n
וַיְקַנְאוּ|and they were envious|Psa.106.16|a
כַּחֲטָאֵינוּ|according to our sins|Psa.103.10|n
מַצְמִיחַ|causing to grow|Psa.104.14|o
וְעֵשֶׂב|and vegetation|Psa.104.14|n
צְרָפָתְהוּ|it tested him|Psa.105.19|a
רִנָּתָם|their cry of entreaty|Psa.106.44|n
לְתוֹדָה|for thanksgiving|Psa.100.1|n
הַכְּפִירִים|the young lions|Psa.104.21|n
דָּמִיתִי|I am like|Psa.102.7|a
בִּבְכִי|with weeping|Psa.102.10|n
יִרְבָּצוּן|they lie down|Psa.104.22|a
בְּחָנוּנִי|they tested me|Psa.95.9|a
וְקִצְפֶּךָ|and your wrath|Psa.102.11|n
וַיֶּפֶר|and he made fruitful|Psa.105.24|a
תַּחֲלִיפֵם|you will change them|Psa.102.27|a
וְיַחֲלֹפוּ|and they may pass away|Psa.102.27|o
לְמַסֵּכָה|to a molten image|Psa.106.19|n
הַמְקָרֶה|the makes beams for|Psa.104.3|o
יְחַכֵּם|he taught wisdom|Psa.105.22|a
נְקַדְּמָה|let us approach|Psa.95.2|o
כַּנֶּשֶׁר|like eagle|Psa.103.5|n
וַיִּתְאַוּוּ|and they craved|Psa.106.14|a
בְּעָשָׁן|in smoke|Psa.102.4|n
לְמָסָךְ|to a covering|Psa.105.39|n
עֲלִילוֹתָם|their deeds|Psa.99.8|n
פִּקֻּדָיו|his precepts|Psa.103.18|n
יִגְוָעוּן|they die|Psa.104.29|a
בְּתָם|in the integrity of|Psa.101.2|n
וְזִכְרְךָ|and remembrance of you|Psa.102.13|n
מִשַּׁחַת|from a pit|Psa.103.4|n
מַעְיָנִים|springs|Psa.104.10|n
זַעַמְךָ|your indignation|Psa.102.11|n
בְּשָׂשׂוֹן|with joy|Psa.105.43|n
וַיְתָעֵב|and he abhorred|Psa.106.40|a
בְּרָקָיו|his lightning flashes|Psa.97.4|n
נָמַסּוּ|they melt|Psa.97.5|a
בָּאֱלִילִים|in worthless idols|Psa.97.7|n
עֲלִיּוֹתָיו|his upper rooms|Psa.104.3|n
בְּקָעוֹת|valleys|Psa.104.8|n
מֵעֲלִיּוֹתָיו|from his upper rooms|Psa.104.13|n
שֹׁאֲגִים|roaring|Psa.104.21|o
וַיַּעֲצִמֵהוּ|and he made it strong|Psa.105.24|a
בְּתַבְנִית|for an image of|Psa.106.20|n
גְּמוּלָיו|his benefits|Psa.103.2|n
לֶהָבוֹת|flames|Psa.105.32|n
בַּפֶּרֶץ|in the breach|Psa.106.23|n
וַיִּלְחָצוּם|and they oppressed them|Psa.106.42|a
יְדַכְּאוּ|they crush|Psa.94.5|a
תִּזְרַח|it rises|Psa.104.22|a
עֹטֶה|wrapping yourself|Psa.104.2|o
מְכוֹנֶיהָ|its foundations|Psa.104.5|n
צְמָאָם|their thirst|Psa.104.11|n
תִּרְמֹשׂ|it moves about|Psa.104.20|a
וַיַּחְשִׁךְ|and he made dark|Psa.105.28|a
הִתְאַזָּר|he has girded himself|Psa.93.1|a
יַעֲלֹזוּ|they will exult|Psa.94.3|a
יַעֲלֹז|let it exult|Psa.96.12|a
יַעֲטֹף|he grows faint|Psa.102.1|a
כַּשַּׂלְמָה|like garment|Psa.104.2|n
בַּצִּיּוֹת|in the dry regions|Psa.105.41|n
יִבְלוּ|they will wear out|Psa.102.27|a
גַּעֲרָתְךָ|your rebuke|Psa.104.7|n
דְּגָתָם|their fish|Psa.105.29|n
יִכָּרֶה|it will be dug|Psa.94.13|a
שִׂיחוֹ|his complaint|Psa.102.1|n
עֶדְיֵךְ|your ornament|Psa.103.5|n
מִמַּעֲרָב|from west|Psa.103.12|n
שָׁרַץ|it swarmed|Psa.105.30|a
וַיִּגְעַר|and he rebuked|Psa.106.9|a
חִכּוּ|they waited|Psa.106.13|a
שֶׁאֱלָתָם|their petition|Psa.106.15|n
וַיָּמִירוּ|and they exchanged|Psa.106.20|a
צְפַרְדְּעִים|frogs|Psa.105.30|n
בְּחִירֶיךָ|your chosen ones|Psa.106.5|o
בְּחִירוֹ|his chosen one|Psa.106.23|o
יִסְעָדֵנִי|it supported me|Psa.94.18|a
שָׁקַדְתִּי|I am wakeful|Psa.102.8|a
יִסְעָד|it sustains|Psa.104.15|a
וּתְלַהֵט|and it may burn up|Psa.97.3|o
לֹהֵט|flaming|Psa.104.4|o
נִחָרוּ|they have been burned|Psa.102.4|a
תִּתְחַדֵּשׁ|it renews itself|Psa.103.5|a
קִנְיָנֶךָ|your creature|Psa.104.24|n
וּתְחַדֵּשׁ|and you may renew|Psa.104.30|o
קִנְיָנוֹ|his possession|Psa.105.21|n
יְשַׁעַשְׁעוּ|they delighted|Psa.94.19|a
יִטּוֹר|he will keep|Psa.103.9|a
יִצְרֵנוּ|our form|Psa.103.14|n
יֵחָפֵזוּן|they hurried away|Psa.104.7|a
לְהַצְהִיל|to make shine|Psa.104.15|o
מְעוֹנֹתָם|their dens|Psa.104.22|n
וְיֶלֶק|and locust|Psa.105.34|n
גֵּאוּת|majesty|Psa.93.1|n
הוֹפִיַע|shine forth|Psa.94.1|a
יָגוֹדּוּ|they band together|Psa.94.21|a
פִּצְחוּ|break forth|Psa.98.4|a
יְשַׂבֵּרוּן|they wait|Psa.104.27|a
וַיַּתִּירֵהוּ|and he set him free|Psa.105.20|a
הַמְעַטְּרֵכִי|who crowns you|Psa.103.4|o
כִּנִּים|gnats|Psa.105.31|n
וַיֵּרָגְנוּ|and they murmured|Psa.106.25|a
בִּזְמִרוֹת|with songs|Psa.95.2|n
אָקוּט|I loathed|Psa.95.10|a
מִשְׁבְּרֵי|the breakers of|Psa.93.4|n
תַּנְחוּמֶיךָ|your consolations|Psa.94.19|n
תַּחֲלֻאָיְכִי|your diseases|Psa.103.3|n
יְקַנֵּנוּ|they make nests|Psa.104.17|a
יְמַלֵּל|he will tell|Psa.106.2|a
וְתוֹעֲפוֹת|and the peaks of|Psa.95.4|n
כַּדּוֹנַג|like wax|Psa.97.5|n
בִּרְנָנָה|with cries of joy|Psa.100.2|n
לְיִשְׂחָק|to Yitzchak|Psa.105.9|p
לְהִתְנַכֵּל|to deal deceptively|Psa.105.25|o
שְׂלָו|quail|Psa.105.40|n`,
`רֵאשִׁית|the beginning of|Psa.111.10|n
דָּל|poor|Psa.113.7|o
שְׁחָקִים|clouds|Psa.108.5|n
יִמּוֹט|he will be shaken|Psa.112.6|a
וְרַחוּם|and compassionate|Psa.111.4|o
מָעוֹז|the protection of|Psa.108.9|n
תּוֹדָה|thanksgiving|Psa.107.22|n
וְכִנּוֹר|and harp|Psa.108.3|n
נְדִיבִים|noble|Psa.107.40|o
וַיַּנְחֵם|and he guided them|Psa.107.30|a
גָּבַר|it is strong|Psa.117.2|a
סְעָרָה|storm|Psa.107.29|n
צִיָּה|dry|Psa.107.35|n
תְּהוֹמוֹת|deeps|Psa.107.26|n
וְצַלְמָוֶת|and deep darkness|Psa.107.10|n
בָּלְאֻמִּים|among the peoples|Psa.108.4|n
מוֹשָׁב|dwelling|Psa.107.4|n
אֲמִילַם|I fended them off|Psa.118.10|a
עֶזְרָם|their help|Psa.115.9|n
מָחַץ|he shatters|Psa.110.5|a
וַיִּצְעֲקוּ|and they cried out|Psa.107.6|a
וַיַּתְעֵם|and he made them wander|Psa.107.40|a
וַאֲזַמְּרָה|and I will sing praises|Psa.108.2|o
גָּמַל|he has dealt bountifully|Psa.116.7|a
לַחֲסוֹת|to take refuge|Psa.118.8|o
עֳנִי|affliction|Psa.107.10|n
קְלָלָה|a curse|Psa.109.17|n
טֶרֶף|food|Psa.111.5|n
בְּסוֹד|in the council of|Psa.111.1|n
זְנַחְתָּנוּ|you have rejected us|Psa.108.12|a
פְּעֻלַּת|the wage of|Psa.109.20|n
אֱוִלִים|fools|Psa.107.17|o
תְּבוּאָה|produce|Psa.107.37|n
אַהֲבָתִי|my love|Psa.109.4|n
יְכַלְכֵּל|he maintains|Psa.112.5|a
וָעֹשֶׁר|and rich|Psa.112.3|n
גִּדֵּעַ|he cuts down|Psa.107.16|a
רְעֵבִים|hungry|Psa.107.5|o
וְיָגוֹן|and sorrow|Psa.107.39|n
אָנָּה|I beg you|Psa.116.4|o
דַּלּוֹתִי|I had become low|Psa.116.6|a
בִּגְרוֹנָם|with their throat|Psa.115.7|n
מִמְּצֻקוֹתֵיהֶם|from their troubles|Psa.107.13|n
אֲמָתֶךָ|your maidservant|Psa.116.16|n
וְשָׁוְא|and worthlessness|Psa.108.13|n
אֲמַדֵּד|I will measure off|Psa.108.8|a
וּבְמוֹשַׁב|and in the seat of|Psa.107.32|n
יֵחָלְצוּן|they may be rescued|Psa.108.7|a
סִיר|the pot of|Psa.108.10|n
הָבָה|give|Psa.108.13|a
תְּשׁוּעַת|the deliverance of|Psa.108.13|n
גַּלֵּיהֶם|their waves|Psa.107.29|n
גַּלָּיו|its waves|Psa.107.25|n
כְּלִמָּה|ignominy|Psa.109.29|n
פִּנָּה|corner|Psa.118.22|n
נְדִיבֵי|noble of|Psa.113.8|o
בִּנְדִיבִים|in noble|Psa.118.9|o
בִּרְכַּי|my knees|Psa.109.24|n
כָּאַרְבֶּה|like locust|Psa.109.23|n
בְּתֹהוּ|in a wasteland|Psa.107.40|n
עֲצַבֵּיהֶם|their idols|Psa.115.4|n
כַּשִּׁכּוֹר|like drunkard|Psa.107.27|o
יָבוּס|he will tread down|Psa.108.14|a
אֲסִירֵי|the prisoners of|Psa.107.10|n
בְּחָפְזִי|when I was hastening|Psa.116.11|o
קָפְצָה|it shuts|Psa.107.42|a
פְּדוּת|redemption|Psa.111.9|n
וַיִּטְּעוּ|and they planted|Psa.107.37|a
חוּלִי|tremble|Psa.114.7|a
וַתִּרְחַק|and it was far|Psa.109.17|a
וַיִּזְרְעוּ|and they sowed|Psa.107.37|a
בֶּעָמָל|with trouble|Psa.107.12|n
וְכָעָס|and he will be angry|Psa.112.10|a
תִּתְבַּלָּע|it was confused|Psa.107.27|a
סְמוּכִים|sustained|Psa.111.8|o
סָמוּךְ|supported|Psa.112.8|o
הִמְרוּ|they had rebelled against|Psa.107.11|a
וַאֲזַמֶּרְךָ|and I will sing praises to you|Psa.108.4|o
נָגִילָה|let us be glad|Psa.118.24|o
אֶתְרוֹעָע|I shout in triumph|Psa.108.10|a
יַחְגְּרֶהָ|he girds on it|Psa.109.19|a
חִלַּצְתָּ|you have rescued|Psa.116.8|a
יִסְּרַנִּי|he has disciplined me|Psa.118.18|a
וַיָּאֶר|and he has given light|Psa.118.27|a
מֵחָרְבוֹתֵיהֶם|away from their ruins|Psa.109.10|n
לִיתוֹמָיו|to his fatherless children|Psa.109.12|n
וּבְרִיחֵי|and the bars of|Psa.107.16|n
וְיָנוּעוּ|and they may trembled|Psa.107.27|o
וְנוֹעַ|and really|Psa.109.10|o
חֶפְצָם|their desire|Psa.107.30|n
חֶפְצֵיהֶם|delighting in them|Psa.111.2|o
מִבְצָר|fortification|Psa.108.11|n
וַיַּכְנַע|and he humbled|Psa.107.12|a
מֵעוֹנִי|from affliction|Psa.107.41|n
תִּמָּח|it be wiped out|Psa.109.14|a
הַמַּגְבִּיהִי|who is making high|Psa.113.5|o
לַחֲסִידָיו|of his faithful|Psa.116.15|o
פְּקֻדָּתוֹ|his office|Psa.109.8|n
בָּאֳנִיּוֹת|in ships|Psa.107.23|n
טַל|the dew of|Psa.110.3|n
הַמַּשְׁפִּילִי|who is making low|Psa.113.6|o
בְּהַדְרֵי|in the majesti of|Psa.110.3|n
כַּמְעִיל|like robe|Psa.109.29|n
יְנַתֵּק|he tore apart|Psa.107.14|a
וּמֹצָאֵי|and the springs of|Psa.107.33|n
לְמֹצָאֵי|into the springs of|Psa.107.35|n
וְשָׂטָן|and an accuser|Psa.109.6|n
מִשְּׁמוּעָה|from new|Psa.112.7|n
מִצּוֹם|from fasting|Psa.109.24|n
רְדֵה|rule|Psa.110.2|a
נְדָבֹת|freewill offerings|Psa.110.3|n
נָאָצוּ|they had spurned|Psa.107.11|a
פִּקּוּדָיו|his precepts|Psa.111.7|n
בַּעֲבֹתִים|with ropes|Psa.118.27|n
לְמַעְיְנוֹ|into his spring of|Psa.114.8|n
תְּתַעֵב|it loathed|Psa.107.18|a
יַמְעִיט|he made few|Psa.107.38|a
וַיִּמְעֲטוּ|and they became few|Psa.107.39|a
כָּחַשׁ|it has become lean|Psa.109.24|a
לִמְנוּחָיְכִי|to your resting place|Psa.116.7|n
וַיָּשֹׁחוּ|and they were bowed down|Psa.107.39|a
וְנָמָס|and he will melt away|Psa.112.10|a
שְׂמֵחָה|joyful|Psa.113.9|o
וַיְשַׂגֵּב|and he set on high|Psa.107.41|a
זָרַח|it rises|Psa.112.4|a
תִּתְמוֹגָג|it melted|Psa.107.26|a
מַמְשְׁלוֹתָיו|his dominion|Psa.114.2|n
תִּתְעַטָּף|it was fainting away|Psa.107.5|a
יָחוֹגּוּ|they staggered|Psa.107.27|a
וַיֶּחֱשׁוּ|and they were still|Psa.107.29|a
יְגִיעוֹ|his property|Psa.109.11|n
גְּוִיּוֹת|corpses|Psa.110.6|n
נוֹשֶׁה|a creditor|Psa.109.11|o
עֲקֶרֶת|barren of|Psa.113.9|o
קוֹצִים|thorns|Psa.118.12|n
וּמוֹסְרוֹתֵיהֶם|and their fetters|Psa.107.14|n
בִּמְצוּלָה|in deep|Psa.107.24|n
כְּמַדּוֹ|like his garment|Psa.109.18|n
נִנְעַרְתִּי|I have been shaken off|Psa.109.23|a
יְרִיחוּן|they smell|Psa.115.6|a
שַׁבְּחוּהוּ|extol him|Psa.117.1|a
צְמֵאִים|thirsty|Psa.107.5|o
לַאֲגַם|into a pool of|Psa.107.35|n
רָקְדוּ|they skipped about|Psa.114.4|a
תִּרְקְדוּ|you will skip about|Psa.114.6|a
אֲגַם|a pool of|Psa.114.8|n
דֹּעֲכוּ|they were extinguished|Psa.118.12|a
לַחֲטָאָה|sin|Psa.109.7|n
דְּחִיתַנִי|you pushed me|Psa.118.13|a
מִמְּצוּקוֹתֵיהֶם|from their troubles|Psa.107.6|n
וּמִמְּצוּקֹתֵיהֶם|and from their troubles|Psa.107.28|n
מֵאַשְׁפֹּת|from ash heap|Psa.113.7|n
שֹׁקֵקָה|longing|Psa.107.9|o
שֹׂטְנַי|my accusers|Psa.109.20|o
שׂוֹטְנַי|my accusers|Psa.109.29|o
רוֹמֵמָה|exalting|Psa.118.16|o
יַחֲרֹק|he will gnash|Psa.112.10|a
חַלָּמִישׁ|flint|Psa.114.8|n
יִשְׁתֹּקוּ|they were quiet|Psa.107.30|a
כִּדְבוֹרִים|like bees|Psa.118.12|n`,
`חִנָּם|without cause|Psa.119.161|o
פִּקּוּדֶיךָ|your precepts|Psa.119.27|n
תְּהִלָּה|praise|Psa.119.171|n
דָּבְקָה|it clings|Psa.119.25|a
יִחָלְתִּי|I hope|Psa.119.43|a
שַׁעֲשֻׁעָי|my delight|Psa.119.24|n
לוּלֵי|if not|Psa.119.92|o
עָנְיִי|my affliction|Psa.119.153|n
פַּלְגֵי|the streams of|Psa.119.136|n
אִמְרָתְךָ|your word|Psa.119.50|n
פִּקֻּדֶיךָ|your precepts|Psa.119.4|n
כְּאִמְרָתְךָ|according to your word|Psa.119.76|n
יָגֹרְתִּי|I dread|Psa.119.39|a
זִמָּה|wickedness|Psa.119.150|n
תָּעִיתִי|I have gone astray|Psa.119.110|a
וֶאֱמוּנָה|and faithfulness|Psa.119.75|n
כְּאִמְרָתֶךָ|according to your word|Psa.119.41|n
בְּאִמְרָתֶךָ|by your word|Psa.119.133|n
טוּב|the goodness of|Psa.119.66|n
וְאָשִׂיחָה|so let me meditate|Psa.119.27|o
תָּאַבְתִּי|I long|Psa.119.40|a
אֱמוּנָתֶךָ|your faithfulness|Psa.119.90|n
נִדְבוֹת|the freewill offerings of|Psa.119.108|n
לְחִכִּי|to my palate|Psa.119.103|n
בְּיֹשֶׁר|in the uprightness of|Psa.119.7|n
אַשְׁמֻרוֹת|night-watches|Psa.119.148|n
זְמִרוֹת|songs|Psa.119.54|n
נֶחָמָתִי|my comfort|Psa.119.50|n
נָחַלְתִּי|I have inherited|Psa.119.111|a
אָרְחוֹ|his path|Psa.119.9|n
פָּעֲלוּ|they do|Psa.119.3|a
רָחָקוּ|they are distant|Psa.119.150|a
דָּבַקְתִּי|I have clung|Psa.119.31|a
הֵפֵרוּ|they have broken|Psa.119.126|a
מִפַּחְדְּךָ|from dread of you|Psa.119.120|n
סָמְכֵנִי|sustain me|Psa.119.116|a
לְיִרְאָתֶךָ|for your fear|Psa.119.38|o
עִוְּדֻנִי|they have surrounded me|Psa.119.61|a
וְנִבְזֶה|and despised|Psa.119.141|o
וְחַלְּצֵנִי|and rescue me|Psa.119.153|a
קִנְאָתִי|my zeal|Psa.119.139|n
יִחַלְתָּנִי|you have made hope me|Psa.119.49|a
גְּמֹל|deal bountifully|Psa.119.17|a
לְאִמְרָתֶךָ|for your word|Psa.119.82|n
וּלְאִמְרַת|and for the word of|Psa.119.123|n
לְאִמְרָתְךָ|to your word|Psa.119.154|n
סִתְרִי|my hiding place|Psa.119.114|n
לְעֹשְׁקָי|to my oppressors|Psa.119.121|o
יַעַשְׁקֻנִי|they oppress me|Psa.119.122|a
תְּשׁוּעָתְךָ|your salvation|Psa.119.41|n
לִתְשׁוּעָתְךָ|for your salvation|Psa.119.81|n
הֱלִיצֻנִי|they have mocked me|Psa.119.51|a
שַׂשְׂתִּי|I exult|Psa.119.14|a
תְּחַכְּמֵנִי|it makes wise me|Psa.119.98|a
שָׂשׂ|rejoicing|Psa.119.162|o
בִּנְתִיב|in the path of|Psa.119.35|n
בְּעֵדֹתֶיךָ|in your testimonies|Psa.119.46|n
לִנְתִיבָתִי|for my pathway|Psa.119.105|n
קִדַּמְתִּי|I am early|Psa.119.147|a
מֵעֵדֹתֶיךָ|from your testimonies|Psa.119.152|n
וְעֵדֹתֶיךָ|and your testimonies|Psa.119.168|n
יִשָּׁרְתִּי|I approve|Psa.119.128|a
בְּפִקֻּדֶיךָ|on your precepts|Psa.119.15|n
לְפִקֻּדֶיךָ|for your precepts|Psa.119.40|n
בְּפִקּוּדֶיךָ|on your precepts|Psa.119.78|n
פִּקֻּודֶיךָ|your precepts|Psa.119.87|n
מִפִּקּוּדֶיךָ|from your precepts|Psa.119.104|n
וּמִפִּקּוּדֶיךָ|and from your precepts|Psa.119.110|n
עֲרֹב|stand surety for|Psa.119.122|a
וַאֲתַעֵבָה|and I abhor|Psa.119.163|o
תַּשְׁגֵּנִי|you allow to stray me|Psa.119.10|a
הַשֹּׁגִים|who go astray|Psa.119.21|o
בָּרְחָבָה|in the broad place|Psa.119.45|o
רְחָבָה|broad|Psa.119.96|o
וָאֲשַׁוֵּעָה|and I cried for help|Psa.119.147|a
יָשִׂיחַ|he meditates|Psa.119.23|a
חַשְׁתִּי|I have made haste|Psa.119.60|a
אָשִׂיחַ|I will meditate|Psa.119.78|a
לָשִׂיחַ|to meditate|Psa.119.148|o
פְּתָיִים|simple people|Psa.119.130|n
כָּלִאתִי|I have restrained|Psa.119.101|a
וְאֶשְׁעָה|and I may have regard|Psa.119.117|o
מֵעֹשֶׁק|from the oppression of|Psa.119.134|n
צִמְּתַתְנִי|it has destroyed me|Psa.119.139|a
וָאֶשְׁאָפָה|and I panted|Psa.119.131|a
מִכְשׁוֹל|a stumbling block|Psa.119.165|n
פְּלָאוֹת|wonders|Psa.119.129|n
סְעָדֵנִי|uphold me|Psa.119.117|a
בַּנֶּשֶׁף|in the twilight|Psa.119.147|n
מְגוּרָי|my sojournings|Psa.119.54|n
עִוְּתוּנִי|they have subverted me|Psa.119.78|a
אֶשְׁתַּעֲשָׁע|I will delight myself|Psa.119.16|a
וְאֶשְׁתַּעֲשַׁע|and I may delight myself|Psa.119.47|o
הִתְמַהְמָהְתִּי|I have delayed|Psa.119.60|a
שִׁעֲשָׁעְתִּי|I delight|Psa.119.70|a
יְזַכֶּה|he will keep pure|Psa.119.9|a
סִגִים|dross|Psa.119.119|n
תַּשְׁלֶט|it have power|Psa.119.133|a
שִׂבַּרְתִּי|I wait|Psa.119.166|a
כְּנֹאד|like a skin-bottle|Psa.119.83|n
תַּרְמִיתָם|their deceitfulness|Psa.119.118|n
וּמָצוֹק|and anguish|Psa.119.143|n
וָאֶתְקוֹטָטָה|and I felt disgust|Psa.119.158|a
מִתּוּגָה|from grief|Psa.119.28|n
שֹׁגֵג|going astray|Psa.119.67|o
בְּקִיטוֹר|in smoke|Psa.119.83|n
סָלִיתָ|you reject|Psa.119.118|a
פָּעַרְתִּי|I opened wide|Psa.119.131|a`,
`לָעַד|for ever|Psa.148.6|n
הַמַּעֲלוֹת|the ascents|Psa.120.1|n
זַמְּרוּ|sing praises|Psa.135.3|a
חַנּוּן|gracious|Psa.145.8|o
חֲסִידָיו|his faithful|Psa.148.14|o
אִמְרָתֶךָ|your word|Psa.138.2|n
סוּף|reed|Psa.136.13|o
בַּעֲבוּר|for the sake of|Psa.132.10|n
שִׂנְאָה|hatred|Psa.139.22|n
שִׂיחִי|my complaint|Psa.142.3|n
נָעִים|pleasant|Psa.133.1|o
תְּשׁוּעָה|deliverance|Psa.144.10|n
מְשִׁיחֶךָ|your anointed|Psa.132.10|n
שָׂכָר|a reward|Psa.127.3|n
פַּח|a snare|Psa.142.4|n
בְּתוֹדָה|with thanksgiving|Psa.147.7|n
שֶׁלֶג|snow|Psa.147.16|n
תַּחֲנוּנָי|my supplications|Psa.130.2|n
מֵאַיִן|from where|Psa.121.1|o
מִמָּרוֹם|from a high place|Psa.144.7|n
רִנָּתִי|my cry of entreaty|Psa.142.7|n
חִטִּים|wheat|Psa.147.14|n
רֶשֶׁת|a net|Psa.140.6|n
אֲזַי|then|Psa.124.3|o
בִּתְבוּנָה|by understanding|Psa.136.5|n
פָּעֳלֶךָ|your deed|Psa.143.5|n
וַחֲסִידֶיךָ|and your faithful|Psa.132.9|o
בְּרָקִים|lightning|Psa.135.7|n
שְׂחוֹק|laughter|Psa.126.2|n
קַשֻּׁבוֹת|attentive|Psa.130.2|o
כְּצֵל|like a shadow|Psa.144.4|n
כְּצִפּוֹר|like a bird|Psa.124.7|n
לַמָּטָר|for the rain|Psa.135.7|n
הַסָּלַע|the rock|Psa.137.9|n
רוֹצֶה|taking pleasure in|Psa.147.11|o
צְרָרוּנִי|they have opposed me|Psa.129.1|a
תֶּרֶף|you abandon|Psa.138.8|a
יַחֵל|hope|Psa.130.7|a
וְחָסִיד|and faithful|Psa.145.13|o
חֲסִידִים|faithful|Psa.149.1|o
בְּרֶשַׁע|in wickedness|Psa.141.4|n
הֲדַר|the majesty of|Psa.145.5|n
וּלְעוֹג|and to Og|Psa.135.11|p
תַּבְנִית|the structure of|Psa.144.12|n
עֲיֵפָה|exhausted|Psa.143.6|o
בְּתֹף|with tambourine|Psa.149.3|n
פְּצֵנִי|set me free|Psa.144.7|a
עֹרֵב|a raven|Psa.147.9|n
יָנוּם|he slumber|Psa.121.3|a
לַאֲבִיר|to mighty one of|Psa.132.2|o
יַכְתִּרוּ|they will surround|Psa.142.8|a
בְּצִלְצְלֵי|with the cymbals of|Psa.150.5|n
חֲזָקָה|strong|Psa.136.12|o
מִנְּעוּרַי|since my youth|Psa.129.1|n
בִּרְחֹבֹתֵינוּ|in our open places|Psa.144.14|n
וְאָנָה|and where|Psa.139.7|o
כּוֹכְבֵי|the stars of|Psa.148.3|n
הָרֶשַׁע|wickedness|Psa.125.3|n
עִוְרִים|blind|Psa.146.8|o
נְתִיבָתִי|my pathway|Psa.142.4|n
בָּרָק|lightning|Psa.144.6|n
שְׂמֵחִים|joyful|Psa.126.3|o
הַיְסוֹד|the foundation|Psa.137.7|n
יְגִיעַ|the product of|Psa.128.2|n
יִזְּלוּ|they flow|Psa.147.18|a
שַׁוְעָתָם|their cry for help|Psa.145.19|n
נָשֶׁק|weaponry|Psa.140.8|n
אַשְׁפָּתוֹ|his quiver|Psa.127.5|n
לַמּוֹט|to slip|Psa.121.3|n
מַשְׁפִּיל|bringing low|Psa.147.6|o
רְתָמִים|broom plants|Psa.120.4|n
וְיוֹכִיחֵנִי|and let him rebuke me|Psa.141.5|o
הַשְּׁדוּדָה|that is about to be destroyed|Psa.137.8|o
תְּהִלַּת|the praise of|Psa.145.21|n
רְצוֹנֶךָ|your will|Psa.143.10|n
לְשִׁנֵּיהֶם|to their teeth|Psa.124.6|n
כְּגֶפֶן|like a vine|Psa.128.3|n
מִדּוֹתָיו|his robes|Psa.133.2|n
נִדְחֵי|banished of|Psa.147.2|o
וְנִבְרָאוּ|and they were created|Psa.148.5|a
בְּעַוְלָתָה|in injustice|Psa.125.3|n
רַנֵּן|certainly|Psa.132.16|o
צֹרֲרֵי|opposers of|Psa.143.12|o
כְּחִצִּים|like arrows|Psa.127.4|n
בְּתוּלוֹת|young women|Psa.148.12|n
צִלְּךָ|your shade|Psa.121.5|n
בְּלָעוּנוּ|they had swallowed us up|Psa.124.3|a
יִקְצֹרוּ|they will reap|Psa.126.5|a
קוֹצֵר|a reaper|Psa.129.7|o
קִוְּתָה|it waits|Psa.130.5|a
בֶּאֱמֻנָתְךָ|in your faithfulness|Psa.143.1|n
לַמַּעֲלוֹת|of the ascents|Psa.121.1|n
הַנְּעוּרִים|youth|Psa.127.4|n
שׁוֹבֵינוּ|our captors|Psa.137.3|o
בִּנְעוּרֵיהֶם|in their youth|Psa.144.12|n
מִשְׁכְּבוֹתָם|their beds|Psa.149.5|n
אַשְׁרֶיךָ|how blessed you|Psa.128.2|n
אֲזַמְּרֶךָּ|I will sing praises to you|Psa.138.1|a
וְרַחֲמָיו|and his compassion|Psa.145.9|n
זַמְּרָה|to sing praises to|Psa.147.1|o
לְמוֹשָׁב|to a dwelling place|Psa.132.13|n
חַלְּצֵנִי|rescue me|Psa.140.2|a
יְעוֹדֵד|he helps up|Psa.146.9|a
מְעוֹדֵד|relieving|Psa.147.6|o
כִּנֹּרוֹתֵינוּ|our harps|Psa.137.2|n
לִתְבוּנָתוֹ|to his understanding|Psa.147.5|n
יַאֲזִינוּ|they give ear|Psa.135.17|a
וְגָבֹהַּ|and proud|Psa.138.6|o
בְּרִיחֵי|the bars of|Psa.147.13|n
וְצִפּוֹר|and the bird of|Psa.148.10|n
לִמְשִׁיחִי|for my anointed|Psa.132.17|n
זֵרִיתָ|you sift|Psa.139.3|a
זֵיתִים|olive trees|Psa.128.3|n
צַרְתָּנִי|you enclose me|Psa.139.5|a
כְּגָמֻל|like a weaned|Psa.131.2|o
כַּגָּמֻל|like the weaned|Psa.131.2|o
שֶׁגָּמַלְתְּ|that you dealt|Psa.137.8|a
תִּגְמֹל|you deal bountifully|Psa.142.8|a
שֶׁכָּכָה|that thus|Psa.144.15|o
לַכּוֹכָבִים|of the stars|Psa.147.4|n
אִמְרָתוֹ|his word|Psa.147.15|n
לָעֲשׁוּקִים|for the oppressed|Psa.146.7|o
הֶאֱרִיכוּ|they have made long|Psa.129.3|a
וַחֲסִידֶיהָ|and its faithful|Psa.132.16|o
אַצְמִיחַ|I will make grow|Psa.132.17|a
וּמְחַבֵּשׁ|and binding up|Psa.147.3|o
הַמַּצְמִיחַ|who causes to sprout|Psa.147.8|o
בְּאַרְמְנוֹתָיִךְ|in your fortresses|Psa.122.7|n
שְׁבִיתֵנוּ|our captivity|Psa.126.4|n
שְׁטָפוּנוּ|they had overflowed us|Psa.124.4|a
נָדַר|he vowed|Psa.132.2|a
כְּטַל|like the dew of|Psa.133.3|n
כִּלְיֹתָי|my kidneys|Psa.139.13|n
אֶצְבְּעוֹתַי|my fingers|Psa.144.1|n
בְּעָבִים|with clouds|Psa.147.8|n
גַּגּוֹת|roofs|Psa.129.6|n
וְדוֹמַמְתִּי|and I have made quiet|Psa.131.2|a
דָּמָה|he is like|Psa.144.4|a
הָדָר|honor|Psa.149.9|n
שֶׁחֻבְּרָה|that was joined together|Psa.122.3|a
וּבָרָד|and hail|Psa.148.8|n
בְּיַרְכְּתֵי|in the innermost parts of|Psa.128.3|n
מוֹנֶה|counting|Psa.147.4|o
תּוֹכֵחֹת|punishment|Psa.149.7|n
הַפַּח|the snare|Psa.124.7|n
תָּלִינוּ|we hung up|Psa.137.2|a
חֲקַרְתַּנִי|you have examined me|Psa.139.1|a
חָקְרֵנִי|examine me|Psa.139.23|a
מֹקְשִׁים|snares|Psa.140.6|n
וּמֹקְשׁוֹת|and the snares of|Psa.141.9|n
נְקָמָה|vengeance|Psa.149.7|n
וְעֵדֹתִי|and my testimonies|Psa.132.12|n
אִוָּהּ|he has desired it|Psa.132.13|a
אִוִּתִיהָ|I have desired it|Psa.132.14|a
הָגִיתִי|I have meditated|Psa.143.5|a
עֲבוֹת|the rope of|Psa.129.4|n
תְּסֻכֵּנִי|you wove me together|Psa.139.13|a
עֲלִלוֹת|practices|Psa.141.4|n
הוֹדֶךָ|your splendor|Psa.145.5|n
הוֹדוֹ|his splendor|Psa.148.13|n
הַנְּשָׁמָה|breathing thing|Psa.150.6|n
בְּדִמְעָה|with tear|Psa.126.5|n
שֵׁנָא|sleep|Psa.127.2|n
זִכְרְךָ|your remembrance|Psa.135.13|n
לִמְנוּחָתֶךָ|to your resting place|Psa.132.8|n
וְנִפֵּץ|and he will smash|Psa.137.9|a
הֱקִיצֹתִי|I awoke|Psa.139.18|a
כָּאֵפֶר|like ash|Psa.147.16|n
כַּחֲצִיר|like the grass of|Psa.129.6|n
מְרֻבָּבוֹת|producing ten thousands|Psa.144.13|o
בְּעֶזְרוֹ|his help|Psa.146.5|n
יִישָׁן|he will sleep|Psa.121.4|a
עֹלָלַיִךְ|your children|Psa.137.9|n
לְהִתְעוֹלֵל|to practice|Psa.141.4|o
אֲשׂוֹחֵחַ|I meditate|Psa.143.5|a
לָרְעֵבִים|to the hungry|Psa.146.7|o
פֹּקֵחַ|opening|Psa.146.8|o
נִשְׂגָּב|exalted|Psa.148.13|o
כַּאֲפִיקִים|like stream-beds|Psa.126.4|n
צֵידָהּ|its provision|Psa.132.15|n
הַזָּקָן|the beard|Psa.133.2|n
זְקַן|the beard of|Psa.133.2|n
גְּמוּלֵךְ|your dealing|Psa.137.8|n
לִמְזִמָּה|to wickedness|Psa.139.20|n
בְּשׁוֹקֵי|in the legs of|Psa.147.10|n
גַּחֲלֵי|the burning coals of|Psa.120.4|n
יְצוּדֶנּוּ|let it hunt him|Psa.140.12|a
דִּכָּא|he has crushed|Psa.143.3|a
עֲצַבֵּי|the idols of|Psa.135.15|n
לְמֶמְשֶׁלֶת|for dominion|Psa.136.8|n
לְמֶמְשְׁלוֹת|for dominion|Psa.136.9|n
וְשָׁפָל|and lowly|Psa.138.6|o
יַחְשִׁיךְ|it is dark|Psa.139.12|a
וּמֶמְשֶׁלְתְּךָ|and your dominion|Psa.145.13|n
בִּרְקִיעַ|in the firmament of|Psa.150.1|n
מַעְגָּל|a track|Psa.140.6|n
וַתִּתְעַטֵּף|and it has fainted away|Psa.143.4|a
כַּצָּמֶר|like wool|Psa.147.16|n
יַעְלְזוּ|let them exult|Psa.149.5|a
תַּצְמִית|you will destroy|Psa.143.12|a
הַפּוֹצֶה|who sets free|Psa.144.10|o
כְּפִתִּים|like crumbs|Psa.147.17|n
קִצֵּץ|he has cut off|Psa.129.4|a
וְיִסֹּגוּ|and they may be turned back|Psa.129.5|o
וּתְהֻמֵּם|and you will rout them|Psa.144.6|o
יְפָאֵר|he glorifies|Psa.149.4|a
גַּבִּי|my back|Psa.129.3|n
לְגֹזֵר|to cut|Psa.136.13|o
גֻּדְלוֹ|his greatness|Psa.150.2|n
שָׁקַד|he has kept awake|Psa.127.1|a
הַרְרֵי|the mountains of|Psa.133.3|n
הִסְכַּנְתָּה|you know intimately|Psa.139.3|a
וְלִגְדֻלָּתוֹ|and to his greatness|Psa.145.3|n
וּגְדוּלָּתְךָ|and your greatness|Psa.145.6|n
כְּפוֹר|frost|Psa.147.16|n
הַבּוּז|the contempt|Psa.123.4|n
עָמְלוּ|they have toiled|Psa.127.1|a
לְרֹקַע|to spread out|Psa.136.6|o
וְנִעֵר|and he shook off|Psa.136.15|a
יָקְרוּ|they are precious|Psa.139.17|a
יְשַׁבַּח|it will extol|Psa.145.4|a
יְכַנֵּס|he gathers|Psa.147.2|a
שַׁבְּחִי|extol|Psa.147.12|a
הַשַּׁאֲנַנִּים|self-confident|Psa.123.4|o
לְעַפְעַפַּי|to my eyelids|Psa.132.4|n
וַיִּפְרְקֵנוּ|and he rescued us|Psa.136.24|a
נִפְזְרוּ|they have been scattered|Psa.141.7|a
יְפַזֵּר|he scatters|Psa.147.16|a
גְּבִרְתָּהּ|her mistress|Psa.123.2|n
לִידִידוֹ|to his beloved|Psa.127.2|o
רֻקַּמְתִּי|I was formed|Psa.139.15|a
שָׁנֲנוּ|they sharpen|Psa.140.4|a
נִשְׁמְטוּ|they have been thrown down|Psa.141.6|a
לַקְרָב|for war|Psa.144.1|n
מְחֻטָּבוֹת|carved|Psa.144.12|o
מְסֻבָּלִים|loaded|Psa.144.14|o
שַׁלְוָה|ease|Psa.122.7|n
יוֹקְשִׁים|fowlers|Psa.124.7|o
לִסְגֻלָּתוֹ|to his possession|Psa.135.4|n
לִדְחוֹת|to trip up|Psa.140.5|o
יֶהֶלְמֵנִי|let him strike me|Psa.141.5|a
יָנִי|it refuse|Psa.141.5|a
נָעֵמוּ|they are pleasant|Psa.141.6|a
יָקְשׁוּ|they have laid|Psa.141.9|a
מָנוֹס|a place of escape|Psa.142.5|n
יְשַׂבֵּרוּ|they wait|Psa.145.15|a
מַתִּיר|setting free|Psa.146.7|o
בְּחֵילֵךְ|in your rampart|Psa.122.7|n
בְּלִבּוֹתָם|in their hearts|Psa.125.4|n
הָעֲצָבִים|labors|Psa.127.2|n
נִפְלֵיתִי|I am wonderful|Psa.139.14|a
תָּפֵק|you promote|Psa.140.9|a
מִמַּסְגֵּר|from prison|Psa.142.8|n
מְפִיקִים|providing|Psa.144.13|o
קַרְחוֹ|his ice|Psa.147.17|n
בְּזִקִּים|with fetters|Psa.149.8|n
שֶׁקַּדְמַת|that before|Psa.129.6|n
אֶתְקוֹטָט|I do loathe|Psa.139.21|a
בְּמָחוֹל|with dancing|Psa.149.3|n
וּמָחוֹל|and dancing|Psa.150.4|n
אֲלֻמֹּתָיו|his sheaves|Psa.126.6|n
מִמַּעֲמַקִּים|from depths|Psa.130.1|n
תְּנוּמָה|slumber|Psa.132.4|n
עֲרָבִים|poplars|Psa.137.2|n
יִגְמֹר|he will avenge|Psa.138.8|a
כַּחֲשֵׁיכָה|as darkness|Psa.139.12|n
מְסִבָּי|my surroundings|Psa.140.10|n
הַכְּפוּפִים|those are bent down|Psa.145.14|o
קָרָתוֹ|his coldness|Psa.147.17|n
תַּרְהִבֵנִי|you made bold me|Psa.138.3|a
וְאַצִּיעָה|and I will spread as a bed|Psa.139.8|o
כָּאוֹרָה|as the light|Psa.139.12|n
עֹצֶב|an idol|Psa.139.24|n
צְוָחָה|an outcry|Psa.144.14|n
וְיַמְסֵם|and he melts them|Psa.147.18|o
וְקִיטוֹר|and smoke|Psa.148.8|n
וְעוּגָב|and flute|Psa.150.4|n`,
`הוֹן|wealth|Pro.1.13|n
תְּהוֹם|deep|Pro.8.27|n
רָצוֹן|favor|Pro.8.35|n
חֲסַר|lacking of|Pro.9.4|o
יֹשֶׁר|uprightness|Pro.2.13|n
קָרֶת|town|Pro.8.3|n
מִפַּחַד|from the dread of|Pro.1.33|n
תְּקַנֵּא|you be jealous|Pro.3.31|a
תִּמְנַע|you withhold|Pro.3.27|a
בַּקַּיִץ|in the summer|Pro.6.8|n
יָפִיחַ|he breathes out|Pro.6.19|a
נֹעַם|kindness|Pro.3.17|n
מִשְׁלֵי|the proverbs of|Pro.1.1|n
שֵׁנָה|sleep|Pro.6.4|n
עָרְמָה|prudence|Pro.1.4|n
אֲמָרָי|my words|Pro.2.1|n
וּתְבוּנָה|and understanding|Pro.2.6|n
תְּהֹמוֹת|deeps|Pro.8.24|n
בָּצַע|unjust gain|Pro.1.19|n
חִכִּי|my palate|Pro.8.7|n
חוֹלָלְתִּי|I was brought forth|Pro.8.24|a
תָּרֹנָּה|it cries aloud|Pro.1.20|a
פַּחְדְּכֶם|your dread|Pro.1.26|n
מֵאִמְרֵי|from the utterances of|Pro.4.5|n
בְּאִמְרֵי|by the words of|Pro.6.2|n
לַתְּבוּנָה|to understanding|Pro.2.2|n
מְשַׂחֶקֶת|playing|Pro.8.30|o
יִצְפְּנוּ|they lie hidden|Pro.1.18|a
לַלֵּצִים|mockers|Pro.3.34|o
וַחֲכָם|and become wise|Pro.6.6|a
חָכַמְתָּ|you are wise|Pro.9.12|a
יִשְׁווּ|they compare|Pro.3.15|a
וּמְזִמָּה|and discretion|Pro.1.4|n
בְּחוּקוֹ|when he marked out|Pro.8.27|o
מַעְגַּל|the course of|Pro.2.9|n
פֶּתַע|an instant|Pro.6.15|n
כִּיס|a bag|Pro.1.14|n
לְגַרְגְּרֹתֶיךָ|for your neck|Pro.1.9|n
לִוְיַת|a wreath of|Pro.1.9|n
עִקְּשׁוּת|the crookedness of|Pro.4.24|n
אֹרְחֹתֶיךָ|your paths|Pro.3.6|n
וְיִרְאַת|and the fear of|Pro.1.29|n
וְאַשְׁרֵי|and how blessed|Pro.8.32|n
וְתִירוֹשׁ|and new wine|Pro.3.10|n
יִצְפֹּן|he stores up|Pro.2.7|a
טָל|dew|Pro.3.20|n
מְבוֹא|the entrance of|Pro.8.3|n
תְּחִלַּת|the beginning of|Pro.9.10|n
אֵפוֹא|then|Pro.6.3|o
וּמִפָּז|and more than pure gold|Pro.8.19|n
מָסָכְתִּי|I have mixed|Pro.9.5|a
תְּנוּמוֹת|slumber|Pro.6.10|n
חִבֻּק|the folding of|Pro.6.10|n
יִנְחָלוּ|they will inherit|Pro.3.35|a
לְהַנְחִיל|to give as an inheritance|Pro.8.21|o
תּוֹכַח|you reprove|Pro.9.8|a
הוֹכַח|reprove|Pro.9.8|a
אָרְחֹתֵיהֶם|their paths|Pro.2.15|n
וְאָרְחוֹת|and the paths of|Pro.2.20|n
תֹּבֵא|you be willing|Pro.1.10|a
אֲבִיתֶם|you yielded to|Pro.1.25|a
אָבוּ|they yielded|Pro.1.30|a
מְרוֹמִים|heights|Pro.8.2|n
מְרֹמֵי|the heights of|Pro.9.3|n
וּמֵרֵאשִׁית|and from the first of|Pro.3.9|n
נִבְקָעוּ|they were split open|Pro.3.20|a
בַּמּוּסָר|on discipline|Pro.4.13|n
מוּסָרִי|my discipline|Pro.8.10|n
נִבְלָעֵם|let us engulf them|Pro.1.12|a
אֲמָרֶיהָ|her sayings|Pro.1.21|n
תִּגּוֹף|it will strike|Pro.3.23|a
לַאֲמָרַי|to my utterances|Pro.4.20|n
וְגָאוֹן|and arrogance|Pro.8.13|n
לְהַקְשִׁיב|to make attend|Pro.2.2|o
וְהַקְשִׁיבוּ|and be attentive|Pro.4.1|a
קָשְׁרֵם|bind them|Pro.3.3|a
לְנָקִי|for an innocent|Pro.1.11|o
בָּרְחֹבוֹת|in the open places|Pro.1.20|n
לוּחַ|the tablet of|Pro.3.3|n
תְּבוּאָתֶךָ|your produce|Pro.3.9|n
תְּבוּאָתָהּ|her gain|Pro.3.14|n
וּתְבוּאָתִי|and my gain|Pro.8.19|n
נֶאֶרְבָה|let us lie in wait|Pro.1.11|o
יֶאֱרֹבוּ|they lie in wait|Pro.1.18|a
וַתְּמָאֵנוּ|and you refused|Pro.1.24|a
בְּאַמְּצוֹ|when he made firm|Pro.8.28|o
תִּטֹּשׁ|you reject|Pro.1.8|a
וּכְצִפּוֹר|and like a bird|Pro.6.5|n
מְזֹרָה|spread out|Pro.1.17|o
חֲפָצֶיךָ|your pleasures|Pro.3.15|n
חֲפָצִים|pleasures|Pro.8.11|n
לַבִּינָה|to discernment|Pro.2.3|n
גְּמָלְךָ|he has dealt out to you|Pro.3.30|a
אֶשְׂחָק|I will laugh|Pro.1.26|a
בְּתֵבֵל|in the world of|Pro.8.31|n
וּנְוֵה|and the habitation of|Pro.3.33|n
כִּצְבִי|like a gazelle|Pro.6.5|n
נִצְפְּנָה|let us lie hidden|Pro.1.11|o
תִּצְפֹּן|you will treasure|Pro.2.1|a
בְּאֶצְבְּעֹתָיו|with his fingers|Pro.6.13|n
וְנִגְזְלָה|and it is taken away|Pro.4.16|a
מַאֲכָלָהּ|its food|Pro.6.8|n
מְנַע|restrain|Pro.1.15|a
יְפַתּוּךָ|they will entice you|Pro.1.10|a
וְלֵצִים|and mockers|Pro.1.22|o
לְתוֹכַחְתִּי|to my rebuke|Pro.1.23|n
וּנְדִיבִים|and noble|Pro.8.16|o
וְלַצְתָּ|and you mock|Pro.9.12|a
וַחֲכָמוּ|and act wisely|Pro.8.33|a
וְיֶחְכַּם|so he may be wise|Pro.9.9|o
אֱוִילִים|fools|Pro.1.7|o
מִנְּתִיבָתָם|from their pathway|Pro.1.15|n
מֵהוֹנֶךָ|from your wealth|Pro.3.9|n
נְתִיבוֹתֶיהָ|her pathways|Pro.3.17|n
חָמְדוּ|they do delight in|Pro.1.22|a
נָאֲצוּ|they spurned|Pro.1.30|a
יְיַשֵּׁר|he will make straight|Pro.3.6|a
תִּפְחָד|you will fear|Pro.3.24|a
יַיְשִׁרוּ|let them look straight|Pro.4.25|a
שֹׁטֵר|icer|Pro.6.7|o
נִסַּכְתִּי|I was installed|Pro.8.23|a
חָצְבָה|she has hewn|Pro.9.1|a
בְּאֵידְכֶם|at your calamity|Pro.1.26|n
וְאֵידְכֶם|and your calamity|Pro.1.27|n
אֵידוֹ|his disaster|Pro.6.15|n
תַּחְפְּשֶׂנָּה|you will search for it|Pro.2.4|a
שְׁנָתֶךָ|your sleep|Pro.3.24|n
תּוֹצְאוֹת|the sources of|Pro.4.23|n
מִשְּׁנָתֶךָ|from your sleep|Pro.6.9|n
מַעְיָנוֹת|springs|Pro.8.24|n
הָרָשֶׁת|the net|Pro.1.17|n
תִּשָּׁעֵן|you depend|Pro.3.5|a
וְלַעֲנָוִים|and to humble|Pro.3.34|o
עָרַבְתָּ|you have stood surety|Pro.6.1|a
וְתֹמְכֶיהָ|and her hold fast to|Pro.3.18|o
וּשְׁחָקִים|and clouds|Pro.3.20|n
סוֹדוֹ|his intimacy|Pro.3.32|n
יִתְמָךְ|let it hold fast to|Pro.4.4|a
מוּמוֹ|his defect|Pro.9.7|n
לִפְתָאיִם|to naive people|Pro.1.4|n
פְּתָיִם|naive people|Pro.1.32|n
וּמֵחָרוּץ|and more than gold|Pro.3.14|n
נֹגַהּ|brightness|Pro.4.18|n
יְחֹקְקוּ|they enact|Pro.8.15|a
מְזוּזֹת|the doorposts of|Pro.8.34|n
אֶלְעַג|I will mock|Pro.1.26|a
וְחִידֹתָם|and their parables|Pro.1.6|n
וַתִּפְרְעוּ|and you ignored|Pro.1.25|a
כְּסוּפָה|like a storm-wind|Pro.1.27|n
בְּמַעְגְּלוֹתָם|in their tracks|Pro.2.15|n
וְשֵׂכֶל|and insight|Pro.3.4|n
יְקָבֶיךָ|your wine vats|Pro.3.10|n
תְּאַשֵּׁר|you advance|Pro.4.14|a
פְּרָעֵהוּ|avoid it|Pro.4.15|a
תִּפְרָעוּ|you neglect|Pro.8.33|a
וְאִשְׁרוּ|and advance|Pro.9.6|a
צַעֲדֶךָ|your step|Pro.4.12|n
כְּשׁוֹאָה|like devastation|Pro.1.27|n
וּמִשֹּׁאַת|and from the devastation of|Pro.3.25|n
תְּחַבְּקֶנָּה|you will embrace her|Pro.4.8|a
וּמַחְסֹרְךָ|and your lack|Pro.6.11|n
יְשַׁחֲרֻנְנִי|they will earnestly seek me|Pro.1.28|a
מְשׁוּבַת|the waywardness of|Pro.1.32|n
תֻּשִׁיָּה|sound wisdom|Pro.3.21|n
וְיָחִיד|and only|Pro.4.3|o
סַלְסְלֶהָ|esteem her|Pro.4.8|a
לִשְׁקֹד|by keeping watch|Pro.8.34|o
טִבְחָהּ|her slaughtering|Pro.9.2|n
עִקְּשִׁים|twisted|Pro.2.15|o
וְעִקֵּשׁ|and a distorted|Pro.8.8|o
טָבְחָה|she has slaughtered|Pro.9.2|a
בְּתַהְפֻּכוֹת|in the perverse things of|Pro.2.14|n
קִנְיָנְךָ|your acquisition|Pro.4.7|n
יֵצַר|anyone will hinder|Pro.4.12|a
כָּאֲפֵלָה|like darkness|Pro.4.19|n
וְעַפְעַפֶּיךָ|and your eyelids|Pro.4.25|n
לְעַפְעַפֶּיךָ|to your eyelids|Pro.6.4|n
הָטְבָּעוּ|they were planted|Pro.8.25|a
תָּקֹץ|you loath|Pro.3.11|a
שַׁעֲשֻׁעִים|delight|Pro.8.30|n
וְשַׁעֲשֻׁעַי|and my delight|Pro.8.31|n
וְשַׁלְוַת|and the ease of|Pro.1.32|n
שָׂבָע|plenty|Pro.3.10|n
וְעָרְבָה|and it will be pleasing|Pro.3.24|a
נוֹקַשְׁתָּ|you have been ensnared|Pro.6.2|a
חֹמֵס|doing wrong to|Pro.8.36|o
מִסְּחַר|more than the profit of|Pro.3.14|n
רֵאשֶׁךָ|your poverty|Pro.6.11|n
וּנְלוֹזִים|and crooked|Pro.2.15|o
יָלֻזוּ|they depart|Pro.3.21|a
נָלוֹז|a crooked|Pro.3.32|o
שְׂטֵה|turn aside|Pro.4.15|a
יַלִּיזוּ|let them depart|Pro.4.21|a
פַּלֵּס|make level|Pro.4.26|a
וְשַׁאֲנַן|and he will be at ease|Pro.1.33|a
וְכַמַּטְמוֹנִים|and like treasures|Pro.2.4|n
מְאֵרַת|the curse of|Pro.3.33|n
וּתְנוּמָה|and slumber|Pro.6.4|n
מֹלֵל|scraping|Pro.6.13|o
נִפְתָּל|a twisted|Pro.8.8|o
יָשֹׂרוּ|they rule|Pro.8.16|a
מָסְכָה|she has mixed|Pro.9.2|a
וְצוּקָה|and distress|Pro.1.27|n
יִסְּחוּ|they will be torn away|Pro.2.22|a
גַּרְגְּרוֹתֶיךָ|your necks|Pro.3.3|n
וּרְהַב|and importune|Pro.6.3|a
גַּפֵּי|the elevations of|Pro.9.3|n`,
`מוּסָר|discipline|Pro.10.17|n
רָשׁ|a poor|Pro.14.20|o
תְּבוּנָה|understanding|Pro.10.23|n
עָשִׁיר|rich|Pro.14.20|o
רֶשַׁע|wickedness|Pro.10.2|n
תּוֹכַחַת|correction|Pro.13.18|n
אֹרַח|the path of|Pro.15.24|n
דַּלִּים|poor|Pro.10.15|o
מָדוֹן|strife|Pro.15.18|n
שֵׂכֶל|insight|Pro.13.15|n
תַּהְפֻּכוֹת|perversities|Pro.10.31|n
עָרוּם|sensible|Pro.12.16|o
אַלְמָנָה|a widow|Pro.15.25|n
יִנָּקֶה|he will go unpunished|Pro.11.21|a
סוֹד|counsel|Pro.15.22|n
רְצוֹנוֹ|his delight|Pro.12.22|n
בְּאֹרַח|in the path of|Pro.12.28|n
פֶּתִי|a naive person|Pro.14.15|n
מַחֲשָׁבוֹת|plans|Pro.15.22|n
אֱמוּנָה|faithfulness|Pro.12.17|n
פְּתָאיִם|naive people|Pro.14.18|n
לְמַחְסוֹר|to poverty|Pro.11.24|n
יַבִּיעַ|it pours forth|Pro.15.2|a
יִדְעָךְ|it is extinguished|Pro.13.9|a
וְשֹׁרֶשׁ|and the root of|Pro.12.3|n
מַחְסֶה|a refuge|Pro.14.26|n
וְאֹרַח|and the path of|Pro.15.19|n
עָשְׁרוֹ|his wealth|Pro.13.8|n
וְתִקְוַת|and the hope of|Pro.10.28|n
עֶבְרָה|fury|Pro.11.4|n
מִמֹּקְשֵׁי|from the snares of|Pro.13.14|n
נֶזֶם|a ring of|Pro.11.22|n
בָּר|grain|Pro.11.26|n
יְגָרֶה|he stirs up|Pro.15.18|a
תַּחְבֻּלוֹת|wise directions|Pro.11.14|n
קִנְאָה|jealousy|Pro.14.30|n
תְּבוּנוֹת|understanding|Pro.11.12|n
אַהֲבָה|love|Pro.10.12|n
תִּקְוַת|the hope of|Pro.11.23|n
קִרְיָה|a town|Pro.11.10|n
יָלִיץ|he mocks|Pro.14.9|a
עֲנָוָה|humility|Pro.15.33|n
וּרְצוֹנוֹ|and his pleasure|Pro.11.20|n
הָפֵר|they go wrong|Pro.15.22|o
תְּבוּאוֹת|produce|Pro.14.4|n
שְׁלֵמָה|perfect|Pro.11.1|o
יֶחְכָּם|he will become wise|Pro.13.20|a
וֶאֱוִיל|and a fool of|Pro.10.8|o
וְהוֹן|and the wealth of|Pro.12.27|n
וְאִוֶּלֶת|and a foolish woman|Pro.14.1|n
חָרוּצִים|diligent|Pro.10.4|o
תַּעֲשִׁיר|it gains riches|Pro.10.4|a
יַבְאִישׁ|he acts odiously|Pro.13.5|a
יִקְּבֻהוּ|they curse him|Pro.11.26|a
מְחִתַּת|the ruin of|Pro.10.15|n
וּמְחִתָּה|and destruction|Pro.10.29|n
תְּדֻשָּׁן|he will be made fat|Pro.11.25|a
תּוֹחֶלֶת|the hope of|Pro.10.28|n
יַעְרִם|he is prudent|Pro.15.5|a
יִלָּבֵט|he will be ruined|Pro.10.8|a
נִיר|the unplowed ground of|Pro.13.23|n
וְסֶלֶף|and the crookedness of|Pro.11.3|n
בֶּטַח|security|Pro.10.9|n
וּתְשׁוּעָה|and victory|Pro.11.14|n
וְעָרִיצִים|and ruthless|Pro.11.16|o
וְשִׂנְאָה|and hatred|Pro.15.17|n
וְקָלוֹן|and shame|Pro.13.18|n
טָעַם|discernment|Pro.11.22|n
זָדוֹן|pride|Pro.11.2|n
יָפִיק|he obtains|Pro.12.2|a
תְּסַלֵּף|it subverts|Pro.13.6|a
רָכִיל|a slanderer|Pro.11.13|n
קְצַר|short of|Pro.14.17|o
חֹסֶן|wealth|Pro.15.6|n
יָנוּב|it will bear fruit|Pro.10.31|a
מַצָּה|contention|Pro.13.10|n
מְדָנִים|contentions|Pro.10.12|n
יִנְחַל|he will inherit|Pro.11.29|a
יַנְחִיל|he leaves an inheritance to|Pro.13.22|a
נָחֲלוּ|they inherit|Pro.14.18|a
יֶחְדַּל|it ceases|Pro.10.19|a
לְפֹעֲלֵי|for do|Pro.10.29|o
יְשָׁדֵּם|it destroys them|Pro.11.3|a
לַשִּׁנַּיִם|to the teeth|Pro.10.26|n
מַתְעֶה|leading astray|Pro.10.17|o
תַּתְעֵם|it misleads them|Pro.12.26|a
תִּקְצֹרְנָה|they will be short|Pro.10.27|a
אָשָׁם|guilt|Pro.14.9|n
וְרַחֲמֵי|and the compassion of|Pro.12.10|n
נֶחֱלָץ|delivered|Pro.11.8|o
יֵחָלֵצוּ|they are delivered|Pro.11.9|a
בּוֹזֵהוּ|despising him|Pro.14.2|o
בּוֹזֶה|despising|Pro.15.20|o
תֵּהָרֵס|it is torn down|Pro.11.11|a
תֶּהֶרְסֶנּוּ|she tears it down|Pro.14.1|a
יָפָה|beautiful|Pro.11.22|o
וּבִתְבוּאַת|and with the income of|Pro.15.6|n
יַשְׁקִיט|he makes quiet|Pro.15.18|a
יְזָרוּ|they scatter|Pro.15.7|a
וְאַהֲבָה|and love|Pro.15.17|n
גֹּמֵל|dealing bountifully with|Pro.11.17|o
וְחֹסֶה|and seeking refuge|Pro.14.32|o
יִפְרָחוּ|they will bud|Pro.11.28|a
מְמֻשָּׁכָה|deferred|Pro.13.12|o
יַפְרִיחַ|it will flourish|Pro.14.11|a
צֹפוֹת|watching|Pro.15.3|o
לְאוֹם|a people|Pro.11.26|n
לְאֹם|a people|Pro.14.28|n
וְעֶבְרָתוֹ|and his fury|Pro.14.35|n
וְצָפוּן|and stored up|Pro.13.22|o
וְלֵץ|and a mocker|Pro.13.1|o
יֵחָבֶל|he will be pledged|Pro.13.13|a
שְׁמוּעָה|a report|Pro.15.30|n
וֶאֱוִילִים|and fools|Pro.10.21|o
נְתִיבָה|a pathway|Pro.12.28|n
מִתְאַוָּה|coveting|Pro.13.4|o
וְכֶעָשָׁן|and like smoke|Pro.10.26|n
תְּיַשֵּׁר|it makes straight|Pro.11.5|a
כַּעְסוֹ|his anger|Pro.12.16|n
יִנְאַץ|he spurns|Pro.15.5|a
יְיַשֶׁר|he makes straight|Pro.15.21|a
רָאשׁ|poor|Pro.10.4|o
יָתֵר|he makes a search|Pro.12.26|a
וְרָשׁ|and a poor|Pro.13.8|o
יוֹעִילוּ|they profit|Pro.10.2|a
בַּתֹּם|in integrity|Pro.10.9|n
לַתֹּם|for integrity|Pro.10.29|n
לָמַס|forced labor|Pro.12.24|n
יִמְעָט|it will become small|Pro.13.11|a
יִתְעָרַב|he shares|Pro.14.10|a
שַׁחוּ|they bow|Pro.14.19|a
וְתַאֲוַת|and the desire of|Pro.10.24|n
יְסוֹד|a foundation of|Pro.10.25|n
וּגְמוּל|and the dealing of|Pro.12.14|n
חָרֻצִים|diligent|Pro.13.4|o
מָטָּה|beneath|Pro.15.24|o
מְאוֹר|the light of|Pro.15.30|n
וְכֶעָלֶה|and like leaf|Pro.11.28|n
בַּחֲסַר|by lack of|Pro.10.21|o
וַחֲסַר|and lacking of|Pro.12.9|o
וְיַחְפִּיר|and he may act shamefully|Pro.13.5|o
לַחֲסַר|to lacking of|Pro.15.21|o
מַתָּנֹת|gifts|Pro.15.27|n
וְהַוַּת|and the craving of|Pro.10.3|n
וּבְהַוַּת|and by the craving of|Pro.11.6|n
שְׁאֵרוֹ|his body|Pro.11.17|n
יְכַזֵּב|he tells lies|Pro.14.5|a
כִּשְׂחוֹק|like sport|Pro.10.23|n
מֹאזְנֵי|the scales of|Pro.11.1|n
וּבְרִשְׁעָתוֹ|and by his wickedness|Pro.11.5|n
ורְמִיָּה|and idleness|Pro.12.24|n
וְרִשְׁעָה|and wickedness|Pro.13.6|n
בִּשְׂחוֹק|in laughter|Pro.14.13|n
מִבְטַח|the confidence of|Pro.14.26|n
וְאֶרֶך|and a long of|Pro.15.18|o
הֶעָצֵל|the sluggard|Pro.10.26|o
וְעֹכֵר|and troubling|Pro.11.17|o
מִיֹּשֶׁר|from uprightness|Pro.11.24|n
וּמַרְוֶה|and gives water|Pro.11.25|o
רֵיקִים|worthless things|Pro.12.11|o
בְּיָשְׁרוֹ|in his uprightness|Pro.14.2|n
וְיָפִחַ|so he may breathe out|Pro.14.25|o
עֹכֵר|troubling|Pro.15.27|o
יַרְעִיב|he allows to hunger|Pro.10.3|a
אַרְגִּיעָה|I will grant rest|Pro.12.19|o
וְצִיר|and an envoy of|Pro.13.17|n
שִׁחֲרוֹ|he seeks early him|Pro.13.24|a
וּמְהוּמָה|and turmoil|Pro.15.16|n
סְלֻלָה|cast up|Pro.15.19|o
יֶהְדֹּף|he rejects|Pro.10.3|a
עִקְּשֵׁי|perverse of|Pro.11.20|o
לָבוּז|contempt|Pro.12.8|n
בְּזָדוֹן|with pride|Pro.13.10|n
וְעָרוּם|and a sensible|Pro.14.15|o
וַעֲרוּמִים|and sensible|Pro.14.18|o
תְּדַשֶּׁן|it fattens|Pro.15.30|a
מְפַזֵּר|scatters|Pro.11.24|o
דִּבָּה|an evil report|Pro.10.18|n
תַּעֲלֹץ|it rejoices|Pro.11.10|a
לְשֹׂבַע|to the satiety of|Pro.13.25|n
יִכְאַב|it is in pain|Pro.14.13|a
יִדָּחֶה|he is pushed down|Pro.14.32|a
רֵישָׁם|their poverty|Pro.10.15|n
מְצוֹד|a net of|Pro.12.12|n
רֵישׁ|poverty|Pro.13.18|n
בְּמַעֲנֵה|in the answer of|Pro.15.23|n
כַּחֹמֶץ|like vinegar|Pro.10.26|n
וְתוֹחֶלֶת|and the hope of|Pro.11.7|n
דְּאָגָה|anxiety|Pro.12.25|n
אֲרֻחַת|a portion of|Pro.15.17|n
עַצָּבֶת|sorrow|Pro.10.10|n
תֻּמַּת|the integrity of|Pro.11.3|n
בָּעַר|stupid|Pro.12.1|o
וּכְרָקָב|and like rottenness|Pro.12.4|n
הַדְרַת|the glory of|Pro.14.28|n
וּקְצַר|and short of|Pro.14.29|o
וּרְקַב|and the rottenness of|Pro.14.30|n
וּבְעַצְּבַת|and by the sorrow of|Pro.15.13|n
יָרָק|vegetables|Pro.15.17|n
תּוּגַת|the grief of|Pro.10.1|n
יְאֻנֶּה|it happens|Pro.12.21|a
תּוּגָה|grief|Pro.14.13|n
יִסַּח|he tears down|Pro.15.25|a`,
`אַשְׁרֵי|how blessed|Pro.20.7|n
אִוֶּלֶת|foolishness|Pro.16.22|n
עָמֵל|a laborer|Pro.16.26|o
כְּזָבִים|lies|Pro.19.5|n
שָׂמֵחַ|joyful|Pro.17.5|o
מְקוֹר|a fountain of|Pro.16.22|n
דְּבַשׁ|honey|Pro.16.24|n
אֱמוּנִים|faithfulness|Pro.20.6|o
נֵר|the lamp of|Pro.20.27|n
זַךְ|pure|Pro.16.2|o
קָלוֹן|shame|Pro.18.3|n
לֶקַח|teaching|Pro.16.21|n
חֵרֵף|he reproaches|Pro.17.5|a
חַדְרֵי|the chambers of|Pro.18.8|n
מְחִתָּה|ruin|Pro.18.7|n
אֲמָרָיו|his words|Pro.17.27|n
גֵּאִים|proud|Pro.16.19|o
נָכְרִיָּה|a foreign|Pro.20.16|o
בַּחוּרִים|young men|Pro.20.29|n
תְּבוּאַת|the produce of|Pro.18.20|n
טָמַן|he hides|Pro.19.24|a
בְּתֻמּוֹ|in his integrity|Pro.19.1|n
עָרַב|he stands surety for|Pro.20.16|a
מֵחָרוּץ|more than gold|Pro.16.16|n
גְּעָרָה|a rebuke|Pro.17.10|n
וְיָפִיחַ|and he may breathe out|Pro.19.5|o
אַכְזָרִי|cruel|Pro.17.11|o
נִרְגָּן|a slanderer|Pro.18.8|o
נְכֵאָה|stricken|Pro.17.22|o
עֲצוּמִים|mighty|Pro.18.18|o
וּכְלִמָּה|and ignominy|Pro.18.13|n
תַּרְדֵּמָה|deep sleep|Pro.19.15|n
מְזָרֶה|winnowing|Pro.20.8|o
כַּכְּפִיר|like young lion|Pro.19.12|n
יְפַתֶּה|he deceives|Pro.16.29|a
מַפְרִיד|separating|Pro.16.28|o
יַפְרִיד|it separates|Pro.18.18|a
לָרָשׁ|the poor|Pro.17.5|o
תִּתְעָרָב|you will get involved|Pro.20.19|a
שֵׂיבָה|gray hair|Pro.16.31|n
עֲמֻקִּים|deep|Pro.18.4|o
הַוֹּת|destruction|Pro.17.4|n
שְׁפָטִים|judgments|Pro.19.29|n
וּמֹאזְנֵי|and the scales of|Pro.16.11|n
מֵעִקֵּשׁ|more than perverse of|Pro.19.1|o
יִתְגַּלָּע|he bursts out|Pro.18.1|a
נַהַם|a roaring|Pro.19.12|n
רָחֲקוּ|they are distant|Pro.19.7|a
וּמוּסַר|and the discipline of|Pro.16.22|n
נֵרוֹ|his lamp|Pro.20.20|n
אֲמָרִים|words|Pro.19.7|n
אַשְׁרָיו|he how blessed|Pro.16.20|n
יַסֵּר|discipline|Pro.19.18|a
גְּבַהּ|haughty of|Pro.16.5|o
חַבְלֵהוּ|hold in pledge it|Pro.20.16|a
פְּקַח|open|Pro.20.13|a
תַּחֲנוּנִים|supplications|Pro.18.23|n
גֹּל|roll|Pro.16.3|a
וְתֹכֵן|and weighing|Pro.16.2|o
דֹּב|a bear|Pro.17.12|n
נָאוֶה|suitable|Pro.19.10|o
וְכוּר|and a smelting furnace|Pro.17.3|n
זִכִּיתִי|I have kept pure|Pro.20.9|a
וַיָּפֶק|and he obtained|Pro.18.22|a
גָּרֶם|bone|Pro.17.22|n
מִצְעֲדֵי|the steps of|Pro.20.24|n
בַּצַּלָּחַת|in the dish|Pro.19.24|n
וּמֶתֶק|and sweetness of|Pro.16.21|o
מַצְרֵף|a crucible|Pro.17.3|n
כְּמִתְלַהֲמִים|like delicacies|Pro.18.8|o
תְּיַבֶּשׁ|it dries up|Pro.17.22|a
וְהוֹכִיחַ|and to reprove|Pro.19.25|o
חַדַל|cease|Pro.19.27|a
פָּעַל|he makes|Pro.16.4|a
בִּרְצוֹת|when is pleased with|Pro.16.7|o
וְתִפאַרְתּוֹ|and his glory|Pro.19.11|n
יְבַלַּע|it swallows up|Pro.19.28|a
יִתְנַכֶּר|he makes himself known|Pro.20.11|a
וּמַכּוֹת|and blows|Pro.20.30|n
וְדָל|and a poor|Pro.19.4|o
וּבְיִרְאַת|and by the fear of|Pro.16.6|n
שָׁבֶר|ruin|Pro.17.19|n
מֵזִין|giving ear|Pro.17.4|o
מַצְדִּיק|justifies|Pro.17.15|o
נִפְשָׁע|transgressed|Pro.18.19|o
בְּמַעֲלָלָיו|by his deeds|Pro.20.11|n
נְטוֹשׁ|abandon|Pro.17.14|a
כִּבְרִיחַ|like the bar of|Pro.18.19|n
אֵיפָה|a measure|Pro.20.10|n
וְאֵיפָה|and a measure|Pro.20.10|n
יַנְחֶנּוּ|it leads him|Pro.18.16|a
מְבֹהֶלֶת|hastily gained|Pro.20.21|o
יִמְעַל|it will act unfaithfully|Pro.16.10|a
יְקַר|noble of|Pro.17.27|o
אוֹפָן|a wheel|Pro.20.26|n
יִגְבַּהּ|it is haughty|Pro.18.12|a
הֶאֱרִיךְ|it makes long|Pro.19.11|a
אַרְמוֹן|a fortress|Pro.18.19|n
כְּעָב|like a cloud of|Pro.16.15|n
שְׁפַל|to be lowly|Pro.16.19|o
וּכְטַל|and like dew|Pro.19.12|n
וַהֲדַר|and the splendor of|Pro.20.29|n
וּבֹחֵן|and testing|Pro.17.3|o
לְנָדִיב|for a noble|Pro.17.7|n
מְסִלַּת|the highway of|Pro.16.17|n
וַחֲקָרוֹ|and he will examine him|Pro.18.17|a
תֶּחְכַּם|you may become wise|Pro.19.20|a
יִפָּרֵד|he is separated|Pro.19.4|a
וָהוֹן|and wealth|Pro.19.14|n
מַלְוֵה|lending to|Pro.19.17|o
בְּאִוַּלְתּוֹ|in his foolishness|Pro.17.12|n
יַרְחִיב|it makes space|Pro.18.16|a
לְאֵיד|for calamity|Pro.17.5|n
עַזּוֹת|strong|Pro.18.23|o
נִשְׁמַת|the breath of|Pro.20.27|n
הַשֹּׁחַד|the bribe|Pro.17.8|n
וְעָשִׁיר|and a rich|Pro.18.23|o
חֹפֵשׂ|searching|Pro.20.27|o
לִשְׁגוֹת|to stray|Pro.19.27|o
שֹׁגֶה|staggers|Pro.20.1|o
תָּמוּשׁ|it will depart|Pro.17.13|a
וְנִשְׂגָּב|and he is set on high|Pro.18.10|a
וּגְמֻלוֹ|and his recompense|Pro.19.17|n
וּפֶתִי|and a naive person|Pro.19.25|n
לְנָבָל|for a fool|Pro.17.7|o
אֵימַת|the terror of|Pro.20.2|n
וּמַרְפֵּא|and healing|Pro.16.24|n
מְחִיר|a price|Pro.17.16|n
צַעֲדוֹ|his step|Pro.16.9|n
כֹּרֶה|digging up|Pro.16.27|o
יוּטַל|it is thrown|Pro.16.33|a
תִּרְעָב|he will be hungry|Pro.19.15|a
וְקַבֵּל|and accept|Pro.19.20|a
וְסָעַד|and he sustains|Pro.20.28|a
קֶסֶם|divination|Pro.16.10|n
עָמְלָה|it labors|Pro.16.26|a
תֵּחַת|it goes deep|Pro.17.10|a
עִקֶּשׁ|twisted of|Pro.17.20|o
נֹבֵעַ|flowing|Pro.18.4|o
וּמִדְיָנִים|and contentions|Pro.18.19|n
מִדְיְנֵי|the contentions of|Pro.19.13|n
וְשָׂבֵעַ|and satisfied|Pro.19.23|o
פּוֹטֵר|lets out|Pro.17.14|o
עֲנוֹשׁ|to impose a fine|Pro.17.26|o
יִדְעַךְ|it will be extinguished|Pro.20.20|a
מַלְקוֹשׁ|spring rain|Pro.16.15|n
וְשַׁלְוָה|and quietness|Pro.17.1|n
פֶּצַע|bruise|Pro.20.30|n
מַעֲנֵה|the answer of|Pro.16.1|n
לַמַּעֲנֵהוּ|for its purpose|Pro.16.4|n
וְנִרְגָּן|and a slanderer|Pro.16.28|o
שַׁכּוּל|robbed of cubs|Pro.17.12|o
מְרֵעֵהוּ|his friend|Pro.19.7|n
מֵחֹרֶף|from winter|Pro.20.4|n
לְבַקֵּר|to consider|Pro.20.25|o
חַבֻּרוֹת|the wounds of|Pro.20.30|n
מַחֲלֵהוּ|his sickness|Pro.18.14|n
זַעַף|the rage of|Pro.19.12|n
פְּנִינִים|jewels|Pro.20.15|n
וּבְתַחְבֻּלוֹת|and by wise directions|Pro.20.18|n
יִזְעַף|it rages|Pro.19.3|a
תַּעֲנוּג|luxury|Pro.19.10|n
יִדְלֶנָּה|he draws it out|Pro.20.5|a
וְאֹזֵל|and going away|Pro.20.14|o
בֶּאֱשׁוּן|in a time of|Pro.20.20|n
לְתוּגָה|to grief|Pro.17.21|n
תַּמְרוּק|a cleansing|Pro.20.30|n`,
`לֵץ|a mocker|Pro.21.11|o
עָצֵל|a sluggard|Pro.21.25|o
לְאֻמִּים|nations|Pro.24.24|n
יָקָר|precious|Pro.24.4|o
תַּאֲוַת|the desire of|Pro.21.25|n
עֵקֶב|the consequence of|Pro.22.4|n
תַּאֲוָה|a craving|Pro.21.26|n
מְזִמּוֹת|plots|Pro.24.8|n
פָּעֳלוֹ|his work|Pro.21.8|n
לִבּוֹת|hearts|Pro.21.2|n
בְּיִרְאַת|in the fear of|Pro.23.17|n
שֵׁן|a tooth|Pro.25.19|n
כֹּפֶר|a ransom|Pro.21.18|n
נָדִיב|a noble|Pro.25.7|n
מֵאֲנוּ|they refuse|Pro.21.7|a
תִּתְאָיו|you crave|Pro.23.3|a
וּמוּסָר|and discipline|Pro.23.23|n
יִתְיַצֵּב|he will take his stand|Pro.22.29|a
גָּג|a roof|Pro.21.9|n
אֵידָם|their calamity|Pro.24.22|n
מָתוֹק|sweet|Pro.24.13|o
עִקֵּשׁ|a perverse|Pro.22.5|o
לְאִמְרֵי|to the words of|Pro.23.12|n
פַּחִים|snares|Pro.22.5|n
רָעֵב|hungry|Pro.25.21|o
חָזִיתָ|you see|Pro.22.29|a
מִשְׁכָּבְךָ|your bed|Pro.22.27|n
כְּפָעֳלוֹ|according to his work|Pro.24.12|n
וְתִקְוָתְךָ|and your hope|Pro.23.18|n
פִּנַּת|a corner of|Pro.21.9|n
לַחְקֹר|to examine|Pro.23.30|o
שֹׁד|the violence of|Pro.21.7|n
מִזַּעֲקַת|from the cry of|Pro.21.13|n
תַּסֵּג|you displace|Pro.22.28|a
חָבֶר|association|Pro.21.9|n
וְעָמָל|and trouble|Pro.24.2|n
יִתְיַצָּב|he will take his stand|Pro.22.29|a
מִלֶּיךָ|your words|Pro.23.9|n
עֶבְרָתוֹ|his fury|Pro.22.8|n
כִּלְיוֹתָי|my kidneys|Pro.23.16|n
כְּנֶשֶׁר|like an eagle|Pro.23.5|n
אוֹי|woe|Pro.23.29|o
וָרָשׁ|and poor|Pro.22.2|o
וְשֹׁחַד|and a bribe|Pro.21.14|n
שֵׁנוֹת|sleep|Pro.24.33|n
לְהַעֲשִׁיר|to gain riches|Pro.23.4|o
מִבְטָח|the trust of|Pro.25.19|n
נִדָּף|driven about|Pro.21.6|o
רְפָאִים|shades|Pro.21.16|n
יִנְעָם|it will be pleasant|Pro.24.25|a
חֹמֶץ|vinegar|Pro.25.20|n
קָרָה|coldness|Pro.25.20|n
נְכֹחִים|right|Pro.24.26|o
וְלַמּוֹכִיחִים|and for the rebuke|Pro.24.25|o
אֹרְחֹתָיו|his ways|Pro.22.25|n
חֲדָל|cease|Pro.23.4|a
תְּחוֹלֵל|it brings forth|Pro.25.23|a
יִרְחַק|he will be far|Pro.22.5|a
יַרְחִיקֶנָּה|it will put far it away|Pro.22.15|a
תְּשַׁדֵּד|you devastate|Pro.24.15|a
וָאֶחֱזֶה|and I saw|Pro.24.32|a
וְחֵץ|and an arrow|Pro.25.18|n
תּוֹעֶה|wanders|Pro.21.16|o
נִר|the lamp of|Pro.21.4|n
יִקְצָר|he will reap|Pro.22.8|a
פְּרוּצָה|broken into|Pro.25.28|o
לַדָּל|to poor|Pro.22.9|o
גָּרֵשׁ|drive out|Pro.22.10|a
אֵרָצֵחַ|I will be killed|Pro.22.13|a
יָגִיל|he rejoices|Pro.23.24|a
רְחֹבוֹת|open places|Pro.22.13|n
נֶהֱרָסָה|it was broken down|Pro.24.31|a
וּבִתְבוּנָה|and by understanding|Pro.24.3|n
מְאַמֶּץ|making firm|Pro.24.5|o
תֶּאֱרֹב|you lie in wait|Pro.24.15|a
מִבִּינָתְךָ|from your understanding|Pro.23.4|n
חֲדָרִים|rooms|Pro.24.4|n
בְּהַכְלִים|when puts to shame|Pro.25.8|o
דַּיֶּךָּ|your sufficiency|Pro.25.16|n
מֵעֹשֶׁר|more than wealth|Pro.22.1|n
סָתֶר|secrecy|Pro.25.23|n
בִּנְוֵה|in the habitation of|Pro.21.20|n
לִנְוֵה|to the habitation of|Pro.24.15|n
יִשָּׁק|he kisses|Pro.24.26|a
גָּשֶׁם|rain|Pro.25.23|n
בְּעֶבְרַת|in the overflowing of|Pro.21.24|n
הַתְּשׁוּעָה|the victory|Pro.21.31|n
יְקַנֵּא|it be jealous|Pro.23.17|a
בַּכּוֹס|in the cup|Pro.23.31|n
לַצֹּרֵף|for the metalsmith|Pro.25.4|o
כְּנָחָשׁ|like a snake|Pro.23.32|n
מֵהַשְׁפִּילְךָ|than to set low you|Pro.25.7|o
תִּגְזָל|you rob|Pro.22.22|a
בְּזִמָּה|in wickedness|Pro.21.27|n
זִמַּת|a plan of|Pro.24.9|n
תַּחְשׂוֹךְ|you will restrain|Pro.24.11|a
יְפֻתֶּה|he will be persuaded|Pro.25.15|a
יֶחְכַּם|he becomes wise|Pro.21.11|a
חָכַם|it is wise|Pro.23.15|a
זָקְנָה|she is old|Pro.23.22|a
חֲקֹר|to search out|Pro.25.2|o
וּשְׁמוּעָה|and a report|Pro.25.25|n
הִתְאַוָּה|he craves|Pro.21.26|a
מַלְוֶה|a lender|Pro.22.7|o
תִּיגַע|you labor|Pro.23.4|a
וָכָעַס|and anger|Pro.21.19|n
עַזָּה|strong|Pro.21.14|o
בְּרָשִׁים|over poor|Pro.22.7|o
לְעָשִׁיר|to a rich|Pro.22.16|o
בַּעֹרְבִים|among stand surety for|Pro.22.26|o
אָקִיץ|I will awake|Pro.23.35|a
כְּצִנַּת|like the cold of|Pro.25.13|n
וְסוֹד|and the secret of|Pro.25.9|n
שָׁלִישִׁים|officers|Pro.22.20|n
וּפְתָיִים|and naive people|Pro.22.3|n
בַּחַטָּאִים|sinners|Pro.23.17|o
תְּדַכֵּא|you crush|Pro.22.22|a
חִכֶּךָ|your palate|Pro.24.13|n
מֶרְחָק|distance|Pro.25.25|n
וּמָקוֹר|and a fountain|Pro.25.26|n
וְתַעְלֹזְנָה|so they may rejoice|Pro.23.16|o
וְאַשֵּׁר|and guide|Pro.23.19|a
יִשָּׁךְ|it will bite|Pro.23.32|a
רַכָּה|soft|Pro.25.15|o
מִבְטֶחָה|its trust|Pro.21.22|n
מִבְטַחֶךָ|your trust|Pro.22.19|n
פִּתְּךָ|your morsel|Pro.23.8|n
זֵד|proud|Pro.21.24|o
הַנְּעִימִים|pleasant|Pro.23.8|o
וְנָעִים|and pleasant|Pro.24.4|o
וּמַחְסֹרֶיךָ|and your poverti|Pro.24.34|n
יָבוּז|he will despise|Pro.23.9|a
תָּבוּז|you despise|Pro.23.22|a
יִזְעָמוּהוּ|they will denounce him|Pro.24.24|a
צִיר|an envoy|Pro.25.13|n
וְחֵקֶר|and the search of|Pro.25.27|n
וְזַךְ|and a pure|Pro.21.8|o
הֵעֵז|he makes strong|Pro.21.29|a
הֹקַר|make rare|Pro.25.17|a
יִתְאַדָּם|it will be red|Pro.23.31|a
וְנֶעֱנָשׁוּ|and they are punished|Pro.22.3|a
וְדִבָּתְךָ|and your evil report|Pro.25.10|n
כָּתֶם|pure gold|Pro.25.12|n
שָׁנוּן|sharpened|Pro.25.18|o
צָמֵא|thirsty|Pro.25.21|o
לְמַטְעַמּוֹתָיו|for his dainties|Pro.23.3|n
לְמַטְעַמֹּתָיו|for his dainties|Pro.23.6|n
תְּקִיאֶנָּה|you will vomit it up|Pro.23.8|a
פְּצָעִים|wounds|Pro.23.29|n
הֲלָמוּנִי|they beat me|Pro.23.35|a
וַהֲקֵאתוֹ|and you will vomit it up|Pro.25.16|a
מְסַלֵּף|subverting|Pro.21.12|o
וַיְסַלֵּף|and he has subverted|Pro.22.12|a
רֵישֶׁךָ|your poverty|Pro.24.34|n
תִּתְהַדַּר|you claim honor|Pro.25.6|a
מוּעָדֶת|slipped|Pro.25.19|o
רוּם|the haughtiness of|Pro.21.4|n
יְגוֹרֵם|it will drag them away|Pro.21.7|a
וְקָבַע|and he will rob|Pro.22.23|a
בְּתַחְבֻּלוֹת|by wise directions|Pro.24.6|n
לָרוּם|for height|Pro.25.3|n
תַּפּוּחֵי|the apples of|Pro.25.11|n
בְּמַשְׂכִּיּוֹת|in the settings of|Pro.25.11|n
בְּמַתַּת|in a gift of|Pro.25.14|n
חֲנֹךְ|train|Pro.22.6|a
וּכְצִפְעֹנִי|and like a viper|Pro.23.32|n
יַפְרִשׁ|it will sting|Pro.23.32|a
לַהֶרֶג|to the slaughter|Pro.24.11|n
תֶּאֱלַף|you should learn|Pro.22.25|a
וּקְרָעִים|and rags|Pro.23.21|n
רִבְצוֹ|his resting place|Pro.24.15|n
וּפִיד|and the disaster of|Pro.24.22|n`,
`אֱוִיל|a fool|Pro.27.3|o
תִּקְוָה|hope|Pro.26.12|n
מַרְפֵּא|healing|Pro.29.1|n
מִדְיָנִים|contentions|Pro.26.21|n
אֵי|where|Pro.31.4|o
מוֹקֵשׁ|a snare|Pro.29.6|n
מִפְּנִינִים|more than jewels|Pro.31.10|n
דֶּשֶׁא|grass|Pro.27.25|n
שִׁנָּיו|its teeth|Pro.30.14|n
אָלָה|an oath|Pro.29.24|n
כָּבֵד|heavy|Pro.27.3|o
וְאַרְגָּמָן|and purple|Pro.31.22|n
שֵׁכָר|strong drink|Pro.31.4|n
בַּקָּצִיר|at the harvest|Pro.26.1|n
נָכְרִי|a foreigner|Pro.27.2|o
יַאֲרִיךְ|he will prolong|Pro.28.16|a
הַב|give|Pro.30.15|a
מַחְסוֹר|lack|Pro.28.27|n
מִנֹּעַר|from youth|Pro.29.21|n
כַּצִּפּוֹר|like bird|Pro.26.2|n
צְרוּפָה|refined|Pro.30.5|o
לְגֵו|for the back of|Pro.26.3|n
בַּעַר|stupid|Pro.30.2|o
לְבוּשָׁהּ|her clothing|Pro.31.22|n
כְּאִוַּלְתּוֹ|according to his foolishness|Pro.26.4|n
תִּכְבֶּה|it is extinguished|Pro.26.20|a
יֶחְסָר|he lacks|Pro.31.11|a
נָחַת|rest|Pro.29.9|n
פֶּחָם|charcoal|Pro.26.21|n
וּמִיץ|and the squeezing of|Pro.30.33|n
הַרְחֵק|put far away|Pro.30.8|a
בְּאֶפֶס|with not|Pro.26.20|n
חָלָב|milk|Pro.30.33|n
לְמָרֵי|to bitter of|Pro.31.6|o
לַחֹסִים|for take refuge|Pro.30.5|o
מִטָּתוֹ|his bed|Pro.26.14|n
עָז|strong|Pro.30.25|o
לָאַרְבֶּה|to the locust|Pro.30.27|n
רְעֵבָה|hungry|Pro.27.7|o
מִמֶּרְחָק|from a distance|Pro.31.14|n
רֵקִים|empty|Pro.28.19|o
חוֹחַ|thorn|Pro.26.9|n
חָבֵר|a companion|Pro.28.24|n
סִיגִים|dross|Pro.26.23|n
שַׁחַל|a lion|Pro.26.13|n
סַחְרָהּ|her profit|Pro.31.18|n
לַיִשׁ|a lion|Pro.30.30|n
לָצוֹן|mockery|Pro.29.8|n
וּשְׁפַל|and a lowly of|Pro.29.23|o
יִנְחֲלוּ|they will inherit|Pro.28.10|a
בַּסֶּלַע|in the rock|Pro.30.26|n
וַעֲמָלוֹ|and his trouble|Pro.31.7|n
יָרוּן|he cries aloud|Pro.29.6|a
צָרַר|he has wrapped|Pro.30.4|a
חִצִּים|arrows|Pro.26.18|n
תִּפְאָרֶת|glory|Pro.28.12|n
יִנָּכֵר|he disguises himself|Pro.26.24|a
אֱמוּנוֹת|faithfulness|Pro.28.20|n
נֵרָהּ|her lamp|Pro.31.18|n
מְצֻפֶּה|overlaid|Pro.26.23|o
וְדַל|and a poor|Pro.28.11|o
יְרֻחָם|he will be shown mercy|Pro.28.13|a
אַשְׁרֵהוּ|he how blessed|Pro.29.18|n
חֲלֵב|the milk of|Pro.27.27|n
חָגְרָה|she girds|Pro.31.17|a
הָרְחֹבוֹת|the open places|Pro.26.13|n
יֶהֶרְסֶנָּה|he breaks it down|Pro.29.4|a
מֵאִיר|giving light to|Pro.29.13|o
יִסְּרַתּוּ|she instructed him|Pro.31.1|a
יִפְשַׁע|he will transgress|Pro.28.21|a
וְרָגַז|and he rages|Pro.29.9|a
בְּאָחוֹר|in backwards|Pro.29.11|n
וַתְּאַמֵּץ|and she strengthened|Pro.31.17|a
וְגָנַבְתִּי|and I will steal|Pro.30.9|a
תְּאֵנָה|a fig tree|Pro.27.18|n
נִבֳהָל|hastening|Pro.28.22|o
בְּחֵפֶץ|in the delight of|Pro.31.13|n
וְכַמָּטָר|and like rain|Pro.26.1|n
מֵאַהֲבָה|more than love|Pro.27.5|n
לַעֲדָרִים|to herds|Pro.27.23|n
וְדֵי|and a sufficiency of|Pro.27.27|n
יַכְלִים|he shames|Pro.28.7|a
בִּינַת|the understanding of|Pro.30.2|n
גְּמָלַתְהוּ|she feeds him|Pro.31.12|a
מְשַׂחֵק|jesting|Pro.26.19|o
עָשֻׁק|oppressed|Pro.28.17|o
וְשָׂחַק|and he laughs|Pro.29.9|a
וַתִּשְׂחַק|and she laughed|Pro.31.25|a
צוֹפִיָּה|watching over|Pro.31.27|o
וְאָשָׁמְתָּ|and you will be held guilty|Pro.30.10|a
שְׁפַנִּים|rock badgers|Pro.30.26|n
קִלְלַת|a curse|Pro.26.2|n
עִשְּׂבוֹת|the vegetation of|Pro.27.25|n
לִלְבוּשֶׁךָ|for your clothing|Pro.27.26|n
כְּכֶלֶב|like a dog|Pro.26.11|n
כָּלֶב|a dog|Pro.26.17|n
צֹפְנֶיהָ|her hide|Pro.27.16|o
צָפַן|he hides|Pro.27.16|a
כִּכְפִיר|like a young lion|Pro.28.1|n
תַּשְׁפִּילֶנּוּ|it will bring low him|Pro.29.23|a
כָּאֳנִיּוֹת|like the ships of|Pro.31.14|n
בַּשִּׂמְלָה|in cloak|Pro.30.4|n
נוֹדֶדֶת|wanders|Pro.27.8|o
נוֹדֵד|wanders|Pro.27.8|o
וְתוֹכַחַת|and rebuke|Pro.29.15|n
יַחְקְרֶנּוּ|he examines thoroughly him|Pro.28.11|a
מְחֻכָּמִים|made wise|Pro.30.24|o
לָעוּף|for flying|Pro.26.2|o
הָאֱוִיל|the fool|Pro.27.22|o
הוֹנוֹ|his wealth|Pro.28.8|n
לַהוֹן|to wealth|Pro.28.22|n
וְכַעַס|and the provocation of|Pro.27.3|n
נֵזֶר|a crown|Pro.27.24|n
הַטְרִיפֵנִי|let devour me|Pro.30.8|a
נָבַלְתָּ|you have been foolish|Pro.30.32|a
אֵידֶךָ|your calamity|Pro.27.10|n
יִכְבֶּה|it is extinguished|Pro.31.18|a
הַחוֹל|sand|Pro.27.3|n
יְחֻפַּשׂ|he is searched for|Pro.28.12|a
וְכִחַשְׁתִּי|and I will deny|Pro.30.9|a
וִישַׁנֶּה|and he may change|Pro.31.5|o
תִּשְׁוֶה|you should become like|Pro.26.4|a
נִשְׁתָּוָה|she is like|Pro.27.15|a
יִתְמְכוּ|people support|Pro.28.17|a
רְחַב|a arrogant of|Pro.28.25|o
יִתְמֹךְ|he will attain|Pro.29.23|a
סוֹחֵר|a trader|Pro.31.14|o
תָּמְכוּ|they grasp|Pro.31.19|a
כַּשֶּׁלֶג|like snow|Pro.26.1|n
שָׁכֵן|a neighbor|Pro.27.10|n
יְשֻׂגָּב|he will be set on high|Pro.29.25|a
מִשָּׁלֶג|from snow|Pro.31.21|n
שֹׁקַיִם|legs|Pro.26.7|n
נִלְאָה|he is weary|Pro.26.15|a
גַּאֲוַת|the pride of|Pro.29.23|n
הַיֹּפִי|beauty|Pro.31.30|n
לְגֶחָלִים|to burning coals|Pro.26.21|n
וְנָבָל|and a fool|Pro.30.22|o
גַּנָּב|a thief|Pro.29.24|n
יִפָּרַע|it is let loose|Pro.29.18|a
צֶמֶר|wool|Pro.31.13|n
וּפִשְׁתִּים|and flax|Pro.31.13|n
וַיְאַשְּׁרוּהָ|and they called blessed her|Pro.31.28|a
וּמְחִיר|and the price of|Pro.27.26|n
מִפִּסֵּחַ|from a lame|Pro.26.7|o
וְעָצֵל|and a sluggard|Pro.26.14|o
יָפִיחוּ|they inflame|Pro.29.8|a
צָעַד|step|Pro.30.29|n
שִׁכּוֹר|a drunkard|Pro.26.9|o
קִנָּהּ|its nest|Pro.27.8|n
יֵאָנַח|it sighs|Pro.29.2|a
זַמּוֹתָ|you have plotted|Pro.30.32|a
זָמְמָה|she considers|Pro.31.16|a
צִירָהּ|its hinge|Pro.26.14|n
תָּבוּס|it treads down|Pro.27.7|a
וְדֹב|and a bear|Pro.28.15|n
וְתָבוּז|so it may despise|Pro.30.17|o
יְדֻשָּׁן|he will be made fat|Pro.28.25|a
יְשַׁבְּחֶנָּה|he calms it|Pro.29.11|a
טָעֲמָה|she perceives|Pro.31.18|a
לְחַרְחַר|to kindling|Pro.26.21|o
שְׂבֵעָה|satisfied|Pro.27.7|o
וְעַפְעַפָּיו|and its eyelids|Pro.30.13|n
עֹרְבֵי|the ravens of|Pro.30.17|n
חֶמְאָה|butter|Pro.30.33|n
פָּלֶךְ|spindle|Pro.31.19|n
דַּלְיוּ|they hang down|Pro.26.7|a
דֹּלְקִים|burning|Pro.26.23|o
נֶעֱנָשׁוּ|they are punished|Pro.27.12|a
חֶרְדַּת|the fear of|Pro.29.25|n
פִּצְעֵי|the wounds of|Pro.27.6|n
בְּמַפַּלְתָּם|on their overthrow|Pro.29.16|n
וַחֲגוֹר|and a belt|Pro.31.24|n
זִקִּים|burning arrows|Pro.26.18|n
רִישׁ|poverty|Pro.28.19|n
רִישׁוֹ|his poverty|Pro.31.7|n
וְשֶׁטֶף|and the flood of|Pro.27.4|n
וְתַרְבִּית|and usury|Pro.28.8|n
שׁוֹקֵק|rushing|Pro.28.15|o
בְּחָפְנָיו|in his hands|Pro.30.4|n
יִקְּרוּהָ|they will pluck it out|Pro.30.17|a
וּלְרוֹזְנִים|and for rulers|Pro.31.4|o
לְאִלֵּם|for dumb|Pro.31.8|o
נֹפֶת|honey|Pro.27.7|n
נֹהֵם|roaring|Pro.28.15|o
מְאֵרוֹת|curses|Pro.28.27|n
מֶתֶג|a bridle|Pro.26.3|n
יִשְׁתֹּק|it becomes quiet|Pro.26.20|a
דַּכָּיו|its crushed|Pro.26.28|o
חָלָק|flattering|Pro.26.28|o
כֹּבֶד|the heaviness of|Pro.27.3|n
תְּכָכִים|oppression|Pro.29.13|n
וּמַאֲכָלוֹת|and knives|Pro.30.14|n
תָּיִשׁ|a male goat|Pro.30.31|n
סָדִין|linen garment|Pro.31.24|n`,
`הַשָּׂטָן|the adversary|Job.1.6|o
עָמָל|trouble|Job.5.6|n
אִמְרֵי|the words of|Job.6.10|n
תָּם|blameless|Job.1.1|o
מִשְׁתֶּה|a feast|Job.1.4|n
מַחְשְׁבוֹת|the plans of|Job.5.12|n
כָּכָה|thus|Job.1.5|o
הַמִּשְׁתֶּה|the feast|Job.1.5|n
יָתוֹם|a fatherless one|Job.6.27|n
וַיִּזְרְקוּ|and they sprinkled|Job.2.12|a
לְהִתְיַצֵּב|to present themselves|Job.1.6|o
רִמָּה|maggot|Job.7.5|n
תּוּשִׁיָּה|success|Job.5.12|n
כְּפִירִים|young lions|Job.4.10|n
חֳרָבוֹת|ruins|Job.3.14|n
טָמוּן|hidden|Job.3.16|o
חָפְשִׁי|free|Job.3.19|o
פֶּרֶא|a wild donkey|Job.6.5|n
גְּמַלִּים|camels|Job.1.3|n
חָדְלוּ|they cease|Job.3.17|a
קְצִירוֹ|his harvest|Job.5.5|n
צֵל|shade|Job.7.2|n
יַכִּירֶנּוּ|it will acknowledge him|Job.7.10|a
יִסַּרְתָּ|you have instructed|Job.4.3|a
יִצְדָּק|he will be righteous|Job.4.17|a
מֵאֲנָה|it refuses|Job.6.7|a
יַחְמוֹל|it relents|Job.6.10|a
יֶשַׁע|safety|Job.5.11|n
מְעִלוֹ|his robe|Job.1.20|n
יִתְפָּרָדוּ|they are scattered|Job.4.11|a
לֶאֱוִיל|a fool|Job.5.2|o
וַיָּסֶךְ|and he has made inaccessible|Job.3.23|a
מֵחוֹל|more than the sand of|Job.6.3|n
יִשָּׁקֵל|it will be weighed|Job.6.2|a
הִקִּיפוּ|they had gone round|Job.1.5|a
יִמְחַץ|he shatters|Job.5.18|a
נְקַבֵּל|we will accept|Job.2.10|a
דִּבְרָתִי|my plea|Job.5.8|n
גָּדִישׁ|a heap of sheaves|Job.5.26|n
תִּפְלָה|unseemliness|Job.1.22|n
שֵׁמֶץ|a whisper|Job.4.12|n
הַגְּמַלִּים|the camels|Job.1.17|n
חִצֵּי|the arrows of|Job.6.4|n
בְּמַר|in bitterness of|Job.7.11|o
אֲתוֹנוֹת|female donkeys|Job.1.3|n
וְתִקְוָתִי|and my hope|Job.6.8|n
חֹמֶר|clay|Job.4.19|n
הַשְּׂמֵחִים|the joyful|Job.3.22|o
שָׁגִיתִי|I have erred|Job.6.24|a
יְסוֹדָם|their foundation|Job.4.19|n
צֶמֶד|the pair of|Job.1.3|n
עָשׁ|a moth|Job.4.19|n
עֲרוּמִים|crafty|Job.5.12|o
יְמַשְׁשׁוּ|they grope|Job.5.14|a
רֹגֶז|turmoil|Job.3.17|n
שָׁחַל|a lion|Job.4.10|n
קָרַח|ice|Job.6.16|n
בְּלִילוֹ|its fodder|Job.6.5|n
צַמִּים|a snare|Job.5.5|n
יוֹכִחֶנּוּ|he reproves him|Job.5.17|a
פָּדְךָ|he will ransom you|Job.5.20|a
תִּפְדּוּנִי|you will ransom me|Job.6.23|a
הָנְחַלְתִּי|I have been allotted|Job.7.3|a
יִרְחֲקוּ|they are distant|Job.5.4|a
אֶפְעַל|I do do|Job.7.20|a
וְזֹרְעֵי|and sowers of|Job.4.8|o
וְשִׁנֵּי|and the teeth of|Job.4.10|n
לְעָמָל|to trouble|Job.5.7|n
נִדְּחָה|it has been banished|Job.6.13|a
לְמָרוֹם|to a high place|Job.5.11|n
וְעֹלָתָה|and injustice|Job.5.16|n
וְחִתַּתַּנִי|and you will dismay me|Job.7.14|a
וּמִדַּד|and it will continue|Job.7.4|a
לְבַלְּעוֹ|to ruin him|Job.2.3|o
הִכִּירֻהוּ|they recognized him|Job.2.12|a
יִקְצְרֻהוּ|they harvest it|Job.4.8|a
אַכִּיר|I recognized|Job.4.16|a
יְקַוֶּה|he longs for|Job.7.2|a
בִּלְעִי|I swallow|Job.7.19|o
וַעְצֹר|and to restrain|Job.4.2|o
לַדַּל|to poor|Job.5.16|o
מִשְׁכָּבִי|my bed|Job.7.13|n
תַּרְפֵּנִי|you will let alone me|Job.7.19|a
יִרְאָתְךָ|your fear|Job.4.6|n
וְאֶשְׁקוֹט|and I may be at peace|Job.3.13|o
שָׁקַטְתִּי|I am at peace|Job.3.26|a
תְּאַמֵּץ|you strengthened|Job.4.4|a
יְגֻנָּב|it was brought secretly|Job.4.12|a
וַתִּבָּהֵל|and you have become dismayed|Job.4.5|a
כֹּרְעוֹת|bending|Job.4.4|o
מִיֶּשַׁע|from safety|Job.5.4|n
תִּשְׂחָק|you will laugh|Job.5.22|a
נָוְךָ|your estate|Job.5.24|n
וְהָאֲתֹנוֹת|and the female donkeys|Job.1.14|n
תִּקְוָתְךָ|your hope|Job.4.6|n
יַגְבִּיהוּ|they make high|Job.5.7|a
אַאֲרִיךְ|I will prolong|Job.6.11|a
יִצְמַח|it springs up|Job.5.6|a
וְיֶחְבָּשׁ|and he may bind up|Job.5.18|o
תֵּחָבֵא|you will be hidden|Job.5.21|a
פִּנּוֹת|the corners of|Job.1.19|n
וַיִּוָּעֲדוּ|and they met by appointment|Job.2.11|a
תִּבְחָנֶנּוּ|you test him|Job.7.18|a
יִתְעַלֶּם|it hides itself|Job.6.16|a
מִנּוּ|they have allotted|Job.7.3|a
אֶחֱשָׂךְ|I will restrain|Job.7.11|a
תַּנִּין|sea monster|Job.7.12|n
חֲקַרְנוּהָ|we have examined it|Job.5.27|a
עוּף|to fly|Job.5.7|o
פָּחַדְתִּי|I feared|Job.3.25|a
וּבִרְכַּיִם|and knees|Job.4.4|n
הִפְחִיד|it caused to tremble|Job.4.14|a
כָּעַשׂ|vexation|Job.5.2|n
לְשֹׁד|to destruction|Job.5.22|n
כַּעְשִׂי|my grief|Job.6.2|n
בַּצָּהֳרָיִם|at noon|Job.5.14|n
נֹגֵשׂ|a taskmaster|Job.3.18|o
וְתֹם|and the integrity of|Job.4.6|n
הָאֵפֶר|the ash|Job.2.8|n
וַיַּחְפְּרֻהוּ|and they dug for it|Job.3.21|a
לִרְגָעִים|to moments|Job.7.18|n
וַיִּתְּכוּ|and they poured forth|Job.3.24|a
וַיֶּאֱתָיֵנִי|and it came to me|Job.3.25|a
בְּחֻמּוֹ|in its heat|Job.6.17|o
יָשַׁנְתִּי|I slept|Job.3.13|a
כְּעֹלְלִים|like children|Job.3.16|n
שָׂגְבוּ|they are high|Job.5.11|a
בַּתֹּהוּ|in the wasteland|Job.6.18|n
תִּלְאֶה|you will be impatient|Job.4.2|a
וַתֵּלֶא|and you have become impatient|Job.4.5|a
כַּאֲפִיק|like a stream-bed of|Job.6.15|n
הוֹאִילוּ|be willing|Job.6.28|a
וַתְּסִיתֵנִי|and you incited me|Job.2.3|a
הַנְּבָלוֹת|the foolish women|Job.2.10|o
יְדַכְּאוּם|people crush them|Job.4.19|a
וְיִדַּכְּאוּ|so they may be crushed|Job.5.4|o
יֻכַּתּוּ|they are crushed to pieces|Job.4.20|a
שְׁפָלִים|lowly|Job.5.11|o
וְקֹדְרִים|and mourners|Job.5.11|o
הַקֹּדְרִים|that are dark|Job.6.16|o
וַיֶּחְפָּרוּ|and they were disappointed|Job.6.20|a
שָׂכִיר|a hired laborer|Job.7.1|o
וּכְשָׂכִיר|and like a hired laborer|Job.7.2|o
וְהַוָּתִי|and my destruction|Job.6.2|n
וַיָּגָז|and he shaved|Job.1.20|a
נִצְמָתוּ|they are silenced|Job.6.17|a
תְּשׁוּרֵנִי|it will observe me|Job.7.8|a
תִּשְׁעֶה|you will look away|Job.7.19|a
וָאֶקּוֹב|and I cursed|Job.5.3|a
וְשָׁאַף|and it is eager for|Job.5.5|a
יְפַגְּשׁוּ|they meet|Job.5.14|a
שֶׁאֱלָתִי|my petition|Job.6.8|n
יִשְׁאַף|he pants for|Job.7.2|a
מִשּׁוּט|from roving about|Job.1.7|o
מִשֻּׁט|from roving about|Job.2.2|o
בִּשְׁחִין|with boil|Job.2.7|n
וְתֻשִׁיָּה|and sound wisdom|Job.6.13|n
יַרְחֵי|the months of|Job.7.3|n
נָשֶׁף|twilight|Job.7.4|n
וְשִׁחֲרְתַּנִי|and you will look for me|Job.7.21|a
בְּשׁוֹט|in the whip of|Job.5.21|n
וְצֶאֱצָאֶיךָ|and your descendants|Job.5.25|n
וְאֵיפֹה|and where|Job.4.7|o
תְּמוּנָה|a form|Job.4.16|n
לְעָמֵל|to a sufferer|Job.3.20|o
גִּיל|rejoicing|Job.3.22|n
מֵחֶזְיֹנוֹת|from the visions of|Job.4.13|n
נִדְעֲכוּ|they are dried up|Job.6.17|a
וּמֵחֶזְיֹנוֹת|and from visions|Job.7.14|n
מַשְׁרִישׁ|taking root|Job.5.3|o
יַכְאִיב|he causes pain|Job.5.18|a
שַׁאֲגֹתָי|my cries of distress|Job.3.24|n
שַׁאֲגַת|the roaring of|Job.4.10|n
שַׂעֲרַת|the hair of|Job.4.15|n
רֶשֶׁף|flame|Job.5.7|n
תָּפֵל|tasteless|Job.6.6|o
בְּחִילָה|in anguish|Job.6.10|n
הַכְּאֵב|the pain|Job.2.13|n
וּרְעָדָה|and trembling|Job.4.14|n
בְּעָרְמָם|when they are crafty|Job.5.13|o
הֲלִיכֹת|the travelers of|Job.6.19|n
בְּתֻמָּתוֹ|on his integrity|Job.2.3|n
בְּתֻמָּתֶךָ|on your integrity|Job.2.9|n
שַׁאֲנָנוּ|they are at ease|Job.3.18|a
מִמַּטְמוֹנִים|more than hidden treasures|Job.3.21|n
שָׁלַוְתִּי|I am at ease|Job.3.26|a
וְתִכְרוּ|and you may bargain|Job.6.27|o
רֹאִי|sight|Job.7.8|o
רָפוֹת|slack|Job.4.3|o
נִמְרְצוּ|they are painful|Job.6.25|a
כְּנֵפֶל|like a miscarriage|Job.3.16|n
בִּשְׂעִפִּים|in disquieting thoughts|Job.4.13|n
דְּמָמָה|a whisper|Job.4.16|n
יִלָּפְתוּ|they twist|Job.6.18|a
רֻקִּי|my spittle|Job.7.19|n`,
`רְמִיָּה|deceit|Job.13.7|n
מוּסַר|the correction of|Job.12.18|n
לָבֶטַח|to security|Job.11.18|n
כַּבִּיר|mighty|Job.8.2|o
חֵקֶר|inquiry|Job.9.10|n
תַּכְלִית|the end of|Job.11.7|n
כַּצֵּל|like shadow|Job.14.2|n
בּוּז|contempt|Job.12.5|n
יְעַוֵּת|he does pervert|Job.8.3|a
יָבֵשׁ|dry|Job.13.25|o
תְּבַעֲתַנִּי|it terrify me|Job.9.34|a
יִשְׂגֶּה|it will grow|Job.8.7|a
שְׂחֹק|a laughingstock|Job.12.4|n
מִלָּתִי|my speech|Job.13.17|n
תְּמוֹל|yesterday|Job.8.9|n
שָׁלֶג|snow|Job.9.30|n
מְשׂוֹשׂ|the joy of|Job.8.19|n
וְתוּשִׁיָּה|and sound wisdom|Job.12.16|n
וְיָבֵשׁ|and it is dry|Job.14.11|a
תִּפְעָל|you will do|Job.11.8|a
קָצִיר|shoot|Job.14.9|n
יְבַלְּעֶנּוּ|someone will swallow it|Job.8.18|a
יַעְצֹר|he holds back|Job.12.15|a
הַקְשִׁיבוּ|pay attention to|Job.13.6|a
אֶצְדָּק|I am righteous|Job.9.20|a
אֶרְשָׁע|I will be guilty|Job.9.29|a
תַּרְשִׁיעֵנִי|you condemn as guilty me|Job.10.2|a
שָׁרָשָׁיו|its roots|Job.8.17|n
תִּבְחָן|it does test|Job.12.11|a
הִקְשָׁה|he has shown stubbornness|Job.9.4|a
תּוֹכַחְתִּי|my argument|Job.13.6|n
יַזְקִין|it will grow old|Job.14.8|a
יַחְתֹּם|he puts a seal|Job.9.7|a
יִבּוֹל|it crumbles away|Job.14.18|a
וּרְחָבָה|and broad|Job.11.9|o
וְחֵךְ|and a palate|Job.12.11|n
כְּצִיץ|like a flower|Job.14.2|n
שׁוֹט|a scourge|Job.9.23|n
וּשְׂבַע|and surfeited of|Job.14.1|o
וּבַר|and clean|Job.11.4|o
יֹנַקְתּוֹ|its young shoot|Job.8.16|n
יְשׁוּפֵנִי|he crushes me|Job.9.17|a
שׁוֹלָל|barefoot|Job.12.17|o
תִּתְקְפֵהוּ|you overpower him|Job.14.20|a
בְּבֹר|with potash|Job.9.30|n
צָדַקְתִּי|I am righteous|Job.9.15|a
כּוֹכָבִים|stars|Job.9.7|n
יָקִיצוּ|they will awake|Job.14.12|a
מְתִים|men|Job.11.3|n
צְעָדַי|my steps|Job.14.16|n
יִטְעַם|it tastes|Job.12.11|a
בַּסַּד|in the stock|Job.13.27|n
יִיבָשׁ|it is dried up|Job.8.12|a
וְיִבָשׁוּ|so they may be dry|Job.12.15|o
אוֹכִיחַ|I will argue|Job.13.15|a
וַחֲדָל|and cease|Job.10.20|a
אָרְחוֹתָי|my paths|Job.13.27|n
וְיֶחְדָּל|so he may cease|Job.14.6|o
תֶּחְדָּל|it will fail|Job.14.7|a
מֵרֵיחַ|from the scent of|Job.14.9|n
הַרְחִיקֵהוּ|put far it away|Job.11.14|a
לְשֹׁדְדִים|of destroyers|Job.12.6|o
הַרְחַק|put far away|Job.13.21|a
יֶחֱזֶה|it sees|Job.8.17|a
בְּשִׁנָּי|in my teeth|Job.13.14|n
רֵאשִׁיתְךָ|your beginning|Job.8.7|n
מֻצָק|firmly established|Job.11.15|o
וּפַחְדּוֹ|and his dread|Job.13.11|n
נְעוּרָי|my youth|Job.13.26|n
רִפָּה|he loosens|Job.12.21|a
תְּנַקֵּנִי|you will acquit me|Job.9.28|a
נְקִיִּם|innocent|Job.9.23|o
יַהֲרוֹס|he tears down|Job.12.14|a
אָן|when|Job.8.2|o
יַאֲזִין|he gave ear to|Job.9.16|a
לְמַרְגִּיזֵי|to provokers of|Job.12.6|o
יֶחֱרַב|it dries up|Job.14.11|a
וְיַקְהִיל|so he may summon an assembly|Job.11.10|o
וְאַיּוֹ|and he where|Job.14.10|o
וְחַדְרֵי|and the chambers of|Job.9.9|n
תַּעֲשֹׁק|you will oppress|Job.10.3|a
יַפְרִחַ|it will show buds|Job.14.9|a
נְוַת|the abode of|Job.8.6|n
יַרְשִׁיעֵנִי|it will condemn as guilty me|Job.9.20|a
וְתִקְוָתָם|and their hope|Job.11.20|n
יִצְמָחוּ|they will spring up|Job.8.19|a
שָׁרְשֵׁי|the roots of|Job.13.27|n
שָׁרְשׁוֹ|its root|Job.14.8|n
תַּצְפִּנֵנִי|you will hide me|Job.14.13|a
תִּשְׁטֹף|it washes off|Job.14.19|a
וְרָבַצְתָּ|and you will lie down|Job.11.19|a
יוֹעִידֵנִי|he will summon me|Job.9.19|a
וְיַחֲלֹף|and he may pass on|Job.9.11|o
חָלְפוּ|they have passed on|Job.9.26|a
יַחֲלִיף|it will sprout afresh|Job.14.7|a
יַחְקֹר|he will examine|Job.13.9|a
אִיגָע|I will labor|Job.9.29|a
תָּעֻפָה|it will be dark|Job.11.17|n
חָתֻם|sealed up|Job.14.17|o
וּמִצָּהֳרַיִם|and more than noon|Job.11.17|n
זִכְרֹנֵיכֶם|your memorials|Job.13.12|n
וְאֶגְוָע|and I may expire|Job.13.19|o
וַיִּגְוַע|and he expired|Job.14.10|a
תֵּמָן|south|Job.9.9|n
בַּשַּׁחַת|in pit|Job.9.31|n
מִשְּׁנָתָם|from their sleep|Job.14.12|n
יִשָּׁעֵן|he supports himself|Job.8.15|a
וְכִחֶשׁ|and it will deny|Job.8.18|a
וְתִעֲבוּנִי|and they will abhor me|Job.9.31|a
וְחָפַרְתָּ|and you will be well protected|Job.11.18|a
מְשַׁנֶּה|changing|Job.14.20|o
שָׁחֲחוּ|they lay prostrate|Job.9.13|a
מִמּוּם|from blemish|Job.11.15|n
אֱלִל|worthlessness|Job.13.4|n
פָּקַחְתָּ|you do open|Job.14.3|a
דְּגֵי|the fish of|Job.12.8|n
אֲפִיקִים|strong people|Job.12.21|o
יִזְרָח|it shines|Job.9.7|a
יִלְעָג|he mocks|Job.9.23|a
וַתִּלְעַג|and you have mocked|Job.11.3|a
וְאֵמָתוֹ|and his dread|Job.9.34|n
גָּבְהֵי|the heights of|Job.11.8|n
עֲמֻקָּה|deep|Job.11.8|o
עֲמֻקוֹת|unfathomable|Job.12.22|o
וְאֵמָתְךָ|and your dread|Job.13.21|n
כְּשָׂכִיר|like a hired laborer|Job.14.6|o
תִּטְבְּלֵנִי|you will dip me|Job.9.31|a
תְּבַעֵת|it will terrify|Job.13.11|a
קַשׁ|chaff|Job.13.25|n
תַּעֲרוֹץ|you will terrify|Job.13.25|a
יִבְלֶה|he wears out|Job.13.28|a
שְׁעֵה|look away|Job.14.6|a
אֵזוֹר|a loincloth|Job.12.18|n
שְׂאֵתוֹ|his majesty|Job.13.11|n
כִּסְלוֹ|his confidence|Job.8.14|n
וְאֵתָנִים|and long established|Job.12.19|o
וְטַעַם|and the discernment of|Job.12.20|n
לְגַבֵּי|the defenses of|Job.13.12|n
גַּבֵּיכֶם|your defenses|Job.13.12|n
תְּשַׁחֵר|you will seek|Job.8.5|a
לְחֵקֶר|to the searching of|Job.8.8|n
גַּנָּתוֹ|its garden|Job.8.16|n
לְתוּשִׁיָּה|to sound wisdom|Job.11.6|n
חֲלִיפָתִי|my relief|Job.14.14|n
מִדָּהּ|its measure|Job.11.9|n
חֲרוּצִים|determined|Job.14.5|o
שַׁאֲנָן|at ease|Job.12.5|o
תְּהָתֵלּוּ|you will deceive|Job.13.9|a
בִּצְרוֹר|in a bag|Job.14.17|n
לִקְחִי|my teaching|Job.11.4|n
יֶעְתַּק|it moves|Job.14.18|a
פְּצָעַי|my wounds|Job.9.17|n
הוֹפָעְתָּ|you have shone forth|Job.10.3|a
וַתֹּפַע|and it shone forth|Job.10.22|a
וְעַיִר|and a male donkey of|Job.11.12|n
יִכְאָב|it is in pain|Job.14.22|a
בַּדֶּיךָ|your empty boasts|Job.11.3|n
לְמוֹעֲדֵי|to are sliding of|Job.12.5|o
יְסַלֵּף|he overturns|Job.12.19|a
וְאַמִּיץ|and strong of|Job.9.4|o
אַמִּיץ|a strong|Job.9.19|o
יַשֶּׁה|he will cause to forget|Job.11.6|a
שֹׁטֵחַ|spreading out|Job.12.23|o
וְיֹנַקְתּוֹ|and its young shoot|Job.14.7|n
תִּכְסֹף|you will long|Job.14.15|a
תְּמַלֶּל|you will say|Job.8.2|a
מִצְעָר|a small thing|Job.8.7|n
יִקָּטֵף|it is plucked off|Job.8.12|a
וַיַּעְקְשֵׁנִי|and it declared me guilty|Job.9.20|a
עַצְּבֹתָי|my pains|Job.9.28|n
יִלָּבֵב|he will become intelligent|Job.11.12|a
יִשְׁלָיוּ|they are at peace|Job.12.6|a
כְּרָקָב|like rottenness|Job.13.28|n
אָזְלוּ|they disappear|Job.14.11|a
סְפִיחֶיהָ|its overflowings|Job.14.19|n
גֹּמֶא|papyrus|Job.8.11|n
וַהֲזִכּוֹתִי|and I cleansed|Job.9.30|a
לַפִּיד|to disaster|Job.12.5|n
בִּישִׁישִׁים|with aged|Job.12.12|o
מְרֹרוֹת|bitter things|Job.13.26|o
תִּתְחַקֶּה|you make a mark|Job.13.27|a
וַיִּמָּל|and he withered|Job.14.2|a
נָטַע|a plant|Job.14.9|n
שָׁחֲקוּ|they rub away|Job.14.19|a
בִּצָּה|marsh|Job.8.11|n
אָחוּ|reed|Job.8.11|n
לַחֶרֶס|to the sun|Job.9.7|n
כִּפְלַיִם|double|Job.11.6|n
אֲרֻכָּה|long|Job.11.9|o
וּמְזִיחַ|and the belt of|Job.12.21|n
טֹפְלֵי|smearers of|Job.13.4|o
יִקְטְלֵנִי|he will kill me|Job.13.15|a
גִּזְעוֹ|its stump|Job.14.8|n
וַיֶּחֱלָשׁ|and he was weak|Job.14.10|a
וַתִּטְפֹּל|and you have smeared|Job.14.17|a
וְיִצְעֲרוּ|and they may be insignificant|Job.14.21|o`,
`עִמָּדִי|with me|Job.17.2|o
עֲטֶרֶת|the crown of|Job.19.9|n
מְתֵי|the men of|Job.19.19|n
סוּפָה|a storm-wind|Job.21.18|n
שָׂרִיד|a survivor|Job.18.19|n
בְּמוֹ|with|Job.16.4|o
בַּמְּרוֹמִים|in high places|Job.16.19|n
שַׂק|sackcloth|Job.16.15|n
גָּדַר|he has walled up|Job.19.8|a
אָרְחִי|my way|Job.19.8|n
הִרְחִיק|he has put far away|Job.19.13|a
אַחֲרֹנִים|behind|Job.18.20|o
תָּפֵר|you annul|Job.15.4|a
וְאַיֵּה|and where|Job.17.15|o
יַחְמֹל|he spares|Job.20.13|a
גְּנָבַתּוּ|it has stolen it|Job.21.18|a
חֶפְצוֹ|his pleasure|Job.21.21|n
צָפַנְתָּ|you have kept|Job.17.4|a
בְּמֵעָיו|in his inward parts|Job.20.14|n
כְּלִמָּתִי|my insult|Job.20.3|n
יִנָּתֵק|he is torn away|Job.18.14|a
גָּבְרוּ|they do become strong|Job.21.7|a
אֵיד|calamity|Job.21.30|n
יוֹעִיל|anyone profits|Job.15.3|a
וְתִגְרַע|so you may diminish|Job.15.4|o
בְּרֶשֶׁת|in a net|Job.18.8|n
תְּשׁוּרֶנּוּ|it will see him|Job.20.9|a
יֵצֶר|it will be distress|Job.20.22|a
שָׁלֵו|at ease|Job.16.12|o
תְּמוּרָתוֹ|his recompense|Job.15.31|n
פְּתָנִים|cobras|Job.20.14|n
בַּעֲבִי|with the thickness of|Job.15.26|n
יִלְטוֹשׁ|he sharpens|Job.16.9|a
עַוָּל|an evil-doer|Job.18.21|n
פָּעֲרוּ|they have opened wide|Job.16.10|a
שִׂיחָה|meditation|Job.15.4|n
דָּלְפָה|it has wept|Job.16.20|a
שְׁזָפַתּוּ|it caught sight of him|Job.20.9|a
שִׁנָּי|my teeth|Job.19.20|n
לָעָב|to the cloud|Job.20.6|n
יִזְכֶּה|he will be pure|Job.15.14|a
תְּיַבֵּשׁ|it will dry up|Job.15.30|a
וְיוֹכַח|and he may argue|Job.16.21|a
יִבָשׁוּ|they are dried up|Job.18.16|a
וְתוֹכִיחוּ|and you may argue|Job.19.5|o
מִתְחוֹלֵל|writhing in pain|Job.15.20|o
וְאַחְדְּלָה|and I will cease|Job.16.6|o
שׁוֹדֵד|a destroyer|Job.15.21|o
וְאַמְהֹתַי|and my female servants|Job.19.15|n
מַחְשְׁבוֹתֵיכֶם|your thoughts|Job.21.27|n
חָזִיתִי|I have seen|Job.15.17|a
כַּגֶּפֶן|like vine|Job.15.33|n
בְּשִׁנָּיו|with his teeth|Job.16.9|n
אֶצְעַק|I cry out|Job.19.7|a
בַּשָּׁיו|in worthlessness|Job.15.31|n
וְאַחֲרוֹן|and last|Job.19.25|o
נִתְעָה|he has been led astray|Job.15.31|a
וַיְפַרְפְּרֵנִי|and he smashed me|Job.16.12|a
פְּחָדִים|dread|Job.15.21|n
אֲקַוֶּה|I will hope for|Job.17.13|a
וְנֵרוֹ|and his lamp|Job.18.6|n
וּבַעֲבוּר|and in order|Job.20.2|n
יִבְלָע|he swallows|Job.20.18|a
אִמְרוֹ|his decree|Job.20.29|n
תִּקְצַר|it will be short|Job.21.4|a
מִפָּחַד|from fear|Job.21.9|n
תְּנַכֵּרוּ|you do recognize|Job.21.29|a
יִפְרְצֵנִי|he breaks through me|Job.16.14|a
נִפְגַּע|we will entreat|Job.21.15|a
וּבְהַמְּרוֹתָם|and on they rebelling|Job.17.2|o
יִתְּצֵנִי|he has torn me down|Job.19.10|a
אֲאַמִּצְכֶם|I will strengthen you|Job.16.5|a
וְאָנִיעָה|and I will shake|Job.16.4|o
יְזֹרֶה|it is scattered|Job.18.15|a
אַיּוֹ|he where|Job.20.7|o
וְנִבְהָלְתִּי|and I am disturbed|Job.21.6|a
וּמִלִּים|and words|Job.15.3|n
כַּזַּיִת|like olive tree|Job.15.33|n
לְמִלִּין|of words|Job.18.2|n
תַּכְלִימוּנִי|you have insulted me|Job.19.3|a
מִבִּינָתִי|from my understanding|Job.20.3|n
מָרָה|bitter|Job.21.25|o
וְצָפוּי|and watched|Job.15.22|o
וּמִתֵּבֵל|and from world|Job.18.18|n
יִמְשׁוֹךְ|he will follow|Job.21.33|a
יַרְשִׁיעֲךָ|it condemns as guilty you|Job.15.6|a
לְגַלִּים|for heaps of stones|Job.15.28|n
עֲבָרוֹת|furi|Job.21.30|n
בְּעָרְפִּי|on my neck|Job.16.12|n
גְּדוּדָיו|his troops|Job.19.12|n
יִינָק|he sucks|Job.20.16|a
כִּחֲדוּ|they have hidden|Job.15.18|a
נִכְחָדוֹת|destroyed|Job.15.28|o
יַכְחִידֶנָּה|he hides it|Job.20.12|a
טוּבוֹ|his prosperity|Job.20.21|n
לִצְפּוּנָיו|for his treasured|Job.20.26|o
טוּבָם|their prosperity|Job.21.16|n
כִּלְיֹתַי|my kidneys|Job.19.27|n
גָּזַל|he has seized|Job.20.19|a
אַחְבִּירָה|I will make join|Job.16.4|o
זִמֹּתַי|my plans|Job.17.11|n
וְיִמְנָעֶנָּה|and he withholds it|Job.20.13|o
נֹדֵד|wandering|Job.15.23|o
יֵחָשֵׂךְ|it will be restrained|Job.16.6|a
מְלִיצַי|scoffing at me|Job.16.20|o
יְנִדֻּהוּ|they chase him away|Job.18.18|a
וְיֻדַּד|and he may be chased away|Job.20.8|o
תַּחְלְפֵהוּ|it will cut through him|Job.20.24|a
יֵחָשֶׂךְ|he is spared|Job.21.30|a
חֻבָּלָה|it is broken|Job.17.1|a
נִתְּקוּ|they have been torn apart|Job.17.11|a
פָּח|a trap|Job.18.9|n
נְתִיבוֹתַי|my paths|Job.19.8|n
תְּפַלֵּט|it calves|Job.21.10|a
פָּרָתוֹ|his cow|Job.21.10|n
יִתְגַּבָּר|he behaves proudly|Job.15.25|a
טָרַף|it has torn|Job.16.9|a
מִכַּעַשׂ|from grief|Job.17.7|n
יֵחָצְבוּן|they will be engraved|Job.19.24|a
בַּחֲמוּדוֹ|among his desired|Job.20.20|o
וְאֵיד|and disaster|Job.18.12|n
זִכְרוֹ|his memory|Job.18.17|n
תְּשַׁכֵּל|it miscarries|Job.21.10|a
נוֹעִיל|we will gain|Job.21.15|a
תֻּמּוֹ|his completeness|Job.21.23|n
עָרְבֵנִי|stand surety for me|Job.17.3|o
וּבְרֶגַע|and in a moment|Job.21.13|n
לְחָיָי|my cheeks|Job.16.10|n
סוֹדִי|my council|Job.19.19|n
וּבָרָק|and lightning|Job.20.25|n
לֶעָרִיץ|for ruthless|Job.15.20|o
רַעֲנָנָה|it will grow luxuriant|Job.15.32|a
וְעֹלַלְתִּי|and I have inserted|Job.16.15|a
חוּשִׁי|I to agitate|Job.20.2|o
הֶלְאָנִי|he has made weary me|Job.16.7|a
הִקִּיף|he has closed|Job.19.6|a
וְיֻחָקוּ|so they may be inscribed|Job.19.23|o
נִקְּפוּ|they have struck off|Job.19.26|a
רִצַּץ|he has crushed|Job.20.19|a
וּמְזִמּוֹת|and schemes|Job.21.27|n
לְזַעֲקָתִי|to my outcry|Job.16.18|n
וּתְדַכְּאוּנַנִי|and you will crush me|Job.19.2|o
חִכּוֹ|his mouth|Job.20.13|n
תַּלְעִיג|you will mock|Job.21.3|a
יוּבָלוּ|they are brought forth|Job.21.30|a
יוּבָל|he will be borne|Job.21.32|a
יֶעְשַׁר|he will be rich|Job.15.29|a
וְיַמְטֵר|and he will send rain|Job.20.23|a
אֵמִים|terrors|Job.20.25|n
כְּתֹף|according to tambourine|Job.21.12|n
כְּתֶבֶן|like straw|Job.21.18|n
יְבַעֲתֻהוּ|they terrify him|Job.15.24|a
לְמַטָּרָה|to a target|Job.16.12|n
מִשָּׂכֶל|from understanding|Job.17.4|n
וְהִצִּגַנִי|and he has set me|Job.17.6|a
שְׂבָכָה|a network|Job.18.8|n
בִּעֲתֻהוּ|they terrify him|Job.18.11|a
צַעֲדֵי|the steps of|Job.18.7|n
בְּעָקֵב|on a heel|Job.18.9|n
גַּבֵּי|the bosses of|Job.15.26|n
אֹנוֹ|his trouble|Job.18.12|n
יְבוּל|the produce of|Job.20.28|n
יִסְכּוֹן|it is of use|Job.15.3|a
נֻפָּח|it has been fanned|Job.20.26|a
יִשְׁקוֹד|someone will keep watch|Job.21.32|a
זַכָּה|pure|Job.16.17|o
יֶהְדְּפֻהוּ|people drive him|Job.18.18|a
בִּמְגוּרָיו|in his sojourning-places|Job.18.19|n
עִוְּתָנִי|he has wronged me|Job.19.6|a
וְצֶאֱצָאֵיהֶם|and their descendants|Job.21.8|n
יֵחָתּוּ|they descend|Job.21.13|a
עַפְעַפַּי|my eyelids|Job.16.16|n
וַתֵּכַהּ|and it has grown dim|Job.17.7|a
יֵצְרוּ|they are restricted|Job.18.7|a
וְקַדְמֹנִים|and before|Job.18.20|o
וְחֶמְאָה|and curd|Job.20.17|n
מִנֵּשֶׁק|from a weapon of|Job.20.24|n
יַגְעִל|it fails|Job.21.10|a
וְיֶעְתַּק|so it may move|Job.18.4|o
וְעֹפָרֶת|and lead|Job.19.24|n
כְּחֶזְיוֹן|like a vision of|Job.20.8|n
עָתְקוּ|they grow old|Job.21.7|a
יְרַקֵּדוּן|they leap about|Job.21.11|a
יַחְמֹס|he will wrong|Job.15.33|a
וְתַצְעִדֵהוּ|and it makes march him|Job.18.14|o
תּוֹגְיוּן|you will torment|Job.19.2|a
וַיְקִאֶנּוּ|and he has vomited it up|Job.20.15|a
וּכְמֹץ|and like chaff|Job.21.18|n
וְשָׁלֵיו|and at ease|Job.21.23|o
תַּחְמֹסוּ|you do violence|Job.21.27|a
וּתְשׁוּבֹתֵיכֶם|and your answers|Job.21.34|n
וּמְצוּקָה|and distress|Job.15.24|n
לָרִמָּה|to the maggot|Job.17.14|n
גָּפְרִית|sulfur|Job.18.15|n
וּמְצוּדוֹ|and his net|Job.19.6|n
וְרִמָּה|and a maggot|Job.21.26|n
לָאַט|to gentleness|Job.15.11|n
אֲחַוְךָ|I will tell you|Job.15.17|a
כְּאֵבִי|my pain|Job.16.6|n
כַּחֲשִׁי|my leanness|Job.16.8|n
וַיִּשְׂטְמֵנִי|and it has assailed me|Job.16.9|a
יִגַּהּ|it shines|Job.18.5|a
תַּמְתִּיק|it is sweet|Job.20.12|a
מָתְקוּ|they will be sweet|Job.21.33|a
תַּנְחֻמוֹת|the consolations of|Job.15.11|n
עָתִיד|ready|Job.15.24|o
חָרַק|he has gnashed|Job.16.9|a
יְפַלַּח|he splits open|Job.16.13|a
תַּנְחוּמֹתֵיכֶם|your consolations|Job.21.2|n
יְאַלֵּף|it teaches|Job.15.5|a
יָשִׁישׁ|aged|Job.15.10|o
תָּפַרְתִּי|I have sewed|Job.16.15|a
לְצַלְעוֹ|for his stumbling|Job.18.12|n
יִמַּל|it withers|Job.18.16|a
שָׂעַר|a shudder|Job.18.20|n
בְּעֵט|with a stylus of|Job.19.24|n
רִנְנַת|the cry of joy of|Job.20.5|n
מְרוֹרַת|the venom of|Job.20.14|n
מִמְּרֹרָתוֹ|from his gall-bladder|Job.20.25|n
עוּגָב|a flute|Job.21.12|n
שַׁלְהָבֶת|a flame|Job.15.30|n
וְכִפָּתוֹ|and his palm branch|Job.15.32|n
רַבָּיו|his archers|Job.16.13|n
מוֹרָשֵׁי|the wishes of|Job.17.11|n
רִפַּדְתִּי|I have spread out|Job.17.13|a
נִין|posterity|Job.18.19|n
נֶכֶד|progeny|Job.18.19|n
שְׂעִפַּי|my disquieting thoughts|Job.20.2|n
אֶפְעֶה|a viper|Job.20.16|n
יַעֲלֹס|he will rejoice|Job.20.18|a
חֻצָּצוּ|they have been cut off|Job.21.21|a`,
`יוֹמָם|by day|Job.24.16|o
עַוְלָה|injustice|Job.22.23|n
צַלְמָוֶת|deep darkness|Job.24.17|n
אֹפֶל|gloom|Job.23.17|n
יִצְדַּק|he will be righteous|Job.25.4|a
נָתִיב|path|Job.28.7|n
אֵפוֹ|then|Job.24.25|o
וָאֵפֶר|and ash|Job.30.19|n
כְּסוּת|covering|Job.24.7|n
חָזוּ|they have seen|Job.24.1|a
יַכִּיר|he is acquainted with|Job.24.17|a
וְאֵי|and where|Job.28.12|o
מֵעַי|my inward parts|Job.30.27|n
וְנִשְׁמַת|and the breath of|Job.26.4|n
זַכּוּ|they are pure|Job.25.5|a
יִפְעַל|he will do|Job.22.17|a
וְאַלְמָנָה|and a widow|Job.24.21|n
וְאַלְמְנֹתָיו|and his widows|Job.27.15|n
עָצְרוּ|they restrained|Job.29.9|a
אַרְפֶּהָ|I will let it go|Job.27.6|a
תִּצְדָּק|you are righteous|Job.22.3|a
מְשָׁלוֹ|his discourse|Job.27.1|n
בְּאָלָה|by a curse|Job.31.30|n
נִכְחַד|he has been destroyed|Job.22.20|a
צָפַנְתִּי|I have treasured up|Job.23.12|a
לִטְמוֹן|by hiding|Job.31.33|o
יִגְזְלוּ|people tear away|Job.24.9|a
דָּמּוּ|they have been still|Job.30.27|a
אִוְּתָה|it has desired|Job.23.13|a
אֶגְוָע|I will expire|Job.27.5|a
מְרִי|the rebellion of|Job.23.2|n
לַטָּרֶף|for food|Job.24.5|n
יִשְׁנוּ|they repeated|Job.29.22|a
מְשַׁוֵּעַ|cried for help|Job.29.12|o
אֲשַׁוֵּעַ|I cry out for help|Job.30.28|a
שִׁבֹּלֶת|grain|Job.24.24|n
כְּפֶרֶץ|like a breach|Job.30.14|n
גֹּבַהּ|the height of|Job.22.12|n
כַּגַּנָּב|like thief|Job.24.14|n
הֵמַר|he has made bitter|Job.27.2|a
מִבְטַחִי|my security|Job.31.24|n
שׁוֹאָה|ruin|Job.30.3|n
יִצְבֹּר|he will heap up|Job.27.16|a
יָזֹקּוּ|people refine|Job.28.1|a
וְשִׁפְעַת|and the abundance of|Job.22.11|n
תֶּהְבָּלוּ|you do act in vain|Job.27.12|a
יִמָּלוּ|they wither|Job.24.24|a
אִי|not|Job.22.30|o
רָחֲקָה|it is far|Job.22.18|a
וְנָקִי|and innocent|Job.22.19|o
נִצְפְּנוּ|they have been stored up|Job.24.1|a
תִּעֲבוּנִי|they abhor me|Job.30.10|a
אֲשַׁוַּע|I cry for help|Job.30.20|a
נְגִינָתָם|their taunt song|Job.30.9|n
שֹׁאָה|devastation|Job.30.14|n
וַיָּסֹלּוּ|and they have piled up|Job.30.12|a
סַפִּיר|sapphire|Job.28.6|n
גַּלְמוּד|barren|Job.30.3|o
לַחֲזִיז|for the storm of|Job.28.26|n
וּמְשֹׁאָה|and desolation|Job.30.3|n
יֹכִיחֶךָ|he does reprove you|Job.22.4|a
נוֹכָח|reasoning|Job.23.7|o
יְחוֹלָלוּ|they are made to tremble|Job.26.5|a
לָאֹרַח|to the path|Job.31.32|n
תַּרְחִיק|you will remove|Job.22.23|a
וַאֲמָתִי|and my female servant|Job.31.13|n
אָחַז|I see|Job.23.9|a
חֲזִיתֶם|you have seen|Job.27.12|a
בְּמִדָּה|with a measure|Job.28.25|n
וּמִשִּׁנָּיו|and from his teeth|Job.29.17|n
בִּמְרוֹמָיו|in his heights|Job.25.2|n
דָּבֵקָה|it stuck|Job.29.10|a
אַרְנִן|I made sing for joy|Job.29.13|a
בִּקְצִירִי|on my branch|Job.29.19|n
יְחִתֵּנִי|it caused to be dismayed me|Job.31.34|a
נִבְקַע|it is split open|Job.26.8|a
בִּקֵּעַ|he splits open|Job.28.10|a
יוּצַק|it was poured out|Job.22.16|a
יַשִּׂיגוּ|people reach|Job.24.2|a
תַּשִּׂיגֵהוּ|it overtakes him|Job.27.20|a
יִקְצוֹרוּ|they harvest|Job.24.6|a
הִכִּירוּ|they pay regard to|Job.24.13|a
וָפַחַד|and dread|Job.25.2|n
רוֹצֵחַ|a murderer|Job.24.14|o
יְגֹרָשׁוּ|they are driven away|Job.30.5|a
מוֹשָׁבִי|my seat|Job.29.7|n
וַתְּעִידֵנִי|and it bore witness to me|Job.29.11|a
יָרִיעוּ|people shout|Job.30.5|a
בָּרְחוֹב|in the public square|Job.29.7|n
יְתֹמִים|fatherless ones|Job.22.9|n
וּבִתְבוּנָתוֹ|and by his understanding|Job.26.12|n
כִּנֹּרִי|my harp|Job.30.31|n
אַצְדִּיק|I will declare right|Job.27.5|a
יֶחֱרַף|it reproaches|Job.27.6|a
וְיִחֵלּוּ|and they waited|Job.29.21|a
וְיִחֲלוּ|and they waited|Job.29.23|a
וַאֲיַחֲלָה|and I waited|Job.30.26|o
וִיבַהֶלְךָ|and it terrifies you|Job.22.10|o
אֶבָּהֵל|I am terrified|Job.23.15|a
הִבְהִילָנִי|he has terrified me|Job.23.16|a
מֵחֵפֶץ|any of the desire of|Job.31.16|n
אַנְחֶנָּה|I guided her|Job.31.18|a
עֵדֶר|flock|Job.24.2|n
כַּמָּטָר|like the rain|Job.29.23|n
לְמִלָּה|a word|Job.30.9|n
בְּפָעֳלָם|in their work|Job.24.5|n
הֲנִיפוֹתִי|I brandished|Job.31.21|a
וּמָשַׁךְ|and he drags off|Job.24.22|a
אֶשְׂחַק|I laughed|Job.29.24|a
לִקְשֵׁה|for hard of|Job.30.25|o
קְצוֹת|the ends of|Job.26.14|n
לִקְצוֹת|to the ends of|Job.28.24|n
שְׂעֹרָה|barley|Job.31.40|n
לִגְדוּדָיו|to his troops|Job.25.3|n
מִשֹּׁרֶשׁ|from root|Job.28.9|n
חִבֵּשׁ|he restrains|Job.28.11|a
עֶרְכָּהּ|its valuation|Job.28.13|n
וְנֶחְבָּאוּ|and they hid themselves|Job.29.8|a
נֶחְבָּאוּ|they were hidden|Job.29.10|a
שָׁרְשִׁי|my root|Job.29.19|n
בַּגְּדוּד|among the troop|Job.29.25|n
אֲכַחֵד|I will hide|Job.27.11|a
כַּלְבֵי|the dogs of|Job.30.1|n
הִשְׁפִּילוּ|people brought low|Job.22.29|a
יִנְהָגוּ|they drive away|Job.24.3|a
בְּעָבָיו|in his clouds|Job.26.8|n
וְכַחֹמֶר|and like clay|Job.27.16|n
וּכְסֻכָּה|and like a shelter|Job.27.18|n
וְטַל|and dew|Job.29.19|n
וּכְעָב|and like a cloud|Job.30.15|n
לַחֹמֶר|to the mud|Job.30.19|n
גָּזְלוּ|they seize|Job.24.2|a
מִבְּכִי|from weeping|Job.28.11|n
וְיִדְּמוּ|and they may be silent|Job.29.21|o
וָאֶדֹּם|and I was silent|Job.31.34|a
בְּחָנַנִי|he has tested me|Job.23.10|a
חֶלְקָתָם|their portion|Job.24.18|n
כֻּתָּנְתִּי|my tunic|Job.30.18|n
אֶמְנַע|I withheld|Job.31.16|a
שְׂרִידָיו|his survivors|Job.27.15|n
וְנֶעֶלְמָה|and it has been concealed|Job.28.21|a
כִּמְעִיל|like a robe|Job.29.14|n
תַּחֲלִיף|it will show newness|Job.29.20|a
חָשְׂכוּ|they have withheld|Job.30.10|a
לְתַנִּים|of jackals|Job.30.29|n
וַיִּפְתְּ|and it was gullible|Job.31.27|a
תַּחְבֹּל|you have held in pledge|Job.22.6|a
יַחְבְּלוּ|they take as pledge|Job.24.3|a
יַחְבֹּלוּ|they take pledges|Job.24.9|a
חוֹקֵר|searching for|Job.28.3|o
חֲקָרָהּ|he examined it|Job.28.27|a
אֶחְקְרֵהוּ|I investigated it|Job.29.16|a
וַאֲפַלְּטָה|and I will deliver|Job.23.7|o
בִּנְתִיבֹתָיו|in its paths|Job.24.13|n
חִתְּמוּ|they seal up|Job.24.16|a
לַעִוֵּר|to the blind|Job.29.15|o
קִדְּמֻנִי|they have confronted me|Job.30.27|a
וְאֶפְחַד|and I may be in dread|Job.23.15|o
בְּמֹרְדֵי|among rebel against|Job.24.13|o
נִשְׁמָתִי|my breath|Job.27.3|n
וְכַחוֹל|and like sand|Job.29.18|n
צְעִירִים|young|Job.30.1|o
יֹעִילוּ|they benefit|Job.30.13|a
יִתְחַפֵּשׂ|it disguises itself|Job.30.18|a
עֲטָרוֹת|a crown|Job.31.36|n
וְיִשָּׁעֵן|so he may support himself|Job.24.23|o
כִּחַשְׁתִּי|I denied|Job.31.28|a
תְּשַׁוֵּעַ|it cries for help|Job.24.12|a
רָחָב|wide|Job.30.14|o
יִתְחַמָּם|he warmed himself|Job.31.20|a
שִׁכְמִי|my shoulder|Job.31.36|n
וּמֵרָעֵב|and from hungry|Job.22.7|o
תַּעְתִּיר|you will pray|Job.22.27|a
אָמִישׁ|I have ceased|Job.23.12|a
וּרְעֵבִים|and hungry|Job.24.10|o
תֹּהוּ|emptiness|Job.26.7|n
פָּקַח|he opens|Job.27.19|a
יְדֻכָּא|it has been crushed|Job.22.9|a
שִׁמְעָהּ|its report|Job.28.22|n
תִּכֵּן|he has measured|Job.28.25|a
לְחִכָּם|to their palate|Job.29.10|n
תִּטֹּף|it dropped|Job.29.22|a
הִתְגַּלְגָּלוּ|they have rolled themselves|Job.30.14|a
עָיֵף|weary|Job.22.7|o
וּתְמֹגְגֵנִי|and you dissolve me|Job.30.22|o
יַעְטֹף|he turns|Job.23.9|a
יְקָבִים|wine presses|Job.24.11|n
יַכְזִיבֵנִי|he will prove a liar me|Job.24.25|a
יִבְצָע|he will cut off|Job.27.8|a
וַתְּאַשְּׁרֵנִי|and it called blessed me|Job.29.11|a
לְהַוָּתִי|to my destruction|Job.30.13|n
יַאַזְרֵנִי|he girds about me|Job.30.18|a
וָאֶתְמַשֵּׁל|and I have become like|Job.30.19|a
חֹרֶב|heat|Job.30.30|n
עֲרָפֶל|thick darkness|Job.22.13|n
נִצְמַתִּי|I have been destroyed|Job.23.17|a
מִגַּעֲרָתוֹ|from his rebuke|Job.26.11|n
מְחִירָהּ|its price|Job.28.15|n
פִּתִּי|my morsel of bread|Job.31.17|n
אֶעֱרוֹץ|I feared|Job.31.34|a
שִׂחִי|my complaint|Job.23.2|n
עֹמֶר|a sheaf|Job.24.10|n
לַפִּסֵּחַ|to the lame|Job.29.15|o
וּמִשְּׂאֵתוֹ|and from his majesty|Job.31.23|n
וְתִגְזַר|and you may decide|Job.22.28|o
קַל|swift|Job.24.18|o
קִנִּי|my nest|Job.29.18|n
כִּסְלִי|my confidence|Job.31.24|n
יִסְכֹּן|he will be of use|Job.22.2|a
הַסְכֶּן|be reconciled|Job.22.21|a
מְשַׁחֲרֵי|seeking|Job.24.5|o
עֲקָרָה|a barren|Job.24.21|o
וְיִשְׁרֹק|so he may hiss|Job.27.23|o
כְּיַרְחֵי|like the months of|Job.29.2|n
הִפָּחְתִּי|I have caused to breathe out|Job.31.39|a
וְצֶאֱצָאָיו|and his descendants|Job.27.14|n
בְּשֹׁהַם|in onyx|Job.28.16|n
וְסַפִּיר|and sapphire|Job.28.16|n
וּבוּז|and the contempt of|Job.31.34|n
תִּתְעַנָּג|you will take delight|Job.22.26|a
גְּבֻלוֹת|boundaries|Job.24.2|n
וַיִּצְמָאוּ|and they were thirsty|Job.24.11|a
בַּלְהוֹת|the terrors of|Job.24.17|n
חֹם|heat|Job.24.19|n
יִתְעַנָּג|he will take delight|Job.27.10|a
יִשְׂפֹּק|someone will clap|Job.27.23|a
עָדָה|it passes by|Job.28.8|a
בַּאֲשֻׁרוֹ|on his step|Job.23.11|n
מִזֶּרֶם|from the rain of|Job.24.8|n
וְיִתְמְהוּ|and they may be astonished|Job.26.11|o
דַּלּוּ|they hang down|Job.28.4|a
וְלַכֶּתֶם|and to pure gold|Job.31.24|n
הֵרַךְ|he has made faint|Job.23.16|a
חָתַר|he digs into|Job.24.16|a
הָרְפָאִים|the shades|Job.26.5|n
מַלְבּוּשׁ|clothing|Job.27.16|n
וִישָׂעֲרֵהוּ|and it will whirl him away|Job.27.21|o
עָיִט|a bird of prey|Job.28.7|n
לְמַלְקוֹשׁ|for spring rain|Job.29.23|n
אֲבֵלִים|mourners|Job.29.25|o
יַעֲנָה|an ostrich|Job.30.29|n
יִקָּפְצוּן|they are contracted|Job.24.24|a
חָרְפִּי|my prime|Job.29.4|n
גֵּו|community|Job.30.5|n
אוֹמֶר|a matter|Job.22.28|n
נָגַהּ|it will shine|Job.22.28|a
מְתָקוֹ|it sucks on him|Job.24.20|a
רוֹמּוּ|they are exalted|Job.24.24|a
וְרַעַם|and the thunder of|Job.26.14|n
וּתְמוּרָתָהּ|and its exchange|Job.28.17|n
יְסֻפָּחוּ|they are joined together|Job.30.7|a
נִקַּר|he has pierced|Job.30.17|a
תִּשְׂטְמֵנִי|you are hostile to me|Job.30.21|a
חַמָּה|sun|Job.30.28|n
בַּקָּרָה|in the coldness|Job.24.7|n
תֻּמָּתִי|my integrity|Job.27.5|n
כְּעַוָּל|like an evil-doer|Job.27.7|n
בַּחַלָּמִישׁ|on the flint|Job.28.9|n
וְצָנִיף|and a turban|Job.29.14|n
אֶמֶשׁ|the yesterday of|Job.30.3|n
בְּעִי|on a heap of ruins|Job.30.24|n
תּוֹעָפוֹת|heaps|Job.22.25|n
שׁוּרֹתָם|their rows|Job.24.11|n
בָּרִיחַ|fleeing|Job.26.13|o
תְּסֻלֶּה|it will be paid|Job.28.16|a
פִּטְדַת|the topaz of|Job.28.19|n
וִישִׁישִׁים|and old|Job.29.8|o
שִׂיחִים|bushes|Job.30.7|n
וְרֶסֶן|and halter|Job.30.11|n
לְאַכְזָר|into cruel|Job.30.21|o
בְּפִידוֹ|in his disaster|Job.30.24|n
וְעֻגָבִי|and my flute|Job.30.31|n
וּמִגֵּז|and from the fleece of|Job.31.20|n
בְּפִיד|in the disaster of|Job.31.29|n
וְחוּג|and the circle of|Job.22.14|n
גֵּוָה|up|Job.22.29|n
יִקְטָל|he kills|Job.24.14|a
וְהֻמְּכוּ|and they are brought low|Job.24.24|a
אַיָּה|a hawk|Job.28.7|n
וְתַעֲלֻמָהּ|and her secret|Job.28.11|n
מְתַלְּעוֹת|the jaws of|Job.29.17|n
חָרוּל|nettle|Job.30.7|n
רֹק|spittle|Job.30.10|n
בְּעֹצֶם|with the might of|Job.30.21|n
רֻתְּחוּ|they have been made to boil|Job.30.27|a
תָּוִי|my mark|Job.31.35|n`,
`מִלִּין|words|Job.32.11|n
אֹכֶל|food|Job.36.31|n
חָנֵף|godless|Job.34.30|o
מָטָר|rain|Job.36.27|n
וְאוּלָם|and but|Job.33.1|o
אָמְנָם|truly|Job.34.12|o
מִלִּים|words|Job.32.15|n
מִלָּי|my words|Job.33.1|n
דֵּעִי|my knowledge|Job.32.6|n
וְגֶשֶׁם|and the shower of|Job.37.6|n
עָב|dark cloud|Job.36.29|n
יְשַׁוְּעוּ|they cry for help|Job.35.9|a
מִנִּשְׁמַת|from the breath of|Job.37.10|n
אֲכַזֵּב|I will lie|Job.34.6|a
פָּדָה|he has ransomed|Job.33.28|a
יִצְעֲקוּ|they cry out|Job.35.12|a
לַמּוּסָר|for correction|Job.36.10|n
צָדַקְתָּ|you are in right|Job.33.12|a
יַרְשִׁיעַ|he acts wickedly|Job.34.12|a
סֻכָּתוֹ|his pavilion|Job.36.29|n
בְּלִיָּעַל|worthless person|Job.34.18|n
וְרַבּוּ|and they have been many|Job.35.6|a
יֶאֱתֶה|it comes|Job.37.22|a
יַרְעֵם|he thunders|Job.37.4|a
הֶעְתִּיקוּ|they have moved away|Job.32.15|a
אֲחַוֶּה|I will tell|Job.32.10|a
אֲכַנֶּה|I will use flattery|Job.32.21|a
תְּשֻׁאוֹת|the crashes of|Job.36.29|n
אָרֶב|a lair|Job.37.8|n
לַשַּׁחַת|to the pit|Job.33.22|n
וְהוּכַח|and he is chastened|Job.33.19|a
אָרְחֹתָי|my paths|Job.33.11|n
וּכְאֹרַח|and according to the way of|Job.34.11|n
וּתְחוֹלֵל|so you may wait|Job.35.14|o
פָּעַלְתִּי|I have done|Job.34.32|a
וּלְפֹעֲלִי|and to my maker|Job.36.3|o
לְפָעֳלָם|to they do|Job.37.12|o
וַיִּרְצֵהוּ|and he accepted him|Job.33.26|a
בִּרְצֹתוֹ|when he is pleased|Job.34.9|o
חֲזָקִים|hard|Job.37.18|o
מֵעָוֶל|from unrighteousness|Job.34.10|n
חִצִּי|my arrow|Job.34.6|n
חַתּוּ|they are dismayed|Job.32.15|a
יִבָּקֵעַ|it will be split open|Job.32.19|a
וּבְאִמְרֵיכֶם|and with your words|Job.32.14|n
נִכַּר|he regards|Job.34.19|a
גְּאוֹנוֹ|his majesty|Job.37.4|n
יְבֻלָּע|he will be swallowed up|Job.37.20|a
הִתְיַצָּבָה|take your stand|Job.33.5|a
מִשְׁכָּב|a bed|Job.33.15|n
הַקְשֵׁב|pay attention|Job.33.31|a
יְחַלֵּץ|he rescues|Job.36.15|a
לֵאוֹר|to be lighted up|Job.33.30|o
תְּבוּנֹתֵיכֶם|your understanding|Job.32.11|n
צַדְּקוֹ|he justified|Job.32.2|o
הוֹחַלְתִּי|I waited|Job.32.11|a
אָזִין|I gave ear|Job.32.11|a
וְהוֹחַלְתִּי|and I will wait|Job.32.16|a
צַדְּקֶךָּ|to justify you|Job.33.32|o
יַשְׁקִט|he will keep quiet|Job.34.29|a
יֶחֱרַד|it trembles|Job.37.1|a
מִטְרוֹת|the rains of|Job.37.6|n
הַחֶדֶר|the chamber|Job.37.9|n
פָּעֳלָם|their work|Job.36.9|n
בְּעָנְיוֹ|by his affliction|Job.36.15|n
תַּרְשִׁיעַ|you will condemn as guilty|Job.34.17|a
יַרְשִׁעַ|he will condemn as guilty|Job.34.29|a
גָּבְהוּ|they are high|Job.35.5|a
וַיִּגְבָּהוּ|and they have become exalted|Job.36.7|a
יַחֲבוֹשׁ|he will govern|Job.34.17|a
וְשָׁרְשֵׁי|and the roots of|Job.36.30|n
מֵחֹמֶר|from clay|Job.33.6|n
מַאֲכַל|the food of|Job.33.20|n
מֵרֶשַׁע|from wickedness|Job.34.10|n
רִשְׁעֶךָ|your wickedness|Job.35.8|n
יִבָּחֵן|he will be tested|Job.34.36|a
מֵלִיץ|a mediator|Job.33.23|o
יֶחְכָּמוּ|they are wise|Job.32.9|a
תַּחְקְרוּן|you searched for|Job.32.11|a
אֶחְבֹּל|I will act corruptly|Job.34.31|a
יְחַכְּמֵנוּ|he makes wise us|Job.35.11|a
יַחְתּוֹם|he puts a seal|Job.37.7|a
יִתְגַּבָּרוּ|they were behaving proudly|Job.36.9|a
וְנִשְׁמָתוֹ|and his breath|Job.34.14|n
יִגְוַע|it will expire|Job.34.15|a
וְיִגְוְעוּ|and they may expire|Job.36.12|o
בַּשָּׁחַת|in the pit|Job.33.28|n
אֹעִיל|I will profit|Job.35.3|a
יִגְרַע|he withdraws|Job.36.7|a
יְגָרַע|he draws up|Job.36.27|a
שָׁוָה|it was equal|Job.33.27|a
חָלִלָה|far be it|Job.34.10|o
וְצַעֲקַת|and the outcry of|Job.34.28|n
יֶעְתַּר|he prays|Job.33.26|a
וְדִין|and the judgment of|Job.36.17|n
יַשְׂגִּיב|he is exalted|Job.36.22|a
יִשְׁאַג|it roars|Job.37.4|a
לַשֶּׁלַג|to the snow|Job.37.6|n
בְּחִכִּי|on my palate|Job.33.2|n
בָּרוּר|purified|Job.33.3|o
וְיִדַּכָּאוּ|so they may be crushed|Job.34.25|o
הֲסִיתְךָ|he has allured you|Job.36.16|a
יְסִיתְךָ|it should entice you|Job.36.18|a
כְּאֹבוֹת|like wineskins|Job.32.19|n
אֵמָתִי|dread of me|Job.33.7|n
הֶעֱוֵיתִי|I have perverted|Job.33.27|a
אַבִּיר|mighty|Job.34.20|o
בִּלְעֲדֵי|apart from|Job.34.32|o
מִדָּרוֹם|from south|Job.37.17|n
תְּבַעֲתֶךָּ|it will terrify you|Job.33.7|a
בְּמַכְאוֹב|with pain|Job.33.19|n
יָשֹׁר|he watches|Job.33.27|a
יְשׁוּרֶנּוּ|he will observe him|Job.34.29|a
וְשׁוּר|and observe|Job.35.5|a
יִפְצֶה|he opens|Job.35.16|a
חִכָּה|he had waited|Job.32.4|a
יָשְׁרוֹ|his uprightness|Job.33.23|n
צְעָדָיו|his steps|Job.34.21|n
תִּשְׁאַף|you long for|Job.36.20|a
אֵתָן|constant|Job.33.19|o
בַּנְּעִימִים|in pleasant|Job.36.11|o
וְחַנְפֵי|and godless of|Job.36.13|o
בַּלַּחַץ|by oppression|Job.36.15|n
הֱצִיקַתְנִי|it has constrained me|Job.32.18|a
תַּרְקִיעַ|you will spread out|Job.37.18|a
כַּבִּירִים|mighty|Job.34.24|o
סְפָקָם|he slaps them|Job.34.26|a
יִסְפּוֹק|he claps|Job.34.37|a
יִדְּפֶנּוּ|let him drive about him|Job.32.13|a
חֶזְיוֹן|a vision of|Job.33.15|n
אָנוּשׁ|incurable|Job.34.6|o
יְגֹעֲשׁוּ|they are shaken|Job.34.20|a
וּבִמְעוֹנֹתֶיהָ|and in its dens|Job.37.8|n
בַּשָּׁלַח|by missile|Job.33.18|n
תְּשֻׁבֹת|answers|Job.34.36|n
בְּשֶׁלַח|by a missile|Job.36.12|n
וְיִתַּר|so it may leap|Job.37.1|o
וְהוֹפִיעַ|and he makes shine forth|Job.37.15|a
בַּזִּקִּים|in fetters|Job.36.8|n
בְּרֹגֶז|to the raging of|Job.37.2|n
מֵחַוֹּת|from telling|Job.32.6|o
וְאָרַח|and he travels|Job.34.8|a
כַּתַּר|wait|Job.36.2|a
וַאֲחַוֶּךָּ|so I may show you|Job.36.2|o
דֵּעוֹת|knowledge|Job.36.4|n
הֱוֵא|fall|Job.37.6|a
בְּתַחְבּוּלֹתָיו|by his guidance|Job.37.12|n
מִלֵּלוּ|they speak|Job.33.3|a
קֹרַצְתִּי|I was nipped off|Job.33.6|a
בִּתְנוּמוֹת|in slumber|Job.33.15|n
מֵרֹאִי|from sight|Job.33.21|n
זְעֵיר|a little|Job.36.2|n
יְעַקְּבֵם|he holds them back|Job.37.4|a
מְסִבּוֹת|round about|Job.37.12|n
דֵּעִים|knowledge|Job.37.16|n
יְשִׁישִׁים|aged|Job.32.6|o
וַאֲאַלֶּפְךָ|and I will teach you|Job.33.33|o
עֲשׁוּקִים|oppression|Job.35.9|n
זָחַלְתִּי|I was anxious|Job.32.6|a
וְיִרְוַח|and it may be relieved|Job.32.20|o
וְגֵוָה|and pride|Job.33.17|n
שׁוֹעַ|a rich person|Job.34.19|n
וַחֲצוֹת|and the middle of|Job.34.20|n
רֵעוֹ|his roar|Job.36.33|n
וְהֶגֶה|and rumbling|Job.37.2|n
בְּמוּצָק|constraint|Job.37.10|n`,
`יִשְׂחַק|it laughs|Job.39.7|a
יְדֻבָּקוּ|they are joined together|Job.38.38|a
בַּמָּרוֹם|on the height|Job.39.18|n
יִתְעוּ|they will wander about|Job.38.41|a
גָּאוֹן|majesty|Job.40.10|n
וַיָּרִיעוּ|and they shouted|Job.38.7|a
תִּשְׂחַק|it laughs|Job.39.18|a
תִּמְשֹׁךְ|you will draw out|Job.40.25|a
צֵידוֹ|its food-supply|Job.38.41|n
אֵימָה|terror|Job.39.20|n
חָרֶשׂ|potsherd|Job.41.22|n
אֱזָר|gird up|Job.38.3|a
חוֹתָם|a seal|Job.38.14|n
רֵים|a wild ox|Job.39.9|n
גֵּאֶה|proud|Job.40.11|o
חֲסִידָה|a stork|Job.39.13|n
רַעַם|the thunder of|Job.39.25|n
בַּטֻּחוֹת|in the inner parts|Job.38.36|n
צֶאֱלִים|thorny lotus plants|Job.40.21|n
אֵיפֹה|where|Job.38.4|o
סָלַע|rock|Job.39.1|n
אֲדָנֶיהָ|its bases|Job.38.6|n
שֶׁן|the tooth of|Job.39.28|n
דָּבֵקוּ|they cling|Job.41.15|a
יֵחָת|it is dismayed|Job.39.22|a
מֵרֵאשִׁתוֹ|more than his beginning|Job.42.12|n
בִּגְאוֹן|in the pride of|Job.38.11|n
לְפַחַד|to fear|Job.39.22|n
וְיִתְיַצְּבוּ|so they may stand forth|Job.38.14|o
מִשְּׁבָרִים|from crashing|Job.41.17|n
וְתִקְשְׁרֶנּוּ|and you will bind it|Job.40.29|o
בְּיָסְדִי|when I founded|Job.38.4|o
צַוָּארוֹ|its neck|Job.39.19|n
בְּצַוָּארוֹ|in its neck|Job.41.14|n
יָפוֹת|beautiful|Job.42.15|o
בְּרִיחַ|a bar|Job.38.10|n
בְּמִלִּין|by words|Job.38.2|n
וְנִבְלֵי|and the waterskins of|Job.38.37|n
בַּבִּינָה|in understanding|Job.39.17|n
בְּדֵי|in the sufficiency of|Job.39.25|n
יִבָּצֵר|it is withheld|Job.42.2|a
תִּכְרַעְנָה|they kneel down|Job.39.3|a
וְגָרְנְךָ|and your threshing floor|Job.39.12|n
וּתְרוּעָה|and battle-cry|Job.39.25|n
הַכְנִיעֵהוּ|humble him|Job.40.12|a
יְשַׂחֲקוּ|they play|Job.40.20|a
יַעֲשֹׁק|it is violent|Job.40.23|a
וְיִשְׂחַק|so it may laugh|Job.41.21|o
לְמִשְׁנֶה|to double|Job.42.10|n
גַּלֶּיךָ|your waves|Job.38.11|n
יַגְבִּיהַּ|it does make high|Job.39.27|a
עֶבְרוֹת|the furi of|Job.40.11|n
כַּסִּיר|like pot|Job.41.23|n
לְבֻשׁוֹ|its clothing|Job.38.9|n
וּלְהַצְמִיחַ|and to cause to sprout|Job.38.27|o
יִתְחַבָּאוּ|they become hard|Job.38.30|a
חֲבֹשׁ|bind up|Job.40.13|a
עֶרְכּוֹ|its arrangement|Job.41.4|n
לְבוּשׁוֹ|its clothing|Job.41.5|n
כְּחֹמֶר|like the clay of|Job.38.14|n
בַּסֻּכָּה|in thicket|Job.38.40|n
וְהַשְׁפִּילֵהוּ|and bring low him|Job.40.11|a
טָמְנֵם|hide them|Job.40.13|a
בַּטָּמוּן|in the hidden|Job.40.13|o
פִּנָּתָהּ|its corner|Job.38.6|n
וְיִמָּנַע|so it may be withheld|Job.38.15|o
יַחְלְמוּ|they become strong|Job.39.4|a
חָשַׂכְתִּי|I have kept back|Job.38.23|a
מַעְלִים|concealing|Job.42.3|o
וְיָשִׂישׂ|so it may rejoices|Job.39.21|o
בְּמוֹקְשִׁים|with snares|Job.40.24|n
נָשֶׁר|an eagle|Job.39.27|n
הִקְדִּימַנִי|he has confronted me|Job.41.3|a
הַסְּעָרָה|the tempest|Job.38.1|n
יְתוּר|it explores|Job.39.8|a
עֲבֹתוֹ|its rope|Job.39.10|n
וְהוֹד|and glory|Job.40.10|n
יְסֻכֻּהוּ|they cover it|Job.40.22|a
וַיָּנֻדוּ|and they showed sympathy|Job.42.11|a
לְתֵימָן|to south|Job.39.26|n
יַחְפְּרוּ|they paw|Job.39.21|a
חָפַר|it spies out|Job.39.29|a
קָלַע|a sling|Job.41.20|n
יָשֹׁחוּ|they will crouch|Job.38.40|a
יְשַׁוֵּעוּ|they will cry for help|Job.38.41|a
תְּחַמֵּם|it keeps warm|Job.39.14|a
וּמְצוּדָה|and a stronghold|Job.39.28|n
לֶחֱיוֹ|its jaw|Job.40.26|n
יִנְקָב|will anyone pierce|Job.40.24|a
תִּקּוֹב|you will pierce|Job.40.26|a
דָּגִים|fish|Job.40.31|n
תַּחְתִּית|lower|Job.41.16|o
לְשֵׂיבָה|to grey hair|Job.41.24|n
מַחְשִׁיךְ|making dark|Job.38.2|o
לְהַמְטִיר|to send rain|Job.38.26|o
בְּרַעַשׁ|with shaking|Job.39.24|n
וָגֹבַהּ|and dignity|Job.40.10|n
לְתֶבֶן|to straw|Job.41.19|n
לְרַעַשׁ|to the shaking of|Job.41.21|n
יְגִיעֶךָ|your toil|Job.39.11|n
תְּדוּשֶׁהָ|it will trample it|Job.39.15|a
יְגִיעָהּ|its labor|Job.39.16|n
רַכּוֹת|soft|Job.40.27|o
נִכְזָבָה|it is proved a lie|Job.41.1|a
לְקַשׁ|into chaff|Job.41.20|n
יֶחֱצוּהוּ|they will divide it|Job.40.30|a
לְלָבִיא|for a lion|Job.38.39|n
בַּבָּר|in the open|Job.39.4|n
יֻטָל|everyone is thrown down|Job.41.1|a
מִשֵּׂתוֹ|from its uprising|Job.41.17|n
מִרְעֵהוּ|its pasture|Job.39.8|n
קִנּוֹ|its nest|Job.39.27|n
תַּרְעֵם|you will thunder|Job.40.9|a
וְאֹנוֹ|and its power|Job.40.16|n
לַפִּידִים|torches|Job.41.11|n
טִיט|mud|Job.41.22|n
נְבָלָה|punishment for folly|Job.42.8|n
וּבְחֵקֶר|and in the depth of|Job.38.16|n
וּכְפֹר|and the frost of|Job.38.29|n
יְרָחִים|months|Job.39.2|n
לְרִיק|to emptiness|Job.39.16|n
לַהַב|the blade of|Job.39.23|n
וּבְחוֹחַ|and with a hook|Job.40.26|n
נָפוּחַ|blown upon|Job.41.12|o
וְלַהַב|and a flame|Job.41.13|n
וְיִנָּעֲרוּ|so they may be shaken|Job.38.13|o
תְּעָלָה|a channel|Job.38.25|n
וּמֹסְרוֹת|and the fetters of|Job.39.5|n
יָרִיחַ|it smells|Job.39.25|a
זְנָבוֹ|its tail|Job.40.17|n
לָעֹרֵב|for the raven|Job.38.41|n
עֲדֵה|deck yourself|Job.40.10|a
כְּעַפְעַפֵּי|like the eyelids of|Job.41.10|n
בַּמְּעוֹנוֹת|in dens|Job.38.40|n
וְכִידוֹן|and a javelin|Job.39.23|n
יַחְפּוֹז|it is alarmed|Job.40.23|a
וְשִׁרְיָה|and a javelin|Job.41.18|n
כִּידוֹן|a javelin|Job.41.21|n
כְּדוּד|like a pot|Job.41.12|n
הַקָּרַח|the ice|Job.38.29|n
וְרֹגֶז|and excitement|Job.39.24|n
גִּידֵי|the sinews of|Job.40.17|n
בְּגִיחוֹ|when it burst forth|Job.38.8|o
לַשֶּׁטֶף|for the flood|Job.38.25|n
בֵּצֶיהָ|its eggs|Job.39.14|n
הִשָּׁהּ|he has made forget it|Job.39.17|a
אַשְׁפָּה|a quiver|Job.39.23|n
יָגִיחַ|it bursts forth|Job.40.23|a
תַּשְׁקִיעַ|you will hold down|Job.40.25|a
וּבְצִלְצַל|and with a spear of|Job.40.31|n
תֹּחַלְתּוֹ|his hope|Job.41.1|n
כְּפֶלַח|like a mill-stone|Job.41.16|n
תְּפַלַּחְנָה|they cleave open|Job.39.3|a
בְּתֶלֶם|in a furrow|Job.39.10|n
גְּרָמָיו|its limbs|Job.40.18|n
עַרְבֵי|the poplars of|Job.40.22|n
אַגְמוֹן|a cord|Job.40.26|n
יִכְרוּ|they will bargain|Job.40.30|a
וְאַגְמֹן|and bulrush|Job.41.12|n
פִּלַּג|he does divide|Job.38.25|a
לַמּוּצָק|into lump|Job.38.38|n
אֶבְרָה|a pinion|Job.39.13|n
וְנֹצָה|and plumage|Job.39.13|n
נֵץ|a falcon|Job.39.26|n
וְאֶפְרֹחָיו|and its young ones|Job.39.30|n
צִלֲלוֹ|its shade|Job.40.22|n
אַכְזָר|fierce|Job.41.2|o
רִסְנוֹ|its halter|Job.41.5|n
חָת|fear|Job.41.25|n
יַעֲלֵי|the mountain goats of|Job.39.1|n
מְלֵחָה|saltiness|Job.39.6|n
אֲבוּסֶךָ|your feeding trough|Job.39.9|n
יְשַׂדֵּד|it will harrow|Job.39.10|a
נֶעֱלָסָה|it flaps joyously|Job.39.13|a
תְּזוּרֶהָ|it will crush it|Job.39.15|a
וּבִצָּה|and swamp|Job.40.21|n
בְּחַכָּה|with a fish hook|Job.40.25|n
בְּכֶפֶל|in the doubling of|Job.41.5|n
יִרְפַּד|it spreads out|Job.41.22|a
יַרְתִּיחַ|it makes boil|Job.41.23|a
מָשְׁלוֹ|its likeness|Job.41.25|n
קְשִׂיטָה|a piece of money|Job.42.11|n`,
`הַקּוֹצְרִים|the harvesters|Rut.2.5|o
וַתִּשַּׁק|and she kissed|Rut.1.9|a
חֲמוֹתָהּ|her mother-in-law|Rut.2.18|n
קְצִיר|the harvest of|Rut.1.22|n
תִּדְבָּקִין|you will stay|Rut.2.8|a
וַתְּלַקֵּט|and she gleaned|Rut.2.3|a
לְלַקֵּט|to glean|Rut.2.15|o
לִקֵּטָה|she had gleaned|Rut.2.17|a
כַּלֹּתֶיהָ|her daughters-in-law|Rut.1.7|n
כַּלָּתָהּ|her daughter-in-law|Rut.1.22|n
שְׂעֹרִים|barley|Rut.1.22|n
נַעֲלוֹ|his sandal|Rut.4.7|n
יְבִמְתֵּךְ|your sister-in-law|Rut.1.15|n
וַתֶּחְדַּל|and she ceased|Rut.1.18|a
הַקָּצִיר|the harvest|Rut.2.21|n
וַתִּדְבַּק|and she stayed|Rut.2.23|a
וּקְצִיר|and the harvest of|Rut.2.23|n
הַקֹּצְרִים|the harvesters|Rut.2.3|o
לַקּוֹצְרִים|to the harvesters|Rut.2.4|o
יִקְצֹרוּן|they are harvesting|Rut.2.9|a
לְהַכִּירֵנִי|to pay regard to me|Rut.2.10|o
מַכִּירֵךְ|paid regard to you|Rut.2.19|o
תִּפְגְּעִי|you entreat|Rut.1.16|a
יִפְגְּעוּ|they will molest|Rut.2.22|a
הָאֹכֶל|the meal|Rut.2.14|n
מִתְאַמֶּצֶת|determined|Rut.1.18|o
כְּאֵיפָה|about an ephah|Rut.2.17|n
תַּכְלִימוּהָ|you must humiliate her|Rut.2.15|a
וַאֲלַקֳטָּה|so I may glean|Rut.2.2|o
אֲלַקֳטָה|let me glean|Rut.2.7|o
לִלְקֹט|to glean|Rut.2.8|o
פָּעֳלֵךְ|your deed|Rut.2.12|n
תְּלַקֵּט|she will glean|Rut.2.15|a
וְלִקְּטָה|and she will glean|Rut.2.16|a
לִקַּטְתְּ|you did glean|Rut.2.19|a
וְכַלֹּתֶיהָ|and her daughters-in-law|Rut.1.6|n
לְכַלָּתָהּ|to her daughter-in-law|Rut.2.20|n
הַשְּׂעֹרִים|the barley|Rut.2.23|n
בְּמֵעַי|in my inward parts|Rut.1.11|n
וַיִּקֶר|and it chanced on|Rut.2.3|a
וַיִּשְׁלֹף|and he took off|Rut.4.8|a
מוֹלַדְתֵּךְ|your kindred|Rut.2.11|n
בַּשִׁבֳּלִים|among the ears of grain|Rut.2.2|n
יִשְׁאֲבוּן|they will draw|Rut.2.9|a
וְרֵיקָם|and empty|Rut.1.21|o
וְטָבַלְתְּ|and you will dip|Rut.2.14|a
שֹׁל|indeed|Rut.2.16|o
תָּשֹׁלּוּ|you will pull out|Rut.2.16|a
זוּלָתְךָ|except you|Rut.4.4|n
פִּתֵּךְ|your portion|Rut.2.14|n
בָּעֳמָרִים|among the sheaves|Rut.2.7|n
הָעֳמָרִים|the sheaves|Rut.2.15|n
תִּגְעֲרוּ|you must rebuke|Rut.2.16|a
גְּאֻלָּתִי|my right of redemption|Rut.4.6|n
הַגְּאוּלָּה|the redemption|Rut.4.7|n
חֲמוֹתֵךְ|your mother-in-law|Rut.2.11|n
לַחֲמוֹתָהּ|to her mother-in-law|Rut.2.19|n
מִקְרֶהָ|her chance|Rut.2.3|n
וְצָמִת|and you will be thirsty|Rut.2.9|a
תְּשַׂבֵּרְנָה|you will wait|Rut.1.13|a
מִשָּׂבְעָהּ|from her abundance|Rut.2.18|n
בַּחֹמֶץ|in the vinegar|Rut.2.14|n
קָלִי|roasted grain|Rut.2.14|n
הַתְּמוּרָה|the exchange|Rut.4.7|n
וַתֵּהֹם|and it was excited|Rut.1.19|a
וַתַּחְבֹּט|and she beat out|Rut.2.17|a
מַשְׂכֻּרְתֵּךְ|your wage|Rut.2.12|n`,
`תֵּבֵל|world|Lam.4.12|n
בִּלַּע|he has swallowed up|Lam.2.2|a
נָעוּ|they wandered|Lam.4.14|a
מַר|it is bitter|Lam.1.4|a
מַכְאוֹב|pain|Lam.1.12|n
בְּתוּלֹתַי|my young women|Lam.1.18|n
בָּגְדוּ|they have dealt treacherously|Lam.1.2|a
מָרִיתִי|I have been rebellious|Lam.1.18|a
וּבַחוּרַי|and my young men|Lam.1.18|n
הָרַס|he has torn down|Lam.2.2|a
בִּרְחֹבוֹת|in the open places of|Lam.2.11|n
אָרְבוּ|they lay in wait|Lam.4.19|a
מִבְצָרָיו|its fortifications|Lam.2.5|n
מֵעֹנִי|from affliction|Lam.1.3|n
שָׂחֲקוּ|they laughed|Lam.1.7|a
סַכֹּתָה|you have covered yourself|Lam.3.43|a
לְאֵבֶל|into mourning|Lam.5.15|n
לֶחִי|a cheek|Lam.3.30|n
חֶרֶשׂ|earthenware|Lam.4.2|n
חָשַׁךְ|it is dark|Lam.4.8|a
כְּתַנּוּר|like an oven|Lam.5.10|n
נֶאֱנָחִים|groaning|Lam.1.4|o
חִבְּקוּ|they have embraced|Lam.4.5|a
שָׁרְקוּ|they have hissed|Lam.2.15|a
בָּדָד|alone|Lam.1.1|n
נִגְּרָה|it has poured itself|Lam.3.49|a
הוֹגָה|he has caused grief|Lam.1.12|a
הֲדֹם|the footstool of|Lam.2.1|n
חֳמַרְמְרוּ|they are in turmoil|Lam.2.11|a
קָו|a measuring-line|Lam.2.8|n
חָלוּ|they twisted|Lam.4.6|a
רָחַק|he is far|Lam.1.16|a
כְּאַלְמָנָה|like a widow|Lam.1.1|n
כְּאַלְמָנוֹת|like widows|Lam.5.3|n
וַיֶּחֱזוּ|and they have seen|Lam.2.14|a
צָעַק|it has cried out|Lam.2.18|a
רֹנִּי|cry out|Lam.2.19|a
דָּבַק|it has cleaved|Lam.4.4|a
בַּמְּדִינוֹת|among the provinces|Lam.1.1|n
הִשִּׂיגוּהָ|they have overtaken her|Lam.1.3|a
שְׁבִי|captivity|Lam.1.5|n
מִבַּלֵּעַ|from swallowing up|Lam.2.8|o
שַׂקִּים|sackcloth|Lam.2.10|n
בִּלָּעְנוּ|we have swallowed up|Lam.2.16|a
שֶׁקִּוִּינֻהוּ|that we have waited for it|Lam.2.16|a
לְקוָֹיו|to wait for him|Lam.3.25|o
נִכְּרוּ|they are recognized|Lam.4.8|a
בְּצִלּוֹ|in his shadow|Lam.4.20|n
וְרִחַם|and he will have compassion|Lam.3.32|a
שִׁבְרֵךְ|your brokenness|Lam.2.13|n
וּמָרִינוּ|and we have rebelled|Lam.3.42|a
וְהַשָּׁבֶר|and brokenness|Lam.3.47|n
לְנָכְרִים|to foreigners|Lam.5.2|o
בַּחוּרָי|my young men|Lam.1.15|n
חָגְרוּ|they have girded on|Lam.2.10|a
אֲעִידֵךְ|I will testify for you|Lam.2.13|a
מֵחָלָב|more than milk|Lam.4.7|n
בְּאֹכֶל|for food|Lam.1.11|n
נִצְחִי|my endurance|Lam.3.18|n
צַוָּארִי|my neck|Lam.1.14|n
כַּגַּן|like garden|Lam.2.6|n
יָזוּבוּ|they flow away|Lam.4.9|a
צַוָּארֵנוּ|our neck|Lam.5.5|n
חָמָל|he has spared|Lam.2.17|a
אֹרֵב|lying in wait|Lam.3.10|o
אוֹחִיל|I will wait|Lam.3.24|a
פָּשַׁעְנוּ|we have transgressed|Lam.3.42|a
חָמָלְתָּ|you have spared|Lam.3.43|a
בְּרִיחֶיהָ|its bars|Lam.2.9|n
וַיָּנִעוּ|and they have shaken|Lam.2.15|a
וַיַּאֲבֶל|and he has caused to mourn|Lam.2.8|a
לְנִבְלֵי|to the jars of|Lam.4.2|n
מִבְצְרֵי|the fortifications of|Lam.2.2|n
אֶמְרָתוֹ|his word|Lam.2.17|n
עָנְיָהּ|her affliction|Lam.1.7|n
הַיְקָרִים|precious|Lam.4.2|o
צִפִּינוּ|we watched|Lam.4.17|a
בְּעֶבְרָתוֹ|in his wrath|Lam.2.2|n
לִתְשׁוּעַת|for the salvation of|Lam.3.26|n
קָצַפְתָּ|you are angry|Lam.5.22|a
וְיוֹנֵק|and small child|Lam.2.11|n
יוֹנֵק|a small child|Lam.4.4|n
שְׁבוּתֵךְ|your captivity|Lam.2.14|n
נָהַג|he has driven|Lam.3.2|a
בְּכִלְיוֹתָי|in my kidneys|Lam.3.13|n
הֲדָרָהּ|her splendor|Lam.1.6|n
יִדְּמוּ|they are silent|Lam.2.10|a
אֲדַמֶּה|I will liken|Lam.2.13|a
תִּדֹּם|it be still|Lam.2.18|a
וְיִדֹּם|and let him be silent|Lam.3.28|o
וַיַּצֶּת|and he has kindled|Lam.4.11|a
וְשָׂרִיד|and a survivor|Lam.2.22|n
תַּעְלֵם|you hide|Lam.3.56|a
שָׂשׂוּ|they rejoiced|Lam.1.21|a
וְנַחְקֹרָה|and let us examine|Lam.3.40|o
נִקְמָתָם|their vengeance|Lam.3.60|n
שִׂישִׂי|exult|Lam.4.21|a
נִתְלוּ|they have been hanged|Lam.5.12|a
וַיִּרְדֶּנָּה|and he mastered it|Lam.1.13|a
נְתִיבֹתַי|my paths|Lam.3.9|n
עֶזְרָתֵנוּ|our help|Lam.4.17|n
מִנִּשְׁרֵי|more than the eagles of|Lam.4.19|n
יָגַעְנוּ|we have become weary|Lam.5.5|a
וַיִּנְאַץ|and he has spurned|Lam.2.6|a
גָּוָעוּ|they perished|Lam.1.19|a
פָּלִיט|an escapee|Lam.2.22|n
סַכּוֹתָה|you have covered|Lam.3.44|a
וְדִמְעָתָהּ|and her tear|Lam.1.2|n
שִׁכְּלָה|it has bereaved|Lam.1.20|a
בַּדְּמָעוֹת|by tears|Lam.2.11|n
נַחְפְּשָׂה|let us examine|Lam.3.40|o
גָּדַע|he has cut off|Lam.2.3|a
בְּזַעַם|in the indignation of|Lam.2.6|n
בָּאֵפֶר|in ash|Lam.3.16|n
יַשְׁקִיף|he will look down|Lam.3.50|a
לֶחֱיָהּ|her cheek|Lam.1.2|n
אַשְׁוֶה|I will make equal|Lam.2.13|a
וַאֲשַׁוֵּעַ|and I may cry for help|Lam.3.8|o
עוֹלָלֶיהָ|her children|Lam.1.5|n
עוֹלַל|it has been done|Lam.1.12|a
וְעוֹלֵל|and deal severely|Lam.1.22|a
עוֹלַלְתָּ|you have dealt severely|Lam.1.22|a
זָנַח|he has rejected|Lam.2.7|a
עוֹלֵל|child|Lam.2.11|n
עוֹלָלַיִךְ|your children|Lam.2.19|n
וַתִּזְנַח|and it has excluded|Lam.3.17|a
עוֹלְלָה|it has dealt severely|Lam.3.51|a
עוֹלָלִים|children|Lam.4.4|n
מִשֶּׁלֶג|more than snow|Lam.4.7|n
וַיַּקַּף|and he has surrounded|Lam.3.5|a
תִּשְׁכְּרִי|you will become drunk|Lam.4.21|a
לְדַכֵּא|to crush|Lam.3.34|o
צָדוּנִי|they hunted me|Lam.3.52|a
חכּוֹ|its palate|Lam.4.4|n
צָדוּ|they hunted|Lam.4.18|a
אַבִּירַי|my mighty|Lam.1.15|o
מָשׂוֹשׂ|a joy|Lam.2.15|n
בַּצָּמָא|by thirst|Lam.4.4|n
חָשְׁכוּ|they have grown dim|Lam.5.17|a
כְּמַכְאֹבִי|like my pain|Lam.1.12|n
מַכְאֹבִי|my pain|Lam.1.18|n
בֵּעָטֵף|because faint|Lam.2.11|o
בְּהִתְעַטְּפָם|when they faint away|Lam.2.12|o
בִּצַּע|he has fulfilled|Lam.2.17|a
הָעֲטוּפִים|the ones enfeebled|Lam.2.19|o
כַּמַּטָּרָא|like target|Lam.3.12|n
נְזִירֶיהָ|its ones of high rank|Lam.4.7|n
כְּלִילַת|perfect of|Lam.2.15|o
בִּלָּה|he has made to waste away|Lam.3.4|a
תִּדְמֶה|it will cease|Lam.3.49|a
צָמְתוּ|they destroyed|Lam.3.53|a
תָּאֳרָם|their appearance|Lam.4.8|n
כְּבֵדִי|my liver|Lam.2.11|n
שָׂתַם|he has shut out|Lam.3.8|a
הִרְוַנִי|he has made drink me|Lam.3.15|a
צְעָדֵינוּ|our steps|Lam.4.18|n
מִנְּגִינָתָם|from their music|Lam.5.14|n
מַחֲמַדֵּיהֶם|their precious things|Lam.1.11|n
נֶאֱנָחָה|groaning|Lam.1.21|o
מַחֲמַדֵּי|the delights of|Lam.2.4|n
זָמָם|he purposed|Lam.2.17|a
קַלִּים|swift|Lam.4.19|o
רִמּוּנִי|they deceived me|Lam.1.19|a
וָרֹאשׁ|and poison|Lam.3.19|n
כְּאַיָּלִים|like deer|Lam.1.6|n
אַנְחֹתַי|my groaning|Lam.1.22|n
טָבַחְתָּ|you have slaughtered|Lam.2.21|a
בְּגָזִית|with hewn|Lam.3.9|n
לְעַוֵּת|to subvert|Lam.3.36|o
לְשַׁוְעָתִי|to my cry for help|Lam.3.56|n
מְדֻקָּרִים|pierced through|Lam.4.9|o
נְגֹאֲלוּ|they were defiled|Lam.4.14|a
סָפְקוּ|they have clapped|Lam.2.15|a
וָפַחַת|and a pit|Lam.3.47|n
אָדְמוּ|they were red|Lam.4.7|a
הַכֶּתֶם|the gold|Lam.4.1|n
בַּפָּז|with pure gold|Lam.4.2|n
דְּלָקֻנוּ|they hotly pursued us|Lam.4.19|a
סָבָלְנוּ|we have borne|Lam.5.7|a
אֲבֵלוֹת|mourning|Lam.1.4|o
נוּגוֹת|grieving|Lam.1.4|o
הוֹגָהּ|he has caused grief to her|Lam.1.5|a
וַיַּחְמֹס|and he has treated violently|Lam.2.6|a
מְגוּרַי|my terrors|Lam.2.22|n
לַעֲנָה|wormwood|Lam.3.19|n
וַיַּגֶּה|and he has grieved|Lam.3.33|a
חֵל|rampart|Lam.2.8|n
וְתָפֵל|and sham|Lam.2.14|o
נֶהְדָּרוּ|they have been honored|Lam.5.12|a
שׁוּעָלִים|foxes|Lam.5.18|n
מָנוֹחַ|a resting place|Lam.1.3|n
חֳמַרְמָרוּ|they are in turmoil|Lam.1.20|a
נָשִׁיתִי|I have forgotten|Lam.3.17|a
וְתוֹחַלְתִּי|and my hope|Lam.3.18|n
שִׁבְתָּם|their sitting|Lam.3.63|o
מְחֹלֵנוּ|our dancing|Lam.5.15|n
שָׂרָתִי|a princess|Lam.1.1|n
וַיַּחַרְקוּ|and they have gnashed|Lam.2.16|a
נַחְנוּ|we|Lam.3.42|o
מִתְּנוּבֹת|from the produce of|Lam.4.9|n
דָּוֶה|faint|Lam.5.17|o
סִלָּה|he has thrown away|Lam.1.15|a
וּתְלָאָה|and hardship|Lam.3.5|n
נָטַל|he has laid|Lam.3.28|a
וְהֶגְיוֹנָם|and their muttering|Lam.3.62|n
נִכְמָרוּ|they have grown hot|Lam.5.10|a
וּמְרוּדֶיהָ|and her homelessness|Lam.1.7|n
בַּמְּרוֹרִים|with bitter things|Lam.3.15|o
וּמְרוּדִי|and my homelessness|Lam.3.19|n
וְתָשׁוֹחַ|so it may bow down|Lam.3.20|o
וְדוּמָם|and silently|Lam.3.26|o
צָפוּ|they overflowed|Lam.3.54|a
יוּעַם|it is dimmed|Lam.4.1|a
יִשְׁנֶא|it is changed|Lam.4.1|a
נָצוּ|they fled|Lam.4.15|a
זַלְעֲפוֹת|the burning heat of|Lam.5.10|n`,
`וּרְעוּת|and the striving of|Ecc.1.14|n
כְּבָר|already|Ecc.1.10|n
עֲמָלוֹ|his toil|Ecc.1.3|n
חֵפֶץ|matter|Ecc.3.1|n
זֹה|this|Ecc.2.2|o
יִתְרוֹן|profit|Ecc.1.3|n
גָּבֹהַּ|a high|Ecc.5.7|o
עֲמָלִי|my toil|Ecc.2.10|n
בַּעֲמָלוֹ|in his toil|Ecc.2.24|n
כַּעַס|vexation|Ecc.7.3|n
עֲמַל|the toil of|Ecc.6.7|n
מְאוּמָה|anything|Ecc.5.13|n
תִּדֹּר|you will vow|Ecc.5.3|a
שֶׁעָמַלְתִּי|that I have toiled|Ecc.2.19|a
מִקְרֶה|fate|Ecc.9.2|n
סָכָל|a fool|Ecc.2.19|o
סוֹף|the end of|Ecc.7.2|n
רָצָה|he has taken pleasure in|Ecc.9.7|a
יָפֶה|beautiful|Ecc.3.11|o
תְּבַהֵל|you be hasty|Ecc.5.1|a
הֶעָבִים|the clouds|Ecc.11.3|n
שְׁבוּעָה|an oath|Ecc.9.2|n
יִקְרֶה|it will happen to|Ecc.2.14|a
זִכְרוֹן|remembrance|Ecc.1.11|n
וְלָתוּר|and to discover|Ecc.1.13|o
כְּנוֹס|to gather|Ecc.3.5|o
וּמִקְרֶה|and fate of|Ecc.3.19|n
עִנְיָן|a task|Ecc.2.26|n
הָעִנְיָן|the task|Ecc.3.10|n
סִכְלוּת|folly|Ecc.10.1|n
הֹוֶה|becoming|Ecc.2.22|o
מַתַּת|a gift of|Ecc.3.13|n
הוֹלֵלוֹת|madness|Ecc.1.17|n
וְהוֹלֵלוֹת|and madness|Ecc.2.12|n
הָעֲשֻׁקִים|the oppression|Ecc.4.1|n
מִסְכֵּן|poor|Ecc.4.13|o
הַמִּסְכֵּן|poor|Ecc.9.15|o
כִּשְׁרוֹן|the skill of|Ecc.4.4|n
וְחֶשְׁבּוֹן|and an explanation|Ecc.7.25|n
חִשְּׁבֹנוֹת|schemes|Ecc.7.29|n
שִׁלְטוֹן|mastery|Ecc.8.4|n
נָטַעְתִּי|I planted|Ecc.2.4|a
וְנָטַעְתִּי|and I planted|Ecc.2.5|a
לָטַעַת|to plant|Ecc.3.2|o
נְטוּעִים|firmly fixed|Ecc.12.11|o
לִרְחֹק|to be far|Ecc.3.5|o
יִזְרָע|he will sow|Ecc.11.4|a
זְרַע|sow|Ecc.11.6|a
וּבֶעָמָל|and on the toil|Ecc.2.11|n
הֶעָמָל|the toil|Ecc.2.20|n
שֶׁעֲמָלוֹ|who his toil|Ecc.2.21|n
בַּעֲמָלָם|for their toil|Ecc.4.9|n
וּבַעֲמָלְךָ|and in your toil|Ecc.9.9|n
בּוֹרְאֶיךָ|your creator|Ecc.12.1|o
וְכָעַס|and he is vexed|Ecc.5.16|a
לִכְעוֹס|to become angry|Ecc.7.9|o
לָאַחֲרֹנִים|of the subsequent|Ecc.1.11|o
הָאַחֲרוֹנִים|the subsequent|Ecc.4.16|o
מֵרֵאשִׁיתוֹ|more than its beginning|Ecc.7.8|n
וְתָפֵר|and it may fail|Ecc.12.5|o
תְּבַלְּעֶנּוּ|it swallows him|Ecc.10.12|a
יִקְצוֹר|he will reap|Ecc.11.4|a
לִפְרוֹץ|to break down|Ecc.3.3|o
אַשְׁרֵיךְ|how blessed you|Ecc.10.17|n
בְּזוּיָה|despised|Ecc.9.16|o
קִנְאָתָם|their envy|Ecc.9.6|n
וּגְבֹהִים|and high|Ecc.5.7|o
מִגְּבַהּ|more than a proud of|Ecc.7.8|o
מִגָּבֹהַּ|from a high|Ecc.12.5|o
וְכַצִּפֳּרִים|and like birds|Ecc.9.12|n
הַצִּפּוֹר|bird|Ecc.12.4|n
הַחֵפֶץ|the matter|Ecc.5.7|n
תִּבָּהֵל|you be hasty|Ecc.8.3|a
מְשָׁלִים|proverbs|Ecc.12.9|n
מְלֹא|the fullness of|Ecc.4.6|n
מִמְּלֹא|more than the fullness of|Ecc.4.6|n
אַהֲבָתָם|their love|Ecc.9.6|n
וּבְחַדְרֵי|and in the chambers of|Ecc.10.20|n
הָעֹשֶׁר|the wealth|Ecc.5.13|n
וְהַכּוֹכָבִים|and the stars|Ecc.12.2|n
אֲנַסְּכָה|let me put you to test|Ecc.2.1|a
לִמְשׁוֹךְ|to gratify|Ecc.2.3|o
עֹשְׁקֵיהֶם|their oppressors|Ecc.4.1|o
נִסִּיתִי|I have put to test|Ecc.7.23|a
הַגָּשֶׁם|the rain|Ecc.12.2|n
יִקְצֹף|he will be angry|Ecc.5.5|a
הַסִּירִים|thorns|Ecc.7.6|n
הַסִּיר|the pot|Ecc.7.6|n
תִּרְשַׁע|you be wicked|Ecc.7.17|a
וּמַאֲרִיךְ|and prolonging|Ecc.8.12|o
צוֹמֵחַ|sprouting of|Ecc.2.6|o
חֲטָאִים|sins|Ecc.10.4|n
וּמְאוּמָה|and anything|Ecc.5.14|n
עֻמַּת|exactly as|Ecc.5.15|n
לְכֶלֶב|to a dog|Ecc.9.4|n
נֹהֵג|guiding|Ecc.2.3|o
מִשֶׁתִּדּוֹר|more than what you will vow|Ecc.5.4|a
הַנָּחָשׁ|the snake|Ecc.10.11|n
בֶּעָבִים|on the clouds|Ecc.11.4|n
סְפוֹד|to mourn|Ecc.3.4|o
הָרָשַׁע|wickedness|Ecc.3.16|n
שְׁבוּעַת|the oath of|Ecc.8.2|n
הַסֹּפְדִים|the mourners|Ecc.12.5|o
מָנַעְתִּי|I restrained|Ecc.2.10|a
יְחֻבַּר|he is united|Ecc.9.4|a
לְבָנִים|white|Ecc.9.8|o
לְהִמָּנוֹת|to be numbered|Ecc.1.15|o
נֶעְלָם|hidden thing|Ecc.12.14|o
יִקְרֵנִי|it will happen to me|Ecc.2.15|a
חָכַמְתִּי|I have become wise|Ecc.2.15|a
וְשֶׁחָכַמְתִּי|and that I worked skillfully|Ecc.2.19|a
וְחִבֵּל|and he will destroy|Ecc.5.5|a
תִּתְחַכַּם|you make yourself wise|Ecc.7.16|a
אֶחְכָּמָה|let me be wise|Ecc.7.23|o
בַּפָּח|in snare|Ecc.9.12|n
וְחִקֵּר|and he searched out|Ecc.12.9|a
יִתְאַוֶּה|he desires|Ecc.6.2|a
יִלְוֶנּוּ|it will accompany him|Ecc.8.15|a
תְּיַגְּעֶנּוּ|it wearies him|Ecc.10.15|a
כָּעַס|frustration|Ecc.1.18|n
יְגַבֵּר|he will make strong|Ecc.10.10|a
וְיָנֵאץ|and it may blossom|Ecc.12.5|o
זִכָּרוֹן|remembrance|Ecc.1.11|n
תַּרְתִּי|I searched|Ecc.2.3|a
וְחָלְיוֹ|and his sickness|Ecc.5.16|n
וָחֳלִי|and an affliction|Ecc.6.2|n
דִּמְעַת|the tear of|Ecc.4.1|n
וּמְחַסֵּר|and depriving|Ecc.4.8|o
לֶעָשִׁיר|of the rich|Ecc.5.11|o
וַעֲשִׁירִים|and rich|Ecc.10.6|o
לִגְרֹעַ|to take away|Ecc.3.14|o
לְהִזָּהֵר|to be warned|Ecc.4.13|o
מִעֵטוּ|they have become few|Ecc.12.3|a
הִזָּהֵר|be warned|Ecc.12.12|a
וְחַם|and it will be warm|Ecc.4.11|a
יֵחָם|it will be warm|Ecc.4.11|a
וְיִשַּׁחוּ|and they may be reduced|Ecc.12.4|o
יָחוּשׁ|he will enjoy|Ecc.2.25|a
בִּמְהֵרָה|quickly|Ecc.4.12|o
לִישׁוֹן|to sleep|Ecc.5.11|o
שְׁגָגָה|inadvertence|Ecc.5.5|n
בְּרֹעַ|by the sadness of|Ecc.7.3|n
כַּדָּגִים|like fish|Ecc.9.12|n
כִּשְׁגָגָה|like an inadvertence|Ecc.10.5|n
יָרִיקוּ|they will pour out|Ecc.11.3|a
וְתָרֻץ|so it may be crushed|Ecc.12.6|o
וְנָרֹץ|and it will be crushed|Ecc.12.6|a
וְזָרַח|and it rises|Ecc.1.5|a
זוֹרֵחַ|rising|Ecc.1.5|o
לְבָרָם|to test them|Ecc.3.18|o
כַּד|jar|Ecc.12.6|n
דָּרוֹם|south|Ecc.1.6|n
בְּרֵכוֹת|the pools of|Ecc.2.6|n
תְּאַחֵר|you delay|Ecc.5.3|a
חָסֵר|lacking|Ecc.6.2|o
מַתָּנָה|a bribe|Ecc.7.7|n
וְעָמֹק|and deep|Ecc.7.24|o
לִכְלוֹא|to restrain|Ecc.8.8|o
שִׂנְאָתָם|their hatred|Ecc.9.6|n
יֵעָצֵב|he will be hurt|Ecc.10.9|a
בַּדָּרוֹם|at the south|Ecc.11.3|n
תֶּחְשַׁךְ|it will become dark|Ecc.12.2|a
וְחָשְׁכוּ|and they will grow dim|Ecc.12.3|a
מַכְאֹבִים|pains|Ecc.2.23|n
לַחֲשׁוֹת|to be silent|Ecc.3.7|o
יִשְּׁכֶנּוּ|it will bite him|Ecc.10.8|a
יִשֹּׁךְ|it will bite|Ecc.10.11|a
מִשְּׂחֹק|more than laughter|Ecc.7.3|n
גַּעֲרַת|the rebuke of|Ecc.7.5|n
הָעֹשֶׁק|oppression|Ecc.7.7|n
גֻּלַּת|the bowl of|Ecc.12.6|n
שׁוֹאֵף|panting|Ecc.1.5|o
קְבוּרָה|burial|Ecc.6.3|n
לַחֲבוֹק|to embrace|Ecc.3.5|o
מֵחַבֵּק|from embracing|Ecc.3.5|o
חֹבֵק|folding|Ecc.4.5|o
כֶּסֶל|stupidity|Ecc.7.25|n
לַקַּלִּים|to the swift|Ecc.9.11|o
חוֹרִים|nobles|Ecc.10.17|n
גַּנּוֹת|gardens|Ecc.2.5|n
חֲבֵרוֹ|his companion|Ecc.4.10|n
מְתוּקָה|sweet|Ecc.5.11|o
וּמָתוֹק|and sweet|Ecc.11.7|o
עָמַל|he toiled|Ecc.2.21|a
וְלִכְנוֹס|and to collect|Ecc.2.26|o
וְשַׁבֵּחַ|and I congratulated|Ecc.4.2|o
עִוְּתוֹ|he has bent it|Ecc.7.13|a
וְשִׁבַּחְתִּי|and I commend|Ecc.8.15|a
יַעֲמֹל|he toils|Ecc.8.17|a
וְהִתְעַוְּתוּ|and they will bend themselves|Ecc.12.3|a
הַגַּלְגַּל|the wheel|Ecc.12.6|n
כִּיתְרוֹן|like the advantage of|Ecc.2.13|n
שֶׁמִּקְרֶה|that fate|Ecc.2.14|n
כְּמִקְרֵה|like the fate of|Ecc.2.15|n
בְּשֶׁכְּבָר|in that already|Ecc.2.16|n
רְקוֹד|to dance|Ecc.3.4|o
שֶׁכְּבָר|who already|Ecc.4.2|n
תִּתְמַהּ|be astonished|Ecc.5.7|a
יֹתֵר|advantage|Ecc.6.11|n
בָּאֲרֻבּוֹת|in the windows|Ecc.12.3|n
וְיִסְתַּבֵּל|so it may drag itself along|Ecc.12.5|o
עִנְיַן|a task of|Ecc.1.13|n
וְיִשְׁלַט|so he may have power|Ecc.2.19|o
עִנְיָנוֹ|his task|Ecc.2.23|n
וְעִנְיַן|and a task of|Ecc.4.8|n
וְהַשָּׂבָע|and the plenty|Ecc.5.11|n
בְּעִנְיַן|in a business of|Ecc.5.13|n
וְהִשְׁלִיטוֹ|and he has given power him|Ecc.5.18|a
יַשְׁלִיטֶנּוּ|he gives power him|Ecc.6.2|a
שָׁלַט|he domineers|Ecc.8.9|a
יוּקָשִׁים|ensnared|Ecc.9.12|o
רוֹקֵחַ|a perfumer|Ecc.10.1|o
הַטֹּחֲנוֹת|the grinders|Ecc.12.3|n
וְשִׂכְלוּת|and folly|Ecc.1.17|n
בְּסִכְלוּת|on folly|Ecc.2.3|n
וְסִכְלוּת|and folly|Ecc.2.12|n
הַסִּכְלוּת|folly|Ecc.2.13|n
לַעֲקוֹר|to pluck up|Ecc.3.2|o
וְהַחוּט|and the thread|Ecc.4.12|n
נַחַת|rest|Ecc.6.5|n
וְהַסִּכְלוּת|and the folly|Ecc.7.25|n
בִּמְצוֹדָה|in a net|Ecc.9.12|n
מְצוֹדִים|siege works|Ecc.9.14|n
בְּנַחַת|in quietness|Ecc.9.17|n
כְּשֶׁסָּכָל|like when a fool|Ecc.10.3|o
וְהַסָּכָל|and the fool|Ecc.10.14|o
לְיַאֵשׁ|to make despair|Ecc.2.20|o
חָפְנַיִם|two hands|Ecc.4.6|n
וְגֵזֶל|and the robbery of|Ecc.5.7|n
בְּמַדָּעֲךָ|in your mind|Ecc.10.20|n
יְהוּא|it will be|Ecc.11.3|a
אָצַלְתִּי|I withheld|Ecc.2.10|a
לָחַשׁ|charming|Ecc.10.11|n
הֶחָגָב|the grasshopper|Ecc.12.5|n
לִתְפּוֹר|to sew|Ecc.3.7|o
שַׁלִּיטִים|rulers|Ecc.7.19|o
הַשַּׁלִּיט|the ruler|Ecc.10.5|o
קֵהָה|it is blunt|Ecc.10.10|a
בַּשּׁוּק|on the street|Ecc.12.4|n
הַשָּׁקֵד|the almond tree|Ecc.12.5|n
בָּשּׁוּק|in the street|Ecc.12.5|n`,
`הַמַּלְכָּה|the queen|Est.1.9|n
מְדִינָה|province|Est.1.1|n
מְדִינוֹת|the provinces of|Est.1.16|n
וּמְדִינָה|and province|Est.1.22|n
יְקָר|honor|Est.1.20|n
בִּיקָרוֹ|in his honor|Est.6.6|n
צֹרֵר|opposer of|Est.3.10|o
הַמְּדִינוֹת|the provinces|Est.1.3|n
בְּטַבַּעַת|with the signet ring of|Est.3.12|n
בַּקָּשָׁתֵךְ|your request|Est.5.3|n
יוֹתֵר|excess|Est.6.6|n
הַלְּבוּשׁ|the clothing|Est.6.9|n
וְדָתוֹ|and his law|Est.4.3|n
כִּכְתָבָהּ|according to its writing|Est.1.22|n
שְׁאֵלָתֵךְ|your petition|Est.5.6|n
וּבַבִּזָּה|and on the plunder|Est.9.10|n
פַּתְשֶׁגֶן|the copy of|Est.3.14|n
גִּנְזֵי|the treasuries of|Est.3.9|n
אֵבֶל|mourning|Est.4.3|n
וִיקָר|and honor|Est.8.16|n
מַחֲשַׁבְתּוֹ|his plan|Est.8.3|n
טַבַּעְתּוֹ|his signet ring|Est.3.10|n
בְּמִשְׁתֵּה|at the feast of|Est.5.6|n
לָבוֹז|to take as plunder|Est.3.13|o
בִּרְחוֹב|in the open place of|Est.6.9|n
טַף|little one|Est.3.13|n
בִּלְבוּשׁ|in the clothing of|Est.4.2|n
הַפְּנִימִית|inner|Est.4.11|o
קָרָהוּ|it had happened to him|Est.4.7|a
תָּלוּ|they have hanged|Est.8.7|a
כַּדָּת|according to the law|Est.1.8|n
וְהַדָּת|and the law|Est.3.15|n
הַכְּתָב|the writing|Est.3.14|n
כִּכְתָבָם|according to their writing|Est.8.9|n
שְׁאֵלָתִי|my petition|Est.5.7|n
וּמִשְׁלוֹחַ|and the sending of|Est.9.19|n
סֹפְרֵי|the scribes of|Est.3.12|n
גִּנַּת|the garden of|Est.1.5|n
שַׁרְבִיט|the scepter of|Est.4.11|n
הָרֶכֶשׁ|the steed|Est.8.10|n
וַיּוֹשֶׁט|and he extended|Est.5.2|a
הָאֲחַשְׁתְּרָנִים|royal|Est.8.10|o
וָקָצֶף|and anger|Est.1.18|n
וְאִלּוּ|and if|Est.7.4|o
וַתִּתְחַלְחַל|and she agonized|Est.4.4|a
כִּרְצוֹן|according to the pleasure of|Est.1.8|n
בִּמְדִינוֹת|in the provinces of|Est.9.16|n
שַׂקּוֹ|his sackcloth|Est.4.4|n
מַכַּת|a striking down of|Est.9.5|n
מִשְׁתֵּה|a feast of|Est.1.9|n
מִמִּשְׁתֵּה|from the feast of|Est.7.7|n
לְהַבְזוֹת|to make despicable|Est.1.17|o
וַיִּבֶז|and he despised|Est.3.6|a
וַיַּבְהִלוּ|and they made haste|Est.6.14|a
לְהִקָּהֵל|to assemble|Est.8.11|o
מְבֹהָלִים|hastened|Est.8.14|o
וּכְדַי|and as the enough of|Est.1.18|n
הַצָּרִים|which attacks|Est.8.11|o
וּמָרָה|and bitter|Est.4.1|o
כֹּרְעִים|kneeling|Est.3.2|o
יִכְרַע|he knelt|Est.3.2|a
כֹּרֵעַ|kneeling|Est.3.5|o
וְאִיֵּי|and the islands of|Est.10.1|n
בַּמַּלְכָּה|with the queen|Est.1.15|n
וְהַמַּלְכָּה|and the queen|Est.7.6|n
לְהִנָּקֵם|to avenge themselves|Est.8.13|o
וּבְכִי|and weeping|Est.4.3|n
תְּדַמִּי|you imagine|Est.4.13|a
מִטּוֹת|the couches of|Est.1.6|n
הַפַּחוֹת|the governors|Est.3.12|n
נָדְדָה|it fled|Est.6.1|a
וְיִתְלוּ|so people may hang|Est.5.14|o
לִתְלוֹת|to hang|Est.6.4|o
תְּלֻהוּ|hang him|Est.7.9|a
וַיִּתְלוּ|and they hanged|Est.7.10|a
יִתְלוּ|let them hang|Est.9.13|a
וְתָלוּ|and they will hang|Est.9.25|a
וּמְפֹרָד|and separated|Est.3.8|o
וְנֶחְתָּם|and sealed|Est.3.12|o
וְצוֹם|and fasting|Est.4.3|n
וְחִתְמוּ|and seal|Est.8.8|a
וַיַּחְתֹּם|and he sealed|Est.8.10|a
הַנִּלְוִים|who joined themselves|Est.9.27|o
הַצֹּמוֹת|the fasts|Est.9.31|n
הַזִּכְרֹנוֹת|the reminders|Est.6.1|n
וּמֵאֵבֶל|and from mourning|Est.9.22|n
וַעֲטֶרֶת|and a crown of|Est.8.15|n
וְזִכְרָם|and their remembrance|Est.9.28|n
מַס|a tax|Est.10.1|n
שׁוֹנִים|differing|Est.1.7|o
שֹׁנוֹת|differing|Est.3.8|o
אֶשְׁקוֹל|I will weigh out|Est.3.9|a
לִשְׁקוֹל|to weigh out|Est.4.7|o
וְשָׂשֹׂן|and joy|Est.8.16|n
וְשָׂשׂוֹן|and joy|Est.8.17|n
בְּדָתֵי|in the laws of|Est.1.19|n
וְדָתֵיהֶם|and their laws|Est.3.8|n
הַדָּת|the law|Est.4.8|n
דָּתוֹ|his law|Est.4.11|n
וְצוּמוּ|and fast|Est.4.16|a
אָצוּם|I will fast|Est.4.16|a
וָדִין|and judgment|Est.1.13|n
זְעָקָה|a cry|Est.4.1|n
וְזַעֲקָתָם|and their cry of distress|Est.9.31|n
עָוְתָה|she did wrong|Est.1.16|a
וּמַתָּנוֹת|and gifts|Est.9.22|n
וּמִסְפֵּד|and wailing|Est.4.3|n
בִּשְׁאֵלָתִי|for my petition|Est.7.3|n
מִיָּגוֹן|from sorrow|Est.9.22|n
לְהֻמָּם|to trouble them|Est.9.24|o
קִבֵּל|he accepted|Est.4.4|a
וְקִבֵּל|and he accepted|Est.9.23|a
גְּדוּלָּתוֹ|his greatness|Est.1.4|n
וּגְדוּלָּה|and greatness|Est.6.3|n
וַחֲפוּי|and covered of|Est.6.12|o
גְּדֻלַּת|the greatness of|Est.10.2|n
מְפֻזָּר|scattered|Est.3.8|o
הָאִגֶּרֶת|the letter|Est.9.26|n
אִגֶּרֶת|the letter of|Est.9.29|n
צָהֲלָה|it shouted for joy|Est.8.15|a
רִצְפַת|a pavement of|Est.1.6|n
וּבַקָּשָׁתִי|and my request|Est.5.7|n
בַּקָּשָׁתִי|my request|Est.5.8|n
בְּבַקָּשָׁתִי|for my request|Est.7.3|n
שִׂבְּרוּ|they had hoped|Est.9.1|a
לִשְׁלוֹט|to domineer|Est.9.1|o
יִשְׁלְטוּ|they domineered|Est.9.1|a
וַיִּתְאַפַּק|and he restrained himself|Est.5.10|a
יָסוּף|it will cease|Est.9.28|a
לִרְעוּתָהּ|to her fellow woman|Est.1.19|n
שָׂרוֹת|the noble ladies of|Est.1.18|n
שֹׂרֵר|ruler|Est.1.22|o
עֲתִדִים|ready|Est.3.14|o
עֲתִידִים|ready|Est.8.13|o
וְהֶרֶג|and slaughter|Est.9.5|n
גְּלִילֵי|the rods of|Est.1.6|n
אֲחַשְׁדַּרְפְּנֵי|the satraps of|Est.3.12|n
דְּחוּפִים|being hasty|Est.3.15|o
יֻצַּע|it was spread as a bed|Est.4.3|a
שַׁרְבִט|the scepter of|Est.8.4|n
הָאֲחַשְׁדַּרְפְּנִים|the satraps|Est.8.9|n
וּדְחוּפִים|and hurried|Est.8.14|o
אוֹרָה|light|Est.8.16|n
וְהָאֲחַשְׁדַּרְפְּנִים|and the satraps|Est.9.3|n
וְשָׁמְעוֹ|and report of him|Est.9.4|n
בִּזְמַנֵּיהֶם|at their appointed times|Est.9.31|n`,
`הַסָּרִיסִים|the officials|Dan.1.7|n
חָזוֹן|vision|Dan.1.17|n
וּמִקְצָת|and some of the end of|Dan.1.2|n
הַפַּרְתְּמִים|the nobles|Dan.1.3|n
מִשְׁתָּיו|his drink|Dan.1.5|n
מִנָּה|he has assigned|Dan.1.10|a
פַּתְבַּג|the delicaci of|Dan.1.13|n
מַדָּע|knowledge|Dan.1.4|n
הַמֶּלְצַר|the guardian|Dan.1.11|n
מִשְׁתֵּיכֶם|your drink|Dan.1.10|n
מִשְׁתֵּיהֶם|their drink|Dan.1.16|n
סָרִיסָיו|his officials|Dan.1.3|n
נַס|put to test|Dan.1.12|a
וַיְנַסֵּם|and he put them to test|Dan.1.14|a
מַאֲכַלְכֶם|your food|Dan.1.10|n
וַיְמַן|and he assigned|Dan.1.5|a
מוּם|blemish|Dan.1.4|n
וּבְרִיאֵי|and fat of|Dan.1.15|o
יִתְגָּאַל|he defiled himself|Dan.1.8|a
יִתְגָּאָל|he will defile himself|Dan.1.8|a
הַחַרְטֻמִּים|the soothsayer-kohanim|Dan.1.20|n
כְּגִילְכֶם|about your age|Dan.1.10|n
בַּג|the -caci of|Dan.1.5|n
בְּפַתְבַּג|with the delicaci of|Dan.1.8|n
פַּתְבָּגָם|their delicaci|Dan.1.16|n
וּמִקְצָתָם|and from their end|Dan.1.5|n
זֹעֲפִים|looking thin|Dan.1.10|o`,
`דְּנָה|this|Dan.2.12|o
אַרְעָא|the earth|Dan.2.35|n
נוּרָא|the fire|Dan.3.6|n
דַּהֲבָא|gold|Dan.2.38|n
שַׂגִּיא|exceedingly|Dan.2.12|o
אֲנָשָׁא|humankind|Dan.2.38|n
אִיתַי|there|Dan.2.10|n
פַּרְזְלָא|the iron|Dan.2.34|n
כְּעַן|now|Dan.3.15|o
בָּרָא|the field|Dan.2.38|n
יָקִדְתָּא|burning|Dan.3.6|o
פַּרְזֶל|iron|Dan.2.33|n
חֲדָה|one|Dan.2.9|o
אַתּוּן|the furnace of|Dan.3.6|n
קַדִּישִׁין|holy|Dan.4.5|o
יְהַב|he gave|Dan.2.48|a
שַׁלִּיט|having mastery|Dan.4.14|o
חֵיוַת|the animal of|Dan.2.38|n
לְגוֹא|to the midst of|Dan.3.6|n
עַמְמַיָּא|the peoples|Dan.3.7|n
חַכִּימֵי|wise men of|Dan.2.12|o
וְלִשָּׁנַיָּא|and the languages|Dan.3.7|n
קָל|the sound of|Dan.3.5|n
הֲקֵים|he had set up|Dan.3.2|a
צַלְמָא|the image|Dan.2.31|n
נְחָשָׁא|the bronze|Dan.2.35|n
אִילָנָא|the tree|Dan.4.8|n
דִּבְרַת|cause|Dan.2.30|n
עֲנוֹ|they replied|Dan.2.7|a
עָלַם|perpetuity|Dan.3.33|n
קַרְנָא|the horn|Dan.3.5|n
וְחֶזְוֵי|and the visions of|Dan.2.28|n
רַבְרְבָן|great|Dan.2.48|o
חֱיִי|live|Dan.2.4|a
עֲשַׂר|ten|Dan.4.26|o
שָׁלוּ|negligence|Dan.3.29|n
תִּנְדַּע|you will know|Dan.2.30|a
לִשְׁמַיָּא|to the heavens|Dan.4.8|n
פִּשְׁרָא|the interpretation|Dan.2.25|n
חֲזֵית|I saw|Dan.2.26|a
גֻּבְרִין|men|Dan.3.8|n
לְחַכִּימֵי|wise men of|Dan.2.14|o
עִדָּנִין|times|Dan.4.13|n
פָּלְחִין|paying reverence|Dan.3.12|o
רָזָה|the secret|Dan.2.18|n
יִצְטַבַּע|let it become wet|Dan.4.12|a
קַתְרוֹס|zither|Dan.3.5|n
זְנֵי|kinds of|Dan.3.5|n
זְמָרָא|music|Dan.3.5|n
יַחְלְפוּן|they will pass|Dan.4.20|a
נוּר|fire|Dan.3.27|n
רֵאשִׁי|my head|Dan.4.2|n
וּפַחֲוָתָא|and the governors|Dan.3.2|n
וּלְמַן|and to whomever|Dan.4.14|o
אֲזַל|he went|Dan.2.17|a
רְבִיעָאָה|fourth|Dan.2.40|o
לֵילְיָא|the night|Dan.2.19|n
אִלֵּין|these|Dan.2.40|o
חֲזַיְתָ|you saw|Dan.2.43|a
מִלַּת|the matter of|Dan.2.10|n
וְדַהֲבָא|and the gold|Dan.2.35|n
בְּאַרְעָא|in the ground|Dan.4.12|n
לְצַלְמָא|the image|Dan.2.34|n
לְצֶלֶם|to the image of|Dan.3.5|n
וּלְצֶלֶם|and to the image of|Dan.3.12|n
הִמּוֹן|them|Dan.2.34|o
וְיִסְגֻּד|so he may pay homage|Dan.3.6|o
קָרֵא|proclaiming|Dan.3.4|o
יִפֵּל|he will fall down|Dan.3.6|a
וּמַן|and whoever|Dan.3.6|o
יִצְבֵּא|he will be pleased|Dan.4.14|a
חֲסַף|clay|Dan.2.33|n
חַסְפָּא|the clay|Dan.2.35|n
חָכְמְתָא|wisdom|Dan.2.20|n
יְתוּב|it returned|Dan.4.31|a
יִתְּנִנַּהּ|he will give it|Dan.4.14|a
מִשְׁכְּבִי|my bed|Dan.4.2|n
רְבָה|it grew great|Dan.4.8|a
וְרוּמֵהּ|and its height|Dan.4.7|n
מַשְׁרוֹקִיתָא|the flute|Dan.3.5|n
פְּסַנְתֵּרִין|harp|Dan.3.5|n
שַׂבְּכָא|trigon|Dan.3.7|n
עִקַּר|the stump of|Dan.4.12|n
שָׁרְשׁוֹהִי|its roots|Dan.4.12|n
בְּגוֹא|in the midst of|Dan.3.25|n
בְּחֶזְוֵי|in the visions of|Dan.4.10|n
יַתִּירָא|exceedingly|Dan.3.22|o
וּמִטַּל|and from the dew of|Dan.4.22|n
עָבֵד|doing|Dan.4.32|o
כִּדְנָה|like this|Dan.2.10|o
תְּקוּם|it will arise|Dan.2.39|a
יְקִים|he will set up|Dan.2.44|a
הֲקֵימְתָּ|you have set up|Dan.3.12|a
חֲזַיְתָה|you saw|Dan.2.41|a
עַבְדֵת|I have made|Dan.3.15|a
מִלָּה|a matter|Dan.2.10|n
דְּהַב|gold|Dan.2.32|n
וְחֶלְמָא|and the dream|Dan.4.4|n
לְגֻבְרַיָּא|the men|Dan.3.27|n
צְלֵם|an image|Dan.2.31|n
בִּידַיִן|by hands|Dan.2.34|n
עִדָּנָא|time|Dan.2.8|n
בְּעִדָּנָא|the at time|Dan.3.5|n
כְּמָה|how much|Dan.3.33|o
וְקַדִּישׁ|and a holy|Dan.4.10|o
וְתִסְגְּדוּן|so you may pay homage|Dan.3.5|o
סָגְדִין|paying homage|Dan.3.7|o
וְעִשְׂבָּא|and grass|Dan.4.22|n
בְּהִתְבְּהָלָה|in haste|Dan.2.25|o
נְפַל|he fell|Dan.2.46|a
בִּמְדִינַת|in the province of|Dan.3.1|n
מְדִינָתָא|the provinces|Dan.3.2|n
תִּפְּלוּן|you will fall down|Dan.3.5|a
תַּדִּק|it will shatter|Dan.2.40|a
רָזִין|secrets|Dan.2.28|n
בַּחֲסַף|with the clay of|Dan.2.41|n
תִּשְׁמְעוּן|you will hear|Dan.3.5|a
עֲדָת|it had touched|Dan.3.27|a
וּנְחָשׁ|and bronze|Dan.4.12|n
אֲתַר|place|Dan.2.35|n
אֻמַּיָּא|nations|Dan.3.4|n
יִמְטֵא|it reached|Dan.4.8|a
לְעַבְדוֹהִי|to his servants|Dan.2.7|n
לְהוֹבָדָה|to destroy|Dan.2.12|o
חַיַּיָּא|the living|Dan.2.30|o
רַגְלוֹהִי|its feet|Dan.2.33|n
רַגְלַיָּא|the feet|Dan.2.41|n
לִבְבֵהּ|its heart|Dan.4.13|n
וּלְבַב|and the heart of|Dan.4.13|n
שָׁאֵל|asking|Dan.2.11|o
וְחַבְרוֹהִי|and his companions|Dan.2.13|n
מִשְׁכְּבָךְ|your bed|Dan.2.28|n
נָחִת|coming down|Dan.4.10|o
תַּקִּיפָה|strong|Dan.2.40|o
אָחֳרָן|another|Dan.2.44|o
שַׁעֲתָא|the moment|Dan.3.6|n
חַרְטֻמַיָּא|the magicians|Dan.4.4|n
וּתְקִף|and it grew strong|Dan.4.8|a
לְסוֹף|to the end of|Dan.4.8|n
תְּחֹתוֹהִי|under it|Dan.4.9|n
וּבְטַל|and with the dew of|Dan.4.12|n
מְעָרַב|mixed|Dan.2.41|o
וְסוּפֹּנְיָה|and pipe|Dan.3.7|n
הַצְלַח|he caused to prosper|Dan.3.30|a
דָּר|generation|Dan.3.33|n
וְדָר|and generation|Dan.3.33|n
וּבְעַנְפוֹהִי|and in its branches|Dan.4.9|n
צִפֲּרֵי|the birds of|Dan.4.9|n
עַנְפוֹהִי|its branches|Dan.4.11|n
טָרְדִין|chasing|Dan.4.22|o
מְדֹרָךְ|your dwelling place|Dan.4.22|n
נְוָלִי|a refuse-heap|Dan.2.5|n
בִּשְׂרָא|flesh|Dan.2.11|n
מַהְלְכִין|walking|Dan.3.25|o
עָפְיֵהּ|its foliage|Dan.4.9|n
וְאִנְבֵּהּ|and its fruit|Dan.4.9|n
וּבֶאֱסוּר|and with a fetter|Dan.4.12|n
חֲלָקֵהּ|its portion|Dan.4.12|n
יְטַעֲמוּן|they will feed|Dan.4.22|a
הַדְרִי|my majesty|Dan.4.27|n
אַזְדָּא|assured|Dan.2.5|o
הַדָּמִין|members|Dan.2.5|n
וּגְבוּרְתָא|and power|Dan.2.20|n
וְרֵוֵהּ|and its appearance|Dan.2.31|n
טִינָא|the clay|Dan.2.41|n
אַנְפּוֹהִי|his face|Dan.2.46|n
קְשֹׁט|truth|Dan.2.47|n
אֲדַרְגָּזְרַיָּא|the counselors|Dan.3.2|n
גְּדָבְרַיָּא|the ministers|Dan.3.2|n
דְּתָבְרַיָּא|the judges|Dan.3.2|n
תִּפְתָּיֵא|the magistrates|Dan.3.2|n
שִׁלְטֹנֵי|the authorities of|Dan.3.2|n
וַחֲזוֹתֵהּ|and sight of it|Dan.4.8|n
שַׁפִּיר|beautiful|Dan.4.9|o
וּמָזוֹן|and food|Dan.4.9|n
גֹּדּוּ|cut down|Dan.4.11|a
בְּדִתְאָא|in the grass|Dan.4.12|n
וּמַלְכוּתָה|and the kingdom|Dan.2.44|n
מַלְכְוָתָא|the kingdoms|Dan.2.44|n
לְבַיְתֵהּ|to his house|Dan.2.17|n
בִּשְׁמַיָּא|in the heavens|Dan.2.28|n
חָזַיִן|seeing|Dan.3.27|o
וּמִלְּתָא|and the matter|Dan.2.11|n
וַאֲנָה|and I|Dan.2.30|o
הַנְעֵל|he brought in|Dan.2.25|a
שָׁלְטָנֵהּ|his dominion|Dan.4.31|n
נְחָשׁ|bronze|Dan.2.32|n
שָׁמְעִין|hearing|Dan.3.7|o
לִבְבָךְ|your heart|Dan.2.30|n
וִיקָרָא|and the honor|Dan.2.37|n
גָּזְרִין|astrologers|Dan.2.27|o
תִּתְחַבַּל|it will be destroyed|Dan.2.44|a
וְגָזְרַיָּא|and the astrologers|Dan.4.4|o
חַרְטֻמִּין|magicians|Dan.2.27|n
יַצִּיבָא|certain|Dan.3.24|o
שְׁלָמְכוֹן|your peace|Dan.3.31|n
וּשְׂעַר|and the hair of|Dan.3.27|n
שְׁפַר|it seemed good|Dan.3.32|a
תְּהוֹדְעוּנַּנִי|you will make known to me|Dan.2.5|a
תְּהוֹדְעֻנַּנִי|you will make known to me|Dan.2.9|a
וְאִנְדַּע|so I may know|Dan.2.9|o
הוֹדַעְתַּנִי|you have made known to me|Dan.2.23|a
הוֹדַעְתֶּנָא|you made known to us|Dan.2.23|a
יְהוֹדַע|he will make known|Dan.2.25|a
וְהוֹדַע|and he has made known|Dan.2.28|a
הוֹדְעָךְ|he has made known to you|Dan.2.29|a
יְהוֹדְעוּן|they will make known|Dan.2.30|a
יְהוֹדְעֻנַּנִי|they will make known to me|Dan.4.3|a
יִדְעֵת|I know|Dan.4.6|a
יִנְדְּעוּן|they will know|Dan.4.14|a
וּבָתֵּיכוֹן|and your houses|Dan.2.5|n
וּמְהָקֵים|and setting up|Dan.2.21|o
קָאֵם|standing|Dan.2.31|o
אֲקִימֵהּ|he set it up|Dan.3.1|a
וְקָיְמִין|and standing|Dan.3.3|o
הֲקֵימֶת|I have set up|Dan.3.14|a
וְקָם|and he arose|Dan.3.24|a
חֲזֵיתוֹן|you have seen|Dan.2.8|a
פִּשְׁרֵהּ|its interpretation|Dan.2.9|n
חֲזֵה|proper|Dan.3.19|o
פִּשְׁרֵא|its interpretation|Dan.4.15|n
וּפִשְׁרֵא|and its interpretation|Dan.4.16|n
עָנַיִן|replying|Dan.3.24|o
חָלַם|he dreamed|Dan.2.1|a
חָלָמְתִּי|I have dreamed|Dan.2.3|a
תִּתְעַבְדוּן|you will be made|Dan.2.5|a
וּטְעֵם|and discretion|Dan.2.14|n
יָהֵב|giving|Dan.2.21|o
יְהַבְתְּ|you have given|Dan.2.23|a
וִיהַבוּ|and they gave|Dan.3.28|a
יִתְיְהִב|let it be given|Dan.4.13|a
עֲבַדְתְּ|you have done|Dan.4.32|a
יִתְּשָׂמוּן|they will be made|Dan.2.5|a
שָׂמְתָּ|you made|Dan.3.10|a
אֲנָשׁ|a person|Dan.2.10|n
וּמִלָּה|and a word|Dan.2.9|n
וּמִלַּת|and the word of|Dan.3.28|n
וּשְׁנָתוֹ|and his sleep|Dan.2.1|n
עִמֵּהּ|with him|Dan.2.22|o
חֶלְמָךְ|your dream|Dan.2.28|n
חֶלְמִי|my dream|Dan.4.6|n
בֱּנַיְתַהּ|I built it|Dan.4.27|a
יִשְׁתַּנֵּא|it will be changed|Dan.2.9|a
מְהַשְׁנֵא|changing|Dan.2.21|o
אֲרַעא|earthward|Dan.2.39|n
אֶשְׁתַּנִּי|it was changed|Dan.3.19|a
וּלְגֻבְרִין|and to men|Dan.3.20|n
וְגֻבְרַיָּא|and the men|Dan.3.23|n
שְׁנוֹ|they were changed|Dan.3.27|a
שַׁנִּיו|they violated|Dan.3.28|a
יְשַׁנּוֹן|let it be changed|Dan.4.13|a
כְּפַרְזְלָא|like iron|Dan.2.40|n
וּכְפַרְזְלָא|and like iron|Dan.2.40|n
לְעָלְמַיָּא|for ever|Dan.2.44|n
לְבַר|a son of|Dan.3.25|n
הַשְׁכַּחַת|I have found|Dan.2.25|a
הִשְׁתֲּכַח|it was found|Dan.2.35|a
אִיתוֹהִי|there it|Dan.2.11|n
יְדָי|my hands|Dan.3.15|n
יְדָךְ|your hand|Dan.3.17|n
אִיתַנָא|we are|Dan.3.18|n
וּצְלֵם|and the image of|Dan.3.19|n
וּבְיוֹמֵיהוֹן|and in their days|Dan.2.44|n
לְמֵתֵא|to come|Dan.3.2|o
הֵיתָיוּ|they were brought|Dan.3.13|a
וֶאֱתוֹ|and come|Dan.3.26|a
יוֹמַיָּה|the days|Dan.4.31|n
רַבְּתָא|great|Dan.4.27|o
נְחַוֵּא|we will declare|Dan.2.4|a
תְּהַחֲוֹן|you will declare|Dan.2.6|a
הַחֲוֹנִי|declare to me|Dan.2.6|a
נְהַחֲוֵה|we will declare|Dan.2.7|a
דָּתְכוֹן|your decree|Dan.2.9|n
תְּהַחֲוֻנַּנִי|you will declare to me|Dan.2.9|a
יְחַוִּנַּהּ|he will declare it|Dan.2.11|a
וְחַכִּימַיָּא|and the wise men|Dan.2.13|o
לְחַכִּימִין|to wise men|Dan.2.21|o
הַעֵלְנִי|bring in me|Dan.2.24|a
חַכִּימִין|wise men|Dan.2.27|o
רֵאשָׁךְ|your head|Dan.2.28|n
כַּחֲדָה|as one|Dan.2.35|o
רֵאשָׁה|the head|Dan.2.38|n
רֵאשְׁהוֹן|their head|Dan.3.27|n
לְהַנְעָלָה|to bring in|Dan.4.3|o
וְשָׁלְטָנָךְ|and your dominion|Dan.4.19|n
עִדָּנַיָּא|the times|Dan.2.21|n
גּוֹא|the midst of|Dan.3.26|n
בְּהֵיכְלִי|in my palace|Dan.4.1|n
וּבְעוֹ|and they sought|Dan.2.13|a
וּבְעָה|and he asked|Dan.2.16|a
לְמִבְעֵא|to ask|Dan.2.18|o
בְּחֶזְוָא|in the vision|Dan.2.19|n
בְּעֵינָא|we asked|Dan.2.23|a
סְגִד|he paid homage|Dan.2.46|a
בְּעָא|he asked|Dan.2.49|a
תִּסְגְּדוּן|you will pay homage|Dan.3.15|a
תִּתְרְמוֹן|you will be thrown|Dan.3.15|a
וּרְמִיו|and they were thrown|Dan.3.21|a
רְמֵינָא|we did throw|Dan.3.24|a
יִסְגְּדוּן|they will pay homage|Dan.3.28|a
כְּשֻׁם|like the name of|Dan.4.5|n
חֶזְוֵי|the visions of|Dan.4.6|n
בַּעֲשַׂב|in the grass of|Dan.4.12|n
יְבַעוֹן|they sought|Dan.4.33|a
לַחַרְטֻמִּים|the soothsayer-kohanim|Dan.2.2|n
נֶפְקַת|it went out|Dan.2.13|a
נְפַק|he went out|Dan.2.14|a
וְזִמְנַיָּא|and the appointed times|Dan.2.21|n
רוּחָא|the wind|Dan.2.35|n
יְכֵלְתָּ|you have been able|Dan.2.47|a
נָפְלִין|falling down|Dan.3.7|o
יָכִל|being able|Dan.3.17|o
תְּלָתֵּהוֹן|three of them|Dan.3.23|o
נְפַלוּ|they fell|Dan.3.23|a
פֻּקוּ|come out|Dan.3.26|a
נָפְקִין|coming out|Dan.3.26|o
יִכֻּל|he is able|Dan.3.29|a
יְבַהֲלֻנֵּהּ|they alarmed him|Dan.4.16|a
יְבַהֲלָךְ|it alarm you|Dan.4.16|a
וְשַׁלִּיט|and powerful|Dan.2.10|o
שַׁלִּיטָא|the captain|Dan.2.15|o
וְהַדֵּקֶת|and it shattered|Dan.2.34|a
דָּקוּ|they were shattered|Dan.2.35|a
מְהַדֵּק|shattering|Dan.2.40|o
וְהַדֶּקֶת|and it shattered|Dan.2.45|a
לְאַתּוּנָא|the furnace|Dan.3.19|n
לְאַתּוּן|to the furnace of|Dan.3.20|n
וְאַתּוּנָא|and the furnace|Dan.3.22|n
שַׁלִּטִן|having mastery|Dan.4.23|o
וּכְמִצְבְּיֵהּ|and as he pleases|Dan.4.32|o
גֲּלִי|it was revealed|Dan.2.19|a
מְהַעְדֵּה|removing|Dan.2.21|o
גָּלֵא|revealing|Dan.2.22|o
אֲבָהָתִי|my fathers|Dan.2.23|n
רָזַיָּא|secrets|Dan.2.29|n
רָזָא|the secret|Dan.2.30|n
גֱּלִי|it has been revealed|Dan.2.30|a
וְחַסְפָּא|and the clay|Dan.2.34|n
לְמִגְלֵא|to reveal|Dan.2.47|o
קְרִבוּ|they approached|Dan.3.8|a
יְשֵׁיזְבִנְכוֹן|he will deliver you|Dan.3.15|a
לְשֵׁיזָבוּתַנָא|to deliver us|Dan.3.17|o
יְשֵׁיזִב|he will deliver|Dan.3.17|a
קְרֵב|he approached|Dan.3.26|a
וְשֵׁיזִב|and he has delivered|Dan.3.28|a
רָז|secret|Dan.4.6|n
הֲתִיב|he sent back|Dan.2.14|a
יַתִּיר|extraordinary|Dan.2.31|o
וּבָתְרָךְ|and after you|Dan.2.39|n
לַהֲתָבוּתָךְ|to send back to you|Dan.3.16|o
אֻמָּה|nation|Dan.3.29|n
רַבְרְבִין|great|Dan.3.33|o
וּמְטָת|and it has reached|Dan.4.19|a
מְטָת|it has reached|Dan.4.21|a
מְטָא|it came|Dan.4.25|a
וְרַבְרְבָנַי|and my nobles|Dan.4.33|n
לְעַבְדָךְ|to your servant|Dan.2.4|n
מִתְקַטְּלִין|about to be killed|Dan.2.13|o
לְקַטָּלָה|to kill|Dan.2.14|o
יִנְתֵּן|he will give|Dan.2.16|a
יְהֹבְדוּן|they will destroy|Dan.2.18|a
תְּהוֹבֵד|you destroy|Dan.2.24|a
וְהַשְׁלְטָךְ|and he has made ruler you|Dan.2.38|a
תִּשְׁלַט|it will rule|Dan.2.39|a
וְהַשְׁלְטֵהּ|and he made ruler him|Dan.2.48|a
בְּחָיִל|with power|Dan.3.4|n
וַאֲכַלוּ|and they ate|Dan.3.8|a
בְּחַיְלֵהּ|in his army|Dan.3.20|n
קַטִּל|it killed|Dan.3.22|a
וְלִשָּׁן|and language|Dan.3.29|n
יְדוּרָן|they nested|Dan.4.9|a
תְּדוּר|it dwelt|Dan.4.18|a
וְלִיקָר|and for the honor of|Dan.4.27|n
יֵאכֻל|he ate|Dan.4.30|a
וּלְחַי|and living of|Dan.4.31|o
בְּחֵיל|with the army of|Dan.4.32|n
וְלִיקַר|and to the honor of|Dan.4.33|n
וְלַמְכַשְּׁפִים|and the sorcerers|Dan.2.2|o
שְׁאֵל|he has asked|Dan.2.10|a
וְאָשַׁף|and conjurer|Dan.2.10|n
חַבְרוֹהִי|his companions|Dan.2.17|n
שְׁרֵא|dwelling|Dan.2.22|o
וְרַעְיוֹנֵי|and the thoughts of|Dan.2.30|n
וְזִיוֵהּ|and its splendor|Dan.2.31|n
הִתְגְּזֶרֶת|it was cut out|Dan.2.34|a
אִתְגְּזֶרֶת|it was cut out|Dan.2.45|a
רַבִּי|he made great|Dan.2.48|a
עֲבִידְתָּא|the administration|Dan.2.49|n
שְׁרַיִן|loosed|Dan.3.25|o
וִידַחֲלִנַּנִי|and it made afraid me|Dan.4.2|o
אִילָן|a tree|Dan.4.7|n
וְרַעְיֹנֹהִי|and his thoughts|Dan.4.16|n
רְבַית|you have grown great|Dan.4.19|a
רְבָת|it has grown great|Dan.4.19|a
וְחַבְּלוּהִי|and destroy it|Dan.4.20|a
בְּפֻם|in the mouth of|Dan.4.28|n
וְזִוִי|and my splendor|Dan.4.33|n
וַתִּתְפָּעֶם|and it was troubled|Dan.2.1|a
וַתִּפָּעֶם|and it was troubled|Dan.2.3|a
יַצִּיב|certain|Dan.2.8|o
חַרְטֹּם|magician|Dan.2.10|n
בָּרִךְ|he blessed|Dan.2.19|a
מְבָרַךְ|blessed|Dan.2.20|o
וּמְשַׁבַּח|and praising|Dan.2.23|o
מַנִּי|he had appointed|Dan.2.24|a
תִּשְׁתְּבִק|it will be left|Dan.2.44|a
וְיַצִּיב|and certain|Dan.2.45|o
סִגְנִין|prefects|Dan.2.48|n
וּמַנִּי|and he appointed|Dan.2.49|a
מַנִּיתָ|you have appointed|Dan.3.12|a
בְּגֶשְׁמְהוֹן|over their body|Dan.3.27|n
בְּרִיךְ|blessed|Dan.3.28|o
גֶּשְׁמְהוֹן|their body|Dan.3.28|n
תַּחְתּוֹהִי|under it|Dan.4.11|n
כְּשָׁעָה|about a moment|Dan.4.16|n
וּתְקֵפְתְּ|and you have grown strong|Dan.4.19|a
וּרְבוּתָךְ|and your greatness|Dan.4.19|n
מְצַבְּעִין|making wet|Dan.4.22|o
לְמִשְׁבַּק|to leave|Dan.4.23|o
עַיְנַי|my eye|Dan.4.31|n
בָּרְכֵת|I blessed|Dan.4.31|a
שַׁבְּחֵת|I praised|Dan.4.31|a
וּרְבוּ|and greatness|Dan.4.33|n
מְשַׁבַּח|praising|Dan.4.34|o
מְדָרְהוֹן|their dwelling place|Dan.2.11|n
וּמַנְדְּעָא|and understanding|Dan.2.21|n
וּמְחָת|and it struck|Dan.2.34|a
מְחָת|it struck|Dan.2.35|a
מִתְעָרְבִין|mixing|Dan.2.43|o
מִתְעָרַב|mixing|Dan.2.43|o
סַבְּכָא|trigon|Dan.3.5|n
סוּמְפֹּנְיָה|pipe|Dan.3.5|n
פְּסַנְטֵרִין|harp|Dan.3.7|n
מַשְׁרֹקִיתָא|the flute|Dan.3.10|n
וְסוּמְפֹּנְיָה|and pipe|Dan.3.15|n
לְכַפָּתָה|to bind|Dan.3.20|o
כְּפִתוּ|they were bound|Dan.3.21|a
לְהַדָּבְרוֹהִי|to his counselors|Dan.3.24|n
וְהַדָּבְרֵי|and the counselors of|Dan.3.27|n
וְצִפְּרַיָּא|and the birds|Dan.4.11|n
כְּצִפְּרִין|like birds|Dan.4.30|n
וּמַנְדְּעִי|and my understanding|Dan.4.31|n
יְמַחֵא|he will strike|Dan.4.32|a
מַנְדְּעִי|my understanding|Dan.4.33|n
הַדָּבְרַי|my counselors|Dan.4.33|n
וּמְרוֹמֵם|and lifting up|Dan.4.34|o
מַתְּנָן|gifts|Dan.2.6|n
תְּקַבְּלוּן|you will receive|Dan.2.6|a
וּנְהוֹרָא|and the light|Dan.2.22|n
וּנְשָׂא|and it carried away|Dan.2.35|a
וְאֶצְבְּעָתָא|and the toes|Dan.2.41|n
וְאֶצְבְּעָת|and the toes of|Dan.2.42|n
קְצָת|the part of|Dan.2.42|n
וּמַתְּנָן|and gifts|Dan.2.48|n
לְמִכְנַשׁ|to gather|Dan.3.2|o
מִתְכַּנְּשִׁין|gathered|Dan.3.3|o
לְמֵזֵא|to heat|Dan.3.19|o
לְמֵזְיֵהּ|to heat it|Dan.3.19|o
אֵזֵה|heated|Dan.3.22|o
וַחֲבָל|and hurt|Dan.3.25|n
וּמִתְכַּנְּשִׁין|and gathered|Dan.3.27|o
לְהַצָּלָה|to rescue|Dan.3.29|o
אָתַיָּא|the signs|Dan.3.32|n
וְתִמְהַיָּא|and the wonders|Dan.3.32|n
אָתוֹהִי|his signs|Dan.3.33|n
וְתִמְהוֹהִי|and his wonders|Dan.3.33|n
אִנְבֵּהּ|its fruit|Dan.4.11|n
עִירִין|watchers|Dan.4.14|n
וְעָפְיֵהּ|and its foliage|Dan.4.18|n
יִשְׁפַּר|let it be acceptable|Dan.4.24|a
לִקְצָת|to the end of|Dan.4.26|n
מְהַלֵּךְ|walking about|Dan.4.26|o
שַׂעְרֵהּ|his hair|Dan.4.30|n
וְלִקְצָת|and to the end of|Dan.4.31|n
וְהַדְּרֵת|and I glorified|Dan.4.31|a
וּמְהַדַּר|and glorifying|Dan.4.34|o`,
`עָנֵה|replying|Dan.5.7|o
טְעֵם|a decree|Dan.6.27|n
חָזֵה|seeing|Dan.5.5|o
חֶלְמָא|the dream|Dan.7.1|n
מַלְכוּתָא|the kingdom|Dan.5.18|n
וּפִשְׁרֵהּ|and its interpretation|Dan.5.7|n
מִלְּתָא|the word|Dan.6.13|n
אַנְתְּ|you|Dan.5.13|o
לָהֵן|except|Dan.6.6|o
אַרְיָוָתָא|the lions|Dan.6.8|n
אֱנָשׁ|person|Dan.5.7|n
כְּתָבָא|the writing|Dan.5.8|n
לְעָלְמִין|for ever|Dan.5.10|n
חֵיוְתָא|the animal|Dan.5.21|n
הִשְׁתְּכַחַת|it was found|Dan.5.11|a
וַאֲרוּ|and lo|Dan.7.2|o
מַלְכוּ|a kingdom|Dan.7.23|n
לְהַחֲוָיָה|to declare|Dan.5.15|o
חַד|one|Dan.6.3|o
דָּת|law|Dan.6.16|n
אֻמַיָּא|the nations|Dan.5.19|n
אָחֳרִי|another|Dan.7.5|o
דָּא|this|Dan.5.6|o
וַאֲלוּ|and lo|Dan.7.8|o
וְאַנְתְּ|and you|Dan.5.22|o
יְהוּד|Yehudah|Dan.5.13|p
לְהַשְׁנָיָה|to change|Dan.6.9|o
צָבֵא|pleased|Dan.5.19|o
גֻּבָּא|the den|Dan.6.18|n
אֲבוּךְ|your father|Dan.5.11|n
וַאֲחַשְׁדַּרְפְּנַיָּא|and the satraps|Dan.6.4|n
יַתִּירָה|extraordinary|Dan.5.12|o
וְרַבְרְבָנוֹהִי|and his nobles|Dan.5.2|n
אֱסָר|a prohibition|Dan.6.8|n
חַמְרָא|wine|Dan.5.1|n
מַלְכוּתִי|my kingdom|Dan.6.27|n
לְהוֹדָעֻתַנִי|to make known to me|Dan.5.15|o
וּפִשְׁרָא|and the interpretation|Dan.5.17|n
שָׁלְטָן|a dominion of|Dan.7.14|n
כְּדָת|according to the law of|Dan.6.9|n
יִתְרְמֵא|he will be thrown|Dan.6.8|a
כְּתוֹרִין|like oxen|Dan.5.21|n
סִגְנַיָּא|the prefects|Dan.6.8|n
קְרָב|war|Dan.7.21|n
גָּלוּתָא|the exile|Dan.5.13|n
בְּמַלְכוּתָא|in the kingdom|Dan.5.7|n
יְהִיב|it was given|Dan.7.4|a
חֵיוָה|a beast|Dan.7.5|n
חֵיוָתָא|the beasts|Dan.7.7|n
בִּידֵהּ|in his hand|Dan.5.23|n
יוֹמַיָּא|days|Dan.7.13|n
יוֹמִין|days|Dan.6.8|n
רֵאשֵׁהּ|his head|Dan.7.1|n
לְגֻבָּא|to the den|Dan.6.17|n
וְאַבְנָא|and stone|Dan.5.4|n
רְשִׁים|it was inscribed|Dan.5.24|a
סָרְכַיָּא|the overseers|Dan.6.4|n
סוֹפָא|the end|Dan.6.27|n
אַרְגְּוָנָא|purple|Dan.5.7|n
וְהַמְנִיכָא|and the necklace|Dan.5.7|n
וְשָׂכְלְתָנוּ|and insight|Dan.5.11|n
מְנֵא|mene|Dan.5.25|n
הַרְגִּשׁוּ|they came as a crowd|Dan.6.7|a
וּמַלְכוּ|and a kingdom|Dan.7.14|n
מַלְכוּתֵהּ|his kingdom|Dan.5.20|n
מַלְכוּתָךְ|your kingdom|Dan.5.26|n
וּמַלְכוּתֵהּ|and his kingdom|Dan.6.27|n
פְּשַׁר|the interpretation of|Dan.5.15|n
עֲבַד|he made|Dan.5.1|a
וְשָׁלְטָנֵהּ|and his dominion|Dan.6.27|n
יְבַהֲלֻנַּנִי|they alarmed me|Dan.7.15|a
יִפְלְחוּן|they will pay reverence|Dan.7.14|a
אֲחַשְׁדַּרְפְּנַיָּא|the satraps|Dan.6.3|n
דָּיְרִין|dwelling|Dan.6.26|o
דִּכֵּן|this|Dan.7.20|o
וּכְעַן|and now|Dan.5.15|o
תְּלָתָא|three|Dan.6.3|o
יְדַע|he knew|Dan.5.21|a
יְהָקֵים|he will appoint|Dan.5.21|a
יְקוּם|he arose|Dan.6.20|a
וִיהִיבַת|and it has been given|Dan.5.28|a
יְהִיבַת|it was given|Dan.7.12|a
וֶאֱנָשׁ|and person|Dan.6.8|n
מִלַּיָּא|the words|Dan.7.11|n
תִּשְׁנֵא|it will change|Dan.6.18|a
כְּבַר|about a son of|Dan.6.1|n
לְהַשְׁכָּחָה|to find|Dan.6.5|o
הַיְתִיו|they brought|Dan.5.3|a
בְּיוֹמָא|in the day|Dan.6.11|n
וְהַיְתִיו|and they brought|Dan.6.17|a
רֵאשׁ|the head of|Dan.7.1|n
קַרְנַיָּא|the horns|Dan.7.8|n
וְקַרְנָא|and the horn|Dan.7.20|n
קַדִּישֵׁי|holy of|Dan.7.18|o
עִדָּן|a time|Dan.7.25|n
כְּתָבָה|the writing|Dan.5.7|n
יִבְעֵה|he will ask|Dan.6.8|a
בָּעֵא|asking|Dan.6.12|o
וּשְׁאָרָא|and the rest|Dan.7.7|n
לְמִקְרֵא|to read aloud|Dan.5.8|o
וְזִמְנִין|and times|Dan.6.11|n
וּתְלָת|and three|Dan.7.5|o
פָּלַח|paying reverence|Dan.6.17|o
תֶּעְדֵּא|it will pass away|Dan.6.9|a
כְּחָכְמַת|like the wisdom of|Dan.5.11|n
כְּתַב|he wrote|Dan.6.26|a
בָּאתַר|after|Dan.7.6|n
רַבְרְבָתָא|great|Dan.7.11|o
מְטָה|he reached|Dan.7.13|a
אֱסָרָא|the prohibition|Dan.6.9|n
רְשַׁמְתָּ|you did sign|Dan.6.13|a
חַיָּא|living|Dan.6.21|o
וְדָחֲלִין|and fearing|Dan.5.19|o
פֻּם|the mouth of|Dan.6.18|n
רְבִיעָיְתָא|fourth|Dan.7.19|o
אָעָא|wood|Dan.5.4|n
וּרְבוּתָא|and the greatness|Dan.5.18|n
מְמַלִּל|speaking|Dan.7.8|o
יְתִב|he sat|Dan.7.9|a
וְדִינָא|and judgment|Dan.7.22|n
שֵׁגְלָתֵהּ|his wives|Dan.5.2|n
צַוְּארֵהּ|his neck|Dan.5.7|n
תְּקֵל|teqel|Dan.5.25|n
עִלָּה|an occasion|Dan.6.5|n
שִׁנַּהּ|its tooth|Dan.7.5|n
עַתִּיק|ancient of|Dan.7.13|o
מַלְכְּתָא|the queen|Dan.5.10|n
זָיְעִין|trembling|Dan.5.19|o
תְּלָתִין|thirty|Dan.6.8|o
בִּתְדִירָא|in continuance|Dan.6.17|n
רָפְסָה|trampling|Dan.7.7|o
מַלְכוּתָה|the kingdom|Dan.7.24|n
וּפִשְׁרָה|and the interpretation|Dan.5.12|n
חֲזָה|he saw|Dan.7.1|a
חֵלֶם|a dream|Dan.7.1|n
לְהַיְתָיָה|to bring|Dan.5.2|o
עָלִּין|going in|Dan.5.8|o
עִשְׂבָּא|grass|Dan.5.21|n
לַאֲחַשְׁדַּרְפְּנַיָּא|the satraps|Dan.6.2|n
אַרְבְּעָה|four|Dan.7.17|o
אָשְׁפִין|conjurers|Dan.5.11|n
רַעְיוֹנָךְ|your thought|Dan.5.10|n
אָשְׁפַיָּא|the conjurers|Dan.5.15|n
וְאָחֳרָן|and another|Dan.7.24|o
שַׁעֲתָה|the moment|Dan.5.5|n
גִּשְׁמֵהּ|his body|Dan.5.21|n
טְרִיד|he was chased|Dan.5.21|a
מַלְאֲכֵהּ|his angel|Dan.6.23|n
מִצַּד|from the side of|Dan.6.5|n
וּדְנָה|and this|Dan.5.25|o
בְּמַלְכוּתָךְ|in your kingdom|Dan.5.11|n
וּמַלְכוּתָא|and the kingdom|Dan.7.22|n
מַלְכְוָת|kingdoms|Dan.7.27|n
לְהוֹדָעָה|to make known|Dan.5.8|o
אֲהוֹדְעִנֵּהּ|I will make known to him|Dan.5.17|a
יְדַעְתָּ|you knew|Dan.5.22|a
יָדְעִין|knowing|Dan.5.23|o
יְהוֹדְעִנַּנִי|he made known to me|Dan.7.16|a
הֲקִימֵהּ|he appointed him|Dan.5.11|a
וַהֲקִים|and he appointed|Dan.6.2|a
לַהֲקָמוּתֵהּ|to appoint him|Dan.6.4|o
לְקַיָּמָה|to establish|Dan.6.8|o
תְּקִים|you will establish|Dan.6.9|a
הֳקִימַת|it was made to stand|Dan.7.4|a
הֳקִמַת|it was raised|Dan.7.5|a
קָאֲמַיָּא|the standing|Dan.7.16|o
יְקֻמוּן|they will arise|Dan.7.24|a
פִּשְׁרִין|interpretations|Dan.5.16|n
וּפְשַׁר|and the interpretation of|Dan.7.16|n
עֲנָת|she replied|Dan.5.10|a
בִּטְעֵם|in the taste of|Dan.5.2|n
יָהֲבִין|giving|Dan.6.3|o
וְעָבֵד|and doing|Dan.6.28|o
עָבְדָה|making|Dan.7.21|o
יְהִב|it was given|Dan.7.22|a
וְיִתְיַהֲבוּן|so they may be given|Dan.7.25|o
וְשֻׂמַת|and it was set|Dan.6.18|a
כֶּאֱנָשׁ|like a human|Dan.7.4|n
מִלֵּי|the words of|Dan.5.10|n
וּמִלִּין|and words|Dan.7.25|n
חֶלְמִין|dreams|Dan.5.12|n
שְׁנוֹהִי|they changed him|Dan.5.6|a
שָׁנַיִן|changing|Dan.5.9|o
יִשְׁתַּנּוֹ|they be changed|Dan.5.10|a
וּבְאַרְעָא|and on the earth|Dan.6.28|n
יִשְׁנֵא|he will be different|Dan.7.24|a
יִשְׁתַּנּוֹן|they were changed|Dan.7.28|a
חֵיוָן|beasts|Dan.7.3|n
לְחֵיוְתָא|to the beast|Dan.7.6|n
עָלְמַיָּא|perpetuities|Dan.7.18|n
בְּרֵהּ|his son|Dan.5.22|n
בְּנֵיהוֹן|their sons|Dan.6.25|n
וְהִשְׁתְּכַחַתְּ|and you have been found|Dan.5.27|a
נְהַשְׁכַּח|we will find|Dan.6.6|a
הַשְׁכַּחְנָה|we have found|Dan.6.6|a
הִשְׁתְּכַח|it was found|Dan.6.24|a
יְדָה|the hand|Dan.5.5|n
יְדָא|the hand|Dan.5.24|n
וּבְיוֹמֵי|and in the days of|Dan.5.11|n
הַיְתִי|he brought|Dan.5.13|a
וְהֵיתָיִת|and it was brought|Dan.6.18|a
אָתֵה|coming|Dan.7.13|o
אֲתָה|he came|Dan.7.22|a
נְהַר|a river|Dan.7.10|n
לְהֶעָלָה|to bring in|Dan.5.7|o
יְחַוִּנַּנִי|he will declare to me|Dan.5.7|a
עַלַּת|she went in|Dan.5.10|a
הֻעַל|he was brought|Dan.5.13|a
הֻעַלּוּ|they have been brought|Dan.5.15|a
חַכִּימַיָּא|the wise men|Dan.5.15|o
שְׁלִיַחַ|it was sent out|Dan.5.24|a
רֵאשִׁין|heads|Dan.7.6|n
וְשָׁלְטָן|and dominion|Dan.7.6|n
וְקַרְנַיִן|and horns|Dan.7.7|n
בְּקַרְנָא|on the horn|Dan.7.8|n
שָׁלְטָנְהוֹן|their dominion|Dan.7.12|n
בְּרֵאשַׁהּ|on its head|Dan.7.20|n
וְקַרְנַיָּא|and the horns|Dan.7.24|n
וְדָת|and law|Dan.7.25|n
וְשָׁלְטָנָא|and the dominion|Dan.7.27|n
שָׁלְטָנַיָּא|the empires|Dan.7.27|n
לְהֵיכְלֵהּ|to his palace|Dan.6.19|n
וְעִדָּן|and a time|Dan.7.12|n
לְקַדִּישֵׁי|for holy of|Dan.7.22|o
וּלְקַדִּישֵׁי|and holy of|Dan.7.25|o
וְעִדָּנִין|and times|Dan.7.25|n
וּכְתָבָא|and the writing|Dan.5.24|n
בָּעַיִן|seeking|Dan.6.5|o
וּרְמוֹ|and they threw|Dan.6.17|a
רְמוֹ|they threw|Dan.6.25|a
בְּחֶזְוִי|in my vision|Dan.7.2|n
רְמִיו|they were placed|Dan.7.9|a
אֶבְעֵא|I was asking|Dan.7.16|a
וְחֶזְוַהּ|and its appearance|Dan.7.20|n
הַנְפִּקוּ|they had brought out|Dan.5.3|a
נְפַקָה|they went forth|Dan.5.5|a
יְבַהֲלוּנֵּהּ|they alarmed him|Dan.5.6|a
יִקְרֵה|he will read aloud|Dan.5.7|a
מִתְבָּהַל|alarmed|Dan.5.9|o
יְבַהֲלוּךְ|they alarm you|Dan.5.10|a
יִתְקְרֵי|let him be summoned|Dan.5.12|a
יִקְרוֹן|they will read aloud|Dan.5.15|a
תִּיכּוּל|you are able|Dan.5.16|a
תִּכוּל|you will be able|Dan.5.16|a
אֶקְרֵא|I will read aloud|Dan.5.17|a
וְרוּחֵהּ|and his spirit|Dan.5.20|n
וּבְהִתְבְּהָלָה|and in haste|Dan.6.20|o
רוּחֵי|the winds of|Dan.7.2|n
וְנָפֵק|and coming out|Dan.7.10|o
זְמַן|a time|Dan.7.12|n
וּנְפַלָה|and they fell|Dan.7.20|a
תְּלָת|three|Dan.7.20|o
וְזִמְנָא|and the appointed time|Dan.7.22|n
וּתְלָתָה|and three|Dan.7.24|o
זִמְנִין|appointed times|Dan.7.25|n
יִצְבֵּה|he will be pleased|Dan.5.21|a
לְגֹב|to the den of|Dan.6.8|n
לְגוֹב|to the den of|Dan.6.13|n
אַרְיָותָא|the lions|Dan.6.13|n
וּלְגֹב|and to the den of|Dan.6.25|n
הַדִּקוּ|they shattered|Dan.6.25|a
וּמַדֱּקָה|and shattering|Dan.7.7|o
צְבִית|I desired|Dan.7.19|a
מַדֲּקָה|shattering|Dan.7.19|o
וְתַדְּקִנַּהּ|and it will shatter it|Dan.7.23|o
אֲבוּהִי|his father|Dan.5.2|n
אַבִי|my father|Dan.5.13|n
וְשִׁמְעֵת|and I have heard|Dan.5.14|a
שִׁמְעֵת|I have heard|Dan.5.16|a
הֶעְדִּיוּ|they removed|Dan.5.20|a
קְרִיבוּ|they approached|Dan.6.13|a
לְשֵׁיזָבוּתֵהּ|to deliver him|Dan.6.15|o
וּכְמִקְרְבֵהּ|and just as he approached|Dan.6.21|o
לְשֵׁיזָבוּתָךְ|to deliver you|Dan.6.21|o
מְשֵׁיזִב|delivering|Dan.6.28|o
שֵׁיזִיב|he has delivered|Dan.6.28|a
הֶעְדִּיו|they removed|Dan.7.12|a
הַקְרְבוּהִי|they brought him near|Dan.7.13|a
יֶעְדֵּה|it will pass away|Dan.7.14|a
קִרְבֵת|I approached|Dan.7.16|a
יְהַעְדּוֹן|they will remove|Dan.7.26|a
וְיִשְׁתַּמְּעוּן|so they may obey|Dan.7.27|o
לְרַבְרְבָנוֹהִי|for his nobles|Dan.5.1|n
וְכָתְבָן|and writing|Dan.5.5|o
כָּתְבָה|writing|Dan.5.5|o
וְרַבְרְבָנָךְ|and your nobles|Dan.5.23|n
רַבְרְבָנוֹהִי|his nobles|Dan.6.18|n
מְטוֹ|they reached|Dan.6.25|a
וְאַרְבְּעָה|and four|Dan.7.6|o
לְמָאנֵי|the vessels of|Dan.5.2|n
קָטֵל|killing|Dan.5.19|o
וִיקָרָה|and the honor|Dan.5.20|n
וְלִבְבֵהּ|and his heart|Dan.5.21|n
וּלְמָאנַיָּא|and the vessels|Dan.5.23|n
קְטִיל|he was killed|Dan.5.30|a
וְתִרְשֻׁם|so you may sign|Dan.6.9|o
רְשַׁם|he signed|Dan.6.10|a
וֶאֱסָרָא|and the prohibition|Dan.6.10|n
בְּקָל|with a voice|Dan.6.21|n
עֲבֵד|the servant of|Dan.6.21|n
לְהַנְסָקָה|to take up|Dan.6.24|o
וְהֻסַּק|and he was taken up|Dan.6.24|a
אֲכַלוּ|they had eaten|Dan.6.25|a
שְׁלִטוּ|they assaulted|Dan.6.25|a
סָלְקָן|coming up|Dan.7.3|o
רַגְלַיִן|two feet|Dan.7.4|n
אֲכֻלִי|devour|Dan.7.5|a
בְּרַגְלַהּ|with its foot|Dan.7.7|n
סִלְקָת|it came up|Dan.7.8|a
קְטִילַת|it was killed|Dan.7.11|a
וְהוּבַד|and it was destroyed|Dan.7.11|a
בְּחַיִּין|in life|Dan.7.12|n
בְּרַגְלַיהּ|with its feet|Dan.7.19|n
סִלְקַת|it came up|Dan.7.20|a
וְתֵאכֻל|so it may devour|Dan.7.23|o
וּלְהוֹבָדָה|and to destroy|Dan.7.26|o
זִיוֹהִי|his brightness|Dan.5.6|n
וְרַעיֹנֹהִי|and his thoughts|Dan.5.6|n
מִשְׁתָּרַיִן|loosened|Dan.5.6|o
לְדָא|to this|Dan.5.6|o
לְאָשְׁפַיָּא|the conjurers|Dan.5.7|n
וְזִיוֹהִי|and his brightness|Dan.5.9|n
וְזִיוָיךְ|and your brightness|Dan.5.10|n
וּמְשָׁרֵא|and loosening of|Dan.5.12|o
לְמִשְׁרֵא|to loosen|Dan.5.16|o
מַחֵא|letting live|Dan.5.19|o
הָנְחַת|he was deposed|Dan.5.20|a
חַבְּלוּנִי|they harmed me|Dan.6.23|a
מִשְׁכְּבֵהּ|his bed|Dan.7.1|n
בְּפֻמַּהּ|in its mouth|Dan.7.5|n
וּפֻם|and a mouth|Dan.7.8|n
וְאָחֳרִי|and another|Dan.7.20|o
וְפֻם|and a mouth|Dan.7.20|n
עַשְׂרָה|ten|Dan.7.24|o
רַעְיוֹנַי|my thoughts|Dan.7.28|n
וְזִיוַי|and my brightness|Dan.7.28|n
שָׁתֵה|drinking|Dan.5.1|o
וְיִשְׁתּוֹן|so they may drink|Dan.5.2|o
וְאִשְׁתִּיו|and they drank|Dan.5.3|a
אִשְׁתִּיו|they drank|Dan.5.4|a
וְשַׁבַּחוּ|and they praised|Dan.5.4|a
לְאָחֳרָן|to another|Dan.5.17|o
רְבוּתָא|the greatness|Dan.5.19|n
תִּקְפַת|it grew strong|Dan.5.20|a
שָׁתַיִן|drinking|Dan.5.23|o
שַׁבַּחְתָּ|you have praised|Dan.5.23|a
מְנָה|he has numbered|Dan.5.26|a
בְּלֵילְיָא|on the night|Dan.5.30|n
סָרְכִין|overseers|Dan.6.3|n
אִלֵּן|these|Dan.6.7|o
סָרְכֵי|the overseers of|Dan.6.8|n
וּלְתַקָּפָה|and to make stringent|Dan.6.8|o
מַלִּל|he spoke|Dan.6.22|a
וְתַקִּיפָא|and strong|Dan.7.7|o
עַיְנִין|eyes|Dan.7.8|n
כְּעַיְנֵי|like the eyes of|Dan.7.8|n
דִּינָא|the court|Dan.7.10|n
וְסִפְרִין|and books|Dan.7.10|n
מְמַלֱּלָה|speaking|Dan.7.11|o
גִּשְׁמַהּ|its body|Dan.7.11|n
וְיַצִּיבָא|and the truth|Dan.7.16|o
וְעַיְנִין|and eyes|Dan.7.20|n
יְמַלִּל|he will speak|Dan.7.25|a
יִתִּב|it will sit|Dan.7.26|a
תְּחוֹת|under|Dan.7.27|n
אֲלַף|a thousand|Dan.5.1|o
אַלְפָּא|the thousand|Dan.5.1|o
וּמַנְדַּע|and understanding|Dan.5.12|n
מָרִים|lifting up|Dan.5.19|o
רִם|it rose up|Dan.5.20|a
מְדוֹרֵהּ|his dwelling place|Dan.5.21|n
הַשְׁפֵּלְתְּ|you have brought low|Dan.5.22|a
הִתְרוֹמַמְתָּ|you have lifted yourself up|Dan.5.23|a
וְתַרְתֵּין|and two|Dan.6.1|o
נָזִק|suffering injury|Dan.6.3|o
הַדָּבְרַיָּא|the counselors|Dan.6.8|n
אַלְפִין|thousands|Dan.7.10|o
אִנִּין|they|Dan.7.17|o
יְהַשְׁפִּל|he will bring low|Dan.7.24|a
אֶצְבְּעָן|fingers|Dan.5.5|n
וְקִטְרֵי|and the joints of|Dan.5.6|n
יִלְבַּשׁ|he will be clothed|Dan.5.7|a
נַהִירוּ|illumination|Dan.5.11|n
קִטְרִין|knots|Dan.5.12|n
וְנַהִירוּ|and illumination|Dan.5.14|n
וְקִטְרִין|and knots|Dan.5.16|n
תִּלְבַּשׁ|you will be clothed|Dan.5.16|a
צַוְּארָךְ|your neck|Dan.5.16|n
מַתְּנָתָךְ|your gifts|Dan.5.17|n
וְהַדְרָה|and the majesty|Dan.5.18|n
כָּרְסֵא|the throne of|Dan.5.20|n
יְטַעֲמוּנֵּהּ|they fed him|Dan.5.21|a
שֵׁגְלָתָךְ|your wives|Dan.5.23|n
הַדַּרְתָּ|you have glorified|Dan.5.23|a
וּפַרְסִין|and pharsin|Dan.5.25|n
וְהַשְׁלְמַהּ|and he has finished it|Dan.5.26|a
תְּקִילְתָּה|you have been weighed|Dan.5.27|a
פְּרֵס|peres|Dan.5.28|n
פְּרִיסַת|it has been broken in two|Dan.5.28|a
וְהַלְבִּישׁוּ|and they clothed|Dan.5.29|a
קַבֵּל|he received|Dan.6.1|a
עִלָּא|occasion|Dan.6.6|n
אִתְיָעַטוּ|they took counsel together|Dan.6.8|a
לְהַצָּלוּתֵהּ|to rescue him|Dan.6.15|o
חֲבָל|hurt|Dan.6.24|n
הֵימִן|he had trusted|Dan.6.24|a
וּמַצִּל|and rescuing|Dan.6.28|o
אָתִין|signs|Dan.6.28|n
וְתִמְהִין|and wonders|Dan.6.28|n
קַדְמָיְתָא|the first|Dan.7.4|o
וְגַפִּין|and wings|Dan.7.4|n
גַּפַּיהּ|its wings|Dan.7.4|n
גַּפִּין|wings|Dan.7.6|n
וְשִׁנַּיִן|and teeth|Dan.7.7|n
קַדְמָיָתָא|former|Dan.7.8|o
כָּרְסָוָן|thrones|Dan.7.9|n
וְעַתִּיק|and ancient of|Dan.7.9|o
כָּרְסְיֵהּ|his throne|Dan.7.9|n
וִיקַבְּלוּן|so they may receive|Dan.7.18|o
אַחֲרֵיהוֹן|after them|Dan.7.24|n
קַדְמָיֵא|the former|Dan.7.24|o`,
`חֲמֻדוֹת|preciousness|Dan.10.11|n
שָׁבֻעִים|sevens|Dan.9.24|n
כַּנּוֹ|his place|Dan.11.7|n
כִּרְצוֹנוֹ|according to his pleasure|Dan.11.3|n
בֶּחָזוֹן|in the vision|Dan.8.2|n
הַמַּרְאָה|the vision|Dan.10.7|n
בִּתְחִלַּת|at the beginning of|Dan.9.23|n
עָצַרְתִּי|I retained|Dan.10.8|a
וּבְאֶפֶס|and by not|Dan.8.25|n
מָשִׁיחַ|an anointed|Dan.9.25|n
בְּעָשְׁרוֹ|by his wealth|Dan.11.2|n
מָעֻזִּים|strongholds|Dan.11.38|n
שָׁרָשֶׁיהָ|her roots|Dan.11.7|n
הַצְּבִי|beauty|Dan.11.16|n
וְשָׁטַף|and it will overflow|Dan.11.10|a
וּבִרְכוּשׁ|and with equipment|Dan.11.13|n
מֹצָא|the going forth of|Dan.9.25|n
נוֹגֵשׂ|an oppressor|Dan.11.20|o
בַּתְּחִלָּה|at the beginning|Dan.8.1|n
תִּתַּךְ|it will be poured forth|Dan.9.27|a
וְעָצַם|and it will be mighty|Dan.8.24|a
חִידוֹת|of intrigue|Dan.8.23|n
יַעֲשִׁיר|he will gain wealth|Dan.11.2|a
שִׂכְלוֹ|his insight|Dan.8.25|n
סְתֹם|keep secret|Dan.8.26|a
יִתְגָּרוּ|they will wage war|Dan.11.10|a
בְּשַׁלְוָה|in quietness|Dan.11.21|n
וְהַצָּפִיר|and the he-goat|Dan.8.5|n
חָזוּת|conspicuousness|Dan.8.5|n
בַּחֲלַקְלַקּוֹת|by intrigues|Dan.11.21|n
צִיִּים|ships of|Dan.11.30|n
הָאֻבָל|the canal|Dan.8.3|n
מִמְשָׁל|dominion|Dan.11.3|n
הַשָּׂעִיר|hairy|Dan.8.21|o
וְיִטַּע|so he may pitch|Dan.11.45|o
וּבְפָרָשִׁים|and with horsemen|Dan.11.40|n
כִּרְצֹנוֹ|according to its pleasure|Dan.8.4|n
מַחְשְׁבֹתָיו|his plans|Dan.11.24|n
הִדַּחְתָּם|you have banished them|Dan.9.7|a
וּלְהַחֲרִים|and to totally destroy|Dan.11.44|o
בָּאַחֲרֹנָה|at the last|Dan.8.3|o
וְכָאַחֲרֹנָה|and as the latter|Dan.11.29|o
וְרֵאשִׁית|and the first of|Dan.11.41|n
וְשַׂק|and sackcloth|Dan.9.3|n
בִּשְׁבִי|by captivity|Dan.11.33|n
תַּעְצֹר|she will retain|Dan.11.6|a
סְלָחָה|forgive|Dan.9.19|a
הַקֲשִׁיבָה|be attentive|Dan.9.19|a
הָרַחֲמִים|compassion|Dan.9.9|n
חֲגֻרִים|girded|Dan.10.5|o
לְחָרְבוֹת|to the ruins of|Dan.9.2|n
גְּבֹהוֹת|high|Dan.8.3|o
גְּבֹהָה|high|Dan.8.3|o
וְהַגְּבֹהָה|and the high|Dan.8.3|o
וְנִצְדַּק|and it will be put right|Dan.8.14|a
וַתְּנִיעֵנִי|and it shook me|Dan.10.10|a
מִתְאַבֵּל|mourning|Dan.10.2|o
יְבַהֲלֻהוּ|they will dismay him|Dan.11.44|a
מִבְצָרוֹת|fortifications|Dan.11.15|n
מִבְצָרִים|strongholds|Dan.11.24|n
לְמִבְצְרֵי|to the fortresses of|Dan.11.39|n
כַּכּוֹכָבִים|like the stars|Dan.12.3|n
וּלְמָעוֹז|and to a protection|Dan.11.1|n
בְּמָעוֹז|in the stronghold of|Dan.11.7|n
מָעֻזּוֹ|his stronghold|Dan.11.10|n
לְאִיִּים|to coastlands|Dan.11.18|n
לְמָעוּזֵּי|to the strongholds of|Dan.11.19|n
הַמָּעוֹז|the stronghold|Dan.11.31|n
הָאָלָה|the curse|Dan.9.11|n
הִרְשַׁעְנוּ|we have acted wickedly|Dan.9.5|a
רָשָׁעְנוּ|we have acted wickedly|Dan.9.15|a
וְהִרְשִׁיעוּ|and they will act wickedly|Dan.12.10|a
הַצֶּבִי|the beauty|Dan.8.9|n
בַּחֲטָאֵינוּ|by our sins|Dan.9.16|n
בְּהֵחָבֵא|in hiding themselves|Dan.10.7|o
לִצְרוֹף|to refine|Dan.11.35|o
צְבִי|the beauty of|Dan.11.45|n
וְיִצָּרְפוּ|so they may be refined|Dan.12.10|o
יִשָּׁטְפוּ|they will be swept away|Dan.11.22|a
וְעָצוּם|and mighty|Dan.11.25|o
יִשְׁטוֹף|it will overflow|Dan.11.26|a
וּבָאֳנִיּוֹת|and with ships|Dan.11.40|n
וְהַשְּׁבֻעָה|and the oath|Dan.9.11|n
יִתְחַבָּרוּ|they will make an alliance|Dan.11.6|a
הִתְחַבְּרוּת|made an alliance|Dan.11.23|o
בְּמַעֲלָם|in their unfaithfulness|Dan.9.7|n
בִּרְכוּשׁ|with property|Dan.11.28|n
לִפְלֵיטָה|an escaped remnant|Dan.11.42|n
יִקְרָה|it will happen|Dan.10.14|a
וּשְׁמֻעוֹת|and reports|Dan.11.44|n
וְלַחְתֹּם|and to seal up|Dan.9.24|o
וְנִלְווּ|and they will join themselves|Dan.11.34|a
וַחֲתֹם|and seal up|Dan.12.4|a
וַחֲתֻמִים|and sealed up|Dan.12.9|o
וּמָרָדְנוּ|and we have rebelled|Dan.9.5|a
מָרַדְנוּ|we have rebelled|Dan.9.9|a
וְהִגְבִּיר|and he will make strong|Dan.9.27|a
וּבַחֲמֻדוֹת|and with precious things|Dan.11.38|n
עַז|strong|Dan.8.23|o
וְהוֹדִי|and my vigor|Dan.10.8|n
וּנְשָׁמָה|and breath|Dan.10.17|n
מִצְּעִירָה|from a small|Dan.8.9|n
בַּדִּים|linen|Dan.10.5|n
הַזָּעַם|the indignation|Dan.8.19|n
זַעַם|indignation|Dan.11.36|n
יַזְהִרוּ|they will shine|Dan.12.3|a
נַפֵּץ|to smash|Dan.12.7|o
וַתִּתַּךְ|and it has poured forth|Dan.9.11|a
חֲמוּדוֹת|precious|Dan.9.23|n
תִּנָּתֵשׁ|it will be plucked up|Dan.11.4|a
חֶמְדָּתָם|their desire|Dan.11.8|n
וְכָלָה|and complete destruction|Dan.11.16|n
וּכְעָצְמוֹ|and just as became mighty it|Dan.8.8|o
וְשָׁבֻעִים|and sevens|Dan.9.25|n
הַשָּׁבֻעִים|the sevens|Dan.9.26|n
שָׁבוּעַ|seven|Dan.9.27|n
הַשָּׁבוּעַ|the seven|Dan.9.27|n
וַיִּרְמְסֵהוּ|and it trampled it|Dan.8.7|a
וַתִּרְמְסֵם|and it trampled them|Dan.8.10|a
וְחָרוּץ|and a moat|Dan.9.25|n
וּבְלֶהָבָה|and by flame|Dan.11.33|n
וְתַחֲנוּנִים|and supplications|Dan.9.3|n
תַּחֲנוּנָיו|his supplications|Dan.9.17|n
תַּחֲנוּנֵינוּ|our supplications|Dan.9.18|n
תַּחֲנוּנֶיךָ|your supplications|Dan.9.23|n
וּלְבָרֵר|and to purge|Dan.11.35|o
יִתְבָּרֲרוּ|they will purge themselves|Dan.12.10|a
וְעָוִינוּ|and we have committed iniquity|Dan.9.5|a
וַיִּתְמַרְמַר|and it was enraged|Dan.8.7|a
נִבְעַתִּי|I was terrified|Dan.8.17|a
וְיִתְמַרְמַר|so he may be enraged|Dan.11.11|o
וְתֵחָץ|and it will be divided|Dan.11.4|a
הַמַּעֲרָב|the west|Dan.8.5|n
וְיִתְגָּרֶה|so it may wage war|Dan.11.10|o
יִתְגָּרֶה|he will get ready|Dan.11.25|a
וּגְוִיָּתוֹ|and his body|Dan.10.6|n
כְּלַפִּידֵי|like the torches of|Dan.10.6|n
יְשֹׁטְטוּ|they will rove about|Dan.12.4|a
הַפְּלָאוֹת|the wonders|Dan.12.6|n
וַיִּשְׁקֹד|and he kept watch|Dan.9.14|a
בַּמַּרְאָה|on the vision|Dan.10.16|n
צִירַי|my pangs|Dan.10.16|n
מִבְחָרָיו|his choicest ones|Dan.11.15|n
וְזָעַם|and he will direct indignation|Dan.11.30|a
מְנַגֵּחַ|thrusting|Dan.8.4|o
נֶחֱרֶצֶת|determined|Dan.9.26|o
יָעוֹז|he will prevail|Dan.11.12|a
סוֹלֲלָה|a mound|Dan.11.15|n
יַחֲנִיף|he will pollute|Dan.11.32|a
נֶחֱרָצָה|decreed|Dan.11.36|o
יִתְנַגַּח|he will wage war|Dan.11.40|a
רִבֹּאוֹת|tens of thousands|Dan.11.12|o
וּבְבִזָּה|and by plunder|Dan.11.33|n
מֻעָף|wearied|Dan.9.21|o
וְסוֹךְ|and indeed|Dan.10.3|o
סָכְתִּי|I anointed myself|Dan.10.3|a
חֲרָדָה|terror|Dan.10.7|n
עָמְדֶךָ|your standing place|Dan.10.11|n
וְנֶאֱלָמְתִּי|and I was dumb|Dan.10.15|a
מִיְּשֵׁנֵי|of sleepers of|Dan.12.2|o
וּבְשַׁלְוָה|and in prosperity|Dan.8.25|n
בָּגוֹ|his -cacies|Dan.11.26|n
וְלַלְבֵּן|and to purify|Dan.11.35|o
וְיִשְׂתָּעֵר|so he may storm|Dan.11.40|o
וְיִתְלַבְּנוּ|and they may purify themselves|Dan.12.10|o
מִרְמָס|trampling|Dan.8.13|n
לְהַלָּז|to this|Dan.8.16|o
נִרְדַּמְתִּי|I was dazed|Dan.8.18|a
כְּתַרְשִׁישׁ|like topaz|Dan.10.6|n
וּבְמִשְׁמַנֵּי|and in the fertile places of|Dan.11.24|n
צְפִיר|the he-goat of|Dan.8.5|n
וּצְפִיר|and the he-goat of|Dan.8.8|n
הַשָּׁמֵם|desolate|Dan.9.17|o
בַּשֶּׁטֶף|by flood|Dan.9.26|n
נְסִכֵיהֶם|their molten images|Dan.11.8|n
פָּרִיצֵי|the violent ones of|Dan.11.14|n
הַשֶּׁטֶף|the flood|Dan.11.22|n
וּמַרְגְּלֹתָיו|and his feet|Dan.10.6|n
וּבְצוֹק|and in the distress of|Dan.9.25|n
מִנֵּצֶר|one of the shoot of|Dan.11.7|n
אוּבַל|the canal of|Dan.8.2|n
וְהַסְּלִחוֹת|and forgiveness|Dan.9.9|n
מַרְעִיד|trembling|Dan.10.11|o
כְּמָשְׁלוֹ|like his dominion|Dan.11.4|n
וְנִכְאָה|and he will be disheartened|Dan.11.30|a
בְּמִצְעָדָיו|in his footsteps|Dan.11.43|n`,
`שְׁמַיָּא|the heavens|Ezr.5.11|n
אִלֵּךְ|these|Ezr.4.21|o
נַהֲרָה|the river|Ezr.4.10|n
גֻּבְרַיָּא|the men|Ezr.4.21|n
עֲבַר|region beyond|Ezr.4.10|n
הִמּוֹ|them|Ezr.4.10|o
דָּךְ|this|Ezr.4.13|o
אָסְפַּרְנָא|diligently|Ezr.5.8|o
הֵיכְלָא|the temple|Ezr.5.14|n
מְאָה|one hundred|Ezr.6.17|o
שְׁמֵהּ|his name|Ezr.5.14|n
דֵּךְ|this|Ezr.5.16|o
קִרְיְתָא|the city|Ezr.4.12|n
עָלְמָא|antiquity|Ezr.4.15|n
בַּעֲבַר|in region beyond|Ezr.4.16|n
פִּתְגָמָא|the word|Ezr.4.17|n
בְּרַם|nevertheless|Ezr.5.13|o
בַּיְתָא|the house|Ezr.5.3|n
טַעַם|the decree of|Ezr.6.14|n
דָּתָא|the law|Ezr.7.12|n
מַן|who|Ezr.5.3|o
סָפְרָא|the scribe|Ezr.4.8|n
כָּהֲנַיָּא|the kohanim|Ezr.6.9|n
וּכְנָוָתְהוֹן|and their associates|Ezr.4.23|n
כְּנֵמָא|as follows|Ezr.4.8|o
תַּמָּה|there|Ezr.5.17|o
פַּרְשֶׁגֶן|the copy of|Ezr.4.11|n
יְדִיעַ|known|Ezr.4.12|o
כְּסַף|silver|Ezr.7.15|n
כַּסְפָּא|the silver|Ezr.7.18|n
וְכַסְפָּא|and silver|Ezr.5.14|n
מְדִינַת|the province of|Ezr.7.16|n
זִמְנָא|the time|Ezr.5.3|n
הַנְפֵּק|he had brought out|Ezr.5.14|a
אַמִּין|cubits|Ezr.6.3|n
שִׁתִּין|sixty|Ezr.6.3|o
בָּנַיִן|building|Ezr.4.12|o
תִּתְבְּנֵא|it will be built|Ezr.4.13|a
לְמִבְנֵא|to build|Ezr.5.2|o
תּוֹרִין|bulls|Ezr.6.9|n
בְּלוֹ|tax|Ezr.4.13|n
וַהֲלָךְ|and toll|Ezr.4.13|n
נִשְׁתְּוָנָא|the letter|Ezr.4.18|n
מְהוֹדְעִין|making known|Ezr.4.16|o
בִּידָךְ|in your hand|Ezr.7.14|n
רַבָּא|great|Ezr.4.10|o
דָּתֵי|the laws of|Ezr.7.25|n
תְּלָתָה|three|Ezr.6.15|o
שְׁבֻקוּ|leave|Ezr.6.7|a
אִנּוּן|they|Ezr.5.4|o
לַחֲנֻכַּת|for the dedication of|Ezr.6.17|n
טַעְמָא|the report|Ezr.5.5|n
מֵהַשְּׁבִי|from the captivity|Ezr.3.8|n
מַכִּירִים|recognizing|Ezr.3.13|o
וּמִשְׁתֶּה|and drink|Ezr.3.7|n
מִתְיְהֵב|being paid|Ezr.4.20|o
לְמֶעְבַּד|to do|Ezr.4.22|o
תַּעַבְדוּן|you will do|Ezr.6.8|a
נְדָבָה|a freewill offering|Ezr.3.5|n
דַּהֲבָה|gold|Ezr.5.14|n
וּדְהַב|and gold|Ezr.7.15|n
לִבְּנֵא|to build|Ezr.5.3|o
מִתְבְּנֵא|being built|Ezr.5.8|o
יִתְבְּנֵא|let it be built|Ezr.5.15|a
וּבְנוֹהִי|and his sons|Ezr.6.10|n
יוֹמָת|the days of|Ezr.4.15|n
אֲתָא|he came|Ezr.5.3|a
שֶׂכֶל|insight|Ezr.8.18|n
עַמָּה|the people|Ezr.7.13|n
שְׁלַחוּ|they sent|Ezr.4.11|a
בְּגַוַּהּ|in its midst|Ezr.4.15|n
לְמָה|why|Ezr.4.22|o
לְהֵיכְלָא|to the temple|Ezr.5.14|n
וְקִבְּלוּ|and they received|Ezr.8.30|a
כְּפוֹרֵי|the bowls of|Ezr.1.10|n
בִּשְׁאָר|with the rest of|Ezr.7.18|n
קֱרִי|it was read aloud|Ezr.4.18|a
חַגַּי|Chaggai|Ezr.5.1|p
הַגְלִי|he took into exile|Ezr.4.10|a
כְּתִיב|it was written|Ezr.5.7|o
סָפַר|the scribe of|Ezr.7.12|n
כְּנָוָתְהוֹן|their associates|Ezr.4.9|n
יִשְׁתַּכְלְלוּן|they will be finished|Ezr.4.13|a
מָאנַיָּא|the vessels|Ezr.5.14|n
לְבַטָּלָא|to make to cease|Ezr.4.21|o
שְׁאֵלְנָא|we asked|Ezr.5.9|a
חֲמַר|wine|Ezr.6.9|n
בִּסְפַר|in the book of|Ezr.4.15|n
וּבַקַּרוּ|and they searched|Ezr.4.19|a
שָׂבֵי|the elders of|Ezr.5.5|n
אָע|timber|Ezr.6.4|n
וּכְעֶנֶת|and now|Ezr.4.10|o
מִנְדָּה|tribute|Ezr.4.13|n
נְבִיָּא|the prophet|Ezr.5.1|n
נְבִיַּיָּא|the prophets|Ezr.5.1|n
יְהָךְ|it will come|Ezr.5.5|a
אִגַּרְתָּא|the letter|Ezr.4.11|n
וְשׁוּרַיָּה|and the walls|Ezr.4.13|n
מְלַח|the salt of|Ezr.4.14|n
דָּכְרָנַיָּא|the records|Ezr.4.15|n
אֲפַרְסְכָיֵא|the officials|Ezr.5.6|n
וְהֵיבֵל|and he carried|Ezr.5.14|a
גִּנְזַיָּא|the treasures|Ezr.5.17|n
דִּכְרִין|rams|Ezr.6.17|n
אִמְּרִין|lambs|Ezr.6.17|n
אֲגַרְטְלֵי|the basins of|Ezr.1.9|n
הַנִּשְׁתְּוָן|the letter|Ezr.4.7|n
וְאֶשְׁתַּדּוּר|and a revolt|Ezr.4.15|n
וְאֻשַּׁרְנָא|and the structure|Ezr.5.3|n
גְּלָל|rolling|Ezr.5.8|n
חִנְטִין|wheat|Ezr.6.9|n
בַּתִּין|baths|Ezr.7.22|n
וּבַיְתֵהּ|and his house|Ezr.6.11|n
בַּיְתֵהּ|his house|Ezr.6.11|n
וְהַשְׁכַּחוּ|and they found|Ezr.4.19|a
וְדָתָא|and the decree|Ezr.7.26|n
בְּדָת|in the law of|Ezr.7.14|n
שַׂגִּיאָן|many|Ezr.5.11|o
לְמִרְמֵא|to throw|Ezr.7.24|o
לְאוּרִים|to Urim|Ezr.2.63|o
סְלִקוּ|they came up|Ezr.4.12|a
עַבְדוֹהִי|his servants|Ezr.5.11|n
מָאנֵי|the vessels of|Ezr.6.5|n
שְׁנִין|years|Ezr.5.11|n
רוּמֵהּ|its height|Ezr.6.3|n
תַּקִּיפִין|strong|Ezr.4.20|o
אֲנַחְנָה|we|Ezr.4.16|o
אֲנַחְנָא|we|Ezr.5.11|o
תְּרֵי|two|Ezr.6.17|o
טָב|good|Ezr.5.17|o
פְּתָיֵהּ|its width|Ezr.6.3|n
וְכִדְנָה|and according to this|Ezr.5.7|o
בְּמַלְכוּתִי|in my kingdom|Ezr.7.13|n
מַצּוֹת|unleavened bread|Ezr.6.22|n
לְהָפֵר|to frustrate|Ezr.4.5|o
הַמִּשְׁקָל|the weight|Ezr.8.34|n
וְהוֹדַעְנָא|and we have made known|Ezr.4.14|a
וְתִנְדַּע|so you may know|Ezr.4.15|o
לְהוֹדָעוּתָךְ|to make known to you|Ezr.5.10|o
תְּהוֹדְעוּן|you will instruct|Ezr.7.25|a
מְרַפִּים|making slack|Ezr.4.4|o
הֵרִיעוּ|they shouted|Ezr.3.11|a
מְרִיעִים|shouting|Ezr.3.13|o
וּבַיְתָה|and the house|Ezr.5.12|n
יֻסָּד|it was founded|Ezr.3.6|a
וְיִסְּדוּ|and they founded|Ezr.3.10|a
הוּסַד|it was founded|Ezr.3.11|a
מֵהַגּוֹלָה|from the exile|Ezr.6.21|n
וּלְטַפֵּנוּ|and for our little one|Ezr.8.21|n
וָאַבְדִּילָה|and I set apart|Ezr.8.24|a
וְאוֹרֵב|and from an ambusher|Ezr.8.31|o
וּמְבַהֲלִים|and terrifying|Ezr.4.4|o
וְלֶחָרָשִׁים|and to the craftsmen|Ezr.3.7|n
תְּרוּעַת|the shout of|Ezr.3.13|n
מִטֻּמְאַת|from the uncleanness of|Ezr.6.21|n
מִשְׁנִים|second order|Ezr.1.10|n
וַהֲקִימוּ|and they appointed|Ezr.6.18|a
לְמֶחֱזֵא|to see|Ezr.4.14|o
וּמַאֲכָל|and food|Ezr.3.7|n
בְּכִי|the weeping of|Ezr.3.13|n
בָּרְכוּשׁ|with property|Ezr.1.6|n
עָבְדִין|making|Ezr.4.15|o
מִתְעַבְדָא|being done|Ezr.5.8|o
וִיהִיבוּ|and they were given|Ezr.5.14|a
תִּתְיְהִב|let it be given|Ezr.6.4|a
מִתְיַהֲבָא|given|Ezr.6.8|o
עֲבַדוּ|they did|Ezr.6.13|a
וּמִטְּעֵם|and according to the decree of|Ezr.6.14|n
וַעֲבַדוּ|and they made|Ezr.6.16|a
מִתְיַהֲבִין|given|Ezr.7.19|o
יִתְעֲבִד|let it be done|Ezr.7.21|a
רְכוּשֵׁנוּ|our property|Ezr.8.21|n
וּפַחֲווֹת|and the governors of|Ezr.8.36|n
הַנְּדָבָה|the freewill offering|Ezr.1.4|n
יִתְּשָׂם|it will be made|Ezr.4.21|a
מִתְּשָׂם|being set|Ezr.5.8|o
שָׂמֵהּ|he had made him|Ezr.5.14|a
שָׂמֶת|I make|Ezr.6.12|a
חֲמוּדֹת|precious|Ezr.8.27|n
מְכוֹנֹתָיו|its foundations|Ezr.3.3|n
וְדַהֲבָה|and the gold|Ezr.7.18|n
וְעִמְּהוֹן|and with them|Ezr.5.2|o
לְמִבְנְיָה|to build|Ezr.5.9|o
וּבָנַיִן|and building|Ezr.5.11|o
בְּנָהִי|he built it|Ezr.5.11|a
יִבְנוֹן|let them build|Ezr.6.7|a
וָאֶשְׁקֳלָה|and I weighed out|Ezr.8.25|a
וָאֶשְׁקֲלָה|and I weighed out|Ezr.8.26|a
תִּשְׁקְלוּ|you will weigh out|Ezr.8.29|a
נִשְׁקַל|it was weighed out|Ezr.8.33|a
וְסֹכְרִים|and hiring|Ezr.4.5|o
וְאַרְעָא|and the earth|Ezr.5.11|n
יְהַשְׁנֵא|he will violate|Ezr.6.11|a
וַנָּצוּמָה|and we fasted|Ezr.8.23|a
וַיֵּעָתֵר|and he was entreated|Ezr.8.23|a
וּתְהַשְׁכַּח|so you may find|Ezr.4.15|o
וְהִשְׁתְּכַח|and it was found|Ezr.6.2|a
תְּהַשְׁכַּח|you will find|Ezr.7.16|a
מְכוֹנוֹ|its place|Ezr.2.68|n
וּכְתָב|and the writing of|Ezr.4.7|n
יְדֵהּ|his hand|Ezr.6.12|n
נְתִינִים|temple servants|Ezr.8.20|n
אֲתוֹ|they have come|Ezr.4.12|a
נַהֲרָא|the river|Ezr.4.16|n
וְעַמָּה|and the people|Ezr.5.12|n
עַמָּא|the people|Ezr.7.16|n
שְׁלַחְנָא|we have sent|Ezr.4.14|a
שְׁלַחְתּוּן|you sent|Ezr.4.18|a
שְׁלִיחַ|sent|Ezr.7.14|a
לְפָאֵר|to beautify|Ezr.7.27|o
בְּגַוֵּהּ|in its midst|Ezr.5.7|n
בְּהֵיכְלָא|in the temple|Ezr.5.15|n
בְּכַסְפָּא|with the silver|Ezr.7.17|n
בְּשֻׁם|in the name of|Ezr.5.1|n
שְׁמָהָת|the names of|Ezr.5.4|n
שְׁמָהָתְהֹם|their names|Ezr.5.10|n
שֻׁם|the name of|Ezr.5.10|n
כִּכְתָב|according to the writing of|Ezr.6.18|n
וּכְפֹרֵי|and the bowls of|Ezr.8.27|n
שִׁקְדוּ|watch|Ezr.8.29|a
וּמְדִנָן|and provinces|Ezr.4.15|n
מְדִינְתָּא|the province|Ezr.5.8|n
מְדִינְתָּה|the province|Ezr.6.2|n
יִפֶּל|it will fall|Ezr.7.20|a
רִבֹּאות|ten thousands|Ezr.2.69|o
וְשַׁלִּיטִין|and having mastery|Ezr.4.20|o
פֶּחָה|governor|Ezr.5.14|n
בְּקִרְיָה|in city|Ezr.4.10|n
אֲבָהָתָךְ|your fathers|Ezr.4.15|n
קִרְיָא|a city|Ezr.4.15|n
וְקִרְיְתָא|and the city|Ezr.4.21|n
אֲבָהֳתַנָא|our fathers|Ezr.5.12|n
מְהַקְרְבִין|offering|Ezr.6.10|o
וְהַקְרִבוּ|and they offered|Ezr.6.17|a
כֹּרִין|cors|Ezr.7.22|n
כְּתַבוּ|they wrote|Ezr.4.8|a
יְתִיבוּן|they will send back|Ezr.5.5|a
נִכְתֻּב|we will write|Ezr.5.10|a
הֲתִיבוּנָא|they sent back to us|Ezr.5.11|a
יַהֲתִיבוּן|let them send back|Ezr.6.5|a
לְאַתְרֵהּ|to its place|Ezr.6.5|n
אַתְרֵהּ|its place|Ezr.6.7|n
מָאתַיִן|two hundred|Ezr.6.17|o
כָּהֲנָא|the kohen|Ezr.7.12|n
וְכָהֲנוֹהִי|and its kohanim|Ezr.7.13|n
וְכָהֲנַיָּא|and the kohanim|Ezr.7.16|n
כָּהֲנָה|the kohen|Ezr.7.21|n
עַבְדָךְ|your servant|Ezr.4.11|n
שַׁכְלִילוּ|they have finished|Ezr.4.12|a
יִנְתְּנוּן|they will give|Ezr.4.13|a
אֲזַלוּ|they went|Ezr.4.23|a
בִּיהוּד|in Yehudah|Ezr.5.1|p
וּכְנָוָתֵהּ|and his associates|Ezr.5.6|n
אֲזַלְנָא|we went|Ezr.5.8|a
לְשַׁכְלָלָה|to finish|Ezr.5.9|o
וְשַׁכְלְלֵהּ|and he finished it|Ezr.5.11|a
אֵזֶל|go|Ezr.5.15|a
וְשַׁכְלִלוּ|and they finished|Ezr.6.14|a
וּמָאנַיָּא|and the vessels|Ezr.7.19|n
לְמִנְתַּן|to give|Ezr.7.20|o
תִּנְתֵּן|you will give|Ezr.7.20|a
וּבַטִּלוּ|and they made to cease|Ezr.4.23|a
בְּטֵלַת|it ceased|Ezr.4.24|a
בָּטְלָא|ceasing|Ezr.4.24|o
וְשָׁרִיו|and they began|Ezr.5.2|a
בַּטִּלוּ|they made cease|Ezr.5.5|a
וַעֲבִידְתָּא|and the work|Ezr.5.8|n
אֲחֵת|deposit|Ezr.5.15|a
מְהַחֲתִין|deposited|Ezr.6.1|o
וְתַחֵת|so you may deposit|Ezr.6.5|o
לַעֲבִידַת|the work of|Ezr.6.7|n
לְחַבָּלָה|to destroy|Ezr.6.12|o
יִשְׁאֲלֶנְכוֹן|he will ask for you|Ezr.7.21|a
צְפִירֵי|the he-goats of|Ezr.8.35|n
וּלְתֻמִּים|and to Thummim|Ezr.2.63|o
וְהוֹתֵב|and he caused to dwell|Ezr.4.10|a
יְבַקַּר|he will search|Ezr.4.15|a
יָתְבִין|dwelling|Ezr.4.17|o
וְעֵין|and the eye of|Ezr.5.5|n
וְאָע|and timber|Ezr.5.8|n
לְשָׂבַיָּא|to the elders|Ezr.5.9|n
וּכְנֵמָא|and as follows|Ezr.5.11|o
יִתְבַּקַּר|let it be searched|Ezr.5.17|a
סִפְרַיָּא|the books|Ezr.6.1|n
וְשָׂבֵי|and the elders of|Ezr.6.14|n
סְפַר|the book of|Ezr.6.18|n
לְבַקָּרָא|to enquire|Ezr.7.14|o
דִּינָה|judgment|Ezr.7.26|n
וּבַמִּגְדָּנוֹת|and with precious things|Ezr.1.6|n
לִיחִזְקִיָּה|of Chizkiyahu|Ezr.2.16|p
תְּהַנְזִק|it will injure|Ezr.4.13|a
וּמְהַנְזְקַת|and injuring|Ezr.4.15|o
שְׁלָם|peace|Ezr.4.17|n
לְהַנְזָקַת|to injury|Ezr.4.22|o
תַּרְתֵּין|two|Ezr.4.24|o
שְׁלָמָא|the peace|Ezr.5.7|n
וּמַצְלַח|and prospering|Ezr.5.8|o
וִיהָךְ|and let it go|Ezr.6.5|o
מִדַּת|the tribute of|Ezr.6.8|n
וּמַצְלְחִין|and prospering|Ezr.6.14|o
מִתְנַדַּב|volunteers|Ezr.7.13|o
לִמְהָךְ|to go|Ezr.7.13|o
הִתְנַדַּבוּ|they have offered freely|Ezr.7.15|a
לַאֲחַשְׁדַּרְפְּנֵי|to the satraps of|Ezr.8.36|n`,
`הַבִּירָה|the citadel|Neh.1.1|n
מִדָּה|a measured portion|Neh.3.11|n
פֶּלֶךְ|the district of|Neh.3.9|n
הַגּוֹלָה|the exile|Neh.7.6|n
תִּשְׁעִים|ninety|Neh.7.21|o
מִגְדַּל|the tower of|Neh.3.1|n
הַסְּגָנִים|the officials|Neh.4.8|n
פַּחַת|the governor of|Neh.3.7|n
אָנָּא|I beg you|Neh.1.5|o
הַחֹרִים|the nobles|Neh.4.8|n
וְהַיִּצְהָר|and the fresh oil|Neh.5.11|n
חֲרֵבָה|desolate|Neh.2.3|o
מַנְעֻלָיו|its bolts|Neh.3.13|n
הַתִּירוֹשׁ|the new wine|Neh.5.11|n
הַפֶּחָה|the governor|Neh.5.14|n
וְהַפַּחוֹת|and the governors|Neh.5.15|n
צַעֲקַת|the cry of distress of|Neh.5.1|n
חֹרֵי|the nobles of|Neh.6.17|n
רִבּוֹא|ten thousand|Neh.7.66|o
מָנִים|minas|Neh.7.70|n
דַּרְכְּמוֹנִים|drachmas|Neh.7.70|n
וְהַמִּגְדָּל|and the tower|Neh.3.25|n
וּבְרִיחָיו|and its bars|Neh.3.13|n
נִצְּתוּ|they have been burned|Neh.1.3|a
פַּחֲווֹת|the governors of|Neh.2.7|n
קֵרוּהוּ|they made beams for it|Neh.3.3|a
עֲלִיַּת|the roof-chamber of|Neh.3.31|n
בְּרֵכַת|the pool of|Neh.2.14|n
וְהַסְּגָנִים|and the officials|Neh.2.16|n
נֹשִׁים|lending|Neh.5.10|o
וְאִגֶּרֶת|and a letter|Neh.2.8|n
שֹׂבֵר|examining|Neh.2.13|o
קַשֶּׁבֶת|attentive|Neh.1.6|o
הַחֲזָקָה|mighty|Neh.1.10|o
וְאַמְהֹתֵיהֶם|and their female servants|Neh.7.67|n
בַּמְּדִינָה|in the province|Neh.1.3|n
מִשְּׁבִי|from the captivity of|Neh.7.6|n
הַשְּׁבִי|the captivity|Neh.1.3|n
הַכּוֹכָבִים|the stars|Neh.4.15|n
וְכָתְנֹת|and the tunics of|Neh.7.71|n
רַחֲבַת|broad of|Neh.7.4|o
סִיסְרָא|Sisera|Neh.7.55|p
פָּרֶץ|a breach|Neh.6.1|n
כְּתָבָם|their document|Neh.7.64|n
פִּרְדֵיהֶם|their mules|Neh.7.67|n
וַיְגֹאֲלוּ|and they were defiled|Neh.7.64|a
נִדַּחֲכֶם|your banished|Neh.1.9|o
לְמִדַּת|for the tribute of|Neh.5.4|n
הִכְעִיסוּ|they have provoked to anger|Neh.3.37|a
וַיָּפֶר|and he had frustrated|Neh.4.9|a
הַשֶּׁבִי|the captivity|Neh.1.2|n
וָאַכִּירָה|and I recognized|Neh.6.12|a
מְפֹרָצֶת|broken down|Neh.1.3|o
הַמִּגְדָּל|the tower|Neh.3.27|n
וּפָרַץ|and it will break down|Neh.3.35|a
הַפְּרֻצִים|the broken down|Neh.4.1|o
מָתְנָיו|his hips|Neh.4.12|n
עָצוּר|shut up|Neh.6.10|o
וַיִּבְזוּ|and they despised|Neh.2.19|a
וַתִּקָּשֵׁר|and it was joined together|Neh.3.38|a
וּמָתַי|and when|Neh.2.6|o
צַוָּרָם|their neck|Neh.3.5|n
לְגַן|of the garden of|Neh.3.15|n
וְדָגָן|and grain|Neh.5.10|n
וְהַדָּגָן|and the grain|Neh.5.11|n
וְצִפֳּרִים|and poultry|Neh.5.18|n
וָאֶתְאַבְּלָה|and I mourned|Neh.1.4|a
כְּדֵי|according to sufficiency|Neh.5.8|n
זֵיתֵיהֶם|their olive trees|Neh.5.11|n
וְכָכָה|and thus|Neh.5.13|o
תִּמְעָלוּ|you will act unfaithfully|Neh.1.8|a
תִּמָּחֶה|it be wiped out|Neh.3.37|a
מִזְרָקוֹת|bowls|Neh.7.69|n
וְנִוָּעֲדָה|so let us meet|Neh.6.2|o
נִוָּעֵד|let us meet|Neh.6.10|a
כָּתְנוֹת|the garments of|Neh.7.69|n
חֲבֹל|surely|Neh.1.7|o
חָבַלְנוּ|we have acted corruptly|Neh.1.7|a
לְקָרוֹת|to make beams for|Neh.2.8|o
וְאַדִּירֵיהֶם|and their nobles|Neh.3.5|o
לָוִינוּ|we have borrowed|Neh.5.4|a
מֹרְדִים|rebelling|Neh.2.19|o
לִמְרוֹד|to rebel|Neh.6.6|o
וְזִכָּרוֹן|and a memorial|Neh.2.20|n
הַמִּשְׁמָר|the guard|Neh.4.17|n
עֹרְבִים|mortgaging|Neh.5.3|o
בְּמִשְׁמָרוֹ|at his guard post|Neh.7.3|n
צָם|fasting|Neh.1.4|o
שְׂכָרוֹ|he had hired him|Neh.6.12|a
שָׂכוּר|hired|Neh.6.13|o
רֹעַ|the sadness of|Neh.2.2|n
מִתַּחְתִּיּוֹת|from lower parts|Neh.4.7|o
וַיַּלְעִגוּ|and they mocked|Neh.2.19|a
וַיַּלְעֵג|and he mocked|Neh.3.33|a
בְּרֻרוֹת|chosen|Neh.5.18|o
וְלַסְּגָנִים|and to the officials|Neh.2.16|n
הַבְּרֵכָה|the pool|Neh.3.16|n
וְהָרֹכְלִים|and the traders|Neh.3.31|o
וּמִיגִיעוֹ|and from his property|Neh.5.13|n
רָמְחֵיהֶם|their spears|Neh.4.7|n
וְהָרְמָחִים|and the spears|Neh.4.10|n
בָּרְמָחִים|on spears|Neh.4.15|n
לְהִסָּתֵם|to be closed|Neh.4.1|o
כֹּבְשִׁים|bringing into bondage|Neh.5.5|o
נִכְבָּשׁוֹת|being brought into bondage|Neh.5.5|o
וָרֵק|and empty|Neh.5.13|o
וְלַחֹרִים|and to the nobles|Neh.2.16|n
הַחֲפֵצִים|delighting|Neh.1.11|o
מֵעֲרֵמוֹת|from the heaps of|Neh.3.34|n
נָעַרְתִּי|I shook out|Neh.5.13|a
נָעוּר|shaken out|Neh.5.13|o
הַנֶּשֶׁק|the armory|Neh.3.19|n
לְבִזָּה|to plunder|Neh.3.36|n
אִגְּרֹתֵיהֶם|their letters|Neh.6.17|n
רִבּוֹת|ten thousands|Neh.7.70|o
וְהַשִּׁרְיֹנִים|and the body armor|Neh.4.10|n
עֹמְשִׂים|carrying|Neh.4.11|o
הַשָּׁלַח|the weapon|Neh.4.11|n
שָׁלְטוּ|they domineered|Neh.5.15|a
מַנְעוּלָיו|its bolts|Neh.3.3|n
וּמַנְעֻלָיו|and its bolts|Neh.3.6|n
מַהֲלָכֲךָ|your journey|Neh.2.6|n
הַמִּפְקָד|the muster|Neh.3.31|n
הַסַּבָּל|the burden bearer|Neh.4.4|n
בַּצְּחִיחִים|in the open places|Neh.4.7|n
וְתוּמִּים|and Thummim|Neh.7.65|o
דַּרְכְּמֹנִים|drachmas|Neh.7.69|n`,
`הַנְּתִינִים|the temple servants|Neh.10.29|n
הַתִּרְשָׁתָא|the governor|Neh.8.9|n
הַכְּהֻנָּה|the priesthood|Neh.13.29|n
הַמְּדִינָה|the province|Neh.11.3|n
כִּרְצוֹנָם|according to their will|Neh.9.24|n
לְהָאִיר|to light up|Neh.9.12|o
הַדָּגָן|the grain|Neh.13.5|n
הֵזִידוּ|they acted presumptuously|Neh.9.16|a
מִשְׁנֶה|second|Neh.11.17|n
הַדָּגִים|the fish|Neh.12.39|n
וּמִגְדַּל|and the tower of|Neh.12.39|n
וַתָּעַד|and you warned|Neh.9.29|a
הָרְחוֹב|the open space|Neh.8.1|n
וּבִרְחוֹב|and in the open space of|Neh.8.16|n
עָרְפָּם|their neck|Neh.9.16|n
בַּסֻּכּוֹת|in booths|Neh.8.14|n
סֻכּוֹת|booths|Neh.8.16|n
וַיַּקְשׁוּ|and they stiffened|Neh.9.16|a
הָרְחָבָה|broad|Neh.9.35|o
תֵּעָצֵבוּ|you be grieved|Neh.8.10|a
לִצְמָאָם|for their thirst|Neh.9.15|n
מְנָיוֹת|the portions of|Neh.12.47|n
נֶאָצוֹת|blasphemies|Neh.9.18|n
הִקְשִׁיבוּ|they paid attention|Neh.9.34|a
בְּצוֹם|with fasting|Neh.9.1|n
חָתָן|a son-in-law|Neh.13.28|n
זַעֲקָתָם|their outcry|Neh.9.9|n
הַמַּטָּרָה|the guard|Neh.12.39|n
מִסֶּלַע|from a rock|Neh.9.15|n
הָאַחֲרוֹן|last|Neh.8.18|o
לָרֵאשִׁית|for the first|Neh.12.44|n
וּבְשַׂקִּים|and in sackcloth|Neh.9.1|n
לְמִגְדַּל|to the tower of|Neh.12.38|n
לִשְׁכוֹת|the store-rooms of|Neh.10.38|n
בְּלִשְׁכַּת|over the store-room of|Neh.13.4|n
לִשְׁכָּה|a room|Neh.13.5|n
הַלִּשְׁכָּה|the room|Neh.13.8|n
בְּרַחֲמֶיךָ|in your compassion|Neh.9.19|n
כְּרַחֲמֶיךָ|according to your compassion|Neh.9.28|n
וּבְרַחֲמֶיךָ|and in your compassion|Neh.9.31|n
נְגִד|the supervisor of|Neh.11.11|n
הַנָּכְרִיּוֹת|foreign|Neh.13.26|o
נָכְרִיּוֹת|foreign|Neh.13.27|o
הֵעִידוּ|they had warned|Neh.9.26|a
הַעִידֹתָ|you admonished|Neh.9.34|a
וָאָעִיד|and I protested|Neh.13.15|a
וָאָעִידָה|and I warned|Neh.13.21|a
וַיִּבָּדְלוּ|and they separated themselves|Neh.9.2|a
וּתְבוּאָתָהּ|and its produce|Neh.9.37|n
וַיַּבְדִּילוּ|and they separated|Neh.13.3|a
וַיְמָאֲנוּ|and they refused|Neh.9.17|a
הֶאֱזִינוּ|they gave ear|Neh.9.30|a
מִמַּעַלְלֵיהֶם|from their deeds|Neh.9.35|n
וְנִטֹּשׁ|so we may leave|Neh.10.32|o
תִּתְאַבְּלוּ|you mourn|Neh.8.9|a
הִנְחִיתָם|you led them|Neh.9.12|a
לְהַנְחֹתָם|to lead them|Neh.9.19|o
וּתְאֵנִים|and figs|Neh.13.15|n
זַיִת|olive|Neh.8.15|n
כִּלְכַּלְתָּם|you sustained them|Neh.9.21|a
וְזֵיתִים|and olive trees|Neh.9.25|n
וְהַתִּירוֹשׁ|and the new wine|Neh.13.12|n
כְּכֹכְבֵי|like the stars of|Neh.9.23|n
בְּצֻרוֹת|fortified|Neh.9.25|o
שׁוֹעֲרִים|gatekeepers|Neh.12.25|n
מָעֻזְּכֶם|your refuge|Neh.8.10|n
וַתַּכְנַע|and you subdued|Neh.9.24|a
וַתִּמְשֹׁךְ|and you prolonged|Neh.9.30|a
לְמוֹאל|to front|Neh.12.38|n
תֶּמַח|you wipe out|Neh.13.14|a
לִמְעֹל|to act unfaithfully|Neh.13.27|o
וְעָרְפָּם|and their neck|Neh.9.29|n
הַקְּלָלָה|the curse|Neh.13.2|n
בְּטוּבְךָ|in your goodness|Neh.9.25|n
וּבְטוּבְךָ|and in your goodness|Neh.9.35|n
טוּבָהּ|its good thing|Neh.9.36|n
מַעֲשַׂר|the tenth of|Neh.10.39|n
הַמַּעֲשֵׂר|the tithe|Neh.10.39|n
וּבְתוֹדוֹת|and with thanksgivings|Neh.12.27|n
וְהַתּוֹדָה|and the thanksgiving choir|Neh.12.38|n
הַתּוֹדֹת|the thanksgiving choirs|Neh.12.40|n
וְלַמַּעַשְׂרוֹת|and for the tithes|Neh.12.44|n
סֻכֹּת|booths|Neh.8.15|n
וּבִשְׁבוּעָה|and in an oath|Neh.10.30|n
מַסֵּכָה|molten metal|Neh.9.18|n
הִקְשׁוּ|they stiffened|Neh.9.29|a
אַדִּירֵיהֶם|their noble|Neh.10.30|o
הֶחָתוּם|the sealed|Neh.10.1|o
הַחֲתוּמִים|the sealed|Neh.10.2|o
חֲצוּבִים|dug out|Neh.9.25|o
וַיִּמְרְדוּ|and they rebelled|Neh.9.26|a
הַחִיצֹנָה|external|Neh.11.16|o
עַזִּים|mighty|Neh.9.11|o
בְּמִרְיָם|in their rebellion|Neh.9.17|n
חָסֵרוּ|they were lacking|Neh.9.21|a
עוֹג|Og|Neh.9.22|p
יִמְעַט|it be small|Neh.9.32|a
הַתְּחִלָּה|the beginning|Neh.11.17|n
וּבְמִשְׁמָרָיו|and in its services|Neh.13.14|n
תִּשְׁנוּ|you will do again|Neh.13.21|a
הַלְּבוֹנָה|the frankincense|Neh.13.5|n
עֲנָבִים|grapes|Neh.13.15|n
צָיִד|food|Neh.13.15|n
דָּאג|fish|Neh.13.16|n
מַעֲלֵה|the platform of|Neh.9.4|n
בַּמַּעֲלֶה|at the ascent|Neh.12.37|n
בִּכּוּרֵי|the bikkurim of|Neh.10.36|n
וּבִכּוּרֵי|and the bikkurim of|Neh.10.36|n
הַמִּתְנַדְּבִים|who volunteered|Neh.11.2|o
הָרֹכְלִים|the traders|Neh.13.20|o
וְלַבִּכּוּרִים|and for the bikkurim|Neh.13.31|n
מַחֲצִית|the middle of|Neh.8.3|n
מַחְשִׁים|making quiet|Neh.8.11|o
שַׂלְמֹתֵיהֶם|their clothes|Neh.9.21|n
הַתַּנּוּרִים|the ovens|Neh.12.38|n
עֵרֶב|person of mixed ancestry|Neh.13.3|n
בַּיַּבָּשָׁה|on the dry ground|Neh.9.11|n
וּמַנְךָ|and your mon|Neh.9.20|n
וָאֶמְרְטֵם|and their I pulled out beard|Neh.13.25|a
גְּוִיֹּתֵינוּ|our bodies|Neh.9.37|n
פָּקִיד|overseer|Neh.11.9|n
וּפָקִיד|and overseer|Neh.11.14|n
מְצִלְתַּיִם|cymbals|Neh.12.27|n
הַפָּקִיד|the overseer|Neh.12.42|n
עֲצֶרֶת|an assembly|Neh.8.18|n
בִּמְצוֹלֹת|in depths|Neh.9.11|n
הַטָּהֳרָה|purification|Neh.12.45|n
שְׁמֵנָה|fertile|Neh.9.25|o
וַיָּצֵרוּ|and they caused distress|Neh.9.27|a
וְהַשְּׁמֵנָה|and fertile|Neh.9.35|o
מִמְכָּר|merchandise|Neh.13.20|n
וְעֹמְסִים|and loaded|Neh.13.15|o
הַסּוּ|hush|Neh.8.11|a
תְּמָרִים|palm trees|Neh.8.15|n
וּבַחֲנֻכַּת|and at the dedication of|Neh.12.27|n
חֲנֻכָּה|dedication|Neh.12.27|n
מְנָאוֹת|the portions of|Neh.12.44|n
מַשְׁמַנִּים|fat foods|Neh.8.10|n
הֲדַס|myrtle|Neh.8.15|n
מְפֹרָשׁ|making clear|Neh.8.8|o
וַיַּשְׁמִינוּ|and they grew fat|Neh.9.25|a
וָאוֹצְרָה|and I appointed as treasurers|Neh.13.13|a
גִּתּוֹת|winepresses|Neh.13.15|n
עָבֹת|leafy|Neh.8.15|o
הַתְּלָאָה|the hardship|Neh.9.32|n
עֲרִיסֹתֵינוּ|our dough|Neh.10.38|n`,
`לְתֹלְדוֹתָם|to their generations|1Ch.5.7|n
וְהַנְּתִינִים|and the temple servants|1Ch.9.2|n
וְהַשֹּׁעֲרִים|and the gatekeepers|1Ch.9.17|n
וְהִתְיַחְשָׂם|and they recording genealogy|1Ch.7.7|o
מִרְעֶה|pasture|1Ch.4.39|n
הִתְיַחְשָׂם|they recording genealogy|1Ch.7.5|o
פָּרְצוּ|they spread out|1Ch.4.38|a
מָעַל|he acted unfaithfully|1Ch.2.7|a
הַמִּשְׁנֶה|the second|1Ch.5.12|n
הַמִּקְלָט|refuge|1Ch.6.42|n
וְנָדָב|and Nadav|1Ch.8.30|p
הִתְיַחְשׂוּ|they had themselves enrolled|1Ch.5.17|a
הַבְּרוּרִים|who had been chosen|1Ch.9.22|o
וְנַעֲמָן|and Naaman|1Ch.8.4|p
גְּמַלֵּיהֶם|their camels|1Ch.5.21|n
יִסַּד|he had appointed|1Ch.9.22|a
וְתִשְׁעִים|and ninety|1Ch.9.6|n
הַסֹּלֶת|the fine flour|1Ch.9.29|n
בַּלְּשָׁכֹת|in the rooms|1Ch.9.33|n
וּלְנָגִיד|and to a leader|1Ch.5.2|n
מוֹשְׁבֹתָם|their dwelling places|1Ch.4.33|n
מוֹשְׁבוֹתָם|their dwelling places|1Ch.6.39|n
וּמֹשְׁבוֹתָם|and their dwelling places|1Ch.7.28|n
תֹּלְדוֹתָם|their generations|1Ch.1.29|n
וַיִּתְאַבֵּל|and he mourned|1Ch.7.22|a
חֲרָשִׁים|craftsmen|1Ch.4.14|n
שֹׁעֵר|a gatekeeper of|1Ch.9.21|n
וַיִּמְעֲלוּ|and they acted unfaithfully|1Ch.5.25|a
כַּלָּתוֹ|his daughter-in-law|1Ch.2.4|n
גְּדוּדֵי|the troops of|1Ch.7.4|n
בַּסִּפִּים|at the thresholds|1Ch.9.22|n
וְהַבְּשָׂמִים|and the spices|1Ch.9.29|n
לַבְּשָׂמִים|of the spices|1Ch.9.30|n
הַפְּלֵטָה|the escaped remnant|1Ch.4.43|n
מְמֻנִּים|appointed|1Ch.9.29|o
תּוֹצְאוֹתָם|their extremities|1Ch.5.16|n
כִּהֵן|he served as a kohen|1Ch.5.36|a
צִידוֹן|Tzidon|1Ch.1.13|p
לִמְבוֹא|to the entrance of|1Ch.4.39|n
הַמָּבוֹא|the entrance|1Ch.9.19|n
וְהַלְּבוֹנָה|and the frankincense|1Ch.9.29|n
בְּהִתְיַחֵשׂ|by genealogical enrolment|1Ch.5.7|o
בְּרוּרִים|chosen|1Ch.7.40|o
וַאֲבִיגָיִל|and Avigayil|1Ch.2.16|p
וַאֲבִיגַיִל|and Avigayil|1Ch.2.17|p
לַאֲבִיגַיִל|to Avigayil|1Ch.3.1|p
עָצְבִּי|to hurt me|1Ch.4.10|o
חֲנוֹךְ|Chanoch|1Ch.1.3|p
מִמַּחֲצִית|from half of|1Ch.6.46|n
וּמִמַּחֲצִית|and from half of|1Ch.6.55|n
מִרְיָם|Miriam|1Ch.4.17|p
בָּעֲלוּ|they ruled|1Ch.4.22|a
עוֹכֵר|troubled|1Ch.2.7|o
וְלַמַּעֲרָב|and to the west|1Ch.7.28|n
חָרָן|Charan|1Ch.2.46|p
וְחָרָן|and Charan|1Ch.2.46|p
יֶפֶת|Yefet|1Ch.1.5|p
שָׁמֵן|fertile|1Ch.4.40|o
וְהַבְּכֹרָה|and the birthright|1Ch.5.2|n
הַמַּעֲרָכֶת|the row|1Ch.9.32|n
וּשְׁלֵוָה|and at ease|1Ch.4.40|o
רֹקְחֵי|mixed|1Ch.9.30|o
לְטִירוֹתָם|to their encampments|1Ch.6.39|n
מִמְּנוֹחַ|from the rest of|1Ch.6.16|n
אַסִּר|a prisoner|1Ch.3.17|n
נִפְלְגָה|it was divided|1Ch.1.19|a
בְּעֹצֶב|in pain|1Ch.4.9|n`,
`בַּחֲצֹצְרוֹת|with trumpets|1Ch.16.6|n
אָבָה|he was willing|1Ch.10.4|a
צִנָּה|shield|1Ch.12.9|n
וּבְכִנֹּרוֹת|and with harps|1Ch.13.8|n
נִקְּבוּ|they had been designated|1Ch.12.32|a
יְרַנְּנוּ|they will shout for joy|1Ch.16.33|a
עַשְׁתֵּי|one|1Ch.12.14|n
הַתְּשִׁיעִי|the ninth|1Ch.12.13|o
וַיִּפְשְׁטוּ|and they made a raid|1Ch.14.13|a
וּבַחֲצֹצְרוֹת|and with trumpets|1Ch.13.8|n
בּוּץ|fine linen|1Ch.15.27|n
חֲנִיתוֹ|his spear|1Ch.11.11|n
לְשֹׁעֲרִים|to gatekeepers|1Ch.16.38|n
וְחָרָשֵׁי|and the craftsmen of|1Ch.14.1|n
שֹׁעֲרִים|gatekeepers|1Ch.15.23|n
הַגְּדוּד|the marauding band|1Ch.12.22|n
חֶלְקַת|the portion of|1Ch.11.13|n
שְׁאָר|the remainder of|1Ch.11.8|n
הַמְּלוּכָה|the kingship|1Ch.10.14|n
וָרֹמַח|and spear|1Ch.12.9|n
יִרְעַם|let it thunder|1Ch.16.32|a
בְּחִירָיו|his chosen ones|1Ch.16.13|o
הַשְּׁמִינִית|the sheminith|1Ch.15.21|o
עֲלָמוֹת|alamoth|1Ch.15.20|o
הַנָּגִיד|the leader|1Ch.12.28|n
הֶחָלוּץ|the equipped|1Ch.12.24|o
מִמּוּל|from the front of|1Ch.14.14|n
הַשָּׁלִישִׁים|the officers|1Ch.11.11|n
הַבְּכָאִים|the balsam trees|1Ch.14.14|n
וַיּוֹכַח|and he rebuked|1Ch.16.21|a
חִילוּ|tremble|1Ch.16.30|a
בִּתְהִלָּתֶךָ|in your praise|1Ch.16.35|n
וְתָגֵל|and let it be glad|1Ch.16.31|a
חֲלוּצֵי|equipped of|1Ch.12.25|o
בְּכִנֹּרוֹת|with harps|1Ch.15.21|n
וּבִנְבָלִים|and with lyres|1Ch.13.8|n
גֹּרֶן|the threshing floor of|1Ch.13.9|n
נֹשְׁקֵי|equipped of|1Ch.12.2|o
בְּמַעֲלוֹ|in his unfaithfulness|1Ch.10.13|n
שִׁלְשׁוֹם|three days ago|1Ch.11.2|n
חָלִילָה|far be it|1Ch.11.19|o
אֹרְגִים|weavers|1Ch.11.23|o
וּבִמְצִלְתַּיִם|and with cymbals|1Ch.13.8|n
וּבִמְצִלְתָּיִם|and with cymbals|1Ch.15.28|n
בַּמְצִלְתַּיִם|with cymbals|1Ch.16.5|n
כִּמְנוֹר|like a beam of|1Ch.11.23|n
הַיָּעַר|the forest|1Ch.16.33|n
וַיַּדְבְּקוּ|and they pursued closely|1Ch.10.2|a
וּבַגְּמַלִּים|and on camels|1Ch.12.41|n
וּבַחִצִּים|and with arrows|1Ch.12.2|n
וַיִּבְקְעוּ|and they broke through|1Ch.11.18|a
פַּחְדּוֹ|dread of him|1Ch.14.17|n
אֵפוֹד|an ephod of|1Ch.15.27|n
וַיִּתְיַצְּבוּ|and they took their stand|1Ch.11.14|a
נִפְרְצָה|let us spread out|1Ch.13.2|o
הַחֲנִית|the spear|1Ch.11.23|n
וַחֲנִית|and spear|1Ch.12.35|n
וַתִּבֶז|and she despised|1Ch.15.29|a
נִבְדְּלוּ|they separated themselves|1Ch.12.9|a
מְעָרַת|the cave of|1Ch.11.15|n
וּמְלוֹאוֹ|and what fills it|1Ch.16.32|n
פְּעָלִים|deeds|1Ch.11.22|n
מְשַׂחֲקִים|making merry|1Ch.13.8|o
וּמְשַׂחֵק|and making merry|1Ch.15.29|o
הַמִּשְׁנִים|the second in rank|1Ch.15.18|n
וּמִשְׁנֵהוּ|and his second|1Ch.16.5|n
שְׂעוֹרִים|barley|1Ch.11.13|n
וְכִצְבָאיִם|and like gazelles|1Ch.12.9|n
מִמָּחֳרָת|from next day|1Ch.10.8|n
נֹהֲגִים|leading|1Ch.13.7|o
הַחַלּוֹן|the window|1Ch.15.29|n
וַיִּגְזֹל|and he tore away|1Ch.11.23|a
הַחֶלְקָה|the portion|1Ch.11.14|n
חֲצֹצְרוֹת|trumpets|1Ch.16.42|n
בִּמְעִיל|in a robe of|1Ch.15.27|n
וַיִּתְאָיו|and he craved|1Ch.11.17|a
שְׁלֹף|draw out|1Ch.10.4|a
וַיְנַסֵּךְ|and he poured out|1Ch.11.18|a
יָשַׁר|it was pleasing|1Ch.13.4|a
עֲגָלָה|a cart|1Ch.13.7|n
בָּעֲגָלָה|the cart|1Ch.13.7|n
לְבַשֵּׂר|to bear news to|1Ch.10.9|o
עֲלִילֹתָיו|his deeds|1Ch.16.8|n
בָּד|linen|1Ch.15.27|n
סַרְנֵי|the rulers of|1Ch.12.20|n
בְּצִנָּה|with shield|1Ch.12.35|n
נִשְׁקְפָה|she looked down|1Ch.15.29|a
וַיָּצוּמוּ|and they fasted|1Ch.10.12|a
מְצֻדַת|the stronghold of|1Ch.11.5|n
הַשָּׁלֶג|the snow|1Ch.11.22|n
וַיִּשְׁאֲבוּ|and they drew|1Ch.11.18|a
מַעֲרָכָה|a battle line|1Ch.12.39|n
וּמִיכַל|and Michal|1Ch.15.29|p
בָּאוֹב|by necromancy|1Ch.10.13|n
וּבְתֻפִּים|and with tambourines|1Ch.13.8|n
וַיַּצִּיגוּ|and they set|1Ch.16.1|a
וּבַפְּרָדִים|and on mules|1Ch.12.41|n
קֶמַח|flour|1Ch.12.41|n
הָאֵלָה|the oak|1Ch.10.12|n
וַיְקַבְּלֵם|and he received them|1Ch.12.19|a
וּמְצִלְתָּיִם|and cymbals|1Ch.15.16|n
וּמְצִלְתַּיִם|and cymbals|1Ch.16.42|n
גֻּלְגָּלְתּוֹ|his skull|1Ch.10.10|n
לְרַמּוֹתַנִי|to betray me|1Ch.12.18|o
בַּמֹּטוֹת|with poles|1Ch.15.15|n
וְדָקְרֵנִי|and pierce through me|1Ch.10.4|a
בַּמְצָד|in the fortress|1Ch.11.7|n
וּנְצִיב|and the garrison of|1Ch.11.16|n
לַמְצַד|to the fortress|1Ch.12.9|n
לַמְצָד|to the fortress|1Ch.12.17|n
וְלַעֲדֹר|and to help|1Ch.12.34|o
עֹדְרֵי|helpers of|1Ch.12.39|o
שָׁמְטוּ|they stumbled|1Ch.13.9|a
מְרַקֵּד|dancing|1Ch.15.29|o
יַעֲלֹץ|let it exult|1Ch.16.32|a
מַרְבִּיתָם|their greater part|1Ch.12.30|n
דְּבֵלִים|fig cakes|1Ch.12.41|n
וַאֲשִׁישָׁה|and a raisin cake|1Ch.16.3|n
גְּדוֹתָיו|its banks|1Ch.12.16|n
וְצִמּוּקִים|and bunches of raisins|1Ch.12.41|n`,
`יְקָרָה|precious|1Ch.20.2|o
הֶחָזוֹן|the vision|1Ch.17.15|n
פָּרָשִׁים|horsemen|1Ch.18.4|n
בְּגֹרֶן|on the threshing floor of|1Ch.21.18|n
וּבִינָה|and understanding|1Ch.22.12|n
וּפָרָשִׁים|and horsemen|1Ch.19.6|n
בְּעָנְיִי|in my affliction|1Ch.22.14|n
מְנוּחָה|rest|1Ch.22.9|n
חֹזֵה|the seer of|1Ch.21.9|n
נִגְּפוּ|they had been defeated|1Ch.19.16|a
הַגֹּרֶן|the threshing floor|1Ch.21.21|n
וַיִּנְהַג|and he lead out|1Ch.20.1|a
שֹׁלֵף|drew out|1Ch.21.5|o
הַמַּעֲלָה|the going up|1Ch.17.17|n
נִבְעַת|he was terrified|1Ch.21.30|a
וָרָךְ|and weak|1Ch.22.5|o
לִכְנוֹס|to gather|1Ch.22.2|o
לִפְדּוֹת|to redeem|1Ch.17.21|o
וּנְטַעְתִּיהוּ|and I will plant it|1Ch.17.9|a
יְרִיעוֹת|tent curtains|1Ch.17.1|n
וּלְתִפְאֶרֶת|and for honor|1Ch.22.5|n
לְמַשֶּׂגֶת|to overtaking|1Ch.21.12|o
בַּשַּׂקִּים|in sackcloth|1Ch.21.16|n
לְגָרֵשׁ|by driving out|1Ch.17.21|o
וְתֵעָצַר|so it may be restrained|1Ch.21.22|o
וַיֶּהֶרְסֶהָ|and he overthrew it|1Ch.20.1|a
יִרְגַּז|it will be agitated|1Ch.17.9|a
וַיְחָרֵף|and he taunted|1Ch.20.7|a
וֶאֱמָץ|and be courageous|1Ch.22.13|a
נִכְלָמִים|humiliated|1Ch.19.5|o
וְהִכְנַעְתִּי|and I will subdue|1Ch.17.10|a
וַיַּכְנִיעֵם|and he subdued them|1Ch.18.1|a
וַיִּכָּנֵעוּ|and they were subdued|1Ch.20.4|a
הַנָּוֶה|the pasture|1Ch.17.7|n
יְצַמַּח|it will grow back|1Ch.19.5|a
מִתְחַבְּאִים|hiding themselves|1Ch.21.20|o
וְאֶצְבְּעֹתָיו|and his digits|1Ch.20.6|n
וְהַחִטִּים|and the wheat|1Ch.21.23|n
שָׂטָן|an adversary|1Ch.21.1|o
הַמַּגֵּפָה|the plague|1Ch.21.22|n
וּלְרַגֵּל|and to spy out|1Ch.19.3|o
שְׁלוּפָה|drawn|1Ch.21.16|o
לַחְצוֹב|to cut|1Ch.22.2|o
וַיְגַלְּחֵם|and he shaved them|1Ch.19.4|a
נִתְעַב|it was abhorred|1Ch.21.6|a
לִשְׂכֹּר|to hire|1Ch.19.6|o
וַיִּשְׂכְּרוּ|and they hired|1Ch.19.7|a
הוֹאַלְתָּ|you have determined|1Ch.17.27|a
זְקַנְכֶם|your beard|1Ch.19.5|n
לְאַשְׁמָה|guilt|1Ch.21.3|n
נִסְפֶּה|being swept away|1Ch.21.12|o
וַיָּסֶת|and he incited|1Ch.21.1|a
זוּלָתֶךָ|except you|1Ch.17.20|n
דָּשׁ|he threshed|1Ch.21.20|o
לְבַלֹּתוֹ|to consume it|1Ch.17.9|o
וְנִכְבְּשָׁה|and it has been subdued|1Ch.22.18|a
מִילִדֵי|one of the those born of|1Ch.20.4|n
קַבֶּל|take|1Ch.21.11|a
הַגְּדוּלָּה|the greatness|1Ch.17.19|n
הַגְּדֻלּוֹת|the greatness|1Ch.17.19|n
גְּדֻלּוֹת|great things|1Ch.17.21|n
גָּזִית|hewn|1Ch.22.2|n
תְּשׁוּבַת|the return of|1Ch.20.1|n
נִסְכַּלְתִּי|I have acted foolishly|1Ch.21.8|a
וַיְעַקֵּר|and he hamstrung|1Ch.18.4|a
שִׁלְטֵי|the shields of|1Ch.18.7|n
גָּלְיָת|Golyat|1Ch.20.5|p
מִפְקַד|the muster of|1Ch.21.5|n
וַתִּקְטַן|and it was small|1Ch.17.17|a
בַּמְּגֵרָה|with saw|1Ch.20.3|n
וּבַמְּגֵרוֹת|and with saws|1Ch.20.3|n
לַמִּסְמְרִים|for the nails|1Ch.22.3|n`,
`מַחֲלֻקְתּוֹ|his division|1Ch.27.2|n
יוֹאֵל|Yoel|1Ch.27.20|p
הַשֹּׁעֲרִים|the gatekeepers|1Ch.26.12|n
קֶצֶף|wrath|1Ch.27.24|n
הַלְּשָׁכוֹת|the store-rooms|1Ch.23.28|n
בְּמִשְׁקָל|by weight|1Ch.28.14|n
נָדָב|Nadav|1Ch.24.1|p
מִשְׁקָל|weight|1Ch.28.16|n
הַמַּצּוֹת|the unleavened bread|1Ch.23.29|n
בִּנְבָלִים|with lyres|1Ch.25.1|n
אִיתָמָר|Itamar|1Ch.24.3|p
וַיַּקְהֵל|and he called together|1Ch.28.1|a
נְבָלִים|lyres|1Ch.25.6|n
לְנָגִיד|to ruler|1Ch.28.4|n
וְנֵרֹתֶיהָ|and its lamps|1Ch.28.15|n
מַחְלְקוֹתָם|their divisions|1Ch.24.1|n
הַמַּחְלְקוֹת|the divisions|1Ch.27.1|n
פְּקֻדָּתָם|their group|1Ch.24.19|n
וּמֵישָׁרִים|and uprightness|1Ch.29.17|n
מַעְרָבָה|to the west|1Ch.26.30|n
וַאֲבִיהוּא|and Avihu|1Ch.24.1|p
וּמִדָּה|and measurement|1Ch.23.29|n
בַּמִּשְׁקָל|by the weight|1Ch.28.14|n
הַמַּחֲלֹקֶת|the division|1Ch.27.1|n
וּמַחֲלֻקְתּוֹ|and his division|1Ch.27.4|n
מְנוֹרָה|a lampstand|1Ch.28.15|n
וּמְנוֹרָה|and a lampstand|1Ch.28.15|n
פְּקֻדַּת|the oversight of|1Ch.26.30|n
הַחִיצוֹנָה|outside|1Ch.26.29|o
וְאִיתָמָר|and Itamar|1Ch.24.1|p
מִתְנַדֵּב|making a contribution|1Ch.29.5|o
לַמַּעֲרָב|to the west|1Ch.26.16|n
לְגֻלְגְּלֹתָם|to their skulls|1Ch.23.3|n
וְלִכְפוֹרֵי|and for the bowls of|1Ch.28.17|n
לִכְפוֹר|for a bowl|1Ch.28.17|n
וּכְפוֹר|and a bowl|1Ch.28.17|n
רִבּוֹ|ten thousand|1Ch.29.7|n
מַעֲמָדָם|their function|1Ch.23.28|n
תֵּחָת|you be dismayed|1Ch.28.20|a
וּמִשְׁקָל|and weight|1Ch.28.15|n
וְנֵרֹתֵיהֶם|and their lamps|1Ch.28.15|n
הַמֶּרְכָּבָה|the chariot|1Ch.28.18|n
לְמַחְלְקוֹת|to divisions|1Ch.26.1|n
וְהַמִּזְרָקוֹת|and the bowls|1Ch.28.17|n
רְכוּשׁ|property|1Ch.28.1|n
בִּרְצוֹתִי|because I delight|1Ch.29.3|o
וּלְסֹלֶת|and to fine flour|1Ch.23.29|n
הָאַחֲרֹנִים|last|1Ch.23.27|o
וְהַתִּפְאֶרֶת|and the splendor|1Ch.29.11|n
וְהָאֲחרֹנִים|and latter|1Ch.29.29|o
בְּמִשְׁקַל|by the weight of|1Ch.28.15|n
וּבַמִּגְדָּלוֹת|and in the towers|1Ch.27.25|n
נַעְצֹר|we will retain|1Ch.29.14|a
יַרְפְּךָ|he will abandon you|1Ch.28.20|a
וְהַנֵּצַח|and the eminence|1Ch.29.11|n
וַיִּבָּדֵל|and he was separated|1Ch.23.13|a
וַיַּבְדֵּל|and he separated|1Ch.25.1|a
בַּכִּנּוֹר|with harp|1Ch.25.3|n
מַחֲלֹקֶת|the division of|1Ch.27.4|n
וּלְמַחְלְקוֹת|and for the divisions of|1Ch.28.13|n
לִמְנֹרוֹת|of the lampstands of|1Ch.28.15|n
וְלִמְנֹרוֹת|and of the lampstands of|1Ch.28.15|n
לִמְנוֹרָה|of a lampstand|1Ch.28.15|n
וֶאֱמַץ|and be brave|1Ch.28.20|a
לְתֹלְדֹתָיו|to his generations|1Ch.26.31|n
הַזֵּיתִים|the olive trees|1Ch.27.28|n
וַחֲדָרָיו|and its rooms|1Ch.28.11|n
כְּכוֹכְבֵי|like the stars of|1Ch.27.23|n
חָרָשִׁים|craftsmen|1Ch.29.5|n
וְהָעֹשֶׁר|and wealth|1Ch.29.12|n
הָאֲתֹנוֹת|the she-asses|1Ch.27.30|n
לִפְקֻדָּה|a group|1Ch.23.11|n
לִפְקֻדָּתָם|to their group|1Ch.24.3|n
הַפְּנִימִים|inner|1Ch.28.11|o
לְמָחֳרַת|to the next day of|1Ch.29.21|n
בֹּחֵן|testing|1Ch.29.17|o
בַּמְסִלָּה|on the highway|1Ch.26.16|n
לַמְסִלָּה|for the highway|1Ch.26.18|n
הַכַּפֹּרֶת|the atonement cover|1Ch.28.11|n
וְסֹכְכִים|and covering|1Ch.28.18|o
וְהַהוֹד|and the majesty|1Ch.29.11|n
וַיְכַהֲנוּ|and they served as kohanim|1Ch.24.2|a
יַזְנִיחֲךָ|he will reject you|1Ch.28.9|a
וַעֲלִיֹּתָיו|and its upper rooms|1Ch.28.11|n
וְתַבְנִית|and the pattern of|1Ch.28.12|n
לְעַשְׁתֵּי|for one|1Ch.27.14|n
וּלְמָטָּה|and downwards|1Ch.27.23|o
הַתְּשִׁעִי|the ninth|1Ch.24.11|o
וַיִּתְנַדְּבוּ|and they made a contribution|1Ch.29.6|a
הִתְנַדְּבָם|they had made a contribution|1Ch.29.9|o
הִתְנַדְּבוּ|they had made a contribution|1Ch.29.9|a
לְהִתְנַדֵּב|to make a contribution|1Ch.29.14|o
הִתְנַדַּבְתִּי|I have made a contribution|1Ch.29.17|a
לְהִתְנַדֶּב|to make a contribution|1Ch.29.17|o
בְּשֶׂכֶל|with insight|1Ch.26.14|n
וּמִלּוּאִים|and settings|1Ch.29.2|n
וְתוֹשָׁבִים|and resident aliens|1Ch.29.15|n
חֲפֵצָה|willing|1Ch.28.9|o
וְרִקְמָה|and variegated color|1Ch.29.2|n
לָטוּחַ|to overlay|1Ch.29.4|o
הַגְּדֻלָּה|the greatness|1Ch.29.11|n
מִקְוֶה|hope|1Ch.29.15|n
טָהֳרַת|purification|1Ch.23.28|n
שֹׁהַם|onyx|1Ch.29.2|n
וְלִרְקִיקֵי|and to the wafers of|1Ch.23.29|n
סְגֻלָּה|treasure|1Ch.29.3|n
וְהָרָן|and Haran|1Ch.23.9|p
וְהַשִּׁקְמִים|and the sycamore-fig trees|1Ch.27.28|n
וְהַמִּזְלָגוֹת|and the forks|1Ch.28.17|n
וְלַהֲדֹם|and to the footstool of|1Ch.28.2|n
וְלַמַּחֲבַת|and to the baked cake|1Ch.23.29|n
מְשׂוּרָה|measurement|1Ch.23.29|n
וְהַקְּשָׂוֹת|and the jugs|1Ch.28.17|n
פּוּךְ|antimony|1Ch.29.2|n`,
`עֹשֶׁר|wealth|2Ch.1.11|n
וְסָלַחְתָּ|and you will forgive|2Ch.6.25|a
וְכִנֹּרוֹת|and harps|2Ch.5.12|n
אֲבָל|but|2Ch.1.4|o
מְכוֹן|the place of|2Ch.6.30|n
בִּמְצִלְתַּיִם|with cymbals|2Ch.5.12|n
דֶּבֶר|pestilence|2Ch.6.28|n
חֹצֵב|stone-cutter|2Ch.2.1|o
בַּתִּים|baths|2Ch.2.9|n
וּנְכָסִים|and riches|2Ch.1.12|n
בִּמְחִיר|for a price|2Ch.1.16|n
וּתְכֵלֶת|and violet|2Ch.2.6|n
שִׁבְיָם|their captivity|2Ch.6.37|n
קוֹמָתוֹ|its height|2Ch.4.2|n
הַנָּכְרִי|the foreigner|2Ch.6.32|o
הַסִּירוֹת|the pots|2Ch.4.11|n
רִמּוֹנִים|pomegranates|2Ch.3.16|n
טוּרִים|rows|2Ch.4.3|n
הַכֹּתָרוֹת|the capitals|2Ch.4.12|n
הַמְּכֹנוֹת|the stands|2Ch.4.14|n
הַדְּבִיר|the innermost room|2Ch.4.20|n
גֻּלּוֹת|the bowls of|2Ch.4.12|n
חִפָּה|he overlaid|2Ch.3.5|a
וַיְחַפֵּהוּ|and he overlaid it|2Ch.3.5|a
הַיָּעִים|the shovels|2Ch.4.11|n
וּמַדָּע|and knowledge|2Ch.1.10|n
סַבָּל|burden bearer|2Ch.2.1|n
וְכַרְמִיל|and crimson|2Ch.2.6|n
תְּכֵלֶת|violet|2Ch.3.14|n
וַיִּקָּהֲלוּ|and they assembled|2Ch.5.3|a
הַחִטִּים|the wheat|2Ch.2.14|n
מַחֲשָׁבֶת|design|2Ch.2.13|n
בַּמִּדָּה|by the measurement|2Ch.3.3|n
לְתִפְאָרֶת|for beauty|2Ch.3.6|n
יְצוּקִים|cast|2Ch.4.3|o
יְצָקָם|he cast them|2Ch.4.17|a
בַּתְּכֵלֶת|in violet|2Ch.2.13|n
וְהַנֵּרוֹת|and the lamps|2Ch.4.21|n
יִנָּגֵף|it will be defeated|2Ch.6.24|a
מַכּוֹת|wounds|2Ch.2.9|n
יַעֲצָר|he will retain|2Ch.2.5|a
וַיְצַף|and he overlaid|2Ch.3.6|a
וַיְצַפּוּ|and they overlaid|2Ch.3.10|a
צִפָּה|he overlaid|2Ch.4.9|a
בְּהֵעָצֵר|when are shut up|2Ch.6.26|o
נִשְׁבּוּ|they have been taken captive|2Ch.6.37|a
אֶעֱצֹר|I will shut up|2Ch.7.13|a
וְסָלָחְתָּ|and you will forgive|2Ch.6.21|a
וְאֶסְלַח|so I may forgive|2Ch.7.14|o
מֶרְכָּבָה|a chariot|2Ch.1.17|n
הַלֻּחוֹת|the tablets|2Ch.5.10|n
מְנֹרוֹת|the lampstands of|2Ch.4.7|n
הַמְּנֹרוֹת|the lampstands|2Ch.4.20|n
אֲחֹרֵיהֶם|their hindquarters|2Ch.4.4|n
וּלְהַצְדִּיק|and to vindicate|2Ch.6.23|o
יַקְהֵיל|he called together|2Ch.5.2|a
מְשִׁיחֶיךָ|your anointed|2Ch.6.42|n
יְכַלְכְּלֻהוּ|they will contain him|2Ch.2.5|a
בָּאַרְגָּמָן|in purple|2Ch.2.13|n
יְכַלְכְּלוּךָ|they will contain you|2Ch.6.18|a
יָצַר|he will lay siege|2Ch.6.28|a
לְהָכִיל|to contain|2Ch.7.7|o
וְעֹשֶׁר|and wealth|2Ch.1.12|n
וַיִּכְרְעוּ|and they bowed down|2Ch.7.3|a
וְיִכָּנְעוּ|so they may humble themselves|2Ch.7.14|o
לְהַאֲלֹתוֹ|to put under an oath him|2Ch.6.22|o
וּשְׂעֹרִים|and barley|2Ch.2.9|n
וְהַשְּׂעֹרִים|and the barley|2Ch.2.14|n
וְהָאוּלָם|and the porch|2Ch.3.4|n
וַיַּאֲרִיכוּ|and they were long|2Ch.5.9|a
וְרָשָׁעְנוּ|and we have acted wickedly|2Ch.6.37|a
הָרִנָּה|the cry of entreaty|2Ch.6.19|n
מִזְרְקֵי|the bowls of|2Ch.4.8|n
הָרִמּוֹנִים|the pomegranates|2Ch.4.13|n
הַפְּנִימִיּוֹת|inner|2Ch.4.22|o
הַנּוֹעָדִים|who were gathered|2Ch.5.6|o
יִמָּנוּ|they were numbered|2Ch.5.6|a
נֶחְקַר|it was ascertained|2Ch.4.18|a
הַפָּרֹכֶת|the curtain|2Ch.3.14|n
וּדְמוּת|and the likeness of|2Ch.4.3|n
בִּרְכָּיו|his knees|2Ch.6.13|n
תְּחִנָּה|supplication|2Ch.6.29|n
תְּחִנָּתָם|their supplication|2Ch.6.35|n
תְּחִנֹּתֵיהֶם|their supplications|2Ch.6.39|n
וְהַכֹּתָרוֹת|and the capitals|2Ch.4.12|n
כִּיּוֹרִים|lavers|2Ch.4.6|n
הַכִּיֹּרוֹת|the lavers|2Ch.4.14|n
כִּיּוֹר|a platform of|2Ch.6.13|n
וְהַמַּחְתּוֹת|and the fire pans|2Ch.4.22|n
סֹחֲרֵי|traders of|2Ch.1.16|o
וְקָו|and a measuring-line|2Ch.4.2|n
וּנְתַשְׁתִּים|and I will pluck them up|2Ch.7.20|a
וְהָעֲלִיּוֹת|and the upper rooms|2Ch.3.9|n
תִּמֹרִים|palm trees|2Ch.3.5|n
מַקִּיפִים|surrounding|2Ch.4.3|o
תַּחֲנוּנֵי|the supplications of|2Ch.6.21|n
וְהַגֹּבַהּ|and the height|2Ch.3.4|n
פֶּרַח|the blossom of|2Ch.4.5|n
שׁוֹשַׁנָּה|a lily|2Ch.4.5|n
וְהַפֶּרַח|and the blossom|2Ch.4.21|n
וּמָכוֹן|and a place|2Ch.6.2|n
בַּדְּבִיר|in the innermost room|2Ch.3.16|n
וְהַשְּׂבָכוֹת|and the networks|2Ch.4.12|n
הַשְּׂבָכוֹת|the networks|2Ch.4.13|n
לַשְּׂבָכָה|for the network|2Ch.4.13|n
וְהַגֻּלּוֹת|and the bowls|2Ch.4.12|n
בָּעֲרָפֶל|in thick darkness|2Ch.6.1|n
וְאָנַפְתָּ|and you will be angry|2Ch.6.36|a
מִפְּנִימָה|from within|2Ch.3.4|o
וַיְחַף|and he overlaid|2Ch.3.7|a
פִּתּוּחִים|engravings|2Ch.2.6|n
פִּתּוּחַ|engraving|2Ch.2.13|n
עֲצָרֶת|an assembly|2Ch.7.9|n
בְּצַלְאֵל|Betzalel|2Ch.1.5|p
לַחֹטְבִים|to the wood-cutters|2Ch.2.9|o
הַשְּׂמָאלִי|the north|2Ch.3.17|o
וְהָעֲזָרָה|and the precinct|2Ch.4.9|n
לָעֲזָרָה|for the precinct|2Ch.4.9|n
הָעֲזָרָה|the precinct|2Ch.6.13|n
וּבַבּוּץ|and in fine linen|2Ch.2.13|n
וּבוּץ|and fine linen|2Ch.3.14|n
הָרִצְפָה|the pavement|2Ch.7.3|n
וְשַׁרְשְׁרוֹת|and chains|2Ch.3.5|n
שַׁרְשְׁרוֹת|chains|2Ch.3.16|n
בַּשַּׁרְשְׁרוֹת|on the chains|2Ch.3.16|n
הַמִּזְלָגוֹת|the forks|2Ch.4.16|n
וְהַמַּדָּע|and the knowledge|2Ch.1.12|n
עָגוֹל|round|2Ch.4.2|o
וְהַמֶּלְקַחַיִם|and the tongs|2Ch.4.21|n
לַמְחַצְּרִים|to the trumpeters|2Ch.5.13|o
שִׁדָּפוֹן|blight|2Ch.6.28|n
וְיֵרָקוֹן|and mildew|2Ch.6.28|n
וְחָסִיל|and locust|2Ch.6.28|n
נְכָסִים|riches|2Ch.1.11|n
הַקֹּרוֹת|the beams|2Ch.3.7|n
וְעָבְיוֹ|and its thickness|2Ch.4.5|n
וְהַמְזַמְּרוֹת|and the snuffers|2Ch.4.22|n
זְבֻל|loftiness|2Ch.6.2|n
וַיַּחְנְכוּ|and they dedicated|2Ch.7.5|a
חָגָב|grasshopper|2Ch.7.13|n
לְמִסְמְרוֹת|of nails|2Ch.3.9|n
טֶפַח|a hand breadth|2Ch.4.5|n
יָדִיחוּ|they rinsed|2Ch.4.6|a
וְלִשְׁנִינָה|and into a taunt|2Ch.7.20|n`,
`וּשְׁאָר|and the rest of|2Ch.9.29|n
מַחְלְקוֹת|the divisions of|2Ch.8.14|n
הָרֹאֶה|the seer|2Ch.16.7|n
וְהַשּׁוֹעֲרִים|and the gatekeepers|2Ch.8.14|n
מִשְׁקַל|the weight of|2Ch.9.13|n
הַמְּצֻרוֹת|fortifications|2Ch.11.23|n
שָׁחוּט|beaten|2Ch.9.15|o
עֹל|a yoke|2Ch.10.11|n
הָאוּלָם|the porch|2Ch.8.12|n
בִּזָּה|plunder|2Ch.14.13|n
וּגְמַלִּים|and camels|2Ch.9.1|n
הִתְיַצְּבוּ|they took their stand|2Ch.11.13|a
מַכָּה|a striking|2Ch.13.17|n
מַעֲלוֹת|steps|2Ch.9.18|n
יִרְפּוּ|they drop|2Ch.15.7|a
וּמַרְכָּבוֹת|and chariots|2Ch.9.25|n
יִסַּר|he disciplined|2Ch.10.11|a
שָׁקְטָה|it was at peace|2Ch.13.23|a
עֻלֵּנוּ|our yoke|2Ch.10.4|n
עֻלְּכֶם|your yoke|2Ch.10.11|n
נִכְנְעוּ|they have humbled themselves|2Ch.12.7|a
מַלְכַּת|queen of|2Ch.9.3|o
בְּשָׂמִים|spices|2Ch.9.1|n
וּבְשָׂמִים|and spices|2Ch.9.9|n
לְהִתְיַחֵשׂ|for genealogical enrollment|2Ch.12.15|o
בַּשּׁוֹטִים|with whips|2Ch.10.11|n
וּמַלְבּוּשֵׁיהֶם|and their clothes|2Ch.9.4|n
הַמִּסְכְּנוֹת|storage|2Ch.8.4|n
מִסְכְּנוֹת|the stores of|2Ch.16.4|n
מַרְבִּית|the greatness of|2Ch.9.6|n
אָבֵל|Avel|2Ch.16.4|p
וַיִּכְעַס|and he was angry|2Ch.16.10|a
וַיְצַפֵּהוּ|and he overlaid it|2Ch.9.17|a
הַנֵּכָר|foreignness|2Ch.14.2|n
הַמַּצֵּבוֹת|the sacred pillars|2Ch.14.2|n
הַסֻּכּוֹת|booths|2Ch.8.13|n
חָלְיוֹ|his sickness|2Ch.16.12|n
סַמִּים|perfume|2Ch.13.11|n
הַתַּחְתּוֹן|lower|2Ch.8.5|o
וּמַעֲרֶכֶת|and the row of|2Ch.13.11|n
הַחַמָּנִים|the incense altars|2Ch.14.4|n
כַּשִּׁקְמִים|like the sycamores|2Ch.9.27|n
וְלַשְּׂעִירִים|and for the goats|2Ch.11.15|n
הַפָּרָשִׁים|the horsemen|2Ch.8.6|n
רְצוֹנָם|their will|2Ch.15.15|n
הִדַּחְתֶּם|you have driven out|2Ch.13.9|a
וְהָאֲחֲרוֹנִים|and latter|2Ch.9.29|o
וְהָאֲחַרוֹנִים|and latter|2Ch.12.15|o
נָגַף|he defeated|2Ch.13.15|a
וַיִּגְּפֵהוּ|and he struck him|2Ch.13.20|a
וַיִּגֹּף|and he defeated|2Ch.14.11|a
עָצַר|he retained|2Ch.13.20|a
בַּמִּשְׁכָּב|in the lying place|2Ch.16.14|n
וּמוֹשַׁב|and the seating of|2Ch.9.4|n
לְהָרִיעַ|to sound battle signal|2Ch.13.12|o
בְּהָרִיעַ|when sounded battle signal|2Ch.13.15|o
בְּמַחְלְקוֹתָם|by their divisions|2Ch.8.14|n
וּמְנוֹרַת|and the lampstand of|2Ch.13.11|n
הַכָּבֵד|heavy|2Ch.10.4|o
הִתְאַמֵּץ|he proved himself strong|2Ch.10.18|a
וַיִּפְשְׁעוּ|and they have rebelled|2Ch.10.19|a
וַיְאַמְּצוּ|and they strengthened|2Ch.11.17|a
וַיֶּאֶמְצוּ|and they were strong|2Ch.13.18|a
וּבְרִיחַ|and bar|2Ch.8.5|n
וּמֵעֻלּוֹ|and some of his yoke|2Ch.10.4|n
הָעֹל|the yoke|2Ch.10.9|n
וּבְרִיחִים|and bars|2Ch.14.6|n
חֶפְצָהּ|her desire|2Ch.9.12|n
וּנְבָלִים|and lyres|2Ch.9.11|n
לְעֹשֶׁר|to wealth|2Ch.9.22|n
לְנַסּוֹת|to put to test|2Ch.9.1|o
הַקָּשָׁה|hard|2Ch.10.4|o
נִכְנָעוּ|they had humbled themselves|2Ch.12.7|a
וּבְהִכָּנְעוֹ|and when he humbled himself|2Ch.12.12|o
הַתְּרוּעָה|the alarm|2Ch.13.12|n
וּבִתְרוּעָה|and with a shout|2Ch.15.14|n
וּמַלְכַּת|and queen of|2Ch.9.1|o
לְמַלְכַּת|to queen of|2Ch.9.12|o
וְלָעֲגָלִים|and for the calves|2Ch.11.15|n
עֶגְלֵי|the calves of|2Ch.13.8|n
לִמְאוּמָה|to anything|2Ch.9.20|n
וּמַאֲכַל|and the food of|2Ch.9.4|n
הַשְּׁבוּעָה|the oath|2Ch.15.15|n
כַּבֹּשֶׂם|like the spice|2Ch.9.9|n
וַחֲצֹצְרוֹת|and the trumpets of|2Ch.13.12|n
נֶעְלַם|it was concealed|2Ch.9.2|a
וּפַחוֹת|and the governors of|2Ch.9.14|n
הַשִּׁקּוּצִים|the detestable things|2Ch.15.8|n
הַשְּׁמוּעָה|the report|2Ch.9.6|n
הָרֹדִים|who ruled|2Ch.8.10|o
לְמָצוֹר|to fortification|2Ch.11.5|n
וַיִּמְרֹד|and he rebelled|2Ch.13.6|a
לְמַס|to forced labor|2Ch.8.8|n
הַמַּס|the forced labor|2Ch.10.18|n
מִכַּהֵן|from serving as kohanim|2Ch.11.14|o
הַצִּנָּה|the body shield|2Ch.9.15|n
צִנּוֹת|body shields|2Ch.11.12|n
נִשְׁעֲנוּ|they depended|2Ch.13.18|a
וַיְגַדַּע|and he cut down|2Ch.14.2|a
נִשְׁעַנּוּ|we depend|2Ch.14.10|a
בְּהִשָּׁעֶנְךָ|because depending you|2Ch.16.7|o
נִשְׁעַנְתָּ|you depended|2Ch.16.7|a
וּבְהִשָּׁעֶנְךָ|and because depending you|2Ch.16.8|o
וְהַסֹּחֲרִים|and the traders|2Ch.9.14|o
לְכָלָה|to complete destruction|2Ch.12.12|n
שָׁלִישָׁיו|his officers|2Ch.8.9|n
הַשָּׁבֻעוֹת|the weeks|2Ch.8.13|o
וַעֲלִיָּתוֹ|and his upper room|2Ch.9.4|n
הִזְנִיחָם|he had rejected them|2Ch.11.14|a
וּמַשְׁקָיו|and his cup-bearers|2Ch.9.4|n
מַשְׁקֵה|the drink of|2Ch.9.20|n
וַיְרַצֵּץ|and he crushed|2Ch.16.10|a
שֵׁמַע|the report of|2Ch.9.1|n
בְּחִידוֹת|by difficult matters|2Ch.9.1|n
וְכֻתְּתוּ|and they were crushed|2Ch.15.6|a
וּשְׂלָמוֹת|and garments|2Ch.9.24|n
וַיִּרְגְּמוּ|and they stoned|2Ch.10.18|a
וְרַךְ|and weak of|2Ch.13.7|o
וּפְרָדִים|and mules|2Ch.9.24|n
הֲמָמָם|he troubled them|2Ch.15.6|a
תָּא|the guardroom of|2Ch.12.11|n
וַיָּדֶק|and he crushed|2Ch.15.16|a
מְשֹׁטְטוֹת|roving about|2Ch.16.9|o
מְהוּמֹת|disturbances|2Ch.15.5|n
נֵשֶׁק|weaponry|2Ch.9.24|n
וַיְחַדֵּשׁ|and he renewed|2Ch.15.8|a
הֶעְמִיס|he loaded|2Ch.10.11|a
מְצוּרָה|fortification|2Ch.14.5|n
מִחְיָה|preservation|2Ch.14.12|n
נִסְכַּלְתָּ|you have acted foolishly|2Ch.16.9|a
מְרֻקָּחִים|mixed|2Ch.16.14|o
הַשָּׁבֶת|the sitting|2Ch.9.18|n
בָּעֲקְרַבִּים|with scorpions|2Ch.10.14|n
מִגְּבִירָה|from queen-mother|2Ch.15.16|n
וּמַעֲמַד|and the standing of|2Ch.9.4|n
הַמַּאְרָב|the ambush|2Ch.13.13|n
וְהַמַּאְרָב|and the ambush|2Ch.13.13|n
חֵשֶׁק|the desire of|2Ch.8.6|n
מִפְלָצֶת|an abominable image|2Ch.15.16|n
מִפְלַצְתָּהּ|her abominable image|2Ch.15.16|n
הַמַּהְפֶּכֶת|the stock|2Ch.16.10|n`,
`פַּחַד|the dread of|2Ch.17.10|n
שָׁלֵם|complete|2Ch.19.9|o
וַיִּשְׁבּוּ|and they took captive|2Ch.21.17|a
הַחֹזֶה|the seer|2Ch.19.2|n
נִקְהֲלוּ|they assembled|2Ch.20.26|a
הַבְּצֻרוֹת|fortified|2Ch.17.2|o
וַיִּקְשְׁרוּ|and they conspired|2Ch.24.21|a
מַשְׂאַת|the tax of|2Ch.24.6|n
לְמַשְׁחִית|to destruction|2Ch.20.23|n
תֵּחַתּוּ|you be dismayed|2Ch.20.15|a
חֹצְבִים|stone cutters|2Ch.24.12|o
הַשּׁוֹעֲרִים|the gatekeepers|2Ch.23.19|n
הַסִּפִּים|the thresholds|2Ch.23.4|n
אֶחְדָּל|I will desist|2Ch.18.5|a
מִתְחַבֵּא|hiding himself|2Ch.22.9|o
מֵעֶיךָ|your bowels|2Ch.21.15|n
מֵעָיו|his bowels|2Ch.21.19|n
הִתְחַפֵּשׂ|I will disguise myself|2Ch.18.29|o
בְּמַעֲלֵה|on the ascent of|2Ch.20.16|n
קֶשֶׁר|treason|2Ch.23.13|n
וּפְקִיד|and the officer of|2Ch.24.11|n
לַחַץ|oppression|2Ch.18.26|n
לְחַדֵּשׁ|to renew|2Ch.24.4|o
וּתְהִלָּה|and praise|2Ch.20.22|n
וְהָאַחֲרֹנִים|and latter|2Ch.20.34|o
וְדֶבֶר|and pestilence|2Ch.20.9|n
בַּמֶּרְכָּבָה|in the chariot|2Ch.18.34|n
טַפָּם|their little one|2Ch.20.13|n
וַתִּשְׁקֹט|and it was at peace|2Ch.20.30|a
מִדֵּי|as often as|2Ch.24.5|n
וּרְכוּשׁ|and property|2Ch.20.25|n
הָרְכוּשׁ|the property|2Ch.21.17|n
צוֹם|a fast|2Ch.20.3|n
שְׂרֵפָה|a burning|2Ch.21.19|n
נְצִיבִים|garrisons|2Ch.17.2|n
מְצֻרוֹת|fortifications|2Ch.21.3|n
אֲרוּכָה|repair|2Ch.24.13|n
וַיַּדַּח|and he thrust aside|2Ch.21.11|a
לְהַחֲרִים|to totally destroy|2Ch.20.23|o
וַיִּבְקָעוּהָ|and they broke into it|2Ch.21.17|a
וַיִּנָּגֵפוּ|and they were defeated|2Ch.20.22|a
נֹגֵף|about to strike|2Ch.21.14|o
נְגָפוֹ|he struck him|2Ch.21.18|a
לְגָרְשֵׁנוּ|to drive us out|2Ch.20.11|o
לַעְצֹר|to retain|2Ch.22.9|o
הַחֲנִיתִים|the spears|2Ch.23.9|n
וַיָּעִידוּ|and they warned|2Ch.24.19|a
הִתְקַשְּׁרוּ|they conspired|2Ch.24.25|a
הַמִּתְקַשְּׁרִים|the conspired|2Ch.24.26|o
לָבֹז|to plunder|2Ch.20.25|o
בֹּזְזִים|plundering|2Ch.20.25|o
סָרִיס|a court-official|2Ch.18.8|n
וַיִּתְּצֻהוּ|and they pulled it down|2Ch.23.17|a
מְאָרְבִים|ambushers|2Ch.20.22|o
וַיִּפְשַׁע|and it has rebelled|2Ch.21.10|a
תִּפְשַׁע|it rebelled|2Ch.21.10|a
שָׁקָטָה|it was at peace|2Ch.23.21|a
וַיְאַמְּצֻהוּ|and they strengthened it|2Ch.24.13|a
וַתִּגְנֹב|and she stole|2Ch.22.11|a
חֶדֶר|a room|2Ch.18.24|n
בְּחֶדֶר|in a room|2Ch.18.24|n
בַּחֲדַר|in the chamber of|2Ch.22.11|n
הַמִּבְצָר|fortification|2Ch.17.19|n
גֹּמְלִים|repaying|2Ch.20.11|o
לְשֹׁעֲרֵי|the gatekeepers of|2Ch.23.4|n
וְחָרָשִׁים|and craftsmen|2Ch.24.12|n
מָשַׁךְ|he drew|2Ch.18.33|a
תֶּאְשָׁמוּ|you will be guilty|2Ch.19.10|a
וַיִּגְבַּהּ|and it was high|2Ch.17.6|a
הִרְשִׁיעַ|he acted wickedly|2Ch.20.35|a
לְהַרְשִׁיעַ|to act wickedly|2Ch.22.3|o
וַיִּתְחַתֵּן|and he became son-in-law|2Ch.18.1|a
לְהֵחָבֵא|to hide yourself|2Ch.18.24|o
מֵינִקְתּוֹ|his suckling-nurse|2Ch.22.11|n
פְּקֻדֹּת|the oversight of|2Ch.23.18|n
אֶתְחַבַּר|he made an alliance|2Ch.20.35|a
וַיְחַבְּרֵהוּ|and he allied himself|2Ch.20.36|a
כְּהִתְחַבֶּרְךָ|as you making alliance|2Ch.20.37|o
הַמִּטּוֹת|the beds|2Ch.22.11|n
אֲפַתֶּנּוּ|I will deceive him|2Ch.18.20|a
תְּפַתֶּה|you will deceive|2Ch.18.21|a
פְּלֵיטָה|an escaped remnant|2Ch.20.24|n
רְכוּשֶׁךָ|your property|2Ch.21.14|n
הָאַדִּירִים|the nobles|2Ch.23.20|o
וַיִּזְקַן|and he became old|2Ch.24.15|a
מַגֵּפָה|a blow|2Ch.21.14|n
הַנֵּזֶר|the crown|2Ch.23.11|n
בָּחֳלָיִים|in sickness|2Ch.21.15|n
הַחֹלִי|the sickness|2Ch.21.15|n
לָחֳלִי|to a sickness|2Ch.21.18|n
וַיִּתְחַפֵּשׂ|and he disguised himself|2Ch.18.29|a
לְתֻמּוֹ|to his innocence|2Ch.18.33|n
וְהִזְהַרְתֶּם|and you will warn|2Ch.19.10|a
פְּגָרִים|corpses|2Ch.20.24|n
וּפְגָרִים|and corpses|2Ch.20.25|n
בַּמָּבוֹא|at the entrance|2Ch.23.13|n
הַלֶּחִי|the cheek|2Ch.18.23|n
שֹׂכְרִים|hiring|2Ch.24.12|o
וְהִקִּיפוּ|and they will surround|2Ch.23.7|a
בְּאַשְׁמָתָם|in their guilt|2Ch.24.18|n
וַיְסִיתֵהוּ|and he incited him|2Ch.18.2|a
וַיְסִיתֵם|and he lured them|2Ch.18.31|a
הַמִּתְנַדֵּב|who volunteered|2Ch.17.16|o
צְלָמָיו|its images|2Ch.23.17|n
הָעֲצַבִּים|the idols|2Ch.24.18|n
וַיִּרְגְּמֻהוּ|and they stoned him|2Ch.24.21|a
וַיִּקֹּד|and he bowed low|2Ch.20.18|a
וִיעָרוּ|so they may pour out|2Ch.24.11|o
מִיְּרֻשָּׁתְךָ|from your possession|2Ch.20.11|n
כִּשְׂרֵפַת|like the burning of|2Ch.21.19|n
תְּנַגַּח|you will gore|2Ch.18.10|a
הַכֶּלֶא|imprisonment|2Ch.18.26|n
הַשִּׁרְיָן|the body armor|2Ch.18.33|n
מִכְתָּב|a writing|2Ch.21.12|n
פָּטַר|he dismissed|2Ch.23.8|a
הַשְּׂמָאלִית|north|2Ch.23.10|o
הַשְּׁלָטִים|the shields|2Ch.23.9|n
בְּמַחֲלֵה|in the sickness of|2Ch.21.15|n
בְּסוֹף|at the end of|2Ch.20.16|n
לְהַדְרַת|to the adornment of|2Ch.20.21|n
בְּתַחֲלֻאִים|in diseases|2Ch.21.19|n
מַתְכֻּנְתּוֹ|its measurement|2Ch.24.13|n
בְּמִצְעַר|with the smallness of|2Ch.24.24|n
וּתְיָשִׁים|and male goats|2Ch.17.11|n
וְגָדֵל|and becoming great|2Ch.17.12|o
וּלְמִגְדָּנוֹת|and to excellent things|2Ch.21.3|n
הַשְּׂדֵרוֹת|the ranks|2Ch.23.14|n
לִתְקוּפַת|to the circuit of|2Ch.24.23|n`,
`הַפֶּסַח|the Pesach|2Ch.30.2|o
וְיוֹאֵל|and Yoel|2Ch.29.12|p
עָמְדָם|their place|2Ch.30.16|n
מַחְצְרִים|blowing a trumpet|2Ch.29.28|o
פֶּסַח|a Pesach|2Ch.30.1|o
מָעֲלוּ|they acted unfaithfully|2Ch.29.6|a
הַפִּנָּה|the corner|2Ch.26.9|n
הַמִּקְצוֹעַ|the buttress|2Ch.26.9|n
אִגְּרוֹת|letters|2Ch.30.1|n
הַמַּעֲרֶכֶת|the row|2Ch.29.18|n
לְשַׁמָּה|into a horror|2Ch.29.8|n
הַשִּׁבְיָה|the group of captives|2Ch.28.11|n
וְהָאַחֲרוֹנִים|and latter|2Ch.25.26|o
גָּבַהּ|it was haughty|2Ch.26.16|a
וְהַחֲצֹצְרוֹת|and the trumpets|2Ch.29.27|n
כֹּרִים|cors|2Ch.27.5|n
חֲדַל|cease|2Ch.25.16|a
וַיִּקְּדוּ|and they bowed low|2Ch.29.30|a
מַחֲשֶׁבֶת|the invention of|2Ch.26.15|n
מִגְדָּלִים|towers|2Ch.26.9|n
לִגְדוּד|to the troop of|2Ch.25.9|n
וְתוֹדוֹת|and thank-offerings|2Ch.29.31|n
וַיִּשְׂכֹּר|and he hired|2Ch.25.6|a
בְּמִצְחוֹ|on his forehead|2Ch.26.19|n
וַיְקַבְּלוּ|and they received|2Ch.29.16|a
הַחוֹחַ|the thornbush|2Ch.25.18|n
שִׁבְיָה|a group of captives|2Ch.28.5|n
וַיֶּחְדַּל|and he ceased|2Ch.25.16|a
בַּשְּׁבִי|in captivity|2Ch.29.9|n
וּמִגְדָּלִים|and towers|2Ch.27.4|n
וַיָּבֹזּוּ|and they plundered|2Ch.25.13|a
מַעַל|unfaithfulness|2Ch.28.19|a
הַפְּלֵיטָה|the escaped remnant|2Ch.30.6|n
אַשְׁמָה|guilt|2Ch.28.13|n
וּרְמָחִים|and spears|2Ch.26.14|n
בָּחֳרִי|in the heat of|2Ch.25.10|n
בְּזַעַף|in a rage|2Ch.28.9|n
וּצְפִירֵי|and the he-goats of|2Ch.29.21|n
נִדְחַף|he hurried himself|2Ch.26.20|a
בִּירָנִיּוֹת|fortresses|2Ch.27.4|n
שְׂעִירֵי|the goats of|2Ch.29.23|n
הַסֶּלַע|cliff|2Ch.25.12|n
הָצֵר|harassed|2Ch.28.22|o
וַיַּכְעֵס|and he provoked|2Ch.28.25|a
בַּחִצִּים|with arrows|2Ch.26.15|n
וְהָאֲחֲרֹנִים|and latter|2Ch.26.22|o
וַיִּנָּגֶף|and it was defeated|2Ch.25.22|a
הַנֵּרוֹת|the lamps|2Ch.29.7|n
הַפְּסָחִים|the passovers|2Ch.30.17|o
הַמִּגְדָּלִים|the towers|2Ch.26.15|n
וַיִּסְמְכוּ|and they laid|2Ch.29.23|a
שְׁבִיתֶם|you have taken captive|2Ch.28.11|a
בָּזְזוּ|they plundered|2Ch.28.8|a
פָּשְׁטוּ|they had made a raid|2Ch.28.18|a
לִרְחוֹב|to the open place of|2Ch.29.4|n
לְהַפְשִׁיט|to skin|2Ch.29.34|o
וַיַּבְדִּילֵם|and he separated them|2Ch.25.10|a
וַיַּבְהִלוּהוּ|and they hastened him|2Ch.26.20|a
נִכְלְמוּ|they were ashamed|2Ch.30.15|a
וַיִּמְעַל|and he acted unfaithfully|2Ch.26.16|a
מָעַלְתָּ|you have acted unfaithfully|2Ch.26.18|a
הִכְנִיעַ|he had humbled|2Ch.28.19|a
לִמְעוֹל|to act unfaithfully|2Ch.28.22|o
הַטֻּמְאָה|the uncleanness|2Ch.29.16|n
מַשְׂחִיקִים|laughing|2Ch.30.10|o
וְהַצָּרַעַת|and skin disease|2Ch.26.19|n
מִשְׁנֵה|the second of|2Ch.28.7|n
זֹרְקִים|sprinkling|2Ch.30.16|o
וּשְׂעוֹרִים|and barley|2Ch.27.5|n
לְאוּלָם|to the porch of|2Ch.29.17|n
עָרְפְּכֶם|your neck|2Ch.30.8|n
הַפִּנּוֹת|the corners|2Ch.26.15|n
הַנִּדָּה|the impurity|2Ch.29.5|n
מַסֵּכוֹת|molten images|2Ch.28.2|n
נְדִיב|the willing of|2Ch.29.31|n
לְעֶזְרָה|for help|2Ch.28.21|n
וַיַּחְצֹב|and he dug|2Ch.26.10|a
בְּפִתְאֹם|in suddenness|2Ch.29.36|o
וַיִּישַׁר|and it was pleasing|2Ch.30.4|a
וַיְכַבּוּ|and they extinguished|2Ch.29.7|a
וּבַמִּישׁוֹר|and in the plain|2Ch.26.10|n
קְלָעִים|slings|2Ch.26.14|n
הִזְנִיחַ|he had rejected|2Ch.29.19|a
וַתִּרְמֹס|and it trampled|2Ch.25.18|a
אֲשָׁמוֹת|guilt|2Ch.28.10|n
לְאַשְׁמַת|to the guilt of|2Ch.28.13|n
אַשְׁמָתֵינוּ|our guilt|2Ch.28.13|n
זָרְחָה|it arose|2Ch.26.19|a
וּמַלְעִגִים|and mocking|2Ch.30.10|o
לִמְעוֹן|to the dwelling of|2Ch.30.27|n
וּבַכַּרְמֶל|and in the orchards|2Ch.26.10|n
וְעֵדֶן|and Eden|2Ch.29.12|p
רֹמַח|spear|2Ch.25.5|n
תִּתְגָּרֶה|you will engage in strife|2Ch.25.19|a
הַקְּבוּרָה|grave|2Ch.26.23|n
לִכְבֹּשׁ|to subjugate|2Ch.28.10|o
וַיְקַצֵּץ|and he cut up|2Ch.28.24|a
נִגְזַר|he was cut off|2Ch.26.21|a
לִפְנִימָה|to within|2Ch.29.16|o
פְּנִימָה|within|2Ch.29.18|o
הַבִּזָּה|the plunder|2Ch.28.14|n
וַיְנַהֲלוּם|and they led them|2Ch.28.15|a
בָּאִגְּרוֹת|with letters|2Ch.30.6|n
וְשִׁרְיֹנוֹת|and body armor|2Ch.26.14|n
בַּשִּׁבְיָה|on the group of captives|2Ch.28.15|n
וַיְסֻכוּם|and they anointed them|2Ch.28.15|a
וַיַּנְעִלוּם|and they shod them|2Ch.28.15|a
הַתְּמָרִים|the palm trees|2Ch.28.15|n
אִכָּרִים|farmers|2Ch.26.10|n
וּבֶחֳרָשִׁים|and in the wooded areas|2Ch.27.4|n
לְזַעֲוָה|into a terror|2Ch.29.8|n
וְלִשְׁרֵקָה|and into a hissing|2Ch.29.8|n
וְכוֹבָעִים|and helmets|2Ch.26.14|n
וְכֹרְמִים|and vinedressers|2Ch.26.10|n
וַיִּזְעַף|and he was enraged|2Ch.26.19|a`,
`הָעֶלְיוֹן|upper|2Ch.32.30|o
דָּגָן|grain|2Ch.31.5|n
מָנוֹת|portions|2Ch.31.19|n
וְהַפְּסִלִים|and the idols|2Ch.33.19|n
הָעֲרֵמוֹת|the heaps|2Ch.31.7|n
אַרְמְנוֹתֶיהָ|its palaces|2Ch.36.19|n
וּמַעְשַׂר|and the tithe of|2Ch.31.5|n
לַפְּסָחִים|for the passovers|2Ch.35.7|o
וַיְנַתְּצוּ|and they pulled down|2Ch.31.1|a
חָמַל|he had compassion|2Ch.36.15|a
הַפָּסַח|the Pesach|2Ch.35.6|o
רְחוֹב|the open place of|2Ch.32.6|n
וְיִצְהָר|and fresh oil|2Ch.31.5|n
וַיִּכָּנַע|and he humbled himself|2Ch.32.26|a
נִכְנַע|he humbled himself|2Ch.33.23|a
וַתִּכָּנַע|and you humbled yourself|2Ch.34.27|a
מַעְשַׂר|a tithe of|2Ch.31.6|n
וְהַמַּסֵּכוֹת|and the molten images|2Ch.34.3|n
הַסֶּמֶל|sculpture|2Ch.33.7|n
בֶּאֱמוּנָתָם|in their faithfulness|2Ch.31.18|n
תִּירוֹשׁ|new wine|2Ch.31.5|n
הַסַּף|the threshold|2Ch.34.9|n
תְּחִנָּתוֹ|his supplication|2Ch.33.13|n
לְמַטָּה|downwards|2Ch.32.30|o
בְּמִכְתָּב|in writing|2Ch.36.22|n
הַנְּבִיאָה|the prophetess|2Ch.34.22|n
רָצְתָה|it has accepted|2Ch.36.21|a
וּדְבַשׁ|and honey|2Ch.31.5|n
לְהַכְעִיסוֹ|to provoke to anger him|2Ch.33.6|o
הַכְעִיסֵנִי|to provoke to anger me|2Ch.34.25|o
הֶחֱרִימוּ|they totally destroyed|2Ch.32.14|a
לְבִקְעָם|to break into them|2Ch.32.1|o
וַיֶּתַע|and he misled|2Ch.33.9|a
וּבְתוּלָה|and young woman|2Ch.36.17|n
כַּפֶּסַח|like the Pesach|2Ch.35.18|o
הַפְּרוּצָה|which was broken down|2Ch.32.5|o
הַמִּגְדָּלוֹת|the towers|2Ch.32.5|n
וַיִּסָּמְכוּ|and they supported themselves|2Ch.32.8|a
לְשָׁכוֹת|rooms|2Ch.31.11|n
וְנָגִיד|and officer|2Ch.32.21|n
נְגִידֵי|the officers of|2Ch.35.8|n
הַקֹּשְׁרִים|those had conspired|2Ch.33.25|o
וּבוֹזִים|and despising|2Ch.36.16|o
בַּחוּרֵיהֶם|their young men|2Ch.36.17|n
לְיִסּוֹד|to found|2Ch.31.7|o
מַפְשִׁיטִים|skinning|2Ch.35.11|o
בְּמַחְלְקוֹת|by divisions|2Ch.31.15|n
כְּמַחְלְקוֹתֵיהֶם|according to their divisions|2Ch.31.16|n
בְּמַחְלְקוֹתֵיהֶם|by their divisions|2Ch.31.17|n
לִתְבוּאַת|for the yield of|2Ch.32.28|n
נִתַּץ|he had pulled down|2Ch.33.3|a
וַיְנַתֵּץ|and he pulled down|2Ch.34.7|a
כְּמַחְלְקוֹתֵיכֶם|according to your divisions|2Ch.35.4|n
וְאִמְצוּ|and be courageous|2Ch.32.7|a
לְחָרֵף|to taunt|2Ch.32.17|o
וַיְאַמֵּץ|and he made hard|2Ch.36.13|a
וּלְבַהֲלָם|and to terrify them|2Ch.32.18|o
לְבַהֲלֵנִי|to I hurry|2Ch.35.21|o
מִתְאַבְּלִים|mourning|2Ch.35.24|o
וַעֲדָרִים|and flocks|2Ch.32.28|n
הַשּׁוֹעֵר|the gatekeeper|2Ch.31.14|n
לֶחָרָשִׁים|to the craftsmen|2Ch.34.11|n
וְשׁוֹעֲרִים|and gatekeepers|2Ch.34.13|n
וּמוֹפֵת|and a sign|2Ch.32.24|n
הַמּוֹפֵת|the sign|2Ch.32.31|n
לְנַסּוֹתוֹ|to put him to test|2Ch.32.31|o
הִכָּנְעוֹ|he humbled himself|2Ch.33.19|o
כְּהִכָּנַע|as had humbled himself|2Ch.33.23|o
לִמְעָל|to act unfaithfully|2Ch.36.14|o
בַּחֲזוֹן|in the vision of|2Ch.32.32|n
וַיִּזְרֹק|and he sprinkled|2Ch.34.4|a
בַּמִּשְׁנֶה|in the second district|2Ch.34.22|n
הָאָלוֹת|the curses|2Ch.34.24|n
וַיַּגְבִּיהֶהָ|and he made it high|2Ch.33.14|a
בַּסִּירוֹת|in pots|2Ch.35.13|n
עָרְפּוֹ|his neck|2Ch.36.13|n
וְהַמַּעֲשֵׂר|and the tithe|2Ch.31.12|n
וַיַּכְחֵד|and he annihilated|2Ch.32.21|a
הַשּׁוֹטֵף|which flowed|2Ch.32.4|o
בְּבֹשֶׁת|with the shame of|2Ch.32.21|n
וְלִבְשָׂמִים|and for spices|2Ch.32.27|n
וּמַעְלוֹ|and his unfaithfulness|2Ch.33.19|n
מֵרְכוּשׁ|from the property of|2Ch.35.7|n
וַיְבַשְּׁלוּ|and they cooked|2Ch.35.13|a
בִּשְּׁלוּ|they boiled|2Ch.35.13|a
וַיֶּקֶשׁ|and he made stiff|2Ch.36.13|a
וּלְקָרוֹת|and to make beams for|2Ch.34.11|o
לִנְדָבָה|to a freewill offering|2Ch.35.8|n
בְּמָצוֹר|in siege|2Ch.32.10|n
וַיַּישְּׁרֵם|and he directed them|2Ch.32.30|a
חִיצוֹנָה|outer|2Ch.33.14|o
מָרָד|he rebelled|2Ch.36.13|a
הַמַּעְיָנוֹת|the springs|2Ch.32.4|n
הַפְּסִילִים|the idols|2Ch.33.22|n
וַיְגַדְּעוּ|and they cut down|2Ch.31.1|a
גִּדַּע|he cut down|2Ch.34.7|a
וַיַּתִּיכוּ|and they have poured out|2Ch.34.17|a
נִתְּכָה|it has been poured out|2Ch.34.21|a
וְתִתַּךְ|so it may pour forth|2Ch.34.25|o
חֶמְדַּת|the preciousness of|2Ch.36.10|n
וַיֵּעָתֶר|and he was entreated|2Ch.33.13|a
וְהֵעָתֶר|and being entreated|2Ch.33.19|o
כִּגְמֻל|according to benefit|2Ch.32.25|n
מַסִּית|misleading|2Ch.32.11|o
יַסִּית|he mislead|2Ch.32.15|a
בְּקִינוֹתֵיהֶם|in their lamentations|2Ch.35.25|n
הַקִּינוֹת|the lamentations|2Ch.35.25|n
מְעוֹנוֹ|his dwelling place|2Ch.36.15|n
וּבְצָמָא|and by thirst|2Ch.32.11|n
בְּגֹבַהּ|in the haughtiness of|2Ch.32.26|n
אוֹב|necromancer|2Ch.33.6|n
הַחֹזִים|the seers|2Ch.33.18|n
כִּתַּת|he crushed|2Ch.34.7|a
חוֹזֵה|the seer of|2Ch.35.15|n
עֵדֶן|Eden|2Ch.31.15|p
יַשִּׁיא|he deceive|2Ch.32.15|a
לִסְתּוֹם|to stop up|2Ch.32.3|o
וַיִּסְתְּמוּ|and they stopped up|2Ch.32.4|a
סָתַם|he stopped up|2Ch.32.30|a
פְּקִידִים|overseers|2Ch.31.13|n
וְהֵדַק|and he pulverized|2Ch.34.4|a
לְהֵדַק|to pulverize|2Ch.34.7|o
מַחֲמַדֶּיהָ|its preciousness|2Ch.36.19|n
בַּחֹחִים|with hooks|2Ch.33.11|n
עֲרֵמוֹת|heaps|2Ch.31.6|n
וְעוֹנֵן|and he practiced soothsaying|2Ch.33.6|a
וְנִחֵשׁ|and he practiced divination|2Ch.33.6|a
וְיִדְּעוֹנִי|and soothsayer|2Ch.33.6|n
וַיְנַהֲלֵם|and he led them|2Ch.32.22|a
עָמְדוֹ|his place|2Ch.34.31|n
וּבְמִכְתַּב|and by the writing of|2Ch.35.4|n
וַיַּעֲנֹשׁ|and he imposed a fine on|2Ch.36.3|a
וּמְנָת|and the portion of|2Ch.31.3|n
שֶׁלַח|weapon|2Ch.32.5|n
וְהַחַמָּנִים|and the incense altars|2Ch.34.4|n
וּבַדְּוָדִים|and in kettles|2Ch.35.13|n
וַיְקוֹנֵן|and he made a lament|2Ch.35.25|a
וְלִתְשׁוּבַת|and to the return of|2Ch.36.10|n
וּמִסְכְּנוֹת|and storehouses|2Ch.32.28|n
וְכִשֵּׁף|and he practiced sorcery|2Ch.33.6|a
בְּמִפְקַד|by the appointment of|2Ch.31.13|n
הַסַּבָּלִים|the burden bearers|2Ch.34.13|n
וּמִגְדָּנוֹת|and excellent things|2Ch.32.23|n`
];
const ketuvimPhrases = [
`יָשֶׁת חֹשֶׁךְ סִתְרוֹ|2|he made/darkness/his covering|Psa.18.12
וַתִּגְעַשׁ וַתִּרְעַשׁ הָאָרֶץ|1|and it shook/and it quaked/the earth|Psa.18.8
וְעָלֵהוּ לֹא יִבּוֹל|2|and its leafage/not/it withers|Psa.1.3
הַנּוֹתֵן נְקָמוֹת לִי|1|the has given/vengeance/to me|Psa.18.48
נֶגְדּוֹ עָבָיו עָבְרוּ|1|before him/his dark clouds/they passed on|Psa.18.13
יֶאֱרֹב בַּמִּסְתָּר כְּאַרְיֵה בְסֻכֹּה|1|he lies in wait/in hiding place/like a lion/in its lair|Psa.10.9
וַיֵּרָאוּ אֲפִיקֵי מַיִם|1|and they appeared/the channels of/water|Psa.18.16
וַתְּאַזְּרֵנִי חַיִל לַמִּלְחָמָה|0|and you girded me/strength/for the battle|Psa.18.40
כִּי אִם כַּמֹּץ|2|that/except/like the chaff|Psa.1.4
עַל מֶה נִאֵץ|2|concerning/what/he has spurned|Psa.10.13
אִם לֹא יָשׁוּב חַרְבּוֹ יִלְטוֹשׁ|4|if/not/anyone will repent/his sword/he will sharpen|Psa.7.13
צִפּוֹר שָׁמַיִם וּדְגֵי הַיָּם|0|the bird of/heavens/and the fish of/the sea|Psa.8.9
בְּנֵי נֵכָר יִבֹּלוּ|2|sons of/foreignness/they wither|Psa.18.46
כָּל תְּהִלָּתֶיךָ בְּשַׁעֲרֵי בַת צִיּוֹן|1|all/your praises/in the gates of/the daughter of/Tziyon|Psa.9.15
בְּצֶדֶק אֶחֱזֶה פָנֶיךָ|1|in righteousness/I will see/your face|Psa.17.15
נָתַתָּה לִּי עֹרֶף|2|you gave/to me/neck|Psa.18.41
עִם חָסִיד תִּתְחַסָּד|2|with/a faithful/you show yourself faithful|Psa.18.26
לֹא אִירָא מֵרִבְבוֹת עָם|2|not/I will be afraid/from ten thousands of/people|Psa.3.7
יָגוֹן בִּלְבָבִי יוֹמָם|0|sorrow/in my heart/by day|Psa.13.3
וּמוֹסְדֵי הָרִים יִרְגָּזוּ|2|and the foundations of/mountains/they trembled|Psa.18.8`,
`מִקְצֵה הַשָּׁמַיִם מוֹצָאוֹ|2|from the end of/the heavens/its going forth|Psa.19.7
לַמְנַצֵּחַ עַל אַיֶּלֶת הַשַּׁחַר|2|to the choirmaster/on/the doe of/the dawn|Psa.22.1
כָּל עַצְמוֹתָי הָיָה לִבִּי כַּדּוֹנָג|4|all/my bones/it has become/my heart/like wax|Psa.22.15
תַּאֲוַת לִבּוֹ נָתַתָּה לּוֹ|0|the desire of/his heart/you have given/to him|Psa.21.3
יַנְחֵנִי בְמַעְגְּלֵי צֶדֶק|1|he guides me/in the tracks of/righteousness|Psa.23.3
רְאֵה עָנְיִי וַעֲמָלִי|2|consider/my affliction/and my trouble|Psa.25.18
הִבִּיטוּ אֵלָיו וְנָהָרוּ|2|people look/to him/and they are radiant|Psa.34.6
כְּחָתָן יֹצֵא מֵחֻפָּתוֹ|0|like a bridegroom/going forth/from his chamber|Psa.19.6
מַה יָּגֶל מְאֹד|1|how/he exults/exceedingly|Psa.21.2
וּלְשׁוֹנִי תֶּהְגֶּה צִדְקֶךָ|1|and my tongue/it will utter/your righteousness|Psa.35.28
וּבִקְצֵה תֵבֵל מִלֵּיהֶם|2|and at the end of/world/their words|Psa.19.5
כָּל הַיּוֹם תְּהִלָּתֶךָ|2|all/the day/your praise|Psa.35.28
בְּכָל הָאָרֶץ יָצָא קַוָּם|3|in all/the earth/it has gone out/their line|Psa.19.5
דַּרְכֶּךָ וּנְחֵנִי בְּאֹרַח מִישׁוֹר|3|your way/and lead me/in a path of/level ground|Psa.27.11
הָעִירָה וְהָקִיצָה לְמִשְׁפָּטִי|1|wake up/and awake/for my judgment|Psa.35.23
שֶׁקֶר הַסּוּס לִתְשׁוּעָה|2|a vain hope/horse/for victory|Psa.33.17
מִזְמוֹר שִׁיר חֲנֻכַּת|0|a psalm/the song of/the dedication of|Psa.30.1
כִּי הֶחֱרַשְׁתִּי בָּלוּ עֲצָמָי|2|if/I kept silent/they became worn out/my bones|Psa.32.3
עִנֵּיתִי בַצּוֹם נַפְשִׁי|1|I humbled/with fasting/my self|Psa.35.13
בְּחַסְדֶּךָ אֲשֶׁר רָאִיתָ אֶת עָנְיִי|4|in your kindness/that/you saw/·/my affliction|Psa.31.8`,
`זֶה דַרְכָּם כֵּסֶל לָמוֹ|2|this/their way/stupidity/to them|Psa.49.14
תִּתְּנֵנוּ כְּצֹאן מַאֲכָל|2|you have made us/like the sheep of/food|Psa.44.12
דְּבַר בְּלִיַּעַל יָצוּק בּוֹ|1|a thing of/worthlessness/poured out/on him|Psa.41.9
כִּי אֶעֱבֹר בַּסָּךְ אֶדַּדֵּם|2|that/I passed on/with the crowd/I led them|Psa.42.5
תְּשִׁיבֵנוּ אָחוֹר מִנִּי צָר|1|you have made turn us back/backwards/from/opponent|Psa.44.11
יִפְדֶּה נַפְשִׁי מִיַּד שְׁאוֹל|0|he will redeem/my life/from the hand of/the grave|Psa.49.16
לֹא כִחַדְתִּי חַסְדְּךָ וַאֲמִתְּךָ|1|not/I have hidden/your kindness/and your faithfulness|Psa.40.11
לֹא תִכְלָא רַחֲמֶיךָ מִמֶּנִּי|2|not/you will withhold/your compassion/from me|Psa.40.12
נֶאֱלַמְתִּי לֹא אֶפְתַּח פִּי|0|I am dumb/not/I open/my mouth|Psa.39.10
וְחֶלְדִּי כְאַיִן נֶגְדֶּךָ|0|and my lifespan/like nothing/before you|Psa.39.6
וַהֲדָרְךָ צְלַח רְכַב|0|and your majesty/prosper/ride forth|Psa.45.5
אַךְ הֶבֶל יֶהֱמָיוּן|2|only/vanity/people are in turmoil|Psa.39.7
סֹבּוּ צִיּוֹן וְהַקִּיפוּהָ|2|go around/Tziyon/and go round it|Psa.48.13
תִּמְכֹּר עַמְּךָ בְלֹא הוֹן|3|you have sold/your people/for not/wealth|Psa.44.13
אָדָם בִּיקָר וְלֹא יָבִין|1|humankind/with honor/and not/he understands|Psa.49.21
רָחַשׁ לִבִּי דָּבָר טוֹב|0|it is aroused/my heart/a word/good|Psa.45.2
מֹר וַאֲהָלוֹת קְצִיעוֹת כָּל בִּגְדֹתֶיךָ|2|myrrh/and aloes/cassia/all/your clothes|Psa.45.9
יִסְעָדֶנּוּ עַל עֶרֶשׂ דְּוָי|3|he will sustain him/on/a couch of/illness|Psa.41.4
יֶהֱמוּ יֶחְמְרוּ מֵימָיו|1|they will roar/they will foam/its waters|Psa.46.4
אָזְנַיִם כָּרִיתָ לִּי|1|ears/you dug/for me|Psa.40.7`,
`מוֹאָב סִיר רַחְצִי|1|Moav/the pot of/my washing|Psa.60.10
אֲשֶׁר יַחְדָּו נַמְתִּיק סוֹד|2|who/together/we made sweet/counsel|Psa.55.15
תְּחַטְּאֵנִי בְאֵזוֹב וְאֶטְהָר|1|you will cleanse from sin me/with hyssop/so I may be pure|Psa.51.9
יְסַפְּרוּ לִטְמוֹן מוֹקְשִׁים|2|they speak/to hide/snares|Psa.64.6
אֲשַׁחֲרֶךָּ צָמְאָה לְךָ נַפְשִׁי|0|I am seeking earnestly you/it is thirsty/for you/my self|Psa.63.2
עָלִיתָ לַמָּרוֹם שָׁבִיתָ שֶּׁבִי|1|you went up/to the height/you took captive/captive|Psa.68.19
יָשׁוּבוּ לָעֶרֶב יֶהֱמוּ כַכָּלֶב|2|they return/to evening/they growl/like dog|Psa.59.7
הַוּוֹת תַּחְשֹׁב לְשׁוֹנֶךָ|0|destruction/it plots/your tongue|Psa.52.4
לַמְנַצֵּחַ שִׁיר מִזְמוֹר|2|to the choirmaster/a song/a psalm|Psa.66.1
תַּמְנוּ חֵפֶשׂ מְחֻפָּשׂ|1|we have finished/a plot/plotted|Psa.64.7
וַעֲמָקִים יַעַטְפוּ בָר|1|and valleys/they cover themselves/grain|Psa.65.14
לַמְנַצֵּחַ עַל נְגִינַת לְדָוִד|2|to the choirmaster/on/a stringed instrument/of David|Psa.61.1
הִנֵּה אַרְחִיק נְדֹד|1|here/I want to be far away/to flee|Psa.55.8
בְּדָם לְשׁוֹן כְּלָבֶיךָ|2|in blood/the tongue of/your dogs|Psa.68.24
הַסְתֵּר פָּנֶיךָ מֵחֲטָאָי|2|hide/your face/from my sins|Psa.51.11
דְּבַר שְׂפָתֵימוֹ וְיִלָּכְדוּ בִגְאוֹנָם|3|the word of/their lips/and let them be caught/in their pride|Psa.59.13
מָעוּזּוֹ וַיִּבְטַח בְּרֹב עָשְׁרוֹ|0|his refuge/and he trusted/in the greatness of/his rich|Psa.52.9
כְּמוֹ פֶתֶן חֵרֵשׁ|1|like/a cobra/deaf|Psa.58.5
יִרְעֲפוּ נְאוֹת מִדְבָּר|1|they drip/the pastures of/wilderness|Psa.65.13
רִבֹּתַיִם אַלְפֵי שִׁנְאָן|2|twice ten thousand/the thousands of/repetition|Psa.68.18`,
`יִפְרַח בְּיָמָיו צַדִּיק|0|he will flourish/in his days/righteous|Psa.72.7
וַיִּתֵּן לֶחָסִיל יְבוּלָם|2|and he gave/to the locust/their produce|Psa.78.46
בַּחוּרָיו אָכְלָה אֵשׁ|0|its young men/it consumed/fire|Psa.78.63
וְזֶרַע עֲבָדָיו יִנְחָלוּהָ|2|and the offspring of/his servants/they will inherit it|Psa.69.37
וַיִּתְּנוּ בְּבָרוּתִי רֹאשׁ|1|and they put/in my food/poison|Psa.69.22
בַּעֲמַל אֱנוֹשׁ אֵינֵמוֹ|0|in the trouble of/humankind/they not|Psa.73.5
וַיְצַו שְׁחָקִים מִמָּעַל|1|and he commanded/clouds/above|Psa.78.23
וּשְׁבִילְךָ בְּמַיִם רַבִּים|0|and your path/in waters/many|Psa.77.20
כַּמָּה יַמְרוּהוּ בַמִּדְבָּר|1|how often/they rebelled against him/in the wilderness|Psa.78.40
פַּלְּטֵנִי מִיַּד רָשָׁע|0|deliver me/from the hand of/wicked|Psa.71.4
וַיִּתְעַבָּר וְאֵשׁ נִשְּׂקָה בְיַעֲקֹב|2|and he was furious/and fire/it was kindled/in Yaakov|Psa.78.21
הֵאִירוּ בְרָקִים תֵּבֵל|2|they lit up/lightning flashes/world|Psa.77.19
יָמִיקוּ וִידַבְּרוּ בְרָע עֹשֶׁק|3|they mock/and they may speak/with evil/oppression|Psa.73.8
זֹרְמוּ מַיִם עָבוֹת|0|they poured forth/water/clouds|Psa.77.18
אֶפְתְּחָה בְמָשָׁל פִּי|1|I will open/in a parable/my mouth|Psa.78.2
וַיַּךְ צָרָיו אָחוֹר|2|and he struck/his opponents/backwards|Psa.78.66
וְעַתָּה פִּתּוּחֶיהָ יָּחַד|1|and now/its engravings/altogether|Psa.74.6
וַיַּמְטֵר עֲלֵיהֶם כֶּעָפָר שְׁאֵר|0|and he rained down/on them/like dust/meat|Psa.78.27
וָאֶבְכֶּה בַצּוֹם נַפְשִׁי|1|and I wept/with fasting/my self|Psa.69.11
מִשָּׁמַיִם הִשְׁמַעְתָּ דִּין|2|from heaven/you proclaimed/judgment|Psa.76.9`,
`גֶּפֶן מִמִּצְרַיִם תַּסִּיעַ|0|a vine/from Egypt/you uprooted|Psa.80.9
עָלַי עָבְרוּ חֲרוֹנֶיךָ|2|me over/they have passed/your anger|Psa.88.17
אֶבְחָנְךָ עַל מֵי|0|I tested you/at/the waters of|Psa.81.8
יְכַרְסְמֶנָּה חֲזִיר מִיָּעַר|0|it eats it away/wild boar/from forest|Psa.80.14
לֹא תְאֻנֶּה אֵלֶיךָ רָעָה|1|not/it will happen/to you/harm|Psa.91.10
עַל שַׁחַל וָפֶתֶן תִּדְרֹךְ|2|on/a lion/and a cobra/you will tread|Psa.91.13
לָמָּה פָּרַצְתָּ גְדֵרֶיהָ|1|why/you have broken down/its walls|Psa.80.13
וַתָּרֶם כִּרְאֵים קַרְנִי|1|and you have raised up/like a wild ox/my horn|Psa.92.11
אִם לְדָוִד אֲכַזֵּב|2|if/to David/I will lie|Psa.89.36
וָאֲשַׁלְּחֵהוּ בִּשְׁרִירוּת לִבָּם|1|and I gave it over/in the stubbornness of/their heart|Psa.81.13
כְּגֶבֶר אֵין אֱיָל|2|like a man/there not/strength|Psa.88.5
כְּיוֹם אֶתְמוֹל כִּי יַעֲבֹר|1|like a day of/yesterday/that/it passes|Psa.90.4
שִׁפְטוּ דַל וְיָתוֹם|2|give judgment for/poor/and fatherless|Psa.82.3
וְשַׂמְתִּי לָעַד זַרְעוֹ|1|and I will establish/for ever/his offspring|Psa.89.30
לְהִשָּׁמְדָם עֲדֵי עַד|1|to they be destroyed/until/perpetuity|Psa.92.8
אֱמֶת מֵאֶרֶץ תִּצְמָח|2|faithfulness/from earth/it springs up|Psa.85.12
אַף זְרוֹעִי תְאַמְּצֶנּוּ|2|also/my arm/it will strengthen him|Psa.89.22
גַּם אַשּׁוּר נִלְוָה עִמָּם|2|also/Ashur/it has joined itself/with them|Psa.83.9
שְׂאוּ זִמְרָה וּתְנוּ תֹף|1|lift up/music/and beat/a tambourine|Psa.81.3
לַמְנַצֵּחַ לִבְנֵי קֹרַח מִזְמוֹר|3|to the choirmaster/of sons of/Korach/a psalm|Psa.85.1`,
`וַיִּתֵּן לָהֶם שֶׁאֱלָתָם|2|and he gave/to them/their petition|Psa.106.15
אַתָּה תָקוּם תְּרַחֵם צִיּוֹן|2|you/you will arise/you will have compassion on/Tziyon|Psa.102.14
בְּכָל מְקֹמוֹת מֶמְשַׁלְתּוֹ|2|in all/the places of/his dominion|Psa.103.22
נָתַן גִּשְׁמֵיהֶם בָּרָד|1|he made/their rains/hail|Psa.105.32
תְּהוֹם כַּלְּבוּשׁ כִּסִּיתוֹ|1|deep/like clothing/you covered it|Psa.104.6
כָּל עֲצֵי יָעַר|2|all/the trees of/forest|Psa.96.12
לֹא כַחֲטָאֵינוּ עָשָׂה לָנוּ|1|not/according to our sins/he has done/to us|Psa.103.10
אֶתְהַלֵּךְ בְּתָם לְבָבִי|1|I will walk about/in the integrity of/my heart|Psa.101.2
תְּפִלָּה לְעָנִי כִי יַעֲטֹף|3|a prayer/of an afflicted/if/he grows faint|Psa.102.1
לְבֵיתְךָ נַאֲוָה קֹדֶשׁ|1|to your house/it is befitting/holiness|Psa.93.5
יִרְעַם הַיָּם וּמְלֹאוֹ|2|let it thunder/the sea/and what fills it|Psa.98.7
אַדִּירִים מִשְׁבְּרֵי יָם|1|majestic/the breakers of/sea|Psa.93.4
וַיֹּאכַל כָּל עֵשֶׂב בְּאַרְצָם|2|and it ate/all/vegetation/in their land|Psa.105.35
וְעֵשֶׂב לַעֲבֹדַת הָאָדָם|0|and vegetation/for the labor of/humankind|Psa.104.14
אָמַר וַיָּבֹא אַרְבֶּה|2|he spoke/and it came/locust|Psa.105.34
תְּשַׁלַּח רוּחֲךָ יִבָּרֵאוּן|2|you send forth/your spirit/they are created|Psa.104.30
אִם אָמַרְתִּי מָטָה רַגְלִי|2|if/I said/it has slipped/my foot|Psa.94.18
גַּם רָאוּ פָעֳלִי|2|also/they had seen/my work|Psa.95.9
וַיִּתֵּן אוֹתָם לְרַחֲמִים|2|and he made/them/into compassion|Psa.106.46
עִנּוּ בַכֶּבֶל רַגְלוֹ|1|they afflicted/with shackle/his foot|Psa.105.18`,
`לְךָ אֶזְבַּח זֶבַח תּוֹדָה|3|to you/I will sacrifice/a sacrifice of/thanksgiving|Psa.116.17
וַיַּעֲמֵד רוּחַ סְעָרָה|2|and he appointed/a wind of/a storm|Psa.107.25
וּמְצָרֵי שְׁאוֹל מְצָאוּנִי|0|and the distresses of/the grave/they found me|Psa.116.3
הֶהָרִים רָקְדוּ כְאֵילִים|1|the mountains/they skipped about/like rams|Psa.114.4
טֶרֶף נָתַן לִירֵאָיו|0|food/he gives/to fearing him|Psa.111.5
זָרַח בַּחֹשֶׁךְ אוֹר לַיְשָׁרִים|0|it rises/in the darkness/light/for the upright|Psa.112.4
בְּתֹהוּ לֹא דָרֶךְ|0|in a wasteland/not/a way|Psa.107.40
אֶרֶץ פְּרִי לִמְלֵחָה|2|a land of/fruit/into saltiness|Psa.107.34
עַל אֱדוֹם אַשְׁלִיךְ נַעֲלִי|3|over/Edom/I throw/my sandal|Psa.108.10
מִשְּׁמוּעָה רָעָה לֹא יִירָא|0|from new/bad/not/he will be afraid|Psa.112.7
סְמוּכִים לָעַד לְעוֹלָם|1|sustained/for ever/for ever|Psa.111.8
יָחוֹגּוּ וְיָנוּעוּ כַּשִּׁכּוֹר|0|they staggered/and they may trembled/like drunkard|Psa.107.27
הוֹן וָעֹשֶׁר בְּבֵיתוֹ|1|wealth/and rich/in his house|Psa.112.3
אֶת רַגְלִי מִדֶּחִי|2|·/my foot/from stumbling|Psa.116.8
וְיִזְבְּחוּ זִבְחֵי תוֹדָה|2|and let them sacrifice/the sacrifices of/thanksgiving|Psa.107.22
עֲצַבֵּיהֶם כֶּסֶף וְזָהָב|0|their idols/silver/and gold|Psa.115.4
כָּל אֹכֶל תְּתַעֵב נַפְשָׁם|2|all/food/it loathed/their throat|Psa.107.18
לַמְנַצֵּחַ לְדָוִד מִזְמוֹר|2|to the choirmaster/of David/a psalm|Psa.109.1
דֹּעֲכוּ כְּאֵשׁ קוֹצִים|0|they were extinguished/like a fire of/thorns|Psa.118.12
הַהֹפְכִי הַצּוּר אֲגַם מָיִם|2|who turned/the rock/a pool of/water|Psa.114.8`,
`אַתָּה צִוִּיתָה פִקֻּדֶיךָ|2|you/you have commanded/your precepts|Psa.119.4
לוּלֵי תוֹרָתְךָ שַׁעֲשֻׁעָי|2|if not/your law/my delight|Psa.119.92
סִתְרִי וּמָגִנִּי אָתָּה|0|my hiding place/and my shield/you|Psa.119.114
רְאֵה כִּי פִקּוּדֶיךָ אָהָבְתִּי|2|see/that/your precepts/I love|Psa.119.159
גַּל מֵעָלַי חֶרְפָּה וָבוּז|3|roll away/from on me/reproach/and contempt|Psa.119.22
שָׁמְרָה נַפְשִׁי עֵדֹתֶיךָ|2|it keeps/my self/your testimonies|Psa.119.167
הַדְרִיכֵנִי בִּנְתִיב מִצְוֹתֶיךָ|1|lead me/in the path of/your commandments|Psa.119.35
גָּרְסָה נַפְשִׁי לְתַאֲבָה|0|it is crushed/my self/for longing|Psa.119.20
קִדַּמְתִּי בַנֶּשֶׁף וָאֲשַׁוֵּעָה|0|I am early/in the twilight/and I cried for help|Psa.119.147
הָקֵם לְעַבְדְּךָ אִמְרָתֶךָ|2|fulfill/to your servant/your word|Psa.119.38
בַּמֶּה יְזַכֶּה נַּעַר אֶת אָרְחוֹ|1|how/he will keep pure/a youth/·/his path|Psa.119.9
כְּעַל כָּל הוֹן|2|as on/all/wealth|Psa.119.14
זֹאת נֶחָמָתִי בְעָנְיִי|2|this/my comfort/in my affliction|Psa.119.50
חֶבְלֵי רְשָׁעִים עִוְּדֻנִי|2|the ropes of/wicked/they have surrounded me|Psa.119.61
לְכָל תִּכְלָה רָאִיתִי קֵץ|1|to all/perfection/I have seen/an end|Psa.119.96
מַה נִּמְלְצוּ לְחִכִּי אִמְרָתֶךָ|1|how/they are smooth/to my palate/your word|Psa.119.103
סָמַר מִפַּחְדְּךָ בְשָׂרִי|1|it trembles/from dread of you/my flesh|Psa.119.120
חַשְׁתִּי וְלֹא הִתְמַהְמָהְתִּי|0|I have made haste/and not/I have delayed|Psa.119.60
טָפְלוּ עָלַי שֶׁקֶר זֵדִים|0|they have smeared/on me/falsehood/arrogant|Psa.119.69
בְּכָל לֵב אֱצֹּר פִּקּוּדֶיךָ|3|with all/heart/I observe/your precepts|Psa.119.69`,
`מוֹנֶה מִסְפָּר לַכּוֹכָבִים|2|counting/number/of the stars|Psa.147.4
אָדָם לַהֶבֶל דָּמָה|2|humankind/to breath/he is like|Psa.144.4
וְאֶת שַׁוְעָתָם יִשְׁמַע|1|·/their cry for help/he hears|Psa.145.19
וְכֹהֲנֶיהָ אַלְבִּישׁ יֶשַׁע|2|and its kohanim/I will clothe/salvation|Psa.132.16
הָגִיתִי בְכָל פָּעֳלֶךָ|0|I have meditated/on every/your deed|Psa.143.5
לְעֹשֵׂה הַשָּׁמַיִם בִּתְבוּנָה|2|to made/the heavens/by understanding|Psa.136.5
עֲצַבֵּי הַגּוֹיִם כֶּסֶף וְזָהָב|0|the idols of/the nations/silver/and gold|Psa.135.15
אִם לֹא שִׁוִּיתִי וְדוֹמַמְתִּי|2|if/not/I have made still/and I have made quiet|Psa.131.2
הַלְלוּהוּ בְתֹף וּמָחוֹל|1|praise him/with tambourine/and dancing|Psa.150.4
אָרְחִי וְרִבְעִי זֵרִיתָ|2|I traveling/and my lying down/you sift|Psa.139.3
וְכָל דְּרָכַי הִסְכַּנְתָּה|2|and all/my ways/you know intimately|Psa.139.3
אִם אֶסַּק שָׁמַיִם שָׁם אָתָּה|1|if/I will ascend/heavens/there/you|Psa.139.8
מְזָוֵינוּ מְלֵאִים מְפִיקִים מִזַּן|0|our granaries/full/providing/from kind|Psa.144.13
אֶסְפְּרֵם מֵחוֹל יִרְבּוּן|1|I will count them/more than sand/they will be numerous|Psa.139.18
גֶּחָלִים בָּאֵשׁ יַפִּלֵם|0|burning coals/in the fire/let someone make fall them|Psa.140.11
צֵידָהּ בָּרֵךְ אֲבָרֵךְ|0|its provision/certainly/I will bless|Psa.132.15
זִכְרְךָ לְדֹר וָדֹר|0|your remembrance/to a generation/and a generation|Psa.135.13
כְּהַר צִיּוֹן לֹא יִמּוֹט|3|like the mountain of/Tziyon/not/it will be shaken|Psa.125.1
אֲזַי חַיִּים בְּלָעוּנוּ|2|then/alive/they had swallowed us up|Psa.124.3
הַמְכַסֶּה שָׁמַיִם בְּעָבִים|2|who covers/heavens/with clouds|Psa.147.8`,
`לְהָבִין מָשָׁל וּמְלִיצָה|1|to understand/a proverb/and an enigma|Pro.1.6
קְנֵה חָכְמָה קְנֵה בִינָה|3|acquire/wisdom/acquire/understanding|Pro.4.5
אִם תִּשְׁכַּב לֹא תִפְחָד|3|if/you will lie down/not/you will fear|Pro.3.24
מְשַׂחֶקֶת בְּתֵבֵל אַרְצוֹ|1|playing/in the world of/his earth|Pro.8.31
כָּל הוֹן יָקָר נִמְצָא|1|all/wealth/prized/we will find|Pro.1.13
לֹא אָבוּ לַעֲצָתִי|1|not/they yielded/to my advice|Pro.1.30
יְקָרָה הִיא מִפְּנִינִים|2|precious/she/more than jewels|Pro.3.15
תִּתֵּן לְרֹאשְׁךָ לִוְיַת חֵן|2|she will put/to your head/a wreath of/grace|Pro.4.9
מְזִמָּה תִּשְׁמֹר עָלֶיךָ|0|discretion/it will watch/you over|Pro.2.11
מִשְׁלֵי שְׁלֹמֹה בֶן דָּוִד|0|the proverbs of/Shlomo/son of/David|Pro.1.1
עַל לוּחַ לִבֶּךָ|1|on/the tablet of/your heart|Pro.3.3
דְּרָכֶיהָ דַרְכֵי נֹעַם|2|her ways/the ways of/kindness|Pro.3.17
פַּלֵּס מַעְגַּל רַגְלֶךָ|1|make level/the track of/your foot|Pro.4.26
לִנְצֹר אָרְחוֹת מִשְׁפָּט|1|to guard/the paths of/justice|Pro.2.8
בְּרֹאשׁ מְרוֹמִים עֲלֵי דָרֶךְ|1|at the top of/heights/on/way|Pro.8.2
לָתֵת לִפְתָאיִם עָרְמָה|2|to give/to naive people/prudence|Pro.1.4
חָכְמוֹת בַּחוּץ תָּרֹנָּה|2|wisdom/in the street/it cries aloud|Pro.1.20
אֲשֶׁר אָרְחֹתֵיהֶם עִקְּשִׁים|1|who/their paths/twisted|Pro.2.15
יִשְׁמַע חָכָם וְיוֹסֶף לֶקַח|3|let him listen/a prudent/and let him increase/insight|Pro.1.5
וְיִמָּלְאוּ אֲסָמֶיךָ שָׂבָע|2|so they may be filled/your storehouses/plenty|Pro.3.10`,
`בֵּית צַדִּיק חֹסֶן רָב|2|the house of/a righteous/wealth/great|Pro.15.6
פְּעֻלַּת צַדִּיק לְחַיִּים|0|the reward of/righteous/life|Pro.10.16
פִּי צַדִּיק יָנוּב חָכְמָה|2|the mouth of/a righteous/it will bear fruit/wisdom|Pro.10.31
וּפִי אֱוִיל מְחִתָּה קְרֹבָה|2|and the mouth of/a fool/destruction/near|Pro.10.14
חַיֵּי בְשָׂרִים לֵב מַרְפֵּא|3|the life of/bodies/a heart of/healing|Pro.14.30
מַרְפֵּא לָשׁוֹן עֵץ חַיִּים|0|the healing of/tongue/a tree of/life|Pro.15.4
עֲטֶרֶת חֲכָמִים עָשְׁרָם|2|the crown of/wise/their wealth|Pro.14.24
דֶּרֶךְ עָצֵל כִּמְשֻׂכַת חָדֶק|3|the way of/a sluggard/like a hedge of/thorn|Pro.15.19
לֹא שָׁמַע גְּעָרָה|2|not/he listens to/a rebuke|Pro.13.1
שַׁחוּ רָעִים לִפְנֵי טוֹבִים|0|they bow/evil/before/good|Pro.14.19
לֹא יוֹעִילוּ אוֹצְרוֹת רֶשַׁע|3|not/they profit/the treasures of/wickedness|Pro.10.2
לֹא יַחֲרֹךְ רְמִיָּה צֵידוֹ|2|not/he roasts/idleness/his game|Pro.12.27
לֹא יִתְעָרַב זָר|1|not/he shares/a stranger|Pro.14.10
שִׂמְחָה לָאִישׁ בְּמַעֲנֵה פִיו|2|joy/to person/in the answer of/his mouth|Pro.15.23
יַנְחִיל בְּנֵי בָנִים|0|he leaves an inheritance to/the children of/children|Pro.13.22
בְּרָב עָם הַדְרַת מֶלֶךְ|2|in the multitude of/a people/the glory of/a king|Pro.14.28
מְאוֹר עֵינַיִם יְשַׂמַּח לֵב|0|the light of/eyes/it makes glad/a heart|Pro.15.30
לֹא יִכּוֹן אָדָם בְּרֶשַׁע|3|not/he is established/anyone/by wickedness|Pro.12.3
בְּמוֹת אָדָם רָשָׁע תֹּאבַד תִּקְוָה|4|at the death of/a person/wicked/it is lost/hope|Pro.11.7
נָחֲלוּ פְתָאיִם אִוֶּלֶת|1|they inherit/naive people/foolishness|Pro.14.18`,
`מֵחֹרֶף עָצֵל לֹא יַחֲרֹשׁ|0|from winter/a sluggard/not/he plows|Pro.20.4
מִדְיָנִים יַשְׁבִּית הַגּוֹרָל|0|contentions/it puts an end to/the lot|Pro.18.18
יָרְדוּ חַדְרֵי בָטֶן|1|they go down/the chambers of/belly|Pro.18.8
רוּחַ אִישׁ יְכַלְכֵּל מַחֲלֵהוּ|2|the spirit of/a person/it will endure/his sickness|Pro.18.14
מַצְרֵף לַכֶּסֶף וְכוּר לַזָּהָב|2|a crucible/for silver/and a smelting furnace/for gold|Pro.17.3
יֵשׁ זָהָב וְרָב פְּנִינִים|3|there/gold/and the abundance of/jewels|Pro.20.15
יִמָּלֵא פִיהוּ חָצָץ|2|it will be filled/his mouth/gravel|Pro.20.17
נַהַם כַּכְּפִיר אֵימַת מֶלֶךְ|1|a roaring/like young lion/the terror of/a king|Pro.20.2
הַוֹּת לְאָבִיו בֵּן כְּסִיל|0|destruction/to his father/a son/a fool|Pro.19.13
לִפְנֵי שֶׁבֶר יִגְבַּהּ לֵב אִישׁ|1|before/destruction/it is haughty/the heart of/a person|Pro.18.12
אֶבֶן וָאֶבֶן אֵיפָה וְאֵיפָה|2|a weight/and a weight/a measure/and a measure|Pro.20.10
עַל עֵשֶׂב רְצוֹנוֹ|2|on/grass/his favor|Pro.19.12
תִּפְאֶרֶת בַּחוּרִים כֹּחָם|1|the glory of/young men/their strength|Pro.20.29
הוֹן עָשִׁיר קִרְיַת עֻזּוֹ|2|the wealth of/a rich/the town of/his strength|Pro.18.11
כָּבוֹד לָאִישׁ שֶׁבֶת מֵרִיב|2|honor/to person/cessation/from strife|Pro.20.3
נַהַם כַּכְּפִיר זַעַף מֶלֶךְ|1|a roaring/like young lion/the rage of/a king|Pro.19.12
כָּל אַבְנֵי כִיס|2|all/the weights of/bag|Pro.16.11
גְּדָל חֵמָה נֹשֵׂא עֹנֶשׁ|3|a great of/rage/bearing/penalty|Pro.19.19
מְקוֹר חַיִּים שֵׂכֶל בְּעָלָיו|2|a fountain of/life/the prudence of/its owners|Pro.16.22
מַתָּן אָדָם יַרְחִיב לוֹ|0|the gift of/a person/it makes space/for him|Pro.18.16`,
`גַּם אֵלֶּה מִשְׁלֵי שְׁלֹמֹה|2|also/these/the proverbs of/Shlomo|Pro.25.1
דְּבַשׁ מָצָאתָ אֱכֹל דַּיֶּךָּ|0|honey/you have found/eat/your sufficiency|Pro.25.16
חָזִיתָ אִישׁ מָהִיר בִּמְלַאכְתּוֹ|0|you see/a person/skilled/in his work|Pro.22.29
אֵין חָכְמָה וְאֵין תְּבוּנָה|3|there not/wisdom/and there not/understanding|Pro.21.30
מַתָּן בַּסֵּתֶר יִכְפֶּה אָף|2|a gift/in secrecy/it subdues/anger|Pro.21.14
עֲלֵה הֵנָּה מֵהַשְׁפִּילְךָ לִפְנֵי נָדִיב|4|come up/here/than to set low you/before/a noble|Pro.25.7
עֵד כְּזָבִים יֹאבֵד|1|a witness of/lies/he will perish|Pro.21.28
כְּצִנַּת שֶׁלֶג בְּיוֹם קָצִיר|3|like the cold of/snow/on a day of/harvest|Pro.25.13
גָּרֵשׁ לֵץ וְיֵצֵא מָדוֹן|3|drive out/a mocker/so may go out/strife|Pro.22.10
תַּאֲוַת עָצֵל תְּמִיתֶנּוּ|0|the desire of/a sluggard/it kills him|Pro.21.25
צִנִּים פַּחִים בְּדֶרֶךְ עִקֵּשׁ|0|thorns/snares/in the path of/a perverse|Pro.22.5
וּבְדַעַת חֲדָרִים יִמָּלְאוּ|1|and by knowledge/rooms/they are filled|Pro.24.4
מְעַט שֵׁנוֹת מְעַט תְּנוּמוֹת|3|a little of/sleep/a little of/slumber|Pro.24.33
הָבִיאָה לַמּוּסָר לִבֶּךָ|1|bring/to discipline/your heart|Pro.23.12
כָּסּוּ פָנָיו חֲרֻלִּים|2|they were covered/its surface/nettles|Pro.24.31
כִּי בְזִמָּה יְבִיאֶנּוּ|1|if/in wickedness/he brings it|Pro.21.27
קֹשְׁטְ אִמְרֵי אֱמֶת|1|the truth of/the words of/faithfulness|Pro.22.21
וְעַתְּדָהּ בַּשָּׂדֶה לָךְ|0|and make ready it/in the field/for yourself|Pro.24.27
זִמַּת אִוֶּלֶת חַטָּאת|0|a plan of/foolishness/sin|Pro.24.9
רוּחַ צָפוֹן תְּחוֹלֵל גָּשֶׁם|3|a wind of/north/it brings forth/rain|Pro.25.23`,
`שָׁוְא וּדְבַר כָּזָב הַרְחֵק מִמֶּנִּי|0|deceitfulness/and a word of/falsehood/put far away/from me|Pro.30.8
הַדֶּלֶת תִּסּוֹב עַל צִירָהּ|3|the door/it turns/on/its hinge|Pro.26.14
מֶלֶךְ אֵין לָאַרְבֶּה|2|a king/not/to the locust|Pro.30.27
אֲרִי נֹהֵם וְדֹב שׁוֹקֵק|2|a lion/roaring/and a bear/rushing|Pro.28.15
צֹפְנֶיהָ צָפַן רוּחַ|1|her hide/he hides/wind|Pro.27.16
אִישׁ אַף יְגָרֶה מָדוֹן|2|a person of/anger/he stirs up/strife|Pro.29.22
אַכְזְרִיּוּת חֵמָה וְשֶׁטֶף אָף|2|the cruelty of/rage/and the flood of/anger|Pro.27.4
פֶּחָם לְגֶחָלִים וְעֵצִים לְאֵשׁ|0|charcoal/to burning coals/and wood/to fire|Pro.26.21
בַּרְזֶל בְּבַרְזֶל יָחַד|2|iron/by iron/it grows sharp|Pro.27.17
אָמַר עָצֵל שַׁחַל בַּדָּרֶךְ|2|he says/a sluggard/a lion/in the road|Pro.26.13
כֵּן אִישׁ רִמָּה אֶת רֵעֵהוּ|2|so/a person/he deceives/·/his neighbor|Pro.26.19
גַּאֲוַת אָדָם תַּשְׁפִּילֶנּוּ|2|the pride of/a person/it will bring low him|Pro.29.23
יֹדֵעַ צַדִּיק דִּין דַּלִּים|2|knowing/a righteous/the case of/poor|Pro.29.7
נֶפֶשׁ שְׂבֵעָה תָּבוּס נֹפֶת|2|an appetite/satisfied/it treads down/honey|Pro.27.7
הַנְּמָלִים עַם לֹא עָז|0|the ants/a people/not/strong|Pro.30.25
רְחַב נֶפֶשׁ יְגָרֶה מָדוֹן|3|a arrogant of/self/he stirs up/strife|Pro.28.25
אִישׁ אֱמוּנוֹת רַב בְּרָכוֹת|1|a person of/faithfulness/great of/blessings|Pro.28.20
מִי הֵקִים כָּל אַפְסֵי אָרֶץ|3|who/he has set up/all/the ends of/earth|Pro.30.4
בְּפֶשַׁע אִישׁ רָע מוֹקֵשׁ|3|in the transgression of/a person/evil/a snare|Pro.29.6
יָרְדוּ חַדְרֵי בָטֶן|1|they go down/the chambers of/belly|Pro.26.22`,
`מַה כֹּחִי כִי אֲיַחֵל|3|what/my strength/that/I will wait|Job.6.11
לָשׂוּם שְׁפָלִים לְמָרוֹם|2|to set/lowly/to a high place|Job.5.11
שָׁקַטְתִּי וְלֹא נָחְתִּי|0|I am at peace/and not/I am at rest|Job.3.26
וְעַתָּה הוֹאִילוּ פְנוּ בִי|1|and therefore/be willing/turn/on me|Job.6.28
מֵאֲנָה לִנְגּוֹעַ נַפְשִׁי|0|it refuses/to touch/my self|Job.6.7
וַתְּהִי לַדַּל תִּקְוָה|2|and it belonged/to poor/hope|Job.5.16
בְּרָעָב פָּדְךָ מִמָּוֶת|1|in famine/he will ransom you/from death|Job.5.20
וּפָקַדְתָּ נָוְךָ וְלֹא תֶחֱטָא|1|and you will visit/your estate/and not/you will miss|Job.5.24
וַיִּקְרְעוּ אִישׁ מְעִלוֹ|2|and they tore/each one/his robe|Job.2.12
כַּמָּה לֹא תִשְׁעֶה מִמֶּנִּי|2|how long/not/you will look away/from me|Job.7.19
וְהָלְכוּ בָנָיו וְעָשׂוּ מִשְׁתֶּה|3|and they went/his sons/and they made/a feast|Job.1.4
שָׁם רְשָׁעִים חָדְלוּ רֹגֶז|3|there/wicked/they cease/turmoil|Job.3.17
אַחַי בָּגְדוּ כְמוֹ נָחַל|1|my brothers/they have acted treacherously/like/a wadi|Job.6.15
כִּי אָמַרְתִּי תְּנַחֲמֵנִי עַרְשִׂי|3|if/I said/it will comfort me/my couch|Job.7.13
כְּעֶבֶד יִשְׁאַף צֵל|1|like a slave/he pants for/shade|Job.7.2
כִּי לִפְנֵי לַחְמִי אַנְחָתִי תָבֹא|3|if/before/my food/my groaning/it comes|Job.3.24
הִנֵּה יִסַּרְתָּ רַבִּים|1|there/you have instructed/many|Job.4.3
לַיִשׁ אֹבֵד מִבְּלִי טָרֶף|3|a lion/perishing/because not/prey|Job.4.11
לֹא תְשׁוּרֵנִי עֵין רֹאִי|1|not/it will observe me/an eye of/sight|Job.7.8
וְאֵלַי דָּבָר יְגֻנָּב|2|and to me/a word/it was brought secretly|Job.4.12`,
`בְּתֹהוּ לֹא דָרֶךְ|0|in a wasteland/not/a path|Job.12.24
תִּתְקְפֵהוּ לָנֶצַח וַיַּהֲלֹךְ|0|you overpower him/to perpetuity/and he went|Job.14.20
אֲשֶׁר יָקוֹט כִּסְלוֹ|1|who/it snaps/his confidence|Job.8.14
וְאוּלָם הַר נוֹפֵל יִבּוֹל|3|and but/a mountain/falling/it crumbles away|Job.14.18
כַּפְּךָ מֵעָלַי הַרְחַק|2|your hand/from on me/put far away|Job.13.21
עִמּוֹ עֹז וְתוּשִׁיָּה|2|with him/strength/and sound wisdom|Job.12.16
יְמַשְׁשׁוּ חֹשֶׁךְ וְלֹא אוֹר|0|they grope/darkness/and not/light|Job.12.25
זִכְרֹנֵיכֶם מִשְׁלֵי אֵפֶר|0|your memorials/the proverbs of/ash|Job.13.12
מֵרֵיחַ מַיִם יַפְרִחַ|2|from the scent of/water/it will show buds|Job.14.9
יִשְׂגֶּה אָחוּ בְלִי מָיִם|1|it will grow/reed/not/water|Job.8.11
הֵן יַהֲרוֹס וְלֹא יִבָּנֶה|1|there/he tears down/and not/it will be rebuilt|Job.12.14
אִם הִתְרָחַצְתִּי בְמֵי שָׁלֶג|3|if/I washed myself/in the water of/snow|Job.9.30
עַל דַּעְתְּךָ כִּי לֹא אֶרְשָׁע|4|on/your knowledge/that/not/I am guilty|Job.10.7
חָלְפוּ עִם אֳנִיּוֹת אֵבֶה|2|they have passed on/with/the ships of/reed|Job.9.26
אִם יַחֲלֹף וְיַסְגִּיר|1|if/he will pass by/and he may shut up|Job.11.10
אֶרֶץ עֵיפָתָה כְּמוֹ אֹפֶל|3|the land of/darkness/like/the gloom of|Job.10.22
וַתֹּאמֶר זַךְ לִקְחִי|2|and you have said/pure/my teaching|Job.11.4
וְהוּא כְּרָקָב יִבְלֶה|2|and he/like rottenness/he wears out|Job.13.28
אִם יְבַלְּעֶנּוּ מִמְּקוֹמוֹ|1|if/someone will swallow it/from its place|Job.8.18
כִּי תִמְאַס יְגִיעַ כַּפֶּיךָ|2|that/you will reject/the product of/your hands|Job.10.3`,
`שַׂק תָּפַרְתִּי עֲלֵי גִלְדִּי|3|sackcloth/I have sewed/over/my skin|Job.16.15
יִפְרְצֵנִי פֶרֶץ עַל פְּנֵי פָרֶץ|4|he breaks through me/a breach/on/the face of/a breach|Job.16.14
וַיָּקָם בִּי כַחֲשִׁי|2|and it has risen up/on me/my leanness|Job.16.8
אֲאַמִּצְכֶם בְּמוֹ פִי|0|I will strengthen you/with/my mouth|Job.16.5
אַחַי מֵעָלַי הִרְחִיק|2|my brothers/from with me/he has put far away|Job.19.13
חָרַק עָלַי בְּשִׁנָּיו|0|he has gnashed/towards me/with his teeth|Job.16.9
בְּעוֹרִי וּבִבְשָׂרִי דָּבְקָה עַצְמִי|2|on my skin/and on my flesh/it clings/my bone|Job.19.20
עֲטִינָיו מָלְאוּ חָלָב|2|his pails/they are full/milk|Job.21.24
חַיִל בָּלַע וַיְקִאֶנּוּ|2|wealth/he swallows/and he has vomited it up|Job.20.15
לֹא יָחִיל טוּבוֹ|2|not/it will endure/his prosperity|Job.20.21
יְשַׁלְּחוּ כַצֹּאן עֲוִילֵיהֶם|2|they send forth/like flock/their young boys|Job.21.11
לֹא יוֹעִיל בָּם|1|not/anyone profits/by them|Job.15.3
עַד אָנָה תְּשִׂימוּן קִנְצֵי לְמִלִּין|3|until/when/you will make/ends/of words|Job.18.2
תִּעֲבוּנִי כָּל מְתֵי סוֹדִי|2|they abhor me/all/the men of/my council|Job.19.19
יִתְּצֵנִי סָבִיב וָאֵלַךְ|0|he has torn me down/all around/and I have gone|Job.19.10
זִכְרוֹ אָבַד מִנִּי אָרֶץ|0|his memory/it perishes/from/earth|Job.18.17
מִי יִתֵּן אֵפוֹ וְיִכָּתְבוּן מִלָּי|4|who/he will give/then/and they will be written down/my words|Job.19.23
יֹאחֵז בְּעָקֵב פָּח|1|it takes hold/on a heel/a trap|Job.18.9
בְּחֶרְפָּה הִכּוּ לְחָיָי|2|in scorn/they have struck/my cheeks|Job.16.10
חָנֵף עֲדֵי רָגַע|2|godless/until/a moment|Job.20.5`,
`לֹא יָשִׂים תִּפְלָה|2|not/he puts/offensiveness|Job.24.12
לֹא יֶחֱרַף לְבָבִי|1|not/it reproaches/my heart|Job.27.6
בַּחַלָּמִישׁ שָׁלַח יָדוֹ|0|on the flint/he stretches out/his hand|Job.28.9
תַּעְתִּיר אֵלָיו וְיִשְׁמָעֶךָּ|0|you will pray/to him/and he will hear you|Job.22.27
אַחֲרֵי דְבָרִי לֹא יִשְׁנוּ|3|after/my word/not/they repeated|Job.29.22
וְנִשְׁמַת מִי יָצְאָה מִמֶּךָּ|0|and the breath of/whom/it has gone out/from you|Job.26.4
בֵּין שִׂיחִים יִנְהָקוּ|2|between/bushes/they bray|Job.30.7
אִם הֲנִיפוֹתִי עַל יָתוֹם יָדִי|3|if/I brandished/on/a fatherless one/my hand|Job.31.21
שְׂמֹאול בַּעֲשֹׂתוֹ וְלֹא אָחַז|3|left/when he acts/and not/I see|Job.23.9
לֹא יָדַע אֱנוֹשׁ עֶרְכָּהּ|3|not/he knows/humankind/its valuation|Job.28.13
לֹא זַכּוּ בְעֵינָיו|1|not/they are pure/in his view|Job.25.5
נְתִיבָתִי לְהַוָּתִי יֹעִילוּ|0|my pathway/to my destruction/they benefit|Job.30.13
לֹא יֻתַּן סְגוֹר תַּחְתֶּיהָ|2|not/it will be given/fine gold/for it|Job.28.15
כּוֹכָבִים כִּי רָמּוּ|0|stars/that/they are high|Job.22.12
אִם שַׂמְתִּי זָהָב כִּסְלִי|3|if/I have made/gold/my confidence|Job.31.24
וְלֹא נָתַתִּי לַחֲטֹא חִכִּי|3|and not/I have permitted/to sin/my palate|Job.31.30
וָאֲשַׁבְּרָה מְתַלְּעוֹת עַוָּל|1|and I broke/the jaws of/unrighteous|Job.29.17
אִם לֹא אָמְרוּ מְתֵי אָהֳלִי|3|if/not/they have said/the men of/my tent|Job.31.31
רוֹמּוּ מְּעַט וְאֵינֶנּוּ|0|they are exalted/a little/and he there not|Job.24.24
יֹאחֲזוּנִי יְמֵי עֹנִי|2|they seize me/the days of/affliction|Job.30.16`,
`יִגְוַע כָּל בָּשָׂר יָחַד|0|it will expire/all/flesh/together|Job.34.15
שָׁנָיו וְלֹא חֵקֶר|2|his years/and not/inquiry|Job.36.26
אֶשָּׂא דֵעִי לְמֵרָחוֹק|1|I will bear/my knowledge/from afar|Job.36.3
אֲשֶׁר יִזְּלוּ שְׁחָקִים|2|which/they flow/clouds|Job.36.28
וְלֹא עָרַךְ אֵלַי מִלִּין|3|and not/he has arranged/against me/words|Job.32.14
וְיַסְתֵּר פָּנִים וּמִי יְשׁוּרֶנּוּ|3|and he may hide/face/and who/he will observe him|Job.34.29
יַרְעֵם בְּקוֹל גְּאוֹנוֹ|2|he thunders/with the voice of/his majesty|Job.37.4
תַּחַת כָּל הַשָּׁמַיִם יִשְׁרֵהוּ|3|under/all/the heavens/he lets loose it|Job.37.3
שָׁם יִצְעֲקוּ וְלֹא יַעֲנֶה|1|there/they cry out/and not/he answers|Job.35.12
וְאָרַח לְחֶבְרָה עִם פֹּעֲלֵי אָוֶן|1|and he travels/for company/with/doers of/evil|Job.34.8
רַחַב לֹא מוּצָק תַּחְתֶּיהָ|2|a broad place/not/constraint/its in place|Job.36.16
יָרֹעַ כַּבִּירִים לֹא חֵקֶר|3|he breaks/mighty/not/inquiry|Job.34.24
אֵין חֹשֶׁךְ וְאֵין צַלְמָוֶת|3|there not/darkness/and there not/deep darkness|Job.34.22
וַיַּרְא פָּנָיו בִּתְרוּעָה|2|and he saw/his face/with a shout of joy|Job.33.26
וְהוּכַח בְּמַכְאוֹב עַל מִשְׁכָּבוֹ|1|and he is chastened/with pain/on/his bed|Job.33.19
יִשְׁתֶּה לַּעַג כַּמָּיִם|1|he drinks/mockery/like water|Job.34.7
וְאִם בִּינָה שִׁמְעָה זֹּאת|1|and if/understanding/hear/this|Job.34.16
כָּל אָדָם חָזוּ בוֹ|2|all/humankind/they have looked/on it|Job.36.25
וְהוֹחַלְתִּי כִּי לֹא יְדַבֵּרוּ|0|and I will wait/that/not/they speak|Job.32.16
הֱוֵא אָרֶץ וְגֶשֶׁם מָטָר|2|fall/earth/and the shower of/rain|Job.37.6`,
`בְּצַוָּארוֹ יָלִין עֹז|0|in its neck/it lodges/strength|Job.41.14
כָּעֵת בַּמָּרוֹם תַּמְרִיא|1|about the time/on the height/it flaps|Job.39.18
כָּאֶבֶן מַיִם יִתְחַבָּאוּ|2|like stone/waters/they become hard|Job.38.30
סֶלַע יִשְׁכֹּן וְיִתְלֹנָן|0|a rock/it dwells/and it may pass night|Job.39.28
אֶל מַרְאָיו יֻטָל|2|because of/its appearance/everyone is thrown down|Job.41.1
לוֹ אַחֲרִישׁ בַּדָּיו|2|to it/I will keep silent/its limbs|Job.41.4
בְּשׂוּמִי עָנָן לְבֻשׁוֹ|2|when I made/cloud/its clothing|Job.38.9
אִם עַל פִּיךָ יַגְבִּיהַּ נָשֶׁר|3|or/on/your mouth/it does make high/an eagle|Job.39.27
לְבִלְתִּי עֲשׂוֹת עִמָּכֶם נְבָלָה|3|to not/to do/with you/punishment for folly|Job.42.8
בְּדֵי שֹׁפָר יֹאמַר הֶאָח|0|in the sufficiency of/a horn/it says/aha|Job.39.25
מִי יְסַפֵּר שְׁחָקִים בְּחָכְמָה|2|who/he will count/clouds/by wisdom|Job.38.37
יַחְפֹּץ זְנָבוֹ כְמוֹ אָרֶז|1|it stiffens/its tail/like/a cedar|Job.40.17
יִכְרוּ עָלָיו חַבָּרִים|2|they will bargain/on it/partners|Job.40.30
עֲצָמָיו אֲפִיקֵי נְחוּשָׁה|2|its bones/the tubes of/bronze|Job.40.18
וְשִׁפְעַת מַיִם תְּכַסֶּךָּ|0|and an abundance of/water/you will cover yourself|Job.38.34
עַל שֶׁן סֶלַע|2|on/the tooth of/a rock|Job.39.28
תִּסְפֹּר יְרָחִים תְּמַלֶּאנָה|1|you will count/months/they complete|Job.39.2
נֶהְפְּכוּ לוֹ אַבְנֵי קָלַע|3|they are changed/for it/the stones of/a sling|Job.41.20
אִישׁ קְשִׂיטָה אֶחָת|1|each one/a piece of money/one|Job.42.11
חָרוּץ עֲלֵי טִיט|2|a threshing sledge/on/mud|Job.41.22`,
`הִנֵּה שָׁבָה יְבִמְתֵּךְ|2|there/she has returned/your sister-in-law|Rut.1.15
גְּאַל לְךָ אַתָּה אֶת גְּאֻלָּתִי|4|redeem/for yourself/you/·/my right of redemption|Rut.4.6
אֵת כָּל הַקָּצִיר|2|·/all/the harvest|Rut.2.21
שָׁלַף אִישׁ נַעֲלוֹ|0|he took off/anyone/his sandal|Rut.4.7
גַּם בֵּין הָעֳמָרִים תְּלַקֵּט|2|also/between/the sheaves/she will glean|Rut.2.15
עִם הַנְּעָרִים אֲשֶׁר לִי תִּדְבָּקִין|4|with/the servants/who/to me/you will stay|Rut.2.21
כִּי אָמַרְתִּי יֶשׁ לִי תִקְוָה|4|if/I said/there/for me/hope|Rut.1.12
וַתֵּלֶךְ וַתָּבוֹא וַתְּלַקֵּט בַּשָּׂדֶה|2|and she went/and she came/and she gleaned/in the field|Rut.2.3
וְגַם שֹׁל תָּשֹׁלּוּ לָהּ|2|and also/indeed/you will pull out/for her|Rut.2.16
כֹּל אֲשֶׁר עָשִׂית אֶת חֲמוֹתֵךְ|4|all/that/you have done/with/your mother-in-law|Rut.2.11
וַיִּצְבָּט לָהּ קָלִי|0|and he held out/to her/roasted grain|Rut.2.14
אֲלַקֳטָה נָּא וְאָסַפְתִּי בָעֳמָרִים|3|let me glean/please/and I will gather/among the sheaves|Rut.2.7
וְאֵדְעָה כִּי אֵין זוּלָתְךָ לִגְאוֹל|3|so let me know/that/there not/except you/to redeem|Rut.4.4
וַתֵּשֶׁב מִצַּד הַקּוֹצְרִים|1|and she sat down/from the side of/the harvesters|Rut.2.14
וַתַּחְבֹּט אֵת אֲשֶׁר לִקֵּטָה|0|and she beat out/·/which/she had gleaned|Rut.2.17
אֵת אֲשֶׁר לִקֵּטָה|2|·/which/she had gleaned|Rut.2.18
וַתֵּהֹם כָּל הָעִיר עֲלֵיהֶן|0|and it was excited/all/the city/on them|Rut.1.19
וַתָּקָם הִיא וְכַלֹּתֶיהָ|2|and she arose/she/and her daughters-in-law|Rut.1.6
וְלֹא תִגְעֲרוּ בָהּ|1|and not/you must rebuke/her|Rut.2.16
וְלֹא יִפְגְּעוּ בָךְ|1|and not/they will molest/you|Rut.2.22`,
`עוֹלָלִים שָׁאֲלוּ לֶחֶם|0|children/they have asked for/bread|Lam.4.4
כָּל רֹדְפֶיהָ הִשִּׂיגוּהָ|2|all/her pursuers/they have overtaken her|Lam.1.3
כָּל רֵעֶיהָ בָּגְדוּ בָהּ|2|all/her friends/they have dealt treacherously/with her|Lam.1.2
מִמָּרוֹם שָׁלַח אֵשׁ בְּעַצְמֹתַי|0|from a high place/he sent/fire/in my bones|Lam.1.13
גָּדַע בָּחֳרִי אַף|0|he has cut off/in the heat of/anger|Lam.2.3
מַה יִּתְאוֹנֵן אָדָם חָי|1|why/he will complain/a person/living|Lam.3.39
וַיַּצֶּת אֵשׁ בְּצִיּוֹן|0|and he has kindled/a fire/in Tziyon|Lam.4.11
עֵינִי עוֹלְלָה לְנַפְשִׁי|1|my eye/it has dealt severely/to my self|Lam.3.51
עוֹרֵנוּ כְּתַנּוּר נִכְמָרוּ|1|our skin/like an oven/they have grown hot|Lam.5.10
זְכָר עָנְיִי וּמְרוּדִי|1|remember/my affliction/and my homelessness|Lam.3.19
צָמְתוּ בַבּוֹר חַיָּי|0|they destroyed/in the pit/my life|Lam.3.53
מִחוּץ שִׁכְּלָה חֶרֶב|1|from outside/it has bereaved/a sword|Lam.1.20
עוֹלָלֶיהָ הָלְכוּ שְׁבִי|0|her children/they have gone/captivity|Lam.1.5
וַיַּגְרֵס בֶּחָצָץ שִׁנָּי|0|and he has broken/with gravel/my teeth|Lam.3.16
וַיַּחְמֹס כַּגַּן שֻׂכּוֹ|2|and he has treated violently/like garden/his booth|Lam.2.6
גָּדַר דְּרָכַי בְּגָזִית|2|he has walled up/my ways/with hewn|Lam.3.9
טָבְעוּ בָאָרֶץ שְׁעָרֶיהָ|0|they have sunk/in the ground/its gates|Lam.2.9
גַּם עָלַיִךְ תַּעֲבָר כּוֹס|3|also/to you/it will pass on/a cup|Lam.4.21
עַל צַוָּארֵנוּ נִרְדָּפְנוּ|1|at/our neck/we have been pursued|Lam.5.5
פַּחַד וָפַחַת הָיָה לָנוּ|1|terror/and a pit/it has happened/to us|Lam.3.47`,
`לֹא תִשְׂבַּע עֹשֶׁר|2|not/it was satisfied/wealth|Ecc.4.8
וְהוּא יִלְוֶנּוּ בַעֲמָלוֹ|1|and that/it will accompany him/in his toil|Ecc.8.15
גַּם זֶה הֶבֶל וְעִנְיַן רָע|3|also/this/futility/and a task of/evil|Ecc.4.8
לֹא יִהְיֶה לָהֶם זִכָּרוֹן|3|not/it will be/of them/remembrance|Ecc.1.11
יִקְרֶה אֶת כֻּלָּם|0|it happens to/·/all of them|Ecc.9.11
הוּא עִנְיַן רָע|1|it/a task of/evil|Ecc.1.13
אֲשֶׁר אֵין נַעֲשָׂה פִתְגָם|3|that/not/it is done/the sentence of|Ecc.8.11
מַה שֶּׁהָיָה כְּבָר הוּא|2|whatever/that is/already/it|Ecc.3.15
גַּם אַהֲבָה גַם שִׂנְאָה|3|both/love/as well as/hatred|Ecc.9.1
וְלָדַעַת רֶשַׁע כֶּסֶל|2|and to know/wickedness/stupidity|Ecc.7.25
מַה יִּתְרוֹן הָעוֹשֶׂה|1|what/the profit of/the worker|Ecc.3.9
מְתוּקָה שְׁנַת הָעֹבֵד|1|sweet/the sleep of/the laborer|Ecc.5.11
אֲשֶׁר יֵשׁ לָהֶם שָׂכָר טוֹב|3|that/there/for them/a reward/good|Ecc.4.9
חָכְמַת אָדָם תָּאִיר פָּנָיו|2|the wisdom of/anyone/it makes shine/his face|Ecc.8.1
כְּמִקְרֵה הַכְּסִיל גַּם אֲנִי יִקְרֵנִי|4|like the fate of/the fool/also/me/it will happen to me|Ecc.2.15
וְלִרְאוֹת אֶת הָעִנְיָן|2|and to see/·/the task|Ecc.8.16
יִקְרֶה אֶת כֻּלָּם|0|it will happen to/·/all of them|Ecc.2.14
וְתִשָּׁבֶר כַּד עַל הַמַּבּוּעַ|3|so it may be broken/jar/at/the water spring|Ecc.12.6
כָּל עֻמַּת שֶׁבָּא|1|like/exactly as/which came|Ecc.5.15
שֶׁעֲמָלוֹ בְּחָכְמָה וּבְדַעַת|0|who his toil/with wisdom/and with knowledge|Ecc.2.21`,
`וּלְהָסִיר שַׂקּוֹ מֵעָלָיו|1|and to remove/his sackcloth/from on him|Est.4.4
עַל רִצְפַת בַּהַט וָשֵׁשׁ|1|on/a pavement of/porphyry/and marble|Est.1.6
וַאֲשֶׁר נִתַּן כֶּתֶר מַלְכוּת|2|and which/it has been put/a head-dress of/royalty|Est.6.8
וּמַה בַּקָּשָׁתֵךְ עַד חֲצִי הַמַּלְכוּת|1|and what/your request/up to/half of/the kingdom|Est.7.2
אֲשֶׁר נֶהְפַּךְ לָהֶם מִיָּגוֹן לְשִׂמְחָה|3|when/it was changed/for them/from sorrow/into joy|Est.9.22
מִטּוֹת זָהָב וָכֶסֶף|0|the couches of/gold/and silver|Est.1.6
אֶת שַׁרְבִיט הַזָּהָב אֲשֶׁר בְּיָדוֹ|1|·/the scepter of/gold/which/in his hand|Est.5.2
עַל גְּלִילֵי כֶסֶף|1|on/the rods of/silver|Est.1.6
לְמִי יַחְפֹּץ הַמֶּלֶךְ לַעֲשׂוֹת יְקָר|4|to whom/he will delight/the king/to do/honor|Est.6.6
לְהִנָּתֵן דָּת בְּכָל מְדִינָה וּמְדִינָה|3|to be given/law/in every/province/and province|Est.3.14
תִּנָּתֶן לִי נַפְשִׁי בִּשְׁאֵלָתִי|3|let it be given/to me/my life/for my petition|Est.7.3
וּבְכָל מְדִינָה וּמְדִינָה|1|and in every/province/and province|Est.4.3
לְהִנָּתֵן דָּת בְּכָל מְדִינָה וּמְדִינָה|3|to be given/law/in every/province/and province|Est.8.13
וְאֵת פָּרָשַׁת הַכֶּסֶף|1|·/the exact amount of/the silver|Est.4.7
שֶׁבַע וְעֶשְׂרִים וּמֵאָה מְדִינָה|3|seven/and twenty/and a hundred/province|Est.8.9
וְכָשֵׁר הַדָּבָר לִפְנֵי הַמֶּלֶךְ|0|and it is proper/the matter/before/the king|Est.8.5
בִּשְׁאָר מְדִינוֹת הַמֶּלֶךְ|0|in the rest of/the provinces of/the king|Est.9.12
וְהַמֶּלֶךְ קָם בַּחֲמָתוֹ מִמִּשְׁתֵּה הַיַּיִן|3|and the king/he rose up/in his rage/from the feast of/wine|Est.7.7
הַפַּרְתְּמִים וְשָׂרֵי הַמְּדִינוֹת|0|the nobles/and the officials of/the provinces|Est.1.3
וּמַה בַּקָּשָׁתֵךְ עוֹד|1|and what/your request/more|Est.9.12`,
`נֹשֵׂא אֶת פַּתְבָּגָם|2|taking away/·/their delicaci|Dan.1.16
מִן הַיְלָדִים אֲשֶׁר כְּגִילְכֶם|3|more than/the youths/who/about your age|Dan.1.10
עַל כָּל הַחַרְטֻמִּים הָאַשָּׁפִים|3|above/all/the soothsayer-kohanim/the conjurers|Dan.1.20
וַיָּשֶׂם לָהֶם שַׂר הַסָּרִיסִים|3|and he assigned/to them/the chief of/the officials|Dan.1.7
וְיֹדְעֵי דַעַת וּמְבִינֵי מַדָּע|3|and knowing/knowledge/and understanding/knowledge|Dan.1.4
וּמִקְצָת יָמִים עֲשָׂרָה|0|and from the end of/days/ten|Dan.1.15
אֲשֶׁר מִנָּה שַׂר הַסָּרִיסִים|1|whom/he had assigned/the chief of/the officials|Dan.1.11
וַיְבִיאֵם שַׂר הַסָּרִיסִים|2|and he brought them/the chief of/the officials|Dan.1.18
וַיְבַקֵּשׁ מִשַּׂר הַסָּרִיסִים|2|and he requested/from the chief of/the officials|Dan.1.8
וְחִיַּבְתֶּם אֶת רֹאשִׁי|0|and you will endanger/·/my head|Dan.1.10
דְּבַר חָכְמַת בִּינָה|2|the matter of/the wisdom of/understanding|Dan.1.20
אֲשֶׁר לֹא יִתְגָּאַל בְּפַתְבַּג הַמֶּלֶךְ|3|that/not/he defiled himself/with the delicaci of/the king|Dan.1.8`,
`הֲוָת לְטוּר רַב|1|it became/a mountain/great|Dan.2.35
תְּדוּר חֵיוַת בָּרָא|0|it dwelt/the animal of/the field|Dan.4.18
וּמְלָת כָּל אַרְעָא|2|and it filled/all/the earth|Dan.2.35
חֶזְוֵי חֶלְמִי דִי חֲזֵית וּפִשְׁרֵהּ|1|the visions of/my dream/which/I saw/and its interpretation|Dan.4.6
רוּמֵהּ אַמִּין שִׁתִּין|0|its height/cubits/sixty|Dan.3.1
עַד דִּי שִׁבְעָה עִדָּנִין|3|until/that/seven/times|Dan.4.20
לְגוֹא אַתּוּן נוּרָא|0|to the midst of/the furnace of/the fire|Dan.3.21
כָּל מְדִינַת בָּבֶל|1|all/the province of/Bavel|Dan.2.48
הֵן תֶּהֱוֵא אַרְכָה|2|whether/it will be/a prolonging|Dan.4.24
וּלְמַן דִּי יִצְבֵּא|2|and to whomever/whom/he will be pleased|Dan.4.22
וּלְגֻבְרִין גִּבָּרֵי חַיִל דִּי בְחַיְלֵהּ|0|and to men/the mighty men of/power/who/in his army|Dan.3.20
הֲתִיב עֵטָא וּטְעֵם|2|he sent back/counsel/and discretion|Dan.2.14
וּמִלַּת מַלְכָּא שַׁנִּיו|0|and the word of/the king/they violated|Dan.3.28
אֱמַר חֶלְמָא לְעַבְדָךְ|2|tell/the dream/to your servant|Dan.2.4
תְּקוּם מַלְכוּ אָחֳרִי|1|it will arise/a kingdom/another|Dan.2.39
עָנֵה וְאָמַר לְהַדָּבְרוֹהִי|2|replying/and saying/to his counselors|Dan.3.24
עַד דִּי שַׂעְרֵהּ כְּנִשְׁרִין רְבָה|4|until/that/his hair/like eagles/it grew long|Dan.4.30
וְדִי מַהְלְכִין בְּגֵוָה|2|and who/walking/in pride|Dan.4.34
עִם דָּר וְדָר|2|with/generation/and generation|Dan.4.31
גֹּדּוּ אִילָנָא וְקַצִּצוּ עַנְפוֹהִי|3|cut down/the tree/and cut off/its branches|Dan.4.11`,
`דִּי קָדָמוֹהִי זָכוּ הִשְׁתְּכַחַת לִי|3|that/before him/innocence/it was found/to me|Dan.6.23
וְעַל קַרְנַיָּא עֲשַׂר דִּי בְרֵאשַׁהּ|4|and concerning/the horns/ten/which/on its head|Dan.7.20
עֲבַד לְחֶם רַב|1|he made/a feast/great|Dan.5.1
וְנַהִירוּ וְשָׂכְלְתָנוּ וְחָכְמָה יַתִּירָה|0|and illumination/and insight/and wisdom/extraordinary|Dan.5.14
וּמִן רְבוּתָא דִּי יְהַב לֵהּ|3|and from/the greatness/which/he gave/to him|Dan.5.19
מַלְכוּתָא וּרְבוּתָא וִיקָרָא וְהַדְרָה|2|the kingdom/and the greatness/and the honor/and the majesty|Dan.5.18
וּסֲגַר פֻּם אַרְיָוָתָא|2|and he closed/the mouth of/the lions|Dan.6.23
וּמַלְכָּא נְבֻכַדְנֶצַּר אֲבוּךְ|2|and the king/Nevuchadnetzar/your father|Dan.5.11
וַאֲרוּ עִם עֲנָנֵי שְׁמַיָּא|3|and lo/with/the clouds of/the heavens|Dan.7.13
עֲנָת מַלְכְּתָא וַאֲמֶרֶת|1|she replied/the queen/and she said|Dan.5.10
דִּי הַיְתִי מַלְכָּא אַבִי|3|whom/he brought/the king/my father|Dan.5.13
דִּי כְתָבָה דְנָה יִקְרוֹן|3|that/the writing/this/they will read aloud|Dan.5.15
מִן כָּל מַלְכְוָתָא|2|from/all/the kingdoms|Dan.7.23
וְתֵאכֻל כָּל אַרְעָא|2|so it may devour/all/the earth|Dan.7.23
דִּי תִיכּוּל פִּשְׁרִין לְמִפְשַׁר|1|that/you are able/interpretations/to interpret|Dan.5.16
וְאָחֳרִי דִּי סִלְקַת|2|and another/which/it came up|Dan.7.20
לָא הַנְעֵל קָדָמוֹהִי|1|not/he brought in/before him|Dan.6.19
לְקַיָּמָה קְיָם מַלְכָּא|1|to establish/the statute of/the king|Dan.6.8
וְלָא מְטוֹ לְאַרְעִית גֻּבָּא|2|and not/they reached/to the bottom of/the den|Dan.6.25
וְקִטְרֵי חַרְצֵהּ מִשְׁתָּרַיִן|0|and the joints of/his loin/loosened|Dan.5.6`,
`וַיֹּאמֶר אֶחָד קָדוֹשׁ לַפַּלְמוֹנִי הַמְדַבֵּר|3|and he said/one/holy/to the certain/who was speaking|Dan.8.13
אֲנַחְנוּ מַפִּילִים תַּחֲנוּנֵינוּ לְפָנֶיךָ|2|we/making fall/our supplications/before you|Dan.9.18
כִּדְמוּת בְּנֵי אָדָם|0|like the likeness of/sons of/humankind|Dan.10.16
נִרְדַּמְתִּי עַל פָּנַי|0|I was dazed/on/my face|Dan.8.18
וַתְּנִיעֵנִי עַל בִּרְכַּי|2|and it shook me/on/my knees|Dan.10.10
וּלְקֵץ שָׁנִים יִתְחַבָּרוּ|2|and to the end of/years/they will make an alliance|Dan.11.6
וְאַתָּה סְתֹם הֶחָזוֹן|2|and you/keep secret/the vision|Dan.8.26
וַיִּתְמַרְמַר אֵלָיו וַיַּךְ אֶת הָאַיִל|0|and it was enraged/against it/and it struck/·/the ram|Dan.8.7
וַיַּשְׁלִיכֵהוּ אַרְצָה וַיִּרְמְסֵהוּ|2|and it threw it/to ground/and it trampled it|Dan.8.7
יִנַּשְּׂאוּ לְהַעֲמִיד חָזוֹן|2|they will exalt themselves/to fulfill/vision|Dan.11.14
לְמַלֹּאות לְחָרְבוֹת יְרוּשָׁלִַם|1|to complete/to the ruins of/Yerushalayim|Dan.9.2
בַּמַּרְאָה נֶהֶפְכוּ צִירַי עָלַי|0|on the vision/they have turned/my pangs/on me|Dan.10.16
וְעַל מִבְצָרִים יְחַשֵּׁב מַחְשְׁבֹתָיו|3|and on/strongholds/he will plan/his plans|Dan.11.24
לָאִישׁ לְבוּשׁ הַבַּדִּים|2|to the man/clothed of/linen|Dan.12.6
וְעָשָׂה כִרְצוֹנוֹ הַמֶּלֶךְ|1|and he will do/according to his pleasure/the king|Dan.11.36
וְלֹא כְמָשְׁלוֹ אֲשֶׁר מָשָׁל|1|and not/like his dominion/which/he had dominion|Dan.11.4
חֲרָדָה גְדֹלָה נָפְלָה עֲלֵיהֶם|0|terror/great/it fell/on them|Dan.10.7
וָאֶשְׁמַע אֶת הָאִישׁ לְבוּשׁ הַבַּדִּים|4|and I heard/·/the man/clothed of/linen|Dan.12.7
וְהִצְלִיחַ עַד כָּלָה זַעַם|3|and he will succeed/until/it has been completed/indignation|Dan.11.36
וְהִגְבִּיר בְּרִית לָרַבִּים|0|and he will make strong/a covenant/to the many|Dan.9.27`,
`מַן שָׂם לְכֹם טְעֵם|3|who/he did make/for you/a decree|Ezr.5.3
דִּי שְׁלַחוּ עֲלוֹהִי|1|which/they sent/to him|Ezr.4.11
נִפְקְתָא תֶּהֱוֵא מִתְיַהֲבָא לְגֻבְרַיָּא אִלֵּךְ|0|the expense/let it be/given/to the men/these|Ezr.6.8
וּרְעוּת מַלְכָּא עַל דְּנָה|0|and the will of/the king/concerning/this|Ezr.5.17
וְלָא בַטִּלוּ הִמּוֹ|1|and not/they made cease/them|Ezr.5.5
מַן שָׂם לְכֹם טְעֵם|3|who/he did make/for you/a decree|Ezr.5.9
וּמִנִּי שִׂים טְעֵם|2|and from me/it is made/a decree|Ezr.6.11
וּבַיְתָה דְנָה סַתְרֵהּ|2|and the house/this/he destroyed it|Ezr.5.12
דִּי קִרְיְתָא דָךְ קִרְיָא מָרָדָא|3|that/the city/this/a city/rebellious|Ezr.4.15
וְהַכֶּסֶף וְהַזָּהָב נְדָבָה|2|and the silver/and the gold/a freewill offering|Ezr.8.28
דִּי מִדַּת עֲבַר נַהֲרָה|2|which/the tribute of/region beyond/the river|Ezr.6.8
וּמְהַנְזְקַת מַלְכִין וּמְדִנָן|2|and injuring/kings/and provinces|Ezr.4.15
מַן אִנּוּן שְׁמָהָת גֻּבְרַיָּא|2|what/they/the names of/the men|Ezr.5.4
הֵן לַעֲנָשׁ נִכְסִין|1|or/to the confiscation of/properti|Ezr.7.26
וּמֶלֶךְ לְיִשְׂרָאֵל רַב|1|and a king/of Yisrael/great|Ezr.5.11
וּמִנִּי שִׂים טְעֵם|1|and from me/it was made/a decree|Ezr.4.19
וּבַיְתֵהּ נְוָלוּ יִתְעֲבֵד|2|and his house/a refuse-heap/let it be made|Ezr.6.11
וּתְהַשְׁכַּח בִּסְפַר דָּכְרָנַיָּא וְתִנְדַּע|2|so you may find/in the book of/the records/so you may know|Ezr.4.15
עַבְדָךְ אֱנָשׁ עֲבַר נַהֲרָה|3|your servant/the man of/region beyond/the river|Ezr.4.11
וַעֲבִידְתָּא דָךְ אָסְפַּרְנָא מִתְעַבְדָא|0|and the work/this/diligently/being done|Ezr.5.8`,
`מַחֲזִיקִים וְהָרְמָחִים הַמָּגִנִּים|1|holding/and the spears/the shields|Neh.4.10
נֶגֶד שַׁעַר הַמִּפְקָד|2|before/the gate of/the muster|Neh.3.31
וְאַדִּירֵיהֶם לֹא הֵבִיאוּ צַוָּרָם|3|and their nobles/not/they brought/their neck|Neh.3.5
אֵין חֵלֶק וּצְדָקָה וְזִכָּרוֹן|3|not/a share/and a right/and a memorial|Neh.2.20
וַתִּקָּשֵׁר כָּל הַחוֹמָה|0|and it was joined together/all/the wall|Neh.3.38
הָעֹלִים מִשְּׁבִי הַגּוֹלָה|1|who came up/from the captivity of/the exile|Neh.7.6
אִישׁ חַרְבּוֹ אֲסוּרִים עַל מָתְנָיו|4|each one/his sword/girded/on/his hips|Neh.4.12
אִם יַעֲלֶה שׁוּעָל|2|if/it will go up/a fox|Neh.3.35
מַרְבִּים חֹרֵי יְהוּדָה אִגְּרֹתֵיהֶם|3|multiplying/the nobles of/Yehudah/their letters|Neh.6.17
וַיִּקְשְׁרוּ כֻלָּם יַחְדָּו|0|and they conspired/all of them/together|Neh.4.2
מַשָּׁא אִישׁ בְּאָחִיו|0|usury/each/on his brother|Neh.5.7
וַיִּפָּקְדוּ הַשּׁוֹעֲרִים וְהַמְשֹׁרְרִים|1|and they had been appointed/the gatekeepers/and the singers|Neh.7.1
שָׁלְטוּ עַל הָעָם|0|they domineered/over/the people|Neh.5.15
וָאָרִיבָה אֶת הַחֹרִים וְאֶת הַסְּגָנִים|4|and I contended/with/the nobles/and with/the officials|Neh.5.7
וַתְּהִי צַעֲקַת הָעָם וּנְשֵׁיהֶם|1|and it was/the cry of distress of/the people/and their wives|Neh.5.1
וַיֹּאמֶר הַתִּרְשָׁתָא לָהֶם|1|and he said/the governor/to them|Neh.7.65
לִהְיוֹת פֶּחָם בְּאֶרֶץ יְהוּדָה|1|to be/their governor/in the land of/Yehudah|Neh.5.14
הַתִּרְשָׁתָא נָתַן לָאוֹצָר|0|the governor/he gave/to the treasury|Neh.7.69
הַבּוֹנִים בַּחוֹמָה וְהַנֹּשְׂאִים בַּסֶּבֶל|3|who were rebuilding/the wall/and the were carrying/in burden|Neh.4.11
וְאֵת שַׁעַר הַדָּגִים|2|·/the gate of/the fish|Neh.3.3`,
`וַתֵּרֶא אֶת עֳנִי אֲבֹתֵינוּ|2|and you saw/·/the affliction of/our ancestors|Neh.9.9
וְאַתָּה בְּרַחֲמֶיךָ הָרַבִּים|1|and you/in your compassion/great|Neh.9.19
מִסֶּלַע הוֹצֵאתָ לָהֶם|0|from a rock/you brought forth/for them|Neh.9.15
וַאֲמָנָה עַל הַמְשֹׁרְרִים|0|and a firm ordinance/on/the singers|Neh.11.23
וַיַּשְׁלִכוּ אֶת תּוֹרָתְךָ אַחֲרֵי גַוָּם|4|and they threw/·/your law/behind/their back|Neh.9.26
וּמַנְךָ לֹא מָנַעְתָּ מִפִּיהֶם|0|and your mon/not/you withheld/from their mouth|Neh.9.20
עָלוּ עַל מַעֲלוֹת עִיר דָּוִיד|2|they went up/on/the steps of/the city of/David|Neh.12.37
וָאָרִיבָה אֶת הַסְּגָנִים|2|and I contended/with/the officials|Neh.13.11
שַׂלְמֹתֵיהֶם לֹא בָלוּ|2|their clothes/not/they wore out|Neh.9.21
לַעֲשׂוֹת לוֹ נִשְׁכָּה|2|by making/for him/a room|Neh.13.7
וְאֵלֶּה רָאשֵׁי הַמְּדִינָה|2|and these/the leaders of/the province|Neh.11.3
וְהַיָּם בָּקַעְתָּ לִפְנֵיהֶם|1|and the sea/you split open/before them|Neh.9.11
וַתִּמְשֹׁךְ עֲלֵיהֶם שָׁנִים רַבּוֹת|0|and you prolonged/towards them/years/many|Neh.9.30
וַיַּבְדִּילוּ כָל עֵרֶב|0|and they separated/every/person of mixed ancestry|Neh.13.3
וְאַתֶּם מוֹסִיפִים חָרוֹן עַל יִשְׂרָאֵל|2|and you/increasing/anger/toward/Yisrael|Neh.13.18
וַיַּקְשׁוּ אֶת עָרְפָּם|0|and they stiffened/·/their neck|Neh.9.17
וּבָאִים בְּאָלָה וּבִשְׁבוּעָה|2|and going/in a curse/and in an oath|Neh.10.30
וְאַרְבָּעִים שָׁנָה כִּלְכַּלְתָּם בַּמִּדְבָּר|2|and forty/year/you sustained them/in the wilderness|Neh.9.21
וְשִׁיר תְּהִלָּה וְהֹדוֹת|1|and the song of/praise/and thanksgiving|Neh.12.46
וַיֹּאכְלוּ וַיִּשְׂבְּעוּ וַיַּשְׁמִינוּ|2|and they ate/and they were satisfied/and they grew fat|Neh.9.25`,
`אֵלֶּה רָאשֵׁי אָבוֹת לְתֹלְדוֹתָם|3|these/the chiefs of/fathers/to their generations|1Ch.8.28
נָתְנוּ אֶת עָרֵי הַמִּקְלָט|3|people gave/·/the cities of/refuge|1Ch.6.42
וּבְנֵי שְׁמוּאֵל הַבְּכֹר יוֹאֵל וַשְׁנִי|3|and sons of/Shmuel/the firstborn/Yoel/second|1Ch.6.13
יָלַד אֶת צִידוֹן בְּכֹרוֹ|2|he fathered/·/Tzidon/his firstborn|1Ch.1.13
נָגִיד הָיָה עֲלֵיהֶם לְפָנִים|0|a leader/he had been/them over/before|1Ch.9.20
גְּדוּדֵי צְבָא מִלְחָמָה|0|the troops of/the war of/warfare|1Ch.7.4
וַיִּמְצְאוּ מִרְעֶה שָׁמֵן וָטוֹב|1|and they found/pasture/fertile/and good|1Ch.4.40
גְּמַלֵּיהֶם חֲמִשִּׁים אֶלֶף וְצֹאן|0|their camels/fifty/thousand/and sheep|1Ch.5.21
וּמִמַּחֲצִית מַטֵּה מְנַשֶּׁה|0|and from half of/the tribe of/Menashe|1Ch.6.55
וַיִּתְאַבֵּל אֶפְרַיִם אֲבִיהֶם|0|and he mourned/Efrayim/their father|1Ch.7.22
וְכָל יִשְׂרָאֵל הִתְיַחְשׂוּ|2|and all/Yisrael/they had themselves enrolled|1Ch.9.1
הֵמָּה יִסַּד דָּוִיד וּשְׁמוּאֵל הָרֹאֶה|1|them/he had appointed/David/and Shmuel/the seer|1Ch.9.22
אֶת שְׁאֵרִית הַפְּלֵטָה|2|·/the remnant of/the escaped remnant|1Ch.4.43
וְהָיוּ עַל הַלְּשָׁכוֹת|2|and they were/over/the store-rooms|1Ch.9.26
עַל לֶחֶם הַמַּעֲרָכֶת|2|over/the bread of/the row|1Ch.9.32
וְהֵם עַל הַמַּפְתֵּחַ|2|and they/over/the key|1Ch.9.27
וְעַל הַסֹּלֶת וְהַיַּיִן וְהַשֶּׁמֶן|1|and over/the fine flour/and the wine/and the oil|1Ch.9.29
אַרְבַּעַת גִּבֹּרֵי הַשֹּׁעֲרִים|2|four/the mighty of/the gatekeepers|1Ch.9.26
שֵׁשׁ מֵאוֹת וְתִשְׁעִים|2|six/hundred/and ninety|1Ch.9.6`,
`בִּכְלֵי שִׁיר נְבָלִים וְכִנֹּרוֹת|2|with the instruments of/song/lyres/and harps|1Ch.15.16
אַף תִּכּוֹן תֵּבֵל|2|also/it is established/world|1Ch.16.30
וְעִמָּהֶם בְּצִנָּה וַחֲנִית|2|and with them/with shield/and spear|1Ch.12.35
וְאֶת גֻּלְגָּלְתּוֹ תָקְעוּ|1|·/his skull/they fixed|1Ch.10.10
עַל כָּל גְּדוֹתָיו|2|over/all/its banks|1Ch.12.16
יִשְׂמְחוּ הַשָּׁמַיִם וְתָגֵל הָאָרֶץ|2|let them rejoice/the heavens/and let it be glad/the earth|1Ch.16.31
וַיִּלְכֹּד דָּוִיד אֶת מְצֻדַת צִיּוֹן|3|and he captured/David/·/the stronghold of/Tziyon|1Ch.11.5
וְאַתָּה תִּהְיֶה נָגִיד|2|and you/you will be/ruler|1Ch.11.2
שִׁירוּ לוֹ זַמְּרוּ לוֹ|2|sing/to him/sing praises/to him|1Ch.16.9
בְּכִנֹּרוֹת עַל הַשְּׁמִינִית|0|with harps/on/the sheminith|1Ch.15.21
וַיַּקְהֵל דָּוִיד אֶת כָּל יִשְׂרָאֵל|0|and he assembled/David/·/all/Yisrael|1Ch.15.3
עָזְרוּ עִם דָּוִיד עַל הַגְּדוּד|4|they helped/with/David/on/the marauding band|1Ch.12.22
הוֹד וְהָדָר לְפָנָיו|0|splendor/and majesty/before him|1Ch.16.27
וְגַם לִשְׁאוֹל בָּאוֹב|2|and also/to consult/by necromancy|1Ch.10.13
וְהוּא עוֹרֵר אֶת חֲנִיתוֹ|3|and he/he wielded/·/his spear|1Ch.11.20
וְעַד הֵנָּה מַרְבִּיתָם|2|and until/now/their greater part|1Ch.12.30
בִּהְיוֹתְכֶם מְתֵי מִסְפָּר|1|when you were/the men of/number|1Ch.16.19
וַתְּהִי חֶלְקַת הַשָּׂדֶה|1|and it was/the portion of/the field|1Ch.11.13
אֶת שְׁאָר הָעִיר|1|·/the remainder of/the city|1Ch.11.8
וַיִּשְׂאוּ אֶת גּוּפַת שָׁאוּל|2|and they took/·/the corpse of/Shaul|1Ch.10.12`,
`וַיְעַקֵּר דָּוִיד אֶת כָּל הָרֶכֶב|0|and he hamstrung/David/·/all/the chariotry|1Ch.18.4
אֵת כָּל הַגְּדוּלָּה|2|·/all/the greatness|1Ch.17.19
וְלַנְּחֹשֶׁת וְלַבַּרְזֶל אֵין מִשְׁקָל|3|and to the bronze/and to the iron/not/weight|1Ch.22.14
וַיִּפֹּל דָּוִיד וְהַזְּקֵנִים מְכֻסִּים בַּשַּׂקִּים|4|and he fell/David/and the elders/covered/in sackcloth|1Ch.21.16
כִּי נִגְּפוּ לִפְנֵי יִשְׂרָאֵל|1|that/they had been defeated/before/Yisrael|1Ch.19.16
וַיִּכְרֹת אֶת מַדְוֵיהֶם בַּחֵצִי|2|and he cut off/·/their robes/in the middle|1Ch.19.4
וַיָּשֶׂם בֶּאֱדוֹם נְצִיבִים|2|and he put/in Edom/garrisons|1Ch.18.13
כְּתוֹר הָאָדָם הַמַּעֲלָה|0|according to the order of/humankind/the going up|1Ch.17.17
לַחְצוֹב אַבְנֵי גָזִית|2|to cut/the stones of/hewn|1Ch.22.2
וְלֹא יוֹסִיפוּ בְנֵי עַוְלָה לְבַלֹּתוֹ|3|and not/they will repeat/sons of/injustice/to consume it|1Ch.17.9
כִּי נִגְּפוּ לִפְנֵי יִשְׂרָאֵל|1|that/they had been defeated/before/Yisrael|1Ch.19.19
עַד אֲשֶׁר יְצַמַּח זְקַנְכֶם|3|until/that/it will grow back/your beard|1Ch.19.5
אֶת כָּל הַגְּדֻלּוֹת|2|·/all/the greatness|1Ch.17.19
אֵת שִׁלְטֵי הַזָּהָב|1|·/the shields of/gold|1Ch.18.7
בַּעֲבוּר עַבְדְּךָ וּכְלִבְּךָ|0|for the sake of/your servant/and according to your heart|1Ch.17.19
וְשִׁבְעַת אֲלָפִים פָּרָשִׁים|2|and seven/thousand/horsemen|1Ch.18.4
וְאֶצְבְּעֹתָיו שֵׁשׁ וָשֵׁשׁ עֶשְׂרִים וְאַרְבַּע|0|and his digits/six/and six/twenty/and four|1Ch.20.6
תְּנָה לִּי מְקוֹם הַגֹּרֶן|3|give/to me/the place of/the threshing floor|1Ch.21.22
הוּא יִהְיֶה אִישׁ מְנוּחָה|3|he/he will be/a man of/rest|1Ch.22.9
וַיָּסֶת אֶת דָּוִיד|0|and he incited/·/David|1Ch.21.1`,
`עַשְׁתֵּי עָשָׂר לְעַשְׁתֵּי עָשָׂר הַחֹדֶשׁ|2|one/ten/for one/ten/the month|1Ch.27.14
וַיְהִי מִסְפָּרָם לְגֻלְגְּלֹתָם לִגְבָרִים|2|and it was/their number/to their skulls/to men|1Ch.23.3
חֲזַק וֶאֱמַץ וַעֲשֵׂה|1|be strong/and be brave/and act|1Ch.28.20
בִּמְצִלְתַּיִם נְבָלִים וְכִנֹּרוֹת|1|with cymbals/lyres/and harps|1Ch.25.6
אֵלֶּה פְקֻדָּתָם לַעֲבֹדָתָם|1|these/their group/for their service|1Ch.24.19
בְּמִשְׁקַל מְנוֹרָה וּמְנוֹרָה|1|by the weight of/a lampstand/and a lampstand|1Ch.28.15
וְלִכְפוֹרֵי הַכֶּסֶף בְּמִשְׁקָל|0|and for the bowls of/silver/by weight|1Ch.28.17
לְמָחֳרַת הַיּוֹם הַהוּא|0|to the next day of/the day/that|1Ch.29.21
לֹא יַרְפְּךָ וְלֹא יַעַזְבֶךָּ|1|not/he will abandon you/and not/he will forsake you|1Ch.28.20
וַיָּמָת נָדָב וַאֲבִיהוּא לִפְנֵי אֲבִיהֶם|2|and he died/Nadav/and Avihu/before/their father|1Ch.24.2
וַיָּמָת בְּשֵׂיבָה טוֹבָה|1|and he died/in old age/good|1Ch.29.28
וַיִּתֵּן עָלָיו הוֹד מַלְכוּת|2|and he put/on him/the majesty of/royalty|1Ch.29.25
רִבּוֹ וּשְׁמוֹנַת אֲלָפִים|0|ten thousand/and eight/thousand|1Ch.29.7
עַל פְּקֻדַּת יִשְׂרָאֵל|1|over/the oversight of/Yisrael|1Ch.26.30
כַּצֵּל יָמֵינוּ עַל הָאָרֶץ|0|like shadow/our days/on/the earth|1Ch.29.15
בְּמִסְפַּר שֵׁמוֹת לְגֻלְגְּלֹתָם|2|by the number of/names/to their skulls|1Ch.23.24
כָּל אֵלֶּה שָׂרֵי הָרְכוּשׁ|3|all/these/the officials of/the property|1Ch.27.31
וְכֹל אֶבֶן יְקָרָה וְאַבְנֵי שַׁיִשׁ|4|and every/stone/precious/and the stones of/alabaster|1Ch.29.2
וְהָעֹשֶׁר וְהַכָּבוֹד מִלְּפָנֶיךָ|0|and wealth/and honor/from before you|1Ch.29.12
וְכָל יֵצֶר מַחֲשָׁבוֹת|2|and every/the inclination of/thoughts|1Ch.28.9`,
`וַיַּעַשׂ רִמּוֹנִים מֵאָה|1|and he made/pomegranates/one hundred|2Ch.3.16
וַיַּעַשׂ שַׁרְשְׁרוֹת בַּדְּבִיר|2|and he made/chains/in the innermost room|2Ch.3.16
וּשְׂפָתוֹ כְּמַעֲשֵׂה שְׂפַת כּוֹס|3|and its lip/like the work of/the lip of/a cup|2Ch.4.5
וּלְפַתֵּחַ כָּל פִּתּוּחַ|2|and to engrave/every/engraving|2Ch.2.13
וּמוֹצָא הַסּוּסִים אֲשֶׁר לִשְׁלֹמֹה|0|and the export of/the horses/which/to Shlomo|2Ch.1.16
וְאֶת הָרִמּוֹנִים אַרְבַּע מֵאוֹת|1|·/the pomegranates/four/hundred|2Ch.4.13
וַיְחַפֵּהוּ זָהָב טוֹב|0|and he overlaid it/gold/fine|2Ch.3.8
בְּאֶרֶץ שִׁבְיָם לֵאמֹר|1|in the land of/their captivity/saying|2Ch.6.37
וְהַפֶּרַח וְהַנֵּרוֹת וְהַמֶּלְקַחַיִם|2|and the blossom/and the lamps/and the tongs|2Ch.4.21
כִּי לֹא נֶחְקַר|2|that/not/it was ascertained|2Ch.4.18
וַיְצַף אֶת הַבַּיִת אֶבֶן יְקָרָה|0|and he overlaid/·/the house/stone/precious|2Ch.3.6
וְאֶת הַכִּיֹּרוֹת עָשָׂה|1|·/the lavers/he made|2Ch.4.14
חִפָּה עֵץ בְּרוֹשִׁים|0|he overlaid/the wood of/cypresses|2Ch.3.5
וְנָשָׁא בוֹ אָלָה|2|and he will impose/on him/an oath|2Ch.6.22
כֹּרִים עֶשְׂרִים אֶלֶף|0|cors/twenty/thousand|2Ch.2.9
וַיַּעַשׂ כִּיּוֹרִים עֲשָׂרָה|1|and he made/lavers/ten|2Ch.4.6
שְׁנַיִם טוּרִים הַבָּקָר|1|two/rows/the cattle|2Ch.4.3
וַיַּעַל עָלָיו תִּמֹרִים|2|and he put up/on it/palm trees|2Ch.3.5
כָּל תְּפִלָּה כָל תְּחִנָּה|3|every/prayer/every/supplication|2Ch.6.29
בִּמְצִלְתַּיִם וּבִנְבָלִים וְכִנֹּרוֹת|2|with cymbals/and with lyres/and harps|2Ch.5.12`,
`וּבְכָל רְצוֹנָם בִּקְשֻׁהוּ|1|and with all/their will/they had sought him|2Ch.15.15
וַיְהִי מִדֵּי בוֹא הַמֶּלֶךְ|1|and it was/as often as/came/the king|2Ch.12.11
לֵךְ הָפֵר בְּרִיתְךָ|1|go/break/your covenant|2Ch.16.3
אֲשֶׁר חָשַׁק לִבְנוֹת בִּירוּשָׁלִַם וּבַלְּבָנוֹן|1|which/he desired/to build/in Yerushalayim/and in Levanon|2Ch.8.6
וַיַּעַשׂ הַמֶּלֶךְ שְׁלֹמֹה מָאתַיִם צִנָּה|4|and he made/the king/Shlomo/two hundred/body shield|2Ch.9.15
וּבְכָל עִיר וָעִיר צִנּוֹת וּרְמָחִים|4|and in every/city/and a city/body shields/and spears|2Ch.11.12
וּשְׁאָר דִּבְרֵי שְׁלֹמֹה|0|and the rest of/the matters of/Shlomo|2Ch.9.29
וַיִּלְכֹּד אֶת עָרֵי הַמְּצֻרוֹת|3|and he captured/·/the cities of/fortifications|2Ch.12.4
עַל הַצִּנָּה הָאֶחָת|1|on/the body shield/one|2Ch.9.15
וַיָּסַר אֶת מִזְבְּחוֹת הַנֵּכָר|3|and he removed/·/the altars of/foreignness|2Ch.14.2
אָבִי הֶעְמִיס עֲלֵיכֶם עֹל כָּבֵד|1|my father/he loaded/on you/a yoke/heavy|2Ch.10.11
וּמֵעֻלּוֹ הַכָּבֵד אֲשֶׁר נָתַן עָלֵינוּ|0|and some of his yoke/heavy/which/he put/on us|2Ch.10.4
וַיִּפְשְׁעוּ יִשְׂרָאֵל בְּבֵית דָּוִיד|0|and they have rebelled/Yisrael/against the house of/David|2Ch.10.19
יִסַּר אֶתְכֶם בַּשּׁוֹטִים|2|he disciplined/you/with whips|2Ch.10.14
וְלֹא עָצַר כֹּחַ יָרָבְעָם עוֹד|1|and not/he retained/the strength of/Yeravam/again|2Ch.13.20
אֲנָשִׁים רֵקִים בְּנֵי בְלִיַּעַל|3|men/empty/sons of/worthlessness|2Ch.13.7
הִתְאַמֵּץ לַעֲלוֹת בַּמֶּרְכָּבָה|2|he proved himself strong/to go up/in the chariot|2Ch.10.18
וַיְאַמְּצוּ אֶת רְחַבְעָם בֶּן שְׁלֹמֹה|0|and they strengthened/·/Rechavam/son of/Shlomo|2Ch.11.17
וְלֹא תִתַּךְ חֲמָתִי בִּירוּשָׁלִַם|1|and not/it will pour forth/my rage/on Yerushalayim|2Ch.12.7
וְכֻתְּתוּ גוֹי בְּגוֹי|0|and they were crushed/nation/by nation|2Ch.15.6`,
`עַוְלָה וּמַשֹּׂא פָנִים|0|injustice/and the lifting up of/face|2Ch.19.7
וַתַּעַל אֲרוּכָה לַמְּלָאכָה|1|and it went up/repair/for the work|2Ch.24.13
וַיְהִי לוֹ עֹשֶׁר וְכָבוֹד|2|and it belonged/to him/wealth/and honor|2Ch.17.5
וְאַתָּה בָּחֳלָיִים רַבִּים|1|and you/in sickness/great|2Ch.21.15
וְלֹא עָשׂוּ לוֹ עַמּוֹ שְׂרֵפָה|4|and not/they made/for him/his people/a burning|2Ch.21.19
עִם עָרֵי מְצֻרוֹת|2|with/the cities of/fortifications|2Ch.21.3
מִדֵּי שָׁנָה בְּשָׁנָה|0|as often as/a year/in a year|2Ch.24.5
וַיִּפְשַׁע אֱדוֹם מִתַּחַת יַד יְהוּדָה|0|and it has rebelled/Edom/from under/the hand of/Yehudah|2Ch.21.10
וַיִּהְיוּ שֹׂכְרִים חֹצְבִים וְחָרָשִׁים|3|and they were/hiring/stone cutters/and craftsmen|2Ch.24.12
תְּפַתֶּה וְגַם תּוּכָל|0|you will deceive/and also/you will prevail|2Ch.18.21
וַיִּתֵּן נְצִיבִים בְּאֶרֶץ יְהוּדָה|1|and he put/garrisons/in the land of/Yehudah|2Ch.17.2
בְּאֵלֶּה תְּנַגַּח אֶת אֲרָם|1|with these/you will gore/·/Aram|2Ch.18.10
וְהַשָּׂרִים וְהַחֲצֹצְרוֹת עַל הַמֶּלֶךְ|1|and the officials/and the trumpets/with/the king|2Ch.23.13
לָתֵת לוֹ נִיר וּלְבָנָיו|2|to give/to him/a lamp/and to his descendants|2Ch.21.7
וַיִּקֹּד יְהוֹשָׁפָט אַפַּיִם|0|and he bowed low/Yehoshafat/face|2Ch.20.18
בְּיָמָיו פָּשַׁע אֱדוֹם|1|in his days/it rebelled/Edom|2Ch.21.8
וְהִנָּם פְּגָרִים נֹפְלִים אַרְצָה|1|and they there/corpses/lying/to ground|2Ch.20.24
עַד יֵצְאוּ מֵעֶיךָ מִן הַחֹלִי|2|until/they will come out/your bowels/from/the sickness|2Ch.21.15
וּמְצָאתֶם אֹתָם בְּסוֹף הַנַּחַל|2|and you will find/them/at the end of/the wadi|2Ch.20.16
חֶרֶב שְׁפוֹט וְדֶבֶר וְרָעָב|2|sword/judgment/and pestilence/and famine|2Ch.20.9`,
`גַּם סָגְרוּ דַּלְתוֹת הָאוּלָם|3|also/they shut/the doors of/the porch|2Ch.29.7
וַיִּקְשְׁרוּ עָלָיו קֶשֶׁר בִּירוּשָׁלִַם|0|and they conspired/on him/a conspiracy/in Yerushalayim|2Ch.25.27
וַעֲשֶׂרֶת אֲלָפִים כֹּרִים חִטִּים|2|and ten/thousand/cors/wheat|2Ch.27.5
לַעֲשׂוֹת אֶת חַג הַמַּצּוֹת|3|to observe/·/the festival of/the unleavened bread|2Ch.30.13
וַיִּשְׁבּוּ מִמֶּנּוּ שִׁבְיָה גְדוֹלָה|2|and they took captive/from him/a group of captives/large|2Ch.28.5
לֹא תָבִיאוּ אֶת הַשִּׁבְיָה הֵנָּה|3|not/you must bring/·/the group of captives/here|2Ch.28.13
וַיְבִיאוּם יְרֵחוֹ עִיר הַתְּמָרִים|3|and they brought them/Yericho/the city of/the palm trees|2Ch.28.15
וַיַּשְׁלִיכוּם מֵרֹאשׁ הַסֶּלַע|2|and they threw them/from the top of/cliff|2Ch.25.12
וַיַּגִּישׁוּ אֶת שְׂעִירֵי הַחַטָּאת|2|and they brought near/·/the goats of/the sin offering|2Ch.29.23
וַתַּהַרְגוּ בָם בְזַעַף|2|and you have killed/among them/in a rage|2Ch.28.9
לָמָּה תִתְגָּרֶה בְּרָעָה|1|why/you will engage in strife/with harm|2Ch.25.19
מָגִנִּים וּרְמָחִים וְכוֹבָעִים|1|shields/and spears/and helmets|2Ch.26.14
וַתָּבוֹא תְפִלָּתָם לִמְעוֹן קָדְשׁוֹ|2|and it came/their prayer/to the dwelling of/his holiness|2Ch.30.27
וּצְפִירֵי עִזִּים שִׁבְעָה לְחַטָּאת|0|and the he-goats of/goats/seven/to a sin offering|2Ch.29.21
וַיַּעַשׂ לוֹ מִזְבְּחוֹת בְּכָל פִּנָּה|4|and he made/for himself/altars/at every/corner|2Ch.28.24
וַיִּפְרֹץ בְּחוֹמַת יְרוּשָׁלִַם|0|and he made a breach/in the wall of/Yerushalayim|2Ch.25.23
וַיַּחְצֹב בֹּרוֹת רַבִּים|0|and he dug/wells/many|2Ch.26.10
בְּמִצְוַת דָּוִיד וְגָד חֹזֵה הַמֶּלֶךְ|3|by the command of/David/and Gad/the seer of/the king|2Ch.29.25
וְגַם מַסֵּכוֹת עָשָׂה|1|and also/molten images/he made|2Ch.28.2
וְאֶת שֻׁלְחַן הַמַּעֲרֶכֶת|2|·/the table of/the row|2Ch.29.18`,
`וַיְהִי עָלָיו קֶצֶף|2|and it was/towards him/wrath|2Ch.32.25
מַעְשַׂר בָּקָר וָצֹאן|0|a tithe of/herd/and flock|2Ch.31.6
בְּמִפְקַד יְחִזְקִיָּהוּ הַמֶּלֶךְ|0|by the appointment of/Chizkiyahu/the king|2Ch.31.13
וַיַּעֲמֹד הַמֶּלֶךְ עַל עָמְדוֹ|3|and he stood/the king/at/his place|2Ch.34.31
הִרְבּוּ בְנֵי יִשְׂרָאֵל רֵאשִׁית דָּגָן|4|they multiplied/the people of/Yisrael/the first of/grain|2Ch.31.5
וְאֶת חַג הַמַּצּוֹת|2|·/the festival of/the unleavened bread|2Ch.35.17
וְכָל כְּלֵי מַחֲמַדֶּיהָ|2|and all/the articles of/its preciousness|2Ch.36.19
הַמּוֹפֵת אֲשֶׁר הָיָה בָאָרֶץ|0|the sign/which/it had happened/in the land|2Ch.32.31
וְאֻרָוֹת לְכָל בְּהֵמָה וּבְהֵמָה|0|and stalls/for all/livestock/and livestock|2Ch.32.28
וְהַחַמָּנִים אֲשֶׁר לְמַעְלָה מֵעֲלֵיהֶם|0|and the incense altars/which/upwards/above them|2Ch.34.4
וְכָל הַחַמָּנִים גִּדַּע|2|and all/the incense altars/he cut down|2Ch.34.7
וַיַּעֲנֹשׁ אֶת הָאָרֶץ|0|and he imposed a fine on/·/the land|2Ch.36.3
אֶת פֶּסֶל הַסֶּמֶל|2|·/the idol of/sculpture|2Ch.33.7
וַיְקוֹנֵן יִרְמְיָהוּ עַל יֹאשִׁיָּהוּ|0|and he made a lament/Yirmiyahu/on/Yoshiyahu|2Ch.35.25
וְגַם בַּמֶּלֶךְ נְבוּכַדְנֶאצַּר מָרָד|3|and also/against the king/Nevuchadnetzar/he rebelled|2Ch.36.13
לָמוּת בְּרָעָב וּבְצָמָא|2|to die/by hunger/and by thirst|2Ch.32.11
וַיְבַשְּׁלוּ הַפֶּסַח בָּאֵשׁ|0|and they cooked/the Pesach/in the fire|2Ch.35.13
וַיְהִי לִיחִזְקִיָּהוּ עֹשֶׁר וְכָבוֹד|2|and it belonged/to Chizkiyahu/wealth/and honor|2Ch.32.27
וַיַּעֲבִירֻהוּ עֲבָדָיו מִן הַמֶּרְכָּבָה|3|and they took him away/his servants/from/the chariot|2Ch.35.24
וַיַּישְּׁרֵם לְמַטָּה מַּעְרָבָה|2|and he directed them/downwards/to the west|2Ch.32.30`
];
