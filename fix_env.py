"""
Script om .env bestand te repareren - zorgt dat API key op één regel staat
"""
import re

env_file = ".env"

# De juiste API key en Assistant ID (op één regel!)
CORRECT_API_KEY = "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"
CORRECT_ASSISTANT_ID = "asst_vUvc4qmHEWOAo4RDiFT3LV1P"

print("=" * 60)
print("REPAREREN .ENV BESTAND")
print("=" * 60)

# Lees het .env bestand
try:
    with open(env_file, 'r', encoding='utf-8') as f:
        content = f.read()
except Exception as e:
    print(f"\n[ERROR] Kon .env niet lezen: {e}")
    exit(1)

# Verwijder alle bestaande OPENAI_API_KEY regels (ook als ze over meerdere regels zijn)
# Gebruik DOTALL flag om over nieuwe regels heen te matchen
content = re.sub(r'OPENAI_API_KEY=.*?(?=\n[A-Z_]|\Z)', f'OPENAI_API_KEY={CORRECT_API_KEY}', content, flags=re.DOTALL)

# Verwijder alle bestaande OPENAI_ASSISTANT_ID regels
content = re.sub(r'OPENAI_ASSISTANT_ID=.*?(?=\n[A-Z_]|\Z)', f'OPENAI_ASSISTANT_ID={CORRECT_ASSISTANT_ID}', content, flags=re.DOTALL)

# Zorg dat er een nieuwe regel is aan het einde
if not content.endswith('\n'):
    content += '\n'

# Schrijf terug
try:
    with open(env_file, 'w', encoding='utf-8') as f:
        f.write(content)
    print("\n[SUCCESS] .env bestand gerepareerd!")
    print("          API key staat nu op één regel")
except Exception as e:
    print(f"\n[ERROR] Kon .env niet schrijven: {e}")
    exit(1)

print("\n" + "=" * 60)
print("Herstart nu de server om de wijzigingen toe te passen.")
print("=" * 60)


