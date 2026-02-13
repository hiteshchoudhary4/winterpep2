const factText = document.getElementById('fact-text');
const newFactBtn = document.getElementById('new-fact-btn');

const API_URL = 'https://catfact.ninja/fact';

async function fetchCatFact() {
    try {
        // Show loading state
        factText.textContent = 'Fetching a fresh fact...';
        factText.style.opacity = '0.5';
        newFactBtn.disabled = true;

        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Update UI with animation
        factText.style.opacity = '0';
        
        setTimeout(() => {
            factText.textContent = data.fact;
            factText.style.opacity = '1';
            newFactBtn.disabled = false;
        }, 200);

    } catch (error) {
        console.error('Error fetching cat fact:', error);
        factText.textContent = 'Oops! Could not fetch a fact. Please try again.';
        factText.style.opacity = '1';
        newFactBtn.disabled = false;
    }
}

// Event Listeners
newFactBtn.addEventListener('click', fetchCatFact);

// Initial fetch
document.addEventListener('DOMContentLoaded', fetchCatFact);
