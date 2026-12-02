import React, { useState } from "react";

//component
const Movie = () => {
  //function
  const changeRating = () => setMovie({ ...movie, rating: 9 });

  //state
  const [movie, setMovie] = useState({
    title: "Taka Tak",
    rating: 8,
  });
  return (
    <section>
      <h1>Title : {movie.title}</h1>
      <h2>Rating : {movie.rating}</h2>

      <button onClick={changeRating}>Change Rating</button>
    </section>
  );
};

export default Movie;
