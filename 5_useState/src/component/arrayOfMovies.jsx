import React, { useState } from "react";
import "../styling/arrayOfMovies.css";

const ArrayOfMovies = () => {
  const [movie, setMovie] = useState([
    { id: 1, title: "Spider Man ", rating: 5 },
    { id: 2, title: "Avengers ", rating: 4 },
    { id: 3, title: "Om Shanti OM", rating: 3 },
    { id: 4, title: "Robot", rating: 1 },
    { id: 5, title: "AdiPursh ", rating: 2 },
  ]);

  const chageMovieName = () => {
    setMovie(movie.map((m) => (m.id === 2 ? { ...m, title: "John wick" } : m)));
  };

  return (
    <>
      <section className="movie">
        {movie.map((m) => (
          <ul key={Math.random()}>
            <li>{m.title}</li>
            <li>{m.rating}</li>
          </ul>
        ))}
      </section>

      <section className="chnageMovieButton">
        <button onClick={chageMovieName}>Change Name</button>
      </section>
    </>
  );
};

export default ArrayOfMovies;
