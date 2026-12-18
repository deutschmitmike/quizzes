// ===== Steckbrief: Liam (angelegt mit neue_gruppe.py, Vorlage mia-olivia; Einstellungen wie Lois, Mike 2026-12-17: 25 Karten, stapeln, nur Richtig./Falsch.) =====
// Einstellungen (CFG) und Inhalte dieser Gruppe. Der Kern liegt in src/engine.js.
const GROUP={
 "name": "Liam",
 "folder": "liam",
 "key": "liam_v1",
 "teacherKey": "liam_lehrer_v1",
 "lbPath": "lb/__liam",
 "savePath": "save/__liam",
 "mascot": false,
 "critters": false,
 "allOpen": true,
 "intros": false,
 "typedRecall": true,
 "teenPron": true,
 "weekView": true,
 "names": [
  "Liam"
 ],
 "allowSkip": false,
 "extraRounds": false,
 "stapeln": true,
 "stufeOffset": 69,
 "praise": [
  "Richtig."
 ],
 "gentle": [
  "Falsch."
 ],
 "geratenNach": "",
 "roundStart": [
  30,
  15,
  30
 ],
 "roundFull": [
  30,
  15,
  30
 ],
 "roundStartDays": 7,
 "verbenZuerst": [],
 "adjDatPrep": "von",
 "cardWord": "Karten",
 "focusOpts": [
  [
   70,
   "Verb passt zur Person"
  ],
  [
   71,
   "Präteritum mit -te"
  ],
  [
   72,
   "Präteritum: starke Verben"
  ],
  [
   73,
   "Im Präteritum bleiben"
  ],
  [
   74,
   "Trennbare Verben"
  ],
  [
   75,
   "als, wenn oder wann"
  ],
  [
   76,
   "Perfekt"
  ],
  [
   77,
   "Verben mit Präpositionen"
  ],
  [
   78,
   "sich oder nicht?"
  ],
  [
   79,
   "Worauf? Auf wen?"
  ],
  [
   80,
   "Passiv"
  ],
  [
   81,
   "Satzzeichen"
  ],
  [
   82,
   "Groß oder klein"
  ],
  [
   83,
   "Bericht"
  ],
  [
   84,
   "Verben mit Dativ"
  ],
  [
   85,
   "mich oder mir? ihn oder ihm?"
  ],
  [
   86,
   "Artikel und Endungen"
  ],
  [
   87,
   "Wo? Wohin?"
  ],
  [
   88,
   "Genitiv"
  ],
  [
   89,
   "Sätze mit der, den, dem"
  ],
  [
   90,
   "Sätze verbinden"
  ],
  [
   91,
   "Plusquamperfekt"
  ],
  [
   92,
   "würde, wäre, hätte"
  ],
  [
   93,
   "das oder dass"
  ],
  [
   94,
   "Komma"
  ],
  [
   95,
   "Nomen aus Verben"
  ]
 ],
 "zh": false,
 "topicGroups": [
  [
   [
    70
   ]
  ],
  [
   [
    71
   ]
  ],
  [
   [
    72
   ]
  ],
  [
   [
    73
   ]
  ],
  [
   [
    74
   ]
  ],
  [
   [
    75
   ]
  ],
  [
   [
    76
   ]
  ],
  [
   [
    77
   ]
  ],
  [
   [
    78
   ]
  ],
  [
   [
    79
   ]
  ],
  [
   [
    80
   ]
  ],
  [
   [
    81
   ]
  ],
  [
   [
    82
   ]
  ],
  [
   [
    83
   ]
  ],
  [
   [
    84
   ]
  ],
  [
   [
    85
   ]
  ],
  [
   [
    86
   ]
  ],
  [
   [
    87
   ]
  ],
  [
   [
    88
   ]
  ],
  [
   [
    89
   ]
  ],
  [
   [
    90
   ]
  ],
  [
   [
    91
   ]
  ],
  [
   [
    92
   ]
  ],
  [
   [
    93
   ]
  ],
  [
   [
    94
   ]
  ],
  [
   [
    95
   ]
  ]
 ],
 "topicWeights": [
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2,
  2
 ],
 "sound": false,
 "wochenZiel": 7,
 "minKaertchen": 3,
 "falscheKaertchen": true,
 "kaertchenEinzeln": true,
 "zielWort": [
  "Karte",
  "Karten"
 ],
 "rundeProName": {},
 "beispielName": null,
 "nameMap": {
  "Mia": "Liam"
 }
};
// Stufe 3: Wechselpräpositionen (in/auf/an) - Wo? = Dativ, Wohin? = Akkusativ
// jeder Rahmen hat einen Nomen-Pool, das Wort wechselt -> Regel statt Satz auswendig
const W=[
 {pre:"Olivia legt das Handy",prep:"auf",c:"akk",h:"Wohin?",pool:["Tisch","Schreibtisch","Sofa","Bett"]},{pre:"Das Handy liegt",prep:"auf",c:"dat",h:"Wo?",pool:["Tisch","Schreibtisch","Sofa","Bett"]},
 {pre:"Mia stellt die Tasche",prep:"auf",c:"akk",h:"Wohin?",pool:["Stuhl","Tisch","Boden"]},{pre:"Die Tasche steht",prep:"auf",c:"dat",h:"Wo?",pool:["Stuhl","Tisch","Boden"]},
 {pre:"Olivia geht",prep:"in",c:"akk",h:"Wohin?",pool:["Bibliothek","Küche","Kino","Stadt"]},{pre:"Olivia ist",prep:"in",c:"dat",h:"Wo?",pool:["Bibliothek","Küche","Kino","Stadt"]},
 {pre:"Mia hängt die Jacke",prep:"an",c:"akk",h:"Wohin?",pool:["Tür","Wand"]},{pre:"Die Jacke hängt",prep:"an",c:"dat",h:"Wo?",pool:["Tür","Wand"]},
 {pre:"Wir ziehen",prep:"in",c:"akk",h:"Wohin?",pool:["Stadt","Dorf"]},{pre:"Wir wohnen",prep:"in",c:"dat",h:"Wo?",pool:["Stadt","Dorf","Wohnung"]},
 {pre:"Olivia setzt sich",prep:"auf",c:"akk",h:"Wohin?",pool:["Sofa","Bank","Sessel"]},{pre:"Olivia sitzt",prep:"auf",c:"dat",h:"Wo?",pool:["Sofa","Bank","Sessel"]},
 {pre:"Mia steckt den Schlüssel",prep:"in",c:"akk",h:"Wohin?",pool:["Tasche","Rucksack","Brieftasche"]},{pre:"Der Schlüssel ist",prep:"in",c:"dat",h:"Wo?",pool:["Tasche","Rucksack","Brieftasche"]},
 {pre:"Olivia schreibt die Lösung",prep:"an",c:"akk",h:"Wohin?",pool:["Tafel"]},{pre:"Die Lösung steht",prep:"an",c:"dat",h:"Wo?",pool:["Tafel"]},
 {pre:"Mia legt das Heft",prep:"in",c:"akk",h:"Wohin?",pool:["Schublade","Rucksack","Schultasche"]},{pre:"Das Heft liegt",prep:"in",c:"dat",h:"Wo?",pool:["Schublade","Rucksack","Schultasche"]},
 {pre:"Die Katze legt sich",prep:"auf",c:"akk",h:"Wohin?",pool:["Schreibtisch","Regal","Sofa"]},{pre:"Die Katze schläft",prep:"auf",c:"dat",h:"Wo?",pool:["Schreibtisch","Regal","Sofa"]},
 {pre:"Olivia geht",prep:"an",c:"akk",h:"Wohin?",pool:["Fenster","Tafel"]},{pre:"Olivia steht",prep:"an",c:"dat",h:"Wo?",pool:["Fenster","Tafel"]},
 {pre:"Wir gehen",prep:"in",c:"akk",h:"Wohin?",pool:["Restaurant","Museum","Theater"]},{pre:"Wir sind",prep:"in",c:"dat",h:"Wo?",pool:["Restaurant","Museum","Theater"]},
 {pre:"Mia stellt das Fahrrad",prep:"in",c:"akk",h:"Wohin?",pool:["Garage","Keller"]},{pre:"Das Fahrrad steht",prep:"in",c:"dat",h:"Wo?",pool:["Garage","Keller"]},
 {pre:"Olivia hängt das Foto",prep:"an",c:"akk",h:"Wohin?",pool:["Wand","Tür","Schrank"]},{pre:"Das Foto hängt",prep:"an",c:"dat",h:"Wo?",pool:["Wand","Tür","Schrank"]},
 {pre:"Mia steigt",prep:"in",c:"akk",h:"Wohin?",pool:["Bus","Zug","Auto","Taxi"]},{pre:"Mia sitzt",prep:"in",c:"dat",h:"Wo?",pool:["Bus","Zug","Auto","Taxi"]},
 {pre:"Die Familie fährt",prep:"an",c:"akk",h:"Wohin?",pool:["Meer","Strand"]},{pre:"Die Familie ist",prep:"an",c:"dat",h:"Wo?",pool:["Meer","Strand"]},
 {pre:"Olivia stellt sich",prep:"auf",c:"akk",h:"Wohin?",pool:["Brücke","Platz"]},{pre:"Olivia steht",prep:"auf",c:"dat",h:"Wo?",pool:["Brücke","Platz"]},
 {pre:"Mia stellt die Flasche",prep:"in",c:"akk",h:"Wohin?",pool:["Kühlschrank"]},{pre:"Die Flasche steht",prep:"in",c:"dat",h:"Wo?",pool:["Kühlschrank"]},
 {pre:"Olivia legt das Tablet",prep:"auf",c:"akk",h:"Wohin?",pool:["Tisch","Bett","Sofa"]},{pre:"Das Tablet liegt",prep:"auf",c:"dat",h:"Wo?",pool:["Tisch","Bett","Sofa"]},
 {pre:"Mia muss noch",prep:"in",c:"akk",h:"Wohin?",pool:["Apotheke","Bäckerei","Bibliothek"]},{pre:"Mia arbeitet",prep:"in",c:"dat",h:"Wo?",pool:["Apotheke","Bäckerei","Bibliothek"]},
 {pre:"Olivia steigt",prep:"auf",c:"akk",h:"Wohin?",pool:["Berg","Turm"]},{pre:"Olivia steht",prep:"auf",c:"dat",h:"Wo?",pool:["Berg","Turm"]},
 {pre:"Wir ziehen",prep:"in",c:"akk",h:"Wohin?",pool:["Wohnung","Stadt","Haus"]},{pre:"Wir leben",prep:"in",c:"dat",h:"Wo?",pool:["Wohnung","Stadt","Haus"]},
 {pre:"Olivia gießt Wasser",prep:"in",c:"akk",h:"Wohin?",pool:["Glas","Topf","Kanne"]},{pre:"Das Wasser ist",prep:"in",c:"dat",h:"Wo?",pool:["Glas","Topf","Kanne"]},
 {pre:"Der Vogel fliegt",prep:"auf",c:"akk",h:"Wohin?",pool:["Dach","Balkon","Mauer"]},{pre:"Der Vogel sitzt",prep:"auf",c:"dat",h:"Wo?",pool:["Dach","Balkon","Mauer"]},
 {pre:"Mia schiebt den Stuhl",prep:"an",c:"akk",h:"Wohin?",pool:["Tisch","Wand"]},{pre:"Der Stuhl steht",prep:"an",c:"dat",h:"Wo?",pool:["Tisch","Wand"]},
 {pre:"Olivia legt die Brille",prep:"auf",c:"akk",h:"Wohin?",pool:["Schreibtisch","Regal"]},{pre:"Die Brille liegt",prep:"auf",c:"dat",h:"Wo?",pool:["Schreibtisch","Regal"]},
 {pre:"Die Klasse kommt",prep:"in",c:"akk",h:"Wohin?",pool:["Halle","Museum","Klassenzimmer"]},{pre:"Die Klasse ist",prep:"in",c:"dat",h:"Wo?",pool:["Halle","Museum","Klassenzimmer"]},
 {pre:"Mia hängt die Lampe",prep:"an",c:"akk",h:"Wohin?",pool:["Decke"]},{pre:"Die Lampe hängt",prep:"an",c:"dat",h:"Wo?",pool:["Decke"]},
 {pre:"Olivia legt den Ball",prep:"in",c:"akk",h:"Wohin?",pool:["Korb","Kiste"]},{pre:"Der Ball liegt",prep:"in",c:"dat",h:"Wo?",pool:["Korb","Garten"]},
 // 2026-09-28 Mike: mehr Alltagssaetze mit legen/liegen, stellen/stehen, haengen, setzen/sitzen, stecken
 {pre:"Olivia legt das Heft",prep:"auf",c:"akk",h:"Wohin?",pool:["Tisch", "Schreibtisch", "Bett"]},{pre:"Das Heft liegt",prep:"auf",c:"dat",h:"Wo?",pool:["Tisch", "Schreibtisch", "Bett"]},
 {pre:"Mia stellt die Milch",prep:"in",c:"akk",h:"Wohin?",pool:["Kühlschrank"]},{pre:"Die Milch steht",prep:"in",c:"dat",h:"Wo?",pool:["Kühlschrank"]},
 {pre:"Olivia hängt die Jacke",prep:"an",c:"akk",h:"Wohin?",pool:["Haken", "Tür"]},{pre:"Die Jacke hängt",prep:"an",c:"dat",h:"Wo?",pool:["Haken", "Tür"]},
 {pre:"Mia steckt das Handy",prep:"in",c:"akk",h:"Wohin?",pool:["Tasche", "Rucksack"]},{pre:"Das Handy steckt",prep:"in",c:"dat",h:"Wo?",pool:["Tasche", "Rucksack"]},
 {pre:"Olivia setzt sich",prep:"neben",c:"akk",h:"Wohin?",pool:["Oma", "Tante", "Lehrerin"]},{pre:"Olivia sitzt",prep:"neben",c:"dat",h:"Wo?",pool:["Oma", "Tante", "Lehrerin"]},
 {pre:"Mia stellt den Schulranzen",prep:"neben",c:"akk",h:"Wohin?",pool:["Tür", "Bett", "Schreibtisch"]},{pre:"Der Schulranzen steht",prep:"neben",c:"dat",h:"Wo?",pool:["Tür", "Bett", "Schreibtisch"]},
 {pre:"Olivia legt die Hausschuhe",prep:"unter",c:"akk",h:"Wohin?",pool:["Bett", "Schreibtisch", "Stuhl"]},{pre:"Die Hausschuhe liegen",prep:"unter",c:"dat",h:"Wo?",pool:["Bett", "Schreibtisch", "Stuhl"]},
 {pre:"Mia hängt das Poster",prep:"über",c:"akk",h:"Wohin?",pool:["Bett", "Sofa", "Schreibtisch"]},{pre:"Das Poster hängt",prep:"über",c:"dat",h:"Wo?",pool:["Bett", "Sofa", "Schreibtisch"]},
 {pre:"Olivia stellt das Fahrrad",prep:"vor",c:"akk",h:"Wohin?",pool:["Haus", "Schule", "Garage"]},{pre:"Das Fahrrad steht",prep:"vor",c:"dat",h:"Wo?",pool:["Haus", "Schule", "Garage"]},
 {pre:"Mia legt den Schlüssel",prep:"hinter",c:"akk",h:"Wohin?",pool:["Vase", "Lampe"]},{pre:"Der Schlüssel liegt",prep:"hinter",c:"dat",h:"Wo?",pool:["Vase", "Lampe"]},
 {pre:"Olivia steckt den Brief",prep:"in",c:"akk",h:"Wohin?",pool:["Briefkasten"]},{pre:"Der Brief liegt",prep:"in",c:"dat",h:"Wo?",pool:["Briefkasten"]},
 {pre:"Mia legt das Brot",prep:"auf",c:"akk",h:"Wohin?",pool:["Teller"]},{pre:"Das Brot liegt",prep:"auf",c:"dat",h:"Wo?",pool:["Teller"]},
 {pre:"Olivia gießt den Saft",prep:"in",c:"akk",h:"Wohin?",pool:["Glas", "Becher", "Tasse"]},{pre:"Der Saft ist",prep:"in",c:"dat",h:"Wo?",pool:["Glas", "Becher", "Tasse"]},
 {pre:"Mia setzt die Mütze",prep:"auf",c:"akk",h:"Wohin?",pool:["Kopf"]},{pre:"Die Mütze sitzt",prep:"auf",c:"dat",h:"Wo?",pool:["Kopf"]},
 {pre:"Olivia legt das Kissen",prep:"auf",c:"akk",h:"Wohin?",pool:["Sofa", "Stuhl", "Bett"]},{pre:"Das Kissen liegt",prep:"auf",c:"dat",h:"Wo?",pool:["Sofa", "Stuhl", "Bett"]},
 {pre:"Mia stellt die Schuhe",prep:"vor",c:"akk",h:"Wohin?",pool:["Tür"]},{pre:"Die Schuhe stehen",prep:"vor",c:"dat",h:"Wo?",pool:["Tür"]},
 {pre:"Olivia wirft den Müll",prep:"in",c:"akk",h:"Wohin?",pool:["Mülleimer", "Eimer"]},{pre:"Der Müll ist",prep:"in",c:"dat",h:"Wo?",pool:["Mülleimer", "Eimer"]},
 {pre:"Mia legt das Handy",prep:"neben",c:"akk",h:"Wohin?",pool:["Bett", "Teller", "Lampe"]},{pre:"Das Handy liegt",prep:"neben",c:"dat",h:"Wo?",pool:["Bett", "Teller", "Lampe"]},
 {pre:"Olivia stellt die Pflanze",prep:"an",c:"akk",h:"Wohin?",pool:["Fenster"]},{pre:"Die Pflanze steht",prep:"an",c:"dat",h:"Wo?",pool:["Fenster"]},
 {pre:"Mia hängt den Spiegel",prep:"an",c:"akk",h:"Wohin?",pool:["Wand", "Tür"]},{pre:"Der Spiegel hängt",prep:"an",c:"dat",h:"Wo?",pool:["Wand", "Tür"]},
 {pre:"Papa stellt das Auto",prep:"in",c:"akk",h:"Wohin?",pool:["Garage"]},{pre:"Das Auto steht",prep:"in",c:"dat",h:"Wo?",pool:["Garage"]},
 {pre:"Mia legt die Stifte",prep:"in",c:"akk",h:"Wohin?",pool:["Mäppchen", "Schublade"]},{pre:"Die Stifte liegen",prep:"in",c:"dat",h:"Wo?",pool:["Mäppchen", "Schublade"]},
 {pre:"Olivia legt die Fernbedienung",prep:"auf",c:"akk",h:"Wohin?",pool:["Sofa","Tisch"]},{pre:"Die Fernbedienung liegt",prep:"auf",c:"dat",h:"Wo?",pool:["Sofa","Tisch"]},
 {pre:"Olivia legt die Fernbedienung",prep:"unter",c:"akk",h:"Wohin?",pool:["Kissen"]},{pre:"Die Fernbedienung liegt",prep:"unter",c:"dat",h:"Wo?",pool:["Kissen"]}
];
// Stufe 4: Dativ-Präpositionen (mit, aus, bei, zu, von) - immer Dativ
const D=[
 {pre:"Mia fährt",prep:"mit",pool:["Bus","Zug","Fahrrad","Straßenbahn"]},
 {pre:"Olivia telefoniert",prep:"mit",pool:["Nachbarin","Tante","Oma","Lehrerin"]},
 {pre:"Mia schreibt",prep:"mit",pool:["Bleistift","Filzstift"]},
 {pre:"Olivia kommt",prep:"aus",pool:["Schule","Bibliothek","Kino"]},
 {pre:"Mia trinkt",prep:"aus",pool:["Flasche","Glas","Dose"]},
 {pre:"Olivia nimmt ein Heft",prep:"aus",pool:["Rucksack","Schublade","Schultasche"]},
 {pre:"Mia übernachtet",prep:"bei",pool:["Nachbarin","Oma","Tante"]},
 {pre:"Olivia ist heute",prep:"bei",pool:["Arzt","Ärztin","Friseur"]},
 {pre:"Mia jobbt",prep:"bei",pool:["Bäcker","Tante"]},
 {pre:"Olivia geht",prep:"zu",pool:["Arzt","Bäckerei","Apotheke","Haltestelle"]},
 {pre:"Mia fährt",prep:"zu",pool:["Bahnhof","Flughafen","Oma"]},
 {pre:"Olivia läuft schnell",prep:"zu",pool:["Bus","Haltestelle","U-Bahn"]},
 {pre:"Die Nachricht ist",prep:"von",pool:["Arzt","Nachbarin","Lehrerin","Ärztin"]},
 {pre:"Das Paket ist",prep:"von",pool:["Onkel","Tante","Oma"]},
 {pre:"Mia hat ein Geschenk",prep:"von",pool:["Opa","Tante","Onkel"]},
 {pre:"Olivia spricht",prep:"mit",pool:["Lehrer","Nachbarin","Arzt"]},
 {pre:"Wir essen",prep:"mit",pool:["Gabel","Löffel","Messer"]},
 {pre:"Mia kommt gerade",prep:"aus",pool:["Küche","Badezimmer","Garten"]},
 {pre:"Olivia wohnt",prep:"bei",pool:["Tante","Onkel","Oma"]},
 {pre:"Mia fährt",prep:"mit",pool:["Taxi","Schiff","U-Bahn"]},
 {pre:"Die Idee ist",prep:"von",pool:["Lehrerin","Onkel","Tante"]},
 {pre:"Olivia holt Wasser",prep:"aus",pool:["Kühlschrank","Küche"]},
 {pre:"Wir treffen uns",prep:"bei",pool:["Bäckerei","Kirche","Bank"]},
 {pre:"Mia geht heute",prep:"zu",pool:["Nachbarin","Oma","Arzt"]},
 {pre:"Olivia macht ein Foto",prep:"mit",pool:["Kamera","Handy","Tablet"]},
 {pre:"Mia bezahlt",prep:"mit",pool:["Karte","Handy"]},
 {pre:"Olivia kommt",prep:"mit",pool:["Hund","Tante","Oma"]},
 {pre:"Der Brief ist",prep:"von",pool:["Arzt","Schule","Bank"]}
];
// Stufe 5: Akkusativ-Präpositionen (für, ohne, durch, um, gegen) - immer Akkusativ
const A=[
 {pre:"Das Geschenk ist",prep:"für",pool:["Tante","Onkel","Oma","Nachbarin"]},
 {pre:"Mia kauft Blumen",prep:"für",pool:["Oma","Tante","Lehrerin"]},
 {pre:"Olivia lernt",prep:"für",pool:["Diktat"]},
 {pre:"Der Kuchen ist",prep:"für",pool:["Party","Geburtstag","Klasse"]},
 {pre:"Mia geht nie",prep:"ohne",pool:["Handy","Jacke","Schlüssel","Rucksack"]},
 {pre:"Olivia fährt",prep:"ohne",pool:["Onkel","Tante","Oma"]},
 {pre:"Mia läuft",prep:"durch",pool:["Park","Wald","Stadt"]},
 {pre:"Der Zug fährt",prep:"durch",pool:["Tal","Wald","Tunnel"]},
 {pre:"Wir gehen",prep:"um",pool:["Haus","Turm","Platz"]},
 {pre:"Der Hund läuft",prep:"um",pool:["Baum","Tisch","Auto"]},
 {pre:"Wir sitzen",prep:"um",pool:["Tisch","Feuer"]},
 {pre:"Der Ball fliegt",prep:"gegen",pool:["Wand","Tor","Fenster","Mauer"]},
 {pre:"Das Auto fährt",prep:"gegen",pool:["Zaun","Baum","Mauer"]},
 {pre:"Mia ist",prep:"gegen",pool:["Idee"]},
 {pre:"Das Futter ist",prep:"für",pool:["Katze","Hund","Pferd","Hamster"]},
 {pre:"Mia joggt",prep:"durch",pool:["Park","Wald"]},
 {pre:"Olivia schreibt eine Nachricht",prep:"für",pool:["Arzt","Lehrerin","Tante"]},
 {pre:"Der Brief ist",prep:"für",pool:["Nachbarin","Arzt","Onkel"]},
 {pre:"Wir laufen einmal",prep:"um",pool:["Haus","Garten","Schule"]},
 {pre:"Mia geht",prep:"ohne",pool:["Oma","Brille","Tasche"]},
 {pre:"Olivia fährt mit dem Rad",prep:"durch",pool:["Dorf","Stadt","Park"]},
 {pre:"Das ist",prep:"für",pool:["Onkel","Tante","Lehrer"]},
 {pre:"Der Hund rennt",prep:"durch",pool:["Garten","Wald"]},
 {pre:"Olivia geht",prep:"ohne",pool:["Jacke","Schal","Regenschirm"]}
];
// Stufe 7-10: Alltagsnomen fuer Jugendliche (16 der, 16 die, 16 das), abwechselnd der/die/das
const EXTRA=[
 "Laptop","Jacke","Handy","Rucksack","Tasche","Fahrrad","Pullover","Bluse","Buch","Schal","Brille","Heft",
 "Koffer","Lampe","Hemd","Schreibtisch","Hose","Auto","Schlüssel","Flasche","Tablet","Kalender","Kamera","Kleid",
 "Kopfhörer","Mütze","Bild","Mantel","Tasse","Sofa","Stuhl","Kette","T-Shirt","Fernseher","Gitarre","Geschenk",
 "Teppich","Decke","Foto","Spiegel","Tastatur","Glas","Becher","Kerze","Kissen","Drucker","Uhr","Ticket"];
