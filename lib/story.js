import { ROUND_INTROS, SPEECHES, SCRIPTS, fillNames } from "./scripts";
import { STYLE, SPEECH_POINTS, IMPROV, IMPRO_RULES } from "./improv";
import { SECRET_SHORT, TASKS, EVIDENCE_SHORT } from "./summaries";

// Der komplette Krimi. Wird nur auf dem Server gelesen – Spieler bekommen
// ausschließlich die Teile, die zu ihrer Rolle und zur aktuellen Runde gehören.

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
  "Heiligabend in der Villa Avenarius, tief eingeschneit im Allgäu. Leopold Engelhardt, der „Weihnachtskönig“ Deutschlands, hat seine Familie zu sich gerufen. Um Mitternacht will er vor allen das letzte Türchen öffnen – und verkünden, wer was erbt.",
  "Er wird es nicht mehr erleben. Oder war das gar nicht der Plan?",
  "Dresscode: dein hässlichster Weihnachtspulli. Keine Ausnahmen. Auf dem Tisch: Raclette und Tiramisu. Und eine Leiche in der Bibliothek.",
];

export const PROLOG = [
  "Leopold Engelhardt, 79, ist der Weihnachtskönig Deutschlands. 1963 fing er mit einem einzigen Lebkuchenstand auf dem Nürnberger Christkindlesmarkt an. Heute gehört ihm die Engelhardt Weihnachtswelt: Lebkuchen, Christbaumschmuck, 40 Weihnachtsmärkte in ganz Europa. Geschätzter Wert: 900 Millionen Euro.",
  "Jedes Jahr holt er die Familie über die Feiertage in die Villa Avenarius. Und jedes Jahr dieselbe Tradition: Um Mitternacht versammeln sich alle am Kamin in der Eingangshalle, und Leopold öffnet vor Publikum das 24. Türchen seines riesigen Adventskalenders.",
  "Beim Festessen an Heiligabend klopfte er an sein Glas: „Dieses Jahr ist in Türchen 24 kein Lebkuchen. Um Mitternacht lese ich euch vor, wie es mit dieser Familie und dieser Firma weitergeht. Es ist das wichtigste Geschenk meines Lebens. Und nicht jedem von euch wird es gefallen.“ Dann, zu Lotte: „Und vorher, um Viertel vor zwölf, unsere letzte Interviewstunde. Ich schenke Ihnen einen Punsch ein. Das letzte Kapitel wird ein Knaller.“",
  "Dazu seine neueste Marotte: Pulli-Wichteln. Jede Person musste einen grauenhaften Weihnachtspulli mitbringen, um 22:00 wurden sie verlost, und den Rest des Abends trug jeder den Pulli eines anderen. Bei der Menge Glühwein weiß heute angeblich niemand mehr, wer welchen hatte.",
  "Um 23:00 zog sich Leopold in die Bibliothek zurück. Um 00:05 fand ihn Butler Bruno dort: zusammengesunken in seinem Ohrensessel vor dem Kamin. Tot. Das Türchen wurde nie geöffnet.",
  "Draußen tobt seit Stunden ein Schneesturm. Die Straße ins Tal ist dicht, das Handynetz tot, das Festnetz ausgefallen. Die Polizei kommt frühestens morgen früh mit dem Räumfahrzeug.",
  "Jetzt ist der Abend des ersten Weihnachtsfeiertags. Joe, der Koch, hat trotzdem gekocht: Raclette („Leopold bestand darauf – da muss jeder selbst ran, wie im echten Leben“) und zum Nachtisch sein berühmtes Tiramisu. Ihr sitzt zusammen am Tisch, die Pfännchen brutzeln. Eine Person an diesem Tisch ist ein Mörder oder eine Mörderin. Und niemand steht auf, bevor die Wahrheit auf dem Tisch liegt.",
];

export const VICTIM = {
  name: "Leopold Engelhardt",
  age: 79,
  teaser: "Das Opfer. Der Weihnachtskönig.",
  publicInfo: [
    "Gründer der Engelhardt Weihnachtswelt – vom einzelnen Lebkuchenstand 1963 zum 900-Millionen-Imperium mit Lebkuchen, Christbaumschmuck und 40 Weihnachtsmärkten.",
    "Großzügig, launisch, sentimental. Liebt Rituale, Adventskalender und große Auftritte. Seit drei Jahren herzkrank, nimmt täglich Digoxin.",
    "Trinkt seinen Punsch nur aus seinem „Königsglas“, einem Kristallkelch mit eingravierter Krone. Niemand sonst darf daraus trinken.",
    "Wollte um Mitternacht vor allen „Türchen 24“ öffnen und sein Erbe verkünden. Um 00:05 wurde er tot in seiner Bibliothek gefunden.",
  ],
};

export const RULES = [
  "Lies nur dein eigenes Dossier und zeig dein Handy niemandem.",
  "Runde 1 beginnt mit einer Vorstellungsrunde: Jede Person stellt ihre Figur in eigenen Worten vor.",
  "Du darfst deine Geheimnisse verschweigen, ausweichen und auch flunkern – solange dein Dossier sagt, dass du es noch verbergen darfst. Steht dort „Muss raus“, sagst du die Wahrheit.",
  "Nur der Täter oder die Täterin darf bis zum Schluss lügen.",
  "Der Host schaltet die Runden frei. Neue Hinweise und Beweise erscheinen dann automatisch auf allen Handys.",
  "Am Ende stimmt jede Person geheim ab, wer es war. Danach kommt die Auflösung.",
  "Die Rollen wurden zufällig verteilt. Wer eine Figur des anderen Geschlechts spielt: umso besser.",
  "Alice ist die Gastgeberin. Ihr Wort ist Gesetz. Wer sie beim Vorlesen unterbricht, macht ihr das nächste Raclette-Pfännchen.",
];

// ---------------------------------------------------------------------------
// Rollen
// ---------------------------------------------------------------------------

