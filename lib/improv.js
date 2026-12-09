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
    vibe: "Selbstverliebter Arzt. Erklärt alles medizinisch, macht schlechte Witze und lacht selbst darüber.",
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
    vibe: "Freundliche, neugierige Ghostwriterin – nach außen hilfsbereit, innen eiskalt. Du spielst die Ermittlerin, um von dir abzulenken.",
    gags: ["Schreib ständig mit („Das ist gut fürs Buch“)", "Fass die Aussagen anderer zusammen – leicht verdreht", "Spiel die Betroffene: „Ich hatte ihn wirklich gern.“"],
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
  lotte: ["Ghostwriterin von Leopolds Memoiren „Der Weihnachtskönig“", "Stundenlange Interviews mit ihm", "Du willst wissen, wer ihm das angetan hat (lüge überzeugend!)"],
  inge: ["Leos große Schwester, 84", "Mehr Weihnachten gesehen als alle zusammen", "Stell Lametta vor (den leeren Stuhl)"],
};

// Pro Runde: must = muss raus (Fakten), push = Impro-Impulse, dodge = wenn man dich angreift
export const IMPROV = {
  viktoria: {
    1: {
      must: ["Du warst gegen 23:20 kurz bei Papa – „Geschäftliches“", "Danach „frische Luft“ (was genau: noch geheim)"],
      push: ["Grill Felix wegen Geld – er schwitzt", "Frag Joe, warum Papa ihn mehr mochte als dich", "Spiel die Genervte, die alles für Zeitverschwendung hält"],
      dodge: ["Du hättest Anwälte geschickt, keinen Punsch"],
    },
    2: {
      must: ["Gib den Streit zu („Über meine Leiche!“)", "23:42 hast du durchs Fenster jemanden im blinkenden Pulli im Sessel gesehen, der Papa etwas Kleines, Schwarzes hinhielt"],
      push: ["Frag in die Runde: Wer hatte gestern einen blinkenden Pulli?", "Gib das heimliche Rauchen erst zu, wenn man dich drängt – peinlich berührt"],
    },
    3: {
      must: ["Gib den geplanten Verkauf an HollyCorp (900 Mio.) zu – aber kein Mord"],
      push: ["Nach dem Brief: Wer ist „Charlotte“?", "Ordne die Zeitleiste wie ein Quartalsbericht: Wer war zwischen 23:35 und 23:50 drin?"],
    },
    4: { push: ["Fass die Beweise sachlich zusammen wie in einem Meeting – dann zeig auf deine Verdächtige"] },
  },
  felix: {
    1: {
      must: ["Dein Alibi: Zimmer, Kopfhörer, neuer Track – du hast „nichts“ gehört"],
      push: ["Stichel gegen Margot & Henrik: Was machen die so oft im Wintergarten?", "Joe hat den Punsch gekocht – nur so gesagt", "Weich jeder Geldfrage mit Start-up-Sprech aus"],
    },
    2: {
      must: ["Das große Geständnis: Du warst um 23:50 in der Bibliothek, wolltest Geld aus dem Tresor", "Papa krächzte „Fe… lix…“ – du bist weggerannt", "WICHTIG: Das Glas war schon LEER, als du kamst", "Du hast was Kleines, Hartes unter den Sessel gekickt"],
      push: ["Mach das Geständnis groß: Pause, Sonnenbrille ab", "Schulden bei „Gerd dem Schlitten“ (180.000 €) – nur unter Druck"],
    },
    3: {
      must: ["Leg den Umschlag „Türchen 24“ auf den Tisch – Siegel noch zu", "Lass jemand anderen vorlesen – du schaffst es nicht"],
      push: ["Reagier ehrlich auf den Brief: Ein Jahr am Ofen arbeiten? Deal."],
    },
    4: { push: ["Gib zu, was du verbockt hast – und betone: du kamst NACH dem Gift"] },
  },
  margot: {
    1: {
      must: ["Alibi: mit Henrik im Wintergarten Geschenke eingepackt, 23:30–Mitternacht", "Beiläufig: Jeder wusste, wo Leopolds Tabletten im Bad liegen"],
      push: ["Mach Viktoria wegen des Streits fertig", "Wenn man dich Goldgräberin nennt: beleidigt, aber elegant kontern"],
    },
    2: {
      must: ["Gib die Affäre mit Henrik zu", "Du hast Lotte nachmittags allein aus Leopolds Bad kommen sehen"],
      push: ["Schieb das Gutachten auf Henrik", "Frag Lotte vor allen: Was hast du im Bad gesucht?"],
    },
    3: {
      must: ["Gib den Gutachten-Plan zu (Leopold für unzurechnungsfähig erklären) – aus Angst, nicht aus Gier"],
      push: ["Reagier auf den Brief: Er wusste alles – und hat dich trotzdem nicht rausgeworfen"],
    },
    4: { push: ["Mach es dramatisch: Du erkennst, wer Angst hat zu stürzen"] },
  },
  henrik: {
    1: {
      must: ["Lies den „Ärztlichen Befund“ vor: Digoxin-Vergiftung, ein ganzer Blister fehlt", "Alibi: mit Margot im Wintergarten"],
      push: ["Frag Joe, wer nach ihm noch an den Punsch kam", "Verteidige dich: Du verschreibst auch Ibuprofen"],
    },
    2: {
      must: ["Gib die Affäre zu (ein bisschen stolz)", "BOMBE: Lotte hat dich beim Festessen gefragt, wie viele Tabletten gefährlich sind – 10 bis 15. Es fehlen 14."],
      push: ["Lass die Bombe wirken – such dir einen dramatischen Moment"],
    },
    3: {
      must: ["Medizinisch: Bruno hat um 23:15 probiert und lebt → Gift kam später, in der Bibliothek", "Gib das Gutachten zu – du hast es zerrissen"],
      push: ["Reagier auf den Brief („Golf ist kein Sport“) – gekränkt"],
    },
    4: { push: ["Stell eine „Diagnose“: Zugang zu Tabletten + Wissen über Dosis + im Zeitfenster da"] },
  },
  bruno: {
    1: {
      must: ["23:15 Punsch abgefüllt und probiert – einwandfrei", "23:30 in die Bibliothek gebracht, mit zwei Gläsern", "23:20 Streit Viktoria/Leopold gehört („Über meine Leiche!“)", "23:38 kam Joe aus der Bibliothek – mit Tränen und einem Lächeln"],
      push: ["Starte mit einem trockenen Witz übers giftfreie Raclette", "Wenn jemand „Der Butler war’s“ sagt: würdevoll beleidigt"],
    },
    2: {
      must: ["In Lottes Tasche lag ein Ausweis: Charlotte Brandt"],
      push: ["Bring es beiläufig, als wäre es nichts – „Ich frage nie nach. Bis jetzt.“", "Bei Fragen zum Weinkeller: sehr kurz angebunden"],
    },
    3: {
      must: ["Zieh deinen Loszettel der Pulli-Verlosung raus: Den blinkenden Elch hat Frau Sonnenschein bekommen", "Gib den Weinverkauf zu – für die Behandlung deiner Tochter Kasia"],
      push: ["Werd emotional: Leopold wusste es und hat dir den Rest geschenkt"],
    },
    4: { push: ["31 Jahre Menschenkenntnis: Erzähl, woran du Lügner erkennst – dann klag an"] },
  },
  joe: {
    1: {
      must: ["Punsch um 22:30 gekocht, Bruno hat ihn abgefüllt", "23:35 Lebkuchen gebracht: Karaffe voll, Gläser leer, Leopold gut drauf"],
      push: ["Frag Lotte, was sie in den Interviews wirklich wissen wollte", "Wenn jemand nach den Tränen fragt: abblocken („Darf ein Koch nicht gerührt sein?“)"],
    },
    2: {
      must: ["Leopold sagte: „Ich erwarte gleich noch Besuch – die letzte Interviewstunde“", "23:39 kam dir Lotte auf der Treppe entgegen, Richtung Bibliothek"],
      push: ["Konfrontier Lotte direkt: Du warst doch angeblich in deinem Zimmer?"],
    },
    3: {
      must: ["Probier vor allen das Tiramisu", "Dein Geständnis: Du bist Johannes, Leopolds Enkel (Sohn von Clara). Er hat dich erkannt."],
      push: ["Nach dem Diktiergerät: „Ich weiß, wer Sie sind“ – das hat er auch zu dir gesagt. Zu wem noch?"],
    },
    4: { push: ["Persönlich werden: Du hattest deinen Opa nur drei Wochen"] },
  },
  lotte: {
    1: {
      must: ["Dein (falsches) Alibi: ab 23 Uhr allein im Zimmer, Interviews abgetippt"],
      push: ["Lenk auf Joe (Punsch) und Henrik (Tabletten)", "Spiel die Ermittlerin: Stell viele Fragen, schreib mit", "Sei nett – Mörderinnen sind selten unsympathisch"],
    },
    2: {
      must: [],
      push: ["Treppe? Du wolltest Tee holen", "Tablettenfrage? Recherche für Kapitel 14", "Name Brandt? Sonnenschein ist dein Autorenname", "Im Bad? Fotoalbum gesucht – Leopold hat ständig Sachen verlegt", "Brille? Lenk auf Felix’ Sonnenbrille oder Henriks Lesebrille", "Gegenangriff: Felix hat seinen sterbenden Vater liegen lassen!"],
    },
    3: {
      must: [],
      push: ["Diktiergerät? Ja, deins – aber vorgestern verloren", "Notfall, wenn es eng wird: Gib zu, kurz da gewesen zu sein – „Er lebte noch, als ich ging!“", "Nach dem Brief: Entscheide selbst – zusammenbrechen oder weiter pokern"],
    },
    4: { push: ["Lüg! Klag Felix an: Schulden, Tresor, Umschlag – wer einen Brief stiehlt, stiehlt auch ein Leben"] },
    5: { must: ["Steh auf und gesteh: Emil Brandt, das gestohlene Rezept, die Rache", "Die Pointe: Er wollte es zurückgeben – du hast 20 Minuten zu wenig gewartet"] },
  },
  inge: {
    1: { push: ["Frag Lotte: Kennen wir uns? Du kommst mir bekannt vor", "Murmel was über Emil und Käse"] },
    2: { must: ["Viertel vor zwölf kam „das Christkind“ aus der Bibliothek: blinkender Elch, Brille, sehr eilig"] },
    3: { must: ["Acht vor zwölf: Felix mit Umschlag unterm Pulli"], push: ["Schau Lotte lange an: „Du hast Emils Augen.“"] },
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
