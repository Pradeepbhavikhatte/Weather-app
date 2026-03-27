import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "7264eb3e551e948e38f0d586c488d07a";

  const getWeather = async () => {
    if (!city) {
      alert("Please enter city name ⚠️");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();
      console.log(data);

      // API not active
      if (data.cod === 401) {
        alert("API key not active yet ⏳ Try later");
        setWeather(null);
        setLoading(false);
        return;
      }

      // City not found
      if (data.cod === "404") {
        alert("City not found ❌");
        setWeather(null);
        setLoading(false);
        return;
      }

      setWeather(data);
    } catch (error) {
      console.log("Error:", error);
    }

    setLoading(false);
  };

  // 🎨 Dynamic background based on weather
  const getBackground = () => {
    if (!weather) return "#e3f2fd";

    const condition = weather.weather[0].main;

    if (condition === "Clear") return "#f7b733";
    if (condition === "Clouds") return "#90a4ae";
    if (condition === "Rain") return "#4fc3f7";
    if (condition === "Thunderstorm") return "#616161";

    return "#e3f2fd";
  };

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: "Arial",
        background: getBackground(),
        minHeight: "100vh",
        paddingTop: "50px",
      }}
    >
      <h1>🌤 Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          width: "220px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <br />
      <br />

      <button
        onClick={getWeather}
        style={{
          padding: "10px 20px",
          borderRadius: "5px",
          border: "none",
          backgroundColor: "#2196f3",
          color: "white",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      <br />
      <br />

      {loading && <p>Loading... ⏳</p>}

      {weather && weather.main && (
        <div
          style={{
            background: "white",
            display: "inline-block",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
          }}
        >
          <h2>{weather.name}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />

          <p><b>Temperature:</b> {weather.main.temp} °C</p>
          <p><b>Condition:</b> {weather.weather[0].main}</p>
          <p><b>Humidity:</b> {weather.main.humidity}%</p>
          <p><b>Wind Speed:</b> {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;