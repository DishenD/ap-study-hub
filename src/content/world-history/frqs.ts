import type { Frq } from "@/lib/types";
import { dbqRubric, doc, frqBase, frqPart, leqRubric } from "./helpers";

// Original free-response questions for AP World History: Modern in the May 2027
// format. Short answers: 3 required, each with a source (SAQ1 a historian's
// argument, SAQ2 a primary text, SAQ3 a non-text source such as a chart).
// The DBQ (7 documents) and LEQ use the College Board's unchanged rubrics.

const SAQ_SETUP = "Use the source below to answer all parts of the question that follows.";

// =============================================================== SAQ 1
// Secondary source (historian-style passage).

const saq1: Frq[] = [
  {
    ...frqBase("whfrq-saq1-u1", "SAQ1", ["unit-1", "unit-2"]),
    title: "Commercial growth in Song China",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Passage written for StudyHub practice (historian-style interpretation)",
        "Between about 1000 and 1200, China became the most commercialized society in the world. Champa rice from Vietnam let farmers in the south harvest two crops a year, and the surplus fed great cities such as Hangzhou. Paper money, canals and a huge network of markets tied villages to cities. Yet this was not a free market in the modern sense: the Song state taxed trade heavily, ran monopolies on salt and iron, and depended on Confucian scholar-officials who looked down on merchants.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Describe the historian's argument about the economy of Song China.",
        [
          "Accept: describes the argument that Song China became highly commercialized (more food, markets, cities, paper money) but that the state and Confucian values still limited or controlled commerce.",
        ],
        "The historian argues that Song China had a booming commercial economy, built on Champa rice, canals and paper money, but that this growth happened under heavy state control and in a society whose Confucian elite looked down on merchants.",
      ),
      frqPart(
        "B",
        "Explain how one piece of historical evidence from the period 1200 to 1450 supports the historian's argument.",
        [
          "Accept: explains how specific evidence supports the argument. Examples: the Grand Canal moving rice and goods between south and north; Chinese porcelain and silk exported along the Silk Roads and Indian Ocean; the use of paper money (continued under the Yuan); Ming state control of maritime trade (Zheng He's voyages were state-run).",
        ],
        "Chinese porcelain and silk were in such demand that they were traded across the Indian Ocean as far as East Africa, showing how productive and commercialized China's economy was. At the same time, the Ming state ran Zheng He's voyages itself, which shows the government still controlled major trade.",
      ),
      frqPart(
        "C",
        "Explain one way in which a historical development in another region in the period 1200 to 1450 was similar to the developments described in the passage.",
        [
          "Accept: explains a similar development elsewhere. Examples: growth of trading cities such as Venice, Genoa or the Hanseatic League towns; Swahili city-states growing rich from Indian Ocean trade; Mali's wealth from trans-Saharan trade, taxed by the state; banking and bills of exchange in Europe and the Islamic world.",
        ],
        "In West Africa, the Mali Empire also grew rich from long-distance commerce, taxing the gold and salt trade across the Sahara. Like the Song state, Mali's rulers profited from and controlled trade rather than leaving it entirely to merchants.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq1-u4", "SAQ1", ["unit-4"]),
    title: "The Columbian Exchange and population",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Passage written for StudyHub practice (historian-style interpretation)",
        "The Columbian Exchange is often told as a story of loss, and in the Americas it was a catastrophe: smallpox and measles killed most of the Indigenous population within a century. But the same exchange fed the Old World. Maize and sweet potatoes spread through the hills of southern China; potatoes became the food of the poor in northern Europe; cassava and maize became staples in West and Central Africa. The exchange that emptied one hemisphere helped fill the other.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Identify one claim the historian makes about the effects of the Columbian Exchange.",
        [
          "Accept: identifies a claim, such as that disease devastated Indigenous populations in the Americas, or that American crops supported population growth in Afro-Eurasia, or that the exchange had opposite effects in the two hemispheres.",
        ],
        "The historian claims that American crops such as maize, potatoes and cassava helped feed growing populations in China, Europe and Africa.",
      ),
      frqPart(
        "B",
        "Explain how one piece of historical evidence from the period 1450 to 1750 supports the historian's argument.",
        [
          "Accept: explains how evidence supports the argument. Examples: the collapse of the population of central Mexico after the conquest; the population growth of Qing China, aided by new crops; the spread of the potato in Ireland and Prussia; cassava in Kongo and Angola.",
        ],
        "China's population roughly doubled during the Qing period, in part because maize and sweet potatoes could be grown on hillsides where rice could not, supporting the historian's point that American crops helped fill Afro-Eurasia.",
      ),
      frqPart(
        "C",
        "Explain one way in which the Columbian Exchange affected African societies in the period 1450 to 1750 that is NOT mentioned in the passage.",
        [
          "Accept: explains another effect on Africa. Examples: the collapse of Indigenous labor in the Americas increased demand for enslaved Africans, expanding the Atlantic slave trade; loss of population in parts of West and Central Africa; some states (Asante, Dahomey) grew powerful through the trade; sugar plantations in the Americas drove the trade.",
        ],
        "Because disease killed so many Indigenous Americans, European planters turned to enslaved Africans to work sugar plantations, so the Columbian Exchange helped expand the Atlantic slave trade, taking millions of people from West and Central Africa.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq1-u5", "SAQ1", ["unit-5", "unit-6"]),
    title: "Why Britain industrialized first",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Passage written for StudyHub practice (historian-style interpretation)",
        "Historians once explained Britain's Industrial Revolution mainly by British qualities: inventiveness, a culture of thrift, secure property rights. Those mattered. But two pieces of luck mattered as much. Britain's coal lay close to the surface and close to its cities, so steam power was cheap. And its colonies and the Atlantic trade gave it cotton, sugar, timber and markets far beyond what its own small territory could supply. Without coal and colonies, British ingenuity might have hit the same limits that held back other advanced economies, such as China's.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Describe the historian's argument about the causes of British industrialization.",
        [
          "Accept: describes the argument that, in addition to British institutions and culture, access to cheap coal and to colonial resources and markets were key causes of Britain's industrialization.",
        ],
        "The historian argues that Britain industrialized first not only because of British inventiveness and property rights, but also because of access to cheap coal near its cities and to resources and markets from its colonies and the Atlantic trade.",
      ),
      frqPart(
        "B",
        "Explain how one piece of historical evidence from the period 1750 to 1900 supports the historian's argument.",
        [
          "Accept: explains how evidence supports the argument. Examples: Watt's steam engine burned coal and powered factories and railways; raw cotton from the American South and India supplied Manchester's mills; British cloth was sold in India and other colonial markets; profits from the Atlantic trade provided capital.",
        ],
        "British textile mills in Manchester depended on raw cotton grown by enslaved people in the American South and on markets in India, which shows that the Atlantic economy and colonies supplied resources Britain did not have at home.",
      ),
      frqPart(
        "C",
        "Explain one piece of historical evidence that a historian could use to challenge or modify the historian's argument.",
        [
          "Accept: explains evidence that challenges or qualifies the argument. Examples: other states with colonies (Spain, Portugal) did not industrialize early; Belgium and Germany industrialized with coal but few colonies; British legal protections, patents and banking were distinctive; the agricultural revolution freed labor; Japan industrialized later with few resources, through state action.",
        ],
        "Spain and Portugal had large colonial empires but did not industrialize early, which suggests that colonies alone were not enough and that British institutions such as patents, banks and protected property were also essential.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq1-u7", "SAQ1", ["unit-7"]),
    title: "World War I as total war",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Passage written for StudyHub practice (historian-style interpretation)",
        "The war of 1914 was not won on the battlefield alone. It was won in factories, in ration lines and in the colonies. Governments took control of industry and food supplies, censored newspapers and filled every wall with posters. Women replaced men on assembly lines and in offices. Britain and France drew more than a million soldiers and laborers from India, Africa and Indochina. For the first time, whole societies, and whole empires, were organized for war.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Describe the historian's argument about World War I.",
        [
          "Accept: describes the argument that World War I was a total war in which governments mobilized entire societies and empires (industry, food, propaganda, women's labor, colonial soldiers), not just armies.",
        ],
        "The historian argues that World War I was a total war: governments mobilized their whole societies and empires, controlling industry and food, using propaganda, and drawing on women's labor and colonial soldiers.",
      ),
      frqPart(
        "B",
        "Explain how one piece of historical evidence not mentioned in the passage supports the historian's argument.",
        [
          "Accept: explains how specific additional evidence supports the argument. Examples: conscription laws; war bonds campaigns; Britain's Defence of the Realm Act; Germany's rationing and the \"turnip winter\"; specific propaganda posters; women gaining the vote after the war in Britain (1918) partly because of their war work.",
        ],
        "Governments sold war bonds to ordinary citizens through huge advertising campaigns, which shows that the war effort depended on mobilizing civilians' money, not just soldiers.",
      ),
      frqPart(
        "C",
        "Explain one way the use of colonial soldiers and laborers in World War I affected colonies in the period 1914 to 1939.",
        [
          "Accept: explains an effect. Examples: colonial subjects expected more self-government in return and were disappointed, strengthening nationalist movements such as the Indian National Congress; the Amritsar massacre (1919) and protests; West African veterans' activism; colonies gained no independence under the mandate system, fueling resentment.",
        ],
        "Many Indians expected self-government in return for India's huge contribution to the war. When Britain instead passed repressive laws and troops killed protesters at Amritsar in 1919, support for Gandhi and the Indian National Congress grew.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq1-u9", "SAQ1", ["unit-9"]),
    title: "Globalization and culture",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Passage written for StudyHub practice (historian-style interpretation)",
        "Critics warned that globalization would make the world's cultures alike, a planet of the same fast food, films and brands. The record since 1950 is more mixed. Global brands did spread everywhere, but local cultures adapted them, and new cultural powers rose: Indian films, Japanese animation, Korean music and Nigerian video all found audiences far from home. Meanwhile, some governments and movements pushed back against what they saw as foreign influence.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Describe the historian's argument about cultural globalization after 1950.",
        [
          "Accept: describes the argument that globalization did not simply make cultures the same: global brands spread, but local cultures adapted them, culture spread from many centers, and some groups resisted.",
        ],
        "The historian argues that cultural globalization after 1950 did not simply make every culture the same. Global brands spread, but cultures adapted them, new non-Western cultural powers emerged, and some groups resisted foreign influence.",
      ),
      frqPart(
        "B",
        "Explain how one piece of historical evidence supports the historian's argument.",
        [
          "Accept: explains how evidence supports the argument. Examples: Bollywood's popularity across Asia, Africa and the diaspora; reggae's spread from Jamaica; K-pop; global brands that adapt menus or products to local tastes; China's Weibo as a local alternative; France's radio quotas for French-language music.",
        ],
        "Bollywood films made in Mumbai are watched widely in the Middle East, Africa and among South Asians abroad, showing that global culture comes from many centers, not only the United States.",
      ),
      frqPart(
        "C",
        "Explain one way in which technological developments after 1900 contributed to the patterns described in the passage.",
        [
          "Accept: explains a connection. Examples: television, satellites and the internet spread films and music instantly; social media (Facebook, Twitter) let users share content globally; air travel and container shipping spread consumer goods; online commerce (Alibaba, eBay).",
        ],
        "The internet and social media let music and videos spread around the world within days, so artists from Korea or Nigeria can reach global audiences without going through Hollywood.",
      ),
    ],
  },
];