export const ROLES = [
  {
    id: "viktoria",
    name: "Viktoria Engelhardt",
    age: 52,
    gender: "w",
    teaser: "Die älteste Tochter. CEO der Engelhardt Weihnachtswelt. Kalt wie der Januar.",
    costume:
      "Hosenanzug oder schickes Business-Outfit, Perlenkette, das Handy immer in der Hand. Den Weihnachtspulli trägst du demonstrativ widerwillig – vielleicht nur lässig über die Schultern gelegt.",
    publicInfo: [
      "Viktoria Engelhardt, 52, ist Leopolds älteste Tochter und führt seit zehn Jahren das Familienimperium. Ohne sie wäre die Firma nie so groß geworden – sagt sie jedenfalls selbst.",
      "Ihr Vater nannte sie halb liebevoll, halb spöttisch „meine Eiskönigin“. Sie lacht selten, telefoniert ständig und hält Weihnachten für ein Quartalsgeschäft.",
    ],
    secret: [
      "Seit acht Monaten verhandelst du heimlich mit dem US-Konzern HollyCorp aus Ohio. Sie wollen die Engelhardt Weihnachtswelt kaufen – für 900 Millionen Euro. Der Vertrag liegt unterschriftsreif auf deinem Laptop. Dein Vater hätte niemals zugestimmt.",
      "Am Nachmittag des 24. hat er es herausgefunden. Um 23:20 bist du zu ihm in die Bibliothek, um ihn zu überzeugen. Es ist eskaliert. Seine letzten Worte an dich: „Über meine Leiche verkaufst du mein Lebenswerk! Um Mitternacht erfährt die ganze Familie, was du vorhattest.“",
      "Um 23:28 bist du wütend raus auf die Terrasse. Dort hast du heimlich geraucht (offiziell hast du vor zwölf Jahren aufgehört) und versucht, HollyCorp anzurufen. Kein Netz. Du warst bis etwa 23:55 draußen, allein.",
      "Die Terrasse liegt direkt vor den Bibliotheksfenstern. Um 23:42 hast du hineingeschaut und etwas gesehen, das dir erst später seltsam vorkommen wird.",
      "Du hast deinen Vater nicht getötet. Aber du weißt genau, wie es aussieht.",
    ],
    rounds: {
      1: {
        know: [
          "Dein Alibi ist schwach: allein auf der Terrasse, keine Zeugen.",
          "Felix hat den ganzen Abend nervös aufs Handy gestarrt. Er hat Schulden, da bist du sicher.",
          "Joe, der Koch, ist dir unheimlich. Erst drei Wochen im Haus, und Papa behandelt ihn wie einen Sohn. Warum?",
        ],
        reveal: [
          "Du gibst zu, dass du um 23:20 kurz bei deinem Vater warst. „Geschäftliches.“",
          "Wo du danach warst, darfst du noch verschweigen.",
        ],
        ask: ["Felix: Wie viel Geld schuldest du wem?", "Joe: Wer bist du eigentlich?", "Margot: Was steht in deinem Ehevertrag?"],
      },
      2: {
        know: [
          "Um 23:42 hast du durchs Bibliotheksfenster geschaut: Im Sessel saß jemand in einem Weihnachtspulli, mit dem Rücken zu dir – irgendwas Blinkendes war drauf. Die Person hielt etwas Kleines, Schwarzes in der Hand. Papa stand am Beistelltisch und schenkte Punsch ein. Er war gut gelaunt.",
        ],
        reveal: [
          "Muss raus: der Streit („Über meine Leiche!“) und dass du bis ca. 23:55 auf der Terrasse warst.",
          "Muss raus: die Person im blinkenden Pulli mit dem kleinen schwarzen Ding.",
        ],
        ask: ["Wer hatte gestern einen blinkenden Pulli an?", "Wer saß um 23:42 bei Papa?"],
      },
      3: {
        know: [
          "Jetzt, wo alle über Gläser reden, fällt dir das Detail wieder ein: Papa hat der Person im Sessel sein Königsglas gegeben – das große, funkelnde mit der Krone. Und selbst aus dem schlichten Glas getrunken. Das hat er in 52 Jahren nie getan.",
        ],
        reveal: [
          "Muss raus: der HollyCorp-Deal.",
          "Muss raus: Papa hat die Gläser getauscht. Er hat das schlichte Gästeglas getrunken.",
        ],
        ask: ["Für wen war das schlichte Glas eigentlich gedacht?", "Wer kam vor 23:30 an das Tablett?"],
      },
    },
  },

  {
    id: "felix",
    name: "Felix Engelhardt",
    age: 34,
    gender: "m",
    teaser: "Der jüngste Sohn. DJ, Influencer, Gründer gescheiterter Start-ups. Immer gut gelaunt – meistens.",
    costume: "Sonnenbrille (auch drinnen, auch nachts!), Goldkette, Bauchtasche, Sneaker. Der Weihnachtspulli darf gern zu eng sein.",
    publicInfo: [
      "Felix Engelhardt, 34, alias „DJ Felix Navidad“. 41.000 Follower, davon geschätzt 30.000 echt. Seine Start-ups: Glühwein-NFTs, der Energydrink „Lebkuchen Rush“ und eine Dating-App für Weihnachtsmarkt-Singles. Alle pleite.",
      "Er ist der Liebling von Tante Inge und das Sorgenkind aller anderen. Seine Sonnenbrille nimmt er praktisch nie ab.",
    ],
    secret: [
      "Du hast 180.000 € Schulden bei Gerd „dem Schlitten“ Brunner, einem sehr unfreundlichen Geschäftsmann aus München. Frist: 31. Dezember.",
      "Am Nachmittag hast du deinen Vater um das Geld gebeten. Er hat abgelehnt: „Keinen Cent mehr, bis du einmal im Leben richtig arbeitest.“",
      "Du kennst den Tresorcode – 0703, der Geburtstag deiner verstorbenen Mutter. Um 23:50 bist du in die Bibliothek geschlichen. Dein Vater saß im Ohrensessel, die Augen zu. Du dachtest, er schläft.",
      "Weil du so nervös warst, hast du erst mal einen großen Schluck Punsch direkt aus der Karaffe genommen. Für den Mut.",
      "Im Tresor lagen 5.000 € und ein mit rotem Wachs versiegelter Umschlag: „Türchen 24“. Du hast beides genommen.",
      "Dann öffnete dein Vater halb die Augen und krächzte: „Fe… lix…“. Du bist in Panik weggerannt und dabei auf etwas Kleines am Boden getreten, das du unter den Sessel gekickt hast. Erst als Bruno um 00:05 schrie, hast du verstanden: Er lag im Sterben.",
      "Den Umschlag hast du nicht geöffnet. Er steckt in deiner DJ-Tasche.",
      "Du hast deinen Vater nicht getötet. Aber du wirst dir nie verzeihen, dass du weggerannt bist.",
    ],
    rounds: {
      1: {
        know: [
          "Um 23:50 standen auf dem Beistelltisch die Karaffe und zwei Gläser: Papas Königsglas halb voll – mit Lippenstift am Rand! – und das schlichte Glas leer.",
          "Tante Inge geistert nachts gern durch die Eingangshalle. Hat sie dich gesehen?",
        ],
        reveal: ["Noch nichts. Alibi: Zimmer, Kopfhörer, neuer Track."],
        ask: ["Viktoria: Worüber hast du mit Papa gestritten?", "Margot: Was machst du so oft mit Dr. Lux im Wintergarten?"],
      },
      2: {
        know: [
          "Moment mal: Du hast um 23:50 aus der Karaffe getrunken. Ein großer Schluck. Und du lebst. Dann war das Gift NICHT in der Karaffe – egal, was Henrik sagt!",
        ],
        reveal: [
          "Muss raus: Du warst um 23:50 in der Bibliothek, wolltest an den Tresor, Papa krächzte „Fe… lix…“ – und du bist weggerannt.",
          "Muss raus: dein Schluck aus der Karaffe. Du lebst. Also war das Gift im Glas!",
          "Den Umschlag verschweigst du noch.",
        ],
        ask: ["Henrik, du hast gesagt, das Gift war im Punsch. Warum lebe ich dann noch?"],
      },
      3: {
        know: ["Leg den Umschlag „Türchen 24“ auf den Tisch und lass jemand anderen vorlesen."],
        reveal: ["Muss raus: Du hast den Umschlag aus dem Tresor genommen – ungeöffnet.", "Und du hast etwas Kleines unter den Sessel gekickt."],
        ask: ["Wem gehört das Diktiergerät?"],
      },
    },
  },

  {
    id: "margot",
    name: "Margot Engelhardt",
    age: 47,
    gender: "w",
    teaser: "Leopolds zweite Ehefrau. Ehemalige Eiskunstläuferin. Glamour mit messerscharfem Blick.",
    costume: "Glitzer, Pailletten, (Kunst-)Pelz, große Ohrringe. Dein Weihnachtspulli ist natürlich mit Strass aufgepimpt.",
    publicInfo: [
      "Margot Engelhardt, 47, gewann 1998 Bronze bei der Eiskunstlauf-EM. Seit sechs Jahren ist sie mit dem 32 Jahre älteren Leopold verheiratet. Die Familie nennt sie hinter ihrem Rücken „die Pirouette“ – weil sie sich immer dahin dreht, wo das Geld ist.",
      "Es gibt einen Ehevertrag. Was genau drinsteht, wissen nur sie und Leopold.",
    ],
    secret: [
      "Der Ehevertrag ist brutal: Im Todesfall bekommst du laut aktuellem Testament nur ein Wohnrecht in der Villa.",
      "Seit einem Jahr hast du eine Affäre mit Dr. Henrik Lux, Leopolds Hausarzt. Du bist ehrlich verliebt.",
      "Du hast Henrik überredet, ein Gutachten vorzubereiten: Leopold sei „nicht mehr voll geschäftsfähig“. Damit hätte man ein neues Testament anfechten können. Du hast ihm 50.000 € versprochen.",
      "Eure offizielle Version: Ihr wart ab Viertel nach elf zusammen im Wintergarten und habt Geschenke eingepackt.",
      "Die Wahrheit: Henrik kam erst um 23:30. Er sagte, er habe „Eiswürfel aus der Anrichte“ geholt – hatte aber keine dabei. Seine Hände zitterten. Dann habt ihr am Gutachten gearbeitet, er hat es zerrissen. Du hast dir nichts dabei gedacht. Noch nicht.",
      "Beim Festessen saßt du den ganzen Abend neben Henrik. Lotte saß am anderen Ende des Tisches.",
      "Du hast Leopold nicht getötet. Du wolltest sein Geld, nicht seinen Tod.",
    ],
    rounds: {
      1: {
        know: [
          "Am Nachmittag hast du gesehen, wie Lotte allein aus Leopolds Privatbad kam – dort liegen seine Herztabletten. Sie sagte, sie suche „das alte Fotoalbum“.",
          "Viktoria und Leopold hatten Streit – das ganze Haus hat es gehört.",
        ],
        reveal: ["Euer Alibi: ab 23:15 mit Henrik im Wintergarten, Geschenke einpacken. (Das ist geflunkert – bleib vorerst dabei.)"],
        ask: ["Viktoria: Was wollte dein Vater um Mitternacht über dich erzählen?", "Felix: Wo warst du gegen Mitternacht?"],
      },
      2: {
        know: ["Der zerrissene Gutachten-Entwurf ist aufgetaucht. Jetzt wird es eng."],
        reveal: [
          "Muss raus: die Affäre mit Henrik.",
          "Muss raus: Lotte kam am Nachmittag aus Leopolds Bad.",
        ],
        ask: ["Lotte: Was hast du in Leopolds Bad gesucht?"],
      },
      3: {
        know: [
          "Henrik behauptet, Lotte habe ihn beim Festessen nach der tödlichen Dosis gefragt. Aber du saßt den ganzen Abend neben ihm – Lotte war nie in seiner Nähe. Er lügt. Warum?",
          "Und wenn das Gift im Glas war, das vor 23:30 auf dem Tablett in der Anrichte stand… Henrik kam um 23:30 „aus der Anrichte“. Ohne Eiswürfel.",
        ],
        reveal: [
          "Muss raus: das Gutachten und die 50.000 €.",
          "Muss raus: Henrik kam erst um 23:30 in den Wintergarten, angeblich mit Eis aus der Anrichte – ohne Eis.",
          "Muss raus: Lotte hat Henrik beim Essen nie angesprochen.",
        ],
        ask: ["Henrik, Schatz… wo warst du von Viertel nach elf bis halb zwölf?"],
      },
    },
  },

  {
    id: "henrik",
    name: "Dr. Henrik Lux",
    age: 55,
    gender: "m",
    killer: true,
    teaser: "Leopolds Hausarzt und Golfpartner seit 15 Jahren. Charmant und korrekt – nach außen.",
    costume: "Tweed-Sakko oder Weste, Lesebrille, Arzttasche oder Stethoskop. Darunter der Weihnachtspulli.",
    publicInfo: [
      "Dr. med. Henrik Lux, 55, ist seit 15 Jahren Leopolds Hausarzt – und sein Golfpartner, der ihn immer gewinnen lässt.",
      "Er hat Leopold das Herzmedikament Digoxin verschrieben. Er ist der Einzige im Haus mit medizinischem Wissen und hat letzte Nacht den Tod festgestellt.",
    ],
    secret: [
      "DU BIST DER MÖRDER. Du darfst – und musst – lügen, bis zum Schluss. Aber: Dein Opfer sollte gar nicht Leopold sein.",
      "2019 ist in deiner Klinik eine Patientin gestorben, weil du ihr betrunken die zehnfache Dosis verschrieben hast. Leopold hat die Familie damals mit viel Geld zum Schweigen gebracht – „unter Golfpartnern“. Niemand weiß davon. Dachtest du.",
      "Am 23. Dezember hat Lotte, die Ghostwriterin, dich auf dem Flur abgefangen: „Herr Dr. Lux, Leopold hat mir von 2019 erzählt. Es kommt in Kapitel 14. Möchten Sie dazu Stellung nehmen?“ Sie hat alles auf Band. Wenn das Buch erscheint: Approbation weg, Gefängnis, Ende.",
      "Dein Plan: Lotte muss weg – und zwar so, dass es niemand merkt. Beim Festessen kündigte Leopold an, er werde Lotte um 23:45 einen Punsch einschenken. Du wusstest: Bruno bereitet um 23:15 das Tablett vor – Leopolds Königsglas und ein schlichtes Gästeglas. Das Gästeglas war für Lotte.",
      "Um 23:22 hast du dich in die Anrichte geschlichen und 14 zerdrückte Digoxin-Tabletten aus deiner Arzttasche (Ärztemuster) in das leere Gästeglas gestreut. Im dunklen Punsch sieht man das nicht. Joe hat dich rauskommen sehen – du hast „Eiswürfel“ gemurmelt. Um 23:30 warst du im Wintergarten bei Margot.",
      "Dein Plan: Lotte bricht in ihrem Zimmer zusammen, und du als Arzt stellst „Herzversagen“ fest. Niemand fragt nach.",
      "Aber Leopold hat die Gläser getauscht. Er gab Lotte sein Königsglas – und trank selbst das Gift. Als Bruno um 00:05 schrie, wusstest du sofort, was passiert war.",
      "Du hast improvisiert: Du hast „Gift im Punsch“ diagnostiziert, damit alle auf die Karaffe schauen statt aufs Glas. Du hast behauptet, im Bad fehle ein Blister – das stimmt nicht. Und als du um 00:15 „Handtücher holen“ warst, hast du in der Wäschekammer den blinkenden Elchpulli gefunden, den Lotte den ganzen Abend trug, und deinen leeren Blister in die Tasche gesteckt.",
      "Plan B: Wenn Lotte für den Mord verurteilt wird, glaubt ihr niemand mehr – und Kapitel 14 erscheint nie.",
    ],
    rounds: {
      1: {
        know: [
          "Lies den „Ärztlichen Befund“ vor – es ist dein Befund, und er ist gelogen: Das Gift war nicht in der Karaffe, und im Bad fehlt nichts.",
          "Gute Verdächtige: Lotte (war um 23:45 verabredet!), Joe (hat den Punsch gekocht), Viktoria (Streit), Felix (Schulden).",
        ],
        reveal: ["Befund vorlesen. Alibi: ab 23:15 mit Margot im Wintergarten."],
        ask: ["Lotte: Du warst um Viertel vor zwölf mit ihm verabredet. Warst du da?", "Joe: Wer kam an den Punsch?"],
      },
      2: {
        know: [
          "Jetzt wird es heikel: Wenn Felix aus der Karaffe getrunken hat und lebt, fällt deine Karaffen-Theorie. Improvisiere: „Dann hat die Person das Gift eben direkt ins Glas getan. Wer saß denn bei ihm? Lotte!“",
          "Deine Lüge, um Lotte zu belasten: Beim Festessen habe sie dich gefragt, wie viele Tabletten gefährlich sind. (Das stimmt nicht.)",
        ],
        reveal: ["Die Affäre mit Margot darfst du zugeben – das macht dich menschlich.", "Bring die erfundene Tablettenfrage von Lotte."],
        ask: ["Lotte: Warum wolltest du wissen, wie viele Tabletten tödlich sind?"],
      },
      3: {
        know: [
          "Jetzt fliegt einiges auf: das Tauschen der Gläser, die volle Tablettenschachtel im Bad, das Ärztemuster. Bleib ruhig. Du bist Arzt.",
          "Ausreden: „Ich habe mich beim Zählen geirrt.“ „Meine Arzttasche stand offen in der Halle – jeder konnte rein.“ „Die Eiswürfel? Die Maschine war leer.“",
        ],
        reveal: ["Das Gutachten darfst du zugeben. Den Mord nie."],
        ask: ["Lotte war mit ihm allein. Lotte trug den Elch. Lotte hat einen falschen Namen. Was braucht ihr noch?"],
      },
    },
    finale: [
      "Bei der Abstimmung: Stimm für Lotte.",
      "Nach der Auflösung: Steh auf und gesteh. Vorschlag für den letzten Satz: „Ich wollte die eine Person loswerden, die meine Geschichte aufschreiben wollte. Und habe den einzigen getötet, der sie zwanzig Jahre lang für mich verschwiegen hat.“",
    ],
  },

  {
    id: "bruno",
    name: "Bruno Kowalski",
    age: 63,
    gender: "m",
    teaser: "Butler und Hausverwalter seit 31 Jahren. Weiß alles. Sagt wenig.",
    costume: "Weste, Fliege, weiße Handschuhe, ein Geschirrtuch über dem Arm. Weihnachtspulli unter der Weste. Unbewegte Miene.",
    publicInfo: [
      "Bruno Kowalski, 63, dient seit 31 Jahren im Haus Engelhardt. Er kennt jeden Winkel der Villa – und jedes Geheimnis der Familie.",
      "Er hat Leopold um 00:05 tot aufgefunden. Natürlich sagen alle: „Der Butler war’s.“ Bruno findet das nicht witzig.",
    ],
    secret: [
      "Seit vier Jahren verkaufst du heimlich Flaschen aus Leopolds Weinkeller – vor allem den Château Margaux 1982. Das Geld ging an die Krebsbehandlung deiner Tochter Kasia. Es geht ihr inzwischen besser.",
      "Letzte Woche hat Leopold dich im Keller abgefangen: „Ich weiß Bescheid, Bruno. Wir reden nach Weihnachten.“ Du fürchtest, dass er dich um Mitternacht vor allen bloßstellt.",
      "Du hast Leopold nicht getötet. Er war für dich so etwas wie Familie.",
    ],
    rounds: {
      1: {
        know: [
          "Um 23:15 hast du in der Anrichte den Punsch in die Kristallkaraffe gefüllt und probiert – einwandfrei. Du lebst.",
          "Auf das Tablett kamen, wie Herr Engelhardt es bestellt hatte: sein Königsglas und ein schlichtes Gästeglas – „für Frau Sonnenschein, zum Interview“.",
          "Um 23:20 hast du den Streit zwischen Leopold und Viktoria gehört („Über meine Leiche!“). Um 23:30 hast du das Tablett in die Bibliothek gebracht. Um 23:38 kam Joe heraus – mit Tränen und einem Lächeln.",
          "Von 23:40 bis 00:05 hast du in der Anrichte Silber poliert. Um 00:05 wolltest du Leopold zum Türchen holen.",
        ],
        reveal: [
          "Beruhige alle: Das Raclette ist giftfrei, du hast vorgekostet.",
          "Muss raus: Punsch um 23:15 probiert, Tablett mit Königsglas und Gästeglas um 23:30 gebracht, Streit, Joe um 23:38.",
        ],
        ask: ["Viktoria: Was meinte Ihr Vater mit „Über meine Leiche“?", "Joe: Warum hatten Sie Tränen in den Augen?"],
      },
      2: {
        know: [
          "Am 22. hast du in Lottes Handtasche ihren Personalausweis gesehen: Charlotte Brandt. Nicht Sonnenschein.",
          "Und dir wird klar: Das Tablett stand von 23:15 bis 23:30 unbeaufsichtigt in der Anrichte, als du dem Streit gelauscht hast. Die Gläser waren leer – jeder hätte etwas hineinstreuen können.",
        ],
        reveal: ["Muss raus: Lotte heißt eigentlich Charlotte Brandt.", "Muss raus: Das Tablett stand eine Viertelstunde unbeaufsichtigt in der Anrichte."],
        ask: ["Wer war zwischen 23:15 und 23:30 in der Nähe der Anrichte?"],
      },
      3: {
        know: [
          "Bei der Pulli-Verlosung hast du Buch geführt. Der Zettel steckt in deiner Weste: „Blinkender Elch (Herrn Engelhardts Beitrag) → Frau Sonnenschein.“",
          "Henrik behauptet, im Bad fehle ein Blister. Du räumst das Bad jeden Morgen auf. Hol die Tablettenschachtel und zähl nach (Beweis „Die Tablettenschachtel aus dem Bad“).",
        ],
        reveal: [
          "Muss raus: der Weinkeller, Kasia, „Ich weiß Bescheid“.",
          "Muss raus: dein Loszettel – Lotte hatte den Elch.",
          "Muss raus: die Tablettenschachtel ist vollständig.",
        ],
        ask: ["Herr Doktor, wo genau fehlt denn nun ein Blister?"],
      },
    },
  },

  {
    id: "joe",
    name: "Joe Winter",
    age: 29,
    gender: "m",
    teaser: "Der Privatkoch. Seit drei Wochen im Haus. Talentiert, still – und Leopold mochte ihn auffällig gern.",
    costume: "Kochjacke oder Schürze, Bandana oder Kochmütze, Raclette-Schaber in der Tasche. Weihnachtspulli drunter oder drüber.",
    publicInfo: [
      "Joe Winter, 29, wurde Anfang Dezember als Privatkoch engagiert. Er hat in Turin und Zermatt gekocht und macht ein Tiramisu, für das man töten könnte. (Schlechte Wortwahl, findet er inzwischen.)",
      "Leopold hat ihn vom ersten Tag an behandelt wie einen alten Freund. Die Familie findet das… verdächtig. Und: Joe hat letzte Nacht den Punsch gekocht.",
    ],
    secret: [
      "Du heißt eigentlich Johannes Winter, und deine Mutter war Clara Engelhardt, Leopolds mittlere Tochter. Sie hat vor 30 Jahren mit der Familie gebrochen. Vor zwei Jahren ist sie gestorben.",
      "Du hast den Job angenommen, um deinen Großvater kennenzulernen. Nicht wegen des Geldes.",
      "Um 23:22 hast du aus der Küche gesehen, wie Dr. Lux aus der Anrichte kam. Er murmelte „Eiswürfel“ – aber die Eismaschine steht in der Küche, nicht in der Anrichte.",
      "Um 23:35 hast du Leopold Lebkuchen gebracht. Karaffe voll, beide Gläser leer. Er sagte: „Ich weiß, wer du bist, Junge. Du hast Claras Lachen. Um Mitternacht erfährt es jeder.“ Und dann, mit einem Zwinkern: „Gleich kommt Lotte. Die kriegt heute mein Königsglas. Sie weiß nur noch nicht, warum.“",
      "Um 23:38 bist du gegangen, mit Tränen in den Augen. Um 23:39 kam dir Lotte auf der Treppe entgegen.",
      "Du hast deinen Großvater nicht getötet. Du hattest ihn gerade erst gefunden.",
    ],
    rounds: {
      1: {
        know: ["Den Punsch hast du um 22:30 gekocht. Bruno hat ihn abgefüllt.", "Um 23:35: Karaffe voll, Gläser leer, Leopold bester Laune."],
        reveal: ["Muss raus: 23:35 Lebkuchen gebracht, Karaffe voll, Gläser leer.", "Wer du wirklich bist, bleibt geheim."],
        ask: ["Bruno: Wann haben Sie den Punsch geholt?", "Lotte: Warst du um Viertel vor zwölf bei ihm?"],
      },
      2: {
        know: ["Wenn das Tablett vor 23:30 in der Anrichte stand: Du hast um 23:22 jemanden aus der Anrichte kommen sehen."],
        reveal: [
          "Muss raus: Lotte kam dir um 23:39 auf der Treppe entgegen, Richtung Bibliothek.",
          "Muss raus: Dr. Lux kam um 23:22 aus der Anrichte („Eiswürfel“ – die Eismaschine steht aber in der Küche).",
        ],
        ask: ["Henrik, was wollten Sie in der Anrichte?"],
      },
      3: {
        know: ["Probier vor dem Tiramisu demonstrativ selbst einen Löffel."],
        reveal: [
          "Muss raus: Du bist Johannes, Claras Sohn – Leopolds Enkel.",
          "Muss raus: Opa sagte, Lotte kriegt heute sein Königsglas. Er hat die Gläser absichtlich getauscht!",
        ],
        ask: ["Wenn das Gift im Gästeglas war – wer wollte dann Lotte umbringen?"],
      },
    },
  },

  {
    id: "lotte",
    name: "Lotte Sonnenschein",
    age: 38,
    gender: "w",
    teaser: "Die Biografin. Schreibt seit zwei Monaten Leopolds Memoiren. Neugierig, charmant, immer mit Notizbuch.",
    costume: "Brille (unbedingt!), Notizbuch, Stift hinterm Ohr, Strickjacke. Darunter der Weihnachtspulli.",
    publicInfo: [
      "Lotte Sonnenschein, 38, Ghostwriterin. Sie lebt seit Oktober in der Villa und schreibt Leopolds Autobiografie „Der Weihnachtskönig“. Sie zeichnet jedes Gespräch auf.",
      "Über Leopolds Leben – und das aller anderen hier – weiß sie vermutlich mehr als irgendwer sonst.",
    ],
    secret: [
      "Du bist NICHT die Mörderin. Aber fast alles spricht gegen dich – und du weißt es.",
      "Dein echter Name ist Charlotte Brandt. Dein Großvater Emil Brandt hat 1963 mit Leopold den ersten Lebkuchenstand aufgebaut. Das Rezept war von Emils Großmutter. 1965 hat Leopold die Firma allein eintragen lassen. Emil starb 1979 verarmt.",
      "Du kamst unter falschem Namen, um Beweise für eine Klage zu finden. Am Nachmittag des 24. warst du heimlich in Leopolds Privaträumen (auch im Bad) und hast nach alten Briefen gesucht.",
      "Für das Buch weißt du Dinge über alle hier. Das Brisanteste: Leopold hat dir erzählt, dass 2019 in Dr. Lux’ Klinik eine Patientin durch eine falsche Dosis gestorben ist – und er hat es vertuscht. Du hast Henrik am 23. um eine Stellungnahme gebeten. Er wurde kreidebleich.",
      "Um 23:41 warst du zum Interview in der Bibliothek, das Diktiergerät lief. Du trugst den blinkenden Elchpulli vom Wichteln. Leopold sagte: „Setzen Sie sich, Charlotte. Ich weiß, wer Sie sind.“ Dann gab er dir sein Königsglas: „Heute trinken Sie hieraus. Es steht Ihrer Familie zu.“ Er selbst nahm das schlichte Glas.",
      "Du dachtest, er will dich um Mitternacht vor allen bloßstellen. Vor Schreck hast du Punsch auf deinen Ärmel geschüttet. Du hast nur einen Schluck genommen und bist um 23:46 geflüchtet. Dein Diktiergerät hast du dabei verloren.",
      "Um 23:55 hast du den fleckigen Elchpulli in den Wäschekorb gestopft. Den leeren Tablettenblister in der Tasche hast du nie gesehen – den hat jemand anders hineingesteckt!",
      "Du darfst in Runde 1 und 2 lügen und ausweichen (du hast Angst). In Runde 3 kommt die Wahrheit raus – und du verstehst: Das Gift war für DICH.",
    ],
    rounds: {
      1: {
        know: ["Deine Version: Du bist nicht zum Interview gegangen, warst ab 23:00 in deinem Zimmer. (Gelogen – aus Angst.)"],
        reveal: ["Nichts zugeben. Spiel die neugierige Biografin, stell Fragen, schreib mit."],
        ask: ["Viktoria: Worum ging der Streit?", "Henrik: Wer kam an die Tabletten ran?"],
      },
      2: {
        know: [
          "Es wird eng: Treppe, Bad, falscher Name, Elchpulli. Und Henrik behauptet, du hättest ihn nach der tödlichen Dosis gefragt – das hast du NIE getan! Warum lügt er?",
        ],
        reveal: [
          "Bestreite Henriks Tablettenfrage energisch – sie ist erfunden.",
          "Den Rest darfst du noch abwiegeln: Treppe = Tee holen, Bad = Fotoalbum, Brandt = Autorenname.",
        ],
        ask: ["Henrik, wann genau soll ich Sie das gefragt haben? Ich saß am anderen Ende des Tisches!"],
      },
      3: {
        know: [
          "Der Brief, das Diktiergerät, das Königsglas – jetzt ist klar: Leopold wollte dir alles zurückgeben. Und er hat dir sein Glas gegeben. Das schlichte Glas war für dich gedacht. Das Gift war für DICH.",
          "Wer wollte dich tot sehen? Wer fürchtet dein Buch am meisten? Kapitel 14. Henrik.",
        ],
        reveal: [
          "Muss raus: Du bist Charlotte Brandt. Du warst um 23:41 bei Leopold. Er gab dir sein Königsglas und trank selbst aus dem schlichten Glas.",
          "Muss raus: Kapitel 14 – 2019, die tote Patientin, Henrik. Du hast ihn am 23. darauf angesprochen.",
        ],
        ask: ["Henrik. Wo waren Sie um 23:22?"],
      },
    },
  },

  {
    id: "inge",
    name: "Tante Inge Engelhardt",
    age: 84,
    gender: "w",
    optional: true,
    teaser: "Leopolds ältere Schwester. Angeblich ein bisschen tüdelig. Angeblich.",
    costume: "Schal, Hut oder Haarnetz, Gehstock, Strickzeug und eine Handtasche, die niemand öffnen darf. Weihnachtspulli, selbstverständlich.",
    publicInfo: [
      "Ingeborg „Tante Inge“ Engelhardt, 84, ist Leopolds ältere Schwester. Sie spricht manchmal mit ihrem Kater Lametta (gestorben 1994).",
      "Alle halten sie für etwas verwirrt. Darum reden in ihrer Gegenwart alle ganz offen.",
    ],
    secret: [
      "Du bist überhaupt nicht verwirrt. Du spielst das, weil man so am meisten erfährt. (Und du bist NICHT die Täterin.)",
      "1963 warst du in Emil Brandt verliebt, Leos Partner. Das Königsglas hat Emil Leo damals geschenkt – „für den König vom Christkindlesmarkt“.",
      "In der Nacht warst du in der Eingangshalle beim Adventskalender. Du hast Dinge gesehen und erzählst sie auf deine Weise – wirr klingend, aber jedes Wort ist wahr.",
    ],
    rounds: {
      1: {
        know: ["Sag zum Beispiel: „Emil hätte das Raclette auch gemocht.“ Wer Emil ist? „Ach Kinder, das war vor eurer Zeit.“"],
        reveal: ["Noch nichts Konkretes. Sei rätselhaft."],
        ask: ["Frag Lotte, warum sie dir so bekannt vorkommt."],
      },
      2: {
        know: ["Um 23:47 kam das „Christkind“ aus der Bibliothek: Elchpulli, Brille, sehr eilig."],
        reveal: ["Muss raus: das Christkind mit Brille und blinkendem Elch."],
        ask: ["„Seit wann tragen Christkinder Brillen?“"],
      },
      3: {
        know: [
          "Um 23:52 rannte der „kleine Felix“ mit einem Umschlag unterm Pulli raus.",
          "Um Viertel nach zwölf, nach dem Schrei, hat der Doktor in der Wäschekammer gewühlt. „Handtücher“, hat er gesagt. Mit leeren Händen kam er raus.",
        ],
        reveal: [
          "Muss raus: Felix mit Umschlag. Und der Doktor in der Wäschekammer.",
          "Muss raus: Das Königsglas war Emils Geschenk. Und zu Lotte: „Du hast Emils Augen, Kind.“",
        ],
        ask: [],
      },
    },
  },
];

