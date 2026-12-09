// Vorlesetexte für die Gastgeberin und Sprechskripte für alle Figuren.
// {felix}, {joe} … werden im Host-Bereich durch „Felix (gespielt von …)“ ersetzt.

export const ROUND_INTROS = {
  1: {
    read: [
      "Meine Damen und Herren, liebe Familie, liebe Angestellte, liebe Verdächtige: Willkommen in der Villa Avenarius.",
      "Draußen tobt der Schneesturm. Die Straße ins Tal ist dicht, das Handynetz ist tot. (Bitte tut so, als wäre es so. Eure Dossiers funktionieren natürlich trotzdem.)",
      "Gestern Nacht, an Heiligabend, um fünf nach zwölf, wurde Leopold Engelhardt – der Weihnachtskönig – tot in seiner Bibliothek gefunden. Vergiftet. Eine Viertelstunde bevor er das letzte Türchen seines Adventskalenders öffnen wollte: das „wichtigste Geschenk seines Lebens“.",
      "Die Polizei kommt erst morgen früh. Bis dahin sitzen wir hier fest. Mit Raclette, mit Tiramisu – und mit einem Mörder oder einer Mörderin. Denn eins ist sicher: Es war jemand an diesem Tisch.",
      "Bevor wir anfangen, lernen wir uns kennen. Jede Person stellt jetzt ihre Figur vor. Lügen ist erlaubt. Für manche sogar Pflicht.",
      "Und vergesst nicht: Ich bin die Gastgeberin. Wer mich unterbricht, macht mir das nächste Pfännchen.",
    ],
    regie: [
      "Vorstellungsrunde: Jede Person stellt ihre Figur in eigenen Worten vor (Stichpunkte im Dossier, Tab „Jetzt“). Nicht ablesen – improvisieren!",
      "Danach liest {henrik} den „Ärztlichen Befund“ vor, {bruno} erzählt, was er in der Nacht gesehen hat.",
      "Dann freie Verhöre: Alle improvisieren mit ihrem Spickzettel. Ca. 30–40 Minuten, gern mit Aperitif.",
    ],
  },
  2: {
    read: [
      "Die Pfännchen sind heiß, der Käse schmilzt – und die ersten Alibis auch.",
      "Während ihr Aperitif getrunken habt, ist einiges passiert: In der Wäschekammer wurde etwas gefunden. Der Tresor in der Bibliothek ist offen. Und im Papierkorb des Wintergartens lagen Schnipsel, die jemand lieber verbrannt hätte.",
      "Außerdem fallen einigen von euch plötzlich Dinge ein, die ihr vorhin leider… vergessen hattet. Schaut in eure Dossiers. Manche von euch müssen jetzt etwas zugeben.",
      "Neue Regel für diese Runde: Wer beim Lügen erwischt wird, gibt sein nächstes Pfännchen an die Person ab, die es aufgedeckt hat.",
      "Guten Appetit. Und passt auf, was ihr schmelzt.",
    ],
    regie: [
      "Lest die neuen Beweise laut vor (Tab „Beweise“): Wäschekammer, Tresor, Wintergarten.",
      "Wer ein „Jetzt musst du es zugeben“ im Dossier hat, sollte im Lauf der Runde damit rausrücken – am besten, wenn es dramatisch passt.",
      "Gute Gelegenheit für deinen Gastgeberinnen-Joker, falls jemand zu sehr ausweicht.",
    ],
  },
  3: {
    read: [
      "Das Tiramisu kommt. {joe} hat es vor unseren Augen probiert – und lebt noch. Ein gutes Zeichen.",
      "Es ist fast Mitternacht. Genau einen Tag nachdem Leopold gestorben ist. Zeit für das letzte Türchen.",
      "Jemand an diesem Tisch hat etwas aus dem Tresor genommen, das uns allen gehört. Und unter dem Ohrensessel in der Bibliothek wurde etwas gefunden, das jemand ganz sicher nicht verlieren wollte.",
      "{felix} – hast du uns vielleicht etwas mitgebracht?",
    ],
    regie: [
      "Warte, bis {felix} den Umschlag „Türchen 24“ auf den Tisch legt. Dann lässt du den Brief laut vorlesen (Tab „Beweise“) – am besten von jemandem mit Gefühl in der Stimme.",
      "Danach das Diktiergerät vorlesen. Langsam. Mit Pausen.",
      "Jetzt fallen die letzten Masken. Lasst allen Zeit zu reagieren.",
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
      "Plädoyers reihum, je ca. 1 Minute (Vorlage steht in jedem Dossier).",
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
      "Lies die Auflösung von deinem Handy (Tab „Auflösung“) oder von hier unten vor.",
      "Dann bekommt der Täter oder die Täterin das letzte Wort – im Dossier steht ein Geständnis bereit.",
      "Zum Schluss: Gläser hoch. Auf Leopold. Und auf Emil.",
    ],
  },
};

