// ===== Steckbrief: Lois (angelegt mit neue_gruppe.py, Vorlage mia-olivia) =====
// Einstellungen (CFG) und Inhalte dieser Gruppe. Der Kern liegt in src/engine.js.
const GROUP={
 "name": "Lois",
 "folder": "lois",
 "key": "lois_v1",
 "teacherKey": "lois_lehrer_v1",
 "lbPath": "lb/__lois",
 "savePath": "save/__lois",
 "mascot": false,
 "critters": false,
 "allOpen": true,
 "intros": true,
 "typedRecall": true,
 "teenPron": true,
 "weekView": true,
 "names": [
  "Lois"
 ],
 "allowSkip": false,
 "extraRounds": false,
 "praise": [
  "Richtig."
 ],
 "gentle": ["Falsch."],
 "geratenNach": "",
 "roundStart": [
  50,
  25,
  50
 ],
 "roundFull": [
  50,
  25,
  50
 ],
 "roundStartDays": 7,
 "verbenZuerst": [],
 "adjDatPrep": "von",
 "cardWord": "Karten",
 "focusOpts": [[51,"Präposition und Fall"],[52,"Relativsätze"],[53,"Präteritum"],[54,"Perfekt"],[55,"Adjektivendungen"],[56,"Dativ oder Akkusativ"],[57,"als, wenn, wann, ob"],[58,"Fehlerjagd"],[59,"Ganze Sätze"],[60,"sein oder ihr"],[61,"Genitiv"],[62,"Plural mit oder ohne -n"],[63,"Groß oder klein"],[64,"sich, mich oder mir"],[65,"Präsens: du fährst, er hilft"],[66,"würde, könnte, sollte"],[67,"Satzende statt Komma"],[68,"Wendungen für den Leserbrief"],[69,"ob und indirekte Fragen"]],
 "zh": false,
 "topicGroups": [[[51]],[[52]],[[53],[54]],[[55]],[[56]],[[57]],[[58]],[[59]],[[60]],[[61]],[[62]],[[63]],[[64]],[[65]],[[66]],[[67]],[[68]],[[69]]],
 "topicWeights": [2,2,2,2,2,1,2,1,2,2,2,2,2,2,2,2,2,2],
 "sound": false,
 "wochenZiel": 7,
 "minKaertchen": 3, "falscheKaertchen": true, "kaertchenEinzeln": true, "zielWort": ["Karte","Karten"],
 "rundeProName": {},
 "beispielName": null,
 "nameMap": {
  "Mia": "Lois"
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
const STAGES=[   // Lois (Mike 2026-12-15): sechs Kernthemen nach ihrem Fehlerbild, dazu Fehlerjagd und ganze Saetze; oesterreichisches Deutsch
 {id:51,name:"Präposition und Fall",desc:"Wo oder wohin? Dativ oder Akkusativ?"},
 {id:52,name:"Relativsätze",desc:"der, den, dem, denen, mit Präposition"},
 {id:53,name:"Präteritum",desc:"Formen und die richtige Person"},
 {id:54,name:"Perfekt",desc:"haben oder sein + Partizip"},
 {id:55,name:"Adjektivendungen",desc:"nach der, nach ein, ohne Artikel, im Plural"},
 {id:56,name:"Dativ oder Akkusativ?",desc:"Welcher Fall nach dem Verb?"},
 {id:57,name:"als, wenn, wann, ob",desc:"einmal, jedes Mal, Zeit oder ja/nein"},
 {id:58,name:"Fehlerjagd",desc:"Fehler finden und verbessern"},
 {id:59,name:"Ganze Sätze",desc:"Welcher Satz ist richtig?"},
 {id:60,name:"sein oder ihr",desc:"Wem gehört es? Welche Endung?"},
 {id:61,name:"Genitiv",desc:"des, der; während, wegen, trotz, laut"},
 {id:62,name:"Plural mit oder ohne -n",desc:"die Schüler, mit den Schülern"},
 {id:63,name:"Groß oder klein",desc:"Nomen groß, Verben und Adjektive klein"},
 {id:64,name:"sich, mich oder mir",desc:"Braucht das Verb sich? mich oder mir?"},
 {id:65,name:"Präsens: du fährst, er hilft",desc:"Was ändert sich bei du und er, sie, es?"},
 {id:66,name:"würde, könnte, sollte",desc:"Rat, Wunsch, Vorschlag"},
 {id:67,name:"Satzende statt Komma",desc:"Punkt, weil, deshalb: Wo steht das Verb?"},
 {id:68,name:"Wendungen für den Leserbrief",desc:"meiner Meinung nach, sich freuen auf, damit"},
 {id:69,name:"ob und indirekte Fragen",desc:"Weißt du, wann …? Verb am Ende"}
];
const INTRO={   // kurz halten (Mike 2026-09-27): hoechstens zwei kurze Saetze mit Beispiel
 51:"Bei in, an, auf, über, unter, vor, hinter, neben, zwischen: wohin? → Akkusativ (Er trägt die Gitarre in den Keller.), wo? → Dativ (Die Gitarre steht im Keller.). Nach mit, aus, bei, zu, von, nach, seit immer Dativ, nach durch, für, ohne, um, gegen immer Akkusativ.",
 52:"Das Wort am Anfang des Relativsatzes passt zum Nomen davor, der Fall kommt vom Verb oder von der Präposition: der Briefträger, den ich kenne; die Briefträgerin, der ich helfe; die Briefträger, denen ich helfe; der Pinsel, mit dem ich male. Gehört etwas zum Nomen davor, steht dessen oder deren (der Kapitän, dessen Boot sinkt; die Kapitänin, deren Boot sinkt), nach alles, etwas, nichts, vieles, das Beste steht meistens was, nach einem Ort oft wo.",
 53:"Viele Verben ändern im Präteritum den Laut (trinken → trank), andere bekommen -te (bügeln → bügelte, warten → wartete), manche beides (nennen → nannte). Das Verb passt zur Person: ich trank, wir tranken; der Kapitän winkte, die Kapitäne winkten.",
 54:"Perfekt mit sein bei Bewegung zu einem Ziel und bei Veränderung (ist geklettert, ist zugefroren), auch bei bleiben, passieren, gelingen, begegnen und in Österreich bei sitzen, stehen, liegen. Die meisten anderen Verben bilden das Perfekt mit haben (hat gebügelt); nach weil oder dass stehen Partizip und haben/sein am Ende: …, weil er geklettert ist.",
 55:"Die Endung hängt von Artikel und Fall ab: die braune Mütze, ein brauner Hut, einen braunen Hut, ein braunes Hemd, mit dem braunen Hut. Ohne Artikel zeigt das Adjektiv selbst den Fall (warmer Kakao, mit warmem Kakao, braune Hüte, mit braunen Hüten); nach die, keine, meine steht im Plural immer -en (die braunen Hüte).",
 56:"Manche Verben brauchen den Dativ, zum Beispiel helfen, danken, gratulieren, gehören, gefallen: Ich vertraue dem Kapitän. Andere brauchen den Akkusativ, zum Beispiel fragen, unterstützen, besuchen, anrufen: Ich bewundere den Kapitän.",
 57:"als = einmal in der Vergangenheit (Als das Konzert aus war, …), wenn = jedes Mal oder Gegenwart und Zukunft (Wenn die Geige verstimmt ist, …). Die Frage nach der Zeit ist wann, die Frage nach ja oder nein ist ob: Ich weiß nicht, ob er Geige spielt.",
 58:"Lies den Satz genau. Ist ein Wort falsch, tippe es an und verbessere es; manche Sätze haben keinen Fehler.",
 59:"Nur einer der Sätze ist richtig. Lies jeden Satz bis zum Ende.",
 60:"Der Besitzer bestimmt das Wort:<br>sein: jeder, jemand, niemand, keiner, man, der Gast, das Kind, der Verein<br>ihr: jede, alle, viele, die Gäste (Plural), die Kundin, die Firma<br>Die Endung passt zum Nomen danach, wie bei mein: Jeder Gast holt seinen Mantel, jede Kundin ihre Tasche.",
 61:"Der Genitiv zeigt, zu wem oder was etwas gehört:<br>der/das → des, eines, meines und am Nomen -s oder -es: das Ende des Films<br>manche Personen → -n oder -en, wie im Dativ: dem Kollegen → des Kollegen, dem Studenten → des Studenten<br>die → der, einer, meiner: die Farbe der Jacke<br>Plural → der, meiner: die Zimmer der Gäste<br>Nach während, wegen und trotz steht der Genitiv (wegen der Kälte), nach laut oft der Dativ (laut dem Wetterbericht, laut der Zeitung).",
 62:"Im Nominativ Plural kommt kein extra -n dazu, und das Verb steht im Plural: Die Gäste warten; auch im Akkusativ kein -n: Ich frage die Gäste. Im Dativ Plural kommt -n dazu (mit den Gästen), außer das Nomen endet schon auf -n oder -s (mit den Frauen, mit den Autos).",
 63:"Nomen schreibt man groß, auch Verben und Adjektive, wenn sie selbst das Nomen sind, oft nach das, dem, beim, zum, im oder nach etwas, nichts, viel, alles (das Turnen, beim lauten Singen, etwas Neues). Steht danach ein Nomen oder sind sie Verb oder Adjektiv im Satz, bleiben sie klein: die rote Jacke, das stimmt, wir turnen.",
 64:"Mit sich: sich freuen, sich beeilen, sich erholen, sich kümmern um.<br>ich → mich: Ich beeile mich.<br>ich → mir, wenn noch eine Sache im Akkusativ ohne Präposition dabei ist: Ich wünsche mir einen Schal.<br>Genauso du → dich oder dir; wir → uns; ihr → euch; er, sie, es, man und sie (Plural) → sich.<br>Viele Verben ohne sich haben eine andere Person dabei. Frag: wen? oder wem?<br>wen? (Akkusativ): besuchen, fragen, sehen, verstehen, erkennen, abholen, einladen, mitnehmen, stören, vermissen → mich, dich, ihn, sie, uns, euch: Ich besuche dich.<br>wem? (Dativ): helfen, antworten, zuhören, glauben → mir, dir, ihm, ihr, uns, euch: Wir antworten euch morgen.<br>wem? (Dativ), wenn die Person etwas bekommt: geben, zeigen, bringen, schreiben, erzählen, leihen: Ich zeige euch heute mein neues Kleid.",
 65:"In der Schriftsprache ändern sich manche Verben bei du und er, sie, es, man:<br>a → ä, au → äu: fahren → du fährst, laufen → du läufst<br>Genauso: anfangen, fallen, gefallen, halten, lassen, schlafen, tragen, waschen<br>e → i oder ie: essen → du isst, lesen → sie liest<br>Genauso: geben, helfen, nehmen (du nimmst), sprechen, treffen, vergessen, werfen; mit ie: sehen, empfehlen<br>Bei ich, wir, ihr und sie (Plural) bleibt a, au oder e: ihr tragt, wir nehmen.<br>Viele Verben ändern sich nicht: du kochst, er kommt.",
 66:"Für einen Rat, einen Wunsch oder einen Vorschlag: würde, könnte oder sollte. Der Infinitiv steht am Ende:<br>An deiner Stelle würde ich früher losgehen. Du solltest mehr trinken. Wir könnten einen Ausflug machen.<br>ich/er/sie/man würde, du würdest, wir/sie würden, ihr würdet; genauso könnte und sollte (du könntest, ihr solltet).<br>Steht im wenn-Satz hätte oder wäre, steht im anderen Satzteil würde oder könnte: Wenn es wärmer wäre, könnten wir baden.<br>Im wenn-Satz steht würde ganz am Ende: Es wäre nett, wenn Max uns die Fotos schicken würde.<br>Zukunft mit werde, wirst, wird: Ich werde morgen anrufen.",
 67:"Zwei ganze Sätze trennt man am besten mit einem Punkt: Der Lift war kaputt. Wir sind zu Fuß hinaufgegangen.<br>Nach weil, dass, obwohl, damit steht das Verb am Ende: …, weil es geregnet hat.<br>Stehen deshalb, trotzdem, außerdem vorne, kommt das Verb direkt danach: Deshalb sind wir drinnen geblieben.<br>Nach denn und aber bleibt die Stellung wie im normalen Satz (Verb an Stelle 2): …, denn es hat geregnet.<br>Nach Zum Beispiel kommt sofort das Verb: Zum Beispiel fahren viele mit dem Rad. Am Satzanfang steht Zum Beispiel ohne Komma.<br>weil, denn: Grund; deshalb: Folge; obwohl, trotzdem, aber: Gegensatz; damit: Ziel; außerdem: noch ein Punkt.",
 68:"Feste Wendungen für den Leserbrief:<br>Meiner Meinung nach ist …; Ich bin der Meinung, dass …<br>Ihr Beitrag zum Thema … (zu + Dativ); Ihr Artikel über … (über + Akkusativ)<br>Ich beziehe mich auf …; In dem Artikel geht es um …<br>Ich stimme Ihnen zu (Dativ).<br>sich freuen auf (es kommt noch), sich freuen über (es ist schon da)<br>damit für ein Ziel: …, damit alle sicher sind; dass nach hoffen, glauben, finden: Ich hoffe, dass …",
 69:"Eine Frage im Satz: Das Verb steht am Ende.<br>Ja/Nein-Frage nach fragen, wissen, überlegen, nicht sicher sein … → ob: Hat das Geschäft offen? → Ich weiß nicht, ob das Geschäft offen hat.<br>Frage mit wo, wann, wer, was, wie, wie viel, warum, welcher …: Das Wort bleibt. Wo wohnt sie? → Weißt du, wo sie wohnt?<br>Bei zwei Verben stehen kann, muss, hat … ganz hinten: …, ob er mitfahren kann.<br>Mit wenn fragt man nie. Zeit: wann? Ort: wo? Richtung: wohin?<br>Meinung oder Wunsch (glauben, hoffen, finden, meinen, ich bin sicher): dass. Sie meint, dass es morgen schneit."
};

const ADJ_LEAD={nom:["Das ist","Hier ist","Da ist"], akk:["Ich sehe","Ich suche","Mia hat","Olivia braucht","Ich finde"], dat:["Ich erzähle von","Mia träumt von","Olivia spricht von"]};
