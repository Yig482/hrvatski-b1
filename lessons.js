// Lesson content. Each lesson: reading text (read-aloud), vocab, grammar, quiz.
// Question types: mc (multiple choice), gap (fill the gap), write (write a sentence), text (short text, self-checked)
// accept: list of correct answers (case and punctuation are ignored)

window.LESSONS = [
{
  id: 1, level: "A1", title: "Pozdravi", en: "Greetings and sounds",
  goal: "Say hello, ask how someone is, and pronounce Croatian letters.",
  text: [
    { hr: "Bok! Ja sam Ana. Kako si?", en: "Hi! I'm Ana. How are you?" },
    { hr: "Bok, Ana! Ja sam Marko. Dobro sam, hvala. A ti?", en: "Hi, Ana! I'm Marko. I'm fine, thanks. And you?" },
    { hr: "I ja sam dobro. Drago mi je!", en: "I'm fine too. Nice to meet you!" },
    { hr: "I meni! Doviđenja!", en: "Me too! Goodbye!" },
    { hr: "U kafiću: Dobar dan! Kako ste? Dobro, hvala. A vi?", en: "In the café: Good day! How are you (polite)? Fine, thanks. And you?" }
  ],
  vocab: [
    ["bok", "hi / bye (casual)"], ["dobro jutro", "good morning"], ["dobar dan", "good day"],
    ["dobra večer", "good evening"], ["laku noć", "good night"], ["doviđenja", "goodbye"],
    ["hvala", "thank you"], ["molim", "please / you're welcome"], ["kako si?", "how are you? (ti)"],
    ["kako ste?", "how are you? (vi, polite)"], ["drago mi je", "nice to meet you"], ["oprostite", "excuse me"]
  ],
  grammar: `<p><b>Sounds</b> (every letter is pronounced):</p>
<p>č = hard ч · ć = soft ч · š = ш · ž = ж · c = ц · j = й · dž = hard дж · đ = soft дж · lj = ль · nj = нь</p>
<p><b>ti</b> = a friend, one person you know. <b>vi</b> = polite, or more than one person.</p>`,
  quiz: [
    { type: "mc", q: "What does \"bok\" mean?", options: ["hi / bye", "thank you", "please", "good night"], a: 0 },
    { type: "mc", q: "Ask a shop assistant politely: \"How are you?\"", options: ["Kako ste?", "Kako si?", "Dobro sam", "Drago mi je"], a: 0 },
    { type: "mc", q: "How is \"lj\" in \"ljubav\" pronounced?", options: ["like Bulgarian ль (one soft sound)", "л + й, two sounds", "like ж", "like ц"], a: 0 },
    { type: "mc", q: "\"Molim\" can mean…", options: ["please / you're welcome", "thank you", "sorry", "goodbye"], a: 0 },
    { type: "mc", q: "You walk into a bar at 8 pm. You say…", options: ["Dobra večer!", "Dobro jutro!", "Laku noć!", "Dobar dan!"], a: 0, why: "Laku noć is for leaving / going to sleep." },
    { type: "gap", q: "Dobro ___, hvala. (I'm fine, thanks.)", accept: ["sam"] },
    { type: "gap", q: "Drago ___ je! (Nice to meet you!)", accept: ["mi"] },
    { type: "gap", q: "Kako ___? (to a friend)", accept: ["si"] },
    { type: "gap", q: "Dobar ___! (Good day!)", accept: ["dan"] },
    { type: "write", q: "Good morning!", accept: ["dobro jutro"] },
    { type: "write", q: "Nice to meet you!", accept: ["drago mi je"] },
    { type: "write", q: "I'm Yoana.", accept: ["ja sam yoana", "ja sam joana", "ja sam jovana"], pattern: "^(ja )?sam [a-zčćšžđ]+$" },
    { type: "text", q: "Write a short greeting to a new classmate: say hi, say your name, ask how they are.", model: "Bok! Ja sam Yoana. Kako si?", check: ["a greeting (Bok / Dobar dan)", "Ja sam + name", "Kako si?"] }
  ]
},
{
  id: 2, level: "A1", title: "Tko sam ja?", en: "To be, where I'm from",
  goal: "Use biti (to be) and say where you're from.",
  text: [
    { hr: "Ja sam Petra. Ja sam studentica. Ja sam iz Zagreba.", en: "I'm Petra. I'm a student. I'm from Zagreb." },
    { hr: "Moj prijatelj je Ivan. On je student. On je iz Splita.", en: "My friend is Ivan. He's a student. He's from Split." },
    { hr: "Mi smo prijatelji. Danas nismo na faksu.", en: "We are friends. Today we're not at uni." },
    { hr: "Odakle si ti? Ja sam iz Sofije. Ja sam Bugarka.", en: "Where are you from? I'm from Sofia. I'm Bulgarian." },
    { hr: "Oni su Hrvati, a ona je Bugarka.", en: "They are Croats, and she is Bulgarian." }
  ],
  vocab: [
    ["student / studentica", "student (m / f)"], ["prijatelj / prijateljica", "friend (m / f)"],
    ["iz", "from"], ["odakle si?", "where are you from?"], ["Bugarka / Bugarin", "Bulgarian (f / m)"],
    ["Hrvatica / Hrvat", "Croatian (f / m)"], ["moj / moja", "my (m / f)"], ["danas", "today"],
    ["faks", "uni (casual)"], ["iz Sofije, iz Zagreba, iz Bugarske", "from Sofia, Zagreb, Bulgaria"]
  ],
  grammar: `<table><tr><th></th><th>is</th><th>is not</th></tr>
<tr><td>ja</td><td>sam</td><td>nisam</td></tr><tr><td>ti</td><td>si</td><td>nisi</td></tr>
<tr><td>on/ona</td><td>je</td><td>nije</td></tr><tr><td>mi</td><td>smo</td><td>nismo</td></tr>
<tr><td>vi</td><td>ste</td><td>niste</td></tr><tr><td>oni</td><td>su</td><td>nisu</td></tr></table>
<p>Same as Bulgarian съм, си, е, сме, сте, са. Learn "iz Zagreba / iz Sofije" as fixed phrases for now.</p>`,
  quiz: [
    { type: "mc", q: "\"Odakle si?\" means…", options: ["Where are you from?", "Where are you?", "How are you?", "Who are you?"], a: 0 },
    { type: "mc", q: "\"They are\"", options: ["oni su", "oni sa", "oni smo", "oni je"], a: 0 },
    { type: "mc", q: "A female student is a…", options: ["studentica", "student", "studentka", "studenta"], a: 0 },
    { type: "mc", q: "\"I'm not tired\" (woman)", options: ["Nisam umorna.", "Ne sam umorna.", "Nisi umorna.", "Nije umorna."], a: 0 },
    { type: "mc", q: "A Bulgarian woman is a…", options: ["Bugarka", "Bugarin", "Bugarkinja", "Bugarska"], a: 0, why: "Bugarska is the country." },
    { type: "gap", q: "Mi ___ prijatelji.", accept: ["smo"] },
    { type: "gap", q: "Ti ___ iz Sofije?", accept: ["si"] },
    { type: "gap", q: "Ona ___ Hrvatica.", accept: ["je"] },
    { type: "gap", q: "Vi ___ studenti.", accept: ["ste"] },
    { type: "write", q: "I am from Sofia.", accept: ["ja sam iz sofije", "iz sofije sam"] },
    { type: "write", q: "He is not a student.", accept: ["on nije student", "nije student"] },
    { type: "write", q: "We are friends.", accept: ["mi smo prijatelji", "prijatelji smo"] },
    { type: "text", q: "Introduce yourself: name, where you're from, what you do.", model: "Bok! Ja sam Yoana. Ja sam iz Sofije. Ja sam Bugarka. Ja sam studentica u Zagrebu.", check: ["Ja sam + name", "iz + city", "Bugarka / studentica"] }
  ]
},
{
  id: 3, level: "A1", title: "Što radiš?", en: "Present tense verbs",
  goal: "Conjugate the three verb types in the present tense.",
  text: [
    { hr: "Ana radi u Zagrebu. Ona govori hrvatski i engleski.", en: "Ana works in Zagreb. She speaks Croatian and English." },
    { hr: "Marko uči hrvatski. On čita puno.", en: "Marko is learning Croatian. He reads a lot." },
    { hr: "Navečer oni piju čaj i razgovaraju.", en: "In the evening they drink tea and talk." },
    { hr: "Ana pita: Imaš li vremena sutra? Marko kaže: Imam!", en: "Ana asks: Do you have time tomorrow? Marko says: I do!" }
  ],
  vocab: [
    ["raditi", "to work / to do"], ["govoriti", "to speak"], ["učiti", "to learn / study"],
    ["čitati", "to read"], ["imati", "to have"], ["piti", "to drink"], ["razgovarati", "to talk"],
    ["pitati", "to ask"], ["kaže", "says"], ["puno", "a lot"], ["navečer", "in the evening"], ["sutra", "tomorrow"]
  ],
  grammar: `<table><tr><th></th><th>-im</th><th>-am</th><th>-em</th></tr>
<tr><td>ja</td><td>govorim</td><td>čitam</td><td>pijem</td></tr>
<tr><td>ti</td><td>govoriš</td><td>čitaš</td><td>piješ</td></tr>
<tr><td>on/ona</td><td>govori</td><td>čita</td><td>pije</td></tr>
<tr><td>mi</td><td>govorimo</td><td>čitamo</td><td>pijemo</td></tr>
<tr><td>vi</td><td>govorite</td><td>čitate</td><td>pijete</td></tr>
<tr><td>oni</td><td><b>govore</b></td><td><b>čitaju</b></td><td><b>piju</b></td></tr></table>
<p>The "oni" form is the tricky one: -im → <b>-e</b>, -am → <b>-aju</b>, -em → <b>-u</b>.</p>`,
  quiz: [
    { type: "mc", q: "oni (govoriti)", options: ["govore", "govoru", "govoriju", "govorimo"], a: 0 },
    { type: "mc", q: "oni (čitati)", options: ["čitaju", "čitu", "čite", "čitamo"], a: 0 },
    { type: "mc", q: "oni (piti)", options: ["piju", "pije", "pijete", "pilu"], a: 0 },
    { type: "mc", q: "ona (imati)", options: ["ima", "imam", "imaju", "ime"], a: 0 },
    { type: "gap", q: "Mi ___ (raditi) u Zagrebu.", accept: ["radimo"] },
    { type: "gap", q: "Ti ___ (govoriti) hrvatski?", accept: ["govoriš"] },
    { type: "gap", q: "Vi ___ (čitati) puno.", accept: ["čitate"] },
    { type: "gap", q: "Oni ___ (raditi) navečer.", accept: ["rade"] },
    { type: "gap", q: "Ja ___ (piti) čaj.", accept: ["pijem"] },
    { type: "write", q: "They speak Croatian.", accept: ["oni govore hrvatski", "govore hrvatski"] },
    { type: "write", q: "We learn Croatian.", accept: ["mi učimo hrvatski", "učimo hrvatski"] },
    { type: "write", q: "Do you (ti) have time?", accept: ["imaš li vremena"] },
    { type: "text", q: "Write 3 sentences about what you and your friends do. Use 3 different verbs.", model: "Ja učim hrvatski. Moja prijateljica radi u kafiću. Navečer mi pijemo čaj.", check: ["3 different verbs", "correct endings for each person"] }
  ]
},
{
  id: 4, level: "A1", title: "U kafiću", en: "Ordering: the accusative",
  goal: "Order food and drinks. Feminine -a becomes -u.",
  text: [
    { hr: "Konobar: Dobar dan, izvolite?", en: "Waiter: Good day, what would you like?" },
    { hr: "Ana: Kavu s mlijekom, molim.", en: "Ana: A coffee with milk, please." },
    { hr: "Marko: Ja želim čaj i vodu.", en: "Marko: I want tea and water." },
    { hr: "Konobar: Želite li tortu? Ana: Da, čokoladnu tortu, molim.", en: "Waiter: Would you like cake? Ana: Yes, chocolate cake, please." },
    { hr: "Marko: Imate li salvetu? Konobar: Naravno, izvolite.", en: "Marko: Do you have a napkin? Waiter: Of course, here you go." },
    { hr: "Ana: Račun, molim!", en: "Ana: The bill, please!" }
  ],
  vocab: [
    ["konobar", "waiter"], ["izvolite", "here you go / what would you like"], ["s mlijekom", "with milk"],
    ["kava → kavu", "coffee"], ["voda → vodu", "water"], ["torta → tortu", "cake"], ["salveta → salvetu", "napkin"],
    ["čaj", "tea (stays the same)"], ["sok", "juice (stays the same)"], ["račun", "bill"], ["naravno", "of course"]
  ],
  grammar: `<p>When a noun is the object ("I want <b>it</b>", "I drink <b>it</b>"), feminine nouns change <b>-a → -u</b>:</p>
<p>kava → Pijem kav<b>u</b> · voda → Želim vod<b>u</b> · knjiga → Čitam knjig<b>u</b></p>
<p>Masculine things stay the same: Pijem <b>čaj</b>. Želim <b>sok</b>.</p>
<p><b>Rule: -a → -u, everything else stays.</b></p>`,
  quiz: [
    { type: "mc", q: "\"I want water.\"", options: ["Želim vodu.", "Želim voda.", "Želim vode.", "Želim vodi."], a: 0 },
    { type: "mc", q: "\"We want tea.\"", options: ["Želimo čaj.", "Želimo čaju.", "Želimo čaja.", "Želimo čaji."], a: 0, why: "Čaj is masculine, it stays the same." },
    { type: "mc", q: "\"She reads a book.\"", options: ["Ona čita knjigu.", "Ona čita knjiga.", "Ona čita knjige.", "Ona čita knjigi."], a: 0 },
    { type: "mc", q: "The waiter says \"Izvolite\". He means…", options: ["What would you like? / Here you go", "Goodbye", "Thank you", "Excuse me"], a: 0 },
    { type: "gap", q: "Pijem ___ (kava).", accept: ["kavu"] },
    { type: "gap", q: "Imate li ___ (salveta)?", accept: ["salvetu"] },
    { type: "gap", q: "Želim ___ (sok).", accept: ["sok"] },
    { type: "gap", q: "Oni piju ___ (voda).", accept: ["vodu"] },
    { type: "gap", q: "___, molim. (The bill, please.)", accept: ["račun"] },
    { type: "write", q: "They drink coffee.", accept: ["oni piju kavu", "piju kavu"] },
    { type: "write", q: "Do you (vi) have cake?", accept: ["imate li tortu"] },
    { type: "write", q: "We want tea and water.", accept: ["mi želimo čaj i vodu", "želimo čaj i vodu"] },
    { type: "text", q: "Order in a café: greet the waiter, order a drink and a cake, ask for the bill.", model: "Dobar dan! Kavu s mlijekom i tortu, molim. … Račun, molim. Hvala!", check: ["greeting", "drink + cake with -u where needed", "Račun, molim"] }
  ]
},
{
  id: 5, level: "A1", title: "Jučer", en: "Past tense",
  goal: "Talk about yesterday with biti + -o / -la / -li / -le.",
  text: [
    { hr: "Jučer sam bila na faksu. Ujutro sam pila kavu i čitala knjigu.", en: "Yesterday I was at uni. In the morning I drank coffee and read a book." },
    { hr: "Marko je radio cijeli dan.", en: "Marko worked all day." },
    { hr: "Navečer smo išli u kino. Film je bio dobar.", en: "In the evening we went to the cinema. The film was good." },
    { hr: "Ana nije bila s nama. Ona je učila.", en: "Ana wasn't with us. She was studying." }
  ],
  vocab: [
    ["jučer", "yesterday"], ["ujutro", "in the morning"], ["cijeli dan", "all day"], ["kino", "cinema"],
    ["s nama", "with us"], ["bio / bila / bili / bile", "was (m / f / m pl / f pl)"], ["išli smo", "we went"], ["nisam", "I didn't / I'm not"]
  ],
  grammar: `<p>Like Bulgarian работила съм: <b>biti + verb</b> with -ti dropped.</p>
<table><tr><th></th><th>woman</th><th>man</th></tr>
<tr><td>one</td><td>radi<b>la</b>, pi<b>la</b></td><td>radi<b>o</b>, pi<b>o</b></td></tr>
<tr><td>plural</td><td>radi<b>le</b> (only women)</td><td>radi<b>li</b> (men / mixed)</td></tr></table>
<p>Without a pronoun, sam goes second: <b>Radila sam.</b> Negative: <b>Nisam radila.</b></p>`,
  quiz: [
    { type: "mc", q: "\"He drank water.\"", options: ["On je pio vodu.", "On je pilo vodu.", "On je pila vodu.", "On je pili vodu."], a: 0, why: "Man → -o: pi + o = pio. Pilo is for 'it'." },
    { type: "mc", q: "\"We (mixed group) had coffee.\"", options: ["Mi smo imali kavu.", "Mi smo imale kavu.", "Mi smo imala kavu.", "Mi smo imao kavu."], a: 0 },
    { type: "mc", q: "\"They (men) spoke Croatian.\"", options: ["Oni su pričali hrvatski.", "Oni sa pričali hrvatski.", "Oni su pričala hrvatski.", "Oni smo pričali hrvatski."], a: 0 },
    { type: "mc", q: "\"I (woman) worked.\" — the natural way", options: ["Radila sam.", "Sam radila.", "Radio sam.", "Radila si."], a: 0 },
    { type: "mc", q: "\"Nisam razumjela.\"", options: ["I didn't understand.", "I don't understand.", "I won't understand.", "She didn't understand."], a: 0 },
    { type: "gap", q: "Ona je ___ (čitati) knjigu.", accept: ["čitala"] },
    { type: "gap", q: "On je ___ (raditi) cijeli dan.", accept: ["radio"] },
    { type: "gap", q: "Mi ___ išli u kino.", accept: ["smo"] },
    { type: "gap", q: "Ja ___ bila umorna. (I was NOT)", accept: ["nisam"] },
    { type: "gap", q: "Vi ste ___ (piti) čaj? (you, only women)", accept: ["pile"] },
    { type: "write", q: "I (woman) was in Zagreb.", accept: ["bila sam u zagrebu", "ja sam bila u zagrebu"] },
    { type: "write", q: "They (men) worked yesterday.", accept: ["oni su radili jučer", "radili su jučer", "jučer su radili", "oni su jučer radili"] },
    { type: "write", q: "She didn't drink coffee.", accept: ["ona nije pila kavu", "nije pila kavu"] },
    { type: "text", q: "Write 3 sentences about what you did yesterday.", model: "Jučer sam bila na faksu. Pila sam kavu s prijateljicom. Navečer sam učila.", check: ["sam + -la forms", "at least one -u object", "3 sentences"] }
  ]
},
{
  id: 6, level: "A1", title: "Sutra", en: "Going and the future",
  goal: "Use ići (to go) and the future with ću.",
  text: [
    { hr: "Sutra idem u Sofiju. Ići ću autobusom.", en: "Tomorrow I'm going to Sofia. I'll go by bus." },
    { hr: "Mama će me čekati.", en: "Mom will wait for me." },
    { hr: "U subotu ćemo ići na kavu.", en: "On Saturday we'll go for coffee." },
    { hr: "U nedjelju neću raditi. Odmarat ću se.", en: "On Sunday I won't work. I'll rest." },
    { hr: "A ti? Što ćeš raditi za vikend?", en: "And you? What will you do at the weekend?" }
  ],
  vocab: [
    ["ići", "to go"], ["idem, ideš, ide, idemo, idete, idu", "I go … they go"], ["sutra", "tomorrow"],
    ["autobusom", "by bus"], ["čekati", "to wait"], ["za vikend", "at the weekend"], ["odmarati se", "to rest"],
    ["Idemo na kavu?", "Shall we go for coffee?"], ["neću", "I won't"], ["što", "what"]
  ],
  grammar: `<p><b>ću = ще</b>: ja ću, ti ćeš, on će, mi ćemo, vi ćete, oni će + infinitive.</p>
<p>Most common: verb first, drop the final -i: <b>Radit ću. Pit ću. Čitat ću.</b> But: <b>Ići ću.</b></p>
<p>Won't = <b>neću, nećeš, neće, nećemo, nećete, neće</b> (няма да).</p>
<p>Going <i>to</i> a place uses -u again: Idem u teretan<b>u</b>, u knjižnic<b>u</b>.</p>`,
  quiz: [
    { type: "mc", q: "oni (ići)", options: ["idu", "ide", "idemo", "ideju"], a: 0 },
    { type: "mc", q: "\"I will work.\" — the natural way", options: ["Radit ću.", "Radi ću.", "Ću raditi.", "Radim ću."], a: 0 },
    { type: "mc", q: "\"I won't go.\"", options: ["Neću ići.", "Ne ću ići.", "Nisam ići.", "Ne idem ću."], a: 0 },
    { type: "mc", q: "\"Shall we go for coffee?\"", options: ["Idemo na kavu?", "Idemo na kava?", "Idem na kavu?", "Ići na kavu?"], a: 0 },
    { type: "gap", q: "Mi ___ ići u teretanu. (will)", accept: ["ćemo"] },
    { type: "gap", q: "Oni ___ čitati knjigu. (will)", accept: ["će"] },
    { type: "gap", q: "Ti ___ (ići) u Zagreb? (present)", accept: ["ideš"] },
    { type: "gap", q: "Ja ___ u knjižnicu. (go, present)", accept: ["idem"] },
    { type: "gap", q: "Ona ___ raditi sutra. (won't)", accept: ["neće"] },
    { type: "write", q: "I'm going to the gym.", accept: ["idem u teretanu", "ja idem u teretanu"] },
    { type: "write", q: "We will drink coffee.", accept: ["pit ćemo kavu", "mi ćemo piti kavu"] },
    { type: "write", q: "She will learn Croatian.", accept: ["ona će učiti hrvatski", "učit će hrvatski"] },
    { type: "text", q: "Write your plan for the weekend in 3 sentences (future tense).", model: "U subotu ću ići u teretanu. Poslije ćemo piti kavu. U nedjelju neću raditi.", check: ["ću / ćemo forms", "one neću", "u + -u for places"] }
  ]
},
{
  id: 7, level: "A1", title: "Koliko košta?", en: "Numbers and prices",
  goal: "Count to 100, ask prices, and pay in a shop.",
  text: [
    { hr: "U dućanu. Ana: Koliko košta kruh?", en: "In the shop. Ana: How much is the bread?" },
    { hr: "Prodavač: Kruh košta dva eura.", en: "Shop assistant: The bread costs two euros." },
    { hr: "Ana: A jabuke? Prodavač: Kilogram jabuka košta tri eura.", en: "Ana: And the apples? Assistant: A kilo of apples costs three euros." },
    { hr: "Ana: Uzet ću kruh i kilogram jabuka. Koliko je to ukupno?", en: "Ana: I'll take the bread and a kilo of apples. How much is that in total?" },
    { hr: "Prodavač: Pet eura, molim. Ana: Izvolite deset eura.", en: "Assistant: Five euros, please. Ana: Here's ten euros." },
    { hr: "Prodavač: Evo, pet eura natrag. Hvala, doviđenja!", en: "Assistant: Here, five euros back. Thanks, goodbye!" }
  ],
  vocab: [
    ["jedan, dva, tri, četiri, pet", "1, 2, 3, 4, 5"], ["šest, sedam, osam, devet, deset", "6, 7, 8, 9, 10"],
    ["jedanaest, dvanaest, petnaest", "11, 12, 15"], ["dvadeset, trideset, pedeset, sto", "20, 30, 50, 100"],
    ["dućan", "shop"], ["prodavač / prodavačica", "shop assistant"], ["kruh", "bread"], ["jabuka", "apple"],
    ["uzet ću", "I'll take"], ["ukupno", "in total"], ["skupo / jeftino", "expensive / cheap"], ["preskupo", "too expensive"]
  ],
  grammar: `<p>Prices: <b>jedan euro</b>, but <b>dva / tri / četiri eura</b>, and <b>pet eura</b>, deset eura, sto eura.</p>
<p>So everything except 1 is <b>eura</b>. Easy.</p>
<p>Numbers 11–19 end in <b>-naest</b> (like Bulgarian -найсет): jedanaest, dvanaest, trinaest…</p>`,
  quiz: [
    { type: "mc", q: "\"sedam\" =", options: ["7", "6", "8", "17"], a: 0 },
    { type: "mc", q: "\"three euros\"", options: ["tri eura", "tri euro", "tri eure", "tri eur"], a: 0 },
    { type: "mc", q: "\"jeftino\" means…", options: ["cheap", "expensive", "free", "in total"], a: 0 },
    { type: "mc", q: "20 =", options: ["dvadeset", "dvanaest", "dvadest", "dvadesti"], a: 0 },
    { type: "mc", q: "You want to know the total. You ask…", options: ["Koliko je to ukupno?", "Koliko sati?", "Što je to?", "Gdje je to?"], a: 0 },
    { type: "gap", q: "Kruh ___ dva eura. (costs)", accept: ["košta"] },
    { type: "gap", q: "Pet + pet = ___", accept: ["deset"] },
    { type: "gap", q: "Jedan, dva, tri, ___", accept: ["četiri"] },
    { type: "gap", q: "Uzet ___ jabuke. (I'll take)", accept: ["ću"] },
    { type: "write", q: "How much is the bread?", accept: ["koliko košta kruh"] },
    { type: "write", q: "It's too expensive. (pre- = too)", accept: ["preskupo je", "to je preskupo"] },
    { type: "write", q: "I'll take water.", accept: ["uzet ću vodu", "ja ću uzeti vodu"] },
    { type: "text", q: "Buy two things in a shop: greet, ask the price, say what you'll take, pay.", model: "Dobar dan! Koliko košta kava? Uzet ću kavu i kruh. Izvolite deset eura. Hvala!", check: ["Koliko košta…?", "Uzet ću + -u", "a number + eura"] }
  ]
},
{
  id: 8, level: "A1", title: "Moj tjedan", en: "Days and time",
  goal: "Say what you do on which day and at what time.",
  text: [
    { hr: "U ponedjeljak i srijedu imam predavanja.", en: "On Monday and Wednesday I have lectures." },
    { hr: "U utorak i četvrtak idem u teretanu u sedam sati.", en: "On Tuesday and Thursday I go to the gym at seven." },
    { hr: "U petak radim od devet do pet.", en: "On Friday I work from nine to five." },
    { hr: "U subotu spavam dugo. U nedjelju zovem mamu.", en: "On Saturday I sleep in. On Sunday I call my mom." },
    { hr: "Koliko je sati? Sada je osam i trideset.", en: "What time is it? It's eight thirty now." }
  ],
  vocab: [
    ["ponedjeljak", "Monday"], ["utorak", "Tuesday"], ["srijeda", "Wednesday"], ["četvrtak", "Thursday"],
    ["petak", "Friday"], ["subota", "Saturday"], ["nedjelja", "Sunday"], ["tjedan", "week"],
    ["predavanje / predavanja", "lecture / lectures"], ["Koliko je sati?", "What time is it?"],
    ["od … do", "from … to"], ["zovem", "I call"], ["sada", "now"], ["dugo", "long"]
  ],
  grammar: `<p>"On Monday" = <b>u + day</b>. The -a days take -u again: u srijed<b>u</b>, u subot<b>u</b>, u nedjelj<b>u</b>. The others stay: u ponedjeljak, u petak.</p>
<p>Time: u <b>jedan sat</b> · u <b>dva / tri / četiri sata</b> · u <b>pet … dvanaest sati</b>.</p>`,
  quiz: [
    { type: "mc", q: "Wednesday =", options: ["srijeda", "četvrtak", "utorak", "subota"], a: 0 },
    { type: "mc", q: "\"on Saturday\"", options: ["u subotu", "u subota", "na subotu", "u suboti"], a: 0 },
    { type: "mc", q: "\"at three o'clock\"", options: ["u tri sata", "u tri sati", "u tri sat", "na tri sata"], a: 0 },
    { type: "mc", q: "\"Zovem mamu.\"", options: ["I call my mom.", "I miss my mom.", "I visit my mom.", "I write to my mom."], a: 0 },
    { type: "mc", q: "\"Koliko je sati?\"", options: ["What time is it?", "How many hours?", "How much is it?", "When is it?"], a: 0 },
    { type: "gap", q: "U ___ (Friday) radim.", accept: ["petak"] },
    { type: "gap", q: "Idem u teretanu u sedam ___.", accept: ["sati"] },
    { type: "gap", q: "Radim ___ devet do pet.", accept: ["od"] },
    { type: "gap", q: "U ___ (Sunday) spavam dugo.", accept: ["nedjelju"] },
    { type: "gap", q: "Danas je ___. (Monday)", accept: ["ponedjeljak"] },
    { type: "write", q: "On Monday I have lectures.", accept: ["u ponedjeljak imam predavanja"] },
    { type: "write", q: "I go to the gym at seven.", accept: ["idem u teretanu u sedam", "idem u teretanu u sedam sati", "u sedam idem u teretanu", "u sedam sati idem u teretanu"] },
    { type: "write", q: "What time is it?", accept: ["koliko je sati"] },
    { type: "text", q: "Describe your week: 4 days and what you do on each.", model: "U ponedjeljak imam predavanja. U utorak idem u teretanu. U srijedu učim u knjižnici. U subotu spavam dugo.", check: ["u + day (u srijedu / u subotu)", "4 different days", "present tense verbs"] }
  ]
},
{
  id: 9, level: "A1", title: "Gdje si?", en: "Where: the locative",
  goal: "Say where something or someone is (u Zagrebu, u teretani).",
  text: [
    { hr: "Gdje si? Ja sam u Zagrebu, u Novom Zagrebu.", en: "Where are you? I'm in Zagreb, in Novi Zagreb." },
    { hr: "Ana je na faksu. Marko je u teretani.", en: "Ana is at uni. Marko is at the gym." },
    { hr: "Moja sestra živi u Sofiji.", en: "My sister lives in Sofia." },
    { hr: "Knjiga je na stolu. Kava je u kuhinji.", en: "The book is on the table. The coffee is in the kitchen." },
    { hr: "Prošli vikend sam bila u Grazu.", en: "Last weekend I was in Graz." }
  ],
  vocab: [
    ["gdje", "where"], ["živjeti / živim", "to live / I live"], ["stol → na stolu", "table → on the table"],
    ["kuhinja → u kuhinji", "kitchen → in the kitchen"], ["ured → u uredu", "office → in the office"],
    ["teretana → u teretani", "gym → at the gym"], ["sestra", "sister"], ["prošli vikend", "last weekend"], ["grad", "city"]
  ],
  grammar: `<p><b>Where something IS</b> (u / na + locative):</p>
<p>feminine -a → <b>-i</b>: teretan<b>i</b>, Sofij<b>i</b>, kuhinj<b>i</b></p>
<p>masculine & neuter → <b>-u</b>: Zagreb<b>u</b>, stol<b>u</b>, kin<b>u</b></p>
<p><b>Key contrast:</b> Idem u teretan<b>u</b> (going TO) ↔ Ja sam u teretan<b>i</b> (I'm AT).</p>`,
  quiz: [
    { type: "mc", q: "\"I'm at the gym.\"", options: ["Ja sam u teretani.", "Ja sam u teretanu.", "Ja sam u teretana.", "Ja sam u teretane."], a: 0 },
    { type: "mc", q: "\"I'm going to the gym.\"", options: ["Idem u teretanu.", "Idem u teretani.", "Idem u teretana.", "Idem na teretani."], a: 0 },
    { type: "mc", q: "\"She lives in Sofia.\"", options: ["Ona živi u Sofiji.", "Ona živi u Sofiju.", "Ona živi u Sofija.", "Ona živi u Sofije."], a: 0 },
    { type: "mc", q: "\"on the table\"", options: ["na stolu", "na stol", "na stola", "na stoli"], a: 0 },
    { type: "gap", q: "Marko je u ___ (ured).", accept: ["uredu"] },
    { type: "gap", q: "Živim u ___ (Zagreb).", accept: ["zagrebu"] },
    { type: "gap", q: "Kava je u ___ (kuhinja).", accept: ["kuhinji"] },
    { type: "gap", q: "Bila sam u ___ (kino).", accept: ["kinu"] },
    { type: "gap", q: "Idem u ___ (knjižnica). Careful: going TO!", accept: ["knjižnicu"] },
    { type: "write", q: "I am in Zagreb.", accept: ["ja sam u zagrebu", "u zagrebu sam"] },
    { type: "write", q: "Where are you? (ti)", accept: ["gdje si"] },
    { type: "write", q: "My sister lives in Sofia.", accept: ["moja sestra živi u sofiji", "sestra mi živi u sofiji"] },
    { type: "text", q: "Write where 3 people you know live or are right now.", model: "Moja sestra živi u Sofiji. Moja prijateljica je u teretani. Ja sam u Zagrebu.", check: ["u / na + -i for feminine places", "-u for masculine places", "3 sentences"] }
  ]
},
{
  id: 10, level: "A1", title: "Moj dan", en: "My day (A1 final)",
  goal: "Describe your daily routine. Reflexive verbs with se.",
  text: [
    { hr: "Budim se u sedam sati. Tuširam se i pijem kavu.", en: "I wake up at seven. I shower and drink coffee." },
    { hr: "U osam idem na faks. Predavanja su od devet do jedan.", en: "At eight I go to uni. Lectures are from nine to one." },
    { hr: "Poslije ručam u menzi.", en: "Afterwards I have lunch in the student canteen." },
    { hr: "Popodne učim u knjižnici ili idem u teretanu.", en: "In the afternoon I study in the library or go to the gym." },
    { hr: "Navečer se odmaram, čitam ili gledam film. Idem spavati u jedanaest.", en: "In the evening I rest, read or watch a film. I go to bed at eleven." }
  ],
  vocab: [
    ["buditi se / budim se", "to wake up / I wake up"], ["tuširati se", "to shower"], ["odmarati se", "to rest"],
    ["ručati", "to have lunch"], ["menza", "student canteen"], ["poslije", "after(wards)"], ["popodne", "afternoon"],
    ["ili", "or"], ["gledati", "to watch"], ["ići spavati", "to go to bed"]
  ],
  grammar: `<p><b>se</b> works like Bulgarian се: budim se = будя се.</p>
<p>se goes in <b>second place</b>: <b>Budim se.</b> · <b>Navečer se odmaram.</b> · <b>Ja se budim.</b></p>
<p>Never at the start: <s>Se budim</s>.</p>`,
  quiz: [
    { type: "mc", q: "\"I wake up.\"", options: ["Budim se.", "Se budim.", "Budim.", "Budi se."], a: 0 },
    { type: "mc", q: "\"In the evening I rest.\"", options: ["Navečer se odmaram.", "Navečer odmaram se.", "Se navečer odmaram.", "Navečer odmaram."], a: 0, why: "se takes second place in the sentence." },
    { type: "mc", q: "\"I study in the library.\"", options: ["Učim u knjižnici.", "Učim u knjižnicu.", "Učim u knjižnica.", "Učim na knjižnici."], a: 0 },
    { type: "mc", q: "\"Yesterday I (woman) watched a film.\"", options: ["Jučer sam gledala film.", "Jučer sam gledao film.", "Jučer gledala sam film.", "Jučer sam gledam film."], a: 0 },
    { type: "mc", q: "\"menza\" is…", options: ["the student canteen", "a menu", "a meeting", "a desk"], a: 0 },
    { type: "gap", q: "___ se u sedam sati. (I wake up)", accept: ["budim"] },
    { type: "gap", q: "Tuširam ___ i pijem kavu.", accept: ["se"] },
    { type: "gap", q: "Popodne učim u ___ (knjižnica).", accept: ["knjižnici"] },
    { type: "gap", q: "Sutra ___ ići na faks. (I will)", accept: ["ću"] },
    { type: "gap", q: "Oni ___ (gledati) film.", accept: ["gledaju"] },
    { type: "write", q: "I wake up at seven.", accept: ["budim se u sedam", "budim se u sedam sati", "ja se budim u sedam", "ja se budim u sedam sati"] },
    { type: "write", q: "After lectures I go to the gym.", accept: ["poslije predavanja idem u teretanu"] },
    { type: "write", q: "Tomorrow I won't work.", accept: ["sutra neću raditi", "neću raditi sutra"] },
    { type: "text", q: "Describe your day from morning to evening in 5+ sentences.", model: "Budim se u šest. Idem u teretanu. Poslije se tuširam i pijem kavu. Popodne imam predavanja. Navečer se odmaram.", check: ["se in second place", "times (u sedam)", "-u going to / -i being at"] }
  ]
},
{
  id: 11, level: "A2", title: "Nemam vremena", en: "Genitive: none, a lot of, without",
  goal: "Say what you don't have, how much of something, and \"without\".",
  text: [
    { hr: "Danas nemam vremena. Imam puno posla.", en: "Today I don't have time. I have a lot of work." },
    { hr: "U hladnjaku nema mlijeka, nema kruha i nema vode.", en: "There's no milk, no bread and no water in the fridge." },
    { hr: "Idem u dućan. Kupit ću litru mlijeka i malo kruha.", en: "I'm going to the shop. I'll buy a litre of milk and a bit of bread." },
    { hr: "Poslije idem kod prijateljice na kavu.", en: "Afterwards I'm going to my friend's place for coffee." },
    { hr: "Kavu bez šećera, molim. Ja sam iz Bugarske, a ona je iz Hrvatske.", en: "Coffee without sugar, please. I'm from Bulgaria, and she's from Croatia." }
  ],
  vocab: [
    ["nemam vremena", "I don't have time"], ["nema + …", "there is no …"], ["puno / malo", "a lot of / a little"],
    ["bez", "without"], ["kod", "at someone's place"], ["iz", "from"], ["hladnjak", "fridge"],
    ["šećer → bez šećera", "sugar → without sugar"], ["mlijeko → mlijeka", "milk"], ["voda → vode", "water"],
    ["posao → posla", "work, job"], ["litra", "litre"], ["čaša", "glass"]
  ],
  grammar: `<p>The <b>genitive</b> answers "of what?". You already know it from <i>iz Zagreba, iz Sofije</i>.</p>
<p>feminine -a → <b>-e</b>: voda → vod<b>e</b>, kava → kav<b>e</b>, Ana → An<b>e</b></p>
<p>masculine & neuter → <b>-a</b>: kruh → kruh<b>a</b>, mlijeko → mlijek<b>a</b>, šećer → šećer<b>a</b></p>
<p>Used after: <b>nema</b> (there's no), <b>puno / malo</b>, <b>bez</b>, <b>kod</b>, <b>iz</b>, and amounts: čaša vod<b>e</b>, litra mlijek<b>a</b>.</p>
<p>Fixed phrase: <b>Nemam vremena.</b></p>`,
  quiz: [
    { type: "mc", q: "\"There's no water.\"", options: ["Nema vode.", "Nema voda.", "Nema vodu.", "Nema vodi."], a: 0 },
    { type: "mc", q: "\"coffee without sugar\"", options: ["kava bez šećera", "kava bez šećer", "kava bez šećeru", "kava bez šećerom"], a: 0 },
    { type: "mc", q: "\"a lot of work\"", options: ["puno posla", "puno posao", "puno poslu", "puno posli"], a: 0 },
    { type: "mc", q: "\"I'm going to Ana's.\"", options: ["Idem kod Ane.", "Idem kod Ana.", "Idem kod Anu.", "Idem kod Ani."], a: 0 },
    { type: "mc", q: "\"a glass of water\"", options: ["čaša vode", "čaša voda", "čaša vodu", "čaša vodi"], a: 0 },
    { type: "gap", q: "Nemam ___. (I don't have time.)", accept: ["vremena"] },
    { type: "gap", q: "U hladnjaku nema ___ (mlijeko).", accept: ["mlijeka"] },
    { type: "gap", q: "Čaj bez ___ (šećer), molim.", accept: ["šećera"] },
    { type: "gap", q: "Ja sam iz ___ (Bugarska).", accept: ["bugarske"] },
    { type: "gap", q: "Imam malo ___ (kava).", accept: ["kave"] },
    { type: "write", q: "I don't have time.", accept: ["nemam vremena", "ja nemam vremena"] },
    { type: "write", q: "There is no bread.", accept: ["nema kruha"] },
    { type: "write", q: "A glass of water, please.", accept: ["čašu vode molim", "čaša vode molim", "molim čašu vode"] },
    { type: "text", q: "Write what's missing in your fridge (3 things with nema) and what you'll buy.", model: "U hladnjaku nema mlijeka, nema jaja i nema vode. Kupit ću litru mlijeka i vodu.", check: ["nema + -e / -a", "3 missing things", "Kupit ću + -u for feminine"] }
  ]
},
{
  id: 12, level: "A2", title: "Moja obitelj", en: "Family, my / your / his",
  goal: "Talk about your family with possessives, ages and names.",
  text: [
    { hr: "Ja sam Ana. Ovo je moja obitelj.", en: "I'm Ana. This is my family." },
    { hr: "Moja mama je učiteljica, a moj tata radi u banci.", en: "My mom is a teacher, and my dad works in a bank." },
    { hr: "Imam brata i sestru. Moj brat se zove Luka i ima petnaest godina.", en: "I have a brother and a sister. My brother is called Luka and he's fifteen." },
    { hr: "Moja sestra živi u Splitu. Njezin dečko je iz Rijeke.", en: "My sister lives in Split. Her boyfriend is from Rijeka." },
    { hr: "Naša baka živi s nama. A tvoja obitelj? Kako se zove tvoja mama?", en: "Our grandma lives with us. And your family? What's your mom's name?" }
  ],
  vocab: [
    ["obitelj", "family"], ["mama / tata", "mom / dad"], ["brat / sestra", "brother / sister"],
    ["baka / djed", "grandma / grandpa"], ["dečko / cura", "boyfriend / girlfriend"], ["učiteljica", "teacher (f)"],
    ["banka → u banci", "bank → in a bank"], ["Kako se zove…?", "What's … called?"], ["Imam … godina", "I'm … years old"],
    ["Koliko imaš godina?", "How old are you?"]
  ],
  grammar: `<table><tr><th></th><th>m</th><th>f</th></tr>
<tr><td>my</td><td>moj</td><td>moja</td></tr><tr><td>your (ti)</td><td>tvoj</td><td>tvoja</td></tr>
<tr><td>his</td><td>njegov</td><td>njegova</td></tr><tr><td>her</td><td>njezin</td><td>njezina</td></tr>
<tr><td>our</td><td>naš</td><td>naša</td></tr><tr><td>your (vi)</td><td>vaš</td><td>vaša</td></tr>
<tr><td>their</td><td>njihov</td><td>njihova</td></tr></table>
<p>The ending matches the <b>thing owned</b>: moj<b>a</b> sestra, moj brat.</p>
<p>Age uses <b>imati</b>: Imam dvadeset godina (like Bulgarian "имам 20 години").</p>
<p>New: a <b>person</b> (masculine) as the object takes <b>-a</b>: Imam brat<b>a</b>. Vidim Mark<b>a</b>.</p>`,
  quiz: [
    { type: "mc", q: "\"my sister\"", options: ["moja sestra", "moj sestra", "moje sestra", "mojo sestra"], a: 0 },
    { type: "mc", q: "\"your (ti) brother\"", options: ["tvoj brat", "tvoja brat", "tvoje brat", "tvojeg brat"], a: 0 },
    { type: "mc", q: "\"I have a brother.\"", options: ["Imam brata.", "Imam brat.", "Imam bratu.", "Imam brate."], a: 0, why: "A male person as the object takes -a." },
    { type: "mc", q: "\"She's twenty.\"", options: ["Ona ima dvadeset godina.", "Ona je dvadeset godina.", "Ona ima dvadeset godine.", "Ona je dvadeset godine."], a: 0 },
    { type: "mc", q: "\"What's your mom's name?\"", options: ["Kako se zove tvoja mama?", "Kako je ime tvoja mama?", "Što se zove tvoja mama?", "Kako se zoveš mama?"], a: 0 },
    { type: "gap", q: "___ baka živi s nama. (our)", accept: ["naša"] },
    { type: "gap", q: "___ sestra živi u Splitu. (his)", accept: ["njegova"] },
    { type: "gap", q: "Kako se ___? (What's your name? ti)", accept: ["zoveš"] },
    { type: "gap", q: "Imam ___ (sestra).", accept: ["sestru"] },
    { type: "gap", q: "Moj tata radi u ___ (banka).", accept: ["banci"] },
    { type: "write", q: "My mom is a teacher.", accept: ["moja mama je učiteljica"] },
    { type: "write", q: "I have a sister.", accept: ["imam sestru", "ja imam sestru"] },
    { type: "write", q: "How old are you? (ti)", accept: ["koliko imaš godina", "koliko ti je godina"] },
    { type: "text", q: "Describe your family in 4 sentences: who they are, where they live, how old.", model: "Imam mamu, tatu i sestru. Moja sestra živi u Sofiji. Ona ima … godina. Moja mama ima firmu.", check: ["moj / moja matching the person", "ima … godina", "u + -i for cities (u Sofiji)"] }
  ]
},
{
  id: 13, level: "A2", title: "Na tržnici", en: "Shopping, plurals, 2 vs 5",
  goal: "Buy things in numbers: dvije jabuke, pet jabuka.",
  text: [
    { hr: "Na tržnici. Ana kupuje voće i povrće.", en: "At the market. Ana is buying fruit and vegetables." },
    { hr: "Prodavačica: Izvolite, što trebate?", en: "Seller: Hello, what do you need?" },
    { hr: "Ana: Trebam dvije banane i pet jabuka. Imate li jagode?", en: "Ana: I need two bananas and five apples. Do you have strawberries?" },
    { hr: "Prodavačica: Danas nemamo jagoda, ali imamo naranče.", en: "Seller: Today we have no strawberries, but we have oranges." },
    { hr: "Ana: Dobro, uzet ću tri naranče i dva kruha. Koliko košta sve?", en: "Ana: OK, I'll take three oranges and two loaves of bread. How much is everything?" },
    { hr: "Prodavačica: Osam eura. Hvala i doviđenja!", en: "Seller: Eight euros. Thanks and goodbye!" }
  ],
  vocab: [
    ["tržnica", "market (like Dolac)"], ["voće / povrće", "fruit / vegetables"], ["trebam", "I need"],
    ["jabuka", "apple"], ["banana", "banana"], ["jagoda", "strawberry"], ["naranča", "orange"],
    ["rajčica", "tomato"], ["krumpir", "potato"], ["dva / dvije", "two (m / f)"], ["sve", "everything"], ["ali", "but"]
  ],
  grammar: `<p><b>Plural:</b> feminine -a → <b>-e</b> (jabuke, banane) · masculine → <b>-i</b> (studenti, prijatelji)</p>
<p><b>With numbers:</b></p>
<table><tr><th></th><th>feminine</th><th>masculine</th></tr>
<tr><td>2, 3, 4</td><td><b>dvije</b> jabuk<b>e</b></td><td><b>dva</b> kruh<b>a</b></td></tr>
<tr><td>5 and up</td><td>pet jabuk<b>a</b></td><td>pet kruhova</td></tr></table>
<p>"Two" changes: <b>dva</b> for masculine, <b>dvije</b> for feminine.</p>`,
  quiz: [
    { type: "mc", q: "\"two apples\"", options: ["dvije jabuke", "dva jabuke", "dvije jabuka", "dva jabuka"], a: 0 },
    { type: "mc", q: "\"five apples\"", options: ["pet jabuka", "pet jabuke", "pet jabuku", "pet jabuki"], a: 0 },
    { type: "mc", q: "\"two loaves of bread\"", options: ["dva kruha", "dvije kruha", "dva kruh", "dva kruhe"], a: 0 },
    { type: "mc", q: "Plural of \"student\"", options: ["studenti", "studente", "studentovi", "studenta"], a: 0 },
    { type: "mc", q: "\"Trebam\" means…", options: ["I need", "I want", "I take", "I have"], a: 0 },
    { type: "gap", q: "Imam dvije ___ (banana).", accept: ["banane"] },
    { type: "gap", q: "Trebam pet ___ (banana).", accept: ["banana"] },
    { type: "gap", q: "Danas nemamo ___ (jagode).", accept: ["jagoda"] },
    { type: "gap", q: "Tri ___ (knjiga).", accept: ["knjige"] },
    { type: "gap", q: "___ kave, molim. (two)", accept: ["dvije"] },
    { type: "write", q: "I need two apples.", accept: ["trebam dvije jabuke", "ja trebam dvije jabuke"] },
    { type: "write", q: "How much is everything?", accept: ["koliko košta sve", "koliko sve košta"] },
    { type: "write", q: "Five bananas, please.", accept: ["pet banana molim", "molim pet banana"] },
    { type: "text", q: "You're at Dolac. Buy 3 different things in different amounts and ask the total.", model: "Dobar dan! Trebam dvije jabuke, pet banana i dva kruha. Koliko košta sve? Hvala!", check: ["dvije + -e / dva + -a", "pet + -a", "Koliko košta sve?"] }
  ]
},
{
  id: 14, level: "A2", title: "Vidim ga", en: "Him, her, them: short pronouns",
  goal: "Replace people and things with me, te, ga, je, nas, vas, ih.",
  text: [
    { hr: "Ana: Vidiš li Marka? Ivan: Da, vidim ga. On je u kafiću.", en: "Ana: Do you see Marko? Ivan: Yes, I see him. He's in the café." },
    { hr: "Ana: Zoveš li mamu često? Ivan: Zovem je svaki dan.", en: "Ana: Do you call your mom often? Ivan: I call her every day." },
    { hr: "Ana: A tvoji prijatelji? Ivan: Vidim ih vikendom.", en: "Ana: And your friends? Ivan: I see them at weekends." },
    { hr: "Ana: Čuješ li me? Ivan: Ne čujem te dobro, ponovi!", en: "Ana: Can you hear me? Ivan: I can't hear you well, say it again!" },
    { hr: "Ana: Čekam vas ispred faksa u pet.", en: "Ana: I'm waiting for you (all) in front of the uni at five." }
  ],
  vocab: [
    ["vidjeti / vidim", "to see / I see"], ["čuti / čujem", "to hear / I hear"], ["čekati", "to wait for"],
    ["zvati / zovem", "to call"], ["poznavati / poznajem", "to know (a person)"], ["često", "often"],
    ["svaki dan", "every day"], ["vikendom", "at weekends"], ["ispred", "in front of"], ["ponovi!", "repeat!"]
  ],
  grammar: `<table><tr><th>me</th><th>you</th><th>him / it</th><th>her / it</th><th>us</th><th>you (pl)</th><th>them</th></tr>
<tr><td>me</td><td>te</td><td>ga</td><td>je</td><td>nas</td><td>vas</td><td>ih</td></tr></table>
<p>Like Bulgarian ме, те, го, я, ни, ви, ги, and they also take <b>second place</b>:</p>
<p><b>Vidim ga.</b> · <b>Ja ga vidim.</b> · <b>Ne vidim ga.</b> · never <s>Ga vidim</s>.</p>
<p>Watch out: <b>je</b> means both "is" and "her".</p>`,
  quiz: [
    { type: "mc", q: "\"I see him.\"", options: ["Vidim ga.", "Ga vidim.", "Vidim je.", "Vidim ih."], a: 0 },
    { type: "mc", q: "\"I call her every day.\"", options: ["Zovem je svaki dan.", "Zovem ga svaki dan.", "Je zovem svaki dan.", "Zovem ih svaki dan."], a: 0 },
    { type: "mc", q: "\"Can you hear me?\"", options: ["Čuješ li me?", "Čuješ li te?", "Me čuješ li?", "Čuješ li ga?"], a: 0 },
    { type: "mc", q: "\"I don't see them.\"", options: ["Ne vidim ih.", "Ne vidim ga.", "Ih ne vidim.", "Ne vidim nas."], a: 0 },
    { type: "mc", q: "\"ih\" means…", options: ["them", "him", "her", "us"], a: 0 },
    { type: "gap", q: "Čekam ___ ispred faksa. (you, vi)", accept: ["vas"] },
    { type: "gap", q: "Ne čujem ___ dobro. (you, ti)", accept: ["te"] },
    { type: "gap", q: "Gdje je knjiga? Ne vidim ___.", accept: ["je"] },
    { type: "gap", q: "Gdje je Marko? Zovem ___.", accept: ["ga"] },
    { type: "gap", q: "Oni ___ čekaju. (us)", accept: ["nas"] },
    { type: "write", q: "I see her.", accept: ["vidim je", "ja je vidim"] },
    { type: "write", q: "Do you know him? (ti, poznavati → poznaješ)", accept: ["poznaješ li ga"] },
    { type: "write", q: "We're waiting for you. (ti)", accept: ["čekamo te", "mi te čekamo"] },
    { type: "text", q: "Write 3 sentences about people you see or call often, using ga / je / ih.", model: "Mamu zovem svaki dan. Zovem je navečer. Prijatelje vidim vikendom, vidim ih u teretani.", check: ["ga / je / ih in second place", "the right pronoun for the person", "3 sentences"] }
  ]
},
{
  id: 15, level: "A2", title: "S prijateljima", en: "With and by: the instrumental",
  goal: "Say who you're with and how you travel.",
  text: [
    { hr: "Vikendom idem s prijateljima u grad. Idemo tramvajem.", en: "At weekends I go into town with friends. We go by tram." },
    { hr: "Pijem kavu s Anom, a poslije idem u teretanu s Markom.", en: "I have coffee with Ana, and afterwards I go to the gym with Marko." },
    { hr: "Navečer razgovaram s mamom telefonom.", en: "In the evening I talk to my mom on the phone." },
    { hr: "Volim pizzu sa sirom i kavu s mlijekom.", en: "I like pizza with cheese and coffee with milk." },
    { hr: "Za Božić putujem autobusom u Sofiju.", en: "For Christmas I'm travelling to Sofia by bus." }
  ],
  vocab: [
    ["s / sa", "with (sa before s, z, š, ž)"], ["tramvaj → tramvajem", "tram → by tram"], ["autobus → autobusom", "by bus"],
    ["auto → autom", "by car"], ["vlak → vlakom", "by train"], ["telefonom", "by phone"], ["sir", "cheese"],
    ["putovati / putujem", "to travel / I travel"], ["za Božić", "for Christmas"], ["vikendom", "at weekends"]
  ],
  grammar: `<p>The <b>instrumental</b> answers "with whom?" and "by what?".</p>
<p>feminine -a → <b>-om</b>: mama → s mam<b>om</b>, Ana → s An<b>om</b></p>
<p>masculine & neuter → <b>-om</b>: brat → s brat<b>om</b>, mlijeko → s mlijek<b>om</b></p>
<p>after a soft consonant (j, lj, nj, č, ć, š, ž, c) → <b>-em</b>: prijatelj → s prijatelj<b>em</b>, tramvaj<b>em</b></p>
<p>plural → <b>-ima</b>: s prijatelj<b>ima</b></p>
<p>Transport has <b>no s</b>: Idem autobus<b>om</b>, vlak<b>om</b>, aut<b>om</b>.</p>`,
  quiz: [
    { type: "mc", q: "\"with my mom\"", options: ["s mamom", "s mama", "s mamu", "s mami"], a: 0 },
    { type: "mc", q: "\"by tram\"", options: ["tramvajem", "s tramvajem", "tramvajom", "u tramvaj"], a: 0 },
    { type: "mc", q: "\"with a friend (m)\"", options: ["s prijateljem", "s prijateljom", "s prijatelj", "s prijatelja"], a: 0 },
    { type: "mc", q: "\"with friends\"", options: ["s prijateljima", "s prijateljem", "s prijatelji", "s prijateljami"], a: 0 },
    { type: "mc", q: "\"pizza with cheese\"", options: ["pizza sa sirom", "pizza s sirom", "pizza sa sir", "pizza sa sira"], a: 0, why: "Before s / z / š / ž, s becomes sa." },
    { type: "gap", q: "Idem u kino s ___ (Ana).", accept: ["anom"] },
    { type: "gap", q: "Putujem ___ (autobus).", accept: ["autobusom"] },
    { type: "gap", q: "Kava s ___ (mlijeko).", accept: ["mlijekom"] },
    { type: "gap", q: "Razgovaram s ___ (brat).", accept: ["bratom"] },
    { type: "gap", q: "Idemo ___ (vlak) u Split.", accept: ["vlakom"] },
    { type: "write", q: "I'm going with Marko.", accept: ["idem s markom", "ja idem s markom"] },
    { type: "write", q: "I drink coffee with milk.", accept: ["pijem kavu s mlijekom"] },
    { type: "write", q: "We travel by car.", accept: ["putujemo autom", "mi putujemo autom"] },
    { type: "text", q: "Write about your weekend: who you spend it with and how you get around.", model: "U subotu idem u teretanu s prijateljicom. Poslije pijem kavu s Anom. Idemo tramvajem u grad.", check: ["s + -om / -em", "transport without s", "3+ sentences"] }
  ]
}
];

