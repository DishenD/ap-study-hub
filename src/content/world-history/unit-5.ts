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

// AP World History: Modern, Unit 5 — Revolutions, c. 1750 to c. 1900
// (12–15% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit5Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 5.1
  {
    id: "5-1",
    code: "5.1",
    title: "The Enlightenment",
    summary:
      "Enlightenment thinkers used reason to question tradition, religion's role in public life and the power of kings. Their ideas (natural rights, the social contract) inspired revolutions and reform movements: abolition, the end of serfdom, and early feminism.",
    notes: [
      h("New ways of thinking"),
      list(
        "The Scientific Revolution (1500s–1600s: Copernicus, Galileo, Newton) showed that observation and reason could explain nature. Enlightenment thinkers applied the same empiricist approach (relying on evidence and experience) to society and government.",
        "They emphasized reason over tradition and questioned the role of religion in public life. Some, like Voltaire, attacked the power of the Church and supported religious toleration.",
      ),
      h("Key political ideas"),
      list(
        "John Locke (England): people have natural rights to life, liberty and property, and government exists to protect them. If it fails, the people may replace it.",
        "Social contract: government gets its power from the consent of the governed (Locke, Rousseau). Jean-Jacques Rousseau stressed the \"general will\" of the people.",
        "Montesquieu: separation of powers (legislative, executive, judicial) to prevent tyranny.",
        "Voltaire: freedom of speech and religion.",
        "Adam Smith: free markets (laissez-faire), covered in 5.7.",
      ),
      h("Effects: reform movements expand rights"),
      list(
        "Enlightenment ideas, along with religious ideals (for example Quakers and evangelical Christians), fueled reform movements.",
        "Abolition of slavery: Britain banned the slave trade (1807) and slavery in its empire (1833). Slavery ended in the U.S. (1865) and Brazil (1888).",
        "End of serfdom: Russia emancipated its serfs in 1861.",
        "Expanded suffrage (voting rights), first for more men.",
        "Early feminism: Mary Wollstonecraft (A Vindication of the Rights of Woman, 1792), Olympe de Gouges (Declaration of the Rights of Woman and of the Female Citizen, 1791), and the Seneca Falls Convention (1848), organized by Elizabeth Cady Stanton and Lucretia Mott.",
      ),
      mistake(
        "Enlightenment thinkers didn't apply their ideas to everyone at first. Many limited \"rights\" to property-owning men. Women, enslaved people and colonized peoples then used the same ideas to demand their own rights.",
      ),
    ],
    definitions: [
      {
        term: "Enlightenment",
        meaning: "18th-century movement that used reason to question tradition and argue for natural rights and limited government.",
      },
      { term: "Natural rights", meaning: "Rights every person is born with, such as life, liberty and property (Locke)." },
      {
        term: "Social contract",
        meaning: "The idea that government gets its authority from the consent of the people it governs.",
      },
      {
        term: "Empiricism",
        meaning: "Gaining knowledge through observation and experience rather than tradition or authority.",
      },
      { term: "Abolition", meaning: "The movement to end the slave trade and slavery." },
      { term: "Suffrage", meaning: "The right to vote." },
      {
        term: "Mary Wollstonecraft",
        meaning: "English writer who argued for women's education and equality (1792).",
      },
    ],
    videos: topicVids("5-1"),
    resources: topicResources("5-1"),
  },

  // ------------------------------------------------------------------ 5.2
  {
    id: "5-2",
    code: "5.2",
    title: "Nationalism and Revolutions in the Period from 1750 to 1900",
    summary:
      "Enlightenment ideas and nationalism sparked revolutions. The American, French, Haitian and Latin American revolutions created new states, and nationalists unified Italy and Germany or demanded liberation in places like the Philippines and New Zealand.",
    notes: [
      h("Nationalism"),
      p(
        "Nationalism is a sense of belonging to a nation, a people who share a language, religion, customs and territory. Nationalists wanted the nation and the state to match. Governments sometimes used nationalism to unite people, and nationalists sometimes challenged borders or sought to unify fragmented regions.",
      ),
      h("The Atlantic revolutions"),
      list(
        "American Revolution (1775–1783): colonists rejected British taxation without representation. The Declaration of Independence (1776) used Locke's ideas. The United States became a republic and a model for later revolutions.",
        "French Revolution (1789–1799): caused by debt, unfair taxes on the Third Estate (commoners) and Enlightenment ideas. The Declaration of the Rights of Man and of the Citizen (1789) proclaimed liberty and equality. It became radical (the king was executed, the Reign of Terror) and ended with Napoleon taking power, but it spread revolutionary ideas across Europe.",
        "Haitian Revolution (1791–1804): the only successful large-scale revolt of enslaved people. Led by Toussaint L'Ouverture and later Jean-Jacques Dessalines, it created the first Black republic and ended slavery there. It terrified slaveholders across the Americas.",
        "Latin American revolutions (1810s–1820s): creoles, resentful of peninsulares and inspired by Enlightenment ideas, led them when Napoleon's invasion weakened Spain. Simón Bolívar (his \"Letter from Jamaica,\" 1815) and José de San Martín led independence movements. Brazil gained independence peacefully (1822). Most new states kept the social hierarchy, with creoles on top.",
      ),
      h("Nationalist unification and liberation"),
      list(
        "Italy unified by 1861–1870 (Cavour, Garibaldi). Germany unified in 1871 under Prussia's Otto von Bismarck through \"blood and iron\" (wars).",
        "The Propaganda Movement (Philippines, 1880s): Filipino writers like José Rizal called for reform of Spanish rule.",
        "Maori nationalism and the New Zealand Wars: the Maori resisted British settlers' takeover of their land.",
        "Puerto Rico: the poet Lola Rodríguez de Tió wrote for independence from Spain.",
      ),
      h("New ideologies"),
      p(
        "Discontent with monarchy and empire encouraged democracy and 19th-century liberalism, the belief in individual rights, constitutions, elected government and free markets.",
      ),
      mistake(
        "The Haitian Revolution is the only one of the Atlantic revolutions that ended slavery and overturned the racial hierarchy. In the American and Latin American revolutions, the elites who led them stayed on top.",
      ),
    ],
    definitions: [
      {
        term: "Nationalism",
        meaning: "Loyalty to a nation of people who share language, culture and territory; the belief they should have their own state.",
      },
      {
        term: "Declaration of the Rights of Man and of the Citizen",
        meaning: "French Revolutionary document (1789) proclaiming natural rights and popular sovereignty.",
      },
      {
        term: "Haitian Revolution",
        meaning: "Revolt by enslaved people (1791–1804) that created independent Haiti and ended slavery there.",
      },
      {
        term: "Toussaint L'Ouverture",
        meaning: "Formerly enslaved leader of the Haitian Revolution.",
      },
      {
        term: "Simón Bolívar",
        meaning: "Creole leader of independence movements in northern South America; wrote the \"Letter from Jamaica\" (1815).",
      },
      {
        term: "Liberalism (19th century)",
        meaning: "Belief in individual rights, constitutions, representative government and free markets.",
      },
      {
        term: "Otto von Bismarck",
        meaning: "Prussian leader who unified Germany in 1871 through war and diplomacy.",
      },
    ],
    videos: topicVids("5-2"),
    resources: topicResources("5-2"),
  },

  // ------------------------------------------------------------------ 5.3
  {
    id: "5-3",
    code: "5.3",
    title: "Industrial Revolution Begins",
    summary:
      "Industrialization started in Britain around 1750 because it had coal and iron, rivers and canals, an agricultural revolution, growing cities, capital to invest, colonies, and laws that protected property. The factory system brought workers and machines together in one place.",
    notes: [
      h("Why Britain first?"),
      list(
        "Geography: coal, iron and timber; rivers and canals for cheap transport; good harbors.",
        "Agricultural revolution: enclosure of common lands, crop rotation and new tools increased food production, so fewer farmers were needed and people moved to cities to work.",
        "Urbanization: growing cities supplied workers and customers.",
        "Legal protection of private property and patents encouraged inventors and investors.",
        "Access to foreign resources: colonies and trade supplied raw cotton and markets.",
        "Accumulation of capital: wealth from trade (including the slave trade) and banks to invest in factories.",
      ),
      h("The factory system"),
      list(
        "Before: cottage industry (the putting-out system), where families spun and wove at home.",
        "After: factories concentrated workers and machines in one place, powered first by water and then by steam.",
        "Specialization (division of labor): each worker did one small task over and over. Output rose, but the work became dull and the pace was set by machines.",
        "Textiles came first: the spinning jenny, the water frame, the power loom. Cotton cloth became cheap.",
      ),
      analogy(
        "The factory system is like an assembly line at a fast-food restaurant. Instead of one cook making a whole meal, one person makes fries, one flips burgers and one wraps them. Each does one job fast, so the restaurant serves far more people.",
      ),
      mistake(
        "Don't name only one cause on a causation question. The CED lists several (resources, waterways, agriculture, urbanization, property law, foreign resources, capital), and a strong answer connects them.",
      ),
    ],
    definitions: [
      {
        term: "Industrial Revolution",
        meaning: "Shift from hand production to machine production in factories, starting in Britain around 1750.",
      },
      {
        term: "Factory system",
        meaning: "Bringing workers and machines together in one place, with each worker doing a specialized task.",
      },
      {
        term: "Agricultural revolution",
        meaning: "Improvements in farming (enclosure, crop rotation, new tools) that raised food output and freed labor.",
      },
      {
        term: "Cottage industry",
        meaning: "Manufacturing done at home by families, before factories.",
      },
      { term: "Capital", meaning: "Money or wealth available to invest in businesses, machines and factories." },
      {
        term: "Division of labor",
        meaning: "Splitting production into small, specialized tasks to increase output.",
      },
    ],
    videos: topicVids("5-3"),
    resources: topicResources("5-3"),
  },

  // ------------------------------------------------------------------ 5.4
  {
    id: "5-4",
    code: "5.4",
    title: "Industrialization Spreads in the Period from 1750 to 1900",
    summary:
      "Industrialization spread from Britain to Western Europe, the United States, Russia and Japan. As steam-powered factories grew, Europe and the U.S. took a much bigger share of world manufacturing, and the shares of India, China and the Middle East fell.",
    notes: [
      h("Where industry spread"),
      list(
        "From Britain to Belgium, France and Germany (rich coal regions like the Ruhr), then to the United States after about 1800.",
        "Later to Russia (from the 1890s, with state help, such as the Trans-Siberian Railway) and Japan (after 1868, under the Meiji, covered in 5.6).",
      ),
      h("A big shift in global manufacturing"),
      list(
        "In 1750, China and India produced most of the world's manufactured goods by hand.",
        "Steam-powered factories in Europe and the U.S. could make goods far more cheaply. Their share of global manufacturing rose sharply during the first Industrial Revolution.",
        "Middle Eastern and Asian countries kept making goods, but their share fell. Indian textile production and iron works, shipbuilding in India and Southeast Asia, and Egyptian textiles declined as cheap British goods flooded their markets.",
        "Colonies were often pushed to export raw materials (Indian raw cotton) and buy finished goods (British cloth).",
      ),
      analogy(
        "Imagine a town with hundreds of skilled bakers making bread by hand. Then a factory opens that makes bread ten times faster and cheaper. The bakers don't vanish overnight, but they lose most of their customers. That's what happened to India's hand-weavers.",
      ),
      mistake(
        "Asia didn't stop manufacturing. Its share of world manufacturing fell because industrial output in Europe and the U.S. grew so fast, and because colonial policies hurt local industries.",
      ),
    ],
    definitions: [
      {
        term: "Deindustrialization",
        meaning: "Decline of a region's manufacturing, as happened to Indian textiles under competition from British factories.",
      },
      {
        term: "Share of global manufacturing",
        meaning: "The percentage of the world's manufactured goods a country produces.",
      },
      {
        term: "Raw materials",
        meaning: "Unprocessed goods (cotton, rubber, minerals) used by factories.",
      },
    ],
    videos: topicVids("5-4"),
    resources: topicResources("5-4"),
  },

  // ------------------------------------------------------------------ 5.5
  {
    id: "5-5",
    code: "5.5",
    title: "Technology of the Industrial Age",
    summary:
      "Steam engines, and later the internal combustion engine, unlocked the energy in coal and oil. The second industrial revolution brought steel, chemicals and electricity, while railroads, steamships and the telegraph opened up interiors and sped up trade and migration.",
    notes: [
      h("The fossil fuels revolution"),
      list(
        "The steam engine (improved by James Watt in the 1760s–1770s) burned coal to power factories, mines, trains and ships, so factories no longer had to be built next to rivers.",
        "The internal combustion engine (late 1800s) burned oil and gasoline, leading to cars and, later, airplanes.",
        "Fossil fuels (coal, then oil) greatly increased the energy available to human societies. Earlier, energy came mostly from muscle, wind, water and wood.",
      ),
      h("The second industrial revolution (after about 1850)"),
      list(
        "Steel: the Bessemer process made steel cheap, for railroads, ships, bridges and skyscrapers.",
        "Chemicals: dyes, fertilizers and explosives (Germany led).",
        "Electricity: power plants, light bulbs (Edison) and electric motors.",
        "Precision machinery with interchangeable parts.",
      ),
      h("Transportation and communication"),
      list(
        "Railroads moved goods and people overland cheaply and quickly, opening interior regions (the American West, Russia's Siberia, India).",
        "Steamships didn't depend on wind and could go up rivers into the interiors of Africa and Asia.",
        "The telegraph (1840s) and undersea cables (the first lasting transatlantic cable was in 1866) sent messages across continents in minutes.",
        "Effects: more trade and migration, and Europeans could explore and control distant regions more easily (Unit 6).",
      ),
      mistake(
        "Steam power (coal) belongs to the first Industrial Revolution. Electricity, steel and chemicals belong to the second (after about 1850). Questions may ask which one a technology came from.",
      ),
    ],
    definitions: [
      { term: "Steam engine", meaning: "Machine that burns coal to make steam power; improved by James Watt." },
      { term: "Fossil fuels", meaning: "Coal, oil and natural gas, formed from ancient life; burned for energy." },
      {
        term: "Second industrial revolution",
        meaning: "Late 1800s wave of industry based on steel, chemicals, electricity and precision machinery.",
      },
      {
        term: "Telegraph",
        meaning: "Device that sent coded electrical messages over wires, allowing near-instant long-distance communication.",
      },
      {
        term: "Internal combustion engine",
        meaning: "Engine that burns fuel like gasoline inside it; powered cars and later aircraft.",
      },
    ],
    videos: topicVids("5-5"),
    resources: topicResources("5-5"),
  },

  // ------------------------------------------------------------------ 5.6
  {
    id: "5-6",
    code: "5.6",
    title: "Industrialization: Government's Role from 1750 to 1900",
    summary:
      "Some governments drove industrialization themselves. Muhammad Ali built a state cotton industry in Egypt, and Meiji Japan, pushed by U.S. and European pressure, modernized from the top down and became a regional industrial power.",
    notes: [
      h("State-sponsored industrialization"),
      p(
        "In Britain, private businesses led industrialization. Some states that felt threatened by industrial powers tried to industrialize on purpose, led by the government.",
      ),
      h("Egypt under Muhammad Ali (ruled 1805–1848)"),
      list(
        "Muhammad Ali, governor of Egypt (still nominally part of the Ottoman Empire), built state-owned factories, especially for cotton textiles, and modernized the army.",
        "He made peasants grow cotton for export.",
        "His factories struggled because of British competition, a lack of coal, and treaties that forced Egypt to open its markets. Egypt ended up exporting raw cotton.",
      ),
      h("Meiji Japan (from 1868)"),
      list(
        "Cause: in 1853–1854, U.S. Commodore Matthew Perry forced Japan to open to trade. Unequal treaties followed. Japanese leaders saw that Japan had to modernize or be colonized like China.",
        "The Meiji Restoration (1868) overthrew the Tokugawa shogun and put the emperor back at the center of government.",
        "Reforms: the government built railroads, telegraphs, shipyards and factories, then often sold them to private companies (which grew into the zaibatsu). It created a modern army through conscription, ended the samurai's privileges, sent students abroad and wrote a constitution modeled on Germany's (1889).",
        "Results: Japan became an industrial power and won wars against China (1894–1895) and Russia (1904–1905), becoming a regional power.",
      ),
      analogy(
        "Meiji Japan was like a student who sees classmates being bullied and decides to get stronger fast: study the strongest kids' methods, copy what works, and build up before anyone can push you around.",
      ),
      mistake(
        "Meiji Japan didn't simply \"Westernize.\" It adopted Western technology and institutions selectively, while keeping and strengthening Japanese traditions like loyalty to the emperor.",
      ),
    ],
    definitions: [
      {
        term: "State-sponsored industrialization",
        meaning: "Industrial growth planned, funded or led by the government rather than private business alone.",
      },
      {
        term: "Muhammad Ali",
        meaning: "Ruler of Egypt (1805–1848) who built state factories and modernized the army.",
      },
      {
        term: "Meiji Restoration",
        meaning: "1868 change of power in Japan that restored the emperor and launched rapid modernization.",
      },
      {
        term: "Zaibatsu",
        meaning: "Large family-controlled business groups in Japan (like Mitsubishi) that grew from Meiji industrialization.",
      },
      {
        term: "Unequal treaties",
        meaning: "Treaties forced on Asian states by Western powers, giving foreigners trade privileges and legal immunity.",
      },
    ],
    videos: topicVids("5-6"),
    resources: topicResources("5-6"),
  },

  // ------------------------------------------------------------------ 5.7
  {
    id: "5-7",
    code: "5.7",
    title: "Economic Developments and Innovations in the Industrial Age",
    summary:
      "Europe abandoned mercantilism for free trade, influenced by Adam Smith's laissez-faire capitalism. Giant transnational businesses (HSBC, Unilever) used new financial tools like stock markets and limited-liability corporations, and consumer goods became cheaper and more varied.",
    notes: [
      h("From mercantilism to free trade"),
      list(
        "Adam Smith, The Wealth of Nations (1776): markets work best when people pursue their own self-interest and the government stays out (laissez-faire, \"let it be\"). Competition and the \"invisible hand\" of the market produce wealth for all.",
        "Western European countries, led by Britain, began dropping mercantilist restrictions and adopting free trade. For example, Britain repealed the Corn Laws (tariffs on grain) in 1846.",
      ),
      h("Big business and new finance"),
      list(
        "Transnational businesses operated across many countries: the Hong Kong and Shanghai Banking Corporation (HSBC, founded 1865) financed trade in Asia, and Unilever (British-Dutch) ran palm-oil operations in British West Africa and the Belgian Congo.",
        "Stock markets let companies raise capital by selling shares to the public.",
        "Limited-liability corporations: investors could only lose what they invested, not their personal property, which encouraged more people to invest.",
      ),
      h("Effects"),
      list(
        "Industrial capitalism raised living standards for some, especially the growing middle class.",
        "Better manufacturing made consumer goods more available, more affordable and more varied (cheap cotton clothing, soap, canned food).",
        "Wealth was very unequal, which led to the reactions in 5.8.",
      ),
      mistake(
        "Laissez-faire means the government should not interfere in the economy. It's the opposite of mercantilism, where the state tightly controlled trade.",
      ),
    ],
    definitions: [
      {
        term: "Laissez-faire capitalism",
        meaning: "Economic system in which private owners run businesses for profit with little government interference.",
      },
      {
        term: "Adam Smith",
        meaning: "Scottish economist whose The Wealth of Nations (1776) argued for free markets.",
      },
      { term: "Free trade", meaning: "Trade between countries without tariffs or other restrictions." },
      {
        term: "Limited-liability corporation",
        meaning: "Company whose investors are responsible only for the amount they invested.",
      },
      {
        term: "Transnational business",
        meaning: "A company operating in many countries, like HSBC or Unilever.",
      },
      { term: "Stock market", meaning: "A place where shares of companies are bought and sold." },
    ],
    videos: topicVids("5-7"),
    resources: topicResources("5-7"),
  },

  // ------------------------------------------------------------------ 5.8
  {
    id: "5-8",
    code: "5.8",
    title: "Reactions to the Industrial Economy from 1750 to 1900",
    summary:
      "Workers formed labor unions and political parties, Karl Marx called for socialism and communism, and governments passed reforms. Outside the West, the Ottoman Empire and Qing China tried to modernize their economies and militaries, but conservative elites resisted.",
    notes: [
      h("Workers organize"),
      list(
        "Factory work meant long hours (12–16 a day), low pay, dangerous machines and child labor.",
        "Workers formed labor unions to bargain collectively for better conditions, shorter hours and higher wages, using strikes when needed. Governments at first often banned unions.",
        "Workers' movements and political parties emerged, such as the British Labour Party and Germany's Social Democratic Party.",
      ),
      h("New ideologies"),
      list(
        "Karl Marx and Friedrich Engels, The Communist Manifesto (1848): history is a struggle between classes. The bourgeoisie (owners) exploit the proletariat (workers), and workers will eventually revolt, abolish private property and create a classless communist society.",
        "Socialism: the community or the state should own or control the means of production and share wealth more equally. Many socialists sought change through elections, not revolution.",
      ),
      h("Reforms in industrial states"),
      list(
        "Laws limited child labor and working hours (for example Britain's Factory Acts).",
        "Public education spread, and the vote expanded to more men.",
        "Cities improved sanitation, sewers and housing.",
        "Germany's Bismarck created old-age pensions and health insurance in the 1880s, partly to weaken the socialists.",
      ),
      h("Reform outside the West"),
      list(
        "Ottoman Empire, the Tanzimat reforms (1839–1876): modernized the army, law codes and schools on European models, and declared all subjects equal regardless of religion. Conservative religious leaders and Janissaries resisted, and the sultan suspended the 1876 constitution.",
        "Qing China, the Self-Strengthening Movement (1860s–1890s): built arsenals, shipyards and railways using Western technology while keeping Confucian values. Conservative officials (including the Empress Dowager Cixi) limited it, and defeat by Japan in 1895 showed it had failed.",
      ),
      mistake(
        "Socialism and communism aren't the same. Communism (Marx) calls for revolution and a classless society with no private property. Socialism can be gradual, through elections and laws.",
      ),
    ],
    definitions: [
      {
        term: "Labor union",
        meaning: "Organization of workers who bargain together with employers for better wages and conditions.",
      },
      {
        term: "Karl Marx",
        meaning: "German thinker who, with Engels, wrote The Communist Manifesto (1848).",
      },
      {
        term: "Proletariat / bourgeoisie",
        meaning: "In Marx's terms, the industrial working class and the property-owning capitalist class.",
      },
      {
        term: "Socialism",
        meaning: "System in which the community or state controls major industries and wealth is shared more equally.",
      },
      {
        term: "Tanzimat",
        meaning: "Ottoman reforms (1839–1876) that modernized the army, law and education.",
      },
      {
        term: "Self-Strengthening Movement",
        meaning: "Qing effort (1860s–1890s) to adopt Western military technology while keeping Confucian traditions.",
      },
    ],
    videos: topicVids("5-8"),
    resources: topicResources("5-8"),
  },

  // ------------------------------------------------------------------ 5.9
  {
    id: "5-9",
    code: "5.9",
    title: "Society and the Industrial Age",
    summary:
      "Industrialization created new classes (the middle class and the industrial working class), changed roles for women and children, and made cities grow so fast that pollution, poverty, crime, disease and housing shortages followed.",
    notes: [
      h("New social classes"),
      list(
        "Middle class (bourgeoisie): factory owners, merchants, managers, professionals (doctors, lawyers) and clerks. They valued education, hard work and respectability.",
        "Industrial working class: factory workers, miners and laborers who lived on wages, often in crowded slums.",
        "The old landed aristocracy lost some economic power but kept social prestige.",
      ),
      h("Women and children"),
      list(
        "Working-class women and children took wage-earning jobs in factories, mines and domestic service to add to the family's income, usually for less pay than men.",
        "Middle-class women were increasingly limited to the home: the \"cult of domesticity\" said a woman's place was raising children and running the household.",
        "Over time, laws limited child labor, and public schooling spread.",
      ),
      h("Rapid urbanization and its problems"),
      list(
        "Cities like Manchester and London grew explosively.",
        "Pollution: coal smoke and factory waste filled the air and rivers.",
        "Poverty, crime, overcrowded tenements and housing shortages.",
        "Public health crises: cholera and typhus spread through dirty water. John Snow traced a London cholera outbreak to a water pump in 1854.",
        "Infrastructure (sewers, clean water, roads) couldn't keep up at first. Later reforms built sewers and parks.",
      ),
      analogy(
        "Early industrial cities were like a school that doubled its students overnight without adding bathrooms, cafeteria space or teachers. Everything was overcrowded and dirty until the systems caught up.",
      ),
      mistake(
        "Don't say \"all women\" stayed home. Women's work depended on class: working-class women worked for wages, while middle-class women were pushed into domestic roles.",
      ),
    ],
    definitions: [
      {
        term: "Middle class",
        meaning: "Social class of owners, managers and professionals that grew with industrialization.",
      },
      {
        term: "Industrial working class",
        meaning: "Wage laborers in factories and mines; often lived in poor urban conditions.",
      },
      {
        term: "Urbanization",
        meaning: "The growth of cities as people move from the countryside to find work.",
      },
      {
        term: "Cult of domesticity",
        meaning: "19th-century middle-class ideal that women belonged in the home caring for family.",
      },
      {
        term: "Tenement",
        meaning: "Crowded, poorly built apartment building where many urban workers lived.",
      },
    ],
    videos: topicVids("5-9"),
    resources: topicResources("5-9"),
  },

  // ------------------------------------------------------------------ 5.10
  {
    id: "5-10",
    code: "5.10",
    title: "Continuity and Change in the Industrial Age",
    summary:
      "Pulls the unit together: how much did industrialization change the world from 1750 to 1900? It transformed economies, classes, cities and the balance of power, but agriculture, coerced labor and old elites continued in many places.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain the extent to which industrialization brought change from 1750 to 1900. \"Extent\" means weighing change against continuity and taking a position.",
      ),
      h("Big changes"),
      list(
        "Energy: from muscle, wind and water to coal and steam, then oil and electricity.",
        "Work: from farms and cottage industry to factories and wage labor in many regions.",
        "Society: new middle and working classes, fast urbanization, new roles for women and children.",
        "Politics: revolutions, nation-states, liberalism, socialism and labor movements.",
        "Global power: Europe, the U.S. and Japan gained a huge industrial and military advantage, setting up the imperialism of Unit 6.",
      ),
      h("Continuities"),
      list(
        "Most people in the world still farmed in 1900, especially outside Europe and North America.",
        "Coerced labor continued: slavery in Brazil until 1888, and new systems like indentured servitude (Unit 6).",
        "Aristocracies and monarchies remained in many states (Russia, the Ottoman Empire, Qing China).",
        "Patriarchy continued even as women's roles changed.",
      ),
      h("A thesis that would earn the point"),
      p(
        "\"From 1750 to 1900, industrialization greatly changed economies and societies in Western Europe, the United States and Japan, creating factory work, new social classes and rapid urbanization. However, its effects were limited elsewhere, where most people continued to farm and where industrial powers turned regions like India and Egypt into exporters of raw materials.\"",
      ),
      mistake(
        "An \"extent\" prompt needs a clear position (to a great extent or a limited extent), backed by both change and continuity evidence. Listing changes alone won't do it.",
      ),
    ],
    definitions: [
      {
        term: "Extent (in a prompt)",
        meaning: "How much: answer by weighing evidence for change against evidence for continuity.",
      },
      {
        term: "Industrial capitalism",
        meaning: "Economic system combining private ownership, free markets and factory production.",
      },
      {
        term: "Global divergence",
        meaning: "The growing gap in wealth and power between industrialized and non-industrialized regions after 1800.",
      },
    ],
    videos: topicVids("5-10", [essayVideo("leq")]),
    resources: topicResources("5-10"),
  },
];

export const unit5ReviewVideos = unitReviewVideos[5];
export const unit5CollegeBoard = collegeBoard(5);
export const unit5Practice = unitPractice(5);
