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

import { auth } from "@/auth";
import { signIn } from "@/auth"; //I needed to add signIn to my auth.ts
import styled from "styled-components";


const StyledButton = styled.button`
    border: dotted 4px #FFCB56;
    background-color: #FFEDB9;
    padding: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border-radius: 20px;
    width: 30%;
    margin: 20% auto;
`

const StyledButtonText = styled.div`
    font-family: "American Typewriter", cursive;
    font-size: calc(2px + 1.5vw)

`

export function SignIn() {
    return(

        <form
            action={async () => {
                "use server"
                await signIn("github")
            }}
        >

            <StyledButton type="submit"><StyledButtonText>Sign In With GitHub</StyledButtonText></StyledButton>
        </form>
    );
}

const StyledInfo = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 10% auto;
    
`

export async function DisplayInfo() {
    const session = await auth()

    if (!session?.user)
        return null

    return (
        <StyledInfo>

            {session.user.image ? (
                <img src={session.user.image} alt="Image of user's GitHub profile picture." />
            ) : null
            }

            <br/>
            <h3>{session.user.name}</h3>
            <h3>{session.user.email}</h3>
        </StyledInfo>
    )
}

//From the Auth.js documentation, I adapted the functions SignIn and DisplayInfo
//and I call these functions in Login()
//I need to first check if the user has signed in with const session = await auth() to get their session
//and will display their info if they are signed in and if not, then the user is presented with the sign in


export default async function Login() {
    const session = await auth();

    //if(session?.user){
      //  return <DisplayInfo/>;
    //} else {
    //    return <SignIn/>;
    //}

}