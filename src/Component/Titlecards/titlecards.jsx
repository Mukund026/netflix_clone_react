import React, { useEffect, useRef, useState } from "react";
import "./titlecards.css";
import { Link } from "react-router-dom";
// import cardsdata from "../../assets/cards/cardsdata";

const Titlecards = ({ title, category }) => {
  //title is passed and received in the home.jsx file
  //to scroll cards without pressing shift key

  const [apiData, setApiData] = useState([]);
  const cardsref = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MjM4ODU4NGI2M2I2ZmY2NjExODZiNDgyNTQ1ODlmYyIsIm5iZiI6MTc1NzgzMjExNy4yMTksInN1YiI6IjY4YzY2M2I1NGI4YWEwZmQ2MTIxZmVjNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IsxzYAM48nxZoYzlCJGl_0RUDf7agX3ouDwtKqFmc5Y",
    },
  };

  const handelWheel = (e) => {
    e.preventDefault();
    cardsref.current.scrollLeft += e.deltaY;
  };
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));

    cardsref.current.addEventListener("wheel", handelWheel);
  }, [category, options]);

  return (
    <div className="titlecards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      {/* If title is there display the title in the h2 tag if not Popular on Netflix */}
      <div className="card-list" ref={cardsref}>
        {apiData.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/original` + card.backdrop_path}
                alt={card.name}
              />{" "}
              {/* copy the image url from tmdb image url website and put it in backtics and select the name of the movie from the database in this case it is backdrop_path */}
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Titlecards;
