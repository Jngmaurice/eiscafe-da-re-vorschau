// Wechselnde Inhalte: Eiskarte, Sorten, Eistorten, Galerie.
// Hier ändern, Seite neu laden – fertig. Reines JSON nach "export const …": Anführungszeichen und Kommas beachten.
// Preise in Euro inkl. MwSt. und Bedienung, Quelle: Eiskarte 2024 (eiscafe-dare.de/Speisekarte/, Stand 31.03.2024).
// "p": ein Preis; "pv": mehrere Größen [["Normal", 6.00], ["Big", 9.00]]; "z": Zusatzstoff-Nummern; "saison": nur saisonbedingt.
// "a": Allergen-Kürzel (A–N). Die Karte des Hauses nennt keine Allergene am Becher (Liste liegt an der Theke) – daher überall null.

export const karte = {
  "stand": "Eiskarte 2024",
  "hinweis": "Alle Preise in Euro inkl. MwSt. und Bedienung. Nicht alle Eisbecher sind saisonbedingt immer verfügbar.",
  "kategorien": [
    { "id": "spaghetti", "titel": "Spaghetti-Eis", "unter": "Normal oder Big", "farbe": "erdbeer", "eintraege": [
      { "n": "Spaghetti Classica", "b": "Vanilleeis, Sahne, Erdbeersoße und weiße Schokoraspeln", "pv": [["Klein", 5.00], ["Normal", 6.00], ["Big", 9.00]], "haus": true },
      { "n": "Spaghetti Schoko", "b": "Vanilleeis, Sahne, Schokosoße und weiße Schokoraspeln", "pv": [["Normal", 6.00], ["Big", 9.00]] },
      { "n": "Spaghetti Nutellina", "b": "Vanilleeis, Sahne, Nougatsoße und weiße Schokoraspeln", "pv": [["Normal", 6.30], ["Big", 9.30]] },
      { "n": "Spaghetti Vanille", "b": "Vanilleeis, Sahne, Vanillesoße und weiße Schokoraspeln", "pv": [["Normal", 6.00], ["Big", 9.00]] },
      { "n": "Spaghetti Joghurt", "b": "Joghurteis, Sahne, Naturjoghurt, Erdbeersoße und weiße Schokoraspeln", "pv": [["Normal", 7.00], ["Big", 10.00]] },
      { "n": "Spaghetti Bonito", "b": "Vanilleeis, Sahne, Bananenscheiben, Schokosoße und weiße Schokoraspeln", "pv": [["Normal", 7.00], ["Big", 10.00]] },
      { "n": "Spaghetti Kiwi", "b": "Vanilleeis, Sahne, frische Kiwis, Kiwisoße und weiße Schokoraspeln", "pv": [["Normal", 7.00], ["Big", 10.00]] },
      { "n": "Spaghetti Amarena", "b": "Vanilleeis, Sahne, Amarenakirschen, Kirschsoße und weiße Schokoraspeln", "pv": [["Normal", 7.00], ["Big", 10.00]] },
      { "n": "Spaghetti Spezial", "b": "Vanilleeis, Sahne, frischer Obstsalat, Erdbeersoße und weiße Schokoraspeln", "pv": [["Normal", 7.50], ["Big", 10.50]] },
      { "n": "Spaghetti Neri", "b": "Schokoladeneis, Sahne, Nussmix, Krokant, Schokosoße und weiße Schokoraspeln", "pv": [["Normal", 8.00], ["Big", 11.00]] },
      { "n": "Spaghetti Erdbeer", "b": "Vanilleeis, Sahne, frische Erdbeeren, Erdbeersoße und weiße Schokoraspeln", "pv": [["Normal", 8.00], ["Big", 11.00]], "saison": true },
      { "n": "Spaghetti Waldfrucht", "b": "Vanilleeis, Sahne, Waldfrüchte, Waldfruchtsoße und weiße Schokoraspeln", "pv": [["Normal", 8.00], ["Big", 11.00]] },
      { "n": "Spaghetti Carbonara", "b": "Vanilleeis, Sahne, Nussmix, Krokant, Eierlikör und weiße Schokoraspeln", "pv": [["Normal", 8.00], ["Big", 11.00]] },
      { "n": "Spaghetti Pistazien", "b": "Pistazieneis, Sahne, Pistazienkerne, Pistaziensoße und weiße Schokoraspeln", "pv": [["Normal", 8.50], ["Big", 11.50]] }
    ]},
    { "id": "pizza", "titel": "Pizza-Eis", "unter": "Eis im Pizza-Look", "farbe": "mango", "eintraege": [
      { "n": "Pizza-Eis Klassik klein", "b": "Vanilleeis, Sahne, Obstsalat, Bananenscheiben, Erdbeersoße, weiße und dunkle Schokoraspeln", "p": 8.00, "haus": true },
      { "n": "Pizza-Eis klein Banana", "b": "Schokoladen- und Haselnusseis, Sahne, Bananenscheiben, Schokosoße, weiße und dunkle Schokoraspeln", "p": 7.00 },
      { "n": "Pizza-Eis klein Waldfrüchte", "b": "Vanilleeis, Sahne, Waldfrüchte, Waldfruchtsoße, weiße und dunkle Schokoraspeln", "p": 8.50 },
      { "n": "Pizza-Eis klein Romana", "b": "Vanilleeis, Sahne, Nussmix, Krokant, Eierlikör, weiße und dunkle Schokoraspeln", "p": 8.50 },
      { "n": "Pizza-Eis Klassik groß", "b": "Auf Anfrage", "p": 11.00 },
      { "n": "Combinazione Speciale", "b": "Auf Anfrage: Schnitzel (Schoko- und Nusseis, Kirschsoße, dunkle Schokoraspeln), Spiegelei (Vanilleeis, Eierlikör, Physalis) und Mini-Spaghettieis mit Sahne", "p": 10.00 }
    ]},
    { "id": "becher", "titel": "Becher und Teller", "unter": "Unsere kleinen Kunstwerke", "farbe": "himmel", "eintraege": [
      { "n": "Coppa Da Re", "b": "Gemischtes Eis, frische Früchte, Sahne und Kirschsoße", "p": 9.30, "haus": true },
      { "n": "Bosen-Becher", "b": "Fruchteis, frischer Obstsalat, Milch-Mix-Getränk, Sahne und Kirschsoße", "p": 6.00, "haus": true },
      { "n": "Frucht-Becher", "b": "Gemischtes Eis, frischer Obstsalat, Sahne und Kirschsoße", "p": 5.80 },
      { "n": "Waldfrucht-Becher", "b": "Frucht- und Vanilleeis, Waldfrüchte, Sahne und Waldfruchtsoße", "p": 7.30 },
      { "n": "Himbeer-Teller", "b": "Vanille- und Himbeereis, frische Himbeeren, Sahne und Himbeersoße", "p": 6.50 },
      { "n": "Erdbeer-Teller", "b": "Vanille- und Erdbeereis, Sahne, frische Erdbeeren und Erdbeersoße", "p": 7.00, "saison": true },
      { "n": "Kiwi-Teller", "b": "Gemischtes Eis, frische Kiwis, Sahne und Kiwisoße", "p": 5.50 },
      { "n": "Bananen-Split", "b": "Milcheis, Banane, Sahne, Amarenakirschen und Kirschsoße", "p": 6.30 },
      { "n": "Morella-Teller", "b": "Vanille-, Sahne-Kirsch- und Stracciatellaeis, Amarenakirschen, Sahne und Kirschsoße", "p": 5.60 },
      { "n": "Schwarzwald-Becher", "b": "Schokoladen- und Sahne-Kirsch-Eis, Schattenmorellen, Sahne, Kirschwasser und dunkle Schokoraspeln", "p": 7.00 },
      { "n": "Mallorca-Becher", "b": "Milcheis, Sahne, Blue Curaçao und Schattenmorellen", "p": 6.50 },
      { "n": "Spezial-Becher", "b": "Gemischtes Eis, Sahne und Blue/Orange-Curaçao-Likör", "p": 6.80 },
      { "n": "Malaga-Becher", "b": "Malagaeis, Rosinen, Sahne und Marsalawein", "p": 6.30 },
      { "n": "Mokka-Becher", "b": "Vanille- und Mokkaeis, Sahne, Mokkabohnen und Mokkalikör (nicht immer vorhanden)", "p": 6.30 },
      { "n": "Hamburger Becher", "b": "Schokoladen-, Trüffel- und Vanilleeis, dunkle Schokoraspeln, Sahne, Erdbeer- und Schokosoße", "p": 5.80 },
      { "n": "Schnitzeleis mit Salat", "b": "Schokoladen- und Haselnusseis, Obstsalat, dunkle Schokoraspeln, Sahne, Erdbeer- und Kirschsoße", "p": 5.80 },
      { "n": "Tartufo Bianco", "b": "Vanille- und Sahne-Kirsch-Eis, Cherry-Likör, Sahne und weiße Schokoraspeln", "p": 6.30 },
      { "n": "Tartufo Nero", "b": "Vanille- und Haselnusseis, dunkle Schokoraspeln, Amarettolikör und Sahne", "p": 6.30 },
      { "n": "Yogurette-Teller", "b": "Erdbeer-, Schoko- und Joghurteis, Erdbeer- und Schokosoße, Sahne und Yogurette-Pralinen", "p": 5.50 },
      { "n": "Giotto-Teller", "b": "Schokoladen-, Haselnuss- und Trüffeleis, Sahne, Giotto-Pralinen, Krokant, Schoko- und Nusssoße", "p": 6.30 },
      { "n": "Raffaello-Teller", "b": "Haselnuss- und Kokoseis, Sahne, Nuss- und Kokossoße, Raffaello-Pralinen und Kokosraspeln", "p": 6.30 },
      { "n": "Rocher-Teller", "b": "Schokoladen-, Haselnuss- und Trüffeleis, Sahne, Rocher-Pralinen, Schoko- und Nusssoße", "p": 6.30 },
      { "n": "Minz-Teller", "b": "Schokoladen- und Stracciatellaeis, Sahne, After-Eight-Pralinen, Minzlikör und dunkle Schokoraspeln", "p": 6.00 },
      { "n": "Cookies-Schale", "b": "Cookieseis, Sahne, dunkle Schokoraspeln, Kekse und Schokosoße", "p": 5.50 },
      { "n": "Piatto Buono", "b": "Kinderüberraschungs- und Nusseis, Nutellinasoße, Sahne, Bueno-Riegel und Bueno-Topping", "p": 6.30 },
      { "n": "Bianco-e-Nero-Teller", "b": "Schokoladen- und Haselnusseis, Sahne, Schoko- und Karamellsoße, weiße und dunkle Schokoraspeln", "p": 5.70 },
      { "n": "Schoko-Teller", "b": "Milcheis, Sahne, Schokosoße und dunkle Schokoraspeln", "p": 5.50 },
      { "n": "Nuss-Teller", "b": "Haselnuss- und Vanilleeis, Sahne, Haselnüsse und Haselnusssoße", "p": 6.30 },
      { "n": "Walnuss-Teller", "b": "Walnuss- und Vanilleeis, Walnüsse, Sahne und Walnusssoße", "p": 6.30 },
      { "n": "Pistazien-Teller", "b": "Haselnuss- und Pistazieneis, Sahne, Pistazienkerne und Pistaziensoße", "p": 6.80 },
      { "n": "Krokant-Teller", "b": "Milcheis, Krokant, Eierlikör und Sahne", "p": 6.30 },
      { "n": "Amaretto-Teller", "b": "Milcheis, Sahne, Amarettini und Amarettolikör", "p": 6.30 },
      { "n": "Baileys-Teller", "b": "Milcheis, Sahne, Baileys-Likör und Schokoraspeln", "p": 7.00 },
      { "n": "Herbst-Teller", "b": "Milcheis, Sahne, Nussmix, Krokant, Schokosoße und Eierlikör", "p": 7.30 },
      { "n": "Sekt-Becher", "b": "Zitroneneis und Sekt", "p": 6.50 }
    ]},
    { "id": "joghurt", "titel": "Joghurt-Eis", "unter": "Mit Naturjoghurt", "farbe": "pistazie", "eintraege": [
      { "n": "Joghurt-Becher", "b": "Joghurteis, frischer Obstsalat, Naturjoghurt, Sahne und Erdbeersoße", "p": 6.00 },
      { "n": "Joghurt Banane", "b": "Joghurteis, frische Bananenscheiben, Naturjoghurt, Sahne und Schokosoße", "p": 6.00 },
      { "n": "Joghurt Amarena", "b": "Joghurteis, Amarenakirschen, Naturjoghurt, Sahne und Kirschsoße", "p": 6.00 },
      { "n": "Joghurt Müsli", "b": "Joghurteis, Müsli, Naturjoghurt, Sahne und Honig", "p": 6.00 },
      { "n": "Joghurt Kiwi", "b": "Joghurteis, frische Kiwis, Naturjoghurt, Sahne und Kiwisoße", "p": 6.00 },
      { "n": "Joghurt Erdbeer", "b": "Joghurteis, frische Erdbeeren, Naturjoghurt, Sahne und Erdbeersoße", "p": 7.30, "saison": true },
      { "n": "Joghurt Waldfrucht", "b": "Joghurteis, Waldfrüchte, Naturjoghurt, Sahne und Waldfruchtsoße", "p": 7.30 },
      { "n": "Joghurt Pistazien", "b": "Joghurt- und Pistazieneis, Naturjoghurt, Pistazienkerne, Sahne und Pistaziensoße", "p": 7.50 }
    ]},
    { "id": "heiss", "titel": "Heißes auf Eis", "unter": "", "farbe": "erdbeer", "eintraege": [
      { "n": "Heiße Himbeeren", "b": "Vanilleeis, Sahne und heiße Himbeeren", "p": 6.30 },
      { "n": "Cup Dänemark", "b": "Vanilleeis, Sahne und heiße Schokosoße", "p": 5.50 },
      { "n": "Apfelstrudel", "b": "mit Vanillesoße", "p": 3.00 },
      { "n": "Apfelstrudel mit Eis", "b": "mit Vanillesoße", "p": 4.00 },
      { "n": "Apfelstrudel mit Sahne", "b": "mit Vanillesoße", "p": 4.00 },
      { "n": "Apfelstrudel mit Eis und Sahne", "b": "mit Vanillesoße", "p": 5.00 }
    ]},
    { "id": "kinder", "titel": "Für Kinder", "unter": "", "farbe": "zitrone", "eintraege": [
      { "n": "Biene Maja", "b": "Vanilleeis, Sahne, Schokosoße und bunte Streusel", "p": 4.00 },
      { "n": "Pinocchio", "b": "Stracciatella- und Vanilleeis, Sahne und bunte Streusel", "p": 4.00, "z": [15] },
      { "n": "Kinder-Schoko", "b": "Schokoladeneis, Kinder-Riegel, Sahne und bunte Streusel", "p": 4.00 },
      { "n": "Pluto", "b": "Schokoladen- und Vanilleeis, Sahne und bunte Streusel", "p": 4.00 },
      { "n": "Kinder-Spaghetti", "b": "Vanilleeis, Sahne, Erdbeersoße, Smarties und bunte Streusel", "p": 4.50 }
    ]},
    { "id": "kugeln", "titel": "Kugeln und Extras", "unter": "Für Waffel oder Becher", "farbe": "lavendel", "eintraege": [
      { "n": "2 Kugeln", "b": "", "p": 2.80 },
      { "n": "3 Kugeln", "b": "", "p": 4.20 },
      { "n": "4 Kugeln", "b": "", "p": 5.60 },
      { "n": "5 Kugeln", "b": "", "p": 7.00 },
      { "n": "Sahne", "b": "Extra", "p": 1.20 },
      { "n": "Soße", "b": "Extra", "p": 1.00 },
      { "n": "Likör", "b": "Extra", "p": 1.80 },
      { "n": "Streusel", "b": "Extra", "p": 0.50 },
      { "n": "Smarties oder bunte Streusel", "b": "Extra", "p": 0.50 },
      { "n": "Krokant", "b": "Extra", "p": 1.50 },
      { "n": "Nüsse", "b": "Extra", "p": 2.00 },
      { "n": "Frische Früchte", "b": "Extra", "p": 2.00 }
    ]},
    { "id": "eisgetraenke", "titel": "Eisgetränke", "unter": "", "farbe": "himmel", "eintraege": [
      { "n": "Eiskaffee", "b": "Vanilleeis, kalter Kaffee, dunkle Schokoraspeln und Sahne", "p": 5.00 },
      { "n": "Eisschokolade", "b": "Schokoladeneis, kalter Kakao, Schokosoße und Sahne", "p": 5.00 },
      { "n": "Flipper", "b": "Vanilleeis, Orangensaft, Sahne, Amarenakirsche und Kirschsoße", "p": 4.50 },
      { "n": "Milch-Mix klein", "b": "Geschmack frei wählbar, 0,3 l", "p": 4.00 },
      { "n": "Milch-Mix groß", "b": "Geschmack frei wählbar, 0,5 l", "p": 5.00 }
    ]},
    { "id": "kaffee", "titel": "Warme Getränke", "unter": "Auf Wunsch laktosefrei", "farbe": "waffel", "eintraege": [
      { "n": "Espresso", "b": "", "p": 2.20 },
      { "n": "Espresso doppio", "b": "", "p": 4.00 },
      { "n": "Espresso mit Vanilleeis und Sahne", "b": "", "p": 3.80 },
      { "n": "Kaffee", "b": "", "p": 2.20 },
      { "n": "Kaffee Hag", "b": "", "p": 2.20 },
      { "n": "Cappuccino mit Sahne", "b": "", "p": 2.50 },
      { "n": "Cappuccino mit Milch", "b": "", "p": 2.50 },
      { "n": "Milchkaffee", "b": "", "p": 2.80 },
      { "n": "Latte macchiato", "b": "", "p": 2.80 },
      { "n": "Kakao", "b": "", "p": 2.00 },
      { "n": "Kakao mit Sahne", "b": "", "p": 2.50 },
      { "n": "Tee", "b": "", "p": 2.00 },
      { "n": "Cappuccino laktosefrei", "b": "", "p": 2.70 },
      { "n": "Cappuccino Hag laktosefrei", "b": "", "p": 2.70 },
      { "n": "Milchkaffee laktosefrei", "b": "", "p": 3.00 },
      { "n": "Latte macchiato laktosefrei", "b": "", "p": 3.00 }
    ]},
    { "id": "kalt", "titel": "Kalte Getränke", "unter": "", "farbe": "pistazie", "eintraege": [
      { "n": "Coca-Cola", "b": "0,2 l", "p": 2.00, "z": [1, 3, 9] },
      { "n": "Fanta", "b": "0,2 l", "p": 2.00, "z": [1, 3, 17] },
      { "n": "Sprite", "b": "0,2 l", "p": 2.00, "z": [3, 13] },
      { "n": "Bitter Lemon", "b": "0,2 l", "p": 2.00, "z": [3, 10] },
      { "n": "Apfelschorle", "b": "0,33 l", "p": 2.50, "z": [17] },
      { "n": "Gerolsteiner Classic", "b": "0,25 l", "p": 2.00 },
      { "n": "Gerolsteiner Classic", "b": "0,75 l", "p": 5.00 },
      { "n": "Gerolsteiner Naturell", "b": "0,25 l", "p": 2.00 },
      { "n": "Gerolsteiner Naturell", "b": "0,75 l", "p": 5.00 },
      { "n": "Gerolsteiner Medium", "b": "0,25 l", "p": 2.00 },
      { "n": "Radler (alkoholfrei)", "b": "0,33 l", "p": 2.50 },
      { "n": "Gründels Fresh (alkoholfrei)", "b": "0,33 l", "p": 2.50 }
    ]},
    { "id": "alkohol", "titel": "Aperitivo, Bier und Wein", "unter": "", "farbe": "lavendel", "eintraege": [
      { "n": "Aperol Spritz", "b": "", "p": 5.50, "z": [1] },
      { "n": "Campari Orange", "b": "", "p": 5.50, "z": [1] },
      { "n": "Prosecco", "b": "0,25 l", "p": 3.80 },
      { "n": "Sekt", "b": "0,25 l", "p": 3.80 },
      { "n": "Grappa", "b": "2 cl", "p": 4.50 },
      { "n": "Bitburger, Flasche", "b": "0,33 l", "p": 2.50 },
      { "n": "Karlsberg, Flasche", "b": "0,33 l", "p": 2.50 }
    ]}
  ]
};

