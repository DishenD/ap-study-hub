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

// AP World History: Modern, Unit 7 — Global Conflict, c. 1900 to the present
// (8–10% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit7Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 7.1
  {
    id: "7-1",
    code: "7.1",
    title: "Shifting Power After 1900",
    summary:
      "The West dominated the world in 1900, but the old land-based empires (Ottoman, Russian, Qing) collapsed from internal and external pressures. Russia's collapse led to a communist revolution, and the Mexican Revolution challenged the existing order.",
    notes: [
      h("The big picture"),
      p(
        "In 1900, Western states controlled most of the world. By 2000, both land-based and maritime empires had given way to new nation-states. The first to fall were the old land empires.",
      ),
      h("Qing China (fell 1911)"),
      list(
        "Internal: the Taiping Rebellion (1850–1864) killed millions, the Boxer Rebellion (1899–1901) failed, and reforms were blocked by conservatives.",
        "External: defeats in the Opium Wars and by Japan (1895), and foreign spheres of influence.",
        "The Revolution of 1911, inspired by Sun Yat-sen's nationalism, overthrew the last emperor. China became a republic but split among warlords.",
      ),
      h("Ottoman Empire (fell 1922)"),
      list(
        "Internal: nationalist movements among Balkan peoples, Arabs and Armenians; debt; and the Young Turks' revolt (1908).",
        "External: lost territory in the Balkans, then fought on the losing side in World War I.",
        "After the war, its Arab lands became League of Nations mandates. Mustafa Kemal (Atatürk) founded the secular Republic of Turkey in 1923.",
      ),
      h("Russian Empire (fell 1917)"),
      list(
        "Internal: peasant poverty, workers' discontent, the 1905 Revolution (after the Bloody Sunday massacre) and an autocratic tsar.",
        "External: defeat by Japan (1904–1905), then huge losses and shortages in World War I.",
        "In 1917 the tsar abdicated (the February Revolution). Then Lenin's Bolsheviks seized power in the October Revolution, promising \"Peace, Land and Bread,\" and after a civil war created the Soviet Union (1922), the first communist state.",
      ),
      h("The Mexican Revolution (1910–1920)"),
      list(
        "It arose from a political crisis: the long dictatorship of Porfirio Díaz, who favored foreign investors and large landowners while most peasants had no land.",
        "Leaders like Emiliano Zapata (\"Land and Liberty\") and Pancho Villa fought for land reform.",
        "The Constitution of 1917 promised land redistribution, workers' rights and national control of resources like oil.",
      ),
      mistake(
        "Each collapse had both internal and external causes. On an essay, give at least one of each. The CED stresses \"a combination of internal and external factors.\"",
      ),
    ],
    definitions: [
      {
        term: "Revolution of 1911",
        meaning: "Overthrow of the Qing Dynasty in China, creating a republic.",
      },
      {
        term: "Russian Revolution (1917)",
        meaning: "Overthrow of the tsar, followed by the Bolshevik seizure of power under Lenin.",
      },
      {
        term: "Bolsheviks",
        meaning: "Lenin's communist party, which took power in Russia in October 1917.",
      },
      {
        term: "Mexican Revolution",
        meaning: "1910–1920 revolution against the Díaz dictatorship; led to land reform and the 1917 Constitution.",
      },
      {
        term: "Atatürk",
        meaning: "Mustafa Kemal, founder of the secular Republic of Turkey (1923).",
      },
    ],
    videos: topicVids("7-1"),
    resources: topicResources("7-1"),
  },

  // ------------------------------------------------------------------ 7.2
  {
    id: "7-2",
    code: "7.2",
    title: "Causes of World War I",
    summary:
      "World War I was caused by imperialist competition for land and resources, regional conflicts (especially in the Balkans), a flawed system of alliances and intense nationalism. The assassination of Archduke Franz Ferdinand in 1914 was the spark.",
    notes: [
      h("The long-term causes (MAIN)"),
      list(
        "Militarism: an arms race, including the British–German naval race over battleships.",
        "Alliances: the Triple Entente (Britain, France, Russia) against the Triple Alliance (Germany, Austria-Hungary, Italy). A local war could pull in every power.",
        "Imperialism: competition for colonies and resources (for example the Moroccan crises between France and Germany).",
        "Nationalism: pride and rivalry among great powers, and Slavic nationalism in the Balkans that threatened Austria-Hungary.",
      ),
      h("The spark"),
      list(
        "June 28, 1914: Gavrilo Princip, a Bosnian Serb nationalist, assassinated Archduke Franz Ferdinand, heir to Austria-Hungary's throne, in Sarajevo.",
        "Austria-Hungary declared war on Serbia. Russia mobilized to defend Serbia, Germany declared war on Russia and France, and Germany invaded Belgium, which brought in Britain. Within weeks, Europe was at war.",
        "Because the powers had empires, the war became global.",
      ),
      analogy(
        "The alliance system worked like a chain of friends who had each promised to back each other in any fight. When two people at the edge of the group started fighting, everyone got pulled in, even people who had nothing to do with the original argument.",
      ),
      mistake(
        "The assassination was the trigger, not the cause. A strong answer explains why one killing became a world war: alliances, nationalism, imperial rivalry and militarism.",
      ),
    ],
    definitions: [
      {
        term: "Alliance system",
        meaning: "Pre-1914 agreements (Triple Entente, Triple Alliance) that drew many states into the war.",
      },
      {
        term: "Militarism",
        meaning: "Glorifying military power and building up armed forces.",
      },
      {
        term: "Franz Ferdinand",
        meaning: "Heir to Austria-Hungary whose assassination in 1914 triggered World War I.",
      },
      {
        term: "Balkans",
        meaning: "Region of southeastern Europe where rival nationalisms and empires clashed (\"the powder keg of Europe\").",
      },
    ],
    videos: topicVids("7-2"),
    resources: topicResources("7-2"),
  },

  // ------------------------------------------------------------------ 7.3
  {
    id: "7-3",
    code: "7.3",
    title: "Conducting World War I",
    summary:
      "World War I was the first total war: governments mobilized entire societies and their colonies with propaganda, art, media and nationalism. New military technology (machine guns, poison gas, tanks, airplanes, submarines) caused enormous casualties.",
    notes: [
      h("Total war"),
      list(
        "Total war means a government uses all of society's resources (people, industry, the economy) for the war effort.",
        "Governments controlled production, rationed food, drafted soldiers and set wages and prices.",
        "Women replaced men in factories and offices, which helped win them the vote in several countries after the war.",
      ),
      h("Mobilizing people: propaganda and nationalism"),
      list(
        "Posters, newspapers, films and art encouraged people to enlist, buy war bonds and hate the enemy.",
        "Governments censored news of losses.",
        "Colonies were mobilized too: over a million Indian soldiers served for Britain, and France recruited West African soldiers (the Tirailleurs Sénégalais). African porters carried supplies in East Africa. Many colonial subjects expected more self-rule in return.",
      ),
      h("New technology, huge casualties"),
      list(
        "Machine guns and heavy artillery made attacks across \"no man's land\" deadly, which led to trench warfare on the Western Front.",
        "Poison gas, tanks, airplanes and submarines (Germany's U-boats) were used on a large scale.",
        "About 9 million soldiers died, along with millions of civilians.",
      ),
      h("How it ended"),
      p(
        "The U.S. joined in 1917 after German submarine attacks. Russia left after its revolution. Germany, exhausted, signed an armistice on November 11, 1918.",
      ),
      mistake(
        "Don't forget the colonies. The CED says governments mobilized populations \"both in the home countries and the colonies.\" That's a common essay point.",
      ),
    ],
    definitions: [
      {
        term: "Total war",
        meaning: "War in which a government mobilizes all of society's resources, people and industry.",
      },
      {
        term: "Propaganda",
        meaning: "Information, often one-sided or false, spread to influence public opinion.",
      },
      {
        term: "Trench warfare",
        meaning: "Fighting from long lines of dug-in trenches; caused a deadly stalemate on the Western Front.",
      },
      { term: "U-boat", meaning: "German submarine used to attack enemy and neutral shipping." },
      { term: "Armistice", meaning: "Agreement to stop fighting; ended World War I on November 11, 1918." },
    ],
    videos: topicVids("7-3"),
    resources: topicResources("7-3"),
  },

  // ------------------------------------------------------------------ 7.4
  {
    id: "7-4",
    code: "7.4",
    title: "Economy in the Interwar Period",
    summary:
      "After World War I and the Great Depression, governments took a much bigger role in the economy: the New Deal in the U.S., fascist corporatism in Italy, popular governments in Brazil and Mexico, and Stalin's Five-Year Plans in the Soviet Union, which industrialized fast at a terrible human cost.",
    notes: [
      h("The Great Depression"),
      list(
        "It began with the U.S. stock market crash of 1929, then spread worldwide through trade and loans.",
        "Banks failed, trade collapsed and unemployment soared (about 25 percent in the U.S. by 1933).",
        "Export economies (Latin America, colonies) were hit hard as prices for raw materials fell.",
      ),
      h("Governments step in"),
      list(
        "United States: Franklin Roosevelt's New Deal used public works jobs, Social Security, banking regulation and support for unions. It drew on the ideas of John Maynard Keynes: government spending can revive a depressed economy.",
        "Fascist Italy: Mussolini's corporatist economy organized business and labor into state-controlled \"corporations.\" Private property stayed, but the state directed production and banned strikes.",
        "Brazil (Getúlio Vargas) and Mexico (Lázaro Cárdenas): governments with strong popular support expanded the state's role. Cárdenas redistributed land and nationalized foreign oil companies in 1938.",
      ),
      h("The Soviet Union: Five-Year Plans"),
      list(
        "From 1928, Stalin's government controlled the whole economy through Five-Year Plans that set production targets for heavy industry (steel, coal, electricity).",
        "Collectivization: peasants were forced onto large state-run collective farms. Wealthier peasants (kulaks) were deported or killed.",
        "Results: the USSR industrialized very fast, but collectivization caused famine (including the Holodomor in Ukraine, 1932–1933), with millions of deaths, and the government used labor camps (the Gulag) and terror.",
      ),
      mistake(
        "Don't confuse the New Deal with socialism. The New Deal regulated and supported a capitalist economy. Stalin's Five-Year Plans put the whole economy under state control.",
      ),
    ],
    definitions: [
      {
        term: "Great Depression",
        meaning: "Worldwide economic collapse that began with the U.S. stock market crash of 1929.",
      },
      {
        term: "New Deal",
        meaning: "Franklin Roosevelt's 1930s programs of relief, recovery and reform in the U.S.",
      },
      {
        term: "Five-Year Plans",
        meaning: "Stalin's state-run plans for rapid industrialization of the Soviet Union.",
      },
      {
        term: "Collectivization",
        meaning: "Forcing peasants to merge their farms into large state-controlled collective farms.",
      },
      {
        term: "Keynesian economics",
        meaning: "Idea that government spending can boost demand and end a depression.",
      },
      {
        term: "Corporatism (fascist)",
        meaning: "Economy in which the state organizes and directs business and labor groups.",
      },
    ],
    videos: topicVids("7-4"),
    resources: topicResources("7-4"),
  },

  // ------------------------------------------------------------------ 7.5
  {
    id: "7-5",
    code: "7.5",
    title: "Unresolved Tensions After World War I",
    summary:
      "Western and Japanese empires kept their colonies after World War I and even gained more: German colonies and Ottoman lands became League of Nations mandates, and Japan seized Manchuria. Colonized peoples who had expected self-rule pushed back through the Indian National Congress and West African strikes and congresses.",
    notes: [
      h("The peace settlement"),
      list(
        "The Treaty of Versailles (1919) blamed Germany for the war (the war-guilt clause), took its colonies and some territory, limited its army and required huge reparations. Many Germans were bitter.",
        "Woodrow Wilson's Fourteen Points promised self-determination (nations choosing their own government), but it was applied mainly to Eastern Europe, not to colonies.",
        "The League of Nations was created to keep peace, but the U.S. never joined and it had no army.",
      ),
      h("Empires kept and gained territory"),
      list(
        "Mandate system: the League gave former German colonies and Ottoman Arab lands to Britain and France as \"mandates\" to govern until they were judged \"ready\" for independence. In practice they were colonies: Britain got Iraq, Palestine and Transjordan, and France got Syria and Lebanon.",
        "Japan took Germany's Pacific islands, seized Manchuria (1931) and set up the puppet state of Manchukuo. It later proclaimed a \"Greater East Asia Co-Prosperity Sphere,\" which was really a Japanese empire.",
      ),
      h("Anti-imperial resistance grows"),
      list(
        "Indian National Congress: under Mohandas Gandhi, it led mass nonviolent campaigns (the Salt March, 1930) for self-rule.",
        "West Africa: workers held strikes, and educated Africans formed congresses (such as the National Congress of British West Africa, 1920) to demand rights. Africans in French territories protested forced labor and conscription.",
        "Colonial soldiers who had fought in the war expected a reward. Their disappointment fed nationalism.",
      ),
      mistake(
        "\"Self-determination\" after World War I didn't apply to colonies. Its broken promise is a big reason anticolonial nationalism grew between the wars.",
      ),
    ],
    definitions: [
      {
        term: "Treaty of Versailles",
        meaning: "1919 peace treaty that punished Germany with territory losses, reparations and war guilt.",
      },
      {
        term: "Mandate system",
        meaning: "League of Nations system giving former German and Ottoman territories to Britain and France to govern.",
      },
      {
        term: "Self-determination",
        meaning: "The right of a people to choose their own government.",
      },
      {
        term: "Manchukuo",
        meaning: "Puppet state Japan created in Manchuria after seizing it in 1931.",
      },
      {
        term: "Indian National Congress",
        meaning: "Indian nationalist party that led the movement for independence, especially under Gandhi.",
      },
    ],
    videos: topicVids("7-5"),
    resources: topicResources("7-5"),
  },

  // ------------------------------------------------------------------ 7.6
  {
    id: "7-6",
    code: "7.6",
    title: "Causes of World War II",
    summary:
      "World War II was caused by the unsustainable peace after World War I, the Great Depression, continued imperial ambitions (Japan, Italy), and above all the rise of fascist and totalitarian regimes, especially Nazi Germany's aggressive militarism under Hitler.",
    notes: [
      h("Causes"),
      list(
        "An unsustainable peace: the Treaty of Versailles humiliated Germany without permanently weakening it, and the League of Nations was too weak to stop aggression.",
        "The Great Depression: mass unemployment and despair made extreme parties more popular.",
        "Imperial ambitions: Japan wanted resources and an Asian empire (Manchuria 1931, a full war on China from 1937). Italy invaded Ethiopia in 1935.",
        "Fascist and totalitarian regimes (the most important cause, according to the CED): Mussolini (Italy, from 1922) and Hitler (Germany, from 1933) glorified the nation, war and a single leader.",
      ),
      h("Fascism"),
      list(
        "Extreme nationalism, a one-party state with a dictator, glorification of violence and war, and hatred of communism, liberalism and democracy.",
        "Nazism added racist ideology: Germans as a \"master race,\" virulent antisemitism, and the demand for Lebensraum (\"living space\") in Eastern Europe.",
      ),
      h("The road to war"),
      list(
        "Germany rearmed, then took the Rhineland (1936) and Austria (1938).",
        "Appeasement: at the Munich Conference (1938), Britain and France let Hitler take the Sudetenland of Czechoslovakia, hoping to avoid war.",
        "The Nazi–Soviet Non-Aggression Pact (August 1939) secretly divided Eastern Europe.",
        "Germany invaded Poland on September 1, 1939, and Britain and France declared war. Japan attacked Pearl Harbor on December 7, 1941, bringing in the U.S.",
      ),
      mistake(
        "Appeasement didn't cause the war, but it encouraged Hitler. Most AP answers name Nazi aggression and fascism as the central cause.",
      ),
    ],
    definitions: [
      {
        term: "Fascism",
        meaning: "Ideology of extreme nationalism, one-party dictatorship and glorified violence (Mussolini, Hitler).",
      },
      {
        term: "Totalitarianism",
        meaning: "Government that controls nearly every part of public and private life.",
      },
      {
        term: "Appeasement",
        meaning: "Giving in to an aggressor's demands to avoid war (Munich, 1938).",
      },
      {
        term: "Lebensraum",
        meaning: "Nazi demand for \"living space\" for Germans in Eastern Europe.",
      },
      {
        term: "Nazi–Soviet Pact",
        meaning: "1939 agreement between Hitler and Stalin not to fight, with secret plans to divide Poland.",
      },
    ],
    videos: topicVids("7-6"),
    resources: topicResources("7-6"),
  },

  // ------------------------------------------------------------------ 7.7
  {
    id: "7-7",
    code: "7.7",
    title: "Conducting World War II",
    summary:
      "World War II was again a total war. Democracies (Churchill's Britain, Roosevelt's U.S.) and totalitarian states (Hitler's Germany, Stalin's USSR) mobilized everything, using propaganda and ideology. New weapons and tactics (fire-bombing, the atomic bomb) made it the deadliest war in history.",
    notes: [
      h("Mobilization"),
      list(
        "Western democracies: Britain under Winston Churchill and the U.S. under Franklin Roosevelt converted factories to war production, rationed goods, drafted soldiers and used propaganda (\"Rosie the Riveter\" urged women into factories). They kept elections and most freedoms.",
        "Totalitarian states: Germany under Hitler and the USSR under Stalin used fascism and communism to mobilize all of the state's resources and to repress basic freedoms. Germany used forced labor from conquered lands, and the USSR moved whole factories east of the Urals.",
        "Colonies and former colonies were mobilized too: India sent about 2.5 million soldiers.",
      ),
      h("New military technology and tactics"),
      list(
        "Blitzkrieg (\"lightning war\"): fast attacks with tanks and planes.",
        "Aircraft carriers in the Pacific, and radar.",
        "Fire-bombing of cities: Dresden, Tokyo (March 1945, about 100,000 killed in one night).",
        "Atomic bombs dropped by the U.S. on Hiroshima and Nagasaki (August 1945), killing more than 100,000 people, most of them civilians. Japan surrendered.",
      ),
      h("The toll"),
      p(
        "World War II killed an estimated 70 to 85 million people, the majority of them civilians. The Soviet Union and China suffered the most deaths.",
      ),
      mistake(
        "Democracies also used total war, including fire-bombing and atomic bombs. The difference the CED highlights is that totalitarian states also used the war to repress basic freedoms and control daily life.",
      ),
    ],
    definitions: [
      {
        term: "Blitzkrieg",
        meaning: "\"Lightning war\": German tactic of rapid attacks using tanks and aircraft.",
      },
      {
        term: "Atomic bomb",
        meaning: "Nuclear weapon; the U.S. dropped two on Japan in August 1945.",
      },
      {
        term: "Fire-bombing",
        meaning: "Bombing designed to start firestorms in cities, as in Dresden and Tokyo.",
      },
      {
        term: "Allied Powers",
        meaning: "Britain, the Soviet Union, the United States, China and others who fought the Axis.",
      },
      {
        term: "Axis Powers",
        meaning: "Germany, Italy and Japan.",
      },
    ],
    videos: topicVids("7-7"),
    resources: topicResources("7-7"),
  },

  // ------------------------------------------------------------------ 7.8
  {
    id: "7-8",
    code: "7.8",
    title: "Mass Atrocities After 1900",
    summary:
      "The 20th century saw genocide and mass violence against civilians: the Armenian genocide, the Holodomor in Soviet Ukraine, the Holocaust, the Khmer Rouge's killings in Cambodia and the genocide of the Tutsi in Rwanda.",
    notes: [
      h("Why this happened"),
      p(
        "During and after the world wars, civilians were targeted on a huge scale. Extreme nationalism, racist ideologies, total war and powerful modern states with the means to organize mass killing all contributed.",
      ),
      h("Cases to know"),
      list(
        "Armenians in the Ottoman Empire (1915–1923): during World War I, Ottoman authorities deported and massacred Armenians, about 1 million or more killed, on the claim that they supported Russia.",
        "Ukraine in the Soviet Union (1932–1933, the Holodomor): Stalin's forced collectivization and grain seizures caused a famine that killed millions of Ukrainians.",
        "The Holocaust (1941–1945): Nazi Germany systematically murdered about 6 million Jews, along with Roma, disabled people and others, in death camps like Auschwitz and in mass shootings.",
        "Cambodia (1975–1979): the communist Khmer Rouge under Pol Pot emptied the cities to create a rural society. About 1.5 to 2 million people died from execution, forced labor and starvation.",
        "Rwanda (1994): Hutu extremists killed about 800,000 people, mostly Tutsi, in roughly 100 days. Colonial-era ethnic classification by Belgium had hardened Hutu–Tutsi divisions.",
      ),
      h("The response"),
      list(
        "The word genocide was coined in 1944 by the lawyer Raphael Lemkin. The UN Genocide Convention (1948) made it an international crime.",
        "The Nuremberg Trials (1945–1946) put Nazi leaders on trial. Later international tribunals tried leaders for Rwanda and the former Yugoslavia.",
      ),
      mistake(
        "Genocide means trying to destroy a national, ethnic, racial or religious group. Know at least two examples from different regions and decades for essays.",
      ),
    ],
    definitions: [
      {
        term: "Genocide",
        meaning: "Acts intended to destroy, in whole or in part, a national, ethnic, racial or religious group.",
      },
      {
        term: "Holocaust",
        meaning: "Nazi Germany's systematic murder of about 6 million Jews and millions of others.",
      },
      {
        term: "Armenian genocide",
        meaning: "Ottoman deportations and mass killings of Armenians during and after World War I.",
      },
      {
        term: "Holodomor",
        meaning: "1932–1933 man-made famine in Soviet Ukraine caused by Stalin's policies.",
      },
      {
        term: "Khmer Rouge",
        meaning: "Communist regime in Cambodia (1975–1979) responsible for mass killings.",
      },
      {
        term: "Rwandan genocide",
        meaning: "1994 mass killing of Tutsi by Hutu extremists.",
      },
    ],
    videos: topicVids("7-8"),
    resources: topicResources("7-8"),
  },

  // ------------------------------------------------------------------ 7.9
  {
    id: "7-9",
    code: "7.9",
    title: "Causation in Global Conflict",
    summary:
      "Pulls the unit together: what caused the global conflicts of the 20th century, and what were their effects? Imperialism, nationalism, economic crisis and new ideologies drove the wars, which brought down empires and reshaped the world.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain the relative significance of the causes of global conflict in the period 1900 to the present. That's causation: decide which causes mattered most and explain why.",
      ),
      h("Connecting the causes"),
      list(
        "Imperialism and nationalism caused World War I.",
        "World War I helped cause the Russian Revolution, the fall of the Ottoman Empire and an unstable peace.",
        "The unstable peace plus the Great Depression helped fascism rise.",
        "Fascist aggression and Japanese imperialism caused World War II.",
        "World War II weakened European empires and created the U.S.–Soviet rivalry, which set up Unit 8: the Cold War and decolonization.",
      ),
      h("A thesis that would earn the point"),
      p(
        "\"Although the Treaty of Versailles created resentment in Germany, the Great Depression was the most significant cause of World War II because mass unemployment helped the Nazis win power, and Hitler's aggressive expansion then led directly to war in 1939.\"",
      ),
      mistake(
        "\"Relative significance\" means ranking causes. Say which mattered most and why, rather than giving a list of equal causes.",
      ),
    ],
    definitions: [
      {
        term: "Relative significance",
        meaning: "Judging which causes or effects were most important, with reasons.",
      },
      {
        term: "Long-term vs. short-term causes",
        meaning: "Deep causes that built up over years versus the immediate triggers of an event.",
      },
    ],
    videos: topicVids("7-9", [essayVideo("leq")]),
    resources: topicResources("7-9"),
  },
];

export const unit7ReviewVideos = unitReviewVideos[7];
export const unit7CollegeBoard = collegeBoard(7);
export const unit7Practice = unitPractice(7);
