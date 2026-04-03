# Task 4 - Weather App with API Integration

## Features :

- **Real-Time Data**: Fetches live weather information from the OpenWeatherMap API.
- **City Search**: Allows users to input any city name to get specific results.
- **Comprehensive Info**: Displays temperature, humidity, weather descriptions, and dynamic weather icons.
- **Error Handling**: Provides clear feedback if a city is misspelled, not found, or if there is a network connection issue.
- **Automatic Formatting**: Converts technical API data into user-friendly Celsius and capitalized descriptions.

## Components :

### 1. HTML

- **Search Interface**: Includes an `<input>` field for the city name and a search `<button>`.
- **Weather Card**: A dedicated `<div>` that stays hidden until data is successfully loaded.
- **Error Box**: A specialized container to display alert messages when something goes wrong.
- **Dynamic Icons**: An `<img>` tag that updates its source to match the current weather (sun, clouds, rain, etc.).

### 2. CSS

- **State Utilities**: Uses a `.hidden` class to manage which parts of the UI are visible at any given time.
- **Neumorphic Design**: Features a clean, modern card with soft shadows and a centered layout.
- **Responsive Elements**: Ensuring the weather icons and temperature text scale nicely for a professional look.

### 3. JavaScript

- **Asynchronous Logic**: Uses `async` and `await` with the **Fetch API** to request data without freezing the browser.
- **API Integration**: Combines a base URL, a city parameter, and a private API key to communicate with OpenWeatherMap.
- **JSON Parsing**: Converts the raw data from the server into a JavaScript object to extract specific details.
- **Try/Catch Blocks**: Advanced error handling that "catches" failures and redirects them to the UI error box.

## Output

![output1](t4o1.png)
![output2](t4o2.png)
![output3](t4o3.png)
![output4](t4o4.png)
