import type { Lesson } from "@/lib/types";
import {
  analogy,
  collegeBoard,
  essayVideo,
  h,
  list,
  mistake,
  p,
  topicResources,
  topicVids,
  unitPractice,
} from "./helpers";
import { unitReviewVideos } from "./videos";

// AP World History: Modern, Unit 4 — Transoceanic Interconnections, c. 1450 to
// c. 1750 (12–15% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit4Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 4.1
  {
    id: "4-1",
    code: "4.1",
    title: "Technological Innovations from 1450 to 1750",
    summary:
      "Europeans could sail across oceans because they combined borrowed knowledge (the compass, the lateen sail and astronomy from Asia and the Islamic world) with new ship designs (caravel, carrack, fluyt) and a better grasp of winds and currents.",
    notes: [
      h("Borrowed knowledge"),
      p(
        "Most of the tools that made European voyages possible came from other cultures. Knowledge from the Classical (Greek and Roman), Islamic and Asian worlds spread to Europe and was improved there.",
      ),
      list(
        "Magnetic compass: from China, by way of the Indian Ocean and the Mediterranean.",
        "Astrolabe: an ancient Greek invention refined by Muslim scholars; used to find latitude. Portuguese sailors used a simpler mariner's astrolabe.",
        "Lateen sail: a triangular sail used on Arab dhows in the Indian Ocean. It let ships sail against the wind.",
        "Astronomical charts and better maps, building on Islamic and Greek astronomy and geography.",
      ),
      h("New ship designs"),
      list(
        "Caravel (Portuguese): small, fast and maneuverable, with lateen sails. Good for exploring coasts and sailing into the wind.",
        "Carrack: larger, with several masts, able to carry big cargoes and supplies for long ocean voyages (Columbus's Santa María was a carrack).",
        "Fluyt (Dutch, about 1600): a cargo ship that held a lot and needed a small crew, which made Dutch shipping cheap and helped the Dutch dominate trade.",
      ),
      h("Understanding wind and current patterns"),
      p(
        "Portuguese sailors learned to swing far out into the Atlantic to catch winds that would carry them around Africa or back home. Knowing the trade winds, westerlies and ocean currents made regular round trips across oceans possible.",
      ),
      analogy(
        "European explorers were like a team that wins by combining other people's inventions: China's compass, the Arabs' sail and the Greeks' astronomy, plus their own ship designs. The innovation was in the combination.",
      ),
      mistake(
        "Don't say Europe invented the compass or the astrolabe. The exam stresses that European maritime technology grew out of cross-cultural exchange.",
      ),
    ],
    definitions: [
      { term: "Caravel", meaning: "Small, fast Portuguese ship with lateen sails, used for exploration." },
      { term: "Carrack", meaning: "Large, multi-masted ship for long ocean voyages and big cargoes." },
      { term: "Fluyt", meaning: "Dutch cargo ship with a large hold and small crew; made shipping cheaper." },
      {
        term: "Lateen sail",
        meaning: "Triangular sail from the Indian Ocean world that let ships sail against the wind.",
      },
      {
        term: "Magnetic compass",
        meaning: "Navigational tool from China that shows direction using a magnetized needle.",
      },
      {
        term: "Astrolabe",
        meaning: "Instrument for finding latitude from the sun or stars; refined by Muslim scholars.",
      },
    ],
    videos: topicVids("4-1"),
    resources: topicResources("4-1"),
  },

  // ------------------------------------------------------------------ 4.2
  {
    id: "4-2",
    code: "4.2",
    title: "Exploration: Causes and Events from 1450 to 1750",
    summary:
      "States sponsored exploration to get rich, spread Christianity and beat their rivals. Portugal sailed around Africa and built a trading-post empire, Spain backed Columbus and Magellan, and England, France and the Netherlands crossed the North Atlantic looking for another route to Asia.",
    notes: [
      h("Why explore? Gold, God and glory"),
      list(
        "Gold (economic): get direct access to Asian spices and silks, and cut out the Ottoman and Venetian middlemen who controlled the routes and raised prices.",
        "God (religious): spread Christianity, and continue the crusading spirit after the Reconquista of Spain (1492).",
        "Glory (political): monarchs competed for power, land and prestige.",
        "Exploration was state-supported: kings and queens paid for or licensed voyages because they expected a share of the profits.",
      ),
      h("Portugal: around Africa to Asia"),
      list(
        "Prince Henry the Navigator (early 1400s) sponsored voyages down the African coast and supported navigation and shipbuilding.",
        "Bartolomeu Dias rounded the Cape of Good Hope in 1488, and Vasco da Gama reached India in 1498.",
        "Portugal built a trading-post empire: forts and trading posts (Elmina, Goa, Malacca, Macau) instead of large territories. It used armed trade, forcing ships to buy passes (cartaz) to sail in the Indian Ocean.",
      ),
      h("Spain: across the Atlantic and the Pacific"),
      list(
        "Ferdinand and Isabella sponsored Christopher Columbus, who reached the Caribbean in 1492 while trying to reach Asia by sailing west.",
        "Treaty of Tordesillas (1494): the pope helped divide newly found lands between Spain and Portugal (Brazil went to Portugal).",
        "Ferdinand Magellan's expedition (1519–1522) was the first to sail around the world. Spain later took the Philippines.",
      ),
      h("England, France and the Netherlands"),
      list(
        "They sent northern Atlantic crossings, often searching for a Northwest Passage to Asia: John Cabot (England, 1497), Jacques Cartier (France, 1530s), Henry Hudson (for the Dutch and English, 1609–1611).",
        "They found no passage but claimed land in North America for fur, fish and colonies.",
      ),
      mistake(
        "Columbus wasn't trying to prove the Earth was round. Educated Europeans already knew that. He was trying to reach Asia's riches by a western route, and he badly underestimated the distance.",
      ),
    ],
    definitions: [
      {
        term: "Prince Henry the Navigator",
        meaning: "Portuguese prince who sponsored voyages down the African coast and supported navigation.",
      },
      { term: "Vasco da Gama", meaning: "Portuguese explorer who reached India by sailing around Africa in 1498." },
      {
        term: "Trading-post empire",
        meaning: "Empire built on a network of fortified trading posts rather than large territories (Portugal).",
      },
      {
        term: "Christopher Columbus",
        meaning: "Explorer sponsored by Spain who reached the Americas in 1492 while seeking Asia.",
      },
      {
        term: "Treaty of Tordesillas",
        meaning: "1494 agreement dividing newly encountered lands between Spain and Portugal.",
      },
      {
        term: "Northwest Passage",
        meaning: "Hoped-for sea route through North America to Asia; sought by English, French and Dutch explorers.",
      },
    ],
    videos: topicVids("4-2"),
    resources: topicResources("4-2"),
  },

  // ------------------------------------------------------------------ 4.3
  {
    id: "4-3",
    code: "4.3",
    title: "Columbian Exchange",
    summary:
      "Contact between the hemispheres moved plants, animals, people and diseases both ways. Smallpox and other Afro-Eurasian diseases killed most Indigenous Americans, while American crops like potatoes and maize fed population growth in Europe, Asia and Africa.",
    notes: [
      h("Diseases: the deadliest part"),
      list(
        "Smallpox, measles and malaria were common (endemic) in Afro-Eurasia, so many people there had some immunity. Indigenous Americans had none.",
        "Disease vectors (carriers) also crossed by accident: mosquitoes, which spread malaria and yellow fever, and rats.",
        "Result: epidemics killed most of the Indigenous population in many areas, by most estimates up to 90 percent within about a century. This made conquest easier and created a labor shortage that Europeans filled with enslaved Africans.",
      ),
      h("From the Americas to Afro-Eurasia"),
      list(
        "Foods: potatoes, maize (corn), cassava (manioc), tomatoes, peppers, cacao.",
        "These became staple crops. Potatoes spread across Europe, maize and sweet potatoes in China, cassava and maize in Africa.",
        "Populations in Afro-Eurasia benefited from more varied and reliable food, which helped them grow.",
        "Tobacco also spread widely.",
      ),
      h("From Afro-Eurasia to the Americas"),
      list(
        "Europeans brought domesticated animals (horses, pigs, cattle), fruit trees, grains (wheat) and sugarcane.",
        "Enslaved Africans brought foods such as okra and rice, and knowledge of how to grow rice.",
        "Horses transformed life on the North American plains, where peoples like the Lakota became mounted buffalo hunters.",
        "Cattle and pigs changed landscapes, and plantations cleared forests.",
      ),
      h("Cash crops and coerced labor"),
      p(
        "Cash crops (sugar, tobacco, cotton) were grown on plantations in the Americas, mostly with coerced labor, and exported mainly to Europe and the Middle East. Sugar was the biggest driver of the Atlantic slave trade.",
      ),
      mistake(
        "Most Indigenous deaths were caused by disease, not by battles. The disease spread was unintentional, though conquest, forced labor and violence made it worse.",
      ),
    ],
    definitions: [
      {
        term: "Columbian Exchange",
        meaning: "The transfer of plants, animals, diseases and people between the Eastern and Western Hemispheres after 1492.",
      },
      { term: "Smallpox", meaning: "Afro-Eurasian disease that killed huge numbers of Indigenous Americans." },
      { term: "Disease vector", meaning: "An animal (like a mosquito or rat) that carries and spreads a disease." },
      { term: "Staple crop", meaning: "A main food that a population depends on, like potatoes or maize." },
      { term: "Cash crop", meaning: "A crop grown to sell for profit, like sugar, tobacco or cotton." },
      {
        term: "Endemic disease",
        meaning: "A disease regularly found in a population, so people there often build some immunity.",
      },
    ],
    videos: topicVids("4-3"),
    resources: topicResources("4-3"),
  },

  // ------------------------------------------------------------------ 4.4
  {
    id: "4-4",
    code: "4.4",
    title: "Maritime Empires Established",
    summary:
      "Portugal, Spain, the Dutch, France and Britain built sea-based empires. Some Asian states (Ming China, Tokugawa Japan) restricted European trade, African states like Asante and Kongo grew by trading with Europeans, and colonial economies in the Americas relied on old and new forms of forced labor.",
    notes: [
      h("Who built maritime empires, and why"),
      list(
        "Political, religious and economic rivalries drove the Portuguese, Spanish, Dutch, French and British to build empires overseas.",
        "Europeans set up trading posts in Africa and Asia that made rulers and merchants rich: the Portuguese at Goa and Macau, the Dutch at Batavia (Jakarta) and Cape Town.",
        "Spain conquered the Aztec (Cortés, 1521) and Inca (Pizarro, 1533) empires with help from disease, Indigenous allies, steel weapons and horses.",
      ),
      h("Asian responses: limiting European influence"),
      list(
        "Ming China restricted foreign trade at times (the haijin sea ban), and the Qing later limited European trade to one port (Canton) in 1757.",
        "Tokugawa Japan expelled most Europeans and banned Christianity. Only the Dutch (and Chinese) could trade, at Dejima, an island in Nagasaki harbor.",
        "Despite the Europeans, existing Indian Ocean trade kept flourishing. Asian merchants (Swahili Arabs, Omanis, Gujaratis, Javanese) still carried most intra-Asian trade.",
      ),
      h("African states that grew from trade"),
      list(
        "Asante Empire (West Africa, from about 1700): grew powerful by trading gold and enslaved people to Europeans for guns.",
        "Kingdom of Kongo (Central Africa): its king Afonso I converted to Christianity and traded with Portugal, but he complained in letters that the slave trade was destroying his kingdom.",
      ),
      h("Labor systems in the Americas"),
      list(
        "Mit'a (adapted): the Spanish reused the Inca labor draft to force Indigenous men to work in the silver mines of Potosí.",
        "Encomienda: the Spanish crown gave settlers the right to demand labor and tribute from Indigenous people, in theory in exchange for protecting them and teaching them Christianity. It led to terrible abuse.",
        "Hacienda: large estates that raised crops and livestock, often using Indigenous workers tied to the land by debt.",
        "Chattel slavery: enslaved Africans were treated as property for life, and their children were born enslaved. This was the main labor system on Caribbean and Brazilian sugar plantations.",
        "Indentured servitude: Europeans worked for a fixed number of years in exchange for passage to the Americas.",
      ),
      mistake(
        "Chattel slavery in the Americas was different from most earlier slavery: it was race-based, permanent and inherited, and it treated people as property.",
      ),
    ],
    definitions: [
      {
        term: "Encomienda",
        meaning: "Spanish grant giving colonists the right to Indigenous labor and tribute.",
      },
      { term: "Hacienda", meaning: "Large Spanish colonial estate producing crops and livestock for profit." },
      {
        term: "Chattel slavery",
        meaning: "Enslaved people treated as property for life, with slavery passed to their children.",
      },
      {
        term: "Indentured servitude",
        meaning: "Working for a set number of years to pay off the cost of passage.",
      },
      {
        term: "Tokugawa Japan's restrictions (sakoku)",
        meaning: "Policies that expelled most Europeans, banned Christianity and limited trade to the Dutch at Dejima.",
      },
      {
        term: "Asante and Kongo",
        meaning: "African states that grew influential through trade with Europeans (gold, guns, enslaved people).",
      },
    ],
    videos: topicVids("4-4"),
    resources: topicResources("4-4"),
  },

  // ------------------------------------------------------------------ 4.5
  {
    id: "4-5",
    code: "4.5",
    title: "Maritime Empires Maintained and Developed",
    summary:
      "European states ran their empires on mercantilism, using joint-stock companies like the Dutch and British East India Companies. American silver flowed to Europe and China and linked the first truly global economy, and the Atlantic system moved goods and enslaved people.",
    notes: [
      h("Mercantilism"),
      list(
        "Mercantilism is the idea that the world's wealth is limited, so a nation gets rich by exporting more than it imports and piling up gold and silver.",
        "Colonies existed to supply raw materials cheaply and to buy the mother country's manufactured goods. Laws often banned colonies from trading with rival empires.",
        "Economic competition led to wars between states, such as the Anglo-Dutch Wars and Muslim–European rivalry in the Indian Ocean.",
      ),
      h("Joint-stock companies"),
      list(
        "A joint-stock company sold shares to many investors, so the risks and profits of expensive voyages were shared.",
        "The British East India Company (1600) and the Dutch East India Company (VOC, 1602) were given monopolies by their governments, could raise armies and make treaties, and acted almost like states.",
        "Rulers used these chartered companies to compete in global trade without paying for everything themselves.",
      ),
      h("Silver: the first global currency"),
      list(
        "Spain mined huge amounts of silver at Potosí (in present-day Bolivia) and in Mexico, using mit'a and other forced labor.",
        "Much of it went to China, which demanded silver for taxes and for its goods (silk, porcelain, tea). The Manila galleons carried silver across the Pacific from Acapulco to Manila.",
        "Europeans used American silver to buy Asian goods for Atlantic markets. So much silver caused inflation in Spain and later in China.",
      ),
      h("The Atlantic system"),
      list(
        "Goods, wealth and labor moved around the Atlantic: manufactured goods to Africa, enslaved Africans to the Americas (the Middle Passage), and sugar, tobacco, cotton and silver to Europe. This is often called the triangular trade.",
        "About 12.5 million Africans were forced onto ships across the Atlantic, and about 10.7 million survived the voyage (Slave Voyages database estimates).",
      ),
      h("Peasant and artisan labor grows"),
      p(
        "Demand for food and consumer goods rose, so peasant and artisan work intensified: wool and linen in Western Europe, cotton textiles in India, silk in China.",
      ),
      analogy(
        "A joint-stock company worked like many people chipping in to buy a lottery ticket. One ship might sink, but spread over many investors and many voyages, the profits usually outweighed the losses.",
      ),
      mistake(
        "Mercantilism is not capitalism. Under mercantilism the state controls trade to build national wealth. Capitalism (Adam Smith, Unit 5) argues for free markets.",
      ),
    ],
    definitions: [
      {
        term: "Mercantilism",
        meaning: "Economic policy: build national wealth by exporting more than you import and using colonies for raw materials.",
      },
      {
        term: "Joint-stock company",
        meaning: "Business owned by many shareholders who share risks and profits (VOC, British East India Company).",
      },
      {
        term: "Dutch East India Company (VOC)",
        meaning: "Dutch joint-stock company (1602) with a trade monopoly in Asia and power to wage war.",
      },
      { term: "Potosí", meaning: "Huge silver mine in the Andes worked by forced Indigenous labor." },
      {
        term: "Manila galleons",
        meaning: "Spanish ships carrying American silver from Acapulco to Manila to buy Chinese goods.",
      },
      {
        term: "Middle Passage",
        meaning: "The forced voyage of enslaved Africans across the Atlantic to the Americas.",
      },
    ],
    videos: topicVids("4-5"),
    resources: topicResources("4-5"),
  },

  // ------------------------------------------------------------------ 4.6
  {
    id: "4-6",
    code: "4.6",
    title: "Internal and External Challenges to State Power",
    summary:
      "As states grew stronger and more centralized, people pushed back: nobles (the Fronde), Cossacks, Indigenous peoples (the Pueblo Revolt, Metacom's War), the Marathas against the Mughals, Queen Nzinga against Portugal, and enslaved people who escaped and formed Maroon societies.",
    notes: [
      h("Why resistance grew"),
      p(
        "State expansion and centralization meant higher taxes, more control and the loss of local power. This produced resistance from many social, political and economic groups.",
      ),
      h("Resistance to European colonizers"),
      list(
        "Pueblo Revolt (1680): Pueblo peoples in New Mexico rose against Spanish rule and forced conversion, driving the Spanish out for about 12 years.",
        "Metacom's War, also called King Philip's War (1675–1676): Wampanoag leader Metacom led an alliance against English colonists in New England. The war was devastating, and the colonists won.",
        "Queen Nzinga (Ana Nzinga), ruler of Ndongo and Matamba in Central Africa, resisted Portuguese expansion and slave raiding for decades through war and diplomacy.",
      ),
      h("Resistance inside states"),
      list(
        "The Fronde (1648–1653): French nobles and others revolted against royal taxes and growing royal power. It failed, and the young Louis XIV became determined to control the nobility.",
        "Cossack revolts in Russia (such as Stenka Razin's, 1670–1671): peasants and Cossacks rebelled against serfdom and the tsar's officials.",
        "The Marathas, Hindu warriors in western India, fought the Mughals, especially after Aurangzeb's harsh religious policies, and weakened the empire.",
      ),
      h("Resistance by enslaved people"),
      list(
        "Maroon societies: communities of people who had escaped slavery, in the mountains and forests of the Caribbean (Jamaica) and Brazil (Palmares, which lasted most of the 1600s).",
        "In North America, enslaved people resisted through work slowdowns, running away and revolts (for example the Stono Rebellion, 1739).",
      ),
      mistake(
        "Resistance usually failed in the short run, but it still matters for AP. It shows that state power was contested, and it shaped later policies (Louis XIV's control of nobles after the Fronde, for example).",
      ),
    ],
    definitions: [
      { term: "Pueblo Revolt", meaning: "1680 uprising that drove the Spanish out of New Mexico for about 12 years." },
      { term: "Fronde", meaning: "Revolts in France (1648–1653) by nobles and others against growing royal power." },
      {
        term: "Queen Nzinga",
        meaning: "Ruler of Ndongo and Matamba who resisted Portuguese colonization and slave raiding.",
      },
      {
        term: "Maroon societies",
        meaning: "Communities formed by people who escaped slavery, such as Palmares in Brazil.",
      },
      { term: "Marathas", meaning: "Hindu warrior state in western India that fought and weakened the Mughals." },
      {
        term: "Metacom's War",
        meaning: "War (1675–1676) between an alliance of Native peoples and English colonists in New England.",
      },
    ],
    videos: topicVids("4-6"),
    resources: topicResources("4-6"),
  },

  // ------------------------------------------------------------------ 4.7
  {
    id: "4-7",
    code: "4.7",
    title: "Changing Social Hierarchies from 1450 to 1750",
    summary:
      "Empires handled diversity in different ways. The Ottomans and Mughals often accommodated it, while Spain expelled its Jews and the Qing restricted Han Chinese. New elites rose, like the casta system in the Americas, and old elites (nobles, boyars, timar holders) fought to keep their power.",
    notes: [
      h("Accommodating or suppressing diversity"),
      list(
        "Accommodation: the Ottomans let religious communities self-govern (millets) and welcomed Jews expelled from Spain in 1492. Akbar's Mughal state used Hindu officials and soldiers.",
        "Suppression: Spain and Portugal expelled Jews, and Muslims later. The Qing made Han Chinese men wear the queue (the Manchu hairstyle) and barred Han–Manchu intermarriage.",
        "The status of women varied by class. In the Ottoman Empire, women of the sultan's household (like the sultan's mother) could have political influence, while poorer women worked in farming and crafts.",
      ),
      h("New elites"),
      list(
        "In China, the Manchus became a new ruling elite after 1644, sharing offices with Han scholar-officials.",
        "In Spanish America, the casta system ranked people by ancestry: peninsulares (born in Spain) at the top, then creoles (Spanish ancestry, born in the Americas), then mestizos (mixed European and Indigenous) and mulattoes (mixed European and African), then Indigenous people, with enslaved Africans at the bottom.",
      ),
      h("Old elites under pressure"),
      list(
        "Ottoman timar holders (cavalry who were given land revenue) lost importance as the gunpowder-armed Janissaries became more important.",
        "Russian boyars (old nobles) were weakened by tsars such as Peter the Great, who forced them to serve the state and adopt Western dress.",
        "European nobles lost independence as monarchs centralized power (Louis XIV at Versailles), but they kept their social privileges.",
      ),
      analogy(
        "The casta system worked like a ladder where your place depended on where you and your parents were born. Even rich creoles could never climb to the top rung, which was reserved for people born in Spain. That resentment helped cause the Latin American revolutions in Unit 5.",
      ),
      mistake(
        "Creoles had Spanish ancestry but were born in the Americas. Peninsulares were born in Spain. Questions often turn on this difference.",
      ),
    ],
    definitions: [
      {
        term: "Casta system",
        meaning: "Spanish colonial social hierarchy based on ancestry and birthplace.",
      },
      { term: "Peninsulares", meaning: "People born in Spain or Portugal; held the top positions in the colonies." },
      { term: "Creoles", meaning: "People of European ancestry born in the Americas; second rank in the casta system." },
      { term: "Mestizos", meaning: "People of mixed European and Indigenous ancestry." },
      { term: "Boyars", meaning: "Russian nobles whose power the tsars worked to reduce." },
      { term: "Queue", meaning: "Manchu hairstyle the Qing required of Han Chinese men as a sign of submission." },
    ],
    videos: topicVids("4-7"),
    resources: topicResources("4-7"),
  },

  // ------------------------------------------------------------------ 4.8
  {
    id: "4-8",
    code: "4.8",
    title: "Continuity and Change from 1450 to 1750",
    summary:
      "Pulls the unit together: how new global trade changed societies, and what stayed the same. Trade became truly global and labor systems were transformed, but most people still farmed, and old hierarchies and Indian Ocean trade continued.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain how economic developments from 1450 to 1750 affected social structures over time. This is continuity and change over time (CCOT) reasoning: say what changed, what stayed the same, and why.",
      ),
      h("Changes"),
      list(
        "For the first time, trade linked every inhabited continent. Silver from the Americas ended up in China.",
        "The Atlantic slave trade grew enormously, creating large African diaspora populations in the Americas.",
        "New elites and new hierarchies: the casta system, joint-stock company merchants, the Qing.",
        "Indigenous American populations collapsed, and American crops fed population growth elsewhere.",
      ),
      h("Continuities"),
      list(
        "Most people still lived by farming, and peasant labor intensified rather than disappeared.",
        "Asian merchants kept running much of Indian Ocean trade, and Chinese goods remained in high demand.",
        "Coerced labor continued (serfdom in Russia, mit'a), even as new forms appeared.",
        "Land-based empires (Ottoman, Mughal, Qing) remained strong for most of the period.",
      ),
      h("A CCOT thesis that would earn the point"),
      p(
        "\"From 1450 to 1750, the growth of transoceanic trade changed labor systems in the Americas by spreading chattel slavery and the encomienda, but agriculture remained the basis of most economies, and older coerced-labor systems like the Inca mit'a continued in new forms under Spanish rule.\"",
      ),
      mistake(
        "A CCOT essay must explain both a change and a continuity, and why. Listing changes alone won't earn the reasoning point.",
      ),
    ],
    definitions: [
      {
        term: "Continuity and change over time (CCOT)",
        meaning: "Historical reasoning that explains what changed, what stayed the same, and why.",
      },
      {
        term: "Global economy",
        meaning: "Trade networks that link all inhabited continents, as American silver did after 1571.",
      },
      {
        term: "African diaspora",
        meaning: "Communities of people of African descent outside Africa, created largely by the Atlantic slave trade.",
      },
    ],
    videos: topicVids("4-8", [essayVideo("leq")]),
    resources: topicResources("4-8"),
  },
];

export const unit4ReviewVideos = unitReviewVideos[4];
export const unit4CollegeBoard = collegeBoard(4);
export const unit4Practice = unitPractice(4);