// Roadmap: levels not written yet (added as you progress)
window.ROADMAP = [
  { id: 16, level: "A2", title: "Dajem mami", en: "Dative: to someone" },
  { id: 17, level: "A2", title: "Bolje i najbolje", en: "Comparing things" },
  { id: 18, level: "A2", title: "Moram, mogu, smijem", en: "Modal verbs, imperative" },
  { id: 19, level: "A2", title: "Napisati ili pisati?", en: "Verb aspect" },
  { id: 20, level: "A2", title: "A2 završni test", en: "A2 final test" },
  { id: 21, level: "B1", title: "Kad bih imala…", en: "Conditional" },
  { id: 22, level: "B1", title: "Čovjek koji…", en: "Relative clauses" },
  { id: 23, level: "B1", title: "Razgovor za posao", en: "Job interview" },
  { id: 24, level: "B1", title: "Pišem e-mail", en: "Writing emails" },
  { id: 25, level: "B1", title: "Mislim da…", en: "Giving opinions" },
  { id: 26, level: "B1", title: "Vijesti", en: "Reading the news" },
  { id: 27, level: "B1", title: "Svi padeži", en: "All cases, plural" },
  { id: 28, level: "B1", title: "Priča", en: "Telling a story" },
  { id: 29, level: "B1", title: "Rasprava", en: "Discussing and arguing" },
  { id: 30, level: "B1", title: "B1 završni test", en: "B1 final test" }
];
