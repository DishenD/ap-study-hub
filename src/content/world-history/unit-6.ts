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

// AP World History: Modern, Unit 6 — Consequences of Industrialization, c. 1750 to
// c. 1900 (12–15% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit6Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 6.1
  {
    id: "6-1",
    code: "6.1",
    title: "Rationales for Imperialism from 1750 to 1900",
    summary:
      "Industrial powers justified taking colonies with ideas about culture, religion and race: Social Darwinism, nationalism, the \"civilizing mission\" and the wish to convert Indigenous peoples to Christianity.",
    notes: [
      h("What imperialism is"),
      p(
        "Imperialism is one country extending its power over other lands and peoples, by conquest, by colonies, or by economic control. Industrialization gave Europe, the U.S. and Japan the motives (raw materials, markets) and the means (steamships, guns, medicine) to expand. This topic is about how they justified it.",
      ),
      h("The justifications"),
      list(
        "Social Darwinism: a misuse of Darwin's theory of natural selection. It claimed some races and nations were \"fitter\" and destined to rule \"weaker\" ones. Scientists today reject it completely.",
        "Nationalism: colonies brought national prestige and power. Countries competed for them (\"a place in the sun,\" as Germans put it).",
        "The civilizing mission: the claim that Europeans had a duty to bring \"civilization\" (their religion, laws, schools and customs) to peoples they considered backward. Rudyard Kipling's poem \"The White Man's Burden\" (1899) is a famous example. The French called it the mission civilisatrice.",
        "Religious conversion: missionaries aimed to convert Indigenous populations to Christianity, and they often arrived alongside or before colonial rule.",
      ),
      h("The real economic motives"),
      p(
        "Behind the justifications were economic motives covered in 6.4 and 6.5: factories needed raw materials (cotton, rubber, palm oil), and industrial economies needed markets for their goods and places to invest.",
      ),
      mistake(
        "Social Darwinism is not Darwin's science. It's a racist ideology that borrowed Darwin's language to justify imperialism and inequality.",
      ),
    ],
    definitions: [
      {
        term: "Imperialism",
        meaning: "A state extending its rule or control over other territories and peoples.",
      },
      {
        term: "Social Darwinism",
        meaning: "False theory applying \"survival of the fittest\" to races and nations to justify domination.",
      },
      {
        term: "Civilizing mission",
        meaning: "Claim that colonizers had a duty to spread their culture and religion to colonized peoples.",
      },
      {
        term: "\"The White Man's Burden\"",
        meaning: "Kipling's 1899 poem urging the U.S. to colonize the Philippines; a symbol of the civilizing mission.",
      },
      {
        term: "Missionaries",
        meaning: "People sent to spread a religion; Christian missionaries were active across colonial Africa and Asia.",
      },
    ],
    videos: topicVids("6-1"),
    resources: topicResources("6-1"),
  },

  // ------------------------------------------------------------------ 6.2
  {
    id: "6-2",
    code: "6.2",
    title: "State Expansion from 1750 to 1900",
    summary:
      "States took direct control of colonies once run by companies (British India, the Belgian Congo, Dutch Indonesia). Europeans carved up Africa, the U.S. and Japan joined the race for Asia and the Pacific, settler colonies grew, and the U.S., Russia and Japan expanded into neighboring lands.",
    notes: [
      h("From company rule to state rule"),
      list(
        "British India: the British East India Company ruled much of India until the 1857 rebellion. Then the British government took direct control (the British Raj, 1858).",
        "Congo: King Leopold II of Belgium owned the Congo Free State personally and ran it with horrific forced labor to extract rubber. After international outrage, the Belgian government took it over in 1908.",
        "Indonesia: the Dutch government took over from the bankrupt Dutch East India Company (VOC) in 1799.",
      ),
      h("The Scramble for Africa"),
      list(
        "Europeans used both warfare and diplomacy to expand in Africa.",
        "Berlin Conference (1884–1885): European powers set rules for claiming African land. No Africans were present. By 1914, only Ethiopia and Liberia were independent.",
        "Examples: Britain in West Africa (Nigeria, the Gold Coast), Belgium in the Congo, France in West Africa.",
        "Steamships, the Maxim gun (an early machine gun) and quinine (a malaria treatment) made conquest possible.",
      ),
      h("Asia and the Pacific"),
      list(
        "European states, the United States and Japan took territories throughout Asia and the Pacific. France took Indochina, the U.S. took the Philippines and Hawaii in 1898, and Japan took Taiwan in 1895 and Korea in 1910.",
        "Spanish and Portuguese influence declined as the older empires lost most of their colonies.",
      ),
      h("Settler colonies"),
      p(
        "In some places Europeans settled in large numbers and took the land: New Zealand, Australia, South Africa, Algeria. Settlers pushed Indigenous peoples off their land.",
      ),
      h("Land-based expansion"),
      list(
        "United States: westward expansion across North America (\"Manifest Destiny\"), taking Native lands and half of Mexico (1848).",
        "Russia: expanded into Central Asia, Siberia and the Caucasus.",
        "Japan: took Hokkaido (from the Ainu people), the Ryukyu Islands, then Taiwan and Korea.",
      ),
      mistake(
        "Imperialism wasn't only European. The U.S. and Japan were imperial powers too, and the U.S., Russia and Japan also expanded over land into neighboring territories.",
      ),
    ],
    definitions: [
      {
        term: "British Raj",
        meaning: "Direct British government rule of India, 1858–1947, after the East India Company was removed.",
      },
      {
        term: "Congo Free State",
        meaning: "Colony personally owned by King Leopold II (1885–1908), notorious for brutal forced labor.",
      },
      {
        term: "Berlin Conference",
        meaning: "1884–1885 meeting where European powers set rules for dividing Africa.",
      },
      {
        term: "Scramble for Africa",
        meaning: "Rapid European conquest and colonization of Africa, about 1880–1914.",
      },
      {
        term: "Settler colony",
        meaning: "Colony where large numbers of colonizers settled permanently, such as New Zealand.",
      },
      {
        term: "Manifest Destiny",
        meaning: "19th-century U.S. belief that it was destined to expand across North America.",
      },
    ],
    videos: topicVids("6-2"),
    resources: topicResources("6-2"),
  },

  // ------------------------------------------------------------------ 6.3
  {
    id: "6-3",
    code: "6.3",
    title: "Indigenous Responses to State Expansion from 1750 to 1900",
    summary:
      "Colonized peoples resisted in three main ways: direct resistance (the 1857 rebellion in India, Samory Touré, Yaa Asantewaa), building new states on the edges of empires (the Zulu Kingdom, the Sokoto Caliphate, the Cherokee Nation, Balkan states), and religiously inspired rebellions (the Ghost Dance, the Xhosa Cattle-Killing, the Mahdists).",
    notes: [
      h("Direct resistance"),
      list(
        "Túpac Amaru II (Peru, 1780–1781): an Indigenous leader who led a huge rebellion against Spanish rule and forced labor. He was captured and executed.",
        "Indian Rebellion of 1857 (also called the Sepoy Mutiny): Indian soldiers (sepoys) rebelled, sparked by rumors that new rifle cartridges were greased with cow and pig fat, offensive to Hindus and Muslims. The deeper causes were resentment of British rule. Britain crushed it and took direct control of India.",
        "Samory Touré (West Africa, 1880s–1898): built an army with modern rifles and fought the French for nearly 20 years.",
        "Yaa Asantewaa War (1900): Yaa Asantewaa, the Queen Mother of Ejisu, led the Asante against the British after the British demanded the Golden Stool, the sacred symbol of Asante unity.",
      ),
      h("Creating new states"),
      list(
        "Zulu Kingdom (southern Africa, early 1800s): under Shaka, it became a powerful military state. It defeated the British at Isandlwana (1879) but was conquered later that year.",
        "Sokoto Caliphate (modern Nigeria, 1804): an Islamic state founded by Usman dan Fodio through a jihad.",
        "Cherokee Nation: adopted a written constitution and a writing system (Sequoyah's syllabary) to defend its sovereignty, but the U.S. forced its removal on the Trail of Tears (1838).",
        "Balkan states: Greece (1830), Serbia, Romania and Bulgaria broke away from the Ottoman Empire, driven by nationalism.",
      ),
      h("Religiously inspired rebellions"),
      list(
        "Ghost Dance (U.S., 1890): a Native American religious movement promising that dancing would restore the old world and drive away white settlers. U.S. fear of it led to the Wounded Knee Massacre (1890).",
        "Xhosa Cattle-Killing Movement (southern Africa, 1856–1857): a prophet said killing cattle and destroying crops would bring the ancestors back to drive out the British. It led to mass famine.",
        "Mahdist Wars (Sudan, 1881–1899): Muhammad Ahmad, who claimed to be the Mahdi (a redeemer in Islam), led a revolt against Egyptian-British rule and captured Khartoum (1885). Britain reconquered Sudan in 1898.",
      ),
      h("Why resistance grew"),
      p(
        "Growing nationalism and new questions about political authority contributed to anticolonial movements.",
      ),
      mistake(
        "Most resistance movements in this period were defeated by industrial weapons, but they still matter: they show colonized people's agency and fed later nationalist movements (Unit 8).",
      ),
    ],
    definitions: [
      {
        term: "Indian Rebellion of 1857",
        meaning: "Revolt by Indian soldiers and others against the British East India Company; led to direct British rule.",
      },
      {
        term: "Túpac Amaru II",
        meaning: "Indigenous leader of a large rebellion against Spanish rule in Peru (1780–1781).",
      },
      {
        term: "Sokoto Caliphate",
        meaning: "Islamic state founded in 1804 in present-day northern Nigeria.",
      },
      {
        term: "Ghost Dance",
        meaning: "Native American religious movement (1890) that aimed to restore Indigenous ways of life.",
      },
      {
        term: "Xhosa Cattle-Killing Movement",
        meaning: "1856–1857 prophetic movement in southern Africa that led to famine.",
      },
      {
        term: "Mahdist Wars",
        meaning: "Revolt in Sudan (1881–1899) led by a self-proclaimed Mahdi against Egyptian and British rule.",
      },
      {
        term: "Yaa Asantewaa",
        meaning: "Asante Queen Mother who led the 1900 war against the British.",
      },
    ],
    videos: topicVids("6-3"),
    resources: topicResources("6-3"),
  },

  // ------------------------------------------------------------------ 6.4
  {
    id: "6-4",
    code: "6.4",
    title: "Global Economic Development from 1750 to 1900",
    summary:
      "Factories needed raw materials and cities needed food, so export economies grew around the world, each specializing in one or two products: cotton in Egypt, rubber in the Amazon and Congo, palm oil in West Africa, guano in Peru, beef in Argentina, diamonds in South Africa.",
    notes: [
      h("Why export economies grew"),
      list(
        "Industrial factories needed huge amounts of raw materials.",
        "Fast-growing industrial cities needed food.",
        "So regions around the world specialized in extracting natural resources or growing food and industrial crops for export. They used the profits to buy finished goods, often from the same industrial countries.",
      ),
      h("Examples to know"),
      list(
        "Cotton from Egypt (especially during the U.S. Civil War, when American cotton was cut off) and India.",
        "Rubber from the Amazon (Brazil) and the Congo basin, for bicycle and car tires and electrical insulation.",
        "Palm oil from West Africa, for soap and machine lubricants.",
        "Guano (seabird droppings, a fertilizer) from Peru and Chile.",
        "Meat (beef) from Argentina and Uruguay, shipped in new refrigerated steamships.",
        "Diamonds and gold from southern Africa (Kimberley, the Witwatersrand).",
      ),
      h("Effects"),
      list(
        "Export economies depended on one or two products, so a price drop could wreck them.",
        "Profits often went to foreign companies and local elites, not workers.",
        "Labor was often coerced (rubber in the Congo).",
        "Little local industry developed, which created dependence on industrial nations.",
      ),
      analogy(
        "An export economy is like a farm that grows only strawberries to sell to one big store and buys everything else from that store. If strawberry prices crash or the store finds a cheaper supplier, the farm is in trouble.",
      ),
      mistake(
        "Export economies weren't only in colonies. Independent Latin American states (Argentina, Peru, Chile) also became export economies, often with foreign investment.",
      ),
    ],
    definitions: [
      {
        term: "Export economy",
        meaning: "An economy built on producing raw materials or crops for sale to other countries.",
      },
      {
        term: "Cash crop",
        meaning: "A crop grown to sell, such as cotton, rather than to feed the farmer's family.",
      },
      { term: "Guano", meaning: "Seabird droppings used as fertilizer; a major export of Peru and Chile." },
      { term: "Raw materials", meaning: "Natural resources (rubber, cotton, copper) used to make finished goods." },
      {
        term: "Monoculture",
        meaning: "Growing a single crop over a large area, which makes an economy vulnerable.",
      },
    ],
    videos: topicVids("6-4"),
    resources: topicResources("6-4"),
  },

  // ------------------------------------------------------------------ 6.5
  {
    id: "6-5",
    code: "6.5",
    title: "Economic Imperialism from 1750 to 1900",
    summary:
      "Industrial states and their businesses controlled other economies without formal colonies, mainly in Asia and Latin America. Britain and France forced China open through the Opium Wars, British firms built and financed Argentina's ports and railways, and trade in opium, cotton, palm oil and copper was organized to benefit European and American companies.",
    notes: [
      h("What economic imperialism is"),
      p(
        "Economic imperialism is control of another country's economy by foreign states or businesses, without necessarily ruling it as a colony. Industrial states practiced it mainly in Asia and Latin America.",
      ),
      h("China and the Opium Wars"),
      list(
        "Britain bought huge amounts of Chinese tea but had little China wanted, so silver flowed to China.",
        "British merchants smuggled opium grown in British India into China. Addiction spread, and silver flowed out of China.",
        "When Chinese official Lin Zexu destroyed British opium in 1839, Britain went to war. In the First Opium War (1839–1842), Britain's industrial navy won easily.",
        "Treaty of Nanjing (1842): China gave Hong Kong to Britain, opened more ports to trade and paid an indemnity. Later \"unequal treaties\" gave foreigners extraterritoriality (exemption from Chinese law).",
        "The Second Opium War (1856–1860), fought by Britain and France, opened China further. China was divided into foreign \"spheres of influence.\"",
      ),
      h("Latin America"),
      list(
        "British firms helped build the Port of Buenos Aires and Argentina's railways, which carried beef and grain to the port for export to Britain.",
        "Chilean copper and nitrates were largely controlled by British and later American companies.",
        "Latin American countries were politically independent but economically dependent on foreign investment and markets.",
      ),
      h("Commodities that favored the industrial powers"),
      list(
        "Opium from South Asia (and the Middle East) sold in China.",
        "Cotton from South Asia and Egypt sent to British mills.",
        "Palm oil from sub-Saharan Africa sent to Europe.",
        "Copper from Chile.",
        "In each case, merchants and companies in Europe and the U.S. controlled shipping, finance and prices, and so took most of the profit.",
      ),
      mistake(
        "China was never fully colonized, but it was still a victim of imperialism through unequal treaties and spheres of influence. That's economic imperialism.",
      ),
    ],
    definitions: [
      {
        term: "Economic imperialism",
        meaning: "Foreign control of a country's economy through trade, investment and treaties, without formal colonial rule.",
      },
      {
        term: "Opium Wars",
        meaning: "Wars (1839–1842, 1856–1860) in which Britain (and France) forced China to open to trade, including opium.",
      },
      {
        term: "Treaty of Nanjing",
        meaning: "1842 treaty ending the First Opium War; gave Hong Kong to Britain and opened ports.",
      },
      {
        term: "Extraterritoriality",
        meaning: "Foreigners' right to be tried under their own country's laws rather than local law.",
      },
      {
        term: "Sphere of influence",
        meaning: "Area where a foreign power has special economic rights without ruling it directly.",
      },
    ],
    videos: topicVids("6-5"),
    resources: topicResources("6-5"),
  },

  // ------------------------------------------------------------------ 6.6
  {
    id: "6-6",
    code: "6.6",
    title: "Causes of Migration in an Interconnected World",
    summary:
      "Population growth, famine and the search for work pushed millions to move, many to cities. Some chose freely (Irish to the U.S., Italians to Argentina), while others moved under coercion: enslaved people, Chinese and Indian indentured servants, and convicts. Steamships and railroads made moving, and returning home, easier.",
    notes: [
      h("Demographic changes"),
      list(
        "Better food production and improved medical conditions led to fast global population growth, which strained existing ways of living (not enough land to go around).",
        "Push factors: poverty, famine (the Irish Potato Famine, 1845–1852), lack of land, persecution.",
        "Pull factors: jobs in factories, mines, railroads and plantations; land; freedom.",
      ),
      h("Moving to cities, and moving back"),
      list(
        "Steamships and railroads made travel cheaper and faster. Internal and international migrants increasingly moved to cities, driving global urbanization.",
        "The same transportation let many migrants return home, periodically or permanently: Japanese farm workers in the Pacific (Hawaii), Lebanese merchants in the Americas, Italian workers in Argentina (some crossed every season, earning the nickname golondrinas, \"swallows\").",
      ),
      h("Free migration"),
      list(
        "Many people chose to move, usually for work.",
        "Irish to the United States, especially after the famine.",
        "Italians to the U.S., Argentina and Brazil.",
        "British engineers and geologists to South Asia and Africa, to build railways and mines.",
      ),
      h("Coerced and semi-coerced migration"),
      list(
        "Slavery continued (in Brazil until 1888, in Cuba until 1886).",
        "Indentured servitude: after slavery was abolished, plantations recruited Chinese and Indian workers on contracts, usually five years, to work in the Caribbean, Peru, Fiji, Mauritius, South Africa and elsewhere. Conditions could be very harsh.",
        "Convict labor: Britain sent convicts to Australia.",
      ),
      mistake(
        "Indentured servitude is not the same as slavery. It was a contract for a set term and was not inherited, but debt, harsh conditions and deception often made it close to forced labor.",
      ),
    ],
    definitions: [
      {
        term: "Push and pull factors",
        meaning: "Reasons people leave a place (push) and reasons they are drawn to a new one (pull).",
      },
      {
        term: "Irish Potato Famine",
        meaning: "1845–1852 famine caused by potato blight; about a million died and over a million emigrated.",
      },
      {
        term: "Indentured servitude (1800s)",
        meaning: "Contract labor, often by Indian and Chinese workers, for a fixed number of years on plantations abroad.",
      },
      {
        term: "Convict labor",
        meaning: "Prisoners forced to work, such as British convicts transported to Australia.",
      },
      {
        term: "Return migration",
        meaning: "Migrants going back to their home societies, made easier by steamships and railroads.",
      },
    ],
    videos: topicVids("6-6"),
    resources: topicResources("6-6"),
  },

  // ------------------------------------------------------------------ 6.7
  {
    id: "6-7",
    code: "6.7",
    title: "Effects of Migration",
    summary:
      "Most migrants were men, so women at home took on new roles. Migrants built ethnic enclaves (Chinatowns, Little Italys) that carried their culture abroad, and receiving societies often reacted with prejudice and laws like the Chinese Exclusion Act and the White Australia policy.",
    notes: [
      h("Effects on home societies"),
      p(
        "Migrants tended to be young men, so women took on new roles that men had held: running farms and businesses and heading households. Migrants often sent money home (remittances).",
      ),
      h("Ethnic enclaves"),
      list(
        "Migrants often settled together in neighborhoods that kept their language, food, religion and customs. These are ethnic enclaves.",
        "Chinese in Southeast Asia, the Caribbean, South America and North America (the Chinatowns).",
        "Indians in East and Southern Africa, the Caribbean and Southeast Asia (in Fiji and Trinidad, Indians became a large share of the population).",
        "Irish in North America; Italians in North and South America (Buenos Aires, New York).",
      ),
      h("Hostility and regulation"),
      list(
        "Receiving societies didn't always welcome immigrants. There was ethnic and racial prejudice, and states tried to regulate the flow of people.",
        "Chinese Exclusion Act (U.S., 1882): banned Chinese laborers from immigrating. It was the first U.S. law to ban immigration by a specific ethnic group.",
        "White Australia policy (from 1901): restricted non-European immigration to Australia.",
        "Irish and Italian Catholics also faced discrimination in the largely Protestant U.S.",
      ),
      analogy(
        "An ethnic enclave is like the table where new kids from the same old school sit together in the cafeteria. It's a comfortable home base in a new place, even if it makes other students see them as outsiders.",
      ),
      mistake(
        "Don't forget the effect on home societies. The CED specifically mentions women taking on new roles where male migrants had left.",
      ),
    ],
    definitions: [
      {
        term: "Ethnic enclave",
        meaning: "Neighborhood where migrants from one place live together and keep their culture.",
      },
      {
        term: "Chinese Exclusion Act",
        meaning: "1882 U.S. law banning Chinese laborers from immigrating.",
      },
      {
        term: "White Australia policy",
        meaning: "Policies (from 1901) limiting non-European immigration to Australia.",
      },
      {
        term: "Remittances",
        meaning: "Money migrants send back to their families in their home country.",
      },
      {
        term: "Nativism",
        meaning: "Hostility to immigrants and favoring of native-born people.",
      },
    ],
    videos: topicVids("6-7"),
    resources: topicResources("6-7"),
  },

  // ------------------------------------------------------------------ 6.8
  {
    id: "6-8",
    code: "6.8",
    title: "Causation in the Imperial Age",
    summary:
      "Pulls the unit together: how industrialization caused imperialism, export economies and mass migration, and how those in turn changed societies across the world.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain the relative significance of the effects of imperialism from 1750 to 1900. That means causation reasoning: tracing causes and effects and deciding which mattered most.",
      ),
      h("The causal chain"),
      list(
        "Industrialization created demand for raw materials and markets, and gave states steamships, railroads, machine guns and medicine.",
        "So imperialism expanded: colonies in Africa and Asia, and economic imperialism in China and Latin America, justified by Social Darwinism and the civilizing mission.",
        "Export economies grew in colonies and Latin America, dependent on one or two products.",
        "Labor demand and population growth caused mass migration, both free and coerced.",
        "Resistance followed, and nationalism grew among colonized peoples, setting up Unit 8's decolonization.",
      ),
      h("Effects to weigh"),
      list(
        "Economic: wealth flowed to industrial powers, and colonies became dependent.",
        "Political: borders drawn by Europeans (the Berlin Conference) later caused conflicts.",
        "Social: racial hierarchies, ethnic enclaves, new roles for women in migrants' home societies.",
        "Environmental: plantations, mining and deforestation.",
      ),
      h("A thesis that would earn the point"),
      p(
        "\"From 1750 to 1900, industrialization caused European imperialism in Africa because factories needed raw materials such as rubber and palm oil, and new technologies such as steamships and quinine made conquest of the interior possible. The most significant effect was the creation of export economies that left colonies economically dependent long after independence.\"",
      ),
      mistake(
        "A causation essay must explain how and why one thing led to another, not just list causes. Use words like \"because,\" \"which led to\" and \"as a result.\"",
      ),
    ],
    definitions: [
      {
        term: "Causation",
        meaning: "Historical reasoning that explains how and why events led to other events.",
      },
      {
        term: "Relative significance",
        meaning: "Which cause or effect mattered most, and why.",
      },
      {
        term: "Economic dependence",
        meaning: "When a country relies on selling raw materials to, and buying goods from, more powerful economies.",
      },
    ],
    videos: topicVids("6-8", [essayVideo("leq")]),
    resources: topicResources("6-8"),
  },
];

export const unit6ReviewVideos = unitReviewVideos[6];
export const unit6CollegeBoard = collegeBoard(6);
export const unit6Practice = unitPractice(6);
