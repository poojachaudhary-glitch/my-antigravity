/* ==========================================================================
   BEGINNER LEARNING GUIDE - JAVASCRIPT WEATHER APP
   ==========================================================================
   This script handles the interactivity of our weather application:
   1. Grabbing elements from the HTML (DOM Selection).
   2. Storing fake/placeholder weather data for different cities.
   3. Listening for user actions (Event Listeners like clicking "Search").
   4. Updating the UI dynamically with new weather details.
   5. Toggling between Celsius (°C) and Fahrenheit (°F).
   ========================================================================== */

/* --------------------------------------------------------------------------
   STEP 1: SELECT DOM ELEMENTS
   We use document.getElementById() to find HTML elements by their "id".
   This lets us modify their content or listen for user interactions later.
   -------------------------------------------------------------------------- */
const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const clearBtn = document.getElementById('clearBtn');

const weatherCard = document.getElementById('weatherCard');
const cityNameEl = document.getElementById('cityName');
const weatherDateEl = document.getElementById('weatherDate');
const weatherIconEl = document.getElementById('weatherIcon');
const tempValueEl = document.getElementById('tempValue');
const tempUnitEl = document.getElementById('tempUnit');
const weatherConditionEl = document.getElementById('weatherCondition');

const feelsLikeEl = document.getElementById('feelsLike');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');
const unitToggleBtn = document.getElementById('unitToggleBtn');

/* --------------------------------------------------------------------------
   STEP 2: APPLICATION STATE
   We keep track of current state variables like current unit and active weather data.
   -------------------------------------------------------------------------- */
let currentUnit = 'C'; // Options: 'C' for Celsius, 'F' for Fahrenheit
let currentWeatherData = null; // Will store the active weather object

/* --------------------------------------------------------------------------
   STEP 3: MOCK WEATHER DATABASE
   Since we aren't using a real API yet, we store fake data for specific cities.
   Each city object contains temperature (in °C), condition text, emoji icon, etc.
   -------------------------------------------------------------------------- */
const mockWeatherData = {
  "london": {
    cityName: "London",
    country: "UK",
    tempC: 19,
    condition: "Partly Cloudy",
    icon: "⛅",
    feelsLikeC: 18,
    humidity: "68%",
    windSpeed: "14 km/h"
  },
  "tokyo": {
    cityName: "Tokyo",
    country: "Japan",
    tempC: 28,
    condition: "Sunny",
    icon: "☀️",
    feelsLikeC: 30,
    humidity: "55%",
    windSpeed: "9 km/h"
  },
  "new york": {
    cityName: "New York",
    country: "USA",
    tempC: 25,
    condition: "Sunny",
    icon: "☀️",
    feelsLikeC: 26,
    humidity: "50%",
    windSpeed: "12 km/h"
  },
  "paris": {
    cityName: "Paris",
    country: "France",
    tempC: 21,
    condition: "Rainy",
    icon: "🌧️",
    feelsLikeC: 20,
    humidity: "82%",
    windSpeed: "18 km/h"
  },
  "sydney": {
    cityName: "Sydney",
    country: "Australia",
    tempC: 16,
    condition: "Clear",
    icon: "🌤️",
    feelsLikeC: 15,
    humidity: "60%",
    windSpeed: "15 km/h"
  },
  "mumbai": {
    cityName: "Mumbai",
    country: "India",
    tempC: 31,
    condition: "Thunderstorm",
    icon: "🌩️",
    feelsLikeC: 36,
    humidity: "88%",
    windSpeed: "22 km/h"
  }
};

/* --------------------------------------------------------------------------
   STEP 4: HELPER FUNCTIONS
   -------------------------------------------------------------------------- */

/**
 * Format today's date into a human-readable string (e.g. "Wednesday, Jul 22")
 */
function getFormattedDate() {
  const now = new Date();
  const options = { weekday: 'long', month: 'short', day: 'numeric' };
  return now.toLocaleDateString('en-US', options);
}

/**
 * Convert Celsius to Fahrenheit
 * Formula: (°C * 9/5) + 32
 */
function celsiusToFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

/**
 * Generate plausible fake weather for any city not listed in our mock database.
 * Capitalizes the city name cleanly.
 */
