// Kurzfassungen für die Spieleransicht: das Wichtigste auf einen Blick.

export const SECRET_SHORT = {
  viktoria: [
    "Du willst die Firma heimlich für 900 Mio. € an HollyCorp verkaufen. Papa hat es herausgefunden.",
    "23:20 Streit („Über meine Leiche!“). Danach bis 23:55 allein auf der Terrasse – heimlich geraucht.",
    "23:42 hast du durchs Fenster gesehen: Papa gab der Person im blinkenden Pulli sein Königsglas. Du bist unschuldig.",
  ],
  felix: [
    "180.000 € Schulden bei Gerd „dem Schlitten“. Frist: Silvester.",
    "23:50 in der Bibliothek: Schluck aus der Karaffe (du lebst!), 5.000 € und Umschlag „Türchen 24“ aus dem Tresor. Papa krächzte „Fe… lix…“ – du bist weggerannt.",
    "Du hast etwas Kleines unter den Sessel gekickt. Du bist unschuldig.",
  ],
  margot: [
    "Affäre mit Dr. Henrik Lux. Ihr wolltet Leopold per Gutachten für „nicht geschäftsfähig“ erklären lassen.",
    "Euer Alibi „ab 23:15 im Wintergarten“ ist geflunkert: Henrik kam erst um 23:30, angeblich mit Eis aus der Anrichte – ohne Eis.",
    "Du hast Lotte aus Leopolds Bad kommen sehen. Beim Essen saßt du neben Henrik. Du bist unschuldig.",
  ],
  henrik: [
    "🔪 DU BIST DER MÖRDER. Du darfst den ganzen Abend lügen.",
    "Du wolltest Lotte töten (sie weiß von deiner toten Patientin 2019). 23:22 hast du Gift ins Gästeglas gestreut – aber Leopold hat die Gläser getauscht.",
    "Deine Lügen: „Gift in der Karaffe“, „Blister fehlt im Bad“, „Lotte fragte nach der Dosis“. Du hast deinen Blister in Lottes Elchpulli gesteckt.",
  ],
  bruno: [
    "Du verkaufst heimlich Wein – für die Krebsbehandlung deiner Tochter. Leopold wusste es.",
    "23:15 Punsch probiert (sauber). Tablett mit Königsglas + Gästeglas für Lotte stand bis 23:30 unbeaufsichtigt in der Anrichte.",
    "Du kennst Lottes echten Namen (Charlotte Brandt) und weißt, wer den Elchpulli hatte. Du bist unschuldig.",
  ],
  joe: [
    "Du bist Leopolds Enkel Johannes – Sohn seiner Tochter Clara.",
    "23:22 sahst du Henrik aus der Anrichte kommen. 23:35: Karaffe voll, Gläser leer. Opa sagte: „Lotte kriegt heute mein Königsglas.“",
    "23:39 kam dir Lotte auf der Treppe entgegen. Du bist unschuldig.",
  ],
  lotte: [
    "Du bist unschuldig – aber fast alles spricht gegen dich. Du heißt Charlotte Brandt (Enkelin von Emil Brandt).",
    "23:41 warst du bei Leopold. Er gab dir sein Königsglas und trank selbst aus deinem. Du bist geflohen, hast das Diktiergerät verloren und den fleckigen Elchpulli versteckt.",
    "Du weißt von Henriks toter Patientin 2019 (Kapitel 14). Das Gift war für DICH.",
  ],
  inge: [
    "Du bist gar nicht verwirrt – du tust nur so.",
    "Das Königsglas war Emils Geschenk an Leo, 1963. Du warst in Emil verliebt.",
    "23:47 „Christkind mit Brille und Elchpulli“, 23:52 Felix mit Umschlag, 00:15 der Doktor in der Wäschekammer. Du bist unschuldig.",
  ],
};

