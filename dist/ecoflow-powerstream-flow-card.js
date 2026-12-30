const CARD_VERSION = "0.5.0";

console.info(
  "%c ECOFLOW-POWERSTREAM-FLOW-CARD %c v" + CARD_VERSION + " ",
  "color:white;background:#1a6dd4;font-weight:700;",
  "color:#1a6dd4;background:white;font-weight:700;"
);

const EF_LANGNAMES = { en: "English", fr: "Français", de: "Deutsch", es: "Español", it: "Italiano", nl: "Nederlands" };

const EF_T = {
  en: {
    solar: "Solar", inverter: "Inverter", home: "Home", grid: "Grid", battery: "Battery", outputs: "Outputs",
    charging: "Charging", discharging: "Discharging", idle: "Idle", unavailable: "Unavailable",
    string1: "String 1", string2: "String 2", injected: "injected", of: "of",
    title: "Title", language: "Language", auto: "Auto",
    secSolar: "Solar", secInverter: "Inverter", secBattery: "Battery", secGrid: "Grid",
    secOutputs: "Outputs", secAppearance: "Appearance",
    solarEntity: "Total solar power", solar1Entity: "String 1 power", solar2Entity: "String 2 power", solar3Entity: "String 3 power", solar4Entity: "String 4 power",
    inverterEntity: "Inverter output to home", ratedPower: "Rated power (W)",
    batteryPowerEntity: "Battery power (signed)",
    batteryHint: "By default negative = charging, positive = discharging.",
    batteryInvert: "Reverse the battery sign", socEntity: "State of charge",
    batteryThroughName: "Microinverter it passes through", batteryThroughEntity: "Its AC output power",
    batteryThroughHint: "Draws the microinverter the second battery feeds the inverter through, instead of claiming it feeds it directly.",
    gridEntity: "Grid charging power",
    inverterDevice: "Inverter model", devPowerstream: "PowerStream", devStreamUltra: "STREAM Ultra", devIcon: "Icon",
    inverterHint: "A signed output sensor draws the link both ways: positive = the inverter feeds the house, negative = the mains feeds the inverter.",
    inverterInvert: "Reverse the inverter output sign",
    inverterSocEntity: "Built-in battery charge", inverterBatteryPowerEntity: "Built-in battery power (signed)",
    inverterBatteryHint: "On a STREAM, positive = charging, negative = discharging. Leave empty for a PowerStream, which has no battery of its own.",
    inverterBatteryInvert: "Reverse the built-in battery sign", inverterEnergyEntity: "Built-in battery stored energy",
    houseGridEntity: "House grid meter (signed)",
    houseGridHint: "Whole-house meter, such as a Shelly Pro 3EM at the panel. Positive = imported from the grid, negative = exported. Shown under the home node.",
    houseGridInvert: "Reverse the house meter sign",
    importing: "imported", exporting: "exported", stored: "stored",
    outputsEntity: "Pre-summed outputs sensor",
    outputEntities: "Output sensors (summed)",
    secConsumers: "Household loads", consumerEntities: "Metered plugs / loads", consumersHint: "Named loads the injection feeds, shown as chips off the home node. Informative only — nothing is subtracted, since no sensor measures the house. Up to 6.",
    smartPlugEntity: "Smart Plug loads", ledHint: "Drives the status LED: green while injecting (breathing when power goes to Smart Plugs), purple while the station charges, white when idle.",
    flowStyle: "Flow style", styleArrows: "Arrowheads", styleDashes: "Dashes",
    deviceStyle: "Node style", styleDevice: "Drawn devices", styleIcon: "Icons",
    animate: "Animate the flows", showStrings: "Show each string separately",
    dimInactive: "Dim inactive branches", decimals: "Decimals",
    clickable: "Open more-info when tapped",
    addEntity: "Add a sensor", remove: "Remove", none: "None",
    fillTitle: "EcoFlow sensors were found.", fillBtn: "Fill in automatically",
    filled: "Filled in:", fillNone: "Nothing more to fill in.",
    noSolar: "No solar entity configured",
  },
  fr: {
    solar: "Solaire", inverter: "Onduleur", home: "Maison", grid: "Réseau", battery: "Batterie", outputs: "Sorties",
    charging: "En charge", discharging: "En décharge", idle: "Au repos", unavailable: "Indisponible",
    string1: "String 1", string2: "String 2", injected: "injecté", of: "sur",
    title: "Titre", language: "Langue", auto: "Auto",
    secSolar: "Solaire", secInverter: "Onduleur", secBattery: "Batterie", secGrid: "Réseau",
    secOutputs: "Sorties", secAppearance: "Apparence",
    solarEntity: "Puissance solaire totale", solar1Entity: "Puissance string 1", solar2Entity: "Puissance string 2", solar3Entity: "Puissance string 3", solar4Entity: "Puissance string 4",
    inverterEntity: "Injection de l'onduleur vers la maison", ratedPower: "Puissance nominale (W)",
    batteryPowerEntity: "Puissance batterie (signée)",
    batteryHint: "Par défaut négatif = charge, positif = décharge.",
    batteryInvert: "Inverser le signe de la batterie", socEntity: "État de charge",
    batteryThroughName: "Micro-onduleur qu'elle traverse", batteryThroughEntity: "Sa puissance de sortie CA",
    batteryThroughHint: "Dessine le micro-onduleur que la batterie traverse pour alimenter l'onduleur, au lieu de prétendre qu'elle l'alimente directement.",
    gridEntity: "Puissance de charge depuis le réseau",
    inverterDevice: "Modèle d'onduleur", devPowerstream: "PowerStream", devStreamUltra: "STREAM Ultra", devIcon: "Icône",
    inverterHint: "Un capteur de sortie signé trace le lien dans les deux sens : positif = l'onduleur alimente la maison, négatif = le secteur alimente l'onduleur.",
    inverterInvert: "Inverser le signe de la sortie onduleur",
    inverterSocEntity: "Charge de la batterie intégrée", inverterBatteryPowerEntity: "Puissance de la batterie intégrée (signée)",
    inverterBatteryHint: "Sur un STREAM, positif = charge, négatif = décharge. À laisser vide pour une PowerStream, qui n'a pas de batterie.",
    inverterBatteryInvert: "Inverser le signe de la batterie intégrée", inverterEnergyEntity: "Énergie stockée dans la batterie intégrée",
    houseGridEntity: "Compteur réseau de la maison (signé)",
    houseGridHint: "Compteur général, par exemple un Shelly Pro 3EM au tableau. Positif = soutiré au réseau, négatif = injecté. Affiché sous le nœud Maison.",
    houseGridInvert: "Inverser le signe du compteur maison",
    importing: "soutiré", exporting: "injecté", stored: "stocké",
    outputsEntity: "Capteur de sorties déjà totalisé",
    outputEntities: "Capteurs de sortie (additionnés)",
    secConsumers: "Consommateurs maison", consumerEntities: "Prises / charges mesurées", consumersHint: "Charges nommées que l'injection alimente, affichées en pastilles reliées au nœud Maison. Purement indicatif — rien n'est soustrait, aucun capteur ne mesure la maison. 6 maximum.",
    smartPlugEntity: "Charges des Smart Plug", ledHint: "Pilote la LED d'état : verte pendant l'injection (respiration si le courant part vers des Smart Plug), violette pendant la charge de la centrale, blanche au repos.",
    flowStyle: "Style des flux", styleArrows: "Pointes de flèche", styleDashes: "Tirets",
    deviceStyle: "Style des nœuds", styleDevice: "Appareils dessinés", styleIcon: "Icônes",
    animate: "Animer les flux", showStrings: "Détailler chaque string",
    dimInactive: "Estomper les branches inactives", decimals: "Décimales",
    clickable: "Ouvrir more-info au clic",
    addEntity: "Ajouter un capteur", remove: "Retirer", none: "Aucun",
    fillTitle: "Des capteurs EcoFlow ont été trouvés.", fillBtn: "Remplir automatiquement",
    filled: "Rempli :", fillNone: "Plus rien à remplir.",
    noSolar: "Aucune entité solaire configurée",
  },
  de: {
    solar: "Solar", inverter: "Wechselrichter", home: "Haus", grid: "Netz", battery: "Batterie", outputs: "Ausgänge",
    charging: "Lädt", discharging: "Entlädt", idle: "Ruhe", unavailable: "Nicht verfügbar",
    string1: "String 1", string2: "String 2", injected: "eingespeist", of: "von",
    title: "Titel", language: "Sprache", auto: "Auto",
    secSolar: "Solar", secInverter: "Wechselrichter", secBattery: "Batterie", secGrid: "Netz",
    secOutputs: "Ausgänge", secAppearance: "Darstellung",
    solarEntity: "Gesamte Solarleistung", solar1Entity: "Leistung String 1", solar2Entity: "Leistung String 2", solar3Entity: "Leistung String 3", solar4Entity: "Leistung String 4",
    inverterEntity: "Einspeisung ins Haus", ratedPower: "Nennleistung (W)",
    batteryPowerEntity: "Batterieleistung (vorzeichenbehaftet)",
    batteryHint: "Standard: negativ = laden, positiv = entladen.",
    batteryInvert: "Vorzeichen der Batterie umkehren", socEntity: "Ladezustand",
    batteryThroughName: "Wechselrichter dazwischen", batteryThroughEntity: "Seine AC-Ausgangsleistung",
    batteryThroughHint: "Zeichnet den Mikrowechselrichter, über den die zweite Batterie den Wechselrichter speist, statt eine direkte Verbindung zu behaupten.",
    gridEntity: "Ladeleistung aus dem Netz",
    inverterDevice: "Wechselrichter-Modell", devPowerstream: "PowerStream", devStreamUltra: "STREAM Ultra", devIcon: "Symbol",
    inverterHint: "Ein vorzeichenbehafteter Ausgangssensor zeichnet die Verbindung in beide Richtungen: positiv = der Wechselrichter speist das Haus, negativ = das Netz speist den Wechselrichter.",
    inverterInvert: "Vorzeichen des Wechselrichter-Ausgangs umkehren",
    inverterSocEntity: "Ladezustand der internen Batterie", inverterBatteryPowerEntity: "Leistung der internen Batterie (vorzeichenbehaftet)",
    inverterBatteryHint: "Beim STREAM: positiv = laden, negativ = entladen. Für eine PowerStream leer lassen, sie hat keine eigene Batterie.",
    inverterBatteryInvert: "Vorzeichen der internen Batterie umkehren", inverterEnergyEntity: "Gespeicherte Energie der internen Batterie",
    houseGridEntity: "Hauszähler (vorzeichenbehaftet)",
    houseGridHint: "Zähler für das ganze Haus, zum Beispiel ein Shelly Pro 3EM im Verteiler. Positiv = Bezug aus dem Netz, negativ = Einspeisung. Wird unter dem Haus-Knoten angezeigt.",
    houseGridInvert: "Vorzeichen des Hauszählers umkehren",
    importing: "bezogen", exporting: "eingespeist", stored: "gespeichert",
    outputsEntity: "Bereits summierter Ausgangssensor",
    outputEntities: "Ausgangssensoren (summiert)",
    secConsumers: "Hauslasten", consumerEntities: "Gemessene Steckdosen / Lasten", consumersHint: "Benannte Lasten, die die Einspeisung versorgt, als Chips am Hausknoten. Nur informativ — nichts wird abgezogen, da kein Sensor das Haus misst. Maximal 6.",
    smartPlugEntity: "Smart-Plug-Lasten", ledHint: "Steuert die Status-LED: grün bei Einspeisung (atmend, wenn Strom an Smart Plugs geht), violett beim Laden der Station, weiß im Ruhezustand.",
    flowStyle: "Flussstil", styleArrows: "Pfeilspitzen", styleDashes: "Striche",
    deviceStyle: "Knotenstil", styleDevice: "Gezeichnete Geräte", styleIcon: "Symbole",
    animate: "Flüsse animieren", showStrings: "Jeden String einzeln anzeigen",
    dimInactive: "Inaktive Zweige abschwächen", decimals: "Nachkommastellen",
    clickable: "Bei Klick more-info öffnen",
    addEntity: "Sensor hinzufügen", remove: "Entfernen", none: "Keiner",
    fillTitle: "EcoFlow-Sensoren gefunden.", fillBtn: "Automatisch ausfüllen",
    filled: "Ausgefüllt:", fillNone: "Nichts mehr auszufüllen.",
    noSolar: "Keine Solar-Entität konfiguriert",
  },
  es: {
    solar: "Solar", inverter: "Inversor", home: "Casa", grid: "Red", battery: "Batería", outputs: "Salidas",
    charging: "Cargando", discharging: "Descargando", idle: "En reposo", unavailable: "No disponible",
    string1: "String 1", string2: "String 2", injected: "inyectado", of: "de",
    title: "Título", language: "Idioma", auto: "Auto",
    secSolar: "Solar", secInverter: "Inversor", secBattery: "Batería", secGrid: "Red",
    secOutputs: "Salidas", secAppearance: "Apariencia",
    solarEntity: "Potencia solar total", solar1Entity: "Potencia string 1", solar2Entity: "Potencia string 2", solar3Entity: "Potencia string 3", solar4Entity: "Potencia string 4",
    inverterEntity: "Inyección del inversor a la casa", ratedPower: "Potencia nominal (W)",
    batteryPowerEntity: "Potencia de batería (con signo)",
    batteryHint: "Por defecto negativo = carga, positivo = descarga.",
    batteryInvert: "Invertir el signo de la batería", socEntity: "Estado de carga",
    batteryThroughName: "Microinversor intermedio", batteryThroughEntity: "Su potencia de salida CA",
    batteryThroughHint: "Dibuja el microinversor por el que la segunda batería alimenta al inversor, en lugar de dar a entender que lo alimenta directamente.",
    gridEntity: "Potencia de carga desde la red",
    inverterDevice: "Modelo de inversor", devPowerstream: "PowerStream", devStreamUltra: "STREAM Ultra", devIcon: "Icono",
    inverterHint: "Un sensor de salida con signo dibuja el enlace en ambos sentidos: positivo = el inversor alimenta la casa, negativo = la red alimenta el inversor.",
    inverterInvert: "Invertir el signo de la salida del inversor",
    inverterSocEntity: "Carga de la batería integrada", inverterBatteryPowerEntity: "Potencia de la batería integrada (con signo)",
    inverterBatteryHint: "En un STREAM, positivo = carga, negativo = descarga. Déjalo vacío para una PowerStream, que no tiene batería propia.",
    inverterBatteryInvert: "Invertir el signo de la batería integrada", inverterEnergyEntity: "Energía almacenada en la batería integrada",
    houseGridEntity: "Contador de red de la casa (con signo)",
    houseGridHint: "Contador general, por ejemplo un Shelly Pro 3EM en el cuadro. Positivo = importado de la red, negativo = exportado. Se muestra bajo el nodo Casa.",
    houseGridInvert: "Invertir el signo del contador de la casa",
    importing: "importado", exporting: "exportado", stored: "almacenado",
    outputsEntity: "Sensor de salidas ya sumado",
    outputEntities: "Sensores de salida (sumados)",
    secConsumers: "Cargas de la casa", consumerEntities: "Enchufes / cargas medidas", consumersHint: "Cargas con nombre que alimenta la inyección, mostradas como fichas junto al nodo Casa. Solo informativo — no se resta nada, ningún sensor mide la casa. Máximo 6.",
    smartPlugEntity: "Cargas de los Smart Plug", ledHint: "Controla el LED de estado: verde durante la inyección (respiración si la corriente va a Smart Plugs), morado mientras la estación carga, blanco en reposo.",
    flowStyle: "Estilo de los flujos", styleArrows: "Puntas de flecha", styleDashes: "Guiones",
    deviceStyle: "Estilo de los nodos", styleDevice: "Aparatos dibujados", styleIcon: "Iconos",
    animate: "Animar los flujos", showStrings: "Mostrar cada string por separado",
    dimInactive: "Atenuar las ramas inactivas", decimals: "Decimales",
    clickable: "Abrir more-info al pulsar",
    addEntity: "Añadir un sensor", remove: "Quitar", none: "Ninguno",
    fillTitle: "Se han encontrado sensores EcoFlow.", fillBtn: "Rellenar automáticamente",
    filled: "Rellenado:", fillNone: "Nada más que rellenar.",
    noSolar: "Ninguna entidad solar configurada",
  },
  it: {
    solar: "Solare", inverter: "Inverter", home: "Casa", grid: "Rete", battery: "Batteria", outputs: "Uscite",
    charging: "In carica", discharging: "In scarica", idle: "A riposo", unavailable: "Non disponibile",
    string1: "String 1", string2: "String 2", injected: "immesso", of: "su",
    title: "Titolo", language: "Lingua", auto: "Auto",
    secSolar: "Solare", secInverter: "Inverter", secBattery: "Batteria", secGrid: "Rete",
    secOutputs: "Uscite", secAppearance: "Aspetto",
    solarEntity: "Potenza solare totale", solar1Entity: "Potenza string 1", solar2Entity: "Potenza string 2", solar3Entity: "Potenza string 3", solar4Entity: "Potenza string 4",
    inverterEntity: "Immissione dell'inverter in casa", ratedPower: "Potenza nominale (W)",
    batteryPowerEntity: "Potenza batteria (con segno)",
    batteryHint: "Per impostazione predefinita negativo = carica, positivo = scarica.",
    batteryInvert: "Invertire il segno della batteria", socEntity: "Stato di carica",
    batteryThroughName: "Microinverter attraversato", batteryThroughEntity: "La sua potenza di uscita CA",
    batteryThroughHint: "Disegna il microinverter attraverso cui la seconda batteria alimenta l'inverter, invece di far credere che lo alimenti direttamente.",
    gridEntity: "Potenza di carica dalla rete",
    inverterDevice: "Modello di inverter", devPowerstream: "PowerStream", devStreamUltra: "STREAM Ultra", devIcon: "Icona",
    inverterHint: "Un sensore di uscita con segno disegna il collegamento nei due sensi: positivo = l'inverter alimenta la casa, negativo = la rete alimenta l'inverter.",
    inverterInvert: "Inverti il segno dell'uscita dell'inverter",
    inverterSocEntity: "Carica della batteria integrata", inverterBatteryPowerEntity: "Potenza della batteria integrata (con segno)",
    inverterBatteryHint: "Su uno STREAM, positivo = carica, negativo = scarica. Lascia vuoto per una PowerStream, che non ha una batteria propria.",
    inverterBatteryInvert: "Inverti il segno della batteria integrata", inverterEnergyEntity: "Energia immagazzinata nella batteria integrata",
    houseGridEntity: "Contatore di rete della casa (con segno)",
    houseGridHint: "Contatore generale, per esempio uno Shelly Pro 3EM nel quadro. Positivo = prelevato dalla rete, negativo = immesso. Mostrato sotto il nodo Casa.",
    houseGridInvert: "Inverti il segno del contatore di casa",
    importing: "prelevato", exporting: "immesso", stored: "immagazzinato",
    outputsEntity: "Sensore uscite già totalizzato",
    outputEntities: "Sensori di uscita (sommati)",
    secConsumers: "Carichi domestici", consumerEntities: "Prese / carichi misurati", consumersHint: "Carichi con nome alimentati dall'immissione, mostrati come chip accanto al nodo Casa. Solo informativo — non viene sottratto nulla, nessun sensore misura la casa. Massimo 6.",
    smartPlugEntity: "Carichi degli Smart Plug", ledHint: "Pilota il LED di stato: verde durante l'immissione (respiro se la corrente va agli Smart Plug), viola durante la carica della stazione, bianco a riposo.",
    flowStyle: "Stile dei flussi", styleArrows: "Punte di freccia", styleDashes: "Trattini",
    deviceStyle: "Stile dei nodi", styleDevice: "Apparecchi disegnati", styleIcon: "Icone",
    animate: "Animare i flussi", showStrings: "Mostrare ogni string separatamente",
    dimInactive: "Attenuare i rami inattivi", decimals: "Decimali",
    clickable: "Aprire more-info al tocco",
    addEntity: "Aggiungere un sensore", remove: "Rimuovere", none: "Nessuno",
    fillTitle: "Sono stati trovati sensori EcoFlow.", fillBtn: "Compilare automaticamente",
    filled: "Compilato:", fillNone: "Niente altro da compilare.",
    noSolar: "Nessuna entità solare configurata",
  },
  nl: {
    solar: "Zon", inverter: "Omvormer", home: "Huis", grid: "Net", battery: "Accu", outputs: "Uitgangen",
    charging: "Laden", discharging: "Ontladen", idle: "Rust", unavailable: "Niet beschikbaar",
    string1: "String 1", string2: "String 2", injected: "ingevoed", of: "van",
    title: "Titel", language: "Taal", auto: "Auto",
    secSolar: "Zon", secInverter: "Omvormer", secBattery: "Accu", secGrid: "Net",
    secOutputs: "Uitgangen", secAppearance: "Weergave",
    solarEntity: "Totaal zonvermogen", solar1Entity: "Vermogen string 1", solar2Entity: "Vermogen string 2", solar3Entity: "Vermogen string 3", solar4Entity: "Vermogen string 4",
    inverterEntity: "Invoeding van de omvormer naar het huis", ratedPower: "Nominaal vermogen (W)",
    batteryPowerEntity: "Accuvermogen (met teken)",
    batteryHint: "Standaard negatief = laden, positief = ontladen.",
    batteryInvert: "Teken van de accu omkeren", socEntity: "Laadtoestand",
    batteryThroughName: "Micro-omvormer ertussen", batteryThroughEntity: "Zijn AC-uitgangsvermogen",
    batteryThroughHint: "Tekent de micro-omvormer waardoor de tweede accu de omvormer voedt, in plaats van een rechtstreekse verbinding te suggereren.",
    gridEntity: "Laadvermogen vanaf het net",
    inverterDevice: "Omvormermodel", devPowerstream: "PowerStream", devStreamUltra: "STREAM Ultra", devIcon: "Pictogram",
    inverterHint: "Een uitgangssensor met teken tekent de verbinding beide kanten op: positief = de omvormer voedt het huis, negatief = het net voedt de omvormer.",
    inverterInvert: "Teken van de omvormeruitgang omkeren",
    inverterSocEntity: "Lading van de ingebouwde accu", inverterBatteryPowerEntity: "Vermogen van de ingebouwde accu (met teken)",
    inverterBatteryHint: "Bij een STREAM: positief = laden, negatief = ontladen. Laat leeg voor een PowerStream, die geen eigen accu heeft.",
    inverterBatteryInvert: "Teken van de ingebouwde accu omkeren", inverterEnergyEntity: "Opgeslagen energie in de ingebouwde accu",
    houseGridEntity: "Netmeter van het huis (met teken)",
    houseGridHint: "Meter voor het hele huis, bijvoorbeeld een Shelly Pro 3EM in de kast. Positief = afgenomen van het net, negatief = ingevoed. Wordt onder het knooppunt Huis getoond.",
    houseGridInvert: "Teken van de huismeter omkeren",
    importing: "afgenomen", exporting: "ingevoed", stored: "opgeslagen",
    outputsEntity: "Reeds getotaliseerde uitgangssensor",
    outputEntities: "Uitgangssensoren (opgeteld)",
    secConsumers: "Huisverbruikers", consumerEntities: "Gemeten stekkers / belastingen", consumersHint: "Benoemde belastingen die de invoeding voedt, getoond als chips bij de huisknoop. Alleen informatief — er wordt niets afgetrokken, geen sensor meet het huis. Maximaal 6.",
    smartPlugEntity: "Smart Plug-belasting", ledHint: "Stuurt de status-LED: groen tijdens invoeding (ademend als stroom naar Smart Plugs gaat), paars terwijl het station laadt, wit in rust.",
    flowStyle: "Stroomstijl", styleArrows: "Pijlpunten", styleDashes: "Streepjes",
    deviceStyle: "Knoopstijl", styleDevice: "Getekende apparaten", styleIcon: "Pictogrammen",
    animate: "Stromen animeren", showStrings: "Elke string apart tonen",
    dimInactive: "Inactieve takken dimmen", decimals: "Decimalen",
    clickable: "more-info openen bij tikken",
    addEntity: "Sensor toevoegen", remove: "Verwijderen", none: "Geen",
    fillTitle: "Er zijn EcoFlow-sensoren gevonden.", fillBtn: "Automatisch invullen",
    filled: "Ingevuld:", fillNone: "Niets meer in te vullen.",
    noSolar: "Geen zonne-entiteit geconfigureerd",
  },
};

