#!/bin/bash

echo "========================================"
echo "  Chatbot API Server - Vakjargon Coach"
echo "========================================"
echo ""

# Check of Python geinstalleerd is
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python3 is niet geinstalleerd"
    echo "Installeer Python3 met: sudo apt-get install python3"
    exit 1
fi

# Check of dependencies geinstalleerd zijn
echo "Controleren van dependencies..."
if ! python3 -c "import flask" &> /dev/null; then
    echo "Dependencies worden geinstalleerd..."
    pip3 install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "ERROR: Kon dependencies niet installeren"
        exit 1
    fi
fi

echo ""
echo "Server wordt gestart op http://localhost:5000"
echo "Druk op Ctrl+C om te stoppen"
echo ""

# Start de server
python3 chatbot_server.py


