// Exam: A1, units 1-7. Typed answers only.
// Item fields: q (prompt), a (accepted answers) OR keys (groups of keywords: every group must appear),
// say (Croatian text read aloud for listening), self (self-checked writing with check list + model)
window.EXAM = {
  id: "a1-1-7",
  title: "Ispit A1 · lekcije 1–7",
  intro: "Built like the Croatian-as-a-foreign-language exams: listening, reading, grammar and vocabulary, translation, writing and speaking. No options to choose from: type every answer. You see your results only at the end.",
  sections: [
    { id: "slusanje", title: "1. Slušanje", en: "Listening", info: "Press ▶ to hear the sentence. You can play it 2 times, like in the real exam. Type exactly what you hear.",
      items: [
        { say: "Dobar dan, kako ste?", q: "Dictation 1", a: ["dobar dan kako ste"] },
        { say: "Ja sam iz Sofije, ali živim u Zagrebu.", q: "Dictation 2", a: ["ja sam iz sofije ali živim u zagrebu"] },
        { say: "Oni piju kavu s mlijekom.", q: "Dictation 3", a: ["oni piju kavu s mlijekom"] },
        { say: "Jučer sam radila cijeli dan.", q: "Dictation 4", a: ["jučer sam radila cijeli dan"] },
        { say: "Koliko košta kilogram jabuka?", q: "Dictation 5", a: ["koliko košta kilogram jabuka"] },
        { say: "U subotu ćemo ići na kavu.", q: "Dictation 6", a: ["u subotu ćemo ići na kavu"] },
        { say: "Konobar: Izvolite? Marko: Molim čaj i vodu. Ana: Ja ću kavu i tortu. Konobar: To je osam eura.", q: "Listen to the dialogue. Answer in Croatian: Što pije Marko?", keys: [["čaj"], ["vod"]] },
        { say: "Konobar: Izvolite? Marko: Molim čaj i vodu. Ana: Ja ću kavu i tortu. Konobar: To je osam eura.", q: "Same dialogue. Što Ana jede?", keys: [["tort"]] },
        { say: "Konobar: Izvolite? Marko: Molim čaj i vodu. Ana: Ja ću kavu i tortu. Konobar: To je osam eura.", q: "Same dialogue. Koliko sve košta? (write the number as a word)", keys: [["osam"], ["eur"]] }
      ] },
    { id: "citanje", title: "2. Čitanje", en: "Reading", info: "Read the text, then answer each question in Croatian, in a few words.",
      text: "Zovem se Petra. Ja sam studentica iz Splita, ali sada živim u Zagrebu. Svaki dan radim u kafiću od osam do dva. Poslije posla učim engleski i njemački. Jučer nisam radila. Bila sam u kinu s prijateljem Ivanom. Film je bio dosadan (boring), ali kokice (popcorn) su bile odlične. Sutra ću ići u Split autobusom. Karta košta dvadeset eura.",
      items: [
        { q: "Odakle je Petra?", keys: [["splita"]] },
        { q: "Gdje Petra živi sada?", keys: [["zagrebu"]] },
        { q: "Gdje Petra radi i kada?", keys: [["kafić"], ["osam"], ["dva"]] },
        { q: "Koje jezike uči?", keys: [["engleski"], ["njemački"]] },
        { q: "Gdje je bila jučer i s kim?", keys: [["kinu"], ["ivan"]] },
        { q: "Kakav je bio film?", keys: [["dosadan"]] },
        { q: "Kako će Petra ići u Split?", keys: [["autobusom"]] },
        { q: "Koliko košta karta? (number as a word)", keys: [["dvadeset", "20"], ["eur"]] }
      ] },
    { id: "gramatika", title: "3. Gramatika i rječnik", en: "Grammar and vocabulary", info: "Type only the missing word in the correct form.",
      items: [
        { q: "Mi ___ (biti) prijatelji.", a: ["smo"] },
        { q: "Oni ___ (govoriti) hrvatski.", a: ["govore"] },
        { q: "Oni ___ (čitati) knjige.", a: ["čitaju"] },
        { q: "Oni ___ (piti) čaj.", a: ["piju"] },
        { q: "Ti ___ (imati) vremena?", a: ["imaš"] },
        { q: "Želim ___ (voda).", a: ["vodu"] },
        { q: "Pijem ___ (čaj).", a: ["čaj"] },
        { q: "Imate li ___ (salveta)?", a: ["salvetu"] },
        { q: "On je ___ (piti, past) vodu.", a: ["pio"] },
        { q: "Mi (mixed group) smo ___ (raditi, past) jučer.", a: ["radili"] },
        { q: "Oni (men) su ___ (pričati, past) hrvatski.", a: ["pričali"] },
        { q: "Ona ___ (not be) umorna.", a: ["nije"] },
        { q: "Sutra ___ (ja + future) raditi.", a: ["ću"] },
        { q: "___ ću sutra. (raditi, the verb-first future form)", a: ["radit"] },
        { q: "Oni ___ (ići) u Zagreb.", a: ["idu"] },
        { q: "Ja ___ ići. (won't)", a: ["neću"] },
        { q: "Kruh košta tri ___ (euro).", a: ["eura"] },
        { q: "11 = ___ (word)", a: ["jedanaest"] },
        { q: "20 = ___ (word)", a: ["dvadeset"] },
        { q: "Ja sam ___ (a Bulgarian woman).", a: ["bugarka"] },
        { q: "Ona je ___ (a female student).", a: ["studentica"] },
        { q: "Formal \"How are you?\": Kako ___?", a: ["ste"] }
      ] },
    { id: "prijevod", title: "4. Prijevod", en: "Translation", info: "Translate into Croatian. Write the full sentence.",
      items: [
        { q: "Nice to meet you.", a: ["drago mi je"] },
        { q: "Where are you from? (ti)", a: ["odakle si", "odakle si ti"] },
        { q: "I'm not a student. (woman)", a: ["nisam studentica", "ja nisam studentica"] },
        { q: "They speak Croatian and English.", a: ["oni govore hrvatski i engleski", "govore hrvatski i engleski"] },
        { q: "We (mixed group) had coffee yesterday.", a: ["jučer smo imali kavu", "imali smo kavu jučer", "mi smo jučer imali kavu", "jučer smo pili kavu", "pili smo kavu jučer", "mi smo imali kavu jučer"] },
        { q: "She didn't drink water.", a: ["nije pila vodu", "ona nije pila vodu"] },
        { q: "He worked all day.", a: ["radio je cijeli dan", "on je radio cijeli dan"] },
        { q: "I'm going to the gym tomorrow.", a: ["sutra idem u teretanu", "idem u teretanu sutra", "sutra ću ići u teretanu", "ići ću u teretanu sutra", "sutra ja idem u teretanu"] },
        { q: "We won't work on Sunday.", a: ["u nedjelju nećemo raditi", "nećemo raditi u nedjelju", "mi nećemo raditi u nedjelju"] },
        { q: "How much does the bread cost?", a: ["koliko košta kruh"] },
        { q: "Do you (vi) have cake?", a: ["imate li tortu"] },
        { q: "Shall we go for coffee?", a: ["idemo na kavu", "hoćemo li na kavu", "idemo li na kavu"] },
        { q: "The bill, please.", a: ["račun molim", "molim račun"] },
        { q: "I'll take water and bread.", a: ["uzet ću vodu i kruh", "ja ću uzeti vodu i kruh"] }
      ] },
    { id: "pisanje", title: "5. Pisanje", en: "Writing", info: "Write in Croatian. When you finish the exam, you'll check these against a checklist and an example.",
      items: [
        { q: "Write a message to a friend (40+ words): what you did yesterday, what you'll do on Saturday, and invite her for coffee.", self: true,
          check: ["past tense with -la forms (radila sam, bila sam)", "future with ću / ćemo", "-u on feminine objects (kavu, tortu)", "sam / ću in second place", "40 words or more"],
          model: "Bok Ana! Jučer sam radila cijeli dan i navečer sam bila umorna. U subotu ću ići u teretanu, a poslije ću učiti hrvatski. Idemo na kavu u nedjelju? Ja ću kupiti tortu. Javi mi! Pusa, Yoana" },
        { q: "Write about yourself (60+ words): name, where you're from, where you live, what you do every day, and how much a coffee costs in your café.", self: true,
          check: ["Ja sam / Zovem se + iz + genitive (iz Sofije)", "3 different verbs in the present with correct endings", "a price with eura", "at least one negative (nisam / ne + verb)", "60 words or more"],
          model: "Zovem se Yoana. Ja sam Bugarka, iz Sofije sam, ali sada živim u Zagrebu. Ja sam studentica. Svaki dan idem na faks, učim i treniram u teretani. Ne radim vikendom. Navečer pijem čaj i čitam. U mom kafiću kava košta dva eura, a torta četiri eura." }
      ] },
    { id: "govorenje", title: "6. Govorenje", en: "Speaking", info: "Say your answer OUT LOUD first, then type what you said. Full sentences.",
      items: [
        { q: "Kako se zoveš i odakle si?", self: true, check: ["Zovem se … / Ja sam …", "iz + city in genitive"], model: "Zovem se Yoana. Iz Sofije sam." },
        { q: "Što radiš svaki dan?", self: true, check: ["2+ verbs in the present", "correct ja-endings (-m)"], model: "Svaki dan idem na faks i učim. Poslije idem u teretanu." },
        { q: "Što si radila jučer?", self: true, check: ["sam + -la forms", "sam in second place"], model: "Jučer sam bila na faksu. Navečer sam pila čaj s prijateljicom." },
        { q: "Što ćeš raditi za vikend?", self: true, check: ["ću + infinitive or Radit ću", "a place with u + -u"], model: "U subotu ću ići u teretanu. U nedjelju ću se odmarati." }
      ] }
  ]
};
