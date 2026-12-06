//this is the static profile page that everyone's page is based off of

// "use client" - only needs this if i am using a react hook

import {ProfileProps} from "@/app/types/ProfileProps";
import {PostProps} from "@/app/types/PostProps";
import styled from "styled-components";
// import {useState} from "react";

const TwoColStyled = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    text-align: center;
    margin: 2%;
`;

// profile pic styling
const PicContainer = styled.div`
    width: 30%;
    margin: 3%;
`;

const ImgStyled = styled.img `
    max-width: 20vw;
    border-radius: 50px;
`;

// username styling
const UsernameContainer = styled.div`
    width: 70%;
    //text-align: center;
    //margin: auto;
`;

const UsernameStyled = styled.h2`
    border: solid 2px #FFDADA;
    background-color: #FFDADA;
`;

export default function ProfilePage({ user }: { user: ProfileProps }){

    return(
        <>
            {/* username and photo */}
            <TwoColStyled>

                {/* profile pic */}
                <PicContainer>
                    <ImgStyled src = {user.picture} alt = {`${user.username}'s profile picture`}/>
                </PicContainer>

                {/* username */}
                <UsernameContainer>
                    <UsernameStyled>{user.username}</UsernameStyled>
                </UsernameContainer>

            </TwoColStyled>

            <div>
                {
                    user.liked_tags.map((tag: string) => (
                        <span key = {tag}>{tag} </span>
                    ))
                }
            </div>

            <div>
                {
                    user.posts.map((post: PostProps) => (
                        <div key = {post.id}></div>
                    ))
                }
            </div>
        </>
    )
}