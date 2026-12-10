import styled from "styled-components";
import { Reset } from "../../styles/reset";

export const HomePageStyled = styled.section`
 ${Reset}
 background: #090d0d;
 color: #e8e5db;
 font-family: "Inter", sans-serif;

 .hero{
  box-sizing: border-box;
  min-height: 34rem;
  height: min(78vh, 48rem);
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(2rem, 8vw, 7rem) max(1.5rem, calc((100vw - 72rem) / 2));
  background-color: #111918;
  background-size: cover;
  background-position: center 48%;
 }

 .heroContent{
  position: relative;
  width: min(100%, 34rem);
  padding-bottom: 3rem;
 }

 .eyebrow{
  margin: 0;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .61rem;
  letter-spacing: .13em;
 }

 .title p{
  margin: 0;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .61rem;
  letter-spacing: .13em;
 }

 .title h1{
  margin: 1.5rem 0 1.1rem;
  color: #e8e5db;
  font-family: "Cinzel", Georgia, serif;
  font-size: clamp(2.5rem, 6vw, 4.7rem);
  font-weight: 400;
  line-height: .99;
  letter-spacing: .035em;
 }

 .title h1 span{
  color: #c9ab6b;
 }

 .heroDescription{
  max-width: 27rem;
  margin: 0;
  color: #d3d2c9;
  font-size: .82rem;
  line-height: 1.7;
 }

 .content{
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.1rem;
  margin-top: 2rem;
 }

 .content p{
  margin: 0;
 }

 .linkMap a{
  display: block;
  box-sizing: border-box;
  min-width: 17.5rem;
  padding: .85rem 1rem;
  background: #c9ab6b;
  color: #111511;
  font-family: "Cinzel", Georgia, serif;
  font-size: .65rem;
  letter-spacing: .04em;
  text-decoration: none;
  transition: background-color .2s ease;
 }

 .linkMap a:hover,
 .linkMap a:focus-visible{
  background: #ddc58f;
 }

 .content p:not(.linkMap),
 .scrollLink{
  color: #e8e5db;
  font-family: "Cinzel", Georgia, serif;
  font-size: .62rem;
  text-decoration: none;
 }

 .scrollLink{
  position: absolute;
  bottom: 1.5rem;
  left: max(1.5rem, calc((100vw - 72rem) / 2));
  display: flex;
  align-items: center;
  gap: .55rem;
  color: #c4c3b9;
  font-size: .5rem;
  letter-spacing: .08em;
 }

 .scrollLink span{
  color: #c9ab6b;
  font-size: .8rem;
 }

 .journey,
 .stories{
  box-sizing: border-box;
  width: min(100% - 3rem, 72rem);
  margin: 0 auto;
 }

 .journey{
  padding: 2.7rem 0 2.5rem;
  border-top: 2px solid #c9ab6b;
 }

 .journey h2,
 .stories h2{
  margin: .85rem 0 1.3rem;
  color: #e8e5db;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-weight: 400;
  line-height: 1.1;
 }

 .mapCard{
  display: block;
  overflow: hidden;
  background: #151c1a;
  color: inherit;
  text-decoration: none;
 }

 .mapArtwork{
  display: block;
  height: clamp(8rem, 25vw, 17rem);
  overflow: hidden;
  background: #c6ad7a;
 }

 .mapArtwork img{
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 47%;
 }

 .mapCardCopy{
  display: flex;
  flex-direction: column;
  gap: .45rem;
  padding: .95rem 1rem 1.05rem;
 }

 .mapCardCopy strong{
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.1rem;
  font-weight: 400;
 }

 .mapCardCopy span{
  color: #c9ab6b;
  font-size: .68rem;
 }

 .mapCard:hover .mapCardCopy strong,
 .mapCard:focus-visible .mapCardCopy strong{
  color: #c9ab6b;
 }

 .stories{
  padding: 0 0 2.8rem;
 }

 .stories h2{
  margin: .85rem 0 .45rem;
  font-size: 1.45rem;
 }

 .storyContent{
  display: block;
  color: inherit;
 }

 .storyContent p{
  margin: 0;
  color: #aaa99f;
  font-family: Georgia, "Times New Roman", serif;
  font-size: .85rem;
  line-height: 1.5;
 }

 @media (min-width: 700px){
  .journey{
   padding: 4rem 0 3.5rem;
  }

  .mapCard{
   display: grid;
   grid-template-columns: minmax(0, 1.5fr) minmax(16rem, 1fr);
   align-items: stretch;
  }

  .mapArtwork{
   height: 18rem;
  }

  .mapCardCopy{
   justify-content: center;
   padding: 2rem;
  }

  .stories{
   padding-bottom: 4rem;
  }
 }

 @media (max-width: 480px){
  .hero{
   min-height: 34rem;
   height: 72vh;
   padding: 2rem 1.5rem;
   background-position: 55% center;
  }

  .heroContent{
   padding-bottom: 1.5rem;
  }

   .title h1{
   margin-top: 1.2rem;
   font-size: clamp(2.3rem, 12vw, 3.1rem);
  }

  .heroDescription{
   max-width: 21rem;
   font-size: .72rem;
  }

  .content{
   gap: .95rem;
   margin-top: 1.7rem;
  }

  .linkMap a{
   min-width: 0;
   width: min(100%, 17.5rem);
  }

  .scrollLink{
   left: 1.5rem;
   bottom: 1.1rem;
  }

  .journey,
  .stories{
   width: calc(100% - 3rem);
  }

  .journey{
   padding-top: 1.25rem;
   padding-bottom: 2.1rem;
  }

  .journey h2{
   margin: .7rem 0 1.15rem;
   font-size: 1.65rem;
  }

  .mapArtwork{
   height: 8rem;
  }

  .mapCardCopy{
   padding: .75rem .85rem .9rem;
  }

  .stories{
   padding-bottom: 2.3rem;
  }
 }
`