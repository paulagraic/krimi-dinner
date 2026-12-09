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
  "Heiligabend in der Villa Avenarius, tief eingeschneit im Allgäu. Leopold Engelhardt, der „Weihnachtskönig“ Deutschlands, hat seine Familie zu sich gerufen. Um Mitternacht will er das „wichtigste Geschenk seines Lebens“ auspacken.",
  "Er wird es nicht mehr erleben.",
  "Dresscode: dein hässlichster Weihnachtspulli. Keine Ausnahmen. Auf dem Tisch: Raclette und Tiramisu. Und eine Leiche in der Bibliothek.",
];

export const PROLOG = [
  "Leopold Engelhardt, 79, ist der Weihnachtskönig Deutschlands. 1963 fing er mit einem einzigen Lebkuchenstand auf dem Nürnberger Christkindlesmarkt an. Heute gehört ihm die Engelhardt Weihnachtswelt: Lebkuchen, Christbaumschmuck, 40 Weihnachtsmärkte in ganz Europa. Geschätzter Wert: 900 Millionen Euro.",
  "Jedes Jahr holt er die Familie über die Feiertage in die Villa Avenarius, sein Anwesen im Allgäu. Dieses Jahr hing in der Eingangshalle ein riesiger Adventskalender. 23 Türchen waren offen. Beim Festessen an Heiligabend klopfte Leopold an sein Glas: „Türchen 24 öffne ich um Mitternacht persönlich. Es ist das wichtigste Geschenk meines Lebens. Und nicht jedem von euch wird es gefallen.“",
  "Dazu seine neueste Marotte: Pulli-Wichteln. Jede Person musste einen grauenhaften Weihnachtspulli mitbringen, um 22:00 wurden sie verlost, und den Rest des Abends trug jeder den Pulli eines anderen. Bei der Menge Glühwein weiß heute angeblich niemand mehr, wer welchen hatte.",
  "Um 23:00 zog sich Leopold in die Bibliothek zurück, wie jedes Jahr. Um 00:05 fand ihn Butler Bruno dort: zusammengesunken in seinem Ohrensessel vor dem Kamin. Tot.",
  "Draußen tobt seit Stunden ein Schneesturm. Die Straße ins Tal ist dicht, das Handynetz tot, das Festnetz ausgefallen. Die Polizei kommt frühestens morgen früh mit dem Räumfahrzeug.",
  "Jetzt ist der Abend des ersten Weihnachtsfeiertags. Joe, der Koch, hat trotzdem gekocht: Raclette („Leopold bestand darauf – da muss jeder selbst ran, wie im echten Leben“) und zum Nachtisch sein berühmtes Tiramisu. Ihr sitzt zusammen am Tisch, wieder in euren eigenen Weihnachtspullis, die Pfännchen brutzeln. Eine Person an diesem Tisch ist ein Mörder oder eine Mörderin. Und niemand steht auf, bevor die Wahrheit auf dem Tisch liegt.",
];

export const VICTIM = {
  name: "Leopold Engelhardt",
  age: 79,
  teaser: "Das Opfer. Der Weihnachtskönig.",
  publicInfo: [
    "Gründer der Engelhardt Weihnachtswelt – vom einzelnen Lebkuchenstand 1963 zum 900-Millionen-Imperium mit Lebkuchen, Christbaumschmuck und 40 Weihnachtsmärkten.",
    "Großzügig, launisch, sentimental. Liebt Rituale, Adventskalender und dramatische Ankündigungen. Seit drei Jahren herzkrank, nimmt täglich Digoxin.",
    "Wollte um Mitternacht „Türchen 24“ öffnen – das „wichtigste Geschenk seines Lebens“. Um 00:05 wurde er tot in seiner Bibliothek gefunden.",
  ],
};

