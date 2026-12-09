// Kurzfassungen für die Spieleransicht: das Wichtigste auf einen Blick.

export const SECRET_SHORT = {
  viktoria: [
    "Du willst die Firma heimlich für 900 Mio. € an HollyCorp verkaufen. Papa hat es herausgefunden.",
    "23:20 Streit mit ihm in der Bibliothek („Über meine Leiche!“). Danach bis 23:55 allein auf der Terrasse – heimlich geraucht.",
    "Du bist unschuldig.",
  ],
  felix: [
    "Du hast 180.000 € Schulden bei Gerd „dem Schlitten“. Frist: Silvester.",
    "23:50 warst du in der Bibliothek und hast 5.000 € und den Umschlag „Türchen 24“ aus dem Tresor genommen. Papa krächzte „Fe… lix…“ – du bist weggerannt.",
    "Dabei hast du etwas Kleines unter den Sessel gekickt. Du bist unschuldig.",
  ],
  margot: [
    "Du hast seit einem Jahr eine Affäre mit Dr. Henrik Lux.",
    "Ihr wolltet Leopold per Gutachten für „nicht geschäftsfähig“ erklären lassen (50.000 € für Henrik).",
    "23:30–00:05 warst du mit Henrik im Wintergarten. Nachmittags hast du Lotte aus Leopolds Bad kommen sehen. Du bist unschuldig.",
  ],
  henrik: [
    "Deine Klinik ist pleite (300.000 € Schulden). Du hast eine Affäre mit Margot.",
    "Du hast das Gutachten „nicht geschäftsfähig“ geschrieben – und wieder zerrissen.",
    "Lotte hat dich beim Festessen gefragt, wie viele Tabletten gefährlich sind. Du bist unschuldig.",
  ],
  bruno: [
    "Du verkaufst seit Jahren heimlich Wein aus dem Keller – für die Krebsbehandlung deiner Tochter. Leopold wusste es.",
    "Du hast den Punsch um 23:15 probiert (sauber) und um 23:30 gebracht. Du kennst Lottes echten Namen: Charlotte Brandt.",
    "Du hast die Pulli-Verlosung notiert: Lotte hatte den blinkenden Elch. Du bist unschuldig.",
  ],
  joe: [
    "Du bist Leopolds Enkel Johannes – Sohn seiner Tochter Clara.",
    "23:35 warst du bei ihm: Die Karaffe war noch voll. Er sagte „Ich weiß, wer du bist“ und erwartete noch „die letzte Interviewstunde“.",
    "23:39 kam dir Lotte auf der Treppe entgegen, Richtung Bibliothek. Du bist unschuldig.",
  ],
  lotte: [
    "🔪 DU BIST DIE MÖRDERIN. Du darfst den ganzen Abend lügen.",
    "Du bist Charlotte Brandt – Enkelin von Emil Brandt, den Leopold 1965 um die Firma betrogen hat.",
    "23:41 hast du zerdrückte Herztabletten in seinen Punsch geschüttet. Deine Spuren: Elchpulli im Wäschekorb, verlorenes Diktiergerät, Joe hat dich auf der Treppe gesehen.",
  ],
  inge: [
    "Du bist gar nicht verwirrt – du tust nur so.",
    "1963 warst du in Emil Brandt verliebt, Leos betrogenen Partner.",
    "23:47 sahst du ein „Christkind mit Brille und Elchpulli“, 23:52 Felix mit einem Umschlag. Du bist unschuldig.",
  ],
};

