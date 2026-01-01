// API Configuratie voor Vakjargon Coach
// Gebruikt automatisch de huidige host en poort, of localhost:5000 als fallback
const API_CONFIG = {
    BASE_URL: (typeof window !== 'undefined' && window.location) 
        ? `${window.location.protocol}//${window.location.hostname}:5000`
        : 'http://localhost:5000',
    ENDPOINT: '/api/chat',
    TIMEOUT: 10000 // 10 seconden timeout
};

// Gebruik deze configuratie in newpage.html
if (typeof window !== 'undefined') {
    window.API_CONFIG = API_CONFIG;
}


