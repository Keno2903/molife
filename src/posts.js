import { cardAndSoulOpeningDate, cardAndSoulUrl, parkingAddress, parkingDirectionsUrl, parkingRate } from './content.js'

export const posts = [
  {
    slug: 'card-und-soul',
    title: 'Card & Soul zieht ins MO.life',
    date: '2026-11-26',
    summary: `Am ${cardAndSoulOpeningDate} zieht der Troisdorfer Kartenladen Card & Soul ins MO.life an der Kölner Straße 2.`,
    photo: {
      file: 'card-and-soul-trowista.webp',
      width: 1140,
      height: 855,
      alt: 'Die beiden Ladeninhaber und der Troisdorfer Zentrenmanager im bisherigen Geschäft von Card & Soul',
      caption: 'Card & Soul am bisherigen Standort in der Alten Poststraße.',
      source: 'https://www.trowista.de/aktuelles/neuer-treffpunkt-fuer-kartenfans',
      credit: 'Foto von TROWISTA',
    },
    paragraphs: [
      'Ob Pokémon, One Piece oder Magic: The Gathering – bei Card & Soul könnt ihr in Sammelkarten stöbern und andere Spieler und Sammler treffen. Manga, Figuren und Zubehör gehören ebenfalls zum Sortiment.',
      'Zum Laden gehören auch Turniere und Tauschtreffen. Aktuelle Termine findet ihr direkt bei Card & Soul.',
    ],
    links: [
      { label: 'Zu Card & Soul bei MO.life', href: '/angebote/#card-und-soul', primary: true },
      { label: 'Website von Card & Soul', href: cardAndSoulUrl },
    ],
  },
  {
    slug: 'bar-im-erdgeschoss',
    title: 'Die Bar zieht ins Erdgeschoss ein',
    date: '2026-11-26',
    summary: 'Die Bar im Erdgeschoss ist geöffnet. Kommt auf einen Drink vorbei oder spielt mit Freunden eine Runde Billard oder Dart.',
    paragraphs: [
      'Unten im MO.life gibt es jetzt einen Treffpunkt für alle, die nach dem Klettern, Spielen oder Entdecken noch zusammensitzen wollen. Auch für einen eigenen Abstecher mit Freunden seid ihr willkommen.',
      'Ob ihr euch am Billardtisch ein Duell liefert, am Dartboard euer Ziel anvisiert oder einfach an der Bar ins Gespräch kommt, entscheidet ihr vor Ort. Ihr findet alles im Erdgeschoss des MO.life, Kölner Straße 2 in Troisdorf.',
    ],
    links: [{ label: 'Zur Bar im MO.life', href: '/#bar-billard-dart', primary: true }],
  },
  {
    slug: 'weihnachtsmarkt-koelner-strasse',
    title: 'Weihnachtsmarkt in der Kölner Straße – parkt direkt bei uns',
    date: '2026-11-26',
    summary: 'Vom 27. bis 29. November kommt der Troisdorfer Winterwald in die Fußgängerzone. Parkt direkt am MO.life und geht von dort zu Fuß zum Weihnachtsmarkt.',
    paragraphs: [
      'Am ersten Adventswochenende laden Stände mit Handwerk, Geschenkideen und winterlichen Leckereien zum Bummeln durch die Troisdorfer Innenstadt ein. Der Winterwald ist am Freitag und Samstag von 11 bis 20 Uhr geöffnet, am Sonntag von 11 bis 19 Uhr.',
      `Wenn ihr mit dem Auto kommt, parkt am besten bei uns im Parkhaus Stadtmitte. Die Einfahrt liegt auf der Rückseite des MO.life. Navi-Ziel ist ${parkingAddress}. Der Parktarif beträgt ${parkingRate}. Von dort seid ihr direkt an der Fußgängerzone.`,
    ],
    links: [
      { label: 'Route zur Parkhauseinfahrt', href: parkingDirectionsUrl, primary: true },
      { label: 'Infos zum Parkhaus', href: '/anfahrt-parken/' },
      { label: 'Winterwald-Programm der Stadt Troisdorf', href: 'https://www.troisdorf.de/de/freizeit-familie/innenstadtfeste/winterwald/' },
    ],
  },
]
