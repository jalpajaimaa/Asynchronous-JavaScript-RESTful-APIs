// IMPORTANT: Get a free API key from https://openweathermap.org/
const API_KEY = 'a9d3a581eb6eb8145eaadc1f4b7c1f5f'; 

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const errorMessage = document.getElementById('error-message');

// Event Listener for the search button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    } else {
        displayError('Please enter a city name.');
    }
});

/**
 * Fetches real-time weather data from the REST API.
 * Uses async/await for clean asynchronous code.
 */
async function getWeatherData(city) {
    // Construct the REST API endpoint URL
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        // 1. Initiate the network request
        const response = await fetch(url);

        // 2. Comprehensive error handling for failed requests (e.g., 404 City Not Found)
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error(`City "${city}" not found. Please check your spelling.`);
            } else {
                throw new Error('Failed to fetch weather data. Please try again later.');
            }
        }

        // 3. Parse the nested JSON response
        const data = await response.json();
        
        // 4. Update the UI
        renderWeather(data);

    } catch (error) {
        // Catch network failures or manually thrown errors
        displayError(error.message);
    }
}

/**
 * Extracts nested JSON properties and dynamically updates the DOM.
 */
function renderWeather(data) {
    // Hide error messages and show the weather card
    errorMessage.classList.add('hidden');
    weatherCard.classList.remove('hidden');

    // Parse nested objects from the JSON payload
    // OpenWeatherMap JSON structure: { name: "...", main: { temp: 25, humidity: 60 }, wind: { speed: 5 } }
    document.getElementById('city-name').textContent = data.name;
    document.getElementById('temp').textContent = `${Math.round(data.main.temp)} °C`;
    document.getElementById('humidity').textContent = `${data.main.humidity} %`;
    document.getElementById('wind-speed').textContent = `${data.wind.speed} m/s`;
}

/**
 * Utility function to handle error rendering
 */
function displayError(message) {
    weatherCard.classList.add('hidden');
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}