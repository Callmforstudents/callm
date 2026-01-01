"""
Script om .env configuratie te controleren
"""
from dotenv import load_dotenv
import os

load_dotenv()

api_key = os.getenv('OPENAI_API_KEY')
assistant_id = os.getenv('OPENAI_ASSISTANT_ID')

print("=" * 60)
print("CONTROLE .ENV CONFIGURATIE")
print("=" * 60)

if api_key:
    print(f"\n[OK] OPENAI_API_KEY gevonden")
    print(f"     Lengte: {len(api_key)} karakters")
    print(f"     Start: {api_key[:20]}...")
    print(f"     Eindigt met: ...{api_key[-10:]}")
    print(f"     Begint met 'sk-': {api_key.startswith('sk-')}")
    print(f"     Bevat whitespace: {api_key != api_key.strip()}")
else:
    print("\n[ERROR] OPENAI_API_KEY NIET GEVONDEN")

if assistant_id:
    print(f"\n[OK] OPENAI_ASSISTANT_ID gevonden")
    print(f"     ID: {assistant_id}")
    print(f"     Begint met 'asst_': {assistant_id.startswith('asst_')}")
else:
    print("\n[ERROR] OPENAI_ASSISTANT_ID NIET GEVONDEN")

print("\n" + "=" * 60)
print("Als de API key incorrect is, controleer het .env bestand")
print("=" * 60)


