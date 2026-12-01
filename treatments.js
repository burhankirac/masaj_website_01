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
    name: { en: "The Slow Space Massage", de: "Die Slow Space Massage" },
  },

  /* SESSIONS: the lengths and prices shown on the page and in the request form.
     priceNote is optional (leave it out for no note). */
  sessions: [
    { id: "60", duration: { en: "60-minute session · 50 min massage", de: "60-Minuten-Termin · 50 Min Massage" },
      price: "50 €", priceNote: { en: "Get-to-know price until 28 February 2027, then 65 €", de: "Kennenlernpreis bis 28. Februar 2027, danach 65 €" } },
    { id: "90", duration: { en: "90-minute session · 80 min massage", de: "90-Minuten-Termin · 80 Min Massage" },
      price: "80 €", priceNote: { en: "Get-to-know price until 28 February 2027, then 95 €", de: "Kennenlernpreis bis 28. Februar 2027, danach 95 €" } }
  ],

  techniques: [
    { en: "Classic massage", de: "Klassische Massage" },
    { en: "Back, neck & shoulders", de: "Rücken-Nacken-Schulter" },
    { en: "Face massage", de: "Gesichtsmassage" },
    { en: "Deep tissue", de: "Tiefenmassage" },
    { en: "Fascia massage", de: "Faszienmassage" },
    { en: "Sport massage", de: "Sportmassage" },
    { en: "Thai massage", de: "Thaimassage" },
    { en: "Hawaiian Lomi Lomi", de: "Hawaiianische Lomi-Lomi-Massage" },
    { en: "Foot reflexology", de: "Fußreflexzonenmassage" },
    { en: "Legs & feet", de: "Bein- und Fußmassage" }
  ],

  /* FREE TIMES on the departure board. One line per time, either a part of the day:
       { date: "2026-12-07", slot: "morning" }      (slot: "morning", "afternoon" or "evening")
     or an exact time:
       { date: "2026-12-07", time: "18:30" }
     Optional: where: "home" or "studio" (leave it out to show no place).
     Past times disappear by themselves. Leave the list empty [] to show
     "message me for a time" instead. */
  times: [
    { date: "2026-12-07", slot: "morning" },
    { date: "2026-12-07", slot: "afternoon" },
    { date: "2026-12-08", slot: "afternoon" },
    { date: "2026-12-08", slot: "evening" },
    { date: "2026-12-09", slot: "afternoon" },
    { date: "2026-12-10", slot: "morning" },
    { date: "2026-12-10", slot: "afternoon" },
    { date: "2026-12-11", slot: "morning" },
    { date: "2026-12-14", slot: "afternoon" },
    { date: "2026-12-15", slot: "morning" },
    { date: "2026-12-15", slot: "evening" },
    { date: "2026-12-16", slot: "afternoon" },
    { date: "2026-12-17", slot: "afternoon" },
    { date: "2026-12-18", slot: "afternoon" },
    { date: "2026-12-21", slot: "afternoon" },
    { date: "2026-12-22", slot: "afternoon" },
    { date: "2026-12-23", slot: "afternoon" },
    { date: "2026-12-24", slot: "afternoon" },
    { date: "2026-12-25", slot: "afternoon" }
  ],

  /* KIEZE in "Is your Kiez on my map?" and in the request form.
     colour: pink, blue, lavender, peach, sage, olive or teal */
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
  ],

  focus: [
    { id: "relax", en: "Deep relaxation", de: "Tiefe Entspannung" },
    { id: "back", en: "Back, neck & shoulders", de: "Rücken, Nacken, Schultern" },
    { id: "legs", en: "Legs & feet", de: "Beine und Füße" },
    { id: "sport", en: "After sport", de: "Nach dem Sport" },
    { id: "unsure", en: "Not sure yet, let's talk", de: "Noch unsicher, besprechen wir vor Ort" }
  ]
};
