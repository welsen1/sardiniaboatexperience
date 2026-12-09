/* =====================================================================
   CONTENT – everything you will want to change lives in this file.
   ===================================================================== */

/* 1) CONTACT ----------------------------------------------------------
   whatsapp: international number, digits only (e.g. "393401234567")   */
window.SITE = {
  whatsapp: "",            // TODO: WhatsApp number
  email: "",               // TODO: e-mail address
  facebook: "https://www.facebook.com/share/1EDT4JqFuF/"
};

/* 2) GALLERY ----------------------------------------------------------
   Put the files in assets/img/ or assets/video/ and list them here.
   size: "" | "wide" | "tall"                                           */
window.GALLERY = [
  { src: "assets/img/gallery-1.jpg", size: "wide" },
  { src: "assets/img/gallery-2.jpg" },
  { src: "assets/img/gallery-3.jpg", size: "tall" },
  { src: "assets/video/gallery-1.mp4", size: "tall" },
  { src: "assets/img/gallery-4.jpg" },
  { src: "assets/img/gallery-5.jpg", size: "wide" },
  { src: "assets/img/gallery-6.jpg" },
  { src: "assets/img/gallery-7.jpg" }
];

/* 3) REVIEWS ----------------------------------------------------------
   Copy the real reviews from the Facebook page here, word for word.
   Example:
   { name: "Anna", text: "The best day of our holiday!", stars: 5, source: "Facebook" },
*/
window.REVIEWS = [
];

/* 4) TRANSLATIONS -----------------------------------------------------
   English is written directly in index.html.                          */
