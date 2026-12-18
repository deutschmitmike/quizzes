// ===== Steckbrief: Joyce (angelegt mit neue_gruppe.py, Vorlage mia-olivia; Einstellungen wie Liam/Lois, Mike 2026-12-17: 40 Karten, stapeln, nur Richtig./Falsch.) =====
// Einstellungen (CFG) und Inhalte dieser Gruppe. Der Kern liegt in src/engine.js.
const GROUP={
 "name": "Joyce",
 "folder": "joyce",
 "key": "joyce_v1",
 "teacherKey": "joyce_lehrer_v1",
 "lbPath": "lb/__joyce",
 "savePath": "save/__joyce",
 "mascot": false,
 "critters": false,
 "allOpen": true,
 "intros": false,
 "typedRecall": true,
 "teenPron": true,
 "weekView": true,
 "names": [
  "Joyce"
 ],
 "allowSkip": false,
 "extraRounds": false,
 "stapeln": true,
 "stufeOffset": 95,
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
   96,
   "Präposition und Fall"
  ],
  [
   97,
   "Dativ Plural mit -n"
  ],
  [
   98,
   "Genus und Artikelwörter"
  ],
  [
   99,
   "Adjektivendungen"
  ],
  [
   100,
   "Verb am Ende"
  ],
  [
   101,
   "Verb an Position 2"
  ],
  [
   102,
   "als, wenn, wann, ob"
  ],
  [
   103,
   "Verb passt zum Subjekt"
  ],
  [
   104,
   "Präteritum oder Konjunktiv?"
  ],
  [
   105,
   "Passiv"
  ],
  [
   106,
   "Konjunktiv I"
  ],
  [
   108,
   "Relativsätze"
  ],
  [
   109,
   "Schriftsprache"
  ],
  [
   111,
   "Rechtschreibung"
  ],
  [
   112,
   "Verben mit Präpositionen"
  ],
  [
   116,
   "Genitiv"
  ],
  [
   118,
   "Verbindungswörter"
  ],
  [
   120,
   "Verben mit Dativ"
  ],
  [
   107,
   "Konjunktiv II"
  ],
  [
   110,
   "Feste Verbindungen"
  ],
  [
   113,
   "Fehlerjagd gemischt"
  ],
  [
   114,
   "n-Deklination"
  ],
  [
   115,
   "Partizip als Adjektiv"
  ],
  [
   117,
   "Nominalstil"
  ],
  [
   119,
   "Infinitiv mit zu"
  ],
  [
   121,
   "es"
  ],
  [
   122,
   "Komma"
  ]
 ],
 "zh": false,
 "topicGroups": [
  [
   [
    96
   ]
  ],
  [
   [
    97
   ]
  ],
  [
   [
    98
   ]
  ],
  [
   [
    99
   ]
  ],
  [
   [
    100
   ]
  ],
  [
   [
    101
   ]
  ],
  [
   [
    102
   ]
  ],
  [
   [
    103
   ]
  ],
  [
   [
    104
   ]
  ],
  [
   [
    105
   ]
  ],
  [
   [
    106
   ]
  ],
  [
   [
    108
   ]
  ],
  [
   [
    109
   ]
  ],
  [
   [
    111
   ]
  ],
  [
   [
    112
   ]
  ],
  [
   [
    116
   ]
  ],
  [
   [
    118
   ]
  ],
  [
   [
    120
   ]
  ],
  [
   [
    107
   ]
  ],
  [
   [
    110
   ]
  ],
  [
   [
    113
   ]
  ],
  [
   [
    114
   ]
  ],
  [
   [
    115
   ]
  ],
  [
   [
    117
   ]
  ],
  [
   [
    119
   ]
  ],
  [
   [
    121
   ]
  ],
  [
   [
    122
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
  "Mia": "Joyce"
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
const STAGES=[   // Joyce (Mike 2026-12-17): Themen aus ihrem Fehlerbild und den Unterrichtstabs; Stufe = 95 + Nummer in ihrer Themenliste (Joyce ab 96)
 {id:96,name:"Präposition und Fall",desc:"mit der Nichte, ohne den Hut, auf dem Dach, trotz des Nebels"},
 {id:97,name:"Plural mit und ohne -n",desc:"mit -n: mit den Messern, ohne -n: alle Messer, bei den Omas"},
 {id:98,name:"Genus und Artikelwörter",desc:"der Löffel, die Gabel, das Messer, aus der Tasse"},
 {id:99,name:"Adjektivendungen und Vergleich",desc:"der rote Schal, ein rotes Kleid, älter als, am weichsten"},
 {id:100,name:"Verb am Ende",desc:"weil es stürmt, dass er gelacht hat, bevor er einkauft"},
 {id:101,name:"Verb an Position 2",desc:"heute kocht er, deshalb friert sie, aber er lacht"},
 {id:102,name:"als, wenn, wann, ob, dass",desc:"als es klingelte, wenn du magst, ob, dass, wann, wo er ist"},
 {id:103,name:"Verb passt zum Subjekt",desc:"er läuft, sie laufen, die Familie läuft, jeder hilft"},
 {id:104,name:"Präteritum oder Konjunktiv?",desc:"du musstest, du müsstest, du warst, du wärst, er sang"},
 {id:105,name:"Passiv",desc:"alle Zeiten, mit Modalverb, Vorgang und Zustand"},
 {id:106,name:"Konjunktiv I und indirekte Rede",desc:"er lese, sie wisse, man möge, aus ich wird er"},
 {id:107,name:"Konjunktiv II",desc:"du wärst, ihr hättet, sie wüssten, als ob, würdest du?"},
 {id:108,name:"Relativsätze",desc:"der Koch, den ich kenne; die Schüssel, aus der; deren Suppe"},
 {id:109,name:"Schriftsprache statt Umgangssprache",desc:"Buch statt Schmöker, Paul statt der Paul, Abitur statt Abi"},
 {id:110,name:"Feste Verbindungen",desc:"eine Wahl treffen, ein Gespräch führen, Erfahrungen machen"},
 {id:111,name:"Rechtschreibung",desc:"dass oder das, die Wälder, beim Zeichnen, Ski fahren"},
 {id:112,name:"Verben mit Präpositionen",desc:"warten auf den Zug, von deiner Laune, womit?, darin"},
 {id:113,name:"Fehlerjagd gemischt",desc:"aus dem Glas, sie lief, wird gebaut, hofft zu tanzen"},
 {id:114,name:"n-Deklination",desc:"den Raben, dem Fotografen, des Buchstabens, den Tiger"},
 {id:115,name:"Partizip als Adjektiv",desc:"das lachende Baby, die gekochten Nudeln"},
 {id:116,name:"Genitiv",desc:"des Pullovers, der Küche, wegen des Hagels"},
 {id:117,name:"Nominalstil und Verbalstil",desc:"die Einladung, der Bau von Spielplätzen, wegen des Streits"},
 {id:118,name:"Verbindungswörter",desc:"Grund, Folge, Gegensatz, Zeit, zweiteilige Wörter"},
 {id:119,name:"Infinitiv mit und ohne zu",desc:"kann tanzen, hofft zu siegen, anzurufen, um zu sparen"},
 {id:120,name:"Verben mit Dativ",desc:"Wem? dem Bademeister, ihrer Tante, den Gästen"},
 {id:121,name:"Das Wort „es“",desc:"es donnert, es ist kühl, das mache ich, der Füller: er"},
 {id:122,name:"Komma",desc:"…, dass er kommt; …, um zu helfen; Brot, Käse und Tee"}
];
const INTRO={   // kurz, in Zeilen (<br>), Deutsch mit du; Beispiele hier kommen in keiner Karte vor
 96:"Immer mit Dativ: mit, nach, bei, seit, von, zu, aus, gegenüber. Beispiel: mit meiner Patin, seit einem Monat.<br>Immer mit Akkusativ: für, ohne, gegen, durch, um. Beispiel: ohne einen Regenschirm, für meine Nichte.<br>Wegen, trotz und während stehen mit Genitiv: wegen des Streiks.<br>Bei einem der-Wort oder das-Wort bekommt das Nomen im Genitiv meist -s oder -es: trotz eines Fehlers.<br>Endet das Nomen auf s, ß oder z, kommt meist -es dazu: der Fuß, des Fußes.<br>Bei einem die-Wort bekommt das Nomen im Genitiv kein -s: während der Fahrt.<br>In, an, auf, über, unter, vor, hinter, neben, zwischen stehen mit Akkusativ oder Dativ. Frag: wohin oder wo?<br>Wohin? Akkusativ. Etwas bewegt sich zu einem Ort, oft mit legen, stellen, setzen, werfen, bringen: Er legt den Schal auf den Sessel.<br>Wo? Dativ. Etwas ist schon an seinem Ort, oft mit liegen, stehen, sitzen: Der Schal liegt auf dem Sessel.<br>Im Plural heißt der Artikel im Dativ immer den: bei den Großeltern.<br>Hängt jemand etwas irgendwohin, fragst du wohin: Sie hängt den Spiegel über das Waschbecken. Hängt etwas schon dort, fragst du wo: Der Spiegel hängt über dem Waschbecken.<br>Verben mit Präposition: Lern bei jedem Verb die Präposition mit und ob danach Akkusativ oder Dativ kommt. Mit Dativ: teilnehmen an, abhängen von. Beispiel: Das hängt von der Uhrzeit ab.<br>Mit Akkusativ: sich kümmern um, sich interessieren für, sich erinnern an, sich verlassen auf. Beispiel: Sie kümmert sich um das Frühstück.<br>Auch mit Akkusativ: sich beschweren über, sich freuen auf, warten auf, sich entschuldigen für. Beispiel: Ich warte auf das Taxi.",
 97:"Dativ Plural: Das Artikelwort endet auf -n: den, diesen, ihren, euren, keinen.<br>Auch das Nomen bekommt im Dativ Plural ein -n: die Messer, aber mit den Messern. Die Hände, aber in den Händen.<br>Im Dativ nach Zahlen ohne Artikel genauso: aus fünf Gläsern.<br>Steht ein Adjektiv ohne Artikelwort davor, bekommt im Dativ Plural das Adjektiv -en und das Nomen ein -n: mit schweren Koffern.<br>Kein extra -n, wenn der Plural schon auf -n oder -s endet: mit den Tassen, bei den Omas.<br>Dativ steht nach mit, aus, bei, von, zu, nach, seit: von den Gärtnern.<br>Dativ steht auf die Frage wo? nach in, an, auf, unter, zwischen: auf den Dächern.<br>Dativ steht nach helfen, danken, gratulieren, antworten, gehören: Die Chefin antwortet den Köchen.<br>Bei geben, schenken, zeigen, erklären, überreichen bekommt die Person oder Gruppe den Dativ (wem?): Er gibt den Malern Handschuhe.<br>Im Nominativ und Akkusativ Plural kommt kein extra -n dazu. Das Artikelwort endet dann auf -e: Diese Messer liegen hier. Ich spüle meine Messer.<br>Pl. heißt Plural. Den Plural lernst du mit jedem Nomen mit: Maus → Mäuse. Steht Pl. in der Klammer, steht das Nomen dort wie im Wörterbuch, den Plural bildest du selbst: (Maus, Pl.) → Mäuse.<br>Steht in der Klammer der Anfang eines Artikelworts wie einig-, manch- oder unser-, ergänzt du die Endung selbst. Im Plural: -e im Nominativ und Akkusativ, -en im Dativ.",
 98:"Die Klammer zeigt, welches Wort du brauchst. Die Endung findest du selbst: (kein-), (dies-), (der/die/das).<br>Lern jedes Nomen mit seinem Artikel: der Löffel, die Gabel, das Messer.<br>Nomen auf -ung, -heit, -keit und -erei sind fast immer die-Wörter: die Wohnung, die Freiheit, die Metzgerei.<br>Wörter für Frauen auf -in sind immer die-Wörter: die Ärztin.<br>Nomen auf -nis sind meist das-Wörter, einige sind die-Wörter: das Gedächtnis, aber die Erlaubnis.<br>Viele Nomen auf -e sind die-Wörter, aber nicht alle: die Pfanne, aber der Löwe und das Auge.<br>Dieser, jeder und welcher haben die Endungen von der, die, das: der Topf → dieser Topf, das Glas → jedes Glas, die Tasse → welche Tasse.<br>Nominativ (wer oder was?) nach ein, kein, mein, dein, sein, ihr, unser, euer: der-Wort und das-Wort ohne Endung, die-Wort mit -e: ein Topf, kein Glas, meine Tasse.<br>Akkusativ (wen oder was?): Bei einem der-Wort bekommt das Artikelwort -en, bei einem die-Wort oder das-Wort bleibt es wie im Nominativ: Ich spüle den Topf, einen Teller, eine Tasse und ein Glas.<br>Dativ (wem? und nach mit, bei, von, aus, zu, seit): der-Wort und das-Wort mit -em, die-Wort mit -er: mit dem Löffel, aus meinem Glas, aus der Tasse.<br>Bei unser und euer gehört das -er zum Wort, die Endung kommt dahinter: unser Topf, unsere Pfanne, mit unserem Topf, mit unserer Pfanne.",
 99:"Nach der, die, das (auch dieser, jeder, welcher) hat das Adjektiv bei einem Nomen in der Einzahl (eine Person oder eine Sache) im Nominativ -e: der rote Schal, die rote Mütze, das rote Kleid.<br>Im Akkusativ hat bei einem Nomen in der Einzahl nach der, die, das nur das der-Wort -en: den roten Schal. Die rote Mütze und das rote Kleid bleiben gleich.<br>Nach ein, kein, mein (auch dein, sein, ihr, unser) im Nominativ: der-Wort -er, die-Wort -e, das-Wort -es: ein roter Schal, eine rote Mütze, ein rotes Kleid.<br>Im Akkusativ bleiben die-Wort und das-Wort so: eine rote Mütze, ein rotes Kleid. Das der-Wort hat -en: einen roten Schal.<br>Im Dativ und im Genitiv hat das Adjektiv nach der, die, das und nach ein, kein, mein immer -en: mit der roten Mütze, mit meinem roten Schal, die Farbe des roten Kleides.<br>Im Plural hat das Adjektiv nach die, diese, alle, keine, meine (auch deine, seine, ihre, unsere) immer -en: die roten Schals, diese roten Schals, keine roten Schals, unsere roten Schals.<br>Ohne Artikel hat das Adjektiv die Endung von der, den, dem, die, das. Beim der-Wort: heißer Tee, heißen Tee, mit heißem Tee.<br>Ohne Artikel beim die-Wort: kalte Milch, mit kalter Milch. Beim das-Wort: kaltes Wasser, mit kaltem Wasser. Im Plural: rote Äpfel, mit roten Äpfeln.<br>Beim Vergleichen: Adjektiv + -er, danach als: billig → billiger als. Oft wird a, o, u dabei zu ä, ö oder ü: alt → älter, jung → jünger. Ausnahme: gut → besser als.<br>Vor der -er-Form steht kein „mehr“: Der Schal ist weicher als die Mütze. Mit viel oder noch davor wird der Vergleich deutlicher: viel älter.<br>Bei gleich viel: so oder genauso + Adjektiv + wie, auch mit nicht: Die Mütze ist so bunt wie der Schal. Der Mantel ist nicht genauso sauber wie die Jacke.<br>Vor dem Nomen bekommt die -er-Form noch die Endung: ein dunklerer Mantel, mit einem dunkleren Mantel.<br>Höchste Stufe: am + -sten nach dem Verb: Dieser Schal ist am weichsten. Vor dem Nomen -st- und danach die normale Endung: die dünnste Mütze, mit der dünnsten Mütze.<br>Nach -t, -d, -s, -ß und -z kommt meist ein -e- dazu: am heißesten, der heißeste Tee. Aber: groß → am größten.",
 100:"Ein Nebensatz beginnt oft mit dass, weil, da, obwohl, wenn, damit, sodass, bevor, nachdem oder während. Im Nebensatz steht das Verb am Ende: Das Zelt wackelt, weil es stürmt.<br>Auch der, die, das, den, dem nach einem Nomen und Komma (auch mit Präposition: mit dem, in der) leiten meist einen Nebensatz ein. Sie stehen dann für das Nomen davor, das Verb steht am Ende: Sie trägt den Schal, den er gestrickt hat.<br>Fast alle anderen Wörter stehen vor dem Verb, auch das Wort nicht: …, obwohl er nicht müde ist.<br>Modalverb im Nebensatz: erst der Infinitiv, ganz am Ende das Modalverb: …, weil sie schwimmen will.<br>Perfekt im Nebensatz: hat oder ist steht ganz am Ende: …, dass er gelacht hat.<br>Trennbares Verb im Nebensatz: zusammen am Ende: …, wenn der Vorhang aufgeht.<br>Steht der Nebensatz vorn, kommt nach dem Komma sofort das Verb: Bevor Papa einkauft, schreibt er einen Zettel.<br>Ausnahme: Nach einem Nebensatz mit wenn, sobald oder nachdem darf nach dem Komma noch „dann“ stehen, danach kommt sofort das Verb: Wenn Papa einkauft, dann schreibt er einen Zettel.<br>Hauptsatz mit Modalverb: Modalverb an Position 2, Infinitiv am Ende: Am Sonntag will Papa angeln.<br>Infinitiv mit zu: zu und Infinitiv stehen am Ende: Sie vergisst oft, die Blumen zu gießen.<br>Bei trennbaren Verben steht zu in der Mitte, alles ist ein Wort: Er plant, seinen Onkel anzurufen. In anzurufen steht zu zwischen an und rufen.",
 101:"Im Hauptsatz einer Aussage steht das Verb an Position 2. Oft ist das Subjekt Position 1: Mein Onkel kocht am Abend Suppe.<br>Zeitangabe oder Ort vorn: Das Verb bleibt an Position 2, dann folgt das Subjekt: Am Abend kocht mein Onkel Suppe. Im Keller wohnt eine Spinne.<br>Deshalb, deswegen, trotzdem, dennoch, außerdem, zudem, dann oder danach vorn im Hauptsatz: sofort das Verb, dann das Subjekt, auch nach einem Komma: Opa friert, trotzdem trägt er keinen Schal.<br>Im Nebensatz (wenn, weil, obwohl, als, nachdem, bevor, sobald) steht das Verb am Ende: …, wenn Besuch kommt.<br>Steht der Nebensatz vorn, ist er Position 1. Nach dem Komma kommt sofort das Verb: Wenn Besuch kommt, kocht mein Onkel Suppe.<br>Ausnahme: Nach einem Nebensatz mit wenn, sobald oder nachdem darf nach dem Komma noch „dann“ stehen, danach kommt sofort das Verb: Wenn Besuch kommt, dann kocht Oma Suppe.<br>Zwei Verben: Modalverb, haben oder sein an Position 2, das zweite Verb am Ende: Danach muss Opa spülen.<br>Trennbare Verben: Verb an Position 2, der trennbare Teil am Ende: Gleich ruft Oma an.<br>Nach und, aber, oder, denn bleibt der Hauptsatz ein Hauptsatz: Verb an Position 2, meist mit dem Subjekt davor: Opa gähnt, denn sein Wecker klingelte um fünf.<br>Nach und, aber, oder, denn zählst du neu. Steht danach zum Beispiel deshalb, ist das Position 1, und das Verb kommt sofort: Oma hustet, und deshalb kocht sie Tee.",
 102:"„als“: einmal in der Vergangenheit. Das Telefon klingelte, als ich mir die Zähne putzte.<br>„wenn“: jetzt oder in der Zukunft. Ich sage dir Bescheid, wenn das Paket da ist.<br>„wenn“ nennt auch eine Bedingung. Iss einen Apfel, wenn du Hunger hast.<br>„wenn“ auch: immer wieder, auch in der Vergangenheit. Unser Hund bellte jeden Morgen, wenn der Postbote kam.<br>In der Vergangenheit entscheidest du so: einmal → als. Immer wieder (immer wenn, jedes Mal, wenn) → wenn.<br>„wann“: Frage nach der Zeit, auch im Nebensatz. Wann fährt die Fähre? Ich frage am Hafen, wann die Fähre fährt.<br>„ob“: Ja/Nein-Frage im Nebensatz, auch mit oder (… oder nicht). Oft nach: fragen, wissen wollen, nicht sicher sein. Ist die Apotheke offen? Keiner weiß, ob die Apotheke offen ist.<br>„dass“: leitet eine Aussage ein. Ich hoffe, dass die Apotheke noch offen ist.<br>Fragewort (wo, wer, wie, warum, was) im Nebensatz: Verb am Ende. Wo ist der Ausgang? Sag mir, wo der Ausgang ist.<br>Im Nebensatz mit als, wenn, wann, ob und dass steht das Verb am Ende. Schreib mir, wann du Zeit hast.",
 103:"Frag: Wer oder was ist das Subjekt? Einer (eine Person, eine Sache): Verb wie bei er, sie, es. Der Zug hält am Bahnhof. Meine Tante wohnte in Kiel.<br>Mehrere: Verb wie bei sie (Plural) und wir, meist mit -en oder -n. Die Züge halten am Bahnhof. Meine Tanten wohnten in Kiel.<br>ich, du und ihr haben eigene Endungen: ich spiele, du spielst, ihr spielt.<br>Manche Verben ändern bei du und er, sie, es einen Buchstaben in der Mitte: braten → du brätst, er brät; brechen → du brichst, er bricht. Bei ich, wir, ihr und sie (Plural) ändert sich nichts: ihr bratet, ihr brecht.<br>Modalverben und wissen haben bei ich und er, sie, es keine Endung: ich kann, er kann, sie soll, er weiß. Bei ich, du, er, sie, es ändert sich meist auch der Buchstabe in der Mitte: können → du kannst, wissen → du weißt.<br>jeder, jede, jedes, niemand, keiner, man und Nomen für eine Gruppe (die Familie, der Chor, die Polizei): Verb wie bei er, sie, es. Niemand antwortet. Der Chor singt im Dom.<br>Hängt am Subjekt noch etwas dran (der Zwillinge, aus dem Chor), zählt meist das Wort davor. Die Mutter der Zwillinge kocht. Jeder aus dem Chor singt mit.<br>Zwei Subjekte, verbunden mit „und“: mehrere. Auch die meisten, viele, alle, beide, einige: mehrere. Der Bäcker und sein Sohn backen Brot. Die meisten Fans jubeln.<br>Das Subjekt steht oft hinter dem Verb oder weit weg vom Verb. Auf dem Balkon blühen zwei Rosen. Die Leute, die im Hof grillen, lachen laut.<br>es gibt: Verb wie bei er, sie, es, auch bei mehreren Sachen. In der Stadt gibt es zwei Kinos.<br>Die Zeitangabe entscheidet: seit … (auch seit gestern), jetzt, im Moment, morgen oder nächste Woche → Präsens; gestern oder letzte Woche → Präteritum. Seit Montag hustet meine Oma. Gestern hustete sie die ganze Nacht.<br>Viele Verben bilden das Präteritum ohne -te. Auch dann passt die Form zum Subjekt: er schlief, sie schliefen.",
 104:"Präteritum: Es ist wirklich passiert. Das Signal ist eine Zeitangabe in der Vergangenheit, zum Beispiel gestern, letzte Woche oder damals: Gestern musstest du lange warten.<br>Bei müssen, können, dürfen, haben und sein hat das Präteritum kein ä, ö oder ü: du musstest, du konntest, du durftest, du hattest, du warst.<br>Konjunktiv II: Es ist nur gedacht oder gewünscht. Bei diesen fünf Verben hat er ä, ö oder ü: du müsstest, du könntest, du dürftest, du hättest, du wärst.<br>Signal für Konjunktiv II: ein wenn-Satz, der nur gedacht ist. Hat ein Teil würde oder eine Form im Konjunktiv II wie du hättest, du wärst oder du könntest, steht auch der andere Teil im Konjunktiv II. Wenn du noch eine Stunde fernsehen dürftest, würdest du dich freuen.<br>Signal für Konjunktiv II: an deiner Stelle. An deiner Stelle würde ich einen Schirm mitnehmen.<br>Signal für Konjunktiv II: ich wünschte. Ich wünschte, es gäbe hier mehr Schnee.<br>Viele Verben bilden das Präteritum ohne -te. Sie ändern dafür einen Buchstaben in der Mitte, manchmal auch mehrere: singen → sang, schreiben → schrieb.<br>Bei ich und er/sie/es hat diese Form meist keine Endung, auch kein -e: ich sang, er schrieb. Bei wir und sie (Plural) kommt -en dazu: wir sangen.<br>Viele dieser Verben haben drei verschiedene Formen: singen, sang, gesungen.",
 105:"Passiv zeigt, was mit einer Person oder Sache passiert. Form: werden + Partizip. Aktiv: Der Maler streicht die Wand. Passiv: Die Wand wird gestrichen.<br>Präsens (jetzt, jeden Tag, morgen): ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie werden. Ein Subjekt: Das Brot wird gebacken. Mehrere: Die Brote werden gebacken.<br>Präteritum (gestern, letzte Woche, im letzten Jahr): wurde, bei mehreren wurden. Die Brücke wurde 1990 gebaut. Die Brücken wurden 1990 gebaut.<br>Perfekt (schon, inzwischen, gerade eben; das Ergebnis zählt jetzt): sein (ich bin, du bist, er ist, sie sind) + Partizip + worden. Die Brücke ist inzwischen gebaut worden.<br>Im Passiv heißt es worden. „Geworden“ steht allein, ohne ein zweites Partizip davor: Er ist Bäcker geworden.<br>Das war vorher schon passiert: war + Partizip + worden. Vor dem Stadtfest war die Brücke schon gebaut worden.<br>Zukunft: wird + Partizip + werden. Die Brücke wird nächstes Jahr gebaut werden.<br>Mit einer Zeitangabe für später (morgen, nächste Woche) genügt meist das Präsens: Die Brücke wird morgen freigegeben.<br>Mit Modalverb: Modalverb + Partizip + werden. Die Wand muss gestrichen werden. Auch im Präteritum: Die Wand musste gestrichen werden. Das Modalverb passt zum Subjekt: Die Wände müssen gestrichen werden.<br>Das Verb der Handlung steht im Passiv immer als Partizip. Falsch: Der Rasen wurde mähen. Richtig: Der Rasen wurde gemäht.<br>Partizip: oft ge- + Verb + -t (gemacht). Bei trennbaren Verben steht ge- meist in der Mitte (aufgeräumt). Verben auf -ieren haben kein ge- (studiert). Viele Verben haben eine eigene Form auf -en, oft mit anderem Buchstaben in der Mitte: finden → gefunden, werfen → geworfen, singen → gesungen.<br>Im Nebensatz steht die Form von werden, sein oder vom Modalverb ganz am Ende: weil die Brücke gebaut wird; weil die Brücke gebaut worden ist; weil die Wand gestrichen werden muss.<br>Wer es tut: von + Dativ (von der Firma, vom Bäcker). Eine Ursache steht oft mit durch + Akkusativ (durch den Regen). Achte auf den Fall: von dem Regen, durch den Regen.<br>Zustand (seit, noch, schon lange), das Ergebnis ist da: sein + Partizip. Die Tür ist noch abgeschlossen. Vorgang, jemand tut etwas (gerade, jeden Tag, morgen): Die Tür wird gerade abgeschlossen.",
 106:"Indirekte Rede: Du gibst wieder, was jemand gesagt hat. Im Aufsatz (Schriftsprache) steht das Verb dann im Konjunktiv I: Die Nachbarin sagt, der Aufzug laufe wieder.<br>Konjunktiv I bei er, sie, es und man: bei den meisten Verben der Infinitiv ohne -n: lesen → er lese, wissen → sie wisse, treffen → man treffe.<br>Modalverben genauso, ö und ü aus dem Infinitiv bleiben: mögen → er möge, müssen → er müsse, können → sie könne.<br>Das Verb „sein“ hat eigene Formen: ich sei, er/sie/es sei, sie (Plural) seien.<br>Im Hauptsatz steht bei trennbaren Verben der erste Teil am Ende: einkaufen → Er sagt, er kaufe morgen ein.<br>Vergangenheit: Konjunktiv I von haben oder sein + Partizip: „Ich bin gerannt.“ → Er sagt, er sei gerannt.<br>Zukunft: Konjunktiv I von werden + Infinitiv: „Ich werde dich morgen anrufen.“ → Sie sagt, sie werde mich morgen anrufen.<br>Mit dass steht das Verb am Ende, auch im Konjunktiv I: Er sagt, dass er krank sei.<br>Auch im Nebensatz der Rede steht Konjunktiv I: Sie erzählt, sie lerne Spanisch, weil ihre Oma in Madrid wohne.<br>Nach laut kann auch Konjunktiv I stehen: Laut Wetterbericht sei es morgen sonnig.<br>Forderung: Was jemand verlangt, steht auch im Konjunktiv I, oft mit sollen oder müssen: Die Schaffnerin verlangt, jeder Fahrgast solle seine Fahrkarte vorzeigen.<br>Entscheidungsregel: In der Schriftsprache nimmst du Konjunktiv I, wenn er anders aussieht als das Präsens. Dann ist das Präsens (er läuft) falsch. Sieht der Konjunktiv I aus wie das Präsens (sie haben), nimmst du die Ersatzform mit Konjunktiv II: Die Gäste sagen, sie hätten Durst.<br>Fragt eine Karte in diesem Thema nach dem Verb, ist der Konjunktiv I gefragt. Die Ersatzform übst du im Thema Konjunktiv II.<br>Wörter wie ich, mein, wir wechseln, wenn jemand anderes berichtet: Aus ich wird er oder sie, aus mein wird sein oder ihr, aus wir wird sie, aus unser wird ihr. Ida sagt: „Ich kenne meinen Text.“ → Ida sagt, sie kenne ihren Text.<br>Sagt jemand etwas zu dir, wird aus du ein ich: „Du bist dran.“ → Er sagt, ich sei dran.",
 108:"Ein Relativsatz beschreibt ein Nomen genauer. Er beginnt mit einem Relativpronomen, das Verb steht ganz am Ende: der Koffer, der noch im Auto liegt; der Salat, den er gemacht hat.<br>Genus und Plural nimmt das Relativpronomen vom Nomen davor: der Löffel → der, die Gabel → die, das Messer → das, die Tassen (Plural) → die.<br>Den Fall bestimmt der Relativsatz selbst. Wer? Nominativ: der Koch, der heute kocht.<br>Wen oder was? Akkusativ: der Topf, den ich spüle. Nur beim der-Wort ändert sich die Form zu „den“; die, das und die (Plural) bleiben gleich.<br>Wem? Dativ, zum Beispiel bei helfen, danken, antworten, begegnen, folgen: dem (der-Wort und das-Wort), der (die-Wort), denen (Plural). Beispiel: die Köchin, der ich helfe; die Kellner, denen ich danke.<br>Die Form „denen“ gibt es nur im Dativ Plural.<br>Eine Präposition steht vor dem Relativpronomen und bestimmt den Fall.<br>Dativ nach mit, bei, von, aus, zu: die Schüssel, aus der ich esse.<br>Akkusativ nach für, um, durch, gegen: der Tunnel, durch den wir fahren.<br>Bei Verben mit Präposition gilt der Fall des Verbs. Akkusativ zum Beispiel bei sprechen über, denken an, achten auf, sich kümmern um: der Einkauf, über den wir sprechen; die Gäste, um die ich mich kümmere.<br>Steht ein Modalverb im Relativsatz, kommt am Ende erst der Infinitiv, dann das Modalverb: das Brot, das ich schneiden soll.<br>Wessen? Genitiv: dessen nach der-Wort und das-Wort, deren nach die-Wort und Plural. Danach kommt das Nomen ohne Artikel: der Gemüsehändler, dessen Stand neu ist; die Köchin, deren Suppe berühmt ist.<br>Nach alles (ohne Nomen) und nichts steht im Aufsatz was: Er isst nichts, was scharf ist.<br>Meint der Relativsatz den ganzen Satz davor, steht auch was: Der Koch hat gekündigt, was alle überrascht.<br>Nach einem Nomen wie das Rezept steht im Aufsatz das: das Rezept, das ich mag. Das Relativpronomen „das“ schreibt man mit einem s. Die Form „dass“ ist nie ein Relativpronomen.<br>Nach dort steht meist wo: Wir essen dort, wo es ruhig ist.<br>Nach einem Ort geht wo, wenn der Relativsatz auf Wo? antwortet: das Café, wo wir frühstücken (Wo frühstücken wir? Im Café).<br>Hier geht auch Präposition und Relativpronomen: das Café, in dem wir frühstücken.<br>Bei Sachen ohne Ort steht im Aufsatz der, die, das oder Präposition und Relativpronomen: die Gerichte, die wir kochen; die Methode, mit der wir backen.<br>Nach einer Zeit steht im Aufsatz Präposition und Relativpronomen. Im Gespräch hört man oft wo.<br>Bei einer Zeit steht nach in oder an der Dativ: der Abend, an dem wir kochen. Meist steht an bei Tagen und Tageszeiten (der Morgen, an dem …), in bei Woche, Monat, Jahr, Zeit, Moment und Nacht.",
 109:"Im Aufsatz schreibst du Schriftsprache. Wörter aus der Umgangssprache ersetzt du: flitzen → rennen, der Schmöker → das Buch.<br>Englische Wörter aus der Umgangssprache ersetzt du meist durch deutsche: das Event → die Veranstaltung, shoppen → einkaufen.<br>Kurze Wörter aus der Umgangssprache schreibst du im Aufsatz meist ganz aus: das Abi → das Abitur, Franz → Französisch.<br>Auch vor einem Adjektiv ersetzt du Wörter aus der Umgangssprache: tierisch kalt → extrem kalt.<br>Kurze Formen wie rüber sind Umgangssprache. Im Aufsatz schreibst du die lange Form: rüber → hinüber, drüber → darüber.<br>Wem gehört etwas? Dann steht im Aufsatz meist der Genitiv statt „von“ mit Dativ: das Auto von meiner Tante → das Auto meiner Tante.<br>Beim der-Wort und beim das-Wort bekommt das Nomen im Genitiv meist -s oder -es: der Garten von dem Bäcker → der Garten des Bäckers.<br>Beim die-Wort bleibt das Nomen im Genitiv gleich, der Artikel heißt der: die Stimme von der Sängerin → die Stimme der Sängerin.<br>Vor einem Namen steht im Aufsatz meist kein Artikel: der Paul → Paul, die Frau Winkler → Frau Winkler.<br>„Und dann“ am Satzanfang wirkt im Aufsatz mündlich. Im Aufsatz beginnst du den Satz mit einem Verbindungswort, das zur Bedeutung passt: zuerst, zum Schluss.",
 111:"„das“ ist Artikel oder steht für ein das-Wort. Dann kannst du dieses oder welches einsetzen: das Heft, das du suchst.<br>„dass“ beginnt einen Nebensatz. Dort passt weder dieses noch welches: Ich glaube, dass es schneit.<br>Klingt a, e, i, o, u, ä, ö oder ü kurz, folgt oft ein doppelter Buchstabe oder tz: die Tasse, die Katze.<br>Wörter auf -nis haben im Plural ss: das Zeugnis, die Zeugnisse.<br>Ein langes i schreibst du meist ie: der Brief.<br>Ein h nach einem langen Laut haben nur manche Wörter, lern sie mit: das Jahr mit h, der Plan ohne h.<br>Ein verwandtes Wort hilft: der Wald → die Wälder, also ä. Oft genauso bei au → äu und u → ü: der Traum → die Träume, der Hut → die Hüte. Das Bild → die Bilder, also d am Ende.<br>Wörter aus anderen Sprachen behalten oft ihre Schreibung: das Thema, der Clown.<br>Sprich lange Wörter in Silben, dann fehlt kein Buchstabe: Ge-burts-tag.<br>Nomen schreibst du groß, ein Adjektiv vor einem Nomen klein: die blaue Jacke.<br>Folgt auf beim oder zum ein Verb, ist es meist ein Nomen und groß: beim Zeichnen.<br>Steht „das“ als Artikel vor einem Verb, wird das Verb zum Nomen und groß: das Singen.<br>Nach etwas, nichts und alles wird ein Adjektiv meist zum Nomen und groß: nichts Schlimmes.<br>Nomen und Verb, zwei Verben sowie zu und ein Nomen schreibst du meist getrennt: Ski fahren, schwimmen gehen, zu Ende.<br>Trennbare Verben schreibst du im Infinitiv zusammen: aufstehen.<br>Wörter wie irgendwer oder irgendwie schreibst du meist zusammen: irgendwie.<br>Hat ein Teil schon einen Bindestrich oder mehrere Wörter, verbindest du alle Teile mit Bindestrich: die U-Bahn-Station.",
 112:"Viele Verben haben eine feste Präposition. Lern Verb und Präposition immer zusammen: warten auf, teilnehmen an, sich kümmern um.<br>Nach mit, von, zu, nach, aus und bei steht immer Dativ, nach vor und unter bei Verben meist auch: Das hängt von deiner Laune ab. Er schützt sich vor der Sonne.<br>Nach für, um und gegen steht immer Akkusativ, nach auf und über bei Verben fast immer: Sie interessiert sich für den Film. Wir warten auf den Zug.<br>Sich freuen auf: Es kommt noch. Sich freuen über: Es ist schon da.<br>Bei an lernst du mit dem Verb, ob Akkusativ oder Dativ kommt: sich erinnern an den Ausflug (Akkusativ), teilnehmen an dem Kurs (Dativ).<br>Manche Verben haben zwei Präpositionen: sich entschuldigen bei (Person) und für (Sache), sich beschweren bei (Person) und über (Sache), sich bewerben bei (Firma) und um (Stelle). Beispiel: Sie beschwert sich beim Hausmeister über die kalte Heizung.<br>Sorgen für heißt: etwas tun, damit etwas gut läuft. Die Lehrerin sorgt für Ordnung. Sich sorgen um heißt: Angst um jemanden haben. Sie sorgt sich um ihre kleine Schwester.<br>Frage nach einer Sache: wo + Präposition, zum Beispiel womit. Beginnt die Präposition mit a, i, u oder ü, kommt ein r dazu: Worin liegt das Problem? Im Gespräch hört man „mit was“, im Aufsatz schreibst du „womit“.<br>Im Satz steht für eine Sache da + Präposition, auch hier mit r vor a, i, u oder ü: damit, darin. Das gilt auch vor einem Nebensatz mit dass: Wir reden darüber, dass die Ferien bald anfangen.<br>Für eine Person fragst du mit Präposition + wen oder wem: Mit wem sprichst du? Im Satz steht Präposition + ihn, sie, ihm oder ihr: Kennst du Tom? Ich spiele oft Schach gegen ihn.",
 116:"Der Genitiv zeigt, wem etwas gehört oder zu welcher Sache etwas gehört. Frage: Wessen? Beispiel: die Jacke des Lehrers, der Anfang des Konzerts.<br>Beim der-Wort und das-Wort steht im Genitiv des, eines, meines, dieses. Das Nomen bekommt meist -s: des Pullovers, eines Fensters.<br>Nomen auf -s, -ß oder -z bekommen -es: des Kreises, des Grußes. Nomen auf -sch oder -st und viele kurze Nomen bekommen meist auch -es: des Tisches, des Tages.<br>Beim die-Wort und im Plural steht im Genitiv der, einer, meiner, dieser. Das Nomen bekommt meist kein -s: das Dach der Garage, die Hefte der Kinder.<br>Nach des, eines, meines, dieses und nach der, einer, meiner, dieser bekommt das Adjektiv im Genitiv -en: des alten Pullovers, der kleinen Küche.<br>Die meisten Namen bekommen im Genitiv nur -s, ohne Apostroph: Annas Zimmer. Endet der Name auf s, x oder z, steht ein Apostroph: Max’ Rad.<br>Auch für „eins von ihren Liedern“ kannst du den Genitiv Plural nehmen: eines ihrer Lieder.<br>Diese Präpositionen stehen mit Genitiv: wegen, trotz, während, statt, aufgrund, innerhalb, außerhalb, anhand, angesichts, infolge, mithilfe. Beispiel: wegen des Hagels. Im Gespräch hört man oft wegen dem Hagel, in der Schriftsprache steht der Genitiv.<br>Bei laut und dank sind Genitiv und Dativ richtig: laut des Berichts, laut dem Bericht. Hat das Nomen die Endung -s oder -es, nimm den Genitiv: dank des Regens.<br>Im Aufsatz zeigst du mit dem Genitiv, wem etwas gehört: das Auto meiner Tante. Mit von klingt es nach Umgangssprache.",
 118:"Verb am Ende (Nebensatz): nach weil und da (Grund), obwohl (Gegensatz zum Grund), sodass (Folge), damit (Wozu?), indem (Wie?) und nach während, bevor, sobald, seitdem, bis (Zeit): …, weil die Batterie leer ist.<br>Verb sofort danach: Stehen deshalb, also, daher (Folge), trotzdem, dennoch (Gegensatz zum Grund) vorn im Hauptsatz, kommt sofort das Verb: …, deshalb leuchtet die Lampe nicht. Bei jedoch meist auch.<br>Genauso nach vorher, sofort, damals, außerdem und inzwischen. Sie machen keinen Nebensatz: Inzwischen ist die Batterie voll.<br>Verbinden „denn“, „aber“, „und“ oder „oder“ zwei Hauptsätze, steht das Verb an Position 2, meist mit dem Subjekt davor: …, denn die Batterie ist leer.<br>Zeit: während (gleichzeitig; auch als Gegensatz: Sie liest gern Krimis, während ihr Freund lieber Comics liest), bevor (der Hauptsatz passiert zuerst), sobald (direkt im Anschluss), seitdem (ab diesem Zeitpunkt und noch jetzt), bis (nennt das Ende).<br>„als“: einmal in der Vergangenheit. „wenn“: immer wieder oder in der Zukunft. „wann“: Frage nach der Zeit. Im Nebensatz steht nach allen drei das Verb am Ende: Als der Strom ausfiel, war es dunkel.<br>Nachdem sagt, was zuerst passiert ist, mit hat/ist oder hatte/war und Partizip: Nachdem sie die Batterie geladen hatte, …<br>Hat der Nebensatz zwei Teile mit und, steht in beiden das Verb am Ende. Trennbare Verben stehen dort zusammen (…, weil sie früh aufwacht). Bei einem Modalverb erst der Infinitiv, dann das Modalverb (…, weil er noch anrufen muss).<br>Steht der Nebensatz vorn, kommt nach dem Komma meist sofort das Verb (bei je … desto siehe unten): Obwohl die Batterie leer ist, leuchtet die Lampe.<br>Treffen dass und wenn zusammen, beende meist zuerst den Satz mit dass, dann folgt wenn: Es ist klar, dass die Lampe ausgeht, wenn die Batterie leer ist.<br>Achtung: Vor einem Nomen machen trotz, statt und während keinen Nebensatz (während des Essens). Das Wort „dafür“ bedeutet „für etwas“ und nennt keine Folge.<br>„sowohl … als auch“: beides. Bei zwei Subjekten steht das Verb meist im Plural: Sowohl die Batterie als auch das Kabel sind neu.<br>„weder … noch“: keins von beiden, ohne nicht oder kein: Die Lampe ist weder hell noch billig.<br>„entweder … oder“: eins von beiden: Wir kaufen entweder eine Lampe oder eine Kerze.<br>„nicht nur …, sondern auch“: Das Zweite kommt dazu. Steht nicht nur vorn, kommt danach sofort das Verb: Nicht nur die Lampe ist neu, sondern auch das Kabel.<br>„zwar …, aber“: Das Erste stimmt, das Zweite ist ein Gegensatz: Die Lampe ist zwar hell, aber sie wird heiß.<br>„einerseits …, andererseits“: zwei Seiten einer Sache. Steht das Wort vorn, kommt sofort das Verb: Einerseits ist die Lampe hell, andererseits braucht sie viel Strom.<br>Je … desto (oder umso): Nach je steht das Verb am Ende. Nach desto + Adjektiv (auch mit Nomen: desto mehr Licht) kommt sofort das Verb: Je voller die Batterie ist, desto heller leuchtet die Lampe.",
 120:"Manche Verben brauchen den Dativ. Frage: Wem? Beispiel: Das Eis schmeckt dem Bademeister.<br>Verben mit Dativ: helfen, danken, gratulieren, folgen, begegnen, gehören, gefallen, passen, schmecken, ähneln, gehorchen, vertrauen, glauben, verzeihen, zuhören, zusehen, zustimmen, widersprechen, antworten, schaden, nützen, drohen, raten, wehtun, leidtun. Beispiel: Paul ähnelt seinem Großvater.<br>Beim der-Wort und das-Wort im Dativ: dem, einem, diesem, jedem, meinem, seinem. Beispiel: Die Mütze steht meinem Cousin gut.<br>Beim der-Wort im Akkusativ: den, einen, diesen, meinen, seinen.<br>Beim die-Wort im Dativ: der, einer, dieser, meiner. Beispiel: Sie ähnelt ihrer Tante.<br>Plural im Dativ: den, allen, meinen. Das Nomen bekommt -n, außer es endet schon auf -n oder -s. Beispiel: Die Suppe schmeckt den Gästen.<br>Wörter wie ich, du, er im Dativ: mir, dir, ihm, ihr, uns, euch, ihnen. Im Akkusativ: mich, dich, ihn, sie, es, uns, euch, sie.<br>Gibt es schon eine Sache im Akkusativ, steht die Person im Dativ, auch bei mir und dir: Ich putze mir die Zähne.<br>Viele Verben brauchen zwei Teile: die Person im Dativ (Wem?) und die Sache im Akkusativ (Was?). Beispiel: Er verkauft seinem Cousin den alten Fernseher.<br>Verben mit Dativ und Akkusativ: geben, schenken, leihen, borgen, erklären, zeigen, empfehlen, schicken, bringen, erzählen, versprechen, anbieten, verbieten, erlauben, kaufen, schreiben, wünschen, beibringen, mitteilen, vorlesen, sagen, servieren, verraten.<br>Reihenfolge: Sind Sache und Person beide kurze Wörter, steht die Sache zuerst. Beispiel: Die Lampe? Er verkauft sie uns.<br>Kurze Wörter für die Sache: es, sie, ihn. Kurze Wörter für die Person: mir, dir, ihm, ihr, uns, euch, ihnen.<br>Bei glauben und verzeihen kann auch eine Sache im Akkusativ dazukommen: jemandem etwas glauben, jemandem etwas verzeihen.",
 107:"Konjunktiv II: Etwas ist nur gedacht oder gewünscht, in Wirklichkeit ist es anders: Wenn du Flügel hättest, würdest du über die Alpen fliegen.<br>Eigene Formen mit ä, ö oder ü: sein → ihr wärt, haben → ihr hättet, können → ihr könntet, müssen → ihr müsstet, dürfen → ihr dürftet. Bei sein, haben und den Modalverben nimmst du im Aufsatz meist diese kurze Form.<br>Im Präteritum haben diese Verben und das Verb werden kein ä, ö oder ü: ihr wart, ihr hattet, ihr konntet, ihr musstet, ihr durftet, ihr wurdet.<br>Bei den meisten anderen Verben nimmst du würde + Infinitiv am Ende: Ihr würdet bestimmt gern mitsingen.<br>Auch kommen, geben, finden und wissen haben eigene Formen: es käme, es gäbe, sie fände, du wüsstest. Bei diesen Verben passt im Aufsatz die eigene Form oder würde + Infinitiv.<br>Wunsch mit doch oder nur: Wenn ihr doch nur pünktlich wärt!<br>Ohne wenn steht das Verb ganz vorn: Hättest du ein Zelt, würdest du am See übernachten.<br>Nach als ob steht das Verb am Ende, nach als direkt danach: Ihr tut so, als ob ihr nichts gehört hättet.<br>Höfliche Bitte: Würdest du mir kurz die Tür aufhalten?<br>Rat mit sollen: Ihr solltet euch eine Mütze aufsetzen.<br>Vergangenheit: Konjunktiv II von haben oder sein + Partizip: Wärt ihr mitgekommen, hättet ihr die Sterne gesehen.<br>Im Aufsatz gilt: In einem Satz mit wenn steht meist auch der andere Teil im Konjunktiv II: Wenn ihr leiser wärt, würdet ihr den Specht hören.<br>Kann es wirklich passieren, stehen meist beide Teile im Präsens: Wenn du morgen Zeit hast, gehen wir schwimmen.<br>Entscheidungsregel: Ist es wirklich passiert (gestern, letzte Woche, damals), nimmst du das Präteritum: Damals konntet ihr noch nicht lesen. Ist es nur gedacht, nimmst du den Konjunktiv II.<br>Indirekte Rede in der Schriftsprache: Sieht der Konjunktiv I aus wie das Präsens (sie haben, sie können, sie werden, sie kommen), nimmst du die Ersatzform mit Konjunktiv II: Die Zwillinge sagen, sie kämen später.",
 110:"Feste Verbindung: Ein Nomen und ein Verb gehören zusammen. Das Verb kannst du meistens nicht frei tauschen: In den Ferien machen wir viele neue Erfahrungen.<br>Oft passen machen, geben oder haben nicht. In der Schriftsprache steht dann ein anderes Verb: Wir treffen eine Wahl (falsch: Wir machen eine Wahl).<br>Das Verb änderst du wie sonst auch, in jeder Form: Wir führen ein Gespräch. Wir führten ein Gespräch. Wir haben ein Gespräch geführt.<br>Bei manchen Verbindungen passen zwei Verben: eine Gelegenheit nutzen oder ergreifen, Verantwortung übernehmen oder tragen.<br>Manche Verbindungen haben eine feste Präposition: Rücksicht nehmen auf + Akkusativ, Stellung nehmen zu + Dativ, Interesse haben an + Dativ, Angst haben vor + Dativ, Einfluss haben auf + Akkusativ, sich Sorgen machen um + Akkusativ (auch: wegen + Genitiv).<br>Manche Verbindungen haben eine Präposition vor dem Nomen: zur Verfügung stehen, zur Auswahl stehen, unter Druck stehen, im Mittelpunkt stehen, an Bedeutung gewinnen, in Tränen ausbrechen, zu einem Kompromiss kommen, sich zu Wort melden.<br>treffen: eine Entscheidung treffen (sich entscheiden), eine Vereinbarung treffen (etwas fest abmachen), Maßnahmen treffen (etwas gegen ein Problem tun).<br>stellen: eine Frage stellen, eine Forderung stellen (etwas verlangen).<br>nehmen: Stellung nehmen (öffentlich sagen, was man denkt), Rücksicht nehmen (an andere denken), Zeit in Anspruch nehmen (Zeit brauchen).<br>leisten: einen Beitrag leisten (bei etwas mithelfen), Widerstand leisten (sich wehren), jemandem Gesellschaft leisten (bei jemandem bleiben).<br>Weitere: Kritik äußern, eine Rede halten, eine Rolle spielen (wichtig sein), Herausforderungen bewältigen (schwierige Dinge schaffen), einen Plan umsetzen (machen, was man geplant hat), eine Prüfung ablegen (eine Prüfung machen).<br>geben, finden, fassen, ziehen, werfen: einen Hinweis geben, die Zusage geben, eine Lösung finden, einen Entschluss fassen (sich fest entscheiden), ein Fazit ziehen (am Ende zusammenfassen), einen Blick auf etwas werfen (kurz ansehen).<br>machen: einen Vorschlag machen, sich Sorgen machen, Fortschritte machen (besser werden). Hier ist machen richtig.<br>ergreifen, bringen: die Flucht ergreifen (schnell davonlaufen), etwas zur Sprache bringen (ein Problem ansprechen), etwas in Erfahrung bringen (etwas herausfinden).",
 113:"In jedem Satz ist höchstens ein Fehler. Manche Sätze sind richtig.<br>Genus und Endungen nach Präpositionen, bei Adjektiven und bei Nomen mit -n: aus dem Glas, ein warmes Bad, den Boten.<br>Verb zum Subjekt und zur Zeitangabe: Die Hunde bellen. Gestern lief sie los.<br>Passiv: werden + Partizip (Das Haus wird gebaut.). Im Perfekt steht die Form von werden ohne ge- am Ende.<br>Infinitiv mit oder ohne zu: will tanzen, hofft zu tanzen. Partizip als Adjektiv: das schlafende Kind, das gestrickte Tuch.<br>Konjunktiv II bei einem Wunsch, auch nach „Ich wünschte“: Ich wünschte, die Ferien wären länger.<br>Auch Relativpronomen, Verben mit Dativ oder Präposition, Genitiv, indirekte Rede, das oder dass und Verbindungswörter: die Frau, der ich winke.<br>Sprich lange Wörter langsam in Silben; das hilft oft gegen fehlende Buchstaben.",
 114:"Nomen mit -n (n-Deklination): Einige der-Wörter bekommen im Singular im Akkusativ, Dativ und Genitiv die Endung -n oder -en: der Rabe → den Raben, dem Raben, des Raben.<br>Dazu gehören oft der-Wörter für Personen und Tiere auf -e: der Rabe, der Bote.<br>Auch Nationalitäten auf -e: der Pole → mit dem Polen. Andere Nationalitäten bleiben ohne -n: der Italiener → mit dem Italiener.<br>Auch viele Personen auf -ent, -ant, -ist, -at, -oge, -graf: der Fotograf → mit dem Fotografen.<br>Ein paar Wörter musst du einfach lernen: Herr, Mensch, Nachbar, Held, Bauer.<br>Herr bekommt im Singular nur -n, im Plural -en.<br>Im Genitiv kommt kein -s dazu, außer bei einigen Wörtern wie Name, Gedanke und Buchstabe: des Buchstabens. Im Akkusativ und Dativ bekommen diese Wörter nur -n: mit dem Buchstaben.<br>Im Nominativ Singular (wer?) steht kein -n: Der Fotograf wartet.<br>Im Plural haben diese Nomen immer -n oder -en: die Raben, mit den Fotografen.<br>Die meisten anderen der-Wörter gehören nicht zu dieser Gruppe: der Tiger → den Tiger, dem Tiger, des Tigers. Im Plural: die Tiger.<br>Die-Wörter auf -e bekommen im Singular kein -n: die Katze → mit der Katze.",
 115:"Ein Partizip kann wie ein Adjektiv vor einem Nomen stehen.<br>Partizip I = Infinitiv + d: lachen → lachend, tropfen → tropfend.<br>Partizip I heißt: Das passiert gerade, die Person oder Sache tut es selbst: der tropfende Wasserhahn (Der Wasserhahn tropft.).<br>Bei Verben wie lachen, schlafen, husten gibt es vor dem Nomen nur das Partizip I: das lachende Baby.<br>Partizip II bildest du wie im Perfekt: er hat gekocht, er hat getrunken, er hat aufgeräumt → gekocht, getrunken, aufgeräumt.<br>Partizip II heißt oft: Mit der Sache wurde schon etwas gemacht: die gekochten Nudeln (Die Nudeln wurden gekocht.).<br>Bei Verben mit sein im Perfekt heißt Partizip II: Das ist schon passiert: das eingeschlafene Baby (Das Baby ist eingeschlafen.).<br>Tipp: Tut die Sache es gerade selbst? Dann Partizip I. Wurde es schon gemacht? Dann Partizip II.<br>Vor dem Nomen bekommt das Partizip die Endung wie beim Adjektiv (Thema Adjektivendungen): die gekochten Nudeln, ein gekochtes Ei, mit gekochtem Reis.<br>Das d im Partizip I bleibt immer: tropfende Wasserhähne.<br>Wörter vor dem Partizip gehören dazu: der seit Tagen tropfende Wasserhahn, die von meiner Großmutter gestrickte Mütze (die Mütze, die meine Großmutter gestrickt hat).<br>Wörter wie gerade, oft oder bald vor dem Partizip bekommen keine Endung: die gerade gekochten Nudeln.<br>Steht das Partizip I allein beim Verb (Wie kam er?), bekommt es keine Endung: Hustend kam er ins Zimmer.",
 117:"Verbalstil: Die Aussage steckt im Verb: Die Stadt renoviert das Museum.<br>Nominalstil: Aus dem Verb wird ein Nomen: die Renovierung des Museums. So schreibst du Gliederungspunkte und Überschriften.<br>Viele Nomen aus Verben enden auf -ung, -e oder -nis: einladen → die Einladung, suchen → die Suche, ergeben → das Ergebnis.<br>Auch der Infinitiv kann ein Nomen sein. Er ist ein das-Wort und wird großgeschrieben: das Schwimmen, beim Lesen.<br>-ung passt nicht bei jedem Verb. Manche Nomen haben eine eigene Form: anfangen → der Anfang, fliegen → der Flug.<br>Aus Adjektiven werden Nomen mit -heit oder -keit: frei → die Freiheit. Nach -lich und -ig steht meist -keit: ehrlich → die Ehrlichkeit. Sonst steht oft -heit: klug → die Klugheit.<br>Steht vor dem zweiten Nomen ein Artikelwort (des, der, eines, unser), nimmst du den Genitiv. Bei der- und das-Wörtern kommt dann meist -s oder -es dazu: der Bau eines Spielplatzes.<br>Steht kein Artikelwort davor, nimmst du meist von + Dativ: der Bau von Spielplätzen. Mit Adjektiv geht auch der Genitiv: die Wünsche junger Leute.<br>Steht die Sache schon im Genitiv, steht, wer etwas tut, oft mit durch + Akkusativ: die Renovierung des Museums durch eine Firma.<br>Folgt auf das Nomen ein Genitiv, behält es meist seinen Artikel, auch nach einer Präposition: Probleme mit der Anmeldung des Mopeds. Ein Adjektiv vor dem Nomen braucht seine Endung: der Kauf eines gebrauchten Autos.<br>Die Präposition vom Verb bleibt meist beim Nomen: sich beteiligen an → die Beteiligung an.<br>Umbau mit Genitiv: weil → wegen, obwohl → trotz: weil Lehrer fehlen → wegen des Lehrermangels, obwohl es Streit gab → trotz des Streits.<br>Umbau mit Dativ: nachdem → nach, bevor → vor, wenn → bei: nachdem der Unterricht vorbei ist → nach dem Unterricht, bevor die Prüfung beginnt → vor der Prüfung, wenn du Fragen hast → bei Fragen.<br>Umbau mit Mittel oder Ziel: indem → durch + Akkusativ, damit → zum oder zur: indem er spart → durch Sparen, damit sie sich erholt → zur Erholung.<br>Die Wörter weil, obwohl, nachdem, bevor, wenn, indem und damit leiten einen Nebensatz ein. Das Verb steht dann am Ende. Die Wörter wegen, trotz, nach, vor, bei, durch und zum stehen vor einem Nomen ohne eigenes Verb.",
 119:"Nach Modalverben steht der Infinitiv ohne zu, im Hauptsatz am Ende: Wir dürfen am Wochenende länger aufbleiben.<br>Auch nach werden und lassen steht der Infinitiv ohne zu: Morgen wird es schneien. Meine Großmutter lässt sich die Haare schneiden.<br>Ebenso nach gehen und bleiben: Am Freitag gehen wir tanzen. Nach sehen und hören steht der Infinitiv ohne zu, wenn du siehst oder hörst, wie jemand etwas tut: Ich höre ihn singen.<br>Nach den meisten anderen Verben steht der Infinitiv mit zu, zum Beispiel nach hoffen, versuchen, vergessen, anfangen, aufhören, vorhaben und versprechen: Paul hofft, beim Turnier zu gewinnen.<br>Ist das Subjekt in beiden Teilen gleich, steht nach diesen Verben der Infinitiv mit zu: Ich versuche, mehr Obst zu essen (ich versuche, ich esse).<br>Mit zu auch nach Nomen wie Zeit, Lust, Angst, Mut, Möglichkeit oder Gelegenheit und nach es ist + Adjektiv: Hast du Lust, mit uns Pizza zu backen? Es ist gesund, viel Wasser zu trinken.<br>Nach brauchen mit nicht, kein oder nur steht im Aufsatz der Infinitiv mit zu: Ihr braucht nur die erste Seite zu lesen.<br>Bei trennbaren Verben steht zu in der Mitte, alles in einem Wort: einkaufen → einzukaufen, anrufen → anzurufen.<br>Das zu steht direkt vor dem Infinitiv. Die anderen Wörter der Gruppe stehen davor, auch sich: Wir planen, im Juli an der Ostsee zu zelten. Ich habe keine Zeit, mich auszuruhen.<br>Mit um … zu nennst du ein Ziel (Wozu?). Beide Teile haben dasselbe Subjekt: Lea spart, um ein Zelt zu kaufen (Lea spart, Lea kauft).<br>Hat der zweite Teil ein anderes Subjekt, steht damit, und das Verb steht am Ende: Lea spart, damit ihr Bruder ein Zelt bekommt.<br>Mit ohne … zu sagst du, was nicht passiert: Er ging, ohne sich umzudrehen. Mit statt … zu (auch anstatt … zu) sagst du, was jemand stattdessen tut: Sie las, statt fernzusehen.<br>Eine Gruppe mit um, ohne oder statt … zu trennst du mit Komma ab, davor oder danach: Um fit zu bleiben, fährt Ida jeden Tag Rad.",
 121:"„es gibt“ + Akkusativ: Es gibt einen Brunnen.<br>Feste Verbindungen mit es: Es geht um viel Geld. Es handelt sich um einen Irrtum.<br>Wetter, Temperatur, Uhrzeit, hell und dunkel: Es donnert. Es ist kühl. Es ist halb acht.<br>In diesen Fällen bleibt es, auch wenn ein anderes Wort vorn steht: Hier donnert es. Auch im Nebensatz: Ich rufe später an, weil es im Tunnel keinen Empfang gibt.<br>Mit zu oder dass dahinter: Es ist schön, dass du kommst. Steht ein anderes Wort am Satzanfang, bleibt es bei Wendungen wie ist wichtig oder fällt schwer meist trotzdem stehen: Für mich ist es wichtig, dass du kommst.<br>Steht der Nebensatz mit dass, ob oder einem Fragewort selbst vorn, folgt kein es: Ob der Zug pünktlich kommt, ist unklar.<br>Steht sonst nichts vorn, kann es den Platz am Satzanfang füllen. Das Verb passt dann zum Nomen dahinter: Es warten zwei Taxis vor dem Kino.<br>Steht ein anderes Wort vorn, fällt dieses es weg: Vor dem Kino warten zwei Taxis.<br>Bei schaffen steht oft es: Ich schaffe es heute nicht.<br>Für ein Nomen: der-Wort → er (Akkusativ ihn), die-Wort → sie, das-Wort → es. Der Füller ist neu, ich benutze ihn gern. Die Lampe ist kaputt, sie flackert. Das Boot ist alt, aber es schwimmt noch.<br>Für eine ganze Aussage, die gerade gesagt wurde, steht am Satzanfang das: Räumst du die Küche auf? Ja, das mache ich.",
 122:"Nebensatz und Hauptsatz trennst du mit einem Komma. Das gilt auch für dass, ob und Fragewörter wie wann, wie, wer oder warum: Die Katze schläft, weil sie satt ist. Niemand weiß, wann der Kiosk öffnet.<br>Steht der Nebensatz vorn, kommt das Komma direkt nach seinem Verb: Als der Gong ertönte, standen alle auf.<br>Steht der Nebensatz in der Mitte, braucht er zwei Kommas: Mein Onkel hat, als er jung war, in Kiel gewohnt.<br>Das Komma am Ende des Nebensatzes oder des Infinitivs mit zu steht auch vor und, wenn danach der Hauptsatz mit seinem nächsten Verb weitergeht: Wir warteten, bis der Regen aufhörte, und gingen dann los.<br>Vergleich mit als und einem eigenen Verb: Das Komma steht vor als. Das Konzert dauert länger, als ich gedacht habe. Auch vor als ob steht ein Komma: Er tut so, als ob er nichts hörte.<br>Vor einem Relativsatz steht ein Komma. Steht er in der Mitte, steht auch danach eins: Die Mütze, die meine Großmutter gestrickt hat, kratzt.<br>Infinitiv mit zu nach um, ohne oder statt (auch anstatt): Davor steht ein Komma. Steht er vorn, kommt das Komma danach. Steht er in der Mitte, braucht er zwei Kommas: Er lief zurück, um sein Heft zu holen. Statt zu warten, rief sie an.<br>Aufzählung: Zwischen den Teilen steht ein Komma, vor und und vor oder steht keins: Wir kauften Mehl, Zucker und Eier.<br>Verbinden aber, doch oder denn zwei Teile, steht davor ein Komma: Es war kalt, doch die Sonne schien. Bei nicht nur …, sondern auch steht es vor sondern: Sie spielt nicht nur Geige, sondern auch Klavier.<br>Eine Erklärung direkt hinter einem Nomen bekommt Kommas. Steht sie in der Mitte, steht sie zwischen zwei Kommas: Morgen kommt Tante Uta, die Schwester meines Vaters, zu Besuch. Am Satzende steht nur davor eins: Das ist Bello, unser neuer Hund.<br>Rede in „…“, danach steht, wer spricht: Nach “ kommt ein Komma, ein Punkt am Ende der Rede fällt weg: „Ich bin gleich fertig“, rief mein Vater.<br>Steht vorn, wer spricht, kommt vor „ ein Doppelpunkt: Meine Mutter fragte: „Wo ist meine Brille?“<br>Gibst du eine Aussage ohne dass wieder, steht davor auch ein Komma: Mein Bruder sagt, er melde sich später.<br>Zwischen Subjekt und Verb steht kein Komma, außer ein Nebensatz, ein Relativsatz oder eine Erklärung steht dazwischen: Meine Cousinen aus Ulm kommen morgen.<br>Steht der Nebensatz hinten, steht das Komma vor dem Verbindungswort, direkt danach steht meist keins: Ich rufe dich an, bevor ich losfahre."
};

const ADJ_LEAD={nom:["Das ist","Hier ist","Da ist"], akk:["Ich sehe","Ich suche","Mia hat","Olivia braucht","Ich finde"], dat:["Ich erzähle von","Mia träumt von","Olivia spricht von"]};
