//Worked on by Kelly
//Welcome page that the user sees when they pull up the application

import Link from "next/link";
import styled from "styled-components";
import videoImg from '../images/videogame.png'
import Image from "next/image";
//I learned how to add images in Next.JS from https://www.geeksforgeeks.org/reactjs/how-to-import-image-in-next-js/

//Here I style a container that wraps around the text, image, and link
const StyledContainer = styled.div`
    background-color: #e7faff;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1rem;
    padding: 3rem 1rem;
    
    h1{
        font-size: 3rem;
    }
    
    h3{
        font-size: 2rem;
    }
    
    h4{
        font-size: 1.5rem;
    }
`

const StyledImg = styled(Image)`
    width: 120px;
    height: auto;
   
`

const StyledLink = styled(Link)`
    text-decoration: none;
    border: dotted 4px #FFCB56;
    background-color: #FFEDB9;
    border-radius: 20px;
    padding: 12px;
    display: flex;
    align-items: center;
`

const StyledText = styled.div`
    color: black;
    font-size: 1.1rem;
`


export default function WelcomePage() {
    return(
        <>
            <title>Welcome | WeGame</title>
            <StyledContainer>
                <h1>Welcome to Game Finder!</h1>
                <h3>A space for all your favorite games!</h3>
                <h4>Post</h4>
                <h4>Share</h4>
                <h4>Connect</h4>

                <StyledImg src={videoImg} alt="video game controller"/>

                <StyledLink href="/"><StyledText>Click Here To See What Games People Are Playing!</StyledText></StyledLink>
            </StyledContainer>
        </>
    )
}