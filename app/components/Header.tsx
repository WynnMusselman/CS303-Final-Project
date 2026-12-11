//Worked on by Kelly Chen
//I also designed and prototyped the application on FIGMA as well as made the presentation slides with CANVA

import styled from "styled-components";
import Image from "next/image"; //I learned how to add images in Next.JS from https://www.geeksforgeeks.org/reactjs/how-to-import-image-in-next-js/
import videoImg from '../images/videogame.png'

const StyledHeader = styled.header`
    background-color: #FFDADA;

`
const StyledImage = styled(Image)`
    width: 50px;
    height: auto;
    margin-left: 10px;
`

export default function Header() {
    return(
        <StyledHeader>
            <StyledImage src ={videoImg} alt="Video game logo"/>
        </StyledHeader>

    )
}