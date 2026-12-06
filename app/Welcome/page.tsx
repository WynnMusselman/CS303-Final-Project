//Welcome page that the user sees when they pull up the application

import Link from "next/link";
import styled from "styled-components";

const StyledContainer = styled.div`
    background-color: #e7faff;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1rem;
    padding: 3rem 1rem;
    
`

const StyledLink = styled(Link)`
    text-decoration: none;
    border: 4px dotted pink;
    padding: 10px;
    display: flex;
    align-items: center;
    overflow-wrap: break-word; //I learned this from 
    
`


export default function WelcomePage() {
    return(
        <StyledContainer>
            <h1>Welcome to Game Finder!</h1>
            <h3>A space for all your favorite games!</h3>
            <h4>Post</h4>
            <h4>Share</h4>
            <h4>Connect</h4>

            <StyledLink href="/">Click Here To See What Games People Are Playing!</StyledLink>
        </StyledContainer>
    )
}