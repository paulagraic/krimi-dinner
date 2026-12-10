// "Das letzte Türchen" – finale Fassung.
// Der Täter wird beim Mischen zufällig aus vier Kandidaten gezogen (KILLERS).
// Jede Variante hat eine eigene, in sich stimmige Beweiskette. Spieler bekommen
// nur ihre eigene Rolle und die freigeschalteten Runden.

export const TITLE = "Das letzte Türchen";
export const SUBTITLE = "Ein Weihnachtskrimi in der Villa Avenarius";

export const PHASES = [
  { id: 0, short: "Einladung", title: "Vor der Party" },
  { id: 1, short: "Aperitif", title: "Runde 1 · Aperitif – Erste Aussagen" },
  { id: 2, short: "Raclette", title: "Runde 2 · Raclette – Die Masken fallen" },
  { id: 3, short: "Tiramisu", title: "Runde 3 · Tiramisu – Türchen 24" },
  { id: 4, short: "Anklage", title: "Die Anklage – Wer war es?" },
  { id: 5, short: "Auflösung", title: "Die Auflösung" },
];

export const TEASER = [
  "Heiligabend in der Villa Avenarius, tief eingeschneit im Allgäu. August Avenarius, der „Weihnachtskönig“ Deutschlands, hat seine Familie zu sich gerufen. Um Mitternacht will er vor allen das letzte Türchen öffnen – und verkünden, was aus seiner Firma wird.",
  "Er wird es nicht mehr erleben. Oder sollte es ihn gar nicht treffen?",
  "Dresscode: Schick – es ist die Weihnachtsfeier in der Villa Avenarius. Dazu ein, zwei Accessoires deiner Figur (stehen in deinem Dossier). Auf dem Tisch: Raclette und Tiramisu. Und eine Leiche in der Bibliothek.",
];

export const PROLOG = [
  "August Avenarius, 79, ist der Weihnachtskönig Deutschlands. 1963 fing er mit einem einzigen Lebkuchenstand auf dem Nürnberger Christkindlesmarkt an. Sein Markenzeichen bis heute: die Avenarius-Lebkuchen „nach altem Familienrezept“. Heute gehört ihm die Avenarius Weihnachtswelt: Lebkuchen in jedem Supermarkt, Christbaumschmuck, 40 Weihnachtsmärkte in ganz Europa. Geschätzter Wert: 900 Millionen Euro.",
  "Jedes Jahr holt er die Familie über die Feiertage in die Villa Avenarius. Und jedes Jahr dieselbe Tradition: Um Mitternacht versammeln sich alle am Kamin in der Eingangshalle, und August öffnet vor Publikum das 24. Türchen seines riesigen Adventskalenders.",
  "Beim Festessen an Heiligabend klopfte er an sein Glas: „Ihr wisst, mein Herz macht schon länger nicht mehr richtig mit. Die Ärzte sagen, das hier ist vielleicht mein letztes Weihnachten. Deshalb ist in Türchen 24 dieses Jahr keine Schokolade. Um Mitternacht verkünde ich euch, was aus der Firma und aus dieser Familie wird. Es ist das wichtigste Geschenk meines Lebens. Und nicht jedem von euch wird es gefallen.“",
  "Dann hob er sein Königsglas in Richtung seiner Biografin: „Mila, heute um Viertel vor zwölf – unser letztes Interview. Bringen Sie Ihr Diktiergerät mit. Das letzte Kapitel wird ein Knaller. Da kommt alles rein. Über jeden hier am Tisch.“ Es wurde sehr still.",
  "Jeder im Haus kennt das Ritual: Wer spätabends zu August in die Bibliothek darf, trinkt mit ihm einen Glühwein. Er aus seinem Königsglas, der Gast aus einem schlichten Glas.",
  "Um 23:00 zog sich August in die Bibliothek zurück. Um 00:05 fand ihn Butler Wilhelm dort: zusammengesunken in seinem Ohrensessel vor dem Kamin. Tot. Das Türchen wurde nie geöffnet.",
  "Draußen tobt seit Stunden ein Schneesturm. Die Straße ins Tal ist dicht, das Handynetz tot. Die Polizei kommt frühestens morgen früh mit dem Räumfahrzeug.",
  "Jetzt ist der Abend des ersten Weihnachtsfeiertags. Luca, der Koch, hat trotzdem gekocht: Raclette („August bestand darauf – da muss jeder selbst ran, wie im echten Leben“) und sein berühmtes Tiramisu. Ihr sitzt zusammen am Tisch, die Pfännchen brutzeln. Eine Person an diesem Tisch ist ein Mörder oder eine Mörderin. Und niemand steht auf, bevor die Wahrheit auf dem Tisch liegt.",
];

export const VICTIM = {
  name: "August Avenarius",
  age: 79,
  teaser: "Das Opfer. Der Weihnachtskönig.",
  publicInfo: [
    "Gründer der Avenarius Weihnachtswelt – vom einzelnen Lebkuchenstand 1963 zum 900-Millionen-Imperium. Markenzeichen: Lebkuchen „nach altem Familienrezept“.",
    "Großzügig, launisch, sentimental. Liebt Rituale und große Auftritte. Seit drei Jahren herzkrank, nimmt täglich Digoxin. An Heiligabend sagte er: Es wird schlimmer – vielleicht ist es sein letztes Weihnachten.",
    "Trinkt seinen Glühwein nur aus seinem „Königsglas“, einem Kristallkelch mit eingravierter Krone. Niemand sonst darf daraus trinken.",
    "Wollte um Mitternacht vor allen „Türchen 24“ öffnen und verkünden, was aus seiner Firma wird. Um 00:05 wurde er tot in seiner Bibliothek gefunden.",
  ],
};

export const RULES = [
  "Lies nur dein eigenes Dossier und zeig dein Handy niemandem.",
  "Runde 1 beginnt mit einer Vorstellungsrunde: Jede Person stellt ihre Figur in eigenen Worten vor.",
  "Geheimnisse darfst du verschweigen, ausweichen und flunkern – bis in deinem Dossier „Muss raus“ steht. Dann sagst du die Wahrheit.",
  "Nur der Täter oder die Täterin darf bis zum Schluss lügen. Wer es ist, wurde zufällig ausgelost – nicht einmal die Gastgeberin weiß es.",
  "Der Host schaltet die Runden frei. Neue Hinweise und Beweise erscheinen dann automatisch auf allen Handys.",
  "Am Ende stimmt jede Person geheim ab, wer es war. Danach kommt die Auflösung.",
  "Die Rollen wurden zufällig verteilt. Wer eine Figur des anderen Geschlechts spielt: umso besser.",
  "Alice ist die Gastgeberin. Ihr Wort ist Gesetz. Wer sie beim Vorlesen unterbricht, macht ihr das nächste Raclette-Pfännchen.",
];

export const IMPRO_RULES = [
  "Nichts auswendig lernen. Sag es in deinen Worten – so wie deine Figur reden würde.",
  "„Muss raus“ ist Pflicht (sonst ist der Fall nicht lösbar). Wann und wie, entscheidest du.",
  "Alles andere darfst du erfinden – solange es den Fakten nicht widerspricht.",
  "Ja-und statt Nein: Wenn dir jemand etwas andichtet, spiel mit, solange es deinem Geheimnis nicht widerspricht.",
  "Halte Geheimnisse zurück, bis man dich drängt – oder bis es dramatisch passt.",
];

// Vorlesetexte für die Gastgeberin. {son}, {cook} … werden durch Namen ersetzt.
export const ROUND_INTROS = {
  1: {
    read: [
      "Meine Damen und Herren, liebe Familie, liebe Angestellte, liebe Verdächtige: Willkommen in der Villa Avenarius.",
      "Draußen tobt der Schneesturm. Die Straße ins Tal ist dicht, das Handynetz ist tot. (Bitte tut so. Eure Dossiers funktionieren natürlich trotzdem.)",
      "Gestern Nacht, an Heiligabend, um fünf nach zwölf, wurde August Avenarius – der Weihnachtskönig – tot in seiner Bibliothek gefunden. Vergiftet. Fünf Minuten bevor er vor uns allen das letzte Türchen öffnen wollte. Fünf Minuten bevor er verkünden wollte, was aus seiner Firma wird.",
      "Und vorher hatte er noch etwas angekündigt: Seine Biografin schreibt ein Buch. Über ihn. Und über jeden von uns.",
      "Die Polizei kommt erst morgen früh. Bis dahin sitzen wir hier fest. Mit Raclette, mit Tiramisu – und mit einem Mörder oder einer Mörderin. Wer es ist, weiß nicht einmal ich.",
      "Bevor wir anfangen, lernen wir uns kennen. Jede Person stellt jetzt ihre Figur vor. Lügen ist erlaubt. Für eine Person sogar Pflicht.",
      "Und vergesst nicht: Ich bin die Gastgeberin. Wer mich unterbricht, macht mir das nächste Pfännchen.",
    ],
    regie: [
      "Vorstellungsrunde: Jede Person stellt ihre Figur in eigenen Worten vor (Stichpunkte im Dossier, Tab „Jetzt“). Nicht ablesen – improvisieren!",
      "Danach liest {doctor} den „Ärztlichen Befund“ vor, {butler} erzählt, wie der Glühwein in die Bibliothek kam.",
      "Dann freie Verhöre: Alle improvisieren mit ihrem Spickzettel. Ca. 30–40 Minuten, gern mit Aperitif.",
    ],
  },
  2: {
    read: [
      "Die Pfännchen sind heiß, der Käse schmilzt – und die ersten Alibis auch.",
      "Während ihr Aperitif getrunken habt, ist einiges passiert: In der Garderobe wurde etwas gefunden. Der Tresor in der Bibliothek ist offen. Und im Papierkorb des Wintergartens lagen Schnipsel, die jemand lieber verbrannt hätte.",
      "Außerdem fällt einigen von euch plötzlich ein, was ihr vorhin leider… vergessen hattet. Schaut in eure Dossiers.",
      "Neue Regel für diese Runde: Wer beim Lügen erwischt wird, gibt sein nächstes Pfännchen an die Person ab, die es aufgedeckt hat.",
      "Guten Appetit. Und passt auf, was ihr trinkt.",
    ],
    regie: [
      "Lies zuerst „Was wir bisher wissen“ vor, dann die Einleitung.",
      "Lest die neuen Beweise laut vor (Tab „Beweise“): Garderobe, Tresor, Wintergarten.",
      "Achte darauf, dass {son} von seinem Schluck aus der Karaffe erzählt – das ist der erste große Wendepunkt.",
      "Gute Gelegenheit für deinen Gastgeberinnen-Joker, falls jemand zu sehr ausweicht.",
    ],
  },
  3: {
    read: [
      "Das Tiramisu kommt. {cook} hat es vor unseren Augen probiert – und lebt noch. Ein gutes Zeichen.",
      "Es ist fast Mitternacht. Genau einen Tag nachdem August gestorben ist. Zeit für das letzte Türchen.",
      "Jemand an diesem Tisch hat etwas aus dem Tresor genommen. Und unter dem Ohrensessel in der Bibliothek wurde etwas gefunden, das jemand ganz sicher nicht verlieren wollte.",
      "Und ich stelle euch eine Frage, über die ihr beim Tiramisu nachdenken solltet: Was, wenn August gar nicht sterben sollte?",
      "{son} – hast du uns vielleicht etwas mitgebracht?",
    ],
    regie: [
      "Lies zuerst „Was wir bisher wissen“ vor, dann die Einleitung.",
      "Warte, bis {son} den Umschlag „Türchen 24“ auf den Tisch legt. Dann lässt du den Brief laut vorlesen – am besten von jemandem mit Gefühl in der Stimme.",
      "Danach das Diktiergerät vorlesen. Langsam. Mit Pausen.",
      "Dann den Beweis „Der Blister unter der Lupe“ vorlesen.",
      "Die große Frage dieser Runde: Wenn August die Gläser getauscht hat – wen wollte der Mörder eigentlich töten? Und warum?",
    ],
  },
  4: {
    read: [
      "Genug gegessen. Genug gelogen. Zeit für die Anklage.",
      "Jede Person hat jetzt eine Minute für ihr Schlussplädoyer: Wen verdächtigst du – und warum? Wir gehen im Uhrzeigersinn. Die Gastgeberin fängt an. Natürlich.",
      "Danach stimmt jede Person geheim am Handy ab. Ihr könnt eure Stimme noch ändern, bis ich die Auflösung starte.",
      "Kleiner Hinweis: Wer den Täter oder die Täterin findet, darf beim Abwasch zuschauen.",
    ],
    regie: [
      "Lies zuerst „Was wir bisher wissen“ vor – das ist die Grundlage für die Plädoyers.",
      "Plädoyers reihum, je ca. 1 Minute.",
      "Dann alle abstimmen lassen. Oben im Host-Bereich siehst du, wie viele schon abgestimmt haben.",
      "Wenn alle abgestimmt haben: Trommelwirbel – und Phase 5 freischalten.",
    ],
  },
  5: {
    read: [
      "Die Stimmen sind gezählt. Die Polizei ist… immer noch nicht da. Also machen wir es selbst.",
      "Auf euren Handys steht jetzt die Wahrheit. Ich lese sie vor.",
    ],
    regie: [
      "Lies die Auflösung vor (Tab „Auflösung“ oder hier unten).",
      "Dann bekommt der Täter oder die Täterin das letzte Wort – im Dossier steht ein Geständnis bereit.",
      "Zum Schluss: Gläser hoch. Auf August. Und auf Theo.",
    ],
  },
};

