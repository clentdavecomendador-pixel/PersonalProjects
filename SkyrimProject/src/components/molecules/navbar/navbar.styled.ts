import styled from "styled-components";
import { Reset } from "../../../styles/reset";

export const NavbarStyled = styled.nav`
 ${Reset}
 position: relative;
 z-index: 1;
 isolation: isolate;
 display: flex;
 flex-direction: column;
 justify-content: center;
 align-items: center;
 width: 100%;
 font-family: "Cormorant Garamond", serif;
    &::before{
     content: "";
     position: fixed;
     inset: 0;
     z-index: -2;
     background-color: rgba(0, 0, 0, 0.5);
    }
    &::after{
     content: "";
     position: absolute;
     inset: 0;
     z-index: -1;
     background-color: #101717;
    }
    ul{
     ${Reset}
     position: relative;
     display: flex;
     flex-direction: column;
     width: 100%;
     align-items: center;
     justify-content: center;
     gap: 1rem;
     box-sizing: border-box;
     padding-inline: 1.5rem;
        li{
         width: 100%;
         text-align: center;
         list-style-type: none;
         border-bottom: 1px solid #29312D;
         padding-bottom: 0.75rem;
            a{
             display: block;
             text-decoration: none;
             color: #E8E5DB;
             font-size: 1.8rem;

                &.active{
                 color: #D8B978;
                 transform: scale(1.2);
                }
            }
        }
    }
`