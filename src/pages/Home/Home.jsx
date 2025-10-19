import React from "react";
import "./Home.css";
import Navbar from "../../Component/Navbar/navbar";
import hero from "../../assets/hero.webp";
import hero_title from "../../assets/hero_title.png";
import play_btn from "../../assets/play.png";
import info_btn from "../../assets/more_info.png";
import Titlecards from "../../Component/Titlecards/titlecards";
import Footer from "../../Component/Footer/footer";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={hero} alt="" className="hero_banner" />
        <div className="hero_caption">
          <img src={hero_title} alt="" className="caption-img" />
          <p id="para">
            Hundreds of cash-strapped players accept a strange invitation to
            compete in children’s games. Inside, a deadly survival game with a
            massive prize awaits.
          </p>
          <div className="hero_btn">
            <button className="btn play">
              <img src={play_btn} alt="" />
              Play
            </button>
            <button className="btn dark_btn">
              <img src={info_btn} alt="" />
              More info
            </button>
          </div>
          <Titlecards />
        </div>
      </div>
      <div className="more-cards">
        <Titlecards title={"Blockbuster Movies"} category={"top_rated"}/>
        {/* category from api is displayed */}
        <Titlecards title={"Only on Netflix"} category={"popular"}/>
        <Titlecards title={"Upcoming"} category={"upcoming"}/>
        <Titlecards title={"Top Pics for You"} category={"now_playing"}/>
        <Footer />
      </div>
    </div>
  );
};

export default Home;