// ---------------------------------------------------------------------------
// Rollen (Grundfassung = unschuldig). Runden: task, know, must, push, dodge, ask, say
// ---------------------------------------------------------------------------

export const ROLES = [
  {
    id: "ceo",
    name: "Valerie Avenarius",
    age: 52,
    gender: "w",
    teaser: "Die älteste Tochter. CEO der Avenarius Weihnachtswelt. Kalt wie der Januar.",
    costume: "Schick in Schwarz, Weiß oder Eisblau. Dazu: Perlenkette, streng zurückgebundene Haare, Handy immer in der Hand.",
    publicInfo: [
      "Valerie Avenarius, 52, ist Augusts älteste Tochter und führt seit zehn Jahren das Familienimperium.",
      "Ihr Vater nannte sie „meine Eiskönigin“. Sie lacht selten, telefoniert ständig und hält Weihnachten für ein Quartalsgeschäft.",
    ],
    speech: "„Valerie Avenarius. CEO. Ich habe dieses Unternehmen zehn Jahre lang am Laufen gehalten, während andere an diesem Tisch Glühwein-NFTs erfunden haben. Mein Vater nannte mich seine Eiskönigin. Ich nenne das Professionalität. Lasst uns das hier zügig klären, ich habe morgen früh Calls.“",
    speechPoints: ["CEO der Avenarius Weihnachtswelt", "Papa nannte dich „Eiskönigin“", "Du willst das hier schnell klären – du hast Termine"],
    style: {
      vibe: "Eiskalte CEO. Kurze Sätze, schaut ständig aufs Handy, behandelt alle wie Angestellte.",
      gags: ["„Nächste Frage.“", "Alles in Business-Sprache („Das ist nicht mein KPI“)", "Droh Leuten mit Kündigung – auch denen, die nicht für dich arbeiten"],
    },
    secret: [
      "Seit acht Monaten verhandelst du heimlich mit dem US-Konzern HollyCorp. Sie wollen die Firma kaufen – für 900 Millionen Euro. Dein Vater hätte niemals zugestimmt.",
      "Am Nachmittag hat er es herausgefunden. Um 23:20 bist du zu ihm in die Bibliothek. Es ist eskaliert: „Über meine Leiche verkaufst du mein Lebenswerk!“",
      "Ab ca. 23:24 warst du auf der Terrasse, allein, bis 23:55. Du hast heimlich geraucht (offiziell hast du vor zwölf Jahren aufgehört).",
      "Um 23:42 hast du durchs Bibliotheksfenster geschaut: Im Sessel saß jemand mit dem Rücken zu dir, mit einem kleinen schwarzen Ding in der Hand. Papa schenkte zwei Gläser ein – und gab der Person sein Königsglas. Selbst nahm er das schlichte. Das hat er in 52 Jahren nie getan.",
      "Du hast deinen Vater nicht getötet.",
    ],
    secretShort: [
      "Du willst die Firma heimlich für 900 Mio. an HollyCorp verkaufen. Papa wusste es.",
      "23:20 Streit („Über meine Leiche!“), danach allein auf der Terrasse – heimlich geraucht.",
      "23:42 durchs Fenster: Papa gab jemandem sein Königsglas und trank selbst aus dem schlichten. Du bist unschuldig.",
    ],
    rounds: {
      1: {
        task: "Gib nur zu, dass du um 23:20 kurz bei Papa warst. Lenk den Verdacht auf andere.",
        must: ["Du warst um 23:20 kurz bei Papa – „Geschäftliches“"],
        push: ["Grill Benni wegen Geld", "Frag Luca, warum Papa ihn so mochte", "Spiel die Genervte, die alles für Zeitverschwendung hält"],
        dodge: ["Du hättest Anwälte geschickt, keinen Glühwein"],
        say: [{ cue: "Wenn dich jemand beschuldigt", line: "„Ich führe ein Unternehmen mit 4.000 Leuten. Ich hätte Anwälte geschickt, keinen Glühwein.“" }],
      },
      2: {
        task: "Gib den Streit und das Rauchen zu. Erzähl von der Person im Sessel.",
        must: ["Der Streit („Über meine Leiche!“)", "Du warst auf der Terrasse und hast heimlich geraucht", "23:42 saß jemand im Sessel, mit kleinem schwarzem Ding in der Hand"],
        push: ["Das Rauchen erst zugeben, wenn man dich drängt – peinlich berührt"],
        say: [{ cue: "Den Streit zugeben", line: "„Er hat gebrüllt: ‚Über meine Leiche!‘ – und jetzt… ist es seine Leiche. Glaubt ihr, mir ist das nicht selbst aufgefallen?“" }],
      },
      3: {
        task: "Gib den HollyCorp-Deal zu – und erzähl, dass Papa die Gläser getauscht hat.",
        must: ["Der HollyCorp-Deal", "Papa gab der Person sein Königsglas und trank selbst aus dem schlichten Glas"],
        push: ["Stell die große Frage: Für wen war das schlichte Glas gedacht?"],
        say: [{ cue: "Das Detail mit dem Glas", line: "„Papa hat der Person sein Königsglas gegeben. SEIN Glas. Das hat er nicht mal mir gegeben. Er selbst hat aus dem schlichten getrunken.“" }],
      },
    },
    plea: { push: ["Sachlich wie im Meeting: Wem galt das Gift – und wer kam ans Tablett?"] },
  },

  {
    id: "son",
    name: "Benni Avenarius",
    age: 34,
    gender: "m",
    teaser: "Der jüngste Sohn. DJ, Influencer, Gründer gescheiterter Start-ups. Immer gut gelaunt – meistens.",
    costume: "Schick, aber mit Ansage. Dazu: Sonnenbrille (auch drinnen!), Goldkette, Kopfhörer um den Hals. Glitzersakko erlaubt.",
    publicInfo: [
      "Benni Avenarius, 34, alias „DJ Benni Bells“. 41.000 Follower. Seine Start-ups: Glühwein-NFTs, der Energydrink „Lebkuchen Rush“ und eine Dating-App für Weihnachtsmarkt-Singles. Alle pleite.",
      "Liebling von Tante Gertrud, Sorgenkind aller anderen. Die Sonnenbrille nimmt er praktisch nie ab.",
    ],
    speech: "„Yo. Benni. Manche kennen mich als DJ Benni Bells – 41.000 Follower. Gründer von ‚Lebkuchen Rush‘, dem ersten Energydrink mit Zimt. Unterschätzt. Genau wie ich. Die Sonnenbrille bleibt auf, das ist Branding. Papa und ich hatten unsere Differenzen. Hauptsächlich finanzielle.“",
    speechPoints: ["DJ Benni Bells, 41.000 Follower", "Gründer von „Lebkuchen Rush“", "Mit Papa gab es „finanzielle Differenzen“"],
    style: {
      vibe: "Großspuriger Influencer-Sohn. Sonnenbrille bleibt auf, redet laut, wird bei Druck sofort nervös.",
      gags: ["Bewirb ständig „Lebkuchen Rush“", "Nenn alle „Bro“", "Wenn’s eng wird: Sonnenbrille zurechtrücken und Thema wechseln"],
    },
    secret: [
      "Du hast 180.000 € Schulden bei Gerd „dem Schlitten“, einem sehr unfreundlichen Geschäftsmann. Frist: Silvester.",
      "Du kennst den Tresorcode – 0703, der Geburtstag deiner verstorbenen Mutter. Um 23:50 bist du in die Bibliothek geschlichen. Papa saß im Sessel, die Augen zu.",
      "Vor Nervosität hast du einen großen Schluck Glühwein direkt aus der Karaffe genommen.",
      "Im Tresor: 5.000 € und ein versiegelter Umschlag „Türchen 24“. Du hast beides genommen.",
      "Dann krächzte Papa: „Ben… ni…“. Du bist in Panik weggerannt und hast dabei etwas Kleines unter den Sessel gekickt. Erst als Wilhelm um 00:05 schrie, hast du verstanden: Er lag im Sterben.",
      "Du hast deinen Vater nicht getötet. Aber du bist weggerannt.",
    ],
    secretShort: [
      "180.000 € Schulden bei Gerd „dem Schlitten“. Frist: Silvester.",
      "23:50 in der Bibliothek: Schluck aus der Karaffe (du lebst!), 5.000 € und Umschlag „Türchen 24“ aus dem Tresor. Papa krächzte „Ben… ni…“ – du bist weggerannt.",
      "Du hast etwas Kleines unter den Sessel gekickt. Du bist unschuldig.",
    ],
    rounds: {
      1: {
        task: "Verrat noch nichts. Dein Alibi: Musik machen im Zimmer.",
        know: ["Um 23:50 sahst du: Papas Königsglas halb voll mit Lippenstift am Rand, das schlichte Glas leer."],
        must: ["Alibi: Zimmer, Kopfhörer, neuer Track"],
        push: ["Stichel gegen Larissa und den Doktor: Was machen die so oft im Wintergarten?", "Weich jeder Geldfrage mit Start-up-Sprech aus"],
        say: [{ cue: "Dein Alibi", line: "„Ich war im Zimmer, Kopfhörer auf, neuer Track: ‚Stille Nacht – Techno Remix‘. Hab nichts gehört.“" }],
      },
      2: {
        task: "Gestehe den Tresor – und dass du aus der Karaffe getrunken hast und lebst!",
        must: ["23:50 in der Bibliothek, Tresor, Papa krächzte, du bist weggerannt", "WICHTIG: Du hast aus der Karaffe getrunken – und lebst! Das Gift war NICHT in der Karaffe", "Du hast was Kleines unter den Sessel gekickt"],
        push: ["Mach das Geständnis groß: Pause, Sonnenbrille ab", "Den Umschlag verschweigst du noch"],
        say: [{ cue: "Die Bombe", line: "„Ich hab vorher einen RIESIGEN Schluck aus der Karaffe genommen. Für den Mut. Und ich sitze hier. Ich lebe! Das Gift war nicht in der Karaffe!“" }],
      },
      3: {
        task: "Leg den Umschlag „Türchen 24“ auf den Tisch und lass ihn vorlesen.",
        must: ["Leg den Umschlag auf den Tisch – Siegel noch zu – und lass jemand anderen vorlesen"],
        push: ["Reagier auf den Brief: Ein Jahr am Ofen? Deal."],
        say: [{ cue: "Nach dem Brief", line: "„Ein Jahr. Am OFEN. … Okay, Papa. Deal.“" }],
      },
    },
    plea: { push: ["Du bist der lebende Beweis, dass die Karaffe sauber war"] },
  },

  {
    id: "widow",
    name: "Larissa Avenarius",
    age: 47,
    gender: "w",
    teaser: "Augusts zweite Ehefrau. Ehemalige Eiskunstläuferin. Glamour mit messerscharfem Blick.",
    costume: "Schick mit maximalem Funkeln. Dazu: große Ohrringe, Strass, Federboa oder (Kunst-)Pelzstola.",
    publicInfo: [
      "Larissa Avenarius, 47, gewann 1998 Bronze bei der Eiskunstlauf-EM. Seit sechs Jahren mit dem 32 Jahre älteren August verheiratet. Die Familie nennt sie „die Pirouette“ – sie dreht sich immer dahin, wo das Geld ist.",
      "Es gibt einen Ehevertrag. Was drinsteht, wissen nur sie und August.",
    ],
    speech: "„Larissa Avenarius. Ja, die Larissa – Bronze bei der EM 1998, Kür zu ‚Last Christmas‘. August und ich waren sechs Jahre verheiratet, und bevor jemand fragt: Ja, es gibt einen Ehevertrag. Nein, der geht euch nichts an. Ich habe August geliebt. Auf meine Art. Mit Pirouetten.“",
    speechPoints: ["Witwe, 6 Jahre mit August verheiratet", "Bronze bei der EM 1998", "Ja, es gibt einen Ehevertrag – geht keinen was an"],
    style: {
      vibe: "Dramatische Ex-Eiskunstläuferin. Elegant, spitz, jede Antwort ist eine kleine Show.",
      gags: ["Erwähn die Bronzemedaille bei jeder Gelegenheit", "Nenn alle „Schätzchen“", "Bei Anschuldigungen: theatralisch an die Brust fassen"],
    },
    secret: [
      "Der Ehevertrag ist brutal: Im Todesfall bekommst du nur ein Wohnrecht in der Villa.",
      "Seit einem Jahr hast du eine Affäre mit Dr. Julius Hartmann, Augusts Hausarzt.",
      "Du hast Julius überredet, ein Gutachten vorzubereiten: August sei „nicht mehr geschäftsfähig“. Dafür hast du ihm 50.000 € versprochen. Er hat es zerrissen.",
      "Am Nachmittag hast du Mila allein aus Augusts Privatbad kommen sehen – dort liegen seine Herztabletten.",
      "Ab 23:15 warst du mit Julius im Wintergarten. Offizielle Version: Geschenke einpacken.",
      "Beim Festessen saßt du den ganzen Abend neben Julius.",
    ],
    secretShort: [
      "Affäre mit Dr. Julius Hartmann. Ihr wolltet August per Gutachten für „nicht geschäftsfähig“ erklären lassen.",
      "Du hast Mila nachmittags aus Augusts Bad kommen sehen.",
      "Ab 23:15 mit Julius im Wintergarten.",
    ],
    rounds: {
      1: {
        task: "Alibi: ab 23:15 Geschenke einpacken mit Julius.",
        must: ["Alibi: ab 23:15 mit Julius im Wintergarten"],
        push: ["Mach Valerie wegen des Streits fertig", "Wenn man dich Goldgräberin nennt: beleidigt, aber elegant kontern"],
        say: [{ cue: "Gegen Valerie", line: "„‚Über meine Leiche‘ ist kein Satz, den man an Heiligabend sagt, Schätzchen.“" }],
      },
      2: {
        task: "Gib die Affäre zu und erzähl, dass Mila aus Augusts Bad kam.",
        must: ["Die Affäre mit Julius", "Mila kam nachmittags allein aus Augusts Bad"],
        push: ["Frag Mila vor allen: Was hast du im Bad gesucht?"],
        say: [{ cue: "Die Affäre zugeben", line: "„Na schön. Julius und ich sind zusammen. August war 79, nicht blind.“" }],
      },
      3: {
        task: "Gib das Gutachten zu.",
        must: ["Das Gutachten und die 50.000 €"],
        push: ["Reagier auf den Brief: August wusste alles"],
        say: [],
      },
    },
    plea: { push: ["Dramatisch: Du erkennst, wer Angst hat zu stürzen"] },
  },

  {
    id: "doctor",
    name: "Dr. Julius Hartmann",
    age: 55,
    gender: "m",
    teaser: "Augusts Hausarzt und Golfpartner seit 15 Jahren. Charmant und korrekt – nach außen.",
    costume: "Schick. Dazu: Stethoskop um den Hals oder eine Arzttasche, Lesebrille, gern ein Golfhandschuh in der Brusttasche.",
    publicInfo: [
      "Dr. med. Julius Hartmann, 55, seit 15 Jahren Augusts Hausarzt – und sein Golfpartner, der ihn immer gewinnen lässt.",
      "Er hat August Digoxin verschrieben und letzte Nacht den Tod festgestellt.",
    ],
    speech: "„Dr. Julius Hartmann, Allgemeinmedizin. Fünfzehn Jahre Augusts Arzt und sein Golfpartner. Er hat jedes Spiel gewonnen – medizinisch ein Wunder, sportlich meine Großzügigkeit. Und nur damit das klar ist: Wenn ein Arzt jemanden umbringen wollte, würdet ihr es nie merken. (Pause.) Das war ein Witz.“",
    speechPoints: ["Augusts Hausarzt und Golfpartner", "Du hast den Tod festgestellt", "Ein schlechter Arztwitz zum Schluss"],
    style: {
      vibe: "Charmanter, selbstverliebter Arzt. Ruhig, kompetent, erklärt alles medizinisch und lacht über eigene Witze.",
      gags: ["Stell Diagnosen über die anderen („Sie schwitzen – Stresssymptom“)", "Golf-Anekdoten, die niemand hören will", "„Das war ein Witz.“"],
    },
    secret: [
      "Deine Privatklinik ist pleite. 300.000 € Schulden.",
      "Seit einem Jahr hast du eine Affäre mit Larissa.",
      "Larissa hat dich überredet, ein Gutachten zu schreiben: August sei „nicht mehr geschäftsfähig“. Du hast es zerrissen – medizinisch Unsinn.",
      "Ab 23:15 warst du mit Larissa im Wintergarten.",
      "Dein Befund: Digoxin-Überdosis. Du bist davon ausgegangen, dass es im Glühwein aus der Karaffe war. Im Badezimmerschrank fehlte ein Blister (14 Tabletten) – du hattest morgens selbst nachgezählt.",
    ],
    secretShort: [
      "Klinik pleite. Affäre mit Larissa. Du hast ein falsches Gutachten geschrieben – und zerrissen.",
      "Dein Befund: Digoxin, vermutlich in der Karaffe. Im Bad fehlt ein Blister.",
      "Ab 23:15 mit Larissa im Wintergarten.",
    ],
    rounds: {
      1: {
        task: "Lies den „Ärztlichen Befund“ vor. Alibi: Wintergarten mit Larissa.",
        must: ["Lies den „Ärztlichen Befund“ vor", "Alibi: ab 23:15 mit Larissa im Wintergarten"],
        push: ["Verteidige dich: Du verschreibst auch Ibuprofen", "Frag Mila, ob sie um 23:45 beim Interview war"],
        say: [{ cue: "Wenn man dich verdächtigt", line: "„Ja, ich habe es verschrieben. Ich verschreibe auch Ibuprofen. Bin ich jetzt verdächtig für jede Kopfschmerztablette in Bayern?“" }],
      },
      2: {
        task: "Gib die Affäre zu. Ordne medizinisch ein.",
        must: ["Die Affäre mit Larissa"],
        push: ["Wenn Benni lebt: Dann war das Gift nicht in der Karaffe, sondern im Glas. Gib dich geschlagen – du hast dich geirrt"],
        say: [{ cue: "Wenn Benni aus der Karaffe getrunken hat", line: "„Dann… habe ich mich geirrt. Das Gift war im Glas. Nicht in der Karaffe.“" }],
      },
      3: {
        task: "Gib das Gutachten zu.",
        must: ["Das Gutachten – du hast es zerrissen"],
        push: ["Reagier gekränkt auf den Brief („Golf ist kein Sport“)"],
        say: [],
      },
    },
    plea: { push: ["Stell eine „Diagnose“: Zugang zu Tabletten + Zugang zum Tablett + Motiv gegen Mila"] },
  },

  {
    id: "butler",
    name: "Wilhelm Brenner",
    age: 63,
    gender: "m",
    teaser: "Butler und Hausverwalter seit 31 Jahren. Weiß alles. Sagt wenig.",
    costume: "Schick. Dazu: Fliege, weiße Handschuhe, ein Geschirrtuch über dem Arm. Unbewegte Miene.",
    publicInfo: [
      "Wilhelm Brenner, 63, dient seit 31 Jahren im Haus Avenarius. Er kennt jeden Winkel der Villa – und jedes Geheimnis der Familie.",
      "Er hat August um 00:05 tot aufgefunden. Natürlich sagen alle: „Der Butler war’s.“",
    ],
    speech: "„Wilhelm Brenner. Ich diene diesem Haus seit einunddreißig Jahren. Ich habe Windeln gewechselt, Silber poliert und mindestens drei Skandale diskret entsorgt. Ich weiß, was Sie alle denken: ‚Der Butler war’s.‘ Ich muss Sie enttäuschen. Der Butler war beim Silber.“",
    speechPoints: ["31 Jahre Butler im Haus", "Du weißt von allen Skandalen", "„Der Butler war’s“? Nein – der Butler war beim Silber"],
    style: {
      vibe: "Würdevoller Butler. Förmlich (Sie, Herr/Frau), sieht alles, sagt nur das Nötigste – trockener Humor.",
      gags: ["Schenk ständig nach, auch ungefragt", "Siez alle, auch die Gastgeberin", "„Ich frage nie nach.“"],
    },
    secret: [
      "Seit Jahren verkaufst du heimlich Flaschen aus Augusts Weinkeller – für die Krebsbehandlung deiner Tochter Kasia. August sagte letzte Woche: „Ich weiß Bescheid, Wilhelm.“",
      "Um 23:15 hast du in der Anrichte den Glühwein in die Karaffe gefüllt und probiert – einwandfrei. Aufs Tablett: Augusts Königsglas und ein schlichtes Gästeglas, „für Frau Berg, zum Interview“, wie bestellt.",
      "Dann hast du von 23:18 bis 23:28 im Flur den Streit zwischen August und Valerie belauscht. Das Tablett stand so lange allein in der Anrichte.",
      "Um 23:30 hast du das Tablett in die Bibliothek gebracht. Um 23:38 kam Luca heraus – mit Tränen und einem Lächeln. Danach hast du Silber poliert. Um 00:05 hast du August gefunden.",
      "Am 22. lag in Milas Handtasche ein Ausweis: Mila Kranich. Nicht Berg.",
    ],
    secretShort: [
      "Du verkaufst heimlich Wein – für die Behandlung deiner Tochter. August wusste es.",
      "23:15 Glühwein probiert (sauber). Tablett: Königsglas + Gästeglas für Mila. Es stand 23:18–23:28 allein in der Anrichte.",
      "Mila heißt eigentlich Kranich. Du bist unschuldig.",
    ],
    rounds: {
      1: {
        task: "Erzähl als Zeuge alles zum Glühwein, zu den zwei Gläsern, zum Streit und zu Luca.",
        must: ["23:15 Glühwein abgefüllt und probiert – einwandfrei", "Tablett: Königsglas für den Herrn, schlichtes Gästeglas für Frau Berg", "23:20 Streit gehört, 23:30 Tablett gebracht, 23:38 Luca mit Tränen"],
        push: ["Starte mit einem trockenen Witz übers giftfreie Raclette", "Wenn jemand „Der Butler war’s“ sagt: würdevoll beleidigt"],
        say: [{ cue: "Gleich zu Beginn", line: "„Das heutige Raclette ist giftfrei. Ich habe jede Scheibe persönlich vorgekostet. Bis auf den Bergkäse. Den mag ich nicht.“" }],
      },
      2: {
        task: "Verrate Milas echten Namen – und dass das Tablett unbeaufsichtigt war.",
        must: ["In Milas Tasche lag ein Ausweis: Mila Kranich", "Das Tablett stand 23:18–23:28 allein in der Anrichte – du hast gelauscht"],
        push: ["Gib das Lauschen zerknirscht zu"],
        say: [{ cue: "Der Ausweis", line: "„In Frau Bergs Tasche lag ein Ausweis. Name: Mila Kranich. Ich frage nie nach. Bis jetzt.“" }],
      },
      3: {
        task: "Gestehe den Weinverkauf.",
        must: ["Der Weinverkauf – für Kasia"],
        push: ["Werd emotional: August hat dir verziehen"],
        say: [],
      },
    },
    plea: { push: ["31 Jahre Menschenkenntnis: Erzähl, woran du Lügner erkennst – dann klag an"] },
  },

  {
    id: "cook",
    name: "Luca Moretti",
    age: 29,
    gender: "m",
    teaser: "Der Privatkoch. Seit drei Wochen im Haus. Talentiert, still – und August mochte ihn auffällig gern.",
    costume: "Schick. Dazu: Kochschürze oder Kochmütze, Raclette-Schaber in der Tasche.",
    publicInfo: [
      "Luca Moretti, 29, Privatkoch für die Feiertage. Hat in Turin und Zermatt gekocht und macht ein Tiramisu, für das man töten könnte. (Schlechte Wortwahl, findet er inzwischen.)",
      "August hat ihn vom ersten Tag an behandelt wie einen alten Freund. Und: Luca hat letzte Nacht den Glühwein gekocht.",
    ],
    speech: "„Luca Moretti, ich bin der Koch. Gelernt in Turin und Zermatt – deshalb heute Raclette und Tiramisu. Und ja, ich habe gestern auch den Glühwein gekocht. Ich koche Essen, kein Gift. Das Gefährlichste, was ich je gemacht habe, ist mein Tiramisu. Und das nur für eure Hüften.“",
    speechPoints: ["Koch, gelernt in Turin & Zermatt", "Erst seit 3 Wochen im Haus", "Ja, du hast den Glühwein gekocht – aber kein Gift"],
    style: {
      vibe: "Sympathischer, leicht chaotischer Koch. Warmherzig, wird emotional, wenn es um August geht.",
      gags: ["Kommentier das Essen der anderen („Zu viel Käse, das ist ein Hilferuf“)", "Verteidige deinen Glühwein wie ein Kind", "Wechsle bei unangenehmen Fragen zu Kochtipps"],
    },
    secret: [
      "Dein Vater war Italiener, deine Mutter war Clara Avenarius, Augusts mittlere Tochter. Sie hat vor 30 Jahren mit der Familie gebrochen und ist vor zwei Jahren gestorben. Du wolltest deinen Großvater kennenlernen.",
      "Die Küche liegt neben der Anrichte; durch die Durchreiche siehst du, wer dort ein- und ausgeht.",
      "Um 23:35 hast du August einen Teller Lebkuchen gebracht. Karaffe voll, beide Gläser leer. Er sagte: „Ich weiß, wer du bist, Junge. Du hast Claras Lachen.“ Und mit einem Zwinkern: „Gleich kommt Mila. Die kriegt heute mein Königsglas. Sie weiß nur noch nicht, warum.“",
      "Um 23:38 bist du gegangen, mit Tränen in den Augen. Um 23:39 kam dir Mila auf der Treppe entgegen, Richtung Bibliothek.",
    ],
    secretShort: [
      "Du bist Augusts Enkel Luca – Sohn seiner Tochter Clara.",
      "23:35: Karaffe voll, Gläser leer. Opa sagte: „Mila kriegt heute mein Königsglas.“",
      "23:39 kam dir Mila auf der Treppe entgegen. Du bist unschuldig.",
    ],
    rounds: {
      1: {
        task: "Erzähl, dass die Karaffe um 23:35 noch voll war. Wer du bist, bleibt geheim.",
        must: ["Glühwein um 22:30 gekocht, Wilhelm hat abgefüllt", "23:35 Lebkuchen gebracht: Karaffe voll, Gläser leer, August bester Laune"],
        push: ["Verteidige deinen Glühwein", "Bei Fragen nach den Tränen: abblocken"],
        say: [{ cue: "Zu 23:35", line: "„Um 23:35 hab ich ihm Lebkuchen gebracht. Karaffe voll, Gläser leer. Er war richtig gut drauf.“" }],
      },
      2: {
        task: "Erzähl, wen du gesehen hast.",
        must: ["23:39 kam dir Mila auf der Treppe entgegen"],
        push: ["Konfrontier Mila: Du warst doch angeblich im Zimmer?"],
        say: [],
      },
      3: {
        task: "Tiramisu vorkosten. Dann: Du bist Augusts Enkel – und er wollte Mila sein Glas geben.",
        must: ["Tiramisu vorkosten", "Du bist Augusts Enkel", "Opa sagte: „Mila kriegt heute mein Königsglas.“ Er hat absichtlich getauscht"],
        push: ["Stell die Frage: Wer wollte Mila umbringen?"],
        say: [{ cue: "Dein Geständnis", line: "„Meine Mutter war Clara Avenarius. Er hat mich erkannt. Und er hat gesagt: ‚Gleich kommt Mila. Die kriegt heute mein Königsglas.‘“" }],
      },
    },
    plea: { push: ["Persönlich: Opa ist gestorben, weil er nett sein wollte"] },
  },

  {
    id: "writer",
    name: "Mila Berg",
    age: 38,
    gender: "w",
    teaser: "Die Biografin. Schreibt seit zwei Monaten Augusts Memoiren. Neugierig, charmant, immer mit Notizbuch.",
    costume: "Schick. Dazu: Brille (unbedingt!), Notizbuch, Stift hinterm Ohr.",
    publicInfo: [
      "Mila Berg, 38, Ghostwriterin. Lebt seit Oktober in der Villa und schreibt Augusts Autobiografie „Der Weihnachtskönig“. Sie zeichnet jedes Gespräch auf.",
      "Über Augusts Leben – und das aller anderen hier – weiß sie vermutlich mehr als irgendwer sonst.",
    ],
    speech: "„Mila Berg, Ghostwriterin. Ich schreibe seit Oktober Augusts Memoiren, ‚Der Weihnachtskönig‘. Ich habe stundenlang mit ihm gesprochen – über Lebkuchen, über Liebe, über seine Fehler. Und über eure. Keine Sorge. Ich bin diskret. Meistens.“ (Notizbuch zücken.)",
    speechPoints: ["Ghostwriterin von Augusts Memoiren", "Stundenlange Interviews – du weißt viel über alle hier", "Ein kleiner, freundlicher Drohhinweis: Alles kommt ins Buch"],
    style: {
      vibe: "Neugierige Ghostwriterin mit zu vielen Geheimnissen. Charmant, aber zunehmend nervös – alles spricht gegen dich.",
      gags: ["Schreib ständig mit („Das ist gut fürs Buch“)", "Fass Aussagen anderer leicht verdreht zusammen", "„Das kommt alles ins Buch.“"],
    },
    secret: [
      "Du bist unschuldig – aber fast alles spricht gegen dich.",
      "Dein echter Name ist Mila Kranich. Dein Großvater Theo Kranich hat 1963 mit August den ersten Lebkuchenstand aufgebaut. Das „alte Familienrezept“ war das Rezept von Theos Großmutter. 1965 hat August Firma und Rezept heimlich allein auf sich eintragen lassen und ist damit reich geworden. Theo hat nie einen Cent gesehen und starb 1979 verarmt.",
      "Du kamst unter falschem Namen, um Beweise für eine Klage zu finden. Am Nachmittag warst du heimlich in Augusts Privaträumen (auch im Bad) und hast nach alten Briefen gesucht.",
      "Um 23:41 warst du zum Interview in der Bibliothek, das Diktiergerät lief. August sagte: „Setzen Sie sich, Mila. Ich weiß, wer Sie sind.“ Dann gab er dir sein Königsglas: „Heute trinken Sie hieraus.“ Er selbst nahm das schlichte Glas.",
      "Du dachtest, er will dich um Mitternacht bloßstellen. Du hast nur einen Schluck genommen und bist um 23:46 geflüchtet. Dein Diktiergerät hast du dabei verloren.",
      "Deine Strickjacke hing seit dem Abendessen an der Garderobe in der Halle.",
    ],
    secretShort: [
      "Du heißt Mila Kranich – Enkelin von Theo Kranich, Augusts betrogenem Partner. Du bist unschuldig.",
      "23:41 warst du bei August. Er gab dir sein Königsglas und trank selbst aus deinem. Du bist geflohen und hast das Diktiergerät verloren.",
      "Für das Buch kennst du ein gefährliches Geheimnis (siehe Runde 3).",
    ],
    rounds: {
      1: {
        task: "Flunker aus Angst: Du warst gar nicht beim Interview.",
        must: ["Deine Version: Du bist nicht zum Interview gegangen, warst im Zimmer (geflunkert)"],
        push: ["Spiel die neugierige Biografin: Fragen stellen, mitschreiben", "Lass durchblicken, dass du über ALLE hier Dinge weißt"],
        say: [{ cue: "Immer mal zwischendurch", line: "(Notizbuch zücken.) „Darf ich das mitschreiben? Fürs letzte Kapitel.“" }],
      },
      2: {
        task: "Der Blister in deiner Jacke ist nicht deiner! Wiegel den Rest noch ab.",
        must: ["Den Blister in deiner Strickjacke hast du nie gesehen – jemand hat ihn dir untergeschoben"],
        push: ["Treppe? Tee holen. Bad? Fotoalbum. Kranich? Mädchenname.", "Werd langsam nervös – alles spricht gegen dich"],
        say: [{ cue: "Der Blister", line: "„Das ist nicht meiner! Die Jacke hing den ganzen Abend in der Halle. Da kommt jeder ran!“" }],
      },
      3: {
        task: "Pack aus: Du bist Mila Kranich, warst bei August – und das Gift war für dich.",
        must: ["Du bist Mila Kranich. Du warst um 23:41 bei August", "Er gab dir sein Königsglas und trank aus deinem Glas"],
        push: ["Der große Moment: Begreif laut, dass das Gift für DICH war"],
        say: [{ cue: "Die Wahrheit", line: "„Ich war da. Er hat mir sein Königsglas gegeben. Er hat MEIN Glas getrunken.“ (Pause.) „… Das Gift war für mich.“" }],
      },
    },
    plea: { push: ["Du weißt, wer dich umbringen wollte – sag es mit voller Wucht"] },
  },

  {
    id: "aunt",
    name: "Tante Gertrud Avenarius",
    age: 84,
    gender: "w",
    optional: true,
    teaser: "Augusts ältere Schwester. Angeblich ein bisschen tüdelig. Angeblich.",
    costume: "Schick. Dazu: Hut, Schal, Strickzeug und eine Handtasche, die niemand öffnen darf.",
    publicInfo: [
      "Gertrud Avenarius, 84, Augusts ältere Schwester. Spricht manchmal mit ihrem Kater Lametta (gestorben 1994).",
      "Alle halten sie für etwas verwirrt. Darum reden in ihrer Gegenwart alle ganz offen.",
    ],
    speech: "„Gertrud Avenarius. Gustls große Schwester. Vierundachtzig. Ich habe mehr Weihnachten gesehen als ihr alle zusammen. Lametta, sag Guten Abend.“ (zum leeren Stuhl nicken)",
    speechPoints: ["Augusts große Schwester, 84", "Mehr Weihnachten gesehen als alle zusammen", "Stell Lametta vor (den leeren Stuhl)"],
    style: {
      vibe: "Scheinbar verwirrte alte Tante. Plappert scheinbar Unsinn – der in Wahrheit messerscharf ist.",
      gags: ["Sprich mit Lametta, dem unsichtbaren Kater", "Verwechsle Namen absichtlich", "Erzähl Anekdoten von 1965"],
    },
    secret: [
      "Du bist überhaupt nicht verwirrt. Du spielst das, weil man so am meisten erfährt. Du bist NICHT die Täterin.",
      "1963 warst du in Theo Kranich verliebt, Gustls Partner. Das Königsglas hat Theo ihm damals geschenkt.",
      "In der Nacht warst du in der Eingangshalle beim Adventskalender, mit Blick auf Bibliothekstür und Garderobe.",
      "23:47 kam das „Christkind“ aus der Bibliothek: Brille, Notizbuch, sehr eilig. 23:52 rannte der kleine Benni mit einem Umschlag unter der Jacke raus.",
    ],
    secretShort: [
      "Du bist gar nicht verwirrt.",
      "Das Königsglas war Theos Geschenk an August, 1963.",
      "23:47 „Christkind mit Brille“, 23:52 Benni mit Umschlag. Und nach dem Schrei hast du jemanden an der Garderobe gesehen (Runde 3).",
    ],
    rounds: {
      1: {
        task: "Sei rätselhaft. Erwähne Theo.",
        must: [],
        push: ["„Theo hätte das Raclette auch gemocht.“", "Frag Mila: Kennen wir uns?"],
        say: [],
      },
      2: {
        task: "Erzähl vom „Christkind mit Brille“.",
        must: ["Viertel vor zwölf kam „das Christkind“ aus der Bibliothek: Brille, Notizbuch, sehr eilig"],
        push: ["„Seit wann tragen Christkinder Brillen?“"],
        say: [],
      },
      3: {
        task: "Bennis Umschlag, Theos Glas – und wen du an der Garderobe gesehen hast.",
        must: ["23:52: Benni mit Umschlag", "Das Königsglas war Theos Geschenk"],
        push: ["Schau Mila lange an: „Du hast Theos Augen.“"],
        say: [],
      },
    },
    plea: { push: ["Kurz und trocken: Alt, nicht blind"] },
  },
];

