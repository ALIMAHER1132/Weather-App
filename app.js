const apiKey = "7718e69f2c214fded3a0e42f3896087f";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const errorEl = document.getElementById("error");
    const weatherBox = document.getElementById("weatherResult");

    errorEl.textContent = "";
    weatherBox.classList.add("hidden");

    if (city === "") {
        errorEl.textContent = "Please enter a city name.";
        return;
    }

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temperature").textContent = `${data.main.temp}°C`;
        document.getElementById("description").textContent = data.weather[0].description;
        document.getElementById("wind").textContent = `Wind: ${data.wind.speed} m/s`;

        const iconCode = data.weather[0].icon;
        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherBox.classList.remove("hidden");

  const weatherMain = data.weather[0].main.toLowerCase();

        document.body.className = ""; // reset old background

        if (weatherMain.includes("clear")) {
            document.body.classList.add("sunny");
        } else if (weatherMain.includes("cloud")) {
            document.body.classList.add("cloudy");
        } else if (weatherMain.includes("rain")) {
            document.body.classList.add("rainy");
        } else if (weatherMain.includes("snow")) {
            document.body.classList.add("snowy");
        } else if (weatherMain.includes("mist") || weatherMain.includes("fog")) {
            document.body.classList.add("mist");
        } else {
            document.body.classList.add("cloudy"); // fallback
        }

    } catch (error) {
        errorEl.textContent = "City not found!";
    }
}