// Material Design icon paths, inlined so the card never depends on ha-icon inside the SVG.
const EF_ICONS = {
  solar: "M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0-5l2.39 3.42C13.65 5.15 12.84 5 12 5c-.84 0-1.65.15-2.39.42L12 2M3.34 7l4.16-.35A7.2 7.2 0 005.94 8.5c-.44.74-.69 1.5-.83 2.29L3.34 7m.02 10l1.76-3.79a7.15 7.15 0 002.38 4.14L3.36 17M20.65 7l-1.77 3.79a7.02 7.02 0 00-2.38-4.15l4.15.36m-.01 10l-4.14.35a7.2 7.2 0 001.56-1.85c.44-.74.69-1.5.83-2.29L20.64 17M12 22l-2.39-3.42c.74.27 1.55.42 2.39.42.84 0 1.65-.15 2.39-.42L12 22z",
  inverter: "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2m0 2v12h16V6H4m9 1l-4.5 7H11l-.5 4 4.5-7H13l.5-4z",
  home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z",
  grid: "M8.28 5.45L6.5 4.55 7.76 2h8.48L17.5 4.55l-1.78.9L15 4H9l-.72 1.45M18.62 8h-4.53L13.3 5h-2.6L9.91 8H5.38L4.1 10.55l1.79.9L6.62 10h10.76l.73 1.45 1.79-.9L18.62 8m-.85 14H15.7l-.24-.9L12 15.9 8.53 21.1 8.3 22H6.23l2.89-11h2.07l-.36 1.35L12 14.1l1.16-1.75L12.81 11h2.07l2.89 11M11.4 15l-.9-1.35L9.32 18.13 11.4 15m3.28 3.12l-1.18-4.48-.9 1.36 2.08 3.12z",
  battery: "M16.67 4H15V2H9v2H7.33A1.33 1.33 0 006 5.33v15.34C6 21.4 6.6 22 7.33 22h9.34c.73 0 1.33-.6 1.33-1.33V5.33C18 4.6 17.4 4 16.67 4z",
  outputs: "M16 7V3h-2v4h-4V3H8v4c-1 0-2 1-2 2v5.5L9.5 18v3h5v-3l3.5-3.5V9c0-1-1-2-2-2z",
};