export const ROLE_BY_ID = Object.fromEntries(ROLES.map((r) => [r.id, r]));

// ---------------------------------------------------------------------------
// Die vier möglichen Täter. Jede Variante: Täter-Dossier + Ergänzungen für Zeugen
// + Beweis-Details + Auflösung.
// ---------------------------------------------------------------------------

const COMMON_CHAIN = [
  "Benni trank um 23:50 aus der Karaffe und lebt. Das Gift war also nicht in der Karaffe, sondern im Glas.",
  "Königsglas mit Lippenstift, Gästeglas leer. Valerie sah es durchs Fenster, das Diktiergerät beweist es, und Luca hörte es von August selbst: Er hat die Gläser getauscht. Das Gift war im Gästeglas – und das war für Mila.",
  "Die Gläser standen ab 23:15 leer auf dem Tablett in der Anrichte. Wer dort etwas hineinstreute, wollte Mila töten – die Frau, die für das Buch alle Geheimnisse kannte.",
];

const HERRINGS = {
  writer: "Mila ist Mila Kranich, war um 23:41 in der Bibliothek und hatte den Blister in der Jacke – aber sie war das eigentliche Ziel.",
  ceo: "Valerie wollte die Firma heimlich an HollyCorp verkaufen.",
  son: "Benni stahl 5.000 € und den Umschlag – und ließ seinen sterbenden Vater allein.",
  widow: "Larissa und Julius haben eine Affäre und wollten August für geschäftsunfähig erklären lassen.",
  butler: "Wilhelm hat jahrelang Wein verkauft, um seiner kranken Tochter zu helfen.",
  cook: "Luca ist Augusts Enkel Luca.",
};

