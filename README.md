# Koken met Jasper

De favoriete recepten die thuis vaak worden gemaakt, op [kokenmetjasper.nl](https://kokenmetjasper.nl).

## Wat de site doet

- **Meerekenen met het aantal personen:** pas het aantal personen aan en alle hoeveelheden rekenen mee, in de ingrediëntenlijst én in de bereiding.
- **Goed Nederlands:** enkelvoud en meervoud gaan vanzelf goed (1 ui, 2 uien; 1 teentje knoflook, 3 teentjes knoflook), met nette breuken (½, ¾).
- **Printvriendelijk:** elk recept past op een A4, met afvinkhokjes, voor het gekozen aantal personen.
- **Zoeken en filteren** op titel, ingrediënt, categorie en tags.
- **Bronvermelding:** recepten van social media of uit kookboeken staan erbij met een verwijzing naar de maker.
- **Boodschappen:** ingrediënten zijn naar de boodschappen-app Bring! te sturen.

## Techniek

- [React](https://react.dev) (Create React App) met React Router.
- Recepten staan als JSON in `src/data/recipes/`.
- Bij het bouwen worden alle pagina's vooraf gerenderd (`scripts/prerender.js`), met receptgegevens voor zoekmachines en een sitemap. Foto's worden verkleind naar WebP (`scripts/optimize-images.js`).
- Gehost op GitHub Pages; elke wijziging op `main` wordt automatisch gebouwd en gepubliceerd via GitHub Actions (`.github/workflows/deploy.yml`).

## Zelf draaien

```bash
npm ci
```

```bash
npm start
```

```bash
npm test
```

```bash
npm run build
```

## Receptformaat (kort)

Ingrediënten schrijf je in het enkelvoud; het meervoud volgt vanzelf.

```json
{ "id": "ui", "name": "ui", "amount": 1 }
{ "id": "knoflook", "name": "knoflook", "amount": 2, "unit": "teentje" }
{ "id": "gnocchi", "name": "verse gnocchi", "amount": 400, "unit": "gr" }
```

In de bereiding verwijst `{ui}` naar het ingrediënt mét hoeveelheid ("2 uien") en `{ui:naam}` alleen naar de naam ("uien"). Klopt een meervoud niet, voeg het woord dan toe aan `src/data/pluralWords.json`.
