//import getCollection, { PROFILES_COLLECTION } from "@/db";

//export default function login(){
//   return(
//        <>
//            <form>
//                <label htmlFor = "username">Username</label>
//                <input name = "username" type = "text"></input>
//            </form>
//        </>
//    )
//}


//I approached the user login page by reading and understanding the documentation
//from Auth.js --> https://authjs.dev/getting-started/session-management/login

import { signIn } from "@/auth"; //I needed to add signIn to my auth.ts
import styled from "styled-components";
import videoImg from '../images/videogame.png'
import Image from "next/image";

const StyledContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
`

const StyledButton = styled.button`
    border: dotted 4px #FFCB56;
    background-color: #FFEDB9;
    padding: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border-radius: 20px;
    width: 90%;
 
`

const StyledButtonText = styled.div`
    font-family: "American Typewriter", cursive;
    font-size: calc(2px + 1.5vw)

`

const StyledText = styled.div `
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px;
    gap: 15px;
`

const StyledImg = styled(Image)`
    width: 120px;
    height: auto;
   
`

export function SignIn() {
    return(
        <StyledContainer>
            <StyledText>
                <h1>SignIn to Game Finder With GitHub!</h1>
                <h2>Explore New Games and Share Your Favorites!</h2>
                <h3>Click the button below to sign in!</h3>
            </StyledText>

            <StyledImg src={videoImg} alt="video game controller"/>

            <form
                action={async () => {
                    "use server"
                    await signIn("github", { redirectTo: "/"})
                }}
            >

                <StyledButton type="submit"><StyledButtonText>Sign In With GitHub</StyledButtonText></StyledButton>
            </form>
        </StyledContainer>

    );
}


//From the Auth.js documentation, I adapted the functions SignIn and I call this functions in Login()

export default async function Login() {
    return <SignIn />
}