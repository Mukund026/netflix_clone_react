import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Home from "./pages/Home/Home";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/login";
import Player from "./pages/Player/player";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { ToastContainer, toast } from "react-toastify";
import TVshows from "./pages/TVShows/TVShows";
import Movies from "./pages/Movies/movies";
import New from "./pages/New&Popular/new&popular";
import Mylist from "./pages/Mylist/Mylist";
import Browse from "./pages/Browse/browse";

const App = () => {
  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/firebase.User
        const uid = user.uid;
        console.log("User is signed in with uid:", uid);
        navigate("/");
        // ...
      } else {
        // User is signed out
        console.log("User is signed out");
        navigate("/login");
        // ...
      }
    });
  }, []);
  return (
    <div>
      <ToastContainer theme="dark" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/player/:id" element={<Player />} />
        <Route path="/tv-shows" element={<TVshows />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/new-popular" element={<New />} />
        <Route path="/my-list" element={<Mylist />} />
        <Route path="/browse-by-language" element={<Browse />} />
      </Routes>
    </div>
  );
};

export default App;
