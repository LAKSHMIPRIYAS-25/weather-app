const city = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const apiKey = "d741dbd53a091b957e87737de370cc7d";

searchBtn.addEventListener("click", async () => {

    const cityValue = cityName.value.trim();

    if (cityValue === "") {
        alert("Please enter a city name");
        return;
    }

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.textContent = data.name;
        temperature.textContent = `${data.main.temp} °C`;
        condition.textContent = data.weather[0].main;
        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${data.wind.speed} m/s`;

    } catch (error) {

        alert(error.message);

    }

});