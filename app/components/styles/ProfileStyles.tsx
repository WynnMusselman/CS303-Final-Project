//created by wynn

//for styling on profile and create a profile form

import styled from 'styled-components'


export const TwoColStyled = styled.div`
    display: flex;
    flex-direction: row;
    width: 90%;
    text-align: center;
    margin: 3%;
`;

export const H3Styled = styled.h3`
    margin-top: 2%;
    font: calc(2px + 1.5vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
`

// profile pic styling
export const PicContainer = styled.div`
    width: 40vw;
    height: 40vh;
    margin: auto 3%;
    
    
`;

export const ImgStyled = styled.img `
    max-width: 20vw;
    border-radius: 100px;

    width: 100%;
    height: 100%;
    object-fit: cover;
`;

// profile info styling
export const InfoContainer = styled.div`
    width: 70%;
    text-align: left;
    //margin: auto;
`;

// username styling
export const UsernameStyled = styled.h2`
    border: solid 2px #FFDADA;
    background-color: #FFDADA;
    height: 8vh;
    font: calc(2px + 2vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
    padding: 1%;
`;

// bio styling
export const BioStyled = styled.p`
    border: solid 2px #FFDADA;
    background-color: #FFDADA;
    height: 10vh;
    font: calc(3px + 1.5vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
    padding: 1%;
`;


// tags styling
export const TagsContainer = styled.ul`
    display: flex;
    //flex-flow tutorial: https://www.w3schools.com/cssref/css3_pr_flex-flow.php
    flex-flow: column wrap; 
    align-content: flex-start;

    border: solid 2px #FFDADA;
    background-color: #FFDADA;
    
    padding-left: 0;
    list-style: none;
    height: 17vh;
`;

export const TagsStyled = styled.li`
    padding: 0.5% 4% 0.5% 0.5%;
    font: calc(2px + 1.3vw) "Mouse Memoirs", "Arial Narrow", sans-serif;
`;

// posts
export const  PostsStyled = styled.div`
    display: flex;
    flex-flow: row wrap;
    
    justify-content: flex-start;
    
    background-color: #FFEDB9;
    border-radius: 20px;
    
    margin: auto 3%;
    width: 90%;
`;

// an individual post
export const PostStyled = styled.div`
    margin: 2%;
    width: 23vw;
    
`;
