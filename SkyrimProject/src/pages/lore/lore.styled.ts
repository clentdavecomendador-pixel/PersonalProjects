import styled from "styled-components";
import { Reset } from "../../styles/reset";

export const LoreStyled = styled.section`
 ${Reset}
 box-sizing: border-box;
 min-height: 100vh;
 padding: 1.15rem 1rem 2rem;
 background: #090c0c;
 color: #e8e5db;
 font-family: "Inter", sans-serif;

 .loreIntro,
 .storySection{
  width: min(100%, 38rem);
  margin: 0 auto;
 }

 .loreIntro{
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

 .loreIntro h1{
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

 .categoryFilters{
  display: grid;
  grid-template-columns: 1.2fr 1fr 1.2fr;
  gap: .3rem;
 }

 .categoryFilters button{
  min-width: 0;
  padding: .5rem .3rem;
  border: 0;
  background: #151d1a;
  color: #aaa99f;
  font: inherit;
  font-size: .58rem;
  cursor: pointer;
 }

 .categoryFilters button.active,
 .categoryFilters button:hover,
 .categoryFilters button:focus-visible{
  background: #d8b978;
  color: #101716;
 }

 .categoryFilters button:focus-visible,
 .featuredCopy button:focus-visible,
 .storyCopy button:focus-visible,
 .licenseNotice a:focus-visible{
  outline: 2px solid #e8d3a2;
  outline-offset: 2px;
 }

 .storySection{
  padding-top: 1rem;
 }

 .featuredStory{
  margin: 0 0 .3rem;
  background: #151d1a;
 }

 .featuredStory > img{
  display: block;
  width: 100%;
  height: clamp(5.3rem, 26vw, 8rem);
  object-fit: cover;
  object-position: center 45%;
 }

 .featuredCopy{
  padding: .65rem .75rem .8rem;
 }

 .storyMeta{
  margin: 0 0 .45rem;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .48rem;
  letter-spacing: .04em;
 }

 .featuredCopy h2,
 .storyCopy h2{
  margin: 0 0 .35rem;
  color: #e8e5db;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.15rem;
  font-weight: 400;
  line-height: 1.1;
 }

 .featuredCopy > p:not(.storyMeta),
 .storyCopy > p:not(.storyMeta){
  display: -webkit-box;
  overflow: hidden;
  margin: 0;
  color: #aaa99f;
  font-size: .62rem;
  line-height: 1.45;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
 }

 .featuredCopy button,
 .storyCopy button{
  display: inline-block;
  margin-top: .5rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .48rem;
  letter-spacing: .04em;
  cursor: pointer;
 }

 .featuredCopy button:hover,
 .storyCopy button:hover{
  color: #e8d3a2;
 }

 .storyList{
  margin: 0;
  padding: 0;
  list-style: none;
 }

 .storyList li{
  display: grid;
  grid-template-columns: 1.35rem minmax(0, 1fr);
  gap: .45rem;
  padding: .85rem 0;
  border-bottom: 1px solid #29312d;
 }

 .storyNumber{
  padding-top: .7rem;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .65rem;
 }

 .storyCopy .storyMeta{
  margin-bottom: .35rem;
 }

 .storyCopy h2{
  font-size: 1.1rem;
 }

 .storyCopy button{
  margin-top: .4rem;
 }

 .fullStory{
  margin-top: .75rem;
  padding-top: .7rem;
  border-top: 1px solid #303a34;
 }

 .fullStoryText p{
  margin: 0 0 .7rem;
  color: #d3d0c6;
  font-size: .68rem;
  line-height: 1.65;
 }

 .licenseNotice{
  margin: .8rem 0 0;
  color: #aaa99f;
  font-size: .56rem;
  line-height: 1.5;
 }

 .licenseNotice a{
  color: #c9ab6b;
  text-decoration: underline;
  text-underline-offset: .15em;
 }

 .licenseNotice a:hover{
  color: #e8d3a2;
 }

 .closeStoryButton{
  margin-top: .75rem;
  padding: .5rem .65rem;
  border: 1px solid #39433d;
  background: #101716;
  color: #c9ab6b;
  font-family: "Cinzel", Georgia, serif;
  font-size: .5rem;
  letter-spacing: .05em;
  cursor: pointer;
 }

 .closeStoryButton:hover,
 .closeStoryButton:focus-visible{
  border-color: #d8b978;
  color: #e8d3a2;
 }

 .closeStoryButton:focus-visible{
  outline: 2px solid #e8d3a2;
  outline-offset: 2px;
 }

 .statusMessage{
  margin: 0;
  padding: 1rem 0;
  color: #aaa99f;
  font-size: .72rem;
 }

 .errorMessage{
  color: #e8b3a5;
 }

 @media (min-width: 700px){
  padding: 2rem 1.5rem 3rem;

  .loreIntro,
  .storySection{
   width: min(100%, 42rem);
  }

  .loreIntro h1{
   font-size: 3.5rem;
  }

  .introCopy{
   font-size: .8rem;
  }

  .categoryFilters{
   max-width: 30rem;
  }

  .featuredStory > img{
   height: 12rem;
  }

  .featuredCopy h2{
   font-size: 1.5rem;
  }

  .featuredCopy > p:not(.storyMeta),
  .storyCopy > p:not(.storyMeta){
   font-size: .72rem;
  }

  .storyCopy h2{
   font-size: 1.3rem;
  }
 }
`