// =============================================================== SAQ 2
// Primary text source.

const saq2: Frq[] = [
  {
    ...frqBase("whfrq-saq2-u2", "SAQ2", ["unit-2", "unit-1"]),
    title: "Ibn Battuta in Mali",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Ibn Battuta, a Muslim scholar and traveler from Morocco, describing his visit to the Mali Empire in 1352–1353, from his travel account (translated and adapted)",
        "The people of Mali possess some admirable qualities. They are seldom unjust, and have a greater hatred of injustice than any other people. Their sultan shows no mercy to anyone who is guilty of the least act of it. There is complete security in their country. Neither traveler nor inhabitant has anything to fear from robbers. They are careful to observe the hours of prayer, and if anyone is late to the mosque on Friday, he will find no place to pray, so great is the crowd. They place great emphasis on learning the Quran by heart.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Describe one way the source reflects the spread of Islam in the period 1200 to 1450.",
        [
          "Accept: describes how the source shows Islam's spread, such as crowded Friday prayers, memorization of the Quran, or a Muslim ruler (sultan) in West Africa.",
        ],
        "The source describes crowded mosques at Friday prayers and an emphasis on memorizing the Quran, which shows that Islam had become well established in West Africa by the 1350s.",
      ),
      frqPart(
        "B",
        "Explain how trade contributed to the conditions Ibn Battuta describes.",
        [
          "Accept: explains a connection to trade. Examples: Muslim merchants crossing the Sahara by camel caravan brought Islam to West Africa; Mali's rulers grew wealthy by taxing the gold and salt trade; security on the roads protected trade, which benefited the state; Timbuktu became a center of Islamic learning funded by trade.",
        ],
        "Muslim merchants traveling the trans-Saharan trade routes brought Islam to West Africa, and Mali's rulers, who taxed the gold and salt trade, converted partly because Islam connected them to these merchants and to the wider Islamic world.",
      ),
      frqPart(
        "C",
        "Explain how Ibn Battuta's point of view might have affected his description of Mali.",
        [
          "Accept: explains how his perspective shaped the account. Examples: as a devout Muslim scholar, he praised Mali's Islamic practices and was likely to judge society by Islamic standards; elsewhere in his account he criticized customs he saw as un-Islamic; as a traveler dependent on the ruler's hospitality, he valued security on the roads.",
        ],
        "As a Muslim legal scholar, Ibn Battuta judged Mali by how well it followed Islam, so he praised the crowded mosques and Quran study. The same viewpoint led him elsewhere to criticize Malian customs he considered un-Islamic.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq2-u3", "SAQ2", ["unit-3"]),
    title: "Akbar and religious diversity",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Abu'l-Fazl, chief minister and official historian of the Mughal emperor Akbar, the Akbarnama, c. 1590s (translated and adapted)",
        "His Majesty opened the doors of discussion to people of every religion and sect. In the hall of worship at Fatehpur Sikri, learned Muslims, Hindus, Jains, Zoroastrians and Christians from Portugal debated before him every Thursday night. He abolished the tax that had been placed on unbelievers [the jizya], for he desired that all his subjects, whatever their faith, should live in peace under his protection. His policy was universal peace [sulh-i kul].",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Identify one way Akbar legitimized or consolidated his power, as described in the source.",
        [
          "Accept: identifies a method, such as religious tolerance (sulh-i kul), abolishing the jizya to win non-Muslim support, or presenting himself as a ruler above religious divisions.",
        ],
        "Akbar abolished the jizya, the tax on non-Muslims, which helped win the loyalty of his Hindu majority.",
      ),
      frqPart(
        "B",
        "Explain how the historical situation of the Mughal Empire helps explain the policies described in the source.",
        [
          "Accept: explains the context, such as that a Muslim ruling minority governed a large Hindu majority, so tolerance helped maintain stability; Akbar needed Rajput Hindu nobles and officials as allies; the empire contained many religions and ethnic groups.",
        ],
        "The Mughals were a Muslim dynasty ruling over a mostly Hindu population. Akbar needed the cooperation of Hindu nobles such as the Rajputs and Hindu officials to govern, so policies of tolerance helped stabilize his rule.",
      ),
      frqPart(
        "C",
        "Explain one reason a historian might treat this source with caution.",
        [
          "Accept: explains a limitation tied to sourcing. Examples: Abu'l-Fazl was Akbar's close friend, chief minister and official historian, writing to glorify the emperor; it presents the court's ideals, not necessarily how policies worked in practice; it was written for an elite audience.",
        ],
        "Abu'l-Fazl was Akbar's official historian and close adviser, so his purpose was to glorify the emperor. He may have exaggerated Akbar's tolerance and left out conflicts or the opposition of orthodox Muslim scholars.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq2-u6", "SAQ2", ["unit-6"]),
    title: "Yaa Asantewaa's call to resist",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Words attributed to Yaa Asantewaa, Queen Mother of Ejisu in the Asante Empire, at a meeting of Asante chiefs in 1900, as preserved in Asante oral tradition (adapted)",
        "Now I have seen that some of you fear to go forward to fight for our king. If it were in the brave days of old, chiefs would not sit down and see their king taken away without firing a shot. No white man could have dared to speak to the chiefs of Asante in the way the governor spoke to you this morning. Is it true that the bravery of Asante is no more? If you, the men of Asante, will not go forward, then we will. We, the women, will. I shall call upon my fellow women. We will fight the white men.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Describe the historical situation in which Yaa Asantewaa spoke.",
        [
          "Accept: describes the context, such as British expansion in West Africa and the Scramble for Africa; Britain had exiled the Asante king (Prempeh I); the British governor demanded the Golden Stool, the sacred symbol of Asante unity.",
        ],
        "During the Scramble for Africa, Britain had taken control of the Asante kingdom and exiled its king. In 1900 the British governor demanded the Golden Stool, the sacred symbol of Asante, which led Yaa Asantewaa to call for war.",
      ),
      frqPart(
        "B",
        "Explain how the source illustrates a form of resistance to state expansion in the period 1750 to 1900.",
        [
          "Accept: explains how the source shows direct (armed) resistance to imperial expansion, appeals to tradition and national pride, or women's leadership in resistance.",
        ],
        "The source shows direct, armed resistance: Yaa Asantewaa calls on the Asante to fight the British and appeals to their pride and traditions. The War of the Golden Stool that followed was an example of direct resistance to imperial rule.",
      ),
      frqPart(
        "C",
        "Explain one similarity or difference between the resistance in the source and another response to state expansion in the period 1750 to 1900.",
        [
          "Accept: explains a valid comparison. Examples: similar to Samory Touré's armed resistance to the French or the Indian Rebellion of 1857 (direct resistance, ultimately defeated by industrial weapons); different from the religiously inspired Xhosa Cattle-Killing or Ghost Dance; different from the Cherokee strategy of adopting a constitution; similar to the Zulu defeat of the British at Isandlwana.",
        ],
        "Like the Indian Rebellion of 1857, the Asante war was direct armed resistance against British rule, and in both cases Britain's industrial weapons and resources eventually crushed the rising.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq2-u8", "SAQ2", ["unit-8"]),
    title: "Nehru at Indian independence",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Jawaharlal Nehru, first prime minister of India, speech to the Constituent Assembly on the eve of independence, August 14, 1947 (adapted)",
        "Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge. At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom. A moment comes, which comes but rarely in history, when we step out from the old to the new, when an age ends, and when the soul of a nation, long suppressed, finds utterance. The service of India means the service of the millions who suffer. It means the ending of poverty and ignorance and disease and inequality of opportunity.",
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Identify one method that Indian nationalists used to achieve the independence Nehru describes.",
        [
          "Accept: identifies a method, such as nonviolent civil disobedience (the Salt March), boycotts of British goods, mass campaigns such as Quit India, negotiation with Britain, or organizing through the Indian National Congress.",
        ],
        "Indian nationalists used nonviolent civil disobedience, such as Gandhi's Salt March in 1930, to pressure Britain.",
      ),
      frqPart(
        "B",
        "Explain one reason Britain agreed to Indian independence in 1947.",
        [
          "Accept: explains a reason. Examples: World War II left Britain weakened and in debt; mass nationalist campaigns made India hard to govern; Indian soldiers' service raised expectations; the U.S. and the UN supported self-determination; Britain's 1945 Labour government favored independence.",
        ],
        "World War II left Britain deeply in debt and exhausted, while the Congress's mass campaigns made India increasingly difficult and expensive to govern, so Britain decided to withdraw.",
      ),
      frqPart(
        "C",
        "Explain one challenge India faced after independence that complicates the hopeful tone of the source.",
        [
          "Accept: explains a challenge. Examples: Partition into India and Pakistan caused mass migration of about 10 to 15 million people and violence that killed hundreds of thousands or more; conflict over Kashmir; poverty and the need for state-led development; Gandhi's assassination in 1948.",
        ],
        "Independence came with the Partition of India and Pakistan, which forced millions of Hindus, Sikhs and Muslims to flee across new borders and led to communal violence that killed hundreds of thousands, which contrasts sharply with Nehru's hopeful words.",
      ),
    ],
  },
];