// Eissorten laut Karte 2024. Saisonal wechselnd – die Vitrine zeigt, was heute da ist.
export const sorten = [
  { "n": "Vanille", "art": "Milcheis", "farbe": "#F4E7B8" },
  { "n": "Schokolade", "art": "Milcheis", "farbe": "#7A4A35" },
  { "n": "Haselnuss", "art": "Milcheis", "farbe": "#C29A6B" },
  { "n": "Stracciatella", "art": "Milcheis", "farbe": "#F3EEE6", "z": [15] },
  { "n": "Walnuss", "art": "Milcheis", "farbe": "#D8C1A0" },
  { "n": "Cookies", "art": "Milcheis", "farbe": "#D9CFC2" },
  { "n": "Pistazie", "art": "Milcheis", "farbe": "#B9D3A0" },
  { "n": "Trüffel", "art": "Milcheis", "farbe": "#5B3A2E" },
  { "n": "Joghurt", "art": "Milcheis", "farbe": "#FAF7F2" },
  { "n": "Malaga", "art": "Milcheis", "farbe": "#E8D6B8" },
  { "n": "Sahnekirsch", "art": "Milcheis", "farbe": "#F1C6CF" },
  { "n": "Banane", "art": "Fruchteis mit Milch", "farbe": "#F6E59A" },
  { "n": "Erdbeer", "art": "Fruchteis", "farbe": "#F09AAE" },
  { "n": "Zitrone", "art": "Fruchteis", "farbe": "#F7EE9C" },
  { "n": "Himbeer", "art": "Fruchteis", "farbe": "#E4799A" }
];

