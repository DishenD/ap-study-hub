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

// AP World History: Modern, Unit 1 — The Global Tapestry, c. 1200 to c. 1450
// (8–10% of the exam). Topics and learning objectives follow the CED (Fall 2026).
// Emphasis and examples also draw on APWH at the Ridge's Unit 1 slides and cheat sheets.

export const unit1Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 1.1
  {
    id: "1-1",
    code: "1.1",
    title: "Developments in East Asia",
    summary:
      "Song China ran a huge, rich state through Confucian ideas and an exam-based bureaucracy. Its innovations (Champa rice, the Grand Canal, steel, printing) made it the world's economic powerhouse, and its culture spread to Japan, Korea and Vietnam.",
    notes: [
      h("How the Song ruled (960–1279)"),
      p(
        "The Song Dynasty kept China unified with a large imperial bureaucracy. Officials got their jobs by passing the civil service exams, which tested knowledge of Confucian classics. In theory any man could take them, so this was a meritocracy: jobs went to the best-educated, not just the best-born. The Song expanded the system to more people than earlier dynasties.",
      ),
      list(
        "Confucianism justified the rulers: a good ruler is like a good father, and people owe obedience in return (filial piety, loyalty).",
        "The bureaucracy grew so large that it became very expensive. Together with military weakness and pressure from northern nomads, this weakened the Song, and the Mongols finished them off in 1279.",
        "Continuity: a centralized bureaucracy goes back to the Qin and Han, and the Yuan, Ming and Qing all kept the exam system.",
      ),
      h("Neo-Confucianism and Buddhism"),
      p(
        "Buddhism had come to China along the Silk Roads centuries earlier and was popular, especially Chan (Zen) Buddhism. Many Confucian scholars saw it as foreign. Neo-Confucianism was their answer: it kept Confucian ethics (family, hierarchy, duty) but borrowed Buddhist and Daoist ideas about the self and the universe.",
      ),
      list(
        "Filial piety: children owe obedience and respect to parents and ancestors.",
        "Women were expected to defer to men: to fathers, then husbands, then sons. Foot binding spread among elite women as a sign of status, and it limited their mobility.",
        "Branches of Buddhism: Theravada (South and Southeast Asia, closer to the original teachings), Mahayana (East Asia, many bodhisattvas who help others reach enlightenment) and Tibetan.",
      ),
      h("A booming, commercial economy"),
      list(
        "Champa rice from Vietnam: fast-ripening and drought-resistant, so farmers could grow two harvests a year. More food meant a population boom.",
        "The Grand Canal was expanded, linking the rice-growing south to the north and making internal trade cheap.",
        "Steel and iron production rose sharply. Textiles (silk) and porcelain were made for export.",
        "Paper money, woodblock printing, gunpowder and the magnetic compass were all used in Song China.",
        "Proto-industrialization: with more food, fewer people had to farm, so more worked as artisans and in workshops in growing cities. The economy was commercialized but still depended on free peasant and artisan labor.",
      ),
      analogy(
        "Champa rice was like doubling a factory's output without building a new factory. Two harvests from the same field fed more people, and the extra people became the craftsmen, merchants and city dwellers of the Song economy.",
      ),
      h("China's influence on its neighbors"),
      list(
        "Korea copied the most: a centralized government, Confucian ideas, Buddhism and the Chinese writing system (until it created its own alphabet, hangul, in the 1400s). Korea had a tributary relationship with China.",
        "Japan borrowed Buddhism, Confucian ideas, Chinese characters and art, especially in the Heian period, but kept Shinto and developed a feudal system ruled by shoguns and samurai.",
        "Vietnam adopted Chinese writing and the exam system but resisted Chinese political control, and Vietnamese women kept more independence.",
      ),
      mistake(
        "Don't say China \"conquered\" Japan or Korea. Their borrowing of Chinese culture was mostly voluntary, which is cultural diffusion, not conquest.",
      ),
    ],
    definitions: [
      {
        term: "Song Dynasty",
        meaning:
          "Chinese dynasty (960–1279) known for its exam-based bureaucracy, commercial economy and innovations; ended by the Mongols.",
      },
      {
        term: "Civil service exam",
        meaning:
          "Test on the Confucian classics used to choose government officials in China; the basis of a merit-based bureaucracy.",
      },
      {
        term: "Neo-Confucianism",
        meaning:
          "A Song-era revival of Confucianism that took in Buddhist and Daoist ideas while keeping Confucian ethics and hierarchy.",
      },
      {
        term: "Filial piety",
        meaning: "The Confucian duty of children to respect and obey their parents and ancestors.",
      },
      {
        term: "Champa rice",
        meaning:
          "Fast-ripening, drought-resistant rice from Vietnam that allowed two harvests a year and fueled Song population growth.",
      },
      {
        term: "Grand Canal",
        meaning:
          "Canal linking northern and southern China; expanded under the Song to move rice and goods cheaply.",
      },
      {
        term: "Proto-industrialization",
        meaning:
          "Large-scale manufacturing in homes and workshops before factories and machines, as in Song China's textile and porcelain production.",
      },
      {
        term: "Tributary system",
        meaning:
          "China's way of managing neighbors: they sent gifts and acknowledged the emperor, and got trade access and recognition in return.",
      },
    ],
    videos: topicVids("1-1"),
    resources: topicResources("1-1"),
  },

  // ------------------------------------------------------------------ 1.2
  {
    id: "1-2",
    code: "1.2",
    title: "Developments in Dar al-Islam",
    summary:
      "As the Abbasid Caliphate broke apart, new Islamic states led mostly by Turkic peoples took over. Islam kept spreading through conquest, merchants and Sufis, and Muslim scholars made major advances in math, science and medicine.",
    notes: [
      h("What Dar al-Islam means"),
      p(
        "Dar al-Islam (\"the house of Islam\") means all the lands where Islam was the main religion or where Muslims ruled. By 1200 it stretched from Spain and North Africa across the Middle East to Central Asia and India.",
      ),
      h("The Abbasids fall apart"),
      list(
        "The Abbasid Caliphate (750–1258), ruling from Baghdad, was the political and cultural center of the Islamic world, but it lost real power long before 1258.",
        "New Islamic states, mostly led by Turkic peoples, took over: the Seljuk Empire (Seljuk Turks held the real power while the caliph stayed a religious figurehead), the Mamluk Sultanate of Egypt (founded by former slave soldiers), and the Delhi Sultanate in northern India.",
        "In 1258 the Mongols sacked Baghdad and killed the last Abbasid caliph.",
      ),
      h("How Islam spread"),
      list(
        "Military expansion: Turkic sultanates conquered new lands, for example the Delhi Sultanate in India.",
        "Merchants: Muslim traders carried Islam along the Indian Ocean and trans-Saharan routes to East Africa, West Africa and Southeast Asia.",
        "Sufis: Islamic mystics who stressed a personal, emotional connection to God. They were flexible and often mixed in local customs, which made conversion easier.",
      ),
      h("Society and religion"),
      list(
        "Islam, Judaism and Christianity all shaped societies. Jews and Christians were \"people of the book\": they could practice their faith but paid a special tax (jizya).",
        "Merchants were respected. Muhammad himself had been a merchant.",
        "Women could own property and inherit, but society was still patriarchal.",
      ),
      h("A golden age of learning"),
      list(
        "The House of Wisdom in Baghdad gathered scholars who translated and preserved Greek, Persian and Indian works, and wrote commentaries on Greek philosophy.",
        "Nasir al-Din al-Tusi advanced mathematics (trigonometry) and astronomy.",
        "Advances in medicine, optics and algebra, and literature like the poetry of 'A'ishah al-Ba'uniyyah.",
        "Muslim and Christian Spain (al-Andalus) was a meeting point where Greek and Arabic learning passed into Europe. This later helped feed the European Renaissance.",
      ),
      analogy(
        "The House of Wisdom worked like a giant library-plus-translation office. It kept old Greek books alive and added to them, so knowledge that Europe had lost came back to it centuries later in Arabic and then Latin.",
      ),
      mistake(
        "The Abbasid caliph didn't vanish in 1200. Know the order: the Abbasids weaken → Turkic states (Seljuks) hold real power → the Mongols sack Baghdad in 1258.",
      ),
    ],
    definitions: [
      {
        term: "Dar al-Islam",
        meaning: "\"The house of Islam\": all lands under Muslim rule or where Islam was the main faith.",
      },
      {
        term: "Abbasid Caliphate",
        meaning:
          "Islamic empire based in Baghdad (750–1258); a center of learning that broke into smaller states and fell to the Mongols.",
      },
      {
        term: "Seljuk Empire",
        meaning:
          "Turkic empire that took real power in the Abbasid lands in the 1000s while the caliph remained a religious figure.",
      },
      {
        term: "Mamluk Sultanate",
        meaning:
          "State in Egypt and Syria founded by Mamluks (former slave soldiers); stopped the Mongols at Ain Jalut in 1260.",
      },
      {
        term: "Delhi Sultanate",
        meaning: "Muslim Turkic state that ruled much of northern India (1206–1526).",
      },
      {
        term: "Sufism",
        meaning:
          "Mystical form of Islam focused on a personal experience of God; Sufi missionaries spread Islam by adapting to local customs.",
      },
      {
        term: "House of Wisdom",
        meaning:
          "Center of learning in Abbasid Baghdad where scholars translated and built on Greek, Persian and Indian knowledge.",
      },
      {
        term: "Jizya",
        meaning: "Tax paid by non-Muslims (like Jews and Christians) living under Muslim rule.",
      },
    ],
    videos: topicVids("1-2"),
    resources: topicResources("1-2"),
  },

  // ------------------------------------------------------------------ 1.3
  {
    id: "1-3",
    code: "1.3",
    title: "Developments in South and Southeast Asia",
    summary:
      "Hinduism, Buddhism and Islam all shaped South and Southeast Asia. Hindu and Buddhist states like Vijayanagara, Srivijaya, Majapahit and the Khmer Empire rose, built on control of trade, on farming and irrigation, or on religion.",
    notes: [
      h("Religion: three faiths side by side"),
      list(
        "Hinduism was the main religion of South Asia and supported the caste system.",
        "The Bhakti movement within Hinduism stressed personal devotion to one god (such as Vishnu or Shiva). It welcomed women and lower castes, and it was a way to resist conversion to Islam.",
        "Islam came with the Delhi Sultanate and with Muslim merchants. Sufism, which also stressed devotion, helped Islam spread.",
        "Buddhism had almost died out in India by 1200 but stayed strong in Sri Lanka and mainland Southeast Asia. Buddhist monasticism (monks and monasteries) helped it last.",
      ),
      h("State building in South Asia"),
      list(
        "The Delhi Sultanate (Muslim) ruled the north. Most of its subjects stayed Hindu, and the sultans never fully converted them.",
        "The Vijayanagara Empire (1336–1646) in southern India was a Hindu state founded partly to resist the Delhi Sultanate.",
        "Rajput kingdoms: Hindu warrior kingdoms in northwest India that fought off Muslim invaders for centuries.",
      ),
      h("State building in Southeast Asia"),
      list(
        "Srivijaya Empire (Sumatra, Buddhist): a sea-based empire that grew rich by controlling the Strait of Malacca and taxing ships passing through it.",
        "Majapahit (Java, Hindu-Buddhist): a sea-based kingdom that followed Srivijaya and controlled trade among the islands.",
        "Khmer Empire (Cambodia): a land-based empire that grew rich through rice farming and huge irrigation works. Angkor Wat began as a Hindu temple and later became Buddhist.",
        "Sukhothai kingdom (Thailand, Theravada Buddhist) and the Sinhala dynasties of Sri Lanka also used Buddhism to support their rule.",
      ),
      analogy(
        "Srivijaya worked like a toll booth on a busy highway. The Strait of Malacca was the main sea lane between India and China, and whoever controlled it collected a fee from every ship.",
      ),
      mistake(
        "Don't mix up the sea-based and land-based states. Srivijaya and Majapahit got rich from trade by sea. The Khmer Empire and Vijayanagara got rich from land: farming, irrigation and taxes.",
      ),
    ],
    definitions: [
      {
        term: "Bhakti movement",
        meaning:
          "Hindu devotional movement stressing personal love of one god; open to women and lower castes.",
      },
      {
        term: "Vijayanagara Empire",
        meaning: "Hindu empire in southern India (1336–1646) that resisted the Delhi Sultanate.",
      },
      {
        term: "Srivijaya Empire",
        meaning:
          "Buddhist sea-based empire on Sumatra that controlled and taxed trade through the Strait of Malacca.",
      },
      {
        term: "Majapahit",
        meaning: "Hindu-Buddhist sea-based kingdom on Java that dominated island trade.",
      },
      {
        term: "Khmer Empire",
        meaning:
          "Land-based empire in Cambodia built on rice farming and irrigation; capital at Angkor, with the temple Angkor Wat.",
      },
      {
        term: "Theravada Buddhism",
        meaning:
          "Branch of Buddhism closer to the original teachings, centered on monks; strong in Sri Lanka and mainland Southeast Asia.",
      },
      {
        term: "Caste system",
        meaning: "Hindu social hierarchy into which people were born, with strict rules on work and marriage.",
      },
    ],
    videos: topicVids("1-3"),
    resources: topicResources("1-3"),
  },

  // ------------------------------------------------------------------ 1.4
  {
    id: "1-4",
    code: "1.4",
    title: "State Building in the Americas",
    summary:
      "States in the Americas grew bigger and more organized. The Mexica (Aztec) ruled through tribute and warfare, the Inca through a centralized bureaucracy, roads and mit'a labor, and earlier societies like the Maya, Cahokia and the Chaco built cities and trade networks.",
    notes: [
      h("The big picture"),
      p(
        "The Americas had no contact with Afro-Eurasia before 1492, but states there followed the same pattern as elsewhere: they grew in size and reach, and they used religion, farming and control of labor to stay in power.",
      ),
      h("Maya city-states (Mesoamerica)"),
      list(
        "Independent city-states, each with its own king, that often fought each other. Most of the great cities had declined well before 1200, but Maya cities in the Yucatán, such as Mayapán, continued.",
        "Large stone temples, a writing system, a calendar and advanced astronomy.",
      ),
      h("The Mexica (Aztec) Empire, c. 1325–1521"),
      list(
        "Capital: Tenochtitlan, built on an island in Lake Texcoco, with chinampas (floating gardens) for farming.",
        "Ruled through a tribute system: conquered peoples kept their own rulers but had to send goods, and sometimes people for sacrifice, to the Mexica.",
        "Religion centered on human sacrifice to keep the sun god strong. This also helped the state, because it kept conquered peoples afraid.",
        "Weakness: the conquered peoples resented the Mexica, and many later helped the Spanish.",
      ),
      h("The Inca Empire, c. 1438–1533"),
      list(
        "Capital: Cusco, in the Andes mountains.",
        "Very centralized: the emperor ruled through a bureaucracy and moved loyal settlers into conquered lands.",
        "Mit'a system: instead of paying taxes in goods, people owed a set amount of labor to the state each year, for example building roads or farming state land.",
        "A huge road system (about 40,000 km) with relay runners and storehouses tied the empire together. Terrace farming made the mountain slopes farmable.",
        "Quipu: knotted strings used to keep records.",
      ),
      h("North America"),
      list(
        "Cahokia (Mississippian culture, near present-day St. Louis): a large city with huge earthen mounds and a trading network along the Mississippi River. It declined by about 1350.",
        "Chaco and Mesa Verde (Ancestral Puebloans, Southwest): multistory homes built of stone and adobe, or into cliffs, and irrigation for farming in a dry climate. Both were abandoned around 1300, probably after long droughts.",
      ),
      mistake(
        "Mexica = tribute (goods) from conquered peoples. Inca = mit'a (labor) owed to the state. On a question about how the state used labor, the answer is almost always the Inca's mit'a.",
      ),
    ],
    definitions: [
      {
        term: "Mexica (Aztec) Empire",
        meaning:
          "Mesoamerican empire centered on Tenochtitlan that ruled through tribute and warfare; conquered by Spain in 1521.",
      },
      {
        term: "Tribute system (Mexica)",
        meaning: "Conquered city-states sent goods, and sometimes captives, to the Mexica capital.",
      },
      {
        term: "Inca Empire",
        meaning:
          "Andean empire centered on Cusco with a centralized bureaucracy, a vast road system and mit'a labor.",
      },
      {
        term: "Mit'a",
        meaning: "Inca labor system: each household owed the state a set amount of work each year.",
      },
      {
        term: "Chinampas",
        meaning: "Raised farm plots built in shallow lakes; the Mexica used them to feed Tenochtitlan.",
      },
      {
        term: "Cahokia",
        meaning: "Large Mississippian city with earthen mounds near the Mississippi River; declined by about 1350.",
      },
      {
        term: "Quipu",
        meaning: "Knotted cords the Inca used to record numbers and information.",
      },
    ],
    videos: topicVids("1-4"),
    resources: topicResources("1-4"),
  },

  // ------------------------------------------------------------------ 1.5
  {
    id: "1-5",
    code: "1.5",
    title: "State Building in Africa",
    summary:
      "African states grew in size and power. Great Zimbabwe got rich from gold and Indian Ocean trade, Christian Ethiopia used its faith to rule, the Hausa kingdoms were trading city-states, and Mali grew rich from trans-Saharan gold and salt.",
    notes: [
      h("Great Zimbabwe (southern Africa), c. 1100–1450"),
      list(
        "Known for the Great Enclosure and other huge stone walls built without mortar.",
        "Grew rich by controlling the gold trade from the interior to the Swahili coast and the Indian Ocean.",
        "Its rulers also controlled cattle, a major measure of wealth.",
      ),
      h("Ethiopia (East Africa)"),
      list(
        "A Christian kingdom, surrounded by Muslim states, with ties to the Coptic Church in Egypt.",
        "The Solomonic dynasty (from 1270) claimed descent from King Solomon and the Queen of Sheba, which gave its kings religious legitimacy.",
        "Built churches carved out of solid rock at Lalibela, and traded with Muslim merchants along the Red Sea and Indian Ocean.",
      ),
      h("Hausa kingdoms (West Africa)"),
      list(
        "Independent city-states, such as Kano, in what is now northern Nigeria.",
        "Got rich from trans-Saharan trade in cloth, leather and other goods. Their rulers converted to Islam over time.",
      ),
      h("Mali (West Africa), c. 1235–1600"),
      list(
        "Founded by Sundiata. Grew rich by controlling the gold and salt trade across the Sahara.",
        "Mansa Musa's pilgrimage to Mecca (1324) was so lavish that it lowered the value of gold in Cairo for years, and it made Mali famous in the Islamic world and in Europe.",
        "Timbuktu became a center of Islamic learning, with mosques and schools.",
      ),
      h("Common threads"),
      list(
        "In most African states, rulers' power came from controlling trade, especially gold.",
        "Religion helped rulers rule: Christianity in Ethiopia, Islam in Mali and the Hausa states. Most ordinary people kept many traditional beliefs.",
        "Kinship and age groups organized society in many smaller, stateless societies.",
      ),
      mistake(
        "Africa was not cut off from the world. Great Zimbabwe traded with the Indian Ocean, Mali and the Hausa states traded across the Sahara, and Ethiopia traded across the Red Sea.",
      ),
    ],
    definitions: [
      {
        term: "Great Zimbabwe",
        meaning:
          "Southern African state known for massive stone walls; grew rich from gold traded to the Swahili coast.",
      },
      {
        term: "Ethiopia (Solomonic dynasty)",
        meaning:
          "Christian East African kingdom whose rulers claimed descent from King Solomon; built rock-cut churches at Lalibela.",
      },
      {
        term: "Hausa kingdoms",
        meaning: "West African trading city-states (like Kano) linked to trans-Saharan trade.",
      },
      {
        term: "Mali Empire",
        meaning: "West African empire that grew rich from the gold-salt trade; founded by Sundiata.",
      },
      {
        term: "Mansa Musa",
        meaning:
          "Ruler of Mali whose rich pilgrimage to Mecca in 1324 spread Mali's fame across Afro-Eurasia.",
      },
      {
        term: "Timbuktu",
        meaning: "City in Mali that became a center of trade and Islamic scholarship.",
      },
    ],
    videos: topicVids("1-5"),
    resources: topicResources("1-5"),
  },

  // ------------------------------------------------------------------ 1.6
  {
    id: "1-6",
    code: "1.6",
    title: "Developments in Europe",
    summary:
      "Europe was politically fragmented: weak kings, feudalism and manorialism. The Roman Catholic Church was the one unifying power, and most people were peasants and serfs farming land for lords.",
    notes: [
      h("Religion: the Church at the center"),
      list(
        "In Western Europe the Roman Catholic Church, led by the pope, was the strongest institution. It owned huge amounts of land, ran schools and monasteries, and could pressure kings with excommunication.",
        "Eastern Europe followed Eastern Orthodox Christianity, centered on the Byzantine Empire in Constantinople.",
        "The Crusades (1095–1291) were Church-backed wars to win the Holy Land from Muslims. They failed in the long run, but they increased trade and contact with the Islamic world.",
        "Jewish communities faced persecution and were expelled from England (1290) and France (1306), and later from Spain (1492). Muslims lived in Spain until the Reconquista ended in 1492.",
      ),
      h("Politics: decentralized power"),
      list(
        "After Rome fell, Europe had no strong central state. Feudalism filled the gap: kings gave land (fiefs) to lords in exchange for military service and loyalty, and the lords did the same with knights.",
        "Kings were weak because nobles had their own lands and armies.",
        "This began to change by 1450. Monarchs in England and France gained power, the Magna Carta (1215) limited the English king, and the Hundred Years' War (1337–1453) helped build national identity.",
      ),
      h("Economy and society: manorialism"),
      list(
        "The manor was a self-sufficient estate run by a lord.",
        "Serfs were peasants tied to the land. They were not slaves and couldn't be sold, but they couldn't leave, and they owed labor and part of their crops to the lord in return for protection.",
        "Europe was mostly agricultural and depended on free and coerced labor. Towns and trade grew after 1100, especially in Italian city-states like Venice and Genoa.",
        "The Black Death (1347–1351) killed about a third of Europe. Labor became scarce, which weakened serfdom.",
      ),
      analogy(
        "Feudalism was like a chain of promises. The king promises land to a lord, the lord promises soldiers to the king, and the serf promises work to the lord in exchange for protection. Without a strong central government, those promises held society together.",
      ),
      mistake(
        "Feudalism is the political and military system (land for loyalty). Manorialism is the economic system (serfs work the lord's land). Exam questions treat them as separate things.",
      ),
    ],
    definitions: [
      {
        term: "Feudalism",
        meaning:
          "Political system in which lords received land from a king in exchange for military service and loyalty.",
      },
      {
        term: "Manorialism",
        meaning: "Economic system in which serfs worked a lord's estate (manor) in exchange for protection.",
      },
      {
        term: "Serf",
        meaning: "Peasant bound to a lord's land who owed labor and crops; not a slave, but not free to leave.",
      },
      {
        term: "Roman Catholic Church",
        meaning:
          "Western Christian church led by the pope; Europe's most powerful and unifying institution in this era.",
      },
      {
        term: "Crusades",
        meaning:
          "Church-backed wars (1095–1291) to take the Holy Land from Muslims; increased European contact with the Islamic world.",
      },
      {
        term: "Black Death",
        meaning: "Bubonic plague pandemic of 1347–1351 that killed about a third of Europe's people.",
      },
    ],
    videos: topicVids("1-6"),
    resources: topicResources("1-6"),
  },

  // ------------------------------------------------------------------ 1.7
  {
    id: "1-7",
    code: "1.7",
    title: "Comparison in the Period from c. 1200 to c. 1450",
    summary:
      "Pulls the unit together: comparing how states in different regions formed and kept power. Most legitimized rule with religion, kept order with bureaucracies or local elites, and paid for it by controlling land, labor or trade.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain the similarities and differences in the processes of state formation from c. 1200 to c. 1450. Comparison means giving both similarities and differences, with specific examples, and explaining why they existed.",
      ),
      h("Similarities to know"),
      list(
        "Religion legitimized rulers almost everywhere: Confucianism in Song China, Islam in the Delhi Sultanate and Mali, Christianity in Europe and Ethiopia, Hinduism and Buddhism in Vijayanagara and Srivijaya, sun worship and sacrifice for the Inca and Mexica.",
        "States needed ways to collect wealth: taxes (Song), tribute (Mexica), labor (Inca mit'a), trade tolls (Srivijaya, Mali, Great Zimbabwe).",
        "Most societies were patriarchal and hierarchical: scholar-gentry, castes, feudal ranks.",
      ),
      h("Differences to know"),
      list(
        "Centralized vs. decentralized: Song China and the Inca had strong central bureaucracies, while Europe and the Maya were politically fragmented.",
        "Land-based vs. sea-based: the Khmer and Vijayanagara were built on farming, while Srivijaya and Majapahit were built on maritime trade.",
        "How officials were chosen: by exams (Song China), by birth (European nobles), or by military slavery (Mamluks).",
      ),
      h("A comparison thesis that would earn the point"),
      p(
        "\"Both Song China and the Mali Empire used religion to justify their rulers' power, Confucianism in China and Islam in Mali. However, Song China ran its state through a merit-based bureaucracy and taxes on a farming economy, while Mali's rulers drew their wealth mainly from taxing trans-Saharan gold and salt trade.\"",
      ),
      mistake(
        "A comparison that lists facts about each place separately (\"China did X. Mali did Y.\") doesn't earn the reasoning point. Use comparison words like both, while, whereas, unlike and similarly, and explain why the difference existed.",
      ),
    ],
    definitions: [
      {
        term: "State building",
        meaning:
          "How governments form, gain legitimacy, and keep control over people and land.",
      },
      {
        term: "Legitimacy",
        meaning:
          "The accepted right to rule; usually based on religion, tradition, birth or the people's consent.",
      },
      {
        term: "Centralized state",
        meaning: "Power is concentrated in one ruler or capital (Song China, the Inca).",
      },
      {
        term: "Decentralized state",
        meaning: "Power is spread among local lords or city-states (feudal Europe, the Maya).",
      },
      {
        term: "Comparison (historical thinking skill)",
        meaning: "Explaining similarities and differences between developments, and why they occurred.",
      },
    ],
    videos: topicVids("1-7"),
    resources: topicResources("1-7"),
  },
];

export const unit1ReviewVideos = unitReviewVideos[1];
export const unit1CollegeBoard = collegeBoard(1);
export const unit1Practice = unitPractice(1);
