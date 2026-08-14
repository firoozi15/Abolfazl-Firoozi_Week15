import styles from "./WeatherCard.module.css";
import WeatherIcon from "./WeatherIcon";

function WeatherCard({ weather, weatherTheme, setWeatherTheme, loadingWeather }) {
  if (weather) {
    if (weather.weather_code === 0) {
      if (weather.is_day === 1) setWeatherTheme("ClearDay");
      if (weather.is_day === 0) setWeatherTheme("ClearNight");
    } else {
      if (
        weather.weather_code === 1 ||
        weather.weather_code === 2 ||
        weather.weather_code === 3
      )
        setWeatherTheme("Cloudy");
      else if (weather.weather_code === 45 || weather.weather_code === 48)
        setWeatherTheme("Foggy");
      else if (
        weather.weather_code === 51 ||
        weather.weather_code === 53 ||
        weather.weather_code === 55 ||
        weather.weather_code === 61 ||
        weather.weather_code === 63 ||
        weather.weather_code === 65 ||
        weather.weather_code === 80 ||
        weather.weather_code === 81 ||
        weather.weather_code === 82
      )
        setWeatherTheme("Rainy");
      else if (
        weather.weather_code === 71 ||
        weather.weather_code === 73 ||
        weather.weather_code === 75 ||
        weather.weather_code === 77 ||
        weather.weather_code === 85 ||
        weather.weather_code === 86
      )
        setWeatherTheme("Snowy");
      else if (
        weather.weather_code === 95 ||
        weather.weather_code === 96 ||
        weather.weather_code === 99
      )
        setWeatherTheme("Stormy");
      else if (
        weather.weather_code === 56 ||
        weather.weather_code === 57 ||
        weather.weather_code === 66 ||
        weather.weather_code === 67
      )
        setWeatherTheme("Freezing");
    }
  }
  return (
    <>
      {loadingWeather && (
        <svg className={styles.loading} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
          <path d="M15 3L15 8L17 8L17 3 Z M 7.5 6.09375L6.09375 7.5L9.625 11.0625L11.0625 9.625 Z M 24.5 6.09375L20.9375 9.625L22.375 11.0625L25.90625 7.5 Z M 16 9C12.144531 9 9 12.144531 9 16C9 19.855469 12.144531 23 16 23C19.855469 23 23 19.855469 23 16C23 12.144531 19.855469 9 16 9 Z M 16 11C18.773438 11 21 13.226563 21 16C21 18.773438 18.773438 21 16 21C13.226563 21 11 18.773438 11 16C11 13.226563 13.226563 11 16 11 Z M 3 15L3 17L8 17L8 15 Z M 24 15L24 17L29 17L29 15 Z M 9.625 20.9375L6.09375 24.5L7.5 25.90625L11.0625 22.375 Z M 22.375 20.9375L20.9375 22.375L24.5 25.90625L25.90625 24.5 Z M 15 24L15 29L17 29L17 24Z" />
        </svg>
      )}
      {weather && !loadingWeather && (
        <div className={styles.weather_card}>
          {<WeatherIcon type={weatherTheme} />}
          <h2
            style={{ color: `var(--temp-${weatherTheme})` }}
            className={styles.temp}
          >
            {weather.temperature_2m}°
          </h2>
          <div className={styles.more_info}>
            <div className={styles.info_box}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
                <path d="M15 1 A 1 1 0 0 0 14.195312 1.4082031 A 1 1 0 0 0 14.166016 1.4472656C11.804895 4.4855713 6 14.023464 6 19C6 23.971 10.029 28 15 28C19.971 28 24 23.971 24 19C24 14.029064 18.208002 4.5104371 15.841797 1.4609375C15.841528 1.4605907 15.842066 1.459331 15.841797 1.4589844 A 1 1 0 0 0 15.804688 1.4082031 A 1 1 0 0 0 15 1 z" />
              </svg>
              <p className={styles.text}>{weather.relative_humidity_2m}%</p>
            </div>
            <div className={styles.info_box}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
                <path d="M14.5 4C11.479425 4 8.8081275 5.5957106 7.3066406 7.9824219 A 2.0002 2.0002 0 1 0 10.693359 10.111328C11.491873 8.8420395 12.880575 8 14.5 8C17.049111 8 19.063939 10.049201 18.998047 12.621094C18.935414 15.054236 16.747086 17 14.199219 17L5 17 A 2.0002 2.0002 0 1 0 5 21L14.199219 21C18.801352 21 22.87668 17.437514 22.998047 12.722656C23.120155 7.9565495 19.244889 4 14.5 4 z M 37 7C33.24811 7 29.954961 9.0827278 28.25 12.160156 A 2.0007172 2.0007172 0 1 0 31.75 14.099609C32.773039 12.253038 34.72389 11 37 11C40.461092 11 43.200084 13.849073 42.988281 17.373047C42.797712 20.543764 39.964974 23 36.6875 23L5 23 A 2.0002 2.0002 0 1 0 5 27L36.6875 27C41.976026 27 46.657038 22.994565 46.980469 17.613281C47.326666 11.853255 42.702908 7 37 7 z M 5 29 A 2.0002 2.0002 0 1 0 5 33L24.199219 33C26.747086 33 28.935414 34.945764 28.998047 37.378906C29.063939 39.950799 27.049111 42 24.5 42C22.880575 42 21.491873 41.157961 20.693359 39.888672 A 2.0002 2.0002 0 1 0 17.306641 42.017578C18.808127 44.404289 21.479425 46 24.5 46C29.244889 46 33.120155 42.043451 32.998047 37.277344C32.87668 32.562486 28.801352 29 24.199219 29L5 29 z" />
              </svg>
              <p className={styles.text}>{weather.wind_speed_10m} km</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default WeatherCard;
