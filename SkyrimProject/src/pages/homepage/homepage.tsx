import { NavLink } from "react-router-dom"
import { HomePageStyled } from "./homepage.styled"

export const HomePage = () => {
    return(
        <HomePageStyled>
            <div className="title">
                <p>AN EXPLORER'S GUIDE TO THE NORTH</p>
                <h1>THE <br /> PROVINCE <br /> OF SKYRIM</h1>
            </div>
            <p>From the frozen Sea of Ghosts to the golden forest of the Rift - discover the holds, histories, and hidden paths of Tamriel's northern frontier</p>

            <div className="content">
                <p className="linkMap"><NavLink to="/map">EXPLORE THE MAP</NavLink></p>
                <p>Read the chronicles</p>
            </div>
        </HomePageStyled>
    )
}