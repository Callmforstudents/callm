# Test Instructies - Chatbot API Server

## ✅ Configuratie Controle

De volgende controles zijn uitgevoerd:

1. ✅ Python is geïnstalleerd (versie 3.12.10)
2. ✅ Dependencies zijn geïnstalleerd (Flask, OpenAI, etc.)
3. ✅ `.env` bestand wordt correct gelezen
4. ✅ OpenAI API key is aanwezig
5. ✅ OpenAI Assistant ID is aanwezig
6. ✅ OpenAI client wordt correct geïnitialiseerd

## 🚀 Server Starten

### Optie 1: Gebruik het start script (aanbevolen)
```bash
start_server.bat
```

### Optie 2: Start handmatig
```bash
python chatbot_server.py
```

Je zou moeten zien:
```
🚀 Chatbot server start op poort 5000
📡 API endpoint: http://localhost:5000/api/chat
💚 Health check: http://localhost:5000/api/health
✅ OpenAI Assistant geconfigureerd (ID: asst_vUvc4qmHEWOAo4R...)
 * Running on http://0.0.0.0:5000
```

## 🧪 Testen

### 1. Test de health endpoint

Open in je browser:
```
http://localhost:5000/api/health
```

Je zou moeten zien:
```json
{
  "status": "healthy",
  "message": "Chatbot API is actief"
}
```

### 2. Test de chat endpoint

Gebruik het test script:
```bash
python test_api.py
```

Of test handmatig met curl (PowerShell):
```powershell
$body = @{sentence="Ik heb de huisstijl toegepast in mijn maquette met een rustige compositie."} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:5000/api/chat" -Method Post -Body $body -ContentType "application/json"
```

### 3. Test in de browser

1. Start de server (zie hierboven)
2. Open `newpage.html` in je browser
3. Typ een zin met vakwoorden, bijvoorbeeld:
   - "Ik heb de huisstijl toegepast in mijn maquette met een rustige compositie."
4. Klik op "Feedback vragen"
5. Je zou feedback moeten krijgen van de OpenAI Assistant

## ⚠️ Troubleshooting

### Server start niet
- Controleer of poort 5000 niet al in gebruik is
- Verander de `PORT` in `.env` naar een andere poort (bijv. 5001)
- Controleer of er geen firewall de verbinding blokkeert

### OpenAI API fouten
- Controleer of je OpenAI API credits hebt
- Controleer of de API key correct is in `.env`
- Controleer of de Assistant ID correct is

### CORS errors
- De server heeft CORS ingeschakeld voor lokaal ontwikkelen
- Als je problemen hebt, controleer of de server draait op `http://localhost:5000`

## 📝 Volgende Stappen

1. Start de server met `start_server.bat` of `python chatbot_server.py`
2. Laat de server draaien (houd het terminal venster open)
3. Open `newpage.html` in je browser
4. Test de chatbot functionaliteit

De chatbot gebruikt nu volledig de OpenAI Assistant API voor feedback!


