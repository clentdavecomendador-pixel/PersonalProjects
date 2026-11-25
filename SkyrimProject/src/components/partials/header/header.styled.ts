import styled from "styled-components";
import { Reset } from "../../../styles/reset";

export const HeaderStyled = styled.header`
 ${Reset}
 display: flex;
 justify-content: space-between;
 position: relative;
 z-index: 2;
 padding: 0 1.5rem;
 background-color: #090C0C;
    .title{
     font-family: "Cinzel", serif;
     font-weight: 400;
     font-size: 1.1rem;
     display: flex;
     align-items: center;
        p{
         color: #E8E5DB;
        }
    }
`