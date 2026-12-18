// ===== Gemeinsamer Kern aller Deutsch-Spiele (der-die-das/Kyana, Mia & Olivia, ...) =====
// Gruppenspezifisches steht in src/groups/<gruppe>.js (CFG + Inhalte). Zusammensetzen: python3 src/build.py
"use strict";
// ================= Daten (geprüfte Genus-/Mehrzahlformen aus dem Heft) =================
const G = {
 Laptop:"der","Kopfhörer":"der",
 Tisch:"der",Stuhl:"der",Stift:"der",Rucksack:"der",Lehrer:"der",Hund:"der",Apfel:"der",Saft:"der",Teller:"der",
 "Löffel":"der","Käse":"der",Kopf:"der",Arm:"der","Fuß":"der",Baum:"der",Mond:"der",Stern:"der",Berg:"der",Wald:"der",
 Ball:"der",Schrank:"der",Teppich:"der",Spiegel:"der",Bus:"der",Zug:"der",Park:"der",Bahnhof:"der",Mann:"der",
 Vater:"der",Bruder:"der",Opa:"der",Rock:"der",Schal:"der",Pullover:"der",Schuh:"der",Vogel:"der",Fisch:"der",Korb:"der",
 Lampe:"die",Tafel:"die",Schere:"die",Pause:"die","Tür":"die",Wand:"die",Milch:"die",Gabel:"die",Hand:"die",Nase:"die",
 Katze:"die",Maus:"die",Kuh:"die",Blume:"die",Sonne:"die",Wiese:"die","Straße":"die",Ampel:"die",Bank:"die",Frau:"die",
 Mutter:"die",Schwester:"die",Oma:"die",Hose:"die",Jacke:"die","Mütze":"die",Socke:"die",Tasche:"die",Banane:"die",
 Halle:"die",Matte:"die",Schule:"die",Stadt:"die",
 Buch:"das",Heft:"das",Bett:"das",Fenster:"das",Regal:"das",Kissen:"das",Brot:"das",Messer:"das",Ei:"das",Glas:"das",
 Bein:"das",Auge:"das",Ohr:"das",Pferd:"das",Schwein:"das",Hemd:"das",Kleid:"das",Auto:"das",Fahrrad:"das",Haus:"das",
 Kind:"das","Mädchen":"das",Bild:"das",
 Computer:"der",Roller:"der",Kuchen:"der",Tee:"der",Garten:"der","Löwe":"der",Tiger:"der",Affe:"der",Elefant:"der","Bär":"der",
 Frosch:"der",Hase:"der",Schmetterling:"der",Hut:"der",Mantel:"der",Handschuh:"der",Finger:"der",Zahn:"der",Mund:"der",Bauch:"der",
 Daumen:"der",Regenschirm:"der",Luftballon:"der",Teddy:"der",Honig:"der",Schnee:"der",Regen:"der",
 Suppe:"die",Pizza:"die",Tomate:"die",Kartoffel:"die",Gurke:"die",Birne:"die",Orange:"die",Erdbeere:"die",Zitrone:"die",Karotte:"die",
 Ente:"die","Schildkröte":"die",Schlange:"die",Biene:"die",Spinne:"die",Giraffe:"die",Brille:"die",Uhr:"die",Treppe:"die","Küche":"die",
 Toilette:"die",Kerze:"die",Puppe:"die",Gitarre:"die",Wolke:"die","Brücke":"die",Insel:"die",Tante:"die",Lippe:"die",Schokolade:"die",Butter:"die",
 Handy:"das",Spielzeug:"das",Bonbon:"das",Eis:"das",Wasser:"das",Obst:"das","Gemüse":"das",Fleisch:"das","Hähnchen":"das","Brötchen":"das",
 "Würstchen":"das",Huhn:"das",Kaninchen:"das",Pony:"das",Krokodil:"das",Zebra:"das",Boot:"das",Schiff:"das",Flugzeug:"das",Zimmer:"das",
 Sofa:"das",Klavier:"das",Gesicht:"das",Haar:"das",Knie:"das",Herz:"das",Geschenk:"das",Spiel:"das",Papier:"das",Meer:"das",Dorf:"das",
 Wolf:"der",Fuchs:"der",Igel:"der",Hamster:"der",Papagei:"der",Pinguin:"der",Delfin:"der",Hai:"der",Wal:"der","Käfer":"der",
 Wurm:"der",Storch:"der",Adler:"der",Schwan:"der",Esel:"der",Hahn:"der",Eule:"die",Robbe:"die",Schnecke:"die",Fliege:"die",
 "Mücke":"die",Ameise:"die",Raupe:"die",Taube:"die","Möwe":"die",Ziege:"die",Eidechse:"die",Fledermaus:"die","Eichhörnchen":"das",Lamm:"das",
 Kalb:"das",Reh:"das",Kamel:"das",Nilpferd:"das",Faultier:"das","Küken":"das",Salat:"der",Keks:"der",Pilz:"der",Schinken:"der",
 Pfannkuchen:"der",Reis:"der",Pfeffer:"der",Zucker:"der",Nudel:"die",Marmelade:"die",Limonade:"die",Kirsche:"die",Pflaume:"die",Melone:"die",
 Himbeere:"die",Nuss:"die",Bohne:"die",Erbse:"die",Paprika:"die",Torte:"die",Brezel:"die",Sahne:"die",Ananas:"die",Salz:"das",
 "Öl":"das",Mehl:"das","Gewürz":"das",Steak:"das",Schnitzel:"das","Müsli":"das",Topf:"der","Kühlschrank":"der",Herd:"der",Ofen:"der",
 Wasserhahn:"der",Besen:"der",Eimer:"der","Mülleimer":"der",Schwamm:"der",Wecker:"der",Pfanne:"die","Schüssel":"die",Kanne:"die",Flasche:"die",
 Dose:"die",Serviette:"die",Decke:"die",Seife:"die","Zahnbürste":"die","Bürste":"die",Schublade:"die",Steckdose:"die",Waschmaschine:"die",Mikrowelle:"die",
 Vase:"die",Kiste:"die","Tüte":"die",Schachtel:"die",Handtuch:"das",Tablett:"das",Waschbecken:"das","Bügeleisen":"das",Streichholz:"das",Besteck:"das",
 Geschirr:"das",Schreibtisch:"der",Sessel:"der",Vorhang:"der",Keller:"der",Flur:"der",Aufzug:"der",Balkon:"der",Kamin:"der",Briefkasten:"der",
 Zaun:"der",Wohnung:"die",Garage:"die",Klingel:"die",Heizung:"die",Mauer:"die","Hütte":"die",Leiter:"die",Dach:"das",Wohnzimmer:"das",
 Schlafzimmer:"das",Badezimmer:"das",Tor:"das",Schloss:"das",Anzug:"der","Gürtel":"der",Stiefel:"der",Knopf:"der",Schlafanzug:"der","Reißverschluss":"der",
 Bluse:"die",Krawatte:"die",Weste:"die",Strumpfhose:"die",Sandale:"die","Schürze":"die",Kappe:"die",Unterhose:"die","Kostüm":"das","T-Shirt":"das",
 Stirnband:"das",Trikot:"das",Hals:"der",Ellbogen:"der",Bart:"der",Knochen:"der",Zeh:"der",Nacken:"der","Rücken":"der",Stirn:"die",
 Wange:"die",Augenbraue:"die",Ferse:"die",Brust:"die","Hüfte":"die",Faust:"die",Haut:"die",Kinn:"das",Skelett:"das",Gehirn:"das",
 Blut:"das",Blitz:"der",Sturm:"der",Fluss:"der","Hügel":"der",Strand:"der",Felsen:"der",Bach:"der",Vulkan:"der",Planet:"der",
 Regenbogen:"der",Donner:"der",Nebel:"der",Pflanze:"die",Wurzel:"die",Knospe:"die",Welle:"die","Höhle":"die","Wüste":"die","Pfütze":"die",
 Muschel:"die",Feder:"die",Erde:"die",Luft:"die",Blatt:"das",Feuer:"das",Tal:"das",Feld:"das",Ufer:"das",Gras:"das",
 Hafen:"der",Markt:"der",Turm:"der",Laden:"der",Platz:"der",Weg:"der",Lastwagen:"der",Hubschrauber:"der",Krankenwagen:"der",Traktor:"der",
 Reifen:"der",Flughafen:"der",Kirche:"die",Apotheke:"die","Bäckerei":"die",Bibliothek:"die",Tankstelle:"die",Haltestelle:"die","U-Bahn":"die","Straßenbahn":"die",
 Rakete:"die",Kutsche:"die",Post:"die",Rathaus:"das",Krankenhaus:"das",Museum:"das",Kino:"das",Theater:"das",Hotel:"das",Restaurant:"das",
 Schild:"das",Taxi:"das",Motorrad:"das",Lenkrad:"das",Bleistift:"der",Radiergummi:"der",Filzstift:"der",Kalender:"der",Zirkel:"der",Drucker:"der",
 Ordner:"der",Pinsel:"der",Schultasche:"die",Note:"die",Aufgabe:"die",Frage:"die",Antwort:"die",Klasse:"die",Karte:"die",Kreide:"die",
 Lineal:"das","Wörterbuch":"das",Zeugnis:"das","Mäppchen":"das",Klassenzimmer:"das",Diktat:"das",Arzt:"der","Bäcker":"der",Koch:"der",Polizist:"der",
 Feuerwehrmann:"der",Bauer:"der",Pilot:"der","König":"der",Prinz:"der",Riese:"der",Zwerg:"der",Clown:"der",Nachbar:"der",Freund:"der",
 Junge:"der",Onkel:"der",Gast:"der","Ärztin":"die",Lehrerin:"die",Krankenschwester:"die","Königin":"die",Prinzessin:"die",Hexe:"die",Fee:"die",
 "Verkäuferin":"die",Nachbarin:"die",Freundin:"die",Baby:"das",Gespenst:"das",Drachen:"der","Würfel":"der",Bauklotz:"der","Fußball":"der","Schläger":"der",
 Comic:"der",Rutsche:"die",Geige:"die",Murmel:"die",Kette:"die",Perle:"die",Trommel:"die","Flöte":"die",Schaukel:"die",Trampolin:"das",
 Karussell:"das",Puzzle:"das",Kuscheltier:"das",Schaukelpferd:"das",Springseil:"das",Fernseher:"der",Akku:"der",Stecker:"der",Schalter:"der",Lautsprecher:"der",
 Tastatur:"die",Kamera:"die",Fernbedienung:"die","Glühbirne":"die",Batterie:"die",Tablet:"das",Kabel:"das",Mikrofon:"das","Ladegerät":"das",Hammer:"der",
 Nagel:"der",Schraubenzieher:"der","Schlüssel":"der",Koffer:"der",Bilderrahmen:"der",Faden:"der","Säge":"die",Schraube:"die",Nadel:"die",Schnur:"die",
 Taschenlampe:"die",Brieftasche:"die",Landkarte:"die",Werkzeug:"das",Seil:"das",Zelt:"das",Paket:"das",Foto:"das","Gemälde":"das",Tag:"der",
 Monat:"der",Morgen:"der",Abend:"der",Geburtstag:"der",Traum:"der",Name:"der",Woche:"die",Stunde:"die",Minute:"die",Nacht:"die",
 Idee:"die",Geschichte:"die",Farbe:"die",Zahl:"die",Reise:"die",Party:"die",Jahr:"das",Lied:"das",Wort:"das","Märchen":"das",
 Wetter:"das",Geld:"das",
 Kaffee:"der",Brief:"der",Stein:"der",Sand:"der",Himmel:"der",Wind:"der",Wagen:"der",Boden:"der",Mensch:"der",Kollege:"der",Chef:"der",Held:"der",Stock:"der",Anfang:"der",Zeitung:"die",Wurst:"die",Tasse:"die",Zwiebel:"die",Traube:"die",Zunge:"die",Familie:"die",Mama:"die",Hilfe:"die",Arbeit:"die",Musik:"die",Sache:"die",Zeit:"die",Welt:"die",Tier:"das",Telefon:"das",Radio:"das",Land:"das",Papa:"der",
 // --- neu aus dem Grundschulwoerterbuch (2026-09) ---
 Angst:"die",April:"der",Ast:"der",August:"der","Blüte":"die",Busch:"der",Cent:"der",Christbaum:"der",
 Dezember:"der",Dienstag:"der",Ding:"das",Donnerstag:"der",Ende:"das",Euro:"der",Fabrik:"die",Februar:"der",
 Fehler:"der","Flügel":"der",Freitag:"der",Fremde:"der",Freude:"die",Frucht:"die","Frühling":"der","Füller":"der",
 Geburt:"die",Gefahr:"die","Glück":"das",Hecke:"die",Herbst:"der",Herr:"der",Januar:"der",Juli:"der",
 Juni:"der","Kälte":"die","Körper":"der",Krach:"der",Kraut:"das",Leben:"das",Lexikon:"das",Licht:"das",
 Loch:"das",Magen:"der",Mai:"der",Mami:"die","März":"der",Maschine:"die",Mittag:"der",Mitte:"die",
 Mittwoch:"der",Montag:"der",Nachmittag:"der","Nähe":"die",Nahrung:"die",Nest:"das",Netz:"das",Not:"die",
 November:"der",Oktober:"der",Ordnung:"die",Ort:"der",Pappe:"die",Person:"die",Plural:"der",Polizei:"die",
 Preis:"der",Punkt:"der",Quadrat:"das",Quark:"der",Quatsch:"der",Quelle:"die",Rad:"das",Rand:"der",
 Regel:"die",Reihe:"die",Ring:"der",Samen:"der",Samstag:"der",Satz:"der",Schluss:"der",Schrift:"die",
 Schutz:"der",Schwanz:"der",Seite:"die",Sekunde:"die",September:"der",Sohn:"der",Sommer:"der",Sonntag:"der",
 "Spaß":"der",Spaziergang:"der",Sport:"der",Stange:"die","Stängel":"der",Stimme:"die",Strauch:"der",Streit:"der",
 "Stück":"das",Temperatur:"die",Teufel:"der",Text:"der",Thermometer:"das",Tochter:"die","Übung":"die",Unfall:"der",
 Verkehr:"der","Wärme":"die",Winter:"der",Zehe:"die",Zettel:"der",Zeug:"das","Zipfelmütze":"die",Zirkus:"der",
 Zoo:"der",Aal:"der",Abendessen:"das",Abfall:"der",Achsel:"die",Acker:"der",Ader:"die",Adresse:"die",
 Ahorn:"der",Album:"das",Amsel:"die",Angel:"die",Anker:"der",Anorak:"der",Antenne:"die",Apfelsine:"die",
 Aprikose:"die",Aquarium:"das","Ärmel":"der",Asche:"die",Astronaut:"der",Ausflug:"der",Ausgang:"der",Ausweis:"der",
 Automat:"der",Axt:"die",Backe:"die",Bad:"das",Bagger:"der",Baguette:"das",Bahn:"die",Band:"das",
 Becher:"der",Beere:"die",Beet:"das",Beil:"das",Beule:"die",Beutel:"der",Biber:"der",Birke:"die",
 Blase:"die",Blech:"das",Bock:"der",Brei:"der",Brennnessel:"die",Brett:"das",
 Brokkoli:"der",Brombeere:"die",Brosche:"die",Browser:"der","Brühe":"die",Brunnen:"der","Bücherei":"die",
 Buche:"die",Buchstabe:"der",Bucht:"die",Buckel:"der",Bude:"die","Bügel":"der",
 "Bühne":"die",Bulle:"der",Bumerang:"der",Bungalow:"der",Bunker:"der",Buntstift:"der",Burg:"die",Burger:"der",
 "Büro":"das",Buttermilch:"die",Button:"der","Café":"das",Cafeteria:"die",
 Champignon:"der",Chip:"der",Chor:"der",Container:"der",Cousin:"der",Cousine:"die",Cowboy:"der",Creme:"die",
 Dachs:"der",Dackel:"der",Dame:"die",Damm:"der","Dämmerung":"die",Dampf:"der",Dampfer:"der",Darm:"der",
 Deckel:"der",Deich:"der",Denkmal:"das",Deodorant:"das",Dessert:"das",Detektiv:"der",Diamant:"der",
 Dieb:"der",Dinosaurier:"der",Direktor:"der",Display:"das",Distel:"die",Doktor:"der",Dolch:"der",Dollar:"der",
 Dom:"der",Domino:"das",Dorn:"der",Drache:"der",Draht:"der",Dreck:"der",Dreieck:"das",Drogerie:"die",
 Dschungel:"der",Duft:"der","Düne":"die",Durst:"der",Dusche:"die",Ebbe:"die",Eber:"der",
 Echo:"das",Ecke:"die",Edelstein:"der",Efeu:"der",Eiche:"die",Eichel:"die",Eingang:"der",Eisen:"das",
 Eisenbahn:"die","Eiweiß":"das",Elch:"der",Elfmeter:"der",Elster:"die","E-Mail":"die",Erdbeben:"das","Erkältung":"die",
 Essen:"das",Essig:"der",Etage:"die",Euter:"das",Fach:"das",
 "Fächer":"der",Fackel:"die",Fahne:"die","Fähre":"die",Fahrer:"der",Fahrzeug:"das",Falle:"die",Falte:"die",
 Falter:"der",Fan:"der",Farm:"die",Farn:"der",Fasan:"der",Fasching:"der",Fass:"das",Feier:"die",
 Feige:"die",Feind:"der",Fell:"das",Fels:"der",Ferkel:"das",Fest:"das",
 Festung:"die",Fett:"das",Feuerwehr:"die",Fichte:"die",Fieber:"das",Figur:"die",Film:"der",Filter:"der",
 Fink:"der",Flagge:"die",Flamme:"die",Fleck:"der",Fleischer:"der",Flieder:"der",Flieger:"der",
 Fliese:"die",Flocke:"die",Floh:"der","Floß":"das",Flosse:"die",Flug:"der",Flut:"die",Fohlen:"das",
 "Föhn":"der",Folie:"die",Forelle:"die",Form:"die",Fossil:"das",Frikadelle:"die",
 Friseur:"der",Frisur:"die",Frost:"der","Frühjahr":"das","Frühstück":"das",Funke:"der","Fürst":"der",
 "Fußgänger":"der",Futter:"das",Gabelstapler:"der",Gang:"der",Gangster:"der",Gans:"die",Garderobe:"die",Gardine:"die",
 Garn:"das","Gärtner":"der",Gas:"das",Gasse:"die",Gauner:"der","Gebäck":"das","Gebäude":"das",
 Gebirge:"das",Gebiss:"das","Gebüsch":"das",Gedicht:"das","Gefängnis":"das","Gefäß":"das","Geflügel":"das",
 Gegenstand:"der",Gegner:"der",Gehege:"das",Geier:"der",Geist:"der","Geländer":"das",Gelenk:"das",
 "Gepäck":"das","Gerät":"das","Geräusch":"das",Gerste:"die",Geruch:"der","Gerüst":"das","Geschäft":"das",
 Geschmack:"der","Getränk":"das",Getreide:"das","Gewächshaus":"das",Geweih:"das",Gewicht:"das",
 Gewitter:"das",Gift:"das",Gipfel:"der",Gips:"der",Girlande:"die",Gitter:"das",Glatze:"die",Gleis:"das",
 Gletscher:"der",Glocke:"die",Glut:"die",Gold:"das",Goldhamster:"der",Golf:"das",Gong:"der",Gorilla:"der",
 Gott:"der",Grab:"das",Graben:"der",Grad:"der",Graf:"der",Gramm:"das","Gräte":"die",
 Griff:"der",Grill:"der",Grille:"die",Grimasse:"die",Grippe:"die",Grube:"die",Grundschule:"die",
 Gurt:"der",Gymnasium:"das",Hacke:"die",Hafer:"der",Hagel:"der",Haken:"der",
 Handwerker:"der",Hang:"der","Hängematte":"die",Harfe:"die",Harke:"die",
 Haselnuss:"die",Haufen:"der","Häuptling":"der",Hauptstadt:"die",Hausschuh:"der",Haustier:"das",Hebamme:"die",Hebel:"der",
 Hefe:"die",Heidelbeere:"die",Helm:"der",Hengst:"der",Henkel:"der",Henne:"die",
 Herde:"die",Hering:"der",Herzog:"der",Heu:"das",Heuschrecke:"die",Hintern:"der",Hirn:"das",Hirsch:"der",
 Hitze:"die",Hobby:"das",Hochzeit:"die",Hocker:"der",Hockey:"das",Hof:"der",
 Holz:"das",Horn:"das",Hornisse:"die",Huf:"der","Hülle":"die",Hummel:"die",Hupe:"die","Hürde":"die",
 Imbiss:"der",Imker:"der",Ingenieur:"der",Insekt:"das",Instrument:"das",Jaguar:"der",
 Jeans:"die",Jet:"der",Journalist:"der",Judo:"das",Jugendherberge:"die",Juwel:"das",
 Kabine:"die","Käfig":"der",Kahn:"der",Kaiser:"der",Kakao:"der",Kaktus:"der",Kamerad:"der",
 Kamm:"der",Kammer:"die",Kampf:"der",Kanal:"der",Kanister:"der",Kanone:"die",Kante:"die",
 Kanu:"das",Kapelle:"die","Kapitän":"der",Kapitel:"das",Kapsel:"die",Kapuze:"die",Karneval:"der",Karo:"das",
 Karpfen:"der",Karton:"der",Kasse:"die",Kassette:"die",Kastanie:"die",Kasten:"der",Katalog:"der",
 Kater:"der",Kaulquappe:"die",Kegel:"der",Kehle:"die",Keim:"der",Kelch:"der",
 Kelle:"die",Kellner:"der",Kerl:"der",Kern:"der",Kessel:"der",Keule:"die",Keyboard:"das",
 Kieme:"die",Kies:"der",Kilogramm:"das",Kilometer:"der",Kiosk:"der",Kirmes:"die",
 Klammer:"die",Klappe:"die",Klee:"der",Klempner:"der",Klinge:"die",
 Klinik:"die",Klinke:"die",Klippe:"die",Klo:"das","Kloß":"der",Kloster:"das",Klotz:"der",
 Klub:"der",Klumpen:"der",Knabe:"der","Knäckebrot":"das",Knoblauch:"der","Knöchel":"der",
 "Knödel":"der",Knoten:"der",Kohl:"der",Kohle:"die",Kokosnuss:"die",
 Komet:"der",Komma:"das",Kommissar:"der",Kommode:"die",Kompass:"der",Kompost:"der",Konzert:"das",
 Kopie:"die",Kork:"der",Korken:"der",Korn:"das",Korridor:"der",Kotelett:"das",Krabbe:"die",
 Kragen:"der",Kralle:"die",Kran:"der",Kranz:"der",Krater:"der",Krebs:"der",Kreis:"der",
 Kreisel:"der",Kreuz:"das",Krippe:"die",Krone:"die","Kröte":"die","Krücke":"die",
 Krug:"der",Kruste:"die",Kuckuck:"der",Kugel:"die",
 Kumpel:"der",Kunde:"der",Kupfer:"das",Kuppel:"die",Kurbel:"die","Kürbis":"der",Kurve:"die",
 Kuss:"der","Küste":"die",Labor:"das",Labyrinth:"das",Lache:"die",Lachs:"der",Lack:"der",
 Lager:"das",Laken:"das",Lama:"das","Landstraße":"die",Lappen:"der",
 "Lärm":"der",Larve:"die",Laser:"der",Lasso:"das",Laster:"der",Laterne:"die",Latte:"die",
 Laub:"das",Laubbaum:"der",Laus:"die",Lava:"die",Lawine:"die",Leber:"die",Lebkuchen:"der",Leck:"das",
 Leder:"das",Lehm:"der",Lehrling:"der",Leim:"der",Leine:"die",Leopard:"der",Lerche:"die",
 Leser:"der",Libelle:"die",Lid:"das",Lift:"der",Lilie:"die",Linde:"die",Linie:"die",Link:"der",
 Linse:"die",Liste:"die",Locke:"die",Lokal:"das",Lokomotive:"die",Lorbeer:"der",Los:"das","Löwenzahn":"der",
 Luchs:"der","Lücke":"die",Luke:"die",Lunge:"die",Made:"die",Magier:"der",
 Magnet:"der",Mahlzeit:"die","Mähne":"die",Mais:"der",Mammut:"das",Mandarine:"die",Mandel:"die",
 Mappe:"die",Marder:"der",Margarine:"die","Marienkäfer":"der",Marke:"die",Marmor:"der",
 Marzipan:"das",Maske:"die",Maskottchen:"das",Mast:"der",Material:"das",Matratze:"die",
 Matrose:"der",Matsch:"der",Maul:"das",Maulwurf:"der",Maurer:"der",Mayonnaise:"die",Medaille:"die",Medikament:"das",
 Meerschweinchen:"das",Meile:"die",Meise:"die",Meister:"der",Melodie:"die","Menü":"das",
 Metall:"das",Metzger:"der",Mikroskop:"das",Mine:"die",Mineral:"das",Mineralwasser:"das",Minigolf:"das",Mist:"der",
 Mitternacht:"die","Möbel":"das",Modell:"das",Mofa:"das",Mohn:"der",
 "Mönch":"der",Monitor:"der",Monster:"das",Moor:"das",Moos:"das",Moped:"das",Mops:"der",
 Mosaik:"das",Moschee:"die",Motor:"der",Motte:"die",Mozzarella:"der","Mühle":"die","Müll":"der","Müller":"der",
 Mumie:"die","Münze":"die",Musical:"das",Muskel:"der",Muster:"das",Nabel:"der",Nachricht:"die",
 Nachtisch:"der",Nachttisch:"der",Nadelbaum:"der",Naht:"die",Narbe:"die",Narr:"der",Nashorn:"das",
 Navi:"das",Neffe:"der",Nelke:"die",Nichte:"die",Null:"die",Nummer:"die",
 Ober:"der",Ochse:"der",Olive:"die",Orgel:"die",Ozean:"der",Paar:"das","Päckchen":"das",
 Paddel:"das",Palast:"der",Palette:"die",Palme:"die",Pantoffel:"der",Panzer:"der",
 "Parfüm":"das",Parkplatz:"der",Partner:"der",Pass:"der",Passagier:"der",Patient:"der",Patrone:"die",Pauke:"die",
 Pedal:"das",Peitsche:"die",Pelle:"die",Pelz:"der","Perücke":"die",Petersilie:"die",Pfad:"der",
 Pfau:"der",Pfefferminze:"die",Pfeife:"die",Pfeil:"der",Pfirsich:"der",Pflaster:"das",
 Pflug:"der",Pfosten:"der",Pfote:"die",Pickel:"der",Picknick:"das",Pille:"die",
 Pinzette:"die",Pirat:"der",Pistole:"die",Plakat:"das",Plastik:"das",Platte:"die","Plätzchen":"das",Pokal:"der",
 Polster:"das",Portemonnaie:"das",Postbote:"der",Poster:"das",Praline:"die",Praxis:"die",
 Propeller:"der",Pudding:"der",Pudel:"der",Puder:"der",Pulli:"der",Pult:"das",Pulver:"das",
 Pumpe:"die",Pupille:"die","Püree":"das",Pyjama:"der",Pyramide:"die",Qualle:"die",Qualm:"der",
 Quittung:"die",Quiz:"das",Rabe:"der",Radfahrer:"der",Radieschen:"das",Rahmen:"der",Rampe:"die",
 Rasen:"der",Rassel:"die","Rätsel":"das",Ratte:"die","Räuber":"der",Rauch:"der",Raum:"der",
 Rechnung:"die",Rechteck:"das",Regenwurm:"der",Reptil:"das",Rettich:"der",Revolver:"der",
 Rezept:"das",Rhabarber:"der",Riegel:"der",Rind:"das",Rinde:"die",Rippe:"die",Ritter:"der",
 Roboter:"der",Rohr:"das",Rolle:"die",Rollladen:"der",Roman:"der",Rose:"die",
 Rosine:"die",Rotkohl:"der","Rübe":"die","Rüde":"der",Rudel:"das",Ruder:"das",Ruine:"die",
 "Rüssel":"der",Saal:"der",Sack:"der",Saite:"die",Salamander:"der",Salami:"die",Salbe:"die",
 Salto:"der",Sandwich:"das","Sänger":"der","Sanitäter":"der",Sarg:"der",Satellit:"der",Sattel:"der",Sau:"die",
 Sauce:"die",Sauerkraut:"das","Säugetier":"das","Säugling":"der","Säule":"die",Sauna:"die",Saurier:"der",
 "S-Bahn":"die",Scanner:"der",Schachspiel:"das","Schädel":"der",Schaf:"das","Schäfer":"der",
 Schaffner:"der",Schale:"die",Schatten:"der",Schatz:"der",Schaufel:"die",Schaufenster:"das",Schaum:"der",
 Scheibe:"die",Scheitel:"der",Schemel:"der",Schenkel:"der",Scherbe:"die",Scheune:"die",Schiedsrichter:"der",
 Schienbein:"das",Schiene:"die",Schimmel:"der",Schimpanse:"der",Schirm:"der","Schläfe":"die",Schlamm:"der",
 Schlauch:"der",Schlaufe:"die",Schleier:"der",Schleife:"die",Schleim:"der",Schlinge:"die",Schlitten:"der",
 Schlittschuh:"der",Schlitz:"der",Schlucht:"die",Schluckauf:"der","Schlüsselbein":"das",Schmerz:"der",Schmied:"der",
 Schminke:"die",Schmutz:"der",Schnabel:"der",Schnalle:"die",Schnauze:"die","Schneeglöckchen":"das",Schneider:"der",Schnipsel:"der",
 Schnitt:"der",Schnitte:"die",Schnittlauch:"der",Schnorchel:"der",Schnuller:"der",Schnupfen:"der","Schnürsenkel":"der",Schnurrbart:"der",
 Schornstein:"der","Schoß":"der",Schramme:"die",Schranke:"die",Schrei:"der",Schreiner:"der",Schritt:"der",
 Schrott:"der",Schubkarre:"die","Schüler":"der",Schulranzen:"der",Schulter:"die",Schuppen:"der",Schuss:"der",
 Schwager:"der",Schwalbe:"die",Schwarm:"der","Schweiß":"der",Schwert:"das",Seehund:"der",Segel:"das",
 Segelschiff:"das",Sehne:"die",Seide:"die",Senf:"der",Shampoo:"das",Shirt:"das",
 Shop:"der",Sieb:"das",Siedlung:"die",Siegel:"das",Signal:"das",Silber:"das",
 Sirene:"die",Sirup:"der",Skateboard:"das",Ski:"der",Skizze:"die",Sohle:"die",
 Soldat:"der",Song:"der",Sonnabend:"der","Soße":"die",Spagat:"der",Spange:"die",Spargel:"der",
 Spaten:"der",Spatz:"der",Specht:"der",Speck:"der",Speer:"der",Speichel:"der",Speicher:"der",
 Speise:"die","Spieß":"der",Spinat:"der",Spion:"der",Spirale:"die",Spitzer:"der",
 Splitter:"der",Sprache:"die",Spritze:"die",Sprudel:"der",Sprung:"der",Spucke:"die",
 "Spüle":"die",Spur:"die",Stab:"der",Stachel:"der",Stadion:"das",Stahl:"der",Stall:"der",Stamm:"der",
 Stapel:"der",Star:"der",Station:"die",Statue:"die",Stau:"der",Staub:"der",Stausee:"der",Steg:"der",
 Stempel:"der",Steuer:"das",Stich:"der",Sticker:"der",Stiel:"der",Stier:"der",
 Stockwerk:"das",Stoff:"der",Stopfen:"der","Stöpsel":"der",Strahl:"der","Strähne":"die","Strauß":"der",Strecke:"die",
 Streich:"der",Streifen:"der",Strich:"der",Strick:"der",Stroh:"das",Strohhalm:"der",Strom:"der",Strudel:"der",
 Strumpf:"der",Student:"der",Stufe:"die",Stute:"die","Süden":"der",Sumpf:"der",
 Supermarkt:"der",Sweatshirt:"das",Tablette:"die",Tacho:"der",Taifun:"der",Taille:"die",Tank:"der",Tanne:"die",
 Tanz:"der",Tapete:"die",Taste:"die",Team:"das",Teenager:"der",Teich:"der",Teig:"der",
 Tempel:"der",Tennis:"das",Terrasse:"die",Theke:"die",Thermosflasche:"die",Thron:"der",Ticket:"das",Tinte:"die",
 Tischler:"der",Ton:"der",Tonne:"die",Top:"das",Torwart:"der",Tornado:"der",Tracht:"die",
 "Träne":"die",Trichter:"der",Trompete:"die",Tropfen:"der",Truhe:"die",Tube:"die",Tuch:"das",
 "Tümpel":"der",Tunnel:"der",Turban:"der","U-Boot":"das",Uhu:"der",Umhang:"der",Umschlag:"der",
 Ungeheuer:"das",Uniform:"die",Unkraut:"das",Unwetter:"das",Urkunde:"die",Urlaub:"der",Urwald:"der",Vampir:"der",
 Vanille:"die",Vegetarier:"der",Veilchen:"das",Ventilator:"der",Veranda:"die",Vetter:"der",
 Video:"das",Vieh:"das",Viereck:"das",Villa:"die",Vogelscheuche:"die",Volleyball:"der",Vollkornbrot:"das",Vormittag:"der",
 Waage:"die",Wachs:"das",Wade:"die",Waffe:"die",Waffel:"die",Waggon:"der",Waise:"die",
 Walnuss:"die",Walross:"das",Wanne:"die",Wanze:"die",Wappen:"das",Warze:"die",Watte:"die",Weide:"die",
 Wein:"der","Weißbrot":"das","Weißkohl":"der",Weizen:"der",Wellensittich:"der",Welpe:"der",Weltall:"das",Weltraum:"der",
 Werkstatt:"die",Wespe:"die",Westen:"der",Wiege:"die",Wiesel:"das",Wild:"das",Wimper:"die",
 Windel:"die",Wippe:"die",Wolle:"die",Wrack:"das",Wunde:"die",Yacht:"die",
 Zange:"die",Zapfen:"der",Zecke:"die",Zeile:"die",Zeitschrift:"die",Zement:"der",Zeppelin:"der",Ziegel:"der",
 Ziffer:"die",Zimt:"der",Zopf:"der",Zucchini:"die",Zugvogel:"der",Zweig:"der",
 Zwieback:"der",Zwilling:"der",Zwinger:"der",Zylinder:"der"
};
const P = {
 Laptop:"Laptops","Kopfhörer":"Kopfhörer",
 Tisch:"Tische",Stuhl:"Stühle",Ball:"Bälle",Baum:"Bäume",Kopf:"Köpfe","Fuß":"Füße",Hund:"Hunde",Apfel:"Äpfel",
 Buch:"Bücher",Haus:"Häuser",Kind:"Kinder",Glas:"Gläser",Ei:"Eier",Mann:"Männer",Stern:"Sterne",Brot:"Brote",
 Lampe:"Lampen",Blume:"Blumen",Katze:"Katzen",Tasche:"Taschen",Frau:"Frauen","Tür":"Türen",Hose:"Hosen",Jacke:"Jacken",
 Nase:"Nasen",Hand:"Hände",Maus:"Mäuse",Rock:"Röcke",Auto:"Autos",Opa:"Opas","Mädchen":"Mädchen","Löffel":"Löffel",
 Fenster:"Fenster",Teller:"Teller",Vogel:"Vögel",Bett:"Betten",Bild:"Bilder",Stift:"Stifte",Schuh:"Schuhe",Zug:"Züge",
 Berg:"Berge",Pferd:"Pferde",Kleid:"Kleider",Kuh:"Kühe","Mütze":"Mützen",Schwein:"Schweine",
 Computer:"Computer",Roller:"Roller",Kuchen:"Kuchen",Garten:"Gärten","Löwe":"Löwen",Tiger:"Tiger",Affe:"Affen",Elefant:"Elefanten","Bär":"Bären",
 Frosch:"Frösche",Hase:"Hasen",Schmetterling:"Schmetterlinge",Hut:"Hüte",Mantel:"Mäntel",Handschuh:"Handschuhe",Finger:"Finger",Zahn:"Zähne",
 Mund:"Münder",Bauch:"Bäuche",Daumen:"Daumen",Regenschirm:"Regenschirme",Luftballon:"Luftballons",Teddy:"Teddys",
 Suppe:"Suppen",Pizza:"Pizzas",Tomate:"Tomaten",Kartoffel:"Kartoffeln",Gurke:"Gurken",Birne:"Birnen",Orange:"Orangen",Erdbeere:"Erdbeeren",
 Zitrone:"Zitronen",Karotte:"Karotten",Ente:"Enten","Schildkröte":"Schildkröten",Schlange:"Schlangen",Biene:"Bienen",Spinne:"Spinnen",
 Giraffe:"Giraffen",Brille:"Brillen",Uhr:"Uhren",Treppe:"Treppen","Küche":"Küchen",Toilette:"Toiletten",Kerze:"Kerzen",Puppe:"Puppen",
 Gitarre:"Gitarren",Wolke:"Wolken","Brücke":"Brücken",Insel:"Inseln",Tante:"Tanten",Lippe:"Lippen",
 Handy:"Handys",Bonbon:"Bonbons","Hähnchen":"Hähnchen","Brötchen":"Brötchen","Würstchen":"Würstchen",Huhn:"Hühner",Kaninchen:"Kaninchen",
 Pony:"Ponys",Krokodil:"Krokodile",Zebra:"Zebras",Boot:"Boote",Schiff:"Schiffe",Flugzeug:"Flugzeuge",Zimmer:"Zimmer",Sofa:"Sofas",
 Klavier:"Klaviere",Gesicht:"Gesichter",Haar:"Haare",Knie:"Knie",Herz:"Herzen",Geschenk:"Geschenke",Spiel:"Spiele",Papier:"Papiere",Meer:"Meere",Dorf:"Dörfer",
 Wolf:"Wölfe",Fuchs:"Füchse",Igel:"Igel",Hamster:"Hamster",Papagei:"Papageien",Pinguin:"Pinguine",Delfin:"Delfine",Hai:"Haie",Wal:"Wale","Käfer":"Käfer",
 Wurm:"Würmer",Storch:"Störche",Adler:"Adler",Schwan:"Schwäne",Esel:"Esel",Hahn:"Hähne",Eule:"Eulen",Robbe:"Robben",Schnecke:"Schnecken",Fliege:"Fliegen",
 "Mücke":"Mücken",Ameise:"Ameisen",Raupe:"Raupen",Taube:"Tauben","Möwe":"Möwen",Ziege:"Ziegen",Eidechse:"Eidechsen",Fledermaus:"Fledermäuse","Eichhörnchen":"Eichhörnchen",Lamm:"Lämmer",
 Kalb:"Kälber",Reh:"Rehe",Kamel:"Kamele",Nilpferd:"Nilpferde",Faultier:"Faultiere","Küken":"Küken",Salat:"Salate",Keks:"Kekse",Pilz:"Pilze",Schinken:"Schinken",
 Pfannkuchen:"Pfannkuchen",Nudel:"Nudeln",Marmelade:"Marmeladen",Limonade:"Limonaden",Kirsche:"Kirschen",Pflaume:"Pflaumen",Melone:"Melonen",Himbeere:"Himbeeren",Nuss:"Nüsse",Bohne:"Bohnen",
 Erbse:"Erbsen",Paprika:"Paprikas",Torte:"Torten",Brezel:"Brezeln",Ananas:"Ananas","Gewürz":"Gewürze",Steak:"Steaks",Schnitzel:"Schnitzel","Müsli":"Müslis",Topf:"Töpfe",
 "Kühlschrank":"Kühlschränke",Herd:"Herde",Ofen:"Öfen",Wasserhahn:"Wasserhähne",Besen:"Besen",Eimer:"Eimer","Mülleimer":"Mülleimer",Schwamm:"Schwämme",Wecker:"Wecker",Pfanne:"Pfannen",
 "Schüssel":"Schüsseln",Kanne:"Kannen",Flasche:"Flaschen",Dose:"Dosen",Serviette:"Servietten",Decke:"Decken",Seife:"Seifen","Zahnbürste":"Zahnbürsten","Bürste":"Bürsten",Schublade:"Schubladen",
 Steckdose:"Steckdosen",Waschmaschine:"Waschmaschinen",Mikrowelle:"Mikrowellen",Vase:"Vasen",Kiste:"Kisten","Tüte":"Tüten",Schachtel:"Schachteln",Handtuch:"Handtücher",Tablett:"Tabletts",Waschbecken:"Waschbecken",
 "Bügeleisen":"Bügeleisen",Streichholz:"Streichhölzer",Schreibtisch:"Schreibtische",Sessel:"Sessel",Vorhang:"Vorhänge",Keller:"Keller",Flur:"Flure",Aufzug:"Aufzüge",Balkon:"Balkone",Kamin:"Kamine",
 Briefkasten:"Briefkästen",Zaun:"Zäune",Wohnung:"Wohnungen",Garage:"Garagen",Klingel:"Klingeln",Heizung:"Heizungen",Mauer:"Mauern","Hütte":"Hütten",Leiter:"Leitern",Dach:"Dächer",
 Wohnzimmer:"Wohnzimmer",Schlafzimmer:"Schlafzimmer",Badezimmer:"Badezimmer",Tor:"Tore",Schloss:"Schlösser",Anzug:"Anzüge","Gürtel":"Gürtel",Stiefel:"Stiefel",Knopf:"Knöpfe",Schlafanzug:"Schlafanzüge",
 "Reißverschluss":"Reißverschlüsse",Bluse:"Blusen",Krawatte:"Krawatten",Weste:"Westen",Strumpfhose:"Strumpfhosen",Sandale:"Sandalen","Schürze":"Schürzen",Kappe:"Kappen",Unterhose:"Unterhosen","Kostüm":"Kostüme",
 "T-Shirt":"T-Shirts",Stirnband:"Stirnbänder",Trikot:"Trikots",Hals:"Hälse",Ellbogen:"Ellbogen",Bart:"Bärte",Knochen:"Knochen",Zeh:"Zehen",Nacken:"Nacken","Rücken":"Rücken",
 Stirn:"Stirnen",Wange:"Wangen",Augenbraue:"Augenbrauen",Ferse:"Fersen",Brust:"Brüste","Hüfte":"Hüften",Faust:"Fäuste",Kinn:"Kinne",Skelett:"Skelette",Gehirn:"Gehirne",
 Blitz:"Blitze",Sturm:"Stürme",Fluss:"Flüsse","Hügel":"Hügel",Strand:"Strände",Felsen:"Felsen",Bach:"Bäche",Vulkan:"Vulkane",Planet:"Planeten",Regenbogen:"Regenbögen",
 Pflanze:"Pflanzen",Wurzel:"Wurzeln",Knospe:"Knospen",Welle:"Wellen","Höhle":"Höhlen","Wüste":"Wüsten","Pfütze":"Pfützen",Muschel:"Muscheln",Feder:"Federn",Blatt:"Blätter",
 Feuer:"Feuer",Tal:"Täler",Feld:"Felder",Ufer:"Ufer",Gras:"Gräser",Hafen:"Häfen",Markt:"Märkte",Turm:"Türme",Laden:"Läden",Platz:"Plätze",
 Weg:"Wege",Lastwagen:"Lastwagen",Hubschrauber:"Hubschrauber",Krankenwagen:"Krankenwagen",Traktor:"Traktoren",Reifen:"Reifen",Flughafen:"Flughäfen",Kirche:"Kirchen",Apotheke:"Apotheken","Bäckerei":"Bäckereien",
 Bibliothek:"Bibliotheken",Tankstelle:"Tankstellen",Haltestelle:"Haltestellen","U-Bahn":"U-Bahnen","Straßenbahn":"Straßenbahnen",Rakete:"Raketen",Kutsche:"Kutschen",Rathaus:"Rathäuser",Krankenhaus:"Krankenhäuser",Museum:"Museen",
 Kino:"Kinos",Theater:"Theater",Hotel:"Hotels",Restaurant:"Restaurants",Schild:"Schilder",Taxi:"Taxis",Motorrad:"Motorräder",Lenkrad:"Lenkräder",Bleistift:"Bleistifte",Radiergummi:"Radiergummis",
 Filzstift:"Filzstifte",Kalender:"Kalender",Zirkel:"Zirkel",Drucker:"Drucker",Ordner:"Ordner",Pinsel:"Pinsel",Schultasche:"Schultaschen",Note:"Noten",Aufgabe:"Aufgaben",Frage:"Fragen",
 Antwort:"Antworten",Klasse:"Klassen",Karte:"Karten",Lineal:"Lineale","Wörterbuch":"Wörterbücher",Zeugnis:"Zeugnisse","Mäppchen":"Mäppchen",Klassenzimmer:"Klassenzimmer",Diktat:"Diktate",Arzt:"Ärzte",
 "Bäcker":"Bäcker",Koch:"Köche",Polizist:"Polizisten",Feuerwehrmann:"Feuerwehrmänner",Bauer:"Bauern",Pilot:"Piloten","König":"Könige",Prinz:"Prinzen",Riese:"Riesen",Zwerg:"Zwerge",
 Clown:"Clowns",Nachbar:"Nachbarn",Freund:"Freunde",Junge:"Jungen",Onkel:"Onkel",Gast:"Gäste","Ärztin":"Ärztinnen",Lehrerin:"Lehrerinnen",Krankenschwester:"Krankenschwestern","Königin":"Königinnen",
 Prinzessin:"Prinzessinnen",Hexe:"Hexen",Fee:"Feen","Verkäuferin":"Verkäuferinnen",Nachbarin:"Nachbarinnen",Freundin:"Freundinnen",Baby:"Babys",Gespenst:"Gespenster",Drachen:"Drachen","Würfel":"Würfel",
 Bauklotz:"Bauklötze","Fußball":"Fußbälle","Schläger":"Schläger",Comic:"Comics",Rutsche:"Rutschen",Geige:"Geigen",Murmel:"Murmeln",Kette:"Ketten",Perle:"Perlen",Trommel:"Trommeln",
 "Flöte":"Flöten",Schaukel:"Schaukeln",Trampolin:"Trampoline",Karussell:"Karussells",Puzzle:"Puzzles",Kuscheltier:"Kuscheltiere",Schaukelpferd:"Schaukelpferde",Springseil:"Springseile",Fernseher:"Fernseher",Akku:"Akkus",
 Stecker:"Stecker",Schalter:"Schalter",Lautsprecher:"Lautsprecher",Tastatur:"Tastaturen",Kamera:"Kameras",Fernbedienung:"Fernbedienungen","Glühbirne":"Glühbirnen",Batterie:"Batterien",Tablet:"Tablets",Kabel:"Kabel",
 Mikrofon:"Mikrofone","Ladegerät":"Ladegeräte",Hammer:"Hämmer",Nagel:"Nägel",Schraubenzieher:"Schraubenzieher","Schlüssel":"Schlüssel",Koffer:"Koffer",Bilderrahmen:"Bilderrahmen",Faden:"Fäden","Säge":"Sägen",
 Schraube:"Schrauben",Nadel:"Nadeln",Schnur:"Schnüre",Taschenlampe:"Taschenlampen",Brieftasche:"Brieftaschen",Landkarte:"Landkarten",Werkzeug:"Werkzeuge",Seil:"Seile",Zelt:"Zelte",Paket:"Pakete",
 Foto:"Fotos","Gemälde":"Gemälde",Tag:"Tage",Monat:"Monate",Morgen:"Morgen",Abend:"Abende",Geburtstag:"Geburtstage",Traum:"Träume",Name:"Namen",Woche:"Wochen",
 Stunde:"Stunden",Minute:"Minuten",Nacht:"Nächte",Idee:"Ideen",Geschichte:"Geschichten",Farbe:"Farben",Zahl:"Zahlen",Reise:"Reisen",Party:"Partys",Jahr:"Jahre",
 Lied:"Lieder",Wort:"Wörter","Märchen":"Märchen",
 Brief:"Briefe",Stein:"Steine",Wind:"Winde",Wagen:"Wagen",Boden:"Böden",Mensch:"Menschen",Kollege:"Kollegen",Chef:"Chefs",Held:"Helden",Stock:"Stöcke",Anfang:"Anfänge",Zeitung:"Zeitungen",Wurst:"Würste",Tasse:"Tassen",Zwiebel:"Zwiebeln",Traube:"Trauben",Zunge:"Zungen",Familie:"Familien",Mama:"Mamas",Arbeit:"Arbeiten",Sache:"Sachen",Welt:"Welten",Tier:"Tiere",Telefon:"Telefone",Radio:"Radios",Land:"Länder",Papa:"Papas",
 // --- neu aus dem Grundschulwoerterbuch (2026-09) ---
 Angst:"Ängste",Ast:"Äste","Blüte":"Blüten",Busch:"Büsche",Cent:"Cents",Christbaum:"Christbäume",
 Dienstag:"Dienstage",Ding:"Dinge",Donnerstag:"Donnerstage",Ende:"Enden",Euro:"Euros",Fabrik:"Fabriken",
 Fehler:"Fehler","Flügel":"Flügel",Freitag:"Freitage",Fremde:"Fremden",Freude:"Freuden",Frucht:"Früchte",
 "Füller":"Füller",Geburt:"Geburten",Gefahr:"Gefahren",Hecke:"Hecken",Herr:"Herren","Körper":"Körper",
 Kraut:"Kräuter",Lexikon:"Lexika",Licht:"Lichter",Loch:"Löcher",Magen:"Mägen",Maschine:"Maschinen",
 Mittag:"Mittage",Mittwoch:"Mittwoche",Montag:"Montage",Nachmittag:"Nachmittage",Nest:"Nester",Netz:"Netze",
 Not:"Nöte",Ordnung:"Ordnungen",Ort:"Orte",Pappe:"Pappen",Person:"Personen",Preis:"Preise",
 Punkt:"Punkte",Quadrat:"Quadrate",Quelle:"Quellen",Rad:"Räder",Rand:"Ränder",Regel:"Regeln",
 Reihe:"Reihen",Ring:"Ringe",Samen:"Samen",Samstag:"Samstage",Satz:"Sätze",Schluss:"Schlüsse",
 Schrift:"Schriften",Schwanz:"Schwänze",Seite:"Seiten",Sekunde:"Sekunden",Sohn:"Söhne",Sommer:"Sommer",
 Sonntag:"Sonntage","Spaß":"Späße",Spaziergang:"Spaziergänge",Stange:"Stangen","Stängel":"Stängel",Stimme:"Stimmen",
 Strauch:"Sträucher","Stück":"Stücke",Temperatur:"Temperaturen",Teufel:"Teufel",Text:"Texte",Thermometer:"Thermometer",
 Tochter:"Töchter","Übung":"Übungen",Unfall:"Unfälle",Winter:"Winter",Zehe:"Zehen",Zettel:"Zettel",
 "Zipfelmütze":"Zipfelmützen",Zirkus:"Zirkusse",Zoo:"Zoos",Aal:"Aale",Abfall:"Abfälle",Achsel:"Achseln",
 Acker:"Äcker",Ader:"Adern",Adresse:"Adressen",Ahorn:"Ahorne",Album:"Alben",Amsel:"Amseln",
 Angel:"Angeln",Anker:"Anker",Anorak:"Anoraks",Antenne:"Antennen",Apfelsine:"Apfelsinen",Aprikose:"Aprikosen",
 Aquarium:"Aquarien","Ärmel":"Ärmel",Asche:"Aschen",Astronaut:"Astronauten",Ausflug:"Ausflüge",Ausgang:"Ausgänge",
 Ausweis:"Ausweise",Automat:"Automaten",Axt:"Äxte",Backe:"Backen",Bad:"Bäder",Bagger:"Bagger",
 Baguette:"Baguettes",Bahn:"Bahnen",Band:"Bänder",Becher:"Becher",Beere:"Beeren",Beet:"Beete",
 Beil:"Beile",Beule:"Beulen",Beutel:"Beutel",Biber:"Biber",Birke:"Birken",Blase:"Blasen",
 Blech:"Bleche",Bock:"Böcke",Brennnessel:"Brennnesseln",Brett:"Bretter",Brombeere:"Brombeeren",
 Brosche:"Broschen",Browser:"Browser","Brühe":"Brühen",Brunnen:"Brunnen",Buche:"Buchen",
 Buchstabe:"Buchstaben",Bucht:"Buchten",Buckel:"Buckel",Bude:"Buden",
 "Bügel":"Bügel","Bühne":"Bühnen",Bulle:"Bullen",Bumerang:"Bumerangs",Bungalow:"Bungalows",Bunker:"Bunker",
 Burg:"Burgen",Burger:"Burger","Büro":"Büros",Button:"Buttons","Café":"Cafés",
 Champignon:"Champignons",Chip:"Chips",Chor:"Chöre",Container:"Container",
 Cousin:"Cousins",Cowboy:"Cowboys",Creme:"Cremes",Dachs:"Dachse",Dackel:"Dackel",Dame:"Damen",
 Damm:"Dämme",Dampf:"Dämpfe",Darm:"Därme",Deckel:"Deckel",Deich:"Deiche",
 Denkmal:"Denkmäler",Dessert:"Desserts",Detektiv:"Detektive",Diamant:"Diamanten",Dieb:"Diebe",Dinosaurier:"Dinosaurier",
 Direktor:"Direktoren",Display:"Displays",Distel:"Disteln",Doktor:"Doktoren",Dolch:"Dolche",Dollar:"Dollars",
 Dom:"Dome",Domino:"Dominos",Dorn:"Dornen",Drache:"Drachen",Draht:"Drähte",Dreieck:"Dreiecke",
 Drogerie:"Drogerien",Dschungel:"Dschungel",Duft:"Düfte","Düne":"Dünen",Eber:"Eber",
 Echo:"Echos",Ecke:"Ecken",Eiche:"Eichen",Eichel:"Eicheln",Eingang:"Eingänge",Elch:"Elche",
 Elfmeter:"Elfmeter",Elster:"Elstern","E-Mail":"E-Mails","Erkältung":"Erkältungen",
 Etage:"Etagen",Euter:"Euter",Fach:"Fächer","Fächer":"Fächer",Fackel:"Fackeln",
 Fahne:"Fahnen",Falle:"Fallen",Falte:"Falten",Falter:"Falter",Fan:"Fans",Farm:"Farmen",
 Farn:"Farne",Fasan:"Fasane",Fass:"Fässer",Feige:"Feigen",Feind:"Feinde",
 Fell:"Felle",Fels:"Felsen",Ferkel:"Ferkel",Fest:"Feste",Festung:"Festungen",
 Fett:"Fette",Fichte:"Fichten",Figur:"Figuren",Film:"Filme",Filter:"Filter",
 Fink:"Finken",Flagge:"Flaggen",Flamme:"Flammen",Fleck:"Flecken",Fliese:"Fliesen",Flocke:"Flocken",
 Floh:"Flöhe","Floß":"Flöße",Flosse:"Flossen",Flug:"Flüge",Flut:"Fluten",Fohlen:"Fohlen",
 Folie:"Folien",Forelle:"Forellen",Form:"Formen",Fossil:"Fossilien",Frikadelle:"Frikadellen",
 Friseur:"Friseure",Frisur:"Frisuren",Frost:"Fröste",Funke:"Funken",
 "Fürst":"Fürsten",Gang:"Gänge",Gangster:"Gangster",Gans:"Gänse",Garderobe:"Garderoben",Gardine:"Gardinen",
 Garn:"Garne",Gas:"Gase",Gasse:"Gassen",Gauner:"Gauner","Gebäude":"Gebäude",
 Gebirge:"Gebirge",Gebiss:"Gebisse","Gebüsch":"Gebüsche",Gedicht:"Gedichte","Gefängnis":"Gefängnisse","Gefäß":"Gefäße",
 Gegenstand:"Gegenstände",Gegner:"Gegner",Gehege:"Gehege",Geier:"Geier",
 Geist:"Geister","Geländer":"Geländer",Gelenk:"Gelenke","Gerät":"Geräte","Geräusch":"Geräusche",
 Geruch:"Gerüche","Gerüst":"Gerüste","Geschäft":"Geschäfte",Geschmack:"Geschmäcke","Getränk":"Getränke",
 Getreide:"Getreide",Geweih:"Geweihe",Gewicht:"Gewichte",Gewitter:"Gewitter",Gift:"Gifte",
 Gipfel:"Gipfel",Girlande:"Girlanden",Gitter:"Gitter",Glatze:"Glatzen",Gleis:"Gleise",Gletscher:"Gletscher",
 Glocke:"Glocken",Glut:"Gluten",Goldhamster:"Goldhamster",Gong:"Gongs",Gorilla:"Gorillas",Gott:"Götter",
 Graben:"Gräben",Grad:"Grade",Graf:"Grafen","Gräte":"Gräten",Griff:"Griffe",
 Grill:"Grills",Grille:"Grillen",Grimasse:"Grimassen",Grippe:"Grippen",Grube:"Gruben",Grundschule:"Grundschulen",
 Gurt:"Gurte",Gymnasium:"Gymnasien",Hacke:"Hacken",Haken:"Haken",
 Hang:"Hänge","Hängematte":"Hängematten",Harfe:"Harfen",Harke:"Harken",
 Haselnuss:"Haselnüsse",Haufen:"Haufen",Hausschuh:"Hausschuhe",Haustier:"Haustiere",Hebamme:"Hebammen",Hebel:"Hebel",
 Heidelbeere:"Heidelbeeren",Helm:"Helme",Hengst:"Hengste",Henkel:"Henkel",Henne:"Hennen",
 Herde:"Herden",Hering:"Heringe",Herzog:"Herzöge",Heuschrecke:"Heuschrecken",Hintern:"Hintern",
 Hirn:"Hirne",Hirsch:"Hirsche",Hobby:"Hobbys",Hochzeit:"Hochzeiten",Hof:"Höfe",
 Holz:"Hölzer",Horn:"Hörner",Hornisse:"Hornissen",Huf:"Hufe","Hülle":"Hüllen",
 Hummel:"Hummeln",Hupe:"Hupen","Hürde":"Hürden",Imbiss:"Imbisse",Imker:"Imker",
 Ingenieur:"Ingenieure",Insekt:"Insekten",Instrument:"Instrumente",Jaguar:"Jaguare",
 Jet:"Jets",Journalist:"Journalisten",Juwel:"Juwelen",Kabine:"Kabinen",
 "Käfig":"Käfige",Kahn:"Kähne",Kaiser:"Kaiser",Kaktus:"Kakteen",Kamerad:"Kameraden",
 Kamm:"Kämme",Kammer:"Kammern",Kampf:"Kämpfe",Kanal:"Kanäle",Kanister:"Kanister",Kanone:"Kanonen",
 Kante:"Kanten",Kanu:"Kanus",Kapelle:"Kapellen","Kapitän":"Kapitäne",Kapitel:"Kapitel",Kapsel:"Kapseln",
 Kapuze:"Kapuzen",Karo:"Karos",Karpfen:"Karpfen",Karton:"Kartons",Kasse:"Kassen",
 Kassette:"Kassetten",Kastanie:"Kastanien",Kasten:"Kästen",Katalog:"Kataloge",Kater:"Kater",Kaulquappe:"Kaulquappen",
 Kegel:"Kegel",Kehle:"Kehlen",Keim:"Keime",Kelch:"Kelche",
 Kelle:"Kellen",Kellner:"Kellner",Kerl:"Kerle",Kern:"Kerne",Kessel:"Kessel",
 Keule:"Keulen",Keyboard:"Keyboards",Kieme:"Kiemen",Kilometer:"Kilometer",Kiosk:"Kioske",
 Klammer:"Klammern",Klappe:"Klappen",Klempner:"Klempner",
 Klinge:"Klingen",Klinik:"Kliniken",Klinke:"Klinken",Klippe:"Klippen",Klo:"Klos",
 "Kloß":"Klöße",Kloster:"Klöster",Klotz:"Klötze",Klub:"Klubs",Klumpen:"Klumpen",
 Knabe:"Knaben","Knäckebrot":"Knäckebrote","Knöchel":"Knöchel","Knödel":"Knödel",
 Knoten:"Knoten",Kohle:"Kohlen",Kokosnuss:"Kokosnüsse",
 Komet:"Kometen",Komma:"Kommas",Kommissar:"Kommissare",Kommode:"Kommoden",Kompass:"Kompasse",Kompost:"Komposte",
 Konzert:"Konzerte",Kopie:"Kopien",Korken:"Korken",Korn:"Körner",
 Korridor:"Korridore",Kotelett:"Koteletts",Krabbe:"Krabben",Kragen:"Kragen",Kralle:"Krallen",
 Kran:"Kräne",Kranz:"Kränze",Krater:"Krater",Krebs:"Krebse",Kreis:"Kreise",Kreisel:"Kreisel",
 Kreuz:"Kreuze",Krippe:"Krippen",Krone:"Kronen","Kröte":"Kröten",
 "Krücke":"Krücken",Krug:"Krüge",Kruste:"Krusten",Kuckuck:"Kuckucke",
 Kugel:"Kugeln",Kumpel:"Kumpel",Kunde:"Kunden",Kuppel:"Kuppeln",Kurbel:"Kurbeln","Kürbis":"Kürbisse",
 Kurve:"Kurven",Kuss:"Küsse","Küste":"Küsten",Labor:"Labors",
 Labyrinth:"Labyrinthe",Lache:"Lachen",Lachs:"Lachse",Lack:"Lacke",Lager:"Lager",Laken:"Laken",
 Lama:"Lamas","Landstraße":"Landstraßen",Lappen:"Lappen",Larve:"Larven",
 Laser:"Laser",Lasso:"Lassos",Laster:"Laster",Laterne:"Laternen",Latte:"Latten",Laubbaum:"Laubbäume",
 Laus:"Läuse",Lawine:"Lawinen",Leber:"Lebern",Lebkuchen:"Lebkuchen",Leck:"Lecks",Lehrling:"Lehrlinge",
 Leine:"Leinen",Leopard:"Leoparden",Lerche:"Lerchen",Leser:"Leser",Libelle:"Libellen",Lid:"Lider",
 Lift:"Lifte",Lilie:"Lilien",Linde:"Linden",Linie:"Linien",Link:"Links",Linse:"Linsen",
 Liste:"Listen",Locke:"Locken",Lokal:"Lokale",Lokomotive:"Lokomotiven",Los:"Lose",Luchs:"Luchse",
 "Lücke":"Lücken",Luke:"Luken",Lunge:"Lungen",Made:"Maden",
 Magier:"Magier",Magnet:"Magnete",Mahlzeit:"Mahlzeiten","Mähne":"Mähnen",Mammut:"Mammuts",Mandarine:"Mandarinen",
 Mandel:"Mandeln",Mappe:"Mappen",Marder:"Marder","Marienkäfer":"Marienkäfer",
 Marke:"Marken",Maske:"Masken",Maskottchen:"Maskottchen",Mast:"Masten",
 Material:"Materialien",Matratze:"Matratzen",Matrose:"Matrosen",Maul:"Mäuler",Maulwurf:"Maulwürfe",
 Maurer:"Maurer",Medaille:"Medaillen",Medikament:"Medikamente",Meerschweinchen:"Meerschweinchen",Meile:"Meilen",
 Meise:"Meisen",Meister:"Meister",Melodie:"Melodien","Menü":"Menüs",Metall:"Metalle",
 Metzger:"Metzger",Mikroskop:"Mikroskope",Mine:"Minen",Mineral:"Mineralien","Möbel":"Möbel",Modell:"Modelle",
 Mofa:"Mofas","Mönch":"Mönche",Monitor:"Monitore",
 Monster:"Monster",Moor:"Moore",Moos:"Moose",Moped:"Mopeds",Mops:"Möpse",Mosaik:"Mosaiken",
 Moschee:"Moscheen",Motor:"Motoren",Motte:"Motten","Mühle":"Mühlen","Müller":"Müller",Mumie:"Mumien",
 "Münze":"Münzen",Musical:"Musicals",Muskel:"Muskeln",Muster:"Muster",Nabel:"Nabel",Nachricht:"Nachrichten",
 Nachtisch:"Nachtische",Nachttisch:"Nachttische",Nadelbaum:"Nadelbäume",Naht:"Nähte",Narbe:"Narben",Narr:"Narren",
 Nashorn:"Nashörner",Navi:"Navis",Neffe:"Neffen",Nelke:"Nelken",Nichte:"Nichten",
 Nummer:"Nummern",Ober:"Ober",Ochse:"Ochsen",Olive:"Oliven",
 Orgel:"Orgeln",Ozean:"Ozeane",Paar:"Paare","Päckchen":"Päckchen",Paddel:"Paddel",Palast:"Paläste",
 Palette:"Paletten",Palme:"Palmen",Pantoffel:"Pantoffeln",Panzer:"Panzer",
 "Parfüm":"Parfüms",Partner:"Partner",Pass:"Pässe",Passagier:"Passagiere",Patient:"Patienten",Patrone:"Patronen",
 Pauke:"Pauken",Pedal:"Pedale",Peitsche:"Peitschen",Pelle:"Pellen",Pelz:"Pelze","Perücke":"Perücken",
 Pfad:"Pfade",Pfau:"Pfauen",Pfeil:"Pfeile",Pfirsich:"Pfirsiche",
 Pflaster:"Pflaster",Pflug:"Pflüge",Pfosten:"Pfosten",Pfote:"Pfoten",
 Pickel:"Pickel",Pille:"Pillen",Pinzette:"Pinzetten",Pirat:"Piraten",Pistole:"Pistolen",Plakat:"Plakate",
 "Plätzchen":"Plätzchen",Pokal:"Pokale",Polster:"Polster",Portemonnaie:"Portemonnaies",Poster:"Poster",
 Praline:"Pralinen",Praxis:"Praxen",Propeller:"Propeller",Pudding:"Puddinge",
 Pudel:"Pudel",Pult:"Pulte",Pulver:"Pulver",Pumpe:"Pumpen",Pupille:"Pupillen",Pyjama:"Pyjamas",
 Pyramide:"Pyramiden",Qualle:"Quallen",Quittung:"Quittungen",Rabe:"Raben",Radieschen:"Radieschen",
 Rahmen:"Rahmen",Rampe:"Rampen",Rasen:"Rasen",Rassel:"Rasseln",
 "Rätsel":"Rätsel",Ratte:"Ratten",Raum:"Räume",Rechnung:"Rechnungen",Rechteck:"Rechtecke",
 Reptil:"Reptilien",Rettich:"Rettiche",Revolver:"Revolver",Rezept:"Rezepte",Riegel:"Riegel",
 Rind:"Rinder",Rinde:"Rinden",Rippe:"Rippen",Ritter:"Ritter",
 Roboter:"Roboter",Rohr:"Rohre",Rolle:"Rollen",Roman:"Romane",Rose:"Rosen",
 Rosine:"Rosinen","Rübe":"Rüben","Rüde":"Rüden",Rudel:"Rudel",Ruder:"Ruder",Ruine:"Ruinen",
 "Rüssel":"Rüssel",Saal:"Säle",Sack:"Säcke",Saite:"Saiten",
 Salamander:"Salamander",Salami:"Salamis",Salbe:"Salben",Salto:"Saltos",Sandwich:"Sandwiches","Sänger":"Sänger",
 "Sanitäter":"Sanitäter",Sarg:"Särge",Satellit:"Satelliten",Sattel:"Sättel",Sau:"Säue",Sauce:"Saucen",
 "Säugetier":"Säugetiere","Säugling":"Säuglinge","Säule":"Säulen",Sauna:"Saunas",Saurier:"Saurier",
 "S-Bahn":"S-Bahnen",Scanner:"Scanner","Schädel":"Schädel",Schaf:"Schafe",
 Schaffner:"Schaffner",Schatten:"Schatten",Schatz:"Schätze",Schaufel:"Schaufeln",Schaufenster:"Schaufenster",
 Scheibe:"Scheiben",Scheitel:"Scheitel",Schemel:"Schemel",Schenkel:"Schenkel",Scherbe:"Scherben",Scheune:"Scheunen",
 Schiedsrichter:"Schiedsrichter",Schienbein:"Schienbeine",Schiene:"Schienen",Schimmel:"Schimmel",Schimpanse:"Schimpansen",
 Schirm:"Schirme","Schläfe":"Schläfen",Schlauch:"Schläuche",Schlaufe:"Schlaufen",Schleier:"Schleier",Schleife:"Schleifen",
 Schlinge:"Schlingen",Schlitten:"Schlitten",Schlittschuh:"Schlittschuhe",Schlitz:"Schlitze",Schlucht:"Schluchten",
 "Schlüsselbein":"Schlüsselbeine",Schmerz:"Schmerzen",Schmied:"Schmiede",Schnabel:"Schnäbel",Schnalle:"Schnallen",Schnauze:"Schnauzen",
 "Schneeglöckchen":"Schneeglöckchen",Schneider:"Schneider",Schnipsel:"Schnipsel",Schnitt:"Schnitte",Schnitte:"Schnitten",Schnorchel:"Schnorchel",
 Schnuller:"Schnuller",Schnurrbart:"Schnurrbärte",Schornstein:"Schornsteine","Schoß":"Schöße",Schramme:"Schrammen",
 Schranke:"Schranken",Schrei:"Schreie",Schreiner:"Schreiner",Schritt:"Schritte","Schüler":"Schüler",Schulranzen:"Schulranzen",
 Schulter:"Schultern",Schuppen:"Schuppen",Schuss:"Schüsse",Schwager:"Schwäger",Schwalbe:"Schwalben",
 Schwarm:"Schwärme",Schwert:"Schwerter",Seehund:"Seehunde",Segel:"Segel",Sehne:"Sehnen",
 Seide:"Seiden",Shampoo:"Shampoos",Shirt:"Shirts",Shop:"Shops",
 Sieb:"Siebe",Siedlung:"Siedlungen",Siegel:"Siegel",Signal:"Signale",
 Sirene:"Sirenen",Ski:"Skier",Skizze:"Skizzen",Sohle:"Sohlen",
 Soldat:"Soldaten",Song:"Songs",Sonnabend:"Sonnabende","Soße":"Soßen",Spange:"Spangen",
 Spargel:"Spargel",Spaten:"Spaten",Spatz:"Spatzen",Specht:"Spechte",Speer:"Speere",
 Speicher:"Speicher",Speise:"Speisen","Spieß":"Spieße",Spion:"Spione",Spirale:"Spiralen",
 Splitter:"Splitter",Sprache:"Sprachen",Sprudel:"Sprudel",Sprung:"Sprünge",
 Spur:"Spuren",Stab:"Stäbe",Stachel:"Stacheln",Stadion:"Stadien",Stall:"Ställe",
 Stamm:"Stämme",Stapel:"Stapel",Star:"Stars",Station:"Stationen",Statue:"Statuen",Stau:"Staus",
 Steg:"Stege",Stempel:"Stempel",Steuer:"Steuer",Stich:"Stiche",
 Sticker:"Sticker",Stiel:"Stiele",Stier:"Stiere",Stockwerk:"Stockwerke",Stoff:"Stoffe",Stopfen:"Stopfen",
 "Stöpsel":"Stöpsel",Strahl:"Strahlen","Strähne":"Strähnen","Strauß":"Sträuße",Strecke:"Strecken",Streich:"Streiche",
 Streifen:"Streifen",Strich:"Striche",Strick:"Stricke",Strom:"Ströme",Strudel:"Strudel",Strumpf:"Strümpfe",
 Student:"Studenten",Stufe:"Stufen",Stute:"Stuten",Sumpf:"Sümpfe",
 Supermarkt:"Supermärkte",Sweatshirt:"Sweatshirts",Tablette:"Tabletten",Tacho:"Tachos",Taifun:"Taifune",Taille:"Taillen",
 Tanne:"Tannen",Tanz:"Tänze",Tapete:"Tapeten",Taste:"Tasten",Team:"Teams",
 Teenager:"Teenager",Teich:"Teiche",Teig:"Teige",Tempel:"Tempel",Terrasse:"Terrassen",Theke:"Theken",
 Thermosflasche:"Thermosflaschen",Thron:"Throne",Ticket:"Tickets",Tinte:"Tinten",Tischler:"Tischler",Ton:"Töne",
 Tonne:"Tonnen",Top:"Tops",Tornado:"Tornados",Tracht:"Trachten","Träne":"Tränen",
 Trichter:"Trichter",Trompete:"Trompeten",Truhe:"Truhen",Tube:"Tuben",Tuch:"Tücher","Tümpel":"Tümpel",
 Tunnel:"Tunnel",Turban:"Turbane","U-Boot":"U-Boote",Uhu:"Uhus",Umhang:"Umhänge",
 Umschlag:"Umschläge",Ungeheuer:"Ungeheuer",Uniform:"Uniformen",Unkraut:"Unkräuter",Unwetter:"Unwetter",Urkunde:"Urkunden",
 Urlaub:"Urlaube",Urwald:"Urwälder",Vampir:"Vampire",Vegetarier:"Vegetarier",Veilchen:"Veilchen",Ventilator:"Ventilatoren",
 Veranda:"Veranden",Vetter:"Vettern",Video:"Videos",Villa:"Villen",Vormittag:"Vormittage",
 Wachs:"Wachse",Wade:"Waden",Waffe:"Waffen",Waffel:"Waffeln",Waggon:"Waggons",
 Waise:"Waisen",Walnuss:"Walnüsse",Walross:"Walrosse",Wanne:"Wannen",Wanze:"Wanzen",Wappen:"Wappen",
 Warze:"Warzen",Weide:"Weiden",Wein:"Weine",Wellensittich:"Wellensittiche",Welpe:"Welpen",Wespe:"Wespen",
 Wiege:"Wiegen",Wiesel:"Wiesel",Wimper:"Wimpern",Windel:"Windeln",Wrack:"Wracks",
 Yacht:"Yachten",Zange:"Zangen",Zapfen:"Zapfen",Zecke:"Zecken",Zeile:"Zeilen",
 Zeitschrift:"Zeitschriften",Zeppelin:"Zeppeline",Ziegel:"Ziegel",Ziffer:"Ziffern",Zopf:"Zöpfe",Zucchini:"Zucchini",
 Zugvogel:"Zugvögel",Zweig:"Zweige",Zwieback:"Zwiebäcke",
 Zwilling:"Zwillinge",Zwinger:"Zwinger",Zylinder:"Zylinder",Ampel:"Ampeln",Arm:"Arme",
 Auge:"Augen",Bank:"Bänke",Bein:"Beine",Bruder:"Brüder",Fahrrad:"Fahrräder",Geld:"Gelder",
 "Gemüse":"Gemüse",Haut:"Häute",Heft:"Hefte",Hemd:"Hemden",Hilfe:"Hilfen",Himmel:"Himmel",
 Lehrer:"Lehrer",Luft:"Lüfte",Messer:"Messer",Mutter:"Mütter",Nebel:"Nebel",Ohr:"Ohren",
 Oma:"Omas",Pause:"Pausen",Saft:"Säfte",Schere:"Scheren",Schrank:"Schränke",Schule:"Schulen",
 Schwester:"Schwestern",Sonne:"Sonnen",Stadt:"Städte","Straße":"Straßen",Tee:"Tees",Vater:"Väter",
 Wald:"Wälder",Wiese:"Wiesen",Zeit:"Zeiten",Banane:"Bananen",Besteck:"Bestecke",Bus:"Busse",
 Donner:"Donner",Fisch:"Fische",Gabel:"Gabeln",Geschirr:"Geschirre",Halle:"Hallen",Honig:"Honige",
 Kissen:"Kissen",Korb:"Körbe",Kreide:"Kreiden",Matte:"Matten",Mond:"Monde","Öl":"Öle",
 Park:"Parks",Pullover:"Pullover",Regal:"Regale",Rucksack:"Rucksäcke",Schal:"Schals",Schokolade:"Schokoladen",
 Socke:"Socken",Spiegel:"Spiegel",Tafel:"Tafeln",Teppich:"Teppiche",Wand:"Wände"
};
function art(w,c){const g=G[w]; if(c==="nom")return g; if(c==="akk")return g==="der"?"den":g; return g==="der"?"dem":(g==="die"?"der":"dem");}
// Verschmelzung Präposition + Artikel (natürliches Deutsch)
// Woerter aus dem dicken Woerterbuch: kommen erst dran, wenn der Grundwortschatz sitzt
const HARD=new Set(["Brennnessel","Brett","Brokkoli","Brombeere","Brosche","Browser","Brunnen","Brühe","Buche","Buchstabe","Bucht","Buckel","Bude","Bulle","Bumerang","Bungalow","Bunker","Buntstift","Burg","Burger","Buttermilch","Button","Bücherei","Bügel","Bühne","Büro","Cafeteria","Café","Champignon","Chip","Chor","Container","Cousin","Cousine","Cowboy","Creme","Dachs","Dackel","Dame","Damm","Dampf","Dampfer","Darm","Deckel","Deich","Denkmal","Deodorant","Dessert","Detektiv","Diamant","Dieb","Dinosaurier","Direktor","Display","Distel","Doktor","Dolch","Dollar","Dom","Domino","Dorn","Drache","Draht","Dreck","Dreieck","Drogerie","Dschungel","Duft","Durst","Dusche","Dämmerung","Düne","E-Mail","Ebbe","Eber","Echo","Ecke","Edelstein","Efeu","Eiche","Eichel","Eingang","Eisen","Eisenbahn","Eiweiß","Elch","Elfmeter","Elster","Erdbeben","Erkältung","Essen","Essig","Etage","Euter","Fach","Fackel","Fahne","Fahrer","Fahrzeug","Falle","Falte","Falter","Fan","Farm","Farn","Fasan","Fasching","Fass","Feier","Feige","Feind","Fell","Fels","Ferkel","Fest","Festung","Fett","Feuerwehr","Fichte","Fieber","Figur","Film","Filter","Fink","Flagge","Flamme","Fleck","Fleischer","Flieder","Flieger","Fliese","Flocke","Floh","Flosse","Floß","Flug","Flut","Fohlen","Folie","Forelle","Form","Fossil","Frikadelle","Friseur","Frisur","Frost","Frühjahr","Frühstück","Funke","Futter","Fußgänger","Fächer","Fähre","Föhn","Fürst","Gabelstapler","Gang","Gangster","Gans","Garderobe","Gardine","Garn","Gas","Gasse","Gauner","Gebirge","Gebiss","Gebäck","Gebäude","Gebüsch","Gedicht","Geflügel","Gefängnis","Gefäß","Gegenstand","Gegner","Gehege","Geier","Geist","Gelenk","Geländer","Gepäck","Gerste","Geruch","Gerät","Geräusch","Gerüst","Geschmack","Geschäft","Getreide","Getränk","Geweih","Gewicht","Gewitter","Gewächshaus","Gift","Gipfel","Gips","Girlande","Gitter","Glatze","Gleis","Gletscher","Glocke","Glut","Gold","Goldhamster","Golf","Gong","Gorilla","Gott","Grab","Graben","Grad","Graf","Gramm","Griff","Grill","Grille","Grimasse","Grippe","Grube","Grundschule","Gräte","Gurt","Gymnasium","Gärtner","Hacke","Hafer","Hagel","Haken","Handwerker","Hang","Harfe","Harke","Haselnuss","Haufen","Hauptstadt","Hausschuh","Haustier","Hebamme","Hebel","Hefe","Heidelbeere","Helm","Hengst","Henkel","Henne","Herde","Hering","Herzog","Heu","Heuschrecke","Hintern","Hirn","Hirsch","Hitze","Hobby","Hochzeit","Hocker","Hockey","Hof","Holz","Horn","Hornisse","Huf","Hummel","Hupe","Hängematte","Häuptling","Hülle","Hürde","Imbiss","Imker","Ingenieur","Insekt","Instrument","Jaguar","Jeans","Jet","Journalist","Judo","Jugendherberge","Juwel","Kabine","Kahn","Kaiser","Kakao","Kaktus","Kamerad","Kamm","Kammer","Kampf","Kanal","Kanister","Kanone","Kante","Kanu","Kapelle","Kapitel","Kapitän","Kapsel","Kapuze","Karneval","Karo","Karpfen","Karton","Kasse","Kassette","Kastanie","Kasten","Katalog","Kater","Kaulquappe","Kegel","Kehle","Keim","Kelch","Kelle","Kellner","Kerl","Kern","Kessel","Keule","Keyboard","Kieme","Kies","Kilogramm","Kilometer","Kiosk","Kirmes","Klammer","Klappe","Klee","Klempner","Klinge","Klinik","Klinke","Klippe","Klo","Kloster","Klotz","Kloß","Klub","Klumpen","Knabe","Knoblauch","Knoten","Knäckebrot","Knöchel","Knödel","Kohl","Kohle","Kokosnuss","Komet","Komma","Kommissar","Kommode","Kompass","Kompost","Konzert","Kopie","Kork","Korken","Korn","Korridor","Kotelett","Krabbe","Kragen","Kralle","Kran","Kranz","Krater","Krebs","Kreis","Kreisel","Kreuz","Krippe","Krone","Krug","Kruste","Kröte","Krücke","Kuckuck","Kugel","Kumpel","Kunde","Kupfer","Kuppel","Kurbel","Kurve","Kuss","Käfig","Kürbis","Küste","Labor","Labyrinth","Lache","Lachs","Lack","Lager","Laken","Lama","Landstraße","Lappen","Larve","Laser","Lasso","Laster","Laterne","Latte","Laub","Laubbaum","Laus","Lava","Lawine","Leber","Lebkuchen","Leck","Leder","Lehm","Lehrling","Leim","Leine","Leopard","Lerche","Leser","Libelle","Lid","Lift","Lilie","Linde","Linie","Link","Linse","Liste","Locke","Lokal","Lokomotive","Lorbeer","Los","Luchs","Luke","Lunge","Lärm","Löwenzahn","Lücke","Made","Magier","Magnet","Mahlzeit","Mais","Mammut","Mandarine","Mandel","Mappe","Marder","Margarine","Marienkäfer","Marke","Marmor","Marzipan","Maske","Maskottchen","Mast","Material","Matratze","Matrose","Matsch","Maul","Maulwurf","Maurer","Mayonnaise","Medaille","Medikament","Meerschweinchen","Meile","Meise","Meister","Melodie","Menü","Metall","Metzger","Mikroskop","Mine","Mineral","Mineralwasser","Minigolf","Mist","Mitternacht","Modell","Mofa","Mohn","Monitor","Monster","Moor","Moos","Moped","Mops","Mosaik","Moschee","Motor","Motte","Mozzarella","Mumie","Musical","Muskel","Muster","Mähne","Möbel","Mönch","Mühle","Müll","Müller","Münze","Nabel","Nachricht","Nachtisch","Nachttisch","Nadelbaum","Naht","Narbe","Narr","Nashorn","Navi","Neffe","Nelke","Nichte","Null","Nummer","Ober","Ochse","Olive","Orgel","Ozean","Paar","Paddel","Palast","Palette","Palme","Pantoffel","Panzer","Parfüm","Parkplatz","Partner","Pass","Passagier","Patient","Patrone","Pauke","Pedal","Peitsche","Pelle","Pelz","Perücke","Petersilie","Pfad","Pfau","Pfefferminze","Pfeife","Pfeil","Pfirsich","Pflaster","Pflug","Pfosten","Pfote","Pickel","Picknick","Pille","Pinzette","Pirat","Pistole","Plakat","Plastik","Platte","Plätzchen","Pokal","Polster","Portemonnaie","Postbote","Poster","Praline","Praxis","Propeller","Pudding","Pudel","Puder","Pulli","Pult","Pulver","Pumpe","Pupille","Pyjama","Pyramide","Päckchen","Püree","Qualle","Qualm","Quittung","Quiz","Rabe","Radfahrer","Radieschen","Rahmen","Rampe","Rasen","Rassel","Ratte","Rauch","Raum","Rechnung","Rechteck","Regenwurm","Reptil","Rettich","Revolver","Rezept","Rhabarber","Riegel","Rind","Rinde","Rippe","Ritter","Roboter","Rohr","Rolle","Rollladen","Roman","Rose","Rosine","Rotkohl","Rudel","Ruder","Ruine","Rätsel","Räuber","Rübe","Rüde","Rüssel","S-Bahn","Saal","Sack","Saite","Salamander","Salami","Salbe","Salto","Sandwich","Sanitäter","Sarg","Satellit","Sattel","Sau","Sauce","Sauerkraut","Sauna","Saurier","Scanner","Schachspiel","Schaf","Schaffner","Schale","Schatten","Schatz","Schaufel","Schaufenster","Schaum","Scheibe","Scheitel","Schemel","Schenkel","Scherbe","Scheune","Schiedsrichter","Schienbein","Schiene","Schimmel","Schimpanse","Schirm","Schlamm","Schlauch","Schlaufe","Schleier","Schleife","Schleim","Schlinge","Schlitten","Schlittschuh","Schlitz","Schlucht","Schluckauf","Schläfe","Schlüsselbein","Schmerz","Schmied","Schminke","Schmutz","Schnabel","Schnalle","Schnauze","Schneeglöckchen","Schneider","Schnipsel","Schnitt","Schnitte","Schnittlauch","Schnorchel","Schnuller","Schnupfen","Schnurrbart","Schnürsenkel","Schornstein","Schoß","Schramme","Schranke","Schrei","Schreiner","Schritt","Schrott","Schubkarre","Schulranzen","Schulter","Schuppen","Schuss","Schwager","Schwalbe","Schwarm","Schweiß","Schwert","Schädel","Schäfer","Schüler","Seehund","Segel","Segelschiff","Sehne","Seide","Senf","Shampoo","Shirt","Shop","Sieb","Siedlung","Siegel","Signal","Silber","Sirene","Sirup","Skateboard","Ski","Skizze","Sohle","Soldat","Song","Sonnabend","Soße","Spagat","Spange","Spargel","Spaten","Spatz","Specht","Speck","Speer","Speichel","Speicher","Speise","Spieß","Spinat","Spion","Spirale","Spitzer","Splitter","Sprache","Spritze","Sprudel","Sprung","Spucke","Spur","Spüle","Stab","Stachel","Stadion","Stahl","Stall","Stamm","Stapel","Star","Station","Statue","Stau","Staub","Stausee","Steg","Stempel","Steuer","Stich","Sticker","Stiel","Stier","Stockwerk","Stoff","Stopfen","Strahl","Strauß","Strecke","Streich","Streifen","Strich","Strick","Stroh","Strohhalm","Strom","Strudel","Strumpf","Strähne","Student","Stufe","Stute","Stöpsel","Sumpf","Supermarkt","Sweatshirt","Sänger","Säugetier","Säugling","Säule","Süden","Tablette","Tacho","Taifun","Taille","Tank","Tanne","Tanz","Tapete","Taste","Team","Teenager","Teich","Teig","Tempel","Tennis","Terrasse","Theke","Thermosflasche","Thron","Ticket","Tinte","Tischler","Ton","Tonne","Top","Tornado","Torwart","Tracht","Trichter","Trompete","Tropfen","Truhe","Träne","Tube","Tuch","Tunnel","Turban","Tümpel","U-Boot","Uhu","Umhang","Umschlag","Ungeheuer","Uniform","Unkraut","Unwetter","Urkunde","Urlaub","Urwald","Vampir","Vanille","Vegetarier","Veilchen","Ventilator","Veranda","Vetter","Video","Vieh","Viereck","Villa","Vogelscheuche","Volleyball","Vollkornbrot","Vormittag","Waage","Wachs","Wade","Waffe","Waffel","Waggon","Waise","Walnuss","Walross","Wanne","Wanze","Wappen","Warze","Watte","Weide","Wein","Weizen","Weißbrot","Weißkohl","Wellensittich","Welpe","Weltall","Weltraum","Werkstatt","Wespe","Westen","Wiege","Wiesel","Wild","Wimper","Windel","Wippe","Wolle","Wrack","Wunde","Yacht","Zange","Zapfen","Zecke","Zeile","Zeitschrift","Zement","Zeppelin","Ziegel","Ziffer","Zimt","Zopf","Zucchini","Zugvogel","Zweig","Zwieback","Zwilling","Zwinger","Zylinder"]);
// Nomen nach Haeufigkeit (OpenSubtitles de_50k; Grundwoerter spaetestens wie Rang 12000): haeufige zuerst
const NRANK={}; "Mann|Weg|Leben|Zeit|Frau|Gott|Morgen|Vater|Tag|Geld|Mutter|Paar|Nacht|Ordnung|Mädchen|Abend|Haus|Freund|Essen|Angst|Welt|Musik|Junge|Arbeit|Herr|Familie|Sohn|Sache|Hilfe|Kind|Bruder|Frage|Uhr|Stadt|Baby|Kopf|Glück|Ende|Tür|Auto|Polizei|Tochter|Idee|Schwester|Name|Hand|Jahr|Mama|Schatz|Wasser|Geschichte|Woche|Land|Zimmer|Spaß|Ort|Seite|Spiel|Freundin|Bett|Schule|Fernbedienung|Wort|Gesicht|Mensch|Ding|Blut|Herz|Platz|Papa|Nummer|Telefon|Fehler|Dollar|Stunde|Büro|Doktor|Film|Hund|Schiff|König|Feuer|Kumpel|Kaffee|Luft|Buch|Arzt|Straße|Onkel|Party|Stück|Licht|Himmel|Nachricht|Erde|Schlüssel|Körper|Wohnung|Krankenhaus|Klasse|Person|Boden|Stimme|Mund|Zeug|Geschäft|Team|Schluss|Handy|Nähe|Tisch|Hotel|Meister|Kampf|Antwort|Bild|Auge|Traum|Fenster|Gefahr|Anfang|Partner|Finger|Rolle|Monat|Hochzeit|Arm|Chef|Reise|Dame|Raum|Foto|Minute|Zug|Brief|Unfall|Geschenk|Tasche|Preis|Liste|Geist|Rücken|Boot|Tante|Pferd|Punkt|Kirche|Geburtstag|Haut|Sekunde|Karte|Sonne|Nase|Bank|Computer|Fuß|Gold|Wein|Flugzeug|Tee|Hals|Gebäude|Küche|Königin|Kamera|Wald|Glas|Kleid|Abendessen|Schritt|Aufgabe|Spur|Freude|Schwein|Monster|Adresse|Messer|Ball|Eis|Prinzessin|Schmerz|Ring|Lied|Falle|Insel|Dorf|Feind|Park|Fleisch|Zeitung|Taxi|Wind|Wand|Bus|Loch|Polizist|Flasche|Meer|Maschine|Bein|Frühstück|Bleistift|Heft|Kartoffel|Lineal|Radiergummi|Tomate|Klassenzimmer|Giraffe|Buntstift|Schulranzen|Regenwurm|Mandarine|Laptop|Kopfhörer|Mäppchen|Zebra|Erdbeere|Gurke|Karotte|Zwiebel|Kirsche|Marienkäfer|Igel|Pinguin|Delfin|Schaukel|Rutsche|Roller|Trampolin|Luftballon|Nudel|Hamster|Meerschweinchen|Ameise|Ecke|Brücke|Haufen|Oma|Pause|Keller|Schloss|Hut|Haar|Dach|Gehirn|Tier|Rose|Urlaub|Baum|Lehrer|Nachmittag|Held|Tor|Katze|Schwanz|Sommer|Stein|Hose|Prinz|Restaurant|Mami|Streit|Bad|Kugel|Flug|Labor|Fisch|Kuchen|Farbe|Garten|Koffer|Lager|Reihe|Vogel|Strand|Soldat|Gang|Radio|Fluss|Direktor|Griff|Sprache|Fass|Knie|Schutz|Kuss|Video|Opa|Milch|Form|Mond|Kapitän|Schatten|Anzug|Freitag|Dreck|Knochen|Stuhl|Gast|Toilette|Hexe|Theater|Regen|Flughafen|Fahrer|Star|Post|Ohr|Song|Schüler|Sonntag|Rechnung|Kohle|Cousin|Signal|Stich|Kino|Tanz|Bühne|Samstag|Motor|Hof|Bauch|Kiste|Berg|Gerät|Montag|Schnauze|Brust|Jacke|Schlafzimmer|Gift|Ton|Müll|Mitte|Geburt|Decke|Rock|Spiegel|Wetter|Regel|Gras|Brot|Station|Hemd|Zunge|Winter|Strom|Krebs|Quelle|Zahl|Fernseher|Dieb|Westen|Geschmack|Gas|Sturm|Null|Papier|Kuh|Süden|Treppe|Wolf|Schlange|Pizza|Hütte|Mantel|Kilometer|Mittag|Angel|Sack|Fliege|Stoff|Schrank|Feld|Schrei|Mitternacht|Klinik|Hammer|Krankenwagen|Schnee|Brille|Leiter|Cent|Schnitt|Holz|Kaiser|Bart|Klo|Ei|Bulle|Geräusch|Schulter|Fett|Käse|Uniform|Reifen|April|Maske|Schreibtisch|Vampir|Patient|Zucker|Tasse|Magen|Tunnel|Markt|Ritter|Roman|Farm|Wüste|Dienstag|Planet|Suppe|Stern|Kreis|Tiger|Not|Dusche|Fieber|Hirn|Donnerstag|Ausweis|Sport|Text|Staub|Ratte|Gegner|Linie|Bauer|Kreuz|Graf|Schild|Kühlschrank|Lehrerin|Sand|Hafen|Stahl|Fabrik|Geruch|Fan|Höhle|Schokolade|Garage|Gepäck|Feier|Mauer|Flügel|Seil|Bär|Euro|Figur|Roboter|Material|Käfig|Satz|Kommissar|Palast|Graben|Kette|Lärm|Teller|Rätsel|Kopie|Narr|Fahrrad|Rauch|Hubschrauber|Kollege|Haken|Mai|Koch|Bibliothek|Gewicht|Badezimmer|Drachen|Bahnhof|Konzert|Teddy|Asche|Spion|Puppe|Übung|Cousine|Knopf|Rad|Netz|Pilot|Ärztin|Öl|Museum|Tempel|Kunde|August|Krone|Kapitel|Wohnzimmer|Durst|Juli|Stiefel|Hitze|Spielzeug|Wolle|Paket|Ausgang|Steuer|Klavier|Strecke|Küste|Flur|Parkplatz|Laster|Mittwoch|Wade|Motorrad|Huhn|Fleck|Stift|Teppich|Schuh|Muster|Sandwich|Modell|Zirkus|Rezept|Märchen|Hügel|Blitz|Felsen|Verkehr|Tal|Ausflug|Rand|Aufzug|Daumen|Marke|Eingang|Nichte|Zaun|Eimer|Rakete|Salz|Esel|Krankenschwester|Fahrzeug|Tropfen|Café|September|Teenager|Maus|Kostüm|Thron|Zelt|Gemälde|Chip|Juni|Nahrung|Nachbar|Nebel|Affe|Kanal|Clown|Blume|Praxis|Kutsche|Kissen|Vieh|Salat|Brieftasche|Sprung|Ofen|Cowboy|Stufe|Scheune|Spaziergang|Zettel|Sofa|Butter|Villa|Saft|Werkstatt|Gemüse|Schläger|Fußball|Gürtel|Kabel|Zahn|Leine|Bahn|Turm|Mine|Bach|Stirn|Kloster|Leber|Krawatte|Faust|Blatt|Dschungel|Frisur|Oktober|Schachtel|Brunnen|Lampe|Frühling|Herzog|Glocke|Kasse|Gitarre|Werkzeug|Neffe|Flieger|Feige|E-Mail|Zoo|Gedicht|Lautsprecher|Ticket|Etage|Fuchs|Reis|Nacken|Pfeife|Nadel|Apfel|Sau|Brett|Rasen|Schuppen|November|Ozean|Kellner|Fürst|Tüte|Dezember|Handtuch|Melodie|Platte|Mütze|Ungeheuer|Steak|Spritze|Kater|Top|Festung|Detektiv|Bude|Metall|Temperatur|Räuber|Adler|Lunge|Krach|Pfeil|Kälte|März|Frosch|Silber|Umschlag|Ente|Ziege|Löwe|Pfad|Pille|Bock|Korb|U-Bahn|Streich|Nest|Helm|Herbst|Stamm|Tank|Donner|Stall|Burger|Würstchen|Schublade|Kern|Rucksack|T-Shirt|Burg|Tankstelle|Schneider|Münze|Gauner|Tafel|Ruder|Kaninchen|Orange|Mahlzeit|Sanitäter|Torte|Schinken|Hai|Supermarkt|Januar|Ufer|Scheibe|Weltraum|Halle|Frost|Kabine|Löffel|Flagge|Schirm|Hahn|Speck|Saal|Seife|Herde|Zwerg|Erdbeben|Schalter|Hauptstadt|Kammer|Becher|Echo|Lokal|Honig|Februar|Feuerwehr|Schoß|Knoten|Duft|Hobby|Nachtisch|Eisen|Kamin|Weste|Schwager|Dose|Wärme|Nachbarin|Spinne|Päckchen|Nagel|Gitter|Welle|Schrott|Vorhang|Futter|Statue|Rahmen|Klub|Ingenieur|Flamme|Pfannkuchen|Hase|Keks|Jeans|Busch|Horn|Sirene|Pflanze|Garderobe|Streifen|Kasten|Medikament|U-Boot|Chor|Schere|Knöchel|Picknick|Meile|Fell|Lache|Axt|Dampf|Wurm|Kerze|Beutel|Veranda|Gasse|Strich|Stab|Faden|Blase|Schrift|Draht|Batterie|Obst|Schüssel|Balkon|Shirt|Soße|Wolke|Kurve|Gipfel|Mönch|Tinte|Journalist|Student|Kalender|Friseur|Geier|Sumpf|Apotheke|Schal|Tuch|Fahne|Käfer|Limonade|Schale|Kapelle|Kinn|Grippe|Hülle|Floh|Schaf|Rohr|Gans|Dom|Drache|Hüfte|Samen|Parfüm|Müller|Ärmel|Gärtner|Jet|Topf|Gramm|Laken|Lastwagen|Album|Kuppel|Wrack|Fee|Maulwurf|Taube|Mais|Feder|Sänger|Dessert|Rathaus|Wanne|Fach|Kragen|Schlamm|Stange|Wal|Note|Wecker|Herd|Gegenstand|Wurst|Perücke|Schnurrbart|Brötchen|Flut|Anker|Zeitschrift|Segel|Tennis|Bucht|Geschirr|Elefant|Eichhörnchen|Vulkan|Locke|Pulver|Lamm|Pullover|Sahne|Schlitten|Dinosaurier|Pony|Fähre|Kassette|Klempner|Schlauch|Regal|Matratze|Weltall|Rudel|Birne|Plastik|Leder|Schmutz|Geige|Sattel|Schildkröte|Deckel|Schwamm|Container|Quittung|Schweiß|Taschenlampe|Instrument|Heizung|Teich|Wange|Gewitter|Schmetterling|Medaille|Naht|Pirat|Kapsel|Zeile|Mühle|Sessel|Bluse|Abfall|Klingel|Scanner|Eisenbahn|Schleier|Stopfen|Damm|Laser|Besen|Senf|Getränk|Erkältung|Ober|Knabe|Monitor|Frucht|Pulli|Gabel|Schaufel|Vetter|Magier|Grill|Würfel|Stadion|Plätzchen|Grube|Kamerad|Stier|Handschuh|Seide|Zahnbürste|Unterhose|Pudding|Haustier|Hengst|Banane|Gespenst|Terrasse|Peitsche|Karton|Briefkasten|Stapel|Vase|Kuckuck|Lücke|Olive|Stockwerk|Passagier|Kakao|Wiege|Marmelade|Zitrone|Quark|Fels|Gorilla|Pflaster|Ampel|Hirsch|Brei|Mehl|Nuss|Tonne|Wanze|Zeugnis|Kompass|Kappe|Hebel|Backe|Cafeteria|Papagei|Latte|Truhe|Perle|Labyrinth|Umhang|Klippe|Schlucht|Vormittag|Biene|Ast|Lappen|Made|Krug|Schnecke|Hupe|Knoblauch|Korridor|Socke|Zeh|Portemonnaie|Schleife|Speer|Mikrofon|Wiese|Schlinge|Pfeffer|Stau|Kelch|Metzger|Heu|Schwarm|Eule|Bäckerei|Ski|Lenkrad|Frühjahr|Hähnchen|Handwerker|Pumpe|Fledermaus|Zwilling|Pfanne|Komma|Lachs|Diamant|Poster|Strick|Waise|Bücherei|Schiedsrichter|Riese|Hang|Leser|Grundschule|Sauce|Lift|Satellit|Link|Pyjama|Tablett|Kahn|Glatze|Astronaut|Aal|Achsel|Acker|Ader|Ahorn|Akku|Amsel|Ananas|Anorak|Antenne|Apfelsine|Aprikose|Aquarium|Augenbraue|Automat|Bäcker|Bagger|Baguette|Band|Bauklotz|Beere|Beet|Beil|Besteck|Beule|Biber|Bilderrahmen|Birke|Blech|Blüte|Bohne|Bonbon|Brezel|Bügeleisen|Bürste|Christbaum|Comic|Diktat|Drucker|Eidechse|Ellbogen|Erbse|Faultier|Ferse|Fest|Feuerwehrmann|Filzstift|Flöte|Füller|Gewürz|Glühbirne|Grad|Haltestelle|Hecke|Himbeere|Kalb|Kamel|Kanne|Karussell|Knospe|Kraut|Kreide|Krokodil|Küken|Kuscheltier|Ladegerät|Laden|Landkarte|Lexikon|Lippe|Los|Luke|Matte|Melone|Mikrowelle|Möwe|Mücke|Mülleimer|Murmel|Muschel|Müsli|Nilpferd|Ordner|Pappe|Paprika|Pass|Pflaume|Pfütze|Pilz|Pinsel|Plural|Puzzle|Quadrat|Raupe|Regenbogen|Regenschirm|Reh|Reißverschluss|Robbe|Säge|Sandale|Schaukelpferd|Schlafanzug|Schnitzel|Schnur|Schraube|Schraubenzieher|Schultasche|Schürze|Schwan|Serviette|Skelett|Springseil|Stängel|Steckdose|Stecker|Stirnband|Stock|Storch|Straßenbahn|Strauch|Streichholz|Strumpfhose|Tablet|Tastatur|Thermometer|Traktor|Traube|Trikot|Trommel|Verkäuferin|Wagen|Waschbecken|Waschmaschine|Wasserhahn|Wörterbuch|Wurzel|Zehe|Zipfelmütze|Zirkel|Sehne|Kürbis|Kröte|Kessel|Speicher|Gleis|Schenkel|Korn|Wachs|Windel|Getreide|Creme|Kamm|Pelz|Strahl|Yacht|Spieß|Unkraut|Juwel|Musical|Weide|Weizen|Gips|Siedlung|Floß|Spucke|Menü|Hebamme|Spüle|Denkmal|Gefäß|Tornado|Kapuze|Kohl|Ferkel|Schaum|Pickel|Zange|Kanister|Eiche|Spatz|Mumie|Schmied|Darm|Imbiss|Schnitte|Vanille|Stroh|Riegel|Shampoo|Splitter|Vegetarier|Gong|Trompete|Zylinder|Fackel|Dämmerung|Schnabel|Tablette|Pyramide|Stempel|Strauß|Karneval|Filter|Palme|Kommode|Pokal|Laterne|Jaguar|Moschee|Zweig|Sauna|Hockey|Gebäck|Kupfer|Katalog|Rampe|Waage|Elch|Salami|Matrose|Schleim|Plakat|Tracht|Träne|Gurt|Leopard|Theke|Lehrling|Krater|Urkunde|Gebüsch|Rabe|Strohhalm|Zement|Schnürsenkel|Stiel|Hacke|Maskottchen|Insekt|Sirup|Schimmel|Taille|Säule|Moor|Pudel|Schnupfen|Welpe|Wiesel|Stute|Dreieck|Essig|Dorn|Taste|Muskel|Funke|Kante|Buckel|Vogelscheuche|Fohlen|Ochse|Mineralwasser|Klumpen|Geländer|Schluckauf|Shop|Postbote|Komet|Kran|Lama|Mast|Rübe|Salbe|Buchstabe|Mayonnaise|Schlitz|Veilchen|Karo|Kokosnuss|Rippe|Lava|Mappe|Brosche|Gewächshaus|Domino|Hocker|Schminke|Gymnasium|Ziegel|Zimt|Klotz|Kranz|Pelle|Puder|Ventilator|Spinat|Kanu|Strudel|Nachttisch|Moos|Orgel|Brühe|Wappen|Pfirsich|Klammer|Unwetter|Schaufenster|Lack|Patrone|Lehm|Marmor|Gebirge|Teig|Keule|Lawine|Magnet|Fächer|Moped|Schaffner|Schäfer|Waggon|Dachs|Stachel|Glut|Skizze|Mikroskop|Tapete|Tube|Kies|Schornstein|Korken|Speichel|Fleischer|Buche|Schnalle|Matsch|Lokomotive|Dampfer|Landstraße|Gebiss|Henne|Pfosten|Steg|Kaktus|Ruine|Skateboard|Linse|Harfe|Wimper|Pfote|Kruste|Propeller|Schiene|Waffel|Kilogramm|Brokkoli|Laub|Kiosk|Leim|Motte|Grille|Gehege|Sonnabend|Schlüsselbein|Falte|Krippe|Hering|Ebbe|Säugling|Rind|Pfau|Spargel|Krabbe|Weißbrot|Urwald|Maurer|Gletscher|Speise|Spirale|Keim|Laus|Edelstein|Nashorn|Schläfe|Navi|Bungalow|Fußgänger|Drogerie|Karpfen|Sauerkraut|Torwart|Folie|Sweatshirt|Schimpanse|Gerüst|Hafer|Rüssel|Tischler|Polster|Fink|Forelle|Volleyball|Petersilie|Pult|Flosse|Spange|Watte|Schienbein|Quiz|Wespe|Qualle|Strumpf|Hängematte|Zeppelin|Palette|Rinde|Pflug|Sieb|Kralle|Luchs|Hummel|Eiweiß|Fasan|Spaten|Zapfen|Turban|Stöpsel|Krücke|Taifun|Lasso|Walross|Hagel|Schramme|Garn|Paddel|Sohle|Lilie|Zopf|Hürde|Fossil|Pedal|Flieder|Schnuller|Pinzette|Button|Radieschen|Schreiner|Schachspiel|Zucchini|Geweih|Nabel|Kerl|Teufel|Waffe|Gefängnis|Mist|Klappe|Quatsch|Schuss|Maul|Hintern|Schwert|Grab|Pistole|Bügel|Qualm|Kirmes|Minigolf|Dackel|Kegel|Schranke|Trichter|Schubkarre|Geflügel|Specht|Föhn|Mammut|Mähne|Schwalbe|Harke|Elster|Kurbel|Reptil|Judo|Kotelett|Scherbe|Zecke|Keyboard|Klee|Löwenzahn|Lerche|Warze|Klinke|Eber|Mohn|Sticker|Gerste|Salto|Pantoffel|Schlittschuh|Eichel|Spitzer|Display|Strähne|Rüde|Meise|Salamander|Scheitel|Zwinger|Walnuss|Knödel|Radfahrer|Gelenk|Pauke|Marzipan|Mineral|Nelke|Ziffer|Säugetier|Deodorant|Gabelstapler|Kompost|Mozzarella|Mops|Bumerang|Grimasse|Praline|Kelle|Tacho|Rassel|Linde|Henkel|Elfmeter|Euter|Uhu|Zwieback|Huf|Efeu|Farn|Pupille|Lebkuchen|Tanne|Tümpel|Mofa|Mandel|Heuschrecke|Seehund|Püree|Wellensittich|Rosine|Buttermilch|Spagat|Rhabarber|Margarine|Mosaik|Rettich|Schlaufe|Sprudel|Jugendherberge|Imker|Brennnessel|Brombeere|Browser|Champignon|Deich|Distel|Düne|Falter|Fasching|Fichte|Fliese|Flocke|Frikadelle|Gardine|Girlande|Goldhamster|Gräte|Haselnuss|Hausschuh|Hefe|Heidelbeere|Hornisse|Kastanie|Kaulquappe|Kieme|Kloß|Knäckebrot|Kork|Kreisel|Larve|Laubbaum|Libelle|Lid|Lorbeer|Marder|Nadelbaum|Pfefferminze|Rechteck|Rollladen|Rotkohl|S-Bahn|Saite|Saurier|Schemel|Schneeglöckchen|Schnipsel|Schnittlauch|Schnorchel|Segelschiff|Stausee|Thermosflasche|Viereck|Vollkornbrot|Weißkohl|Wippe|Zugvogel|Revolver|Dolch|Kanone|Gangster|Sarg|Leck|Wild|Klinge|Kehle|Panzer|Schädel|Golf|Siegel|Häuptling|Fremde|Möbel|Wunde|Narbe|Bunker".split("|").forEach((w,i)=>NRANK[w]=i);
function nounKey(it){ const r=NRANK[it.word]!=null?NRANK[it.word]:99999;
  if(!CFG.bildZuerst) return r;
  return IMGS[it.word] ? r : ((CFG.vorneOhneBild||[]).includes(it.word) ? r+80 : 100000+r); }   // CFG.bildZuerst (Elinor, Mike 2026-10-25): neue Woerter mit Foto zuerst, abstrakte nach hinten; vorneOhneBild: Kinderwoerter ohne Foto, kommen etwas spaeter (+80 Raenge), aber frueh
const MERGE={"in dem":"im","in das":"ins","an dem":"am","an das":"ans","zu dem":"zum","zu der":"zur","von dem":"vom","bei dem":"beim"};
const MERGE2={"auf das":"aufs","um das":"ums","für das":"fürs","durch das":"durchs","über das":"übers","unter das":"unters","hinter das":"hinters","vor das":"vors"};   // beim Tippen auch richtig
function merge(prep,a){const k=prep+" "+a; return MERGE[k]||k;}
function chunk(prep,w,c){return merge(prep,art(w,c));}
const WECHSEL3={der:"der",die:"dem",das:"den"};   // Wechselpräp.: dritte, immer falsche Option (auf der Tisch, im Küche, in den Kino), Mike 2026-09-26
const IMGS = {"Hund": "https://images.pexels.com/photos/34658892/pexels-photo-34658892.jpeg?auto=compress&cs=tinysrgb&h=350", "Vogel": "https://images.pexels.com/photos/33526528/pexels-photo-33526528.jpeg?auto=compress&cs=tinysrgb&h=350", "Fisch": "https://images.pexels.com/photos/37795032/pexels-photo-37795032.jpeg?auto=compress&cs=tinysrgb&h=350", "Katze": "https://images.pexels.com/photos/9660361/pexels-photo-9660361.jpeg?auto=compress&cs=tinysrgb&h=350", "Maus": "https://images.pexels.com/photos/345736/pexels-photo-345736.jpeg?auto=compress&cs=tinysrgb&h=350", "Kuh": "https://images.pexels.com/photos/9015506/pexels-photo-9015506.jpeg?auto=compress&cs=tinysrgb&h=350", "Pferd": "https://images.pexels.com/photos/10823059/pexels-photo-10823059.jpeg?auto=compress&cs=tinysrgb&h=350", "Schwein": "https://images.pexels.com/photos/7811891/pexels-photo-7811891.jpeg?auto=compress&cs=tinysrgb&h=350", "Löwe": "https://images.pexels.com/photos/6170292/pexels-photo-6170292.jpeg?auto=compress&cs=tinysrgb&h=350", "Tiger": "https://images.pexels.com/photos/7230493/pexels-photo-7230493.jpeg?auto=compress&cs=tinysrgb&h=350", "Affe": "https://images.pexels.com/photos/28284012/pexels-photo-28284012.jpeg?auto=compress&cs=tinysrgb&h=350", "Elefant": "https://images.pexels.com/photos/17081254/pexels-photo-17081254.jpeg?auto=compress&cs=tinysrgb&h=350", "Bär": "https://images.pexels.com/photos/7492295/pexels-photo-7492295.jpeg?auto=compress&cs=tinysrgb&h=350", "Frosch": "https://images.pexels.com/photos/37164032/pexels-photo-37164032.jpeg?auto=compress&cs=tinysrgb&h=350", "Schmetterling": "https://images.pexels.com/photos/34992908/pexels-photo-34992908.jpeg?auto=compress&cs=tinysrgb&h=350", "Ente": "https://images.pexels.com/photos/37475355/pexels-photo-37475355.jpeg?auto=compress&cs=tinysrgb&h=350", "Schildkröte": "https://images.pexels.com/photos/8741218/pexels-photo-8741218.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlange": "https://images.pexels.com/photos/5140821/pexels-photo-5140821.jpeg?auto=compress&cs=tinysrgb&h=350", "Biene": "https://images.pexels.com/photos/4056758/pexels-photo-4056758.jpeg?auto=compress&cs=tinysrgb&h=350", "Spinne": "https://images.pexels.com/photos/30337195/pexels-photo-30337195.jpeg?auto=compress&cs=tinysrgb&h=350", "Giraffe": "https://images.pexels.com/photos/17817239/pexels-photo-17817239.jpeg?auto=compress&cs=tinysrgb&h=350", "Huhn": "https://images.pexels.com/photos/38278287/pexels-photo-38278287.jpeg?auto=compress&cs=tinysrgb&h=350", "Kaninchen": "https://images.pexels.com/photos/36587617/pexels-photo-36587617.jpeg?auto=compress&cs=tinysrgb&h=350", "Pony": "https://images.pexels.com/photos/6739965/pexels-photo-6739965.jpeg?auto=compress&cs=tinysrgb&h=350", "Krokodil": "https://images.pexels.com/photos/27047985/pexels-photo-27047985.jpeg?auto=compress&cs=tinysrgb&h=350", "Zebra": "https://images.pexels.com/photos/13375392/pexels-photo-13375392.jpeg?auto=compress&cs=tinysrgb&h=350", "Wolf": "https://images.pexels.com/photos/36835951/pexels-photo-36835951.jpeg?auto=compress&cs=tinysrgb&h=350", "Fuchs": "https://images.pexels.com/photos/38054877/pexels-photo-38054877.jpeg?auto=compress&cs=tinysrgb&h=350", "Hamster": "https://images.pexels.com/photos/15373305/pexels-photo-15373305.jpeg?auto=compress&cs=tinysrgb&h=350", "Papagei": "https://images.pexels.com/photos/17468340/pexels-photo-17468340.jpeg?auto=compress&cs=tinysrgb&h=350", "Pinguin": "https://images.pexels.com/photos/31934796/pexels-photo-31934796.jpeg?auto=compress&cs=tinysrgb&h=350", "Delfin": "https://images.pexels.com/photos/5901268/pexels-photo-5901268.jpeg?auto=compress&cs=tinysrgb&h=350", "Hai": "https://images.pexels.com/photos/1700656/pexels-photo-1700656.jpeg?auto=compress&cs=tinysrgb&h=350", "Wal": "https://images.pexels.com/photos/6262405/pexels-photo-6262405.jpeg?auto=compress&cs=tinysrgb&h=350", "Käfer": "https://images.pexels.com/photos/17826915/pexels-photo-17826915.jpeg?auto=compress&cs=tinysrgb&h=350", "Storch": "https://images.pexels.com/photos/38246018/pexels-photo-38246018.jpeg?auto=compress&cs=tinysrgb&h=350", "Adler": "https://images.pexels.com/photos/13446630/pexels-photo-13446630.jpeg?auto=compress&cs=tinysrgb&h=350", "Schwan": "https://images.pexels.com/photos/13081813/pexels-photo-13081813.jpeg?auto=compress&cs=tinysrgb&h=350", "Esel": "https://images.pexels.com/photos/11019470/pexels-photo-11019470.jpeg?auto=compress&cs=tinysrgb&h=350", "Hahn": "https://images.pexels.com/photos/37654403/pexels-photo-37654403.jpeg?auto=compress&cs=tinysrgb&h=350", "Eule": "https://images.pexels.com/photos/1526402/pexels-photo-1526402.jpeg?auto=compress&cs=tinysrgb&h=350", "Robbe": "https://images.pexels.com/photos/34283579/pexels-photo-34283579.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnecke": "https://images.pexels.com/photos/20954387/pexels-photo-20954387.jpeg?auto=compress&cs=tinysrgb&h=350", "Fliege": "https://images.pexels.com/photos/4592536/pexels-photo-4592536.jpeg?auto=compress&cs=tinysrgb&h=350", "Mücke": "https://images.pexels.com/photos/4056767/pexels-photo-4056767.jpeg?auto=compress&cs=tinysrgb&h=350", "Ameise": "https://images.pexels.com/photos/36498264/pexels-photo-36498264.jpeg?auto=compress&cs=tinysrgb&h=350", "Raupe": "https://images.pexels.com/photos/12514382/pexels-photo-12514382.jpeg?auto=compress&cs=tinysrgb&h=350", "Taube": "https://images.pexels.com/photos/6438048/pexels-photo-6438048.jpeg?auto=compress&cs=tinysrgb&h=350", "Möwe": "https://images.pexels.com/photos/10989392/pexels-photo-10989392.jpeg?auto=compress&cs=tinysrgb&h=350", "Ziege": "https://images.pexels.com/photos/34565448/pexels-photo-34565448.jpeg?auto=compress&cs=tinysrgb&h=350", "Eidechse": "https://images.pexels.com/photos/12561248/pexels-photo-12561248.jpeg?auto=compress&cs=tinysrgb&h=350", "Fledermaus": "https://images.pexels.com/photos/33020234/pexels-photo-33020234.jpeg?auto=compress&cs=tinysrgb&h=350", "Eichhörnchen": "https://images.pexels.com/photos/37770235/pexels-photo-37770235.jpeg?auto=compress&cs=tinysrgb&h=350", "Lamm": "https://images.pexels.com/photos/31507575/pexels-photo-31507575.jpeg?auto=compress&cs=tinysrgb&h=350", "Reh": "https://images.pexels.com/photos/20993821/pexels-photo-20993821.jpeg?auto=compress&cs=tinysrgb&h=350", "Kamel": "https://images.pexels.com/photos/25578686/pexels-photo-25578686.jpeg?auto=compress&cs=tinysrgb&h=350", "Nilpferd": "https://images.pexels.com/photos/16044989/pexels-photo-16044989.jpeg?auto=compress&cs=tinysrgb&h=350", "Küken": "https://images.pexels.com/photos/37798703/pexels-photo-37798703.jpeg?auto=compress&cs=tinysrgb&h=350", "Teddy": "https://images.pexels.com/photos/12109904/pexels-photo-12109904.jpeg?auto=compress&cs=tinysrgb&h=350", "Kuscheltier": "https://images.pexels.com/photos/15130364/pexels-photo-15130364.jpeg?auto=compress&cs=tinysrgb&h=350", "Apfel": "https://images.pexels.com/photos/11663121/pexels-photo-11663121.jpeg?auto=compress&cs=tinysrgb&h=350", "Saft": "https://images.pexels.com/photos/15823268/pexels-photo-15823268.jpeg?auto=compress&cs=tinysrgb&h=350", "Käse": "https://images.pexels.com/photos/24871698/pexels-photo-24871698.jpeg?auto=compress&cs=tinysrgb&h=350", "Milch": "https://images.pexels.com/photos/5967316/pexels-photo-5967316.jpeg?auto=compress&cs=tinysrgb&h=350", "Banane": "https://images.pexels.com/photos/16829201/pexels-photo-16829201.jpeg?auto=compress&cs=tinysrgb&h=350", "Brot": "https://images.pexels.com/photos/5567093/pexels-photo-5567093.jpeg?auto=compress&cs=tinysrgb&h=350", "Tee": "https://images.pexels.com/photos/34318763/pexels-photo-34318763.jpeg?auto=compress&cs=tinysrgb&h=350", "Suppe": "https://images.pexels.com/photos/29631481/pexels-photo-29631481.jpeg?auto=compress&cs=tinysrgb&h=350", "Pizza": "https://images.pexels.com/photos/8967721/pexels-photo-8967721.jpeg?auto=compress&cs=tinysrgb&h=350", "Tomate": "https://images.pexels.com/photos/14920999/pexels-photo-14920999.jpeg?auto=compress&cs=tinysrgb&h=350", "Gurke": "https://images.pexels.com/photos/3568039/pexels-photo-3568039.jpeg?auto=compress&cs=tinysrgb&h=350", "Birne": "https://images.pexels.com/photos/7636159/pexels-photo-7636159.jpeg?auto=compress&cs=tinysrgb&h=350", "Orange": "https://images.pexels.com/photos/25381163/pexels-photo-25381163.jpeg?auto=compress&cs=tinysrgb&h=350", "Erdbeere": "https://images.pexels.com/photos/1788912/pexels-photo-1788912.jpeg?auto=compress&cs=tinysrgb&h=350", "Zitrone": "https://images.pexels.com/photos/15554373/pexels-photo-15554373.jpeg?auto=compress&cs=tinysrgb&h=350", "Karotte": "https://images.pexels.com/photos/31080486/pexels-photo-31080486.jpeg?auto=compress&cs=tinysrgb&h=350", "Schokolade": "https://images.pexels.com/photos/6487798/pexels-photo-6487798.jpeg?auto=compress&cs=tinysrgb&h=350", "Butter": "https://images.pexels.com/photos/8188934/pexels-photo-8188934.jpeg?auto=compress&cs=tinysrgb&h=350", "Bonbon": "https://images.pexels.com/photos/2350388/pexels-photo-2350388.jpeg?auto=compress&cs=tinysrgb&h=350", "Eis": "https://images.pexels.com/photos/11719086/pexels-photo-11719086.jpeg?auto=compress&cs=tinysrgb&h=350", "Obst": "https://images.pexels.com/photos/5774280/pexels-photo-5774280.jpeg?auto=compress&cs=tinysrgb&h=350", "Gemüse": "https://images.pexels.com/photos/33622710/pexels-photo-33622710.jpeg?auto=compress&cs=tinysrgb&h=350", "Fleisch": "https://images.pexels.com/photos/1314041/pexels-photo-1314041.jpeg?auto=compress&cs=tinysrgb&h=350", "Hähnchen": "https://images.pexels.com/photos/11414299/pexels-photo-11414299.jpeg?auto=compress&cs=tinysrgb&h=350", "Brötchen": "https://images.pexels.com/photos/4775241/pexels-photo-4775241.jpeg?auto=compress&cs=tinysrgb&h=350", "Salat": "https://images.pexels.com/photos/6895775/pexels-photo-6895775.jpeg?auto=compress&cs=tinysrgb&h=350", "Keks": "https://images.pexels.com/photos/34979324/pexels-photo-34979324.jpeg?auto=compress&cs=tinysrgb&h=350", "Pilz": "https://images.pexels.com/photos/34323003/pexels-photo-34323003.jpeg?auto=compress&cs=tinysrgb&h=350", "Schinken": "https://images.pexels.com/photos/5491279/pexels-photo-5491279.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfannkuchen": "https://images.pexels.com/photos/5317627/pexels-photo-5317627.jpeg?auto=compress&cs=tinysrgb&h=350", "Reis": "https://images.pexels.com/photos/8956718/pexels-photo-8956718.jpeg?auto=compress&cs=tinysrgb&h=350", "Nudel": "https://images.pexels.com/photos/15820588/pexels-photo-15820588.jpeg?auto=compress&cs=tinysrgb&h=350", "Marmelade": "https://images.pexels.com/photos/15209696/pexels-photo-15209696.jpeg?auto=compress&cs=tinysrgb&h=350", "Limonade": "https://images.pexels.com/photos/16976656/pexels-photo-16976656.jpeg?auto=compress&cs=tinysrgb&h=350", "Kirsche": "https://images.pexels.com/photos/2747421/pexels-photo-2747421.jpeg?auto=compress&cs=tinysrgb&h=350", "Pflaume": "https://images.pexels.com/photos/38579939/pexels-photo-38579939.jpeg?auto=compress&cs=tinysrgb&h=350", "Melone": "https://images.pexels.com/photos/7284760/pexels-photo-7284760.jpeg?auto=compress&cs=tinysrgb&h=350", "Himbeere": "https://images.pexels.com/photos/1046350/pexels-photo-1046350.jpeg?auto=compress&cs=tinysrgb&h=350", "Nuss": "https://images.pexels.com/photos/37309469/pexels-photo-37309469.jpeg?auto=compress&cs=tinysrgb&h=350", "Bohne": "https://images.pexels.com/photos/3004798/pexels-photo-3004798.jpeg?auto=compress&cs=tinysrgb&h=350", "Paprika": "https://images.pexels.com/photos/220907/pexels-photo-220907.jpeg?auto=compress&cs=tinysrgb&h=350", "Torte": "https://images.pexels.com/photos/6363069/pexels-photo-6363069.jpeg?auto=compress&cs=tinysrgb&h=350", "Brezel": "https://images.pexels.com/photos/6083637/pexels-photo-6083637.jpeg?auto=compress&cs=tinysrgb&h=350", "Sahne": "https://images.pexels.com/photos/37180555/pexels-photo-37180555.png?auto=compress&cs=tinysrgb&h=350", "Ananas": "https://images.pexels.com/photos/4412925/pexels-photo-4412925.jpeg?auto=compress&cs=tinysrgb&h=350", "Mehl": "https://images.pexels.com/photos/6287223/pexels-photo-6287223.jpeg?auto=compress&cs=tinysrgb&h=350", "Gewürz": "https://images.pexels.com/photos/32038446/pexels-photo-32038446.jpeg?auto=compress&cs=tinysrgb&h=350", "Steak": "https://images.pexels.com/photos/36829396/pexels-photo-36829396.jpeg?auto=compress&cs=tinysrgb&h=350", "Müsli": "https://images.pexels.com/photos/31596348/pexels-photo-31596348.jpeg?auto=compress&cs=tinysrgb&h=350", "Tisch": "https://images.pexels.com/photos/6748972/pexels-photo-6748972.jpeg?auto=compress&cs=tinysrgb&h=350", "Stuhl": "https://images.pexels.com/photos/13482983/pexels-photo-13482983.jpeg?auto=compress&cs=tinysrgb&h=350", "Teller": "https://images.pexels.com/photos/12310576/pexels-photo-12310576.jpeg?auto=compress&cs=tinysrgb&h=350", "Löffel": "https://images.pexels.com/photos/4871185/pexels-photo-4871185.jpeg?auto=compress&cs=tinysrgb&h=350", "Gabel": "https://images.pexels.com/photos/34687010/pexels-photo-34687010.jpeg?auto=compress&cs=tinysrgb&h=350", "Messer": "https://images.pexels.com/photos/14040574/pexels-photo-14040574.jpeg?auto=compress&cs=tinysrgb&h=350", "Glas": "https://images.pexels.com/photos/9639901/pexels-photo-9639901.jpeg?auto=compress&cs=tinysrgb&h=350", "Schrank": "https://images.pexels.com/photos/32331030/pexels-photo-32331030.png?auto=compress&cs=tinysrgb&h=350", "Teppich": "https://images.pexels.com/photos/34113608/pexels-photo-34113608.jpeg?auto=compress&cs=tinysrgb&h=350", "Spiegel": "https://images.pexels.com/photos/19438264/pexels-photo-19438264.jpeg?auto=compress&cs=tinysrgb&h=350", "Lampe": "https://images.pexels.com/photos/31410610/pexels-photo-31410610.jpeg?auto=compress&cs=tinysrgb&h=350", "Regal": "https://images.pexels.com/photos/4255717/pexels-photo-4255717.jpeg?auto=compress&cs=tinysrgb&h=350", "Kissen": "https://images.pexels.com/photos/9290601/pexels-photo-9290601.jpeg?auto=compress&cs=tinysrgb&h=350", "Bett": "https://images.pexels.com/photos/27638174/pexels-photo-27638174.jpeg?auto=compress&cs=tinysrgb&h=350", "Korb": "https://images.pexels.com/photos/9173943/pexels-photo-9173943.jpeg?auto=compress&cs=tinysrgb&h=350", "Topf": "https://images.pexels.com/photos/36552082/pexels-photo-36552082.png?auto=compress&cs=tinysrgb&h=350", "Kühlschrank": "https://images.pexels.com/photos/38289057/pexels-photo-38289057.jpeg?auto=compress&cs=tinysrgb&h=350", "Herd": "https://images.pexels.com/photos/16927367/pexels-photo-16927367.jpeg?auto=compress&cs=tinysrgb&h=350", "Ofen": "https://images.pexels.com/photos/33882832/pexels-photo-33882832.jpeg?auto=compress&cs=tinysrgb&h=350", "Wasserhahn": "https://images.pexels.com/photos/12271457/pexels-photo-12271457.jpeg?auto=compress&cs=tinysrgb&h=350", "Besen": "https://images.pexels.com/photos/33300345/pexels-photo-33300345.jpeg?auto=compress&cs=tinysrgb&h=350", "Eimer": "https://images.pexels.com/photos/18510791/pexels-photo-18510791.jpeg?auto=compress&cs=tinysrgb&h=350", "Mülleimer": "https://images.pexels.com/photos/6913203/pexels-photo-6913203.jpeg?auto=compress&cs=tinysrgb&h=350", "Wecker": "https://images.pexels.com/photos/31103955/pexels-photo-31103955.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfanne": "https://images.pexels.com/photos/105588/pexels-photo-105588.jpeg?auto=compress&cs=tinysrgb&h=350", "Schüssel": "https://images.pexels.com/photos/951334/pexels-photo-951334.jpeg?auto=compress&cs=tinysrgb&h=350", "Kanne": "https://images.pexels.com/photos/10900909/pexels-photo-10900909.jpeg?auto=compress&cs=tinysrgb&h=350", "Flasche": "https://images.pexels.com/photos/36183642/pexels-photo-36183642.jpeg?auto=compress&cs=tinysrgb&h=350", "Dose": "https://images.pexels.com/photos/35972716/pexels-photo-35972716.jpeg?auto=compress&cs=tinysrgb&h=350", "Serviette": "https://images.pexels.com/photos/269264/pexels-photo-269264.jpeg?auto=compress&cs=tinysrgb&h=350", "Decke": "https://images.pexels.com/photos/10880520/pexels-photo-10880520.jpeg?auto=compress&cs=tinysrgb&h=350", "Seife": "https://images.pexels.com/photos/6930879/pexels-photo-6930879.jpeg?auto=compress&cs=tinysrgb&h=350", "Zahnbürste": "https://images.pexels.com/photos/8103078/pexels-photo-8103078.jpeg?auto=compress&cs=tinysrgb&h=350", "Bürste": "https://images.pexels.com/photos/7020255/pexels-photo-7020255.jpeg?auto=compress&cs=tinysrgb&h=350", "Schublade": "https://images.pexels.com/photos/29412577/pexels-photo-29412577.jpeg?auto=compress&cs=tinysrgb&h=350", "Waschmaschine": "https://images.pexels.com/photos/19846385/pexels-photo-19846385.jpeg?auto=compress&cs=tinysrgb&h=350", "Mikrowelle": "https://images.pexels.com/photos/32168944/pexels-photo-32168944.jpeg?auto=compress&cs=tinysrgb&h=350", "Vase": "https://images.pexels.com/photos/18633243/pexels-photo-18633243.jpeg?auto=compress&cs=tinysrgb&h=350", "Kiste": "https://images.pexels.com/photos/19411552/pexels-photo-19411552.jpeg?auto=compress&cs=tinysrgb&h=350", "Tüte": "https://images.pexels.com/photos/3900504/pexels-photo-3900504.jpeg?auto=compress&cs=tinysrgb&h=350", "Schachtel": "https://images.pexels.com/photos/8015467/pexels-photo-8015467.jpeg?auto=compress&cs=tinysrgb&h=350", "Handtuch": "https://images.pexels.com/photos/17428224/pexels-photo-17428224.jpeg?auto=compress&cs=tinysrgb&h=350", "Tablett": "https://images.pexels.com/photos/29463830/pexels-photo-29463830.jpeg?auto=compress&cs=tinysrgb&h=350", "Waschbecken": "https://images.pexels.com/photos/29399429/pexels-photo-29399429.jpeg?auto=compress&cs=tinysrgb&h=350", "Streichholz": "https://images.pexels.com/photos/32272821/pexels-photo-32272821.jpeg?auto=compress&cs=tinysrgb&h=350", "Besteck": "https://images.pexels.com/photos/15660335/pexels-photo-15660335.jpeg?auto=compress&cs=tinysrgb&h=350", "Geschirr": "https://images.pexels.com/photos/9440473/pexels-photo-9440473.jpeg?auto=compress&cs=tinysrgb&h=350", "Kerze": "https://images.pexels.com/photos/38489191/pexels-photo-38489191.jpeg?auto=compress&cs=tinysrgb&h=350", "Uhr": "https://images.pexels.com/photos/35070219/pexels-photo-35070219.jpeg?auto=compress&cs=tinysrgb&h=350", "Vorhang": "https://images.pexels.com/photos/12616962/pexels-photo-12616962.jpeg?auto=compress&cs=tinysrgb&h=350", "Schreibtisch": "https://images.pexels.com/photos/11112745/pexels-photo-11112745.jpeg?auto=compress&cs=tinysrgb&h=350", "Sessel": "https://images.pexels.com/photos/12269764/pexels-photo-12269764.jpeg?auto=compress&cs=tinysrgb&h=350", "Sofa": "https://images.pexels.com/photos/17264274/pexels-photo-17264274.jpeg?auto=compress&cs=tinysrgb&h=350", "Klavier": "https://images.pexels.com/photos/5427085/pexels-photo-5427085.jpeg?auto=compress&cs=tinysrgb&h=350", "Zimmer": "https://images.pexels.com/photos/13746760/pexels-photo-13746760.png?auto=compress&cs=tinysrgb&h=350", "Keller": "https://images.pexels.com/photos/19367825/pexels-photo-19367825.jpeg?auto=compress&cs=tinysrgb&h=350", "Flur": "https://images.pexels.com/photos/6312074/pexels-photo-6312074.jpeg?auto=compress&cs=tinysrgb&h=350", "Balkon": "https://images.pexels.com/photos/35338364/pexels-photo-35338364.jpeg?auto=compress&cs=tinysrgb&h=350", "Kamin": "https://images.pexels.com/photos/24829749/pexels-photo-24829749.jpeg?auto=compress&cs=tinysrgb&h=350", "Briefkasten": "https://images.pexels.com/photos/10303890/pexels-photo-10303890.jpeg?auto=compress&cs=tinysrgb&h=350", "Zaun": "https://images.pexels.com/photos/19360554/pexels-photo-19360554.jpeg?auto=compress&cs=tinysrgb&h=350", "Wohnung": "https://images.pexels.com/photos/36751703/pexels-photo-36751703.png?auto=compress&cs=tinysrgb&h=350", "Garage": "https://images.pexels.com/photos/38160377/pexels-photo-38160377.jpeg?auto=compress&cs=tinysrgb&h=350", "Mauer": "https://images.pexels.com/photos/14776805/pexels-photo-14776805.jpeg?auto=compress&cs=tinysrgb&h=350", "Hütte": "https://images.pexels.com/photos/11539579/pexels-photo-11539579.jpeg?auto=compress&cs=tinysrgb&h=350", "Leiter": "https://images.pexels.com/photos/14408187/pexels-photo-14408187.jpeg?auto=compress&cs=tinysrgb&h=350", "Dach": "https://images.pexels.com/photos/5591711/pexels-photo-5591711.jpeg?auto=compress&cs=tinysrgb&h=350", "Wohnzimmer": "https://images.pexels.com/photos/32791637/pexels-photo-32791637.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlafzimmer": "https://images.pexels.com/photos/35229098/pexels-photo-35229098.jpeg?auto=compress&cs=tinysrgb&h=350", "Badezimmer": "https://images.pexels.com/photos/20276493/pexels-photo-20276493.jpeg?auto=compress&cs=tinysrgb&h=350", "Tor": "https://images.pexels.com/photos/27404658/pexels-photo-27404658.jpeg?auto=compress&cs=tinysrgb&h=350", "Schloss": "https://images.pexels.com/photos/17906099/pexels-photo-17906099.jpeg?auto=compress&cs=tinysrgb&h=350", "Tür": "https://images.pexels.com/photos/8646429/pexels-photo-8646429.jpeg?auto=compress&cs=tinysrgb&h=350", "Fenster": "https://images.pexels.com/photos/11593574/pexels-photo-11593574.jpeg?auto=compress&cs=tinysrgb&h=350", "Treppe": "https://images.pexels.com/photos/19213466/pexels-photo-19213466.jpeg?auto=compress&cs=tinysrgb&h=350", "Küche": "https://images.pexels.com/photos/33314763/pexels-photo-33314763.png?auto=compress&cs=tinysrgb&h=350", "Toilette": "https://images.pexels.com/photos/27924620/pexels-photo-27924620.jpeg?auto=compress&cs=tinysrgb&h=350", "Haus": "https://images.pexels.com/photos/10811220/pexels-photo-10811220.png?auto=compress&cs=tinysrgb&h=350", "Garten": "https://images.pexels.com/photos/33320891/pexels-photo-33320891.jpeg?auto=compress&cs=tinysrgb&h=350", "Brücke": "https://images.pexels.com/photos/14207234/pexels-photo-14207234.jpeg?auto=compress&cs=tinysrgb&h=350", "Halle": "https://images.pexels.com/photos/19394103/pexels-photo-19394103.jpeg?auto=compress&cs=tinysrgb&h=350", "Matte": "https://images.pexels.com/photos/6916301/pexels-photo-6916301.jpeg?auto=compress&cs=tinysrgb&h=350", "Schule": "https://images.pexels.com/photos/8500353/pexels-photo-8500353.jpeg?auto=compress&cs=tinysrgb&h=350", "Bank": "https://images.pexels.com/photos/14597322/pexels-photo-14597322.jpeg?auto=compress&cs=tinysrgb&h=350", "Rock": "https://images.pexels.com/photos/9322333/pexels-photo-9322333.jpeg?auto=compress&cs=tinysrgb&h=350", "Schal": "https://images.pexels.com/photos/9033324/pexels-photo-9033324.jpeg?auto=compress&cs=tinysrgb&h=350", "Pullover": "https://images.pexels.com/photos/18957807/pexels-photo-18957807.jpeg?auto=compress&cs=tinysrgb&h=350", "Schuh": "https://images.pexels.com/photos/15557045/pexels-photo-15557045.jpeg?auto=compress&cs=tinysrgb&h=350", "Hose": "https://images.pexels.com/photos/18533668/pexels-photo-18533668.jpeg?auto=compress&cs=tinysrgb&h=350", "Jacke": "https://images.pexels.com/photos/4172099/pexels-photo-4172099.jpeg?auto=compress&cs=tinysrgb&h=350", "Mütze": "https://images.pexels.com/photos/35525638/pexels-photo-35525638.jpeg?auto=compress&cs=tinysrgb&h=350", "Socke": "https://images.pexels.com/photos/10557895/pexels-photo-10557895.jpeg?auto=compress&cs=tinysrgb&h=350", "Tasche": "https://images.pexels.com/photos/27046143/pexels-photo-27046143.jpeg?auto=compress&cs=tinysrgb&h=350", "Anzug": "https://images.pexels.com/photos/3613388/pexels-photo-3613388.jpeg?auto=compress&cs=tinysrgb&h=350", "Reißverschluss": "https://images.pexels.com/photos/13392723/pexels-photo-13392723.jpeg?auto=compress&cs=tinysrgb&h=350", "Strumpfhose": "https://images.pexels.com/photos/14844499/pexels-photo-14844499.jpeg?auto=compress&cs=tinysrgb&h=350", "Stirnband": "https://images.pexels.com/photos/31765999/pexels-photo-31765999.jpeg?auto=compress&cs=tinysrgb&h=350", "Regenschirm": "https://images.pexels.com/photos/39200940/pexels-photo-39200940.jpeg?auto=compress&cs=tinysrgb&h=350", "Auge": "https://images.pexels.com/photos/38226818/pexels-photo-38226818.jpeg?auto=compress&cs=tinysrgb&h=350", "Bart": "https://images.pexels.com/photos/4307710/pexels-photo-4307710.jpeg?auto=compress&cs=tinysrgb&h=350", "Wiese": "https://images.pexels.com/photos/17827022/pexels-photo-17827022.jpeg?auto=compress&cs=tinysrgb&h=350", "Fluss": "https://images.pexels.com/photos/10102909/pexels-photo-10102909.jpeg?auto=compress&cs=tinysrgb&h=350", "Nebel": "https://images.pexels.com/photos/27362130/pexels-photo-27362130.jpeg?auto=compress&cs=tinysrgb&h=350", "Wüste": "https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfütze": "https://images.pexels.com/photos/12348966/pexels-photo-12348966.jpeg?auto=compress&cs=tinysrgb&h=350", "Gras": "https://images.pexels.com/photos/12079623/pexels-photo-12079623.jpeg?auto=compress&cs=tinysrgb&h=350", "Straße": "https://images.pexels.com/photos/18766722/pexels-photo-18766722.jpeg?auto=compress&cs=tinysrgb&h=350", "Markt": "https://images.pexels.com/photos/12221676/pexels-photo-12221676.jpeg?auto=compress&cs=tinysrgb&h=350", "Weg": "https://images.pexels.com/photos/25185107/pexels-photo-25185107.jpeg?auto=compress&cs=tinysrgb&h=350", "Rakete": "https://images.pexels.com/photos/41005/rocket-launch-rocket-take-off-soyuz-41005.jpeg?auto=compress&cs=tinysrgb&h=350", "Kutsche": "https://images.pexels.com/photos/16148127/pexels-photo-16148127.jpeg?auto=compress&cs=tinysrgb&h=350", "Schild": "https://images.pexels.com/photos/31078928/pexels-photo-31078928.jpeg?auto=compress&cs=tinysrgb&h=350", "Boot": "https://images.pexels.com/photos/31051560/pexels-photo-31051560.jpeg?auto=compress&cs=tinysrgb&h=350", "Bleistift": "https://images.pexels.com/photos/18889468/pexels-photo-18889468.jpeg?auto=compress&cs=tinysrgb&h=350", "Karte": "https://images.pexels.com/photos/7565486/pexels-photo-7565486.jpeg?auto=compress&cs=tinysrgb&h=350", "Handy": "https://images.pexels.com/photos/36680544/pexels-photo-36680544.jpeg?auto=compress&cs=tinysrgb&h=350", "Koch": "https://images.pexels.com/photos/6050297/pexels-photo-6050297.jpeg?auto=compress&cs=tinysrgb&h=350", "Geige": "https://images.pexels.com/photos/35589491/pexels-photo-35589491.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlüssel": "https://images.pexels.com/photos/20345064/pexels-photo-20345064.jpeg?auto=compress&cs=tinysrgb&h=350", "Foto": "https://images.pexels.com/photos/8266758/pexels-photo-8266758.jpeg?auto=compress&cs=tinysrgb&h=350", "Hut": "https://images.pexels.com/photos/13580693/pexels-photo-13580693.jpeg?auto=compress&cs=tinysrgb&h=350", "Handschuh": "https://images.pexels.com/photos/9019050/pexels-photo-9019050.jpeg?auto=compress&cs=tinysrgb&h=350", "Trikot": "https://images.pexels.com/photos/38042402/pexels-photo-38042402.jpeg?auto=compress&cs=tinysrgb&h=350", "Knospe": "https://images.pexels.com/photos/33106605/pexels-photo-33106605.jpeg?auto=compress&cs=tinysrgb&h=350", "Rathaus": "https://images.pexels.com/photos/37670536/pexels-photo-37670536.jpeg?auto=compress&cs=tinysrgb&h=350", "Kamera": "https://images.pexels.com/photos/9660955/pexels-photo-9660955.jpeg?auto=compress&cs=tinysrgb&h=350", "Würfel": "https://images.pexels.com/photos/7025165/pexels-photo-7025165.jpeg?auto=compress&cs=tinysrgb&h=350", "Geschenk": "https://images.pexels.com/photos/3631685/pexels-photo-3631685.jpeg?auto=compress&cs=tinysrgb&h=350", "Mantel": "https://images.pexels.com/photos/14800089/pexels-photo-14800089.jpeg?auto=compress&cs=tinysrgb&h=350", "Stiefel": "https://images.pexels.com/photos/27174561/pexels-photo-27174561.jpeg?auto=compress&cs=tinysrgb&h=350", "Bluse": "https://images.pexels.com/photos/15074990/pexels-photo-15074990.jpeg?auto=compress&cs=tinysrgb&h=350", "Krawatte": "https://images.pexels.com/photos/35462560/pexels-photo-35462560.jpeg?auto=compress&cs=tinysrgb&h=350", "Weste": "https://images.pexels.com/photos/27777542/pexels-photo-27777542.jpeg?auto=compress&cs=tinysrgb&h=350", "Sandale": "https://images.pexels.com/photos/27876443/pexels-photo-27876443.png?auto=compress&cs=tinysrgb&h=350", "Schürze": "https://images.pexels.com/photos/4350055/pexels-photo-4350055.jpeg?auto=compress&cs=tinysrgb&h=350", "Kappe": "https://images.pexels.com/photos/18434487/pexels-photo-18434487.jpeg?auto=compress&cs=tinysrgb&h=350", "Kostüm": "https://images.pexels.com/photos/31052093/pexels-photo-31052093.jpeg?auto=compress&cs=tinysrgb&h=350", "T-Shirt": "https://images.pexels.com/photos/2537658/pexels-photo-2537658.jpeg?auto=compress&cs=tinysrgb&h=350", "Brille": "https://images.pexels.com/photos/36310717/pexels-photo-36310717.jpeg?auto=compress&cs=tinysrgb&h=350", "Rucksack": "https://images.pexels.com/photos/20094394/pexels-photo-20094394.jpeg?auto=compress&cs=tinysrgb&h=350", "Schultasche": "https://images.pexels.com/photos/4887256/pexels-photo-4887256.jpeg?auto=compress&cs=tinysrgb&h=350", "Koffer": "https://images.pexels.com/photos/29936876/pexels-photo-29936876.jpeg?auto=compress&cs=tinysrgb&h=350", "Brieftasche": "https://images.pexels.com/photos/36343446/pexels-photo-36343446.jpeg?auto=compress&cs=tinysrgb&h=350", "Nase": "https://images.pexels.com/photos/7460707/pexels-photo-7460707.jpeg?auto=compress&cs=tinysrgb&h=350", "Hand": "https://images.pexels.com/photos/984438/pexels-photo-984438.jpeg?auto=compress&cs=tinysrgb&h=350", "Fuß": "https://images.pexels.com/photos/2998999/pexels-photo-2998999.jpeg?auto=compress&cs=tinysrgb&h=350", "Zahn": "https://images.pexels.com/photos/7195444/pexels-photo-7195444.jpeg?auto=compress&cs=tinysrgb&h=350", "Haar": "https://images.pexels.com/photos/9669217/pexels-photo-9669217.jpeg?auto=compress&cs=tinysrgb&h=350", "Knie": "https://images.pexels.com/photos/20860595/pexels-photo-20860595.jpeg?auto=compress&cs=tinysrgb&h=350", "Herz": "https://images.pexels.com/photos/11118148/pexels-photo-11118148.jpeg?auto=compress&cs=tinysrgb&h=350", "Baum": "https://images.pexels.com/photos/16973772/pexels-photo-16973772.jpeg?auto=compress&cs=tinysrgb&h=350", "Mond": "https://images.pexels.com/photos/28284726/pexels-photo-28284726.jpeg?auto=compress&cs=tinysrgb&h=350", "Berg": "https://images.pexels.com/photos/19168467/pexels-photo-19168467.jpeg?auto=compress&cs=tinysrgb&h=350", "Wald": "https://images.pexels.com/photos/28123754/pexels-photo-28123754.jpeg?auto=compress&cs=tinysrgb&h=350", "Sonne": "https://images.pexels.com/photos/15644350/pexels-photo-15644350.jpeg?auto=compress&cs=tinysrgb&h=350", "Blume": "https://images.pexels.com/photos/33106607/pexels-photo-33106607.jpeg?auto=compress&cs=tinysrgb&h=350", "Wolke": "https://images.pexels.com/photos/9940016/pexels-photo-9940016.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnee": "https://images.pexels.com/photos/29826612/pexels-photo-29826612.jpeg?auto=compress&cs=tinysrgb&h=350", "Regen": "https://images.pexels.com/photos/1529360/pexels-photo-1529360.jpeg?auto=compress&cs=tinysrgb&h=350", "Blitz": "https://images.pexels.com/photos/37004050/pexels-photo-37004050.jpeg?auto=compress&cs=tinysrgb&h=350", "Sturm": "https://images.pexels.com/photos/2419009/pexels-photo-2419009.jpeg?auto=compress&cs=tinysrgb&h=350", "Hügel": "https://images.pexels.com/photos/13429380/pexels-photo-13429380.jpeg?auto=compress&cs=tinysrgb&h=350", "Strand": "https://images.pexels.com/photos/15321000/pexels-photo-15321000.jpeg?auto=compress&cs=tinysrgb&h=350", "Felsen": "https://images.pexels.com/photos/4402830/pexels-photo-4402830.jpeg?auto=compress&cs=tinysrgb&h=350", "Bach": "https://images.pexels.com/photos/18672110/pexels-photo-18672110.jpeg?auto=compress&cs=tinysrgb&h=350", "Vulkan": "https://images.pexels.com/photos/13337517/pexels-photo-13337517.jpeg?auto=compress&cs=tinysrgb&h=350", "Planet": "https://images.pexels.com/photos/9193626/pexels-photo-9193626.jpeg?auto=compress&cs=tinysrgb&h=350", "Regenbogen": "https://images.pexels.com/photos/5984921/pexels-photo-5984921.jpeg?auto=compress&cs=tinysrgb&h=350", "Pflanze": "https://images.pexels.com/photos/18620049/pexels-photo-18620049.jpeg?auto=compress&cs=tinysrgb&h=350", "Wurzel": "https://images.pexels.com/photos/10521305/pexels-photo-10521305.jpeg?auto=compress&cs=tinysrgb&h=350", "Welle": "https://images.pexels.com/photos/4603451/pexels-photo-4603451.jpeg?auto=compress&cs=tinysrgb&h=350", "Höhle": "https://images.pexels.com/photos/6870966/pexels-photo-6870966.jpeg?auto=compress&cs=tinysrgb&h=350", "Muschel": "https://images.pexels.com/photos/8032476/pexels-photo-8032476.jpeg?auto=compress&cs=tinysrgb&h=350", "Feder": "https://images.pexels.com/photos/30901128/pexels-photo-30901128.jpeg?auto=compress&cs=tinysrgb&h=350", "Blatt": "https://images.pexels.com/photos/17914586/pexels-photo-17914586.jpeg?auto=compress&cs=tinysrgb&h=350", "Feuer": "https://images.pexels.com/photos/11716838/pexels-photo-11716838.jpeg?auto=compress&cs=tinysrgb&h=350", "Tal": "https://images.pexels.com/photos/5253594/pexels-photo-5253594.jpeg?auto=compress&cs=tinysrgb&h=350", "Feld": "https://images.pexels.com/photos/5555455/pexels-photo-5555455.jpeg?auto=compress&cs=tinysrgb&h=350", "Ufer": "https://images.pexels.com/photos/6199594/pexels-photo-6199594.jpeg?auto=compress&cs=tinysrgb&h=350", "Meer": "https://images.pexels.com/photos/32267455/pexels-photo-32267455.jpeg?auto=compress&cs=tinysrgb&h=350", "Insel": "https://images.pexels.com/photos/33974103/pexels-photo-33974103.jpeg?auto=compress&cs=tinysrgb&h=350", "Bus": "https://images.pexels.com/photos/3829175/pexels-photo-3829175.jpeg?auto=compress&cs=tinysrgb&h=350", "Zug": "https://images.pexels.com/photos/5059248/pexels-photo-5059248.jpeg?auto=compress&cs=tinysrgb&h=350", "Park": "https://images.pexels.com/photos/20728288/pexels-photo-20728288.jpeg?auto=compress&cs=tinysrgb&h=350", "Bahnhof": "https://images.pexels.com/photos/34540121/pexels-photo-34540121.jpeg?auto=compress&cs=tinysrgb&h=350", "Ampel": "https://images.pexels.com/photos/30156070/pexels-photo-30156070.jpeg?auto=compress&cs=tinysrgb&h=350", "Stadt": "https://images.pexels.com/photos/10992816/pexels-photo-10992816.jpeg?auto=compress&cs=tinysrgb&h=350", "Dorf": "https://images.pexels.com/photos/31911058/pexels-photo-31911058.jpeg?auto=compress&cs=tinysrgb&h=350", "Hafen": "https://images.pexels.com/photos/32105799/pexels-photo-32105799.jpeg?auto=compress&cs=tinysrgb&h=350", "Turm": "https://images.pexels.com/photos/37021730/pexels-photo-37021730.jpeg?auto=compress&cs=tinysrgb&h=350", "Laden": "https://images.pexels.com/photos/5987826/pexels-photo-5987826.jpeg?auto=compress&cs=tinysrgb&h=350", "Platz": "https://images.pexels.com/photos/36878676/pexels-photo-36878676.jpeg?auto=compress&cs=tinysrgb&h=350", "Lastwagen": "https://images.pexels.com/photos/37186960/pexels-photo-37186960.jpeg?auto=compress&cs=tinysrgb&h=350", "Hubschrauber": "https://images.pexels.com/photos/36413454/pexels-photo-36413454.jpeg?auto=compress&cs=tinysrgb&h=350", "Krankenwagen": "https://images.pexels.com/photos/28123708/pexels-photo-28123708.jpeg?auto=compress&cs=tinysrgb&h=350", "Traktor": "https://images.pexels.com/photos/35637717/pexels-photo-35637717.jpeg?auto=compress&cs=tinysrgb&h=350", "Reifen": "https://images.pexels.com/photos/17623850/pexels-photo-17623850.jpeg?auto=compress&cs=tinysrgb&h=350", "Flughafen": "https://images.pexels.com/photos/3140204/pexels-photo-3140204.jpeg?auto=compress&cs=tinysrgb&h=350", "Kirche": "https://images.pexels.com/photos/27275458/pexels-photo-27275458.jpeg?auto=compress&cs=tinysrgb&h=350", "Bäckerei": "https://images.pexels.com/photos/20602641/pexels-photo-20602641.jpeg?auto=compress&cs=tinysrgb&h=350", "Bibliothek": "https://images.pexels.com/photos/8199613/pexels-photo-8199613.jpeg?auto=compress&cs=tinysrgb&h=350", "Tankstelle": "https://images.pexels.com/photos/33802843/pexels-photo-33802843.jpeg?auto=compress&cs=tinysrgb&h=350", "Haltestelle": "https://images.pexels.com/photos/20037923/pexels-photo-20037923.jpeg?auto=compress&cs=tinysrgb&h=350", "U-Bahn": "https://images.pexels.com/photos/31028372/pexels-photo-31028372.jpeg?auto=compress&cs=tinysrgb&h=350", "Straßenbahn": "https://images.pexels.com/photos/16298602/pexels-photo-16298602.jpeg?auto=compress&cs=tinysrgb&h=350", "Krankenhaus": "https://images.pexels.com/photos/6473188/pexels-photo-6473188.jpeg?auto=compress&cs=tinysrgb&h=350", "Museum": "https://images.pexels.com/photos/24742679/pexels-photo-24742679.jpeg?auto=compress&cs=tinysrgb&h=350", "Kino": "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&h=350", "Theater": "https://images.pexels.com/photos/20600733/pexels-photo-20600733.jpeg?auto=compress&cs=tinysrgb&h=350", "Hotel": "https://images.pexels.com/photos/33791950/pexels-photo-33791950.jpeg?auto=compress&cs=tinysrgb&h=350", "Restaurant": "https://images.pexels.com/photos/33314766/pexels-photo-33314766.png?auto=compress&cs=tinysrgb&h=350", "Taxi": "https://images.pexels.com/photos/6635777/pexels-photo-6635777.jpeg?auto=compress&cs=tinysrgb&h=350", "Motorrad": "https://images.pexels.com/photos/20296343/pexels-photo-20296343.jpeg?auto=compress&cs=tinysrgb&h=350", "Lenkrad": "https://images.pexels.com/photos/18716491/pexels-photo-18716491.jpeg?auto=compress&cs=tinysrgb&h=350", "Auto": "https://images.pexels.com/photos/18268039/pexels-photo-18268039.jpeg?auto=compress&cs=tinysrgb&h=350", "Fahrrad": "https://images.pexels.com/photos/20728294/pexels-photo-20728294.jpeg?auto=compress&cs=tinysrgb&h=350", "Schiff": "https://images.pexels.com/photos/33333666/pexels-photo-33333666.jpeg?auto=compress&cs=tinysrgb&h=350", "Flugzeug": "https://images.pexels.com/photos/37589299/pexels-photo-37589299.png?auto=compress&cs=tinysrgb&h=350", "Stift": "https://images.pexels.com/photos/16282318/pexels-photo-16282318.jpeg?auto=compress&cs=tinysrgb&h=350", "Buch": "https://images.pexels.com/photos/9649655/pexels-photo-9649655.jpeg?auto=compress&cs=tinysrgb&h=350", "Heft": "https://images.pexels.com/photos/6368838/pexels-photo-6368838.jpeg?auto=compress&cs=tinysrgb&h=350", "Tafel": "https://images.pexels.com/photos/4255727/pexels-photo-4255727.jpeg?auto=compress&cs=tinysrgb&h=350", "Schere": "https://images.pexels.com/photos/7280632/pexels-photo-7280632.jpeg?auto=compress&cs=tinysrgb&h=350", "Filzstift": "https://images.pexels.com/photos/1152666/pexels-photo-1152666.jpeg?auto=compress&cs=tinysrgb&h=350", "Ordner": "https://images.pexels.com/photos/33686677/pexels-photo-33686677.jpeg?auto=compress&cs=tinysrgb&h=350", "Pinsel": "https://images.pexels.com/photos/2303797/pexels-photo-2303797.jpeg?auto=compress&cs=tinysrgb&h=350", "Lineal": "https://images.pexels.com/photos/13579580/pexels-photo-13579580.jpeg?auto=compress&cs=tinysrgb&h=350", "Wörterbuch": "https://images.pexels.com/photos/29242209/pexels-photo-29242209.jpeg?auto=compress&cs=tinysrgb&h=350", "Klassenzimmer": "https://images.pexels.com/photos/6602623/pexels-photo-6602623.jpeg?auto=compress&cs=tinysrgb&h=350", "Papier": "https://images.pexels.com/photos/7431661/pexels-photo-7431661.jpeg?auto=compress&cs=tinysrgb&h=350", "Computer": "https://images.pexels.com/photos/20487289/pexels-photo-20487289.jpeg?auto=compress&cs=tinysrgb&h=350", "Tablet": "https://images.pexels.com/photos/18205642/pexels-photo-18205642.jpeg?auto=compress&cs=tinysrgb&h=350", "Tastatur": "https://images.pexels.com/photos/20488625/pexels-photo-20488625.jpeg?auto=compress&cs=tinysrgb&h=350", "Glühbirne": "https://images.pexels.com/photos/577513/pexels-photo-577513.jpeg?auto=compress&cs=tinysrgb&h=350", "Kabel": "https://images.pexels.com/photos/27363017/pexels-photo-27363017.jpeg?auto=compress&cs=tinysrgb&h=350", "Mikrofon": "https://images.pexels.com/photos/164829/pexels-photo-164829.jpeg?auto=compress&cs=tinysrgb&h=350", "Ladegerät": "https://images.pexels.com/photos/4097204/pexels-photo-4097204.jpeg?auto=compress&cs=tinysrgb&h=350", "Stecker": "https://images.pexels.com/photos/4097206/pexels-photo-4097206.jpeg?auto=compress&cs=tinysrgb&h=350", "Schalter": "https://images.pexels.com/photos/11584992/pexels-photo-11584992.jpeg?auto=compress&cs=tinysrgb&h=350", "Arzt": "https://images.pexels.com/photos/6762869/pexels-photo-6762869.jpeg?auto=compress&cs=tinysrgb&h=350", "Bäcker": "https://images.pexels.com/photos/32812395/pexels-photo-32812395.jpeg?auto=compress&cs=tinysrgb&h=350", "Polizist": "https://images.pexels.com/photos/27137059/pexels-photo-27137059.jpeg?auto=compress&cs=tinysrgb&h=350", "Feuerwehrmann": "https://images.pexels.com/photos/20609577/pexels-photo-20609577.jpeg?auto=compress&cs=tinysrgb&h=350", "Bauer": "https://images.pexels.com/photos/28593639/pexels-photo-28593639.jpeg?auto=compress&cs=tinysrgb&h=350", "König": "https://images.pexels.com/photos/34745538/pexels-photo-34745538.jpeg?auto=compress&cs=tinysrgb&h=350", "Prinz": "https://images.pexels.com/photos/24770171/pexels-photo-24770171.jpeg?auto=compress&cs=tinysrgb&h=350", "Königin": "https://images.pexels.com/photos/33282329/pexels-photo-33282329.jpeg?auto=compress&cs=tinysrgb&h=350", "Prinzessin": "https://images.pexels.com/photos/1486816/pexels-photo-1486816.jpeg?auto=compress&cs=tinysrgb&h=350", "Hexe": "https://images.pexels.com/photos/34256994/pexels-photo-34256994.jpeg?auto=compress&cs=tinysrgb&h=350", "Fee": "https://images.pexels.com/photos/12548665/pexels-photo-12548665.jpeg?auto=compress&cs=tinysrgb&h=350", "Baby": "https://images.pexels.com/photos/12442773/pexels-photo-12442773.jpeg?auto=compress&cs=tinysrgb&h=350", "Krankenschwester": "https://images.pexels.com/photos/32115898/pexels-photo-32115898.jpeg?auto=compress&cs=tinysrgb&h=350", "Ball": "https://images.pexels.com/photos/31687772/pexels-photo-31687772.png?auto=compress&cs=tinysrgb&h=350", "Spielzeug": "https://images.pexels.com/photos/31558264/pexels-photo-31558264.jpeg?auto=compress&cs=tinysrgb&h=350", "Puppe": "https://images.pexels.com/photos/207923/pexels-photo-207923.jpeg?auto=compress&cs=tinysrgb&h=350", "Gitarre": "https://images.pexels.com/photos/35132754/pexels-photo-35132754.jpeg?auto=compress&cs=tinysrgb&h=350", "Fußball": "https://images.pexels.com/photos/28222529/pexels-photo-28222529.jpeg?auto=compress&cs=tinysrgb&h=350", "Schläger": "https://images.pexels.com/photos/13789945/pexels-photo-13789945.jpeg?auto=compress&cs=tinysrgb&h=350", "Rutsche": "https://images.pexels.com/photos/12586010/pexels-photo-12586010.jpeg?auto=compress&cs=tinysrgb&h=350", "Kette": "https://images.pexels.com/photos/21235148/pexels-photo-21235148.jpeg?auto=compress&cs=tinysrgb&h=350", "Perle": "https://images.pexels.com/photos/36854158/pexels-photo-36854158.jpeg?auto=compress&cs=tinysrgb&h=350", "Trommel": "https://images.pexels.com/photos/9463074/pexels-photo-9463074.jpeg?auto=compress&cs=tinysrgb&h=350", "Flöte": "https://images.pexels.com/photos/8191522/pexels-photo-8191522.jpeg?auto=compress&cs=tinysrgb&h=350", "Schaukel": "https://images.pexels.com/photos/908970/pexels-photo-908970.jpeg?auto=compress&cs=tinysrgb&h=350", "Karussell": "https://images.pexels.com/photos/30358566/pexels-photo-30358566.jpeg?auto=compress&cs=tinysrgb&h=350", "Puzzle": "https://images.pexels.com/photos/9227507/pexels-photo-9227507.jpeg?auto=compress&cs=tinysrgb&h=350", "Luftballon": "https://images.pexels.com/photos/796606/pexels-photo-796606.jpeg?auto=compress&cs=tinysrgb&h=350", "Hammer": "https://images.pexels.com/photos/31072226/pexels-photo-31072226.jpeg?auto=compress&cs=tinysrgb&h=350", "Schraubenzieher": "https://images.pexels.com/photos/914913/pexels-photo-914913.jpeg?auto=compress&cs=tinysrgb&h=350", "Bilderrahmen": "https://images.pexels.com/photos/15585620/pexels-photo-15585620.png?auto=compress&cs=tinysrgb&h=350", "Faden": "https://images.pexels.com/photos/16514723/pexels-photo-16514723.jpeg?auto=compress&cs=tinysrgb&h=350", "Nadel": "https://images.pexels.com/photos/20782845/pexels-photo-20782845.jpeg?auto=compress&cs=tinysrgb&h=350", "Landkarte": "https://images.pexels.com/photos/7634201/pexels-photo-7634201.jpeg?auto=compress&cs=tinysrgb&h=350", "Werkzeug": "https://images.pexels.com/photos/909256/pexels-photo-909256.jpeg?auto=compress&cs=tinysrgb&h=350", "Seil": "https://images.pexels.com/photos/439223/pexels-photo-439223.jpeg?auto=compress&cs=tinysrgb&h=350", "Zelt": "https://images.pexels.com/photos/31861359/pexels-photo-31861359.jpeg?auto=compress&cs=tinysrgb&h=350", "Paket": "https://images.pexels.com/photos/11356987/pexels-photo-11356987.jpeg?auto=compress&cs=tinysrgb&h=350", "Gemälde": "https://images.pexels.com/photos/4588842/pexels-photo-4588842.jpeg?auto=compress&cs=tinysrgb&h=350", "Mann": "https://images.pexels.com/photos/4437916/pexels-photo-4437916.jpeg?auto=compress&cs=tinysrgb&h=350", "Frau": "https://images.pexels.com/photos/3791554/pexels-photo-3791554.jpeg?auto=compress&cs=tinysrgb&h=350", "Geld": "https://images.pexels.com/photos/15633962/pexels-photo-15633962.jpeg?auto=compress&cs=tinysrgb&h=350", "Mädchen": "https://images.pexels.com/photos/27467920/pexels-photo-27467920.jpeg?auto=compress&cs=tinysrgb&h=350", "Essen": "https://images.pexels.com/photos/34156954/pexels-photo-34156954.jpeg?auto=compress&cs=tinysrgb&h=350", "Junge": "https://images.pexels.com/photos/2524326/pexels-photo-2524326.jpeg?auto=compress&cs=tinysrgb&h=350", "Familie": "https://images.pexels.com/photos/5944985/pexels-photo-5944985.jpeg?auto=compress&cs=tinysrgb&h=350", "Kind": "https://images.pexels.com/photos/3661288/pexels-photo-3661288.jpeg?auto=compress&cs=tinysrgb&h=350", "Polizei": "https://images.pexels.com/photos/13268079/pexels-photo-13268079.png?auto=compress&cs=tinysrgb&h=350", "Schatz": "https://images.pexels.com/photos/7367861/pexels-photo-7367861.jpeg?auto=compress&cs=tinysrgb&h=350", "Wasser": "https://images.pexels.com/photos/5421109/pexels-photo-5421109.jpeg?auto=compress&cs=tinysrgb&h=350", "Gesicht": "https://images.pexels.com/photos/3979997/pexels-photo-3979997.jpeg?auto=compress&cs=tinysrgb&h=350", "Telefon": "https://images.pexels.com/photos/33926374/pexels-photo-33926374.jpeg?auto=compress&cs=tinysrgb&h=350", "Dollar": "https://images.pexels.com/photos/6468225/pexels-photo-6468225.jpeg?auto=compress&cs=tinysrgb&h=350", "Büro": "https://images.pexels.com/photos/36631701/pexels-photo-36631701.jpeg?auto=compress&cs=tinysrgb&h=350", "Doktor": "https://images.pexels.com/photos/6762869/pexels-photo-6762869.jpeg?auto=compress&cs=tinysrgb&h=350", "Kaffee": "https://images.pexels.com/photos/36879948/pexels-photo-36879948.jpeg?auto=compress&cs=tinysrgb&h=350", "Party": "https://images.pexels.com/photos/5716599/pexels-photo-5716599.jpeg?auto=compress&cs=tinysrgb&h=350", "Himmel": "https://images.pexels.com/photos/38459847/pexels-photo-38459847.jpeg?auto=compress&cs=tinysrgb&h=350", "Erde": "https://images.pexels.com/photos/355935/pexels-photo-355935.jpeg?auto=compress&cs=tinysrgb&h=350", "Mund": "https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&h=350", "Geschäft": "https://images.pexels.com/photos/31763620/pexels-photo-31763620.jpeg?auto=compress&cs=tinysrgb&h=350", "Bild": "https://images.pexels.com/photos/11363300/pexels-photo-11363300.jpeg?auto=compress&cs=tinysrgb&h=350", "Finger": "https://images.pexels.com/photos/9486678/pexels-photo-9486678.jpeg?auto=compress&cs=tinysrgb&h=350", "Hochzeit": "https://images.pexels.com/photos/7777910/pexels-photo-7777910.jpeg?auto=compress&cs=tinysrgb&h=350", "Brief": "https://images.pexels.com/photos/37947882/pexels-photo-37947882.jpeg?auto=compress&cs=tinysrgb&h=350", "Unfall": "https://images.pexels.com/photos/29271763/pexels-photo-29271763.jpeg?auto=compress&cs=tinysrgb&h=350", "Rücken": "https://images.pexels.com/photos/7298429/pexels-photo-7298429.jpeg?auto=compress&cs=tinysrgb&h=350", "Geburtstag": "https://images.pexels.com/photos/30218071/pexels-photo-30218071.jpeg?auto=compress&cs=tinysrgb&h=350", "Gold": "https://images.pexels.com/photos/8442318/pexels-photo-8442318.jpeg?auto=compress&cs=tinysrgb&h=350", "Wein": "https://images.pexels.com/photos/14465764/pexels-photo-14465764.jpeg?auto=compress&cs=tinysrgb&h=350", "Gebäude": "https://images.pexels.com/photos/16901852/pexels-photo-16901852.jpeg?auto=compress&cs=tinysrgb&h=350", "Kleid": "https://images.pexels.com/photos/16427119/pexels-photo-16427119.jpeg?auto=compress&cs=tinysrgb&h=350", "Ring": "https://images.pexels.com/photos/7093179/pexels-photo-7093179.jpeg?auto=compress&cs=tinysrgb&h=350", "Falle": "https://images.pexels.com/photos/633881/mouse-trap-cheese-device-trap-633881.jpeg?auto=compress&cs=tinysrgb&h=350", "Zeitung": "https://images.pexels.com/photos/29846183/pexels-photo-29846183.jpeg?auto=compress&cs=tinysrgb&h=350", "Loch": "https://images.pexels.com/photos/36617363/pexels-photo-36617363.jpeg?auto=compress&cs=tinysrgb&h=350", "Bein": "https://images.pexels.com/photos/9486767/pexels-photo-9486767.jpeg?auto=compress&cs=tinysrgb&h=350", "Frühstück": "https://images.pexels.com/photos/35047345/pexels-photo-35047345.jpeg?auto=compress&cs=tinysrgb&h=350", "Gehirn": "https://images.pexels.com/photos/15410078/pexels-photo-15410078.jpeg?auto=compress&cs=tinysrgb&h=350", "Rose": "https://images.pexels.com/photos/38055799/pexels-photo-38055799.jpeg?auto=compress&cs=tinysrgb&h=350", "Lehrer": "https://images.pexels.com/photos/18870255/pexels-photo-18870255.jpeg?auto=compress&cs=tinysrgb&h=350", "Stein": "https://images.pexels.com/photos/29554915/pexels-photo-29554915.jpeg?auto=compress&cs=tinysrgb&h=350", "Bad": "https://images.pexels.com/photos/6957081/pexels-photo-6957081.jpeg?auto=compress&cs=tinysrgb&h=350", "Labor": "https://images.pexels.com/photos/8533087/pexels-photo-8533087.jpeg?auto=compress&cs=tinysrgb&h=350", "Soldat": "https://images.pexels.com/photos/28892014/pexels-photo-28892014.jpeg?auto=compress&cs=tinysrgb&h=350", "Gang": "https://images.pexels.com/photos/10792354/pexels-photo-10792354.jpeg?auto=compress&cs=tinysrgb&h=350", "Radio": "https://images.pexels.com/photos/5161816/pexels-photo-5161816.jpeg?auto=compress&cs=tinysrgb&h=350", "Fass": "https://images.pexels.com/photos/19866381/pexels-photo-19866381.jpeg?auto=compress&cs=tinysrgb&h=350", "Kuss": "https://images.pexels.com/photos/4541714/pexels-photo-4541714.jpeg?auto=compress&cs=tinysrgb&h=350", "Schatten": "https://images.pexels.com/photos/29643723/pexels-photo-29643723.jpeg?auto=compress&cs=tinysrgb&h=350", "Fahrer": "https://images.pexels.com/photos/4606350/pexels-photo-4606350.jpeg?auto=compress&cs=tinysrgb&h=350", "Schüler": "https://images.pexels.com/photos/5211447/pexels-photo-5211447.jpeg?auto=compress&cs=tinysrgb&h=350", "Kohle": "https://images.pexels.com/photos/15060448/pexels-photo-15060448.jpeg?auto=compress&cs=tinysrgb&h=350", "Tanz": "https://images.pexels.com/photos/10767087/pexels-photo-10767087.jpeg?auto=compress&cs=tinysrgb&h=350", "Bühne": "https://images.pexels.com/photos/20059728/pexels-photo-20059728.jpeg?auto=compress&cs=tinysrgb&h=350", "Motor": "https://images.pexels.com/photos/11455717/pexels-photo-11455717.jpeg?auto=compress&cs=tinysrgb&h=350", "Bauch": "https://images.pexels.com/photos/5712686/pexels-photo-5712686.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnauze": "https://images.pexels.com/photos/16290640/pexels-photo-16290640.jpeg?auto=compress&cs=tinysrgb&h=350", "Müll": "https://images.pexels.com/photos/4651148/pexels-photo-4651148.jpeg?auto=compress&cs=tinysrgb&h=350", "Hemd": "https://images.pexels.com/photos/13381986/pexels-photo-13381986.jpeg?auto=compress&cs=tinysrgb&h=350", "Zunge": "https://images.pexels.com/photos/13793552/pexels-photo-13793552.png?auto=compress&cs=tinysrgb&h=350", "Angel": "https://images.pexels.com/photos/5537698/pexels-photo-5537698.jpeg?auto=compress&cs=tinysrgb&h=350", "Sack": "https://images.pexels.com/photos/12293641/pexels-photo-12293641.jpeg?auto=compress&cs=tinysrgb&h=350", "Stoff": "https://images.pexels.com/photos/9824794/pexels-photo-9824794.jpeg?auto=compress&cs=tinysrgb&h=350", "Cent": "https://images.pexels.com/photos/4937041/pexels-photo-4937041.jpeg?auto=compress&cs=tinysrgb&h=350", "Holz": "https://images.pexels.com/photos/4148362/pexels-photo-4148362.jpeg?auto=compress&cs=tinysrgb&h=350", "Bulle": "https://images.pexels.com/photos/35844489/pexels-photo-35844489.jpeg?auto=compress&cs=tinysrgb&h=350", "Schulter": "https://images.pexels.com/photos/7304438/pexels-photo-7304438.jpeg?auto=compress&cs=tinysrgb&h=350", "Schädel": "https://images.pexels.com/photos/6502342/pexels-photo-6502342.jpeg?auto=compress&cs=tinysrgb&h=350", "Maske": "https://images.pexels.com/photos/29934052/pexels-photo-29934052.jpeg?auto=compress&cs=tinysrgb&h=350", "Patient": "https://images.pexels.com/photos/20897580/pexels-photo-20897580.jpeg?auto=compress&cs=tinysrgb&h=350", "Tasse": "https://images.pexels.com/photos/7428276/pexels-photo-7428276.jpeg?auto=compress&cs=tinysrgb&h=350", "Tunnel": "https://images.pexels.com/photos/18800112/pexels-photo-18800112.jpeg?auto=compress&cs=tinysrgb&h=350", "Ritter": "https://images.pexels.com/photos/29155446/pexels-photo-29155446.jpeg?auto=compress&cs=tinysrgb&h=350", "Farm": "https://images.pexels.com/photos/32065199/pexels-photo-32065199.jpeg?auto=compress&cs=tinysrgb&h=350", "Dusche": "https://images.pexels.com/photos/4194864/pexels-photo-4194864.jpeg?auto=compress&cs=tinysrgb&h=350", "Hirn": "https://images.pexels.com/photos/15410078/pexels-photo-15410078.jpeg?auto=compress&cs=tinysrgb&h=350", "Ratte": "https://images.pexels.com/photos/31370717/pexels-photo-31370717.jpeg?auto=compress&cs=tinysrgb&h=350", "Kreuz": "https://images.pexels.com/photos/14714923/pexels-photo-14714923.jpeg?auto=compress&cs=tinysrgb&h=350", "Lehrerin": "https://images.pexels.com/photos/7156144/pexels-photo-7156144.jpeg?auto=compress&cs=tinysrgb&h=350", "Sand": "https://images.pexels.com/photos/1478450/pexels-photo-1478450.jpeg?auto=compress&cs=tinysrgb&h=350", "Fabrik": "https://images.pexels.com/photos/28572048/pexels-photo-28572048.jpeg?auto=compress&cs=tinysrgb&h=350", "Flügel": "https://images.pexels.com/photos/4096515/pexels-photo-4096515.jpeg?auto=compress&cs=tinysrgb&h=350", "Euro": "https://images.pexels.com/photos/15965061/pexels-photo-15965061.jpeg?auto=compress&cs=tinysrgb&h=350", "Roboter": "https://images.pexels.com/photos/6019019/pexels-photo-6019019.jpeg?auto=compress&cs=tinysrgb&h=350", "Käfig": "https://images.pexels.com/photos/20224678/pexels-photo-20224678.jpeg?auto=compress&cs=tinysrgb&h=350", "Palast": "https://images.pexels.com/photos/20035566/pexels-photo-20035566.jpeg?auto=compress&cs=tinysrgb&h=350", "Rauch": "https://images.pexels.com/photos/9694695/pexels-photo-9694695.jpeg?auto=compress&cs=tinysrgb&h=350", "Haken": "https://images.pexels.com/photos/29520304/pexels-photo-29520304.jpeg?auto=compress&cs=tinysrgb&h=350", "Drachen": "https://images.pexels.com/photos/38322837/pexels-photo-38322837.jpeg?auto=compress&cs=tinysrgb&h=350", "Konzert": "https://images.pexels.com/photos/4218027/pexels-photo-4218027.jpeg?auto=compress&cs=tinysrgb&h=350", "Rad": "https://images.pexels.com/photos/32403277/pexels-photo-32403277.jpeg?auto=compress&cs=tinysrgb&h=350", "Netz": "https://images.pexels.com/photos/5511462/pexels-photo-5511462.jpeg?auto=compress&cs=tinysrgb&h=350", "Ärztin": "https://images.pexels.com/photos/7578811/pexels-photo-7578811.jpeg?auto=compress&cs=tinysrgb&h=350", "Tempel": "https://images.pexels.com/photos/17056526/pexels-photo-17056526.jpeg?auto=compress&cs=tinysrgb&h=350", "Krone": "https://images.pexels.com/photos/9041192/pexels-photo-9041192.jpeg?auto=compress&cs=tinysrgb&h=350", "Wolle": "https://images.pexels.com/photos/38684264/pexels-photo-38684264.jpeg?auto=compress&cs=tinysrgb&h=350", "Steuer": "https://images.pexels.com/photos/19477337/pexels-photo-19477337.jpeg?auto=compress&cs=tinysrgb&h=350", "Küste": "https://images.pexels.com/photos/529411/pexels-photo-529411.jpeg?auto=compress&cs=tinysrgb&h=350", "Parkplatz": "https://images.pexels.com/photos/8783550/pexels-photo-8783550.jpeg?auto=compress&cs=tinysrgb&h=350", "Laster": "https://images.pexels.com/photos/6940962/pexels-photo-6940962.jpeg?auto=compress&cs=tinysrgb&h=350", "Sandwich": "https://images.pexels.com/photos/19202829/pexels-photo-19202829.jpeg?auto=compress&cs=tinysrgb&h=350", "Zirkus": "https://images.pexels.com/photos/35778408/pexels-photo-35778408.jpeg?auto=compress&cs=tinysrgb&h=350", "Verkehr": "https://images.pexels.com/photos/13748225/pexels-photo-13748225.jpeg?auto=compress&cs=tinysrgb&h=350", "Daumen": "https://images.pexels.com/photos/9486675/pexels-photo-9486675.jpeg?auto=compress&cs=tinysrgb&h=350", "Tropfen": "https://images.pexels.com/photos/10615852/pexels-photo-10615852.jpeg?auto=compress&cs=tinysrgb&h=350", "Café": "https://images.pexels.com/photos/2079448/pexels-photo-2079448.jpeg?auto=compress&cs=tinysrgb&h=350", "Thron": "https://images.pexels.com/photos/34168587/pexels-photo-34168587.jpeg?auto=compress&cs=tinysrgb&h=350", "Chip": "https://images.pexels.com/photos/15010284/pexels-photo-15010284.jpeg?auto=compress&cs=tinysrgb&h=350", "Kanal": "https://images.pexels.com/photos/20725558/pexels-photo-20725558.jpeg?auto=compress&cs=tinysrgb&h=350", "Kanone": "https://images.pexels.com/photos/12953536/pexels-photo-12953536.jpeg?auto=compress&cs=tinysrgb&h=350", "Cowboy": "https://images.pexels.com/photos/16340836/pexels-photo-16340836.jpeg?auto=compress&cs=tinysrgb&h=350", "Scheune": "https://images.pexels.com/photos/18416306/pexels-photo-18416306.jpeg?auto=compress&cs=tinysrgb&h=350", "Villa": "https://images.pexels.com/photos/13203179/pexels-photo-13203179.jpeg?auto=compress&cs=tinysrgb&h=350", "Werkstatt": "https://images.pexels.com/photos/12591659/pexels-photo-12591659.jpeg?auto=compress&cs=tinysrgb&h=350", "Panzer": "https://images.pexels.com/photos/5275919/pexels-photo-5275919.jpeg?auto=compress&cs=tinysrgb&h=350", "Faust": "https://images.pexels.com/photos/2258250/pexels-photo-2258250.jpeg?auto=compress&cs=tinysrgb&h=350", "Dschungel": "https://images.pexels.com/photos/2336788/pexels-photo-2336788.jpeg?auto=compress&cs=tinysrgb&h=350", "Brunnen": "https://images.pexels.com/photos/29136882/pexels-photo-29136882.jpeg?auto=compress&cs=tinysrgb&h=350", "Glocke": "https://images.pexels.com/photos/20069741/pexels-photo-20069741.jpeg?auto=compress&cs=tinysrgb&h=350", "Kasse": "https://images.pexels.com/photos/32850670/pexels-photo-32850670.jpeg?auto=compress&cs=tinysrgb&h=350", "Flieger": "https://images.pexels.com/photos/64757/aircraft-fly-propeller-propeller-plane-64757.jpeg?auto=compress&cs=tinysrgb&h=350", "Feige": "https://images.pexels.com/photos/39466616/pexels-photo-39466616.jpeg?auto=compress&cs=tinysrgb&h=350", "Golf": "https://images.pexels.com/photos/9207753/pexels-photo-9207753.jpeg?auto=compress&cs=tinysrgb&h=350", "Sau": "https://images.pexels.com/photos/37072999/pexels-photo-37072999.jpeg?auto=compress&cs=tinysrgb&h=350", "Rasen": "https://images.pexels.com/photos/3027220/pexels-photo-3027220.jpeg?auto=compress&cs=tinysrgb&h=350", "Schuppen": "https://images.pexels.com/photos/35993584/pexels-photo-35993584.jpeg?auto=compress&cs=tinysrgb&h=350", "Ozean": "https://images.pexels.com/photos/7762128/pexels-photo-7762128.jpeg?auto=compress&cs=tinysrgb&h=350", "Kellner": "https://images.pexels.com/photos/3769740/pexels-photo-3769740.jpeg?auto=compress&cs=tinysrgb&h=350", "Spritze": "https://images.pexels.com/photos/5995195/pexels-photo-5995195.jpeg?auto=compress&cs=tinysrgb&h=350", "Festung": "https://images.pexels.com/photos/33327968/pexels-photo-33327968.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfeil": "https://images.pexels.com/photos/6668972/pexels-photo-6668972.jpeg?auto=compress&cs=tinysrgb&h=350", "Umschlag": "https://images.pexels.com/photos/4968675/pexels-photo-4968675.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfad": "https://images.pexels.com/photos/32510373/pexels-photo-32510373.png?auto=compress&cs=tinysrgb&h=350", "Pille": "https://images.pexels.com/photos/3873141/pexels-photo-3873141.jpeg?auto=compress&cs=tinysrgb&h=350", "Bock": "https://images.pexels.com/photos/28667939/pexels-photo-28667939.jpeg?auto=compress&cs=tinysrgb&h=350", "Nest": "https://images.pexels.com/photos/6074155/pexels-photo-6074155.jpeg?auto=compress&cs=tinysrgb&h=350", "Helm": "https://images.pexels.com/photos/12405340/pexels-photo-12405340.jpeg?auto=compress&cs=tinysrgb&h=350", "Stamm": "https://images.pexels.com/photos/11653973/pexels-photo-11653973.jpeg?auto=compress&cs=tinysrgb&h=350", "Stall": "https://images.pexels.com/photos/13710036/pexels-photo-13710036.jpeg?auto=compress&cs=tinysrgb&h=350", "Burger": "https://images.pexels.com/photos/34407507/pexels-photo-34407507.jpeg?auto=compress&cs=tinysrgb&h=350", "Burg": "https://images.pexels.com/photos/34610169/pexels-photo-34610169.jpeg?auto=compress&cs=tinysrgb&h=350", "Schneider": "https://images.pexels.com/photos/6766383/pexels-photo-6766383.jpeg?auto=compress&cs=tinysrgb&h=350", "Münze": "https://images.pexels.com/photos/1006060/pexels-photo-1006060.jpeg?auto=compress&cs=tinysrgb&h=350", "Ruder": "https://images.pexels.com/photos/33086020/pexels-photo-33086020.jpeg?auto=compress&cs=tinysrgb&h=350", "Sanitäter": "https://images.pexels.com/photos/28123671/pexels-photo-28123671.jpeg?auto=compress&cs=tinysrgb&h=350", "Supermarkt": "https://images.pexels.com/photos/4124939/pexels-photo-4124939.jpeg?auto=compress&cs=tinysrgb&h=350", "Frost": "https://images.pexels.com/photos/14796777/pexels-photo-14796777.jpeg?auto=compress&cs=tinysrgb&h=350", "Flagge": "https://images.pexels.com/photos/6476047/pexels-photo-6476047.jpeg?auto=compress&cs=tinysrgb&h=350", "Speck": "https://images.pexels.com/photos/6223128/pexels-photo-6223128.jpeg?auto=compress&cs=tinysrgb&h=350", "Herde": "https://images.pexels.com/photos/3907995/pexels-photo-3907995.jpeg?auto=compress&cs=tinysrgb&h=350", "Becher": "https://images.pexels.com/photos/8015710/pexels-photo-8015710.jpeg?auto=compress&cs=tinysrgb&h=350", "Feuerwehr": "https://images.pexels.com/photos/34136293/pexels-photo-34136293.jpeg?auto=compress&cs=tinysrgb&h=350", "Knoten": "https://images.pexels.com/photos/2347466/pexels-photo-2347466.jpeg?auto=compress&cs=tinysrgb&h=350", "Nachtisch": "https://images.pexels.com/photos/15062601/pexels-photo-15062601.jpeg?auto=compress&cs=tinysrgb&h=350", "Päckchen": "https://images.pexels.com/photos/7223500/pexels-photo-7223500.jpeg?auto=compress&cs=tinysrgb&h=350", "Nagel": "https://images.pexels.com/photos/36398239/pexels-photo-36398239.jpeg?auto=compress&cs=tinysrgb&h=350", "Kopf": "https://images.pexels.com/photos/14634607/pexels-photo-14634607.jpeg?auto=compress&cs=tinysrgb&h=350", "Blut": "https://images.pexels.com/photos/4047146/pexels-photo-4047146.jpeg?auto=compress&cs=tinysrgb&h=350", "Arm": "https://images.pexels.com/photos/2080544/pexels-photo-2080544.jpeg?auto=compress&cs=tinysrgb&h=350", "Hals": "https://images.pexels.com/photos/11352535/pexels-photo-11352535.jpeg?auto=compress&cs=tinysrgb&h=350", "Knochen": "https://images.pexels.com/photos/28504194/pexels-photo-28504194.jpeg?auto=compress&cs=tinysrgb&h=350", "Gepäck": "https://images.pexels.com/photos/34629932/pexels-photo-34629932.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfeife": "https://images.pexels.com/photos/6204479/pexels-photo-6204479.jpeg?auto=compress&cs=tinysrgb&h=350", "Brett": "https://images.pexels.com/photos/7026919/pexels-photo-7026919.jpeg?auto=compress&cs=tinysrgb&h=350", "Top": "https://images.pexels.com/photos/9594418/pexels-photo-9594418.jpeg?auto=compress&cs=tinysrgb&h=350", "Silber": "https://images.pexels.com/photos/15613810/pexels-photo-15613810.jpeg?auto=compress&cs=tinysrgb&h=350", "Schirm": "https://images.pexels.com/photos/35446011/pexels-photo-35446011.jpeg?auto=compress&cs=tinysrgb&h=350", "Gitter": "https://images.pexels.com/photos/25284622/pexels-photo-25284622.jpeg?auto=compress&cs=tinysrgb&h=350", "Schrott": "https://images.pexels.com/photos/128421/pexels-photo-128421.jpeg?auto=compress&cs=tinysrgb&h=350", "Futter": "https://images.pexels.com/photos/12928245/pexels-photo-12928245.jpeg?auto=compress&cs=tinysrgb&h=350", "Statue": "https://images.pexels.com/photos/30495240/pexels-photo-30495240.jpeg?auto=compress&cs=tinysrgb&h=350", "Rahmen": "https://images.pexels.com/photos/2011173/pexels-photo-2011173.jpeg?auto=compress&cs=tinysrgb&h=350", "Ingenieur": "https://images.pexels.com/photos/6474492/pexels-photo-6474492.jpeg?auto=compress&cs=tinysrgb&h=350", "Flamme": "https://images.pexels.com/photos/9667168/pexels-photo-9667168.jpeg?auto=compress&cs=tinysrgb&h=350", "Jeans": "https://images.pexels.com/photos/4109798/pexels-photo-4109798.jpeg?auto=compress&cs=tinysrgb&h=350", "Busch": "https://images.pexels.com/photos/14975227/pexels-photo-14975227.jpeg?auto=compress&cs=tinysrgb&h=350", "Horn": "https://images.pexels.com/photos/36918591/pexels-photo-36918591.jpeg?auto=compress&cs=tinysrgb&h=350", "Garderobe": "https://images.pexels.com/photos/10838789/pexels-photo-10838789.jpeg?auto=compress&cs=tinysrgb&h=350", "Medikament": "https://images.pexels.com/photos/7722648/pexels-photo-7722648.jpeg?auto=compress&cs=tinysrgb&h=350", "U-Boot": "https://images.pexels.com/photos/9689359/pexels-photo-9689359.jpeg?auto=compress&cs=tinysrgb&h=350", "Chor": "https://images.pexels.com/photos/7567324/pexels-photo-7567324.jpeg?auto=compress&cs=tinysrgb&h=350", "Knöchel": "https://images.pexels.com/photos/13095227/pexels-photo-13095227.jpeg?auto=compress&cs=tinysrgb&h=350", "Picknick": "https://images.pexels.com/photos/7669111/pexels-photo-7669111.jpeg?auto=compress&cs=tinysrgb&h=350", "Fell": "https://images.pexels.com/photos/28896473/pexels-photo-28896473.jpeg?auto=compress&cs=tinysrgb&h=350", "Lache": "https://images.pexels.com/photos/29590876/pexels-photo-29590876.jpeg?auto=compress&cs=tinysrgb&h=350", "Axt": "https://images.pexels.com/photos/6407867/pexels-photo-6407867.jpeg?auto=compress&cs=tinysrgb&h=350", "Dampf": "https://images.pexels.com/photos/16696855/pexels-photo-16696855.jpeg?auto=compress&cs=tinysrgb&h=350", "Beutel": "https://images.pexels.com/photos/3850539/pexels-photo-3850539.jpeg?auto=compress&cs=tinysrgb&h=350", "Veranda": "https://images.pexels.com/photos/37535439/pexels-photo-37535439.jpeg?auto=compress&cs=tinysrgb&h=350", "Gasse": "https://images.pexels.com/photos/38785143/pexels-photo-38785143.jpeg?auto=compress&cs=tinysrgb&h=350", "Draht": "https://images.pexels.com/photos/15059762/pexels-photo-15059762.jpeg?auto=compress&cs=tinysrgb&h=350", "Siegel": "https://images.pexels.com/photos/36824936/pexels-photo-36824936.jpeg?auto=compress&cs=tinysrgb&h=350", "Shirt": "https://images.pexels.com/photos/11671964/pexels-photo-11671964.jpeg?auto=compress&cs=tinysrgb&h=350", "Soße": "https://images.pexels.com/photos/35428719/pexels-photo-35428719.jpeg?auto=compress&cs=tinysrgb&h=350", "Kurve": "https://images.pexels.com/photos/37421762/pexels-photo-37421762.jpeg?auto=compress&cs=tinysrgb&h=350", "Gipfel": "https://images.pexels.com/photos/36078139/pexels-photo-36078139.jpeg?auto=compress&cs=tinysrgb&h=350", "Mönch": "https://images.pexels.com/photos/8649595/pexels-photo-8649595.jpeg?auto=compress&cs=tinysrgb&h=350", "Tinte": "https://images.pexels.com/photos/5672179/pexels-photo-5672179.jpeg?auto=compress&cs=tinysrgb&h=350", "Journalist": "https://images.pexels.com/photos/30972368/pexels-photo-30972368.jpeg?auto=compress&cs=tinysrgb&h=350", "Student": "https://images.pexels.com/photos/7683693/pexels-photo-7683693.jpeg?auto=compress&cs=tinysrgb&h=350", "Friseur": "https://images.pexels.com/photos/19664862/pexels-photo-19664862.jpeg?auto=compress&cs=tinysrgb&h=350", "Geier": "https://images.pexels.com/photos/18061227/pexels-photo-18061227.jpeg?auto=compress&cs=tinysrgb&h=350", "Sumpf": "https://images.pexels.com/photos/23533368/pexels-photo-23533368.jpeg?auto=compress&cs=tinysrgb&h=350", "Tuch": "https://images.pexels.com/photos/11125918/pexels-photo-11125918.jpeg?auto=compress&cs=tinysrgb&h=350", "Fahne": "https://images.pexels.com/photos/33071449/pexels-photo-33071449.jpeg?auto=compress&cs=tinysrgb&h=350", "Schale": "https://images.pexels.com/photos/11691548/pexels-photo-11691548.jpeg?auto=compress&cs=tinysrgb&h=350", "Kapelle": "https://images.pexels.com/photos/27864445/pexels-photo-27864445.jpeg?auto=compress&cs=tinysrgb&h=350", "Kinn": "https://images.pexels.com/photos/17459002/pexels-photo-17459002.jpeg?auto=compress&cs=tinysrgb&h=350", "Floh": "https://images.pexels.com/photos/12953356/pexels-photo-12953356.jpeg?auto=compress&cs=tinysrgb&h=350", "Schaf": "https://images.pexels.com/photos/20257069/pexels-photo-20257069.jpeg?auto=compress&cs=tinysrgb&h=350", "Rohr": "https://images.pexels.com/photos/12142829/pexels-photo-12142829.jpeg?auto=compress&cs=tinysrgb&h=350", "Gans": "https://images.pexels.com/photos/31987975/pexels-photo-31987975.jpeg?auto=compress&cs=tinysrgb&h=350", "Dom": "https://images.pexels.com/photos/38246222/pexels-photo-38246222.jpeg?auto=compress&cs=tinysrgb&h=350", "Drache": "https://images.pexels.com/photos/37572312/pexels-photo-37572312.jpeg?auto=compress&cs=tinysrgb&h=350", "Hüfte": "https://images.pexels.com/photos/11509788/pexels-photo-11509788.jpeg?auto=compress&cs=tinysrgb&h=350", "Samen": "https://images.pexels.com/photos/14251410/pexels-photo-14251410.jpeg?auto=compress&cs=tinysrgb&h=350", "Parfüm": "https://images.pexels.com/photos/32645088/pexels-photo-32645088.jpeg?auto=compress&cs=tinysrgb&h=350", "Ärmel": "https://images.pexels.com/photos/9648922/pexels-photo-9648922.jpeg?auto=compress&cs=tinysrgb&h=350", "Gärtner": "https://images.pexels.com/photos/36812294/pexels-photo-36812294.jpeg?auto=compress&cs=tinysrgb&h=350", "Jet": "https://images.pexels.com/photos/28919311/pexels-photo-28919311.jpeg?auto=compress&cs=tinysrgb&h=350", "Laken": "https://images.pexels.com/photos/6942731/pexels-photo-6942731.jpeg?auto=compress&cs=tinysrgb&h=350", "Album": "https://images.pexels.com/photos/15756561/pexels-photo-15756561.jpeg?auto=compress&cs=tinysrgb&h=350", "Kuppel": "https://images.pexels.com/photos/22757128/pexels-photo-22757128.jpeg?auto=compress&cs=tinysrgb&h=350", "Wrack": "https://images.pexels.com/photos/10013324/pexels-photo-10013324.jpeg?auto=compress&cs=tinysrgb&h=350", "Maulwurf": "https://images.pexels.com/photos/23731650/pexels-photo-23731650.jpeg?auto=compress&cs=tinysrgb&h=350", "Mais": "https://images.pexels.com/photos/33416861/pexels-photo-33416861.jpeg?auto=compress&cs=tinysrgb&h=350", "Sänger": "https://images.pexels.com/photos/6270266/pexels-photo-6270266.jpeg?auto=compress&cs=tinysrgb&h=350", "Dessert": "https://images.pexels.com/photos/15730547/pexels-photo-15730547.jpeg?auto=compress&cs=tinysrgb&h=350", "Wanne": "https://images.pexels.com/photos/30615188/pexels-photo-30615188.jpeg?auto=compress&cs=tinysrgb&h=350", "Kragen": "https://images.pexels.com/photos/7648278/pexels-photo-7648278.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlamm": "https://images.pexels.com/photos/32935629/pexels-photo-32935629.jpeg?auto=compress&cs=tinysrgb&h=350", "Wurst": "https://images.pexels.com/photos/929137/pexels-photo-929137.jpeg?auto=compress&cs=tinysrgb&h=350", "Perücke": "https://images.pexels.com/photos/4724468/pexels-photo-4724468.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnurrbart": "https://images.pexels.com/photos/35069299/pexels-photo-35069299.jpeg?auto=compress&cs=tinysrgb&h=350", "Flut": "https://images.pexels.com/photos/35251425/pexels-photo-35251425.jpeg?auto=compress&cs=tinysrgb&h=350", "Anker": "https://images.pexels.com/photos/18916918/pexels-photo-18916918.jpeg?auto=compress&cs=tinysrgb&h=350", "Zeitschrift": "https://images.pexels.com/photos/4271613/pexels-photo-4271613.jpeg?auto=compress&cs=tinysrgb&h=350", "Segel": "https://images.pexels.com/photos/23468954/pexels-photo-23468954.jpeg?auto=compress&cs=tinysrgb&h=350", "Tennis": "https://images.pexels.com/photos/32201684/pexels-photo-32201684.jpeg?auto=compress&cs=tinysrgb&h=350", "Bucht": "https://images.pexels.com/photos/11194916/pexels-photo-11194916.jpeg?auto=compress&cs=tinysrgb&h=350", "Locke": "https://images.pexels.com/photos/32504632/pexels-photo-32504632.jpeg?auto=compress&cs=tinysrgb&h=350", "Pulver": "https://images.pexels.com/photos/3537741/pexels-photo-3537741.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlitten": "https://images.pexels.com/photos/10782936/pexels-photo-10782936.jpeg?auto=compress&cs=tinysrgb&h=350", "Dinosaurier": "https://images.pexels.com/photos/730433/pexels-photo-730433.jpeg?auto=compress&cs=tinysrgb&h=350", "Fähre": "https://images.pexels.com/photos/28986671/pexels-photo-28986671.jpeg?auto=compress&cs=tinysrgb&h=350", "Kassette": "https://images.pexels.com/photos/170290/pexels-photo-170290.jpeg?auto=compress&cs=tinysrgb&h=350", "Klempner": "https://images.pexels.com/photos/32588548/pexels-photo-32588548.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlauch": "https://images.pexels.com/photos/13472779/pexels-photo-13472779.jpeg?auto=compress&cs=tinysrgb&h=350", "Matratze": "https://images.pexels.com/photos/10123806/pexels-photo-10123806.jpeg?auto=compress&cs=tinysrgb&h=350", "Weltall": "https://images.pexels.com/photos/37761980/pexels-photo-37761980.jpeg?auto=compress&cs=tinysrgb&h=350", "Rudel": "https://images.pexels.com/photos/20407396/pexels-photo-20407396.jpeg?auto=compress&cs=tinysrgb&h=350", "Plastik": "https://images.pexels.com/photos/5719808/pexels-photo-5719808.jpeg?auto=compress&cs=tinysrgb&h=350", "Leder": "https://images.pexels.com/photos/4452516/pexels-photo-4452516.jpeg?auto=compress&cs=tinysrgb&h=350", "Sattel": "https://images.pexels.com/photos/10263545/pexels-photo-10263545.jpeg?auto=compress&cs=tinysrgb&h=350", "Deckel": "https://images.pexels.com/photos/15245007/pexels-photo-15245007.jpeg?auto=compress&cs=tinysrgb&h=350", "Container": "https://images.pexels.com/photos/29690177/pexels-photo-29690177.jpeg?auto=compress&cs=tinysrgb&h=350", "Schweiß": "https://images.pexels.com/photos/8173478/pexels-photo-8173478.jpeg?auto=compress&cs=tinysrgb&h=350", "Teich": "https://images.pexels.com/photos/19627754/pexels-photo-19627754.jpeg?auto=compress&cs=tinysrgb&h=350", "Wange": "https://images.pexels.com/photos/20036565/pexels-photo-20036565.jpeg?auto=compress&cs=tinysrgb&h=350", "Gewitter": "https://images.pexels.com/photos/9836983/pexels-photo-9836983.jpeg?auto=compress&cs=tinysrgb&h=350", "Medaille": "https://images.pexels.com/photos/7267547/pexels-photo-7267547.jpeg?auto=compress&cs=tinysrgb&h=350", "Pirat": "https://images.pexels.com/photos/28830024/pexels-photo-28830024.jpeg?auto=compress&cs=tinysrgb&h=350", "Kapsel": "https://images.pexels.com/photos/3652097/pexels-photo-3652097.jpeg?auto=compress&cs=tinysrgb&h=350", "Mühle": "https://images.pexels.com/photos/32239180/pexels-photo-32239180.jpeg?auto=compress&cs=tinysrgb&h=350", "Abfall": "https://images.pexels.com/photos/6316243/pexels-photo-6316243.jpeg?auto=compress&cs=tinysrgb&h=350", "Scanner": "https://images.pexels.com/photos/6044961/pexels-photo-6044961.jpeg?auto=compress&cs=tinysrgb&h=350", "Eisenbahn": "https://images.pexels.com/photos/27689414/pexels-photo-27689414.jpeg?auto=compress&cs=tinysrgb&h=350", "Schleier": "https://images.pexels.com/photos/33425311/pexels-photo-33425311.jpeg?auto=compress&cs=tinysrgb&h=350", "Damm": "https://images.pexels.com/photos/574024/pexels-photo-574024.jpeg?auto=compress&cs=tinysrgb&h=350", "Laser": "https://images.pexels.com/photos/29746584/pexels-photo-29746584.jpeg?auto=compress&cs=tinysrgb&h=350", "Ober": "https://images.pexels.com/photos/3055123/pexels-photo-3055123.png?auto=compress&cs=tinysrgb&h=350", "Knabe": "https://images.pexels.com/photos/32330792/pexels-photo-32330792.jpeg?auto=compress&cs=tinysrgb&h=350", "Monitor": "https://images.pexels.com/photos/5499551/pexels-photo-5499551.jpeg?auto=compress&cs=tinysrgb&h=350", "Pulli": "https://images.pexels.com/photos/45982/pexels-photo-45982.jpeg?auto=compress&cs=tinysrgb&h=350", "Schaufel": "https://images.pexels.com/photos/26925731/pexels-photo-26925731.jpeg?auto=compress&cs=tinysrgb&h=350", "Magier": "https://images.pexels.com/photos/6255280/pexels-photo-6255280.jpeg?auto=compress&cs=tinysrgb&h=350", "Grill": "https://images.pexels.com/photos/9473201/pexels-photo-9473201.jpeg?auto=compress&cs=tinysrgb&h=350", "Stadion": "https://images.pexels.com/photos/27669822/pexels-photo-27669822.jpeg?auto=compress&cs=tinysrgb&h=350", "Plätzchen": "https://images.pexels.com/photos/5974473/pexels-photo-5974473.jpeg?auto=compress&cs=tinysrgb&h=350", "Grube": "https://images.pexels.com/photos/34042226/pexels-photo-34042226.jpeg?auto=compress&cs=tinysrgb&h=350", "Stier": "https://images.pexels.com/photos/32561164/pexels-photo-32561164.jpeg?auto=compress&cs=tinysrgb&h=350", "Seide": "https://images.pexels.com/photos/6276000/pexels-photo-6276000.jpeg?auto=compress&cs=tinysrgb&h=350", "Pudding": "https://images.pexels.com/photos/14459543/pexels-photo-14459543.jpeg?auto=compress&cs=tinysrgb&h=350", "Hengst": "https://images.pexels.com/photos/35390720/pexels-photo-35390720.jpeg?auto=compress&cs=tinysrgb&h=350", "Terrasse": "https://images.pexels.com/photos/12870090/pexels-photo-12870090.jpeg?auto=compress&cs=tinysrgb&h=350", "Karton": "https://images.pexels.com/photos/8066709/pexels-photo-8066709.png?auto=compress&cs=tinysrgb&h=350", "Kuckuck": "https://images.pexels.com/photos/14617653/pexels-photo-14617653.jpeg?auto=compress&cs=tinysrgb&h=350", "Olive": "https://images.pexels.com/photos/5589038/pexels-photo-5589038.jpeg?auto=compress&cs=tinysrgb&h=350", "Passagier": "https://images.pexels.com/photos/7252567/pexels-photo-7252567.jpeg?auto=compress&cs=tinysrgb&h=350", "Kakao": "https://images.pexels.com/photos/7138768/pexels-photo-7138768.jpeg?auto=compress&cs=tinysrgb&h=350", "Wiege": "https://images.pexels.com/photos/18099740/pexels-photo-18099740.jpeg?auto=compress&cs=tinysrgb&h=350", "Quark": "https://images.pexels.com/photos/10165775/pexels-photo-10165775.jpeg?auto=compress&cs=tinysrgb&h=350", "Fels": "https://images.pexels.com/photos/37244752/pexels-photo-37244752.jpeg?auto=compress&cs=tinysrgb&h=350", "Gorilla": "https://images.pexels.com/photos/6233523/pexels-photo-6233523.jpeg?auto=compress&cs=tinysrgb&h=350", "Pflaster": "https://images.pexels.com/photos/7722865/pexels-photo-7722865.jpeg?auto=compress&cs=tinysrgb&h=350", "Hirsch": "https://images.pexels.com/photos/20393013/pexels-photo-20393013.jpeg?auto=compress&cs=tinysrgb&h=350", "Brei": "https://images.pexels.com/photos/8819346/pexels-photo-8819346.jpeg?auto=compress&cs=tinysrgb&h=350", "Tonne": "https://images.pexels.com/photos/13453248/pexels-photo-13453248.jpeg?auto=compress&cs=tinysrgb&h=350", "Wanze": "https://images.pexels.com/photos/14710918/pexels-photo-14710918.png?auto=compress&cs=tinysrgb&h=350", "Kompass": "https://images.pexels.com/photos/32563237/pexels-photo-32563237.jpeg?auto=compress&cs=tinysrgb&h=350", "Backe": "https://images.pexels.com/photos/6248036/pexels-photo-6248036.jpeg?auto=compress&cs=tinysrgb&h=350", "Cafeteria": "https://images.pexels.com/photos/8466771/pexels-photo-8466771.jpeg?auto=compress&cs=tinysrgb&h=350", "Truhe": "https://images.pexels.com/photos/1210018/pexels-photo-1210018.jpeg?auto=compress&cs=tinysrgb&h=350", "Labyrinth": "https://images.pexels.com/photos/10290189/pexels-photo-10290189.jpeg?auto=compress&cs=tinysrgb&h=350", "Klippe": "https://images.pexels.com/photos/39586990/pexels-photo-39586990.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlucht": "https://images.pexels.com/photos/15245321/pexels-photo-15245321.jpeg?auto=compress&cs=tinysrgb&h=350", "Ast": "https://images.pexels.com/photos/16157556/pexels-photo-16157556.jpeg?auto=compress&cs=tinysrgb&h=350", "Lappen": "https://images.pexels.com/photos/9462227/pexels-photo-9462227.jpeg?auto=compress&cs=tinysrgb&h=350", "Krug": "https://images.pexels.com/photos/26654667/pexels-photo-26654667.jpeg?auto=compress&cs=tinysrgb&h=350", "Hupe": "https://images.pexels.com/photos/36545796/pexels-photo-36545796.jpeg?auto=compress&cs=tinysrgb&h=350", "Knoblauch": "https://images.pexels.com/photos/1392585/pexels-photo-1392585.jpeg?auto=compress&cs=tinysrgb&h=350", "Korridor": "https://images.pexels.com/photos/35758721/pexels-photo-35758721.jpeg?auto=compress&cs=tinysrgb&h=350", "Zeh": "https://images.pexels.com/photos/11873696/pexels-photo-11873696.jpeg?auto=compress&cs=tinysrgb&h=350", "Portemonnaie": "https://images.pexels.com/photos/37326694/pexels-photo-37326694.jpeg?auto=compress&cs=tinysrgb&h=350", "Schleife": "https://images.pexels.com/photos/35989541/pexels-photo-35989541.jpeg?auto=compress&cs=tinysrgb&h=350", "Stau": "https://images.pexels.com/photos/32487423/pexels-photo-32487423.jpeg?auto=compress&cs=tinysrgb&h=350", "Kelch": "https://images.pexels.com/photos/33461094/pexels-photo-33461094.jpeg?auto=compress&cs=tinysrgb&h=350", "Metzger": "https://images.pexels.com/photos/9809001/pexels-photo-9809001.jpeg?auto=compress&cs=tinysrgb&h=350", "Heu": "https://images.pexels.com/photos/30238684/pexels-photo-30238684.jpeg?auto=compress&cs=tinysrgb&h=350", "Schwarm": "https://images.pexels.com/photos/14267350/pexels-photo-14267350.jpeg?auto=compress&cs=tinysrgb&h=350", "Ski": "https://images.pexels.com/photos/10692417/pexels-photo-10692417.jpeg?auto=compress&cs=tinysrgb&h=350", "Handwerker": "https://images.pexels.com/photos/4173284/pexels-photo-4173284.jpeg?auto=compress&cs=tinysrgb&h=350", "Pumpe": "https://images.pexels.com/photos/38360727/pexels-photo-38360727.jpeg?auto=compress&cs=tinysrgb&h=350", "Igel": "https://images.pexels.com/photos/36483715/pexels-photo-36483715.jpeg?auto=compress&cs=tinysrgb&h=350", "Wurm": "https://images.pexels.com/photos/7670144/pexels-photo-7670144.jpeg?auto=compress&cs=tinysrgb&h=350", "Faultier": "https://images.pexels.com/photos/35314958/pexels-photo-35314958.jpeg?auto=compress&cs=tinysrgb&h=350", "Honig": "https://images.pexels.com/photos/5865194/pexels-photo-5865194.jpeg?auto=compress&cs=tinysrgb&h=350", "Kartoffel": "https://images.pexels.com/photos/7774212/pexels-photo-7774212.jpeg?auto=compress&cs=tinysrgb&h=350", "Würstchen": "https://images.pexels.com/photos/9562401/pexels-photo-9562401.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfeffer": "https://images.pexels.com/photos/35809385/pexels-photo-35809385.jpeg?auto=compress&cs=tinysrgb&h=350", "Zucker": "https://images.pexels.com/photos/5469034/pexels-photo-5469034.jpeg?auto=compress&cs=tinysrgb&h=350", "Erbse": "https://images.pexels.com/photos/5125097/pexels-photo-5125097.jpeg?auto=compress&cs=tinysrgb&h=350", "Salz": "https://images.pexels.com/photos/27545910/pexels-photo-27545910.jpeg?auto=compress&cs=tinysrgb&h=350", "Öl": "https://images.pexels.com/photos/16486887/pexels-photo-16486887.jpeg?auto=compress&cs=tinysrgb&h=350", "Schwamm": "https://images.pexels.com/photos/4440526/pexels-photo-4440526.jpeg?auto=compress&cs=tinysrgb&h=350", "Steckdose": "https://images.pexels.com/photos/38772504/pexels-photo-38772504.jpeg?auto=compress&cs=tinysrgb&h=350", "Bügeleisen": "https://images.pexels.com/photos/4440650/pexels-photo-4440650.jpeg?auto=compress&cs=tinysrgb&h=350", "Aufzug": "https://images.pexels.com/photos/31161354/pexels-photo-31161354.jpeg?auto=compress&cs=tinysrgb&h=350", "Heizung": "https://images.pexels.com/photos/12034871/pexels-photo-12034871.jpeg?auto=compress&cs=tinysrgb&h=350", "Apotheke": "https://images.pexels.com/photos/33016276/pexels-photo-33016276.jpeg?auto=compress&cs=tinysrgb&h=350", "Gürtel": "https://images.pexels.com/photos/31432650/pexels-photo-31432650.png?auto=compress&cs=tinysrgb&h=350", "Knopf": "https://images.pexels.com/photos/6589305/pexels-photo-6589305.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlafanzug": "https://images.pexels.com/photos/12932248/pexels-photo-12932248.jpeg?auto=compress&cs=tinysrgb&h=350", "Unterhose": "https://images.pexels.com/photos/4495752/pexels-photo-4495752.jpeg?auto=compress&cs=tinysrgb&h=350", "Ohr": "https://images.pexels.com/photos/8092983/pexels-photo-8092983.jpeg?auto=compress&cs=tinysrgb&h=350", "Roller": "https://images.pexels.com/photos/9371876/pexels-photo-9371876.jpeg?auto=compress&cs=tinysrgb&h=350", "Radiergummi": "https://images.pexels.com/photos/8250892/pexels-photo-8250892.jpeg?auto=compress&cs=tinysrgb&h=350", "Kalender": "https://images.pexels.com/photos/35013837/pexels-photo-35013837.jpeg?auto=compress&cs=tinysrgb&h=350", "Zirkel": "https://images.pexels.com/photos/4737237/pexels-photo-4737237.jpeg?auto=compress&cs=tinysrgb&h=350", "Drucker": "https://images.pexels.com/photos/11833899/pexels-photo-11833899.jpeg?auto=compress&cs=tinysrgb&h=350", "Mäppchen": "https://images.pexels.com/photos/6969324/pexels-photo-6969324.jpeg?auto=compress&cs=tinysrgb&h=350", "Fernbedienung": "https://images.pexels.com/photos/14770620/pexels-photo-14770620.jpeg?auto=compress&cs=tinysrgb&h=350", "Batterie": "https://images.pexels.com/photos/7019805/pexels-photo-7019805.jpeg?auto=compress&cs=tinysrgb&h=350", "Akku": "https://images.pexels.com/photos/14526283/pexels-photo-14526283.jpeg?auto=compress&cs=tinysrgb&h=350", "Fernseher": "https://images.pexels.com/photos/39485791/pexels-photo-39485791.jpeg?auto=compress&cs=tinysrgb&h=350", "Lautsprecher": "https://images.pexels.com/photos/9859589/pexels-photo-9859589.jpeg?auto=compress&cs=tinysrgb&h=350", "Pilot": "https://images.pexels.com/photos/7375957/pexels-photo-7375957.jpeg?auto=compress&cs=tinysrgb&h=350", "Zwerg": "https://images.pexels.com/photos/18297345/pexels-photo-18297345.jpeg?auto=compress&cs=tinysrgb&h=350", "Clown": "https://images.pexels.com/photos/16215760/pexels-photo-16215760.jpeg?auto=compress&cs=tinysrgb&h=350", "Verkäuferin": "https://images.pexels.com/photos/36730440/pexels-photo-36730440.jpeg?auto=compress&cs=tinysrgb&h=350", "Gespenst": "https://images.pexels.com/photos/5422771/pexels-photo-5422771.jpeg?auto=compress&cs=tinysrgb&h=350", "Bauklotz": "https://images.pexels.com/photos/34817526/pexels-photo-34817526.jpeg?auto=compress&cs=tinysrgb&h=350", "Comic": "https://images.pexels.com/photos/6654177/pexels-photo-6654177.jpeg?auto=compress&cs=tinysrgb&h=350", "Murmel": "https://images.pexels.com/photos/9321/sun-glass-game-colors.jpg?auto=compress&cs=tinysrgb&h=350", "Trampolin": "https://images.pexels.com/photos/4964542/pexels-photo-4964542.jpeg?auto=compress&cs=tinysrgb&h=350", "Schaukelpferd": "https://images.pexels.com/photos/15358268/pexels-photo-15358268.jpeg?auto=compress&cs=tinysrgb&h=350", "Springseil": "https://images.pexels.com/photos/8032916/pexels-photo-8032916.jpeg?auto=compress&cs=tinysrgb&h=350", "Säge": "https://images.pexels.com/photos/36960447/pexels-photo-36960447.jpeg?auto=compress&cs=tinysrgb&h=350", "Schraube": "https://images.pexels.com/photos/936594/pexels-photo-936594.jpeg?auto=compress&cs=tinysrgb&h=350", "Taschenlampe": "https://images.pexels.com/photos/8689406/pexels-photo-8689406.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnitzel": "https://images.pexels.com/photos/18275671/pexels-photo-18275671.jpeg?auto=compress&cs=tinysrgb&h=350", "Stern": "https://images.pexels.com/photos/19566848/pexels-photo-19566848.jpeg?auto=compress&cs=tinysrgb&h=350", "Kalb": "https://images.pexels.com/photos/37632700/pexels-photo-37632700.jpeg?auto=compress&cs=tinysrgb&h=350", "Ei": "https://images.pexels.com/photos/32149473/pexels-photo-32149473.jpeg?auto=compress&cs=tinysrgb&h=350", "Klingel": "https://images.pexels.com/photos/8550100/pexels-photo-8550100.jpeg?auto=compress&cs=tinysrgb&h=350", "Wand": "https://images.pexels.com/photos/31935773/pexels-photo-31935773.jpeg?auto=compress&cs=tinysrgb&h=350", "Kreide": "https://images.pexels.com/photos/226590/pexels-photo-226590.jpeg?auto=compress&cs=tinysrgb&h=350", "Band": "https://images.pexels.com/photos/31542070/pexels-photo-31542070.jpeg?auto=compress&cs=tinysrgb&h=350", "Umhang": "https://images.pexels.com/photos/6250882/pexels-photo-6250882.jpeg?auto=compress&cs=tinysrgb&h=350", "Lachs": "https://images.pexels.com/photos/5014596/pexels-photo-5014596.jpeg?auto=compress&cs=tinysrgb&h=350", "Diamant": "https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&h=350", "Bücherei": "https://images.pexels.com/photos/6333726/pexels-photo-6333726.jpeg?auto=compress&cs=tinysrgb&h=350", "Schiedsrichter": "https://images.pexels.com/photos/32108803/pexels-photo-32108803.jpeg?auto=compress&cs=tinysrgb&h=350", "Leser": "https://images.pexels.com/photos/9572569/pexels-photo-9572569.jpeg?auto=compress&cs=tinysrgb&h=350", "Lift": "https://images.pexels.com/photos/31161354/pexels-photo-31161354.jpeg?auto=compress&cs=tinysrgb&h=350", "Satellit": "https://images.pexels.com/photos/256379/pexels-photo-256379.jpeg?auto=compress&cs=tinysrgb&h=350", "Pyjama": "https://images.pexels.com/photos/10565637/pexels-photo-10565637.jpeg?auto=compress&cs=tinysrgb&h=350", "Glatze": "https://images.pexels.com/photos/6994267/pexels-photo-6994267.jpeg?auto=compress&cs=tinysrgb&h=350", "Astronaut": "https://images.pexels.com/photos/2152/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&h=350", "Aal": "https://images.pexels.com/photos/37888892/pexels-photo-37888892.jpeg?auto=compress&cs=tinysrgb&h=350", "Ahorn": "https://images.pexels.com/photos/35107210/pexels-photo-35107210.jpeg?auto=compress&cs=tinysrgb&h=350", "Amsel": "https://images.pexels.com/photos/37408499/pexels-photo-37408499.jpeg?auto=compress&cs=tinysrgb&h=350", "Antenne": "https://images.pexels.com/photos/18895374/pexels-photo-18895374.jpeg?auto=compress&cs=tinysrgb&h=350", "Apfelsine": "https://images.pexels.com/photos/31246322/pexels-photo-31246322.jpeg?auto=compress&cs=tinysrgb&h=350", "Aprikose": "https://images.pexels.com/photos/31427390/pexels-photo-31427390.jpeg?auto=compress&cs=tinysrgb&h=350", "Aquarium": "https://images.pexels.com/photos/34700496/pexels-photo-34700496.png?auto=compress&cs=tinysrgb&h=350", "Automat": "https://images.pexels.com/photos/16029615/pexels-photo-16029615.jpeg?auto=compress&cs=tinysrgb&h=350", "Bagger": "https://images.pexels.com/photos/27986721/pexels-photo-27986721.jpeg?auto=compress&cs=tinysrgb&h=350", "Baguette": "https://images.pexels.com/photos/30926131/pexels-photo-30926131.jpeg?auto=compress&cs=tinysrgb&h=350", "Beere": "https://images.pexels.com/photos/5945598/pexels-photo-5945598.jpeg?auto=compress&cs=tinysrgb&h=350", "Beet": "https://images.pexels.com/photos/36338279/pexels-photo-36338279.jpeg?auto=compress&cs=tinysrgb&h=350", "Biber": "https://images.pexels.com/photos/6920878/pexels-photo-6920878.jpeg?auto=compress&cs=tinysrgb&h=350", "Birke": "https://images.pexels.com/photos/22276357/pexels-photo-22276357.jpeg?auto=compress&cs=tinysrgb&h=350", "Blüte": "https://images.pexels.com/photos/59901/pexels-photo-59901.jpeg?auto=compress&cs=tinysrgb&h=350", "Christbaum": "https://images.pexels.com/photos/3325719/pexels-photo-3325719.jpeg?auto=compress&cs=tinysrgb&h=350", "Ellbogen": "https://images.pexels.com/photos/8092949/pexels-photo-8092949.jpeg?auto=compress&cs=tinysrgb&h=350", "Füller": "https://images.pexels.com/photos/372748/pexels-photo-372748.jpeg?auto=compress&cs=tinysrgb&h=350", "Hecke": "https://images.pexels.com/photos/32460001/pexels-photo-32460001.jpeg?auto=compress&cs=tinysrgb&h=350", "Pass": "https://images.pexels.com/photos/32081456/pexels-photo-32081456.jpeg?auto=compress&cs=tinysrgb&h=350", "Thermometer": "https://images.pexels.com/photos/5995227/pexels-photo-5995227.jpeg?auto=compress&cs=tinysrgb&h=350", "Traube": "https://images.pexels.com/photos/39081552/pexels-photo-39081552.jpeg?auto=compress&cs=tinysrgb&h=350", "Zipfelmütze": "https://images.pexels.com/photos/5725872/pexels-photo-5725872.jpeg?auto=compress&cs=tinysrgb&h=350", "Zwiebel": "https://images.pexels.com/photos/4163411/pexels-photo-4163411.jpeg?auto=compress&cs=tinysrgb&h=350", "Kürbis": "https://images.pexels.com/photos/29122857/pexels-photo-29122857.jpeg?auto=compress&cs=tinysrgb&h=350", "Kröte": "https://images.pexels.com/photos/5665695/pexels-photo-5665695.jpeg?auto=compress&cs=tinysrgb&h=350", "Kessel": "https://images.pexels.com/photos/3720985/pexels-photo-3720985.jpeg?auto=compress&cs=tinysrgb&h=350", "Gleis": "https://images.pexels.com/photos/5342021/pexels-photo-5342021.jpeg?auto=compress&cs=tinysrgb&h=350", "Windel": "https://images.pexels.com/photos/32386175/pexels-photo-32386175.jpeg?auto=compress&cs=tinysrgb&h=350", "Creme": "https://images.pexels.com/photos/6690232/pexels-photo-6690232.jpeg?auto=compress&cs=tinysrgb&h=350", "Kamm": "https://images.pexels.com/photos/7428093/pexels-photo-7428093.jpeg?auto=compress&cs=tinysrgb&h=350", "Yacht": "https://images.pexels.com/photos/13574596/pexels-photo-13574596.jpeg?auto=compress&cs=tinysrgb&h=350", "Spieß": "https://images.pexels.com/photos/28902897/pexels-photo-28902897.jpeg?auto=compress&cs=tinysrgb&h=350", "Weizen": "https://images.pexels.com/photos/40020/spike-wheat-cereals-grain-40020.jpeg?auto=compress&cs=tinysrgb&h=350", "Floß": "https://images.pexels.com/photos/10362520/pexels-photo-10362520.jpeg?auto=compress&cs=tinysrgb&h=350", "Spüle": "https://images.pexels.com/photos/3847553/pexels-photo-3847553.jpeg?auto=compress&cs=tinysrgb&h=350", "Tornado": "https://images.pexels.com/photos/1446076/pexels-photo-1446076.jpeg?auto=compress&cs=tinysrgb&h=350", "Kohl": "https://images.pexels.com/photos/19294519/pexels-photo-19294519.jpeg?auto=compress&cs=tinysrgb&h=350", "Ferkel": "https://images.pexels.com/photos/6137255/pexels-photo-6137255.jpeg?auto=compress&cs=tinysrgb&h=350", "Zange": "https://images.pexels.com/photos/5583080/pexels-photo-5583080.jpeg?auto=compress&cs=tinysrgb&h=350", "Kanister": "https://images.pexels.com/photos/17314537/pexels-photo-17314537.jpeg?auto=compress&cs=tinysrgb&h=350", "Eiche": "https://images.pexels.com/photos/34156170/pexels-photo-34156170.jpeg?auto=compress&cs=tinysrgb&h=350", "Spatz": "https://images.pexels.com/photos/207078/pexels-photo-207078.jpeg?auto=compress&cs=tinysrgb&h=350", "Schmied": "https://images.pexels.com/photos/34116083/pexels-photo-34116083.jpeg?auto=compress&cs=tinysrgb&h=350", "Vanille": "https://images.pexels.com/photos/14381803/pexels-photo-14381803.jpeg?auto=compress&cs=tinysrgb&h=350", "Gong": "https://images.pexels.com/photos/30719105/pexels-photo-30719105.jpeg?auto=compress&cs=tinysrgb&h=350", "Trompete": "https://images.pexels.com/photos/36752793/pexels-photo-36752793.jpeg?auto=compress&cs=tinysrgb&h=350", "Fackel": "https://images.pexels.com/photos/10664298/pexels-photo-10664298.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnabel": "https://images.pexels.com/photos/34697577/pexels-photo-34697577.jpeg?auto=compress&cs=tinysrgb&h=350", "Tablette": "https://images.pexels.com/photos/7083682/pexels-photo-7083682.jpeg?auto=compress&cs=tinysrgb&h=350", "Pyramide": "https://images.pexels.com/photos/36505459/pexels-photo-36505459.jpeg?auto=compress&cs=tinysrgb&h=350", "Stempel": "https://images.pexels.com/photos/7657392/pexels-photo-7657392.jpeg?auto=compress&cs=tinysrgb&h=350", "Strauß": "https://images.pexels.com/photos/31359533/pexels-photo-31359533.jpeg?auto=compress&cs=tinysrgb&h=350", "Palme": "https://images.pexels.com/photos/12366649/pexels-photo-12366649.jpeg?auto=compress&cs=tinysrgb&h=350", "Kommode": "https://images.pexels.com/photos/9914680/pexels-photo-9914680.jpeg?auto=compress&cs=tinysrgb&h=350", "Pokal": "https://images.pexels.com/photos/38332756/pexels-photo-38332756.jpeg?auto=compress&cs=tinysrgb&h=350", "Laterne": "https://images.pexels.com/photos/12841220/pexels-photo-12841220.jpeg?auto=compress&cs=tinysrgb&h=350", "Jaguar": "https://images.pexels.com/photos/18056652/pexels-photo-18056652.jpeg?auto=compress&cs=tinysrgb&h=350", "Moschee": "https://images.pexels.com/photos/38498299/pexels-photo-38498299.jpeg?auto=compress&cs=tinysrgb&h=350", "Sauna": "https://images.pexels.com/photos/7587466/pexels-photo-7587466.jpeg?auto=compress&cs=tinysrgb&h=350", "Hockey": "https://images.pexels.com/photos/29356359/pexels-photo-29356359.jpeg?auto=compress&cs=tinysrgb&h=350", "Waage": "https://images.pexels.com/photos/11666809/pexels-photo-11666809.jpeg?auto=compress&cs=tinysrgb&h=350", "Elch": "https://images.pexels.com/photos/9943542/pexels-photo-9943542.jpeg?auto=compress&cs=tinysrgb&h=350", "Salami": "https://images.pexels.com/photos/1927385/pexels-photo-1927385.jpeg?auto=compress&cs=tinysrgb&h=350", "Träne": "https://images.pexels.com/photos/34378038/pexels-photo-34378038.jpeg?auto=compress&cs=tinysrgb&h=350", "Gurt": "https://images.pexels.com/photos/16770914/pexels-photo-16770914.jpeg?auto=compress&cs=tinysrgb&h=350", "Leopard": "https://images.pexels.com/photos/1642068/pexels-photo-1642068.jpeg?auto=compress&cs=tinysrgb&h=350", "Rabe": "https://images.pexels.com/photos/19368149/pexels-photo-19368149.jpeg?auto=compress&cs=tinysrgb&h=350", "Strohhalm": "https://images.pexels.com/photos/187498/pexels-photo-187498.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnürsenkel": "https://images.pexels.com/photos/12210298/pexels-photo-12210298.jpeg?auto=compress&cs=tinysrgb&h=350", "Säule": "https://images.pexels.com/photos/38320135/pexels-photo-38320135.jpeg?auto=compress&cs=tinysrgb&h=350", "Pudel": "https://images.pexels.com/photos/35276199/pexels-photo-35276199.jpeg?auto=compress&cs=tinysrgb&h=350", "Welpe": "https://images.pexels.com/photos/12475794/pexels-photo-12475794.jpeg?auto=compress&cs=tinysrgb&h=350", "Wiesel": "https://images.pexels.com/photos/33868177/pexels-photo-33868177.jpeg?auto=compress&cs=tinysrgb&h=350", "Dorn": "https://images.pexels.com/photos/37011497/pexels-photo-37011497.jpeg?auto=compress&cs=tinysrgb&h=350", "Vogelscheuche": "https://images.pexels.com/photos/11538138/pexels-photo-11538138.jpeg?auto=compress&cs=tinysrgb&h=350", "Fohlen": "https://images.pexels.com/photos/6403445/pexels-photo-6403445.jpeg?auto=compress&cs=tinysrgb&h=350", "Postbote": "https://images.pexels.com/photos/6868459/pexels-photo-6868459.jpeg?auto=compress&cs=tinysrgb&h=350", "Komet": "https://images.pexels.com/photos/36102520/pexels-photo-36102520.jpeg?auto=compress&cs=tinysrgb&h=350", "Kran": "https://images.pexels.com/photos/35981942/pexels-photo-35981942.jpeg?auto=compress&cs=tinysrgb&h=350", "Lama": "https://images.pexels.com/photos/16753159/pexels-photo-16753159.jpeg?auto=compress&cs=tinysrgb&h=350", "Veilchen": "https://images.pexels.com/photos/19632845/pexels-photo-19632845.jpeg?auto=compress&cs=tinysrgb&h=350", "Kokosnuss": "https://images.pexels.com/photos/3986709/pexels-photo-3986709.jpeg?auto=compress&cs=tinysrgb&h=350", "Lava": "https://images.pexels.com/photos/27564079/pexels-photo-27564079.jpeg?auto=compress&cs=tinysrgb&h=350", "Brosche": "https://images.pexels.com/photos/17434770/pexels-photo-17434770.jpeg?auto=compress&cs=tinysrgb&h=350", "Gewächshaus": "https://images.pexels.com/photos/5984652/pexels-photo-5984652.jpeg?auto=compress&cs=tinysrgb&h=350", "Domino": "https://images.pexels.com/photos/27601763/pexels-photo-27601763.jpeg?auto=compress&cs=tinysrgb&h=350", "Hocker": "https://images.pexels.com/photos/14593564/pexels-photo-14593564.jpeg?auto=compress&cs=tinysrgb&h=350", "Schminke": "https://images.pexels.com/photos/3148938/pexels-photo-3148938.jpeg?auto=compress&cs=tinysrgb&h=350", "Ziegel": "https://images.pexels.com/photos/38561974/pexels-photo-38561974.jpeg?auto=compress&cs=tinysrgb&h=350", "Zimt": "https://images.pexels.com/photos/14381804/pexels-photo-14381804.jpeg?auto=compress&cs=tinysrgb&h=350", "Kranz": "https://images.pexels.com/photos/7081383/pexels-photo-7081383.jpeg?auto=compress&cs=tinysrgb&h=350", "Ventilator": "https://images.pexels.com/photos/28054343/pexels-photo-28054343.jpeg?auto=compress&cs=tinysrgb&h=350", "Spinat": "https://images.pexels.com/photos/4506881/pexels-photo-4506881.jpeg?auto=compress&cs=tinysrgb&h=350", "Kanu": "https://images.pexels.com/photos/32973633/pexels-photo-32973633.jpeg?auto=compress&cs=tinysrgb&h=350", "Nachttisch": "https://images.pexels.com/photos/26840825/pexels-photo-26840825.png?auto=compress&cs=tinysrgb&h=350", "Moos": "https://images.pexels.com/photos/18012355/pexels-photo-18012355.jpeg?auto=compress&cs=tinysrgb&h=350", "Orgel": "https://images.pexels.com/photos/35567237/pexels-photo-35567237.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfirsich": "https://images.pexels.com/photos/8676230/pexels-photo-8676230.jpeg?auto=compress&cs=tinysrgb&h=350", "Klammer": "https://images.pexels.com/photos/38727140/pexels-photo-38727140.jpeg?auto=compress&cs=tinysrgb&h=350", "Teig": "https://images.pexels.com/photos/37149124/pexels-photo-37149124.jpeg?auto=compress&cs=tinysrgb&h=350", "Magnet": "https://images.pexels.com/photos/15569096/pexels-photo-15569096.jpeg?auto=compress&cs=tinysrgb&h=350", "Fächer": "https://images.pexels.com/photos/37953048/pexels-photo-37953048.jpeg?auto=compress&cs=tinysrgb&h=350", "Moped": "https://images.pexels.com/photos/38542568/pexels-photo-38542568.jpeg?auto=compress&cs=tinysrgb&h=350", "Schäfer": "https://images.pexels.com/photos/38594216/pexels-photo-38594216.jpeg?auto=compress&cs=tinysrgb&h=350", "Waggon": "https://images.pexels.com/photos/2422467/pexels-photo-2422467.jpeg?auto=compress&cs=tinysrgb&h=350", "Dachs": "https://images.pexels.com/photos/34818485/pexels-photo-34818485.jpeg?auto=compress&cs=tinysrgb&h=350", "Mikroskop": "https://images.pexels.com/photos/4033019/pexels-photo-4033019.jpeg?auto=compress&cs=tinysrgb&h=350", "Schornstein": "https://images.pexels.com/photos/36689391/pexels-photo-36689391.jpeg?auto=compress&cs=tinysrgb&h=350", "Korken": "https://images.pexels.com/photos/6798406/pexels-photo-6798406.jpeg?auto=compress&cs=tinysrgb&h=350", "Fleischer": "https://images.pexels.com/photos/1154643/pexels-photo-1154643.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnalle": "https://images.pexels.com/photos/6654763/pexels-photo-6654763.jpeg?auto=compress&cs=tinysrgb&h=350", "Lokomotive": "https://images.pexels.com/photos/29108133/pexels-photo-29108133.jpeg?auto=compress&cs=tinysrgb&h=350", "Dampfer": "https://images.pexels.com/photos/20807744/pexels-photo-20807744.jpeg?auto=compress&cs=tinysrgb&h=350", "Landstraße": "https://images.pexels.com/photos/38342648/pexels-photo-38342648.jpeg?auto=compress&cs=tinysrgb&h=350", "Steg": "https://images.pexels.com/photos/6650/jetty-lake-stage.jpg?auto=compress&cs=tinysrgb&h=350", "Kaktus": "https://images.pexels.com/photos/6912839/pexels-photo-6912839.jpeg?auto=compress&cs=tinysrgb&h=350", "Ruine": "https://images.pexels.com/photos/6566691/pexels-photo-6566691.jpeg?auto=compress&cs=tinysrgb&h=350", "Skateboard": "https://images.pexels.com/photos/4734801/pexels-photo-4734801.jpeg?auto=compress&cs=tinysrgb&h=350", "Harfe": "https://images.pexels.com/photos/6017459/pexels-photo-6017459.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfote": "https://images.pexels.com/photos/8673772/pexels-photo-8673772.jpeg?auto=compress&cs=tinysrgb&h=350", "Propeller": "https://images.pexels.com/photos/159430/aircraft-double-decker-propeller-plane-propeller-159430.jpeg?auto=compress&cs=tinysrgb&h=350", "Waffel": "https://images.pexels.com/photos/4963802/pexels-photo-4963802.jpeg?auto=compress&cs=tinysrgb&h=350", "Brokkoli": "https://images.pexels.com/photos/17663813/pexels-photo-17663813.jpeg?auto=compress&cs=tinysrgb&h=350", "Laub": "https://images.pexels.com/photos/14516673/pexels-photo-14516673.jpeg?auto=compress&cs=tinysrgb&h=350", "Motte": "https://images.pexels.com/photos/11928745/pexels-photo-11928745.jpeg?auto=compress&cs=tinysrgb&h=350", "Grille": "https://images.pexels.com/photos/4716888/pexels-photo-4716888.jpeg?auto=compress&cs=tinysrgb&h=350", "Hering": "https://images.pexels.com/photos/37418618/pexels-photo-37418618.jpeg?auto=compress&cs=tinysrgb&h=350", "Ebbe": "https://images.pexels.com/photos/7576730/pexels-photo-7576730.jpeg?auto=compress&cs=tinysrgb&h=350", "Säugling": "https://images.pexels.com/photos/19399030/pexels-photo-19399030.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfau": "https://images.pexels.com/photos/12007167/pexels-photo-12007167.jpeg?auto=compress&cs=tinysrgb&h=350", "Spargel": "https://images.pexels.com/photos/4033034/pexels-photo-4033034.jpeg?auto=compress&cs=tinysrgb&h=350", "Krabbe": "https://images.pexels.com/photos/17214874/pexels-photo-17214874.jpeg?auto=compress&cs=tinysrgb&h=350", "Weißbrot": "https://images.pexels.com/photos/8811604/pexels-photo-8811604.jpeg?auto=compress&cs=tinysrgb&h=350", "Maurer": "https://images.pexels.com/photos/12276522/pexels-photo-12276522.jpeg?auto=compress&cs=tinysrgb&h=350", "Gletscher": "https://images.pexels.com/photos/19052921/pexels-photo-19052921.jpeg?auto=compress&cs=tinysrgb&h=350", "Edelstein": "https://images.pexels.com/photos/3725730/pexels-photo-3725730.jpeg?auto=compress&cs=tinysrgb&h=350", "Nashorn": "https://images.pexels.com/photos/15320328/pexels-photo-15320328.jpeg?auto=compress&cs=tinysrgb&h=350", "Fußgänger": "https://images.pexels.com/photos/29075286/pexels-photo-29075286.jpeg?auto=compress&cs=tinysrgb&h=350", "Karpfen": "https://images.pexels.com/photos/19655713/pexels-photo-19655713.jpeg?auto=compress&cs=tinysrgb&h=350", "Sauerkraut": "https://images.pexels.com/photos/8601414/pexels-photo-8601414.jpeg?auto=compress&cs=tinysrgb&h=350", "Torwart": "https://images.pexels.com/photos/32315910/pexels-photo-32315910.jpeg?auto=compress&cs=tinysrgb&h=350", "Sweatshirt": "https://images.pexels.com/photos/6995866/pexels-photo-6995866.jpeg?auto=compress&cs=tinysrgb&h=350", "Schimpanse": "https://images.pexels.com/photos/37085311/pexels-photo-37085311.jpeg?auto=compress&cs=tinysrgb&h=350", "Gerüst": "https://images.pexels.com/photos/31745718/pexels-photo-31745718.jpeg?auto=compress&cs=tinysrgb&h=350", "Rüssel": "https://images.pexels.com/photos/26605695/pexels-photo-26605695.jpeg?auto=compress&cs=tinysrgb&h=350", "Tischler": "https://images.pexels.com/photos/6790066/pexels-photo-6790066.jpeg?auto=compress&cs=tinysrgb&h=350", "Fink": "https://images.pexels.com/photos/21327281/pexels-photo-21327281.jpeg?auto=compress&cs=tinysrgb&h=350", "Forelle": "https://images.pexels.com/photos/3311091/pexels-photo-3311091.jpeg?auto=compress&cs=tinysrgb&h=350", "Volleyball": "https://images.pexels.com/photos/32456002/pexels-photo-32456002.jpeg?auto=compress&cs=tinysrgb&h=350", "Petersilie": "https://images.pexels.com/photos/4198111/pexels-photo-4198111.jpeg?auto=compress&cs=tinysrgb&h=350", "Spange": "https://images.pexels.com/photos/6774690/pexels-photo-6774690.jpeg?auto=compress&cs=tinysrgb&h=350", "Watte": "https://images.pexels.com/photos/6129902/pexels-photo-6129902.jpeg?auto=compress&cs=tinysrgb&h=350", "Wespe": "https://images.pexels.com/photos/928968/pexels-photo-928968.jpeg?auto=compress&cs=tinysrgb&h=350", "Qualle": "https://images.pexels.com/photos/32551394/pexels-photo-32551394.png?auto=compress&cs=tinysrgb&h=350", "Strumpf": "https://images.pexels.com/photos/14267095/pexels-photo-14267095.jpeg?auto=compress&cs=tinysrgb&h=350", "Hängematte": "https://images.pexels.com/photos/33213075/pexels-photo-33213075.jpeg?auto=compress&cs=tinysrgb&h=350", "Zeppelin": "https://images.pexels.com/photos/38567618/pexels-photo-38567618.jpeg?auto=compress&cs=tinysrgb&h=350", "Palette": "https://images.pexels.com/photos/4929607/pexels-photo-4929607.jpeg?auto=compress&cs=tinysrgb&h=350", "Rinde": "https://images.pexels.com/photos/5040752/pexels-photo-5040752.jpeg?auto=compress&cs=tinysrgb&h=350", "Pflug": "https://images.pexels.com/photos/30169571/pexels-photo-30169571.jpeg?auto=compress&cs=tinysrgb&h=350", "Sieb": "https://images.pexels.com/photos/32446431/pexels-photo-32446431.jpeg?auto=compress&cs=tinysrgb&h=350", "Kralle": "https://images.pexels.com/photos/32677099/pexels-photo-32677099.jpeg?auto=compress&cs=tinysrgb&h=350", "Luchs": "https://images.pexels.com/photos/26690628/pexels-photo-26690628.jpeg?auto=compress&cs=tinysrgb&h=350", "Hummel": "https://images.pexels.com/photos/32979963/pexels-photo-32979963.jpeg?auto=compress&cs=tinysrgb&h=350", "Fasan": "https://images.pexels.com/photos/31778633/pexels-photo-31778633.jpeg?auto=compress&cs=tinysrgb&h=350", "Zapfen": "https://images.pexels.com/photos/5346644/pexels-photo-5346644.jpeg?auto=compress&cs=tinysrgb&h=350", "Turban": "https://images.pexels.com/photos/38476104/pexels-photo-38476104.jpeg?auto=compress&cs=tinysrgb&h=350", "Krücke": "https://images.pexels.com/photos/3846157/pexels-photo-3846157.jpeg?auto=compress&cs=tinysrgb&h=350", "Taifun": "https://images.pexels.com/photos/71116/hurricane-earth-satellite-tracking-71116.jpeg?auto=compress&cs=tinysrgb&h=350", "Lasso": "https://images.pexels.com/photos/27865305/pexels-photo-27865305.jpeg?auto=compress&cs=tinysrgb&h=350", "Walross": "https://images.pexels.com/photos/20713767/pexels-photo-20713767.jpeg?auto=compress&cs=tinysrgb&h=350", "Meerschweinchen": "https://images.pexels.com/photos/33091471/pexels-photo-33091471.jpeg?auto=compress&cs=tinysrgb&h=350", "Hagel": "https://images.pexels.com/photos/34429004/pexels-photo-34429004.jpeg?auto=compress&cs=tinysrgb&h=350", "Garn": "https://images.pexels.com/photos/1772891/pexels-photo-1772891.jpeg?auto=compress&cs=tinysrgb&h=350", "Paddel": "https://images.pexels.com/photos/10762355/pexels-photo-10762355.jpeg?auto=compress&cs=tinysrgb&h=350", "Sohle": "https://images.pexels.com/photos/7500610/pexels-photo-7500610.jpeg?auto=compress&cs=tinysrgb&h=350", "Lilie": "https://images.pexels.com/photos/38291257/pexels-photo-38291257.jpeg?auto=compress&cs=tinysrgb&h=350", "Zopf": "https://images.pexels.com/photos/37443387/pexels-photo-37443387.jpeg?auto=compress&cs=tinysrgb&h=350", "Hürde": "https://images.pexels.com/photos/3763878/pexels-photo-3763878.jpeg?auto=compress&cs=tinysrgb&h=350", "Fossil": "https://images.pexels.com/photos/18281629/pexels-photo-18281629.jpeg?auto=compress&cs=tinysrgb&h=350", "Pedal": "https://images.pexels.com/photos/4530876/pexels-photo-4530876.jpeg?auto=compress&cs=tinysrgb&h=350", "Flieder": "https://images.pexels.com/photos/38088315/pexels-photo-38088315.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnuller": "https://images.pexels.com/photos/4256539/pexels-photo-4256539.jpeg?auto=compress&cs=tinysrgb&h=350", "Pinzette": "https://images.pexels.com/photos/5128089/pexels-photo-5128089.jpeg?auto=compress&cs=tinysrgb&h=350", "Radieschen": "https://images.pexels.com/photos/4198039/pexels-photo-4198039.jpeg?auto=compress&cs=tinysrgb&h=350", "Schreiner": "https://images.pexels.com/photos/28513058/pexels-photo-28513058.jpeg?auto=compress&cs=tinysrgb&h=350", "Schachspiel": "https://images.pexels.com/photos/17768376/pexels-photo-17768376.jpeg?auto=compress&cs=tinysrgb&h=350", "Zucchini": "https://images.pexels.com/photos/28797271/pexels-photo-28797271.jpeg?auto=compress&cs=tinysrgb&h=350", "Gefängnis": "https://images.pexels.com/photos/10472988/pexels-photo-10472988.jpeg?auto=compress&cs=tinysrgb&h=350", "Bügel": "https://images.pexels.com/photos/28505055/pexels-photo-28505055.jpeg?auto=compress&cs=tinysrgb&h=350", "Kirmes": "https://images.pexels.com/photos/5468362/pexels-photo-5468362.jpeg?auto=compress&cs=tinysrgb&h=350", "Minigolf": "https://images.pexels.com/photos/6370107/pexels-photo-6370107.jpeg?auto=compress&cs=tinysrgb&h=350", "Dackel": "https://images.pexels.com/photos/35472283/pexels-photo-35472283.jpeg?auto=compress&cs=tinysrgb&h=350", "Kegel": "https://images.pexels.com/photos/266619/pexels-photo-266619.jpeg?auto=compress&cs=tinysrgb&h=350", "Schranke": "https://images.pexels.com/photos/5853118/pexels-photo-5853118.jpeg?auto=compress&cs=tinysrgb&h=350", "Trichter": "https://images.pexels.com/photos/8450475/pexels-photo-8450475.jpeg?auto=compress&cs=tinysrgb&h=350", "Schubkarre": "https://images.pexels.com/photos/32254873/pexels-photo-32254873.jpeg?auto=compress&cs=tinysrgb&h=350", "Specht": "https://images.pexels.com/photos/36783215/pexels-photo-36783215.jpeg?auto=compress&cs=tinysrgb&h=350", "Föhn": "https://images.pexels.com/photos/10892870/pexels-photo-10892870.jpeg?auto=compress&cs=tinysrgb&h=350", "Mammut": "https://images.pexels.com/photos/10768092/pexels-photo-10768092.jpeg?auto=compress&cs=tinysrgb&h=350", "Mähne": "https://images.pexels.com/photos/7883313/pexels-photo-7883313.jpeg?auto=compress&cs=tinysrgb&h=350", "Schwalbe": "https://images.pexels.com/photos/34091048/pexels-photo-34091048.jpeg?auto=compress&cs=tinysrgb&h=350", "Harke": "https://images.pexels.com/photos/8116107/pexels-photo-8116107.jpeg?auto=compress&cs=tinysrgb&h=350", "Elster": "https://images.pexels.com/photos/18540170/pexels-photo-18540170.jpeg?auto=compress&cs=tinysrgb&h=350", "Judo": "https://images.pexels.com/photos/6765024/pexels-photo-6765024.jpeg?auto=compress&cs=tinysrgb&h=350", "Kotelett": "https://images.pexels.com/photos/34305983/pexels-photo-34305983.jpeg?auto=compress&cs=tinysrgb&h=350", "Scherbe": "https://images.pexels.com/photos/6717606/pexels-photo-6717606.jpeg?auto=compress&cs=tinysrgb&h=350", "Keyboard": "https://images.pexels.com/photos/9798752/pexels-photo-9798752.jpeg?auto=compress&cs=tinysrgb&h=350", "Klee": "https://images.pexels.com/photos/11238562/pexels-photo-11238562.jpeg?auto=compress&cs=tinysrgb&h=350", "Löwenzahn": "https://images.pexels.com/photos/32174846/pexels-photo-32174846.jpeg?auto=compress&cs=tinysrgb&h=350", "Lerche": "https://images.pexels.com/photos/35736211/pexels-photo-35736211.jpeg?auto=compress&cs=tinysrgb&h=350", "Klinke": "https://images.pexels.com/photos/13620442/pexels-photo-13620442.jpeg?auto=compress&cs=tinysrgb&h=350", "Mohn": "https://images.pexels.com/photos/32402843/pexels-photo-32402843.jpeg?auto=compress&cs=tinysrgb&h=350", "Gerste": "https://images.pexels.com/photos/32602419/pexels-photo-32602419.jpeg?auto=compress&cs=tinysrgb&h=350", "Salto": "https://images.pexels.com/photos/35219758/pexels-photo-35219758.jpeg?auto=compress&cs=tinysrgb&h=350", "Marienkäfer": "https://images.pexels.com/photos/38377096/pexels-photo-38377096.jpeg?auto=compress&cs=tinysrgb&h=350", "Pantoffel": "https://images.pexels.com/photos/12969102/pexels-photo-12969102.jpeg?auto=compress&cs=tinysrgb&h=350", "Schlittschuh": "https://images.pexels.com/photos/154133/pexels-photo-154133.jpeg?auto=compress&cs=tinysrgb&h=350", "Eichel": "https://images.pexels.com/photos/27981904/pexels-photo-27981904.jpeg?auto=compress&cs=tinysrgb&h=350", "Spitzer": "https://images.pexels.com/photos/141966/pexels-photo-141966.jpeg?auto=compress&cs=tinysrgb&h=350", "Meise": "https://images.pexels.com/photos/34593300/pexels-photo-34593300.jpeg?auto=compress&cs=tinysrgb&h=350", "Salamander": "https://images.pexels.com/photos/34672343/pexels-photo-34672343.jpeg?auto=compress&cs=tinysrgb&h=350", "Walnuss": "https://images.pexels.com/photos/13427997/pexels-photo-13427997.jpeg?auto=compress&cs=tinysrgb&h=350", "Knödel": "https://images.pexels.com/photos/37326877/pexels-photo-37326877.png?auto=compress&cs=tinysrgb&h=350", "Radfahrer": "https://images.pexels.com/photos/5807615/pexels-photo-5807615.jpeg?auto=compress&cs=tinysrgb&h=350", "Pauke": "https://images.pexels.com/photos/29060668/pexels-photo-29060668.jpeg?auto=compress&cs=tinysrgb&h=350", "Nelke": "https://images.pexels.com/photos/11864710/pexels-photo-11864710.jpeg?auto=compress&cs=tinysrgb&h=350", "Deodorant": "https://images.pexels.com/photos/8490122/pexels-photo-8490122.jpeg?auto=compress&cs=tinysrgb&h=350", "Gabelstapler": "https://images.pexels.com/photos/34585143/pexels-photo-34585143.jpeg?auto=compress&cs=tinysrgb&h=350", "Kompost": "https://images.pexels.com/photos/5503338/pexels-photo-5503338.jpeg?auto=compress&cs=tinysrgb&h=350", "Mozzarella": "https://images.pexels.com/photos/5589028/pexels-photo-5589028.jpeg?auto=compress&cs=tinysrgb&h=350", "Mops": "https://images.pexels.com/photos/1591939/pexels-photo-1591939.jpeg?auto=compress&cs=tinysrgb&h=350", "Grimasse": "https://images.pexels.com/photos/16849911/pexels-photo-16849911.jpeg?auto=compress&cs=tinysrgb&h=350", "Praline": "https://images.pexels.com/photos/37857736/pexels-photo-37857736.jpeg?auto=compress&cs=tinysrgb&h=350", "Kelle": "https://images.pexels.com/photos/11033944/pexels-photo-11033944.jpeg?auto=compress&cs=tinysrgb&h=350", "Tacho": "https://images.pexels.com/photos/2622122/pexels-photo-2622122.jpeg?auto=compress&cs=tinysrgb&h=350", "Rassel": "https://images.pexels.com/photos/6392802/pexels-photo-6392802.jpeg?auto=compress&cs=tinysrgb&h=350", "Linde": "https://images.pexels.com/photos/15554747/pexels-photo-15554747.jpeg?auto=compress&cs=tinysrgb&h=350", "Zwieback": "https://images.pexels.com/photos/32368692/pexels-photo-32368692.jpeg?auto=compress&cs=tinysrgb&h=350", "Huf": "https://images.pexels.com/photos/7882309/pexels-photo-7882309.jpeg?auto=compress&cs=tinysrgb&h=350", "Efeu": "https://images.pexels.com/photos/12885029/pexels-photo-12885029.jpeg?auto=compress&cs=tinysrgb&h=350", "Farn": "https://images.pexels.com/photos/32795445/pexels-photo-32795445.jpeg?auto=compress&cs=tinysrgb&h=350", "Lebkuchen": "https://images.pexels.com/photos/6088608/pexels-photo-6088608.jpeg?auto=compress&cs=tinysrgb&h=350", "Tanne": "https://images.pexels.com/photos/6633844/pexels-photo-6633844.jpeg?auto=compress&cs=tinysrgb&h=350", "Tümpel": "https://images.pexels.com/photos/19141791/pexels-photo-19141791.jpeg?auto=compress&cs=tinysrgb&h=350", "Mofa": "https://images.pexels.com/photos/10205301/pexels-photo-10205301.jpeg?auto=compress&cs=tinysrgb&h=350", "Mandel": "https://images.pexels.com/photos/4033325/pexels-photo-4033325.jpeg?auto=compress&cs=tinysrgb&h=350", "Heuschrecke": "https://images.pexels.com/photos/35334208/pexels-photo-35334208.jpeg?auto=compress&cs=tinysrgb&h=350", "Püree": "https://images.pexels.com/photos/30635680/pexels-photo-30635680.jpeg?auto=compress&cs=tinysrgb&h=350", "Wellensittich": "https://images.pexels.com/photos/34595505/pexels-photo-34595505.jpeg?auto=compress&cs=tinysrgb&h=350", "Rosine": "https://images.pexels.com/photos/35166629/pexels-photo-35166629.jpeg?auto=compress&cs=tinysrgb&h=350", "Spagat": "https://images.pexels.com/photos/3992601/pexels-photo-3992601.jpeg?auto=compress&cs=tinysrgb&h=350", "Rhabarber": "https://images.pexels.com/photos/31930001/pexels-photo-31930001.jpeg?auto=compress&cs=tinysrgb&h=350", "Mosaik": "https://images.pexels.com/photos/34392388/pexels-photo-34392388.jpeg?auto=compress&cs=tinysrgb&h=350", "Rettich": "https://images.pexels.com/photos/7214623/pexels-photo-7214623.jpeg?auto=compress&cs=tinysrgb&h=350", "Sprudel": "https://images.pexels.com/photos/9946170/pexels-photo-9946170.jpeg?auto=compress&cs=tinysrgb&h=350", "Imker": "https://images.pexels.com/photos/27986913/pexels-photo-27986913.jpeg?auto=compress&cs=tinysrgb&h=350", "Brennnessel": "https://images.pexels.com/photos/7523449/pexels-photo-7523449.jpeg?auto=compress&cs=tinysrgb&h=350", "Brombeere": "https://images.pexels.com/photos/5194027/pexels-photo-5194027.jpeg?auto=compress&cs=tinysrgb&h=350", "Buntstift": "https://images.pexels.com/photos/19658263/pexels-photo-19658263.jpeg?auto=compress&cs=tinysrgb&h=350", "Champignon": "https://images.pexels.com/photos/793267/pexels-photo-793267.jpeg?auto=compress&cs=tinysrgb&h=350", "Deich": "https://images.pexels.com/photos/38915045/pexels-photo-38915045.jpeg?auto=compress&cs=tinysrgb&h=350", "Distel": "https://images.pexels.com/photos/38117631/pexels-photo-38117631.jpeg?auto=compress&cs=tinysrgb&h=350", "Düne": "https://images.pexels.com/photos/34685492/pexels-photo-34685492.jpeg?auto=compress&cs=tinysrgb&h=350", "Fichte": "https://images.pexels.com/photos/38401922/pexels-photo-38401922.jpeg?auto=compress&cs=tinysrgb&h=350", "Flocke": "https://images.pexels.com/photos/29636799/pexels-photo-29636799.jpeg?auto=compress&cs=tinysrgb&h=350", "Frikadelle": "https://images.pexels.com/photos/5708088/pexels-photo-5708088.jpeg?auto=compress&cs=tinysrgb&h=350", "Girlande": "https://images.pexels.com/photos/10390935/pexels-photo-10390935.jpeg?auto=compress&cs=tinysrgb&h=350", "Goldhamster": "https://images.pexels.com/photos/33914110/pexels-photo-33914110.jpeg?auto=compress&cs=tinysrgb&h=350", "Haselnuss": "https://images.pexels.com/photos/34489892/pexels-photo-34489892.jpeg?auto=compress&cs=tinysrgb&h=350", "Hausschuh": "https://images.pexels.com/photos/7937991/pexels-photo-7937991.jpeg?auto=compress&cs=tinysrgb&h=350", "Heidelbeere": "https://images.pexels.com/photos/17721055/pexels-photo-17721055.jpeg?auto=compress&cs=tinysrgb&h=350", "Hornisse": "https://images.pexels.com/photos/37331028/pexels-photo-37331028.jpeg?auto=compress&cs=tinysrgb&h=350", "Kastanie": "https://images.pexels.com/photos/4557154/pexels-photo-4557154.jpeg?auto=compress&cs=tinysrgb&h=350", "Kaulquappe": "https://images.pexels.com/photos/4485012/pexels-photo-4485012.jpeg?auto=compress&cs=tinysrgb&h=350", "Kloß": "https://images.pexels.com/photos/4202387/pexels-photo-4202387.jpeg?auto=compress&cs=tinysrgb&h=350", "Knäckebrot": "https://images.pexels.com/photos/36040662/pexels-photo-36040662.jpeg?auto=compress&cs=tinysrgb&h=350", "Kreisel": "https://images.pexels.com/photos/158838/pexels-photo-158838.jpeg?auto=compress&cs=tinysrgb&h=350", "Libelle": "https://images.pexels.com/photos/35612949/pexels-photo-35612949.jpeg?auto=compress&cs=tinysrgb&h=350", "Lorbeer": "https://images.pexels.com/photos/9974502/pexels-photo-9974502.jpeg?auto=compress&cs=tinysrgb&h=350", "Mandarine": "https://images.pexels.com/photos/16138681/pexels-photo-16138681.jpeg?auto=compress&cs=tinysrgb&h=350", "Marder": "https://images.pexels.com/photos/35251937/pexels-photo-35251937.jpeg?auto=compress&cs=tinysrgb&h=350", "Pfefferminze": "https://images.pexels.com/photos/4500468/pexels-photo-4500468.jpeg?auto=compress&cs=tinysrgb&h=350", "Regenwurm": "https://images.pexels.com/photos/3696170/pexels-photo-3696170.jpeg?auto=compress&cs=tinysrgb&h=350", "Rollladen": "https://images.pexels.com/photos/35566817/pexels-photo-35566817.jpeg?auto=compress&cs=tinysrgb&h=350", "Rotkohl": "https://images.pexels.com/photos/7543203/pexels-photo-7543203.jpeg?auto=compress&cs=tinysrgb&h=350", "Saurier": "https://images.pexels.com/photos/24285691/pexels-photo-24285691.jpeg?auto=compress&cs=tinysrgb&h=350", "Schemel": "https://images.pexels.com/photos/37486107/pexels-photo-37486107.jpeg?auto=compress&cs=tinysrgb&h=350", "Schneeglöckchen": "https://images.pexels.com/photos/40216/snowflake-flower-blossom-bloom-40216.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnittlauch": "https://images.pexels.com/photos/10432381/pexels-photo-10432381.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnorchel": "https://images.pexels.com/photos/24284382/pexels-photo-24284382.jpeg?auto=compress&cs=tinysrgb&h=350", "Schulranzen": "https://images.pexels.com/photos/12960435/pexels-photo-12960435.jpeg?auto=compress&cs=tinysrgb&h=350", "Segelschiff": "https://images.pexels.com/photos/8166101/pexels-photo-8166101.jpeg?auto=compress&cs=tinysrgb&h=350", "Stausee": "https://images.pexels.com/photos/38264962/pexels-photo-38264962.jpeg?auto=compress&cs=tinysrgb&h=350", "Thermosflasche": "https://images.pexels.com/photos/29307238/pexels-photo-29307238.jpeg?auto=compress&cs=tinysrgb&h=350", "Vollkornbrot": "https://images.pexels.com/photos/8709687/pexels-photo-8709687.jpeg?auto=compress&cs=tinysrgb&h=350", "Weißkohl": "https://images.pexels.com/photos/13796758/pexels-photo-13796758.jpeg?auto=compress&cs=tinysrgb&h=350", "Wippe": "https://images.pexels.com/photos/34703816/pexels-photo-34703816.jpeg?auto=compress&cs=tinysrgb&h=350", "Zugvogel": "https://images.pexels.com/photos/34926692/pexels-photo-34926692.jpeg?auto=compress&cs=tinysrgb&h=350", "Hase": "https://images.pexels.com/photos/18240098/pexels-photo-18240098.jpeg?auto=compress&cs=tinysrgb&h=350", "Krebs": "https://images.pexels.com/photos/29330067/pexels-photo-29330067.png?auto=compress&cs=tinysrgb&h=350", "Kuchen": "https://images.pexels.com/photos/34525280/pexels-photo-34525280.jpeg?auto=compress&cs=tinysrgb&h=350", "Schnur": "https://images.pexels.com/photos/15506205/pexels-photo-15506205.jpeg?auto=compress&cs=tinysrgb&h=350", "Uhu": "https://images.pexels.com/photos/31205571/pexels-photo-31205571.jpeg?auto=compress&cs=tinysrgb&h=350", "Gardine": "https://images.pexels.com/photos/462197/pexels-photo-462197.jpeg?auto=compress&cs=tinysrgb&h=350", "Bahn": "https://images.pexels.com/photos/18377906/pexels-photo-18377906.jpeg?auto=compress&cs=tinysrgb&h=350", "Schiene": "https://images.pexels.com/photos/15665677/pexels-photo-15665677.jpeg?auto=compress&cs=tinysrgb&h=350", "Klo": "https://images.pexels.com/photos/12329141/pexels-photo-12329141.jpeg?auto=compress&cs=tinysrgb&h=350", "Kasten": "https://images.pexels.com/photos/221004/pexels-photo-221004.jpeg?auto=compress&cs=tinysrgb&h=350", "Zehe": "https://images.pexels.com/photos/32863988/pexels-photo-32863988.jpeg?auto=compress&cs=tinysrgb&h=350", "Seehund": "https://images.pexels.com/photos/26221500/pexels-photo-26221500.jpeg?auto=compress&cs=tinysrgb&h=350", "Geweih": "https://images.pexels.com/photos/18133015/pexels-photo-18133015.jpeg?auto=compress&cs=tinysrgb&h=350", "Spaten": "https://images.pexels.com/photos/16680732/pexels-photo-16680732.jpeg?auto=compress&cs=tinysrgb&h=350", "Stöpsel": "https://images.pexels.com/photos/37937452/pexels-photo-37937452.jpeg?auto=compress&cs=tinysrgb&h=350", "Marzipan": "https://images.pexels.com/photos/14707014/pexels-photo-14707014.jpeg?auto=compress&cs=tinysrgb&h=350", "Senf": "https://images.pexels.com/photos/31126186/pexels-photo-31126186.jpeg?auto=compress&cs=tinysrgb&h=350"};  /*BILDER*/
// ===== Adjektivdeklination (schwach, nach der/die/das): nur -e oder -en =====
const ADJ=["groß","klein","alt","neu","rot","blau","grün","gelb","schwarz","weiß","braun","dick","dünn","schön","bunt","warm","kalt","nass","rund","hart","weich","voll","leer","schnell","spitz","breit"];
function adjEnd(g,cs){ return (cs==="dat"||(cs==="akk"&&g==="der")) ? "en" : "e"; }   // schwach (nach der/die/das): -en nur Dativ oder maskuliner Akkusativ
function artIndef(g,cs){ if(cs==="nom") return g==="die"?"eine":"ein"; if(cs==="akk") return g==="der"?"einen":(g==="die"?"eine":"ein"); return g==="der"?"einem":(g==="die"?"einer":"einem"); }
function mixEnd(g,cs){ if(cs==="dat") return "en"; if(cs==="akk") return g==="der"?"en":(g==="das"?"es":"e"); return g==="der"?"er":(g==="das"?"es":"e"); }  // gemischt (nach ein/eine)
function adjArt(w,cs,def){ return def ? art(w,cs) : artIndef(G[w],cs); }
function adjEndF(w,cs,def){ return def ? adjEnd(G[w],cs) : mixEnd(G[w],cs); }
const OPTSET={11:["e","er","es"],12:["e","es","en"],13:["e","en"],14:["e","er","es","en"]};
function buildAdj(){ const out=[]; const seen={};
  const adjsFor=w=>NADJ[w]||["groß","klein","alt","neu","schön","bunt"];
  const take=(w,n)=>adjsFor(w).slice(0,n);
  const add=(stage,cs,def,w,adj)=>{ const k=stage+"|"+cs+"|"+(def?"d":"i")+"|"+w+"|"+adj; if(seen[k])return; seen[k]=1;
    out.push({id:"adj:"+stage+":"+cs+":"+(def?"d":"i")+":"+w+":"+adj, stage:stage, kind:"adj", adj:adj, w:w, cs:cs, def:def}); };
  // Stufe 11: Nominativ, der vs ein -> Endungen -e / -er / -es
  N_DER.forEach(w=>take(w,6).forEach(a=>add(11,"nom",false,w,a)));   // ein + der-Wort -> -er
  N_DAS.forEach(w=>take(w,6).forEach(a=>add(11,"nom",false,w,a)));   // ein + das-Wort -> -es
  N_DER.forEach(w=>take(w,2).forEach(a=>add(11,"nom",true ,w,a)));   // der -> -e
  N_DAS.forEach(w=>take(w,2).forEach(a=>add(11,"nom",true ,w,a)));   // das -> -e
  N_DIE.forEach(w=>take(w,2).forEach(a=>add(11,"nom",false,w,a)));   // eine -> -e (feminin gleich wie der)
  // Stufe 12: Akkusativ, der vs ein -> Endungen -e / -es / -en
  N_DER.forEach(w=>take(w,4).forEach(a=>add(12,"akk",true ,w,a)));   // den -> -en
  N_DER.forEach(w=>take(w,2).forEach(a=>add(12,"akk",false,w,a)));   // einen -> -en
  N_DAS.forEach(w=>take(w,6).forEach(a=>add(12,"akk",false,w,a)));   // ein + das-Wort -> -es
  N_DAS.forEach(w=>take(w,2).forEach(a=>add(12,"akk",true ,w,a)));   // das -> -e
  N_DIE.forEach(w=>take(w,2).forEach(a=>add(12,"akk",true ,w,a)));   // die -> -e
  N_DIE.forEach(w=>take(w,2).forEach(a=>add(12,"akk",false,w,a)));   // eine -> -e
  // Stufe 13: Dativ, der vs ein -> immer -en (kurze Fokus-Stufe), Adjektiv ueber Nomen rotiert
  { let rot=0; [].concat(N_DER,N_DIE,N_DAS).forEach((w,i)=>{ const l=adjsFor(w); add(13,"dat", i%2===0, w, l[rot++%l.length]); }); }
  // Stufe 14: alles gemischt, bewusst ausgewogen ueber -e / -er / -es / -en (sonst kommen -er/-es kaum dran)
  N_DER.forEach(w=>take(w,4).forEach(a=>add(14,"nom",false,w,a)));                               // -er : ein + der-Wort
  N_DAS.forEach(w=>take(w,2).forEach(a=>{ add(14,"nom",false,w,a); add(14,"akk",false,w,a); })); // -es : ein + das-Wort (Nom + Akk)
  N_DER.forEach(w=>take(w,1).forEach(a=>{ add(14,"akk",true,w,a); add(14,"akk",false,w,a); }));  // -en : den / einen
  [].concat(N_DER,N_DIE,N_DAS).forEach((w,i)=>take(w,1).forEach(a=>add(14,"dat", i%2===0, w,a)));// -en : Dativ (abwechselnd der/ein)
  N_DER.forEach(w=>take(w,1).forEach(a=>add(14,"nom",true ,w,a)));                               // -e : der
  N_DIE.forEach(w=>take(w,1).forEach(a=>add(14,"nom",true ,w,a)));                               // -e : die
  N_DAS.forEach(w=>take(w,1).forEach(a=>add(14,"nom",true ,w,a)));                               // -e : das
  N_DIE.forEach(w=>take(w,1).forEach(a=>add(14,"nom",false,w,a)));                               // -e : eine
  return out; }
// ===== Sammel-Tiere: in dieser Version ausgeblendet (Daten bleiben, nichts wird angezeigt) =====
const ANIMALS=["🐣","🐭","🐰","🐱","🐶","🦊","🐼","🐨","🦁","🐯","🐘","🦄"];
const STAR_GOALS=[0,5,15,30,50,75,110,150,200,260,330,420];   // Sterne (Punkte) fuer je ein Sammel-Tier
function crittersGot(pts){ let n=0; for(let i=0;i<STAR_GOALS.length;i++){ if((pts||0)>=STAR_GOALS[i]) n++; } return n; }


// Chinesische Bedeutung (Traditionell, Taiwan) - nach der Antwort angezeigt, nie als Hinweis vorher
const ZH_N={"Aal":"鰻魚","Abend":"晚上","Abendessen":"晚餐","Abfall":"垃圾","Achsel":"腋下","Acker":"田地","Ader":"血管","Adler":"老鷹","Adresse":"地址","Affe":"猴子","Ahorn":"楓樹","Akku":"充電電池","Album":"相簿，專輯","Ameise":"螞蟻","Ampel":"紅綠燈","Amsel":"烏鶇","Ananas":"鳳梨","Anfang":"開始","Angel":"釣竿","Angst":"害怕","Anker":"錨","Anorak":"防風外套","Antenne":"天線","Antwort":"答案","Anzug":"西裝","Apfel":"蘋果","Apfelsine":"柳橙","Apotheke":"藥局","Aprikose":"杏桃","April":"四月","Aquarium":"水族箱，水族館","Arbeit":"工作","Arm":"手臂","Ärmel":"袖子","Arzt":"醫生","Ärztin":"女醫生","Asche":"灰燼","Ast":"樹枝","Astronaut":"太空人","Aufgabe":"作業，任務","Aufzug":"電梯","Auge":"眼睛","Augenbraue":"眉毛","August":"八月","Ausflug":"郊遊","Ausgang":"出口","Ausweis":"證件","Auto":"汽車","Automat":"販賣機","Axt":"斧頭","Baby":"嬰兒","Bach":"小溪","Backe":"臉頰","Bäcker":"麵包師傅","Bäckerei":"麵包店","Bad":"浴室","Badezimmer":"浴室","Bagger":"挖土機","Baguette":"法國麵包","Bahn":"火車，軌道","Bahnhof":"火車站","Balkon":"陽台","Ball":"球","Banane":"香蕉","Band":"緞帶","Bank":"長椅，銀行","Bär":"熊","Bart":"鬍子","Batterie":"電池","Bauch":"肚子","Bauer":"農夫","Bauklotz":"積木","Baum":"樹","Becher":"杯子","Beere":"莓果","Beet":"花圃","Beil":"小斧頭","Bein":"腿","Berg":"山","Besen":"掃把","Besteck":"餐具","Bett":"床","Beule":"腫包","Beutel":"袋子","Biber":"河狸","Bibliothek":"圖書館","Biene":"蜜蜂","Bild":"圖片，圖畫","Bilderrahmen":"相框","Birke":"白樺樹","Birne":"梨子，燈泡","Blase":"水泡，泡泡","Blatt":"葉子，紙張","Blech":"鐵皮，烤盤","Bleistift":"鉛筆","Blitz":"閃電","Blume":"花","Bluse":"女襯衫","Blut":"血","Blüte":"花朵","Bock":"公羊","Boden":"地板","Bohne":"豆子","Bonbon":"糖果","Boot":"小船","Brei":"粥，糊","Brennnessel":"蕁麻","Brett":"木板","Brezel":"蝴蝶餅","Brief":"信","Briefkasten":"信箱","Brieftasche":"皮夾","Brille":"眼鏡","Brokkoli":"綠花椰菜","Brombeere":"黑莓","Brosche":"胸針","Brot":"麵包","Brötchen":"小麵包","Browser":"瀏覽器","Brücke":"橋","Bruder":"哥哥，弟弟","Brühe":"高湯","Brunnen":"噴泉，水井","Brust":"胸部","Buch":"書","Buche":"山毛櫸","Bücherei":"圖書館","Buchstabe":"字母","Bucht":"海灣","Buckel":"駝背","Bude":"小攤","Bügel":"衣架","Bügeleisen":"熨斗","Bühne":"舞台","Bulle":"公牛","Bumerang":"迴力鏢","Bungalow":"平房","Bunker":"碉堡","Buntstift":"色鉛筆","Burg":"城堡","Burger":"漢堡","Büro":"辦公室","Bürste":"刷子","Bus":"公車","Busch":"灌木","Butter":"奶油","Buttermilch":"白脫牛奶","Button":"按鈕，徽章","Café":"咖啡廳","Cafeteria":"自助餐廳","Cent":"歐分","Champignon":"蘑菇","Chef":"老闆","Chip":"洋芋片，晶片","Chor":"合唱團","Christbaum":"聖誕樹","Clown":"小丑","Comic":"漫畫","Computer":"電腦","Container":"貨櫃","Cousin":"表兄弟，堂兄弟","Cousine":"表姊妹，堂姊妹","Cowboy":"牛仔","Creme":"乳霜","Dach":"屋頂","Dachs":"獾","Dackel":"臘腸狗","Dame":"女士","Damm":"堤壩","Dämmerung":"黃昏","Dampf":"蒸氣","Dampfer":"汽船","Darm":"腸子","Daumen":"大拇指","Decke":"毯子，天花板","Deckel":"蓋子","Deich":"堤防","Delfin":"海豚","Denkmal":"紀念碑","Deodorant":"體香劑","Dessert":"甜點","Detektiv":"偵探","Dezember":"十二月","Diamant":"鑽石","Dieb":"小偷","Dienstag":"星期二","Diktat":"聽寫","Ding":"東西","Dinosaurier":"恐龍","Direktor":"校長，主任","Display":"螢幕","Distel":"薊","Doktor":"醫生，博士","Dolch":"匕首","Dollar":"美元","Dom":"大教堂","Domino":"骨牌","Donner":"雷聲","Donnerstag":"星期四","Dorf":"村莊","Dorn":"刺","Dose":"罐子","Drache":"龍","Drachen":"風箏，龍","Draht":"鐵絲","Dreck":"髒東西","Dreieck":"三角形","Drogerie":"藥妝店","Drucker":"印表機","Dschungel":"叢林","Duft":"香味","Düne":"沙丘","Durst":"口渴","Dusche":"淋浴","E-Mail":"電子郵件","Ebbe":"退潮","Eber":"公豬","Echo":"回音","Ecke":"角落","Edelstein":"寶石","Efeu":"常春藤","Ei":"蛋","Eiche":"橡樹","Eichel":"橡實","Eichhörnchen":"松鼠","Eidechse":"蜥蜴","Eimer":"水桶","Eingang":"入口","Eis":"冰淇淋，冰","Eisen":"鐵","Eisenbahn":"火車，鐵路","Eiweiß":"蛋白","Elch":"駝鹿","Elefant":"大象","Elfmeter":"十二碼罰球","Ellbogen":"手肘","Elster":"喜鵲","Ende":"結束","Ente":"鴨子","Erbse":"豌豆","Erdbeben":"地震","Erdbeere":"草莓","Erde":"地球，泥土","Erkältung":"感冒","Esel":"驢子","Essen":"食物","Essig":"醋","Etage":"樓層","Eule":"貓頭鷹","Euro":"歐元","Euter":"（牛等動物的）乳房","Fabrik":"工廠","Fach":"科目，格子","Fächer":"扇子","Fackel":"火把","Faden":"線","Fahne":"旗子","Fähre":"渡輪","Fahrer":"司機","Fahrrad":"腳踏車","Fahrzeug":"車輛","Falle":"陷阱","Falte":"皺紋，摺痕","Falter":"蝶，蛾","Familie":"家庭","Fan":"粉絲","Farbe":"顏色","Farm":"農場","Farn":"蕨類","Fasan":"雉雞","Fasching":"狂歡節","Fass":"木桶","Faultier":"樹懶","Faust":"拳頭","Februar":"二月","Feder":"羽毛","Fee":"仙女","Fehler":"錯誤","Feier":"慶祝會","Feige":"無花果","Feind":"敵人","Feld":"田野","Fell":"毛皮","Fels":"岩石","Felsen":"岩石","Fenster":"窗戶","Ferkel":"小豬","Fernbedienung":"遙控器","Fernseher":"電視","Ferse":"腳跟","Fest":"節日，派對","Festung":"要塞","Fett":"脂肪","Feuer":"火","Feuerwehr":"消防隊","Feuerwehrmann":"消防員","Fichte":"雲杉","Fieber":"發燒","Figur":"人物，身材","Film":"電影","Filter":"濾網","Filzstift":"彩色筆","Finger":"手指","Fink":"雀","Fisch":"魚","Flagge":"旗子","Flamme":"火焰","Flasche":"瓶子","Fleck":"污漬","Fledermaus":"蝙蝠","Fleisch":"肉","Fleischer":"肉販","Flieder":"紫丁香","Fliege":"蒼蠅，領結","Flieger":"飛機","Fliese":"磁磚","Flocke":"雪花","Floh":"跳蚤","Floß":"木筏","Flosse":"鰭","Flöte":"笛子","Flug":"飛行，航班","Flügel":"翅膀","Flughafen":"機場","Flugzeug":"飛機","Flur":"走廊","Fluss":"河","Flut":"漲潮，洪水","Fohlen":"小馬駒","Föhn":"吹風機","Folie":"保鮮膜，投影片","Forelle":"鱒魚","Form":"形狀","Fossil":"化石","Foto":"照片","Frage":"問題","Frau":"女人，太太","Freitag":"星期五","Fremde":"陌生人","Freude":"快樂","Freund":"朋友，男朋友","Freundin":"女性朋友，女朋友","Frikadelle":"肉餅","Friseur":"理髮師","Frisur":"髮型","Frosch":"青蛙","Frost":"霜凍","Frucht":"水果","Frühjahr":"春天","Frühling":"春天","Frühstück":"早餐","Fuchs":"狐狸","Füller":"鋼筆","Funke":"火花","Fürst":"親王，諸侯","Fuß":"腳","Fußball":"足球","Fußgänger":"行人","Futter":"飼料","Gabel":"叉子","Gabelstapler":"堆高機","Gang":"走廊","Gangster":"歹徒","Gans":"鵝","Garage":"車庫","Garderobe":"衣帽間","Gardine":"窗簾","Garn":"紗線","Garten":"花園","Gärtner":"園丁","Gas":"氣體，瓦斯","Gasse":"小巷","Gast":"客人","Gauner":"騙子","Gebäck":"烘焙點心，糕餅","Gebäude":"建築物","Gebirge":"山脈","Gebiss":"牙齒，假牙","Geburt":"出生","Geburtstag":"生日","Gebüsch":"灌木叢","Gedicht":"詩","Gefahr":"危險","Gefängnis":"監獄","Gefäß":"容器","Geflügel":"家禽","Gegenstand":"物品","Gegner":"對手","Gehege":"圍欄","Gehirn":"大腦","Geier":"禿鷹","Geige":"小提琴","Geist":"鬼，精神","Geländer":"欄杆","Geld":"錢","Gelenk":"關節","Gemälde":"畫作","Gemüse":"蔬菜","Gepäck":"行李","Gerät":"器具","Geräusch":"聲響，雜音","Gerste":"大麥","Geruch":"氣味","Gerüst":"鷹架","Geschäft":"商店","Geschenk":"禮物","Geschichte":"故事，歷史","Geschirr":"碗盤","Geschmack":"味道","Gesicht":"臉","Gespenst":"鬼","Getränk":"飲料","Getreide":"穀物","Gewächshaus":"溫室","Geweih":"鹿角","Gewicht":"重量","Gewitter":"雷雨","Gewürz":"香料","Gift":"毒藥","Gipfel":"山頂","Gips":"石膏","Giraffe":"長頸鹿","Girlande":"彩帶","Gitarre":"吉他","Gitter":"柵欄","Glas":"玻璃杯，玻璃","Glatze":"禿頭","Gleis":"月台，鐵軌","Gletscher":"冰河","Glocke":"鐘","Glück":"幸運，幸福","Glühbirne":"燈泡","Glut":"餘火","Gold":"黃金","Goldhamster":"倉鼠","Golf":"高爾夫球","Gong":"鑼","Gorilla":"大猩猩","Gott":"神","Grab":"墳墓","Graben":"水溝","Grad":"度","Graf":"伯爵","Gramm":"公克","Gras":"草","Gräte":"魚刺","Griff":"把手","Grill":"烤肉架","Grille":"蟋蟀","Grimasse":"鬼臉","Grippe":"流感","Grube":"坑","Grundschule":"小學","Gurke":"小黃瓜","Gurt":"安全帶","Gürtel":"皮帶","Gymnasium":"文理中學","Haar":"頭髮","Hacke":"鋤頭，腳跟","Hafen":"港口","Hafer":"燕麥","Hagel":"冰雹","Hahn":"公雞，水龍頭","Hähnchen":"雞肉","Hai":"鯊魚","Haken":"鉤子","Halle":"大廳","Hals":"脖子，喉嚨","Haltestelle":"站牌","Hammer":"鐵鎚","Hamster":"倉鼠","Hand":"手","Handschuh":"手套","Handtuch":"毛巾","Handwerker":"工匠","Handy":"手機","Hang":"山坡","Hängematte":"吊床","Harfe":"豎琴","Harke":"耙子","Hase":"野兔","Haselnuss":"榛果","Haufen":"一堆","Häuptling":"酋長","Hauptstadt":"首都","Haus":"房子","Hausschuh":"室內拖鞋","Haustier":"寵物","Haut":"皮膚","Hebamme":"助產士","Hebel":"槓桿","Hecke":"樹籬","Hefe":"酵母","Heft":"筆記本","Heidelbeere":"藍莓","Heizung":"暖氣","Held":"英雄","Helm":"安全帽","Hemd":"襯衫","Hengst":"公馬","Henkel":"把手","Henne":"母雞","Herbst":"秋天","Herd":"爐子","Herde":"獸群","Hering":"鯡魚","Herr":"先生","Herz":"心","Herzog":"公爵","Heu":"乾草","Heuschrecke":"蚱蜢","Hexe":"女巫","Hilfe":"幫助","Himbeere":"覆盆子","Himmel":"天空","Hintern":"屁股","Hirn":"大腦","Hirsch":"鹿","Hitze":"炎熱","Hobby":"嗜好","Hochzeit":"婚禮","Hocker":"板凳","Hockey":"曲棍球","Hof":"院子","Höhle":"洞穴","Holz":"木頭","Honig":"蜂蜜","Horn":"角，號角","Hornisse":"虎頭蜂","Hose":"褲子","Hotel":"飯店","Hubschrauber":"直升機","Huf":"馬蹄","Hüfte":"髖部","Hügel":"山丘","Huhn":"雞","Hülle":"套子","Hummel":"熊蜂","Hund":"狗","Hupe":"喇叭","Hürde":"跨欄，障礙","Hut":"帽子","Hütte":"小屋","Idee":"點子","Igel":"刺蝟","Imbiss":"小吃攤","Imker":"養蜂人","Ingenieur":"工程師","Insekt":"昆蟲","Insel":"島","Instrument":"樂器","Jacke":"外套","Jaguar":"美洲豹","Jahr":"年","Januar":"一月","Jeans":"牛仔褲","Jet":"噴射機","Journalist":"記者","Judo":"柔道","Jugendherberge":"青年旅館","Juli":"七月","Junge":"男孩","Juni":"六月","Juwel":"珠寶","Kabel":"電線","Kabine":"船艙，更衣室","Käfer":"甲蟲","Kaffee":"咖啡","Käfig":"籠子","Kahn":"小船","Kaiser":"皇帝","Kakao":"可可","Kaktus":"仙人掌","Kalb":"小牛","Kalender":"月曆","Kälte":"寒冷","Kamel":"駱駝","Kamera":"相機","Kamerad":"夥伴","Kamin":"壁爐","Kamm":"梳子","Kammer":"小房間","Kampf":"戰鬥","Kanal":"運河，頻道","Kaninchen":"兔子","Kanister":"油桶","Kanne":"壺","Kanone":"大砲","Kante":"邊緣","Kanu":"獨木舟","Kapelle":"小教堂，樂隊","Kapitän":"船長","Kapitel":"章節","Kappe":"鴨舌帽","Kapsel":"膠囊","Kapuze":"帽兜","Karneval":"嘉年華","Karo":"格子，方塊","Karotte":"胡蘿蔔","Karpfen":"鯉魚","Karte":"卡片，撲克牌，地圖","Kartoffel":"馬鈴薯","Karton":"紙箱","Karussell":"旋轉木馬","Käse":"起司","Kasse":"收銀台","Kassette":"錄音帶","Kastanie":"栗子","Kasten":"箱子","Katalog":"目錄","Kater":"公貓","Katze":"貓","Kaulquappe":"蝌蚪","Kegel":"圓錐，保齡球瓶","Kehle":"喉嚨","Keim":"細菌，芽","Keks":"餅乾","Kelch":"高腳杯","Kelle":"湯勺","Keller":"地下室","Kellner":"服務生","Kerl":"傢伙","Kern":"果核","Kerze":"蠟燭","Kessel":"水壺","Kette":"項鍊，鏈子","Keule":"棍棒，雞腿","Keyboard":"電子琴，鍵盤","Kieme":"鰓","Kies":"碎石","Kilogramm":"公斤","Kilometer":"公里","Kind":"小孩","Kinn":"下巴","Kino":"電影院","Kiosk":"書報攤","Kirche":"教堂","Kirmes":"園遊會","Kirsche":"櫻桃","Kissen":"枕頭，抱枕","Kiste":"箱子","Klammer":"夾子，括號","Klappe":"蓋板","Klasse":"班級，年級","Klassenzimmer":"教室","Klavier":"鋼琴","Klee":"三葉草","Kleid":"洋裝","Klempner":"水電工","Klinge":"刀刃","Klingel":"門鈴","Klinik":"醫院，診所","Klinke":"門把","Klippe":"懸崖","Klo":"廁所","Kloß":"丸子","Kloster":"修道院","Klotz":"木塊","Klub":"社團","Klumpen":"塊","Knabe":"男孩","Knäckebrot":"脆餅","Knie":"膝蓋","Knoblauch":"大蒜","Knöchel":"腳踝","Knochen":"骨頭","Knödel":"丸子","Knopf":"鈕扣，按鈕","Knospe":"花苞","Knoten":"結","Koch":"廚師","Koffer":"行李箱","Kohl":"高麗菜","Kohle":"煤炭","Kokosnuss":"椰子","Kollege":"同事","Komet":"彗星","Komma":"逗號","Kommissar":"警探","Kommode":"五斗櫃","Kompass":"指南針","Kompost":"堆肥","König":"國王","Königin":"女王","Konzert":"音樂會","Kopf":"頭","Kopfhörer":"耳機","Kopie":"影本","Korb":"籃子","Kork":"軟木","Korken":"軟木塞","Korn":"穀粒","Körper":"身體","Korridor":"走廊","Kostüm":"戲服","Kotelett":"豬排","Krabbe":"螃蟹","Krach":"噪音","Kragen":"衣領","Kralle":"爪子","Kran":"起重機","Krankenhaus":"醫院","Krankenschwester":"護士","Krankenwagen":"救護車","Kranz":"花環","Krater":"火山口","Kraut":"香草植物，藥草","Krawatte":"領帶","Krebs":"小龍蝦","Kreide":"粉筆","Kreis":"圓圈","Kreisel":"陀螺","Kreuz":"十字","Krippe":"托嬰中心，馬槽","Krokodil":"鱷魚","Krone":"王冠","Kröte":"蟾蜍","Krücke":"拐杖","Krug":"壺，罐子","Kruste":"外皮","Küche":"廚房","Kuchen":"蛋糕","Kuckuck":"布穀鳥","Kugel":"球","Kuh":"母牛","Kühlschrank":"冰箱","Küken":"小雞","Kumpel":"好朋友","Kunde":"顧客，客人","Kupfer":"銅","Kuppel":"圓頂","Kurbel":"曲柄","Kürbis":"南瓜","Kurve":"彎道","Kuscheltier":"絨毛玩具","Kuss":"親吻","Küste":"海岸","Kutsche":"馬車","Labor":"實驗室","Labyrinth":"迷宮","Lache":"水坑","Lachs":"鮭魚","Lack":"油漆","Ladegerät":"充電器","Laden":"商店","Lager":"倉庫，營地","Laken":"床單","Lama":"駱馬","Lamm":"小羊","Lampe":"燈","Land":"國家，鄉下","Landkarte":"地圖","Landstraße":"鄉間道路","Lappen":"抹布","Laptop":"筆電","Lärm":"噪音","Larve":"幼蟲","Laser":"雷射","Lasso":"套索","Laster":"卡車","Lastwagen":"卡車","Laterne":"燈籠，路燈","Latte":"木條","Laub":"落葉","Laubbaum":"闊葉樹","Laus":"蝨子","Lautsprecher":"喇叭","Lava":"岩漿","Lawine":"雪崩","Leben":"生命，生活","Leber":"肝臟","Lebkuchen":"薑餅","Leck":"漏洞","Leder":"皮革","Lehm":"黏土","Lehrer":"老師","Lehrerin":"女老師","Lehrling":"學徒","Leim":"膠水","Leine":"牽繩，繩子","Leiter":"梯子","Lenkrad":"方向盤","Leopard":"豹","Lerche":"雲雀","Leser":"讀者","Lexikon":"百科全書","Libelle":"蜻蜓","Licht":"光，燈","Lid":"眼皮","Lied":"歌","Lift":"電梯","Lilie":"百合","Limonade":"汽水","Linde":"椴樹","Lineal":"尺","Linie":"線","Link":"連結","Linse":"扁豆，鏡片","Lippe":"嘴唇","Liste":"清單","Loch":"洞","Locke":"捲髮","Löffel":"湯匙","Lokal":"餐廳","Lokomotive":"火車頭","Lorbeer":"月桂","Los":"彩券","Löwe":"獅子","Löwenzahn":"蒲公英","Luchs":"山貓","Lücke":"空隙","Luft":"空氣","Luftballon":"氣球","Luke":"艙口","Lunge":"肺","Mädchen":"女孩","Made":"蛆","Magen":"胃","Magier":"魔術師","Magnet":"磁鐵","Mahlzeit":"一餐","Mähne":"鬃毛","Mai":"五月","Mais":"玉米","Mama":"媽媽","Mami":"媽咪","Mammut":"長毛象","Mandarine":"橘子","Mandel":"杏仁，扁桃腺","Mann":"男人，丈夫","Mantel":"大衣","Mäppchen":"鉛筆盒","Mappe":"資料夾","Märchen":"童話","Marder":"貂","Margarine":"人造奶油","Marienkäfer":"瓢蟲","Marke":"品牌，郵票","Markt":"市場","Marmelade":"果醬","Marmor":"大理石","März":"三月","Marzipan":"杏仁糖","Maschine":"機器","Maske":"面具，口罩","Maskottchen":"吉祥物","Mast":"桅杆","Material":"材料","Matratze":"床墊","Matrose":"水手","Matsch":"爛泥","Matte":"墊子","Mauer":"牆","Maul":"嘴巴","Maulwurf":"鼴鼠","Maurer":"泥水匠","Maus":"老鼠，滑鼠","Mayonnaise":"美乃滋","Medaille":"獎牌","Medikament":"藥","Meer":"海","Meerschweinchen":"天竺鼠","Mehl":"麵粉","Meile":"英里","Meise":"山雀","Meister":"師傅，冠軍","Melodie":"旋律","Melone":"哈密瓜，西瓜","Mensch":"人","Menü":"套餐，選單","Messer":"刀子","Metall":"金屬","Metzger":"肉販","Mikrofon":"麥克風","Mikroskop":"顯微鏡","Mikrowelle":"微波爐","Milch":"牛奶","Mine":"礦坑，筆芯","Mineral":"礦物","Mineralwasser":"礦泉水","Minigolf":"迷你高爾夫","Minute":"分鐘","Mist":"糞肥","Mittag":"中午","Mitte":"中間","Mitternacht":"半夜","Mittwoch":"星期三","Möbel":"家具","Modell":"模型","Mofa":"輕型機車","Mohn":"罌粟","Monat":"月","Mönch":"和尚，修士","Mond":"月亮","Monitor":"螢幕","Monster":"怪物","Montag":"星期一","Moor":"沼澤","Moos":"青苔","Moped":"輕型機車","Mops":"巴哥犬","Morgen":"早上","Mosaik":"馬賽克","Moschee":"清真寺","Motor":"引擎","Motorrad":"機車","Motte":"蛾","Möwe":"海鷗","Mozzarella":"莫札瑞拉起司","Mücke":"蚊子","Mühle":"磨坊","Müll":"垃圾","Mülleimer":"垃圾桶","Müller":"磨坊主人","Mumie":"木乃伊","Mund":"嘴巴","Münze":"硬幣","Murmel":"彈珠","Muschel":"貝殼","Museum":"博物館","Musical":"音樂劇","Musik":"音樂","Muskel":"肌肉","Müsli":"穀片","Muster":"圖案","Mutter":"媽媽","Mütze":"毛帽","Nabel":"肚臍","Nachbar":"鄰居","Nachbarin":"女鄰居","Nachmittag":"下午","Nachricht":"訊息，新聞","Nacht":"夜晚","Nachtisch":"甜點","Nachttisch":"床頭櫃","Nacken":"後頸","Nadel":"針","Nadelbaum":"針葉樹","Nagel":"釘子，指甲","Nähe":"附近","Nahrung":"食物","Naht":"縫線","Name":"名字","Narbe":"疤痕","Narr":"傻瓜，小丑","Nase":"鼻子","Nashorn":"犀牛","Navi":"導航","Nebel":"霧","Neffe":"姪子，外甥","Nelke":"康乃馨","Nest":"鳥巢","Netz":"網子","Nichte":"姪女，外甥女","Nilpferd":"河馬","Not":"困境","Note":"成績，音符","November":"十一月","Nudel":"麵條","Null":"零","Nummer":"號碼","Nuss":"堅果","Ober":"服務生","Obst":"水果","Ochse":"閹牛，牛","Ofen":"烤箱，爐子","Ohr":"耳朵","Oktober":"十月","Öl":"油","Olive":"橄欖","Oma":"奶奶，外婆","Onkel":"叔叔，舅舅","Opa":"爺爺，外公","Orange":"柳橙","Ordner":"資料夾","Ordnung":"秩序","Orgel":"管風琴","Ort":"地方","Ozean":"海洋","Paar":"一對，情侶","Päckchen":"小包裹","Paddel":"槳","Paket":"包裹","Palast":"宮殿","Palette":"調色盤，棧板","Palme":"棕櫚樹","Pantoffel":"拖鞋","Panzer":"坦克，甲殼","Papa":"爸爸","Papagei":"鸚鵡","Papier":"紙","Pappe":"紙板","Paprika":"甜椒","Parfüm":"香水","Park":"公園","Parkplatz":"停車場","Partner":"夥伴","Party":"派對","Pass":"護照","Passagier":"乘客","Patient":"病人","Patrone":"墨水管，子彈","Pauke":"定音鼓","Pause":"休息，下課","Pedal":"踏板","Peitsche":"鞭子","Pelle":"皮","Pelz":"毛皮","Perle":"珍珠","Person":"人","Perücke":"假髮","Petersilie":"香芹","Pfad":"小路","Pfanne":"平底鍋","Pfannkuchen":"鬆餅","Pfau":"孔雀","Pfeffer":"胡椒","Pfefferminze":"薄荷","Pfeife":"哨子，菸斗","Pfeil":"箭","Pferd":"馬","Pfirsich":"桃子","Pflanze":"植物","Pflaster":"OK繃","Pflaume":"李子","Pflug":"犁","Pfosten":"柱子","Pfote":"腳掌","Pfütze":"水坑","Pickel":"青春痘","Picknick":"野餐","Pille":"藥丸","Pilot":"飛行員","Pilz":"蘑菇，菇類","Pinguin":"企鵝","Pinsel":"畫筆","Pinzette":"鑷子","Pirat":"海盜","Pistole":"手槍","Pizza":"披薩","Plakat":"海報","Planet":"行星","Plastik":"塑膠","Platte":"盤子，板子","Platz":"廣場，位子","Plätzchen":"小餅乾","Plural":"複數","Pokal":"獎盃","Polizei":"警察","Polizist":"警察","Polster":"坐墊","Pony":"小馬","Portemonnaie":"錢包","Post":"郵局，郵件","Postbote":"郵差","Poster":"海報","Praline":"夾心巧克力","Praxis":"診所","Preis":"價格，獎品","Prinz":"王子","Prinzessin":"公主","Propeller":"螺旋槳","Pudding":"布丁","Pudel":"貴賓狗","Puder":"蜜粉，爽身粉","Pulli":"毛衣","Pullover":"毛衣","Pult":"講台","Pulver":"粉末","Pumpe":"幫浦，打氣筒","Punkt":"點，句號","Pupille":"瞳孔","Puppe":"娃娃","Püree":"馬鈴薯泥，果泥","Puzzle":"拼圖","Pyjama":"睡衣","Pyramide":"金字塔","Quadrat":"正方形","Qualle":"水母","Qualm":"濃煙","Quark":"德式白乳酪，凝乳","Quatsch":"胡說八道","Quelle":"泉水，來源","Quittung":"收據","Quiz":"問答","Rabe":"烏鴉","Rad":"輪子，腳踏車","Radfahrer":"騎腳踏車的人","Radiergummi":"橡皮擦","Radieschen":"櫻桃蘿蔔","Radio":"收音機","Rahmen":"框","Rakete":"火箭","Rampe":"斜坡","Rand":"邊緣","Rasen":"草坪","Rassel":"搖鈴","Rathaus":"市政府","Rätsel":"謎語","Ratte":"大老鼠","Räuber":"強盜","Rauch":"煙","Raum":"房間，空間","Raupe":"毛毛蟲","Rechnung":"帳單","Rechteck":"長方形","Regal":"架子","Regel":"規則","Regen":"雨","Regenbogen":"彩虹","Regenschirm":"雨傘","Regenwurm":"蚯蚓","Reh":"狍子，小型的鹿","Reifen":"輪胎","Reihe":"排","Reis":"米飯","Reise":"旅行","Reißverschluss":"拉鍊","Reptil":"爬蟲類","Restaurant":"餐廳","Rettich":"白蘿蔔","Revolver":"左輪手槍","Rezept":"食譜，處方","Rhabarber":"大黃","Riegel":"門閂，巧克力棒","Riese":"巨人","Rind":"牛","Rinde":"樹皮","Ring":"戒指","Rippe":"肋骨","Ritter":"騎士","Robbe":"海豹","Roboter":"機器人","Rock":"裙子","Rohr":"管子","Rolle":"捲，角色","Roller":"滑板車","Rollladen":"鐵捲門","Roman":"小說","Rose":"玫瑰","Rosine":"葡萄乾","Rotkohl":"紫高麗菜","Rübe":"蘿蔔","Rücken":"背","Rucksack":"背包","Rüde":"公狗","Rudel":"狼群","Ruder":"槳，舵","Ruine":"廢墟","Rüssel":"象鼻","Rutsche":"溜滑梯","S-Bahn":"城市快鐵","Saal":"大廳","Sache":"東西","Sack":"麻袋","Saft":"果汁","Säge":"鋸子","Sahne":"鮮奶油","Saite":"弦","Salamander":"蠑螈","Salami":"義式臘腸","Salat":"沙拉，生菜","Salbe":"藥膏","Salto":"空翻","Salz":"鹽","Samen":"種子","Samstag":"星期六","Sand":"沙子","Sandale":"涼鞋","Sandwich":"三明治","Sänger":"歌手","Sanitäter":"救護員","Sarg":"棺材","Satellit":"衛星","Sattel":"馬鞍，坐墊","Satz":"句子","Sau":"母豬","Sauce":"醬汁","Sauerkraut":"酸菜","Säugetier":"哺乳類","Säugling":"嬰兒","Säule":"柱子","Sauna":"三溫暖","Saurier":"恐龍","Scanner":"掃描器","Schachspiel":"西洋棋","Schachtel":"盒子","Schädel":"頭骨","Schaf":"綿羊","Schäfer":"牧羊人","Schaffner":"車掌","Schal":"圍巾","Schale":"碗，果皮","Schalter":"開關，櫃檯","Schatten":"影子","Schatz":"寶藏，寶貝","Schaufel":"鏟子","Schaufenster":"櫥窗","Schaukel":"鞦韆","Schaukelpferd":"搖搖馬","Schaum":"泡沫","Scheibe":"片，玻璃窗","Scheitel":"髮線","Schemel":"小凳子","Schenkel":"大腿","Scherbe":"碎片","Schere":"剪刀","Scheune":"穀倉","Schiedsrichter":"裁判","Schienbein":"小腿","Schiene":"鐵軌","Schiff":"船","Schild":"牌子","Schildkröte":"烏龜","Schimmel":"白馬，黴菌","Schimpanse":"黑猩猩","Schinken":"火腿","Schirm":"雨傘","Schlafanzug":"睡衣","Schläfe":"太陽穴","Schlafzimmer":"臥室","Schläger":"球拍","Schlamm":"泥巴","Schlange":"蛇，隊伍","Schlauch":"水管","Schlaufe":"環","Schleier":"面紗","Schleife":"蝴蝶結","Schleim":"黏液","Schlinge":"套索","Schlitten":"雪橇","Schlittschuh":"溜冰鞋","Schlitz":"縫","Schloss":"城堡，鎖","Schlucht":"峽谷","Schluckauf":"打嗝","Schluss":"結尾","Schlüssel":"鑰匙","Schlüsselbein":"鎖骨","Schmerz":"疼痛","Schmetterling":"蝴蝶","Schmied":"鐵匠","Schminke":"化妝品","Schmutz":"髒污","Schnabel":"鳥嘴","Schnalle":"扣環","Schnauze":"口鼻","Schnecke":"蝸牛","Schnee":"雪","Schneeglöckchen":"雪花蓮","Schneider":"裁縫師","Schnipsel":"碎片","Schnitt":"切口","Schnitte":"一片麵包","Schnittlauch":"細香蔥","Schnitzel":"炸肉排","Schnorchel":"呼吸管","Schnuller":"奶嘴","Schnupfen":"流鼻水，鼻塞","Schnur":"細繩，繩子","Schnurrbart":"八字鬍","Schnürsenkel":"鞋帶","Schokolade":"巧克力","Schornstein":"煙囪","Schoß":"（坐著時的）大腿","Schramme":"擦傷","Schrank":"櫃子","Schranke":"柵欄","Schraube":"螺絲","Schraubenzieher":"螺絲起子","Schrei":"尖叫","Schreibtisch":"書桌","Schreiner":"木匠","Schrift":"字跡，字體","Schritt":"腳步","Schrott":"廢鐵","Schubkarre":"手推車","Schublade":"抽屜","Schuh":"鞋子","Schule":"學校","Schüler":"學生","Schulranzen":"書包","Schultasche":"書包","Schulter":"肩膀","Schuppen":"倉庫，棚子","Schürze":"圍裙","Schuss":"射擊","Schüssel":"碗","Schutz":"保護","Schwager":"姊夫，妹夫","Schwalbe":"燕子","Schwamm":"海綿","Schwan":"天鵝","Schwanz":"尾巴","Schwarm":"蜂群，魚群，暗戀對象","Schwein":"豬","Schweiß":"汗","Schwert":"劍","Schwester":"姊姊，妹妹","Seehund":"海豹","Segel":"帆","Segelschiff":"帆船","Sehne":"肌腱","Seide":"絲綢","Seife":"肥皂","Seil":"繩子","Seite":"頁，旁邊","Sekunde":"秒","Senf":"黃芥末醬","September":"九月","Serviette":"餐巾紙","Sessel":"單人沙發","Shampoo":"洗髮精","Shirt":"T恤","Shop":"商店","Sieb":"篩子","Siedlung":"社區","Siegel":"封印，印章","Signal":"信號","Silber":"銀","Sirene":"警笛","Sirup":"糖漿","Skateboard":"滑板","Skelett":"骨骼","Ski":"滑雪板","Skizze":"草圖","Socke":"襪子","Sofa":"沙發","Sohle":"鞋底","Sohn":"兒子","Soldat":"士兵","Sommer":"夏天","Song":"歌曲","Sonnabend":"星期六","Sonne":"太陽","Sonntag":"星期日","Soße":"醬汁","Spagat":"劈腿","Spange":"髮夾，牙套","Spargel":"蘆筍","Spaß":"樂趣","Spaten":"鐵鍬","Spatz":"麻雀","Spaziergang":"散步","Specht":"啄木鳥","Speck":"培根","Speer":"長矛","Speichel":"口水","Speicher":"閣樓，記憶體","Speise":"菜餚","Spiegel":"鏡子","Spiel":"遊戲，比賽","Spielzeug":"玩具","Spieß":"烤肉串","Spinat":"菠菜","Spinne":"蜘蛛","Spion":"間諜","Spirale":"螺旋","Spitzer":"削鉛筆機","Splitter":"碎片","Sport":"運動","Sprache":"語言","Springseil":"跳繩","Spritze":"針筒","Sprudel":"氣泡水","Sprung":"跳躍","Spucke":"口水","Spüle":"水槽","Spur":"足跡，車道","Stab":"棒子","Stachel":"刺","Stadion":"體育場","Stadt":"城市，市區","Stahl":"鋼","Stall":"畜舍","Stamm":"樹幹","Stange":"竿子","Stängel":"莖","Stapel":"一疊","Star":"明星","Station":"車站","Statue":"雕像","Stau":"塞車","Staub":"灰塵","Stausee":"水庫","Steak":"牛排","Steckdose":"插座","Stecker":"插頭","Steg":"小橋，碼頭","Stein":"石頭","Stempel":"印章","Stern":"星星","Steuer":"方向盤","Stich":"叮咬","Sticker":"貼紙","Stiefel":"靴子","Stiel":"柄","Stier":"公牛","Stift":"筆","Stimme":"聲音","Stirn":"額頭","Stirnband":"頭帶","Stock":"棍子","Stockwerk":"樓層","Stoff":"布料","Stopfen":"塞子","Stöpsel":"塞子","Storch":"白鸛","Strahl":"光線","Strähne":"一縷頭髮","Strand":"海灘","Straße":"街道","Straßenbahn":"路面電車","Strauch":"灌木","Strauß":"花束","Strecke":"路段","Streich":"惡作劇","Streichholz":"火柴","Streifen":"條紋","Streit":"吵架","Strich":"線條","Strick":"繩子","Stroh":"稻草","Strohhalm":"吸管","Strom":"電，河流","Strudel":"漩渦，蘋果捲","Strumpf":"長襪","Strumpfhose":"褲襪","Stück":"塊","Student":"大學生","Stufe":"台階","Stuhl":"椅子","Stunde":"小時，一堂課","Sturm":"暴風雨","Stute":"母馬","Süden":"南方","Sumpf":"沼澤","Supermarkt":"超市","Suppe":"湯","Sweatshirt":"運動衫","T-Shirt":"T恤","Tablet":"平板","Tablett":"托盤","Tablette":"藥片","Tacho":"時速表","Tafel":"黑板","Tag":"天，白天","Taifun":"颱風","Taille":"腰","Tal":"山谷","Tank":"油箱","Tankstelle":"加油站","Tanne":"冷杉","Tante":"阿姨，姑姑","Tanz":"舞蹈","Tapete":"壁紙","Tasche":"包包，口袋","Taschenlampe":"手電筒","Tasse":"杯子","Tastatur":"鍵盤","Taste":"按鍵","Taube":"鴿子","Taxi":"計程車","Team":"團隊","Teddy":"泰迪熊","Tee":"茶","Teenager":"青少年","Teich":"池塘","Teig":"麵團","Telefon":"電話","Teller":"盤子","Tempel":"廟","Temperatur":"溫度","Tennis":"網球","Teppich":"地毯","Terrasse":"露台","Teufel":"魔鬼","Text":"文章，課文","Theater":"劇院","Theke":"吧台","Thermometer":"溫度計","Thermosflasche":"保溫瓶","Thron":"王座","Ticket":"票","Tier":"動物","Tiger":"老虎","Tinte":"墨水","Tisch":"桌子","Tischler":"木匠","Tochter":"女兒","Toilette":"廁所","Tomate":"番茄","Ton":"聲音，音調","Tonne":"垃圾桶，公噸","Top":"背心","Topf":"鍋子","Tor":"大門，球門","Tornado":"龍捲風","Torte":"鮮奶油蛋糕","Torwart":"守門員","Tracht":"傳統服裝","Traktor":"曳引機","Trampolin":"彈跳床","Träne":"眼淚","Traube":"葡萄","Traum":"夢","Treppe":"樓梯","Trichter":"漏斗","Trikot":"球衣","Trommel":"鼓","Trompete":"小號","Tropfen":"水滴","Truhe":"大木箱","Tube":"軟管","Tuch":"布","Tümpel":"水塘","Tunnel":"隧道","Tür":"門","Turban":"頭巾","Turm":"塔","Tüte":"塑膠袋","U-Bahn":"捷運","U-Boot":"潛水艇","Übung":"練習","Ufer":"岸邊","Uhr":"時鐘，手錶","Uhu":"鵰鴞","Umhang":"斗篷","Umschlag":"信封","Unfall":"意外","Ungeheuer":"怪物","Uniform":"制服","Unkraut":"雜草","Unterhose":"內褲","Unwetter":"暴風雨","Urkunde":"證書","Urlaub":"假期","Urwald":"原始森林","Vampir":"吸血鬼","Vanille":"香草","Vase":"花瓶","Vater":"爸爸","Vegetarier":"素食者","Veilchen":"紫羅蘭","Ventilator":"電風扇","Veranda":"陽台","Verkäuferin":"女店員","Verkehr":"交通","Vetter":"表兄弟，堂兄弟","Video":"影片","Vieh":"牲畜","Viereck":"四邊形","Villa":"別墅","Vogel":"鳥","Vogelscheuche":"稻草人","Volleyball":"排球","Vollkornbrot":"全麥麵包","Vorhang":"窗簾","Vormittag":"上午","Vulkan":"火山","Waage":"秤","Wachs":"蠟","Wade":"小腿肚","Waffe":"武器","Waffel":"格子鬆餅","Wagen":"車子","Waggon":"車廂","Waise":"孤兒","Wal":"鯨魚","Wald":"森林","Walnuss":"核桃","Walross":"海象","Wand":"牆壁","Wange":"臉頰","Wanne":"浴缸","Wanze":"臭蟲","Wappen":"徽章","Wärme":"溫暖","Warze":"疣","Waschbecken":"洗手台","Waschmaschine":"洗衣機","Wasser":"水","Wasserhahn":"水龍頭","Watte":"棉花","Wecker":"鬧鐘","Weg":"路","Weide":"牧場，柳樹","Wein":"葡萄酒","Weißbrot":"白麵包","Weißkohl":"高麗菜","Weizen":"小麥","Welle":"波浪","Wellensittich":"虎皮鸚鵡","Welpe":"小狗","Welt":"世界","Weltall":"宇宙","Weltraum":"太空","Werkstatt":"工作室，修車廠","Werkzeug":"工具","Wespe":"黃蜂","Weste":"背心","Westen":"西方","Wetter":"天氣","Wiege":"搖籃","Wiese":"草地","Wiesel":"黃鼠狼","Wild":"野生動物","Wimper":"睫毛","Wind":"風","Windel":"尿布","Winter":"冬天","Wippe":"翹翹板","Woche":"星期","Wohnung":"公寓","Wohnzimmer":"客廳","Wolf":"狼","Wolke":"雲","Wolle":"毛線","Wort":"單字","Wörterbuch":"字典","Wrack":"殘骸","Wunde":"傷口","Würfel":"骰子，立方體","Wurm":"蟲子，蠕蟲","Wurst":"香腸","Würstchen":"小香腸","Wurzel":"根","Wüste":"沙漠","Yacht":"遊艇","Zahl":"數字","Zahn":"牙齒","Zahnbürste":"牙刷","Zange":"鉗子","Zapfen":"松果","Zaun":"圍籬","Zebra":"斑馬","Zecke":"壁蝨","Zeh":"腳趾","Zehe":"腳趾","Zeile":"一行字","Zeit":"時間","Zeitschrift":"雜誌","Zeitung":"報紙","Zelt":"帳篷","Zement":"水泥","Zeppelin":"飛艇","Zettel":"紙條","Zeug":"東西","Zeugnis":"成績單","Ziege":"山羊","Ziegel":"磚塊","Ziffer":"數字","Zimmer":"房間","Zimt":"肉桂","Zipfelmütze":"尖頂帽","Zirkel":"圓規","Zirkus":"馬戲團","Zitrone":"檸檬","Zoo":"動物園","Zopf":"辮子","Zucchini":"櫛瓜","Zucker":"糖","Zug":"火車","Zugvogel":"候鳥","Zunge":"舌頭","Zweig":"樹枝","Zwerg":"小矮人","Zwieback":"烤麵包乾","Zwiebel":"洋蔥","Zwilling":"雙胞胎","Zwinger":"狗籠","Zylinder":"圓柱，高禮帽"};
const ZH_V={"sein":"是","haben":"有","werden":"變成，成為","sagen":"說","sehen":"看，看見","machen":"做","tun":"做","wollen":"想要","können":"能，會","gehen":"走，去","wissen":"知道","kommen":"來","müssen":"必須","leben":"生活，活","denken":"想，認為","hören":"聽，聽到","finden":"找到，覺得","lassen":"讓，留下","geben":"給","reden":"說話，談","passieren":"發生","helfen":"幫助","nehmen":"拿，取，搭（車）","bringen":"帶來，送","verstehen":"了解，懂","sprechen":"說，講","essen":"吃","bleiben":"留下，待","fragen":"問","sterben":"死","glauben":"相信，認為","versuchen":"嘗試","brauchen":"需要","halten":"握住，停下，做（報告）","warten":"等","treffen":"遇見，見面","erzählen":"講述","verlieren":"弄丟，失去，輸","fahren":"開車，搭車，騎車","kennen":"認識","bekommen":"得到，收到","fallen":"掉落，跌倒","vergessen":"忘記","arbeiten":"工作","suchen":"找，尋找","spielen":"玩，演奏","schaffen":"完成，做到","schlafen":"睡覺","zeigen":"展示，指出","holen":"拿來，去拿","retten":"救","laufen":"跑，走","entschuldigen":"道歉，原諒","trinken":"喝","verlassen":"離開","verschwinden":"消失","schreiben":"寫","stellen":"放，擺","gefallen":"喜歡","anrufen":"打電話","lernen":"學習","nennen":"稱呼，叫做","kriegen":"得到，收到","rufen":"叫，喊","lesen":"讀，閱讀","schicken":"寄，送","kaufen":"買","bitten":"請求","erinnern":"記得，提醒","setzen":"放，坐下","bezahlen":"付錢","funktionieren":"運作","gewinnen":"贏，獲得","dürfen":"可以","erwarten":"期待，預期","fangen":"抓，接住","erklären":"解釋","benutzen":"使用","verkaufen":"賣","versprechen":"答應，承諾","heiraten":"結婚","ändern":"改變，修改","aufhören":"停止","tragen":"穿，戴，搬","anfangen":"開始","verdienen":"賺錢","schlagen":"打，打敗","schließen":"關，關閉","verletzen":"受傷，傷害","geschehen":"發生","kümmern":"照顧","vorstellen":"介紹，想像","verstecken":"藏，躲","mögen":"喜歡","stehlen":"偷","fliegen":"飛，搭飛機","fühlen":"感覺","entscheiden":"決定","schießen":"射擊，射門","zerstören":"破壞，摧毀","erfahren":"得知","folgen":"跟隨","lügen":"說謊","lachen":"笑","beginnen":"開始","erreichen":"達到，趕上","brechen":"打破，斷","legen":"放","schauen":"看","vermissen":"想念","öffnen":"打開","verändern":"改變","werfen":"丟，扔","bauen":"建造，蓋","erkennen":"認出","erwischen":"抓到，趕上","nachdenken":"思考","tanzen":"跳舞","mitnehmen":"帶走，帶去","besuchen":"拜訪，參觀","herausfinden":"查出，發現","wohnen":"住","singen":"唱歌","beenden":"結束","verlieben":"愛上","verbringen":"度過","überraschen":"給驚喜","verpassen":"錯過","hoffen":"希望","erhalten":"收到，得到","erlauben":"允許","überlegen":"考慮","antworten":"回答","verraten":"洩漏，背叛","einladen":"邀請","rennen":"跑","verzeihen":"原諒","teilen":"分享，分","feiern":"慶祝","dauern":"持續","scheinen":"照耀，似乎","freuen":"高興","raten":"猜，建議","schreien":"大叫，尖叫","passen":"適合，合身","kosten":"花費，值","mitbringen":"帶來","aufgeben":"放棄","aufpassen":"注意，小心","erleben":"經歷","wünschen":"希望，祝","stören":"打擾","vorbereiten":"準備","steigen":"爬上，上升","wählen":"選擇，投票","weinen":"哭","lösen":"解決","kennenlernen":"認識","merken":"發覺，記住","schneiden":"切，剪","fernsehen":"看電視","entdecken":"發現","landen":"降落","träumen":"做夢，夢想","besprechen":"討論","abholen":"接人，領取","unterhalten":"聊天","bestellen":"訂購，點餐","anziehen":"穿","zurückkommen":"回來","mitkommen":"一起來","genießen":"享受","lächeln":"微笑","fliehen":"逃走","reparieren":"修理","bemerken":"注意到","kochen":"煮，做飯","ausgehen":"出門，出去玩","schenken":"送","unterschreiben":"簽名","springen":"跳","streiten":"吵架","bestehen":"通過","reisen":"旅行","wachsen":"長大，成長","probieren":"試，嚐","verbieten":"禁止","aufstehen":"起床，站起來","ankommen":"抵達","zuhören":"聽","packen":"打包","anbieten":"提供","fressen":"吃","zählen":"數，算","beantworten":"回答","erscheinen":"出現","übersetzen":"翻譯","aufwachen":"醒來","begegnen":"遇見","schweigen":"沉默","aufmachen":"打開","studieren":"讀大學","erfinden":"發明","waschen":"洗","beißen":"咬","telefonieren":"講電話","riechen":"聞","wiederholen":"重複","verabschieden":"道別","weglaufen":"逃跑","leihen":"借","trainieren":"訓練，練習","üben":"練習","streichen":"粉刷，塗","beschreiben":"描述","präsentieren":"報告，展示","wecken":"叫醒","abgeben":"交出，繳交","anschauen":"看","malen":"畫","einschlafen":"睡著","brennen":"燃燒","aussteigen":"下車","ausgeben":"花錢","aufwachsen":"長大","mitmachen":"參加，一起做","gelingen":"成功","einkaufen":"購物，買東西","ausmachen":"關掉","organisieren":"安排，籌辦","vorbeikommen":"順道過來","schmecken":"嚐起來，好吃","diskutieren":"討論","duschen":"淋浴，洗澡","empfehlen":"推薦","zurückgeben":"歸還","erschrecken":"嚇到，嚇一跳","putzen":"打掃，擦","vergleichen":"比較","verbessern":"改善，改正","einsteigen":"上車","korrigieren":"改正，批改","klingeln":"按鈴，響","losgehen":"出發，開始","wegwerfen":"丟掉","aufräumen":"整理，收拾","stechen":"刺，叮","zurückrufen":"回電","ausprobieren":"試試看","zeichnen":"畫","fotografieren":"拍照","backen":"烤","stattfinden":"舉行","sinken":"下沉，下降","abfahren":"出發，開走","verreisen":"去旅行","frühstücken":"吃早餐","vorlesen":"朗讀","wegfahren":"離開，出遠門","aufschreiben":"寫下","teilnehmen":"參加","klettern":"爬，攀登","kriechen":"爬行","schleichen":"潛行，偷溜","wandern":"健行，登山","einpacken":"打包，包裝","anmachen":"打開","anmelden":"報名，登入","regnen":"下雨","zumachen":"關上","auspacken":"拆開，打開行李","ausfüllen":"填寫","stolpern":"絆倒","schmelzen":"融化","losfahren":"出發","aufladen":"充電","abbiegen":"轉彎","gießen":"澆水，倒","aufessen":"吃完","hereinkommen":"進來","hinfallen":"跌倒","ausrutschen":"滑倒","abschreiben":"抄寫，抄襲","ausschlafen":"睡飽","austrinken":"喝完","abwaschen":"洗碗","hochladen":"上傳","schneien":"下雪","umsteigen":"轉車，轉乘","herunterladen":"下載","auswandern":"移民","chatten":"線上聊天","stehen":"站，站著","sitzen":"坐，坐著","liegen":"躺，放著","heißen":"叫做","schwimmen":"游泳","ziehen":"拉，搬家","sammeln":"收集","rechnen":"計算","hängen":"掛","spazieren gehen":"散步","aussehen":"看起來","sollen":"應該","möchten":"想要"};
const ZH_S={}; `%%DATA:zh_saetze%%`.split("\n").forEach(l=>{ const i=l.indexOf("|"); if(i>0) ZH_S[l.slice(0,i).trim()]=l.slice(i+1).trim(); });   // ganze Saetze auf Chinesisch (Schluessel = d.speak), nur Gruppen mit zh
function fullSent(d){ const m=/<div class="sentence"[^>]*>([\s\S]*?)<\/div>/.exec(d&&d.prompt||""); if(!m) return ""; let i=0; const f=d.fills||[d.correct];   // Satz der Karte mit eingesetzter Loesung
  return m[1].replace(/<span class="blank">\?<\/span>/g,()=>{ const x=f[i++]; return x==null?d.correct:x; }).replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(); }
// Namen in Beispielsaetzen je Spielerin tauschen (CFG.nameSwap, z. B. Olivia sieht "Mia" statt "Olivia").
// Steht der Name der anderen schon irgendwo auf der Karte, bleibt die Karte unveraendert (sonst "Mia und Mia").
function nameRe(n,g){ return new RegExp("\\b"+n+"(?=s?\\b)",g?"g":""); }
// CFG.nameMap (neue Gruppen mit Vorlage Mia & Olivia): Beispielnamen fest ersetzen, z. B. {"Mia":"Ana","Olivia":"Bo"}, alle Namen gleichzeitig.
const nameAlt=m=>new RegExp("\\b("+Object.keys(m).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")(?=s?\\b)","g");
function nameSwap(d,it){ if(!d) return d; let m=null; const p=S&&S.playerName;
  if(CFG.namenRunde&&CFG.namenRunde.basis){ const R=CFG.namenRunde, pool=it&&it.kind==="poss3"?(it.gp==="er"?R.jungen:R.maedchen):R.maedchen.concat(R.jungen);   // alle Klassenkameraden abwechselnd in den Saetzen (Mike 2026-10-06); sein/ihr passend zum Geschlecht
    const n=pool[Math.floor(Math.random()*pool.length)]; if(n!==R.basis) m={[R.basis]:n}; }
  else if(CFG.nameMap&&Object.keys(CFG.nameMap).length) m=CFG.nameMap;
  else if(CFG.nameSwap&&p&&CFG.nameSwap[p]) m={[p]:CFG.nameSwap[p]};
  if(!m) return d; const txt=JSON.stringify(d), ks=Object.keys(m);
  if(!ks.some(n=>nameRe(n).test(txt))) return d;
  if(!CFG.nameMap&&!CFG.namenRunde&&ks.some(n=>nameRe(m[n]).test(txt))) return d;   // Mia & Olivia: Karten mit beiden Namen bleiben (Mike)
  if(!CFG.nameMap&&!CFG.namenRunde&&/Jahre alt|(wird|wirst|werde|ist|bist|bin) ((im|nächste) \w+ )?(zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn)\b/.test(txt)) return d;   // Altersangaben passen nur zur echten Person
  const re=nameAlt(m), f=x=>typeof x==="string"?x.replace(re,n=>m[n]):x, o={};
  for(const k in d){ const v=d[k]; o[k]=Array.isArray(v)?v.map(f):(k==="tiles"&&v)?Object.assign({},v,{fixed:f(v.fixed),tiles:v.tiles.map(f)}):f(v); }
  o._orig=d; o._sw=m; return o; }
// Satz-Kaertchen: andere richtige Reihenfolge (Mittelfeld) zaehlt auch; Schluessel = Loesung ohne Namenstausch
const SATZ2={"Wo wohnt Olivia jetzt?":["Wo wohnt jetzt Olivia?"],"dass der Film um acht anfängt.":["dass um acht der Film anfängt."],"wenn seine Mannschaft am Samstag gewinnt.":["wenn am Samstag seine Mannschaft gewinnt."],
  "ob Ben heute kommt.":["ob heute Ben kommt."],"ob Mia mich mag.":["ob mich Mia mag."],"Pizza isst Ben am liebsten.":["Pizza isst am liebsten Ben."],"Abends liest meine Mutter gern.":["Abends liest gern meine Mutter."],
  "In Deutschland essen viele Leute Brot zum Frühstück.":["In Deutschland essen Brot zum Frühstück viele Leute."],"ob das Spiel um vier beginnt.":["ob um vier das Spiel beginnt."]};
function satzOk(d,s){ if(s===d.correct) return true; let a=SATZ2[(d._orig||d).correct]||[]; if(d._sw) a=a.map(x=>x.replace(nameAlt(d._sw),n=>d._sw[n])); return a.includes(s); }
const EN_N={}; `%%DATA:en_nomen%%`.split("\n").forEach(l=>{ const i=l.indexOf("|"); if(i>0) EN_N[l.slice(0,i).trim()]=l.slice(i+1).trim(); });   // englische Bedeutung der Nomen (nur Gruppen mit CFG.en)
function enHtml(it,d){ if(/^(perf|prat|pres|modal|order|cloze|nsatz|komp|fehler)$/.test(it.kind)) return ""; const w=it.kind==="adj"?it.w:(it.kind==="case"?d.w:it.word), e=w&&EN_N[w];   // nach der Antwort: "der Tisch: table"
  return e ? '<span class="why" lang="en" style="margin-top:4px;">'+(G[w]?G[w]+" ":"")+w+": "+esc(e)+"</span>" : ""; }
function zhHtml(it,d){ if(CFG.en) return enHtml(it,d); if(!CFG.zh) return ""; let w=null, zh="";   // CFG.zh: liest diese Gruppe Chinesisch?
  if(/^(perf|prat|pres|modal)$/.test(it.kind)){ w=it.word; zh=(typeof ZH_V!=="undefined"&&ZH_V[w])||""; }
  else { w=it.kind==="adj"?it.w:(it.kind==="case"?d.w:it.word); zh=(w&&ZH_N[w])||""; }
  const D=(d&&d._orig)||d; let zs=(D&&((D.speak&&ZH_S[String(D.speak).trim()])||ZH_S[fullSent(D)]))||"";
  if(zs&&d&&d._sw) zs=zs.replace(nameAlt(d._sw),n=>d._sw[n]);   // gleicher Namenstausch im Chinesischen   // fester Satz (d.speak) oder zusammengesetzter Satz (Praepositionen, Pronomen, Adjektive)   // der ganze Satz auf Chinesisch (Saetze der Themen Perfekt bis Relativsaetze)
  return (zh ? '<span class="why" lang="zh-Hant" style="margin-top:4px;">'+w+"："+zh+"</span>" : "")+(zs ? '<span class="why" lang="zh-Hant" style="margin-top:4px;">'+zs+"</span>" : ""); }
// ===== Stufe 15 (Perfekt) + 16 (Präteritum) =====
// Zeile: Infinitiv|Präteritum ("-" = regelmäßig)|Partizip II|Hilfsverb (s/h)|trennbarer Teil|Sätze (Person:Satz; ...)|Extras
// Reihenfolge = Häufigkeit (OpenSubtitles-Wortliste, de_50k): häufige Verben kommen zuerst dran.
// Extras: nf = kein Perfekt (Modalverben), xw= falsches Partizip, wk= falsche -te-Form, p3=Präsens sg/pl als 3. Falle
const VERB_DATA=`
%%DATA:verben%%`;
const AUXF={s:{"1s":"bin","2s":"bist","3s":"ist","1p":"sind","2p":"seid","3p":"sind"},h:{"1s":"habe","2s":"hast","3s":"hat","1p":"haben","2p":"habt","3p":"haben"}};
function vStem(inf){ return /(er|el)n$/.test(inf)||/[^e]n$/.test(inf) ? inf.slice(0,-1) : inf.slice(0,-2); }
function vPl(x){ return x+(/e$/.test(x)?"n":"en"); }   // Präteritum wir/sie: ging -> gingen, wurde -> wurden
function vTe(stem){ return stem+(/[td]$/.test(stem)?"ete":"te"); }
const VERBS=VERB_DATA.trim().split("\n").map((l,rank)=>{ const f=l.split("|");
  const v={inf:f[0], prat:f[1]==="-"?null:f[1], part:f[2]||null, aux:f[3]||null, sep:f[4]||"", rank:rank, nf:false, xw:null, wk:null, p3:null};
  v.sents=f[5].split(";").map(s=>{ const i=s.indexOf(":"); return {p:s.slice(0,i), t:s.slice(i+1)}; });
  f.slice(6).forEach(x=>{ if(x==="nf") v.nf=true; else if(x.startsWith("xw=")) v.xw=x.slice(3); else if(x.startsWith("wk=")) v.wk=x.slice(3); else if(x.startsWith("p3=")) v.p3=x.slice(3).split("/"); });
  v.core=v.sep ? v.inf.slice(v.sep.length) : v.inf;
  v.irr=!!v.prat && (v.nf || v.prat!==vTe(vStem(v.core)));      // unregelmäßiges Präteritum -> kommt in Stufe 16
  return v; });
const VBY={}; VERBS.forEach(v=>VBY[v.inf]=v);
function wrongPart(v){ if(v.xw) return v.xw;
  if(v.sep&&v.irr){ const st=vStem(v.core); return v.sep+"ge"+st+(/[td]$/.test(st)?"et":"t"); }   // aufgestanden -> aufgesteht, angerufen -> angeruft
  if(v.sep) return "ge"+v.sep+v.part.slice(v.sep.length).replace(/^ge/,"");         // aufgeräumt -> geaufräumt
  if(!/^ge/.test(v.part)) return "ge"+v.part;                                        // besucht -> gebesucht, studiert -> gestudiert
  const st=vStem(v.inf), reg="ge"+st+(/(er|el)$/.test(st)?"n":"en"), irr="ge"+st+(/[td]$/.test(st)?"et":"t");
  const w=v.prat&&v.irr ? irr : reg;                                                 // gegangen -> gegeht, gemacht -> gemachen
  return w!==v.part ? w : (w===irr?reg:irr); }
function perfSents(v){ return v.nf?[]:v.sents.filter(s=>s.t.includes("{A}")&&s.t.includes("{P}")); }
function pratSents(v){ return v.sents.filter(s=>/^(1s|3s|1p|3p)$/.test(s.p)).map(s=>({p:s.p, t:s.t.includes("{V}")?s.t:s.t.replace("{A}","{V}").replace(" {P}",v.sep?" "+v.sep:"")})); }
function pratForm(x,p){ return (p==="1p"||p==="3p") ? vPl(x) : x; }
const VERGANGEN=/\b(gestern|vorgestern|letzte[nrs]?|früher|damals|neulich|vorhin|vor (einer|einem|zwei|drei|vier|fünf|zehn|\d+) \w+)\b/i;   // "als" nicht: "Als Kind darf ich ..." waere richtig   // Satz sagt selbst, dass es vorbei ist
function pratOpts(v,p,t){ const corr=pratForm(v.prat,p);
  let weak=pratForm(v.wk||vTe(vStem(v.core)),p);
  if(!v.wk&&weak===pratForm(v.prat.replace(/a/,"ä").replace(/o/,"ö").replace(/u/,"ü"),p)) weak=pratForm(vTe(v.prat),p);   // könnte/müsste/dürfte (Konjunktiv II) ergäben einen richtigen Satz
  const pl=p==="1p"||p==="3p", person=pl?v.prat:vPl(v.prat);   // falsche Person: Olivia konnten / wir konnte
  let third = !v.p3 ? pratForm(vTe(v.prat),p) : (!t||VERGANGEN.test(t)) ? (p==="1s"&&v.p3[2]?v.p3[2]:v.p3[pl?1:0]) : person;  // ging -> gingte; Präsens als Falle nur, wenn der Satz klar Vergangenheit ist
  if(third===weak||third===corr) third=person;
  return [corr,weak,third]; }
function sentHtml(t){ return t.replace(/\{[APV]\}/g,'<span class="blank">?</span>'); }
function capAt0(t,word){ return /^\{[AV]\}/.test(t) ? word.charAt(0).toUpperCase()+word.slice(1) : word; }
function auxRule(v){ if(v.aux==="h") return "Die meisten Verben: haben (auch mit Akkusativ: etwas legen, ändern, anfangen).";
  if(v.core==="sein"||v.core==="bleiben") return "sein und bleiben: immer mit sein.";
  if(/^(passieren|geschehen|gelingen|begegnen)$/.test(v.inf)) return "passieren, geschehen, gelingen, begegnen: mit sein.";
  return "Bewegung (Ortswechsel) oder Veränderung (ohne Akkusativ): sein."; }
function partRule(v){ if(v.inf==="hängen") return " Etwas irgendwohin hängen (Akkusativ): gehängt. Ohne Akkusativ (Das Bild hängt an der Wand): gehangen.";   // Pruefer 2026-11-13
  if(/ $/.test(v.sep)) return " Zwei Wörter: nur gehen ändert sich ("+v.part+").";   // spazieren gehen (Mike 2026-11-13)
  if(v.sep) return v.part.slice(v.sep.length,v.sep.length+2)==="ge" ? " Trennbares Verb: ge steht in der Mitte ("+v.part+")." : " Trennbares Verb ohne ge ("+v.part+", wie "+v.part.slice(v.sep.length)+").";
  if(!/^ge/.test(v.part)){ if(/ieren$/.test(v.inf)) return " Verben auf -ieren: kein ge- ("+v.part+").";   // Mike/Pruefer 2026-11-10: frueher pauschal "Kein ge- bei … über-, unter-, wieder-" (falsch, wiedersehen ist trennbar)
    if(/^(be|ver|er|ent|emp|zer)/.test(v.inf)) return " Kein ge- bei be-, ver-, er-, ent-, emp-, zer- ("+v.part+").";
    return " Dieses Verb ist nicht trennbar: kein ge- ("+v.part+")."; }
  return ""; }
function verbCard(it){ const v=VBY[it.word];
  if(it.kind==="perf"){ const ss=perfSents(v), s=ss[Math.floor(Math.random()*ss.length)];
    const a=AUXF[v.aux][s.p], oa=AUXF[v.aux==="s"?"h":"s"][s.p], wp=wrongPart(v);
    const opt=(x,y)=>x+" … "+y, correct=opt(a,v.part);
    const stamm=v.inf+(v.prat?", "+v.prat+(v.sep?" "+v.sep:""):"")+", "+AUXF[v.aux]["3s"]+" "+v.part;
    return {prompt:'<div class="hint">Perfekt: haben oder sein?</div><div class="word" style="font-size:clamp(24px,7vw,34px)">'+v.inf+'</div><div class="sentence" style="margin-top:10px">'+sentHtml(s.t)+'</div>',
      options:shuffle([correct,opt(oa,v.part),opt(a,wp),opt(oa,wp)]), correct:correct, scaffold:auxRule(v),
      explain:stamm+". "+auxRule(v)+partRule(v), speak:s.t.replace("{A}",capAt0(s.t,a)).replace("{P}",v.part), blankFill:true,
      fills:[capAt0(s.t,a),v.part], typed:[a+" "+v.part].concat(v.part==="kennengelernt"?[a+" kennen gelernt"]:[]), typedHint:"z. B. habe gemacht"}; }
  const ss=pratSents(v), s=ss[Math.floor(Math.random()*ss.length)], o=pratOpts(v,s.p,s.t), corr=o[0];
  return {prompt:'<div class="hint">Präteritum</div><div class="word" style="font-size:clamp(24px,7vw,34px)">'+v.inf+'</div><div class="sentence" style="margin-top:10px">'+sentHtml(s.t)+'</div>',
    options:shuffle(o.slice()), correct:corr, scaffold:"Präteritum: ging, kam (neuer Vokal) oder hatte, konnte (-te)",
    explain:v.inf+", "+v.prat+(v.sep?" "+v.sep:"")+(v.part?", "+AUXF[v.aux]["3s"]+" "+v.part:"")+". "+(s.p==="1p"||s.p==="3p"?(/e$/.test(v.prat)?"wir/sie: + n.":"wir/sie: + en."):"ich und er/sie/es: keine Endung."),
    speak:s.t.replace("{V}",capAt0(s.t,corr)), blankFill:true, fills:[capAt0(s.t,corr)], typed:[corr], typedHint:"z. B. ging"}; }
function fillBlanks(d){ const bl=document.querySelectorAll("#promptBox .blank"); const f=d.fills||[d.correct];
  for(let i=0;i<bl.length;i++){ if(f[i]!=null){ bl[i].textContent=f[i]; bl[i].classList.add("filled"); } } }

// ===== Mia & Olivia: Stufen 7-10 mit Alltagsnomen und wechselnden Satzmustern =====
const W_KLO=[{pre:"Ich muss mal",prep:"auf",c:"akk",h:"Wohin?",pool:["Klo","Toilette"],kurz:true},{pre:"Papa ist gerade",prep:"auf",c:"dat",h:"Wo?",pool:["Klo","Toilette"],kurz:true}];   // kurz: "auf das" -> "aufs"
const PRON_F=[["Wo ist {n}?","{B} ist hier."],["Wie ist {n}?","{B} ist super."],["Gehört {n} dir?","Nein, {B} gehört Olivia."],["Ist {n} von Mia?","Ja, {B} ist von Mia."]];
const POSS_F=["Das ist {B} {w}.","Wo ist {B} {w}?","{B} {w} ist neu.","Hier ist {B} {w}.","{B} {w} ist weg."];
const POSS3_F=["Das ist {B} {w}.","{B} {w} ist neu.","{B} {w} ist weg.","Wo ist {B} {w}?"];
const PAKK_S=[["Mia","kauft","sucht","braucht","findet","nimmt"],["Olivia","kauft","sucht","braucht","findet","nimmt"],["Ich","kaufe","suche","brauche","finde","nehme"]];
function rnd(a){ return a[Math.floor(Math.random()*a.length)]; }
function blankLine(t,fill,fills,mid){ const atStart=!mid && /^\{B\}/.test(t); fills.push(atStart?fill.charAt(0).toUpperCase()+fill.slice(1):fill); return t.replace("{B}",'<span class="blank">?</span>'); }
const GROSS=new Set(["Sofa","Schreibtisch","Teppich","Fernseher","Spiegel","Drucker","Stuhl","Lampe","Auto"]);   // Moebel/Grosses: nicht "Wo ist mein Sofa?", "ist weg"
const ohneGross=(w,F)=>{ const f=GROSS.has(w)?F.filter(x=>!/weg|Wo ist/.test(x)):F; return f.length?f:F; };
function pronCard(it){ const w=it.word, g=G[w], fills=[];
  const img=IMGS[w]?'<img class="wordimg" src="'+IMGS[w]+'" alt="" loading="lazy">':'';
  if(it.kind==="pron"){ const corr=g==="der"?"er":g==="die"?"sie":"es", f=rnd(PRON_F);
    const html=f[0].replace("{n}",g+" "+w)+'<br>'+blankLine(f[1],corr,fills);
    return {prompt:'<div class="hint">er, sie oder es?</div>'+img+'<div class="sentence">'+html+'</div>', options:["er","sie","es"], correct:corr,
      scaffold:"der → er, die → sie, das → es", explain:g+" "+w+" → "+corr+".", speak:"", blankFill:true, fills, typed:[corr], typedHint:"er, sie oder es"}; }
  if(it.kind==="poss"){ const corr=g==="die"?"meine":"mein";
    const html=blankLine(rnd(ohneGross(w,POSS_F)).replace("{w}",w),corr,fills);
    return {prompt:'<div class="hint">mein oder meine?</div>'+img+'<div class="sentence">'+html+'</div>', options:["mein","meine"], correct:corr,
      scaffold:"der/das → mein, die → meine", explain:"Es heißt "+corr+" "+w+" ("+g+" "+w+").", speak:"", blankFill:true, fills, typed:[corr], typedHint:"mein oder meine"}; }
  if(it.kind==="poss3"){ const corr=(it.gp==="er"?"sein":"ihr")+(g==="die"?"e":"");
    const html="Das ist "+it.who+".<br>"+blankLine(rnd(ohneGross(w,POSS3_F)).replace("{w}",w),corr,fills);
    return {prompt:'<div class="hint">sein oder ihr?</div>'+img+'<div class="sentence">'+html+'</div>', options:shuffle(["sein","seine","ihr","ihre"]), correct:corr,
      scaffold:"er → sein, sie → ihr (bei die-Wörtern + e)", explain:it.who+": "+(it.gp==="er"?"er → sein":"sie → ihr")+", also „"+corr+" "+w+"“ ("+g+" "+w+").", speak:"", blankFill:true, fills, typed:[corr], typedHint:"sein, seine, ihr oder ihre"}; }
  // pakk: ihn, sie, es
  const akk=g==="der"?"den":g, corr=g==="der"?"ihn":(g==="die"?"sie":"es"); let html;
  if(Math.random()<0.25&&!G2[w]&&!GROSS.has(w)){ html="Wo ist "+(g==="die"?"meine":"mein")+" "+w+"?<br>Ich finde "+blankLine("{B}",corr,fills,true)+" nicht."; }
  else { const p=rnd(PAKK_S), v=GROSS.has(w)?p[rnd([1,3,5])]:p[1+Math.floor(Math.random()*5)]; /* Sofa: kaufen/brauchen/nehmen, nicht suchen/finden */ html=p[0]+" "+v+" "+akk+" "+w+".<br>"+p[0]+" "+v+" "+blankLine("{B}",corr,fills,true)+"."; }
  return {prompt:'<div class="hint">ihn, sie oder es?</div>'+img+'<div class="sentence">'+html+'</div>', options:["ihn","sie","es"], correct:corr,
    scaffold:"den → ihn, die → sie, das → es", explain:akk+" "+w+" → "+corr+".", speak:"", blankFill:true, fills, typed:[corr], typedHint:"ihn, sie oder es"}; }
// ===== Stufe 26: der oder den? Wer macht etwas (Nominativ) und was (Akkusativ), zwei Luecken in einem Satz (Mike 2026-11-18, zuerst nur Kyana) =====
// Wer: Mensch oder Tier. Was: immer ein Ding oder Essen. Keine Woerter mit -en im Akkusativ (der Junge -> den Jungen) als Was.
// Antworten: 3 Paare. Nie ein Paar, das einen grammatisch richtigen Satz ergibt, auch nicht mit umgedrehten Rollen ("Den Vater sucht der Schlueessel"), Pruefung 2026-11-18.
// Auch Saetze ohne der-Wort ("Die Mutter sucht die Tasche"): die und das bleiben, sonst waere "hinten immer den" ein Rate-Muster.
// IDs na:<Rahmen>:<Wer>:<Was>: neue Rahmen nur ans Ende, Woerter in einem Rahmen nur anhaengen.
const NA=[
 {v:"sucht",s:["Vater","Mutter","Kind"],o:["Schlüssel","Ball","Löffel","Tasche","Buch","Brille","Handy"]},
 {v:"frisst",s:["Hund","Katze","Maus"],o:["Kuchen","Käse","Wurst","Brot","Futter"]},
 {v:"isst",s:["Junge","Oma","Mädchen"],o:["Apfel","Kuchen","Banane","Ei","Suppe","Brot"]},
 {v:"trinkt",s:["Opa","Frau","Kind"],o:["Saft","Tee","Milch","Wasser","Limonade"]},   // ohne Kakao: "das Kakao" sagt man regional
 {v:"liest",s:["Lehrer","Lehrerin","Opa"],o:["Brief","Zettel","Zeitung","Buch","Geschichte","Heft"]},
 {v:"malt",s:["Junge","Mädchen","Oma"],o:["Baum","Stern","Mond","Sonne","Haus","Blume","Pferd"]},
 {v:"kauft",s:["Vater","Oma","Frau"],o:["Kuchen","Stuhl","Teppich","Lampe","Fahrrad","Torte","Brot"]},
 {v:"holt",s:["Hund","Junge","Mädchen"],o:["Ball","Stock","Zeitung","Leine","Spielzeug"]},
 {v:"trägt",s:["Mann","Frau","Junge"],o:["Koffer","Hut","Rucksack","Jacke","Mütze","Tasche","Paket"]},
 {v:"spült",s:["Vater","Mutter","Kind"],o:["Teller","Becher","Tasse","Glas","Schüssel","Messer"]},
 {v:"braucht",s:["Opa","Mädchen","Frau"],o:["Stift","Schirm","Brille","Heft","Schere","Pflaster"]},
 {v:"öffnet",s:["Lehrer","Mutter","Kind"],o:["Schrank","Kühlschrank","Tür","Fenster","Brief","Dose","Paket"]},
 {v:"mag",s:["Junge","Mädchen","Opa"],o:["Kuchen","Käse","Torte","Eis","Salat","Suppe","Obst"]},
 {v:"hat",s:["Mädchen","Junge","Lehrerin"],o:["Ball","Roller","Puppe","Fahrrad","Kette","Handy"]},
 {v:"baut",s:["Junge","Vater","Kind"],o:["Turm","Burg","Haus","Brücke","Zelt"]},
 {v:"verliert",s:["Opa","Mutter","Kind"],o:["Schlüssel","Schal","Handschuh","Mütze","Brille","Handy"]}
];
function naItems(){ const o=[]; NA.forEach((f,fi)=>f.s.forEach(s=>f.o.forEach(w=>{ if(s!==w) o.push({id:"na:"+fi+":"+s+":"+w,stage:26,kind:"nomakk",fi,s,w}); }))); return o; }
const NA_NOM={der:"der",die:"die",das:"das"}, NA_AKK={der:"den",die:"die",das:"das"};
// 4 Antworten als volles Raster: je Luecke richtig + 1 falsches Wort (jedes Wort steht zweimal, die Mehrheit verraet nichts).
// Kein Paar darf einen richtigen Satz ergeben: kein umgedrehter Satz ("Den Vater sucht der Schluessel"), keine Mehrzahl
// ("die Schlüssel", "Die Lehrer öffnet der Schrank"), kein Dativ vorne ("Der Oma malt …"). Kein Wort, das nie richtig ist (dem).
// Die falschen Woerter sind ueber die Genera gestreut, damit {der, das}, {die, das}, {den, das}, {den, die} nichts verraten. Pruefung 2026-11-18.
function naFalsch(gs,go,s,w){ const r=a=>a[Math.floor(Math.random()*a.length)], plAnders=x=>!!(P[x]&&P[x]!==x);
  let a2;
  if(gs==="der") a2 = (go==="der"&&Math.random()<0.5) ? "den" : "das";   // "den" nur bei der-Was ("Den Vater sucht die Tasche" waere richtig); nie "die": "Die Lehrer" waere Mehrzahl
  else if(gs==="die") a2 = r(["den","den","das"]);                              // nie "der": "Der Oma malt das Haus" waere Dativ vorne
  else a2 = /en$/.test(s) ? "der" : r(["den","der"].concat(plAnders(s)?["die","die"]:[]));   // "den Mädchen" waere Dativ Mehrzahl, "die Mädchen" Mehrzahl
  let b2;
  if(go==="der") b2 = r((["das"]).concat(plAnders(w)?["die","die"]:[]).concat(gs==="der"&&a2!=="den"?["der","der"]:[]));   // "das" seltener, sonst ist in {den, das} fast immer den richtig   // "der" hinten nur, wenn vorne kein "den" steht (sonst "Den Vater sucht der Schlüssel")
  else { const x=Math.random(), anderes = go==="die" ? "das" : (plAnders(w)?"die":null);   // "das Tasche", "die Buch" (nicht "die Fenster": Mehrzahl)
    b2 = x<0.5 ? "den" : (x<0.8&&anderes) ? anderes : "der";
    if(a2==="den"&&b2==="der") b2 = anderes&&Math.random()<0.5 ? anderes : "den"; }   // "den … der" waere per Regel allein loesbar (vorne nie den, hinten nie der), dann braucht es kein Genus
  return [a2,b2]; }
function naOk(gs,go,a,b){ return (a===NA_NOM[gs]&&b===NA_AKK[go]) || (a===NA_AKK[gs]&&b===NA_NOM[go]); }   // auch umgedrehte Rollen zaehlen als richtiger Satz
function naOpts(gs,go,s,w){ const a1=NA_NOM[gs], b1=NA_AKK[go], [a2,b2]=naFalsch(gs,go,s,w), corr=a1+" … "+b1;
  return {corr, options:shuffle([[a1,b1],[a1,b2],[a2,b1],[a2,b2]].map(([a,b])=>a+" … "+b))}; }
function nomakkCard(it){ const f=NA[it.fi], gs=G[it.s], go=G[it.w], o=naOpts(gs,go,it.s,it.w), nom=NA_NOM[gs], akk=NA_AKK[go];
  const pron={der:"er",die:"sie",das:"es"}[gs], cap=x=>x.charAt(0).toUpperCase()+x.slice(1);
  const satz=cap(nom)+" "+it.s+" "+f.v+" "+akk+" "+it.w+".";
  return {prompt:'<div class="hint">Welche Artikel passen?</div><div class="sentence"><span class="blank">?</span> '+it.s+' '+f.v+' <span class="blank">?</span> '+it.w+'.</div>',
    options:o.options, correct:o.corr, scaffold:"Wer? Bleibt gleich. Was? Nur der wird zu den.",
    explain:"Wer "+f.v+" etwas? "+nom+" "+it.s+" (bleibt so). Was "+f.v+" "+pron+"? "+akk+" "+it.w+(go==="der"?" (der wird zu den).":" ("+go+" bleibt so)."),
    speak:satz, blankFill:true, fills:[cap(nom),akk], typed:[nom+" "+akk], typedHint:"zwei Wörter mit Leerzeichen, erst die erste Lücke"}; }
// ===== selbst schreiben (sichere Karten): Plural, Perfekt, Präteritum =====
function normAns(s){ return (s||"").toLowerCase().replace(/…|\.\.\./g," ").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[.,!?]/g," ").replace(/\s+/g," ").trim(); }
// Groß oder klein (Lois, Stufe 63, 2026-12-15): Karten mit d.exakt vergleichen getippte Antworten mit Groß/klein (sonst zaehlt "lernen" fuer "Lernen")
function normExakt(s){ return (s||"").replace(/…|\.\.\./g," ").replace(/ae/g,"ä").replace(/oe/g,"ö").replace(/ue/g,"ü").replace(/Ae/g,"Ä").replace(/Oe/g,"Ö").replace(/Ue/g,"Ü").replace(/ß/g,"ss").replace(/[.,!?]/g," ").replace(/\s+/g," ").trim(); }
function typedOk(d,v){ const n=d.exakt?normExakt:normAns; return (d.typed||[]).some(x=>n(x)===n(v)); }
// ===== Vergleich mit der eigenen Vorwoche (statt Rangliste) =====
function weekHtml(){ const wk=Math.floor((today()+3)/7), sich=Object.values(S.cards).filter(c=>c.box>=SICHER_BOX).length;
  if(!S.wk) S.wk={w:wk,start:sich,prev:null};
  if(S.wk.w!==wk){ S.wk={w:wk, start:sich, prev:(S.wk.w===wk-1 ? sich-S.wk.start : null)}; try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} }   // ohne save(): S.ts bleibt, sonst gewinnt dieser alte Stand gegen einen neueren aus der Cloud
  const d=sich-S.wk.start, sg=x=>(x>=0?"+":"")+x;
  return '<span style="background:#eef3fc;border-radius:8px;padding:5px 11px;font-size:14px;font-weight:700;">Diese Woche: '+sg(d)+' sichere Wörter'+(S.wk.prev!=null?' (letzte Woche '+sg(S.wk.prev)+')':'')+'</span>'; }

// ===== Stufe 17-20 (Mia & Olivia): Präsens, Modalverben, Nebensatz-Wortstellung, Komparativ/Superlativ =====
const PRAES_DATA=`
%%DATA:praesens%%`, MODAL_DATA=`
%%DATA:modal%%`, NS_DATA=`
%%DATA:nebensatz%%`, KOMP_DATA=`
%%DATA:komparativ%%`;
const PERS=["1s","2s","3s","1p","2p","3p"];
function parsePres(txt,kind){ return txt.trim().split("\n").map(l=>{ const f=l.split("|");
  return {kind, inf:f[0], forms:{"1s":f[1],"2s":f[2],"3s":f[3],"1p":f[4],"2p":f[5],"3p":f[6]}, sep:f[7]||"",
    sents:f[8].split(";").map(x=>{ const i=x.indexOf(":"); return {p:x.slice(0,i), t:x.slice(i+1)}; })}; }); }
const PRAES=parsePres(PRAES_DATA,"pres").concat(parsePres(MODAL_DATA,"modal")), PBY={}; PRAES.forEach(v=>PBY[v.kind+":"+v.inf]=v);
const NSATZ=NS_DATA.trim().split("\n").map(l=>l.split("|"));
const KOMP=KOMP_DATA.trim().split("\n").map(l=>{ const f=l.split("|"); return {adj:f[0], k:f[1], s:f[2], wk:[f[3],f[4]], ws:[f[5],f[6]], tk:f[7], ts:f[8]}; }), KBY={}; KOMP.forEach(k=>KBY[k.adj]=k);
function presRegular(v,p){ const core=v.sep?v.inf.slice(v.sep.length):v.inf; const st=core.replace(/(e?n)$/,""); const ins=/[td]$/.test(st);
  const sz=/[sßzx]$/.test(st);   // du isst/heißt/sitzt: nur -t
  return st+({"1s":"e","2s":ins?"est":(sz?"t":"st"),"3s":ins?"et":"t","1p":"en","2p":ins?"et":"t","3p":"en"})[p]; }
// ===== Allgemeine Kartentypen fuer weitere Themen: "order" (welcher Satz ist richtig?) und "cloze" (Luecke mit 3 Optionen) =====
// Daten: src/data/<name>.txt, von build.py eingesetzt. order: richtig|falsch1|falsch2|Erklaerung ; cloze: Satz mit {_}|Hinweis|richtig|falsch1|falsch2|Erklaerung
// Karten-ID = Stufe + Pruefsumme des richtigen Satzes: Reihenfolge der Zeilen darf sich aendern, geaenderter Satz = neue Karte.
const TOPIC_SETS=[
 {stage:21, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:satzbau%%`},
 {stage:22, kind:"cloze", hint:"Welches Pronomen?", data:`%%DATA:dativpronomen%%`},
 {stage:23, kind:"cloze", hint:"Welches Reflexivpronomen?", data:`%%DATA:reflexiv%%`},
 {stage:24, kind:"cloze", hint:"Konjunktiv II", data:`%%DATA:konjunktiv2%%`},
 {stage:25, kind:"cloze", hint:"Welches Relativpronomen?", data:`%%DATA:relativ%%`},
 {stage:27, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:relativ_kyana%%`},
 // Lois (Mike 2026-12-15): eigene Saetze, oesterreichisches Deutsch, nach ihrem Fehlerbild
 {stage:51, kind:"cloze", hint:"Präposition und Fall", data:`%%DATA:lois_praep%%`},
 {stage:52, kind:"cloze", hint:"Relativsatz: Welches Wort passt?", data:`%%DATA:lois_relativ%%`},
 {stage:53, kind:"cloze", hint:"Präteritum", data:`%%DATA:lois_praet%%`},
 {stage:54, kind:"cloze", hint:"Perfekt: Partizip + haben oder sein?", data:`%%DATA:lois_perfekt%%`},
 {stage:55, kind:"cloze", hint:"Welche Endung?", data:`%%DATA:lois_adj%%`},
 {stage:56, kind:"cloze", hint:"Dativ oder Akkusativ?", data:`%%DATA:lois_datakk%%`},
 {stage:57, kind:"cloze", hint:"als, wenn, wann oder ob?", data:`%%DATA:lois_alswenn%%`},
 {stage:58, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:lois_fehler%%`},
 {stage:59, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:lois_saetze%%`},
 // Lois Teil 1 (Mike 2026-12-15: „Bau alles“): ein Thema darf mehrere Kartentypen haben (mehrere Eintraege mit derselben Stufe, TSI merkt sich den Eintrag pro Karte)
 {stage:60, kind:"cloze", hint:"sein oder ihr? Der Besitzer steht im Satz.", data:`%%DATA:lois_seinihr%%`},
 {stage:60, kind:"fehler", hint:"Fehlerjagd: Der Besitzer steht im Satz. Tippe auf das falsche Wort.", data:`%%DATA:lois_seinihr_f%%`},
 {stage:60, kind:"order", hint:"Welcher Satz ist richtig? Der Besitzer steht im Satz.", data:`%%DATA:lois_seinihr_s%%`},
 {stage:61, kind:"cloze", hint:"Genitiv, während, wegen, trotz, laut", data:`%%DATA:lois_genitiv%%`},
 {stage:61, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:lois_genitiv_f%%`},
 {stage:61, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:lois_genitiv_s%%`},
 {stage:62, kind:"cloze", hint:"Plural: mit oder ohne -n?", data:`%%DATA:lois_plural%%`},
 {stage:62, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:lois_plural_f%%`},
 {stage:62, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:lois_plural_s%%`},
 {stage:63, kind:"fehler", hint:"Groß oder klein? Tippe auf das falsch geschriebene Wort.", exakt:true, data:`%%DATA:lois_gk_f%%`},
 {stage:63, kind:"order", hint:"Groß oder klein? Welcher Satz ist richtig?", exakt:true, data:`%%DATA:lois_gk_s%%`},
 // Lois Teil 2 (Mike 2026-12-16: „teil 2 starten“)
 {stage:64, kind:"cloze", hint:"Welches Pronomen passt?", data:`%%DATA:lois_sich%%`},
 {stage:64, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:lois_sich_f%%`},
 {stage:64, kind:"order", hint:"sich, mich oder mir? Welcher Satz ist richtig?", data:`%%DATA:lois_sich_s%%`},
 {stage:65, kind:"cloze", hint:"Präsens in der Schriftsprache: Welche Form passt?", data:`%%DATA:lois_vokal%%`},
 {stage:65, kind:"fehler", hint:"Fehlerjagd (Schriftsprache): Tippe auf das falsche Wort.", data:`%%DATA:lois_vokal_f%%`},
 {stage:66, kind:"cloze", hint:"würde oder könnte: Welche Form passt?", data:`%%DATA:lois_konj%%`},
 {stage:66, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:lois_konj_s%%`},
 {stage:67, kind:"cloze", hint:"Zwei Sätze verbinden (Schriftsprache): Welches Wort passt?", data:`%%DATA:lois_satzende%%`},
 {stage:67, kind:"fehler", hint:"Fehlerjagd (Schriftsprache): Tippe auf das falsche Wort.", data:`%%DATA:lois_satzende_f%%`},
 {stage:67, kind:"order", hint:"Schriftsprache: Welcher Satz ist richtig?", data:`%%DATA:lois_satzende_s%%`},
 {stage:68, kind:"cloze", hint:"Wendungen für den Leserbrief: Welches Wort passt?", data:`%%DATA:lois_wendung%%`},
 {stage:68, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:lois_wendung_f%%`},
 {stage:69, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:lois_ob%%`},
 {stage:69, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:lois_ob_f%%`},
 {stage:69, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:lois_ob_s%%`},
 // Liam Teil 1 (Mike 2026-12-17): Stufe = 69 + Nummer seiner Themenliste (Liam 70 bis 95, Joyce ab 96); Satzzeichen (81) nur ganze Saetze mit exakt (immer Auswahl: normAns entfernt Satzzeichen beim Tippen)
 {stage:70, kind:"cloze", hint:"Welche Form passt zur Person?", data:`%%DATA:liam_person%%`},
 {stage:70, kind:"fehler", hint:"Fehlerjagd: Passt das Verb zur Person und zur Zeit? Tippe auf das falsche Wort.", data:`%%DATA:liam_person_f%%`},
 {stage:71, kind:"cloze", hint:"Präteritum: Welche Form passt?", data:`%%DATA:liam_praetreg%%`},
 {stage:71, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_praetreg_f%%`},
 {stage:72, kind:"cloze", hint:"Präteritum: Welche Form passt?", data:`%%DATA:liam_praetstark%%`},
 {stage:72, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_praetstark_f%%`},
 {stage:74, kind:"cloze", hint:"Trennbare Verben: Welche Form passt?", data:`%%DATA:liam_trennbar%%`},
 {stage:74, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:liam_trennbar_s%%`},
 {stage:74, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_trennbar_f%%`},
 {stage:77, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_verbpraep%%`},
 {stage:77, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_verbpraep_f%%`},
 {stage:78, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_sich%%`},
 {stage:78, kind:"order", hint:"Mit sich oder ohne sich? Welcher Satz ist richtig?", data:`%%DATA:liam_sich_s%%`},
 {stage:78, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_sich_f%%`},
 {stage:79, kind:"cloze", hint:"Sache oder Person? Welches Wort passt?", data:`%%DATA:liam_wodar%%`},
 {stage:79, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_wodar_f%%`},
 {stage:80, kind:"cloze", hint:"Passiv: Welche Form passt?", data:`%%DATA:liam_passiv%%`},
 {stage:80, kind:"order", hint:"Passiv: Welcher Satz ist richtig?", data:`%%DATA:liam_passiv_s%%`},
 {stage:80, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_passiv_f%%`},
 {stage:81, kind:"order", hint:"Satzzeichen: Welcher Satz ist richtig?", exakt:true, data:`%%DATA:liam_satzzeichen_s%%`},
 // Liam Teil 2 (Mike 2026-12-17): Stufen 73, 75, 76, 82, 83, 85, 86, 87, 93; Gross/klein (82) wie Lois 63 mit exakt
 {stage:73, kind:"cloze", hint:"In der Geschichte: Welche Form passt?", data:`%%DATA:liam_zeitform%%`},
 {stage:73, kind:"fehler", hint:"Fehlerjagd: Die Geschichte steht im Präteritum. Tippe auf das falsche Wort.", data:`%%DATA:liam_zeitform_f%%`},
 {stage:73, kind:"order", hint:"Im Präteritum bleiben: Welcher Satz ist richtig?", data:`%%DATA:liam_zeitform_s%%`},
 {stage:75, kind:"cloze", hint:"als, wenn oder wann? Welches Wort passt?", data:`%%DATA:liam_als%%`},
 {stage:75, kind:"order", hint:"als, wenn oder wann: Welcher Satz ist richtig?", data:`%%DATA:liam_als_s%%`},
 {stage:75, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_als_f%%`},
 {stage:76, kind:"cloze", hint:"Perfekt: Welche Form passt?", data:`%%DATA:liam_perfekt%%`},
 {stage:76, kind:"order", hint:"Perfekt: Welcher Satz ist richtig?", data:`%%DATA:liam_perfekt_s%%`},
 {stage:76, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_perfekt_f%%`},
 {stage:82, kind:"fehler", hint:"Groß oder klein? Tippe auf das falsch geschriebene Wort.", exakt:true, data:`%%DATA:liam_gross_f%%`},
 {stage:82, kind:"order", hint:"Groß oder klein? Welcher Satz ist richtig?", exakt:true, data:`%%DATA:liam_gross_s%%`},
 {stage:83, kind:"cloze", hint:"Bericht: Welches Wort passt?", data:`%%DATA:liam_bericht%%`},
 {stage:83, kind:"order", hint:"Bericht: Welcher Satz ist richtig und in Berichtssprache?", data:`%%DATA:liam_bericht_s%%`},
 {stage:83, kind:"fehler", hint:"Fehlerjagd im Bericht: Tippe auf das falsche Wort oder auf das Wort, das nicht in einen Bericht passt.", data:`%%DATA:liam_bericht_f%%`},
 {stage:85, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_pronomen%%`},
 {stage:85, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:liam_pronomen_s%%`},
 {stage:85, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_pronomen_f%%`},
 {stage:86, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_artikel%%`},
 {stage:86, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_artikel_f%%`},
 {stage:86, kind:"order", hint:"Artikel: Welcher Satz ist richtig?", data:`%%DATA:liam_artikel_s%%`},
 {stage:87, kind:"cloze", hint:"Wo oder wohin? Welches Wort passt?", data:`%%DATA:liam_wechsel%%`},
 {stage:87, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_wechsel_f%%`},
 {stage:93, kind:"cloze", hint:"das oder dass? Welches Wort passt?", data:`%%DATA:liam_dass%%`},
 {stage:93, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_dass_f%%`},
 // Liam Teil 3 (Mike 2026-12-17): Stufen 84, 88, 89, 90, 91, 92, 94, 95; Komma (94) wie Satzzeichen (81) mit exakt
 {stage:84, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_dativ%%`},
 {stage:84, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:liam_dativ_s%%`},
 {stage:84, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_dativ_f%%`},
 {stage:88, kind:"cloze", hint:"Genitiv: Welches Wort passt?", data:`%%DATA:liam_genitiv%%`},
 {stage:88, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_genitiv_f%%`},
 {stage:89, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_relativ%%`},
 {stage:89, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:liam_relativ_s%%`},
 {stage:89, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_relativ_f%%`},
 {stage:90, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_konnektor%%`},
 {stage:90, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:liam_konnektor_s%%`},
 {stage:90, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_konnektor_f%%`},
 {stage:91, kind:"cloze", hint:"Plusquamperfekt: Welche Form passt?", data:`%%DATA:liam_plusquam%%`},
 {stage:91, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:liam_plusquam_s%%`},
 {stage:91, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_plusquam_f%%`},
 {stage:92, kind:"cloze", hint:"Welche Form passt?", data:`%%DATA:liam_konjunktiv%%`},
 {stage:92, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:liam_konjunktiv_s%%`},
 {stage:92, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_konjunktiv_f%%`},
 {stage:94, kind:"order", hint:"Komma: Welcher Satz ist richtig?", exakt:true, data:`%%DATA:liam_komma_s%%`},
 {stage:95, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:liam_nomen%%`},
 {stage:95, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:liam_nomen_f%%`},
 // Joyce Teil 1 (Mike 2026-12-17): Stufe = 95 + Nummer ihrer Themenliste (Joyce ab 96); keine Saetze und Fehlschreibungen von Joyce (Mike: „Ja, gilt auch“)
 {stage:96, kind:"cloze", hint:"Präposition und Fall: Welches Wort passt?", data:`%%DATA:joyce_praep%%`},
 {stage:96, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_praep_f%%`},
 {stage:97, kind:"cloze", hint:"Plural: Welche Form passt?", data:`%%DATA:joyce_datpl%%`},
 {stage:97, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_datpl_f%%`},
 {stage:98, kind:"cloze", hint:"Genus: Welches Wort passt?", data:`%%DATA:joyce_genus%%`},
 {stage:98, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_genus_f%%`},
 {stage:99, kind:"cloze", hint:"Adjektiv und Vergleich: Welche Form passt?", data:`%%DATA:joyce_adj%%`},
 {stage:99, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_adj_f%%`},
 {stage:100, kind:"cloze", hint:"Verb am Ende: Was passt in die Lücke?", data:`%%DATA:joyce_vende%%`},
 {stage:100, kind:"order", hint:"Verb am Ende: Welcher Satz ist richtig?", data:`%%DATA:joyce_vende_s%%`},
 {stage:101, kind:"cloze", hint:"Verb an Position 2: Was passt in die Lücke?", data:`%%DATA:joyce_vpos2%%`},
 {stage:101, kind:"order", hint:"Verb an Position 2: Welcher Satz ist richtig?", data:`%%DATA:joyce_vpos2_s%%`},
 {stage:102, kind:"cloze", hint:"Welches Wort passt?", data:`%%DATA:joyce_alswenn%%`},
 {stage:102, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_alswenn_f%%`},
 {stage:103, kind:"cloze", hint:"Welche Form passt zum Subjekt und zur Zeit?", data:`%%DATA:joyce_kongruenz%%`},
 {stage:103, kind:"fehler", hint:"Fehlerjagd: Passt das Verb zum Subjekt? Tippe auf das falsche Wort.", data:`%%DATA:joyce_kongruenz_f%%`},
 {stage:104, kind:"cloze", hint:"Präteritum oder Konjunktiv? Welche Form passt?", data:`%%DATA:joyce_praetkonj%%`},
 {stage:104, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_praetkonj_f%%`},
 // Joyce Teil 2 (Mike 2026-12-17): Themen 10, 11, 13, 14, 16, 17, 21, 23, 25 ihrer Liste
 {stage:105, kind:"cloze", hint:"Passiv: Was passt?", data:`%%DATA:joyce_passiv%%`},
 {stage:105, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_passiv_f%%`},
 {stage:106, kind:"cloze", hint:"Indirekte Rede in der Schriftsprache: Welche Form passt?", data:`%%DATA:joyce_konj1%%`},
 {stage:106, kind:"fehler", hint:"Fehlerjagd in der Schriftsprache: Tippe auf das falsche Wort.", data:`%%DATA:joyce_konj1_f%%`},
 {stage:108, kind:"cloze", hint:"Relativsatz in der Schriftsprache: Was passt?", data:`%%DATA:joyce_relativ%%`},
 {stage:108, kind:"fehler", hint:"Fehlerjagd in der Schriftsprache: Tippe auf das falsche Wort.", data:`%%DATA:joyce_relativ_f%%`},
 {stage:109, kind:"cloze", hint:"Schriftsprache: Was passt in einen Aufsatz?", data:`%%DATA:joyce_schrift%%`},
 {stage:109, kind:"fehler", hint:"Fehlerjagd: Welches Wort passt nicht in einen Aufsatz? Tippe darauf.", data:`%%DATA:joyce_schrift_f%%`},
 {stage:111, kind:"cloze", hint:"Rechtschreibung: Welches Wort ist richtig geschrieben?", data:`%%DATA:joyce_rs%%`},
 {stage:111, kind:"fehler", hint:"Fehlerjagd Rechtschreibung: Tippe auf das falsch geschriebene Wort.", exakt:true, data:`%%DATA:joyce_rs_f%%`},
 {stage:112, kind:"cloze", hint:"Verb und Präposition: Was passt?", data:`%%DATA:joyce_vpraep%%`},
 {stage:112, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_vpraep_f%%`},
 {stage:116, kind:"cloze", hint:"Genitiv in der Schriftsprache: Welche Form passt?", data:`%%DATA:joyce_genitiv%%`},
 {stage:116, kind:"fehler", hint:"Fehlerjagd in der Schriftsprache: Tippe auf das falsche Wort.", data:`%%DATA:joyce_genitiv_f%%`},
 {stage:118, kind:"cloze", hint:"Verbindungswort: Welches Wort passt?", data:`%%DATA:joyce_konnektor%%`},
 {stage:118, kind:"order", hint:"Verbindungswort: Welcher Satz ist richtig?", data:`%%DATA:joyce_konnektor_s%%`},
 {stage:120, kind:"cloze", hint:"Dativ oder Akkusativ: Was passt?", data:`%%DATA:joyce_vdativ%%`},
 {stage:120, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_vdativ_f%%`},
 // Joyce Teil 3 (Mike 2026-12-17): Themen 12, 15, 18, 19, 20, 22, 24, 26, 27 ihrer Liste; Komma (122) nur ganze Saetze mit exakt (immer Auswahl)
 {stage:107, kind:"cloze", hint:"Schriftsprache: Welche Verbform passt?", data:`%%DATA:joyce_konj2%%`},
 {stage:107, kind:"fehler", hint:"Fehlerjagd in der Schriftsprache: Tippe auf das falsche Wort.", data:`%%DATA:joyce_konj2_f%%`},
 {stage:110, kind:"cloze", hint:"Feste Verbindung: Was passt?", data:`%%DATA:joyce_fest%%`},
 {stage:110, kind:"fehler", hint:"Fehlerjagd in der Schriftsprache: Tippe auf das falsche Wort.", data:`%%DATA:joyce_fest_f%%`},
 {stage:113, kind:"fehler", hint:"Fehlerjagd in der Schriftsprache: Tippe auf das falsche Wort.", data:`%%DATA:joyce_mix_f%%`},
 {stage:114, kind:"cloze", hint:"Welche Form passt?", data:`%%DATA:joyce_ndekl%%`},
 {stage:114, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_ndekl_f%%`},
 {stage:115, kind:"cloze", hint:"Partizip als Adjektiv: Welche Form passt?", data:`%%DATA:joyce_partizip%%`},
 {stage:115, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_partizip_f%%`},
 {stage:117, kind:"cloze", hint:"Nominalstil: Was passt?", data:`%%DATA:joyce_nominal%%`},
 {stage:117, kind:"fehler", hint:"Fehlerjagd: Tippe auf das falsche Wort.", data:`%%DATA:joyce_nominal_f%%`},
 {stage:119, kind:"cloze", hint:"Infinitiv mit oder ohne zu: Was passt?", data:`%%DATA:joyce_zu%%`},
 {stage:119, kind:"order", hint:"Infinitiv mit oder ohne zu: Welcher Satz ist richtig?", data:`%%DATA:joyce_zu_s%%`},
 {stage:121, kind:"cloze", hint:"Was passt in die Lücke?", data:`%%DATA:joyce_es%%`},
 {stage:121, kind:"order", hint:"Welcher Satz ist richtig?", data:`%%DATA:joyce_es_s%%`},
 {stage:122, kind:"order", hint:"Komma: Welcher Satz ist richtig?", exakt:true, data:`%%DATA:joyce_komma_s%%`}];
// Fehlerjagd (kind "fehler", Lois 2026-12-15): Zeile "Satz mit [falschem Wort]|Korrektur|falsch2|falsch3|Erklaerung|weitere richtige Korrekturen a;b"
// oder richtiger Satz "Satz ohne Klammern|-|||Erklaerung". Schritt 1: falsches Wort antippen oder "Der Satz ist richtig". Schritt 2: verbessern (Auswahl, ab Box 3 tippen).
const FEHLER_OK="Der Satz ist richtig.";
function fehlerParse(f){ const toks=f[0].trim().split(/\s+/); let bad=-1;
  const words=toks.map((t,i)=>{ const m=/^([^\[]*)\[([^\]]+)\](.*)$/.exec(t); if(m){ bad=i; return m[1]+m[2]+m[3]; } return t; });
  const fix=f[1]&&f[1]!=="-"?f[1]:null;
  const satz=bad<0?words.join(" "):toks.map((t,i)=>i===bad?t.replace(/\[[^\]]+\]/,fix):t).join(" ");
  return {words, bad, fix, satz}; }   // Kyana (Mike 2026-12-09): Relativsaetze Nominativ/Akkusativ, 9. Feld = Fall N/A, Hinweisfeld leer (sonst verraet es den Artikel)
// Relativsaetze Kyana (Stufe 27): Freischaltung nach Uebungstagen mit diesem Thema (CFG.relativPlan: ab = erster Tag, akkTage, kaertchenTage)
function relTage(){ return Object.keys(S.relTage||{}).length; }
function relNeuOk(it){ const R=CFG.relativPlan; if(!R||it.stage!==27) return true;   // darf diese Karte neu dazukommen?
  if(today()<R.ab) return false; const f=TITEM[it.id]; return !(f&&f[8]==="A"&&relTage()<R.akkTage); }
function relAkk(it){ const f=it&&it.stage===27&&TITEM[it.id]; return !!(f&&f[8]==="A"); }
function hashId(t){ let h=5381; for(let i=0;i<t.length;i++) h=((h<<5)+h+t.charCodeAt(i))>>>0; return h.toString(36); }
const TSET={}, TITEM={}, TSI={};
TOPIC_SETS.forEach(ts=>{ TSET[ts.stage]=ts; ts.rows=ts.data.trim()?ts.data.trim().split("\n").map(l=>l.split("|")):[]; });
function tsOf(it){ return TOPIC_SETS[TSI[it.id]]||TSET[it.stage]; }   // Eintrag der Karte (mehrere Kartentypen pro Stufe moeglich)
function topicItems(){ const o=[], has=id=>STAGES.some(x=>x.id===id);
  TOPIC_SETS.forEach((ts,si)=>{ if(!has(ts.stage)) return; ts.rows.forEach(f=>{ const key=ts.kind==="order"?f[0]:f[0].replace("{_}",f[2]);
    const id="t"+ts.stage+":"+hashId(key); if(TITEM[id]) return; TITEM[id]=f; TSI[id]=si; o.push({id, stage:ts.stage, kind:ts.kind}); }); });
  if(has(17)||has(18)) PRAES.forEach(v=>{ if(has(v.kind==="pres"?17:18)) o.push({id:(v.kind==="pres"?"vp:":"vm:")+v.inf, stage:v.kind==="pres"?17:18, kind:v.kind, word:v.inf}); });
  if(has(19)) NSATZ.forEach((n,i)=>o.push({id:"ns:"+i, stage:19, kind:"nsatz", idx:i}));
  if(has(20)) KOMP.forEach(k=>{ o.push({id:"ko:"+k.adj+":K", stage:20, kind:"komp", word:k.adj, form:"K"}); o.push({id:"ko:"+k.adj+":S", stage:20, kind:"komp", word:k.adj, form:"S"}); });
  return o; }
function maskAns(t,a){ const L="A-Za-zÄÖÜäöüß";   // Hilfe (?) zeigt die Regel, aber nicht die Lösung: "helfen verlangt den Dativ: …"
  return !t||!a?(t||""):t.replace(new RegExp("(^|[^"+L+"])"+a+"(?=[^"+L+"]|$)","g"),"$1…").replace(/…\./g,"…"); }
// Satzbausteine fuer sichere Satzbau-/Nebensatz-Karten: Woerter, die in allen Varianten zusammenbleiben, bilden ein Kaertchen.
// Der erste Baustein steht fest (sonst waeren andere richtige Reihenfolgen moeglich). null = keine Kaertchen (dann Auswahl wie bisher).
function tileBlocks(target, variants){ const P=/[.?!]$/.exec(target), punct=P?P[0]:"", t=target.replace(/[.?!]$/,"").split(" "), lc=x=>x.toLowerCase().replace(/[.?!,]$/,"");
  if(new Set(t.map(lc)).size!==t.length) return null;
  const vs=variants.map(v=>v.replace(/[.?!]$/,"").split(" ").map(lc));
  const blocks=[[t[0]]]; for(let i=1;i<t.length;i++){ const a=lc(t[i-1]), b=lc(t[i]); if(vs.every(v=>{ const j=v.indexOf(a); return j>=0&&v[j+1]===b; })) blocks[blocks.length-1].push(t[i]); else blocks.push([t[i]]); }
  const B=blocks.map(x=>x.join(" ")); if(B.length<3) return null;
  if(B.length>=5&&!(typeof CFG!=="undefined"&&CFG.kaertchenEinzeln)) B.splice(2,2,B[2]+" "+B[3]);   // Subjekt + naechster Teil zusammen, sonst waeren Umstellungen wie "hat selbst Mia" moeglich
  if(typeof CFG!=="undefined"&&CFG.minKaertchen&&B.length-1<CFG.minKaertchen) return null;   // zu wenige bewegliche Kaertchen: Auswahl statt Wortsalat (Lois)
  let extra=null;
  if(typeof CFG!=="undefined"&&CFG.falscheKaertchen){   // Woerter aus den falschen Saetzen als zusaetzliche Kaertchen (Lois): die Form muss gewaehlt werden
    const tw=new Set(t.map(lc)), seen=new Set(); extra=[];
    variants.forEach(v=>v.replace(/[.?!]$/,"").split(" ").forEach(w=>{ const k=lc(w); if(!tw.has(k)&&!seen.has(k)&&!B.includes(w)){ seen.add(k); extra.push(w); } }));
    extra=extra.slice(0,2); if(!extra.length) extra=null; }
  return {fixed:B[0], tiles:B.slice(1), punct, extra}; }
function relKaertchen(f){ const i=f[0].indexOf("{_}"), m=/[.?!]$/.exec(f[0]), punct=m?m[0]:"";   // fester Anfang bis zum Komma, dann das richtige Wort, die Woerter danach und die drei anderen als Kaertchen
  const rest=f[0].slice(i+3).replace(/[.?!]$/,"").trim().split(" "); const extra=[f[3],f[4],f[6]].filter(Boolean);
  return {fixed:f[0].slice(0,i).trim(), tiles:[f[2]].concat(rest), extra, punct, hint:"Bau den Satz zu Ende. Das Verb kommt ans Ende. Bei zwei Verben steht habe, hast, hat, ist, kann, kannst oder will ganz hinten."}; }
function topicCard(it){
  if(it.kind==="fehler"){ const f=TITEM[it.id], ts=tsOf(it), F=fehlerParse(f);
    const prompt='<div class="hint">'+ts.hint+' Ist alles richtig, tippe auf „Der Satz ist richtig“.</div>';
    if(F.bad<0) return {prompt, options:[FEHLER_OK], correct:FEHLER_OK, explain:f[4]||"", speak:F.satz, satz:F.satz, fehler:F};
    return {prompt, options:shuffle([F.fix,f[2],f[3]].filter(Boolean)), correct:F.fix, auch:f[5]?f[5].split(";"):null, explain:f[4]||"", speak:F.satz, satz:F.satz, fehler:F,
      typed:[F.fix].concat(f[5]?f[5].split(";"):[]), typedHint:"richtiges Wort", exakt:!!ts.exakt}; }
  if(it.kind==="order"||it.kind==="cloze"){ const f=TITEM[it.id], ts=tsOf(it);
    if(it.kind==="order"){ const q=/\?$/.test(f[0]), w=q&&/^(\S+ )?(wann|was|wo|wohin|woher|warum|wie|wer|wen|wem|welche[rsnm]?)\b/i.test(f[0]);
      const yn=q&&!w, tb=yn||ts.exakt?null:tileBlocks(f[0],[f[1],f[2]]);   // Groß/klein (exakt): immer Auswahl, Kaertchen zeigen die Schreibung schon
      return {prompt:'<div class="hint">'+ts.hint+'</div>', options:shuffle([f[0],f[1],f[2]]), correct:f[0], tiles:tb,
      scaffold:!q?"Im Hauptsatz steht das konjugierte Verb an Position 2.":w?"In W-Fragen steht das Verb direkt nach dem Fragewort (Position 2).":"In Ja/Nein-Fragen steht das Verb ganz vorne (Position 1).",
      explain:f[3]||"", speak:f[0]}; }
    const relK=it.stage===27&&CFG.relativPlan&&relTage()>=CFG.relativPlan.kaertchenTage&&Math.random()<0.5?relKaertchen(f):null;   // Wortsalat: Relativsatz aus Kaertchen, die vier Woerter der/die/das/den liegen dabei
    return {prompt:'<div class="hint">'+ts.hint+'</div><div class="sentence">'+f[0].replace("{_}",'<span class="blank">?</span>')+'</div>'+(f[1]?'<div class="scaffold" style="margin-top:10px;">'+(f[1].indexOf("(")>=0?f[1]:"("+f[1]+")")+'</div>':''),
      tiles:relK, satz:relK?f[0].replace("{_}",f[2]):null,
      options:shuffle([f[2],f[3],f[4]].concat(f[6]?[f[6]]:[])), correct:f[2], scaffold:maskAns(f[5],f[2]),   /* 7. Feld = optionale 4. Antwort */ explain:f[5]||"", speak:f[0].replace("{_}",f[2]), blankFill:true, fills:[f[2]], typed:[f[2]].concat(/\(wo\?\)/.test(f[5]||"")&&/^in (der|dem)$/.test(f[2])?["wo"]:[]).concat(f[7]?f[7].split(";"):[]), typedHint:"Lösung eintippen"}; }   /* 8. Feld = weitere richtige Tipp-Antworten (a;b) */
  const big='<div class="word" style="font-size:clamp(24px,7vw,34px)">';
  if(it.kind==="pres"||it.kind==="modal"){ const v=PBY[it.kind+":"+it.word], s=rnd(v.sents), corr=v.forms[s.p];
    let reg=presRegular(v,s.p); const other=v.forms[s.p==="3s"?"2s":"3s"], opts=[corr];
    if(reg===corr||(s.p==="1s"&&!/e$/.test(corr))||/^(seist|werdest|haltest|ladest|ladet)$/.test(reg)) reg=null;   // könne, dürfe, wisse ... (Konjunktiv I) waeren in berichteter Rede richtig
    const k1=s.p==="3s"?v.forms["1s"]:null;   // "Ben kaufe" waere Konjunktiv I (berichtete Rede)
    [reg,other].concat(PERS.map(q=>v.forms[q])).forEach(x=>{ if(x&&x!==k1&&opts.indexOf(x)<0&&opts.length<3) opts.push(x); });
    if(opts.length<3){ const st=(v.sep?v.inf.slice(v.sep.length):v.inf).replace(/(e?n)$/,"")+"st"; if(opts.indexOf(st)<0) opts.push(st); }   // heißst, sitzst: typischer Fehler, nie richtig
    return {prompt:'<div class="hint">'+(it.kind==="pres"?"Präsens":"Modalverb")+'</div>'+big+v.inf+'</div><div class="sentence" style="margin-top:10px">'+s.t.replace("{V}",'<span class="blank">?</span>')+'</div>',
      options:shuffle(opts), correct:corr, scaffold:it.kind==="modal"?"Modalverben: ich und er ohne Endung (ich kann, er muss).":"Endungen: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie -en. Manche starken Verben ändern bei du und er den Vokal (fahren: du fährst).",
      explain:v.inf+": ich "+v.forms["1s"]+", du "+v.forms["2s"]+", er/sie/es "+v.forms["3s"]+({"1p":", wir ","2p":", ihr ","3p":", sie "}[s.p]?{"1p":", wir ","2p":", ihr ","3p":", sie "}[s.p]+corr:"")+(v.sep?" … "+v.sep:"")+".", speak:s.t.replace("{V}",corr), blankFill:true, fills:[corr],
      typed:[corr], typedHint:"z. B. fährst"}; }
  if(it.kind==="nsatz"){ const n=NSATZ[it.idx];
    return {prompt:'<div class="hint">Welche Wortstellung ist richtig?</div><div class="sentence">'+n[0]+' <span class="blank">?</span></div>',
      options:shuffle([n[1],n[2],n[3]]), correct:n[1], tiles:tileBlocks(n[1],[n[2],n[3]]), tilesLead:n[0], scaffold:"Nach weil, dass, wenn, obwohl, ob steht das konjugierte Verb am Ende.",
      explain:"Im Nebensatz steht das Verb am Ende: "+n[1], speak:n[0]+" "+n[1], blankFill:true, fills:[n[1]]}; }
  const k=KBY[it.word], isK=it.form==="K", corr=isK?k.k:k.s, t=isK?k.tk:k.ts;
  return {prompt:'<div class="hint">'+(isK?"Komparativ":"Superlativ")+'</div>'+big+k.adj+'</div><div class="sentence" style="margin-top:10px">'+t.replace(/\{[KS]\}/,'<span class="blank">?</span>')+'</div>',
    options:shuffle([corr].concat(isK?k.wk:k.ws)), correct:corr, scaffold:isK?"Komparativ: -er, oft mit Umlaut (alt → älter), + als.":"Superlativ: am …sten (am ältesten).",
    explain:k.adj+", "+k.k+(KOMP2K[k.adj]?" (auch: "+KOMP2K[k.adj].join(", ")+")":"")+", "+k.s+(KOMP2[k.adj]?" (auch: "+KOMP2[k.adj].join(", ")+")":"")+".", speak:t.replace(/\{[KS]\}/,corr), blankFill:true, fills:[corr], typed:[corr].concat((isK?KOMP2K:KOMP2)[k.adj]||[]), typedHint:isK?"z. B. älter":"z. B. am ältesten"}; }
const KOMP2={oft:["am öftesten"],früh:["am frühsten"],neu:["am neusten"]}, KOMP2K={oft:["häufiger"]};   // Duden: auch richtig

// ================= Items =================
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function adjAuch(it,article,correct){ const g2=G2[it.w]; if(!g2) return null; const g0=G[it.w]; let r=null;   // zweiter Artikel (das Laptop): gleicher Artikel im Satz -> andere Endung auch richtig
  try{ G[it.w]=g2; const def=it.def!==false; if(adjArt(it.w,it.cs,def)===article){ const x=adjF(it.adj,adjEndF(it.w,it.cs,def)); if(x!==correct) r=[x]; } } finally{ G[it.w]=g0; } return r; }
function adjF(a,e){ if(!e) return a; if(a==="hoch") return "hoh"+e;   // Adjektiv + Endung: hoch -> hohes, gerade -> gerades, dunkel -> dunkles, sauer/teuer -> saures/teures
  if(/e$/.test(a)) return a.slice(0,-1)+e; if(/el$/.test(a)) return a.slice(0,-2)+"l"+e; if(/(au|eu)er$/.test(a)) return a.slice(0,-2)+"r"+e; return a+e; }
function deUml(s){return s.replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/Ä/g,"A").replace(/Ö/g,"O").replace(/Ü/g,"U");}
function umlautTip(sing,plur){ const S=sing.toLowerCase(), Pl=plur.toLowerCase(); if(/au/.test(S)&&/äu/.test(Pl)&&!/äu/.test(S)) return "Tipp: au wird äu.";   // nur wenn der Umlaut neu ist (nicht bei Mädchen, König)
  if(/ä/.test(Pl)&&!/ä/.test(S)) return "Tipp: a wird ä."; if(/ö/.test(Pl)&&!/ö/.test(S)) return "Tipp: o wird ö.";
  if(/ü/.test(Pl)&&!/ü/.test(S)) return "Tipp: u wird ü."; return ""; }
// zweite richtige Pluralform (Duden "auch", zweite Bedeutung): nie als Falschantwort, beim Tippen richtig
const PL2={Regenbogen:["Regenbogen"],Zwieback:["Zwiebacke"],Magnet:["Magneten"],Mosaik:["Mosaike"],Mineral:["Minerale"],Monitor:["Monitoren"],Ski:["Ski"],Fasan:["Fasanen"],Mammut:["Mammute"],Fleck:["Flecke"],
  Labor:["Labore"],Schal:["Schale"],Tablett:["Tablette"],Karton:["Kartone"],Magen:["Magen"],Mast:["Maste"],Kasten:["Kasten"],Herzog:["Herzoge"],Reptil:["Reptile"],Park:["Parke"],Kotelett:["Kotelette"],
  Wrack:["Wracke"],Papagei:["Papageie"],Kran:["Krane"],Luftballon:["Luftballone"],Salami:["Salami"],Grad:["Grad"],Pizza:["Pizzen"],Komma:["Kommata"],Balkon:["Balkons"],Lift:["Lifts"],Pudding:["Puddings"],
  "Strauß":["Strauße"],Ton:["Tone"],Star:["Stare"],Motor:["Motore"],Kumpel:["Kumpels"],Onkel:["Onkels"],Sau:["Sauen"],Bank:["Banken"],Stock:["Stock"],
  Paprika:["Paprika"],Karussell:["Karusselle"],Bumerang:["Bumerange"],Stau:["Staue"],Sandwich:["Sandwiche","Sandwichs"],Cent:["Cent"],"Parfüm":["Parfüme","Parfums"],
  Junge:["Jungs"],Tunnel:["Tunnels"],Sauna:["Saunen"],Salto:["Salti"],Ananas:["Ananasse"],Lexikon:["Lexiken"],Wort:["Worte"],Euro:["Euro"],Dollar:["Dollar"],"Stück":["Stück"],
  Denkmal:["Denkmale"],Geschmack:["Geschmäcker"],Kaktus:["Kaktusse"],Pfau:["Pfaue"],Dorn:["Dorne"],Licht:["Lichte"],Gesicht:["Gesichte"],Waggon:["Waggone"]};
function plOpts(w){const pl=P[w]; const cand=[];
  if(deUml(pl)!==pl) cand.push(deUml(pl));            // Umlaut-Falle zuerst (Bälle vs Balle)
  [w, w+"e", w+"en", w+"er", w+"s"].forEach(x=>cand.push(x));
  const c=[...new Set(cand.filter(x=>x!==pl&&!(PL2[w]||[]).includes(x)))];
  return shuffle([pl].concat(c.slice(0,CFG.antworten4?3:2)).filter(Boolean)).map(x=>"die "+x);}   // antworten4 (Jason, Mike 2026-11-01): 4 statt 3 Antworten
const G2={Bonbon:"der",Laptop:"das",Lasso:"der",Poster:"der",Sandwich:"der",Schnipsel:"das",Puzzle:"der",Baguette:"die",Navi:"der",Tablet:"der",Display:"der",Filter:"das",Dschungel:"das",Paprika:"der",Fremde:"die",Juwel:"der"};   // Duden: zweiter Artikel auch richtig
function genusHint(w){const g=G[w];
  if(G2[w]) return "Beides geht: "+g+" oder "+G2[w]+" "+w+".";
  if(/chen$/.test(w)&&g==="das") return "Wörter auf -chen sind immer das.";   // Kuchen, Knochen, Drachen: kein Verkleinerungs-chen
  if(/ung$/.test(w)&&g==="die") return "Wörter auf -ung sind die.";
  if(/e$/.test(w)&&g==="die") return "Viele Wörter auf -e sind die.";
  if(/er$/.test(w)&&g==="der") return "Viele Wörter auf -er sind der.";
  return "";}
// ===== Fachwortschatz einer Gruppe (CFG.fach, Jason, Mike 2026-10-25): eigene Woerterliste statt Grundwortschatz =====
// Datei src/data/<CFG.fach>.txt, build.py setzt sie nur fuer diese Gruppe ein. "## 31 Name" = Thema (Stufe), dann
// Artikel|Wort|Plural ("-" = keine Mehrzahl-Karte)|中文|weitere richtige Antworten (mit Artikel, durch ; getrennt)
// ABK|Kurzform|Langform|中文|weitere richtige Langformen. Karten-IDs: b:Wort (Bedeutung), g:Wort, p:Wort, ab:Kurzform.
const FACH=[]; { let th=0; `%%FACH%%`.split("\n").forEach(l=>{ l=l.trim(); if(!l) return; const m=/^##\s*(\d+)/.exec(l); if(m){ th=+m[1]; return; } if(l[0]==="#") return;
  const f=l.split("|").map(s=>s.trim()), alle=(f[4]||"").split(";").map(s=>s.trim()).filter(Boolean), alt=alle.filter(s=>!/^Pl\. /.test(s)), plAlt=alle.filter(s=>/^Pl\. /.test(s)).map(s=>s.slice(4));   // "Pl. die …" = weitere richtige Mehrzahl
  const nur=f[5]==="A";   // nur Auswahl, nicht tippen (Jason: Fugen -n-/-en-/-e-/-s- nicht selbst bilden)
  if(f[0]==="ABK") FACH.push({abk:true,th,kurz:f[1],lang:f[2],zh:f[3],alt,nur}); else FACH.push({th,art:f[0],w:f[1],pl:f[2]==="-"?"":f[2],zh:f[3],alt,plAlt,nur}); }); }
const FACH_NUR=new Set(FACH.filter(x=>x.nur&&!x.abk).map(x=>x.w)), FACH_PL2={}; FACH.forEach(x=>{ if(x.plAlt&&x.plAlt.length) FACH_PL2[x.w]=x.plAlt; });
const FACH_ALLEIN=FACH.length>0&&!CFG.fachDazu;   // fachDazu (Lillian, 2026-11-10): Unterrichtswoerter ZUSAETZLICH zum normalen Wortschatz, zuerst dran, mit Bedeutungskarte
if(CFG.fachDazu) FACH.forEach((x,i)=>{ if(x.abk) return; G[x.w]=x.art; if(x.pl) P[x.w]=x.pl; ZH_N[x.w]=x.zh; NRANK[x.w]=-100000+i; });
if(FACH_ALLEIN){ [G,P,ZH_N,NRANK,IMGS].forEach(o=>{ for(const k in o) delete o[k]; });   // kein Kinderwortschatz, keine Fotos, keine Kinder-Bedeutungen
  FACH.forEach((x,i)=>{ if(x.abk) return; G[x.w]=x.art; if(x.pl) P[x.w]=x.pl; ZH_N[x.w]=x.zh; NRANK[x.w]=i; }); }
function fachItems(){ const o=[]; FACH.forEach(x=>{ if(x.abk){ o.push({id:"ab:"+x.kurz,stage:x.th,kind:"abk",word:x.kurz,x}); return; }
  o.push({id:"b:"+x.w,stage:x.th,kind:"bed",word:x.w,x}); o.push({id:"g:"+x.w,stage:x.th,kind:"genus",word:x.w,answer:x.art});
  if(x.pl) o.push({id:"p:"+x.w,stage:x.th,kind:"plural",word:x.w}); }); return o; }   // Reihenfolge der Datei: erst die Bedeutung, dann Artikel und Mehrzahl
function fachThema(it){ const s=STAGES.find(x=>x.id===it.stage); return s?s.name:""; }
const zhKern=s=>s.replace(/（[^）]*）/g,"");
function fachNah(a,b){ const A=a.w.toLowerCase(), B=b.w.toLowerCase(), za=zhKern(a.zh), zb=zhKern(b.zh);   // nie zusammen in einer Auswahl: Teilwort (Ion/Anion), gleiches Chinesisch (莫耳/莫耳數),
  if(A.includes(B)||B.includes(A)||(za&&zb&&(za.includes(zb)||zb.includes(za)))) return true;                       // Zusatzantwort des anderen, Paare aus dem Steckbrief (fachNichtZusammen)
  const altW=s=>s.split(" ").slice(1).join(" ").toLowerCase();
  if(a.alt.some(s=>altW(s)===B)||b.alt.some(s=>altW(s)===A)) return true;
  return (CFG.fachNichtZusammen||[]).some(p=>p.includes(a.w)&&p.includes(b.w)); }
function bedCard(it){ const x=it.x, corr=x.art+" "+x.w, ok=y=>!y.abk&&y.w!==x.w&&!fachNah(x,y), gleich=FACH.filter(y=>ok(y)&&y.th===x.th), pool=gleich.length?gleich:FACH.filter(ok), o=rnd(pool.length?pool:FACH.filter(y=>!y.abk&&y.w!==x.w));
  return {prompt:'<div class="hint">Wie heißt das auf Deutsch?'+(CFG.uiZh?'<br><small>德文怎麼說？</small>':'')+'</div><div class="hint" style="font-size:13px;">'+esc(fachThema(it))+'</div><div class="word" lang="zh-Hant">'+esc(x.zh)+'</div>',
    options:shuffle([corr, rnd(["der","die","das"].filter(a=>a!==x.art&&!(a==="die"&&x.pl===x.w)&&!x.alt.includes(a+" "+x.w)))+" "+x.w, o.art+" "+o.w].concat(CFG.antworten4?(()=>{ const p2=pool.filter(y=>y.w!==o.w&&!fachNah(o,y)), q=p2.length?rnd(p2):null; return q?[q.art+" "+q.w]:[]; })():[])), correct:corr, scaffold:"",   // falscher Artikel + anderes Wort derselben Vorlesung
    explain:corr+(x.pl?", die "+x.pl:"")+"."+(x.alt.length?" Auch richtig: "+x.alt.join(", ")+".":""), speak:corr, typed:x.nur?undefined:[corr].concat(x.alt), typedHint:"mit Artikel, Anfang: "+x.w.charAt(0)+"…"+(CFG.uiZh?"（加冠詞）":"")}; }
function abkCard(it){ const x=it.x, andere=shuffle(FACH.filter(y=>y.abk&&y.lang!==x.lang)).slice(0,CFG.antworten4?3:2).map(y=>y.lang);
  return {prompt:'<div class="hint">Wofür steht die Abkürzung?'+(CFG.uiZh?'<br><small>這個縮寫代表什麼？</small>':'')+'</div><div class="hint" style="font-size:13px;">'+esc(fachThema(it))+'</div><div class="word">'+esc(x.kurz)+'</div>',
    options:shuffle([x.lang].concat(andere)), correct:x.lang, scaffold:"", explain:x.kurz+" = "+x.lang+" ("+x.zh+")"+(x.alt.length?". Auch richtig: "+x.alt.join(", "):"")+".", speak:x.lang, typed:x.nur?undefined:[x.lang].concat(x.alt), typedHint:"ohne Artikel, Anfang: "+x.lang.charAt(0)+"…"}; }
function buildItems(){if(FACH_ALLEIN) return fachItems();
  const items=[];
  Object.keys(G).forEach(w=>items.push({id:"g:"+w,stage:1,kind:"genus",word:w,answer:G[w]}));
  const OHNE_PL=new Set(["Geld", "Papier", "Spaß", "Hilfe", "Luft", "Himmel", "Haut", "Ordnung", "Schluss", "Honig", "Öl", "Schokolade", "Marmelade", "Müsli", "Kreide", "Pappe", "Asche", "Brühe", "Seide", "Teig", "Tinte", "Wachs", "Lack", "Garn", "Kompost", "Getreide", "Pulver", "Sprudel", "Gemüse", "Geschirr", "Besteck", "Donner", "Nebel", "Frost", "Dampf", "Glut", "Grippe", "Freude", "Not", "Brust", "Mops", "Fett", "Unkraut", "Moos", "Schoß", "Strom", "Mittag"]);   // Mike 2026-09-27: keine Mehrzahl-Karte fuer Woerter, die man praktisch nur in der Einzahl benutzt (Artikel-Karte bleibt)
  Object.keys(P).filter(w=>!OHNE_PL.has(w)).forEach(w=>items.push({id:"p:"+w,stage:2,kind:"plural",word:w}));
  const expl=(arr,stage,idp,ex)=>{const o=[]; arr.forEach((x,fi)=>x.pool.forEach(w=>o.push({id:idp+fi+":"+w,stage,kind:"case",x:ex?Object.assign({},x,ex):x,w:w}))); return o;};
  expl(W,3,"w:").forEach(it=>items.push(it));   // alle Satzrahmen (frueher nach 100 Karten abgeschnitten)
  if(STAGES.some(x=>x.id===3)) expl(W_KLO,3,"wk:").forEach(it=>items.push(it));   // aufs Klo / auf dem Klo, auf die / auf der Toilette (Mike: hoert er oft falsch)
  expl(D,4,"d:").slice(0,100).forEach(it=>items.push(it));
  expl(A,5,"a:").slice(0,100).forEach(it=>items.push(it));
  expl(D,6,"m:d",{trueCase:"dat"}).slice(0,34).forEach(it=>items.push(it));
  expl(A,6,"m:a",{trueCase:"akk"}).slice(0,33).forEach(it=>items.push(it));
  expl(W,6,"m:w",{wechsel:true}).slice(0,33).forEach(it=>items.push(it));
  EXTRA.forEach(w=>items.push({id:"pr:"+w,stage:7,kind:"pron",word:w}));
  EXTRA.forEach(w=>items.push({id:"po:"+w,stage:8,kind:"poss",word:w}));
  EXTRA.forEach((w,i)=>{const er=i%2===0; const who=w==="Auto"?(er?"der Vater":"die Mutter"):(er?PER_ER:PER_SIE)[Math.floor(i/2)%5]; items.push({id:"ps:"+w,stage:9,kind:"poss3",word:w,gp:er?"er":"sie",who:who});});
  EXTRA.forEach(w=>items.push({id:"pa:"+w,stage:10,kind:"pakk",word:w}));
  buildAdj().forEach(it=>items.push(it));
  if(STAGES.some(x=>x.id===26)) naItems().forEach(it=>items.push(it));   // der oder den? (nur Gruppen mit Stufe 26)
  if(STAGES.some(x=>x.id===15)) VERBS.forEach(v=>{ if(perfSents(v).length) items.push({id:"pf:"+v.inf,stage:15,kind:"perf",word:v.inf});
    if(v.irr&&pratSents(v).length) items.push({id:"pt:"+v.inf,stage:16,kind:"prat",word:v.inf}); });
  topicItems().forEach(it=>items.push(it));   // Stufe 17+ (nur Stufen, die die Gruppe hat)   // Stufe 17-20
  return items;}
const ITEMS=buildItems().concat(CFG.fachDazu?FACH.filter(x=>!x.abk).map(x=>({id:"b:"+x.w,stage:x.th,kind:"bed",word:x.w,x})):[]).filter(it=>!(CFG.ohneKarten||[]).includes(it.id)&&STAGES.some(x=>x.id===it.stage));   // nur Themen, die im Steckbrief stehen (Elinor: 1, 2, 7, 8)   // ohneKarten im Steckbrief: einzelne unpassende Karten (auch in src/tests/entfernt.txt eintragen)
const byId={}; ITEMS.forEach(it=>byId[it.id]=it);
// Merkhilfen fuer Problemwoerter (Wochenbericht 2026-11-08: Karten mit ueber 15 offenen Fehlerpunkten), Karten-ID -> ein Satz, steht nach einer falschen Antwort unter der Erklaerung
const MERKHILFE={
  "g:Diktat":"Tipp: das Diktat wie das Heft. Du schreibst das Diktat ins Heft.",
  "g:Bibliothek":"Tipp: Die Bibliothek ist dasselbe wie die Bücherei, und Wörter auf -erei sind die.",
  "g:Ufer":"Tipp: Das Ufer liegt am Wasser, und beide sind das.",
  "g:Nadel":"Tipp: die Nadel wie die Schere, beide brauchst du beim Nähen.",
  "g:Flughafen":"Tipp: Meist bestimmt der letzte Teil des Wortes den Artikel: der Hafen, also der Flughafen.",
  "w:22:Baum":"Tipp: Wer steigt, ist erst unten und dann oben. Das ist eine Wohin-Frage, also auf den Baum.",
  "a:27:Sofa":"Tipp: Bei das-Wörtern ändert sich der Artikel nach um nicht: um das Sofa.",
  "g:Abend":"Tipp: Die Tageszeiten sind der: der Morgen, der Mittag, der Abend. Aber: die Nacht.",
  "g:Morgen":"Tipp: Die Tageszeiten sind der: der Morgen, der Mittag, der Abend. Aber: die Nacht.",
  "g:Ort":"Tipp: der Ort wie der Park.",
  "g:Land":"Tipp: das Land wie das Feld.",
  "g:Ordnung":"Tipp: wie die Zeitung und die Übung.",
  "g:Vater":"Tipp: Wörter für einen Mann oder Jungen sind fast immer der: der Vater, der Bruder, der Opa.",
  "adj:11:nom:i:Kopfhörer:laut":"Tipp: Wörter für Geräte auf -er sind meist der, wie der Fernseher. Also: ein lauter Kopfhörer.",
  // Wochenbericht 2026-11-09
  "g:Gott":"Tipp: der Gott wie der König.",
  "g:Weg":"Tipp: der Weg wie der Garten.",
  "g:Zeit":"Tipp: die Zeit wie die Uhr.",
  "g:Welt":"Tipp: die Welt wie die Erde.",
  // Wochenbericht 2026-11-18
  "g:Lautsprecher":"Tipp: der Lautsprecher wie der Fernseher.",
  "w:4:Stuhl":"Tipp: Wer etwas hinlegt, bewegt es. Das ist eine Wohin-Frage, also auf den Stuhl.",
  "g:Angst":"Tipp: die Angst wie die Wut.",
  "adj:11:nom:d:Tablet:neu":"Tipp: Nach das endet das Adjektiv auf -e: das neue Tablet. Nach ein, kein oder mein kommt -es: ein neues Tablet.",
  "adj:12:akk:i:Regal:neu":"Tipp: Im Akkusativ ändert sich die Endung nur bei der-Wörtern: ein neuer Tisch, im Akkusativ einen neuen Tisch. Bei das-Wörtern bleibt sie wie im Nominativ: ein neues Regal.",
  "t25:z49dtj":"Tipp: Es heißt „sich für etwas interessieren“ und „das Thema“. Darum steht hier für das."
};
// liefert {prompt(html), options[], correct, explain, speak}
function cardData(it){ const d=cardData0(it); if(d&&MERKHILFE[it.id]) d.explain=(d.explain?d.explain+" ":"")+MERKHILFE[it.id]; return d; }
function cardData0(it){
  if(it.kind==="bed") return bedCard(it); if(it.kind==="abk") return abkCard(it);   // Fachwortschatz (CFG.fach)
  if(it.kind==="perf"||it.kind==="prat") return verbCard(it);
  if(it.kind==="nomakk") return nomakkCard(it);
  if(CFG.teenPron && /^(pron|poss|poss3|pakk)$/.test(it.kind)) return pronCard(it);   // Stufe 7-10: Alltagsnomen, wechselnde Saetze
  if(/^(pres|modal|nsatz|komp|order|cloze|fehler)$/.test(it.kind)) return topicCard(it);   // Stufe 17-20
  if(it.kind==="genus"){
    return {prompt:'<div class="hint">Welcher Artikel?'+(CFG.uiZh?'<br><small>哪一個冠詞？</small>':'')+'</div>'+(IMGS[it.word]?'<img class="wordimg" src="'+IMGS[it.word]+'" alt="" loading="lazy">':'')+'<div class="word">'+it.word+spk(it.word)+'</div>',
      options:shuffle(["der","die","das"]), correct:G[it.word], auch:G2[it.word]?[G2[it.word]]:null, scaffold:genusHint(it.word),
      explain:genusHint(it.word)||("Merk dir: "+G[it.word]+" "+it.word+"."), speak:G[it.word]+" "+it.word};
  }
  if(it.kind==="plural"){
    return {prompt:'<div class="hint">Wie heißt die Mehrzahl?'+(CFG.uiZh?'<br><small>複數是什麼？</small>':'')+'</div>'+(IMGS[it.word]?'<img class="wordimg" src="'+IMGS[it.word]+'" alt="" loading="lazy">':'')+'<div class="word">'+G[it.word]+" "+it.word+spk(G[it.word]+" "+it.word)+'</div>',
      options:plOpts(it.word), correct:"die "+P[it.word], scaffold:umlautTip(it.word,P[it.word]),
      explain:"Die Mehrzahl ist „die "+P[it.word]+"“."+(PL2[it.word]?" Auch richtig: die "+PL2[it.word].join(", die ")+".":""), speak:"die "+P[it.word], typed:FACH_NUR.has(it.word)?undefined:["die "+P[it.word],P[it.word]].concat((PL2[it.word]||[]).flatMap(x=>["die "+x,x])).concat((FACH_PL2[it.word]||[]).flatMap(x=>[x,x.replace(/^die /,"")])), typedHint:"z. B. die Bälle"};
  }
  if(it.kind==="pron"){const g=G[it.word]; const corr=g==="der"?"er":g==="die"?"sie":"es";
    return {prompt:'<div class="hint">Welches Wort passt?</div><div class="word">'+g+" "+it.word+spk(g+" "+it.word)+'</div><div class="sentence" style="margin-top:10px">→ <span class="blank">?</span> ist da.</div>',
      options:["er","sie","es"], correct:corr, scaffold:"der → er, die → sie, das → es",
      explain:"Merke: "+g+" "+it.word+" → "+corr+".", speak:g+" "+it.word, blankFill:true, fills:[corr.charAt(0).toUpperCase()+corr.slice(1)], typed:[corr], typedHint:"er, sie oder es"};
  }
  if(it.kind==="poss"){const g=G[it.word]; const corr=g==="die"?"meine":"mein";
    return {prompt:'<div class="hint">mein oder meine?</div><div class="sentence">Das ist <span class="blank">?</span> '+it.word+spk(it.word)+'.</div>',
      options:["mein","meine"], correct:corr, scaffold:"der/das → mein, die → meine",
      explain:"Es heißt "+corr+" "+it.word+" ("+g+" "+it.word+").", speak:corr+" "+it.word, blankFill:true, typed:[corr], typedHint:"mein oder meine"};
  }
  if(it.kind==="poss3"){const g=G[it.word], end=g==="die"?"e":""; const corr=(it.gp==="er"?"sein":"ihr")+end;
    return {prompt:'<div class="hint">sein oder ihr?</div>'+(IMGS[it.word]?'<img class="wordimg" src="'+IMGS[it.word]+'" alt="" loading="lazy">':'')+'<div class="sentence">Das ist '+it.who+'.<br>Das ist <span class="blank">?</span> '+it.word+'.</div>',
      options:shuffle(["sein","seine","ihr","ihre"]), correct:corr, scaffold:"er → sein, sie → ihr (bei die-Wörtern + e)",
      explain:it.who+": "+(it.gp==="er"?"er → sein":"sie → ihr")+", also „"+corr+" "+it.word+"“.", speak:corr+" "+it.word, blankFill:true, typed:[corr], typedHint:"sein, seine, ihr oder ihre"};
  }
  if(it.kind==="pakk"){const g=G[it.word]; const akk=g==="der"?"den":(g==="die"?"die":"das"); const corr=g==="der"?"ihn":(g==="die"?"sie":"es");
    return {prompt:'<div class="hint">ihn, sie oder es?</div>'+(IMGS[it.word]?'<img class="wordimg" src="'+IMGS[it.word]+'" alt="" loading="lazy">':'')+'<div class="sentence">'+pakkWho(it.word)+' '+akk+' '+it.word+'.<br>'+pakkWho(it.word)+' <span class="blank">?</span>.</div>',
      options:["ihn","sie","es"], correct:corr, scaffold:"den → ihn, die → sie, das → es",
      explain:akk+" "+it.word+" → "+corr+".", speak:pakkWho(it.word)+" "+corr, blankFill:true, typed:[corr], typedHint:"ihn, sie oder es"};
  }
  if(it.kind==="adj"){
    const g=G[it.w], cs=it.cs, def=it.def!==false;
    const article=adjArt(it.w,cs,def), end=adjEndF(it.w,cs,def), correct=adjF(it.adj,end);
    const leads=ADJ_LEAD[cs].filter(l=>!( (/^(kaputt|hässlich|langweilig|leer|schmutzig)$/.test(it.adj)&&/braucht|träumt|suche/.test(l))
      || (/^(alt|dünn|grau|kalt|voll|schwer|heiß|gültig|klein|billig|hart|laut|kurz)$/.test(it.adj)&&/träumt/.test(l)) || (/^(schwer|laut)$/.test(it.adj)&&/braucht/.test(l)) ));   // niemand braucht/sucht/traeumt von etwas Kaputtem
    const lead = rnd(leads.length?leads:ADJ_LEAD[cs]);   // wechselnde Satzanfaenge
    const opts=(OPTSET[it.stage]||["e","en"]).map(e=>adjF(it.adj,e)), auchA=adjAuch(it,article,correct);
    let scaf;
    if(cs==="dat") scaf="Dativ ("+CFG.adjDatPrep+" dem, "+CFG.adjDatPrep+" der, "+CFG.adjDatPrep+" einem, "+CFG.adjDatPrep+" einer): immer -en.";
    else if(def) scaf=(g==="der"&&cs==="akk") ? "den (der-Wort): -en." : "Nach "+article+": -e.";
    else if(g==="die") scaf="eine (die-Wort): -e, wie nach die.";
    else if(g==="der") scaf=(cs==="akk") ? "einen (der-Wort): -en." : "ein (der-Wort): -er.";
    else scaf="ein (das-Wort): -es.";
    return {prompt:'<div class="hint">Welche Endung?</div>'+(IMGS[it.w]?'<img class="wordimg" src="'+IMGS[it.w]+'" alt="" loading="lazy">':'')+'<div class="sentence">'+lead+' '+article+' <span class="blank">?</span> '+it.w+'.</div><div class="scaffold" style="margin-top:10px;">('+it.adj+')</div>',
      options:shuffle(opts), correct:correct, scaffold:scaf,
      explain:"„"+lead+" "+article+" "+correct+" "+it.w+"“. "+scaf+(auchA?" Auch richtig: „"+article+" "+auchA[0]+" "+it.w+"“ ("+G2[it.w]+" "+it.w+").":""), speak:lead+" "+article+" "+correct+" "+it.w, blankFill:true, typed:[correct,end,"-"+end].concat(auchA||[]), auch:auchA, typedHint:it.adj+" + Endung"};
  }
  const x=it.x;
  const seen=(S.cards[it.id]&&S.cards[it.id].seen)||[];
  const unseen=x.pool.filter(n=>!seen.includes(n));
  const pk=unseen.length?unseen:x.pool;            // ungesehene Nomen zuerst -> alle Varianten kommen dran
  const w = it.w || pk[Math.floor(Math.random()*pk.length)];
  const cc = it.stage===4 ? "dat" : it.stage===5 ? "akk" : it.stage===6 ? (x.trueCase||x.c) : x.c;
  let correct=chunk(x.prep,w,cc);
  let options, scaf;
  if(it.stage===6 && x.wechsel){
    options=[chunk(x.prep,w,"akk"),chunk(x.prep,w,"dat"),merge(x.prep,WECHSEL3[G[w]])];     // Wo/Wohin ohne Hinweis, Verb lesen
    scaf="Bewegung (wohin) oder Ruhe (wo)? Lies das Verb.";
  }
  else if(it.stage===6){
    const oc = cc==="dat"?"akk":"dat";
    const og = cc==="dat" ? (art(w,"dat")==="dem"?"der":"dem") : (art(w,"akk")==="den"?"die":"den");
    options=[correct, chunk(x.prep,w,oc), merge(x.prep,og)];   // richtiger Fall vs. falscher Fall vs. falsches Genus
    scaf="Lies das kleine Wort: mit, aus, bei, zu, von → Dativ. für, ohne, durch, um, gegen → Akkusativ.";
  }
  else if(it.stage===5){ options=[merge(x.prep,"den"),merge(x.prep,"die"),merge(x.prep,"das")];
    scaf="für, ohne, durch, um, gegen → immer die Akkusativ-Form"; }
  else if(it.stage===3){ options=[chunk(x.prep,w,"akk"),chunk(x.prep,w,"dat"),merge(x.prep,WECHSEL3[G[w]])]; scaf=x.h; }
  else { const other=art(w,"dat")==="dem"?"der":"dem";
    options=[correct,merge(x.prep,other),merge(x.prep,art(w,"akk"))];
    scaf="mit, aus, bei, zu, von → immer die Dativ-Form"; }
  options=options.map(o=>(o!==correct && o===merge(x.prep,"die") && G[w]!=="die" && P[w]===w) ? ["der","dem"].map(a=>merge(x.prep,a)).find(a=>a!==correct&&!options.includes(a))||o : o);   // "für die Lehrer" waere ein richtiger Mehrzahl-Satz
  options=shuffle([...new Set(options)]);
  let rule;
  if(it.stage===3 || (it.stage===6&&x.wechsel)) rule = cc==="akk" ? "Wohin? Da bewegt sich etwas hin." : "Wo? Da bewegt sich nichts, es ist schon da.";
  else if(it.stage===4 || (it.stage===6&&cc==="dat")) rule = "Nach mit, aus, bei, zu, von kommt der Dativ.";
  else rule = "Nach für, ohne, durch, um, gegen kommt der Akkusativ.";
  if(x.kurz){ const k=o=>o==="auf das"?"aufs":o; options=options.map(k); if(correct==="auf das") correct="aufs"; }   // umgangssprachlich normal: aufs Klo
  const satz=it.stage===3||(it.stage===6&&x.wechsel), ganz=o=>x.pre+" "+o+" "+w+".";   // Wo/Wohin: ganze Saetze als Antworten, damit das Verb mitgelesen wird (Mike 2026-09-28)
  return {prompt:'<div class="sentence">'+x.pre+' <span class="blank">?</span> '+w+'.</div><div class="scaffold" style="margin-top:10px;">('+x.prep+' …)</div>',
    options:satz?options.map(ganz):options, correct:satz?ganz(correct):correct, fills:[correct], scaffold:scaf, explain:"Merke: "+G[w]+" "+w+". "+rule+(correct!==x.prep+" "+art(w,cc)?" ("+x.prep+" "+art(w,cc)+" = "+correct+")":""), speak:correct+" "+w, blankFill:true, w:w, typed:(T=>[...new Set(T.concat(T.map(v=>v+" "+w)))])([correct,x.prep+" "+art(w,cc),art(w,cc)].concat(MERGE2[x.prep+" "+art(w,cc)]||[])).concat(satz?[ganz(correct)]:[]), typedHint:x.prep+" + Artikel"};   /* auch mit Nomen: "auf dem Tisch" */
}
function pakkWho(w){ const i=Math.max(0,EXTRA.indexOf(w)); return PAKK_WHO[i%PAKK_WHO.length]+" "+PAKK_VERB[Math.floor(i/2)%PAKK_VERB.length]; }
function spk(text){return "";}  // Vorlese-Dreieck in der Frage entfernt (kein Tipp mehr)
function label(it){ if(it.kind==="bed") return it.x.art+" "+it.x.w+" ("+it.x.zh+")"; if(it.kind==="abk") return it.x.kurz+" = "+it.x.lang;
  if(it.kind==="perf"){const v=VBY[it.word]; return AUXF[v.aux]["3s"]+" "+v.part+" ("+v.inf+")";}
  if(it.kind==="prat"){const v=VBY[it.word]; return v.prat+(v.sep?" "+v.sep:"")+" ("+v.inf+")";}
  if(it.kind==="pres"||it.kind==="modal"){const v=PBY[it.kind+":"+it.word]; return "du "+v.forms["2s"]+", er "+v.forms["3s"]+" ("+v.inf+")";}
  if(it.kind==="nsatz") return NSATZ[it.idx][1];
  if(it.kind==="order") return TITEM[it.id][0];
  if(it.kind==="fehler") return fehlerParse(TITEM[it.id]).satz;
  if(it.kind==="cloze"){ const f=TITEM[it.id]; return f[0].replace("{_}",f[2]); }
  if(it.kind==="komp"){const k=KBY[it.word]; return it.form==="K"?k.k:k.s;}
  if(it.kind==="plural") return "die "+P[it.word]; if(it.kind==="genus") return G[it.word]+" "+it.word;
  if(it.kind==="pron"){const g=G[it.word]; return (g==="der"?"er":g==="die"?"sie":"es")+" ("+it.word+")";}
  if(it.kind==="poss") return (G[it.word]==="die"?"meine":"mein")+" "+it.word;
  if(it.kind==="poss3"){const end=G[it.word]==="die"?"e":""; return (it.gp==="er"?"sein":"ihr")+end+" "+it.word;}
  if(it.kind==="pakk"){const g=G[it.word]; return (g==="der"?"ihn":g==="die"?"sie":"es")+" ("+it.word+")";}
  if(it.kind==="adj"){ const def=it.def!==false; return adjArt(it.w,it.cs,def)+" "+adjF(it.adj,adjEndF(it.w,it.cs,def))+" "+it.w; }
  const x=it.x, w=it.w||x.pool[0], cc=it.stage===4?"dat":it.stage===5?"akk":it.stage===6?(x.trueCase||x.c):x.c; return chunk(x.prep,w,cc)+" "+w; }

// ================= Zustand =================
const KEY=CFG.teacher?CFG.teacherKey:CFG.key;   // eigener Speicher je Gruppe (localStorage gilt fuer die ganze Domain)
const EXTRA_ROUNDS=!!(CFG.teacher||CFG.extraRounds);   // false: eine Runde pro Tag, abgebrochene Runde wird fortgesetzt
const INTERVAL={1:1,2:2,3:4,4:8,5:15,6:30,7:60,8:120,9:240};   // Box 7-9: sichere Karten nur noch alle 2, 4, 8 Monate (sonst waechst die Wiederholungslast mit jedem gelernten Wort)
const MAX_BOX=9;
// ===== Anki-artige Planung ohne Knoepfe: jede Karte hat eigenen Abstand (iv) und eigene Leichtigkeit (ease) =====
// Bewertung automatisch: falsch = nochmal, richtig aber langsam = schwer, richtig = gut, sichere Karte sofort richtig = einfach
let shownAt=0, answeredAt=0, curD=null, helpUsed=false;   // helpUsed: Regel angesehen -> hoechstens "schwer"
function gradeFor(it,card){ const rt=(answeredAt||Date.now())-shownAt, box=card.box||0;
  const typed=box>=3&&(it.kind==="genus"||(CFG.typedRecall&&!!(curD&&(curD.typed||curD.tiles))));                       // sichere Karten werden getippt -> mehr Zeit
  const fast=typed?6000:(/^(genus|plural)$/.test(it.kind)?2500:4000), slow=fast*2.5;
  if(helpUsed||rt>slow) return 1; if(rt<fast && box>=SICHER_BOX) return 3; return 2; }
function planCard(card,grade,t){ card.ease=card.ease||2.5;
  const prev=card.iv||INTERVAL[Math.max(1,(card.box||1)-1)]||1, elapsed=card.last!=null?Math.max(0,t-card.last):prev;
  let iv;
  if((card.box||0)<=3) iv=INTERVAL[card.box]||1;                                          // Lernphase: 1, 2, 4 Tage
  else { const base=Math.max(prev,(prev+elapsed)/2);                                      // spaeter noch gewusst -> zaehlt mit (wie Anki)
    if(grade===1){ card.ease=Math.max(1.3,card.ease-0.15); iv=base*1.2; }
    else if(grade===3){ card.ease=Math.min(3,card.ease+0.15); iv=base*card.ease*1.3; }
    else iv=base*card.ease;
    iv=Math.max(iv,prev+1); }
  iv=Math.min(365,Math.max(1,Math.round(iv)));
  if(iv>=4&&(card.box||0)>3){ const fz=Math.max(1,Math.round(iv*0.05)); iv=Math.min(365,iv+Math.floor(Math.random()*(2*fz+1))-fz); }   // leicht streuen: keine Klumpen an einzelnen Tagen
  if(isLeech(card)) iv=Math.min(iv,2);
  card.iv=iv; card.due=t+iv; card.last=t; }
function lapseCard(card,t){ card.ease=Math.max(1.3,(card.ease||2.5)-0.2); card.iv=Math.max(1,Math.round((card.iv||INTERVAL[card.box]||1)*0.3)); card.last=t; }
const SICHER_BOX=4;
const LEECH_MISS=5, LEECH_OK=3;   // Problemwort: ab 5 offenen Fehlern bleibt es in Box 2 (alle 2 Tage), bis es 3x in Folge beim ersten Versuch sitzt
function isLeech(c){ return !!c && (c.miss||0)>=LEECH_MISS && (c.ok||0)<LEECH_OK; }
function weakGenus(){ const r={der:[0,0],die:[0,0],das:[0,0]};   // Artikel mit den meisten Fehlern je Wort - nur bei klarem Abstand
  for(const id in S.cards){ if(id.slice(0,2)==="g:"){ const g=G[id.slice(2)]; if(r[g]){ r[g][0]++; r[g][1]+=S.cards[id].miss||0; } } }
  if(["der","die","das"].some(g=>r[g][0]<10)) return null;
  const rate=g=>r[g][1]/r[g][0], s=["der","die","das"].sort((a,b)=>rate(b)-rate(a));
  return (rate(s[0])>=1 && rate(s[0])>=1.25*rate(s[1])) ? s[0] : null; }
function weakStage(stages){ let best=null, br=0;   // Stufe (ausser 1) mit den meisten offenen Fehlern je gesehener Karte
  for(const st of stages){ let n=0,m=0; for(const id in S.cards){ const it=byId[id]; if(it&&String(it.stage)===String(st)){ n++; m+=S.cards[id].miss||0; } }
    if(n>=5 && m/n>br){ br=m/n; best=st; } }
  return br>=0.5 ? best : null; }   // "sicher" erst, wenn ein Wort nach einer Pause von 4+ Tagen noch richtig war (vorher Box 3)
let NEW_PER_DAY, NEW_PER_SESSION, MAX_SESSION, MAX_REPEAT=3, TARGET_SESSION;   // Rundengroesse je Spielerin: erst klein, dann voll
const RUNDE_START=CFG.roundStart, RUNDE_VOLL=CFG.roundFull, RUNDE_START_TAGE=CFG.roundStartDays;   // [max Karten, max neue, Mindestfuellung]
function startPhase(){ if(!CFG.startNur||CFG.teacher) return null;   // startNur/startTage im Steckbrief: die ersten startTage Tage ab dem ersten Uebungstag nur diese Stufen, danach alles gemischt
  const b=Object.values(S.cards).map(c=>c.born).filter(x=>x!=null); return !b.length||today()-Math.min(...b)<(CFG.startTage||7) ? CFG.startNur : null; }
function rundeSetzen(){ const ab=CFG.roundFullAb?Math.floor(Date.UTC(+CFG.roundFullAb.slice(0,4),+CFG.roundFullAb.slice(5,7)-1,+CFG.roundFullAb.slice(8,10))/86400000):null;   // roundFullAb: ab diesem Datum volle Runde (sonst nach Uebungstagen)
  const voll=ab!=null ? today()>=ab : ((S&&S.streak)||0)>=RUNDE_START_TAGE, pn=CFG.rundeProName&&S&&CFG.rundeProName[S.playerName], r=voll?(pn||RUNDE_VOLL):RUNDE_START; MAX_SESSION=r[0]; NEW_PER_DAY=NEW_PER_SESSION=r[1]; TARGET_SESSION=r[2];   // rundeProName: volle Runde fuer einzelne Kinder anders (Olivia 35, Mike 2026-11-01)
  if(!((S&&S.streak)||0)) NEW_PER_DAY=NEW_PER_SESSION=MAX_SESSION; }   // allererster Uebungstag: noch nichts zu wiederholen -> volle Runde aus neuen Karten
let NACHHOL=0, NACHHOL_TAGE=0;   // stapeln im Steckbrief (Lois, Mike 2026-12-16): Karten verpasster Tage kommen zur naechsten Runde dazu
function stapelSetzen(){ NACHHOL=0; NACHHOL_TAGE=0; if(!CFG.stapeln||!S||S.lastDay==null) return; const t=today(); if(S.lastDay>=t-1) return;
  const r=[MAX_SESSION,NEW_PER_SESSION,TARGET_SESSION], pro={};
  for(const id in S.cards){ const l=S.cards[id].last; if(l>S.lastDay&&l<t) pro[l]=(pro[l]||0)+1; }   // an einem Tag ohne fertige Runde schon geuebte Karten zaehlen ab
  for(let d=S.lastDay+1; d<t; d++){ const fehlt=Math.max(0,r[0]-(pro[d]||0)); if(fehlt){ NACHHOL+=fehlt; NACHHOL_TAGE++; } }
  if(!NACHHOL) return;
  MAX_SESSION=TARGET_SESSION=r[0]+NACHHOL; NEW_PER_DAY=NEW_PER_SESSION=MAX_SESSION; }   // Wiederholungen zuerst, den Rest fuellen neue Karten, damit die Runde wirklich so gross ist wie angesagt
const DEFAULTS={streak:0,best:0,lastDay:null,points:0,unlocked:1,mute:false,freeze:0,crittersSeen:1};
function fresh(){return Object.assign({cards:{},seenIntro:{},medals:[],wordMedals:[],stats:{attempts:0,firstRight:0},playerName:"",playerId:Math.random().toString(36).slice(2,9)},DEFAULTS);}
// ===== Rangliste: hier deine Firebase Realtime Database URL eintragen (mit Schrägstrich am Ende), sonst bleibt die Rangliste aus =====
const SYNC_URL=CFG.teacher?"":"https://ddd-spiel-default-rtdb.europe-west1.firebasedatabase.app/";  // Firebase (Lehrerversion: keine Cloud)
const LB_PATH=CFG.lbPath, SAVE_PATH=CFG.savePath;  // Firebase-Pfade je Gruppe (Kyana: lb/save, Mia & Olivia: Unterordner)
const FOCUS_PATH=CFG.lbPath+"/_focus", DB_BASE="https://ddd-spiel-default-rtdb.europe-west1.firebasedatabase.app/";   // Lehrer-Schwerpunkt (liegt in lb/, Rangliste ignoriert Schluessel mit _)
let FOCUS=null; const FOCUS_MIN=4;   // Schwerpunkt: so viele Karten des Themas mindestens pro Runde
const RESET_PW="loeschen123";  // Eltern-Passwort fuer "Alles zuruecksetzen" (hier aenderbar)
const MILESTONES=[3,7,14,30,60,100];
const WORD_MILESTONES=[20,50,100,150];
const TEAM_GOALS=[50,100,200,350,500,750,1000,1500,2000,3000,4000,5000];  // gemeinsames Ziel: Summe gemeisterter Woerter aller Kinder
const FLAME='<svg viewBox="0 0 32 32"><path d="M16 2c2 5-2 7-3 10-1 2 0 4 2 4 2 0 3-2 3-4 3 3 4 6 4 9a10 10 0 1 1-20 0c0-4 2-7 4-9 1 3 3 3 4 1 2-3 1-7 2-11z" fill="#FF8A1E"/><path d="M16 15c1 2-1 3-1 5 0 2 1 3 3 3 1 0 2-1 2-3 0-2-2-4-4-5z" fill="#FFD23F"/></svg>';
function medalSvg(m,kind){const g=kind==="teal"?["#7BD8C9","#2BA89A","#0d6b5e","#1c8475"]:["#F4C24B","#F2A93B","#6b4400","#C77F0E"];
  return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="'+g[0]+'" stroke="'+g[3]+'" stroke-width="1.5"/><circle cx="12" cy="12" r="6" fill="'+g[1]+'"/><text x="12" y="15.5" font-size="'+(m>=100?6.2:8)+'" text-anchor="middle" fill="'+g[2]+'" font-weight="bold">'+m+'</text></svg>';}
function tage(n){return n===1?"Tag":"Tage";}
const PRAISE=CFG.praise;
const GENTLE=CFG.gentle||["Fast!","Gleich nochmal!","Kein Problem!","Nicht ganz!"];   // gentle im Steckbrief: eigene Texte nach falscher Antwort (Lois: nüchtern, Mike 2026-12-15)
function mascotSvg(mood){   // kleiner Bobby (Begruessung, beim Ueben, Ende): Kopf und Schultern im Stil des Tamagotchi-Bobby (Mike 2026-10-28)
  const z=mood==="happy"||mood==="cheer"?"satt":mood==="oops"?"oops":"", u=++bobN;
  return '<svg viewBox="0 30 100 82"><defs>'+bobbyDefs(u)+'</defs><path d="M58 82 C66 62 82 53 94 55 C100 66 100 96 93 107 C80 112 66 110 58 100 Z" fill="url(#bobFell'+u+')"/>'+bobbyKopf(z,u)+'</svg>';   // Schulter rund auslaufend
}
// ===== Bobby als Tamagotchi (Mike 2026-10-28): ganzer Koerper in einer kleinen Szene, Stimmung aus den Uebungstagen aller, die ihn fuettern.
// In allen Apps mit CFG.mascot, abschalten mit CFG.tamagotchi=false. Bobby stirbt nie und wird nie krank, hoechstens hungrig oder traurig.
const TAMA_CSS=`.tama{position:relative;height:200px;flex-shrink:0;border-radius:20px;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white,black);margin:4px 0 12px;background:linear-gradient(#bfe6ff 0 58%,#8fd17a 58% 100%);cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;}
.tama.nacht{background:linear-gradient(#1d2a55 0 58%,#2f6b45 58% 100%);}
.tama .sonne{position:absolute;right:22px;top:16px;width:34px;height:34px;border-radius:50%;background:#ffd34d;box-shadow:0 0 18px #ffe58a;}
.tama.nacht .sonne{background:#f4f1d0;box-shadow:0 0 14px #f4f1d0;}
.tama .teich{position:absolute;right:-30px;bottom:14px;width:150px;height:44px;border-radius:50%;background:#5bb7e8;opacity:.9;}
.tama .bob{position:absolute;left:50%;bottom:10px;width:200px;margin-left:-100px;}
.tama .bob svg{width:200px;height:140px;display:block;overflow:visible;}
.tama .ding{position:absolute;line-height:1;} .tama.mitHut .blase{left:calc(50% - 10px);right:64px;transform:none;width:auto;max-width:none;font-size:13px;overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto;} .tama .ding.ort-wiese{right:14px;bottom:62px;font-size:34px;} .tama .ding.ort-himmel{left:16px;top:14px;font-size:30px;} .tama .ding.ort-teich{right:24px;bottom:20px;font-size:28px;}
.tama .teller{position:absolute;left:18px;bottom:16px;font-size:34px;}
.tama .essen{position:absolute;left:24px;bottom:30px;font-size:30px;}
.tama .blase{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#fff;border-radius:14px;padding:6px 12px;font-weight:800;font-size:15px;color:#1F2A44;box-shadow:0 2px 6px rgba(0,0,0,.12);width:max-content;max-width:calc(100% - 124px);text-align:center;line-height:1.25;}
.tama .zz{position:absolute;left:calc(50% - 50px);top:72px;font-weight:900;color:#fff;font-size:18px;animation:tamaZ 3s infinite;}
.tama .zz.b{animation-delay:1s;font-size:14px;} .tama .zz.c{animation-delay:2s;font-size:11px;}
.tama .herz{position:absolute;left:calc(50% - 30px);top:60px;font-size:18px;animation:tamaHerz 2.6s infinite;} .tama .herz.b{left:calc(50% - 70px);animation-delay:1.3s;}
.tama .stern{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;}
.tama.zeit-morgen{background:linear-gradient(#a9d4f5 0,#ffd2a6 58%,#8fd17a 58% 100%);} .tama.zeit-abend{background:linear-gradient(#6b5fa8 0,#ff9e6b 58%,#6fae5e 58% 100%);}
.tama.zeit-morgen .sonne{top:62px;background:#ffc04d;box-shadow:0 0 18px #ffd27a;} .tama.zeit-abend .sonne{top:66px;background:#ff8a3d;box-shadow:0 0 18px #ffb07a;}
.tama.wetter-regen{background:linear-gradient(#9fb0c2 0 58%,#7fae70 58% 100%);} .tama.wetter-regen.zeit-morgen,.tama.wetter-regen.zeit-abend{background:linear-gradient(#7f8ea3 0 58%,#6b9a5f 58% 100%);} .tama.wetter-regen.nacht{background:linear-gradient(#232a3a 0 58%,#2a5a3c 58% 100%);}
.tama.wetter-schnee{background:linear-gradient(#cfd8e3 0 58%,#f4f7fb 58% 100%);} .tama.wetter-schnee.zeit-morgen,.tama.wetter-schnee.zeit-abend{background:linear-gradient(#a9b3c8 0 58%,#e6ebf3 58% 100%);} .tama.wetter-schnee.nacht{background:linear-gradient(#26304a 0 58%,#c4cfdf 58% 100%);}
.tama.wetter-schnee .teich{background:#cfe6f2;}
.tama .wolke{position:absolute;height:24px;border-radius:14px;background:#eef2f6;} .tama .wolke::before{content:"";position:absolute;left:14px;top:-12px;width:30px;height:28px;border-radius:50%;background:inherit;}
.tama .wolke.w1{right:14px;top:16px;width:78px;} .tama .wolke.w2{right:74px;top:36px;width:56px;opacity:.85;} .tama.wetter-regen .wolke{background:#c5ced8;} .tama.nacht .wolke{background:#4a5468;}
.tama .tropfen{position:absolute;top:-14px;width:2px;height:11px;border-radius:1px;background:rgba(40,70,120,.45);animation:tamaRegen .9s linear infinite;} .tama.nacht .tropfen{background:rgba(200,215,240,.5);}
.tama .flocke{position:absolute;top:-8px;width:6px;height:6px;border-radius:50%;background:#fff;opacity:.9;animation:tamaSchnee 6s linear infinite;}
@keyframes tamaRegen{to{transform:translate(-8px,214px)}} @media (prefers-reduced-motion:reduce){.tama .tropfen,.tama .flocke{display:none;}}
@keyframes tamaSchnee{0%{transform:translate(0,0)}50%{transform:translate(10px,105px)}100%{transform:translate(-4px,212px)}}
@keyframes tamaAtem{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.035)}}
@keyframes tamaBlinz{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes tamaOhr{0%,88%,100%{transform:rotate(0)}91%{transform:rotate(-14deg)}94%{transform:rotate(6deg)}}
@keyframes tamaKau{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.35)}}
@keyframes tamaFlieg{0%{transform:translate(0,0) scale(1)}100%{transform:translate(var(--dx,60px),var(--dy,-20px)) scale(.4);opacity:0}}
@keyframes tamaHuepf{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px)}70%{transform:translateY(0)}85%{transform:translateY(-6px)}}
@keyframes tamaZ{0%{transform:translate(0,0);opacity:0}20%{opacity:1}100%{transform:translate(26px,-40px);opacity:0}}
@keyframes tamaHerz{0%{transform:translate(0,0) scale(.6);opacity:0}25%{opacity:1}100%{transform:translate(8px,-46px) scale(1.1);opacity:0}}
@keyframes tamaTraene{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(16px);opacity:0}}
.tama .atem{transform-origin:100px 132px;transform-box:view-box;animation:tamaAtem 3.2s ease-in-out infinite;}
.tama .augen{transform-box:fill-box;transform-origin:center;animation:tamaBlinz 4.5s infinite;}
.tama .ohrL{transform-box:fill-box;transform-origin:bottom center;animation:tamaOhr 7s infinite;}
.tama.schlaeft .atem{animation:tamaAtem 5s ease-in-out infinite;}
.tama .kopf{transform-box:view-box;transform-origin:88px 72px;}
.tama .bob svg{transform-origin:50% 95%;}
.tama .kau{transform-box:fill-box;transform-origin:center;}
.tama .bein{transform-box:fill-box;transform-origin:top center;}
.tama.hunger .bob svg{animation:tamaUngeduld 4s ease-in-out infinite;}
.tama.hunger .kopf{animation:tamaSchnupper 2.4s ease-in-out infinite;}
.tama.hunger .kau{animation:tamaKau 1.2s ease-in-out infinite;}
.tama.hunger .b1{animation:tamaScharr 4s ease-in-out infinite;}
.tama.isst .kopf{animation:tamaKnabber .7s ease-in-out infinite;}
.tama.isst .kau{animation:tamaKau .35s infinite;}
.tama.isst .ohrL{animation:tamaOhr 1s infinite;}
.tama.satt .bob svg{animation:tamaSchaukel 2.6s ease-in-out infinite;}
.tama.satt .kopf{animation:tamaNicken 2.6s ease-in-out infinite;}
.tama.satt .b1,.tama.satt .b3{animation:tamaTrippel 1.3s ease-in-out infinite;}
.tama.satt .b2,.tama.satt .b4{animation:tamaTrippel 1.3s ease-in-out .65s infinite;}
.tama.schlaeft .kopf{animation:tamaSchlafkopf 5s ease-in-out infinite;}
.tama.traurig .kopf{animation:tamaHaengen 5s ease-in-out infinite;}
.tama.traurig .atem{animation:tamaSeufzer 5s ease-in-out infinite;}
@keyframes tamaUngeduld{0%,70%,100%{transform:rotate(0)}74%{transform:rotate(-2deg)}78%{transform:rotate(2deg)}82%{transform:rotate(-2deg)}86%{transform:rotate(1.5deg)}90%{transform:rotate(0)}}
@keyframes tamaSchnupper{0%,100%{transform:rotate(0)}30%{transform:rotate(-9deg)}40%{transform:rotate(-6deg)}50%{transform:rotate(-9deg)}60%{transform:rotate(-6deg)}75%{transform:rotate(0)}}
@keyframes tamaScharr{0%,40%,100%{transform:translateY(0) rotate(0)}45%{transform:translateY(-5px) rotate(14deg)}52%{transform:translateY(0) rotate(0)}57%{transform:translateY(-5px) rotate(14deg)}64%{transform:translateY(0) rotate(0)}}
@keyframes tamaKnabber{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg)}}
@keyframes tamaSchaukel{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-3px) rotate(-1.5deg)}75%{transform:translateX(3px) rotate(1.5deg)}}
@keyframes tamaNicken{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg)}}
@keyframes tamaTrippel{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-4px)}}
@keyframes tamaSchlafkopf{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.8px)}}
@keyframes tamaHaengen{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(-8deg) translateY(2px)}}
@keyframes tamaSeufzer{0%,100%{transform:scaleY(1)}20%{transform:scaleY(1.05)}45%{transform:scaleY(.97)}}
.tama .huepf{animation:tamaHuepf .7s;}
.tama .traene{transform-box:fill-box;animation:tamaTraene 1.8s infinite;}
.tamaDemo{flex-shrink:0;display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 12px;} .tamaDemo button{border:none;border-radius:10px;padding:6px 10px;font:inherit;font-size:13px;font-weight:700;background:#e7ebf5;color:#1F2A44;}`;
let bobN=0;   // eigene ids pro Bild: gleiche ids in mehreren SVGs (auch versteckten) brechen Verlaeufe
// Ding der Woche fuer Bobby (Mike 2026-11-01): die Kinder stimmen ab, was Bobby naechste Woche bekommt. [id, Nominativ, Akkusativ, Englisch (Elinor), Ort, Emoji, Monate oder null = immer]
// Ort "kopf" = Bobby traegt es (Zeichnung in DING_KOPF), sonst steht es in der Szene. Reihenfolge gemischt: jede Woche kommen die naechsten drei, die zur Jahreszeit passen.
const BOBBY_DINGE=[["muetze","die Mütze","die Mütze","hat","kopf","",[10,11,12,1,2,3]],["ball","der Ball","den Ball","ball","wiese","⚽",null],["drachen","der Drachen","den Drachen","kite","himmel","🪁",[3,4,9,10]],
 ["ente","die Ente","die Ente","duck","teich","🦆",null],["krone","die Krone","die Krone","crown","kopf","",null],["teddy","der Teddybär","den Teddybären","teddy bear","wiese","🧸",null],
 ["ballon","der Luftballon","den Luftballon","balloon","himmel","🎈",null],["schal","der Schal","den Schal","scarf","kopf","",[10,11,12,1,2,3]],["kuerbis","der Kürbis","den Kürbis","pumpkin","wiese","🎃",[10,11]],
 ["boot","das Boot","das Boot","boat","teich","⛵",[4,5,6,7,8,9]],["brille","die Brille","die Brille","glasses","kopf","",null],["pilz","der Pilz","den Pilz","mushroom","wiese","🍄",[9,10,11]],
 ["vogel","der Vogel","den Vogel","bird","himmel","🐦",null],["partyhut","der Partyhut","den Partyhut","party hat","kopf","",null],["laterne","die Laterne","die Laterne","lantern","wiese","🏮",[11]],
 ["fisch","der Fisch","den Fisch","fish","teich","🐟",null],["schleife","die Schleife","die Schleife","bow","kopf","",null],["schneemann","der Schneemann","den Schneemann","snowman","wiese","⛄",[12,1,2]],
 ["rakete","die Rakete","die Rakete","rocket","himmel","🚀",null],["baum","der Weihnachtsbaum","den Weihnachtsbaum","Christmas tree","wiese","🎄",[12]],["frosch","der Frosch","den Frosch","frog","teich","🐸",[4,5,6,7,8,9]],
 ["strohhut","der Strohhut","den Strohhut","straw hat","kopf","",[4,5,6,7,8,9]],["blume","die Sonnenblume","die Sonnenblume","sunflower","wiese","🌻",[5,6,7,8,9]],["schmetterling","der Schmetterling","den Schmetterling","butterfly","himmel","🦋",[4,5,6,7,8,9]],
 ["sonnenbrille","die Sonnenbrille","die Sonnenbrille","sunglasses","kopf","",[4,5,6,7,8,9]],["schlitten","der Schlitten","den Schlitten","sled","wiese","🛷",[12,1,2]],["kranz","der Blumenkranz","den Blumenkranz","flower crown","kopf","",[4,5,6,7,8]],
 ["gitarre","die Gitarre","die Gitarre","guitar","wiese","🎸",null],["schirm","der Regenschirm","den Regenschirm","umbrella","wiese","☂️",null],["buch","das Buch","das Buch","book","wiese","📖",null],["trommel","die Trommel","die Trommel","drum","wiese","🥁",null]];
const DING=Object.assign(Object.create(null),Object.fromEntries(BOBBY_DINGE.map(d=>[d[0],d])));   // ohne Prototyp: "constructor" o. Ae. ist kein Ding
const DING_KOPF={   // in Kopf-Koordinaten (bobbyKopf), bewegt sich mit dem Kopf, auch im Liegen
 muetze:['<path d="M30 52 C28 34 44 21 58 21 C74 21 86 31 84 47 Z" fill="#e0464f"/><path d="M28 50 L84 44 L85 49.5 L29 55.5 Z" fill="#f7d5d7"/><circle cx="58" cy="18" r="6.5" fill="#fff"/>',""],
 krone:['<path d="M38 50 L35 31 L45 40 L51 27 L57 38.5 L66 29 L66 46.5 Z" fill="#f5c518" stroke="#c99a06" stroke-width="1.2" stroke-linejoin="round"/><circle cx="51" cy="27" r="2.2" fill="#e0464f"/><circle cx="35" cy="31" r="1.8" fill="#2f9be0"/><circle cx="66" cy="29" r="1.8" fill="#2f9be0"/>',""],
 strohhut:['<ellipse cx="57" cy="46" rx="31" ry="6" fill="#d9ad52" transform="rotate(-6 57 46)"/><path d="M41 46 C40 29 71 26 73 42 Z" fill="#efcd7a"/><path d="M41 44.5 C51 41 63 39.5 73 40 L73.4 43.5 C63 43 51 44.5 41.2 48 Z" fill="#e0464f"/>',""],
 partyhut:['<path d="M42 49.5 L67 45 L53 13 Z" fill="#7b5cff"/><circle cx="52" cy="38" r="2.2" fill="#ffd34d"/><circle cx="59" cy="31" r="2" fill="#ff8fb1"/><circle cx="53" cy="25" r="1.8" fill="#7fe3c1"/><circle cx="53" cy="12" r="4.2" fill="#ffd34d"/>',""],
 schleife:['<g transform="rotate(-12 56 44)"><path d="M56 44 L44 37 L45 51 Z M56 44 L68 37 L67 51 Z" fill="#ff6fae"/><circle cx="56" cy="44" r="3.4" fill="#e04a8f"/></g>',""],
 kranz:['<path d="M29 53 Q56 43 85 47" stroke="#4caf50" stroke-width="3" fill="none" stroke-linecap="round"/>'+[[33,51,"#ff8fb1"],[42,48.5,"#ffd34d"],[51,47,"#fff"],[60,46,"#ff8fb1"],[69,45.5,"#ffd34d"],[78,46,"#fff"]].map(([x,y,f])=>'<circle cx="'+x+'" cy="'+y+'" r="3.8" fill="'+f+'"/><circle cx="'+x+'" cy="'+y+'" r="1.4" fill="#f5a623"/>').join(""),""],
 brille:["",'<circle cx="46.5" cy="61" r="8" fill="rgba(255,255,255,.18)" stroke="#2a1a0e" stroke-width="2"/><path d="M38.5 61 L33 62.5 M54.4 59.6 L73 53" stroke="#2a1a0e" stroke-width="2" stroke-linecap="round"/>'],
 sonnenbrille:["",'<circle cx="46.5" cy="61" r="8" fill="#1b1b1b" stroke="#111" stroke-width="2"/><path d="M42 57.5 q3 -2 6 -1" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M38.5 61 L33 62.5 M54.4 59.6 L73 53" stroke="#111" stroke-width="2" stroke-linecap="round"/>'],
 schal:["",'<path d="M80 56 C88 58 94 66 95 74 L95 92 C89 98 82 99 76 97 Z" fill="#2f9be0"/><path d="M82 62 L93 66 M80 74 L95 76 M78 86 L95 86" stroke="#fff" stroke-width="2.4" opacity=".7"/><path d="M74 92 L86 94 L83 116 L72 113 Z" fill="#2f9be0"/><path d="M73 113 l0 4 M76.5 114 l0 4 M80 115 l0 4" stroke="#2f9be0" stroke-width="1.6"/>']};
const BOB_KP="M91 64 C86 52 78 46 66 45 L28 50 C15 51 7 57 6 67 L6 81 C6 90 12 95 22 96 L58 99 C77 100 91 92 91 76 Z";   // Kopf
const BOB_LEIB="M60 76 C74 56 118 46 156 50 C182 53 196 76 193 99 C191 113 178 119 156 120 C130 123 112 123 94 121 C74 119 60 111 58 97 Z";
function bobbyDefs(u){ return '<linearGradient id="bobFell'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f5530"/><stop offset=".55" stop-color="#a0713f"/><stop offset="1" stop-color="#b68957"/></linearGradient>'
    +'<linearGradient id="bobKopf'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5c34"/><stop offset=".6" stop-color="#a77845"/><stop offset="1" stop-color="#b48756"/></linearGradient>'
    +'<clipPath id="bobKopfClip'+u+'"><path d="'+BOB_KP+'"/></clipPath>'; }
function bobbyKopf(z,u,ding){ const zu=z==="schlaeft", froh=z==="satt"||z==="isst"||z==="danke", trau=z==="traurig";   // Seitenansicht wie ein echtes Wasserschwein, Kopf links
  const auge=zu?'<path d="M42 61 q4.5 3.5 9 0" stroke="#2a1a0e" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    :trau?'<circle cx="46.5" cy="62" r="3.8" fill="#2a1a0e"/><path d="M42.2 60.6 a4.4 4.4 0 0 1 8.8 0 Z" fill="#96673b"/><path d="M41.6 60.6 h9.8" stroke="#2a1a0e" stroke-width="2" stroke-linecap="round"/>'
    :froh?'<path d="M42 62 q4.5 -5 9 0" stroke="#2a1a0e" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    :z==="oops"?'<circle cx="46.5" cy="61" r="4.4" fill="#2a1a0e"/><circle cx="48" cy="59.4" r="1.5" fill="#fff"/><path d="M41 53.5 q5 -3 11 0" stroke="#4a3120" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
    :'<circle cx="46.5" cy="61" r="3.8" fill="#2a1a0e"/><circle cx="47.8" cy="59.6" r="1.3" fill="#fff"/>';
  const mund=z==="isst"?'<ellipse class="kau" cx="14" cy="86" rx="5.5" ry="3.6" fill="#3d2616"/>'
    :froh?'<path d="M7 83 q8 6 17 1" fill="none" stroke="#3d2616" stroke-width="2.3" stroke-linecap="round"/>'
    :trau?'<path d="M7 88 q8 -4.5 17 -1" fill="none" stroke="#3d2616" stroke-width="2.3" stroke-linecap="round"/>'
    :z==="hunger"?'<ellipse class="kau" cx="14" cy="86" rx="4.5" ry="3.4" fill="#3d2616"/>'
    :z==="oops"?'<ellipse cx="14" cy="86" rx="3.4" ry="3" fill="#3d2616"/>'
    :'<path d="M7 84 q7 3.5 15 2" fill="none" stroke="#3d2616" stroke-width="2.3" stroke-linecap="round"/>';
  const dk=DING_KOPF[ding]||["",""];   // Ding der Woche, das Bobby traegt: [unter dem Ohr, ganz oben]
  return '<g class="kopf"><ellipse cx="83" cy="50" rx="5" ry="6" fill="#5e3d22"/><path d="'+BOB_KP+'" fill="url(#bobKopf'+u+')"/>'+dk[0]
    +'<ellipse cx="9" cy="68" rx="10" ry="15" fill="#5e3d22" opacity=".3" clip-path="url(#bobKopfClip'+u+')"/>'                          // dunkle Schnauze
    +'<path d="M10 59 q-2.5 3 -0.5 7.5" stroke="#22140a" stroke-width="2.6" fill="none" stroke-linecap="round"/>'                       // Nasenloch
    +'<g class="ohrL"><ellipse cx="73" cy="47" rx="6.5" ry="7.5" fill="#7a5230" transform="rotate(-12 73 47)"/><ellipse cx="73" cy="48" rx="3.2" ry="4.2" fill="#4a3120" transform="rotate(-12 73 48)"/></g>'
    +'<g class="augen">'+auge+'</g>'+(trau?'<path class="traene" d="M45 66 q-3.2 5 0 7.5 q3.2 -2.5 0 -7.5 Z" fill="#7fd0ff" stroke="#fff" stroke-width=".8"/>':'')
    +mund+'<circle class="maul" cx="14" cy="86" r=".5" fill="none"/>'+dk[1]+'</g>'; }
function bobbyKoerper(z,ding){ const zu=z==="schlaeft", u=++bobN;   // ganzer Bobby fuer die Tamagotchi-Szene, Kopf links (zum Teller)
  const bein=(x,f,k)=>'<g class="bein '+k+'"><rect x="'+x+'" y="104" width="17" height="27" rx="7.5" fill="'+f+'"/><ellipse cx="'+(x+6)+'" cy="131" rx="10.5" ry="3.8" fill="#4a3120"/></g>';
  return '<svg viewBox="0 0 200 140"><defs>'+bobbyDefs(u)+'</defs>'
    +'<ellipse cx="106" cy="134" rx="86" ry="5.5" fill="rgba(0,0,0,.14)"/>'
    +'<g class="atem">'+(zu?'<g transform="translate(0,12)">'+'<ellipse cx="74" cy="119" rx="13" ry="4.5" fill="#4a3120"/>'   // schlaeft: liegt, Beine eingeklappt, Pfote vorne
      :bein(94,"#6e4a2a","b2")+bein(170,"#6e4a2a","b4")+bein(74,"#8d6038","b1")+bein(150,"#8d6038","b3"))                       // Beine hinten (dunkler) und vorne
    +'<path d="'+BOB_LEIB+'" fill="url(#bobFell'+u+')"/>'
    +'<path d="M152 119 C140 103 146 80 168 72" fill="none" stroke="#5e3d22" stroke-width="2" opacity=".22" stroke-linecap="round"/>'   // Oberschenkel
    +'<path d="M96 57 l6 -2.5 M114 52 l6 -1.5 M132 50 l6 -.8 M150 50.5 l6 .4 M168 54 l5 1.5 M178 62 l4 2.5" stroke="#5e3d22" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>'
    +(zu?'</g>':'')+'<g'+(zu?' transform="translate(4,25) rotate(-7 88 72)"':'')+'>'+bobbyKopf(z,u,ding)+'</g></g></svg>'; }
let tamaDemoZeit=null, tamaDemoWetter=null, tamaDemoDing=null, tamaFrisch=false, tamaAlt=false, tamaDemo=null, tamaGruppe=null, tamaTag=null, holeOffen=false;   // tamaFrisch: Runde gerade fertig -> Bobby isst; tamaGruppe: alle, die Bobby fuettern (aus renderLeaderboard), null = laedt, "fehlt" = nicht ladbar; tamaTag: Tag der Daten
function bobbyAktiv(leute){ const t=today(); return leute.filter((p,i)=>i===0||(p.tage||[]).some(d=>d>=t-7&&d<=t)); }   // Bobby zaehlt nur, wer in den letzten 7 Tagen geuebt hat (Mike 2026-11-08: Antonio und Rumi spielen nie); leute[0] = das Kind selbst, zaehlt immer
function bobbyLeute(){ return bobbyAktiv([{tage:uebTage(),zeit:S.fertigZeit||{}}].concat(Array.isArray(tamaGruppe)?tamaGruppe.slice(1):[])); }   // eigene Tage immer frisch
function bobbyLage(){ const t=today(), leute=bobbyLeute(), N=leute.length, hat=(p,d)=>(p.tage||[]).includes(d);
  const heuteN=leute.filter(p=>hat(p,t)).length, gesternN=leute.filter(p=>hat(p,t-1)).length, aktiv=leute.some(p=>(p.tage||[]).some(d=>d<t-1));
  return {N, heuteN, offen:N-heuteN, ich:uebTage().includes(t), bauchweh:(t+3)%7>0&&aktiv&&gesternN<N}; }   // wie der Text unter der Wochenkarte: Bauchweh nicht am Montag
function bobbyZustand(){ if(tamaDemo) return tamaDemo; const L=bobbyLage(), h=new Date().getHours();
  if(L.ich&&tamaFrisch) return "isst";
  if(tamaGruppe==="fehlt") return L.ich?"danke":"hunger";   // Daten der anderen fehlen: nie traurig, nie falsch satt
  if(L.offen<=0) return h>=20||h<6?"schlaeft":"satt";   // satt erst, wenn alle gefuettert haben
  if(L.heuteN>0) return "wartet";
  return L.bauchweh?"traurig":"hunger"; }
function tamaDanke(b,D,t,z){ const hm=document.getElementById("home"), bl=b.querySelector(".blase");   // neue Woche: einmal danke sagen, nur wenn das Kind es sieht
  if(!D||tamaDemo||tamaDemoDing||!bl||z==="isst"||!hm||!hm.classList.contains("on")) return; const wk=KEY+"_bobbyDing", w=String(wocheMo(t)); let neu=false;
  try{ neu=localStorage.getItem(wk)!==w; if(neu) localStorage.setItem(wk,w); }catch(e){}
  if(neu){ bl.textContent="Danke für "+D[2]+"!"; clearTimeout(b.tTap); b.tTap=setTimeout(()=>{ const x=b.querySelector(".blase"); if(x) x.textContent=b.dataset.bl||""; },4000); } }
// Tageszeit und Wetter (Mike 2026-11-03): hell/dunkel nach Sonnenauf- und -untergang am Ort des Geraets (Zeitzone), Wetter je Tag fuer alle gleich
const TAMA_ORTE={"Europe/Lisbon":[38.7,-9.1],"Europe/Berlin":[52.5,13.4],"Europe/Vienna":[48.2,16.4],"Europe/Zurich":[47.4,8.5],"Europe/London":[51.5,-0.1],"Europe/Madrid":[40.4,-3.7],"Europe/Paris":[48.9,2.4],"Europe/Amsterdam":[52.4,4.9],"Europe/Brussels":[50.8,4.4],"Europe/Luxembourg":[49.6,6.1],"Europe/Rome":[41.9,12.5],"Europe/Copenhagen":[55.7,12.6],"Europe/Stockholm":[59.3,18.1],"Europe/Warsaw":[52.2,21],"Atlantic/Madeira":[32.7,-16.9],"Atlantic/Azores":[37.7,-25.7],
  "America/New_York":[40.7,-74],"America/Chicago":[41.9,-87.6],"America/Denver":[39.7,-105],"America/Los_Angeles":[34.1,-118.2],"America/Toronto":[43.7,-79.4],"America/Vancouver":[49.3,-123.1],
  "Asia/Taipei":[25,121.5],"Asia/Hong_Kong":[22.3,114.2],"Asia/Macau":[22.2,113.5],"Asia/Shanghai":[31.2,121.5]};
function tamaOrt(){ let tz=""; try{ tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(e){} if(TAMA_ORTE[tz]) return TAMA_ORTE[tz];
  const j=new Date().getFullYear(), a=new Date(j,0,1).getTimezoneOffset(), b=new Date(j,6,1).getTimezoneOffset(); return [a<b?-35:a>b?45:20,-Math.max(a,b)/4]; }   // unbekannte Zone: Laenge aus der Winterzeit; Sommerzeit im Januar = Suedhalbkugel, keine Sommerzeit = eher Tropen
function tamaZeit(){ if(tamaDemoZeit) return tamaDemoZeit; const jetzt=new Date(), o=tamaOrt(), R=Math.PI/180, n=Math.floor((jetzt-new Date(jetzt.getFullYear(),0,0))/86400000), g=2*Math.PI/365*(n-1);
  const eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const de=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const ha=Math.acos(Math.max(-1,Math.min(1,Math.cos(90.833*R)/(Math.cos(o[0]*R)*Math.cos(de))-Math.tan(o[0]*R)*Math.tan(de))))/R, off=-jetzt.getTimezoneOffset();
  const auf=720-4*(o[1]+ha)-eq+off, unter=720-4*(o[1]-ha)-eq+off, m=jetzt.getHours()*60+jetzt.getMinutes();   // Minuten des Tages, Ortszeit
  return m<auf-30||m>unter+30?"nacht":m<auf+45?"morgen":m>unter-45?"abend":"tag"; }
function tamaWetter(){ if(tamaDemoWetter) return tamaDemoWetter; const mo=new Date().getMonth(); let h=Math.imul(today()^0x5bd1e995,0x85ebca6b); h^=h>>>13; h=Math.imul(h,0xc2b2ae35); h^=h>>>16;
  const u=(h>>>0)/4294967296, S=mo<2||mo===11?.3:0, N=[.2,.2,.3,.3,.25,.15,.1,.1,.2,.3,.35,.2][mo]; return u<S?"schnee":u<S+N?"regen":"sonne"; }   // Schnee nur Dezember bis Februar
function tamaAn(){ return CFG.mascot&&CFG.tamagotchi!==false; }   // alle Apps mit Bobby (Mike 2026-10-28)
function tamaZeigen(){ try{ tamaMalen(); }catch(e){} }   // ein Fehler bei Bobby darf die Startseite nie aufhalten
function tamaMalen(){ if(!tamaAn()) return; const h1=document.getElementById("homeTitle"); if(!h1||!h1.parentNode) return;
  if(!document.getElementById("tamaCss")){ const st=document.createElement("style"); st.id="tamaCss"; st.textContent=TAMA_CSS; document.head.appendChild(st); }
  let b=document.getElementById("tama"); if(!b){ b=document.createElement("div"); b.id="tama"; h1.parentNode.insertBefore(b,h1.nextSibling);
    b.onclick=()=>{ const bob=b.querySelector(".bob"), z=bobbyZustand(); if(!bob||z==="schlaeft") return;   // schlafend nicht stoeren
      bob.classList.remove("huepf"); void bob.offsetWidth; bob.classList.add("huepf");
      const bl=b.querySelector(".blase"), SP=z==="traurig"?["Streichelst du mich?","Danke, das tut gut."]:["Hihi!","Das kitzelt!","Quiek!","Noch mal!"].concat({regen:["Es regnet!","Ich mag Regen!"],schnee:["Es schneit!","Schnee! Juhu!"]}[b.dataset.wetter]||[]);
      if(bl){ bl.textContent=SP[Math.floor(Math.random()*SP.length)]; clearTimeout(b.tTap); b.tTap=setTimeout(()=>{ const x=b.querySelector(".blase"); if(x) x.textContent=b.dataset.bl||""; },1600); } };   // danach wieder der eigentliche Satz
    if(CFG.teacher){ const d=document.createElement("div"); d.className="tamaDemo";
      [["","echt"],["hunger","Hunger"],["wartet","wartet"],["isst","isst"],["satt","satt"],["schlaeft","schläft"],["traurig","traurig"]].forEach(([z,n])=>{ const k=document.createElement("button"); k.textContent=n; k.onclick=()=>{ tamaDemo=z||null; tamaZeigen(); }; d.appendChild(k); });
      const sel=document.createElement("select"); sel.innerHTML='<option value="">Ding: echt</option>'+BOBBY_DINGE.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join("");
      sel.onchange=()=>{ tamaDemoDing=sel.value||null; tamaZeigen(); }; d.appendChild(sel);
      [["Zeit",[["morgen","Morgen"],["tag","Tag"],["abend","Abend"],["nacht","Nacht"]],v=>{ tamaDemoZeit=v; }],["Wetter",[["sonne","Sonne"],["regen","Regen"],["schnee","Schnee"]],v=>{ tamaDemoWetter=v; }]].forEach(([n,o,f])=>{
        const s2=document.createElement("select"); s2.innerHTML='<option value="">'+n+': echt</option>'+o.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join(""); s2.onchange=()=>{ f(s2.value||null); tamaZeigen(); }; d.appendChild(s2); });
      b.parentNode.insertBefore(d,b.nextSibling); } }
  const hm=document.getElementById("homeMascot"); if(hm) hm.style.display="none";
  const t=today(), z0=tamaZeit(), zeit=z0==="tag"&&!tamaDemoZeit&&bobbyZustand()==="schlaeft"?(new Date().getHours()<12?"morgen":"abend"):z0, wetter=tamaWetter(), nacht=zeit==="nacht", HK=" zeit-"+zeit+" wetter-"+wetter+(nacht?" nacht":"");   // HK: Klassen fuer Himmel und Wetter
  const zf=x=>{ const v=Math.sin(x)*43758.5453; return v-Math.floor(v); }, fall=(k,n,s)=>Array.from({length:n},(_,i)=>'<i class="'+k+'" style="left:'+(1+(i+zf(i*12.9898+t))*98/n).toFixed(1)+'%;animation-delay:-'+(zf(i*78.233+t)*s).toFixed(2)+'s"></i>').join("");   // gleichmaessig verteilt, schon im Fallen, Plaetze fest pro Tag (nichts springt beim Neuzeichnen)
  const himmel=(wetter==="sonne"?'<div class="sonne"></div>'+(nacht?[[20,20],[60,40],[120,18],[160,52],[90,60]].map(([x,y])=>'<i class="stern" style="left:'+x+'px;top:'+y+'px"></i>').join(""):""):'<div class="wolke w1"></div><div class="wolke w2"></div>')
    +'<div class="teich"></div>'+(wetter==="regen"?fall("tropfen",24,.9):wetter==="schnee"?fall("flocke",18,6):"");   // Regen und Schnee hinter Bobby und der Sprechblase
  b.dataset.wetter=wetter;
  const alt=Array.isArray(tamaGruppe)&&tamaTag!==t;   // Daten der anderen von gestern: neu laden, solange Wiese
  if(alt&&!holeOffen&&SYNC_URL&&S.playerName&&CFG.partner){ const home=document.getElementById("home"); holePartner(home&&home.classList.contains("on")?document.getElementById("lbList"):null); }
  if(!tamaDemo&&(!tamaGruppe||alt)&&SYNC_URL&&S.playerName&&[].concat(CFG.partner||[]).length){   // Gruppen-Apps: Wiese gleich zeigen (nichts springt), Bobby erst mit den Daten der anderen
    if(b.dataset.sig!=="leer"+HK){ b.dataset.sig="leer"+HK; b.dataset.bl=""; b.className="tama"+HK; b.innerHTML=himmel; } return; }
  const z=bobbyZustand(), home=document.getElementById("home");
  const PN=[].concat(CFG.partner||[]).length;
  if(z==="isst"&&((home&&!home.classList.contains("on"))||(tamaAlt&&SYNC_URL&&S.playerName&&PN))) return;   // Bobby isst erst, wenn das Kind zuschaut und die Daten der anderen frisch sind (richtige Mahlzeit)
  const ZW=["keine","eine","zwei","drei","vier","fünf"], of=Math.max(1,tamaDemo==="wartet"?2:bobbyLage().offen);
  const BL={hunger:"Ich habe Hunger!",wartet:"Noch "+(ZW[of]||of)+(of===1?" Mahlzeit":" Mahlzeiten")+", dann bin ich satt!",isst:"Mmm, lecker!",satt:"Ich bin satt!",danke:"Danke für das Essen!",traurig:"Gestern hatte ich Bauchweh.",schlaeft:""}[z];
  const ding=tamaDing(), D=DING[ding]; if(b.dataset.sig===z+BL+HK+ding){ tamaDanke(b,D,t,z); return; } b.dataset.sig=z+BL+HK+ding; b.dataset.bl=BL;   // nichts neu zeichnen, wenn sich nichts geaendert hat
  let essen=""; if(z==="isst"){ const L=bobbyLeute(), M=mahlzeitenAm(t,Array.isArray(tamaGruppe)?L.length:1+PN); essen=(M[rangAm(L,L[0],t)]||M[M.length-1])[0]; }   // genau das Essen, das das Kind laut Wochenkarte gebracht hat
  b.className="tama "+(z==="wartet"?"hunger wartet":z==="danke"?"satt danke":z)+HK+(D&&D[4]==="kopf"&&DING_KOPF[ding][0]?" mitHut":"");   // Hut: Sprechblase rechts davon
  b.innerHTML=himmel+(z==="hunger"||z==="wartet"||z==="traurig"?'<div class="teller">🍽️</div>':"")+(z==="isst"?'<div class="essen">'+essen+'</div>':"")
    +(D&&D[4]!=="kopf"?'<div class="ding ort-'+D[4]+'">'+D[5]+'</div>':"")+'<div class="bob">'+bobbyKoerper(z,ding)+'</div>'+(BL?'<div class="blase">'+BL+'</div>':"")
    +(z==="schlaeft"?'<span class="zz">Z</span><span class="zz b">Z</span><span class="zz c">Z</span>':"")+(z==="satt"||z==="danke"?'<span class="herz">❤️</span><span class="herz b">❤️</span>':"");
  tamaDanke(b,D,t,z);
  if(z==="isst"){ const e=b.querySelector(".essen"), m=b.querySelector(".maul"); if(e&&m){ const r1=e.getBoundingClientRect(), r2=m.getBoundingClientRect();
      e.style.setProperty("--dx",Math.round(r2.left-r1.left-r1.width/2)+"px"); e.style.setProperty("--dy",Math.round(r2.top-r1.top-r1.height/2)+"px"); e.style.animation="tamaFlieg 1.1s ease-in forwards"; }   // Flug erst nach dem Ziel starten (aeltere iPads)
    const echt=!tamaDemo; setTimeout(()=>{ if(echt){ if(!tamaFrisch) return; tamaFrisch=false; } else { if(tamaDemo!=="isst") return; tamaDemo="satt"; } tamaZeigen(); },4200); } }   // Demo und echtes Essen getrennt
// Bobby bleibt aktuell: zurueck in die App (neue Daten der anderen) und jede Minute (Abend, Mitternacht)
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState!=="visible"||!tamaAn()) return; const n=holeNr; tamaZeigen();
  if(SYNC_URL&&S.playerName&&CFG.partner&&holeNr===n){ const home=document.getElementById("home"); holePartner(home&&home.classList.contains("on")?document.getElementById("lbList"):null); } });   // nur lesen, kein Hochladen
if(typeof setInterval==="function") setInterval(()=>{ if(document.visibilityState==="visible"&&tamaAn()&&document.getElementById("tama")) tamaZeigen(); },60000);   // Testumgebung hat kein setInterval
function setMascot(id,mood,bounce){const el=document.getElementById(id); if(!el)return; el.innerHTML=mascotSvg(mood);
  if(bounce){ el.classList.remove("bounce"); void el.offsetWidth; el.classList.add("bounce"); }}
function confetti(n){const c=document.getElementById("confetti"); if(!c)return; c.innerHTML="";
  const cols=["#2D6CDF","#E0467C","#1FA85C","#F2A93B","#FF8A1E"]; const N=n||40;
  for(let i=0;i<N;i++){const p=document.createElement("i"); p.style.left=(Math.random()*100)+"%"; p.style.background=cols[i%cols.length];
    p.style.animationDelay=(Math.random()*0.4).toFixed(2)+"s"; p.style.animationDuration=(1.4+Math.random()*0.8).toFixed(2)+"s"; c.appendChild(p);}
  setTimeout(()=>{if(c)c.innerHTML="";},2600);}
// ===== Rangliste =====
const CROWN='<svg viewBox="0 0 24 24" width="17" height="17" style="vertical-align:-3px"><path d="M2 8l4.5 4L12 4l5.5 8L22 8l-2.2 11H4.2z" fill="#F2A93B" stroke="#C77F0E" stroke-width="0.8" stroke-linejoin="round"/></svg>';
function nameKey(n){ return (n||"").trim().toLowerCase().replace(/[.#$\[\]\/\s]+/g,"_")||"_"; }  // Firebase-tauglicher Schluessel aus dem Namen
function esc(s){ return (s||"").replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c])); }
function lbEntry(){ let prog=0; for(const id in S.cards){ prog+=Math.min(S.cards[id].box,3)/3; }
  return {name:(S.playerName||"?"), pct:Math.round(100*prog/ITEMS.length), days:(S.streak||0),
    sicher:Object.keys(S.cards).filter(id=>S.cards[id].box>=SICHER_BOX).length, sterne:(S.points||0), fertig:uebTage().slice(-14), fertigZeit:S.fertigZeit||{}, ts:Date.now()}; }
function uebTage(){ const f=(S.fertig||[]).slice(); if(!f.length&&S.lastDay!=null) f.push(S.lastDay); return [...new Set(f)].sort((a,b)=>a-b); }   // Tage mit fertig gespielter Runde
const zeigName=n=>(CFG.anzeige&&CFG.anzeige[n])||n;   // Anzeigename (Marta heisst in der App "Bobby M")
// Wochen-Kaertchen (CFG.partner, Kyana & Marta): wer hat diese Woche geuebt? Ein Punkt pro Tag, montags neu. Dazu ein gemeinsames Ziel.
function dieseWoche(tage){ const wk=Math.floor((today()+3)/7); return [...new Set((tage||[]).filter(d=>Math.floor((d+3)/7)===wk))]; }
// Bobbys Mahlzeiten am Tag d bei N0 Leuten (Wochenkarte und Tamagotchi)
function mahlzeitenAm(d,N0){ const E=wochenEssen();  const i=(d+3)%7, wend=i>=5, mittag=wend?E.we:E.wo, FL=wend?WE_FRUEH:FRUEH, AL=wend?WE_ABEND:ABEND, m=(x,n)=>((x%n)+n)%n;   // Wochenende: alles besonders (Mike 2026-10-06)
    let fr=FL[m(d,FL.length)]; if(fr[0]===mittag[0]) fr=FL[m(d+1,FL.length)];
    let ab=AL[m(d*3+1,AL.length)]; if(ab[0]===mittag[0]||ab[0]===fr[0]) ab=AL[m(d*3+2,AL.length)];
    const SL=wend?WE_SNACK:SNACK; let sn=SL[m(d*5+2,SL.length)]; if([fr[0],mittag[0],ab[0]].includes(sn[0])) sn=SL[m(d*5+3,SL.length)];
    let vs=SL[m(d*7+5,SL.length)]; if([fr[0],mittag[0],ab[0],sn[0]].includes(vs[0])) vs=SL[m(d*7+6,SL.length)]; if([fr[0],mittag[0],ab[0],sn[0]].includes(vs[0])) vs=SL[m(d*7+1,SL.length)];
    return N0>=5?[fr,vs,mittag,sn,ab]:N0>=4?[fr,mittag,sn,ab]:N0===3?[fr,mittag,ab]:N0===2?[mittag,ab]:[mittag]; }   // jede Mahlzeit etwas anderes (Mike 2026-10-06)
function rangAm(leute,p,d){ const hat=(q,x)=>(q.tage||[]).includes(x); return leute.filter(q=>hat(q,d)).sort((a,b)=>(((a.zeit||{})[d]||9e15)-((b.zeit||{})[d]||9e15))||(leute.indexOf(a)-leute.indexOf(b))).indexOf(p); }
function wochenKarte(leute,sachlich){ const T=["Mo","Di","Mi","Do","Fr","Sa","So"], t=today(), heute=(t+3)%7, mo=t-heute;
  const kopf='<div style="display:flex;align-items:center;gap:8px;margin:0 0 2px;"><span style="min-width:74px"></span><span style="display:flex;gap:4px;">'+T.map((x,i)=>'<span style="width:'+(sachlich?22:26)+'px;text-align:center;font-size:11px;font-weight:800;color:'+(i===heute?'var(--ink)':'var(--muted)')+'">'+x+'</span>').join("")+'</span></div>';
  const zeile=p=>{ const w=dieseWoche(p.tage); return '<div style="display:flex;align-items:center;gap:8px;margin:3px 0;"><b style="min-width:74px;font-size:14px;">'+esc(p.name)+'</b><span style="display:flex;gap:4px;">'+
    [0,1,2,3,4,5,6].map(i=>{ const ok=w.some(d=>(d+3)%7===i), weg=!ok&&mo+i<t;   // gruener Haken = geuebt, rotes Kreuz = Tag verpasst, leer = heute/kommt noch
      return '<span style="width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px;font-weight:900;color:#fff;box-sizing:border-box;'+(ok?'background:#1f9d55;':weg?'background:#e0434b;':'border:2px solid #d4dae6;')+'">'+(ok?'✓':weg?'✗':'')+'</span>'; }).join("")+'</span><span style="font-size:13px;color:var(--muted);font-weight:700;">'+w.length+(w.length===1?' Tag':' Tage')+'</span></div>'; };
  const zus=leute.reduce((s,p)=>s+dieseWoche(p.tage).length,0), ziel=CFG.wochenZiel||10, rest=Math.max(0,ziel-zus);
  if(sachlich){ const pct=Math.min(100,Math.round(100*zus/ziel));   // Mia & Olivia: ohne Maskottchen, ganz normal
    return '<div style="font-size:15px;font-weight:800;margin-bottom:6px;">Übungstage diese Woche</div>'+kopf+leute.map(zeile).join("")+
      '<div style="font-size:15px;margin:14px 0 6px;">'+(leute.length>1?'Gemeinsam ':'')+'<b>'+zus+'</b> von '+ziel+' Übungstagen</div><div class="bigbar"><i style="width:'+pct+'%"></i></div>'+
      '<div style="font-size:13px;color:var(--muted);margin-top:5px;">'+(zus>=ziel?'Wochenziel erreicht. Gut gemacht!':'Noch '+rest+(rest===1?' Tag':' Tage')+' bis zum Wochenziel.')+' Die Woche beginnt am Montag neu.</div>'; }
  // Kyana & Marta: Bobby will jeden Tag zwei Mahlzeiten, eine von jeder (Mike 2026-09-28). Verpasster Tag: Bauchweh.
  leute=bobbyAktiv(leute);   // wer 7 Tage nicht geuebt hat, steht nicht auf der Karte und bekommt keine Mahlzeit
  const E=wochenEssen(), we=heute>=5, hat=(p,d)=>(p.tage||[]).includes(d), N0=leute.length;
  const mahlzeiten=d=>mahlzeitenAm(d,N0);
  const rang=(p,d)=>rangAm(leute,p,d);   // wer zuerst uebt, bringt das Fruehstueck
  const slot=(p,i)=>{ const d=mo+i, ok=hat(p,d), zu=i>=5&&!we, M=mahlzeiten(d);   // Wochenende: bis Samstag Ueberraschung (🎁)
    const zeichen=ok?(M[rang(p,d)]||M[M.length-1])[0]:(d<t?'😩':(zu?'🎁':'🍽️'));
    return '<span style="width:26px;text-align:center;font-size:21px;line-height:26px;'+(ok||d<t?'':(zu?'opacity:.55;':'filter:grayscale(1);opacity:.3;'))+'">'+zeichen+'</span>'; };
  const reihe=p=>'<div style="display:flex;align-items:center;gap:8px;margin:2px 0;"><b style="min-width:74px;font-size:14px;">'+esc(p.name)+'</b><span style="display:flex;gap:4px;">'+[0,1,2,3,4,5,6].map(i=>slot(p,i)).join("")+'</span></div>';
  const aktiv=leute.some(p=>(p.tage||[]).some(d=>d<t-1));   // Bauchweh erst, wenn vorher schon jemand geuebt hat (nicht beim allerersten Oeffnen)
  const N=leute.length, ZAHL=["keine","eine","zwei","drei","vier","fünf","sechs"], mahl=d=>leute.filter(p=>hat(p,d)).length, heuteN=mahl(t), gesternN=mahl(t-1), wo=leute.reduce((s,p)=>s+dieseWoche(p.tage).length,0), soll=N*7;
  const MAHLZEIT=N>=5?["Frühstück","Pausenbrot","Mittagessen","Nachmittagssnack","Abendessen"]:N>=4?["Frühstück","Mittagessen","Nachmittagssnack","Abendessen"]:N===3?["Frühstück","Mittagessen","Abendessen"]:N===2?["Mittagessen","Abendessen"]:["Essen"], HM=mahlzeiten(t);
  const reihe2=leute.filter(p=>hat(p,t)).sort((a,b)=>((a.zeit||{})[t]||9e15)-((b.zeit||{})[t]||9e15)), offen=leute.filter(p=>!hat(p,t));   // Reihenfolge heute = wer zuerst geuebt hat
  const heuteListe='<div style="margin-top:10px;font-size:14px;line-height:1.6;">'+MAHLZEIT.map((m,k)=>'<div><b>'+m+' '+(reihe2[k]?HM[k][0]+' '+HM[k][1]:'🎁')+':</b> '+(reihe2[k]?esc(reihe2[k].name)+' <span style="color:#1f9d55;font-weight:900;">✓</span>':'<span style="color:var(--muted)">Überraschung, noch offen</span>')+'</div>').join("")   /* Essen erst sichtbar, wenn jemand geuebt hat (Mike 2026-10-06) */+'</div>';
  const txt = N===1 ? (heuteN ? 'Heute hat Bobby sein Essen bekommen. Er ist satt und glücklich!' : heute>0&&aktiv&&!gesternN ? 'Oh nein! Gestern hat Bobby nichts bekommen und hatte Bauchweh vor Hunger. Heute bitte wieder füttern!' : 'Bobby hat Hunger! Bringst du ihm heute sein Essen?')   // allein (Elinor)
    : heuteN>=N ? 'Heute hat Bobby '+(N===2?'beide':'alle '+ZAHL[N])+' Mahlzeiten bekommen. Er ist satt und glücklich!'
    : heute>0&&aktiv&&gesternN<N ? 'Oh nein! Gestern hat Bobby '+(gesternN?'nur '+ZAHL[gesternN]+' von '+ZAHL[N]+' Mahlzeiten':'gar nichts')+' bekommen und hatte Bauchweh vor Hunger. Heute bitte alle! Bobby wartet noch auf: '+offen.map(p=>p.name).join(', ')+'.'
    : heuteN ? 'Bobby wartet noch auf: '+offen.map(p=>p.name).join(', ')+'.'
    : 'Bobby hat Hunger! Wer bringt ihm heute das '+MAHLZEIT[0]+'?';
  return '<div style="font-size:15px;font-weight:800;margin-bottom:6px;">'+(we?'Wochenende! Heute gibt es '+(N===1?'eine besondere Überraschung':(ZAHL[N]||N)+' besondere Überraschungen')+' 🎁':'Was bekommt Bobby heute? Wer übt, packt eine Mahlzeit aus 🎁')+'</div>'+kopf.replace(/width:22px/g,'width:26px')+leute.map(reihe).join("")+
    heuteListe+'<div style="font-size:14px;color:var(--ink);margin-top:8px;">'+txt+'</div>'+
    '<div style="font-size:12px;color:var(--muted);margin-top:4px;">Diese Woche '+wo+' von '+soll+' Mahlzeiten'+(wo>=soll?'. Die ganze Woche jeden Tag gefüttert, super!':'. Jeder Übungstag ist eine Mahlzeit, montags gibt es neues Essen.')+'</div>'; }
// Jede Woche ein anderes Essen fuer Bobby (Wasserschwein), Start 2026-09-28 mit Orangen (Mike)
const G_=g=>({der:{kein:"keinen",ersten:"den ersten"},die:{kein:"keine",ersten:"die erste"},das:{kein:"kein",ersten:"das erste"}})[g];
const ESSEN=[["🍊","Orange","Orangen",G_("die")],["🥨","Brezel","Brezeln",G_("die")],["🌭","Hotdog","Hotdogs",G_("der")],["🍰","Kuchenstück","Kuchenstücke",G_("das")],
  ["🍉","Melonenstück","Melonenstücke",G_("das")],["🍎","Apfel","Äpfel",G_("der")],["🥕","Karotte","Karotten",G_("die")],["🍕","Pizzastück","Pizzastücke",G_("das")],
  ["🍌","Banane","Bananen",G_("die")],["🌽","Maiskolben","Maiskolben",G_("der")],["🍓","Erdbeere","Erdbeeren",G_("die")],["🍪","Keks","Kekse",G_("der")]];
// Die Kinder bestimmen, was Bobby naechste Woche isst: Eintrag "Montag der Woche": [Emoji, Einzahl, Mehrzahl] (Mike 2026-09-28). Ohne Eintrag: ESSEN reihum.
// Mo-Fr das Essen der Woche, Sa+So eine Ueberraschung (bis Samstag nur 🎁 zu sehen). Mike 2026-10-06. Ohne Eintrag: ESSEN reihum.
const ESSEN_PLAN={"2026-09-28":{wo:["🍊","Orange","Orangen"],we:["🍊","Orange","Orangen"]},
  "2026-10-05":{wo:["🍣","Sushi","Sushi"],we:["🥞","Pfannkuchen","Pfannkuchen"]},
  "2026-10-12":{wo:["🍝","Nudel","Nudeln"],we:["🍦","Eis","Eis"]},
  "2026-10-19":{wo:["🥨","Brezel","Brezeln"],we:["🍩","Donut","Donuts"]},
  "2026-10-26":{wo:["🌮","Taco","Tacos"],we:["🧁","Muffin","Muffins"]},
  "2026-11-02":{wo:["🍎","Apfel","Äpfel"],we:["🍿","Popcorn","Popcorn"]},
  "2026-11-09":{wo:["🥟","Teigtasche","Teigtaschen"],we:["🧇","Waffel","Waffeln"]},
  "2026-11-16":{wo:["🍔","Burger","Burger"],we:["🍫","Schokolade","Schokolade"]},
  "2026-11-23":{wo:["🍕","Pizzastück","Pizzastücke"],we:["🍪","Keks","Kekse"]},
  "2026-11-30":{wo:["🍌","Banane","Bananen"],we:["🍰","Kuchenstück","Kuchenstücke"]},
  "2026-12-07":{wo:["🌰", "Kastanie", "Kastanien"],we:["🎂", "Torte", "Torten"]},
  "2026-12-14":{wo:["🥕", "Karotte", "Karotten"],we:["🍬", "Bonbon", "Bonbons"]},
  "2026-12-21":{wo:["🍗", "Hähnchenkeule", "Hähnchenkeulen"],we:["🥧", "Apfelkuchen", "Apfelkuchen"]},
  "2026-12-28":{wo:["🥐", "Croissant", "Croissants"],we:["🍭", "Lutscher", "Lutscher"]},
  "2027-01-04":{wo:["🍇", "Traube", "Trauben"],we:["🍮", "Pudding", "Puddings"]},
  "2027-01-11":{wo:["🍜", "Nudelsuppe", "Nudelsuppen"],we:["🍨", "Eisbecher", "Eisbecher"]},
  "2027-01-18":{wo:["🥔", "Kartoffel", "Kartoffeln"],we:["🍟", "Pommes", "Pommes"]},
  "2027-01-25":{wo:["🍓", "Erdbeere", "Erdbeeren"],we:["🧋", "Bubble Tea", "Bubble Teas"]},
  "2027-02-01":{wo:["🍙", "Reisbällchen", "Reisbällchen"],we:["🍡", "Mochi", "Mochis"]},
  "2027-02-08":{wo:["🥒", "Gurke", "Gurken"],we:["🥠", "Glückskeks", "Glückskekse"]},
  "2027-02-15":{wo:["🍐", "Birne", "Birnen"],we:["🌭", "Hotdog", "Hotdogs"]},
  "2027-02-22":{wo:["🥝", "Kiwi", "Kiwis"],we:["🥙", "Döner", "Döner"]},
  "2027-03-01":{wo:["🍅", "Tomate", "Tomaten"],we:["🍘", "Reiscracker", "Reiscracker"]},
  "2027-03-08":{wo:["🥦", "Brokkoli", "Brokkoli"],we:["🥜", "Erdnuss", "Erdnüsse"]},
  "2027-03-15":{wo:["🍠", "Süßkartoffel", "Süßkartoffeln"],we:["🍒", "Kirsche", "Kirschen"]},
  "2027-03-22":{wo:["🫑", "Paprika", "Paprikas"],we:["🥚", "Osterei", "Ostereier"]},
  "2027-03-29":{wo:["🍄", "Pilz", "Pilze"],we:["🥯", "Bagel", "Bagels"]},
  "2027-04-05":{wo:["🥬", "Salatblatt", "Salatblätter"],we:["🍤", "Garnele", "Garnelen"]},
  "2027-04-12":{wo:["🍆", "Aubergine", "Auberginen"],we:["🍱", "Bento", "Bentos"]},
  "2027-04-19":{wo:["🥑", "Avocado", "Avocados"],we:["🌯", "Wrap", "Wraps"]},
  "2027-04-26":{wo:["🥗", "Salat", "Salate"],we:["🍉", "Melonenstück", "Melonenstücke"]},
  "2027-05-03":{wo:["🍛", "Curry", "Currys"],we:["🫐", "Blaubeere", "Blaubeeren"]},
  "2027-05-10":{wo:["🍞", "Brotscheibe", "Brotscheiben"],we:["🍳", "Spiegelei", "Spiegeleier"]},
  "2027-05-17":{wo:["🥖", "Baguette", "Baguettes"],we:["🍍", "Ananasstück", "Ananasstücke"]},
  "2027-05-24":{wo:["🧀", "Käsestück", "Käsestücke"],we:["🥭", "Mango", "Mangos"]},
  "2027-05-31":{wo:["🥪", "Sandwich", "Sandwiches"],we:["🍯", "Honigbrot", "Honigbrote"]},
  "2027-06-07":{wo:["🌽", "Maiskolben", "Maiskolben"],we:["🥥", "Kokosnuss", "Kokosnüsse"]},
  "2027-06-14":{wo:["🍋", "Zitrone", "Zitronen"],we:["🧃", "Saftpäckchen", "Saftpäckchen"]},
  "2027-06-21":{wo:["🧆", "Falafel", "Falafel"],we:["🫕", "Käsefondue", "Käsefondue"]},
  "2027-06-28":{wo:["🍑", "Pfirsich", "Pfirsiche"],we:["🥤", "Milchshake", "Milchshakes"]},
  "2027-07-05":{wo:["🍈", "Honigmelone", "Honigmelonen"],we:["🍢", "Spieß", "Spieße"]},
  "2027-07-12":{wo:["🫛", "Erbsenschote", "Erbsenschoten"],we:["🍧", "Wassereis", "Wassereis"]},
  "2027-07-19":{wo:["🧅", "Zwiebel", "Zwiebeln"],we:["🍦", "Eis", "Eis"]}};   // bis Sommerferien 2027, danach ESSEN reihum
// Nach dem Plan: jedes Jahr wieder von vorn, gleiche Kalenderwoche (Saisonales bleibt in seiner Zeit). Ostereier immer am Osterwochenende.
const OSTER=["🥚","Osterei","Ostereier"];
const FRUEH=[["🥐","Croissant","Croissants"],["🍳","Spiegelei","Spiegeleier"],["🥣","Müsli","Müsli"],["🍞","Toast","Toasts"],["🥯","Bagel","Bagels"],["🧇","Waffel","Waffeln"],["🥞","Pfannkuchen","Pfannkuchen"],["🍌","Banane","Bananen"],["🥚","gekochtes Ei","gekochte Eier"]];
const SNACK=[["🍎","Apfel","Äpfel"],["🍌","Banane","Bananen"],["🥨","Brezel","Brezeln"],["🍪","Keks","Kekse"],["🧀","Käse","Käse"],["🥕","Karotte","Karotten"],["🍇","Trauben","Trauben"],["🥜","Nüsse","Nüsse"]];
const WE_SNACK=[["🍦","Eis","Eis"],["🍰","Kuchen","Kuchen"],["🍫","Schokolade","Schokolade"],["🍭","Lutscher","Lutscher"],["🍿","Popcorn","Popcorn"],["🧋","Bubble Tea","Bubble Teas"]];
const WE_FRUEH=[["🧇","Waffeln","Waffeln"],["🥞","Pfannkuchen","Pfannkuchen"],["🍩","Donut","Donuts"],["🧁","Muffin","Muffins"],["🍓","Erdbeeren mit Sahne","Erdbeeren mit Sahne"],["🥨","Brezel","Brezeln"]];
const WE_ABEND=[["🍕","Pizza","Pizzas"],["🍔","Burger","Burger"],["🌭","Hotdog","Hotdogs"],["🍟","Pommes","Pommes"],["🌮","Tacos","Tacos"],["🥙","Döner","Döner"]];
const ABEND=[["🍝","Nudeln","Nudeln"],["🍲","Eintopf","Eintöpfe"],["🥗","Salat","Salate"],["🍜","Nudelsuppe","Nudelsuppen"],["🍛","Curry","Currys"],["🥪","Sandwich","Sandwiches"],["🍕","Pizza","Pizzas"],["🌯","Wrap","Wraps"],["🥟","Teigtaschen","Teigtaschen"],["🍚","Reis mit Gemüse","Reis mit Gemüse"]];
function osterTag(y){ const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  return Date.UTC(y,Math.floor((h+l-7*m+114)/31)-1,((h+l-7*m+114)%31)+1)/864e5; }   // Ostersonntag als Tagesnummer
function wochenEssen(){ const t=today(), mo=t-((t+3)%7), K=d=>new Date(d*864e5).toISOString().slice(0,10);
  const wk=Math.floor((t+3)/7), wk0=Math.floor((Date.UTC(2026,8,28)/864e5+3)/7), n=ESSEN.length, i=((wk-wk0)%n+n)%n, liste={wo:ESSEN[i], we:ESSEN[(i+6)%n]};
  let E=null; for(let j=0;j<12&&!E;j++) E=ESSEN_PLAN[K(mo-364*j)]||null;   // diese Woche, sonst dieselbe Woche in den Vorjahren
  E=E||liste; const ostern=osterTag(new Date(mo*864e5).getUTCFullYear()), osterWoche=ostern>=mo&&ostern<=mo+6;
  if(osterWoche) return {wo:E.wo, we:OSTER};
  if(E.we[2]===OSTER[2]) return {wo:E.wo, we:liste.we};   // Ostern faellt dieses Jahr in eine andere Woche
  return E; }
function syncPush(){ if(!SYNC_URL||!S.playerName) return; try{ fetch(SYNC_URL+LB_PATH+"/"+nameKey(S.playerName)+".json",{method:"PUT",body:JSON.stringify(lbEntry())}).catch(()=>{}); }catch(e){} }
function syncPull(cb){ if(!SYNC_URL){ cb(false); return; } try{ fetch(SYNC_URL+LB_PATH+".json").then(r=>r.json()).then(o=>cb(o||{})).catch(()=>cb(null)); }catch(e){ cb(null); } }
// ===== voller Lernstand online (Backup + Sync zwischen iPads), nur wenn SYNC_URL gesetzt =====
const nKarten=o=>Object.keys((o&&o.cards)||{}).filter(id=>byId[id]).length;   // nur Karten, die es noch gibt
let lastCloudN=null, lastCloudReset=0, lastCloudAt=0;   // Cloud beim letzten Lesen: Kartenzahl, Reset-Marke, Zeitpunkt (fuer sofortiges Hochladen beim Verlassen)
function merkCloud(o){ lastCloudN=nKarten(o); lastCloudReset=(o&&o.resetAt)||0; lastCloudAt=Date.now(); }
function cloudSave(sofort){ if(!SYNC_URL||!S.playerName) return; const u=SYNC_URL+SAVE_PATH+"/"+nameKey(S.playerName)+".json", body=JSON.stringify(S), n=nKarten(S), rs=S.resetAt||0;
  const put=()=>{ lastCloudN=n; return fetch(u,{method:"PUT",body}); };
  try{ if(sofort&&lastCloudN!=null&&n>=lastCloudN&&rs>=lastCloudReset&&Date.now()-lastCloudAt<20*60000){ put().catch(()=>{}); return; }   // App wird verlassen: nicht erst lesen (iOS friert die Seite sonst vorher ein) - nur mit frischem Cloud-Stand
    fetch(u+"?t="+Date.now()).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(o=>{ merkCloud(o);
      if(o&&(o.resetAt||0)>rs){ if(adoptIfNewer(o)&&!document.getElementById("play").classList.contains("on")) renderHome(); return; }   // anderes Geraet hat zurueckgesetzt: uebernehmen, alten Stand nicht wieder hochladen
      if(nKarten(o)>n&&(o&&(o.resetAt||0))>=rs) return;   // Cloud hat mehr Karten (anderes Geraet weiter): nicht ueberschreiben
      return put(); }).catch(()=>{}); }catch(e){} }
function cloudLoad(cb){ if(!SYNC_URL||!S.playerName){ cb(null); return; } try{ fetch(SYNC_URL+SAVE_PATH+"/"+nameKey(S.playerName)+".json").then(r=>r.json()).then(o=>{ merkCloud(o); cb(o); }).catch(()=>cb(null)); }catch(e){ cb(null); } }
function adoptIfNewer(o){ if(!o||typeof o!=="object") return false; if(!o.cards){ if(!o.resetAt) return false; o.cards={}; }   // Firebase speichert leere Objekte nicht (Stand direkt nach Reset)       // mehr Karten, oder gleich viele und neuer -> ein leeres/altes Geraet ersetzt nie den volleren Stand
  const lp=nKarten(S), cp=nKarten(o), rl=S.resetAt||0, rc=o.resetAt||0;   // resetAt: ein Zuruecksetzen gilt auf allen Geraeten
  if(rl>rc) return false;
  if(rc>rl || cp>lp || (cp===lp && (o.ts||0)>(S.ts||0))){ const nm=S.playerName; S=Object.assign(fresh(),o); if(!S.playerName) S.playerName=nm; fixS(); try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){} return true; }
  return false; }
function cloudSync(){ if(!SYNC_URL||!S.playerName) return; cloudLoad(o=>{ if(adoptIfNewer(o)) renderHome(); }); }
function lbPickName(n){ n=(n||"").trim(); if(!n) return;
  try{ const lp=localStorage.getItem(KEY+"_p_"+nameKey(n)); if(lp){ const o=JSON.parse(lp); if(o&&o.cards){ S=Object.assign(fresh(),o); fixS(); } } }catch(e){}   // eigene lokale Kopie auf diesem Geraet
  S.playerName=n;
  if(SYNC_URL){ cloudLoad(o=>{ if(!adoptIfNewer(o)){ save(); cloudSave(); } renderHome(); }); }  // gleicher Name auf neuem iPad -> alten Stand holen; sonst eigenen hochladen
  else { save(); renderHome(); } }
function tryJoin(n){ n=(n||"").trim(); if(!n) return; const key=nameKey(n);   // vergebene Namen schuetzen, aber eigenes 2. iPad zulassen
  syncPull(o=>{ const taken = o && o!==false && o[key] && o[key].name;
    if(taken){
      if(window.confirm('Den Namen „'+n+'" gibt es schon.\n\nBist du das? Dann OK, dein Stand wird geladen.\nSonst „Abbrechen" und einen anderen Namen wählen.')) lbPickName(n);
      else { const inp=document.getElementById("lbNameInput"); if(inp){ inp.value=""; inp.focus(); } }
    } else lbPickName(n);
  }); }
// Abstimmung (CFG.wahl, Mike 2026-11-01): Was bekommt Bobby naechste Woche? Jeder Uebungstag dieser Woche = eine Stimme, frei verteilbar, nicht zuruecknehmbar, Stimmen offen.
// Gewinner der Vorwoche gilt die ganze Woche (Montag neu), das alte Ding ist weg. Gleichstand: Zufall, aber auf allen Geraeten gleich. Elinor stimmt allein ab.
// Daten: CFG.wahl.pfad/<Montag der Woche>/<Name>/<0..6> = id
const WAHL_CSS=`#wahl h2{font-size:17px;margin:0 0 8px;} .wahlDinge{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}
.wahlDing{border:2px solid #e3e7f0;border-radius:14px;background:#fff;padding:8px 4px 6px;text-align:center;font:inherit;color:var(--ink);display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;}
.wahlDing:disabled{cursor:default;} .wahlDing.vorn{border-color:#f5c518;background:#fffbea;} .wahlDing .bild{height:46px;display:flex;align-items:center;justify-content:center;font-size:38px;line-height:1;} .wahlDing .bild svg{height:46px;width:auto;}
.wahlDing .wort{font-weight:800;font-size:14px;line-height:1.2;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere;max-width:100%;} .wahlDing .en{font-size:12px;color:var(--muted);} .wahlDing .st{font-size:13px;font-weight:800;color:var(--der);}
.wahlHin{color:var(--muted);font-size:13px;margin:8px 0 0;} .wahlJetzt{font-size:13px;margin:0 0 8px;color:var(--ink);}`;
let wahlDaten={}, wahlAm={}, wahlNr=0, wahlLaeuft=false, wahlFehler=false;   // wahlDaten[Montag] = Stimmen dieser Woche (geladen)
function wahlAn(){ return !!(CFG.wahl&&CFG.wahl.pfad&&CFG.wahl.name&&CFG.mascot&&SYNC_URL&&S.playerName); }
function wocheMo(t){ return t-((t+3)%7); }
function dingeFuer(W){ const mo=new Date((W+7)*864e5).getUTCMonth()+1, P=BOBBY_DINGE.filter(d=>!d[6]||d[6].includes(mo)), k=Math.floor(W/7);   // passend zur Woche, in der Bobby es bekommt
  return [0,1,2].map(i=>P[(3*k+i)%P.length][0]); }
function wahlZaehlen(W){ const o=wahlDaten[W], opt=dingeFuer(W), n={}; opt.forEach(id=>n[id]=0); let alle=0;
  if(o&&typeof o==="object") Object.values(o).forEach(p=>{ if(p&&typeof p==="object") Object.entries(p).slice(0,7).forEach(([k,id])=>{ if(typeof id==="string"&&Object.prototype.hasOwnProperty.call(n,id)){ n[id]++; alle++; } }); });
  return {n,alle,opt}; }
function wahlGewinner(W){ const o=wahlDaten[W]; if(!o||typeof o!=="object") return null; const n={};   // alle gueltigen Dinge zaehlen (falls die Liste geaendert wurde)
  Object.values(o).forEach(p=>{ if(p&&typeof p==="object") Object.values(p).slice(0,7).forEach(id=>{ if(typeof id==="string"&&DING[id]) n[id]=(n[id]||0)+1; }); });
  const ids=Object.keys(n).sort(); if(!ids.length) return null; const max=Math.max(...ids.map(id=>n[id])), vorn=ids.filter(id=>n[id]===max);
  let h=Math.imul(W^0x9e3779b9,0x85ebca6b); h^=h>>>13; h=Math.imul(h,0xc2b2ae35); h^=h>>>16; return vorn[(h>>>0)%vorn.length]; }   // Gleichstand: Zufall, auf allen Geraeten gleich
function tamaDing(){ if(tamaDemoDing) return tamaDemoDing; const W=wocheMo(today()); return wahlAn()&&wahlAm[W-7]>=W?wahlGewinner(W-7):null; }   // Vorwoche erst, wenn nach Montag geladen
function meineStimmen(W){ const o=wahlDaten[W], p=o&&o[CFG.wahl.name]; return p&&typeof p==="object"?Object.keys(p).length:0; }
function meineTage(W){ return uebTage().filter(d=>d>=W&&d<=W+6&&d<=today()).length; }
function wahlHolen(){ if(!wahlAn()) return; const nr=++wahlNr, W=wocheMo(today()), url=w=>SYNC_URL+CFG.wahl.pfad+"/"+w+".json?t="+Date.now();
  const hol=w=>fetch(url(w)).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(o=>{ if(nr!==wahlNr) return; wahlDaten[w]=o||{}; wahlAm[w]=today(); });
  try{ Promise.all([hol(W),(W-7) in wahlDaten&&wahlAm[W-7]>=W?null:hol(W-7)]).catch(()=>{}).then(()=>{ if(nr===wahlNr){ wahlZeigen(); tamaZeigen(); } }); }catch(e){} }
function wahlZeigen(){ try{ wahlMalen(); }catch(e){} }
function wahlMalen(){ if(!wahlAn()) return; const vor=document.getElementById("chat")||document.getElementById("lbPanel"); if(!vor||!vor.parentNode) return;
  if(!document.getElementById("wahlCss")){ const st=document.createElement("style"); st.id="wahlCss"; st.textContent=WAHL_CSS; document.head.appendChild(st); }
  let w=document.getElementById("wahl"); if(!w){ w=document.createElement("div"); w.className="panel"; w.id="wahl"; w.style.marginTop="12px"; }
  if(w.previousSibling!==vor) vor.parentNode.insertBefore(w,vor.nextSibling);   // unter dem Chat (Elinor: unter der Wochenkarte)
  const t=today(), W=wocheMo(t), jetzt=wahlAm[W-7]>=W?DING[wahlGewinner(W-7)]:null;
  if(!(W in wahlDaten)){ const h='<h2>Was bekommt Bobby nächste Woche?</h2><p class="wahlHin">lädt ...</p>'; if(w.dataset.h!==h){ w.dataset.h=h; w.innerHTML=h; } return; }
  const {n,opt}=wahlZaehlen(W), rest=Math.max(0,meineTage(W)-meineStimmen(W)), max=Math.max(...opt.map(id=>n[id])), so=(t+3)%7===6;
  const bild=id=>{ const d=DING[id]; if(d[4]!=="kopf") return d[5]; const u=++bobN; return '<svg viewBox="0 6 100 114"><defs>'+bobbyDefs(u)+'</defs>'+bobbyKopf("satt",u,id)+'</svg>'; };
  const hin=rest>0?(rest===1?"Du hast eine Stimme. Tipp auf ein Ding!":"Du hast "+rest+" Stimmen. Tipp auf ein Ding!")
    :!uebTage().includes(t)?"Spiel eine Runde, dann bekommst du eine Stimme.":so?"Morgen bekommt Bobby sein neues Ding!":"Spiel morgen wieder, dann bekommst du noch eine Stimme.";
  const h='<h2>Was bekommt Bobby nächste Woche?</h2>'+(jetzt?'<p class="wahlJetzt">Diese Woche hat Bobby '+jetzt[2]+'.</p>':'')
    +'<div class="wahlDinge">'+opt.map(id=>'<button class="wahlDing'+(max>0&&n[id]===max?' vorn':'')+'" data-id="'+id+'"'+(rest>0?'':' disabled')+'><span class="bild">'+bild(id)+'</span><span class="wort">'+DING[id][1]+'</span>'
      +(CFG.en?'<span class="en">'+DING[id][3]+'</span>':'')+'<span class="st">'+n[id]+(n[id]===1?' Stimme':' Stimmen')+'</span></button>').join("")+'</div><p class="wahlHin">'+(wahlFehler?"Das hat nicht geklappt. Versuch es noch einmal.":hin)+'</p>';
  if(w.dataset.h===h.replace(/bob(Fell|Kopf|KopfClip)\d+/g,"")) return; w.dataset.h=h.replace(/bob(Fell|Kopf|KopfClip)\d+/g,""); w.innerHTML=h;
  w.querySelectorAll(".wahlDing").forEach(k=>k.onclick=()=>wahlStimme(k.dataset.id,k)); }
function wahlStimme(id,k){ if(wahlLaeuft||!wahlAn()) return; const W=wocheMo(today()); if(!(W in wahlDaten)||!dingeFuer(W).includes(id)) return;
  if(meineTage(W)-meineStimmen(W)<=0){ wahlZeigen(); return; }
  const mein=(wahlDaten[W][CFG.wahl.name])||{}, frei=[0,1,2,3,4,5,6].find(i=>!(i in mein)); if(frei==null) return;
  wahlLaeuft=true; if(k) k.disabled=true;
  try{ fetch(SYNC_URL+CFG.wahl.pfad+"/"+W+"/"+encodeURIComponent(CFG.wahl.name)+"/"+frei+".json",{method:"PUT",body:JSON.stringify(id)}).then(r=>{ if(!r.ok) throw 0;
      const o=wahlDaten[W]=wahlDaten[W]||{}; (o[CFG.wahl.name]=Object.assign({},o[CFG.wahl.name]))[frei]=id; wahlFehler=false; })
    .catch(()=>{ wahlFehler=true; setTimeout(()=>{ wahlFehler=false; const w=document.getElementById("wahl"); if(w) w.dataset.h=""; wahlZeigen(); },6000); }).then(()=>{ wahlLaeuft=false; const w=document.getElementById("wahl"); if(w) w.dataset.h=""; wahlZeigen(); wahlHolen(); }); }catch(e){ wahlLaeuft=false; } }
if(typeof setInterval==="function") setInterval(()=>{ const home=document.getElementById("home");
  if(document.visibilityState==="visible"&&home&&home.classList.contains("on")&&document.getElementById("wahl")) wahlHolen(); },20000);   // Stimmen der anderen, neue Woche
// Klassen-Chat (CFG.chat, Mike 2026-10-30): Kyana, Marta, Elisa, Antonio, Rumi. Frei tippen, Emojis ok. Schreiben erst nach der ersten fertigen Runde des Tages und nur bis 20 Uhr, lesen immer.
// Pro Tag ein Zweig (CFG.chat.pfad/<today()>): die Kinder laden nur den heutigen (um Mitternacht leer), Mike sieht in lehrer/ alle Tage und kann loeschen.
const CHAT_CSS=`#chat h2{font-size:17px;margin:0 0 8px;} .chatListe{max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding:2px 0 6px;-webkit-overflow-scrolling:touch;}
.chatM{max-width:82%;align-self:flex-start;background:#eef1f7;border-radius:14px 14px 14px 4px;padding:7px 11px;font-size:15px;line-height:1.35;overflow-wrap:anywhere;}
.chatM.ich{align-self:flex-end;background:var(--der);color:#fff;border-radius:14px 14px 4px 14px;} .chatM b{display:block;font-size:12px;color:var(--muted);margin-bottom:1px;}
.chatM .z{font-size:11px;opacity:.6;margin-left:6px;} .chatLeer{color:var(--muted);font-size:14px;padding:4px 0;}
.chatFuss{margin-top:6px;} .chatFuss .hin{color:var(--muted);font-size:13px;margin:0 0 6px;} .chatZeile{display:flex;gap:6px;}
.chatZeile input{flex:1;min-width:0;font:inherit;font-size:16px;padding:10px 12px;border:2px solid #e3e7f0;border-radius:12px;background:#fff;color:var(--ink);}
.chatZeile button{flex:0 0 auto;font:inherit;font-size:15px;font-weight:800;border:none;border-radius:12px;padding:0 14px;background:var(--der);color:#fff;} .chatZeile button:disabled{opacity:.5;}
.chatFehler{color:#c0392b;font-size:13px;margin-top:4px;}`;
let chatNachr=null, chatTag=null, chatNr=0, chatLetzt=0;   // chatNachr: null = laedt, "fehlt" = nicht ladbar, sonst Liste
function chatAn(){ return !!(CFG.chat&&CFG.chat.pfad&&CFG.chat.name&&SYNC_URL&&S.playerName); }
function chatLage(){ return new Date().getHours()>=20?"zu":!uebTage().includes(today())?"spielen":"offen"; }
function chatUrl(t){ return SYNC_URL+CFG.chat.pfad+"/"+t+".json"; }
function chatZeigen(){ try{ chatMalen(); }catch(e){} }   // ein Fehler im Chat darf die Startseite nie aufhalten
function chatMalen(){ if(!chatAn()) return; const lb=document.getElementById("lbPanel"); if(!lb||!lb.parentNode) return;
  if(!document.getElementById("chatCss")){ const st=document.createElement("style"); st.id="chatCss"; st.textContent=CHAT_CSS; document.head.appendChild(st); }
  let c=document.getElementById("chat"); if(!c){ c=document.createElement("div"); c.className="panel"; c.id="chat"; c.style.marginTop="12px";
    c.innerHTML='<h2>Klassen-Chat 💬</h2><div class="chatListe" id="chatListe"></div><div class="chatFuss" id="chatFuss"></div>'; lb.parentNode.insertBefore(c,lb.nextSibling); }
  const t=today(); if(chatTag!==t){ chatTag=t; chatNachr=null; chatHolen(); }   // neuer Tag: leerer Chat
  const li=document.getElementById("chatListe"), unten=li.scrollHeight-li.scrollTop-li.clientHeight<30, ich=CFG.chat.name;
  const uhr=z=>{ const d=new Date(z); return d.getHours()+":"+String(d.getMinutes()).padStart(2,"0"); };
  const html=chatNachr===null?'<div class="chatLeer">lädt ...</div>':chatNachr==="fehlt"?'<div class="chatLeer">Der Chat lädt gerade nicht. Versuch es später noch einmal.</div>'
    :!chatNachr.length?'<div class="chatLeer">Heute hat noch niemand geschrieben.</div>'
    :chatNachr.map(m=>'<div class="chatM'+(m.n===ich?' ich':'')+'">'+(m.n===ich?'':'<b>'+esc(m.n)+'</b>')+esc(m.t)+(m.z?'<span class="z">'+uhr(m.z)+'</span>':'')+'</div>').join("");
  if(li.dataset.h!==html){ li.dataset.h=html; li.innerHTML=html; if(unten||!li.dataset.da){ li.scrollTop=li.scrollHeight; li.dataset.da="1"; } }
  const f=document.getElementById("chatFuss"), lage=chatLage(); if(f.dataset.lage===lage) return; f.dataset.lage=lage;
  if(lage!=="offen"){ f.innerHTML='<p class="hin">'+(lage==="spielen"?"Spiel zuerst eine Runde, dann kannst du schreiben.":"Ab 20 Uhr ist der Chat zu. Bis morgen!")+'</p>'; return; }
  f.innerHTML='<p class="hin">Wir schreiben auf Deutsch.</p><div class="chatZeile"><input id="chatEin" type="text" maxlength="200" enterkeyhint="send" autocomplete="off" placeholder="Schreib etwas ..."><button id="chatLos">Senden</button></div><div class="chatFehler" id="chatFehler"></div>';
  document.getElementById("chatLos").onclick=chatSenden;
  document.getElementById("chatEin").onkeydown=e=>{ if(e.key==="Enter"&&!e.isComposing&&e.keyCode!==229){ e.preventDefault(); chatSenden(); } }; }
function chatHolen(){ if(!chatAn()) return; const nr=++chatNr, t=today();
  try{ fetch(chatUrl(t)+"?t="+Date.now()).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(o=>{ if(nr!==chatNr||t!==chatTag) return;
      chatNachr=Object.entries(o&&typeof o==="object"?o:{}).map(([id,m])=>m&&typeof m==="object"?{id,n:String(m.n||"").slice(0,20),t:String(m.t||"").slice(0,300),z:+m.z||0}:null).filter(m=>m&&m.t).sort((a,b)=>a.z-b.z);
      chatZeigen(); }).catch(()=>{ if(nr===chatNr&&chatNachr===null){ chatNachr="fehlt"; chatZeigen(); } }); }catch(e){} }
function chatSenden(){ const ein=document.getElementById("chatEin"), los=document.getElementById("chatLos"), fe=document.getElementById("chatFehler"); if(!ein||!los||los.disabled) return;
  const txt=ein.value.trim().slice(0,200); if(!txt) return; if(chatTag!==today()) chatZeigen();   // nach Mitternacht erst den neuen Tag zeigen
  if(chatLage()!=="offen"){ chatZeigen(); return; }   // inzwischen 20 Uhr
  if(Date.now()-chatLetzt<3000) return; chatLetzt=Date.now();   // nicht im Sekundentakt
  los.disabled=true; if(fe) fe.textContent="";
  try{ fetch(chatUrl(today()),{method:"POST",body:JSON.stringify({n:CFG.chat.name,t:txt,z:Date.now()})}).then(r=>{ if(!r.ok) throw 0; if(ein.value.trim()===txt) ein.value=""; chatHolen(); })
      .catch(()=>{ chatLetzt=0; const x=document.getElementById("chatFehler"); if(x) x.textContent="Senden hat nicht geklappt. Versuch es noch einmal."; })
      .then(()=>{ los.disabled=false; }); }catch(e){ los.disabled=false; } }
if(typeof setInterval==="function") setInterval(()=>{ const home=document.getElementById("home");
  if(document.visibilityState==="visible"&&home&&home.classList.contains("on")&&document.getElementById("chat")){ const t0=chatTag; chatZeigen(); if(chatTag===t0) chatHolen(); } },10000);   // neue Nachrichten, 20 Uhr
document.addEventListener("visibilitychange",()=>{ const home=document.getElementById("home");   // zurueck in die App: gleich aktuell (nach Mitternacht leer)
  if(document.visibilityState==="visible"&&home&&home.classList.contains("on")&&document.getElementById("chat")){ const t0=chatTag; chatZeigen(); if(chatTag===t0) chatHolen(); } });
// Wer Bobby mit fuettert (CFG.partner): Tage der anderen holen, Wochenkarte (list) und Tamagotchi aktualisieren. Startet mit den zuletzt geladenen Daten.
let holeNr=0;   // nur der neueste Abruf zaehlt
function holePartner(list){ const nr=++holeNr, PART=[].concat(CFG.partner||[]), ich={name:zeigName(S.playerName), tage:uebTage(), zeit:S.fertigZeit||{}};
  const andere=PART.map((p,k)=>Array.isArray(tamaGruppe)&&tamaGruppe[k+1]&&tamaGruppe[k+1].name===p.name?tamaGruppe[k+1]:{name:p.name,tage:[],zeit:{}});
  const zeig=()=>{ try{ if(list&&nr===holeNr) list.innerHTML=wochenKarte([ich].concat(andere)); }catch(e){} }; zeig();
  if(!PART.length){ tamaGruppe=[ich]; tamaTag=today(); holeOffen=false; tamaAlt=false; tamaZeigen(); return; }   // allein (Elinor)
  let da=0, gut=0, zu=false; const fertig=(alle)=>{ if(zu||(!alle&&++da<PART.length)) return; zu=true; if(nr!==holeNr) return; holeOffen=false;   // spaetestens nach 6 s, nur einmal
    if(gut===PART.length||Array.isArray(tamaGruppe)) { tamaGruppe=[ich].concat(andere); tamaTag=today(); } else tamaGruppe="fehlt"; tamaAlt=false; tamaZeigen(); };   // Ladefehler: fuer die anderen bleiben die alten Daten
  holeOffen=true; setTimeout(()=>fertig(true),6000);
  PART.forEach((p,k)=>{ try{ fetch(SYNC_URL+p.pfad+".json?t="+Date.now()).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(e=>{ if(e&&e.error) throw 0; if(zu||nr!==holeNr) return; andere[k]={name:p.name,tage:e&&e.fertig&&typeof e.fertig==="object"?Object.values(e.fertig).map(Number).filter(d=>Number.isFinite(d)&&d>0):[],zeit:e&&e.fertigZeit&&typeof e.fertigZeit==="object"?e.fertigZeit:{}}; gut++; zeig(); }).catch(()=>{}).then(()=>fertig()); }catch(e){ fertig(); } }); }
function renderLeaderboard(){ const panel=document.getElementById("lbPanel"); if(!panel) return;
  if(!SYNC_URL){ panel.style.display="none"; return; }
  panel.style.display="block"; const list=document.getElementById("lbList");
  if(!S.playerName){ list.innerHTML='<button class="btn" id="lbJoinNow" style="background:var(--der);color:#fff;padding:12px;font-size:15px;width:100%;">Beim gemeinsamen Ziel mitmachen</button>';
    const jn=document.getElementById("lbJoinNow"); if(jn) jn.onclick=()=>show("welcome"); return; }
  syncPush(); list.innerHTML='<div style="color:var(--muted);font-size:13px;">lädt ...</div>';
  if(CFG.partner){ const ps=document.getElementById("playerScores"); if(ps) ps.innerHTML=CFG.weekView?weekHtml():"";
    const h2=panel.querySelector&&panel.querySelector("h2"); if(h2) h2.textContent="Bobby hat Hunger!";
    holePartner(list);
    return; }
  if(CFG.wochenZiel){ const h2=panel.querySelector&&panel.querySelector("h2"); if(h2) h2.textContent="Wochenziel"; const ps=document.getElementById("playerScores"); if(ps&&CFG.weekView) ps.innerHTML=weekHtml();   // Geschwister in einer Gruppe (Mia & Olivia)
    const leute=o=>(CFG.names||[S.playerName]).map(n=>({name:n, tage:n===S.playerName?uebTage():(((o||{})[nameKey(n)]||{}).fertig||[])}));
    list.innerHTML=wochenKarte(leute(null),true); syncPull(o=>{ if(o) list.innerHTML=wochenKarte(leute(o),true); }); return; }
  syncPull(o=>{ if(o===false){ panel.style.display="none"; return; }
    if(!o){ list.innerHTML='<div style="color:var(--muted);font-size:13px;">gerade offline, kommt wieder</div>'; return; }
    const arr=Object.keys(o).filter(k=>k[0]!=="_").map(k=>o[k]).filter(e=>e&&e.name);   // _focus (Lehrer-Schwerpunkt) ist kein Spieler
    { const ps=document.getElementById("playerScores");
      if(ps) ps.innerHTML=CFG.weekView?weekHtml():arr.slice().sort((a,b)=>(b.sterne||0)-(a.sterne||0)).map(e=>'<span style="background:'+(e.name===S.playerName?'#eef3fc':'#f0f3fa')+';border-radius:8px;padding:4px 10px;font-size:14px;font-weight:700;">'+esc(e.name)+': '+(e.sterne||0)+' ⭐</span>').join(""); }
    const total=arr.reduce((s,e)=>s+(e.sicher||0),0);
    const goal=TEAM_GOALS.find(g=>g>total)||TEAM_GOALS[TEAM_GOALS.length-1];
    const pct=Math.min(100,Math.round(100*total/goal));
    const names=CFG.weekView?(arr.length?'<span style="color:var(--muted);font-size:13px;">Ein Wort ist sicher, wenn es nach mindestens 4 Tagen Pause noch richtig ist.</span>':''):arr.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(e=>'<span style="background:'+(e.name===S.playerName?'#eef3fc':'#f0f3fa')+';border-radius:8px;padding:4px 10px;font-size:14px;font-weight:700;">'+esc(e.name)+': '+(e.sicher||0)+'</span>').join("");
    list.innerHTML =
      '<div style="font-size:15px;margin-bottom:6px;">Gemeinsam <b>'+total+'</b> von '+goal+' Wörtern sicher</div>'+
      '<div class="bigbar"><i style="width:'+pct+'%"></i></div>'+
      '<div style="font-size:13px;color:var(--muted);margin-top:5px;">'+(total>=goal?'Ziel geschafft! 🎉 Weiter so!':('Noch '+(goal-total)+' Wörter bis zum Ziel 🎯'))+'</div>'+
      '<div style="margin-top:9px;display:flex;flex-wrap:wrap;gap:6px;">'+(names||'<span style="color:var(--muted);font-size:13px;">Noch niemand dabei. Spielt eine Runde!</span>')+'</div>';
  }); }
// lokaler Tag: folgt der Zeitzone des Geräts, passt sich beim Reisen automatisch an
function today(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000);}
const MAX_STAGE=Math.max(...STAGES.map(x=>x.id));   // hoechste Stufennummer (Nummern duerfen Luecken haben, z. B. entfernte Themen)
function stageName(id){ return (STAGES.find(x=>x.id===id)||{name:""}).name; }
let S=load(), saveOk=true;
function fixS(){ if(CFG.teacher||CFG.allOpen) S.unlocked=MAX_STAGE;   // Lehrerversion / alles gleichzeitig: alle Stufen offen (auch nach Spielerwechsel, Reset, Cloud-Uebernahme)
  for(const id in S.cards){ if(!byId[id]) delete S.cards[id]; }   // Karten zu gestrichenen Woertern entfernen
  (S.log||[]).forEach(L=>{ if(L&&!L.f) L.f=[]; }); }   // Firebase speichert leere Listen nicht
fixS(); if(CFG.teacher) save();
if(S.crittersSeen==null) S.crittersSeen=crittersGot(S.points||0);   // Basislinie: bereits verdiente Tiere nicht nachtraeglich als "neu" melden
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)); if(s&&s.cards)return Object.assign(fresh(),s);}catch(e){} return fresh();}
function save(){try{S.ts=Date.now(); S.build=CFG.build; localStorage.setItem(KEY,JSON.stringify(S)); saveOk=true;}catch(e){saveOk=false;}}
function stageMastered(st){let n=0; for(const id in S.cards){if(byId[id]&&byId[id].stage===st&&S.cards[id].box>=SICHER_BOX)n++;} return n;}
function unlockNeed(st){const tot=ITEMS.filter(it=>it.stage===st).length; return Math.max(6,Math.min(12,Math.ceil(tot*0.6)));}
const SEEN_OPEN=15, MAX_ACTIVE=3;   // naechste Stufe schon nach 15 gesehenen Karten - aber hoechstens 3 unfertige Stufen neben den Artikeln gleichzeitig
function stageSeen(st){ let n=0; for(const id in S.cards){ if(byId[id]&&byId[id].stage===st) n++; } return n; }
function checkUnlock(){let ch=null; for(let i=0;i<STAGES.length-1;i++){ const s=STAGES[i].id; if(S.unlocked!==s) continue;   // Stufennummern duerfen Luecken haben
  let active=0; for(const x of STAGES){ if(x.id>=2&&x.id<=S.unlocked&&stageMastered(x.id)<unlockNeed(x.id)) active++; }
  if(stageMastered(s)>=unlockNeed(s) || (s>1 && stageSeen(s)>=SEEN_OPEN && active<MAX_ACTIVE)){S.unlocked=STAGES[i+1].id; ch=S.unlocked;} } return ch;}

// ================= Sprachausgabe =================
let deVoice=null;
function loadVoices(){ try{ if(!window.speechSynthesis) return; const vs=speechSynthesis.getVoices(); deVoice=vs.find(v=>/de[-_]/i.test(v.lang))||deVoice; }catch(e){} }
function fnv(s){ let h=0x811c9dc5; for(const b of new TextEncoder().encode(s)){ h^=b; h=Math.imul(h,0x01000193)>>>0; } return h.toString(16).padStart(8,"0"); }   // Dateiname der Audiodatei (gleich wie audio_erzeugen.py)
let fachTon=null;
function say(text){ if(CFG.fachAudio&&text&&!S.mute){ try{ if(fachTon) fachTon.pause(); fachTon=new Audio(CFG.fachAudio+fnv(text)+".mp3"); fachTon.play().catch(()=>{}); }catch(e){} return; }   // Jason: Aussprache aus ElevenLabs-Dateien (Mike 2026-10-31), sonst wie bisher
  if(!CFG.sound||S.mute||!text) return;   /* Ton aus (Mike 2026-09-26): Schalter sound im Steckbrief */ try{ if(!window.speechSynthesis) return;
  const u=new SpeechSynthesisUtterance(text); u.lang="de-DE"; u.rate=0.9; if(deVoice)u.voice=deVoice;
  speechSynthesis.cancel(); speechSynthesis.speak(u);}catch(e){} }
loadVoices(); try{ if(window.speechSynthesis) speechSynthesis.onvoiceschanged=loadVoices; }catch(e){}

// ================= Session =================
let queue=[], sessionTotal=0, cleared, missSess, current=null, firstTry=0, pending=null, advTimer=null;
let gQ=[], gIdx=0, gRight=0, gPlaced=0, gSel=null;   // Spielmodi (eigene Eingabe-Oberflaeche ueber demselben SRS)
function srsApply(id,right){ const c=S.cards[id]||{box:0,due:today(),miss:0,born:today()};
  if(right){ c.box=Math.min((c.box||0)+1,MAX_BOX); c.miss=Math.max(0,(c.miss||0)-1); c.due=today()+INTERVAL[c.box]; }  // Mini-Spiele: SRS ja, aber keine Sterne (kein Farmen)
  else { c.box=1; c.due=today(); c.miss=(c.miss||0)+1; }
  S.cards[id]=c; save(); }
function gamePool(n){ let p=ITEMS.filter(it=>it.stage===1 && it.word && S.cards[it.id]); if(p.length<n) p=ITEMS.filter(it=>it.stage===1 && it.word); return shuffle(p.slice()).slice(0,n); }
function startRF(){
  gQ=gamePool(10).map(it=>{ const w=it.word, g=G[w];
    if(S.unlocked>=2 && P[w] && Math.random()<0.5){ const corr="die "+P[w]; const ok=Math.random()<0.5; let shown=corr; if(!ok){ const o=plOpts(w); shown=o.find(x=>x!==corr)||corr; }
      return {id:"p:"+w, q:g+" "+w+" → "+shown, right:shown===corr, full:corr}; }
    const ok=Math.random()<0.5; const shg=ok?g:shuffle(["der","die","das"].filter(a=>a!==g))[0];
    return {id:"g:"+w, q:shg+" "+w, right:shg===g, full:g+" "+w}; });
  gIdx=0; gRight=0; show("play"); rfRender();
}
function rfRender(){ if(!document.getElementById("play").classList.contains("on")) return;
  const box=document.getElementById("promptBox"), opts=document.getElementById("opts"), fb=document.getElementById("fb");
  fb.textContent=""; fb.className="feedback"; opts.innerHTML="";
  if(gIdx>=gQ.length){ gameDailyFinish(); return; }
  const c=gQ[gIdx];
  box.innerHTML='<div class="hint">Richtig oder falsch?</div><div class="word">'+c.q+'</div>';
  const yes=document.createElement("button"); yes.className="btn opt"; yes.style.cssText="background:var(--ok);color:#fff;border-color:var(--ok);box-shadow:0 3px 0 #157a43;"; yes.textContent="✓ richtig"; yes.onclick=()=>rfAnswer(true,c);
  const no=document.createElement("button"); no.className="btn opt"; no.style.cssText="background:var(--bad);color:#fff;border-color:var(--bad);box-shadow:0 3px 0 #a82e59;"; no.textContent="✗ falsch"; no.onclick=()=>rfAnswer(false,c);
  opts.appendChild(yes); opts.appendChild(no);
  document.getElementById("sessN").textContent=gIdx+"/"+gQ.length; document.getElementById("progBar").style.width=(100*gIdx/gQ.length)+"%"; setMascot("playMascot","idle");
}
function rfAnswer(said,c){ [...document.querySelectorAll(".opt")].forEach(b=>b.disabled=true);
  const correct=(said===c.right); const fb=document.getElementById("fb");
  if(correct){ gRight++; fb.textContent=PRAISE[Math.floor(Math.random()*PRAISE.length)]; fb.className="feedback ok"; beep(true); setMascot("playMascot","happy",true); }
  else { fb.innerHTML=GENTLE[Math.floor(Math.random()*GENTLE.length)]+'<span class="why">Richtig: '+c.full+'</span>'; fb.className="feedback bad"; beep(false); setMascot("playMascot","oops"); }
  srsApply(c.id, correct); document.getElementById("pointsN").textContent=S.points; gIdx++;
  advTimer=setTimeout(rfRender, correct?800:1600);
}
function startMC(){ gQ=gamePool(10).map(it=>({id:"g:"+it.word, word:it.word, g:G[it.word]})); gIdx=0; gRight=0; show("play"); mcRender(); }
function mcRender(){ if(!document.getElementById("play").classList.contains("on")) return;
  const box=document.getElementById("promptBox"), opts=document.getElementById("opts"), fb=document.getElementById("fb");
  fb.textContent=""; fb.className="feedback"; opts.innerHTML="";
  if(gIdx>=gQ.length){ gameDailyFinish(); return; }
  const c=gQ[gIdx];
  box.innerHTML='<div class="hint">Welcher Artikel?</div>'+(IMGS[c.word]?'<img class="wordimg" src="'+IMGS[c.word]+'" alt="" loading="lazy">':'')+'<div class="word">'+c.word+'</div>';
  ["der","die","das"].forEach(a=>{ const b=document.createElement("button"); b.className="btn opt "+a; b.textContent=a; b.onclick=()=>mcAnswer(a,c); opts.appendChild(b); });
  document.getElementById("sessN").textContent=gIdx+"/"+gQ.length; document.getElementById("progBar").style.width=(100*gIdx/gQ.length)+"%"; setMascot("playMascot","idle");
}
function mcAnswer(a,c){
  const right=(a===c.g); const fb=document.getElementById("fb");
  if(right){
    [...document.querySelectorAll(".opt")].forEach(b=>{ b.disabled=true; if(b.textContent===c.g)b.classList.add("correct"); });
    gRight++; fb.textContent=PRAISE[Math.floor(Math.random()*PRAISE.length)]; fb.className="feedback ok"; beep(true); setMascot("playMascot","happy",true);
    srsApply(c.id,true); document.getElementById("pointsN").textContent=S.points; gIdx++;
    advTimer=setTimeout(mcRender, 800);
  } else {
    srsApply(c.id,false); document.getElementById("pointsN").textContent=S.points;   // Fehler zaehlt fuer SRS
    fb.innerHTML=GENTLE[Math.floor(Math.random()*GENTLE.length)]+' Tippe auf den richtigen Artikel: <b>'+c.g+'</b>'; fb.className="feedback bad"; beep(false); setMascot("playMascot","oops");
    [...document.querySelectorAll(".opt")].forEach(b=>{
      if(b.textContent===c.g){ b.classList.add("correct"); b.disabled=false; b.onclick=()=>mcRender(); }  // richtiger Artikel -> dieselbe Karte nochmal (gIdx bleibt)
      else { if(b.textContent===a)b.classList.add("wrong"); b.disabled=true; }
    });
  }
}
function startSort(){ gQ=gamePool(6).map(it=>({id:"g:"+it.word, word:it.word, g:G[it.word], done:false, col:null, right:false}));
  gRight=0; gPlaced=0; gSel=null; show("play"); sortRender(); }
function sortRender(){ if(!document.getElementById("play").classList.contains("on")) return;
  const box=document.getElementById("promptBox"), opts=document.getElementById("opts"), fb=document.getElementById("fb");
  fb.textContent=""; fb.className="feedback"; opts.innerHTML="";
  if(gPlaced>=gQ.length){ gameDailyFinish(); return; }
  let html='<div class="hint">Tippe ein Wort, dann die richtige Spalte.</div>';
  html+='<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0;min-height:46px;">';
  gQ.forEach((c,i)=>{ if(!c.done) html+='<button class="sortchip" data-i="'+i+'" style="border:2px solid #d7ddec;border-radius:12px;background:#fff;font-family:inherit;font-weight:800;font-size:clamp(16px,4.6vw,20px);padding:8px 14px;color:var(--ink);">'+c.word+'</button>'; });
  html+='</div><div style="display:flex;gap:6px;">';
  [['der','var(--der)'],['die','var(--die)'],['das','var(--das)']].forEach(function(p){ const a=p[0],col=p[1];
    let placed=gQ.filter(c=>c.done&&c.col===a).map(c=>'<div style="margin-top:5px;padding:4px 6px;border-radius:8px;background:'+(c.right?'var(--ok)':'var(--bad)')+';color:#fff;font-size:13px;font-weight:700;">'+c.word+'</div>').join('');
    html+='<div class="sortcol" data-a="'+a+'" style="flex:1;border:2px dashed '+col+';border-radius:12px;min-height:96px;padding:6px;text-align:center;"><div style="font-weight:800;color:'+col+';font-size:18px;">'+a+'</div>'+placed+'</div>'; });
  html+='</div>';
  box.innerHTML=html;
  box.querySelectorAll('.sortchip').forEach(ch=>ch.onclick=()=>{ gSel=+ch.getAttribute('data-i'); box.querySelectorAll('.sortchip').forEach(x=>{x.style.outline='';}); ch.style.outline='3px solid var(--der)'; ch.style.outlineOffset='1px'; });
  box.querySelectorAll('.sortcol').forEach(co=>co.onclick=()=>sortPlace(co.getAttribute('data-a')));
  document.getElementById("sessN").textContent=gPlaced+"/"+gQ.length; document.getElementById("progBar").style.width=(100*gPlaced/gQ.length)+"%"; setMascot("playMascot","idle");
}
function sortPlace(a){ if(gSel==null||!gQ[gSel]||gQ[gSel].done) return; const c=gQ[gSel]; c.done=true; c.col=a; c.right=(a===c.g); gPlaced++; if(c.right)gRight++;
  srsApply(c.id,c.right); beep(c.right); setMascot("playMascot",c.right?"happy":"oops",true); gSel=null; sortRender(); }
function gameDailyFinish(){ firstTry=gRight; sessionTotal=gQ.length; cleared=new Set(); for(let i=0;i<gRight;i++)cleared.add(i); finishSession(); }
function startStageTest(stage){   // Lehrerversion: 20 Karten NUR aus dieser Stufe, SRS egal
  queue=shuffle(ITEMS.filter(it=>it.stage===stage)).slice(0,20);
  if(!queue.length){ alert("Keine Karten in Stufe "+stage); return; }
  sessionTotal=queue.length; cleared=new Set(); missSess={}; firstTry=0; current=null; stufenTest=true; sessionDay=null;   // gemerkte Tagesrunde nicht ueberschreiben
  show("play"); nextCard();
}
let stufenTest=false;   // Lehrer-Stufentest: keine Tagesrunde, Serie und gemerkte Runde bleiben
function startDaily(){ if(!EXTRA_ROUNDS && S.lastDay===today()) return; startSession(); }   // immer die Hauptrunde (der/die/das): konsistent, mit Bildern, Sternen, aktiver Korrektur & SRS. Mini-Spiele entfernt (für Kinder zu wechselhaft/frustig)
function startSession(mode){
  const t=today(); rundeSetzen(); if(mode!=="hard") stapelSetzen();
  const R=S.resume;
  stufenTest=false;
  if(mode!=="hard" && R && R.day===t && R.ids && R.ids.length){   // abgebrochene Runde fortsetzen (auch mit Extrarunden: sonst liessen sich schwere Karten wegklicken)
    queue=R.ids.map(id=>byId[id]).filter(Boolean);
    if(queue.length){ sessionTotal=Math.max(R.total||0,queue.length); cleared=new Set(R.cl||[]); missSess=Object.assign({},R.miss||{}); firstTry=R.ft||0; current=null; sessionDay=t; show("play"); nextCard(); return; }
  }
  if(mode==="hard"){
    queue=ITEMS.filter(it=>S.cards[it.id]&&S.cards[it.id].miss>0).sort((a,b)=>S.cards[b.id].miss-S.cards[a.id].miss).slice(0,15);
    if(!queue.length) queue=shuffle(ITEMS.filter(it=>S.cards[it.id]&&it.stage<=S.unlocked)).slice(0,10);
  } else {
    for(const id in S.cards){ const c=S.cards[id]; if(isLeech(c) && c.box>2){ c.box=2; c.due=Math.min(c.due,t); } }   // Problemwoerter nicht in hohen Boxen schlummern lassen
    let due=ITEMS.filter(it=>S.cards[it.id] && S.cards[it.id].due<=t);
    shuffle(due);                                                              // Zufall nur als Tiebreak bei gleicher Faelligkeit
    due.sort((a,b)=>(S.cards[a.id].due-S.cards[b.id].due)||(S.cards[b.id].miss-S.cards[a.id].miss)); // am laengsten ueberfaellig zuerst, dann schwerste zuerst
    // neue Karten: max NEW_PER_DAY pro Kalendertag (auch bei mehrmaligem Spielen)
    const newToday=Object.keys(S.cards).filter(id=>S.cards[id].born===t).length;
    const allow=Math.max(0, Math.min(NEW_PER_SESSION, NEW_PER_DAY-newToday));  // pro Runde max NEW_PER_SESSION, pro Tag max NEW_PER_DAY
    let neu=[];
    if(CFG.allOpen){   // alles gleichzeitig: Themen gewichtet
    { const GROUPS_ALL=CFG.topicGroups, GW_ALL=CFG.topicWeights, STEP_OPEN=3;   // Themen und Gewichte kommen aus dem Steckbrief
      const START=startPhase(), da=st=>STAGES.some(x=>x.id===st)&&(!START||START.includes(st)||(FOCUS&&+FOCUS.stage===st));   // sanfter Start: erste Tage nur einige Themen (ein Lehrer-Schwerpunkt gilt trotzdem)
      const GROUPS=[], GW=[]; GROUPS_ALL.forEach((g,i)=>{ if(g.flat().some(da)){ GROUPS.push(g.map(t=>t.filter(da)).filter(t=>t.length)); GW.push(GW_ALL[i]); } });   // Themen in Stufen-Ebenen: Artikel, Plural, Praepositionen, Pronomen, Adjektive, Verben
      const orderStage=st=>{ const c=ITEMS.filter(it=>it.stage===st&&!S.cards[it.id]&&relNeuOk(it));
        if(FACH_ALLEIN||(CFG.fachDazu&&FACH.some(x=>x.th===st))) return c;   // Fachwortschatz: Reihenfolge der Datei (Bedeutung, Artikel, Mehrzahl je Wort)
        if(st===1){ const byG={der:[],die:[],das:[]}; c.sort((a,b)=>nounKey(a)-nounKey(b)).forEach(it=>byG[G[it.word]].push(it));   // haeufigste zuerst, Artikel ausgewogen
          const wk=weakGenus(); const ord= wk ? shuffle(["der","die","das"].filter(g=>g!==wk)).flatMap(g=>[wk,g]) : shuffle(["der","die","das"]); const p=[]; let x=0;   // schwaechster Artikel doppelt
          while(byG.der.length||byG.die.length||byG.das.length){ const g=ord[x%ord.length]; if(byG[g].length) p.push(byG[g].shift()); x++; } return p; }
        if(st===2) return c.sort((a,b)=>nounKey(a)-nounKey(b));
        if(st===15||st===16){ const vz=CFG.verbenZuerst||[], vk=it=>{ const i=vz.indexOf(it.word); return i>=0?i:1000+VBY[it.word].rank; }; return c.sort((a,b)=>vk(a)-vk(b)); }   // verbenZuerst im Steckbrief (Mia & Olivia, Mike 2026-11-13): Alltagsverben zuerst, sonst Haeufigkeit
        if(st===17||st===18) return c;   // Praesens/Modalverben: Reihenfolge der Datei = Haeufigkeit
        return shuffle(c); };
      const seenIn=st=>ITEMS.filter(it=>it.stage===st&&S.cards[it.id]).length, leftIn=st=>ITEMS.some(it=>it.stage===st&&!S.cards[it.id]&&relNeuOk(it));
      const ws=weakStage(STAGES.map(x=>x.id).filter(x=>x!==1));                     // schwaechste Stufe: ihr Thema bekommt mehr
      const w=GW.map((x,i)=>x+(ws&&GROUPS[i].flat().includes(+ws)?1:0)+(FOCUS&&GROUPS[i].flat().includes(+FOCUS.stage)?4:0));   // Lehrer-Schwerpunkt: deutlich mehr
      const lists=GROUPS.map(gr=>{ const open=[]; for(let i=0;i<gr.length;i++){ if(i===0||gr[i-1].every(st=>seenIn(st)>=STEP_OPEN||!leftIn(st))) open.push(...gr[i]); else break; }   // naechste Ebene, wenn jede Stufe davor STEP_OPEN Karten gesehen hat
        const per=shuffle(open.map(orderStage)); const out=[]; let k=0; while(per.some(p=>p.length)){ const p=per[k%per.length]; if(p.length) out.push(p.shift()); k++; } return out; });   // Stufen eines Themas reihum, Start jeden Tag zufaellig
      const seq=[]; for(let r=0;r<Math.max(...w);r++) GROUPS.forEach((g,i)=>{ if(w[i]>r) seq.push(i); });
      let si=Math.floor(Math.random()*seq.length), guard=0;
      while(neu.length<allow && lists.some(l=>l.length) && guard++<2000){ const l=lists[seq[si%seq.length]]; if(l.length) neu.push(l.shift()); si++; }
    }
    } else {   // Stufen nacheinander (Kyana)
    const perStage=Math.max(2,Math.ceil(allow/2));      // pro Stufe hoechstens so viele Kandidaten
    const poolMax=perStage*(S.unlocked+1);              // grosszuegig sammeln - die eigentliche Auswahl trifft das Mischen
    // schwere Woerter (dickes Woerterbuch) erst anfassen, wenn die Grundwoerter durch sind
    const easyFirst=arr=>{ const e=arr.filter(it=>!HARD.has(it.word)); return e.length?e:arr; };
    const takeFrom=(stage,k)=>{ let p;
      if(stage===1){ const byG={der:[],die:[],das:[]};   // Genus ausgewogen ziehen: ~1/3 der, 1/3 die, 1/3 das pro Runde
        ITEMS.filter(it=>it.stage===1&&!S.cards[it.id]&&!neu.includes(it)).sort((a,b)=>nounKey(a)-nounKey(b)).forEach(it=>byG[G[it.word]].push(it));   // je Artikel: haeufigste Woerter zuerst
        p=[]; const wk=weakGenus(); const ord= wk ? shuffle(["der","die","das"].filter(g=>g!==wk)).flatMap(g=>[wk,g]) : shuffle(["der","die","das"]); let x=0;   // schwaechster Artikel kommt doppelt so oft
        while(byG.der.length||byG.die.length||byG.das.length){ const g=ord[x%ord.length]; if(byG[g].length) p.push(byG[g].shift()); x++; }
      } else { const c=ITEMS.filter(it=>it.stage===stage&&!S.cards[it.id]&&!neu.includes(it)&&relNeuOk(it));
        p = stage===2 ? c.sort((a,b)=>nounKey(a)-nounKey(b)) : shuffle(c); }   // Mehrzahl: haeufigste zuerst
      let a=0; for(let i=0;i<p.length&&a<k&&neu.length<poolMax;i++){neu.push(p[i]);a++;}};
    let stagesNew=[]; for(let st=1;st<=S.unlocked;st++){ if(ITEMS.some(it=>it.stage===st&&!S.cards[it.id])) stagesNew.push(st); }
    const newest=stagesNew[stagesNew.length-1];
    if(newest&&newest>1) takeFrom(newest,2);
    for(let st=1; st<=S.unlocked; st++) takeFrom(st, perStage);   // aus JEDER freigeschalteten Stufe Kandidaten sammeln, Auswahl faellt beim Mischen
    // reihum nach Stufe mischen: bei wenig Platz (viele Wiederholungen) darf nicht immer dieselbe Stufe gewinnen
    { const grp={}; neu.forEach(it=>{(grp[it.stage]=grp[it.stage]||[]).push(it);});
      const s1=grp[1]||[]; const rest0=Object.keys(grp).filter(s=>s!=="1").sort((a,b)=>a-b);
      const ws=weakStage(rest0);                                   // schwaechste Stufe kommt doppelt so oft dran
      const pri=(FOCUS&&rest0.includes(String(FOCUS.stage)))?String(FOCUS.stage):ws;   // Lehrer-Schwerpunkt vor schwaechster Stufe
      const rest= (pri && rest0.length>1) ? rest0.filter(s=>s!==pri).flatMap(s=>[pri,s]) : rest0;
      const mix=[]; const ziel=neu.length; let ri=rest.length?Math.floor(Math.random()*rest.length):0;   // Start jeden Tag zufaellig, sonst bekommt bei wenig Platz immer dieselbe Stufe den Zuschlag
      while(mix.length<ziel){ let weiter=false;                       // abwechselnd Stufe 1 / eine der anderen -> Stufe 1 bekommt rund die Haelfte
        if(s1.length){ mix.push(s1.shift()); weiter=true; }
        if(mix.length>=ziel) break;
        for(let n=0;n<rest.length;n++){ const g=grp[rest[(ri+n)%rest.length]];
          if(g.length){ mix.push(g.shift()); ri=(ri+n+1)%rest.length; weiter=true; break; } }
        if(!weiter) break; }
      neu=mix; }
    }
    neu=neu.slice(0,allow);
    const MIN_NEW=Math.min(due.length<=MAX_SESSION*1.5?3:due.length<=MAX_SESSION*3?1:0, neu.length);   // dosiert: bei Rueckstau weniger Neues, bis die Wiederholungen aufgeholt sind                            // mindestens 3 neue Karten pro Runde - sonst fuellen Wiederholungen die Runde dauerhaft (Stillstand)
    const dueCapped=due.slice(0,MAX_SESSION-MIN_NEW);               // Wiederholungen zuerst (gut für unregelmäßiges Spielen)
    const room=Math.max(0,MAX_SESSION-dueCapped.length);
    queue=dueCapped.concat(neu.slice(0,room));                       // neue nur, wenn nach den Wiederholungen Platz bleibt
    if(FOCUS){ const FMIN=+FOCUS.min||FOCUS_MIN;   // Lehrer-Schwerpunkt: jede Runde mindestens FOCUS_MIN Karten des Themas (oder FOCUS.min), auch bei Rueckstau (sonst steuert er nur die wenigen neuen Karten; Mike 2026-10-11)
      const fs=+FOCUS.stage, inQ=new Set(queue.map(q=>q.id)), hat=queue.filter(q=>q.stage===fs).length;
      if(hat<FMIN && STAGES.some(x=>x.id===fs) && (CFG.allOpen||fs<=S.unlocked)){
        const frisch=ITEMS.filter(it=>it.stage===fs&&!S.cards[it.id]&&relNeuOk(it));
        if(fs===1||fs===2) frisch.sort((a,b)=>nounKey(a)-nounKey(b)); else shuffle(frisch);   // Nomen: haeufigste zuerst
        const bald=ITEMS.filter(it=>it.stage===fs&&S.cards[it.id]&&!inQ.has(it.id)).sort((a,b)=>S.cards[a.id].due-S.cards[b.id].due);   // ist das Thema durch: bald faellige als Extra-Uebung
        const dazu=frisch.concat(bald).slice(0,FMIN-hat);
        let frei=Math.max(0,MAX_SESSION-queue.length);
        for(let i=queue.length-1;i>=0&&frei<dazu.length;i--) if(queue[i].stage!==fs){ queue.splice(i,1); frei++; }   // Platz: hinten stehen die am wenigsten dringenden, sie kommen beim naechsten Mal
        queue=queue.concat(dazu.slice(0,frei));
      }
      const FNEU=+FOCUS.neu||0;   // Schwerpunkt mit neu: so viele NEUE Karten des Themas pro Tag, auch wenn faellige Wiederholungen die FMIN-Plaetze schon fuellen (Mike 2026-12-09, Kyana Relativsaetze)
      if(FNEU && STAGES.some(x=>x.id===fs) && (CFG.allOpen||fs<=S.unlocked)){
        const inQ2=new Set(queue.map(q=>q.id)), schon=Object.keys(S.cards).filter(id=>S.cards[id].born===t&&byId[id]&&byId[id].stage===fs).length+queue.filter(q=>q.stage===fs&&!S.cards[q.id]).length;
        const fr=shuffle(ITEMS.filter(it=>it.stage===fs&&!S.cards[it.id]&&!inQ2.has(it.id)&&relNeuOk(it))).slice(0,Math.max(0,FNEU-schon));
        let frei=Math.max(0,MAX_SESSION-queue.length);
        for(let i=queue.length-1;i>=0&&frei<fr.length;i--) if(queue[i].stage!==fs){ queue.splice(i,1); frei++; }   // Platz wie oben: die am wenigsten dringenden Karten anderer Themen kommen beim naechsten Mal
        queue=queue.concat(fr.slice(0,frei));
      }
    }
    if(queue.length<TARGET_SESSION){                                 // immer auf ~TARGET auffuellen: noch-nicht-faellige Karten als Extra-Wiederholung, bald faellige zuerst
      const inQ=new Set(queue.map(q=>q.id));
      const extra=ITEMS.filter(it=>S.cards[it.id]&&it.stage<=S.unlocked&&!inQ.has(it.id))
                       .sort((a,b)=>S.cards[a.id].due-S.cards[b.id].due);
      queue=queue.concat(extra.slice(0,TARGET_SESSION-queue.length));
    }
    if(queue.length===0) queue=shuffle(ITEMS.filter(it=>S.cards[it.id]&&it.stage<=S.unlocked)).slice(0,10);
  }
  shuffle(queue);
  sessionTotal=queue.length; cleared=new Set(); missSess={}; firstTry=0; current=null;
  sessionDay=t; if(mode!=="hard"){ S.resume={day:t, ids:queue.map(q=>q.id), total:queue.length}; save(); }   // Rest der Tagesrunde merken
  show("play"); nextCard();
}
function fehlerLayout(kompakt){ const w=document.querySelector(".promptwrap"), b=document.getElementById("promptBox"); if(!w||!b) return;   // Mike 2026-12-18: nichts klebt unten. Steckbrief "oben" (Liam, Joyce): Karte und Antworten direkt darunter, oben ausgerichtet; Fehlerjagd (alle Gruppen) zusaetzlich kompakter Hinweis
  const oben=!!(CFG.oben||kompakt);
  w.style.flex=oben?"none":""; w.style.justifyContent=oben?"flex-start":""; w.style.overflowY=oben?"visible":""; w.style.marginTop=oben?"10px":"";
  b.style.padding=kompakt?"12px 16px":""; b.style.marginBottom=oben?"6px":"";
  const f=document.getElementById("fb"); if(f){ f.style.minHeight=kompakt?"0":""; f.style.margin=kompakt?"0":""; } if(kompakt) b.style.marginBottom="12px"; }
function nextCard(){
  fehlerLayout(false);
  if(queue.length===0){ finishSession(); return; }
  current=queue[0];
  if(CFG.intros && INTRO[current.stage] && !(S.seenIntro&&S.seenIntro[current.stage])
     && !Object.keys(S.cards).some(id=>byId[id]&&byId[id].stage===current.stage)){ showIntro(current.stage); return; }
  if(CFG.intros && relAkk(current) && INTRO["27a"] && !(S.seenIntro&&S.seenIntro["27a"]) && !Object.keys(S.cards).some(id=>byId[id]&&relAkk(byId[id]))){ showIntro("27a"); return; }   // Relativsaetze: neu mit den   // nur bei einem Thema, das noch nie geuebt wurde
  renderCurrent();
}
function showIntro(stage){
  const box=document.getElementById("promptBox"), opts=document.getElementById("opts"), fb=document.getElementById("fb");
  fb.textContent=""; fb.className="feedback"; opts.innerHTML="";
  box.innerHTML='<div class="hint">Neu: '+(stage==="27a"?stageName(27)+" mit den":stageName(stage))+'</div><div class="intro">'+INTRO[stage]+'</div>';
  { const rem=new Set(queue.map(q=>q.id)).size, done=Math.max(0,sessionTotal-rem); document.getElementById("sessN").textContent=done+"/"+sessionTotal; document.getElementById("progBar").style.width=(sessionTotal?100*done/sessionTotal:0)+"%"; }
  const b=document.createElement("button"); b.className="btn big"; b.textContent="Verstanden, los!";
  b.onclick=()=>{ S.seenIntro=S.seenIntro||{}; S.seenIntro[stage]=1; save(); renderCurrent(); };
  opts.appendChild(b);
}
const PRE={};   // schon vorgeladene Fotos
function preloadNext(){ try{ queue.slice(1,3).forEach(q=>{ const u=IMGS[q.word]||IMGS[q.w]; if(u&&!PRE[u]){ PRE[u]=1; const im=new Image(); im.src=u; } }); }catch(e){} }   // naechste Karten: Foto sofort da, auch bei schwachem Netz
function renderCurrent(){
  shownAt=Date.now(); answeredAt=0;
  const it=current, d=nameSwap(cardData(it),it); curD=d; helpUsed=false;
  const box=document.getElementById("promptBox"), opts=document.getElementById("opts"), fb=document.getElementById("fb");
  fehlerLayout(false); fb.textContent=""; fb.className="feedback"; opts.innerHTML=""; box.innerHTML=d.prompt; preloadNext();
  const bx=(S.cards[it.id]&&S.cards[it.id].box)||0;
  const recall=bx>=3;                                       // sicheres Wort -> Abruf statt Ankreuzen
  // Tipps (scaffold) ausgeblendet: keine Vorab-Hinweise mehr
  if(it.kind==="fehler"){ renderFehler(d,it,recall); }    // Fehlerjagd (Lois): Wort antippen, dann verbessern
  else if(recall && it.kind==="genus"){                          // Stufe 1: Artikel selbst tippen
    const row=document.createElement("div"); row.style.cssText="display:flex; gap:8px; justify-content:center; align-items:center; flex-wrap:wrap;";
    const inp=document.createElement("input"); inp.type="text"; inp.maxLength=5; inp.placeholder="der / die / das"; inp.setAttribute("autocapitalize","off"); inp.setAttribute("autocomplete","off");
    inp.style.cssText="border:2px solid var(--der); border-radius:14px; padding:12px; font-family:inherit; font-size:22px; text-align:center; width:190px;";
    const b=document.createElement("button"); b.className="ctlbtn weiter"; b.style.padding="12px 18px"; b.textContent="Prüfen";
    const go=()=>{ const v=inp.value.trim().toLowerCase().split(/\s+/)[0]; if(!v) return; letzteEingabe=inp.value.trim(); finishRecall(v===d.correct||(d.auch||[]).includes(v), d, it); };
    b.onclick=go; inp.addEventListener("keydown",e=>{ if(e.key==="Enter") go(); });
    row.appendChild(inp); row.appendChild(b); opts.appendChild(row);
    setTimeout(()=>{ try{inp.focus();}catch(e){} },60);
  } else if(recall && d.tiles && CFG.typedRecall){                          // sichere Satzbau-Karte: Satz aus Kaertchen bauen
    if(it.kind==="order") box.innerHTML='<div class="hint">Bau den Satz: tippe die Teile in der richtigen Reihenfolge.'+(d.tiles.extra?' Nicht alle Teile passen.':'')+'</div>';
    if(d.tiles.hint) box.innerHTML='<div class="hint">'+d.tiles.hint+'</div>';
    const T=d.tiles.tiles.concat(d.tiles.extra||[]), N=d.tiles.tiles.length, built=[], pool=shuffle(T.map((x,i)=>i)); if(pool.every((x,i)=>x===i)) pool.reverse();
    const line=document.createElement("div"); line.style.cssText="font-size:clamp(18px,5vw,24px); font-weight:700; text-align:center; min-height:44px; margin:0 0 10px;";
    const chips=document.createElement("div"); chips.style.cssText="display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin-bottom:10px;";
    const b=document.createElement("button"); b.className="ctlbtn weiter"; b.textContent="Prüfen"; b.style.display="none";
    const draw=()=>{ line.textContent=[d.tiles.fixed].concat(built.map(i=>T[i])).join(" ")+(built.length===N?d.tiles.punct:" …");
      chips.innerHTML=""; pool.forEach(i=>{ const c=document.createElement("button"); c.className="ctlbtn"; c.textContent=T[i]; c.style.fontSize="18px"; c.disabled=built.includes(i); c.style.opacity=c.disabled?"0.3":"1";
        c.onclick=()=>{ if(!built.includes(i)){ built.push(i); draw(); } }; chips.appendChild(c); });
      b.style.display=built.length===N?"":"none"; };
    const back=document.createElement("button"); back.className="ctlbtn"; back.textContent="⌫"; back.onclick=()=>{ built.pop(); draw(); };
    b.onclick=()=>{ const s=[d.tiles.fixed].concat(built.map(i=>T[i])).join(" ")+d.tiles.punct; if(d.satz) letzteEingabe=s; finishRecall(d.satz?s===d.satz:satzOk(d,s), d, it); };
    const row=document.createElement("div"); row.style.cssText="display:flex; gap:8px; justify-content:center;"; row.appendChild(back); row.appendChild(b);
    opts.appendChild(line); opts.appendChild(chips); opts.appendChild(row); draw();
  } else if(recall && d.typed && CFG.typedRecall){                             // sichere Karte: selbst schreiben (Plural, Perfekt, Praeteritum)
    const row=document.createElement("div"); row.style.cssText="display:flex; gap:8px; justify-content:center; align-items:center; flex-wrap:wrap;";
    const inp=document.createElement("input"); inp.type="text"; inp.placeholder=d.typedHint||"Antwort"; ["autocapitalize","autocomplete","autocorrect"].forEach(a=>inp.setAttribute(a,"off")); inp.setAttribute("spellcheck","false");
    inp.style.cssText="border:2px solid var(--der); border-radius:14px; padding:12px; font-family:inherit; font-size:20px; text-align:center; width:min(100%,300px);";
    const b=document.createElement("button"); b.className="ctlbtn weiter"; b.style.padding="12px 18px"; b.textContent="Prüfen";
    const go=()=>{ if(!inp.value.trim()) return; letzteEingabe=inp.value.trim(); finishRecall(typedOk(d,inp.value), d, it); };   /* keine Tippfehler-Toleranz (Mike 2026-09-27): exakt wie die Loesung */
    b.onclick=go; inp.addEventListener("keydown",e=>{ if(e.key==="Enter") go(); });
    const um=document.createElement("div"); um.style.cssText="display:flex; gap:6px; justify-content:center; width:100%; margin-top:8px;";
    ["ä","ö","ü","ß"].forEach(ch=>{ const k=document.createElement("button"); k.className="ctlbtn"; k.textContent=ch;
      k.onclick=()=>{ const a=inp.selectionStart!=null?inp.selectionStart:inp.value.length, z=inp.selectionEnd!=null?inp.selectionEnd:a; inp.value=inp.value.slice(0,a)+ch+inp.value.slice(z); inp.focus(); try{inp.setSelectionRange(a+1,a+1);}catch(e){} }; um.appendChild(k); });
    row.appendChild(inp); row.appendChild(b); opts.appendChild(row); opts.appendChild(um);
    setTimeout(()=>{ try{inp.focus();}catch(e){} },60);
  } else {                                                  // alle anderen: immer echte Auswahl (Selbst-Check abgeschafft - war eine Hintertuer)
    d.options.forEach(o=>{ const b=document.createElement("button");
      b.className="btn opt"+(it.kind==="genus"&&["der","die","das"].includes(o)?" "+o:"")   /* Artikelfarben nur bei Artikel-Karten; bei Relativpronomen/Dativ ist "der" oft weiblich */;
      b.textContent=o; b.onclick=()=>{ if(!b.dataset.frei) return; answer(b,o,d,it); }; b.style.opacity=".4"; opts.appendChild(b); });
    const warte=rateSperre>0?3000:1000, token=++karteNr; if(rateSperre>0) rateSperre--;   // Knoepfe erst nach 1 s (nach schnellem Fehler 3 s): kein blindes Durchtippen (Mike 2026-09-29)
    setTimeout(()=>{ if(token!==karteNr) return; [...opts.querySelectorAll(".opt")].forEach(b=>{ b.dataset.frei="1"; b.style.opacity=""; }); freiAb=Date.now(); shownAt=Date.now(); }, warte);
  }
  const rem=new Set(queue.map(q=>q.id)).size, done=Math.max(0,sessionTotal-rem);
  document.getElementById("sessN").textContent=done+"/"+sessionTotal;
  document.getElementById("progBar").style.width=(100*done/sessionTotal)+"%";
  setMascot("playMascot","idle");
}
let rateSperre=0, karteNr=0, freiAb=0;   // Raten bremsen: schnell + falsch -> naechste 3 Karten 3 s warten
// Fehlerjagd (Lois 2026-12-15): Schritt 1 Woerter als Knoepfe plus "Der Satz ist richtig"; Schritt 2 Korrektur auswaehlen (ab Box 3 tippen)
function renderFehler(d,it,recall){ const opts=document.getElementById("opts"), F=d.fehler, token=++karteNr; let frei=false;
  fehlerLayout(true);   // Mike 2026-12-18: alles oben (Hinweis, Satz, "Der Satz ist richtig"), kein Leerraum in der Mitte
  const line=document.createElement("div"); line.style.cssText="display:flex; flex-wrap:wrap; gap:8px 8px; justify-content:center; margin:0; background:#fff; border-radius:22px; padding:18px 14px; box-shadow:0 4px 16px rgba(31,42,68,.08);";
  const chips=F.words.map((w,i)=>{ const c=document.createElement("button"); c.className="ctlbtn"; c.textContent=w; c.style.cssText="font-size:clamp(19px,5.4vw,24px); font-weight:700; padding:10px 13px; opacity:.4;";
    c.onclick=()=>pick(i); line.appendChild(c); return c; });
  const ok=document.createElement("button"); ok.className="btn opt"; ok.textContent=FEHLER_OK; ok.style.opacity=".4"; ok.onclick=()=>pick(-1);
  opts.appendChild(line); opts.appendChild(ok);
  const warte=rateSperre>0?3000:1000; if(rateSperre>0) rateSperre--;
  setTimeout(()=>{ if(token!==karteNr) return; frei=true; chips.concat([ok]).forEach(b=>b.style.opacity=""); freiAb=Date.now(); shownAt=Date.now(); }, warte);
  function pick(i){ if(!frei) return; frei=false; if(!answeredAt) answeredAt=Date.now();
    if(i!==F.bad){ if(freiAb&&Date.now()-freiAb<1500) rateSperre=3; letzteEingabe="";
      const was=i<0?"Der Satz hat einen Fehler. ":"Du hast „"+esc(F.words[i])+"“ angetippt, das Wort ist richtig. ";
      finishRecall(false, Object.assign({},d,{explain:was+(d.explain||"")}), it); return; }
    if(i<0){ zeige(); finishRecall(true,d,it); return; }
    chips[i].style.textDecoration="line-through"; chips[i].style.color="#c0392b"; chips.forEach(c=>c.disabled=true); ok.remove();
    const q=document.createElement("div"); q.className="hint"; q.style.marginBottom="10px"; q.textContent="Gefunden. Wie heißt das Wort richtig?"; opts.appendChild(q);
    if(recall&&CFG.typedRecall){ const row=document.createElement("div"); row.style.cssText="display:flex; gap:8px; justify-content:center; align-items:center; flex-wrap:wrap;";
      const inp=document.createElement("input"); inp.type="text"; inp.placeholder=d.typedHint||"Antwort"; ["autocapitalize","autocomplete","autocorrect"].forEach(a=>inp.setAttribute(a,"off")); inp.setAttribute("spellcheck","false");
      inp.style.cssText="border:2px solid var(--der); border-radius:14px; padding:12px; font-family:inherit; font-size:20px; text-align:center; width:min(100%,300px);";
      const b=document.createElement("button"); b.className="ctlbtn weiter"; b.style.padding="12px 18px"; b.textContent="Prüfen";
      const go=()=>{ if(!inp.value.trim()) return; letzteEingabe=inp.value.trim(); const r=typedOk(d,inp.value); if(r) zeige(); finishRecall(r, d, it); };
      b.onclick=go; inp.addEventListener("keydown",e=>{ if(e.key==="Enter") go(); });
      const um=document.createElement("div"); um.style.cssText="display:flex; gap:6px; justify-content:center; width:100%; margin-top:8px;";
      ["ä","ö","ü","ß"].forEach(ch=>{ const k=document.createElement("button"); k.className="ctlbtn"; k.textContent=ch;
        k.onclick=()=>{ const a=inp.selectionStart!=null?inp.selectionStart:inp.value.length, z=inp.selectionEnd!=null?inp.selectionEnd:a; inp.value=inp.value.slice(0,a)+ch+inp.value.slice(z); inp.focus(); try{inp.setSelectionRange(a+1,a+1);}catch(e){} }; um.appendChild(k); });
      row.appendChild(inp); row.appendChild(b); opts.appendChild(row); opts.appendChild(um); setTimeout(()=>{ try{inp.focus();}catch(e){} },60); }
    else d.options.forEach(o=>{ const b=document.createElement("button"); b.className="btn opt"; b.textContent=o;
      b.onclick=()=>{ letzteEingabe=""; const r=o===d.correct||(d.auch||[]).includes(o); if(r) zeige(); finishRecall(r, d, it); }; opts.appendChild(b); }); }
  function zeige(){ document.getElementById("promptBox").innerHTML='<div class="sentence">'+esc(d.satz)+'</div>'; } }
function answer(btn,chosen,d,it){
  if(!answeredAt) answeredAt=Date.now();
  const fb=document.getElementById("fb");
  const right=chosen===d.correct||(d.auch||[]).includes(chosen);   // auch: zweite richtige Antwort (Bonbon: der/das)
  if(d.blankFill) fillBlanks(d);
  pending={d,it,right}; say(d.speak);                    // richtige Loesung vorlesen
  if(right){
    [...document.querySelectorAll(".opt")].forEach(b=>b.disabled=true);
    btn.classList.add("correct"); fb.textContent=PRAISE[Math.floor(Math.random()*PRAISE.length)]; fb.className="feedback ok"; beep(true); setMascot("playMascot","happy",true);
    fb.insertAdjacentHTML("beforeend", zhHtml(it,d));
    const ctl=document.createElement("div"); ctl.className="ctl";
    const nb=document.createElement("button"); nb.className="ctlbtn weiter"; nb.textContent="Weiter ›"; nb.onclick=commitNext; ctl.appendChild(nb);
    fb.appendChild(ctl);
    if(CFG.autoWeiter!==false) advTimer=setTimeout(commitNext, CFG.weiterMs||1000);   // autoWeiter:false (Elinor, Mike 2026-10-25): auch bei richtig erst per Weiter-Knopf, damit die englische Bedeutung in Ruhe lesbar ist
  } else {
    // aktive Korrektur: falsch Angetipptes sperren, den richtigen markieren – erst der bewusste Tipp darauf führt weiter (kein Auto-Sprung, kein Wegklicken)
    btn.classList.add("wrong");
    const geraten=freiAb&&Date.now()-freiAb<1500; if(geraten) rateSperre=3;
    fb.innerHTML=(CFG.geratenNach!=null?GENTLE[Math.floor(Math.random()*GENTLE.length)]+(geraten&&CFG.geratenNach?" "+CFG.geratenNach:""):(geraten?(CFG.mascot?"Hoppla, zu schnell geraten! Schau genau hin. ":"Zu schnell geraten? Lies die Karte in Ruhe. "):"")+GENTLE[Math.floor(Math.random()*GENTLE.length)])   /* geratenNach: Lois, erst das Urteil, dann der Hinweis (2026-12-15) */+" Tippe auf die richtige Lösung: <b>"+d.correct+"</b>"+(d.auch?" (auch: "+d.auch.join(", ")+")":"")+'<span class="why">'+d.explain+'</span>'; fb.className="feedback bad"; beep(false); setMascot("playMascot","oops");
    fb.insertAdjacentHTML("beforeend", zhHtml(it,d));
    [...document.querySelectorAll(".opt")].forEach(b=>{
      if(b.textContent===d.correct||(d.auch||[]).includes(b.textContent)){ b.classList.add("correct"); b.disabled=false; b.onclick=commitNext; }
      else { b.disabled=true; }
    });
  }
}
let letzteEingabe="";   // getippte Antwort, wird bei Fehler angezeigt
function finishRecall(right,d,it){ if(!answeredAt) answeredAt=Date.now();                          // Tipp-Modus: Ergebnis + Weiter (wie answer, aber ohne Knopf-Markierung)
  const fb=document.getElementById("fb"); document.getElementById("opts").innerHTML=""; if(d.blankFill) fillBlanks(d);
  if(right){ fb.textContent=PRAISE[Math.floor(Math.random()*PRAISE.length)]; fb.className="feedback ok"; beep(true); setMascot("playMascot","happy",true); }
  else { fb.innerHTML=GENTLE[Math.floor(Math.random()*GENTLE.length)]+" Richtig ist: "+((d.tiles||d.fehler)&&d.satz?"„"+esc(d.satz)+"“":d.correct)+(d.auch?" (auch: "+d.auch.join(", ")+")":"")+(letzteEingabe?'<span class="why">Du hast geschrieben: „'+esc(letzteEingabe)+'“</span>':'')+'<span class="why">'+d.explain+'</span>'; fb.className="feedback bad"; beep(false); setMascot("playMascot","oops"); }
  pending={d,it,right}; say(d.speak); fb.insertAdjacentHTML("beforeend", zhHtml(it,d)); letzteEingabe="";
  const ctl=document.createElement("div"); ctl.className="ctl";
  const nb=document.createElement("button"); nb.className="ctlbtn weiter"; nb.textContent="Weiter ›"; nb.onclick=commitNext; ctl.appendChild(nb);
  fb.appendChild(ctl);
  if(right&&CFG.autoWeiter!==false) advTimer=setTimeout(commitNext, CFG.weiterMs||1000);   // falsch: in Ruhe lesen, weiter erst per Knopf (wie bei den Auswahlkarten)
}
function commitNext(){
  if(!pending) return; const {d,it,right}=pending; pending=null;
  if(advTimer){clearTimeout(advTimer);advTimer=null;}
  const card=S.cards[it.id]||{box:0,due:today(),miss:0,born:today()};
  if(it.stage===27&&CFG.relativPlan){ S.relTage=S.relTage||{}; S.relTage[today()]=1; }   // Relativsaetze Kyana: Uebungstage mit diesem Thema (schalten Akkusativ und Kaertchen frei)
  const firstAttempt=!missSess[it.id];
  if(firstAttempt){ S.stats=S.stats||{attempts:0,firstRight:0}; S.stats.attempts++; if(right) S.stats.firstRight++; }  // Genauigkeit erster Versuch
  { S.log=S.log||[]; let L=S.log[S.log.length-1];                // Uebungstagebuch: pro Tag Karten, Treffer im 1. Versuch, falsche Karten, erste/letzte Antwort
    if(!L||L.d!==today()){ L={d:today(),n:0,ok:0,f:[],a:Date.now(),b:Date.now()}; S.log.push(L); if(S.log.length>120) S.log.shift(); }
    if(firstAttempt){ L.n++; if(right) L.ok++; } L.f=L.f||[]; if(!right && L.f.indexOf(it.id)<0) L.f.push(it.id); L.b=Date.now();
    if(firstAttempt){ L.rt=(L.rt||0)+Math.min(60000,Math.max(0,(answeredAt||Date.now())-shownAt)); L.rn=(L.rn||0)+1; } }   // Antwortzeiten zum Kalibrieren
  const early=!!S.cards[it.id] && card.due>today() && !((card.box||0)>=SICHER_BOX && today()-(card.last!=null?card.last:today())>=Math.ceil((card.iv||1)/2));   // noch nicht faellig (Extrarunde, Auffuellen): zaehlt nicht als Wiederholung, sonst waere heute Gelerntes nach ein paar Extrarunden "sicher"
  if(right){
    if(firstAttempt && early){ firstTry++; S.points++; }   // Stern ja, Box und Abstand bleiben
    else if(firstAttempt){                                  // erster Versuch richtig: Box hoch, Stern fürs Können
      firstTry++; S.points++;
      card.ok=(card.ok||0)+1;                               // Treffer in Folge (fuer Problemwoerter)
      const grade=gradeFor(it,card), cap=isLeech(card)?2:MAX_BOX;                          // Problemwort bleibt in Box 2, bis es LEECH_OK-mal in Folge sitzt
      card.box=Math.min((card.box||0)+1,cap);
      if(!isLeech(card)) card.miss=Math.max(0,(card.miss||0)-1);   // Fehler altern (Problemwort erst, wenn es LEECH_OK-mal in Folge sitzt)
      planCard(card,grade,today());                          // eigener Abstand je Karte, Bewertung aus Antwort + Zeit
    } else {
      card.due=today()+1;                                   // war diese Runde mal falsch: morgen kurz bestätigen, Box bleibt
    }
    cleared.add(it.id); queue.shift();
  } else {
    if(!missSess[it.id]) lapseCard(card,today());           // vergessen: Leichtigkeit sinkt, Abstand schrumpft
    card.box=(!isLeech(card)&&(card.box||0)>=SICHER_BOX)?card.box-2:1; card.ok=0;   // sichere Karte vergessen: 2 Stufen zurueck (wie Anki), sonst von vorn drillen
    card.due=today(); card.miss=(card.miss||0)+1;
    if(it.kind==="case"&&d.w){ const gi=byId["g:"+d.w]; if(gi&&S.cards[gi.id]){ S.cards[gi.id].box=1; S.cards[gi.id].due=today(); } } // Genus auffrischen
    missSess[it.id]=(missSess[it.id]||0)+1;
    queue.shift();
    queue.splice(Math.min(3,queue.length),0,it);   // ~3 Positionen später wieder einschieben (bei wenig Rest ans Ende), IMMER – die Karte muss in dieser Session noch 1x richtig sein, sonst endet die Session nicht
  }
  playedHere=true; if(S.resume && S.resume.day===sessionDay){ S.resume.ids=queue.map(q=>q.id); S.resume.miss=Object.assign({},missSess); S.resume.ft=firstTry; S.resume.cl=[...cleared]; }
  S.cards[it.id]=card; save();
  document.getElementById("pointsN").textContent=S.points;
  nextCard();
}
function undoPending(){ if(!pending) return; pending=null; if(advTimer){clearTimeout(advTimer);advTimer=null;} renderCurrent(); } // nichts verbucht, gleiche Karte nochmal
let sessionDay=null;   // Tag, an dem die Runde begann (Runde ueber Mitternacht nimmt dem naechsten Tag nicht die Runde weg)
function finishSession(){
  const t=sessionDay!=null&&sessionDay<=today()?sessionDay:today(); sessionDay=null; const prevStreak=S.streak||0;
  if(!stufenTest){ if(S.lastDay!==t){ S.streak=(S.streak||0)+1; }            // ein neuer Übungstag, wächst immer, kein Zurücksetzen
    if(t===today()){ tamaFrisch=true; tamaAlt=true; }   // Bobby isst beim naechsten Blick auf die Startseite, mit frisch geladenen Daten der anderen
    S.lastDay=t; S.best=S.streak; S.resume=null; S.fertig=[...new Set((S.fertig||[]).filter(d=>d>t-14).concat([t]))];
    const fz={}; Object.entries(S.fertigZeit||{}).forEach(([d,z])=>{ if(+d>t-14) fz[d]=z; }); if(!fz[t]) fz[t]=Date.now(); S.fertigZeit=fz; }   // wer zuerst uebt, bringt das Fruehstueck
  stufenTest=false;
  S.medals=S.medals||[]; let medalNew=null;
  MILESTONES.forEach(m=>{ if(S.streak>=m && S.medals.indexOf(m)<0){ S.medals.push(m); medalNew=m; } });
  S.wordMedals=S.wordMedals||[]; let wordMedalNew=null;                    // lernbasierte Abzeichen
  const masteredCount=Object.keys(S.cards).filter(id=>S.cards[id].box>=SICHER_BOX).length;
  WORD_MILESTONES.forEach(m=>{ if(masteredCount>=m && S.wordMedals.indexOf(m)<0){ S.wordMedals.push(m); wordMedalNew=m; } });
  const grew = S.streak>prevStreak;
  const perfect = sessionTotal>0 && firstTry>=sessionTotal;
  const acc = sessionTotal? firstTry/sessionTotal : 1;          // Sterne nach Treffern beim ersten Versuch
  const stars = acc>=0.9?3:acc>=0.6?2:1;
  const u=checkUnlock(); save();
  document.getElementById("doneStars").textContent="★".repeat(stars)+"☆".repeat(3-stars);
  const df=document.getElementById("doneFlame"); if(df) df.innerHTML=FLAME;
  document.getElementById("doneStreak").textContent=S.streak;
  const dl=document.getElementById("doneStreakLabel"); if(dl) dl.textContent=(S.streak===1?"Übungstag":"Übungstage");
  const offen=sessionTotal-cleared.size;
  document.getElementById("doneMsg").textContent="Du hast "+sessionTotal+" "+CFG.cardWord+" geübt, "+firstTry+" auf Anhieb richtig."+(offen>0?" Ein paar üben wir morgen weiter.":"");
  const ub=document.getElementById("unlockBox"); ub.innerHTML="";
  if(grew) ub.innerHTML+='<div class="unlock" style="background:linear-gradient(135deg,#FFF1D6,#FFE0A8);border-color:var(--gold);color:#8a5a10;">'+S.streak+'. Übungstag geschafft, weiter so!</div>';
  if(perfect) ub.innerHTML+='<div class="unlock perfect">Perfekte Runde! Alles auf Anhieb richtig.</div>';
  if(CFG.partner){ ub.innerHTML+='<div class="unlock">Mjam! Du hast Bobby heute gefüttert.</div>'; }
  else if(CFG.wochenZiel){ const n=dieseWoche(uebTage()).length; ub.innerHTML+='<div class="unlock">Du hast diese Woche '+n+(n===1?' Tag':' Tage')+' geübt.</div>'; }
  if(medalNew!=null) ub.innerHTML+='<div class="unlock medalbox">'+medalSvg(medalNew)+' '+medalNew+' Übungstage, neues Abzeichen!</div>';
  if(wordMedalNew!=null) ub.innerHTML+='<div class="unlock medalbox" style="background:linear-gradient(135deg,#E2F7F2,#C3EFE6);border-color:#2BA89A;color:#0d6b5e;">'+medalSvg(wordMedalNew,"teal")+' '+wordMedalNew+' Wörter gemeistert!</div>';
  if(u){const st=STAGES.find(x=>x.id===u)||{name:""}; ub.innerHTML+='<div class="unlock">Neu frei: Stufe '+u+', '+st.name+'!</div>';}
  if(CFG.critters){
  const gotNow=crittersGot(S.points||0), gotBefore=(S.crittersSeen==null?crittersGot(0):S.crittersSeen);
  if(gotNow>gotBefore){ for(let i=gotBefore;i<gotNow && i<ANIMALS.length;i++){
    ub.innerHTML+='<div class="unlock" style="background:linear-gradient(135deg,#EAF7E9,#CDEEC9);border-color:#4CAF50;color:#2e7d32;"><span style="font-size:26px;vertical-align:middle;">'+ANIMALS[i]+'</span> Neues Tier gesammelt!</div>'; } }
  S.crittersSeen=gotNow;
  }
  show("done");
  setMascot("doneMascot","cheer",true);
  confetti((stars>=3?75:stars>=2?45:25)+((perfect||medalNew!=null||wordMedalNew!=null||u)?20:0));
  syncPush();   // Kurz-Stand in die Rangliste hochladen
  cloudSave();  // vollen Lernstand online sichern (Backup + Sync)
}

// ================= UI =================
function show(id){["welcome","home","play","done","data"].forEach(s=>document.getElementById(s).classList.toggle("on",s===id));
  if(id==="home")renderHome(); if(id==="data")renderData(); if(id==="welcome")setMascot("welMascot","happy");}
function renderHome(){
  rundeSetzen(); stapelSetzen();
  document.getElementById("streakN").textContent=S.streak;
  document.getElementById("pointsN").textContent=S.points;
  document.getElementById("streakFlame").innerHTML=FLAME;
  document.getElementById("streakHero").classList.toggle("hot", S.streak>0);
  document.getElementById("streakLabel").textContent=(S.streak===1?"Übungstag":"Übungstage");
  const nextM=MILESTONES.find(m=>m>S.streak), rest=nextM?nextM-S.streak:0;
  document.getElementById("streakSub").textContent = S.streak===0
    ? "Heute starten und den ersten Übungstag holen."
    : (nextM ? ("Noch "+rest+" bis zum "+nextM+"-Übungstage-Abzeichen.") : ("Schon "+S.streak+" Übungstage, super!"));
  const meds=(S.medals||[]).slice().sort((a,b)=>a-b);
  const wmeds=(S.wordMedals||[]).slice().sort((a,b)=>a-b);
  document.getElementById("medalRow").innerHTML = meds.map(m=>'<span class="med">'+medalSvg(m)+'</span>').join("")+wmeds.map(m=>'<span class="med">'+medalSvg(m,"teal")+'</span>').join("");
  const cr=document.getElementById("critterRow");
  const gotN=crittersGot(S.points||0);
  if(cr){ cr.innerHTML=ANIMALS.map((em,i)=>{ const has=i<gotN;
    return '<span class="'+(has?"got":"locked")+'" title="'+STAR_GOALS[i]+' Sterne">'+em+'</span>'; }).join(""); }
  const cn=document.getElementById("critterNext");
  if(cn){ if(gotN<ANIMALS.length){ const need=STAR_GOALS[gotN]-(S.points||0); cn.textContent="Noch "+need+" ⭐ bis "+ANIMALS[gotN]; }
    else cn.textContent="Alle Tiere gesammelt! 🎉"; }
  setMascot("homeMascot", S.streak>0?"happy":"idle");
  tamaZeigen();
  { const gname=zeigName((S.playerName||"").trim()); const hg=document.getElementById("homeGreet");
    const swb=document.getElementById("switchBtn"); if(swb) swb.style.display=(SYNC_URL&&gname)?"block":"none";
    if(hg) hg.textContent = (CFG.mascot ? (gname ? ("Hallo "+gname+"!"+(/bobby/i.test(gname)?"":" Ich bin Bobby!")) : "Hallo! Ich bin Bobby!") : (gname ? ("Hallo "+gname+"!") : "Hallo!"))+(CFG.teacher?" (Lehrer-Test)":""); }
  const sicher=Object.keys(S.cards).filter(id=>S.cards[id].box>=SICHER_BOX).length;
  const STEP=20, within=sicher%STEP;                       // kleine Etappen statt erschreckendem "/1395"
  document.getElementById("progFill").style.width=(100*within/STEP)+"%";
  document.getElementById("progPct").textContent=sicher+" sicher";
  document.getElementById("progLabel").textContent="Noch "+(STEP-within)+((STEP-within)===1?" "+(CFG.zielWort||["Wort"])[0]:" "+(CFG.zielWort||["","Wörter"])[1])   /* Lois: Karte/Karten (2026-12-15) */+", dann sind "+(sicher-within+STEP)+" sicher";
  const t=today();
  const due=ITEMS.filter(it=>S.cards[it.id]&&S.cards[it.id].due<=t).length;
  const newToday=Object.keys(S.cards).filter(id=>S.cards[id].born===t).length;
  const dailyNewLeft=Math.max(0,NEW_PER_DAY-newToday);
  const roomNew=Math.max(0, MAX_SESSION-Math.min(due,MAX_SESSION));
  const sessNew=Math.min(NEW_PER_SESSION, dailyNewLeft, roomNew, ITEMS.filter(it=>!S.cards[it.id]&&it.stage<=S.unlocked).length);
  const roundSize=Math.min(MAX_SESSION, due)+sessNew;
  const sb=document.getElementById("startBtn");
  if(S.lastDay===t){
    document.getElementById("homeSub").textContent="Heute geschafft! Komm morgen wieder."; if(EXTRA_ROUNDS){ sb.style.display=""; sb.textContent="Nochmal üben (freiwillig)"; } else sb.style.display="none";
  } else {
    const wdh = Math.min(due,MAX_SESSION);
    document.getElementById("homeSub").textContent=NACHHOL?("Heute "+MAX_SESSION+" Karten. "+NACHHOL+" davon sind "+(NACHHOL_TAGE===1&&S.lastDay===t-2?"von gestern.":"von den Tagen ohne Übung.")):"";   // stapeln (Lois)
    sb.style.display=""; sb.textContent=(S.resume&&S.resume.day===t&&S.resume.ids&&S.resume.ids.length)?"Runde fortsetzen":"Heute üben";
  }
  const lastSt=MAX_STAGE;
  const allMast = S.unlocked>=lastSt && STAGES.every(st=>stageMastered(st.id)>=unlockNeed(st.id));
  const lb=document.getElementById("levelBox"); lb.style.color="var(--gold)"; lb.style.fontWeight="800";
  lb.textContent = allMast ? "Geschafft! Alle "+STAGES.length+" Stufen gemeistert." : "";
  const list=document.getElementById("stageList"); list.innerHTML="";
  STAGES.forEach(st=>{
    const total=ITEMS.filter(it=>it.stage===st.id).length;
    const learned=ITEMS.filter(it=>it.stage===st.id && S.cards[it.id] && S.cards[it.id].box>=SICHER_BOX).length;
    const locked=st.id>S.unlocked;
    const d=document.createElement("div"); d.className="stage"+(locked?" locked":"");
    d.innerHTML='<div class="num">'+st.id+'</div><div class="meta"><b>'+st.name+'</b><div>'+
      (locked?("kommt nach Stufe "+(st.id-1)):st.desc)+
      '</div><div class="bar"><i style="width:'+(100*learned/total)+'%"></i></div></div>';
    list.appendChild(d);
  });
  const tb=document.getElementById("teacherBtns");
  if(tb && !tb.children.length){ STAGES.forEach(st=>{ const b=document.createElement("button"); b.className="btn"; b.style.cssText="flex:0 0 auto; padding:8px 13px; font-size:15px; background:#eef1f7; color:var(--ink);"; b.textContent=st.id; b.title=st.name; b.onclick=()=>startStageTest(st.id); tb.appendChild(b); }); }
  renderLeaderboard();
  chatZeigen(); if(chatAn()&&chatNachr!==null) chatHolen(); wahlZeigen(); wahlHolen();   // beim Zurueck auf die Startseite neu laden
}
// Kyana-Gruppe liegt direkt in save/: nur ihre Spielstaende laden, nicht die Unterordner anderer Gruppen (save/__…, z. B. Kylas Tonaufnahmen)
function holeAlleSaves(){ if(SAVE_PATH!=="save") return fetch(SYNC_URL+SAVE_PATH+".json").then(r=>r.json());
  return fetch(SYNC_URL+"save.json?shallow=true").then(r=>r.json())
    .then(ks=>Promise.all(Object.keys(ks||{}).filter(k=>!k.startsWith("__")).map(k=>fetch(SYNC_URL+"save/"+encodeURIComponent(k)+".json").then(r=>r.json()).then(v=>[k,v]))))
    .then(ps=>Object.fromEntries(ps)); }
function renderAllKids(){ const panel=document.getElementById("allKidsPanel"); if(!panel) return;
  if(!SYNC_URL){ panel.style.display="none"; return; }
  panel.style.display="block"; const box=document.getElementById("allKids"); box.innerHTML='<div style="color:var(--muted);font-size:13px;">lädt ...</div>';
  holeAlleSaves().then(all=>{
    const kids=all?Object.keys(all).map(k=>all[k]).filter(s=>s&&s.cards&&s.playerName):[];
    kids.sort((a,b)=>(b.streak||0)-(a.streak||0));
    box.innerHTML = kids.length ? kids.map(s=>{
      let prog=0,sicher=0; for(const id in s.cards){ const b=s.cards[id].box||0; prog+=Math.min(b,3)/3; if(b>=SICHER_BOX)sicher++; }
      const pct=Math.round(100*prog/ITEMS.length);
      const hard=Object.keys(s.cards).filter(id=>byId[id]&&(s.cards[id].miss||0)>0)
        .sort((a,b)=>(s.cards[b].miss||0)-(s.cards[a].miss||0)).slice(0,6).map(id=>esc(label(byId[id]))).join(", ");
      return '<div style="border-top:1px solid #eef0f6;padding:9px 0;"><b style="font-size:16px;">'+esc(s.playerName)+'</b>'
        +'<div style="font-size:13px;color:var(--muted);margin-top:2px;">'+pct+' % · '+(s.streak||0)+' '+tage(s.streak||0)+' Streak · '+sicher+' sichere Wörter</div>'
        +(function(){ const w=(s.log||[]).filter(L=>L.d>today()-7); const n=w.reduce((a,L)=>a+L.n,0), ok=w.reduce((a,L)=>a+L.ok,0);
            return '<div style="font-size:13px;color:var(--muted);margin-top:2px;">letzte 7 Tage: an '+w.length+' '+(w.length===1?'Tag':'Tagen')+' geübt, '+n+' Karten'+(n?', '+Math.round(100*ok/n)+' % beim 1. Versuch richtig':'')+'</div>'; })()
        +(hard?'<div style="font-size:13px;color:var(--muted);margin-top:2px;">schwer: '+hard+'</div>':'')+'</div>';
    }).join("") : '<div style="color:var(--muted);font-size:13px;">Noch niemand online. Sobald jemand einen Namen eingibt, erscheint er hier.</div>';
  }).catch(()=>{ box.innerHTML='<div style="color:var(--muted);font-size:13px;">gerade offline.</div>'; });
}
function renderData(){
  { const mb=document.getElementById("muteBtn"); if(mb) mb.textContent=S.mute?"Vorlesen ist aus (tippen zum Einschalten)":"Vorlesen ist an (tippen zum Ausschalten)"; }
  document.getElementById("bestN").textContent=S.best||0;
  const sd=S.stats||{attempts:0,firstRight:0};
  document.getElementById("statAcc").textContent = sd.attempts? Math.round(100*sd.firstRight/sd.attempts)+" % ("+sd.firstRight+" von "+sd.attempts+")" : "noch keine Daten";
  document.getElementById("statStages").innerHTML = STAGES.map(s=>{ const tot=ITEMS.filter(it=>it.stage===s.id).length; const mas=ITEMS.filter(it=>it.stage===s.id&&S.cards[it.id]&&S.cards[it.id].box>=SICHER_BOX).length; return s.name+": "+mas+" von "+tot+" sicher"; }).join("<br>");
  const hard=ITEMS.filter(it=>S.cards[it.id]&&S.cards[it.id].miss>0)
    .sort((a,b)=>S.cards[b.id].miss-S.cards[a.id].miss).slice(0,12);
  const hl=document.getElementById("hardList");
  hl.innerHTML = hard.length ? hard.map(it=>'<span>'+label(it)+" ("+S.cards[it.id].miss+"×)</span>").join("") : "Noch keine Fehler. Super.";
  renderAllKids();
}
// kleiner Ton (Klick-Feedback)
let actx=null;
function beep(ok){if(!CFG.sound) return; try{actx=actx||new (window.AudioContext||window.webkitAudioContext)(); if(actx.state==="suspended")actx.resume();
  const o=actx.createOscillator(),g=actx.createGain(); o.connect(g); g.connect(actx.destination);
  o.frequency.value=ok?660:200; o.type=ok?"sine":"square"; g.gain.value=0.05;
  o.start(); o.frequency.exponentialRampToValueAtTime(ok?880:160,actx.currentTime+0.12);
  g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+0.18); o.stop(actx.currentTime+0.2);}catch(e){}}

function welcomeJoin(n){ n=(n||"").trim(); if(!n) return; const key=nameKey(n);
  syncPull(o=>{ const taken=o&&o!==false&&o[key]&&o[key].name;
    if(taken && !window.confirm('Den Namen „'+n+'" gibt es schon. Bist du das? OK = dein Stand wird geladen, Abbrechen = anderen Namen wählen.')) return;
    lbPickName(n); show("home");
  }); }
(document.getElementById("startBtn")||{}).onclick=()=>startDaily();
(document.getElementById("welJoin")||{}).onclick=()=>welcomeJoin(document.getElementById("welNameInput").value);
(document.getElementById("welSkip")||{}).onclick=()=>{ S.noName=1; save(); show("home"); };
(document.getElementById("welNameInput")||{addEventListener(){}}).addEventListener("keydown",e=>{ if(e.key==="Enter") welcomeJoin(document.getElementById("welNameInput").value); });
(document.getElementById("homeBtn")||{}).onclick=()=>show("home");
const ERLAUBT=CFG.names||null;   // feste Namen (Knoepfe) oder freie Eingabe
if(ERLAUBT){ const wc=document.querySelector&&document.querySelector("#welcome .center");   // Anmeldung nur ueber Knoepfe "Ich bin ..." (Mike 2026-09-27: alle Gruppen)
  ["welNameInput","welJoin","welSkip"].forEach(id=>{ const e=document.getElementById(id); if(e) e.hidden=true; });
  const sub=wc&&wc.querySelector(".sub"); if(sub) sub.textContent="Wer bist du?";
  ERLAUBT.forEach((n,i)=>{ let b=document.getElementById("wel_"+nameKey(n)); if(!b&&wc){ b=document.createElement("button"); b.className="btn big"; b.id="wel_"+nameKey(n); b.style.marginTop=i?"12px":"6px";
      if(i%2){ b.style.background="var(--das)"; b.style.boxShadow="0 6px 0 #157a43"; } b.textContent="Ich bin "+zeigName(n); wc.appendChild(b); }
    if(b) b.onclick=()=>{ lbPickName(n); show("home"); }; }); }
function switchPlayer(){ if(!S.playerName) return;                    // geteiltes Geraet: Stand sichern (lokal je Name + Cloud), dann neu anmelden
  save(); syncPush(); cloudSave(); try{ localStorage.setItem(KEY+"_p_"+nameKey(S.playerName), JSON.stringify(S)); }catch(e){}
  S=fresh(); fixS(); save(); const i=document.getElementById("welNameInput"); if(i) i.value=""; show("welcome"); }
(document.getElementById("switchBtn")||{}).onclick=()=>{ if(confirm("Spielerin wechseln? Dein Stand ist gespeichert.")) switchPlayer(); };
let playedHere=false;   // nur hochladen, wenn auf DIESEM Geraet seit dem Oeffnen gespielt wurde - sonst koennte ein altes/leeres Geraet den echten Stand ueberschreiben
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden"){ if(playedHere){ save(); syncPush(); cloudSave(true); } }   // Geraet wechseln: beim Verlassen hochladen,
  else if(!document.getElementById("play").classList.contains("on")) cloudSync(); else cloudLoad(()=>{}); });   // mitten in der Runde: nur Cloud-Stand merken, nicht uebernehmen                                          // beim Zurueckkommen neuesten Stand holen
(document.getElementById("helpBtn")||{}).onclick=()=>{ if(!curD||pending) return; helpUsed=true; const fb=document.getElementById("fb"); fb.className="feedback";
  fb.innerHTML='<span class="why" style="font-size:1em;">'+(curD.scaffold||"Hier hilft nur: das Wort zusammen mit dem Artikel merken.")+"</span>"; };
(document.getElementById("muteBtn")||{}).onclick=()=>{ S.mute=!S.mute; save(); renderData(); };
const FOCUS_OPTS=CFG.focusOpts||STAGES.filter(x=>x.id>1).map(x=>[x.id,x.name]);   // Themen fuer den Lehrer-Schwerpunkt
(document.getElementById("quitBtn")||{}).onclick=()=>{ if(advTimer){clearTimeout(advTimer);advTimer=null;}
  if(pending){ commitNext(); if(document.getElementById("done").classList.contains("on")) return; }   // schon beantwortete Karte (auch falsch) noch verbuchen
  save(); syncPush(); cloudSave(); show("home"); };   // auch abgebrochene Runden gleich hochladen
let tapN=0, tapT=null;   // Eltern-Bereich versteckt: 5x auf die Begrüßung tippen
(document.getElementById("homeTitle")||{}).onclick=()=>{ tapN++; clearTimeout(tapT); tapT=setTimeout(()=>{tapN=0;},1500); if(tapN>=5){ tapN=0; show("data"); } };
(document.getElementById("dataBack")||{}).onclick=()=>show("home");
(document.getElementById("resetBtn")||{}).onclick=()=>{
  const p=prompt("Passwort eingeben, um ALLES zu löschen:");
  if(p===null) return;                                         // abgebrochen
  if(p!==RESET_PW){ alert("Falsches Passwort - nichts gelöscht."); return; }
  if(!confirm("Wirklich allen Fortschritt löschen?")) return;
  const nm=S.playerName;
  if(SYNC_URL && nm){ const k=nameKey(nm); try{ fetch(SYNC_URL+LB_PATH+"/"+k+".json",{method:"DELETE"}).catch(()=>{}); }catch(e){} }   // Spielstand nicht loeschen, sondern unten mit Reset-Marke ueberschreiben (andere Geraete uebernehmen den Reset)
  if(nm){ try{ localStorage.removeItem(KEY+"_p_"+nameKey(nm)); }catch(e){} }   // sonst kaeme der alte Stand ueber "Ich bin ..." zurueck
  S=fresh(); S.resetAt=Date.now(); if(nm) S.playerName=nm; fixS(); save(); cloudSave(); show("home");
};
if(ERLAUBT && SYNC_URL && S.playerName && ERLAUBT.indexOf(S.playerName)<0){ S=fresh(); fixS(); save(); }   // alte Testnamen auf diesem Geraet vergessen
if(SYNC_URL && !S.playerName && !(CFG.allowSkip && S.noName)){ show("welcome"); } else { show("home"); }  // Name zuerst (Willkommensseite), sonst direkt zur Startseite
function holeFocus(){ if(SYNC_URL){ try{ fetch(SYNC_URL+FOCUS_PATH+".json?t="+Date.now()).then(r=>r.json()).then(fo=>{ FOCUS=(fo&&fo.stage&&fo.until>=today()&&!(fo.from>today()))?fo:null; }).catch(()=>{}); }catch(e){} } }   // Lehrer-Schwerpunkt holen
holeFocus(); document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible") holeFocus(); });   // auch wenn die App lange im Hintergrund offen war
cloudSync();   // beim Oeffnen neueren Online-Stand holen (falls SYNC_URL gesetzt)

/* ===== Lehrer: Schwerpunkt nur anzeigen. Setzen nur Mike ueber Claude Code (Mike 2026-10-31), keine Knoepfe mehr ===== */
(function(){ const now=document.getElementById("focusNow"); if(!now) return;
  const url=DB_BASE+FOCUS_PATH+".json";
  const show=fo=>{ now.textContent=(fo&&fo.stage&&fo.until>=today())?(fo.from>today()?"Geplant: "+fo.name+" (ab "+datumKurz(fo.from)+", "+(fo.until-fo.from+1)+" Tage)":"Aktuell: "+fo.name+" (noch "+(fo.until-today())+" Tage)"):"Aktuell: kein Schwerpunkt"; };
  function datumKurz(n){ const x=new Date(n*86400000); return x.getUTCDate()+"."+(x.getUTCMonth()+1)+"."; }
  fetch(url+"?t="+Date.now()).then(r=>r.json()).then(show).catch(()=>{ now.textContent="offline"; });
})();
/* ===== Fortschritt als Datei sichern / laden (zusaetzlich zur Online-Sicherung) ===== */
(document.getElementById("exportBtn")||{}).onclick=()=>{ try{ const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));
  a.download=((S.playerName||"lernstand").replace(/[^A-Za-z0-9]+/g,"_"))+"_"+new Date().toISOString().slice(0,10)+".json";
  document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); }catch(e){ alert("Sichern hat nicht geklappt."); } };
(document.getElementById("importBtn")||{}).onclick=()=>document.getElementById("importFile").click();
(document.getElementById("importFile")||{}).onchange=e=>{ const fl=e.target.files&&e.target.files[0]; if(!fl) return; const rd=new FileReader();
  rd.onload=()=>{ try{ const o=JSON.parse(rd.result); if(!o||!o.cards) throw 0;
      if(confirm("Lernstand aus der Datei laden?\n"+Object.keys(o.cards).length+" Karten"+(o.playerName?", "+o.playerName:"")+"\nDer jetzige Stand auf diesem Gerät wird ersetzt.")){
        S=Object.assign(fresh(),o); save(); syncPush(); cloudSave(); show("home"); alert("Geladen."); } }
    catch(err){ alert("Die Datei ist kein gültiger Lernstand."); } e.target.value=""; };
  rd.readAsText(fl); };
/* ===== als App installierbar + offline: Service Worker; Browser bitten, den Speicher nicht zu loeschen ===== */
(function(){ try{ if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
  if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){} })();
/* ===== Auto-Update: beim Oeffnen pruefen, ob eine neuere Version deployed ist ===== */
const APP_BUILD=CFG.build;   // kommt aus src/build.py (eine Nummer fuer alle Gruppen)
(function(){ try{ const t=document.createElement("div"); t.textContent="v"+APP_BUILD;   // sichtbare Versionsnummer unten rechts
  t.style.cssText="position:fixed;bottom:4px;right:7px;font-size:10px;color:#9aa2b1;z-index:60;pointer-events:none;font-family:inherit;"; document.body.appendChild(t); }catch(e){} })();
(function(){ try{
  /* beim Oeffnen pruefen, und jedes Mal, wenn die App wieder in den Vordergrund kommt (Mike 2026-11-08).
     Im Vordergrund nur neu laden, wenn gerade keine Runde laeuft. */
  let letzte=0;
  function pruefe(beimStart){ const jetzt=Date.now(); if(!beimStart&&jetzt-letzte<60000) return; letzte=jetzt;
    fetch("version.json?cb="+jetzt,{cache:"no-store"})
      .then(r=>r.ok?r.json():null)
      .then(v=>{ if(!v||!v.build||v.build===APP_BUILD) return;
        if(!beimStart){ const pl=document.getElementById("play"); if(pl&&pl.classList.contains("on")) return; }
        const flag=CFG.key+"_upd_"+v.build; if(sessionStorage.getItem(flag)) return;   // nur 1x pro Sitzung -> keine Reload-Schleife
        sessionStorage.setItem(flag,"1"); location.replace(location.pathname+"?v="+encodeURIComponent(v.build)); })
      .catch(()=>{}); }
  pruefe(true);
  document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible") pruefe(false); });
}catch(e){} })();
