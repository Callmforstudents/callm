"""
Direct test van de chatbot API met de nieuwe API key
"""
import os
import sys
from dotenv import load_dotenv
from openai import OpenAI

# Laad environment variabelen (override om caching te voorkomen)
load_dotenv(override=True)

api_key = os.getenv('OPENAI_API_KEY')
assistant_id = os.getenv('OPENAI_ASSISTANT_ID')

print("=" * 60)
print("DIRECTE TEST CHATBOT API")
print("=" * 60)

if not api_key:
    print("\n[ERROR] OPENAI_API_KEY niet gevonden")
    sys.exit(1)

if not assistant_id:
    print("\n[ERROR] OPENAI_ASSISTANT_ID niet gevonden")
    sys.exit(1)

print(f"\n[OK] API Key: {api_key[:30]}...")
print(f"[OK] Assistant ID: {assistant_id}")

try:
    client = OpenAI(api_key=api_key)
    
    # Test: maak een thread en voeg een message toe
    print("\n[TEST] Maak thread aan...")
    thread = client.beta.threads.create()
    print(f"[OK] Thread aangemaakt: {thread.id}")
    
    # Voeg test message toe
    print("\n[TEST] Voeg message toe...")
    message = client.beta.threads.messages.create(
        thread_id=thread.id,
        role="user",
        content="Test: Ik heb de huisstijl toegepast in mijn maquette."
    )
    print(f"[OK] Message toegevoegd: {message.id}")
    
    # Start assistant run
    print("\n[TEST] Start assistant run...")
    run = client.beta.threads.runs.create(
        thread_id=thread.id,
        assistant_id=assistant_id
    )
    print(f"[OK] Run gestart: {run.id}")
    print(f"     Status: {run.status}")
    
    print("\n[INFO] Run is gestart. Dit kan even duren...")
    print("[INFO] In de echte server wordt gewacht tot de run compleet is.")
    
    print("\n" + "=" * 60)
    print("[SUCCESS] API key werkt correct!")
    print("=" * 60)
    
except Exception as e:
    print(f"\n[ERROR] Fout bij testen: {e}")
    sys.exit(1)