export const TASKS = {
  viktoria: {
    1: "Gib nur zu, dass du um 23:20 kurz bei Papa warst. Lenk den Verdacht auf Felix und Joe.",
    2: "Gib den Streit zu und erzähl, was du um 23:42 durchs Fenster gesehen hast.",
    3: "Gib den HollyCorp-Deal zu und hilf, die Zeitleiste zu lösen.",
  },
  felix: {
    1: "Verrat noch nichts. Dein Alibi: Musik machen im Zimmer.",
    2: "Gib zu: Du warst um 23:50 in der Bibliothek, Papa lebte noch – und du bist weggerannt.",
    3: "Leg den Umschlag „Türchen 24“ auf den Tisch und lass ihn vorlesen.",
  },
  margot: {
    1: "Alibi: Geschenke einpacken mit Henrik. Erwähne, dass jeder wusste, wo die Tabletten liegen.",
    2: "Gib die Affäre zu und erzähl, dass Lotte aus Leopolds Bad kam.",
    3: "Gib das Gutachten zu.",
  },
  henrik: {
    1: "Lies den „Ärztlichen Befund“ vor. Alibi: Wintergarten mit Margot.",
    2: "Gib die Affäre zu und erzähl von Lottes Frage nach den Tabletten.",
    3: "Gib das Gutachten zu und erklär: Das Gift kam erst nach 23:15 in den Punsch.",
  },
  bruno: {
    1: "Erzähl als Zeuge alles zum Punsch, zum Streit und zu Joe. Nur den Weinkeller verschweigst du.",
    2: "Verrate Lottes echten Namen: Charlotte Brandt.",
    3: "Zieh deinen Loszettel: Lotte hatte den Elchpulli. Gib den Weinverkauf zu.",
  },
  joe: {
    1: "Erzähl, dass die Karaffe um 23:35 noch voll war. Wer du wirklich bist, bleibt geheim.",
    2: "Erzähl von der „letzten Interviewstunde“ und dass du Lotte auf der Treppe gesehen hast.",
    3: "Probier das Tiramisu vor allen. Dann gib zu: Du bist Leopolds Enkel.",
  },
  lotte: {
    1: "Lüg: Du warst in deinem Zimmer. Lenk den Verdacht auf Joe, Henrik, Viktoria und Felix.",
    2: "Weich jeder Enthüllung mit deinen Ausreden aus. Schieb es auf Felix oder auf Margot & Henrik.",
    3: "Bleib bei deiner Version – oder brich zusammen. Deine Entscheidung.",
  },
  inge: {
    1: "Sei rätselhaft. Erwähne Emil.",
    2: "Erzähl vom „Christkind mit Brille“.",
    3: "Erzähl von Felix’ Umschlag und sag zu Lotte: „Du hast Emils Augen.“",
  },
};

// Kurzfassung je Beweisstück (Schlüssel = Titel)
export const EVIDENCE_SHORT = {
  "Der Tatort – die Bibliothek": "Leopold tot im Sessel. Karaffe Punsch, zwei Gläser (eins leer, eins voll). Zettel: „Für E. – endlich.“ Tresor verschlossen.",
  "Ärztlicher Befund (Dr. Henrik Lux)": "Vergiftung mit Herztabletten (Digoxin) im Punsch. Tod zwischen 23:45 und 00:00. 14 Tabletten fehlen.",
  "Die Zeitleiste – was alle wissen": "23:00 Leopold geht in die Bibliothek. 00:05 Bruno findet ihn tot. Türchen 24 ist leer: „Der Inhalt liegt im Tresor.“",
  "Tante Inge (oben, mit ihrem Strickzeug)": "„Emil hätte das Raclette auch gemocht.“ – Wer ist Emil?",
  "Fund in der Wäschekammer": "Leopolds Elchpulli vom Pulli-Wichteln – mit Punschflecken und einem leeren Tablettenblister in der Tasche.",
  "Der Tresor": "Code 0703. Geld und Umschlag sind weg. Nur ein altes Foto: „Leo & Emil, 1963. Partner für immer.“",
  "Zerrissenes Papier im Wintergarten": "Zerrissenes Gutachten von Dr. Lux: Leopold sei „nicht mehr geschäftsfähig“. Nicht unterschrieben.",
  "Tante Inge erinnert sich": "Um 23:45 kam „das Christkind“ aus der Bibliothek – Elchpulli, Brille, sehr eilig.",
  "Türchen 24 – Leopolds Brief": "Leopold gesteht: Er hat 1965 seinen Partner Emil Brandt betrogen. Neues Testament: Die Hälfte geht an Emils Nachkommen („Charlotte, ich weiß, wer du bist“), ein Viertel an seinen Enkel Johannes.",
  "Das Diktiergerät": "Aufnahme von 23:41: Leopold sagt „Charlotte … ich weiß, wer Sie sind.“ Dann Klirren am Glas und Plätschern.",
  "Tante Inge hat noch etwas gesehen": "Felix rannte um 23:52 mit einem Umschlag raus. Das Christkind trug eine echte Brille, keine Sonnenbrille. „Eine von euch hat Emils Augen.“",
};