// =============================================================== SAQ 3
// Non-text source (here, charts given as tables).

const saq3: Frq[] = [
  {
    ...frqBase("whfrq-saq3-u2", "SAQ3", ["unit-2"]),
    title: "The Black Death and Europe's population",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Estimated population of Europe, rounded, from Colin McEvedy and Richard Jones, Atlas of World Population History (1978); all figures are uncertain estimates",
        undefined,
        {
          headers: ["Year", "Estimated population of Europe"],
          rows: [
            ["1200", "about 60 million"],
            ["1300", "about 80 million"],
            ["1400", "about 60 million"],
            ["1500", "about 80 million"],
          ],
        },
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Identify the most important cause of the change in Europe's population between 1300 and 1400 shown in the table.",
        [
          "Accept: identifies the Black Death (bubonic plague) of 1347–1351, and may mention its recurrences.",
        ],
        "The Black Death, the outbreak of bubonic plague that reached Europe in 1347, caused the drop.",
      ),
      frqPart(
        "B",
        "Explain how networks of exchange contributed to the change shown in the table.",
        [
          "Accept: explains a connection. Examples: the plague spread from Central Asia along Silk Road trade routes under the Mongols; fleas on rats in merchant ships carried it from the Black Sea (Caffa) to Mediterranean ports; trade and travel moved it quickly between cities.",
        ],
        "The Mongol Empire made the Silk Roads busy and safe, so the plague spread with merchants and soldiers from Central Asia to the Black Sea, where Italian ships carried infected rats and fleas to Mediterranean ports.",
      ),
      frqPart(
        "C",
        "Explain one economic or social effect in Europe of the change shown in the table.",
        [
          "Accept: explains an effect. Examples: labor shortages raised wages for surviving peasants and workers; serfdom weakened in Western Europe; peasant revolts (England 1381); attacks on Jewish communities blamed for the plague; doubts about the Church's authority.",
        ],
        "With so many workers dead, survivors could demand higher wages and better terms, which helped weaken serfdom in Western Europe and led to conflicts such as the English Peasants' Revolt of 1381.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq3-u4", "SAQ3", ["unit-4", "unit-5"]),
    title: "Where enslaved Africans were taken",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Estimated number of enslaved Africans who survived the voyage and arrived in each region, 1501–1866, rounded from the Trans-Atlantic Slave Trade Database (slavevoyages.org)",
        undefined,
        {
          headers: ["Region of arrival", "Enslaved Africans arrived (approx.)"],
          rows: [
            ["Brazil", "4.8 million"],
            ["British Caribbean", "2.3 million"],
            ["Spanish Americas", "1.3 million"],
            ["French Caribbean", "1.1 million"],
            ["Mainland North America", "0.4 million"],
          ],
        },
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Identify one pattern shown in the table.",
        [
          "Accept: identifies a pattern, such as that most enslaved Africans were taken to Brazil and the Caribbean, or that far fewer were taken to mainland North America.",
        ],
        "Most enslaved Africans were taken to Brazil and the Caribbean, and comparatively few to mainland North America.",
      ),
      frqPart(
        "B",
        "Explain one economic reason for the pattern shown in the table.",
        [
          "Accept: explains a reason, such as the huge labor demand of sugar plantations in Brazil and the Caribbean; the deadly conditions on sugar plantations, which meant planters kept importing new captives; the collapse of Indigenous populations from disease.",
        ],
        "Sugar plantations in Brazil and the Caribbean needed enormous amounts of labor, and conditions were so deadly that enslaved populations did not grow naturally, so planters kept buying newly enslaved Africans.",
      ),
      frqPart(
        "C",
        "Explain one effect of the developments shown in the table on societies in the Americas in the period 1450 to 1750.",
        [
          "Accept: explains an effect, such as large African diaspora populations; race-based hierarchies (the casta system, chattel slavery); blending of African, European and Indigenous cultures (religion, music, food such as rice and okra); resistance and Maroon communities such as Palmares.",
        ],
        "The slave trade created large African diaspora communities in Brazil and the Caribbean, where African religious and musical traditions blended with European and Indigenous ones, and where enslaved people who escaped formed Maroon communities such as Palmares.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq3-u6", "SAQ3", ["unit-6"]),
    title: "European emigration, 1846–1932",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Main destinations of European emigrants, 1846–1932, rounded from estimates by Imre Ferenczi and Walter Willcox, International Migrations (1929–1931), as commonly cited",
        undefined,
        {
          headers: ["Destination", "European immigrants (approx.)"],
          rows: [
            ["United States", "34 million"],
            ["Argentina", "6.4 million"],
            ["Canada", "5.2 million"],
            ["Brazil", "4.4 million"],
            ["Australia", "2.9 million"],
          ],
        },
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Identify one cause of the migration shown in the table.",
        [
          "Accept: identifies a cause, such as population growth in Europe, famine (the Irish Potato Famine), poverty and lack of land, persecution, or jobs and land available in the Americas and Australia.",
        ],
        "The Irish Potato Famine of the 1840s pushed more than a million Irish people to emigrate, many of them to the United States.",
      ),
      frqPart(
        "B",
        "Explain how technological developments in the period 1750 to 1900 contributed to the migration shown in the table.",
        [
          "Accept: explains a connection, such as steamships making ocean crossings faster, cheaper and safer; railroads carrying migrants to ports and into the interior of new countries; the telegraph and letters spreading news of jobs; the ability to return home (seasonal Italian workers in Argentina).",
        ],
        "Steamships made crossing the Atlantic faster and cheaper than sailing ships, so millions of poor Europeans could afford the trip, and some, like Italian harvest workers in Argentina, could even travel back and forth.",
      ),
      frqPart(
        "C",
        "Explain one way receiving societies responded to migrants in the period 1750 to 1900.",
        [
          "Accept: explains a response, such as migrants forming ethnic enclaves (Little Italy, Irish neighborhoods); prejudice against Irish and Italian Catholics; restrictive laws such as the Chinese Exclusion Act (1882) or the White Australia policy; governments in Argentina and Brazil encouraging European immigration.",
        ],
        "Receiving societies did not always welcome immigrants. In the United States, Irish and Italian Catholics faced discrimination, and Congress passed the Chinese Exclusion Act in 1882 to keep out Chinese laborers.",
      ),
    ],
  },
  {
    ...frqBase("whfrq-saq3-u9", "SAQ3", ["unit-9"]),
    title: "Life expectancy by region",
    setup: [SAQ_SETUP],
    documents: [
      doc(
        "Source",
        "Life expectancy at birth by region, rounded from United Nations World Population Prospects estimates",
        undefined,
        {
          headers: ["Region", "1950", "2020"],
          rows: [
            ["Africa", "about 38 years", "about 62 years"],
            ["Asia", "about 42 years", "about 73 years"],
            ["Latin America", "about 49 years", "about 73 years"],
            ["Europe", "about 62 years", "about 78 years"],
          ],
        },
      ),
    ],
    parts: [
      frqPart(
        "A",
        "Identify one pattern shown in the table.",
        [
          "Accept: identifies a pattern, such as life expectancy rising in every region, the largest gains in Asia, or Africa remaining the lowest in both years.",
        ],
        "Life expectancy rose in every region between 1950 and 2020, but Africa remained the lowest.",
      ),
      frqPart(
        "B",
        "Explain one development after 1900 that contributed to the changes shown in the table.",
        [
          "Accept: explains a cause, such as vaccines (smallpox eradication, polio), antibiotics, the Green Revolution's increase in food supply, clean water and sanitation, or international health organizations such as the WHO.",
        ],
        "Vaccines and antibiotics greatly reduced deaths from infectious diseases, especially among children, and the eradication of smallpox in 1980 removed one of history's deadliest diseases.",
      ),
      frqPart(
        "C",
        "Explain one reason the differences between regions shown in the table continued.",
        [
          "Accept: explains a reason, such as diseases associated with poverty (malaria, tuberculosis, cholera) persisting; the HIV/AIDS epidemic in sub-Saharan Africa; unequal access to health care, medicines and clean water; conflict and weak health systems.",
        ],
        "Diseases associated with poverty, such as malaria, and the HIV/AIDS epidemic hit sub-Saharan Africa hardest, and expensive medicines and weaker health systems slowed improvements there.",
      ),
    ],
  },
];

