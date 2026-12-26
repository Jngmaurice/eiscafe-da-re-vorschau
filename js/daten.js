/* Betriebsdaten – die einzige Stelle für Name, Kontakt, Zeiten und Adresse (Anzeige und JSON-LD kommen von hier).
   Quellen: bisherige Website eiscafe-dare.de, Eiskarte 2024, Logo; Bewertungen über Restaurant Guru (alles abgerufen 25.12.2026).
   Das Objekt ist reines JSON (doppelte Anführungszeichen, keine Kommentare darin).

   zeiten: 0 = Sonntag … 6 = Samstag, je Tag eine Liste von [von, bis]; "bis" kleiner als "von" = über Mitternacht.
     zeiten = null heißt: nicht bestätigt → überall „Öffnungszeiten folgen“.
     demoZeiten gelten NUR mit ?demo=1 und sind sichtbar als Beispielzeiten markiert (vor dem Livegang löschen, siehe README).
   ruhetag: Wochentag-Nummer. feiertagOffen: true = an Feiertagen auch am Ruhetag geöffnet (laut alter Website),
     dann gelten an diesem Tag die Zeiten von "feiertagWieTag".
   saison: { "von": "JJJJ-MM-TT", "bis": "JJJJ-MM-TT" } – außerhalb zeigt die Seite „Winterpause“. null = nicht bestätigt.
   sonderzeiten: { "JJJJ-MM-TT": [] } = geschlossen, oder eine Liste von Zeiten für diesen Tag.
   antwortzeit: null = nicht bestätigt → keine Antwortzeit versprechen. */
export const DATEN = {
  "name": "Eiscafé Da Re",
  "seit": 1982,
  "inhaberin": "Roberta Babuin",
  "email": "maurizio@eiscafe-dare.de",
  "telefonAnzeige": "06852 6383",
  "telefon": "+4968526383",
  "strasse": "Bostalstraße 29",
  "plz": "66625",
  "ort": "Nohfelden",
  "ortsteil": "Bosen",
  "region": "Saarland",
  "lage": "am Bostalsee",
  "breite": 49.5697,
  "laenge": 7.0548,
  "routeUrl": "https://www.google.com/maps/dir/?api=1&destination=Eiscaf%C3%A9%20Da%20Re%2C%20Bostalstra%C3%9Fe%2029%2C%2066625%20Nohfelden",
  "appleRouteUrl": "https://maps.apple.com/?daddr=Bostalstra%C3%9Fe%2029%2C%2066625%20Nohfelden&q=Eiscaf%C3%A9%20Da%20Re",
  "facebook": "https://www.facebook.com/profile.php?id=100054503977730",
  "zeiten": null,
  "ruhetag": 1,
  "feiertagOffen": true,
  "feiertagWieTag": 2,
  "demoZeiten": {
    "0": [["13:00", "21:00"]], "1": [], "2": [["13:00", "21:00"]], "3": [["13:00", "21:00"]],
    "4": [["13:00", "21:00"]], "5": [["13:00", "21:00"]], "6": [["13:00", "21:00"]]
  },
  "saison": null,
  "sonderzeiten": {},
  "antwortzeit": null,
  "ausstattung": ["barrierefrei", "WLAN", "Parkplätze", "Plätze draußen"],
  "bewertung": { "schnitt": "4,7", "anzahl": 826, "quelle": "Google", "ueber": "Restaurant Guru", "url": "https://restaurantguru.com/Eis-Cafe-DA-RE-Nohfelden", "stand": "25.12.2026" }
};

export const tel = () => "tel:" + DATEN.telefon;
export const mail = (betreff, text) =>
  "mailto:" + DATEN.email + "?subject=" + encodeURIComponent(betreff) + (text ? "&body=" + encodeURIComponent(text) : "");