export const KILLERS = {
  // ------------------------------------------------------------- Der Arzt
  doctor: {
    killer: {
      secret: [
        "DU BIST DER MÖRDER. Du darfst – und musst – lügen, bis zum Schluss. Aber: Dein Opfer sollte gar nicht August sein.",
        "2019 ist in deiner Klinik eine Patientin gestorben, weil du ihr betrunken die zehnfache Dosis verschrieben hast. August hat die Familie damals mit viel Geld zum Schweigen gebracht. Dann hat er es Mila fürs Buch erzählt. Am 23. hat sie dich um eine Stellungnahme gebeten. Wenn das Buch erscheint: Approbation weg, Gefängnis.",
        "Beim Festessen bestellte August Mila für 23:45 zum letzten Interview in die Bibliothek – und jeder Gast dort trinkt mit ihm Glühwein. Du wusstest: Das schlichte Gästeglas auf Wilhelms Tablett ist ihres.",
        "Um 23:22 hast du dich in die Anrichte geschlichen und 14 zerdrückte Digoxin-Tabletten aus deiner Arzttasche (Ärztemuster) in das leere Gästeglas gestreut. Luca hat dich rauskommen sehen – du hast „Eiswürfel“ gemurmelt. Erst um 23:30 warst du bei Larissa im Wintergarten. Euer offizielles Alibi: ab 23:15.",
        "Dein Plan: Mila bricht zusammen, du stellst „Herzversagen“ fest. Aber August hat die Gläser getauscht.",
        "Du hast improvisiert: Im Befund steht „Gift in der Karaffe“ – damit niemand auf die Gläser schaut. Und „im Bad fehlt ein Blister“ – gelogen, dort fehlt nichts. Um 00:10 hast du deinen leeren Blister in Milas Strickjacke an der Garderobe gesteckt.",
        "Plan B: Wird Mila als Mörderin verurteilt, glaubt ihr niemand mehr – und das Buch erscheint nie.",
      ],
      secretShort: [
        "🔪 DU BIST DER MÖRDER. Du darfst den ganzen Abend lügen.",
        "Du wolltest Mila töten (sie weiß von deiner toten Patientin 2019). 23:22 Gift ins Gästeglas – aber August hat die Gläser getauscht.",
        "Deine Lügen: „Gift in der Karaffe“, „Blister fehlt im Bad“, Alibi ab 23:15. Du hast deinen Blister in Milas Jacke gesteckt.",
      ],
      rounds: {
        1: {
          task: "Lies deinen (gelogenen) Befund vor. Alibi: ab 23:15 mit Larissa im Wintergarten.",
          must: ["Lies den „Ärztlichen Befund“ vor", "Alibi: ab 23:15 mit Larissa"],
          push: ["Lenk auf Mila: Sie war um 23:45 verabredet!", "Wirk hilfsbereit und kompetent – der nette Doktor"],
          say: [{ cue: "Verdacht lenken", line: "„Mila, Sie waren um Viertel vor zwölf mit ihm verabredet. Ganz allein. Waren Sie da?“" }],
        },
        2: {
          task: "Gib die Affäre zu und belaste Mila.",
          push: ["Gib die Affäre zu – das macht dich menschlich", "Erfinde: Mila habe dich beim Essen gefragt, wie viele Tabletten gefährlich sind", "Wenn Benni lebt: „Dann war es eben im Glas – und wer saß am Glas? Mila!“"],
          dodge: ["Eiswürfel? „Ich wollte Larissa einen Gin machen.“"],
          say: [{ cue: "Die erfundene Bombe", line: "„Mir fällt was ein: Beim Festessen hat Mila mich gefragt, wie viele von Augusts Tabletten gefährlich wären. ‚Fürs Buch.‘“" }],
        },
        3: {
          task: "Bleib ruhig, erfinde Ausreden, schieb alles auf Mila.",
          push: ["Volle Tablettenschachtel? „Ich habe mich verzählt.“", "Ärztemuster? „Meine Tasche stand offen in der Halle.“", "Gib das Gutachten zu – lenk damit vom Mord ab"],
          dodge: ["2019? „Üble Nachrede. August hat Geschichten erfunden.“"],
          say: [],
        },
      },
      plea: {
        push: ["Lüg! Klag Mila an: falscher Name, allein mit dem Opfer, Blister in der Jacke, geflüchtet"],
        say: [{ cue: "Schlussplädoyer", line: "„Diagnose: falscher Name, allein mit dem Opfer, Gift in der Jacke. Ich klage an: Mila.“" }],
      },
      confession: {
        must: ["Steh auf und gesteh: 2019, das Buch, das Gift im Gästeglas für Mila"],
        say: [{ cue: "Dein Geständnis", line: "„Ich wollte die eine Person loswerden, die meine Geschichte aufschreiben wollte. Und habe den Einzigen getötet, der sie jahrelang für mich verschwiegen hat.“" }],
      },
    },
    patches: {
      widow: {
        secret: ["Die Wahrheit über euer Alibi: Julius kam erst um 23:30 in den Wintergarten. Er sagte, er habe „Eiswürfel aus der Anrichte“ geholt – hatte aber keine dabei. Seine Hände zitterten.", "Beim Essen saß Mila am anderen Tischende. Sie hat Julius nie angesprochen."],
        secretShort: ["Achtung: Julius kam erst um 23:30 – ohne die angeblichen Eiswürfel."],
        rounds: {
          1: { must: ["(Das „ab 23:15“ ist geflunkert – bleib vorerst dabei.)"] },
          3: {
            task: "Gib das Gutachten zu – und lass Julius’ Alibi platzen.",
            must: ["Julius kam erst um 23:30, „mit Eis aus der Anrichte“ – ohne Eis", "Mila hat Julius beim Essen nie angesprochen – du saßt neben ihm"],
            push: ["Spiel den Zwiespalt: Du liebst ihn – und merkst, dass er lügt"],
            say: [{ cue: "Das Alibi platzen lassen", line: "„Er kam nicht um Viertel nach elf. Er kam um halb. Mit Eis aus der Anrichte, sagte er. Er hatte kein Eis.“" }],
          },
        },
      },
      cook: {
        secret: ["Um 23:22 hast du durch die Durchreiche gesehen, wie Dr. Hartmann aus der Anrichte kam. Er murmelte „Eiswürfel“ – aber die Eismaschine steht in der Küche."],
        rounds: { 2: { must: ["23:22 kam Dr. Hartmann aus der Anrichte – „Eiswürfel“, aber die Eismaschine steht in der Küche"] } },
      },
      writer: {
        secret: ["Für Kapitel 14 hat August dir erzählt: 2019 starb in Dr. Hartmanns Klinik eine Patientin durch eine falsche Dosis – August hat es vertuscht. Du hast Julius am 23. um eine Stellungnahme gebeten. Er wurde kreidebleich."],
        rounds: {
          2: { push: ["Wenn Julius behauptet, du hättest ihn nach Tabletten gefragt: Das ist erfunden! Du saßt am anderen Ende"] },
          3: { must: ["Kapitel 14: Dr. Hartmanns tote Patientin 2019 – du hast ihn am 23. darauf angesprochen"] },
        },
      },
      aunt: { rounds: { 3: { must: ["Nach dem Schrei hat der Doktor an der Garderobe in einer Strickjacke gewühlt"] } } },
    },
    lens: "Auf der Rückseite des Blisters steht klein: „Ärztemuster – unverkäuflich“. Solche Packungen bekommen nur Ärzte. Und Augusts Schachtel aus dem Bad? Alle zählen nach: Es fehlt kein einziger Blister.",
    garderobe: "„Nach dem Schrei hat der Doktor an der Garderobe in einer Strickjacke gewühlt. Ärzte suchen wohl immer was.“",
    solution: {
      headline: "Der Mörder ist Dr. Julius Hartmann. Und sein Opfer sollte eigentlich Mila sein.",
      story: [
        "2019 starb in Julius’ Klinik eine Patientin durch seinen Fehler. August hat es vertuscht – und es dann seiner Biografin erzählt. Am 23. bat Mila Julius um eine Stellungnahme.",
        "Um 23:22 streute er 14 zerdrückte Tabletten aus seiner Arzttasche in Milas Gästeglas. Sein Plan: Mila bricht zusammen, der Arzt stellt „Herzversagen“ fest.",
        "Doch August gab Mila als Versöhnungsgeste sein Königsglas und trank selbst aus ihrem. Julius improvisierte: „Gift in der Karaffe“, ein angeblich fehlender Blister im Bad – und sein leerer Blister in Milas Jacke.",
      ],
      chain: [
        "23:22 kam Julius aus der Anrichte – „Eiswürfel“, aber die Eismaschine ist in der Küche (Luca). Er kam erst um 23:30 in den Wintergarten (Larissa).",
        "Im Bad fehlt keine Tablette – sein Befund war gelogen. Der Blister ist ein Ärztemuster.",
        "Nach dem Schrei wühlte er an der Garderobe in Milas Strickjacke (Tante Gertrud).",
        "Motiv: Kapitel 14 – die tote Patientin von 2019.",
      ],
      confession: "Julius – das Wort gehört jetzt dir.",
    },
  },

  // ------------------------------------------------------------- Die Witwe
  widow: {
    killer: {
      secret: [
        "DU BIST DIE MÖRDERIN. Du darfst – und musst – lügen, bis zum Schluss. Aber: Dein Opfer sollte gar nicht August sein.",
        "Dein erster Ehemann starb 2012 bei einem „Bootsunfall“ auf dem Gardasee. Du hast zwei Millionen Versicherung kassiert. Es war kein Unfall. August hatte vor Jahren einen Detektiv angesetzt und wusste es – und er hat es Mila fürs Buch erzählt. Am 23. hat sie dich um eine Stellungnahme gebeten.",
        "Beim Festessen bestellte August Mila für 23:45 zum letzten Interview in die Bibliothek – und jeder Gast dort trinkt mit ihm Glühwein. Du wusstest: Das schlichte Gästeglas ist ihres.",
        "Am Nachmittag hast du aus Augusts Badezimmerschrank einen Blister Digoxin genommen und zerdrückt. (Dabei hast du Mila aus dem Bad kommen sehen – ein Geschenk!)",
        "Um 23:22 hast du das Pulver in der Anrichte ins leere Gästeglas gestreut. Luca hat dich rauskommen sehen – du sagtest „Eiswürfel für meinen Gin“. Erst um 23:30 warst du bei Julius im Wintergarten. Euer offizielles Alibi: ab 23:15.",
        "Aber August hat die Gläser getauscht. Um 00:10 hast du den leeren Blister in Milas Strickjacke an der Garderobe gesteckt.",
        "Julius ahnt nichts. Noch nicht.",
      ],
      secretShort: [
        "🔪 DU BIST DIE MÖRDERIN. Du darfst den ganzen Abend lügen.",
        "Du wolltest Mila töten (sie weiß, dass dein erster Mann 2012 kein Unfall war). 23:22 Gift ins Gästeglas – aber August hat die Gläser getauscht.",
        "Alibi „ab 23:15“ ist gelogen (du kamst 23:30). Du hast den Blister in Milas Jacke gesteckt.",
      ],
      rounds: {
        1: {
          task: "Alibi: ab 23:15 mit Julius im Wintergarten. Lenk auf Mila.",
          must: ["Alibi: ab 23:15 mit Julius im Wintergarten"],
          push: ["Mach Valerie wegen des Streits fertig", "Bring Mila ins Spiel: Sie war um 23:45 verabredet"],
          say: [{ cue: "Gegen Valerie", line: "„‚Über meine Leiche‘ ist kein Satz, den man an Heiligabend sagt, Schätzchen.“" }],
        },
        2: {
          task: "Gib die Affäre zu und belaste Mila mit dem Bad.",
          must: ["Die Affäre mit Julius", "Mila kam nachmittags allein aus Augusts Bad"],
          dodge: ["Eiswürfel? „Die Maschine war leer, Schätzchen.“"],
          say: [{ cue: "Mila ins Visier", line: "„Am Nachmittag kam Mila allein aus Augusts Bad. ‚Das Fotoalbum suchen.‘ Im BAD, Mila?“" }],
        },
        3: {
          task: "Gib das Gutachten zu. Den Mord nie.",
          push: ["Strass im Blister? „Ich verliere überall Strass. Das ganze Haus glitzert.“", "Der Gardasee? „Eine Tragödie. Wie können Sie es wagen?“"],
          say: [],
        },
      },
      plea: {
        push: ["Lüg! Klag Mila an: falscher Name, Bad, Blister in der Jacke"],
        say: [{ cue: "Schlussplädoyer", line: "„Eine Frau mit falschem Namen, im Bad mit den Tabletten, das Gift in der Jacke. Ich klage an: Mila.“" }],
      },
      confession: {
        must: ["Steh auf und gesteh: der Gardasee, das Buch, das Gift im Gästeglas für Mila"],
        say: [{ cue: "Dein Geständnis", line: "„Ich bin einmal davongekommen. Ich wollte es wieder. Und August – der Einzige, der es wusste und trotzdem geschwiegen hat – hat aus dem falschen Glas getrunken.“" }],
      },
    },
    patches: {
      doctor: {
        secret: ["Die Wahrheit über euer Alibi: Larissa kam erst um 23:30 in den Wintergarten. Sie sagte, sie habe „Eis für ihren Gin“ geholt – hatte aber keins dabei."],
        secretShort: ["Achtung: Larissa kam erst um 23:30 – ohne die angeblichen Eiswürfel."],
        rounds: {
          1: { must: ["(Das „ab 23:15“ ist geflunkert – bleib vorerst dabei.)"] },
          3: {
            task: "Gib das Gutachten zu – und lass Larissas Alibi platzen.",
            must: ["Larissa kam erst um 23:30, „mit Eis für ihren Gin“ – ohne Eis"],
            say: [{ cue: "Das Alibi platzen lassen", line: "„Sie kam nicht um Viertel nach elf. Sie kam um halb. Ohne Eis.“" }],
          },
        },
      },
      cook: {
        secret: ["Um 23:22 hast du durch die Durchreiche gesehen, wie Larissa aus der Anrichte kam. „Eiswürfel für meinen Gin“ – aber die Eismaschine steht in der Küche."],
        rounds: { 2: { must: ["23:22 kam Larissa aus der Anrichte – „Eiswürfel für Gin“, aber die Eismaschine steht in der Küche"] } },
      },
      writer: {
        secret: ["Für Kapitel 14 hat August dir erzählt: Larissas erster Mann starb 2012 auf dem Gardasee – laut Augusts Detektiv kein Unfall. Du hast Larissa am 23. um eine Stellungnahme gebeten. Sie hat gelächelt. Eiskalt."],
        rounds: { 3: { must: ["Kapitel 14: Larissas erster Mann, Gardasee 2012 – kein Unfall. Du hast sie am 23. darauf angesprochen"] } },
      },
      aunt: { rounds: { 3: { must: ["Nach dem Schrei hat Larissa an der Garderobe in einer Strickjacke gewühlt"] } } },
    },
    lens: "Im Blister klemmt ein winziges, glitzerndes Strass-Steinchen. Und Augusts Schachtel aus dem Bad? Es fehlt tatsächlich ein Blister – das Gift stammt aus dem Haus.",
    garderobe: "„Nach dem Schrei hat die Pirouette an der Garderobe in einer Strickjacke gewühlt. Hat geglitzert dabei.“",
    solution: {
      headline: "Die Mörderin ist Larissa Avenarius. Und ihr Opfer sollte eigentlich Mila sein.",
      story: [
        "Larissas erster Mann starb 2012 auf dem Gardasee – kein Unfall. August wusste es und erzählte es seiner Biografin. Am 23. bat Mila Larissa um eine Stellungnahme.",
        "Um 23:22 streute Larissa zerdrückte Tabletten aus Augusts Bad in Milas Gästeglas. Doch August gab Mila sein Königsglas und trank selbst aus ihrem.",
        "Nach dem Mord schob Larissa den leeren Blister in Milas Strickjacke – und erzählte allen, dass Mila aus dem Bad kam.",
      ],
      chain: [
        "23:22 kam Larissa aus der Anrichte – „Eiswürfel für Gin“, aber die Eismaschine ist in der Küche (Luca). Sie kam erst um 23:30 in den Wintergarten (Julius).",
        "Im Blister klemmte ein Strass-Steinchen.",
        "Nach dem Schrei wühlte sie an der Garderobe in Milas Strickjacke (Tante Gertrud).",
        "Motiv: Kapitel 14 – der Gardasee 2012.",
      ],
      confession: "Larissa – das Wort gehört jetzt dir.",
    },
  },

  // ------------------------------------------------------------- Die CEO
  ceo: {
    killer: {
      secret: [
        "DU BIST DIE MÖRDERIN. Du darfst – und musst – lügen, bis zum Schluss. Aber: Dein Opfer sollte gar nicht dein Vater sein.",
        "Seit acht Monaten verhandelst du heimlich mit HollyCorp über einen Verkauf für 900 Millionen. Dafür hast du die Bilanzen gefälscht: 40 Millionen Verluste versteckt. Papa hat es herausgefunden und Mila fürs Buch erzählt. Am 23. hat sie dich um eine Stellungnahme gebeten. Bilanzbetrug heißt: Gefängnis.",
        "Am Nachmittag hast du aus Papas Badezimmerschrank einen Blister Digoxin genommen und zerdrückt.",
        "Um 23:20 Streit mit Papa in der Bibliothek („Über meine Leiche!“). Um 23:21 bist du raus – aber nicht direkt auf die Terrasse, sondern erst in die Anrichte. Um 23:22 hast du das Pulver ins leere Gästeglas für Mila gestreut. Luca hat dich rauskommen sehen; du sagtest „Streichhölzer“. Ab 23:24 warst du auf der Terrasse und hast geraucht.",
        "Um 23:42 hast du durchs Fenster gesehen, wie Papa der Person im Sessel sein Königsglas gab – und selbst das Gästeglas nahm. Du bist erstarrt. Du hast nichts getan.",
        "Um 00:10 hast du den leeren Blister in Milas Strickjacke an der Garderobe gesteckt. Er riecht nach deinen Zigaretten.",
      ],
      secretShort: [
        "🔪 DU BIST DIE MÖRDERIN. Du darfst den ganzen Abend lügen.",
        "Du wolltest Mila töten (sie weiß von deiner Bilanzfälschung). 23:22 Gift ins Gästeglas – Papa hat die Gläser getauscht. Du hast es durchs Fenster gesehen und nichts getan.",
        "Du warst nach dem Streit in der Anrichte, nicht direkt auf der Terrasse. Du hast den Blister in Milas Jacke gesteckt.",
      ],
      rounds: {
        1: {
          task: "Gib nur zu, dass du um 23:20 bei Papa warst. Danach: „direkt frische Luft“.",
          must: ["Du warst um 23:20 kurz bei Papa – „Geschäftliches“"],
          push: ["Grill Benni wegen Geld", "Lenk auf Mila: Sie war um 23:45 dort verabredet"],
          say: [{ cue: "Wenn dich jemand beschuldigt", line: "„Ich hätte Anwälte geschickt, keinen Glühwein.“" }],
        },
        2: {
          task: "Gib den Streit und das Rauchen zu. Erzähl von der Person im Sessel – aber nichts vom Glastausch!",
          must: ["Der Streit", "Terrasse und heimliches Rauchen", "23:42 saß jemand im Sessel, mit kleinem schwarzem Ding"],
          push: ["Den Glastausch verschweigst du", "Behaupte: Nach dem Streit bist du direkt auf die Terrasse"],
          say: [],
        },
        3: {
          task: "Gib HollyCorp zu – aber nie die Bilanzen und nie den Mord.",
          push: ["Zigarettengeruch am Blister? „Die halbe Familie raucht heimlich.“", "Streichhölzer? „Mein Feuerzeug war leer.“", "Bilanzen? „Lügen einer Ghostwriterin mit falschem Namen.“"],
          say: [],
        },
      },
      plea: {
        push: ["Kühl und sachlich: Klag Mila an – falscher Name, allein mit Papa, Blister in der Jacke"],
        say: [{ cue: "Schlussplädoyer", line: "„Die Fakten: falscher Name, allein mit meinem Vater, das Gift in ihrer Jacke. Ich klage an: Mila.“" }],
      },
      confession: {
        must: ["Steh auf und gesteh: die Bilanzen, das Buch, das Gift für Mila – und dass du zugesehen hast"],
        say: [{ cue: "Dein Geständnis", line: "„Ich habe durchs Fenster gesehen, wie er das Glas nimmt. Ich hätte nur an die Scheibe klopfen müssen. Ich habe es nicht getan. Das ist das Einzige, was ich bereue.“" }],
      },
    },
    patches: {
      butler: {
        secret: ["Beim Lauschen im Flur: Als der Streit um 23:21 endete, ging Fräulein Valerie nicht nach links zur Terrasse, sondern nach rechts – Richtung Anrichte."],
        rounds: { 3: { must: ["Nach dem Streit ging Valerie nicht zur Terrasse, sondern Richtung Anrichte"] } },
      },
      cook: {
        secret: ["Um 23:22 hast du durch die Durchreiche gesehen, wie Valerie aus der Anrichte kam. „Streichhölzer“, sagte sie. Die liegen in der Küche."],
        rounds: { 2: { must: ["23:22 kam Valerie aus der Anrichte – „Streichhölzer“, aber die liegen in der Küche"] } },
      },
      writer: {
        secret: ["Für Kapitel 14 hat August dir erzählt: Valerie hat für den HollyCorp-Deal die Bilanzen gefälscht, 40 Millionen Verluste versteckt. Du hast sie am 23. um eine Stellungnahme gebeten. Sie hat aufgelegt."],
        rounds: { 3: { must: ["Kapitel 14: Valeries gefälschte Bilanzen – du hast sie am 23. darauf angesprochen"] } },
      },
      aunt: { rounds: { 3: { must: ["Nach dem Schrei hat Valerie an der Garderobe in einer Strickjacke gewühlt. Roch nach Rauch."] } } },
    },
    lens: "Der Blister riecht deutlich nach kaltem Zigarettenrauch, in einer Mulde klebt ein Tabakkrümel. Und Augusts Schachtel aus dem Bad? Es fehlt tatsächlich ein Blister – das Gift stammt aus dem Haus.",
    garderobe: "„Nach dem Schrei hat die Eiskönigin an der Garderobe in einer Strickjacke gewühlt. Roch nach Rauch, das Kind.“",
    solution: {
      headline: "Die Mörderin ist Valerie Avenarius. Und ihr Opfer sollte eigentlich Mila sein.",
      story: [
        "Für den HollyCorp-Deal hatte Valerie die Bilanzen gefälscht. August fand es heraus und erzählte es seiner Biografin. Am 23. bat Mila Valerie um eine Stellungnahme.",
        "Nach dem Streit um 23:21 ging Valerie in die Anrichte und streute zerdrückte Tabletten aus Augusts Bad in Milas Gästeglas. Dann rauchte sie auf der Terrasse.",
        "Um 23:42 sah sie durchs Fenster, wie ihr Vater Mila sein Königsglas gab und selbst das vergiftete Glas nahm. Sie tat nichts. Später schob sie den Blister in Milas Jacke.",
      ],
      chain: [
        "23:22 kam Valerie aus der Anrichte – „Streichhölzer“, aber die liegen in der Küche (Luca). Nach dem Streit ging sie Richtung Anrichte, nicht zur Terrasse (Wilhelm).",
        "Der Blister riecht nach Zigaretten – und Valerie ist die heimliche Raucherin.",
        "Sie verschwieg in Runde 2 den Glastausch, den sie gesehen hatte.",
        "Nach dem Schrei wühlte sie an der Garderobe in Milas Strickjacke (Tante Gertrud).",
        "Motiv: Kapitel 14 – die gefälschten Bilanzen.",
      ],
      confession: "Valerie – das Wort gehört jetzt dir.",
    },
  },

  // ------------------------------------------------------------- Der Butler
  butler: {
    killer: {
      secret: [
        "DU BIST DER MÖRDER. Du darfst – und musst – lügen, bis zum Schluss. Aber: Dein Opfer sollte gar nicht August sein.",
        "Nicht nur der Wein: Über die Jahre hast du 400.000 € aus der Haushaltskasse abgezweigt – für Kasias Behandlung und für Schulden. August wusste es und hat es Mila fürs Buch erzählt. Am 23. hat sie dich um eine Stellungnahme gebeten. Das heißt: Anzeige, Rauswurf, Kasias Behandlung am Ende.",
        "Du räumst jeden Morgen Augusts Bad auf. Am Nachmittag hast du einen Blister Digoxin genommen und zerdrückt.",
        "Um 23:15 hast du den Glühwein abgefüllt und probiert – einwandfrei. Aufs Tablett: Königsglas und das schlichte Gästeglas für Frau Berg. Um 23:16 hast du das Pulver ins Gästeglas gestreut. Dann bist du bis 23:30 in der Anrichte geblieben.",
        "Deine Lüge: Du behauptest, du hättest von 23:18 bis 23:28 im Flur den Streit belauscht und das Tablett stand allein. So kommt jeder infrage. (Luca hat dich durch die Durchreiche aber die ganze Zeit gesehen.)",
        "Aber August hat die Gläser getauscht. Um 00:10 hast du den leeren Blister in Milas Strickjacke an der Garderobe gesteckt – die Garderobe ist ja dein Reich.",
      ],
      secretShort: [
        "🔪 DU BIST DER MÖRDER. Du darfst den ganzen Abend lügen.",
        "Du wolltest Mila töten (sie weiß, dass du 400.000 € unterschlagen hast). 23:16 Gift ins Gästeglas – aber August hat die Gläser getauscht.",
        "Deine Lüge: Das Tablett stand angeblich unbeaufsichtigt. Du hast den Blister in Milas Jacke gesteckt.",
      ],
      rounds: {
        1: {
          task: "Erzähl als „ehrlicher Zeuge“ alles zum Glühwein und den Gläsern.",
          must: ["23:15 Glühwein abgefüllt und probiert", "Tablett: Königsglas für den Herrn, Gästeglas für Frau Berg", "23:20 Streit, 23:30 Tablett gebracht, 23:38 Luca mit Tränen"],
          push: ["Trockener Witz übers giftfreie Raclette", "Wirk loyal und erschüttert"],
          say: [{ cue: "Gleich zu Beginn", line: "„Das heutige Raclette ist giftfrei. Ich habe jede Scheibe persönlich vorgekostet.“" }],
        },
        2: {
          task: "Verrate Milas Namen – und lüg: Das Tablett stand unbeaufsichtigt.",
          must: ["In Milas Tasche lag ein Ausweis: Mila Kranich"],
          push: ["Lüg zerknirscht: Du hast 23:18–23:28 im Flur gelauscht, das Tablett stand allein", "Lenk auf Mila: Sie war im Bad, wo die Tabletten liegen"],
          say: [{ cue: "Die Lüge", line: "„Ich muss etwas einräumen. Das Tablett stand zehn Minuten allein. Ich habe… dem Streit gelauscht.“" }],
        },
        3: {
          task: "Gib den Wein zu – nie die Kasse, nie den Mord.",
          push: ["Den Weinverkauf darfst du zugeben – das macht dich sympathisch", "Baumwollfasern? „Jeder Kellner trägt weiße Handschuhe.“", "Luca sah dich die ganze Zeit? „Durch eine Durchreiche sieht man nicht alles, junger Mann.“"],
          say: [],
        },
      },
      plea: {
        push: ["Würdevoll lügen: Klag Mila an"],
        say: [{ cue: "Schlussplädoyer", line: "„Einunddreißig Jahre habe ich gesehen, wer lügt. Ich klage an: Frau Kranich.“" }],
      },
      confession: {
        must: ["Steh auf und gesteh: die Kasse, Kasia, das Gift für Mila"],
        say: [{ cue: "Dein Geständnis", line: "„Einunddreißig Jahre habe ich ihm jeden Abend sein Glas hingestellt. Gestern habe ich das falsche gefüllt. Er hat es mir abgenommen – wie immer, ohne zu fragen.“" }],
      },
    },
    patches: {
      cook: {
        secret: ["Von 23:15 bis 23:30 hast du durch die Durchreiche gesehen: Wilhelm war die ganze Zeit in der Anrichte am Tablett. Niemand sonst kam rein. Den Streit hört man von dort übrigens bestens."],
        rounds: { 3: { must: ["Wilhelm war 23:15–23:30 durchgehend in der Anrichte am Tablett – niemand sonst kam rein. Seine Lausch-Geschichte stimmt nicht"] } },
      },
      writer: {
        secret: ["Für Kapitel 14 hat August dir erzählt: Wilhelm hat über die Jahre 400.000 € aus der Haushaltskasse abgezweigt – August hat es gewusst und geschwiegen. Du hast Wilhelm am 23. um eine Stellungnahme gebeten. Er hat nur genickt."],
        rounds: { 3: { must: ["Kapitel 14: Wilhelms 400.000 € aus der Haushaltskasse – du hast ihn am 23. darauf angesprochen"] } },
      },
      aunt: { rounds: { 3: { must: ["Nach dem Schrei hat Wilhelm an der Garderobe in einer Strickjacke gewühlt – nicht aufgehängt, gewühlt"] } } },
    },
    lens: "An den Rändern des Blisters hängen feine weiße Baumwollfasern, und er riecht leicht nach Silberpolitur. Und Augusts Schachtel aus dem Bad? Es fehlt tatsächlich ein Blister – das Gift stammt aus dem Haus.",
    garderobe: "„Nach dem Schrei hat Wilhelm an der Garderobe in einer Strickjacke gewühlt. Nicht aufgehängt. Gewühlt.“",
    solution: {
      headline: "Der Mörder ist Wilhelm Brenner, der Butler. Und sein Opfer sollte eigentlich Mila sein.",
      story: [
        "Wilhelm hatte über die Jahre 400.000 € aus der Haushaltskasse abgezweigt. August wusste es und erzählte es seiner Biografin. Am 23. bat Mila Wilhelm um eine Stellungnahme.",
        "Um 23:16 streute Wilhelm zerdrückte Tabletten aus Augusts Bad in Milas Gästeglas – auf dem Tablett, das er selbst vorbereitet hatte. Um alle verdächtig zu machen, behauptete er, das Tablett habe unbeaufsichtigt herumgestanden.",
        "Doch August gab Mila sein Königsglas und trank selbst aus ihrem. Wilhelm schob den leeren Blister in Milas Jacke.",
      ],
      chain: [
        "Luca sah Wilhelm 23:15–23:30 durchgehend am Tablett – seine Lausch-Geschichte war gelogen. Niemand sonst kam an die Gläser.",
        "Am Blister: weiße Baumwollfasern und Silberpolitur – Butlerhandschuhe.",
        "Nach dem Schrei wühlte er an der Garderobe in Milas Strickjacke (Tante Gertrud).",
        "Motiv: Kapitel 14 – die 400.000 € aus der Haushaltskasse.",
      ],
      confession: "Wilhelm – das Wort gehört jetzt dir.",
    },
  },
};

