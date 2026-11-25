import { HeaderStyled } from "./header.styled"
import { Logo } from "../../../assets/Icons/logoIcons/logo"
import { BurgerMenu } from "../../molecules/burgermenu/burgermenu"

type HeaderProps = {
    isMenuOpen: boolean;
    onMenuToggle: () => void;
}

export const Header = ({isMenuOpen, onMenuToggle}: HeaderProps) => {
    return(
        <HeaderStyled>
            <div className="title">
                {Logo}
                <p>NORTHWATCH</p>
            </div>

            <BurgerMenu
                isMenuOpen={isMenuOpen}
                onMenuToggle={onMenuToggle}
            />
        </HeaderStyled>
    )
}