export const RULES = [
  "Lies nur dein eigenes Dossier und zeig dein Handy niemandem.",
  "Runde 1 beginnt mit einer Vorstellungsrunde: Jede Person stellt ihre Figur mit „Das wissen alle über dich“ vor.",
  "Du darfst deine Geheimnisse verschweigen, ausweichen und auch flunkern – solange dein Dossier sagt, dass du es noch verbergen darfst. Steht dort „Jetzt musst du es zugeben“, sagst du die Wahrheit.",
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
      "Seit acht Monaten verhandelst du heimlich mit dem US-Konzern HollyCorp aus Ohio. Sie wollen die Engelhardt Weihnachtswelt kaufen – für 900 Millionen Euro. Der Vertrag liegt unterschriftsreif auf deinem Laptop. Dein Vater hätte niemals zugestimmt. Aber er ist 79, und du hältst ihn für einen sentimentalen alten Mann, der die Zahlen nicht mehr versteht.",
      "Am Nachmittag des 24. hat er es herausgefunden. Um 23:20 bist du zu ihm in die Bibliothek, um ihn zu überzeugen. Es ist eskaliert. Seine letzten Worte an dich: „Über meine Leiche verkaufst du mein Lebenswerk! Um Mitternacht erfährt die ganze Familie, was du vorhattest.“",
      "Um 23:28 bist du wütend raus auf die Terrasse. Dort hast du heimlich geraucht (offiziell hast du vor zwölf Jahren aufgehört) und versucht, HollyCorp anzurufen. Kein Netz. Du warst bis etwa 23:55 draußen, allein. Um 00:05 hast du Brunos Schrei gehört.",
      "Du hast deinen Vater nicht getötet. Aber du weißt genau, wie es aussieht.",
    ],
    rounds: {
      1: {
        know: [
          "Dein Alibi ist schwach: allein auf der Terrasse, keine Zeugen.",
          "Die Terrasse liegt direkt vor den Fenstern der Bibliothek. Du hast etwas gesehen – das hebst du dir aber noch auf.",
          "Felix hat den ganzen Abend nervös aufs Handy gestarrt. Er hat Schulden, da bist du sicher: Im Herbst wollte er dich um 50.000 € anpumpen.",
          "Joe, der Koch, ist dir unheimlich. Erst drei Wochen im Haus, und Papa behandelt ihn wie einen Sohn. Warum?",
        ],
        reveal: [
          "Du gibst zu, dass du um 23:20 kurz bei deinem Vater in der Bibliothek warst. „Geschäftliches.“ Mehr musst du noch nicht sagen.",
          "Wo du danach warst, darfst du noch verschweigen (z. B. „Ich brauchte frische Luft.“).",
        ],
        ask: [
          "Felix: Wie viel Geld schuldest du wem?",
          "Joe: Wer bist du eigentlich? Und warum mochte Papa dich so sehr?",
          "Margot: Was steht eigentlich in deinem Ehevertrag?",
        ],
      },
      2: {
        know: [
          "Jetzt fällt es dir wieder ein: Gegen 23:42 hast du von der Terrasse aus durchs Bibliotheksfenster geschaut. Dein Vater stand am Bücherregal. Im Sessel gegenüber saß jemand in einem Weihnachtspulli, mit dem Rücken zu dir – irgendwas Blinkendes war drauf. Die Person hielt etwas Kleines, Schwarzes in der Hand, in Richtung deines Vaters – wie ein Handy. Wer es war, konntest du nicht erkennen.",
          "Du bist sicher: Um 23:42 lebte dein Vater noch und wirkte sogar gut gelaunt.",
        ],
        reveal: [
          "Jetzt musst du es zugeben: den Streit („Über meine Leiche!“) und dass er dich um Mitternacht vor allen bloßstellen wollte.",
          "Gib zu, dass du bis ca. 23:55 auf der Terrasse warst – und erzähl, was du durchs Fenster gesehen hast.",
          "Den HollyCorp-Deal musst du erst zugeben, wenn dich jemand direkt fragt, worum es bei dem Streit ging.",
        ],
        ask: [
          "Wer von euch hatte ein kleines, schwarzes Gerät dabei, das man jemandem entgegenhält?",
          "Wer saß um 23:42 bei Papa in der Bibliothek?",
          "Henrik: Hast du an Papas Medikamenten irgendetwas verändert?",
        ],
      },
      3: {
        know: [
          "Der Inhalt von Türchen 24 betrifft dich direkt. Lies den Brief genau. Wie reagiert die Eiskönigin, wenn ihr Lebenswerk zur Hälfte an Fremde geht?",
        ],
        reveal: [
          "Jetzt kommt alles auf den Tisch: der HollyCorp-Deal, 900 Millionen, der fertige Vertrag.",
          "Du warst es nicht – also hilf, die Zeitleiste zusammenzusetzen: Wer hatte zwischen 23:35 und 23:48 die Gelegenheit, etwas in die Karaffe zu tun?",
        ],
        ask: ["Wem gehört das Diktiergerät?", "Wer an diesem Tisch heißt eigentlich Charlotte?"],
      },
    },
  },

  {
    id: "felix",
    name: "Felix Engelhardt",
    age: 34,
    gender: "m",
    teaser: "Der jüngste Sohn. DJ, Influencer, Gründer gescheiterter Start-ups. Immer gut gelaunt – meistens.",
    costume:
      "Sonnenbrille (auch drinnen, auch nachts!), Goldkette, Bauchtasche, Sneaker. Der Weihnachtspulli darf gern zu eng sein.",
    publicInfo: [
      "Felix Engelhardt, 34, alias „DJ Felix Navidad“. 41.000 Follower, davon geschätzt 30.000 echt. Seine Start-ups: Glühwein-NFTs, der Energydrink „Lebkuchen Rush“ und eine Dating-App für Weihnachtsmarkt-Singles. Alle pleite.",
      "Er ist der Liebling von Tante Inge und das Sorgenkind aller anderen. Seine Sonnenbrille nimmt er praktisch nie ab.",
    ],
    secret: [
      "Du hast 180.000 € Schulden. Nicht bei einer Bank, sondern bei Gerd „dem Schlitten“ Brunner, einem sehr unfreundlichen Geschäftsmann aus München. Frist: 31. Dezember.",
      "Am Nachmittag des 24. hast du deinen Vater um das Geld gebeten. Er hat abgelehnt: „Du bekommst keinen Cent mehr, bis du einmal im Leben richtig arbeitest.“",
      "Also hattest du einen Plan: Du kennst den Code des Tresors in der Bibliothek – 0703, der Geburtstag deiner verstorbenen Mutter Elisabeth. Um 23:50 bist du in die Bibliothek geschlichen. Dein Vater saß im Ohrensessel, die Augen zu. Du dachtest, er schläft – nach dem Punsch schläft er immer ein.",
      "Im Tresor lagen 5.000 € in bar und ein dicker, mit rotem Wachs versiegelter Umschlag: „Türchen 24“. Du hast beides genommen. Dein Gedanke: Was auch immer da drinsteht – damit kann ich verhandeln.",
      "Dann das Schlimmste: Als du am Sessel vorbeigingst, öffnete dein Vater halb die Augen und krächzte: „Fe… lix…“. Du bist in Panik weggerannt. Dabei bist du auf etwas Kleines am Boden getreten und hast es unter den Sessel gekickt. Erst als Bruno um 00:05 schrie, hast du verstanden: Er lag im Sterben. Und du bist weggelaufen.",
      "Den Umschlag hast du nicht geöffnet. Er steckt in deiner DJ-Tasche, zusammen mit dem Geld.",
      "Du hast deinen Vater nicht getötet. Aber du wirst dir nie verzeihen, dass du ihm nicht geholfen hast.",
    ],
    rounds: {
      1: {
        know: [
          "Als du um 23:50 in der Bibliothek warst, standen auf dem Beistelltisch die Karaffe Punsch und zwei Gläser: eines leer, eines voll. Dein Vater hatte also schon getrunken.",
          "Tante Inge geistert nachts gern durch die Eingangshalle und schaut sich den Adventskalender an. Hat sie dich gesehen?",
          "Margot und Dr. Lux treffen sich auffällig oft „zufällig“ im Wintergarten.",
        ],
        reveal: [
          "Noch nichts! Wenn jemand fragt: Du warst in deinem Zimmer und hast „an einem neuen Track gearbeitet“ – Kopfhörer auf, nichts gehört.",
        ],
        ask: [
          "Viktoria: Worüber hast du um 23:20 mit Papa gestritten?",
          "Margot: Was genau machst du so oft mit Dr. Lux im Wintergarten?",
          "Joe: Du hast den Punsch gekocht. Was war da alles drin?",
        ],
      },
      2: {
        know: [
          "Die Wahrheit kommt raus. Spätestens wenn jemand den Tresor öffnet, ist klar, dass jemand drin war.",
        ],
        reveal: [
          "Jetzt musst du es zugeben: Du warst um 23:50 in der Bibliothek. Dein Vater lebte noch – er hat „Fe… lix…“ gekrächzt – und du bist weggerannt. (Das ist der Moment, in dem dich alle hassen. Spiel ihn!)",
          "Gib die 5.000 € zu und deine Schulden bei Gerd dem Schlitten.",
          "Den versiegelten Umschlag verschweigst du noch – du hast Angst vor dem, was drinsteht.",
        ],
        ask: [
          "Wer war vor mir in der Bibliothek? Papa hatte um 23:50 schon getrunken!",
          "Ich bin auf der Flucht auf etwas Kleines am Boden getreten. Hat jemand etwas verloren?",
        ],
      },
      3: {
        know: [
          "Es geht nicht mehr anders. Hol den Umschlag „Türchen 24“ aus deiner Tasche und leg ihn auf den Tisch. Lass jemand anderen den Brief (Beweisstück „Türchen 24“) laut vorlesen.",
        ],
        reveal: [
          "Gib zu, dass du den Umschlag aus dem Tresor genommen hast – ungeöffnet, Siegel intakt.",
          "Erzähl noch einmal genau: Du hast etwas Kleines unter den Sessel gekickt.",
        ],
        ask: ["Wem gehört das Diktiergerät?", "Wer ist Emil Brandt – und wer ist Charlotte?"],
      },
    },
  },

  {
    id: "margot",
    name: "Margot Engelhardt",
    age: 47,
    gender: "w",
    teaser: "Leopolds zweite Ehefrau. Ehemalige Eiskunstläuferin. Glamour mit messerscharfem Blick.",
    costume:
      "Glitzer, Pailletten, (Kunst-)Pelz, große Ohrringe. Dein Weihnachtspulli ist natürlich mit Strass aufgepimpt.",
    publicInfo: [
      "Margot Engelhardt, 47, gewann 1998 Bronze bei der Eiskunstlauf-EM. Seit sechs Jahren ist sie mit dem 32 Jahre älteren Leopold verheiratet. Die Familie nennt sie hinter ihrem Rücken „die Pirouette“ – weil sie sich immer dahin dreht, wo das Geld ist.",
      "Es gibt einen Ehevertrag. Was genau drinsteht, wissen nur sie und Leopold.",
    ],
    secret: [
      "Der Ehevertrag ist brutal: Bei einer Scheidung bekommst du nichts. Im Todesfall laut aktuellem Testament: ein Wohnrecht in der Villa – mehr nicht.",
      "Seit einem Jahr hast du eine Affäre mit Dr. Henrik Lux, Leopolds Hausarzt und Golfpartner. Ihr seid ehrlich verliebt.",
      "Im November hat Leopold angedeutet: „An Heiligabend wird abgerechnet. Mit allen.“ Du hattest Panik, dass er von der Affäre weiß und dich ganz rausschmeißt.",
      "Also hast du Henrik überredet, ein ärztliches Gutachten vorzubereiten: Leopold sei „nicht mehr voll geschäftsfähig“, beginnende Demenz. Damit hätte man ein neues Testament anfechten können. Du hast Henrik 50.000 € dafür versprochen – er braucht das Geld.",
      "Von 23:30 bis 00:05 warst du mit Henrik im Wintergarten. Ihr habt am Gutachten gearbeitet und euch gestritten, weil Henrik kalte Füße bekam. Er hat den Entwurf zerrissen und in den Papierkorb geworfen.",
      "Eure offizielle Version: Ihr habt zusammen Geschenke eingepackt.",
      "Du hast Leopold nicht getötet. Du wolltest sein Geld, nicht seinen Tod.",
    ],
    rounds: {
      1: {
        know: [
          "Am Nachmittag des 24. hast du gesehen, wie Lotte, die Biografin, allein aus Leopolds Privatbad kam. Sie sagte, sie habe „das alte Fotoalbum“ gesucht. Im Bad?",
          "Leopold nahm seine Herztabletten jeden Morgen selbst aus der Packung im Badezimmerschrank. Das wusste jeder im Haus.",
          "Viktoria und Leopold hatten Streit – das ganze Haus hat es gehört.",
        ],
        reveal: ["Dein Alibi: 23:30 bis 00:05 mit Henrik im Wintergarten, Geschenke einpacken. Mehr nicht."],
        ask: [
          "Viktoria: Was wollte dein Vater um Mitternacht über dich erzählen?",
          "Felix: Wo warst du gegen Mitternacht? Du wirkst nervös.",
          "Bruno: Wer war gestern Abend alles in der Bibliothek?",
        ],
      },
      2: {
        know: ["Der zerrissene Gutachten-Entwurf aus dem Wintergarten ist aufgetaucht (siehe Beweise). Jetzt wird es eng."],
        reveal: [
          "Jetzt musst du es zugeben: Du und Henrik habt eine Affäre.",
          "Erzähl, dass du Lotte am Nachmittag des 24. allein aus Leopolds Privatbad hast kommen sehen – dort, wo seine Tabletten liegen.",
          "Das Gutachten darfst du noch herunterspielen („Das war Henriks Idee, nicht meine!“).",
        ],
        ask: ["Lotte: Was hast du in Leopolds Bad gesucht?", "Wer wusste, wo Leopolds Tabletten liegen?"],
      },
      3: {
        know: ["Lies „Türchen 24“ genau. Leopold wusste mehr, als ihr alle dachtet – auch über dich."],
        reveal: ["Gib alles zu: das Gutachten, die 50.000 € für Henrik, deine Angst ums Erbe."],
        ask: ["Wer an diesem Tisch heißt eigentlich Charlotte?"],
      },
    },
  },

  {
    id: "henrik",
    name: "Dr. Henrik Lux",
    age: 55,
    gender: "m",
    teaser: "Leopolds Hausarzt und Golfpartner seit 15 Jahren. Charmant und korrekt – nach außen.",
    costume:
      "Tweed-Sakko oder Weste, Lesebrille (auf der Nase oder an einer Kette), Arzttasche oder Stethoskop. Darunter der Weihnachtspulli.",
    publicInfo: [
      "Dr. med. Henrik Lux, 55, ist seit 15 Jahren Leopolds Hausarzt – und sein Golfpartner, der ihn immer gewinnen lässt.",
      "Er hat Leopold vor drei Jahren das Herzmedikament Digoxin verschrieben. Er ist der Einzige im Haus mit medizinischem Wissen und hat letzte Nacht den Tod festgestellt.",
    ],
    secret: [
      "Deine Privatklinik am Tegernsee ist pleite. Du hast 300.000 € Schulden, die Bank sitzt dir im Nacken.",
      "Seit einem Jahr hast du eine Affäre mit Margot. Du liebst sie wirklich.",
      "Margot hat dich überredet, ein Gutachten zu schreiben: Leopold sei „nicht mehr voll geschäftsfähig“. Dafür sollte es 50.000 € geben. Medizinisch ist das Unsinn – Leopold war klarer im Kopf als ihr alle zusammen.",
      "Von 23:30 bis 00:05 warst du mit Margot im Wintergarten. Du hast den Entwurf geschrieben, dann kalte Füße bekommen, ihn zerrissen und in den Papierkorb geworfen. Offizielle Version: Geschenke einpacken.",
      "Du hast Leopold nicht getötet. Aber du hast ihn verraten. Und als sein Arzt weißt du: Du wirst als Erster verdächtigt.",
    ],
    rounds: {
      1: {
        know: [
          "Für dich ist klar: Leopold ist an einer massiven Überdosis Digoxin gestorben. Lies das Beweisstück „Ärztlicher Befund“ laut vor – es ist dein Befund.",
          "Todeszeitpunkt: zwischen 23:45 und 00:00. In dieser Dosis wirkt es innerhalb von Minuten.",
          "Im Badezimmerschrank fehlt ein ganzer Blister mit 14 Tabletten. Am Morgen des 24. war er noch da – du hast die Packung bei deiner Untersuchung selbst nachgezählt.",
        ],
        reveal: ["Lies den Befund vor. Dein Alibi: mit Margot im Wintergarten, Geschenke einpacken."],
        ask: [
          "Wer war gestern Nachmittag in Leopolds Privaträumen?",
          "Joe: Wer kam an den Punsch, nachdem du ihn gekocht hattest?",
          "Bruno: Wann genau haben Sie den Punsch in die Bibliothek gebracht?",
        ],
      },
      2: {
        know: [
          "Dir fällt etwas ein: Beim Festessen an Heiligabend hat Lotte dich ganz beiläufig gefragt: „Wie gefährlich sind eigentlich Leopolds Herztabletten? Wie viele bräuchte man, damit es kritisch wird? Für das Kapitel über seine Gesundheit.“ Du hast es ihr erklärt: etwa zehn bis fünfzehn Stück.",
        ],
        reveal: ["Jetzt musst du es zugeben: die Affäre mit Margot.", "Erzähl von Lottes Frage beim Festessen."],
        ask: ["Lotte: Warum wolltest du so genau wissen, wie viele Tabletten tödlich sind?"],
      },
      3: {
        know: ["Leopold hat in „Türchen 24“ auch etwas über dich geschrieben. Ertrag es mit Würde."],
        reveal: [
          "Gib alles zu: das Gutachten, deine Schulden, die 50.000 €.",
          "Bestätige medizinisch: Das Gift kam erst in den Punsch, nachdem Bruno ihn um 23:15 probiert hatte – sonst wäre Bruno jetzt auch tot.",
        ],
        ask: ["Wer hatte zwischen 23:35 und 23:48 die Gelegenheit, etwas in die Karaffe zu tun?"],
      },
    },
  },

  {
    id: "bruno",
    name: "Bruno Kowalski",
    age: 63,
    gender: "m",
    teaser: "Butler und Hausverwalter seit 31 Jahren. Weiß alles. Sagt wenig.",
    costume:
      "Weste, Fliege, weiße Handschuhe, ein Geschirrtuch über dem Arm. Weihnachtspulli unter der Weste. Unbewegte Miene.",
    publicInfo: [
      "Bruno Kowalski, 63, dient seit 31 Jahren im Haus Engelhardt. Er hat Viktoria und Felix aufwachsen sehen und kennt jeden Winkel der Villa – und jedes Geheimnis der Familie.",
      "Er hat Leopold um 00:05 tot aufgefunden. Natürlich sagen alle: „Der Butler war’s.“ Bruno findet das nicht witzig.",
    ],
    secret: [
      "Seit vier Jahren verkaufst du heimlich Flaschen aus Leopolds Weinkeller – vor allem den Château Margaux 1982, 800 € pro Flasche. Das Geld ging an die Krebsbehandlung deiner Tochter Kasia in einer Privatklinik. Es geht ihr inzwischen besser.",
      "Letzte Woche hat Leopold dich im Keller abgefangen: „Ich weiß Bescheid, Bruno. Wir reden nach Weihnachten.“ Seitdem schläfst du nicht. Du fürchtest, dass er dich um Mitternacht vor allen bloßstellt – oder anzeigt.",
      "Du hast Leopold nicht getötet. Er war für dich so etwas wie Familie.",
    ],
    rounds: {
      1: {
        know: [
          "Um 23:15 hast du in der Küche den Punsch aus Joes Topf in die Kristallkaraffe gefüllt. Wie jedes Jahr hast du probiert – Tradition, der Butler kostet vor. Er war einwandfrei. Du lebst.",
          "Um 23:30 hast du die Karaffe und – wie jedes Jahr – ZWEI Gläser in die Bibliothek gebracht. Warum zwei, hat Leopold dir in 31 Jahren nie verraten. Er trinkt immer kurz vor Mitternacht allein einen Punsch.",
          "Um 23:20 hast du im Flur laute Stimmen aus der Bibliothek gehört: Leopold und Viktoria. Er brüllte: „Über meine Leiche!“",
          "Um 23:38 hast du Joe aus der Bibliothek kommen sehen – mit Tränen in den Augen und einem Lächeln.",
          "Von 23:40 bis 00:05 hast du in der Anrichte Silber poliert. Allein. Um 00:05 wolltest du Leopold zur Bescherung holen und hast ihn tot gefunden.",
        ],
        reveal: [
          "Beruhige alle: Das heutige Raclette ist giftfrei. Du hast jede Käsescheibe persönlich vorgekostet.",
          "Erzähl alles über den Punsch, die zwei Gläser, den Streit mit Viktoria und Joe um 23:38. Du bist ein ehrlicher Zeuge – nur der Weinkeller bleibt dein Geheimnis.",
        ],
        ask: ["Viktoria: Was meinte Ihr Vater mit „Über meine Leiche“?", "Joe: Warum hatten Sie Tränen in den Augen?"],
      },
      2: {
        know: [
          "Als du am 22. die Koffer der Gäste ausgepackt hast, ist dir in Lottes Handtasche ihr Personalausweis aufgefallen. Der Name darauf: Charlotte Brandt. Nicht Sonnenschein. Du dachtest, das sei ein Künstlername. Es ging dich nichts an.",
        ],
        reveal: ["Erzähl vom Personalausweis: Lotte heißt eigentlich Charlotte Brandt.", "Den Weinkeller musst du noch nicht zugeben."],
        ask: ["Lotte: Warum benutzen Sie einen falschen Namen?", "Sagt irgendjemandem der Name Brandt etwas?"],
      },
      3: {
        know: [
          "Beim Pulli-Wichteln um 22:00 hast du die Lose gezogen und – ordentlich wie du bist – auf einem Zettel notiert, wer welchen Pulli bekommen hat. Der Zettel steckt noch in deiner Weste. Darauf steht: „Blinkender Elch (Leopolds Beitrag) → Frau Sonnenschein.“",
        ],
        reveal: [
          "Jetzt musst du es zugeben: der Weinkeller, Kasia, Leopolds Satz „Ich weiß Bescheid“.",
          "Und zieh deinen Zettel von der Pulli-Verlosung aus der Weste: Den blinkenden Elch hat Lotte gezogen. (Denk an den Fund in der Wäschekammer!)",
        ],
        ask: ["Lotte, welchen Wichtelpulli hatten Sie gestern Abend an?"],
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
      "Joe Winter, 29, wurde Anfang Dezember als Privatkoch für die Feiertage engagiert. Er hat in Turin und Zermatt gekocht und macht ein Tiramisu, für das man töten könnte. (Schlechte Wortwahl, findet er inzwischen.)",
      "Leopold hat ihn vom ersten Tag an behandelt wie einen alten Freund. Die Familie findet das… verdächtig. Und: Joe hat letzte Nacht den Punsch gekocht.",
    ],
    secret: [
      "Du heißt eigentlich Johannes Winter, und deine Mutter war Clara Engelhardt, Leopolds mittlere Tochter. Sie hat vor 30 Jahren mit der Familie gebrochen, den Namen deines Vaters angenommen und nie wieder ein Wort über die Engelhardts verloren. Vor zwei Jahren ist sie gestorben.",
      "Du hast den Job angenommen, um deinen Großvater kennenzulernen. Nicht wegen des Geldes – du wolltest wissen, wer er ist.",
      "Um 23:35 hast du ihm einen Teller Lebkuchen in die Bibliothek gebracht. Er hat dich lange angesehen und gesagt: „Ich weiß, wer du bist, Junge. Du hast Claras Lachen. Um Mitternacht erfährt es jeder.“ Dann hat er dich umarmt. Um 23:38 bist du gegangen, mit Tränen in den Augen.",
      "Du hast deinen Großvater nicht getötet. Du hattest ihn gerade erst gefunden.",
    ],
    rounds: {
      1: {
        know: [
          "Den Punsch hast du um 22:30 gekocht: Rotwein, brauner Rum, Orangen, Zimt, Nelken und ein Löffel von deinem Lebkuchengewürz. Den Topf hast du in der Küche stehen lassen; Bruno hat ihn später in die Karaffe gefüllt.",
          "Um 23:35 war die Karaffe in der Bibliothek noch voll, beide Gläser leer. Leopold hatte noch nichts getrunken.",
        ],
        reveal: [
          "Du darfst sagen, dass du um 23:35 Lebkuchen in die Bibliothek gebracht hast und Leopold bester Laune war.",
          "Wer du wirklich bist, verschweigst du noch.",
        ],
        ask: [
          "Bruno: Wann haben Sie den Punsch aus meiner Küche geholt?",
          "Felix: Warum trägst du nachts eine Sonnenbrille?",
          "Lotte: Du hast Leopold wochenlang interviewt. Was wolltest du wirklich von ihm?",
        ],
      },
      2: {
        know: [
          "Dir fällt wieder ein: Als du um 23:35 kamst, hat Leopold dich gebeten, dich zu beeilen: „Ich erwarte gleich noch Besuch. Die letzte Interviewstunde.“",
          "Und auf dem Rückweg in die Küche, um 23:39, kam dir auf der Treppe Lotte entgegen – mit Notizbuch, Richtung Bibliothek.",
        ],
        reveal: ["Erzähl von Leopolds „letzter Interviewstunde“ und dass du Lotte um 23:39 auf der Treppe gesehen hast."],
        ask: ["Lotte: Du sagst, du warst in deinem Zimmer. Ich habe dich auf der Treppe gesehen. Wohin wolltest du?"],
      },
      3: {
        know: [
          "In „Türchen 24“ steht die Wahrheit über dich.",
          "Bevor das Tiramisu serviert wird: Probier demonstrativ zuerst selbst einen Löffel. Nach gestern Nacht traut dir hier niemand mehr.",
        ],
        reveal: ["Jetzt musst du es zugeben: Du bist Johannes, Claras Sohn – Leopolds Enkel. Erzähl, was er dir um 23:35 gesagt hat."],
        ask: ["Leopold hat zu mir gesagt: „Ich weiß, wer du bist.“ Zu wem hat er das in dieser Nacht noch gesagt?"],
      },
    },
  },

  {
    id: "lotte",
    name: "Lotte Sonnenschein",
    age: 38,
    gender: "w",
    killer: true,
    teaser: "Die Biografin. Schreibt seit zwei Monaten Leopolds Memoiren. Neugierig, charmant, immer mit Notizbuch.",
    costume: "Brille (unbedingt!), Notizbuch, Stift hinterm Ohr, Strickjacke. Darunter der Weihnachtspulli.",
    publicInfo: [
      "Lotte Sonnenschein, 38, Ghostwriterin. Sie lebt seit Oktober in der Villa und schreibt Leopolds Autobiografie „Der Weihnachtskönig“. Sie hat stundenlange Interviews mit ihm geführt und zeichnet jedes Gespräch auf.",
      "Über Leopolds Leben weiß sie vermutlich mehr als seine eigenen Kinder.",
    ],
    secret: [
      "DU BIST DIE MÖRDERIN. Du darfst – und musst – lügen, bis zum Schluss. Niemand darf es herausfinden.",
      "Dein echter Name ist Charlotte Brandt. Dein Großvater Emil Brandt hat 1963 zusammen mit Leopold den ersten Lebkuchenstand auf dem Nürnberger Christkindlesmarkt aufgebaut. Das Rezept für die berühmten Engelhardt-Elisenlebkuchen stammte von Emils Großmutter.",
      "1965 hat Leopold die Firma heimlich allein eintragen lassen. Emil bekam nichts. Er fing an zu trinken und starb 1979 verarmt. Dein Vater wuchs in Armut auf. Du bist mit einem einzigen Satz groß geworden: „Engelhardt hat uns alles gestohlen.“",
      "Als Lotte Sonnenschein hast du dich als Biografin beworben. Dein Ziel: Beweise für eine Klage. Im Archiv der Villa hast du sie gefunden – den handgeschriebenen Partnerschaftsvertrag von 1963. Er liegt in deinem Koffer.",
      "In den Interviews hat Leopold dir von seinem Ritual erzählt: Jedes Jahr kurz vor Mitternacht trinkt er allein einen Punsch und schenkt ein zweites Glas ein, „für einen alten Freund, dem ich etwas schulde“. Du wusstest sofort, wer gemeint war. Dass er sich jedes Jahr mit einem Glas Punsch freikaufen wollte, hat dich rasend gemacht.",
      "Am Nachmittag des 24. sagte er zu dir: „Kommen Sie heute um 23:40 in die Bibliothek. Für das letzte Kapitel.“ Sein Blick war seltsam. Du warst sicher: Er hat dich durchschaut. Er wird dich anzeigen, vor allen bloßstellen und deine Klage zerstören.",
      "Also hast du am Nachmittag aus seinem Badezimmerschrank einen Blister Digoxin genommen (14 Tabletten) und sie in deinem Zimmer zu Pulver zerdrückt. Beim Festessen hast du Dr. Lux „fürs Buch“ gefragt, wie viele Tabletten gefährlich wären.",
      "Um 23:41 warst du in der Bibliothek, das Diktiergerät lief. Leopold sagte: „Setzen Sie sich, Charlotte. Ich weiß, wer Sie sind.“ Dir wurde eiskalt. Dann noch: „Um Mitternacht bringe ich alles in Ordnung.“ Er ging zum Regal, um ein altes Fotoalbum zu holen. In diesem Moment hast du das Pulver in die Karaffe geschüttet. Dabei ist Punsch auf deinen Ärmel gespritzt.",
      "Um 23:47 bist du gegangen. In der Tür hast du gesehen, wie er sich ein Glas einschenkte. Dein Diktiergerät hast du in der Panik verloren – du weißt nicht, wo.",
      "Beim Pulli-Wichteln hattest du ausgerechnet Leopolds Beitrag gezogen: den blinkenden Elch mit LED-Nase. In der Nacht hast du den leeren Blister in die Tasche gesteckt und den Pulli ganz unten in den Wäschekorb gestopft. Heute trägst du wieder deinen eigenen. Wenn jemand fragt, welchen Wichtelpulli du hattest: „Den mit dem Schneemann, glaube ich?“",
    ],
    rounds: {
      1: {
        know: [
          "Deine offizielle Version: Du warst ab 23:00 in deinem Zimmer und hast Interviews abgetippt. Allein. Bleib dabei, solange es geht.",
          "Lenk ab! Gute Verdächtige: Joe hat den Punsch gekocht. Dr. Lux hat das Medikament verschrieben. Viktoria hatte Streit mit Leopold. Felix ist pleite.",
          "Spiel die neugierige Biografin: Stell allen Fragen, mach dir Notizen, sei hilfsbereit.",
        ],
        reveal: ["Nichts. Gar nichts."],
        ask: [
          "Viktoria: Worum ging es bei dem Streit mit deinem Vater?",
          "Joe: Was genau war in dem Punsch?",
          "Henrik: Du hast die Tabletten verschrieben. Wer kam sonst noch an sie ran?",
        ],
      },
      2: {
        know: [
          "Es wird eng. Joe hat dich vielleicht auf der Treppe gesehen, Dr. Lux erinnert sich vielleicht an deine Frage, Bruno kennt vielleicht deinen echten Namen.",
          "Mögliche Ausreden: Auf der Treppe? „Ich wollte mir Tee aus der Küche holen.“ Die Tablettenfrage? „Fürs Buch, Kapitel Gesundheit – ganz normal bei einer Biografie.“ Der Name Brandt? „Sonnenschein ist mein Autorenname. Brandt klingt nicht nach Bestseller.“ Das Bad? „Ich habe das Fotoalbum gesucht, Leopold hat oft Sachen verlegt.“ Der Elchpulli? „Bei dem Glühwein? Ich weiß nicht mal mehr, wie ich ins Bett gekommen bin.“",
          "Wenn jemand von einer Person mit Brille spricht: Erinnere daran, dass Felix seine Sonnenbrille nie abnimmt und Henrik eine Lesebrille trägt.",
          "Der zerrissene Gutachten-Entwurf ist ein Geschenk für dich: Lenk den Verdacht auf Margot und Henrik!",
        ],
        reveal: [
          "Nichts zugeben. Wenn es gar nicht anders geht, gib zu, dass du Leopold kurz besucht hast – „für ein Interview, und er hat noch gelebt, als ich ging, er war bester Laune“. (Das stimmt sogar.)",
        ],
        ask: [
          "Felix, du warst also um 23:50 in der Bibliothek und hast deinen sterbenden Vater liegen lassen?",
          "Margot, Henrik: Warum wolltet ihr Leopold für unzurechnungsfähig erklären lassen?",
        ],
      },
      3: {
        know: [
          "Jetzt kommt „Türchen 24“ auf den Tisch. Lies genau. Das hier ist der schlimmste Moment deines Lebens: Leopold wollte euch – dir – die Hälfte von allem zurückgeben. Er wusste, wer du bist, und er war froh darüber. Du hast den Mann getötet, der alles wiedergutmachen wollte.",
          "Und dein Diktiergerät ist aufgetaucht.",
        ],
        reveal: [
          "Du darfst weiter lügen. Behaupte, jemand hätte dir das Diktiergerät gestohlen. Oder dass Leopold noch lebte, als du gingst (stimmt ja!).",
          "Spiel deine Reaktion auf den Brief: Schock? Tränen? Die anderen werden dich genau beobachten.",
        ],
        ask: ["Felix war nach mir da. Felix hatte Geldnot. Felix hat den Umschlag gestohlen – warum nicht auch Leopolds Leben?"],
      },
    },
    finale: [
      "Bei der Abstimmung: Stimm ruhig für jemand anderen.",
      "Nach der Auflösung: Wenn du magst, steh auf und halte dein Geständnis. Vorschlag für den letzten Satz: „Mein Großvater hat sechzig Jahre auf eine Entschuldigung gewartet. Ich habe zwanzig Minuten zu wenig gewartet.“",
    ],
  },

  {
    id: "inge",
    name: "Tante Inge Engelhardt",
    age: 84,
    gender: "w",
    optional: true,
    teaser: "Leopolds ältere Schwester. Angeblich ein bisschen tüdelig. Angeblich.",
    costume:
      "Schal, Hut oder Haarnetz, Gehstock, Strickzeug und eine Handtasche, die niemand öffnen darf. Weihnachtspulli, selbstverständlich.",
    publicInfo: [
      "Ingeborg „Tante Inge“ Engelhardt, 84, ist Leopolds ältere Schwester. Sie lebt im Ostflügel der Villa, spricht manchmal mit ihrem Kater Lametta (gestorben 1994) und hält die halbe Familie für Kleinkinder.",
      "Alle halten sie für etwas verwirrt. Darum reden in ihrer Gegenwart alle ganz offen.",
    ],
    secret: [
      "Du bist überhaupt nicht verwirrt. Du spielst das seit Jahren, weil man so am meisten erfährt. Du bist die schärfste Beobachterin im ganzen Haus. (Und du bist NICHT die Täterin.)",
      "1963 warst du in Emil Brandt verliebt, Leos besten Freund und Partner beim ersten Lebkuchenstand. Das Lebkuchenrezept war von Emils Großmutter. 1965 hat Leo Emil aus der Firma gedrängt. Du hast deinem Bruder das nie ganz verziehen. Emil ist 1979 verarmt gestorben.",
      "Du hast es nie jemandem erzählt. Leo und du habt nie wieder darüber gesprochen.",
      "In der Nacht warst du, wie jede Nacht, in der Eingangshalle, um den Adventskalender anzuschauen. Du hast Dinge gesehen. Du erzählst sie auf deine Weise – wirr klingend, aber jedes Wort ist wahr.",
    ],
    rounds: {
      1: {
        know: [
          "Rede wirr, aber mit Wahrheit drin. Sag zum Beispiel: „Emil hätte das Raclette auch gemocht. Er hat immer den ganzen Käse genommen.“ Wenn jemand fragt, wer Emil ist: „Ach Kinder, das war vor eurer Zeit.“",
          "Du hast den Zettel auf dem Beistelltisch gesehen („Für E. – endlich.“). Du weißt genau, wer E. ist. Sag es noch nicht.",
        ],
        reveal: ["Noch nichts Konkretes. Sei rätselhaft."],
        ask: ["„Wer von euch hat mir letzte Nacht nicht Gute Nacht gesagt?“", "Frag Lotte, warum sie dir so bekannt vorkommt."],
      },
      2: {
        know: [
          "Um 23:47 hast du in der Halle gesehen, wie das „Christkind“ aus der Bibliothek kam: eilig, in einem Pulli, auf dem ein Elch blinkte, mit einer Brille auf der Nase. Mehr konntest du im Halbdunkel nicht erkennen.",
        ],
        reveal: [
          "Erzähl vom Christkind mit Brille, in deinen Worten: „Das Christkind kam früh dieses Jahr. Um Viertel vor zwölf, aus der Bibliothek. Es hatte eine Brille auf. Und es hatte es sehr eilig.“",
        ],
        ask: ["„Seit wann tragen Christkinder Brillen?“"],
      },
      3: {
        know: [
          "Um 23:52 hast du den „kleinen Felix“ aus der Bibliothek rennen sehen, einen Umschlag unterm Pulli – „wie damals, als er die Plätzchen geklaut hat“.",
          "Und heute Abend ist dir klar geworden, warum Lotte dir so bekannt vorkommt: Sie hat Emils Augen.",
        ],
        reveal: [
          "Erzähl von Felix und dem Umschlag (falls er es nicht schon selbst getan hat).",
          "Erzähl die Geschichte von Emil Brandt und dem Rezept – und sag zu Lotte: „Du hast Emils Augen, Kind.“",
          "Ergänze: Die Brille des Christkinds war keine dunkle Sonnenbrille wie Felix’ albernes Ding. Eine richtige Brille.",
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
        "Leopold sitzt im Ohrensessel vor dem heruntergebrannten Kamin. Auf dem Beistelltisch: die Kristallkaraffe mit Punsch, noch zu drei Vierteln voll. Zwei Gläser – eines leer, eines randvoll und unberührt. Ein Teller Lebkuchen, zwei Stück fehlen.",
        "Daneben ein Zettel in Leopolds Handschrift: „Für E. – endlich.“",
        "Der Wandtresor hinter dem Gemälde „Winterlandschaft“ ist verschlossen. Den Code kennt angeblich niemand.",
      ],
    },
    {
      title: "Ärztlicher Befund (Dr. Henrik Lux)",
      text: [
        "Todesursache: akute Digitalis-Vergiftung (Digoxin), sehr wahrscheinlich mit dem Punsch eingenommen. Todeszeitpunkt: zwischen 23:45 und 00:00 Uhr.",
        "Im Badezimmerschrank des Opfers fehlt ein kompletter Blister mit 14 Tabletten Digoxin. Ein Versehen ist ausgeschlossen.",
        "Achtung: Niemand trinkt aus dieser Karaffe!",
      ],
    },
    {
      title: "Die Zeitleiste – was alle wissen",
      text: [
        "20:00 – Festessen an Heiligabend.",
        "ca. 22:30 – Leopold kündigt „Türchen 24“ für Mitternacht an.",
        "23:00 – Leopold zieht sich in die Bibliothek zurück, wie jedes Jahr.",
        "00:05 – Bruno findet ihn tot.",
        "Türchen 24 am großen Adventskalender ist leer. Darin nur ein Kärtchen: „Der Inhalt liegt im Tresor.“",
      ],
    },
    {
      title: "Tante Inge (oben, mit ihrem Strickzeug)",
      npcInge: true,
      text: [
        "„Emil hätte das Raclette auch gemocht. Er hat immer den ganzen Käse genommen.“",
        "Auf die Frage, wer Emil ist: „Ach Kinder. Das war vor eurer Zeit.“",
      ],
    },
  ],
  2: [
    {
      title: "Fund in der Wäschekammer",
      text: [
        "Ganz unten im Wäschekorb: Leopolds Beitrag zum Pulli-Wichteln – der Pulli mit dem blinkenden Elch. Die LED-Nase blinkt noch. Wer hat ihn gestern bei der Verlosung gezogen? Bei der Menge Glühwein will sich niemand erinnern.",
        "Am rechten Ärmel: dunkle Punschflecken. In der Tasche: ein leerer Blister Digoxin – 14 Mulden, alle eingedrückt.",
      ],
    },
    {
      title: "Der Tresor",
      text: [
        "Viktoria probiert den Geburtstag ihrer verstorbenen Mutter Elisabeth – 0703. Der Tresor geht auf.",
        "Er ist fast leer. Kein Bargeld (laut Bruno lagen dort immer ein paar Tausend Euro), kein Umschlag. Im Staub des Bodens: ein sauberes Rechteck, wo bis vor Kurzem ein großer Umschlag lag.",
        "Nur ein altes Schwarzweißfoto ist noch da: zwei junge Männer vor einem Lebkuchenstand, Christkindlesmarkt Nürnberg. Auf der Rückseite: „Leo & Emil, 1963. Partner für immer.“",
      ],
    },
    {
      title: "Zerrissenes Papier im Wintergarten",
      text: [
        "Im Papierkorb des Wintergartens: Schnipsel eines Briefbogens mit Praxisstempel „Dr. med. H. Lux“.",
        "Zusammengesetzt: „Ärztliches Gutachten … Patient: L. Engelhardt … nicht mehr voll geschäftsfähig … beginnende Demenz …“ Nicht unterschrieben. Datum: 24. Dezember.",
      ],
    },
    {
      title: "Tante Inge erinnert sich",
      npcInge: true,
      text: [
        "„Das Christkind kam früh dieses Jahr. Um Viertel vor zwölf, aus der Bibliothek. Mit einem blinkenden Elch auf dem Bauch und einer Brille auf der Nase. Und es hatte es sehr eilig.“",
      ],
    },
  ],
  3: [
    {
      title: "Türchen 24 – Leopolds Brief",
      highlight: true,
      text: [
        "(Felix legt den versiegelten Umschlag auf den Tisch. Jemand liest vor.)",
        "„Meine lieben Kinder, meine liebe Familie,",
        "heute ist das letzte Türchen dran. Und ich muss etwas auspacken, das ich 60 Jahre lang versteckt habe.",
        "1963 haben Emil Brandt und ich zusammen unseren ersten Lebkuchenstand aufgebaut. Das Rezept, auf dem alles beruht, war das Rezept seiner Großmutter. 1965 habe ich die Firma heimlich allein eintragen lassen. Emil hat nie einen Pfennig gesehen. Ich habe meinen besten Freund betrogen. Jedes Jahr um Mitternacht trinke ich ein Glas auf ihn, weil ich zu feige war, es wiedergutzumachen.",
        "Damit ist jetzt Schluss. Mein neues Testament liegt diesem Brief bei:",
        "Die Hälfte der Engelhardt Weihnachtswelt geht an die Nachkommen von Emil Brandt. Charlotte, wenn du das hörst: Ich weiß seit Wochen, wer du bist. Ich bin froh, dass du gekommen bist. Du hast seine Augen.",
        "Ein Viertel geht an meinen Enkel Johannes, Claras Sohn. Joe, deine Mutter hatte recht, mich zu verlassen. Danke, dass du trotzdem gekommen bist.",
        "Das letzte Viertel teilen sich Viktoria und Felix. Viktoria bleibt Geschäftsführerin – einen Verkauf an HollyCorp wird es nicht geben, solange die Brandts mitreden. Felix: Deine Schulden sind bezahlt. Unter einer Bedingung: ein Jahr Arbeit in unserer Lebkuchenbäckerei. Am Ofen.",
        "Margot behält ihr Wohnrecht in der Villa. Und Henrik: Ich weiß von euch beiden. Macht es besser als ich. Und Golf ist kein Sport.",
        "Bruno: Ich weiß von den Weinflaschen, und ich weiß, wofür. Das Geld gehört dir. Die restlichen Flaschen 82er auch. Trink eine auf mich.",
        "Inge: Du hattest recht. Du hattest immer recht.",
        "Frohe Weihnachten. Euer Leo",
        "P.S. An Alice, die diesen Abend ausrichtet: Ja, ich weiß, ich bin nur eine erfundene Figur. Trotzdem danke für die Einladung. Den Abwasch der Raclette-Pfännchen übernimmt heute übrigens der Mörder.“",
      ],
    },
    {
      title: "Das Diktiergerät",
      highlight: true,
      text: [
        "Unter dem Ohrensessel in der Bibliothek, halb unter den Teppich gekickt: ein kleines, schwarzes Diktiergerät. Letzte Aufnahme: 24.12., 23:41 Uhr. Abschrift:",
        "LEOPOLD: Kommen Sie rein, setzen Sie sich … Charlotte.",
        "FRAU (leise): Sie … wie haben Sie mich gerade genannt?",
        "LEOPOLD: Ich weiß, wer Sie sind. Schon seit Wochen.",
        "(lange Pause)",
        "LEOPOLD: Keine Angst. Um Mitternacht bringe ich alles in Ordnung. Warten Sie, ich hole das alte Album, da ist ein Foto drin, das Sie sehen sollten …",
        "(Schritte. Ein leises Klirren, Glas an Glas. Flüssigkeit plätschert.)",
        "LEOPOLD (aus der Ferne): Hier ist es ja …",
        "(Rascheln. Ein dumpfer Schlag. Die Aufnahme bricht um 23:46 ab.)",
        "Die Stimme der Frau ist zu leise, um sie sicher zu erkennen.",
      ],
    },
    {
      title: "Tante Inge hat noch etwas gesehen",
      npcInge: true,
      text: [
        "„Um acht vor zwölf kam der kleine Felix aus der Bibliothek gerannt, einen Umschlag unterm Pulli – wie damals, als er die Plätzchen geklaut hat.“",
        "„Und das Christkind? Das hatte keine dunkle Brille wie Felix’ albernes Ding. Eine richtige Brille.“",
        "Nach einem langen Blick in die Runde: „Eine von euch hat Emils Augen.“",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Auflösung
// ---------------------------------------------------------------------------

export const SOLUTION = {
  killer: "lotte",
  headline: "Die Mörderin ist Lotte Sonnenschein – in Wahrheit Charlotte Brandt.",
  story: [
    "Charlotte Brandt ist die Enkelin von Emil Brandt, Leopolds erstem Partner, den er 1965 um die Firma und das Lebkuchenrezept betrogen hat. Unter falschem Namen kam sie als Biografin in die Villa, um Beweise für eine Klage zu finden.",
    "Als Leopold sie für 23:40 „zum letzten Kapitel“ in die Bibliothek bat, glaubte sie, er habe sie durchschaut und wolle sie vernichten. Am Nachmittag nahm sie einen Blister Digoxin aus seinem Bad und zerdrückte die Tabletten zu Pulver. Beim Festessen fragte sie Dr. Lux, wie viele Tabletten tödlich wären.",
    "Um 23:41 sagte Leopold: „Ich weiß, wer Sie sind, Charlotte.“ Als er zum Regal ging, um das alte Foto von Leo & Emil zu holen, schüttete sie das Gift in die Karaffe. Um 23:47 ging sie. Leopold trank seinen Mitternachtspunsch früher als sonst – das zweite Glas, wie jedes Jahr, für Emil.",
    "Die bittere Ironie: Türchen 24 war Leopolds Geständnis. Er wollte Emils Familie die Hälfte von allem zurückgeben. Charlotte hat den einzigen Menschen getötet, der ihr Unrecht wiedergutmachen wollte – zwanzig Minuten bevor er es getan hätte.",
  ],
  evidence: [
    "Das Zeitfenster: Bruno probierte den Punsch um 23:15 – einwandfrei. Um 23:35 war die Karaffe laut Joe noch voll und unberührt. Um 23:50 sah Felix das Glas schon leer. Das Gift kam also zwischen 23:35 und ca. 23:48 in die Karaffe.",
    "Wer passt nicht? Viktoria war um 23:28 schon draußen. Margot und Henrik waren zusammen im Wintergarten. Felix kam erst, als Leopold schon getrunken hatte. Joe war vor dem Gift-Fenster da und hatte keinen Grund – er hatte seinen Großvater gerade gefunden.",
    "Wer war im Fenster da? Leopold erwartete „die letzte Interviewstunde“. Joe sah Lotte um 23:39 auf der Treppe Richtung Bibliothek. Viktoria sah um 23:42 jemanden mit einem kleinen, schwarzen Gerät. Tante Inge sah um 23:47 „das Christkind mit Brille“ – keine Sonnenbrille.",
    "Das Gift: Margot sah Lotte allein aus Leopolds Bad kommen. Lotte fragte Dr. Lux nach der tödlichen Dosis.",
    "Der Pulli: Der blinkende Elch aus dem Wäschekorb hatte Punschflecken und den leeren Blister in der Tasche. Viktoria sah am Fenster „etwas Blinkendes“. Und laut Brunos Loszettel hat Lotte genau diesen Pulli beim Wichteln gezogen.",
    "Der Name: Bruno sah ihren Ausweis – Charlotte Brandt. Leopolds Brief nennt „Charlotte“ und Emil Brandt. Lotte ist eine Kurzform von Charlotte.",
    "Das Diktiergerät: Lotte zeichnet jedes Gespräch auf. Auf der Aufnahme sagt Leopold „Charlotte“ – und während er beim Regal ist, klirrt Glas und Flüssigkeit plätschert: der Moment, in dem das Gift in die Karaffe kommt.",
  ],
  herrings: [
    "Viktoria wollte die Firma heimlich an HollyCorp verkaufen.",
    "Felix stahl 5.000 € und den Umschlag – und ließ seinen sterbenden Vater allein.",
    "Margot und Henrik haben eine Affäre und wollten Leopold für geschäftsunfähig erklären lassen.",
    "Bruno hat jahrelang Wein verkauft, um seiner kranken Tochter zu helfen.",
    "Joe ist Leopolds Enkel Johannes.",
  ],
  confession: "Lotte – das Wort gehört jetzt dir.",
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
