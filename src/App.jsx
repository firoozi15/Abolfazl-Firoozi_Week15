import { weatherCode } from "./utils/weatherCode";
import { checkError } from "./utils/errorHandle";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

import styles from "./App.module.css";

import { useEffect, useState } from "react";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [error, setError] = useState("");
  const [citySearch, setCitySearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("Enter City");
  const [citySearchList, setCitySearchList] = useState([]);
  const [searchWeather, setSearchWeather] = useState([]);
  const [weather, setWeather] = useState({});
  const [weatherTheme, setWeatherTheme] = useState("ClearDay");
  const [loadingHeader, setLoadingHeader] = useState(false);
  const [loadingWeather, setLoadingWeather] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const fetchCity = async () => {
      try {
        setError("");
        const res =
          citySearch &&
          (await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${citySearch}&count=4&language=en&format=json`,
            { signal: controller.signal },
          ));
        if (citySearch && !res.ok) {
          throw new Error("Server Error");
        }
        const json = citySearch && (await res.json());
        const filterCity =
          json.results &&
          json.results.filter((city) => city.name.startsWith(citySearch));
        if (filterCity) setCitySearchList(filterCity);
      } catch (error) {
        setError(checkError(error));
        setCitySearchList([]);
      } finally {
        setLoadingHeader(false);
      }
    };
    fetchCity();
    return () => {
      controller.abort();
    };
  }, [citySearch]);

  useEffect(() => {
    const controller = new AbortController();
    const fetchWeather = async () => {
      try {
        setError("");
        const res =
          searchWeather.length &&
          (await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${searchWeather[0]}&longitude=${searchWeather[1]}&current=temperature_2m,is_day,weather_code,relative_humidity_2m,wind_speed_10m&timezone=auto`,
            { signal: controller.signal },
          ));
        if (searchWeather.length && !res.ok) {
          throw new Error("Server Error");
        }
        const json = searchWeather.length && (await res.json());
        if (json.current) {
          setWeatherTheme(weatherCode(json.current));
        }
        setWeather(json.current);
      } catch (error) {
        setError(checkError(error));
        setCitySearchList([]);
      } finally {
        setLoadingWeather(false);
      }
    };
    fetchWeather();
    return () => {
      controller.abort();
    };
  }, [searchWeather]);

  const clearSerch = () => {
    setCitySearch("");
    setCitySearchList([]);
  };

  return (
    <div className={`${styles.container} ${styles[weatherTheme]}`}>
      <SearchBar
        setCitySearch={setCitySearch}
        citySearch={citySearch}
        citySearchList={citySearchList}
        setCitySearchList={setCitySearchList}
        setSearchWeather={setSearchWeather}
        setLoadingWeather={setLoadingWeather}
        loadingHeader={loadingHeader}
        setLoadingHeader={setLoadingHeader}
        setSelectedCity={setSelectedCity}
        selectedCity={selectedCity}
        clearSerch={clearSerch}
      />
      <ErrorMessage error={error} />
      <WeatherCard
        weather={weather}
        weatherTheme={weatherTheme}
        loadingWeather={loadingWeather}
      />
    </div>
  );
}

export default App;