export const KILLER_IDS = Object.keys(KILLERS);

// ---------------------------------------------------------------------------
// Beweismittel – für alle sichtbar. "npcAunt": nur, wenn Gertrud nicht gespielt wird.
// ---------------------------------------------------------------------------

function evidence(k) {
  const K = KILLERS[k];
  return {
    1: [
      {
        title: "Der Tatort – die Bibliothek",
        short: "August tot im Sessel. Karaffe ¾ voll. Sein Königsglas halb voll MIT LIPPENSTIFT, das Gästeglas leer. Zettel: „Für T. – endlich.“",
        text: [
          "August sitzt im Ohrensessel vor dem heruntergebrannten Kamin. Auf dem Beistelltisch: die Kristallkaraffe mit Glühwein, noch zu drei Vierteln voll. Ein Teller Lebkuchen.",
          "Zwei Gläser: Augusts Königsglas (Kristall, eingravierte Krone) – halb voll, mit einer Lippenstiftspur am Rand. Und ein schlichtes Gästeglas – leer.",
          "Daneben ein Zettel in Augusts Handschrift: „Für T. – endlich.“ Der Wandtresor hinter dem Gemälde ist verschlossen.",
        ],
      },
      {
        title: "Ärztlicher Befund (Dr. Julius Hartmann)",
        short: "Digoxin-Vergiftung, laut Dr. Hartmann „mit dem Glühwein aus der Karaffe“. Tod 23:45–00:00. Im Bad fehlen angeblich 14 Tabletten.",
        text: [
          "Todesursache: akute Digitalis-Vergiftung (Digoxin), eingenommen mit dem Glühwein aus der Karaffe. Todeszeitpunkt: zwischen 23:45 und 00:00 Uhr.",
          "Im Badezimmerschrank des Opfers fehlt ein kompletter Blister mit 14 Tabletten Digoxin.",
          "Achtung: Niemand trinkt aus dieser Karaffe!",
        ],
      },
      {
        title: "Die Zeitleiste – was alle wissen",
        short: "Mitternacht wollte August vor allen verkünden, was aus der Firma wird. 23:45 Interview mit Mila. 00:05 Wilhelm findet ihn tot.",
        text: [
          "20:00 – Festessen. August erzählt, dass es mit seinem Herzen schlimmer wird – vielleicht sein letztes Weihnachten. Um Mitternacht öffnet er vor allen Türchen 24 und verkündet, was aus der Firma wird. Um 23:45 hat er seine „letzte Interviewstunde“ mit Mila – „da kommt alles ins Buch. Über jeden hier.“",
          "23:00 – August zieht sich in die Bibliothek zurück.",
          "00:05 – Wilhelm findet ihn tot. Türchen 24 enthält nur ein Kärtchen: „Der Inhalt liegt im Tresor.“",
        ],
      },
      {
        title: "Tante Gertrud (oben, mit ihrem Strickzeug)",
        npcAunt: true,
        short: "„Theo hätte das Raclette auch gemocht.“ – Wer ist Theo?",
        text: ["„Theo hätte das Raclette auch gemocht. Er hat immer den ganzen Käse genommen.“", "Auf die Frage, wer Theo ist: „Ach Kinder. Das war vor eurer Zeit.“"],
      },
    ],
    2: [
      {
        title: "Fund in der Garderobe",
        short: "In Milas Strickjacke an der Garderobe: ein leerer Digoxin-Blister, 14 Mulden eingedrückt.",
        text: [
          "In der Eingangshalle hängt seit dem Festessen Milas graue Strickjacke an der Garderobe.",
          "In der rechten Tasche: ein leerer Blister Digoxin – 14 Mulden, alle eingedrückt.",
        ],
      },
      {
        title: "Der Tresor",
        short: "Code 0703. Geld und Umschlag weg. Altes Foto: August & Theo 1963 – mit dem Königsglas.",
        text: [
          "Valerie probiert den Geburtstag ihrer verstorbenen Mutter – 0703. Der Tresor geht auf.",
          "Er ist fast leer. Kein Bargeld, kein Umschlag. Im Staub: ein sauberes Rechteck, wo bis vor Kurzem ein großer Umschlag lag.",
          "Nur ein altes Foto: zwei junge Männer vor einem Lebkuchenstand, einer hebt einen Kristallkelch mit Krone. Rückseite: „Gustl & Theo, 1963. Partner für immer.“",
        ],
      },
      {
        title: "Zerrissenes Papier im Wintergarten",
        short: "Zerrissenes Gutachten von Dr. Hartmann: August sei „nicht mehr geschäftsfähig“.",
        text: [
          "Im Papierkorb des Wintergartens: Schnipsel mit Praxisstempel „Dr. med. J. Hartmann“.",
          "Zusammengesetzt: „Ärztliches Gutachten … Patient: A. Avenarius … nicht mehr voll geschäftsfähig …“ Nicht unterschrieben. Datum: 24. Dezember.",
        ],
      },
      {
        title: "Tante Gertrud erinnert sich",
        npcAunt: true,
        short: "Um 23:47 kam „das Christkind“ aus der Bibliothek – Brille, Notizbuch, sehr eilig.",
        text: ["„Das Christkind kam früh dieses Jahr. Um Viertel vor zwölf, aus der Bibliothek. Mit einer Brille auf der Nase und einem Büchlein unterm Arm. Und es hatte es sehr eilig.“"],
      },
    ],
    3: [
      {
        title: "Türchen 24 – Augusts Brief",
        highlight: true,
        short: "Augusts Mitternachtsrede: Er hat Theo Kranich betrogen. Die Hälfte geht an Mila Kranich („trink aus Theos Glas“), ein Viertel an Enkel Luca. Und: Das Buch erscheint – mit allen Wahrheiten.",
        text: [
          "(Benni legt den versiegelten Umschlag auf den Tisch. Jemand liest vor. Das ist die Rede, die August um Mitternacht vor euch allen halten wollte.)",
          "„Meine lieben Kinder, meine liebe Familie,",
          "heute öffne ich vor euch das letzte Türchen. Und ich muss etwas auspacken, das ich 60 Jahre lang versteckt habe.",
          "1963 haben Theo Kranich und ich zusammen unseren ersten Lebkuchenstand aufgebaut. Das „alte Familienrezept“, mit dem ich reich geworden bin, ist nicht meins. Es ist das Rezept von Theos Großmutter. Auch das Kristallglas, aus dem ich jedes Jahr meinen Glühwein trinke, hat er mir geschenkt. 1965 habe ich Firma und Rezept heimlich allein auf meinen Namen eintragen lassen. Theo hat nie einen Cent gesehen. Ich habe meinen besten Freund bestohlen und bin damit reich geworden.",
          "Damit ist jetzt Schluss. Ich weiß nicht, wie viel Zeit mir noch bleibt. Deshalb regle ich es jetzt, solange ich noch lebe. Ab Neujahr gilt:",
          "Die Hälfte der Avenarius Weihnachtswelt geht an die Nachkommen von Theo Kranich. Mila, ich weiß seit Wochen, wer du bist. Heute Abend trinkst du aus Theos Glas. Es gehört dir.",
          "Ein Viertel geht an meinen Enkel Luca, Claras Sohn. Luca, danke, dass du gekommen bist.",
          "Das letzte Viertel teilen sich Valerie und Benni. Valerie bleibt Geschäftsführerin – einen Verkauf an HollyCorp wird es nicht geben. Benni: Deine Schulden sind bezahlt. Bedingung: ein Jahr Arbeit in unserer Backstube. Am Ofen.",
          "Larissa behält ihr Wohnrecht. Julius: Ich weiß von euch beiden. Und Golf ist kein Sport. Wilhelm: Ich weiß von den Weinflaschen, und ich weiß, wofür. Gertrud: Du hattest immer recht.",
          "Und noch etwas: Milas Buch wird erscheinen. Ich habe ihr alles erzählt – über mich und über jeden von euch. Ich habe zu lange für alle geschwiegen. Ab heute gibt es in diesem Haus keine Geheimnisse mehr.",
          "Frohe Weihnachten. Euer August",
          "P.S. An Alice, die diesen Abend ausrichtet: Ja, ich weiß, ich bin nur eine erfundene Figur. Trotzdem danke für die Einladung. Den Abwasch der Raclette-Pfännchen übernimmt heute übrigens der Mörder.“",
        ],
      },
      {
        title: "Das Diktiergerät",
        highlight: true,
        short: "23:41: August nennt Mila beim echten Namen, gibt ihr sein Königsglas und nimmt selbst das andere. DIE GLÄSER WURDEN GETAUSCHT.",
        text: [
          "Unter dem Ohrensessel, halb unter den Teppich gekickt: ein kleines, schwarzes Diktiergerät. Letzte Aufnahme: 24.12., 23:41 Uhr. Abschrift:",
          "AUGUST: Kommen Sie rein, setzen Sie sich … Frau Kranich.",
          "FRAU (leise): Wie … wie haben Sie mich gerade genannt?",
          "AUGUST: Ich weiß, wer Sie sind. Keine Angst. (Glühwein plätschert.) Hier. Heute trinken Sie aus meinem Königsglas. Nein, keine Widerrede. Ich nehme das andere. Es steht Ihrer Familie zu – warum, erfahren Sie um Mitternacht.",
          "AUGUST (lacht): Auf Theo! (Klirren, Glas an Glas.) Warten Sie, ich hole das alte Album …",
          "(Schritte. Rascheln. Hastige Schritte, eine Tür. Dann, leise, August allein:) Mila? … Na so was. … (Stille. Ein dumpfer Schlag. Die Aufnahme bricht um 23:49 ab.)",
        ],
      },
      {
        title: "Der Blister unter der Lupe",
        highlight: true,
        short: K.lens,
        text: ["Jemand nimmt den leeren Blister aus Milas Jacke noch einmal genau unter die Lampe.", K.lens],
      },
      {
        title: "Tante Gertrud hat noch etwas gesehen",
        npcAunt: true,
        short: "Benni rannte um 23:52 mit Umschlag raus. Und nach dem Schrei hat jemand an der Garderobe gewühlt …",
        text: ["„Um acht vor zwölf kam der kleine Benni aus der Bibliothek gerannt, einen Umschlag unter der Jacke.“", K.garderobe, "„Das Kristallglas hat Theo dem Gustl geschenkt. 1963. Eine von euch hat Theos Augen.“"],
      },
    ],
  };
}

