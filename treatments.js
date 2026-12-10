/* =====================================================================
   EDIT THIS FILE to change the duration, price and booking settings.
   Both the English and the German page read from here.
   ---------------------------------------------------------------------
   formAccessKey : the key from web3forms.com (requests are emailed to you)
   massage       : the name of the Slow Space Massage
   sessions      : the session lengths and prices
   techniques    : the techniques listed under the massage
   focus         : the choices in "What would you like the focus to be?"
   ===================================================================== */

window.SITE = {
  formAccessKey: "dd3d4268-493a-449b-84b3-a080291a1803",

  massage: {
    name: { en: "The Slow Space Massage", de: "Die Slow-Space-Massage" },
  },

  /* SESSIONS: the lengths and prices shown on the page and in the request form.
     priceNote is optional (leave it out for no note).
     laterPrice + priceUntil (optional): for sessions after priceUntil the
     request form shows laterPrice. The appointment date decides the price. */
  sessions: [
    { id: "60", duration: { en: "60-minute session · 50-minute massage", de: "60-Minuten-Termin · 50-Minuten-Massage" },
      price: "50 €", laterPrice: "65 €", priceUntil: "2027-02-28",
      priceNote: { en: "Introductory price for sessions until 28 February 2027, then 65 €", de: "Kennenlernpreis für Termine bis einschließlich 28. Februar 2027, danach 65 €" } },
    { id: "90", duration: { en: "90-minute session · 80-minute massage", de: "90-Minuten-Termin · 80-Minuten-Massage" },
      price: "80 €", laterPrice: "95 €", priceUntil: "2027-02-28",
      priceNote: { en: "Introductory price for sessions until 28 February 2027, then 95 €", de: "Kennenlernpreis für Termine bis einschließlich 28. Februar 2027, danach 95 €" } }
  ],

  techniques: [
    { en: "Classic massage", de: "Klassische Massage" },
    { en: "Deep tissue", de: "Tiefenmassage" },
    { en: "Face massage", de: "Gesichtsmassage" },
    { en: "Back, neck & shoulders", de: "Massage für Rücken, Nacken und Schultern" },
    { en: "Legs & feet", de: "Bein- und Fußmassage" },
    { en: "Foot reflexology", de: "Fußreflexzonenmassage" },
    { en: "Thai massage", de: "Thaimassage" },
    { en: "Hawaiian Lomi Lomi", de: "Hawaiianische Lomi-Lomi-Massage" }
  ],

  /* FREE TIMES on the departure board. One line per time, either a part of the day:
       { date: "2026-12-07", slot: "morning" }      (slot: "morning", "afternoon" or "evening")
     or an exact time:
       { date: "2026-12-07", time: "18:30" }
     Optional: where: "home" or "studio" (leave it out to show no place).
     Times disappear by themselves at 20:00 the evening before
     (so there is time to reply and confirm). Leave the list empty [] to show
     "message me for a time" instead. */
  times: [
    { date: "2026-12-16", slot: "afternoon" },
    { date: "2026-12-17", slot: "afternoon" },
    { date: "2026-12-18", slot: "afternoon" },
    { date: "2026-12-21", slot: "afternoon" },
    { date: "2026-12-21", slot: "evening" },
    { date: "2026-12-22", slot: "evening" },
    { date: "2026-12-23", slot: "afternoon" },
    { date: "2026-12-25", slot: "afternoon" },
    { date: "2026-12-28", slot: "afternoon" },
    { date: "2026-12-29", slot: "evening" },
    { date: "2026-12-30", slot: "afternoon" }
  ],

  /* DISTRICTS and KIEZE in "Is your Kiez on my map?" and in the request form.
     covered: true  -> "yes, I come here"; false -> "not my usual area, just ask".
     A single Kiez can have its own covered: true (e.g. east Kreuzberg near Neukölln).
     colour: pink, blue, lavender, peach, sage, olive, teal or coral */
  districts: [
    { name: { en: "Neukölln", de: "Neukölln" }, covered: true,
      kieze: [
        { name: "Reuterkiez", colour: "lavender" },
        { name: "Donaukiez", colour: "teal" },
        { name: "Wildenbruchkiez", colour: "olive" },
        { name: "Harzer Kiez", colour: "blue" },
        { name: "Schillerkiez", colour: "pink" },
        { name: "Rollbergkiez", colour: "olive" },
        { name: "Rixdorf", colour: "pink" },
        { name: "Körnerkiez", colour: "blue" },
        { name: "Warthekiez", colour: "sage" },
        { name: "Kranoldkiez", colour: "olive" },
        { name: "Flughafenkiez", colour: "blue" },
        { name: "Germaniagarten", colour: "peach" },
        { name: "Köllnische Heide", colour: "teal" },
        { name: "Britz", colour: "sage" }
      ] },
    { name: { en: "Kreuzberg", de: "Kreuzberg" }, covered: true,
      kieze: [
        { name: "SO36", colour: "pink" },
        { name: "Kotti", colour: "peach" },
        { name: "Wrangelkiez", colour: "coral" },
        { name: "Graefekiez", colour: "blue" },
        { name: "Bergmannkiez", colour: "coral" },
        { name: "Südstern", colour: "peach" },
        { name: "Mittenwalder Kiez", colour: "teal" },
        { name: "Am Urban", colour: "lavender" },
        { name: "Wassertorkiez", colour: "sage" },
        { name: "Alte Jakobstraße", colour: "olive" },
        { name: "Luisenstadt", colour: "peach" },
        { name: "Großbeerenkiez", colour: "blue" },
        { name: "Mehringplatz", colour: "coral" },
        { name: "Südliche Friedrichstadt", colour: "blue" }
      ] },
    { name: { en: "Treptow", de: "Treptow" }, covered: true,
      kieze: [
        { name: "Alt-Treptow", colour: "olive" },
        { name: "Kungerkiez", colour: "lavender" },
        { name: "Malerviertel", colour: "coral" },
        { name: "Plänterwald", colour: "peach" }
      ] },
    { name: { en: "Friedrichshain", de: "Friedrichshain" }, covered: true,
      kieze: [
        { name: "Boxhagener Platz", colour: "peach" },
        { name: "Samariterkiez", colour: "blue" },
        { name: "Travekiez", colour: "lavender" },
        { name: "Weberwiese", colour: "olive" },
        { name: "Andreaskiez", colour: "sage" },
        { name: "Karl-Marx-Allee", colour: "coral" },
        { name: "Petersburger Platz", colour: "lavender" },
        { name: "Mediaspree", colour: "blue" },
        { name: "Ostkreuz", colour: "blue" },
        { name: "Rudolfkiez", colour: "lavender" },
        { name: "Stralau", colour: "blue" },
        { name: "Palisadenstraße", colour: "olive" },
        { name: "Berolinakiez", colour: "lavender" },
        { name: "Alter Schlachthof", colour: "coral" }
      ] },
    { name: { en: "Schöneberg & Friedenau", de: "Schöneberg & Friedenau" }, covered: false,
      kieze: [
        { name: "Nollendorfkiez", colour: "pink", covered: true },
        { name: "Winterfeldtkiez", colour: "blue", covered: true },
        { name: "Goltzstraßenkiez", colour: "pink", covered: true },
        { name: "Bayerisches Viertel", colour: "blue" },
        { name: "Akazienkiez", colour: "peach", covered: true },
        { name: "Rote Insel", colour: "coral", covered: true },
        { name: "Crellekiez", colour: "blue", covered: true },
        { name: "Bülowbogen", colour: "olive", covered: true },
        { name: "Kulmer Kiez", colour: "lavender", covered: true },
        { name: "Friedenau", colour: "peach" },
        { name: "Rheingauviertel", colour: "pink" }
      ] },
    { name: { en: "Mitte, Wedding & Moabit", de: "Mitte, Wedding & Moabit" }, covered: false,
      kieze: [
        { name: "Spandauer Vorstadt", colour: "blue", covered: true },
        { name: "Rosenthaler Vorstadt", colour: "coral" },
        { name: "Brunnenviertel", colour: "blue" },
        { name: "Sprengelkiez", colour: "peach" },
        { name: "Brüsseler Kiez", colour: "pink" },
        { name: "Antonkiez", colour: "sage" },
        { name: "Moabit", colour: "peach" },
        { name: "Beusselkiez", colour: "pink" },
        { name: "Hansaviertel", colour: "blue" },
        { name: "Nikolaiviertel", colour: "blue", covered: true },
        { name: "Fischerinsel", colour: "pink", covered: true },
        { name: "Spittelmarkt", colour: "sage", covered: true },
        { name: "Heinrich-Heine-Viertel", colour: "blue", covered: true },
        { name: "Köllnischer Park", colour: "lavender", covered: true }
      ] },
    { name: { en: "Prenzlauer Berg", de: "Prenzlauer Berg" }, covered: false,
      kieze: [
        { name: "Kollwitzkiez", colour: "coral", covered: true },
        { name: "Helmholtzkiez", colour: "olive" },
        { name: "Winsviertel", colour: "blue", covered: true },
        { name: "Bötzowviertel", colour: "pink", covered: true },
        { name: "Arkonakiez", colour: "peach" },
        { name: "Teutoburger Kiez", colour: "lavender" },
        { name: "Gleimviertel", colour: "peach" },
        { name: "Humannkiez", colour: "pink" },
        { name: "Grüne Stadt", colour: "lavender" },
        { name: "Mühlenviertel", colour: "teal" },
        { name: "Ostseeplatz", colour: "blue" },
        { name: "Blumenviertel", colour: "peach" }
      ] },
    { name: { en: "Charlottenburg & Wilmersdorf", de: "Charlottenburg & Wilmersdorf" }, covered: false,
      kieze: [
        { name: "Klausenerplatzkiez", colour: "blue" },
        { name: "Savignyplatz", colour: "coral" },
        { name: "Lietzenseekiez", colour: "peach" },
        { name: "Westend", colour: "lavender" },
        { name: "Ludwigkirchkiez", colour: "pink" },
        { name: "Güntzelkiez", colour: "blue" },
        { name: "Jesselkiez", colour: "coral" },
        { name: "Alt-Wilmersdorf", colour: "peach" },
        { name: "Halensee", colour: "blue" },
        { name: "Schmargendorf", colour: "olive" },
        { name: "Grunewald", colour: "sage" }
      ] }
  ],

  focus: [
    { id: "relax", en: "Deep relaxation", de: "Tiefe Entspannung" },
    { id: "back", en: "Back, neck & shoulders", de: "Rücken, Nacken, Schultern" },
    { id: "legs", en: "Legs & feet", de: "Beine und Füße" },
    { id: "sport", en: "After sport", de: "Nach dem Sport" },
    { id: "unsure", en: "Not sure yet, let's talk", de: "Noch unsicher, besprechen wir vor Ort" }
  ]
};
