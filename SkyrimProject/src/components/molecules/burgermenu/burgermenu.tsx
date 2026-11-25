import { BurgerMenuStyled } from "./burgermenu.styled"
import { XIcon } from "../../../assets/Icons/burgermenuIcons/xIcon"
import { Icon } from "../../../assets/Icons/burgermenuIcons/icon"


type BurgerMenuProps = {
    isMenuOpen: boolean;
    onMenuToggle: () => void;
}

export const BurgerMenu = ({isMenuOpen, onMenuToggle}: BurgerMenuProps) => {
    return(
        <BurgerMenuStyled onClick={onMenuToggle}>
            {isMenuOpen ? XIcon : Icon}
        </BurgerMenuStyled>
    )
}