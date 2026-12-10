// Impro-Hilfen: Statt fertiger Sätze bekommt jede Person Spielstil + Stichpunkte.
// Die alten Skriptsätze (scripts.js) bleiben als "Beispielsätze" zum Aufklappen.

// Spielstil je Figur: wie du sie spielst + Running Gags
export const STYLE = {
  viktoria: {
    vibe: "Eiskalte CEO. Spricht in kurzen Sätzen, schaut ständig aufs Handy, behandelt alle wie Angestellte.",
    gags: ["„Nächste Frage.“", "Alles in Business-Sprache („Das ist nicht mein KPI“)", "Droht Leuten mit Kündigung – auch denen, die nicht für dich arbeiten"],
  },
  felix: {
    vibe: "Großspuriger Influencer-Sohn. Sonnenbrille bleibt auf, redet laut, wird bei Druck sofort nervös.",
    gags: ["Bewirb ständig „Lebkuchen Rush“", "Nenn alle „Bro“ – auch Margot", "Wenn’s eng wird: Sonnenbrille zurechtrücken und Thema wechseln"],
  },
  margot: {
    vibe: "Dramatische Ex-Eiskunstläuferin. Elegant, spitz, jede Antwort ist eine kleine Show.",
    gags: ["Erwähn die Bronzemedaille 1998 bei jeder Gelegenheit", "Nenn alle „Schätzchen“", "Bei Anschuldigungen: theatralisch an die Brust fassen"],
  },
  henrik: {
    vibe: "Charmanter, selbstverliebter Arzt. Ruhig, kompetent, hilfsbereit – der Letzte, den man verdächtigt. Macht schlechte Witze und lacht selbst darüber.",
    gags: ["Stelle Diagnosen über die anderen („Sie schwitzen – Stresssymptom“)", "Golf-Anekdoten, die niemand hören will", "„Das war ein Witz.“ nach jedem Satz, der keiner war"],
  },
  bruno: {
    vibe: "Würdevoller Butler. Spricht förmlich (Sie, Herr/Frau), sieht alles, sagt nur das Nötigste – mit trockenem Humor.",
    gags: ["Schenk ständig nach, auch ungefragt", "Siez alle, auch die Gastgeberin", "„Ich frage nie nach.“ – und dann weißt du doch alles"],
  },
  joe: {
    vibe: "Sympathischer, leicht chaotischer Koch. Warmherzig, wird emotional, wenn es um Leopold geht.",
    gags: ["Kommentier das Essen der anderen („Zu viel Käse, das ist ein Hilferuf“)", "Verteidige deinen Punsch wie ein Kind", "Wechsle bei unangenehmen Fragen zu Kochtipps"],
  },
  lotte: {
    vibe: "Neugierige Ghostwriterin mit zu vielen Geheimnissen. Charmant, aber zunehmend nervös – alles spricht gegen dich, obwohl du unschuldig bist.",
    gags: ["Schreib ständig mit („Das ist gut fürs Buch“)", "Fass die Aussagen anderer zusammen – leicht verdreht", "Droh scherzhaft: „Das kommt alles ins Buch.“"],
  },
  inge: {
    vibe: "Scheinbar verwirrte alte Tante. Plappert scheinbar Unsinn – der in Wahrheit messerscharf ist.",
    gags: ["Sprich mit Lametta, dem unsichtbaren Kater", "Verwechsle Namen absichtlich", "Erzähl Anekdoten von 1965"],
  },
};

// Stichpunkte für die Vorstellung (in eigenen Worten)
export const SPEECH_POINTS = {
  viktoria: ["Name, CEO von Engelhardt Lebkuchen", "Papa nannte dich „Eiskönigin“", "Du willst das hier schnell klären – du hast Termine"],
  felix: ["DJ Felix Navidad, 41.000 Follower", "Gründer von „Lebkuchen Rush“ (Energydrink mit Zimt)", "Mit Papa gab es „finanzielle Differenzen“"],
  margot: ["Witwe, 6 Jahre mit Leopold verheiratet", "Bronze bei der EM 1998", "Ja, es gibt einen Ehevertrag – geht keinen was an"],
  henrik: ["Dr. Lux, 15 Jahre Leopolds Arzt und Golfpartner", "Du hast den Tod festgestellt", "Ein schlechter Arztwitz zum Schluss"],
  bruno: ["31 Jahre Butler im Haus", "Du weißt von allen Skandalen", "„Der Butler war’s“? Nein – der Butler war beim Silber"],
  joe: ["Koch, gelernt in Turin & Zermatt (daher Raclette & Tiramisu)", "Erst seit 3 Wochen im Haus", "Ja, du hast den Punsch gekocht – aber kein Gift"],
  lotte: ["Ghostwriterin von Leopolds Memoiren „Der Weihnachtskönig“", "Stundenlange Interviews mit ihm", "Du willst wissen, wer ihm das angetan hat"],
  inge: ["Leos große Schwester, 84", "Mehr Weihnachten gesehen als alle zusammen", "Stell Lametta vor (den leeren Stuhl)"],
};

