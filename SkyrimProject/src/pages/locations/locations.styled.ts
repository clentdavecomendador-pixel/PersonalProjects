import styled from "styled-components";
import { Reset } from "../../styles/reset";

export const LocationsStyled = styled.section`
 ${Reset}
 box-sizing: border-box;
 min-height: 100vh;
 padding: 1.15rem 1rem 2rem;
 background: #090c0c;
 color: #e8e5db;
 font-family: "Inter", sans-serif;

 .locationsIntro,
 .destinationList{
  width: min(100%, 38rem);
  margin: 0 auto;
 }

 .locationsIntro{
  padding-bottom: 1rem;
  border-bottom: 1px solid #29312d;
 }

 .eyebrow{
  margin: 0 0 .65rem;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .56rem;
  letter-spacing: .08em;
 }

 .locationsIntro h1{
  margin: 0;
  color: #e8e5db;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.2rem, 11vw, 3.2rem);
  font-weight: 400;
  line-height: .98;
 }

 .introCopy{
  margin: .8rem 0 1rem;
  color: #aaa99f;
  font-size: .72rem;
  line-height: 1.55;
 }

 .searchBox{
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: .55rem;
  min-height: 2.45rem;
  padding: 0 .65rem;
  background: #151d1a;
  color: #c9ab6b;
 }

 .searchBox svg{
  flex: 0 0 .85rem;
  width: .85rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.8;
 }

 .searchBox input{
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #e8e5db;
  font: inherit;
  font-size: .68rem;
 }

 .searchBox input::placeholder{
  color: #aaa99f;
  opacity: 1;
 }

 .searchBox:focus-within{
  outline: 1px solid #d8b978;
 }

 .categoryFilters{
  display: grid;
  grid-template-columns: 1.25fr 1fr 1fr 1.4fr;
  gap: .25rem;
  margin-top: .65rem;
 }

 .categoryFilters button{
  min-width: 0;
  padding: .48rem .2rem;
  border: 0;
  background: #151d1a;
  color: #aaa99f;
  font: inherit;
  font-size: .57rem;
  cursor: pointer;
 }

 .categoryFilters button.active,
 .categoryFilters button:hover,
 .categoryFilters button:focus-visible{
  background: #d8b978;
  color: #101716;
 }

 .categoryFilters button:focus-visible,
 .featuredLink:focus-visible,
 .locationLink:focus-visible{
  outline: 2px solid #e8d3a2;
  outline-offset: 2px;
 }

 .destinationList{
  padding-top: 1.1rem;
 }

 .destinationList > .eyebrow{
  margin-bottom: .65rem;
 }

 .featuredCity{
  margin-bottom: .3rem;
  background: #151d1a;
 }

 .featuredLink{
  display: block;
  color: inherit;
  text-decoration: none;
 }

 .featuredLink > img,
 .featuredPlaceholder{
  display: flex;
  width: 100%;
  height: clamp(8rem, 45vw, 12rem);
  object-fit: cover;
 }

 .featuredPlaceholder{
  box-sizing: border-box;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: .4rem;
  background: linear-gradient(145deg, #303a34, #1a211e);
  color: #c9ab6b;
 }

 .featuredPlaceholder span{
  font-size: 2rem;
 }

 .featuredPlaceholder small{
  font-size: .55rem;
  letter-spacing: .08em;
 }

 .featuredDetails{
  display: flex;
  flex-direction: column;
  gap: .42rem;
  padding: .65rem .75rem .8rem;
 }

 .featuredDetails small,
 .locationHold{
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .48rem;
  letter-spacing: .04em;
 }

 .featuredDetails strong,
 .locationName{
  color: #e8e5db;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.2rem;
  font-weight: 400;
  line-height: 1;
 }

 .featuredDetails > span{
  color: #aaa99f;
  font-size: .62rem;
 }

 .locationLink{
  display: flex;
  flex-direction: column;
  gap: .42rem;
  padding: .7rem 0 .62rem;
  border-bottom: 1px solid #29312d;
  color: inherit;
  text-decoration: none;
 }

 .locationName{
  font-size: 1.12rem;
 }

 .locationLink:hover .locationName,
 .featuredLink:hover .featuredDetails strong{
  color: #d8b978;
 }

 .emptyLocations{
  margin: 0;
  padding: 1rem 0;
  border-bottom: 1px solid #29312d;
  color: #aaa99f;
  font-size: .72rem;
 }

 @media (min-width: 700px){
  padding: 2rem 1.5rem 3rem;

  .locationsIntro,
  .destinationList{
   width: min(100%, 42rem);
  }

  .locationsIntro h1{
   font-size: 3.5rem;
  }

  .introCopy{
   font-size: .8rem;
  }

  .searchBox{
   max-width: 30rem;
  }

  .categoryFilters{
   max-width: 30rem;
  }
 }
`