window.I18N = {
  de: {
    "nav.about": "Über uns",
    "nav.experiences": "Erlebnisse",
    "nav.gallery": "Eindrücke",
    "nav.reviews": "Bewertungen",
    "nav.contact": "Tag planen",
    "hero.eyebrow": "Von Einheimischen · Sardinien",
    "hero.title": "Sardinien, so wie wir es kennen.",
    "hero.lead": "Du möchtest eine unvergessliche Zeit auf einem Boot rund um Sardinien erleben und unsere wunderschöne Insel so intensiv wie möglich entdecken? Melde dich – wir organisieren das ganze Erlebnis für dich.",
    "hero.cta": "Erlebnis planen",
    "hero.cta2": "Mehr entdecken",
    "about.eyebrow": "Wer wir sind",
    "about.title": "Ein kleines Team von Insulanern – mit den besten Kontakten.",
    "about.p1": "Wir sind auf Sardinien geboren und aufgewachsen. Wir wissen, wie schwer es ist, bei so vielen Besuchern ein wirklich authentisches, wunderschönes Erlebnis zu finden.",
    "about.p2": "Genau deshalb arbeiten wir mit ausgewählten lokalen Partnern zusammen – Skippern, Fischern, Köchen und Guides, die wir seit Jahren kennen. Gemeinsam machen wir Momente möglich, die in keinem Reiseführer stehen.",
    "about.c1": "Geheimtipps, fernab der Massen",
    "about.c2": "Nur vertrauenswürdige lokale Partner",
    "about.c3": "Alles organisiert – du genießt einfach",
    "about.badge1": "100%",
    "about.badge2": "lokal",
    "exp.eyebrow": "Erlebnisse",
    "exp.title": "Dein Tag auf dem Wasser, ganz nach deinen Wünschen.",
    "exp.lead": "Jedes Erlebnis planen wir individuell – erzähl uns, wovon du träumst, und wir machen es möglich.",
    "exp.1.t": "Privater Bootstag",
    "exp.1.d": "Ein Boot nur für dich, deine Familie oder Freunde – mit einem einheimischen Skipper, der weiß, wo das Wasser am klarsten ist.",
    "exp.2.t": "Versteckte Buchten & Schnorcheln",
    "exp.2.d": "Türkisfarbene Buchten, die man nur vom Meer aus erreicht. Schwimmen, schnorcheln und die Stille genießen.",
    "exp.3.t": "Sonnenuntergang & Aperitivo",
    "exp.3.d": "Goldene Stunde auf dem Meer mit sardischem Wein und lokalen Spezialitäten an Bord.",
    "exp.4.t": "Erlebnisse auf der Insel",
    "exp.4.d": "Mehr als nur Boot: Kulinarik, Kultur und Natur mit unseren Partnern auf der ganzen Insel.",
    "steps.eyebrow": "So funktioniert's",
    "steps.title": "In drei Schritten zu deinem perfekten Tag.",
    "steps.1.t": "Erzähl uns deine Wünsche",
    "steps.1.d": "Reisedaten, Gruppengröße, was du liebst – eine kurze Nachricht genügt.",
    "steps.2.t": "Wir planen alles",
    "steps.2.d": "Wir wählen das passende Boot, die Route und die Partner aus und schicken dir ein persönliches Angebot.",
    "steps.3.t": "Du genießt Sardinien",
    "steps.3.d": "Steig an Bord und erlebe die Insel wie ein Einheimischer.",
    "gal.eyebrow": "Eindrücke",
    "gal.title": "Momente von unserer Insel.",
    "rev.eyebrow": "Bewertungen",
    "rev.title": "Das sagen unsere Gäste.",
    "rev.more": "Alle Bewertungen auf Facebook lesen →",
    "rev.empty": "Hier erscheinen bald die Bewertungen unserer Gäste.",
    "con.eyebrow": "Lass uns gemeinsam planen",
    "con.title": "Bereit für dein Sardinien-Abenteuer?",
    "con.lead": "Melde dich gerne bei uns – wir antworten dir persönlich und helfen dir, das ganze Erlebnis zu organisieren.",
    "form.name": "Name",
    "form.date": "Wunschdatum",
    "form.guests": "Personen",
    "form.type": "Erlebnis",
    "form.other": "Etwas anderes",
    "form.msg": "Deine Wünsche",
    "form.msgph": "Erzähl uns, wovon du träumst…",
    "form.wa": "Per WhatsApp senden",
    "form.mail": "Per E-Mail senden",
    "foot.tag": "Mit Liebe gemacht von Einheimischen auf Sardinien.",
    "foot.imprint": "Impressum",
    "foot.privacy": "Datenschutz"
  },
  it: {
    "nav.about": "Chi siamo",
    "nav.experiences": "Esperienze",
    "nav.gallery": "Impressioni",
    "nav.reviews": "Recensioni",
    "nav.contact": "Organizza",
    "hero.eyebrow": "Fatto da sardi · Sardegna",
    "hero.title": "La Sardegna, come la conosciamo noi.",
    "hero.lead": "Vuoi vivere una giornata indimenticabile in barca intorno alla Sardegna e scoprire il più possibile della nostra bellissima isola? Contattaci – organizziamo noi tutta l'esperienza per te.",
    "hero.cta": "Organizza la tua esperienza",
    "hero.cta2": "Scopri di più",
    "about.eyebrow": "Chi siamo",
    "about.title": "Un piccolo team di isolani – con i migliori contatti.",
    "about.p1": "Siamo nati e cresciuti in Sardegna. Sappiamo quanto sia difficile vivere un'esperienza davvero autentica quando l'isola è piena di visitatori.",
    "about.p2": "Per questo collaboriamo con partner locali selezionati – skipper, pescatori, cuochi e guide che conosciamo da anni. Insieme rendiamo possibili momenti che non troverai in nessuna guida.",
    "about.c1": "Posti segreti, lontano dalla folla",
    "about.c2": "Solo partner locali di fiducia",
    "about.c3": "Tutto organizzato – tu ti godi il momento",
    "about.badge1": "100%",
    "about.badge2": "locale",
    "exp.eyebrow": "Esperienze",
    "exp.title": "La tua giornata in mare, a modo tuo.",
    "exp.lead": "Ogni esperienza è pensata su misura – raccontaci il tuo sogno e lo realizziamo.",
    "exp.1.t": "Giornata in barca privata",
    "exp.1.d": "Una barca solo per te, la tua famiglia o i tuoi amici – con uno skipper locale che sa dove l'acqua è più limpida.",
    "exp.2.t": "Calette nascoste & snorkeling",
    "exp.2.d": "Baie turchesi raggiungibili solo dal mare. Nuota, fai snorkeling e goditi il silenzio.",
    "exp.3.t": "Tramonto & aperitivo",
    "exp.3.d": "L'ora d'oro in mare con vino sardo e specialità locali a bordo.",
    "exp.4.t": "Esperienze sull'isola",
    "exp.4.d": "Oltre la barca: cibo, cultura e natura con i nostri partner in tutta l'isola.",
    "steps.eyebrow": "Come funziona",
    "steps.title": "Tre passi verso la tua giornata perfetta.",
    "steps.1.t": "Raccontaci i tuoi desideri",
    "steps.1.d": "Date, numero di persone, cosa ami – basta un breve messaggio.",
    "steps.2.t": "Organizziamo tutto",
    "steps.2.d": "Scegliamo la barca, il percorso e i partner giusti e ti inviamo una proposta personale.",
    "steps.3.t": "Ti godi la Sardegna",
    "steps.3.d": "Sali a bordo e vivi l'isola come un sardo.",
    "gal.eyebrow": "Impressioni",
    "gal.title": "Momenti dalla nostra isola.",
    "rev.eyebrow": "Recensioni",
    "rev.title": "Cosa dicono i nostri ospiti.",
    "rev.more": "Leggi tutte le recensioni su Facebook →",
    "rev.empty": "Qui troverai presto le recensioni dei nostri ospiti.",
    "con.eyebrow": "Organizziamo insieme",
    "con.title": "Pronto per la tua avventura in Sardegna?",
    "con.lead": "Scrivici – ti risponderemo personalmente e ti aiuteremo a organizzare tutta l'esperienza.",
    "form.name": "Nome",
    "form.date": "Data preferita",
    "form.guests": "Persone",
    "form.type": "Esperienza",
    "form.other": "Altro",
    "form.msg": "I tuoi desideri",
    "form.msgph": "Raccontaci il tuo sogno…",
    "form.wa": "Invia via WhatsApp",
    "form.mail": "Invia via e-mail",
    "foot.tag": "Fatto con amore da sardi in Sardegna.",
    "foot.imprint": "Note legali",
    "foot.privacy": "Privacy"
  }
};
