"""
Chatbot API Server voor Vakjargon Coach
Deze server biedt een API endpoint voor het geven van feedback op zinnen met vakwoorden.
Gebruikt OpenAI Assistant API voor intelligente feedback.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import sys
import re
from dotenv import load_dotenv
from openai import OpenAI
import time

# Laad environment variabelen (override om caching te voorkomen)
load_dotenv(override=True)

app = Flask(__name__)
CORS(app)  # Sta cross-origin requests toe voor lokaal ontwikkelen

# Initialiseer OpenAI client
openai_api_key = os.getenv('OPENAI_API_KEY')
openai_assistant_id = os.getenv('OPENAI_ASSISTANT_ID')

# Strip whitespace van de API key (voor het geval er onzichtbare karakters zijn)
if openai_api_key:
    openai_api_key = openai_api_key.strip()

if not openai_api_key or not openai_assistant_id:
    print("[WARNING] OPENAI_API_KEY of OPENAI_ASSISTANT_ID niet gevonden in .env")
    print("          De chatbot functionaliteit werkt mogelijk niet correct.")
else:
    # Valideer API key format
    if not openai_api_key.startswith('sk-'):
        print("[WARNING] API key lijkt niet correct geformatteerd (moet beginnen met 'sk-')")
    if len(openai_api_key) < 50:
        print("[WARNING] API key lijkt te kort (verwacht minimaal 50 karakters)")

client = OpenAI(api_key=openai_api_key) if openai_api_key else None

# Thread storage voor conversatie context (in productie zou je dit in een database moeten opslaan)
# Key: thread_id, Value: thread object
thread_storage = {}

def get_chatbot_feedback(sentence, thread_id=None):
    """
    Haalt feedback op van OpenAI Assistant API.
    Gebruikt de geconfigureerde assistant om feedback te geven op de zin.
    Als thread_id wordt gegeven, gebruikt het die thread voor conversatie context.
    """
    if not client or not openai_assistant_id:
        raise Exception("OpenAI client niet geconfigureerd. Controleer .env bestand.")
    
    try:
        # Gebruik bestaande thread of maak nieuwe aan
        if thread_id and thread_id in thread_storage:
            thread = thread_storage[thread_id]
        else:
            thread = client.beta.threads.create()
            thread_storage[thread.id] = thread
        
        # Voeg de zin toe als message
        message = client.beta.threads.messages.create(
            thread_id=thread.id,
            role="user",
            content=sentence
        )
        
        # Start de assistant run
        run = client.beta.threads.runs.create(
            thread_id=thread.id,
            assistant_id=openai_assistant_id
        )
        
        # Wacht tot de run compleet is
        max_wait_time = 30  # seconden
        start_time = time.time()
        
        while run.status in ['queued', 'in_progress', 'cancelling']:
            if time.time() - start_time > max_wait_time:
                raise Exception("Timeout: De assistant reageert te langzaam.")
            
            time.sleep(0.5)  # Wacht 500ms tussen checks
            run = client.beta.threads.runs.retrieve(
                thread_id=thread.id,
                run_id=run.id
            )
        
        if run.status == 'completed':
            # Haal de messages op (nieuwste eerst)
            messages = client.beta.threads.messages.list(
                thread_id=thread.id,
                order="desc"
            )
            
            # Zoek de eerste (nieuwste) assistant message
            for message in messages.data:
                if message.role == 'assistant':
                    # Extract de tekst uit de message content
                    feedback_text = ""
                    for content in message.content:
                        if content.type == 'text':
                            feedback_text = content.text.value
                            break
                    
                    if feedback_text:
                        # Bepaal kwaliteit op basis van feedback (eenvoudige heuristiek)
                        feedback_lower = feedback_text.lower()
                        quality = 'good' if any(word in feedback_lower for word in ['goed', 'mooi', 'top', 'super', 'perfect']) else 'needs-improvement'
                        
                        # Verwijder emoji's en andere speciale karakters die encoding problemen kunnen veroorzaken
                        # Verwijder emoji's en andere niet-ASCII karakters die problemen kunnen geven
                        feedback_clean = re.sub(r'[^\x00-\x7F]+', '', feedback_text)
                        # Als er te veel verwijderd is, gebruik de originele tekst maar vervang problematische karakters
                        if len(feedback_clean) < len(feedback_text) * 0.8:
                            feedback_clean = feedback_text.encode('ascii', 'ignore').decode('ascii')
                        
                        return {
                            'feedback': feedback_clean if feedback_clean else feedback_text,
                            'quality': quality,
                            'thread_id': thread.id  # Return thread ID voor follow-up vragen
                        }
            
            raise Exception("Geen feedback ontvangen van de assistant.")
        
        elif run.status == 'failed':
            error_msg = run.last_error.message if run.last_error else "Onbekende fout"
            raise Exception(f"Assistant run gefaald: {error_msg}")
        else:
            raise Exception(f"Onverwachte run status: {run.status}")
            
    except Exception as e:
        # Als er een fout is met de API, gooi de fout door
        raise Exception(f"OpenAI API fout: {str(e)}")

@app.route('/api/chat', methods=['POST'])
def chat():
    """Chatbot API endpoint voor feedback op zinnen."""
    try:
        data = request.get_json()
        
        if not data or 'sentence' not in data:
            return jsonify({
                'error': 'Geen zin opgegeven',
                'success': False
            }), 400
        
        sentence = data['sentence'].strip()
        thread_id = data.get('thread_id')  # Optionele thread_id voor follow-up vragen
        
        if not sentence:
            return jsonify({
                'error': 'De zin mag niet leeg zijn',
                'success': False
            }), 400
        
        # Haal feedback op van OpenAI Assistant
        feedback = get_chatbot_feedback(sentence, thread_id)
        
        # Zorg dat de feedback veilig is voor JSON encoding
        feedback_text = feedback.get('feedback', '')
        # Verwijder problematische karakters voor Windows encoding
        if sys.platform == 'win32':
            feedback_text = feedback_text.encode('utf-8', errors='ignore').decode('utf-8', errors='ignore')
        
        return jsonify({
            'success': True,
            'feedback': feedback_text,
            'quality': feedback.get('quality', 'needs-improvement'),
            'thread_id': feedback.get('thread_id')  # Return thread_id voor follow-up vragen
        })
        
    except Exception as e:
        error_msg = str(e).encode('utf-8', errors='ignore').decode('utf-8', errors='ignore')
        print(f"[ERROR] Fout in chat endpoint: {error_msg}")
        return jsonify({
            'error': f'Er is een fout opgetreden: {error_msg}',
            'success': False
        }), 500

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({
        'status': 'healthy',
        'message': 'Chatbot API is actief'
    })

if __name__ == '__main__':
    # Haal poort uit environment variabele of gebruik default
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'False').lower() == 'true'
    
    print(f"[INFO] Chatbot server start op poort {port}")
    print(f"[INFO] API endpoint: http://localhost:{port}/api/chat")
    print(f"[INFO] Health check: http://localhost:{port}/api/health")
    
    if client and openai_assistant_id:
        print(f"[OK] OpenAI Assistant geconfigureerd (ID: {openai_assistant_id[:20]}...)")
    else:
        print("[WARNING] OpenAI Assistant niet geconfigureerd - controleer .env bestand")
    
    app.run(host='0.0.0.0', port=port, debug=debug)

