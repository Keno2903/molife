import { StrictMode, useLayoutEffect, useRef, useState } from 'react'
import {
  categories, email, gallery, instagramUrl, mapUrl,
  location, media, parkingAccessUrl, parkingAddress, parkingDirectionsUrl, parkingRate,
  barOpeningDate, partners, siteAddress, siteOpeningHours, ticketUrl,
} from './content.js'
import { Imprint, Privacy } from './legal.jsx'
import { NewsArticle, NewsIndex, NewsPreview } from './news.jsx'

function InstagramLink() {
  return (
    <a className="social-link" href={instagramUrl} aria-label="MO.life auf Instagram">
      <span className="instagram-icon" aria-hidden="true" />
    </a>
  )
}

function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef(null)

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <div className="container header-inner">
        <a className="header-logo" href="/" aria-label="MO.life – Startseite">
          <img src={media + 'logo.svg'} alt="" width="150" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={toggle}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true" />
        </button>
        <nav id="main-nav" className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Hauptnavigation">
          <a href="/" onClick={() => setMenuOpen(false)} aria-current={page === 'home' ? 'page' : undefined}>Home</a>
          <a href="/angebote/" onClick={() => setMenuOpen(false)} aria-current={page === 'offers' ? 'page' : undefined}>Angebote</a>
          <a href="/aktuelles/" onClick={() => setMenuOpen(false)} aria-current={page === 'news' ? 'page' : undefined}>Aktuelles</a>
          <a href="/#vision-section" onClick={() => setMenuOpen(false)}>Vision</a>
          <a href="/anfahrt-parken/" onClick={() => setMenuOpen(false)} aria-current={page === 'directions' ? 'page' : undefined}>Anfahrt &amp; Parken</a>
          <a className="button button-brand" href="/#kontakt-section" onClick={() => setMenuOpen(false)}>Kontakt aufnehmen</a>
          <InstagramLink />
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-categories" aria-label="Themenwelten">
        {categories.map(({ image, label, target }) => (
          <a className={`category category-${image}`} href={`#${target}`} key={image}>
            <img src={`${media}${image}.svg`} alt={label} />
          </a>
        ))}
      </div>
      <div className="hero-content">
        <img className="hero-logo" src={media + 'wordmark.svg'} alt="MO.life – makes my day" width="400" height="130" />
        <h1 id="home-title">Das neue Family-Entertainment-Center <br />in Troisdorf</h1>
        <div className="button-group">
          <a className="button button-white" href="#bar-billard-dart">Mehr zur Bar im Erdgeschoss</a>
          <a className="button button-hero" href="#angebote-section">Angebote entdecken</a>
        </div>
      </div>
    </section>
  )
}

function Bar() {
  return (
    <article className="bar-feature split" id="bar-billard-dart" aria-labelledby="bar-title">
      <div className="copy">
        <p className="eyebrow">Eröffnung am {barOpeningDate} im Erdgeschoss</p>
        <h3 id="bar-title">Bar, Billard und Dart</h3>
      </div>
      <div className="copy">
        <p>Ab {barOpeningDate} könnt ihr euch auf einen Drink treffen, eine Runde Billard spielen oder euch am Dartboard messen.</p>
        <a className="button button-white" href="/aktuelles/bar-im-erdgeschoss/">Mehr zur neuen Bar</a>
      </div>
    </article>
  )
}