// =============================================================== DBQ

const DBQ_DIRECTIONS =
  "Directions: Suggested reading and writing time is 60 minutes, including a 15-minute reading period. In your response you should do the following: respond to the prompt with a historically defensible thesis that establishes a line of reasoning; describe a broader historical context; support an argument using at least four documents; use at least one additional piece of specific evidence beyond the documents; for at least two documents, explain how or why the document's point of view, purpose, historical situation and/or audience is relevant to the argument; and use evidence to corroborate, qualify or modify an argument that addresses the question.";

const dbqs: Frq[] = [
  {
    ...frqBase("whfrq-dbq-silver", "DBQ", ["unit-4", "unit-3"]),
    title: "DBQ: The global silver trade, 1500–1750",
    setup: [
      "Evaluate the extent to which the global flow of silver changed economies and societies in the period 1500 to 1750.",
      DBQ_DIRECTIONS,
    ],
    documents: [
      doc(
        "Document 1",
        "Antonio Vázquez de Espinosa, Spanish friar who traveled in the Americas, description of the silver mines of Potosí, c. 1620 (translated and adapted)",
        "According to His Majesty's warrant, the mine owners of Potosí have a right to the mita labor of thousands of Indians drawn each year from the surrounding provinces. The Indians work in the mines from Monday to Saturday, staying underground through the week. They carry the ore up on their backs by ladders in the dark, and many fall and are killed. Those who return home are often worn out, and many die from the work.",
      ),
      doc(
        "Document 2",
        "Martín de Azpilcueta, Spanish theologian and economist of the University of Salamanca, Commentary on Exchange, 1556 (translated and adapted)",
        "In Spain, in times when money was scarcer, goods and labor were given for very much less than after the discovery of the Indies, which flooded the country with gold and silver. The reason for this is that money is worth more where and when it is scarce than where and when it is abundant.",
      ),
      doc(
        "Document 3",
        "Estimated silver imported into Seville from the Americas, by decade, rounded from Earl J. Hamilton, American Treasure and the Price Revolution in Spain, 1501–1650 (1934)",
        undefined,
        {
          headers: ["Decade", "Silver received (metric tons, approx.)"],
          rows: [
            ["1531–1540", "86"],
            ["1551–1560", "303"],
            ["1571–1580", "1,119"],
            ["1591–1600", "2,708"],
            ["1631–1640", "1,397"],
          ],
        },
      ),
      doc(
        "Document 4",
        "Antonio de Morga, senior Spanish judge in Manila, Events in the Philippine Islands, 1609 (translated and adapted)",
        "Each year thirty or forty Chinese ships come to Manila loaded with merchandise. They bring raw silk and woven silks of every kind, porcelain, cotton cloth, musk, iron and copper, and many other goods. They sell all of it for silver, and in return they take back nothing but silver coins, for the Chinese will accept nothing else.",
      ),
      doc(
        "Document 5",
        "Royal decree of King Philip II of Spain, 1593 (adapted)",
        "Because the trade between the Philippines and New Spain carries great sums of silver to China, to the harm of the commerce of these kingdoms, we order that no more than two ships a year, each of no more than three hundred tons, may sail between Manila and Acapulco, and that the silver carried on them be limited.",
      ),
      doc(
        "Document 6",
        "Gu Yanwu, Chinese scholar, essay on taxation written after the fall of the Ming Dynasty, c. 1660s (translated and adapted)",
        "Now the government demands that the land tax be paid in silver. But in the villages of the northwest, there is little silver. In a year of good harvest, the farmers have grain but no silver, and they must sell their grain cheaply to merchants to pay the tax. When the harvest is good the farmers suffer, and when the harvest is bad they suffer even more. Some sell their children to pay what they owe.",
      ),
      doc(
        "Document 7",
        "François Bernier, French physician who lived in the Mughal Empire, Travels in the Mogul Empire, 1670 (adapted)",
        "It should not escape notice that gold and silver, after circulating in every other quarter of the globe, come at length to be swallowed up, lost in some measure, in Hindustan. Much of the silver of America is carried to Turkey and Persia, and from there finds its way to India, to pay for the cotton cloth, silks and spices that every nation desires.",
      ),
    ],
    parts: dbqRubric({
      thesis:
        "\"From 1500 to 1750, the global flow of silver greatly changed economies by linking the Americas, Europe and Asia into the first global trade network and causing inflation in Spain and China, and it changed societies by expanding coerced labor in the Americas, though in Asia it reinforced existing manufacturing economies rather than transforming them.\"",
      context:
        "Before 1500, Afro-Eurasian trade ran through the Silk Roads and Indian Ocean, where Asian goods such as Chinese silk and porcelain and Indian textiles were in high demand and Europeans had little to offer in exchange. Spain's conquest of the Aztec and Inca empires gave it access to huge silver deposits, and the Ming Dynasty's shift to collecting taxes in silver created enormous demand for the metal.",
      outside:
        "the Ming Single Whip tax reform of the 1570s–1580s, which required taxes to be paid in silver; the founding of Manila (1571) and the Manila galleons; Japanese silver exports to China; the Dutch East India Company using silver to buy Asian goods; the encomienda system; Mexican silver mines such as Zacatecas.",
      complexity:
        "Explain both change and continuity: silver created a global economy and new labor systems (Docs 1, 3, 4), yet Asian economies remained the world's main manufacturers, so silver flowed toward older centers of production (Docs 4, 7). Or show that silver brought wealth and inflation at once: Spain received huge amounts (Doc 3) but saw prices rise (Doc 2) and tried to limit the outflow (Doc 5), while Chinese farmers suffered from silver taxes (Doc 6). Sourcing ideas: Doc 2 is a Salamanca scholar explaining the price rise he saw in Spain; Doc 5 reflects the crown's purpose of keeping silver in the empire; Doc 6 was written after the Ming fall by a scholar critical of Ming policy.",
    }),
  },
  {
    ...frqBase("whfrq-dbq-workers", "DBQ", ["unit-5", "unit-6"]),
    title: "DBQ: Industrialization and workers, 1750–1900",
    setup: [
      "Evaluate the extent to which industrialization changed the lives of workers in the period 1750 to 1900.",
      DBQ_DIRECTIONS,
    ],
    documents: [
      doc(
        "Document 1",
        "Factory Act, passed by the British Parliament, 1833 (summarized and adapted)",
        "No child under nine years of age shall be employed in any cotton, woolen or linen mill. Children between nine and thirteen shall not work more than nine hours in one day or forty-eight hours in a week. No person under eighteen shall work at night. Children under thirteen shall receive two hours of schooling each day. Inspectors shall be appointed to enforce this Act.",
      ),
      doc(
        "Document 2",
        "Andrew Ure, Scottish chemist and writer, The Philosophy of Manufactures, 1835 (adapted)",
        "I have visited many factories, both in Manchester and in the surrounding districts, during a period of several months, and I never saw a single instance of corporal punishment inflicted on a child, nor indeed did I ever see children in ill humor. They seemed to be always cheerful and alert, taking pleasure in the light play of their muscles.",
      ),
      doc(
        "Document 3",
        "Friedrich Engels, German businessman who managed his family's cotton mill in Manchester, The Condition of the Working Class in England, 1845 (translated and adapted)",
        "The worker is helpless; left to himself, he cannot survive a single day. The middle class has gained a monopoly of all the means of life. What the worker needs he can obtain only from this middle class. He must sell his labor to them and accept whatever wage they offer, and if he loses his job, he and his family may starve.",
      ),
      doc(
        "Document 4",
        "Karl Marx and Friedrich Engels, The Communist Manifesto, 1848 (translated and adapted)",
        "Owing to the extensive use of machinery and to the division of labor, the work of the workers has lost all individual character, and consequently all charm for the worker. He becomes an appendage of the machine, and it is only the most simple, most monotonous and most easily acquired skill that is required of him.",
      ),
      doc(
        "Document 5",
        "Samuel Smiles, Scottish writer and reformer, Self-Help, 1859 (adapted)",
        "The spirit of self-help is the root of all genuine growth in the individual. Help from without is often weakening in its effects, but help from within invariably strengthens. The great men of industry, such as the inventors of the steam engine and the spinning machine, rose from humble beginnings by hard work, perseverance and self-improvement.",
      ),
      doc(
        "Document 6",
        "Harriet Hanson Robinson, former worker in the textile mills of Lowell, Massachusetts, describing a strike of 1836 in which she took part as an eleven-year-old, Loom and Spindle, 1898 (adapted)",
        "When the day came on which the girls were to turn out, those in the upper rooms started first. As I worked on the lower floor, I began to think I ought to do something. So I said, \"I don't care what you do, I am going to turn out, whether anyone else does or not,\" and I marched out, and was followed by the others. As I looked back at the long line that followed me, I was more proud than I have ever been since.",
      ),
      doc(
        "Document 7",
        "Song of women workers in the silk and cotton mills of Meiji Japan, c. 1900, as recorded by historians of Japanese labor (translated and adapted)",
        "Factory work is prison work,\nAll it lacks is iron chains.\nMore than a caged bird, more than a prison,\nThe dormitory is the worst of all.",
      ),
    ],
    parts: dbqRubric({
      thesis:
        "\"From 1750 to 1900, industrialization greatly changed workers' lives by moving them into factories where machines set the pace of long, dangerous and monotonous work, but workers were not simply victims: they organized strikes and unions and won reforms, and older patterns of family labor and low wages continued in new settings.\"",
      context:
        "Before industrialization, most people worked on farms or in cottage industry, where families spun and wove at home and set their own pace. Starting in Britain around 1750, coal, steam power and new textile machines brought workers into factories, and industrialization spread to Western Europe, the United States and later Japan, causing rapid urbanization.",
      outside:
        "the growth of labor unions and labor parties (the British Labour Party, Germany's Social Democrats); Bismarck's pensions and health insurance in the 1880s; the Sadler Committee's testimony; the cult of domesticity for middle-class women; urban problems such as cholera in London; Meiji state-sponsored industrialization; the Tanzimat or Self-Strengthening reforms.",
      complexity:
        "Use documents that disagree: Ure (Doc 2) describes happy children, while Marx and Engels (Docs 3, 4) and the Japanese song (Doc 7) describe exploitation. Explain why: Ure was a defender of factory owners writing to answer critics, Engels managed a mill but wrote to expose capitalism, and Smiles (Doc 5) spoke for a middle class that believed in individual effort. Or argue change and continuity: work was transformed, but workers' own actions (Doc 6) and laws (Doc 1) show they gained some power over conditions. Comparing Britain, the U.S. and Japan shows similar patterns across societies.",
    }),
  },
  {
    ...frqBase("whfrq-dbq-decolonization", "DBQ", ["unit-8", "unit-7"]),
    title: "DBQ: Methods of decolonization, 1900–1975",
    setup: [
      "Evaluate the extent to which nationalist movements in Africa and Asia relied on nonviolent methods to achieve independence in the period 1900 to 1975.",
      DBQ_DIRECTIONS,
    ],
    documents: [
      doc(
        "Document 1",
        "Mohandas Gandhi, letter to Lord Irwin, British viceroy of India, before beginning the Salt March, March 2, 1930 (adapted)",
        "I hold British rule to be a curse. It has impoverished the millions by a system of progressive exploitation. My ambition is no less than to convert the British people through nonviolence, and thus make them see the wrong they have done to India. I do not seek to harm your people. If you cannot see your way to deal with these evils, I shall proceed with such co-workers as I can take to disregard the provisions of the salt laws.",
      ),
      doc(
        "Document 2",
        "Muhammad Ali Jinnah, president of the All-India Muslim League, speech at Lahore, 1940 (adapted)",
        "The Hindus and Muslims belong to two different religious philosophies, social customs and literatures. They neither intermarry nor dine together, and indeed they belong to two different civilizations. To yoke together two such nations under a single state, one as a numerical minority and the other as a majority, must lead to growing discontent and the final destruction of any government that may be so built up.",
      ),
      doc(
        "Document 3",
        "Ho Chi Minh, leader of the Viet Minh, appeal to the Vietnamese people at the start of war with France, December 1946 (translated and adapted)",
        "We want peace, and we have made concessions. But the more we make concessions, the more the French colonialists press on, because they are determined to reconquer our country. No! We would rather sacrifice everything than lose our country and be enslaved again. Let all who have rifles use their rifles, and those who have none use swords, spades, hoes or sticks.",
      ),
      doc(
        "Document 4",
        "Kwame Nkrumah, leader of the Convention People's Party in the British Gold Coast (later Ghana), explaining the party's program of \"Positive Action,\" 1949–1950 (adapted)",
        "By Positive Action we mean the adoption of all legitimate and constitutional means by which we can attack the forces of imperialism in this country: political agitation, newspaper and educational campaigns, and as a last resort, the constitutional application of strikes, boycotts and non-cooperation based on the principle of absolute nonviolence.",
      ),
      doc(
        "Document 5",
        "Proclamation of the National Liberation Front (FLN) announcing the start of the armed struggle in Algeria, November 1, 1954 (translated and adapted)",
        "Our goal is national independence through the restoration of a sovereign Algerian state. The struggle will be long, but the result is certain. To limit bloodshed, we propose an honorable negotiation with the French authorities if they recognize our right to independence. Until then, we shall continue the struggle by every means until our goal is achieved.",
      ),
      doc(
        "Document 6",
        "Declaration on the Granting of Independence to Colonial Countries and Peoples, adopted by the United Nations General Assembly, December 1960 (adapted)",
        "The subjection of peoples to alien subjugation, domination and exploitation constitutes a denial of fundamental human rights and is contrary to the Charter of the United Nations. All peoples have the right to self-determination. All armed action or repressive measures of all kinds directed against dependent peoples shall cease, to enable them to exercise peacefully and freely their right to complete independence.",
      ),
      doc(
        "Document 7",
        "Frantz Fanon, psychiatrist from Martinique who joined the Algerian independence movement, The Wretched of the Earth, 1961 (translated and adapted)",
        "National liberation, national renaissance, the restoration of nationhood to the people: whatever the name used, decolonization is always a violent phenomenon. The colonial world was created and maintained by violence, and the colonized person finds freedom in and through violence.",
      ),
    ],
    parts: dbqRubric({
      thesis:
        "\"From 1900 to 1975, nationalist movements relied on nonviolent methods to a significant extent where colonial powers were willing to negotiate, as in India and the Gold Coast, but where colonizers had many settlers or refused to leave, as in Algeria and Vietnam, movements turned to armed struggle.\"",
      context:
        "European empires reached their greatest extent after World War I, when the mandate system expanded British and French rule and the promise of self-determination was not applied to colonies. World War II then weakened Britain and France, colonial soldiers expected freedom in return for their service, and both the United States and the Soviet Union opposed old-style empires.",
      outside:
        "the Salt March (1930) and Quit India movement; the Partition of India (1947); Dien Bien Phu (1954); Kenya's Mau Mau uprising; Angola's war against Portugal (1961–1974); the Bandung Conference (1955); Nasser and the Suez Crisis (1956); Mandela and the ANC's turn to sabotage.",
      complexity:
        "Show that the methods depended on circumstances: Britain negotiated in India (Doc 1) and the Gold Coast (Doc 4), while France fought in Vietnam (Doc 3) and Algeria (Doc 5), where about a million settlers lived. Qualify the idea of peaceful independence: even nonviolent India ended in the violence of Partition (Doc 2). Sourcing ideas: Gandhi (Doc 1) wrote to the viceroy and to world opinion to put moral pressure on Britain; Ho Chi Minh (Doc 3) wrote to rally the population at the start of a war; Fanon (Doc 7) wrote as a participant in the Algerian war to justify armed struggle; the UN (Doc 6) reflects the growing number of newly independent member states by 1960.",
    }),
  },
];