const EF_DEFAULTS = {
  device_style: "device",
  flow_style: "arrows",
  rated_power: 800,
  animate: true,
  show_strings: true,
  dim_inactive: true,
  decimals: 0,
  clickable: true,
  battery_invert: false,
  inverter_device: "powerstream",
  inverter_invert: false,
  inverter_battery_invert: false,
  house_grid_invert: false,
};

/* ------------------------------------------------------------------ helpers */

function efLang(hass, cfg) {
  const want = cfg && cfg.language && cfg.language !== "auto" ? cfg.language : null;
  if (want && EF_T[want]) return want;
  const hl = (hass && (hass.locale?.language || hass.language) || "en").slice(0, 2).toLowerCase();
  return EF_T[hl] ? hl : "en";
}

// Returns the entity's power in watts, or null when it is missing/unavailable.
function efWatts(hass, entityId) {
  if (!entityId) return null;
  const st = hass && hass.states && hass.states[entityId];
  if (!st) return null;
  if (st.state === "unavailable" || st.state === "unknown" || st.state === "") return null;
  const v = Number(st.state);
  if (!Number.isFinite(v)) return null;
  const u = (st.attributes && st.attributes.unit_of_measurement) || "W";
  if (u === "kW") return v * 1000;
  if (u === "MW") return v * 1e6;
  if (u === "mW") return v / 1000;
  return v;
}

function efSum(hass, ids) {
  if (!ids || !ids.length) return null;
  let total = null;
  for (const id of ids) {
    const w = efWatts(hass, id);
    if (w === null) continue;
    total = (total === null ? 0 : total) + w;
  }
  return total;
}

// Magnitudes only: direction is carried by the arrow, never by a minus sign.
// The two branches used to disagree — below 1000 W the value was absolute, at or
// above it kept its sign — so a signed sensor printed "-1.1 kW" next to an arrow
// already pointing the other way.
function efFormat(w, decimals) {
  if (w === null) return "—";
  const a = Math.abs(w);
  if (a >= 1000) return (a / 1000).toFixed(1).replace(/\.0$/, "") + " kW";
  return a.toFixed(decimals) + " W";
}

function efNum(hass, entityId) {
  const st = hass && hass.states && hass.states[entityId];
  if (!st) return null;
  const v = Number(st.state);
  return Number.isFinite(v) ? v : null;
}

// Household consumer chips branching off the home node.
const EF_MAX_CONSUMERS = 6;
const EF_CHIP_X = 566;
const EF_CHIP_W = 150;
const EF_CHIP_H = 38;
const EF_CHIP_STEP = 46;
const EF_WIDE = 728; // viewBox width once the chip column is in play
const EF_POWER_SUFFIX = /\s+(puissance|power|leistung|potencia|potenza|vermogen)$/i;

/* A flow path, described so it can be both drawn and sampled: sampling places the
   static chevrons, the `d` string drives the animated ones. */
const EF_DEG = 180 / Math.PI;

