// API Configuration
const API_KEY = "API-TOKEN";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Select DOM Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorMessage = document.getElementById("errorMessage");
const weatherInfo = document.getElementById("weatherInfo");

// Weather elements
const cityNameDisplay = document.getElementById("cityName");
const temperatureDisplay = document.getElementById("temperature");
const descriptionDisplay = document.getElementById("description");
const humidityDisplay = document.getElementById("humidity");
const weatherIcon = document.getElementById("weatherIcon");

// Fetch Weather
async function getWeatherData(city) {
  try {
    // Hide errors and data while fetching
    errorMessage.classList.add("hidden");
    weatherInfo.classList.add("hidden");

    // API URL (units=metric ensures Celsius)
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    // Make the network request
    const response = await fetch(url);

    // Check if the response is successful (status 200-299)
    if (!response.ok) {
      // If the city isn't found, OpenWeatherMap returns a 404
      throw new Error("City not found. Please check your spelling.");
    }

    // Response is ok, get the data
    const data = await response.json();

    // Update the screen with the data
    updateUI(data);
  } catch (error) {
    // If error, show error
    showError(error.message);
  }
}

// Update UI
function updateUI(data) {
  // Extract data from the JSON
  const city = data.name;
  const temp = Math.round(data.main.temp);
  const humidity = data.main.humidity;
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon;

  // Update the DOM elements
  cityNameDisplay.textContent = city;
  temperatureDisplay.textContent = `${temp}°C`;
  humidityDisplay.textContent = `${humidity}%`;
  descriptionDisplay.textContent = description;

  // OpenWeatherMap icon
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  // Show the weather info block
  weatherInfo.classList.remove("hidden");
}

// Error Handling
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

// Event Listeners
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeatherData(city);
  } else {
    showError("Please enter a city name.");
  }
});

// "Enter" to search
cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});
