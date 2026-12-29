// Exam: the future tense (ću + infinitive). Typed answers only.
window.EXAM = {
  id: "future",
  title: "Ispit · Futur (ću + infinitiv)",
  intro: "Everything about the future tense: forms, ću + infinitive (never ću + pijem!), the verb-first form (radit ću), neću, questions with Hoćeš li…?, word order, translation, dictation and writing. Type every answer; results at the end.",
  sections: [
    { id: "oblici", title: "1. Oblici", en: "Forms of ću / neću", info: "Type only the missing form.",
      items: [
        { q: "ja ___ (will)", a: ["ću"] }, { q: "ti ___ (will)", a: ["ćeš"] }, { q: "ona ___ (will)", a: ["će"] },
        { q: "mi ___ (will)", a: ["ćemo"] }, { q: "vi ___ (will)", a: ["ćete"] }, { q: "oni ___ (will)", a: ["će"] },
        { q: "ja ___ (won't)", a: ["neću"] }, { q: "ti ___ (won't)", a: ["nećeš"] }, { q: "mi ___ (won't)", a: ["nećemo"] }, { q: "oni ___ (won't)", a: ["neće"] }
      ] },
    { id: "infinitiv", title: "2. Ću + infinitiv", en: "After ću comes the infinitive", info: "After ću / ćeš / će… the verb ends in -ti or -ći. Never a conjugated form (Bulgarian ще пия → Croatian ću piti).",
      items: [
        { q: "Sutra ću ___ (piti) kavu.", a: ["piti"] },
        { q: "Marko će ___ (pitati): Što želiš?", a: ["pitati"] },
        { q: "Ja ću ___ (reći) hvala.", a: ["reći"] },
        { q: "Mi ćemo ___ (ići) u kino.", a: ["ići"] },
        { q: "Ona neće ___ (raditi) u nedjelju.", a: ["raditi"] },
        { q: "Oni će ___ (doći) u subotu.", a: ["doći"] },
        { q: "Ja ću ___ (odgovoriti) sutra.", a: ["odgovoriti"] },
        { q: "Hoćeš li ___ (učiti) večeras?", a: ["učiti"] }
      ] },
    { id: "glagol-prvi", title: "3. Glagol na početku", en: "Verb-first form", info: "Without a pronoun the verb comes first and drops its final -i: radit ću. Verbs in -ći stay whole: ići ću.",
      items: [
        { q: "___ ću. (raditi)", a: ["radit"] }, { q: "___ ću kavu. (piti)", a: ["pit"] }, { q: "___ ćemo film. (gledati)", a: ["gledat"] },
        { q: "___ ću hrvatski. (učiti)", a: ["učit"] }, { q: "___ ćeš knjigu? (čitati)", a: ["čitat"] }, { q: "___ ću u teretanu. (ići)", a: ["ići"] },
        { q: "___ će sutra. (doći)", a: ["doći"] }, { q: "___ ću umorna. (biti)", a: ["bit"] }
      ] },
    { id: "red", title: "4. Red riječi i preoblike", en: "Word order and transformations", info: "Write the whole new sentence. Remember: ću / ćemo stand in second place.",
      items: [
        { q: "Put in order: ću / sutra / ići / u teretanu", a: ["sutra ću ići u teretanu"] },
        { q: "Put in order: ćemo / u subotu / piti / kavu", a: ["u subotu ćemo piti kavu"] },
        { q: "Start with the verb: \"Ja ću čitati knjigu.\"", a: ["čitat ću knjigu"] },
        { q: "Make it negative: \"Radit ću sutra.\"", a: ["sutra neću raditi", "neću raditi sutra"] },
        { q: "Make it negative: \"Mi ćemo ići na kavu.\"", a: ["mi nećemo ići na kavu", "nećemo ići na kavu"] },
        { q: "Present → future: \"Pijem čaj.\"", a: ["pit ću čaj", "ja ću piti čaj"] },
        { q: "Present → future: \"Idemo u Sofiju.\"", a: ["ići ćemo u sofiju", "mi ćemo ići u sofiju"] },
        { q: "Past → future: \"Bila sam u kinu.\"", a: ["bit ću u kinu", "ja ću biti u kinu"] },
        { q: "Past → future: \"Marko je radio cijeli dan.\"", a: ["marko će raditi cijeli dan"] }
      ] },
    { id: "pitanja", title: "5. Pitanja", en: "Questions: Hoćeš li…?", info: "A future question starts with Hoću / Hoćeš / Hoće… + li + infinitive: Hoćeš li doći? Never start a sentence with ćeš. Short answers: Hoću. / Neću.",
      items: [
        { q: "Will you (ti) come?", a: ["hoćeš li doći"] },
        { q: "Will you (vi) drink coffee?", a: ["hoćete li piti kavu"] },
        { q: "Will they work tomorrow?", a: ["hoće li raditi sutra", "hoće li oni raditi sutra", "hoće li sutra raditi"] },
        { q: "Will we go to the cinema?", a: ["hoćemo li ići u kino"] },
        { q: "Short answer: \"Yes, I will.\"", a: ["hoću", "da hoću"] },
        { q: "Short answer: \"No, I won't.\"", a: ["neću", "ne neću"] }
      ] },
    { id: "prijevod", title: "6. Prijevod", en: "Translation", info: "Translate into Croatian. Full sentences.",
      items: [
        { q: "Tomorrow I'll go to the gym.", a: ["sutra ću ići u teretanu", "ići ću u teretanu sutra", "ići ću sutra u teretanu"] },
        { q: "I'll drink coffee with milk.", a: ["pit ću kavu s mlijekom", "ja ću piti kavu s mlijekom"] },
        { q: "We (mixed) will be at the cinema on Saturday.", a: ["u subotu ćemo biti u kinu", "bit ćemo u kinu u subotu", "mi ćemo biti u kinu u subotu"] },
        { q: "She won't work on Sunday.", a: ["ona neće raditi u nedjelju", "u nedjelju neće raditi", "neće raditi u nedjelju"] },
        { q: "They will read a book.", a: ["oni će čitati knjigu", "čitat će knjigu"] },
        { q: "I'll call you tomorrow. (zvati)", a: ["sutra ću te zvati", "zvat ću te sutra", "sutra ću te nazvati", "nazvat ću te sutra"] },
        { q: "Will you come to Sofia? (ti)", a: ["hoćeš li doći u sofiju"] },
        { q: "I won't have time.", a: ["neću imati vremena"] },
        { q: "We'll learn Croatian every day.", a: ["učit ćemo hrvatski svaki dan", "svaki dan ćemo učiti hrvatski", "mi ćemo učiti hrvatski svaki dan"] },
        { q: "Marko will ask: \"What would you like?\"", a: ["marko će pitati što želiš"] },
        { q: "I'll say: \"The bill, please.\"", a: ["reći ću račun molim", "ja ću reći račun molim"] },
        { q: "After the gym I'll rest.", a: ["poslije teretane ću se odmarati", "odmarat ću se poslije teretane"] },
        { q: "Will you (vi) be at home?", a: ["hoćete li biti kod kuće"] },
        { q: "I won't go to Zagreb on Monday.", a: ["neću ići u zagreb u ponedjeljak", "u ponedjeljak neću ići u zagreb"] }
      ] },
    { id: "slusanje", title: "7. Slušanje", en: "Listening", info: "Press ▶ (2 plays). Type exactly what you hear.",
      items: [
        { say: "Sutra ću ići u teretanu.", q: "Dictation 1", a: ["sutra ću ići u teretanu"] },
        { say: "Nećemo raditi u nedjelju.", q: "Dictation 2", a: ["nećemo raditi u nedjelju"] },
        { say: "Hoćeš li doći na kavu?", q: "Dictation 3", a: ["hoćeš li doći na kavu"] },
        { say: "Pit ću čaj s mlijekom.", q: "Dictation 4", a: ["pit ću čaj s mlijekom"] },
        { say: "Ana će u subotu čitati knjigu, a Marko će gledati film.", q: "Listen and answer in Croatian: Što će raditi Marko?", keys: [["gledat"], ["film"]] }
      ] },
    { id: "pisanje", title: "8. Pisanje", en: "Writing", info: "Write in Croatian. You'll check it at the end against a checklist.",
      items: [
        { q: "Write your plan for next week (60+ words): at least 6 sentences in the future, 2 with neću, and 1 question with Hoćeš li…?", self: true,
          check: ["every ću / ćeš / će is followed by an infinitive (-ti / -ći)", "ću in second place (Sutra ću…, U subotu ćemo…)", "2 sentences with neću", "1 question: Hoćeš li + infinitive?", "60 words or more"],
          model: "Idući tjedan ću biti u Zagrebu. U ponedjeljak ću ići na faks, a poslije ću raditi. U utorak neću raditi, učit ću hrvatski. U srijedu ćemo Paula i ja piti kavu u kafiću. U petak ću ići u teretanu. Za vikend neću imati puno posla, pa ću se odmarati. Hoćeš li doći na kavu u subotu?" }
      ] }
  ]
};