export const zusatzstoffe = {
  "1": "mit Farbstoff", "2": "mit Konservierungsstoff", "3": "mit Antioxidationsmittel", "4": "mit Geschmacksverstärker",
  "5": "mit Schwefeldioxid", "6": "mit Schwärzungsmittel", "7": "mit Phosphat", "8": "Sulfite", "9": "koffeinhaltig",
  "10": "chininhaltig", "11": "gewachst", "12": "Taurin", "13": "enthält eine Phenylalaninquelle", "14": "mit Süßungsmittel",
  "15": "Fettglasur", "16": "mit Alkohol", "17": "Säuerungsmittel", "18": "Vanilleextrakt"
};

// 14 Hauptallergene nach LMIV, Anhang II (Kürzel wie in der Gastronomie üblich)
export const allergene = {
  "A": "glutenhaltiges Getreide", "B": "Krebstiere", "C": "Eier", "D": "Fisch", "E": "Erdnüsse", "F": "Soja",
  "G": "Milch und Laktose", "H": "Schalenfrüchte (Nüsse)", "I": "Sellerie", "J": "Senf", "K": "Sesam",
  "L": "Schwefeldioxid und Sulfite", "M": "Lupinen", "N": "Weichtiere"
};

// Eistorten laut Karte 2024. Preise und Größen sind noch nicht belegt (null = Platzhalter).
export const eistorten = {
  "vorlauf_tage": 7,
  "text": "Wir bieten Ihnen schöne Eistorten für Ihre Anlässe an. Auf Wunsch verzieren wir sie mit einem Bild, gedruckt auf Esspapier.",
  "groessen": null,
  "preise": null,
  "anlaesse": ["Geburtstag", "Taufe oder Kommunion", "Hochzeit", "Jubiläum", "Vereinsfeier", "Einfach so"]
};

// Galerie: Fotos von der eigenen Website des Eiscafés (Nutzungsrechte vor Livegang bestätigen).
export const galerie = [
  { "datei": "fassade", "w": 1009, "h": 757, "alt": "Weißes Haus mit großem rundem Da-Re-Schild, Glasfront, roter Sonnenschirm und Tische davor", "text": "Bostalstraße 29 in Bosen" },
  { "datei": "theke", "w": 1026, "h": 770, "alt": "Heller Gastraum mit Eisvitrine, Theke mit Kupferverkleidung und weißen Stühlen", "text": "Die Theke mit der Eisvitrine" },
  { "datei": "gastraum", "w": 1052, "h": 789, "alt": "Gastraum mit mintgrüner Sitzbank, Tischen und großen Fenstern", "text": "Plätze am Fenster" },
  { "datei": "torte-fussball", "w": 1200, "h": 900, "alt": "Rechteckige Eistorte als Fußballfeld mit zwei Toren aus weißer Schokolade und der Zahl 60", "text": "Eistorte als Fußballfeld" }
];