function generateFallbackWeather(searchQuery) {
  // Capitalize first letter of each word in city name
  const formattedCityName = searchQuery
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  // List of possible weather conditions & icons to pick from pseudo-randomly
  const conditions = [
    { text: "Sunny", icon: "☀️", temp: 26, humidity: "45%", wind: "10 km/h" },
    { text: "Cloudy", icon: "☁️", temp: 18, humidity: "70%", wind: "14 km/h" },
    { text: "Partly Cloudy", icon: "⛅", temp: 22, humidity: "62%", wind: "11 km/h" },
    { text: "Light Rain", icon: "🌦️", temp: 17, humidity: "80%", wind: "16 km/h" },
    { text: "Windy", icon: "🌬️", temp: 15, humidity: "55%", wind: "28 km/h" }
  ];

  // Pick a condition based on the length of the city name string
  const index = searchQuery.length % conditions.length;
  const sample = conditions[index];

  return {
    cityName: formattedCityName,
    country: "World",
    tempC: sample.temp,
    condition: sample.text,
    icon: sample.icon,
    feelsLikeC: sample.temp + 1,
    humidity: sample.humidity,
    windSpeed: sample.wind
  };
}

/* --------------------------------------------------------------------------
   STEP 5: UPDATE UI FUNCTION
   This function takes a weather object and updates the DOM elements.
   -------------------------------------------------------------------------- */
function displayWeather(data) {
  // Store the data in our state variable
  currentWeatherData = data;

  // 1. Update City Name & Date
  cityNameEl.textContent = data.cityName;
  weatherDateEl.textContent = getFormattedDate();

  // 2. Calculate temperature based on selected unit (°C or °F)
  const displayTemp = currentUnit === 'C' ? data.tempC : celsiusToFahrenheit(data.tempC);
  const displayFeelsLike = currentUnit === 'C' ? `${data.feelsLikeC}°C` : `${celsiusToFahrenheit(data.feelsLikeC)}°F`;

  // 3. Set text and icons in the DOM
  tempValueEl.textContent = displayTemp;
  tempUnitEl.textContent = `°${currentUnit}`;
  weatherConditionEl.textContent = data.condition;
  weatherIconEl.textContent = data.icon;

  feelsLikeEl.textContent = displayFeelsLike;
  humidityEl.textContent = data.humidity;
  windSpeedEl.textContent = data.windSpeed;

  // 4. Trigger card animation (Remove & re-add animation class)
  weatherCard.classList.remove('fade-in');
  // Force a browser reflow to restart CSS animation
  void weatherCard.offsetWidth; 
  weatherCard.classList.add('fade-in');
}

/* --------------------------------------------------------------------------
   STEP 6: EVENT LISTENERS
   Event listeners watch for user interactions like typing, submitting, or clicking.
   -------------------------------------------------------------------------- */

// 1. Form Submission Handler (Triggers when clicking Search button or pressing Enter)
searchForm.addEventListener('submit', function(event) {
  // Prevent the default browser form reload behavior
  event.preventDefault();

  // Get trimmed text from the input field
  const rawQuery = cityInput.value.trim();
  if (!rawQuery) return;

  const normalizedQuery = rawQuery.toLowerCase();

  // Check if we have exact mock data for this city; if not, generate fallback fake data
  let weatherData;
  if (mockWeatherData[normalizedQuery]) {
    weatherData = mockWeatherData[normalizedQuery];
  } else {
    weatherData = generateFallbackWeather(rawQuery);
  }

  // Display the weather data on the page
  displayWeather(weatherData);
});

// 2. Input Clear (X) Button functionality
cityInput.addEventListener('input', function() {
  // Show clear button only if input has text
  if (cityInput.value.length > 0) {
    clearBtn.style.display = 'block';
  } else {
    clearBtn.style.display = 'none';
  }
});

clearBtn.addEventListener('click', function() {
  cityInput.value = '';
  clearBtn.style.display = 'none';
  cityInput.focus();
});

// 3. Unit Toggle Button (°C / °F)
unitToggleBtn.addEventListener('click', function() {
  // Toggle currentUnit variable
  currentUnit = currentUnit === 'C' ? 'F' : 'C';

  // Update button text
  unitToggleBtn.textContent = `°${currentUnit}`;

  // If we have active weather data, re-render with the new unit
  if (currentWeatherData) {
    displayWeather(currentWeatherData);
  }
});

/* --------------------------------------------------------------------------
   STEP 7: INITIALIZE APPLICATION ON LOAD
   Display default weather for London when page opens.
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function() {
  // Load default city data on initial page launch
  displayWeather(mockWeatherData["london"]);
});
