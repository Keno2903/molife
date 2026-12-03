export const media = '/media/'
export const email = 'info@mo-life.de'
export const ticketUrl = 'https://www.ticketmaster.de/artist/molife-tickets/1438344'
export const instagramUrl = 'https://www.instagram.com/molife.de'
export const location = {
  street: 'Kölner Straße 2',
  city: 'Troisdorf',
  postalCode: '53840',
  opens: '10:00',
  closes: '22:00',
}
export const siteAddress = `${location.street}, ${location.postalCode} ${location.city}`
export const siteOpeningHours = `${location.opens} – ${location.closes} Uhr`
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteAddress)}`

export const cardAndSoulUrl = 'https://cardandsoul.de/'
export const cardAndSoulArticle = '/aktuelles/card-und-soul/'
export const cardAndSoulOpeningDate = '1. Dezember 2026'
export const barOpeningDate = 'Freitag, 4. Dezember 2026'
export const parkingAddress = 'Kirchstraße 1, 53840 Troisdorf'
export const parkingRate = '1 € pro Stunde'
export const parkingDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(parkingAddress)}`
export const parkingAccessUrl = 'https://www.explorado-troisdorf.de/faqs/'

export const categories = [
  { image: 'festivals', label: 'MO.festivals', target: 'cta-section' },
  { image: 'clubs', label: 'MO.clubs', target: 'cta-section' },
  { image: 'exhibitions', label: 'MO.exhibitions', target: 'explorado' },
  { image: 'events', label: 'MO.events', target: 'cta-section' },
  { image: 'sports', label: 'MO.sports', target: 'stuntwerk' },
  { image: 'games', label: 'MO.games', target: 'funderground' },
]

export const partners = [
  {
    id: 'explorado',
    name: 'Explorado',
    image: 'explorado.jpg',
    alt: 'Kinder spielen mit grünen Klemmbausteinen',
    description: 'Im Abenteuermuseum wird Wissen zum Mitmach-Erlebnis. Kinder und Familien erkunden interaktive Ausstellungen und probieren selbst aus.',
    href: 'https://www.explorado-troisdorf.de/',
    link: 'Zum Explorado',
  },
  {
    id: 'funderground',
    name: 'Funderground',
    image: 'funderground.jpg',
    alt: 'Besucher in einem beleuchteten Fahrgeschäft bei Funderground',
    description: 'Beim Lasertag, in Escape Rooms und in virtuellen Welten warten gemeinsame Herausforderungen auf euch.',
    href: 'https://www.funderground.de/',
    link: 'Funderground entdecken',
  },
  {
    id: 'stuntwerk',
    name: 'Stuntwerk',
    image: 'stuntwerk.jpg',
    alt: 'Besucherin im Parcours von Stuntwerk',
    description: 'Bouldern, Klettern und Ninja-Sport bringen euch in Bewegung. Für Einsteiger und alle, die ihre nächste sportliche Herausforderung suchen.',
    href: 'https://stuntwerk.de/troisdorf/',
    link: 'Zum Stuntwerk',
  },
  {
    id: 'card-und-soul',
    name: 'Card & Soul',
    image: 'card-and-soul-logo.png',
    alt: '',
    wordmark: true,
    description: `Ab ${cardAndSoulOpeningDate} im MO.life. Der Troisdorfer Kartenladen bringt Sammelkarten, Manga und Fanartikel mit und ist ein Treffpunkt zum Spielen und Tauschen.`,
    href: cardAndSoulArticle,
    link: 'Mehr zum Einzug',
  },
  {
    id: 'buddlys',
    name: 'Buddlys Lab',
    image: 'buddlys-product.webp',
    alt: 'Konzeptdarstellung von vier Buddlys-Kuscheltieren',
    description: 'Buddlys entwickelt KI-Kuscheltiere, mit denen Kinder ohne Bildschirm sprechen und Geschichten entdecken können. Im Lab fließt das Feedback von Familien in die Entwicklung ein.',
    href: 'https://buddlys.de/',
    link: 'Buddlys entdecken',
  },
]

export const gallery = [
  { image: 'explorado.jpg', alt: 'Kinder spielen mit grünen Klemmbausteinen' },
  { image: 'gallery-exhibition.jpg', alt: 'Rolltreppen im MO.life' },
  { image: 'gallery-play.jpg', alt: 'Farbige Schaufenster der Erlebniswelt' },
  { image: 'gallery-adventure.jpg', alt: 'Außenansicht der MO.life-Schaufenster' },
  { image: 'funderground.jpg', alt: 'Besucher in einem beleuchteten Fahrgeschäft bei Funderground' },
  { image: 'gallery-indoor.jpg', alt: 'Flur mit bunten Wandbildern' },
  { image: 'gallery-discovery.jpg', alt: 'Besucherin an einer interaktiven Station im Explorado' },
  { image: 'gallery-explorado.jpg', alt: 'Besucher vor einer großen interaktiven Projektion im Explorado' },
  { image: 'gallery-climbing.jpg', alt: 'Besucherin im Parcours von Stuntwerk' },
]
