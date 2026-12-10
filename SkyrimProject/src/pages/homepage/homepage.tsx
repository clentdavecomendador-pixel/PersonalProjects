import { NavLink } from "react-router-dom"
import { HomePageStyled } from "./homepage.styled"
import whiterun from "../../assets/pictures/Whiterun.jpg"
import homepageMap from "../../assets/pictures/homepageMap.jpg"

export const HomePage = () => {
    return(
        <HomePageStyled>
            <section
                className="hero"
                style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 11, 12, 0.84), rgba(7, 11, 12, 0.22)), linear-gradient(0deg, rgba(7, 11, 12, 0.94), transparent 68%), url(${whiterun})` }}
            >
                <div className="heroContent">
                    <div className="title">
                        <p>AN EXPLORER'S GUIDE TO THE NORTH</p>
                        <h1>THE <br /> PROVINCE <br /> OF <span>SKYRIM</span></h1>
                    </div>
                    <p className="heroDescription">From the frozen Sea of Ghosts to the golden forest of the Rift - discover the holds, histories, and hidden paths of Tamriel's northern frontier</p>

                    <div className="content">
                        <p className="linkMap"><NavLink to="/map">EXPLORE THE MAP</NavLink></p>
                        <p>Read the chronicles</p>
                    </div>
                </div>
                <a className="scrollLink" href="#journey">SCROLL TO DISCOVER <span aria-hidden="true">↓</span></a>
            </section>

            <section className="journey" id="journey">
                <p className="eyebrow">YOUR JOURNEY STARTS HERE</p>
                <h2>A land worth getting<br />lost in.</h2>
                <NavLink className="mapCard" to="/map">
                    <span className="mapArtwork" aria-hidden="true">
                        <img src={homepageMap} alt="" />
                    </span>
                    <span className="mapCardCopy">
                        <strong>Chart your own path</strong>
                        <span>Explore Skyrim's nine holds</span>
                    </span>
                </NavLink>
            </section>

            <section className="stories">
                <p className="eyebrow">BEYOND THE MAP</p>
                <div className="storyContent">
                    <h2>The stories of the north</h2>
                    <p>Ancient voices. Divided loyalties. A province shaped by legend.</p>
                </div>
            </section>
        </HomePageStyled>
    )
}