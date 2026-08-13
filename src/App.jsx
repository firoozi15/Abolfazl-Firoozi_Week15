import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

import styles from "./App.module.css";

function App() {
  return (
    <div className={`${styles.container} ${styles.clearNight}`}>
      <SearchBar />
      <WeatherCard />
    </div>
  );
}

export default App;
