import { useState, useEffect } from "react";
import viteLogo from "/vite.svg"; // Ensure vite.svg exists in public/
import "./index.css";
import Header from "./components/Header";

function App() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <div>
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main className="main-container">
        {/* Logos */}
        <div className="logos">
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} alt="Vite logo" />
          </a>
        </div>

        {/* Counter */}
        <div className="card">
          <h2>Counter</h2>
          <button onClick={() => setCount(count + 1)}>Count is {count}</button>
        </div>

        {/* Cards grid */}
        <div className="grid">
          <div className="card">
            <img src="https://tse4.mm.bing.net/th/id/OIP.b1PytNLEkWeQzOezB9-9QQHaFj?pid=Api&P=0&h=180" alt="Card 1" />
            <h3>suba</h3>
            <p>jekuroom.</p>
          </div>
          <div className="card">
            <img src="https://tse1.mm.bing.net/th/id/OIP.C4RPeFEkD5Ov-sJ-6g6_YAHaE7?pid=Api&P=0&h=180" alt="Card 2" />
            <h3>ruba</h3>
            <p>pakurrrom.</p>
          </div>
          <div className="card">
            <img src="https://tse2.mm.bing.net/th/id/OIP.dZPYghdgsEU8VTIfyFEU_gHaD4?pid=Api&P=0&h=180" alt="Card 3" />
            <h3>ruhi</h3>
            <p>ellam yen neram da.</p>
          </div>
           <div className="card">
            <img src="https://tse1.mm.bing.net/th/id/OIP.ZnriudNYJB8kd4wE9vP3jAHaF6?pid=Api&P=0&h=180" alt="Card 3" />
            <h3>ruba</h3>
            <p>yara da nee</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
