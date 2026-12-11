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
| POST | `/api/v1/berichten` | Een bericht versturen met `naam` en `tekst` |
| PUT | `/api/v1/berichten/:id` | Een bericht aanpassen (`naam` en/of `tekst`) |
| DELETE | `/api/v1/berichten/:id` | Een bericht intrekken |

## Live

De API draait op Render: `https://build-voyager1-exp-api.onrender.com`

De route `https://build-voyager1-exp-api.onrender.com/api/v1/voyager` geeft een geldig antwoord.

De gratis service van Render slaapt na ongeveer 15 minuten zonder verkeer, dus het eerste verzoek daarna kan traag zijn.