export function solutionFor(k) {
  const s = KILLERS[k].solution;
  return {
    killer: k,
    headline: s.headline,
    story: [...s.story, "Die bittere Ironie: August starb, weil er an diesem Abend endlich alles wiedergutmachen wollte."],
    evidence: [...COMMON_CHAIN, ...s.chain],
    herrings: Object.entries(HERRINGS).filter(([id]) => id !== k).map(([, t]) => t),
    confession: s.confession,
  };
}

// ---------------------------------------------------------------------------
// Sichten bauen
// ---------------------------------------------------------------------------

export function activeRoleIds(playerCount) {
  return ROLES.filter((r) => !r.optional || playerCount >= 8).map((r) => r.id);
}

export function publicRoleCard(r) {
  return { id: r.id, name: r.name, age: r.age, gender: r.gender, teaser: r.teaser, optional: !!r.optional, publicInfo: r.publicInfo };
}

export function evidenceFor(phase, auntPlayed, k) {
  const E = evidence(k);
  const out = [];
  for (let p = 1; p <= Math.min(phase, 3); p++) {
    const items = E[p].filter((e) => !e.npcAunt || !auntPlayed).map(({ npcAunt, ...e }) => e);
    out.push({ phase: p, title: PHASES[p].title, items });
  }
  return out;
}

