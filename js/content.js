/* =====================================================================
   CONTENT – everything you will want to change lives in this file.
   ===================================================================== */

/* 1) CONTACT ----------------------------------------------------------
   whatsapp: international number, digits only (e.g. "393401234567")   */
window.SITE = {
  whatsapp: "393476809769",                     // main number (form + buttons)
  whatsapp2: "393291148733",                    // second number (shown in contact)
  email: "sardiniaboatexperience@gmail.com",
  facebook: "https://www.facebook.com/share/1EDT4JqFuF/"
};

/* 2) GALLERY ----------------------------------------------------------
   Put the files in assets/img/ or assets/video/ and list them here.
   size: "" | "wide" | "tall"                                           */
window.GALLERY = [
  { src: "assets/img/sailing-ship.jpg", size: "wide" },
  { src: "assets/img/wooden-boat.jpg", size: "tall" },
  { src: "assets/img/yacht-aerial.jpg" },
  { src: "assets/img/fruit-table.jpg", size: "tall" },
  { src: "assets/img/rocks-aerial.jpg", size: "wide" },
  { src: "assets/img/deck-table.jpg" },
  { src: "assets/img/sup-kayak.jpg", size: "wide" },
  { src: "assets/img/sailboat-aerial.jpg" },
  { src: "assets/img/island-aerial.jpg", size: "wide" },
  { src: "assets/img/catamarans.jpg" },
  { src: "assets/img/bay-aerial.jpg", size: "wide" },
  { src: "assets/img/horse-2.jpg" },
  { src: "assets/img/powercat-beach.jpg", size: "tall" },
  { src: "assets/img/cat-sail.jpg", size: "tall" },
  { src: "assets/img/cook-malloreddus.jpg" },
  { src: "assets/img/cat-platter.jpg", size: "wide" },
  { src: "assets/img/cook-tiramisu.jpg" },
  { src: "assets/img/cook-house.jpg" },
  { src: "assets/img/catamaran.jpg", size: "wide" },
  { src: "assets/img/cook-table.jpg", size: "wide" },
  { src: "assets/img/cook-bruschetta.jpg", size: "tall" },
  { src: "assets/img/cat-jump.jpg" },
  { src: "assets/img/cook-gnocchetti.jpg" },
  { src: "assets/img/sailboat.jpg", size: "wide" },
  { src: "assets/img/cook-antipasti.jpg" }
  // Videos: { src: "assets/video/name.mp4", size: "tall" }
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
  en: {
    "about.badge2": "recommended",
    "hero.eyebrow": "Live Sardinia, feel the experience",
    "land.eyebrow": "Beyond the boat",
    "land.title": "Sardinia is so much more than beaches.",
    "land.lead": "Authentic experiences between crystal-clear sea, unspoiled nature and local traditions – all around the island. Choose your adventure!",
    "land.1.t": "Cooking class", "land.1.d": "Learn the secrets of Sardinian cuisine and prepare typical dishes using local ingredients.",
    "land.2.t": "Private vineyard tours", "land.2.d": "Visit local wineries with us and taste the wines of the island where they are made.",
    "land.3.t": "Horse riding", "land.3.d": "Explore breathtaking landscapes on horseback, between sea, nature and panoramic trails.",
    "land.4.t": "Quad tour", "land.4.d": "Adventure and adrenaline discovering Sardinia's wildest and most spectacular corners.",
    "land.5.t": "Discovering natural pools", "land.5.d": "Relax and be enchanted by the most beautiful natural pools in Ogliastra.",
    "land.6.t": "Tour 4x4", "land.6.d": "Explore the most authentic Sardinia on comfortable 4x4 vehicles, through mountains, beaches and unique landscapes.",
    "cat.eyebrow": "Catamaran tour specialists",
    "cat.title": "Sail to the most beautiful islands of Sardinia.",
    "cat.d": "A private catamaran day: anchor in turquoise bays, jump into the sea, snorkel and enjoy local flavours while surrounded by the sea.",
    "cat.cta": "Ask for your catamaran day", "cat.opt": "Catamaran tour"
  },
  de: {
    "about.p3": "Über die Jahre haben wir die besten Bootstouren und Aktivitäten auf Sardinien ausgewählt. Viele Gäste kommen jedes Jahr wieder und folgen unseren Empfehlungen für die schönsten Erlebnisse ihres Urlaubs.",
    "rev.sum": "unserer Gäste empfehlen uns – basierend auf 37 Bewertungen auf Facebook.",
    "con.base": "Mit Sitz in Olbia · Erlebnisse auf der ganzen Insel",
    "con.lang": "Wir sprechen Englisch, Italienisch und Spanisch",
    "hero.eyebrow": "Live Sardinia, feel the experience",
    "land.5.t": "Natürliche Pools entdecken", "land.5.d": "Entspannen und staunen an den schönsten natürlichen Wasserbecken der Ogliastra.",
    "land.6.t": "4x4-Tour", "land.6.d": "Das ursprünglichste Sardinien im komfortablen Geländewagen entdecken – durch Berge, an Strände und einzigartige Landschaften.",
    "cat.eyebrow": "Katamaran-Spezialisten", "cat.title": "Segle zu den schönsten Inseln Sardiniens.",
    "cat.d": "Ein privater Tag auf dem Katamaran: in türkisfarbenen Buchten ankern, ins Meer springen, schnorcheln und lokale Köstlichkeiten mitten auf dem Meer genießen.",
    "cat.cta": "Katamaran-Tag anfragen", "cat.opt": "Katamaran-Tour",
    "nav.tour": "Bootstour", "nav.boats": "Boote", "nav.land": "Aktivitäten", "nav.gallery": "Eindrücke", "nav.contact": "Jetzt buchen",
    "hero.eyebrow": "Bootstour-Spezialisten · Golf von Orosei",
    "hero.title": "Sardinien, so wie wir es kennen.",
    "hero.lead": "Du möchtest eine unvergessliche Zeit auf einem Boot rund um Sardinien erleben und unsere wunderschöne Insel so intensiv wie möglich entdecken? Melde dich – wir organisieren das ganze Erlebnis für dich.",
    "hero.cta": "Erlebnis planen", "hero.cta2": "Zur Bootstour",
    "about.eyebrow": "Frag die Einheimischen",
    "about.title": "Ein kleines Team von Insulanern – mit den besten Kontakten.",
    "about.p1": "Wir sind auf Sardinien geboren und aufgewachsen. Wir wissen, wie schwer es ist, bei so vielen Besuchern ein wirklich authentisches, wunderschönes Erlebnis zu finden.",
    "about.p2": "Deshalb arbeiten wir mit ausgewählten lokalen Partnern – Skippern, Köchen, Winzern und Guides, die wir seit Jahren kennen. Buche direkt bei einem lokalen Unternehmen und entdecke Sardinien mit Menschen, die die Insel wirklich kennen und lieben.",
    "about.c1": "Geheimtipps, fernab der Massen", "about.c2": "Nur vertrauenswürdige lokale Partner", "about.c3": "Alles organisiert – du genießt einfach",
    "about.badge1": "100%", "about.badge2": "empfohlen",
    "tour.eyebrow": "Unser Highlight",
    "tour.title": "Ein unvergesslicher Bootstag im Golf von Orosei.",
    "tour.lead": "Versteckte Buchten, kristallklares Wasser und atemberaubende Klippen. Schwimmen, schnorcheln, fotografieren und im Paradies entspannen.",
    "tour.s0.t": "Start: Hafen von Arbatax",
    "tour.s1.d": "Berühmt für den weißen Sandstrand und die beeindruckenden Höhlen.",
    "tour.s2.d": "Einer der schönsten Strände des Mittelmeers – mit türkisfarbenem Wasser und feinen Kieseln.",
    "tour.s3.t": "Piscina di Venere", "tour.s3.d": "Ein natürliches Becken mit kristallklarem Wasser – perfekt für ein erfrischendes Bad.",
    "tour.s4.d": "Ein ikonischer Ort, nur über das Meer oder zu Fuß erreichbar, berühmt für seinen natürlichen Felsbogen.",
    "tour.inc": "Inklusive", "tour.i1": "Skipper & Treibstoff", "tour.i2": "Aperitivo mit lokalen Produkten", "tour.i3": "Softdrinks, Wasser, Wein, Bier", "tour.i4": "Schnorchelausrüstung", "tour.i5": "Versicherung",
    "tour.prac": "Praktische Infos", "tour.f1": "Abfahrt", "tour.f2": "Dauer", "tour.f2v": "Ganzer Tag (ca. 8 Stunden)", "tour.f3": "Sprachen", "tour.f3v": "Englisch, Italienisch", "tour.f4": "Mitbringen", "tour.f4v": "Badesachen, Handtuch, Sonnencreme, Kamera",
    "boats.eyebrow": "Unsere Boote", "boats.title": "Das passende Boot für jede Gruppe.",
    "boats.lead": "Geräumig und komfortabel, mit festem Sonnendach – Aperitivo und Getränke sind immer inklusive.",
    "boats.12": "Bis zu 12 Gäste", "boats.45": "Bis zu 45 Gäste",
    "land.eyebrow": "Mehr als Boot", "land.title": "Sardinien ist so viel mehr als Strände.",
    "land.lead": "Authentische Erlebnisse zwischen kristallklarem Meer, unberührter Natur und lokalen Traditionen – auf der ganzen Insel. Wähle dein Abenteuer!",
    "land.1.t": "Kochkurs", "land.1.d": "Lerne die Geheimnisse der sardischen Küche kennen und bereite typische Gerichte mit lokalen Zutaten zu.",
    "land.2.t": "Private Weingut-Touren", "land.2.d": "Besuche mit uns lokale Weingüter und probiere die Weine der Insel dort, wo sie entstehen.",
    "land.3.t": "Ausritte", "land.3.d": "Atemberaubende Landschaften hoch zu Ross – zwischen Meer, Natur und Panoramawegen.",
    "land.4.t": "Quad-Tour", "land.4.d": "Abenteuer und Adrenalin in den wildesten und spektakulärsten Ecken Sardiniens.",
    "steps.eyebrow": "So funktioniert's", "steps.title": "In drei Schritten zu deinem perfekten Tag.",
    "steps.1.t": "Erzähl uns deine Wünsche", "steps.1.d": "Reisedaten, Gruppengröße, was du liebst – eine kurze WhatsApp genügt.",
    "steps.2.t": "Wir planen alles", "steps.2.d": "Wir wählen das passende Boot, die Route und die Partner aus und schicken dir ein persönliches Angebot.",
    "steps.3.t": "Du genießt Sardinien", "steps.3.d": "Steig an Bord und erlebe die Insel wie ein Einheimischer.",
    "gal.eyebrow": "Eindrücke", "gal.title": "Momente von unserer Insel.",
    "rev.eyebrow": "Bewertungen", "rev.title": "Das sagen unsere Gäste.", "rev.more": "Alle Bewertungen auf Facebook lesen →", "rev.empty": "Hier erscheinen bald die Bewertungen unserer Gäste.",
    "con.eyebrow": "Buche deine private Bootstour frühzeitig", "con.title": "Bereit für dein Sardinien-Abenteuer?",
    "con.lead": "Melde dich gerne bei uns – wir antworten dir persönlich und helfen dir, das ganze Erlebnis zu organisieren.",
    "form.name": "Name", "form.date": "Wunschdatum", "form.guests": "Personen", "form.type": "Erlebnis", "form.o1": "Bootstour Golf von Orosei", "form.other": "Etwas anderes",
    "form.msg": "Deine Wünsche", "form.msgph": "Erzähl uns, wovon du träumst…", "form.wa": "Per WhatsApp senden", "form.mail": "Per E-Mail senden",
    "foot.imprint": "Impressum", "foot.privacy": "Datenschutz"
  },
  it: {
    "about.p3": "Negli anni abbiamo selezionato i migliori tour in barca e le migliori attività in Sardegna. Molti clienti ci scelgono ogni anno e seguono i nostri consigli per le attività più belle della loro vacanza.",
    "rev.sum": "dei nostri ospiti ci consiglia – su 37 recensioni su Facebook.",
    "con.base": "Con sede a Olbia · esperienze in tutta la Sardegna",
    "con.lang": "Parliamo inglese, italiano e spagnolo",
    "hero.eyebrow": "Live Sardinia, feel the experience",
    "land.5.t": "Alla scoperta delle piscine naturali", "land.5.d": "Rilassati e lasciati incantare dalle più belle piscine naturali dell'Ogliastra.",
    "land.6.t": "Tour in 4x4", "land.6.d": "Scopri la Sardegna più autentica a bordo di comodi fuoristrada, tra montagne, spiagge e paesaggi unici.",
    "cat.eyebrow": "Specialisti in tour in catamarano", "cat.title": "Naviga verso le isole più belle della Sardegna.",
    "cat.d": "Una giornata privata in catamarano: ancora in baie turchesi, tuffi, snorkeling e sapori locali circondati dal mare.",
    "cat.cta": "Richiedi la tua giornata in catamarano", "cat.opt": "Tour in catamarano",
    "nav.tour": "Tour in barca", "nav.boats": "Barche", "nav.land": "Attività", "nav.gallery": "Impressioni", "nav.contact": "Prenota",
    "hero.eyebrow": "Specialisti in tour in barca · Golfo di Orosei",
    "hero.title": "La Sardegna, come la conosciamo noi.",
    "hero.lead": "Vuoi vivere una giornata indimenticabile in barca intorno alla Sardegna e scoprire il più possibile della nostra bellissima isola? Contattaci – organizziamo noi tutta l'esperienza per te.",
    "hero.cta": "Organizza la tua esperienza", "hero.cta2": "Scopri il tour",
    "about.eyebrow": "Chiedi ai locali",
    "about.title": "Un piccolo team di isolani – con i migliori contatti.",
    "about.p1": "Siamo nati e cresciuti in Sardegna. Sappiamo quanto sia difficile vivere un'esperienza davvero autentica quando l'isola è piena di visitatori.",
    "about.p2": "Per questo collaboriamo con partner locali selezionati – skipper, cuochi, viticoltori e guide che conosciamo da anni. Prenota direttamente con un'azienda locale e scopri la Sardegna con chi la conosce e la ama davvero.",
    "about.c1": "Posti segreti, lontano dalla folla", "about.c2": "Solo partner locali di fiducia", "about.c3": "Tutto organizzato – tu ti godi il momento",
    "about.badge1": "100%", "about.badge2": "consigliati",
    "tour.eyebrow": "La nostra giornata", "tour.title": "Un'esperienza indimenticabile nel Golfo di Orosei.",
    "tour.lead": "Calette nascoste, acque cristalline e scogliere mozzafiato. Nuota, fai snorkeling, scatta foto e rilassati in paradiso.",
    "tour.s0.t": "Partenza: Porto di Arbatax",
    "tour.s1.d": "Famosa per la spiaggia di sabbia bianca e le splendide grotte.",
    "tour.s2.d": "Una delle spiagge più belle del Mediterraneo, con acque turchesi e ciottoli finissimi.",
    "tour.s3.t": "Piscina di Venere", "tour.s3.d": "Una piscina naturale di acqua cristallina, perfetta per un bagno rinfrescante.",
    "tour.s4.d": "Un luogo iconico, raggiungibile solo via mare o a piedi, famoso per il suo arco naturale.",
    "tour.inc": "Cosa è incluso", "tour.i1": "Skipper e carburante", "tour.i2": "Aperitivo con prodotti locali", "tour.i3": "Bibite, acqua, vino, birra", "tour.i4": "Attrezzatura da snorkeling", "tour.i5": "Assicurazione",
    "tour.prac": "Info pratiche", "tour.f1": "Partenza", "tour.f2": "Durata", "tour.f2v": "Giornata intera (circa 8 ore)", "tour.f3": "Lingue", "tour.f3v": "Inglese, italiano", "tour.f4": "Da portare", "tour.f4v": "Costume, asciugamano, crema solare, macchina fotografica",
    "boats.eyebrow": "Le nostre barche", "boats.title": "La barca giusta per ogni gruppo.",
    "boats.lead": "Spaziose e comode, con tettoia fissa – aperitivo e bevande sempre inclusi.",
    "boats.12": "Fino a 12 ospiti", "boats.45": "Fino a 45 ospiti",
    "land.eyebrow": "Oltre la barca", "land.title": "La Sardegna è molto più delle sue spiagge.",
    "land.lead": "Esperienze autentiche tra mare cristallino, natura incontaminata e tradizioni locali – in tutta l'isola. Scegli la tua avventura!",
    "land.1.t": "Corso di cucina", "land.1.d": "Scopri i segreti della cucina sarda e prepara piatti tipici con ingredienti locali.",
    "land.2.t": "Tour privati in cantina", "land.2.d": "Visita con noi le cantine locali e assaggia i vini dell'isola dove nascono.",
    "land.3.t": "Passeggiate a cavallo", "land.3.d": "Esplora paesaggi mozzafiato a cavallo, tra mare, natura e sentieri panoramici.",
    "land.4.t": "Tour in quad", "land.4.d": "Avventura e adrenalina alla scoperta degli angoli più selvaggi e spettacolari della Sardegna.",
    "steps.eyebrow": "Come funziona", "steps.title": "Tre passi verso la tua giornata perfetta.",
    "steps.1.t": "Raccontaci i tuoi desideri", "steps.1.d": "Date, numero di persone, cosa ami – basta un breve messaggio WhatsApp.",
    "steps.2.t": "Organizziamo tutto", "steps.2.d": "Scegliamo la barca, il percorso e i partner giusti e ti inviamo una proposta personale.",
    "steps.3.t": "Ti godi la Sardegna", "steps.3.d": "Sali a bordo e vivi l'isola come un sardo.",
    "gal.eyebrow": "Impressioni", "gal.title": "Momenti dalla nostra isola.",
    "rev.eyebrow": "Recensioni", "rev.title": "Cosa dicono i nostri ospiti.", "rev.more": "Leggi tutte le recensioni su Facebook →", "rev.empty": "Qui troverai presto le recensioni dei nostri ospiti.",
    "con.eyebrow": "Prenota in anticipo il tuo tour privato", "con.title": "Pronto per la tua avventura in Sardegna?",
    "con.lead": "Scrivici – ti risponderemo personalmente e ti aiuteremo a organizzare tutta l'esperienza.",
    "form.name": "Nome", "form.date": "Data preferita", "form.guests": "Persone", "form.type": "Esperienza", "form.o1": "Tour in barca Golfo di Orosei", "form.other": "Altro",
    "form.msg": "I tuoi desideri", "form.msgph": "Raccontaci il tuo sogno…", "form.wa": "Invia via WhatsApp", "form.mail": "Invia via e-mail",
    "foot.imprint": "Note legali", "foot.privacy": "Privacy"
  }
};