// Stufe 9: sein/ihr - Besitzer er -> sein, sie -> ihr; bei die-Woertern + e. Nominativ.
const PER_ER=["der Vater","der Bruder","der Lehrer","Ben","Herr Wagner"];
const PER_SIE=["die Mutter","die Schwester","die Lehrerin","Mia","Olivia"];
// Stufe 10: wer tut was mit dem Nomen (wechselt je Wort)
const PAKK_WHO=["Mia","Olivia"], PAKK_VERB=["sieht","sucht","findet","braucht"];
const N_DER=["Laptop","Rucksack","Pullover","Schal","Koffer","Schreibtisch","Stuhl","Schlüssel","Kalender","Kopfhörer","Mantel","Kuchen","Fernseher","Teppich","Spiegel","Becher","Hut","Ball","Tisch","Füller"];
const N_DIE=["Jacke","Tasche","Uhr","Brille","Lampe","Hose","Flasche","Kamera","Mütze","Tasse","Kette","Gitarre","Decke","Tastatur","Torte","Pizza","Wohnung","Bluse","Schultasche","Kerze"];
const N_DAS=["Handy","Fahrrad","Buch","Heft","Kleid","Auto","Tablet","Hemd","Bild","Sofa","Bett","T-Shirt","Geschenk","Zimmer","Foto","Glas","Regal","Kissen","Spiel","Ticket"];
const NADJ={
 Laptop:["neu","schnell","alt","leicht","klein","schwer","kaputt","modern"], Rucksack:["schwer","groß","blau","neu","leicht","voll","leer","alt"],
 Pullover:["warm","weich","grau","neu","bunt","dick","alt","bequem"], Schal:["lang","warm","rot","weich","bunt","neu","dünn"],
 Koffer:["groß","schwer","leer","voll","alt","klein","blau","neu"], Schreibtisch:["groß","weiß","alt","praktisch","neu","klein","modern"],
 Stuhl:["bequem","alt","schwarz","neu","klein","hart","weiß"], "Schlüssel":["klein","alt","neu","schwer","lang"],
 Kalender:["neu","bunt","klein","alt","praktisch"], "Kopfhörer":["neu","schwarz","gut","laut","billig","alt","weiß"],
 Mantel:["warm","lang","schwarz","neu","schön","alt","dick"], Kuchen:["lecker","groß","süß","warm","frisch","klein"],
 Fernseher:["groß","flach","neu","alt","modern","kaputt","klein"], Teppich:["weich","bunt","groß","rund","alt","grau","neu"],
 Spiegel:["rund","groß","klein","alt","neu","schmal"], Becher:["voll","leer","bunt","heiß","klein","groß"],
 Hut:["schwarz","groß","alt","neu","klein","schön"], Ball:["rund","rot","neu","alt","klein","groß"],
 Tisch:["rund","groß","lang","alt","neu","klein","weiß"], "Füller":["neu","blau","schwarz","alt","schön","billig"],
 Jacke:["warm","neu","schwarz","dick","dünn","rot","alt","bequem"], Tasche:["schwer","groß","braun","neu","schwarz","voll","leer","klein"],
 Uhr:["neu","schön","rund","klein","alt","schwarz","modern"], Brille:["rund","neu","schwarz","stark","alt","klein"],
 Lampe:["hell","modern","klein","neu","alt","groß","weiß"], Hose:["lang","kurz","eng","weit","blau","neu","schwarz","bequem"],
 Flasche:["voll","leer","kalt","groß","klein","grün"], Kamera:["neu","klein","gut","modern","alt","schwer"],
 "Mütze":["warm","rot","bunt","dick","neu","weich"], Tasse:["heiß","voll","leer","bunt","groß","klein","weiß"],
 Kette:["lang","schön","dünn","kurz","alt","neu"], Gitarre:["neu","laut","alt","schön","braun","schwarz"],
 Decke:["warm","weich","dick","bunt","groß","neu"], Tastatur:["neu","laut","schwarz","kaputt","alt","klein"],
 Torte:["lecker","süß","groß","bunt","schön","frisch"], Pizza:["lecker","heiß","groß","warm","klein","frisch"],
 Wohnung:["groß","hell","klein","neu","schön","alt","modern"], Bluse:["weiß","neu","schön","bunt","dünn","blau"],
 Schultasche:["schwer","neu","bunt","voll","alt","groß"], Kerze:["rot","lang","weiß","dünn","dick","klein"],
 Handy:["neu","kaputt","alt","schnell","klein","groß","billig","modern"], Fahrrad:["neu","schnell","rot","alt","schwarz","kaputt","leicht"],
 Buch:["spannend","dick","dünn","neu","langweilig","interessant","alt","gut"], Heft:["neu","dünn","voll","leer","blau","alt"],
 Kleid:["schön","lang","rot","kurz","neu","schwarz","weiß"], Auto:["schnell","neu","alt","rot","groß","klein","kaputt"],
 Tablet:["neu","klein","schnell","alt","groß","kaputt"], Hemd:["weiß","blau","neu","sauber","alt","bunt"],
 Bild:["schön","bunt","groß","alt","klein","hässlich"], Sofa:["bequem","groß","weich","grau","alt","neu"],
 Bett:["bequem","weich","groß","klein","neu","alt"], "T-Shirt":["weiß","schwarz","neu","bunt","alt","weit"],
 Geschenk:["toll","groß","schön","klein","bunt"], Zimmer:["hell","groß","klein","schön","sauber","neu"],
 Foto:["schön","lustig","alt","neu","bunt","klein"], Glas:["voll","leer","kalt","groß","klein","sauber"],
 Regal:["groß","voll","leer","weiß","alt","neu","klein"], Kissen:["weich","bunt","groß","rund","klein","neu"],
 Spiel:["spannend","neu","lustig","schwer","langweilig","alt"], Ticket:["neu","billig","alt","gültig"]
};
const STAGES=[   // Liam (Mike 2026-12-17): Themen aus seinem Fehlerbild und den Unterrichtstabs; Stufe = 69 + Nummer in der Themenliste (Liam 70 bis 95, Joyce ab 96)
 {id:70,name:"Verb passt zur Person",desc:"er spielt, sie spielen, die Mannschaft spielt"},
 {id:71,name:"Präteritum mit -te",desc:"er spielte, sie spielten, er wartete"},
 {id:72,name:"Präteritum: starke Verben",desc:"sah, fand, schlief, traf, pfiff"},
 {id:73,name:"Im Präteritum bleiben",desc:"Er kam. Dann rief er an."},
 {id:74,name:"Trennbare Verben",desc:"Er ruft an. …, als er anrief."},
 {id:75,name:"als, wenn oder wann",desc:"Als ich klein war, … Wenn es regnet, … Wann kommst du?"},
 {id:76,name:"Perfekt",desc:"ich habe gespielt, er ist gefahren, sie hat angerufen"},
 {id:77,name:"Verben mit Präpositionen",desc:"warten auf, träumen von, sich freuen über"},
 {id:78,name:"sich oder nicht?",desc:"sich freuen, aber: warten, antworten"},
 {id:79,name:"Worauf? Auf wen?",desc:"Sache: darauf, Person: auf ihn"},
 {id:80,name:"Passiv",desc:"wird, wurde, ist … worden, wird … werden"},
 {id:81,name:"Satzzeichen",desc:"Punkt, wörtliche Rede, Komma beim als-Satz"},
 {id:82,name:"Groß oder klein",desc:"der Ball, beim Laufen, schnell, Liebe Oma, wie geht es dir?"},
 {id:83,name:"Bericht",desc:"fand statt, nahm teil, Anschließend …, bevor, nachdem"},
 {id:84,name:"Verben mit Dativ",desc:"Ich helfe dem Trainer. Ich gebe dem Kind den Ball."},
 {id:85,name:"mich oder mir? ihn oder ihm?",desc:"für dich, mit dir, Ich sehe ihn. Ich helfe ihm."},
 {id:86,name:"Artikel und Endungen",desc:"der Ball, den Ball, mit dem Ball, mit den Bällen"},
 {id:87,name:"Wo? Wohin?",desc:"Das Buch liegt auf dem Tisch. Ich lege es auf den Tisch."},
 {id:88,name:"Genitiv",desc:"das Handy des Lehrers, wegen des Regens"},
 {id:89,name:"Sätze mit der, den, dem",desc:"Das ist der Ball, den ich suche."},
 {id:90,name:"Sätze verbinden",desc:"weil, obwohl, deshalb, trotzdem, damit, um … zu"},
 {id:91,name:"Plusquamperfekt",desc:"Er hatte schon gegessen. Sie war schon gegangen."},
 {id:92,name:"würde, wäre, hätte",desc:"Wenn ich Zeit hätte, würde ich mitspielen."},
 {id:93,name:"das oder dass",desc:"das Tor · das Tor, das wir schossen · Ich weiß, dass …"},
 {id:94,name:"Komma",desc:"Aufzählung, aber, weil, dass, der/die/das"},
 {id:95,name:"Nomen aus Verben",desc:"suchen → die Suche, finden → der Fund"}
];
const INTRO={   // kurz, in Zeilen (<br>), einfaches Deutsch; Beispiele hier kommen in keiner Karte vor
 70:"Das Verb passt immer zur Person. Frag: Wer macht es? Einer oder mehrere?<br>ich spiele, du spielst, er/sie/es spielt, wir spielen, ihr spielt, sie spielen<br>Einer: der Torwart, die Klasse, das Team, jeder, niemand → spielt, spielte<br>Mehrere: die Spieler, Ben und Ida, alle → spielen, spielten<br>Das gilt in jeder Zeit und bei jedem Verb: er hat, sie haben; er war, sie waren; er kam, sie kamen; er konnte, sie konnten.<br>Manche Verben ändern bei du und er den Vokal (a, e, i, o, u): ich fahre, du fährst, er fährt.<br>Die Zeitangabe zeigt die Zeit: jetzt, morgen → Präsens; gestern, letzte Woche → Präteritum.",
 71:"Viele Verben bekommen im Präteritum -te: spielen → spielte.<br>ich spielte, du spieltest, er/sie/es spielte, wir spielten, ihr spieltet, sie spielten<br>Steht vor -en ein t oder d (warten, reden), kommt ein e dazu: wartete, redete.<br>Trennbare Verben: abholen → er holte ab, aufräumen → sie räumten auf.",
 72:"Starke Verben bekommen im Präteritum kein -te. Der Vokal (a, e, i, o, u) ändert sich: sehen → sah, finden → fand, schlafen → schlief.<br>ich und er/sie/es ohne Endung: ich sah, er sah. Mehrere: wir sahen, sie sahen. du sahst, ihr saht.<br>Manche ändern sich stark: gehen → ging, sitzen → saß, ziehen → zog, werden → wurde.<br>Ein paar haben trotzdem -te und einen neuen Vokal: denken → dachte, bringen → brachte, kennen → kannte, wissen → wusste.<br>Kurzer Vokal, doppelter Buchstabe: pfeifen → pfiff, greifen → griff.",
 73:"Eine Geschichte schreibst du im Präteritum: Wir kamen spät an. Dann suchten wir den Schlüssel.<br>Bleib im Präteritum bis zum Ende. Falsch ist ein Wechsel ins Präsens: Dann suchen wir den Schlüssel.<br>Falsch ist auch ein Wechsel ins Perfekt: Dann haben wir den Schlüssel gesucht.<br>Das gilt auch nach weil, als und dass: Wir lachten, weil der Hund bellte.<br>Perfekt → Präteritum: ist gewesen → war, hat gehabt → hatte. Ich war krank. Wir hatten Glück.<br>Auch Modalverben: konnte, musste, wollte, durfte. Starke Verben haben eine eigene Form: laufen → lief, schießen → schoss.<br>Was in „ … “ steht, sagt eine Person. Das ist die wörtliche Rede. Das bleibt so, wie es ist: „Wo ist mein Handy?“, fragte Oma.<br>In der wörtlichen Rede spricht die Person jetzt. Mit jetzt, heute oder morgen steht dort das Präsens: „Morgen habe ich frei“, sagte Papa.<br>Spricht die Person über gestern oder letzte Woche, steht dort bei sein, haben und Modalverben das Präteritum: „Letzte Woche war ich im Urlaub“, sagte Tante Eva. Andere Verben stehen dort oft im Perfekt: „Wir haben im See gebadet“, sagte Lea.",
 74:"Trennbare Verben haben zwei Teile: an|rufen, auf|stehen, mit|kommen, ein|schlafen. Der erste Teil ist an, auf, mit, ein …<br>Im normalen Satz mit nur einem Verb steht der erste Teil am Ende: Ich rufe dich später an. Am Sonntag stand er spät auf.<br>Nach als, weil, dass, wenn steht das Verb am Ende. Dann ist es wieder ein Wort: …, als sie mich anrief. …, weil er spät aufstand.<br>Den ersten Teil nie vergessen.<br>Das Verb passt zur Person: als wir ankamen, als er ankam.<br>Nach dem als-Satz oder weil-Satz und dem Komma kommt sofort das Verb: Als ich einschlief, war es schon spät.",
 75:"als: Es ist einmal passiert, in der Vergangenheit. Als wir in den Ferien waren, schrieb ich jeden Tag eine Postkarte.<br>wenn: Es passiert jetzt oder später, oder es passiert immer wieder. Wenn die Sonne scheint, fahre ich mit dem Rad. Immer wenn Opa kam, brachte er Kekse mit.<br>wann: Das ist eine Frage nach der Zeit. Wann beginnt der Film? Ich weiß nicht, wann der Film beginnt.<br>Nach als und wenn steht das Verb am Ende: …, als sie nach Hause kam.<br>Hat der als-Satz zwei Verben mit und, steht jedes Verb am Ende seines Teils: Als das Licht ausging und es laut knallte, schrien alle.<br>Nach wann mitten im Satz steht das Verb auch am Ende: Ich weiß nicht, wann der Film beginnt. In der Frage kommt das Verb sofort nach Wann: Wann beginnt der Film?<br>Steht der als-Satz vorne, kommt nach dem Komma sofort das Verb: Als der Bus kam, stiegen wir ein.",
 76:"Perfekt: haben oder sein + Partizip. Das Partizip ist die Form aus dem Perfekt und steht am Ende: Wir haben lange gewartet.<br>sein: Bewegung von einem Ort zu einem anderen (gehen, fahren, kommen, fliegen) und Änderung (aufwachen, aufstehen, einschlafen, werden), dazu sein, bleiben und passieren: Er ist nach Hause gegangen. Sie ist eingeschlafen.<br>haben: fast alle anderen Verben, auch Verben mit sich: Ich habe gelesen. Er hat sich gefreut.<br>haben und sein passen zur Person: ich habe / bin, du hast / bist, er hat / ist, wir haben / sind, ihr habt / seid, sie haben / sind.<br>Nach weil und dass stehen haben oder sein ganz am Ende: …, weil er lange gewartet hat.<br>Partizip mit -t: machen → gemacht. Partizip mit -en: schreiben → geschrieben, trinken → getrunken.<br>Bei vielen Partizipien ändert sich auch der Vokal (a, e, i, o, u), manchmal auch bei -t: denken → gedacht. Diese Formen musst du lernen:<br>Formen lernen, mit haben: denken → gedacht, essen → gegessen, lesen → gelesen, werfen → geworfen, schießen → geschossen, backen → gebacken.<br>Formen lernen, mit sein: sein → gewesen, werden → geworden, gehen → gegangen, laufen → gelaufen, fahren → gefahren, bleiben → geblieben, aufstehen → aufgestanden, einschlafen → eingeschlafen, ankommen → angekommen, umziehen → umgezogen.<br>Formen lernen, trennbar mit haben: anrufen → angerufen, teilnehmen → teilgenommen, einladen → eingeladen.<br>Trennbare Verben: ge in der Mitte: einkaufen → eingekauft, aufräumen → aufgeräumt, mitnehmen → mitgenommen.<br>Ohne ge: Verben mit be-, ver-, ent-, er- und mit -ieren: besuchen → besucht, verlieren → verloren, erzählen → erzählt, telefonieren → telefoniert. Bei vergessen sieht das Partizip aus wie der Infinitiv: Ich habe es vergessen.",
 77:"Mit, nach, von, bei, zu: immer Dativ. Für, um: immer Akkusativ.<br>An, auf, über, vor, in: Das Verb entscheidet. Deshalb das Verb immer zusammen mit Präposition und Kasus lernen.<br>Kasus heißt hier: Akkusativ oder Dativ.<br>Dativ: mit dem Bus, mit der Oma, mit ihm. Akkusativ: für den Hund, für die Oma, für ihn.<br>Akkusativ: denken an, sich erinnern an, sich gewöhnen an, glauben an, sich verlieben in<br>Akkusativ: warten auf, aufpassen auf, achten auf, sich verlassen auf, sich konzentrieren auf, sich vorbereiten auf<br>Akkusativ: sprechen über, lachen über …<br>Akkusativ: sich freuen auf (es kommt noch), sich freuen über (es ist schon da)<br>Dativ: teilnehmen an, arbeiten an, Angst haben vor, warnen vor<br>Manche Verben haben zwei Präpositionen:<br>bei + Person, für + Sache: sich bedanken, sich entschuldigen: Ich bedanke mich bei Oma für die Socken.<br>bei + Person, Firma oder Verein, über + Sache: sich beschweren: Wir beschweren uns beim Hausmeister über den Lärm.<br>bei + Person, Firma oder Verein, um + Sache: sich bewerben: Sie bewirbt sich bei der Bäckerei um eine Stelle.<br>mit + Person, über + Sache: sprechen, sich streiten, sich unterhalten: Ich spreche mit Papa über die Ferien.",
 78:"Manche Verben brauchen sich: sich freuen, sich ärgern, sich kümmern, sich entschuldigen, sich bedanken, sich verabreden, sich bewerben.<br>ich → mich, du → dich, er/sie/es → sich, wir → uns, ihr → euch, sie (mehrere) → sich<br>Viele Verben haben kein sich: warten, denken, träumen, antworten, teilnehmen, fragen, Angst haben.<br>Bei sich Sorgen machen, sich etwas merken, sich etwas ausdenken heißt es mir/dir: ich mache mir Sorgen, merkst du dir das?<br>Lern Verben wie sich freuen und sich interessieren für immer zusammen mit sich.",
 79:"Sache: Frage mit wo(r)- + Präposition, Antwort mit da(r)- + Präposition. Wofür sparst du? Für ein Fahrrad. Ich spare schon lange dafür.<br>Person: Präposition + wen/wem oder + ihn, ihm, sie, ihr. Mit wem telefonierst du? Mit Oma. Ich telefoniere oft mit ihr.<br>Akkusativ: wen, ihn, sie. Dativ: wem, ihm, ihr. Den Kasus sagt das Verb mit Präposition: warten auf + Akkusativ → auf wen, auf ihn.<br>Fängt die Präposition mit a, i, u oder ü an (an, auf, in, um, über), kommt ein r dazu: woran, worauf, darin, worüber.<br>Ohne r: womit, wofür, wovor, davon, danach (da + nach: nur ein n).<br>wen und wem schreibt man mit w.",
 80:"Passiv: Was passiert? Wer es macht, ist nicht so wichtig.<br>Partizip = die Form aus dem Perfekt: gemäht, gefunden, aufgeräumt (trennbar: ge in der Mitte), repariert (-ieren: ohne ge).<br>Präsens: wird + Partizip: Der Rasen wird gemäht.<br>Präteritum: wurde + Partizip: Der Rasen wurde gemäht.<br>Perfekt: ist + Partizip + worden (ohne ge-): Der Rasen ist gemäht worden.<br>Plusquamperfekt: war + Partizip + worden: Der Rasen war gemäht worden.<br>Futur I: wird + Partizip + werden: Der Rasen wird gemäht werden.<br>Futur II: wird + Partizip + worden sein: Der Rasen wird gemäht worden sein.<br>Mit Modalverb (muss, musste, soll, kann …) + Partizip + werden: Das Tor muss repariert werden.<br>Nach als, nachdem, weil steht ist, war, wird oder wurde (Mehrere: sind, waren, werden, wurden) ganz am Ende: …, nachdem der Rasen gemäht worden war.<br>Wer es macht: von + Dativ: vom (= von dem) Hausmeister, von der Lehrerin, von den Kindern. Der Rasen wird vom Hausmeister gemäht.<br>Einer (der Rasen): wird, wurde, ist, war. Mehrere (die Tore, wir, meine Freundin und ich): werden, wurden, sind, waren: Die Tore werden repariert. Wir wurden abgeholt.",
 81:"Am Satzende steht ein Punkt, ein ? oder ein !.<br>Wer spricht, steht vorne: Doppelpunkt, dann „ … “: Mein Vater sagte: „Wir fahren gleich los.“<br>Der Punkt, das ? oder das ! steht dann in der Rede, vor “.<br>Wer spricht, steht hinten, die Rede endet ohne ? oder !: Am Ende der Rede steht kein Punkt. Nach „ … “ kommt ein Komma: „Wir fahren gleich los“, sagte mein Vater.<br>Wer spricht, steht hinten, die Rede endet mit ? oder !: ? oder ! bleibt. Nach „ … “ kommt ein Komma: „Fahren wir gleich los?“, fragte ich.<br>Der als-Satz hat immer Kommas: vorne → Komma danach, hinten → Komma davor, in der Mitte → davor und danach: Am Abend, als es dunkel wurde, gingen wir heim.<br>Bei weil und dass genauso: Wir blieben drinnen, weil es regnete.<br>Nach einer Zeitangabe am Satzanfang kommt kein Komma: Am Abend gingen wir heim. Folgt ein als-Satz, steht das Komma vor als.",
 82:"Groß: das erste Wort im Satz, Nomen und Namen: Unser Hund heißt Bello.<br>Nomen haben einen Artikel: der Hund, die Freude, das Buch. Auch ohne Artikel groß: zu Hause, viel Glück.<br>Merke: Nach beim, das, nach dem, zum, vom wird aus dem Verb ein Nomen und wird großgeschrieben: beim Kochen, das Singen, zum Malen.<br>Auch nach im, am, ein, kein und nach einem Adjektiv: im Laufen, ein lautes Schreien.<br>Adjektive werden Nomen nach etwas, nichts, viel, alles: etwas Neues, alles Gute. Auch nach das, wenn kein Nomen folgt: Das ist das Beste. Aber: das beste Spiel.<br>Klein: Verben und Adjektive im Satz, auch du, dich, dir, dein: Sie singt laut. Hast du Zeit? Im Brief darfst du Du und Dir auch groß schreiben.<br>Wörtliche Rede: Nach dem Doppelpunkt beginnt die Rede groß: Opa sagte: „Bald gibt es Kuchen.“<br>Steht der Sprecher hinten, geht es nach dem Komma klein weiter, auch nach ? oder !: „Bald gibt es Kuchen“, sagte Opa. „Wo bist du?“, rief Mama.<br>Im Brief steht nach der Anrede ein Komma. Danach geht es klein weiter, außer bei Nomen und Namen: Lieber Tom, danke für dein Paket.<br>Sie, Ihnen und Ihr für eine Person, die du siezt (Lehrerin, Trainer, fremde Erwachsene), schreibt man groß: Haben Sie morgen Zeit?<br>sie, ihnen und ihr für andere Personen bleiben klein: Meine Eltern sagen, sie kommen später.",
 83:"Ein Bericht ist sachlich und steht im Präteritum. Im Bericht stehen keine Gefühle, keine Wörter wie super, echt, total, zum Glück und keine wörtliche Rede.<br>Berichtssprache:<br>es gab ein Fest → das Fest fand statt<br>mitmachen → teilnehmen (nahm teil)<br>etwas kriegen → etwas erhalten (erhielt)<br>der Beste sein → siegen (siegte)<br>es war klar → es stand fest<br>Hallo sagen → begrüßen (begrüßte)<br>Weitere Berichtsverben: bestehen aus (bestand aus), feststehen (stand fest), vorstellen (stellte vor), vorlesen (las vor), bewerten (bewertete), messen (maß), entscheiden (entschied), beginnen (begann).<br>Das Verb passt zur Person: Einer (die Jury): bewertete. Mehrere (die Lehrer): bewerteten.<br>Satzanfänge im Bericht: Zunächst, Anschließend, Daraufhin, Danach, Zum Schluss, Am Ende. Für etwas Zusätzliches: Zudem. Dahinter kommt sofort das Verb: Anschließend sangen alle ein Lied.<br>bevor: Was nach bevor steht, passiert später. Wir aßen, bevor wir losfuhren. (Zuerst aßen wir. Dann fuhren wir los.)<br>nachdem: Was nach nachdem steht, ist schon fertig. Ganz hinten stehen das Partizip (die Form aus dem Perfekt) und hatte/war (Plusquamperfekt): Nachdem wir gegessen hatten, fuhren wir los.<br>hatte oder war: wie haben oder sein im Perfekt: Nachdem der Bus abgefahren war, gingen wir zu Fuß.<br>Nach bevor und nachdem steht das Verb am Ende. Nach danach kommt sofort das Verb: Wir aßen. Danach fuhren wir los.",
 84:"Manche Verben brauchen den Dativ (Wem?): Ich helfe meiner Oma. Das Fahrrad gehört dem Nachbarn.<br>Verben mit Dativ: helfen, danken, antworten, gratulieren, gefallen, gehören, passen, schmecken, fehlen, folgen, glauben, vertrauen, zuhören, zustimmen, begegnen, wehtun.<br>Bei gefallen, gehören, passen, schmecken, fehlen steht die Sache im Nominativ (Wer? Was?): Das Buch gefällt mir. Der Kuchen schmeckt dem Opa.<br>Viele Verben brauchen den Akkusativ (Wen? Was?): fragen, anrufen, besuchen, sehen, hören, suchen, treffen, brauchen, trösten. Ich frage den Lehrer. Ich besuche ihn.<br>Wörter für Personen im Akkusativ: mich, dich, ihn, sie, es, uns, euch, sie (Mehrzahl). Aber: Ich antworte dem Lehrer.<br>hören + Akkusativ: Ich höre den Trainer. zuhören + Dativ: Ich höre der Lehrerin zu.<br>Person und Sache in einem Satz (bei geben, schenken, zeigen, erklären, schicken, schreiben, bringen, kaufen, leihen, erzählen, sagen, empfehlen): Im Satz steht zuerst der Dativ (Person), dann der Akkusativ (Sache): Der Vater erklärt dem Sohn die Aufgabe. (Wem? dem Sohn. Was? die Aufgabe.)<br>Ist die Sache ein kleines Wort (es, ihn, sie), steht sie vor der Person: Ich gebe es dir. Ich leihe es meinem Bruder.<br>Dativ: dem / einem / meinem (bei Nomen mit der und das), der / einer / meiner (bei Nomen mit die), den + n am Nomen (Mehrzahl): Wir gratulieren den Siegern.<br>Wörter für Personen im Dativ: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen (höflich, zu Sie): Das Spiel gefällt ihm.<br>Im Hinweis heißt m. der, f. die, n. das: (Trainer, m.) = der Trainer.",
 85:"Nominativ (Wer?) / Akkusativ (Wen?) / Dativ (Wem?)<br>ich / mich / mir<br>du / dich / dir<br>er / ihn / ihm<br>es / es / ihm<br>sie / sie / ihr<br>wir / uns / uns<br>ihr / euch / euch<br>sie (mehrere) / sie / ihnen<br>Sie (höflich, z. B. zu Lehrern) / Sie / Ihnen<br>Akkusativ nach für, ohne, gegen, um und nach Verben wie sehen, fragen, besuchen, anrufen, suchen, kennen, treffen, verstehen, abholen, einladen, mitnehmen: für dich, Ich rufe ihn an.<br>Dativ nach mit, bei, von, zu, aus, nach. Dativ auch nach Verben wie helfen, danken, antworten, glauben, gratulieren, gefallen, gehören, passen, zuhören, schmecken: mit mir, Das Rad gehört ihr.<br>Bei denken an und warten auf: Akkusativ: Ich denke an dich. Wir warten auf ihn.<br>Person und Sache in einem Satz (bei sagen, geben, zeigen, bringen, schenken, schicken, kaufen): Zuerst steht der Dativ (Person), dann der Akkusativ (Sache): Ich zeige dir den Weg.<br>Ist die Sache ein kleines Wort (es, ihn, sie), steht sie vor der Person: Ich gebe es dir. Ich gebe es dem Kind. Ich schicke sie dir.",
 86:"In der Klammer steht das Nomen, oft mit m., f., n. oder mit Artikel: (Ball, m.) = der Ball, (der Stuhl) = der Stuhl, (Tasche, f.) = die Tasche, (Heft, n.) = das Heft.<br>Nominativ (Wer? Was?): der / ein Ball, die / eine Tasche, das / ein Heft, die Bälle. Auch nach sein: Das ist der Trainer.<br>Akkusativ (Wen? Was?): den / einen Ball, die / eine Tasche, das / ein Heft, die Bälle. Nur bei der und ein (Ball) ändert sich der Artikel: der → den, ein → einen.<br>Dativ (Wem?): dem / einem Ball, der / einer Tasche, dem / einem Heft, den Bällen. In der Mehrzahl: den + n am Nomen. Endet das Nomen schon auf -n oder -s, kommt kein n dazu: den Mädchen, den Autos.<br>Genauso mein, dein, sein, unser, kein: Unser Ball ist weg. Ich suche meinen Ball. Mein Pulli liegt auf meiner Tasche.<br>Akkusativ nach haben, brauchen, sehen, es gibt und nach für, ohne, gegen, um, durch. Dativ nach mit, von, zu, bei, aus, nach, seit und nach helfen, danken, gehören, zuhören, folgen, gefallen: Ich höre dem Lehrer zu.<br>Bei geben und schenken: Wem? Dativ. Was? Akkusativ: Ich schenke meiner Schwester eine Kette.<br>Vor dem Nomen steht nur ein Artikel: mit dem Ball. Falsch: mit dem den Ball.<br>Steht ein Adjektiv in der Klammer, z. B. (alt), schreibst du es mit der richtigen Endung: mit dem alten Ball.<br>Adjektiv nach der, die, das (Nominativ, bei die und das auch Akkusativ): -e: der rote Ball, die rote Tasche, das rote Heft.<br>Adjektiv nach den (Akkusativ), nach dem, der (Dativ) und nach die (Mehrzahl): -en: den roten Ball, mit dem roten Ball, mit der roten Tasche, die roten Bälle, mit den roten Bällen.<br>Adjektiv nach ein im Nominativ: ein roter Ball, eine rote Tasche, ein rotes Heft. Im Akkusativ: einen roten Ball, eine rote Tasche, ein rotes Heft.<br>Adjektiv nach einem und einer (Dativ): -en: mit einem roten Ball, mit einer roten Tasche.",
 87:"in, an, auf, unter, über, vor, hinter, neben, zwischen: Wo? Dann Dativ. Wohin? Dann Akkusativ.<br>Die Artikel: Wo? der Tisch → dem Tisch, das Bett → dem Bett, die Tür → der Tür, die Bälle → den Bällen. Wohin? der Tisch → den Tisch, die Tür → die Tür, das Bett → das Bett, die Bälle → die Bälle.<br>Wo? (Dativ): liegen, stehen, sitzen, hängen, sein. Das Handy liegt auf dem Bett.<br>Wohin? (Akkusativ): legen, stellen, setzen, hängen, werfen. Ich lege das Handy auf das Bett.<br>legen → liegen, stellen → stehen, setzen → sitzen. Wer etwas legt, macht etwas. Was liegt, bleibt da.<br>hängen geht für beides: Ich hänge die Jacke an den Haken (Wohin?). Die Jacke hängt am Haken (Wo?).<br>in dem = im, in das = ins, an dem = am, zu dem = zum, zu der = zur, bei dem = beim, von dem = vom.<br>Wohin? zu + Dativ, bei Personen und vielen Orten: zum Arzt, zu Oma. Wo? bei + Dativ: beim Arzt, bei Oma.<br>Städte und Länder ohne Artikel: Wohin? nach (nach Berlin). Wo? in (in Berlin). Woher? aus (aus Berlin).<br>Manche Länder haben einen Artikel, z. B. (Schweiz, f.) = die Schweiz: Wohin? in die Schweiz. Wo? in der Schweiz. Woher? aus der Schweiz.<br>Wohin? nach Hause. Wo? zu Hause.<br>Woher? aus + Dativ (aus der Schule). Bei Personen von + Dativ (vom Arzt, von Oma).",
 88:"Genitiv (Wessen?): Wem gehört etwas? Das Handy des Lehrers. Das Handy der Lehrerin.<br>Der Genitiv steht hinter dem Nomen, zu dem er gehört: die Farbe des Trikots, das Ende der Pause.<br>Nomen mit der und das: des, eines, meines. Ans Nomen kommt -s oder -es: der Trainer → des Trainers, das Spiel → des Spiels, das Haus → des Hauses.<br>Nomen auf -s, -ß, -z bekommen -es: der Preis → des Preises, der Fuß → des Fußes. Nach kurzem a, e, i, o, u wird das s doppelt: das Ergebnis → des Ergebnisses. Nach langem a, e, i, o, u bleibt ein s: das Gras → des Grases.<br>Bei kurzen Nomen geht oft beides: des Hundes / des Hunds.<br>Manche Nomen mit der bekommen -n statt -s. Das sind vor allem Nomen für Menschen und Tiere, die auf -e enden: der Junge → des Jungen, der Kollege → des Kollegen. Auch: der Nachbar → des Nachbarn.<br>Nomen mit die: der, einer, meiner. Das Nomen bleibt gleich: die Mannschaft → der Mannschaft.<br>Mehrzahl: der, meiner. Das Nomen bleibt gleich: die Spieler → der Spieler.<br>Nach wegen, während, trotz und statt steht der Genitiv: wegen des Schnees, während der Fahrt, trotz des Fiebers, statt eines Apfels.<br>Beim Sprechen sagt man oft von + Dativ: das Handy vom (von dem) Lehrer. Das ist auch richtig. Beim Schreiben ist der Genitiv besser.<br>Ein Adjektiv nach des, der, eines, meines … endet auf -en: wegen des starken Windes, das Ende der langen Pause.<br>Bei Namen kommt meistens nur -s ans Ende, ohne Apostroph: Tims Ball, Lenas Trikot.",
 89:"Mit der, die, das kannst du mehr über ein Nomen sagen. So baust du den Satz: Komma + der, die, das (oder mit dem, bei dem …) + Verb am Ende: Wir haben einen Trainer, der sehr streng ist.<br>Der Satzteil steht meist direkt hinter seinem Nomen. Steht er in der Mitte, kommt auch danach ein Komma: Der Bus, der zur Schule fährt, ist voll.<br>Welches Wort? Schau zuerst auf das Nomen: der Ball → der, die Jacke → die, das Heft → das, Mehrzahl (die Schuhe) → die.<br>Dann frag im Satzteil nach dem Komma: Wer? Wen? Wem? Den Fall bestimmt nur der Teil nach dem Komma.<br>Nominativ (Wer?): der / die / das / die (Mehrzahl): Das ist der Junge, der in meiner Klasse ist.<br>Akkusativ (Wen? Was?): den / die / das / die: Das ist der Junge, den ich morgen besuche.<br>Dativ (Wem?): dem / der / dem / denen (Mehrzahl): Das ist der Junge, dem ich mein Rad leihe. Das sind die Fans, denen ich zuwinke.<br>Mit Präposition: Die Präposition steht vorne: mit dem, bei dem, in der, auf den, mit denen. Der Fall kommt von der Präposition: mit und bei → Dativ, für → Akkusativ. Bei in, an, auf: Wo? → Dativ (in der). Bei Verben mit Präposition bestimmt die Präposition des Verbs den Fall: sich freuen auf + Akkusativ → auf den. Das ist die Halle, in der wir trainieren.<br>Genitiv (Wessen?): dessen (Nomen mit der und das), deren (Nomen mit die und Mehrzahl). Danach kommt sofort ein Nomen: Das ist die Nachbarin, deren Katze oft bei uns ist.<br>Nach einem Nomen steht der, die, das. was steht nach alles, etwas, nichts: Das ist alles, was ich weiß.",
 90:"weil und denn: der Grund. Ich bleibe zu Hause, weil ich krank bin. Ich bleibe zu Hause, denn ich bin krank.<br>deshalb: das Ergebnis. Ich bin krank. Deshalb bleibe ich zu Hause.<br>obwohl und trotzdem: Es passiert, auch wenn etwas dagegen spricht. Ich gehe raus, obwohl es regnet. Es regnet. Trotzdem gehe ich raus.<br>damit und um … zu: das Ziel. Gleiche Person in beiden Teilen: meistens um … zu. Ich übe, um besser zu werden. Andere Person: damit. Mama weckt mich, damit ich den Bus nicht verpasse.<br>während: zur gleichen Zeit. bevor: Der Teil mit bevor passiert später. nachdem: Der Satz mit nachdem ist schon vorher passiert (in der Vergangenheit mit hatte oder war): Nachdem wir gegessen hatten, spielten wir.<br>Nach weil, obwohl, damit, während, bevor, nachdem steht das Verb am Ende: …, weil das Spiel spannend war.<br>Steht dieser Satz vorne, kommt nach dem Komma sofort das Verb: Weil es kalt war, blieben wir drinnen.<br>Steht deshalb oder trotzdem vorne, kommt sofort das Verb: Deshalb blieben wir drinnen. Trotzdem spielten wir draußen.<br>Nach und, aber, oder, denn bleibt alles wie im normalen Satz: Wir blieben drinnen, denn es war kalt.<br>Achtung: trotz steht vor einem Nomen (trotz des Regens). Vor einem Verb steht trotzdem: Trotzdem spielten wir.<br>Achtung: denn (Grund) schreibt man mit zwei n. den ist ein Artikel: den Ball.",
 91:"Das Plusquamperfekt zeigt: Etwas ist vor etwas anderem in der Vergangenheit passiert.<br>So bildest du es: hatte oder war + Partizip (die Form aus dem Perfekt) am Ende: ich hatte gespielt, er war gegangen.<br>hatte oder war: wie haben oder sein im Perfekt. Er hat gewartet → Er hatte gewartet. Sie ist gefahren → Sie war gefahren. war nimmst du bei Verben wie gehen, fahren, laufen, kommen und bei sein, bleiben, werden: Er war krank gewesen.<br>hatte und war passen zur Person: ich hatte / war, du hattest / warst, er hatte / war, wir hatten / waren, ihr hattet / wart, sie hatten / waren.<br>Zuerst passiert A, dann B. A steht im Plusquamperfekt, B im Präteritum: Wir hatten den Bus verpasst. Deshalb kamen wir zu spät.<br>Nachdem + Plusquamperfekt, dann Komma + Präteritum: Nachdem wir die Schuhe angezogen hatten, liefen wir los.<br>Nach nachdem, weil und dass steht hatte oder war ganz am Ende: Er war müde, weil er schlecht geschlafen hatte.<br>Mit als und schon: Als ich nach Hause kam, war Papa schon weggegangen.<br>Mit bevor kann der andere Teil im Plusquamperfekt stehen. Er ist zuerst passiert: Bevor das Spiel begann, hatten wir uns aufgewärmt.<br>Steht der Satz mit nachdem oder weil vorne, kommt nach dem Komma sofort das Verb: Nachdem wir gegessen hatten, spielten wir Fußball.<br>Das Partizip findest du wie beim Perfekt: gemacht, gelesen, eingekauft, repariert.",
 92:"Mit würde, wäre, hätte sprichst du über etwas, das nicht wirklich so ist. Du stellst es dir nur vor oder wünschst es dir.<br>So ist es wirklich: Ich bin nicht reich. Ich arbeite jeden Tag. Vorgestellt: Wenn ich reich wäre, würde ich nicht mehr arbeiten.<br>Kann passieren: Wenn ich irgendwann mal viel Geld habe, reise ich um die Welt. Ist nicht so: Wenn ich jetzt viel Geld hätte, würde ich um die Welt reisen.<br>haben → hätte: ich hätte, du hättest, er hätte, wir hätten, ihr hättet, sie hätten.<br>sein → wäre: ich wäre, du wärst, er wäre, wir wären, ihr wärt, sie wären.<br>werden → würde: ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden.<br>können → könnte, müssen → müsste, dürfen → dürfte, sollen → sollte: Ich könnte dir helfen.<br>Die Endungen sind wie bei hätte: ich könnte, du könntest, er könnte, wir könnten, ihr könntet, sie könnten (genauso: müsste, dürfte, sollte).<br>Bei den anderen Verben: würde + Infinitiv am Ende: Ich würde gern mitspielen. Das geht auch im wenn-Satz: Wenn Papa mich abholen würde, wäre ich schneller da.<br>Höflich fragen und bitten: Könntest du mir helfen? Würdest du bitte das Fenster schließen? Ich hätte gern ein Glas Wasser.<br>Einen Rat geben: Du solltest mehr schlafen.<br>Im wenn-Satz steht das Verb am Ende. Steht der wenn-Satz vorne, kommt nach dem Komma sofort das Verb: Wenn ich Zeit hätte, würde ich mitkommen. Er kann auch hinten stehen: Ich würde mitkommen, wenn ich Zeit hätte.<br>Achtung: hatte, war, wurde ohne ä oder ü sind Präteritum (wirklich passiert): Gestern hatte ich Fieber. Gestern war ich krank.",
 93:"das mit einem s: der Artikel vor einem Nomen: das Fenster.<br>das mit einem s steht auch für ein Nomen, das du schon kennst: Das Fenster, das kaputt ist, wird repariert.<br>Oder es steht für eine Sache, die jemand gerade gesagt hat: „Morgen ist frei.“ „Das stimmt.“<br>Kommt gleich nach das ein Verb, schreibst du das: Mama meint, das reicht.<br>Probe: Kannst du dieses, welches oder es sagen? Dann schreibst du das. Passt keins davon, schreibst du dass.<br>dass mit ss: Es verbindet zwei Sätze, oft nach sagen, wissen, glauben, denken, hoffen, sehen, merken, versprechen: Ich hoffe, dass du kommst.<br>Auch nach so …: Es regnete so stark, dass wir drinnen blieben.<br>Nach dass steht das Verb am Ende. Vor dass steht meistens ein Komma.",
 94:"Komma bei Aufzählungen: Ich brauche Schuhe, Socken und ein Trikot. Vor dem Wort „und“ und vor dem Wort „oder“ steht dabei kein Komma.<br>Komma vor aber und vor denn: Ich war müde, aber ich spielte weiter. Ich spielte weiter, denn das Spiel war spannend.<br>Komma vor weil, dass, wenn, als, obwohl, damit, bevor, nachdem, während, wenn danach ein Satz mit dem Verb am Ende kommt: Wir spielten draußen, obwohl es kalt war. Ohne Satz kein Komma: während der Pause, größer als ich.<br>Auch vor ob, wie, wo, wann, wenn danach ein Satz mit dem Verb am Ende kommt: Ich weiß nicht, ob er kommt.<br>Steht dieser Satz vorne, kommt das Komma danach: Obwohl es kalt war, spielten wir draußen.<br>Komma vor der, die, das, wenn sie mehr über ein Nomen sagen und das Verb am Ende steht: Das ist der Ball, den ich gefunden habe.<br>Eingeschobener Satz in der Mitte (mit der, die, das oder mit weil, wenn, als …): Komma davor und danach: Der Ball, den ich gefunden habe, ist neu.<br>Komma vor um … zu: Ich trainiere jeden Tag, um schneller zu werden.<br>Nach einer Zeitangabe (heute, am Montag, nach dem Training) am Satzanfang kommt kein Komma: Am Montag haben wir Training. Aber: Kommt danach ein Satz mit als oder wenn, steht er mit Kommas in der Mitte: Am Abend, als wir heimkamen, regnete es.",
 95:"Aus vielen Verben kannst du ein Nomen machen. Nomen schreibst du groß.<br>Mit -ung (das geht bei vielen Verben): beobachten → die Beobachtung, erklären → die Erklärung, einladen → die Einladung, planen → die Planung, erfinden → die Erfindung. Diese Nomen mit -ung haben immer den Artikel die.<br>Das Verb selbst als Nomen: das + Infinitiv, groß: laufen → das Laufen, schwimmen → das Schwimmen. Merke: Nach beim, das, nach dem, zum, vom wird aus dem Verb ein Nomen und wird großgeschrieben: beim Schwimmen.<br>Ohne Endung, oft mit anderem Vokal (a, e, i, o, u): finden → der Fund, springen → der Sprung, fliegen → der Flug, schießen → der Schuss, greifen → der Griff, beginnen → der Beginn, verkaufen → der Verkauf, ziehen → der Zug, schließen → der Schluss, stürzen → der Sturz, verstecken → das Versteck.<br>Weitere Nomen, die du lernen musst: suchen → die Suche, fahren → die Fahrt, reisen → die Reise, ankommen → die Ankunft, teilnehmen → die Teilnahme, erleben → das Erlebnis, erlauben → die Erlaubnis, verstehen → das Verständnis, sehen → die Sicht, zurückkehren → die Rückkehr, abreisen → die Abreise.<br>Achtung: der Fahrer ist eine Person, die fährt. Die Fahrt ist das, was man macht. Genauso: der Sieg und der Sieger.<br>Manche Verben haben zwei Nomen: fahren → die Fahrt / das Fahren. Steht das, beim oder zum davor: das Fahren. Steht die oder eine davor: die Fahrt. Die Fahrt dauerte zwei Stunden. Das Fahren im Schnee ist schwer."
};

const ADJ_LEAD={nom:["Das ist","Hier ist","Da ist"], akk:["Ich sehe","Ich suche","Mia hat","Olivia braucht","Ich finde"], dat:["Ich erzähle von","Mia träumt von","Olivia spricht von"]};
