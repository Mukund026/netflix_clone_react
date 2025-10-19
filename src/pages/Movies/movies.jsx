import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MjM4ODU4NGI2M2I2ZmY2NjExODZiNDgyNTQ1ODlmYyIsIm5iZiI6MTc1NzgzMjExNy4yMTksInN1YiI6IjY4YzY2M2I1NGI4YWEwZmQ2MTIxZmVjNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IsxzYAM48nxZoYzlCJGl_0RUDf7agX3ouDwtKqFmc5Y",
  },
};

const Movies = () => {
  const [apiData, setApiData] = useState([]);
  const cardsref = useRef();

  const handleWheel = (e) => {
    e.preventDefault();
    cardsref.current.scrollLeft += e.deltaY;
  };

  useEffect(() => {
    fetch(
      "https://api.themoviedb.org/3/discover/movie?include_adult=false&language=en-US&page=1&sort_by=popularity.desc",
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="movies-page">
      <h2 className="section-title">Movies</h2>
      <div className="cards-grid" ref={cardsref} onWheel={handleWheel}>
        {apiData.map((card) => (
          <Link to={`/player/${card.id}`} className="movie-card" key={card.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500${card.poster_path}`}
              alt={card.title || card.original_title}
            />
            <div className="movie-info">
              <h3>{card.title || card.original_title}</h3>
              <p>{card.release_date?.slice(0, 4)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Movies;