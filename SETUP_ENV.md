# Environment Setup

## .env Bestand Aanmaken

Maak een `.env` bestand aan in de root directory van het project met de volgende inhoud:

```env
# OpenAI API Configuratie
OPENAI_API_KEY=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
OPENAI_ASSISTANT_ID=asst_vUvc4qmHEWOAo4RDiFT3LV1P

# Server configuratie
PORT=5000
DEBUG=True
```

## Belangrijk

- Het `.env` bestand bevat gevoelige API keys - deel dit bestand NOOIT publiekelijk
- Zorg dat `.env` in je `.gitignore` staat (als je Git gebruikt)
- Zonder dit bestand werkt de chatbot functionaliteit niet


