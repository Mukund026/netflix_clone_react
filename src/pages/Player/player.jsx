import React, { useState, useEffect } from 'react';
import "./player.css";
import arrow_icon from '../../assets/arrow_icon.png';
import { useNavigate, useParams } from 'react-router-dom';


const Player = () => {

  const {id} = useParams();

  const [apiData, setApiData] = useState({name: '', key: '', type: '', published_at: ''});

// from movies -> videos in tmdb
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MjM4ODU4NGI2M2I2ZmY2NjExODZiNDgyNTQ1ODlmYyIsIm5iZiI6MTc1NzgzMjExNy4yMTksInN1YiI6IjY4YzY2M2I1NGI4YWEwZmQ2MTIxZmVjNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.IsxzYAM48nxZoYzlCJGl_0RUDf7agX3ouDwtKqFmc5Y'
  }
};

useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
}, [id]);


  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className='player'>
      <img 
        src={arrow_icon} 
        alt="Back Arrow" 
        onClick={handleBack} 
      />
      <iframe 
        src={`https://www.youtube.com/embed/${apiData.key}?autoplay=1&mute=1`}
        title='trailer' 
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};

export default Player;