// Vorstellungs-Monologe (Ich-Form) – enthalten nur, was alle wissen dürfen.
export const SPEECHES = {
  viktoria:
    "„Viktoria Engelhardt. CEO. Ich habe dieses Unternehmen zehn Jahre lang am Laufen gehalten, während andere an diesem Tisch Glühwein-NFTs erfunden haben. Mein Vater nannte mich seine Eiskönigin. Ich nenne das Professionalität. Ich trauere – effizient. Also lasst uns das hier bitte zügig klären, ich habe morgen früh Calls.“",
  felix:
    "„Yo. Felix. Manche kennen mich als DJ Felix Navidad – 41.000 Follower, Tendenz steigend. Gründer von ‚Lebkuchen Rush‘, dem ersten Energydrink mit Zimt. Unterschätzt. Genau wie ich. Die Sonnenbrille bleibt auf, das ist Branding. Papa und ich hatten unsere Differenzen. Hauptsächlich finanzielle.“",
  margot:
    "„Margot Engelhardt. Ja, die Margot – Bronze bei der EM 1998, Kür zu ‚Last Christmas‘. Leopold und ich waren sechs Jahre verheiratet, und bevor jemand fragt: Ja, es gibt einen Ehevertrag. Nein, der geht euch nichts an. Ich habe Leopold geliebt. Auf meine Art. Mit Pirouetten.“",
  henrik:
    "„Dr. Henrik Lux, Allgemeinmedizin. Fünfzehn Jahre Leopolds Arzt und sein Golfpartner. Er hat jedes Spiel gewonnen – medizinisch ein Wunder, sportlich meine Großzügigkeit. Ich habe gestern Nacht den Tod festgestellt. Und nur damit das klar ist: Wenn ein Arzt jemanden umbringen wollte, würdet ihr es nie merken. (Pause.) Das war ein Witz.“",
  bruno:
    "„Bruno Kowalski. Ich diene diesem Haus seit einunddreißig Jahren. Ich habe Windeln gewechselt, Silber poliert und mindestens drei Skandale diskret entsorgt. Ich weiß, was Sie alle denken: ‚Der Butler war’s.‘ Ich muss Sie enttäuschen. Der Butler war beim Silber.“",
  joe:
    "„Joe Winter, ich bin der Koch. Gelernt in Turin und Zermatt – deshalb heute Raclette und Tiramisu. Und ja, ich habe gestern auch den Punsch gekocht. Bevor jemand fragt: Ich koche Essen, kein Gift. Das Gefährlichste, was ich je gemacht habe, ist mein Tiramisu. Und das nur für eure Hüften.“",
  lotte:
    "„Lotte Sonnenschein, Ghostwriterin. Ich schreibe seit Oktober Leopolds Memoiren, ‚Der Weihnachtskönig‘. Ich habe stundenlang mit ihm gesprochen – über Lebkuchen, über Liebe, über seine Fehler. Er hatte erstaunlich viele. Ich glaube, ich kannte ihn besser als die meisten hier. Und genau deshalb will ich wissen, wer ihm das angetan hat.“ (Notizbuch zücken.)",
  inge:
    "„Ingeborg Engelhardt. Leos große Schwester. Vierundachtzig. Ich habe mehr Weihnachten gesehen als ihr alle zusammen. Lametta, sag Guten Abend.“ (zum leeren Stuhl neben dir nicken)",
};

