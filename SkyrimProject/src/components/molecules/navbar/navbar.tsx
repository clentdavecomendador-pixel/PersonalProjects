import { NavLink } from "react-router-dom"
import { NavbarStyled } from "./navbar.styled"

export const NavBar = () => {
    return(
        <NavbarStyled>
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/map">Map</NavLink></li>
                <li><NavLink to="/locations">Locations</NavLink></li>
                <li><NavLink to="/lore">The lore</NavLink></li>
            </ul>
        </NavbarStyled>
    )
}