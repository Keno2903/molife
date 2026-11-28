import { posts } from './posts.js'

export const siteOrigin = 'https://mo-life.de'
export const siteName = 'MO.life'

export const routes = [
  {
    path: '/',
    page: 'home',
    title: 'MO.life Troisdorf | Indoor-Freizeit, Spiel und Sport',
    description: 'Das Family-Entertainment-Center mitten in Troisdorf. Entdeckt Explorado, Funderground, Stuntwerk, Billard und weitere Angebote unter einem Dach.',
  },
  {
    path: '/angebote/',
    page: 'offers',
    title: 'Freizeitangebote in Troisdorf | MO.life',
    description: 'Abenteuermuseum, Lasertag, Klettern, Billard, Sammelkarten und Buddlys Lab im MO.life entdecken. Hier findet ihr die Angebote und Links zur Buchung.',
  },
  {
    path: '/anfahrt-parken/',
    page: 'directions',
    title: 'Anfahrt und Parkhaus Stadtmitte in Troisdorf | MO.life',
    description: 'So kommt ihr zum MO.life in Troisdorf. Parkhaus-Einfahrt Kirchstraße 1, Parktarif, Routenlink und Hinweise zur Anreise mit Bus und Bahn.',
  },
  {
    path: '/aktuelles/',
    page: 'news',
    title: 'Aktuelles aus Troisdorf | MO.life',
    description: 'Neuigkeiten aus dem MO.life, neue Angebote und Tipps für Veranstaltungen in der Troisdorfer Innenstadt.',
  },
  ...posts.map((post) => ({
    path: `/aktuelles/${post.slug}/`,
    page: 'article',
    article: post.slug,
    title: `${post.title} | MO.life`,
    description: post.summary,
    post,
  })),
  {
    path: '/impressum/',
    page: 'imprint',
    title: 'Impressum | MO.life',
    description: 'Anbieterinformationen und Kontakt für MO.life in Troisdorf.',
  },
  {
    path: '/datenschutz/',
    page: 'privacy',
    title: 'Datenschutz | MO.life',
    description: 'Datenschutzhinweise für die Website von MO.life.',
  },
  {
    path: '/404.html',
    page: 'missing',
    title: 'Seite nicht gefunden | MO.life',
    description: 'Diese Seite wurde nicht gefunden.',
    noindex: true,
  },
]

export function htmlFile({ path }) {
  return path.endsWith('/') ? path.slice(1) + 'index.html' : path.slice(1)
}
