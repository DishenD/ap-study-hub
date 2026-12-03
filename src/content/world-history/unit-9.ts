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

// AP World History: Modern, Unit 9 — Globalization, c. 1900 to the present
// (8–10% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit9Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 9.1
  {
    id: "9-1",
    code: "9.1",
    title: "Advances in Technology and Exchange After 1900",
    summary:
      "Radio, cell phones, the internet, air travel and shipping containers shrank distance. Oil and nuclear power raised productivity, the Green Revolution fed a growing population, vaccines and antibiotics lengthened lives, and better birth control gave women more control over fertility.",
    notes: [
      h("Communication and transportation"),
      list(
        "Radio (early 1900s), then television, cellular phones (1980s onward) and the internet (spread in the 1990s) let information move instantly around the world.",
        "Air travel made long-distance trips take hours instead of weeks.",
        "Shipping containers (from the 1950s–1960s) made loading cargo far cheaper and faster, which powered global trade.",
        "Together they \"reduced the problem of geographic distance.\"",
      ),
      h("Energy"),
      p(
        "Petroleum (oil) and nuclear power raised productivity and increased the production of material goods. Oil fueled cars, planes, ships and plastics.",
      ),
      h("Food: the Green Revolution"),
      list(
        "From the 1940s–1960s, high-yield seeds (especially wheat and rice, developed by scientists like Norman Borlaug), chemical fertilizers, pesticides and irrigation greatly increased harvests in Mexico, India, Pakistan and elsewhere.",
        "It sustained the earth's growing population and helped prevent famines.",
        "Downsides: it needed expensive inputs (favoring richer farmers), overused water, and caused chemical pollution and less crop diversity.",
        "Commercial agriculture and genetically modified crops spread it further.",
      ),
      h("Medicine and population"),
      list(
        "Vaccines (polio, smallpox, which was eradicated in 1980) and antibiotics (penicillin, mass-produced from the 1940s) let people survive and live longer lives.",
        "More effective birth control (the birth control pill, 1960) gave women greater control over fertility and contributed to falling birth rates in much of the world.",
      ),
      mistake(
        "The Green Revolution is about agriculture (high-yield crops), not environmentalism. Don't confuse it with the environmental movements in 9.3 and 9.5.",
      ),
    ],
    definitions: [
      {
        term: "Green Revolution",
        meaning: "Mid-1900s spread of high-yield seeds, fertilizers and irrigation that boosted food production.",
      },
      {
        term: "Shipping container",
        meaning: "Standard-size steel box that made loading cargo cheap and fast, powering global trade.",
      },
      {
        term: "Antibiotics",
        meaning: "Medicines like penicillin that kill bacteria and cure infections.",
      },
      {
        term: "Vaccine",
        meaning: "Preparation that trains the immune system to prevent a disease.",
      },
      {
        term: "Birth control",
        meaning: "Methods to prevent pregnancy; the pill (1960) gave women more control over fertility.",
      },
    ],
    videos: topicVids("9-1"),
    resources: topicResources("9-1"),
  },

  // ------------------------------------------------------------------ 9.2
  {
    id: "9-2",
    code: "9.2",
    title: "Technological Advances and Limitations After 1900: Disease",
    summary:
      "Diseases of poverty (malaria, tuberculosis, cholera) continued, new epidemics struck (the 1918 flu, HIV/AIDS, Ebola) and spurred medical advances, and diseases of old age (heart disease, Alzheimer's) became more common as people lived longer.",
    notes: [
      h("Diseases associated with poverty"),
      list(
        "Malaria, tuberculosis and cholera persisted where clean water, sanitation, nutrition and health care were lacking, mostly in poorer regions.",
        "These diseases are preventable or treatable, so their persistence shows global inequality.",
      ),
      h("New epidemics"),
      list(
        "1918 influenza pandemic: spread by troops and travel at the end of World War I. It killed an estimated 50 million people worldwide, more than the war itself.",
        "HIV/AIDS (identified in the early 1980s): it hit sub-Saharan Africa especially hard. It caused social disruption (orphans, a loss of working-age adults) and stigma. Antiretroviral drugs later made it manageable.",
        "Ebola (outbreaks from 1976; the West Africa epidemic of 2014–2016): very deadly, and it spurred vaccine research.",
        "These outbreaks spurred technological and medical advances.",
      ),
      h("Diseases of longer lives"),
      p(
        "As people lived longer, diseases of aging, like heart disease and Alzheimer's disease, occurred at higher rates simply because more people reached old age.",
      ),
      mistake(
        "Heart disease rising doesn't mean medicine got worse. It's partly a sign that people now live long enough to get diseases of old age.",
      ),
    ],
    definitions: [
      {
        term: "Pandemic",
        meaning: "An outbreak of disease that spreads across many countries or the whole world.",
      },
      {
        term: "1918 influenza pandemic",
        meaning: "Global flu outbreak that killed about 50 million people.",
      },
      {
        term: "HIV/AIDS",
        meaning: "Virus and disease that attacks the immune system; a major epidemic from the 1980s.",
      },
      {
        term: "Diseases of poverty",
        meaning: "Diseases like malaria, tuberculosis and cholera that persist where living conditions are poor.",
      },
      {
        term: "Life expectancy",
        meaning: "The average number of years a person is expected to live.",
      },
    ],
    videos: topicVids("9-2"),
    resources: topicResources("9-2"),
  },

  // ------------------------------------------------------------------ 9.3
  {
    id: "9-3",
    code: "9.3",
    title: "Technological Advances: Debates About the Environment After 1900",
    summary:
      "Human activity caused deforestation, desertification, air pollution and heavy use of fresh water, and people competed for these resources more than ever. Greenhouse gases fueled debates about the nature and causes of climate change.",
    notes: [
      h("Environmental pressures"),
      list(
        "Deforestation: clearing forests for farms, ranching, logging and mining, especially in the Amazon and Southeast Asia.",
        "Desertification: land turning to desert from overgrazing, drought and poor farming, as in the Sahel south of the Sahara.",
        "Declining air quality: smog from factories and cars (London's Great Smog of 1952; today's cities in China and India).",
        "Fresh water: rising use for farms, industry and cities. The Aral Sea in Central Asia shrank dramatically after Soviet irrigation projects drained its rivers.",
        "Humans competed more intensely than ever over these resources.",
      ),
      h("Climate change"),
      list(
        "Burning fossil fuels releases greenhouse gases (carbon dioxide, methane) and pollutants into the atmosphere.",
        "This contributed to debates about the nature and causes of climate change.",
        "The scientific consensus is that human activity is warming the planet. Political debates continue over who should cut emissions and how fast: industrialized versus developing nations.",
        "International agreements: the Kyoto Protocol (1997) and the Paris Agreement (2015).",
      ),
      mistake(
        "The CED frames this topic as \"debates.\" Be ready to explain different points of view, for example why developing countries argued that industrialized countries, which polluted first, should cut emissions more.",
      ),
    ],
    definitions: [
      {
        term: "Deforestation",
        meaning: "Large-scale clearing of forests.",
      },
      {
        term: "Desertification",
        meaning: "Fertile land becoming desert because of drought, overgrazing or poor farming.",
      },
      {
        term: "Greenhouse gases",
        meaning: "Gases like carbon dioxide and methane that trap heat in the atmosphere.",
      },
      {
        term: "Climate change",
        meaning: "Long-term change in global temperatures and weather, now driven largely by human activity.",
      },
      {
        term: "Paris Agreement",
        meaning: "2015 international agreement to limit global warming by cutting emissions.",
      },
    ],
    videos: topicVids("9-3"),
    resources: topicResources("9-3"),
  },

  // ------------------------------------------------------------------ 9.4
  {
    id: "9-4",
    code: "9.4",
    title: "Economics in the Global Age",
    summary:
      "In the late 1900s many governments turned to free-market policies (Reagan, Thatcher, Deng Xiaoping, Pinochet), a trend sped up by the end of the Cold War. Knowledge economies grew in some places, while manufacturing moved to Asia and Latin America. The WTO, NAFTA, ASEAN and multinational corporations spread free-market practices.",
    notes: [
      h("Economic liberalization"),
      list(
        "Many governments encouraged free-market economic policies: cutting taxes and regulations, privatizing state-owned industries and lowering trade barriers. This is sometimes called neoliberalism.",
        "United States under Ronald Reagan and Britain under Margaret Thatcher (1980s): deregulation, privatization, weaker unions.",
        "China under Deng Xiaoping (from 1978): \"socialism with Chinese characteristics.\" Special Economic Zones opened to foreign investment and farmers could sell surplus crops. The Communist Party kept political control, and the economy grew enormously.",
        "Chile under Augusto Pinochet: free-market reforms under a dictatorship.",
        "The end of the Cold War sped up the trend as former communist states adopted markets.",
      ),
      h("Where work happens"),
      list(
        "Knowledge economies, built on information, technology, finance and services, grew in places like Finland, Japan and the United States.",
        "Manufacturing increasingly moved to Asia (Vietnam, Bangladesh, China) and Latin America (Mexico, Honduras), where labor was cheaper.",
      ),
      h("Institutions and corporations"),
      list(
        "World Trade Organization (WTO, 1995): sets rules for global trade and lowers barriers.",
        "Regional trade agreements: NAFTA (North American Free Trade Agreement, 1994) and ASEAN (Association of Southeast Asian Nations).",
        "Multinational corporations operate across many countries: Nestlé (Switzerland), Nissan (Japan), Mahindra and Mahindra (India).",
      ),
      mistake(
        "Free-market policies weren't limited to democracies. China (communist) and Pinochet's Chile (a military dictatorship) both adopted them.",
      ),
    ],
    definitions: [
      {
        term: "Economic liberalization",
        meaning: "Reducing government control of the economy: privatization, deregulation, freer trade.",
      },
      {
        term: "Deng Xiaoping",
        meaning: "Chinese leader who introduced market reforms from 1978 while keeping one-party rule.",
      },
      {
        term: "Knowledge economy",
        meaning: "Economy based mainly on information, technology and services rather than manufacturing.",
      },
      {
        term: "Multinational corporation",
        meaning: "A company that operates in many countries.",
      },
      {
        term: "World Trade Organization (WTO)",
        meaning: "International body (1995) that sets and enforces rules for global trade.",
      },
      {
        term: "NAFTA",
        meaning: "1994 free-trade agreement among the U.S., Canada and Mexico.",
      },
    ],
    videos: topicVids("9-4"),
    resources: topicResources("9-4"),
  },

  // ------------------------------------------------------------------ 9.5
  {
    id: "9-5",
    code: "9.5",
    title: "Calls for Reform and Responses After 1900",
    summary:
      "Rights-based movements challenged old ideas about race, class, gender and religion: the UN's Universal Declaration of Human Rights, feminism, Negritude and liberation theology. Education, voting and professional roles became more inclusive, and environmental and fair-trade movements protested inequality.",
    notes: [
      h("Challenging old assumptions"),
      list(
        "UN Universal Declaration of Human Rights (1948): rights for all people, including protections for children, women and refugees.",
        "Global feminist movements: equal pay, legal equality and reproductive rights.",
        "Negritude: a movement of Black French-speaking writers (Aimé Césaire, Léopold Senghor) celebrating African culture and identity against colonial racism.",
        "Liberation theology (Latin America): Catholic priests argued that the Church should side with the poor and work against social injustice.",
      ),
      h("More inclusive education, politics and work"),
      list(
        "Women won the right to vote or hold office: the United States (1920), Brazil (1932), Turkey (1934), Japan (1945), India (1947), Morocco (1963).",
        "Female literacy and the number of women in higher education rose in most of the world.",
        "U.S. civil rights laws of the 1960s banned discrimination (the CED lists \"the U.S. Civil Rights Act of 1965\"; the main acts were the Civil Rights Act of 1964 and the Voting Rights Act of 1965).",
        "The end of apartheid in South Africa (1994).",
        "Caste reservations in India: seats in schools, government jobs and legislatures set aside for lower castes and Dalits.",
      ),
      h("Protesting inequality and environmental harm"),
      list(
        "Greenpeace (founded 1971): environmental activism.",
        "Wangari Maathai's Green Belt Movement (Kenya): planted tens of millions of trees and empowered rural women. She won the Nobel Peace Prize in 2004.",
        "World Fair Trade Organization: fair prices and conditions for producers in poorer countries.",
      ),
      mistake(
        "Progress was uneven. Rights expanded in law in many places, but discrimination continued. Essay arguments are stronger when they say so.",
      ),
    ],
    definitions: [
      {
        term: "Universal Declaration of Human Rights",
        meaning: "1948 UN document listing basic rights for all people.",
      },
      {
        term: "Negritude",
        meaning: "Movement by Black francophone writers celebrating African identity against colonial racism.",
      },
      {
        term: "Liberation theology",
        meaning: "Catholic movement in Latin America urging the Church to fight poverty and injustice.",
      },
      {
        term: "Caste reservations",
        meaning: "Indian policy reserving school places, jobs and seats for historically disadvantaged castes.",
      },
      {
        term: "Green Belt Movement",
        meaning: "Wangari Maathai's Kenyan tree-planting and women's empowerment movement.",
      },
    ],
    videos: topicVids("9-5"),
    resources: topicResources("9-5"),
  },

  // ------------------------------------------------------------------ 9.6
  {
    id: "9-6",
    code: "9.6",
    title: "Globalized Culture After 1900",
    summary:
      "The arts changed with the century's upheavals, and after about 1950 popular and consumer culture went global: reggae, Bollywood, the BBC, social media, the World Cup and Olympics, online shopping (Alibaba, eBay) and global brands (Toyota, Coca-Cola).",
    notes: [
      h("Global popular culture"),
      list(
        "Music: reggae spread from Jamaica (Bob Marley) to the world. American rock and hip-hop, and later K-pop, also went global.",
        "Movies: Bollywood (India's Hindi film industry) has huge audiences across Asia, Africa and the diaspora, alongside Hollywood.",
        "Television: the BBC broadcasts worldwide.",
        "Social media: Facebook and Twitter connect people across borders.",
        "Sports: World Cup soccer and the Olympics draw global audiences.",
      ),
      h("Global consumer culture"),
      list(
        "Consumer culture became globalized and crossed national borders.",
        "Online commerce: Alibaba (China) and eBay (U.S.).",
        "Global brands: Toyota (Japan) and Coca-Cola (U.S.).",
      ),
      h("Culture flows in many directions"),
      p(
        "Globalization isn't only Americanization. Culture spreads from many centers: Jamaica, India, Japan, Korea, Nigeria (Nollywood). It also mixes, as with local versions of global brands and new fusions of music and food.",
      ),
      analogy(
        "Global culture is like a giant playlist that everyone adds to. Songs from Jamaica, India and Korea sit next to American ones, and listeners everywhere remix them.",
      ),
      mistake(
        "Don't say globalization made all cultures the same. Cultures borrowed from each other and mixed, and many people pushed back (9.7).",
      ),
    ],
    definitions: [
      {
        term: "Globalization",
        meaning: "The growing interconnection of the world's economies, cultures and peoples.",
      },
      {
        term: "Bollywood",
        meaning: "India's Hindi-language film industry, based in Mumbai.",
      },
      {
        term: "Reggae",
        meaning: "Music from Jamaica that became popular around the world.",
      },
      {
        term: "Consumer culture",
        meaning: "A culture centered on buying and using goods, often global brands.",
      },
    ],
    videos: topicVids("9-6"),
    resources: topicResources("9-6"),
  },

  // ------------------------------------------------------------------ 9.7
  {
    id: "9-7",
    code: "9.7",
    title: "Resistance to Globalization After 1900",
    summary:
      "People responded to economic and cultural globalization in many ways: protests against the IMF and World Bank, anti-globalization movements, and locally developed alternatives like China's Weibo social media.",
    notes: [
      h("Economic resistance"),
      list(
        "Anti-IMF and anti-World Bank activism: critics said loans required \"structural adjustment\" (cutting public spending, privatizing, opening markets), which hurt the poor in developing countries.",
        "The \"Battle of Seattle\" (1999): mass protests against the World Trade Organization.",
        "Workers in rich countries lost jobs as factories moved abroad, and workers in poor countries faced low wages and unsafe conditions (the Rana Plaza factory collapse in Bangladesh, 2013).",
      ),
      h("Cultural and political responses"),
      list(
        "Some states and groups rejected global (often Western) culture as a threat to local traditions or religion.",
        "Locally developed alternatives: China blocks many foreign sites and has its own platforms, such as Weibo instead of Twitter.",
        "Countries protect their language and media: France sets quotas for French-language music on the radio.",
      ),
      mistake(
        "Resistance isn't only protest. The CED says responses \"took a variety of forms,\" including building local alternatives.",
      ),
    ],
    definitions: [
      {
        term: "International Monetary Fund (IMF)",
        meaning: "International body that lends to countries in financial trouble, often with conditions.",
      },
      {
        term: "World Bank",
        meaning: "International institution that funds development projects.",
      },
      {
        term: "Structural adjustment",
        meaning: "Conditions on IMF and World Bank loans requiring spending cuts, privatization and open markets.",
      },
      {
        term: "Anti-globalization movement",
        meaning: "Groups protesting the economic and cultural effects of globalization.",
      },
      {
        term: "Weibo",
        meaning: "Chinese social media platform, a locally developed alternative to Western sites.",
      },
    ],
    videos: topicVids("9-7"),
    resources: topicResources("9-7"),
  },

  // ------------------------------------------------------------------ 9.8
  {
    id: "9-8",
    code: "9.8",
    title: "Institutions Developing in a Globalized World",
    summary:
      "New international organizations formed to keep peace and encourage cooperation, above all the United Nations (1945), along with economic and regional bodies (the IMF, the World Bank, the WTO, the European Union, the African Union) and non-governmental organizations.",
    notes: [
      h("The United Nations"),
      list(
        "Founded in 1945, after World War II, with the stated goal of maintaining world peace and encouraging international cooperation.",
        "General Assembly: every member state has one vote.",
        "Security Council: five permanent members (the U.S., Russia, China, Britain, France) each have a veto.",
        "UN agencies: UNICEF (children), the World Health Organization (WHO), UNHCR (refugees). Peacekeeping missions.",
        "Unlike the League of Nations, the UN included the major powers, including the U.S. and USSR. But Cold War vetoes often blocked action.",
      ),
      h("Other international institutions"),
      list(
        "Economic: the IMF, the World Bank and the WTO.",
        "Regional: the European Union (it grew from postwar economic cooperation and has a common currency, the euro, since 1999), the African Union, ASEAN.",
        "Non-governmental organizations (NGOs): Doctors Without Borders, Amnesty International, Greenpeace.",
      ),
      mistake(
        "The CED says the UN's goal was \"stated.\" Be ready to evaluate how well it actually kept peace. It failed in Rwanda in 1994, for example.",
      ),
    ],
    definitions: [
      {
        term: "United Nations",
        meaning: "International organization founded in 1945 to maintain peace and promote cooperation.",
      },
      {
        term: "Security Council",
        meaning: "UN body responsible for peace; five permanent members hold vetoes.",
      },
      {
        term: "European Union",
        meaning: "Political and economic union of European states.",
      },
      {
        term: "Non-governmental organization (NGO)",
        meaning: "Independent organization working on international issues, like Doctors Without Borders.",
      },
    ],
    videos: topicVids("9-8"),
    resources: topicResources("9-8"),
  },

  // ------------------------------------------------------------------ 9.9
  {
    id: "9-9",
    code: "9.9",
    title: "Continuity and Change in a Globalized World",
    summary:
      "Pulls the unit together: to what extent did science and technology change the world after 1900? They transformed communication, medicine, food and energy, but inequality, disease and resource conflicts continued.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain the extent to which science and technology brought change in the period from 1900 to the present.",
      ),
      h("Changes"),
      list(
        "Communication and transportation shrank distance (the internet, air travel, containers).",
        "The Green Revolution fed billions, and vaccines and antibiotics lengthened lives.",
        "Birth control changed family size and women's lives.",
        "Fossil fuels and nuclear power vastly increased energy use.",
      ),
      h("Continuities and limits"),
      list(
        "Diseases of poverty continued where wealth didn't reach.",
        "Inequality between rich and poor regions remained or grew in places.",
        "Competition for resources (water, oil) continued, and technology created new problems: pollution and climate change.",
      ),
      h("A thesis that would earn the point"),
      p(
        "\"From 1900 to the present, science and technology greatly changed human life by extending life expectancy through vaccines and antibiotics and by feeding a growing population through the Green Revolution, but these benefits were unequal, as diseases of poverty like malaria persisted in poorer regions.\"",
      ),
      mistake(
        "\"Extent\" means taking a position on how much things changed and defending it with both change and continuity.",
      ),
    ],
    definitions: [
      {
        term: "Extent (in a prompt)",
        meaning: "How much: answer by weighing evidence for change against evidence for continuity.",
      },
      {
        term: "Global inequality",
        meaning: "Large gaps in wealth, health and opportunity between regions and countries.",
      },
    ],
    videos: topicVids("9-9", [essayVideo("leq")]),
    resources: topicResources("9-9"),
  },
];

export const unit9ReviewVideos = unitReviewVideos[9];
export const unit9CollegeBoard = collegeBoard(9);
export const unit9Practice = unitPractice(9);
