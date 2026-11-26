import { email } from './content.js'

const phone = '+49 30 2830 57455'

function CompanyAddress() {
  return (
    <address>
      Morrow Places GmbH<br />
      Chausseestraße 13<br />
      10115 Berlin
    </address>
  )
}

function CompanyContact() {
  return (
    <p>
      Telefon <a href="tel:+4930283057455">{phone}</a><br />
      E-Mail <a href={`mailto:${email}`}>{email}</a>
    </p>
  )
}

export function Imprint() {
  return (
    <section className="section container legal">
      <h1>Impressum</h1>
      <CompanyAddress />
      <p>Handelsregister HRB 126463, Amtsgericht Köln</p>
      <p>Vertreten durch Andreas Waschk und Detlef Wintzen</p>
      <h2>Kontakt</h2>
      <CompanyContact />
      <h2>Verbraucherstreitbeilegung</h2>
      <p>Die Morrow Places GmbH nimmt an keinem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und ist dazu auch nicht verpflichtet.</p>
    </section>
  )
}

export function Privacy() {
  return (
    <section className="section container legal">
      <h1>Datenschutzerklärung</h1>
      <h2>Verantwortliche Stelle</h2>
      <CompanyAddress />
      <CompanyContact />
      <h2>Bereitstellung der Website</h2>
      <p>Diese Website ist für das Hosting über Cloudflare Pages eingerichtet. Bei einem Aufruf über Cloudflare verarbeitet der Anbieter technische Verbindungsdaten wie IP-Adressen, um die Seite auszuliefern und den Betrieb zu sichern. Rechtsgrundlage ist das berechtigte Interesse an einer sicheren und zuverlässigen Bereitstellung nach Art. 6 Abs. 1 lit. f DSGVO.</p>
      <p>Cloudflare kann Daten auch in den USA verarbeiten. Details zur Verarbeitung und zu internationalen Datentransfers stehen in den <a href="https://www.cloudflare.com/de-de/privacypolicy/">Datenschutzhinweisen von Cloudflare</a>.</p>
      <h2>Kontakt per E-Mail</h2>
      <p>Das Formular erzeugt im Browser einen Entwurf für das E-Mail-Programm auf Ihrem Gerät. Die Formularfelder werden beim Erstellen des Entwurfs nicht an die Website übertragen. Wenn Sie die Nachricht versenden, verarbeitet die Morrow Places GmbH die darin enthaltenen Angaben zur Bearbeitung Ihrer Anfrage.</p>
      <p>Die Verarbeitung erfolgt je nach Anlass zur Anbahnung oder Erfüllung eines Vertrags nach Art. 6 Abs. 1 lit. b DSGVO oder zur Beantwortung Ihrer Anfrage nach Art. 6 Abs. 1 lit. f DSGVO. Die Angaben werden so lange gespeichert, wie dies zur Bearbeitung erforderlich ist oder gesetzliche Aufbewahrungsfristen dies vorgeben.</p>
      <h2>Medien und externe Links</h2>
      <p>Schriftarten, Bilder und Videos dieser Website werden mit der Website ausgeliefert. Für Angebote, die Sie über externe Links öffnen, gelten die Datenschutzhinweise der jeweiligen Anbieter.</p>
      <h2>Ihre Rechte</h2>
      <p>Sie können nach Maßgabe der DSGVO Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Sie können einer Verarbeitung aus Gründen widersprechen, die sich aus Ihrer besonderen Situation ergeben, sofern diese auf Art. 6 Abs. 1 lit. f DSGVO beruht. Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren.</p>
      <p>Für Anfragen zum Datenschutz erreichen Sie uns unter <a href={`mailto:${email}`}>{email}</a>.</p>
    </section>
  )
}