export function shortName(r) {
  if (r.id === "aunt") return "Tante Gertrud";
  return r.name.replace(/^Dr\. /, "").split(" ")[0];
}
const SHORT = () => Object.fromEntries(ROLES.map((r) => [r.id, shortName(r)]));
const fill = (t, names) => t.replace(/\{(\w+)\}/g, (_, id) => names[id] ?? id);

export function roundIntro(p, k, names = SHORT()) {
  const ri = ROUND_INTROS[p];
  if (!ri) return null;
  return { phase: p, recap: recap(p, k), read: ri.read.map((t) => fill(t, names)), regie: ri.regie.map((t) => fill(t, names)) };
}

// Zusammenfassung der Beweise, die die Gastgeberin zu Beginn einer Runde vorliest.
// Enthält nur, was zu diesem Zeitpunkt alle wissen.
function recap(p, k) {
  if (p === 2)
    return [
      "Der Tatort: August tot im Ohrensessel. Die Karaffe Glühwein zu drei Vierteln voll. Sein Königsglas halb voll – mit Lippenstift am Rand. Das schlichte Gästeglas: leer. Ein Zettel: „Für T. – endlich.“ Der Tresor: verschlossen.",
      "Der Befund von Dr. Hartmann: Digoxin, Augusts eigene Herztabletten. Laut Befund im Glühwein aus der Karaffe. Tod zwischen 23:45 und 00:00. Im Bad fehlt angeblich ein ganzer Blister.",
      "Die Zeitleiste: Um Mitternacht wollte August vor allen verkünden, was aus der Firma wird. Um 23:45 war er mit Mila zum letzten Interview verabredet. Um 00:05 fand ihn Wilhelm.",
      "Offene Fragen: Wessen Lippenstift ist am Königsglas? Wer war um Viertel vor zwölf bei ihm? Und wer ist „T.“?",
    ];
  if (p === 3)
    return [
      "In Milas Strickjacke an der Garderobe: ein leerer Digoxin-Blister.",
      "Der Tresor ist offen: Geld und der Umschlag „Türchen 24“ sind weg. Übrig ist ein Foto von 1963: Gustl & Theo, „Partner für immer“ – mit dem Königsglas.",
      "Im Wintergarten: ein zerrissenes Gutachten von Dr. Hartmann – August sei „nicht mehr geschäftsfähig“.",
      "Und: Benni hat um 23:50 aus der Karaffe getrunken. Er sitzt hier. Er lebt. Das Gift war also nicht in der Karaffe – sondern in einem Glas.",
      "Offene Fragen: In welchem Glas? Wer hat den Umschlag? Und wem gehört der Blister wirklich?",
    ];
  if (p === 4)
    return [
      "Türchen 24: August wollte die Hälfte der Firma an Mila geben – sie ist Mila Kranich, Theos Enkelin. Und das Buch sollte erscheinen, mit allen Wahrheiten über jeden hier.",
      "Das Diktiergerät: August gab Mila sein Königsglas und trank selbst aus dem schlichten Gästeglas. Das Gift war im Gästeglas. Es war für Mila bestimmt.",
      "Der Blister unter der Lupe: " + KILLERS[k].lens,
      "Die Fragen für eure Anklage: Wer kam zwischen 23:15 und 23:30 an das Tablett in der Anrichte? Wer hatte einen Grund, Mila und ihr Buch zum Schweigen zu bringen? Wessen Alibi hält nicht? Und wer hat Mila den Blister untergeschoben?",
    ];
  return [];
}