function efLine(x1, y1, x2, y2) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const a = Math.atan2(y2 - y1, x2 - x1) * EF_DEG;
  return {
    d: `M ${x1} ${y1} L ${x2} ${y2}`,
    len,
    at: (t) => ({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t, a }),
  };
}

function efCubic(x0, y0, x1, y1, x2, y2, x3, y3) {
  const at = (t) => {
    const u = 1 - t;
    const b0 = u * u * u, b1 = 3 * u * u * t, b2 = 3 * u * t * t, b3 = t * t * t;
    const d0 = 3 * u * u, d1 = 6 * u * t, d2 = 3 * t * t;
    const dx = d0 * (x1 - x0) + d1 * (x2 - x1) + d2 * (x3 - x2);
    const dy = d0 * (y1 - y0) + d1 * (y2 - y1) + d2 * (y3 - y2);
    return {
      x: b0 * x0 + b1 * x1 + b2 * x2 + b3 * x3,
      y: b0 * y0 + b1 * y1 + b2 * y2 + b3 * y3,
      a: Math.atan2(dy, dx) * EF_DEG,
    };
  };
  let len = 0, prev = at(0);
  for (let i = 1; i <= 12; i++) {
    const p = at(i / 12);
    len += Math.hypot(p.x - prev.x, p.y - prev.y);
    prev = p;
  }
  return { d: `M ${x0} ${y0} C ${x1} ${y1}, ${x2} ${y2}, ${x3} ${y3}`, len, at };
}

const EF_CHEVRON = "M -3 -4.2 L 4.6 0 L -3 4.2 Z";
const EF_CHEVRON_GAP = 30; // px between travelling arrowheads

/* Arrowheads marching along the line, each rotated to follow it.

   This uses SMIL rather than CSS `offset-path`: offset-path is not animated by
   every engine a Home Assistant dashboard can end up in, and where it is not, the
   arrowheads silently freeze. animateMotion is supported wherever inline SVG is.

   SMIL's catch is that the card rebuilds its SVG on every state update, and a
   fresh animation restarts from its begin time — piling every chevron back onto
   the path start. Hence the positive staggered `begin` values here plus the
   svg.setCurrentTime() call after insertion: the whole fragment is fast-forwarded
   to wall-clock time, so the phase carries across rebuilds. */
function efChevrons(spec, color, speed, animate) {
  const n = Math.max(2, Math.round(spec.len / EF_CHEVRON_GAP));
  const dur = Math.max(0.5, spec.len / speed);
  let s = "";
  for (let i = 0; i < n; i++) {
    if (animate) {
      s += `<path d="${EF_CHEVRON}" fill="${color}"><animateMotion dur="${dur.toFixed(2)}s"
              repeatCount="indefinite" rotate="auto" begin="${((i * dur) / n).toFixed(3)}s"
              path="${spec.d}"/></path>`;
    } else {
      const p = spec.at((i + 0.5) / n);
      s += `<path d="${EF_CHEVRON}" fill="${color}"
              transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.a.toFixed(1)})"/>`;
    }
  }
  return s;
}

/* Key order carries no meaning in a config, and Home Assistant does not promise
   to hand it back in the order it was given. Comparing the raw JSON would see a
   reordered echo as a change and rebuild the form for nothing. */
function efStable(v) {
  if (Array.isArray(v)) return v.map(efStable);
  if (v && typeof v === "object")
    return Object.fromEntries(Object.keys(v).sort().map((k) => [k, efStable(v[k])]));
  return v;
}

function efTruncate(s, n) {
  s = String(s == null ? "" : s);
  return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;
}

function efEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

// Shortest match wins: delta_pro_battery_level beats delta_pro_main_battery_level.
function efPick(ids, patterns) {
  for (const re of patterns) {
    const hits = ids.filter((id) => re.test(id)).sort((a, b) => a.length - b.length || a.localeCompare(b));
    if (hits.length) return hits[0];
  }
  return null;
}

const EF_PATTERNS = {
  solar_entity: [/^sensor\..*_solar_total$/, /^sensor\..*solar.*_watts$/, /^sensor\..*_power_pv_sum$/],
  // A STREAM numbers its MPPTs instead, and Home Assistant may have had to
  // suffix them when an earlier generation of the entity already held the name.
  solar_1_entity: [/^sensor\..*_solar_1_watts$/, /^sensor\..*_power_pv_1(_\d+)?$/],
  solar_2_entity: [/^sensor\..*_solar_2_watts$/, /^sensor\..*_power_pv_2(_\d+)?$/],
  // A PowerStream has two strings, a STREAM Ultra four.
  solar_3_entity: [/^sensor\..*_power_pv_3(_\d+)?$/],
  solar_4_entity: [/^sensor\..*_power_pv_4(_\d+)?$/],
  inverter_entity: [/^sensor\..*_inverter_output_watts$/, /^sensor\..*stream.*_power_ac$/],
  // A STREAM carries its own battery, so it fills the inverter-side keys too.
  inverter_soc_entity: [/^sensor\..*stream.*_power_battery_soc$/, /^sensor\..*stream.*_battery_level$/],
  inverter_battery_power_entity: [/^sensor\..*stream.*_power_battery$/],
  inverter_energy_entity: [/^sensor\..*stream.*_stored_energy$/],
  battery_through_entity: [/^sensor\.powerstream_inverter_output_watts$/],
  smart_plug_entity: [/^sensor\..*_smart_plug_loads$/],
  battery_power_entity: [/^sensor\..*_battery_input_watts$/],
  soc_entity: [/^sensor\..*delta.*_battery_level$/, /^sensor\..*_battery_level$/],
  grid_entity: [/^sensor\..*_ac_in_power$/],
};

const EF_OUTPUT_PATTERNS = [
  /^sensor\..*_ac_out_power$/,
  /^sensor\..*_dc_out_power$/,
  /^sensor\..*_usb_\d_out_power$/,
  /^sensor\..*_usb_qc_\d_out_power$/,
  /^sensor\..*_type_c_\d_out_power$/,
];

function efDetect(hass) {
  const ids = Object.keys((hass && hass.states) || {});
  const out = {};
  for (const [key, pats] of Object.entries(EF_PATTERNS)) {
    const hit = efPick(ids, pats);
    if (hit) out[key] = hit;
  }
  const outputs = [];
  for (const re of EF_OUTPUT_PATTERNS) {
    for (const id of ids.filter((i) => re.test(i)).sort()) outputs.push(id);
  }
  if (outputs.length) out.output_entities = outputs;
  return out;
}

/* --------------------------------------------------------------------- card */

// 2 rows x 3 columns. Row 1 is the live path (solar -> inverter -> home),
// row 2 the battery path (grid -> battery -> outputs). The vertical link
// between the inverter and the battery is the only bidirectional flow.
const EF_R = 40;
const EF_COLS = [78, 280, 482];
const EF_ROWS = [88, 252];
const EF_GAP = 10;

const EF_COLORS = {
  solar: "#f5a524",
  inverter: "#7d8fa9",
  home: "#4a9eff",
  grid: "#8e9aaf",
  charge: "#3ddc84",
  discharge: "#ffb020",
  outputs: "#b07cff",
};

/* ------------------------------------------------------- device drawings */
/* Original SVG artwork, not vendor imagery: it scales, follows the theme and
   carries no third-party assets. Attach offsets are per-edge because these
   are boxes, not discs. */

const EF_BOX = {
  icon: { hw: EF_R, top: EF_R, bottom: EF_R },
  powerstream: { hw: 46, top: 32, bottom: 21 },
  stream_ultra: { hw: 29, top: 44, bottom: 44 },
  deltapro: { hw: 34, top: 46, bottom: 40 },
};

/* Status-LED colours, per the PowerStream user manual (V1.3):
     green breathing - AC output, power fed to Smart Plug(s)
     green solid     - AC output, nothing fed to Smart Plug(s)
     purple          - PV in and/or the station charging, no AC output
     white solid     - powered on, no output at all
     blue blinking   - pairing / yellow - warning / red - error
   Only the first four are derivable from Home Assistant sensors; pairing,
   warning and error are not exposed, so the card never invents them. */
const EF_LED = {
  green: "#35d07f",
  purple: "#a259ff",
  white: "#ffffff",
  off: "#c2c7ce",
};

// The PowerStream: an aluminium slab, wordmark on the face, status LED at the
// front edge and the four labelled leads (AC OUT, BATTERY, SOLAR x2) on the back.
function efDrawPowerStream(cx, cy, ledColor, breathing) {
  const x = cx - 46;
  const y = cy - 22;
  const leads = [-32, -13, 6, 24]
    .map(
      (dx) => `
      <path d="M ${cx + dx + 5} ${y - 4} v -9" stroke="#3b3f45" stroke-width="3" stroke-linecap="round"/>
      <rect x="${cx + dx}" y="${y - 7}" width="11" height="9" rx="2" fill="#d9dde3" stroke="#b3b9c2" stroke-width=".6"/>`
    )
    .join("");
  return `<g>
    ${leads}
    <rect x="${x}" y="${y + 5}" width="92" height="40" rx="9" fill="#8f959d"/>
    <rect x="${x}" y="${y}" width="92" height="40" rx="9" fill="url(#efAlu)" stroke="#9aa1aa" stroke-width="1"/>
    <text x="${cx}" y="${cy + 1}" text-anchor="middle" font-size="9.5" letter-spacing="2.2"
          font-weight="700" fill="#4a4f57" stroke="none">ECOFLOW</text>
    <rect class="${breathing ? "ef-led breathe" : "ef-led"}" x="${cx - 9}" y="${cy + 10}"
          width="18" height="4" rx="2" fill="${ledColor}" stroke="#9aa1aa" stroke-width=".6"/>
  </g>`;
}