// Pro Runde: must = muss raus (Fakten), push = Impro-Impulse, dodge = wenn man dich angreift
export const IMPROV = {
  viktoria: {
    1: {
      must: ["Du warst um 23:20 kurz bei Papa – „Geschäftliches“"],
      push: ["Grill Felix wegen Geld", "Frag Joe, warum Papa ihn so mochte", "Spiel die Genervte, die alles für Zeitverschwendung hält"],
      dodge: ["Du hättest Anwälte geschickt, keinen Punsch"],
    },
    2: {
      must: ["Der Streit („Über meine Leiche!“)", "23:42 durchs Fenster: jemand im blinkenden Pulli im Sessel, mit kleinem schwarzem Ding; Papa schenkte gut gelaunt Punsch ein"],
      push: ["Frag: Wer hatte gestern einen blinkenden Pulli?", "Das heimliche Rauchen erst zugeben, wenn man dich drängt"],
    },
    3: {
      must: ["Der HollyCorp-Deal (900 Mio.)", "Papa gab der Person sein Königsglas und trank selbst aus dem schlichten Glas"],
      push: ["Stell die große Frage: Für wen war das schlichte Glas gedacht?"],
    },
    4: { push: ["Sachlich wie im Meeting: Wenn das Gift im Gästeglas war, wem galt es – und wer kam ans Tablett?"] },
  },
  felix: {
    1: {
      must: ["Alibi: Zimmer, Kopfhörer, neuer Track"],
      push: ["Stichel gegen Margot & Henrik und den Wintergarten", "Weich jeder Geldfrage mit Start-up-Sprech aus"],
    },
    2: {
      must: ["23:50 in der Bibliothek, Tresor, Papa krächzte „Fe… lix…“, du bist weggerannt", "WICHTIG: Du hast einen großen Schluck aus der Karaffe getrunken – und lebst! Das Gift war NICHT in der Karaffe", "Du hast was Kleines unter den Sessel gekickt"],
      push: ["Mach das Geständnis groß: Pause, Sonnenbrille ab", "Konfrontier Henrik: Warum hat er „Karaffe“ gesagt?"],
    },
    3: {
      must: ["Leg den Umschlag „Türchen 24“ auf den Tisch – Siegel noch zu – und lass jemand anderen vorlesen"],
      push: ["Reagier auf den Brief: Ein Jahr am Ofen? Deal."],
    },
    4: { push: ["Du bist der lebende Beweis, dass der Befund gelogen war"] },
  },
  margot: {
    1: {
      must: ["Alibi (geflunkert): ab 23:15 mit Henrik im Wintergarten"],
      push: ["Mach Viktoria wegen des Streits fertig", "Wenn man dich Goldgräberin nennt: beleidigt, aber elegant kontern"],
    },
    2: {
      must: ["Die Affäre mit Henrik", "Lotte kam nachmittags allein aus Leopolds Bad"],
      push: ["Schieb das Gutachten auf Henrik", "Frag Lotte vor allen: Was hast du im Bad gesucht?"],
    },
    3: {
      must: ["Das Gutachten und die 50.000 €", "Henrik kam erst um 23:30, „mit Eis aus der Anrichte“ – ohne Eis", "Lotte hat Henrik beim Essen nie angesprochen – du saßt neben ihm"],
      push: ["Spiel den Zwiespalt: Du liebst ihn – und merkst gerade, dass er lügt"],
    },
    4: { push: ["Dramatisch und traurig: Du erkennst, wer Angst hat zu stürzen"] },
  },
  henrik: {
    1: {
      must: ["Lies den „Ärztlichen Befund“ vor (Gift in der Karaffe, Blister fehlt im Bad – beides gelogen)", "Alibi: ab 23:15 mit Margot im Wintergarten"],
      push: ["Lenk auf Lotte: Sie war um 23:45 verabredet!", "Frag Joe, wer an den Punsch kam", "Wirk hilfsbereit und kompetent – der nette Doktor"],
    },
    2: {
      push: ["Gib die Affäre zu – das macht dich menschlich", "Bring deine erfundene Bombe: Lotte habe dich nach der tödlichen Dosis gefragt", "Wenn Felix lebt: „Dann war es eben im Glas – und wer saß am Glas? Lotte!“"],
      dodge: ["Eiswürfel? „Ich wollte Margot einen Gin machen.“"],
    },
    3: {
      push: ["Volle Tablettenschachtel? „Ich habe mich verzählt, ich stand unter Schock.“", "Ärztemuster? „Meine Tasche stand offen in der Halle.“", "Das Gutachten darfst du zugeben – lenk damit vom Mord ab"],
      dodge: ["Kapitel 14? „Üble Nachrede. Leopold war alt und hat Geschichten erfunden.“"],
    },
    4: { push: ["Lüg! Klag Lotte an: falscher Name, allein mit dem Opfer, Elchpulli mit Blister, geflüchtet"] },
    5: { must: ["Steh auf und gesteh: 2019, Kapitel 14, das Gift im Gästeglas für Lotte", "Die Pointe: Du hast den Einzigen getötet, der dein Geheimnis jahrelang bewahrt hat"] },
  },
  bruno: {
    1: {
      must: ["23:15 Punsch abgefüllt und probiert – einwandfrei", "Auf dem Tablett: Königsglas für den Herrn, schlichtes Gästeglas für Frau Sonnenschein", "23:20 Streit Viktoria/Leopold gehört, 23:30 Tablett gebracht, 23:38 Joe mit Tränen"],
      push: ["Starte mit einem trockenen Witz übers giftfreie Raclette", "Wenn jemand „Der Butler war’s“ sagt: würdevoll beleidigt"],
    },
    2: {
      must: ["In Lottes Tasche lag ein Ausweis: Charlotte Brandt", "Das Tablett stand 23:15–23:30 unbeaufsichtigt in der Anrichte"],
      push: ["Gib es zerknirscht zu – du hast dem Streit gelauscht"],
    },
    3: {
      must: ["Dein Loszettel: Den blinkenden Elch hatte Frau Sonnenschein", "Zähl die Tablettenschachtel aus dem Bad nach: nichts fehlt", "Den Weinverkauf für deine Tochter Kasia"],
      push: ["Stell den Doktor höflich, aber eiskalt zur Rede"],
    },
    4: { push: ["31 Jahre Menschenkenntnis: Erzähl, woran du Lügner erkennst – dann klag an"] },
  },
  joe: {
    1: {
      must: ["Punsch um 22:30 gekocht, Bruno hat abgefüllt", "23:35 Lebkuchen gebracht: Karaffe voll, Gläser leer, Leopold bester Laune"],
      push: ["Verteidige deinen Punsch wie ein Kind", "Bei Fragen nach den Tränen: abblocken"],
    },
    2: {
      must: ["23:39 kam dir Lotte auf der Treppe entgegen", "23:22 kam Henrik aus der Anrichte – „Eiswürfel“, aber die Eismaschine steht in der Küche"],
      push: ["Bring Henrik erst beiläufig, wenn Bruno das unbeaufsichtigte Tablett erwähnt hat"],
    },
    3: {
      must: ["Tiramisu vorkosten", "Du bist Johannes, Leopolds Enkel", "Opa sagte: „Lotte kriegt heute mein Königsglas.“ Er hat absichtlich getauscht"],
      push: ["Stell die Frage: Wer wollte Lotte umbringen?"],
    },
    4: { push: ["Persönlich: Opa ist gestorben, weil er nett sein wollte"] },
  },
  lotte: {
    1: {
      must: ["Dein (geflunkertes) Alibi: Du bist nicht zum Interview gegangen, warst im Zimmer"],
      push: ["Spiel die neugierige Biografin: Fragen stellen, mitschreiben", "Lass durchblicken, dass du über ALLE hier Dinge weißt – fürs Buch"],
    },
    2: {
      must: ["Bestreite Henriks Tablettenfrage – das hat es nie gegeben, du saßt am anderen Tischende"],
      push: ["Treppe? Tee holen. Bad? Fotoalbum. Brandt? Autorenname.", "Werd langsam nervös – alles spricht gegen dich"],
    },
    3: {
      must: ["Du bist Charlotte Brandt. Du warst um 23:41 bei Leopold.", "Er gab dir sein Königsglas und trank aus deinem Glas", "Kapitel 14: Henriks tote Patientin 2019 – du hast ihn am 23. darauf angesprochen"],
      push: ["Der große Moment: Begreif laut, dass das Gift für DICH war"],
    },
    4: { push: ["Du weißt, wer dich umbringen wollte – sag es mit voller Wucht"] },
  },
  inge: {
    1: { push: ["Frag Lotte: Kennen wir uns?", "Murmel was über Emil und Käse"] },
    2: { must: ["Viertel vor zwölf kam „das Christkind“ aus der Bibliothek: blinkender Elch, Brille, sehr eilig"] },
    3: {
      must: ["Acht vor zwölf: Felix mit Umschlag", "Nach dem Schrei: der Doktor in der Wäschekammer, „Handtücher“, kam ohne raus", "Das Königsglas war Emils Geschenk"],
      push: ["Schau Lotte lange an: „Du hast Emils Augen.“"],
    },
    4: { push: ["Kurz und trocken: Alt, nicht blind"] },
  },
};

export const IMPRO_RULES = [
  "Nichts auswendig lernen. Sag es in deinen Worten – so wie deine Figur reden würde.",
  "„Muss raus“ ist Pflicht (sonst ist der Fall nicht lösbar). Wann und wie, entscheidest du.",
  "Alles andere darfst du erfinden – solange es den Fakten nicht widerspricht.",
  "Ja-und statt Nein: Wenn jemand dir etwas andichtet, spiel mit, wenn es nicht deinem Geheimnis widerspricht.",
  "Halte Geheimnisse zurück, bis man dich drängt – oder bis es dramatisch passt.",
];
