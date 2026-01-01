"""
Script om de OpenAI API key bij te werken in .env bestand
"""
import os
import re

# De juiste API key en Assistant ID
CORRECT_API_KEY = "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"
CORRECT_ASSISTANT_ID = "asst_vUvc4qmHEWOAo4RDiFT3LV1P"

env_file = ".env"

print("=" * 60)
print("OPENAI API KEY BIJWERKEN")
print("=" * 60)

# Check of .env bestaat
if not os.path.exists(env_file):
    print(f"\n[ERROR] {env_file} bestand niet gevonden!")
    print("Maak het bestand aan met de volgende inhoud:")
    print(f"\nOPENAI_API_KEY={CORRECT_API_KEY}")
    print(f"OPENAI_ASSISTANT_ID={CORRECT_ASSISTANT_ID}")
    exit(1)

# Lees het .env bestand
try:
    with open(env_file, 'r', encoding='utf-8') as f:
        content = f.read()
except Exception as e:
    print(f"\n[ERROR] Kon .env niet lezen: {e}")
    exit(1)

# Update API key
updated = False

# Vervang OPENAI_API_KEY regel
if 'OPENAI_API_KEY=' in content:
    # Vervang de hele regel
    pattern = r'OPENAI_API_KEY=.*'
    new_line = f'OPENAI_API_KEY={CORRECT_API_KEY}'
    if re.search(pattern, content):
        content = re.sub(pattern, new_line, content)
        updated = True
        print("\n[OK] OPENAI_API_KEY bijgewerkt")
else:
    # Voeg toe aan het einde
    content += f'\nOPENAI_API_KEY={CORRECT_API_KEY}\n'
    updated = True
    print("\n[OK] OPENAI_API_KEY toegevoegd")

# Update Assistant ID
if 'OPENAI_ASSISTANT_ID=' in content:
    pattern = r'OPENAI_ASSISTANT_ID=.*'
    new_line = f'OPENAI_ASSISTANT_ID={CORRECT_ASSISTANT_ID}'
    if re.search(pattern, content):
        content = re.sub(pattern, new_line, content)
        updated = True
        print("[OK] OPENAI_ASSISTANT_ID bijgewerkt")
else:
    content += f'OPENAI_ASSISTANT_ID={CORRECT_ASSISTANT_ID}\n'
    updated = True
    print("[OK] OPENAI_ASSISTANT_ID toegevoegd")

# Schrijf terug
if updated:
    try:
        with open(env_file, 'w', encoding='utf-8') as f:
            f.write(content)
        print("\n[SUCCESS] .env bestand bijgewerkt!")
        print("\nHerstart nu de server om de wijzigingen toe te passen.")
    except Exception as e:
        print(f"\n[ERROR] Kon .env niet schrijven: {e}")
        exit(1)
else:
    print("\n[INFO] Geen wijzigingen nodig")

print("\n" + "=" * 60)


