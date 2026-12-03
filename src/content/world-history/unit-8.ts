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

// AP World History: Modern, Unit 8 — Cold War and Decolonization, c. 1900 to the
// present (8–10% of the exam). Topics and learning objectives follow the CED (Fall 2026).

export const unit8Lessons: Lesson[] = [
  // ------------------------------------------------------------------ 8.1
  {
    id: "8-1",
    code: "8.1",
    title: "Setting the Stage for the Cold War and Decolonization",
    summary:
      "World War II left Europe ruined and the U.S. and USSR as the strongest powers. Hopes for self-rule had been dashed after World War I, but after World War II rising anti-imperial feeling and weakened colonizers led empires to break apart.",
    notes: [
      h("A new balance of power"),
      list(
        "Europe's great powers (Britain, France, Germany) were exhausted, bankrupt or occupied after 1945.",
        "The United States came out richer and stronger. Its economy had boomed in the war, it had the atomic bomb, and its homeland was undamaged.",
        "The Soviet Union had lost about 24 million people but had the largest army in Europe and occupied Eastern Europe.",
        "The technological and economic gains of the victorious nations during the war shifted the global balance of power.",
      ),
      h("Why empires started to break up"),
      list(
        "After World War I, hopes for self-government were largely unfulfilled (7.5).",
        "After World War II, colonial powers were weakened and couldn't afford to hold on.",
        "Colonial soldiers had fought for \"freedom\" against fascism and expected it for themselves.",
        "The Atlantic Charter (1941) and the UN Charter (1945) endorsed self-determination.",
        "Both superpowers opposed old-style European empires, for different reasons.",
      ),
      mistake(
        "Decolonization began right after World War II (India in 1947), but most of Africa became independent around 1960, and some colonies (Angola, Mozambique) only in 1975.",
      ),
    ],
    definitions: [
      {
        term: "Superpower",
        meaning: "A state with overwhelming military and economic power; after 1945, the U.S. and the USSR.",
      },
      {
        term: "Decolonization",
        meaning: "The process by which colonies became independent states, mainly 1945–1975.",
      },
      {
        term: "Atlantic Charter",
        meaning: "1941 U.S.–British statement of war aims, including the right of peoples to choose their government.",
      },
      {
        term: "Balance of power",
        meaning: "The distribution of power among states.",
      },
    ],
    videos: topicVids("8-1"),
    resources: topicResources("8-1"),
  },

  // ------------------------------------------------------------------ 8.2
  {
    id: "8-2",
    code: "8.2",
    title: "The Cold War",
    summary:
      "After 1945, the democratic, capitalist United States and the authoritarian, communist Soviet Union became rival superpowers in a global struggle between capitalism and communism. The Non-Aligned Movement (Sukarno, Nkrumah, Nehru) refused to take either side.",
    notes: [
      h("Two superpowers, two systems"),
      list(
        "United States: democracy, capitalism, free markets.",
        "Soviet Union: one-party communist rule, a state-run economy, no free elections.",
        "Each believed its system should spread and feared the other would dominate the world.",
        "It was called the Cold War because the superpowers never fought each other directly. They competed through alliances, arms races, propaganda, aid and proxy wars.",
      ),
      h("Key early events"),
      list(
        "The Soviet Union set up communist governments in Eastern Europe. Churchill called the division the \"Iron Curtain\" (1946).",
        "Truman Doctrine (1947): the U.S. would support countries resisting communism. This is the policy of containment.",
        "Marshall Plan (1948): U.S. economic aid to rebuild Western Europe, partly to make communism less appealing.",
        "Berlin Blockade and Airlift (1948–1949). Germany was split into West and East.",
        "Space race: the Soviet satellite Sputnik (1957), then the U.S. Moon landing (1969).",
      ),
      h("The Non-Aligned Movement"),
      list(
        "Many newly independent states refused to join either bloc.",
        "Bandung Conference (1955) in Indonesia: Asian and African leaders met to promote cooperation and oppose colonialism.",
        "The Non-Aligned Movement was founded in 1961. Leaders included Sukarno (Indonesia), Kwame Nkrumah (Ghana), Jawaharlal Nehru (India), Gamal Abdel Nasser (Egypt) and Josip Broz Tito (Yugoslavia).",
        "Non-aligned states often took aid from both sides.",
      ),
      mistake(
        "\"Cold\" doesn't mean peaceful. Millions died in proxy wars (8.3). It means the superpowers never fought each other directly.",
      ),
    ],
    definitions: [
      {
        term: "Cold War",
        meaning: "Rivalry (1947–1991) between the U.S. and the USSR, fought through alliances, arms races and proxy wars.",
      },
      {
        term: "Containment",
        meaning: "U.S. policy of stopping the spread of communism.",
      },
      {
        term: "Marshall Plan",
        meaning: "U.S. aid program (1948) to rebuild Western Europe's economies.",
      },
      {
        term: "Iron Curtain",
        meaning: "Churchill's term for the division between communist Eastern Europe and the West.",
      },
      {
        term: "Non-Aligned Movement",
        meaning: "Group of states, founded in 1961, that refused to side with either superpower.",
      },
      {
        term: "Bandung Conference",
        meaning: "1955 meeting of Asian and African states in Indonesia that opposed colonialism.",
      },
    ],
    videos: topicVids("8-2"),
    resources: topicResources("8-2"),
  },

  // ------------------------------------------------------------------ 8.3
  {
    id: "8-3",
    code: "8.3",
    title: "Effects of the Cold War",
    summary:
      "The Cold War produced military alliances (NATO and the Warsaw Pact), the spread of nuclear weapons and proxy wars fought in and between postcolonial states: Korea, Vietnam, Angola, Nicaragua.",
    notes: [
      h("Alliances"),
      list(
        "NATO (North Atlantic Treaty Organization, 1949): the U.S., Canada and Western European states promised mutual defense.",
        "Warsaw Pact (1955): the Soviet Union and its Eastern European satellite states.",
      ),
      h("Nuclear proliferation"),
      list(
        "The U.S. had the bomb in 1945, the USSR in 1949, then Britain, France and China, and later India, Pakistan and others.",
        "An arms race built tens of thousands of warheads. Mutually assured destruction (MAD) meant that a full nuclear war would destroy both sides, which discouraged direct war.",
        "The Cuban Missile Crisis (1962) was the closest the world came to nuclear war.",
      ),
      h("Proxy wars"),
      list(
        "In a proxy war, the superpowers back opposing sides instead of fighting each other directly.",
        "Korean War (1950–1953): communist North Korea, backed by the USSR and China, invaded the South, which was backed by the U.S. and the UN. It ended in a stalemate at the 38th parallel.",
        "Vietnam War (to 1975): the U.S. fought to stop communist North Vietnam and lost. Vietnam was unified under communism.",
        "Angolan Civil War (1975–2002): after independence from Portugal, the Soviet- and Cuban-backed MPLA fought rebels backed by the U.S. and South Africa.",
        "Nicaragua: the U.S. backed the Contras against the leftist Sandinista government in the 1980s.",
        "Afghanistan (1979–1989): the U.S. armed fighters resisting the Soviet invasion.",
      ),
      analogy(
        "A proxy war is like two rival older kids who won't fight each other, so each one backs a different younger kid in a fight and supplies the punches.",
      ),
      mistake(
        "Most proxy wars were fought in Asia, Africa and Latin America, often in states that had just won independence. The CED says \"between and within postcolonial states.\"",
      ),
    ],
    definitions: [
      {
        term: "NATO",
        meaning: "Western military alliance formed in 1949 for mutual defense against the USSR.",
      },
      {
        term: "Warsaw Pact",
        meaning: "Military alliance of the USSR and Eastern European communist states (1955).",
      },
      {
        term: "Proxy war",
        meaning: "War in which superpowers support opposing sides instead of fighting directly.",
      },
      {
        term: "Nuclear proliferation",
        meaning: "The spread of nuclear weapons to more countries.",
      },
      {
        term: "Mutually assured destruction (MAD)",
        meaning: "The idea that nuclear war would destroy both sides, so neither would start one.",
      },
      {
        term: "Cuban Missile Crisis",
        meaning: "1962 standoff over Soviet missiles in Cuba; the closest the Cold War came to nuclear war.",
      },
    ],
    videos: topicVids("8-3"),
    resources: topicResources("8-3"),
  },

  // ------------------------------------------------------------------ 8.4
  {
    id: "8-4",
    code: "8.4",
    title: "Spread of Communism After 1900",
    summary:
      "Internal conflict and Japanese invasion helped the Chinese Communists win power in 1949. Mao's Great Leap Forward caused a massive famine. Movements to redistribute land spread through Asia, Africa and Latin America: Vietnam, Mengistu's Ethiopia, Kerala in India and the Shah's White Revolution in Iran.",
    notes: [
      h("Communist revolution in China"),
      list(
        "Internal tension: after 1911 China was divided among warlords. Then the Nationalists (Guomindang, led by Chiang Kai-shek) fought the Communists (led by Mao Zedong) in a civil war.",
        "Japanese aggression: Japan's invasion (1937–1945) weakened the Nationalists, while the Communists won peasant support by fighting the Japanese and promising land reform.",
        "In 1949 the Communists won and founded the People's Republic of China. The Nationalists fled to Taiwan.",
      ),
      h("Mao's economic policies"),
      list(
        "Land redistribution from landlords (many of whom were killed), then collectivization.",
        "Great Leap Forward (1958–1962): an attempt to industrialize rapidly through huge communes and backyard steel furnaces. Grain was taken despite falling harvests, causing a famine that killed tens of millions (estimates range from about 15 to 45 million).",
        "Cultural Revolution (1966–1976): Mao's Red Guards attacked \"old\" culture and his rivals, causing chaos and persecution.",
      ),
      h("Land and resource redistribution elsewhere"),
      list(
        "Vietnam: Ho Chi Minh's communist movement combined independence from France with land reform.",
        "Ethiopia: Mengistu Haile Mariam's Marxist government (from 1974) nationalized land, with brutal repression and famine.",
        "India: the state of Kerala elected a communist government (1957) that carried out land reform within a democracy.",
        "Iran: the Shah's White Revolution (1963) redistributed land and modernized from the top down. It was not communist; it was meant partly to head off a communist revolution.",
      ),
      mistake(
        "Not every land reform was communist. The CED says movements to redistribute land were \"sometimes\" communist or socialist. Iran's White Revolution was led by a pro-Western monarch.",
      ),
    ],
    definitions: [
      {
        term: "Mao Zedong",
        meaning: "Leader of the Chinese Communist Party who founded the People's Republic of China in 1949.",
      },
      {
        term: "Great Leap Forward",
        meaning: "Mao's 1958–1962 plan for rapid industrialization through communes; caused a massive famine.",
      },
      {
        term: "Cultural Revolution",
        meaning: "1966–1976 campaign by Mao against \"old\" culture and rivals; widespread persecution.",
      },
      {
        term: "Land reform",
        meaning: "Redistributing land from large landowners to peasants.",
      },
      {
        term: "White Revolution",
        meaning: "The Shah of Iran's 1963 top-down reforms, including land redistribution.",
      },
    ],
    videos: topicVids("8-4"),
    resources: topicResources("8-4"),
  },

  // ------------------------------------------------------------------ 8.5
  {
    id: "8-5",
    code: "8.5",
    title: "Decolonization After 1900",
    summary:
      "Nationalist leaders (the Indian National Congress, Ho Chi Minh, Nkrumah, Nasser) sought autonomy or independence. Some colonies negotiated independence (India, Ghana, French West Africa), while others fought for it (Algeria, Angola, Vietnam). Regional, religious and ethnic movements (the Muslim League, Biafra, Québécois separatism) challenged colonial and inherited borders.",
    notes: [
      h("Nationalist leaders and parties"),
      list(
        "Indian National Congress (Gandhi, Nehru): led mass nonviolent campaigns. India became independent in 1947.",
        "Ho Chi Minh (Vietnam): a communist nationalist who fought Japan and then France.",
        "Kwame Nkrumah (Gold Coast, now Ghana): used strikes and boycotts. In 1957 Ghana became the first sub-Saharan colony to win independence.",
        "Gamal Abdel Nasser (Egypt): overthrew the British-backed king (1952) and nationalized the Suez Canal (1956).",
      ),
      h("Negotiated independence"),
      list(
        "India from Britain (1947).",
        "The Gold Coast (Ghana) from Britain (1957).",
        "French West Africa: France granted independence to most of its West African colonies peacefully around 1960.",
      ),
      h("Independence through armed struggle"),
      list(
        "Algeria from France (1954–1962): a brutal war, because about a million French settlers lived there and France considered Algeria part of France.",
        "Angola from Portugal (1961–1974): Portugal's dictatorship refused to let go until its own revolution in 1974.",
        "Vietnam from France: the Viet Minh defeated France at Dien Bien Phu (1954).",
        "Kenya: the Mau Mau uprising against British settlers (1950s).",
      ),
      h("Regional, religious and ethnic movements"),
      list(
        "Muslim League (British India): led by Muhammad Ali Jinnah, it demanded a separate Muslim state, which led to Pakistan.",
        "Biafra (Nigeria, 1967–1970): the Igbo-majority southeast tried to secede. A civil war and famine followed, and the attempt failed.",
        "Québécois separatism (Canada): a movement for Quebec's independence or autonomy, with referendums in 1980 and 1995.",
      ),
      h("What decided the path?"),
      p(
        "Colonies with many European settlers (Algeria, Kenya, Southern Rhodesia) or with stubborn colonial rulers (Portugal) tended to require armed struggle. Others negotiated.",
      ),
      mistake(
        "Don't say all decolonization was violent, or that it was all peaceful. The exam wants you to compare negotiated and armed paths and explain why they differed.",
      ),
    ],
    definitions: [
      {
        term: "Kwame Nkrumah",
        meaning: "Leader of Ghana's independence (1957) and a champion of Pan-Africanism.",
      },
      {
        term: "Ho Chi Minh",
        meaning: "Vietnamese communist nationalist who led the fight for independence from France.",
      },
      {
        term: "Gamal Abdel Nasser",
        meaning: "Egyptian leader who nationalized the Suez Canal and promoted Arab nationalism.",
      },
      {
        term: "Muslim League",
        meaning: "Party that demanded a separate Muslim state in South Asia (Pakistan).",
      },
      {
        term: "Algerian War",
        meaning: "1954–1962 armed struggle in which Algeria won independence from France.",
      },
      {
        term: "Biafra",
        meaning: "Region that tried to secede from Nigeria (1967–1970), leading to civil war.",
      },
    ],
    videos: topicVids("8-5"),
    resources: topicResources("8-5"),
  },

  // ------------------------------------------------------------------ 8.6
  {
    id: "8-6",
    code: "8.6",
    title: "Newly Independent States",
    summary:
      "Redrawn borders created new states (Pakistan, Israel, Cambodia), sometimes with violence and huge population movements: the Partition of India and the creation of Israel. New governments often guided their economies (Nasser, Indira Gandhi, Nyerere, Bandaranaike), and people from former colonies migrated to the old imperial centers.",
    notes: [
      h("New borders, new conflicts"),
      list(
        "Partition of India (1947): British India was split into Hindu-majority India and Muslim-majority Pakistan. About 10 to 15 million people fled across the new borders, and up to a million or more died in communal violence. Kashmir remains disputed.",
        "Creation of Israel (1948): the end of the British mandate in Palestine and a UN partition plan led to Israel's founding and war with neighboring Arab states. About 700,000 Palestinian Arabs fled or were expelled (the Nakba).",
        "Cambodia (independent from France in 1953) was one of the new states formed from French Indochina.",
        "Africa's colonial borders were mostly kept, even where they split or combined ethnic groups.",
      ),
      h("Governments guiding economic life"),
      list(
        "Many new states chose a strong state role to develop quickly.",
        "Egypt: Nasser nationalized industries and the Suez Canal, carried out land reform and built the Aswan High Dam.",
        "India: Indira Gandhi nationalized banks and promoted the Green Revolution (9.1).",
        "Tanzania: Julius Nyerere's Ujamaa (\"familyhood\") African socialism created collective villages. It had mixed results.",
        "Sri Lanka: Sirimavo Bandaranaike, the world's first female prime minister (1960), nationalized key industries.",
      ),
      h("Migration to the former imperial centers"),
      list(
        "South Asians and Caribbean people moved to Britain, Algerians to France, Filipinos to the United States.",
        "They usually settled in major cities, which kept cultural and economic ties between former colonies and the metropole (the former colonizing country).",
      ),
      mistake(
        "Independence didn't end problems. Borders drawn by colonizers, weak economies and Cold War interference caused conflict in many new states.",
      ),
    ],
    definitions: [
      {
        term: "Partition of India",
        meaning: "1947 division of British India into India and Pakistan; caused mass migration and violence.",
      },
      {
        term: "Metropole",
        meaning: "The home country of a colonial empire, such as Britain or France.",
      },
      {
        term: "Ujamaa",
        meaning: "Julius Nyerere's African socialism in Tanzania, based on collective villages.",
      },
      {
        term: "Nationalization",
        meaning: "A government taking ownership of private industries or resources.",
      },
      {
        term: "Sirimavo Bandaranaike",
        meaning: "Sri Lankan leader, the world's first female prime minister (1960).",
      },
    ],
    videos: topicVids("8-6"),
    resources: topicResources("8-6"),
  },

  // ------------------------------------------------------------------ 8.7
  {
    id: "8-7",
    code: "8.7",
    title: "Global Resistance to Established Power Structures After 1900",
    summary:
      "Many people challenged the century's wars and injustices, and Gandhi, Martin Luther King Jr. and Nelson Mandela used nonviolence to bring change. Other responses intensified conflict: military regimes (Pinochet, Franco, Idi Amin), the arms trade, and movements that attacked civilians (the Shining Path, al-Qaeda).",
    notes: [
      h("Nonviolent resistance"),
      list(
        "Mohandas Gandhi (India): satyagraha (\"truth force\"), nonviolent civil disobedience such as the Salt March (1930) and boycotts of British goods.",
        "Martin Luther King Jr. (U.S.): inspired by Gandhi, he led boycotts, sit-ins and marches for civil rights (the March on Washington, 1963).",
        "Nelson Mandela (South Africa): led the African National Congress against apartheid. After the government's violence, the ANC turned to armed sabotage in 1961, and Mandela was imprisoned for 27 years. Released in 1990, he worked for peaceful reconciliation and became president in 1994.",
        "Anti-war and anti-nuclear movements also challenged the wars of the century.",
      ),
      h("Responses that intensified conflict"),
      list(
        "Militaries and militarized states often responded to conflict in ways that made it worse.",
        "Chile under Augusto Pinochet: a U.S.-backed 1973 coup overthrew the elected socialist Salvador Allende. Thousands of opponents were killed or \"disappeared.\"",
        "Spain under Francisco Franco: won the Spanish Civil War (1936–1939) and ruled as a dictator until 1975.",
        "Uganda under Idi Amin (1971–1979): brutal military rule, and expelled Uganda's Asian minority.",
        "The military-industrial complex and the weapons trade: the arms race and arms sales fueled conflicts worldwide. President Eisenhower warned about the military-industrial complex in 1961.",
      ),
      h("Movements that used violence against civilians"),
      list(
        "Shining Path (Peru, from 1980): a Maoist insurgency that killed thousands of civilians.",
        "Al-Qaeda: an Islamist terrorist network responsible for the September 11, 2001 attacks on the United States.",
      ),
      mistake(
        "Mandela isn't purely an example of nonviolence. The ANC used sabotage after peaceful protest was crushed, but the CED groups him with nonviolence because of his peaceful transition and reconciliation.",
      ),
    ],
    definitions: [
      {
        term: "Civil disobedience",
        meaning: "Peacefully refusing to obey unjust laws to bring about change.",
      },
      {
        term: "Apartheid",
        meaning: "South Africa's system of legal racial segregation (1948–1994).",
      },
      {
        term: "Nelson Mandela",
        meaning: "Anti-apartheid leader, imprisoned 27 years, elected South Africa's president in 1994.",
      },
      {
        term: "Military-industrial complex",
        meaning: "The close relationship between a nation's military and the arms industry.",
      },
      {
        term: "Augusto Pinochet",
        meaning: "Chilean general who seized power in 1973 and ruled as a repressive dictator.",
      },
      {
        term: "Shining Path",
        meaning: "Maoist insurgent group in Peru that used violence against civilians.",
      },
    ],
    videos: topicVids("8-7"),
    resources: topicResources("8-7"),
  },

  // ------------------------------------------------------------------ 8.8
  {
    id: "8-8",
    code: "8.8",
    title: "End of the Cold War",
    summary:
      "The Cold War ended because of U.S. military and technological advances, the Soviet Union's costly failed war in Afghanistan, and economic weakness and public discontent in communist countries. Gorbachev's reforms couldn't save the system, Eastern Europe broke free in 1989, and the USSR collapsed in 1991.",
    notes: [
      h("Causes (from the CED)"),
      list(
        "U.S. military and technological advances: Reagan's huge defense build-up in the 1980s (including the proposed \"Star Wars\" missile defense) put pressure on a weaker Soviet economy to keep up.",
        "The Soviet invasion of Afghanistan (1979–1989): a costly failure against U.S.-armed mujahideen fighters, sometimes called the Soviets' Vietnam.",
        "Economic weakness: the planned economy produced shortages, poor-quality goods and stagnation, and falling oil prices in the 1980s hurt.",
        "Public discontent: people across the Eastern bloc wanted freedom and consumer goods. In Poland, the Solidarity trade union (led by Lech Wałęsa) challenged the communist government.",
      ),
      h("Gorbachev's reforms"),
      list(
        "Mikhail Gorbachev became Soviet leader in 1985.",
        "Glasnost (\"openness\"): more freedom of speech and press.",
        "Perestroika (\"restructuring\"): some market reforms in the economy.",
        "He refused to send troops to keep Eastern Europe communist.",
        "His reforms unleashed criticism and nationalism that the system couldn't survive.",
      ),
      h("The end"),
      list(
        "1989: revolutions across Eastern Europe, mostly peaceful. The Berlin Wall fell in November 1989.",
        "1990: Germany reunified.",
        "1991: a failed coup by hardliners, then the Soviet Union broke into 15 independent republics (December 1991).",
      ),
      mistake(
        "The Soviet Union wasn't defeated in a war. It collapsed from economic weakness, a costly war, reform it couldn't control, and nationalist and popular pressure.",
      ),
    ],
    definitions: [
      {
        term: "Mikhail Gorbachev",
        meaning: "Last Soviet leader (1985–1991); introduced glasnost and perestroika.",
      },
      {
        term: "Glasnost",
        meaning: "\"Openness\": Gorbachev's policy allowing more free speech.",
      },
      {
        term: "Perestroika",
        meaning: "\"Restructuring\": Gorbachev's economic reforms.",
      },
      {
        term: "Solidarity",
        meaning: "Polish independent trade union that challenged communist rule in the 1980s.",
      },
      {
        term: "Fall of the Berlin Wall",
        meaning: "November 1989 opening of the wall dividing Berlin; a symbol of the end of the Cold War.",
      },
    ],
    videos: topicVids("8-8"),
    resources: topicResources("8-8"),
  },

  // ------------------------------------------------------------------ 8.9
  {
    id: "8-9",
    code: "8.9",
    title: "Causation in the Age of the Cold War and Decolonization",
    summary:
      "Pulls the unit together: how the Cold War and decolonization shaped each other. Superpower rivalry influenced how colonies won independence and what happened after, and new states tried to stay non-aligned or became Cold War battlegrounds.",
    notes: [
      h("What this topic asks you to do"),
      p(
        "The CED learning objective is: explain the extent to which the effects of the Cold War were similar in the Eastern and Western Hemispheres. This combines causation with comparison.",
      ),
      h("How the two stories connect"),
      list(
        "Cold War rivalry pressured European empires to let go, because both superpowers opposed old-style colonialism.",
        "But the superpowers also intervened in new states: proxy wars in Vietnam, Angola and Nicaragua, and coups in Chile and the Congo.",
        "New states used non-alignment to get aid from both sides.",
        "Communist movements often merged with independence movements (Vietnam).",
      ),
      h("Similarities and differences across hemispheres"),
      list(
        "Similar: proxy wars and superpower-backed regimes in both (Korea and Vietnam in the East, Nicaragua and Chile in the West).",
        "Different: most of the Western Hemisphere (Latin America) was already independent, so the Cold War there meant U.S. intervention against leftist governments, not decolonization.",
      ),
      h("A thesis that would earn the point"),
      p(
        "\"The Cold War had similar effects in both hemispheres because the superpowers fought proxy wars in Asia and Latin America, but its effects differed because in Africa and Asia it shaped decolonization, while in Latin America it mostly led to U.S.-backed military regimes.\"",
      ),
      mistake(
        "For a \"to what extent\" comparison, take a clear position and give both a similarity and a difference.",
      ),
    ],
    definitions: [
      {
        term: "Comparison",
        meaning: "Historical reasoning that explains similarities and differences, and why they existed.",
      },
      {
        term: "Coup",
        meaning: "A sudden, often military, seizure of government power.",
      },
    ],
    videos: topicVids("8-9", [essayVideo("leq")]),
    resources: topicResources("8-9"),
  },
];

export const unit8ReviewVideos = unitReviewVideos[8];
export const unit8CollegeBoard = collegeBoard(8);
export const unit8Practice = unitPractice(8);