// =============================================================== LEQ

const LEQ_DIRECTIONS =
  "Directions: Suggested writing time is 40 minutes. In your response you should do the following: respond to the prompt with a historically defensible thesis that establishes a line of reasoning; describe a broader historical context relevant to the prompt; support an argument using specific and relevant examples of evidence; use historical reasoning (comparison, causation, or continuity and change) to frame or structure an argument; and use evidence to corroborate, qualify or modify an argument that addresses the question.";

const leqs: Frq[] = [
  {
    ...frqBase("whfrq-leq-trade", "LEQ", ["unit-2", "unit-1"]),
    title: "LEQ: Trade networks and cultural change, 1200–1450",
    setup: [
      "In the period 1200 to 1450, long-distance trade networks expanded across Afro-Eurasia.",
      "Develop an argument that evaluates the extent to which the expansion of trade networks led to cultural changes in this period.",
      LEQ_DIRECTIONS,
    ],
    parts: leqRubric({
      thesis:
        "\"From 1200 to 1450, trade networks led to significant cultural change by spreading Islam to West Africa and Southeast Asia and creating new syncretic cultures such as the Swahili, but in many regions trade only added new elements to existing cultures rather than replacing them.\"",
      context:
        "Before 1200, the Silk Roads, Indian Ocean and trans-Saharan routes already connected Afro-Eurasia. In this period, Mongol unification protected the Silk Roads, new technologies such as the compass and larger ships expanded Indian Ocean trade, and states such as Mali grew rich from commerce.",
      evidence:
        "Islam spread to West Africa with trans-Saharan merchants (Mansa Musa, Timbuktu's scholars); Muslim merchants spread Islam to Malacca and Southeast Asia; Swahili culture blended Bantu and Arabic; diasporic merchant communities such as Chinese merchants in Southeast Asia; Ibn Battuta's and Marco Polo's travels; the spread of Buddhism and of technologies such as gunpowder and paper.",
      reasoning:
        "Causation: explain how trade caused cultural change (merchants carried religion, language and ideas; rulers converted to join trade networks). Or continuity and change: show what changed and what stayed the same.",
      complexity:
        "Qualify the argument: in West Africa, rulers converted to Islam but many common people kept traditional beliefs, and Islam blended with local practice. Or note that the Mongols, not only trade, shaped cultural exchange.",
    }),
  },
  {
    ...frqBase("whfrq-leq-empires", "LEQ", ["unit-3"]),
    title: "LEQ: Legitimizing land-based empires, 1450–1750",
    setup: [
      "In the period 1450 to 1750, rulers of land-based empires used a variety of methods to legitimize and consolidate their power.",
      "Develop an argument that evaluates the extent to which religion was the most important method rulers used to legitimize their power in this period.",
      LEQ_DIRECTIONS,
    ],
    parts: leqRubric({
      thesis:
        "\"From 1450 to 1750, religion was an important method of legitimizing power in empires such as the Safavid and Spanish, but rulers relied just as much on monumental architecture, military force and bureaucracies, as the Ottomans and Qing show.\"",
      context:
        "After the decline of the Mongol khanates, new gunpowder empires (Ottoman, Safavid, Mughal) and other land-based states (Qing China, Russia, Spain under the Habsburgs, France) expanded rapidly using cannons and firearms, and their rulers needed ways to justify authority over large and diverse populations.",
      evidence:
        "Religion: the Safavids made Shi'a Islam the state religion; the Ottoman sultan as caliph; divine right in France (Louis XIV, Bossuet); the Inca and Aztec ruler cults continued in the Americas; Spain's Catholic monarchy. Other methods: Versailles, the Taj Mahal and the Süleymaniye Mosque as monumental architecture; Qing rulers using the Confucian examination system; the devshirme and Janissaries; tax farming and zamindars; Peter the Great's reforms.",
      reasoning:
        "Comparison: compare how two or more empires legitimized power, explaining similarities and differences. Or causation: explain why rulers chose particular methods.",
      complexity:
        "Explain that religion and other methods worked together (for example, Süleyman's mosques were both religious and monumental), or that religious policy could undermine power: Aurangzeb's reinstatement of the jizya provoked resistance from Hindus and the Marathas.",
    }),
  },
  {
    ...frqBase("whfrq-leq-imperialism", "LEQ", ["unit-6", "unit-5"]),
    title: "LEQ: Industrialization and imperialism, 1750–1900",
    setup: [
      "In the period 1750 to 1900, industrialized states expanded their control over other parts of the world.",
      "Develop an argument that evaluates the extent to which industrialization caused imperial expansion in this period.",
      LEQ_DIRECTIONS,
    ],
    parts: leqRubric({
      thesis:
        "\"Industrialization was the main cause of imperial expansion from 1750 to 1900, because factories created demand for raw materials and markets and gave states new technologies such as steamships and machine guns, although nationalism and ideologies such as Social Darwinism also drove and justified expansion.\"",
      context:
        "The Industrial Revolution began in Britain around 1750 and spread to Western Europe, the United States and Japan. Earlier maritime empires (Spanish, Portuguese) declined, and older Asian empires such as the Qing and Mughals were weakening.",
      evidence:
        "Demand for raw materials: cotton from Egypt and India, rubber from the Congo, palm oil from West Africa. Markets: British textiles in India, opium in China and the Opium Wars. Technology: steamships, the Maxim gun, quinine, railroads and the telegraph. Ideologies: Social Darwinism, the civilizing mission, Kipling's \"White Man's Burden.\" Nationalism: the Berlin Conference and the Scramble for Africa; Japan's expansion into Taiwan and Korea after the Meiji industrialization.",
      reasoning:
        "Causation: explain how industrialization led to imperialism, and weigh it against other causes such as nationalism and ideology.",
      complexity:
        "Qualify the argument: some imperial expansion came from non-economic motives (national prestige, missionaries) or predated industrialization (the British East India Company in India before 1800). Or show that industrialization caused both imperialism and economic imperialism without formal colonies (Latin America, China).",
    }),
  },
  {
    ...frqBase("whfrq-leq-conflict", "LEQ", ["unit-7", "unit-8"]),
    title: "LEQ: Global conflict and the end of empires, 1900–1975",
    setup: [
      "In the 20th century, the world wars and their aftermath reshaped the global political order.",
      "Develop an argument that evaluates the extent to which the world wars caused the collapse of empires in the period 1900 to 1975.",
      LEQ_DIRECTIONS,
    ],
    parts: leqRubric({
      thesis:
        "\"The two world wars were the most important cause of the collapse of empires from 1900 to 1975: World War I destroyed the Ottoman, Russian, German and Austro-Hungarian empires, and World War II exhausted Britain and France, but the collapse of European colonial empires also depended on nationalist movements that had been growing since before 1914.\"",
      context:
        "In 1900, Western empires and older land-based empires (Ottoman, Russian, Qing) ruled most of the world. Nationalism, industrial weapons and imperial rivalries contributed to World War I, and economic crisis and fascism led to World War II.",
      evidence:
        "World War I: the fall of the Ottoman Empire and the mandate system; the Russian Revolution; colonial soldiers' expectations. Between the wars: the Indian National Congress and Gandhi; West African congresses and strikes. World War II: British debt and weakness; Indian independence in 1947; Japan's defeat ending its empire; Dien Bien Phu; Ghana in 1957; the Algerian War; the UN's support for self-determination.",
      reasoning:
        "Causation: explain how the wars weakened empires and strengthened independence movements, and weigh the wars against other causes.",
      complexity:
        "Qualify the argument: the Qing collapsed in 1911, before either world war, from internal rebellion; the Cold War superpowers also pressured empires; and some empires (Portugal) held on until 1975 because of their own politics rather than the wars.",
    }),
  },
];

export const worldHistoryFrqs: Frq[] = [...saq1, ...saq2, ...saq3, ...dbqs, ...leqs];
