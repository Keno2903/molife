# MO.life

Statische Website für das Family-Entertainment-Center in Troisdorf. React erstellt die Oberfläche, Vite baut die Startseite, die Rubrik Aktuelles mit ihren Beitragsseiten, das Impressum, die Datenschutzerklärung die Angebotsübersicht, die Anfahrtsseite und die 404-Seite. Bilder, Video, PDF und Lato-Schriften liegen unter `public/media/`.

## Lokal starten

Mit Node.js 24 und npm im Repository-Verzeichnis ausführen.

```sh
npm ci
npm run dev
```

`npm run build` erzeugt den Produktionsbuild in `dist/` und rendert die Seiten dort als vollständiges HTML. React übernimmt anschließend die interaktiven Funktionen im Browser. `npm run preview` zeigt den Produktionsbuild lokal an.

## Beiträge

Die Beiträge stehen in `src/posts.js`. Zu jedem Beitrag gehört eine HTML-Seite unter `aktuelles/<slug>/index.html` mit passendem `data-article`. Aus den Beitragsdaten entstehen die Liste, die Startseitenvorschau, die Metadaten und der Sitemap-Eintrag.

## Cloudflare Pages

In **Workers & Pages** ein Pages-Projekt erstellen und das GitHub-Repository **Keno2903/molife** importieren.

| Einstellung | Wert |
| --- | --- |
| Produktionsbranch | `main` |
| Root-Verzeichnis | Repository-Wurzel |
| Build-Befehl | `npm run build` |
| Build-Ausgabeverzeichnis | `dist` |

Die Node-Version steht in `.node-version`. Der Build benötigt keine Umgebungsvariablen oder Pages Functions. [Cloudflare-Anleitung für React](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/)

## Umzug von mo-life.de

`https://mo-life.de` ist die kanonische Domain. Die drei Seiten aus der bisherigen Sitemap bleiben unter `/`, `/impressum/` und `/datenschutz/` erreichbar. Die Regeln in `public/_redirects` leiten die alten Sitemap-Adressen und bestehende Medienlinks auf die entsprechenden neuen Dateien weiter. Bestehende Startseiten-Links mit Sprungmarken wie `/#angebote-section` funktionieren weiterhin.

Beim Livegang die Pages-Domain auf `https://mo-life.de` weiterleiten und die für die Suche vorgesehenen Crawler in Cloudflare prüfen. Danach `https://mo-life.de/sitemap.xml` in der [Google Search Console](https://search.google.com/search-console/about) und bei [Bing Webmaster Tools](https://www.bing.com/webmasters/) einreichen. Die Google-Verifizierung kontrollieren und im URL-Prüftool Startseite, Angebote und Anfahrt testen. [Google-Leitfaden für den Hostingwechsel](https://developers.google.com/search/docs/crawling-indexing/site-move-no-url-changes)

Das Formular erzeugt einen E-Mail-Entwurf an `info@mo-life.de`. Besucher versenden ihn in ihrem E-Mail-Programm. Die Datenschutzhinweise beschreiben diesen Ablauf und das geplante Hosting über Cloudflare Pages.

Die MO.life-Marken- und Medieninhalte stammen von [mo-life.de](https://mo-life.de/). Die Konzeptdarstellung der Kuscheltiere stammt von [buddlys.de](https://buddlys.de/). Foto mit den grünen Klemmbausteinen © Marc Vollmannshauser laut Bildnachweis der Vorlage. Das Logo von Card &amp; Soul stammt von [cardandsoul.de](https://cardandsoul.de/). Das Foto des bisherigen Ladens stammt von [TROWISTA](https://www.trowista.de/aktuelles/neuer-treffpunkt-fuer-kartenfans). Lato steht unter der SIL Open Font License, siehe `public/media/lato-license.txt`.