export const ROLE_BY_ID = Object.fromEntries(ROLES.map((r) => [r.id, r]));

// ---------------------------------------------------------------------------
// Beweismittel – für alle sichtbar. "npcInge": nur, wenn Inge nicht gespielt wird.
// ---------------------------------------------------------------------------

export const EVIDENCE = {
  1: [
    {
      title: "Der Tatort – die Bibliothek",
      text: [
        "Leopold sitzt im Ohrensessel vor dem heruntergebrannten Kamin. Auf dem Beistelltisch: die Kristallkaraffe mit Punsch, noch zu drei Vierteln voll. Ein Teller Lebkuchen.",
        "Zwei Gläser: Leopolds Königsglas (Kristall, eingravierte Krone) – halb voll, mit einer Lippenstiftspur am Rand. Und ein schlichtes Gästeglas – leer.",
        "Daneben ein Zettel in Leopolds Handschrift: „Für E. – endlich.“ Der Wandtresor hinter dem Gemälde ist verschlossen.",
      ],
    },
    {
      title: "Ärztlicher Befund (Dr. Henrik Lux)",
      text: [
        "Todesursache: akute Digitalis-Vergiftung (Digoxin), eingenommen mit dem Punsch aus der Karaffe. Todeszeitpunkt: zwischen 23:45 und 00:00 Uhr.",
        "Im Badezimmerschrank des Opfers fehlt ein kompletter Blister mit 14 Tabletten Digoxin. Ein Versehen ist ausgeschlossen.",
        "Achtung: Niemand trinkt aus dieser Karaffe!",
      ],
    },
    {
      title: "Die Zeitleiste – was alle wissen",
      text: [
        "20:00 – Festessen. Leopold kündigt an: Um Mitternacht öffnet er vor allen Türchen 24 und verkündet das Erbe. Um 23:45 hat er seine „letzte Interviewstunde“ mit Lotte.",
        "22:00 – Pulli-Wichteln.",
        "23:00 – Leopold zieht sich in die Bibliothek zurück.",
        "00:05 – Bruno findet ihn tot. Türchen 24 enthält nur ein Kärtchen: „Der Inhalt liegt im Tresor.“",
      ],
    },
    {
      title: "Tante Inge (oben, mit ihrem Strickzeug)",
      npcInge: true,
      text: ["„Emil hätte das Raclette auch gemocht. Er hat immer den ganzen Käse genommen.“", "Auf die Frage, wer Emil ist: „Ach Kinder. Das war vor eurer Zeit.“"],
    },
  ],
  2: [
    {
      title: "Fund in der Wäschekammer",
      text: [
        "Ganz unten im Wäschekorb: Leopolds Beitrag zum Pulli-Wichteln – der Pulli mit dem blinkenden Elch. Die LED-Nase blinkt noch.",
        "Am rechten Ärmel: dunkle Punschflecken. In der Tasche: ein leerer Blister Digoxin – 14 Mulden, alle eingedrückt.",
      ],
    },
    {
      title: "Der Tresor",
      text: [
        "Viktoria probiert den Geburtstag ihrer verstorbenen Mutter – 0703. Der Tresor geht auf.",
        "Er ist fast leer. Kein Bargeld, kein Umschlag. Im Staub: ein sauberes Rechteck, wo bis vor Kurzem ein großer Umschlag lag.",
        "Nur ein altes Foto ist noch da: zwei junge Männer vor einem Lebkuchenstand, einer hebt einen Kristallkelch mit Krone. Rückseite: „Leo & Emil, 1963. Partner für immer.“",
      ],
    },
    {
      title: "Zerrissenes Papier im Wintergarten",
      text: [
        "Im Papierkorb des Wintergartens: Schnipsel mit Praxisstempel „Dr. med. H. Lux“.",
        "Zusammengesetzt: „Ärztliches Gutachten … Patient: L. Engelhardt … nicht mehr voll geschäftsfähig …“ Nicht unterschrieben. Datum: 24. Dezember.",
      ],
    },
    {
      title: "Tante Inge erinnert sich",
      npcInge: true,
      text: ["„Das Christkind kam früh dieses Jahr. Um Viertel vor zwölf, aus der Bibliothek. Mit einem blinkenden Elch auf dem Bauch und einer Brille auf der Nase. Und es hatte es sehr eilig.“"],
    },
  ],
  3: [
    {
      title: "Türchen 24 – Leopolds Brief",
      highlight: true,
      text: [
        "(Felix legt den versiegelten Umschlag auf den Tisch. Jemand liest vor. Das ist die Rede, die Leopold um Mitternacht vor euch allen halten wollte.)",
        "„Meine lieben Kinder, meine liebe Familie,",
        "heute öffne ich vor euch das letzte Türchen. Und ich muss etwas auspacken, das ich 60 Jahre lang versteckt habe.",
        "1963 haben Emil Brandt und ich zusammen unseren ersten Lebkuchenstand aufgebaut. Das Rezept war das seiner Großmutter. Und das Kristallglas, aus dem ich jedes Jahr meinen Punsch trinke, hat er mir geschenkt. 1965 habe ich die Firma heimlich allein eintragen lassen. Ich habe meinen besten Freund betrogen.",
        "Damit ist jetzt Schluss. Mein neues Testament liegt diesem Brief bei:",
        "Die Hälfte der Engelhardt Weihnachtswelt geht an die Nachkommen von Emil Brandt. Charlotte, ich weiß seit Wochen, wer du bist. Heute Abend trinkst du aus Emils Glas. Es gehört dir.",
        "Ein Viertel geht an meinen Enkel Johannes, Claras Sohn. Joe, danke, dass du gekommen bist.",
        "Das letzte Viertel teilen sich Viktoria und Felix. Viktoria bleibt Geschäftsführerin – einen Verkauf an HollyCorp wird es nicht geben. Felix: Deine Schulden sind bezahlt. Bedingung: ein Jahr Arbeit in unserer Bäckerei. Am Ofen.",
        "Margot behält ihr Wohnrecht. Und Henrik: Ich weiß von euch beiden. Und ich habe Charlotte erzählt, was 2019 in deiner Klinik passiert ist. Es kommt ins Buch. Ich habe zu lange für dich geschwiegen. Und Golf ist kein Sport.",
        "Bruno: Ich weiß von den Weinflaschen, und ich weiß, wofür. Das Geld gehört dir. Trink eine auf mich.",
        "Inge: Du hattest recht. Du hattest immer recht.",
        "Frohe Weihnachten. Euer Leo",
        "P.S. An Alice, die diesen Abend ausrichtet: Ja, ich weiß, ich bin nur eine erfundene Figur. Trotzdem danke für die Einladung. Den Abwasch der Raclette-Pfännchen übernimmt heute übrigens der Mörder.“",
      ],
    },
    {
      title: "Das Diktiergerät",
      highlight: true,
      text: [
        "Unter dem Ohrensessel, halb unter den Teppich gekickt: ein kleines, schwarzes Diktiergerät. Letzte Aufnahme: 24.12., 23:41 Uhr. Abschrift:",
        "LEOPOLD: Kommen Sie rein, setzen Sie sich … Charlotte.",
        "FRAU (leise): Wie … wie haben Sie mich gerade genannt?",
        "LEOPOLD: Ich weiß, wer Sie sind. Keine Angst. (Punsch plätschert.) Hier. Heute trinken Sie aus meinem Königsglas. Nein, keine Widerrede. Ich nehme das andere. Es steht Ihrer Familie zu – warum, erfahren Sie um Mitternacht.",
        "FRAU: Oh – Mist, mein Ärmel …",
        "LEOPOLD (lacht): Auf Emil! (Klirren, Glas an Glas.) Warten Sie, ich hole das alte Album …",
        "(Schritte. Rascheln. Hastige Schritte, eine Tür. Dann, leise, Leopold allein:) Charlotte? … Na so was. … (Stille. Ein dumpfer Schlag. Die Aufnahme bricht um 23:49 ab.)",
      ],
    },
    {
      title: "Die Tablettenschachtel aus dem Bad",
      highlight: true,
      text: [
        "Bruno holt Leopolds Digoxin-Schachtel aus dem Badezimmerschrank. Alle zählen nach: Kein einziger Blister fehlt. Die Packung ist vollständig.",
        "Und der leere Blister aus dem Elchpulli? Unter der Lampe sieht man auf der Rückseite einen Aufdruck: „Ärztemuster – unverkäuflich“. Solche Packungen bekommen nur Ärzte.",
      ],
    },
    {
      title: "Tante Inge hat noch etwas gesehen",
      npcInge: true,
      text: [
        "„Um acht vor zwölf kam der kleine Felix aus der Bibliothek gerannt, einen Umschlag unterm Pulli.“",
        "„Und nach dem Schrei hat der Doktor in der Wäschekammer gewühlt. ‚Handtücher‘, hat er gesagt. Kam aber ohne raus.“",
        "„Das Kristallglas hat Emil dem Leo geschenkt. 1963. Eine von euch hat Emils Augen.“",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Auflösung
// ---------------------------------------------------------------------------

export const SOLUTION = {
  killer: "henrik",
  headline: "Der Mörder ist Dr. Henrik Lux. Und sein Opfer sollte eigentlich Lotte sein.",
  story: [
    "2019 starb in Henriks Klinik eine Patientin, weil er ihr betrunken die zehnfache Dosis verschrieben hatte. Leopold, sein Golfpartner, hat es damals mit viel Geld vertuscht. Dann erzählte Leopold es seiner Biografin – und Lotte bat Henrik am 23. Dezember um eine Stellungnahme für Kapitel 14.",
    "Beim Festessen verkündete Leopold, er werde Lotte um 23:45 einen Punsch einschenken. Henrik wusste: Das schlichte Gästeglas auf Brunos Tablett ist ihres. Um 23:22, als das Tablett unbeaufsichtigt in der Anrichte stand, streute er 14 zerdrückte Digoxin-Tabletten aus seiner Arzttasche hinein. Sein Plan: Lotte bricht zusammen, und der Arzt stellt „Herzversagen“ fest.",
    "Doch Leopold wusste längst, dass Lotte Charlotte Brandt ist. Als Geste der Versöhnung gab er ihr sein Königsglas – Emils Geschenk von 1963 – und trank selbst aus dem Gästeglas. Henriks Gift traf den falschen Menschen.",
    "Henrik improvisierte: Er erfand den fehlenden Blister im Bad und das „Gift in der Karaffe“, um von den Gläsern abzulenken. Dann steckte er seinen leeren Blister in Lottes fleckigen Elchpulli im Wäschekorb. Wäre Lotte als Mörderin verurteilt worden, hätte niemand mehr ihr Buch geglaubt.",
    "Die bittere Ironie: Leopold starb, weil er an diesem Abend endlich alles wiedergutmachen wollte.",
  ],
  evidence: [
    "Felix trank um 23:50 aus der Karaffe und lebt. Henriks Befund („Gift in der Karaffe“) war falsch.",
    "Königsglas mit Lippenstift, Gästeglas leer. Viktoria sah durchs Fenster, das Diktiergerät beweist es und Joe hörte es von Leopold selbst: Er hat die Gläser getauscht. Das Gift war im Gästeglas – und das war für Lotte.",
    "Das Tablett stand von 23:15 bis 23:30 unbeaufsichtigt in der Anrichte (Bruno). Um 23:22 kam Henrik aus der Anrichte – angeblich „Eiswürfel“, aber die Eismaschine ist in der Küche (Joe). Er kam erst um 23:30 in den Wintergarten, ohne Eis (Margot).",
    "Im Bad fehlt keine Tablette – Henrik hat gelogen. Der Blister im Elchpulli ist ein Ärztemuster.",
    "Lotte hat Henrik nie nach der Dosis gefragt – Margot saß den ganzen Abend neben ihm.",
    "Das Motiv: Kapitel 14 über die tote Patientin von 2019 – im Brief bestätigt Leopold, dass er es Charlotte erzählt hat.",
  ],
  herrings: [
    "Lotte ist Charlotte Brandt, war um 23:41 in der Bibliothek und trug den Elchpulli – aber sie war das eigentliche Ziel.",
    "Viktoria wollte die Firma heimlich an HollyCorp verkaufen.",
    "Felix stahl 5.000 € und den Umschlag – und ließ seinen sterbenden Vater allein.",
    "Margot und Henrik haben eine Affäre und wollten Leopold für geschäftsunfähig erklären lassen.",
    "Bruno hat jahrelang Wein verkauft, um seiner kranken Tochter zu helfen.",
    "Joe ist Leopolds Enkel Johannes.",
  ],
  confession: "Henrik – das Wort gehört jetzt dir.",
};

// ---------------------------------------------------------------------------
// Sichten bauen
// ---------------------------------------------------------------------------

export function activeRoleIds(playerCount) {
  return ROLES.filter((r) => !r.optional || playerCount >= 8).map((r) => r.id);
}

export function publicRoleCard(r) {
  return { id: r.id, name: r.name, age: r.age, gender: r.gender, teaser: r.teaser, optional: !!r.optional, publicInfo: r.publicInfo };
}

export function evidenceFor(phase, ingePlayed) {
  const out = [];
  for (let p = 1; p <= Math.min(phase, 3); p++) {
    const items = EVIDENCE[p].filter((e) => !e.npcInge || !ingePlayed).map(({ npcInge, ...e }) => ({ ...e, short: EVIDENCE_SHORT[e.title] }));
    out.push({ phase: p, title: PHASES[p].title, items });
  }
  return out;
}

export function shortName(r) {
  if (r.id === "inge") return "Tante Inge";
  return r.name.replace(/^Dr\. /, "").split(" ")[0];
}
const SHORT = () => Object.fromEntries(ROLES.map((r) => [r.id, shortName(r)]));

export function roundIntro(p, names = SHORT()) {
  const ri = ROUND_INTROS[p];
  if (!ri) return null;
  return { phase: p, read: ri.read.map((t) => fillNames(t, names)), regie: ri.regie.map((t) => fillNames(t, names)) };
}

export function buildPlayerView(roleId, phase, ingePlayed) {
  const r = ROLE_BY_ID[roleId];
  const role = {
    id: r.id,
    name: r.name,
    age: r.age,
    teaser: r.teaser,
    costume: r.costume,
    publicInfo: r.publicInfo,
    speech: SPEECHES[r.id],
    speechPoints: SPEECH_POINTS[r.id],
    style: STYLE[r.id],
  };
  if (phase >= 1) {
    role.secret = r.secret;
    role.secretShort = SECRET_SHORT[r.id];
    role.killer = !!r.killer;
    role.gender = r.gender;
    role.rounds = [];
    for (let p = 1; p <= Math.min(phase, 3); p++) {
      role.rounds.push({ phase: p, title: PHASES[p].title, ...r.rounds[p], say: SCRIPTS[r.id]?.[p] || [], task: TASKS[r.id]?.[p], improv: IMPROV[r.id]?.[p] });
    }
    if (phase >= 4 && r.finale) role.finale = r.finale;
    if (phase >= 4) { role.finalSay = SCRIPTS[r.id]?.[4] || []; role.finalImprov = IMPROV[r.id]?.[4]; }
    if (phase >= 5) { role.confessionSay = SCRIPTS[r.id]?.[5] || []; role.confessionImprov = IMPROV[r.id]?.[5]; }
  }
  return {
    title: TITLE,
    subtitle: SUBTITLE,
    phase,
    phases: PHASES.map(({ id, short, title }) => ({ id, short, title })),
    teaser: TEASER,
    prolog: phase >= 1 ? PROLOG : null,
    intro: phase >= 1 ? roundIntro(Math.min(phase, 5))?.read : null,
    victim: VICTIM,
    rules: RULES,
    improRules: IMPRO_RULES,
    role,
    evidence: evidenceFor(phase, ingePlayed),
    solution: phase >= 5 ? SOLUTION : null,
  };
}
