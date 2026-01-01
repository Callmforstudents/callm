"""
Test script om de chatbot API te testen
"""
import requests
import json
import time

API_URL = "http://localhost:5000/api/chat"

def test_health():
    """Test de health endpoint"""
    try:
        response = requests.get("http://localhost:5000/api/health", timeout=5)
        print(f"[OK] Health check: {response.status_code}")
        print(f"     Response: {response.json()}")
        return True
    except Exception as e:
        print(f"[ERROR] Health check gefaald: {e}")
        return False

def test_chat(sentence):
    """Test de chat endpoint met een voorbeeldzin"""
    try:
        print(f"\n[TEST] Test zin: '{sentence}'")
        print("       Wachten op feedback van OpenAI Assistant...")
        
        response = requests.post(
            API_URL,
            json={"sentence": sentence},
            headers={"Content-Type": "application/json"},
            timeout=60  # Langere timeout voor OpenAI API
        )
        
        print(f"[OK] Status code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"[OK] Success: {data.get('success')}")
            print(f"[FEEDBACK] {data.get('feedback', 'Geen feedback')[:200]}...")
            print(f"[QUALITY] {data.get('quality', 'unknown')}")
            return True
        else:
            print(f"[ERROR] Error: {response.text}")
            return False
            
    except Exception as e:
        print(f"[ERROR] Chat test gefaald: {e}")
        return False

if __name__ == "__main__":
    print("Testen van Chatbot API Server\n")
    print("=" * 50)
    
    # Test health endpoint
    if not test_health():
        print("\n[ERROR] Server is niet bereikbaar. Zorg dat de server draait.")
        exit(1)
    
    # Test chat endpoint met voorbeeldzin
    test_sentence = "Ik heb de huisstijl toegepast in mijn maquette met een rustige compositie."
    test_chat(test_sentence)
    
    print("\n" + "=" * 50)
    print("[SUCCESS] Tests voltooid!")