function Gallery() {
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(0)
  const activeImage = gallery[index]

  function move(offset) {
    setIndex((current) => (current + offset + gallery.length) % gallery.length)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <>
      <div className="gallery" aria-label="Bildergalerie">
        {gallery.map(({ image, alt }, imageIndex) => (
          <button
            className="gallery-item"
            type="button"
            key={image}
            aria-label={`${alt} – Bild vergrößern`}
            onClick={() => {
              setIndex(imageIndex)
              dialogRef.current.showModal()
            }}
          >
            <img src={media + image} alt={alt} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog className="lightbox" ref={dialogRef} aria-label="Bildergalerie" onKeyDown={handleKeyDown}>
        <div className="lightbox-top">
          <p aria-live="polite">Bild {index + 1} von {gallery.length}</p>
          <button type="button" onClick={() => dialogRef.current.close()}>Schließen</button>
        </div>
        <img src={media + activeImage.image} alt={activeImage.alt} />
        <div className="lightbox-controls">
          <button type="button" onClick={() => move(-1)}>Zurück</button>
          <button type="button" onClick={() => move(1)}>Weiter</button>
        </div>
      </dialog>
    </>
  )
}

function About() {
  return (
    <>
      <section className="section about-intro" id="mitten-in-der-stadt-section">
        <div className="container split">
          <Gallery />
          <div className="copy">
            <p className="eyebrow">Makes my day</p>
            <h2>Mitten in der Stadt. Mitten im Leben.</h2>
            <p>Auf rund 10.000 Quadratmetern entsteht mitten in Troisdorf ein Ort für gemeinsame Erlebnisse. Hier treffen Bewegung, spielerisches Lernen und Veranstaltungen unter einem Dach zusammen.</p>
            <p>Ob mit Familie oder Freunden, für einen ganzen Tag oder einen kurzen Abstecher – bei MO.life könnt ihr zusammen Neues ausprobieren.</p>
            <a className="button button-brand" href="#angebote-section">MO.life entdecken</a>
          </div>
        </div>
      </section>
      <section className="section about-detail" id="was-ist-section">
        <div className="container split">
          <div className="copy">
            <p className="eyebrow">Makes my day</p>
            <h2>Was ist MO.life?</h2>
            <p>MO.life ist ein Treffpunkt für verschiedene Generationen. Gemeinsam mit seinen Partnern entwickelt das Center Freizeitangebote, die Menschen in der Troisdorfer Innenstadt zusammenbringen.</p>
            <a className="button button-brand" href="#vision-section">Mehr über MO.life</a>
          </div>
          <video id="movideo" className="feature-video" controls playsInline preload="none" poster={media + 'gallery-explorado.jpg'} aria-label="MO.life im Video">
            <source src={media + 'molife.mp4'} type="video/mp4" />
            <a href={media + 'molife.mp4'}>MO.life-Video öffnen</a>
          </video>
        </div>
      </section>
      <section className="section location-section" id="vision-section">
        <div className="container split" id="warum-section">
          <img className="feature-image" src={media + 'location.webp'} alt="Blick über die Rolltreppen im MO.life in Troisdorf" loading="lazy" />
          <div className="copy">
            <p className="eyebrow">Makes my day</p>
            <h2>Warum dieser Standort?</h2>
            <p>MO.life liegt im Herzen Troisdorfs zwischen Köln und Bonn. Das Center ist zu Fuß aus der Innenstadt und mit dem Auto über das <a href="#parkhaus">Parkhaus</a> erreichbar.</p>
            <p>Unsere Vision ist ein belebter Ort in der Innenstadt, an dem Menschen sich begegnen, gemeinsam aktiv sind und gerne wiederkommen.</p>
            <a className="button button-brand" href="#kontakt-section">Kontakt aufnehmen</a>
          </div>
        </div>
      </section>
    </>
  )
}

function Offers({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2'

  return (
    <section className="section offers" id="angebote-section">
      <div className="container">
        <div className="section-intro">
          <Heading>{standalone ? 'Freizeitangebote in Troisdorf' : 'Alle unter einem Dach'}</Heading>
          {standalone ? (
            <p>Im Family-Entertainment-Center MO.life, {siteAddress}, könnt ihr klettern, spielen, experimentieren und gemeinsam Zeit verbringen. Öffnungszeiten und Buchung findet ihr beim jeweiligen Angebot.</p>
          ) : (
            <p>Spiel, Sport und Entdeckungen an einem Ort. Lernt die Angebote kennen und stellt euch euren Besuch bei MO.life zusammen.</p>
          )}
        </div>
        <Bar />
        <div className="partner-grid">
          {partners.map(({ id, name, image, alt, wordmark, description, href, link }) => (
            <article className="partner" id={id} key={id}>
              <img className={wordmark ? 'partner-wordmark' : undefined} src={media + image} alt={alt} loading="lazy" width="360" height="234" />
              <div className="partner-content">
                <h3>{name}</h3>
                <p>{description}</p>
                <a className="button button-white" href={href}>{link}</a>
              </div>
            </article>
          ))}
        </div>
        {standalone && <a className="button button-white offers-directions" href="/anfahrt-parken/">Anfahrt &amp; Parken</a>}
      </div>
    </section>
  )
}

function PressAndEvents() {
  return (
    <>
      <section className="section" id="presse-section">
        <div className="container copy">
          <h2>Presse</h2>
          <p>Informationen zum Standort und zur Zusammenarbeit von Explorado und MO.life.</p>
          <a className="press-link" href={media + 'presseinformation.pdf'}>Presseinformation zu Explorado und MO.life <span>PDF</span></a>
        </div>
      </section>
      <section className="section event-section" id="cta-section">
        <div className="container split">
          <div className="copy">
            <h2>Bereit für ein ungewöhnliches Projekt?</h2>
            <p>Ihr möchtet bei MO.life ein Event veranstalten oder mit uns zusammenarbeiten? Erzählt uns von eurer Idee.</p>
          </div>
          <div className="button-group">
            <a className="button button-white" href="#kontakt-section">Jetzt anfragen</a>
            <a className="button button-hero" href={ticketUrl}>Kombiticket buchen</a>
          </div>
        </div>
      </section>
    </>
  )
}

function Parking({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2'

  return (
    <section className="section" id="parkhaus" aria-labelledby="parking-title">
      <div className="container split">
        <div className="copy">
          <Heading id="parking-title">{standalone ? 'Anfahrt und Parken am MO.life' : 'Parkhaus Stadtmitte'}</Heading>
          <p>Parkt direkt am MO.life. Die Einfahrt liegt auf der Gebäuderückseite an der Kirchstraße. Vom Parkhaus gelangt ihr über das Treppenhaus ins MO.life.</p>
          {standalone ? (
            <>
              <p>Der Haupteingang liegt in der Fußgängerzone an der {siteAddress}.</p>
              <a href={parkingAccessUrl}>Hinweise zum barrierefreien Zugang beim Explorado</a>
            </>
          ) : (
            <a href="/anfahrt-parken/">Anfahrt und Parken im Überblick</a>
          )}
        </div>
        <div className="parking-details">
          {standalone && <h2>Parkhaus Stadtmitte</h2>}
          <dl>
            <div>
              <dt>Adresse fürs Navi</dt>
              <dd>{parkingAddress}</dd>
            </div>
            <div>
              <dt>Parktarif</dt>
              <dd>{parkingRate}</dd>
            </div>
          </dl>
          <a className="button button-brand" href={parkingDirectionsUrl}>Route zur Parkhauseinfahrt</a>
        </div>
      </div>
      {standalone && (
        <div className="container split visit-details">
          <div className="copy">
            <h2>Mit Bus und Bahn</h2>
            <p>Die Bushaltestelle Troisdorf Ursulaplatz liegt hinter dem Gebäude. Vom Bahnhof Troisdorf erreicht ihr MO.life zu Fuß.</p>
            <a href={mapUrl}>MO.life auf der Karte öffnen</a>
          </div>
          <div className="copy">
            <h2>Öffnungszeiten des Centers</h2>
            <p>Montag bis Sonntag, {siteOpeningHours}. Die einzelnen Angebote haben eigene Öffnungszeiten.</p>
            <a href="/angebote/">Zu den Angeboten</a>
          </div>
        </div>
      )}
    </section>
  )
}

function Contact() {
  const [draftLink, setDraftLink] = useState('')

  function openDraft(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const phone = data.get('phone').trim()
    const lines = [
      `Name: ${data.get('name').trim()}`,
      `E-Mail: ${data.get('email').trim()}`,
      ...(phone ? [`Telefon: ${phone}`] : []),
      '',
      data.get('message').trim(),
    ]
    const draft = `mailto:${email}?subject=${encodeURIComponent('Anfrage an MO.life')}&body=${encodeURIComponent(lines.join('\r\n'))}`
    setDraftLink(draft)
    window.location.href = draft
  }

  return (
    <section className="section contact-section" id="kontakt-section">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow">Wir freuen uns auf deine Nachricht</p>
          <h2>Kontakt</h2>
          <p>Habt ihr Fragen zum Besuch, zu Veranstaltungen oder zu einer Partnerschaft? Schreibt uns gern.</p>
        </div>
        <div className="split contact-layout" id="kontakt">
          <div className="contact-details">
            <address>
              <a href={mapUrl}>{siteAddress}</a><br />
              <a href={`mailto:${email}`}>{email}</a>
            </address>
            <p className="opening-hours"><span>Mo. – So.</span><strong>{siteOpeningHours}</strong></p>
          </div>
          <form className="contact-form" action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={openDraft}>
            <label>Name <span aria-hidden="true">*</span><input name="name" autoComplete="name" required maxLength="120" /></label>
            <div className="contact-fields">
              <label>E-Mail <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required maxLength="254" /></label>
              <label>Telefonnummer<input name="phone" type="tel" autoComplete="tel" maxLength="50" /></label>
            </div>
            <label>Nachricht <span aria-hidden="true">*</span><textarea name="message" rows="5" required /></label>
            <button className="button button-brand" type="submit">E-Mail-Entwurf öffnen</button>
            <p className="form-note">Deine Angaben werden in deinem E-Mail-Programm als Entwurf geöffnet. Mehr dazu in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>
            <div role="status">
              {draftLink && <p className="form-note">Falls sich dein E-Mail-Programm nicht geöffnet hat, kannst du den <a href={draftLink}>Entwurf erneut öffnen</a>.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a href="/" aria-label="MO.life – Startseite">
          <img src={media + 'wordmark.svg'} alt="" width="200" height="65" loading="lazy" />
        </a>
        <address>
          <a href={mapUrl}>{location.street}<br />{location.postalCode} {location.city}</a><br />
          <a href={`mailto:${email}`}>{email}</a>
        </address>
        <div className="footer-social"><span>Folge uns</span><InstagramLink /></div>
      </div>
      <div className="container footer-bottom">
        <p>© MO.life</p>
        <nav aria-label="Rechtliche Informationen">
          <a href="/impressum/">Impressum</a>
          <a href="/datenschutz/">Datenschutz</a>
        </nav>
      </div>
    </footer>
  )
}

function Home() {
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView()
  }, [])

  return <><Hero /><NewsPreview /><About /><Offers /><PressAndEvents /><Parking /><Contact /></>
}

function Missing() {
  return (
    <section className="container section legal">
      <h1>Seite nicht gefunden</h1>
      <p>Die aufgerufene Adresse ist nicht verfügbar.</p>
      <a className="button button-brand" href="/">Zur Startseite</a>
    </section>
  )
}

const pages = {
  home: Home,
  offers: () => <Offers standalone />,
  directions: () => <Parking standalone />,
  imprint: Imprint,
  privacy: Privacy,
  news: NewsIndex,
  article: NewsArticle,
  missing: Missing,
}

export function App({ page, article }) {
  const Page = pages[page] ?? Missing

  return (
    <StrictMode>
      <Header page={page} />
      <main id="inhalt" tabIndex={-1}><Page article={article} /></main>
      <Footer />
    </StrictMode>
  )
}
