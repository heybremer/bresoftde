# Bresoft Website

Responsive deutschsprachige Website für KI, Softwareentwicklung und E-Commerce.
Statisch, ohne Build-Schritt: `index.html` im Browser öffnen oder lokal mit
`python3 -m http.server 8000` starten.

## Struktur

- `index.html`: Startseite mit interaktivem KI-Agenten-Beispiel, Leistungen, E-Commerce, Plugins, Projektablauf, Paketen und Kontaktentwurf
- `styles.css`: zentrale Design-Tokens und responsive Darstellung
- `app.js`: mobile Navigation, Agenten-Simulation, Paketauswahl und lokaler Anfrageentwurf
- `logo.webp`: geliefertes Bresoft-Logo im Originalformat
- `hero.webp`: vorhandenes Bannerbild, in der Oberfläche mit einem kühlen Farbfilter eingebunden
- `ki-automatisierung.html`, `softwareentwicklung.html`, `e-commerce.html`: Leistungsdetailseiten
- `impressum.html`, `datenschutz.html`: ausdrücklich nicht veröffentlichungsreife Platzhalter

Markenfarben: Navy (#0B3868) und Türkis (#00A49C), aus dem Logo angenähert.
Es werden keine externen Schriftarten, Bibliotheken oder Tracking-Dienste geladen.

## Vor Veröffentlichung erforderlich

- Verifizierte Betreiber-/Kontaktdaten und vollständige, geprüfte Rechtstexte
- Sichere serverseitige Anbindung des Kontaktformulars, einschließlich Validierung, Spam-Schutz, Datenschutz und Empfänger
- Echte Kundenreferenzen, sofern hierfür Freigaben vorliegen; die Beispiele auf der Startseite sind ausdrücklich illustrative Szenarien
- Offizieller Plugin-Katalog mit verifizierten Produktdaten, Versionen, Preisen und Dokumentation
- Hochauflösende oder vektorbasierte Logo-Datei für große Darstellungen
- Visuelles Browsing, mobile und Desktop-Interaktionstests sowie Accessibility-/Performance-Audit vor Launch

Die KI-Demo ist eine lokale Simulation: Sie verwendet keine Live-Verbindung und verarbeitet keine Kundendaten.
Der Anfrageentwurf bleibt lokal in der Browser-Sitzung; es wird keine Anfrage versendet.
Eine spätere Migration auf eine Framework-Architektur (z. B. Next.js) kann erfolgen, wenn dynamische Produktdaten und Kundenkonten benötigt werden.
