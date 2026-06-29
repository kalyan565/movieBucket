import logo from "./logo.svg";
import "./App.css";
import "./styles.css";
import Header from "./components/Header.js";
import { Footer } from "./components/Footer.js";
import MoviesGrid from "./components/MoviesGrid.js";
import WatchList from "./components/WatchList.js";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  const [movies, setMovies] = useState([]);
  const [watchList, setWatchList] = useState([]);

  useEffect(() => {
    fetch("movies.json")
      .then((response) => response.json())
      .then((data) => setMovies(data));
  }, []);
  const toggleWatchList = (moviesId) => {
    setWatchList((prev) =>
      prev.includes(moviesId)
        ? prev.filter((id) => id !== moviesId)
        : [...prev, moviesId],
    );
  };

  return (
    <div className="App">
      <div className="container">
        <Header />

        <Router>
          <nav>
            <ul>
              <li>
                <Link to="/">Home</Link>
                <Link to="/WatchList">WatchList</Link>
              </li>
            </ul>
          </nav>
          <Routes>
            <Route
              path="/"
              element={
                <MoviesGrid
                  watchList={watchList}
                  movies={movies}
                  toggleWatchList={toggleWatchList}
                />
              }
            ></Route>
            <Route
              path="/WatchList"
              element={
                <WatchList
                  watchList={watchList}
                  movies={movies}
                  toggleWatchList={toggleWatchList}
                />
              }
            ></Route>
          </Routes>
        </Router>
      </div>

      <Footer />
    </div>
  );
}

export default App;
