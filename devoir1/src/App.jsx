import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import AjouterFilm from "./pages/AjouterFilm";
import Films from "./pages/Films";
import Favoris from "./pages/Favoris";

const filmsDeDepart = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "",
    favori: false,
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "",
    favori: false,
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "",
    favori: false,
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 9,
    image: "",
    favori: false,
  },
  {
    id: 5,
    titre: "Interstellar",
    realisateur: "Christopher Nolan",
    annee: 2014,
    genre: "Science-fiction",
    note: 10,
    image: "",
    favori: false,
  },
];

function App() {
  const [films, setFilms] = useState(filmsDeDepart);

  function ajouterFilm(nouveauFilm) {
    setFilms((filmsActuels) => [
      ...filmsActuels,
      { ...nouveauFilm, id: Date.now(), favori: false },
    ]);
  }

  return (
    <BrowserRouter>
      <Navbar />

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route
            path="/films"
            element={<Films films={films} setFilms={setFilms} />}
          />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} />}
          />
          <Route
            path="/favoris"
            element={<Favoris films={films} />}
          />
        </Routes>
      </main>

      <footer className="text-center text-secondary py-3 border-top">
        CINÉ+ · Exercice de pratique React
      </footer>
    </BrowserRouter>
  );
}

export default App;