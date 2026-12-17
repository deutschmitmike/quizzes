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
 "intros": true,
 "typedRecall": true,
 "teenPron": true,
 "weekView": true,
 "names": [
  "Liam"
 ],
 "allowSkip": false,
 "extraRounds": false,
 "stapeln": true,
 "praise": [
  "Richtig."
 ],
 "gentle": [
  "Falsch."
 ],
 "geratenNach": "",
 "roundStart": [
  25,
  13,
  25
 ],
 "roundFull": [
  25,
  13,
  25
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
   74,
   "Trennbare Verben"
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
    74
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
 {id:74,name:"Trennbare Verben",desc:"Er ruft an. …, als er anrief."},
 {id:77,name:"Verben mit Präpositionen",desc:"warten auf, träumen von, sich freuen über"},
 {id:78,name:"sich oder nicht?",desc:"sich freuen, aber: warten, antworten"},
 {id:79,name:"Worauf? Auf wen?",desc:"Sache: darauf, Person: auf ihn"},
 {id:80,name:"Passiv",desc:"wird, wurde, ist … worden, wird … werden"},
 {id:81,name:"Satzzeichen",desc:"Punkt, wörtliche Rede, Komma beim als-Satz"}
];
const INTRO={   // kurz, in Zeilen (<br>), einfaches Deutsch; Beispiele hier kommen in keiner Karte vor
 70:"Das Verb passt immer zur Person. Frag: Wer macht es? Einer oder mehrere?<br>ich spiele, du spielst, er/sie/es spielt, wir spielen, ihr spielt, sie spielen<br>Einer: der Torwart, die Klasse, das Team, jeder, niemand → spielt, spielte<br>Mehrere: die Spieler, Ben und Ida, alle → spielen, spielten<br>Das gilt in jeder Zeit und bei jedem Verb: er hat, sie haben; er war, sie waren; er kam, sie kamen; er konnte, sie konnten.<br>Manche Verben ändern bei du und er den Vokal (a, e, i, o, u): ich fahre, du fährst, er fährt.<br>Die Zeitangabe zeigt die Zeit: jetzt, morgen → Präsens; gestern, letzte Woche → Präteritum.",
 71:"Viele Verben bekommen im Präteritum -te: spielen → spielte.<br>ich spielte, du spieltest, er/sie/es spielte, wir spielten, ihr spieltet, sie spielten<br>Steht vor -en ein t oder d (warten, reden), kommt ein e dazu: wartete, redete.<br>Trennbare Verben: abholen → er holte ab, aufräumen → sie räumten auf.",
 72:"Starke Verben bekommen im Präteritum kein -te. Der Vokal (a, e, i, o, u) ändert sich: sehen → sah, finden → fand, schlafen → schlief.<br>ich und er/sie/es ohne Endung: ich sah, er sah. Mehrere: wir sahen, sie sahen. du sahst, ihr saht.<br>Manche ändern sich stark: gehen → ging, sitzen → saß, ziehen → zog, werden → wurde.<br>Ein paar haben trotzdem -te und einen neuen Vokal: denken → dachte, bringen → brachte, kennen → kannte, wissen → wusste.<br>Kurzer Vokal, doppelter Buchstabe: pfeifen → pfiff, greifen → griff.",
 74:"Trennbare Verben haben zwei Teile: an|rufen, auf|stehen, mit|kommen, ein|schlafen. Der erste Teil ist an, auf, mit, ein …<br>Im normalen Satz mit nur einem Verb steht der erste Teil am Ende: Ich rufe dich später an. Am Sonntag stand er spät auf.<br>Nach als, weil, dass, wenn steht das Verb am Ende. Dann ist es wieder ein Wort: …, als sie mich anrief. …, weil er spät aufstand.<br>Den ersten Teil nie vergessen.<br>Das Verb passt zur Person: als wir ankamen, als er ankam.<br>Nach dem als-Satz oder weil-Satz und dem Komma kommt sofort das Verb: Als ich einschlief, war es schon spät.",
 77:"Mit, nach, von, bei, zu: immer Dativ. Für, um: immer Akkusativ.<br>An, auf, über, vor, in: Das Verb entscheidet. Deshalb das Verb immer zusammen mit Präposition und Kasus lernen.<br>Kasus heißt hier: Akkusativ oder Dativ.<br>Dativ: mit dem Bus, mit der Oma, mit ihm. Akkusativ: für den Hund, für die Oma, für ihn.<br>Akkusativ: denken an, sich erinnern an, sich gewöhnen an, glauben an, sich verlieben in<br>Akkusativ: warten auf, aufpassen auf, achten auf, sich verlassen auf, sich konzentrieren auf, sich vorbereiten auf<br>Akkusativ: sprechen über, lachen über …<br>Akkusativ: sich freuen auf (es kommt noch), sich freuen über (es ist schon da)<br>Dativ: teilnehmen an, arbeiten an, Angst haben vor, warnen vor<br>Manche Verben haben zwei Präpositionen:<br>bei + Person, für + Sache: sich bedanken, sich entschuldigen: Ich bedanke mich bei Oma für die Socken.<br>bei + Person, Firma oder Verein, über + Sache: sich beschweren: Wir beschweren uns beim Hausmeister über den Lärm.<br>bei + Person, Firma oder Verein, um + Sache: sich bewerben: Sie bewirbt sich bei der Bäckerei um eine Stelle.<br>mit + Person, über + Sache: sprechen, sich streiten, sich unterhalten: Ich spreche mit Papa über die Ferien.",
 78:"Manche Verben brauchen sich: sich freuen, sich ärgern, sich kümmern, sich entschuldigen, sich bedanken, sich verabreden, sich bewerben.<br>ich → mich, du → dich, er/sie/es → sich, wir → uns, ihr → euch, sie (mehrere) → sich<br>Viele Verben haben kein sich: warten, denken, träumen, antworten, teilnehmen, fragen, Angst haben.<br>Bei sich Sorgen machen, sich etwas merken, sich etwas ausdenken heißt es mir/dir: ich mache mir Sorgen, merkst du dir das?<br>Lern Verben wie sich freuen und sich interessieren für immer zusammen mit sich.",
 79:"Sache: Frage mit wo(r)- + Präposition, Antwort mit da(r)- + Präposition. Wofür sparst du? Für ein Fahrrad. Ich spare schon lange dafür.<br>Person: Präposition + wen/wem oder + ihn, ihm, sie, ihr. Mit wem telefonierst du? Mit Oma. Ich telefoniere oft mit ihr.<br>Akkusativ: wen, ihn, sie. Dativ: wem, ihm, ihr. Den Kasus sagt das Verb mit Präposition: warten auf + Akkusativ → auf wen, auf ihn.<br>Fängt die Präposition mit a, i, u oder ü an (an, auf, in, um, über), kommt ein r dazu: woran, worauf, darin, worüber.<br>Ohne r: womit, wofür, wovor, davon, danach (da + nach: nur ein n).<br>wen und wem schreibt man mit w.",
 80:"Passiv: Was passiert? Wer es macht, ist nicht so wichtig.<br>Partizip = die Form aus dem Perfekt: gemäht, gefunden, aufgeräumt (trennbar: ge in der Mitte), repariert (-ieren: ohne ge).<br>Präsens: wird + Partizip: Der Rasen wird gemäht.<br>Präteritum: wurde + Partizip: Der Rasen wurde gemäht.<br>Perfekt: ist + Partizip + worden (ohne ge-): Der Rasen ist gemäht worden.<br>Plusquamperfekt: war + Partizip + worden: Der Rasen war gemäht worden.<br>Futur I: wird + Partizip + werden: Der Rasen wird gemäht werden.<br>Futur II: wird + Partizip + worden sein: Der Rasen wird gemäht worden sein.<br>Mit Modalverb (muss, musste, soll, kann …) + Partizip + werden: Das Tor muss repariert werden.<br>Nach als, nachdem, weil steht ist, war, wird oder wurde (Mehrere: sind, waren, werden, wurden) ganz am Ende: …, nachdem der Rasen gemäht worden war.<br>Wer es macht: von + Dativ: vom (= von dem) Hausmeister, von der Lehrerin, von den Kindern. Der Rasen wird vom Hausmeister gemäht.<br>Einer (der Rasen): wird, wurde, ist, war. Mehrere (die Tore, wir, meine Freundin und ich): werden, wurden, sind, waren: Die Tore werden repariert. Wir wurden abgeholt.",
 81:"Am Satzende steht ein Punkt, ein ? oder ein !.<br>Wer spricht, steht vorne: Doppelpunkt, dann „ … “: Mein Vater sagte: „Wir fahren gleich los.“<br>Der Punkt, das ? oder das ! steht dann in der Rede, vor “.<br>Wer spricht, steht hinten, die Rede endet ohne ? oder !: Am Ende der Rede steht kein Punkt. Nach „ … “ kommt ein Komma: „Wir fahren gleich los“, sagte mein Vater.<br>Wer spricht, steht hinten, die Rede endet mit ? oder !: ? oder ! bleibt. Nach „ … “ kommt ein Komma: „Fahren wir gleich los?“, fragte ich.<br>Der als-Satz hat immer Kommas: vorne → Komma danach, hinten → Komma davor, in der Mitte → davor und danach: Am Abend, als es dunkel wurde, gingen wir heim.<br>Bei weil und dass genauso: Wir blieben drinnen, weil es regnete.<br>Nach einer Zeitangabe am Satzanfang kommt kein Komma: Am Abend gingen wir heim. Folgt ein als-Satz, steht das Komma vor als."
};

const ADJ_LEAD={nom:["Das ist","Hier ist","Da ist"], akk:["Ich sehe","Ich suche","Mia hat","Olivia braucht","Ich finde"], dat:["Ich erzähle von","Mia träumt von","Olivia spricht von"]};
