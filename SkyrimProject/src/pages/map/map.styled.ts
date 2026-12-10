import styled from "styled-components";
import { Reset } from "../../styles/reset";

export const MapStyled = styled.section`
 ${Reset}
 background: #090c0c;
 color: #e8e5db;
 font-family: "Inter", sans-serif;

 .intro{
  box-sizing: border-box;
  width: min(100%, 74rem);
  margin: 0 auto;
  padding: 1.4rem 1.2rem 1.2rem;
 }

 .eyebrow{
  margin: 0 0 .75rem;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .62rem;
  letter-spacing: .12em;
 }

 .intro h1{
  margin: 0;
  color: #e8e5db;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.8rem, 5vw, 2.8rem);
  font-weight: 400;
  line-height: 1.1;
 }

 .subtitle{
  margin: .55rem 0 0;
  color: #aaa99f;
  font-size: .78rem;
 }

 .atlas{
  box-sizing: border-box;
  padding: .9rem max(1rem, calc((100% - 72rem) / 2));
  background: #c7ad7b;
 }

 .searchBox{
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: .75rem;
  width: 100%;
  min-height: 2.8rem;
  margin-bottom: .8rem;
  padding: 0 .8rem;
  background: #101716;
  color: #c9ab6b;
 }

 .searchBox svg{
  flex: 0 0 1rem;
  width: 1rem;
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
  font-size: .8rem;
 }

 .searchBox input::placeholder{
  color: #b7b9b3;
  opacity: 1;
 }

 .searchBox:focus-within{
  outline: 1px solid #e3c782;
 }

 .mapViewport{
  position: relative;
  width: 100%;
  height: clamp(16rem, 74vw, 32rem);
  overflow: hidden;
  background: #b8a06f;
 }

 .mapLayer{
  position: absolute;
  inset: 0;
  transform-origin: center;
  transition: transform .2s ease;
 }

 .mapImage{
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
 }

 .cityMarker{
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: .3rem;
  max-width: calc(100% - .5rem);
  padding: .42rem .55rem;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(201, 171, 107, .3);
  border-radius: 2px;
  background: #101716;
  color: #e8e5db;
  font: inherit;
  font-size: clamp(.55rem, 2.4vw, .7rem);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color .15s ease, color .15s ease, border-color .15s ease;
 }

 .cityMarker:hover,
 .cityMarker:focus-visible,
 .cityMarker.selected{
  border-color: #d7ba79;
  background: #d1b478;
  color: #101716;
 }

 .cityMarker:focus-visible{
  outline: 2px solid #101716;
  outline-offset: 2px;
 }

 .markerDot{
  width: .32rem;
  height: .32rem;
  flex: 0 0 .32rem;
  border-radius: 50%;
  background: #d7ba79;
 }

 .cityMarker:hover .markerDot,
 .cityMarker:focus-visible .markerDot,
 .cityMarker.selected .markerDot{
  background: #101716;
 }

 .emptySearch{
  position: absolute;
  inset: 50% auto auto 50%;
  margin: 0;
  padding: .75rem 1rem;
  transform: translate(-50%, -50%);
  background: #101716;
  color: #e8e5db;
  font-size: .8rem;
  white-space: nowrap;
 }

 .zoomControls{
  position: absolute;
  bottom: .85rem;
  left: .85rem;
  z-index: 1;
  display: flex;
  background: #101716;
 }

 .zoomControls button{
  width: 2.5rem;
  height: 2.5rem;
  border: 0;
  background: transparent;
  color: #e8e5db;
  font: inherit;
  font-size: 1.35rem;
  cursor: pointer;
 }

 .zoomControls button + button{
  border-left: 1px solid #303735;
 }

 .zoomControls button:disabled{
  color: #777a73;
  cursor: default;
 }

 .zoomControls button:not(:disabled):hover,
 .zoomControls button:not(:disabled):focus-visible{
  color: #d7ba79;
 }

 .cityCard{
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 4.6rem minmax(0, 1fr);
  gap: .75rem;
  align-items: center;
  min-height: 7rem;
  margin-top: .75rem;
  padding: .8rem;
  background: #101716;
  color: #e8e5db;
 }

 .cityImage,
 .imagePlaceholder{
  display: flex;
  width: 4.6rem;
  height: 4.3rem;
  object-fit: cover;
 }

 .imagePlaceholder{
  box-sizing: border-box;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: .25rem;
  padding: .3rem;
  background: linear-gradient(145deg, #303a34, #1a211e);
  color: #c9ab6b;
  text-align: center;
 }

 .imagePlaceholder span{
  font-size: 1.25rem;
  line-height: 1;
 }

 .imagePlaceholder small{
  font-size: .4rem;
  letter-spacing: .06em;
  line-height: 1.25;
 }

 .cityInfo{
  min-width: 0;
 }

 .cityHold{
  margin: 0 0 .35rem;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .52rem;
  letter-spacing: .06em;
  overflow-wrap: anywhere;
 }

 .cityInfo h2{
  margin: 0 0 .2rem;
  color: #e8e5db;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.55rem;
  font-weight: 400;
  line-height: 1.05;
 }

 .cityDescription{
  margin: 0;
  color: #aaa99f;
  font-size: .67rem;
  line-height: 1.4;
 }

 .viewMore{
  grid-column: 1 / -1;
  padding-top: .65rem;
  border-top: 1px solid #303735;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .65rem;
  text-decoration: none;
 }

 .viewMore:hover,
 .viewMore:focus-visible{
  color: #e8d3a2;
 }

 .mapCredit{
  margin: .45rem 0 0;
  color: #28251c;
  font-size: .62rem;
 }

 @media (min-width: 700px){
  .intro{
   padding: 2rem 1.5rem 1.6rem;
  }

  .atlas{
   padding: 1.5rem max(1.5rem, calc((100% - 72rem) / 2));
  }

  .searchBox{
   max-width: 36rem;
   min-height: 3rem;
  }

  .mapViewport{
   height: min(60vw, 34rem);
  }

  .cityCard{
   grid-template-columns: 8rem minmax(0, 1fr);
   gap: 1.2rem;
   max-width: 48rem;
   min-height: 9rem;
   margin-top: 1rem;
   padding: 1rem;
  }

  .cityImage,
  .imagePlaceholder{
   width: 8rem;
   height: 7rem;
  }

  .cityHold{
   font-size: .62rem;
  }

  .cityInfo h2{
   font-size: 2rem;
  }

  .cityDescription{
   font-size: .8rem;
  }

  .mapCredit{
   font-size: .7rem;
  }
 }
`
