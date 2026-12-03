import type { Lesson } from "@/lib/types";
import {
  analogy,
  collegeBoard,
  h,
  list,
  mistake,
  p,
  topicResources,
  topicVids,
  unitPractice,
} from "./helpers";
import { unitReviewVideos } from "./videos";

// AP World History: Modern, Unit 2 — Networks of Exchange, c. 1200 to c. 1450
// (8–10% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit2Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 2.1
  {
    id: "2-1",
    code: "2.1",
    title: "The Silk Roads",
    summary:
      "Overland routes across Central Asia carried mostly luxury goods. New ways of doing business, like caravanserais, bills of exchange, banking houses and paper money, let trade grow and made cities like Kashgar and Samarkand rich.",
    notes: [
      h("What the Silk Roads were"),
      p(
        "The Silk Roads were a web of overland routes linking China, Central Asia, Persia, India and the Mediterranean. Few merchants traveled the whole way. Goods passed hand to hand from one trading city to the next.",
      ),
      list(
        "Goods were mostly luxury items: silk, porcelain, spices, jewels and horses. Carrying goods by camel over thousands of miles was expensive, so only valuable, lightweight goods were worth it.",
        "Demand for luxury goods grew across Afro-Eurasia. Chinese, Persian and Indian artisans expanded their production of textiles and porcelain for export, and Chinese iron and steel production grew.",
      ),
      h("Why trade grew after 1200: new commercial practices"),
      list(
        "Caravanserais: roadside inns about a day's travel apart where merchants and their camels could rest safely. They also became places where ideas were exchanged.",
        "Bills of exchange: paper that let a merchant deposit money in one city and withdraw it in another, so he didn't have to carry gold on dangerous roads.",
        "Banking houses lent money and changed currency.",
        "Paper money, first used widely in Song China and later by the Mongols, made buying and selling easier (a money economy).",
        "Flying cash: a Chinese credit system that worked like a bill of exchange.",
      ),
      h("Effects"),
      list(
        "Trading cities grew rich: Kashgar (western China), Samarkand and Bukhara (Central Asia).",
        "Ideas and religions also traveled. Buddhism had spread to China this way long before, and Islam spread across Central Asia.",
        "Disease traveled too: the Black Death spread along these routes in the 1300s.",
      ),
      analogy(
        "A bill of exchange worked like a modern debit card. Instead of carrying a bag of gold across the desert, where bandits could steal it, you carried a piece of paper that was only worth something to you.",
      ),
      mistake(
        "Don't say \"Silk Road\" (one road). It was a network of routes, and the AP exam calls them the Silk Roads.",
      ),
    ],
    definitions: [
      {
        term: "Silk Roads",
        meaning: "Network of overland trade routes linking East Asia, Central Asia, South Asia and the Mediterranean.",
      },
      {
        term: "Caravanserai",
        meaning: "Roadside inn for merchants and their animals along trade routes; also a place to swap goods and ideas.",
      },
      {
        term: "Bill of exchange",
        meaning: "Paper allowing a merchant to deposit money in one place and collect it in another; an early form of credit.",
      },
      {
        term: "Money economy",
        meaning: "An economy where goods are bought and sold with money (coins or paper) instead of bartered.",
      },
      {
        term: "Kashgar and Samarkand",
        meaning: "Wealthy trading cities on the Silk Roads, in western China and Central Asia.",
      },
      {
        term: "Luxury goods",
        meaning: "Expensive, high-value goods (silk, porcelain, spices) worth the cost of long-distance overland transport.",
      },
    ],
    videos: topicVids("2-1"),
    resources: topicResources("2-1"),
  },

  // ------------------------------------------------------------------ 2.2
  {
    id: "2-2",
    code: "2.2",
    title: "The Mongol Empire and the Making of the Modern World",
    summary:
      "The Mongols built the largest land empire in history, then split into four khanates. The Pax Mongolica made the Silk Roads safer than ever, so trade, technology, ideas and diseases moved across Eurasia.",
    notes: [
      h("Building the empire"),
      list(
        "Chinggis (Genghis) Khan united the Mongol tribes in 1206. His heirs conquered China, Central Asia, Persia, Russia and part of Eastern Europe.",
        "Why they won: superb horse archers, strict discipline, promotion by merit, and fear. Cities that surrendered were spared, while cities that resisted were often destroyed. They also adopted Chinese and Persian siege weapons.",
        "1258: the Mongols sacked Baghdad and ended the Abbasid Caliphate. 1279: Kublai Khan finished conquering the Song and founded the Yuan Dynasty in China.",
      ),
      h("Four khanates"),
      list(
        "The empire split into four khanates: the Yuan Dynasty (China), the Ilkhanate (Persia), the Chagatai Khanate (Central Asia) and the Golden Horde (Russia).",
        "Rulers often adapted to local cultures. The Ilkhans converted to Islam. In China the Yuan kept Chinese officials in lower posts but put Mongols and foreigners (like Muslims from Central Asia) in charge, and stopped the civil service exams for decades.",
        "The Golden Horde collected tribute from Russian princes, which helped Moscow rise as the tax collector for the Mongols.",
        "Decline: the khanates fought each other, and the Black Death and revolts weakened them. The Yuan fell to the Ming in 1368.",
      ),
      h("Effects: the Pax Mongolica"),
      list(
        "Pax Mongolica (Mongol peace): one power controlled the Silk Roads, so trade became safer and grew.",
        "Paiza: a passport tablet that guaranteed safe travel and supplies for official travelers.",
        "Transfers of technology and knowledge: Greco-Islamic medical knowledge reached Western Europe, Arabic numerals and Chinese gunpowder and printing spread west, and the Mongols adopted the Uyghur script for their own language.",
        "The Mongols were religiously tolerant and protected merchants and missionaries.",
        "The Black Death spread along Mongol trade routes in the 1340s.",
      ),
      analogy(
        "The Pax Mongolica was like one company buying every toll road between New York and Los Angeles and removing the toll booths. Travel got faster and safer, so far more goods (and germs) made the trip.",
      ),
      mistake(
        "The Mongols weren't only destroyers. AP questions focus on what their empire made possible: trade, communication and cultural transfer across Eurasia.",
      ),
    ],
    definitions: [
      {
        term: "Chinggis (Genghis) Khan",
        meaning: "United the Mongols in 1206 and began conquests that created the largest land empire in history.",
      },
      {
        term: "Khanate",
        meaning: "One of the four regional states the Mongol Empire split into (Yuan, Ilkhanate, Chagatai, Golden Horde).",
      },
      {
        term: "Yuan Dynasty",
        meaning: "Mongol dynasty that ruled China (1271–1368), founded by Kublai Khan.",
      },
      {
        term: "Golden Horde",
        meaning: "Mongol khanate in Russia that collected tribute from Russian princes.",
      },
      {
        term: "Pax Mongolica",
        meaning: "The \"Mongol peace\": a period of safe, expanded trade and communication across Eurasia under Mongol rule.",
      },
      {
        term: "Paiza",
        meaning: "Mongol passport tablet that guaranteed safe passage and supplies to official travelers.",
      },
    ],
    videos: topicVids("2-2"),
    resources: topicResources("2-2"),
  },

  // ------------------------------------------------------------------ 2.3
  {
    id: "2-3",
    code: "2.3",
    title: "Exchange in the Indian Ocean",
    summary:
      "The Indian Ocean was the busiest trade network of the era. Monsoon winds, the compass, the astrolabe and bigger ships (junks and dhows) moved bulk goods, and the trade built Swahili city-states, Gujarat, Malacca and merchant diasporas.",
    notes: [
      h("Why the Indian Ocean network grew"),
      list(
        "Monsoon winds: they blow from the southwest in summer and from the northeast in winter. Sailors who knew this pattern could plan round trips, but they had to wait months for the winds to change.",
        "Technology: the magnetic compass (from China), the astrolabe (refined in the Islamic world) and larger ships like the Chinese junk and the Arab dhow.",
        "Sea transport was cheaper than overland, so the Indian Ocean carried bulk goods (cotton cloth, rice, timber, pepper) as well as luxuries.",
      ),
      h("States that grew from trade"),
      list(
        "Swahili city-states (Kilwa, Mombasa, Mogadishu) on the East African coast exported gold, ivory and enslaved people. Their Swahili language and culture mixed Bantu African and Arabic influences.",
        "Gujarat (western India) was a major center for cotton textiles and a hub of trade.",
        "The Sultanate of Malacca (c. 1400) controlled the Strait of Malacca, like Srivijaya before it, and its ruler converted to Islam.",
      ),
      h("Diasporic communities"),
      p(
        "Merchants settled in foreign ports and formed diasporic communities. They introduced their culture, and local culture changed them in turn.",
      ),
      list(
        "Arab and Persian communities on the Swahili coast (helped spread Islam in East Africa).",
        "Chinese merchant communities in Southeast Asia.",
        "Malay communities across the Indian Ocean basin.",
      ),
      h("Zheng He's voyages (1405–1433)"),
      list(
        "The Ming emperor Yongle sent Admiral Zheng He on seven huge voyages, as far as the Swahili coast. His treasure ships were far larger than any European ship of the time.",
        "Purpose: show off Ming power, bring states into China's tributary system and encourage trade. They were not trying to conquer.",
        "The voyages stopped after 1433 because they were expensive, Confucian officials saw them as wasteful, and the Ming needed money to defend the northern frontier against the Mongols.",
      ),
      mistake(
        "Zheng He did not \"discover\" new lands or set up colonies. The voyages strengthened tributary relations and trade, then China stopped them for internal reasons.",
      ),
    ],
    definitions: [
      {
        term: "Monsoon winds",
        meaning: "Seasonal winds that change direction twice a year; they made planned round-trip sailing possible in the Indian Ocean.",
      },
      {
        term: "Swahili city-states",
        meaning: "East African trading cities (Kilwa, Mombasa) whose language and culture blended Bantu and Arabic influences.",
      },
      {
        term: "Diasporic community",
        meaning: "A group of merchants or migrants living away from their homeland who keep their culture while mixing with the local one.",
      },
      {
        term: "Sultanate of Malacca",
        meaning: "Muslim trading state that controlled the Strait of Malacca from about 1400.",
      },
      {
        term: "Zheng He",
        meaning: "Ming admiral who led seven huge voyages (1405–1433) across the Indian Ocean to show Chinese power.",
      },
      {
        term: "Junk and dhow",
        meaning: "Large Chinese ship (junk) and Arab sailing ship with triangular sails (dhow), both used in Indian Ocean trade.",
      },
      {
        term: "Astrolabe",
        meaning: "Instrument for finding latitude from the position of the sun or stars; refined by Muslim scholars.",
      },
    ],
    videos: topicVids("2-3"),
    resources: topicResources("2-3"),
  },

  // ------------------------------------------------------------------ 2.4
  {
    id: "2-4",
    code: "2.4",
    title: "Trans-Saharan Trade Routes",
    summary:
      "Camels, camel saddles and caravans made crossing the Sahara practical. Gold from West Africa was traded for North African salt, and controlling that trade made the Mali Empire rich and spread Islam into West Africa.",
    notes: [
      h("Technology made the trade possible"),
      list(
        "Camels can travel for days without water and carry heavy loads across sand.",
        "The camel saddle let camels carry more goods, and riders could fight from them.",
        "Caravans (merchants traveling together, sometimes with thousands of camels) were safer from raiders.",
      ),
      h("What was traded"),
      list(
        "From West Africa: gold, ivory and enslaved people.",
        "From North Africa and the Mediterranean: salt (needed to preserve food and replace what people lost by sweating in the heat), cloth, horses and manufactured goods.",
      ),
      h("Mali grows rich (c. 1235–1600)"),
      list(
        "Mali (founded by Sundiata) took over from the older kingdom of Ghana. It grew rich by controlling and taxing the gold-salt trade.",
        "Mansa Musa (ruled c. 1312–1337) made a pilgrimage (hajj) to Mecca in 1324. He handed out so much gold in Cairo that its value there dropped for years.",
        "As Mali expanded, it drew new peoples into its economy and trade network.",
        "Timbuktu became a center of Islamic learning, with mosques like Sankore and many books and scholars.",
        "Islam spread mainly among rulers and merchants in towns, and it helped them deal with Muslim trade partners. Many rural people kept traditional beliefs.",
      ),
      analogy(
        "The gold-salt trade was a perfect swap. West Africa had gold but needed salt. North Africa had salt but wanted gold. Mali sat in the middle and took a cut of every deal, like a store that charges a fee on both sides of a sale.",
      ),
      mistake(
        "Don't confuse the routes. The trans-Saharan trade is gold and salt across the desert by camel. The Indian Ocean trade is by sea using monsoon winds. The Silk Roads are overland across Asia.",
      ),
    ],
    definitions: [
      {
        term: "Trans-Saharan trade",
        meaning: "Trade across the Sahara Desert by camel caravan, mainly West African gold for North African salt.",
      },
      {
        term: "Camel saddle",
        meaning: "Saddle design that let camels carry heavier loads; made large-scale desert trade possible.",
      },
      {
        term: "Caravan",
        meaning: "A group of merchants and animals traveling together for safety.",
      },
      {
        term: "Mansa Musa",
        meaning: "Ruler of Mali whose 1324 pilgrimage to Mecca showed off Mali's gold to the Islamic world.",
      },
      {
        term: "Timbuktu",
        meaning: "Trading city in Mali that became a famous center of Islamic scholarship.",
      },
    ],
    videos: topicVids("2-4"),
    resources: topicResources("2-4"),
  },

  // ------------------------------------------------------------------ 2.5
  {
    id: "2-5",
    code: "2.5",
    title: "Cultural Consequences of Connectivity",
    summary:
      "Trade spread religions, technology and art. Buddhism, Hinduism and Islam spread into new regions, gunpowder and paper moved west from China, cities grew or declined, and travelers like Ibn Battuta, Marco Polo and Margery Kempe wrote about what they saw.",
    notes: [
      h("Religions spread along trade routes"),
      list(
        "Buddhism had spread from India to East Asia along the Silk Roads and kept shaping China, Korea and Japan.",
        "Hinduism and Buddhism spread to Southeast Asia through Indian Ocean trade. Angkor Wat (Khmer) shows both.",
        "Islam spread to sub-Saharan Africa (with trans-Saharan merchants) and to Southeast Asia and East Africa (with Indian Ocean merchants and Sufis).",
        "Religions often blended with local beliefs as they spread (syncretism).",
      ),
      h("Science and technology spread"),
      list(
        "Gunpowder from China reached the Islamic world and Europe, probably helped along by the Mongols.",
        "Paper and papermaking spread from China to the Islamic world and later to Europe.",
        "Arabic numerals (originally from India) reached Europe through the Islamic world.",
      ),
      h("Cities rose and fell"),
      list(
        "Cities on trade routes grew: Hangzhou, Samarkand, Kilwa, Timbuktu, Venice, Malacca.",
        "Cities declined because of war (the Mongols destroyed Baghdad), disease (the Black Death) and shifts in trade.",
      ),
      h("Travelers' accounts"),
      list(
        "Ibn Battuta (Moroccan, 1300s): traveled about 75,000 miles through the Islamic world, including Mali, India and China, and judged what he saw by Islamic standards.",
        "Marco Polo (Venetian, late 1200s): described Yuan China and Kublai Khan's court. His book made Europeans curious about Asia's wealth.",
        "Margery Kempe (English, 1400s): a Christian pilgrim to Jerusalem and Rome whose book is one of the first autobiographies in English.",
        "Reading them for AP: ask who wrote it, why, and for whom (sourcing). Each traveler saw other cultures through their own beliefs.",
      ),
      mistake(
        "When a question asks about a traveler's account, the answer is usually about point of view (how the author's background shaped what they noticed), not about whether the facts are true.",
      ),
    ],
    definitions: [
      {
        term: "Cultural diffusion",
        meaning: "The spread of ideas, religions, technology and art from one society to another.",
      },
      {
        term: "Syncretism",
        meaning: "Blending of beliefs from different cultures into a new form, such as Islam mixed with local customs.",
      },
      {
        term: "Ibn Battuta",
        meaning: "Moroccan Muslim scholar who traveled across Afro-Eurasia in the 1300s and wrote about it.",
      },
      {
        term: "Marco Polo",
        meaning: "Venetian merchant who described Yuan China; his account stirred European interest in Asia.",
      },
      {
        term: "Margery Kempe",
        meaning: "English Christian mystic and pilgrim whose book described her travels to holy sites.",
      },
    ],
    videos: topicVids("2-5"),
    resources: topicResources("2-5"),
  },

  // ------------------------------------------------------------------ 2.6
  {
    id: "2-6",
    code: "2.6",
    title: "Environmental Consequences of Connectivity",
    summary:
      "Trade routes spread crops, like bananas in Africa, new rice in East Asia and citrus in the Mediterranean. They also spread disease: the bubonic plague (Black Death) traveled the Silk Roads and sea lanes and killed a huge share of Afro-Eurasia's people.",
    notes: [
      h("Crops moved along trade routes"),
      list(
        "Bananas from Southeast Asia spread to Africa through Indian Ocean trade. They grew well in tropical forests and helped Bantu-speaking peoples' populations grow.",
        "New rice varieties, like Champa rice from Vietnam, spread in East Asia and boosted China's population.",
        "Citrus fruits (oranges, lemons) and sugarcane spread around the Mediterranean through Muslim traders and farmers.",
      ),
      h("Diseases moved too"),
      list(
        "The bubonic plague (the Black Death) probably started in Central Asia or western China. In the 1340s it spread along Mongol-era trade routes by caravan and ship, carried by fleas on rats.",
        "It reached the Black Sea in 1346 and Europe in 1347. It killed about a third of Europe's people and devastated China and the Middle East as well.",
        "Effects: labor shortages raised wages and weakened serfdom in Western Europe, the Church's authority suffered, and Jewish communities were persecuted as scapegoats. In China the plague weakened the Yuan.",
      ),
      h("Environmental knowledge"),
      p(
        "Long-distance trade depended on understanding the environment: the monsoon winds of the Indian Ocean, desert routes and oases across the Sahara, and the mountain passes of Central Asia.",
      ),
      mistake(
        "\"Pathogen\" just means a germ that causes disease. When a question pairs trade routes with \"pathogens\", the example is almost always the bubonic plague.",
      ),
    ],
    definitions: [
      {
        term: "Bubonic plague (Black Death)",
        meaning: "Disease spread by fleas on rats that traveled trade routes in the 1340s and killed tens of millions across Afro-Eurasia.",
      },
      {
        term: "Pathogen",
        meaning: "A germ (bacterium or virus) that causes disease.",
      },
      {
        term: "Diffusion of crops",
        meaning: "Spread of food crops (bananas, rice, citrus) to new regions through trade, changing diets and populations.",
      },
      {
        term: "Bananas in Africa",
        meaning: "Crop from Southeast Asia that spread through Indian Ocean trade and supported population growth in tropical Africa.",
      },
    ],
    videos: topicVids("2-6"),
    resources: topicResources("2-6"),
  },

  // ------------------------------------------------------------------ 2.7
  {
    id: "2-7",
    code: "2.7",
    title: "Comparison of Economic Exchange",
    summary:
      "Pulls the unit together: comparing the Silk Roads, the Indian Ocean and the trans-Saharan routes. All three grew because of new technology and states that protected trade, but they differed in what they carried, how they moved it, and who controlled them.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain the similarities and differences among the various networks of exchange in the period from c. 1200 to c. 1450.",
      ),
      h("Similarities"),
      list(
        "All three expanded after 1200 because of new technologies and commercial practices (caravanserais and credit, the compass and monsoon knowledge, camel saddles).",
        "Empires and states protected and taxed them: the Mongols (Silk Roads), Mali (Sahara), Malacca and the Swahili states (Indian Ocean).",
        "All three spread religions (especially Islam and Buddhism), technologies and diseases, and they built rich trading cities.",
      ),
      h("Differences"),
      list(
        "Silk Roads: overland, by camel and horse. Mostly luxury goods, because land transport was expensive.",
        "Indian Ocean: by sea, using monsoon winds. Bulk goods as well as luxuries, and the largest volume of trade of the three.",
        "Trans-Saharan: overland across the desert by camel caravan. Mostly gold, salt and enslaved people.",
        "Who controlled them: Silk Roads trade was unified for a time by one empire (the Mongols), while Indian Ocean trade had no single ruler and was run by many merchant communities and city-states.",
      ),
      analogy(
        "Think of three delivery services. The Silk Roads were an expensive courier for small valuables. The Indian Ocean was a cargo ship that could carry anything in bulk. The Sahara route was a specialized gold-for-salt truck line.",
      ),
      mistake(
        "Most AP comparison prompts want one similarity and one difference, each with specific evidence. \"Both were important for trade\" is too vague to earn credit.",
      ),
    ],
    definitions: [
      {
        term: "Network of exchange",
        meaning: "A system of routes and markets linking regions through trade in goods, ideas and people.",
      },
      {
        term: "Bulk goods",
        meaning: "Cheap, heavy goods (grain, timber, cotton) that were mostly worth shipping by sea.",
      },
      {
        term: "Interregional trade",
        meaning: "Trade between different regions of the world, as opposed to local trade.",
      },
    ],
    videos: topicVids("2-7"),
    resources: topicResources("2-7"),
  },
];

export const unit2ReviewVideos = unitReviewVideos[2];
export const unit2CollegeBoard = collegeBoard(2);
export const unit2Practice = unitPractice(2);
