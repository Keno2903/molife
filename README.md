# MO.life

Statische Website für das Family-Entertainment-Center in Troisdorf. React erstellt die Oberfläche, Vite baut die Startseite, das Impressum, die Datenschutzerklärung und die 404-Seite. Bilder, Video, PDF und Lato-Schriften liegen unter `public/media/`.

## Lokal starten

Mit Node.js 24 und npm im Repository-Verzeichnis ausführen.

```sh
npm ci
npm run dev
```

`npm run build` erzeugt den Produktionsbuild in `dist/`. `npm run preview` zeigt den Produktionsbuild lokal an.

## Cloudflare Pages

In **Workers & Pages** ein Pages-Projekt erstellen und das GitHub-Repository **Keno2903/molife** importieren.

| Einstellung | Wert |
| --- | --- |
| Produktionsbranch | `main` |
| Root-Verzeichnis | Repository-Wurzel |
| Build-Befehl | `npm run build` |
| Build-Ausgabeverzeichnis | `dist` |

Die Node-Version steht in `.node-version`. Der Build benötigt keine Umgebungsvariablen oder Pages Functions. [Cloudflare-Anleitung für React](https://developers.cloudflare.com/pages/framework-guides/deploy-a-react-site/)

Das Formular erzeugt einen E-Mail-Entwurf an `info@mo-life.de`. Besucher versenden ihn in ihrem E-Mail-Programm. Die Datenschutzhinweise beschreiben diesen Ablauf und das geplante Hosting über Cloudflare Pages.

Die Marken- und Medieninhalte stammen von [mo-life.de](https://mo-life.de/). Foto mit den grünen Klemmbausteinen © Marc Vollmannshauser laut Bildnachweis der Vorlage. Lato steht unter der SIL Open Font License, siehe `public/media/lato-license.txt`.