// A DELTA-family power station seen head-on: silver top cap and handle, the
// display carrying the live state of charge, the port row and the 2x2 sockets.
function efDrawDeltaPro(cx, cy, label, socColor) {
  const vents = Array.from(
    { length: 6 },
    (_, i) => `<path d="M ${cx - 26 + i * 3.2} ${cy - 35} v 6" stroke="#5b616a" stroke-width="1.2"/>`
  ).join("");
  const socket = (dx, dy) =>
    `<circle cx="${cx + dx}" cy="${cy + dy}" r="5" fill="#15171a" stroke="#4b515a" stroke-width="1.2"/>
     <circle cx="${cx + dx}" cy="${cy + dy}" r="1.6" fill="#3a4048"/>`;
  const ports = [-19, -9.5, 0, 9.5]
    .map((dx) => `<rect x="${cx + dx}" y="${cy - 5}" width="7" height="3.2" rx="1.2" fill="#565c65"/>`)
    .join("");
  return `<g>
    <rect x="${cx - 34}" y="${cy + 28}" width="9" height="12" rx="3.5" fill="#1b1d20"/>
    <rect x="${cx + 25}" y="${cy + 28}" width="9" height="12" rx="3.5" fill="#1b1d20"/>
    <rect x="${cx - 30}" y="${cy - 40}" width="60" height="76" rx="7" fill="#2e3136"/>
    <rect x="${cx - 33}" y="${cy - 46}" width="66" height="13" rx="4.5" fill="url(#efCap)"/>
    <rect x="${cx - 13}" y="${cy - 42}" width="26" height="5" rx="2.5" fill="#6b717a"/>
    ${vents}
    <rect x="${cx - 24}" y="${cy - 28}" width="48" height="21" rx="3.5" fill="#141619"/>
    <text x="${cx}" y="${cy - 13}" text-anchor="middle" font-size="12.5" font-weight="700"
          fill="${socColor}" stroke="none">${efEsc(label)}</text>
    ${ports}
    <rect x="${cx - 24}" y="${cy + 2}" width="48" height="25" rx="4" fill="#212429"/>
    ${socket(-11, 9)}${socket(11, 9)}${socket(-11, 20)}${socket(11, 20)}
    <rect x="${cx - 30}" y="${cy + 29}" width="60" height="7" rx="3.5" fill="url(#efCap)"/>
  </g>`;
}

