(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const menu = $('menu-toggle'), nav = $('primary-nav');
  function closeMenu() {
    if (!menu || !nav) return;
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.querySelector('.sr-only').textContent = 'Menü öffnen';
  }
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.querySelector('.sr-only').textContent = open ? 'Menü schließen' : 'Menü öffnen';
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {closeMenu(); menu.focus();}
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', closeMenu);
  }

  const agents = {
    support: ['Kundenservice','Eine Kundenanfrage zur Lieferzeit vorbereiten.',['Anfrage und Kundendaten zuordnen','Lieferstatus im System prüfen','Antwortentwurf erstellen'],'Antwortentwurf mit aktuellem Lieferstatus und nächstem Schritt.'],
    sales: ['Vertrieb','Neue Anfragen für das Vertriebsteam priorisieren.',['Anfragen nach Bedarf kategorisieren','Relevante Produktinformationen suchen','Priorisierte Aufgaben vorbereiten'],'Vorschlag zur Priorisierung und ein Entwurf für den nächsten Kontakt.'],
    finance: ['Buchhaltung','Einen neuen Beleg zur Prüfung vorbereiten.',['Belegdaten erfassen','Mit Bestellung abgleichen','Abweichungen zur Prüfung markieren'],'Strukturierte Belegdaten mit markierten Prüfpunkten. Keine automatische Buchung.'],
    warehouse: ['Lager & Logistik','Artikel mit niedrigem Bestand identifizieren.',['Bestandsdaten prüfen','Offene Bestellungen abgleichen','Nachbestellbedarf vorschlagen'],'Eine Vorschlagsliste für die manuelle Freigabe durch das Lagerteam.'],
    marketing: ['Marketing','Die Entwicklung einer Kampagne analysieren.',['Kampagnenkennzahlen zusammenstellen','Entwicklung und Abweichungen prüfen','Maßnahmen vorschlagen'],'Zusammenfassung mit Prüfpunkten und Vorschlägen zur Optimierung.'],
    knowledge: ['Unternehmenswissen','Eine Frage zu internen Produktinformationen beantworten.',['Relevante Dokumente suchen','Passende Textstellen zusammenfassen','Antwort mit Quellen vorbereiten'],'Ein Antwortentwurf auf Basis der freigegebenen Wissensquellen.']
  };
  let current = 'support', timer = 0;
  const run = $('demo-run');
  function drawAgent(key) {
    if (!agents[key] || !$('agent-options')) return;
    window.clearTimeout(timer);
    current = key;
    const [title, request, steps, result] = agents[key];
    $('agent-options').querySelectorAll('button').forEach((b) => {
      const active = b.dataset.agent === key;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    $('agent-title').textContent = title;
    $('agent-request').textContent = request;
    $('agent-process').replaceChildren(...steps.map((step) => {
      const row = document.createElement('div'), sign = document.createElement('span');
      sign.textContent = '✓'; sign.setAttribute('aria-hidden', 'true');
      row.append(sign, document.createTextNode(step));
      return row;
    }));
    $('agent-status').textContent = 'Zur Prüfung bereit';
    $('agent-result').textContent = result;
    run.disabled = false;
    run.textContent = 'Beispielablauf simulieren →';
    $('demo-note').textContent = 'Simulation mit Beispieldaten, keine Live-Verbindung zu Ihren Systemen.';
  }
  if ($('agent-options')) {
    $('agent-options').addEventListener('click', (e) => {
      const button = e.target.closest('button[data-agent]');
      if (button) drawAgent(button.dataset.agent);
    });
    run.addEventListener('click', () => {
      const key = current;
      run.disabled = true;
      run.textContent = 'Simulation läuft …';
      $('agent-status').textContent = 'Beispiel wird verarbeitet';
      $('agent-result').textContent = 'Die drei Arbeitsschritte werden mit Beispieldaten simuliert.';
      timer = window.setTimeout(() => {
        if (current !== key) return;
        drawAgent(key);
        $('demo-note').textContent = 'Simulation abgeschlossen. Keine Daten wurden übertragen oder verändert.';
      }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 850);
    });
  }

  const packages = {
    ai: ['KI-Potenzialanalyse','Wir identifizieren Aufgaben und Abläufe, bei denen KI sinnvoll unterstützen kann.',['Bewertung Ihrer Arbeitsabläufe','Vorschlag für ein erstes Pilotprojekt']],
    jtl: ['JTL-Check','Wir prüfen Ihre bestehende JTL-Einrichtung.',['Prüfung von Shop, Wawi und Schnittstellen','Priorisierte Verbesserungsvorschläge']],
    plugin: ['Plugin-Workshop','Wir machen aus Ihrer Idee ein umsetzbares Konzept.',['Technischer Entwurf','Angebot für die Umsetzung']],
    invoice: ['E-Rechnungs-Check','Wir prüfen Ihre technischen Abläufe rund um E-Rechnungen.',['Empfang und Versand testen','Einrichtungsplan für Ihre Warenwirtschaft']],
    security: ['Security-Quickcheck','Ein erster Blick auf die Sicherheit Ihres Shops.',['Basisprüfung mit Ihrer Freigabe','Kurzer Bericht mit Empfehlungen']],
    access: ['Barrierefreiheits-Check','Wir prüfen die Zugänglichkeit ausgewählter Seiten.',['Prüfung der wichtigsten Seiten','Liste konkreter Korrekturen']]
  };
  if ($('package-options')) {
    $('package-options').addEventListener('click', (e) => {
      const button = e.target.closest('button[data-package]');
      if (!button || !packages[button.dataset.package]) return;
      const [title, description, points] = packages[button.dataset.package];
      $('package-options').querySelectorAll('button').forEach(b => {
        b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button));
      });
      $('package-title').textContent = title;
      $('package-description').textContent = description;
      $('package-list').replaceChildren(...points.map(point => {
        const li = document.createElement('li'); li.textContent = point; return li;
      }));
      $('package-cta').dataset.topic = title;
    });
  }
  if ($('topic')) {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('[data-topic]');
      if (link) {
        const value = link.dataset.topic;
        if ([...$('topic').options].some(o => o.value === value)) $('topic').value = value;
      }
    });
    const wanted = new URLSearchParams(location.search).get('topic');
    if (wanted && [...$('topic').options].some(o => o.value === wanted)) $('topic').value = wanted;
  }
  const form = $('contact-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      $('draft').value = ['Anfrage an Bresoft', 'Thema: ' + d.get('topic'), 'Name: ' + d.get('name'), 'Unternehmen: ' + (d.get('company') || '–'), 'E-Mail: ' + d.get('email'), '', d.get('message')].join('\n');
      $('form-output').hidden = false;
      $('form-status').textContent = 'Entwurf erstellt. Es wurde nichts gesendet.';
    });
    $('copy-draft').addEventListener('click', async () => {
      const draft = $('draft');
      try {
        await navigator.clipboard.writeText(draft.value);
        $('form-status').textContent = 'Entwurf kopiert.';
      } catch {
        draft.focus(); draft.select();
        $('form-status').textContent = 'Text markiert. Bitte mit Strg+C oder der Kopierfunktion Ihres Geräts kopieren.';
      }
    });
  }
})();
