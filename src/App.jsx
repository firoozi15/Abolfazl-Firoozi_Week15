import SearchBar from "./components/SearchBar";

import styles from "./App.module.css"

function App() {

  return (
    <div className={`${styles.container} ${styles.clearNight}`}>
      <SearchBar />
    </div>
  )
}

export default App