export const TASKS = {
  viktoria: {
    1: "Gib nur zu, dass du um 23:20 kurz bei Papa warst. Lenk den Verdacht auf Felix und Joe.",
    2: "Gib den Streit zu und erzähl von der Person im blinkenden Pulli.",
    3: "Gib den HollyCorp-Deal zu – und erzähl, dass Papa die Gläser getauscht hat.",
  },
  felix: {
    1: "Verrat noch nichts. Dein Alibi: Musik machen im Zimmer.",
    2: "Gestehe den Tresor – und dass du aus der Karaffe getrunken hast und lebst!",
    3: "Leg den Umschlag „Türchen 24“ auf den Tisch und lass ihn vorlesen.",
  },
  margot: {
    1: "Alibi: ab 23:15 Geschenke einpacken mit Henrik (geflunkert).",
    2: "Gib die Affäre zu und erzähl, dass Lotte aus Leopolds Bad kam.",
    3: "Gib das Gutachten zu – und lass Henriks Alibi platzen.",
  },
  henrik: {
    1: "Lies deinen (gelogenen) Befund vor. Alibi: ab 23:15 mit Margot im Wintergarten.",
    2: "Gib die Affäre zu und belaste Lotte mit der erfundenen Tablettenfrage.",
    3: "Bleib ruhig, erfinde Ausreden, schieb alles auf Lotte.",
  },
  bruno: {
    1: "Erzähl als Zeuge alles zum Punsch, zu den zwei Gläsern, zum Streit und zu Joe.",
    2: "Verrate Lottes echten Namen – und dass das Tablett unbeaufsichtigt war.",
    3: "Loszettel (Lotte hatte den Elch), Tabletten nachzählen, Weinkeller gestehen.",
  },
  joe: {
    1: "Erzähl, dass die Karaffe um 23:35 noch voll war. Wer du bist, bleibt geheim.",
    2: "Lotte auf der Treppe – und Henrik aus der Anrichte.",
    3: "Tiramisu vorkosten. Dann: Du bist Leopolds Enkel, und er wollte Lotte sein Glas geben.",
  },
  lotte: {
    1: "Lüg aus Angst: Du warst gar nicht beim Interview.",
    2: "Bestreite Henriks Tablettenfrage. Den Rest wiegelst du noch ab.",
    3: "Pack aus: Du bist Charlotte, warst bei Leopold – und das Gift war für dich. Kapitel 14!",
  },
  inge: {
    1: "Sei rätselhaft. Erwähne Emil.",
    2: "Erzähl vom „Christkind mit Brille“.",
    3: "Felix’ Umschlag, der Doktor in der Wäschekammer, Emils Glas – und „Du hast Emils Augen“.",
  },
};

// Kurzfassung je Beweisstück (Schlüssel = Titel)
export const EVIDENCE_SHORT = {
  "Der Tatort – die Bibliothek": "Leopold tot im Sessel. Karaffe ¾ voll. Sein Königsglas halb voll MIT LIPPENSTIFT, das Gästeglas leer. Zettel: „Für E. – endlich.“",
  "Ärztlicher Befund (Dr. Henrik Lux)": "Digoxin-Vergiftung, laut Henrik „im Punsch aus der Karaffe“. Tod 23:45–00:00. Angeblich fehlen 14 Tabletten im Bad.",
  "Die Zeitleiste – was alle wissen": "Mitternacht wollte Leopold vor allen das Erbe verkünden. 23:45 Interview mit Lotte. 00:05 Bruno findet ihn tot.",
  "Tante Inge (oben, mit ihrem Strickzeug)": "„Emil hätte das Raclette auch gemocht.“ – Wer ist Emil?",
  "Fund in der Wäschekammer": "Der blinkende Elchpulli vom Wichteln – Punschflecken am Ärmel, leerer Tablettenblister in der Tasche.",
  "Der Tresor": "Code 0703. Geld und Umschlag weg. Altes Foto: Leo & Emil 1963 – mit dem Königsglas.",
  "Zerrissenes Papier im Wintergarten": "Zerrissenes Gutachten von Dr. Lux: Leopold sei „nicht mehr geschäftsfähig“.",
  "Tante Inge erinnert sich": "Um 23:45 kam „das Christkind“ aus der Bibliothek – Elchpulli, Brille, sehr eilig.",
  "Türchen 24 – Leopolds Brief": "Leopolds Mitternachtsrede: Er hat Emil Brandt betrogen. Die Hälfte geht an Charlotte Brandt („trink aus Emils Glas“), ein Viertel an Enkel Johannes. Und: Henriks Geheimnis von 2019 kommt ins Buch.",
  "Das Diktiergerät": "23:41: Leopold nennt Lotte „Charlotte“, gibt ihr sein Königsglas und nimmt selbst das andere. DIE GLÄSER WURDEN GETAUSCHT.",
  "Die Tablettenschachtel aus dem Bad": "Im Bad fehlt KEIN Blister – Henrik hat gelogen. Der Blister aus dem Pulli ist ein „Ärztemuster“.",
  "Tante Inge hat noch etwas gesehen": "Felix rannte um 23:52 mit Umschlag raus. Nach dem Schrei wühlte der Doktor in der Wäschekammer.",
};
