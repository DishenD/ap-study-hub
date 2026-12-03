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

// AP World History: Modern, Unit 3 — Land-Based Empires, c. 1450 to c. 1750
// (12–15% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit3Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 3.1
  {
    id: "3-1",
    code: "3.1",
    title: "Empires Expand",
    summary:
      "Gunpowder made big land empires possible: the Ottomans, Safavids, Mughals and Qing (Manchu). Cannons and guns let them conquer, but rivalries, often religious ones, led them into wars with each other.",
    notes: [
      h("The gunpowder empires"),
      p(
        "From 1450 to 1750, cannons and handheld firearms let rulers knock down city walls and defeat cavalry armies. States that could afford them built huge empires. These are often called the \"gunpowder empires\".",
      ),
      list(
        "Ottoman Empire (Turkish, Sunni Muslim): captured Constantinople in 1453 using giant cannons, renamed it Istanbul, and expanded into southeastern Europe, the Middle East and North Africa. At its peak under Suleiman the Magnificent (1520–1566), it besieged Vienna (1529).",
        "Safavid Empire (Persia, Shi'a Muslim, founded 1501): Shah Ismail made Shi'a Islam the state religion. Shah Abbas the Great (1588–1629) modernized the army with gunpowder weapons and made Isfahan a grand capital.",
        "Mughal Empire (India, Muslim rulers over a mostly Hindu population, founded 1526): Babur, a descendant of Timur and Chinggis Khan, used cannons to win at Panipat. Akbar (1556–1605) expanded the empire across most of northern India.",
        "Qing Dynasty (China, 1644–1912): the Manchus, from northeast of China, overthrew the Ming. They expanded into Mongolia, Xinjiang, Tibet and Taiwan, making China larger than ever.",
      ),
      h("Other land empires"),
      list(
        "Russia expanded east across Siberia (fur trade) and south. Its ruler, the tsar, held absolute power.",
        "Songhai (West Africa) replaced Mali as the main trading empire, then fell when Moroccan forces armed with guns invaded in 1591.",
      ),
      h("Rivalries and conflict"),
      list(
        "Ottomans vs. Safavids: a political rivalry made worse by religion (Sunni vs. Shi'a). The Battle of Chaldiran (1514) was a major Ottoman victory.",
        "Safavids vs. Mughals: they fought over territory, especially the city of Kandahar.",
        "Songhai vs. Morocco: Morocco invaded to seize the gold trade.",
      ),
      analogy(
        "Before gunpowder, a strong castle wall could hold out for months. A cannon could knock it down in days. Whoever had the best cannons, and the money to pay for them, could conquer.",
      ),
      mistake(
        "The Qing were Manchu, not Han Chinese. They were outsiders who conquered China, like the Mongols before them, and had to work to win the loyalty of the Han majority.",
      ),
    ],
    definitions: [
      {
        term: "Gunpowder empires",
        meaning: "Land empires (Ottoman, Safavid, Mughal, also Qing) that expanded using cannons and firearms.",
      },
      {
        term: "Ottoman Empire",
        meaning: "Sunni Muslim Turkish empire (c. 1300–1922) that captured Constantinople in 1453.",
      },
      {
        term: "Safavid Empire",
        meaning: "Shi'a Muslim empire in Persia (1501–1736); rival of the Ottomans.",
      },
      {
        term: "Mughal Empire",
        meaning: "Muslim-ruled empire in India (1526–1857) over a mostly Hindu population.",
      },
      {
        term: "Qing Dynasty",
        meaning: "Manchu dynasty that conquered China in 1644 and greatly expanded its territory.",
      },
      {
        term: "Songhai Empire",
        meaning: "West African trading empire that followed Mali; defeated by gun-armed Moroccan forces in 1591.",
      },
    ],
    videos: topicVids("3-1"),
    resources: topicResources("3-1"),
  },

  // ------------------------------------------------------------------ 3.2
  {
    id: "3-2",
    code: "3.2",
    title: "Empires: Administration",
    summary:
      "Rulers held their empires together with professional armies and bureaucrats (like the Ottoman devshirme), with religion, art and monumental buildings that showed their power, and with new ways to collect taxes (tax farming, zamindars, silver payments).",
    notes: [
      h("Bureaucratic elites and military professionals"),
      list(
        "Ottoman devshirme: Christian boys from the Balkans were taken from their families, converted to Islam and trained. The best became administrators, and many joined the Janissaries, an elite infantry loyal only to the sultan.",
        "Why it worked: the devshirme recruits owed everything to the sultan and had no family power base, so they wouldn't challenge him the way nobles might.",
        "Japan: under the Tokugawa shogunate, samurai became salaried officials living in castle towns, instead of independent landowning warriors.",
        "Qing China kept the civil service exams. Both Manchus and Han Chinese held offices, often paired in the same post.",
      ),
      h("Legitimacy: religion, art and architecture"),
      list(
        "Religious ideas: European monarchs claimed divine right (power given directly by God). The Ottoman sultan also became caliph, a protector of Islam. Songhai rulers promoted Islam, and the Mexica justified rule through human sacrifice.",
        "Art and monumental architecture: the Taj Mahal and other Mughal tombs and mosques, Versailles (Louis XIV's palace), Qing imperial portraits, the Inca sun temple in Cuzco.",
        "Louis XIV (France) made nobles live at Versailles, where he could watch them and keep them busy with ceremony instead of plotting.",
      ),
      h("Collecting money"),
      list(
        "Tax farming (Ottoman): the state sold the right to collect taxes to private collectors, who paid up front and kept whatever extra they could collect. This brought in money quickly but often led to abuse.",
        "Zamindars (Mughal): local landowners who collected taxes from peasants for the emperor and kept a share.",
        "Ming and Qing China required taxes to be paid in silver (hard currency), which helped drive global demand for American silver.",
        "Mexica tribute lists recorded what each conquered province had to pay.",
      ),
      h("Tolerance as a tool"),
      p(
        "The Mughal emperor Akbar ended the jizya tax on non-Muslims, married Hindu princesses and appointed Hindus to high office. Ruling a Hindu majority was easier with their support. Later, Aurangzeb (1658–1707) brought back the jizya and favored strict Islam, which caused revolts.",
      ),
      mistake(
        "Don't confuse the Janissaries with the devshirme. The devshirme was the system of recruiting boys. The Janissaries were the elite soldiers many of those boys became.",
      ),
    ],
    definitions: [
      {
        term: "Devshirme",
        meaning: "Ottoman system of taking Christian boys, converting them and training them as soldiers or officials loyal to the sultan.",
      },
      {
        term: "Janissaries",
        meaning: "Elite Ottoman infantry, mostly from the devshirme, armed with gunpowder weapons.",
      },
      {
        term: "Divine right",
        meaning: "The idea that a monarch's power comes directly from God, so subjects must obey.",
      },
      {
        term: "Absolutism",
        meaning: "A system where the monarch holds total power, like Louis XIV in France.",
      },
      {
        term: "Tax farming",
        meaning: "Selling the right to collect taxes to private collectors, who keep any surplus.",
      },
      {
        term: "Zamindar",
        meaning: "Mughal landowner who collected taxes from peasants for the emperor.",
      },
      {
        term: "Akbar",
        meaning: "Mughal emperor (1556–1605) known for religious tolerance, including ending the jizya.",
      },
    ],
    videos: topicVids("3-2"),
    resources: topicResources("3-2"),
  },

  // ------------------------------------------------------------------ 3.3
  {
    id: "3-3",
    code: "3.3",
    title: "Empires: Belief Systems",
    summary:
      "Christianity split: the Protestant Reformation broke from the Catholic Church, and the Catholic Reformation answered it. Islam's Sunni–Shi'a divide deepened with the Ottoman–Safavid rivalry. Sikhism grew in India from contact between Hinduism and Islam.",
    notes: [
      h("The Protestant Reformation (1517)"),
      list(
        "Martin Luther, a German monk, criticized the Catholic Church in his 95 Theses (1517), especially the sale of indulgences (payments believed to reduce punishment for sins).",
        "His ideas: salvation by faith alone, the Bible as the only authority, and believers could read scripture themselves (he translated the Bible into German).",
        "The printing press spread his ideas quickly.",
        "Other reformers followed: John Calvin (predestination) and Henry VIII, who broke with the pope and created the Church of England so he could end his marriage.",
        "German princes backed Luther partly to gain independence from the Holy Roman Emperor and the pope. This led to wars of religion, ending with the Thirty Years' War (1618–1648).",
      ),
      h("The Catholic (Counter-) Reformation"),
      list(
        "The Council of Trent (1545–1563) reformed abuses but reaffirmed Catholic teachings.",
        "The Jesuits, a new religious order, founded schools and sent missionaries to Asia, Africa and the Americas.",
        "Result: both Protestant and Catholic reformations led to the growth of Christianity worldwide.",
      ),
      h("The Sunni–Shi'a split widens"),
      list(
        "The split goes back to the 600s, over who should lead Muslims after Muhammad.",
        "The Ottomans were Sunni and the Safavids made Shi'a Islam their state religion. Their political rivalry made the religious divide sharper, with each persecuting the other's followers.",
      ),
      h("Sikhism"),
      list(
        "Founded by Guru Nanak (1469–1539) in the Punjab, in northwest India.",
        "Grew out of interactions between Hinduism and Islam: belief in one God (like Islam), and reincarnation and karma (from Hinduism). It rejected the caste system.",
        "Persecution by later Mughal rulers led Sikhs to develop a strong military tradition.",
      ),
      mistake(
        "Sikhism is not a mix of Christianity and Islam. It developed in South Asia from Hindu–Muslim interactions. On the exam this is an example of a syncretic belief system.",
      ),
    ],
    definitions: [
      {
        term: "Protestant Reformation",
        meaning: "Movement begun by Martin Luther in 1517 that broke from the Roman Catholic Church.",
      },
      {
        term: "Indulgence",
        meaning: "A payment to the Church believed to reduce punishment for sins; sale of these angered Luther.",
      },
      {
        term: "Catholic (Counter-) Reformation",
        meaning: "The Catholic Church's response: the Council of Trent, internal reforms and Jesuit missionaries.",
      },
      {
        term: "Jesuits",
        meaning: "Catholic order founded in 1540 that spread Catholicism through schools and missions worldwide.",
      },
      {
        term: "Sunni and Shi'a",
        meaning: "The two main branches of Islam, divided over leadership after Muhammad; Ottomans Sunni, Safavids Shi'a.",
      },
      {
        term: "Sikhism",
        meaning: "Monotheistic religion founded by Guru Nanak in the Punjab, influenced by Hinduism and Islam.",
      },
    ],
    videos: topicVids("3-3"),
    resources: topicResources("3-3"),
  },

  // ------------------------------------------------------------------ 3.4
  {
    id: "3-4",
    code: "3.4",
    title: "Comparison in Land-Based Empires",
    summary:
      "Pulls the unit together: comparing how land empires expanded and kept power. All used gunpowder, bureaucracies and religion. They differed in how they treated religious minorities and in how they recruited officials and raised money.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: compare the methods by which various empires increased their influence from 1450 to 1750.",
      ),
      h("Similarities"),
      list(
        "Gunpowder weapons drove expansion: Ottoman cannons at Constantinople, Babur's cannons at Panipat, Qing armies in Central Asia.",
        "Bureaucracies managed huge, diverse populations: the devshirme, zamindars, Qing exam officials.",
        "Rulers used religion and monumental architecture to show their legitimacy.",
      ),
      h("Differences"),
      list(
        "Treatment of religious diversity: the Ottoman millet system let religious communities (Christians, Jews) govern their own affairs, and Akbar was tolerant, but the Safavids forced Shi'a Islam and Aurangzeb brought back the jizya.",
        "Recruiting elites: the Ottomans used enslaved converts (devshirme), China used exams, and European monarchs used hereditary nobles.",
        "Raising revenue: tax farming (Ottoman), zamindars (Mughal), taxes paid in silver (Ming and Qing).",
        "Ethnic minority rulers: the Qing (Manchu) and Mughals (Muslim Turco-Mongols) were minorities ruling large majorities of a different culture, so they had to balance their own traditions with those of the people they ruled.",
      ),
      analogy(
        "Running a land empire was like managing a huge, diverse team. Some managers let each department run itself (Ottoman millets), some hired only people with no outside loyalties (devshirme), and some made everyone follow the boss's religion (Safavids).",
      ),
      mistake(
        "A comparison essay needs specific examples from two or more empires. \"All the empires used religion\" is too vague. \"Akbar ended the jizya to win Hindu support, while Safavid shahs forced conversion to Shi'a Islam\" earns credit.",
      ),
    ],
    definitions: [
      {
        term: "Millet system",
        meaning: "Ottoman system letting religious communities (Christians, Jews) run their own legal and religious affairs.",
      },
      {
        term: "Aurangzeb",
        meaning: "Mughal emperor (1658–1707) who reversed Akbar's tolerance and brought back the jizya.",
      },
      {
        term: "Consolidate power",
        meaning: "To make control more secure, for example by building loyal bureaucracies or weakening rival nobles.",
      },
      {
        term: "Legitimize",
        meaning: "To make rule seem rightful and accepted, through religion, tradition, art or law.",
      },
    ],
    videos: topicVids("3-4"),
    resources: topicResources("3-4"),
  },
];

export const unit3ReviewVideos = unitReviewVideos[3];
export const unit3CollegeBoard = collegeBoard(3);
export const unit3Practice = unitPractice(3);
