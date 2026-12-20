# Build_Voyager1_Exp_API

Deze API berekent de actuele afstand, lichttijd en snelheid van Voyager 1 en levert de onderdelen van het verhaal uit de database. Bezoekers kunnen er ook berichten naar Voyager 1 mee versturen, bekijken, aanpassen en intrekken.

## Lokaal starten

1. Installeer de packages: `npm install`
2. Maak een `.env` volgens `.env.example`.
3. Zet de onderdelen in de database: `npm run seed`
4. Start de API: `npm run dev`

De API draait daarna op `http://localhost:3000`.

## Omgevingsvariabelen

| Naam | Betekenis | Standaard |
|---|---|---|
| `PORT` | Poort waarop de server luistert | `3000` |
| `MONGODB_URI` | Verbinding met de MongoDB-database | `mongodb://127.0.0.1:27017/voyager` |

## Routes

| Methode | Route | Doel |
|---|---|---|
| GET | `/api/v1/voyager` | Actuele afstand, lichttijd en snelheid van Voyager 1 |
| GET | `/api/v1/onderdelen` | Alle onderdelen van het verhaal |
| GET | `/api/v1/berichten` | Alle berichten met status en voortgang, nieuwste eerst |
| POST | `/api/v1/berichten` | Een bericht versturen; `naam` en `tekst` zijn verplicht, `breedte` en `lengte` (de plaats van de bezoeker) zijn optioneel |
| PUT | `/api/v1/berichten/:id` | Een bericht aanpassen (`naam` en/of `tekst`) |
| DELETE | `/api/v1/berichten/:id` | Een bericht intrekken |

Bij `voyager` bevat het antwoord de afstand in kilometer en in astronomische eenheden, de lichttijd in seconden, de snelheid en het tijdstip waarop de gegevens zijn berekend.

Bij `onderdelen` bevat het antwoord een lijst met de onderdelen van het verhaal.

Bij het ophalen van `berichten` bevat het antwoord alle berichten, op volgorde van nieuwste naar oudste, met per bericht een status (`onderweg` of `aangekomen`) en een voortgang tussen 0 en 1.

Bij het versturen van een bericht wordt het aangemaakte bericht teruggegeven met de berekende gegevens en status. Bij het aanpassen wordt het bijgewerkte bericht teruggegeven. Bij het intrekken wordt geen berichtgegevensobject teruggegeven; het antwoord heeft een lege `data`-waarde.

## Berichten

Een bericht bevat de volgende velden:

- `naam` is verplicht en mag maximaal 30 tekens bevatten.
- `tekst` is verplicht en mag maximaal 140 tekens bevatten.
- `breedte` is optioneel, ligt tussen -90 en 90 en geeft de plaats van de bezoeker op aarde aan.
- `lengte` is optioneel, ligt tussen -180 en 180 en geeft de plaats van de bezoeker op aarde aan.
- `breedte` en `lengte` moeten door de client worden afgerond op één decimaal.

De server berekent zelf de velden `verzonden` (het tijdstip van verzenden), `afstand_km` (de afstand), `reistijd_s` (de reistijd), `aankomst` (het tijdstip van aankomst) en `antwoord_ten_vroegste` (het vroegste tijdstip van een antwoord).

## Foutmeldingen

Bij een fout geeft de API de status `error` en een beschrijvend bericht in het antwoord.

Status 400 wordt gegeven voor ongeldig berichtgegevens, bijvoorbeeld een tekst die langer is dan 140 tekens of een breedtegraad buiten het bereik van -90 tot 90.

Status 404 wordt gegeven als een bericht niet bestaat of als een route niet bestaat.

## Live

De API draait op Render: `https://build-voyager1-exp-api.onrender.com`

De route `https://build-voyager1-exp-api.onrender.com/api/v1/voyager` geeft een geldig antwoord.

De live site staat op `https://build-voyager1-exp.onrender.com` en roept de API aan via `/api`.

De gratis service van Render slaapt na ongeveer 15 minuten zonder verkeer, dus het eerste verzoek daarna kan traag zijn.
