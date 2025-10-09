// js/app.js

const API_URL = 'http://127.0.0.1:5000/api';
const PREDICTION_API_URL = 'http://127.0.0.1:5001';

// Funzione per caricare e visualizzare gli utenti
async function caricaUtenti() {
    try {
        const response = await fetch(`${API_URL}/utenti`);
        const utenti = await response.json();
        
        const lista = document.getElementById('lista-utenti');
        lista.innerHTML = ''; // Pulisce la lista
        
        utenti.forEach(utente => {
            const item = document.createElement('li');
            item.textContent = `${utente.nome} ${utente.cognome} - ${utente.email}`;
            lista.appendChild(item);
        });
    } catch (error) {
        console.error('Errore nel caricamento utenti:', error);
    }
}

// Funzione per gestire la previsione
async function eseguiPrevisione(event) {
    event.preventDefault(); // Impedisce il ricaricamento della pagina

    const datiNuovoIscritto = {
        eta: parseInt(document.getElementById('eta').value),
        sesso: document.getElementById('sesso').value,
        numero_sessioni: parseInt(document.getElementById('sessioni').value),
        durata_media_sessione: parseInt(document.getElementById('durata').value),
        peso_medio_sollevato: parseFloat(document.getElementById('peso').value)
    };

    try {
        const response = await fetch(`${PREDICTION_API_URL}/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datiNuovoIscritto),
        });

        const risultato = await response.json();
        const spanRisultato = document.getElementById('risultato-previsione');

        if (risultato.error) {
            spanRisultato.textContent = `Errore: ${risultato.error}`;
        } else {
            // In un'app reale, avresti una mappatura id -> nome livello
            spanRisultato.textContent = `ID Livello Fitness: ${risultato.id_livello_fitness_previsto}`;
        }

    } catch (error) {
        console.error('Errore nella previsione:', error);
        document.getElementById('risultato-previsione').textContent = 'Errore di comunicazione con il server.';
    }
}


// Event Listener e inizializzazione
document.addEventListener('DOMContentLoaded', () => {
    caricaUtenti();
    
    const form = document.getElementById('prediction-form');
    form.addEventListener('submit', eseguiPrevisione);
});