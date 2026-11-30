import { useState } from "react";
import "./Weather.css";
import img_font from "../img/weather.jpg";

function Weather() {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // API Key de OpenWeather
  const apiId = "0b5ef3dc4b424b3cb6b0bb6dc52b73ea";

  const countries = [
    "Argentina",
    "Australia",
    "Brazil",
    "Canada",
    "Chile",
    "China",
    "Colombia",
    "Costa Rica",
    "Ecuador",
    "Egypt",
    "España",
    "France",
    "Germany",
    "India",
    "Italy",
    "Japan",
    "Mexico",
    "Morocco",
    "Peru",
    "Philippines",
    "Portugal",
    "Russia",
    "South Korea",
    "Sweden",
    "Switzerland",
    "Thailand",
    "Turkey",
    "United Kingdom",
    "United States",
    "Uruguay",
    "Venezuela",
  ];

  const getWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Por favor, ingresa una ciudad.");
      return;
    }

    if (!apiId) {
      setError("Falta configurar la API Key.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Obtener coordenadas
      const query = [city.trim(), country].filter(Boolean).join(",");

      const geoURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        query,
      )}&limit=1&appid=${apiId}`;

      const geoResponse = await fetch(geoURL);

      if (!geoResponse.ok) {
        throw new Error("No se pudo consultar la ubicación.");
      }

      const locations = await geoResponse.json();

      if (!locations.length) {
        throw new Error("Ciudad no encontrada. Intenta nuevamente.");
      }

      const location = locations[0];

      // Consultar clima
      const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&appid=${apiId}&units=metric&lang=es`;

      const weatherResponse = await fetch(weatherURL);

      if (!weatherResponse.ok) {
        throw new Error("No se pudo obtener el clima.");
      }

      const data = await weatherResponse.json();

      setWeather({
        name: location.name,
        country: location.country,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        temp: Math.round(data.main.temp),
        max: Math.round(data.main.temp_max),
        min: Math.round(data.main.temp_min),
        humidity: data.main.humidity,
        wind: data.wind.speed,
      });
    } catch (err) {
      setError(err.message || "Ocurrió un error al consultar el clima.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-app">
      {/* Imagen de fondo */}
      <div
        className="weather-background"
        style={{ backgroundImage: `url(${img_font})` }}
      />

      <div className="weather-overlay" />

      <main className="weather-main">
        <section className="weather-card">
          {/* Encabezado */}
          <header className="weather-header">
            <span className="weather-logo">WEATHER</span>
            <span className="weather-status">
              <span className="status-dot" />
              Clima en tiempo real
            </span>
          </header>

          <div className="weather-content">
            {/* Resultado del clima */}
            <div className="weather-result">
              <p className="weather-label">PRONÓSTICO DEL TIEMPO</p>

              {weather ? (
                <>
                  <h1 className="weather-city">{weather.name}</h1>

                  <p className="weather-country">{weather.country}</p>

                  <img
                    className="weather-icon"
                    src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
                    alt={weather.description}
                  />

                  <h2 className="weather-temperature">
                    {weather.temp}°<span>C</span>
                  </h2>

                  <p className="weather-description">{weather.description}</p>

                  <div className="weather-details">
                    <div className="weather-detail">
                      <span>↑</span>
                      <p>Máxima</p>
                      <strong>{weather.max}°C</strong>
                    </div>

                    <div className="weather-detail">
                      <span>↓</span>
                      <p>Mínima</p>
                      <strong>{weather.min}°C</strong>
                    </div>

                    <div className="weather-detail">
                      <span>💧</span>
                      <p>Humedad</p>
                      <strong>{weather.humidity}%</strong>
                    </div>

                    <div className="weather-detail">
                      <span>〰</span>
                      <p>Viento</p>
                      <strong>{weather.wind} m/s</strong>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h1 className="weather-city">¡Hola!</h1>

                  <p className="weather-description">
                    Descubre cómo está el clima hoy
                  </p>

                  {/* Icono inicial de nube */}
                  <div className="cloud-container">
                    <svg
                      className="cloud-icon"
                      viewBox="0 0 120 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M91 76H31C17 76 8 66 8 53C8 40 18 30 31 30C34 14 47 5 62 5C81 5 94 19 94 37C106 38 114 47 114 58C114 69 104 76 91 76Z"
                        fill="url(#cloudGradient)"
                      />
                      <path
                        d="M22 84H91"
                        stroke="white"
                        strokeWidth="4"
                        strokeLinecap="round"
                        opacity="0.6"
                      />
                      <defs>
                        <linearGradient
                          id="cloudGradient"
                          x1="20"
                          y1="5"
                          x2="100"
                          y2="80"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#FFFFFF" />
                          <stop offset="1" stopColor="#9CC9F5" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  <h2 className="weather-welcome">Consulta el clima</h2>

                  <p className="weather-hint">
                    Escribe una ciudad para conocer su temperatura, humedad y
                    condiciones meteorológicas.
                  </p>
                </>
              )}
            </div>

            {/* Formulario */}
            <form className="weather-form" onSubmit={getWeather}>
              <div className="form-heading">
                <h2>Buscar ubicación</h2>
                <p>Ingresa los datos para consultar el clima.</p>
              </div>

              <label htmlFor="city">Ciudad</label>

              <input
                id="city"
                type="text"
                placeholder="Ej. Bogotá"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />

              <label htmlFor="country">País</label>

              <select
                id="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option value="">Selecciona un país (opcional)</option>

                {countries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              {error && <p className="weather-error">{error}</p>}

              <button
                type="submit"
                className="weather-submit"
                disabled={loading}
              >
                {loading ? "Consultando..." : "Consultar clima"}
                {!loading && <span> →</span>}
              </button>

              <p className="form-footer">
                Información meteorológica proporcionada por OpenWeather
              </p>
            </form>
          </div>
        </section>

        <footer className="weather-footer">
          Diseñado para consultar el clima en cualquier lugar.
        </footer>
      </main>
    </div>
  );
}

export default Weather;
