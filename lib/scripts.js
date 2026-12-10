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
      "Achte darauf, dass {felix} seinen Schluck aus der Karaffe erwähnt – das ist der erste große Wendepunkt.",
      "Wer ein „Jetzt musst du es zugeben“ im Dossier hat, sollte im Lauf der Runde damit rausrücken – am besten, wenn es dramatisch passt.",
      "Gute Gelegenheit für deinen Gastgeberinnen-Joker, falls jemand zu sehr ausweicht.",
    ],
  },
  3: {
    read: [
      "Das Tiramisu kommt. {joe} hat es vor unseren Augen probiert – und lebt noch. Ein gutes Zeichen.",
      "Es ist fast Mitternacht. Genau einen Tag nachdem Leopold gestorben ist. Zeit für das letzte Türchen.",
      "Jemand an diesem Tisch hat etwas aus dem Tresor genommen, das uns allen gehört. Und unter dem Ohrensessel in der Bibliothek wurde etwas gefunden, das jemand ganz sicher nicht verlieren wollte.",
      "Und ich stelle euch eine Frage, über die ihr beim Tiramisu nachdenken solltet: Was, wenn Leopold gar nicht sterben sollte?",
      "{felix} – hast du uns vielleicht etwas mitgebracht?",
    ],
    regie: [
      "Warte, bis {felix} den Umschlag „Türchen 24“ auf den Tisch legt. Dann lässt du den Brief laut vorlesen (Tab „Beweise“) – am besten von jemandem mit Gefühl in der Stimme.",
      "Danach das Diktiergerät vorlesen. Langsam. Mit Pausen.",
      "Dann lässt du {bruno} die Tablettenschachtel aus dem Bad nachzählen (Beweis „Die Tablettenschachtel“).",
      "Die große Frage dieser Runde: Wenn Leopold die Gläser getauscht hat – wen wollte der Mörder eigentlich töten?",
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

// Beispielsätze pro Runde: { cue: wann, line: was }
export const SCRIPTS = {
  viktoria: {
    1: [
      { cue: "Wenn jemand fragt, wo du warst", line: "„Ich war kurz bei Papa in der Bibliothek. Geschäftliches. Danach brauchte ich frische Luft. Nächste Frage.“" },
      { cue: "Gegen Felix", line: "„Felix, wie viel ist es diesmal? Du schwitzt – und das liegt nicht am Raclette-Ofen.“" },
      { cue: "Wenn dich jemand beschuldigt", line: "„Ich führe ein Unternehmen mit 4.000 Leuten. Ich hätte Anwälte geschickt, keinen Punsch.“" },
    ],
    2: [
      { cue: "Den Streit zugeben", line: "„Ja, wir haben gestritten. Er hat gebrüllt: ‚Über meine Leiche!‘ – und jetzt… ist es seine Leiche. Glaubt ihr, mir ist das nicht selbst aufgefallen?“" },
      { cue: "Deine Beobachtung", line: "„Um 23:42 stand ich auf der Terrasse. Durchs Fenster: Papa am Beistelltisch, er schenkt Punsch ein. Im Sessel jemand im Weihnachtspulli – irgendwas Blinkendes drauf –, mit einem kleinen schwarzen Ding in der Hand. Also: Wer von euch blinkt?“" },
    ],
    3: [
      { cue: "HollyCorp gestehen", line: "„Ja, ich wollte verkaufen. 900 Millionen. Aber ich habe ihn nicht umgebracht. Ich hätte gewartet. Ich bin geduldig.“" },
      { cue: "Das Detail mit dem Glas", line: "„Moment. Mir fällt was ein. Papa hat der Person sein Königsglas gegeben. SEIN Glas. Das hat er nicht mal mir gegeben, in 52 Jahren. Er selbst hat aus dem schlichten getrunken.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Wenn das Gift im Gästeglas war, ging es nie um Papa. Wer wollte die Person loswerden, die alle unsere Geheimnisse aufschreibt? Ich klage an: …“" }],
  },
  felix: {
    1: [
      { cue: "Dein Alibi", line: "„Ich war im Zimmer, Kopfhörer auf, neuer Track: ‚Stille Nacht – Techno Remix‘. Hab nichts gehört.“" },
      { cue: "Gegen Margot & Henrik", line: "„Margot, Henrik – was wächst da eigentlich im Wintergarten? Gefühle?“" },
    ],
    2: [
      { cue: "Das große Geständnis", line: "„Okay. OKAY. Ich war um 23:50 in der Bibliothek. Ich wollte Geld aus dem Tresor. Papa hat ‚Fe… lix‘ gesagt. Und ich bin weggerannt.“ (Sonnenbrille abnehmen.)" },
      { cue: "Die Bombe", line: "„Aber hört zu: Ich hab vorher einen RIESIGEN Schluck aus der Karaffe genommen. Für den Mut. Und ich sitze hier. Ich lebe! Henrik – dein Gift war nicht in der Karaffe!“" },
      { cue: "Noch ein Hinweis", line: "„Beim Rausrennen hab ich irgendwas unter den Sessel gekickt. Klein, hart.“" },
    ],
    3: [
      { cue: "Den Umschlag auf den Tisch legen", line: "„Den hab ich auch mitgenommen. Siegel ist noch dran. Kann bitte jemand anders vorlesen?“" },
      { cue: "Nach dem Brief", line: "„Ein Jahr. Am OFEN. … Okay, Papa. Deal.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich bin ein schlechter Sohn. Aber ich bin der lebende Beweis, dass die Karaffe sauber war. Wer hat uns das Gegenteil erzählt? Ich klage an: …“" }],
  },
  margot: {
    1: [
      { cue: "Dein Alibi", line: "„Henrik und ich haben ab Viertel nach elf im Wintergarten Geschenke eingepackt. Er packt sehr… gründlich.“" },
      { cue: "Gegen Viktoria", line: "„‚Über meine Leiche‘ ist kein Satz, den man an Heiligabend sagt, Schätzchen.“" },
    ],
    2: [
      { cue: "Die Affäre zugeben", line: "„Na schön. Henrik und ich sind zusammen. Ihr könnt aufhören zu gucken. Leopold war 79, nicht blind.“" },
      { cue: "Lotte ins Visier nehmen", line: "„Am Nachmittag kam Lotte allein aus Leopolds Bad. ‚Das Fotoalbum suchen.‘ Im BAD, Lotte?“" },
    ],
    3: [
      { cue: "Wenn Henrik von Lottes Tablettenfrage redet", line: "„Henrik… ich saß den ganzen Abend neben dir. Lotte war nie bei dir. Warum erzählst du das?“" },
      { cue: "Das Alibi platzen lassen", line: "„Und… er kam nicht um Viertel nach elf. Er kam um halb zwölf. Er sagte, er hätte Eis aus der Anrichte geholt. Er hatte kein Eis.“ (Lange Pause.)" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich stand auf dem Eis, während 10.000 Leute zugesehen haben. Ich erkenne, wenn jemand Angst hat zu stürzen. Es bricht mir das Herz. Ich klage an: …“" }],
  },
  henrik: {
    1: [
      { cue: "Den Befund vorlesen", line: "(„Ärztlicher Befund“ vorlesen, dann:) „Digoxin. In der Karaffe. Ein ganzer Blister fehlt im Bad. Bitte trinkt nichts davon.“" },
      { cue: "Dein Alibi", line: "„Ich war ab Viertel nach elf mit Margot im Wintergarten. Geschenke. Sehr viele Geschenke.“" },
      { cue: "Verdacht auf Lotte lenken", line: "„Lotte, Sie waren um Viertel vor zwölf mit ihm verabredet. Ganz allein. Waren Sie da?“" },
    ],
    2: [
      { cue: "Die erfundene Bombe", line: "„Mir fällt was ein: Beim Festessen hat Lotte mich gefragt, wie viele von Leopolds Tabletten gefährlich wären. ‚Fürs Buch.‘ Zehn bis fünfzehn, hab ich gesagt. Es fehlen vierzehn.“" },
      { cue: "Wenn Felix die Karaffe sprengt", line: "„Dann hat die Person das Gift eben direkt ins Glas getan. Und wer saß bei ihm am Glas? Lotte.“" },
    ],
    3: [
      { cue: "Wenn die Tablettenschachtel voll ist", line: "„Dann… habe ich mich verzählt. Es war spät, ich stand unter Schock.“" },
      { cue: "Beim Ärztemuster", line: "„Meine Tasche stand den ganzen Abend offen in der Halle. Jeder hätte hineingreifen können.“" },
      { cue: "Bei den Eiswürfeln", line: "„Die Eismaschine war leer. Ist es jetzt ein Verbrechen, Durst zu haben?“" },
    ],
    4: [{ cue: "Schlussplädoyer (lügen!)", line: "„Diagnose: falscher Name, allein mit dem Opfer, Elchpulli mit Gift, geflüchtet. Lotte. Ich klage an: Lotte.“" }],
    5: [{ cue: "Dein Geständnis", line: "(Aufstehen.) „2019 habe ich einen Fehler gemacht. Leopold hat ihn begraben. Und dann hat er ihn ihr erzählt. Ich wollte die eine Person loswerden, die meine Geschichte aufschreiben wollte. Und habe den Einzigen getötet, der sie jahrelang für mich verschwiegen hat.“" }],
  },
  bruno: {
    1: [
      { cue: "Gleich zu Beginn", line: "„Das heutige Raclette ist giftfrei. Ich habe jede Scheibe persönlich vorgekostet. Bis auf den Bergkäse. Den mag ich nicht.“" },
      { cue: "Zum Punsch", line: "„Um 23:15 habe ich den Punsch abgefüllt und probiert. Einwandfrei. Auf das Tablett kamen das Königsglas für den Herrn und ein schlichtes Gästeglas – für Frau Sonnenschein, wie bestellt.“" },
      { cue: "Zu Joe", line: "„Um 23:38 kam Herr Winter aus der Bibliothek. Mit Tränen in den Augen. Und einem Lächeln.“" },
    ],
    2: [
      { cue: "Der Ausweis", line: "„In Frau Sonnenscheins Tasche lag ein Ausweis. Name: Charlotte Brandt. Ich frage nie nach. Bis jetzt.“" },
      { cue: "Das Tablett", line: "„Ich muss etwas einräumen. Das Tablett stand von Viertel nach bis halb zwölf allein in der Anrichte. Ich habe… dem Streit gelauscht.“" },
    ],
    3: [
      { cue: "Den Loszettel ziehen", line: "„Ich habe bei der Verlosung Buch geführt. ‚Blinkender Elch – Frau Sonnenschein.‘“" },
      { cue: "Tabletten zählen", line: "(Schachtel auf den Tisch.) „Ich räume dieses Bad seit 31 Jahren auf. Herr Doktor, zeigen Sie mir bitte, wo hier ein Blister fehlt.“" },
      { cue: "Dein Geständnis", line: "„Ja. Ich habe Wein verkauft. Für meine Tochter Kasia. Und er hat mir den Rest geschenkt.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Einunddreißig Jahre habe ich gesehen, wer lügt. Man erkennt es an den Händen. Ich klage an: …“" }],
  },
  joe: {
    1: [
      { cue: "Zum Punsch", line: "„Rotwein, Rum, Orangen, Zimt, Nelken, Lebkuchengewürz. Um 22:30 gekocht. Bruno hat ihn abgefüllt.“" },
      { cue: "Zu 23:35", line: "„Um 23:35 hab ich ihm Lebkuchen gebracht. Karaffe voll, Gläser leer. Er war richtig gut drauf.“" },
    ],
    2: [
      { cue: "Lotte auf der Treppe", line: "„Um 23:39 kam mir Lotte auf der Treppe entgegen. Richtung Bibliothek. Lotte – du warst doch angeblich im Zimmer?“" },
      { cue: "Henrik in der Anrichte", line: "„Und noch was: Um 23:22 kam Henrik aus der Anrichte. ‚Eiswürfel‘, sagt er. Die Eismaschine steht bei mir in der Küche.“" },
    ],
    3: [
      { cue: "Tiramisu", line: "(Ersten Löffel probieren.) „Seht ihr? Lebe noch.“" },
      { cue: "Dein Geständnis", line: "„Ich heiße Johannes. Meine Mutter war Clara Engelhardt. Er hat mich erkannt. Und er hat gesagt: ‚Gleich kommt Lotte. Die kriegt heute mein Königsglas.‘ Er hat das Glas mit Absicht getauscht.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich hatte meinen Opa drei Wochen. Er ist gestorben, weil er nett sein wollte. Ich klage an: …“" }],
  },
  lotte: {
    1: [
      { cue: "Dein Alibi (geflunkert)", line: "„Ich bin nicht zum Interview gegangen. Ich war zu müde. Ich war in meinem Zimmer.“" },
      { cue: "Immer mal zwischendurch", line: "(Notizbuch zücken.) „Darf ich das mitschreiben? Fürs letzte Kapitel.“" },
    ],
    2: [
      { cue: "Gegen Henriks Behauptung", line: "„Das ist gelogen! Ich habe Sie beim Essen kein einziges Mal angesprochen. Ich saß am anderen Ende, neben Joe!“" },
      { cue: "Ausweichen", line: "„Treppe? Ich wollte Tee. Bad? Das Fotoalbum. Brandt? Mein Autorenname. Noch was?“" },
    ],
    3: [
      { cue: "Die Wahrheit", line: "„Gut. Ich war da. Ich heiße Charlotte Brandt. Er hat mich erkannt – und mir sein Königsglas gegeben. Er hat MEIN Glas getrunken.“ (Pause.) „… Das Gift war für mich.“" },
      { cue: "Kapitel 14", line: "„Wisst ihr, wer mich tot sehen wollte? Kapitel 14. 2019. Eine Patientin, eine falsche Dosis. Ich habe Sie am 23. darauf angesprochen, Herr Doktor. Sie waren kreideweiß.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Er ist gestorben, weil er mir etwas schenken wollte. Ich weiß, wer mich umbringen wollte. Ich klage an: …“" }],
  },
  inge: {
    1: [{ cue: "Zwischendurch", line: "„Emil hätte das Raclette auch gemocht. Er hat immer den ganzen Käse genommen.“" }],
    2: [{ cue: "Deine Beobachtung", line: "„Das Christkind kam früh dieses Jahr. Um Viertel vor zwölf. Mit blinkendem Elch und Brille. Und es hatte es sehr eilig.“" }],
    3: [
      { cue: "Zum Doktor", line: "„Und nach dem Schrei hat der Doktor in der Wäschekammer gewühlt. ‚Handtücher.‘ Kam ohne raus. Lametta fand das auch komisch.“" },
      { cue: "Zu Lotte", line: "„Das Glas hat Emil ihm geschenkt. Du hast Emils Augen, Kind.“" },
    ],
    4: [{ cue: "Schlussplädoyer", line: "„Ich bin alt, nicht blind. Ich klage an: …“" }],
  },
};

export function fillNames(text, names) {
  return text.replace(/\{(\w+)\}/g, (_, id) => names[id] ?? id);
}