// The STREAM Ultra: a tall plug-in battery tower. Dark shell, perforated top
// cap, handle recess on the shoulder, side rails, and a big brushed front panel
// with deeply rounded corners taking up the left two thirds. The real unit has
// no display, so the state of charge is the panel filling up rather than an
// invented screen.
function efDrawStreamUltra(cx, cy, label, socColor, pct, powerLabel) {
  const w = 58, h = 88;
  const x = cx - w / 2, y = cy - h / 2;
  const px = x + 5, pw = 42, py = y + 11, ph = 68;
  const mid = px + pw / 2;
  const fill = Math.max(0, Math.min(100, Number(pct) || 0)) / 100;
  const fh = ph * fill;
  // The level is a rounded rect anchored to the panel bottom rather than a
  // clipPath: two cards on one dashboard would share the clip id and one of
  // them would get the other's level.
  const frx = Math.min(11, fh / 2);
  const vents = Array.from(
    { length: 8 },
    (_, i) => `<circle cx="${x + 12 + i * 4.6}" cy="${y + 5}" r="1" fill="#6b717a"/>`
  ).join("");
  const rails = [0, 1, 2]
    .map((i) => `<rect x="${x + w - 8}" y="${y + 44 + i * 10}" width="5" height="3.5" rx="1.7" fill="#1f2226"/>`)
    .join("");
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="#2b2e33"/>
    <rect x="${x}" y="${y}" width="${w}" height="11" rx="5.5" fill="#3b3f46"/>
    ${vents}
    <rect x="${x + w - 10.5}" y="${y + 18}" width="7" height="11" rx="3" fill="#1b1d20"/>
    ${rails}
    <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="11" fill="url(#efAlu)"
          stroke="#9aa1aa" stroke-width=".8"/>
    ${fh > 0.5
      ? `<rect x="${px}" y="${(py + ph - fh).toFixed(1)}" width="${pw}" height="${fh.toFixed(1)}"
               rx="${frx.toFixed(1)}" fill="${socColor}" opacity=".32"/>`
      : ""}
    <rect x="${px + pw - 3.2}" y="${py + 16}" width="2" height="10" rx="1" fill="#c9a227"/>
    <text x="${px + 6}" y="${py + 26}" font-size="4.6" letter-spacing=".8" font-weight="700"
          fill="#9aa1aa" stroke="none"
          transform="rotate(-90 ${px + 6} ${py + 26})">ECOFLOW</text>
    <text x="${mid}" y="${cy + 3}" text-anchor="middle" font-size="13" font-weight="700"
          fill="#2f343b" stroke="none">${efEsc(label)}</text>
    ${powerLabel
      ? `<text x="${mid}" y="${cy + 16}" text-anchor="middle" font-size="8.5"
               fill="#5b616a" stroke="none">${efEsc(powerLabel)}</text>`
      : ""}
  </g>`;
}

// The microinverter the second battery passes through: the PowerStream slab,
// stripped of its leads and LED because the two link segments already carry
// what flows. Compact on purpose, the gap it sits in is barely 55 px tall.
const EF_THROUGH_H = 17;
function efDrawThrough(cx, cy, name) {
  const w = 54, h = EF_THROUGH_H;
  const x = cx - w / 2, y = cy - h / 2;
  return `<g>
    <rect x="${x}" y="${y + 2}" width="${w}" height="${h}" rx="5" fill="#8f959d"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="url(#efAlu)"
          stroke="#9aa1aa" stroke-width=".8"/>
    <text x="${cx}" y="${cy + 3.2}" text-anchor="middle" font-size="6.2" letter-spacing=".4"
          font-weight="700" fill="#4a4f57" stroke="none">${efEsc(efTruncate(name, 13))}</text>
  </g>`;
}

const EF_DEFS = `<defs>
  <linearGradient id="efAlu" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e6e9ed"/><stop offset=".55" stop-color="#ccd1d8"/>
    <stop offset="1" stop-color="#b8bec6"/>
  </linearGradient>
  <linearGradient id="efCap" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#b6bcc4"/><stop offset="1" stop-color="#878d96"/>
  </linearGradient>
</defs>`;

class EcoflowFlowCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("ecoflow-powerstream-flow-card-editor");
  }

  static getStubConfig(hass) {
    return { type: "custom:ecoflow-powerstream-flow-card", ...efDetect(hass) };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { ...EF_DEFAULTS, ...config };
    this._built = false;
    if (this._hass) this._update();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._config) this._update();
  }

  getCardSize() {
    return 5;
  }

  _build() {
    const root = this.attachShadow ? this.shadowRoot || this.attachShadow({ mode: "open" }) : this;
    root.innerHTML = `
      <style>
        ha-card { padding: 12px 8px 4px; overflow: hidden; }
        .wrap { width: 100%; }
        svg { width: 100%; height: auto; display: block; }
        .node-hit { cursor: var(--ef-cursor, default); }
        .name { fill: var(--secondary-text-color); font-size: 13px; }
        .val  { fill: var(--primary-text-color); font-size: 15px; font-weight: 600; }
        .sub  { fill: var(--secondary-text-color); font-size: 11px; }
        .flabel { fill: var(--secondary-text-color); font-size: 12px; }
        .track { stroke: var(--divider-color, #e0e0e0); stroke-width: 2; fill: none; }
        .disc  { fill: var(--card-background-color, var(--ha-card-background, #fff)); }
        .chip  { fill: var(--card-background-color, var(--ha-card-background, #fff)); }
        .ring-bg { stroke: var(--divider-color, #e0e0e0); }
        text { font-family: var(--paper-font-body1_-_font-family, inherit); }
        /* Halo in the card colour so a flow line reads as passing behind the label. */
        .val, .name, .sub, .flabel {
          paint-order: stroke fill;
          stroke: var(--card-background-color, var(--ha-card-background, #fff));
          stroke-width: 3.5px;
          stroke-linejoin: round;
        }
        .flow {
          fill: none; stroke-width: 3.5; stroke-linecap: round;
          stroke-dasharray: 6 10;
        }
        .flow.anim { animation: ef-dash var(--ef-dur, .6s) linear infinite; }
        @keyframes ef-dash { to { stroke-dashoffset: -16; } }
        /* "Breathing" green, as the manual calls it: output routed to Smart Plugs. */
        .ef-led.breathe { animation: ef-breathe 2.6s ease-in-out infinite; }
        @keyframes ef-breathe { 0%,100% { opacity: 1; } 50% { opacity: .3; } }
        @media (prefers-reduced-motion: reduce) {
          .flow.anim, .ef-led.breathe { animation: none; }
        }
      </style>
      <ha-card><div class="wrap"></div></ha-card>`;
    this._card = root.querySelector("ha-card");
    this._wrap = root.querySelector(".wrap");
    this._built = true;
  }

  _more(entityId) {
    if (!entityId || !this._config.clickable) return;
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId },
        bubbles: true,
        composed: true,
      })
    );
  }

  _update() {
    if (!this._built) this._build();
    const hass = this._hass;
    const c = this._config;
    const t = EF_T[efLang(hass, c)];

    if (c.title) this._card.setAttribute("header", c.title);
    else this._card.removeAttribute("header");

    const dec = Number.isFinite(+c.decimals) ? +c.decimals : 0;
    const rated = Number(c.rated_power) || EF_DEFAULTS.rated_power;

    const solar = efWatts(hass, c.solar_entity);
    const s1 = efWatts(hass, c.solar_1_entity);
    const s2 = efWatts(hass, c.solar_2_entity);
    const s3 = efWatts(hass, c.solar_3_entity);
    const s4 = efWatts(hass, c.solar_4_entity);
    let inv = efWatts(hass, c.inverter_entity);
    if (inv !== null && c.inverter_invert) inv = -inv;
    const grid = efWatts(hass, c.grid_entity);
    const soc = efNum(hass, c.soc_entity);

    // A STREAM is an inverter with a battery inside it, so the inverter node
    // carries its own state of charge instead of borrowing the battery node.
    const invSoc = efNum(hass, c.inverter_soc_entity);
    let invBat = efWatts(hass, c.inverter_battery_power_entity);
    if (invBat !== null && c.inverter_battery_invert) invBat = -invBat;
    const invStored = efNum(hass, c.inverter_energy_entity);
    let hgrid = efWatts(hass, c.house_grid_entity);
    if (hgrid !== null && c.house_grid_invert) hgrid = -hgrid;

    // Level colour, deliberately separate from any charge-state colour: a full
    // battery sitting idle must not read as "inactive".
    const efSocColor = (v) =>
      v === null ? "#9aa1aa" : v < 20 ? "#ef5350" : v < 50 ? "#ffb020" : "#3ddc84";

    let bat = efWatts(hass, c.battery_power_entity);
    if (bat !== null && c.battery_invert) bat = -bat;
    // Positive = the battery feeds the inverter, negative = the inverter charges it.
    const charging = bat !== null && bat < 0;
    const batMag = bat === null ? null : Math.abs(bat);

    const outs = c.outputs_entity
      ? efWatts(hass, c.outputs_entity)
      : efSum(hass, c.output_entities);

    const parts = [];

    /* ---- flows (drawn under the nodes) ---- */
    const arrowStyle = c.flow_style !== "dashes";
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animating = !!c.animate && !reduce;

    // Dash period is 16 units, so duration maps directly to travel speed.
    const efDur = (w) => {
      const ratio = Math.max(0, Math.min(1, w / rated));
      return Math.max(0.18, Math.min(1.2, 0.45 / (0.15 + 0.85 * ratio)));
    };
    // Chevron travel speed in px/s, from idle-ish to the rated ceiling.
    const efSpeed = (w) => 18 + 60 * Math.max(0, Math.min(1, w / rated));

    // `spec` runs source -> destination, so nothing needs a direction special case.
    const drawFlow = (spec, watts, color) => {
      let s = `<path class="track" d="${spec.d}"/>`;
      const w = watts === null ? 0 : Math.abs(watts);
      if (w <= 0.5) return s;
      if (arrowStyle) {
        s += efChevrons(spec, color, efSpeed(w), animating);
      } else {
        s += `<path class="flow${animating ? " anim" : ""}" d="${spec.d}" stroke="${color}"
                    style="--ef-dur:${efDur(w).toFixed(2)}s"/>`;
      }
      return s;
    };

    const flow = (x1, y1, x2, y2, watts, color, reverse) =>
      drawFlow(reverse ? efLine(x2, y2, x1, y1) : efLine(x1, y1, x2, y2), watts, color);

    const [cx0, cx1, cx2] = EF_COLS;
    const [ry0, ry1] = EF_ROWS;
    const asDevice = c.device_style !== "icon";
    const invDevice = asDevice ? c.inverter_device || EF_DEFAULTS.inverter_device : "icon";
    const invBox = EF_BOX[invDevice] || EF_BOX.icon;
    const batBox = asDevice ? EF_BOX.deltapro : EF_BOX.icon;
    const edge = EF_R + EF_GAP;

    const vTop = ry0 + invBox.bottom + EF_GAP;
    const vBot = ry1 - batBox.top - EF_GAP;

    parts.push(flow(cx0 + edge, ry0, cx1 - invBox.hw - EF_GAP, ry0, solar, EF_COLORS.solar, false));
    // A signed output sensor runs the link both ways. A STREAM reports its mains
    // side that way: negative means the mains is feeding the inverter, which is
    // what happens when it charges from the socket.
    const invDrawing = inv !== null && inv < -0.5;
    parts.push(
      flow(cx1 + invBox.hw + EF_GAP, ry0, cx2 - edge, ry0, inv,
           invDrawing ? EF_COLORS.grid : EF_COLORS.home, invDrawing)
    );

    // Straight down the column. The inverter's own labels sit above it rather than
    // below precisely so this link has a clear run.
    const batColour = charging ? EF_COLORS.charge : EF_COLORS.discharge;
    // A second station reaches the inverter through its own microinverter. One
    // straight line would claim it feeds the inverter directly, so the link is
    // cut in two: the DC side below the device, the AC side above it.
    const viaName = c.battery_through_name || "PowerStream";
    const viaOn = !!(c.battery_through_entity || c.battery_through_name);
    const via = efWatts(hass, c.battery_through_entity);
    const vMid = (vTop + vBot) / 2;
    const vLo = vMid + EF_THROUGH_H / 2 + 5;
    const vHi = vMid - EF_THROUGH_H / 2 - 5;
    if (viaOn) {
      parts.push(drawFlow(charging ? efLine(cx1, vLo, cx1, vBot) : efLine(cx1, vBot, cx1, vLo), bat, batColour));
      parts.push(
        drawFlow(charging ? efLine(cx1, vTop, cx1, vHi) : efLine(cx1, vHi, cx1, vTop),
                 via === null ? bat : via, batColour)
      );
    } else {
      parts.push(
        drawFlow(charging ? efLine(cx1, vTop, cx1, vBot) : efLine(cx1, vBot, cx1, vTop), bat, batColour)
      );
    }
    parts.push(flow(cx0 + edge, ry1, cx1 - batBox.hw - EF_GAP, ry1, grid, EF_COLORS.grid, false));
    parts.push(flow(cx1 + batBox.hw + EF_GAP, ry1, cx2 - edge, ry1, outs, EF_COLORS.outputs, false));

    /* ---- flow labels ---- */
    const flabel = (x, y, text, anchor) =>
      `<text class="flabel" x="${x}" y="${y}" text-anchor="${anchor || "middle"}">${efEsc(text)}</text>`;

    parts.push(flabel((cx0 + cx1) / 2, ry0 - 12, efFormat(solar, dec)));
    parts.push(flabel((cx1 + cx2) / 2, ry0 - 12, efFormat(inv, dec)));
    if (viaOn) {
      parts.push(flabel(cx1 + 32, (vBot + vLo) / 2 + 3, efFormat(batMag, dec), "start"));
      if (via !== null) parts.push(flabel(cx1 + 32, (vTop + vHi) / 2 + 3, efFormat(via, dec), "start"));
    } else {
      parts.push(flabel(cx1 + 14, vMid + 4, efFormat(batMag, dec), "start"));
    }
    parts.push(flabel((cx0 + cx1) / 2, ry1 - 12, efFormat(grid, dec)));
    parts.push(flabel((cx1 + cx2) / 2, ry1 - 12, efFormat(outs, dec)));

    /* ---- nodes ---- */
    const labels = (cx, cy, bottom, name, sub) =>
      `<text class="name" x="${cx}" y="${cy + bottom + 22}" text-anchor="middle">${efEsc(name)}</text>` +
      (sub ? `<text class="sub" x="${cx}" y="${cy + bottom + 37}" text-anchor="middle">${efEsc(sub)}</text>` : "");

    // The inverter is the only node with a link leaving downwards, so its labels
    // go above instead of below and the link gets a clear run.
    const labelsAbove = (cx, cy, top, name, sub) =>
      `<text class="name" x="${cx}" y="${cy - top - 25}" text-anchor="middle">${efEsc(name)}</text>` +
      (sub ? `<text class="sub" x="${cx}" y="${cy - top - 10}" text-anchor="middle">${efEsc(sub)}</text>` : "");

    const wrapNode = (inner, entityId, inactive) => {
      const dim = inactive && c.dim_inactive ? ` opacity=".35"` : "";
      const hit = entityId && c.clickable ? ` class="node-hit" data-ef-entity="${efEsc(entityId)}"` : "";
      return `<g${hit}${dim}>${inner}</g>`;
    };

    const node = (cx, cy, icon, color, value, name, sub, entityId, inactive) =>
      wrapNode(
        `<circle class="disc" cx="${cx}" cy="${cy}" r="${EF_R}" stroke="${color}" stroke-width="2.5"/>
         <g transform="translate(${cx - 12}, ${cy - 26})"><path d="${icon}" fill="${color}"/></g>
         <text class="val" x="${cx}" y="${cy + 20}" text-anchor="middle">${efEsc(value)}</text>` +
          labels(cx, cy, EF_R, name, sub),
        entityId,
        inactive
      );

    // However many MPPTs are wired: a PowerStream has two, a STREAM Ultra four.
    // An unconfigured or missing string is left out rather than printed as a
    // dash, so the subtitle stays as short as the array actually is.
    const sAll = [s1, s2, s3, s4].filter((v) => v !== null);
    const strings = c.show_strings && sAll.length
      ? sAll.map((v) => efFormat(v, dec)).join(" · ")
      : "";

    parts.push(
      node(cx0, ry0, EF_ICONS.solar, EF_COLORS.solar, efFormat(solar, dec), t.solar, strings, c.solar_entity, solar !== null && Math.abs(solar) < 0.5)
    );

    // Headline is the share of the rated ceiling, so the node adds something the
    // home node and the flow label do not already say.
    const invPct = inv === null ? null : Math.max(0, Math.min(999, (Math.abs(inv) / rated) * 100));
    let invSub = `${efFormat(inv, dec)} / ${rated} W`;
    if (invStored !== null) invSub += ` \u00b7 ${Math.round(invStored)} Wh ${t.stored}`;
    if (invDevice === "powerstream") {
      // Reproduce the documented LED states we can actually derive.
      const plugs = efWatts(hass, c.smart_plug_entity);
      const injecting = inv !== null && inv > 0.5;
      const takingPower = (solar !== null && solar > 0.5) || charging;
      let led = EF_LED.off;
      if (inv === null && solar === null && bat === null) led = EF_LED.off;
      else if (injecting) led = EF_LED.green;
      else if (takingPower) led = EF_LED.purple;
      else led = EF_LED.white;
      const breathing = injecting && plugs !== null && plugs > 0.5;
      parts.push(
        wrapNode(
          efDrawPowerStream(cx1, ry0, led, breathing) +
            labelsAbove(cx1, ry0, invBox.top, t.inverter, invSub),
          c.inverter_entity,
          false
        )
      );
    } else if (invDevice === "stream_ultra") {
      // Charge state is read off the built-in battery, not off the house link:
      // a STREAM can sit at 80 % while injecting nothing at all.
      const invPct2 = invSoc === null ? 0 : Math.max(0, Math.min(100, invSoc));
      parts.push(
        wrapNode(
          efDrawStreamUltra(
            cx1,
            ry0,
            invSoc === null ? "\u2014" : `${Math.round(invPct2)} %`,
            efSocColor(invSoc),
            invPct2,
            invBat === null || Math.abs(invBat) < 0.5
              ? ""
              : `${invBat > 0 ? "+" : "\u2212"}${efFormat(Math.abs(invBat), dec)}`
          ) + labelsAbove(cx1, ry0, invBox.top, t.inverter, invSub),
          c.inverter_soc_entity || c.inverter_entity,
          false
        )
      );
    } else {
      parts.push(
        wrapNode(
          `<circle class="disc" cx="${cx1}" cy="${ry0}" r="${EF_R}" stroke="${EF_COLORS.inverter}" stroke-width="2.5"/>
           <g transform="translate(${cx1 - 12}, ${ry0 - 26})"><path d="${EF_ICONS.inverter}" fill="${EF_COLORS.inverter}"/></g>
           <text class="val" x="${cx1}" y="${ry0 + 20}" text-anchor="middle">${efEsc(
            invPct === null ? "—" : `${Math.round(invPct)} %`
          )}</text>` + labelsAbove(cx1, ry0, EF_R, t.inverter, invSub),
          c.inverter_entity,
          false
        )
      );
    }

    // With a whole-house meter the home node reports the real exchange with the
    // grid; without one it can only repeat what the inverter injects.
    const homeSub =
      hgrid !== null
        ? `${hgrid >= 0 ? t.importing : t.exporting} ${efFormat(Math.abs(hgrid), dec)}`
        : invDrawing
        ? t.importing
        : t.injected;
    parts.push(
      node(cx2, ry0, EF_ICONS.home, EF_COLORS.home, efFormat(hgrid !== null ? hgrid : inv, dec),
           t.home, homeSub, c.house_grid_entity || c.inverter_entity,
           hgrid !== null ? Math.abs(hgrid) < 0.5 : inv !== null && Math.abs(inv) < 0.5)
    );

    parts.push(
      node(cx0, ry1, EF_ICONS.grid, EF_COLORS.grid, efFormat(grid, dec), t.grid, "", c.grid_entity, grid === null || Math.abs(grid) < 0.5)
    );

    const batColor = bat === null || Math.abs(bat) < 0.5 ? EF_COLORS.inverter : charging ? EF_COLORS.charge : EF_COLORS.discharge;
    const batState = bat === null ? t.unavailable : Math.abs(bat) < 0.5 ? t.idle : charging ? t.charging : t.discharging;
    const pct = soc === null ? 0 : Math.max(0, Math.min(100, soc));
    const socColor = efSocColor(soc);
    const socLabel = soc === null ? "—" : `${Math.round(pct)} %`;

    if (asDevice) {
      // The station's own display carries the state of charge.
      parts.push(
        wrapNode(
          efDrawDeltaPro(cx1, ry1, socLabel, socColor) +
            labels(cx1, ry1, batBox.bottom, t.battery, batState),
          c.soc_entity,
          false
        )
      );
    } else {
      const ringR = EF_R + 7;
      const circ = 2 * Math.PI * ringR;
      parts.push(`<g>
        <circle cx="${cx1}" cy="${ry1}" r="${ringR}" class="ring-bg" fill="none" stroke-width="4"/>
        <circle cx="${cx1}" cy="${ry1}" r="${ringR}" fill="none" stroke="${socColor}" stroke-width="4"
                stroke-linecap="round" stroke-dasharray="${((pct / 100) * circ).toFixed(1)} ${circ.toFixed(1)}"
                transform="rotate(-90 ${cx1} ${ry1})"/>
      </g>`);
      parts.push(
        node(cx1, ry1, EF_ICONS.battery, batColor, socLabel, t.battery, batState, c.soc_entity, false)
      );
    }

    if (viaOn) parts.push(wrapNode(efDrawThrough(cx1, vMid, viaName), c.battery_through_entity, via !== null && Math.abs(via) < 0.5));

    parts.push(
      node(cx2, ry1, EF_ICONS.outputs, EF_COLORS.outputs, efFormat(outs, dec), t.outputs, "", c.outputs_entity || (c.output_entities || [])[0], outs === null || Math.abs(outs) < 0.5)
    );

    /* ---- household consumers hanging off the home node ---- */
    // Named loads the injection feeds. Purely informative: the card does not
    // subtract them from anything, because nothing here measures the house.
    const consumers = (c.home_consumers || [])
      .map((it) => (typeof it === "string" ? { entity: it } : it || {}))
      .filter((it) => it.entity)
      .slice(0, EF_MAX_CONSUMERS);

    if (consumers.length) {
      const n = consumers.length;
      const span = (n - 1) * EF_CHIP_STEP;
      let startY = ry0 - span / 2;
      if (startY < 34) startY = 34;
      if (startY + span > 312) startY = Math.max(34, 312 - span);
      // Only claim the injection feeds these loads when it is actually flowing;
      // otherwise the chip still reports the load, on a static connector.
      const fedByInjection = inv !== null && inv > 0.5;

      consumers.forEach((item, i) => {
        const cy = startY + i * EF_CHIP_STEP;
        const w = efWatts(hass, item.entity);
        const st = hass.states && hass.states[item.entity];
        const name =
          item.name ||
          ((st && st.attributes && st.attributes.friendly_name) || item.entity).replace(
            EF_POWER_SUFFIX,
            ""
          );

        // Curved stub from the home node's right edge to the chip.
        const x0 = cx2 + EF_R + EF_GAP;
        const spec = efCubic(x0, ry0, x0 + 20, ry0, EF_CHIP_X - 20, cy, EF_CHIP_X, cy);
        parts.push(drawFlow(spec, fedByInjection ? w : 0, EF_COLORS.home));

        const idle = w === null || Math.abs(w) < 0.5;
        parts.push(
          wrapNode(
            `<rect class="chip" x="${EF_CHIP_X}" y="${cy - EF_CHIP_H / 2}" width="${EF_CHIP_W}"
                   height="${EF_CHIP_H}" rx="9" stroke="${EF_COLORS.home}" stroke-width="1.5"/>
             <text class="sub" x="${EF_CHIP_X + 11}" y="${cy - 4}" text-anchor="start">${efEsc(
              efTruncate(name, 20)
            )}</text>
             <text class="val" x="${EF_CHIP_X + 11}" y="${cy + 13}" text-anchor="start"
                   font-size="14">${efEsc(efFormat(w, dec))}</text>`,
            item.entity,
            idle
          )
        );
      });
    }

    const vbW = consumers.length ? EF_WIDE : 560;
    const svg = `<svg viewBox="0 0 ${vbW} 348" role="img" preserveAspectRatio="xMidYMid meet">${EF_DEFS}${parts.join("")}</svg>`;
    this._wrap.innerHTML = svg;
    // Fast-forward the fresh SMIL timeline to wall-clock time, so the arrowheads
    // keep their phase instead of snapping back on every state update.
    const svgEl = this._wrap.querySelector("svg");
    // Seconds within the day rather than the epoch: same continuity across
    // rebuilds, without handing the engine a billion-second timeline.
    if (svgEl && svgEl.setCurrentTime) svgEl.setCurrentTime((Date.now() % 86400000) / 1000);
    this._wrap.style.setProperty("--ef-cursor", c.clickable ? "pointer" : "default");

    if (c.clickable) {
      this._wrap.querySelectorAll("[data-ef-entity]").forEach((el) => {
        el.addEventListener("click", () => this._more(el.getAttribute("data-ef-entity")));
      });
    }
  }
}

/* ------------------------------------------------------------------- editor */

class EcoflowFlowCardEditor extends HTMLElement {
  setConfig(config) {
    const next = { ...EF_DEFAULTS, ...config };
    // Home Assistant echoes back the config we just emitted. Rebuilding on that
    // echo would tear down whatever control the user is still interacting with.
    const unchanged =
      JSON.stringify(efStable(next)) === JSON.stringify(efStable(this._config));
    this._config = next;
    if (!unchanged || !this._built) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    // hass lands on every state change — several times a second on a busy
    // instance. Rebuilding here would close any open dropdown before a click
    // could land on an item, which makes the selects impossible to use. Only
    // the pickers actually need the new object.
    if (!this._built) this._render();
    else this.querySelectorAll("ha-entity-picker, ha-selector").forEach((el) => (el.hass = hass));
  }

  _emit(patch, restructure) {
    this._config = { ...this._config, ...patch };
    // detail has to go through the constructor: CustomEvent exposes it as a
    // readonly accessor, so assigning it afterwards is silently dropped and
    // Home Assistant receives an event with nothing to apply.
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      })
    );
    // Controls already show what the user just did; only a changed row count
    // needs the DOM rebuilt.
    if (restructure) this._render();
  }

  /* ha-selector rather than a hand-built ha-select: mwc-list-item is not
     registered in recent Home Assistant frontends (ha-list-item replaced it), so
     the items were inert, the control fell back to showing the raw value —
     "arrows", "device", which reads as untranslated English — and there was
     nothing to click. ha-selector is the supported component and is the same
     family that makes the entity pickers work. */
  /* A picker that has just been recreated can announce an empty value before it
     knows its own. Written straight through, that empty value lands on top of a
     configured entity and the card comes back with "entity not found" without
     anyone having touched the config. An erase is therefore only honoured once
     the user has actually interacted with the form. */
  _mayClear(current) {
    return !current || !!this._touched;
  }

  _acceptsPick(key, value) {
    if (value === (this._config[key] ?? undefined)) return false;   // echo
    return value ? true : this._mayClear(this._config[key]);
  }

  /** Marks the form as touched, so a later empty pick is taken at face value. */
  _wireTouch() {
    if (this._touchWired) return;
    this._touchWired = true;
    const touch = () => { this._touched = true; };
    ["focusin", "pointerdown", "keydown"].forEach((t) => this.addEventListener(t, touch));
  }

  _select(key, value, options, fallback) {
    const el = document.createElement("ha-selector");
    el.hass = this._hass;
    el.selector = {
      select: {
        mode: "dropdown",
        options: options.map(([v, label]) => ({ value: v, label })),
      },
    };
    el.value = value || fallback;
    el.addEventListener("value-changed", (e) => {
      e.stopPropagation();
      const v = e.detail.value;
      if (v && v !== (this._config[key] || fallback)) this._emit({ [key]: v });
    });
    return el;
  }

  _row(label, node) {
    const wrap = document.createElement("div");
    wrap.className = "row";
    const lab = document.createElement("div");
    lab.className = "lab";
    lab.textContent = label;
    wrap.appendChild(lab);
    wrap.appendChild(node);
    return wrap;
  }

  _entityPicker(key, value) {
    const el = document.createElement("ha-entity-picker");
    el.hass = this._hass;
    el.value = value || "";
    el.includeDomains = ["sensor"];
    el.allowCustomEntity = true;
    el.addEventListener("value-changed", (e) => {
      e.stopPropagation();
      const v = e.detail.value || undefined;
      if (this._acceptsPick(key, v)) this._emit({ [key]: v });
    });
    return el;
  }

  _switch(key, value) {
    const el = document.createElement("ha-switch");
    el.checked = !!value;
    el.addEventListener("change", (e) => this._emit({ [key]: e.target.checked }));
    return el;
  }

  _text(key, value, type) {
    const el = document.createElement("ha-textfield");
    el.type = type || "text";
    el.value = value == null ? "" : String(value);
    el.addEventListener("change", (e) => {
      const v = e.target.value;
      this._emit({ [key]: type === "number" ? (v === "" ? undefined : Number(v)) : v || undefined });
    });
    return el;
  }

  _render() {
    if (!this._hass || !this._config) return;
    this._wireTouch();
    this._built = true;
    const t = EF_T[efLang(this._hass, this._config)];
    const c = this._config;

    this.innerHTML = `<style>
      .sec { font-weight: 600; margin: 16px 0 4px; color: var(--primary-color); }
      .row { display: flex; align-items: center; gap: 12px; margin: 6px 0; }
      .lab { flex: 1 1 auto; font-size: 14px; }
      .row > *:not(.lab) { flex: 0 0 auto; }
      ha-entity-picker, ha-textfield, ha-selector { flex: 1 1 60%; }
      .hint { font-size: 12px; color: var(--secondary-text-color); margin: 2px 0 6px; }
      .chip { display:flex; align-items:center; gap:8px; margin:4px 0; }
      .chip ha-entity-picker { flex: 1 1 auto; }
      .fill { margin: 12px 0; }
    </style>`;

    const add = (n) => this.appendChild(n);
    const sec = (label) => {
      const d = document.createElement("div");
      d.className = "sec";
      d.textContent = label;
      add(d);
    };
    const hint = (text) => {
      const d = document.createElement("div");
      d.className = "hint";
      d.textContent = text;
      add(d);
    };

    add(this._row(t.title, this._text("title", c.title)));

    add(this._row(t.language,
      this._select("language", c.language, [["auto", t.auto], ...Object.entries(EF_LANGNAMES)], "auto")));

    sec(t.secSolar);
    add(this._row(t.solarEntity, this._entityPicker("solar_entity", c.solar_entity)));
    add(this._row(t.solar1Entity, this._entityPicker("solar_1_entity", c.solar_1_entity)));
    add(this._row(t.solar2Entity, this._entityPicker("solar_2_entity", c.solar_2_entity)));
    add(this._row(t.solar3Entity, this._entityPicker("solar_3_entity", c.solar_3_entity)));
    add(this._row(t.solar4Entity, this._entityPicker("solar_4_entity", c.solar_4_entity)));

    sec(t.secInverter);
    add(this._row(t.inverterDevice,
      this._select("inverter_device", c.inverter_device,
        [["powerstream", t.devPowerstream], ["stream_ultra", t.devStreamUltra], ["icon", t.devIcon]],
        "powerstream")));
    add(this._row(t.inverterEntity, this._entityPicker("inverter_entity", c.inverter_entity)));
    hint(t.inverterHint);
    add(this._row(t.inverterInvert, this._switch("inverter_invert", c.inverter_invert)));
    add(this._row(t.ratedPower, this._text("rated_power", c.rated_power, "number")));
    add(this._row(t.smartPlugEntity, this._entityPicker("smart_plug_entity", c.smart_plug_entity)));
    hint(t.ledHint);
    add(this._row(t.inverterSocEntity, this._entityPicker("inverter_soc_entity", c.inverter_soc_entity)));
    add(this._row(t.inverterBatteryPowerEntity,
      this._entityPicker("inverter_battery_power_entity", c.inverter_battery_power_entity)));
    hint(t.inverterBatteryHint);
    add(this._row(t.inverterBatteryInvert, this._switch("inverter_battery_invert", c.inverter_battery_invert)));
    add(this._row(t.inverterEnergyEntity, this._entityPicker("inverter_energy_entity", c.inverter_energy_entity)));

    sec(t.secBattery);
    add(this._row(t.batteryPowerEntity, this._entityPicker("battery_power_entity", c.battery_power_entity)));
    hint(t.batteryHint);
    add(this._row(t.batteryInvert, this._switch("battery_invert", c.battery_invert)));
    add(this._row(t.socEntity, this._entityPicker("soc_entity", c.soc_entity)));
    add(this._row(t.batteryThroughName, this._text("battery_through_name", c.battery_through_name)));
    add(this._row(t.batteryThroughEntity,
      this._entityPicker("battery_through_entity", c.battery_through_entity)));
    hint(t.batteryThroughHint);

    sec(t.secGrid);
    add(this._row(t.gridEntity, this._entityPicker("grid_entity", c.grid_entity)));
    add(this._row(t.houseGridEntity, this._entityPicker("house_grid_entity", c.house_grid_entity)));
    hint(t.houseGridHint);
    add(this._row(t.houseGridInvert, this._switch("house_grid_invert", c.house_grid_invert)));

    sec(t.secOutputs);
    add(this._row(t.outputsEntity, this._entityPicker("outputs_entity", c.outputs_entity)));
    const list = (c.output_entities || []).slice();
    const listWrap = document.createElement("div");
    [...list, ""].forEach((id, i) => {
      const chip = document.createElement("div");
      chip.className = "chip";
      const p = document.createElement("ha-entity-picker");
      p.hass = this._hass;
      p.value = id;
      p.includeDomains = ["sensor"];
      p.allowCustomEntity = true;
      p.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        if (!e.detail.value && !this._mayClear(list[i])) return;
        const next = list.slice();
        if (e.detail.value) next[i] = e.detail.value;
        else next.splice(i, 1);
        this._emit({ output_entities: next.filter(Boolean) }, true);
      });
      chip.appendChild(p);
      listWrap.appendChild(chip);
    });
    add(this._row(t.outputEntities, listWrap));

    sec(t.secConsumers);
    hint(t.consumersHint);
    const cons = (c.home_consumers || []).map((it) => (typeof it === "string" ? it : it.entity));
    const consWrap = document.createElement("div");
    [...cons, ""].forEach((id, i) => {
      const chip = document.createElement("div");
      chip.className = "chip";
      const p = document.createElement("ha-entity-picker");
      p.hass = this._hass;
      p.value = id;
      p.includeDomains = ["sensor"];
      p.allowCustomEntity = true;
      p.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        if (!e.detail.value && !this._mayClear(cons[i])) return;
        const next = cons.slice();
        if (e.detail.value) next[i] = e.detail.value;
        else next.splice(i, 1);
        this._emit({ home_consumers: next.filter(Boolean) }, true);
      });
      chip.appendChild(p);
      consWrap.appendChild(chip);
    });
    add(this._row(t.consumerEntities, consWrap));

    sec(t.secAppearance);

    add(this._row(t.deviceStyle,
      this._select("device_style", c.device_style, [["device", t.styleDevice], ["icon", t.styleIcon]], "device")));

    add(this._row(t.flowStyle,
      this._select("flow_style", c.flow_style, [["arrows", t.styleArrows], ["dashes", t.styleDashes]], "arrows")));

    add(this._row(t.animate, this._switch("animate", c.animate)));
    add(this._row(t.showStrings, this._switch("show_strings", c.show_strings)));
    add(this._row(t.dimInactive, this._switch("dim_inactive", c.dim_inactive)));
    add(this._row(t.clickable, this._switch("clickable", c.clickable)));
    add(this._row(t.decimals, this._text("decimals", c.decimals, "number")));

    const detected = efDetect(this._hass);
    const missing = Object.entries(detected).filter(([k, v]) => {
      if (k === "output_entities") return !(c.output_entities || []).length;
      return !c[k];
    });
    if (missing.length) {
      const btn = document.createElement("mwc-button");
      btn.className = "fill";
      btn.raised = true;
      btn.label = t.fillBtn;
      btn.addEventListener("click", () => this._emit(Object.fromEntries(missing)));
      const d = document.createElement("div");
      d.className = "hint";
      d.textContent = t.fillTitle;
      add(d);
      add(btn);
    }
  }
}

customElements.define("ecoflow-powerstream-flow-card", EcoflowFlowCard);
customElements.define("ecoflow-powerstream-flow-card-editor", EcoflowFlowCardEditor);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "ecoflow-powerstream-flow-card",
  name: "EcoFlow PowerStream Flow Card",
  description: "Animated power flow for an EcoFlow PowerStream or STREAM chain: strings, inverter, batteries and outputs.",
  preview: true,
  documentationURL: "https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card",
});