const cat = (a, b) => [...(a || []), ...(b || [])];

// Rolleninhalt für eine Variante zusammenbauen.
function effectiveRole(roleId, k) {
  const base = ROLE_BY_ID[roleId];
  const V = KILLERS[k];
  if (roleId === k) return { ...base, ...V.killer, killer: true };
  const patch = V.patches[roleId] || {};
  const rounds = {};
  for (const p of [1, 2, 3]) {
    const b = base.rounds[p] || {};
    const x = patch.rounds?.[p] || {};
    rounds[p] = {
      task: x.task || b.task,
      know: cat(b.know, x.know),
      must: cat(b.must, x.must),
      push: cat(b.push, x.push),
      dodge: cat(b.dodge, x.dodge),
      ask: cat(b.ask, x.ask),
      say: cat(b.say, x.say),
    };
  }
  return { ...base, secret: cat(base.secret, patch.secret), secretShort: cat(base.secretShort, patch.secretShort), rounds, killer: false };
}

export function buildPlayerView(roleId, phase, auntPlayed, k) {
  const r = effectiveRole(roleId, k);
  const role = {
    id: r.id,
    name: r.name,
    age: r.age,
    gender: r.gender,
    teaser: r.teaser,
    costume: r.costume,
    publicInfo: r.publicInfo,
    speech: r.speech,
    speechPoints: r.speechPoints,
    style: r.style,
  };
  if (phase >= 1) {
    role.secret = r.secret;
    role.secretShort = r.secretShort;
    role.killer = !!r.killer;
    role.rounds = [];
    for (let p = 1; p <= Math.min(phase, 3); p++) {
      const x = r.rounds[p] || {};
      role.rounds.push({
        phase: p,
        title: PHASES[p].title,
        task: x.task,
        know: x.know || [],
        ask: x.ask || [],
        say: x.say || [],
        improv: { must: x.must || [], push: x.push || [], dodge: x.dodge || [] },
      });
    }
    if (phase >= 4) {
      role.finalSay = r.plea?.say || [];
      role.finalImprov = { push: r.plea?.push || [] };
    }
    if (phase >= 5 && r.killer) {
      role.confessionSay = r.confession?.say || [];
      role.confessionImprov = { must: r.confession?.must || [] };
    }
  }
  return {
    title: TITLE,
    subtitle: SUBTITLE,
    phase,
    phases: PHASES.map(({ id, short, title }) => ({ id, short, title })),
    teaser: TEASER,
    prolog: phase >= 1 ? PROLOG : null,
    intro: phase >= 1 ? roundIntro(Math.min(phase, 5), k)?.read : null,
    recap: phase >= 2 ? roundIntro(Math.min(phase, 5), k)?.recap : null,
    victim: VICTIM,
    rules: RULES,
    improRules: IMPRO_RULES,
    role,
    evidence: evidenceFor(phase, auntPlayed, k),
    solution: phase >= 5 ? solutionFor(k) : null,
  };
}
