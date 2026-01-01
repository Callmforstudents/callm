# .env Bestand Bijwerken

## Probleem
De API key in je `.env` bestand komt niet overeen met de key die je hebt opgegeven.

## Oplossing

Open het `.env` bestand en controleer/update de volgende regels:

```env
OPENAI_API_KEY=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
OPENAI_ASSISTANT_ID=asst_vUvc4qmHEWOAo4RDiFT3LV1P
```

## Belangrijk:
1. **Geen aanhalingstekens** rond de API key
2. **Geen spaties** voor of na de `=` tekens
3. **Geen nieuwe regels** in de API key zelf
4. Zorg dat de hele API key op één regel staat

## Na het bijwerken:
1. Sla het `.env` bestand op
2. Herstart de server (stop met Ctrl+C en start opnieuw)
3. Test opnieuw

## Controleren of het werkt:
```bash
python check_env.py
```

Dit script controleert of de API key correct wordt gelezen.