// Sprechskripte pro Runde: { cue: wann, line: was }
export const SCRIPTS = {
  viktoria: {
    1: [
      { cue: "Wenn jemand fragt, wo du gestern warst", line: "„Ich war kurz bei Papa in der Bibliothek. Geschäftliches. Danach brauchte ich frische Luft. Nächste Frage.“" },
      { cue: "Gegen Felix", line: "„Felix, wie viel ist es diesmal? Fünfzigtausend? Hundert? Du schwitzt – und das liegt nicht am Raclette-Ofen.“" },
      { cue: "Gegen Joe", line: "„Drei Wochen im Haus, und Papa umarmt dich öfter als mich in 52 Jahren. Wer bist du?“" },
      { cue: "Wenn dich jemand beschuldigt", line: "„Ich führe ein Unternehmen mit 4.000 Leuten. Glaubst du ernsthaft, ich arbeite mit Punsch? Ich hätte Anwälte geschickt.“" },
    ],
    2: [
      { cue: "Wenn du den Streit zugibst", line: "„Ja, wir haben gestritten. Er hat gebrüllt: ‚Über meine Leiche!‘ – und jetzt… ist es seine Leiche. Glaubt ihr, mir ist das nicht selbst aufgefallen?“" },
      { cue: "Deine Beobachtung (dramatisch!)", line: "„Um 23:42 stand ich auf der Terrasse. Durchs Fenster: Papa am Regal. Im Sessel jemand im Weihnachtspulli – irgendwas Blinkendes drauf –, der ihm ein kleines schwarzes Ding hinhielt. Also: Wer von euch blinkt?“" },
      { cue: "Wenn jemand fragt, was du draußen gemacht hast", line: "„… Ich habe geraucht. Ja. Seit zwölf Jahren ‚aufgehört‘. Wer das weitererzählt, ist gefeuert.“" },
    ],
    3: [
      { cue: "Beim HollyCorp-Geständnis", line: "„Ja, ich wollte verkaufen. 900 Millionen. An Leute, die Weihnachten als Excel-Tabelle sehen – genau wie ich. Aber ich habe ihn nicht umgebracht. Ich hätte gewartet. Ich bin geduldig.“" },
      { cue: "Nach dem Brief", line: "„Die Hälfte. An Fremde. Und ich darf Geschäftsführerin bleiben – wie großzügig. … Moment. Wer an diesem Tisch heißt Charlotte?“" },
      { cue: "Um die Zeitleiste zu ordnen", line: "„Machen wir das wie einen Quartalsbericht: 23:15 Bruno probiert – sauber. 23:35 Joe – Karaffe voll. 23:50 Felix – Glas leer. Wer war dazwischen drin?“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich habe heute Motive gesehen, Lügen, eine Affäre und einen DJ. Aber nur eine Person war zwischen 23:35 und 23:48 in dieser Bibliothek. Ich klage an: …“" }],
  },
  felix: {
    1: [
      { cue: "Dein Alibi", line: "„Ich war in meinem Zimmer, Kopfhörer auf, neuer Track: ‚Stille Nacht – Techno Remix‘. Hab nichts gehört. Gar nichts. Wirklich.“" },
      { cue: "Gegen Margot & Henrik", line: "„Margot, Henrik – ihr seid ziemlich oft ‚zufällig‘ zusammen im Wintergarten. Was wächst da eigentlich? Gefühle?“" },
      { cue: "Wenn jemand nach Geld fragt", line: "„Liquidität ist ein Konzept, Viktoria. Ich bin in einer Wachstumsphase.“" },
      { cue: "Gegen Joe", line: "„Joe, du hast den Punsch gekocht. Ich sag ja nur.“" },
    ],
    2: [
      { cue: "Dein großes Geständnis", line: "„Okay. OKAY. Ich war um 23:50 in der Bibliothek. Ich wollte nur… Geld aus dem Tresor. Papa saß im Sessel, ich dachte, er schläft. Dann hat er ‚Fe… lix‘ gesagt. Und ich bin weggerannt. Ich bin einfach weggerannt.“ (Pause. Sonnenbrille abnehmen.)" },
      { cue: "Zu den Schulden", line: "„Ich schulde Gerd dem Schlitten 180.000 Euro. Bis Silvester. Gerd hat keinen Humor.“" },
      { cue: "Dein wichtigster Hinweis", line: "„Aber hört zu: Das Glas war schon LEER, als ich reinkam! Jemand war vor mir da!“" },
      { cue: "Noch ein Hinweis", line: "„Beim Rausrennen bin ich auf irgendwas getreten. Klein, hart. Hab’s unter den Sessel gekickt. Hat jemand was verloren?“" },
    ],
    3: [
      { cue: "Den Umschlag auf den Tisch legen", line: "„Den hab ich auch mitgenommen. Nicht aufgemacht – das Siegel ist noch dran. Ich hatte Angst, dass drinsteht, dass ich enterbt bin. … Kann bitte jemand anders vorlesen? Ich kann das nicht.“" },
      { cue: "Nach dem Brief", line: "„Ein Jahr. Am OFEN. … Okay. Okay, Papa. Deal.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich bin ein schlechter Sohn und ein noch schlechterer Unternehmer. Aber ich bin kein Mörder. Ich war NACH dem Gift da. Ich klage an: …“" }],
  },
  margot: {
    1: [
      { cue: "Dein Alibi", line: "„Henrik und ich haben im Wintergarten Geschenke eingepackt. Von halb zwölf bis Mitternacht. Er packt sehr… gründlich ein.“" },
      { cue: "Gegen Viktoria", line: "„Viktoria, das ganze Haus hat euch streiten hören. ‚Über meine Leiche‘ ist kein Satz, den man am 24. Dezember sagt, Schätzchen.“" },
      { cue: "Ein Hinweis, ganz beiläufig", line: "„Leopold hat seine Tabletten jeden Morgen selbst aus dem Bad genommen. Jeder hier wusste, wo die liegen. Jeder.“" },
      { cue: "Wenn dich jemand Goldgräberin nennt", line: "„Ich bin nicht wegen des Geldes hier. Ich bin wegen der Villa hier. Das ist ein Unterschied.“" },
    ],
    2: [
      { cue: "Die Affäre zugeben", line: "„Na schön. Henrik und ich… sind zusammen. Seit einem Jahr. Ihr könnt aufhören, so zu gucken. Leopold war 79, nicht blind.“" },
      { cue: "Lotte ins Visier nehmen", line: "„Und wo wir bei Geheimnissen sind: Am Nachmittag kam Lotte allein aus Leopolds Bad. ‚Das Fotoalbum suchen.‘ Im BAD, Lotte? Wirklich?“" },
      { cue: "Wenn das Gutachten auftaucht", line: "„Das Gutachten war Henriks Idee. Ich habe ihn nur… emotional unterstützt.“" },
    ],
    3: [
      { cue: "Dein Geständnis", line: "„Ja, ich wollte ihn für unzurechnungsfähig erklären lassen. 50.000 für Henrik. Weil ich Angst hatte, mit nichts dazustehen. Das ist hässlich. Aber es ist kein Mord.“" },
      { cue: "Nach dem Brief", line: "„‚Macht es besser als ich.‘ … Der alte Mann wusste alles. Und hat mich trotzdem nicht rausgeworfen.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich stand auf dem Eis, während 10.000 Leute zugesehen haben. Ich erkenne, wenn jemand Angst hat zu stürzen. Und heute Abend hatte eine Person ganz besonders viel Angst. Ich klage an: …“" }],
  },
  henrik: {
    1: [
      { cue: "Den Befund vorlesen", line: "(„Ärztlicher Befund“ aus den Beweisen vorlesen, dann:) „Digoxin. Ein ganzer Blister fehlt. Das war kein Versehen, meine Damen und Herren.“" },
      { cue: "Dein Alibi", line: "„Ich war mit Margot im Wintergarten. Geschenke. Sehr viele Geschenke.“" },
      { cue: "Wenn man dich verdächtigt", line: "„Ja, ich habe es verschrieben. Ich verschreibe auch Ibuprofen. Bin ich jetzt verdächtig für jede Kopfschmerztablette in Bayern?“" },
      { cue: "Gegen Joe", line: "„Joe, wer kam nach dir noch an den Punsch? Und warum bist du so blass?“" },
    ],
    2: [
      { cue: "Die Affäre zugeben", line: "„Margot und ich… ja. Ich bin nicht stolz darauf. Doch. Ein bisschen.“" },
      { cue: "Deine Erinnerung (Bombe!)", line: "„Mir fällt was ein: Beim Festessen hat Lotte mich gefragt, wie viele von Leopolds Tabletten gefährlich wären. ‚Fürs Buch.‘ Ich hab’s ihr erklärt: zehn bis fünfzehn. Es fehlen vierzehn.“" },
    ],
    3: [
      { cue: "Medizinische Einordnung", line: "„Medizinisch eindeutig: Bruno hat um 23:15 probiert und lebt. Das Gift kam also danach in die Karaffe. In der Bibliothek.“" },
      { cue: "Dein Geständnis", line: "„Das Gutachten war von mir. Unterschrieben hätte ich es nie – ich habe es zerrissen. Leopold war klarer im Kopf als wir alle hier.“" },
      { cue: "Nach dem Brief", line: "„‚Golf ist kein Sport.‘ … Selbst tot gewinnt er noch.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Diagnose: Die Person hatte Zugang zu den Tabletten, kannte die Dosis und war im Zeitfenster in der Bibliothek. Es gibt nur eine, auf die alle drei Symptome passen. Ich klage an: …“" }],
  },
  bruno: {
    1: [
      { cue: "Gleich zu Beginn", line: "„Bevor jemand fragt: Das heutige Raclette ist giftfrei. Ich habe jede Käsescheibe persönlich vorgekostet. Mit Ausnahme des Bergkäses. Den mag ich nicht.“" },
      { cue: "Zum Punsch", line: "„Um 23:15 habe ich den Punsch in die Karaffe gefüllt und probiert. Wie jedes Jahr. Einwandfrei. Um 23:30 in die Bibliothek gebracht – mit zwei Gläsern. Warum zwei, hat mir Herr Engelhardt nie verraten.“" },
      { cue: "Zum Streit", line: "„Um 23:20 hörte ich Fräulein Viktoria und Herrn Engelhardt. Er rief: ‚Über meine Leiche!‘ Ich zitiere nur.“" },
      { cue: "Zu Joe", line: "„Um 23:38 kam Herr Winter aus der Bibliothek. Mit Tränen in den Augen. Und einem Lächeln. Eine merkwürdige Kombination für einen Koch.“" },
      { cue: "Wenn jemand sagt „Der Butler war’s“", line: "„Sehr originell. Darf ich noch Wein nachschenken, bevor Sie mich verhaften?“" },
    ],
    2: [
      { cue: "Der Ausweis", line: "„Als ich am 22. die Koffer ausgepackt habe, lag in Frau Sonnenscheins Tasche ein Personalausweis. Name: Charlotte Brandt. Ich dachte, ein Künstlername. Ich frage nie nach. Bis jetzt.“" },
      { cue: "Wenn jemand nach dem Weinkeller fragt", line: "„Der Weinkeller ist in bester Ordnung. Den Umständen entsprechend.“" },
    ],
    3: [
      { cue: "Den Loszettel ziehen", line: "(Zettel aus der Tasche ziehen.) „Ich habe bei der Pulli-Verlosung Buch geführt. Ich führe über alles Buch. ‚Blinkender Elch, Beitrag von Herrn Engelhardt – Frau Sonnenschein.‘“" },
      { cue: "Dein Geständnis", line: "„Ja. Ich habe Wein verkauft. Den 82er. Für meine Tochter Kasia und ihre Behandlung. Herr Engelhardt wusste es. Und er hat mir… den Rest geschenkt.“ (Geschirrtuch an die Augen.)" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Einunddreißig Jahre habe ich in diesem Haus gesehen, wer lügt. Man erkennt es an den Händen. Ich klage an: …“" }],
  },
  joe: {
    1: [
      { cue: "Zum Punsch", line: "„Rotwein, brauner Rum, Orangen, Zimt, Nelken, ein Löffel Lebkuchengewürz. Um 22:30 gekocht, dann stand der Topf in der Küche. Bruno hat ihn abgefüllt.“" },
      { cue: "Zu 23:35", line: "„Ich hab ihm um 23:35 Lebkuchen gebracht. Karaffe voll, Gläser leer – er hatte noch nichts getrunken. Und er war… richtig gut drauf.“" },
      { cue: "Wenn jemand nach den Tränen fragt", line: "„Er hat was Nettes gesagt. Mehr nicht. Darf ein Koch nicht gerührt sein?“" },
      { cue: "Gegen Lotte", line: "„Lotte, du hast ihn wochenlang interviewt. Was wolltest du eigentlich wirklich von ihm wissen?“" },
    ],
    2: [
      { cue: "Deine Erinnerung", line: "„Mir ist was eingefallen: Leopold hat gesagt, ich soll mich beeilen. ‚Ich erwarte gleich noch Besuch. Die letzte Interviewstunde.‘“" },
      { cue: "Und dann (zu Lotte)", line: "„Und auf dem Rückweg, um 23:39, kam mir Lotte auf der Treppe entgegen. Mit Notizbuch. Richtung Bibliothek. Lotte – du warst doch angeblich in deinem Zimmer?“" },
    ],
    3: [
      { cue: "Wenn das Tiramisu kommt", line: "(Vor allen den ersten Löffel probieren.) „Seht ihr? Lebe noch. Guten Appetit.“" },
      { cue: "Dein Geständnis", line: "„Ich heiße Johannes. Meine Mutter war Clara Engelhardt. Leopold war mein Opa. Ich hab den Job angenommen, um ihn kennenzulernen. Gestern hat er gesagt: ‚Ich weiß, wer du bist, Junge. Du hast Claras Lachen.‘ … Eine halbe Stunde später war er tot.“" },
      { cue: "Nach dem Diktiergerät", line: "„‚Ich weiß, wer Sie sind.‘ Genau das hat er zu mir auch gesagt. Nur hat er es da zu jemand anderem gesagt.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich hatte meinen Opa genau drei Wochen. Ich will wissen, wer ihn mir weggenommen hat. Ich klage an: …“" }],
  },
  lotte: {
    1: [
      { cue: "Dein Alibi (Lüge!)", line: "„Ich war ab elf in meinem Zimmer und habe Interviews abgetippt. Allein, leider. Ghostwriter haben keine Zeugen – nur Deadlines.“" },
      { cue: "Ablenken auf Joe", line: "„Joe, nur der Vollständigkeit halber: Wer außer dir war in der Küche, als der Punsch fertig war?“" },
      { cue: "Ablenken auf Henrik (frech!)", line: "„Henrik, Sie haben die Tabletten verschrieben. Wer außer Ihnen wusste denn, wie viele gefährlich sind?“" },
      { cue: "Immer mal zwischendurch", line: "(Notizbuch zücken.) „Darf ich das mitschreiben? Fürs letzte Kapitel.“" },
    ],
    2: [
      { cue: "Wenn Joe dich auf der Treppe gesehen hat", line: "„Auf der Treppe? Kann sein – ich wollte mir einen Tee aus der Küche holen. Ist Tee jetzt verdächtig?“" },
      { cue: "Wenn Henrik die Tablettenfrage erwähnt", line: "„Natürlich habe ich gefragt. Kapitel 14: ‚Das Herz des Weihnachtskönigs‘. Das nennt man Recherche, Henrik.“" },
      { cue: "Wenn Bruno den Namen Brandt nennt", line: "„Sonnenschein ist mein Autorenname. ‚Charlotte Brandt‘ verkauft keine Bücher. Haben Sie je einen Bestseller von einer Brandt gesehen?“" },
      { cue: "Wenn Margot das Bad erwähnt", line: "„Leopold hat ständig Sachen verlegt. Das Fotoalbum lag letzte Woche im Kühlschrank. Ich habe überall gesucht.“" },
      { cue: "Wenn jemand von einer Brille spricht", line: "„Eine Brille? Felix trägt seit drei Tagen eine Sonnenbrille. Und Henrik seine Lesebrille. Nur so als Gedanke.“" },
      { cue: "Gegenangriff auf Felix", line: "„Felix, du hast deinen sterbenden Vater gesehen und bist mit seinem Geld weggerannt. Und wir sollen DICH nicht verdächtigen?“" },
    ],
    3: [
      { cue: "Wenn das Diktiergerät auftaucht", line: "„Das ist… mein Diktiergerät, ja. Es ist mir vorgestern abhandengekommen. Jeder hier hätte es nehmen können.“" },
      { cue: "Notfall-Wahrheit, wenn es eng wird", line: "„Gut. Ich war bei ihm. Kurz. Ein letztes Interview. Und er hat GELEBT, als ich ging – er hat sich gerade ein Glas eingeschenkt. Fragt doch Felix, wer danach kam!“" },
      { cue: "Nach dem Brief (leise, für dich)", line: "„… Er wollte es zurückgeben. Die ganze Zeit.“ (Dann entscheiden: zusammenbrechen – oder weiter pokern.)" },
    ],
    4: [{ cue: "Schlussplädoyer (lügen!)", line: "„Felix hatte Schulden, war im Zimmer und hat den Umschlag gestohlen. Wer einen Brief stiehlt, stiehlt auch ein Leben. Ich klage an: Felix.“" }],
    5: [{ cue: "Dein Geständnis nach der Auflösung", line: "(Aufstehen.) „Mein Großvater Emil hat das Rezept erfunden, auf dem diese ganze Villa gebaut ist. Leopold hat es ihm gestohlen. Ich wollte Gerechtigkeit. … Und er wollte sie mir schenken. Mein Großvater hat sechzig Jahre auf eine Entschuldigung gewartet. Ich habe zwanzig Minuten zu wenig gewartet.“" }],
  },
  inge: {
    1: [
      { cue: "Zwischendurch", line: "„Emil hätte das Raclette auch gemocht. Er hat immer den ganzen Käse genommen.“" },
      { cue: "Zu Lotte", line: "„Kind, kennen wir uns? Du kommst mir so bekannt vor.“" },
    ],
    2: [{ cue: "Deine Beobachtung", line: "„Das Christkind kam früh dieses Jahr. Um Viertel vor zwölf, aus der Bibliothek. Mit einem blinkenden Elch auf dem Bauch und einer Brille auf der Nase. Und es hatte es sehr eilig.“" }],
    3: [
      { cue: "Zu Felix", line: "„Und um acht vor zwölf kam der kleine Felix mit einem Umschlag unterm Pulli – wie damals mit den Plätzchen.“" },
      { cue: "Zu Lotte (lange ansehen)", line: "„Du hast Emils Augen, Kind.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich bin alt, nicht blind. Ich klage an: …“" }],
  },
};

export function fillNames(text, names) {
  return text.replace(/\{(\w+)\}/g, (_, id) => names[id] ?? id);
}
