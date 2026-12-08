//Worked on by Kelly Chen

//Different nav bars for when the user is signed in and for when they are not signed in
//When the user is not signed in then the page will display --> Main Feed/Home, Login
//When the user is signed in then the page will display --> Main Feed/Home, Profile
//Home --> main feed where user can search posts and see feed of posts

//I referenced GitHub + Auth.js documentation for the logic of when the user is logged in or not and that is why
//I imported { auth } from "@/auth" because I need to be able to determine if the user has an existing session / is logged in
//https://authjs.dev/getting-started/session-management/get-session

import Link from "next/link";
import styled from "styled-components";
import { auth } from "@/auth";
import {getUserFromGitHub} from "@/lib/users";

const StyledNav = styled.div`
    width: 10%;
    background-color: #e7faff;

    @media screen and (max-width: 1000px){
        width: 100%;
    }
`

const StyledUl = styled.div`
    padding-left:0;
    list-style: none;
    display: flex;
    flex-direction: column;
    
    @media screen and (max-width: 1000px){
        padding-left: 0;
        list-style: none;
        display: flex;
        flex-direction: row;
        justify-content: center;
    }
`

const StyledLi = styled.div`
    border: solid #FFDADA 1px;
    background-color: #FFDADA;
    text-align: center;
    margin: 30% auto;
    width: 80%;
    
    
    @media screen and (max-width: 1000px){
        border: solid #FFDADA 1px;
        text-align: center;
        margin: 3%;
    }
`

const StyledLink = styled(Link)`
    text-decoration: none;
    color: darkblue;
`



export default async function Nav(){
    const session = await auth();
    const user = session?.user;

    // if(!user) {
    //     console.log("No user found");
    //     return null;
    // }

    let username = null;

    if(user && typeof user.id === "string"){
        const profile = await getUserFromGitHub(user?.id)

        if(profile){
            username = profile.username;
            console.log(profile)
        }
    }




    return(
        <StyledNav>
            <StyledUl>
                {!session?.user ?
                    <>
                        <StyledLi><StyledLink href="/Welcome">Welcome</StyledLink></StyledLi>
                        <StyledLi><StyledLink href = "/">Home</StyledLink></StyledLi>
                        <StyledLi><StyledLink href = "/Login">Login</StyledLink></StyledLi>
                    </>

                 :
                        <>
                            <StyledLi><Link href="/Welcome">Welcome</Link></StyledLi>
                            <StyledLi><Link href = "/">Home</Link></StyledLi>
                            <StyledLi><StyledLink href = {`/Profile/${username}`}>Profile</StyledLink></StyledLi>
                            <StyledLi><StyledLink href = "/CreatePosts">Create Post</StyledLink></StyledLi>
                        </>
                }
                {/*<>*/}
                {/*    <StyledLi><StyledLink href="/Welcome">Welcome</StyledLink></StyledLi>*/}
                {/*    <StyledLi><StyledLink href = "/">Home</StyledLink></StyledLi>*/}
                {/*    <StyledLi><StyledLink href = "/Login">Login</StyledLink></StyledLi>*/}
                {/*    <StyledLi><StyledLink href = "/CreatePosts">Create Post</StyledLink></StyledLi>*/}
                {/*</>*/}
            </StyledUl>
        </StyledNav>
    )
}