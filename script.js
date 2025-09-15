function showWeather() {
  const city = document.getElementById("cityInput").value || "Bangalore";

  // Dummy weather data
  const weatherData = {
    Bangalore: { temp: 28, desc: "Clear Sky", humidity: 65 },
    London: { temp: 18, desc: "Cloudy", humidity: 75 },
    Paris: { temp: 22, desc: "Sunny", humidity: 60 },
    Default: { temp: 25, desc: "Partly Cloudy", humidity: 70 }
  };

  const data = weatherData[city] || weatherData["Default"];

  document.getElementById("cityName").innerText = city;
  document.getElementById("temperature").innerText = `🌡 Temp: ${data.temp} °C`;
  document.getElementById("description").innerText = `☁ Weather: ${data.desc}`;
  document.getElementById("humidity").innerText = `💧 Humidity: ${data.humidity}%`;

  document.getElementById("weatherCard").classList.remove("hidden");
}
