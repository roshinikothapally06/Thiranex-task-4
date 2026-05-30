function getWeather() {

    const city = document.getElementById("cityInput").value.trim().toLowerCase();
    const result = document.getElementById("weatherResult");

    const weatherData = {
        hyderabad: {
            temp: "34°C",
            humidity: "58%",
            wind: "12 km/h"
        },

        nizamabad: {
            temp: "32°C",
            humidity: "62%",
            wind: "10 km/h"
        },

        armur: {
            temp: "31°C",
            humidity: "65%",
            wind: "8 km/h"
        }
    };

    if (weatherData[city]) {

        result.innerHTML = `
            <h2>${city.charAt(0).toUpperCase() + city.slice(1)}</h2>
            <p><strong>Temperature:</strong> ${weatherData[city].temp}</p>
            <p><strong>Humidity:</strong> ${weatherData[city].humidity}</p>
            <p><strong>Wind Speed:</strong> ${weatherData[city].wind}</p>
        `;

    } else {

        result.innerHTML = `
            <p style="color:red;">
                City not found
            </p>
        `;
    }
}