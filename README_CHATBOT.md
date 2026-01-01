# Chatbot API Server - Vakjargon Coach

Deze Python server biedt een API endpoint voor de Vakjargon Coach pagina (`newpage.html`) om feedback te geven op zinnen met vakwoorden. De server gebruikt de OpenAI Assistant API voor intelligente feedback.

## Installatie

1. **Installeer Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Maak een `.env` bestand aan** in de root directory met de volgende inhoud:
   ```env
   # OpenAI API Configuratie
   OPENAI_API_KEY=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
   OPENAI_ASSISTANT_ID=asst_vUvc4qmHEWOAo4RDiFT3LV1P

   # Server configuratie
   PORT=5000
   DEBUG=True
   ```

   **⚠️ BELANGRIJK:** Het `.env` bestand bevat gevoelige API keys. Deel dit bestand NOOIT publiekelijk!

## Gebruik

### Server starten

**Windows:**
```bash
start_server.bat
```

**Linux/Mac:**
```bash
chmod +x start_server.sh
./start_server.sh
```

**Handmatig:**
```bash
python chatbot_server.py
```

De server start op `http://localhost:5000` (of de poort die je hebt ingesteld).

### API Endpoints

#### POST `/api/chat`
Geeft feedback op een zin met vakwoorden.

**Request:**
```json
{
  "sentence": "Ik heb de huisstijl toegepast in mijn maquette met een rustige compositie."
}
```

**Response:**
```json
{
  "success": true,
  "feedback": "Mooie zin! Je gebruikt \"huisstijl\", \"maquette\" en \"compositie\" op een goede manier...",
  "quality": "good",
  "vakwoorden_found": 3,
  "vakwoorden": ["huisstijl", "maquette", "compositie"]
}
```

#### GET `/api/health`
Health check endpoint om te controleren of de server actief is.

**Response:**
```json
{
  "status": "healthy",
  "message": "Chatbot API is actief"
}
```

## Configuratie

### API URL aanpassen

De `newpage.html` pagina gebruikt standaard `http://localhost:5000/api/chat`. 

Om de API URL aan te passen zonder de code te wijzigen:
1. Open `config.js`
2. Pas de `BASE_URL` aan naar je server URL
3. De pagina laadt automatisch deze configuratie

Voorbeeld voor een server op poort 8000:
```javascript
const API_CONFIG = {
    BASE_URL: 'http://localhost:8000',
    ENDPOINT: '/api/chat',
    TIMEOUT: 10000
};
```

### Server poort aanpassen

Pas de `PORT` variabele aan in `.env` (of maak het bestand aan):
```
PORT=8000
```

## OpenAI Assistant API

De server gebruikt de OpenAI Assistant API om feedback te geven. De assistant wordt aangeroepen via de `get_chatbot_feedback()` functie die:

1. Een nieuwe thread aanmaakt voor elke conversatie
2. De zin van de gebruiker toevoegt als message
3. De assistant run start
4. Wacht tot de assistant klaar is met het genereren van feedback
5. De feedback teruggeeft aan de frontend

De assistant ID en API key worden gelezen uit het `.env` bestand.

## Troubleshooting

- **CORS errors:** De server heeft CORS ingeschakeld voor lokaal ontwikkelen. Voor productie, pas de CORS instellingen aan.
- **Port al in gebruik:** Verander de `PORT` in `.env` naar een andere poort.
- **API niet bereikbaar:** Controleer of de server draait en of de URL in `newpage.html` correct is.
- **OpenAI API fouten:** 
  - Controleer of de `OPENAI_API_KEY` en `OPENAI_ASSISTANT_ID` correct zijn ingesteld in `.env`
  - Controleer of je OpenAI API credits hebt
  - Controleer of de assistant ID correct is
- **Timeout errors:** De assistant heeft maximaal 30 seconden om te reageren. Als dit te lang duurt, controleer je internetverbinding en OpenAI API status.

